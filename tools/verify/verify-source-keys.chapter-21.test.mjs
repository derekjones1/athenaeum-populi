// Chemistry 2e chapter 21, the nuclear-equation form's gate (December 11,
// 2026): a `nuclear` key is confirmed against the source's MathML equation,
// read by the grader's own reader; a "missing species" formula item is held
// to the one species its stem's equation leaves out; a decay series is read
// equation by equation, and an item naming its step is held to that step;
// the mphantom spacer of 21.2's ²³⁸₉₂U is no digit. Skipped where the bundle
// is not checked out (CI fetches it).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { judgeKeyedUnit, linkedModule, listMarkersDropped, swappedWords, withoutAppendixParenthesis } from './verify-source-keys.mjs';
import { keyedUnits, unitFor, unitScore, withoutAddedParenthesis } from '../lib/keyed-units.mjs';
import { chemKeyProblem } from '../../assets/js/lib/text/check-chem.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const moduleFile = (id) => path.join(root, `sources/openstax/osbooks-chemistry-bundle/modules/${id}/index.cnxml`);
const skip = !['m68851', 'm68852', 'm68854', 'm68856'].every((id) => existsSync(moduleFile(id)));
const units = (id) => (skip ? [] : keyedUnits(readFileSync(moduleFile(id), 'utf8'), { linked: linkedModule }));
const [m51, m52, m54, m56] = ['m68851', 'm68852', 'm68854', 'm68856'].map(units);
const textin = (question, answer, form) => ({ type: 'textin', question, answer, accept: '', form });
const status = (item, list) => judgeKeyedUnit(item, list)?.status;
const REACTION = 'Write a balanced equation for the following nuclear reaction:';
const TYPE = 'Type the mass number, then the atomic number after an underscore, before the symbol: ^14_6C.';

test('a nuclear key is confirmed against the source equation, and a wrong key is refused', { skip }, () => {
  assert.equal(status(textin(`${REACTION} the production of ¹⁷O from ¹⁴N by α particle bombardment. Enter the equation.`, '¹⁴₇N + ⁴₂He ⟶ ¹⁷₈O + ¹₁H', 'nuclear'), m52), 'confirmed');
  assert.equal(status(textin(`${REACTION} the production of ¹⁷O from ¹⁴N by α particle bombardment. Enter the equation.`, '¹⁴₇N + ⁴₂He ⟶ ¹⁷₈O + ¹₀n', 'nuclear'), m52), 'key-differs');
  // The phantom 1 before 21.2's "92" is a spacer: ²³⁸₉₂U is the source's own key.
  assert.equal(status(textin(`${REACTION} the production of ²³⁹U from ²³⁸U by ²₁H bombardment. Enter the equation.`, '²³⁸₉₂U + ²₁H ⟶ ²³⁹₉₂U + ¹₁H', 'nuclear'), m52), 'confirmed');
  assert.ok(!m52.some((unit) => /\{192\}/.test(unit.answer)), 'no unit reads 192');
  // 21.2 (b) prints ¹⁴₇C for ¹⁴₇N: the corrected key differs, so a page needs a DISCLOSED_DEVIATIONS line.
  assert.equal(status(textin(`${REACTION} the production of ¹⁴C from ¹⁴N by neutron bombardment. Enter the equation.`, '¹⁴₇N + ¹₀n ⟶ ¹⁴₆C + ¹₁H', 'nuclear'), m52), 'key-differs');
  // A Check Your Learning and a coefficient of 15.
  assert.equal(status(textin('The nuclide ¹²⁵₅₃I combines with an electron and produces a new nucleus and no other massive particles. What is the equation for this reaction? Enter the equation.', '¹²⁵₅₃I + ⁰₋₁e ⟶ ¹²⁵₅₂Te', 'nuclear'), m52), 'confirmed');
  assert.equal(status(textin('Write the balanced nuclear equation for the production of the following transuranium element: fermium-254, made by the reaction of Pu-239 with a large number of neutrons. Enter the equation.', '²³⁹₉₄Pu + 15¹₀n ⟶ ²⁵⁴₁₀₀Fm + 6⁰₋₁e', 'nuclear'), m56), 'confirmed');
});

