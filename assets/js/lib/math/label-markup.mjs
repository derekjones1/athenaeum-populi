/**
 * Subscripts, superscripts, and bold runs in a figure label (December 22,
 * 2026, Calculus Volume 3, 3.4).
 *
 * A label is one string, and until now a subscript was the Unicode character
 * itself (`x₀`). Unicode has no subscript N, T, or y, so 3.4 drew `a_N` as
 * two `texts` entries a few pixels apart — an offset that holds at one font
 * size only. A label now reads three marks, wherever the engine draws text
 * (`texts`, a `label`, an `xMarks` / `yMarks` label, an axis letter, a
 * `space` figure's texts):
 *
 *   _{…}          a subscript;  `_x` — one letter or digit — is the same
 *   ^{…}          a superscript. The braces are required: a bare `^` stays
 *                 the character it always was (`x^(1/3)` is in three figures)
 *   \mathbf{…}    an upright bold run, in the label or inside a script
 *                 (`a_{\mathbf{T}}`); in JSON the backslash is doubled
 *   \mathit{…}    an italic run in an upright label, the same way: a
 *                 variable among words and units (`\mathit{v} = 600 ft/sec`,
 *                 `\mathit{m}\mathbf{g}`)
 *
 * Every other character — an underscore before a space, a set's braces — is
 * itself, so a label with none of the three marks is drawn exactly as before.
 * A script does not nest: inside the braces `_` and `^` are characters.
 *
 * This module is a leaf (no metrics table): figure-svg.mjs draws the runs as
 * `<tspan>`s and text-metrics.mjs measures them, from the same three numbers.
 */

/** A script's font size, as a fraction of its label's. */
export const SCRIPT_SCALE = 0.75
/** Baseline shifts in em of the LABEL's size, y down: a subscript, a superscript. */
export const SUB_SHIFT = 0.25
export const SUP_SHIFT = -0.38
/** Arial Bold's advances run about 5% wider than the regular cut's. */
export const BOLD_WIDTH = 1.05

