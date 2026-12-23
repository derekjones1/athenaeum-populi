// Figures in three dimensions — buildSpace, `apfigure kind="space"`
// (Calculus Volume 3, Chapter 2, December 22, 2026). Pinned here: the
// parallel projection, the exact ellipse a circle or a sphere's outline
// projects to, the hidden-line rule (cut points against a quadric and a flat
// face, the three `hidden` modes, spans dashed by hand), the back-to-front
// order of the tinted faces, ticks and arrowheads on projected positions, the
// refusals, the gates that read a `space` spec, and every example the docs
// print.

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildGraph, buildSpace, toSvgString } from '../../assets/js/lib/math/graph-core.mjs';
import { figureNodes } from '../../assets/js/lib/math/figure-svg.mjs';
import { measureTextWidth } from '../../assets/js/lib/math/text-metrics.mjs';
import { flattenPath } from './svg-geometry.mjs';
import { pageSpecs, renderSpec } from './figure-regression.mjs';
import { lintHugo } from '../lint/lints.mjs';
import { figureHyphenHits } from '../lint/figure-hyphen.mjs';

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const DEG = Math.PI / 180;
const draw = (spec) => buildSpace({ ariaLabel: 'A figure in space.', ...spec });
const close = (a, b, tol, message) => assert.ok(Math.abs(a - b) <= tol, `${message ?? ''} ${a} vs ${b} (±${tol})`);
const near = (p, q, tol = 0.011, message) => { close(p[0], q[0], tol, message); close(p[1], q[1], tol, message); };
const linesOf = (out) => out.els.filter((e) => e.tag === 'line').map((e) => ({ a: [+e.attrs.x1, +e.attrs.y1], b: [+e.attrs.x2, +e.attrs.y2], dash: e.attrs.strokeDasharray, width: e.attrs.strokeWidth, opacity: e.attrs.opacity }));
const headsOf = (out) => out.els.filter((e) => e.tag === 'polygon').map((e) => e.attrs.points.split(' ').map((p) => p.split(',').map(Number)));
const pathsOf = (out) => out.els.filter((e) => e.tag === 'path');
const textsOf = (out) => out.els.filter((e) => e.tag === 'text');
/** every arc of a path: [{ rx, ry, rotation }] */
const arcsOf = (path) => [...path.attrs.d.matchAll(/A ([\d.-]+) ([\d.-]+) ([\d.-]+) ([01]) ([01]) /g)].map((m) => ({ rx: +m[1], ry: +m[2], rotation: +m[3] }));
/** the semi-axes of the image of the unit circle under the 2×2 map with columns p and q, longest first */
const semiAxes = (p, q) => {
  const a = p[0] * p[0] + q[0] * q[0], b = p[0] * p[1] + q[0] * q[1], d = p[1] * p[1] + q[1] * q[1];
  const mid = (a + d) / 2, r = Math.hypot((a - d) / 2, b);
  return [Math.sqrt(mid + r), Math.sqrt(Math.max(0, mid - r))];
};
const sorted = (rx, ry) => [Math.max(rx, ry), Math.min(rx, ry)];

test('projection: the default, three stated axes, and an orthographic view', () => {
  const plain = draw({ points: [{ at: [0, 0, 0] }] });
  near(plain.project([0, 2, 0]), [60, 0], 1e-9); // y: 30 px a unit, to the right
  near(plain.project([0, 0, 2]), [0, -60], 1e-9); // z: up
  near(plain.project([2, 0, 0]), [30 * Math.cos(225 * DEG), -30 * Math.sin(225 * DEG)], 1e-9); // x: half scale, lower left
  const fitted = draw({ unit: 40, projection: { x: [200, 0.9], y: [-20, 1], z: [90, 1.1] }, points: [{ at: [0, 0, 0] }] });
  near(fitted.project([1, 2, 3]), [36 * Math.cos(200 * DEG) + 80 * Math.cos(20 * DEG), -(36 * Math.sin(200 * DEG) - 80 * Math.sin(20 * DEG) + 132)], 1e-9);
  // the line of sight is the one direction the projection flattens, and it points at a viewer above
  for (const out of [plain, fitted]) {
    near(out.project(out.toViewer), [0, 0], 1e-9, 'line of sight');
    close(Math.hypot(...out.toViewer), 1, 1e-12);
    assert.ok(out.toViewer[2] > 0);
    close(out.depth(out.toViewer), 1, 1e-12);
  }
  const below = draw({ view: 'below', points: [{ at: [0, 0, 0] }] });
  assert.ok(below.toViewer[2] < 0);
  // orthographic: the viewer at azimuth 30°, elevation 20°; lengths across the line of sight are true
  const ortho = draw({ unit: 50, projection: { azimuth: 30, elevation: 20 }, points: [{ at: [0, 0, 0] }] });
  near(ortho.toViewer, [Math.cos(20 * DEG) * Math.cos(30 * DEG), Math.cos(20 * DEG) * Math.sin(30 * DEG)], 1e-12);
  near(ortho.project(ortho.toViewer), [0, 0], 1e-9);
  near(ortho.project([0, 0, 1]), [0, -50 * Math.cos(20 * DEG)], 1e-9);
  close(Math.hypot(...ortho.project([-Math.sin(30 * DEG), Math.cos(30 * DEG), 0])), 50, 1e-9);
  // a point is drawn where it projects
  const dot = draw({ points: [{ at: [1, 2, 3] }] }).els.find((e) => e.tag === 'circle');
  near([+dot.attrs.cx, +dot.attrs.cy], plain.project([1, 2, 3]));
});

test('a sphere is outlined by one exact ellipse — a circle under an orthographic view', () => {
  const round = draw({ unit: 40, projection: { azimuth: 35, elevation: 25 }, quadrics: [{ kind: 'sphere', at: [1, 2, 0.5], r: 2 }] });
  assert.equal(round.els.filter((e) => e.tag === 'polyline' || e.tag === 'line').length, 0, 'no sampled outline');
  const [outline] = pathsOf(round);
  assert.equal(pathsOf(round).length, 1);
  const centre = round.project([1, 2, 0.5]);
  for (const arc of arcsOf(outline)) { close(arc.rx, 80, 0.006); close(arc.ry, 80, 0.006); }
  assert.equal(arcsOf(outline).length, 4);
  for (const { pts } of flattenPath(outline.attrs.d)) for (const p of pts) close(Math.hypot(p[0] - centre[0], p[1] - centre[1]), 80, 0.02, 'on the circle');
  // under an oblique projection the outline is the ellipse the sphere's shadow is: semi-axes from the map itself
  const projection = { x: [225, 0.5], y: [0, 1], z: [90, 1] };
  const oblique = draw({ unit: 40, projection, quadrics: [{ kind: 'sphere', r: 2 }] });
  const cols = [oblique.project([1, 0, 0]), oblique.project([0, 1, 0]), oblique.project([0, 0, 1])];
  const a = cols.reduce((s, c) => s + c[0] * c[0], 0), b = cols.reduce((s, c) => s + c[0] * c[1], 0), d = cols.reduce((s, c) => s + c[1] * c[1], 0);
  const expected = [Math.sqrt((a + d) / 2 + Math.hypot((a - d) / 2, b)) * 2, Math.sqrt((a + d) / 2 - Math.hypot((a - d) / 2, b)) * 2];
  const [arc] = arcsOf(pathsOf(oblique)[0]);
  close(sorted(arc.rx, arc.ry)[0], expected[0], 0.006); close(sorted(arc.rx, arc.ry)[1], expected[1], 0.006);
  // an ellipsoid with the equation's own constants, likewise one ellipse
  const egg = draw({ projection: { azimuth: 90, elevation: 0 }, quadrics: [{ kind: 'ellipsoid', a: 1, b: 2, c: 3 }] });
  const [eggArc] = arcsOf(pathsOf(egg)[0]); // seen along the y-axis: semi-axes a and c
  close(sorted(eggArc.rx, eggArc.ry)[0], 90, 0.006); close(sorted(eggArc.rx, eggArc.ry)[1], 30, 0.006);
});

test('a circle in a plane is the exact ellipse it projects to, whole or as an arc', () => {
  const out = draw({ unit: 40, projection: { x: [210, 0.7], y: [-10, 1], z: [90, 1] }, circles: [{ at: [1, 1, 2], r: 1.5, plane: 'xy' }] });
  assert.equal(out.els.length, 1);
  const [ring] = pathsOf(out);
  const ex = out.project([1.5, 0, 0]), ey = out.project([0, 1.5, 0]);
  const expected = semiAxes(ex, ey);
  for (const arc of arcsOf(ring)) { close(sorted(arc.rx, arc.ry)[0], expected[0], 0.006); close(sorted(arc.rx, arc.ry)[1], expected[1], 0.006); }
  // every vertex of the flattened path is on the true ellipse: |M⁻¹(p − c)| = 1
  const c = out.project([1, 1, 2]), det = ex[0] * ey[1] - ex[1] * ey[0];
  for (const { pts } of flattenPath(ring.attrs.d)) {
    for (const p of pts) {
      const dx = p[0] - c[0], dy = p[1] - c[1];
      close(Math.hypot((dx * ey[1] - dy * ey[0]) / det, (dy * ex[0] - dx * ex[1]) / det), 1, 5e-4);
    }
  }
  // an arc ends where its angles say, and an ellipse is written with the equation's semi-axes
  const arc = draw({ circles: [{ r: 2, plane: 'yz', from: 0, to: 90 }] });
  const d = pathsOf(arc)[0].attrs.d.match(/[-\d.]+/g).map(Number);
  near([d[0], d[1]], arc.project([0, 2, 0])); near(d.slice(-2), arc.project([0, 0, 2]));
  const trace = draw({ circles: [{ at: [0, 0, 2], u: [2, 0, 0], v: [0, 3, 0] }] });
  const flat = flattenPath(pathsOf(trace)[0].attrs.d)[0].pts;
  near(flat[0], trace.project([2, 0, 2])); near(flat.at(-1), trace.project([2, 0, 2]));
  // seen edge-on a circle is a straight stroke, not a zero-width arc
  const edge = draw({ projection: { azimuth: 0, elevation: 0 }, circles: [{ r: 1, plane: 'xz' }] });
  assert.equal(pathsOf(edge).length, 0);
  assert.ok(edge.els.every((e) => e.tag === 'line' || e.tag === 'polyline'));
});

