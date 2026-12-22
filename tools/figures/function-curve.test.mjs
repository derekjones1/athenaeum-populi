// The curve of a formula — buildGraph's `functions`, y = f(x) written as an
// expression (Calculus Volume 2, Chapter 4, December 21, 2026: 4.3's
// Figure 4.15 and 4.4's Figure 4.22 had each been sampled by script into a
// `polylines` entry because no family draws them). Pinned here: the
// one-variable reader, the sampling (every vertex on the formula, no chord
// longer than half a pixel, cut on the window's edge, broken at a pole and
// where f is undefined), the families' options, the `areas` edge, and the
// refusals.

import test from 'node:test';
import assert from 'node:assert/strict';
import { buildGraph } from '../../assets/js/lib/math/graph-core.mjs';
import { compileFunctionExpression, sampleFunction } from '../../assets/js/lib/math/slope-field.mjs';
import { lintHugo } from '../lint/lints.mjs';

const GRID = { xMin: -5, xMax: 5, yMin: -5, yMax: 5, unit: 20 };
const curves = (out) => out.els.filter((e) => e.tag === 'polyline')
  .map((e) => e.attrs.points.split(' ').map((p) => p.split(',').map(Number)));
const heads = (out) => out.els.filter((e) => e.tag === 'polygon' && e.attrs.fill === 'currentColor' && !e.attrs.opacity).length;
const AXIS_HEADS = heads(buildGraph(GRID));
const close = (a, b, tol, message) => assert.ok(Math.abs(a - b) <= tol, `${message ?? ''} ${a} vs ${b} (±${tol})`);
const WINDOW = { xMin: -5, xMax: 5, yLo: -5, yHi: 5 };

test('function f: one variable, renameable; a second letter is an unknown name', () => {
  close(compileFunctionExpression('(2-6e^(4x^2+12x))/(1+3e^(4x^2+12x))')(0), -1, 1e-12);
  close(compileFunctionExpression('10117551e^(0.2311t)/(9.43129e^(0.2311t)-1)', 't')(0), 1200000, 1);
  assert.equal(compileFunctionExpression('x^2-1')(3), 8);
  assert.throws(() => compileFunctionExpression('x+y'), /unknown name "y" at character 3 — the variable is x,/);
  assert.throws(() => compileFunctionExpression('x', 't'), /unknown name "x"/);
  for (const bad of ['xy', 'e', '', 7, ['t']]) assert.throws(() => compileFunctionExpression('1', bad), /var must be a single letter/);
  assert.throws(() => compileFunctionExpression(''), /f must be a non-empty string, the formula of y = f\(x\)/);
  assert.throws(() => compileFunctionExpression('e^2x'), /after an exponent/);
});

test('sampling: every vertex is on the formula and no chord is longer than half a pixel on screen', () => {
  for (const [src, from, to] of [['x^3-3x', -5, 5], ['(2-6e^(4x^2+12x))/(1+3e^(4x^2+12x))', -5, 3], ['40sin(3x)/10', -5, 5], ['tan(x)', -5, 5]]) {
    const f = compileFunctionExpression(src);
    const runs = sampleFunction(f, { from, to, ...WINDOW });
    assert.ok(runs.length >= 1, src);
    for (const run of runs) {
      for (let i = 0; i < run.length; i++) {
        const [x, y] = run[i];
        assert.ok(x >= from && x <= to && y >= -5 && y <= 5, `${src}: (${x}, ${y}) in the window`);
        // an end cut on the window's edge lies on the chord, within its half pixel of the curve
        const cut = (i === 0 || i === run.length - 1) && Math.abs(Math.abs(y) - 5) < 1e-12;
        if (!cut) assert.equal(y, f(x), src);
        if (i) {
          assert.ok(x > run[i - 1][0], 'x increases');
          assert.ok(Math.hypot((x - run[i - 1][0]) * 20, (y - run[i - 1][1]) * 20) <= 0.5 + 1e-9, `${src}: chord at x = ${x}`);
        }
      }
    }
  }
});

