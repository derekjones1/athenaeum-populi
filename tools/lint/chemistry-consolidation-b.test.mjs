// The lint the 18–21 block's consolidation of "Shape rows" built: a
// nuclear-equation stem adds no typing sentence (the field's guide has it).
import test from 'node:test';
import assert from 'node:assert/strict';
import { CONSOLIDATION_B_LINTS, CONSOLIDATION_B_LINTS_ON, nuclearStemTypingSentence } from './chemistry-consolidation-b.mjs';

const item = (question, answerForm = 'nuclear') => ({ kind: 'textin', index: 7, params: { question, answer: '²³⁸₉₂U ⟶ ²³⁴₉₀Th + ⁴₂He', answerForm } });

test('a nuclear stem with a typing sentence is a hit', () => {
  const hits = nuclearStemTypingSentence('', [item('Write the equation for the α decay of ²³⁸₉₂U. Enter the equation. Type each mass number after ^.')]);
  assert.equal(hits.length, 1);
  assert.equal(hits[0].index, 7);
  assert.match(hits[0].message, /adds none/);
  assert.equal(nuclearStemTypingSentence('', [item('Type the equation for the α decay of ²³⁸₉₂U.')]).length, 1, 'a typing sentence first');
});

test('a nuclear stem that closes "Enter the equation." is not, nor another form', () => {
  assert.deepEqual(nuclearStemTypingSentence('', [item('Write the equation for the α decay of ²³⁸₉₂U. Enter the equation.')]), []);
  assert.deepEqual(nuclearStemTypingSentence('', [item('Which type of decay is this? Enter the equation.')]), [], '"type" inside a sentence');
  assert.deepEqual(nuclearStemTypingSentence('', [item('Give the nuclide. Type the mass number before the symbol, as in 14C.', 'formula')]), [], 'a formula item keeps its typing sentence');
});

test('the lint is named and on', () => {
  assert.equal(CONSOLIDATION_B_LINTS['nuclear-stem-typing-sentence'], nuclearStemTypingSentence);
  assert.ok(CONSOLIDATION_B_LINTS_ON.includes('nuclear-stem-typing-sentence'));
});
