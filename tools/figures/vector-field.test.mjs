// Vector fields, direction heads, regions with holes, and a graph with no axes
// (Calculus Volume 3, Chapter 6, December 23, 2026). Pinned here: every arrow
// is scale·F from its lattice point, its head an exact triangle whose tip is
// the vector's end; which arrows are left out, and which are dots; the same in
// space, where a face hides an arrow whole; `orientation` on segments,
// polylines, and circles; `areas` with `holes` and a boundary in pieces;
// `axes: false`; and the seam of a Möbius strip, which is no edge.

import test from 'node:test';
import assert from 'node:assert/strict';
import { buildGraph, buildSpace } from '../../assets/js/lib/math/graph-core.mjs';
import { fieldArrow, readVectorField } from '../../assets/js/lib/math/vector-field.mjs';

const GRID = { xMin: -3, xMax: 3, yMin: -3, yMax: 3, unit: 40, grid: false };
const close = (a, b, tol, message) => assert.ok(Math.abs(a - b) <= tol, `${message ?? ''} ${a} vs ${b} (±${tol})`);
const near = (p, q, tol, message) => p.forEach((c, i) => close(c, q[i], tol, message));
const subpaths = (el) => (el ? el.attrs.d.split('M ').filter(Boolean).map((s) => s.match(/-?[\d.]+/g).map(Number)) : []);
/** the field of a figure: shafts [x0, y0, x1, y1], heads [tip, wing, wing] flat, dots */
const fieldOf = (out) => {
  const paths = out.els.filter((e) => e.tag === 'path');
  return {
    shafts: subpaths(paths.find((e) => e.attrs.strokeWidth === '1' && e.attrs.fill === 'none')),
    heads: subpaths(paths.find((e) => e.attrs.fill === 'currentColor' && / Z/.test(e.attrs.d) && !e.attrs.opacity)),
    dots: subpaths(paths.find((e) => / a /.test(e.attrs.d))).map(([x, y, r]) => [x + r, y, r]),
  };
};
const heads = (out) => out.els.filter((e) => e.tag === 'polygon' && e.attrs.fill === 'currentColor' && !e.attrs.opacity)
  .map((e) => e.attrs.points.split(' ').map((p) => p.split(',').map(Number)));
const AXIS_HEADS = 4;
/** the direction heads: centre and unit direction, y up */
const marks = (out, skip = AXIS_HEADS) => heads(out).slice(skip).map(([tip, a, b]) => {
  const base = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], d = [tip[0] - base[0], base[1] - tip[1]];
  return { at: [(tip[0] + base[0]) / 2, (tip[1] + base[1]) / 2], dir: d.map((v) => v / Math.hypot(...d)) };
});

test('each arrow of a field is scale·F, from its lattice point to its exact end', () => {
  const out = buildGraph({ ...GRID, xUnit: 40, yUnit: 25, vectorField: { P: '-y', Q: 'x/2+1', xStep: 1, yStep: 1, scale: 0.4 } });
  const { shafts, heads: tips } = fieldOf(out);
  assert.ok(shafts.length > 35);
  shafts.forEach(([x0, y0], i) => {
    const [x, y] = out.map.toMath([x0, y0]).map((v) => Math.round(v));
    near(out.map.toMath([x0, y0]), [x, y], 1e-3);
    near(tips[i].slice(0, 2), out.map.toPx([x + 0.4 * -y, y + 0.4 * (x / 2 + 1)]), 0.011, `tip at (${x}, ${y})`);
  });
});

