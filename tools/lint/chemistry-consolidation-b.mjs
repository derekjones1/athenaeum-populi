/**
 * Chemistry lints the 18–21 block's consolidation of the playbook's "Shape
 * rows" built from rules a script can hold. The same shape as
 * chemistry-ch21b.mjs: each is a function of one page's text, its items,
 * and its filename, returning `[{ index, message }]`. `CONSOLIDATION_B_LINTS`
 * names each; `CONSOLIDATION_B_LINTS_ON` lists the ones lints-leaks.mjs runs
 * on a Chemistry page.
 */

/* ---------------------------------------------------------------------------
 * 1. A nuclear-equation item whose stem spends a sentence on typing. The
 * field carries its own typing guide ("Type each mass number after ^ …"),
 * so the stem closes "Enter the equation." and adds no typing sentence —
 * playbook `nuclear` row and "Nuclear equations". A hit is a `textin` with
 * `answerForm="nuclear"` whose question holds a sentence that opens "Type ".
 */
const TYPING_SENTENCE = /(?:^|[.?!:]\s+)(Type\b[^.?!]*[.?!]?)/;
export function nuclearStemTypingSentence(text, items = []) {
  const hits = [];
  for (const item of items) {
    if (item.kind !== 'textin' || item.params?.answerForm !== 'nuclear') continue;
    const m = TYPING_SENTENCE.exec(String(item.params.question ?? '').trim());
    if (!m) continue;
    hits.push({ index: item.index, message: `textin: a nuclear-equation stem spends a sentence on typing ("${m[1].slice(0, 60)}") — the field's guide says how a nuclear equation is typed, so the stem closes "Enter the equation." and adds none (playbook \`nuclear\` row; "Nuclear equations")` });
  }
  return hits;
}

export const CONSOLIDATION_B_LINTS = Object.freeze({
  'nuclear-stem-typing-sentence': nuclearStemTypingSentence,
});

export const CONSOLIDATION_B_LINTS_ON = Object.freeze(['nuclear-stem-typing-sentence']);
