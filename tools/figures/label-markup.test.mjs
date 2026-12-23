// Subscripts, superscripts, and bold in a figure label (December 22, 2026,
// Calculus Volume 3, Chapter 3). Unicode has no subscript N, T, or y, so 3.4
// drew `a_N` as two `texts` entries a few pixels apart; and `"bold": true` on
// a graph's `texts` entry did nothing (3.3's Frenet frames). Pinned here: the
// reading of `_{…}`, `_x`, `^{…}` and `\mathbf{…}`, what stays a plain
// character, the <tspan>s both renderers write, the measured width and
// reach, the refusals, bold on `texts`, and the gates that read a label.

import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildFigure, buildGraph, buildSpace, toSvgString } from '../../assets/js/lib/math/graph-core.mjs';
import { appendFigure, figureNodes } from '../../assets/js/lib/math/figure-svg.mjs';
import { fitTextBox, measureTextWidth } from '../../assets/js/lib/math/text-metrics.mjs';
import { FRAC_AXIS, FRAC_BAR, FRAC_OVERHANG, FRAC_SCALE, FRAC_SIDE, ITALIC_LOW_SUP_GAP, ITALIC_RAISED_GAP, ITALIC_SUP_GAP, ITALIC_UPRIGHT_GAP, ITALIC_UPRIGHT_RAISED_GAP, SCRIPT_SCALE, SUB_SHIFT, SUP_SHIFT, fractionBaselines, hasLabelMarkup, labelRuns, labelSpans, runGaps, scriptReach, splitFractions } from '../../assets/js/lib/math/label-markup.mjs';
import { textBox } from './svg-geometry.mjs';
import { lintHugo } from '../lint/lints.mjs';

const BS = String.fromCharCode(92);
const MATHBF = (s) => `${BS}mathbf{${s}}`;
const GRID = { ariaLabel: 'x.', xMin: 0, xMax: 8, yMin: 0, yMax: 6, unit: 40, grid: false, tickLabels: false };
const OFF = { ...GRID, xMin: 1, yMin: 1, xAxis: false, yAxis: false };
const run = (text, script = 0, bold = false, italic = false) => ({ text, script, bold, italic });
const MATHIT = (s) => `${BS}mathit{${s}}`;
const close = (a, b, message) => assert.ok(Math.abs(a - b) < 1e-9, `${message ?? ''} ${a} vs ${b}`);
const textOf = (svg, start) => svg.split('\n').find((l) => l.includes('<text') && l.includes(start));

test('a label with no mark is one run, and the old characters stay characters', () => {
  for (const plain of ['x₀', 'f(x) = 5x^(1/3) − x^(5/3)', 'Domain = {1, 2, 3}', 'δ = min{ε/2, ε/2}', 'a _ b', 'a_', 'x^2', 'x^', '_', 'a_(b)', 'e^(−x²)']) {
    assert.equal(hasLabelMarkup(plain), false, plain);
    assert.deepEqual(labelRuns(plain), [run(plain)], plain);
    assert.equal(labelSpans(plain, 14), null, plain);
  }
});

test('a subscript alone, in the middle, twice, and beside a Unicode subscript', () => {
  assert.deepEqual(labelRuns('a_{N}'), [run('a'), run('N', 1)]);
  assert.deepEqual(labelRuns('a_N'), [run('a'), run('N', 1)], 'one letter or digit needs no braces');
  assert.deepEqual(labelRuns('v_0t'), [run('v'), run('0', 1), run('t')], 'and takes one character only');
  assert.deepEqual(labelRuns('_{T}'), [run('T', 1)]);
  assert.deepEqual(labelRuns('V_{0x} cos θ'), [run('V'), run('0x', 1), run(' cos θ')]);
  assert.deepEqual(labelRuns('V_x = V_{0x}'), [run('V'), run('x', 1), run(' = V'), run('0x', 1)]);
  assert.deepEqual(labelRuns('x₀ + a_{T}'), [run('x₀ + a'), run('T', 1)]);
  assert.deepEqual(labelRuns('x₀_{N}'), [run('x₀'), run('N', 1)]);
  assert.deepEqual(labelRuns('a_{n−1}'), [run('a'), run('n−1', 1)]);
  assert.deepEqual(labelRuns('a_θ'), [run('a'), run('θ', 1)]);
});

test('a superscript needs its braces; a script does not nest', () => {
  assert.deepEqual(labelRuns('x^{n}'), [run('x'), run('n', -1)]);
  assert.deepEqual(labelRuns('x_{0}^{2}'), [run('x'), run('0', 1), run('2', -1)]);
  assert.deepEqual(labelRuns('e^{x_0}'), [run('e'), run('x_0', -1)], 'inside the braces _ is a character');
  assert.deepEqual(labelRuns('x^n'), [run('x^n')]);
});

test('a bold run, in the label and inside a script', () => {
  assert.deepEqual(labelRuns(`${MATHBF('v')} = ⟨2, 4, 1⟩`), [run('v', 0, true), run(' = ⟨2, 4, 1⟩')]);
  assert.deepEqual(labelRuns(`a_{${MATHBF('T')}}`), [run('a'), run('T', 1, true)]);
  assert.deepEqual(labelRuns(`a_{${MATHBF('T')}0}`), [run('a'), run('T', 1, true), run('0', 1)]);
});

test('an unclosed or empty mark: a prefix still measures, and a builder refuses it', () => {
  assert.deepEqual(labelRuns('a_{N'), [run('a'), run('N', 1)]);
  for (const bad of ['a_{N', 'a_{}', 'x^{', MATHBF(''), `${BS}mathbf{v`, `a_{${BS}mathbf{T}`]) {
    assert.throws(() => labelRuns(bad, { strict: true }), /never closed|is empty/, bad);
    assert.throws(() => buildGraph({ ...GRID, texts: [{ at: [2, 2], text: bad }] }), /never closed|is empty/, `graph ${bad}`);
    assert.throws(() => buildFigure({ ariaLabel: 'x.', texts: [{ at: [2, 2], text: bad }] }), /never closed|is empty/, `figure ${bad}`);
    assert.throws(() => buildSpace({ ariaLabel: 'x.', texts: [{ at: [1, 1, 1], text: bad }] }), /never closed|is empty/, `space ${bad}`);
  }
});

