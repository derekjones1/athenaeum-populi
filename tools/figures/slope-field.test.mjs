// The slope field (direction field) of y′ = f(x, y) and the solution curves
// drawn through it — buildGraph's `slopeField` (Calculus Volume 2, Chapter 4,
// December 21, 2026). Three things are pinned here: the expression reader
// (page content is never evaluated as code, and a spelling that reads two
// ways is refused), the geometry of the field (the tangent in SCREEN space,
// one drawn length, vertical at a pole, nothing where f is undefined), and
// the solution curve (the same f, integrated to within a small fraction of
// a pixel of the exact solution, ended cleanly at an edge, a pole, or the
// end of f's domain).

import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildGraph, toSvgString } from '../../assets/js/lib/math/graph-core.mjs';
import { compileFieldExpression, traceSolution } from '../../assets/js/lib/math/slope-field.mjs';
import { lintHugo } from '../lint/lints.mjs';

const GRID = { xMin: -5, xMax: 5, yMin: -5, yMax: 5, unit: 20 };
const at = ([x, y]) => [126 + x * 20, 126 - y * 20]; // GRID's px map
const FIELD = { f: '3x+2y-4', xStep: 1, yStep: 1 };

/** the field strokes of a spec, in lattice order: the 1px lines its graph
    has that the same graph without the field (axes, ticks) does not */
const elKey = (e) => JSON.stringify([e.tag, e.attrs, e.text]);
function fieldLines(spec) {
  const { slopeField, ...rest } = spec;
  const base = new Set(buildGraph(rest).els.map(elKey));
  return buildGraph(spec).els
    .filter((e) => e.tag === 'line' && e.attrs.strokeWidth === '1' && !e.attrs.opacity && !e.attrs.strokeDasharray && !base.has(elKey(e)))
    .map((e) => [[+e.attrs.x1, +e.attrs.y1], [+e.attrs.x2, +e.attrs.y2]]);
}
const curves = (out) => out.els.filter((e) => e.tag === 'polyline')
  .map((e) => e.attrs.points.split(' ').map((p) => p.split(',').map(Number)));
const close = (a, b, tol, message) => assert.ok(Math.abs(a - b) <= tol, `${message ?? ''} ${a} vs ${b} (±${tol})`);

// --- the expression reader ---------------------------------------------------

test('slope field f: the right-hand sides of Calculus Volume 2 chapter 4 read as written', () => {
  const cases = [
    ['3x+2y-4', 1, 2, 3],
    ['(x-3)(y^2-4)', 1, 3, -10],
    ['y^2-2y', 0, 3, 3],
    ['-2y', 9, 1.5, -3],
    ['x/y', 3, 2, 1.5],
    ['x^2-y^2', 3, 2, 5],
    ['-x^2', 3, 0, -9], // a leading sign applies to the power
    ['2^-x', 1, 0, 0.5],
    ['2^3^2', 0, 0, 512], // ^ associates to the right
    ['sin(x)cos(y)', Math.PI / 2, 0, 1],
    ['2sin(x)', Math.PI / 6, 0, 1],
    ['tan(x)', Math.PI / 4, 0, 1],
    ['sqrt(y)', 0, 9, 3],
    ['ln(x)', Math.E, 0, 1],
    ['e^{-x}', 1, 0, Math.exp(-1)],
    ['e^(-x)', 1, 0, Math.exp(-1)],
    ['exp(-x)*y', 1, 2, 2 * Math.exp(-1)],
    ['x e^y', 2, 1, 2 * Math.E],
    ['pi x', 2, 0, 2 * Math.PI],
    ['πx', 2, 0, 2 * Math.PI],
    ['0.2y(1-y/10)', 0, 5, 0.5], // logistic
    ['-0.5y(1-y/4)(1-y/10)', 0, 2, -0.4], // threshold
    ['3x + 2y − 4', 1, 2, 3], // the minus sign U+2212
    ['2·x×y', 2, 3, 12],
    ['(1/2)x', 4, 0, 2],
    ['1/(2x)', 4, 0, 0.125],
    ['x/2*y', 4, 3, 6], // explicit operators run left to right
    ['abs(x)-cbrt(y)', -3, 8, 1],
  ];
  for (const [src, x, y, want] of cases) close(compileFieldExpression(src)(x, y), want, 1e-12, src);
});

