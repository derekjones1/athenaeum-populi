/**
 * The caret left in a fraction's denominator.
 *
 * MathLive keeps the caret under the bar after `/`: `(2,pi/3,2)` typed
 * straight through puts `,2)` in the denominator, and the right-arrow key is
 * what leaves it. No answer on the site has a comma, an equals sign, or an
 * inequality sign loose in a denominator, so one there means the learner meant
 * to be out of the fraction — the field says so while they type, before any
 * verdict (fill-in.js; December 22, 2026). The inequality signs joined for
 * the bounds of a region, `pi/2<=theta<=pi` (Calculus Volume 3 chapter 5,
 * December 23, 2026).
 *
 * A separator inside parentheses or brackets (`\frac{1}{f(x,y)}`), inside a
 * braced group (`{,}`, a subscript), or grouping the digits of a numeral
 * (`1,000`) is where it belongs.
 *
 * The caret left in an exponent is the same trap: after `e^y` the field keeps
 * the caret raised, so `e^y<=x` typed straight through is `e^{y\le x}` and
 * `e^x=1` is `e^{x=1}` (a one-digit exponent, `x^2=4`, leaves by itself). No
 * answer on the site has one of the three signs loose in an exponent
 * (measured December 23, 2026, over every fill-in key and accepted form), so
 * the field says so in the same place. The upper limit of an integral or a
 * sum is no exponent: `\int_{x=0}^{x=1}` is how a limit is written.
 *
 * The caret left in a subscript is the third: after `c_1` the field keeps the
 * caret lowered, so `c_1e^5x+c_2e^-2x` typed straight through is
 * `c_{1e^5x+c_{2e^{-2x}}}` and `c_1+c_2x` is `c_{1+c_{2x}}` (typed in Chrome,
 * December 23, 2026, for Calculus Volume 3 chapter 7). The right-arrow key or
 * a space leaves it. A subscript on the site is an index: a number, a letter
 * or a word (`x_{0}`, `a_{n}`, `r_{\min}`, `m_{\tan}`, `K_{\text{sp}}`), a pair
 * (`a_{1,2}`), or arithmetic on an index letter (`a_{n+1}`, `a_{n-1}`,
 * `a_{2n}`); the base of a logarithm is not read at all
 * (`\log_{\frac{1}{3}}`, and the field's own `\log_{x}` for a typed `logx`).
 * What an index cannot hold is the rest of a term, and
 * that is what the line reads for (subscriptHoldsTerm). The limits of an
 * integral, a sum, or a limit, and the value under an evaluation bar, are no
 * subscripts. Measured the same day over every fill-in key and accepted form:
 * none brings the line up.
 *
 * A unit vector is the fourth, in an item whose key is a vector: the line above
 * its field says to type one "as in 3i-4j", and `5/mi+3/mj` typed so is
 * `\frac{5}{mi+\frac{3}{mj}}`, `-2.5*10^2i-4.3*10^2j` is
 * `-2.5\cdot10^{2i-4.3\cdot10^{2j}}` (Physics 1's Chapter 5 Review, December
 * 27, 2026). No vector key on the site has i, j, or k in a denominator or an
 * exponent (measured that day over all 284), so one there is the caret left
 * behind. A letter the key itself writes, a constant k, is not read.
 *
 * A letter after a one-letter subscript may be a label (`v_{avg}`) or the rest
 * of the term (`\mu_{kg}`, for μ_k g), and only the item's own names tell the
 * two apart (subscriptNames in field-settings.mjs). From a keyboard the field
 * leaves such a subscript by itself (field-mending.mjs, 11); the line is for
 * the on-screen keyboard and for what is pasted (Physics 1's Chapter 6 Review,
 * December 27, 2026).
 *
 * A plus or minus sign after a number alone in a denominator, `F/4-…`, is the
 * caret left behind where the key adds something to a fraction over a number
 * and has no sum under any bar (addsToFraction). Denominators with a sum are
 * common on the site, so the line says "if", and gives nothing away.
 *
 * A sum has a line of its own (sumLacksLowerLimit): the field opens it with
 * the caret in the upper limit, which is not where a sum is read from.
 */

export const FRACTION_CARET_HELP =
  'Press the right-arrow key (→) to leave the fraction before typing a comma, =, or an inequality sign.';

