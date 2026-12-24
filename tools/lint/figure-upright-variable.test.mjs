import test from 'node:test';
import assert from 'node:assert/strict';
import { classifyLabel, figureUprightHits, uprightLabels, uprightVariableInScope, uprightVariables } from './figure-upright-variable.mjs';
import { lintLeaks } from './lints-leaks.mjs';

const page = (body) => ['---', 'title: "A page"', '---', '', body, ''].join('\n');
const figure = (spec, kind = 'graph') => [`{{< apfigure kind="${kind}" >}}`, JSON.stringify(spec), '{{< /apfigure >}}'].join('\n');
const CALCULUS = 'content/math/calculus-volume-1/04-applications-of-derivatives/02-x.md';
const upright = (src, file) => lintLeaks(src, file).errors.filter((e) => /would print upright/.test(e));

test('an upright variable in a drawn label is an error on a calculus page', () => {
  const src = page(figure({ texts: [{ at: [0, 0], text: 'y = f(x)' }], points: [{ at: [1, 1], label: '(a, f(a))' }], caption: '(a) Local maximum at c' }));
  const errors = upright(src, CALCULUS);
  assert.equal(errors.length, 3);
  assert.match(errors[0], /^L6: figure label "y = f\(x\)": y, f, x would print upright/);
  assert.equal(upright(src, 'content/math/precalculus/01-x/01-y.md').length, 0);
  assert.equal(uprightVariableInScope('content/math/calculus-volume-3/knowledge-check-01-04.md'), true);
});

test('the italic key, the marks, and a bold name pass', () => {
  const spec = {
    texts: [{ at: [0, 0], text: 'y = f(x)', italic: true }, { at: [0, 0], text: 'v', bold: true }, { at: [0, 0], text: 'about the \\mathit{x}‐axis' }],
    points: [{ at: [1, 1], label: '(\\mathit{a}, \\mathit{f}(\\mathit{a}))' }],
    segments: [{ from: [0, 0], to: [1, 1], label: '\\mathbf{v} + \\mathbf{w}' }],
    xMarks: [{ at: 1, label: 'a' }],
  };
  assert.deepEqual(figureUprightHits(page(figure(spec))), []);
});

test('the entries the engine slants or sets bold by itself pass, and `"italic": false` does not', () => {
  const space = { vectors: [{ label: 'v' }], angles: [{ label: 'θ' }], axes: { x: { label: 'u' } }, boxes: [{ ticks: [{ label: 'x' }] }], points: [{ label: 'P' }] };
  assert.deepEqual(uprightLabels(space, 'space').map((e) => e.path), ['points']);
  assert.equal(figureUprightHits(page(figure({ yMarks: [{ at: 1, label: '3 + ε', italic: false }] }))).length, 1);
});

test('edge labels and the options of a graph choice are read', () => {
  assert.equal(figureUprightHits(page(figure({ polygons: [{ edgeLabels: ['x', '4', null] }] }, 'figure'))).length, 1);
  const mc = ['{{< multiplechoice question="Which?" mode="graph" answerIndex="0" >}}', JSON.stringify({ kind: 'graph', texts: [{ at: [0, 0], text: 't' }] }), '===OPT===', JSON.stringify({ kind: 'graph' }), '{{< /multiplechoice >}}'].join('\n');
  assert.equal(figureUprightHits(page(mc)).length, 1);
});

test('words, units, articles, panel letters, function names, and π are not variables', () => {
  for (const text of ['6 N', '0.15 m', '9.8 m/sec²', '1,250 ft', 'Time (s)', 'Temperature (K)', '39°N, 77°W', 'Washington, D.C.', '(a)', '(b) Symmetry about the origin', 'Type I', 'A thin rectangle in the', '… producing a', '3π/2', 'sin', 'proj', 'Earth’s orbit', 'cross‐section']) {
    assert.deepEqual(uprightVariables(text), [], text);
  }
});

test('variables among words, units, and function names are found', () => {
  const cases = {
    'the xy‐plane': ['xy'], 'g = −9.8 m/sec²': ['g'], 'sec θ = x/a': ['θ', 'x', 'a'], 'm / m₀': ['m', 'm'], 'x miles': ['x'], '24 − 2x in': ['x'], 'f is increasing': ['f'], 'No local extremum at c': ['c'],
    '(a) r = c': ['r', 'c'], '4cos t': ['t'], 'ε‐neighborhood': ['ε'], 'F (0, p)': ['F', 'p'], 'xᵢ₋₁': ['xᵢ'], 'f(x) = Acos(Bx)': ['f', 'x', 'A'], '√(a² − x²)': ['a', 'x'],
  };
  for (const [text, letters] of Object.entries(cases)) assert.deepEqual(uprightVariables(text), letters, text);
});

test('a vector named to the reader is a vector, `xi` beside i among them', () => {
  assert.deepEqual(classifyLabel('xi', new Set(['i'])), [['variable', 'x'], ['vector', 'i']]);
  assert.deepEqual(classifyLabel('2v', new Set(['v'])), [['other', '2'], ['vector', 'v']]);
});
