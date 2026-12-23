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
 *   _{…}^{…}      a subscript and a superscript with nothing between them stand
 *                 one over the other (`x_{ij}^{*}`), in either order
 *   \mathbf{…}    an upright bold run, in the label or inside a script
 *                 (`a_{\mathbf{T}}`); in JSON the backslash is doubled
 *   \mathit{…}    an italic run in an upright label, the same way: a
 *                 variable among words and units (`\mathit{v} = 600 ft/sec`,
 *                 `\mathit{m}\mathbf{g}`)
 *   \frac{…}{…}    a stacked fraction (4.5's tree diagrams label every branch
 *                 ∂z/∂x): two small labels, each with the marks above, one
 *                 over the other with a bar between them
 *
 * In a label set italic whole only the letters slant (`cutUpright`), in the
 * base and in the scripts.
 *
 * Every other character — an underscore before a space, a set's braces — is
 * itself, so a label with none of these marks is drawn exactly as before.
 * A script does not nest: inside the braces `_` and `^` are characters. Nor
 * does a fraction: it stands on the label's own line, never inside a script,
 * a bold or italic run, or another fraction (an error, never raw TeX).
 *
 * figure-svg.mjs draws the runs as `<tspan>`s and text-metrics.mjs measures
 * them, from the same three numbers. The two modules import each other, for
 * calls only: nothing here runs a metric while it loads.
 */

import { advanceUnits } from './text-metrics.mjs'

/** A script's font size, as a fraction of its label's. */
export const SCRIPT_SCALE = 0.75
/** Baseline shifts in em of the LABEL's size, y down: a subscript, a superscript. */
export const SUB_SHIFT = 0.25
export const SUP_SHIFT = -0.38
/** Arial Bold's advances run about 5% wider than the regular cut's. */
export const BOLD_WIDTH = 1.05

/**
 * A fraction's size and geometry. FRAC_SCALE is the size of the numerator and
 * the denominator as a fraction of the label's: larger than a script's,
 * because a derivative IS the label and must stay legible. The rest is in em
 * of the LABEL's size: the bar's height over the baseline (the middle of `=`
 * and `−`, so `z = \frac{a}{b}` lines up), its thickness, the clear space
 * above and below it, how far it overhangs the wider part at each end, and
 * the space outside it (two fractions side by side do not share a bar).
 */
export const FRAC_SCALE = 0.9
export const FRAC_AXIS = 0.33
export const FRAC_BAR = 0.06
export const FRAC_GAP = 0.08
export const FRAC_OVERHANG = 0.06
export const FRAC_SIDE = 0.12
// what a line of type inks over and under its baseline, in em: the parts are
// set clear of the bar by these, whatever margins a caller measures with
const INK_UP = 0.72, INK_DOWN = 0.2

