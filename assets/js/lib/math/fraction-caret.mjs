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

/** Does any fraction in `latex` hold a comma, an equals sign, or an inequality sign loose in its denominator? */
export function fractionHoldsSeparator(latex) {
  const text = String(latex ?? '');
  for (const match of text.matchAll(/\\[dt]?frac(?![a-zA-Z])\s*/g)) {
    const at = match.index + match[0].length;
    const numerator = group(text, at);
    if (numerator === null) continue;
    const denominator = group(text, at + numerator.length + 2);
    if (denominator !== null && holdsLooseSeparator(denominator)) return true;
  }
  return false;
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

/** Does any exponent in `latex` hold a comma, an equals sign, or an inequality sign loose in it? */
export function exponentHoldsSeparator(latex) {
  const text = String(latex ?? '');
  for (let i = 0; i < text.length; i += 1) {
    if (text[i] === '\\') { i += 1; continue; }
    if (text[i] !== '^') continue;
    const exponent = group(text, i + 1);
    if (exponent === null || isUpperLimit(text, i, exponent)) continue;
    if (holdsLooseSeparator(exponent)) return true;
  }
  return false;
}

/**
 * The one line of typing help for what the field holds, or ''. A fraction
 * comes first: inside an exponent it is the fraction the caret has to leave
 * first.
 */
export function typingHelp(latex) {
  if (fractionHoldsSeparator(latex)) return FRACTION_CARET_HELP;
  if (exponentHoldsSeparator(latex)) return EXPONENT_CARET_HELP;
  return '';
}
