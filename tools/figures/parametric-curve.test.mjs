// Parametric and polar curves — buildGraph's `parametric`, (x(t), y(t)) or
// r(theta) written as expressions (Calculus Volume 2, Chapter 7, December 22,
// 2026). Pinned here: the variable `theta` and parameters such as "2pi", the
// sampling (every vertex on the curve, no chord longer than half a pixel, cut
// on all four edges, broken at a pole), cusps, end arrows and orientation
// heads, the `areas` region, and the refusals.

import test from 'node:test';
import assert from 'node:assert/strict';
import { buildGraph } from '../../assets/js/lib/math/graph-core.mjs';
import { compileNumber, compileParameterExpression, sampleParametric } from '../../assets/js/lib/math/slope-field.mjs';
import { lintHugo } from '../lint/lints.mjs';

const GRID = { xMin: -5, xMax: 5, yMin: -5, yMax: 5, unit: 20 };
const WINDOW = { xLo: -5, xHi: 5, yLo: -5, yHi: 5 };
const TAU = 2 * Math.PI;
const points = (e) => e.attrs.points.split(' ').map((p) => p.split(',').map(Number));
const curves = (out) => out.els.filter((e) => e.tag === 'polyline').map(points);
const heads = (out) => out.els.filter((e) => e.tag === 'polygon' && e.attrs.fill === 'currentColor' && !e.attrs.opacity).map(points);
const fills = (out) => out.els.filter((e) => e.tag === 'polygon' && e.attrs.opacity === '0.12').map(points);
const AXIS_HEADS = heads(buildGraph(GRID)).length;
const draw = (...parametric) => buildGraph({ ...GRID, parametric });
/** the graph's own heads as { tip, dir }, dir a unit vector in MATH orientation (y up) */
const curveHeads = (out) => heads(out).slice(AXIS_HEADS).map(([tip, a, b]) => {
  const d = [tip[0] - (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - tip[1]];
  return { tip: out.map.toMath(tip), dir: d.map((v) => v / Math.hypot(...d)) };
});
const close = (a, b, tol, message) => assert.ok(Math.abs(a - b) <= tol, `${message ?? ''} ${a} vs ${b} (±${tol})`);
const near = (p, q, tol, message) => { close(p[0], q[0], tol, message); close(p[1], q[1], tol, message); };
const polar = (r) => (t) => [r(t) * Math.cos(t), r(t) * Math.sin(t)];
/** shoelace area, in square math units at 20 px a unit */
const area = (ring) => Math.abs(ring.reduce((s, p, i) => {
  const q = ring[(i + 1) % ring.length];
  return s + p[0] * q[1] - q[0] * p[1];
}, 0)) / 2 / 400;

test('formulas: t by default, theta in both spellings, and numbers with pi', () => {
  close(compileParameterExpression('t-sin(t)')(2), 2 - Math.sin(2), 1e-12);
  for (const variable of ['theta', 'θ']) {
    for (const src of ['3sin(2theta)', '3sin(2θ)']) close(compileParameterExpression(src, variable, 'r')(0.7), 3 * Math.sin(1.4), 1e-12);
  }
  close(compileParameterExpression('2theta cos(theta)', 'theta')(1), 2 * Math.cos(1), 1e-12);
  assert.throws(() => compileParameterExpression('cos(theta)', 't'), /unknown name "theta" at character 5 — the variable is t,/);
  assert.throws(() => compileParameterExpression('cos(t)', 'theta', 'r'), /unknown name "t" .* the variable is theta \(or θ\)/);
  close(compileNumber('2pi'), TAU, 1e-15); close(compileNumber('-pi/2'), -Math.PI / 2, 1e-15); close(compileNumber('3pi/4'), 0.75 * Math.PI, 1e-15);
  assert.throws(() => compileNumber('2t'), /unknown name "t" at character 2 — a number has no variable/);
  assert.throws(() => compileNumber('1/0'), /not a finite number/);
});

test('sampling: a circle — every vertex on it, no chord longer than half a pixel', () => {
  for (const r of [1, 5]) { // r = 5 touches all four edges of the window and is still one run
    const runs = sampleParametric((t) => [r * Math.cos(t), r * Math.sin(t)], { from: 0, to: TAU, ...WINDOW });
    assert.equal(runs.length, 1);
    for (const [i, [x, y, t]] of runs[0].entries()) {
      close(Math.hypot(x, y), r, 1e-6);
      if (!i) continue;
      const [x0, y0, t0] = runs[0][i - 1];
      assert.ok(t > t0 && Math.hypot(x - x0, y - y0) * 20 <= 0.5 + 1e-9);
    }
    near(runs[0][0], runs[0].at(-1), 1e-12, 'closed');
  }
});

test('sampling: a fast stretch is bisected as finely as a slow one', () => {
  const [run] = sampleParametric((t) => [t ** 9, t], { from: -1, to: 1.19, ...WINDOW });
  for (let i = 1; i < run.length; i++) assert.ok(Math.hypot(run[i][0] - run[i - 1][0], run[i][1] - run[i - 1][1]) * 20 <= 0.5 + 1e-9);
  // and one that crosses the whole window between two samples is still found
  const crossing = sampleParametric((t) => [1e5 * (t - 0.50001), 1], { from: 0, to: 1, ...WINDOW });
  assert.equal(crossing.length, 1);
  assert.equal(crossing[0][0][0], -5); assert.equal(crossing[0].at(-1)[0], 5);
});

test('cusps: the cycloid touches the axis at (2π, 0), and the cardioid passes through the pole', () => {
  const [run] = sampleParametric((t) => [t - Math.sin(t), 1 - Math.cos(t)], { from: 0, to: 4 * Math.PI, xLo: -1, xHi: 14, yLo: -1, yHi: 4 });
  near(run.find(([, , t]) => t === TAU), [TAU, 0], 1e-12, 'the cusp is a sample');
  const out = buildGraph({ xMin: -1, xMax: 14, yMin: -1, yMax: 4, unit: 30, parametric: [{ x: 't-sin(t)', y: '1-cos(t)', from: 0, to: '4pi' }] });
  const [stroke] = curves(out);
  assert.ok(stroke.some((p) => { const [x, y] = out.map.toMath(p); return Math.abs(x - TAU) < 0.002 && Math.abs(y) < 0.002; }), 'the cusp is drawn');
  const [cardioid] = sampleParametric(polar((t) => 1 + Math.cos(t)), { from: 0, to: TAU, ...WINDOW });
  near(cardioid.find(([, , t]) => t === Math.PI), [0, 0], 1e-12);
});

test('polar: r = 3 sin 2θ closes, and a negative r is drawn on the opposite ray', () => {
  const out = draw({ r: '3sin(2theta)', from: 0, to: '2pi' });
  const [rose, ...more] = curves(out);
  assert.equal(more.length, 0);
  assert.deepEqual(rose[0], rose.at(-1));
  const vertices = rose.map(out.map.toMath);
  for (const sx of [1, -1]) for (const sy of [1, -1]) {
    assert.ok(vertices.some(([x, y]) => Math.hypot(x - (sx * 3) / Math.SQRT2, y - (sy * 3) / Math.SQRT2) < 0.02), `petal ${sx}, ${sy}`);
  }
  // π/2 < θ < π has r < 0: the petal in the FOURTH quadrant
  for (const [x, y] of curves(draw({ r: '3sin(2theta)', from: 'pi/2', to: 'pi' }))[0].map(out.map.toMath)) assert.ok(x > -0.01 && y < 0.01);
  assert.deepEqual(curves(draw({ r: '3sin(2t)', var: 't', from: 0, to: '2pi' })), curves(out));
});

test('poles: r = 2/(1 + 2cos θ) is two branches in three runs, never the asymptote chord', () => {
  const runs = sampleParametric(polar((t) => 2 / (1 + 2 * Math.cos(t))), { from: 0, to: TAU, ...WINDOW });
  assert.equal(runs.length, 3);
  // 3(x − 4/3)² − y² = 4/3
  for (const run of runs) {
    const branch = Math.sign(run[0][0] - 4 / 3);
    for (const [i, [x, y]] of run.entries()) {
      assert.equal(Math.sign(x - 4 / 3), branch, 'one run, one branch');
      if (i && i < run.length - 1) close((3 * (x - 4 / 3) ** 2 - y * y) * 0.75, 1, 1e-6);
    }
  }
  assert.equal(Math.abs(runs[1][0][1]), 5); assert.equal(Math.abs(runs[1].at(-1)[1]), 5);
  assert.equal(sampleParametric((t) => [1 / Math.cos(t), Math.tan(t)], { from: 0, to: TAU, ...WINDOW }).length, 3);
  // a jump is not joined, and an undefined stretch ends the curve
  assert.equal(sampleParametric((t) => [t, t < 0.1 ? 0 : 1], { from: -1, to: 1, ...WINDOW }).length, 2);
  close(sampleParametric((t) => [Math.sqrt(t), t], { from: -1, to: 1, ...WINDOW })[0][0][1], 0, 1e-6);
});

test('clipping: a run is cut exactly on whichever edge it crosses', () => {
  const runs = sampleParametric((t) => [6 * Math.cos(t), 6 * Math.sin(t)], { from: 0, to: TAU, ...WINDOW });
  assert.equal(runs.length, 4);
  for (const run of runs) for (const end of [run[0], run.at(-1)]) {
    assert.equal(Math.max(Math.abs(end[0]), Math.abs(end[1])), 5);
    close(Math.min(Math.abs(end[0]), Math.abs(end[1])), Math.sqrt(11), 1e-4);
  }
  for (const p of curves(draw({ x: '6cos(t)', y: '6sin(t)', from: 0, to: '2pi' })).flat()) assert.ok(p.every((v) => v >= 26 && v <= 226));
});

test('arrows: none by default; at the start and end of the curve, outward', () => {
  const entry = { x: 't', y: 't^2-4', from: -2, to: 2 };
  assert.equal(curveHeads(draw(entry)).length, 0);
  const both = curveHeads(draw({ ...entry, arrows: true }));
  assert.equal(both.length, 2);
  const [start] = curveHeads(draw({ ...entry, arrows: 'start' })), [end] = curveHeads(draw({ ...entry, arrows: 'end' }));
  near(start.tip, [-2, 0], 1e-9); assert.ok(start.dir[0] < 0 && start.dir[1] > 0.9);
  near(end.tip, [2, 0], 1e-9); assert.ok(end.dir[0] > 0 && end.dir[1] > 0.9);
  assert.equal(curveHeads(draw({ r: '2/(1+2cos(theta))', from: 0, to: '2pi', arrows: true })).length, 2, 'not one per branch');
  assert.equal(draw({ ...entry, dashed: true }).els.find((e) => e.tag === 'polyline').attrs.strokeDasharray, '6 5');
});

test('orientation: a head centred on the curve, pointing the way the parameter increases', () => {
  const circle = { x: '3cos(t)', y: '3sin(t)', from: 0, to: '2pi' };
  const [top, left] = curveHeads(draw({ ...circle, orientation: ['pi/2', 'pi'] }));
  near(top.dir, [-1, 0], 0.02, 'counterclockwise at the top'); near(left.dir, [0, -1], 0.02, 'down at the left');
  near([top.tip[0] - top.dir[0] * 0.25, top.tip[1]], [0, 3], 0.03, 'centred on the point');
  const [clockwise] = curveHeads(draw({ x: '3sin(t)', y: '3cos(t)', from: 0, to: '2pi', orientation: [0.001] }));
  assert.ok(clockwise.dir[0] > 0.95, 'the other way round; kept whole at the end of the curve');
  assert.deepEqual(curveHeads(draw({ ...circle, orientation: true })), curveHeads(draw({ ...circle, orientation: ['pi'] })));
  const bad = (extra) => () => draw({ ...circle, ...extra });
  assert.throws(bad({ orientation: [7] }), /orientation 7 is outside the parameter's range/);
  assert.throws(bad({ orientation: 2 }), /orientation must be true or a list/);
  assert.throws(bad({ x: '6cos(t)', orientation: [0] }), /orientation 0: the curve is not in the window there/);
  assert.throws(bad({ x: 't-sin(t)', y: '1-cos(t)', from: -3, to: 3, orientation: [0] }), /no one direction there \(a cusp/);
});

test('areas: a closed curve, a polar sector, and the region between two curves', () => {
  const fill = (entry) => { const f = fills(buildGraph({ ...GRID, areas: [entry] })); assert.equal(f.length, 1); return area(f[0]); };
  close(fill({ parametric: { r: '2+2cos(theta)', from: 0, to: '2pi' } }), 6 * Math.PI, 0.05, 'cardioid');
  close(fill({ parametric: { r: '3sin(2theta)', from: 0, to: 'pi/2' } }), (9 * Math.PI) / 8, 0.05, 'petal');
  close(fill({ parametric: { r: '3', from: 0, to: 'pi/3' }, toPole: true }), (3 * Math.PI) / 2, 0.05, 'sector');
  close(fill({ parametric: { r: '3sin(theta)', from: 'pi/6', to: '5pi/6' }, inner: { r: '1+sin(theta)', from: 'pi/6', to: '5pi/6' } }), Math.PI, 0.05, 'between');
  close(fill({ parametric: { x: 't-3', y: '1-t^2/4+1', from: 0, to: 2, dashed: true }, inner: { x: 't-3', y: '0', from: 0, to: 2 } }), 10 / 3, 0.05, 'down to the axis');
  // clipped to the grid, and drawn under the strokes with no stroke of its own
  close(fill({ parametric: { r: '9', from: 0, to: '2pi' } }), 100, 0.01, 'the whole window');
  const bad = (entry) => () => buildGraph({ ...GRID, areas: [entry] });
  const petal = { r: '3sin(2theta)', from: 0, to: 'pi/2' };
  assert.throws(bad({ parametric: petal, from: 0, to: 1 }), /unknown key "from" \(a parametric area takes parametric, toPole, inner/);
  assert.throws(bad({ parametric: petal, toPole: true, inner: petal }), /toPole or inner, not both/);
  assert.throws(bad({ parametric: petal, toPole: 1 }), /toPole must be true or false/);
  assert.throws(bad({ parametric: petal, label: 'R' }), /an area cannot carry a label/);
  assert.throws(bad({ parametric: { r: '2/(1+2cos(theta))', from: 0, to: 'pi' } }), /areas\[0\] parametric is undefined or unbounded on part of/);
  assert.throws(bad({ parametric: petal, inner: { r: 'q', from: 0, to: 1 } }), /areas\[0\] inner r "q" cannot be read/);
  assert.throws(bad({ parametric: { x: '20+cos(t)', y: 'sin(t)', from: 0, to: 6 } }), /fills nothing in the window/);
});

test('parametric: malformed entries throw a clear error, through the lint too', () => {
  const bad = (entry) => () => draw(entry);
  const ok = { x: 'cos(t)', y: 'sin(t)', from: 0, to: 1 };
  assert.throws(() => buildGraph({ ...GRID, parametric: ok }), /parametric must be a list/);
  assert.throws(bad('t'), /parametric\[0\] must be an object/);
  assert.throws(bad({ ...ok, r: '1' }), /has both r and x or y/);
  assert.throws(bad({ ...ok, y: undefined }), /needs x and y/);
  assert.throws(bad({ ...ok, from: undefined }), /needs from and to, the range of the parameter/);
  assert.throws(bad({ r: '1', from: 0 }), /needs from and to/);
  assert.throws(bad({ ...ok, from: 1 }), /needs from < to/);
  assert.throws(bad({ ...ok, to: 'tau' }), /to "tau" cannot be read — unknown name/);
  assert.throws(bad({ ...ok, to: null }), /to must be a finite number, or text/);
  assert.throws(bad({ ...ok, x: '' }), /x "" cannot be read — x must be a non-empty string/);
  assert.throws(bad({ ...ok, x: 'cos(theta)' }), /x "cos\(theta\)" cannot be read — unknown name "theta"/);
  assert.throws(bad({ ...ok, var: 'phi' }), /var must be a single letter .* or "theta"/);
  assert.throws(bad({ ...ok, arrows: 'both' }), /arrows must be true, false, 'start', or 'end'/);
  assert.throws(bad({ ...ok, label: 'C' }), /a curve cannot carry a label/);
  assert.throws(bad({ ...ok, closed: true }), /unknown key "closed"/);
  assert.throws(bad({ ...ok, x: '9+t' }), /parametric\[0\] draws nothing in the window/);
  assert.throws(bad({ ...ok, x: 'cos(100000t)' }), /parametric\[0\]: the curve needs too many samples/);
  const errorsOf = (parametric) => lintHugo(`Text.\n\n{{< apfigure kind="graph" >}}\n${JSON.stringify({ ariaLabel: 'A curve.', parametric })}\n{{< /apfigure >}}\n\nText.\n`, 'content/math/book/01-chapter/01-section.md').errors;
  assert.deepEqual(errorsOf([{ r: '3sin(2theta)', from: 0, to: '2pi', orientation: ['pi/8'] }]), []);
  const [error, ...rest] = errorsOf([{ r: '1' }]);
  assert.deepEqual(rest, []);
  assert.match(error, /apfigure.*spec does not build — parametric\[0\] needs from and to/);
});

test('light: far fewer vertices, the same stroke to a small part of a pixel, and nothing else moved', () => {
  const off = (p, path) => { // from a point to a polyline, px
    let best = Infinity;
    for (let i = 1; i < path.length; i++) {
      const [a, b] = [path[i - 1], path[i]], d = [b[0] - a[0], b[1] - a[1]], dd = d[0] ** 2 + d[1] ** 2;
      const s = dd ? Math.min(1, Math.max(0, ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / dd)) : 0;
      best = Math.min(best, Math.hypot(p[0] - a[0] - s * d[0], p[1] - a[1] - s * d[1]));
    }
    return best;
  };
  const entries = [
    { x: '4cos(t)', y: '4sin(t)', from: 0, to: '2pi' }, // closed
    { r: '4sin(3theta)', from: 0, to: 'pi', orientation: [0.3] },
    { x: 't-sin(t)', y: '1-cos(t)', from: -4, to: 4, arrows: 'end' }, // a cusp
    { x: 't^3', y: '5t', from: -2, to: 2, dashed: true }, // cut on the edge
  ];
  for (const entry of entries) {
    const full = draw(entry), light = draw({ ...entry, light: true });
    const [a, b] = [curves(full), curves(light)];
    assert.equal(a.length, b.length);
    a.forEach((path, i) => {
      assert.ok(b[i].length < path.length / 8, `${b[i].length} of ${path.length} vertices`);
      near(b[i][0], path[0], 0.0501, 'the ends stay'); near(b[i].at(-1), path.at(-1), 0.0501, 'the ends stay');
      // 0.05 px, and the rounding of the two paths, to 0.1 px and to 0.01
      for (const p of path) assert.ok(off(p, b[i]) < 0.05 + 0.0708 + 0.0071, `${off(p, b[i])} px`);
      for (const p of b[i]) assert.ok(off(p, path) < 0.0708 + 0.0071, 'a kept vertex is one of the full path');
    });
    const rest = (out) => out.els.filter((e) => e.tag !== 'polyline');
    assert.deepEqual(rest(light), rest(full), 'heads and everything else');
  }
  // a cusp is kept: the cycloid still comes down to the axis at the origin
  const cycloid = draw({ ...entries[2], light: true });
  assert.ok(curves(cycloid)[0].some((p) => Math.hypot(...cycloid.map.toMath(p)) < 0.02));
  // an area copies its curve's entry whole, light with it
  const petal = { r: '4sin(3theta)', from: 0, to: 'pi/3' };
  const region = (extra) => fills(buildGraph({ ...GRID, areas: [{ parametric: { ...petal, ...extra } }] }))[0];
  assert.ok(region({ light: true }).length < region({}).length / 8);
  close(area(region({ light: true })), area(region({})), 0.02);
  assert.deepEqual(draw({ ...petal, light: false }).els, draw(petal).els, 'false is the default');
  assert.throws(() => draw({ ...petal, light: 40 }), /parametric\[0\] light must be true or false/);
});

test('faint: a ruling in the gridline style, background to the labels and the digits', () => {
  const entry = { x: 't', y: 't^2/5', from: -5, to: 5, faint: true };
  const style = ({ attrs }) => [attrs.strokeWidth, attrs.opacity, attrs.stroke, attrs.fill ?? 'none'];
  const segment = buildGraph({ ...GRID, grid: false, segments: [{ from: [0, 0], to: [1, 1], faint: true }] }).els.find((e) => e.attrs.opacity === '0.2');
  for (const light of [false, true]) {
    const out = buildGraph({ ...GRID, grid: false, parametric: [{ ...entry, light }] });
    const ruling = out.els.filter((e) => e.attrs.opacity === '0.2');
    assert.equal(ruling.length, 1);
    assert.equal(ruling[0].tag, 'path', 'custom.css pins faint paths, not polylines, to a screen hairline');
    assert.deepEqual(style(ruling[0]), style(segment), 'as a faint segment is drawn');
    assert.equal(curves(out).length, 0);
    const d = ruling[0].attrs.d.match(/-?[\d.]+/g).map(Number);
    near(out.map.toMath(d.slice(0, 2)), [-5, 5], 0.01); near(out.map.toMath(d.slice(-2)), [5, 5], 0.01);
  }
  // no obstacle: a point's label stands where it stands with no curve there
  const label = (parametric) => buildGraph({ ...GRID, points: [{ at: [2, 1], label: 'P' }], parametric }).els.find((e) => e.text === 'P').attrs;
  assert.deepEqual(label([entry]), label([]));
  assert.throws(() => draw({ ...entry, dashed: true }), /parametric\[0\]: faint strokes are never dashed/);
  assert.throws(() => draw({ ...entry, arrows: 'end' }), /a faint curve takes no arrowheads/);
  assert.throws(() => draw({ ...entry, orientation: true }), /a faint curve takes no orientation heads/);
  assert.throws(() => draw({ ...entry, faint: 0.2 }), /parametric\[0\] faint must be true or false/);
});
