/**
 * buildSpace — figures drawn in three dimensions (`apfigure kind="space"`).
 *
 * The author places mathematical objects in (x, y, z) — axes, points,
 * vectors, boxes, planes, curves, quadric surfaces, circles, angle arcs —
 * and states the PARALLEL projection the source art uses: the screen
 * direction and the scale of each of the three axes. This module computes
 * every pixel (Calculus Volume 3, Chapter 2, December 22, 2026). Nothing is
 * a perspective drawing: parallel lines stay parallel, and a circle in a
 * plane is drawn as the exact ellipse it projects to (an SVG arc, never a
 * polygon). The docs are docs/subjects/math.md, "Static figures", the
 * `space` paragraphs; the tests are tools/figures/space-figure.test.mjs.
 *
 * buildSpace(props) → { viewBox, width, height, box, maxWidth, ariaLabel,
 *                       els, knockout, shading, project, depth, toViewer }
 *   els      the FLAT list every graph-core builder returns: strokes, dots,
 *            arrowheads, texts.
 *   knockout null, or { texts } — the tick digits, which every stroke passes
 *            behind, as in buildGraph.
 *   shading  null, or { polys: [{ points, level }] } — the tinted faces,
 *            back to front. figure-svg.mjs paints them OPAQUE into a
 *            luminance mask (level = the tint's opacity) and shows one
 *            currentColor rect through it, so a nearer face REPLACES a
 *            farther one's tint instead of darkening it, on any background
 *            and in both colour schemes, with no page colour in the engine.
 *   project  ([x, y, z]) → [px, py]; depth ([x, y, z]) → distance toward the
 *            viewer; toViewer — the unit vector from the scene to the viewer.
 *
 * Hidden lines — ONE rule. A stroke is hidden exactly where an opaque face
 * (a filled polygon, plane, box face, disc, surface or quadric) lies
 * between it and the viewer, found by casting the line of sight from points
 * of the stroke: against a quadric and a flat face in closed form, against
 * a `surfaces` entry on its tessellation, each hit confirmed on the
 * formulas (`inFront`). A hidden stretch is drawn per the
 * stroke's `hidden`: "dashed" (thin dashes — the default for axes,
 * segments, vectors, lines, curves, circles, angles), "omit" (the default
 * for a face's own outline, rims and mesh), or "show". On top of that the
 * author may dash any stretch by hand (`dashed`). Faces are tinted flat,
 * painted back to front; where two curved faces overlap, the part of each
 * that the other hides is cut away first, on the same line of sight.
 *
 * `vectorField: { P, Q, R, … }` draws F's arrows on a lattice (vector-field.mjs);
 * an arrow an opaque face hides at its tail, middle, or tip is left out whole
 * unless `hidden: "show"`.
 *
 * GLASS — `opaque: "glass"` on a face — is the outer solid the art draws see-
 * through: its tint lies under every other face's, and it hides only the axes
 * and the outlines of glass faces (dashed), never what stands inside it.
 */

import { fitTextBox, measureTextWidth } from './text-metrics.mjs'
import { assertLabelMarkup, fractionShift } from './label-markup.mjs'
import { compileFieldExpression, compileNumber, compileParameterExpression } from './slope-field.mjs'
import { NO_ARROW_DOT, TAIL_DOT, fieldArrow, fieldPaths, readVectorField } from './vector-field.mjs'

const FONT = 13
const MIN_EFFECTIVE_FONT = 12
const AH = 10, AW = 3.5 // the engine's one arrowhead: 10 long, 7 wide
const TAU = 2 * Math.PI
const DEG = Math.PI / 180
const DEFAULT_FILL = 0.12
const MAX_SURFACE_SAMPLES = 160
const MAX_MESH = 64

const mathMinus = (s) => String(s).replace(/-/g, '−')
const fmt = (n) => String(+Number(n).toFixed(2))
/** a tick's number as a graph's ticks print it: 2,000 — digit groups from a thousand up, the decimals as they are */
const tickText = (v) => String(v).replace(/^-?\d{4,}(?=\.|$)/, (whole) => whole.replace(/\B(?=(\d{3})+$)/g, ','))

const add3 = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const mul3 = (a, k) => [a[0] * k, a[1] * k, a[2] * k]
const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const cross3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const len3 = (a) => Math.hypot(a[0], a[1], a[2])
const lerp3 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const dist2 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])

const AXES = ['x', 'y', 'z']
const isObject = (v) => v && typeof v === 'object' && !Array.isArray(v)

function only(obj, allowed, where) {
  if (!isObject(obj)) throw new Error(`${where} must be an object`)
  for (const key of Object.keys(obj)) {
    if (!allowed.includes(key)) throw new Error(`${where}: unknown key ${JSON.stringify(key)} — the keys are ${allowed.join(', ')}`)
  }
}
function num(v, where) {
  if (typeof v === 'number' && Number.isFinite(v)) return v
  if (typeof v === 'string') {
    try { return compileNumber(v, where) } catch (e) { throw new Error(`${where}: ${e.message}`) }
  }
  throw new Error(`${where} must be a finite number (or text such as "2pi", "sqrt(2)") — got ${JSON.stringify(v)}`)
}
function point3(v, where) {
  if (!Array.isArray(v) || v.length !== 3) throw new Error(`${where} must be [x, y, z] — got ${JSON.stringify(v)}`)
  return v.map((c, i) => num(c, `${where}[${i}]`))
}
function pair(v, where) {
  if (!Array.isArray(v) || v.length !== 2) throw new Error(`${where} must be two numbers [from, to] — got ${JSON.stringify(v)}`)
  const out = v.map((c, i) => num(c, `${where}[${i}]`))
  if (!(out[0] < out[1])) throw new Error(`${where} needs from < to — got ${JSON.stringify(v)}`)
  return out
}
function offset(v, where) {
  if (!Array.isArray(v) || v.length !== 2 || !v.every(Number.isFinite)) throw new Error(`${where} must be [dx, dy] in px — got ${JSON.stringify(v)}`)
  return v
}
function list(v, where) {
  if (v === undefined) return []
  if (!Array.isArray(v)) throw new Error(`${where} must be a list`)
  return v
}
function oneOf(v, values, where) {
  if (!values.includes(v)) throw new Error(`${where} must be ${values.map((x) => JSON.stringify(x)).join(', ')} — got ${JSON.stringify(v)}`)
  return v
}
/** what a face hides: true (an opaque face — the default for a tinted one), false, or "glass" */
function opacity(v, tinted, where) {
  return v === undefined ? tinted : oneOf(v, [true, false, 'glass'], `${where}.opaque`)
}
function level(v, fallback, where) {
  if (v === undefined || v === true) return fallback
  if (v === false) return 0
  if (typeof v !== 'number' || !(v > 0 && v <= 0.6)) throw new Error(`${where} must be true, false, or a tint from 0 to 0.6 — got ${JSON.stringify(v)}`)
  return v
}

/** the 12 edges of a box: '*' runs, '0' sits at `from`, '1' at `to` — "*00" is the edge along x at y = from, z = from */
const BOX_EDGES = []
for (let k = 0; k < 3; k++) {
  for (const b1 of [0, 1]) {
    for (const b2 of [0, 1]) {
      const id = ['', '', '']
      const [i, j] = [(k + 1) % 3, (k + 2) % 3]
      id[k] = '*'; id[i] = String(b1); id[j] = String(b2)
      BOX_EDGES.push({ id: id.join(''), axis: k, fixed: [[i, b1], [j, b2]] })
    }
  }
}

/** principal axes of the ellipse c + p cos t + q sin t (p, q: 2D conjugate semi-diameters) */
function ellipseAxes(p, q) {
  const pp = p[0] * p[0] + p[1] * p[1], qq = q[0] * q[0] + q[1] * q[1], pq = p[0] * q[0] + p[1] * q[1]
  const t0 = 0.5 * Math.atan2(2 * pq, pp - qq)
  const c = Math.cos(t0), s = Math.sin(t0)
  const a = [p[0] * c + q[0] * s, p[1] * c + q[1] * s]
  const b = [-p[0] * s + q[0] * c, -p[1] * s + q[1] * c]
  return { rx: Math.hypot(a[0], a[1]), ry: Math.hypot(b[0], b[1]), rotation: Math.atan2(a[1], a[0]) / DEG }
}

function pointSegDist(p, a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1]
  const L = dx * dx + dy * dy
  const t = L ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L)) : 0
  return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy)
}

/** drop the vertices of a px polyline that lie within `tol` of the chord that replaces them */
function simplify(pts, tol = 0.01) {
  if (pts.length <= 2) return pts
  const out = [pts[0]]
  let anchor = 0
  while (anchor < pts.length - 1) {
    let end = anchor + 1
    for (let j = anchor + 2; j < pts.length && j - anchor <= 256; j++) {
      let ok = true
      for (let k = anchor + 1; k < j; k++) {
        if (pointSegDist(pts[k], pts[anchor], pts[j]) > tol) { ok = false; break }
      }
      if (!ok) break
      end = j
    }
    out.push(pts[end])
    anchor = end
  }
  return out
}

// ---------------------------------------------------------------------------
// quadrics: the local frame has Z along `axis`, X and Y the other two letters
// in the cyclic order x → y → z → x. The surface is
//   qx·X² + qy·Y² + qz·Z² + lz·Z = k,   Z in [lo, hi] (and X, Y in a rectangle for the saddle)

const QUADRIC_KINDS = ['sphere', 'ellipsoid', 'cylinder', 'cone', 'paraboloid', 'hyperbolic-paraboloid', 'hyperboloid-1', 'hyperboloid-2']

function quadricModel(q, where) {
  only(q, ['kind', 'at', 'r', 'a', 'b', 'c', 'axis', 'from', 'to', 'x', 'y', 'z', 'turn', 'samples', 'mesh', 'fill', 'inside', 'opaque', 'outline', 'hidden'], where)
  const kind = oneOf(q.kind, QUADRIC_KINDS, `${where}.kind`)
  const at = q.at === undefined ? [0, 0, 0] : point3(q.at, `${where}.at`)
  const axis = AXES.indexOf(oneOf(q.axis ?? 'z', AXES, `${where}.axis`))
  const idx = [(axis + 1) % 3, (axis + 2) % 3, axis] // local X, Y, Z → world index
  const positive = (key, fallback) => {
    const v = q[key] === undefined ? fallback : num(q[key], `${where}.${key}`)
    if (v === undefined) throw new Error(`${where}: a ${kind} needs ${key}`)
    return v
  }
  let semi
  if (kind === 'sphere') {
    const r = positive('r')
    if (!(r > 0)) throw new Error(`${where}.r must be positive`)
    for (const k of ['a', 'b', 'c']) if (q[k] !== undefined) throw new Error(`${where}: a sphere takes r, not ${k} — an ellipsoid takes a, b, c`)
    semi = [r, r, r]
  } else {
    if (q.r !== undefined && kind !== 'cylinder') throw new Error(`${where}: r is for a sphere or a circular cylinder — a ${kind} takes a, b, c`)
    const r = q.r === undefined ? undefined : num(q.r, `${where}.r`)
    const needsAxisConstant = kind === 'ellipsoid' || kind === 'hyperboloid-1' || kind === 'hyperboloid-2'
    semi = AXES.map((letter, i) => {
      if (i === axis && kind === 'cylinder') {
        if (q[letter] !== undefined && !Array.isArray(q[letter])) throw new Error(`${where}: a cylinder along ${letter} takes no ${letter} constant`)
        return 1
      }
      const fallback = i === axis ? (needsAxisConstant ? undefined : 1) : r
      return positive('abc'[i], fallback)
    })
    semi.forEach((v, i) => {
      const signed = i === axis && (kind === 'paraboloid' || kind === 'hyperbolic-paraboloid')
      if (v === 0 || (!signed && v < 0)) throw new Error(`${where}.${'abc'[i]} must be ${signed ? 'nonzero' : 'positive'}`)
    })
  }
  const [A, B, C] = idx.map((i) => semi[i])
  const centre = idx.map((i) => at[i])
  const toWorld = (L) => { const p = [0, 0, 0]; p[idx[0]] = L[0] + centre[0]; p[idx[1]] = L[1] + centre[1]; p[idx[2]] = L[2] + centre[2]; return p }
  const range = () => {
    if (q.from === undefined || q.to === undefined) throw new Error(`${where}: a ${kind} needs from and to, the ${AXES[axis]}-values where it is cut off`)
    const [lo, hi] = pair([q.from, q.to], `${where}.from/to`)
    return [lo - centre[2], hi - centre[2]]
  }
  let turn = null // the angles kept, in radians, of a surface around its axis
  if (q.turn !== undefined) {
    if (kind === 'hyperbolic-paraboloid') throw new Error(`${where}: a hyperbolic-paraboloid is no surface around an axis — it takes no turn`)
    const [from, to] = pair(q.turn, `${where}.turn`)
    if (!(to - from < 360)) throw new Error(`${where}.turn must be less than a whole turn, [from, to] in degrees from ${AXES[idx[0]]} toward ${AXES[idx[1]]} — got ${JSON.stringify(q.turn)}`)
    turn = [from * DEG, to * DEG]
  }
  const model = { kind, where, idx, centre, toWorld, A, B, C, patches: [], rect: null, flip: false, exactOutline: false, turn }
  const ring = (Z, RX, RY) => ({ Z, RX, RY })
  const X = AXES[idx[0]], Y = AXES[idx[1]], Zn = AXES[axis]
  if (kind !== 'hyperbolic-paraboloid') {
    for (const letter of AXES) if (q[letter] !== undefined) throw new Error(`${where}: ${letter} is a range of a hyperbolic-paraboloid only`)
  }
  if (kind === 'sphere' || kind === 'ellipsoid') {
    Object.assign(model, { coef: [1 / (A * A), 1 / (B * B), 1 / (C * C), 0, 1] })
    let lo = -C, hi = C
    if (q.from !== undefined || q.to !== undefined) {
      lo = Math.max(-C, (q.from === undefined ? -Infinity : num(q.from, `${where}.from`)) - centre[2])
      hi = Math.min(C, (q.to === undefined ? Infinity : num(q.to, `${where}.to`)) - centre[2])
      if (!(lo < hi)) throw new Error(`${where}: from/to cut the ${kind} away entirely`)
    }
    model.clip = [lo, hi]
    model.exactOutline = lo === -C && hi === C && !turn
    const v0 = Math.acos(hi / C), v1 = Math.acos(lo / C)
    model.patches.push({
      f: (u, v) => [A * Math.sin(v) * Math.cos(u), B * Math.sin(v) * Math.sin(u), C * Math.cos(v)],
      v: [v0, v1], nv: 24, parallels: (k, n) => v0 + ((v1 - v0) * k) / n,
      ringAt: (v) => ring(C * Math.cos(v), A * Math.sin(v), B * Math.sin(v)),
      rims: [...(hi < C ? [v0] : []), ...(lo > -C ? [v1] : [])],
    })
  } else if (kind === 'cylinder') {
    const [lo, hi] = range()
    Object.assign(model, { coef: [1 / (A * A), 1 / (B * B), 0, 0, 1], clip: [lo, hi] })
    model.patches.push({ f: (u, v) => [A * Math.cos(u), B * Math.sin(u), v], v: [lo, hi], nv: 1, ringAt: (v) => ring(v, A, B), rims: [lo, hi] })
  } else if (kind === 'cone') {
    const [lo, hi] = range()
    Object.assign(model, { coef: [1 / (A * A), 1 / (B * B), -1 / (C * C), 0, 0], clip: [lo, hi] })
    const nappe = (a, b) => model.patches.push({
      // a turn names the direction from the axis, on the lower nappe as on the upper
      f: (u, v) => { const w = turn ? Math.abs(v) : v; return [(A * w / C) * Math.cos(u), (B * w / C) * Math.sin(u), v] }, v: [a, b], nv: 1,
      ringAt: (v) => ring(v, Math.abs(A * v / C), Math.abs(B * v / C)), rims: [a, b].filter((v) => v !== 0),
    })
    if (lo < 0 && hi > 0) { nappe(lo, 0); nappe(0, hi) } else nappe(lo, hi)
  } else if (kind === 'paraboloid') {
    if (q.to === undefined) throw new Error(`${where}: a paraboloid needs to, the ${Zn}-value where it is cut off`)
    const zTo = num(q.to, `${where}.to`) - centre[2]
    const zFrom = q.from === undefined ? 0 : num(q.from, `${where}.from`) - centre[2]
    if (!(zTo / C > 0) || zFrom / C < 0 || !(Math.abs(zFrom) < Math.abs(zTo))) {
      throw new Error(`${where}: from/to must lie on the side the paraboloid opens to (${C > 0 ? 'above' : 'below'} its vertex ${Zn} = ${centre[2]}), from nearer the vertex`)
    }
    const s0 = Math.sqrt(zFrom / C), s1 = Math.sqrt(zTo / C)
    Object.assign(model, { coef: [1 / (A * A), 1 / (B * B), 0, -1 / C, 0], clip: [Math.min(zFrom, zTo), Math.max(zFrom, zTo)] })
    model.patches.push({
      f: (u, s) => [A * s * Math.cos(u), B * s * Math.sin(u), C * s * s], v: [s0, s1], nv: 16,
      parallels: (k, n) => Math.sqrt(s0 * s0 + ((s1 * s1 - s0 * s0) * k) / n),
      ringAt: (s) => ring(C * s * s, A * s, B * s), rims: [s0, s1].filter((s) => s > 0),
    })
  } else if (kind === 'hyperbolic-paraboloid') {
    for (const letter of [X, Y]) if (q[letter] === undefined) throw new Error(`${where}: a hyperbolic-paraboloid needs the ranges ${X}: [from, to] and ${Y}: [from, to]`)
    if (q[Zn] !== undefined || q.from !== undefined || q.to !== undefined) throw new Error(`${where}: a hyperbolic-paraboloid is cut off by its ${X} and ${Y} ranges, not by ${Zn}, from or to`)
    const xr = pair(q[X], `${where}.${X}`).map((v) => v - centre[0]), yr = pair(q[Y], `${where}.${Y}`).map((v) => v - centre[1])
    Object.assign(model, { coef: [1 / (A * A), -1 / (B * B), 0, -1 / C, 0], clip: [-Infinity, Infinity], rect: [xr, yr] })
    model.patches.push({ f: (u, v) => [u, v, C * (u * u / (A * A) - v * v / (B * B))], u: xr, v: yr, nu: 32, nv: 32, open: true })
  } else if (kind === 'hyperboloid-1') {
    const [lo, hi] = range()
    Object.assign(model, { coef: [1 / (A * A), 1 / (B * B), -1 / (C * C), 0, 1], clip: [lo, hi] })
    const w = (v) => Math.sqrt(1 + (v * v) / (C * C))
    model.patches.push({ f: (u, v) => [A * w(v) * Math.cos(u), B * w(v) * Math.sin(u), v], v: [lo, hi], nv: 24, ringAt: (v) => ring(v, A * w(v), B * w(v)), rims: [lo, hi] })
  } else { // hyperboloid-2: Z²/C² − X²/A² − Y²/B² = 1
    const [lo, hi] = range()
    Object.assign(model, { coef: [-1 / (A * A), -1 / (B * B), 1 / (C * C), 0, 1], clip: [lo, hi], flip: true })
    const sheet = (sign, zNear, zFar) => {
      const w0 = Math.acosh(Math.max(1, zNear / C)), w1 = Math.acosh(zFar / C)
      model.patches.push({
        f: (u, w) => [A * Math.sinh(w) * Math.cos(u), B * Math.sinh(w) * Math.sin(u), sign * C * Math.cosh(w)], v: [w0, w1], nv: 16,
        parallels: (k, n) => Math.acosh(Math.cosh(w0) + ((Math.cosh(w1) - Math.cosh(w0)) * k) / n),
        ringAt: (w) => ring(sign * C * Math.cosh(w), A * Math.sinh(w), B * Math.sinh(w)), rims: [w0, w1].filter((w) => w > 0),
      })
    }
    if (hi > C) sheet(1, Math.max(lo, C), hi)
    if (lo < -C) sheet(-1, Math.max(-hi, C), -lo)
    if (!model.patches.length) throw new Error(`${where}: from/to leave neither sheet — the sheets lie beyond ${Zn} = ${centre[2]} ± ${C}`)
  }
  if (turn) for (const patch of model.patches) Object.assign(patch, { u: turn, nu: Math.max(6, Math.ceil((72 * (turn[1] - turn[0])) / TAU)) })
  if (q.samples !== undefined) {
    // the tint's facets only: every stroke is found on the surface itself
    if (kind === 'cylinder' || kind === 'cone' || kind === 'hyperbolic-paraboloid') throw new Error(`${where}: a ${kind} takes no samples — its tint is light already`)
    const s = q.samples
    if (!Array.isArray(s) || s.length !== 2 || !s.every((n) => Number.isInteger(n) && n <= MAX_SURFACE_SAMPLES)) throw new Error(`${where}.samples must be [n, m], whole numbers up to ${MAX_SURFACE_SAMPLES} — got ${JSON.stringify(s)}`)
    for (const patch of model.patches) {
      // a facet of 10° stands 0.4% of the radius inside its arc, under the outline's own half width to a radius of 170 px
      const steps = (a, b) => Math.ceil((b - a) / (10 * DEG) - 1e-6)
      const least = [steps(...(turn ?? [0, TAU])), kind === 'sphere' || kind === 'ellipsoid' ? steps(...patch.v) : 8]
      if (s[0] < least[0] || s[1] < least[1]) throw new Error(`${where}.samples must be at least [${least}] here, or the tint's edge parts from the outline — got ${JSON.stringify(s)}`)
      Object.assign(patch, { nu: s[0], nv: s[1] })
    }
  }
  return model
}

