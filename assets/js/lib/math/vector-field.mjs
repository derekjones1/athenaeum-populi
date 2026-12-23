/**
 * vector-field — the arrows of a vector field, for buildGraph's and
 * buildSpace's `vectorField` (Calculus Volume 3, Chapter 6, December 23, 2026).
 *
 * The author states the components as formulas — P and Q, and R in space —
 * and a lattice; every arrow is computed here from those formulas. Nothing is
 * drawn by hand and nothing is fitted: an arrow is the vector itself times
 * ONE factor for the whole field, so directions and relative lengths are the
 * field's own.
 *
 *   scale        the factor: the arrow at a point is scale·F there, in the
 *                figure's units (1 draws the true vectors). Left out, it is
 *                chosen so that the longest arrow is 0.9 of the least lattice
 *                spacing on screen, so no arrow reaches the next point's.
 *   unitLength   instead of scale: the arrow is unitLength·F/|F|, the field
 *                of unit vectors, for a figure that shows directions only.
 *
 * `readVectorField` returns the vectors; `fieldArrow` is the exact shape of
 * one of them in px. The formulas are in slope-field.mjs's expression form.
 */

import { compileFieldExpression, compileNumber } from './slope-field.mjs'

export const MAX_VECTORS = 2_500
/** the longest head, in px, and half its width; a short arrow's head is HEAD_SHARE of it, and as wide as it is long */
const HEAD_LENGTH = 6, HEAD_HALF = 2.4, HEAD_SHARE = 0.75
/** under this many px an arrow shows no direction and is drawn as a dot */
const SHORTEST = 2.5
/** the radius of the dot at an arrow's tail (`dots`), and of the one that stands for a vector too short to draw — smaller than any arrow */
export const TAIL_DOT = 1.2, NO_ARROW_DOT = 0.7

const number = (value, where) => {
  if (typeof value === 'number' && Number.isFinite(value)) return value
  if (typeof value === 'string') {
    try { return compileNumber(value, where) } catch (error) { throw new Error(`${where} ${JSON.stringify(value)} cannot be read — ${error.message}`) }
  }
  throw new Error(`${where} must be a finite number, or text such as "pi/2" — got ${JSON.stringify(value)}`)
}

/**
 * One component as a function of the point. In space the reader's two
 * variables are x and y, and z — constant on a layer of the lattice — is
 * written into the formula as its number, once a layer.
 */
function component(source, name, letters, where) {
  const fail = (error) => {
    const message = letters.length === 3 ? error.message.replace('the variables are x and y', 'the variables are x, y and z') : error.message
    throw new Error(`${where}.${name} ${JSON.stringify(source)} cannot be read — ${message}`)
  }
  if (typeof source !== 'string') throw new Error(`${where} needs ${name}, a formula in ${letters.join(', ')} as text — "${letters.length === 3 ? 'x-z' : '-y/2'}" ("0" for none)`)
  if (letters.length === 2) {
    try { return compileFieldExpression(source) } catch (error) { return fail(error) }
  }
  // read once with y in z's place, so an error names the right character
  try { compileFieldExpression(source.replaceAll('z', 'y')) } catch (error) { fail(error) }
  const layers = new Map()
  return (x, y, z) => {
    if (!layers.has(z)) layers.set(z, compileFieldExpression(source.replaceAll('z', `(${z.toFixed(10)})`)))
    return layers.get(z)(x, y)
  }
}

/**
 * readVectorField(spec, { where, letters, range, project }) →
 *   { vectors: [{ from, to }], scale, dots, centered }
 *
 * letters  ['x', 'y'] or ['x', 'y', 'z']; the components are P, Q (, R)
 * range    (letter) → [lo, hi], the window the lattice must lie in and
 *          defaults to, or null when the figure has none
 * project  (vector) → its px length components [dx, dy]
 *
 * `from` and `to` are the ends of the drawn arrow in the figure's units —
 * the same point for the zero vector. Points where the field is undefined
 * and points inside an `exclude` disc or ball are left out.
 */
