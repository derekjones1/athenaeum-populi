/** The outside review of Chemistry (December 24, 2026): the measured quantities. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { NEAR_MISS_TABLE_SENTENCE, checkAnswer, describeFormFeedback, describeIncorrectFeedback } from './check-answer.mjs';

test('#289: a control space before a one-letter unit is a space', () => {
  const form = 'sig-figs:3 last-digit:0';
  for (const typed of ['0.399\\ m', '0.399\\,m', '0.399 m', '0.399\\ \\text{m}', '0.399\\ mol/kg']) assert.equal(checkAnswer(typed, '0.399', { form }), 'unit', typed);
  assert.equal(checkAnswer('14.6\\ M', '14.6', { form }), 'unit');
  assert.equal(checkAnswer('0.398\\ m', '0.399', { form }), 'incorrect');
  assert.equal(checkAnswer('2\\ x', '2x'), 'correct');
});

test('#46: a molar mass from a four-figure table is told to use every digit', () => {
  const form = 'sig-figs:5 last-digit:1';
  for (const [typed, key] of [['56.104', '56.108'], ['54.088', '54.092'], ['256.56', '256.48'], ['72.146', '72.151'], ['378.13', '378.08'], ['60.062', '60.056']]) {
    assert.equal(checkAnswer(typed, key, { form }), 'incorrect', typed);
    assert.ok(describeIncorrectFeedback(typed, form, key).endsWith(NEAR_MISS_TABLE_SENTENCE), typed);
  }
  assert.equal(describeIncorrectFeedback('56.120', form, '56.108'), '');
});

test('#207, #83, #355, #430: a value halfway between two roundings is not told to round', () => {
  const three = 'sig-figs:3 last-digit:0';
  const two = 'sig-figs:2 last-digit:0';
  for (const [typed, key, form] of [['85.65', '85.6', three], ['1.805', '1.80', three], ['3.45\\times10^{-3}', '3.4\\times10^{-3}', two]]) {
    assert.equal(checkAnswer(typed, key, { form }), 'form', typed);
    assert.match(describeFormFeedback(typed, form, key), /exactly halfway between two roundings/, typed);
  }
  assert.equal(checkAnswer('175', '170', { form: two }), 'incorrect');
  assert.equal(describeIncorrectFeedback('175', two, '170'), 'That value lies exactly halfway between two roundings. Carry one more digit, then round to 2 significant figures.');
  assert.match(describeFormFeedback('174.9', two, '170'), /^That value is right — now round it to 2/);
  assert.match(describeFormFeedback('85.65', 'sig-figs:3 last-digit:1', '85.6'), /^That value is right — now round it to 3/);
  assert.match(describeFormFeedback('4.745', 'decimal-places:2 last-digit:0', '4.74'), /exactly halfway/);
});
