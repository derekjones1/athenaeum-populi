/**
 * Run with:  node --test tools/verify/probe-answer.test.mjs
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { itemAt, probe, probeMany, questionReads } from './probe-answer.mjs';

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

test('a case takes the item’s accept, as a list or by the item’s own names (December 27, 2026)', () => {
  const key = '\\sqrt{\\frac{2E}{k}}\\sin\\left(\\sqrt{\\frac{k}{m}}t\\right)';
  const typed = '\\frac{\\sqrt{2Ek}}{k}\\sin\\left(\\frac{\\sqrt{km}}{m}t\\right)';
  const other = '4x+1';
  assert.equal(probe([[other, key]])[0].verdict, 'incorrect');
  assert.equal(probe([[other, key, null, null, other]])[0].verdict, 'correct');
  assert.equal(probe([{ response: other, answer: key, accept: other }])[0].verdict, 'correct');
  assert.equal(probeMany([{ response: typed, answer: key, accept: typed, expected: 'correct' }], 2)[0].ok, true);
});

test('a case probed without the question the grader would read says so', () => {
  const note = (...entry) => probe([entry])[0].note;
  assert.match(note('48', '0.48', 'sig-figs:2 last-digit:0'), /numbers its stem prints/);
  assert.match(note('mgh\\text{ J}k', 'mgh'), /unit its closing names/);
  assert.match(note('M_y=2,M_x=5', '2,5', 'decimal'), /order it gives the names/);
  assert.match(note('30^{\\circ}', '30^{\\circ}'), /degrees/);
  assert.equal(note('48', '0.48', 'sig-figs:2 last-digit:0', null, null, null, 'Enter the fraction as a decimal.'), undefined);
  assert.equal(note('x+1', 'x+1', 'expanded'), undefined);
  assert.equal(questionReads('mgh', 'mgh'), null);
  assert.ok(probeMany([['48', '0.48', 'sig-figs:2 last-digit:0']], 2)[0].note);
});

test('itemAt reads the fill-in at a line whole', () => {
  const page = 'Text.\n\n{{< fillin\n  question="Enter $x$."\n  answer="5"\n  answerForm="decimal"\n  accept="6"\n  hint="h"\n>}}\n\n{{< fillin question="Q" answer="7" hint="h" >}}\n';
  assert.deepEqual(itemAt(page, 5), { answer: '5', answerForm: 'decimal', answerMode: undefined, accept: '6', question: 'Enter $x$.' });
  assert.equal(itemAt(page, 11).answer, '7');
  assert.equal(itemAt(page, 1), null);
  assert.equal(itemAt(page, 10), null);
});