test('a missing-species item is held to the species its stem leaves out', { skip }, () => {
  const stem = (equation) => `Complete the following equation by adding the missing species: ${equation}. Enter the missing species. ${TYPE}`;
  assert.equal(status(textin(stem('²⁷₁₃Al + ⁴₂He ⟶ ? + ¹₀n'), '³⁰₁₅P', 'formula'), m52), 'confirmed');
  assert.equal(status(textin(stem('²³⁹₉₄Pu + ? ⟶ ²⁴²₉₆Cm + ¹₀n'), '⁴₂He', 'formula'), m52), 'confirmed');
  assert.equal(status(textin(stem('²³⁹₉₄Pu + ? ⟶ ²⁴²₉₆Cm + ¹₀n'), '¹₁H', 'formula'), m52), 'key-differs');
  assert.equal(status(textin(stem('²³⁵₉₂U ⟶ ? + ¹³⁵₅₅Cs + 4¹₀n'), '⁹⁶₃₇Rb', 'formula'), m52), 'confirmed');
});

test('a decay series is read equation by equation, and an item naming its step is held to it', { skip }, () => {
  const series = 'Write a nuclear reaction for each step in the formation of ²¹⁸₈₄Po from ²³⁸₉₂U, which proceeds by a series of decay reactions involving the step-wise emission of α, β, β, α, α, α, α particles, in that order.';
  const steps = ['²³⁸₉₂U ⟶ ²³⁴₉₀Th + ⁴₂He', '²³⁴₉₀Th ⟶ ²³⁴₉₁Pa + ⁰₋₁e', '²³⁴₉₁Pa ⟶ ²³⁴₉₂U + ⁰₋₁e', '²³⁴₉₂U ⟶ ²³⁰₉₀Th + ⁴₂He', '²³⁰₉₀Th ⟶ ²²⁶₈₈Ra + ⁴₂He', '²²⁶₈₈Ra ⟶ ²²²₈₆Rn + ⁴₂He', '²²²₈₆Rn ⟶ ²¹⁸₈₄Po + ⁴₂He'];
  const names = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh'];
  steps.forEach((key, at) => {
    assert.equal(chemKeyProblem(key, 'nuclear'), null, key);
    assert.equal(status(textin(`${series} Enter the equation for the ${names[at]} step.`, key, 'nuclear'), m54), 'confirmed', names[at]);
    assert.equal(status(textin(`${series} Enter the equation for the ${names[at]} step.`, steps[(at + 1) % 7], 'nuclear'), m54), 'key-differs', `${names[at]} keyed with another step`);
  });
});

test('21.1\'s nuclides: a charge the source prints as Mn^{+1}, and a symbol the stem leaves as X', { skip }, () => {
  assert.equal(status(textin(`Write the nuclide notation, including charge if applicable, for an atom with the following characteristics: 25 protons, 20 neutrons, 24 electrons. ${TYPE}`, '⁴⁵₂₅Mn⁺', 'formula'), m51), 'confirmed');
  assert.equal(status(textin(`Write the nuclide notation, including charge if applicable, for an atom with the following characteristics: 53 protons, 89 neutrons, 54 electrons. ${TYPE}`, '¹⁴²₅₃I⁻', 'formula'), m51), 'confirmed');
  assert.equal(status(textin(`For the following isotope that has missing information, fill in the missing information to complete the notation: ³⁴₁₄X, where X stands for the missing symbol. ${TYPE}`, '³⁴₁₄Si', 'formula'), m51), 'confirmed');
  assert.equal(status(textin(`For the following isotope that has missing information, fill in the missing information to complete the notation: ³⁴₁₄X, where X stands for the missing symbol. ${TYPE}`, '³⁴₁₄P', 'formula'), m51), 'key-differs');
});

// 21.1's printed 3(b) and (c) set X as the ATOMIC NUMBER (³⁶ₓP, ⁵⁷ₓMn: an
// mtext X in the msubsup's subscript); the page prints the Unicode
// subscript x, which reads as its own token as a digit subscript does, so
// the keys gate pairs the item and coverage renders the part.
test('21.1\'s nuclide with X as its atomic number is paired, confirmed, and covered', { skip }, async () => {
  const lead = 'For the following isotope that has missing information, fill in the missing information to complete the notation:';
  assert.equal(status(textin(`${lead} ³⁶ₓP, where X stands for the missing atomic number. ${TYPE}`, '³⁶₁₅P', 'formula'), m51), 'confirmed');
  assert.equal(status(textin(`${lead} ⁵⁷ₓMn, where X stands for the missing atomic number. ${TYPE}`, '⁵⁷₂₅Mn', 'formula'), m51), 'confirmed');
  assert.equal(status(textin(`${lead} ⁵⁷ₓMn, where X stands for the missing atomic number. ${TYPE}`, '⁵⁷₂₄Mn', 'formula'), m51), 'key-differs');
  const { coverage, sourceExercises } = await import('./verify-source-coverage.mjs');
  const page = [`{{< textin\n  question="${lead} ³⁶ₓP, where X stands for the missing atomic number. ${TYPE}"\n  answer="³⁶₁₅P"\n  answerForm="formula"\n  hint="The atomic number names the element."\n>}}`,
    `{{< textin\n  question="${lead} ⁵⁷ₓMn, where X stands for the missing atomic number. ${TYPE}"\n  answer="⁵⁷₂₅Mn"\n  answerForm="formula"\n  hint="The atomic number names the element."\n>}}`].join('\n\n');
  const verdicts = coverage(`## Practice\n\n${page}\n`, sourceExercises(readFileSync(moduleFile('m68851'), 'utf8')), { keyedOnly: true });
  for (const id of ['fs-idm73167408(b)', 'fs-idm73167408(c)']) {
    assert.equal(verdicts.find((verdict) => verdict.id === id)?.status, 'rendered', id);
  }
});