export function readVectorField(spec, { where, letters, range, project, extra = [] }) {
  const names = ['P', 'Q', 'R'].slice(0, letters.length)
  const KEYS = [...names, ...letters.flatMap((l) => [`${l}From`, `${l}To`, `${l}Step`]), 'scale', 'unitLength', 'centered', 'dots', 'exclude', ...extra]
  if (!spec || typeof spec !== 'object' || Array.isArray(spec)) throw new Error(`${where} must be an object { ${names.join(', ')}, ${letters.map((l) => `${l}Step`).join(', ')}, … }`)
  for (const key of Object.keys(spec)) {
    if (!KEYS.includes(key)) throw new Error(`${where} has an unknown key ${JSON.stringify(key)} (a vector field takes ${KEYS.join(', ')})`)
  }
  const field = names.map((name) => component(spec[name], name, letters, where))
  for (const key of ['centered', 'dots']) if (![undefined, true, false].includes(spec[key])) throw new Error(`${where}.${key} must be true or false`)
  if (spec.scale !== undefined && spec.unitLength !== undefined) throw new Error(`${where} takes scale (the vectors, all multiplied by it) or unitLength (their directions only), not both`)
  for (const key of ['scale', 'unitLength']) {
    if (spec[key] !== undefined && !(number(spec[key], `${where}.${key}`) > 0)) throw new Error(`${where}.${key} must be above 0`)
  }
  const spacings = []
  const lattice = letters.map((l, k) => {
    const window = range(l)
    const given = (end) => (spec[`${l}${end}`] === undefined ? undefined : number(spec[`${l}${end}`], `${where}.${l}${end}`))
    let from = given('From'), to = given('To')
    if (from !== undefined && from === to) return [from] // one layer: a plane, a line
    if (spec[`${l}Step`] === undefined) throw new Error(`${where} needs ${l}Step, the spacing of its points`)
    const step = number(spec[`${l}Step`], `${where}.${l}Step`)
    if (!(step > 0)) throw new Error(`${where}.${l}Step must be above 0`)
    if (!window && (from === undefined || to === undefined)) throw new Error(`${where} needs ${l}From and ${l}To (or a window on the figure)`)
    if (window) {
      from ??= Math.ceil(window[0] / step - 1e-9) * step
      to ??= Math.floor(window[1] / step + 1e-9) * step
      const eps = 1e-9 * Math.max(1, Math.abs(window[0]), Math.abs(window[1]))
      if (from < window[0] - eps || to > window[1] + eps) throw new Error(`${where}: ${l}From…${l}To [${from}, ${to}] must lie inside the window [${window[0]}, ${window[1]}]`)
    }
    if (!(from <= to)) throw new Error(`${where} needs ${l}From ≤ ${l}To`)
    const count = (to - from) / step
    if (Math.abs(count - Math.round(count)) > 1e-6) throw new Error(`${where}: ${l}To − ${l}From must be a whole number of ${l}Steps (${from} to ${to} by ${step})`)
    if (count > MAX_VECTORS) throw new Error(`${where} would draw more than ${MAX_VECTORS} vectors`)
    if (count > 0.5) spacings.push(Math.hypot(...project(letters.map((_, i) => (i === k ? step : 0)))))
    return Array.from({ length: Math.round(count) + 1 }, (_, i) => +(from + i * step).toFixed(10) + 0)
  })
  const total = lattice.reduce((n, values) => n * values.length, 1)
  if (total > MAX_VECTORS) throw new Error(`${where} would draw ${lattice.map((v) => v.length).join(' × ')} vectors — more than ${MAX_VECTORS}; widen the steps`)
  const holes = spec.exclude === undefined ? [] : spec.exclude
  if (!Array.isArray(holes)) throw new Error(`${where}.exclude must be a list [{ at, r }]`)
  const excluded = holes.map((h, i) => {
    if (!h || typeof h !== 'object' || !Array.isArray(h.at) || h.at.length !== letters.length || Object.keys(h).some((key) => key !== 'at' && key !== 'r')) throw new Error(`${where}.exclude[${i}] must be { at: [${letters.join(', ')}], r }`)
    const r = number(h.r, `${where}.exclude[${i}].r`)
    if (!(r > 0)) throw new Error(`${where}.exclude[${i}].r must be above 0`)
    return { at: h.at.map((v, k) => number(v, `${where}.exclude[${i}].at[${k}]`)), r }
  })

  const found = [] // { at, v }
  const points = lattice.reduce((rows, values) => values.flatMap((v) => rows.map((row) => [...row, v])), [[]])
  for (const at of points) {
    if (excluded.some((h) => Math.hypot(...at.map((v, k) => v - h.at[k])) < h.r)) continue
    const v = field.map((f) => f(...at))
    if (v.every(Number.isFinite)) found.push({ at, v })
  }
  const longest = Math.max(0, ...found.map(({ v }) => Math.hypot(...project(v))))
  if (!(longest > 0)) throw new Error(`${where}: the field is zero or undefined at every point of the lattice — there is no arrow to draw`)
  const unitLength = spec.unitLength === undefined ? null : number(spec.unitLength, where)
  const scale = unitLength !== null ? null : spec.scale !== undefined ? number(spec.scale, where) : (0.9 * Math.min(...(spacings.length ? spacings : [24]))) / longest
  const vectors = found.map(({ at, v }) => {
    const size = Math.hypot(...v)
    const k = scale ?? (size > 0 ? unitLength / size : 0)
    const from = spec.centered ? at.map((c, i) => c - (k * v[i]) / 2) : at
    return { from, to: from.map((c, i) => c + k * v[i]) }
  })
  return { vectors, scale, dots: spec.dots === true, centered: spec.centered === true }
}

