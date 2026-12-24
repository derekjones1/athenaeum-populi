/**
 * Chemistry lints the chapter 19 lessons asked for (December 10, 2026). The
 * same shape as chemistry-ch18b.mjs: each is a function of one page's text
 * and its items (`kind`, `params`, `inner`, `index`), returning
 * `[{ index, message }]`. `CH19_LINTS` names each; `CH19_LINTS_ON` lists the
 * ones lints-leaks.mjs runs on a Chemistry page. A lint named in
 * `CH19_LINTS` and not in `CH19_LINTS_ON` is measured and awaits its sweep.
 *
 * Two lessons were weighed for a lint and left to the rule alone:
 *   - the conditional remainder after a yes/no choice (19.3's printed 45,
 *     whose added "Which isomers does it have?" stood in the open after a
 *     choice keyed yes). The leak is an ADDED question that presupposes the
 *     choice's answer; the source's own "If so, …" is carried whole by the
 *     rule that a choice keeps every sentence of its stem (4.2's tin(II)
 *     chloride item, 16.4's spontaneity item), and a page cannot tell an
 *     added sentence from the source's without the CNXML. The playbook's
 *     sentence ("A yes/no multiple-choice stem carries one question") and
 *     the author brief hold it.
 *   - the eager first figure of a chapter landing: chemistry-page.mjs's
 *     `first-figure-not-eager` was widened to read the landings instead.
 *
 * Retired the day it was written: `rubric-emphasis`, which refused `*cis*`
 * in a `===CHECKS===` clause while the selfcheck shortcode printed a clause
 * as plain text. The shortcode now renders a clause as inline Markdown
 * (Derek, December 10, 2026), so the asterisks are italics in every book,
 * and tools/build/audit-build.mjs holds what the rendering must not do.
 */

/* ---------------------------------------------------------------------------
 * A `*Source note:*` paragraph does not stand between a paragraph that
 * introduces a figure ("shown in the figure below", "Examples are shown
 * below") and that figure (19.2's two PubChem notes): the reader is sent to
 * the figure and meets the note; the note goes after the figure. Read: a
 * prose paragraph (no shortcode, table, or display) that says "below" of a
 * figure or of what is shown, then the note, then a `mediafigure`
 * or an `apfigure`, a redrawn graph (December 23, 2026, Physics 1 gate rulings).
 */
const INTRODUCES_BELOW = /\b(?:shown|seen|illustrated|pictured|depicted|drawn|given)\s+(?:in\s+the\s+(?:figure|diagram|image|photo(?:graph)?|drawing)s?\s+)?below\b|\b(?:figure|diagram|image|photo(?:graph)?|drawing)s?\s+below\b/i;
export function sourceNoteBeforeIntroducedFigure(text) {
  const src = String(text);
  const blocks = [...src.matchAll(/[^\n]+(?:\n(?!\s*\n)[^\n]*)*/g)];
  const hits = [];
  for (let i = 1; i < blocks.length - 1; i += 1) {
    if (!/^\*Source note:?\*/.test(blocks[i][0])) continue;
    if (!/^\{\{<\s*(?:media|ap)figure\b/.test(blocks[i + 1][0])) continue;
    const prev = blocks[i - 1][0];
    if (/^\s*(?:\{\{|\||\$\$|#|<)/.test(prev) || /[>%]\}\}\s*$/.test(prev)) continue;
    if (!INTRODUCES_BELOW.test(prev)) continue;
    hits.push({ index: blocks[i].index, message: 'the Source note stands between the paragraph that introduces the figure below and the figure — move the note after the figure, where the reader arrives once the figure is read' });
  }
  return hits;
}

export const CH19_LINTS = Object.freeze({
  'source-note-before-introduced-figure': sourceNoteBeforeIntroducedFigure,
});

/**
 * The lints lints-leaks.mjs runs on a Chemistry page. Measured December 10,
 * 2026 on every Chemistry page:
 *   source-note-before-introduced-figure — 0 hits (19.2's two notes stand
 *     after their figures). On as written.
 * A lint goes on by adding its name to this list.
 */
export const CH19_LINTS_ON = Object.freeze(['source-note-before-introduced-figure']);