test('a head is a closed triangle on the arrow’s own line, never longer than three quarters of it', () => {
  for (const L of [2.6, 4, 7.9, 8.1, 30]) {
    const b = [L * Math.cos(0.7), L * Math.sin(0.7)];
    const { shaft, head: [tip, w1, w2] } = fieldArrow([0, 0], b);
    assert.deepEqual(tip, b);
    const base = [(w1[0] + w2[0]) / 2, (w1[1] + w2[1]) / 2];
    close(base[0] * b[1] - base[1] * b[0], 0, 1e-9, 'base on the line');
    close(Math.hypot(tip[0] - base[0], tip[1] - base[1]), Math.min(6, 0.75 * L), 1e-9);
    close(Math.hypot(...shaft[1]), L - (5 / 6) * Math.min(6, 0.75 * L), 1e-9, 'the shaft ends inside the head');
  }
  assert.equal(fieldArrow([5, 5], [5, 5]), null);
  assert.equal(fieldArrow([0, 0], [2.4, 0]), null);
});

test('with no scale the longest arrow is 0.9 of the lattice spacing, and unitLength makes them all one length', () => {
  const read = (spec) => readVectorField({ P: 'x', Q: 'y', xStep: 1, yStep: 1, ...spec }, { where: 'f', letters: ['x', 'y'], range: () => [-3, 3], project: ([x, y]) => [40 * x, -40 * y] });
  const lengths = ({ vectors }) => vectors.map(({ from, to }) => Math.hypot(to[0] - from[0], to[1] - from[1]));
  close(Math.max(...lengths(read({}))), 0.9, 1e-12);
  const unit = lengths(read({ unitLength: 0.5 }));
  assert.equal(unit.filter((l) => l === 0).length, 1); // the zero vector has no direction
  for (const l of unit) if (l) close(l, 0.5, 1e-12);
  const centred = read({ centered: true, scale: 0.2 }).vectors.find(({ from }) => Math.abs(from[0] - 1.8) < 1e-9 && from[1] === 0);
  near(centred.to, [2.2, 0], 1e-12);
});

test('a zero vector is a dot smaller than any arrow, `dots` marks every tail, and undefined or excluded points draw nothing', () => {
  const zero = fieldOf(buildGraph({ ...GRID, vectorField: { P: 'x', Q: 'y', xStep: 1, yStep: 1 } }));
  assert.equal(zero.dots.length, 1);
  assert.equal(zero.dots[0][2], 0.7);
  const tails = fieldOf(buildGraph({ ...GRID, vectorField: { P: '1', Q: '1', xStep: 1, yStep: 1, dots: true } }));
  assert.equal(tails.dots.length, tails.shafts.length);
  const whirl = { P: 'y/(x^2+y^2)', Q: '-x/(x^2+y^2)', xStep: 1, yStep: 1, xFrom: -2, xTo: 2, yFrom: -2, yTo: 2 };
  assert.equal(fieldOf(buildGraph({ ...GRID, vectorField: whirl })).shafts.length, 24);
  assert.equal(fieldOf(buildGraph({ ...GRID, vectorField: { ...whirl, exclude: [{ at: [0, 0], r: 1.2 }] } })).shafts.length, 20);
});

test('an arrow that a label or a tick digit would cut is left out whole, and the viewBox holds one that leaves the window', () => {
  const field = { P: '1', Q: '0', xStep: 0.5, yStep: 0.5, scale: 0.4 };
  const bare = fieldOf(buildGraph({ ...GRID, vectorField: field })).shafts.length;
  const labelled = buildGraph({ ...GRID, tickLabels: true, vectorField: field, texts: [{ at: [1, 1.4], text: 'Curve C' }] });
  const { shafts, heads: tips } = fieldOf(labelled);
  assert.ok(shafts.length < bare - 5);
  for (const t of labelled.els.filter((e) => e.tag === 'text' && /^−?\d$/.test(e.text))) {
    const x = +t.attrs.x + (t.attrs.textAnchor === 'end' ? -3 : 0), y = +t.attrs.y - 4;
    shafts.forEach(([x0, y0], i) => assert.ok(!(Math.abs(y0 - y) < 5 && x > x0 && x < tips[i][0]), `an arrow through the digit ${t.text}`));
  }
  const wide = buildGraph({ ...GRID, vectorField: { P: '1', Q: '0', xStep: 1, yStep: 1, scale: 2 } });
  assert.ok(wide.box.x + wide.box.w >= Math.max(...fieldOf(wide).heads.map((h) => h[0])));
});