test('the width is the base at its size plus each script at three quarters', () => {
  const a = measureTextWidth('a', 14), N = measureTextWidth('N', 14);
  close(measureTextWidth('a_{N}', 14), a + SCRIPT_SCALE * N);
  close(measureTextWidth('a_N', 14), a + SCRIPT_SCALE * N);
  assert.ok(measureTextWidth('a_{N}', 14) < measureTextWidth('aN', 14), 'narrower than the two letters side by side');
  close(measureTextWidth('V_x = V_{0x}', 14), measureTextWidth('V = V', 14) + SCRIPT_SCALE * measureTextWidth('x0x', 14));
  close(measureTextWidth('x₀_{N}', 14), measureTextWidth('x₀', 14) + SCRIPT_SCALE * N);
  close(measureTextWidth('x^{n}', 20), measureTextWidth('x', 20) + SCRIPT_SCALE * measureTextWidth('n', 20));
  // the slant pad is the label's, once
  close(measureTextWidth('a_{N}', 14, { italic: true }) - measureTextWidth('a_{N}', 14), measureTextWidth('a', 14, { italic: true }) - a);
  // a bold run runs 5% wider; a bold label is not widened twice
  close(measureTextWidth(MATHBF('T'), 14), 1.05 * measureTextWidth('T', 14));
  close(measureTextWidth(`a_{${MATHBF('T')}}`, 14), a + SCRIPT_SCALE * 1.05 * measureTextWidth('T', 14));
  close(measureTextWidth(`a_{${MATHBF('T')}}`, 14, { bold: true }), 1.05 * (a + SCRIPT_SCALE * measureTextWidth('T', 14)));
  close(measureTextWidth('T', 14, { bold: true }), 1.05 * measureTextWidth('T', 14));
  // text that is not a label (an inline SVG's run) is its characters
  close(measureTextWidth('a_N', 14, { markup: false }), measureTextWidth('a', 14) + measureTextWidth('_', 14) + N);
});

test('a subscript reaches below the line and a superscript above it, in every box', () => {
  assert.deepEqual(scriptReach('aN', 0.72, 0.2), [0.72, 0.2]);
  assert.deepEqual(scriptReach('a_{N}', 0.72, 0.2), [0.72, SUB_SHIFT + 0.2 * SCRIPT_SCALE]);
  assert.deepEqual(scriptReach('x^{n}', 0.72, 0.2), [-SUP_SHIFT + 0.72 * SCRIPT_SCALE, 0.2]);
  const plain = fitTextBox({ x: 10, y: 50, text: 'a', fontSize: 20 }), sub = fitTextBox({ x: 10, y: 50, text: 'a_{N}', fontSize: 20 }), sup = fitTextBox({ x: 10, y: 50, text: 'a^{N}', fontSize: 20 });
  assert.equal(sub[1], plain[1]); assert.ok(sub[3] > plain[3]); close(sub[3], 50 + 20 * (SUB_SHIFT + 0.25 * SCRIPT_SCALE));
  assert.equal(sup[3], plain[3]); assert.ok(sup[1] < plain[1]);
  // the overlap checker's box, anchored at the end: the narrower width moves its left edge
  const box = textBox({ text: 'a_{N}', size: 14, x: 100, y: 50, anchor: 'end' });
  close(box[0], 100 - measureTextWidth('a_{N}', 14)); close(box[3], 50 + 14 * (SUB_SHIFT + 0.2 * SCRIPT_SCALE));
  const raw = textBox({ text: 'a_N', size: 14, x: 100, y: 50, anchor: 'end', markup: false });
  close(raw[0], 100 - measureTextWidth('a_N', 14, { markup: false })); close(raw[3], 50 + 14 * 0.2);
  close(textBox({ text: 'T', size: 14, x: 0, y: 0, bold: true })[2], 1.05 * measureTextWidth('T', 14));
});

test('the spans: a smaller size, a shift down, and the shift undone for what follows', () => {
  assert.deepEqual(labelSpans('a_{N}', 14), [{ text: 'a', attrs: null }, { text: 'N', attrs: { fontSize: '10.5', dy: '3.5' } }]);
  assert.deepEqual(labelSpans('V_x = V_{0x}', 14), [
    { text: 'V', attrs: null }, { text: 'x', attrs: { fontSize: '10.5', dy: '3.5' } },
    { text: ' = V', attrs: { dy: '-3.5' } }, { text: '0x', attrs: { fontSize: '10.5', dy: '3.5' } },
  ]);
  assert.deepEqual(labelSpans('x_{0}^{2}', 20), [
    { text: 'x', attrs: null }, { text: '0', attrs: { fontSize: '15', dy: '5' } }, { text: '2', attrs: { fontSize: '15', dx: '-8.34', dy: '-12.6' } }, // back over the 0
  ]);
  assert.deepEqual(labelSpans(`a_{${MATHBF('T')}}`, 14), [{ text: 'a', attrs: null }, { text: 'T', attrs: { fontSize: '10.5', dy: '3.5', fontWeight: 'bold', fontStyle: 'normal' } }]);
  // the shifts of a label sum to where its last run stands
  for (const [label, end] of [['a_{N}', SUB_SHIFT], ['a_{N} b', 0], ['a^{2}_{N}', SUP_SHIFT], ['a^{2} + b_{1}^{2} c', 0]]) {
    const total = labelSpans(label, 100).reduce((s, sp) => s + Number(sp.attrs?.dy ?? 0), 0);
    close(total, end * 100, label);
  }
});

// Calculus Volume 3, 5.1: x*_ij was drawn with its star after the subscript.
test('a subscript and a superscript side by side are stacked, and what follows clears the wider one', () => {
  const W = (t) => measureTextWidth(t, 100, { markup: false });
  const within = (p, q, message) => assert.ok(Math.abs(p - q) < 0.02, `${message ?? ''} ${p} vs ${q}`); // dx is printed to 0.01
  /** where each run of the label starts, from the spans the page draws */
  const starts = (label, italic = false) => { let x = 0; return labelSpans(label, 100, { italic }).map((sp) => { x += Number(sp.attrs?.dx ?? 0); const at = x; x += W(sp.text) * (sp.attrs?.fontSize ? SCRIPT_SCALE : 1); return at; }); };
  const [, sub, sup, comma] = starts('r_{ij}^{*}, s');
  within(sup, sub, 'the star is over the i');
  within(comma, sub + SCRIPT_SCALE * W('ij'), 'the comma clears the subscript');
  assert.deepEqual(labelSpans('r^{*}_{ij}, s', 100), labelSpans('r_{ij}^{*}, s', 100), 'in the other order too');
  const wideTop = starts('a_{i}^{12}b');
  within(wideTop[3], W('a') + SCRIPT_SCALE * W('12'), 'and a wider superscript');
  // an italic letter's superscript keeps its correction; the subscript takes none
  const slanted = starts('f_{ij}^{*}', true);
  within(slanted[1], W('f')); within(slanted[2], W('f') + 100 * ITALIC_SUP_GAP);
  // measured: the base and the wider script, wherever the label ends
  for (const label of ['r_{ij}^{*}', 'r^{*}_{ij}']) within(measureTextWidth(label, 100), W('r') + SCRIPT_SCALE * W('ij'), label);
});

