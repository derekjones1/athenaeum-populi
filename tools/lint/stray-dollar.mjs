/**
 * A stray `$`: a paragraph of body prose holding an odd number of unescaped
 * single `$` math delimiters, or a `question=` / `hint=` / `answerDisplay=`
 * value holding one nothing closes. Hugo's KaTeX pass refuses the page; the
 * mechanical lints and `verify-section` read every span that IS closed and
 * passed it (Calculus Volume 1, Chapter 5's footer, "…are not asked;$
 * exercises with several asks…", December 20, 2026).
 *
 * Read as the build reads it: code spans and fences, HTML comments, the
 * frontmatter, every `{{< … >}}` tag (its attribute values are read on their
 * own, below), a spec figure's JSON, and `$$…$$` display blocks are blanked
 * first, and `\$` (money) is no delimiter. A paragraph is a run of lines
 * between blank lines or shortcode tags.
 */
import { blankPreservingOffsets, hasUnpairedDollar, maskCode, shortcodes, SHORTCODE_PARAMS } from '../lib/content.mjs';

/** The params whose values carry prose math a reader sees. */
export const STRAY_DOLLAR_PARAMS = ['question', 'hint', 'answerDisplay'];

/** `[{ index, excerpt, count?, param? }]`, one per paragraph or param value with a stray `$`. */
export function strayDollarHits(src) {
  const hits = [];
  let text = maskCode(src, { svg: true }).replace(/<!--[\s\S]*?-->/g, blankPreservingOffsets);
  text = text.replace(/^---\n[\s\S]*?\n---(?=\n|$)/, blankPreservingOffsets);

  for (const name of Object.keys(SHORTCODE_PARAMS)) {
    for (const { params, index } of shortcodes(text, name)) {
      for (const param of STRAY_DOLLAR_PARAMS) {
        const value = params[param];
        if (value != null && hasUnpairedDollar(value)) hits.push({ index, param: `${name} ${param}`, excerpt: value.slice(0, 70) });
      }
    }
  }

  text = text
    .replace(/\{\{<\s*apfigure\b[\s\S]*?\{\{<\s*\/apfigure\s*>\}\}/g, blankPreservingOffsets)
    // A tag ends a paragraph: blanked, offsets kept, opening on a blank line.
    .replace(/\{\{<[\s\S]*?>\}\}/g, (tag) => `\n\n${blankPreservingOffsets(tag.slice(2))}`)
    .replaceAll('\\$', '  ')
    .replace(/\$\$[\s\S]+?\$\$/g, blankPreservingOffsets);

  const paragraph = /(?:^|\n[ \t]*\n)([\s\S]*?)(?=\n[ \t]*\n|$)/g;
  for (const m of text.matchAll(paragraph)) {
    const body = m[1];
    const count = (body.match(/\$/g) || []).length;
    if (count % 2 === 0) continue;
    // Which `$` is the stray, pairing cannot tell ("asked;$ … $x$" pairs the
    // stray with x's opener): the hit is the paragraph, with its count.
    const start = m.index + m[0].length - body.length;
    const lead = body.search(/\S/);
    const at = start + Math.max(lead, 0);
    hits.push({ index: at, count, excerpt: src.slice(at, start + body.length).replace(/\s+/g, ' ').slice(0, 80) });
  }
  return hits.sort((a, b) => a.index - b.index);
}