test('a malformed field is refused with the reason', () => {
  const refused = (field, pattern, extra = {}) => assert.throws(() => buildGraph({ ...GRID, ...extra, vectorField: { P: 'x', Q: 'y', xStep: 1, yStep: 1, ...field } }), pattern);
  refused({ Q: undefined }, /needs Q, a formula in x, y/);
  refused({ P: 'xz' }, /vectorField\.P "xz" cannot be read — unknown name "z"/);
  refused({ R: '1' }, /unknown key "R"/);
  refused({ xStep: 0 }, /xStep must be above 0/);
  refused({ xTo: 9 }, /must lie inside the window/);
  refused({ scale: 1, unitLength: 1 }, /not both/);
  refused({ P: '0', Q: '0' }, /zero or undefined at every point/);
  refused({ xStep: 0.05, yStep: 0.05 }, /more than 2500/);
  refused({}, /slopeField or a vectorField/, { slopeField: { f: 'x', xStep: 1, yStep: 1 } });
  assert.throws(() => buildSpace({ vectorField: { P: 'x', Q: 'q', R: '0' } }), /vectorField\.Q "q" cannot be read — .*the variables are x, y and z/);
  assert.throws(() => buildSpace({ vectorField: { P: 'x', Q: 'y', R: 'z', xStep: 1 } }), /needs xFrom and xTo \(or a window/);
});

const SPACE = { projection: { azimuth: 30, elevation: 20 }, unit: 50 };
const CUBE = { xFrom: -1, xTo: 1, xStep: 1, yFrom: -1, yTo: 1, yStep: 1, zFrom: -1, zTo: 1, zStep: 1 };

test('a field in space: each arrow is the projection of scale·F, z read as a variable', () => {
  const out = buildSpace({ ...SPACE, vectorField: { ...CUBE, P: 'y-z', Q: 'xz^2', R: '1-z/2', scale: 0.5 } });
  const { shafts, heads: tips } = fieldOf(out);
  let seen = 0;
  for (const x of [-1, 0, 1]) for (const y of [-1, 0, 1]) for (const z of [-1, 0, 1]) {
    const a = out.project([x, y, z]), b = out.project([x + (y - z) / 2, y + (x * z * z) / 2, z + (1 - z / 2) / 2]);
    if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 2.5) continue;
    const i = shafts.findIndex((s, k) => Math.hypot(s[0] - a[0], s[1] - a[1]) < 0.02 && Math.hypot(tips[k][0] - b[0], tips[k][1] - b[1]) < 0.02);
    assert.ok(i >= 0, `no arrow for (${x}, ${y}, ${z})`);
    seen++;
  }
  assert.equal(seen, shafts.length);
  assert.ok(seen > 20);
});

test('an opaque face leaves out an arrow it hides, whole; glass, `hidden: "show"`, and a front arrow do not', () => {
  const count = (extra, field = {}) => fieldOf(buildSpace({ ...SPACE, vectorField: { ...CUBE, P: '0', Q: '0', R: '1', scale: 0.3, ...field }, ...extra })).shafts.length;
  const sphere = (o) => ({ quadrics: [{ kind: 'sphere', r: 0.9, ...o }] });
  assert.equal(count({}), 27);
  assert.ok(count(sphere({})) < 27);
  assert.equal(count(sphere({ opaque: 'glass' })), 27);
  assert.equal(count(sphere({}), { hidden: 'show' }), 27);
  const plane = { polygons: [{ points: [[-9, -9, -9], [-9, 9, -9], [-9, 9, 9], [-9, -9, 9]] }] };
  assert.equal(count(plane), 27); // behind every arrow
  assert.throws(() => count({}, { hidden: 'dashed' }), /hidden must be "omit", "show"/);
});

