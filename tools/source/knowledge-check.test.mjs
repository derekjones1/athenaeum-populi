import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { keyNumeral } from '../verify/verify-source-keys.mjs';
import { arithmeticValue, assemble, bookSections, chapterBlocks, checkSources, closingCase, exampleTitles, findLeaks, heldToPage, lastBound, optionBound, pageExample, plannedWeights, printedOrderings, restatedLeg, proseConfigurations, proseQuantumSets, provenanceResults, roundsTwice, sharedOptionSets, solutionPrints, unitsApart, withListedParts } from './knowledge-check.mjs';
import { workedExampleUnits, workedExamples } from '../lib/keyed-units.mjs';
import { loadElements } from '../lib/elements.mjs';
import { VECTOR_TYPING_LINE } from '../lint/physics-review.mjs';

// knowledge-check.mjs is the parent's kit for a Knowledge Check run
// (docs/briefs/anatomy-physiology/kc-run.md). Earlier runs rebuilt these
// scripts in their scratchpads; one of them shifted the wrong weight range.

const SCRIPT = path.join(path.dirname(fileURLToPath(import.meta.url)), 'knowledge-check.mjs');
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

const book = (chapters, checks, weights = {}) => {
  const dir = mkdtempSync(path.join(tmpdir(), 'kc-book-'));
  for (const n of chapters) {
    const name = `${String(n).padStart(2, '0')}-chapter-${n}`;
    mkdirSync(path.join(dir, name));
    writeFileSync(path.join(dir, name, '_index.md'), `---\ntitle: Chapter ${n}\nsource_chapter: "${n}"\nweight: ${weights[name] ?? n}\n---\n\nBody.\n`);
  }
  for (const [first, last, weight] of checks) {
    const name = `knowledge-check-${String(first).padStart(2, '0')}-${String(last).padStart(2, '0')}.md`;
    writeFileSync(path.join(dir, name), `---\ntitle: Check\nsource_chapters: "${first}-${last}"\nweight: ${weight}\n---\n`);
  }
  return dir;
};

test('weights are derived from what exists: a new check moves only the chapters after its last chapter', () => {
  // Unit 1 is chapters 1–2; its check lands with every chapter still at its number.
  const dir = book([1, 2, 3, 4], [[1, 2, 99]]);
  const plan = plannedWeights(dir).map((e) => [path.relative(dir, e.file).replace('/_index.md', ''), e.current, e.target]);
  assert.deepEqual(plan, [
    ['01-chapter-1', 1, 1], ['02-chapter-2', 2, 2], ['knowledge-check-01-02.md', 99, 3],
    ['03-chapter-3', 3, 4], ['04-chapter-4', 4, 5],
  ], 'the unit\'s own last chapter keeps its weight; the check and every later chapter move');
  // --write applies it and the book is then in order.
  const out = spawnSync(process.execPath, [SCRIPT, 'weights', dir], { encoding: 'utf8' });
  assert.equal(out.status, 1, 'a book out of order exits 1 without --write');
  execFileSync(process.execPath, [SCRIPT, 'weights', dir, '--write']);
  assert.match(readFileSync(path.join(dir, '03-chapter-3', '_index.md'), 'utf8'), /^weight: 4$/m);
  assert.equal(spawnSync(process.execPath, [SCRIPT, 'weights', dir], { encoding: 'utf8' }).status, 0);
});

test('a book\'s appendices take the last weight, after every chapter and check', () => {
  const dir = book([1, 2], [[1, 2, 3]]);
  mkdirSync(path.join(dir, 'appendices'));
  writeFileSync(path.join(dir, 'appendices', '_index.md'), '---\ntitle: Appendices\nweight: 2\n---\n');
  const plan = plannedWeights(dir).map((e) => [path.relative(dir, e.file).replace('/_index.md', ''), e.current, e.target]);
  assert.deepEqual(plan.at(-1), ['appendices', 2, 4], 'two chapters and a check come first');
  execFileSync(process.execPath, [SCRIPT, 'weights', dir, '--write']);
  assert.match(readFileSync(path.join(dir, 'appendices', '_index.md'), 'utf8'), /^weight: 4$/m);
});

test('a check whose last chapter is not authored yet is refused', () => {
  assert.throws(() => plannedWeights(book([1, 2], [[1, 4, 5]])), /no chapter ends where knowledge-check-01-04\.md does/);
});

test('every book in the tree already has its derived weights', () => {
  for (const shelf of ['math', 'life-health-sciences']) {
    const shelfDir = path.join(ROOT, 'content', shelf);
    for (const name of ['prealgebra', 'elementary-algebra', 'intermediate-algebra', 'precalculus', 'biology', 'microbiology', 'anatomy-physiology']) {
      const dir = path.join(shelfDir, name);
      let plan;
      try { plan = plannedWeights(dir); } catch (error) { if (error.code === 'ENOENT') continue; throw error; }
      const off = plan.filter((e) => e.current !== e.target);
      assert.deepEqual(off, [], `${shelf}/${name}`);
    }
  }
});

const HEAD = '---\ntitle: "Knowledge Check: Unit 1 — Chapters 1–2"\nsource_chapters: "1-2"\nweight: 3\n---\n\n{{< callout type="info" >}}\nCovers chapters 1–2.\n{{< /callout >}}\n';
const FOOT = '---\n\n<small>Adapted from OpenStax. Changes: every item is locally written.</small>\n';
const scratch = (n) => `---\ntitle: scratch\n---\n\n## Chapter ${n}: Title ${n}\n\n### ${n}.1 First\n\n{{< textin question="Q${n}?" answer="a${n}" >}}\n\n---\n\n<small>scratch footer</small>\n`;

test('assemble joins the head, the chapter blocks in order, and one footer last', () => {
  const page = assemble(HEAD, [scratch(1), scratch(2)], FOOT);
  assert.equal(page.match(/<small>/g).length, 1, 'the scratch footers are cut');
  assert.ok(page.indexOf('## Chapter 1') < page.indexOf('## Chapter 2'));
  assert.ok(page.trimEnd().endsWith('</small>'), 'the footer is the last element');
  assert.equal(chapterBlocks(scratch(1)).split('\n')[0], '## Chapter 1: Title 1');
  assert.throws(() => assemble(HEAD, [scratch(2), scratch(1)], FOOT), /out of order/);
  assert.throws(() => assemble(HEAD, [scratch(1)], FOOT), /source_chapters "1-2" does not match/);
  assert.throws(() => assemble(HEAD, [scratch(1), scratch(2).replace('### 2.1', '### 3.1')], FOOT), /sits under Chapter 2/);
});

test('assemble keeps the first vector typing line and drops the later ones', () => {
  const vector = (n) => scratch(n).replace('{{< textin', `${VECTOR_TYPING_LINE}\n\n{{< fillin question="V${n}?" answer="\\langle ${n},0\\rangle" >}}\n\n{{< textin`);
  const without = (page) => page.replace(`${VECTOR_TYPING_LINE}\n\n`, '');
  const both = assemble(HEAD, [vector(1), vector(2)], FOOT);
  assert.equal(both.split(VECTOR_TYPING_LINE).length - 1, 1, 'once on the page');
  assert.ok(both.indexOf(VECTOR_TYPING_LINE) < both.indexOf('question="V1?"'), 'in the first block');
  assert.equal(both, assemble(HEAD, [vector(1), without(vector(2))], FOOT), 'the later line goes with its blank line, and nothing else moves');
  // A first block with no vector item is unchanged, and the line stays in the block that has it.
  const second = assemble(HEAD, [scratch(1), vector(2)], FOOT);
  assert.equal(second.split(VECTOR_TYPING_LINE).length - 1, 1);
  assert.ok(second.includes(chapterBlocks(scratch(1))) && second.includes(chapterBlocks(vector(2))), 'both blocks stand as written');
  // A check with no such line is the blocks as they were joined before.
  assert.equal(assemble(HEAD, [scratch(1), scratch(2)], FOOT), `${HEAD.trimEnd()}\n\n${chapterBlocks(scratch(1))}\n\n${chapterBlocks(scratch(2))}\n\n${FOOT.trim()}\n`);
});

test('notes match provenance by stem, keep the ledger\'s verdict and solve, and list gaps', () => {
  const solved = { by: 'orchestrator-solver', result: 'agrees' };
  const exercises = [
    { hash: 'a'.repeat(16), line: 5, kind: 'textin', params: { question: 'The <sub>2</sub> *italic* stem ________.' } },
    { hash: 'b'.repeat(16), line: 9, kind: 'multiplechoice', params: { question: 'An item nobody recorded?' } },
  ];
  const provenance = {
    'The 2 italic stem ________.': 'KC 1 1.1 § Membranes, m1',
    'A stem that is no longer on the page?': 'KC 1 1.2 § glossary cell (d1), m2',
  };
  const { results, missing, unused } = provenanceResults(exercises, provenance, { ['a'.repeat(16)]: { verdict: 'ok', note: 'orchestrator solve (solve-check.mjs)', solved } });
  assert.deepEqual(results, [{ hash: 'a'.repeat(16), verdict: 'ok', note: 'KC 1 1.1 § Membranes, m1', solved }]);
  assert.deepEqual(missing.map((m) => m.line), [9]);
  assert.deepEqual(unused, ['A stem that is no longer on the page?']);
  assert.throws(() => provenanceResults(exercises.slice(0, 1), { 'The 2 italic stem ________.': 'from the membranes section' }), /does not open "KC <n> <N\.M> § …"/);
});

test('an item with no provenance keeps a solved check record it already holds, and only that', () => {
  const solved = { by: 'orchestrator-solver', result: 'agrees' };
  const exercises = ['a', 'b', 'c'].map((letter, index) => ({ hash: letter.repeat(16), line: index + 1, kind: 'fillin', params: { question: `Item ${letter}?` } }));
  const { results, missing, kept } = provenanceResults(exercises, {}, {
    ['a'.repeat(16)]: { verdict: 'ok', note: 'KC 2 5.1 § Review Exercise 441, m53636', solved },
    ['b'.repeat(16)]: { verdict: 'ok', note: 'KC 2 5.1 § Review Exercise 443, m53636' },
    ['c'.repeat(16)]: { verdict: 'ok', note: 'orchestrator solve (solve-check.mjs)', solved },
  });
  assert.deepEqual(results, []);
  assert.deepEqual(kept, ['a'.repeat(16)], 'a block derived from another volume\'s check');
  assert.deepEqual(missing.map((item) => item.line), [2, 3], 'unsolved, or not a check record');
});

test('leaks report a key printed by another item, through the plural fold, but not an item\'s own options or a count', () => {
  const page = [
    '{{< textin question="A structure that ________." answer="dermatophyte" >}}',
    '{{< multiplechoice question="Which fungi grow on skin, like dermatophytes?" answer="Trichophyton" >}}\nTrichophyton\nCandida\n{{< /multiplechoice >}}',
    '{{< multiplechoice question="How many?" answer="three" >}}\ntwo\nthree\n{{< /multiplechoice >}}',
    '{{< multiplechoice question="How many again?" answer="four" >}}\nthree\nfour\n{{< /multiplechoice >}}',
  ].join('\n\n');
  const leaks = findLeaks(page);
  assert.deepEqual(leaks.map((l) => [l.key, l.as, l.part, l.printedLine]), [['dermatophyte', 'dermatophytes', 'stem', 3]]);
});

test('leaks name a multiple choice that offers the option set of one a section or Chapter Review page asks', () => {
  const choice = (...options) => `{{< multiplechoice question="Which?" answer="${options[0]}" >}}\n${options.join('\n')}\n{{< /multiplechoice >}}\n`;
  const pages = [
    { file: 'a.md', markdown: `Text.\n\n${choice('scalar component', 'unit vector', 'component form', 'vector component')}` },
    { file: 'b.md', markdown: `${choice('Yes', 'No')}\n${choice('up', 'down')}\n${choice('$-\\hat{\\mathbf{i}}$', '$\\hat{\\mathbf{j}}$')}` },
  ];
  const read = (...options) => sharedOptionSets(`Head.\n\n${choice(...options)}`, pages).flatMap(({ line, asked }) => asked.map((item) => [line, item.file, item.line, item.shared, item.of, item.same]));
  assert.deepEqual(read('Unit vector', 'vector component', 'scalar component', 'component form'), [[3, 'a.md', 3, 4, 4, true]], 'the set in another order and case');
  assert.deepEqual(read('unit vector', 'vector component', 'scalar component', 'position vector'), [[3, 'a.md', 3, 3, 4, false]], 'all but one');
  assert.deepEqual(read('unit vector', 'vector component', 'position vector', 'null vector'), [], 'two of four');
  assert.deepEqual(read('Yes', 'No'), []);
  assert.deepEqual(read('True', 'False'), []);
  assert.deepEqual(read('down', 'up').length, 1, 'a pair, whole');
  assert.deepEqual(read('up', 'left', 'right'), [], 'one of a pair is no set');
  assert.deepEqual(read('$\\hat{\\mathbf{i}}$', '$\\hat{\\mathbf{j}}$'), [], 'a sign is part of an option');
  // Through the command: the pages of the book the path names, and never a failure.
  const page = path.join(ROOT, 'content/physical-sciences/chemistry/knowledge-check-12-15.md');
  const run = spawnSync(process.execPath, [SCRIPT, 'leaks', page], { encoding: 'utf8' });
  assert.equal(run.status, 0, run.stderr);
  assert.match(run.stdout, /options at line \d+ are 4 of the 5 of 1 multiple choice item\(s\) the book already asks: content\/physical-sciences\/chemistry\/12-kinetics\/02-[\w-]+\.md:\d+\n/);
});

test('leaks read a fill-in: its key as a number another item prints, however it is written', () => {
  // Chemistry 3.3 chains its worked examples: one answers 0.839 M and the
  // next takes 0.839 M as its given datum. Both on one check is a leak the
  // word-only reading never saw.
  const page = [
    '### 3.3 Molarity', '',
    '{{< fillin question="A 0.500-L vinegar solution contains 25.2 g of acetic acid. What is its molarity?" answer="0.839" answerForm="sig-figs:3 last-digit:1" >}}', '',
    '{{< fillin question="The concentration of acetic acid in white vinegar is 0.839 *M*. What volume of vinegar contains 75.6 g of acetic acid?" answer="1.50" answerForm="sig-figs:3 last-digit:1" >}}', '',
    '{{< fillin question="How many atoms are in the sample? It weighs $4.74\\times10^{22}$ times one atom." answer="5.00" answerForm="sig-figs:3 last-digit:0" >}}', '',
    '{{< fillin question="How many copper atoms are in 5.00 g of copper wire?" answer="4.74\\times10^{22}" answerForm="sig-figs:3 last-digit:1" >}}', '',
    '{{< fillin question="How many significant figures does 12 have?" answer="2" answerForm="whole-number" >}}', '',
  ].join('\n');
  const leaks = findLeaks(page).map((leak) => [leak.key, leak.keyLine, leak.printedLine, leak.part]);
  assert.deepEqual(leaks.filter(([key]) => key === '0.839'), [['0.839', 3, 5, 'stem']], 'the next example\'s datum');
  assert.ok(leaks.some(([key, , printedLine]) => key === '4.74\\times10^{22}' && printedLine === 7), 'a power of ten written in TeX is the same number');
  assert.ok(leaks.some(([key, , printedLine]) => key === '5.00' && printedLine === 9), 'and so is a datum printed to the same figures');
  assert.ok(!leaks.some(([key]) => key === '2'), 'a count is never reported: two digits or fewer recur by chance');
});

