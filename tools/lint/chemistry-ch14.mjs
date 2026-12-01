/**
 * Chemistry lints of chapter 14, Acid-Base Equilibria (November 30, 2026).
 * Each is a function of one page's text and its items (`kind`, `params`,
 * `index`, as lints-leaks.mjs collects them) returning `[{ index, message }]`.
 * `CH14_LINTS` names each; `CH14_LINTS_ON` lists the ones lints-leaks.mjs
 * runs, each measured on the whole book before it went on.
 */

/** The closing sentence: the item's last sentence. */
const closingOf = (question) => String(question ?? '').trim().split(/(?<=[.?!])\s+/).pop() ?? '';
const labelOf = (item) => `${item.kind} (${String(item.params.question ?? '').slice(0, 40)}…)`;

/**
 * A closing sentence that asks for a logarithm: "Enter the pH.", "Enter the
 * pOH of the solution.", "Enter the pKa." (`pK_a`, `pK_{b}` in math too).
 */
export const LOGARITHM_CLOSING = /\bEnter the \$?p(?:H|OH|K(?:_?\{?[a-z]\}?|[a-z])?)\$?(?![A-Za-z])/;

/*
 * 1. A logarithm's answer is not asked by `sig-figs:<n>` (playbook "Formulas
 * and equations", "A logarithm's answer"): its figures are its decimal
 * places, and the pair would say "round it to 3 significant figures" of a
 * pH the book calls two places. It declares `decimal-places:<n>`.
 */
export function logarithmBySigFigs(text, items) {
  return items.filter((item) => item.kind === 'fillin' && /(?:^|\s)sig-figs:/.test(String(item.params.answerForm ?? ''))
    && LOGARITHM_CLOSING.test(closingOf(item.params.question)))
    .map((item) => ({ index: item.index, message: `${labelOf(item)}: the closing asks for a logarithm (a pH, a pOH, a pK), whose figures are its decimal places — declare \`decimal-places:<n> last-digit:<k>\`, not \`sig-figs:<n>\` (playbook "Measured quantities")` }));
}

export const CH14_LINTS = Object.freeze({
  'logarithm-by-sig-figs': logarithmBySigFigs,
});

/**
 * Measured November 30, 2026 on the whole book (chapters 1–13 and the
 * Knowledge Checks): logarithm-by-sig-figs silent, so it is on.
 */
export const CH14_LINTS_ON = Object.freeze(['logarithm-by-sig-figs']);