test('axes: ticks and digits on projected positions, arrowheads on the tips, spans dashed by hand', () => {
  const out = draw({ unit: 40, projection: { x: [210, 0.7], y: [-10, 1], z: [90, 1] }, axes: { x: { from: -2, to: 4, tickStep: 1, tickLabels: true, dashed: [[-2, 0]] }, y: [0, 4], z: { from: 0, to: 3, label: false, arrows: false, tickStep: 1, tickLabels: [2], bareTicks: [] } } });
  const lines = linesOf(out);
  const mid = (l) => [(l.a[0] + l.b[0]) / 2, (l.a[1] + l.b[1]) / 2];
  const ticks = lines.filter((l) => Math.abs(Math.hypot(l.b[0] - l.a[0], l.b[1] - l.a[1]) - 6) < 0.02);
  // x: ticks at −2 (its plain end), −1, 1, 2, 3 — none at 0, none under the arrowhead at 4; z: 1, 2, 3
  const expected = [[-2, 0, 0], [-1, 0, 0], [1, 0, 0], [2, 0, 0], [3, 0, 0], [0, 0, 1], [0, 0, 2], [0, 0, 3]];
  assert.equal(ticks.length, expected.length);
  for (const p of expected) assert.ok(ticks.some((l) => Math.hypot(mid(l)[0] - out.project(p)[0], mid(l)[1] - out.project(p)[1]) < 0.011), `a tick at ${p}`);
  assert.deepEqual(textsOf(out).map((t) => t.text).sort(), ['1', '2', '2', '3', 'x', 'y', '−1', '−2']);
  assert.deepEqual(out.knockout.texts.map((t) => t.text).sort(), ['1', '2', '2', '3', '−1', '−2'], 'strokes pass behind the digits');
  // the dashed span is one dashed line from −2 to 0, and the axis runs on solid to the base of its head
  const dashed = lines.filter((l) => l.dash);
  assert.equal(dashed.length, 1);
  near(dashed[0].a, out.project([-2, 0, 0])); near(dashed[0].b, out.project([0, 0, 0]));
  const tipX = out.project([4, 0, 0]);
  const solid = lines.find((l) => !l.dash && Math.hypot(l.a[0], l.a[1]) < 0.011 && Math.hypot(l.b[0] - tipX[0], l.b[1] - tipX[1]) < 9);
  close(Math.hypot(solid.b[0] - tipX[0], solid.b[1] - tipX[1]), 8, 0.02, 'the shaft stops under the head');
  // two heads (x and y; z takes none), each with its apex on the axis's end, 10 long and 7 wide
  const heads = headsOf(out);
  assert.equal(heads.length, 2);
  for (const [k, tip] of [[0, tipX], [1, out.project([0, 4, 0])]]) {
    const head = heads.find((h) => Math.hypot(h[0][0] - tip[0], h[0][1] - tip[1]) < 0.011);
    assert.ok(head, `a head on axis ${k}`);
    const base = [(head[1][0] + head[2][0]) / 2, (head[1][1] + head[2][1]) / 2];
    close(Math.hypot(base[0] - tip[0], base[1] - tip[1]), 10, 0.02);
    close(Math.hypot(head[1][0] - head[2][0], head[1][1] - head[2][1]), 7, 0.02);
  }
});

test('vectors, segments, lines and angle arcs: heads end on the tip and the shaft never pokes past it', () => {
  const out = draw({ vectors: [{ from: [0, 0, 1], to: [1, 3, 2], label: 'v' }] });
  const tip = out.project([1, 3, 2]), tail = out.project([0, 0, 1]);
  const [head] = headsOf(out), [shaft] = linesOf(out);
  near(head[0], tip);
  near(shaft.a, tail);
  const along = [(tip[0] - tail[0]) / Math.hypot(tip[0] - tail[0], tip[1] - tail[1]), (tip[1] - tail[1]) / Math.hypot(tip[0] - tail[0], tip[1] - tail[1])];
  near(shaft.b, [tip[0] - 8 * along[0], tip[1] - 8 * along[1]], 0.02);
  assert.equal(shaft.width, '1.8');
  assert.equal(textsOf(out)[0].attrs.fontWeight, 'bold');
  // a segment with both arrows; a line through a point, cut off by the window
  const both = draw({ segments: [{ from: [0, 0, 0], to: [0, 4, 0], arrows: true }] });
  assert.deepEqual(headsOf(both).map((h) => h[0]).sort((p, q) => p[0] - q[0]), [[0, 0], [120, 0]]);
  const line = draw({ window: { x: [0, 2], y: [0, 4], z: [0, 3] }, lines: [{ through: [1, 2, 1], direction: [0, 1, 0] }] });
  near(linesOf(line)[0].a, line.project([1, 0, 1])); near(linesOf(line)[0].b, line.project([1, 4, 1]));
  // an angle arc is an exact arc from the first direction to the second, its head on the far end
  const angle = draw({ angles: [{ from: [0, 0, 1], to: [0, 1, 1], r: 2, label: 'φ', arrows: 'end' }] });
  const d = pathsOf(angle)[0].attrs.d.match(/[-\d.]+/g).map(Number);
  near([d[0], d[1]], angle.project([0, 0, 2]));
  near(headsOf(angle)[0][0], angle.project([0, Math.SQRT2, Math.SQRT2]));
  for (const arc of arcsOf(pathsOf(angle)[0])) { close(arc.rx, 60, 0.006); close(arc.ry, 60, 0.006); }
  assert.equal(textsOf(angle)[0].text, 'φ');
  const square = draw({ angles: [{ at: [1, 1, 0], from: [0, 0, 1], to: [0, -1, 0], r: 0.3, rightAngle: true }] });
  assert.equal(linesOf(square).length, 2);
  near(linesOf(square)[0].b, square.project([1, 0.7, 0.3]));
});

test('hidden lines: an axis is cut exactly where a cylinder hides it', () => {
  const spec = { unit: 40, projection: { x: [210, 0.7], y: [-10, 1], z: [90, 1] }, axes: { x: { from: -6, to: 6, arrows: false, label: false } }, quadrics: [{ kind: 'cylinder', r: 2, from: -5, to: 5, outline: false, fill: false, opaque: true }] };
  const out = draw(spec);
  // a point (t, 0, 0) is hidden from the viewer by the cylinder x² + y² = 4 from the far tangent of its
  // line of sight to where the axis comes out of the near wall at t = 2
  const [dx, dy] = out.toViewer;
  const cut = -2 * Math.hypot(dx, dy) / Math.abs(dy);
  const lines = linesOf(out);
  assert.equal(lines.length, 3);
  near(lines[0].a, out.project([-6, 0, 0])); near(lines[0].b, out.project([cut, 0, 0]));
  near(lines[1].a, out.project([cut, 0, 0])); near(lines[1].b, out.project([2, 0, 0]));
  near(lines[2].a, out.project([2, 0, 0])); near(lines[2].b, out.project([6, 0, 0]));
  assert.deepEqual(lines.map((l) => [l.dash, l.width]), [[undefined, '1'], ['4 3', '1'], [undefined, '1']]);
  // the three modes, and a face that is not opaque hides nothing
  const mode = (hidden, quadric = {}) => linesOf(draw({ ...spec, axes: { x: { ...spec.axes.x, hidden } }, quadrics: [{ ...spec.quadrics[0], ...quadric }] }));
  assert.equal(mode('omit').length, 2);
  assert.equal(mode('show').length, 1);
  assert.equal(mode('dashed', { opaque: false }).length, 1);
  assert.equal(linesOf(draw({ ...spec, hidden: 'omit' })).length, 2, 'the figure-wide default');
  // a span dashed by hand keeps the hand's dash through the hidden stretch
  assert.deepEqual(mode(undefined).map((l) => l.dash), [undefined, '4 3', undefined]);
  const byHand = linesOf(draw({ ...spec, axes: { x: { ...spec.axes.x, dashed: [[-6, 0]] } } }));
  assert.deepEqual(byHand.map((l) => l.dash), ['5 4', '4 3', undefined]);
  near(byHand[0].b, out.project([0, 0, 0]));
});

test('hidden lines: flat faces, a sphere, and a tessellated surface', () => {
  // a segment through the plane z = 0, seen from above: its lower part is hidden up to the plane
  const pierced = draw({ planes: [{ z: 0, within: { x: [-5, 5], y: [-5, 5], z: [-1, 1] } }], segments: [{ from: [0, 0, -1], to: [0, 0, 1] }] });
  const stem = linesOf(pierced).filter((l) => l.width !== '1.3');
  assert.deepEqual(stem.map((l) => l.dash), ['4 3', undefined]);
  near(stem[0].b, pierced.project([0, 0, 0])); near(stem[1].a, pierced.project([0, 0, 0]));
  // seen from below, the other half
  const under = linesOf(draw({ view: 'below', planes: [{ z: 0, within: { x: [-5, 5], y: [-5, 5], z: [-1, 1] } }], segments: [{ from: [0, 0, -1], to: [0, 0, 1] }] })).filter((l) => l.width !== '1.3');
  assert.deepEqual(under.map((l) => l.dash), [undefined, '4 3']);
  // a radius of a sphere is hidden until it reaches the surface; the centre's dot is drawn all the same
  const ball = draw({ projection: { azimuth: 20, elevation: 15 }, quadrics: [{ kind: 'sphere', r: 2 }], segments: [{ from: [0, 0, 0], to: [0, 3, 3] }], points: [{ at: [0, 0, 0] }] });
  const radius = linesOf(ball);
  assert.deepEqual(radius.map((l) => l.dash), ['4 3', undefined]);
  near(radius[0].b, ball.project([0, Math.SQRT2, Math.SQRT2]));
  assert.equal(ball.els.filter((e) => e.tag === 'circle').length, 1);
  // a sphere's own equator: the far half is hidden, the near half is drawn — two half-ellipses
  const equator = draw({ projection: { azimuth: 20, elevation: 15 }, quadrics: [{ kind: 'sphere', r: 2, outline: false }], circles: [{ r: 2, plane: 'xy' }] });
  assert.deepEqual(pathsOf(equator).map((p) => p.attrs.strokeDasharray).sort(), ['4 3', undefined].sort());
  // a `surfaces` entry hides a stroke on its tessellation: to three quarters of a pixel
  const sheet = draw({ surfaces: [{ x: 'u', y: 'v', z: '0', u: [-5, 5], v: [-5, 5], outline: false }], segments: [{ from: [0, 0, -1], to: [0, 0, 1] }] });
  const through = linesOf(sheet);
  assert.deepEqual(through.map((l) => l.dash), ['4 3', undefined]);
  near(through[0].b, sheet.project([0, 0, 0]), 0.8);
});

