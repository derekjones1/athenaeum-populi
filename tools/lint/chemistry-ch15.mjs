/**
 * The lints the 15.1 and 15.2 readings asked for (December 1, 2026), each
 * `(text, items) → [{ index, message }]`; `CH15_LINTS` names each, and
 * `CH15_LINTS_ON` the ones on. A lint is on only where the whole book was
 * measured clean, or its hits were on the pages being written; the counts
 * are recorded below each.
 */

/*
 * 1. HTML `<sub>` inside a text-in's question. A text-in question is prose
 *    that takes no math; a constant there is written plainly, as 13.2's
 *    stems write "Kc" ("Write it as Kc."), never `K<sub>sp</sub>`.
 */
export function subInTextinQuestion(text, items) {
  return items.filter((item) => item.kind === 'textin' && /<sub>/i.test(String(item.params.question ?? '')))
    .map((item) => ({ index: item.index, message: 'textin: its question holds an HTML <sub> — a text-in question is plain prose: write the symbol plainly, its subscript on the line ("Kc", "v0")' }));
}

/*
 * 2. A self-check's question that does not end as a sentence ends: a stem
 *    closes with ".", "?", "!", or a closing parenthesis or quotation after
 *    one.
 */
export function selfcheckQuestionUnpunctuated(text, items) {
  return items.filter((item) => item.kind === 'selfcheck' && !/[.?!:][)”’"*]*\s*$|\)\s*$/.test(String(item.params.question ?? '').trim()))
    .map((item) => ({ index: item.index, message: 'selfcheck: its question does not end in sentence punctuation — close the stem with ".", "?", or "!"' }));
}

/*
 * 3. An exponent in math that is not braced: `10^-6`, `10^23` — KaTeX sets
 *    only the first character as the exponent ("10⁻6"). Read in every `$…$`
 *    and `$$…$$` span of the page.
 */
export function unbracedExponent(text) {
  const hits = [];
  for (const span of String(text).matchAll(/\$\$[\s\S]*?\$\$|\$[^$\n]+\$/g)) {
    for (const power of span[0].matchAll(/\^(?:-?\d{2,}|-[0-9A-Za-z])/g)) {
      hits.push({ index: span.index + power.index, message: `math exponent "${power[0]}" is not braced — KaTeX raises only its first character: write ^{${power[0].slice(1)}}` });
    }
  }
  return hits;
}

/*
 * 4. A concentration keyed `last-digit:0` that goes through K_w (14.00):
 *    the stem GIVES a pH ("a pH of 11.45", "whose pH is 6.52") and the
 *    closing asks [OH⁻], or it gives a pOH and the closing asks [H₃O⁺]. The
 *    subtraction from 14.00 adds its own rounding, so such a key declares
 *    `last-digit:1` (15.1's printed 15(d) and 17(d), ruled December 1, 2026).
 *    A concentration read straight from its own logarithm (pH → [H₃O⁺],
 *    pOH → [OH⁻]) uses no K_w and keeps `last-digit:0` (ruled the same day).
 */
const GIVEN_LOG = (name) => new RegExp(`\\b${name}\\s*(?:of|is|was|=)\\s*[−–-]?\\d+\\.\\d`);
export function concentrationFromLogarithmExact(text, items) {
  return items.filter((item) => {
    if (item.kind !== 'fillin') return false;
    const question = String(item.params.question ?? '');
    const closing = question.split(/(?<=[.?!])\s+/).pop();
    const form = String(item.params.answerForm ?? '');
    if (!/\bsig-figs:/.test(form) || !/\blast-digit:0\b/.test(form) || !/\bin mol\/L\b|\bconcentration\b/.test(closing)) return false;
    const asksHydroxide = /\bhydroxide\b|\bOH⁻/.test(closing);
    const asksHydronium = /\bhydronium\b|\bH₃O⁺/.test(closing);
    return (asksHydroxide && GIVEN_LOG('pH').test(question)) || (asksHydronium && GIVEN_LOG('pOH').test(question));
  }).map((item) => ({ index: item.index, message: 'fillin: a concentration worked through K_w from the logarithm the stem gives (a pH to [OH⁻], a pOH to [H₃O⁺]) is keyed last-digit:1 — the subtraction from 14.00 adds its own rounding' }));
}

/*
 * 5. The site's own passthrough delimiters in an item's prose. `hugo.toml`
 *    passes `\[`…`\]` through as a display-math block and `\(`…`\)` as
 *    inline math, and a question, hint, or option goes through
 *    `markdownify`: a complex salt whose brackets are both escaped
 *    (`\[Ni(NH₃)₆\](NO₃)₂`, 15.3 as first written) is set as a centered
 *    block with its brackets gone and the stem split in three. No other
 *    gate reads it. One bracket escaped is enough to stop the Markdown link
 *    and renders inline: `\[Ni(NH₃)₆](NO₃)₂`.
 */
const withoutMath = (s) => String(s ?? '').replace(/\$\$[\s\S]*?\$\$|\$[^$\n]*\$/g, ' ');
const PASSTHROUGH = /\\\[[^\n]*?\\\]|\\\([^\n]*?\\\)/;
export function passthroughDelimiterInItem(text, items) {
  const hits = [];
  for (const item of items) {
    const fields = [['question', item.params?.question], ['hint', item.params?.hint], ['inner', item.inner]];
    for (const [name, value] of fields) {
      const match = PASSTHROUGH.exec(withoutMath(value));
      if (match) hits.push({ index: item.index, message: `${item.kind}: its ${name === 'inner' ? 'content' : name} holds ${JSON.stringify(match[0].slice(0, 30))} — a backslash-bracket pair is the site's math delimiter and renders as math: escape ONE bracket (\\[Ni(NH₃)₆](NO₃)₂)` });
    }
  }
  return hits;
}

export const CH15_LINTS = Object.freeze({
  'sub-in-textin-question': subInTextinQuestion,
  'selfcheck-question-unpunctuated': selfcheckQuestionUnpunctuated,
  'unbraced-exponent': unbracedExponent,
  'concentration-from-logarithm-exact': concentrationFromLogarithmExact,
  'passthrough-delimiter-in-item': passthroughDelimiterInItem,
});

/*
 * Measured December 1, 2026 on the whole Chemistry book (and every page of
 * content/ for unbraced-exponent): sub-in-textin-question 18 (16 on 15.1,
 * fixed by its author; 11.4's CS₂ K_b stem and 14.1's K_w recall stem,
 * written plain, "Kb", "Kw", as 13.2 writes "Kc"), then 0.
 * selfcheck-question-unpunctuated 1 (9.6's ideal-gas conditions, its last
 * part closed with "."), then 0. unbraced-exponent 0. concentration-from-
 * logarithm-exact 2 as first written (14.2's pH −1.07 and pH 6.52 items,
 * each a [H₃O⁺] read straight from its pH), narrowed the same day to a key
 * through K_w, then 0. All four on (a stricter check found in a book goes on
 * for that book). passthrough-delimiter-in-item (the 15.3 run): 1, the page
 * that taught it, fixed by its author, then 0; on.
 */
export const CH15_LINTS_ON = Object.freeze(['sub-in-textin-question', 'selfcheck-question-unpunctuated', 'unbraced-exponent', 'concentration-from-logarithm-exact', 'passthrough-delimiter-in-item']);
