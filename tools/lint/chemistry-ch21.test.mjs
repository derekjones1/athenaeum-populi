// The nuclear-equation form's key lint and the nuclide closing for a particle
// key (Chemistry 2e chapter 21, December 11, 2026): the lint asks
// check-nuclear.mjs whether a `nuclear` key reads, balances, prints every
// atomic number as its element's, and is in the book's print; a "missing
// species" item keyed with a particle closes as every nuclide item does.
import test from 'node:test';
import assert from 'node:assert/strict';
import { lintHugo as lintContent } from './lints.mjs';
import { PAGE_LINTS } from './chemistry-page.mjs';

const PAGE = 'content/physical-sciences/chemistry/21-nuclear-chemistry/02-nuclear-equations.md';
const textin = (answer, form = 'nuclear', accept = '') => `{{< textin\n  question="Write a balanced equation for the following nuclear reaction: the production of ¹⁷O from ¹⁴N by α particle bombardment."\n  answer="${answer}"\n  answerForm="${form}"${accept ? `\n  accept="${accept}"` : ''}\n  hint="Balance the mass numbers and the atomic numbers."\n>}}\n`;
const keyErrors = (answer, accept = '') => lintContent(textin(answer, 'nuclear', accept), PAGE).errors.filter((error) => /textin \(/.test(error.message ?? error));

test('a nuclear key reads, balances, prints each atomic number as its element\'s, and is in the book\'s print', () => {
  assert.deepEqual(keyErrors('¹⁴₇N + ⁴₂He ⟶ ¹⁷₈O + ¹₁H'), []);
  assert.equal(keyErrors('¹⁴₇C + ¹₀n ⟶ ¹⁴₆C + ¹₁H').length, 1, 'the source defect of 21.2 fs-idp225643904(b)');
  assert.equal(keyErrors('¹⁴₇N + ⁴₂He ⟶ ¹⁷₈O').length, 1, 'does not balance');
  assert.equal(keyErrors('^14_7N + ^4_2He -> ^17_8O + ^1_1H').length, 1, 'not in print');
  assert.equal(keyErrors('¹⁴N + ⁴₂He ⟶ ¹⁷₈O + ¹₁H').length, 1, 'an atomic number left out');
  assert.equal(keyErrors('¹⁴₇N + ⁴₂He ⟶ ¹⁷₈O + ¹₁H', '¹⁴₇N + ⁴₂α ⟶ ¹⁷₈O + ¹₁p').length, 1, 'an accept member that is the key in another writing');
});

test('a particle keyed alone in a formula item closes as a nuclide item does', () => {
  const run = PAGE_LINTS['nuclide-closing'];
  const BOTH = 'Type the mass number, then the atomic number after an underscore, before the symbol: ^14_6C.';
  const item = (answer, question) => ({ kind: 'textin', index: 0, params: { answer, question, answerForm: 'formula' } });
  const lead = 'Complete the following equation by adding the missing species: ²⁷₁₃Al + ⁴₂He ⟶ ³⁰₁₅P + ?.';
  for (const key of ['¹₀n', '⁰₋₁e', '⁰₊₁e', '⁴₂He']) {
    assert.deepEqual(run('', [item(key, `${lead} ${BOTH}`)]), [], key);
    assert.equal(run('', [item(key, lead)]).length, 1, key);
  }
});

// The chapter 21 readings' lints (chemistry-ch21.mjs, lint agent of run 1).
import { CH21_LINTS_ON, chapterLinkElsewhere, chapterNamed, nuclidesOf, topicChapterWithoutSection, typingExampleIsSiblingKey } from './chemistry-ch21.mjs';

test('a topic names one chapter by its title\'s words; a tie names none', () => {
  assert.equal(chapterNamed('atoms, molecules, and ions'), 2);
  assert.equal(chapterNamed('nuclear chemistry'), 21);
  assert.equal(chapterNamed('thermochemistry'), 5);
  assert.equal(chapterNamed('thermodynamics'), 16);
  assert.equal(chapterNamed('electrochemistry'), 17);
  assert.equal(chapterNamed('acid-base'), 14);
  assert.equal(chapterNamed('solutions'), 11, 'the title more nearly the topic');
  assert.equal(chapterNamed('equilibrium'), null, 'chapters 13 and 14 alike');
  assert.equal(chapterNamed('recycling plastics'), null);
});

test('2. a chapter reference whose link lands in another chapter (21.1\'s first draft)', () => {
  const hits = (text) => chapterLinkElsewhere(text);
  const wrong = 'The numerical equivalence is discussed in the chapter on atoms, molecules, and ions ([Section 3.1 Formula Mass and the Mole Concept](/physical-sciences/chemistry/03-composition-of-substances-and-solutions/01-formula-mass-and-the-mole-concept/)).\n';
  assert.equal(hits(wrong).length, 1);
  assert.equal(hits(wrong)[0].named, 2);
  assert.equal(hits(wrong)[0].landed, 3);
  assert.equal(hits('Recall from the acid-base chapter ([Section 14.3 Relative Strengths of Acids and Bases](/physical-sciences/chemistry/14-acid-base-equilibria/03-relative-strengths-of-acids-and-bases/)) that …\n').length, 0, 'the chapter the topic names');
  assert.equal(hits('see the chapter on thermochemistry ([Section 5.3 Enthalpy](/physical-sciences/chemistry/05-thermochemistry/03-enthalpy/)).\n').length, 0);
  assert.equal(hits('*Source note:* the source places this in the chapter on atoms, molecules, and ions; it is in [Section 3.1 Formula Mass and the Mole Concept](/physical-sciences/chemistry/03-composition-of-substances-and-solutions/01-formula-mass-and-the-mole-concept/).\n').length, 0, 'a semicolon opens another clause');
  assert.equal(hits('as in the chapter on equilibrium ([Section 14.1 Brønsted-Lowry Acids and Bases](/physical-sciences/chemistry/14-acid-base-equilibria/01-bronsted-lowry-acids-and-bases/)).\n').length, 0, 'a topic that names no one chapter');
  assert.equal(hits('the nuclear chemistry chapter ([Section 3.1 Formula Mass](/physical-sciences/chemistry/03-composition-of-substances-and-solutions/01-formula-mass-and-the-mole-concept/))\n').length, 1, 'the other word order');
  assert.equal(hits('<small>Changes: the reference to the chapter on gases followed by [Section 3.1](/physical-sciences/chemistry/03-x/01-y/).</small>\n').length, 0, 'the footer quotes the source');
});

test('3. "the <topic> chapter" with no section in its sentence (2.5\'s radioactivity)', () => {
  const hits = (text) => topicChapterWithoutSection(text).length;
  assert.equal(hits('you will learn more about radioactivity in the nuclear chemistry chapter). An average …\n'), 1);
  assert.equal(topicChapterWithoutSection('in the nuclear chemistry chapter.\n')[0].named, 21);
  assert.equal(hits('Recall from the acid-base chapter ([Section 14.3 Relative Strengths of Acids and Bases](/x/)) that …\n'), 0);
  assert.equal(hits('see details in the thermochemistry chapter of this text, [Section 5.3 Enthalpy](/x/)).\n'), 0);
  assert.equal(hits('As in the previous chapter, the rest of the chapter, this chapter, and the whole chapter.\n'), 0, 'an order, a part, or this chapter');
  assert.equal(hits('<small>Changes: the reference to the kinetics chapter followed by the section meant.</small>\n'), 0, 'the footer');
});

test('4. a nuclide typing example that is a species of another item\'s key (measured, not on)', () => {
  const TYPE = 'Type the mass number, then the atomic number after an underscore, before the symbol: ^14_6C.';
  assert.deepEqual(nuclidesOf('¹⁴₇N + ¹₀n ⟶ ¹⁴₆C + ¹₁H').map((n) => `${n.mass}${n.symbol}`), ['14N', '14C', '1H']);
  const items = [
    { kind: 'textin', index: 0, params: { question: `Complete the following equation by adding the missing species: ¹⁴₇N + ⁴₂He ⟶ ? + ¹₁H. ${TYPE}`, answer: '¹⁷₈O', answerForm: 'formula' } },
    { kind: 'textin', index: 10, params: { question: 'Write a balanced equation for the production of ¹⁴C from ¹⁴N by neutron bombardment.', answer: '¹⁴₇N + ¹₀n ⟶ ¹⁴₆C + ¹₁H', answerForm: 'nuclear' } },
  ];
  assert.equal(typingExampleIsSiblingKey('', items).length, 1);
  assert.equal(typingExampleIsSiblingKey('', items.slice(0, 1)).length, 0);
  assert.ok(!CH21_LINTS_ON.includes('typing-example-is-sibling-key'), 'the parent\'s ruling first');
});

test('3 on: the lint runs on a Chemistry page, and 2.5\'s fixed sentence passes', async () => {
  assert.ok(CH21_LINTS_ON.includes('topic-chapter-without-section'));
  assert.equal(topicChapterWithoutSection('you will learn more about radioactivity in the nuclear chemistry chapter, Section 21.3 Radioactive Decay). An average …\n').length, 0);
  const CHEM = 'content/physical-sciences/chemistry/02-atoms-molecules-and-ions/05-the-periodic-table.md';
  const { lintLeaks } = await import('./lints-leaks.mjs');
  const errors = lintLeaks('Body: you will learn more about radioactivity in the nuclear chemistry chapter.\n', CHEM).errors;
  assert.ok(errors.some((error) => /nuclear chemistry chapter.*names the section meant/.test(error.message ?? error)));
});

test('nuclear-step-unnamed: the items of one series or two-equation part each close with their step (21.3\'s printed 11 and 27(c))', async () => {
  const { nuclearStepUnnamed } = await import('./chemistry-ch21.mjs');
  const nuclear = (question, answer) => ({ kind: 'textin', index: 0, params: { question, answer, answerForm: 'nuclear' } });
  const stem = 'Write a balanced equation for the following nuclear reaction: neptunium-239 forms from the reaction of uranium-238 with a neutron and then spontaneously converts into plutonium-239.';
  const first = nuclear(`${stem} Enter the equation for the first step.`, '²³⁸₉₂U + ¹₀n ⟶ ²³⁹₉₃Np + ⁰₋₁e');
  const second = nuclear(`${stem} Enter the equation for the second step.`, '²³⁹₉₃Np ⟶ ²³⁹₉₄Pu + ⁰₋₁e');
  assert.deepEqual(nuclearStepUnnamed('', [first, second]), []);
  const bare = nuclear(`${stem} Enter the equation.`, '²³⁹₉₃Np ⟶ ²³⁹₉₄Pu + ⁰₋₁e');
  assert.equal(nuclearStepUnnamed('', [first, bare]).length, 1, 'a sibling that names no step');
  assert.match(nuclearStepUnnamed('', [first, bare])[0].message, /names no step/);
  assert.equal(nuclearStepUnnamed('', [first, nuclear(`${stem} Enter the equation for the first step.`, '²³⁹₉₃Np ⟶ ²³⁹₉₄Pu + ⁰₋₁e')]).length, 1, 'one step twice');
  // One equation to a part: "Enter the equation." stands; parts of one exercise differ by their stems.
  const lead = 'Write a balanced equation for the following nuclear reaction:';
  assert.deepEqual(nuclearStepUnnamed('', [nuclear(`${lead} bismuth-212 decays into polonium-212. Enter the equation.`, '²¹²₈₃Bi ⟶ ²¹²₈₄Po + ⁰₋₁e'), nuclear(`${lead} strontium-90 decays into yttrium-90. Enter the equation.`, '⁹⁰₃₈Sr ⟶ ⁹⁰₃₉Y + ⁰₋₁e')]), []);
  assert.ok(CH21_LINTS_ON.includes('nuclear-step-unnamed'));
});

// The 21.3–21.4 readings' lints (chemistry-ch21.mjs, lint agent of run 2).
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { shortcodes } from '../lib/content.mjs';
import { appendixRows, bodyLinkAppendixRowKey, bodyLinkAppendixReading, hintPrintsSiblingAccept, keyTermAliasBeforeDash, nuclidesNamed } from './chemistry-ch21.mjs';

const itemsOf = (text) => ['fillin', 'textin', 'multiplechoice', 'selfcheck'].flatMap((kind) => [...shortcodes(text, kind)].map((sc) => ({ kind, ...sc }))).sort((a, b) => a.index - b.index);

test('5. a body link to a lookup appendix whose row is a fill-in\'s key (21.3\'s radium-226 and Appendix M): off, measured', async () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'ch21-app-'));
  mkdirSync(path.join(dir, 'appendices'));
  writeFileSync(path.join(dir, 'appendices/m-half-lives.md'), '---\ntitle: M\nlookup: true\n---\n\n| Isotope | Half-Life | Type |\n|---|---|---|\n| $\\ce{^{14}_{6}C}$ | 5730 y | $(\\beta^-)$ |\n| $\\ce{^{226}_{88}Ra}$ | 1600 y | $(\\alpha)$ |\n');
  writeFileSync(path.join(dir, 'appendices/b-math.md'), '---\ntitle: B\n---\n\n| Isotope | Half-Life |\n|---|---|\n| $\\ce{^{226}_{88}Ra}$ | 1600 y |\n');
  writeFileSync(path.join(dir, 'appendices/j-ksp.md'), '---\ntitle: J\nlookup: true\n---\n\n| Substance | K_sp |\n|---|---|\n| **barium** |  |\n| BaSO₄ | $1.08 \\times 10^{-10}$ |\n');
  const M = '[Appendix M](/physical-sciences/chemistry/appendices/m-half-lives/)';
  const fillin = (question, answer, form) => `{{< fillin\n  question="${question}"\n  answer="${answer}"\n  answerForm="${form}"\n>}}\n`;
  const radium = fillin('If 1.000 g of $\\ce{^{226}_{88}Ra}$ produces 0.0001 mL of radon at STP in 24 h, what is the half-life of ²²⁶Ra in years?', '2\\times10^{3}', 'sig-figs:1');
  const page = (body, items, changes = 'the source’s equations typeset as KaTeX math') => `---\ntitle: x\n---\n\n${body}\n\n## Practice\n\n${items}\n<small>Adapted. Changes: ${changes}; and the 14 exercises omitted.</small>\n`;
  const run = (text) => bodyLinkAppendixRowKey(text, itemsOf(text), 'content/physical-sciences/chemistry/21-nuclear-chemistry/03-radioactive-decay.md', { contentRoot: dir });
  // Failing: the body links Appendix M; its radium-226 row, 1600 y, is the key to one figure.
  const hits = run(page(`Others are listed in ${M}.`, radium));
  assert.equal(hits.length, 1);
  assert.match(hits[0].message, /Appendix M.*line 9.*1600/);
  assert.equal(run(page(`Others are listed in ${M}.`, fillin('What is the half-life of radium-226 in years?', '1600', 'sig-figs:2'))).length, 1, 'the nuclide spelled out');
  // Passing: 21.3's footer clause names Appendix M, the radium-226 row, and the answer.
  assert.deepEqual(run(page(`Others are listed in ${M}.`, radium, 'and Appendix M, which the body links, prints in its radium-226 row the answer to the radium-226 half-life exercise, the link standing as this book’s appendix references do')), []);
  // Nearest innocents.
  assert.equal(run(page(`Others are listed in ${M}.`, radium, 'and Appendix M, which the body links, prints the answer to the carbon-14 exercise')).length, 1, 'a clause that names another row');
  assert.deepEqual(run(page('No link here.', radium)), [], 'no body link');
  assert.deepEqual(run(page('', fillin(`What is the half-life of ²²⁶Ra in years? Use ${M}.`, '2\\times10^{3}', 'sig-figs:1'))), [], 'a stem link: a lookup item by design (stem-link-prints-key\'s ground)');
  assert.deepEqual(run(page('See [Appendix B](/physical-sciences/chemistry/appendices/b-math/).', radium)), [], 'an appendix that is not lookup: true');
  assert.deepEqual(run(page(`Others are listed in ${M}.`, fillin('What is the half-life of ²²⁶Ra in days?', '5.8\\times10^{5}', 'sig-figs:2'))), [], 'a value the row does not print');
  assert.deepEqual(run(page(`Others are listed in ${M}.`, fillin('A sample of ¹⁴C decays; what is the half-life of ²²²Rn in years?', '2\\times10^{3}', 'sig-figs:1'))), [], 'a row whose nuclide the stem does not name');
  // A formula row (Appendix J).
  const ksp = fillin('Calculate $K_\\text{sp}$ for BaSO₄: [Ba²⁺] = 0.500 *M*, [SO₄²⁻] = $2.16 \\times 10^{-10}$ *M*. Enter the value of $K_\\text{sp}$.', '1.08\\times10^{-10}', 'sig-figs:3');
  assert.equal(run(page('See [Appendix J](/physical-sciences/chemistry/appendices/j-ksp/).', ksp)).length, 1, 'a formula row');
  assert.equal(bodyLinkAppendixReading(page('', ksp), itemsOf(page('', ksp)), 'content/physical-sciences/chemistry/15-x/01-y.md', { contentRoot: dir }).length, 0);
  // The pieces.
  assert.deepEqual([...nuclidesNamed('the half-life of ²²⁶Ra, radium-226, Ra-226, $\\ce{^{226}_{88}Ra}$')], ['226Ra']);
  assert.deepEqual(appendixRows('| **barium** |  |\n| BaSO₄ | $1.08 \\times 10^{-10}$ |\n').map((r) => [r.line, r.names[0]?.formula, r.values[0]]), [[2, 'BaSO₄', 1.08e-10]]);
  const { CH21_LINTS, CH21_LINTS_ON } = await import('./chemistry-ch21.mjs');
  assert.ok(CH21_LINTS['body-link-appendix-row-key']);
  assert.ok(CH21_LINTS_ON.includes('body-link-appendix-row-key'), 'on: its 9 hits disclosed in their footers (December 12, 2026)');
});