test('a cylinder and a cone: straight outlines tangent to exact rims, the hidden half of a rim left out', () => {
  const out = draw({ unit: 40, projection: { x: [210, 0.7], y: [-10, 1], z: [90, 1] }, quadrics: [{ kind: 'cylinder', r: 2, from: 0, to: 3 }] });
  // the two outline rulings are single straight lines at the angles where the wall turns from the viewer
  const [dx, dy] = out.toViewer, n = Math.hypot(dx, dy);
  const rulings = linesOf(out);
  assert.equal(rulings.length, 2);
  for (const sign of [1, -1]) {
    const foot = [(-sign * 2 * dy) / n, (sign * 2 * dx) / n];
    const line = rulings.find((l) => Math.hypot(l.a[0] - out.project([...foot, 0])[0], l.a[1] - out.project([...foot, 0])[1]) < 0.02 || Math.hypot(l.b[0] - out.project([...foot, 0])[0], l.b[1] - out.project([...foot, 0])[1]) < 0.02);
    assert.ok(line, 'a ruling from the foot of the outline');
    const top = out.project([...foot, 3]);
    assert.ok(Math.min(Math.hypot(line.a[0] - top[0], line.a[1] - top[1]), Math.hypot(line.b[0] - top[0], line.b[1] - top[1])) < 0.02);
  }
  // rims: the whole top (seen through the open end) and the near half of the bottom — exact arcs, 4 + 2 quarter turns
  const rims = pathsOf(out);
  assert.equal(rims.length, 2);
  assert.deepEqual(rims.map((p) => arcsOf(p).length).sort(), [2, 4]);
  // the tint: the wall facing the viewer at the fill, the inside seen through the top darker
  assert.deepEqual([...new Set(out.shading.polys.map((p) => p.level))].sort(), [0.12, 0.22]);
  // a cone's outline is two straight strokes from its vertex (one stroke bent at the vertex, or two)
  const cone = draw({ quadrics: [{ kind: 'cone', a: 1, b: 1, c: 1, from: 0, to: 2 }] });
  const bent = cone.els.filter((e) => e.tag === 'polyline').map((e) => e.attrs.points.split(' ').map((p) => p.split(',').map(Number)));
  const sides = [...linesOf(cone).map((l) => [l.a, l.b]), ...bent.flatMap((pts) => pts.slice(1).map((p, i) => [pts[i], p]))];
  assert.equal(sides.length, 2);
  for (const [a, b] of sides) assert.ok(Math.min(Math.hypot(...a), Math.hypot(...b)) < 0.02, 'from the vertex');
});

test('every quadric kind draws from the equation\'s own constants, with or without a mesh', () => {
  const kinds = [
    { kind: 'sphere', r: 2 }, { kind: 'sphere', r: 2, from: 0 }, { kind: 'ellipsoid', a: 1, b: 2, c: 3 },
    { kind: 'cylinder', a: 2, b: 1, from: -1, to: 2 }, { kind: 'cylinder', r: 1, axis: 'x', from: -2, to: 2 },
    { kind: 'cone', a: 1, b: 2, from: -2, to: 2 }, { kind: 'paraboloid', a: 1, b: 2, to: 4 }, { kind: 'paraboloid', a: 1, b: 1, c: -1, at: [0, 0, 4], to: 0 },
    { kind: 'hyperbolic-paraboloid', a: 1, b: 1, x: [-2, 2], y: [-2, 2] }, { kind: 'hyperboloid-1', a: 1, b: 1, c: 1, from: -2, to: 2 },
    { kind: 'hyperboloid-2', a: 1, b: 1, c: 1, from: -3, to: 3 }, { kind: 'hyperboloid-2', a: 1, b: 1, c: 1, axis: 'y', from: 1, to: 3 },
  ];
  for (const q of kinds) {
    for (const mesh of [undefined, [12, 6]]) {
      const out = draw({ quadrics: [{ ...q, ...(mesh ? { mesh } : {}) }] });
      assert.ok(out.shading.polys.length > 0 && out.els.length > 0, JSON.stringify(q));
      for (const e of out.els) for (const v of Object.values(e.attrs)) assert.ok(!/NaN|Infinity/.test(String(v)), `${JSON.stringify(q)} ${e.tag}`);
      if (mesh) assert.ok(out.els.some((e) => e.attrs.strokeWidth === '0.6' && e.attrs.opacity === '0.5'), 'mesh strokes are hairlines');
    }
  }
  // the rim of z = x² + y²/4 at z = 4 is the ellipse with semi-axes 2 and 4, and the vertex is on the surface
  const bowl = draw({ projection: { azimuth: 0, elevation: 90 - 1e-9 }, unit: 10, quadrics: [{ kind: 'paraboloid', a: 1, b: 2, to: 4 }] });
  const rim = arcsOf(pathsOf(bowl)[0])[0];
  close(sorted(rim.rx, rim.ry)[0], 40, 0.006); close(sorted(rim.rx, rim.ry)[1], 20, 0.006);
  // a hyperboloid of two sheets has no point between its vertices
  const gap = draw({ quadrics: [{ kind: 'hyperboloid-2', a: 1, b: 1, c: 1, from: -3, to: 3, outline: false, fill: false, opaque: true }], segments: [{ from: [0, -3, 0], to: [0, 3, 0] }] });
  assert.equal(linesOf(gap).length, 1, 'nothing hides a segment in the gap');
});

test('tints are painted back to front: the nearer face last, crossing planes cut on their line', () => {
  const two = (view) => draw({ view, planes: [{ z: 0, within: { x: [0, 2], y: [0, 2], z: [-1, 1] }, fill: 0.1 }, { z: 1, within: { x: [0, 2], y: [0, 2], z: [0, 2] }, fill: 0.3 }] });
  assert.deepEqual(two('above').shading.polys.map((p) => p.level), [0.1, 0.3], 'from above, z = 1 is nearer');
  assert.deepEqual(two('below').shading.polys.map((p) => p.level), [0.3, 0.1], 'from below, z = 0 is nearer');
  // the same whatever order the spec lists them in
  const swapped = draw({ planes: [{ z: 1, within: { x: [0, 2], y: [0, 2], z: [0, 2] }, fill: 0.3 }, { z: 0, within: { x: [0, 2], y: [0, 2], z: [-1, 1] }, fill: 0.1 }] });
  assert.deepEqual(swapped.shading.polys.map((p) => p.level), [0.1, 0.3]);
  // two planes that cross: the second is cut along the line where they meet, and its far half is painted first
  const cross = draw({ planes: [{ z: 0, within: { x: [-2, 2], y: [-2, 2], z: [-1, 1] }, fill: 0.1 }, { x: 0, within: { x: [-1, 1], y: [-2, 2], z: [-2, 2] }, fill: 0.3 }] });
  assert.deepEqual(cross.shading.polys.map((p) => p.level), [0.3, 0.1, 0.3]);
  const onLine = [cross.project([0, -2, 0]), cross.project([0, 2, 0])].map((p) => p.map((v) => String(+v.toFixed(2))).join(','));
  for (const half of [cross.shading.polys[0], cross.shading.polys[2]]) for (const p of onLine) assert.ok(half.points.split(' ').includes(p), 'cut on the line of intersection');
  // the facets of a sphere: far side first
  const ball = draw({ quadrics: [{ kind: 'sphere', r: 1 }] });
  assert.ok(ball.shading.polys.length > 500);
  // the renderers paint them opaque into a mask and show one currentColor rect through it
  const nodes = figureNodes(cross, 'k');
  assert.equal(nodes[0].tag, 'mask'); assert.equal(nodes[0].attrs.id, 'k-shade');
  assert.deepEqual(nodes[0].children.map((c) => c.attrs.fill), ['#4d4d4d', '#1a1a1a', '#4d4d4d']);
  assert.deepEqual([nodes[1].tag, nodes[1].attrs.fill, nodes[1].attrs.mask], ['rect', 'currentColor', 'url(#k-shade)']);
  const svg = toSvgString({ ariaLabel: 'x', planes: [{ z: 0, within: { x: [0, 1], y: [0, 1], z: [0, 1] } }] }, { builder: buildSpace });
  assert.match(svg, /<mask id="ap-knockout-shade"[^>]*>\s*<polygon [^>]*fill="#1f1f1f"/);
});

