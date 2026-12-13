/**
 * Run with:  node --test tools/verify/probe-answer.test.mjs
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { probe } from './probe-answer.mjs';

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
