/**
 * The one implementation of "builder output → SVG children", shared by every
 * renderer of graph-core figures: `<ap-figure>` and `<graph-plot>` build DOM
 * nodes from it (`appendFigure`), and `toSvgString` serializes the same node
 * tree for QA rasterization. Three renderers used to each walk `g.els` with
 * their own camelCase→kebab copy; the tick-digit knockout made the walk
 * structural (a mask and a masked group), which is exactly the kind of logic
 * that drifts when it is copied, so it lives here once.
 *
 * `g.els` stays a FLAT list of `{ tag, attrs, text? }` — tests, the overlap
 * checker, and the fit pass all read it that way. Nesting is decided here:
 *
 *   knockout null → the flat list exactly as emitted (byte-identical output
 *   for a figure with no tick digits).
 *
 *   knockout { texts } → three parts, so every stroke passes BEHIND the tick
 *   digits, cut by a glyph-shaped 1.5px halo, on any background (tinted
 *   callouts, a graded multiple-choice button) with no page colour in the
 *   engine:
 *     1. a luminance <mask>: an oversized white rect (a later viewBox growth
 *        in ap-figure's real-font fit needs no mask update) minus a black,
 *        3px-stroked copy of every knockout digit;
 *     2. a <g mask> holding every stroke element in paint order;
 *     3. everything else in order — texts and plotted dots (a dot stays
 *        unmasked so a digit's halo never nicks it) — with the knockout
 *        digits last.
 *
 *   knockout { dots } → the hollow dots (an open point, an excluded end of a
 *   number-line interval). Each adds a black disc to the same mask, out to
 *   the centre line of its ring, so no axis, gridline, curve, or shading
 *   shows through the hole: the page shows through instead, whatever its
 *   colour. The ring itself is a dot — unmasked, painted over the strokes —
 *   and covers the disc's edge. `texts` and `dots` are each optional.
 *
 *   knockout { labels } → the `texts` entries with `knockout: true` (a level's
 *   number on its contour). They cut the strokes through a second mask,
 *   inside the first, with a halo LABEL_HALO em wide; the translucent fill of
 *   an area stays whole under them. They paint in their place among the texts.
 *
 * A text node's `text` is the label as the author wrote it. Where it holds a
 * subscript, a superscript, or a bold run (`a_{N}`, `x^{n}`, `\mathbf{v}` —
 * label-markup.mjs), both renderers write it as its runs, `<tspan>`s inside
 * the one `<text>`; the flat list and the halo copy keep the string.
 *
 * A stacked fraction (`\frac{a}{b}`) is the one mark a single `<text>` cannot
 * hold: the flat list keeps the label as one text element — what the fit
 * pass, the placement and the overlap checker measure — and `figureNodes`
 * writes it as its lines' `<text>`s and a filled `<rect>` for each bar, where
 * text-metrics.mjs lays them out, in the drawing and in the halo alike.
 */

import { hasFraction, labelSpans } from './label-markup.mjs'
import { fractionLayout } from './text-metrics.mjs'

const SVGNS = 'http://www.w3.org/2000/svg'

/** element tags that are ink strokes, masked behind the tick digits */
const STROKE_TAGS = new Set(['line', 'polyline', 'polygon', 'ellipse', 'path'])

/** a knocked-out label's halo stroke, in em: half of it on each side closes the counter of a 0 and the room between two digits */
const LABEL_HALO = 0.36
/** the translucent fill of an area or a region: a tint, not a stroke */
const isTint = ({ attrs }) => attrs.stroke === 'none' && attrs.opacity !== undefined

/** SVG attributes whose real spelling is camelCase; every other key is kebab-cased */
const CAMEL_ATTRS = new Set(['maskUnits'])

/** a builder attrs key (JavaScript style) → its SVG attribute name */
export const svgAttrName = (k) => (CAMEL_ATTRS.has(k) ? k : k.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase()))

// The mask spans far past any viewBox the fit passes can produce.
const MASK_BOUNDS = { x: '-10000', y: '-10000', width: '20000', height: '20000' }

/**
 * The tinted faces of a `space` figure (space-figure.mjs), `shading.polys`
 * back to front, each `{ points, level }`. They are painted OPAQUE into a
 * luminance mask — grey at the tint's opacity, each sealed to its neighbours
 * by a 1px stroke of its own grey — and one currentColor rect shows
 * through the mask. So a nearer face replaces a farther one's tint instead of
 * adding to it (two translucent polygons would darken where they overlap, and
 * a tessellated face would show every seam), on any background and in both
 * colour schemes, with no page colour in the engine.
 */
function shadingNodes(shading, id) {
  const grey = (level) => { const v = Math.round(Math.max(0, Math.min(1, level)) * 255).toString(16).padStart(2, '0'); return `#${v}${v}${v}` }
  return [
    {
      tag: 'mask',
      attrs: { id, maskUnits: 'userSpaceOnUse', ...MASK_BOUNDS },
      children: shading.polys.map(({ points, level }) => ({
        tag: 'polygon', attrs: { points, fill: grey(level), stroke: grey(level), strokeWidth: '1', strokeLinejoin: 'round' },
      })),
    },
    { tag: 'rect', attrs: { ...MASK_BOUNDS, fill: 'currentColor', mask: `url(#${id})` } },
  ]
}

