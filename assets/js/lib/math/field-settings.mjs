/**
 * How one item's answer field is set, beyond MathLive's own defaults: read by
 * fill-in.js for the page and by tools/build/keyboard-writings.mjs for the
 * recorded keystrokes, so the two type into the same field. It imports nothing:
 * fill-in.js is in the bundle every page loads, the grader is not.
 */

/** Does any of these writings hold the Greek letter ξ? */
export const holdsXi = (...texts) => texts.some((text) => /\\xi(?![a-zA-Z])|ξ/.test(String(text ?? '')));

/**
 * MathLive has a shortcut for five of the six hyperbolic functions and none
 * for the cosecant: a typed `csch` became `\csc h`. It also reads a shortcut
 * that straddles a function and its argument: `xsint` came out as x, s and an
 * integral sign (`int`), `arcsint` the same, and `sinnt`, `tannt`, `lnnt` as an
 * intersection (`nn`). Each function with that letter after it is a longer
 * match, so it wins.
 */
const SHORTCUTS = {
  csch: '\\operatorname{csch}',
  sint: '\\sin t', sintheta: '\\sin\\theta', sinn: '\\sin n',
  arcsint: '\\arcsin t', arcsintheta: '\\arcsin\\theta', arcsinn: '\\arcsin n',
  tann: '\\tan n', arctann: '\\arctan n', lnn: '\\ln n',
};

/** Does this question ask for a dimension, by the closing every item of Physics 1's `dimension` row ends with? */
export const asksDimension = (question) => /\bproduct of powers of L, M, and T\b/.test(String(question ?? ''));

/** The key writes the number e (or a variable e): an `e` outside a command's name and an upright group. */
const writesE = (key) => String(key ?? '')
  .replace(/\\(?:text[a-z]*|operatorname)\s*\{[^{}]*\}|\\[a-zA-Z]+/g, ' ').includes('e');

/**
 * @param {{answer?: string, accept?: string, question?: string, form?: string}} item
 * @param {Record<string, string>} defaults MathLive's own inline shortcuts
 */
export function fieldSettings({ answer, accept, question, form } = {}, defaults = {}) {
  const inlineShortcuts = { ...defaults, ...SHORTCUTS };
  // `xi` is x times i on every page that has no ξ: `xi+yj`, a vector typed with
  // i, j, k, stood in the field as ξ + yj (Calculus Volume 3 §6.1, December
  // 23, 2026).
  if (!holdsXi(answer, accept, question)) delete inlineShortcuts.xi;
  // …and `mi` is m times i in a vector whose components hold m: `5/m→i` is
  // safe, but `mi+3mj` stood as the mile (Physics 1's Chapter 5 Review,
  // December 27, 2026). A vector of numbers keeps it, for its unit.
  if (/\\langle(?![a-zA-Z])/.test(String(answer ?? '')) && String(answer).replace(/\\(?:text[a-z]*|operatorname)\s*\{[^{}]*\}|\\[a-zA-Z]+/g, ' ').includes('m')) {
    delete inlineShortcuts.mi;
  }
  // A dimension typed in small letters, `lt^-1`, stood in the field as `<^{-1}`
  // and was told to fill in its empty boxes. No shortcut spelled with the
  // letters of a dimension (`lt`, `gt`, `mm`, …) works in such a field, so the
  // letters stay and the grader can ask for capitals (Physics 1 §1.4,
  // December 24, 2026).
  if (asksDimension(question)) {
    for (const name of Object.keys(inlineShortcuts)) if (/^-?[glmt]+=?$/.test(name)) delete inlineShortcuts[name];
  }
  return {
    inlineShortcuts,
    // A measured quantity is one numeral, and the only superscript in it is a
    // power of ten — usually of two digits (10²³, 10⁻¹⁹). MathLive's smart
    // superscript leaps out of an exponent after ONE digit, which suits
    // `x^2+3x` and turns a typed `6.022*10^23` into 10² followed by a 3. Here
    // every digit typed after `^` stays in the exponent.
    smartSuperscript: !/(?:^|\s)(?:sig-figs|decimal-places):/.test(String(form ?? '')),
    // MathLive rewrites `3e-2` as 3 × 10⁻² as the learner types on. Where the
    // key writes the number e, it is three times e, less two. MathLive keeps
    // this one for the whole page, so a field sets it as the caret enters.
    scientificNotationTemplate: writesE(answer) ? null : '#1\\times10^{#2}',
  };
}
