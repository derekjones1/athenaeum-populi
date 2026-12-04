// Chemistry 2e Section 17.5 (m68825), printed 33 (a): an answer that labels
// two half-reactions "anode:" and "cathode:", prints each one's standard
// potential after it ("… + 2e^{−} E anode ° = 0.34 V"), and writes the
// cathode's as a multiple of its half-reaction ("2 × ( Ag^{+} ( a q ) + e^{−}
// ⟶ Ag ( s ) )"). Each half-reaction is read without its potential, the
// multiple as the half-reaction itself (the key is in lowest terms), and each
// equation item is held to the electrode its closing names — also where a
// half-reaction item closes "Type an electron as e-." after it (the 17.5–17.7
// gate run, December 4, 2026).
// Skipped where the bundle is not checked out (CI fetches it).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { answerEquations, judgeKeyedUnit } from './verify-source-keys.mjs';
import { keyedUnits, listMembers } from '../lib/keyed-units.mjs';
import { loadElements } from '../lib/elements.mjs';
import { checkCoveragePage } from './verify-source-coverage.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const moduleFile = path.join(root, 'sources/openstax/osbooks-chemistry-bundle/modules/m68825/index.cnxml');
const skip = !existsSync(moduleFile);
const units = skip ? [] : keyedUnits(readFileSync(moduleFile, 'utf8'));
const elements = skip ? null : loadElements(root);
const read = (item) => judgeKeyedUnit(item, units, { elements });
const STEM = 'Consider a battery with the overall reaction: Cu(*s*) + 2Ag⁺(*aq*) ⟶ 2Ag(*s*) + Cu²⁺(*aq*). What is the reaction at the anode and cathode?';
const textin = (electrode, answer) => ({ type: 'textin', form: 'equation', answer, question: `${STEM} Enter the half-reaction at the ${electrode}. Type an electron as e-.` });

test('labelled half-reactions with their potentials after them, one written as a multiple, are read one by one', () => {
  const read = answerEquations('anode: Cu ( s ) ⟶ Cu^{2+} ( a q ) + 2e^{−} E anode ° = 0.34 V cathode: 2 × ( Ag^{+} ( a q ) + e^{−} ⟶ Ag ( s ) ) E cathode ° = 0.7996 V ');
  assert.deepEqual(read.map((entry) => entry.label), ['anode', 'cathode']);
  assert.equal(read.length, 2);
  // A product of a number and a parenthesis is no equation's coefficient elsewhere.
  assert.deepEqual(answerEquations('2 × ( 3 + 4 )'), []);
});

test('printed 33 (a): each half-reaction item is held to its own electrode, the swap refused', { skip }, () => {
  assert.equal(read(textin('anode', 'Cu(s) ⟶ Cu²⁺(aq) + 2e⁻')).status, 'confirmed');
  assert.equal(read(textin('cathode', 'Ag⁺(aq) + e⁻ ⟶ Ag(s)')).status, 'confirmed');
  assert.notEqual(read(textin('anode', 'Ag⁺(aq) + e⁻ ⟶ Ag(s)')).status, 'confirmed');
  assert.notEqual(read(textin('cathode', 'Cu(s) ⟶ Cu²⁺(aq) + 2e⁻')).status, 'confirmed');
  // The cathode keyed as the multiple the source prints is no lowest-terms key, and is refused.
  assert.notEqual(read(textin('cathode', '2Ag⁺(aq) + 2e⁻ ⟶ 2Ag(s)')).status, 'confirmed');
});

// Chemistry 2e Section 17.6 (m68826), printed 38: "Consider the following
// metals: Ag, Au, Mg, Ni, and Zn. Which of these metals could be used as a
// sacrificial anode …?", answered "Mg and Zn". The list ends at its own
// sentence's period, before the question, and the page asks it member by
// member, yes or no (the `list-members` row), each item the lead-in restated
// for one: "Consider the following metal: Ag. Could this metal be used …?"
// — yes for the members the answer lists, no for the rest.
const corrosionFile = path.join(root, 'sources/openstax/osbooks-chemistry-bundle/modules/m68826/index.cnxml');
const corrosionSkip = !existsSync(corrosionFile);
const corrosion = corrosionSkip ? [] : keyedUnits(readFileSync(corrosionFile, 'utf8'));
const LIST_STEM = 'Consider the following metals: Ag, Au, Mg, Ni, and Zn. Which of these metals could be used as a sacrificial anode in the cathodic protection of an underground steel storage tank? Steel is an alloy composed mostly of iron, so use −0.447 V as the standard reduction potential for steel.';