test('sampling: a gentle curve keeps the families\' quarter-pixel lattice', () => {
  const runs = sampleFunction((x) => x / 2, { from: -5, to: 5, ...WINDOW });
  assert.equal(runs.length, 1);
  assert.equal(runs[0].length, 801);
  close(runs[0][1][0] - runs[0][0][0], 0.0125, 1e-12);
});

test('sampling: a branch is cut exactly on the window\'s edge, and a pole separates the branches', () => {
  const runs = sampleFunction(compileFunctionExpression('1/x'), { from: -5, to: 5, ...WINDOW });
  assert.equal(runs.length, 2);
  const [left, right] = runs;
  assert.deepEqual(left[0], [-5, -0.2]);
  assert.equal(left.at(-1)[1], -5); close(left.at(-1)[0], -0.2, 1e-4, 'leaves through the bottom edge at x = −1/5');
  assert.equal(right[0][1], 5); close(right[0][0], 0.2, 1e-4, 'enters through the top edge at x = 1/5');
  assert.deepEqual(right.at(-1), [5, 0.2]);
  // tan x on [−5, 5]: poles at ±π/2 and ±3π/2, five branches, the middle three edge to edge
  const tan = sampleFunction(compileFunctionExpression('tan(x)'), { from: -5, to: 5, ...WINDOW });
  assert.equal(tan.length, 5);
  for (const run of tan.slice(1, 4)) { assert.equal(run[0][1], -5); assert.equal(run.at(-1)[1], 5); }
  // the checkpoint's answer has no pole on the reals and is one run
  assert.equal(sampleFunction(compileFunctionExpression('(4+14e^(x^2+x))/(1-7e^(x^2+x))'), { from: -5, to: 5, ...WINDOW }).length, 1);
});

test('sampling: the curve ends where f stops being defined, to a hair, and a jump is not joined', () => {
  const [root] = sampleFunction(compileFunctionExpression('sqrt(x-1)'), { from: -5, to: 5, ...WINDOW });
  close(root[0][0], 1, 1e-6, 'starts at the edge of the domain'); close(root[0][1], 0, 1e-3);
  assert.deepEqual(root.at(-1), [5, 2]);
  const [log] = sampleFunction(compileFunctionExpression('ln(x)'), { from: -5, to: 5, ...WINDOW });
  assert.equal(log[0][1], -5); close(log[0][0], Math.exp(-5), 1e-4);
  const step = sampleFunction(compileFunctionExpression('abs(x-1)/(x-1)'), { from: -5, to: 5, ...WINDOW });
  assert.equal(step.length, 2);
  close(step[0].at(-1)[0], 1, 1e-5); assert.equal(step[0].at(-1)[1], -1);
  close(step[1][0][0], 1, 1e-5); assert.equal(step[1][0][1], 1);
  assert.throws(() => sampleFunction((x) => 4 * Math.sin(4000 * x), { from: -5, to: 5, ...WINDOW }), /too many samples/);
});