test('slope field f: vars rename the two variables, independent first', () => {
  assert.equal(compileFieldExpression('-0.4(T-72)', ['t', 'T'])(3, 82), -4);
  assert.equal(compileFieldExpression('0.5P(1-P/1000)', ['t', 'P'])(0, 500), 125);
  assert.equal(compileFieldExpression('t-P', ['t', 'P'])(5, 2), 3);
  for (const vars of [['x'], ['x', 'x'], ['t', 'e'], ['xy', 'z'], 'ty', ['1', 'y']]) {
    assert.throws(() => compileFieldExpression('1', vars), /vars must be two different single letters/, JSON.stringify(vars));
  }
  // x is not a variable once vars names others
  assert.throws(() => compileFieldExpression('x+P', ['t', 'P']), /unknown name "x"/);
});

test('slope field f: IEEE values carry the mathematics — NaN undefined, ±Infinity a pole', () => {
  assert.ok(Number.isNaN(compileFieldExpression('sqrt(y)')(0, -1)));
  assert.ok(Number.isNaN(compileFieldExpression('ln(x)')(-1, 0)));
  assert.ok(Number.isNaN(compileFieldExpression('x/y')(0, 0)));
  assert.equal(compileFieldExpression('x/y')(2, 0), Infinity);
  assert.equal(compileFieldExpression('x/y')(-2, 0), -Infinity);
});

test('slope field f: a spelling that reads two ways, or is not in the form, is refused with the reason', () => {
  const refused = [
    ['1/2x', /after a division.*write \(a\/b\)c or a\/\(bc\)/],
    ['x/2(y-1)', /after a division/],
    ['e^2x', /after an exponent.*write e\^\(2x\) or e\^2\*x/],
    ['x^2y', /after an exponent/],
    ['-x^2y', /after an exponent/],
    ['e^-x y', /after an exponent/],
    ['log(x)', /log is not read/],
    ['\\sin(x)', /TeX control word/],
    ['sin x', /sin at character 1 needs its argument in parentheses/],
    ['sinx', /unknown name "sinx"/],
    ['x+z', /unknown name "z" at character 3/],
    ['2 3', /no operator between/],
    ['x2', /no operator between/],
    ['(x+1', /never closed/],
    ['{x+1)', /is closed by \)/],
    ['x+1)', /unexpected "\)"/],
    ['x+', /the expression ends/],
    ['x**y', /unexpected "\*"/],
    ['x;y', /unexpected character ";"/],
    ['x=y', /unexpected character "="/],
    ['', /non-empty string/],
    ['   ', /non-empty string/],
    ['x+'.repeat(120) + 'x', /longer than 200 characters/],
  ];
  for (const [src, pattern] of refused) assert.throws(() => compileFieldExpression(src), pattern, src);
  for (const notText of [undefined, null, 3, ['x'], { f: 'x' }]) {
    assert.throws(() => compileFieldExpression(notText), /non-empty string/);
  }
});