/** The text of the braced group opening at `start`, or null if it never closes. */
function group(latex, start) {
  if (latex[start] !== '{') return null;
  let depth = 0;
  for (let i = start; i < latex.length; i += 1) {
    if (latex[i] === '\\') { i += 1; continue; }
    if (latex[i] === '{') depth += 1;
    else if (latex[i] === '}') {
      depth -= 1;
      if (!depth) return latex.slice(start + 1, i);
    }
  }
  return null;
}

/** An inequality sign as the field emits it (`<=` becomes `\le`), or as typed or pasted. */
const ORDER_COMMAND = /^\\(?:leqslant|geqslant|leq|geq|le|ge|lt|gt)(?![a-zA-Z])/;

function holdsLooseSeparator(denominator) {
  let braces = 0;
  let fences = 0;
  for (let i = 0; i < denominator.length; i += 1) {
    const ch = denominator[i];
    if (ch === '\\') {
      if (!braces && !fences && ORDER_COMMAND.test(denominator.slice(i))) return true;
      // A command or an escaped character: `\{` is no group, `\ne` no sign.
      i += 1;
      continue;
    }
    if (ch === '{') braces += 1;
    else if (ch === '}') braces -= 1;
    else if (ch === '(' || ch === '[') fences += 1;
    else if (ch === ')' || ch === ']') fences = Math.max(0, fences - 1);
    else if (!braces && !fences) {
      if (/[=<>≤≥]/.test(ch)) return true;
      if (ch === ',') {
        const grouping = /\d$/.test(denominator.slice(0, i)) && /^\d{3}(?!\d)/.test(denominator.slice(i + 1));
        if (!grouping) return true;
      }
    }
  }
  return false;
}

export const EXPONENT_CARET_HELP =
  'Press the right-arrow key (→) to leave the exponent before typing a comma, =, or an inequality sign.';

/** The denominator of every fraction in `latex`, one inside another included. */
function denominatorsOf(latex) {
  const text = String(latex ?? '');
  const found = [];
  for (const match of text.matchAll(/\\[dt]?frac(?![a-zA-Z])\s*/g)) {
    const at = match.index + match[0].length;
    const numerator = group(text, at);
    if (numerator === null) continue;
    const denominator = group(text, at + numerator.length + 2);
    if (denominator !== null) found.push(denominator);
  }
  return found;
}

/** Does any fraction in `latex` hold a comma, an equals sign, or an inequality sign loose in its denominator? */
export function fractionHoldsSeparator(latex) {
  return denominatorsOf(latex).some(holdsLooseSeparator);
}

/** Is the `^` at `at` the upper limit of something that has a lower one (`_{a}^{b}`, `_a^b`, `^{b}_{a}`)? */
function isUpperLimit(text, at, exponent) {
  const before = text.slice(0, at);
  if (/_(?:[A-Za-z0-9]|\\[A-Za-z]+)\s*$/.test(before)) return true;
  if (/\}\s*$/.test(before)) {
    // The group that closes here: is it a subscript?
    let depth = 0;
    for (let i = before.trimEnd().length - 1; i >= 0; i -= 1) {
      if (before[i - 1] === '\\') continue;
      if (before[i] === '}') depth += 1;
      else if (before[i] === '{') {
        depth -= 1;
        if (!depth) { if (/_\s*$/.test(before.slice(0, i))) return true; break; }
      }
    }
  }
  return /^\s*_/.test(text.slice(at + 1 + exponent.length + 2));
}

/** Every exponent in `latex`; the upper limit of an integral or a sum is none. */
function exponentsOf(latex) {
  const text = String(latex ?? '');
  const found = [];
  for (let i = 0; i < text.length; i += 1) {
    if (text[i] === '\\') { i += 1; continue; }
    if (text[i] !== '^') continue;
    const exponent = group(text, i + 1);
    if (exponent === null || isUpperLimit(text, i, exponent)) continue;
    found.push(exponent);
  }
  return found;
}

/** Does any exponent in `latex` hold a comma, an equals sign, or an inequality sign loose in it? */
export function exponentHoldsSeparator(latex) {
  return exponentsOf(latex).some(holdsLooseSeparator);
}

export const FRACTION_UNIT_VECTOR_HELP = 'Press the right-arrow key (→) to leave the fraction before typing i, j, or k.';
export const EXPONENT_UNIT_VECTOR_HELP = 'Press the right-arrow key (→) to leave the exponent before typing i, j, or k.';

