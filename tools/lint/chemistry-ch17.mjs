/**
 * The lints the readings of Chemistry 2e chapter 17 asked for (December 3,
 * 2026), each `(text, items, filename) → [{ index, message }]`;
 * `CH17_LINTS` names each, and `CH17_LINTS_ON` the ones lints-leaks.mjs runs
 * on a Chemistry page. A lint is on only where the whole book was measured
 * clean; the counts are recorded below `CH17_LINTS_ON`.
 */
import { blankPreservingOffsets, mathSpans } from '../lib/content.mjs';
import { stateFix } from './chemistry-ch13.mjs';

/*
 * 1. A state symbol in a `textin` stem is italic, as in every stem (playbook
 *    "Notation", "State symbols": "an item's stem included (lint), a
 *    `textin`'s too"). chemistry-ch13.mjs's `uprightStateSymbolsInStems`
 *    exempted a textin stem as rendering no italics; it does —
 *    layouts/shortcodes/textin.html prints the question through
 *    `_partials/mathtext.html`, which renders its prose as Markdown, and the
 *    field's aria-label (`plainMathText`) drops the emphasis markers. Read
 *    the same way: a parenthesized g, l, s, or aq directly after a Unicode
 *    formula, outside math — and, where chemistry-ch13.mjs's reading stops,
 *    after an equation's coefficient ("2B(aq)", "3 Ag⁺(aq)": 30 of the 76
 *    textin stems measured December 3, 2026 carry one). A digit run counts
 *    as a coefficient when no letter or decimal point precedes it, so
 *    "H2O(l)" and "0.5B(aq)" are not read as one.
 */
const UPRIGHT_STATE = /(?<![\p{L}*])(?<![\p{L}*.]\d+)((?:[A-Z][a-z]?|[₀-₉⁰-⁹⁺⁻]|\((?:[A-Z][a-z]?[₀-₉]*)+\)[₀-₉]*)+)\((g|l|s|aq)\)/gu;
const blankMath = (s) => {
  let out = String(s);
  for (const span of mathSpans(out, { allowNewlines: true })) out = out.slice(0, span.index) + blankPreservingOffsets(out.slice(span.index, span.index + span.length)) + out.slice(span.index + span.length);
  return out;
};
/** Every upright state symbol of `s` outside math, a coefficient's formula included. */
export const uprightStates = (s) => [...blankMath(s).matchAll(UPRIGHT_STATE)];
/** `question` with every upright state symbol outside math set italic (`stateFix`). */
export function textinStateFix(question) {
  let out = String(question);
  for (const m of uprightStates(out).reverse()) out = out.slice(0, m.index) + stateFix(m) + out.slice(m.index + m[0].length);
  return out;
}
export function uprightStateInTextinStem(text, items) {
  const hits = [];
  for (const item of items.filter((entry) => entry.kind === 'textin')) {
    const found = uprightStates(item.params.question ?? '');
    if (found.length) hits.push({ index: item.index, message: `textin (${String(item.params.question).slice(0, 40)}…): its stem sets the state symbol${found.length > 1 ? 's' : ''} of ${found.map((m) => m[0]).join(', ')} upright — a textin stem renders Markdown, and a state symbol in prose is italic, ${stateFix(found[0])} (playbook "Notation", "State symbols")` });
  }
  return hits;
}

export const CH17_LINTS = Object.freeze({
  'upright-state-in-textin-stem': uprightStateInTextinStem,
});

/**
 * Measured December 3, 2026 (whole book): upright-state-in-textin-stem — 77
 * stems on 11 pages (chapters 4, 5, 6, 8, 12, 13, Knowledge Check 12–15),
 * swept the same day, then on.
 */
export const CH17_LINTS_ON = Object.freeze(['upright-state-in-textin-stem']);