test('boxes, planes, polygons, guides, curves and surfaces', () => {
  // a box: twelve edges; "hidden" dashes the three behind; an edge may be left out
  const box = draw({ boxes: [{ from: [0, 0, 0], to: [2, 3, 1], dashed: 'hidden' }] });
  assert.equal(linesOf(box).length, 12);
  const back = linesOf(box).filter((l) => l.dash);
  assert.equal(back.length, 3);
  const far = box.project([0, 0, 0]); // the default viewer is in the first octant, so the origin is the far corner
  for (const l of back) assert.ok(Math.min(Math.hypot(l.a[0] - far[0], l.a[1] - far[1]), Math.hypot(l.b[0] - far[0], l.b[1] - far[1])) < 0.011);
  assert.equal(linesOf(draw({ boxes: [{ from: [0, 0, 0], to: [2, 3, 1], omit: ['*00', '0*0', '00*'], dashed: true }] })).filter((l) => l.dash).length, 9);
  // a solid box hides its own far edges and what stands behind it
  const solid = draw({ boxes: [{ from: [0, 0, 0], to: [2, 3, 1], fill: true }] });
  assert.equal(linesOf(solid).length, 9);
  assert.equal(solid.shading.polys.length, 6);
  // a parallelepiped on three edge vectors
  const skew = draw({ boxes: [{ u: [0, 1, 3], v: [0, 4, 0], w: [-3, 2, 1], dashed: 'hidden' }] });
  assert.equal(linesOf(skew).filter((l) => l.dash).length, 3);
  // frame ticks sit on the edge
  const frame = draw({ boxes: [{ from: [0, 0, 0], to: [2, 2, 2], ticks: [{ edge: '*10', step: 1, along: 'y' }] }] });
  assert.deepEqual(textsOf(frame).map((t) => t.text), ['0', '1', '2']);
  // x + y + z = 1 in the unit cube is the triangle on the three intercepts
  const tri = draw({ planes: [{ normal: [1, 1, 1], d: 1, within: { x: [0, 1], y: [0, 1], z: [0, 1] } }] });
  assert.equal(linesOf(tri).length, 3);
  const corners = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((p) => tri.project(p));
  for (const l of linesOf(tri)) for (const end of [l.a, l.b]) assert.ok(corners.some((c) => Math.hypot(c[0] - end[0], c[1] - end[1]) < 0.011));
  assert.equal(tri.shading.polys.length, 1);
  // a plane's mesh: lines at the multiples of the step, hairlines
  const mesh = draw({ planes: [{ z: 0, within: { x: [0, 2], y: [0, 2], z: [0, 1] }, mesh: 0.5, stroke: false }] });
  assert.equal(linesOf(mesh).length, 6);
  assert.ok(linesOf(mesh).every((l) => l.width === '0.6' && l.opacity === '0.5'));
  // a parallelogram on two vectors, and guides down to the axes
  const para = draw({ polygons: [{ corner: [0, 0, 0], u: [0, 2, 0], v: [0, 1, 2], fill: false }] });
  assert.equal(linesOf(para).length, 4); assert.equal(para.shading, null);
  const drop = draw({ guides: [{ at: [2, 3, 2] }] });
  assert.equal(linesOf(drop).length, 3);
  assert.ok(linesOf(drop).every((l) => l.dash === '4 3'));
  assert.equal(linesOf(draw({ guides: [{ at: [2, 3, 2], kind: 'box' }] })).length, 9);
  // a helix: every vertex of the polyline on the curve, no chord sagging; a head where it ends
  const helix = draw({ unit: 40, curves: [{ x: 'cos(t)', y: 'sin(t)', z: 't/4', from: 0, to: '4pi', arrows: 'end', orientation: ['2pi'] }] });
  const run = helix.els.find((e) => e.tag === 'polyline').attrs.points.split(' ').map((p) => p.split(',').map(Number));
  near(run[0], helix.project([1, 0, 0]));
  assert.ok(run.length > 60);
  assert.equal(headsOf(helix).length, 2);
  near(headsOf(helix)[0][0], helix.project([1, 0, Math.PI]));
  // a parametric surface: tint, mesh hairlines, an outline, and a refusal where it is undefined
  const wave = draw({ surfaces: [{ x: 'u', y: 'v', z: 'sin(u)', u: [-3, 3], v: [0, 2], samples: [48, 2], mesh: [12, 2] }] });
  assert.equal(wave.shading.polys.length, 96);
  assert.ok(wave.els.some((e) => e.attrs.strokeWidth === '1.3'));
  assert.throws(() => draw({ surfaces: [{ x: 'u', y: 'v', z: 'ln(u)', u: [-1, 1], v: [0, 1] }] }), /surfaces\[0\]: the surface is undefined at u = -1, v = 0/);
});

// December 22, 2026 (Calculus Volume 3, 4.3): a stroke of a surface was hidden
// by the surface's own facets wherever the surface was steep to the line of
// sight — mesh and outline in crumbs. A facet's hit is now carried to the formulas.
const HEAT = { unit: 3, projection: { x: [205, 60], y: [-23, 1], z: [90, 10] }, surfaces: [{ x: 'u', y: 'v', z: '12sin(pi*u)exp(-0.05v)', u: [0, 1], v: [0, 100], mesh: [10, 20] }] };
const EGG = { unit: 8, projection: { x: [-23, 1], y: [40, 0.8], z: [90, 3] }, surfaces: [{ x: 'u', y: 'v', z: '2sin(u/3)cos(v/3)', u: [-20, 20], v: [-20, 20], mesh: [20, 20] }] };
const inkOf = (out, wanted) => out.els.filter((e) => (e.tag === 'line' || e.tag === 'polyline') && (e.attrs.opacity === '0.5') === (wanted === 'mesh'))
  .map((e) => (e.tag === 'line' ? [[+e.attrs.x1, +e.attrs.y1], [+e.attrs.x2, +e.attrs.y2]] : e.attrs.points.split(' ').map((p) => p.split(',').map(Number))));
const toSegment = (p, a, b) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy;
  const t = L ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L)) : 0;
  return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy);
};
const toInk = (p, ink) => Math.min(...ink.flatMap((pts) => pts.slice(1).map((q, i) => toSegment(p, pts[i], q))));

test('a steep surface: every mesh curve and the outline are whole strokes, at any tessellation', () => {
  for (const samples of [[48, 48], [24, 96], [160, 160]]) {
    const out = draw({ ...HEAT, surfaces: [{ ...HEAT.surfaces[0], samples }] });
    // 9 + 19 mesh curves, each whole or cut once at the fold (328 pieces and more before)
    const mesh = inkOf(out, 'mesh');
    assert.ok(mesh.length >= 28 && mesh.length <= 32, `${samples}: ${mesh.length} mesh strokes`);
    const edges = inkOf(out, 'edge');
    assert.ok(edges.length <= 6, `${samples}: ${edges.length} edge and outline strokes`);
    // the outline: for each v, where the surface turns from the viewer (z_u in proportion to the line of sight)
    const [dx, dy, dz] = out.toViewer;
    let seen = 0;
    for (let v = 2; v < 60; v += 0.5) {
      const E = Math.exp(-0.05 * v);
      const turn = (u) => -12 * Math.PI * Math.cos(Math.PI * u) * E * dx + 0.6 * Math.sin(Math.PI * u) * E * dy + dz;
      let lo = 0, hi = 0.5;
      if (turn(lo) * turn(hi) > 0) continue;
      for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (turn(m) * turn(lo) > 0) lo = m; else hi = m; }
      seen++;
      const d = toInk(out.project([lo, v, 12 * Math.sin(Math.PI * lo) * E]), edges);
      assert.ok(d < 0.1, `${samples}: the outline at v = ${v} is ${d.toFixed(2)} px from any stroke`);
    }
    assert.ok(seen > 40, `${seen} points of the outline looked at`);
  }
});

test('a folded surface: a mesh curve is drawn where the surface does not hide it, and nowhere else', () => {
  const out = draw(EGG);
  const [dx, dy, dz] = out.toViewer;
  const f = (x, y) => 2 * Math.sin(x / 3) * Math.cos(y / 3);
  /** the least height of the line of sight over the surface, after it has left the point: under 0, hidden */
  const clearance = (p) => {
    let least = Infinity;
    const smax = Math.min(...[[p[0], dx], [p[1], dy]].map(([c, d]) => Math.max((20 - c) / d, (-20 - c) / d)));
    for (let k = 1; k <= 2000; k++) {
      const s = (smax * k) / 2000;
      if (s > 0.8) least = Math.min(least, p[2] + s * dz - f(p[0] + s * dx, p[1] + s * dy));
    }
    return least;
  };
  const ink = inkOf(out, 'mesh');
  let shown = 0, hidden = 0;
  for (const at of [-14, -6, 2, 10]) for (const alongX of [true, false]) {
    for (let t = -19.5; t < 19.6; t += 0.25) {
      const [x, y] = alongX ? [t, at] : [at, t];
      const p = [x, y, f(x, y)];
      // clear cases only: facing the viewer and clear by 2 px, or behind by 2 px
      const n = [-(2 / 3) * Math.cos(x / 3) * Math.cos(y / 3), (2 / 3) * Math.sin(x / 3) * Math.sin(y / 3), 1];
      const turned = (n[0] * dx + n[1] * dy + n[2] * dz) / Math.hypot(...n);
      const c = clearance(p);
      if (turned > 0.1 && c > 0.09) { shown++; const d = toInk(out.project(p), ink); assert.ok(d < 0.1, `(${x}, ${y}) is in view, ${d.toFixed(2)} px from its mesh curve`); }
      if (c < -0.09) hidden++;
    }
  }
  assert.ok(shown > 300 && hidden > 100, `${shown} in view, ${hidden} hidden`);
  // nothing is drawn behind a fold: the mesh vertices, carried back to the surface, are all in view
  const whole = draw({ ...EGG, surfaces: [{ ...EGG.surfaces[0], opaque: false }] });
  const length = (o) => inkOf(o, 'mesh').reduce((s, pts) => s + pts.slice(1).reduce((q, b, i) => q + Math.hypot(b[0] - pts[i][0], b[1] - pts[i][1]), 0), 0);
  const share = length(out) / length(whole);
  assert.ok(share > 0.5 && share < 0.85, `${(100 * share).toFixed(0)}% of the mesh is in view`);
  assert.ok(inkOf(out, 'mesh').length < 130, `${inkOf(out, 'mesh').length} mesh strokes (more than 250 before)`);
});