/** A command's letters, for a key's or a response's own letters to be read without them. */
const COMMAND_NAME = /\\(?:operatorname|mathrm|text[a-z]*)\s*\{(?:[^{}]|\{[^{}]*\})*\}|\\[a-zA-Z]+/g;

/**
 * The unit vectors an item's answer is typed with, of i, j, and k, or '' for
 * an item whose key is no vector: a key in angle brackets, less any of the
 * three it writes as a letter of its own, or a key in i, j, k.
 */
export function unitVectorLetters({ answer, form } = {}) {
  const key = String(answer ?? '');
  if (/\bunit-vector-form\b/.test(String(form ?? ''))) return 'ijk';
  if (!/\\langle(?![a-zA-Z])/.test(key)) return '';
  const own = key.replace(COMMAND_NAME, ' ');
  return [...'ijk'].filter((letter) => !own.includes(letter)).join('');
}

/** Does this denominator or exponent hold one of `letters` loose: outside braces and parentheses, and no part of a command or of a unit (`kg`, `km`)? */
function holdsUnitVector(part, letters) {
  const text = part
    // The field writes a typed `mi` as the mile, `\operatorname{\mathrm{mi}}`, and a hat or a bold letter dresses the same i.
    .replace(/\\operatorname\s*\{\s*(?:\\mathrm\s*\{\s*)?mi\s*\}(?:\s*\})?/g, 'mi')
    .replace(/\\(?:hat|vec|mathbf|boldsymbol)\s*\{\s*(?:\\mathbf\s*\{\s*)?([ijk])\s*\}(?:\s*\})?/g, ' $1 ')
    .replace(COMMAND_NAME, (command) => (/^\\(?:left|right)$/.test(command) ? '' : ' '));
  let depth = 0;
  for (let i = 0; i < text.length; i += 1) {
    if (/[{([]/.test(text[i])) depth += 1;
    else if (/[})\]]/.test(text[i])) depth = Math.max(0, depth - 1);
    else if (!depth && letters.includes(text[i]) && !/^k[gm]/.test(text.slice(i))) return true;
  }
  return false;
}

/** Does any fraction in `latex` hold a unit vector (one of `letters`) loose in its denominator? */
export function fractionHoldsUnitVector(latex, letters) {
  return Boolean(letters) && denominatorsOf(latex).some((denominator) => holdsUnitVector(denominator, letters));
}

/** Does any exponent in `latex` hold one? */
export function exponentHoldsUnitVector(latex, letters) {
  return Boolean(letters) && exponentsOf(latex).some((exponent) => holdsUnitVector(exponent, letters));
}

export const FRACTION_SIGN_HELP = 'If the + or − comes after the fraction, press the right-arrow key (→) before typing it.';

/** Does this item's key add to or subtract from a fraction over a number (`\frac{F}{4}-\mu_k g`), with no sum in any denominator of it or of `accept`? */
export function addsToFraction({ answer, accept } = {}) {
  return /\\[dt]?frac\s*\{(?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*\}\s*\{\s*\d+(?:\.\d+)?\s*\}\s*[+-]/.test(String(answer ?? ''))
    && ![answer, accept].flatMap(denominatorsOf).some((denominator) => /[+-]/.test(denominator));
}

/** Does any fraction in `latex` hold a number alone and then a plus or minus sign in its denominator? */
export function fractionHoldsSign(latex) {
  return denominatorsOf(latex).some((denominator) => /^\s*\d+(?:\.\d+)?\s*[+\-−]/.test(denominator));
}

export const SUBSCRIPT_CARET_HELP =
  'Press the right-arrow key (→) to leave the subscript before typing the rest of the term.';

/**
 * What carries limits or a value beneath it, not an index: `\int_{a}`,
 * `\sum_{n=1}`, `\lim_{x\to0}`, `\big|_{x=0}`, `]_{0}` — and a capital sigma
 * typed for the sum sign (`Sigma_n=0` is `\Sigma_{n=0}`).
 */
const LIMIT_BASE = /(?:\\(?:i{1,3}nt|oint|sum|Sigma|prod|coprod|lim|limsup|liminf|max|min|sup|inf|bigcup|bigcap|limits)|\\[lr]?[vV]ert|[|\]])$/;
const FUNCTION_COMMAND = /\\(?:(?:arc)?(?:sin|cos|tan|sec|csc|cot)h?|ln|lg|log|exp|exponentialE|differentialD|i{1,3}nt|sum)(?![a-zA-Z])/;
/** A command that is a sign between two things, not the start of a factor. */
const SIGN_COMMAND = /^\\(?:cdot|div|pm|mp|ne|neq|to|ldots|cdots|dots|left|right|[,;:! ])/;
const OPERATOR = /[+\-*/]|\\(?:cdot|div|pm|mp)(?![a-zA-Z])/;

