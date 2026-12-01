// `decimal-places:<n> last-digit:<k>`: a logarithm's answer (a pH, a pOH, a
// pK) graded by the comparison `sig-figs:<n>` makes, counted from the
// decimal point (Chemistry 2e 14.2, November 30, 2026). Every row of the
// specification and each rule carried over from `sig-figs`.
import test from 'node:test';
import assert from 'node:assert/strict';
import { checkAnswer, describeAnswerForm, describeFormFeedback, describeIncorrectFeedback, measuredKeyProblem, NEAR_MISS_FEEDBACK, NEAR_MISS_TABLE_SENTENCE, parseAnswerForm, stemValueProblem, THOUSAND_FEEDBACK, WRONG_SIGN_FEEDBACK } from './check-answer.mjs';
import { placesShown, readNumeral, roundToPlace } from './significant-figures.mjs';

const DP2 = 'decimal-places:2 last-digit:0';
const grade = (typed, key = '4.74', form = DP2) => checkAnswer(typed, key, { form });
const formSentence = (typed, key = '4.74', form = DP2) => describeFormFeedback(typed, form, key);
const missSentence = (typed, key = '4.74', form = DP2) => describeIncorrectFeedback(typed, form, key);

test('the token is read: one to six places, beside last-digit', () => {
  for (const [token, valid] of [['decimal-places:1', true], ['decimal-places:6', true], ['decimal-places:0', false], ['decimal-places:7', false], ['decimal-places:', false]]) {
    assert.equal(parseAnswerForm(token).valid, valid, token);
  }
  assert.equal(describeAnswerForm(DP2), 'That value is right — now write it to 2 decimal places.');
  assert.equal(describeAnswerForm('decimal-places:1 last-digit:0'), 'That value is right — now write it to 1 decimal place.', 'one decimal place');
});

test('the places a numeral is written to, and rounding at a place', () => {
  assert.equal(placesShown(readNumeral('4.74')), 2);
  assert.equal(placesShown(readNumeral('4.74e0')), 2);
  assert.equal(placesShown(readNumeral('5')), 0);
  assert.equal(placesShown(readNumeral('5\\times10^{1}')), -1);
  const rounded = roundToPlace(readNumeral('4.745'), -2);
  assert.equal(`${rounded.mantissa}e${rounded.exponent}`, '475e-2', 'half up');
  const even = roundToPlace(readNumeral('4.745'), -2, { halfEven: true });
  assert.equal(`${even.mantissa}e${even.exponent}`, '474e-2', 'half to even');
});

test('the specification table, against 4.74 under decimal-places:2 last-digit:0', () => {
  assert.equal(grade('4.74'), 'correct');
  for (const typed of ['4.73', '4.75']) assert.equal(grade(typed, '4.74', 'decimal-places:2 last-digit:1'), 'correct', `${typed} under last-digit:1`);
  for (const typed of ['4.73', '4.75']) assert.equal(grade(typed), 'incorrect', `${typed} under last-digit:0`);
  assert.equal(grade('4.7447'), 'form');
  assert.equal(formSentence('4.7447'), 'That value is right — now round it to 2 decimal places.');
  assert.equal(grade('4.7'), 'form');
  assert.equal(formSentence('4.7'), 'That agrees with the answer as far as it goes — now give it to 2 decimal places.');
  assert.equal(grade('5'), 'incorrect', 'two places short, from no place shown');
  assert.equal(missSentence('5'), '');
  assert.equal(grade('4.76'), 'incorrect');
  assert.equal(missSentence('4.76'), NEAR_MISS_FEEDBACK, 'the near-miss sentence, the first sentence only under last-digit:0');
  assert.equal(missSentence('4.77', '4.74', 'decimal-places:2 last-digit:1'), NEAR_MISS_FEEDBACK + NEAR_MISS_TABLE_SENTENCE, 'its second sentence under last-digit:1');
  for (const typed of ['4.74M', '4.74\\text{ M}', '4.74\\ \\text{pH}']) assert.equal(grade(typed), 'unit', typed);
  assert.equal(grade('-4.74'), 'incorrect');
  assert.equal(missSentence('-4.74'), WRONG_SIGN_FEEDBACK);
  assert.equal(grade('0.40', '-0.40'), 'incorrect');
  assert.equal(missSentence('0.40', '-0.40'), WRONG_SIGN_FEEDBACK, 'a negative pOH: the sign sentence');
  assert.equal(grade('-0.40', '-0.40'), 'correct');
  for (const typed of ['4.74e0', '4.74\\times10^{0}', '4.74x10^0']) assert.equal(grade(typed), 'correct', `${typed}: the value and its places are plain`);
  assert.equal(grade('10.41', '10.413', 'decimal-places:3 last-digit:0'), 'form');
  assert.equal(formSentence('10.41', '10.413', 'decimal-places:3 last-digit:0'), 'That agrees with the answer as far as it goes — now give it to 3 decimal places.');
  assert.equal(grade('1.0', '1.00'), 'form', '1.0 against 1.00, as 8.0 against 8.00');
  for (const typed of ['8', '8.0']) assert.equal(grade(typed, '8.00'), 'form', `${typed} against 8.00`);
});