test('a subscript in a stack starts where its base ends, whatever the base and whatever the superscript', () => {
  // 5.3 wrote the star as ∗ (U+2217), before the subscript: the page moved back by the table's width of it,
  // 0.13 em more than Chrome draws, and the i of θ_{ij} stood on the θ
  const bases = ['r', 'x', 'z', 'f', 'T', 'θ', 'ρ', 'φ', 'Δ', '5', ')', ']', MATHIT('x'), MATHBF('r')];
  for (const base of bases) for (const italic of [false, true]) for (const star of ['*', '∗', '†', '2']) for (const sub of ['ij', 'ijk']) {
    for (const label of [`(${base}_{${sub}}^{${star}})`, `(${base}^{${star}}_{${sub}})`]) {
      const spans = labelSpans(label, 100, { italic });
      const at = spans.findIndex((sp) => sp.text === sub);
      assert.ok(at > 0 && spans[at - 1].text.endsWith(base.replace(/^\\math..\{|\}$/g, '')), `${label}: the subscript is drawn next after its base`);
      assert.equal(spans[at].attrs.dx, undefined, `${label}: and is moved by nothing`);
      assert.equal(spans[at + 1].text, star);
    }
  }
  // the star's own width, as Chrome draws it: what follows a stack it ends stands clear of it and no further
  close(measureTextWidth('∗', 1000, { markup: false }), 523);
});

test('the serialized figure: one <text>, its runs set without white space, at the label size it was given', () => {
  const spec = { ...GRID, texts: [{ at: [2, 3], text: 'a_{N}', fontSize: 14 }, { at: [4, 3], text: 'V_x = -V_{0y}', italic: true, anchor: 'middle' }, { at: [6, 3], text: 'x₀' }] };
  const svg = toSvgString(spec);
  assert.match(textOf(svg, '>a<'), /<text x="[\d.]+" y="[\d.]+" font-size="14" fill="currentColor">a<tspan font-size="10\.5" dy="3\.5">N<\/tspan><\/text>$/);
  assert.match(textOf(svg, '>V<'), /font-size="13" fill="currentColor" text-anchor="middle" font-style="italic">V<tspan font-size="9\.75" dy="3\.25">x<\/tspan><tspan dy="-3\.25" font-style="normal"> = −<\/tspan>V<tspan font-size="9\.75" dy="3\.25" font-style="normal">0<\/tspan><tspan font-size="9\.75">y<\/tspan><\/text>$/);
  assert.match(textOf(svg, 'x₀'), />x₀<\/text>$/, 'a Unicode subscript is still the character');
  assert.equal((svg.match(/<tspan/g) ?? []).length, 5);
  // a wide figure shown narrow scales its fonts up (the two-entry subscript of 3.4 held at scale 1 only):
  // the script and its shift are fractions of the size the label is drawn at
  const wide = textOf(toSvgString({ ...GRID, xMax: 30, texts: [{ at: [2, 3], text: 'a_{N}', fontSize: 14 }] }), '>a<');
  const [, label, script, dy] = wide.match(/font-size="([\d.]+)" fill="currentColor">a<tspan font-size="([\d.]+)" dy="([\d.]+)">N/).map(Number);
  assert.ok(label > 14 * 2, `the label is scaled: ${label}`);
  close(script, +(label * SCRIPT_SCALE).toFixed(2)); close(dy, +(label * SUB_SHIFT).toFixed(2));
  // every label path the engine has: a point's label, a mark, a line's label, a figure's texts, a space figure's
  const paths = toSvgString({ ...GRID, points: [{ at: [2, 2], label: 'P_{1}' }], xMarks: [{ at: 3, label: 'x_{N}' }], lines: [{ slope: 0.5, intercept: 1, label: 'y_{T}' }] });
  for (const piece of ['>P<tspan', '>x<tspan', '>y<tspan']) assert.ok(paths.includes(piece), piece);
  assert.ok(toSvgString({ ariaLabel: 'x.', texts: [{ at: [2, 2], text: 'a_{T}' }] }, { builder: buildFigure }).includes('>a<tspan font-size='));
  const space = toSvgString({ ariaLabel: 'x.', vectors: [{ to: [1, 2, 2], label: 'v_{y}' }], texts: [{ at: [1, 1, 1], text: `a_{${MATHBF('N')}}`, italic: true }] }, { builder: buildSpace });
  assert.match(space, /font-weight="bold">v<tspan font-size="[\d.]+" dy="[\d.]+">y<\/tspan><\/text>/);
  assert.match(space, /font-style="italic">a<tspan font-size="[\d.]+" dy="[\d.]+" font-weight="bold" font-style="normal">N<\/tspan><\/text>/);
});

test('the page renderer builds the same runs as DOM nodes', () => {
  const made = [];
  const node = (tag) => ({ tag, attrs: {}, kids: [], setAttribute(k, v) { this.attrs[k] = v; }, appendChild(c) { this.kids.push(c); return c; }, set textContent(v) { this.kids = [v]; } });
  const saved = globalThis.document;
  globalThis.document = { createElementNS: (ns, tag) => { const n = node(tag); made.push(n); return n; }, createTextNode: (s) => s };
  try {
    const svg = node('svg');
    appendFigure(svg, buildGraph({ ...OFF, texts: [{ at: [2, 3], text: 'V_x = V_{0x}', fontSize: 14 }, { at: [5, 3], text: 'plain' }] }));
    const [marked, plain] = svg.kids.filter((k) => k.tag === 'text');
    assert.deepEqual(marked.kids.map((k) => (typeof k === 'string' ? k : [k.tag, k.attrs, k.kids])), [
      'V', ['tspan', { 'font-size': '10.5', dy: '3.5' }, ['x']], ['tspan', { dy: '-3.5' }, [' = V']], ['tspan', { 'font-size': '10.5', dy: '3.5' }, ['0x']],
    ]);
    assert.deepEqual(plain.kids, ['plain']);
  } finally {
    globalThis.document = saved;
  }
});

test('the fit pass makes room under a subscript at the bottom edge', () => {
  const at = (text) => buildGraph({ ...OFF, texts: [{ at: [4, 1], text, dy: 30, fontSize: 30 }] });
  const plain = at('a'), sub = at('a_{N}');
  const bottom = (g) => { const [, y, , h] = g.viewBox.split(' ').map(Number); return y + h; };
  assert.ok(bottom(sub) > bottom(plain), `${sub.viewBox} against ${plain.viewBox}`);
});