// 21.1's Check Your Learning on ¹⁹₉F (lint agent, chemistry chapter 21 run
// 1): the stem prints the nuclide's mass in amu and the page's constants
// give the rest, so no atomic mass of the table enters and 7.808 against the
// source's 7.810 is a CORRECTION. The gate names it so — never the register
// row and the atomic-masses paragraph — and a filed `key` entry clears it.
test('a stem that prints every mass its key uses: a unit or two from the print is a correction, cleared by its key entry', { skip }, async () => {
  const { DISCLOSED_DEVIATIONS, gateState, judgeSectionPage, stemPrintsEveryMass } = await import('./verify-source-keys.mjs');
  const cyl = 'What is the binding energy per nucleon in $\\ce{^{19}_{9}F}$ (atomic mass, 18.9984 amu)? Enter the binding energy per nucleon in MeV/nucleon.';
  assert.equal(stemPrintsEveryMass(cyl), true);
  assert.equal(stemPrintsEveryMass('Naturally occurring copper consists of ⁶³Cu (mass 62.9296 amu) and ⁶⁵Cu (mass 64.9278 amu). Enter the percent.'), true, 'isotopic masses given');
  assert.equal(stemPrintsEveryMass('What is the mass in grams of 0.500 mol of fluorine-19 (18.9984 amu)?'), false, 'a mass of a sample');
  assert.equal(stemPrintsEveryMass('Calculate the molar mass of CuSO₄.'), false);
  const page = 'content/physical-sciences/chemistry/21-nuclear-chemistry/01-nuclear-structure-and-stability.md';
  const markdown = `## Practice\n\n{{< fillin\n  question="${cyl}"\n  answer="7.808"\n  answerForm="sig-figs:4 last-digit:1"\n  hint="h"\n>}}\n`;
  const run = (scratch) => {
    const state = gateState(root, [...DISCLOSED_DEVIATIONS.filter((entry) => entry.page !== page), ...scratch]);
    judgeSectionPage(state, { localPath: page, book: 'chemistry' }, markdown, readFileSync(moduleFile('m68851'), 'utf8'));
    return state;
  };
  const bare = run([]);
  assert.equal(bare.differences.length, 0, 'no register row');
  assert.equal(bare.failures.length, 1);
  assert.match(bare.failures[0].detail, /prints every mass the key uses.*CORRECTION, never a row/);
  assert.ok(!bare.failures.some((failure) => /does not say so/.test(failure.detail)), 'no demand for the atomic-masses paragraph');
  const filed = { page, exercise: 'fs-idp47733552#check', kind: 'key', erratum: 4135, sourcePrint: '7.810', reason: 'test' };
  const cleared = run([filed]);
  assert.deepEqual(cleared.failures, []);
  assert.equal(cleared.differences.length, 0);
  assert.ok(cleared.used.has(filed));
});

test('a lepton\'s sign corrected in a self-check\'s equation is a word changed (21.3\'s printed 3(a))', () => {
  // The source prints the positron where the β particle belongs; `plain` drops a subscript's sign.
  const source = 'conversion of a neutron to a proton:^{1}_{0} n ⟶^{1}_{1} p +^{0}_{+1} e ';
  assert.deepEqual(swappedWords('conversion of a neutron to a proton: $\\ce{^{1}_{0}n -> ^{1}_{1}p + ^{0}_{-1}e}$', source), [['subplusonee', 'subminusonee']]);
  assert.deepEqual(swappedWords('conversion of a neutron to a proton: ¹₀n ⟶ ¹₁p + ⁰₋₁e', source), [['subplusonee', 'subminusonee']]);
  assert.deepEqual(swappedWords('conversion of a neutron to a proton: $\\ce{^{1}_{0}n -> ^{1}_{1}p + ^{0}_{+1}e}$', source), [], 'the source\'s own sign');
  assert.deepEqual(swappedWords('conversion of a neutron to a proton: ¹₀n ⟶ ¹₁p + ⁰₊₁e', source), []);
});