test('the rules of the 0.67 bullets, counted in decimal places', () => {
  // A tie: the key's dropped digit is exactly a 5, either neighbour.
  for (const typed of ['4.7', '4.8']) assert.equal(grade(typed, '4.75'), 'form', `${typed} against 4.75`);
  assert.equal(grade('4.6', '4.75'), 'incorrect');
  // One place short at any count, a whole number included.
  assert.equal(grade('5', '4.7', 'decimal-places:1 last-digit:0'), 'form', 'no place shown, one short');
  assert.equal(grade('10', '9.7', 'decimal-places:1 last-digit:0'), 'form', 'a rounding across a power of ten is still a rounding to the place');
  // Two or more short only from two places shown.
  assert.equal(grade('4.7', '4.743', 'decimal-places:3 last-digit:0'), 'incorrect', 'one place shown, two short');
  assert.equal(grade('10.4', '10.413', 'decimal-places:3 last-digit:0'), 'incorrect');
  assert.equal(grade('4.74', '4.7432', 'decimal-places:4 last-digit:0'), 'form', 'two places shown, two short');
  assert.equal(grade('4.75', '4.7432', 'decimal-places:4 last-digit:0'), 'incorrect', 'not the key rounded');
  // The key's own number with its zeros dropped, however many.
  assert.equal(grade('6', '6.000', 'decimal-places:3 last-digit:0'), 'form');
  // Never a wider allowance for fewer places.
  assert.equal(grade('4.8'), 'incorrect');
});

test('the near-miss zone: one unit at one place, two from two', () => {
  assert.equal(missSentence('2.5', '2.4', 'decimal-places:1 last-digit:0'), NEAR_MISS_FEEDBACK);
  assert.equal(missSentence('2.6', '2.4', 'decimal-places:1 last-digit:0'), '');
  assert.equal(missSentence('4.72'), NEAR_MISS_FEEDBACK);
  assert.equal(missSentence('4.71'), '');
  assert.equal(missSentence('3.589', '3.587', 'decimal-places:3 last-digit:0'), NEAR_MISS_FEEDBACK);
  assert.equal(missSentence('4.7647'), NEAR_MISS_FEEDBACK, 'a readout that rounds to a near miss');
});

test('the thousand sentence is never said of a logarithm', () => {
  for (const [typed, key] of [['4740', '4.74'], ['0.00474', '4.74'], ['-4740', '4.74']]) {
    assert.equal(grade(typed, key), 'incorrect', typed);
    assert.notEqual(missSentence(typed, key), THOUSAND_FEEDBACK, typed);
  }
  // …while sig-figs still says it.
  assert.equal(describeIncorrectFeedback('4740', 'sig-figs:3 last-digit:0', '4.74'), THOUSAND_FEEDBACK);
});

test('an unfinished calculation, a label, and a zero key', () => {
  for (const typed of ['14-9.26', '-\\log(1.8\\times10^{-5})']) {
    assert.equal(grade(typed), 'form', typed);
    assert.equal(formSentence(typed), 'That value is right — now finish the calculation and enter just the result, to 2 decimal places.');
  }
  assert.equal(grade('14-9.20'), 'incorrect', 'a wrong calculation');
  for (const typed of ['pH=4.74', '\\mathrm{pH}=4.74', 'pK_a=4.74', 'pOH=4.74']) assert.equal(grade(typed), 'correct', typed);
  assert.equal(grade('pH=4.7447'), 'form');
  assert.equal(grade('0.00', '0.00'), 'correct', 'pH 0.00 of a 1 M strong acid');
  assert.equal(grade('0', '0.00'), 'form');
  assert.equal(grade('0.01', '0.00'), 'incorrect');
});

test('a number of the stem is not told it is right', () => {
  const question = 'A meter reads a pH of 4.7447 for the solution. Round the reading as the meter\'s resolution allows. Enter the pH.';
  assert.equal(checkAnswer('4.7447', '4.74', { form: DP2, question }), 'incorrect', 'the stem echo');
  assert.equal(checkAnswer('4.7447', '4.74', { form: DP2 }), 'form');
  assert.equal(checkAnswer('4.7447', '4.74', { form: `${DP2} stem-value`, question }), 'form', 'unless the stem prints the value to be rounded');
  assert.equal(stemValueProblem(question, '4.74', `${DP2} stem-value`), null);
});

test('the lint: a pair, one count, a key written to its places', () => {
  assert.equal(measuredKeyProblem('4.74', DP2), null);
  assert.equal(measuredKeyProblem('-0.40', DP2), null);
  assert.equal(measuredKeyProblem('0.00', DP2), null);
  assert.equal(measuredKeyProblem('10.413', 'decimal-places:3 last-digit:0'), null);
  assert.match(measuredKeyProblem('4.74', 'decimal-places:2'), /declares exactly one `decimal-places:<n>` and one `last-digit:<k>`/);
  assert.match(measuredKeyProblem('4.74', 'last-digit:0 decimal-places:2 decimal-places:3'), /exactly one/);
  assert.match(measuredKeyProblem('4.74', 'decimal-places:2 last-digit:0 sig-figs:3'), /never both/);
  assert.match(measuredKeyProblem('4.7', 'decimal-places:1 last-digit:1'), /`decimal-places:1` has no last place to spare/);
  assert.equal(measuredKeyProblem('4.7', 'decimal-places:1 last-digit:0'), null);
  for (const key of ['4.7', '4.740', '4.74\\times10^{0}', '474', '3.587, 10.413']) {
    assert.match(measuredKeyProblem(key, DP2), /written with exactly 2 digits after the point/, key);
  }
  assert.match(measuredKeyProblem('4.74', 'decimal-places:2 last-digit:0 scientific-notation'), /without `percent` and `scientific-notation`/);
  assert.match(measuredKeyProblem('4.74', DP2, { mode: 'unordered' }), /unordered/);
  assert.equal(measuredKeyProblem('4.74', 'decimal-places:2 last-digit:0 decimal'), null, '`decimal` may stand beside it');
});
