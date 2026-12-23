import test from 'node:test';
import assert from 'node:assert/strict';
import { exactPinHits, exactPinInScope, nonTerminating, readFractionKey } from './exact-pin.mjs';
import { lintLeaks } from './lints-leaks.mjs';

const page = (body) => ['---', 'title: "Areas"', '---', '', body, ''].join('\n');
const fillin = (question, answer, extra = '') =>
  `{{< fillin\n  question="${question}"\n  answer="${answer}"\n  answerForm="decimal-or-fraction"${extra} >}}`;
const CALC = 'content/math/calculus-volume-1/06-applications-of-integration/01-areas-between-curves.md';
const pinErrors = (src, filename = CALC) => lintLeaks(src, filename).errors.filter((e) => /never asks for an exact value/.test(e));

test('a non-terminating fraction key without the pin is a hit, reported as an error on Calculus Volume 1', () => {
  const src = page(fillin('Find the area of the region between $y=x^2$ and $y=x$.', '\\frac{5}{3}'));
  assert.equal(exactPinHits(src).length, 1);
  const errors = pinErrors(src);
  assert.equal(errors.length, 1);
  assert.match(errors[0], /^L5: fillin: the key "\\\\frac\{5\}\{3\}"/);
});

test('the pin passes in any wording that says "exact"', () => {
  for (const q of ['Find the area. Enter the exact value.', 'Find the area. Enter the exact value of the area.', 'Find both. Give exact values.', 'EXACT answer, please.']) {
    assert.deepEqual(exactPinHits(page(fillin(q, '\\frac{5}{3}'))), [], q);
  }
});

test('a terminating fraction is not flagged', () => {
  for (const key of ['\\frac{3}{10}', '\\frac{27}{4}', '3/10', '27/4', '\\frac{6}{3}', '\\frac{7}{40}']) {
    assert.deepEqual(exactPinHits(page(fillin('Find the area.', key))), [], key);
  }
});

test('a negative fraction, a \\tfrac or \\dfrac, and a/b writing are read', () => {
  for (const key of ['-\\frac{2}{9}', '\\frac{-2}{9}', '\\tfrac{1}{6}', '\\dfrac{7}{12}', '5/3', '-1/3', '\\frac{2}{-3}', '\\frac13']) {
    assert.equal(exactPinHits(page(fillin('Find the value.', key))).length, 1, key);
  }
  assert.deepEqual(readFractionKey('-\\frac{4}{6}'), { numerator: -2n, denominator: 3n });
  assert.equal(nonTerminating(readFractionKey('\\frac{9}{12}')), false);
  assert.equal(readFractionKey('\\frac{\\pi}{3}'), null);
  assert.equal(readFractionKey('1.5'), null);
});

test('a stem asking for an expression is exempt', () => {
  // 3.1's "Find the simplified expression for the average velocity", key 1/3.
  assert.deepEqual(exactPinHits(page(fillin('Find the simplified expression for the average velocity.', '\\frac{1}{3}'))), []);
});

test('a list key is not flagged', () => {
  assert.deepEqual(exactPinHits(page(fillin('Find both values.', '\\frac{1}{3}', '\n  answerMode="list"'))), []);
  assert.deepEqual(exactPinHits(page(fillin('Find both values.', '\\frac{1}{3}, \\frac{2}{3}'))), []);
});

test('another answerForm is not read', () => {
  assert.deepEqual(exactPinHits(page('{{< fillin question="Find x." answer="\\frac{5}{3}" answerForm="fraction lowest-terms" >}}')), []);
});

test('a page outside the scope is not flagged', () => {
  const src = page(fillin('Find the area.', '\\frac{5}{3}'));
  assert.equal(pinErrors(src, 'content/math/precalculus/02-x/01-y.md').length, 0);
  assert.equal(pinErrors(src, 'content/life-health-sciences/biology/01-x/01-y.md').length, 0);
  assert.equal(exactPinInScope('content\\math\\calculus-volume-1\\01-x\\01-y.md'), true);
  assert.equal(exactPinInScope('content/math/calculus-volume-2/03-x/01-y.md'), true);
  assert.equal(exactPinInScope('content/math/calculus-volume-3/06-x/02-y.md'), true);
});

test('a point or a bracket vector is read by its members', () => {
  // Volume 3's second Knowledge Check: a centre of mass keyed (8/15, 8/15)
  // with no "exact" in its stem passed, because a key with a comma was skipped.
  assert.equal(exactPinHits(page(fillin('Find the center of mass.', '(\\frac{8}{15},\\frac{8}{15})'))).length, 1);
  assert.equal(exactPinHits(page(fillin('Find the unit tangent vector.', '\\langle\\frac{1}{3},\\frac{2}{3},\\frac{2}{3}\\rangle'))).length, 1);
  assert.deepEqual(exactPinHits(page(fillin('Enter the exact coordinates.', '(\\frac{8}{15},\\frac{8}{15})'))), []);
  assert.deepEqual(exactPinHits(page(fillin('Find the point.', '(\\frac{1}{2},\\frac{3}{4})'))), []);
});