// Calculus Volume 3, 4.2: z = 2xy/(3x² + y²) has no value at the origin, and its
// folds run into the z-axis at different heights. The cell around the origin
// linked one to another — a heavy stroke down the axis that is no fold.
test('a surface with no value at one point: the outline is its folds, never a stroke across the point', () => {
  const spec = (n) => ({ unit: 64, projection: { x: [212, 0.8], y: [-17, 1], z: [90, 0.55] }, surfaces: [{ x: 'u', y: 'v', z: '2u*v/(3u^2+v^2)', u: [-2, 2], v: [-2, 2], samples: [n, n], mesh: [25, 25] }] });
  for (const n of [25, 49, 75, 95]) {
    const out = draw(spec(n));
    const [dx, dy, dz] = out.toViewer;
    // the true folds, from the derivatives: on each circle about the origin, where the normal is square to the line of sight
    const facing = (x, y) => { const q = 3 * x * x + y * y; return -((2 * y * (y * y - 3 * x * x)) / (q * q)) * dx - ((2 * x * (3 * x * x - y * y)) / (q * q)) * dy + dz; };
    const folds = [];
    for (let r = 0.002; r < 2.9; r *= 1.02) {
      for (let k = 0, a = 0; k < 1440; k++, a += Math.PI / 720) {
        const b = a + Math.PI / 720;
        if (facing(r * Math.cos(a), r * Math.sin(a)) * facing(r * Math.cos(b), r * Math.sin(b)) > 0) continue;
        const x = r * Math.cos((a + b) / 2), y = r * Math.sin((a + b) / 2);
        folds.push(out.project([x, y, (2 * x * y) / (3 * x * x + y * y)]));
      }
    }
    const near0 = inkOf(out, 'edge').flatMap((pts) => pts.slice(1).flatMap((b, i) => [0, 0.25, 0.5, 0.75, 1].map((t) => [pts[i][0] + t * (b[0] - pts[i][0]), pts[i][1] + t * (b[1] - pts[i][1])]))).filter((p) => Math.hypot(...p) < 60);
    assert.ok(near0.length > 20, 'the folds are drawn');
    for (const p of near0) {
      const d = Math.min(...folds.map((q) => Math.hypot(q[0] - p[0], q[1] - p[1])));
      assert.ok(d < 1.5, `samples ${n}: a stroke at (${p.map((v) => v.toFixed(1))}) is ${d.toFixed(1)} px from every fold`);
    }
  }
  // a sample ON the point is refused, and the message says what to do
  assert.throws(() => draw(spec(48)), /undefined at u = 0, v = 0 — if that is one point with no value, choose samples and mesh so that no grid line passes through it/);
});

// Calculus Volume 3, 4.6: a plane tangent to a bowl, written as a second surface,
// showed through the bowl in streaks; a polygon with rounded corners hid its own edges.
test('a tangent plane given as a surface is painted behind the surface it touches, everywhere', () => {
  const f = (x, y) => x * x - x * y + 3 * y * y;
  const figure = (flat) => draw({
    unit: 44, projection: { x: [-18.3, 1.01], y: [47.9, 0.78], z: [90, 0.0195] },
    surfaces: [{ x: 'u', y: 'v', z: 'u^2-u*v+3v^2', u: [-3, 3], v: [-3, 3], samples: [14, 14] }, ...(flat.surfaces ?? [])], planes: flat.planes,
  });
  const paintedPlane = (out) => {
    const polys = out.shading.polys.map((p) => [p.points.split(' ').map((q) => q.split(',').map(Number)), p.level]);
    const holds = (q, p) => { let c = false; for (let i = 0, j = q.length - 1; i < q.length; j = i++) if ((q[i][1] > p[1]) !== (q[j][1] > p[1]) && p[0] < ((q[j][0] - q[i][0]) * (p[1] - q[i][1])) / (q[j][1] - q[i][1]) + q[i][0]) c = !c; return c; };
    let n = 0;
    // points of the bowl well inside its rim: the bowl is over the plane, so the last tint there is the bowl's
    for (let x = -2.45; x < 2.5; x += 0.1) for (let y = -2.45; y < 2.5; y += 0.1) if (polys.findLast(([q]) => holds(q, out.project([x, y, f(x, y)])))?.[1] === 0.3) n++;
    return n;
  };
  const formula = { x: 'u', y: 'v', z: '-4u+13v-15', u: [-3, 3], v: [-3, 3], samples: [14, 14], fill: 0.3 };
  assert.equal(paintedPlane(figure({ surfaces: [formula] })), 0, 'as a surfaces entry');
  assert.equal(paintedPlane(figure({ surfaces: [{ ...formula, samples: [9, 5] }] })), 0, 'on another grid');
  assert.equal(paintedPlane(figure({ planes: [{ normal: [-4, 13, -1], d: 15, within: { x: [-3, 3], y: [-3, 3], z: [-70, 50] }, fill: 0.3 }] })), 0, 'as a planes entry');
});

test('a polygon whose corners are rounded does not hide its own outline', () => {
  const corners = [[-14.346763, -11.485359, 60.615134], [6.782447, 13.882534, 60.871955], [7.911758, 11.866701, -6.548171], [-13.217452, -13.501191, -6.804991]];
  const figure = (points, more) => draw({ unit: 20, projection: { x: [336.89, 0.47816], y: [46.21, 0.35603], z: [90, 0.117115] }, polygons: [{ points, fill: 0.2 }], ...more });
  const edges = (out) => linesOf(out).filter((l) => l.width === '1.3');
  const length = (out) => edges(out).reduce((s, { a, b }) => s + Math.hypot(a[0] - b[0], a[1] - b[1]), 0);
  for (const points of [corners, [...corners].reverse()]) {
    const out = figure(points);
    const around = points.reduce((s, p, i) => { const a = out.project(p), b = out.project(points[(i + 1) % 4]); return s + Math.hypot(a[0] - b[0], a[1] - b[1]); }, 0);
    assert.equal(edges(out).length, 4);
    close(length(out), around, 0.1);
  }
  // it still hides what is behind it, close behind included
  const { toViewer, project } = figure(corners);
  const mid = [0, 1, 2].map((k) => corners.reduce((s, p) => s + p[k], 0) / 4);
  const at = (gap) => corners.slice(0, 2).map((p) => [0, 1, 2].map((k) => mid[k] + 0.2 * (p[k] - mid[k]) - gap * toViewer[k]));
  const dashes = (gap) => { const [from, to] = at(gap); return linesOf(figure(corners, { segments: [{ from, to }] })).filter((l) => l.dash).length; };
  assert.ok(project(mid));
  assert.equal(dashes(0.001), 1, 'a segment a thousandth behind is hidden');
  assert.equal(dashes(-0.001), 0, 'and one as far in front is not');
});

// Calculus Volume 3, 4.7: z ticks 2000 and 4000 printed bare, where a graph prints 2,000.
test('a tick of a thousand or more is grouped, on an axis and on a box edge, as a graph groups it', () => {
  const ticks = (out) => out.els.filter((e) => e.tag === 'text' && /\d/.test(e.text)).map((e) => e.text);
  const edge = (extra) => draw({ projection: { x: [212, 1], y: [-17, 1], z: [90, 0.02] }, boxes: [{ from: [0, 0, -4000], to: [2, 2, 12000], ticks: [{ edge: '00*', step: 4000, along: '-x', ...extra }] }] });
  assert.deepEqual(ticks(edge()), ['−4,000', '0', '4,000', '8,000', '12,000']);
  const axis = (from, to, tickStep, extra) => draw({ projection: { x: [212, 1], y: [-17, 1], z: [90, 200 / (to - from)] }, axes: { z: { from, to, tickStep, tickLabels: true, label: false, ...extra } } });
  assert.deepEqual(ticks(axis(0, 2600, 500)), ['500', '1,000', '1,500', '2,000', '2,500']);
  assert.deepEqual(ticks(axis(0, 2600, 1000, { tickLabelOffset: [-20, 4] })), ['1,000', '2,000'], 'with a stated offset too');
  assert.deepEqual(ticks(axis(0, 2600, 1000.5)), ['1,000.5', '2,001'], 'decimals are left alone');
  assert.deepEqual(ticks(axis(0, 0.0013, 0.0005)), ['0.0005', '0.001'], 'and so is a small number');
  // the fit pass measures the comma: the digits end inside the viewBox
  const out = edge();
  for (const e of textsOf(out)) assert.ok(+e.attrs.x - measureTextWidth(e.text, +e.attrs.fontSize) >= out.box.x, `${e.text} fits`);
  const graph = buildGraph({ ariaLabel: 'x.', xMin: 0, xMax: 4, yMin: 0, yMax: 4000, yUnit: 0.05, yTickStep: 2000, tickLabels: 'y' });
  assert.ok(ticks(graph).includes('2,000'), 'the same text as a graph');
});

// Calculus Volume 3, Chapter 5: solids bounded by two surfaces, and pieces of them.

