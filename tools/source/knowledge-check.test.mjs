import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { assemble, bookSections, chapterBlocks, checkSources, findLeaks, plannedWeights, printedOrderings, proseConfigurations, proseQuantumSets, provenanceResults, solutionPrints, withListedParts } from './knowledge-check.mjs';
import { workedExampleUnits, workedExamples } from '../lib/keyed-units.mjs';
import { loadElements } from '../lib/elements.mjs';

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
