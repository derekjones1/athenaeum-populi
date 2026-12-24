/**
 * A word hyphen typed as ASCII `-` in a drawn figure label. The engine's
 * `mathMinus` (assets/js/lib/math/graph-core.mjs) prints every ASCII `-` in a
 * drawn label as the minus sign U+2212, so "x-axis" renders as "x−axis". The
 * engine cannot tell a word hyphen from a subtraction ("R-h", "b-a" are real
 * minus signs), so the author says which: the Unicode hyphen U+2010 (‐) for a
 * word, `-` or U+2212 (−) for a minus (docs/subjects/math.md, "Static
 * figures"; Calculus Volume 1, Chapter 6, December 20, 2026).
 *
 * A hit is an ASCII hyphen directly between a letter and a run of two or more
 * letters — `x-axis`, `xy-plane`, `Three-dimensional` — in a string the engine
 * draws through `mathMinus`: `text` (texts[], signs[], a label object),
 * `label` (points, lines, segments, marks, stops, annotations, rows),
 * `caption`, `title`, and the `edgeLabels` / `vertexLabels` arrays. `ariaLabel`
 * is read by a screen reader, never drawn, and is exempt; so are the axis
 * letters `xLabel` / `yLabel`, which the engine draws verbatim.
 *
 * Specs are read from `apfigure` bodies and from the options of a
 * `multiplechoice mode="graph"`.
 */
import { blankPreservingOffsets, maskCode, shortcodes } from '../lib/content.mjs';

/** The pages the lint is an error on; add another by its path. */
export const FIGURE_HYPHEN_SCOPES = ['content/math/', 'content/physical-sciences/physics-'];
export const figureHyphenInScope = (filename) => FIGURE_HYPHEN_SCOPES.some((scope) => String(filename ?? '').replace(/\\/g, '/').includes(scope));

/** Spec keys whose string value the engine draws through `mathMinus`. */
export const DRAWN_KEYS = Object.freeze(new Set(['text', 'label', 'caption', 'title']));
/** Spec keys whose array of strings the engine draws through `mathMinus`. */
export const DRAWN_ARRAY_KEYS = Object.freeze(new Set(['edgeLabels', 'vertexLabels']));

const WORD_HYPHEN = /[A-Za-z]*[A-Za-z]-[A-Za-z]{2,}/g;

/** The hyphenated words in `text` whose ASCII hyphen would print as a minus. */
export function wordHyphens(text) {
  return [...String(text ?? '').matchAll(WORD_HYPHEN)].map((m) => m[0]);
}

/** Every drawn label string in a parsed spec, depth first. */
export function drawnStrings(spec) {
  const out = [];
  const walk = (node) => {
    if (Array.isArray(node)) { node.forEach(walk); return; }
    if (!node || typeof node !== 'object') return;
    for (const [key, value] of Object.entries(node)) {
      if (typeof value === 'string') {
        if (DRAWN_KEYS.has(key)) out.push(value);
      } else if (DRAWN_ARRAY_KEYS.has(key) && Array.isArray(value)) {
        for (const v of value) if (typeof v === 'string') out.push(v);
      } else {
        walk(value);
      }
    }
  };
  walk(spec);
  return out;
}

/** `[{ index, text, word }]`, one per hyphenated word in a drawn label. */
export function figureHyphenHits(src) {
  const text = maskCode(src).replace(/<!--[\s\S]*?-->/g, blankPreservingOffsets);
  const bodies = [];
  for (const { inner, index, open, openIndex, closed } of shortcodes(text, 'apfigure')) {
    if (closed) bodies.push({ body: inner, start: openIndex + open.length + 3, index });
  }
  for (const { params, inner, index, open, openIndex, closed } of shortcodes(text, 'multiplechoice')) {
    if (!closed || params.mode !== 'graph') continue;
    let start = openIndex + open.length + 3;
    for (const opt of inner.split('===OPT===')) {
      bodies.push({ body: opt, start, index });
      start += opt.length + '===OPT==='.length;
    }
  }
  const hits = [];
  for (const { body, start, index } of bodies) {
    const raw = body.trim();
    if (!raw.startsWith('{')) continue;
    let spec;
    try { spec = JSON.parse(raw); } catch { continue; } // lints.mjs names bad JSON
    for (const label of drawnStrings(spec)) {
      const words = wordHyphens(label);
      if (!words.length) continue;
      // Report on the line the label is typed on when its JSON spelling is found.
      const at = body.indexOf(JSON.stringify(label));
      for (const word of words) hits.push({ index: at >= 0 ? start + at : index, text: label, word });
    }
  }
  return hits.sort((a, b) => a.index - b.index);
}