/** the last tint painted over each point of a px lattice, and the tint the formulas put there; lattice points near a boundary of tints are left out */
function tintFaults(out, truth, step = 3) {
  const polys = out.shading.polys.map((p) => [p.points.split(' ').map((q) => q.split(',').map(Number)), p.level]);
  const boxes = polys.map(([q]) => [Math.min(...q.map((p) => p[0])), Math.min(...q.map((p) => p[1])), Math.max(...q.map((p) => p[0])), Math.max(...q.map((p) => p[1]))]);
  const holds = (q, p) => { let c = false; for (let i = 0, j = q.length - 1; i < q.length; j = i++) if ((q[i][1] > p[1]) !== (q[j][1] > p[1]) && p[0] < ((q[j][0] - q[i][0]) * (p[1] - q[i][1])) / (q[j][1] - q[i][1]) + q[i][0]) c = !c; return c; };
  const faults = [];
  let looked = 0;
  for (let x = out.box.x + 0.37; x < out.box.x + out.box.w; x += step) {
    for (let y = out.box.y + 0.41; y < out.box.y + out.box.h; y += step) {
      const want = truth(x, y);
      if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => truth(x + a, y + b) !== want)) continue;
      looked++;
      const painted = (px, py) => { for (let k = polys.length - 1; k >= 0; k--) { const b = boxes[k]; if (px >= b[0] && px <= b[2] && py >= b[1] && py <= b[3] && holds(polys[k][0], [px, py])) return polys[k][1]; } return 0; };
      // a facet is painted with a 1px stroke of its own tint, which seals the hairline two facets leave: look a quarter px around
      const right = ([a, b]) => Math.abs(painted(x + a, y + b) - want) <= 1e-9;
      if (![[0, 0], [0.25, 0], [-0.25, 0], [0, 0.25], [0, -0.25]].some(right)) faults.push([x, y, painted(x, y), want]);
    }
  }
  return { faults, looked };
}
/** the world points over the px point (x, y): base + s·D */
function sightLine(out, x, y) {
  const o = out.project([0, 0, 0]), D = out.toViewer;
  const col = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((e) => { const p = out.project(e); return [p[0] - o[0], p[1] - o[1]]; });
  const drop = [0, 1, 2].reduce((m, i) => (Math.abs(D[i]) > Math.abs(D[m]) ? i : m), 0);
  const [i, j] = [0, 1, 2].filter((k) => k !== drop);
  const det = col[i][0] * col[j][1] - col[j][0] * col[i][1];
  const base = [0, 0, 0];
  base[i] = ((x - o[0]) * col[j][1] - col[j][0] * (y - o[1])) / det;
  base[j] = (col[i][0] * (y - o[1]) - (x - o[0]) * col[i][1]) / det;
  return { base, D };
}
/** where base + s·D meets q(x, y, z) = 0, a quadratic, largest s (nearest the viewer) first */
function meets({ base, D }, q) {
  const at = (s) => q(...base.map((b, k) => b + s * D[k]));
  const c = at(0), p = at(1), m = at(-1), a = (p + m) / 2 - c, b = (p - m) / 2, disc = b * b - 4 * a * c;
  return disc < 0 ? [] : [(-b + Math.sqrt(disc)) / (2 * a), (-b - Math.sqrt(disc)) / (2 * a)].sort((u, v) => v - u);
}

test('two curved faces that cross: each point carries the tint of the nearer one, up to the curve where they meet', () => {
  for (const [name, spec, cx, zc] of [
    ['a cylinder through a sphere', { projection: { azimuth: 35, elevation: 15 } }, 0, 2.5],
    ['a cylinder that touches the sphere from inside', { projection: { x: [234, 0.6], y: [-9.5, 1], z: [90, 0.93] } }, 1, 2.5],
  ]) {
    const out = draw({ unit: 48, ...spec, quadrics: [{ kind: 'sphere', r: 2, fill: 0.1 }, { kind: 'cylinder', at: [cx, 0, 0], r: 1, from: -zc, to: zc, fill: 0.2, inside: 0.3 }] });
    const D = out.toViewer;
    const truth = (x, y) => {
      const sight = sightLine(out, x, y);
      const hits = [];
      const s0 = meets(sight, (X, Y, Z) => X * X + Y * Y + Z * Z - 4)[0];
      if (s0 !== undefined) hits.push([s0, 0.1]);
      for (const s of meets(sight, (X, Y) => (X - cx) ** 2 + Y * Y - 1)) {
        const [X, Y, Z] = sight.base.map((b, k) => b + s * D[k]);
        if (Math.abs(Z) <= zc) hits.push([s, (X - cx) * D[0] + Y * D[1] >= 0 ? 0.2 : 0.3]);
      }
      return hits.length ? hits.sort((a, b) => b[0] - a[0])[0][1] : 0;
    };
    const { faults, looked } = tintFaults(out, truth);
    assert.ok(looked > 2500, `${name}: ${looked} points`);
    assert.deepEqual(faults, [], name);
  }
});

test('glass: the solid around lies under what stands inside it, and hides only the axes and glass outlines', () => {
  const inner = { kind: 'cone', a: 1, b: 1, from: 0, to: 1, fill: 0.2 };
  const base = { unit: 90, projection: { azimuth: 20, elevation: 12 }, axes: { z: [0, 2.6] } };
  const shell = { kind: 'paraboloid', a: 1, b: 1, at: [0, 0, 2], c: -1, to: 0, fill: 0.08 };
  const alone = draw({ ...base, quadrics: [inner] });
  const out = draw({ ...base, quadrics: [{ ...shell, opaque: 'glass' }, inner] });
  // the cone is drawn as if nothing stood before it: every stroke and every tint of its own
  const coneStrokes = (o) => o.els.filter((e) => e.attrs.strokeWidth === '1.3' && !e.attrs.strokeDasharray).map((e) => JSON.stringify(e));
  for (const s of coneStrokes(alone)) assert.ok(out.els.some((e) => JSON.stringify(e) === s), s);
  const levels = out.shading.polys.map((p) => p.level);
  assert.ok(levels.lastIndexOf(0.08) < levels.findIndex((l) => l > 0.1), 'every glass tint is under every other');
  // the z-axis is dashed up to the shell's top, z = 2, and solid beyond
  const solid = linesOf(out).filter((l) => l.width === '1' && !l.dash);
  assert.equal(solid.length, 1);
  near(solid[0].a, out.project([0, 0, 2]), 0.6);
  // the shell's rim: its back half dashed, not left out
  assert.ok(out.els.some((e) => e.tag === 'path' && e.attrs.strokeDasharray));
  // a glass box: nine edges solid, the three behind dashed
  const box = linesOf(draw({ projection: { azimuth: 30, elevation: 20 }, boxes: [{ from: [0, 0, 0], to: [1, 1, 1], fill: 0.1, opaque: 'glass' }] }));
  assert.deepEqual([box.filter((l) => !l.dash).length, box.filter((l) => l.dash).length], [9, 3]);
  assert.throws(() => draw({ quadrics: [{ kind: 'sphere', r: 1, opaque: 'clear' }] }), /quadrics\[0\].opaque must be true, false, "glass"/);
});

test('turn: a quadric is cut off by two half-planes through its axis, its new edges exact, and hides only what is left of it', () => {
  // the first octant of a sphere: three quarter ellipses, no polyline
  const view = { projection: { azimuth: 45, elevation: 25 }, unit: 60 };
  const octant = draw({ ...view, quadrics: [{ kind: 'sphere', r: 2, from: 0, turn: [0, 90] }] });
  const arcs = octant.els.filter((e) => e.tag === 'path');
  assert.equal(octant.els.length, 3);
  assert.equal(arcs.length, 3);
  const ends = arcs.map((e) => { const n = e.attrs.d.match(/-?[\d.]+/g).map(Number); return [n.slice(0, 2), n.slice(-2)]; }).flat();
  for (const corner of [[2, 0, 0], [0, 2, 0], [0, 0, 2]]) assert.equal(ends.filter((p) => Math.hypot(p[0] - octant.project(corner)[0], p[1] - octant.project(corner)[1]) < 0.02).length, 2, `${corner}`);
  // half a cylinder y² + z² = 9 above z = 0, about the x-axis: the turn runs from y toward z
  const half = draw({ ...view, quadrics: [{ kind: 'cylinder', axis: 'x', r: 3, from: 0, to: 5, turn: [0, 180] }] });
  const [p, q] = [half.project([0, 3, 0]), half.project([5, 3, 0])];
  assert.ok(linesOf(half).some((l) => (Math.hypot(l.a[0] - p[0], l.a[1] - p[1]) < 0.02 && Math.hypot(l.b[0] - q[0], l.b[1] - q[1]) < 0.02)), 'the edge at y = 3, z = 0');
  // a segment behind the part cut away is solid, behind the part kept dashed
  const seg = (turn) => linesOf(draw({ ...view, quadrics: [{ kind: 'cylinder', r: 1, from: 0, to: 2, turn, outline: false }], segments: [{ from: [0, 0, 0.2], to: [0, 0, 0.5] }] })).map((l) => !!l.dash);
  assert.deepEqual(seg([0, 90]), [true]);
  assert.deepEqual(seg([90, 360]), [false]);
  // on the lower nappe of a cone a turn names the same direction as on the upper
  const lower = draw({ ...view, quadrics: [{ kind: 'cone', a: 1, b: 1, from: -1, to: 0, turn: [0, 90] }] });
  const tips = linesOf(lower).flatMap((l) => [l.a, l.b]);
  assert.ok(tips.some((t) => Math.hypot(t[0] - lower.project([1, 0, -1])[0], t[1] - lower.project([1, 0, -1])[1]) < 0.02));
  const bad = (q, pattern) => assert.throws(() => draw({ quadrics: [q] }), pattern);
  bad({ kind: 'sphere', r: 1, turn: [0, 360] }, /turn must be less than a whole turn, \[from, to\] in degrees from x toward y/);
  bad({ kind: 'hyperbolic-paraboloid', a: 1, b: 1, x: [-1, 1], y: [-1, 1], turn: [0, 90] }, /takes no turn/);
});

