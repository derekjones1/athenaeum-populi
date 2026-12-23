/**
 * Run with:  node --test tools/verify/probe-answer.test.mjs
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { probe, probeMany } from './probe-answer.mjs';

test('the probe reports the real grader\'s verdict for each case', () => {
  const [key, retype, wrong, infinite, refused] = probe([
    ['5', '5', 'decimal'],
    ['\\lim_{x\\to2}(x^2+1)', '5', 'decimal'],
    ['6', '5', 'decimal'],
    ['-\\infty', '-\\infty'],
    ['-\\infty', '-\\infty', 'decimal'],
  ]);
  assert.equal(key.verdict, 'correct');
  assert.equal(retype.verdict, 'form', 'a retyped limit is refused under decimal');
  assert.equal(wrong.verdict, 'incorrect');
  assert.equal(infinite.verdict, 'correct', 'an infinite key grades with no form');
  assert.equal(refused.verdict, 'form', 'decimal refuses an infinite key');
});

test('probeMany grades each case many times and holds it to one expected verdict', () => {
  const rows = probeMany([
    ['\\frac{e^x-e^{-x}}{2}', '\\sinh x', null, null, null, 'correct'],
    ['\\left|x\\right|\\sec^2(x)', 'x\\sec^2(x)', null, null, null, 'incorrect'],
    ['6', '5', 'decimal', null, null, 'correct'],
  ], 10);
  assert.deepEqual(rows.map((row) => row.ok), [true, true, false]);
  assert.deepEqual(rows[2].verdicts, ['incorrect']);
});

test('a probe given a book\'s rule grades as that book\'s pages do', () => {
  const cases = [['\\frac{1}{2\\sqrt{|x|+4}}', '\\frac{1}{2\\sqrt{x+4}}']];
  assert.equal(probe(cases)[0].verdict, 'correct', 'the algebra books\' rule');
  assert.equal(probe(cases, { variables: 'real' })[0].verdict, 'incorrect', 'a calculus page');
  assert.equal(probeMany([[...cases[0], null, null, null, 'incorrect']], 3, { variables: 'real' })[0].ok, true);
});

test('a form the grader does not know is named, never graded as no form', () => {
  const [row] = probe([['(1-2,1)', '(-1,1)', 'interval']]);
  assert.match(row.verdict, /unknown answerForm "interval"/);
  assert.equal(probe([['(-1,1)', '(-1,1)', 'decimal']])[0].verdict, 'correct');
});

test('a probe given the question reads a list by the names its pin gives', () => {
  const swapped = ['M_y=2,M_x=5', '2,5', 'decimal', null, null, 'incorrect', 'Enter $M_x$ and $M_y,$ in that order.'];
  assert.equal(probe([swapped])[0].verdict, 'incorrect');
  assert.equal(probeMany([swapped], 3)[0].ok, true);
});