test('"bold": true on a texts entry of a graph and of a figure prints bold and measures bold', () => {
  const spec = (bold) => ({ ...OFF, texts: [{ at: [7.9, 3], text: 'TTTTTTTTTT', ...(bold ? { bold: true } : {}) }] });
  const plain = buildGraph(spec(false)), bold = buildGraph(spec(true));
  const t = (g) => g.els.find((e) => e.tag === 'text');
  assert.equal(t(bold).attrs.fontWeight, 'bold');
  assert.equal(t(plain).attrs.fontWeight, undefined);
  const right = (g) => { const [x, , w] = g.viewBox.split(' ').map(Number); return x + w; };
  assert.ok(right(bold) > right(plain), 'the fit pass reserves the bold width');
  assert.match(toSvgString({ ...GRID, texts: [{ at: [2, 2], text: 'T', bold: true, italic: true }] }), /font-style="italic" font-weight="bold">T<\/text>/);
  const fig = buildFigure({ ariaLabel: 'x.', texts: [{ at: [2, 2], text: 'N', bold: true }, { at: [1, 1], text: 'r' }] });
  assert.deepEqual(fig.els.filter((e) => e.tag === 'text').map((e) => e.attrs.fontWeight), ['bold', undefined]);
  // an auto-placed label keeps clear of a bold text by its bold box
  const placed = (bold) => buildGraph({ ...GRID, texts: [{ at: [2, 2], text: 'T', bold }] });
  assert.doesNotThrow(() => placed(true));
});

test('an italic run in an upright label: a variable among words, and beside a bold name', () => {
  assert.deepEqual(labelRuns(`${MATHIT('v')} = 600 ft/sec`), [run('v', 0, false, true), run(' = 600 ft/sec')]);
  assert.deepEqual(labelRuns(`${MATHIT('m')}${MATHBF('g')}`), [run('m', 0, false, true), run('g', 0, true)]);
  assert.deepEqual(labelRuns(`a_{${MATHIT('t')}}`), [run('a'), run('t', 1, false, true)]);
  assert.deepEqual(labelSpans(`${MATHIT('v')} = 600 ft/sec`, 14), [{ text: 'v', attrs: { fontStyle: 'italic' } }, { text: ' = 600 ft/sec', attrs: null }]);
  assert.deepEqual(labelSpans(`${MATHIT('m')}${MATHBF('g')}`, 14), [{ text: 'm', attrs: { fontStyle: 'italic' } }, { text: 'g', attrs: { fontWeight: 'bold', fontStyle: 'normal' } }]);
  assert.match(toSvgString({ ...GRID, texts: [{ at: [2, 3], text: `${MATHIT('h')} = 100 ft` }] }), /fill="currentColor"><tspan font-style="italic">h<\/tspan> = 100 ft<\/text>/);
  // the marks take no room; a run that ends the label carries the slant pad an italic label has
  close(measureTextWidth(`${MATHIT('v')} = 600`, 14), measureTextWidth('v = 600', 14));
  close(measureTextWidth(`x = ${MATHIT('v')}`, 14), measureTextWidth('x = v', 14, { italic: true }));
  for (const bad of [MATHIT(''), `${BS}mathit{v`]) assert.throws(() => buildGraph({ ...GRID, texts: [{ at: [2, 2], text: bad }] }), /never closed|is empty/, bad);
});

test('the italic correction: room between a leaning italic letter and a superscript or an upright run', () => {
  const gaps = (label, italic) => runGaps(labelRuns(label), italic);
  // 3.4's first figure: r(t) = t² i, the t italic
  assert.deepEqual(gaps(`${MATHBF('r')}(${MATHIT('t')}) = ${MATHIT('t')}^{2} ${MATHBF('i')}`), [0, 0, 0, ITALIC_UPRIGHT_GAP, 0, ITALIC_SUP_GAP, 0, 0]);
  assert.deepEqual(gaps(`${MATHIT('f')}(${MATHIT('x')})`), [0, ITALIC_UPRIGHT_GAP, 0, 0], 'f leans into its bracket; x does not');
  assert.deepEqual(gaps(`${MATHIT('m')}${MATHBF('g')}`), [0, 0], 'a letter no taller than an x leans into nothing');
  assert.deepEqual(gaps(`${MATHIT('x')}^{2} + ${MATHIT('θ')}^{2}`), [0, ITALIC_LOW_SUP_GAP, 0, 0, ITALIC_LOW_SUP_GAP], 'a raised 2 meets a small letter too');
  assert.deepEqual(gaps(`${MATHIT('t')} = 2`), [0, 0], 'a space is room enough');
  assert.deepEqual(gaps(`${MATHIT('t')}_{0}`), [0, 0], 'a subscript sits under the lean');
  // an italic label: its letters are slanted without the mark, and a bold run is upright
  assert.deepEqual(gaps('t^{2}', true), [0, ITALIC_SUP_GAP]);
  assert.deepEqual(gaps('t^{2}', false), [0, 0]);
  assert.deepEqual(gaps(`T${MATHBF('N')}`, true), [0, ITALIC_UPRIGHT_GAP]);
  // drawn as dx on the run that follows, in the label's size, and measured
  assert.deepEqual(labelSpans(`${MATHIT('t')}^{2})`, 20), [
    { text: 't', attrs: { fontStyle: 'italic' } }, { text: '2', attrs: { fontSize: '15', dx: '2', dy: '-7.6' } }, { text: ')', attrs: { dy: '7.6' } },
  ]);
  assert.deepEqual(labelSpans(`(${MATHIT('t')})`, 20), [{ text: '(', attrs: null }, { text: 't', attrs: { fontStyle: 'italic' } }, { text: ')', attrs: { dx: '1.6' } }]);
  assert.deepEqual(labelSpans('t^{2}', 20, { italic: true })[1].attrs, { fontSize: '15', dx: '2', dy: '-7.6', fontStyle: 'normal' });
  close(measureTextWidth(`${MATHIT('t')}^{2})`, 20), measureTextWidth('t)', 20) + SCRIPT_SCALE * measureTextWidth('2', 20) + 20 * ITALIC_SUP_GAP);
  close(measureTextWidth(`(${MATHIT('t')})`, 20), measureTextWidth('(t)', 20) + 20 * ITALIC_UPRIGHT_GAP);
  close(measureTextWidth('t^{2}', 20, { italic: true }) - measureTextWidth('t^{2}', 20), 20 * (ITALIC_SUP_GAP + 0.12));
  // both renderers pass the label's own style
  assert.match(toSvgString({ ...GRID, texts: [{ at: [2, 3], text: 't^{2}', italic: true, fontSize: 20 }] }), /font-style="italic">t<tspan font-size="15" dx="2" dy="-7\.6" font-style="normal">2<\/tspan>/);
  assert.match(toSvgString({ ...GRID, texts: [{ at: [2, 3], text: 't^{2}', fontSize: 20 }] }), />t<tspan font-size="15" dy="-7\.6">2<\/tspan>/);
});