test('functions: Figure 4.15 and Figure 4.22 draw from their formulas', () => {
  const solution = buildGraph({
    xMin: -5.5, xMax: 3.5, yMin: -3.5, yMax: 3.5, unit: 32, grid: false, tickLabels: true,
    functions: [{ f: '(2-6e^(4x^2+12x))/(1+3e^(4x^2+12x))', from: -5, to: 3, arrows: false }],
  });
  const [curve] = curves(solution);
  const toMath = solution.map.toMath;
  close(toMath(curve[0])[0], -5, 1e-9); close(toMath(curve[0])[1], -2, 0.002);
  close(toMath(curve.at(-1))[0], 3, 1e-9); close(toMath(curve.at(-1))[1], -2, 0.002);
  const f = (x) => (2 - 6 * Math.exp(4 * x * x + 12 * x)) / (1 + 3 * Math.exp(4 * x * x + 12 * x));
  for (const p of curve) {
    const [x, y] = toMath(p);
    const slope = (f(x + 1e-6) - f(x - 1e-6)) / 2e-6;
    assert.ok(Math.abs(y - f(x)) * 32 / Math.hypot(1, slope) < 0.08, `vertex at x = ${x}`);
  }
  assert.equal(heads(solution), heads(buildGraph({ xMin: -5.5, xMax: 3.5, yMin: -3.5, yMax: 3.5, unit: 32 })));
  // the deer population: a logistic with a negative shape, which `logistic` refuses
  assert.throws(() => buildGraph({ ...GRID, curves: [{ kind: 'logistic', c: 1072764, a: -0.106, b: 0.2311 }] }), /positive shape a/);
  const deer = buildGraph({
    xMin: -12, xMax: 28, yMin: -300000, yMax: 1500000, xUnit: 6.8, yUnit: 0.00018, grid: false,
    functions: [{ f: '10117551e^(0.2311x)/(9.43129e^(0.2311x)-1)', from: -3.421, to: 25, arrows: false }],
  });
  const [pop] = curves(deer);
  close(deer.map.toMath(pop[0])[1], 1400000, 400); close(deer.map.toMath(pop.at(-1))[1], 1073116, 400);
  // without `from`, the same curve climbs its asymptote to the top edge of the window
  const [right] = curves(buildGraph({
    xMin: -12, xMax: 28, yMin: -300000, yMax: 1500000, xUnit: 6.8, yUnit: 0.00018, grid: false,
    functions: [{ f: '10117551e^(0.2311x)/(9.43129e^(0.2311x)-1)', arrows: false }],
  }));
  close(deer.map.toMath(right[0])[1], 1500000, 300);
});

test('functions: the families\' options — from/to, dashed, arrows on every branch by default', () => {
  const draw = (extra) => buildGraph({ ...GRID, functions: [{ f: 'x^2-3', ...extra }] });
  const plain = draw({}).els.find((e) => e.tag === 'polyline');
  assert.equal(plain.attrs.strokeWidth, '1.8'); assert.equal(plain.attrs.strokeDasharray, undefined);
  assert.equal(draw({ dashed: true }).els.find((e) => e.tag === 'polyline').attrs.strokeDasharray, '6 5');
  assert.equal(heads(draw({})), AXIS_HEADS + 2);
  assert.equal(heads(draw({ arrows: false })), AXIS_HEADS);
  assert.equal(heads(draw({ arrows: 'end' })), AXIS_HEADS + 1);
  assert.equal(heads(buildGraph({ ...GRID, functions: [{ f: '1/x' }] })), AXIS_HEADS + 4);
  const [trimmed] = curves(draw({ from: -1, to: 2, arrows: false }));
  assert.deepEqual(trimmed[0], [106, 166]); assert.deepEqual(trimmed.at(-1), [166, 106]);
  // `var` renames the variable
  assert.deepEqual(curves(buildGraph({ ...GRID, functions: [{ f: 't^2-3', var: 't', arrows: false }] })), curves(draw({ arrows: false })));
  // it paints with the curves: after the grid and axes, before points
  const out = buildGraph({ ...GRID, functions: [{ f: 'x' }], points: [{ at: [1, 1] }] });
  assert.ok(out.els.findIndex((e) => e.tag === 'polyline') < out.els.findIndex((e) => e.tag === 'circle'));
});

