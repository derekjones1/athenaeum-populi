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
 */

const CHECKS_SPLIT = /^[ \t]*===CHECKS===[ \t]*$/m;

/* ---------------------------------------------------------------------------
 * 1. A `===CHECKS===` rubric clause holds no Markdown emphasis (19.1's line
 * 131 and ten 19.2 lines printed `*cis*` and `(*s*)`). The selfcheck
 * shortcode prints each clause as plain text inside its checkbox label —
 * the model answer above the line is markdownified, the clauses are not —
 * so `*cis*` reaches the learner with its asterisks. Read: `*x*`, `**x**`,
 * and `_x_` (an underscore at a word's edge) outside a `$…$` span; a lone
 * asterisk between spaces ("4 * 5") and an underscore inside a word (K_sp)
 * are no emphasis. Life-sciences rubrics carry italic genus names in the
 * same form (`*E. coli*`, 31 clauses measured December 10, 2026); this lint
 * reads Chemistry pages only, and those clauses are reported, not ruled.
 */
const EMPHASIS = /(?<![\\*\w])\*\*(?!\s)[^*\n]+?(?<!\s)\*\*(?!\*)|(?<![\\*\w])\*(?![\s*])[^*\n]*?(?<![\s*\\])\*(?![*\w])|(?<![\\\w])_(?![\s_])[^_\n]*?(?<![\s_])_(?!\w)/;
const withoutMath = (line) => line.replace(/\$\$[\s\S]*?\$\$|\$[^$\n]*\$/g, (m) => ' '.repeat(m.length));
export function rubricEmphasis(text, items) {
  const src = String(text);
  const hits = [];
  for (const item of items) {
    if (item.kind !== 'selfcheck') continue;
    const inner = String(item.inner ?? '');
    const split = CHECKS_SPLIT.exec(inner);
    if (!split) continue;
    const innerAt = src.indexOf(inner, item.index);
    let at = (innerAt === -1 ? item.index : innerAt) + split.index + split[0].length;
    for (const raw of inner.slice(split.index + split[0].length).split('\n')) {
      const clause = raw.trim();
      if (clause && EMPHASIS.test(withoutMath(clause))) {
        hits.push({ index: innerAt === -1 ? item.index : at + raw.indexOf(clause), message: `selfcheck: the rubric clause "${clause.slice(0, 80)}" holds Markdown emphasis — a checkpoint renders as plain text and prints the asterisks; write the clause without it ("the two chloride ligands are cis", "NaCl(s)")` });
      }
      at += raw.length + 1;
    }
  }
  return hits;
}

/* ---------------------------------------------------------------------------
 * 2. A `*Source note:*` paragraph does not stand between a paragraph that
 * introduces a figure ("shown in the figure below", "Examples are shown
 * below") and that figure (19.2's two PubChem notes): the reader is sent to
 * the figure and meets the note; the note goes after the figure. Read: a
 * prose paragraph (no shortcode, table, or display) that says "below" of a
 * figure or of what is shown, then the note, then a `mediafigure`.
 */
const INTRODUCES_BELOW = /\b(?:shown|seen|illustrated|pictured|depicted|drawn|given)\s+(?:in\s+the\s+(?:figure|diagram|image|photo(?:graph)?|drawing)s?\s+)?below\b|\b(?:figure|diagram|image|photo(?:graph)?|drawing)s?\s+below\b/i;
export function sourceNoteBeforeIntroducedFigure(text) {
  const src = String(text);
  const blocks = [...src.matchAll(/[^\n]+(?:\n(?!\s*\n)[^\n]*)*/g)];
  const hits = [];
  for (let i = 1; i < blocks.length - 1; i += 1) {
    if (!/^\*Source note:?\*/.test(blocks[i][0])) continue;
    if (!/^\{\{<\s*mediafigure\b/.test(blocks[i + 1][0])) continue;
    const prev = blocks[i - 1][0];
    if (/^\s*(?:\{\{|\||\$\$|#|<)/.test(prev) || /[>%]\}\}\s*$/.test(prev)) continue;
    if (!INTRODUCES_BELOW.test(prev)) continue;
    hits.push({ index: blocks[i].index, message: 'the Source note stands between the paragraph that introduces the figure below and the figure — move the note after the figure, where the reader arrives once the figure is read' });
  }
  return hits;
}

export const CH19_LINTS = Object.freeze({
  'rubric-emphasis': rubricEmphasis,
  'source-note-before-introduced-figure': sourceNoteBeforeIntroducedFigure,
});

/**
 * The lints lints-leaks.mjs runs on a Chemistry page. Measured December 10,
 * 2026 on every Chemistry page:
 *   rubric-emphasis — 2 hits, 13.3:254 ("AgCl(*s*)") and 13.4:568 ("1 *M*");
 *     19.1 and 19.2 were fixed before the lint was written. Off until the two
 *     clauses are rewritten (no page under content/ was edited with it).
 *   source-note-before-introduced-figure — 0 hits (19.2's two notes stand
 *     after their figures). On as written.
 * A lint goes on by adding its name to this list.
 */
export const CH19_LINTS_ON = Object.freeze(['source-note-before-introduced-figure']);