// Calculus Volume 3, 4.5: the 2 of an italic x² touched the x — by the mark, whose
// correction left out the small letters, and as the character ², which had none.
test('an exponent clears an italic letter: by the mark or as a character, by \\mathit or in an italic label', () => {
  const S = 20;
  for (const ch of ['x', 'y', 'v', 'r', 'θ', 'n', 'f', 'T', '2', ')']) {
    const plain = measureTextWidth(ch, S), two = measureTextWidth('²', S), sup = SCRIPT_SCALE * measureTextWidth('2', S), end = 0.12 * S;
    const gap = 'fT'.includes(ch) ? ITALIC_SUP_GAP : ITALIC_LOW_SUP_GAP;
    const own = '2)'.includes(ch) ? 0 : gap; // in an italic label a digit and a bracket are upright, and lean into nothing
    close(measureTextWidth(`${MATHIT(ch)}^{2}`, S), plain + sup + gap * S, `${ch}^{2} by the run`);
    close(measureTextWidth(`${ch}^{2}`, S, { italic: true }), plain + sup + own * S + end, `${ch}^{2} in an italic label`);
    close(measureTextWidth(`${ch}²`, S, { italic: true }), plain + two + (own ? ITALIC_UPRIGHT_RAISED_GAP : 0) * S + end, `${ch}² in an italic label`);
    close(measureTextWidth(`${MATHIT(ch)}²`, S), plain + two + ITALIC_UPRIGHT_RAISED_GAP * S, `${ch}² after the run`);
    close(measureTextWidth(MATHIT(`${ch}²`), S), plain + two + ITALIC_RAISED_GAP * S + end, `${ch}² inside the run`);
  }
  // drawn where it is measured
  assert.deepEqual(labelSpans(`${MATHIT('x')}^{2} + 1`, S)[1], { text: '2', attrs: { fontSize: '15', dx: '2.6', dy: '-7.6' } });
  assert.deepEqual(labelSpans('x² + y² = 1', S, { italic: true }), [
    { text: 'x', attrs: null }, { text: '² + ', attrs: { dx: '2.6', fontStyle: 'normal' } }, { text: 'y', attrs: null },
    { text: '² = 1', attrs: { dx: '2.6', fontStyle: 'normal' } },
  ]);
  assert.deepEqual(labelSpans(`${MATHIT('x')}² = 1`, S)[1], { text: '² = 1', attrs: { dx: '2.6' } });
  // an upright label, a two-digit exponent, a power of nothing: as before
  assert.equal(labelSpans('x² + 1', S), null);
  assert.deepEqual(labelSpans(' ²', S, { italic: true }), [{ text: ' ²', attrs: { fontStyle: 'normal' } }]);
  assert.deepEqual(labelSpans('x¹²', S, { italic: true }), [{ text: 'x', attrs: null }, { text: '¹²', attrs: { dx: '2.6', fontStyle: 'normal' } }]);
  assert.deepEqual(runGaps(labelRuns(`${MATHIT('x')}_{0}`)), [0, 0]);
});