test('areas: a function is a top or a bottom, and one undefined or unbounded on the interval is refused', () => {
  const fills = (out) => out.els.filter((e) => e.tag === 'polygon' && e.attrs.opacity === '0.12')
    .map((e) => e.attrs.points.split(' ').map((p) => p.split(',').map(Number)));
  const out = buildGraph({ ...GRID, functions: [{ f: 'x e^(-x)' }], areas: [{ top: { function: { f: 'x e^(-x)' } }, from: 1, to: 4 }] });
  const [fill] = fills(out);
  // the polygon starts on the curve at x = 1, runs along it to x = 4, and returns along y = 0
  assert.deepEqual(fill[0], [146, +(126 - 20 / Math.E).toFixed(1)]);
  assert.deepEqual(fill.at(-1), [146, 126]);
  // and its edge is made of the stroke's own vertices
  const stroke = new Set(curves(out)[0].map((p) => p.join(',')));
  const onStroke = fill.filter((p) => stroke.has(p.join(','))).length;
  assert.ok(onStroke > 0.9 * (fill.length - 2), `${onStroke} of ${fill.length}`);
  const area = (fn, from = 1, to = 3) => () => buildGraph({ ...GRID, areas: [{ top: { function: fn }, from, to }] });
  assert.throws(area({ f: '1/(x-2)' }), /areas\[0\] top function is undefined or unbounded on part of \[1, 3\]/);
  assert.throws(area({ f: 'sqrt(x-2)' }), /undefined or unbounded/);
  assert.throws(area({ f: 'x+q' }), /areas\[0\] top function f "x\+q" cannot be read — unknown name "q"/);
  assert.throws(area({}), /top function needs f/);
});

test('functions: malformed entries throw a clear error, through the lint too', () => {
  const fn = (entry) => () => buildGraph({ ...GRID, functions: [entry] });
  assert.throws(() => buildGraph({ ...GRID, functions: { f: 'x' } }), /functions must be a list/);
  assert.throws(fn('x^2'), /functions\[0\] must be an object/);
  assert.throws(fn({}), /functions\[0\] needs f, the formula of y = f\(x\)/);
  assert.throws(fn({ f: 'x+y' }), /functions\[0\] f "x\+y" cannot be read — unknown name "y"/);
  assert.throws(fn({ f: '1/2x' }), /cannot be read — a product written without \* directly after a division/);
  assert.throws(fn({ f: 'x', var: 'xy' }), /cannot be read — var must be a single letter/);
  assert.throws(fn({ f: 'x', from: 2, to: 1 }), /from\/to leave no domain to draw/);
  assert.throws(fn({ f: 'x', from: 6 }), /from\/to leave no domain to draw/);
  assert.throws(fn({ f: 'x', to: '3' }), /to must be a finite number/);
  assert.throws(fn({ f: 'x', arrows: 'both' }), /arrows must be true, false, 'start', or 'end'/);
  assert.throws(fn({ f: 'x', label: 'y = x' }), /a curve cannot carry a label/);
  assert.throws(fn({ f: 'x', kind: 'line' }), /unknown key "kind" \(it takes f, var, from, to, dashed, arrows\)/);
  assert.throws(fn({ f: 'x^2+9' }), /functions\[0\] draws nothing in the window/);
  assert.throws(fn({ f: 'sqrt(-1-x^2)' }), /draws nothing in the window/);
  assert.throws(fn({ f: '4sin(4000x)' }), /functions\[0\]: the curve needs too many samples/);
  const SECTION = 'content/math/book/01-chapter/01-section.md';
  const errorsOf = (functions) => lintHugo(`Text.\n\n{{< apfigure kind="graph" >}}\n${JSON.stringify({ ariaLabel: 'A curve.', functions })}\n{{< /apfigure >}}\n\nText.\n`, SECTION).errors;
  assert.deepEqual(errorsOf([{ f: '(2-6e^(4x^2+12x))/(1+3e^(4x^2+12x))', from: -5, to: 3 }]), []);
  const [error, ...rest] = errorsOf([{ f: 'e^2x' }]);
  assert.deepEqual(rest, []);
  assert.match(error, /apfigure.*spec does not build — functions\[0\] f "e\^2x" cannot be read/);
});