test('6. a Key-terms alias before the dash (21.4\'s fissile): on', async () => {
  const block = (line) => `## Key terms\n\n- **containment system** — (also, shield) a three-part structure.\n${line}\n\n## Practice\n\n- **x** (or y) — not Key terms.\n`;
  assert.equal(keyTermAliasBeforeDash(block('- **fissile** (or fissionable) — when a material is capable of sustaining a nuclear fission reaction.')).length, 1);
  assert.match(keyTermAliasBeforeDash(block('- **fissile** (or fissionable) — x.'))[0].message, /\*\*fissile\*\* — \(also, alias\)/);
  assert.deepEqual(keyTermAliasBeforeDash(block('- **fissile** — (also, fissionable) when a material is capable of sustaining a nuclear fission reaction.')), [], 'the book\'s form');
  assert.deepEqual(keyTermAliasBeforeDash(block('- **alpha (α) decay** — loss of an alpha particle (a helium nucleus).')), [], 'a parenthesis inside the bold or after the dash');
  assert.deepEqual(keyTermAliasBeforeDash('- **fissile** (or fissionable) — no Key terms heading.\n'), []);
  const { CH21_LINTS_ON } = await import('./chemistry-ch21.mjs');
  assert.ok(CH21_LINTS_ON.includes('key-term-alias-before-dash'));
});

