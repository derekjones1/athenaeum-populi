// Chemistry 2e Section 16.2 (m68817), read by the keys gate against the
// pinned CNXML: the gate findings G1–G4 of chapter 16's run (December 2,
// 2026). Each item is built as the page carries it — the stem, the closing
// sentence, the ruled form — and its right key is confirmed and a wrong one
// refused.
// Skipped where the bundle is not checked out (CI fetches it).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { answerEquations, judgeKeyedUnit, lowestWholeOf, sameSpeciesStates, scaledEquation } from './verify-source-keys.mjs';
import { keyedUnits } from '../lib/keyed-units.mjs';
import { shapeOf } from '../source/chemistry-shapes.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const moduleFile = (id) => path.join(root, 'sources/openstax/osbooks-chemistry-bundle/modules', id, 'index.cnxml');
const skip = !existsSync(moduleFile('m68817'));
const units = skip ? [] : keyedUnits(readFileSync(moduleFile('m68817'), 'utf8'));
const read = (item) => {
  const verdict = judgeKeyedUnit(item, units);
  return verdict ? [verdict.exercise.id, verdict.status] : null;
};
const held = (item, wrongs, id) => {
  assert.deepEqual(read(item), [id, 'confirmed'], `${String(item.question).slice(-60)} keyed ${item.answer}`);
  for (const wrong of wrongs) assert.deepEqual(read({ ...item, ...(typeof wrong === 'string' ? { answer: wrong } : wrong) }), [id, 'key-differs'], `keyed ${JSON.stringify(wrong)}`);
};
const MICROSTATES = 'the figure of the sixteen microstates of four particles in two boxes above';

test('16.2 printed 7 (G1): a chain "… = k ln … = 0" holds the key to its result, not to k', { skip }, () => {
  const question = `In ${MICROSTATES}, all of the possible distributions and microstates are shown for four different particles shared between two boxes. Determine the entropy change, $\\Delta S$, for the system when it is converted from distribution (b) to distribution (d). Enter the entropy change in J/K.`;
  held({ type: 'fillin', question, answer: '0', form: 'whole-number' }, ['1.38\\times10^{-23}', '4'], 'fs-idm145774432');
});

test('16.2 printed 11 (G1): a chain closing on a value in the unit holds the key to that value, not to k', { skip }, () => {
  const question = 'Consider the system shown in the figure of heat flow from a hot object to a cold object above. What is the change in entropy for the process where the energy is initially associated with particles A and B, and the energy is distributed between two particles in different boxes (one in A-B, the other in C-D)? Enter the entropy change in J/K.';
  held({ type: 'fillin', question, answer: '1.91\\times10^{-23}', form: 'sig-figs:3 last-digit:1' }, ['1.38\\times10^{-23}'], 'fs-idm18362192');
});

test('16.2 printed 9 (G2): a decimal-or-fraction key equal exactly to the fraction the answer prints', { skip }, () => {
  const question = `Consider a system similar to the one in ${MICROSTATES}, except that it contains six particles instead of four. What is the probability of having all the particles in only one of the two boxes in the case? Enter the probability for the six-particle system as a fraction or a decimal.`;
  // 0.125 is the stem's own 1/8, which the answer prints again; 0.0312 is 1/32 rounded, no exact equal.
  held({ type: 'fillin', question, answer: '0.03125', form: 'decimal-or-fraction' }, ['0.125', '0.0625', '0.0312'], 'fs-idm72753056');
});

test('16.2 printed 15(a), (b) (G3): formula options differing by a subscript or a state — the one the answer opens with', { skip }, () => {
  const choice = (pair, answer) => ({ type: 'multiplechoice', question: `Indicate which substance in the following pair has the higher entropy value: ${pair.join(' or ')}. Which has the higher entropy?`, options: pair, answer });
  held(choice(['C₂H₅OH(l)', 'C₃H₇OH(l)'], 'C₃H₇OH(l)'), ['C₂H₅OH(l)'], 'fs-idm136809856(a)');
  held(choice(['C₂H₅OH(l)', 'C₂H₅OH(g)'], 'C₂H₅OH(g)'), ['C₂H₅OH(l)'], 'fs-idm136809856(b)');
  held(choice(['C₂H₅OH(*l*)', 'C₂H₅OH(*g*)'], 'C₂H₅OH(*g*)'), ['C₂H₅OH(*l*)'], 'fs-idm136809856(b)');
  held(choice(['2H(g)', 'H(g)'], '2H(g)'), ['H(g)'], 'fs-idm136809856(c)');
  // An answer that opens with a formula as the subject of a sentence names no choice by it (10.1's Example 3).
  const question = 'Predict which will have the higher boiling point: N₂ or CO. Explain your reasoning.';
  const unit = { id: 'ex3', group: 'ex3', keyed: true, stem: question, answer: 'CO and N _2 are both diatomic molecules with masses of about 28 amu, so they experience similar London dispersion forces. Because CO is a polar molecule, it experiences dipole-dipole attractions.' };
  for (const answer of ['CO', 'N₂']) assert.notEqual(judgeKeyedUnit({ type: 'multiplechoice', question, options: ['N₂', 'CO'], answer }, [unit])?.status, 'confirmed', answer);
});

