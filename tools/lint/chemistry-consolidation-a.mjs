/**
 * Chemistry lints the 18–21 block's consolidation turned out of playbook
 * rules (docs/subjects/chemistry.md, "Exercises" and the page skeleton).
 * The same shape as chemistry-links.mjs: each is a function of one page's
 * text, its items, and its filename, returning `[{ index, message }]`.
 * `CONSOLIDATION_A_LINTS` names each; `CONSOLIDATION_A_LINTS_ON` lists the
 * ones lints-leaks.mjs runs on a Chemistry page.
 */

const label = (item) => `${item.kind} (${String(item.params?.question ?? '?').slice(0, 40)}…)`;

/**
 * "Added items", **Fillers.**: a summary or body cloze is framed "Complete
 * the sentence from the … subsection, on …: “…”", the hint opening
 * "Reread". The lint holds the hint: any item whose stem opens "Complete
 * the sentence" has a hint that opens "Reread". The framing's own words are
 * read.
 */
export function clozeHintReread(text, items) {
  const hits = [];
  for (const item of items) {
    const question = String(item.params?.question ?? '').trim();
    if (!/^Complete the sentence\b/.test(question)) continue;
    const hint = String(item.params?.hint ?? '').trim();
    if (/^Reread\b/.test(hint)) continue;
    hits.push({ index: item.index, message: `${label(item)}: a cloze ("Complete the sentence …") takes a hint that opens "Reread" and names the passage it is copied from ("Reread the second paragraph of the … subsection.") — playbook "Added items", "Fillers"` });
  }
  return hits;
}

export const CONSOLIDATION_A_LINTS = Object.freeze({
  'cloze-hint-reread': clozeHintReread,
});

/** On: 0 hits on every Chemistry page when built (24 pages carry such clozes). */
export const CONSOLIDATION_A_LINTS_ON = Object.freeze(['cloze-hint-reread']);