/** What stands before the `_` at `at`, past a superscript written first (`\int^{b}_{a}`). */
function subscriptBase(text, at) {
  let before = text.slice(0, at).trimEnd();
  if (before.endsWith('}')) {
    let depth = 0;
    for (let i = before.length - 1; i >= 0; i -= 1) {
      if (before[i - 1] === '\\') continue;
      if (before[i] === '}') depth += 1;
      else if (before[i] === '{') {
        depth -= 1;
        if (!depth) { if (/\^\s*$/.test(before.slice(0, i))) before = before.slice(0, i).replace(/\^\s*$/, ''); break; }
      }
    }
  } else {
    before = before.replace(/\^(?:[A-Za-z0-9]|\\[A-Za-z]+)$/, '');
  }
  return before.trimEnd();
}

/**
 * Does this subscript hold the rest of a term — more than an index can be?
 *   - an exponent, or a subscript of its own (`c_{1e^{5x}}`, `c_{1,c_2}`);
 *   - an equals sign or an inequality sign (`r_{1=-2}`);
 *   - a function with anything beside it (`c_{1\cos3x}`; `m_{\tan}` is a
 *     label), a fraction, or a root (`c_{\frac12}`);
 *   - a digit with a letter, a Greek letter, or a parenthesis after it
 *     (`c_{1e}`, `c_{2x}`, `c_{1\theta}`), unless the letter is one an index is
 *     counted with — i, j, k, m, n (`a_{2n}`);
 *   - a parenthesis that closes one opened outside (`(c_{1)}`);
 *   - a sign of arithmetic after a number alone (`c_{1+}`, `x_{0+h}`), or
 *     among anything but digits and the index letters (`y_{p+c}`).
 */