const cnxml = (body) => `<?xml version="1.0"?><document xmlns="http://cnx.rice.edu/cnxml"><content>${body}</content></document>`;
const worked = (id, title, question, solution, check = 'Another one?') => `<example id="${id}"><para><title>${title}</title>${question}</para>`
  + `<para><title>Solution</title>${solution}</para><para><title>Check Your Learning</title>${check}</para><note><title>Answer:</title><para>9.99 M</para></note></example>`;
const MOLARITY = cnxml(
  worked('ex1', 'Calculating Molar Concentrations', 'A 355-mL soft drink sample contains 0.133 mol of sucrose (45.5 g of table sugar). What is the molar concentration of sucrose in the beverage?',
    'The volume must be converted from mL to L: M = 0.133 mol / 0.355 L = 0.375 <emphasis effect="italics">M</emphasis>',
    'A teaspoon of table sugar contains about 0.01 mol sucrose. What is the molarity of sucrose if a teaspoon of sugar has been dissolved in a cup of tea with a volume of 200 mL?')
  + worked('ex2', 'Predicting the Formula of a Compound with a Polyatomic Anion', 'Baking powder contains calcium dihydrogen phosphate, an ionic compound composed of the ions Ca<sup>2+</sup> and H<sub>2</sub>PO<sub>4</sub><sup>−</sup>. What is the formula of this compound?',
    'This requires a ratio of one Ca<sup>2+</sup> ion to two dihydrogen phosphate ions. We designate this by enclosing the formula in parentheses and adding a subscript 2. The formula is Ca(H<sub>2</sub>PO<sub>4</sub>)<sub>2</sub>.'),
);
const check = (...items) => ['## Chapter 3: Composition', '', '### 3.3 Molarity', '', ...items.flatMap((item) => [item, ''])].join('\n');
const SOFT_DRINK = 'A 355-mL soft drink sample contains 0.133 mol of sucrose (45.5 g of table sugar). What is the molar concentration of sucrose in the beverage? Enter the molarity in mol/L.';
const BAKING = 'Baking powder contains calcium dihydrogen phosphate, an ionic compound composed of the ions Ca²⁺ and H₂PO₄⁻. What is the formula of this compound?';
const moduleOf = (section) => (section === '3.3' ? MOLARITY : null);

test('sources: a fill-in or a formula on a keyed-only book\'s check re-asks a worked example and keys what its Solution prints', () => {
  const good = checkSources(check(
    `{{< fillin question="${SOFT_DRINK}" answer="0.375" answerForm="sig-figs:3 last-digit:0" >}}`,
    `{{< textin question="${BAKING}" answer="Ca(H₂PO₄)₂" answerForm="formula" >}}`,
    // A recall item and a selfcheck are a reader's to check, not this gate's.
    '{{< textin question="A solution\'s concentration in moles of solute per liter of solution is its ________." answer="molarity" >}}',
  ), moduleOf);
  assert.deepEqual(good, { confirmed: 2, failures: [] });
});