test('21.3\'s printed 25: a positron set as math, "$\\beta^{+}$", pairs the stem, the page\'s added constants and closing beside it', { skip }, () => {
  const stem = 'A $\\ce{^{8}_{5}B}$ atom (mass = 8.0246 amu) decays into a $\\ce{^{8}_{4}Be}$ atom (mass = 8.0053 amu) by loss of a $\\beta^{+}$ particle (mass = 0.00055 amu) or by electron capture. How much energy (in millions of electron volts) is produced by this reaction? (Use 1 amu = $1.6605 \\times 10^{-27}$ kg, $c$ = $2.998 \\times 10^{8}$ m/s, and 1 MeV = $1.602 \\times 10^{-13}$ J.) Enter the energy produced by the loss of a $\\beta^{+}$ particle, in MeV.';
  const verdict = (answer) => judgeKeyedUnit({ type: 'fillin', question: stem, answer, form: 'sig-figs:3 last-digit:1' }, m54);
  assert.equal(verdict('17.5')?.status, 'confirmed', 'paired with its unit, not left unmatched');
  assert.equal(verdict('17.0')?.status, 'key-differs', 'a correction, which needs its key entry');
});

test('21.3\'s printed 15: the operands of the fraction the answer works through are no print of the key to other figures', { skip }, () => {
  const stem = '²³⁹Pu is a nuclear waste byproduct with a half-life of 24,000 y. What fraction of the ²³⁹Pu present today will be present in 1000 y? Enter the fraction as a decimal.';
  const verdict = judgeKeyedUnit({ type: 'fillin', question: stem, answer: '0.9715', form: 'decimal sig-figs:4 last-digit:0' }, m54);
  assert.equal(verdict?.status, 'key-differs');
  assert.doesNotMatch(verdict.detail, /prints "1"/);
});

test('21.3\'s printed 39(b): a part that restates the earlier part\'s data is bound to the part whose question it asks', { skip }, () => {
  const stem = 'A sample of rock was found to contain 8.23 mg of rubidium-87 and 0.47 mg of strontium-87. The half-life of the decay of rubidium by $\\beta$ emission is $4.7 \\times 10^{10}$ y. If some $\\ce{^{87}_{38}Sr}$ was initially present in the rock, would the rock be younger, older, or the same age as the age calculated in the previous item? Explain your answer.';
  assert.equal(unitFor(stem, m54, { type: 'selfcheck', practice: true })?.id, 'fs-idp60953824(b)');
  assert.equal(unitFor(stem, m54, { type: 'multiplechoice', practice: true })?.id, 'fs-idp60953824(b)');
  // (a)'s own item, which asks no question, stays (a)'s.
  const own = 'A sample of rock was found to contain 8.23 mg of rubidium-87 and 0.47 mg of strontium-87. Calculate the age of the rock if the half-life of the decay of rubidium by $\\beta$ emission is $4.7 \\times 10^{10}$ y. Enter the age in billions of years.';
  assert.equal(unitFor(own, m54, { type: 'fillin', practice: true })?.id, 'fs-idp60953824(a)');
  // "part (a)" named by its position is no change.
  const source = 'The rock would be younger than the age calculated in part (a). If Sr was originally in the rock, the amount produced by radioactive decay would equal the present amount minus the initial amount.';
  assert.deepEqual(swappedWords(source.replace('part (a)', 'the previous item'), source), []);
  assert.equal(swappedWords(source.replace('part (a)', 'part (b)'), source).length, 1, 'another letter is a change');
});

test('21.4\'s printed 51: a numbered list\'s markers in a model answer are no words added', () => {
  const source = 'A nuclear reactor consists of the following: A nuclear fuel. A fissionable isotope must be present. A moderator. A moderator slows neutrons. A coolant. The coolant carries heat. A control system. Control rods absorb neutrons. A shield and containment system. It protects workers.';
  const numbered = 'A nuclear reactor consists of the following: 1. A nuclear fuel. A fissionable isotope must be present. 2. A moderator. A moderator slows neutrons. 3. A coolant. The coolant carries heat. 4. A control system. Control rods absorb neutrons. 5. A shield and containment system. It protects workers.';
  assert.deepEqual(swappedWords(numbered, source), []);
  assert.deepEqual(swappedWords(numbered.replace(/\d\. /g, '- '), source), [], 'bulleted');
  assert.equal(listMarkersDropped(numbered), source);
  // Numbers that do not count from 1 are words: "3. A coolant." alone is kept.
  assert.equal(listMarkersDropped('It boils at 100. A coolant is water.'), 'It boils at 100. A coolant is water.');
  assert.equal(listMarkersDropped('Step 2. Then 3. Then.'), 'Step 2. Then 3. Then.');
});