/**
 * fieldArrow(a, b) — the arrow from the px point a to the px point b:
 * { shaft: [a, end], head: [tip, wing, wing] }, the tip exactly b and the
 * head's axis exactly along b − a, or null when the arrow is too short to
 * show a direction (the zero vector, a vector seen end-on): that is a dot.
 */
export function fieldArrow(a, b) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (L < SHORTEST) return null
  const d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
  const h = Math.min(HEAD_LENGTH, HEAD_SHARE * L), w = Math.min(HEAD_HALF, h / 2)
  const base = [b[0] - h * d[0], b[1] - h * d[1]]
  const inside = h - h / 6 // the shaft stops inside the head, so its square end never shows past the apex
  return {
    shaft: [a, [b[0] - inside * d[0], b[1] - inside * d[1]]],
    head: [b, [base[0] - w * d[1], base[1] + w * d[0]], [base[0] + w * d[1], base[1] - w * d[0]]],
  }
}

const f2 = (n) => String(+n.toFixed(2) + 0)
const pt = (p) => `${f2(p[0])} ${f2(p[1])}`

/**
 * arrows: what fieldArrow returned; dots: [{ at: [x, y], r }].
 * The drawn field as at most three elements — every shaft in one path, every
 * head in another, every dot in a third (a field is hundreds of arrows, and
 * one element each would be the heaviest thing on the page).
 */
export function fieldPaths(arrows, dots) {
  const els = []
  if (arrows.length) {
    els.push({ tag: 'path', attrs: { d: arrows.map(({ shaft: [a, b] }) => `M ${pt(a)} L ${pt(b)}`).join(' '), fill: 'none', stroke: 'currentColor', strokeWidth: '1' } })
    els.push({ tag: 'path', attrs: { d: arrows.map(({ head: [p, q, r] }) => `M ${pt(p)} L ${pt(q)} L ${pt(r)} Z`).join(' '), fill: 'currentColor' } })
  }
  if (dots.length) {
    els.push({ tag: 'path', attrs: { d: dots.map(({ at: [x, y], r }) => `M ${f2(x - r)} ${f2(y)} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0`).join(' '), fill: 'currentColor' } })
  }
  return els
}
