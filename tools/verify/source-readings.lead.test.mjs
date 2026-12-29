/**
 * The two kinds of sentence `unprintedLead` (source-readings.mjs) leaves off
 * its list, and what must stay on it, December 28, 2026.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { unprintedLead } from './source-readings.mjs';
import { runCoverage, sourceExercises } from './verify-source-coverage.mjs';

const section = { book: 'physics-1', localPath: 'content/physical-sciences/physics-1/03-motion/01-position.md', sourceSection: '3.1', moduleId: 'm1' };
const module = (stem, answer) => `<document xmlns="http://cnx.rice.edu/cnxml" xmlns:m="http://www.w3.org/1998/Math/MathML"><content><section class="review-problems"><title>Problems</title><exercise id="e1"><problem><para>${stem}</para></problem><solution><para>${answer}</para></solution></exercise></section></content></document>`;
/** The sentences listed, each with the lines of its items. */
const listed = (stem, answer, items) => {
  const xml = module(stem, answer);
  return unprintedLead(items.map((item, at) => ({ type: 'fillin', line: at + 1, options: [], answer: '', ...item })), sourceExercises(xml).exercises, xml, section, runCoverage)
    .map((row) => [row.sentence, row.items.map((item) => item.line)]);
};

test('a bare "Explain." that a self-check of the exercise prints is not listed', () => {
  const lead = 'A ball is thrown straight up through air that resists its motion and returns to the hand that threw it. Is the time the ball takes to go up';
  const stem = `${lead} (a) greater than, (b) less than, or (c) equal to the time it takes to come back down? Explain.`;
  const question = `${lead} greater than, less than, or equal to the time it takes to come back down?`;
  const choice = { type: 'multiplechoice', question, options: ['greater than', 'less than', 'equal to'], chosen: 'less than' };
  const answer = '(b) Its speed at any height is less on the way down.';
  assert.deepEqual(listed(stem, answer, [choice, { type: 'selfcheck', question: `${question} Explain.` }]), []);
  // No self-check asks for the reason: the demand is lost, and is listed.
  assert.deepEqual(listed(stem, answer, [choice]), [['Explain.', [1]]]);
  assert.deepEqual(listed(stem, answer, [choice, { type: 'selfcheck', question }]).map(([sentence]) => sentence), ['Explain.']);
  // A demand that says more than "give the reason" is no bare one.
  const more = stem.replace('Explain.', 'Explain using the energy of the ball.');
  assert.deepEqual(listed(more, answer, [choice, { type: 'selfcheck', question: `${question} Explain using the energy of the ball.` }]).map(([sentence]) => sentence), ['Explain using the energy of the ball.']);
});

const given = 'A particle moves along a straight track under the force that the figure shows.';
const turn = 'Does the particle turn around at some point and head back toward the origin?';
/** The lead-in ends in `ask`; parts (a) and (b) end it, and (c) is a question of its own. */
const cutOff = (ask, { first = true } = {}) => listed(
  `${given} ${ask} (a) 2.0 m, (b) 4.0 m. (c) ${turn}`,
  '(a) 5.6 m/s (b) 5.2 m/s (c) no',
  [
    ...(first ? [{ question: `${given} ${ask} 2.0 m, and 4.0 m. Enter the speed at 2.0 m, in m/s.`, answer: '5.6' }] : []),
    { type: 'multiplechoice', question: `${given} ${turn}`, options: ['yes', 'no'], chosen: 'no' },
  ],
).map(([sentence]) => sentence);

test('the question of the parts before, cut off by the first letter, is not listed', () => {
  assert.deepEqual(cutOff('Find the speed of the particle at the position'), []);
  // …but is where no item of an earlier part prints it.
  assert.deepEqual(cutOff('Find the speed of the particle at the position', { first: false }), ['Find the speed of the particle at the position']);
});

test('a cut-off sentence with a number, a unit, or a condition, or that asks nothing, stays listed', () => {
  for (const ask of [
    'Find the speed of the 4.0-kg particle at the position',
    'Find the speed of the particle in m/s at the position',
    'Find the speed of the particle in meters each second at the position',
    'Find the speed of the particle without friction at the position',
    'If the track is level and smooth, find its speed at',
    'When the particle has started from rest, find its speed at',
    'Its speed is greatest at the position',
  ]) assert.deepEqual(cutOff(ask), [ask], ask);
});

test('a whole sentence of the lead-in stays listed, and so does a cut-off one that a part completes', () => {
  const whole = 'Find the speed of the particle at each position.';
  assert.deepEqual(cutOff(`${whole} The position is`).filter((sentence) => sentence === whole), [whole]);
  // (b) is no sentence of its own: its item lacks the question the lead-in asks.
  const ask = 'Find the greatest speed of the particle at the position';
  assert.deepEqual(listed(`${given} ${ask} (a) 2.0 m to the left, (b) 4.0 m to the right.`, '(a) 5.6 m/s (b) 5.2 m/s', [
    { question: `${given} ${ask} 2.0 m to the left. Enter the speed in m/s.`, answer: '5.6' },
    { question: `${given} 4.0 m to the right. Enter the number in m/s.`, answer: '5.2' },
  ]), [[ask, [2]]]);
});