test('16.2 printed 19 (G4): an equation followed by a sentence is read', () => {
  const equation = 'C 6 H 6 ( l ) + 7.5 O 2 ( g ) ⟶ 3H 2 O( g ) + 6CO 2 ( g )';
  assert.deepEqual(answerEquations(`${equation} There are 7.5 moles of gas initially, and 3 + 6 = 9 moles of gas in the end.`).map((entry) => entry.canon), ['1C6H6 + 7.5O2 -> 3H2O + 6CO2']);
  assert.equal(shapeOf(`${equation} There are 7.5 moles of gas initially, and 3 + 6 = 9 moles of gas in the end. Therefore, it is likely that the entropy increases as a result of this reaction, and Δ S is positive.`, 'Write the balanced chemical equation for the combustion of benzene, C 6 H 6 ( l ), to give carbon dioxide and water vapor.').flag, undefined);
  assert.equal(scaledEquation('15O2 + 2C6H6 -> 12CO2 + 6H2O', '1C6H6 + 7.5O2 -> 3H2O + 6CO2'), true);
  assert.equal(scaledEquation('1C6H6 + 7.5O2 -> 3H2O + 6CO2', '1C6H6 + 7.5O2 -> 3H2O + 6CO2'), false, 'the same scale is no other scale');
  assert.equal(scaledEquation('2C6H6 + 14O2 -> 12CO2 + 6H2O', '1C6H6 + 7.5O2 -> 3H2O + 6CO2'), false);
  assert.equal(sameSpeciesStates('2C₆H₆(l) + 15O₂(g) ⟶ 6H₂O(g) + 12CO₂(g)', 'C₆H₆(l) + 15⁄2O₂(g) ⟶ 3H₂O(g) + 6CO₂(g)'), true);
  assert.equal(sameSpeciesStates('2C₆H₆(l) + 15O₂(g) ⟶ 6H₂O(l) + 12CO₂(g)', 'C₆H₆(l) + 15⁄2O₂(g) ⟶ 3H₂O(g) + 6CO₂(g)'), false);
});

test('16.2 printed 19 (G4): a key in lowest whole numbers is the source\'s decimal-coefficient equation, and only that scale', { skip }, () => {
  const question = 'Write the balanced chemical equation for the combustion of benzene, C₆H₆(*l*), to give carbon dioxide and water vapor. Enter the balanced equation.';
  const item = { type: 'textin', question, form: 'equation', answer: '2C₆H₆(l) + 15O₂(g) ⟶ 6H₂O(g) + 12CO₂(g)' };
  held(item, [
    '4C₆H₆(l) + 30O₂(g) ⟶ 12H₂O(g) + 24CO₂(g)', // a multiple, not the lowest whole numbers
    '2C₆H₆(l) + 15O₂(g) ⟶ 6H₂O(l) + 12CO₂(g)', // a state the source does not print
    'C₆H₆(l) + 9O₂(g) ⟶ 6H₂O(g) + 6CO(g)', // not that reaction
    '2C₆H₆(l) + 14O₂(g) ⟶ 6H₂O(g) + 12CO₂(g)', // not balanced as the source's
  ], 'fs-idp19392560');
  assert.deepEqual(read({ ...item, answer: 'C₆H₆(l) + 15⁄2O₂(g) ⟶ 3H₂O(g) + 6CO₂(g)' }), ['fs-idp19392560', 'confirmed'], 'the source\'s own scale, as the key');
  assert.equal(lowestWholeOf('15O2 + 2C6H6 -> 12CO2 + 6H2O', '1C6H6 + 7.5O2 -> 3H2O + 6CO2'), true);
  assert.equal(lowestWholeOf('30O2 + 4C6H6 -> 24CO2 + 12H2O', '1C6H6 + 7.5O2 -> 3H2O + 6CO2'), false);
  // A source in whole numbers with a common factor is read at its lowest
  // whole numbers too (18.2's printed 3, the parent's ruling of December 9,
  // 2026: the key is in lowest terms, as the lint asks); one already in
  // lowest whole numbers holds its own scale.
  assert.equal(lowestWholeOf('2H2 + 1O2 -> 2H2O', '4H2 + 2O2 -> 4H2O'), true, 'a whole multiple is read at its lowest terms');
  assert.equal(lowestWholeOf('4H2 + 2O2 -> 4H2O', '2H2 + 1O2 -> 2H2O'), false, 'a source in lowest whole numbers holds its own scale');
});