test('a lattice of one layer needs no step, and an arrow under a label in space is left out', () => {
  const layer = { P: '0', Q: 'z', R: '-y', xFrom: 0, xTo: 0, yFrom: -1, yTo: 1, yStep: 0.5, zFrom: -1, zTo: 1, zStep: 0.5 };
  const n = fieldOf(buildSpace({ ...SPACE, vectorField: layer })).shafts.length;
  assert.equal(n, 24);
  assert.ok(fieldOf(buildSpace({ ...SPACE, vectorField: layer, texts: [{ at: [0, 0.5, 0.5], text: 'S' }] })).shafts.length < n);
});

test('orientation on a graph’s segment, polyline, and circle: heads centred at the stated places, along the travel', () => {
  const at = (out, p) => out.map.toPx(p);
  const seg = buildGraph({ ...GRID, segments: [{ from: [0, 0], to: [2, 2], orientation: [0.25, 0.75] }] });
  const [a, b] = marks(seg);
  near(a.at, at(seg, [0.5, 0.5]), 0.1); near(b.at, at(seg, [1.5, 1.5]), 0.1);
  near(a.dir, [Math.SQRT1_2, Math.SQRT1_2], 0.02);
  const square = buildGraph({ ...GRID, polylines: [{ through: [[0, 0], [2, 0], [2, 1], [0, 1], [0, 0]], orientation: true }] });
  assert.deepEqual(marks(square).map((m) => m.dir.map((v) => Math.round(v) + 0)), [[1, 0], [0, 1], [-1, 0], [0, -1]]);
  near(marks(square)[1].at, at(square, [2, 0.5]), 0.1);
  const ring = (o) => buildGraph({ ...GRID, circles: [{ at: [0, 0], r: 2, orientation: [90, 180], ...o }] });
  near(marks(ring())[0].dir, [-1, 0], 0.02); near(marks(ring())[1].dir, [0, -1], 0.02);
  near(marks(ring({ from: 360, to: 0 }))[0].dir, [1, 0], 0.02, 'from 360 to 0 is clockwise');
  assert.throws(() => ring({ orientation: [400] }), /circle orientation 400 must be a number from 0 to 360, degrees/);
  assert.throws(() => buildGraph({ ...GRID, segments: [{ from: [0, 0], to: [0.1, 0], orientation: true }] }), /shorter than the arrowhead/);
  assert.throws(() => buildGraph({ ...GRID, segments: [{ from: [0, 0], to: [1, 0], faint: true, orientation: true }] }), /faint/);
});

test('orientation in space, and an omitted stretch keeps no head', () => {
  const draw = (o, extra = {}) => buildSpace({ ...SPACE, ...o, ...extra });
  const path = draw({ polylines: [{ through: [[0, 0, 0], [1, 0, 0], [1, 2, 0]], orientation: true }] });
  const m = marks(path, 0);
  assert.equal(m.length, 2);
  near(m[1].at, path.project([1, 1, 0]), 0.1);
  const circle = draw({ circles: [{ r: 1.5, plane: 'xy', orientation: [0, 120] }] });
  near(marks(circle, 0)[0].at, circle.project([1.5, 0, 0]), 0.6);
  assert.equal(marks(draw({ segments: [{ from: [0, 0, 0], to: [0, 0, 2], orientation: true }] }), 0)[0].dir[1], 1);
  const dome = { quadrics: [{ kind: 'sphere', r: 1.5, from: 0 }] };
  const back = (hidden) => heads(draw({ circles: [{ r: 1.5, plane: 'xy', orientation: [30, 210], hidden }] }, dome)).length;
  assert.equal(back('dashed'), 2);
  assert.equal(back('omit'), 1);
  assert.throws(() => draw({ circles: [{ r: 1, plane: 'xy', from: 0, to: 90, orientation: [120] }] }), /not inside the arc, 0 to 90 degrees/);
});