test('slope field f: the expression is parsed, never evaluated as code', () => {
  // nothing outside the closed list of names resolves — no globals, no members
  for (const src of ['constructor', 'globalThis', 'process.exit(1)', 'x.y', 'x[0]', '(function(){})()', 'x=>y', '`x`', '"x"']) {
    assert.throws(() => compileFieldExpression(src), Error, src);
  }
  // and the two engine files do not contain an evaluator to reach for
  for (const file of ['slope-field.mjs', 'graph-core.mjs']) {
    const source = readFileSync(new URL(`../../assets/js/lib/math/${file}`, import.meta.url), 'utf8')
      .replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
    assert.doesNotMatch(source, /\beval\s*\(|new\s+Function\b|\bFunction\s*\(/, file);
  }
});

// --- the field ----------------------------------------------------------------

test('slope field: one stroke per lattice point, centred on it, along the slope, all one length', () => {
  const strokes = fieldLines({ ...GRID, slopeField: { ...FIELD, xFrom: -4, xTo: 4, yFrom: -4, yTo: 4, length: 12 } });
  assert.equal(strokes.length, 81);
  const f = (x, y) => 3 * x + 2 * y - 4;
  let n = 0;
  for (let y = -4; y <= 4; y++) {
    for (let x = -4; x <= 4; x++) {
      const [a, b] = strokes[n++], c = at([x, y]);
      close((a[0] + b[0]) / 2, c[0], 0.11, `centre x at (${x}, ${y})`);
      close((a[1] + b[1]) / 2, c[1], 0.11, `centre y at (${x}, ${y})`);
      close(Math.hypot(b[0] - a[0], b[1] - a[1]), 12, 0.15, `length at (${x}, ${y})`);
      // px y runs down: the stroke's direction is (1, −f) up to rounding to 0.1px
      const want = Math.atan2(-f(x, y), 1), got = Math.atan2(b[1] - a[1], b[0] - a[0]);
      close(got, want, 0.02, `angle at (${x}, ${y})`);
    }
  }
  // (0, 2) is on 3x + 2y = 4: the stroke there is horizontal
  const flat = strokes[6 * 9 + 4];
  assert.equal(flat[0][1], flat[1][1]);
});

test('slope field: the default lattice is the multiples of the step inside the window; the default length is 0.6 of the smaller spacing', () => {
  const strokes = fieldLines({ xMin: -2.5, xMax: 2.25, yMin: -1.5, yMax: 1.5, unit: 40, slopeField: { f: '0', xStep: 0.5, yStep: 1 } });
  assert.equal(strokes.length, 10 * 3); // x = −2.5 … 2, y = −1, 0, 1
  for (const [a, b] of strokes) close(b[0] - a[0], 0.6 * 20, 0.11, 'default length');
});

test('slope field: the tangent is true on screen under unequal axis units', () => {
  // slope 10 in math units on axes of 30 px and 2 px per unit is a screen slope of 2/3
  const strokes = fieldLines({ xMin: 0, xMax: 4, yMin: 0, yMax: 100, xUnit: 30, yUnit: 2, grid: false, slopeField: { f: '10', xStep: 1, yStep: 50, xFrom: 1, xTo: 3, yFrom: 50, yTo: 50, length: 30 } });
  assert.equal(strokes.length, 3);
  for (const [a, b] of strokes) {
    close((a[1] - b[1]) / (b[0] - a[0]), 2 / 3, 0.01, 'screen slope');
    close(Math.hypot(b[0] - a[0], b[1] - a[1]), 30, 0.15, 'length');
  }
});

test('slope field: vertical at a pole, omitted where f is undefined', () => {
  const strokes = fieldLines({ ...GRID, slopeField: { f: 'x/y', xStep: 1, yStep: 1, xFrom: -2, xTo: 2, yFrom: 0, yTo: 0, length: 10 } });
  assert.equal(strokes.length, 4); // (0, 0) is 0/0: nothing is drawn there
  for (const [a, b] of strokes) {
    assert.equal(a[0], b[0], 'vertical');
    close(Math.abs(b[1] - a[1]), 10, 0.01, 'full length');
  }
  assert.deepEqual(strokes.map(([a]) => a[0]), [-2, -1, 1, 2].map((x) => at([x, 0])[0]));
  // √y below the axis: the lower half of the lattice is empty
  const half = fieldLines({ ...GRID, slopeField: { f: 'sqrt(y)', xStep: 1, yStep: 1, xFrom: -1, xTo: 1, yFrom: -2, yTo: 2 } });
  assert.equal(half.length, 3 * 3);
});

test('slope field: a lattice point meant to sit on an axis does (no 0.1 + 0.2 drift)', () => {
  // y runs −0.3 … 0.3 by 0.1: the fourth value must be 0 exactly, so x/y is a pole there
  const onAxis = fieldLines({ xMin: -1, xMax: 1, yMin: -1, yMax: 1, unit: 100, slopeField: { f: 'x/y', xStep: 1, yStep: 0.1, xFrom: 1, xTo: 1, yFrom: -0.3, yTo: 0.3, length: 6 } })[3];
  assert.equal(onAxis[0][0], onAxis[1][0], 'the stroke on y = 0 is vertical');
});

test('slope field: arrows add a small head at the end of increasing x, and none on a vertical stroke', () => {
  const heads = (out) => out.els.filter((e) => e.tag === 'polygon' && e.attrs.fill === 'currentColor' && !e.attrs.opacity)
    .map((e) => e.attrs.points.split(' ').map((p) => p.split(',').map(Number)));
  const spec = { ...GRID, xAxis: true, slopeField: { f: 'x/y', xStep: 1, yStep: 1, xFrom: 1, xTo: 2, yFrom: 0, yTo: 1, length: 14, arrows: true } };
  const out = buildGraph(spec);
  // the four axis arrowheads, then one per finite-slope stroke: (1, 1) and (2, 1)
  const fieldHeads = heads(out).filter((tri) => Math.hypot(tri[1][0] - tri[2][0], tri[1][1] - tri[2][1]) < 6);
  assert.equal(fieldHeads.length, 2);
  for (const [tip, w1, w2] of fieldHeads) {
    const base = [(w1[0] + w2[0]) / 2, (w1[1] + w2[1]) / 2];
    assert.ok(tip[0] > base[0], 'the head points toward increasing x');
    assert.ok(tip[1] < base[1], 'and up the screen where the slope is positive');
    close(Math.hypot(tip[0] - base[0], tip[1] - base[1]), 6, 0.15, 'head length');
  }
  assert.equal(fieldLines(spec).length, 4);
  // no arrows by default
  const plain = buildGraph({ ...spec, slopeField: { ...spec.slopeField, arrows: false } });
  assert.equal(heads(plain).length, heads(buildGraph(GRID)).length);
});

test('slope field: strokes paint over the axes and under lines, curves, and points', () => {
  const out = buildGraph({ ...GRID, slopeField: FIELD, lines: [{ y: 2 }], points: [{ at: [1, 1] }] });
  const first = out.els.findIndex((e) => e.tag === 'line' && e.attrs.strokeWidth === '1' && !e.attrs.opacity && e.attrs.x1 !== e.attrs.x2 && e.attrs.y1 !== e.attrs.y2);
  const line = out.els.findIndex((e) => e.tag === 'line' && e.attrs.strokeWidth === '1.8');
  const dot = out.els.findIndex((e) => e.tag === 'circle');
  assert.ok(first > 0 && first < line && line < dot, `${first} < ${line} < ${dot}`);
});

test('slope field: a stroke a label or texts box would print across is left out whole', () => {
  const inside = { ...FIELD, xFrom: -4, xTo: 4, yFrom: -4, yTo: 4 };
  const before = fieldLines({ ...GRID, slopeField: inside });
  const after = fieldLines({ ...GRID, slopeField: inside, texts: [{ at: [-3.4, 2.9], text: 'y′ = 3x + 2y − 4' }] });
  assert.equal(before.length, 81);
  assert.ok(after.length < before.length && after.length > before.length - 12, `${after.length} of ${before.length}`);
  // every stroke that survives is one of the bare field's, untouched
  const key = (s) => JSON.stringify(s);
  const all = new Set(before.map(key));
  for (const s of after) assert.ok(all.has(key(s)));
  // an axis letter is label ink too: on a lattice that reaches the window's
  // edge, the strokes at (5, 0) and (0, 5) would run into the x and the y
  assert.equal(fieldLines({ ...GRID, slopeField: FIELD }).length, 121 - 2);
});

test('slope field: the readability gate passes a labelled field', () => {
  const dir = mkdtempSync(join(tmpdir(), 'slopefield-'));
  const file = join(dir, 'page.md');
  const spec = {
    ariaLabel: 'A direction field with one solution.', xMin: -3, xMax: 3, yMin: -2, yMax: 4, unit: 30, tickLabels: true, tickStep: 1,
    slopeField: { f: 'y^2-2y', xStep: 0.5, yStep: 0.5, solutions: [{ through: [0, 1], point: { label: '(0, 1)' } }] },
    texts: [{ at: [1.2, 2.3], text: 'y = 2' }],
  };
  writeFileSync(file, `---\ntitle: T\n---\n\n{{< apfigure kind="graph" >}}\n${JSON.stringify(spec)}\n{{< /apfigure >}}\n`);
  try {
    const out = execFileSync(process.execPath, [new URL('./check-figure-overlaps.mjs', import.meta.url).pathname, file], { encoding: 'utf8' });
    assert.match(out, /0 with real overlaps/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('slope field: malformed entries throw a clear error', () => {
  const field = (entry) => () => buildGraph({ ...GRID, slopeField: entry });
  assert.throws(field([FIELD]), /slopeField must be an object/);
  assert.throws(field('3x'), /slopeField must be an object/);
  assert.throws(field({ xStep: 1, yStep: 1 }), /slopeField needs f, the right-hand side/);
  assert.throws(field({ ...FIELD, f: '3x+2z' }), /slopeField f "3x\+2z" cannot be read — unknown name "z"/);
  assert.throws(field({ ...FIELD, f: 'e^2x' }), /cannot be read — a product written without \*/);
  assert.throws(field({ ...FIELD, f: 7 }), /cannot be read — f must be a non-empty string/);
  assert.throws(field({ f: 'x', yStep: 1 }), /xStep must be a positive number \(got undefined\)/);
  assert.throws(field({ ...FIELD, xStep: 0 }), /xStep must be a positive number \(got 0\)/);
  assert.throws(field({ ...FIELD, yStep: -1 }), /yStep must be a positive number/);
  assert.throws(field({ ...FIELD, yStep: '1' }), /yStep must be a positive number/);
  assert.throws(field({ ...FIELD, xStep: 0.1, yStep: 0.1 }), /101 × 101 points — more than 2500/);
  assert.throws(field({ ...FIELD, xStep: 0.001 }), /more than 2500 points/);
  assert.throws(field({ ...FIELD, xFrom: -6 }), /xFrom…xTo \[-6, 5\] must lie inside the window \[-5, 5\]/);
  assert.throws(field({ ...FIELD, yTo: 7 }), /yFrom…yTo \[-5, 7\] must lie inside the window/);
  assert.throws(field({ ...FIELD, xFrom: 2, xTo: 1 }), /finite numbers xFrom ≤ xTo/);
  assert.throws(field({ ...FIELD, xFrom: 0, xTo: 2.5 }), /xTo − xFrom must be a whole number of xSteps \(0 to 2.5 by 1\)/);
  assert.throws(field({ ...FIELD, length: 0 }), /length must be a number of px above 0/);
  assert.throws(field({ ...FIELD, length: '12' }), /length must be a number of px above 0/);
  assert.throws(field({ ...FIELD, arrows: 'end' }), /slopeField arrows must be true or false/);
  assert.throws(field({ ...FIELD, vars: ['t'] }), /cannot be read — vars must be two different single letters/);
  assert.throws(field({ ...FIELD, step: 1 }), /slopeField has an unknown key "step" \(a slope field takes f, xFrom/);
  assert.throws(field({ ...FIELD, label: 'field' }), /unknown key "label"/);
  assert.throws(field({ ...FIELD, solutions: { through: [0, 1] } }), /solutions must be a list/);
  const solution = (entry) => field({ ...FIELD, solutions: [entry] });
  assert.throws(solution([0, 1]), /solutions\[0\] must be an object \{ through/);
  assert.throws(solution({}), /solutions\[0\] needs through:\[x0, y0\]/);
  assert.throws(solution({ through: [0] }), /needs through:\[x0, y0\]/);
  assert.throws(solution({ through: [0, 9] }), /through \(0, 9\) must lie inside the window$/);
  assert.throws(solution({ through: [0, 1], from: 1 }), /must lie inside the window and between from and to/);
  assert.throws(solution({ through: [0, 1], to: '3' }), /to must be a finite number/);
  assert.throws(solution({ through: [0, 1], label: 'y(x)' }), /a solution curve cannot carry a label/);
  assert.throws(solution({ through: [0, 1], colour: 'red' }), /unknown key "colour" \(a solution takes through, from, to, dashed, arrows, point\)/);
  assert.throws(solution({ through: [0, 1], arrows: 'both' }), /arrows must be true, false, 'start', or 'end'/);
  assert.throws(solution({ through: [0, 1], point: 'dot' }), /point must be true or \{ label/);
  assert.throws(solution({ through: [0, 1], point: { at: [0, 1] } }), /point has an unknown key "at"/);
  assert.throws(field({ f: 'x/y', xStep: 1, yStep: 1, solutions: [{ through: [1, 0] }] }), /f has no finite value at \(1, 0\)/);
  assert.throws(field({ f: 'sqrt(y)', xStep: 1, yStep: 1, solutions: [{ through: [0, -1] }] }), /f has no finite value at \(0, -1\)/);
  // sin(50x) drawn 200px to the unit: eighty 800px waves either way
  assert.throws(() => buildGraph({ ...GRID, unit: 200, slopeField: { f: '50cos(50x)', xStep: 1, yStep: 1, solutions: [{ through: [0, 0] }] } }), /too long to draw/);
});

// --- the solution curve --------------------------------------------------------

/** the largest distance, in px (`scale` px per unit on both axes), from a
    curve's vertices to the exact solution y(x) — measured across the curve,
    the way an eye at high zoom would */
function worstMiss(pts, exact, toMath, scale = 20) {
  let worst = 0;
  for (const p of pts) {
    const [x, y] = toMath(p);
    const slope = (exact(x + 1e-6) - exact(x - 1e-6)) / 2e-6;
    worst = Math.max(worst, Math.abs(y - exact(x)) * scale / Math.hypot(1, slope));
  }
  return worst;
}

test('solution curve: y′ = 3x + 2y − 4 through (0, 1) is −3x/2 + 5/4 − e^(2x)/4 to the rounding of a vertex', () => {
  const out = buildGraph({ ...GRID, slopeField: { ...FIELD, solutions: [{ through: [0, 1] }] } });
  const [curve] = curves(out);
  const exact = (x) => -1.5 * x + 1.25 - Math.exp(2 * x) / 4;
  // vertices are written to 0.1px: 0.05px each way in x and in y, on a curve
  // whose slope reaches 11 at the bottom edge
  assert.ok(curve.length > 400, `${curve.length} vertices`);
  const worst = worstMiss(curve, exact, ([X, Y]) => [(X - 126) / 20, (126 - Y) / 20]);
  assert.ok(worst < 0.08, `worst miss ${worst}px`);
  // it runs from the top edge of the window to the bottom edge
  assert.equal(curve[0][1], at([0, 5])[1]);
  assert.equal(curve.at(-1)[1], at([0, -5])[1]);
  // no vertex leaves the window, and x never turns back
  for (let i = 0; i < curve.length; i++) {
    assert.ok(curve[i][0] >= 26 && curve[i][0] <= 226 && curve[i][1] >= 26 && curve[i][1] <= 226);
    if (i) assert.ok(curve[i][0] >= curve[i - 1][0]);
  }
});

test('solution curve: the integrator itself is exact far below a pixel, and its steps are even on screen', () => {
  const f = compileFieldExpression('3x+2y-4');
  const exact = (x) => -1.5 * x + 1.25 - Math.exp(2 * x) / 4;
  for (const direction of [1, -1]) {
    const { points, end } = traceSolution(f, { x0: 0, y0: 1, direction, xLo: -5, xHi: 5, yLo: -5, yHi: 5 });
    assert.equal(end, 'edge');
    const miss = worstMiss(points, exact, (p) => p);
    assert.ok(miss < 1e-4, `direction ${direction}: ${miss}px`);
    for (let i = 1; i < points.length - 1; i++) {
      const step = Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]) * 20;
      close(step, 0.5, 0.01, 'px between samples');
    }
  }
});

test('solution curve: the logistic solution through (0, 1) of y′ = y² − 2y approaches both equilibria', () => {
  // y′ = y(y − 2): y = 2/(1 + e^(2x)) through (0, 1)
  const out = buildGraph({ xMin: -3, xMax: 3, yMin: -2, yMax: 4, unit: 30, slopeField: { f: 'y^2-2y', xStep: 0.5, yStep: 0.5, solutions: [{ through: [0, 1] }, { through: [0, 2.5] }, { through: [0, -0.5] }] } });
  const [mid, up, down] = curves(out);
  const toMath = out.map.toMath;
  assert.ok(worstMiss(mid, (x) => 2 / (1 + Math.exp(2 * x)), toMath, 30) < 0.08);
  // the middle solution spans the window, edge to edge
  close(toMath(mid[0])[0], -3, 1e-9); close(toMath(mid.at(-1))[0], 3, 1e-9);
  // the one above y = 2 blows up: it leaves through the top edge, at y = 4 exactly, before x = 3
  close(toMath(up.at(-1))[1], 4, 1e-9); assert.ok(toMath(up.at(-1))[0] < 1);
  close(toMath(up[0])[0], -3, 1e-9);
  // the one below y = 0 leaves through the bottom edge going back, and rises to 0 going on
  close(toMath(down[0])[1], -2, 1e-9); close(toMath(down.at(-1))[0], 3, 1e-9);
  // exact solutions, both: y = 2/(1 − C e^(2x)) with C = 0.2 and C = 5
  assert.ok(worstMiss(up, (x) => 2 / (1 - 0.2 * Math.exp(2 * x)), toMath, 30) < 0.08);
  assert.ok(worstMiss(down, (x) => 2 / (1 - 5 * Math.exp(2 * x)), toMath, 30) < 0.08);
});

test('solution curve: it ends on a pole of f — y′ = −x/y through (0, 2) is the upper semicircle, y′ = x/y the hyperbola branch', () => {
  const f = compileFieldExpression('-x/y');
  const window = { xLo: -5, xHi: 5, yLo: -5, yHi: 5 };
  for (const direction of [1, -1]) {
    const { points, end } = traceSolution(f, { x0: 0, y0: 2, direction, ...window });
    assert.equal(end, 'undefined');
    const [x, y] = points.at(-1);
    close(x, 2 * direction, 2e-3, 'ends at the vertical tangent'); assert.ok(y >= 0 && y < 0.1, `y = ${y}`);
    for (const [px, py] of points) close(Math.hypot(px, py), 2, 1e-3, 'on the circle');
  }
  // drawn: one stroke from (−2, 0) to (2, 0), never below the axis
  const [arc] = curves(buildGraph({ ...GRID, slopeField: { f: '-x/y', xStep: 1, yStep: 1, solutions: [{ through: [0, 2] }] } }));
  close(arc[0][0], at([-2, 0])[0], 0.11); close(arc.at(-1)[0], at([2, 0])[0], 0.11);
  for (const [, Y] of arc) assert.ok(Y <= 126.05);
  // y′ = x/y through (2, 1): y² − x² = −3, the branch x = √(3 + y²), ending on the axis at x = √3
  const back = traceSolution(compileFieldExpression('x/y'), { x0: 2, y0: 1, direction: -1, ...window });
  assert.equal(back.end, 'undefined');
  close(back.points.at(-1)[0], Math.sqrt(3), 2e-3);
});

test('solution curve: it ends where f stops being defined, and a stiff approach to an equilibrium does not end it', () => {
  // y′ = √y through (0, 1): y = (x/2 + 1)², back to the edge of the domain at (−2, 0)
  const back = traceSolution(compileFieldExpression('sqrt(y)'), { x0: 0, y0: 1, direction: -1, xLo: -5, xHi: 5, yLo: -5, yHi: 5 });
  for (const [x, y] of back.points) close(y, (x / 2 + 1) ** 2, 1e-4);
  // y′ = −200y from (0, 4): nearly vertical down to the axis, then along it to the right edge
  const stiff = traceSolution(compileFieldExpression('-200y'), { x0: 0, y0: 4, direction: 1, xLo: -5, xHi: 5, yLo: -5, yHi: 5 });
  assert.equal(stiff.end, 'edge');
  close(stiff.points.at(-1)[0], 5, 1e-9); close(stiff.points.at(-1)[1], 0, 1e-6);
  for (const [, y] of stiff.points) assert.ok(y > -1e-6 && y <= 4);
});

test('solution curve: from/to trim it, dashed and arrows style it like a curve, point plots the initial condition', () => {
  const sol = (extra) => buildGraph({ ...GRID, slopeField: { f: '-0.4(y-2)', xStep: 1, yStep: 1, solutions: [{ through: [0, 4], ...extra }] } });
  const [whole] = curves(sol({}));
  const [trimmed] = curves(sol({ from: 0, to: 3 }));
  assert.ok(whole[0][0] < at([-1, 0])[0]);
  assert.equal(trimmed[0][0], at([0, 0])[0]); assert.equal(trimmed.at(-1)[0], at([3, 0])[0]);
  const plain = sol({}).els.find((e) => e.tag === 'polyline');
  assert.equal(plain.attrs.strokeWidth, '1.8'); assert.equal(plain.attrs.strokeDasharray, undefined);
  assert.equal(sol({ dashed: true }).els.find((e) => e.tag === 'polyline').attrs.strokeDasharray, '6 5');
  const heads = (out) => out.els.filter((e) => e.tag === 'polygon').length;
  assert.equal(heads(sol({})), heads(buildGraph(GRID)), 'no arrowheads by default');
  assert.equal(heads(sol({ arrows: 'end', from: 0, to: 3 })), heads(buildGraph(GRID)) + 1);
  assert.equal(heads(sol({ arrows: true, from: 0, to: 3 })), heads(buildGraph(GRID)) + 2);
  // point: true is a plotted point at the initial condition; an object labels it
  const dots = (out) => out.els.filter((e) => e.tag === 'circle');
  assert.equal(dots(sol({})).length, 0);
  const [dot] = dots(sol({ point: true }));
  assert.deepEqual([+dot.attrs.cx, +dot.attrs.cy], at([0, 4])); assert.equal(dot.attrs.fill, 'currentColor');
  const labelled = sol({ point: { label: '(0, 4)', open: true } });
  assert.equal(dots(labelled)[0].attrs.fill, 'none');
  assert.ok(labelled.els.some((e) => e.tag === 'text' && e.text === '(0, 4)'));
});

// --- additive: nothing else moves ----------------------------------------------

test('slope field: a spec without one renders as before, and one with it only adds elements', () => {
  const spec = { ...GRID, tickLabels: true, lines: [{ slope: 1, intercept: 0 }], points: [{ at: [1, 2] }], curves: [{ kind: 'sine' }] };
  const without = buildGraph(spec), withField = buildGraph({ ...spec, slopeField: { ...FIELD, length: 6 } });
  const added = new Set(withField.els.map(elKey));
  for (const e of without.els) assert.ok(added.has(elKey(e)), elKey(e));
  assert.equal(withField.viewBox, without.viewBox);
  assert.ok(toSvgString(spec).length < toSvgString({ ...spec, slopeField: FIELD }).length);
});

// --- the lint ------------------------------------------------------------------

test('lint: a slope field the engine refuses is an apfigure error; a sound one is clean', () => {
  const SECTION = 'content/math/book/01-chapter/01-section.md';
  const figure = (spec) => `Text.\n\n{{< apfigure kind="graph" >}}\n${JSON.stringify(spec)}\n{{< /apfigure >}}\n\nText.\n`;
  const errorsOf = (slopeField) => lintHugo(figure({ ariaLabel: 'A direction field.', slopeField }), SECTION)
    .errors.filter((e) => e.includes('apfigure'));
  assert.deepEqual(errorsOf({ f: '(x-3)(y^2-4)', xStep: 1, yStep: 1, solutions: [{ through: [0, 0.5], point: { label: '(0, 0.5)' } }] }), []);
  // an ASCII minus and a ^ in f are the expression's own, not a drawn label's
  assert.deepEqual(lintHugo(figure({ ariaLabel: 'A direction field.', slopeField: { f: 'x-sin(y)^2', xStep: 1, yStep: 1 } }), SECTION).errors, []);
  for (const [bad, pattern] of [
    [{ xStep: 1, yStep: 1 }, /spec does not build — slopeField needs f/],
    [{ f: '3x+2y-4', xStep: 0, yStep: 1 }, /spec does not build — slopeField xStep must be a positive number/],
    [{ f: '3x+2y-4', xStep: 0.05, yStep: 0.05 }, /spec does not build — slopeField would draw 281 × 281 points/],
    [{ f: '3x+2q', xStep: 1, yStep: 1 }, /spec does not build — slopeField f "3x\+2q" cannot be read — unknown name "q"/],
    [{ f: '1/2x', xStep: 1, yStep: 1 }, /cannot be read — a product written without \* directly after a division/],
    [{ f: 'x', xStep: 1, yStep: 1, solutions: [{ through: [0, 1], label: 'y(x)' }] }, /a solution curve cannot carry a label/],
  ]) {
    const errors = errorsOf(bad);
    assert.equal(errors.length, 1, JSON.stringify(bad));
    assert.match(errors[0], pattern);
  }
});
