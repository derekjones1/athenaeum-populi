import test from 'node:test';
import assert from 'node:assert/strict';
import { drawnStrings, figureHyphenHits, figureHyphenInScope, wordHyphens } from './figure-hyphen.mjs';
import { lintLeaks } from './lints-leaks.mjs';

const HYPHEN = String.fromCodePoint(0x2010);
const MINUS = String.fromCodePoint(0x2212);
const page = (body) => ['---', 'title: "A page"', '---', '', body, ''].join('\n');
const figure = (spec) => ['{{< apfigure kind="graph" >}}', JSON.stringify(spec), '{{< /apfigure >}}'].join('\n');
const MATH = 'content/math/calculus-volume-1/06-applications-of-integration/02-x.md';

test('an ASCII word hyphen in a drawn label is an error on a math page', () => {
  // Calculus Volume 1, Chapter 6's "x-axis" and "Three-dimensional" labels.
  const src = page(figure({ xMin: 0, xMax: 1, yMin: 0, yMax: 1, texts: [{ at: [0, 0], text: 'x-axis' }], caption: 'Three-dimensional cylinder' }));
  const hits = figureHyphenHits(src);
  assert.deepEqual(hits.map((h) => h.word).sort(), ['Three-dimensional', 'x-axis']);
  const errors = lintLeaks(src, MATH).errors.filter((e) => /would print as a minus sign/.test(e));
  assert.equal(errors.length, 2);
  assert.match(errors.find((e) => e.includes('x-axis')), /^L6: figure label "x-axis": the hyphen in "x-axis" would print as a minus sign/);
  assert.deepEqual(wordHyphens('the xy-plane'), ['xy-plane']);
});

test('the Unicode hyphen and the minus sign pass', () => {
  for (const text of [`x${HYPHEN}axis`, `Three${HYPHEN}dimensional`, `x${MINUS}axis`]) {
    assert.deepEqual(figureHyphenHits(page(figure({ texts: [{ at: [0, 0], text }] }))), [], text);
  }
});

test('a subtraction between single letters or before a digit passes', () => {
  for (const text of ['R-h', 'b-a', 'x-2', 'y = x-1', '2-ab']) {
    assert.deepEqual(figureHyphenHits(page(figure({ points: [{ at: [0, 0], label: text }] }))), [], text);
  }
});

test('ariaLabel and the axis letters are not drawn through mathMinus and are exempt', () => {
  const spec = { ariaLabel: 'A three-dimensional cylinder about the x-axis', xLabel: 'x-axis', texts: [{ at: [0, 0], text: 'R' }] };
  assert.deepEqual(figureHyphenHits(page(figure(spec))), []);
  assert.deepEqual(drawnStrings(spec), ['R']);
});

test('edge and vertex labels, label objects, and graph options are read', () => {
  assert.deepEqual(drawnStrings({ polygons: [{ edgeLabels: ['a', null], vertexLabels: ['B'] }], circles: [{ label: { text: 'T' } }] }), ['a', 'B', 'T']);
  const mc = ['{{< multiplechoice question="Which?" mode="graph" answerIndex="0" >}}', JSON.stringify({ kind: 'graph', caption: 'cross-section' }), '===OPT===', JSON.stringify({ kind: 'graph', caption: 'ok' }), '{{< /multiplechoice >}}'].join('\n');
  assert.deepEqual(figureHyphenHits(page(mc)).map((h) => h.word), ['cross-section']);
});

test('a page outside content/math/ is not read', () => {
  const src = page(figure({ texts: [{ at: [0, 0], text: 'x-axis' }] }));
  assert.equal(figureHyphenInScope('content/physical-sciences/chemistry/01-x/01-y.md'), false);
  assert.equal(figureHyphenInScope('content\\math\\precalculus\\01-x\\01-y.md'), true);
  assert.equal(lintLeaks(src, 'content/physical-sciences/chemistry/01-x/01-y.md').errors.filter((e) => /would print as a minus sign/.test(e)).length, 0);
});