test('21.3\'s printed 35: a parenthesis sending the learner to a section\'s datum is no word of the stem, and the key is held', { skip }, () => {
  const stem = 'If 1.000 g of $\\ce{^{226}_{88}Ra}$ produces 0.0001 mL of the gas $\\ce{^{222}_{86}Rn}$ at STP (standard temperature and pressure) in 24 h, what is the half-life of ²²⁶Ra in years?';
  const pointer = ' (The standard molar volume of a gas at STP is given in [Section 9.2 Relating Pressure, Volume, Amount, and Temperature: The Ideal Gas Law](/physical-sciences/chemistry/09-gases/02-relating-pressure-volume-amount-and-temperature-the-ideal-gas-law/).)';
  const fillin = (answer) => ({ type: 'fillin', question: stem + pointer, answer, answerForm: 'sig-figs:1 last-digit:0' });
  assert.equal(status(fillin('2\\times10^{3}'), m54), 'confirmed');
  assert.equal(status(fillin('3\\times10^{3}'), m54), 'key-differs', 'a wrong key is refused');
  assert.equal(withoutAppendixParenthesis(stem + pointer), stem);
  assert.equal(withoutAppendixParenthesis(`${stem} (Standard entropies are in [Appendix G](/x/).)`), stem);
  // The source's own words around a link, and a parenthesis that is no pointer, are kept.
  const kept = `${stem} (Use the volume from [Section 9.2](/x/).)`;
  assert.equal(withoutAppendixParenthesis(kept), kept);
});

test('21.3\'s boron-8 energy exercise: the one parenthesis added after the source\'s last sentence is no word of the stem, and the key is held', { skip }, () => {
  const stem = 'A $\\ce{^{8}_{5}B}$ atom (mass = 8.0246 amu) decays into a $\\ce{^{8}_{4}Be}$ atom (mass = 8.0053 amu) by loss of a $\\beta^+$ particle (mass = 0.00055 amu) or by electron capture. How much energy (in millions of electron volts) is produced by this reaction?';
  const datum = ' (The masses given are those of the neutral atoms, electrons included. Use 1 amu = $1.6605 \\times 10^{-27}$ kg, $c$ = $2.998 \\times 10^{8}$ m/s, and 1 MeV = $1.602 \\times 10^{-13}$ J.)';
  const enter = ' Enter the energy produced by the loss of a $\\beta^+$ particle, in MeV.';
  const fillin = (answer) => ({ type: 'fillin', question: stem + datum + enter, answer, answerForm: '' });
  // The page's exact item: its corrected key is judged against the source's 17.5 MeV.
  assert.equal(status(fillin('17.0'), m54), 'key-differs');
  assert.equal(status(fillin('17.5'), m54), 'confirmed');
  assert.equal(withoutAddedParenthesis(stem + datum, 'How much energy is produced?'), stem);
  // Only a parenthesis that opens a sentence of its own and closes the text.
  assert.equal(withoutAddedParenthesis(`${stem} (in MeV)`.replace('reaction? (in MeV)', 'reaction (in MeV)'), ''), null);
  assert.equal(withoutAddedParenthesis(`${stem}${datum} Then explain.`, ''), null);
});

test('a parenthesis the source prints at the end of its stem still counts', () => {
  // A source stem that closes with its own parenthesis: the page's changed
  // parenthesis is read against it, never set aside.
  const unit = { id: 'x', group: 'x', keyed: true, partText: null, stem: 'What volume of oxygen is produced by the decomposition of the sample at room temperature and normal pressure? (Assume the gas behaves ideally and the sample decomposes completely to oxygen.)' };
  const changed = 'What volume of oxygen is produced by the decomposition of the sample at room temperature and normal pressure? (Treat the vapour pressure of the water collected over it, which the chapter tabulates at every common laboratory temperature, as part of the gas.)';
  assert.equal(withoutAddedParenthesis(changed, unit.stem), null);
  assert.equal(unitScore(unit, changed, { type: 'fillin' }).score, 0, 'the changed parenthesis counts against the overlap');
  // The same words where the source closes with no parenthesis are set aside.
  const plainUnit = { ...unit, stem: unit.stem.replace(/ \(.*\)$/, '') };
  assert.ok(unitScore(plainUnit, changed, { type: 'fillin' }).score >= 0.5);
});