test('a list that ends its own sentence before the question is the stem\'s list', () => {
  assert.deepEqual(listMembers(LIST_STEM), ['Ag', 'Au', 'Mg', 'Ni', 'Zn']);
});

test('printed 38: each metal asked yes or no is held to the answer\'s list', { skip: corrosionSkip }, () => {
  const ask = (metal, answer) => judgeKeyedUnit({ type: 'multiplechoice', options: ['yes', 'no'], answer, question: `Consider the following metal: ${metal}. Could this metal be used as a sacrificial anode in the cathodic protection of an underground steel storage tank? Steel is an alloy composed mostly of iron, so use −0.447 V as the standard reduction potential for steel. (Standard reduction potentials are in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/).)` }, corrosion, { elements });
  for (const [metal, wanted] of [['Ag', 'no'], ['Au', 'no'], ['Mg', 'yes'], ['Ni', 'no'], ['Zn', 'yes']]) {
    assert.equal(ask(metal, wanted).status, 'confirmed', `${metal} ${wanted}`);
    assert.equal(ask(metal, wanted === 'yes' ? 'no' : 'yes').status, 'key-differs', `${metal} flipped`);
  }
});

// …and the coverage gate renders the exercise only when every member of the
// list has its yes-or-no item: four of the five metals leave it missing.
test('printed 38: the coverage gate wants an item for every metal of the list', { skip: corrosionSkip }, () => {
  const item = (metal, answer) => `{{< multiplechoice\n  question="Consider the following metal: ${metal}. Could this metal be used as a sacrificial anode in the cathodic protection of an underground steel storage tank? Steel is an alloy composed mostly of iron, so use −0.447 V as the standard reduction potential for steel. (Standard reduction potentials are in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/).)"\n  answer="${answer}"\n  hint="Compare the metal’s standard reduction potential with the steel’s."\n>}}\nyes\nno\n{{< /multiplechoice >}}\n`;
  const all = [['Ag', 'no'], ['Au', 'no'], ['Mg', 'yes'], ['Ni', 'no'], ['Zn', 'yes']];
  const section = { localPath: 'content/physical-sciences/chemistry/17-electrochemistry/06-corrosion.md', bundle: 'chemistry-bundle', book: 'chemistry', moduleId: 'm68826', sourceSection: '17.6' };
  const status = (rows) => checkCoveragePage(section, `## Practice\n\n${rows.map(([metal, answer]) => item(metal, answer)).join('\n')}`, readFileSync(corrosionFile, 'utf8'))
    .results.find((row) => row.id === 'fs-idm150150768');
  assert.equal(status(all).status, 'rendered');
  const short = status(all.filter(([metal]) => metal !== 'Zn'));
  assert.equal(short.status, 'missing');
  assert.match(short.detail, /Zn/);
});

// Chemistry 2e Section 17.7 (m68827): answers of several amounts, each
// fill-in held to the one its closing names — the mass under "mass Ca =
// 69.1 g mass Cl 2 = 122 g" by its formula (printed 46, the
// `amounts-per-part` row), the mass beside the moles in "0.0777 mol Al =
// 2.10 g Al" (the first Check Your Learning: the moles are not asked), and
// the mass and the time in one sentence, "11.8 kg Zn requires 379 hours"
// (the second). Each swap was confirmed before.
const electrolysisFile = path.join(root, 'sources/openstax/osbooks-chemistry-bundle/modules/m68827/index.cnxml');
const electrolysisSkip = !existsSync(electrolysisFile);
const electrolysis = electrolysisSkip ? [] : keyedUnits(readFileSync(electrolysisFile, 'utf8'));
const fill = (question, answer, form = 'sig-figs:3 last-digit:1') => judgeKeyedUnit({ type: 'fillin', question, answer, form }, electrolysis, { elements });