test('"italic": true on a texts entry of a figure prints italic and measures italic, as in a graph', () => {
  const FIG = { ariaLabel: 'x.' };
  const fig = buildFigure({ ...FIG, texts: [{ at: [2, 2], text: 'h', italic: true }, { at: [1, 1], text: 'θ', italic: true, bold: true }, { at: [3, 3], text: 'cliff' }] });
  assert.deepEqual(fig.els.filter((e) => e.tag === 'text').map((e) => [e.attrs.fontStyle, e.attrs.fontWeight]), [['italic', undefined], ['italic', 'bold'], [undefined, undefined]]);
  assert.match(toSvgString({ ...FIG, texts: [{ at: [2, 2], text: 'h', italic: true }] }, { builder: buildFigure }), /font-style="italic">h<\/text>/);
  // the fit pass reserves the slant at the right edge
  const right = (italic) => { const [x, , w] = buildFigure({ ...FIG, texts: [{ at: [4, 2], text: 'hhhhhhhhhhhhhhhhhhhh', dx: 40, italic }] }).viewBox.split(' ').map(Number); return x + w; };
  assert.ok(right(true) > right(false), `${right(true)} against ${right(false)}`);
  // a figure's texts are the figure's size: fontSize is a graph's key
  assert.throws(() => buildFigure({ ...FIG, texts: [{ at: [2, 2], text: 'h', fontSize: 30 }] }), /texts\[0\]: unknown key "fontSize" \(a figure's texts are the figure's size/);
});

const TOOL = new URL('./check-figure-overlaps.mjs', import.meta.url).pathname;
function check(spec, kind = 'graph') {
  const dir = mkdtempSync(join(tmpdir(), 'figlabel-'));
  const file = join(dir, 'page.md');
  writeFileSync(file, `---\ntitle: T\n---\n\n{{< apfigure kind="${kind}" >}}\n${JSON.stringify(spec)}\n{{< /apfigure >}}\n`);
  try {
    return { code: 0, out: execFileSync(process.execPath, [TOOL, file], { encoding: 'utf8' }) };
  } catch (e) {
    return { code: e.status, out: `${e.stdout}${e.stderr}` };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test('the readability gate reads a marked label at its drawn width and reach', () => {
  // at 60px "a_{N}" ends 65.9px right of its anchor and the two letters side by side 76.7px; the segment stands 70px right
  const beside = (text) => check({ ...OFF, segments: [{ from: [3.75, 1], to: [3.75, 5] }], texts: [{ at: [2, 3], text, fontSize: 60 }] });
  assert.equal(beside('a_{N}').code, 0, beside('a_{N}').out);
  assert.equal(beside('aN').code, 1, 'the unmarked pair reaches the segment');
  // a segment 18px under the baseline: clear of "a" (12px), through the subscript (24px)
  const under = (text) => check({ ...OFF, segments: [{ from: [1, 2.55], to: [4, 2.55] }], texts: [{ at: [2, 3], text, fontSize: 60 }] });
  assert.equal(under('a').code, 0, under('a').out);
  assert.equal(under('a_{N}').code, 1, 'the subscript hangs into the segment');
  // ten capitals at 40px: 244.4px, bold 256.6px; the segment stands 250px right
  const bold = (b) => check({ ...OFF, segments: [{ from: [7.25, 1.5], to: [7.25, 5] }], texts: [{ at: [1, 3], text: 'TTTTTTTTTT', fontSize: 40, bold: b }] });
  assert.equal(bold(false).code, 0, bold(false).out);
  assert.equal(bold(true).code, 1, 'ten bold capitals reach the segment');
  // an italic text of a figure is read with its slant: "l" at the figure's size ends 1.56px sooner upright
  const slant = (italic) => check({ ariaLabel: 'x.', unit: 100, maxWidth: 800, segments: [{ from: [2, 1], to: [2, 3] }], texts: [{ at: [2, 2], text: 'llllllllll', dx: -30, italic }] }, 'figure');
  assert.match(slant(false).out, /1 spec-first figure\(s\) checked: 1 clean/);
  assert.match(slant(true).out, /1 spec-first figure\(s\) checked: 0 clean, 0 with real overlaps, 1 with only/, 'the slant grazes the segment');
});

// A stacked fraction (December 22, 2026, Calculus Volume 3, 4.5's tree diagrams).
const FRAC = (a, b) => `${BS}frac{${a}}{${b}}`;

test('a fraction is cut out of its line, with the other marks left in its parts', () => {
  assert.deepEqual(splitFractions(`z = ${FRAC('a_{1}', 'b')} + 1`), [{ text: 'z = ' }, { num: 'a_{1}', den: 'b' }, { text: ' + 1' }]);
  assert.deepEqual(splitFractions(`${FRAC('∂z', '∂x')}${FRAC('dx', 'dt')}`), [{ num: '∂z', den: '∂x' }, { num: 'dx', den: 'dt' }]);
  assert.deepEqual(splitFractions('a/b'), [{ text: 'a/b' }]);
  assert.equal(hasLabelMarkup(FRAC('a', 'b')), true);
  assert.equal(hasLabelMarkup(`${BS}frac12`), false, 'the braces are required');
});

test('a malformed fraction is refused by every builder, and a prefix still measures', () => {
  const FIG = { ariaLabel: 'x.' };
  for (const [text, why] of [
    [`${BS}frac{a}`, /needs a denominator/], [`${BS}frac{a} {b}`, /needs a denominator/], [`${BS}frac{a}{b`, /never closed/], [`${BS}frac{a`, /never closed/],
    [FRAC('', 'b'), /empty numerator or denominator/], [FRAC('a', ' '), /empty numerator or denominator/], [FRAC(FRAC('a', 'b'), 'c'), /does not nest/],
    [`x_{${FRAC('a', 'b')}}`, /not inside a script/], [MATHBF(FRAC('a', 'b')), /not inside a script/], [FRAC('a_{}', 'b'), /empty/],
  ]) {
    assert.throws(() => buildFigure({ ...FIG, texts: [{ at: [1, 1], text }] }), why, text);
    assert.throws(() => buildGraph({ ...GRID, texts: [{ at: [1, 1], text }] }), why, text);
    assert.throws(() => buildSpace({ ariaLabel: 'x.', texts: [{ at: [1, 1, 1], text }] }), why, text);
    assert.ok(Number.isFinite(measureTextWidth(text, 10)), text);
  }
  assert.throws(() => buildFigure({ ...FIG, texts: [{ at: [1, 1], text: FRAC('|a|', 'b') }] }), /inside a .frac is not drawn/);
  assert.ok(buildFigure({ ...FIG, texts: [{ at: [1, 1], text: `|${FRAC('a', 'b')}|` }] }).els.filter((e) => e.tag === 'rect').length === 2, 'bars around one are');
});

test('a fraction is as wide as its wider part and reaches over and under its line, in every box', () => {
  const S = 20, part = (t, opts) => measureTextWidth(t, S * FRAC_SCALE, opts);
  const around = 2 * (FRAC_OVERHANG + FRAC_SIDE) * S;
  close(measureTextWidth(FRAC('dx', 'dtt'), S), Math.max(part('dx'), part('dtt')) + around);
  close(measureTextWidth(`a = ${FRAC('m', 'i')} b`, S), measureTextWidth('a = ', S) + part('m') + around + measureTextWidth(' b', S));
  close(measureTextWidth(FRAC('m', 'i'), S, { bold: true }), part('m', { bold: true }) + around);
  close(measureTextWidth(FRAC('m', 'i'), 3 * S), 3 * measureTextWidth(FRAC('m', 'i'), S), 'it scales with the label');
  const [up, down] = scriptReach(FRAC('a', 'b'), 0.72, 0.2);
  const [numY, denY] = fractionBaselines({ num: 'a', den: 'b' });
  close(up, -numY + 0.72 * FRAC_SCALE); close(down, denY + 0.2 * FRAC_SCALE);
  // the parts clear the bar, a script in one of them included
  assert.ok(-numY - 0.2 * FRAC_SCALE > FRAC_AXIS + FRAC_BAR / 2 && denY - 0.72 * FRAC_SCALE > -FRAC_AXIS + FRAC_BAR / 2);
  assert.ok(fractionBaselines({ num: 'a_{1}', den: 'b' })[0] < numY && fractionBaselines({ num: 'a', den: 'b^{2}' })[1] > denY);
  const box = textBox({ text: FRAC('a', 'b'), size: S, x: 100, y: 50, anchor: 'end' });
  close(box[1], 50 - up * S); close(box[3], 50 + down * S); close(box[0], 100 - measureTextWidth(FRAC('a', 'b'), S));
  const fit = fitTextBox({ x: 100, y: 50, text: FRAC('a', 'b'), fontSize: S });
  assert.ok(fit[1] < box[1] && fit[3] > box[3]);
});

test('a fraction is drawn as its two lines centred on a bar, in both renderers', () => {
  const FIG = { ariaLabel: 'x.', unit: 40 };
  const spec = { ...FIG, texts: [{ at: [2, 2], text: `z = ${FRAC('∂z', 'x_{0}')}${FRAC('dx', 'dt')}`, anchor: 'middle', italic: true }] };
  const built = buildFigure(spec);
  assert.equal(built.els.filter((e) => e.tag === 'text').length, 1, 'the flat list keeps one label');
  const nodes = figureNodes(built, 'k');
  const texts = nodes.filter((n) => n.tag === 'text'), bars = nodes.filter((n) => n.tag === 'rect');
  assert.deepEqual(texts.map((t) => t.text), ['z =\u00a0', '∂z', 'x_{0}', 'dx', 'dt'], 'a space at an end is held');
  assert.equal(bars.length, 2);
  const size = Number(built.els.find((e) => e.tag === 'text').attrs.fontSize);
  for (const k of [0, 1]) {
    const [num, den] = texts.slice(1 + 2 * k, 3 + 2 * k), bar = bars[k].attrs;
    assert.equal(num.attrs.x, den.attrs.x);
    assert.equal(num.attrs.textAnchor, 'middle');
    assert.equal(num.attrs.fontStyle, 'italic');
    assert.equal(num.attrs.fontSize, String(+(size * FRAC_SCALE).toFixed(2)));
    assert.ok(+num.attrs.y < +bar.y && +den.attrs.y > +bar.y + +bar.height);
    const half = measureTextWidth(num.text, size * FRAC_SCALE) / 2;
    assert.ok(+num.attrs.x - half > +bar.x && +num.attrs.x + half < +bar.x + +bar.width, 'the bar covers the part');
  }
  assert.ok(+bars[1].attrs.x > +bars[0].attrs.x + +bars[0].attrs.width, 'two fractions, two bars');
  const svg = toSvgString(spec, { builder: buildFigure });
  assert.doesNotMatch(svg, /frac/);
  assert.equal((svg.match(/<rect/g) ?? []).length, 2);
  // a figure with no fraction gets its own list back
  const plain = buildFigure({ ...FIG, texts: [{ at: [2, 2], text: 'a_{N}' }] });
  assert.equal(figureNodes(plain, 'k'), plain.els);
  // a lettered tick on a knocked-out axis: the halo copy is a fraction too
  const tick = toSvgString({ ...GRID, tickLabels: true, xMarks: [{ at: 1.5, label: FRAC('π', '2') }] });
  assert.doesNotMatch(tick, /frac/);
});

test('a label the engine places clears its point with the fraction\'s own reach', () => {
  const box = (el) => textBox({ text: el.text, size: Number(el.attrs.fontSize), x: +el.attrs.x, y: +el.attrs.y, anchor: el.attrs.textAnchor });
  const at = (labelSide) => {
    const els = buildGraph({ ...OFF, points: [{ at: [4, 3], label: FRAC('a', 'b'), labelSide }] }).els;
    return [box(els.find((e) => e.text?.includes('frac'))), +els.find((e) => e.tag === 'circle').attrs.cy];
  };
  const [n, cn] = at('n'), [s, cs] = at('s');
  assert.ok(n[3] < cn - 5, `above: ${n[3]} against ${cn}`);
  assert.ok(s[1] > cs + 5, `below: ${s[1]} against ${cs}`);
  // a lettered tick hangs under its axis
  const g = buildGraph({ ...GRID, xMin: -1, yMin: -1, xMarks: [{ at: 2, label: FRAC('π', '2') }, { at: 4, label: '2', italic: false }] });
  const tick = g.els.find((e) => e.text?.includes('frac')), plain = g.els.find((e) => e.text === '2');
  assert.ok(Math.abs(box(tick)[1] - box(plain)[1]) < 0.05, 'the numerator starts where a plain tick label does');
});

test('the readability gate reads a fraction at its height and width', () => {
  const FIG = { ariaLabel: 'x.', unit: 100, maxWidth: 800 };
  // a stroke 12 px over the baseline of a 13px label: over "x", through a numerator
  const over = (text) => check({ ...FIG, segments: [{ from: [1, 2.12], to: [3, 2.12] }], texts: [{ at: [2, 2], text }] }, 'figure');
  assert.match(over('x').out, /1 clean/, over('x').out);
  assert.doesNotMatch(over(FRAC('∂z', '∂x')).out, /1 spec-first figure\(s\) checked: 1 clean/);
});

test('the lints read a marked label: it is accepted, and a hand-set axis name is still refused', () => {
  const page = (json) => `{{< apfigure kind="graph" >}}\n${json}\n{{< /apfigure >}}`;
  const errors = (json) => lintHugo(page(json), 'content/math/book/01-chapter/01-section.md').errors;
  const BARE = '"ariaLabel":"A curve.","xMin":-2,"xMax":6,"yMin":-1,"yMax":7,"unit":26,"grid":false';
  assert.deepEqual(errors(`{${BARE},"texts":[{"at":[2,3],"text":"a_{N}"},{"at":[3,4],"text":"V_x = V_{0x}"},{"at":[4,5],"text":"a_{${BS}${BS}mathbf{T}}","bold":true}]}`), []);
  for (const name of ['x_{0}', 'x_0', 'x_{N}']) {
    const hit = errors(`{${BARE},"points":[{"at":[2,3],"open":true}],"texts":[{"at":[2,-0.45],"text":"${name}","anchor":"middle"}]}`).filter((e) => e.includes('figure-axis-letter'));
    assert.equal(hit.length, 1, name);
  }
});

test('figure-split-subscript: a subscript set as a second texts entry is refused', () => {
  const page = (json, kind = 'graph') => `{{< apfigure kind="${kind}" >}}\n${json}\n{{< /apfigure >}}`;
  const split = (json, kind) => lintHugo(page(json, kind), 'content/math/book/01-chapter/01-section.md').errors.filter((e) => e.includes('figure-split-subscript'));
  const BARE = '"ariaLabel":"A curve.","xMin":-2,"xMax":6,"yMin":-1,"yMax":7,"unit":26,"grid":false';
  // 3.4 as first drawn: a_t, and V_x = V_0x in four entries
  const one = split(`{${BARE},"texts":[{"at":[2.52,1.13],"text":"a","fontSize":14},{"at":[2.52,1.13],"text":"t","fontSize":11,"dx":9.2,"dy":4}]}`);
  assert.equal(one.length, 1, one.join('; '));
  assert.match(one[0], /the texts entry "t" is set as a subscript of "a" by hand .* write one entry with the label mark, \{"text":"a_\{t\}"\}/);
  assert.equal(split(`{${BARE},"texts":[{"at":[1.95,1.85],"text":"V","fontSize":14},{"at":[1.95,1.85],"text":"x","fontSize":11,"dx":10.8,"dy":4},{"at":[1.95,1.85],"text":"= V","fontSize":14,"dx":20.6},{"at":[1.95,1.85],"text":"0x","fontSize":11,"dx":44.1,"dy":4}]}`).length, 2);
  // the base at the default size
  assert.equal(split(`{${BARE},"texts":[{"at":[2,3],"text":"v"},{"at":[2,3],"text":"0","fontSize":10,"dx":8,"dy":3}]}`).length, 1);
  // the mark; two lines of a caption at one point; a smaller note beside a label at another point
  assert.deepEqual(split(`{${BARE},"texts":[{"at":[2.52,1.13],"text":"a_{t}","fontSize":14}]}`), []);
  assert.deepEqual(split(`{${BARE},"texts":[{"at":[2,3],"text":"Constant horizontal velocity;"},{"at":[2,3],"text":"constant vertical acceleration","dy":16}]}`), []);
  assert.deepEqual(split(`{${BARE},"texts":[{"at":[2,3],"text":"A","fontSize":14},{"at":[2,3],"text":"(2, 3)","fontSize":11,"dx":12,"dy":4},{"at":[4,3],"text":"t","fontSize":11,"dx":9,"dy":4}]}`), []);
  // Calculus Volume 2, 6.4's pendulum as it stood: "max" at its own `at`, where "θ = −θ" ends, 0.06 lower, no dx or dy
  const PEND = '"ariaLabel":"A pendulum.","unit":64,"circles":[{"at":[-2.2808,-5.0048],"r":0.336},{"at":[2.2808,-5.0048],"r":0.336}]';
  const pair = split(`{${PEND},"texts":[{"at":[-2.2,-5.68],"text":"θ = −θ","anchor":"end"},{"at":[-2.19,-5.74],"text":"max","anchor":"start","fontSize":7},{"at":[2.62,-5.68],"text":"θ = θ","anchor":"end"},{"at":[2.63,-5.74],"text":"max","anchor":"start","fontSize":7}]}`, 'figure');
  assert.equal(pair.length, 2, pair.join('; '));
  assert.match(pair[0], /the texts entry "max" \(fontSize 7\) starts where "θ = −θ" ends, a subscript set by hand — write one entry with the label mark, \{"text":"θ = −θ_\{max\}"\}/);
  // the base start-anchored, in a graph
  assert.equal(split(`{${BARE},"texts":[{"at":[2,3],"text":"v"},{"at":[2.27,2.9],"text":"0","fontSize":9}]}`).length, 1);
  // as it stands now; a small note a word away; a small label on another line
  assert.deepEqual(split(`{${PEND},"texts":[{"at":[-1.88,-5.68],"text":"${BS}${BS}mathit{θ} = −${BS}${BS}mathit{θ}_{max}","anchor":"end"}]}`, 'figure'), []);
  assert.deepEqual(split(`{${BARE},"texts":[{"at":[2,3],"text":"v"},{"at":[3,2.9],"text":"0","fontSize":9}]}`), []);
  assert.deepEqual(split(`{${BARE},"texts":[{"at":[2,3],"text":"v"},{"at":[2.27,2],"text":"0","fontSize":9}]}`), []);
});

// Calculus Volume 3, 6.2 (December 23, 2026): "italic": true slanted the Δ, the
// subscript 1 of Δs₁, and every bracket. Set mathematics slants the letters alone.
test('in an italic label only the letters slant: every other class stands upright, in the base and in the scripts', () => {
  const S = 20;
  const spans = (label) => labelSpans(label, S, { italic: true }) ?? [{ text: label, attrs: null }];
  const upright = (label) => spans(label).filter((s) => s.attrs?.fontStyle === 'normal').map((s) => s.text.trim());
  const slanted = (label) => spans(label).filter((s) => s.attrs?.fontStyle !== 'normal').map((s) => s.text.trim());
  const cases = {
    'digits and capital Greek': [['Δs_{1}', ['Δ', '1']], ['N = 1,000', ['= 1,000']], ['C₁ + Σa_{Ω}', ['₁ + Σ', 'Ω']], ['f⁻¹', ['⁻¹']]],
    'brackets and bars': [['f(x)', ['(', ')']], ['[a, b)', ['[', ',', ')']], ['⟨a, b⟩', ['⟨', ',', '⟩']], ['{t | t > 0}', ['{', '|', '> 0}']]],
    'operators and relations': [['a + b', ['+']], ['x − y', ['−']], ['a = b', ['=']], ['a < b', ['<']], ['a > b', ['>']], ['a · b × c', ['·', '×']], ['l/w', ['/']], ['L ≤ R', ['≤']], ['P_{i−1}^{*}', ['−1', '*']], ['∇f', ['∇']], ['√x', ['√']]],
    'commas and primes': [['x, y', [',']], ['f′', ['′']], ['r″', ['″']], ["g'", ["'"]]],
    'function names': [['ln x', ['ln']], ['2sin(4x)', ['2sin(4', ')']], ['y = cos θ', ['= cos']], ['arctan x', ['arctan']]],
  };
  for (const [name, list] of Object.entries(cases)) for (const [label, want] of list) assert.deepEqual(upright(label), want, `${name}: ${label}`);
  // letters, small Greek, ∂, and plain words: the engine cannot tell a word from a product, and leaves both slanted
  for (const label of ['x', 'PQ', 'xSF', 'θ', '∂z', 'dx', 'Curve', 'Slope of', 'cost', 'since', 'Farmer’s cost', 'xₙ']) assert.deepEqual(slanted(label), [label], label);
  assert.equal(labelSpans('Slope of', S, { italic: true }), null, 'a label of letters alone is written as before');
  assert.deepEqual(slanted('Price (p)'), ['Price', 'p']);
  assert.deepEqual(upright(MATHIT('Δ2)')), [], 'a \\mathit run is the author’s word');
  assert.equal(labelSpans('f(x) = 2', S), null, 'an upright label is untouched');
  // the room a leaning letter needs, and none where nothing meets the lean
  const dx = (label, k = 1) => spans(label)[k].attrs?.dx;
  assert.equal(dx('f(x)'), '1.6'); assert.equal(dx('x(t)'), undefined);
  assert.equal(dx('f′'), '2'); assert.equal(dx('x′'), '1'); assert.equal(dx('π/2'), '2');
  for (const label of ['P₁', 'C_{1}', 'P, Q', 'P+Q']) assert.equal(dx(label), undefined, label);
  // measured where it is drawn
  close(measureTextWidth('f(x)', S, { italic: true }), measureTextWidth('f(x)', S) + (ITALIC_UPRIGHT_GAP + 0.12) * S);
  // a fraction's parts, and a mark on an axis
  assert.match(toSvgString({ ...GRID, texts: [{ at: [2, 2], text: FRAC('Δy', 'Δx'), italic: true }] }), /font-style="normal">Δ<\/tspan>y<\/text>/);
  assert.match(toSvgString({ ...GRID, xMarks: [{ at: 2, label: 'x_{0}' }] }), />x<tspan font-size="[\d.]+" dy="[\d.]+" font-style="normal">0<\/tspan>/);
});

test('a bar in an italic label is the drawn bar, clear of a leaning letter; beside an unmeasured character it is the font’s own', () => {
  const rects = (text, italic) => buildGraph({ ...GRID, texts: [{ at: [1, 2], text, italic, fontSize: 20 }] }).els.filter((e) => e.tag === 'rect').map((e) => +e.attrs.x);
  const [up, it] = [rects('|x|', false), rects('|x|', true)];
  assert.equal(it.length, 2);
  it.forEach((x, k) => close(x, up[k], 0.02));
  assert.ok(rects('|f|', true)[1] - rects('|f|', false)[1] > 1, 'room after a slanted f');
  assert.equal(rects('|z₂ − z₁|', true).length, 0);
});