test('an edge two faces share is drawn once where it is hidden, whichever way each face runs along it', () => {
  // 5.4's Type II solid: two dash patterns out of phase on one edge looked nearly solid
  const view = { projection: { azimuth: 30, elevation: 25 }, unit: 50 };
  const cover = { points: [[3, -2, -2], [3, 4, -2], [3, 4, 5], [3, -2, 5]], fill: 0.1, stroke: false }; // hides all behind it
  const dashes = (out) => out.els.filter((e) => e.attrs.strokeDasharray);
  const wall = { points: [[0, 0, 0], [0, 0, 2], [0, 1.3, 2], [0, 1.3, 0]], fill: 0.1, hidden: 'dashed' };
  const floor = { points: [[0, 1.3, 0], [0, 0, 0], [1, 0, 0], [1, 1.3, 0]], fill: 0.1, hidden: 'dashed' };
  const both = draw({ ...view, polygons: [cover, wall, floor] });
  assert.equal(dashes(both).length, 7, 'four edges and four, one of them shared');
  assert.equal(dashes(draw({ ...view, polygons: [cover, wall, { ...floor, points: [...floor.points].reverse() }] })).length, 7);
  // part of an edge: the longer is whole, the shorter adds nothing
  const long = both.project([0, 0, 0]);
  const short = { points: [[0, 0.4, 0], [0, 0.9, 0], [1, 0.9, 0], [1, 0.4, 0]], fill: 0.1, hidden: 'dashed' };
  const part = draw({ ...view, polygons: [cover, wall, short] });
  assert.equal(dashes(part).length, 7);
  assert.ok(linesOf(part).some((l) => [l.a, l.b].some((p) => Math.hypot(p[0] - long[0], p[1] - long[1]) < 0.02)));
  // a curved edge, traced from its two ends
  const rim = (x, y) => ({ x, y, u: [0, 'pi'], samples: [24, 2], fill: 0.1, hidden: 'dashed' });
  const curved = draw({ ...view, polygons: [cover], surfaces: [
    { ...rim('cos(u)', 'sin(u)'), z: 'v', v: [0, 1] }, { ...rim('-(1-v)*cos(u)', '(1-v)*sin(u)'), z: '0', v: [0, 0.5] }] });
  assert.equal(curved.els.filter((e) => e.tag === 'polyline' && e.attrs.strokeDasharray).length, 3, 'top, bottom, and inner arc');
  // visible wins: a dashed edge on a solid one is not drawn
  const roof = { points: [[0, 0, 0], [0, 2, 0], [0, 2, 1], [0, 0, 1]], fill: 0.1 };
  const mixed = draw({ ...view, polygons: [roof, { points: [[0, 0, 0], [0, 2, 0], [2, 2, 0], [2, 0, 0]], fill: 0.1, dashed: [0] }] });
  assert.equal(dashes(mixed).length, 0);
  // edges that only meet or cross keep all their dashes
  assert.equal(dashes(draw({ ...view, polygons: [cover, wall] })).length, 4);
});

test('a box edge: no tick stands at the height of the digit after it, where it reads as a minus sign', () => {
  // 5.5: "−2" for 2 on the edge at the right, its ticks along y
  const minus = (out) => {
    const ticks = linesOf(out).filter((l) => l.width === '1' && !l.dash && Math.hypot(l.a[0] - l.b[0], l.a[1] - l.b[1]) < 10).map((l) => (l.a[0] > l.b[0] ? l.a : l.b));
    return textsOf(out).filter((t) => {
      const size = +t.attrs.fontSize, w = measureTextWidth(t.text, size), left = +t.attrs.x - (t.attrs.textAnchor === 'middle' ? w / 2 : t.attrs.textAnchor === 'end' ? w : 0);
      return ticks.some(([x, y]) => x <= left + 1 && left - x < 0.55 * size && y < +t.attrs.y && y > +t.attrs.y - 0.7 * size);
    }).map((t) => t.text);
  };
  const edge = (view, extra) => draw({ unit: 60, ...view, boxes: [{ from: [0, 0, 0], to: [3, 3, 1], ticks: [
    { edge: '1*0', step: 1, along: '-z' }, { edge: '*10', step: 0.1, along: 'y', labels: false }, { edge: '*10', step: 1, along: 'y', ...extra }] }] });
  const views = [
    { projection: { x: [231.5, 0.7], y: [-13.8, 1], z: [90, 2.65] } }, // the tick runs down to its digit
    { projection: { azimuth: 28, elevation: 16 } },
    { projection: { x: [250, 0.7], y: [0, 1], z: [90, 1] } }, // level
    { projection: { x: [230, 0.7], y: [12, 1], z: [90, 1] } }, // up to it
    { projection: { x: [-60, 0.7], y: [14, 1], z: [90, 1] } }, // an edge that runs down to the right
  ];
  for (const view of views) assert.deepEqual(minus(edge(view)), [], JSON.stringify(view));
  // the front corner: the 3 of one edge and the 3 of the other are two numbers
  const threes = textsOf(edge(views[2])).filter((t) => t.text === '3').map((t) => [+t.attrs.x, +t.attrs.y, +t.attrs.fontSize]).sort((a, b) => a[0] - b[0]);
  assert.equal(threes.length, 2);
  const [p, q] = threes;
  assert.ok(Math.abs(p[1] - q[1]) >= 0.7 * p[2] || q[0] - (p[0] + 0.278 * p[2]) >= 0.59 * p[2], JSON.stringify(threes));
  // an author's offset is the author's
  const own = edge(views[0], { offset: [13, 12] }), at = own.project([1, 3, 0]);
  assert.ok(textsOf(own).some((t) => t.text === '1' && Math.hypot(+t.attrs.x - at[0] - 13, +t.attrs.y - at[1] - 12) < 0.02));
});

test('an axis: a number to the right of its tick does not take the tick for its minus sign, or run its own into it', () => {
  // 3.1: the ticks of z ran into "10" and "12", which read as −10 and −12
  const axis = (tickLabelOffset, extra) => {
    const out = draw({ projection: { x: [203.6, 1.19], y: [-14.7, 1.48], z: [90, 1] }, unit: 22, axes: { z: { from: -5, to: 13.7, tickStep: 1, tickLabels: [-4, 2, 12], tickLabelOffset, ...extra } } });
    return [-4, 2, 12].map((v) => {
      const t = textsOf(out).find((e) => e.text.replace('−', '-') === String(v)), size = +t.attrs.fontSize, c = out.project([0, 0, v]);
      return { gap: (+t.attrs.x - measureTextWidth(t.text, size) / 2 - c[0] - 3) / size, dx: +t.attrs.x - c[0], dy: +t.attrs.y - c[1] };
    });
  };
  for (const t of axis([8, 4])) assert.ok(Math.abs(t.gap - 0.5) < 0.01, JSON.stringify(t));
  const [neg, two] = axis([13, 4]);
  assert.ok(Math.abs(neg.dx - 13) < 0.02 && two.gap >= 0.49, 'a negative number clear of the tick has its own sign');
  // already clear, off the level of the tick, or to its left: the author's place
  for (const off of [[22, 4], [8, 16], [-14, 4]]) for (const t of axis(off)) assert.ok(Math.hypot(t.dx - off[0], t.dy - off[1]) < 0.02, JSON.stringify([off, t]));
});

test('samples on a quadric coarsens its tint and nothing else', () => {
  const dome = (extra) => draw({ projection: { azimuth: 35, elevation: 25 }, unit: 50, quadrics: [{ kind: 'sphere', r: 2, from: 0, mesh: [8, 3], ...extra }] });
  const fine = dome({ fill: 0.12 }), coarse = dome({ fill: 0.12, samples: [36, 9] });
  assert.ok(fine.els.length > 3);
  assert.deepEqual(coarse.els, fine.els, 'every stroke is the same');
  const weight = (out) => JSON.stringify(out.shading).length;
  assert.ok(weight(coarse) > 1000 && weight(coarse) < weight(fine) * 0.35, `${weight(coarse)} of ${weight(fine)}`);
  const bad = (q, pattern) => assert.throws(() => draw({ quadrics: [q] }), pattern);
  bad({ kind: 'sphere', r: 1, from: 0, samples: [24, 9] }, /samples must be at least \[36,9\] here/);
  bad({ kind: 'sphere', r: 1, samples: [36, 9] }, /at least \[36,18\]/);
  assert.doesNotThrow(() => draw({ quadrics: [{ kind: 'sphere', r: 1, from: 0, turn: [0, 90], samples: [9, 9] }] }));
  bad({ kind: 'cylinder', r: 1, from: 0, to: 1, samples: [36, 9] }, /takes no samples/);
  bad({ kind: 'paraboloid', a: 1, b: 1, to: 1, samples: [36] }, /must be \[n, m\]/);
});

test('a filled arc is a sector, and `inner` makes it the region between two radii: exact edges, a mesh, and it hides no more than itself', () => {
  const view = { projection: { azimuth: 30, elevation: 40 }, unit: 60 };
  const sector = draw({ ...view, circles: [{ r: 2, plane: 'xy', from: 30, to: 80, fill: true }] });
  assert.deepEqual(sector.els.map((e) => e.tag).sort(), ['line', 'line', 'path']);
  assert.equal(sector.shading.polys.length, 1);
  const half = draw({ ...view, circles: [{ r: 2, plane: 'xz', from: 0, to: 180, fill: true }] });
  assert.deepEqual(half.els.map((e) => e.tag).sort(), ['line', 'path'], 'half a disc has one diameter');
  const ring = draw({ ...view, circles: [{ r: 4, inner: 3, plane: 'xy', from: 30, to: 60, fill: true, mesh: [3, 2] }] });
  assert.deepEqual(ring.els.map((e) => `${e.tag} ${e.attrs.strokeWidth}`).sort(), ['line 0.6', 'line 0.6', 'line 1.3', 'line 1.3', 'path 0.6', 'path 1.3', 'path 1.3']);
  // what a post under the region shows: dashed under the sector, solid under the hole and beside it
  const post = (x, y, circle) => linesOf(draw({ projection: { azimuth: 0, elevation: 89 }, unit: 60, circles: [{ r: 2, plane: 'xy', at: [0, 0, 1], fill: true, ...circle }], segments: [{ from: [x, y, 0], to: [x + 0.05, y, 0] }] })).filter((l) => ['1', '1.4'].includes(l.width)).map((l) => !!l.dash);
  assert.deepEqual(post(1.5, 0.3, { from: 0, to: 270 }), [true]);
  assert.deepEqual(post(1.5, -0.3, { from: 0, to: 270 }), [false]);
  assert.deepEqual(post(0.5, 0.3, { inner: 1 }), [false]);
  assert.deepEqual(post(1.5, 0.3, { inner: 1 }), [true]);
  assert.throws(() => draw({ circles: [{ r: 1, inner: 2, plane: 'xy' }] }), /inner must be between 0 and r/);
  assert.throws(() => draw({ circles: [{ r: 1, plane: 'xy', from: 0, to: 90, fill: true, arrows: 'end' }] }), /takes no arrows and no dashed spans/);
  assert.throws(() => draw({ circles: [{ r: 1, plane: 'xy', mesh: [4, 4] }] }), /a mesh rules a region/);
});