test('printed 46: each product\'s mass is held to its own formula', { skip: electrolysisSkip }, () => {
  const ask = (formula) => `What mass of each product is produced in the electrolytic cell for the electrolysis of the following molten salt if a total charge of $3.33 \\times 10^{5}$ C passes through the cell? CaCl₂. Enter the mass of ${formula} in grams.`;
  assert.equal(fill(ask('Cl₂'), '122').status, 'confirmed');
  assert.notEqual(fill(ask('Cl₂'), '69.1').status, 'confirmed');
  assert.notEqual(fill(ask('Ca'), '122').status, 'confirmed');
  assert.equal(fill(ask('Ca'), '69.1').status, 'confirmed');
});

// The parent's trial form (December 4, 2026): a closing that names the
// electrode, not the product — the product's formula would hand over what the
// molten salt gives (printed 45, omitted). Before this, the swap passed.
test('printed 46: a closing that names the electrode is held to the product the salt gives there', { skip: electrolysisSkip }, () => {
  const ask = (salt, electrode) => `What mass of each product is produced in the electrolytic cell for the electrolysis of the following molten salt if a total charge of $3.33 \\times 10^{5}$ C passes through the cell? ${salt}. Enter the mass, in grams, of the product formed at the ${electrode}.`;
  assert.equal(fill(ask('AlCl₃', 'cathode'), '31.0').status, 'confirmed');
  assert.equal(fill(ask('AlCl₃', 'anode'), '122').status, 'confirmed');
  assert.notEqual(fill(ask('AlCl₃', 'cathode'), '122').status, 'confirmed', 'the anode\'s mass under the cathode');
  assert.notEqual(fill(ask('AlCl₃', 'anode'), '31.0').status, 'confirmed', 'the cathode\'s mass under the anode');
  assert.notEqual(fill(ask('CrBr₃', 'cathode'), '276').status, 'confirmed');
  assert.equal(fill(ask('CrBr₃', 'anode'), '276').status, 'confirmed');
  assert.equal(fill(ask('LiH', 'anode'), '3.48').status, 'confirmed', 'hydride: H₂ at the anode');
  assert.notEqual(fill(ask('LiH', 'anode'), '23.9').status, 'confirmed');
});

test('Check Your Learning 1: the mass is held to the grams, never the moles beside them', { skip: electrolysisSkip }, () => {
  const ask = 'Aluminum metal can be made from aluminum(III) ions by electrolysis. What is the half-reaction at the cathode? What mass of aluminum metal would be recovered if a current of 25.0 A passed through the solution for 15.0 minutes? Enter the mass of aluminum in grams.';
  assert.equal(fill(ask, '2.10').status, 'confirmed');
  assert.notEqual(fill(ask, '0.0777').status, 'confirmed');
});

test('Check Your Learning 2: the mass and the time of one sentence, each held to its own', { skip: electrolysisSkip }, () => {
  const stem = 'What mass of zinc is required to galvanize the top of a 3.00 m × 5.50 m sheet of iron to a thickness of 0.100 mm of zinc? If the zinc comes from a solution of Zn(NO₃)₂ and the current is 25.5 A, how long will it take to galvanize the top of the iron? The density of zinc is 7.140 g/cm³.';
  assert.equal(fill(`${stem} Enter the mass of zinc in kilograms.`, '11.8', 'sig-figs:3 last-digit:0').status, 'confirmed');
  assert.equal(fill(`${stem} Enter the time in hours.`, '379').status, 'confirmed');
  assert.notEqual(fill(`${stem} Enter the mass of zinc in kilograms.`, '379', 'sig-figs:3 last-digit:0').status, 'confirmed');
  assert.notEqual(fill(`${stem} Enter the time in hours.`, '11.8').status, 'confirmed');
});