const MARK = /_(?=[\p{L}\p{N}{])|\^(?=\{)|\\math(?:bf|it)\{/u
const ONE = /^[\p{L}\p{N}]$/u

/** Does `text` hold a mark this module reads? */
export const hasLabelMarkup = (text) => MARK.test(String(text))

/**
 * The runs of a label, in order: `[{ text, script, bold, italic }]`, `script` 0 on
 * the baseline, 1 for a subscript, -1 for a superscript. Neighbours of one
 * kind are one run. An unclosed brace runs to the end of the string, so a
 * prefix of a label measures as that much of it; `strict` throws instead,
 * and on an empty script or bold run.
 */
export function labelRuns(text, { strict = false } = {}) {
  const chars = Array.from(String(text))
  const runs = []
  const put = (s, script, bold, italic = false) => {
    if (!s) return
    const last = runs.at(-1)
    if (last && last.script === script && last.bold === bold && last.italic === italic) last.text += s
    else runs.push({ text: s, script, bold, italic })
  }
  const fail = (why) => { if (strict) throw new Error(`label "${text}": ${why}`) }
  // `\\mathbf{` or `\\mathit{` at `i`: 'b', 'i', or undefined
  const startsBold = (i) => (chars[i] === '\\' ? { '\\mathbf{': 'b', '\\mathit{': 'i' }[chars.slice(i, i + 8).join('')] : undefined)
  // read a bold or italic run to its closing brace from `i`; the index after it
  const bold = (i, script, kind) => {
    const name = kind === 'i' ? '\\mathit' : '\\mathbf'
    let j = i, s = ''
    while (j < chars.length && chars[j] !== '}') s += chars[j++]
    if (j >= chars.length) fail(`${name}{ is never closed`)
    if (!s) fail(`${name}{} is empty`)
    put(s, script, kind === 'b', kind === 'i')
    return j + 1
  }
  let i = 0
  while (i < chars.length) {
    const ch = chars[i], next = chars[i + 1]
    if (startsBold(i)) { i = bold(i + 8, 0, startsBold(i)); continue }
    const script = ch === '_' ? 1 : ch === '^' ? -1 : 0
    if (script && next === '{') {
      let j = i + 2, closed = false, any = false
      while (j < chars.length) {
        if (chars[j] === '}') { closed = true; j++; break }
        any = true
        if (startsBold(j)) j = bold(j + 8, script, startsBold(j))
        else put(chars[j++], script, false)
      }
      if (!closed) fail(`${ch}{ is never closed`)
      if (!any) fail(`${ch}{} is empty`)
      i = j
      continue
    }
    if (script === 1 && next !== undefined && ONE.test(next)) { put(next, 1, false); i += 2; continue }
    put(ch, 0, false)
    i++
  }
  return runs
}

/** Throw on a label whose marks do not close or enclose nothing. */
export function assertLabelMarkup(text) {
  if (hasLabelMarkup(text)) labelRuns(text, { strict: true })
}

/**
 * How far a label's scripts reach past its own line, as `[ascent, descent]`
 * in em of the label's size, given the plain line's two numbers. A label
 * with no script returns them unchanged.
 */
export function scriptReach(text, ascent, descent) {
  if (!hasLabelMarkup(text)) return [ascent, descent]
  let up = ascent, down = descent
  for (const { script } of labelRuns(text)) {
    if (script === 1) down = Math.max(down, SUB_SHIFT + descent * SCRIPT_SCALE)
    if (script === -1) up = Math.max(up, -SUP_SHIFT + ascent * SCRIPT_SCALE)
  }
  return [up, down]
}

/**
 * The italic correction, in em of the label's size. A slanted letter with
 * ink at the top of its right side — a capital, d, f, i, j, k, l, t — leans
 * into what follows it: the raised 2 of an italic t² touched the t, and the
 * upright `)` after an italic t touched its crossbar (3.4's first figure).
 * So that much room is set before a superscript, and before an upright run
 * that starts at once on the same line. A letter no taller than an x (m, v,
 * x, θ) needs none, nor does a subscript, which sits below the lean.
 */
export const ITALIC_SUP_GAP = 0.1
export const ITALIC_UPRIGHT_GAP = 0.08
const LEANS = /[A-Zdfijklt]$/

/**
 * The gap before each run of `runs`, in em of the label's size (0 for most).
 * `italic` is the label's own style: a run is slanted when it is `\mathit`,
 * or the label is italic and the run is not `\mathbf`.
 */
export function runGaps(runs, italic = false) {
  const slanted = (run) => run.italic || (italic && !run.bold)
  return runs.map((run, k) => {
    const prev = runs[k - 1]
    if (!prev || !slanted(prev) || !LEANS.test(prev.text)) return 0
    if (run.script === -1 && prev.script === 0) return ITALIC_SUP_GAP
    if (run.script === prev.script && !slanted(run) && !/^[\s\u00a0]/.test(run.text)) return ITALIC_UPRIGHT_GAP
    return 0
  })
}

const num = (v) => String(+v.toFixed(2))

/**
 * The children of a `<text>` element whose label holds a mark: `[{ text,
 * attrs }]`, `attrs` null for characters that stand directly in the element
 * and otherwise a `<tspan>`'s — a script's own `fontSize`, `dy` wherever the
 * baseline moves (down for a subscript, back up after it), and upright bold
 * for a `\mathbf` run, `dx` for the italic correction (`runGaps`; `italic`
 * is the label's own style). Sizes and shifts are user units computed from the
 * label's `fontSize`, so they scale with the font and with the figure.
 * `null` for a label with no mark: the caller writes its text as before.
 */
export function labelSpans(text, fontSize, { italic = false } = {}) {
  if (!hasLabelMarkup(text)) return null
  const size = Number(fontSize)
  let shift = 0
  const runs = labelRuns(text), gaps = runGaps(runs, italic)
  return runs.map((run, k) => {
    const target = run.script === 1 ? SUB_SHIFT : run.script === -1 ? SUP_SHIFT : 0
    const attrs = {}
    if (run.script) attrs.fontSize = num(size * SCRIPT_SCALE)
    if (gaps[k]) attrs.dx = num(gaps[k] * size)
    if (target !== shift) attrs.dy = num((target - shift) * size)
    if (run.bold) { attrs.fontWeight = 'bold'; attrs.fontStyle = 'normal' }
    if (run.italic) attrs.fontStyle = 'italic'
    shift = target
    return { text: run.text, attrs: Object.keys(attrs).length ? attrs : null }
  })
}