function subscriptHoldsTerm(subscript) {
  // An upright word is a label: `K_{\text{sp}}`, `v_{\mathrm{avg}}`.
  let text = subscript;
  for (let last = ''; last !== text;) {
    last = text;
    text = text.replace(/\\(?:text[a-z]*|math(?:rm|it|bf|sf|tt)|operatorname)\s*\{[^{}]*\}/g, ' ');
  }
  text = text.replace(/\\[\^_]/g, ' ');
  // The field writes a typed `f_xx` as `f_{\times}`: two letters, no sign.
  text = text.replace(/\\times(?![a-zA-Z])/g, 'xx');
  if (/[\^_=<>≤≥]/.test(text)) return true;
  for (let i = text.indexOf('\\'); i !== -1; i = text.indexOf('\\', i + 1)) {
    if (ORDER_COMMAND.test(text.slice(i))) return true;
  }
  // A function's name alone is a label: `m_{\tan}`, the slope of the tangent.
  if (FUNCTION_COMMAND.test(text) && !/^\s*\\[a-zA-Z]+\s*$/.test(text)) return true;
  if (/\\(?:[dt]?frac|sqrt)(?![a-zA-Z])/.test(text)) return true;
  for (const match of text.matchAll(/\d\s*(\\[a-zA-Z]+|\\.|[A-Za-z(])/g)) {
    const next = match[1];
    if (next.startsWith('\\')) {
      if (/^\\left\s*\(/.test(text.slice(match.index + match[0].length - next.length))) return true;
      if (!SIGN_COMMAND.test(next)) return true;
    } else if (!/[ijkmn]/.test(next)) return true;
  }
  let open = 0;
  for (const ch of text) {
    if (ch === '(') open += 1;
    else if (ch === ')') { open -= 1; if (open < 0) return true; }
  }
  const sign = text.match(OPERATOR);
  if (sign) {
    if (/^\s*\d+(?:\.\d+)?\s*$/.test(text.slice(0, sign.index))) return true;
    if (!/^(?:[ijkmn\d\s+\-()]|\\cdot(?![a-zA-Z])|\\left|\\right)*$/.test(text)) return true;
  }
  return false;
}

/** Is this subscript one of the item's `names` with another letter run on (`\mu_{kg}`)? The field writes a typed `kg` as the kilogram. */
function runsOn(base, subscript, names) {
  const name = /(?:\\[a-zA-Z]+|[a-zA-Z])$/.exec(base)?.[0];
  const letters = subscript.replace(/\\operatorname\s*\{\s*(?:\\mathrm\s*\{\s*)?([a-zA-Z]+)\s*\}(?:\s*\})?/g, '$1').replace(/\s+/g, '');
  return Boolean(name) && /^[a-zA-Z]{2,}$/.test(letters) && names.includes(`${name}_${letters[0]}`);
}

/** Does any subscript in `latex` hold the rest of a term (the caret left lowered)? `names` are the item's own (subscriptNames in field-settings.mjs). */
export function subscriptHoldsMore(latex, names = []) {
  const text = String(latex ?? '');
  for (let i = 0; i < text.length; i += 1) {
    if (text[i] === '\\') { i += 1; continue; }
    if (text[i] !== '_') continue;
    // `c_1`, `c_n`, `c_\alpha`: one character lowered, and the caret already out.
    const subscript = group(text, i + 1);
    if (subscript === null) continue;
    const base = subscriptBase(text, i);
    if (LIMIT_BASE.test(base)) continue;
    // A subscript on nothing — first in the field or first in a group — is no
    // index left too late: `_` typed in a sum's upper limit before the field
    // sent it to the lower one stood so (`\sum_{}^{_{n=0}}`).
    if (base === '' || base.endsWith('{')) continue;
    // The base of a logarithm is the field's own: a typed `log` opens it
    // (`logx` is `\log_{x}`, `log_2x` is `\log_{_{2x}}`), and the grader reads those.
    if (/\\log(?:_\{)?$/.test(base)) continue;
    if (subscriptHoldsTerm(subscript) || runsOn(base, subscript, names)) return true;
  }
  return false;
}

export const SUM_LIMIT_HELP =
  'Type the sum’s upper limit, then press the right-arrow key (→) to move to the lower limit.';

/**
 * Does a sum in `latex` still have its lower limit empty? `sum` opens
 * `\sum_{▢}^{▢}` with the caret in the UPPER limit, and the right-arrow key
 * (or Tab) goes from there to the lower one, then out — not the order a sum
 * is read in, so the field says so until the lower limit has something in it.
 * An empty box is `\placeholder{}` in what the field emits.
 */
export function sumLacksLowerLimit(latex) {
  return /\\sum(?![a-zA-Z])\s*_\s*\{\s*(?:\\placeholder\s*\{\s*\})?\s*\}/.test(String(latex ?? ''));
}

/**
 * The one line of typing help for what the field holds, or ''.
 *
 * A sum whose lower limit is empty comes first, while the caret is in its
 * upper limit (`caret` is 'upper-limit', or not known): it is no slip yet, and
 * it is where the next keys go. With the caret moved on (`caret` is
 * 'elsewhere' — in the lower limit, about to fill it) the line is gone.
 *
 * Then a subscript: it is the earliest slip, everything typed after it is in
 * the subscript, and that is where the retyping starts — the fraction or the
 * exponent it took in is typed again anyway. Then a fraction before an
 * exponent: inside an exponent it is the fraction the caret has to leave
 * first.
 *
 * `unitVectors` is the item's own (unitVectorLetters): '' where its key is no
 * vector, and then an i in a denominator is a letter like any other. `names`
 * and `addsToFraction` are the item's too (subscriptNames, addsToFraction).
 */
export function typingHelp(latex, { caret, unitVectors = '', names = [], addsToFraction: adds = false } = {}) {
  if (caret !== 'elsewhere' && sumLacksLowerLimit(latex)) return SUM_LIMIT_HELP;
  if (subscriptHoldsMore(latex, names)) return SUBSCRIPT_CARET_HELP;
  if (fractionHoldsSeparator(latex)) return FRACTION_CARET_HELP;
  if (fractionHoldsUnitVector(latex, unitVectors)) return FRACTION_UNIT_VECTOR_HELP;
  if (adds && fractionHoldsSign(latex)) return FRACTION_SIGN_HELP;
  if (exponentHoldsSeparator(latex)) return EXPONENT_CARET_HELP;
  if (exponentHoldsUnitVector(latex, unitVectors)) return EXPONENT_UNIT_VECTOR_HELP;
  return '';
}
