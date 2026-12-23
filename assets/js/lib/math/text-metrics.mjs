/**
 * Measured text metrics for the figure font stack
 * ("Helvetica, Arial, sans-serif" at any size).
 *
 * Figures place and fit labels from these advance widths instead of a flat
 * per-character estimate. The table is per-character advances in units per
 * 1000 em, measured in a real browser (canvas measureText) against
 * Liberation Sans, which is metric-compatible with Arial; Helvetica shares
 * these advances for the Latin range. Regenerate with tools/build/gen-metrics.mjs
 * if the font stack ever changes.
 *
 * Two deliberate margins keep the numbers honest on platforms we did not
 * measure:
 *
 * - `measureTextWidth` is the EXACT advance sum — use it for placement
 *   scoring, where symmetric accuracy matters (a padded number would push
 *   labels off their natural side).
 * - `fitTextWidth` multiplies by FIT_SAFETY for the viewBox fit pass — a
 *   platform whose sans-serif fallback runs wider than Arial (DejaVu is the
 *   worst common case at ≈8%) must still land inside the expanded viewBox.
 *   The browser component adds a live getBBox() net on top for anything
 *   more exotic.
 */

import { BOLD_WIDTH, FRAC_AXIS, FRAC_BAR, FRAC_OVERHANG, FRAC_SCALE, FRAC_SIDE, SCRIPT_SCALE, fractionBaselines, hasFraction, hasLabelRuns, runGaps, scriptReach, splitFractions, styledRuns } from './label-markup.mjs'

const W = {
  ' ': 278, '!': 278, '"': 355, '#': 556, '$': 556, '%': 889, '&': 667,
  "'": 191, '(': 333, ')': 333, '*': 389, '+': 584, ',': 278, '-': 333,
  '.': 278, '/': 278, '0': 556, '1': 556, '2': 556, '3': 556, '4': 556,
  '5': 556, '6': 556, '7': 556, '8': 556, '9': 556, ':': 278, ';': 278,
  '<': 584, '=': 584, '>': 584, '?': 556, '@': 1015, 'A': 667, 'B': 667,
  'C': 722, 'D': 722, 'E': 667, 'F': 611, 'G': 778, 'H': 722, 'I': 278,
  'J': 500, 'K': 667, 'L': 556, 'M': 833, 'N': 722, 'O': 778, 'P': 667,
  'Q': 778, 'R': 722, 'S': 667, 'T': 611, 'U': 722, 'V': 667, 'W': 944,
  'X': 667, 'Y': 667, 'Z': 611, '[': 278, '\\': 278, ']': 278, '^': 469,
  '_': 556, '`': 333, 'a': 556, 'b': 556, 'c': 500, 'd': 556, 'e': 556,
  'f': 278, 'g': 556, 'h': 556, 'i': 222, 'j': 222, 'k': 500, 'l': 222,
  'm': 833, 'n': 556, 'o': 556, 'p': 556, 'q': 556, 'r': 333, 's': 500,
  't': 278, 'u': 556, 'v': 500, 'w': 722, 'x': 500, 'y': 500, 'z': 500,
  '{': 334, '|': 260, '}': 334, '~': 584,
  // The no-break space graph-core leaves where it draws a label's `|` as a
  // bar (October 13, 2026): the space's advance in all three fonts.
  ' ': 278,
  '°': 400, '±': 549, '·': 333, '×': 584, '÷': 549,
  'Δ': 668, 'θ': 556, 'π': 690, '–': 556, '—': 1000, '…': 1000,
  '′': 188, '″': 354, '←': 1000, '→': 1000, '∈': 871, '−': 584,
  // measured December 22, 2026, for 4.5's derivatives (the same in Arial)
  '∂': 494, '∇': 612,
  // measured December 23, 2026, for the sample points of Volume 3, 5.1 and 5.3
  '∗': 523,
  '√': 549, '∞': 713, '∩': 719, '∪': 732, '≠': 549, '≤': 549, '≥': 549,
  // The superscript block, whole. A figure writes exponents as literal
  // superscript characters (`x⁶`, `f⁻¹(x)`) because the SVG label layer has
  // no math typesetting, so these are ordinary label text — and the two that
  // happened to be measured (² ³) left the other eight falling back to
  // DEFAULT_ADVANCE, reserving more than twice a superscript digit's real
  // width and pushing labels off their natural side.
  '⁰': 278, '¹': 333, '²': 333, '³': 333, '⁴': 278, '⁵': 278, '⁶': 278,
  '⁷': 278, '⁸': 278, '⁹': 278, '⁻': 167, '⁺': 292, '⁼': 292, '⁽': 167,
  '⁾': 167, 'ⁿ': 278,
}

/** Unmeasured characters assume a wide 0.7 em so they can only over-reserve. */
const DEFAULT_ADVANCE = 700

/**
 * Greek letters, for `advanceUnits` only: halfway between Helvetica's advance
 * and Arial's (measured December 23, 2026; they differ by up to 0.12 em). A
 * script brought back over another needs the likely width, not the wide one.
 */
const GREEK = {
  'α': 595, 'β': 593, 'γ': 528, 'δ': 584, 'ε': 501, 'ζ': 443, 'η': 584, 'θ': 584,
  'ι': 250, 'κ': 528, 'λ': 528, 'μ': 594, 'ν': 528, 'ξ': 474, 'π': 620, 'ρ': 590,
  'σ': 614, 'τ': 448, 'υ': 579, 'φ': 685, 'ϕ': 666, 'χ': 541, 'ψ': 718, 'ω': 770,
}

