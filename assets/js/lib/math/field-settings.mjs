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

/** What carries a limit, a base or a value beneath it, not the subscript of a name. */
const NO_NAME = /^\\(?:(?:arc)?(?:sin|cos|tan|cot|sec|csc)h?|ln|log|lim|max|min|sup|inf|sum|prod|i{1,3}nt|oint|big[a-z]*|[lr]?[vV]ert|text[a-z]*|math[a-z]*|operatorname)$/;
/** A name and its subscript: `\mu_k`, `\mu_\text{k}`, `x_{n}`, `a_{n-1}`, `v_{\text{avg}}`. */
const SUBSCRIPTED = /(\\[a-zA-Z]+|[a-zA-Z])\s*_\s*(?:\{((?:[^{}]|\{[^{}]*\})*)\}|\\(?:text[a-z]*|mathrm)\s*\{([^{}]*)\}|(\\[a-zA-Z]+|[a-zA-Z0-9]))/g;

/** Every subscripted name in `text`, as `base_subscript` with the braces and upright groups off. */
const namesIn = (text) => [...String(text ?? '').matchAll(SUBSCRIPTED)]
  .filter(([, base]) => !NO_NAME.test(base))
  .map(([, base, braced, upright, bare]) => `${base}_${(braced ?? upright ?? bare)
    .replace(/\\(?:text[a-z]*|mathrm)\s*\{([^{}]*)\}/g, '$1').replace(/\s+/g, '')}`);

/**
 * The names with a one-letter subscript that a letter typed next cannot belong
 * to, in an item whose key writes such a name: `['\\mu_k']` for a key
 * `\frac{F}{4}-\mu_k g`. The key's names and the question's are read alike, so
 * the field treats a wrong name of the stem's as it does the right one. A name
 * is left out where a longer subscript of the same item starts with it: after
 * `a_n`, with `a_{n-1}` about, the learner may be going on. A subscript in
 * digits (`v_0`) is not read: the typing help has a line for a letter after
 * one, and a letter after a letter may be a label (`v_avg`), which only the
 * item's own names can tell.
 */
export function subscriptNames({ answer, accept, question } = {}) {
  const oneLetter = (name) => /_[a-zA-Z]$/.test(name);
  if (!namesIn(answer).some(oneLetter)) return [];
  const all = [...new Set([answer, accept, question].flatMap(namesIn))];
  return all.filter((name) => oneLetter(name) && !all.some((other) => other !== name && other.startsWith(name)));
}

/** Is the key a formula with the variables g and t, and no inequality? */
const holdsGT = (answer) => {
  const key = String(answer ?? '');
  const letters = key.replace(/\\(?:text[a-z]*|mathrm|operatorname)\s*\{[^{}]*\}|\\[a-zA-Z]+/g, ' ');
  return letters.includes('g') && letters.includes('t') && !/[<>≤≥]|\\(?:lt|gt|leq?|geq?|leqslant|geqslant)(?![a-zA-Z])/.test(key);
};

/** The Greek letters MathLive writes by name (`tau`), as a key writes them; ξ and π have rules of their own. */
const GREEK_IN_KEY = /\\(?:var)?(alpha|beta|gamma|delta|epsilon|zeta|eta|theta|kappa|lambda|mu|nu|rho|sigma|tau|phi|chi|psi|omega)(?![a-zA-Z])/g;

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
  // MathLive reads `mu` as the Greek letter except after a letter: `g mu_k` and
  // `gmu_k` stood as g, m, u. Where the key writes μ it is μ there too
  // (Physics 1's Chapter 6 Review, Problem 125, December 27, 2026).
  // …and so is every other Greek letter: `e^(-btau/m)`, the order in which the
  // key of the Chapter 9 Review's Problem 90 writes bτ, stood as b, t, a, u
  // (December 28, 2026). Only MathLive's condition on what stands before the
  // name goes: the letter is the one MathLive writes, so `phi` is `\phi` for a
  // key in `\varphi` too, as before a letter (Calculus Volume 3 §2.7).
  for (const [, name] of String(answer ?? '').matchAll(GREEK_IN_KEY)) {
    const own = inlineShortcuts[name];
    if (own?.value) inlineShortcuts[name] = own.value;
  }
  // `gt` is g times t where the key multiplies the two: `m_1gt^2` stood as
  // `m_1>^2` and was told to fill in its empty boxes (Physics 1 Section 9.6,
  // December 28, 2026).
  if (holdsGT(answer)) delete inlineShortcuts.gt;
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
    // The names whose subscript the next letter leaves (field-mending.mjs, 11).
    names: subscriptNames({ answer, accept, question }),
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