test('sources refuse a key the Solution does not print, other figures than it shows, a datum of the question, and an item that is no worked example', () => {
  const lines = (page) => checkSources(page, moduleOf).failures.map((failure) => failure.detail);
  assert.match(lines(check(`{{< fillin question="${SOFT_DRINK}" answer="0.374" answerForm="sig-figs:3 last-digit:0" >}}`))[0], /keys "0\.374", which the Solution of worked example ex1 does not print/);
  assert.match(lines(check(`{{< fillin question="${SOFT_DRINK}" answer="0.375" answerForm="sig-figs:4 last-digit:0" >}}`))[0], /declares sig-figs:4/);
  assert.match(lines(check(`{{< fillin question="${SOFT_DRINK}" answer="0.133" answerForm="sig-figs:3 last-digit:0" >}}`))[0], /a number worked example ex1's own question prints/);
  assert.match(lines(check(`{{< textin question="${BAKING}" answer="CaH₂PO₄" answerForm="formula" >}}`))[0], /does not print as one formula/);
  // The example's own Check Your Learning is spent on the section page, and
  // an item written from nothing is an author-derived key.
  const spent = 'A teaspoon of table sugar contains about 0.01 mol sucrose. What is the molarity of sucrose if a teaspoon of sugar has been dissolved in a cup of tea with a volume of 200 mL?';
  assert.match(lines(check(`{{< fillin question="${spent}" answer="0.05" answerForm="sig-figs:1 last-digit:0" >}}`))[0], /is not the question of a worked example of Section 3\.3/);
  assert.match(lines(check('{{< fillin question="What is the molarity of 2.00 mol of salt in 4.00 L of solution?" answer="0.500" answerForm="sig-figs:3 last-digit:0" >}}'))[0], /is not the question of a worked example/);
  // An item above the first section heading, or under a section the map lacks, has no module to be read against.
  assert.match(checkSources(`{{< fillin question="${SOFT_DRINK}" answer="0.375" answerForm="sig-figs:3 last-digit:0" >}}\n`, moduleOf).failures[0].detail, /no "### N\.M" heading/);
  assert.match(lines(check(`{{< fillin question="${SOFT_DRINK}" answer="0.375" answerForm="sig-figs:3 last-digit:0" >}}`).replace('### 3.3', '### 9.9'))[0], /Section 9\.9, which the source map does not hold/);
});

test('sources: on a book with its own periodic table, a key near the source\'s print is confirmed only when the section page prints it', () => {
  const elements = loadElements();
  const item = `{{< fillin question="${SOFT_DRINK}" answer="0.376" answerForm="sig-figs:3 last-digit:1" >}}`;
  const section = (value) => () => `Dividing gives:\n\n$$\\frac{0.133}{0.355} = ${value}\\ M$$\n\n{{< fillin question="Another?" answer="0.376" answerForm="sig-figs:3 last-digit:1" >}}\n`;
  // The section's worked example was recomputed and prints the check's key.
  assert.deepEqual(checkSources(check(item), moduleOf, { elements, pageOf: section('0.376') }), { confirmed: 1, failures: [] });
  // The section still prints the source's number: the check and the section would give two answers.
  // (The section's own item keying 0.376 is a parameter, not its body.)
  assert.match(checkSources(check(item), moduleOf, { elements, pageOf: section('0.375') }).failures[0].detail,
    /keys "0\.376" where the source's Solution of worked example ex1 prints 0\.375, and the body of Section 3\.3's page does not print 0\.376/);
  // A book with no table of its own has no such reading, and neither has an item graded to the digit.
  assert.match(checkSources(check(item), moduleOf).failures[0].detail, /does not print \(key-differs\)/);
  assert.match(checkSources(check(item.replace('last-digit:1', 'last-digit:0')), moduleOf, { elements, pageOf: section('0.376') }).failures[0].detail, /does not print \(key-differs\)/);
  // A key three units away is a wrong key with any table.
  assert.match(checkSources(check(item.replace('0.376', '0.378')), moduleOf, { elements, pageOf: section('0.378') }).failures[0].detail, /does not print \(key-differs\)/);
});

test('a Solution is prose: a formula is found as any run of its words, in the source\'s spaced subscripts', () => {
  const solution = 'We designate this by adding a subscript 2. The formula is Ca(H _2 PO _4 ) _2 . Finally: (C 5 H 7 N) 2 = C 10 H 14 N 2';
  assert.equal(solutionPrints(solution, 'Ca(H₂PO₄)₂', 'formula'), true);
  assert.equal(solutionPrints(solution, 'C₁₀H₁₄N₂', 'formula'), true);
  assert.equal(solutionPrints(solution, 'CaH₂PO₄', 'formula'), false);
  assert.equal(solutionPrints('This is the aluminum cation, Al^{3+} .', 'Al³⁺', 'formula'), true);
  // A mass-action expression (12.6), read with its left side by the grader's reader.
  assert.equal(solutionPrints('Setting the rates equal gives: [F] = ( k _1 [F _2 ] / k _{−1} )^{1/2} , as required.', '[F] = (k₁[F₂]/k₋₁)¹⁄²', 'mass-action'), true);
  assert.equal(solutionPrints('Setting the rates equal gives: [F] = ( k _{−1} [F _2 ] / k _1 )^{1/2} .', '[F] = (k₁[F₂]/k₋₁)¹⁄²', 'mass-action'), false);
  assert.equal(solutionPrints('This is the aluminum cation, Al^{3+} .', 'Al³⁻', 'formula'), false);
});

test('a scratch copy at a mirrored path is read as the book it mirrors', () => {
  const { book, sections } = bookSections(path.join(tmpdir(), 'kc', 'ch03', 'content', 'physical-sciences', 'chemistry'), ROOT);
  assert.equal(book, 'chemistry');
  assert.equal(sections.get('3.3').moduleId, 'm68703');
  assert.equal(bookSections(path.join(ROOT, 'content', 'life-health-sciences', 'biology'), ROOT).book, 'biology');
});

test('the committed checks pass the sources gate', () => {
  // Every keyed-only book's check under content/; the other books' checks are passed over.
  const out = spawnSync(process.execPath, [SCRIPT, 'sources', path.join(ROOT, 'content')], { encoding: 'utf8', cwd: ROOT });
  assert.equal(out.status, 0, out.stdout + out.stderr);
  assert.match(out.stdout, /failure\(s\)/);
});


test('a check\'s configuration or ordering is held to a worked Solution that prints it whole (Chemistry 2e chapter 6)', () => {
  const sulfur = 'The electron configuration is 1 s^{2} 2 s^{2} 2 p^{6} 3 s^{2} 3 p^{4} . This is sulfur.';
  assert.equal(solutionPrints(sulfur, '1s²2s²2p⁶3s²3p⁴', 'configuration'), true);
  assert.equal(solutionPrints(sulfur, '1s²2s²2p⁶3s²3p⁴'.replace('3s²3p⁴', '3p⁴3s²'), 'configuration'), true, 'in another order of subshells');
  assert.equal(solutionPrints(sulfur, '1s²2s²2p⁶3s²', 'configuration'), false, 'the first subshells of a longer configuration');
  assert.equal(solutionPrints(sulfur, '2s²2p⁶3s²3p⁴', 'configuration'), false, 'its last subshells');
  assert.equal(solutionPrints('so the order is Rb < Li < N < F here.', 'Rb < Li < N < F', 'ordering'), true);
  assert.equal(solutionPrints('so the order is Rb < Li < N < F here.', 'Li < N < F', 'ordering'), false);
  // A set of quantum numbers (6.3), bare or labelled, the spin in the source's MathML; a set read out of a longer run of numbers is not one.
  assert.equal(solutionPrints('One possible set is 4 0 0 ( 1 )/( 2 ) for that electron.', '4 0 0 +1/2', 'quantum-numbers'), true);
  assert.equal(solutionPrints('The set is n = 2, l = 1, m _l = −1, m _s = + ( 1 )/( 2 ) .', '2 1 −1 +1/2', 'quantum-numbers'), true);
  assert.equal(solutionPrints('n l m _l s 4 0 0 + ( 1 )/( 2 ) 4 1 −1 − ( 1 )/( 2 )', '4 1 −1 −1/2', 'quantum-numbers'), true, 'a row of the table');
  assert.equal(solutionPrints('One possible set is 4 0 0 ( 1 )/( 2 ) for that electron.', '4 0 0 −1/2', 'quantum-numbers'), false, 'the other spin');
  assert.equal(solutionPrints('The values 3 4 0 0 ( 1 )/( 2 ) run on.', '4 0 0 +1/2', 'quantum-numbers'), false, 'the last four of five values');
});


test('a worked Solution in prose: labelled configurations, the whole ranking, a set given label by label (Chemistry 2e chapters 6–7)', () => {
  const cations = 'First, write the electron configuration for the neutral atoms: Zn: [Ar]3 d^{10} 4 s^{2} Cr: [Ar]3 d^{5} 4 s^{1} Next, remove electrons from the highest energy orbital. Thus, we find the following electron configurations of the ions: Zn^{2+} : [Ar]3 d^{10} Cr^{3+} : [Ar]3 d^{3}';
  assert.deepEqual(proseConfigurations(cations).map((entry) => [entry.symbol, entry.charged, entry.printed]), [
    ['Zn', false, '[Ar]3 d^{10} 4 s^{2}'], ['Cr', false, '[Ar]3 d^{5} 4 s^{1}'], ['Zn', true, '[Ar]3 d^{10}'], ['Cr', true, '[Ar]3 d^{3}'],
  ]);
  assert.deepEqual(proseConfigurations('Se^{2–} : [Ar]3 d^{10} 4 s^{2} 4 p^{6} I^{–} : [Kr]4 d^{10} 5 s^{2} 5 p^{6}').map((entry) => entry.symbol), ['Se', 'I']);
  assert.deepEqual(proseConfigurations('The configuration is 1 s^{2} 2 s^{2} .'), [], 'one configuration is no list');
  const radii = 'Radius increases as we move down a group, so Ge < Fl (Note: Fl is the symbol for flerovium). Radius decreases as we move across a period, so Kr < Br < Ge. Putting the trends together, we obtain Kr < Br < Ge < Fl.';
  assert.equal(Math.max(...printedOrderings(radii).map((canon) => canon.split(' < ').length)), 4);
  const phosphorus = 'The last electron added is a 3 p electron. Therefore, n = 3 and, for a p -type orbital, l = 1. The m _l value could be –1, 0, or +1. The three p orbitals are degenerate, so any of these m _l values is correct. For unpaired electrons, convention assigns the value of + ( 1 )/( 2 ) for the spin quantum number; thus, m s = + ( 1 )/( 2 ) .';
  assert.deepEqual(proseQuantumSets(phosphorus), ['3 1 -1 +1/2', '3 1 0 +1/2', '3 1 1 +1/2']);
  assert.deepEqual(proseQuantumSets('Therefore, n = 3 and l = 1.'), [], 'a set needs all four labels');
});

{
  const CHEM = path.join(ROOT, 'sources/openstax/osbooks-chemistry-bundle/modules');
  const ids = { '6.4': 'm68734', '6.5': 'm68735', '7.1': 'm68737', '7.4': 'm68740', '8.4': 'm68747' };
  const skip = !Object.values(ids).every((id) => existsSync(path.join(CHEM, id, 'index.cnxml')));
  const realModule = (section) => (ids[section] ? readFileSync(path.join(CHEM, ids[section], 'index.cnxml'), 'utf8') : null);
  const heading = { '6.4': '### 6.4 Electronic Structure of Atoms', '6.5': '### 6.5 Periodic Variations', '7.1': '### 7.1 Ionic Bonding', '7.4': '### 7.4 Formal Charges', '8.4': '### 8.4 Molecular Orbital Theory' };
  const one = (section, item) => checkSources(['## Chapter N: Title', '', heading[section], '', item, ''].join('\n'), realModule);
  const TYPE_CONFIG = 'Type each subshell followed by its number of electrons, with a space between subshells.';
  const CATIONS = `There are at least 14 elements categorized as “essential trace elements” for the human body. They are called “essential” because they are required for healthy bodily functions, “trace” because they are required only in small amounts, and “elements” in spite of the fact that they are really ions. Two of these essential trace elements, chromium and zinc, are required as Cr³⁺ and Zn²⁺. Write the electron configurations of these cations. Enter the electron configuration of the chromium ion. ${TYPE_CONFIG}`;
  const ANIONS = `Selenium and iodine are two essential trace elements that form anions. Write the electron configurations of the anions. Enter the electron configuration of the selenium ion. ${TYPE_CONFIG}`;
  const RADII = 'Predict the order of increasing covalent radius for Ge, Fl, Br, Kr. Type the symbols in the order you rank them, separated by <.';
  const PHOSPHORUS = 'What is the electron configuration and orbital diagram for a phosphorus atom? What are the four quantum numbers for the last electron added? Enter the four quantum numbers. Type the four values in the order n, l, mₗ, mₛ, separated by spaces.';
  const ICL4 = 'Assign formal charges to each atom in the interhalogen ion ICl₄⁻. Enter the formal charge of I as a signed number, the sign first, as +2 or −2.';
  const O2 = 'Draw the molecular orbital diagram for the oxygen molecule, O₂. From this diagram, calculate the bond order for O₂. How does this diagram account for the paramagnetism of O₂? Enter the bond order.';
  const textin = (question, answer, form) => `{{< textin question="${question}" answer="${answer}" answerForm="${form}" >}}`;
  const fillin = (question, answer, form) => `{{< fillin question="${question}" answer="${answer}" answerForm="${form}" >}}`;

  test('sources read Knowledge Check block 3\'s shapes against the worked Solution, and refuse a sibling\'s key (Chemistry 2e chapters 6–8)', { skip }, () => {
    const ok = (section, item) => assert.deepEqual(one(section, item), { confirmed: 1, failures: [] }, item);
    const refused = (section, item, pattern) => assert.match(one(section, item).failures[0]?.detail ?? '(confirmed)', pattern, item);
    ok('7.1', textin(CATIONS, '[Ar]3d³', 'configuration'));
    refused('7.1', textin(CATIONS, '[Ar]3d¹⁰', 'configuration'), /for the configuration its closing sentence names/);
    refused('7.1', textin(CATIONS, '[Ar]3d⁵4s¹', 'configuration'), /for the configuration its closing sentence names/);
    ok('7.1', textin(ANIONS, '[Ar]3d¹⁰4s²4p⁶', 'configuration'));
    refused('7.1', textin(ANIONS, '[Kr]4d¹⁰5s²5p⁶', 'configuration'), /for the configuration its closing sentence names/);
    ok('6.5', textin(RADII, 'Kr < Br < Ge < Fl', 'ordering'));
    refused('6.5', textin(RADII, 'Ge < Fl', 'ordering'), /a step of the Solution/);
    refused('6.5', textin(RADII, 'Kr < Br < Ge', 'ordering'), /a step of the Solution/);
    ok('6.4', textin(PHOSPHORUS, '3 1 0 +1/2', 'quantum-numbers'));
    refused('6.4', textin(PHOSPHORUS, '3 0 0 +1/2', 'quantum-numbers'), /does not print as one quantum-numbers/);
    refused('6.4', textin(PHOSPHORUS, '3 1 0 -1/2', 'quantum-numbers'), /does not print as one quantum-numbers/);
    ok('7.4', fillin(ICL4, '-1', 'whole-number'));
    refused('7.4', fillin(ICL4, '0', 'whole-number'), /does not print/);
    // O₂'s subscript is no number the question gives; the 4 inside the fraction is no bond order.
    ok('8.4', fillin(O2, '2', 'decimal-or-fraction'));
    refused('8.4', fillin(O2, '4', 'decimal-or-fraction'), /does not print/);
  });
}

{
  const CHEM = path.join(ROOT, 'sources/openstax/osbooks-chemistry-bundle/modules');
  const ids = { '6.3': 'm68733', '6.4': 'm68734' };
  const skip = !Object.values(ids).every((id) => existsSync(path.join(CHEM, id, 'index.cnxml')));
  const realModule = (section) => (ids[section] ? readFileSync(path.join(CHEM, ids[section], 'index.cnxml'), 'utf8') : null);
  const one = (section, item) => checkSources(['## Chapter 6: Title', '', `### ${section} Title`, '', item, ''].join('\n'), realModule);
  const TYPE_CONFIG = 'Type each subshell followed by its number of electrons, with a space between subshells.';
  const ion = (symbol, answer) => `{{< textin question="What is the electron configuration of ${symbol}? ${TYPE_CONFIG}" answer="${answer}" answerForm="configuration" >}}`;
  const SHELL = 'Calculate the maximum number of electrons that can occupy a shell with $n = 5$. Note you are only looking at the orbitals with the specified $n$ value, not those at lower energies.';
  const shell = (answer) => `{{< fillin question="${SHELL}" answer="${answer}" answerForm="whole-number" >}}`;

  test('one part of a lettered worked example: its lead-in restated for the one, held to that part\'s answer (Chemistry 6.4\'s ions, 6.3\'s shells)', { skip }, () => {
    const ok = (section, item) => assert.deepEqual(one(section, item), { confirmed: 1, failures: [] }, item);
    const refused = (section, item, pattern) => assert.match(one(section, item).failures[0]?.detail ?? '(confirmed)', pattern, item);
    // (e) Sm³⁺ after the source's stray "(e).": the last form after "=", not the first, and no other part's.
    ok('6.4', ion('Sm³⁺', '1s²2s²2p⁶3s²3p⁶4s²3d¹⁰4p⁶5s²4d¹⁰5p⁶4f⁵'));
    refused('6.4', ion('Sm³⁺', '1s²2s²2p⁶3s²3p⁶4s²3d¹⁰4p⁶5s²4d¹⁰5p⁶6s²4f⁶'), /for the configuration its closing sentence names/);
    refused('6.4', ion('Sm³⁺', '1s²2s²2p⁶'), /does not print as one configuration/);
    refused('6.4', ion('Sm³⁺', '1s²2s²2p⁶3s²3p⁶3d⁶'), /does not print as one configuration/);
    ok('6.4', ion('Fe²⁺', '1s²2s²2p⁶3s²3p⁶3d⁶'));
    ok('6.4', ion('Al²⁺', '1s²2s²2p⁶3s¹'));
    // (b) n = 5 with the question's shared closing: 50 electrons, not (a)'s 8 or (b)'s 25 orbitals.
    ok('6.3', shell('50'));
    refused('6.3', shell('8'), /does not print/);
    refused('6.3', shell('25'), /does not print/);
  });
}

{
  const CHEM = path.join(ROOT, 'sources/openstax/osbooks-chemistry-bundle/modules');
  const ids = { '10.3': 'm68768', '10.6': 'm68773', '11.3': 'm68782', '11.4': 'm68783' };
  const skip = !Object.values(ids).every((id) => existsSync(path.join(CHEM, id, 'index.cnxml')));
  const realModule = (section) => (ids[section] ? readFileSync(path.join(CHEM, ids[section], 'index.cnxml'), 'utf8') : null);
  const one = (section, item) => checkSources(['## Chapter N: Title', '', `### ${section} Title`, '', item, ''].join('\n'), realModule);
  const fillin = (question, answer, form) => `{{< fillin question="${question}" answer="${answer}" answerForm="${form}" >}}`;
  const NACL = 'Calculate the mole fraction of solute and solvent in a 3.0 *m* solution of sodium chloride.';
  const HENRY = 'At 20 °C, the concentration of dissolved oxygen in water exposed to gaseous oxygen at a partial pressure of 101.3 kPa is $1.38 \\times 10^{-3}$ mol/L. Use Henry’s law to determine the solubility of oxygen when its partial pressure is 20.7 kPa, the approximate pressure of oxygen in earth’s atmosphere. Enter the solubility in mol/L.';
  const SWEAT = 'One way our body is cooled is by evaporation of the water in sweat. In very hot climates, we can lose 1.5 L of sweat or more per day. Although sweat is not pure water, we can get an approximate value of the amount of heat removed by evaporation by assuming that it is. How much heat is required to evaporate 1.5 L of water (1.5 kg) at $T$ = 37 °C (normal body temperature); $\\Delta H_\\text{vap}$ = 43.46 kJ/mol at 37 °C. Enter the heat in kilojoules.';
  const CALCIUM = 'Calcium crystallizes in a face-centered cubic structure. The edge length of its unit cell is 558.8 pm. What is the atomic radius of Ca in this structure? Enter the radius in picometers.';

  test('sources read Knowledge Check block 4\'s shapes: a mole fraction is no molar amount, a negative power of ten, two figures from a table (Chemistry 2e chapters 10–11)', { skip }, () => {
    const ok = (section, item) => assert.deepEqual(one(section, item), { confirmed: 1, failures: [] }, item);
    const refused = (section, item, pattern) => assert.match(one(section, item).failures[0]?.detail ?? '(confirmed)', pattern, item);
    // "mole fraction" in the closing is not "moles": 0.95 is printed, and the working's 55 mol is not held against it.
    ok('11.4', fillin(`${NACL} Enter the mole fraction of the solvent, H₂O.`, '0.95', 'sig-figs:2 last-digit:1'));
    ok('11.4', fillin(`${NACL} Enter the mole fraction of the solvent, water.`, '0.95', 'sig-figs:2 last-digit:1'));
    // …and a closing that names the formula holds the item to that formula's fraction.
    refused('11.4', fillin(`${NACL} Enter the mole fraction of the solvent, H₂O.`, '0.052', 'sig-figs:2 last-digit:1'), /for the value for H2O|does not print/);
    ok('11.3', fillin(HENRY, '2.82\\times10^{-4}', 'sig-figs:3 last-digit:0'));
    refused('11.3', fillin(HENRY, '2.82\\times10^{-3}', 'sig-figs:3 last-digit:0'), /does not print/);
    refused('11.3', fillin(HENRY, '1.38\\times10^{-3}', 'sig-figs:3 last-digit:0'), /./);
    ok('10.3', fillin(SWEAT, '3.6\\times10^{3}', 'sig-figs:2 last-digit:1'));
    refused('11.3', fillin(HENRY, '2.82\\times10^{-4}', 'sig-figs:2 last-digit:0'), /sig-figs:2/);
    ok('10.6', fillin(CALCIUM, '197.6', 'sig-figs:4 last-digit:0'));
    refused('10.6', fillin(CALCIUM, '1.54', 'sig-figs:4 last-digit:0'), /does not print/);
  });
}

test('leaks read an equation field\'s accept member as an equation, either way round (November 30, 2026)', () => {
  const page = [
    '### 14.1 Brønsted-Lowry Acids and Bases', '',
    '{{< textin question="Enter the equation for the reaction of NH₃ with H⁺." answer="NH₃(aq) + H⁺(aq) ⟶ NH₄⁺(aq)" accept="NH₃(aq) + H₂O(l) ⟶ NH₄⁺(aq) + OH⁻(aq)" answerForm="equation" >}}', '',
    '{{< multiplechoice question="In $\\ce{NH4+ + OH- -> NH3 + H2O}$, which species is the base?" answer="OH⁻" >}}\nNH₄⁺\nOH⁻\n{{< /multiplechoice >}}', '',
    '{{< multiplechoice question="Which species takes nh3 aq h2o l nh4 aq oh aq in turn?" answer="none" >}}\nnone\nall\n{{< /multiplechoice >}}',
  ].join('\n');
  const leaks = findLeaks(page).map((leak) => [leak.key, leak.as, leak.part, leak.printedLine]);
  assert.deepEqual(leaks.filter(([key]) => key.includes('OH⁻(aq)')), [['NH₃(aq) + H₂O(l) ⟶ NH₄⁺(aq) + OH⁻(aq)', 'its reverse', 'stem', 5]], 'found as an equation, and never as its words');
});

{
  // The gate probe of Knowledge Check block 5 (December 2, 2026): one item of
  // each shape new to a check, with its right key and a wrong one — a sibling
  // part's or experiment's answer, a number the Solution substitutes on the
  // way, an equation cut short, a distractor keyed. Each refusal below was a
  // confirmation, and each right key of a mass-action item a refusal.
  const CHEM = path.join(ROOT, 'sources/openstax/osbooks-chemistry-bundle/modules');
  const ids = { '12.1': 'm68786', '13.2': 'm68798', '13.4': 'm68801', '14.1': 'm68803', '14.2': 'm68804', '14.3': 'm68805', '14.4': 'm68806', '15.1': 'm68811' };
  const skip = !Object.values(ids).every((id) => existsSync(path.join(CHEM, id, 'index.cnxml')));
  const realModule = (section) => (ids[section] ? readFileSync(path.join(CHEM, ids[section], 'index.cnxml'), 'utf8') : null);
  const one = (section, item) => checkSources(['## Chapter N: Title', '', `### ${section} Title`, '', item, ''].join('\n'), realModule);
  const textin = (question, answer, form) => `{{< textin question="${question}" answer="${answer}" answerForm="${form}" >}}`;
  const fillin = (question, answer, form) => `{{< fillin question="${question}" answer="${answer}"${form ? ` answerForm="${form}"` : ''} >}}`;
  const choice = (question, answer, options) => `{{< multiplechoice question="${question}" answer="${answer}" >}}\n${options.join('\n')}\n{{< /multiplechoice >}}`;
  const term = (coefficient, species) => `${coefficient}\\frac{\\Delta[\\ce{${species}}]}{\\Delta t}`;
  const chain = (c) => `$${term(c[0], 'NH3')} = ${term(c[1], 'O2')} = ${term(c[2], 'NO')} = ${term(c[3], 'H2O')}$`;
  const CHAINS = [chain(['-4', '-5', '4', '6']), chain(['-\\frac{1}{4}', '-\\frac{1}{5}', '\\frac{1}{4}', '\\frac{1}{6}']),
    chain(['\\frac{1}{4}', '\\frac{1}{5}', '\\frac{1}{4}', '\\frac{1}{6}']), chain(['-', '-', '', ''])];
  const RATES = 'The first step in the production of nitric acid is the combustion of ammonia: $\\ce{4NH3(g) + 5O2(g) -> 4NO(g) + 6H2O(g)}$. Write the equations that relate the rates of consumption of the reactants and the rates of formation of the products. Which equations relate them?';
  const QC = 'Write the concentration-based reaction quotient expression for the following reaction: 3O₂(g) ⇌ 2O₃(g). Write it as Qc.';
  const KP = 'Write the equation relating Kc to KP for the following reaction: N₂(g) + 3H₂(g) ⇌ 2NH₃(g). Write KP in terms of Kc, R, and T.';
  const EXPERIMENT = 'Given here are the starting concentrations of reactants and products for an experiment involving this reaction: $\\ce{CO(g) + H2O(g) <=> CO2(g) + H2(g)}$, $K_c$ = 0.64 ([CO]ᵢ = 0.020 *M*, [H₂O]ᵢ = 0.020 *M*, [CO₂]ᵢ = 0.0040 *M*, [H₂]ᵢ = 0.0040 *M*). Determine in which direction the reaction proceeds as it goes to equilibrium.';
  const TRIIODIDE = 'Iodine molecules react reversibly with iodide ions to produce triiodide ions: $\\ce{I2(aq) + I-(aq) <=> I3-(aq)}$. If a solution with the concentrations of I₂ and I⁻ both equal to $1.000 \\times 10^{-3}$ *M* before reaction gives an equilibrium concentration of I₂ of $6.61 \\times 10^{-4}$ *M*, what is the equilibrium constant for the reaction? Enter the value of $K_c$.';
  const SULFITE = 'Write an equation representing the reaction of HSO₃⁻ as a base with HI.';
  const STOMACH = 'What is the pH of stomach acid, a solution of HCl with a hydronium ion concentration of $1.2 \\times 10^{-3}$ *M*? Enter the pH.';
  const NITROUS = 'Calculate the percent ionization of a 0.125-*M* solution of nitrous acid (a weak acid), with a pH of 2.09. Enter the percent ionization as a number, without the percent sign.';
  const KBR = 'Determine whether an aqueous solution of the following salt is acidic, basic, or neutral: KBr.';
  const STRUVITE = 'Write the dissolution equation and the solubility product expression for the following slightly soluble ionic compound: Mg(NH₄)PO₄, magnesium ammonium phosphate, an essentially insoluble substance used in tests for magnesium.';
  const SEA_WATER = 'The first step in the preparation of magnesium metal is the precipitation of Mg(OH)₂ from sea water by the addition of lime, Ca(OH)₂, a readily available inexpensive source of OH⁻ ion: $\\ce{Mg(OH)2(s) <=> Mg^2+(aq) + 2OH-(aq)}$, $K_\\text{sp}$ = $8.9 \\times 10^{-12}$. The concentration of Mg²⁺(*aq*) in sea water is 0.0537 *M*. Will Mg(OH)₂ precipitate when enough Ca(OH)₂ is added to give a [OH⁻] of 0.0010 *M*?';

  test('sources read Knowledge Check block 5\'s shapes, each part and case of a worked Solution apart, and refuse its working (Chemistry 2e chapters 12–15)', { skip }, () => {
    const ok = (section, item) => assert.deepEqual(one(section, item), { confirmed: 1, failures: [] }, item);
    const refused = (section, item, pattern) => assert.match(one(section, item).failures[0]?.detail ?? '(confirmed)', pattern, item);
    // A chain of rate expressions after the Solution's lead-in: the source's chain, never a confusion.
    ok('12.1', choice(RATES, CHAINS[1], CHAINS));
    for (const distractor of [0, 2, 3]) refused('12.1', choice(RATES, CHAINS[distractor], CHAINS), /wrong-option/);
    // A mass-action expression in the source's spaced MathML, and a link of a chain.
    ok('13.2', textin(QC, 'Qc = [O₃]²/[O₂]³', 'mass-action'));
    refused('13.2', textin(QC, 'Qc = [O₂]³/[O₃]²', 'mass-action'), /does not print as one mass-action/);
    ok('13.2', textin(KP, 'KP = Kc(RT)⁻²', 'mass-action'));
    refused('13.2', textin(KP, 'KP = Kc', 'mass-action'), /does not print as one mass-action/);
    refused('13.2', textin(KP, 'KP = Kc(RT)⁻¹', 'mass-action'), /does not print as one mass-action/);
    // One experiment of three: its own quotient and direction, not the next one's.
    ok('13.2', fillin(`${EXPERIMENT} Enter the reaction quotient, $Q_c$.`, '0.040', 'sig-figs:2 last-digit:0'));
    refused('13.2', fillin(`${EXPERIMENT} Enter the reaction quotient, $Q_c$.`, '1.4\\times10^{2}', 'sig-figs:2 last-digit:0'), /does not print/);
    ok('13.2', choice(EXPERIMENT, 'forward', ['forward', 'reverse']));
    refused('13.2', choice(EXPERIMENT, 'reverse', ['forward', 'reverse']), /key-differs/);
    // The constant the closing asks, never the concentration substituted on the way.
    ok('13.4', fillin(TRIIODIDE, '776', 'sig-figs:3 last-digit:0'));
    refused('13.4', fillin(TRIIODIDE, '3.39\\times10^{-4}', 'sig-figs:3 last-digit:0'), /on the way to the quantity the closing asks/);
    // A lettered part's equation, whole.
    ok('14.1', textin(SULFITE, 'HSO₃⁻(aq) + HI(aq) ⇌ H₂SO₃(aq) + I⁻(aq)', 'equation'));
    refused('14.1', textin(SULFITE, 'HSO₃⁻(aq) + HI(aq) ⇌ H₂SO₃(aq)', 'equation'), /does not print as one equation/);
    refused('14.1', textin(SULFITE, 'HSO₃⁻(aq) + OH⁻(aq) ⇌ SO₃²⁻(aq) + H₂O(l)', 'equation'), /does not print as one equation/);
    // A pH, not the logarithm with its sign; a percent, not the [H₃O⁺] before it.
    ok('14.2', fillin(STOMACH, '2.92', 'decimal-places:2 last-digit:0'));
    refused('14.2', fillin(STOMACH, '-2.92', 'decimal-places:2 last-digit:0'), /on the way to the quantity the closing asks/);
    ok('14.3', fillin(NITROUS, '6.5', 'sig-figs:2 last-digit:0'));
    refused('14.3', fillin(NITROUS, '0.0081', 'sig-figs:2 last-digit:0'), /on the way to the quantity the closing asks/);
    // A closed set.
    ok('14.4', choice(KBR, 'neutral', ['acidic', 'basic', 'neutral']));
    refused('14.4', choice(KBR, 'basic', ['acidic', 'basic', 'neutral']), /key-differs/);
    // A part whose Solution prints every part in one block: its own, never a sibling's.
    ok('15.1', textin(`${STRUVITE} Enter the solubility product expression, written as Ksp.`, 'Ksp = [Mg²⁺][NH₄⁺][PO₄³⁻]', 'mass-action'));
    refused('15.1', textin(`${STRUVITE} Enter the solubility product expression, written as Ksp.`, 'Ksp = [Ag⁺][I⁻]', 'mass-action'), /does not print as one mass-action/);
    ok('15.1', textin(`${STRUVITE} Enter the dissolution equation.`, 'Mg(NH₄)PO₄(s) ⇌ Mg²⁺(aq) + NH₄⁺(aq) + PO₄³⁻(aq)', 'equation'));
    refused('15.1', textin(`${STRUVITE} Enter the dissolution equation.`, 'AgI(s) ⇌ Ag⁺(aq) + I⁻(aq)', 'equation'), /does not print as one equation/);
    refused('15.1', textin(`${STRUVITE} Enter the dissolution equation.`, 'Mg(NH₄)PO₄(s) ⇌ Mg²⁺(aq) + NH₄⁺(aq)', 'equation'), /does not print as one equation/);
    // A yes or no the Solution says in the question's verb, the question holding a decimal point.
    ok('15.1', choice(SEA_WATER, 'yes', ['yes', 'no']));
    refused('15.1', choice(SEA_WATER, 'no', ['yes', 'no']), /key-differs/);
    // A written multiple choice re-asks no example and is left to readers.
    assert.deepEqual(one('14.4', choice('Which term names a salt of a weak acid?', 'basic', ['acidic', 'basic'])), { confirmed: 0, failures: [] });
  });
}

test('a cell schematic a worked Solution prints is read as the section pages\' gate reads one (answerForm="cell", 17.2)', () => {
  const solution = 'The schematic is Zn ( s ) │ Zn^{2+} ( a q ) ║ Sn^{4+} ( a q ), Sn^{2+} ( a q ) │ Pt ( s ) .';
  assert.equal(solutionPrints(solution, 'Zn(s) | Zn²⁺(aq) ‖ Sn⁴⁺(aq), Sn²⁺(aq) | Pt(s)', 'cell'), true);
  assert.equal(solutionPrints(solution, 'Pt(s) | Sn⁴⁺(aq), Sn²⁺(aq) ‖ Zn²⁺(aq) | Zn(s)', 'cell'), false, 'the half-cells exchanged');
  // The worked example prints a concentration before each solute: no key of the form carries one, so it is not that schematic.
  assert.equal(solutionPrints('Cr ( s ) │ 1 M CrCl 3 ( a q ) ║ 1 M CuCl 2 ( a q ) │ Cu ( s )', 'Cr(s) | CrCl₃(aq) ‖ CuCl₂(aq) | Cu(s)', 'cell'), false);
});

test('sources hold an equation to the one the Solution reaches, never a step on the way: a half-reaction, a line before step 8 (Knowledge Check block 6, Chemistry 2e chapters 16–17)', () => {
  const CHEM = path.join(ROOT, 'sources/openstax/osbooks-chemistry-bundle/modules');
  const ids = { '16.4': 'm68819', '17.1': 'm68821', '17.2': 'm68822' };
  if (!Object.values(ids).every((id) => existsSync(path.join(CHEM, id, 'index.cnxml')))) return;
  const realModule = (section) => (ids[section] ? readFileSync(path.join(CHEM, ids[section], 'index.cnxml'), 'utf8') : null);
  const one = (section, item) => checkSources(['## Chapter N: Title', '', `### ${section} Title`, '', item, ''].join('\n'), realModule);
  const textin = (question, answer) => `{{< textin question="${question}" answer="${answer}" answerForm="equation" >}}`;
  const choice = (question, answer, options) => `{{< multiplechoice question="${question}" answer="${answer}" >}}\n${options.join('\n')}\n{{< /multiplechoice >}}`;
  const ok = (section, item) => assert.deepEqual(one(section, item), { confirmed: 1, failures: [] }, item);
  const refused = (section, item, pattern) => assert.match(one(section, item).failures[0]?.detail ?? '(confirmed)', pattern, item);
  const BASIC = 'Write the balanced equation representing reaction between aqueous permanganate ion, MnO₄⁻, and solid chromium(III) hydroxide, Cr(OH)₃, to yield solid manganese(IV) oxide, MnO₂, and aqueous chromate ion, CrO₄²⁻. The reaction takes place in a basic solution.';
  const CELL = 'A galvanic cell is fabricated by connecting two half-cells with a salt bridge, one in which a chromium wire is immersed in a 1 *M* CrCl₃ solution and another in which a copper wire is immersed in 1 *M* CuCl₂. Assuming the chromium wire functions as an anode, write the equation for the overall cell reaction.';
  const CARBON = 'The incomplete combustion of carbon is described by the following equation: $\\ce{2C(s) + O2(g) -> 2CO(g)}$. How does the spontaneity of this process depend upon temperature?';
  // 17.1: the last line of step 8, never the line before it or step 7's.
  ok('17.1', textin(BASIC, 'OH⁻(aq) + Cr(OH)₃(s) + MnO₄⁻(aq) ⟶ CrO₄²⁻(aq) + MnO₂(s) + 2H₂O(l)'));
  refused('17.1', textin(BASIC, 'OH⁻(aq) + Cr(OH)₃(s) + MnO₄⁻(aq) ⟶ CrO₄²⁻(aq) + H⁺(aq) + OH⁻(aq) + MnO₂(s) + H₂O(l)'), /a step of the Solution/);
  refused('17.1', textin(BASIC, 'Cr(OH)₃(s) + MnO₄⁻(aq) ⟶ CrO₄²⁻(aq) + H⁺(aq) + MnO₂(s) + H₂O(l)'), /a step of the Solution/);
  refused('17.1', textin(BASIC, '3e⁻ + 4H⁺(aq) + MnO₄⁻(aq) ⟶ MnO₂(s) + 2H₂O(l)'), /a step of the Solution/);
  refused('17.1', textin(BASIC, 'OH⁻(aq) + Cr(OH)₃(s) + MnO₄⁻(aq) ⟶ CrO₄²⁻(aq) + MnO₂(s) + H₂O(l)'), /does not print as one equation/);
  // 17.2: the cell reaction its closing asks, never a half-reaction, in either print.
  ok('17.2', textin(CELL, '2Cr(s) + 3Cu²⁺(aq) ⟶ 2Cr³⁺(aq) + 3Cu(s)'));
  for (const half of ['Cr(s) ⟶ Cr³⁺(aq) + 3e⁻', 'Cu²⁺(aq) + 2e⁻ ⟶ Cu(s)', '2Cr(s) ⟶ 2Cr³⁺(aq) + 6e⁻', '3Cu²⁺(aq) + 6e⁻ ⟶ 3Cu(s)']) {
    refused('17.2', textin(CELL, half), /a step of the Solution/);
  }
  // 16.4: one of the four cases the section names.
  const CASES = ['spontaneous at all temperatures', 'spontaneous at high temperatures and nonspontaneous at low temperatures', 'spontaneous at low temperatures and nonspontaneous at high temperatures', 'nonspontaneous at all temperatures'];
  ok('16.4', choice(CARBON, CASES[0], CASES));
  for (const wrong of CASES.slice(1)) refused('16.4', choice(CARBON, wrong, CASES), /key-differs|wrong-option/);
});

test('sources read a nuclide the Solution prints after a word, and hold it to the last one: 21.2\'s new nuclide, never a reactant or a particle (Knowledge Check block 7, Chemistry 2e chapters 18–21)', () => {
  const CHEM = path.join(ROOT, 'sources/openstax/osbooks-chemistry-bundle/modules');
  if (!existsSync(path.join(CHEM, 'm68852', 'index.cnxml'))) return;
  const realModule = (section) => (section === '21.2' ? readFileSync(path.join(CHEM, 'm68852', 'index.cnxml'), 'utf8') : null);
  const one = (answer) => checkSources(['## Chapter 21: Nuclear Chemistry', '', '### 21.2 Nuclear Equations', '',
    `{{< textin question="The reaction of an α particle with magnesium-25 (²⁵₁₂Mg) produces a proton and a nuclide of another element. Identify the new nuclide produced. Type the mass number, then the atomic number after an underscore, before the symbol: ^14_6C." answer="${answer}" answerForm="formula" >}}`, ''].join('\n'), realModule);
  // The Solution ends "Thus, the product is ²⁸₁₃Al." — its MathML glued to "is".
  assert.deepEqual(one('²⁸₁₃Al'), { confirmed: 1, failures: [] });
  assert.match(one('²⁸Al').failures[0]?.detail ?? '(confirmed)', /does not print as one formula/, 'the atomic number the source prints is asked');
  assert.match(one('²⁹₁₄Si').failures[0]?.detail ?? '(confirmed)', /does not print as one formula/);
  // The reaction it writes first prints the reactants and the proton.
  for (const earlier of ['²⁵₁₂Mg', '⁴₂He', '¹₁H']) {
    assert.match(one(earlier).failures[0]?.detail ?? '(confirmed)', /a nuclide the Solution .* prints before the one it reaches/, earlier);
  }
});

test('sources hold a fill-in to the case its stem names, "Answer for the aldehyde, CH₂O.": 20.3\'s carbon in formaldehyde, never methane\'s or methanol\'s (Knowledge Check block 7)', () => {
  const CHEM = path.join(ROOT, 'sources/openstax/osbooks-chemistry-bundle/modules');
  if (!existsSync(path.join(CHEM, 'm68848', 'index.cnxml'))) return;
  const realModule = (section) => (section === '20.3' ? readFileSync(path.join(CHEM, 'm68848', 'index.cnxml'), 'utf8') : null);
  const METHANE = 'Methane represents the completely reduced form of an organic molecule that contains one carbon atom. Sequentially replacing each of the carbon-hydrogen bonds with a carbon-oxygen bond would lead to an alcohol, then an aldehyde, then a carboxylic acid (discussed later), and, finally, carbon dioxide: $\\ce{CH4 -> CH3OH -> CH2O -> HCO2H -> CO2}$ What are the oxidation numbers for the carbon atoms in the molecules shown here?';
  const one = (which, answer) => checkSources(['## Chapter 20: Organic Chemistry', '', '### 20.3 Aldehydes, Ketones, Carboxylic Acids, and Esters', '',
    `{{< fillin question="${METHANE} ${which} Enter the oxidation number of C as a signed number, the sign first, as +2 or −1." answer="${answer}" answerForm="whole-number" >}}`, ''].join('\n'), realModule);
  assert.deepEqual(one('Answer for the aldehyde, CH₂O.', '0'), { confirmed: 1, failures: [] });
  // −2 is methanol's carbon (and the aldehyde's oxygen), −4 methane's: numbers the Solution prints, for other cases or atoms.
  for (const wrong of ['-2', '-4']) {
    assert.match(one('Answer for the aldehyde, CH₂O.', wrong).failures[0]?.detail ?? '(confirmed)', /the case its stem names/, wrong);
  }
  // Methane is the case the Solution names by its formula.
  assert.deepEqual(one('Answer for CH₄.', '-4'), { confirmed: 1, failures: [] });
  assert.match(one('Answer for CH₄.', '-2').failures[0]?.detail ?? '(confirmed)', /the case its stem names/);
  // A case named in words the Solution does not use is no case it can be held to.
  assert.match(one('Answer for the carbon atom in CH₂O.', '0').failures[0]?.detail ?? '(confirmed)', /names no case/);
});

test('weights leaves a Chapter Review page alone, and counts it as neither a chapter nor a check', () => {
  const dir = book([1, 2, 3], [[1, 2, 99]]);
  const review = path.join(dir, '02-chapter-2', 'chapter-review.md');
  const text = '---\ntitle: Chapter 2 Review\nsource_review: "2"\nweight: 5\n---\n';
  writeFileSync(review, text);
  assert.deepEqual(plannedWeights(dir).map((e) => [path.relative(dir, e.file).replace('/_index.md', ''), e.target]),
    [['01-chapter-1', 1], ['02-chapter-2', 2], ['knowledge-check-01-02.md', 3], ['03-chapter-3', 4]]);
  execFileSync(process.execPath, [SCRIPT, 'weights', dir, '--write']);
  assert.equal(readFileSync(review, 'utf8'), text);
});

const PHYSICS = path.join(ROOT, 'sources/openstax/osbooks-university-physics-bundle/modules');
const physicsModule = (id) => readFileSync(path.join(PHYSICS, id, 'index.cnxml'), 'utf8');
const noPhysics = !existsSync(path.join(PHYSICS, 'm58284', 'index.cnxml')) && 'run npm run source:fetch -- --bundle university-physics-bundle first (not checked out)';

test('a worked example whose question is a lettered list keeps every part with its letter (Physics 3.3, m58284)', { skip: noPhysics }, () => {
  const xml = physicsModule('m58284');
  const ID = 'fs-id1168328222026';
  const example = workedExamples(withListedParts(xml)).find((candidate) => candidate.id === ID);
  assert.match(example.stem, /\(a\) Find the functional form of the acceleration\. \(b\) Find the instantaneous velocity at t = 1, 2, 3, and 5 s\. \(c\) Find the instantaneous acceleration at t = 1, 2, 3, and 5 s\. \(d\) Interpret the results of \(c\)/);
  const units = workedExampleUnits(withListedParts(xml)).filter((unit) => unit.group === ID);
  assert.deepEqual(units.map((unit) => unit.label), ['a', 'b', 'c', 'd']);
  assert.ok(units.every((unit) => unit.lead.startsWith('A particle is in motion and is accelerating.')));
  // Each part has its own answer, in both readings, and not a sibling's.
  assert.match(units[1].answer, /v \( 5 s \) = −25 m\/s$/);
  assert.doesNotMatch(units[1].answer, /−30/);
  assert.match(units[2].measured, /-30 \\text\{m\/s\}\^\{2\}/);
  assert.doesNotMatch(units[2].measured, /-25/);
  assert.match(units[3].answer, /^At t = 1 s, velocity/, 'the paragraphs after the list go on with its last item');
  // Another example of the module, whose question is prose, reads as it did.
  const first = (source) => workedExamples(source)[0];
  assert.deepEqual(first(withListedParts(xml)), first(xml));
});

test('sources hold a Physics key to its own part of a listed worked example, not to a sibling\'s (3.2, m58283)', { skip: noPhysics }, () => {
  const one = (ask, answer) => checkSources(['## Chapter 3: Motion Along a Straight Line', '', '### 3.2 Instantaneous Velocity and Speed', '',
    `{{< fillin question="The position of a particle is given by $x(t) = (3.0\\ \\text{m/s})t + (0.50\\ \\text{m/s}^3)t^3$. ${ask} Enter the velocity in m/s." answer="${answer}" answerForm="sig-figs:2 last-digit:0" >}}`, ''].join('\n'),
  () => physicsModule('m58283'), { file: 'content/physical-sciences/physics-1/knowledge-check-01-04.md' });
  const AVERAGE = 'Calculate the average velocity between 1.0 s and 3.0 s.';
  assert.deepEqual(one(AVERAGE, '9.5'), { confirmed: 1, failures: [] });
  assert.match(one(AVERAGE, '9.0').failures[0]?.detail ?? '(confirmed)', /fs-id1168329069804\(b\)/, 'part (a) answers 9.0 m/s');
});

test('the lists a worked example is read by: lettered parts, bulleted data, and never a run of numbered steps', () => {
  const list = (kind, items) => `<list ${kind}>${items.map((item) => `<item>${item}</item>`).join('')}</list>`;
  const LETTERED = 'list-type="enumerated" number-style="lower-alpha"';
  const NUMBERED = 'list-type="enumerated" number-style="arabic"';
  const read = (question, solution, after = '') => {
    const xml = `<document xmlns="http://cnx.rice.edu/cnxml"><content><example id="e"><para><title>T</title>${question}</para><para><title>Strategy</title>Think.</para><para><title>Solution</title></para>${solution}${after}</example></content></document>`;
    return workedExampleUnits(withListedParts(xml)).map((unit) => [unit.label, unit.partText ?? unit.stem, unit.answer]);
  };
  const SOLVED = list(LETTERED, ['It is 5.', 'It is 7.']);
  const PAIRED = [['a', 'How far?', 'It is 5.'], ['b', 'How long?', 'It is 7.']];
  assert.deepEqual(read(`A cart rolls.${list(LETTERED, ['How far?', 'How long?'])}`, SOLVED), PAIRED);
  assert.deepEqual(read('A cart rolls. (a) How far? (b) How long?', SOLVED), PAIRED, 'typed letters over a listed Solution');
  assert.deepEqual(read('A cart rolls. (a) How far? (b) How long?', SOLVED, `<para><title>Significance</title></para>${list(LETTERED, ['Far.', 'Long.'])}`), PAIRED,
    'the Significance is not read (11.1)');
  // Five parts and four items (3.6): the last part has no answer, never all of them.
  assert.deepEqual(read('A cart rolls. (a) How far? (b) How long? (c) Graph it.', SOLVED).map(([, , answer]) => answer), ['It is 5.', 'It is 7.', '']);
  // More items than parts: the letters are not the question's.
  assert.deepEqual(read('How far does a cart roll?', SOLVED), [[null, 'How far does a cart roll?', 'It is 5. It is 7.']]);
  assert.deepEqual(read(`We weigh it.${list('list-type="bulleted"', ['Week 1: 4.8 lb', 'Week 2: 5.3 lb'])}What is the mean?`, '<para>It is 5.</para>'),
    [[null, 'We weigh it. Week 1: 4.8 lb Week 2: 5.3 lb What is the mean?', 'It is 5.']], 'the data a question lists are its own (1.6)');
  assert.deepEqual(read(`How far?${list(NUMBERED, ['Weigh it.', 'Heat it.'])}`, list(NUMBERED, ['First, 2.', 'Then 5.'])), [[null, 'How far?', 'First, 2. Then 5.']]);
});

test('sources confirm the value an equation ends on, and not the time its words substitute (3.2, m58283)', { skip: noPhysics }, () => {
  const one = (answer) => checkSources(['## Chapter 3: Motion Along a Straight Line', '', '### 3.2 Instantaneous Velocity and Speed', '',
    `{{< fillin question="The position of a particle is given by $x(t) = (3.0\\ \\text{m/s})t + (0.50\\ \\text{m/s}^3)t^3$. Find the instantaneous velocity at $t$ = 2.0 s. Enter the velocity in m/s." answer="${answer}" answerForm="sig-figs:2 last-digit:0" >}}`, ''].join('\n'),
  () => physicsModule('m58283'), { file: 'content/physical-sciences/physics-1/knowledge-check-01-04.md' });
  assert.deepEqual(one('9.0'), { confirmed: 1, failures: [] });
  for (const wrong of ['2.0', '8.0']) assert.equal(one(wrong).failures.length, 1, wrong);
});

/* ---- a Physics check (December 26, 2026, before Knowledge Check block 1) ---- */

const PHYSICS_CHECK = 'content/physical-sciences/physics-1/knowledge-check-01-04.md';

test('leaks read a Physics vector key: another stem or option that prints every nonzero component, signs aside', () => {
  const vector = '{{< fillin question="Find the displacement. Enter it as a vector." answer="\\langle -4.0,2.9,0\\rangle" answerForm="sig-figs:2 last-digit:0" >}}';
  const leaks = (other, file = PHYSICS_CHECK) => findLeaks([vector, other].join('\n\n'), { file }).map((leak) => [leak.key, leak.printedLine, leak.part]);
  const stem = (text) => `{{< fillin question="${text}" answer="7" answerForm="whole-number" >}}`;
  const KEY = '\\langle -4.0,2.9,0\\rangle';
  assert.deepEqual(leaks(stem('A pointer has $\\vec{\\mathbf{D}} = (-4.0\\hat{\\mathbf{i}} + 2.9\\hat{\\mathbf{j}})$ cm. How far does it move?')), [[KEY, 3, 'stem']]);
  assert.deepEqual(leaks(stem('It moves 4.0 cm to the left and 2.90 cm up. How far is that?')), [[KEY, 3, 'stem']], 'the sign in words, and other figures');
  assert.deepEqual(leaks(stem('It moves 4.0 cm to the left. How far is that?')), [], 'one component of two');
  const choice = (...options) => `{{< multiplechoice question="Which?" answer="${options[0]}" >}}\n${options.join('\n')}\n{{< /multiplechoice >}}`;
  assert.deepEqual(leaks(choice('4.0 cm left and 2.9 cm up', '1 cm down')), [[KEY, 3, 'option']]);
  assert.deepEqual(leaks(choice('4.0 cm left', '2.9 cm up')), [], 'two options print it between them');
  assert.deepEqual(leaks(stem('It moves 4.0 cm left and 2.9 cm up. How far?'), 'content/math/calculus-volume-3/knowledge-check-01-04.md'), [], 'a Physics reading');
});

test('leaks read a Physics function or symbolic key: another stem that prints it, however it is spaced, braced, or given units', () => {
  const pair = (key, text, file = PHYSICS_CHECK) => findLeaks([
    `{{< fillin question="Find it." answer="${key}" >}}`, `{{< fillin question="${text}" answer="7" answerForm="whole-number" >}}`].join('\n\n'), { file })
    .filter((leak) => leak.keyLine === 1).map((leak) => leak.part);
  assert.deepEqual(pair('3.0+1.5t^2', 'A car has $v(t) = 3.0 + 1.5\\,t^{2}$. How fast is it?'), ['stem']);
  assert.deepEqual(pair('3.0+1.5t^2', 'A car has $v(t) = 3.0\\ \\text{m/s} + (1.5\\ \\text{m/s}^3)t^2$. How fast is it?'), ['stem'], 'with its units');
  assert.deepEqual(pair('\\langle 8.0t,0,6.0t^2\\rangle', 'It has $\\vec{\\mathbf{v}}(t) = 8.0t\\hat{\\mathbf{i}} + 6.0t^2\\hat{\\mathbf{k}}$. How fast is it?'), ['stem'], 'a vector of functions');
  assert.deepEqual(pair('v_\\text{f}-v_0', 'The change is $v_{\\text{f}} - v_{0}$. What is it for a car?'), ['stem'], 'a subscript in words is kept');
  assert.deepEqual(pair('1.5t^2', 'A car has $x(t) = 11.5t^2$. How far?'), [], 'the end of a longer number');
  assert.deepEqual(pair('1.5t', 'A car has $x(t) = 1.5t^2$. How far?'), [], 'a power left out');
  assert.deepEqual(pair('v_0', 'The speed is $v_0$. How far?'), [], 'one symbol is in every stem');
  assert.deepEqual(pair('25', 'It takes 25 s. How far?'), ['stem'], 'a plain number of two figures is a candidate (December 28, 2026: below)');
  assert.deepEqual(pair('5', 'It takes 5 s. How far?'), [], 'one of one figure stays the reader\'s');
  assert.deepEqual(pair('3.0+1.5t^2', 'A car has $v(t) = 3.0 + 1.5t^2$. How fast?', 'content/math/calculus-volume-1/knowledge-check-01-03.md'), [], 'a Physics reading');
});

const WALK = `<document xmlns="http://cnx.rice.edu/cnxml" xmlns:m="http://www.w3.org/1998/Math/MathML"><content><section id="s"><title>Vectors</title>
<example id="ex1"><para><title>A Walk</title>A hiker walks 3.00 km east and then 4.00 km north. Find the length of the displacement.</para>
<para><title>Strategy</title>We use the theorem of Pythagoras here.</para>
<para><title>Solution</title>The length is <m:math><m:mi>D</m:mi><m:mo>=</m:mo><m:mn>5.00</m:mn><m:mtext>km</m:mtext></m:math>.</para>
<para><title>Significance</title>A drive would be 7.00 km.</para></example></section>
<section class="review-problems"><title>Problems</title></section></content></document>`;
const walkPage = (solution, { title = 'A Walk', after = '' } = {}) => `---\ntitle: "x"\n---\n\nThe length is 5.00 km.\n\n**Example.** *${title}.* A hiker walks 3.00 km east.\n\n**Strategy.** Think.\n\n**Solution.** ${solution}\n\n**Significance.** Not 5.00 km by road.\n\n${after}## Next\n\n*Source note:* another example's, 5.00 km.\n`;

test('sources hold a Physics key to the section page: an example the page corrected is refused at the source\'s print, and its note is named', () => {
  const page = '### 2.1 Vectors\n\n{{< fillin question="A hiker walks 3.00 km east and then 4.00 km north. Find the length of the displacement. Enter the length in kilometers." answer="5.00" answerForm="sig-figs:3 last-digit:0" >}}\n';
  const sources = (section) => checkSources(page, () => WALK, { file: PHYSICS_CHECK, pageOf: () => section });
  assert.deepEqual(sources(walkPage('The length is\n\n$$D = 5.00\\ \\text{km}$$')), { confirmed: 1, failures: [] });
  // The page's print is the corrected one: the 5.00 in the body, in the Significance, and in the note confirm nothing.
  const NOTE = '*Source note:* the source prints 5.00 km for this length.\n\n';
  const corrected = sources(walkPage('The length is\n\n$$D = 5.01\\ \\text{km}$$', { after: NOTE }));
  assert.equal(corrected.confirmed, 0);
  assert.match(corrected.failures[0].detail, /keys "5\.00", as the source prints it, and the Solution of "A Walk" on the section page does not print it/);
  assert.match(corrected.named[0].detail, /read it: a Source note stands with this item's worked example on Section 2\.1's page \(line \d+\): "\*Source note:\* the source prints 5\.00 km/);
  assert.equal(sources(walkPage('$$D = 5.0\\ \\text{km}$$')).failures.length, 1, 'the same number at other figures');
  // A note with an example whose value stands is printed, and fails nothing.
  const noted = sources(walkPage(`$$D = 5.00\\ \\text{km}$$\n\n${NOTE.trim()}`));
  assert.deepEqual([noted.confirmed, noted.failures.length, noted.named.length], [1, 0, 1]);
  assert.match(sources(walkPage('$D$ = 5.00 km', { title: 'Another Walk' })).named[0].detail, /NOT held to the section page, which prints no worked example titled "A Walk"/);
});

test('a key against the page\'s Solution: a vector whole, a function by the grader, a lettered part\'s own value', () => {
  const held = (answer, solution, unit = {}) => {
    const { failure, named } = heldToPage({ type: 'fillin', question: 'Find it. Enter it.', answer, form: '' }, { id: 'ex1', label: null, stem: '', answer: '', ...unit }, { title: 'A Walk' }, walkPage(solution), PHYSICS_CHECK);
    return failure ? 'refused' : named ?? 'held';
  };
  const VECTOR = '$$\\begin{aligned} \\vec{\\mathbf{D}} &= D_x\\hat{\\mathbf{i}} + D_y\\hat{\\mathbf{j}} \\\\ &= (-4.0\\hat{\\mathbf{i}} + 2.9\\hat{\\mathbf{j}})\\ \\text{cm} \\end{aligned}$$';
  assert.equal(held('\\langle -4.0,2.9\\rangle', VECTOR), 'held');
  for (const wrong of ['\\langle 4.0,2.9\\rangle', '\\langle 2.9,-4.0\\rangle', '\\langle -4.0,2.8\\rangle', '\\langle -4.0,2.9,1.0\\rangle']) assert.equal(held(wrong, VECTOR), 'refused', wrong);
  const FUNCTION = '(a) $v(t) = \\frac{dx(t)}{dt} = (3.0\\ \\text{m/s}) + (1.5\\ \\text{m/s}^3)t^2$. (b) The speed is 9.5 m/s.';
  assert.equal(held('3.0+1.5t^2', FUNCTION), 'held');
  assert.equal(held('3.0+1.6t^2', FUNCTION), 'refused');
  assert.equal(held('9.5', FUNCTION, { label: 'b' }), 'held');
  assert.equal(held('9.5', FUNCTION, { label: 'a' }), 'refused', 'a sibling part\'s value');
});

test('the worked example a page prints: the nth of one title, and no figure\'s caption', () => {
  const page = '**Example.** *Final Velocity.* One?\n\n**Solution.** It is 10 m/s.\n\n**Example.** *Final Velocity.* Two?\n\n{{< mediafigure src="x" kind="diagram" alt="a" >}}\nAt 99 m/s.\n{{< /mediafigure >}}\n\n**Solution.** It is 145 m/s.\n';
  assert.equal(pageExample(page, 'Final Velocity').solution, 'It is 10 m/s.');
  assert.equal(pageExample(page, 'Final velocity', 1).solution, 'It is 145 m/s.');
  assert.equal(pageExample(page, 'Final Velocity', 2), null);
});

test('Physics chapters 1–4: every worked example is found on its section page, and two the pages corrected are refused at the source\'s print', { skip: noPhysics }, () => {
  const { sections } = bookSections(path.join(ROOT, 'content/physical-sciences/physics-1'));
  const pageOf = (section) => readFileSync(path.join(ROOT, sections.get(section).localPath), 'utf8');
  let read = 0;
  for (const [section, { moduleId }] of sections) {
    if (Number(section.split('.')[0]) > 4) continue;
    for (const { title, nth } of exampleTitles(withListedParts(physicsModule(moduleId))).values()) {
      assert.ok(pageExample(pageOf(section), title, nth)?.solution, `${section} ${title}`);
      read += 1;
    }
  }
  assert.ok(read >= 57, `the examples are read (${read})`);
  // 2.4's wrench: the source prints 3.53 N·m, the page 3.54. 4.3's shell: 264 m, and the page 265.
  for (const [section, id, label, source, page] of [['2.4', 'fs-id1167131452799', null, '3.53', '3.54'], ['4.3', 'fs-id1165167708608', 'd', '264', '265']]) {
    const document = withListedParts(physicsModule(sections.get(section).moduleId));
    const unit = workedExampleUnits(document).find((candidate) => candidate.group === id && (label === null || candidate.label === label));
    const held = (answer) => heldToPage({ type: 'fillin', question: 'Find it. Enter it.', answer, form: 'sig-figs:3 last-digit:0' }, unit, exampleTitles(document).get(id), pageOf(section), PHYSICS_CHECK);
    assert.match(held(source).failure ?? '(held)', /does not print it/, `${section} ${source}`);
    assert.equal(held(page).failure, undefined, `${section} ${page}`);
    assert.ok(held(source).notes.some((note) => note.text.includes(source)), `${section}: its Source note is read`);
  }
});

/** A fill-in on a scratch Physics check, through the module and the section page as `npm run kc -- sources` reads them: 'confirmed', 'refused', or 'uncompared', with "+" where a line to read is printed (a Source note's aside). */
const physicsVerdict = (section, question, answer, form = 'sig-figs:2 last-digit:0') => {
  const { modulePath, localPath } = bookSections(path.join(ROOT, 'content/physical-sciences/physics-1')).sections.get(section);
  const { confirmed, failures, named = [] } = checkSources(`### ${section} T\n\n{{< fillin question="${question}" answer="${answer}"${form ? ` answerForm="${form}"` : ''} >}}\n`,
    () => readFileSync(modulePath, 'utf8'), { file: PHYSICS_CHECK, pageOf: () => readFileSync(path.join(ROOT, localPath), 'utf8') });
  const read = named.some((note) => !/a Source note stands/.test(note.detail)) ? '+' : '';
  return `${confirmed ? 'confirmed' : failures.length ? 'refused' : 'uncompared'}${failures.length ? '' : read}`;
};

test('a Solution that opens with a braced system is read past it, and a distance is never one of its components (2.3\'s skier, m58279)', { skip: noPhysics }, () => {
  const SKIER = 'Starting at a ski lodge, a cross-country skier goes 5.0 km north, then 3.0 km west, and finally 4.0 km southwest before taking a rest. Find their total displacement vector relative to the lodge when they are at the rest point. How far and in what direction must they ski from the rest point to return directly to the lodge?';
  const distance = (answer) => physicsVerdict('2.3', `${SKIER} Enter the distance in kilometers.`, answer);
  assert.equal(distance('6.2'), 'confirmed');
  for (const wrong of ['6.3', '5.8', '2.2', '2.8', '-5.8', '-2.8', '5.0', '3.0', '21']) assert.equal(distance(wrong), 'refused', wrong);
  const vector = (answer) => physicsVerdict('2.3', `${SKIER} Enter the total displacement $\\vec{\\mathbf{D}}$ as a vector, in kilometers, with the $+x$-axis east and the $+y$-axis north.`, answer);
  assert.equal(vector('\\langle -5.8,2.2\\rangle'), 'confirmed');
  for (const wrong of ['\\langle 5.8,-2.2\\rangle', '\\langle 2.2,-5.8\\rangle', '\\langle -2.8,-2.8\\rangle']) assert.equal(vector(wrong), 'refused', wrong);
  // The source prints 21° and the page 20°: neither is a key.
  for (const angle of ['21', '20']) assert.equal(physicsVerdict('2.3', `${SKIER} Enter the direction as an angle in degrees, measured south of east.`, angle), 'refused', angle);
});

test('a brace that opens a system is dropped, and a piecewise function keeps its own', () => {
  const measured = (rows) => workedExamples(WALK.replace(/<m:math>[\s\S]*?<\/m:math>/, `<m:math><m:mrow><m:mo>{</m:mo><m:mtable>${rows.map((row) => `<m:mtr><m:mtd>${row}</m:mtd></m:mtr>`).join('')}</m:mtable></m:mrow></m:math>`))[0].measured;
  const equation = (name, value) => `<m:mi>${name}</m:mi><m:mo>=</m:mo><m:mn>${value}</m:mn>`;
  assert.match(measured([equation('x', '3.0'), equation('y', '4.0')]), /\$x = 3\.0 ; y = 4\.0\$/);
  assert.match(measured(['<m:mn>3</m:mn><m:mo>,</m:mo><m:mi>t</m:mi><m:mo>&lt;</m:mo><m:mi>T</m:mi>', '<m:mn>4</m:mn>']), /\$\{ 3/);
});

test('a closing that names one case of a Solution is held to that case (2.2\'s two coins, m58278)', { skip: noPhysics }, () => {
  const COINS = 'A treasure hunter finds one silver coin at a location 20.0 m away from a dry well in the direction 20° north of east and finds one gold coin at a location 10.0 m away from the well in the direction 20° north of west. What are the polar and rectangular coordinates of these findings with respect to the well?';
  const ask = (axis, coin, answer, form) => physicsVerdict('2.2', `${COINS} Enter the $${axis}$-coordinate of the ${coin} coin in meters, with the well at the origin and the $+x$-axis east.`, answer, form);
  assert.equal(ask('x', 'gold', '-9.4'), 'confirmed');
  assert.equal(ask('y', 'gold', '3.4'), 'confirmed');
  // The other coordinate, the polar pair, its angle in radians, and the silver coin's four values.
  for (const wrong of ['9.4', '3.4', '10.0', '2.8', '18.9', '18.8', '6.8', '20.0']) assert.equal(ask('x', 'gold', wrong, `sig-figs:${wrong.replace(/\D/g, '').length} last-digit:0`), 'refused', wrong);
  for (const wrong of ['-9.4', '6.8', '10.0']) assert.equal(ask('y', 'gold', wrong), 'refused', wrong);
  assert.equal(ask('x', 'silver', '-9.4'), 'refused');
  assert.equal(ask('x', 'silver', '18.9', 'sig-figs:3 last-digit:0'), 'refused', 'the page prints 18.8');
  const two = 'They are found. For the gold coin, x = 1. For the silver coin, x = 2.';
  assert.equal(closingCase(two, 'Where? Enter the $x$-coordinate of the silver coin.'), 'For the silver coin, x = 2.');
  for (const none of ['Where? Enter the $x$-coordinate.', 'Where is the gold coin? Enter it.', 'Where? Enter the distance from the gold coin to the silver coin.']) assert.equal(closingCase(two, none), two, none);
});

test('a stem that prints the data of one leg of a Solution is held to that leg (2.2\'s Trooper, m58278)', { skip: noPhysics }, () => {
  const LEAD = 'A rescue party for a missing child follows a search dog named Trooper. Trooper wanders a lot and makes many trial sniffs along many different paths. Trooper eventually finds the child and the story has a happy ending, but his displacements on various legs seem to be truly convoluted.';
  const FIND = 'Find the scalar components of Trooper’s displacement vector and his displacement vector in vector component form for this leg.';
  const CLOSING = 'Enter the displacement as a vector, in meters, with the $x$-axis to the east and the $y$-axis to the north.';
  const ask = (data, answer, closing = CLOSING) => physicsVerdict('2.2', `${LEAD} ${data} ${FIND} ${closing}`, answer, `sig-figs:${answer.includes('.4') || answer.includes('300') ? 4 : 3} last-digit:0`);
  const LEGS = [
    ['On one of the legs he walks 200.0 m southeast.', '\\langle 141.4,-141.4\\rangle'],
    ['On one of the legs he runs north some 300.0 m.', '\\langle 0,300.0\\rangle'],
    ['On one of the legs he examines the scents carefully for 50.0 m in the direction 30° west of north.', '\\langle -25.0,43.3\\rangle'],
    ['On one of the legs he goes directly south for 80.0 m.', '\\langle 0,-80.0\\rangle'],
  ];
  const LAST = '\\langle -58.6,-138.1\\rangle';
  for (const [data, own] of LEGS) {
    assert.equal(ask(data, own), 'confirmed', own);
    for (const other of [...LEGS.map(([, key]) => key), LAST].filter((key) => key !== own)) assert.equal(ask(data, other), 'refused', `${data} ${other}`);
  }
  const [[FIRST, KEY], [, NORTH]] = LEGS;
  assert.equal(ask(FIRST, '\\langle -141.4,141.4\\rangle'), 'refused', 'the opposite direction');
  // Two legs' data, one leg's distance with another's direction, a distance alone, or none: no leg is bound, and the five vectors are not told apart.
  for (const data of ['On one of the legs he walks 200.0 m southeast, then he runs north some 300.0 m.', 'On one of the legs he walks 200.0 m southeast, then he turns 30° west of north.', 'On one of the legs he walks 200.0 m north.', 'On one of the legs he walks 200.0 m.', 'On one of the legs he walks.']) assert.equal(ask(data, KEY), 'refused', data);
  // A closing that names the leg's own vector still confirms; one that names another leg's is refused at either key.
  const named = (n) => `Enter the displacement $\\vec{\\mathbf{L}}_${n}$ as a vector, in meters, with the $x$-axis to the east and the $y$-axis to the north.`;
  assert.equal(ask(FIRST, KEY, named(1)), 'confirmed');
  for (const key of [KEY, NORTH]) assert.equal(ask(FIRST, key, named(2)), 'refused', key);
  const TWO = 'On the first lap, d = 2.0 m. On the second lap, d = 3.0 m.';
  assert.equal(restatedLeg(TWO, 'It rolls 2.0 m, then 3.0 m.', 'It rolls 3.0 m. Enter it.'), 'On the second lap');
  assert.equal(restatedLeg(TWO, 'It rolls 2.0 m, then 3.0 m.', 'It rolls 3 m. Enter it.'), null, 'the datum at other figures');
});

test('a value of another shape or figure count than the closing asks is refused (the block 1 probe, December 26, 2026)', { skip: noPhysics }, () => {
  // 1.6's "= 5.9% ≈ 6%": the figure count the closing says is the final print's.
  const APPLES = 'A grocery store sells 5-lb bags of apples. Let’s say we purchase four bags during the course of a month and weigh the bags each time. We obtain the following measurements: Week 1 weight: 4.8 lb; Week 2 weight: 5.3 lb; Week 3 weight: 4.9 lb; Week 4 weight: 5.4 lb. We then determine the average weight of the 5-lb bag of apples is 5.1 ± 0.3 lb from using half of the range. What is the percent uncertainty of the bag’s weight? Enter the percent uncertainty as a number, without the percent sign, to one significant figure.';
  assert.equal(physicsVerdict('1.6', APPLES, '6', 'sig-figs:1 last-digit:0'), 'confirmed');
  assert.equal(physicsVerdict('1.6', APPLES, '5.9'), 'refused');
  // 4.1's vector and, after it, the vector's size: 9.2 is no vector.
  const BROWN = String.raw`Brownian motion is a chaotic random motion of particles suspended in a fluid, resulting from collisions with the molecules of the fluid. This motion is three-dimensional. The displacements in numerical order of a particle undergoing Brownian motion could look like the following, in micrometers: $\Delta\vec{\mathbf{r}}_1 = 2.0\hat{\mathbf{i}} + \hat{\mathbf{j}} + 3.0\hat{\mathbf{k}}$; $\Delta\vec{\mathbf{r}}_2 = -\hat{\mathbf{i}} + 3.0\hat{\mathbf{k}}$; $\Delta\vec{\mathbf{r}}_3 = 4.0\hat{\mathbf{i}} - 2.0\hat{\mathbf{j}} + \hat{\mathbf{k}}$; $\Delta\vec{\mathbf{r}}_4 = -3.0\hat{\mathbf{i}} + \hat{\mathbf{j}} + 2.0\hat{\mathbf{k}}$. What is the total displacement of the particle from the origin?`;
  const vector = `${BROWN} Enter the total displacement as a vector, in micrometers.`;
  assert.equal(physicsVerdict('4.1', vector, '\\langle 2.0,0,9.0\\rangle'), 'confirmed');
  assert.equal(physicsVerdict('4.1', vector, '9.2'), 'refused');
  assert.equal(physicsVerdict('4.1', `${BROWN} Enter the magnitude of the total displacement in micrometers.`, '9.2'), 'confirmed');
  // 2.3's C = √(23/3), and C_z = 7/3 on the way to it.
  const ALGEBRA = String.raw`Find the magnitude of the vector $\vec{\mathbf{C}}$ that satisfies the equation $2\vec{\mathbf{A}} - 6\vec{\mathbf{B}} + 3\vec{\mathbf{C}} = 2\hat{\mathbf{j}}$, where $\vec{\mathbf{A}} = \hat{\mathbf{i}} - 2\hat{\mathbf{k}}$ and $\vec{\mathbf{B}} = -\hat{\mathbf{j}} + \hat{\mathbf{k}}/2$. Enter the exact magnitude.`;
  assert.equal(physicsVerdict('2.3', ALGEBRA, '\\sqrt{\\frac{23}{3}}', ''), 'confirmed+');
  for (const part of ['\\frac{7}{3}', '-\\frac{4}{3}', '-\\frac{2}{3}']) assert.equal(physicsVerdict('2.3', ALGEBRA, part, ''), 'refused', part);
});

/* ---- the block 2 probe (Physics 1, chapters 5–8; December 27, 2026) ---- */

test('an expression is held to the quantity its closing names, and a colon set inside the math is no part of one (6.1, m58303)', { skip: noPhysics }, () => {
  const BLOCKS = 'A block of mass $m_1$ is on a frictionless, horizontal surface. It is pulled by a light string that passes over a frictionless and massless pulley. The other end of the string is connected to a block of mass $m_2$. Find the acceleration of the blocks and the tension in the string in terms of $m_1$, $m_2$, and $g$.';
  const ask = (quantity, answer) => physicsVerdict('6.1', `${BLOCKS} Enter the ${quantity} in terms of $m_1$, $m_2$, and $g$.`, answer, '');
  const [A, T] = ['\\frac{m_2}{m_1+m_2}g', '\\frac{m_1m_2}{m_1+m_2}g'];
  assert.equal(ask('acceleration', A), 'confirmed');
  assert.equal(ask('magnitude of the acceleration', A), 'confirmed');
  assert.equal(ask('tension', T), 'confirmed');
  // Each was "not compared" for the source's "g :", and the other quantity's value was confirmed.
  for (const wrong of [T, '\\frac{m_1}{m_1+m_2}g', '\\frac{m_2}{m_1-m_2}g', '\\frac{m_2-m_1}{m_1+m_2}g', '-\\frac{m_2}{m_1+m_2}g', 'm_2g', '\\frac{m_2}{m_1+m_2}']) assert.equal(ask('acceleration', wrong), 'refused', wrong);
  assert.equal(ask('tension', A), 'refused');
  // A closing that names neither: every expression is read, the one that ends on a colon too.
  assert.equal(ask('answer', A), 'confirmed+');
  assert.equal(ask('answer', '\\frac{m_1}{m_1+m_2}g'), 'refused');
});

test('a key that is one of several values, and not the one the Solution ends on, is said to be (6.2, 8.4)', { skip: noPhysics }, () => {
  const detail = (section, question, answer, form) => {
    const { modulePath } = bookSections(path.join(ROOT, 'content/physical-sciences/physics-1')).sections.get(section);
    return checkSources(`### ${section} T\n\n{{< fillin question="${question}" answer="${answer}" answerForm="${form}" >}}\n`, () => readFileSync(modulePath, 'utf8'), { file: PHYSICS_CHECK }).named?.map((note) => note.detail).join() ?? '';
  };
  const TRUCK = 'A 50.0-kg crate rests on the bed of a truck. The coefficients of friction between the surfaces are $\\mu_\\text{k}$ = 0.300 and $\\mu_\\text{s}$ = 0.400. Find the frictional force on the crate when the truck is accelerating forward relative to the ground at 5.00 m/s². Use $g$ = 9.80 m/s². Enter the frictional force in newtons.';
  const last = /the key is NOT the value the Solution ends on/;
  assert.match(detail('6.2', TRUCK, '147', 'sig-figs:3 last-digit:0'), /one of several numbers/);
  assert.doesNotMatch(detail('6.2', TRUCK, '147', 'sig-figs:3 last-digit:0'), last);
  for (const wrong of ['250', '196']) assert.match(detail('6.2', TRUCK, wrong, 'sig-figs:3 last-digit:0'), last, wrong);
  const WELL = 'The potential energy for a particle undergoing one-dimensional motion along the $x$-axis is $U(x) = 2(x^4 - x^2)$, where $U$ is in joules and $x$ is in meters. The particle is not subject to any non-conservative forces and its mechanical energy is constant at $E$ = −0.25 J. Is the motion of the particle confined to any regions on the $x$-axis, and if so, what are they? Enter the greatest distance from the origin that the particle reaches, in meters.';
  assert.doesNotMatch(detail('8.4', WELL, '0.92', 'sig-figs:2 last-digit:0'), last);
  assert.match(detail('8.4', WELL, '0.38', 'sig-figs:2 last-digit:0'), last);
});

/** A choice on a scratch Physics check, as `physicsVerdict` gives a fill-in; `edit` changes the section page first. */
const choiceVerdict = (section, question, answer, options, edit = (page) => page) => {
  const { modulePath, localPath } = bookSections(path.join(ROOT, 'content/physical-sciences/physics-1')).sections.get(section);
  const { confirmed, failures, named = [] } = checkSources(`### ${section} T\n\n{{< multiplechoice question="${question}" answer="${answer}" >}}\n${options.join('\n')}\n{{< /multiplechoice >}}\n`,
    () => readFileSync(modulePath, 'utf8'), { file: PHYSICS_CHECK, pageOf: () => edit(readFileSync(path.join(ROOT, localPath), 'utf8')) });
  return failures.length ? 'refused' : `${confirmed ? 'confirmed' : named.length ? 'uncompared' : 'silent'}`;
};

test('a choice that re-asks a worked example is held to the inequality its Solution ends on (7.3, m58309)', { skip: noPhysics }, () => {
  const LOOP = 'The frictionless track for a toy car includes a loop-the-loop of radius $R$. How high, measured from the bottom of the loop, must the car be placed to start from rest on the approaching section of track and go all the way around the loop?';
  const [LOW, KEY, HIGH] = ['higher than $2R$', 'higher than $\\frac{5R}{2}$', 'higher than $3R$'];
  assert.equal(choiceVerdict('7.3', LOOP, KEY, [LOW, KEY, HIGH]), 'confirmed');
  for (const wrong of [LOW, HIGH]) assert.equal(choiceVerdict('7.3', LOOP, wrong, [LOW, KEY, HIGH]), 'refused', wrong);
  assert.equal(choiceVerdict('7.3', LOOP, 'lower than $\\frac{5R}{2}$', ['lower than $\\frac{5R}{2}$', KEY]), 'refused', 'the other sign');
  assert.equal(choiceVerdict('7.3', LOOP, 'at least $\\frac{5R}{2}$', ['at least $\\frac{5R}{2}$', LOW]), 'refused', 'the bound itself is not high enough');
  assert.equal(choiceVerdict('7.3', LOOP, KEY, [LOW, KEY, HIGH], (page) => page.replace('y_1 &> \\frac{5R}{2}', 'y_1 &> 3R')), 'refused', 'a page that corrected it');
  // Options no gate reads against the Solution are named, never passed in silence.
  assert.equal(choiceVerdict('7.3', LOOP, 'two and a half radii', ['two radii', 'two and a half radii']), 'uncompared');
  assert.deepEqual(optionBound('higher than $\\frac{5R}{2}$'), { sign: '>', tex: '\\frac{5R}{2}' });
  assert.equal(optionBound('$\\frac{5R}{2}$'), null);
  assert.deepEqual(lastBound('$N = m g > 0 or y_{1} \\geq 5 R .$'), { sign: '≥', tex: '5 R' });
  assert.equal(lastBound('$N = m g$'), null);
});

test('a choice among the lettered parts of one worked example is held to what each part\'s answer says (8.2, m58313)', { skip: noPhysics }, () => {
  const [A, B, C] = ['$axy^3\\hat{\\mathbf{i}} + ayx^3\\hat{\\mathbf{j}}$', '$a[(y^2/x)\\hat{\\mathbf{i}} + 2y\\ln(x/b)\\hat{\\mathbf{j}}]$', '$\\displaystyle\\frac{ax\\hat{\\mathbf{i}} + ay\\hat{\\mathbf{j}}}{x^2 + y^2}$'];
  const ask = (question, answer, options = [C, A, B], edit) => choiceVerdict('8.2', `Assume $a$ and $b$ are constants with appropriate units. ${question}`, answer, options, edit);
  const NOT = 'Which of the following two-dimensional forces is not conservative?';
  assert.equal(ask(NOT, A), 'confirmed');
  assert.equal(ask('Which of the following two-dimensional forces is non-conservative?', A), 'confirmed');
  for (const wrong of [B, C]) assert.equal(ask(NOT, wrong), 'refused', wrong);
  assert.equal(ask('Which of the following two-dimensional forces is conservative?', B), 'refused', 'two of the three are');
  assert.equal(ask('Which of the following two-dimensional forces is conservative?', B, [A, B]), 'confirmed');
  assert.equal(ask('Which of the following two-dimensional forces is central?', C), 'uncompared', 'a word the Solution never uses');
  assert.equal(ask(NOT, A, [C, A, B], (page) => page.replace('so this force is non-conservative', 'so this force is conservative')), 'refused', 'a page that says otherwise');
  assert.equal(ask(NOT, A, ['$ax\\hat{\\mathbf{i}}$', A]), 'uncompared', 'an option of the author\'s own: no gate reads it, and a line says so');
  assert.equal(ask('Which quantity does a conservative force leave unchanged over a closed path?', 'mechanical energy', ['mechanical energy', 'momentum']), 'silent', 'a written item is no worked example, and has no line');
});

test('sources name a choice that shares most of its words with a worked example, and the part it asks (1.4, m58270)', { skip: noPhysics }, () => {
  const { modulePath } = bookSections(path.join(ROOT, 'content/physical-sciences/physics-1')).sections.get('1.4');
  const lines = (question, options = ['yes', 'no']) => checkSources(`### 1.4 T\n\n{{< multiplechoice question="${question}" answer="no" >}}\n${options.join('\n')}\n{{< /multiplechoice >}}\n`,
    () => readFileSync(modulePath, 'utf8'), { file: PHYSICS_CHECK });
  const LEAD = 'Consider the physical quantities $s$, $v$, $a$, and $t$ with dimensions ${[s] = \\text{L}}$, ${[v] = \\text{LT}^{-1}}$, ${[a] = \\text{LT}^{-2}}$, and ${[t] = \\text{T}}$.';
  const { confirmed, failures, named } = lines(`${LEAD} Is the equation $v = \\sin(at^2/s)$ dimensionally consistent?`);
  assert.deepEqual([confirmed, failures], [0, []], 'a line to read, never a failure');
  assert.equal(named.length, 1);
  assert.match(named[0].detail, /^NOT compared: a choice that keys "no" and whose question prints \d of its \d telling words from worked example fs-id1168327962248\(c\), .*the Solution answers ".*not dimensionally consistent/);
  // An equation the example does not print: the example is named, and no part's answer is offered as the item's.
  assert.match(lines(`${LEAD} Is the equation $v^2 = 2as$ dimensionally consistent?`).named[0].detail, /worked example fs-id1168327962248, none of its lettered parts' text, .*read it against the part it asks$/);
  assert.equal(lines('Which of these is not a base dimension of the SI?', ['no', 'length']).named, undefined, 'a recall item');
});

const BOILING = path.join(ROOT, 'sources/openstax/osbooks-chemistry-bundle/modules/m68761/index.cnxml');
test('sources name a choice whose Solution names both options as it reasons (Chemistry 10.1, m68761)', { skip: !existsSync(BOILING) }, () => {
  const { confirmed, failures, named = [] } = checkSources('### 10.1 T\n\n{{< multiplechoice question="Predict which will have the higher boiling point: N₂ or CO." answer="CO" >}}\nN₂\nCO\n{{< /multiplechoice >}}\n',
    () => readFileSync(BOILING, 'utf8'));
  assert.deepEqual([confirmed, failures], [0, []]);
  assert.match(named[0]?.detail ?? '(silent)', /^NOT compared: a choice that re-asks worked example fs-idm116129040 keys "CO"; the Solution answers ".*so CO is expected/);
});

test('leaks list a two-figure key another item prints, last and marked, on a Physics check alone (December 28, 2026)', () => {
  const page = [
    '{{< fillin question="How far does it go?" answer="6.2" answerForm="sig-figs:2 last-digit:0" answerDisplay="$6.2\\ \\text{km}$" >}}',
    '{{< fillin question="A pull of 6.2 N acts for 125 s. How large is it?" answer="-12" answerForm="whole-number" >}}',
    '{{< multiplechoice question="Which is it?" answer="near" >}}\nnear\n6.20 km\n{{< /multiplechoice >}}',
    '{{< selfcheck question="Why?" >}}\nIt is 6.2 km away.\n===CHECKS===\nit is 6.2 km away\n{{< /selfcheck >}}',
    '{{< fillin question="How long?" answer="125" answerForm="whole-number" answerDisplay="$\\sqrt{(6.2)^2} = 125\\ \\text{s}$" >}}',
    '{{< fillin question="What is the speed after 12 s, from 16.2 m to 6.25 m?" answer="4" answerForm="whole-number" >}}',
  ].join('\n\n');
  const read = (file) => findLeaks(page, { file }).map((leak) => [leak.key, leak.part, leak.printedLine, Boolean(leak.pair)]);
  assert.deepEqual(read(PHYSICS_CHECK), [
    ['125', 'stem', 3, false],
    ['6.2', 'option', 5, true], ['6.2', 'rubric', 10, true], ['6.2', 'model answer', 10, true], ['6.2', 'display', 16, true],
  ], 'every part a learner reads, but not the 6.2 N, a force; neither the end nor the start of a longer number, nor 12 for −12');
  assert.deepEqual(read('content/physical-sciences/chemistry/knowledge-check-01-03.md'), [['125', 'stem', 3, false]]);
  const file = path.join(mkdtempSync(path.join(tmpdir(), 'kc-leaks-')), 'content/physical-sciences/physics-1/knowledge-check-01-04.md');
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, page);
  const run = spawnSync(process.execPath, [SCRIPT, 'leaks', file], { encoding: 'utf8' });
  assert.equal(run.status, 0, 'a list, never a failure');
  assert.match(run.stdout, /key "6\.2" \(line 1\) printed as "6\.2" in the display at line 16 \(two figures\)\n5 candidate leak\(s\) — read each; this is not a verdict \(4 of them a two-figure key[^)]*\); 1 two-figure pair\(s\) dropped, /);
});

test('leaks read a self-check\'s model answer, on every book, apart from its rubric (December 28, 2026)', () => {
  const page = [
    '{{< textin question="A frame that turns is ________." answer="noninertial" accept="accelerating" >}}',
    '{{< selfcheck question="Does the first law apply to your car?" >}}\nIt does: the car is not accelerating.\n===CHECKS===\nthe net force is zero\n{{< /selfcheck >}}',
    '{{< fillin question="How far does it go?" answer="125" answerForm="whole-number" >}}',
    '{{< selfcheck question="How far is far?" >}}\nA walk of 125 m.\n{{< /selfcheck >}}',
  ].join('\n\n');
  const read = (file) => findLeaks(page, { file }).map((leak) => [leak.key, leak.part, leak.printedLine]).sort();
  const rows = [['125', 'model answer', 11], ['accelerating', 'model answer', 3]];
  assert.deepEqual(read(PHYSICS_CHECK), rows, 'and a reveal with no rubric is all model answer');
  assert.deepEqual(read('content/life-health-sciences/biology/knowledge-check-01-03.md'), rows);
  // A Physics vector and function are looked for there too.
  const shaped = ['{{< fillin question="Find it." answer="3.0+1.5t^2" >}}', '{{< fillin question="Find it now." answer="\\langle 4.0,2.9\\rangle" >}}',
    '{{< selfcheck question="Why?" >}}\nHere $v(t) = 3.0 + 1.5t^2$, from 4.0 m to 2.9 m.\n===CHECKS===\nit rises\n{{< /selfcheck >}}'].join('\n\n');
  assert.deepEqual(findLeaks(shaped, { file: PHYSICS_CHECK }).map((leak) => [leak.key, leak.part]).sort(), [['3.0+1.5t^2', 'model answer'], ['\\langle 4.0,2.9\\rangle', 'model answer']]);
});

test('leaks read no word in a TeX command that sets a sign or the type (Knowledge Check 2\'s \\times, December 28, 2026)', () => {
  const read = (key, text) => findLeaks([`{{< textin question="It is the ________." answer="${key}" >}}`, `{{< selfcheck question="${text}" >}}\nSo.\n===CHECKS===\nso\n{{< /selfcheck >}}`].join('\n\n')).map((leak) => leak.as);
  assert.deepEqual(read('time', 'It gives $4.2 \\times 10^{23}$ J. Why?'), []);
  assert.deepEqual(read('right', 'Here $\\left(\\frac{a}{b}\\right)$ is whole. Why?'), []);
  assert.deepEqual(read('time', 'It gives $4.2 \\times 10^{23}$ J three times. Why?'), ['times'], 'the word beside the sign');
  assert.deepEqual(read('right', 'It moves $4\\ \\text{m right}$. Why?'), ['right'], 'the words a command sets are print');
  assert.deepEqual(read('delta', 'Here $\\Delta H$ is negative. Why?'), ['delta'], 'a letter keeps its name');
});

test('a two-figure pair is dropped only where both units are read and are of two dimensions (December 28, 2026)', () => {
  const apart = (display, text, key = '4.9') => unitsApart(display, text, keyNumeral(key));
  const CM = '$4.9\\ \\text{cm}$';
  for (const text of ['a 4.9 lb bag', 'at 4.9 m/s downward', 'a 4.90-N force', '$F = 4.9\\ \\text{N}$', '$F$ = $4.9$ N', '4.9 minutes later', 'turned by $4.9^\\circ$', '4.9 lb, then 4.9 s']) assert.ok(apart(CM, text), text);
  // The same quantity, or one a reader must tell apart.
  for (const text of ['4.9 cm away', 'a 4.9-m rope', '4.9 inches', '4.9 furlongs', 'Week 4.9', '$4.9\\hat{\\mathbf{i}}$ N', '$(1.2, 4.9)$ N', '4.9 and 5.0 N', '4.9 ± 0.3 lb', '$4.9m$', '$4.9\\,s$', '4.9 m^{1/2}', '4.9 N·furlong', '4.9 lb, then 4.9 more']) assert.ok(!apart(CM, text), text);
  // One dimension in two writings.
  for (const [display, text] of [['$4.9\\ \\text{J}$', '4.9 N·m'], ['$4.9\\ \\text{N}$', '4.9 lb'], ['$4.9\\ \\text{kg}$', '4.9 lb'], ['$4.9\\ \\text{m/s}^2$', '4.9 N/kg'], ['$4.9\\ \\text{W}$', '4.9 J/s'], ['$4.9\\ \\text{rad/s}$', '4.9 Hz'], ['$4.9\\ \\text{W/(m}^2\\cdot\\text{K)}$', '4.9 W/(m² K)'], ['4.9 W/(m²·K)', '4.9 W/(m² K)']]) assert.ok(!apart(display, text), `${display} | ${text}`);
  assert.ok(!apart('$4.9$', '4.9 N'), 'a key whose display names no unit');
  assert.ok(!apart('', '4.9 N'), 'or that has none');
  // A power of ten is another number, and the key beside it is still read.
  assert.ok(apart(CM, '$4.9 \\times 10^{3}$ m and 4.9 s'));
  // On Knowledge Check 1: what is dropped is counted, never lost.
  const markdown = readFileSync(path.join(ROOT, PHYSICS_CHECK), 'utf8');
  const dropped = [];
  const listed = findLeaks(markdown, { file: PHYSICS_CHECK, dropped });
  assert.ok(dropped.length > 0 && dropped.every((leak) => leak.pair), 'pairs alone are dropped');
  assert.ok(!listed.some((leak) => dropped.includes(leak)));
});

test('leaks read a two-figure key in powers of ten, and an expression in another writing (Physics)', () => {
  const pair = (key, text, file = PHYSICS_CHECK) => findLeaks([
    `{{< fillin question="Find it." answer="${key}" >}}`, `{{< fillin question="${text}" answer="7" answerForm="whole-number" >}}`].join('\n\n'), { file })
    .filter((leak) => leak.keyLine === 1).map((leak) => leak.part);
  assert.deepEqual(pair('1.7\\times10^{15}', 'An asteroid of mass $1.7 \\times 10^{15}$ kg falls. How far?'), ['stem']);
  assert.deepEqual(pair('1.7\\times10^{15}', 'An asteroid of mass $1.7 \\times 10^{14}$ kg falls. How far?'), []);
  assert.deepEqual(pair('1.7\\times10^{15}', 'An asteroid of mass $1.7 \\times 10^{15}$ kg falls. How far?', 'content/physical-sciences/chemistry/knowledge-check-01-03.md'), [], 'a Physics reading');
  const BLOCKS = '\\frac{m_2}{m_1+m_2}g';
  for (const twin of ['a = \\frac{m_2g}{m_1 + m_2}', '\\frac{m_{2}g}{m_{2} + m_{1}}', 'g\\frac{m_2}{m_1 + m_2} = a']) assert.deepEqual(pair(BLOCKS, `The blocks have $${twin}$. How far?`), ['stem'], twin);
  for (const other of ['T = \\frac{m_1m_2g}{m_1 + m_2}', 'a = \\frac{m_1g}{m_1 + m_2}', 'm_1, m_2', 'w = m_2g']) assert.deepEqual(pair(BLOCKS, `The blocks have $${other}$. How far?`), [], other);
});

test('a key whose value rounds twice across a boundary is said to be, from the arithmetic its Solution prints (6.1\'s helicopter)', () => {
  const HELICOPTER = '$$\\begin{aligned} F &= \\sqrt{(4.50\\ \\text{N})^2 + (5.25\\ \\text{N})^2} \\\\ &= 6.91\\ \\text{N} \\end{aligned}$$';
  const said = (answer, solution, { form = 'sig-figs:3 last-digit:0', accept = '' } = {}) => roundsTwice({ type: 'fillin', question: 'Find it. Enter it in newtons.', answer, form, accept }, solution);
  // √(4.50² + 5.25²) = 6.914658: 6.91, and 6.92 by way of 6.915.
  assert.match(said('6.91', HELICOPTER), /= 6\.914658, and typed as 6\.915 or 6\.92 it is graded incorrect/);
  assert.equal(said('6.91', HELICOPTER, { accept: '6.92' }), null, 'the other rounding accepted');
  // A tie, a print at one more figure, and kilojoules from joules.
  assert.match(said('530', '$W = (10.5\\ \\text{N})(50.0\\ \\text{m}) = 530\\ \\text{J}$', { form: 'sig-figs:2 last-digit:0' }), /typed as 5\.2\\times10\^\{2\} it is graded incorrect/);
  assert.equal(said('530', '$W = (10.5\\ \\text{N})(50.0\\ \\text{m}) = 530\\ \\text{J}$', { form: 'sig-figs:2 last-digit:0', accept: '520' }), null);
  assert.match(said('6.91', '$F = 6.9147\\ \\text{N} = 6.91\\ \\text{N}$'), /6\.915/);
  assert.match(said('6.91', '$K = (2.00\\ \\text{kg})(3457.3\\ \\text{J/kg}) = 6.91\\ \\text{kJ}$'), /6\.915/);
  // One rounding, and nothing is said; nor of a side whose value is not the key's.
  assert.equal(said('5.00', '$D = \\sqrt{(3.00\\ \\text{km})^2 + (4.00\\ \\text{km})^2} = 5.00\\ \\text{km}$'), null);
  assert.equal(said('6.91', '$F = (2.00)(3.10) = 6.91\\ \\text{N}$'), null);
  // No arithmetic alone before the key, or no measured key: unread, not agreed.
  for (const unread of ['$F = ma = 6.91\\ \\text{N}$', 'It is 6.91 N.', '$F = 6.91\\ \\text{N}$']) assert.equal(said('6.91', unread), undefined, unread);
  assert.equal(said('6.91', HELICOPTER, { form: 'decimal' }), undefined);
  assert.equal(arithmeticValue('(200.0\\ \\text{m})\\sin 30^\\circ').toFixed(6), '100.000000');
  assert.equal(arithmeticValue('\\frac{9.80\\ \\text{m/s}^2}{2}'), 4.9);
  for (const unread of ['3.00\\hat{\\mathbf{i}}', 'mg', '', '\\ln 2x', '2e^{3}']) assert.equal(arithmeticValue(unread), null, unread);
});

test('sources print a "read it" line for such a key, and none once `accept` holds the other rounding', () => {
  const page = (accept) => `### 2.1 Vectors\n\n{{< fillin question="A hiker walks 3.00 km east and then 4.00 km north. Find the length of the displacement. Enter the length in kilometers." answer="5.00" answerForm="sig-figs:3 last-digit:0"${accept} >}}\n`;
  const sources = (accept, solution) => checkSources(page(accept), () => WALK, { file: PHYSICS_CHECK, pageOf: () => walkPage(solution) });
  const TWICE = '$$D = (2.00)(2.50235)\\ \\text{km} = 5.00\\ \\text{km}$$';
  const named = sources('', TWICE);
  assert.deepEqual([named.confirmed, named.failures.length, named.named.length], [1, 0, 1]);
  assert.match(named.named[0].detail, /^read it: the Solution works this key as \(2\.00\)\(2\.50235\).*typed as 5\.01 it is graded incorrect/);
  assert.deepEqual(sources(' accept="5.01"', TWICE), { confirmed: 1, failures: [] });
});

{
  // 2.3's "Composition of an Atom": "a neutral iodine atom contains 53 protons
  // … and 53 electrons … the number of electrons is 54". The gate confirmed the
  // atom's 53 for the anion and refused its 54 (the Chemistry check of chapters
  // 1 to 3; docs/briefs/chemistry/kc-run.md §5).
  const count = (lead, name, answer) => `{{< fillin question="${lead} Enter the number of ${name}." answer="${answer}" answerForm="whole-number" >}}`;
  const gate = (item, xml) => checkSources(`## Chapter 2: T\n\n### 2.3 T\n\n${item}\n`, () => xml);
  const holds = (xml, lead, name, right, wrongs) => {
    assert.deepEqual(gate(count(lead, name, right), xml), { confirmed: 1, failures: [] }, `${right} ${name}`);
    for (const wrong of wrongs) assert.match(gate(count(lead, name, wrong), xml).failures[0]?.detail ?? '(confirmed)', /does not print \(key-differs\)/, `${wrong} ${name}`);
  };

  const MODULE = path.join(ROOT, 'sources/openstax/osbooks-chemistry-bundle/modules/m68692/index.cnxml');
  test('sources hold an ion\'s electrons to the count the Solution states for the ion (Chemistry 2.3\'s iodine)', { skip: !existsSync(MODULE) }, () => {
    const IODINE = 'Iodine is an essential trace element in our diet; it is needed to produce thyroid hormone. Insufficient iodine in the diet can lead to the development of a goiter, an enlargement of the thyroid gland. The addition of small amounts of iodine to table salt (iodized salt) has essentially eliminated this health concern in the United States, but as much as 40% of the world’s population is still at risk of iodine deficiency. The iodine atoms are added as anions, and each has a 1− charge and a mass number of 127. Determine the numbers of protons, neutrons, and electrons in one of these iodine anions.';
    const xml = readFileSync(MODULE, 'utf8');
    holds(xml, IODINE, 'electrons', '54', ['53', '74']);
    holds(xml, IODINE, 'protons', '53', ['54', '74']);
    holds(xml, IODINE, 'neutrons', '74', ['53', '54']);
  });

  test('sources read a count said after its name before a number in front of it, for a cation and an anion', () => {
    const solved = (stem, solution) => cnxml(worked('e1', 'Composition', stem, solution));
    const SODIUM = 'Sodium atoms in table salt are cations, and each has a 1+ charge and a mass number of 23. Determine the numbers of protons, neutrons, and electrons in one of these sodium cations.';
    const sodium = solved(SODIUM, 'A neutral sodium atom contains 11 protons in its nucleus and 11 electrons outside its nucleus. The number of neutrons is 12 (23 − 11 = 12). Since the sodium is a 1+ cation, the number of electrons is 10 [11 – (1+) = 10].');
    holds(sodium, SODIUM, 'electrons', '10', ['11', '12']);
    holds(sodium, SODIUM, 'neutrons', '12', ['11', '10']);
    holds(sodium, SODIUM, 'protons', '11', ['10']);
    const OXYGEN = 'Oxygen atoms in lime are anions, and each has a 2− charge and a mass number of 16. Determine the numbers of protons, neutrons, and electrons in one of these oxide anions.';
    const oxygen = solved(OXYGEN, 'A neutral oxygen atom contains 8 protons and 8 electrons. Since the oxygen is a 2− anion, the number of electrons is 10.');
    holds(oxygen, OXYGEN, 'electrons', '10', ['8']);
    // A comparison is no count, nor is the count of a narrower thing: the number in front of the name is read, as before.
    for (const said of ['The number of electrons is 2 more than the number of protons, so the ion has 10 electrons and 8 protons.', 'The number of valence electrons is 8, and the ion has 10 electrons and 8 protons.']) {
      holds(solved(OXYGEN, said), OXYGEN, 'electrons', '10', ['2', '8']);
    }
  });
}