test('a short vector in space has a head shorter than itself', () => {
  const out = buildSpace({ ...SPACE, vectors: [{ to: [0, 0, 0.12] }] });
  const [[tip, a, b]] = heads(out), L = Math.hypot(...out.project([0, 0, 0.12]));
  close(Math.hypot(tip[0] - (a[0] + b[0]) / 2, tip[1] - (a[1] + b[1]) / 2), 0.75 * L, 0.02);
});

test('a region with holes is one even-odd path, and a boundary may come in pieces', () => {
  const disc = (h, r) => ({ x: `${h}+${r}cos(t)`, y: `${r}sin(t)`, from: 0, to: '2pi' });
  const out = buildGraph({ ...GRID, areas: [{ parametric: disc(0, 2.5), holes: [disc(-1, 0.5), disc(1, 0.5)] }] });
  const [fill] = out.els.filter((e) => e.attrs.fillRule === 'evenodd');
  assert.equal(fill.attrs.d.match(/M /g).length, 3);
  assert.equal(fill.attrs.opacity, '0.12');
  const pieces = buildGraph({ ...GRID, areas: [{ parametric: [{ x: 't', y: 't^2/2', from: 0, to: 2 }, { x: '2-t', y: '2-t', from: 0, to: 2 }] }] });
  const [ring] = pieces.els.filter((e) => e.tag === 'polygon' && e.attrs.opacity === '0.12');
  const pts = ring.attrs.points.split(' ').map((p) => pieces.map.toMath(p.split(',').map(Number)));
  const area = pts.reduce((s, [x, y], i) => { const [u, v] = pts[(i + 1) % pts.length]; return s + x * v - u * y; }, 0) / 2;
  close(area, 2 - 4 / 3, 0.01);
  assert.throws(() => buildGraph({ ...GRID, areas: [{ parametric: [disc(0, 1), disc(1, 1)], toPole: true }] }), /neither toPole nor inner/);
  assert.throws(() => buildGraph({ ...GRID, areas: [{ parametric: disc(0, 1), holes: [] }] }), /holes must be a list/);
});

test('axes: false draws no axis, letter, tick, or grid, with the origin in the window', () => {
  const out = buildGraph({ xMin: -3, xMax: 3, yMin: -3, yMax: 3, axes: false, circles: [{ at: [0, 0], r: 2 }] });
  assert.deepEqual(out.els.map((e) => e.tag), ['ellipse']);
  assert.throws(() => buildGraph({ axes: false, tickLabels: true }), /leaves out the x-axis/);
  assert.throws(() => buildGraph({ axes: false, grid: true }), /no axis and no grid/);
  assert.throws(() => buildGraph({ axes: false, guides: [[1, 1]] }), /segments/);
});

test('the seam of a Möbius strip, whose two ends meet reversed, is not an edge', () => {
  const strip = (to) => buildSpace({ ...SPACE, surfaces: [{ x: '(1.5+v*cos(u/2))*cos(u)', y: '(1.5+v*cos(u/2))*sin(u)', z: 'v*sin(u/2)', u: [0, to], v: [-0.4, 0.4], samples: [48, 4] }] });
  const onSeam = (out) => {
    const a = out.project([1.1, 0, 0]), b = out.project([1.9, 0, 0]);
    return out.els.filter((e) => e.tag === 'line' && [[e.attrs.x1, e.attrs.y1], [e.attrs.x2, e.attrs.y2]].every((p) => Math.min(Math.hypot(p[0] - a[0], p[1] - a[1]), Math.hypot(p[0] - b[0], p[1] - b[1])) < 0.1)).length;
  };
  assert.equal(onSeam(strip('2pi')), 0);
  assert.ok(onSeam(strip('1.5pi')) >= 1);
});