/** `text`'s advances, each character as itself, in thousandths of an em: the likeliest widths, for setting one script over another. */
export function advanceUnits(text) {
  let units = 0
  for (const ch of String(text)) units += GREEK[ch] ?? W[ch] ?? DEFAULT_ADVANCE
  return units
}

/** Is every character of `text` in the measured table? A lowered `₁` is not: its width is the platform's fallback font's. */
export const isMeasured = (text) => Array.from(String(text)).every((ch) => W[ch] !== undefined)

/** Headroom for wider sans-serif fallbacks (DejaVu ≈ +8%) in the fit pass. */
const FIT_SAFETY = 1.1

/**
 * Exact advance-sum width of `text` at `fontSize` px (placement scoring).
 * `markup: false` measures every character as itself — text that is not a
 * figure label (an inline SVG's own run) has no marks to read.
 */
export function measureTextWidth(text, fontSize, { italic = false, bold = false, markup = true } = {}) {
  if (markup && hasFraction(text)) {
    return fractionLayout(text, fontSize, { italic, bold }).width + (italic ? 0.12 * fontSize : 0)
  }
  let units = 0
  if (markup && hasLabelRuns(text, italic)) {
    // A label with a subscript, a superscript, or a bold run (label-markup.mjs):
    // the marks themselves take no room, a script's characters are set at
    // SCRIPT_SCALE, and a bold run's at the bold cut's wider advances.
    const runs = styledRuns(text, italic)
    // the italic correction the renderers set between a slanted letter and what it leans into
    for (const gap of runGaps(runs, italic)) units += gap * 1000
    for (const run of runs) {
      let u = 0
      for (const ch of run.text) u += W[ch] ?? DEFAULT_ADVANCE
      units += u * (run.script ? SCRIPT_SCALE : 1) * (run.bold && !bold ? BOLD_WIDTH : 1)
      // a `\\mathit` run that ends an upright label overhangs as an italic label does
      if (run.italic && !italic && run === runs.at(-1)) units += 120
    }
  } else {
    for (const ch of String(text)) units += W[ch] ?? DEFAULT_ADVANCE
  }
  // a label set bold whole (`"bold": true`): the bold cut's advances
  if (bold) units *= BOLD_WIDTH
  // Faux-oblique advances match the upright ones; a true italic cut runs a
  // hair wider and overhangs its last glyph, so reserve a small slant pad.
  if (italic) units += 120
  return (units / 1000) * fontSize
}

/**
 * A label with a stacked fraction laid out on its line: `{ width, pieces,
 * bars }`, in px from the label's left end (x) and its baseline (y, down).
 * A piece `{ x, y, text, fontSize, anchor }` is a label of its own, marks and
 * all: a stretch of the line set from its left end, or a numerator or
 * denominator centred on the bar. `width` leaves out the slant pad an italic
 * label carries at its end (`measureTextWidth` adds it).
 */
export function fractionLayout(text, fontSize, { italic = false, bold = false } = {}) {
  const size = Number(fontSize)
  const pad = italic ? 0.12 : 0
  const advance = (t, s) => measureTextWidth(t, s, { italic, bold }) - pad * s
  const pieces = [], bars = []
  let x = 0
  for (const part of splitFractions(text)) {
    if (part.num === undefined) {
      // white space at an end of a <text> is dropped by the browser: hold it
      if (part.text.trim()) pieces.push({ x, y: 0, text: part.text.replace(/^ +| +$/g, (m) => '\u00a0'.repeat(m.length)), fontSize: size, anchor: 'start' })
      x += advance(part.text, size)
      continue
    }
    const s = FRAC_SCALE * size
    const [numY, denY] = fractionBaselines(part)
    const slant = italic ? 0.08 * size : 0 // the lean of a part's last letter
    const w = Math.max(advance(part.num, s), advance(part.den, s)) + slant + 2 * FRAC_OVERHANG * size
    x += FRAC_SIDE * size
    const mid = x + (w - slant) / 2
    pieces.push({ x: mid, y: numY * size, text: part.num, fontSize: s, anchor: 'middle' })
    pieces.push({ x: mid, y: denY * size, text: part.den, fontSize: s, anchor: 'middle' })
    bars.push({ x, y: -(FRAC_AXIS + FRAC_BAR / 2) * size, width: w, height: FRAC_BAR * size })
    x += w + FRAC_SIDE * size
  }
  return { width: x, pieces, bars }
}

/** Conservative width for the viewBox fit pass. */
function fitTextWidth(text, fontSize, opts) {
  return measureTextWidth(text, fontSize, opts) * FIT_SAFETY
}

/**
 * Conservative [x0, y0, x1, y1] box of a rendered `<text>` element from its
 * attributes, for the fit pass. `y` is the baseline; ascent/descent bounds
 * (0.9 em over, 0.25 em under) cover the stack's real values with room; a
 * label's scripts (label-markup.mjs) widen them by their baseline shift.
 */
export function fitTextBox({ x, y, text, fontSize, textAnchor, italic, bold = false }) {
  const size = Number(fontSize)
  const w = fitTextWidth(text, size, { italic, bold })
  const X = Number(x), Y = Number(y)
  const x0 = textAnchor === 'middle' ? X - w / 2 : textAnchor === 'end' ? X - w : X
  // a subscript hangs below the line's descent, a superscript stands above its ascent
  const [up, down] = scriptReach(text, 0.9, 0.25)
  return [x0, Y - up * size, x0 + w, Y + down * size]
}