/** the nodes of one text element whose label holds a stacked fraction */
function fractionNodes({ attrs, text }) {
  const { x, y, fontSize, textAnchor, ...style } = attrs
  const { width, pieces, bars } = fractionLayout(text, fontSize, { italic: attrs.fontStyle === 'italic', bold: attrs.fontWeight === 'bold' })
  const x0 = Number(x) - (textAnchor === 'middle' ? width / 2 : textAnchor === 'end' ? width : 0)
  const n = (v) => String(+v.toFixed(2))
  const { fontStyle, fontWeight, ...paint } = style // a bar has no type style
  void fontStyle; void fontWeight
  return [
    ...pieces.map((p) => ({
      tag: 'text',
      attrs: { x: n(x0 + p.x), y: n(Number(y) + p.y), fontSize: n(p.fontSize), ...style, ...(p.anchor === 'middle' ? { textAnchor: 'middle' } : {}) },
      text: p.text,
    })),
    ...bars.map((b) => ({ tag: 'rect', attrs: { x: n(x0 + b.x), y: n(Number(y) + b.y), width: n(b.width), height: n(b.height), ...paint } })),
  ]
}
const isFraction = (node) => node.tag === 'text' && node.text !== undefined && hasFraction(node.text)
const holdsFraction = (node) => isFraction(node) || !!node.children?.some(isFraction)
/** the same list, itself, when no label in it holds a fraction */
function drawFractions(nodes) {
  if (!nodes.some(holdsFraction)) return nodes
  return nodes.flatMap((node) => (isFraction(node) ? fractionNodes(node)
    : holdsFraction(node) ? [{ ...node, children: drawFractions(node.children) }] : [node]))
}

/**
 * The node tree for one built figure: `[{ tag, attrs, text?, children? }]`.
 * `knockoutId` names the mask; it must be unique within the HTML document,
 * since many figures share one page.
 */
export function figureNodes(g, knockoutId) {
  return drawFractions(structure(g, knockoutId))
}

function structure(g, knockoutId) {
  if (g.shading) return [...shadingNodes(g.shading, `${knockoutId}-shade`), ...structure({ ...g, shading: null }, knockoutId)]
  const knockout = g.knockout
  if (!knockout) return g.els
  const texts = knockout.texts ?? []
  const digits = new Set(texts)
  const strokes = [], rest = []
  for (const el of g.els) {
    if (digits.has(el)) continue
    if (STROKE_TAGS.has(el.tag)) strokes.push(el)
    else rest.push(el)
  }
  const halo = texts.map(({ attrs, text }) => ({
    tag: 'text',
    attrs: {
      x: attrs.x, y: attrs.y, fontSize: attrs.fontSize,
      ...(attrs.textAnchor ? { textAnchor: attrs.textAnchor } : {}),
      ...(attrs.fontStyle ? { fontStyle: attrs.fontStyle } : {}),
      fill: '#000', stroke: '#000', strokeWidth: '3', strokeLinejoin: 'round', strokeLinecap: 'round',
    },
    text,
  }))
  const holes = (knockout.dots ?? []).map(({ attrs }) => ({
    tag: 'circle', attrs: { cx: attrs.cx, cy: attrs.cy, r: attrs.r, fill: '#000' },
  }))
  const labels = knockout.labels ?? []
  const nested = []
  if (labels.length) {
    // the strokes in their order, each stretch of them between two tints behind the labels' own mask
    const mask = `url(#${knockoutId}-labels)`
    for (const el of strokes.splice(0)) {
      if (isTint(el)) strokes.push(el)
      else if (strokes.at(-1)?.tag === 'g') strokes.at(-1).children.push(el)
      else strokes.push({ tag: 'g', attrs: { mask }, children: [el] })
    }
    nested.push({
      tag: 'mask',
      attrs: { id: `${knockoutId}-labels`, maskUnits: 'userSpaceOnUse', ...MASK_BOUNDS },
      children: [{ tag: 'rect', attrs: { ...MASK_BOUNDS, fill: '#fff' } }, ...labels.map(({ attrs, text }) => ({
        tag: 'text',
        attrs: { ...attrs, fill: '#000', stroke: '#000', strokeWidth: String(+(LABEL_HALO * Number(attrs.fontSize)).toFixed(2)), strokeLinejoin: 'round', strokeLinecap: 'round' },
        text,
      }))],
    })
  }
  return [
    ...nested,
    {
      tag: 'mask',
      attrs: { id: knockoutId, maskUnits: 'userSpaceOnUse', ...MASK_BOUNDS },
      children: [{ tag: 'rect', attrs: { ...MASK_BOUNDS, fill: '#fff' } }, ...halo, ...holes],
    },
    { tag: 'g', attrs: { mask: `url(#${knockoutId})` }, children: strokes },
    ...rest,
    ...texts,
  ]
}

// Many <svg> share one HTML document, so every mask id in the browser is
// fresh. (`toSvgString` names its own: one figure per standalone document.)
let knockoutSequence = 0

/** Append a built figure's elements to an `<svg>` element (browser only). */
export function appendFigure(svg, g) {
  const id = g.knockout || g.shading ? `ap-knockout-${++knockoutSequence}` : undefined
  const build = ({ tag, attrs, text, children }) => {
    const el = document.createElementNS(SVGNS, tag)
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(svgAttrName(k), v)
    // a label with a subscript, a superscript, or a bold run is its runs —
    // characters and <tspan>s — and any other text is itself (label-markup.mjs)
    const spans = tag === 'text' && text !== undefined ? labelSpans(text, attrs.fontSize, { italic: attrs.fontStyle === 'italic' }) : null
    if (spans) {
      for (const span of spans) {
        if (!span.attrs) { el.appendChild(document.createTextNode(span.text)); continue }
        const t = document.createElementNS(SVGNS, 'tspan')
        for (const [k, v] of Object.entries(span.attrs)) t.setAttribute(svgAttrName(k), v)
        t.textContent = span.text
        el.appendChild(t)
      }
    } else if (text !== undefined) el.textContent = text
    if (children) for (const child of children) el.appendChild(build(child))
    return el
  }
  for (const node of figureNodes(g, id)) svg.appendChild(build(node))
}