// ---------------------------------------------------------------------------

export function buildSpace(props) {
  const TOP = ['ariaLabel', 'kind', 'type', 'unit', 'projection', 'view', 'hidden', 'window', 'maxWidth', 'padding',
    'axes', 'points', 'guides', 'segments', 'vectors', 'lines', 'polylines', 'boxes', 'polygons', 'planes',
    'curves', 'surfaces', 'quadrics', 'circles', 'angles', 'texts', 'vectorField']
  only(props, TOP, 'space spec')
  const unit = props.unit === undefined ? 30 : props.unit
  if (!(Number.isFinite(unit) && unit > 0)) throw new Error('unit must be a positive number of px')
  const padding = props.padding === undefined ? 8 : props.padding
  if (!(Number.isFinite(padding) && padding >= 0)) throw new Error('padding must be a number of px, 0 or more')
  const HIDDEN = ['dashed', 'omit', 'show']
  const hiddenDefault = props.hidden === undefined ? 'dashed' : oneOf(props.hidden, HIDDEN, 'hidden')

  // ---- projection ---------------------------------------------------------
  const DEFAULT_PROJECTION = { x: [225, 0.5], y: [0, 1], z: [90, 1] }
  let orthographic = null
  if (props.projection !== undefined) {
    only(props.projection, [...AXES, 'azimuth', 'elevation'], 'projection')
    const { azimuth, elevation } = props.projection
    if (azimuth !== undefined || elevation !== undefined) {
      if (AXES.some((l) => props.projection[l] !== undefined)) throw new Error('projection: give azimuth and elevation (an orthographic view), or the three axes x, y, z — not both')
      if (!Number.isFinite(azimuth) || !Number.isFinite(elevation) || Math.abs(elevation) >= 90) throw new Error('projection: azimuth and elevation are degrees — where the viewer stands, around the z-axis from the positive x-axis toward the positive y-axis, and above the xy-plane (under 90)')
      if (props.view !== undefined) throw new Error('view: an orthographic projection looks from its own elevation — make the elevation negative to look from below')
      const az = azimuth * DEG, el = elevation * DEG
      orthographic = [[-Math.sin(az), -Math.sin(el) * Math.cos(az)], [Math.cos(az), -Math.sin(el) * Math.sin(az)], [0, Math.cos(el)]]
    }
  }
  const axisPx = AXES.map((letter, k) => {
    if (orthographic) return [unit * orthographic[k][0], unit * orthographic[k][1]]
    const entry = props.projection?.[letter] ?? DEFAULT_PROJECTION[letter]
    if (!Array.isArray(entry) || entry.length !== 2 || !entry.every(Number.isFinite) || !(entry[1] >= 0)) {
      throw new Error(`projection.${letter} must be [angle, scale] — the screen direction of the ${letter}-axis in degrees counter-clockwise from screen-right, and its length scale (px per unit, as a multiple of unit) — got ${JSON.stringify(entry)}`)
    }
    return [unit * entry[1] * Math.cos(entry[0] * DEG), unit * entry[1] * Math.sin(entry[0] * DEG)]
  })
  const row1 = axisPx.map((a) => a[0]), row2 = axisPx.map((a) => a[1])
  let toViewer = cross3(row1, row2)
  if (len3(toViewer) < 1e-9 * unit * unit) throw new Error('projection: the three axes are drawn along one screen line (or two of them have scale 0) — there is no picture to draw')
  toViewer = mul3(toViewer, 1 / len3(toViewer))
  const lead = Math.abs(toViewer[2]) > 1e-12 ? toViewer[2] : Math.abs(toViewer[0]) > 1e-12 ? toViewer[0] : toViewer[1]
  const view = oneOf(props.view ?? 'above', ['above', 'below'], 'view')
  if (orthographic) {
    const az = props.projection.azimuth * DEG, el = props.projection.elevation * DEG
    toViewer = [Math.cos(el) * Math.cos(az), Math.cos(el) * Math.sin(az), Math.sin(el)]
  } else if ((lead < 0) !== (view === 'below')) toViewer = mul3(toViewer, -1)
  const D = toViewer
  const project = (p) => [p[0] * row1[0] + p[1] * row1[1] + p[2] * row1[2], -(p[0] * row2[0] + p[1] * row2[1] + p[2] * row2[2])]
  const depth = (p) => dot3(p, D)
  const pxPerUnit = Math.max(...axisPx.map((a) => Math.hypot(a[0], a[1])))
  const EPS = 1e-7 // world units: a stroke lying ON a face is in front of it
  const EPS_MESH = 0.75 / pxPerUnit // a tessellated face is known to three quarters of a pixel

  const windowBox = props.window === undefined ? null : readBox(props.window, 'window')
  function readBox(w, where) {
    only(w, AXES, where)
    return AXES.map((letter) => {
      if (w[letter] === undefined) throw new Error(`${where} needs x, y and z, each [from, to]`)
      return pair(w[letter], `${where}.${letter}`)
    })
  }
  const boxFor = (entry, where) => {
    if (entry.within !== undefined) return readBox(entry.within, `${where}.within`)
    if (windowBox) return windowBox
    throw new Error(`${where}: needs within: { x: [from, to], y: […], z: […] } (or a window on the figure) to be cut off by`)
  }

  // ---- output -------------------------------------------------------------
  const els = []
  const texts = []
  const boxTicks = [] // the right-hand end of every tick on a box's edges, for the digits beside them
  let bx0 = Infinity, by0 = Infinity, bx1 = -Infinity, by1 = -Infinity
  const eat = (p, pad = 2) => {
    bx0 = Math.min(bx0, p[0] - pad); by0 = Math.min(by0, p[1] - pad)
    bx1 = Math.max(bx1, p[0] + pad); by1 = Math.max(by1, p[1] + pad)
  }
  const STROKE = { stroke: 'currentColor' }
  const addLine = (a, b, attrs) => {
    els.push({ tag: 'line', attrs: { x1: fmt(a[0]), y1: fmt(a[1]), x2: fmt(b[0]), y2: fmt(b[1]), ...STROKE, ...attrs } })
    eat(a); eat(b)
  }
  const addPolyline = (pts, attrs) => {
    if (pts.length === 2) return addLine(pts[0], pts[1], attrs)
    els.push({ tag: 'polyline', attrs: { points: pts.map((p) => `${fmt(p[0])},${fmt(p[1])}`).join(' '), fill: 'none', ...STROKE, strokeLinejoin: 'round', ...attrs } })
    for (const p of pts) eat(p)
  }
  const arrowhead = (tip, dir, ah = AH) => {
    const l = Math.hypot(dir[0], dir[1]) || 1
    const ux = dir[0] / l, uy = dir[1] / l, aw = (AW * ah) / AH
    const bx = tip[0] - ah * ux, by = tip[1] - ah * uy
    const tri = [tip, [bx - aw * uy, by + aw * ux], [bx + aw * uy, by - aw * ux]]
    els.push({ tag: 'polygon', attrs: { points: tri.map((q) => `${fmt(q[0])},${fmt(q[1])}`).join(' '), fill: 'currentColor' } })
    for (const q of tri) eat(q)
  }
  const addText = (at, text, { anchor = 'start', italic = false, bold = false, size = 'label', fontSize, lift = 0 } = {}) => {
    texts.push({ at, text: mathMinus(text), anchor, italic, bold, size, fontSize, lift })
  }
  /** a label beside the px point `at`: [dx, dy] moves its anchor point; the anchor follows dx unless stated */
  const label = (at, text, off, entry, where, fallbackAnchor) => {
    if (typeof text !== 'string' || !text.trim()) throw new Error(`${where}.label must be non-empty text`)
    const [dx, dy] = entry.labelOffset === undefined ? off : offset(entry.labelOffset, `${where}.labelOffset`)
    const anchor = entry.labelAnchor === undefined
      ? (fallbackAnchor && entry.labelOffset === undefined ? fallbackAnchor : dx > 2 ? 'start' : dx < -2 ? 'end' : 'middle')
      : oneOf(entry.labelAnchor, ['start', 'middle', 'end'], `${where}.labelAnchor`)
    // a label the engine places over its object: a fraction's denominator clears the object too
    const lift = entry.labelOffset === undefined && dy < -3 ? fractionShift(text, -1) : 0
    addText([at[0] + dx, at[1] + dy], text, { anchor, italic: !!entry.italic, bold: !!entry.bold, lift })
  }

  // ---- faces: what tints, and what hides ----------------------------------
  const occluders = [] // { hit(p) → is something opaque between p and the viewer?, curved: the number of its curved face }
  const panes = [] // the same, for the faces of glass
  const planar = [] // tinted flat faces { pts, level, plane }
  const curved = [] // tinted pieces of curved faces { pts, level, face: the number of the face, f and uv: the surface's formulas and the corners' parameters }
  const glassPlanar = [], glassCurved = [] // the same, of glass: painted before every other tint
  let faces = 0
  const withinTurn = (angle, [from, to]) => { const d = (((angle - from) % TAU) + TAU) % TAU; return d <= to - from + 1e-12 || d >= TAU - 1e-12 }
  const jobs = [] // strokes, run once every face is known: [layer, fn]
  const later = (layer, fn) => jobs.push([layer, jobs.length, fn])
  const visible = (p, glass = false) => {
    for (const o of occluders) if (o.hit(p)) return false
    if (glass) for (const o of panes) if (o.hit(p)) return false
    return true
  }

  const planeOf = (pts) => { // Newell
    let n = [0, 0, 0]
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length]
      n = add3(n, [(a[1] - b[1]) * (a[2] + b[2]), (a[2] - b[2]) * (a[0] + b[0]), (a[0] - b[0]) * (a[1] + b[1])])
    }
    const l = len3(n)
    if (l < 1e-12) return null
    n = mul3(n, 1 / l)
    return { n, c: pts.reduce((s, p) => s + dot3(n, p), 0) / pts.length }
  }
  function flatFace(pts, lvl, opaque, where) {
    const plane = planeOf(pts)
    if (!plane) throw new Error(`${where}: the points enclose no area`)
    for (const p of pts) if (Math.abs(dot3(plane.n, p) - plane.c) > 1e-6 * (1 + len3(p))) throw new Error(`${where}: the points do not lie in one plane`)
    if (lvl > 0) (opaque === 'glass' ? glassPlanar : planar).push({ pts, level: lvl, plane })
    if (!opaque) return plane
    const nd = dot3(plane.n, D)
    if (Math.abs(nd) < 1e-12) return plane // edge-on: hides nothing
    const drop = [0, 1, 2].reduce((m, i) => (Math.abs(plane.n[i]) > Math.abs(plane.n[m]) ? i : m), 0)
    const [i, j] = [(drop + 1) % 3, (drop + 2) % 3]
    const flat = pts.map((p) => [p[i], p[j]])
    // Corners written to six decimals lie a hair off the plane fitted to them
    // (up to 1e-6 is accepted above), and a hair across the plane is more
    // along the line of sight: without this the face hid its own edges.
    const own = EPS + (1.01 * Math.max(...pts.map((p) => Math.abs(dot3(plane.n, p) - plane.c)))) / Math.abs(nd)
    ;(opaque === 'glass' ? panes : occluders).push({
      hit(p) {
        const s = (plane.c - dot3(plane.n, p)) / nd
        if (!(s > own)) return false
        const x = p[i] + s * D[i], y = p[j] + s * D[j]
        let inside = false
        for (let a = 0, b = flat.length - 1; a < flat.length; b = a++) {
          const [xa, ya] = flat[a], [xb, yb] = flat[b]
          if ((ya > y) !== (yb > y) && x < ((xb - xa) * (y - ya)) / (yb - ya) + xa) inside = !inside
        }
        return inside
      },
    })
    return plane
  }

  // ---- strokes ------------------------------------------------------------
  const WIDTH = { axis: 1, segment: 1.4, vector: 1.8, curve: 1.8, edge: 1.3, mesh: 0.6, guide: 1 }
  const styleAttrs = (style, width, extra) => {
    if (style === 'faint') return { strokeWidth: '0.4', opacity: '0.2' }
    if (style === 'mesh') return { strokeWidth: String(WIDTH.mesh), opacity: '0.5' }
    const { strokeLinecap, ...rest } = extra ?? {} // a round cap is for a solid joint; it would fatten a dash
    void strokeLinecap
    if (style === 'hidden') return { strokeWidth: String(Math.min(width, 1)), strokeDasharray: '4 3', ...rest }
    if (style === 'dashed') return { strokeWidth: String(width), strokeDasharray: '5 4', ...rest }
    return { strokeWidth: String(width), ...extra }
  }
  const readHidden = (entry, where, fallback = hiddenDefault) => (entry.hidden === undefined ? fallback : oneOf(entry.hidden, HIDDEN, `${where}.hidden`))
  /** `dashed`: true, false, or [[from, to], …] in the stroke's own parameter */
  const readDashed = (v, where, lo, hi, scale = (x) => x) => {
    if (v === undefined || v === false) return []
    if (v === true) return [[lo, hi]]
    if (!Array.isArray(v) || !v.length) throw new Error(`${where} must be true, false, or a list of [from, to] spans`)
    const spans = v.map((span, i) => pair(span, `${where}[${i}]`).map(scale)).sort((a, b) => a[0] - b[0])
    for (let i = 1; i < spans.length; i++) if (spans[i][0] < spans[i - 1][1]) throw new Error(`${where}: spans overlap`)
    return spans
  }
  const readArrows = (v, where, fallback = false) => {
    if (v === undefined) v = fallback
    if (v === true || v === 'both') return [true, true]
    if (v === false) return [false, false]
    return [oneOf(v, [true, false, 'start', 'end', 'both'], where) === 'start', v === 'end']
  }

  /** the parameter, going from tTip toward tOther, where the stroke is `need` px from its tip */
  function paramAtDistance(pointAt, tTip, tOther, need) {
    const tip = project(pointAt(tTip))
    let prev = tTip
    for (let k = 1; k <= 512; k++) {
      const t = tTip + ((tOther - tTip) * k) / 512
      if (dist2(project(pointAt(t)), tip) >= need) {
        let a = prev, b = t
        for (let i = 0; i < 40; i++) {
          const m = (a + b) / 2
          if (dist2(project(pointAt(m)), tip) >= need) b = m; else a = m
        }
        return (a + b) / 2
      }
      prev = t
    }
    return null
  }

  /**
   * One stroke. `pointAt(t)` is the world point; `ts` the increasing sample
   * parameters, dense enough that neighbours are a few px apart. The stroke
   * is cut where its visibility changes (bisected on the stroke itself) and
   * at the author's dashed spans, and each piece is emitted in its style by
   * `emit(ta, tb, attrs)` — by default a polyline through the samples.
   */
  function stroke(pointAt, ts, { width, style = 'solid', dashed = [], hidden = 'show', arrows = [false, false], emit, extra, glass = false, edge = false } = {}) {
    let t0 = ts[0], t1 = ts.at(-1)
    const heads = []
    let ah = AH // a stroke not longer than its head(s) has them drawn smaller, three quarters of it
    const total = () => { let L = 0; let prev = project(pointAt(ts[0])); for (const t of ts.slice(1)) { const q = project(pointAt(t)); L += dist2(prev, q); prev = q } return L }
    if (arrows[0] || arrows[1]) {
      const L = total()
      if (L < 1e-6) return
      const room = L / (arrows[0] && arrows[1] ? 2 : 1)
      if (room <= AH) ah = 0.75 * room
      const need = ah === AH ? Math.min(AH - 2, L / (arrows[0] && arrows[1] ? 2.5 : 1.25)) : 0.8 * ah
      if (arrows[1]) { const t = paramAtDistance(pointAt, t1, t0, need); if (t !== null) { heads.push([project(pointAt(t1)), project(pointAt(t)), t1]); t1 = t } }
      if (arrows[0]) { const t = paramAtDistance(pointAt, t0, t1, need); if (t !== null) { heads.push([project(pointAt(t0)), project(pointAt(t)), t0]); t0 = t } }
    }
    const samples = [t0, ...ts.filter((t) => t > t0 && t < t1), t1]
    // visibility cuts
    const cuts = [] // [t, visibleAfter]
    let firstVisible = true
    if (hidden !== 'show' && (occluders.length || (glass && panes.length)) && style !== 'faint') {
      let prevT = samples[0], prevV = visible(pointAt(prevT), glass)
      firstVisible = prevV
      for (const t of samples.slice(1)) {
        const v = visible(pointAt(t), glass)
        if (v !== prevV) {
          let a = prevT, b = t
          for (let i = 0; i < 44; i++) {
            const m = (a + b) / 2
            if (visible(pointAt(m), glass) === prevV) a = m; else b = m
          }
          cuts.push([(a + b) / 2, v])
        }
        prevT = t; prevV = v
      }
    }
    const marks = [...new Set([t0, t1, ...cuts.map((c) => c[0]), ...dashed.flat().filter((t) => t > t0 && t < t1)])].sort((a, b) => a - b)
    const pieces = []
    for (let i = 1; i < marks.length; i++) {
      const a = marks[i - 1], b = marks[i], mid = (a + b) / 2
      if (!(b - a > 1e-12 * (1 + Math.abs(t1 - t0)))) continue
      let vis = firstVisible
      for (const [t, v] of cuts) if (t <= mid) vis = v
      const isDashed = dashed.some(([lo, hi]) => mid > lo && mid < hi)
      let st = style
      if (!vis && (hidden === 'omit' || style === 'mesh')) continue
      if (isDashed) st = 'dashed'; else if (!vis) st = 'hidden'
      const last = pieces.at(-1)
      if (last && last[2] === st && last[1] === a) last[1] = b; else pieces.push([a, b, st])
    }
    for (const [a, b, st] of pieces) {
      const attrs = styleAttrs(st, width, extra)
      const draw = (a, b) => {
        if (emit) return emit(a, b, attrs)
        const pts = [a, ...samples.filter((t) => t > a && t < b), b].map((t) => project(pointAt(t)))
        const lean = simplify(pts)
        let length = 0
        for (let k = 1; k < lean.length; k++) length += dist2(lean[k - 1], lean[k])
        if (length > 0.005) addPolyline(lean, attrs)
      }
      if (edge && st !== 'faint') {
        const ts = [a, ...samples.filter((t) => t > a && t < b), b]
        edgePieces.push({ dashed: st !== 'solid', ts, at2: (t) => project(pointAt(t)), draw, slot: els.length })
        if (st !== 'solid') { els.push(null); continue } // its place in the paint order, filled by drawDashedEdges
      }
      draw(a, b)
    }
    for (const [tip, base, t] of heads) {
      if (hidden === 'omit' && occluders.length && !visible(pointAt(t))) continue
      arrowhead(tip, [tip[0] - base[0], tip[1] - base[1]], ah)
    }
  }
  /** `orientation` of a stroke in space: heads centred on it at the given positions, pointing the way the position runs */
  function orientationHeads(v, { where, pointAt, lo, hi, standard, scale = (x) => x, unit: measure, hidden }) {
    if (v === undefined || v === false) return
    const at = v === true ? standard : list(v, `${where}.orientation`).map((x, k) => num(x, `${where}.orientation[${k}]`))
    for (const x of at) {
      const t = scale(x)
      if (!(t > lo && t < hi)) throw new Error(`${where}.orientation: ${x} is not inside ${measure}`)
      later(6, () => {
        if (hidden === 'omit' && !visible(pointAt(t))) return // its stretch of the stroke is not drawn
        const a = paramAtDistance(pointAt, t, hi, AH / 2), b = paramAtDistance(pointAt, t, lo, AH / 2)
        if (a === null || b === null) throw new Error(`${where}.orientation: no room for a head at ${x}`)
        const tip = project(pointAt(a)), base = project(pointAt(b))
        if (dist2(tip, base) < 0.8 * AH) throw new Error(`${where}.orientation: the stroke has no one direction at ${x} (a corner, or a turn seen edge-on)`)
        arrowhead(tip, [tip[0] - base[0], tip[1] - base[1]])
      })
    }
  }

  /**
   * An edge two faces share is one edge: each face strokes its own, and two
   * dash patterns out of phase on one line looked nearly solid (Volume 3,
   * 5.4). So the dashed pieces of the faces' edges wait until every edge is
   * known. Where one runs along a solid edge it is not drawn, and where two
   * run together the longer is drawn, whole. "Along" is within SHARED px over
   * a dash's length or more, or over the whole piece.
   */
  const edgePieces = []
  const SHARED = 0.25, SHARED_RUN = 4
  function drawDashedEdges() {
    for (const p of edgePieces) {
      // points at most 1 px apart, each with its distance along the piece
      const pts = [{ t: p.ts[0], q: p.at2(p.ts[0]), l: 0 }]
      for (let i = 1; i < p.ts.length; i++) {
        const n = Math.max(1, Math.ceil(dist2(pts.at(-1).q, p.at2(p.ts[i]))))
        for (let k = 1; k <= n; k++) {
          const t = p.ts[i - 1] + ((p.ts[i] - p.ts[i - 1]) * k) / n, q = p.at2(t), last = pts.at(-1)
          pts.push({ t, q, l: last.l + dist2(last.q, q) })
        }
      }
      p.pts = pts
      p.length = pts.at(-1).l
      const xs = pts.map(({ q }) => q[0]), ys = pts.map(({ q }) => q[1])
      p.box = [Math.min(...xs) - SHARED, Math.min(...ys) - SHARED, Math.max(...xs) + SHARED, Math.max(...ys) + SHARED]
    }
    const kept = edgePieces.filter((p) => !p.dashed)
    const waiting = edgePieces.filter((p) => p.dashed).sort((a, b) => (Math.abs(b.length - a.length) > 0.01 ? b.length - a.length : a.slot - b.slot))
    const filled = new Map()
    for (const p of waiting) {
      const near = kept.filter(({ box: b }) => b[0] <= p.box[2] && b[2] >= p.box[0] && b[1] <= p.box[3] && b[3] >= p.box[1])
      const on = ({ q }) => near.some(({ box: b, pts }) => q[0] >= b[0] && q[0] <= b[2] && q[1] >= b[1] && q[1] <= b[3]
        && pts.some((c, i) => i > 0 && pointSegDist(q, pts[i - 1].q, c.q) <= SHARED))
      const covered = near.length ? p.pts.map(on) : []
      // the stretches left to draw, as index ranges into p.pts
      const left = []
      let from = 0
      for (let i = 0; i < covered.length; i++) {
        if (!covered[i]) continue
        let j = i
        while (covered[j + 1]) j++
        const whole = i === 0 && j === p.pts.length - 1
        if (whole || p.pts[j].l - p.pts[i].l >= SHARED_RUN) { left.push([from, i]); from = j }
        i = j
      }
      left.push([from, p.pts.length - 1])
      const start = els.length
      const cut = left.length > 1
      for (const [i, j] of left) {
        if (cut && p.pts[j].l - p.pts[i].l < 2) continue // a remnant no dash fits in
        p.draw(p.pts[i].t, p.pts[j].t)
      }
      filled.set(p.slot, els.splice(start))
      kept.push(p)
    }
    const all = els.splice(0)
    all.forEach((e, i) => els.push(...(e === null ? filled.get(i) ?? [] : [e])))
  }

  /** a straight stroke from world A to world B */
  function strokeSegment(A, B, options) {
    const L = dist2(project(A), project(B))
    if (L < 0.005) return
    const n = Math.max(1, Math.ceil(L / 2))
    stroke((t) => lerp3(A, B, t), Array.from({ length: n + 1 }, (_, i) => i / n), options)
  }

  /** sample t ↦ world point until no chord is longer than 4 px or sags more than 0.02 px */
  function sampleCurve(pointAt, t0, t1, where, n0 = 48) {
    const at = (t) => {
      const p = pointAt(t)
      if (!p.every(Number.isFinite)) throw new Error(`${where}: undefined at ${+t.toFixed(6)}`)
      return { t, s: project(p) }
    }
    const out = []
    const refine = (a, b, level) => {
      const m = at((a.t + b.t) / 2)
      const chord = dist2(a.s, b.s)
      if (level < 12 && (chord > 4 || pointSegDist(m.s, a.s, b.s) > 0.02 || dist2(a.s, m.s) > 4)) { refine(a, m, level + 1); refine(m, b, level + 1) } else out.push(b.t)
    }
    let prev = at(t0)
    out.push(t0)
    for (let i = 1; i <= n0; i++) {
      const next = at(i === n0 ? t1 : t0 + ((t1 - t0) * i) / n0)
      refine(prev, next, 0)
      prev = next
    }
    return out
  }

  /**
   * The ellipse C + U cos t + V sin t (t in radians, from th0 to th1) —
   * a circle in any plane, a rim, an outline — as exact SVG arcs.
   */
  function strokeEllipse(C, U, V, th0, th1, options) {
    const c2 = project(C)
    const u2 = project(U), v2 = project(V) // linear map: project of a vector
    const { rx, ry, rotation } = ellipseAxes(u2, v2)
    const pointAt = (t) => [C[0] + U[0] * Math.cos(t) + V[0] * Math.sin(t), C[1] + U[1] * Math.cos(t) + V[1] * Math.sin(t), C[2] + U[2] * Math.cos(t) + V[2] * Math.sin(t)]
    const n = Math.max(8, Math.min(720, Math.ceil(((th1 - th0) * Math.max(rx, ry)) / 2)))
    // A whole turn starts where the ellipse goes behind a face (if it does), so that its
    // visible part is one stroke, not two that meet at the angle 0.
    if (th1 - th0 > TAU - 1e-9 && (occluders.length || (options.glass && panes.length)) && options.hidden !== 'show' && options.style !== 'faint' && !options.dashed?.length && !options.arrows?.some(Boolean)) {
      let prev = visible(pointAt(th0), options.glass)
      for (let i = 1; i <= n; i++) {
        const t = th0 + (TAU * i) / n
        const v = visible(pointAt(t), options.glass)
        if (v !== prev) {
          let a = t - TAU / n, b = t
          for (let k = 0; k < 44; k++) { const m = (a + b) / 2; if (visible(pointAt(m), options.glass) === prev) a = m; else b = m }
          th0 = b; th1 = b + TAU
          break
        }
        prev = v
      }
    }
    const ts = Array.from({ length: n + 1 }, (_, i) => th0 + ((th1 - th0) * i) / n)
    const at2 = (t) => [c2[0] + u2[0] * Math.cos(t) + v2[0] * Math.sin(t), c2[1] + u2[1] * Math.cos(t) + v2[1] * Math.sin(t)]
    if (Math.max(rx, ry) < 0.01) return
    if (Math.min(rx, ry) < 0.02) return stroke(pointAt, ts, options) // seen edge-on: a straight stroke
    const sweep = u2[0] * v2[1] - u2[1] * v2[0] > 0 ? 1 : 0
    const emit = (a, b, attrs) => {
      if ((b - a) * Math.max(rx, ry) < 0.01) return // a sliver left by a cut that falls on an end
      const parts = Math.max(1, Math.ceil((b - a) / (Math.PI / 2) - 1e-6))
      const start = at2(a)
      let d = `M ${fmt(start[0])} ${fmt(start[1])}`
      eat(start)
      for (let k = 1; k <= parts; k++) {
        const q = at2(a + ((b - a) * k) / parts)
        d += ` A ${fmt(rx)} ${fmt(ry)} ${rotation.toFixed(3)} 0 ${sweep} ${fmt(q[0])} ${fmt(q[1])}`
      }
      for (let k = 0; k <= 24; k++) eat(at2(a + ((b - a) * k) / 24))
      els.push({ tag: 'path', attrs: { d, fill: 'none', ...STROKE, ...attrs } })
    }
    stroke(pointAt, ts, { ...options, emit })
  }

  // =========================================================================
  // the objects
  // =========================================================================

  // ---- axes ---------------------------------------------------------------
  if (props.axes !== undefined && props.axes !== false) {
    only(props.axes, AXES, 'axes')
    AXES.forEach((letter, k) => {
      let a = props.axes[letter]
      if (a === undefined || a === false) return
      const where = `axes.${letter}`
      if (Array.isArray(a)) a = { from: a[0], to: a[1] }
      only(a, ['from', 'to', 'label', 'labelOffset', 'arrows', 'tickStep', 'tickFrom', 'tickTo', 'tickLabels', 'bareTicks', 'tickAlong', 'tickLabelOffset', 'dashed', 'hidden'], where)
      const [from, to] = pair([a.from ?? 0, a.to], `${where} from/to`)
      const e = [0, 0, 0]; e[k] = 1
      const B = mul3(e, to)
      const dir = project(e)
      const scale = Math.hypot(dir[0], dir[1])
      if (scale < 1e-9) throw new Error(`${where}: this axis points straight at the viewer under the projection — leave it out`)
      const u = [dir[0] / scale, dir[1] / scale]
      const arrows = readArrows(a.arrows, `${where}.arrows`, 'end')
      const dashed = readDashed(a.dashed, `${where}.dashed`, from, to)
      for (const [lo, hi] of dashed) if (hi <= from || lo >= to) throw new Error(`${where}.dashed: the span [${lo}, ${hi}] is outside the axis`)
      const hidden = readHidden(a, where)
      const steps = Math.ceil(((to - from) * scale) / 2)
      later(2, () => stroke((t) => mul3(e, t), Array.from({ length: steps + 1 }, (_, i) => from + ((to - from) * i) / steps), { width: WIDTH.axis, dashed, hidden, arrows, glass: true }))
      // ticks
      if (a.tickStep !== undefined) {
        const step = num(a.tickStep, `${where}.tickStep`)
        if (!(step > 0)) throw new Error(`${where}.tickStep must be positive`)
        const lo = a.tickFrom === undefined ? from : num(a.tickFrom, `${where}.tickFrom`)
        const hi = a.tickTo === undefined ? to : num(a.tickTo, `${where}.tickTo`)
        if (lo < from || hi > to) throw new Error(`${where}: tickFrom/tickTo must lie on the axis, ${from} to ${to}`)
        if ((hi - lo) / step > 400) throw new Error(`${where}: more than 400 ticks`)
        let tdir
        if (a.tickAlong === undefined) tdir = [-u[1], u[0]]
        else {
          const j = AXES.indexOf(oneOf(a.tickAlong, AXES.filter((l) => l !== letter), `${where}.tickAlong`))
          const t = project([0, 1, 2].map((i) => (i === j ? 1 : 0)))
          const l = Math.hypot(t[0], t[1])
          if (l < 1e-9) throw new Error(`${where}.tickAlong: that axis points at the viewer`)
          tdir = [t[0] / l, t[1] / l]
        }
        // digits go below the axis, or to the left of a vertical one
        let nrm = [-u[1], u[0]]
        if (Math.abs(nrm[1]) > 0.3 ? nrm[1] < 0 : nrm[0] > 0) nrm = [-nrm[0], -nrm[1]]
        const labelOff = a.tickLabelOffset === undefined ? null : offset(a.tickLabelOffset, `${where}.tickLabelOffset`)
        const wantLabels = a.tickLabels ?? false
        const labelSet = Array.isArray(wantLabels) ? wantLabels.map((v, i) => num(v, `${where}.tickLabels[${i}]`)) : null
        if (!labelSet && wantLabels !== true && wantLabels !== false) throw new Error(`${where}.tickLabels must be true, false, or the list of values to number`)
        const bare = list(a.bareTicks, `${where}.bareTicks`).map((v, i) => num(v, `${where}.bareTicks[${i}]`))
        const values = []
        for (let i = Math.ceil(lo / step - 1e-9); i * step <= hi + 1e-9 * step; i++) {
          const v = +(i * step).toFixed(10)
          if (v === 0) continue
          if ((arrows[1] && (to - v) * scale < AH + 2) || (arrows[0] && (v - from) * scale < AH + 2)) continue
          values.push(v)
        }
        const isTick = (v) => values.some((w) => Math.abs(w - v) < 1e-9)
        for (const v of [...bare, ...(labelSet ?? [])]) if (!isTick(v)) throw new Error(`${where}: ${v} is not a tick of this axis (ticks every ${step}, none at 0 or under an arrowhead)`)
        later(2, () => {
          for (const v of values) {
            if (hidden !== 'show' && !visible(mul3(e, v))) continue // a tick behind a face goes with its stretch of axis
            const c = project(mul3(e, v))
            addLine([c[0] - 3 * tdir[0], c[1] - 3 * tdir[1]], [c[0] + 3 * tdir[0], c[1] + 3 * tdir[1]], { strokeWidth: '1' })
            const numbered = labelSet ? labelSet.some((w) => Math.abs(w - v) < 1e-9) : wantLabels && !bare.some((w) => Math.abs(w - v) < 1e-9)
            if (!numbered) continue
            if (labelOff) {
              addText([c[0] + labelOff[0], c[1] + labelOff[1]], tickText(v), { anchor: 'middle', size: 'tick' })
              // a level tick with its number to the right: the layout keeps the two apart
              if (labelOff[0] > 0 && Math.abs(tdir[1]) < 0.35) texts.at(-1).pastTick = [c[0] + 3 * Math.abs(tdir[0]), c[1] + 3 * tdir[1] * Math.sign(tdir[0])]
            } else texts.push({ at: c, text: mathMinus(tickText(v)), tickNormal: nrm, size: 'tick' })
          }
        })
      }
      // the letter, just past the tip
      if (a.label !== false) {
        const text = a.label === undefined ? letter : a.label
        if (typeof text !== 'string' || !text.trim()) throw new Error(`${where}.label must be text, or false for none`)
        const tip = project(B)
        const off = a.labelOffset === undefined ? [0, 0] : offset(a.labelOffset, `${where}.labelOffset`)
        texts.push({ at: [tip[0] + off[0], tip[1] + off[1]], text: mathMinus(text), beyond: u, italic: true, size: 'label' })
      }
    })
  }

  // ---- flat faces: polygons, planes, boxes --------------------------------
  const edgeDashes = (v, n, where) => {
    if (v === undefined || v === false) return new Set()
    if (v === true) return new Set(Array.from({ length: n }, (_, i) => i))
    if (!Array.isArray(v) || !v.every((i) => Number.isInteger(i) && i >= 0 && i < n)) throw new Error(`${where} must be true, or the list of edge numbers (edge i runs from point i to the next), 0 to ${n - 1}`)
    return new Set(v)
  }
  function polygonObject(pts, entry, where, { meshLines = [] } = {}) {
    const lvl = level(entry.fill, DEFAULT_FILL, `${where}.fill`)
    const opaque = opacity(entry.opaque, lvl > 0, where), glass = opaque === 'glass'
    flatFace(pts, lvl, opaque, where)
    const hidden = readHidden(entry, where, glass ? 'dashed' : 'omit')
    for (const [a, b] of meshLines) later(0, () => strokeSegment(a, b, { style: 'mesh', hidden: 'omit', glass }))
    if (entry.stroke === false) return
    if (entry.stroke !== undefined && entry.stroke !== true) throw new Error(`${where}.stroke must be true or false`)
    const dashedEdges = edgeDashes(entry.dashed, pts.length, `${where}.dashed`)
    pts.forEach((p, i) => later(1, () => strokeSegment(p, pts[(i + 1) % pts.length], { width: WIDTH.edge, hidden, glass, dashed: dashedEdges.has(i) ? [[0, 1]] : [], edge: true, extra: { strokeLinecap: 'round' } })))
  }
  list(props.polygons, 'polygons').forEach((g, i) => {
    const where = `polygons[${i}]`
    only(g, ['points', 'corner', 'u', 'v', 'fill', 'stroke', 'dashed', 'opaque', 'hidden'], where)
    let pts
    if (g.points !== undefined) {
      if (g.corner !== undefined || g.u !== undefined || g.v !== undefined) throw new Error(`${where}: give points, or corner with u and v — not both`)
      if (!Array.isArray(g.points) || g.points.length < 3) throw new Error(`${where}.points needs three or more [x, y, z] points`)
      pts = g.points.map((p, j) => point3(p, `${where}.points[${j}]`))
    } else {
      if (g.corner === undefined || g.u === undefined || g.v === undefined) throw new Error(`${where} needs points, or a parallelogram's corner with its edge vectors u and v`)
      const c = point3(g.corner, `${where}.corner`), u = point3(g.u, `${where}.u`), v = point3(g.v, `${where}.v`)
      pts = [c, add3(c, u), add3(add3(c, u), v), add3(c, v)]
    }
    polygonObject(pts, g, where)
  })

  /** clip a convex 3D polygon to the half-space n·p ≤ c */
  const clipHalf = (pts, n, c) => {
    const out = []
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length]
      const da = dot3(n, a) - c, db = dot3(n, b) - c
      if (da <= 0) out.push(a)
      if ((da < 0 && db > 0) || (da > 0 && db < 0)) out.push(lerp3(a, b, da / (da - db)))
    }
    return out
  }
  list(props.planes, 'planes').forEach((g, i) => {
    const where = `planes[${i}]`
    only(g, ['x', 'y', 'z', 'normal', 'd', 'through', 'within', 'mesh', 'fill', 'stroke', 'dashed', 'opaque', 'hidden'], where)
    const fixed = AXES.filter((l) => g[l] !== undefined)
    let n, c
    if (fixed.length === 1 && g.normal === undefined) {
      n = AXES.map((l) => (l === fixed[0] ? 1 : 0)); c = num(g[fixed[0]], `${where}.${fixed[0]}`)
    } else if (!fixed.length && g.normal !== undefined) {
      n = point3(g.normal, `${where}.normal`)
      if (len3(n) === 0) throw new Error(`${where}.normal is the zero vector`)
      if ((g.d === undefined) === (g.through === undefined)) throw new Error(`${where}: a plane with a normal [a, b, c] needs d (ax + by + cz = d) or through (a point on it), one of them`)
      c = g.d !== undefined ? num(g.d, `${where}.d`) : dot3(n, point3(g.through, `${where}.through`))
    } else throw new Error(`${where}: write the plane as x, y or z = a constant, or as normal [a, b, c] with d or through`)
    const box = boxFor(g, where)
    const l = len3(n)
    const nn = mul3(n, 1 / l), cc = c / l
    const centre = box.map(([lo, hi]) => (lo + hi) / 2)
    const R = 4 * len3(box.map(([lo, hi]) => hi - lo)) + Math.abs(dot3(nn, centre) - cc)
    const seed = Math.abs(nn[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0]
    const e1 = mul3(cross3(nn, seed), 1 / len3(cross3(nn, seed))), e2 = cross3(nn, e1)
    const foot = add3(centre, mul3(nn, cc - dot3(nn, centre)))
    let pts = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([s, t]) => add3(foot, add3(mul3(e1, s * R), mul3(e2, t * R))))
    box.forEach(([lo, hi], k) => {
      const e = [0, 0, 0]; e[k] = 1
      pts = clipHalf(pts, e, hi)
      pts = clipHalf(pts, mul3(e, -1), -lo)
    })
    // tidy vertices a hair off the box, and drop repeats
    pts = pts.map((p) => p.map((v, k) => (Math.abs(v - box[k][0]) < 1e-9 ? box[k][0] : Math.abs(v - box[k][1]) < 1e-9 ? box[k][1] : v)))
      .filter((p, k, all) => len3(sub3(p, all[(k + all.length - 1) % all.length])) > 1e-9)
    if (pts.length < 3) throw new Error(`${where}: the plane does not cross the box it is cut off by`)
    const meshLines = []
    if (g.mesh !== undefined && g.mesh !== false) {
      const step = num(g.mesh, `${where}.mesh`)
      if (!(step > 0)) throw new Error(`${where}.mesh must be a positive step`)
      const drop = [0, 1, 2].reduce((m, k) => (Math.abs(nn[k]) > Math.abs(nn[m]) ? k : m), 0)
      for (const k of [0, 1, 2].filter((x) => x !== drop)) {
        const e = [0, 0, 0]; e[k] = 1
        const [lo, hi] = [Math.min(...pts.map((p) => p[k])), Math.max(...pts.map((p) => p[k]))]
        if ((hi - lo) / step > 200) throw new Error(`${where}.mesh: more than 200 lines`)
        for (let j = Math.ceil(lo / step + 1e-9); j * step < hi - 1e-9; j++) {
          const v = j * step, ends = []
          for (let m = 0; m < pts.length; m++) {
            const a = pts[m], b = pts[(m + 1) % pts.length]
            if ((a[k] - v) * (b[k] - v) < 0) ends.push(lerp3(a, b, (v - a[k]) / (b[k] - a[k])))
            else if (a[k] === v) ends.push(a)
          }
          if (ends.length >= 2) meshLines.push([ends[0], ends.at(-1)])
        }
      }
    }
    polygonObject(pts, g, where, { meshLines })
  })

  list(props.boxes, 'boxes').forEach((g, i) => {
    const where = `boxes[${i}]`
    only(g, ['from', 'to', 'at', 'u', 'v', 'w', 'dashed', 'omit', 'fill', 'opaque', 'faint', 'hidden', 'ticks'], where)
    let lo, hi, corner
    if (g.at !== undefined || g.u !== undefined || g.v !== undefined || g.w !== undefined) {
      // a parallelepiped: the corner `at` and its three edge vectors
      if (g.from !== undefined || g.to !== undefined || g.ticks !== undefined) throw new Error(`${where}: a parallelepiped is at with u, v, w — it takes no from, to, or ticks`)
      const at = point3(g.at ?? [0, 0, 0], `${where}.at`)
      const edges = ['u', 'v', 'w'].map((k) => point3(g[k], `${where}.${k}`))
      if (Math.abs(dot3(edges[0], cross3(edges[1], edges[2]))) < 1e-12) throw new Error(`${where}: u, v and w lie in one plane — the solid has no volume`)
      corner = (bits) => bits.reduce((p, b, k) => (b ? add3(p, edges[k]) : p), at)
      lo = at; hi = corner([1, 1, 1])
    } else {
      lo = point3(g.from, `${where}.from`); hi = point3(g.to, `${where}.to`)
      for (let k = 0; k < 3; k++) if (!(lo[k] < hi[k])) throw new Error(`${where}: from must be below to in ${AXES[k]} — got ${lo[k]} and ${hi[k]}`)
      corner = (bits) => bits.map((b, k) => (b ? hi[k] : lo[k]))
    }
    const ids = BOX_EDGES.map((e) => e.id)
    const edgeSet = (v, name) => {
      if (v === undefined || v === false) return new Set()
      if (v === true) return new Set(ids)
      if (v === 'hidden') {
        let far = null
        for (let m = 0; m < 8; m++) { const c = corner([m & 1, (m >> 1) & 1, (m >> 2) & 1]); if (!far || depth(c) < depth(far.c)) far = { c, bits: [m & 1, (m >> 1) & 1, (m >> 2) & 1] } }
        return new Set(BOX_EDGES.filter((e) => e.fixed.every(([k, b]) => far.bits[k] === b)).map((e) => e.id))
      }
      if (!Array.isArray(v) || !v.every((id) => ids.includes(id))) throw new Error(`${where}.${name} must be true, "hidden" (the three edges behind the box), or a list of edges — "*00" is the edge along x (or u) at y = from, z = from; the twelve are ${ids.join(' ')}`)
      return new Set(v)
    }
    const dashedSet = edgeSet(g.dashed, 'dashed'), omitSet = edgeSet(g.omit, 'omit')
    const lvl = level(g.fill, DEFAULT_FILL, `${where}.fill`) * (g.fill === undefined ? 0 : 1)
    const opaque = opacity(g.opaque, lvl > 0, where), glass = opaque === 'glass'
    if (lvl > 0 || opaque) {
      for (let k = 0; k < 3; k++) {
        for (const b of [0, 1]) {
          const [i1, i2] = [(k + 1) % 3, (k + 2) % 3]
          const face = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([s, t]) => { const bits = [0, 0, 0]; bits[k] = b; bits[i1] = s; bits[i2] = t; return corner(bits) })
          flatFace(face, lvl, opaque, where)
        }
      }
    }
    const hidden = readHidden(g, where, glass ? 'dashed' : lvl > 0 || opaque ? 'omit' : 'show')
    const ends = (e) => { const a = [0, 0, 0], b = [0, 0, 0]; b[e.axis] = 1; for (const [k, bit] of e.fixed) { a[k] = bit; b[k] = bit } return [corner(a), corner(b)] }
    for (const e of BOX_EDGES) {
      if (omitSet.has(e.id)) continue
      const [a, b] = ends(e)
      later(3, () => strokeSegment(a, b, { width: WIDTH.edge, style: g.faint ? 'faint' : 'solid', hidden, glass, dashed: dashedSet.has(e.id) ? [[0, 1]] : [], edge: true, extra: { strokeLinecap: 'round' } }))
    }
    const centre2 = project(lerp3(lo, hi, 0.5))
    list(g.ticks, `${where}.ticks`).forEach((t, j) => {
      const tw = `${where}.ticks[${j}]`
      only(t, ['edge', 'step', 'from', 'to', 'labels', 'along', 'length', 'offset', 'label', 'labelOffset'], tw)
      const e = BOX_EDGES.find((x) => x.id === t.edge)
      if (!e) throw new Error(`${tw}.edge must be one of ${ids.join(' ')}`)
      const step = num(t.step, `${tw}.step`)
      if (!(step > 0)) throw new Error(`${tw}.step must be positive`)
      const [a, b] = ends(e)
      const k = e.axis
      const from = t.from === undefined ? lo[k] : num(t.from, `${tw}.from`), to = t.to === undefined ? hi[k] : num(t.to, `${tw}.to`)
      if (from < lo[k] || to > hi[k] || (to - from) / step > 400) throw new Error(`${tw}: from/to must lie on the edge, ${lo[k]} to ${hi[k]}, with at most 400 ticks`)
      const a2 = project(a), b2 = project(b), mid = [(a2[0] + b2[0]) / 2, (a2[1] + b2[1]) / 2]
      let out
      if (t.along === undefined) {
        const L = dist2(a2, b2) || 1
        out = [-(b2[1] - a2[1]) / L, (b2[0] - a2[0]) / L]
      } else {
        const m = /^(-?)([xyz])$/.exec(String(t.along))
        if (!m || m[2] === AXES[k]) throw new Error(`${tw}.along must be one of the other two axes, "x" or "-x" — the direction the tick is drawn in`)
        const v = [0, 0, 0]; v[AXES.indexOf(m[2])] = m[1] ? -1 : 1
        const p = project(v), L = Math.hypot(p[0], p[1])
        if (L < 1e-9) throw new Error(`${tw}.along: that axis points at the viewer`)
        out = [p[0] / L, p[1] / L]
      }
      if (t.along === undefined && (mid[0] - centre2[0]) * out[0] + (mid[1] - centre2[1]) * out[1] < 0) out = [-out[0], -out[1]]
      const length = t.length === undefined ? 4 : t.length
      if (!(Number.isFinite(length) && length >= 0)) throw new Error(`${tw}.length must be a number of px`)
      const off = t.offset === undefined ? null : offset(t.offset, `${tw}.offset`)
      later(3, () => {
        for (let m = Math.ceil(from / step - 1e-9); m * step <= to + 1e-9 * step; m++) {
          const v = +(m * step).toFixed(10)
          const w = [...a]; w[k] = v
          const c = project(w)
          const end = [c[0] + out[0] * length, c[1] + out[1] * length]
          if (length > 0) { addLine(c, end, { strokeWidth: '1' }); boxTicks.push(c[0] > end[0] ? c : end) }
          if (t.labels === false) continue
          if (off) addText([c[0] + off[0], c[1] + off[1]], tickText(v), { anchor: 'middle', size: 'tick' })
          else texts.push({ at: end, text: mathMinus(tickText(v)), tickNormal: out, size: 'tick', gap: 3, clear: length > 0 ? { from: c, below: !((b2[1] - a2[1]) * (b2[0] - a2[0]) > 1e-9) } : null })
        }
      })
      if (t.label !== undefined) {
        if (typeof t.label !== 'string' || !t.label.trim()) throw new Error(`${tw}.label must be text`)
        // the edge's letter stands off the edge at right angles, clear of the digit row
        const L = dist2(a2, b2) || 1
        let across = [-(b2[1] - a2[1]) / L, (b2[0] - a2[0]) / L]
        if ((mid[0] - centre2[0]) * across[0] + (mid[1] - centre2[1]) * across[1] < 0) across = [-across[0], -across[1]]
        const reach = length + 34
        const lo2 = t.labelOffset === undefined ? [across[0] * reach, across[1] * reach + 4] : offset(t.labelOffset, `${tw}.labelOffset`)
        addText([mid[0] + lo2[0], mid[1] + lo2[1]], t.label, { anchor: 'middle', italic: true })
      }
    })
  })

  // ---- curved faces: quadrics and parametric surfaces ---------------------
  /**
   * The plane a whole grid of points lies in, or null. A flat surface — a
   * tangent plane given by its formula — is painted as a flat face, in the
   * order the BSP tree finds. As facets sorted by the depth of their centres,
   * it came out in streaks through the surface it touches: there the two are
   * so close that the centres of overlapping facets say nothing of which is
   * in front.
   */
  const flatGrid = (grid) => {
    const last = grid.length - 1
    const ring = [...grid.map((row) => row[0]), ...grid[last].slice(1), ...grid.slice(0, last).reverse().map((row) => row.at(-1)), ...grid[0].slice(1, -1).reverse()]
    const plane = planeOf(ring)
    if (!plane) return null
    return grid.every((row) => row.every((p) => Math.abs(dot3(plane.n, p) - plane.c) <= 1e-9 * (1 + len3(p)))) ? plane : null
  }
  const quadFacets = (grid, levelOf, { plane = null, face, glass, f, u: [u0, u1], v: [v0, v1] }) => {
    const at = (i, j) => [u0 + ((u1 - u0) * i) / (grid.length - 1), v0 + ((v1 - v0) * j) / (grid[0].length - 1)]
    for (let i = 0; i + 1 < grid.length; i++) {
      for (let j = 0; j + 1 < grid[i].length; j++) {
        const pts = [grid[i][j], grid[i + 1][j], grid[i + 1][j + 1], grid[i][j + 1]]
        const lvl = levelOf(i, j, pts)
        if (lvl > 0 && plane) (glass ? glassPlanar : planar).push({ pts, level: lvl, plane })
        else if (lvl > 0) (glass ? glassCurved : curved).push({ pts, level: lvl, face, f, uv: [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)] })
      }
    }
  }
  /** chains of the zero set of g on the (u, v) rectangle: marching squares, each crossing bisected on its grid edge */
  function zeroContours(g, [u0, u1], [v0, v1], nu, nv) {
    const U = (i) => u0 + ((u1 - u0) * i) / nu, Vv = (j) => v0 + ((v1 - v0) * j) / nv
    const val = Array.from({ length: nu + 1 }, (_, i) => Array.from({ length: nv + 1 }, (_, j) => g(U(i), Vv(j))))
    const pos = (x) => x >= 0
    const crossing = new Map()
    const cross = (i, j, horizontal) => {
      const key = `${i},${j},${horizontal ? 'h' : 'v'}`
      if (crossing.has(key)) return key
      const a = val[i][j], b = horizontal ? val[i + 1][j] : val[i][j + 1]
      if (pos(a) === pos(b)) return null
      let lo = 0, hi = 1
      const at = (t) => (horizontal ? g(U(i) + (U(i + 1) - U(i)) * t, Vv(j)) : g(U(i), Vv(j) + (Vv(j + 1) - Vv(j)) * t))
      for (let k = 0; k < 44; k++) { const m = (lo + hi) / 2; if (pos(at(m)) === pos(a)) lo = m; else hi = m }
      const t = (lo + hi) / 2
      crossing.set(key, horizontal ? [U(i) + (U(i + 1) - U(i)) * t, Vv(j)] : [U(i), Vv(j) + (Vv(j + 1) - Vv(j)) * t])
      return key
    }
    const links = new Map()
    const link = (a, b) => { for (const [p, q] of [[a, b], [b, a]]) { if (!links.has(p)) links.set(p, []); links.get(p).push(q) } }
    for (let i = 0; i < nu; i++) {
      for (let j = 0; j < nv; j++) {
        const keys = [cross(i, j, true), cross(i + 1, j, false), cross(i, j + 1, true), cross(i, j, false)].filter(Boolean)
        if (keys.length === 2) link(keys[0], keys[1])
        else if (keys.length === 4) {
          const centre = g((U(i) + U(i + 1)) / 2, (Vv(j) + Vv(j + 1)) / 2)
          const [b, r, t, l] = [cross(i, j, true), cross(i + 1, j, false), cross(i, j + 1, true), cross(i, j, false)]
          if (pos(centre) === pos(val[i][j])) { link(b, r); link(t, l) } else { link(b, l); link(t, r) }
        }
      }
    }
    const chains = []
    const used = new Set()
    const walk = (start) => {
      const chain = [start]
      used.add(start)
      let cur = start
      for (;;) {
        const next = (links.get(cur) || []).find((k) => !used.has(k))
        if (!next) break
        used.add(next); chain.push(next); cur = next
      }
      return chain
    }
    const keys = [...links.keys()].sort()
    for (const k of keys) if (!used.has(k) && links.get(k).length === 1) chains.push(walk(k))
    for (const k of keys) if (!used.has(k)) { const c = walk(k); c.push(c[0]); chains.push(c) }
    return chains.map((chain) => chain.map((k) => crossing.get(k)))
  }
  /**
   * Stroke a chain of (u, v) points of the zero set of g on the surface f.
   * Between two chain points the point is put back ON the zero set (a secant
   * search across the chord), so a point of an outline is on the outline to
   * rounding error and is never taken for a point just behind the fold.
   *
   * `cut` (a `surfaces` entry, whose g is a cosine): the chain is cut where it
   * leaves the zero set. A formula with no value at one point — 2xy/(3x² + y²)
   * at the origin — has folds that run into that point at different heights,
   * and the cell around it links one to another: a heavy stroke down the
   * z-axis that is no part of the outline (Calculus Volume 3, 4.2).
   */
  const strokeChain = (f, g, chain, [du, dv], options, cut = false) => {
    if (chain.length < 2) return
    const paramsAt = (t) => {
      const i = Math.min(chain.length - 2, Math.floor(t)), s = t - i
      const a = chain[i], b = chain[i + 1]
      let u = a[0] + (b[0] - a[0]) * s, v = a[1] + (b[1] - a[1]) * s
      if (s > 1e-12 && s < 1 - 1e-12) {
        // across the chord, in the parameters scaled to their ranges
        const nu = -(b[1] - a[1]) / dv, nv = (b[0] - a[0]) / du
        const L = Math.hypot(nu, nv)
        if (L > 0) {
          const step = (lam) => [u + (lam * nu * du) / L, v + (lam * nv * dv) / L]
          const reach = 2 * L
          let l0 = 0, g0 = g(u, v), l1 = reach * 1e-3, g1 = g(...step(l1))
          for (let k = 0; k < 12 && Math.abs(g1) > 1e-14 && g1 !== g0; k++) {
            const l2 = l1 - (g1 * (l1 - l0)) / (g1 - g0)
            if (!Number.isFinite(l2) || Math.abs(l2) > reach) break
            l0 = l1; g0 = g1; l1 = l2; g1 = g(...step(l1))
          }
          if (Math.abs(g1) <= Math.abs(g(u, v)) && Math.abs(l1) <= reach) [u, v] = step(l1)
        }
      }
      return [u, v]
    }
    const pointAt = (t) => f(...paramsAt(t))
    const span = chain.map((c) => project(f(c[0], c[1])))
    if (Math.max(...span.map((p) => dist2(p, span[0]))) < 0.05) return // a contour collapsed onto a pole
    const ts = []
    for (let i = 0; i + 1 < chain.length; i++) {
      const parts = Math.max(1, Math.ceil(dist2(span[i], span[i + 1]) / 3))
      for (let k = 0; k < parts; k++) ts.push(i + k / parts)
    }
    ts.push(chain.length - 1)
    if (!cut) return stroke(pointAt, ts, options)
    const at = (t) => project(pointAt(t))
    /** do the points at a and b stay apart however closely the chain between them is looked at? */
    const jumps = (a, b) => {
      let p = at(a), q = at(b)
      for (let k = 0; k < 30 && dist2(p, q) > 2; k++) {
        const m = (a + b) / 2, c = at(m)
        if (dist2(p, c) > dist2(c, q)) { b = m; q = c } else { a = m; p = c }
      }
      return dist2(p, q) > 2
    }
    let run = []
    const finish = () => { if (run.length > 1) stroke(pointAt, run, options); run = [] }
    for (const t of ts) {
      if (Math.abs(g(...paramsAt(t))) > 0.05) { finish(); continue } // not on a fold at all
      if (run.length && jumps(run.at(-1), t)) finish()
      run.push(t)
    }
    finish()
  }
  const readMesh = (v, where) => {
    if (v === undefined || v === false) return null
    if (!Array.isArray(v) || v.length !== 2 || !v.every((n) => Number.isInteger(n) && n >= 0 && n <= MAX_MESH)) throw new Error(`${where} must be false or [n, m] — how many mesh curves of each family, 0 to ${MAX_MESH}`)
    return v
  }

  list(props.quadrics, 'quadrics').forEach((q, qi) => {
    const where = `quadrics[${qi}]`
    const model = quadricModel(q, where)
    const { idx, centre, toWorld, coef: [qx, qy, qz, lz, kk], clip, rect, turn } = model
    const fill = level(q.fill, DEFAULT_FILL, `${where}.fill`)
    const inside = q.inside === undefined ? (q.opaque === 'glass' ? fill : fill > 0 ? Math.min(0.6, fill + 0.1) : 0) : level(q.inside, fill, `${where}.inside`)
    const opaque = opacity(q.opaque, fill > 0, where), glass = opaque === 'glass'
    const face = ++faces
    const mesh = readMesh(q.mesh, `${where}.mesh`)
    if (q.outline !== undefined && q.outline !== true && q.outline !== false) throw new Error(`${where}.outline must be true or false`)
    const hidden = readHidden(q, where, glass ? 'dashed' : 'omit')
    const dl = idx.map((i) => D[i])
    const grad = (L) => [2 * qx * L[0], 2 * qy * L[1], 2 * qz * L[2] + lz]
    const facing = (L) => { const g = grad(L); return (g[0] * dl[0] + g[1] * dl[1] + g[2] * dl[2]) * (model.flip ? -1 : 1) }
    if (opaque) {
      const a = qx * dl[0] * dl[0] + qy * dl[1] * dl[1] + qz * dl[2] * dl[2]
      const scale = Math.max(model.A, model.B, Math.abs(model.C), 1)
      ;(glass ? panes : occluders).push({
        curved: face,
        hit(p) {
          const o = [p[idx[0]] - centre[0], p[idx[1]] - centre[1], p[idx[2]] - centre[2]]
          const b = 2 * (qx * o[0] * dl[0] + qy * o[1] * dl[1] + qz * o[2] * dl[2]) + lz * dl[2]
          const c = qx * o[0] * o[0] + qy * o[1] * o[1] + qz * o[2] * o[2] + lz * o[2] - kk
          const roots = []
          if (Math.abs(a) < 1e-14) { if (Math.abs(b) > 1e-14) roots.push(-c / b) } else {
            const disc = b * b - 4 * a * c
            if (disc > 0) { const r = Math.sqrt(disc); const t = -0.5 * (b + (b >= 0 ? r : -r)); roots.push(t / a); if (t !== 0) roots.push(c / t) }
          }
          for (const s of roots) {
            if (!(s > 1e-6 * scale)) continue
            const Z = o[2] + s * dl[2]
            if (Z < clip[0] - 1e-12 || Z > clip[1] + 1e-12) continue
            if (rect) {
              const X = o[0] + s * dl[0], Y = o[1] + s * dl[1]
              if (X < rect[0][0] || X > rect[0][1] || Y < rect[1][0] || Y > rect[1][1]) continue
            }
            if (turn && !withinTurn(Math.atan2((o[1] + s * dl[1]) / model.B, (o[0] + s * dl[0]) / model.A), turn)) continue
            return true
          }
          return false
        },
      })
    }
    const outline = { width: WIDTH.edge, hidden, glass, edge: true, extra: { strokeLinecap: 'round' } }
    const eAxis = (k) => { const v = [0, 0, 0]; v[idx[k]] = 1; return v }
    const ringStroke = (r, options) => strokeEllipse(toWorld([0, 0, r.Z]), mul3(eAxis(0), r.RX), mul3(eAxis(1), r.RY), ...(turn ?? [0, TAU]), options)
    for (const patch of model.patches) {
      const f = (u, v) => toWorld(patch.f(u, v))
      const uR = patch.u ?? [0, TAU], vR = patch.v
      const nu = patch.nu ?? 72, nv = patch.nv
      if (fill > 0 || inside > 0) {
        const grid = Array.from({ length: nu + 1 }, (_, i) => Array.from({ length: nv + 1 }, (_, j) => f(uR[0] + ((uR[1] - uR[0]) * (patch.open || turn ? i : i % nu)) / nu, vR[0] + ((vR[1] - vR[0]) * j) / nv)))
        quadFacets(grid, (i, j) => {
          const L = patch.f(uR[0] + ((uR[1] - uR[0]) * (i + 0.5)) / nu, vR[0] + ((vR[1] - vR[0]) * (j + 0.5)) / nv)
          if (patch.open || facing(L) >= 0) return fill
          return model.exactOutline ? 0 : inside // the far side of a whole ellipsoid is never seen
        }, { face, glass, f, u: uR, v: vR })
      }
      if (mesh) {
        const [mu, mv] = mesh
        for (let k = patch.open || turn ? 1 : 0; k < mu; k++) {
          const u = uR[0] + ((uR[1] - uR[0]) * k) / mu
          later(0, () => stroke((v) => f(u, v), sampleCurve((v) => f(u, v), vR[0], vR[1], where), { style: 'mesh', hidden: 'omit', glass }))
        }
        for (let k = 1; k < mv; k++) {
          const v = patch.parallels ? patch.parallels(k, mv) : vR[0] + ((vR[1] - vR[0]) * k) / mv
          if (patch.ringAt) later(0, () => ringStroke(patch.ringAt(v), { style: 'mesh', hidden: 'omit', glass }))
          else later(0, () => stroke((u) => f(u, v), sampleCurve((u) => f(u, v), uR[0], uR[1], where), { style: 'mesh', hidden: 'omit', glass }))
        }
      }
      if (q.outline === false) continue
      // rims and edges
      if (patch.open) {
        for (const [fixedU, value] of [[true, uR[0]], [true, uR[1]], [false, vR[0]], [false, vR[1]]]) {
          const g = fixedU ? (t) => f(value, t) : (t) => f(t, value)
          const r = fixedU ? vR : uR
          later(1, () => stroke(g, sampleCurve(g, r[0], r[1], where), outline))
        }
      } else for (const v of patch.rims) later(1, () => ringStroke(patch.ringAt(v), outline))
      // the two profiles a turn is cut off by: an ellipse's arc on an ellipsoid, a segment on a cylinder or a cone
      if (turn) for (const u of turn) {
        if (model.kind === 'sphere' || model.kind === 'ellipsoid') later(1, () => strokeEllipse(toWorld([0, 0, 0]), mul3(eAxis(2), model.C), add3(mul3(eAxis(0), model.A * Math.cos(u)), mul3(eAxis(1), model.B * Math.sin(u))), vR[0], vR[1], outline))
        else if (nv === 1) later(1, () => strokeSegment(f(u, vR[0]), f(u, vR[1]), outline))
        else later(1, () => stroke((v) => f(u, v), sampleCurve((v) => f(u, v), vR[0], vR[1], where), outline))
      }
      // the outline: where the surface turns away from the viewer
      if (model.exactOutline) continue
      later(1, () => {
        const turn = (u, v) => facing(patch.f(u, v))
        const cells = [patch.open ? 96 : 180, nv === 1 ? 2 : 96]
        for (const chain of zeroContours(turn, uR, vR, ...cells)) strokeChain(f, turn, chain, [(uR[1] - uR[0]) / cells[0], (vR[1] - vR[0]) / cells[1]], outline)
      })
    }
    if (model.exactOutline && q.outline !== false) {
      // the outline of an ellipsoid is one ellipse: the section by the plane conjugate to the line of sight
      const M = [qx, qy, qz]
      const w = [M[0] * dl[0], M[1] * dl[1], M[2] * dl[2]] // the plane's normal, local
      const seed = Math.abs(w[0]) <= Math.abs(w[1]) && Math.abs(w[0]) <= Math.abs(w[2]) ? [1, 0, 0] : Math.abs(w[1]) <= Math.abs(w[2]) ? [0, 1, 0] : [0, 0, 1]
      const inner = (p, r) => M[0] * p[0] * r[0] + M[1] * p[1] * r[1] + M[2] * p[2] * r[2]
      let U = cross3(w, seed)
      U = mul3(U, 1 / Math.sqrt(inner(U, U)))
      let V = cross3(w, U)
      V = sub3(V, mul3(U, inner(V, U)))
      V = mul3(V, 1 / Math.sqrt(inner(V, V)))
      const lift = (L) => { const p = [0, 0, 0]; p[idx[0]] = L[0]; p[idx[1]] = L[1]; p[idx[2]] = L[2]; return p }
      later(1, () => strokeEllipse(toWorld([0, 0, 0]), lift(U), lift(V), 0, TAU, outline))
    }
  })

  list(props.surfaces, 'surfaces').forEach((g, gi) => {
    const where = `surfaces[${gi}]`
    only(g, ['x', 'y', 'z', 'u', 'v', 'vars', 'samples', 'mesh', 'fill', 'inside', 'opaque', 'outline', 'hidden'], where)
    const vars = g.vars ?? ['u', 'v']
    let fx, fy, fz
    try {
      fx = compileFieldExpression(g.x, vars); fy = compileFieldExpression(g.y, vars); fz = compileFieldExpression(g.z, vars)
    } catch (e) { throw new Error(`${where}: ${e.message}`) }
    if (g.u === undefined || g.v === undefined) throw new Error(`${where} needs u and v, each [from, to] — the ranges of the two parameters`)
    const uR = pair(g.u, `${where}.u`), vR = pair(g.v, `${where}.v`)
    const samples = g.samples ?? [48, 48]
    if (!Array.isArray(samples) || samples.length !== 2 || !samples.every((n) => Number.isInteger(n) && n >= 2 && n <= MAX_SURFACE_SAMPLES)) throw new Error(`${where}.samples must be [n, m], 2 to ${MAX_SURFACE_SAMPLES} each`)
    const [nu, nv] = samples
    const f = (u, v) => {
      const p = [fx(u, v), fy(u, v), fz(u, v)]
      if (!p.every(Number.isFinite)) throw new Error(`${where}: the surface is undefined at ${vars[0]} = ${+u.toFixed(6)}, ${vars[1]} = ${+v.toFixed(6)} — if that is one point with no value, choose samples and mesh so that no grid line passes through it (odd numbers, for the middle of a range); otherwise correct the ranges`)
      return p
    }
    const fill = level(g.fill, DEFAULT_FILL, `${where}.fill`)
    const inside = g.inside === undefined ? fill : level(g.inside, fill, `${where}.inside`)
    const opaque = opacity(g.opaque, fill > 0, where), glass = opaque === 'glass'
    const face = ++faces
    const mesh = readMesh(g.mesh, `${where}.mesh`)
    const hidden = readHidden(g, where, glass ? 'dashed' : 'omit')
    const hu = (uR[1] - uR[0]) * 1e-5, hv = (vR[1] - vR[0]) * 1e-5
    const normal = (u, v) => {
      const ua = Math.max(uR[0], u - hu), ub = Math.min(uR[1], u + hu), va = Math.max(vR[0], v - hv), vb = Math.min(vR[1], v + hv)
      return cross3(sub3(f(ub, v), f(ua, v)), sub3(f(u, vb), f(u, va)))
    }
    const facing = (u, v) => { const n = normal(u, v); const l = len3(n); return l < 1e-14 ? 0 : dot3(n, D) / l }
    const grid = Array.from({ length: nu + 1 }, (_, i) => Array.from({ length: nv + 1 }, (_, j) => f(uR[0] + ((uR[1] - uR[0]) * i) / nu, vR[0] + ((vR[1] - vR[0]) * j) / nv)))
    const plane = flatGrid(grid)
    if (fill > 0 || inside > 0) {
      quadFacets(grid, (i, j) => (inside === fill || facing(uR[0] + ((uR[1] - uR[0]) * (i + 0.5)) / nu, vR[0] + ((vR[1] - vR[0]) * (j + 0.5)) / nv) >= 0 ? fill : inside), { plane, face, glass, f, u: uR, v: vR })
    }
    if (opaque) {
      // the tessellation, binned on screen
      const tris = []
      for (let i = 0; i < nu; i++) {
        for (let j = 0; j < nv; j++) {
          for (const c of [[[i, j], [i + 1, j], [i + 1, j + 1]], [[i, j], [i + 1, j + 1], [i, j + 1]]]) {
            const t = c.map(([a, b]) => grid[a][b])
            const s = t.map(project), w = t.map(depth)
            const det = (s[1][0] - s[0][0]) * (s[2][1] - s[0][1]) - (s[2][0] - s[0][0]) * (s[1][1] - s[0][1])
            if (Math.abs(det) > 1e-9) tris.push({ s, w, det, c })
          }
        }
      }
      // a loop: 160 × 160 cells are 153,600 corners, too many to spread into one call
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity
      let w0 = Infinity, w1 = -Infinity
      for (const { s, w } of tris) {
        for (const [x, y] of s) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y) }
        for (const d of w) { w0 = Math.min(w0, d); w1 = Math.max(w1, d) }
      }
      const NB = 48, cw = (x1 - x0) / NB || 1, ch = (y1 - y0) / NB || 1
      const bins = new Map()
      for (const t of tris) {
        const ix0 = Math.floor((Math.min(...t.s.map((p) => p[0])) - x0) / cw), ix1 = Math.floor((Math.max(...t.s.map((p) => p[0])) - x0) / cw)
        const iy0 = Math.floor((Math.min(...t.s.map((p) => p[1])) - y0) / ch), iy1 = Math.floor((Math.max(...t.s.map((p) => p[1])) - y0) / ch)
        for (let a = ix0; a <= ix1; a++) for (let b = iy0; b <= iy1; b++) { const key = a * 1000 + b; if (!bins.has(key)) bins.set(key, []); bins.get(key).push(t) }
      }
      /**
       * A facet in front of a point is not yet the SURFACE in front of it. A
       * stroke of the surface (its mesh, edges, outline) or on it lies on the
       * formulas, the facet on chords a fraction of a pixel away — and where
       * the surface is steep to the line of sight that fraction is a long way
       * in depth (100 times EPS_MESH and more on z = 12 sin(πx) e^(−t/20)), so
       * the stroke's own facets hid it in crumbs, and no tolerance could tell
       * them from a real fold. So the hit is carried to the surface: Newton's
       * method, from the facet's own (u, v), for the point the line of sight
       * through (x, y) meets. That point is either in front — hidden — or the
       * stroke's own. Where the search does not settle (a pole, a facet that
       * overhangs the true edge) the nearest point it found decides, and the
       * facet itself if that is a pixel away.
       */
      const du = (uR[1] - uR[0]) / nu, dv = (vR[1] - vR[0]) / nv
      const clampTo = (v, [lo, hi]) => Math.max(lo, Math.min(hi, v))
      const near = 1e-4 * (w1 - w0) // the depth at which two points of the surface are one
      const inFront = (u, v, x, y, w) => {
        let best = null
        for (let k = 0; k < 40; k++) {
          const P = f(u, v), q = project(P)
          const ex = x - q[0], ey = y - q[1], err = Math.hypot(ex, ey)
          if (!best || err < best.err) best = { err, w: depth(P) }
          if (err < 1e-7) break
          // one-sided differences, turned inward at an edge: f may stop there
          const su = u + hu > uR[1] ? -hu : hu, sv = v + hv > vR[1] ? -hv : hv
          const a = project(f(u + su, v)), b = project(f(u, v + sv))
          const xu = (a[0] - q[0]) / su, yu = (a[1] - q[1]) / su, xv = (b[0] - q[0]) / sv, yv = (b[1] - q[1]) / sv
          const det = xu * yv - xv * yu
          if (det === 0) break
          const mu = (ex * yv - xv * ey) / det, mv = (xu * ey - ex * yu) / det
          const over = Math.max(1, Math.abs(mu) / du, Math.abs(mv) / dv) // no more than one cell at a time
          const u2 = clampTo(u + mu / over, uR), v2 = clampTo(v + mv / over, vR)
          if (u2 === u && v2 === v) break
          u = u2; v = v2
        }
        if (best.err > 1) return true
        return best.w > w + (best.err < 1e-4 ? near : Math.max(near, EPS_MESH))
      }
      ;(glass ? panes : occluders).push({
        curved: plane ? undefined : face,
        hit(p) {
          const [x, y] = project(p)
          const cell = bins.get(Math.floor((x - x0) / cw) * 1000 + Math.floor((y - y0) / ch))
          if (!cell) return false
          const w = depth(p)
          for (const { s, w: tw, det, c } of cell) {
            const l1 = ((s[1][0] - x) * (s[2][1] - y) - (s[2][0] - x) * (s[1][1] - y)) / det
            const l2 = ((s[2][0] - x) * (s[0][1] - y) - (s[0][0] - x) * (s[2][1] - y)) / det
            const l3 = 1 - l1 - l2
            if (l1 < 0 || l2 < 0 || l3 < 0) continue
            if (!(l1 * tw[0] + l2 * tw[1] + l3 * tw[2] > w + EPS_MESH)) continue
            const at = (m) => l1 * c[0][m] + l2 * c[1][m] + l3 * c[2][m]
            if (inFront(uR[0] + at(0) * du, vR[0] + at(1) * dv, x, y, w)) return true
          }
          return false
        },
      })
    }
    if (mesh) {
      const [mu, mv] = mesh
      for (let k = 1; k < mu; k++) { const u = uR[0] + ((uR[1] - uR[0]) * k) / mu; later(0, () => stroke((v) => f(u, v), sampleCurve((v) => f(u, v), vR[0], vR[1], where), { style: 'mesh', hidden: 'omit', glass })) }
      for (let k = 1; k < mv; k++) { const v = vR[0] + ((vR[1] - vR[0]) * k) / mv; later(0, () => stroke((u) => f(u, v), sampleCurve((u) => f(u, v), uR[0], uR[1], where), { style: 'mesh', hidden: 'omit', glass })) }
    }
    if (g.outline === false) return
    if (g.outline !== undefined && g.outline !== true) throw new Error(`${where}.outline must be true or false`)
    const outline = { width: WIDTH.edge, hidden, glass, edge: true, extra: { strokeLinecap: 'round' } }
    // the four edges, less a seam (two edges that coincide) and an edge shrunk to a point
    const edge = (fixedU, value) => (t) => (fixedU ? f(value, t) : f(t, value))
    const probe = (g2, r) => Array.from({ length: 9 }, (_, k) => g2(r[0] + ((r[1] - r[0]) * k) / 8))
    const same = (a, b) => a.every((p, k) => len3(sub3(p, b[k])) < 1e-9 * (1 + len3(p)))
    for (const [fixedU, r, values] of [[true, vR, uR], [false, uR, vR]]) {
      const [ea, eb] = values.map((value) => edge(fixedU, value))
      const pa = probe(ea, r), pb = probe(eb, r)
      // the edges coincide: a seam, no edge — also where one runs against the other, the half twist of a Möbius strip
      if (same(pa, pb) || same(pa, [...pb].reverse())) continue
      for (const [g2, pr] of [[ea, pa], [eb, pb]]) {
        if (same(pr, pr.map(() => pr[0]))) continue
        later(1, () => stroke(g2, sampleCurve(g2, r[0], r[1], where), outline))
      }
    }
    later(1, () => {
      const cells = [Math.min(2 * nu, 160), Math.min(2 * nv, 160)]
      for (const chain of zeroContours(facing, uR, vR, ...cells)) strokeChain(f, facing, chain, [(uR[1] - uR[0]) / cells[0], (vR[1] - vR[0]) / cells[1]], outline, true)
    })
  })

  // ---- circles and angles -------------------------------------------------
  const unit3 = (v, where) => { const l = len3(v); if (l === 0) throw new Error(`${where} is the zero vector`); return mul3(v, 1 / l) }
  list(props.circles, 'circles').forEach((g, i) => {
    const where = `circles[${i}]`
    only(g, ['at', 'r', 'plane', 'normal', 'u', 'v', 'from', 'to', 'inner', 'mesh', 'dashed', 'faint', 'hidden', 'fill', 'opaque', 'arrows', 'orientation'], where)
    const C = point3(g.at ?? [0, 0, 0], `${where}.at`)
    let U, V
    if (g.u !== undefined || g.v !== undefined) {
      if (g.u === undefined || g.v === undefined || g.r !== undefined || g.plane !== undefined || g.normal !== undefined) throw new Error(`${where}: give u and v (the ellipse at + u cos t + v sin t), or r with plane or normal`)
      U = point3(g.u, `${where}.u`); V = point3(g.v, `${where}.v`)
      if (len3(cross3(U, V)) === 0) throw new Error(`${where}: u and v are parallel`)
    } else {
      const r = num(g.r, `${where}.r`)
      if (!(r > 0)) throw new Error(`${where}.r must be positive`)
      if ((g.plane === undefined) === (g.normal === undefined)) throw new Error(`${where}: a circle needs plane ("xy", "yz" or "xz") or normal [a, b, c], one of them`)
      if (g.plane !== undefined) {
        const pl = oneOf(g.plane, ['xy', 'yz', 'xz'], `${where}.plane`)
        const e = (l) => AXES.map((a) => (a === l ? r : 0))
        U = e(pl[0]); V = e(pl[1])
      } else {
        const n = unit3(point3(g.normal, `${where}.normal`), `${where}.normal`)
        const seed = Math.abs(n[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]
        const e1 = unit3(cross3(seed, n), where)
        U = mul3(e1, r); V = mul3(cross3(n, e1), r)
      }
    }
    const th0 = (g.from === undefined ? 0 : num(g.from, `${where}.from`)) * DEG, th1 = (g.to === undefined ? 360 : num(g.to, `${where}.to`)) * DEG
    if (!(th0 < th1) || th1 - th0 > TAU + 1e-9) throw new Error(`${where}: from and to are degrees with from < to, at most one turn apart`)
    const lvl = g.fill === undefined ? 0 : level(g.fill, DEFAULT_FILL, `${where}.fill`)
    const opaque = opacity(g.opaque, lvl > 0, where), glass = opaque === 'glass'
    const whole = th1 - th0 > TAU - 1e-9
    // a region: a whole disc, a sector (the arc closed to the centre), or, with `inner`, what lies between two radii
    let inner = 0
    if (g.inner !== undefined) {
      if (g.r === undefined) throw new Error(`${where}: inner goes with r — the radius the region starts from`)
      inner = num(g.inner, `${where}.inner`) / num(g.r, `${where}.r`)
      if (!(inner > 0 && inner < 1)) throw new Error(`${where}.inner must be between 0 and r`)
    }
    const mesh = readMesh(g.mesh, `${where}.mesh`)
    const region = (!whole && (lvl > 0 || opaque !== false)) || inner > 0
    if (mesh && !region && !(lvl > 0)) throw new Error(`${where}: a mesh rules a region — give the circle a fill, or an inner radius`)
    if (region && (g.arrows || g.dashed || g.orientation)) throw new Error(`${where}: a filled sector or ring takes no arrows and no dashed spans, and no orientation — draw the arc as a circle of its own`)
    if (lvl > 0 || opaque) {
      const on = (t, k = 1) => add3(C, add3(mul3(U, k * Math.cos(t)), mul3(V, k * Math.sin(t))))
      const n = whole ? 96 : Math.max(2, Math.ceil(((th1 - th0) * 96) / TAU))
      const arc = Array.from({ length: whole && !inner ? n : n + 1 }, (_, k) => on(whole && !inner ? (k * TAU) / 96 : th0 + ((th1 - th0) * k) / n))
      const plane = planeOf([on(0), on(TAU / 4), on(TAU / 2), on((3 * TAU) / 4)])
      const paint = (pts) => (glass ? glassPlanar : planar).push({ pts, level: lvl, plane })
      if (lvl > 0) {
        if (whole && !inner) paint(arc)
        else if (inner) for (let k = 0; k < n; k++) paint([arc[k], arc[k + 1], lerp3(C, arc[k + 1], inner), lerp3(C, arc[k], inner)])
        else { // a sector past half a turn is not convex: two that are
          const half = th1 - th0 > Math.PI ? Math.ceil(n / 2) : n
          paint([C, ...arc.slice(0, half + 1)])
          if (half < n) paint([C, ...arc.slice(half)])
        }
      }
      const nd = dot3(plane.n, D)
      if (opaque && Math.abs(nd) > 1e-12) {
        const uu = dot3(U, U), vv = dot3(V, V), uv = dot3(U, V), det = uu * vv - uv * uv
        ;(glass ? panes : occluders).push({
          hit(p) {
            const s = (plane.c - dot3(plane.n, p)) / nd
            if (!(s > EPS)) return false
            const q = sub3(add3(p, mul3(D, s)), C)
            const a = (dot3(q, U) * vv - dot3(q, V) * uv) / det, b = (dot3(q, V) * uu - dot3(q, U) * uv) / det
            const rho = a * a + b * b
            return rho < 1 && !(rho < inner * inner) && (whole || withinTurn(Math.atan2(b, a), [th0, th1]))
          },
        })
      }
    }
    if (mesh) { // n parts around and m across: the radii and the arcs between them
      const at = (t, k) => add3(C, add3(mul3(U, k * Math.cos(t)), mul3(V, k * Math.sin(t))))
      const ruled = { style: 'mesh', hidden: 'omit', glass }
      for (let k = whole ? 0 : 1; k < mesh[0]; k++) { const t = th0 + ((th1 - th0) * k) / mesh[0]; later(0, () => strokeSegment(at(t, inner), at(t, 1), ruled)) }
      for (let k = 1; k < mesh[1]; k++) { const w = inner + ((1 - inner) * k) / mesh[1]; later(0, () => strokeEllipse(C, mul3(U, w), mul3(V, w), th0, th1, ruled)) }
    }
    if (region) {
      const edge = { width: WIDTH.edge, style: g.faint ? 'faint' : 'solid', hidden: readHidden(g, where), glass, edge: true, extra: { strokeLinecap: 'round' } }
      later(1, () => strokeEllipse(C, U, V, th0, th1, edge))
      if (inner) later(1, () => strokeEllipse(C, mul3(U, inner), mul3(V, inner), th0, th1, edge))
      if (!whole) {
        const end = (t) => add3(C, add3(mul3(U, Math.cos(t)), mul3(V, Math.sin(t))))
        const radius = (t) => later(1, () => strokeSegment(lerp3(C, end(t), inner), end(t), edge))
        if (inner || Math.abs(th1 - th0 - Math.PI) > 1e-9) { radius(th0); radius(th1) } else later(1, () => strokeSegment(end(th0), end(th1), edge)) // half a disc: one diameter
      }
      return
    }
    const options = { width: WIDTH.curve, style: g.faint ? 'faint' : 'solid', dashed: readDashed(g.dashed, `${where}.dashed`, th0, th1, (deg) => deg * DEG), hidden: readHidden(g, where), glass, arrows: readArrows(g.arrows, `${where}.arrows`) }
    later(4, () => strokeEllipse(C, U, V, th0, th1, options))
    if (g.faint && g.orientation) throw new Error(`${where}: a faint circle takes no orientation heads`)
    orientationHeads(g.orientation, {
      where, unit: `the arc, ${+(th0 / DEG).toFixed(6)} to ${+(th1 / DEG).toFixed(6)} degrees`, hidden: options.hidden, scale: (deg) => deg * DEG,
      pointAt: (t) => add3(C, add3(mul3(U, Math.cos(t)), mul3(V, Math.sin(t)))),
      lo: th0 - (whole ? 1 : 0), hi: th1 + (whole ? 1 : 0), standard: [(th0 + th1) / (2 * DEG)], // a whole turn has no ends
    })
  })

  list(props.angles, 'angles').forEach((g, i) => {
    const where = `angles[${i}]`
    only(g, ['at', 'from', 'to', 'r', 'label', 'labelOffset', 'labelAnchor', 'italic', 'bold', 'arrows', 'dashed', 'rightAngle', 'hidden'], where)
    const C = point3(g.at ?? [0, 0, 0], `${where}.at`)
    const e1 = unit3(point3(g.from, `${where}.from`), `${where}.from`), to = unit3(point3(g.to, `${where}.to`), `${where}.to`)
    const r = num(g.r, `${where}.r`)
    if (!(r > 0)) throw new Error(`${where}.r must be positive (in the figure's units)`)
    const perp = sub3(to, mul3(e1, dot3(to, e1)))
    if (len3(perp) < 1e-9) throw new Error(`${where}: from and to point along one line — there is no angle to mark`)
    const e2 = unit3(perp, where)
    const theta = Math.atan2(dot3(to, e2), dot3(to, e1))
    const hidden = readHidden(g, where, 'show')
    let mid
    if (g.rightAngle) {
      const a = add3(C, mul3(e1, r)), b = add3(C, mul3(to, r)), corner = add3(a, mul3(to, r))
      later(4, () => { strokeSegment(a, corner, { width: 1, hidden }); strokeSegment(corner, b, { width: 1, hidden }) })
      mid = corner
    } else {
      const options = { width: 1.2, dashed: g.dashed ? [[0, theta]] : [], hidden, arrows: readArrows(g.arrows, `${where}.arrows`) }
      later(4, () => strokeEllipse(C, mul3(e1, r), mul3(e2, r), 0, theta, options))
      mid = add3(C, add3(mul3(e1, r * Math.cos(theta / 2)), mul3(e2, r * Math.sin(theta / 2))))
    }
    if (g.label !== undefined) {
      const c2 = project(C), m2 = project(mid)
      const out = [m2[0] - c2[0], m2[1] - c2[1]], L = Math.hypot(out[0], out[1]) || 1
      label(m2, g.label, [(out[0] / L) * 10, (out[1] / L) * 10 + 4], { italic: true, ...g }, where, 'middle')
    }
  })

  // ---- lines, segments, vectors, polylines, curves, guides ----------------
  const segmentLabel = (A, B, g, where, at = 0.5) => {
    if (g.label === undefined) return
    const a = project(A), b = project(B)
    const t = g.labelAt === undefined ? at : num(g.labelAt, `${where}.labelAt`)
    const m = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
    const L = dist2(a, b) || 1
    let n = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L]
    if (n[1] > 0 || (n[1] === 0 && n[0] < 0)) n = [-n[0], -n[1]] // the upper side
    label(m, g.label, [n[0] * 9, n[1] * 9 + (Math.abs(n[0]) > 0.7 ? 4 : 0)], g, where)
  }
  const LABEL_KEYS = ['label', 'labelAt', 'labelOffset', 'labelAnchor', 'italic', 'bold']
  list(props.segments, 'segments').forEach((g, i) => {
    const where = `segments[${i}]`
    only(g, ['from', 'to', 'dashed', 'faint', 'arrows', 'orientation', 'hidden', 'width', ...LABEL_KEYS], where)
    const A = point3(g.from, `${where}.from`), B = point3(g.to, `${where}.to`)
    if (g.faint && (g.dashed || g.arrows || g.orientation)) throw new Error(`${where}: a faint segment is never dashed and takes no arrowheads`)
    const width = g.width === undefined ? WIDTH.segment : oneOf(g.width, ['thin', 'heavy'], `${where}.width`) === 'thin' ? 1 : WIDTH.vector
    const options = { width, style: g.faint ? 'faint' : 'solid', dashed: readDashed(g.dashed, `${where}.dashed`, 0, 1), hidden: readHidden(g, where), arrows: readArrows(g.arrows, `${where}.arrows`) }
    later(5, () => strokeSegment(A, B, options))
    orientationHeads(g.orientation, { where, pointAt: (t) => lerp3(A, B, t), lo: 0, hi: 1, standard: [0.5], unit: 'the segment, 0 to 1', hidden: options.hidden })
    segmentLabel(A, B, g, where)
  })
  list(props.vectors, 'vectors').forEach((g, i) => {
    const where = `vectors[${i}]`
    only(g, ['from', 'to', 'dashed', 'hidden', ...LABEL_KEYS], where)
    const A = point3(g.from ?? [0, 0, 0], `${where}.from`), B = point3(g.to, `${where}.to`)
    if (len3(sub3(B, A)) === 0) throw new Error(`${where}: from and to are the same point — the zero vector has no arrow`)
    if (dist2(project(A), project(B)) < 0.005) throw new Error(`${where}: the vector points straight at the viewer under this projection`)
    const options = { width: WIDTH.vector, dashed: readDashed(g.dashed, `${where}.dashed`, 0, 1), hidden: readHidden(g, where), arrows: [false, true] }
    later(6, () => strokeSegment(A, B, options))
    segmentLabel(A, B, { bold: true, ...g }, where)
  })
  list(props.lines, 'lines').forEach((g, i) => {
    const where = `lines[${i}]`
    only(g, ['through', 'direction', 'from', 'to', 'within', 'dashed', 'arrows', 'hidden', ...LABEL_KEYS], where)
    const P = point3(g.through, `${where}.through`), v = point3(g.direction, `${where}.direction`)
    if (len3(v) === 0) throw new Error(`${where}.direction is the zero vector`)
    let t0, t1
    if (g.from !== undefined || g.to !== undefined) {
      if (g.within !== undefined) throw new Error(`${where}: give from and to (the parameter t of through + t·direction), or within — not both`);
      [t0, t1] = pair([g.from, g.to], `${where}.from/to`)
    } else {
      const box = boxFor(g, where)
      t0 = -Infinity; t1 = Infinity
      for (let k = 0; k < 3; k++) {
        if (v[k] === 0) { if (P[k] < box[k][0] || P[k] > box[k][1]) t0 = Infinity; continue }
        const a = (box[k][0] - P[k]) / v[k], b = (box[k][1] - P[k]) / v[k]
        t0 = Math.max(t0, Math.min(a, b)); t1 = Math.min(t1, Math.max(a, b))
      }
      if (!(t0 < t1)) throw new Error(`${where}: the line does not cross the box it is cut off by`)
    }
    const A = add3(P, mul3(v, t0)), B = add3(P, mul3(v, t1))
    const options = { width: WIDTH.curve, dashed: readDashed(g.dashed, `${where}.dashed`, 0, 1), hidden: readHidden(g, where), arrows: readArrows(g.arrows, `${where}.arrows`) }
    later(5, () => strokeSegment(A, B, options))
    segmentLabel(A, B, g, where, 0.85)
  })
  list(props.polylines, 'polylines').forEach((g, i) => {
    const where = `polylines[${i}]`
    only(g, ['through', 'closed', 'dashed', 'faint', 'hidden', 'arrows', 'orientation'], where)
    if (!Array.isArray(g.through) || g.through.length < 2) throw new Error(`${where}.through needs two or more [x, y, z] points`)
    const pts = g.through.map((p, j) => point3(p, `${where}.through[${j}]`))
    if (g.closed) pts.push(pts[0])
    if (g.dashed !== undefined && typeof g.dashed !== 'boolean') throw new Error(`${where}.dashed must be true or false`)
    const pointAt = (t) => { const k = Math.min(pts.length - 2, Math.floor(t)); return lerp3(pts[k], pts[k + 1], t - k) }
    const ts = []
    for (let k = 0; k + 1 < pts.length; k++) {
      const parts = Math.max(1, Math.ceil(dist2(project(pts[k]), project(pts[k + 1])) / 2))
      for (let m = 0; m < parts; m++) ts.push(k + m / parts)
    }
    ts.push(pts.length - 1)
    const options = { width: WIDTH.segment, style: g.faint ? 'faint' : 'solid', dashed: g.dashed ? [[0, pts.length - 1]] : [], hidden: readHidden(g, where), arrows: readArrows(g.arrows, `${where}.arrows`) }
    later(5, () => stroke(pointAt, ts, options))
    if (g.faint && g.orientation) throw new Error(`${where}: a faint polyline takes no orientation heads`)
    orientationHeads(g.orientation, { where, pointAt, lo: 0, hi: pts.length - 1, standard: pts.slice(1).map((_, k) => k + 0.5), unit: `the polyline, 0 to ${pts.length - 1} (2.5 is the middle of the third piece)`, hidden: options.hidden })
  })
  list(props.curves, 'curves').forEach((g, i) => {
    const where = `curves[${i}]`
    only(g, ['x', 'y', 'z', 'from', 'to', 'var', 'dashed', 'arrows', 'orientation', 'hidden'], where)
    const variable = g.var ?? 't'
    let fx, fy, fz
    try {
      fx = compileParameterExpression(g.x, variable, 'x'); fy = compileParameterExpression(g.y, variable, 'y'); fz = compileParameterExpression(g.z, variable, 'z')
    } catch (e) { throw new Error(`${where}: ${e.message}`) }
    if (g.from === undefined || g.to === undefined) throw new Error(`${where} needs from and to, the ends of the parameter`)
    const [t0, t1] = pair([g.from, g.to], `${where}.from/to`)
    const pointAt = (t) => [fx(t), fy(t), fz(t)]
    const ts = sampleCurve(pointAt, t0, t1, where, 96)
    const options = { width: WIDTH.curve, dashed: readDashed(g.dashed, `${where}.dashed`, t0, t1), hidden: readHidden(g, where), arrows: readArrows(g.arrows, `${where}.arrows`) }
    later(5, () => stroke(pointAt, ts, options))
    orientationHeads(g.orientation, { where, pointAt, lo: t0, hi: t1, standard: [(t0 + t1) / 2], unit: 'the parameter range', hidden: options.hidden })
  })
  list(props.guides, 'guides').forEach((g, i) => {
    const where = `guides[${i}]`
    only(g, ['at', 'kind', 'hidden'], where)
    const P = point3(g.at, `${where}.at`)
    const kind = oneOf(g.kind ?? 'drop', ['drop', 'box'], `${where}.kind`)
    const [x, y, z] = P
    const segs = kind === 'drop'
      ? [[P, [x, y, 0]], [[x, y, 0], [x, 0, 0]], [[x, y, 0], [0, y, 0]]]
      : [[P, [x, y, 0]], [P, [x, 0, z]], [P, [0, y, z]], [[x, y, 0], [x, 0, 0]], [[x, y, 0], [0, y, 0]], [[x, 0, z], [x, 0, 0]], [[x, 0, z], [0, 0, z]], [[0, y, z], [0, y, 0]], [[0, y, z], [0, 0, z]]]
    const hidden = readHidden(g, where, 'show')
    for (const [a, b] of segs) if (len3(sub3(a, b)) > 0) later(3, () => strokeSegment(a, b, { width: WIDTH.guide, dashed: [[0, 1]], hidden: hidden === 'omit' ? 'omit' : 'show', extra: { strokeDasharray: '4 3' } }))
  })

  // ---- the vector field ---------------------------------------------------
  // Drawn under the axes and every stroke. An arrow any part of which an
  // opaque face hides is left out whole, as one a label would print across is
  // (which is known once the texts are set): half a 12 px arrow is a crumb.
  let field = null // { slot, arrows, dots }
  if (props.vectorField !== undefined) {
    const g = props.vectorField, where = 'vectorField'
    const { vectors, dots } = readVectorField(g, {
      where, letters: AXES, extra: ['hidden'],
      range: (l) => (windowBox ? windowBox[AXES.indexOf(l)] : null),
      project,
    })
    const hidden = oneOf(g.hidden ?? 'omit', ['omit', 'show'], `${where}.hidden`)
    later(1.5, () => {
      field = { slot: { tag: 'path', attrs: { d: '' } }, arrows: [], dots: [] }
      els.push(field.slot)
      for (const { from, to } of vectors) {
        if (hidden === 'omit' && [0, 0.5, 1].some((t) => !visible(lerp3(from, to, t)))) continue
        const a = project(from), arrow = fieldArrow(a, project(to))
        if (arrow) { field.arrows.push(arrow); eat(a); eat(arrow.head[0]) }
        if (dots || !arrow) { field.dots.push({ at: a, r: dots ? TAIL_DOT : NO_ARROW_DOT }); eat(a) }
      }
    })
  }

  // ---- points and texts ---------------------------------------------------
  list(props.points, 'points').forEach((g, i) => {
    const where = `points[${i}]`
    only(g, ['at', 'label', 'labelOffset', 'labelAnchor', 'italic', 'bold', 'open'], where)
    const c = project(point3(g.at, `${where}.at`))
    later(7, () => {
      els.push({ tag: 'circle', attrs: { cx: fmt(c[0]), cy: fmt(c[1]), r: '3.5', ...(g.open ? { fill: 'none', stroke: 'currentColor', strokeWidth: '1.5' } : { fill: 'currentColor' }) } })
      eat(c, 5.5)
    })
    if (g.label !== undefined) label(c, g.label, [8, -8], g, where)
  })
  list(props.texts, 'texts').forEach((g, i) => {
    const where = `texts[${i}]`
    only(g, ['at', 'text', 'dx', 'dy', 'anchor', 'italic', 'bold', 'fontSize'], where)
    const c = project(point3(g.at, `${where}.at`))
    if (typeof g.text !== 'string' || !g.text.trim()) throw new Error(`${where}.text must be non-empty text`)
    for (const k of ['dx', 'dy']) if (g[k] !== undefined && !Number.isFinite(g[k])) throw new Error(`${where}.${k} must be a number of px`)
    if (g.fontSize !== undefined && !(Number.isFinite(g.fontSize) && g.fontSize >= 8 && g.fontSize <= 40)) throw new Error(`${where}.fontSize must be 8 to 40`)
    addText([c[0] + (g.dx || 0), c[1] + (g.dy || 0)], g.text, { anchor: g.anchor === undefined ? 'start' : oneOf(g.anchor, ['start', 'middle', 'end'], `${where}.anchor`), italic: !!g.italic, bold: !!g.bold, fontSize: g.fontSize })
  })

  // =========================================================================
  // draw: every face is known now
  // =========================================================================
  jobs.sort((a, b) => a[0] - b[0] || a[1] - b[1])
  for (const [, , fn] of jobs) fn()
  drawDashedEdges()

  // ---- tints, back to front -----------------------------------------------
  // Flat faces go into a BSP tree, so two planes that cross are each cut on
  // their line of intersection and ordered exactly; the facets of curved
  // faces are cut by the same planes and, within one cell of the tree,
  // ordered by the depth of their centres.
  const SIDE = 1e-9
  const splitPoly = (pts, plane) => {
    const ds = pts.map((p) => dot3(plane.n, p) - plane.c)
    const front = [], back = []
    for (let i = 0; i < pts.length; i++) {
      const j = (i + 1) % pts.length
      if (ds[i] >= -SIDE) front.push(pts[i])
      if (ds[i] <= SIDE) back.push(pts[i])
      if ((ds[i] > SIDE && ds[j] < -SIDE) || (ds[i] < -SIDE && ds[j] > SIDE)) {
        const m = lerp3(pts[i], pts[j], ds[i] / (ds[i] - ds[j]))
        front.push(m); back.push(m)
      }
    }
    return { front, back }
  }
  const sideOf = (pts, plane) => {
    let f = false, b = false
    for (const p of pts) { const d = dot3(plane.n, p) - plane.c; if (d > SIDE) f = true; else if (d < -SIDE) b = true }
    return f && b ? 'split' : f ? 'front' : b ? 'back' : 'on'
  }
  const newNode = (piece) => ({ plane: piece.plane, on: [piece], front: null, back: null, frontCell: [], backCell: [] })
  const insertFlat = (node, piece) => {
    const side = sideOf(piece.pts, node.plane)
    if (side === 'on') { node.on.push(piece); return }
    const parts = side === 'split' ? splitPoly(piece.pts, node.plane) : { [side]: piece.pts }
    for (const s of ['front', 'back']) {
      if (!parts[s] || parts[s].length < 3) continue
      const part = { ...piece, pts: parts[s] }
      if (node[s]) insertFlat(node[s], part); else node[s] = newNode(part)
    }
  }
  const insertCurved = (node, piece) => {
    const side = sideOf(piece.pts, node.plane)
    if (side === 'on') { node.on.push(piece); return }
    const parts = side === 'split' ? splitPoly(piece.pts, node.plane) : { [side]: piece.pts }
    for (const s of ['front', 'back']) {
      if (!parts[s] || parts[s].length < 3) continue
      const part = { ...piece, pts: parts[s] }
      if (node[s]) insertCurved(node[s], part); else node[`${s}Cell`].push(part)
    }
  }
  const centreDepth = (piece) => piece.pts.reduce((s, p) => s + depth(p), 0) / piece.pts.length
  const byDepth = (cell) => cell.map((piece) => [centreDepth(piece), piece]).sort((a, b) => a[0] - b[0]).map((x) => x[1])
  const ordered = []
  const paint = (node) => {
    if (!node) return
    const viewerInFront = dot3(node.plane.n, D) > 0
    const [far, near] = viewerInFront ? ['back', 'front'] : ['front', 'back']
    paint(node[far]); ordered.push(...byDepth(node[`${far}Cell`]))
    ordered.push(...node.on)
    paint(node[near]); ordered.push(...byDepth(node[`${near}Cell`]))
  }
  const paintAll = (flat, pieces) => {
    let root = null
    const loose = []
    for (const piece of flat) { if (root) insertFlat(root, piece); else root = newNode(piece) }
    for (const piece of pieces) { if (root) insertCurved(root, piece); else loose.push(piece) }
    paint(root)
    ordered.push(...byDepth(loose))
  }
  /**
   * What another curved face hides of a piece is cut away before the pieces
   * are sorted. The depth of its centre does not order a piece against one it
   * crosses, or nearly touches: a cylinder through a sphere came out with
   * teeth along the curve where they meet, a cap on a cone with crumbs.
   */
  const bends = occluders.filter((o) => o.curved !== undefined)
  const lerp2 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  // Every point asked about is a point of the SURFACE, never of a facet's
  // chord: near a point where two surfaces touch, each one's chords lie inside
  // the other, and both were cut away.
  const cutPolygon = (uv, { face, f }) => {
    for (const o of bends) {
      if (o.curved === face) continue
      const hidden = (q) => o.hit(f(...q))
      const hid = uv.map(hidden)
      if (!hid.includes(true)) continue
      if (!hid.includes(false)) {
        if (hidden(lerp2(uv[0], uv[Math.floor(uv.length / 2)], 0.5))) return null
        continue
      }
      const kept = []
      uv.forEach((p, i) => {
        const j = (i + 1) % uv.length
        if (!hid[i]) kept.push(p)
        if (hid[i] === hid[j]) return
        let a = p, b = uv[j]
        for (let k = 0; k < 30; k++) { const m = lerp2(a, b, 0.5); if (hidden(m) === hid[i]) a = m; else b = m }
        kept.push(a)
      })
      if (kept.length < 3) return null
      uv = kept
    }
    return uv
  }
  /** a facet as long as the whole solid (a cylinder's) is looked at slice by slice, 4 px each; whole slices are joined again */
  const cutHidden = (piece) => {
    let [a, b, c, d] = piece.uv // the facet's corners, in order
    const [A, B, C, E] = piece.pts.map(project)
    const long = Math.max(dist2(A, E), dist2(B, C)), wide = Math.max(dist2(A, B), dist2(E, C))
    if (wide > long) [a, b, c, d] = [b, c, d, a]
    const n = Math.max(1, Math.ceil(Math.max(long, wide) / 4))
    const slice = (i, j) => [lerp2(a, d, i / n), lerp2(b, c, i / n), lerp2(b, c, j / n), lerp2(a, d, j / n)]
    const drawn = (uv) => ({ ...piece, pts: uv.map((q) => piece.f(...q)) })
    const out = []
    let from = null // where a run of whole slices began
    for (let i = 0; i <= n; i++) {
      const whole = i < n ? slice(i, i + 1) : null
      const left = whole && cutPolygon(whole, piece)
      if (left && left === whole) { from ??= i; continue }
      if (from !== null) { out.push(from === 0 && i === n ? piece : drawn(slice(from, i))); from = null }
      if (left) out.push(drawn(left))
    }
    return out
  }
  paintAll(glassPlanar, glassCurved)
  paintAll(planar, bends.length && faces > 1 ? curved.flatMap(cutHidden) : curved)
  const polys = []
  for (const piece of ordered) {
    const pts = piece.pts.map(project)
    let area = 0
    for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; area += a[0] * b[1] - b[0] * a[1] }
    if (Math.abs(area) < 1e-4) continue // seen edge-on
    for (const p of pts) eat(p, 1)
    polys.push({ points: pts.map((p) => `${fmt(p[0])},${fmt(p[1])}`).join(' '), level: piece.level })
  }

  if (!els.length && !polys.length && !texts.length) throw new Error('Space figure has no geometry')
  if (!Number.isFinite(bx0)) { bx0 = by0 = 0; bx1 = by1 = 1 }

  // ---- texts, at the legible size -----------------------------------------
  const W0 = bx1 - bx0 + 2 * padding
  const cssMaxWidth = props.maxWidth ?? Math.min(W0 + 20, 360)
  if (!(Number.isFinite(cssMaxWidth) && cssMaxWidth > 0)) throw new Error('maxWidth must be a positive number of px')
  const FS = Math.max(FONT, Math.ceil((MIN_EFFECTIVE_FONT / Math.min(1, cssMaxWidth / W0)) * 2) / 2)
  const tickFS = Math.ceil((11 * FS) / FONT)
  const digits = [] // tick digits: every stroke passes behind them (figure-svg.mjs, `knockout`)
  const inked = [] // the box of every label and number, which no arrow of a vector field crosses
  const besideTicks = [] // digits set below or above a tick on their left
  for (const t of texts) {
    const size = t.fontSize ? (t.fontSize * FS) / FONT : t.size === 'tick' ? tickFS : FS
    let [x, y] = t.at
    if (t.lift) y += t.lift * size
    let anchor = t.anchor ?? 'middle', cleared = false
    if (t.tickNormal) { // a tick digit: beside its tick, on the side of the normal
      const [nx, ny] = t.tickNormal, gap = t.gap ?? 6
      anchor = nx > 0.5 ? 'start' : nx < -0.5 ? 'end' : 'middle'
      x += nx * gap
      if (t.clear && anchor === 'start' && Math.abs(ny) <= 0.5) {
        // A mark at half the height of the digit after it reads as its minus sign ("−2" for 2; Volume 3, 5.5).
        // So the digit goes below the whole of its tick, or above it where the edge itself runs down to the right.
        const TICK_CLEAR = 2
        y = t.clear.below ? Math.max(y, t.clear.from[1]) + TICK_CLEAR + 0.72 * size : Math.min(y, t.clear.from[1]) - TICK_CLEAR
        // and a full digit's width from the next ticks of a finely divided edge
        for (const [ex, ey] of [...boxTicks].sort((p, q) => p[0] - q[0])) {
          if (ey > y - 0.72 * size && ey < y && ex <= x && x - ex < 0.6 * size) x = ex + 0.6 * size
        }
        cleared = true
      } else y += ny * gap + (ny > 0.5 ? 0.76 * size : ny < -0.5 ? 0 : 0.36 * size * (1 + ny))
    } else if (t.beyond) { // an axis letter: centred just past the arrow tip
      x += t.beyond[0] * (5 + 0.5 * size); y += t.beyond[1] * (5 + 0.5 * size) + 0.34 * size
      anchor = 'middle'
    } else if (t.pastTick) {
      // The number straight after its axis tick: closer than half an em, the tick reads as its minus sign
      // ("−10" for 10; Volume 3, 3.1 and 3.3). A negative number shows its own sign,
      // and moves only where that sign runs into the tick.
      const [ex, ey] = t.pastTick, w = measureTextWidth(t.text, size)
      const least = t.text.startsWith('−') ? 0.2 : 0.5
      if (ey > y - 0.72 * size && ey < y && x > ex && x - w / 2 - ex < least * size) x = ex + 0.5 * size + w / 2
    }
    const attrs = {
      x: fmt(x), y: fmt(y), fontSize: String(+size.toFixed(2)), fill: 'currentColor',
      ...(anchor !== 'start' ? { textAnchor: anchor } : {}),
      ...(t.italic ? { fontStyle: 'italic' } : {}),
      ...(t.bold ? { fontWeight: 'bold' } : {}),
    }
    assertLabelMarkup(t.text)
    els.push({ tag: 'text', attrs, text: t.text })
    if (t.size === 'tick') digits.push(els.at(-1))
    if (cleared) besideTicks.push({ el: els.at(-1), x, y, size })
    const b = fitTextBox({ x, y, text: t.text, fontSize: size * (t.bold ? 1.06 : 1), textAnchor: anchor, italic: t.italic })
    inked.push(b)
    eat([b[0], b[1]], 0); eat([b[2], b[3]], 0)
  }
  // At a corner the last digit of the edge before stands on the same line: "10" and "5" are not to read 105.
  for (const { el, x, y, size } of besideTicks) {
    let at = x
    for (const { attrs, text } of digits) {
      if (attrs === el.attrs || Math.abs(+attrs.y - y) >= 0.7 * size) continue
      const w = measureTextWidth(text, size), right = +attrs.x + (attrs.textAnchor === 'middle' ? w / 2 : attrs.textAnchor === 'end' ? 0 : w)
      if (right - w < x && right > at - 0.6 * size) at = right + 0.6 * size
    }
    if (at === x) continue
    el.attrs.x = fmt(at)
    const b = fitTextBox({ x: at, y, text: el.text, fontSize: size, textAnchor: 'start' })
    eat([b[0], b[1]], 0); eat([b[2], b[3]], 0)
  }

  if (field) {
    const crosses = (a, b, [x0, y0, x1, y1]) => { // does the px segment a → b meet the box?
      let t0 = 0, t1 = 1
      for (const [p, q] of [[a[0] - b[0], a[0] - x0], [b[0] - a[0], x1 - a[0]], [a[1] - b[1], a[1] - y0], [b[1] - a[1], y1 - a[1]]]) {
        if (p === 0) { if (q < 0) return false; continue }
        if (p < 0) t0 = Math.max(t0, q / p); else t1 = Math.min(t1, q / p)
      }
      return t0 <= t1
    }
    const gone = new Set()
    const arrows = field.arrows.filter(({ shaft: [a], head: [tip, w1, w2] }) => {
      const cut = inked.some((bb) => crosses(a, tip, bb) || crosses(tip, w1, bb) || crosses(w1, w2, bb) || crosses(w2, tip, bb))
      if (cut) gone.add(a)
      return !cut
    })
    const dots = field.dots.filter(({ at, r }) => !gone.has(at) && !inked.some((bb) => crosses(at, at, [bb[0] - r, bb[1] - r, bb[2] + r, bb[3] + r])))
    els.splice(els.indexOf(field.slot), 1, ...fieldPaths(arrows, dots))
  }

  const x = Math.floor(bx0 - padding), y = Math.floor(by0 - padding)
  const box = { x, y, w: Math.ceil(bx1 + padding) - x, h: Math.ceil(by1 + padding) - y }
  return {
    viewBox: `${box.x} ${box.y} ${box.w} ${box.h}`,
    width: box.w, height: box.h, box,
    maxWidth: props.maxWidth ?? Math.min(box.w + 10, 360),
    ariaLabel: props.ariaLabel || 'A figure in three dimensions.',
    els,
    knockout: digits.length ? { texts: digits } : null,
    shading: polys.length ? { polys } : null,
    project, depth, toViewer: D,
  }
}