test('7. a hint that prints an accepted answer of another item of its group (21.4\'s fissionable): on', async () => {
  const recall = '{{< textin\n  question="What term describes a material that can sustain a nuclear fission chain reaction?"\n  answer="fissile"\n  accept="fissionable|fissile material|fissionable material"\n  hint="Reread the paragraph that defines it."\n>}}\n';
  const choice = (hint, question = 'Which mass is needed for a nuclear explosion?') => `{{< multiplechoice\n  question="${question}"\n  answer="supercritical"\n  hint="${hint}"\n>}}\n- subcritical\n- supercritical\n{{< /multiplechoice >}}\n`;
  const page = (...groups) => `Body.\n\n## Practice\n\n${groups.map((g, i) => `### Objective ${i}\n\n${g}`).join('\n')}\n## Key terms\n`;
  const run = (text) => hintPrintsSiblingAccept(text, itemsOf(text));
  const bad = 'Reread the paragraph in the Nuclear Fission subsection that names three amounts of fissionable material.';
  const hits = run(page(recall + choice(bad)));
  assert.equal(hits.length, 1);
  assert.match(hits[0].message, /“fissionable”/);
  assert.deepEqual(run(page(recall + choice('Reread the paragraph in the Nuclear Fission subsection that names three amounts of material by whether they sustain a chain reaction.'))), [], 'the checker\'s fix');
  assert.deepEqual(run(page(recall, choice(bad))), [], 'another group');
  assert.deepEqual(run(page(recall + choice(bad, 'Which mass of fissionable material is needed for a nuclear explosion?'))), [], 'a word the hinted item\'s stem already prints');
  assert.deepEqual(run(page(recall.replace('fissionable|fissile material|fissionable material', 'fissionable material'))), [], 'one item');
  assert.deepEqual(run(`${recall}${choice(bad)}`), [], 'no Practice block');
  const { CH21_LINTS_ON } = await import('./chemistry-ch21.mjs');
  assert.ok(CH21_LINTS_ON.includes('hint-prints-sibling-accept'));
});
