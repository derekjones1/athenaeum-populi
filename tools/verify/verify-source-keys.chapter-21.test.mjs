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
import { judgeKeyedUnit, linkedModule } from './verify-source-keys.mjs';
import { keyedUnits } from '../lib/keyed-units.mjs';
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