test('a surface at the largest tessellation builds, and one more is refused', () => {
  const at = (n) => draw({ ...EGG, surfaces: [{ ...EGG.surfaces[0], samples: [n, n] }] });
  assert.ok(at(160).els.length > 0);
  assert.throws(() => at(161), /samples must be \[n, m\], 2 to 160 each/);
});

test('the output is the same every time, and has no page colour in it', () => {
  const spec = { ariaLabel: 'A hyperboloid.', axes: { x: [-3, 3], y: [-3, 3], z: [-3, 3] }, quadrics: [{ kind: 'hyperboloid-1', a: 1, b: 1, c: 1, from: -2, to: 2, mesh: [12, 6] }] };
  const first = toSvgString(spec, { builder: buildSpace, color: null });
  assert.equal(toSvgString(JSON.parse(JSON.stringify(spec)), { builder: buildSpace, color: null }), first);
  // ink is currentColor; the only literal colours are the mask's greys
  const outside = first.replace(/<mask[\s\S]*?<\/mask>/g, '');
  assert.ok(!/#[0-9a-f]{3,6}|rgb\(|white|black/i.test(outside));
  assert.match(outside, /fill="currentColor" mask="url\(#ap-knockout-shade\)"/);
});

test('a malformed spec is refused with a message that says what and where', () => {
  const bad = (spec, pattern) => assert.throws(() => draw(spec), pattern);
  bad({ sphere: [] }, /space spec: unknown key "sphere" — the keys are ariaLabel/);
  bad({}, /Space figure has no geometry/);
  bad({ unit: 0, points: [{ at: [0, 0, 0] }] }, /unit must be a positive number of px/);
  bad({ projection: { x: [0, 1], y: [0, 1], z: [0, 1] }, points: [{ at: [0, 0, 0] }] }, /the three axes are drawn along one screen line/);
  bad({ projection: { x: 225 }, points: [{ at: [0, 0, 0] }] }, /projection.x must be \[angle, scale\]/);
  bad({ projection: { azimuth: 30 }, points: [{ at: [0, 0, 0] }] }, /azimuth and elevation are degrees/);
  bad({ projection: { azimuth: 30, elevation: 20, x: [0, 1] }, points: [{ at: [0, 0, 0] }] }, /not both/);
  bad({ view: 'side', points: [{ at: [0, 0, 0] }] }, /view must be "above", "below"/);
  bad({ hidden: 'dotted', points: [{ at: [0, 0, 0] }] }, /hidden must be "dashed", "omit", "show"/);
  bad({ points: [{ at: [1, 2] }] }, /points\[0\].at must be \[x, y, z\] — got \[1,2\]/);
  bad({ points: [{ at: [1, 2, 'q'] }] }, /points\[0\].at\[2\]: .*unknown name "q"/);
  bad({ points: [{ at: [0, 0, 0], colour: 'red' }] }, /points\[0\]: unknown key "colour"/);
  bad({ points: {} }, /points must be a list/);
  bad({ axes: { x: [2, 1] } }, /axes.x from\/to needs from < to/);
  bad({ axes: { x: { to: 4, tickStep: 1, bareTicks: [1.5] } } }, /axes.x: 1.5 is not a tick of this axis/);
  bad({ axes: { x: { to: 4, dashed: [[5, 6]] } } }, /axes.x.dashed: the span \[5, 6\] is outside the axis/);
  bad({ axes: { w: [0, 1] } }, /axes: unknown key "w"/);
  bad({ vectors: [{ to: [0, 0, 0] }] }, /vectors\[0\]: from and to are the same point/);
  bad({ lines: [{ through: [0, 0, 0], direction: [1, 0, 0] }] }, /lines\[0\]: needs within: .* \(or a window on the figure\)/);
  bad({ lines: [{ through: [0, 0, 5], direction: [1, 0, 0], within: { x: [0, 1], y: [0, 1], z: [0, 1] } }] }, /does not cross the box/);
  bad({ planes: [{ z: 5, within: { x: [0, 1], y: [0, 1], z: [0, 1] } }] }, /planes\[0\]: the plane does not cross the box/);
  bad({ planes: [{ normal: [1, 1, 1] }] }, /needs d \(ax \+ by \+ cz = d\) or through/);
  bad({ polygons: [{ points: [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 1]] }] }, /polygons\[0\]: the points do not lie in one plane/);
  bad({ boxes: [{ from: [0, 0, 0], to: [1, 1, 0] }] }, /boxes\[0\]: from must be below to in z/);
  bad({ boxes: [{ from: [0, 0, 0], to: [1, 1, 1], dashed: ['x00'] }] }, /"\*00" is the edge along x/);
  bad({ quadrics: [{ kind: 'torus' }] }, /quadrics\[0\].kind must be "sphere", "ellipsoid"/);
  bad({ quadrics: [{ kind: 'sphere' }] }, /quadrics\[0\]: a sphere needs r/);
  bad({ quadrics: [{ kind: 'ellipsoid', a: 1, b: 2 }] }, /a ellipsoid needs c/);
  bad({ quadrics: [{ kind: 'cylinder', r: 1 }] }, /a cylinder needs from and to, the z-values where it is cut off/);
  bad({ quadrics: [{ kind: 'paraboloid', a: 1, b: 1, to: -2 }] }, /from\/to must lie on the side the paraboloid opens to \(above its vertex z = 0\)/);
  bad({ quadrics: [{ kind: 'hyperboloid-2', a: 1, b: 1, c: 2, from: -1, to: 1 }] }, /from\/to leave neither sheet/);
  bad({ quadrics: [{ kind: 'hyperbolic-paraboloid', a: 1, b: 1 }] }, /needs the ranges x: \[from, to\] and y: \[from, to\]/);
  bad({ quadrics: [{ kind: 'sphere', r: 1, fill: 2 }] }, /fill must be true, false, or a tint from 0 to 0.6/);
  bad({ quadrics: [{ kind: 'sphere', r: 1, mesh: 8 }] }, /mesh must be false or \[n, m\]/);
  bad({ circles: [{ r: 1 }] }, /a circle needs plane \("xy", "yz" or "xz"\) or normal/);
  bad({ circles: [{ r: 1, plane: 'xy', from: 90, to: 0 }] }, /from and to are degrees with from < to/);
  bad({ angles: [{ from: [1, 0, 0], to: [2, 0, 0], r: 1 }] }, /from and to point along one line/);
  bad({ curves: [{ x: 't', y: 't', z: 'u', from: 0, to: 1 }] }, /curves\[0\]: .*unknown name "u"/);
  bad({ curves: [{ x: 't', y: 't', z: '1/t', from: 0, to: 1 }] }, /curves\[0\]: undefined at 0/);
  bad({ surfaces: [{ x: 'u', y: 'v', z: '0', u: [0, 1] }] }, /surfaces\[0\] needs u and v, each \[from, to\]/);
  bad({ texts: [{ at: [0, 0, 0], text: '' }] }, /texts\[0\].text must be non-empty text/);
});

test('the gates read a space spec: the lint builds it, the regression snapshot renders it, the docs\' examples draw', () => {
  const page = (spec, kind = 'space') => `Text.\n\n{{< apfigure kind="${kind}" >}}\n${JSON.stringify(spec)}\n{{< /apfigure >}}\n\nText.\n`;
  const errorsOf = (spec) => lintHugo(page(spec), 'content/math/calculus-volume-3/02-vectors-in-space/02-vectors-in-three-dimensions.md').errors;
  const good = { ariaLabel: 'The point (2, 3, 2) with dashed guides to the axes.', axes: { x: [0, 4], y: [0, 4], z: [0, 3] }, points: [{ at: [2, 3, 2], label: '(2, 3, 2)' }], guides: [{ at: [2, 3, 2] }] };
  assert.deepEqual(errorsOf(good), []);
  const [error, ...rest] = errorsOf({ ...good, quadrics: [{ kind: 'sphere' }] });
  assert.deepEqual(rest, []);
  assert.match(error, /apfigure.*spec does not build — quadrics\[0\]: a sphere needs r/);
  assert.ok(errorsOf({ ...good, ariaLabel: '' }).some((e) => /needs a non-empty ariaLabel/.test(e)));
  // a word hyphen in a drawn label is caught in a space spec as in any other
  assert.deepEqual(figureHyphenHits(page({ ...good, texts: [{ at: [0, 0, 0], text: 'xy-plane' }] })).map((h) => h.word), ['xy-plane']);
  const [[kind, json]] = pageSpecs(page(good));
  assert.equal(kind, 'space');
  assert.match(renderSpec(kind, json), /^<svg /);
  assert.match(renderSpec(kind, JSON.stringify({ ...good, nope: 1 })), /^ERROR space spec: unknown key "nope"/);
  // every example printed in the `space` paragraphs of the docs builds
  const docs = readFileSync(resolve(REPO, 'docs/subjects/math.md'), 'utf8');
  const from = docs.indexOf('**A figure in three dimensions is a `kind="space"` figure');
  const to = docs.indexOf('**Curves with no primitive are sampled');
  assert.ok(from > 0 && to > from, 'the space paragraphs are where the test looks');
  const examples = docs.slice(from, to).split('\n').filter((line) => line.startsWith('{"ariaLabel"'));
  assert.ok(examples.length >= 3, `three or more complete examples, found ${examples.length}`);
  for (const line of examples) {
    const out = buildSpace(JSON.parse(line));
    assert.ok(out.els.length > 0, line.slice(0, 60));
  }
});
