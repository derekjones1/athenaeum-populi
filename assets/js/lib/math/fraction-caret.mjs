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