const FRAC = '\\frac{'
const MARK = /_(?=[\p{L}\p{N}{])|\^(?=\{)|\\math(?:bf|it)\{|\\frac\{/u
const ONE = /^[\p{L}\p{N}]$/u

/** Does `text` hold a mark this module reads? */
export const hasLabelMarkup = (text) => MARK.test(String(text))

/** Does `text` hold a stacked fraction? */
export const hasFraction = (text) => String(text).includes(FRAC)

/**
 * A label cut at its fractions, in order: `[{ text } | { num, den }]`, each
 * string a label with the other marks still in it. An unclosed brace runs to
 * the end of the string; `strict` throws instead, and on an empty part, a
 * missing denominator, or a fraction inside another mark.
 */
export function splitFractions(text, { strict = false } = {}) {
  const s = String(text)
  const parts = []
  const fail = (why) => { if (strict) throw new Error(`label "${text}": ${why}`) }
  /** the braced group opening at `i`: its inside and the index after it */
  const group = (i) => {
    let depth = 0
    for (let j = i; j < s.length; j++) {
      if (s[j] === '{') depth++
      else if (s[j] === '}' && --depth === 0) return [s.slice(i + 1, j), j + 1]
    }
    fail('\\frac{ is never closed')
    return [s.slice(i + 1), s.length]
  }
  let i = 0
  for (;;) {
    const k = s.indexOf(FRAC, i)
    const line = s.slice(i, k < 0 ? s.length : k)
    if (line) parts.push({ text: line })
    if (k < 0) return parts
    if (/(?:[_^]|\\math(?:bf|it))\{[^}]*$/.test(line)) fail('a \\frac stands on the label\'s own line, not inside a script or a \\mathbf or \\mathit run — mark the numerator and the denominator instead')
    const [num, afterNum] = group(k + FRAC.length - 1)
    let den = ''
    i = afterNum
    if (s[afterNum] === '{') [den, i] = group(afterNum)
    else fail('\\frac{…} needs a denominator at once after it, \\frac{a}{b}')
    if (!num.trim() || !den.trim()) fail('\\frac has an empty numerator or denominator')
    if (hasFraction(num) || hasFraction(den)) fail('a \\frac does not nest')
    parts.push({ num, den })
  }
}

/**
 * Where a fraction's two baselines stand, in em of the label's size, y DOWN
 * from the label's own baseline: `[numerator, denominator]`. A script in
 * either part moves that part away from the bar.
 */
export function fractionBaselines({ num, den }) {
  const half = FRAC_BAR / 2 + FRAC_GAP
  return [
    -(FRAC_AXIS + half + FRAC_SCALE * scriptReach(num, INK_UP, INK_DOWN)[1]),
    -FRAC_AXIS + half + FRAC_SCALE * scriptReach(den, INK_UP, INK_DOWN)[0],
  ]
}

/**
 * How far to move a label placed ABOVE a point (`dir` < 0) or BELOW one
 * (`dir` > 0) so that its fraction clears the point as a plain line would,
 * in em, y down. 0 for a label beside its point, and for one with no fraction.
 */
export function fractionShift(text, dir) {
  if (!dir || !hasFraction(text)) return 0
  const [up, down] = scriptReach(text, INK_UP, INK_DOWN)
  return dir < 0 ? INK_DOWN - down : up - INK_UP
}

/**
 * The runs of a label with no fraction in it (`splitFractions` cuts them out), in order: `[{ text, script, bold, italic }]`, `script` 0 on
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
  if (!hasLabelMarkup(text)) return
  for (const part of splitFractions(text, { strict: true })) {
    for (const line of part.num === undefined ? [part.text] : [part.num, part.den]) labelRuns(line, { strict: true })
  }
}

/**
 * How far a label's scripts reach past its own line, as `[ascent, descent]`
 * in em of the label's size, given the plain line's two numbers. A label
 * with no script or fraction returns them unchanged.
 */
export function scriptReach(text, ascent, descent) {
  if (!hasLabelMarkup(text)) return [ascent, descent]
  let up = ascent, down = descent
  if (hasFraction(text)) {
    for (const part of splitFractions(text)) {
      if (part.num === undefined) {
        const [u, d] = scriptReach(part.text, ascent, descent)
        up = Math.max(up, u); down = Math.max(down, d)
      } else {
        const [numY, denY] = fractionBaselines(part)
        up = Math.max(up, -numY + FRAC_SCALE * scriptReach(part.num, ascent, descent)[0])
        down = Math.max(down, denY + FRAC_SCALE * scriptReach(part.den, ascent, descent)[1])
      }
    }
    return [up, down]
  }
  for (const { script } of labelRuns(text)) {
    if (script === 1) down = Math.max(down, SUB_SHIFT + descent * SCRIPT_SCALE)
    if (script === -1) up = Math.max(up, -SUP_SHIFT + ascent * SCRIPT_SCALE)
  }
  return [up, down]
}

/**
 * The italic correction, in em of the label's size. A slanted letter leans
 * into what follows it: the raised 2 of an italic t² touched the t, and the
 * upright `)` after an italic t touched its crossbar (3.4's first figure).
 * So room is set
 *   - before a superscript, after ANY slanted letter, digit, or closing
 *     bracket. A raised 2 starts 0.38 em up and an x reaches 0.52, so a small
 *     letter meets it too: Helvetica's ink stands 0.006 em from an italic x
 *     and 0.01 em inside a y (measured; 4.5's implicit curves). Until
 *     December 22, 2026 only the leaning letters below had this;
 *   - before a Unicode superscript (`x²`), which carries some room of its own
 *     (0.05 em when slanted with its letter, next to none when upright, as in
 *     `\mathit{x}²`) and gets the rest;
 *   - before an upright run that starts at once on the same line, after a
 *     letter with ink at the top of its right side: a capital, d, f, i, j, k,
 *     l, t. A letter no taller than an x needs none there.
 * A subscript sits below the lean and needs none.
 */
export const ITALIC_SUP_GAP = 0.1
export const ITALIC_UPRIGHT_GAP = 0.08
/** The same before a superscript after a letter that does not lean: x, y, v, θ, a digit, a bracket. */
export const ITALIC_LOW_SUP_GAP = 0.13
/** Before a Unicode superscript after a slanted letter: a slanted one (`x²` in one run), and an upright one, which stands closer. */
export const ITALIC_RAISED_GAP = 0.05
export const ITALIC_UPRIGHT_RAISED_GAP = 0.13
/** Before an upright prime, star, or slash after a slanted letter that does not lean: x′, x*, π/2. */
export const ITALIC_PRIME_GAP = 0.05
const PRIME = /^['’′″‴*∗/]/
/** What an italic label's leaning letter would touch: a tall upright character. An operator, a comma, and a lowered digit stand clear of the lean. */
const MEETS_LEAN = /^[\p{L}0-9()[\]{}|!?]/u
/** Does a slanted `text` end in a letter that leans into what follows it? */
export const leans = (text) => LEANS.test(String(text))
const LEANS = /[A-Zdfijklt]$/
const TAKES_POWER = /[\p{L}\p{N})\]]$/u
const RAISED = '⁰¹²³⁴-⁾ⁿ'
const STARTS_RAISED = new RegExp(`^[${RAISED}]`)
const POWER = new RegExp(`(?<=[\\p{L}\\p{N})\\]])(?<![${RAISED}])(?=[${RAISED}])`, 'u')

/**
 * What slants in an italic label, as in set mathematics (December 23, 2026):
 * the letters, small Greek and `∂` with them. Everything else stands upright —
 * numbers, capital Greek, brackets, bars, operators and relation signs,
 * commas, primes — and so does the name of a function (`FUNCTION_NAMES`). A
 * plain word slants: the engine cannot tell one from a product (`Cost`, `xSF`,
 * `PQ`), and keeps its apostrophe and its hyphen with it. A `\mathit` run is
 * the author's word and slants whole.
 */
const FUNCTION_NAMES = 'arcsin|arccos|arctan|sinh|cosh|tanh|sin|cos|tan|cot|sec|csc|ln|log|exp|lim|max|min|det|curl|div'
// a word of our list with no Latin letter against it; else a letter with its accents; else, inside a word, ' ’ ‐ ‑
const TOKEN = new RegExp(`(?<name>(?<![A-Za-z])(?:${FUNCTION_NAMES})(?![A-Za-z]))|(?<slant>(?:(?![\\u0391-\\u03A9])\\p{L}|∂)\\p{M}*|(?<=[A-Za-z]{2})['’‐‑](?=[A-Za-z]))|(?<space>\\s)|(?<other>[^])`, 'gu')

/** a run of an italic label cut into its slanted and its upright stretches; a space goes with what stands before it */
function cutUpright(run) {
  const out = []
  let lead = ''
  for (const { 0: text, groups } of run.text.matchAll(TOKEN)) {
    const last = out.at(-1)
    if (groups.space) { if (last) last.text += text; else lead += text; continue }
    const upright = !groups.slant
    if (last && !!last.upright === upright) last.text += text
    else out.push({ ...run, text: lead + text, ...(upright ? { upright } : {}) })
    lead = ''
  }
  return out.length ? out : [run]
}
const UPRIGHT = { test: (text) => cutUpright({ text }).some((run) => run.upright) }

/** Is `text` drawn as runs: does it hold a mark, or an italic label's `xⁿ`, or anything that stands upright in one? */
export const hasLabelRuns = (text, italic = false) => hasLabelMarkup(text) || (italic && (UPRIGHT.test(String(text)) || POWER.test(String(text))))

/** is a run slanted, in a label whose own style is `italic`? */
const isSlanted = (run, italic) => run.italic || (italic && !run.bold && !run.upright)

/**
 * `labelRuns` as they are drawn: a slanted run is cut before each Unicode
 * superscript, where the correction goes, and of two stacked scripts the
 * subscript comes first, whichever was written first. The first script starts
 * where the base really ends; the second is brought back by the first one's
 * width in our table. A subscript is letters and digits of the figure font,
 * whose widths are known; a star or a dagger may come from any fallback font,
 * and a `∗` (U+2217) drawn first, narrower than its entry, pulled `ij` into
 * the θ (Volume 3, 5.3).
 */
export function styledRuns(text, italic = false) {
  const runs = labelRuns(text)
  for (let k = 0; k < runs.length; k++) {
    if (runs[k].script !== -1) continue
    let sub = k, end = k
    while (runs[sub]?.script === -1) sub++
    for (end = sub; runs[end]?.script === 1;) end++
    if (end > sub) runs.splice(k, end - k, ...runs.slice(sub, end), ...runs.slice(k, sub))
    k = end - 1
  }
  const cut = italic ? runs.flatMap((run) => (run.italic || run.bold ? [run] : cutUpright(run))) : runs
  return cut.flatMap((run) => (isSlanted(run, italic)
    ? run.text.split(new RegExp(POWER, 'gu')).map((t) => ({ ...run, text: t })) : [run]))
}

/**
 * The gap before each run of `runs`, in em of the label's size (0 for most;
 * negative before the second of two stacked scripts), and, where a wider first
 * script outlasts a second that ends the label, one gap more, after the last run.
 * `italic` is the label's own style: a run is slanted when it is `\mathit`,
 * or the label is italic and the run is neither `\mathbf` nor one of the
 * upright stretches `cutUpright` finds.
 */
export function runGaps(runs, italic = false) {
  const slanted = (run) => isSlanted(run, italic)
  const gap = (run, prev) => {
    if (!prev || !slanted(prev)) return 0
    if (run.script === -1 && prev.script === 0) return LEANS.test(prev.text) ? ITALIC_SUP_GAP : TAKES_POWER.test(prev.text) ? ITALIC_LOW_SUP_GAP : 0
    if (run.script === prev.script && TAKES_POWER.test(prev.text) && STARTS_RAISED.test(run.text)) return slanted(run) ? ITALIC_RAISED_GAP : ITALIC_UPRIGHT_RAISED_GAP
    if (run.upright && run.script === prev.script && PRIME.test(run.text)) return LEANS.test(prev.text) || prev.text.endsWith('π') ? ITALIC_SUP_GAP : TAKES_POWER.test(prev.text) ? ITALIC_PRIME_GAP : 0
    if (!LEANS.test(prev.text) || (run.upright && !MEETS_LEAN.test(run.text))) return 0
    if (run.script === prev.script && !slanted(run) && !/^[\s\u00a0]/.test(run.text)) return ITALIC_UPRIGHT_GAP
    return 0
  }
  const gaps = runs.map((run, k) => gap(run, runs[k - 1]))
  // two scripts on one base, the subscript first (`styledRuns`): the superscript
  // starts over it, with its italic correction, and what follows starts after the wider (past the last run: a gap of its own)
  const width = (from, to) => { let w = 0; for (let k = from; k < to; k++) w += (k > from ? gaps[k] : 0) + (advanceUnits(runs[k].text) / 1000) * SCRIPT_SCALE * (runs[k].bold ? BOLD_WIDTH : 1); return w }
  const groupEnd = (k) => { let j = k; while (runs[j]?.script === runs[k].script) j++; return j }
  for (let k = 0; k < runs.length; k++) {
    if (runs[k].script !== 1) continue
    const second = groupEnd(k)
    if (runs[second]?.script !== -1) { k = second - 1; continue }
    const end = groupEnd(second)
    const first = width(k, second), next = width(second, end)
    const lean = k ? gap(runs[second], runs[k - 1]) : 0
    gaps[second] = lean - first
    const rest = first - lean - next
    if (rest > 0) gaps[end] = (gaps[end] ?? 0) + rest
    k = end - 1
  }
  return gaps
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
  if (!hasLabelRuns(text, italic)) return null
  const size = Number(fontSize)
  let shift = 0
  const runs = styledRuns(text, italic), gaps = runGaps(runs, italic)
  return runs.map((run, k) => {
    const target = run.script === 1 ? SUB_SHIFT : run.script === -1 ? SUP_SHIFT : 0
    const attrs = {}
    if (run.script) attrs.fontSize = num(size * SCRIPT_SCALE)
    if (gaps[k]) attrs.dx = num(gaps[k] * size)
    if (target !== shift) attrs.dy = num((target - shift) * size)
    if (run.bold) { attrs.fontWeight = 'bold'; attrs.fontStyle = 'normal' }
    if (run.italic) attrs.fontStyle = 'italic'
    else if (run.upright) attrs.fontStyle = 'normal'
    shift = target
    return { text: run.text, attrs: Object.keys(attrs).length ? attrs : null }
  })
}
