/**
 * Pure answer-checking logic, shared by interactive components.
 * This module is framework-independent and contains only grading logic.
 *
 * Dependency: @cortex-js/compute-engine (the CAS that ships with MathLive).
 * Input is LaTeX — exactly what a MathLive <math-field> emits as its .value —
 * so authored answers are LaTeX too ("x^2+5x+6", "\\frac{1}{2}", "5000").
 *
 * checkAnswer(studentLatex, answerLatex) returns one of:
 *   'correct'   — mathematically equivalent to the answer
 *   'incorrect' — parses fine, but not equivalent
 *   'invalid'   — couldn't be read as math (parse errors, empty boxes)
 *   'empty'     — blank input
 *
 * Equivalence ladder (first hit wins):
 *   1. isSame()  — canonical/structural match ("2x" vs "2\times x",
 *      "6+5x+x^2" vs "x^2+5x+6").
 *   2. isEqual() — mathematical value equality; the Compute Engine
 *      evaluates both sides, falling back to numeric comparison
 *      ("\frac{1}{2}" vs "0.5", "\sqrt{9}" vs "3").
 *   3. simplify(student - answer) reduces to 0 — catches identities the
 *      first two miss.
 *
 * This file is .mjs so `node lib/check-answer.test.mjs` runs it directly
 * (Node 22+ — the Compute Engine's floor).
 */

import { ComputeEngine } from '@cortex-js/compute-engine';
import { asksDimension, holdsXi } from './field-settings.mjs';
import {
  compareMeasured, numeralFromNumber, orderOfMagnitude, readNumeral, sameNumber, withinDivisions, withinReading,
} from './significant-figures.mjs';

// One engine for the whole page. FillIn hands this same instance to
// MathLive (MathfieldElement.computeEngine) so the field and the grader
// never disagree about parsing.
export const ce = new ComputeEngine();

// One grading parses the same student LaTeX several times over — checkAnswer
// once for the value, then every parsing form predicate again for the shape —
// and parsing is the engine's expensive step. Boxed expressions are immutable
// and nothing here declares or assumes engine state, so one box per source
// string is safe to share. The cap only bounds a corpus-wide lint run; a page
// grades a handful of strings.
/**
 * A degree measure, spelled as the plain quantity it is.
 *
 * The engine reads `^\circ` as an ANGLE and normalizes it onto one turn:
 * `1400^\circ` boxes to `16/9·pi` — the box for `320^\circ` — so
 * checkAnswer("1400^\circ", "320^\circ") graded **correct**. 1400 degrees is
 * not 320 degrees, and the exercise class that breaks on it is the one §5.1
 * is built from: "find an angle coterminal with $1400^\circ$" is passable by
 * retyping $1400^\circ$, and no answerForm can refuse it, because `degrees`
 * asks how the response is written and the response is written in degrees.
 * The reduction is asymmetric too (`-540^\circ` boxes to `-pi`, not `pi`), so
 * it cannot even be relied on as a coterminal check.
 *
 * Rewriting the mark as the literal conversion factor is the whole fix: the
 * value becomes ordinary arithmetic, which the engine does not fold onto a
 * circle. $30^\circ$ still boxes to $\tfrac{\pi}{6}$, so the documented
 * degree/radian equality survives untouched; $1400^\circ$ now boxes to
 * $\tfrac{70\pi}{9}$ and stops equalling $\tfrac{16\pi}{9}$.
 *
 * Applied on the PARSE path only. The `degrees` form predicate reads the
 * written LaTeX and must keep seeing the mark it exists to require, so
 * preprocess() — whose output is what the form check is handed — is left
 * alone. `\circ` without a superscript is function composition and is not
 * touched.
 *
 * The bare `°` GLYPH counts as a mark: the engine reads `1400°` as an angle
 * exactly as it reads `1400^\circ`, so leaving it out would have fixed the
 * spelling an author is told to use while leaving the one they reach for by
 * habit broken. (`^\circ` is still the spelling the content lint requires —
 * this is about what the grader must not be fooled by, not about what pages
 * are allowed to write.)
 *
 * One source string, three readings, because the `degrees`/`radians` form
 * predicates must agree with the parse path about what a degree mark IS. They
 * did not: both were written against the literal `^\circ` while the parse path
 * learned all three spellings, so `225\degree` — a degree measure by the
 * engine's own reading — was told "now write it in degrees", and `320°`
 * satisfied `radians`, waving through the printed-subject retype that token
 * exists to refuse. A spelling the grader folds into π/180 is a degree mark
 * everywhere or nowhere.
 */
const DEGREE_MARK_SOURCE = String.raw`\\degree(?![a-zA-Z])|\^\s*\{\s*\\circ\s*\}|\^\s*\\circ(?![a-zA-Z])|°`;
const DEGREE_MARK = new RegExp(DEGREE_MARK_SOURCE, 'g');
/** Does the writing wear a degree mark anywhere? */
const DEGREE_MARK_ANYWHERE = new RegExp(DEGREE_MARK_SOURCE);
/** `head` + a trailing degree mark, with nothing after it. */
const DEGREE_MARK_AT_END = new RegExp(String.raw`^([\s\S]*?)(?:${DEGREE_MARK_SOURCE})$`);
export const spellDegreesAsQuantity = (latex) => latex.replace(DEGREE_MARK, '\\cdot\\frac{\\pi}{180}');

// Compute Engine reads `\%` after a plain numeral only: `12.5\%` is 0.125,
// but `\frac{1}{3}\%` and `33\frac{1}{3}\%` — the fraction and mixed-number
// percents the `percent` form admits and Prealgebra's Answer Key prints —
// parse invalid, so a right answer was refused as unreadable. Spell such a
// head as the value it names times 1/100. Value path only: the `percent`
// form reads the raw sign through bareLatex.
const FRACTION_PERCENT = /(^|[^\d.\w^])(?:(\d+)\s*)?\\[tdc]?frac\s*\{(\d+)\}\s*\{(\d+)\}\s*\\%/g;
export const spellFractionPercents = (latex) => latex.replace(
  FRACTION_PERCENT,
  (match, lead, whole, numerator, denominator) =>
    `${lead}\\left(${whole ? `${whole}+` : ''}\\frac{${numerator}}{${denominator}}\\right)\\cdot\\frac{1}{100}`,
);

/**
 * The pinned engine boxes `\cot^{-1}u` as `Apply(InverseFunction(Cot), u)`
 * and `\csc^{-1}u` as `Apply(Error(… Arccsc), u)`, neither of which evaluates
 * (NaN), so every inverse-cotangent answer graded `incorrect` — the
 * antiderivative `-\frac{1}{10}\cot^{-1}(\frac{2x}{5})+C` against its
 * `\tan^{-1}` key included (Calculus Volume 1 §5.7, December 20, 2026). Each
 * is spelled in the book's convention: $\cot^{-1}u=\tfrac{\pi}{2}-\tan^{-1}u$
 * (range $(0,\pi)$, continuous at 0) and $\csc^{-1}u=\sin^{-1}(1/u)$ (range
 * $[-\tfrac{\pi}{2},\tfrac{\pi}{2}]$ without 0, the engine's own `Arccsc`).
 * `\sec^{-1}` already boxes to `Arcsec`, range $[0,\pi]$ without $\tfrac{\pi}{2}$.
 */
const isUnreadCot = (json) => Array.isArray(json) && json[0] === 'Apply' && json.length === 3
  && Array.isArray(json[1]) && json[1][0] === 'InverseFunction' && json[1][1] === 'Cot';
const isUnreadCsc = (json) => Array.isArray(json) && json[0] === 'Apply' && json.length === 3
  && Array.isArray(json[1]) && json[1][0] === 'Error' && /Arccsc/.test(JSON.stringify(json[1]));
const holdsUnreadInverse = (json) => Array.isArray(json)
  && (json[0] === 'Arccot' || isUnreadCot(json) || isUnreadCsc(json) || json.some(holdsUnreadInverse));
function readInverses(json) {
  if (!Array.isArray(json)) return json;
  if (isUnreadCot(json)) return ['Subtract', ['Divide', 'Pi', 2], ['Arctan', readInverses(json[2])]];
  if (json[0] === 'Arccot' && json.length === 2) return ['Subtract', ['Divide', 'Pi', 2], ['Arctan', readInverses(json[1])]];
  if (isUnreadCsc(json)) return ['Arcsin', ['Divide', 1, readInverses(json[2])]];
  return json.map(readInverses);
}

/* ---------------------------------------------------------------------------
 * A capital letter before a bracket, where the letter is a variable
 *
 * The engine reads a capital letter followed by `(` as a function applied to
 * the group, and from then on that letter is a function everywhere in the
 * writing: a bare occurrence beside it is the error `incompatible-type`, and
 * the whole writing is not valid. The logistic right-hand side
 * `0.04P(1-\frac{P}{750})` graded `invalid` against the key
 * `0.04P\cdot(1-\frac{P}{750})`, and the key `cL+(I-cL)e^{-rt/L}` typed
 * back, or factored as `cL(1-e^{-rt/L})+Ie^{-rt/L}`, did too; with `K` the
 * engine kept both readings and the product graded `incorrect` (Calculus
 * Volume 2 chapter 4, December 21, 2026). A lowercase letter is a product
 * already.
 *
 * So a capital letter that stands bare somewhere — in the same writing, or
 * in the key the writing is graded against (keyVariableLetters) — is a
 * variable, and its `L(` is read as the product `L\cdot(`. Left as they
 * were: a letter that is only ever applied to an argument (`F(x)G(x)`,
 * lettersMultiplyingSums), a
 * primed, numbered, or powered application (`F'(x)`, `P_0(…)`, `F^{-1}(x)`),
 * a label `P(t)=`, and everything inside `\text{…}` and its kin. The same
 * letters are a product before `\left|` (capitalLetterUses).
 * ------------------------------------------------------------------------ */
const UPRIGHT_GROUP = /^\\(?:text[a-z]*|mathrm|mathit|mathbf|mathsf|operatorname\*?|ce|mbox)\s*\{/;
const groupEnd = (source, open, [opening, closing]) => {
  let depth = 0;
  for (let i = open; i < source.length; i += 1) {
    if (source[i] === '\\') i += 1;
    else if (source[i] === opening) depth += 1;
    else if (source[i] === closing && (depth -= 1) === 0) return i;
  }
  return source.length - 1;
};
/** A writing's capital letters: { bare: the letters that stand as variables, calls: [{ letter, at }] where one is followed by a bracket }. */
function capitalLetterUses(source) {
  const bare = new Set();
  const calls = [];
  const tokenEnd = (i) => {
    if (source[i] === '{') return groupEnd(source, i, '{}') + 1;
    if (source[i] === '\\') return i + Math.max(2, (/^\\[a-zA-Z]+/.exec(source.slice(i)) ?? [''])[0].length);
    return i + 1;
  };
  const spaces = (i) => { let j = i; while (source[j] === ' ') j += 1; return j; };
  for (let i = 0; i < source.length; i += 1) {
    const char = source[i];
    if (char === '\\') {
      const upright = UPRIGHT_GROUP.exec(source.slice(i));
      i = (upright ? groupEnd(source, i + upright[0].length - 1, '{}') + 1 : tokenEnd(i)) - 1;
    } else if (char === '_') {
      i = tokenEnd(spaces(i + 1)) - 1;
    } else if (char >= 'A' && char <= 'Z' && char !== 'N') {
      // Not N: it is the engine's own function, no variable even when
      // multiplied (`0.04N\\cdot(1-\\frac{N}{750})` is not valid), so its
      // readings are left as they were.
      let next = spaces(i + 1);
      const applied = (at) => source[at] === '(' || source.startsWith('\\left(', at);
      // …and before `\left|`, the bars as the keyboard writes them, where the
      // engine drops the group altogether: `C\left|x\right|e^{x}` was read
      // as C·e^x, and `C\left|x\right|` graded `incorrect` against `C|x|`.
      if (/^\\left\s*\|/.test(source.slice(next, next + 12))) calls.push({ letter: char, at: i + 1, open: -1 });
      else if (applied(next)) calls.push({ letter: char, at: i + 1, open: source.indexOf('(', next) });
      else if (source[next] === "'" || source[next] === '_') continue;
      else if (source[next] === '^') {
        next = spaces(tokenEnd(spaces(next + 1)));
        if (!applied(next)) bare.add(char);
      } else bare.add(char);
    }
  }
  return { bare, calls };
}
/** `source` with `L(` spelled `L\cdot(` for each capital letter of `letters` — or bare in `source` itself — that is not a label `L(t)=`. */
function spellLetterProducts(source, letters) {
  if (!/[A-Z]\s*(?:(?:\\left\s*)?\(|\\left\s*\|)/.test(source)) return source;
  const { bare, calls } = capitalLetterUses(source);
  let spelled = source;
  for (const { letter, at, open } of calls.reverse()) {
    if (!bare.has(letter) && !letters.has(letter)) continue;
    const close = open < 0 ? -1 : groupEnd(source, open, '()');
    if (open >= 0 && /^\(\s*[a-zA-Z]\s*\)$/.test(source.slice(open, close + 1)) && /^\s*=/.test(source.slice(close + 1))) continue;
    spelled = `${spelled.slice(0, at)}\\cdot${spelled.slice(at)}`;
  }
  return spelled;
}
/** The capital letters that stand bare in the key being graded, and in its accepted keys: held for one outermost checkAnswer(). */
let keyVariableLetters = new Set();
const keyVariables = (answerRaw, accept, question) => {
  const letters = new Set();
  for (const key of [answerRaw, ...String(accept ?? '').split(';;')]) {
    if (typeof key !== 'string' || !/[A-Z]/.test(key)) continue;
    const { bare, calls } = capitalLetterUses(key);
    for (const letter of [...bare, ...lettersMultiplyingSums(key, calls, question)]) letters.add(letter);
  }
  return letters;
};
/**
 * A letter that stands in the key only before a bracket is a variable too
 * where every such bracket holds a sum or a fraction of letters:
 * `\frac{3L(\rho_0+\rho_1)}{4(\rho_1+2\rho_0)}` read L as a function of
 * ρ₀ + ρ₁, and refused `\frac{3L}{4}\cdot\frac{\rho_0+\rho_1}{…}` (Physics 1
 * Section 9.6, Problem 69, December 28, 2026). A bracket that holds one letter
 * or number, a list, or a relation is an argument (`F(x)`, `P(1,2)`,
 * `P(X<a+1)`), and so is every bracket of a letter the question applies.
 */
function lettersMultiplyingSums(key, calls, question) {
  const math = (String(question ?? '').match(/\$[^$]*\$/g) ?? []).join(' ');
  const multiplies = ({ open }) => {
    if (open < 0) return false;
    const close = groupEnd(key, open, '()');
    const group = key.slice(open + 1, close).replace(/\\(?:left|right)(?![a-zA-Z])/g, '').trim();
    return !/^\s*=/.test(key.slice(close + 1)) && !/[,;=<>|]|\\(?:lt|gt|le|leq|ge|geq|mid|cup|cap|in)(?![a-zA-Z])/.test(group)
      && /[a-zA-Z]/.test(group.replace(/\\[a-zA-Z]+/g, (command) => (GREEK_ATOMS.has(command.slice(1)) ? 'x' : ' ')))
      && (/[+-]/.test(group.slice(1)) || /\\[tdc]?frac(?![a-zA-Z])/.test(group));
  };
  return [...new Set(calls.map(({ letter }) => letter))].filter((letter) => calls.filter((call) => call.letter === letter).every(multiplies)
    && !new RegExp(`(?<![\\\\a-zA-Z])${letter}\\s*(?:'|\\^\\{-1\\}|_\\{?p)?\\s*(?:\\\\left\\s*)?\\(`).test(math));
}

/* ---- a capital D that the key writes as a letter --------------------------
 * The engine keeps `D` for the derivative operator, so `D^4`, `D/4` and `D+1`
 * are not valid and `bD` is a pair, not a product: `\frac{bD^{4}}{4}` graded
 * `invalid` against itself (Physics 1's Chapter 8 Review, Problem 73,
 * December 27, 2026). Where the key, or an accepted key, writes D bare — by
 * capitalLetterUses, so not only applied as `D(2)` or subscripted as `D_1` —
 * the whole item is graded with another capital in its place, one that neither
 * the item's math nor the response holds. No key of the library wrote a D that
 * day, so no verdict on the site moved.
 * ------------------------------------------------------------------------ */
const D_STAND_INS = [...'QBPMRYZH'];
/** `source` with each `D` spelled `letter`, commands and upright groups left alone. */
function renameD(source, letter) {
  let out = '';
  for (let i = 0; i < source.length; i += 1) {
    let end = i + 1;
    if (source[i] === '\\') {
      const upright = UPRIGHT_GROUP.exec(source.slice(i));
      end = upright ? groupEnd(source, i + upright[0].length - 1, '{}') + 1 : i + Math.max(2, (/^\\[a-zA-Z]+/.exec(source.slice(i)) ?? [''])[0].length);
    }
    out += source[i] === 'D' ? letter : source.slice(i, end);
    i = end - 1;
  }
  return out;
}
/** `{ student, answer, options }` with the key's letter D renamed, or null where the key writes none. */
function withDAsLetter(student, answer, options) {
  if (!/D/.test(`${answer ?? ''}${options.accept ?? ''}`) || !keyVariables(answer, options.accept, options.question).has('D')) return null;
  const MATH = /\$[^$]*\$/g;
  const held = [student, answer, options.accept, ...(String(options.question ?? '').match(MATH) ?? [])].join(' ');
  const letter = D_STAND_INS.find((name) => !held.includes(name));
  if (!letter) return null;
  const renamed = (value) => (typeof value === 'string' ? renameD(value, letter) : value);
  return {
    student: renamed(student),
    answer: renamed(answer),
    options: {
      ...options,
      accept: renamed(options.accept),
      question: typeof options.question === 'string' ? options.question.replace(MATH, renamed) : options.question,
      form: typeof options.form === 'string' ? options.form.replace(/:D(?=\s|$)/g, `:${letter}`) : options.form,
    },
  };
}

const PARSE_CACHE_LIMIT = 256;
const parseCache = new Map();
function parseLatex(written) {
  const source = spellLetterProducts(written, keyVariableLetters);
  if (parseCache.has(source)) return parseCache.get(source);
  const latex = spellFractionPercents(spellDegreesAsQuantity(source));
  // `\csc^{-1}` is spelled as the engine's own `Arccsc` before parsing: its
  // parse error turned `-\frac13\csc^{-1}(\frac{x}{3})` into a Tuple.
  // `\coth^{-1}` is spelled `Arcoth` for the same reason: it boxed as
  // `Apply(InverseFunction(Coth), u)`, which never evaluates, so
  // `\operatorname{arcoth}` and the logarithm form graded `incorrect`
  // against it (§6.9, December 21, 2026). The other five hyperbolic inverses
  // are read as written.
  // `\varphi` is the engine's golden ratio, a NUMBER: `\sin\varphi` was the
  // constant sin(1.618…), and a key in φ was compared at that one value. Its
  // `\phi` is a letter, and the two are one letter here (preprocess folds
  // them), so the letter is what the engine is given (Calculus Volume 3
  // chapter 5, December 23, 2026).
  const spelled = latex
    .replace(/\\varphi(?![a-zA-Z])/g, '\\phi')
    .replace(/\\csc\s*\^\s*(?:\{\s*-\s*1\s*\}|-\s*1)/g, '\\operatorname{arccsc}')
    .replace(/\\coth\s*\^\s*(?:\{\s*-\s*1\s*\}|-\s*1)/g, '\\operatorname{arcoth}');
  let expr;
  try {
    expr = parseWithoutRunaways(spelled) ?? ce.parse(spelled);
  } catch (error) {
    expr = parseZeroTerms(spelled);
    if (expr === null) throw error;
  }
  if (holdsDelimiter(expr.json)) expr = parseZeroTerms(spelled) ?? expr;
  if (holdsUnreadInverse(expr.json)) expr = ce.box(readInverses(expr.json));
  if (holdsNaN(expr.json)) expr = splitComplexQuotients(latex) ?? expr;
  if (parseCache.size >= PARSE_CACHE_LIMIT) parseCache.clear();
  parseCache.set(source, expr);
  return expr;
}

/**
 * A numeral power or factorial with more digits than can be written out —
 * `10^{10^{10}}`, `9^{9^9}`, `1000000!` — is worked out in full by the engine
 * as soon as it is read, and the page stood still for minutes. It is no key's
 * value: it is read as no number (NaN), which equals nothing, before the
 * engine sees it. null when the writing holds none, which is every ordinary
 * response: only a second caret, a long exponent, or a long factorial is
 * looked at (the December 24, 2026 review).
 */
const MAY_RUN_AWAY = /\^[^]*\^|\^\s*\{?[^{}]*\d{4,}|\d{4,}\s*\}?\s*\)?\s*!|\)\s*!|!\s*[!)]/;
const RUNAWAY_POWER = 1e5;
const RUNAWAY_FACTORIAL = 3000;
function parseWithoutRunaways(latex) {
  if (!MAY_RUN_AWAY.test(latex)) return null;
  const value = (json) => { try { return realFunction(factorials(json))({}); } catch { return NaN; } };
  const factorials = (json) => {
    if (!Array.isArray(json)) return json;
    if (json[0] !== 'Factorial') return json.map(factorials);
    const n = value(json[1]);
    let product = 1;
    for (let k = 2; k <= Math.min(n, 171); k += 1) product *= k;
    return Number.isFinite(product) ? product : Number.MAX_VALUE;
  };
  let found = false;
  const read = (json) => {
    if (!Array.isArray(json)) return json;
    const [head, ...ops] = json;
    const runaway = (head === 'Power' && ops.length === 2
        && Math.abs(value(ops[1]) * Math.log(Math.abs(value(ops[0])))) > RUNAWAY_POWER)
      || (head === 'Exp' && Math.abs(value(ops[0])) > RUNAWAY_POWER)
      || ((head === 'Factorial' || head === 'Factorial2') && value(ops[0]) > RUNAWAY_FACTORIAL);
    if (runaway) {
      found = true;
      return 'NaN';
    }
    return [head, ...ops.map(read)];
  };
  const json = read(ce.parse(latex, { canonical: false }).json);
  return found ? ce.box(json) : null;
}

/**
 * The pinned engine throws on a quotient that holds a sum whose every term is
 * a letter times 0 — `\frac{0x+0y}{3}`, `\frac{3}{0x+0y}` — where `0x+0y`
 * alone, `\frac{0x}{3}` and `\frac{0\cdot2x+0\cdot4y}{3}` are read. A
 * combination of i, j, k is read by putting 0 and 1 in for the unit vectors
 * (basisDecomposition), so `\frac{xi+yj}{3}` always met it and the right
 * vector graded `incorrect` (Calculus Volume 3 §6.1, December 23, 2026). In
 * parentheses the engine catches its own error and leaves the group unread, a
 * `Delimiter` in the parse. When the parse throws or holds one, each product with a written factor 0 becomes that 0 in the
 * raw parse, which is boxed again; null when there is none.
 */
function parseZeroTerms(latex) {
  let changed = false;
  const rewrite = (json) => {
    if (!Array.isArray(json)) return json;
    if ((json[0] === 'Multiply' || json[0] === 'InvisibleOperator') && json.slice(1).includes(0)) {
      changed = true;
      return 0;
    }
    return json.map(rewrite);
  };
  try {
    const json = rewrite(ce.parse(latex, { form: 'raw' }).json);
    return changed ? ce.box(json) : null;
  } catch {
    return null;
  }
}

const holdsDelimiter = (json) => Array.isArray(json) && (json[0] === 'Delimiter' || json.some(holdsDelimiter));
const holdsNaN = (json) => json === 'NaN' || (Array.isArray(json) && json.some(holdsNaN));
const holdsSubscript = (json) => Array.isArray(json) && (json[0] === 'Subscript' || json.some(holdsSubscript));
const holdsImaginaryUnit = (json) => json === 'i' || json === 'ImaginaryUnit'
  || (Array.isArray(json) && json.some(holdsImaginaryUnit));

const holdsComplexValue = (json) => json === 'ImaginaryUnit'
  || (Array.isArray(json) && (json[0] === 'Complex' || json.some(holdsComplexValue)));

// The terms of a raw sum, through `Delimiter` groups and `Subtract`.
function rawSumTerms(json) {
  if (!Array.isArray(json)) return [json];
  if (json[0] === 'Delimiter' && json.length === 2) return rawSumTerms(json[1]);
  if (json[0] === 'Add') return json.slice(1).flatMap(rawSumTerms);
  if (json[0] === 'Subtract' && json.length === 3) {
    return [...rawSumTerms(json[1]), ...rawSumTerms(json[2]).map((term) => ['Negate', term])];
  }
  return [json];
}

/**
 * The pinned engine canonicalizes a quotient whose numerator is a SUM holding
 * a radical-times-i term to NaN: `\frac{1+\sqrt2 i}{3}` boxes as
 * Multiply(1/3, NaN), while `\frac{1+2i}{3}`, `\frac{\sqrt2 i}{3}` and
 * `1+\sqrt2 i` alone are read right. So the fully simplified
 * `\frac{-4\pm2\sqrt2 i}{3}` graded `incorrect` against its own value
 * (Intermediate Algebra 9.1, October 3, 2026). When the canonical parse holds
 * a NaN, the raw parse is rewritten term by term — `\frac{a+b}{d}` as
 * `\frac{a}{d}+\frac{b}{d}`, for a numerator holding `i` — and boxed again;
 * that is the same value, written the way the engine reads. Each term keeps
 * its own quotient rather than one `\frac{1}{d}` factor, so the documented
 * coefficient-times-`(a+i)` defect is never reached. null when the rewrite
 * changes nothing or still holds a NaN — the original parse then stands.
 */
function splitComplexQuotients(latex) {
  let changed = false;
  const rewrite = (json) => {
    if (!Array.isArray(json)) return json;
    const node = json.map(rewrite);
    if (node[0] === 'Divide' && node.length === 3 && holdsImaginaryUnit(node[1])) {
      const terms = rawSumTerms(node[1]);
      if (terms.length > 1) {
        changed = true;
        return ['Add', ...terms.map((term) => ['Divide', term, node[2]])];
      }
    }
    return node;
  };
  try {
    const json = rewrite(ce.parse(latex, { form: 'raw' }).json);
    if (!changed) return null;
    const expr = ce.box(json);
    return holdsNaN(expr.json) ? null : expr;
  } catch {
    return null;
  }
}

/**
 * Remove commas only when the whole numeric token is a conventionally
 * grouped integer. Looking at the maximal token is important: the old
 * character-at-a-time replacement turned `(8,125,2)` into `(8125,2)`.
 *
 * A token inside parentheses or square brackets is deliberately left alone
 * because its comma may be a tuple/list separator. This includes spaced
 * tuples such as `(8,125, 2)`, where a token-only check would otherwise turn
 * the first two coordinates into `8125`. Authors can still write a grouped
 * scalar outside tuple notation (`400,000`) or use `{,}` in display text.
 */
function insideTupleDelimiter(source, offset) {
  const stack = [];
  for (let index = 0; index < offset; index += 1) {
    if (source[index] === '\\') {
      index += 1;
      continue;
    }
    if (source[index] === '(' || source[index] === '[') {
      stack.push(source[index]);
    } else if (source[index] === ')' && stack.at(-1) === '(') {
      stack.pop();
    } else if (source[index] === ']' && stack.at(-1) === '[') {
      stack.pop();
    }
  }
  return stack.length > 0;
}

// A BRACED comma between digits, `5{,}250`, is TeX's digit-grouping spelling
// and never a separator — a separator is a bare comma — so it is grouping
// even inside a pair or interval, where a bare comma is not assumed to be:
// `(5{,}250,14{,}000)` parsed 'invalid' against `(5250,14000)` (Elementary
// Algebra 5.5, September 27, 2026). Only before exactly three digits, and
// never in a decimal tail.
const BRACED_GROUPING_COMMA = /(?<!\.\d*)(\d)\{,\}(?=\d{3}(?!\d))/g;

export function stripGroupingCommas(value) {
  return value.replace(BRACED_GROUPING_COMMA, '$1').replace(/\d+(?:(?:,|\{,\})\d+)*/g, (token, offset, source) => {
    if (!/^\d{1,3}(?:(?:,|\{,\})\d{3})+$/.test(token)) return token;
    // A grouped integer never starts right after a decimal point: in
    // "1.5,300" the "5,300" is a decimal tail followed by a list comma.
    if (offset > 0 && source[offset - 1] === '.') return token;
    if (insideTupleDelimiter(source, offset)) return token;
    return token.replace(/,|\{,\}/g, '');
  });
}

/**
 * Read the balanced brace group that starts at `openIndex` (which must point
 * at a `{`). Returns [innerText, indexAfterClosingBrace], or null if the group
 * is never closed. Escaped braces (`\{`) do not affect the depth.
 */
function readBalancedGroup(source, openIndex) {
  let depth = 0;
  for (let index = openIndex; index < source.length; index += 1) {
    if (source[index] === '\\') {
      index += 1;
      continue;
    }
    if (source[index] === '{') depth += 1;
    else if (source[index] === '}') {
      depth -= 1;
      if (depth === 0) return [source.slice(openIndex + 1, index), index + 1];
    }
  }
  return null;
}

/**
 * The two written halves of a response that is EXACTLY one `\frac{..}{..}`
 * (any sizing variant) with nothing before or after it — or null. Input is
 * bareLatex() output with any leading sign already stripped. Shared by
 * `single-fraction` and `reduced-fraction`, which both have to read the
 * WRITTEN halves because the engine folds a numeral quotient before any
 * predicate can see it.
 */
function leadingWrittenFraction(bare) {
  const opener = bare.match(/^\\[tdc]?frac\s*\{/);
  if (!opener) return null;
  const numeratorGroup = readBalancedGroup(bare, opener[0].length - 1);
  const between = numeratorGroup && bare.slice(numeratorGroup[1]).match(/^\s*\{/);
  const denominatorGroup = between
    && readBalancedGroup(bare, numeratorGroup[1] + between[0].length - 1);
  if (!denominatorGroup) return null;
  return {
    numerator: numeratorGroup[0],
    denominator: denominatorGroup[0],
    rest: bare.slice(denominatorGroup[1]).trim(),
  };
}

/** The writing with every `(…)`/`{…}` group's contents cut out. */
function withoutGroups(text) {
  let out = '';
  let depth = 0;
  for (const char of text) {
    if (char === '(' || char === '{') depth += 1;
    if (depth === 0) out += char;
    if (char === ')' || char === '}') depth = Math.max(0, depth - 1);
  }
  return out;
}

/** The writing with every exponent argument (`^{1/4}`, `^2`) cut out. */
function withoutExponents(text) {
  let out = '';
  let i = 0;
  while (i < text.length) {
    if (text[i] === '^') {
      const argument = readTexArgument(text, i + 1);
      if (argument) {
        i = argument[1];
        continue;
      }
    }
    out += text[i];
    i += 1;
  }
  return out;
}

function writtenFractionHalves(bare) {
  const fraction = leadingWrittenFraction(bare);
  return fraction && fraction.rest === '' ? [fraction.numerator, fraction.denominator] : null;
}

/**
 * The two written sides of a response that is EXACTLY one equation, whitespace
 * removed — or null. Input is raw student LaTeX; MathLive's `{(x+2)}^2` brace
 * wrap is unwrapped so the squared-unit patterns below read what the learner
 * sees. Shared by the standard-form predicates, which all grade equations and
 * all have to read the WRITTEN sides (the engine treats two true statements,
 * or two forms of one conic, as the same equation).
 */
function splitEquationSides(latex) {
  const bare = bareLatex(latex)
    .replace(/\s+/g, '')
    .replace(/\{(\((?:[^{}()]|\([^()]*\))*\))\}/g, '$1');
  const sides = bare.split('=');
  return sides.length === 2 && sides[0] && sides[1] ? sides : null;
}

/**
 * Is a written term a coefficient-1 squared conic unit — `x^2`, `y^2`, or a
 * squared binomial `(x-2)^2` / `(y+3)^2`? Whitespace must already be removed.
 * The variable may carry the `_{p…}` subscript that `foldPrimes()` writes for
 * a primed letter, so the rotated-axes conics of Precalculus §10.4
 * ($\tfrac{x'^2}{4}+\tfrac{y'^2}{9}=1$) read as the same shape.
 * The coefficient-1 requirement is the point: `9x^2` and `\frac{9x^2}{144}`
 * are the general form's terms, and accepting them would accept the very
 * restatement the standard-form predicates exist to reject.
 *
 * The shift is a NONZERO integer: a written-in zero, `(x-0)^2`, is the
 * centre substituted and not simplified — the same unfinished writing as
 * `(y-(-4))^2`, which already failed — and it graded `correct` against
 * `x^2+y^2=36` (Intermediate Algebra chapters 11–12 re-review, October 4,
 * 2026). The origin's unit is the bare `x^2`.
 */
const NONZERO_SHIFT = String.raw`[+-][1-9]\d*`;
const SQUARED_CONIC_UNIT = new RegExp(String.raw`^(?:[a-zA-Z](?:_\{p+\})?|\([a-zA-Z](?:_\{p+\})?${NONZERO_SHIFT}\))\^\{?2\}?$`);
const isSquaredConicUnit = (term) => SQUARED_CONIC_UNIT.test(term);
// `circle-standard-form`'s unit: the same, its shift any finished positive number.
const SQUARED_SPHERE_UNIT = new RegExp(String.raw`^(?:([a-zA-Z](?:_\{p+\})?)|\(([a-zA-Z](?:_\{p+\})?)[+-]([^()]+)\))\^\{?2\}?$`);
/** A positive whole number, a reduced fraction over a denominator other than 1, or a plain decimal — whitespace removed. */
function isFinishedPositive(text) {
  if (/^[1-9]\d*$/.test(text)) return true;
  if (/^(?:\d+\.\d+|\.\d+)$/.test(text)) return Number(text) > 0;
  const fraction = /^\\[tdc]?frac(?:\{(\d+)\}|(\d))(?:\{(\d+)\}|(\d))$/.exec(text);
  if (!fraction) return false;
  const over = Number(fraction[1] ?? fraction[2]);
  const under = Number(fraction[3] ?? fraction[4]);
  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
  return over > 0 && under > 1 && gcd(over, under) === 1;
}

/**
 * The Compute Engine reads a `\frac` with a lone `d` numerator as Leibniz
 * derivative notation, so `\frac{d}{t}` boxes as `D(missing, t)` and is
 * *invalid* — not merely unequal. That silently marks a correct student wrong
 * in every distance/rate/time exercise, because MathLive turns a typed "/"
 * into a `\frac` (so `d/t`, which parses fine, becomes `\frac{d}{t}`, which
 * does not).
 *
 * Rewriting to `{{d}/{denominator}}` boxes as `["Divide","d",…]`, structurally
 * identical to what `d/t` already produces. The inner braces keep a compound
 * denominator grouped (`\frac{d}{t+1}` → `d/(t+1)`, not `d/t+1`); the outer
 * braces keep the whole quotient grouped against postfix operators, so
 * `\frac{d}{t}^2` stays `(d/t)^2` rather than becoming `d/(t^2)`.
 *
 * A denominator that begins with a differential (`dx`, `dt`) is left alone so
 * genuine calculus notation such as `\frac{d}{dx}f(x)` still reaches the
 * engine as a derivative.
 *
 * `D` and `N` are reserved *function* symbols in the Compute Engine, so
 * `D/t` and `N/t` are invalid in slash form too. A D that the item's KEY
 * writes as a letter is renamed for the grading (withDAsLetter); against any
 * other key a typed D is left as it is, since renaming it would be guesswork.
 * N has no such reading: it is also the newton, and no authored key writes it.
 */
function fixLoneDifferentialNumerator(value) {
  const opener = /\\(?:frac|tfrac|dfrac|cfrac)\s*\{\s*d\s*\}\s*\{/g;
  let out = '';
  let copiedTo = 0;
  let match;
  while ((match = opener.exec(value)) !== null) {
    const group = readBalancedGroup(value, match.index + match[0].length - 1);
    if (!group) continue;
    const [denominator, afterIndex] = group;
    if (/^\s*d[a-zA-Z]/.test(denominator)) continue; // \frac{d}{dx} — a real derivative
    out += value.slice(copiedTo, match.index) + `{{d}/{${denominator}}}`;
    copiedTo = afterIndex;
    opener.lastIndex = afterIndex;
  }
  return out + value.slice(copiedTo);
}

/**
 * Normalize student LaTeX before parsing.
 *  - collapses a doubled backslash before a LaTeX command letter
 *    ("\\frac{5}{6}" → "\frac{5}{6}"). Legacy imported answers can contain
 *    two literal backslashes, which made every fraction-based answer
 *    unparsable (silently graded "incorrect"). Both "\\frac" and "\frac"
 *    now grade identically. A real LaTeX
 *    line break ("\\") is never meaningful in a single-line FillIn answer,
 *    so this is safe to normalize unconditionally.
 *  - strips digit-grouping commas ("400,000", "400{,}000" → "400000"),
 *    so students may type numbers with or without commas
 *  - strips LaTeX spacing commands (\, \; \: \! ~) the virtual keyboard
 *    or pasted content can introduce
 *  - rewrites a `\frac` with a lone `d` numerator so it is read as a
 *    fraction rather than as Leibniz derivative notation (see
 *    fixLoneDifferentialNumerator). This runs AFTER the spacing strip so
 *    spacing-polluted forms ("\frac{\,d}{t}", "\frac~{d}{t}") are still
 *    recognized as the defect they are.
 *  - maps unicode math operators from pasted text to LaTeX
 *  - reads a plain-text mixed number ("2 6/9", pasted rather than typed
 *    into the field) as integer + fraction — the same convention the
 *    Compute Engine already applies to "2\frac{6}{9}". Only whole
 *    number, space(s), digits/digits qualifies, so "2 + 6/9" and
 *    "2x/9" are untouched.
 *  - makes decimal-times-parenthesis multiplication explicit
 *    ("0.32(400)" → "0.32\cdot(400)"). The Compute Engine reads a decimal
 *    directly followed by a parenthesized group as REPEATING-DECIMAL
 *    notation (0.32(400) = 0.32400400…), so the exact expression the
 *    lessons teach ("compute $0.32(400) + 15$") graded incorrect.
 *    Integer-times-parenthesis ("3(4)") already parses as a product and is
 *    untouched. The corpus writes repeating decimals with \overline, never
 *    with parentheses, so nothing legitimate is lost.
 *  - groups a mixed number that is JUXTAPOSED with what follows
 *    ("2\frac{1}{2}(x-4)" → "\left(2+\frac{1}{2}\right)(x-4)"). Standing
 *    alone or before an explicit operator, CE 0.58.0 reads "2\frac{1}{2}"
 *    as the mixed number 2+1/2; but as soon as the next token multiplies by
 *    juxtaposition — "(", "\left(", a variable, a command, or a "^" — the
 *    whole part stops binding to the fraction and the value silently
 *    becomes 2·(1/2)·… . "2\frac{1}{2}(4)" evaluated to 4 instead of 10, so
 *    a learner writing the point-slope answer "y-3=2\frac{1}{2}(x-4)" was
 *    graded incorrect AND the wrong line "y=x-1" was accepted against it.
 *    The rewrite is deliberately NOT applied to a mixed number that ends
 *    the expression or is followed by an operator: those already parse
 *    correctly, and `asMixedNumber` anchors on the written shape, so
 *    rewriting them would break every `answerForm="mixed-number"` exercise.
 *    Only an all-digit numerator AND denominator qualify, so a genuine
 *    coefficient times a fraction ("2\frac{x}{2}(4)") is left alone.
 */
/**
 * A primed variable is one symbol to the learner and an invalid parse to the
 * Compute Engine: `x'` is rejected outright, and MathLive writes a typed
 * apostrophe as `x^{\prime}` (two as `x^{\doubleprime}`, a following
 * exponent inside the same group as `x^{\prime2}`), which the engine reads as
 * a power of a symbol it does not know. The rotated-axes conics of
 * Precalculus §10.4 are written entirely in $x'$ and $y'$, so every spelling
 * folds onto a subscripted symbol — `x'` → `x_{p}`, `x''` → `x_{pp}` — with
 * any trailing exponent lifted back out (`x^{\prime2}` → `x_{p}^{2}`).
 * The fold is applied to key and response alike, so the two only have to
 * agree after it; nothing in the corpus keys a genuine `_{p}` subscript.
 * Applied to a control word too (`\theta'` → `\theta_{p}`).
 */
const PRIME_MARK = /'|\\doubleprime(?![a-zA-Z])|\\prime(?![a-zA-Z])/g;
const primeSubscript = (marks) => {
  let count = 0;
  for (const mark of marks.match(PRIME_MARK) ?? []) count += mark === '\\doubleprime' ? 2 : 1;
  return `_{${'p'.repeat(count)}}`;
};
/** A symbol foldPrimes() has folded: `x_{p}`, `\\theta_{pp}`. */
const PRIMED_SYMBOL = String.raw`(?:\\[a-zA-Z]+|[a-zA-Z])_\{p+\}`;
export function foldPrimes(raw) {
  const symbol = String.raw`((?:\\[a-zA-Z]+|[a-zA-Z]))`;
  return String(raw ?? '')
    // braced superscript that OPENS with prime marks: x^{\prime}, x^{\prime2}
    .replace(
      new RegExp(String.raw`${symbol}\s*\^\{((?:\s*(?:'|(?:\\doubleprime|\\prime)(?![a-zA-Z])))+)([^{}]*)\}`, 'g'),
      (m, v, marks, rest) => `${v}${primeSubscript(marks)}${rest.trim() ? `^{${rest.trim()}}` : ''}`,
    )
    // bare marks: x', x'', x\prime, x^\prime
    .replace(
      new RegExp(String.raw`${symbol}((?:\s*\^?(?:'|(?:\\doubleprime|\\prime)(?![a-zA-Z])))+)`, 'g'),
      (m, v, marks) => `${v}${primeSubscript(marks)}`,
    )
    // A primed letter alone in parentheses: the group only holds the prime
    // apart from the exponent, so `(x')^2` — MathLive's
    // `\left(x^{\prime}\right)^2`, brace-wrapped `{(x')}^2` — is `x'^2`. Read
    // as a group, it failed `conic-standard-form` against the rotated-axes key
    // `\frac{x'^2}{4}-\frac{y'^2}{9}=1` (Precalculus chapters 9–10 re-review,
    // October 6, 2026). Never after a letter, which would be an application.
    // A command name before the group (`\cdot`, `\sin`) is no application;
    // a space keeps the letter off its name.
    .replace(
      new RegExp(String.raw`(?<![}a-zA-Z])\{\s*(?:\\left\s*)?\(\s*(${PRIMED_SYMBOL})\s*(?:\\right\s*)?\)\s*\}(?=\s*\^)`, 'g'),
      '$1',
    )
    .replace(
      new RegExp(String.raw`(?<!(?<!\\[a-zA-Z]*)[a-zA-Z])(?:\\left\s*)?\(\s*(${PRIMED_SYMBOL})\s*(?:\\right\s*)?\)`, 'g'),
      (m, primed, offset, text) => `${/[a-zA-Z]$/.test(text.slice(0, offset)) ? ' ' : ''}${primed}`,
    );
}

/**
 * An en dash (U+2013) in sign position — leading, or an exponent's sign — is
 * a minus, as U+2212 is: a learner's `–0.46` for the key −0.46 read
 * `invalid` (Chemistry 17.3, December 3, 2026). Between two numbers (`3–5`)
 * it is a range and stays what it is; a charge's trailing sign is the
 * `charge` form's own reading.
 */
export const enDashSigns = (raw) => String(raw ?? '')
  .replace(/^(\s*)–/, '$1-')
  .replace(/(\^\s*\{?\s*)–/g, '$1-');

/**
 * A response as the answer field emits it, with the shortcuts MathLive takes
 * from a learner's plain keystrokes read back as what was typed. Applied once
 * to the raw response at each public door, so every reader below sees the
 * writing the tests are written in. What the field emits is recorded in
 * keyboard-writings.json (Calculus Volume 3 §§4.4 and 4.5, December 23, 2026).
 *
 * - `\differentialD` is the letter d: `(cosx-xsinx)dx`. A slash after `dy`
 *   leaves the d outside, `\differentialD\frac{y}{\differentialD x}`; d times
 *   a fraction is the fraction of d times its numerator, whatever was meant.
 * - A unit's letters come as an operator: `12\operatorname{\mathrm{cm}}^3`,
 *   `\frac{12in^2}{\min}`, `12\sec onds`, `80\pi\in^3`. `\min`, `\sec` and
 *   `\in` are the unit only where no argument follows, and `\sec` not at all
 *   against a key that has a secant.
 * - `<u,v>=<1,2>` comes as `<u,v\ge<1,2>`: a bracket opened before a comma
 *   and still open at the sign, with another opening after it.
 * - `f_xx` comes as `f_{\times}`; `partial` stays letters; the `lt` of `delt`
 *   is a less-than sign.
 * - `inf` alone at an end of an interval is infinity, and a `U` between two
 *   intervals the union, against a key that has one.
 * - `xi` was the Greek letter ξ: `xi+yj` came as `\xi+yj`, so every vector
 *   typed with i, j, k and a component x was `incorrect`. The field no longer
 *   makes it where the item has no ξ (field-settings.mjs), and a `\xi` from
 *   anywhere else is x times i here, unless the key, an accepted key or the
 *   question (`context`) has a ξ, or it is a label's name (`\xi(t)=…`)
 *   (Calculus Volume 3 §6.1, December 23, 2026).
 * - A Greek letter right after `\pi` stays letters, `4\pi rho`: the name of
 *   one the key has is that letter.
 * - A typed `[` comes as `\left\lbrack`, and the parentheses a learner needs
 *   to keep an exponent or a numerator together stay in the writing:
 *   withoutFieldWrappers().
 */
const FIELD_UNIT = String.raw`(?=\s*(?:$|[}/]|\^\s*(?:\{\s*\d\s*\}|\d)\s*(?:$|[}/])))`;
const FIELD_XI = /(\\[a-zA-Z]+)?(?:\\xi(?![a-zA-Z])|ξ)(?!\s*(?:_|(?:\\left\s*)?\([^()]*\)\s*=|=))\s*/g;
const FIELD_GREEK_NAMES = ['alpha', 'beta', 'gamma', 'delta', 'theta', 'lambda', 'sigma', 'omega', 'rho', 'tau', 'phi', 'psi'];
const FIELD_OPERATOR_UNIT = new RegExp(String.raw`\\(min|sec|in)(?![a-zA-Z])${FIELD_UNIT}`, 'g');

/** Every `\left…\right…` pair of `text` with its delimiters, outermost first: { open, close, left, right } (offsets of the commands). */
function fencePairs(text) {
  const pairs = [];
  const waiting = [];
  for (const match of text.matchAll(/\\(left|right)(?![a-zA-Z])\s*(\\[a-zA-Z]+|\\.|[^\\])/g)) {
    const end = match.index + match[0].length;
    if (match[1] === 'left') {
      const pair = { left: match.index, inner: end, open: match[2] };
      waiting.push(pair);
      pairs.push(pair);
    } else if (waiting.length) {
      Object.assign(waiting.pop(), { right: match.index, end, close: match[2] });
    }
  }
  return pairs.filter((pair) => pair.end !== undefined);
}
const FIELD_BRACKET = { '\\lbrack': '[', '\\rbrack': ']' };
/** An order of differentiation, `f^{(4)}(x)`: the parentheses are part of the name. */
const ORDER_WRITTEN = /\^\{?\s*(?:\\left\s*)?\(\s*(?:\d+|[kmn])\s*(?:\\right\s*)?\)/;
/**
 * The marks the field leaves round a right answer that the forms read as part
 * of it (the Calculus completion audit, December 23, 2026, every key of the
 * three volumes typed in Chrome):
 *
 * - `[0,6]` comes as `\left\lbrack0,6\right\rbrack`, `[5,oo)` as
 *   `\left\lbrack5,\infty\right)`. No form token read `\lbrack`, so 122 of the
 *   124 intervals with a square bracket in the six algebra and calculus books
 *   were `form` — "now write it as a decimal" — with no other way to type
 *   them. The pair is read back as the plain delimiters.
 * - An exponent of more than one character is typed in parentheses, and so is
 *   the top of a fraction after a slash: `750e^(0.04t)`, `10^(-7)`,
 *   `sin^(-1)`, `(ln3)/2`, `(x^2)/16`. Parentheses round a WHOLE exponent,
 *   numerator or denominator say nothing the braces do not. Left in, an
 *   inverse function's were `incorrect` and the rest `form` under a dozen
 *   tokens.
 *
 * `f^{(4)}(x)` keeps its parentheses, an order of differentiation: a number or
 * k, m, n on one letter, where the key or the question writes one or an
 * equals sign follows.
 */
function withoutFieldWrappers(raw, answerRaw, context) {
  let text = raw;
  if (/\\[lr]brack(?![a-zA-Z])/.test(text)) {
    const cuts = [];
    for (const pair of fencePairs(text)) {
      if (!FIELD_BRACKET[pair.open] && !FIELD_BRACKET[pair.close]) continue;
      cuts.push([pair.left, pair.inner, FIELD_BRACKET[pair.open] ?? pair.open], [pair.right, pair.end, FIELD_BRACKET[pair.close] ?? pair.close]);
    }
    for (const [from, to, mark] of cuts.sort((a, b) => b[0] - a[0])) text = `${text.slice(0, from)}${mark}${text.slice(to)}`;
    text = text.replace(/\\([lr])brack(?![a-zA-Z])\s*/g, (match, side) => (side === 'l' ? '[' : ']'));
  }
  if (!/\{\s*\\left\s*\(/.test(text)) return text;
  const namesOrder = ORDER_WRITTEN.test(`${answerRaw} ${context}`);
  for (let from = 0; ;) {
    const pair = fencePairs(text).find(({ left, open, close, end }) => left >= from && open === '(' && close === ')'
      && /\{\s*$/.test(text.slice(0, left)) && /^\s*\}/.test(text.slice(end)));
    if (!pair) return text;
    from = pair.left;
    const before = text.slice(0, pair.left).replace(/\{\s*$/, '');
    const inner = text.slice(pair.inner, pair.right);
    const exponent = /\^\s*$/.test(before);
    const inFraction = /\\[tdc]?frac\s*$/.test(before) || (/\}\s*$/.test(before) && closesNumerator(before));
    const order = exponent && /(?<![a-zA-Z\\])[a-zA-Z]\s*\^\s*$/.test(before) && /^\s*(?:\d+|[kmn])\s*$/.test(inner)
      && (namesOrder || (/=/.test(text.slice(pair.end)) && !/=/.test(answerRaw)));
    if ((exponent || inFraction) && !order && inner.trim()) text = `${text.slice(0, pair.left)}${inner}${text.slice(pair.end)}`;
    else from = pair.left + 1;
  }
}
/** Does the group that closes at the end of `before` stand right after `\frac` — is what follows the denominator? */
function closesNumerator(before) {
  let depth = 0;
  for (let i = before.trimEnd().length - 1; i >= 0; i -= 1) {
    if (before[i - 1] === '\\') continue;
    if (before[i] === '}') depth += 1;
    else if (before[i] === '{') {
      depth -= 1;
      if (!depth) return /\\[tdc]?frac\s*$/.test(before.slice(0, i));
    }
  }
  return false;
}

/**
 * A Greek letter typed right after a Latin one stays letters in the field,
 * `e^{-\frac{btau}{m}}` for the key `e^{-b\tau/m}`: the name is that letter
 * where the key has it and every letter that stands before the name is a
 * variable of the key (Physics 1's Chapter 9 Review, Problem 90, December 28,
 * 2026). A word (`\text{…}`), a command's name, and a subscript are not read.
 * The field makes the letter itself now (field-settings.mjs); this is for a
 * paste, and for a page still open on the older field.
 */
function withGreekAfterLetters(text, key) {
  const names = FIELD_GREEK_NAMES.filter((name) => new RegExp(`\\\\(?:var)?${name}(?![a-zA-Z])`).test(key));
  if (!names.length) return text;
  const letters = new Set(key.replace(/\\(?:text[a-z]*|mathrm|operatorname)\s*\{[^{}]*\}|\\[a-zA-Z]+/g, ' ').match(/[a-zA-Z]/g) ?? []);
  const run = new RegExp(`\\\\(?:text[a-z]*|mathrm|operatorname)\\s*\\{[^{}]*\\}|_\\s*\\{[^{}]*\\}|\\\\[a-zA-Z]+|(?<![a-zA-Z])([a-zA-Z]*?)(${names.join('|')})`, 'g');
  return text.replace(run, (match, before, name) => (before !== undefined && [...before].every((letter) => letters.has(letter)) ? `${before}\\${name} ` : match));
}

export function readKeyboard(studentRaw, answerRaw, context = '') {
  if (studentRaw == null) return studentRaw;
  const typed = String(studentRaw);
  const key = String(answerRaw ?? '');
  let text = withoutFieldWrappers(typed, key, context)
    .replace(/\\differentialD(?![a-zA-Z])\s*(\\[tdc]?frac\s*\{)\s*/g, '$1d')
    .replace(/(\\[a-zA-Z]+)?\\differentialD(?![a-zA-Z])\s*/g, (match, command) => (command ? `${command} d` : 'd'))
    .replace(/\\operatorname\s*\{\s*\\mathrm\s*\{\s*([a-zA-Z]+)\s*\}\s*\}/g, '\\mathrm{$1}')
    .replace(/\\mathrm\{mi\}\s*\\nu\s*te(s?)(?![a-zA-Z])/g, '\\mathrm{minute$1}')
    .replace(/\\mathrm\{(mi|inch)\}\s*(les?|es)(?![a-zA-Z])/g, '\\mathrm{$1$2}')
    .replace(/\\sec\s*(onds?)(?![a-zA-Z])/g, '\\mathrm{sec$1}')
    .replace(/^(\s*)(?:<|\\langle(?![a-zA-Z]))([^<>=]*,[^<>=]*)\\ge(?![a-zA-Z])\s*(?=<|\\langle(?![a-zA-Z]))/, '$1\\langle $2\\rangle=')
    .replace(/_\{([a-zA-Z\s]*\\times[a-zA-Z\s]*)\}/g, (match, letters) => `_{${letters.replace(/\\times\s*/g, 'xx')}}`)
    .replace(/(?<![\\a-zA-Z])de<(?=\s*\})/g, '\\partial t')
    .replace(/(?<![\\a-zA-Z])partial(?=\s*[a-zA-Z\\^}])/g, '\\partial ')
    // A space after `partial` leaves the fraction: `\frac{partialf}{partial}x`.
    .replace(/\{\s*\\partial\s*\}\s*([a-zA-Z])(?=\s*(?:=|\(|\\left))/g, '{\\partial $1}')
    .replace(/(?<![\\a-zA-Z])\\in\s*f(?=\s*$)/, '\\infty');
  text = text.replace(FIELD_OPERATOR_UNIT, (match, unit) => (unit === 'sec' && /\\sec(?![a-zA-Z])/.test(key) ? match : ` \\mathrm{${unit}}`));
  if (!holdsXi(key, context)) text = text.replace(FIELD_XI, (match, command) => `${command ? `${command} ` : ''}xi`);
  for (const name of FIELD_GREEK_NAMES) {
    if (new RegExp(`\\\\(?:var)?${name}(?![a-zA-Z])`).test(key)) text = text.replace(new RegExp(`(?<![\\\\a-zA-Z{])${name}`, 'g'), `\\${name} `);
  }
  text = withGreekAfterLetters(text, key);
  if (/\\infty(?![a-zA-Z])/.test(key)) text = text.replace(/(^|[=,([+\-]|\\lbrack|[<>])(\s*)inf(?=\s*(?:$|[,)\]]|\\right|\\rbrack))/g, '$1$2\\infty');
  if (/\\cup(?![a-zA-Z])/.test(key)) text = text.replace(/([)\]]|\\rbrack)\s*U\s*(?=(?:\\left\s*)?(?:[([]|\\lbrack))/g, '$1\\cup');
  return text === typed ? studentRaw : text;
}

export function preprocess(raw) {
  const despaced = stripGroupingCommas(foldPrimes(enDashSigns(raw)))
    .replace(/\\\\(?=[a-zA-Z])/g, '\\')
    .replace(/\\[,;:!]/g, '')
    // The rest of TeX's always-ignorable spacing, which `\,`/`\;`/`\:`/`\!`
    // above and `~` below already stand for: a control space and the named
    // quads carry no value, so a response may not be graded on whether it
    // wrote one. `9.3\ \%` is the percent `9.3\%`.
    //
    // To a SPACE, never to nothing, so a strip can never fuse two numerals
    // into a third ("9.3\ 5"); and behind a `(?<!\\)` guard, so the `\\` this
    // corpus writes as an escaped backslash is never eaten half at a time.
    // Named macros need the letter boundary or `\spacer` loses its head; the
    // control space has no name to lose, and `0.399\ m`, the page's own display
    // pasted, kept its backslash and was "Not quite" (Chemistry review #289,
    // December 24, 2026).
    //
    // Stripping is also what stops them counting as ink: `\quad` is a
    // `\[a-zA-Z]` control sequence, so `2.0794415416798357\quad` read as
    // symbolic — an `exact` answer — while saying the decimal that token
    // exists to refuse.
    .replace(/(?<!\\)\\(?:(?:qquad|quad|thinspace|enspace|space)(?![a-zA-Z])| )/g, ' ')
    .replace(/~/g, ' ')
    // An exponent with a sign and no braces, `LT^-1`: what a paste of plain
    // text leaves in the field (typing braces it). TeX raises the sign alone,
    // the engine reads an operator it does not know and drops the factor, and
    // `LT^-1` graded `correct` against the key `L` (Physics 1 §1.4, December
    // 24, 2026). The sign and what follows it are the exponent.
    .replace(/\^\s*([+\-−])\s*(\d+|[a-zA-Z]|\([^()]*\))/g, (match, sign, power) => `^{${sign === '+' ? '+' : '-'}${power}}`)
    // A bold single letter is the letter: the textbook writes its basis
    // vectors `\mathbf{i}`, `\mathbf{j}`, and the unit-vector key
    // `-\frac{3\sqrt{10}}{10}i-\frac{\sqrt{10}}{10}j` graded the bold
    // spelling `incorrect` (Precalculus knowledge checks re-review, October
    // 12, 2026). The letter keeps exactly the reading the plain spelling has
    // (a space parts it from a command name before it, `\sin\mathbf{x}`).
    .replace(/\\(?:mathbf|boldsymbol|bm)\s*(?:\{\s*([a-zA-Z])\s*\}|([a-zA-Z])(?![a-zA-Z]))/g,
      (match, braced, bare, at, text) => `${/\\[a-zA-Z]+$/.test(text.slice(0, at)) ? ' ' : ''}${braced ?? bare}`)
    // A hyperbolic function by its name in letters is the function. TeX has
    // no `\csch` or `\sech`, so the page and MathLive write
    // `\operatorname{csch}`, and the engine reads that spelling for `sech`
    // alone: `-2\coth x\operatorname{csch}^2x` boxed as a product with a
    // variable named csch and graded `incorrect` against
    // `-2(\sinh x)^{-3}\cosh x` (Calculus Volume 1 §6.9, December 21, 2026).
    // The commands are the spelling the engine and closeTrigArguments read.
    // MathLive serializes the name it holds as `\operatorname{\mathrm{csch}}`,
    // which graded `invalid`, so the inner wrapper is taken off first.
    .replace(/\\operatorname\s*\{\s*(\\mathrm\s*\{\s*(?:sinh|cosh|tanh|coth|sech|csch)\s*\})\s*\}/g, '$1')
    .replace(/\\(?:operatorname|mathrm|textrm|text)\s*\{\s*(sinh|cosh|tanh|coth|sech|csch)\s*\}(\s*[a-zA-Z])?/g,
      (match, name, next) => `\\${name}${next ? ` ${next.trim()}` : ''}`);
  const despacedTail = fixLoneDifferentialNumerator(despaced)
    .replace(/(^|[^\d.\w])(\d+) +(\d+)\/(\d+)/g, '$1$2\\frac{$3}{$4}')
    // A mixed number that multiplies by juxtaposition loses its whole part in
    // CE 0.58.0 — group it explicitly. The leading boundary refuses a digit
    // that belongs to an exponent ("x^2\frac{1}{2}"); the lookahead fires only
    // on the juxtaposition/superscript tokens that trigger the defect.
    .replace(
      /(^|[^\d.\w^])(\d+)\s*\\[tdc]?frac\s*\{(\d+)\}\s*\{(\d+)\}(?=\s*(?:[A-Za-z(^]|\\[a-zA-Z]))/g,
      '$1\\left($2+\\frac{$3}{$4}\\right)',
    )
    .replace(/((?:\d+)?\.\d+)\s*(?=\(|\\left\()/g, '$1\\cdot ')
    // The engine reads a numeral, `e`/`E`, then a numeral as scientific
    // notation: `110e+360d` is 1.1×10³⁶³·d and `2+3e` never equals `3e+2`
    // (300). A whole-number coefficient, `e`, then a SIGN is algebra — the
    // variable `e` or Euler's number plus a term (Intermediate Algebra §4.7)
    // — so brace the letter and the engine reads the product. A decimal
    // mantissa or an unsigned exponent (`2.0794e0`, `1.5e-3`) is a
    // calculator readout and stays a number for the exact tokens to refuse.
    // A numeral that is the first unbraced argument of a fraction,
    // `\frac1e-2`, is not a coefficient: the engine reads `\frac1e` as 1/e on
    // its own, but the brace made it `\frac1{e}`, which it refuses, so
    // `\frac1e-2` graded `invalid` (Calculus Volume 1 chapter 6, December 20,
    // 2026). The lookbehind leaves that numeral alone.
    .replace(/(^|[^\d.])(?<!\\[tdc]?frac\s*)(\d+)\s*([eE])(?=\s*[+-]\s*\d)/g, '$1$2{$3}')
    .replace(/−/g, '-')
    // Epsilon has two TeX spellings and two code points, and they are one
    // letter: the page prints `\varepsilon` (the book's glyph), MathLive's
    // inline shortcut "epsilon" types `\epsilon`, and a pasted or dictated
    // response carries U+03B5 or the lunate U+03F5. The engine reads each as
    // its own symbol, so `\frac{\epsilon}{3}` graded `incorrect` against
    // `\frac{\varepsilon}{3}` (Calculus Volume 1 Section 2.5, December 13,
    // 2026). Fold every spelling onto `\varepsilon`; the trailing space keeps
    // a following letter out of the command name.
    .replace(/\\epsilon(?![a-zA-Z])|[\u03b5\u03f5]/g, '\\varepsilon ')
    // Phi likewise (Calculus Volume 3 Section 2.7, December 22, 2026): the
    // page prints the book's `\varphi`, MathLive's "phi" types `\phi`, and
    // `\rho\cos\phi=6` graded `incorrect` against `\rho\cos\varphi=6`.
    .replace(/\\phi(?![a-zA-Z])|[\u03c6\u03d5]/g, '\\varphi ')
    // Likewise a typed Unicode delta or infinity is the command.
    .replace(/\u03b4/g, '\\delta ')
    .replace(/\u221e/g, '\\infty ')
    .replace(/×/g, '\\times ')
    .replace(/÷/g, '\\div ')
    .replace(/·/g, '\\cdot ')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/⁴/g, '^4');
  return closeTrigArguments(despacedTail).trim();
}

/**
 * A trigonometric (inverse, hyperbolic) function or a logarithm (`\ln`,
 * `\log`, `\log_b`) with a BARE argument takes
 * the run of numerals, letters, Greek letters, and their powers after it —
 * `\sin 2x`, `\sin xy`, `\tan\pi x`, `\sin x^2` (sin of x²) — and the run
 * ends at the next function-like factor: `\ln`, `\log`, `\exp`, `\sqrt`, a
 * `\frac`, `e^{…}`, or an explicit `\cdot`/`\times` — and, after a
 * logarithm, a trig function. The engine read on through all of them:
 * `\csc^2x\ln x` was csc²(x ln x), `\sin x\cdot e^x` sin(x eˣ),
 * `\ln x\sin x` ln(x sin x), so `\csc^2(x\ln x)` graded `correct` against `\csc^2x\ln x` and
 * `\sin x\sqrt{x}` `incorrect` against `\sqrt{x}\sin x` (Calculus Volume 1
 * chapter 3 preparation, December 14, 2026). Such a run is wrapped in
 * parentheses; a run that ends any other way is left as written, and so is
 * a function-like argument right after the head (`\sin\sqrt{x}`,
 * `\sin\frac{x}{2}`, `\cos\ln x`, `\sin e^x`), which is the argument. A
 * fraction there opens the run rather than ending it, so `\sin\frac{x}{3}e^y`
 * is sin(x/3)·e^y, as `\cos xe^y` is cos(x)·e^y — the engine took the power
 * into the sine (Calculus Volume 3 chapter 4, December 22, 2026) — and
 * `\sin\frac12xe^y` is sin(x/2)·e^y; `\sin\frac{x}{3}y` and
 * `\sin\frac{x}{3}(y+1)` keep the engine's reading.
 * Another trig head already ends a trig run in the engine (`\sin x\cos x`).
 * A bracketed group ends a run that holds a letter (`\cos x(x+\cos x)`,
 * `2\csc x(\csc^2x+\cot^2x)`), and one that holds θ, φ or ρ
 * (`\rho\sin\varphi(\cos\theta+\sin\theta)`, which the engine read as the sine
 * of the product: Calculus Volume 3 §5.5, December 23, 2026); after numerals
 * alone (`\sin 2(x+1)`) it is still the argument, unless the product is what
 * equals the key (numeralArgumentClosed).
 */
const TRIG_COMMAND_NAME = /^(?:arc)?(?:sin|cos|tan|cot|sec|csc)h?$/;
const BARE_ARGUMENT_HEAD = /\\(?:(?:arc)?(?:sin|cos|tan|cot|sec|csc)h?|ln|log)(?![a-zA-Z])/g;
const GREEK_ATOMS = new Set(['pi', 'theta', 'vartheta', 'alpha', 'beta', 'gamma', 'delta', 'varepsilon', 'zeta', 'eta',
  'kappa', 'lambda', 'mu', 'nu', 'xi', 'rho', 'sigma', 'tau', 'phi', 'varphi', 'chi', 'psi', 'omega']);
// A trigonometric head and the power on its name, as pieces of a pattern.
const TRIG_HEAD = String.raw`\\(?:arc)?(?:sin|cos|tan|cot|sec|csc)h?(?![a-zA-Z])`;
const HEAD_POWER = String.raw`(?:\s*\^\s*(?:\{[^{}]*\}|\d))?`;
// The Greek letters that name an angle or a radius: a bracket after one ends
// the argument, as after a Latin letter. `\pi` is a number, and `\omega(t-1)`,
// `\pi(x-1)` are how a phase is written, so the rest keep the engine's reading.
const ANGLE_LETTERS = new Set(['theta', 'vartheta', 'phi', 'varphi', 'rho']);
const ARGUMENT_CLOSERS = new Set(['ln', 'log', 'lg', 'lb', 'exp', 'sqrt', 'frac', 'dfrac', 'tfrac', 'cfrac', 'cdot', 'times']);
function closeTrigArguments(text, numeralsToo = false) {
  if (!/\\(?:(?:arc)?(?:sin|cos|tan|cot|sec|csc)|ln|log)/.test(text)) return text;
  const skipSpaces = (at) => { while (text[at] === ' ') at += 1; return at; };
  // The end of a `^…` exponent (or a `_…` subscript) at `at` — a braced
  // group or one character — or `at` itself.
  const afterExponent = (at, mark = '^') => {
    const caret = skipSpaces(at);
    if (text[caret] !== mark) return at;
    const from = skipSpaces(caret + 1);
    if (text[from] !== '{') return from < text.length ? from + 1 : at;
    let depth = 0;
    for (let i = from; i < text.length; i += 1) {
      if (text[i] === '{') depth += 1;
      else if (text[i] === '}' && (depth -= 1) === 0) return i + 1;
    }
    return at;
  };
  const commandAt = (at) => (text[at] === '\\' ? (text.slice(at + 1).match(/^[a-zA-Z]+/) ?? [null])[0] : null);
  // The end of the `\frac` at `at` — two arguments, each a braced group, a
  // command, or one character — or -1.
  const afterFraction = (at) => {
    let end = at + commandAt(at).length + 1;
    for (let argument = 0; argument < 2; argument += 1) {
      end = skipSpaces(end);
      if (end >= text.length) return -1;
      if (text[end] === '{') {
        const close = groupEnd(text, end, '{}');
        if (close < 0) return -1;
        end = close + 1;
      } else end += commandAt(end) ? commandAt(end).length + 1 : 1;
    }
    return end;
  };
  let out = '';
  let copied = 0;
  for (const head of text.matchAll(BARE_ARGUMENT_HEAD)) {
    if (head.index < copied) continue;
    const logarithm = !TRIG_COMMAND_NAME.test(head[0].slice(1));
    // The parenthesis goes right after the head: `\log_2 (x)\sin x`, with a
    // space before it, still read as log₂(x sin x).
    const subscriptEnd = afterExponent(head.index + head[0].length, '_');
    const headEnd = afterExponent(subscriptEnd);
    const start = skipSpaces(headEnd);
    // A logarithm raised to a whole-number power, `\ln^5(2)`, `\ln^2x`,
    // `\log_3^2|x|`, is the power of the logarithm — the textbook's
    // notation for (ln 2)⁵ — and the engine refuses it (`invalid`) where it
    // reads `\sin^2x` (Calculus Volume 1 chapter 6 preparation, December 20,
    // 2026). It is rewritten `\left(\ln(2)\right)^{5}`. Only a positive whole
    // power qualifies: `\ln^{-1}` stays as the engine reads it, never a
    // silent reciprocal.
    const power = logarithm
      ? text.slice(subscriptEnd, headEnd).match(/^\s*\^\s*(?:\{\s*([1-9]\d*)\s*\}|([1-9]))$/)
      : null;
    const liftedHead = power && `${text.slice(copied, head.index)}\\left(${text.slice(head.index, subscriptEnd).trimEnd()}`;
    const liftedPower = power && `\\right)^{${power[1] ?? power[2]}}`;
    if (power) {
      // A delimited argument: `(…)`, `\left(…\right)`, `|…|`, `\left|…\right|`.
      let groupEnd = -1;
      if (text[start] === '(') {
        for (let i = start, depth = 0; i < text.length; i += 1) {
          if (text[i] === '(') depth += 1;
          else if (text[i] === ')' && (depth -= 1) === 0) { groupEnd = i + 1; break; }
        }
      } else if (text[start] === '|') {
        const close = text.indexOf('|', start + 1);
        if (close > start + 1) groupEnd = close + 1;
      } else if (/^\\left\s*(?:\(|\||\\vert(?![a-zA-Z]))/.test(text.slice(start))) {
        const delimiters = /\\(left|right)(?![a-zA-Z])/g;
        delimiters.lastIndex = start;
        for (let depth = 0, mark; (mark = delimiters.exec(text));) {
          if (mark[1] === 'left') depth += 1;
          else if ((depth -= 1) === 0) {
            const closer = text.slice(delimiters.lastIndex).match(/^\s*(?:\)|\||\\vert(?![a-zA-Z]))/);
            if (closer) groupEnd = delimiters.lastIndex + closer[0].length;
            break;
          }
        }
      }
      if (groupEnd > 0) {
        out += `${liftedHead}${closeTrigArguments(text.slice(start, groupEnd))}${liftedPower}`;
        copied = groupEnd;
        continue;
      }
    }
    let at = start;
    let end = start;
    let atoms = 0;
    let lettered = false;
    let closed = false;
    for (;;) {
      at = skipSpaces(at);
      const ch = text[at];
      const command = commandAt(at);
      if (ch !== undefined && /[\d.]/.test(ch)) {
        while (/[\d.]/.test(text[at] ?? '')) at += 1;
      } else if (ch !== undefined && /[a-zA-Z]/.test(ch)) {
        if (ch === 'e' && atoms > 0 && text[skipSpaces(at + 1)] === '^') { closed = true; break; }
        at += 1;
        lettered = true;
      } else if (command && GREEK_ATOMS.has(command)) {
        at += command.length + 1;
        if (ANGLE_LETTERS.has(command)) lettered = true;
      } else if (command && atoms === 0 && /^[tdc]?frac$/.test(command) && afterFraction(at) > 0) {
        at = afterFraction(at);
      } else {
        // A bracketed group closes a run that holds a letter (`\cos x(x+1)`
        // is cos(x)·(x+1)); after numerals alone it is the argument's
        // (`\sin 2(x+1)`, `\sin 2\pi(x-1)` keep the engine's reading).
        const group = ch === '(' || ch === '[' || command === 'left';
        closed = atoms > 0 && ((group && (lettered || numeralsToo)) || (command !== null && !group
          && (ARGUMENT_CLOSERS.has(command) || (logarithm && TRIG_COMMAND_NAME.test(command)))));
        break;
      }
      at = afterExponent(at);
      end = at;
      atoms += 1;
    }
    if (power) {
      // A bare argument is the run, however it ended — unless a bracketed
      // group follows a run of numerals the engine would read on into
      // (`\ln^2 2(x+1)`), which is left as written.
      const next = text[at] === '(' || text[at] === '[' || commandAt(at) === 'left';
      if (atoms > 0 && (closed || !next)) {
        out += `${liftedHead}(${closeTrigArguments(text.slice(start, end).trim())})${liftedPower}`;
        copied = end;
      }
      continue;
    }
    if (!closed) continue;
    out += `${text.slice(copied, headEnd).trimEnd()}(${closeTrigArguments(text.slice(start, end).trim())})`;
    copied = end;
  }
  return out + text.slice(copied);
}

/**
 * If expr is an equation with a plain variable on one side ("x = -3/2" or
 * "-3/2 = x"), return { variable, value }; otherwise null.
 */
function asVariableEquation(expr) {
  if (expr.operator !== 'Equal' || expr.ops?.length !== 2) return null;
  const [lhs, rhs] = expr.ops;
  if (lhs.symbol) return { variable: lhs.symbol, value: rhs };
  if (rhs.symbol) return { variable: rhs.symbol, value: lhs };
  return null;
}

/**
 * Split a comma-delimited answer without splitting commas nested in ordered
 * pairs, intervals, function arguments, or TeX groups.
 *
 * Exported (with stripGroupingCommas) so the content lint reasons about
 * authored list answers with exactly the rules the grader applies.
 */
export function splitTopLevelCommas(raw) {
  const parts = [];
  let start = 0;
  const stack = [];
  let escaped = false;
  for (let i = 0; i < raw.length; i += 1) {
    const char = raw[i];
    if (escaped) {
      escaped = false;
      continue;
    }
    if (char === '\\') {
      escaped = true;
      continue;
    }
    if (char === '{' || char === '(' || char === '[') stack.push(char);
    else if (char === '}' || char === ')' || char === ']') stack.pop();
    else if (char === ',' && stack.length === 0) {
      parts.push(raw.slice(start, i).trim());
      start = i + 1;
    }
  }
  parts.push(raw.slice(start).trim());
  return parts;
}

/* ---------------------------------------------------------------------------
 * Non-termination guards for the equivalence ladder
 *
 * Two Compute Engine entry points do not terminate on conjugate-radical
 * shapes — the exact shapes every "rationalize a two-term denominator"
 * prompt prints (Elementary Algebra §9.5), reachable at runtime by a learner
 * pasting the prompt back as the response. Measured against the pinned
 * 0.58.0:
 *
 * - `isEqual()` never returns once EITHER operand is a quotient whose
 *   denominator mixes a variable radicand with a numeric one
 *   (`\frac{\sqrt{2}}{\sqrt{x}-\sqrt{3}}`) — against ANY comparand,
 *   including a plain `x`.
 * - `simplify()` never returns on some differences of radical expressions
 *   with no radical denominator at all (`\frac{\sqrt{2}(\sqrt{x}+3)}{x-3}`
 *   minus `\frac{\sqrt{2}(\sqrt{x}+\sqrt{3})}{x-3}` — one mistyped `\sqrt`),
 *   which is the failure playbook §6 records.
 *
 * `ce.timeLimit` interrupts neither — the loops they are stuck in check no
 * deadline — and grading runs synchronously on the main thread, so a
 * wall-clock timeout cannot exist. The only safe move is to never hand
 * either entry point its hang class:
 *
 * - a radical-denominator operand skips `isEqual` entirely, and
 * - any operand with a radical over a symbol replaces the `simplify(diff)`
 *   step.
 *
 * Both fall back to bounded numeric sampling (`subs` + `N()`, measured
 * terminating on every hang shape): agreement within 1e-9 at three sample
 * points grades equivalent; anything else — disagreement, a singularity at
 * every point — fails safe to not equivalent. A pasted conjugate prompt
 * therefore grades `form` ("That value is right — now write it as a
 * simplified radical"), the outcome the answerForm was built to produce,
 * instead of freezing the page.
 *
 * Sampling decides where the engine either hung or false-negatived, so it is
 * MORE complete than what it replaces: pastes of radical prompts that used
 * to grade `incorrect` by engine failure now grade as the value-equal
 * responses they are. Every radical re-expression exercise must therefore
 * carry an `answerForm` — the passable-by-retyping lint enforces exactly
 * this, and the two §6 retrofits it newly surfaced are closed in content.
 * Comparisons with no variable radicand anywhere — the overwhelming bulk of
 * the corpus — never reach either guard and grade exactly as before.
 * ------------------------------------------------------------------------ */

const containsSymbol = (expr) => (
  expr.symbol ? true : (expr.ops ?? []).some(containsSymbol)
);

/** A power with a negative numeric exponent over a base holding a symbol, anywhere in the tree. */
function negativePowerOverSymbol(expr) {
  if (expr.operator === 'Power' && expr.ops?.[1]?.isNumberLiteral && expr.ops[1].re < 0
    && containsSymbol(expr.ops[0])) return true;
  return (expr.ops ?? []).some(negativePowerOverSymbol);
}

/** A square/nth root (or fractional power) with a symbol in its radicand. */
function radicalOverSymbol(expr) {
  if ((expr.operator === 'Sqrt' || expr.operator === 'Root') && containsSymbol(expr.ops[0])) {
    return true;
  }
  if (expr.operator === 'Power') {
    const exponent = expr.ops[1];
    if (exponent?.isNumberLiteral && !Number.isInteger(exponent.re)
      && containsSymbol(expr.ops[0])) return true;
  }
  return (expr.ops ?? []).some(radicalOverSymbol);
}

/**
 * True when the expression holds a denominator `isEqual` may never return
 * from: a `Divide` whose divisor — or a negative power whose base — contains
 * a radical over a symbol.
 */
function radicalDenominator(expr) {
  if (expr.operator === 'Divide' && radicalOverSymbol(expr.ops[1])) return true;
  if (expr.operator === 'Power') {
    const exponent = expr.ops[1];
    if (exponent?.isNumberLiteral && exponent.re < 0
      && radicalOverSymbol(expr.ops[0])) return true;
  }
  return (expr.ops ?? []).some(radicalDenominator);
}

/**
 * The THIRD non-termination class, found by the decoration sweep in
 * check-answer.test.mjs and measured against the pinned 0.58.0: neither
 * `isEqual` nor `simplify` returns once one operand holds a LOGARITHM
 * together with a symbolic denominator. No radical is involved.
 *
 *   `\frac{\log 7}{x}`                      vs `\frac{1}{x}`   — hangs
 *   `\frac{3}{x}\cdot\frac{\log 7}{\log 7}` vs `\frac{3}{x}`   — hangs
 *   `\frac{3}{x}\cdot\frac{\sqrt7}{\sqrt7}` vs `\frac{3}{x}`   — returns
 *   `\frac{3}{x}\cdot\frac{7}{7}`           vs `\frac{3}{x}`   — returns
 *   `3x\cdot\frac{\log 7}{\log 7}`          vs `3x`            — returns
 *
 * Both halves are required, in the SAME operand, which is what the pairs
 * above pin: a logarithm alone is fine, a symbolic denominator alone is fine.
 * `\pi` and `\sqrt{}` in the same position are fine too, so this is a
 * logarithm-specific defect and the guard says so rather than widening to
 * "any command", which would route sound comparisons to sampling for nothing.
 *
 * Reachable by ordinary typing: a learner answering any `\frac{a}{x}` key can
 * write a logarithm into it, and the page would freeze rather than grade —
 * the same availability failure the two guards above exist to prevent, and
 * fixed the same way, by never handing the entry point its hang class.
 */
const containsLogarithm = (expr) => (
  ['Log', 'Ln', 'Lb', 'Lg'].includes(expr.operator)
    ? true
    : (expr.ops ?? []).some(containsLogarithm)
);

/**
 * Does the expression apply a reciprocal trigonometric function? The pinned
 * engine cannot decide equality once `\sec` or `\csc` stands in a denominator:
 * `\frac{1}{\csc t}` against `\sin t`, `\frac{1}{\sec t}` against `\cos t`,
 * `\frac{\cot x}{\csc x}` against `\cos x` and `\frac{\sec t}{\csc t}`
 * against `\tan t` all graded `incorrect`, identically equal (found August
 * 27, 2026; Precalculus chapters 5–6 re-review, October 4, 2026, where the
 * retyped 5.3 prompt was told "wrong" instead of `form`). Such a pair is
 * decided by sampling, as a logarithm's is.
 */
const containsReciprocalTrig = (expr) => (
  ['Sec', 'Csc', 'Cot'].includes(expr.operator)
    ? true
    : (expr.ops ?? []).some(containsReciprocalTrig)
);

/** Does the expression hold a sine, a cosine, or a tangent (equivalent())? */
const containsCircularTrig = (expr) => (
  ['Sin', 'Cos', 'Tan'].includes(expr.operator) || (expr.ops ?? []).some(containsCircularTrig)
);

/**
 * Does the expression apply an inverse function real only on a bounded
 * interval? The pinned engine's `isEqual` calls `\arcsin x` equal to
 * `\arcsin y` and `\arccos x` to `\arccos y`, so a response in the wrong
 * variable graded `correct` (Calculus Volume 1 3.9, December 14, 2026). Such a
 * pair is decided by sampling on the key's real domain, as a logarithm's is.
 */
const RESTRICTED_INVERSES = ['Arcsin', 'Arccos', 'Arcsec', 'Arccsc', 'Arcosh', 'Artanh', 'Arcoth', 'Arsech', 'Arccosh', 'Arctanh'];
const containsRestrictedInverse = (expr) => (
  RESTRICTED_INVERSES.includes(expr.operator) || (expr.ops ?? []).some(containsRestrictedInverse)
);

/**
 * Does the expression apply a hyperbolic function? The pinned engine's
 * `isEqual` samples random points, and where exponentials nearly cancel it
 * refused a true equality one call in seven: `\cosh x-\sinh x` against
 * `e^{-x}`, `\frac{e^x-e^{-x}}{2}` against `\sinh x` (Calculus Volume 1 6.9,
 * December 21, 2026). Such a pair is decided by hyperbolicEquivalent().
 */
const HYPERBOLICS = ['Sinh', 'Cosh', 'Tanh', 'Coth', 'Sech', 'Csch'];
const containsHyperbolic = (expr) => (
  HYPERBOLICS.includes(expr.operator) || (expr.ops ?? []).some(containsHyperbolic)
);

/**
 * The FOURTH class, found by the Prealgebra 4.2 re-review (September 26,
 * 2026): `isEqual` never returns once an operand multiplies a non-integer
 * number by a quotient with a symbolic divisor — the half-finished
 * `\frac{2}{5}\cdot\frac{9}{y}` a learner types on the way to
 * `\frac{18}{5y}`, against ANY comparand (`x` included). `simplify` and
 * `N()` return. Measured against the pinned engine:
 *
 *   `\frac{2}{5}\cdot\frac{9}{y}`   — hangs     `2\cdot\frac{9}{y}` — returns
 *   `0.4\cdot\frac{9}{y}`            — hangs     `\frac{2}{5}\cdot\frac{1}{y}` — returns
 *   `\frac{2}{5}\cdot\frac{9}{y+1}` — hangs     `\frac{2}{5}y` — returns
 */
function fractionTimesSymbolQuotient(expr) {
  if (expr.operator === 'Multiply') {
    const ops = expr.ops ?? [];
    const fractional = ops.some((op) => op.isNumberLiteral && !Number.isInteger(op.re));
    if (fractional && ops.some((op) => !op.isNumberLiteral && symbolDenominator(op))) return true;
  }
  return (expr.ops ?? []).some(fractionTimesSymbolQuotient);
}

/**
 * The FIFTH class, and the one that holds the third and fourth (Calculus
 * Volume 1 4.1, December 14, 2026): `isEqual` never returns once an operand
 * divides by a symbol and holds a constant that is not an integer — π, e, a
 * root, a logarithm or sine of a numeral, a fraction — against ANY comparand.
 * The hint's own formula on 4.1's first checkpoint, `\frac{1}{2\pi r^2}`,
 * typed against the key `\frac{1}{72\pi}` froze the item. Measured against
 * the pinned engine:
 *
 *   `\frac{\pi}{r}` vs `5`      — hangs     `\frac{3}{r}` vs `5`           — returns
 *   `\frac{\sqrt2}{r}` vs `5`   — hangs     `\frac{1}{\pi+r}` vs `5`      — returns
 *   `\frac{\pi+1}{x}` vs `5`    — hangs     `\frac{1}{\pi r}+1` vs `5`    — returns
 *   `\frac{2\pi}{3r}`, `\frac{\sin 1}{r}`, `\frac{1}{\pi}r^{-1}` — hang
 *
 * The shapes that return are not told apart from the ones that hang: every
 * operand with a symbol under a bar (or to a negative power) and a
 * non-integer constant anywhere is decided by sampling, which terminates.
 */
const ENGINE_CONSTANTS = new Set(['Pi', 'ExponentialE', 'GoldenRatio', 'EulerGamma', 'CatalanConstant', 'ImaginaryUnit']);
// A function LETTER applied or primed (`f(x)`, `f'(x)`, `g(2)`): no engine function.
const holdsFunctionLetter = (expr) => (expr.ops !== undefined && expr.ops !== null
  && (!/^[A-Z][a-zA-Z]+$/.test(expr.operator ?? '') || ['Derivative', 'D', 'Predicate'].includes(expr.operator)))
  || (expr.ops ?? []).some(holdsFunctionLetter);
function holdsNonIntegerConstant(expr) {
  // A literal the engine holds as anything but a machine integer counts: a
  // fraction, a decimal, an exact radical (`5e+17sqrt(2)`, whose float is a
  // whole number), and the big decimal `4.8\\cdot10^3` folds to — 4800, and
  // `\\frac{4.8\\cdot10^3}{q}` hung where `\\frac{4800}{q}` returned.
  // (The engine holds an integer as a number or as the exact n/1 with no radical.)
  if (expr.isNumberLiteral) {
    const value = expr.numericValue;
    if (typeof value === 'number') return !Number.isInteger(value);
    return !(Array.isArray(value?.rational) && Number(value.rational[1]) === 1 && Number(value.radical ?? 1) === 1 && Number(value.im ?? 0) === 0);
  }
  if (expr.symbol) return ENGINE_CONSTANTS.has(expr.symbol);
  if (!expr.ops) return false;
  // An engine function of numerals alone (`\\sqrt2`, `\\sin 1`, `\\ln 2`). A
  // function LETTER is no constant: `f'(x)` and `g(2)` cannot be sampled,
  // and a key in them keeps the engine's reading (Calculus Volume 1 3.3).
  // A sum over a bound letter is one too (`\\sum_{n=1}^{5}\\frac{1}{2^n}` over q hung).
  if (!['Negate', 'Add', 'Multiply'].includes(expr.operator) && expr.unknowns.length === 0 && !holdsFunctionLetter(expr)) return true;
  return expr.ops.some(holdsNonIntegerConstant);
}
const constantOverSymbolDenominator = (expr) => symbolDenominator(expr) && holdsNonIntegerConstant(expr);

/**
 * Numeral arithmetic left written out — the unfinished step a shape token
 * must refuse, which the engine folds before any parse-based predicate sees
 * it (found by the Prealgebra chapters 2–11 re-review, September 2026):
 *
 * - a product of two numerals: `6\cdot x+6\cdot 8`, `2\times(-3)y`;
 * - arithmetic inside an exponent: `x^{8-(-3)}`, `\frac{1}{y^{7-2}}`;
 * - a numeral raised to a power (not for `single-power`, whose base may be
 *   a numeral): `(-14)^2x^2` for `196x^2`.
 *
 * A numeral fraction counts as a numeral on either side of the product:
 * `\frac{1}{4}\cdot3q+\frac{1}{4}\cdot12` for `\frac{3}{4}q+3` and
 * `\frac{2}{5}\cdot\frac{5}{2}(20y+50)` (found by the Elementary Algebra
 * chapter 1 re-review, September 2026).
 */
const NUMERAL_PRODUCT = /\d\s*(?:\\cdot|\\times|\*)\s*\(?\s*-?\s*\d/;
const NUMERAL_FRACTION = /\\[tdc]?frac\s*\{\s*-?\s*\d+(?:\.\d+)?\s*\}\s*\{\s*\d+(?:\.\d+)?\s*\}/g;
const EXPONENT_ARITHMETIC = /\^\s*\{[^{}]*\d\s*(?:[-+*]|\\cdot|\\times)\s*\(?\s*-?\s*\d[^{}]*\}/;
// The power may follow `\pi`, the number a substituted formula keeps
// (`4\pi(3)^2`, `4\pi3^2` for `36\pi`), and a parenthesized numeral may
// follow a lone letter (`x(3)^2` for `9x`): the lookbehind that keeps a
// subscript or a number's tail out read the `i` of `\pi` and the letter as
// word characters, so both graded `correct` under `single-term` (Precalculus
// chapters 11–12 re-review, October 12, 2026).
const NUMERAL_POWER = /(?:^|[^\w\\}]|\\pi|(?<![\\a-zA-Z])[a-zA-Z](?=\())(?:\(\s*-?\s*\d+(?:\.\d+)?\s*\)|\d+(?:\.\d+)?)\s*\^(?!\s*\{?\s*\\circ)/;
/** The braced numerator and denominator of a leading `\frac{…}{…}`, or []. */
function fracHalves(bare) {
  const head = bare.match(/^\\[tdc]?frac\s*/);
  if (!head) return [];
  const halves = [];
  let i = head[0].length;
  for (let k = 0; k < 2; k += 1) {
    while (bare[i] === ' ') i += 1;
    if (bare[i] !== '{') return [];
    let depth = 0;
    const start = i + 1;
    for (; i < bare.length; i += 1) {
      if (bare[i] === '{') depth += 1;
      else if (bare[i] === '}') { depth -= 1; if (depth === 0) break; }
    }
    if (depth !== 0) return [];
    halves.push(bare.slice(start, i));
    i += 1;
  }
  return halves;
}
// A lone numeral in parentheses multiplied by juxtaposition — `2(3)`,
// `(2)(3)`, `(-2)3` — is the same product as `2\cdot3`: `\frac{\pi}{2(3)}`
// graded `correct` against `\frac{\pi}{6}` under `single-term` where
// `\frac{\pi}{2\cdot3}` was refused (Precalculus chapters 5–6 re-review,
// October 4, 2026). A power of the group (`(-3)^2`) is writesNumeralPower's.
// A parenthesized numeral after a closing group, `(-\sqrt3)(1)`, is the same
// product (Precalculus chapters 7–8 re-review, October 5, 2026).
// A powered group is a base, not a factor: `10(0.85)^{t}` is the damped
// model's finished coefficient and base (same re-review).
const NUMERAL_GROUP_PRODUCT = /\d\s*\(\s*-?\s*\d+(?:\.\d+)?\s*\)(?!\s*\^)|\(\s*-?\s*\d+(?:\.\d+)?\s*\)\s*\(?\s*-?\s*\d|\)\s*\(\s*-?\s*\d+(?:\.\d+)?\s*\)/;
// A coefficient on each side of `\pi` is the same product, `\pi` standing
// between the numerals: `4\pi(9)`, `4\pi 9` and `\frac43\pi(27)` graded
// `correct` against `36\pi` under `single-term` (Precalculus chapters 11–12
// re-review, October 12, 2026). A lone coefficient after `\pi`, `\pi(36)`,
// is one coefficient, and a power of the numeral is writesNumeralPower's.
const PI_NUMERAL_PRODUCT = /(?:\d|\})\s*\\pi\s*(?:\(\s*-?\s*)?\d/;
const writesNumeralProduct = (bare) => {
  const text = bare.replace(NUMERAL_FRACTION, '1');
  return NUMERAL_PRODUCT.test(text) || NUMERAL_GROUP_PRODUCT.test(text) || PI_NUMERAL_PRODUCT.test(bare);
};
const writesExponentArithmetic = (bare) => EXPONENT_ARITHMETIC.test(bare);
// An exponent of 1 written out (`z^1`, `3x^{1}`) is a power not yet dropped,
// as `^0` is a factor not yet dropped; the engine folds it, so `z^1` passed
// `no-like-terms`, `expanded`, `distributed` and `single-term` against `z`
// (grader residuals, October 13, 2026). `^{12}`, `^{1/5}` and `^{-1}` are
// other exponents.
const UNIT_EXPONENT = /\^\s*(?:\{\s*1\s*\}|1(?![\d.]))/;
const writesUnitExponent = (bare) => UNIT_EXPONENT.test(bare);
/**
 * A fraction both of whose halves open with a minus — `\frac{-1}{-1+\cos\theta}`
 * for `\frac{1}{1-\cos\theta}`, `\frac{-x+1}{-x-2}` — writes a factor −1 over
 * itself, the sign not yet cleared (grader residuals, October 13, 2026).
 * Every `\frac` at any depth is read; a lone minus in one half
 * (`\frac{-1}{\cos\theta-1}`, `\frac{-3}{x-2}`) is a sign written once.
 */
function writesSignedFractionHalves(bare) {
  for (let i = 0; i < bare.length; i += 1) {
    if (bare[i] !== '\\') continue;
    const command = bare.slice(i).match(/^\\[tdc]?frac(?![a-zA-Z])/);
    if (!command) {
      i += bare.slice(i).match(/^\\(?:[a-zA-Z]+|[\s\S])?/)[0].length - 1;
      continue;
    }
    const numerator = readTexArgument(bare, i + command[0].length);
    const denominator = numerator && readTexArgument(bare, numerator[1]);
    if (!denominator) return false;
    if ([numerator[0], denominator[0]].every((half) => /^\s*[-−]/.test(half))) return true;
    i += command[0].length - 1;
  }
  return false;
}
/**
 * Two numeral coefficients written in one product term, with letters or a
 * dot between them: `5x\cdot13y` and `x\cdot5\cdot y\cdot13` (and the
 * juxtaposed `5xy13`) for `65xy`. NUMERAL_PRODUCT sees a numeral only
 * directly beside the dot, and the engine folds every spelling into one
 * coefficient, so `single-logarithm` passed `\log_8(5x\cdot13y)` against
 * `\log_8(65xy)` and `single-term` passed `5xy13` (Precalculus knowledge
 * checks re-review, October 12, 2026).
 *
 * Read on ONE additive term: a numeral run, a parenthesized lone numeral
 * (`(13)`) and a numeral fraction each count once, and a numeral with a
 * numeral fraction after it is one mixed number. Exponents, subscripts,
 * radicands, a fraction holding a letter, and every other group are stepped
 * over (their own terms are read by the caller), and a function name ends
 * the term — what follows it is its argument, so `2\sin3x` is one coefficient.
 */
const COEFFICIENT_ENDING_FUNCTION = /^(?:arc)?(?:sin|cos|tan|csc|sec|cot)h?$|^(?:log|ln|exp|lg)$/;
function writesSecondNumeral(term) {
  // A slash numeral fraction (`x^{1/2}`) is one numeral, as `\frac12` is.
  const text = term.replace(/(\d)\s*\{,\}\s*(?=\d)/g, '$1').replace(/\d+(?:\.\d+)?\s*\/\s*\d+(?:\.\d+)?/g, '1');
  const isNumeral = (piece) => /^\s*-?\s*\d+(?:\.\d+)?\s*$/.test(piece);
  let numerals = 0;
  let i = 0;
  const numeralFractionAt = (at) => {
    const head = text.slice(at).match(/^\s*\\[tdc]?frac(?![a-zA-Z])/);
    if (!head) return null;
    const numerator = readTexArgument(text, at + head[0].length);
    const denominator = numerator && readTexArgument(text, numerator[1]);
    if (!denominator) return null;
    return isNumeral(numerator[0]) && isNumeral(denominator[0]) ? denominator[1] : null;
  };
  while (i < text.length) {
    const char = text[i];
    if (char === '^' || char === '_') {
      i = readTexArgument(text, i + 1)?.[1] ?? text.length;
      continue;
    }
    if (char === '\\') {
      const command = text.slice(i).match(/^\\(?:[a-zA-Z]+|[\s\S])?/)[0];
      const name = command.slice(1);
      if (COEFFICIENT_ENDING_FUNCTION.test(name)) break;
      if (/^[tdc]?frac$/.test(name)) {
        const end = numeralFractionAt(i);
        if (end !== null) {
          numerals += 1;
          i = end;
          continue;
        }
        const numerator = readTexArgument(text, i + command.length);
        i = (numerator && readTexArgument(text, numerator[1])?.[1]) ?? text.length;
        continue;
      }
      if (name === 'sqrt') {
        let at = i + command.length;
        while (text[at] === ' ') at += 1;
        if (text[at] === '[') at = text.indexOf(']', at) + 1 || text.length;
        i = readTexArgument(text, at)?.[1] ?? text.length;
        continue;
      }
      i += command.length;
      continue;
    }
    if (char === '(' || char === '{') {
      const group = readDelimitedGroup(text, i);
      if (!group) return false;
      if (char === '(' && isNumeral(group[0])) numerals += 1;
      i = group[1];
      continue;
    }
    const run = text.slice(i).match(/^\d+(?:\.\d+)?|^\.\d+/);
    if (run) {
      numerals += 1;
      i += run[0].length;
      const mixed = numeralFractionAt(i);
      if (mixed !== null) i = mixed;
      continue;
    }
    i += 1;
  }
  return numerals > 1;
}
/** writesSecondNumeral() on every additive term, at the top level and in every group. */
const writesScatteredNumerals = (bare) => [bare, ...writtenGroups(bare)]
  .some((text) => splitTopLevelTerms(text).some((term) => writesSecondNumeral(term.trim().replace(/^[+-]\s*/, ''))));
const writesNumeralPower = (bare) => NUMERAL_POWER.test(bare);
// The imaginary unit written as a letter of its own — not inside a command
// name (`\pi`, `\infty`, `\sin`) and not the head of a longer word.
const IMAGINARY_LETTER = /(?<!\\[a-zA-Z]*)i(?![a-zA-Z])/g;
const IMAGINARY_LETTER_ONCE = /(?<!\\[a-zA-Z]*)i(?![a-zA-Z])/;
// A power of i left written — `20i-12i^2` for `12+20i`, `i^{35}` for `-i` —
// is numeral arithmetic left undone exactly as `(-14)^2` is: the engine folds
// `i^2` to −1 before any parse-based predicate sees it, so `expanded` and
// `no-like-terms` passed the unfinished product line (Intermediate Algebra
// 8.8, October 3, 2026). Not read inside a summation, whose index may be `i`.
const writesImaginaryPower = (bare) => !/\\sum(?![a-zA-Z])/.test(bare)
  && /(?<!\\[a-zA-Z]*)i\s*\^/.test(bare);
// The imaginary unit below a fraction bar is a division not yet carried out:
// `4+\frac{6}{i}` and `\frac{6}{i}+\frac{4i}{i}` passed against `4-6i` —
// standard form a+bi never divides by i (Precalculus 3.1, October 4, 2026).
// `6i^{-1}` is writesImaginaryPower's; a written `\div i` or `/i` is the same.
function writesImaginaryDenominator(bare) {
  if (/\\sum(?![a-zA-Z])/.test(bare)) return false;
  const imaginary = /(?<!\\[a-zA-Z]*)i(?![a-zA-Z])/;
  for (const divide of bare.matchAll(/(?:\\div(?![a-zA-Z])|\/)\s*/g)) {
    const at = divide.index + divide[0].length;
    const divisor = bare[at] === '(' || bare[at] === '{'
      ? readDelimitedGroup(bare, at)?.[0] : bare.slice(at).match(/^[\d.\s]*[a-zA-Z]?/)[0];
    if (divisor && imaginary.test(divisor)) return true;
  }
  for (const opener of bare.matchAll(/\\[tdc]?frac(?![a-zA-Z])/g)) {
    const numerator = readTexArgument(bare, opener.index + opener[0].length);
    const denominator = numerator && readTexArgument(bare, numerator[1]);
    if (denominator && imaginary.test(denominator[0])) return true;
  }
  return false;
}

/** A quotient whose divisor holds a symbol: `\frac{3}{x}`, `\frac{3}{x+1}`, `x^{-1}`. */
function symbolDenominator(expr) {
  if (expr.operator === 'Divide' && containsSymbol(expr.ops[1])) return true;
  if (expr.operator === 'Power') {
    const exponent = expr.ops[1];
    if (exponent?.isNumberLiteral && exponent.re < 0 && containsSymbol(expr.ops[0])) return true;
  }
  return (expr.ops ?? []).some(symbolDenominator);
}

const logarithmOverSymbolDenominator = (expr) => containsLogarithm(expr) && symbolDenominator(expr);

// Positive (the radicals chapter assumes variables ≥ 0), spread out, and away
// from the small integers the corpus uses in denominators like `x - 3`, so a
// singularity at one point cannot exhaust the sample set.
const SAMPLE_POINTS = [2.47, 0.61, 7.83, 1.19, 4.52, 0.23, 9.41];

/**
 * The book's rule for a variable under a radical. The square-root sections
 * of the algebra books assume it nonnegative, so `\sqrt{x^2}` is `x` there
 * and the positive points decide; that is the default. A calculus variable
 * runs over every real: `\sqrt{x^2}` is `|x|`, and against the key
 * `\frac{1}{2\sqrt{x+4}}` the response `\frac{1}{2\sqrt{|x|+4}}` is another
 * function, which the default graded `correct`. A book listed in
 * data/grader.json (`realVariables`) is graded with
 * `checkAnswer(…, { variables: 'real' })`: every pair that reaches
 * numericallyEquivalent() must also agree at the mirrored points
 * (agreesAtNegativePoints), wherever both sides are real there. Held for the
 * length of one outermost checkAnswer() call, so the gradings that call
 * makes of its own — an accepted key, a list member, a reflected pair — are
 * read by the same rule whatever options they pass (December 21, 2026).
 */
let realVariables = false;
const SAMPLE_TOLERANCE = 1e-9;
/**
 * The engine drops a factor below its own 1e-10 while it multiplies, so
 * `-2(\sinh x)^{-3}\cosh x` is 0 at x = ±9.41, where its value is ∓5.4e-8,
 * and `2\csc x(\csc^2x+\cot^2x)` is off in its eighth digit there. A point
 * where numericallyEquivalent()'s two sides differ by more than
 * SAMPLE_TOLERANCE and no more than this is a near miss: it neither refutes
 * the pair nor counts toward the floor of strict agreements. Read as a
 * disagreement, it refused every right rewriting of the first key once a
 * calculus page was also sampled below zero (December 21, 2026).
 */
const NEAR_MISS_TOLERANCE = 1e-6;
const SAMPLES_REQUIRED = 3;

const sampleIsZero = (value) => Number.isFinite(value.re) && Number.isFinite(value.im)
  && Math.abs(value.re) < SAMPLE_TOLERANCE && Math.abs(value.im) < SAMPLE_TOLERANCE;

/**
 * Value equality by evaluation at sample points — the guarded replacement for
 * `isEqual`/`simplify`. `unknowns` rather than a symbol walk, so a known
 * constant (π) is evaluated, never substituted. Every failure mode — too few
 * finite samples, any disagreement, an exception — is not-equivalent: for a
 * guarded (unrationalized) response that grades `incorrect`, which is the
 * safe side.
 */
/** Does a logarithm in `expr` take an argument holding an absolute value? */
const logOfAbsoluteValue = (expr) => (['Ln', 'Log', 'Lb', 'Lg'].includes(expr.operator)
  && containsOperator(expr.ops[0], 'Abs')) || (expr.ops ?? []).some(logOfAbsoluteValue);

function numericallyEquivalent(studentExpr, answerExpr) {
  const diff = ce.box(['Subtract', studentExpr, answerExpr]);
  const vars = diff.unknowns;
  if (vars.length === 0) return sampleIsZero(diff.N());
  const logarithms = containsLogarithm(studentExpr) || containsLogarithm(answerExpr);
  // An absolute value inside a logarithm on one side only extends that
  // side's domain to its mirror: `\ln|x|` against `\ln x`, `\log_2|x-1|`
  // against `\log_2(-(x-1))`, `2\ln|x+3|-1` against `2\ln(x+3)-1` agree on
  // the common domain and graded `correct` — the wrong graph. Such a pair is
  // read on the UNION of the two domains: a point where one side is real and
  // the other is not is a disagreement (Precalculus chapter 4 re-review,
  // round 2, October 4, 2026). A log property that moves the domain without
  // a bar (condense/expand) keeps the common-domain reading.
  const unionDomain = logarithms && logOfAbsoluteValue(studentExpr) !== logOfAbsoluteValue(answerExpr);
  const options = { commonDomain: logarithms, unionDomain, nearMiss: true };
  let agreed = 0;
  for (const shift of SAMPLE_SHIFTS) {
    for (let i = 0; i < SAMPLE_POINTS.length && agreed < SAMPLES_REQUIRED; i += 1) {
      const assignment = {};
      vars.forEach((name, j) => {
        assignment[name] = SAMPLE_POINTS[(i + 2 * j) % SAMPLE_POINTS.length] + shift;
      });
      const verdict = samplePointVerdict(studentExpr, answerExpr, assignment, options);
      if (verdict === 'disagree') return false;
      if (verdict === 'agree') agreed += 1;
    }
    if (agreed >= SAMPLES_REQUIRED) break;
  }
  // A logarithm's domain may lie wholly below zero — the key
  // `\log_2(-(x-1))` is real only for x < 1 — so the mirrored points are
  // read too, every one of them, and count toward the floor (Precalculus
  // 4.4, October 4, 2026). Wherever a logarithm is written, points are read
  // on the COMMON domain: a log property moves the domain
  // (`\log_2\frac{5x}{y}` is real at x, y < 0 where
  // `\log_2 5+\log_2 x-\log_2 y` is not; `\log_2(x^3(x-1)^2)` at x = 0.61
  // where `3\log_2 x+2\log_2(x-1)` is not), and the book grades the
  // condensed and expanded forms equal, leaving the writing to the form
  // tokens. Two logarithms with disjoint domains (`\ln x`, `\ln(-x)`) find
  // no common point and fall short of the floor.
  if (logarithms) {
    for (const shift of SAMPLE_SHIFTS) {
      for (let i = 0; i < SAMPLE_POINTS.length; i += 1) {
        const assignment = {};
        vars.forEach((name, j) => {
          assignment[name] = -(SAMPLE_POINTS[(i + 2 * j) % SAMPLE_POINTS.length] + shift);
        });
        const verdict = samplePointVerdict(studentExpr, answerExpr, assignment, options);
        if (verdict === 'disagree') return false;
        if (verdict === 'agree') agreed += 1;
      }
    }
  }
  // A key real only on a short interval — `\frac{-1}{\sqrt{1-x^2}}` on
  // (−1, 1), `\frac{-3}{\sqrt{6x-9x^2}}` on (0, ⅔) — holds two of the fixed
  // points, one short of the floor, so its right rewriting
  // `-(1-x^2)^{-1/2}` graded `incorrect` (Calculus Volume 1 chapter 3
  // preparation, December 14, 2026). While too few have agreed, the key's
  // domain is searched near zero, small positives first, then negatives;
  // every point is read as above, so a disagreement still fails the pair.
  for (let i = 0; i < DOMAIN_SEARCH_POINTS.length && agreed < SAMPLES_REQUIRED; i += 1) {
    const assignment = {};
    vars.forEach((name, j) => {
      assignment[name] = DOMAIN_SEARCH_POINTS[(i + 3 * j) % DOMAIN_SEARCH_POINTS.length];
    });
    const verdict = samplePointVerdict(studentExpr, answerExpr, assignment, options);
    if (verdict === 'disagree') return false;
    if (verdict === 'agree') agreed += 1;
  }
  if (variableExponent(studentExpr) || variableExponent(answerExpr)) {
    for (let i = 0; i < FAST_EXPONENTIAL_POINTS.length && agreed < SAMPLES_REQUIRED; i += 1) {
      const assignment = {};
      vars.forEach((name, j) => {
        assignment[name] = FAST_EXPONENTIAL_POINTS[(i + 3 * j) % FAST_EXPONENTIAL_POINTS.length];
      });
      const verdict = samplePointVerdict(studentExpr, answerExpr, assignment, options);
      if (verdict === 'disagree') return false;
      if (verdict === 'agree') agreed += 1;
    }
  }
  if (agreed < SAMPLES_REQUIRED) return false;
  if (!agreesBeyondABar(vars, studentExpr, answerExpr, options)) return false;
  return !(realVariables || negativesInScope(answerExpr)) || agreesAtNegativePoints(vars, studentExpr, answerExpr);
}

/**
 * An absolute value written on ONE side only is where two expressions can
 * agree at the first three points and differ elsewhere: past the bar's kink,
 * or below zero. The loop above stops at three agreeing points — 2.47, 0.61,
 * 7.83 — so against the key `\frac{1}{2\sqrt{x+4}}` a response adding
 * `|x-9|-(9-x)` (zero up to 9) graded `correct`, and against
 * `x\sec^2x+\tan x` the response `|x|\sec^2x+\tan x` did (Calculus Volume 1
 * Knowledge Check preparation, December 21, 2026). Such a pair is read at
 * EVERY fixed point and shift, and — unless a radical over a symbol in an
 * algebraic pair puts the square-root sections' nonnegative convention in
 * force (negativesInScope, transcendentalOverSymbol) — at the mirrored
 * points as well. These points can only refute.
 */
function agreesBeyondABar(vars, studentExpr, answerExpr, options) {
  if (containsOperator(studentExpr, 'Abs') === containsOperator(answerExpr, 'Abs')) return true;
  for (const shift of SAMPLE_SHIFTS) {
    for (let i = 0; i < SAMPLE_POINTS.length; i += 1) {
      const assignment = {};
      vars.forEach((name, j) => {
        assignment[name] = SAMPLE_POINTS[(i + 2 * j) % SAMPLE_POINTS.length] + shift;
      });
      if (samplePointVerdict(studentExpr, answerExpr, assignment, options) === 'disagree') return false;
    }
  }
  if (!realVariables && (radicalOverSymbol(studentExpr) || radicalOverSymbol(answerExpr))
    && !transcendentalOverSymbol(studentExpr) && !transcendentalOverSymbol(answerExpr)) return true;
  return agreesAtNegativePoints(vars, studentExpr, answerExpr);
}

/**
 * A trigonometric, inverse trigonometric, exponential, or logarithmic
 * function of a variable, anywhere in the tree. The square-root sections'
 * nonnegative convention belongs to algebraic expressions; a pair that
 * writes one of these beside its radical (`\frac{x}{\sqrt{1-x^2}}+\sin^{-1}x`,
 * `\frac{\sin t}{\sqrt{1+t^2}}`) is a function on both sides of zero.
 */
const TRANSCENDENTAL_OPERATOR = /^(?:Sin|Cos|Tan|Sec|Csc|Cot|Arc[a-z]+|Ln|Log|Lb|Lg|Exp)$/;
function transcendentalOverSymbol(expr) {
  if (TRANSCENDENTAL_OPERATOR.test(expr.operator ?? '') && (expr.ops ?? []).some(containsSymbol)) return true;
  if (expr.operator === 'Power' && expr.ops?.[1] && containsSymbol(expr.ops[1])) return true;
  return (expr.ops ?? []).some(transcendentalOverSymbol);
}

/**
 * Equality of a pair that holds a hyperbolic function (containsHyperbolic),
 * at small points on both sides of zero, every one of them read.
 * numericallyEquivalent()'s own points serve badly here: they are positive,
 * and `|\sinh x|` is not `\sinh x`; and by x = 7.83 the exponentials have
 * run away, so `\sinh(18x)` and `\cosh(18x)` agree within the tolerance and
 * the engine calls a cosecant 0. Where too few of the points lie in the key's
 * domain (an inverse hyperbolic cosine, x ≥ 1), that function decides. The
 * points below zero stay near it: the engine's `\cosh(-143)` is infinite.
 */
/**
 * How far floating point alone can put `expr` from its true value at
 * `assignment`: { value, error }, the error of each part carried up through
 * the sums, products, quotients, powers, and exponential functions it stands
 * in. `\cosh^2\frac1u-\sinh^2\frac1u` is 1, but at u = 0.07 it is the
 * difference of two numbers near 6×10¹¹, and the engine's value is off in the
 * fourth decimal place; the unsimplified Jacobian
 * `\frac{2vw}{u^2}(\cosh^2\frac1u-\sinh^2\frac1u)` graded `incorrect` against
 * `\frac{2vw}{u^{2}}` (Calculus Volume 3 §5.7, December 23, 2026). A point
 * where the two sides differ by no more than this neither refutes the pair
 * nor counts for it.
 */
function roundoff(expr, assignment) {
  const value = Math.abs(sampleValue(expr, assignment).re);
  const own = Number.EPSILON * value;
  const parts = (expr.ops ?? []).map((part) => roundoff(part, assignment));
  const sum = parts.reduce((total, part) => total + part.error, 0);
  const relative = parts.reduce((total, part) => total + (part.value > 0 ? part.error / part.value : 0), 0);
  let error = own + sum;
  if (['Multiply', 'Divide', 'Rational'].includes(expr.operator)) error = own + value * relative;
  else if (expr.operator === 'Power' && parts.length === 2) error = own + value * relative * Math.max(1, parts[1].value);
  else if (['Square', 'Cosh', 'Sinh', 'Exp'].includes(expr.operator)) error = own + 2 * value * Math.max(sum, expr.operator === 'Square' ? relative : 0);
  return { value, error };
}
function withinRoundoff(studentExpr, answerExpr, assignment) {
  const [student, answer] = [studentExpr, answerExpr].map((side) => ({ at: sampleValue(side, assignment), error: roundoff(side, assignment).error }));
  const apart = Math.abs(student.at.re - answer.at.re);
  return Number.isFinite(apart) && Math.abs(student.at.im) <= SAMPLE_TOLERANCE && Math.abs(answer.at.im) <= SAMPLE_TOLERANCE
    && apart <= 4 * (student.error + answer.error);
}
const HYPERBOLIC_POINTS = [0.23, -0.61, 1.19, -0.07, 0.83, -0.37, 0.07, -0.53, 0.61, -0.23, 2.47, -0.46];
const HYPERBOLIC_SAMPLES_REQUIRED = 5;
function hyperbolicEquivalent(studentExpr, answerExpr) {
  const vars = [...new Set([...studentExpr.unknowns, ...answerExpr.unknowns])];
  let agreed = 0;
  for (let i = 0; i < HYPERBOLIC_POINTS.length; i += 1) {
    const assignment = {};
    vars.forEach((name, j) => {
      assignment[name] = HYPERBOLIC_POINTS[(i + 5 * j) % HYPERBOLIC_POINTS.length];
    });
    const verdict = samplePointVerdict(studentExpr, answerExpr, assignment);
    if (verdict === 'disagree' && !withinRoundoff(studentExpr, answerExpr, assignment)) return false;
    if (verdict === 'agree') agreed += 1;
  }
  if (agreed < HYPERBOLIC_SAMPLES_REQUIRED) return numericallyEquivalent(studentExpr, answerExpr);
  return !holdsKink(studentExpr, answerExpr) || !grosslyApartFurtherOut(vars, studentExpr, answerExpr);
}

/**
 * HYPERBOLIC_POINTS lie in [−0.61, 2.47], so a response that parts from the
 * key only past a kink outside that interval agreed at every one of them:
 * `|x-3|\sinh x` graded `correct` against `(3-x)\sinh x`, and `|x+1|\sinh x`
 * against `(x+1)\sinh x`, which `isEqual` had refused (the port of this
 * branch, December 21, 2026). Only bars or a root make such a kink, so a
 * pair that writes one is read further out as well, on both sides of zero.
 *
 * Out there the engine's values cannot be trusted to the sampling tolerance —
 * `-2(\sinh x)^{-3}\cosh x` is 0 at x = 9.41 where its value is 5.4e-8, and
 * `\cosh(100x)` is infinite at every point below zero — so only a GROSS
 * difference there refuses the pair, and nothing out there counts as an
 * agreement (realValuesPart).
 */
const HYPERBOLIC_FAR_POINTS = [-1.19, 4.52, -2.47, 7.83, -4.52, -7.83];
const HYPERBOLIC_FAR_TOLERANCE = 1e-6;
const holdsKink = (...sides) => sides.some((side) => ['Abs', 'Sqrt', 'Root']
  .some((operator) => containsOperator(side, operator)));
const grosslyApartFurtherOut = (vars, studentExpr, answerExpr) => (
  realValuesPart(HYPERBOLIC_FAR_POINTS, HYPERBOLIC_FAR_TOLERANCE, vars, studentExpr, answerExpr)
);

/**
 * Do the two sides differ at one of `points`, by more than `tolerance` of the
 * larger value? A point counts only where BOTH sides are finite and real and
 * neither takes an even root of a negative; every other point is passed
 * over, so this can refute an equality and never proves one. A pair that
 * holds a restricted inverse is not read at all: `\sinh(\cosh^{-1}x)` is the
 * real number −2.26 at x = −2.47, outside its key's domain, and would refuse
 * the right `\sqrt{x^2-1}`.
 */
function realValuesPart(points, tolerance, vars, studentExpr, answerExpr) {
  if (containsRestrictedInverse(studentExpr) || containsRestrictedInverse(answerExpr)) return false;
  const real = (value) => Number.isFinite(value.re) && Number.isFinite(value.im)
    && Math.abs(value.im) <= SAMPLE_TOLERANCE * Math.max(1, Math.abs(value.re));
  for (let i = 0; i < points.length; i += 1) {
    const assignment = {};
    vars.forEach((name, j) => {
      assignment[name] = points[(i + j) % points.length];
    });
    if (outsideRealDomain(studentExpr, assignment) || outsideRealDomain(answerExpr, assignment)) continue;
    let student;
    let answer;
    try {
      [student, answer] = [studentExpr, answerExpr].map((side) => sampleValue(side, assignment));
    } catch {
      continue;
    }
    if (!real(student) || !real(answer)) continue;
    if (Math.abs(student.re - answer.re)
      > tolerance * Math.max(1, Math.abs(student.re), Math.abs(answer.re))) return true;
  }
  return false;
}

/**
 * numericallyEquivalent() decides a radical or a negative power over a symbol
 * at positive points alone, by the radicals chapters' convention that a
 * variable under a square root is nonnegative. A pair that writes a
 * hyperbolic function is from no such chapter: its variable runs over every
 * real, and `\sqrt{\cosh^2x-1}` is `|\sinh x|`. On the positive points it
 * graded `correct` against `\sinh x`, and `4\cosh(x)\sqrt{\cosh^2x-1}`
 * against the keyed `4\cosh(x)\sinh(x)` (Calculus Volume 1 6.9, exercise 389;
 * December 21, 2026). Such a pair must also agree at hyperbolicEquivalent()'s
 * points, below zero as well as above, and show no gross difference further
 * out. A pair with no hyperbolic function keeps the convention untouched.
 */
function agreesWhereHyperbolic(studentExpr, answerExpr) {
  if (!containsHyperbolic(studentExpr) && !containsHyperbolic(answerExpr)) return true;
  const vars = [...new Set([...studentExpr.unknowns, ...answerExpr.unknowns])];
  return !realValuesPart(HYPERBOLIC_POINTS, SAMPLE_TOLERANCE, vars, studentExpr, answerExpr)
    && !grosslyApartFurtherOut(vars, studentExpr, answerExpr);
}

// numericallyEquivalent's search of a short domain: inside (0, 1), then just
// past 1, then the mirror images, then further out below zero.
const DOMAIN_SEARCH_POINTS = [0.37, 0.13, 0.52, 0.83, 0.29, 0.71, 0.07, 0.94, 1.43, 1.71,
  -0.37, -0.13, -0.52, -0.83, -0.29, -0.71, -0.07, -0.94, -1.43, -2.47, -4.52, -7.83];

/**
 * One sample point of numericallyEquivalent(): 'agree', 'disagree', or
 * 'skip'. Equality is decided on the KEY's real domain, side by side, never
 * through the difference.
 *
 * - A point outside the key's real domain (a pole, or an even root of a
 *   negative) is skipped, whatever the response does there. The pinned
 *   engine's arithmetic is known-wrong off the real domain — complex division
 *   by |b| rather than |b|² (tools/verify/verify-answers.mjs
 *   `hasComplexDivision`), and `\frac{3x^2}{\sqrt{x-50}}` numericizes to the
 *   same −18.3i as `\frac{3x^2}{\sqrt{x-5}}` at x = 2.47, the radicand's value
 *   dropped — so neither an agreement nor a disagreement there means
 *   anything. The rationalized derivative `\frac{\sqrt{x-1}}{2(x-1)}` once
 *   "disagreed" with its key `\frac{1}{2\sqrt{x-1}}` at x = 0.61; and those
 *   off-domain "agreements" counted toward the floor, so
 *   `\frac{3x^2}{\sqrt{x-50}}` graded `correct` against
 *   `\frac{3x^2}{\sqrt{x-5}}` on four of them (Precalculus chapters 1–2
 *   re-review, October 4, 2026).
 * - A point inside the key's domain where the response is not defined is a
 *   disagreement: the response names a different function there.
 * - Otherwise the two values compare within a relative tolerance (the shifted
 *   points grow the values); a complex key compares both parts.
 */
function samplePointVerdict(studentExpr, answerExpr, assignment, { commonDomain = false, unionDomain = false, nearMiss = false } = {}) {
  if (beyondReach(studentExpr, assignment) || beyondReach(answerExpr, assignment)) return 'skip';
  if (faintPower(studentExpr, assignment) || faintPower(answerExpr, assignment)) return 'skip';
  const [student, answer] = [studentExpr, answerExpr].map((side) => sampleValue(side, assignment));
  const defined = (value, side) => Number.isFinite(value.re) && Number.isFinite(value.im)
    && !outsideRealDomain(side, assignment);
  if (!defined(answer, answerExpr)) return unionDomain && defined(student, studentExpr) ? 'disagree' : 'skip';
  if (!defined(student, studentExpr)) return commonDomain && !unionDomain ? 'skip' : 'disagree';
  const scale = Math.max(1, Math.abs(student.re), Math.abs(student.im), Math.abs(answer.re), Math.abs(answer.im));
  const apart = Math.max(Math.abs(student.re - answer.re), Math.abs(student.im - answer.im));
  if (apart <= SAMPLE_TOLERANCE * scale) return 'agree';
  return nearMiss && apart <= NEAR_MISS_TOLERANCE * scale ? 'skip' : 'disagree';
}

/** A hundred times what the engine drops (apartAtFixedPoint). */
const DROPPED_FACTOR_GAP = 1e-8;

/**
 * Are the two sides plainly different numbers at two of the fixed points? Only
 * a point where BOTH have a finite, nonzero value counts, and only a gap past
 * the near-miss tolerance, relative to the larger value: this refutes an "equal"
 * the engine guessed (equivalent(), the last step) and decides nothing else —
 * a pair with no such point keeps the engine's reading.
 */
function apartAtFixedPoint(studentExpr, answerExpr) {
  const vars = [...new Set([...studentExpr.unknowns, ...answerExpr.unknowns])];
  if (vars.length === 0) return false;
  const finite = (value) => Number.isFinite(value.re) && Number.isFinite(value.im);
  let differing = 0;
  for (let i = 0; i < SAMPLE_POINTS.length; i += 1) {
    const assignment = {};
    vars.forEach((name, j) => {
      assignment[name] = SAMPLE_POINTS[(i + 2 * j) % SAMPLE_POINTS.length];
    });
    let student;
    let answer;
    try {
      student = sampleValue(studentExpr, assignment);
      answer = sampleValue(answerExpr, assignment);
    } catch {
      continue;
    }
    if (!finite(student) || !finite(answer)) continue;
    // The engine drops a factor below its own 1e-10 while it multiplies:
    // `b^{17}` is 0 at b = 0.23 where `b^9\cdot b^8` is 1.4e-11, and
    // `\frac{2x^{20}}{x^{15}x^6}` is 0 where `\frac{2}{x}` is 8.7. A side
    // that came out 0, and a gap that small, say nothing.
    const zero = (value) => value.re === 0 && value.im === 0;
    if (zero(student) || zero(answer)) continue;
    const scale = Math.max(Math.abs(student.re), Math.abs(student.im), Math.abs(answer.re), Math.abs(answer.im));
    const apart = Math.max(Math.abs(student.re - answer.re), Math.abs(student.im - answer.im));
    if (apart > NEAR_MISS_TOLERANCE * scale && apart > DROPPED_FACTOR_GAP) differing += 1;
    if (differing >= 2) return true;
  }
  return false;
}

/**
 * The fixed points sit in (0, 10), so a radicand whose real domain starts
 * further out left too few of them inside it: the composition key
 * `\frac{3x^2}{\sqrt{x-5}}` is real only at 7.83 and 9.41, and the correct
 * rationalized `\frac{3x^2\sqrt{x-5}}{x-5}` graded `incorrect` for want of a
 * third agreeing point (Precalculus chapters 1–2 re-review, October 4, 2026).
 * The same points shifted out by each later step are tried while too few
 * have agreed; the first step is the fixed points themselves.
 */
const SAMPLE_SHIFTS = [0, 10, 100];

/**
 * `side` numericized at `assignment`. The pinned engine THROWS (a BigInt
 * conversion of NaN) on a quotient of an odd root at a negative point when
 * the divisor holds a numeral root it boxed as `2\sqrt[3]{1}`: the half-worked
 * `\frac{\sqrt[3]{x}}{\sqrt[3]{8}}` threw at x = −2.47 in the negative-point
 * check, and graded `incorrect` against `\frac{\sqrt[3]{x}}{2}` where `form`
 * was due (Precalculus 1.1, October 4, 2026). On a throw the side is
 * evaluated again with every variable-free subexpression folded to its value
 * first — the same value, so nothing is widened; a second throw propagates
 * and fails the comparison as before.
 */
function sampleValue(side, assignment) {
  if (beyondReach(side, assignment)) return NO_VALUE;
  const value = (expr) => (variableExponent(side) ? unchoppedValue(expr) : expr.N());
  try {
    return value(side.subs(assignment));
  } catch {
    const fold = (e) => {
      if (e.isNumberLiteral || e.symbol) return e;
      if (e.unknowns.length === 0) {
        const value = e.N();
        if (Number.isFinite(value.re) && Number.isFinite(value.im)) return value;
      }
      return e.ops ? ce.box([e.operator, ...e.ops.map(fold)]) : e;
    };
    return value(fold(side).subs(assignment));
  }
}

/**
 * Is a power in `side` too large or too small to be worked out at
 * `assignment`? The engine multiplies out every digit: `4^{t^4}` at t = 102.47
 * has 66 million of them, and beside a logarithm, whose pair is read at every
 * shifted point, `4t^3\ln(4)4^{t^4}` never answered (Calculus Volume 1 §6.7,
 * the December 24, 2026 review); 4^{t^4}\ln 4 at t = 60 alone took 12 seconds.
 * A power past e^{±POWER_REACH} is no ordinary number, so the point is passed
 * over: sampleValue() gives NO_VALUE, read as undefined, and
 * samplePointVerdict() skips the point whichever side holds the power.
 */
const POWER_REACH = 5000;
const NO_VALUE = Object.freeze({ re: NaN, im: NaN });
function beyondReach(expr, assignment) {
  if (!expr.ops) return false;
  if (expr.ops.some((op) => beyondReach(op, assignment))) return true;
  const exponential = expr.operator === 'Exp';
  if (!exponential && !(expr.operator === 'Power' && expr.ops[1])) return false;
  const exponent = expr.ops[exponential ? 0 : 1];
  if (exponent.isNumberLiteral && Math.abs(exponent.re) < 100) return false;
  const at = (op) => { const { re, im } = op.subs(assignment).N(); return Math.hypot(re, im); };
  const size = at(exponent);
  if (exponential) return size > POWER_REACH;
  const base = at(expr.ops[0]);
  return base > 0 && base !== 1 && size * Math.abs(Math.log(base)) > POWER_REACH;
}

/**
 * Does `expr` hold an exponential too small at `assignment` for the engine to
 * compare by? N() drops every factor below 1e-10, and with that switched off
 * (unchoppedValue) e^{-u} is still worked out to 40 decimal PLACES, so
 * e^{-78} has six figures. `6e^{-3x}(2e^x+9)` was 0 at x = 7.83 and graded
 * `incorrect` against `12e^{-2x}+54e^{-3x}`, as did every solution of a
 * linear equation with its exponential factored out (Calculus Volume 3 §7.1–7.3
 * and Volume 2 §4.1–4.5, the December 24, 2026 review). And two values that
 * are both nearly 0 agree whatever they are: `7e^{-100t}` was `correct`
 * against `5e^{-100t}`. A point where a power with a variable exponent is
 * below FAINT_POWER neither refutes a pair nor counts for it.
 */
const FAINT_POWER = 1e-10;
function faintPower(expr, assignment) {
  const powers = (expr.operator === 'Power' && (expr.ops[1]?.unknowns?.length ?? 0) > 0)
    || (expr.operator === 'Exp' && expr.unknowns.length > 0);
  if (powers) {
    const { re, im } = unchoppedValue(expr.subs(assignment));
    if (Math.hypot(re, im) < FAINT_POWER) return true;
  }
  return (expr.ops ?? []).some((op) => faintPower(op, assignment));
}
/** Points for a pair whose exponentials are faint at the fixed ones: `e^{-500t}`, on both sides of zero. */
const FAST_EXPONENTIAL_POINTS = [0.017, -0.013, 0.0041, -0.0067, 0.0011, -0.0019, 0.00031, -0.00047, 0.000053, -0.000071];

/**
 * Is `expr` outside its real domain at `assignment` — a square root, an
 * even-index root, or an even-denominator rational power of a negative real
 * radicand, anywhere in the tree? (evenRootOfNegative() below misses `Sqrt`,
 * which it never needed: the engine numericizes `\sqrt{-2.47}` imaginary.)
 */
function outsideRealDomain(expr, assignment) {
  const exponent = expr.operator === 'Power' ? expr.ops[1]?.json : null;
  const evenRoot = expr.operator === 'Sqrt'
    || (expr.operator === 'Root' && expr.ops[1]?.isNumberLiteral && expr.ops[1].re % 2 === 0)
    || (Array.isArray(exponent) && exponent[0] === 'Rational' && exponent[2] % 2 === 0);
  if (evenRoot) {
    if (beyondReach(expr.ops[0], assignment)) return false;
    const radicand = expr.ops[0].subs(assignment).N();
    // A radicand of NEGATIVE zero is a negative number that underflowed:
    // `\frac{1}{\sqrt{2-e^{x^{2}}}}` is boxed as the root of 1/(2 − e^{x²}),
    // and past x = 26.7 the exponential is infinite and the quotient −0. The
    // key read as the real number 0 at the points shifted by 100, where it
    // has no value, so its right rewritings `(2-e^{x^2})^{-1/2}` (NaN there)
    // and `\frac{\sqrt{2-e^{x^2}}}{2-e^{x^2}}` (−∞) "disagreed" and graded
    // `incorrect` (Calculus Volume 2 chapter 4, December 21, 2026).
    if (Number.isFinite(radicand.re) && Math.abs(radicand.im ?? 0) <= SAMPLE_TOLERANCE
      && (radicand.re < 0 || Object.is(radicand.re, -0))) return true;
  }
  // A logarithm of a non-positive argument, or to a non-positive base or
  // base 1, is not real either — but the engine numericizes `\ln(-2.47)` as
  // the finite complex 0.904+πi, and its `isEqual` called `\ln(x)` equal to
  // `\ln(-x)` and `\log_2(x-1)` equal to the key `\log_2(-(x-1))`
  // (Precalculus 4.4, October 4, 2026).
  if (['Ln', 'Log', 'Lb', 'Lg'].includes(expr.operator)) {
    if (beyondReach(expr, assignment)) return false;
    const real = (op) => {
      const value = op.subs(assignment).N();
      return Number.isFinite(value.re) && Math.abs(value.im ?? 0) <= SAMPLE_TOLERANCE ? value.re : null;
    };
    const argument = real(expr.ops[0]);
    if (argument === null || argument <= 0) return true;
    if (expr.operator === 'Log' && expr.ops[1]) {
      const base = real(expr.ops[1]);
      if (base === null || base <= 0 || base === 1) return true;
    }
  }
  return (expr.ops ?? []).some((op) => outsideRealDomain(op, assignment));
}

const FACTORIAL_OPERATORS = new Set(['Factorial', 'Factorial2', 'Binomial', 'Gamma']);
const factorialOverSymbol = (expr) => (FACTORIAL_OPERATORS.has(expr.operator)
  && (expr.ops ?? []).some((op) => (op.unknowns?.length ?? 0) > 0))
  || (expr.ops ?? []).some(factorialOverSymbol);
const factorialLetters = (expr, found = new Set()) => {
  if (FACTORIAL_OPERATORS.has(expr.operator)) (expr.ops ?? []).forEach((op) => (op.unknowns ?? []).forEach((name) => found.add(name)));
  (expr.ops ?? []).forEach((op) => factorialLetters(op, found));
  return found;
};
/**
 * Value equality of a pair that writes a factorial over a letter: each such
 * letter takes whole numbers (a factorial is read nowhere else, and the
 * engine floors a fraction under one), every other letter the usual sample
 * points. Three finite agreements and no disagreement, within the sampling
 * tolerance relative to the larger value; anything else is not equivalent.
 */
const WHOLE_SAMPLE_POINTS = [3, 4, 5, 6, 7, 8, 9, 10];
function agreesAtWholeNumbers(studentExpr, answerExpr) {
  const whole = new Set([...factorialLetters(studentExpr), ...factorialLetters(answerExpr)]);
  const vars = [...new Set([...studentExpr.unknowns, ...answerExpr.unknowns])];
  let agreed = 0;
  for (let i = 0; i < WHOLE_SAMPLE_POINTS.length; i += 1) {
    const assignment = {};
    vars.forEach((name, j) => {
      assignment[name] = ce.number(whole.has(name)
        ? WHOLE_SAMPLE_POINTS[(i + j) % WHOLE_SAMPLE_POINTS.length]
        : SAMPLE_POINTS[(i + 2 * j) % SAMPLE_POINTS.length]);
    });
    let student;
    let answer;
    try {
      [student, answer] = [studentExpr, answerExpr].map((side) => side.subs(assignment).N());
    } catch {
      continue;
    }
    const finite = (v) => Number.isFinite(v?.re) && Number.isFinite(v?.im ?? 0);
    if (!finite(student) || !finite(answer)) {
      if (finite(student) !== finite(answer)) return false;
      continue;
    }
    const scale = Math.max(1, Math.abs(student.re), Math.abs(answer.re));
    if (Math.abs(student.re - answer.re) > SAMPLE_TOLERANCE * scale
      || Math.abs((student.im ?? 0) - (answer.im ?? 0)) > SAMPLE_TOLERANCE * scale) return false;
    agreed += 1;
  }
  return agreed >= SAMPLES_REQUIRED;
}

/** A power (or `e^…`) whose exponent holds an unknown. */
const variableExponent = (expr) => ((expr.operator === 'Power' && (expr.ops[1]?.unknowns?.length ?? 0) > 0)
  || (expr.operator === 'Exp' && (expr.ops[0]?.unknowns?.length ?? 0) > 0))
  || (expr.ops ?? []).some(variableExponent);
/**
 * A negative constant to a variable power (`(-1)^{n+1}`, `(-\frac{1}{5})^n`):
 * real only at integers, so the fixed sample points cannot read it and the
 * pair keeps the engine's comparison — sampling refused `(-1)^{n-1}` for
 * `(-1)^{n+1}` (the 5.1 checker, December 21, 2026).
 */
const negativeBasePower = (expr) => (expr.operator === 'Power' && (expr.ops[1]?.unknowns?.length ?? 0) > 0
  && (expr.ops[0]?.unknowns?.length ?? 0) === 0 && expr.ops[0].N().re < 0)
  || (expr.ops ?? []).some(negativeBasePower);
const containsOperator = (expr, operator) => expr.operator === operator
  || (expr.ops ?? []).some((op) => containsOperator(op, operator));
const oddRootOverSymbol = (expr) => (expr.operator === 'Root' && expr.ops[1]?.isNumberLiteral
  && Math.abs(expr.ops[1].re % 2) === 1 && containsSymbol(expr.ops[0]))
  || (expr.ops ?? []).some(oddRootOverSymbol);

/**
 * Does the KEY put negative variable values in scope? The square-root
 * sections assume every variable is nonnegative ("we will assume that each
 * variable in a square-root expression represents a non-negative number"),
 * so `\sqrt{x^2}` IS `x` there and the positive sample points decide. The
 * higher-roots section lifts that: "We must use the absolute value signs when
 * we take an even root of an expression with a variable in the radical", and
 * an odd root is real for every variable value. So a key that writes an
 * absolute value, or an odd root over a variable, is also sampled at
 * negative points — `2y\sqrt[4]{3y^2}` against `2|y|\sqrt[4]{3y^2}` and
 * `3|p^3|\sqrt[3]{2p}` against `3p^3\sqrt[3]{2p}` graded `correct` on the
 * positive points alone (Elementary Algebra 9.7, September 27, 2026). Read
 * off the key only, so a learner's `|x|` against a square-root key `x` keeps
 * the nonnegative convention.
 */
function negativesInScope(answerExpr) {
  return containsOperator(answerExpr, 'Abs') || oddRootOverSymbol(answerExpr);
}

/**
 * The negative-point half of numericallyEquivalent(): every point with at
 * least one variable negative where BOTH sides are real must agree; a point
 * where either side is non-real (an even root of a negative) is outside the
 * common domain and skipped. No minimum count — the positive points already
 * proved agreement; these can only refute it.
 */
function agreesAtNegativePoints(vars, studentExpr, answerExpr) {
  // Every sign pattern of the first three variables, then each later
  // variable negative alone: with four letters the fourth was never
  // negative, so `|\theta_0|\cos(\sqrt{g/L}\,t)` passed for
  // `\theta_0\cos(\sqrt{g/L}\,t)` (Calculus Volume 3's second Knowledge
  // Check, December 23, 2026).
  const patterns = 2 ** Math.min(vars.length, 3);
  const signPatterns = [];
  for (let signs = 1; signs < patterns; signs += 1) signPatterns.push(signs);
  for (let j = 3; j < Math.min(vars.length, 30); j += 1) signPatterns.push(2 ** j);
  for (let i = 0; i < SAMPLE_POINTS.length; i += 1) {
    for (const signs of signPatterns) {
      const assignment = {};
      vars.forEach((name, j) => {
        const negative = j < 30 && ((signs >> j) & 1) === 1;
        assignment[name] = (negative ? -1 : 1) * SAMPLE_POINTS[(i + 2 * j) % SAMPLE_POINTS.length];
      });
      // Each side is evaluated on its own: the engine may fold the
      // difference into one fractional power (`c^3\sqrt[3]{c}` → `c^{10/3}`)
      // that is non-real at a negative point where both sides are real.
      // A side that takes a square root of a negative there is outside the
      // common domain whatever its value: the engine multiplies two
      // imaginary roots into a real, so `\sqrt{x}\sqrt{x+1}` was the real
      // −1.9 at x = −2.47 and "disagreed" with `\sqrt{x^2+x}`, where
      // `\sqrt{x}\sqrt{x+5}`, imaginary there, was skipped.
      if ([studentExpr, answerExpr].some((side) => outsideRealDomain(side, assignment))) continue;
      const values = [studentExpr, answerExpr].map((side) => sampleValue(side, assignment));
      if (!values.every((v) => Number.isFinite(v.re) && Number.isFinite(v.im)
        && Math.abs(v.im) <= SAMPLE_TOLERANCE)) continue;
      const [student, answer] = values.map((v) => v.re);
      if (Math.abs(student - answer) > NEAR_MISS_TOLERANCE * Math.max(1, Math.abs(student), Math.abs(answer))) {
        if ([studentExpr, answerExpr].some((side) => evenRootOfNegative(side, assignment) || faintPower(side, assignment))) continue;
        return false;
      }
    }
  }
  return true;
}

/**
 * Does `expr` take an even root (`\sqrt[4]{…}`, `\sqrt[6]{…}`, a power whose
 * exponent has an even denominator) of a radicand that is negative at
 * `assignment`? Such a point is outside the real domain, but the pinned
 * engine does not say so: `\sqrt{-2.47}` numericizes imaginary, as it
 * should, while `\sqrt[4]{-2.47}` numericizes to the REAL 1.2536 — the root of
 * the absolute value. So `x\sqrt[4]{x}` "disagreed" with the keyed
 * `|x|\sqrt[4]{x}` at x = −2.47 (−3.10 against 3.10) and graded
 * `incorrect`, where the square-root twin `x\sqrt{x}` against `|x|\sqrt{x}`
 * was skipped there and graded `correct` (Intermediate Algebra 8.2, October
 * 3, 2026). The radicand already forces x ≥ 0, so the bars are redundant and
 * the two are equal on the domain. Consulted only when a sample disagrees,
 * so it can skip a point, never fail one: where an even root's radicand is
 * a square (`\sqrt[4]{x^4}`, `\sqrt[4]{x^6}`) it is never negative and the
 * negative points still decide — `x` against `|x|` stays `incorrect`.
 */
function evenRootOfNegative(expr, assignment) {
  const index = expr.operator === 'Root' ? expr.ops[1]
    : expr.operator === 'Power' && expr.ops[1]?.operator === 'Rational' ? expr.ops[1].ops[1]
      : null;
  if (index?.isNumberLiteral && Number.isInteger(index.re) && index.re % 2 === 0) {
    const radicand = expr.ops[0].subs(assignment).N();
    if (Number.isFinite(radicand.re) && radicand.re < 0) return true;
  }
  return (expr.ops ?? []).some((op) => evenRootOfNegative(op, assignment));
}

/**
 * Two equations state the same condition exactly when their moved-to-one-side
 * forms are nonzero constant multiples of each other. The engine's `isEqual`
 * is not that check — on the pinned 0.58.0 it accepts equations that differ
 * in a symbol outright (`y-4=gx+2` vs `y-4=hx+2` → true), which
 * readFunctionNotation() makes reachable by ordinary typing
 * (`f(x)-4=g(x)+2` against an authored `y-4=h(x)+2`, where g and h are
 * different functions). Proportionality is decided by sampling (`subs` +
 * `N()`, the entry points the hang guards above already trust), and
 * cross-multiplied so no ratio is ever divided out: at every informative
 * sample point, student·answer₀ must agree with answer·student₀. The scaled
 * and rearranged restatements grading has always accepted stay equal; a
 * differing symbol, slope, or constant fails a sample. A side vanishing
 * where the other does not is already a decision.
 *
 * Two UNKNOWN-FREE equations are compared side by side, in either
 * orientation — never by whether each statement merely holds. Comparing
 * truth values makes every true equation equal to every other: `1+1=2`
 * graded `correct` against `5^2=25`, so any exercise keyed to a closed
 * numeric equation was passable by typing arithmetic unrelated to it, and no
 * `answerForm` could catch it (a bare true equation satisfies "no logarithm
 * left" just as the intended answer does). Ten exercises across four books
 * were exposed, all of them "write the equation/proportion" asks.
 *
 * This comparison stays permissive about restating the SAME relation, which
 * is what the equation path is for: the sides are compared by VALUE, so
 * `0.01=10^{-2}` still grades against an authored `10^{-2}=\frac{1}{100}`,
 * and the reversed orientation grades too. What it no longer accepts is a
 * DIFFERENT true statement — including the printed prompt of a conversion
 * ask, since `\log_5 25=2` has sides 2 and 2 where `5^2=25` has 25 and 25.
 * That makes the equation path reinforce `exponential-form` rather than
 * quietly undo it.
 */
/**
 * Index of the `)` closing the `(` at `open`, or -1. Depth-aware, so a nested
 * group does not end the argument early — `\log((x+1)(x+2))` must read its
 * whole argument, not stop at the first `)`.
 */
function matchingParenIndex(latex, open) {
  let depth = 0;
  for (let i = open; i < latex.length; i += 1) {
    if (latex[i] === '(') depth += 1;
    else if (latex[i] === ')') {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return -1;
}

/**
 * Can the logarithm rules still break this argument apart?
 *
 * They cannot when it is a single atom (one number or one variable), and they
 * cannot when it is a top-level SUM: there is no rule turning $\log(x+3)$ into
 * anything simpler, so `\ln(x+3)+\ln(x-1)` is a finished expansion. They still
 * can when the argument is a product, a quotient, a power, or a juxtaposition
 * — `25ab`, `\frac{a}{b}`, `x^2`, `(x+3)(x-1)` — which is what
 * `expanded-logarithms` exists to refuse.
 *
 * "Top level" means outside every bracket: the `+` in `(x+3)(x-1)` is nested,
 * so that argument is a product and stays rejected. A leading sign is not an
 * operator.
 */
function irreducibleLogArgument(argument) {
  const arg = argument.replace(/\s+/g, '');
  if (arg === '') return false;
  if (/^(?:\d+(?:\.\d+)?|[a-zA-Z])$/.test(arg)) return true;
  let depth = 0;
  for (let i = 0; i < arg.length; i += 1) {
    const char = arg[i];
    if (char === '(' || char === '{' || char === '[') depth += 1;
    else if (char === ')' || char === '}' || char === ']') depth -= 1;
    else if ((char === '+' || char === '-') && depth === 0 && i > 0) {
      // An exponent's own sign (`x^{-2}`) is nested; a caret immediately
      // before is not, so guard the one unbracketed spelling too.
      if (arg[i - 1] !== '^') return true;
    }
  }
  return false;
}

/**
 * A logarithm's argument with one leading minus taken off when what it
 * negates is a single atom (`-x`, `-3`) or one parenthesized sum
 * (`-(x-1)`, read as `x-1`) — the reflection `\log_2(-(x-1))` writes.
 * Anything else comes back as written.
 */
function unnegatedLogArgument(argument) {
  const arg = argument.replace(/\s+/g, '');
  if (/^-(?:\d+(?:\.\d+)?|[a-zA-Z])$/.test(arg)) return arg.slice(1);
  if (arg.startsWith('-(') && matchingParenIndex(arg, 1) === arg.length - 1) {
    const inner = arg.slice(2, -1);
    if (splitTopLevelTerms(inner).filter((term) => term.trim()).length > 1) return inner;
  }
  return argument;
}

/**
 * The logarithms `bare` writes — each call's argument, the text after it,
 * and its base (`e` for `\ln`, `10` for an unsubscripted `\log`) — and
 * whether a parenthesized group that is no logarithm's own argument holds a
 * logarithm (`\frac12(3\log x-4\log y)`). null when an argument is a
 * compound command (`\log\sqrt{x}`, `\ln\frac{a}{b}`), however it is read.
 */
function logWriting(bare) {
  const opener = /\\(?:log(?:_(\{[^{}]*\}|[0-9a-zA-Z]))?|ln)\s*/g;
  const calls = [];
  const argumentParens = new Set();
  let match;
  while ((match = opener.exec(bare)) !== null) {
    const at = match.index + match[0].length;
    const rest = bare.slice(at);
    let argument;
    let after;
    if (rest[0] === '{') {
      const group = readBalancedGroup(rest, 0);
      argument = group?.[0] ?? '';
      after = group ? rest.slice(group[1]) : '';
    } else if (rest[0] === '(') {
      const close = matchingParenIndex(rest, 0);
      argument = close === -1 ? '' : rest.slice(1, close);
      after = close === -1 ? '' : rest.slice(close + 1);
      argumentParens.add(at);
    } else if (rest[0] === '\\') {
      return null;
    } else {
      argument = rest.match(/^[0-9a-zA-Z.]+/)?.[0] ?? '';
      after = rest.slice(argument.length);
    }
    const base = match[0].startsWith('\\ln') ? 'e' : (match[1] ?? '10').replace(/[{}\s]/g, '');
    calls.push({ argument, after, base });
  }
  let groupsOfLogarithms = false;
  for (let i = 0; i < bare.length; i += 1) {
    if (bare[i] !== '(' || argumentParens.has(i)) continue;
    const close = matchingParenIndex(bare, i);
    if (close !== -1 && /\\(?:log|ln)(?![a-zA-Z])/.test(bare.slice(i + 1, close))) groupsOfLogarithms = true;
  }
  return { calls, groupsOfLogarithms };
}

/**
 * Is a logarithm's sum argument a one-variable integer polynomial that
 * factors over the integers — a common integer factor (`2x+4`), a common
 * power of the variable (`x^2+3x`), or a rational root (`x^2-9`,
 * `x^2-3x+2`, `x^3-8`)? An irreducible quadratic or a factor pair with no
 * rational root (`x^4+4`) reads as finished: this can only refuse.
 */
function reduciblePolynomialArgument(argument) {
  let expr;
  try {
    expr = parseLatex(preprocess(argument));
  } catch {
    return false;
  }
  if (!expr.isValid || expr.operator !== 'Add' || expr.unknowns.length !== 1) return false;
  const poly = exprToPolynomial(expr, expr.unknowns);
  if (!poly || poly.length < 2) return false;
  const coefficients = poly.map((c) => Number(c));
  if (!coefficients.every(Number.isSafeInteger)) return false;
  const degree = coefficients.length - 1;
  if (coefficients.reduce((g, c) => gcd(g, Math.abs(c)), 0) > 1) return true;
  if (degree < 2) return false;
  if (coefficients[0] === 0) return true;
  const divisors = (n) => {
    const out = [];
    for (let d = 1; d <= Math.abs(n) && d <= 10000; d += 1) if (n % d === 0) out.push(d);
    return out;
  };
  const value = (x) => coefficients.reduceRight((sum, c) => sum * x + c, 0);
  for (const p of divisors(coefficients[0])) {
    for (const q of divisors(coefficients[degree])) {
      if (Math.abs(value(p / q)) < 1e-9 || Math.abs(value(-p / q)) < 1e-9) return true;
    }
  }
  return false;
}

/**
 * Is `\log_base argument`, both written, a rational number — `\log 10000`,
 * `\log_9 9`, `\log_4 2`, `\log 1`, `\ln e`, `\log_b b`? A numeral base and
 * argument are compared exactly: some power b^p equals n^q with q ≤ 12.
 */
function logEvaluatesRationally(base, argument) {
  if (argument === base) return true;
  if (!/^\d+$/.test(argument)) return false;
  const n = Number(argument);
  if (n === 1) return true;
  const b = base === 'e' ? Math.E : /^\d+$/.test(base) ? Number(base) : null;
  if (b === null || b <= 1 || base === 'e') return false;
  const value = Math.log(n) / Math.log(b);
  for (let q = 1; q <= 12; q += 1) {
    const p = Math.round(value * q);
    if (p > 0 && Math.abs(value * q - p) < 1e-9 && BigInt(b) ** BigInt(p) === BigInt(n) ** BigInt(q)) return true;
  }
  return false;
}

function equationsEquivalent(studentExpr, answerExpr) {
  if (studentExpr.ops?.length !== 2 || answerExpr.ops?.length !== 2) return false;
  const sides = [studentExpr, answerExpr]
    .map((expr) => ce.box(['Subtract', expr.ops[0], expr.ops[1]]));
  const vars = [...new Set(sides.flatMap((side) => side.unknowns))];
  if (vars.length === 0) {
    const written = [studentExpr, answerExpr].map((eq) => eq.ops.map((op) => op.N()));
    const finite = (v) => Number.isFinite(v?.re) && Number.isFinite(v?.im);
    if (!written.flat().every(finite)) return false;
    const same = (a, b) => Math.hypot(a.re - b.re, a.im - b.im)
      <= SAMPLE_TOLERANCE * Math.max(1, Math.hypot(a.re, a.im), Math.hypot(b.re, b.im));
    const [student, answer] = written;
    return (same(student[0], answer[0]) && same(student[1], answer[1]))
      || (same(student[0], answer[1]) && same(student[1], answer[0]));
  }
  if (proportionalSides(sides, vars)) return true;
  // Clearing a variable denominator restates the same relation: `xy=16` IS
  // `y=\frac{16}{x}` (Elementary Algebra 8.9's inverse-variation keys, which
  // graded the learner's `xy=16` and `vw=3` incorrect, September 27, 2026).
  // Only a side's OWN variable denominators are multiplied through — where
  // one vanishes the uncleared side is undefined, so no solution is gained —
  // and the result must still be a CONSTANT multiple of the other side, so
  // `x^2y=16x` (the extra factor x admits the whole line x=0) and a solve
  // step multiplied by a variable (`x^2-3x=0` for `x-3=0`) stay refused.
  const cleared = sides.map((side) => {
    const denominators = variableDenominators(side);
    return denominators.length ? ce.box(['Multiply', side, ...denominators]) : null;
  });
  return (cleared[0] !== null && proportionalSides([cleared[0], sides[1]], vars))
    || (cleared[1] !== null && proportionalSides([sides[0], cleared[1]], vars))
    || (cleared[0] !== null && cleared[1] !== null && proportionalSides(cleared, vars))
    || oddRootGraph(studentExpr, answerExpr) || oddRootGraph(answerExpr, studentExpr);
}

/**
 * One curve written two ways, one of them solved with an odd root:
 * `y=2\sqrt[3]{x}` IS `y^3=8x` and `x=\frac{y^3}{8}` over the reals, and no
 * constant multiple relates the sides, so each graded `incorrect` against
 * the other (Calculus Volume 3, Section 3.1's eliminated parameters,
 * December 22, 2026). `solved` is `v=g(x)`: one letter alone, the other side
 * one other letter under an odd root. The pair is one curve when, at every
 * sample x of either sign, `other` holds at v = g(x) AND changes sign there
 * and nowhere else along v — so `y^2=x` against `y=\sqrt[3]{x^{…}}`-free
 * keys is never reached, and an equation with a second branch (`y^6=64x^2`
 * for `y=2\sqrt[3]{x}`, which `y=-2\sqrt[3]{x}` also satisfies) is refused.
 * An even root is no part of this: `y^2=x` is not `y=\sqrt{x}`.
 */
const ODD_ROOT_OFFSETS = [0.01, 0.05, 0.2, 0.5, 1, 2, 3, 5, 8, 13, 21, 50];
function oddRootGraph(solved, other) {
  const at = solved.ops.findIndex((op) => typeof op.symbol === 'string' && op.symbol.length > 0);
  if (at < 0) return false;
  const v = solved.ops[at].symbol;
  const g = solved.ops[1 - at];
  if (g.unknowns.length !== 1 || g.unknowns[0] === v || !oddRootOverSymbol(g)) return false;
  if (containsOperator(g, 'Sqrt') || containsOperator(g, 'Abs')) return false;
  const x = g.unknowns[0];
  const unknowns = [...new Set(other.ops.flatMap((op) => op.unknowns))];
  if (!unknowns.includes(v) || unknowns.some((name) => name !== v && name !== x)) return false;
  const relation = ce.box(['Subtract', other.ops[0], other.ops[1]]);
  const real = (value) => (Number.isFinite(value?.re) && Math.abs(value.im ?? 0) <= SAMPLE_TOLERANCE ? value.re : null);
  try {
    for (const point of SAMPLE_POINTS) {
      for (const sign of [1, -1]) {
        const assignment = { [x]: sign * point };
        const on = real(sampleValue(g, assignment));
        if (on === null) return false;
        const along = (offset) => real(sampleValue(relation, { ...assignment, [v]: on + offset }));
        const above = ODD_ROOT_OFFSETS.map((offset) => along(offset));
        const below = ODD_ROOT_OFFSETS.map((offset) => along(-offset));
        const here = along(0);
        if (here === null || [...above, ...below].some((value) => value === null)) return false;
        const scale = Math.max(1, Math.abs(above[4]), Math.abs(below[4]));
        if (Math.abs(here) > SAMPLE_TOLERANCE * scale) return false;
        const side = Math.sign(above[0]);
        if (side === 0 || above.some((value) => Math.sign(value) !== side)
          || below.some((value) => Math.sign(value) !== -side)) return false;
      }
    }
  } catch {
    return false;
  }
  return true;
}

/**
 * The distinct denominators holding an unknown that an expression divides
 * by — a `Divide`'s divisor, or the base of a negative power (raised to the
 * matching positive power) — read off the boxed expression.
 */
const RECIPROCAL_TRIG_DENOMINATOR = { Sec: 'Cos', Csc: 'Sin', Cot: 'Sin', Tan: 'Cos' };
function variableDenominators(expr) {
  const found = new Map();
  // A secant, cosecant, cotangent, or tangent is a division by the cosine or
  // sine of its argument: `r^2=16\sec(2\theta)` IS `r^2\cos(2\theta)=16`,
  // and `r\cos\theta=8` IS `r=8\sec\theta` (Calculus Volume 2, Section
  // 7.3's rectangular-to-polar keys, which graded each incorrect against the
  // other, December 22, 2026). The power is the most one product divides by:
  // `\cot\theta\csc\theta` and `\csc^2\theta` divide by `\sin^2\theta`.
  const trig = new Map();
  const reciprocal = (e) => {
    if (RECIPROCAL_TRIG_DENOMINATOR[e.operator] && e.unknowns.length) {
      return { denominator: ce.box([RECIPROCAL_TRIG_DENOMINATOR[e.operator], e.ops[0]]), power: 1 };
    }
    if (e.operator === 'Power' && RECIPROCAL_TRIG_DENOMINATOR[e.ops[0].operator] && e.ops[0].unknowns.length
      && e.ops[1].isNumberLiteral && Number.isInteger(e.ops[1].re) && e.ops[1].re > 0) {
      return { denominator: ce.box([RECIPROCAL_TRIG_DENOMINATOR[e.ops[0].operator], e.ops[0].ops[0]]), power: e.ops[1].re };
    }
    return null;
  };
  const note = (counts) => counts.forEach(({ denominator, power }, key) => {
    if (!trig.has(key) || trig.get(key).power < power) trig.set(key, { denominator, power });
  });
  const count = (factors) => {
    const counts = new Map();
    factors.forEach((factor) => {
      const r = reciprocal(factor);
      if (!r) return;
      const key = r.denominator.toString();
      counts.set(key, { denominator: r.denominator, power: (counts.get(key)?.power ?? 0) + r.power });
    });
    return counts;
  };
  const visit = (e) => {
    if (e.operator === 'Divide' && e.ops[1].unknowns.length) {
      found.set(e.ops[1].toString(), e.ops[1]);
    } else if (e.operator === 'Power' && e.ops[1].isNumberLiteral && e.ops[1].re < 0 && e.ops[0].unknowns.length) {
      const denominator = ce.box(['Power', e.ops[0], -e.ops[1].re]);
      found.set(denominator.toString(), denominator);
    }
    note(count(e.operator === 'Multiply' ? e.ops : [e]));
    (e.ops ?? []).forEach(visit);
  };
  visit(expr);
  trig.forEach(({ denominator, power }) => {
    const factor = power === 1 ? denominator : ce.box(['Power', denominator, power]);
    found.set(`trig:${factor.toString()}`, factor);
  });
  return [...found.values()];
}

/**
 * Are two moved-to-one-side equation forms nonzero CONSTANT multiples of
 * each other? Decided by sampling; see equationsEquivalent().
 */
function proportionalSides(sides, vars) {
  const samples = [];
  let bothVanished = 0;
  for (let i = 0; i < SAMPLE_POINTS.length && samples.length < SAMPLES_REQUIRED; i += 1) {
    const assignment = {};
    vars.forEach((name, j) => {
      assignment[name] = SAMPLE_POINTS[(i + 2 * j) % SAMPLE_POINTS.length];
    });
    const values = sides.map((side) => sampleValue(side, assignment));
    if (!values.every((v) => Number.isFinite(v.re) && Number.isFinite(v.im))) continue; // singularity — try another point
    const vanished = values.map(sampleIsZero);
    if (vanished[0] !== vanished[1]) return false;
    if (vanished[0]) { bothVanished += 1; continue; }
    samples.push(values);
  }
  // Too few decidable points — a singularity at every sample — fails safe.
  if (samples.length + bothVanished < SAMPLES_REQUIRED) return false;
  // The cross-multiplication below compares every sample against the first,
  // so it decides nothing with fewer than two informative samples — and
  // `rest.every` on an empty list would pass. Sides that vanish together at
  // nearly every sample point are exactly the case sampling cannot tell
  // apart, so it must fail safe, not open.
  if (samples.length < 2) return false;
  const mul = (a, b) => ({ re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re });
  const [first, ...rest] = samples;
  const sameMultiple = (sample) => {
    const left = mul(sample[0], first[1]);
    const right = mul(sample[1], first[0]);
    const scale = Math.max(1, Math.hypot(left.re, left.im), Math.hypot(right.re, right.im));
    return Math.hypot(left.re - right.re, left.im - right.im) <= SAMPLE_TOLERANCE * scale;
  };
  if (!rest.every(sameMultiple)) return false;
  // An absolute value written on ONE side only: the points above are all
  // positive, so `\frac{x^2}{16}+(|y|-1)^2=1`, `\frac{x|x|}{16}+(y-1)^2=1`,
  // and `…=1+|y|-y` each graded `correct` against the ellipse
  // `\frac{x^2}{16}+(y-1)^2=1` (Calculus Volume 2, Knowledge Check for
  // chapters 5–7, December 22, 2026). As agreesBeyondABar() does for an
  // expression, such a pair is read at every shift and — unless a radical
  // puts the square-root sections' nonnegative convention in force — at the
  // mirrored points too. These points can only refute.
  if (containsOperator(sides[0], 'Abs') === containsOperator(sides[1], 'Abs')) return true;
  const positiveOnly = !realVariables && sides.some(radicalOverSymbol) && !sides.some(transcendentalOverSymbol);
  const patterns = positiveOnly ? 1 : 2 ** Math.min(vars.length, 3);
  for (const shift of SAMPLE_SHIFTS) {
    for (let i = 0; i < SAMPLE_POINTS.length; i += 1) {
      for (let signs = 0; signs < patterns; signs += 1) {
        const assignment = {};
        vars.forEach((name, j) => {
          const negative = j < 3 && ((signs >> j) & 1) === 1;
          assignment[name] = (negative ? -1 : 1) * (SAMPLE_POINTS[(i + 2 * j) % SAMPLE_POINTS.length] + shift);
        });
        if (sides.some((side) => outsideRealDomain(side, assignment))) continue;
        const values = sides.map((side) => sampleValue(side, assignment));
        if (!values.every((v) => Number.isFinite(v.re) && Number.isFinite(v.im))) continue;
        const vanished = values.map(sampleIsZero);
        if (vanished[0] !== vanished[1]) return false;
        if (vanished[0]) continue;
        if (!sameMultiple(values)) return false;
      }
    }
  }
  return true;
}

/**
 * The ordered containers a response can be, as the engine boxes them:
 * `(0,4/3)` is a Tuple, `[-1,1]` a List, `(2,3]` an Interval whose endpoints
 * wear an `Open` wrapper. All three are order-sensitive, so they compare
 * position by position — and `Open` joins them so an interval's endpoints are
 * compared through the same recursion rather than by identity.
 *
 * A `Set` is deliberately absent: `\{1,2\}` is unordered, and grading it
 * positionally would be a new wrong answer, not a fixed one.
 */
const ORDERED_CONTAINERS = new Set(['Tuple', 'List', 'Interval', 'Open']);
const orderedContainer = (expr) => (ORDERED_CONTAINERS.has(expr.operator) ? expr.ops ?? [] : null);

/**
 * The terms a finite sigma sum lists, in order: `\sum_{n=1}^{5}(-1)^{n+1}n^2`
 * is 1, −4, 9, −16, 25. A constant coefficient outside (`3\sum…`, `-\sum…`)
 * multiplies every term. null when the expression is not one sigma with
 * integer bounds and at most SIGMA_TERM_LIMIT terms. An infinite series
 * (upper bound `\\infty`) lists its first INFINITE_SIGMA_TERMS terms: before
 * December 21, 2026 it was read by its value, which the engine cannot find,
 * so `\\sum_{k=1}^{\\infty}\\frac{1}{k}` was refused against the same series
 * in $n$ (Calculus Volume 2, Section 5.2).
 *
 * Two sigma sums are the same answer when they list the same terms, not when
 * their totals agree: "write $1-4+9-16+25$ in summation notation" accepted
 * `\sum_{n=1}^{5}n` (also 15), and `\sum_{n=1}^{3}(-2)` passed for
 * $-2+4-6+8-10$ (Intermediate Algebra chapters 11–12 re-review, October 4,
 * 2026). A renamed or shifted index lists the same terms and still passes; a
 * bare total or the written-out sum is not a sigma and keeps its value
 * reading, which the `summation` form then refuses.
 */
const SIGMA_TERM_LIMIT = 500;
const INFINITE_SIGMA_TERMS = 12;
const INFINITE_SIGMA_SCAN = 48;
function sigmaTerms(expr) {
  let coefficient = 1;
  let sum = expr;
  if (sum.operator === 'Negate') {
    coefficient = -1;
    sum = sum.ops[0];
  } else if (sum.operator === 'Multiply') {
    const sums = sum.ops.filter((op) => op.operator === 'Sum');
    // A series may carry a factor in another variable (`x\\sum_{n=0}^{\\infty}(-x)^n`),
    // never one holding its own index.
    const sumIndex = sums[0]?.ops?.[1]?.ops?.[0]?.symbol;
    const sumUpper = sums[0]?.ops?.[1]?.ops?.[2];
    const series = Boolean(sumIndex) && (sumUpper?.symbol === 'PositiveInfinity' || sumUpper?.re === Infinity);
    const factorOk = (op) => isConstantExpr(op) || (series && !op.has(sumIndex));
    if (sums.length !== 1 || !sum.ops.every((op) => op === sums[0] || factorOk(op))) return null;
    coefficient = ce.box(['Multiply', ...sum.ops.filter((op) => op !== sums[0])]);
    sum = sums[0];
  }
  if (sum.operator !== 'Sum' || sum.ops?.length !== 2) return null;
  const [body, limits] = sum.ops;
  if (limits.operator !== 'Limits' || limits.ops?.length !== 3) return null;
  const [index, lower, upper] = limits.ops;
  const bound = (e) => (e.isNumberLiteral && e.im === 0 && Number.isInteger(e.re) ? e.re : null);
  const from = bound(lower);
  const infinite = upper.symbol === 'PositiveInfinity' || upper.re === Infinity;
  // A series lists its first INFINITE_SIGMA_TERMS terms that are not zero,
  // looked for among its first INFINITE_SIGMA_SCAN: a term that vanishes adds
  // nothing, so `\\sum_{n=0}^{\\infty}n(n+1)x^n` is the same series from
  // $n=1$ — it was `incorrect` (Calculus Volume 2 §6.2, December 22, 2026).
  const to = infinite && from !== null ? from + INFINITE_SIGMA_SCAN - 1 : bound(upper);
  if (!index.symbol || from === null || to === null || to < from || to - from >= SIGMA_TERM_LIMIT) return null;
  const terms = [];
  const zero = ce.number(0);
  for (let k = from; k <= to; k += 1) {
    const term = ce.box(['Multiply', coefficient, body.subs({ [index.symbol]: ce.number(k) })]).evaluate();
    if (infinite && (term.isSame(zero) || term.simplify().isSame(zero))) continue;
    terms.push(term);
    if (infinite && terms.length === INFINITE_SIGMA_TERMS) break;
  }
  // A series is never a finite sum of as many terms: the caller compares the flag.
  terms.infinite = infinite;
  return terms;
}

/**
 * `expr` numericized without the engine's chop. N() flushes a value below
 * its tolerance (1e-10) to 0 for most constructions — `2^{-80}`, `e^{-50}`,
 * `\frac{1}{3}\times10^{-20}` all evaluate to 0, while the literal
 * `3.33\times10^{-21}` does not — so a tiny value can only be compared with
 * the tolerance lowered for the one evaluation, and restored whatever happens.
 */
function unchoppedValue(expr) {
  const saved = ce.tolerance;
  try {
    ce.tolerance = Number.MIN_VALUE;
    return expr.N();
  } finally {
    ce.tolerance = saved;
  }
}

/**
 * Does a constant real key smaller than 1 DISAGREE relatively with the
 * response? `isEqual` compares within the engine's absolute tolerance
 * (1e-10), and the constant branch of numericallyEquivalent() within the
 * absolute SAMPLE_TOLERANCE, so every value below them equalled every other:
 * against the radon-222 key `3.77\times10^{-26}`, `9.99\times10^{-12}`,
 * `1\times10^{-30}` and `5\times10^{-26}` graded `correct` and `0` reached
 * the form check (Precalculus 4.1, October 4, 2026). The tolerance is the
 * sampling one, 1e-9 of the larger magnitude — the same 1e-9·max(1,|v|) a key
 * of 1 or more already gets, without the floor. Only ever a refusal: a pair
 * that agrees relatively still has to pass the usual paths, so no key of
 * ordinary size grades anything new. A zero key, a complex value, and
 * anything holding a variable are not read.
 */
function tinyConstantsDisagree(studentExpr, answerExpr) {
  if (studentExpr.unknowns.length !== 0 || answerExpr.unknowns.length !== 0
    || holdsComplexValue(studentExpr.json) || holdsComplexValue(answerExpr.json)) return false;
  // An exact zero the engine numericizes as float noise (`\tan\pi`,
  // −3.8e-25) is a zero key. Read through simplify(): `is(0)` chops too, and
  // called `e^{-50}` zero.
  const real = (v) => Number.isFinite(v?.re) && Math.abs(v.im ?? 0) === 0;
  // …and against a zero key every constant response the engine's absolute
  // tolerance chops to 0 equalled it: `1.38\times10^{-23}` and
  // `2.47\times10^{-23}` graded "That value is right" against 16.2's keyed
  // 0 J/K, `10^{-10}` too, where `10^{-5}` was refused (Chemistry 16.2,
  // December 2, 2026). A response that is itself an exact zero (`0`, `0.0`,
  // `-0`, `\tan\pi`) still is one; any other real value is not.
  if (answerExpr.simplify().isSame(ce.number(0))) {
    if (studentExpr.simplify().isSame(ce.number(0))) return false;
    const typed = unchoppedValue(studentExpr);
    return real(typed) && typed.re !== 0;
  }
  const [student, answer] = [studentExpr, answerExpr].map(unchoppedValue);
  if (!real(answer) || !real(student) || answer.re === 0 || Math.abs(answer.re) >= 1) return false;
  return Math.abs(student.re - answer.re)
    > SAMPLE_TOLERANCE * Math.max(Math.abs(student.re), Math.abs(answer.re));
}

/* ---------------------------------------------------------------------------
 * Functions the question never names by a formula
 *
 * "Find the derivative of $k(x)=3f(x)-2g(x)$" is keyed `3f'(x)-2g'(x)`. The
 * engine has no value for `f` at a point: `isEqual` could not compile the
 * pair, and its fallback called differing expressions equal, so `f'(x)`,
 * `3x^2f'(x)` and `x^3+f'(x)` each graded `correct` against
 * `3x^2f(x)+x^3f'(x)`, and the quotient rule's key was passed with a sign
 * flipped or its denominator not squared (Calculus Volume 1 §3.3, the
 * December 24, 2026 review). Each application, `f(x)` or `f'(x)`, is one
 * unknown number: it is replaced by a letter of its own, the same for the same
 * function of an equal argument, and the pair is compared as any other.
 *
 * The engine reads `f(x)` as a product or as an application by what it has
 * seen before, and the two readings of one letter in one pair can never
 * agree, so the letters the KEY applies are declared functions before
 * anything is parsed (declareKeyFunctions).
 * ------------------------------------------------------------------------ */
const PRIMED_APPLICATION = /(?<![\\a-zA-Z])([a-zA-Z])_\{p+\}\s*(?:\\left\s*)?\(/g;
/** `f(x)`, `g(t)`: a letter that names functions, of one letter. `a(x+1)` and `g(\sin\theta-1)` are products. */
const PLAIN_APPLICATION = /(?<![\\a-zA-Z])([fghFGH])\s*(?:\\left\s*)?\(\s*(?:[a-zA-Z]|\\theta)\s*(?:\\right\s*)?\)/g;
function declareKeyFunctions(answerRaw, accept) {
  const text = [answerRaw, ...acceptedKeys(accept)].map((key) => foldPrimes(key)).join(' ; ');
  const letters = new Set([PRIMED_APPLICATION, PLAIN_APPLICATION].flatMap((pattern) => [...text.matchAll(pattern)].map((match) => match[1])));
  // A label (`P(t)=…`) is dropped before the value is parsed.
  if (letters.size === 0 || /=/.test(text)) return;
  for (const letter of letters) {
    for (const name of [letter, `${letter}_p`, `${letter}_pp`, `${letter}_ppp`]) {
      try { ce.declare(name, 'function'); } catch { /* already a function */ }
    }
  }
}
/** An application of a letter: `f(x)`, `f'(x)`, `f_x(x,y)`, `V(x)`. No engine function is one letter but the derivative, `D`. */
const appliesLetter = (expr) => (expr.ops?.length ?? 0) > 0 && /^[a-zA-Z](?:_[a-zA-Z0-9]+)?$/.test(expr.operator ?? '') && expr.operator !== 'D';
const holdsAppliedLetter = (expr) => appliesLetter(expr) || (expr.ops ?? []).some(holdsAppliedLetter);
function applicationsReplaced(sides) {
  const seen = [];
  const replaced = (expr) => {
    if (!holdsAppliedLetter(expr)) return expr;
    // The derivative of an application is one more unknown number.
    if (appliesLetter(expr) || expr.operator === 'D') {
      const ops = expr.ops.map(replaced);
      let known = seen.find((entry) => entry.operator === expr.operator && entry.ops.length === ops.length
        && entry.ops.every((op, i) => equivalent(ops[i], op)));
      if (!known) {
        known = { operator: expr.operator, ops, letter: ce.box(`applied_${seen.length + 1}`) };
        seen.push(known);
      }
      return known.letter;
    }
    return ce.box([expr.operator, ...expr.ops.map(replaced)]);
  };
  return sides.map(replaced);
}

function equivalent(studentExpr, answerExpr) {
  try {
    if (studentExpr.isSame(answerExpr)) return true;
    if (holdsAppliedLetter(studentExpr) || holdsAppliedLetter(answerExpr)) {
      return equivalent(...applicationsReplaced([studentExpr, answerExpr]));
    }
    // A container compares MEMBER BY MEMBER, through this same function.
    //
    // Nothing below can decide one. `isEqual` on two tuples only reports what
    // canonicalization already folded, and `Subtract` of two tuples is a type
    // error, so the final `simplify()` fallback is dead here — which left the
    // whole ordered-pair convention ("Enter your answer as an ordered pair")
    // grading on canonical identity alone. Members the engine happens to fold
    // passed; anything else did not. `\left(\tfrac12,-\tfrac{\sqrt3}{2}\right)`
    // — the answerDisplay of §5.2's own coordinate item, and what MathLive
    // emits — boxes its second member as Negate(Divide(√3,2)) where the key's
    // `-\sqrt3/2` boxes as Divide(Negate(√3),2), and a correct answer was
    // marked wrong. `(2,x+x)` against `(2,2x)` failed the same way.
    //
    // A container against a non-container is never equivalent: a pair is not
    // a scalar, and the bare-list reading of `a,b` belongs to the list graders
    // above, which split before anything is parsed.
    // A `\cup` of intervals compares interval by interval, in any order — the
    // same recursion, so an endpoint the engine did not fold
    // (`(-\infty,-\frac{2}{2}]\cup[2,\infty)` against `(-\infty,-1]\cup…`)
    // is compared by value and then reaches the per-endpoint value forms,
    // exactly as it does in a lone interval. `isSame` alone decided a union,
    // so a right set with an unreduced endpoint graded `incorrect` where the
    // same endpoint in one interval graded `form` (Intermediate Algebra 2.6,
    // September 27, 2026).
    //
    // The engine nests a union of three or more to the right —
    // `a\cup b\cup c` boxes as Union(a, Union(b, c)) — so the members are
    // read flattened: matched as a nested pair, a correct union typed in
    // another order (`(1,5)\cup(-\infty,1)\cup(5,\infty)`) graded
    // `incorrect` (Precalculus 3.7, October 4, 2026).
    if (studentExpr.operator === 'Union' || answerExpr.operator === 'Union') {
      if (studentExpr.operator !== answerExpr.operator) return false;
      const unionMembers = (e) => (e.operator === 'Union' ? (e.ops ?? []).flatMap(unionMembers) : [e]);
      const unused = unionMembers(answerExpr);
      const members = unionMembers(studentExpr);
      if (members.length !== unused.length) return false;
      return members.every((member) => {
        const match = unused.findIndex((candidate) => equivalent(member, candidate));
        if (match === -1) return false;
        unused.splice(match, 1);
        return true;
      });
    }
    // Two finite sigma sums compare term by term (sigmaTerms).
    const studentTerms = sigmaTerms(studentExpr);
    const answerTerms = studentTerms && sigmaTerms(answerExpr);
    if (studentTerms && answerTerms) {
      return studentTerms.length === answerTerms.length
        && studentTerms.infinite === answerTerms.infinite
        && studentTerms.every((term, i) => equivalent(term, answerTerms[i]));
    }
    const studentMembers = orderedContainer(studentExpr);
    const answerMembers = orderedContainer(answerExpr);
    if (studentMembers || answerMembers) {
      return studentMembers !== null && answerMembers !== null
        && studentExpr.operator === answerExpr.operator
        && studentMembers.length === answerMembers.length
        && studentMembers.every((member, i) => equivalent(member, answerMembers[i]));
    }
    // Two inequalities written with the same relations and as many sides are
    // the same when their sides are, each compared as an expression is: the
    // engine boxes `2x\ge y\ge x^2` and `x^2\le y\le2x` alike, and compares
    // two of them only as written, so an equal bound it does not fold —
    // `\frac{\sin\theta}{\cos^2\theta}` for `\tan\theta\sec\theta`,
    // `\frac{4}{\csc\theta}` for `4\sin\theta` — graded `incorrect`
    // (Calculus Volume 3 §5.3, December 23, 2026). A chain is decided here;
    // a single relation may still be the other rearranged, and goes on. A
    // chain of mixed strictness, `0\le r<4x`, boxes as an `And` of two.
    if (studentExpr.operator === answerExpr.operator && ['Less', 'LessEqual', 'And'].includes(answerExpr.operator)
      && studentExpr.ops.length === answerExpr.ops.length) {
      if (studentExpr.ops.every((side, i) => equivalent(side, answerExpr.ops[i]))) return true;
      if (answerExpr.operator !== 'And' && answerExpr.ops.length > 2) return false;
    }
    // Equation-vs-equation takes the sound proportionality check; an
    // equation against anything else is never equivalent (the variable
    // equations worth unwrapping were unwrapped by the caller).
    if (studentExpr.operator === 'Equal' || answerExpr.operator === 'Equal') {
      return studentExpr.operator === 'Equal' && answerExpr.operator === 'Equal'
        && equationsEquivalent(studentExpr, answerExpr);
    }
    // A tiny constant key is compared relatively before any engine or sampling
    // path can call it equal to every other tiny value.
    if (tinyConstantsDisagree(studentExpr, answerExpr)) return false;
    // `isEqual` must never see a radical-denominator quotient, or a logarithm
    // sharing an operand with a symbolic denominator — its two hang classes
    // (see the guards' banner). Only sampling provably returns there. The
    // logarithm class takes `simplify` down too, so routing it here covers
    // both entry points at once.
    if (radicalDenominator(studentExpr) || radicalDenominator(answerExpr)
      || logarithmOverSymbolDenominator(studentExpr)
      || logarithmOverSymbolDenominator(answerExpr)
      || fractionTimesSymbolQuotient(studentExpr)
      || fractionTimesSymbolQuotient(answerExpr)
      || constantOverSymbolDenominator(studentExpr)
      || constantOverSymbolDenominator(answerExpr)) {
      return numericallyEquivalent(studentExpr, answerExpr) && agreesWhereHyperbolic(studentExpr, answerExpr);
    }
    // A radical (or fractional power) over a symbol is decided by sampling
    // ALONE, and before `isEqual` is ever asked. The pinned engine's `N()`
    // drops a square root over a symbol — `\sqrt{x}` numericizes to `x`,
    // `\sqrt{3p}` to `1.732p` — and `isEqual` numericizes both sides first,
    // so it returned TRUE for `9x` against `9\sqrt{x}`, `x` against
    // `\sqrt{x}`, `\sqrt{x}+1` against `x+1`, and `-p^2\sqrt3` against
    // `-p\sqrt{3p}` (Elementary Algebra 9 re-review, September 27, 2026): a
    // learner who dropped the radical was marked right. Sampling substitutes
    // BEFORE numericizing (`subs().N()`), which that bug cannot reach, at
    // positive points away from 0 and 1 — the radicals chapters assume
    // variables are nonnegative, so `\sqrt{x^2}` and `x` agree there.
    //
    // `simplify` has its own hang class too — differences of
    // variable-radical expressions — and the step is load-bearing: `isEqual`
    // misses identities `simplify` catches (`\sqrt{64x^2}` vs `8x`), so the
    // replacement must decide, not just fail closed. Sampling is also more
    // complete than the engine was — it proves equalities `isEqual`
    // false-negatives on (a retyped `\sqrt[3]{32y^5}-\sqrt[3]{-108y^8}`
    // prompt) — which is why every radical re-expression exercise MUST carry
    // an answerForm: the lint's passable-by-retyping rule now sees those
    // pastes grade as value-equal.
    // Where the pair writes a hyperbolic function the convention does not
    // hold, and both sides of zero are read (agreesWhereHyperbolic).
    if (radicalOverSymbol(studentExpr) || radicalOverSymbol(answerExpr)) {
      return numericallyEquivalent(studentExpr, answerExpr) && agreesWhereHyperbolic(studentExpr, answerExpr);
    }
    // A third `isEqual` hang class (Elementary Algebra knowledge check 6–10,
    // September 27, 2026): a negative power over a symbol times a rational
    // with no terminating decimal — `(6u)^{-3}` (canonically
    // `\frac{1}{216}u^{-3}`), `(3u)^{-2}`, `\frac13u^{-1}` — never returns,
    // against ANY comparand, so a learner typing the unworked negative
    // exponent froze the page. `(2u)^{-3}` and `0.5u^{-3}` return, but the
    // class is decided by sampling whole: termination is the point, and
    // sampling (`subs().N()`, measured terminating on every shape) decides
    // these value-equalities as well as the engine did.
    if (negativePowerOverSymbol(studentExpr) || negativePowerOverSymbol(answerExpr)) {
      return numericallyEquivalent(studentExpr, answerExpr) && agreesWhereHyperbolic(studentExpr, answerExpr);
    }
    // Two CONSTANT complex values compare by their numeric parts, within the
    // sampling tolerance. `isEqual` compared the engine's floats exactly, and
    // the same complex value reached by two orders of operation can differ
    // in the last bit: `\frac{3\sqrt3 i}{5}` (1.0392304845413265i) graded
    // `incorrect` against the keyed `\frac{3\sqrt3}{5}i` (…263i), and
    // `2\sqrt2i+4\sqrt2i` against `6\sqrt2 i` (Intermediate Algebra 8.8 and
    // 9.1, October 3, 2026). Each side is evaluated on its own, never as a
    // difference, so no complex division is added to what the sides wrote.
    if (studentExpr.unknowns.length === 0 && answerExpr.unknowns.length === 0
      && (holdsComplexValue(studentExpr.json) || holdsComplexValue(answerExpr.json))) {
      const [student, answer] = [studentExpr.N(), answerExpr.N()];
      if ([student, answer].every((v) => Number.isFinite(v.re) && Number.isFinite(v.im))) {
        const scale = Math.max(1, Math.abs(student.re), Math.abs(student.im), Math.abs(answer.re), Math.abs(answer.im));
        if (Math.abs(student.re - answer.re) <= SAMPLE_TOLERANCE * scale
          && Math.abs(student.im - answer.im) <= SAMPLE_TOLERANCE * scale) return true;
      }
    }
    // An indexed term, `a_{n-1}` (a `Subscript`), never reaches `isEqual`:
    // the pinned engine cannot compile it, and the compile fallback assigns
    // its sample points to the engine's own symbols inside a scope that does
    // not own them, so popScope() leaves `a` or `n` holding a number. Every
    // later grading on the page then read `n` as a constant — `n=2n+1`
    // stopped writing its label's variable (Intermediate Algebra chapters
    // 11–12 re-review, October 4, 2026). Such a pair is decided by the
    // simplified difference alone.
    // A logarithm over a variable is decided by sampling on the key's real
    // domain: `isEqual` reads a logarithm of a negative as real and called
    // `\ln(x)` equal to `\ln(-x)` (outsideRealDomain, Precalculus 4.4,
    // October 4, 2026).
    if ((containsLogarithm(studentExpr) || containsLogarithm(answerExpr))
      && (studentExpr.unknowns.length > 0 || answerExpr.unknowns.length > 0)) {
      return numericallyEquivalent(studentExpr, answerExpr);
    }
    // A reciprocal trigonometric function over a variable is decided by
    // sampling too: `isEqual` and `simplify` miss `\frac{1}{\csc t}` against
    // `\sin t` (containsReciprocalTrig, Precalculus chapters 5–6 re-review,
    // October 4, 2026). Only ever reached after the canonical forms differ.
    if ((containsReciprocalTrig(studentExpr) || containsReciprocalTrig(answerExpr))
      && (studentExpr.unknowns.length > 0 || answerExpr.unknowns.length > 0)) {
      return numericallyEquivalent(studentExpr, answerExpr);
    }
    // A hyperbolic function over a variable: `isEqual` is not repeatable
    // there (containsHyperbolic).
    if ((containsHyperbolic(studentExpr) || containsHyperbolic(answerExpr))
      && (studentExpr.unknowns.length > 0 || answerExpr.unknowns.length > 0)) {
      return hyperbolicEquivalent(studentExpr, answerExpr);
    }
    // Only against a key over a variable: a constant key (`\frac{\pi}{2}` for
    // `\arccos x+\arcsin x`) is real where the response is not, and keeps
    // the engine's reading.
    if ((containsRestrictedInverse(studentExpr) || containsRestrictedInverse(answerExpr))
      && answerExpr.unknowns.length > 0) {
      return numericallyEquivalent(studentExpr, answerExpr);
    }
    // A sine, cosine, or tangent over a variable: `isEqual` compares at 41
    // random points in ±1000 to 1e-10, so a phase `kx` reaches 10^6, where
    // roundoff alone is that large, and a true identity came back equal on
    // some calls and unequal on others: `\cos(kx-t)+\cos(kx-t+y)` against
    // `2\cos(\frac{y}{2})\cos(kx-t+\frac{y}{2})` (Physics 1 chapter 16
    // survey, December 24, 2026). The fixed points decide the pair.
    if ((containsCircularTrig(studentExpr) || containsCircularTrig(answerExpr))
      && (studentExpr.unknowns.length > 0 || answerExpr.unknowns.length > 0)) {
      return numericallyEquivalent(studentExpr, answerExpr);
    }
    // A factorial over a variable never reaches `isEqual`: the pinned engine
    // called `\\frac{n}{n!}` equal to `n`, and `\\frac{(-1)^kx^k}{k!}` equal to
    // `(-1)^kx^k` — a general term with its factorial dropped, or added, was
    // marked right (Calculus Volume 2 §6.3, December 22, 2026). The pair is
    // decided at whole-number values of the letters under a factorial.
    if (factorialOverSymbol(studentExpr) || factorialOverSymbol(answerExpr)) {
      return agreesAtWholeNumbers(studentExpr, answerExpr);
    }
    // A variable in an exponent on BOTH sides, with different canonical
    // forms: `isEqual` is not repeatable there either. `\frac{9^n-8^n}{9^n}`
    // against `1-(\frac{8}{9})^n` gave `correct` and `incorrect` from call to
    // call, and `4+\frac{4(8^n-3^n)}{5\cdot3^n}` was refused against
    // `4+\frac{4}{5}((\frac{8}{3})^n-1)` every time (Calculus Volume 2 §5.2,
    // December 21, 2026). Sampling decides the pair. So it does where the
    // exponential is on ONE side: `e^{-5x}(e^{5x}(x_n-1))` was `correct` on one
    // call and `incorrect` on the next against `x_n-1` (December 24, 2026).
    if ((variableExponent(studentExpr) || variableExponent(answerExpr))
      && !negativeBasePower(studentExpr) && !negativeBasePower(answerExpr)) {
      return numericallyEquivalent(studentExpr, answerExpr);
    }
    // The engine's "equal" over letters is a comparison at random points in
    // ±1000 to an ABSOLUTE 1e-10, and a quotient over a high power is under
    // that at every one of them: `-\frac{9}{a^4b^2}` — the exponents wrong —
    // and the key with `\text{m/s}` typed after it were `correct` against
    // `-\frac{9}{a^5b}` on some calls and `incorrect` on others (three
    // Elementary Algebra items and one of Intermediate Algebra, found by the
    // Physics 1 unit survey; December 24, 2026). So an "equal" is not taken
    // where the two sides are plainly apart at two of the fixed points.
    if (!holdsSubscript(studentExpr.json) && !holdsSubscript(answerExpr.json)
      && studentExpr.isEqual(answerExpr) === true) return !apartAtFixedPoint(studentExpr, answerExpr);
    const diff = ce.box(['Subtract', studentExpr, answerExpr]).simplify();
    return diff.isSame(ce.number(0));
  } catch {
    return false;
  }
}

/**
 * equivalent(), but accepting "x = value" for a bare-value answer (and vice
 * versa): if exactly one side is an equation whose one side is a plain
 * variable, grade its value against the other side. Students solving "solve
 * for x" exercises naturally type "x=-3/2" even when the authored answer is
 * just "-3/2". When BOTH are variable equations, the variables must match (an
 * authored "x=5" rejects a student's "y=5" — the Compute Engine's isEqual
 * would otherwise treat the two equations as equivalent) and the values are
 * compared. Inequalities are not equations and are never unwrapped.
 *
 * A variable equation against a NON-variable equation is compared as two
 * equations, not unwrapped: "Find an equation of a line…" authored
 * `y=3x-10` must accept the point-slope `y-2=3(x-4)` and the rearranged
 * `3x-y=10` — the same condition, stated the way the ask permits. Unwrapping
 * here would grade a condition against a value, which is never equivalent,
 * and marked those correct answers wrong. The flip side — a prompt equation
 * proportional to the key now grades `correct` — is the passable-by-retyping
 * hazard, guarded by `answerForm` ("solved", the named line forms) and the
 * content lint that demands one wherever a printed equation grades equal.
 *
 * Every grading path — scalar, ordered list member, unordered list member —
 * compares through this one function so the unwrap and the variable-name
 * guard can never diverge between them.
 */
function equivalentAllowingVariableEquation(studentExpr, answerExpr) {
  const studentEq = asVariableEquation(studentExpr);
  const answerEq = asVariableEquation(answerExpr);
  if (studentEq && answerEq) {
    if (studentEq.variable === answerEq.variable) {
      return equivalent(studentEq.value, answerEq.value);
    }
    // Two different isolated variables can still state one condition —
    // `x=5y-10` against `y=(x+10)/5` — so they compare as equations.
    // Proportionality sampling is what rejects `y=5` against `x=5`; the
    // engine's isEqual, which accepted them, is never consulted here.
    return equivalent(studentExpr, answerExpr);
  }
  // A one-sided unwrap reads the variable as a LABEL, and a label is never
  // written on its own other side: `y=3(y+1)^2+4` is an equation in y, not
  // the bare key `3(y+1)^2+4` (the sideways parabola x=3(y+1)^2+4) labelled
  // `y`, and it graded `correct` (Intermediate Algebra chapters 11–12
  // re-review, October 4, 2026). The variable must not occur free in the
  // value; a recursive formula's `a_{n-1}` is a different symbol from its
  // `a_n` and is unaffected. Two variable equations still compare value to
  // value above, so `x=2x-5` against `x=5` stays `incorrect`.
  const labels = (equation) => !equation.value.unknowns.includes(equation.variable);
  if (studentEq) {
    if (answerExpr.operator === 'Equal') return equivalent(studentExpr, answerExpr);
    return labels(studentEq) && equivalent(studentEq.value, answerExpr);
  }
  if (answerEq) {
    if (studentExpr.operator === 'Equal') return equivalent(studentExpr, answerExpr);
    return labels(answerEq) && equivalent(studentExpr, answerEq.value);
  }
  return equivalent(studentExpr, answerExpr);
}

function parseValid(raw) {
  try {
    // Through parseLatex, so a list member's degree mark is spelled out the
    // same way a scalar's is — otherwise "1400^\circ,760^\circ" would keep
    // the reduction the scalar path no longer has. And through
    // readFunctionNotation, so a member's written function label is read
    // the way the scalar path reads one: "x(t)=-2+6t, y(t)=3+4t" answers a
    // parameterize-the-line ask in the notation the question itself uses,
    // and used to grade incorrect against the keyed "-2+6t,3+4t" while the
    // `x=…, y=…` spelling (an equation the member comparison unwraps) and a
    // lone "x(t)=-2+6t" scalar both graded correct.
    const expression = parseLatex(readFunctionNotation(preprocess(raw)));
    return expression.isValid ? expression : null;
  } catch {
    return null;
  }
}

/**
 * True when every top-level comma in the string is digit grouping, so the
 * whole thing is one scalar rather than a list ("400,000", "-1,000",
 * "1,234.5", "\$400,000"). Asking stripGroupingCommas() itself, rather than
 * pattern-matching a bare integer, keeps this in step with the grouping rule
 * and covers signs, decimal tails, and currency prefixes for free.
 */
function commasAreAllGrouping(value) {
  return splitTopLevelCommas(stripGroupingCommas(value ?? '')).length === 1;
}

/**
 * Every way to rejoin student parts that digit-grouping commas split apart,
 * such that exactly `targetCount` members remain — so a learner who writes
 * "750,000, 350,000" for a two-member answer is read as the two grouped
 * amounts, not as one four-comma scalar. Only ever used to reconcile a count
 * mismatch — never to override a split that already matches, because
 * "…,-64,125" must stay two members when the answer has five.
 *
 * The predecessor (`mergeGroupedNumbers`) merged greedily left to right,
 * which collapsed "750,000,350,000" — whitespace is gone by this point —
 * into ONE fully-grouped scalar and graded the correct answer `incorrect`.
 * Targeting the answer's member count instead enumerates the (bounded)
 * coalescings that could mean what the learner typed; the caller then grades
 * each reading and a correct answer under ANY reading is correct. A wrong
 * answer cannot become right this way: every reading still has to match the
 * key member for member.
 *
 * Whether a comma is grouping is still decided by stripGroupingCommas()
 * itself — a run of parts may join exactly when its rejoined commas all
 * collapse — so this stays in step with the one grouping rule and a number
 * with several grouping commas ("1,048,576") joins across them.
 */
function groupedReadings(parts, targetCount) {
  const readings = [];
  const seen = new Set();
  const joinable = (a, b) => splitTopLevelCommas(stripGroupingCommas(`${a},${b}`)).length === 1;
  const walk = (index, current) => {
    if (readings.length >= 64) return;
    const remaining = parts.length - index;
    // prune: even one-part-per-member cannot reach the target any more
    if (current.length + remaining < targetCount) return;
    if (index === parts.length) {
      if (current.length === targetCount) {
        const key = current.join('\x00');
        if (!seen.has(key)) {
          seen.add(key);
          readings.push([...current]);
        }
      }
      return;
    }
    const previous = current.at(-1);
    if (previous !== undefined && joinable(previous, parts[index])) {
      current[current.length - 1] = `${previous},${parts[index]}`;
      walk(index + 1, current);
      current[current.length - 1] = previous;
    }
    if (current.length < targetCount) {
      current.push(parts[index]);
      walk(index + 1, current);
      current.pop();
    }
  };
  walk(0, []);
  return readings;
}

/**
 * Candidate rewrites of a parenthesized tuple whose member count exceeds the
 * answer's because digit-grouping commas were read as separators —
 * "(x,x+4000,78,000-x)" typed against a keyed 3-tuple means the 78,000 was
 * one number. stripGroupingCommas() itself deliberately never strips inside
 * a delimiter pair (a tuple comma is a separator by default), so the
 * reconciliation lives here instead, and — like the list readers — it only
 * runs on a count mismatch and only proposes readings the answer's own arity
 * asks for; the caller still has to grade each candidate against the key, so
 * a wrong value cannot become right. Each merged member has its grouping
 * commas removed so the candidate parses at the target arity.
 */
function groupedTupleRewrites(studentRaw, answerRaw) {
  const normalize = (value) => String(value ?? '').trim().replace(/\\left\s*|\\right\s*/g, '');
  const tupleParts = (text) => {
    if (!text.startsWith('(') || !text.endsWith(')')) return null;
    const inner = text.slice(1, -1);
    const parts = [];
    let depth = 0;
    let start = 0;
    for (let k = 0; k < inner.length; k += 1) {
      const ch = inner[k];
      if (ch === '\\') { k += 1; continue; }
      if (ch === '(' || ch === '[' || ch === '{') depth += 1;
      else if (ch === ')' || ch === ']' || ch === '}') {
        depth -= 1;
        if (depth < 0) return null;
      } else if (ch === ',' && depth === 0) {
        parts.push(inner.slice(start, k));
        start = k + 1;
      }
    }
    if (depth !== 0) return null;
    parts.push(inner.slice(start));
    return parts.map((part) => part.trim());
  };
  const studentParts = tupleParts(normalize(studentRaw));
  const answerParts = tupleParts(normalize(answerRaw));
  if (!studentParts || !answerParts) return [];
  if (studentParts.length <= answerParts.length) return [];
  if (studentParts.length - answerParts.length > 6) return [];
  const original = normalize(studentRaw);
  return groupedReadings(studentParts, answerParts.length)
    .map((reading) => `(${reading.map((member) => stripGroupingCommas(member)).join(',')})`)
    .filter((candidate) => candidate !== original);
}

/**
 * Grade a bare comma-separated list positionally.
 *
 * Splitting happens on the RAW strings, before preprocess(), for the same
 * reason checkUnordered() does it. Otherwise stripGroupingCommas() reads the
 * grouping-shaped tail of a list such as "1,-8,27,-64,125" as one number
 * ("-64,125" → -64125), silently turning five terms into four — and because
 * the authored answer is mangled the same way, a student who types only four
 * terms ("1,-8,27,-64125") was graded **correct**. That false accept is the
 * defect this closes; it is reachable by ordinary typing.
 *
 * An authored answer that is entirely one grouped integer ("400,000") keeps
 * the scalar reading, because there the comma really is digit grouping. That
 * ambiguity is unresolvable in a bare list, which is why authors should write
 * a scalar without commas, parenthesise an ordered pair, or split the parts
 * into separate exercises.
 *
 * Returns null when the shape does not apply, so the caller continues.
 */
function checkOrderedList(studentRaw, answerRaw) {
  const answerParts = splitTopLevelCommas(answerRaw ?? '');
  if (answerParts.length < 2 || commasAreAllGrouping(answerRaw)) return null;

  const answers = answerParts.map(parseValid);
  if (answers.some((part) => !part)) return null; // not a list of expressions — let the scalar path decide

  // The answer IS a list, so a student who supplies a different number of
  // members is wrong — never fall through to a comparison of two strings that
  // digit-grouping has mangled into the same shape. Reconcile a mismatch
  // first, though: a student may legitimately group members ("1,536", or a
  // whole list of grouped amounts, "750,000, 350,000"), and the
  // answerDisplay often shows exactly that form. A split that already
  // matches the count is never re-read.
  const rawParts = splitTopLevelCommas(studentRaw ?? '');
  const plain = plainNumberMembers(answerParts);
  const readings = (rawParts.length === answerParts.length
    ? [rawParts]
    : groupedReadings(rawParts, answerParts.length)).map((reading) => unpricedMembers(reading, plain));
  if (readings.length === 0) return { verdict: 'incorrect', members: null };

  const matches = (students) => students.every((student, i) => equivalentAllowingVariableEquation(student, answers[i]));
  let sawParseable = false;
  for (const reading of readings) {
    const students = reading.map(parseValid);
    if (students.some((part) => !part)) continue;
    sawParseable = true;
    if (matches(students)) return { verdict: 'correct', members: reading };
  }
  if (quantityMembers(answerParts) && unitlessReadings(readings).some((reading) => matchesParsed(reading, matches))) {
    return { verdict: 'unit', members: null };
  }
  return { verdict: sawParseable ? 'incorrect' : 'invalid', members: null };
}

/**
 * Money and unit words on a LIST of bare numbers, read the way checkAnswer()
 * reads them on one bare number.
 *
 * Both list paths graded each member as written, so a leading `\$` — the
 * money sign the page itself prints — made `\$8000, \$17000` against the key
 * `8000,17000` `invalid` where `\$237,186` against `237186` grades `correct`,
 * and `75 mph, 60 mph` against `75,60` graded `incorrect` where `140 miles`
 * against `140` reports `unit` (Elementary Algebra 3, September 27, 2026).
 * The same rules now hold per member, and only when EVERY key member is one
 * bare number — anywhere else a letter is a variable:
 *
 * - a leading `\$` (before or after a minus) is dropped from each member,
 *   after the digit-group reconciliation, so `\$8,000, \$17,000` is still
 *   read as the two grouped amounts it is;
 * - when no reading is correct as typed, a reading with the unit words
 *   removed from the members that carry them is tried, and a match reports
 *   `unit` ("enter it without the unit"). Every member's NUMBER must be
 *   right: a wrong member keeps the verdict `incorrect`.
 */
function plainNumberMembers(answerParts) {
  return answerParts.every((part) => PLAIN_NUMBER_KEY.test(preprocess(part)));
}

/**
 * The unit rule's wider key: every member a bare number OR one numeral
 * fraction or mixed number, the quantity the scalar rule already reads
 * (`\frac16\text{ hours}` reports `unit`). `3,2,\frac{1}{2} Hz` against
 * `3,2,\frac{1}{2}` graded `incorrect` where the same entry against
 * `3,2,0.5` reported `unit` (Precalculus knowledge checks re-review,
 * October 12, 2026). The money sign stays a bare-number rule.
 */
function quantityMembers(answerParts) {
  return answerParts.every((part) => {
    const text = preprocess(part);
    return PLAIN_NUMBER_KEY.test(text) || asFraction(text) !== null || asMixedNumber(text) !== null;
  });
}

function unpricedMembers(reading, plain) {
  return plain ? reading.map((member) => member.replace(CURRENCY_PREFIX, '$1')) : reading;
}

/** Each reading with its unit-carrying members cut to the number, if any carried one. */
function unitlessReadings(readings) {
  return readings.flatMap((reading) => {
    let stripped = false;
    const members = reading.map((member) => {
      // A numeral fraction or mixed number carries a unit the same way,
      // read off the writing as the scalar rule reads it.
      const tail = preprocess(member).match(UNIT_TAIL) ?? String(member).trim().match(FRACTION_UNIT_TAIL);
      if (!tail) return member;
      stripped = true;
      return tail[1];
    });
    return stripped ? [members] : [];
  });
}

function matchesParsed(reading, matches) {
  const students = reading.map(parseValid);
  return !students.some((part) => !part) && matches(students);
}

function checkUnordered(studentRaw, answerRaw) {
  const answerParts = splitTopLevelCommas(answerRaw);
  const answers = answerParts.map(parseValid);
  if (answers.some((part) => !part)) {
    console.warn(`FillIn: unordered answer prop is not valid LaTeX math: ${answerRaw}`);
    return { verdict: 'incorrect', members: null };
  }

  // Same reconciliation the ordered path applies: digit-grouping commas
  // inside members must not count as extra members, and every reading that
  // could mean what the learner typed is graded.
  const rawParts = splitTopLevelCommas(studentRaw);
  const plain = plainNumberMembers(answerParts);
  const readings = (rawParts.length === answerParts.length
    ? [rawParts]
    : groupedReadings(rawParts, answerParts.length)).map((reading) => unpricedMembers(reading, plain));

  // A key whose members are equations for DIFFERENT letters — a line's
  // parametric equations `x=1+4t,y=-3+t,z=2+6t`, a system's solution
  // `x=2,y=3` — is a set only through its labels. A member typed without
  // its `=` matched any key member through the one-sided label unwrap, so
  // `1+4t,2+6t,-3+t` — y and z exchanged, another line — graded `correct`
  // (Calculus Volume 3 Sections 2.5 and 3.2, December 22, 2026). Against
  // such a key a bare member is read at its own place, in the key's order;
  // only the members written as equations are matched in any order, among
  // the key members no bare one has taken.
  const keyEquations = answers.map(asVariableEquation);
  const labelled = keyEquations.every((equation) => equation !== null && !equation.value.unknowns.includes(equation.variable))
    && new Set(keyEquations.map((equation) => equation.variable)).size === answers.length;
  const matches = (students) => {
    let expecteds = answers;
    let unused = [...students];
    if (labelled && students.some((student) => student.operator !== 'Equal')) {
      if (students.length !== answers.length) return false;
      const bare = students.map((student) => student.operator !== 'Equal');
      if (!students.every((student, i) => !bare[i] || equivalentAllowingVariableEquation(student, answers[i]))) return false;
      expecteds = answers.filter((answer, i) => !bare[i]);
      unused = students.filter((student, i) => !bare[i]);
    }
    for (const expected of expecteds) {
      const match = unused.findIndex((candidate) => equivalentAllowingVariableEquation(candidate, expected));
      if (match === -1) return false;
      unused.splice(match, 1);
    }
    return true;
  };
  let sawParseable = false;
  let sawCountable = false;
  for (const reading of readings) {
    if (reading.length < 2) continue;
    sawCountable = true;
    const students = reading.map(parseValid);
    if (students.some((part) => !part)) continue;
    sawParseable = true;
    if (matches(students)) return { verdict: 'correct', members: reading };
  }
  if (quantityMembers(answerParts) && unitlessReadings(readings.filter((reading) => reading.length >= 2))
    .some((reading) => matchesParsed(reading, matches))) {
    return { verdict: 'unit', members: null };
  }
  if (!sawCountable) return { verdict: 'incorrect', members: null };
  return { verdict: sawParseable ? 'incorrect' : 'invalid', members: null };
}

/* ---------------------------------------------------------------------------
 * Answer FORM
 *
 * Grading is value-based, which makes a re-expression prompt ungradeable on
 * its own: "Simplify $-\tfrac{40}{88}$" has the printed fraction as a correct
 * *value*, so a learner passes by retyping the prompt. The missing constraint
 * is the shape of the response, and these predicates supply it.
 *
 * Which evidence a predicate reads depends on what it is distinguishing, and
 * the split is not a style choice:
 *
 * - NUMERAL forms read the LaTeX, because the Compute Engine erases exactly
 *   the distinction being checked — it can *evaluate* the difference away.
 *   `\frac{40}{88}` parses to ["Rational",5,11], `2^4\cdot5` to 80 and
 *   `4.2\times10^4` to 42000, even with canonical:false.
 * - SYMBOLIC forms read the parse, because there the opposite holds: there is
 *   nothing to evaluate in `(x+2)(x+4)`, so the Multiply survives verbatim
 *   while the expanded `x^2+6x+8` stays an Add. Reading the LaTeX instead
 *   would mean re-deriving \left, \cdot vs juxtaposition, unary signs, brace
 *   grouping and exponent folding — all of which the engine already knows.
 *
 * Either way the value comparison stays with the CAS; only the written form is
 * read off the response.
 *
 * A spec is a space-separated set of tokens, all of which must hold, so an ask
 * like "convert to an improper fraction in lowest terms" composes from the two
 * independent requirements it names rather than needing its own predicate.
 * ------------------------------------------------------------------------ */

const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));

/**
 * Trial division, deliberately bounded. This runs synchronously on the main
 * thread from the Check button, so an unbounded √n loop is a freeze a learner
 * can trigger: a factor just under 2^53 costs ~9.5e7 iterations, measured at
 * ~2.5s. Prime factorization is taught on two- and three-digit composites, so
 * nothing legitimate is anywhere near the ceiling; a factor above it is
 * reported "not prime", which fails the form and asks for a product of primes
 * rather than hanging the tab.
 */
const PRIME_CHECK_CEILING = 1e12;

function isPrime(n) {
  if (!Number.isInteger(n) || n < 2 || n > PRIME_CHECK_CEILING) return false;
  for (let d = 2; d * d <= n; d += 1) if (n % d === 0) return false;
  return true;
}

/** Strip sizing/spacing wrappers a MathLive field may emit around a response. */
function bareLatex(latex) {
  let bare = preprocess(latex)
    .replace(/\\(?:left|right|!|;|:)/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  // A learner may wrap the whole response in parentheses ("(-5/11)"); the
  // shape inside is what the form describes. Only strip a pair that encloses
  // everything — "(1)(2)" keeps its parens.
  while (bare.startsWith('(') && bare.endsWith(')')) {
    let depth = 0;
    let wrapsAll = true;
    for (let i = 0; i < bare.length; i += 1) {
      if (bare[i] === '(') depth += 1;
      else if (bare[i] === ')') {
        depth -= 1;
        if (depth === 0 && i < bare.length - 1) { wrapsAll = false; break; }
      }
    }
    if (!wrapsAll) break;
    bare = bare.slice(1, -1).trim();
  }
  return bare;
}

/**
 * Strip a written `y=`/`x=`/`f(x)=`/`f^{-1}(x)=` label off bareLatex() output. The label
 * is written, not parsed: `f(x)=…` boxes as an equation on a function
 * application, which no equation unwrap in the grader reads.
 */
function stripWrittenLabel(bare) {
  // `f^{-1}(x)=` is a label too: an inverse-formula ask answered in the
  // notation the question used.
  const label = bare.match(/^[a-zA-Z](?:_\{p+\})?(?:\^\{-1\})?\s*(?:\(\s*(?:[a-zA-Z]|-?\d+(?:\.\d+)?)\s*\))?\s*=/);
  if (label) return bare.slice(label[0].length);
  // A subscripted name WITH its argument is a label as well: `p_3(x)=`,
  // `p_{2}(6)=`, `S_{10}(x)=` before a right Taylor polynomial or its value
  // graded `incorrect` (Calculus Volume 2 §6.3, December 22, 2026). Without
  // an argument (`a_n=`, `x_1=`) the reading is left to the paths that own it.
  const indexed = bare.match(/^[a-zA-Z]_(?:\{[a-zA-Z0-9]+\}|[a-zA-Z0-9])\s*\(\s*(?:[a-zA-Z]|-?\d+(?:\.\d+)?)\s*\)\s*=/);
  return indexed ? bare.slice(indexed[0].length) : bare;
}

/**
 * Split LaTeX on its top-level `+`/`-`, respecting `{}`/`()` groups. A leading
 * sign starts the first term rather than delimiting an empty one, so `-3x+5`
 * is two terms.
 */
function splitTopLevelTerms(latex) {
  const terms = [];
  let depth = 0;
  let term = '';
  for (let i = 0; i < latex.length; i += 1) {
    const char = latex[i];
    if (char === '{' || char === '(') depth += 1;
    else if (char === '}' || char === ')') depth -= 1;
    if (depth === 0 && (char === '+' || char === '-') && term.trim()) {
      terms.push(term);
      term = '';
      continue;
    }
    term += char;
  }
  terms.push(term);
  return terms;
}

// A TeX argument is a braced group OR a single token, so a MathLive field
// emits `\frac79` for 7/9 while `\frac{12}{5}` keeps its braces. Both are the
// same fraction; a braces-only pattern would reject every single-digit
// fraction a learner types.
const TEX_INT_ARG = String.raw`(?:\{\s*([+-]?\d+)\s*\}|(\d))`;
const argValue = (braced, bare) => Number(braced ?? bare);

/** `\frac{a}{b}` (any sizing variant), with the sign inside or outside. */
function asFraction(latex) {
  const match = bareLatex(latex)
    .match(new RegExp(String.raw`^([+-]?)\s*\\[tdc]?frac\s*${TEX_INT_ARG}\s*${TEX_INT_ARG}$`));
  if (!match) return null;
  const numerator = argValue(match[2], match[3]);
  const denominator = argValue(match[4], match[5]);
  if (!denominator) return null;
  const negative = (match[1] === '-') !== (numerator < 0) !== (denominator < 0);
  // How many minus signs the writing spends on the one sign it states:
  // `\frac{-23}{-4}` and `-\frac{-23}{4}` write two, `\frac{23}{-4}` puts its
  // one in the denominator — sign work `lowest-terms` refuses.
  const signs = (match[1] === '-') + (numerator < 0) + (denominator < 0);
  return {
    numerator: Math.abs(numerator), denominator: Math.abs(denominator), negative, signs,
    negativeDenominator: denominator < 0,
  };
}

/** An integer followed by a fraction: `2\frac{2}{3}`. */
function asMixedNumber(latex) {
  const match = bareLatex(latex)
    .match(new RegExp(String.raw`^([+-]?)\s*(\d+)\s*\\[tdc]?frac\s*${TEX_INT_ARG}\s*${TEX_INT_ARG}$`));
  if (!match) return null;
  const denominator = argValue(match[5], match[6]);
  if (!denominator) return null;
  return { whole: Number(match[2]), numerator: argValue(match[3], match[4]), denominator };
}

// A leading-dot decimal (".375") is a decimal a learner really types.
const asDecimal = (latex) => (/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(bareLatex(latex)) ? bareLatex(latex) : null);

/** `a \times 10^{n}` — the coefficient and exponent, unevaluated. */
function asScientific(latex) {
  const match = bareLatex(latex)
    .match(/^([+-]?\d+(?:\.\d+)?)\s*(?:\\times|\\cdot|\*)\s*10\s*\^\s*\{?\s*(-?\d+)\s*\}?$/);
  return match ? { coefficient: Number(match[1]), exponent: Number(match[2]) } : null;
}

/** `2^4 \cdot 5` — the integer bases of a product of powers, unevaluated. */
function asProductOfPowers(latex) {
  const bare = bareLatex(latex);
  if (!bare) return null;
  const factors = bare.split(/\\times|\\cdot|\*/);
  const bases = [];
  for (const factor of factors) {
    const match = factor.trim().match(/^(\d+)(?:\s*\^\s*\{?\s*(\d+)\s*\}?)?$/);
    if (!match) return null;
    // A zero exponent is decoration, not a factor: "k^0" is 1 whatever k is,
    // so appending it left the value untouched while smuggling k into the
    // base list. That made a padded response pass `prime-product` — and, with
    // k chosen large, made the primality loop below the slowest thing on the
    // page. A factorization does not carry a factor raised to the zero power.
    if (match[2] !== undefined && Number(match[2]) === 0) return null;
    bases.push(Number(match[1]));
  }
  return bases;
}

/**
 * The variable base of a power-like factor, for the two monomial readers below.
 *
 * A rational exponent has two spellings in the parse and only one of them is a
 * `Power`: the engine collapses a **unit** fraction to a root node, so
 * `a^{\frac12}` parses as `["Sqrt","a"]` and `a^{\frac13}` as
 * `["Root","a",3]`, while a non-unit `a^{\frac23}` stays
 * `["Power","a",["Rational",2,3]]`. Reading only `Power` therefore made
 * `a^{\frac12}b` — the correct, fully simplified answer to
 * $(a^{1/3}b^{2/3})^{3/2}$ — fail `single-term`, which is a rule firing on
 * sound content.
 *
 * Only a *symbolic* radicand unwraps. `\sqrt{2}` is a number in radical
 * clothing, not a variable base, and keeps failing exactly as before.
 */
function powerLikeBase(factor) {
  if (factor.operator === 'Power') return factor.ops[0];
  if (factor.operator === 'Sqrt' || factor.operator === 'Root') {
    const radicand = factor.ops[0];
    if (radicand && radicand.symbol) return radicand;
  }
  return factor;
}

/**
 * Is every written `\cdot` of a term notation only, with nothing left to
 * multiply out? `k*pi*r^4` typed for `k\pi r^4` graded `form` ("now write it
 * as a single term") though it is the same finished term (December 23, 2026).
 * True when the factors between the signs hold at most one coefficient, and
 * that one first and not a 1 (`4\cdot\pi\cdot r^2`), then letters, each once, with or
 * without a power, and at most one radical. Two numerals (`2\pi\cdot3`,
 * `\frac37\cdot21n`), a letter written twice (`5x\cdot x`, `e^2\cdot e^3`), a
 * second radical, a fraction after a sign (`270\cdot\frac{\pi}{180}`), a
 * group, and a function are products still to be multiplied out.
 */
const DOTTED_COEFFICIENT = /^(?!1(?![\d.]))(?:\d+(?:\.\d+)?|\.\d+|\\[tdc]?frac\s*(?:\{\s*\d+\s*\}|\d)\s*(?:\{\s*\d+\s*\}|\d))\s*/;
const DOTTED_LETTER = /^(\\(?:alpha|beta|gamma|delta|epsilon|varepsilon|zeta|eta|theta|iota|kappa|lambda|mu|nu|xi|pi|rho|sigma|tau|upsilon|phi|varphi|chi|psi|omega)(?![a-zA-Z])|[a-zA-Z])(\s*_\s*(?:\{[^{}]*\}|[a-zA-Z0-9]))?\s*(?:\^\s*(?:\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}|[a-zA-Z0-9]))?\s*/;
const DOTTED_RADICAL = /^\\sqrt\s*(?:\[\s*\d+\s*\])?\s*(?:\{\s*(\d+|[a-zA-Z])\s*\}|(\d|[a-zA-Z]))\s*/;
function dotsAreNotation(bare) {
  const letters = new Set();
  let radicals = 0;
  return bare.split(/\\(?:cdot|times)(?![a-zA-Z])/).every((factor, k) => {
    let rest = factor.trim();
    if (k === 0) rest = rest.replace(DOTTED_COEFFICIENT, '');
    if (!rest) return k === 0 && factor.trim() !== '';
    while (rest) {
      const letter = rest.match(DOTTED_LETTER);
      const radical = letter ? null : rest.match(DOTTED_RADICAL);
      if (!letter && !radical) return false;
      if (radical && (radicals += 1) > 1) return false;
      const name = letter ? `${letter[1]}${(letter[2] ?? '').replace(/[\s{}]/g, '')}` : (radical[1] ?? radical[2]);
      if (!/^\d/.test(name)) {
        if (letters.has(name)) return false;
        letters.add(name);
      }
      rest = rest.slice((letter ?? radical)[0].length);
    }
    return true;
  });
}

/**
 * A monomial's numeric coefficient and its variable bases — or null when the
 * expression is not a single term. `Multiply` nests (`15a` inside a longer
 * product), so the factors are flattened before counting.
 *
 * "Single term" means what a learner means by it: one coefficient and each
 * variable appearing once. `(5y^7)(-7y^4)` fails on both counts, which is
 * exactly what separates it from its own product `-35y^{11}`.
 */
function monomialParts(expr, { splitRadical = false } = {}) {
  const factors = [];
  const flatten = (e) => {
    if (e.operator === 'Multiply') e.ops.forEach(flatten);
    else if (e.operator === 'Negate') flatten(e.ops[0]);
    else factors.push(e);
  };
  flatten(expr);
  let coefficient = 1;
  // One coefficient may be split round a letter, its root on one side and its
  // fraction on the other: `\frac{\pi}{4}\sqrt2` boxes as √2 and 1/4,
  // `\frac{\sqrt2}{4}\pi` as an undivided √2/4, and `\frac14\sqrt2\pi`,
  // the same finished term, as one number (Calculus Volume 3 §6.6, the
  // December 24, 2026 review). `splitRadical` counts them so.
  let numerics = 0;
  let roots = 0;
  const irrational = (number) => Number(number.numericValue?.radical ?? 1) > 1;
  const pureRoot = (number) => irrational(number) && [1n, 1].includes(number.numericValue.rational?.[0]) && [1n, 1].includes(number.numericValue.rational?.[1]);
  const bases = new Set();
  for (const factor of factors) {
    if (factor.isNumberLiteral) {
      if (splitRadical && pureRoot(factor)) roots += 1;
      else {
        numerics += 1;
        if (irrational(factor)) roots += 1;
      }
      coefficient *= Math.abs(factor.re);
      continue;
    }
    if (splitRadical && factor.operator === 'Divide' && factor.ops.every((op) => op.isNumberLiteral) && !irrational(factor.ops[1])) {
      // The bar is undivided, so its own reduction is read here: `\frac{2\sqrt2}{8}\pi`.
      const top = Number(factor.ops[0].numericValue?.rational?.[0] ?? factor.ops[0].re);
      if (!Number.isInteger(top) || gcd(top, factor.ops[1].re) !== 1) return null;
      numerics += 1;
      if (irrational(factor.ops[0])) roots += 1;
      coefficient *= Math.abs(factor.ops[0].re / factor.ops[1].re);
      continue;
    }
    const base = powerLikeBase(factor);
    const name = base.symbol;
    if (!name || bases.has(name)) return null;
    bases.add(name);
  }
  return numerics <= 1 && (!splitRadical || roots <= 1) ? { coefficient, bases } : null;
}
/**
 * `\sqrt2\cdot\frac{\pi}{4}`: a sign between a root of a numeral and a letter's
 * fraction (or a letter and a root's), over a numeral. Nothing is left to
 * multiply, as in dotsAreNotation(); `270\cdot\frac{\pi}{180}` has a numeral
 * outside the bar and is a product still.
 */
const LONE_ROOT = String.raw`\\sqrt\s*(?:\{\s*\d+\s*\}|\d)`;
const LONE_LETTER = String.raw`(?:\\pi|(?<![\\a-zA-Z])[a-zA-Z])(?![a-zA-Z])(?:\s*\^\s*(?:\{\s*\d+\s*\}|\d))?`;
const over = (top) => String.raw`\\[tdc]?frac\s*\{\s*${top}\s*\}\s*\{\s*\d+\s*\}`;
const SPLIT_PRODUCT = new RegExp(`^(?:${[[LONE_ROOT, over(LONE_LETTER)], [over(LONE_LETTER), LONE_ROOT], [LONE_LETTER, over(LONE_ROOT)], [over(LONE_ROOT), LONE_LETTER]]
  .map(([a, b]) => String.raw`${a}\s*\\(?:cdot|times)\s*${b}`).join('|')})$`);

/**
 * The same flattening, but *combining* repeats instead of rejecting them:
 * `(6m^2n)(5m^4n^3)` is one monomial worth `30m^6n^4`. Used for the
 * reduced-fraction test, where an unmultiplied numerator is still a monomial
 * and its coefficient still has to be compared against the denominator's.
 *
 * Kept separate from monomialParts() on purpose — `single-term` must *reject*
 * the unmultiplied form, which is the whole point of that token.
 */
function monomialMagnitude(expr) {
  const factors = [];
  const flatten = (e) => {
    if (e.operator === 'Multiply') e.ops.forEach(flatten);
    else if (e.operator === 'Negate') flatten(e.ops[0]);
    else factors.push(e);
  };
  flatten(expr);
  let coefficient = 1;
  const bases = new Set();
  for (const factor of factors) {
    if (factor.isNumberLiteral) {
      // A complex literal's size is its imaginary part when it is pure
      // imaginary (`16i` is 16 of the unit i), and the common factor of its
      // parts otherwise. Reading `.re` alone made `16i` worth 0, so
      // `\frac{16i}{17}` — gcd(0, 17) = 17 — was "unreduced" and the finished
      // `\frac{4}{17}+\frac{16i}{17}` graded `form` under `no-like-terms`
      // (Intermediate Algebra 8.8, October 3, 2026).
      const [re, im] = [Math.abs(factor.re), Math.abs(factor.im ?? 0)];
      if (im === 0) coefficient *= re;
      else if (re === 0) coefficient *= im;
      else if (Number.isInteger(re) && Number.isInteger(im)) coefficient *= gcd(re, im);
      else return null;
      continue;
    }
    // Deliberately *not* powerLikeBase(): `reduced-fraction` fails open on a
    // half it cannot read, so widening what counts as a base here would make it
    // start *rejecting* answers like `\frac{\sqrt{x}}{x}` that it currently
    // passes on value. Widening `single-term` fixes a false rejection;
    // widening this would create one.
    const base = factor.operator === 'Power' ? factor.ops[0] : factor;
    if (!base.symbol) return null;
    bases.add(base.symbol);
  }
  return Number.isFinite(coefficient) ? { coefficient, bases } : null;
}

/**
 * Is a quotient of two monomialMagnitude() results reduced? A missing side is
 * a polynomial part, where the shape alone is the test. gcd is an integer
 * notion, so a decimal coefficient (`\frac{1.5}{x}`) has nothing to cancel and
 * must not be fed to it — gcd(1.5, 1) walks to 0.5 and fails a reduced
 * fraction.
 */
function reducedMonomialQuotient(numerator, denominator) {
  if (!numerator || !denominator) return true;
  if ([...numerator.bases].some((name) => denominator.bases.has(name))) return false;
  return !(Number.isInteger(numerator.coefficient) && Number.isInteger(denominator.coefficient))
    || gcd(numerator.coefficient, denominator.coefficient) === 1;
}

// --------------------------------------------------------------------------
// Integer-coefficient polynomials, for `reduced-fraction`. "Simplify
// $\frac{x^2-x-2}{x^2-3x+2}$" is separated from its answer $\frac{x+1}{x-1}$
// by cancelling a common POLYNOMIAL factor, which is a gcd computation rather
// than a shape — the one thing the monomial test above cannot see. The
// corpus is integer coefficients, degree ≤ 3, at most two variables, but the
// gcd below is exact for any of it: BigInt arithmetic, primitive-PRS
// Euclidean in the first variable, contents handled by recursion.
//
// Representation: recursive dense. With `depth` variables remaining, a
// polynomial is an array of coefficients indexed by the exponent of the
// current variable, each itself a polynomial in the remaining `depth - 1`;
// at depth 0 it is a plain BigInt. Zero is the empty array (or 0n), and
// arrays are kept trimmed so the last entry is nonzero.
// --------------------------------------------------------------------------

const bigintGcd = (a, b) => {
  let x = a < 0n ? -a : a;
  let y = b < 0n ? -b : b;
  while (y) [x, y] = [y, x % y];
  return x;
};

const polyZero = (depth) => (depth === 0 ? 0n : []);
const polyIsZero = (value, depth) => (depth === 0 ? value === 0n : value.length === 0);

function polyTrim(coefficients, depth) {
  let length = coefficients.length;
  while (length > 0 && polyIsZero(coefficients[length - 1], depth - 1)) length -= 1;
  return coefficients.slice(0, length);
}

function polyConst(value, depth) {
  if (depth === 0) return value;
  return value === 0n ? [] : [polyConst(value, depth - 1)];
}

/** The polynomial `1 · v` where v is the variable `index` levels down. */
function polyVariable(index, depth) {
  if (index === 0) return [polyZero(depth - 1), polyConst(1n, depth - 1)];
  return [polyVariable(index - 1, depth - 1)];
}

function polyNeg(value, depth) {
  if (depth === 0) return -value;
  return value.map((coefficient) => polyNeg(coefficient, depth - 1));
}

function polyAdd(left, right, depth) {
  if (depth === 0) return left + right;
  const sum = [];
  for (let i = 0; i < Math.max(left.length, right.length); i += 1) {
    sum.push(polyAdd(left[i] ?? polyZero(depth - 1), right[i] ?? polyZero(depth - 1), depth - 1));
  }
  return polyTrim(sum, depth);
}

const polySub = (left, right, depth) => polyAdd(left, polyNeg(right, depth), depth);

function polyMul(left, right, depth) {
  if (depth === 0) return left * right;
  if (left.length === 0 || right.length === 0) return [];
  const product = Array.from({ length: left.length + right.length - 1 }, () => polyZero(depth - 1));
  for (let i = 0; i < left.length; i += 1) {
    for (let j = 0; j < right.length; j += 1) {
      product[i + j] = polyAdd(product[i + j], polyMul(left[i], right[j], depth - 1), depth - 1);
    }
  }
  return polyTrim(product, depth);
}

/** Multiply every coefficient by `scalar` (an element one level down). */
const polyScaleCoefficients = (value, scalar, depth) => polyTrim(
  value.map((coefficient) => polyMul(coefficient, scalar, depth - 1)),
  depth,
);

/**
 * Exact division, used only to divide a content out of its own polynomial —
 * every step divides evenly by construction, so an inexact step is an
 * internal bug and throws (the predicate catches and fails open).
 */
function polyDivExact(dividend, divisor, depth) {
  if (depth === 0) {
    if (divisor === 0n || dividend % divisor !== 0n) throw new Error('inexact polynomial division');
    return dividend / divisor;
  }
  if (dividend.length === 0) return [];
  if (divisor.length === 0) throw new Error('inexact polynomial division');
  let remainder = dividend;
  const quotient = Array.from(
    { length: dividend.length - divisor.length + 1 },
    () => polyZero(depth - 1),
  );
  const divisorLead = divisor[divisor.length - 1];
  while (remainder.length >= divisor.length) {
    const shift = remainder.length - divisor.length;
    const term = polyDivExact(remainder[remainder.length - 1], divisorLead, depth - 1);
    quotient[shift] = term;
    const subtrahend = [
      ...Array.from({ length: shift }, () => polyZero(depth - 1)),
      ...polyScaleCoefficients(divisor, term, depth),
    ];
    remainder = polySub(remainder, subtrahend, depth);
  }
  if (remainder.length !== 0) throw new Error('inexact polynomial division');
  return polyTrim(quotient, depth);
}

/** The bottom-level integer under the chain of leading coefficients. */
function polyLeadingInteger(value, depth) {
  if (depth === 0) return value;
  return polyLeadingInteger(value[value.length - 1], depth - 1);
}

/**
 * Flip the overall sign when the leading coefficient is negative, so `2 - x`
 * normalizes to the same primitive as `x - 2` and the PRS reports their
 * shared degree-1 factor — the "opposite binomials" prompts depend on it.
 */
function polyNormalizeSign(value, depth) {
  if (polyIsZero(value, depth)) return value;
  return polyLeadingInteger(value, depth) < 0n ? polyNeg(value, depth) : value;
}

/** gcd of all coefficients — an element one level down, sign-normalized. */
function polyContent(value, depth) {
  let content = polyZero(depth - 1);
  for (const coefficient of value) content = polyGcd(content, coefficient, depth - 1);
  return content;
}

const polyPrimitive = (value, depth) => polyNormalizeSign(
  polyScaleDown(value, polyContent(value, depth), depth),
  depth,
);

const polyScaleDown = (value, scalar, depth) => polyTrim(
  value.map((coefficient) => polyDivExact(coefficient, scalar, depth - 1)),
  depth,
);

/**
 * Pseudo-remainder: repeatedly scale by the divisor's leading coefficient so
 * every cancellation is exact. The stray `lc(divisor)^k` factor is harmless —
 * the caller re-primitivizes every remainder anyway.
 */
function polyPseudoRemainder(dividend, divisor, depth) {
  let remainder = dividend;
  const divisorDegree = divisor.length - 1;
  const divisorLead = divisor[divisor.length - 1];
  while (remainder.length - 1 >= divisorDegree && remainder.length > 0) {
    const shift = remainder.length - 1 - divisorDegree;
    const scaled = polyScaleCoefficients(remainder, divisorLead, depth);
    const subtrahend = [
      ...Array.from({ length: shift }, () => polyZero(depth - 1)),
      ...polyScaleCoefficients(divisor, remainder[remainder.length - 1], depth),
    ];
    remainder = polySub(scaled, subtrahend, depth);
  }
  return remainder;
}

/**
 * Exact multivariate gcd: Euclid on primitive parts in the current variable,
 * contents by recursion, BigInt at the bottom. Result is sign-normalized, so
 * the quotient is reduced exactly when this returns the constant 1.
 */
function polyGcd(left, right, depth) {
  if (depth === 0) return bigintGcd(left, right);
  if (polyIsZero(left, depth)) return polyNormalizeSign(right, depth);
  if (polyIsZero(right, depth)) return polyNormalizeSign(left, depth);
  const leftContent = polyContent(left, depth);
  const rightContent = polyContent(right, depth);
  let a = polyPrimitive(left, depth);
  let b = polyPrimitive(right, depth);
  if (a.length < b.length) [a, b] = [b, a];
  while (!polyIsZero(b, depth)) {
    const remainder = polyPseudoRemainder(a, b, depth);
    a = b;
    b = polyIsZero(remainder, depth) ? remainder : polyPrimitive(remainder, depth);
  }
  const contentGcd = polyGcd(leftContent, rightContent, depth - 1);
  return polyScaleCoefficients(a, contentGcd, depth);
}

/** The constant a polynomial is, or null when any variable survives. */
function polyConstantValue(value, depth) {
  if (depth === 0) return value;
  if (value.length === 0) return 0n;
  if (value.length > 1) return null;
  return polyConstantValue(value[0], depth - 1);
}

/** Every symbol in the tree — free variables for the polynomial reading. */
function collectSymbols(expr, out) {
  if (expr.symbol) out.add(expr.symbol);
  for (const op of expr.ops ?? []) collectSymbols(op, out);
}

/** No symbol anywhere in the parse — a numeric constant. */
function isConstantExpr(expr) {
  const symbols = new Set();
  collectSymbols(expr, symbols);
  return symbols.size === 0;
}

/**
 * A parsed half as an integer-coefficient polynomial over `vars`, or null
 * when it is not one — a decimal or Rational coefficient, a radical, an
 * absolute value, a quotient, a non-integer or out-of-range exponent. The
 * caller FAILS OPEN on null: a form check must never reject a correct answer
 * it cannot read. The `.im` guard matters — a complex literal like `4i`
 * reports `re: 0`, which would otherwise read as the integer 0.
 */
function exprToPolynomial(expr, vars) {
  const depth = vars.length;
  const convert = (e) => {
    if (e.isNumberLiteral) {
      if (e.im !== 0 || !Number.isInteger(e.re) || Math.abs(e.re) > Number.MAX_SAFE_INTEGER) {
        return null;
      }
      return polyConst(BigInt(e.re), depth);
    }
    if (e.symbol) {
      const index = vars.indexOf(e.symbol);
      return index === -1 ? null : polyVariable(index, depth);
    }
    const ops = e.ops ?? [];
    if (e.operator === 'Negate') {
      const operand = convert(ops[0]);
      return operand === null ? null : polyNeg(operand, depth);
    }
    if (e.operator === 'Add' || e.operator === 'Subtract') {
      let sum = null;
      for (const [i, op] of ops.entries()) {
        let term = convert(op);
        if (term === null) return null;
        if (e.operator === 'Subtract' && i > 0) term = polyNeg(term, depth);
        sum = sum === null ? term : polyAdd(sum, term, depth);
      }
      return sum;
    }
    if (e.operator === 'Multiply') {
      let product = polyConst(1n, depth);
      for (const op of ops) {
        const factor = convert(op);
        if (factor === null) return null;
        product = polyMul(product, factor, depth);
      }
      return product;
    }
    if (e.operator === 'Power') {
      const exponent = ops[1];
      if (!exponent?.isNumberLiteral || exponent.im !== 0 || !Number.isInteger(exponent.re)
        || exponent.re < 0 || exponent.re > 8) return null;
      const base = convert(ops[0]);
      if (base === null) return null;
      let power = polyConst(1n, depth);
      for (let i = 0; i < exponent.re; i += 1) power = polyMul(power, base, depth);
      return power;
    }
    // A trigonometric application is one opaque variable when the caller
    // names it among `vars` (reducedPolynomialQuotient): the `\cos\theta` of
    // `2+4\cos\theta`.
    if (TRIG_OPERATORS.has(e.operator)) {
      const index = vars.indexOf(trigAtomName(e));
      return index === -1 ? null : polyVariable(index, depth);
    }
    return null;
  };
  return convert(expr);
}

/** The pseudo-variable name a trigonometric application reads as. */
const trigAtomName = (expr) => `#${expr.toString()}`;
function collectTrigAtoms(expr, out) {
  if (TRIG_OPERATORS.has(expr.operator)) out.add(trigAtomName(expr));
  else for (const op of expr.ops ?? []) collectTrigAtoms(op, out);
}

/**
 * Is a quotient of two written polynomial halves reduced — no common integer
 * factor and no common polynomial factor? True (fail open) when either half
 * is not an integer-coefficient polynomial.
 */
function reducedPolynomialQuotient(numeratorExpr, denominatorExpr) {
  const vars = new Set();
  collectSymbols(numeratorExpr, vars);
  collectSymbols(denominatorExpr, vars);
  // Each trigonometric application reads as one more variable, so a common
  // factor across a trig sum is seen: the unreduced polar conic
  // `\frac{12}{2+4\cos\theta}` failed open (the reader returned null on
  // `\cos`) and passed `reduced-fraction` against `\frac{6}{1+2\cos\theta}`
  // (Precalculus chapters 9–10 re-review, October 6, 2026).
  const atoms = new Set();
  collectTrigAtoms(numeratorExpr, atoms);
  collectTrigAtoms(denominatorExpr, atoms);
  const sorted = [...[...vars].sort(), ...[...atoms].sort()];
  const numerator = exprToPolynomial(numeratorExpr, sorted);
  const denominator = exprToPolynomial(denominatorExpr, sorted);
  if (numerator === null || denominator === null) return true;
  if (polyIsZero(numerator, sorted.length) || polyIsZero(denominator, sorted.length)) return true;
  try {
    const common = polyGcd(numerator, denominator, sorted.length);
    return polyConstantValue(common, sorted.length) === 1n;
  } catch {
    return true;
  }
}

/**
 * How many factors a response is written as, and how many of them are
 * multi-term — or null when it is not a product at all.
 *
 * This is the first predicate helper to read the PARSED expression rather than
 * the LaTeX; see the section banner for why symbolic structure survives where
 * numeral structure does not. Working from the parse means `\left(`, MathLive's
 * `{(5u-v)}^2`, `\cdot` versus juxtaposition and a leading unary minus all
 * arrive already normalized.
 *
 * A `\pm1` factor is skipped rather than counted, so `1(x^2+6x+8)` cannot buy
 * its way past the "two factors" test. (Most such dodges never even reach here
 * — the engine folds `1(x^2+6x+8)` and `\frac{x}{x}(x^2+6x+8)` back to a plain
 * Add on its own.)
 */
/** Is this factor worth exactly ±1 — however it is written? */
const isUnitFactor = (factor) => {
  try {
    return numericallyEquivalent(factor, ce.number(1))
      || numericallyEquivalent(factor, ce.number(-1));
  } catch {
    return false;
  }
};

function factorCounts(expr) {
  if (expr.operator === 'Negate') return factorCounts(expr.ops[0]);
  // `(x+2)^3` is three copies of one multi-term factor, so a perfect square
  // like `(4y+3)^2` satisfies "at least two factors" the way it should.
  if (expr.operator === 'Power') {
    const [base, exponent] = expr.ops;
    const power = exponent.re;
    // `y^0` is a written-out 1. It factors nothing, so it contributes no
    // factor — without this, appending `\cdot y^0` to the printed trinomial
    // supplied the second "factor" this predicate counts, and the response
    // the exercise exists to reject passed as factored.
    if (power === 0) return { count: 0, compound: 0 };
    return base.operator === 'Add' && Number.isInteger(power) && power >= 2
      ? { count: power, compound: 1 }
      : null;
  }
  if (expr.operator !== 'Multiply') return null;
  let count = 0;
  let compound = 0;
  for (const factor of expr.ops) {
    const nested = factorCounts(factor);
    if (nested) {
      count += nested.count;
      compound += nested.compound;
      continue;
    }
    if (factor.isNumberLiteral && (factor.re === 1 || factor.re === -1)) continue;
    // …and a factor that merely IS one without saying so. `\frac{\log 7}{\log 7}`,
    // `\sqrt[3]{1}` and `1+0\cdot x^{1/2}` each multiply by exactly 1 while
    // staying symbolic through canonicalization, so each supplied the second
    // "factor" this predicate counts and passed the printed trinomial off as
    // factored. Decided by sampling — the same bounded evaluation the hang
    // guards use — because a unit factor can be written any number of ways
    // and only its value is common to them.
    if (isUnitFactor(factor)) continue;
    count += 1;
    if (factor.operator === 'Add') compound += 1;
  }
  return { count, compound };
}

function asFactoredProduct(latex) {
  let expr;
  try {
    expr = parseLatex(preprocess(latex));
  } catch {
    return null;
  }
  return expr.isValid ? factorCounts(expr) : null;
}

// --------------------------------------------------------------------------
// Complete factorization, for `factored-completely`. `factored` reads only
// the shape, so on a "Factor completely" ask the half-finished `(2x+4)(x+2)`,
// `2(x^2+4x+4)` and `x(xy+y^2)` passed against `2(x+2)^2` and `xy(x+y)`.
//
// The response is read as a product over the integers: numeric constants,
// variable powers, and polynomial factors, each with a multiplicity. It is
// complete when
//   (a) every polynomial factor is PRIMITIVE — integer coefficients with gcd
//       1 and no variable common to all its terms — and
//   (b) the number of non-constant factors, counted with multiplicity (`x^3`
//       is 3, `(x+2)^2` is 2), is at least the key's count.
// Value equality is already established and the key is complete, so by
// unique factorization in Z[x,y,…] the two together say every factor is
// irreducible: a primitive factor carries no integer prime, each non-constant
// factor holds at least one irreducible, and the key's count IS the number of
// irreducibles — a response that reaches it with no factor left reducible
// has split every one. No polynomial factoring is needed, only counting.
//
// Constants are free: `2(x+2)^2`, `-2(x+2)^2`, `2\cdot1(x+2)^2` all pass,
// because with every polynomial factor primitive the constant can only be
// the content (Gauss's lemma). A sign-flipped factor, `-(2-x)` for `(x-2)`,
// is the same primitive up to a unit, so sign and order never matter.
//
// A factor with rational but non-integer coefficients — `4(\tfrac12x+1)(x+2)`,
// `(0.5x+1)` — is NOT primitive: the book factors over the integers, and the
// `\tfrac12` is exactly the common factor 2 left inside `(x+2)` unfactored
// (`4(\tfrac12x+1)` is `2x+4`). A factor the reader cannot read at all (a
// radical of a variable, an absolute value, a variable denominator) makes
// the profile null: the KEY then falls back to the shape check, the response
// fails (see the predicate for why the two directions differ). Constants
// inside a factor are EVALUATED, so `(2x+\sqrt{16})` reads as `(2x+4)` and
// an irrational constant (`x-\sqrt2`) makes the factor unreadable.
// --------------------------------------------------------------------------

/** A finite real value as an exact small-denominator fraction, or null. */
function rationalOfValue(value) {
  if (value?.isNumberLiteral !== true || value.im !== 0 || !Number.isFinite(value.re)
    || Math.abs(value.re) > Number.MAX_SAFE_INTEGER) return null;
  for (let d = 1; d <= 1000; d += 1) {
    const scaled = value.re * d;
    const rounded = Math.round(scaled);
    if (Math.abs(scaled - rounded) < 1e-9 * Math.max(1, Math.abs(scaled))) {
      const g = bigintGcd(BigInt(rounded), BigInt(d)) || 1n;
      return [BigInt(rounded) / g, BigInt(d) / g];
    }
  }
  return null;
}

const ratNormalize = ([n, d]) => {
  const g = bigintGcd(n, d) || 1n;
  const sign = d < 0n ? -1n : 1n;
  return [(sign * n) / g, (sign * d) / g];
};
const ratAdd = (a, b) => ratNormalize([a[0] * b[1] + b[0] * a[1], a[1] * b[1]]);
const ratMul = (a, b) => ratNormalize([a[0] * b[0], a[1] * b[1]]);

/**
 * A factor as a sparse rational-coefficient polynomial — a Map from the
 * exponent vector (joined) to a [numerator, denominator] BigInt pair — or null
 * when it is not a polynomial in `vars` with rational coefficients.
 */
function exprToRationalTerms(expr, vars) {
  const zeroKey = vars.map(() => 0).join(',');
  const constant = (rational) => (rational[0] === 0n ? new Map() : new Map([[zeroKey, rational]]));
  const add = (left, right) => {
    const sum = new Map(left);
    for (const [key, coefficient] of right) {
      const next = sum.has(key) ? ratAdd(sum.get(key), coefficient) : coefficient;
      if (next[0] === 0n) sum.delete(key);
      else sum.set(key, next);
    }
    return sum;
  };
  const mul = (left, right) => {
    let product = new Map();
    for (const [leftKey, leftCoefficient] of left) {
      const leftExponents = leftKey.split(',').map(Number);
      for (const [rightKey, rightCoefficient] of right) {
        const exponents = rightKey.split(',').map((e, i) => Number(e) + leftExponents[i]);
        product = add(product, new Map([[exponents.join(','), ratMul(leftCoefficient, rightCoefficient)]]));
      }
    }
    return product;
  };
  const convert = (e) => {
    if (e.symbol && vars.includes(e.symbol)) {
      return new Map([[vars.map((v) => (v === e.symbol ? 1 : 0)).join(','), [1n, 1n]]]);
    }
    if (isConstantExpr(e)) {
      let rational;
      try {
        rational = rationalOfValue(e.isNumberLiteral ? e : e.N());
      } catch {
        return null;
      }
      return rational === null ? null : constant(rational);
    }
    const ops = e.ops ?? [];
    if (e.operator === 'Negate') {
      const operand = convert(ops[0]);
      return operand === null ? null : mul(operand, constant([-1n, 1n]));
    }
    if (e.operator === 'Add' || e.operator === 'Subtract') {
      let sum = new Map();
      for (const [i, op] of ops.entries()) {
        let term = convert(op);
        if (term === null) return null;
        if (e.operator === 'Subtract' && i > 0) term = mul(term, constant([-1n, 1n]));
        sum = add(sum, term);
      }
      return sum;
    }
    if (e.operator === 'Multiply') {
      let product = constant([1n, 1n]);
      for (const op of ops) {
        const factor = convert(op);
        if (factor === null) return null;
        product = mul(product, factor);
      }
      return product;
    }
    if (e.operator === 'Divide' && isConstantExpr(ops[1])) {
      const numerator = convert(ops[0]);
      const denominator = convert(ops[1]);
      if (numerator === null || denominator === null || denominator.size !== 1) return null;
      const [n, d] = denominator.get(zeroKey) ?? [0n, 1n];
      return n === 0n ? null : mul(numerator, constant(ratNormalize([d, n])));
    }
    if (e.operator === 'Power') {
      const exponent = ops[1];
      if (!exponent?.isNumberLiteral || exponent.im !== 0 || !Number.isInteger(exponent.re)
        || exponent.re < 0 || exponent.re > 12) return null;
      const base = convert(ops[0]);
      if (base === null) return null;
      let power = constant([1n, 1n]);
      for (let i = 0; i < exponent.re; i += 1) power = mul(power, base);
      return power;
    }
    return null;
  };
  return convert(expr);
}

/**
 * The factor profile of a written product: how many non-constant factors it
 * has with multiplicity, whether every polynomial factor is primitive over
 * the integers, whether every coefficient it wrote was an integer, and the
 * sign of its monomial part (`negative`: the constants, minus signs, and
 * one-term factors written outside the polynomial factors multiply to a
 * negative), whether it writes a numeral factor other than ±1 (`numeral`)
 * or a bare variable factor (`monomial`: the `x` of `x(x+2)`),
 * and whether some polynomial factor leads negative (`negativeLead`: every
 * term of its highest total degree negative, `-x-2`, `1-2x`; `y-x` does
 * not) — or null when some factor cannot be read as a rational-coefficient
 * polynomial.
 */
function factorProfile(latex) {
  let expr;
  try {
    expr = parseLatex(preprocess(latex));
  } catch {
    return null;
  }
  if (!expr.isValid) return null;
  const symbols = new Set();
  collectSymbols(expr, symbols);
  const vars = [...symbols].sort();
  const profile = {
    count: 0, primitive: true, integral: true, negative: false, numeral: false, monomial: false, negativeLead: false,
  };
  const flip = (multiplicity) => {
    if (multiplicity % 2 === 1) profile.negative = !profile.negative;
  };
  const negativeConstant = (e) => {
    try {
      const value = e.isNumberLiteral ? e : e.N();
      return value.im === 0 && value.re < 0;
    } catch {
      return false;
    }
  };
  const unitConstant = (e) => {
    try {
      const value = e.isNumberLiteral ? e : e.N();
      return value.im === 0 && Math.abs(value.re) === 1;
    } catch {
      return false;
    }
  };
  const walk = (e, multiplicity) => {
    if (isConstantExpr(e)) {
      if (negativeConstant(e)) flip(multiplicity);
      if (!unitConstant(e)) profile.numeral = true;
      return true;
    }
    const ops = e.ops ?? [];
    if (e.operator === 'Negate') {
      flip(multiplicity);
      return walk(ops[0], multiplicity);
    }
    if (e.operator === 'Multiply') return ops.every((op) => walk(op, multiplicity));
    if (e.operator === 'Divide' && isConstantExpr(ops[1])) {
      if (negativeConstant(ops[1])) flip(multiplicity);
      return walk(ops[0], multiplicity);
    }
    if (e.operator === 'Power') {
      const exponent = ops[1];
      if (!exponent?.isNumberLiteral || exponent.im !== 0 || !Number.isInteger(exponent.re)
        || exponent.re < 0 || exponent.re > 12) return false;
      return exponent.re === 0 || walk(ops[0], multiplicity * exponent.re);
    }
    if (e.symbol) {
      profile.count += multiplicity;
      profile.monomial = true;
      return true;
    }
    const terms = exprToRationalTerms(e, vars);
    if (terms === null || terms.size === 0) return false;
    const entries = [...terms].map(([key, coefficient]) => [key.split(',').map(Number), coefficient]);
    if (entries.some(([, [, d]]) => d !== 1n)) profile.integral = false;
    if (entries.length === 1) {
      // A single term that stayed a sum in the parse (`(x+x)`): its constant
      // is free and its variables count like written powers.
      profile.count += multiplicity * entries[0][0].reduce((sum, e) => sum + e, 0);
      if (entries[0][1][0] < 0n) flip(multiplicity);
      return true;
    }
    const content = entries.reduce((g, [, [n]]) => bigintGcd(g, n), 0n);
    const integerCoefficients = entries.every(([, [, d]]) => d === 1n);
    const commonVariable = vars.some((_, i) => entries.every(([exponents]) => exponents[i] > 0));
    if (!integerCoefficients || content !== 1n || commonVariable) profile.primitive = false;
    const degreeOf = ([exponents]) => exponents.reduce((sum, power) => sum + power, 0);
    const top = Math.max(...entries.map(degreeOf));
    if (entries.filter((entry) => degreeOf(entry) === top).every(([, [n]]) => n < 0n)) profile.negativeLead = true;
    profile.count += multiplicity;
    return true;
  };
  return walk(expr, 1) ? profile : null;
}

/**
 * Does a factor after the first carry a written sign — a parenthesized
 * single term that opens with a minus (`(x+2)(-2)`, `2(-(x+2))`), or a minus
 * straight after a written `\cdot`/`\times`? The parse moves every such sign
 * to the front (`(x+2)(-2)` and `-2(x+2)` box alike), so it is read off the
 * writing. A group that opens the response is the leading factor and may
 * carry it; a group inside an exponent or a fraction is not a factor.
 */
function writesTrailingFactorSign(latex) {
  const bare = withoutExponents(bareLatex(latex)).replace(/\s+/g, '');
  if (/\\(?:cdot|times)-/.test(bare)) return true;
  let braces = 0;
  for (let i = 0; i < bare.length; i += 1) {
    if (bare[i] === '{') braces += 1;
    else if (bare[i] === '}') braces -= 1;
    if (bare[i] !== '(' || braces > 0 || i === 0) continue;
    const close = matchingParenIndex(bare, i);
    if (close === -1) return false;
    const inner = bare.slice(i + 1, close);
    if (inner.startsWith('-') && splitTopLevelTerms(inner).filter((term) => term.trim()).length === 1) return true;
    i = close;
  }
  return false;
}

/**
 * One requirement each. A token holds when the response is written that way;
 * `lowest-terms` also holds for a response with no fraction to reduce, so it
 * composes with the shape tokens instead of contradicting them.
 */
/**
 * Does the writing carry a non-integer exponent — `^{\frac{1}{2}}`, `^{1/2}`,
 * `^{0.5}`? That notation spells a radical (or an approximation) as a power:
 * `exact` accepts it as exact ink, `simplified-radical` rejects it as not
 * being radical notation. One detector, so the two can never disagree about
 * the same writing.
 *
 * The exponent may be SIGNED: `3^{-\frac12}` is $\tfrac{1}{\sqrt3}$ — the same
 * rational-exponent notation with the reciprocal taken, and the same value as
 * the rationalized `\frac{\sqrt3}{3}` a `simplified-radical` exercise asks
 * for. A sign-blind detector read the negative spelling as an integer power
 * and let every "rationalize the denominator" key be answered in the notation
 * the exercise exists to convert away from. The `\frac` spellings need the
 * sign written out; `^{-1/2}`, `^{-0.5}` and `^{-.5}` already reach the
 * `[./]` alternative, whose `[^{}]*` swallows the sign.
 */
const NON_INTEGER_EXPONENT = /\^\s*(?:[+-]?\s*\\[tdc]?frac|\{\s*[+-]?\s*\\[tdc]?frac|\{[^{}]*[./])/;

/**
 * A written term worth exactly nothing: a literal `0` (`0.0`, `0\%`, `-0`) or
 * a zero coefficient multiplying anything — `0\cdot\sum_{n=1}^{1}n`,
 * `0\sqrt1`, `0x`, `0\,\log 7`. Such a term changes no value, so a response
 * can carry one for the sole purpose of showing a notation-reading predicate
 * the ink it looks for: `1.85+0\%` is 185% written as a decimal, and
 * `t^{1/2}+0\sqrt1` is the rational-exponent spelling a `radical` exercise
 * exists to convert.
 *
 * The zero has to be the WHOLE head numeral and the rest has to be something
 * it multiplies: `0.5\sqrt2` (the numeral continues), `0^{-1}` and `0!` (an
 * operator applies to the zero, and the result is not zero) are not this.
 *
 * The numeral is read through any redundant grouping it wears and through a
 * leading run of zeros, because the padding is chosen by whoever wants it to
 * pass: `+(0)\sqrt1`, `-(-0)\sqrt1`, `+{0}\sqrt1` and `+00\sqrt1` are the
 * same decorative zero as `+0\sqrt1`, and a detector that reads only the last
 * spelling refuses one keystroke rather than the technique. The group must
 * CLOSE around the numeral — `(0+x)` is x, not a zero, so its `(` opens
 * nothing here.
 */
const ZERO_NUMERAL = String.raw`(?:0+(?:\.0+)?|\.0+)`;
const ZERO_TERM_HEAD = new RegExp(
  String.raw`^\s*[+-]?\s*(?:\(\s*[+-]?\s*${ZERO_NUMERAL}\s*\)`
  + String.raw`|\{\s*[+-]?\s*${ZERO_NUMERAL}\s*\}|${ZERO_NUMERAL})`
  + String.raw`(?:\s*\^\s*\{?\s*[1-9]\d*\s*\}?)?`,
);
const NOT_MULTIPLICATION = /^(?:[0-9.!^_=]|[eE]\s*[+-]?\s*\d)/;

/**
 * …and a term worth nothing that does not SAY zero anywhere. `\log 1`,
 * `\sqrt0` and `\sum_{n=1}^{1}\log 1` are each worth exactly zero while
 * carrying no zero numeral for the pattern above to find, and each was a
 * live bypass: appending `+\sum_{n=1}^{1}\log 1` turned a printed product
 * into an `Add` and passed `expanded`.
 *
 * Decided by EVALUATION, because that is what "worth nothing" means and a
 * pattern can only ever know the spellings someone thought of. A term with a
 * free variable never evaluates to a literal, so it is kept — the safe
 * direction, since stripping a real term would reject a correct answer.
 * `N()` is used rather than `isEqual`/`simplify`: it is the entry point the
 * hang guards already trust to return.
 */
function evaluatesToZero(term) {
  try {
    const value = parseLatex(preprocess(term)).N();
    return value.isNumberLiteral === true && sampleIsZero(value);
  } catch {
    return false;
  }
}

/**
 * A written term worth one fixed rational number, however it is dressed: `8`,
 * `8\sqrt1`, `8\cdot x^0`. Decided by evaluation at sample points, like
 * evaluatesToZero; a term that cannot be evaluated is not a constant (the
 * safe direction — it never costs a correct answer its credit). Only a
 * RATIONAL real value counts: `2\sqrt3`, `\pi`, and the `-5i` of `2-5i` are
 * not like terms of a plain number, so `5+2\sqrt3` and `2-5i` stay combined.
 */
const isRationalValue = (value) => {
  if (value.isNumberLiteral !== true || !Number.isFinite(value.re) || value.im !== 0) return false;
  for (let d = 1; d <= 1000; d += 1) {
    const scaled = value.re * d;
    if (Math.abs(scaled - Math.round(scaled)) < 1e-9 * Math.max(1, Math.abs(scaled))) return true;
  }
  return false;
};
function isConstantTerm(term) {
  try {
    const expr = parseLatex(preprocess(term));
    if (!expr.isValid) return false;
    const vars = expr.unknowns;
    if (vars.length === 0) return isRationalValue(expr.N());
    const values = [];
    for (let i = 0; i < SAMPLE_POINTS.length && values.length < 3; i += 1) {
      const assignment = {};
      vars.forEach((name, j) => {
        assignment[name] = SAMPLE_POINTS[(i + 2 * j) % SAMPLE_POINTS.length];
      });
      const value = expr.subs(assignment).N();
      if (value.isNumberLiteral !== true || !Number.isFinite(value.re) || !Number.isFinite(value.im)) continue;
      values.push(value);
    }
    return values.length === 3 && isRationalValue(values[0])
      && values.every((value) => sampleIsZero(ce.box(['Subtract', value, values[0]]).N()));
  } catch {
    return false;
  }
}

// A written term worth a rational multiple of i, `5i`, `\frac{16i}{17}` —
// isConstantTerm's imaginary counterpart (constants only: no unknowns).
function isImaginaryRationalTerm(term) {
  try {
    const expr = parseLatex(preprocess(term));
    if (!expr.isValid || expr.unknowns.length > 0) return false;
    const value = expr.N();
    return value.isNumberLiteral === true && Number.isFinite(value.im) && Math.abs(value.re) < SAMPLE_TOLERANCE
      && value.im !== 0 && isRationalValue(ce.number(value.im));
  } catch {
    return false;
  }
}

/**
 * Does a written sum hold two variable-free like terms the engine folds before
 * any parse can show them — two rational constants (`16x+9+8`), or two
 * rational multiples of i (`5i+3i`)? Read on the top-level terms of `text`.
 */
//
// A term that writes a trigonometric function is never one of them: its value
// being rational is the angle's coincidence, not arithmetic left undone, and
// whether it should be evaluated is `evaluated-trig`'s question. The polar
// key `\frac34(\cos180^\circ+i\sin180^\circ)` read as the two constants −1
// and 0 and graded `form` against itself, where `120^\circ` passed
// (Precalculus chapters 7–8 re-review, October 5, 2026).
function writesNumeralLikeTerms(text) {
  const bodies = splitTopLevelTerms(text).map((term) => term.trim().replace(/^[+-]\s*/, ''))
    .filter((body) => body && !TRIG_NAME.test(body));
  return bodies.filter(isConstantTerm).length > 1 || bodies.filter(isImaginaryRationalTerm).length > 1;
}

/**
 * The contents of every `(…)` and `{…}` group the writing holds, at every
 * depth, outermost first. A command name is stepped over, so `\{` opens
 * nothing.
 */
function writtenGroups(text) {
  const groups = [];
  for (let i = 0; i < text.length; i += 1) {
    if (text[i] === '\\') {
      i += text.slice(i).match(/^\\(?:[a-zA-Z]+|[\s\S])?/)[0].length - 1;
      continue;
    }
    if (text[i] !== '(' && text[i] !== '{') continue;
    const group = readDelimitedGroup(text, i);
    if (group) groups.push(group[0]);
  }
  return groups;
}

function isZeroTerm(term) {
  const head = ZERO_TERM_HEAD.exec(term);
  if (head) {
    const rest = term.slice(head[0].length).trim();
    if (rest === '' || !NOT_MULTIPLICATION.test(rest)) return true;
  }
  return evaluatesToZero(term);
}

/**
 * The top-level additive terms a response's value actually rests on — its
 * terms with the syntactic zeros dropped. A notation-reading predicate asks
 * its question of these rather than of the whole string, so decorative ink
 * cannot answer for a response that never uses it.
 *
 * Stripping every term leaves the response as written: `0\%` is a legitimate
 * percent answer and `0` a legitimate value, and a form check must never
 * reject a correct answer. Reads brace/paren depth through `splitTopLevelTerms`
 * (MathLive's `\left(`/`\right)` are already gone by way of `bareLatex`), and
 * a leading sign stays with the first term rather than opening an empty one.
 */
/**
 * Does one additive term write a multiplication out between factors? An
 * explicit `\cdot`/`\times`/`*` outside every group, two parenthesized groups
 * side by side (`(5x)(x)`), or a parenthesized group holding no sum next to
 * other ink (`5x(x)`, `(5x)x`) — a factor that could have been folded into
 * the monomial — or a parenthesized group raised to a power: the
 * special-products pattern step left unfinished, `(6x)^2-25` and
 * `(3x^2)^2-(4y^3)^2` for `36x^2-25` and `9x^4-16y^6` (Elementary Algebra
 * 6.4, September 27, 2026), and a binomial power `(x+5)^2` likewise. A
 * group holding a sum with no power (`x(x+5)`) is a binomial factor, not
 * this; a function's argument is not a factor; and the term's own leading
 * sign is not one either.
 */
function writesFactorProduct(term) {
  const text = term.trim().replace(/^[-+]\s*/, '');
  let depth = 0;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (char === '\\') {
      const command = text.slice(i).match(/^\\(?:[a-zA-Z]+|[\s\S])?/)[0];
      if (depth === 0 && /^\\(?:cdot|times)$/.test(command)) {
        // A lone numeral coefficient dotted onto a numeral-free monomial,
        // `6\cdot x`, has nothing left to fold — the dot is only notation
        // (the Prealgebra fixture `6\cdot x+48` stays correct). Anything else
        // written around the dot is a product still to be multiplied out.
        const coefficient = /^(?:\d+(?:\.\d+)?|\\[tdc]?frac\s*\{\s*\d+\s*\}\s*\{\s*\d+\s*\})\s*$/.test(text.slice(0, i));
        const rest = text.slice(i + command.length).replace(/\^\s*(?:\{[^{}]*\}|\S)/g, '');
        return !(coefficient && /^[\s\\a-zA-Z{}]+$/.test(rest) && !/\\(?:cdot|times|[tdc]?frac|sqrt)/.test(rest));
      }
      i += command.length - 1;
      continue;
    }
    if (char === '{' || char === '[') depth += 1;
    else if (char === '}' || char === ']') depth -= 1;
    else if (depth === 0 && char === '*') return true;
    else if (char === '(' && depth === 0) {
      const group = readDelimitedGroup(text, i);
      if (!group) return false;
      const [inner, after] = group;
      const rest = text.slice(after);
      // A function's argument, `\cos(6\theta)` or `\sin^2(x)`, is not a factor.
      if (/\\[a-zA-Z]+\s*(?:\^\s*(?:\{[^{}]*\}|\S))?\s*$/.test(text.slice(0, i))) {
        i = after - 1;
        continue;
      }
      if (/^\s*\(/.test(rest)) return true;
      if (/^\s*\^/.test(rest)) return true;
      const holdsSum = splitTopLevelTerms(inner.trim()).length > 1;
      if (!holdsSum && (i > 0 || rest.trim())) return true;
      i = after - 1;
    }
  }
  return false;
}

/**
 * The finished-writing rules `no-like-terms` holds a sum to, read off the
 * LaTeX because the engine folds every one of them away (Precalculus chapters
 * 5–6 re-review, October 4, 2026). `2\cdot2\tan(2x)`, `4\tan(2x)+0`,
 * `1\sin(x)+2` and `3\cos(x)+(-4)` graded `correct` against their finished
 * keys, as did `\frac{1}{4}(\frac{\pi}{2}-2)` and `\frac{\pi}{2\cdot4}-\frac12`
 * against `\frac{\pi}{8}-\frac12`:
 *
 * - a numeral product (writesNumeralProduct) — except a numeral times a
 *   numeral POWER, `5\cdot2^x`, the exponential model's coefficient;
 * - a written zero term beside the rest (`x-0`, `+0`);
 * - a coefficient of 1 on a letter, a radical or a function (`1x`,
 *   `-1\sin x`, `1\pi`);
 * - a sign on a parenthesized single term (`+(-4)`, writesSignedGroupTerm);
 * - a variable-free sum in parentheses multiplied by a numeral or a fraction
 *   standing before it (`\frac14(\frac{\pi}{2}-2)`, `2(1+\sqrt3)`) — the
 *   distribution of a number not yet done. A sum holding a letter
 *   (`\frac{\pi}{5}(x-1)`, a factored phase) is a factor a form may keep.
 */
/** The written argument of every trigonometric application, past a power on the name (`\\sin^2(…)`). */
function trigArguments(bare) {
  const found = [];
  for (const call of bare.matchAll(new RegExp(TRIG_NAME.source, 'g'))) {
    let at = call.index + call[0].length;
    while (bare[at] === ' ') at += 1;
    if (bare[at] === '^') at = readTexArgument(bare, at + 1)?.[1] ?? bare.length;
    const argument = readNotationArgument(bare, at);
    if (argument) found.push(argument[0]);
  }
  return found;
}
/** The trigonometric applications a parse holds (Sin, Arcsin, …), at any depth. */
const TRIG_OPERATORS = new Set(['Sin', 'Cos', 'Tan', 'Csc', 'Sec', 'Cot',
  'Arcsin', 'Arccos', 'Arctan', 'Arccsc', 'Arcsec', 'Arccot']);
function trigApplications(expr) {
  if (TRIG_OPERATORS.has(expr.operator)) return [expr];
  return (expr.ops ?? []).flatMap(trigApplications);
}
// A written multiplication by 1, either side: `\sin t\cdot1`, `1\times\sin t`.
const WRITES_TIMES_ONE = /(?:\\cdot|\\times|\*)\s*1(?![\d.])|(?<![\d.])1\s*(?:\\cdot|\\times|\*)/;
const COEFFICIENT_ONE = /(?:^|[+\-(,=])\s*1\s*(?=[a-zA-Z]|\\(?:sqrt|pi|ln|log|(?:arc)?(?:sin|cos|tan|csc|sec|cot)|theta|alpha|beta|phi)(?![a-zA-Z]))/;
const NUMERAL_PRODUCT_UNPOWERED = /\d\s*(?:\\cdot|\\times|\*)\s*\(?\s*-?\s*\d+(?:\.\d+)?(?![\d.]|\s*\^)/;
function writesUnfinishedTerms(bare) {
  // Read twice: as written, and with π read as a numeral, because an angular
  // frequency left as `2\pi\cdot3t`, `2\pi(3)t` or `2\pi\cdot\frac12t` splits
  // its numeral product with the π and passed against `6\pi t` and `\pi t`
  // (Precalculus chapters 7–8 re-review, October 5, 2026).
  for (const variant of [bare, bare.replace(/\\pi(?![a-zA-Z])/g, ' 1 ')]) {
    const text = variant.replace(NUMERAL_FRACTION, '1').replace(NUMERAL_FRACTION_ANY_BRACING, '1');
    if (NUMERAL_PRODUCT_UNPOWERED.test(text) || NUMERAL_GROUP_PRODUCT.test(text)) return true;
  }
  // …and a compound fraction is a division not yet done:
  // `5\cos(\frac{2\pi}{\frac13}t)` for `5\cos(6\pi t)` (same re-review).
  if (writesCompoundFraction(bare)) return true;
  if (writesNumeralTimesFraction(bare) || writesNumeralNumeralPower(bare)) return true;
  if (COEFFICIENT_ONE.test(bare) || writesSignedGroupTerm(bare)) return true;
  const terms = splitTopLevelTerms(bare).filter((term) => term.trim());
  // A term that writes a trigonometric function is zero only by its angle
  // (`i\sin180^\circ` in a polar form), which is no written zero: only a
  // literal zero coefficient counts there (Precalculus chapters 7–8 re-review).
  const zeroTerm = (body) => (TRIG_NAME.test(body) ? /^0(?![\d.])/.test(body) : isZeroTerm(body));
  if (terms.length > 1 && terms.some((term) => zeroTerm(term.trim().replace(/^[+-]\s*/, '')))) return true;
  for (let i = 0; i < bare.length; i += 1) {
    if (bare[i] === '\\') {
      i += bare.slice(i).match(/^\\(?:[a-zA-Z]+|[\s\S])?/)[0].length - 1;
      continue;
    }
    if (bare[i] !== '(') continue;
    const group = readDelimitedGroup(bare, i);
    if (!group) continue;
    const sum = splitTopLevelTerms(group[0]).filter((term) => term.trim()).length > 1;
    const variableFree = !/[a-zA-Z]/.test(group[0].replace(/\\[a-zA-Z]+/g, ' '));
    // A variable-free sum raised to a power is a square not yet multiplied
    // out: `\frac{(1-\sqrt3)^2}{-2}` passed against `\sqrt3-2` (Precalculus
    // chapters 7–8 re-review, October 5, 2026).
    if (sum && variableFree && /^\s*\^/.test(bare.slice(group[1]))) return true;
    const before = bare.slice(0, i).trimEnd();
    if (!/(?:\d|\})$/.test(before) || /(?:\^|_)\s*\{[^{}]*\}$/.test(before)) continue;
    // A function's power written without braces is its exponent, not a
    // coefficient: `\sin^2(x)` and `9\tan^2(\theta)` were refused as a
    // numeral times a group, where `\sin^{2}(x)` passed (Calculus Volume 2
    // 3.3, exercise 127, December 21, 2026).
    if (/\\[a-zA-Z]+\s*\^\s*\d$/.test(before)) continue;
    // One term in parentheses after a numeral or a fraction is a product not
    // yet carried out — `2(\frac{\sqrt2}{2})\cos31^\circ`,
    // `\frac14(\frac{1-\cos(4x)}{2})` (same re-review).
    // A powered group is a base, not a factor (`10(0.85)^t`).
    if (!sum && !/^\s*\^/.test(bare.slice(group[1]))) return true;
    if (sum && variableFree) return true;
  }
  return false;
}

/**
 * A numeral (or numeral fraction) multiplied by a fraction with a `\cdot`,
 * `\times` or `*` written between them, either side: `2\cdot\frac{\sqrt2}{2}`,
 * `\frac14\cdot\frac{1-\cos(4x)}{2}`, `\sin(2\cdot\frac{\pi}{4})`. The
 * numeral-product rule saw only numerals on both sides, so the product of a
 * number and a fraction holding a radical, π or a variable passed
 * `no-like-terms` and `single-trig-function` (Precalculus chapters 7–8
 * re-review, October 5, 2026). A numeral power after the dot (`\cdot2^x`) is
 * a model's base, as in writesUnfinishedTerms.
 */
// A function name's parenthesized argument, `\cos(4x)`, `\sin^2(x)`, `\ln(x)`.
const FUNCTION_ARGUMENT_GROUP = /\\[a-zA-Z]+\s*(?:\^\s*(?:\{[^{}]*\}|\S))?\s*\([^()]*\)/g;
const NUMERAL_FRACTION_ANY_BRACING = /\\[tdc]?frac\s*(?:\{\s*-?\s*\d+(?:\.\d+)?\s*\}|\d)\s*(?:\{\s*\d+(?:\.\d+)?\s*\}|\d)/g;
function writesNumeralTimesFraction(bare) {
  const text = bare.replace(NUMERAL_FRACTION_ANY_BRACING, '1');
  if (/(?:^|[^\w^_{])\d+(?:\.\d+)?\s*(?:\\cdot|\\times|\*)\s*\(?\s*-?\s*\\[tdc]?frac(?![a-zA-Z])/.test(text)) return true;
  for (const opener of text.matchAll(/\\[tdc]?frac(?![a-zA-Z])/g)) {
    const numerator = readTexArgument(text, opener.index + opener[0].length);
    const denominator = numerator && readTexArgument(text, numerator[1]);
    if (denominator && /^\s*\)?\s*(?:\\cdot|\\times|\*)\s*\(?\s*-?\s*\d+(?:\.\d+)?(?![\d.]|\s*\^)/.test(text.slice(denominator[1]))) return true;
  }
  return false;
}

// A numeral raised to a numeral power, `5^3`, `(-2)^{4}` — a power left to
// work out (`5^3(\cos135^\circ+i\sin135^\circ)` for the modulus 125). Ten
// is exempt: `\times10^{-3}` is scientific notation's own writing.
const NUMERAL_NUMERAL_POWER = /(?:^|[^\w\\}^_.])(\(\s*-?\s*\d+(?:\.\d+)?\s*\)|\d+(?:\.\d+)?)\s*\^\s*(?:\{\s*-?\s*\d+(?:\.\d+)?\s*\}|\d)/g;
const writesNumeralNumeralPower = (bare) => [...bare.matchAll(NUMERAL_NUMERAL_POWER)]
  .some((match) => match[1].replace(/[()\s]/g, '') !== '10');

/**
 * Does a top-level term consist of a sign and then one parenthesized single
 * term, nothing else — `+(-9i)`, `-(9i)`? Read on the whole writing, because
 * splitTopLevelTerms drops the sign that delimits a term.
 */
function writesSignedGroupTerm(bare) {
  let depth = 0;
  for (let i = 0; i < bare.length; i += 1) {
    const char = bare[i];
    if (char === '{' || char === '(') depth += 1;
    else if (char === '}' || char === ')') depth -= 1;
    if (depth !== 0 || (char !== '+' && char !== '-')) continue;
    const open = bare.slice(i + 1).match(/^\s*\(/);
    if (!open) continue;
    const group = readDelimitedGroup(bare, i + open[0].length);
    if (!group || !/^\s*(?:[+-]|$)/.test(bare.slice(group[1]))) continue;
    if (splitTopLevelTerms(group[0]).filter((piece) => piece.trim()).length === 1) return true;
  }
  return false;
}

/**
 * A parenthesized MONOMIAL with a numeral coefficient, raised to a power —
 * `(2x^4)^5`, `(3y)^2`: the Power of a Product step left undone. The retyped
 * prompt of Elementary Algebra 6.5's `\frac{(2x^4)^5}{(4x^3)^2(x^3)^5}` graded
 * correct under `single-fraction` (September 27, 2026), which already refused
 * the numeral power `\frac{1}{2^3y^3}`. A group holding a sum (`(x+1)^2`) is
 * a factor a simplified rational expression keeps, and is not this.
 */
function writesNumeralGroupPower(bare) {
  for (let i = 0; i < bare.length; i += 1) {
    if (bare[i] === '\\') { i += 1; continue; }
    if (bare[i] !== '(') continue;
    const group = readDelimitedGroup(bare, i);
    if (!group) return false;
    const [inner, after] = group;
    if (!/^\s*\^/.test(bare.slice(after))) continue;
    const monomial = splitTopLevelTerms(inner.trim().replace(/^[-+]\s*/, '')).length === 1;
    if (monomial && /\d/.test(inner.replace(/\^\s*(?:\{[^{}]*\}|\S)/g, ''))) return true;
  }
  return false;
}

/**
 * A parenthesized single term raised to a whole-number power, `(x^2)^7`,
 * `(-\frac12)^6`, `(3x)^2`: a power of a power or of a product left
 * unmerged, the step `single-term` exists to see done. A function's
 * argument (`\sin(x)^2`) is not this; a group holding a sum is a factor the
 * monomial parse already refuses, and a symbolic or fractional exponent
 * (`(0.85)^t`, `(4x)^{\frac13}`) is a base or a root, not a power to merge.
 */
function writesPoweredSingleTermGroup(bare) {
  for (let i = 0; i < bare.length; i += 1) {
    if (bare[i] === '\\') {
      i += bare.slice(i).match(/^\\(?:[a-zA-Z]+|[\s\S])?/)[0].length - 1;
      continue;
    }
    if (bare[i] !== '(') continue;
    const group = readDelimitedGroup(bare, i);
    if (!group) return false;
    if (/\\[a-zA-Z]+\s*(?:\^\s*(?:\{[^{}]*\}|\S))?\s*$/.test(bare.slice(0, i))) continue;
    if (!/^\s*\^\s*(?:\{\s*-?\s*\d+\s*\}|\d)/.test(bare.slice(group[1]))) continue;
    if (splitTopLevelTerms(group[0].trim().replace(/^[-+]\s*/, '')).filter((term) => term.trim()).length === 1) return true;
  }
  return false;
}

/**
 * Do two top-level terms each consist of one fraction over the same written
 * denominator, a denominator holding a letter? `\frac{x}{x^2-2}-\frac{4}{x^2-2}`
 * is `\frac{x-4}{x^2-2}` with its numerators not yet combined. A numeral
 * denominator is not this — `\frac{x}{2}+\frac{1}{2}` is a linear key's own
 * coefficient and constant — and the denominators are compared as written,
 * spacing aside.
 */
function writesSharedDenominator(bare) {
  const denominators = new Set();
  for (const term of splitTopLevelTerms(bare)) {
    const body = term.trim().replace(/^[+-]\s*/, '');
    const head = body.match(/^\\[tdc]?frac(?![a-zA-Z])/);
    if (!head) continue;
    const numerator = readTexArgument(body, head[0].length);
    const denominator = numerator && readTexArgument(body, numerator[1]);
    if (!denominator || body.slice(denominator[1]).trim()) continue;
    if (!/[a-zA-Z]/.test(denominator[0].replace(/\\[a-zA-Z]+/g, ' '))) continue;
    const written = denominator[0].replace(/\s+/g, '');
    if (denominators.has(written)) return true;
    denominators.add(written);
  }
  return false;
}

/** The indices of the radicals a term writes outside every radicand, `2` for a square root. */
function outerRadicalIndices(term) {
  const indices = [];
  let inside = -1;
  for (const opener of term.matchAll(/\\sqrt\s*(?:\[\s*(\d+)\s*\])?\s*\{/g)) {
    if (opener.index < inside) continue;
    indices.push(opener[1] ?? '2');
    inside = readDelimitedGroup(term, opener.index + opener[0].length - 1)?.[1] ?? term.length;
  }
  return indices;
}

function loadBearingTerms(bare) {
  const terms = splitTopLevelTerms(bare);
  const carrying = terms.filter((term) => !isZeroTerm(term));
  return carrying.length > 0 ? carrying : terms;
}

/* ---------------------------------------------------------------------------
 * Expression SHAPE — the reader the closed-world notation grammars are built on
 *
 * `rational-exponent`, `radical`, `summation` and the two `exact-*` tokens each
 * name ONE way of writing an answer whose value the prompt already prints. A
 * predicate that asks "does some term contain a `\sqrt`?" is a
 * substring-existence test, and a substring test over a value-preserving
 * language is unwinnable: `\sqrt1`, `\cdot 1^{1/2}`, `+\log 1`, `+\sqrt4-2` and
 * `^{2/2}` all add the ink without moving the value, and the reader who
 * blocklists `\sqrt4-2` is handed `\sqrt9-3` next. `loadBearingTerms` is not a
 * defence either — it knows exactly one adversary, a literal-zero numeral at
 * the head of a top-level additive term, so every multiplicative identity and
 * everything below the top level walks past it.
 *
 * Only a grammar that accepts a CLOSED set of writings and rejects everything
 * else terminates that game. formShape() is its reader — deliberately
 * syntactic, with no evaluation and no Compute Engine, because the whole point
 * is to see what the learner wrote rather than what it is worth:
 *
 *   Shape  := Term (('+' | '-') Term)*
 *   Term   := Factor+            (juxtaposition, `\cdot`, `\times`, `*`)
 *   Factor := Atom ('^' Exponent)?
 *   Atom   := number | symbol | (…) | {…} | \frac{…}{…} | \sqrt[n]{…}
 *           | \log/\ln argument | \sum_{…}^{…} body | \command
 *
 * It returns null for writing it cannot read as that grammar, and every caller
 * treats null as "not this form" — the safe direction for a shape check, which
 * must never accept ink it did not understand.
 *
 * `loadBearingTerms`/`isZeroTerm` stay for the tokens that still read a
 * response term by term (`percent`, `expanded`); the grammars below do not use
 * them, because a grammar that requires ONE term has nothing to strip.
 * ------------------------------------------------------------------------ */

/**
 * The balanced group opening at `openIndex` — `{…}` or `(…)` — as
 * [innerText, indexAfterClose], or null when it never closes. Escaped
 * characters (`\{`, and every command name's letters) are stepped over, so
 * `(\tfrac{2m}{3n})` closes on its own paren.
 */
function readDelimitedGroup(source, openIndex) {
  const open = source[openIndex];
  const close = open === '{' ? '}' : ')';
  let depth = 0;
  for (let i = openIndex; i < source.length; i += 1) {
    if (source[i] === '\\') {
      i += 1;
      continue;
    }
    if (source[i] === open) depth += 1;
    else if (source[i] === close) {
      depth -= 1;
      if (depth === 0) return [source.slice(openIndex + 1, i), i + 1];
    }
  }
  return null;
}

/**
 * One TeX argument at `start`: a braced group, a command name, or the single
 * token TeX otherwise takes. Returns [text, indexAfter] or null.
 */
function readTexArgument(source, start) {
  let i = start;
  while (source[i] === ' ') i += 1;
  if (i >= source.length) return null;
  if (source[i] === '{') {
    const group = readDelimitedGroup(source, i);
    return group ? [group[0], group[1]] : null;
  }
  if (source[i] === '\\') {
    // A command brings its OWN arguments, so the single "token" TeX takes
    // here is the whole atom: `x^\frac12` is x to the one-half, and reading
    // just the command name would leave the exponent as the unreadable
    // string `\frac` — rejecting a spelling TeX (and a paste) really produces.
    const atom = readShapeAtom(source, i);
    return atom ? [source.slice(i, atom.next), atom.next] : null;
  }
  return [source[i], i + 1];
}

/** A logarithm's or radical's written argument: a group, a numeral run, or one letter. */
function readNotationArgument(source, start) {
  let i = start;
  while (source[i] === ' ') i += 1;
  if (i >= source.length) return null;
  if (source[i] === '{' || source[i] === '(') {
    const group = readDelimitedGroup(source, i);
    return group ? [group[0], group[1]] : null;
  }
  // A fraction or radical brings its own arguments, so it is read whole:
  // `\ln\frac{1}{\sqrt2}` takes the fraction, where reading the command name
  // alone left `{1}{\sqrt2}` as two stray factors (Precalculus 4.6, October
  // 4, 2026).
  if (/^\\(?:[tdc]?frac|sqrt)(?![a-zA-Z])/.test(source.slice(i))) {
    const atom = readShapeAtom(source, i);
    return atom ? [source.slice(i, atom.next), atom.next] : null;
  }
  const token = source.slice(i).match(/^(?:\d+(?:\.\d+)?|[a-zA-Z]|\\[a-zA-Z]+)/);
  return token ? [token[0], i + token[0].length] : null;
}

/**
 * The VALUE of a written exponent, or null when it is not a numeral at all
 * (`^{n+1}` inside a summation body).
 *
 * Classification has to be by VALUE, never by spelling: `^{2/2}` and
 * `^{\frac{4}{2}}` are integers wearing a fraction bar, and the spelling-based
 * NON_INTEGER_EXPONENT reads them as the rational-exponent notation — which is
 * how a decimal approximation used to pass `exact` by writing `^{2/2}`.
 */
const EXPONENT_NUMERAL = String.raw`(?:\{\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*\}|(\d))`;
const EXPONENT_FRACTION = new RegExp(
  String.raw`^([+-]?)\\[tdc]?frac\s*${EXPONENT_NUMERAL}\s*${EXPONENT_NUMERAL}$`,
);
const PLAIN_NUMERAL = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/;

function exponentValue(written) {
  const text = String(written ?? '').replace(/\s+/g, '');
  const fraction = text.match(EXPONENT_FRACTION);
  if (fraction) {
    const numerator = Number(fraction[2] ?? fraction[3]);
    const denominator = Number(fraction[4] ?? fraction[5]);
    if (!denominator) return null;
    return (fraction[1] === '-' ? -1 : 1) * (numerator / denominator);
  }
  const ratio = text.match(/^([+-]?(?:\d+(?:\.\d+)?|\.\d+))\/([+-]?(?:\d+(?:\.\d+)?|\.\d+))$/);
  if (ratio) {
    const denominator = Number(ratio[2]);
    return denominator ? Number(ratio[1]) / denominator : null;
  }
  return PLAIN_NUMERAL.test(text) ? Number(text) : null;
}

/** One atom at `start`, or null. See the grammar in the banner above. */
function readShapeAtom(term, start) {
  let i = start;
  while (term[i] === ' ') i += 1;
  if (i >= term.length) return null;
  const char = term[i];
  if (char === '(' || char === '{') {
    const group = readDelimitedGroup(term, i);
    return group ? { atom: { kind: 'group', text: group[0] }, next: group[1] } : null;
  }
  const numeral = term.slice(i).match(/^(?:\d+(?:\.\d+)?|\.\d+)/);
  if (numeral) return { atom: { kind: 'number', text: numeral[0] }, next: i + numeral[0].length };
  if (/[a-zA-Z]/.test(char)) return { atom: { kind: 'symbol', text: char }, next: i + 1 };
  if (char !== '\\') return null; // an operator where a factor was expected
  const named = term.slice(i).match(/^\\([a-zA-Z]+)/);
  if (!named) return null; // `\%`, `\{` — not a factor
  const name = named[1];
  let after = i + named[0].length;
  if (/^[tdc]?frac$/.test(name)) {
    const numerator = readTexArgument(term, after);
    if (!numerator) return null;
    const denominator = readTexArgument(term, numerator[1]);
    if (!denominator) return null;
    return {
      atom: { kind: 'frac', numerator: numerator[0], denominator: denominator[0] },
      next: denominator[1],
    };
  }
  if (name === 'sqrt') {
    let index = null;
    const bracket = term.slice(after).match(/^\s*\[([^\]]*)\]/);
    if (bracket) {
      index = bracket[1];
      after += bracket[0].length;
    }
    const radicand = readNotationArgument(term, after);
    if (!radicand) return null;
    return { atom: { kind: 'sqrt', index, radicand: radicand[0] }, next: radicand[1] };
  }
  if (name === 'log' || name === 'ln') {
    let base = null;
    const subscript = term.slice(after).match(/^\s*_/);
    if (subscript) {
      const read = readTexArgument(term, after + subscript[0].length);
      if (!read) return null;
      base = read[0];
      after = read[1];
    }
    const argument = readNotationArgument(term, after);
    if (!argument) return null;
    return { atom: { kind: 'log', name, base, argument: argument[0] }, next: argument[1] };
  }
  if (name === 'sum') {
    // The bounds may be written in either order, and the BODY is everything
    // left in the term — a sigma binds to its right, so the shape has exactly
    // one factor however many symbols the body spells.
    let lower = null;
    let upper = null;
    for (let bound = 0; bound < 2; bound += 1) {
      const marker = term.slice(after).match(/^\s*([_^])/);
      if (!marker) break;
      const read = readTexArgument(term, after + marker[0].length);
      if (!read) return null;
      if (marker[1] === '_') lower = read[0];
      else upper = read[0];
      after = read[1];
    }
    return { atom: { kind: 'sum', lower, upper, body: term.slice(after) }, next: term.length };
  }
  return { atom: { kind: 'command', text: name }, next: after };
}

/** The top-level multiplicative factors of one term, or null when unreadable. */
function parseShapeFactors(term) {
  const factors = [];
  let i = 0;
  for (;;) {
    for (;;) {
      const before = i;
      while (term[i] === ' ') i += 1;
      if (term.startsWith('\\cdot', i)) i += '\\cdot'.length;
      else if (term.startsWith('\\times', i)) i += '\\times'.length;
      else if (term[i] === '*') i += 1;
      if (i === before) break;
    }
    if (i >= term.length) break;
    const read = readShapeAtom(term, i);
    if (!read) return null;
    i = read.next;
    let exponent = null;
    let afterAtom = i;
    while (term[afterAtom] === ' ') afterAtom += 1;
    if (term[afterAtom] === '^') {
      const written = readTexArgument(term, afterAtom + 1);
      if (!written) return null;
      exponent = written[0];
      i = written[1];
    }
    factors.push({ atom: read.atom, exponent });
  }
  return factors.length > 0 ? factors : null;
}

/** The whole response as terms of factors, or null when unreadable. */
function formShape(bare) {
  const terms = [];
  for (const written of splitTopLevelTerms(bare)) {
    const body = written.trim().replace(/^[+-]\s*/, '').trim();
    if (!body) return null;
    const factors = parseShapeFactors(body);
    if (!factors) return null;
    terms.push({ text: body, factors });
  }
  return terms.length > 0 ? { terms } : null;
}

const isIntegerLiteral = (text) => /^\s*\d+\s*$/.test(String(text ?? ''));

/** Any variable letter, with command names (`\tfrac`, `\pi`) dropped first. */
const hasVariableLetter = (text) => /[a-zA-Z]/.test(String(text ?? '').replace(/\\[a-zA-Z]+/g, ' '));

/**
 * An EXACT scalar multiplier: a positive integer, or a fraction of integers.
 * Never a decimal — a decimal coefficient is an approximation, which is the
 * one thing every token here exists to refuse — and never zero, because a zero
 * coefficient is the oldest decoration of all.
 */
function isExactScalarFactor(factor) {
  if (factor.exponent !== null) return false;
  if (factor.atom.kind === 'number') {
    return isIntegerLiteral(factor.atom.text) && Number(factor.atom.text) !== 0;
  }
  if (factor.atom.kind === 'frac') {
    return isIntegerLiteral(factor.atom.numerator) && isIntegerLiteral(factor.atom.denominator)
      && Number(factor.atom.numerator) !== 0 && Number(factor.atom.denominator) !== 0;
  }
  return false;
}

/** Commands a constant coefficient may spell; any other (`\theta`, `\sum`) is refused. */
const CONSTANT_COEFFICIENT_COMMANDS = new Set([
  'frac', 'dfrac', 'tfrac', 'sqrt', 'pi', 'ln', 'log', 'sin', 'cos', 'tan', 'cdot', 'times', 'left', 'right',
]);

/**
 * The coefficient written before a `\sum`: one or more factors that read as a
 * nonzero constant — numerals (decimals too), fractions, radicals, π and the
 * letter e, and nothing else. A free letter (the index or any variable), a
 * second sum, or an unreadable prefix is not a constant.
 */
function isConstantCoefficient(prefix) {
  const text = String(prefix ?? '').trim();
  if (!text || !parseShapeFactors(text)) return false;
  for (const [, name] of text.matchAll(/\\([a-zA-Z]+)/g)) {
    if (!CONSTANT_COEFFICIENT_COMMANDS.has(name)) return false;
  }
  if (/[a-df-zA-Z]/.test(text.replace(/\\[a-zA-Z]+/g, ' '))) return false;
  // A zero coefficient is the oldest decoration of all.
  return !/^[\s0.]+$/.test(text.replace(/\\(?:cdot|times)\s*$/, ''));
}

/**
 * The one factor a single-term response rests on: `coefficient? factor`, where
 * the coefficient — when written at all — is an exact scalar. Null for
 * anything else, which is every decoration that works by ADDING a factor
 * (`t^{1/2}\sqrt1`), adding a term (`t^{1/2}+\sqrt4-2`), or burying the
 * notation below a fraction bar (`\frac{2}{1^{1/2}}`).
 */
function singleCarryingFactor(bare) {
  const shape = formShape(bare);
  if (!shape || shape.terms.length !== 1) return null;
  const { factors } = shape.terms[0];
  if (factors.length > 2) return null;
  if (factors.length === 2 && !isExactScalarFactor(factors[0])) return null;
  return factors.at(-1);
}

/**
 * `\log 43`, `\ln 8`, `\log_2 x` — a logarithm of ONE numeral or variable,
 * whose value is not rational: `\log 100` is the 2 it evaluates to, left
 * unevaluated. Or of one finished numeral FRACTION — integer halves in lowest
 * terms, or a simplified numeral root over an integer or the reverse — the
 * source's own `\ln\left(\frac{1}{\sqrt2}\right)` and
 * `\frac12\ln\frac12` for $-\tfrac12\ln 2$ (Precalculus 4.6, October 4,
 * 2026); `\ln\frac{2}{4}` and `\log_2\frac18` are still work to do.
 */
function isLogarithmOfAnAtom(factor) {
  if (!factor || factor.exponent !== null || factor.atom.kind !== 'log') return false;
  const argument = factor.atom.argument.trim();
  const base = factor.atom.name === 'ln' ? 'e' : (factor.atom.base ?? '10').replace(/[{}\s]/g, '');
  if (/^[a-zA-Z]$/.test(argument)) return true;
  if (/^\d+$/.test(argument)) return !logEvaluatesRationally(base, argument);
  const fraction = loneFactor(argument);
  if (!fraction || fraction.exponent !== null || fraction.atom.kind !== 'frac') return false;
  const halves = [fraction.atom.numerator, fraction.atom.denominator].map(loneFactor);
  if (!halves.every((half) => half && half.exponent === null
    && (half.atom.kind === 'number' || half.atom.kind === 'sqrt') && isFinishedModelNumeral(half))) return false;
  if (halves.every((half) => half.atom.kind === 'number')) {
    const [top, bottom] = halves.map((half) => Number(half.atom.text));
    if (bottom === 1 || gcd(top, bottom) !== 1) return false;
    if (/^\d+$/.test(base) && Number(base) > 1) {
      const value = Math.log(top / bottom) / Math.log(Number(base));
      for (let q = 1; q <= 12; q += 1) if (Math.abs(value * q - Math.round(value * q)) < 1e-9) return false;
    }
  }
  return true;
}

/** A plain positive integer factor — the `+2` of `\ln 9+2`, the `2` of `\frac{\ln 5}{2}`. */
const isIntegerFactor = (factor) => factor !== undefined && factor.exponent === null
  && factor.atom.kind === 'number' && isIntegerLiteral(factor.atom.text);

/** Exactly one factor, read from a fraction half or a term body. */
function loneFactor(text) {
  const factors = parseShapeFactors(String(text ?? ''));
  return factors && factors.length === 1 ? factors[0] : null;
}

/** A decimal point between digits, or opening/closing a numeral — anywhere at all. */
const WRITES_A_DECIMAL = /\d\s*\.|\.\s*\d/;

/** Top-level terms, each keeping the sign written before it. */
function signedTopLevelTerms(text) {
  const terms = [];
  let depth = 0;
  let term = '';
  for (const char of text) {
    if (char === '{' || char === '(' || char === '[') depth += 1;
    else if (char === '}' || char === ')' || char === ']') depth -= 1;
    if (depth === 0 && (char === '+' || char === '-') && term.trim() && !/[+-]\s*$/.test(term)) {
      terms.push(term.trim());
      term = '';
    }
    term += char;
  }
  if (term.trim()) terms.push(term.trim());
  return terms;
}

/**
 * A minus sign left written against another on a fraction: a one-term
 * denominator with a minus (`\frac{-x-3}{-2}`, `\frac{5}{-2x}`), or a
 * numerator whose terms are all negative under a minus before the fraction or
 * over an all-negative denominator (`-\frac{-x-3}{2}`, `x-\frac{-3}{2}`).
 * The half-worked solve of x-2y=-3 for y passed `no-like-terms` against the
 * dependent-system key `(x,\frac{x+3}{2})` (Precalculus 9.1, October 6,
 * 2026). One sign is finished writing: `\frac{-x-3}{2}`, `-\frac{x+3}{2}`.
 */
function writesUnreducedFractionSign(bare) {
  const allNegative = (half) => {
    const terms = signedTopLevelTerms(half.trim());
    return terms.length > 0 && terms.every((term) => term.startsWith('-'));
  };
  for (const opener of bare.matchAll(/\\[tdc]?frac(?![a-zA-Z])/g)) {
    const numerator = readTexArgument(bare, opener.index + opener[0].length);
    const denominator = numerator && readTexArgument(bare, numerator[1]);
    if (!denominator) continue;
    const below = signedTopLevelTerms(denominator[0].trim());
    if (below.length === 1 && below[0].startsWith('-')) return true;
    if (allNegative(numerator[0])
      && (/-\s*$/.test(bare.slice(0, opener.index)) || allNegative(denominator[0]))) return true;
  }
  return false;
}

/**
 * A coefficient standing before a parenthesized sum with a factor it has in
 * common still uncancelled: `\frac13(6x+15)` (the 3 divides the sum's
 * content) and `6(\frac73x-2)` (the 6 shares the 3 of a fraction inside) are
 * `2x+5` and `14x-12` with the distribution left undone, and passed
 * `no-like-terms` against `(x,2x+5)` and `(x,2(7x-6))` (Precalculus 9.1,
 * October 6, 2026). A finished factored coefficient stays legal:
 * `2(7x-6)`, `\frac12(x+3)`, `3(\frac12x+1)`.
 */
function writesUncancelledCoefficient(bare) {
  for (const written of signedTopLevelTerms(bare)) {
    const factors = parseShapeFactors(written.replace(/^[+-]\s*/, ''));
    if (!factors || factors.length !== 2 || !isExactScalarFactor(factors[0])) continue;
    const group = factors[1];
    if (group.exponent !== null || group.atom.kind !== 'group' || splitTopLevelTerms(group.atom.text).filter((t) => t.trim()).length < 2) continue;
    const scalar = factors[0].atom;
    const top = scalar.kind === 'number' ? Number(scalar.text) : Number(scalar.numerator);
    const bottom = scalar.kind === 'number' ? 1 : Number(scalar.denominator);
    const content = integerContent(group.atom.text);
    if (bottom > 1 && Number.isInteger(content) && content > 0 && gcd(bottom, content) > 1) return true;
    for (const fraction of group.atom.text.matchAll(NUMERAL_FRACTION_ANY_BRACING)) {
      const opener = fraction[0].match(/^\\[tdc]?frac/)[0].length;
      const over = readTexArgument(fraction[0], opener);
      const under = over && Number(readTexArgument(fraction[0], over[1])?.[0].trim());
      if (top > 1 && Number.isInteger(under) && gcd(top, under) > 1) return true;
    }
  }
  return false;
}

/**
 * Is every numeral-coefficient fraction the response writes in lowest terms,
 * with integer halves? Read per top-level term, on each `\frac{A}{B}` outside
 * every group whose halves are both monomials: no decimal point in either
 * half, and reducedMonomialQuotient() — no shared variable, no common
 * integer factor. A half that is not a monomial (`\frac{3}{x-2}`) is a
 * rational-expression remainder, read only for a common integer content.
 *
 * Elementary Algebra 6.6's quotient-with-remainder keys (`3c+1-\frac{3}{2c}`,
 * declared `expanded distributed no-like-terms`) accepted the unreduced
 * `3c+1-\frac{9}{6c}`, the decimal `3c+1-\frac{1.5}{c}`, and the split but
 * undivided `\frac{18c^2}{6c}+\frac{6c}{6c}-\frac{9}{6c}` (September 27,
 * 2026): none of those tokens looked inside a term's fraction. Required under
 * `distributed` and `no-like-terms`, the tokens those asks declare.
 */
function termFractionsReduced(latex) {
  if (writesUnreducedFractionSign(bareLatex(latex))) return false;
  for (const term of splitTopLevelTerms(bareLatex(latex))) {
    let depth = 0;
    for (let i = 0; i < term.length; i += 1) {
      const char = term[i];
      if (char === '{' || char === '(') { depth += 1; continue; }
      if (char === '}' || char === ')') { depth -= 1; continue; }
      if (char !== '\\') continue;
      const command = term.slice(i).match(/^\\[tdc]?frac(?![a-zA-Z])/);
      if (!command) {
        i += (term.slice(i).match(/^\\(?:[a-zA-Z]+|[\s\S])?/)[0].length - 1);
        continue;
      }
      if (depth !== 0) continue;
      const numerator = readTexArgument(term, i + command[0].length);
      const denominator = numerator && readTexArgument(term, numerator[1]);
      if (!denominator) return true;
      // A bar over 1 is a division left written whatever stands over it:
      // `\frac{2\pi}{1}` graded `correct` against `2\pi` under `single-term`,
      // where the numeral `\frac{5}{1}` was already refused (Precalculus
      // chapters 5–6 re-review, October 4, 2026).
      if (denominator[0].trim() === '1') return false;
      const halves = [numerator[0], denominator[0]];
      const magnitudes = halves.map((half) => {
        try {
          const expr = parseLatex(preprocess(half));
          return expr.isValid ? monomialMagnitude(expr) : null;
        } catch {
          return null;
        }
      });
      if (magnitudes.every(Boolean)) {
        if (halves.some((half) => WRITES_A_DECIMAL.test(half))) return false;
        if (!reducedMonomialQuotient(magnitudes[0], magnitudes[1])) return false;
      } else {
        // A remainder over a polynomial divisor still has its integer content
        // cancelled: `4x^2-8x+15-\frac{156}{8x+10}` passed against
        // `4x^2-8x+15-\frac{78}{4x+5}` (Precalculus 3.5, October 4, 2026).
        // The contents are the gcds of each half's terms' integer contents;
        // a decimal point in either half is the same unfinished division
        // (`\frac{39}{2x+2.5}`), as it is over a monomial.
        if (halves.some((half) => WRITES_A_DECIMAL.test(half))) return false;
        // …and so is a fraction written inside either half, the divisor's
        // factored-out leading coefficient left in place:
        // `\frac{78}{4(x+\frac54)}` for `\frac{78}{4x+5}` (Precalculus 3.5,
        // October 4, 2026, round 2).
        if (halves.some((half) => /\\[tdc]?frac(?![a-zA-Z])/.test(half))) return false;
        const contents = halves.map(integerContent);
        if (contents.every(Number.isInteger) && gcd(contents[0], contents[1]) > 1) return false;
        // …and its polynomial factors cancelled: a partial-fraction term
        // split but not reduced, `\frac{6x-6}{(x-1)^2}` or `\frac{x-2}{(x-2)^2}`,
        // and the half-done `\frac{x^2+3x+2}{(x+2)(x^2+x+3)}` beside
        // `\frac{3}{x+2}`, passed `expanded no-like-terms` against their
        // decompositions (Precalculus 9.4, October 6, 2026). The polynomial
        // gcd fails open on a half it cannot read, as `reduced-fraction` does.
        const parsed = halves.map((half) => {
          try {
            const expr = parseLatex(preprocess(half));
            return expr.isValid ? expr : null;
          } catch {
            return null;
          }
        });
        if (parsed.every(Boolean) && !reducedPolynomialQuotient(parsed[0], parsed[1])) return false;
      }
      i = denominator[1] - 1;
    }
  }
  return true;
}

/**
 * Is every numeral fraction the response writes — at ANY depth, inside a
 * factor or an exponent's base — reduced: integer halves sharing no factor,
 * and no denominator of 1? A half that is not an integer numeral is not read.
 *
 * `factored` is a shape check, and a binomial square with its constant left
 * unreduced passed it: `(p-\frac{2}{12})^2` graded `correct` against the
 * completed square `(p-\frac{1}{6})^2` (Elementary Algebra 10.2, September
 * 27, 2026), while no other token could refuse it — `reduced-fraction`
 * rejects the key itself, which is no fraction. A factor's numeral work is
 * part of writing it factored, so `factored` (and `factored-completely`,
 * which requires `factored`) requires it finished.
 */
function numeralFractionsReduced(latex) {
  const text = bareLatex(latex);
  for (let i = 0; i < text.length; i += 1) {
    if (text[i] !== '\\') continue;
    const command = text.slice(i).match(/^\\[tdc]?frac(?![a-zA-Z])/);
    if (!command) {
      i += text.slice(i).match(/^\\(?:[a-zA-Z]+|[\s\S])?/)[0].length - 1;
      continue;
    }
    const numerator = readTexArgument(text, i + command[0].length);
    const denominator = numerator && readTexArgument(text, numerator[1]);
    if (!denominator) return true;
    const [top, bottom] = [numerator[0].trim(), denominator[0].trim()];
    // A numeral fraction over or under another is a division left written:
    // `(p+\frac{\frac{1}{4}}{2})^2`, the "half of ¼" line, for `(p+\frac18)^2`
    // (Intermediate Algebra 9.2, October 3, 2026).
    if ([top, bottom].some((half) => /\\[tdc]?frac(?![a-zA-Z])/.test(half))
      && [top, bottom].every(writesOnlyNumerals)) return false;
    if (/^[+-]?\d+$/.test(top) && /^\d+$/.test(bottom)) {
      const [a, b] = [Math.abs(Number(top)), Number(bottom)];
      if (b === 1 || (a !== 0 && gcd(a, b) !== 1)) return false;
    }
    i += command[0].length - 1;
  }
  return true;
}

/**
 * Is every parenthesized sum the response writes finished — expanded, with
 * like terms combined? A pattern applied but not simplified keeps the value
 * and the product shape, so `factored-completely` passed the substitution
 * left in place (`(x-5+2)(x-5+4)` for `(x-3)(x-1)`, `(3x+1-3)^2` for
 * `(3x-2)^2`), a cube pattern's factors unsquared (`(x+3)(x^2-3x+3^2)`,
 * `(2x-3y)((2x)^2+2x\cdot3y+(3y)^2)`), and `(y+1-3y)(…)` (Intermediate
 * Algebra 6.2–6.4, October 3, 2026). Simplifying inside the parentheses is
 * the step those sections end on, so `factored` requires it, as it requires
 * `numeralFractionsReduced`. A group that is one term (`(3y)`, `(-2)`) is
 * not read.
 */
function factorSumsFinished(latex) {
  const text = bareLatex(latex);
  for (let i = 0; i < text.length; i += 1) {
    if (text[i] !== '(') continue;
    let depth = 0;
    let end = -1;
    for (let j = i; j < text.length; j += 1) {
      if (text[j] === '(') depth += 1;
      else if (text[j] === ')') {
        depth -= 1;
        if (depth === 0) { end = j; break; }
      }
    }
    if (end < 0) return true;
    const inner = text.slice(i + 1, end);
    const terms = splitTopLevelTerms(inner).filter((term) => term.trim());
    if (terms.length > 1
      && !(FORM_PREDICATES.expanded(inner) && FORM_PREDICATES['no-like-terms'](inner))) return false;
    // A signed term added in parentheses is a sign left unreduced:
    // `(a+(-10))^2` for `(a-10)^2` (Intermediate Algebra 9.2, October 3,
    // 2026). The leading term may be grouped (`((-3)+x)` reads as written).
    if (terms.slice(1).some((term) => /^\(\s*[+-][^()]*\)$/.test(term.trim()))) return false;
  }
  return true;
}

/** Writing that is numerals only: no letter outside `\frac`/`\cdot`/`\times`. */
const writesOnlyNumerals = (text) => /\d/.test(text)
  && !/[a-zA-Z]/.test(text.replace(/\\(?:[tdc]?frac|cdot|times)(?![a-zA-Z])/g, ' '));

/**
 * One finished numeral, in the sense `lowest-terms` enforces: a decimal, or a
 * fraction or mixed number with integer halves sharing no factor and its
 * sign reduced (at most one minus, never in the denominator).
 */
function isFinishedNumeral(text) {
  const bare = bareLatex(text);
  if (asDecimal(bare) !== null) return true;
  const fraction = asFraction(bare) ?? asMixedNumber(bare);
  if (!fraction) return false;
  if (fraction.negativeDenominator || fraction.signs > 1) return false;
  return gcd(fraction.numerator, fraction.denominator) === 1;
}

/**
 * One unsigned, nonzero, finished numeral FACTOR of an exponential model — its
 * coefficient, its base, or a constant term — read off a formShape() factor:
 * a decimal or integer, a fraction of integers in lowest terms over a
 * denominator other than 1, or a simplified root of an integer (the source's
 * own `\sqrt{2}(\sqrt{2})^x`), optionally in parentheses. Never a power, a
 * logarithm, a sign inside a group, or a fraction holding anything else:
 * `\frac{750}{125}`, `\sqrt[3]{125}`, `125^{\frac13}` and `\frac{\ln 0.5}{30}`
 * are arithmetic still to do.
 */
function isFinishedModelNumeral(factor) {
  if (!factor || factor.exponent !== null) return false;
  const { atom } = factor;
  if (atom.kind === 'number') return Number(atom.text) !== 0;
  if (atom.kind === 'frac') {
    if (!isIntegerLiteral(atom.numerator) || !isIntegerLiteral(atom.denominator)) return false;
    const [top, bottom] = [Number(atom.numerator), Number(atom.denominator)];
    return top !== 0 && bottom > 1 && gcd(top, bottom) === 1;
  }
  if (atom.kind === 'sqrt') {
    const index = atom.index === null ? 2 : Number(atom.index);
    if (atom.index !== null && !isIntegerLiteral(atom.index)) return false;
    if (!(index >= 2) || !isIntegerLiteral(atom.radicand)) return false;
    const radicand = Number(atom.radicand);
    if (radicand < 2 || !Number.isSafeInteger(radicand)) return false;
    for (let root = 2; root ** index <= radicand; root += 1) {
      if (radicand % root ** index === 0) return false;
    }
    return true;
  }
  if (atom.kind === 'group') return isFinishedModelNumeral(loneFactor(atom.text));
  return false;
}

/**
 * An EXACT continuous rate, the value of `\frac{\ln 2}{3}`, `(\ln 0.5)` or
 * `\ln(0.5)` as written in a model's exponent, or null: one natural
 * logarithm of a finished positive numeral other than 1, alone or over an
 * integer of at least 2. "Keep $k$ exact" asks for exactly this, so the key
 * `A_0e^{\frac{\ln2}{3}t}` is a finished model (Precalculus 4.7, October 4,
 * 2026); a decimal written in for the logarithm (`\frac{0.6931}{3}`) or a
 * slash (`\ln2/3`) is not this shape.
 */
function exactLogRate(text) {
  // `\frac{\ln 125}{3}` is `\ln 5` with the root left to take — the
  // `6\cdot125^{x/3}` of base e: a divided logarithm is finished only when
  // the argument is no perfect power of the divisor's degree.
  const rootIsRational = (written, degree) => {
    const call = written.match(/^\\ln(?:\((.+)\)|\{(.+)\}|(.+))$/);
    const argument = call && (call[1] ?? call[2] ?? call[3]);
    const fraction = argument && asFraction(argument);
    const decimal = !fraction && argument && /^\d*\.?\d+$/.test(argument.trim()) ? argument.trim() : null;
    const places = decimal ? (decimal.split('.')[1] ?? '').length : 0;
    const halves = fraction ? [fraction.numerator, fraction.denominator]
      : decimal ? [Math.round(Number(decimal) * 10 ** places), 10 ** places] : null;
    const common = halves ? gcd(halves[0], halves[1]) : 1;
    return halves !== null && halves.map((half) => half / common).every((half) => Math.round(half ** (1 / degree)) ** degree === half);
  };
  const logValue = (written) => {
    const call = written.match(/^\\ln(?:\((.+)\)|\{(.+)\}|(.+))$/);
    const argument = call && (call[1] ?? call[2] ?? call[3]);
    if (!argument || !isFinishedNumeral(argument) || /^[+-]/.test(argument.trim())) return null;
    const fraction = asFraction(argument);
    const value = fraction ? fraction.numerator / fraction.denominator : Number(bareLatex(argument));
    return value > 0 && value !== 1 ? Math.log(value) : null;
  };
  const quotient = text.match(/^\\[tdc]?frac\{(\\ln[^{}]*(?:\{[^{}]*\})?[^{}]*)\}(?:\{(\d+)\}|(\d))$/);
  if (quotient) {
    const divisor = Number(quotient[2] ?? quotient[3]);
    const value = logValue(quotient[1]);
    return value !== null && divisor >= 2 && !rootIsRational(quotient[1], divisor) ? value / divisor : null;
  }
  const grouped = text.match(/^\((\\ln.*)\)$/);
  if (grouped) return logValue(grouped[1]);
  // `\frac{1}{3}\ln(2)`, the unit fraction written before the logarithm
  // (Precalculus chapter 4 re-review, round 2, October 4, 2026).
  const scaled = text.match(/^\\[tdc]?frac(?:\{1\}|1)(?:\{(\d+)\}|(\d))(\\ln.*)$/);
  if (scaled) {
    const divisor = Number(scaled[1] ?? scaled[2]);
    const value = logValue(scaled[3]);
    return value !== null && divisor >= 2 && !rootIsRational(scaled[3], divisor) ? value / divisor : null;
  }
  return /^\\ln[({]/.test(text) ? logValue(text) : null;
}

/**
 * An exponent over $e$ written as an exact logarithm rate and its variable in
 * ANY order — `x\ln5`, `x\ln(5)`, `t\frac{\ln2}{3}`, `\frac{t\ln2}{3}`,
 * `\frac{1}{3}\ln(2)t` — as the rate's value, or null. The one variable
 * (and a `\cdot`/`\times` beside it) is taken out and the rest must be an
 * exactLogRate; a rate written with the variable last, `(\ln5)x`, was the
 * only order read, so the others graded `form` against keys they equal
 * (Precalculus chapter 4 re-review, round 2, October 4, 2026). With the
 * variable out of the way, a bare `\ln5` is unambiguous as the rate.
 */
function exactLogRateAnyOrder(text) {
  if (!/\\ln(?![a-zA-Z])/.test(text)) return null;
  const letters = [];
  for (let i = 0; i < text.length; i += 1) {
    if (text[i] === '\\') {
      i += (text.slice(i).match(/^\\[a-zA-Z]*/)[0].length || 1) - 1;
      continue;
    }
    if (/[a-zA-Z]/.test(text[i])) letters.push(i);
  }
  if (letters.length !== 1 || text[letters[0]] === 'e') return null;
  const at = letters[0];
  const before = text.slice(0, at).replace(/(?:\\cdot|\\times|\*)$/, '');
  const after = text.slice(at + 1).replace(/^(?:\\cdot|\\times|\*)/, '');
  if (before !== text.slice(0, at) && after !== text.slice(at + 1)) return null;
  const rest = `${before}${after}`;
  if (!rest) return null;
  return exactLogRate(rest) ?? (/^\\ln[^({]/.test(rest) ? exactLogRate(`\\ln(${rest.slice(3)})`) : null);
}

/**
 * The rate a finished exponential model's exponent multiplies its variable
 * by, as `{ value, places }` (places null for an exact rate), or null when
 * the exponent is not finished. The exponent is the variable (any letter but
 * `e`) times an optional finished rate: a decimal (`0.5x`, `-0.0231t`,
 * `(-0.3038)x`), a decimal in scientific notation (`-8.7\times10^{-9}t`), a
 * lowest-terms fraction (`\frac{1}{3}x`, `\frac{t}{20}`, `t/20`,
 * `\frac{2x}{3}`), or — over $e$ only — an exact logarithm rate
 * (exactLogRate). Never other arithmetic: `e^{(\ln5)\cdot1x}`,
 * `e^{\frac{0.693}{30}t}`, `5^{-(-x)}`.
 */
function modelExponentRate(written, natural) {
  let text = String(written ?? '').replace(/\s+/g, '');
  let sign = 1;
  if (text.startsWith('-')) { sign = -1; text = text.slice(1); }
  if (/^[a-df-zA-Z]$/.test(text)) return { value: sign, places: null };
  const quotient = text.match(/^\\[tdc]?frac(?:\{(?<top>\d*)[a-df-zA-Z]\}|[a-df-zA-Z])(?:\{(?<bottom>\d+)\}|(?<digit>\d))$/)
    ?? text.match(/^(?<top>\d*)[a-df-zA-Z]\/(?<bottom>\d+)$/);
  if (quotient) {
    const { top, bottom, digit } = quotient.groups;
    const [a, b] = [Number(top || 1), Number(bottom ?? digit)];
    return a !== 0 && b >= 2 && gcd(a, b) === 1 ? { value: sign * a / b, places: null } : null;
  }
  const exact = natural ? exactLogRateAnyOrder(text) : null;
  if (exact !== null) return { value: sign * exact, places: null };
  const product = text.match(/^(.+?)(?:\\cdot|\\times|\*)?[a-df-zA-Z]$/);
  if (!product) return null;
  let rate = product[1];
  const grouped = rate.match(/^\((.*)\)$/);
  if (grouped) {
    rate = grouped[1];
    if (rate.startsWith('-')) {
      if (sign < 0) return null;
      sign = -1;
      rate = rate.slice(1);
    }
  }
  if (/^[+-]/.test(rate)) return null;
  // A written rate of 1 is the step left in place: `5^{1x}`,
  // `1.25^{-1\cdot x}` (Precalculus 4.2, October 4, 2026).
  if (asDecimal(rate) !== null) {
    return Number(rate) === 0 || Number(rate) === 1 ? null
      : { value: sign * Number(rate), places: (rate.split('.')[1] ?? '').length };
  }
  const scientific = asScientific(rate);
  if (scientific !== null) {
    const { coefficient, exponent } = scientific;
    return coefficient >= 1 && coefficient < 10
      ? { value: sign * Number(`${coefficient}e${exponent}`), places: null } : null;
  }
  const fraction = asFraction(rate);
  return fraction !== null && fraction.signs === 0 && fraction.numerator !== 0
    && fraction.denominator > 1 && gcd(fraction.numerator, fraction.denominator) === 1
    ? { value: sign * fraction.numerator / fraction.denominator, places: null } : null;
}

/**
 * Is a numeral base raised to `rate` a power still to take? Over a numeral
 * base the exponent is the variable alone or its negative (`4(3)^{-x}`); any
 * other multiple is finished only when the base to that multiple is
 * irrational (`2^{t/3}`, `2^{0.5x}`). A rational one is the power left
 * untaken: `6\cdot125^{x/3}` for `6(5)^x`, `4^{x/2}` for `2^x`,
 * `1.5^{2x}` for `2.25^x` (Precalculus chapter 4 re-review, October 4, 2026).
 */
function untakenPower(base, rate) {
  if (Math.abs(rate) === 1) return false;
  const power = base ** Math.abs(rate);
  if (!Number.isFinite(power)) return true;
  for (let denominator = 1; denominator <= 10000; denominator += 1) {
    const scaled = power * denominator;
    if (Math.abs(scaled - Math.round(scaled)) <= 1e-9 * Math.max(1, scaled)) return true;
  }
  return false;
}

/**
 * An exponential model read off the writing (the `exponential-model` grammar
 * documented at its predicate), or null: the parts the rounding comparison
 * pairs up — the model term's sign, its coefficient and base factors, whether
 * the base is $e$, the written exponent, and the constant term with its sign.
 */
const INITIAL_VALUE_SYMBOL = /(?<![\\a-zA-Z])[a-zA-Z]_(?:\{\s*0\s*\}|0)(?![0-9])/;

function readExponentialModel(latex) {
  let bare = stripWrittenLabel(bareLatex(latex));
  const label = bare.match(LEADING_VARIABLE_LABEL);
  if (label) bare = bare.slice(label[0].length);
  // An initial-value symbol, `A_0`/`P_{0}`, is the coefficient of a model
  // left general ("a function that gives the amount remaining"): read as one
  // opaque factor, the shape parser having no subscripts.
  bare = bareLatex(bare).replace(INITIAL_VALUE_SYMBOL, '\\initialvalue ');
  if (bare.includes('=')) return null;
  const shape = formShape(bare);
  if (!shape || shape.terms.length > 2) return null;
  // splitTopLevelTerms() drops the sign that splits two terms, so the signs
  // are read here: the leading one, then each top-level `+`/`-` after a term.
  const signs = [bare.startsWith('-')];
  for (let i = 0, depth = 0, seen = false; i < bare.length; i += 1) {
    const char = bare[i];
    if (char === '{' || char === '(') depth += 1;
    else if (char === '}' || char === ')') depth -= 1;
    if (depth === 0 && (char === '+' || char === '-') && seen) signs.push(char === '-');
    if (depth === 0 && (char === '+' || char === '-')) seen = false;
    else if (char.trim()) seen = true;
  }
  const isConstant = (term) => term.factors.length === 1 && isFinishedModelNumeral(term.factors[0]);
  const at = shape.terms.findIndex((term) => !isConstant(term));
  if (at === -1 || shape.terms.some((term, i) => i !== at && !isConstant(term))) return null;
  const factors = shape.terms[at].factors.map((factor) => {
    if (factor.atom.kind !== 'group' || factor.exponent !== null) return factor;
    const inner = loneFactor(factor.atom.text);
    return inner && inner.exponent !== null ? inner : factor;
  });
  const powers = factors.filter((factor) => factor.exponent !== null);
  if (factors.length > 2 || powers.length !== 1) return null;
  const coefficient = factors.find((factor) => factor.exponent === null) ?? null;
  const initialValue = coefficient?.atom.kind === 'command' && coefficient.atom.text === 'initialvalue';
  if (coefficient && !initialValue && !isFinishedModelNumeral(coefficient)) return null;
  // A written coefficient of 1 is the substitution left in place:
  // `-1\cdot10^x+7` for `-10^x+7` (Precalculus 4.2, October 4, 2026).
  if (coefficient && !initialValue && modelNumeralValue(coefficient).value === 1) return null;
  const [{ atom, exponent }] = powers;
  const natural = (atom.kind === 'symbol' || atom.kind === 'group') && atom.text.trim() === 'e';
  if (!natural && !isFinishedModelNumeral({ atom, exponent: null })) return null;
  const rate = modelExponentRate(exponent, natural);
  if (rate === null) return null;
  if (!natural && untakenPower(modelNumeralValue({ atom, exponent: null }).value, rate.value)) return null;
  const constantAt = shape.terms.length === 2 ? 1 - at : -1;
  return {
    negative: signs[at],
    coefficient,
    base: natural ? null : { atom, exponent: null },
    exponent,
    constant: constantAt === -1 ? null : { negative: signs[constantAt], factor: shape.terms[constantAt].factors[0] },
  };
}

/**
 * A finished model numeral's value, and how many decimal places it is
 * written to — null places for an exact one (a fraction, a root, an
 * implicit 1).
 */
function modelNumeralValue(factor) {
  if (factor === null) return { value: 1, places: null };
  const { atom } = factor;
  // An initial-value symbol pairs only with itself (overPreciseModel).
  if (atom.kind === 'command') return { value: Number.NaN, places: null, symbol: true };
  if (atom.kind === 'number') return { value: Number(atom.text), places: (atom.text.split('.')[1] ?? '').length };
  if (atom.kind === 'frac') return { value: Number(atom.numerator) / Number(atom.denominator), places: null };
  if (atom.kind === 'sqrt') return { value: Number(atom.radicand) ** (1 / Number(atom.index ?? 2)), places: null };
  return modelNumeralValue(loneFactor(atom.text));
}

/**
 * Is `studentRaw` the key's exponential model with its decimals carried
 * further than the key rounds them? A regression ask prints "round to four
 * decimal places", and the value check (1e-9) marked
 * `522.8858598(1.196452561)^x` `incorrect` against `522.8859(1.1965)^x`
 * (Precalculus 4.8, October 4, 2026) — the right model, under-rounded.
 * Every part is paired by role: the same signs, the same kind of base, and
 * each decimal of the key matched by a response decimal written to at least
 * as many places that rounds to it; an exact part must be the key's value.
 * An integer part of a key that rounds anything is rounded too ("round $a$
 * to the nearest whole number", `18\cdot1.025^x`).
 * The verdict this feeds is `form`, never `correct`.
 */
function overPreciseModel(studentRaw, answerRaw) {
  const [student, key] = [studentRaw, answerRaw].map(readExponentialModel);
  if (!student || !key || student.negative !== key.negative) return false;
  if ((student.base === null) !== (key.base === null)) return false;
  if ((student.constant === null) !== (key.constant === null)) return false;
  if (student.constant && student.constant.negative !== key.constant.negative) return false;
  const pairs = [
    [student.coefficient, key.coefficient].map(modelNumeralValue),
    [[student, student.exponent], [key, key.exponent]].map(([model, exponent]) => modelExponentRate(exponent, model.base === null)),
  ];
  if (key.base) pairs.push([student.base, key.base].map(modelNumeralValue));
  if (key.constant) pairs.push([student.constant.factor, key.constant.factor].map(modelNumeralValue));
  // Only a key written with a decimal is a rounded model: `6(5)^x` and
  // `-10^x+7` are exact, and `6.0001(5)^x` is just wrong.
  if (!pairs.some(([, theirs]) => theirs.places > 0)) return false;
  let carried = false;
  for (const [mine, theirs] of pairs) {
    if (mine.symbol || theirs.symbol) {
      if (!(mine.symbol && theirs.symbol)) return false;
      continue;
    }
    if (theirs.places === null || mine.places === null) {
      if (Math.abs(mine.value - theirs.value) > SAMPLE_TOLERANCE * Math.max(1, Math.abs(theirs.value))) return false;
      continue;
    }
    if (mine.places < theirs.places || mine.value.toFixed(theirs.places) !== theirs.value.toFixed(theirs.places)) return false;
    if (mine.places > theirs.places) carried = true;
  }
  return carried;
}

/**
 * Is every number a LINE's writing states finished — nothing a learner can
 * still work out? The line forms read their shape off the parse, which has
 * already evaluated `\frac{-3-1}{1-(-2)}` to $-\tfrac43$, `(2+1)` to 3 and
 * `\frac{4}{-3}` to $-\tfrac43$, so the slope formula typed unworked graded
 * `correct` under `slope-intercept-form` and `point-slope-form`
 * (Intermediate Algebra 3.3, September 28, 2026). Read off the writing, at
 * any depth:
 *   - a fraction half written in numerals alone is one integer, and the
 *     denominator carries no sign (`\frac{1+9}{3}`, `\frac{4}{-3}`,
 *     `\frac{-4}{-3}` fail; `\frac{-4}{3}` passes, as under `lowest-terms`),
 *     and a minus before a fraction whose numerator is negative is two signs
 *     for one (`-\frac{-4}{3}`);
 *   - a parenthesized group written in numerals alone is one finished
 *     numeral (`(2+1)x`, `\frac{1}{1-(-2)}` fail; `(-3)` passes — the point
 *     in `y-(-3)` and `(x-(-2))` is the book's own substitution step);
 *   - a sum holding a letter — the whole response, each group, each
 *     fraction half — writes at most one numeral term (`(x-3+1)`,
 *     `y+1+2`).
 * With `signs`, a sign directly before a parenthesized signed numeral is
 * sign work left undone too (`2x-(-3)`, `2x+(-3)`) — slope-intercept form
 * only: point-slope form's `y-(-3)` is the formula with the point
 * substituted, the shape the ask names.
 */
function lineNumeralsFinished(latex, { signs = false } = {}) {
  const text = bareLatex(latex);
  const oneNumeralTerm = (sum) => splitTopLevelTerms(sum)
    .filter((term) => term.trim() && writesOnlyNumerals(term)).length <= 1;
  if (!text.split(/=|<|>|\\[lg]eq?(?![a-zA-Z])|\\ne(?![a-zA-Z])/).every(oneNumeralTerm)) return false;
  for (let i = 0; i < text.length; i += 1) {
    if (text[i] === '(') {
      let depth = 0;
      let close = -1;
      for (let j = i; j < text.length; j += 1) {
        if (text[j] === '(') depth += 1;
        else if (text[j] === ')') {
          depth -= 1;
          if (depth === 0) { close = j; break; }
        }
      }
      if (close === -1) return true;
      const content = text.slice(i + 1, close);
      if (writesOnlyNumerals(content)) {
        if (!isFinishedNumeral(content)) return false;
        if (signs && /[+-]\s*$/.test(text.slice(0, i)) && /^\s*[+-]/.test(content)) return false;
      } else if (!oneNumeralTerm(content)) {
        return false;
      }
      continue;
    }
    if (text[i] !== '\\') continue;
    const command = text.slice(i).match(/^\\[tdc]?frac(?![a-zA-Z])/);
    if (!command) {
      i += text.slice(i).match(/^\\(?:[a-zA-Z]+|[\s\S])?/)[0].length - 1;
      continue;
    }
    const numerator = readTexArgument(text, i + command[0].length);
    const denominator = numerator && readTexArgument(text, numerator[1]);
    if (!denominator) return true;
    const [top, bottom] = [numerator[0].trim(), denominator[0].trim()];
    if (writesOnlyNumerals(top) ? !/^[+-]?\d+$/.test(top) : !oneNumeralTerm(top)) return false;
    if (writesOnlyNumerals(bottom) ? !/^\d+$/.test(bottom) : !oneNumeralTerm(bottom)) return false;
    if (top.startsWith('-') && /-\s*$/.test(text.slice(0, i))) return false;
    i += command[0].length - 1;
  }
  return true;
}

/**
 * One additive term of a radical expression, read factor by factor off the
 * writing (the engine folds `\frac{6\sqrt2}{4}` and `\sqrt3\sqrt5` before any
 * parse could show them). Returns
 *   numerals  — how many numeral factors the term writes (a numeric
 *               `\frac{3}{2}` coefficient counts as one);
 *   indices   — the root index of every radical written at the term's own
 *               level;
 *   fractions — each `\frac`'s two halves, read at their own level later;
 *   nested    — each group holding a sum, likewise;
 *   content   — the term's integer content: the product of its numerals and
 *               of its groups' contents, or null when a factor's content is
 *               not an integer the writing states (a decimal, a fraction).
 * A parenthesized factor holding ONE term is the same product, so it is read
 * into the term (`2(3\sqrt2)` writes two numerals, `\sqrt3(\sqrt5)` two
 * radicals). Anything unrecognised — a letter, `|u|`, a command — counts as
 * content 1: underestimating content can only let a fraction pass, never
 * refuse one. null when the writing cannot be read at all.
 */
function readRadicalTerm(term) {
  const read = {
    numerals: 0, indices: [], fractions: [], nested: [], content: 1, letters: new Map(), unmerged: false,
  };
  const times = (content) => {
    read.content = read.content === null || content === null ? null : read.content * content;
  };
  let i = 0;
  while (i < term.length) {
    const rest = term.slice(i);
    const char = term[i];
    const numeral = rest.match(/^(?:\d+(?:\.\d+)?|\.\d+)/);
    if (numeral) {
      read.numerals += 1;
      times(numeral[0].includes('.') ? null : Number(numeral[0]));
      i += numeral[0].length;
      continue;
    }
    if (char === '^' || char === '_') {
      const argument = readTexArgument(term, i + 1);
      i = argument ? argument[1] : term.length;
      continue;
    }
    const radical = rest.match(/^\\sqrt\s*(?:\[\s*([^\]]*?)\s*\])?/);
    if (radical) {
      const radicand = readTexArgument(term, i + radical[0].length);
      if (!radicand) return null;
      read.indices.push(radical[1] || '2');
      i = radicand[1];
      continue;
    }
    const fraction = rest.match(/^\\[tdc]?frac(?![a-zA-Z])/);
    if (fraction) {
      const numerator = readTexArgument(term, i + fraction[0].length);
      const denominator = numerator && readTexArgument(term, numerator[1]);
      if (!denominator) return null;
      const halves = [numerator[0], denominator[0]];
      if (halves.every((half) => /^\s*[+-]?\s*\d+\s*$/.test(half))) read.numerals += 1;
      read.fractions.push(halves);
      times(null);
      i = denominator[1];
      continue;
    }
    if (char === '(' || char === '{') {
      const group = readDelimitedGroup(term, i);
      if (!group) return null;
      i = group[1];
      const single = splitTopLevelTerms(group[0]).filter((piece) => piece.trim()).length === 1;
      // A powered group is read inside, at its own level. Powering ONE term
      // is a power of a power or of a product left unmerged — `(z^3)^2` for
      // `z^6`; a powered SUM is a product still to expand, which the
      // top-level rules and `expanded` own.
      if (/^\s*\^/.test(term.slice(i))) {
        if (single) read.unmerged = true;
        read.nested.push(group[0]);
        continue;
      }
      if (single) {
        const inner = readRadicalTerm(group[0]);
        if (!inner) return null;
        read.numerals += inner.numerals;
        read.indices.push(...inner.indices);
        read.fractions.push(...inner.fractions);
        read.nested.push(...inner.nested);
        for (const [letter, count] of inner.letters) read.letters.set(letter, (read.letters.get(letter) ?? 0) + count);
        read.unmerged ||= inner.unmerged;
        times(inner.content);
      } else {
        read.nested.push(group[0]);
        times(integerContent(group[0]));
      }
      continue;
    }
    if (char === '|') {
      const close = term.indexOf('|', i + 1);
      i = close === -1 ? term.length : close + 1;
      continue;
    }
    if (/[a-zA-Z]/.test(char)) {
      read.letters.set(char, (read.letters.get(char) ?? 0) + 1);
      i += 1;
      continue;
    }
    // A function's argument is no factor of the term: the 4 in `\cos(4x)`
    // was read as integer content, so `\frac{\cos(4x)}{8}` was "unreduced"
    // and `\frac18-\frac{\cos(4x)}{8}` failed `no-like-terms` (Precalculus
    // chapters 5–6 re-review, round 2, October 4, 2026). The name, a power
    // or base on it, and its argument are stepped over whole.
    const call = rest.match(new RegExp(`^(?:${TRIG_NAME.source}|${LOG_NAME.source})`));
    if (call) {
      let at = i + call[0].length;
      while (term[at] === ' ') at += 1;
      while (term[at] === '^' || term[at] === '_') at = readTexArgument(term, at + 1)?.[1] ?? term.length;
      i = readNotationArgument(term, at)?.[1] ?? term.length;
      continue;
    }
    const command = rest.match(/^\\(?:[a-zA-Z]+|[\s\S])?/);
    i += command ? command[0].length : 1;
  }
  return read;
}

/**
 * Every radical a term writes, anywhere in it, as `index|radicand` with the
 * radicand's spaces removed — the radical part of a variable-free term.
 */
function writtenRadicals(term) {
  const radicals = [];
  for (const opener of term.matchAll(/\\sqrt\s*(?:\[\s*([^\]]*?)\s*\])?/g)) {
    const radicand = readTexArgument(term, opener.index + opener[0].length);
    if (radicand) radicals.push(`${opener[1] || '2'}|${radicand[0].replace(/\s+/g, '')}`);
  }
  return radicals.sort();
}

/**
 * The like-term signature of a VARIABLE-FREE term — `rational` for a plain
 * number (`3`, `\frac{3}{4}`), else its written radicals (`2|2` for
 * `2\sqrt2` and `\frac{\sqrt2}{2}` alike) — or null for a term that holds a
 * variable, whose likeness the engine's parse decides.
 */
function numericTermSignature(term) {
  if (/[a-zA-Z]/.test(term.replace(/\\[a-zA-Z]+/g, ' '))) return null;
  return writtenRadicals(term).join('*') || 'rational';
}

/**
 * The integer content of a written sum — the gcd of its terms' contents
 * (readRadicalTerm) — or null when some term's content cannot be read. The
 * sign never counts: `-\sqrt3` has content 1, `4+2\sqrt5` content 2.
 */
function integerContent(text) {
  let content = 0;
  for (const term of splitTopLevelTerms(text)) {
    if (!term.trim()) continue;
    const read = readRadicalTerm(term);
    if (!read || read.content === null) return null;
    content = gcd(content, read.content);
  }
  return content;
}

/**
 * Does a radical expression leave numeric work written out — at the top level
 * AND inside every fraction half and every sum-valued group, since a
 * rationalized key keeps its work below a fraction bar? Three defects, each
 * value-equal to its simplified form (Elementary Algebra 9, September 27,
 * 2026):
 *   - a fraction whose numerator's integer content shares a factor with its
 *     denominator's: `\frac{6\sqrt2}{4}`, `\frac{2\sqrt3}{6}`, and
 *     `\frac{4+2\sqrt5}{2}` — the printed prompt of a "simplify" ask — or a
 *     fraction over 1, the division by nothing left written;
 *   - two same-index radicals multiplied in one term, the Product Property
 *     left unapplied: `\frac{\sqrt3\sqrt5}{5}` for `\frac{\sqrt{15}}{5}`;
 *   - two numerals multiplied in one term (`2\sqrt2\cdot3` for `6\sqrt2`,
 *     `3\cdot5` for 15, `4\cdot2x` for `8x`), a variable written twice in
 *     one term (`z^3z^3` for `z^6`), or a powered single-term group
 *     (`(z^3)^2`) — the monomial and bare-number keys of 9.1–9.8 declare
 *     `simplified-radical` alone. A bare numeral power (`3^2`, `12^{-15}`)
 *     stays legal: the token's integer-exponent contract predates this;
 *   - two variable-free like terms side by side: `3+4` for 7, and
 *     `\frac{2\sqrt3+\sqrt3}{4}` below a bar the top-level like-radicals
 *     scan cannot see.
 * A sign in a numerator is never a defect (`\frac{-\sqrt3}{3}` =
 * `-\frac{\sqrt3}{3}`) — one in a one-term denominator is — and a term or
 * half the reader cannot state an integer content for fails open.
 */
function radicalWritingDefect(text) {
  const numericTerms = new Set();
  for (const term of splitTopLevelTerms(text)) {
    if (!term.trim()) continue;
    const signature = numericTermSignature(term);
    if (signature !== null) {
      if (numericTerms.has(signature)) return true;
      numericTerms.add(signature);
    }
    const read = readRadicalTerm(term);
    if (!read) continue;
    if (read.numerals > 1 || read.unmerged) return true;
    if ([...read.letters.values()].some((count) => count > 1)) return true;
    if (read.indices.length > new Set(read.indices).size) return true;
    for (const [numerator, denominator] of read.fractions) {
      if (/^\s*[+-]?\s*1\s*$/.test(denominator)) return true;
      const top = integerContent(numerator);
      const bottom = integerContent(denominator);
      if (top !== null && bottom !== null && gcd(top, bottom) > 1) return true;
      // The same reduction for a VARIABLE factor, and the sign: a letter
      // written outside every radical in both one-term halves still cancels
      // (`\frac{2x\sqrt{5x}}{x^2}` for `\frac{2\sqrt{5x}}{x}`), and a minus
      // standing in a one-term denominator is sign work left undone
      // (`\frac{3(1+\sqrt5)}{-4}`). Both graded `correct` (Intermediate
      // Algebra 8.5, October 3, 2026). A letter under a radical is not a
      // factor of the half, and a sum's letters are not read at all.
      const single = [numerator, denominator].map((half) => {
        const terms = splitTopLevelTerms(half).filter((piece) => piece.trim());
        return terms.length === 1 ? readRadicalTerm(terms[0]) : null;
      });
      if (single[1] && /^\s*-/.test(denominator)) return true;
      if (single.every(Boolean) && [...single[0].letters.keys()].some((letter) => single[1].letters.has(letter))) {
        return true;
      }
      if (radicalWritingDefect(numerator) || radicalWritingDefect(denominator)) return true;
    }
    if (read.nested.some(radicalWritingDefect)) return true;
  }
  return false;
}

/**
 * Does the writing divide by a quotient or divide a quotient — a compound
 * fraction left unworked? `\frac{2\pi}{\frac13}`, `\frac{2\pi}{1/3}`,
 * `2\pi\div\frac13` and `2\pi/(1/3)` — the period formula 2π/|B| half done —
 * graded `correct` against `6\pi` under `single-term`, and
 * `\frac{2\sqrt3}{\frac12}` against `4\sqrt3` under `simplified-radical`,
 * where `2\pi\cdot3` was already refused (Precalculus chapters 5–6 re-review,
 * October 4, 2026). Two readings: a division bar (`\frac`, `/`, `\div`)
 * inside either half of a `\frac`, or a `/` or `\div` in a top-level term
 * that writes a second bar (`\frac{\pi}{3}/2`). Exponents are stepped over —
 * a rational exponent's bar is no fraction bar of the expression — and a sum
 * of fractions (`\frac{\sqrt3}{2}+\frac12i`) is one bar per term.
 */
const DIVISION_BAR = /\\[tdc]?frac(?![a-zA-Z])|\\div(?![a-zA-Z])|\//g;
function writesCompoundFraction(latex) {
  const text = withoutExponents(bareLatex(latex));
  for (const opener of text.matchAll(/\\[tdc]?frac(?![a-zA-Z])/g)) {
    const numerator = readTexArgument(text, opener.index + opener[0].length);
    const denominator = numerator && readTexArgument(text, numerator[1]);
    if (denominator && [numerator[0], denominator[0]].some((half) => (half.match(DIVISION_BAR) ?? []).length)) return true;
  }
  return splitTopLevelTerms(text).some((term) => {
    const bars = term.match(DIVISION_BAR) ?? [];
    return bars.length > 1 && bars.some((bar) => !bar.includes('frac'));
  });
}

/**
 * Does the writing put a trigonometric application under a division — in a
 * `\frac`'s denominator, after a `/` or `\div`, or in a group raised to a
 * negative power (`(\cos t)^{-1}`; `\cos^{-1}t` is the inverse function and
 * is not read)? `single-trig-function` reads it (Precalculus chapters 5–6
 * re-review, October 4, 2026).
 */
const TRIG_NAME = /\\(?:arc)?(?:sin|cos|tan|csc|sec|cot)(?![a-zA-Z])/;
function writesTrigInDenominator(latex) {
  const text = bareLatex(latex);
  for (const opener of text.matchAll(/\\[tdc]?frac(?![a-zA-Z])/g)) {
    const numerator = readTexArgument(text, opener.index + opener[0].length);
    const denominator = numerator && readTexArgument(text, numerator[1]);
    if (denominator && TRIG_NAME.test(denominator[0])) return true;
  }
  if (/(?:\/|\\div(?![a-zA-Z]))\s*[({]?\s*[-+]?\s*[\d.]*\s*\\(?:arc)?(?:sin|cos|tan|csc|sec|cot)(?![a-zA-Z])/.test(text)) return true;
  return /\([^()]*\\(?:arc)?(?:sin|cos|tan|csc|sec|cot)(?![a-zA-Z])[^()]*\)\s*\^\s*\{?\s*-/.test(text);
}

/**
 * Does a radicand leave numeric work written? radicalWritingDefect() reads
 * a radical's surroundings and steps over its radicand, so a fraction under
 * the radical went unread: `\sqrt{\frac{2x-10}{6}}` passed `simplified-radical`
 * against `\sqrt{\frac{x-5}{3}}`, and `\sqrt[3]{\frac{V}{\frac43\pi}}` against
 * `\sqrt[3]{\frac{3V}{4\pi}}` (Precalculus 3.8, October 4, 2026). The same
 * defects are read inside it — content across the bar, a bar over 1, two
 * numerals in one term — and so is a fraction written inside a fraction's
 * half, the compound fraction the inverse-function solve leaves, a decimal
 * (`\sqrt{\frac{0.25V}{\pi}}`), and a written zero term.
 */
function radicandWritingDefect(radicand) {
  if (WRITES_A_DECIMAL.test(radicand)) return true;
  const terms = splitTopLevelTerms(radicand).filter((term) => term.trim());
  if (terms.length > 1 && terms.some((term) => isZeroTerm(term.trim().replace(/^[+-]\s*/, '')))) return true;
  for (const opener of radicand.matchAll(/\\[tdc]?frac(?![a-zA-Z])/g)) {
    const numerator = readTexArgument(radicand, opener.index + opener[0].length);
    const denominator = numerator && readTexArgument(radicand, numerator[1]);
    if (!denominator) continue;
    if ([numerator[0], denominator[0]].some((half) => /\\[tdc]?frac(?![a-zA-Z])/.test(half))) return true;
  }
  return radicalWritingDefect(radicand);
}

/**
 * Is a written numeral-fraction exponent in lowest terms? `x^{\frac{2}{4}}`
 * is `x^{\frac12}` with the exponent left unreduced — value-equal, so only
 * the writing can refuse it. An exponent that is not a numeral fraction has
 * nothing to reduce.
 */
function exponentInLowestTerms(written) {
  const text = String(written ?? '').replace(/\s+/g, '');
  const fraction = text.match(EXPONENT_FRACTION);
  const ratio = text.match(/^[+-]?(\d+)\/[+-]?(\d+)$/);
  const halves = fraction ? [fraction[2] ?? fraction[3], fraction[4] ?? fraction[5]]
    : ratio ? [ratio[1], ratio[2]] : null;
  if (!halves || !halves.every((half) => /^[+-]?\d+$/.test(half))) return true;
  return gcd(Math.abs(Number(halves[0])), Math.abs(Number(halves[1]))) === 1;
}

/**
 * The radical factors of a number literal's MathJSON, one signature each:
 * `["Multiply",2,["Sqrt",2]]` → `Sqrt(2)`. A rational literal has none, so
 * every plain number shares the empty radical part; a complex literal is
 * marked imaginary, so it is never mistaken for a plain number.
 */
function radicalParts(json) {
  const parts = [];
  const visit = (node) => {
    if (!Array.isArray(node)) return;
    if (node[0] === 'Sqrt' || node[0] === 'Root') {
      parts.push(`${node[0]}(${JSON.stringify(node.slice(1))})`);
      return;
    }
    node.slice(1).forEach(visit);
  };
  visit(json);
  if (Array.isArray(json) && json[0] === 'Complex') parts.push('ImaginaryUnit');
  return parts;
}

/**
 * Does the writing carry an exponent fraction left unfinished — not in lowest
 * terms (`x^{2/4}`), or a whole number wearing a fraction bar (`x^{6/3}`,
 * `\frac{1}{z^{6/3}}`)? The engine folds both before a parse could show them,
 * so `single-term` and `single-fraction` passed them against `x^{1/2}`,
 * `x^2` and `\frac{1}{z^2}` (Elementary Algebra 9.8, September 27, 2026).
 * `single-power` and `rational-exponent` already refuse both by their own
 * grammar; `reduced-fraction` did by refusing every `/`, and asks this since
 * a rational exponent's bar stopped counting as a fraction bar.
 */
//
// …nor one written as numeral arithmetic: `x^{\frac34\cdot\frac23}` for
// `x^{1/2}`, `n^{2\cdot\frac12}` for `n` — the Power Property applied but its
// product left unmultiplied. EXPONENT_ARITHMETIC reads only brace-free
// integer operands, so an exponent fraction's own braces hid the product from
// `single-term` and `single-fraction` (Intermediate Algebra 8.3, October 3,
// 2026). A numerals-only exponent that is not ONE number is work left undone.
function writesUnreducedExponent(bare) {
  for (const caret of bare.matchAll(/\^/g)) {
    const argument = readTexArgument(bare, caret.index + 1);
    if (!argument) continue;
    const written = argument[0].replace(/\s+/g, '');
    const value = exponentValue(written);
    if (value === null && writesOnlyNumerals(written)) return true;
    const isFraction = EXPONENT_FRACTION.test(written) || /^[+-]?\d+\/[+-]?\d+$/.test(written);
    if (!isFraction || value === null) continue;
    if (Number.isInteger(value) || !exponentInLowestTerms(written)) return true;
  }
  return false;
}

/**
 * Does the writing leave a root of a numeral perfect power unevaluated —
 * `\sqrt{25}` for 5, `\sqrt[3]{8}`, `\sqrt{1}`? The engine folds it, so
 * `single-fraction` passed `\frac{\sqrt{25}n}{m^{1/4}}` against
 * `\frac{5n}{m^{1/4}}` (Intermediate Algebra 8.3, October 3, 2026). Only an
 * integer radicand is read: `\sqrt{2}` is a finished radical.
 */
function writesPerfectNumeralRoot(bare) {
  for (const opener of bare.matchAll(/\\sqrt\s*(?:\[\s*(\d+)\s*\])?/g)) {
    const radicand = readTexArgument(bare, opener.index + opener[0].length);
    if (!radicand || !/^\s*\d+\s*$/.test(radicand[0])) continue;
    const [value, index] = [Number(radicand[0]), Number(opener[1] ?? 2)];
    const root = Math.round(value ** (1 / index));
    if (root ** index === value) return true;
  }
  return false;
}

/**
 * The degree of `e` in the variable `v`, or null when it is not a polynomial
 * the walk can read (a quotient by a non-numeral, a non-integer power).
 */
function polynomialDegree(e, v) {
  if (e.isNumberLiteral) return 0;
  if (e.symbol) return e.symbol === v ? 1 : 0;
  if (e.operator === 'Negate') return polynomialDegree(e.ops[0], v);
  if (e.operator === 'Add' || e.operator === 'Subtract') {
    const degrees = e.ops.map((op) => polynomialDegree(op, v));
    return degrees.includes(null) ? null : Math.max(...degrees);
  }
  if (e.operator === 'Multiply') {
    const degrees = e.ops.map((op) => polynomialDegree(op, v));
    return degrees.includes(null) ? null : degrees.reduce((a, b) => a + b, 0);
  }
  if (e.operator === 'Power' && Number.isInteger(e.ops[1].re) && e.ops[1].re >= 0) {
    const base = polynomialDegree(e.ops[0], v);
    return base === null ? null : base * e.ops[1].re;
  }
  if (e.operator === 'Divide' && e.ops[1].isNumberLiteral) return polynomialDegree(e.ops[0], v);
  return null;
}

/** A sum's term that is a polynomial quotient whose numerator's degree reaches its denominator's. */
function improperFractionTerm(term) {
  const e = term.operator === 'Negate' ? term.ops[0] : term;
  if (e.operator !== 'Divide' || e.ops[1].isNumberLiteral) return false;
  const free = [...new Set(e.ops[1].freeVariables ?? [])];
  if (free.length !== 1) return false;
  const top = polynomialDegree(e.ops[0], free[0]);
  const bottom = polynomialDegree(e.ops[1], free[0]);
  return top !== null && bottom !== null && bottom >= 1 && top >= bottom;
}

const FORM_PREDICATES = {
  fraction: (latex) => asFraction(latex) !== null,
  // A COUNT: digits only, no decimal point. "How many significant figures
  // does the conversion factor justify?" is keyed 2, and under `decimal` the
  // stem's own "2.0 L" retyped is the same value in a decimal's shape —
  // graded correct (Chemistry 2e 1.6, the pilot). A count has no tenths to
  // write, so the point itself is what this refuses; every member of a list
  // of counts is held to it, as under `decimal`.
  'whole-number': (latex) => {
    const whole = (text) => /^[+-]?\d+$/.test(stripGroupingCommas(bareLatex(text)));
    if (whole(latex)) return true;
    const members = splitTopLevelCommas(stripGroupingCommas(bareLatex(latex)));
    return members.length >= 2 && members.every(whole);
  },
  // An ordered pair keyed with numbers — "(-1,-6)" — is a decimal in each
  // coordinate: `(-1,2(-1)-4)` is the substitution left unworked.
  decimal: (latex) => {
    if (asDecimal(latex) !== null) return true;
    // bareLatex has already stripped the pair's enclosing parentheses.
    const members = splitTopLevelCommas(stripGroupingCommas(bareLatex(latex)));
    return members.length >= 2 && members.every((member) => asDecimal(member) !== null);
  },
  // "Enter the percent, including the % sign": value grading reads 62% and
  // 0.62 as the same number, so the shape IS the exercise.
  //
  // A trailing `\%` is not enough on its own — `1.85+0\%` ends in one while
  // saying 1.85 — so the response has to BE a percent: one load-bearing term,
  // ending in the sign, on a plain numeric head (an integer or decimal, or
  // the fraction or mixed number a percent is sometimes written with). That
  // also refuses `1.85\cdot100\%`, the same decimal wearing a conversion.
  percent: (latex) => {
    const terms = loadBearingTerms(bareLatex(latex));
    if (terms.length !== 1) return false;
    const head = terms[0].trim().match(/^([\s\S]*?)\\%$/);
    if (!head) return false;
    const value = head[1].trim();
    return asDecimal(value) !== null || asFraction(value) !== null
      || asMixedNumber(value) !== null;
  },
  // "Write $\sqrt[3]{p}$ with a rational exponent": the value is unchanged by
  // design, so the only thing to grade is the writing — and it is graded as a
  // WHOLE, because "some term carries a `^`" is answerable by any decoration
  // that costs nothing (`2^1`, `2x^0`, `2\cdot1^{1/2}`, `\frac{2}{1^{1/2}}`
  // and `2(1+\frac{0}{7}x^{1/2})` all graded correct against a key of 2).
  //
  //   response := exact-scalar-coefficient? base^rational
  //
  // One term, one carrying factor, an exponent that is a non-integer BY VALUE
  // (so `^{2/2}` is the integer 1 it evaluates to, not the fraction it is
  // spelled as), and a base that is a variable or a group holding one. The
  // variable requirement is what refuses `2\cdot1^{1/2}`: a numeral base under
  // a fractional exponent is arithmetic, not the conversion asked for. All 9
  // corpus fields convert a radical over a variable, and verify-section grades
  // every authored answer under its own answerForm — so a future numeric-base
  // field fails at authoring time rather than silently.
  //
  // A `\sqrt` anywhere still disqualifies, decorative or not: dropping ink may
  // only ever take evidence away, never a prohibition.
  'rational-exponent': (latex) => {
    const bare = bareLatex(latex);
    if (/\\sqrt/.test(bare)) return false;
    const factor = singleCarryingFactor(bare);
    if (!factor || factor.exponent === null) return false;
    const value = exponentValue(factor.exponent);
    if (value === null || Number.isInteger(value)) return false;
    // `x^{\frac{2}{4}}` is `x^{\frac12}` with the exponent left unreduced
    // (Elementary Algebra 9.8, September 27, 2026).
    if (!exponentInLowestTerms(factor.exponent)) return false;
    // A decimal exponent (`x^{2.5}`) is not the fraction the token names, and
    // a powered group that writes a power of its own is the Power Property
    // left unapplied — the retyped prompt `(32x^{\frac13})^{\frac35}` for
    // `8x^{1/5}`; nor may the exponent be arithmetic (writesUnreducedExponent)
    // (Intermediate Algebra 8.3, October 3, 2026). A group holding a sum
    // (`(x^2+1)^{\frac12}`) has nothing to merge and still passes.
    if (/\./.test(factor.exponent) || writesUnreducedExponent(bare)) return false;
    if (factor.atom.kind === 'symbol') return true;
    if (factor.atom.kind === 'group' && /\^/.test(factor.atom.text)
      && splitTopLevelTerms(factor.atom.text).filter((term) => term.trim()).length === 1) return false;
    return factor.atom.kind === 'group' && hasVariableLetter(factor.atom.text);
  },
  // The mirror-image conversion ("Write $t^{1/2}$ as a radical expression"),
  // read the same closed way:
  //
  //   response := exact-scalar-coefficient? \sqrt[n]{radicand}
  //
  // One term, one carrying factor, that factor a radical with no exponent of
  // its own, an integer index ≥ 2 when one is written, and a radicand holding
  // a variable — the conversion is always FROM a rational-exponent expression
  // over a variable, so a numeral radicand is decoration (`t^{1/2}\sqrt1`,
  // `t^{1/2}\cdot\frac{\sqrt2}{\sqrt2}`, `t^{1/2}+\sqrt4-2`) rather than the
  // answer.
  //
  // The token now says "the response IS a radical expression", not "a radical
  // appears somewhere in it". Exact radical VALUES — `1+\sqrt2`, `\sqrt{130}`
  // — are a different concept and belong to `simplified-radical` and
  // `exact-radical`; no corpus field keys them here.
  radical: (latex) => {
    const factor = singleCarryingFactor(bareLatex(latex));
    if (!factor || factor.exponent !== null || factor.atom.kind !== 'sqrt') return false;
    const { index, radicand } = factor.atom;
    if (index !== null && !(isIntegerLiteral(index) && Number(index) >= 2)) return false;
    // The radicand's numeric work is finished: `\sqrt{\frac{3V}{12\pi}}` and
    // `\sqrt{\frac{V}{\frac13\pi\cdot12}}` passed against the source's
    // `\sqrt{\frac{V}{4\pi}}` (Precalculus 3.8, October 4, 2026) — a key that
    // `simplified-radical` refuses for the square 4 the source leaves in its
    // denominator, so the token that keys it reads the radicand itself.
    return hasVariableLetter(radicand) && !radicandWritingDefect(radicand);
  },
  // "Solve $7^x=43$. Enter the exact answer": the exercise prints the decimal
  // approximation in its own feedback, and that approximation is value-equal
  // within the grader's tolerance, so the shape IS the exercise.
  //
  // A NEGATIVE ask ("not an approximation") can only be graded as an
  // ACCEPT-LIST of exact constructions. The single generic `exact` token this
  // replaces was the opposite — "does any term carry a command name or a
  // fractional-looking exponent?" — which a retyped decimal answers by holding
  // `\sqrt1`, `+\log 1`, `+\sqrt0`, `+\sqrt4-2`, `\cdot x^0`,
  // `\cdot\frac{\log 7}{\log 7}` or `^{2/2}`. No blocklist closes that: every
  // patch has a next spelling. So the ask is split into the two constructions
  // the corpus actually keys, each read as a closed grammar.
  //
  //   response := log-term ('+' | '-' integer)?
  //   log-term := integer? ( logcall | \frac{logcall}{logcall|integer} )
  //   logcall  := (\log|\ln) integer-or-variable
  //
  // …and no decimal point anywhere in the response. That last rule is what
  // refuses the whole `2.0794415416798357…` family in one stroke, whatever is
  // stapled to it: the decimal is still written, so the response still says
  // it. It also retires the calculator-`e` special case the old token needed
  // — `2.0794415416798357e0` carries a decimal point, and a decimal-free
  // `2e0` is not a logarithm construction at all.
  'exact-log': (latex) => {
    const bare = bareLatex(latex);
    if (WRITES_A_DECIMAL.test(bare)) return false;
    const shape = formShape(bare);
    if (!shape || shape.terms.length > 2) return false;
    // `\ln 9+2` — a plain integer is the only company a logarithm may keep,
    // on either side: term order is no part of exactness, and `2+\ln 9` (the
    // order a learner who moves the 2 last writes it in) graded `form`
    // against the key `\ln 9+2` (Intermediate Algebra 10.5, October 3, 2026).
    const leadingInteger = shape.terms.length === 2 && shape.terms[0].factors.length === 1
      && isIntegerFactor(shape.terms[0].factors[0]);
    if (shape.terms.length === 2) {
      const company = shape.terms[leadingInteger ? 0 : 1].factors;
      if (company.length !== 1 || !isIntegerFactor(company[0])) return false;
      // …never a written zero: `\ln\frac{1}{\sqrt2}+0` is the term alone.
      if (Number(company[0].atom.text) === 0) return false;
    }
    const factors = shape.terms[leadingInteger ? 1 : 0].factors;
    if (factors.length > 2) return false;
    if (factors.length === 2 && !isExactScalarFactor(factors[0])) return false;
    const carrying = factors.at(-1);
    if (isLogarithmOfAnAtom(carrying)) return true;
    if (carrying.exponent !== null || carrying.atom.kind !== 'frac') return false;
    // The minus may be written on the numerator's logarithm,
    // `\frac{-\ln 2}{2}` for $-\tfrac12\ln 2$ — once: not with a sign on
    // the term as well (Precalculus 4.6, October 4, 2026). A minus in the
    // denominator stays unreduced sign work.
    const signedTerm = splitTopLevelTerms(bare)[leadingInteger ? 1 : 0].trim().startsWith('-');
    const signedNumerator = /^\s*-/.test(carrying.atom.numerator);
    if (signedNumerator && signedTerm) return false;
    const numerator = loneFactor(carrying.atom.numerator.replace(/^\s*-/, ''));
    const denominator = loneFactor(carrying.atom.denominator);
    if (!isLogarithmOfAnAtom(numerator) || !denominator) return false;
    return isLogarithmOfAnAtom(denominator) || isIntegerFactor(denominator);
  },
  // The other half of the same ask, where the exact answer is a radical
  // ("Use the Distance Formula … Enter the exact distance in simplest radical
  // form", keyed $\sqrt{130}$):
  //
  //   response := exact-scalar-coefficient? \sqrt[n]{radicand}
  //
  // with no decimal point anywhere, AND simplified — the radical rules are
  // reused rather than restated, so "exact" and "simplified" can never drift
  // apart for the same writing.
  //
  // `simplified-radical` ALONE cannot serve this ask, which is why the token
  // exists: that predicate passes any response with no radical to inspect, so
  // the retyped calculator readout `\frac{1140175425099138}{100000000000000}`
  // — the same approximation wearing a fraction bar — sails straight through
  // it. Requiring the radical is what refuses that, and `130^{\frac12}` with
  // it: exact, but not the simplest radical form the exercise asks for.
  'exact-radical': (latex) => {
    const bare = bareLatex(latex);
    if (WRITES_A_DECIMAL.test(bare)) return false;
    const factor = singleCarryingFactor(bare);
    if (!factor || factor.exponent !== null || factor.atom.kind !== 'sqrt') return false;
    const { index } = factor.atom;
    if (index !== null && !(isIntegerLiteral(index) && Number(index) >= 2)) return false;
    return FORM_PREDICATES['simplified-radical'](latex);
  },
  // "…in exact form" where the response has no single shape to require.
  //
  // `exact-log` and `exact-radical` both answer that ask by demanding a
  // closed-world shape — one logarithm, one radical — which is right when the
  // response IS one value. It is not right for a response that is a
  // CONTAINER: "Solve … Enter both solutions in exact form" is keyed
  // `(-\sqrt3,0),(\sqrt3,0)`, and no shape token can describe an ordered pair
  // whose second member is `0`. Declaring `exact-radical` there would report
  // 'form' on the exact answer the exercise prints.
  //
  // So this is an ABSENCE test, the shape `radians` and `evaluated-logarithm`
  // already take: what "exact" rules out is the decimal approximation, and
  // nothing else. It refuses the 16-digit readout that the value check accepts
  // (`(-1.732050807568877,0),(1.732050807568877,0)` grades equal to the
  // radical), which is the whole hazard. Being one-way, it needs no grammar
  // and fails open on writing it cannot read; compose it with a shape token
  // when the response does have a shape worth naming.
  exact: (latex) => !WRITES_A_DECIMAL.test(bareLatex(latex)),
  // "Write the sum using summation notation": the expanded sum printed in
  // the question is value-equal to the sigma form, so the notation IS the
  // exercise.
  //
  //   response := constant-coefficient? \sum_{lower}^{upper} body
  //
  // One term, one sum, both bounds written and a non-empty body, so a sigma
  // cannot be stapled onto the expanded sum it is meant to replace. The
  // coefficient is any nonzero CONSTANT factor — a numeral (`2`, `0.4`,
  // `\frac{4}{10}`) or a closed expression (`\frac{e-1}{100}`,
  // `\frac{\pi}{12}`): a Riemann sum's Δx is the source's own coefficient
  // (Calculus Volume 1 §5.1, December 20, 2026). Never one holding the index
  // or another variable, and never a second `\sum`.
  summation: (latex) => {
    // A summand that opens with a bare minus (`\\sum_{n=1}^{\\infty}-(-x)^n`) is
    // one sigma still: the sign is read as the factor −1 (Calculus Volume 2
    // §5.2, December 21, 2026 — it split into two terms and was refused).
    // A written label (`f(x)=`, `y=`, `p_n(x)=`) before the sigma is not a second term.
    const signed = stripWrittenLabel(bareLatex(latex)).replace(
      /(\\sum(?![a-zA-Z])\s*_\s*(?:\{[^{}]*\}|[^{}\s])\s*\^\s*(?:\{[^{}]*\}|\\infty|[^{}\s\\]))\s*-/,
      '$1(-1)',
    );
    const shape = formShape(signed);
    if (!shape || shape.terms.length !== 1) return false;
    const { text, factors } = shape.terms[0];
    const factor = factors.at(-1);
    if (!factor || factor.exponent !== null || factor.atom.kind !== 'sum') return false;
    const { lower, upper, body } = factor.atom;
    if (!(Boolean(lower?.trim()) && Boolean(upper?.trim()) && Boolean(body.trim()))) return false;
    if (factors.length === 1) return true;
    const coefficient = text.slice(0, text.indexOf('\\sum'));
    if (isConstantCoefficient(coefficient)) return true;
    // An infinite series may carry a factor in another variable, never its index.
    const index = /^\s*\\?([a-zA-Z]+)\s*=/.exec(lower)?.[1];
    return upper.trim() === '\\infty' && Boolean(index) && Boolean(coefficient.trim())
      && !coefficient.replace(/\\[a-zA-Z]+/g, '').includes(index);
  },
  // "Condense … to one logarithm": the printed multi-log sum is value-equal
  // to the condensed form, so the response must be exactly one logarithm in
  // one term — and the term must BE the logarithm. A coefficient outside
  // (`2\log_2\sqrt{5x/y}`) is the Power Property left unapplied: it is
  // value-equal to the condensed key, so only the writing can refuse it.
  // The single term must start at \log/\ln (an optional sign allowed), and
  // no explicit multiplication may follow.
  'single-logarithm': (latex) => {
    const bare = bareLatex(latex).replace(/\\left\s*|\\right\s*/g, '');
    if ((bare.match(/\\log|\\ln/g) || []).length !== 1) return false;
    const terms = splitTopLevelTerms(bare);
    if (terms.length !== 1) return false;
    // Only an explicit product OUTSIDE every group: `\log_2(x^3\cdot(x-1)^2)`
    // writes its `\cdot` inside the condensed argument, the source's own
    // spelling, and graded `form` (Intermediate Algebra 10.4, October 3,
    // 2026); `2\cdot\log_2 x` still multiplies the logarithm.
    if (/\\cdot|\\times/.test(withoutGroups(terms[0]))) return false;
    if (!/^\s*-?\s*\\(?:log|ln)(?![a-zA-Z])/.test(terms[0])) return false;
    // …and the argument's numeral work is finished: `\ln\frac{6x^9}{3x^2}`
    // for `\ln(2x^7)`, `\log_b\frac{28}{7}` for `\log_b 4`, `\log_3(4^2)`
    // and `\log_3(4\cdot4)` for `\log_3 16` condensed the logarithms but
    // left the quotient, power or product unworked (Precalculus 4.5, October
    // 4, 2026). A numeral power or product, exponent arithmetic, and a
    // fraction whose monomial halves share a factor are refused; a fraction
    // over a polynomial keeps only its integer content to cancel.
    const call = terms[0].replace(/^\s*-?\s*/, '').match(/^\\(?:log|ln)(?![a-zA-Z])\s*/);
    let at = call[0].length;
    const body = terms[0].replace(/^\s*-?\s*/, '');
    if (body[at] === '_') at = readTexArgument(body, at + 1)?.[1] ?? body.length;
    const argument = readNotationArgument(body, at);
    const written = argument ? `${argument[0]}${body.slice(argument[1])}` : body.slice(at);
    // Nor may two numerals stand in one product of the argument:
    // `\log_8(5x\cdot13y)`, `\log_8(x\cdot5\cdot y\cdot13)` and
    // `\log_8(5xy13)` for `\log_8(65xy)` (writesScatteredNumerals,
    // Precalculus knowledge checks re-review, October 12, 2026).
    return !writesNumeralPower(written) && !writesNumeralProduct(written)
      && !writesExponentArithmetic(written) && !writesUnreducedExponent(written)
      && !writesScatteredNumerals(written)
      && termFractionsReduced(written) && numeralFractionsReduced(written);
  },
  'mixed-number': (latex) => {
    const mixed = asMixedNumber(latex);
    return mixed !== null && mixed.numerator < mixed.denominator;
  },
  'improper-fraction': (latex) => {
    const fraction = asFraction(latex);
    return fraction !== null && fraction.numerator >= fraction.denominator;
  },
  // "Write 6.07 as a fraction or mixed number" — the source offers the choice,
  // so the only thing to rule out is the decimal the question already prints.
  'fraction-or-mixed-number': (latex) => asFraction(latex) !== null || asMixedNumber(latex) !== null,
  // A charge, written number first (Chemistry 2e 4.2): valid only beside
  // `whole-number`; `checkAnswer` reads the whole response (`chargeVerdict`).
  charge: (latex) => /^\s*\d+\s*[+\-−–]\s*$/.test(bareLatex(latex)) || /^\s*[+\-−–]?\s*\d+\s*$/.test(bareLatex(latex)),
  // An EXACT number that may be a half — a bond order (Chemistry 2e 8.4:
  // 0.5, 1.5, 2.5, keyed as decimals): one number written plainly, as a
  // decimal, a fraction, or a mixed number (`0.5`, `.5`, `1/2`, `\frac12`,
  // `2\frac12`), never arithmetic left undone (`1+1-1`). `decimal` alone
  // would send `1/2` back as "write it as a decimal", which asks the learner
  // for nothing the value lacks; a measured quantity's `sig-figs` would ask
  // for figures an exact count has not got.
  'decimal-or-fraction': (latex) => asDecimal(latex) !== null || asFraction(latex) !== null || asMixedNumber(latex) !== null
    || /^[+-]?\d+\s*\/\s*[1-9]\d*$/.test(bareLatex(latex)),
  // Lowest terms is also the sign reduced: at most one minus, never in the
  // denominator — `\frac{-23}{-4}` and `\frac{23}{-4}` are unfinished
  // (Intermediate Algebra 2.5, September 27, 2026), `\frac{-23}{4}` and
  // `-\frac{23}{4}` are not. Nor is a fraction over 1: `\frac{2}{1}` is the
  // integer 2 with the division left written, and it passed as a member of a
  // list keyed `\frac43, 2` (Intermediate Algebra 9.4, October 3, 2026) —
  // the refusal `simplified-radical` already makes.
  'lowest-terms': (latex) => {
    const fraction = asFraction(latex) ?? asMixedNumber(latex);
    if (!fraction) return asDecimal(latex) !== null || asProductOfPowers(latex) !== null;
    if (fraction.negativeDenominator || fraction.signs > 1 || fraction.denominator === 1) return false;
    return gcd(fraction.numerator, fraction.denominator) === 1;
  },
  'scientific-notation': (latex) => {
    const scientific = asScientific(latex);
    return scientific !== null
      && Math.abs(scientific.coefficient) >= 1 && Math.abs(scientific.coefficient) < 10;
  },
  'prime-product': (latex) => {
    const bases = asProductOfPowers(latex);
    return bases !== null && bases.length > 0 && bases.every(isPrime);
  },
  // "Simplify: $(3^8)^2$. Write the answer as a power of 3" — the printed
  // nested power is the same value as `3^{16}`, so only the shape separates
  // them. `lowest-terms` happens to reject these too (its fallback accepts a
  // product of powers), but it would tell the learner to "write it in lowest
  // terms", which names a step this exercise never asks for. A power gets its
  // own token so the feedback matches the ask.
  // A quotient of powers simplifies to one power, which the source writes as a
  // reciprocal when the exponent goes negative ("$12^{15}/12^{30}$" →
  // $\tfrac{1}{12^{15}}$), so that shape counts as a single power too. It is
  // not a `fraction`: asFraction takes integer arguments only, and no other
  // token accepts it at all.
  'single-power': (latex) => {
    // One base — a numeral or a variable ("$(b^7)^5$" answers with `b^{35}`,
    // and the engine folds the nested power away) — carrying at most one
    // integer exponent. The exponent may be negative on either kind of base:
    // "$12^{15}/12^{30}$" legitimately answers `12^{-15}`, and a predicate
    // that took `x^{-3}` but refused `2^{-3}` would be an asymmetry no
    // exercise chose.
    const isOnePower = (text) => /^(?:\d+|[A-Za-z])\s*(?:\^\s*\{?\s*-?\d+\s*\}?)?$/.test(bareLatex(text));
    if (isOnePower(latex)) return true;
    const reciprocal = bareLatex(latex)
      .match(/^\\[tdc]?frac\s*\{\s*1\s*\}\s*\{([\s\S]+)\}$/);
    // The reciprocal of a NEGATIVE power is a quotient still to simplify:
    // `\frac{1}{x^{-9}}` is the value of `x^9`, the step undone.
    return reciprocal !== null && isOnePower(reciprocal[1])
      && !/\^\s*\{?\s*-/.test(reciprocal[1]);
  },
  // "Simplify: $\sqrt{32}-\sqrt{18}$" answers with `\sqrt{2}`. This one is read
  // entirely off the LaTeX and never parsed: the engine evaluates radical
  // arithmetic, so prompt and answer arrive as the *same* expression, and
  // parsing radicals is also where the Compute Engine is slow enough to stall a
  // corpus-wide check.
  //
  // A radical response is simplified when four things hold — the steps the
  // source teaches:
  //   1. no radicand keeps a perfect-square (or perfect-nth-power) factor,
  //      so `\sqrt{32}` and `\sqrt{64x^2}` are not simplified;
  //   2. no two top-level terms share a radicand, so `8\sqrt2-9\sqrt2` is not
  //      combined yet;
  //   3. no radical is left in a denominator — the rationalizing step; and
  //   4. no numeric work is left written, at any level: a fraction's numeric
  //      content is reduced (`\frac{6\sqrt2}{4}`, `\frac{4+2\sqrt5}{2}`), no
  //      fraction stands over 1, and no term multiplies two same-index
  //      radicals (`\frac{\sqrt3\sqrt5}{5}`) or two numerals (`2\sqrt2\cdot3`)
  //      — radicalWritingDefect(), added by the Elementary Algebra 8–9
  //      re-review (September 27, 2026).
  'simplified-radical': (latex) => {
    // TeX's `\sqrt` takes one token, so a hand-typed `\sqrt2` carries no
    // braces — and every pattern below reads a braced radicand. Brace the
    // single-token form first, or those radicals skip every check.
    const bare = bareLatex(latex)
      .replace(/(\\sqrt)(\s*\[\s*\d+\s*\])?\s*([0-9A-Za-z])/g, '$1$2{$3}');
    // Radical NOTATION is the form: a fractional or decimal exponent
    // (`(-11)^{\frac12}`, `130^{0.5}`) spells the same value in the notation
    // the rational-exponent exercises own, and a decimal literal anywhere
    // (`3.3166i`) is an approximation — neither is a simplified radical.
    if (NON_INTEGER_EXPONENT.test(bare)) return false;
    if (/\d\.\d/.test(bare)) return false;
    // A compound fraction is a division not yet done: `\frac{2\sqrt3}{\frac12}`
    // for `4\sqrt3` (writesCompoundFraction).
    if (writesCompoundFraction(bare)) return false;
    // A written zero term is decoration, at the top level as inside a
    // radicand: `\sqrt[3]{\frac{3V}{4\pi}}+0` passed (Precalculus 3.8,
    // October 4, 2026, round 2). A lone `0` is a value, not decoration, and
    // so is the zero real part of a+bi written out — the source's own
    // standard form `0+2\sqrt{6}i` (Precalculus 3.1): a leading plain `0`
    // and one term carrying i.
    const topTerms = splitTopLevelTerms(bare).filter((term) => term.trim());
    const zeroRealPart = topTerms.length === 2 && /^\s*0\s*$/.test(topTerms[0])
      && IMAGINARY_LETTER_ONCE.test(topTerms[1]) && !isZeroTerm(topTerms[1].trim());
    if (topTerms.length > 1 && !zeroRealPart
      && topTerms.some((term) => isZeroTerm(term.trim().replace(/^[+-]\s*/, '')))) return false;
    // Read each radicand as a balanced group: `\sqrt[4]{u^{12}}` and
    // `\sqrt{\tfrac{75x^5}{3x}}` both carry braces inside the radicand, which a
    // flat `[^{}]*` pattern silently fails to match — and a radical that never
    // matches is a radical never checked.
    const radicands = [];
    for (const opener of bare.matchAll(/\\sqrt\s*(?:\[\s*(\d+)\s*\])?\s*\{/g)) {
      const group = readBalancedGroup(bare, opener.index + opener[0].length - 1);
      if (group) radicands.push([opener[1], group[0]]);
    }
    const radicandIsNumeric = (value) => !/[a-zA-Z]/.test(value.replace(/\\[a-zA-Z]+/g, ' '));
    // An EXPLICIT same-index product of radicals is never fully simplified —
    // the Product Property always combines it — so the copied prompt of a
    // "multiply radicals" exercise (`(\sqrt[3]{9y^2})(\sqrt[3]{6y})`, or the
    // same with \cdot) must not pass the form its own answer declares.
    // Scoped to explicit products (\cdot, \times, or parenthesized radical
    // factors); a bare juxtaposition anywhere, top level or inside a
    // fraction, is radicalWritingDefect()'s.
    for (const term of splitTopLevelTerms(bare)) {
      const flat = term.replace(/\\left\s*/g, '').replace(/\\right\s*/g, '');
      const indices = [...flat.matchAll(/\\sqrt\s*(?:\[\s*(\d+)\s*\])?\s*\{/g)].map((m) => m[1] ?? '2');
      const hasSameIndexPair = indices.length > new Set(indices).size;
      // Explicit same-index products always combine under the Product
      // Property: `(\sqrt[3]{9y^2})(\sqrt[3]{6y})` and the \cdot form must
      // not pass the form their own multiplied-out answers declare.
      if (hasSameIndexPair && (/\\cdot|\\times|\)\s*\(/.test(flat))) return false;
      // The conjugate-rationalization keys are the deliberate exception:
      // this corpus authors them factored — `\frac{\sqrt5(\sqrt x-\sqrt2)}{x-2}`,
      // even `\frac{(\sqrt p+\sqrt2)^2}{p-2}` — so the two distribute-me
      // shapes below are rejected only OUTSIDE a fraction term.
      if (/^\\[tdc]?frac/.test(flat.trim())) continue;
      // A radical multiplying a parenthesized group with a same-index
      // radical distributes: `\sqrt6(1+3\sqrt6)`. Only radicals outside
      // every radicand pair up here: a radical NESTED in another's radicand
      // multiplies nothing, and the textbook's factored nested radical
      // `\sqrt{2(2+\sqrt2)}` (sec 3π/8) graded `form` against
      // `\sqrt{4+2\sqrt2}` where `\sqrt{2(2+x)}` passed (Precalculus
      // knowledge checks re-review, October 12, 2026).
      const outerIndices = outerRadicalIndices(flat);
      if (outerIndices.length > new Set(outerIndices).size && /[()]/.test(flat)) return false;
      // A parenthesized group containing a radical, raised to a power, is an
      // unexpanded product: `(6-\sqrt5)^2` must not pass the form its own
      // expanded answer (`41-12\sqrt5`) declares.
      for (const powered of flat.matchAll(/\(([^()]*)\)\s*\^/g)) {
        if (/\\sqrt/.test(powered[1])) return false;
      }
    }
    for (const [indexArg, radicand] of radicands) {
      // Numeric work left inside the radicand — `\sqrt{\frac{2x-10}{6}}`,
      // `\sqrt[3]{\frac{V}{\frac43\pi}}` (Precalculus 3.8, October 4, 2026).
      if (radicandWritingDefect(radicand)) return false;
      // Unevaluated ARITHMETIC under the radical is never simplified when the
      // radicand is all numerals: `\sqrt{64+225}` is a sum the learner was
      // asked to evaluate, and `\sqrt{\tfrac{25}{16}}` keeps the fraction the
      // quotient property removes. Scoped to numeral-only radicands, because
      // a variable sum (`\sqrt{4+x}`) is irreducible and a variable quotient
      // is the prompt's shape, not necessarily the answer's defect.
      // A sum holding a radical is no number to evaluate: the nested radical
      // `\frac{\sqrt{2-\sqrt2}}{2}` (the half-angle value of sin π/8) graded
      // `form` against itself (Precalculus chapters 7–8 re-review, October
      // 5, 2026). It is read as a sum below: like terms combined.
      if (radicandIsNumeric(radicand)
        && (/\\[tdc]?frac|\/|\\cdot|\\times/.test(radicand)
          || (splitTopLevelTerms(radicand).length > 1 && !/\\sqrt/.test(radicand)))) {
        return false;
      }
      // A NEGATIVE numeric radicand is never a simplified answer: in the
      // complex-number sections the imaginary unit is factored out first, so
      // `\sqrt{-11}` must not pass where the key is `i\sqrt{11}`.
      if (radicandIsNumeric(radicand) && /^\s*-/.test(radicand)) return false;
      // A SUM under the radical (`\sqrt{4+x}`, `\sqrt{x^2+y^2}`) is not a
      // product: the factor tests below would read its leading term ("4 holds
      // a square") and reject an irreducible radical forever. A form check
      // must never reject a correct answer, so a multi-term radicand is left
      // to the like-radicals and rationalizing tests alone — save its like
      // terms, which are arithmetic left undone exactly as the numeral sum
      // above is: `\sqrt{x^2+1+2}+2` passed against `\sqrt{x^2+3}+2`
      // (Precalculus chapters 1–2 re-review, October 4, 2026).
      if (splitTopLevelTerms(radicand).length > 1) {
        if (!FORM_PREDICATES['no-like-terms'](radicand)) return false;
        // …and a perfect power common to every term still comes out:
        // `\sqrt{4x+8}` for `2\sqrt{x+2}`, `\frac{\sqrt{8-4\sqrt2}}{4}` for
        // `\frac{\sqrt{2-\sqrt2}}{2}` (Precalculus chapters 7–8 re-review,
        // October 5, 2026). Read off each term's leading numeral (1 when it
        // has none).
        const common = splitTopLevelTerms(radicand).filter((term) => term.trim())
          .map((term) => Number(term.trim().replace(/^[+-]\s*/, '').match(/^\d+(?![.\d])/)?.[0] ?? 1))
          .reduce((a, b) => gcd(a, b));
        const index = Number(indexArg ?? 2);
        for (let factor = 2; factor ** index <= common; factor += 1) {
          if (common % factor ** index === 0) return false;
        }
        continue;
      }
      // `\sqrt{1}`, `\sqrt{0}` and `\sqrt{-1}` are written-out numbers (1, 0,
      // i); the factor loop below starts at 2 and cannot see them.
      if (/^\s*-?\s*[01]\s*$/.test(radicand)) return false;
      const root = Number(indexArg ?? 2);
      // The sign is carried by the root (or by `i`), not by the factor test:
      // `\sqrt[3]{-108}` still holds the perfect cube 27, and `\sqrt{-8}`
      // still holds the perfect square 4.
      // A fraction radicand over a variable (`\sqrt[6]{\tfrac{2u}{v^3}}`, a
      // 9.7 key) is legal, but each half is read like a whole radicand: a
      // perfect power left in either (`\sqrt[6]{\frac{128u}{v^3}}`, 128 =
      // 2^6·2) still comes out (Elementary Algebra 9.7, September 27, 2026).
      const halves = fracHalves(radicand.trim());
      for (const piece of halves.length === 2 ? halves : [radicand]) {
        // A half that is a sum is irreducible for the same reason a sum
        // radicand is: `\sqrt{\frac{x-5}{3}}` and `\sqrt{\frac{4+x}{3}}` are
        // not holding the square 4 (Precalculus 3.8, October 4, 2026).
        if (splitTopLevelTerms(piece).filter((term) => term.trim()).length > 1) continue;
        const numeral = piece.match(/^\s*-?\s*(\d+)/);
        if (numeral) {
          const value = Number(numeral[1]);
          for (let factor = 2; factor ** root <= value; factor += 1) {
            if (value % factor ** root === 0) return false;
          }
        }
        // A variable power at or above the root index still comes out: \sqrt{x^2}.
        for (const [, exponent] of piece.matchAll(/\^\s*\{?\s*(\d+)\s*\}?/g)) {
          if (Number(exponent) >= root) return false;
        }
      }
    }
    // A radical below a fraction bar has not been rationalized. The denominator
    // is read as a balanced group, because `\sqrt{3}` brings its own braces.
    for (const opener of bare.matchAll(/\\[tdc]?frac\s*\{/g)) {
      const numerator = readBalancedGroup(bare, opener.index + opener[0].length - 1);
      if (!numerator) continue;
      const afterNumerator = bare.slice(numerator[1]).match(/^\s*\{/);
      if (!afterNumerator) continue;
      const denominator = readBalancedGroup(bare, numerator[1] + afterNumerator[0].length - 1);
      if (denominator && /\\sqrt/.test(denominator[0])) return false;
    }
    // A PRODUCT of same-index radicals in one term is the product property
    // left unapplied: `\sqrt{3}\cdot\sqrt{6}` is worth `3\sqrt{2}`, and bare
    // juxtaposition spells the same product — `4\sqrt[4]{12y^3}\sqrt[4]{8y^3}`
    // is the multiplication exercise's own prompt, not its answer. Variable
    // radicands count toward the pair too: the Product Property combines them
    // just as readily. The same product inside a rationalized-fraction
    // numerator (`\frac{\sqrt{10}\sqrt{y}+\sqrt{30}}{y-3}`) sits below the top
    // level this scan reads; radicalWritingDefect() refuses it there.
    for (const piece of splitTopLevelTerms(bare)) {
      const countByIndex = new Map();
      for (const opener of piece.matchAll(/\\sqrt\s*(?:\[\s*(\d+)\s*\])?\s*\{/g)) {
        // Only radicals written at the top level of the term count: a radical
        // inside a group (`\frac{\sqrt{10}\sqrt{y}+\sqrt{30}}{y-3}` holds its
        // numerator's radicals in a brace group) belongs to a subterm this
        // top-level split cannot see, so it fails open — exactly like the
        // like-radicals scan below, which also reads only the top level.
        let depth = 0;
        for (let i = 0; i < opener.index; i += 1) {
          if (piece[i] === '{' || piece[i] === '(') depth += 1;
          else if (piece[i] === '}' || piece[i] === ')') depth -= 1;
        }
        if (depth !== 0) continue;
        const index = opener[1] ?? '2';
        countByIndex.set(index, (countByIndex.get(index) ?? 0) + 1);
        if (countByIndex.get(index) >= 2) return false;
      }
    }
    if (radicalWritingDefect(bare)) return false;
    // Like radicals must already be combined: split the top level on + and -
    // and require each (index, radicand, coefficient-shape) to appear once.
    // The coefficient's variable signature is part of the key because the
    // source combines like radicals only when their coefficients are like
    // TERMS: its own worked answer to `\sqrt[3]{24x^4}-\sqrt[3]{-81x^7}` is
    // `2x\sqrt[3]{3x} + 3x^2\sqrt[3]{3x}` — same index and radicand, kept
    // separate because `2x` and `3x^2` do not combine. A radicand-only key
    // rejected that final form forever, while `8\sqrt{2}-9\sqrt{2}` (both
    // coefficients constant) must still fail. The root index joins the key
    // so `\sqrt{2}+\sqrt[3]{2}` — different roots, nothing to combine — is
    // no longer read as a repeat.
    const seen = new Set();
    for (const piece of splitTopLevelTerms(bare)) {
      const opener = piece.match(/\\sqrt\s*(?:\[\s*(\d+)\s*\])?\s*\{/);
      if (!opener) continue;
      const group = readBalancedGroup(piece, opener.index + opener[0].length - 1);
      if (!group) continue;
      const radicand = group[0].replace(/\s+/g, '');
      // Everything around the radical is its coefficient; LaTeX commands are
      // dropped before scanning so `\cdot` never reads as variables c·d·o·t.
      const coefficient = (piece.slice(0, opener.index) + piece.slice(group[1]))
        .replace(/\\[a-zA-Z]+/g, ' ');
      const signature = [...coefficient.matchAll(/([a-zA-Z])\s*(?:\^\s*\{?\s*(-?\d+)\s*\}?)?/g)]
        // A zero power is a written-out 1, not part of the coefficient's
        // variable signature: `8\sqrt2-9\sqrt2\cdot x^0` is two LIKE radicals
        // with constant coefficients, and reading the `x^0` as a variable
        // made them look unlike enough to pass.
        .filter(([, , power]) => power !== '0')
        .map(([, name, power]) => `${name}^${power ?? '1'}`)
        .sort()
        .join('');
      const key = `${opener[1] ?? '2'}|${radicand}|${signature}`;
      if (seen.has(key)) return false;
      seen.add(key);
    }
    return true;
  },
  // "Simplify: $9-3(x+2)$" answers with `3-3x`. Both sides are top-level sums,
  // so `expanded` cannot separate them — what is left undone in the prompt is
  // the distribution, i.e. a term that still holds a sum inside a product.
  //
  // Stricter than `expanded`, which deliberately still allows a remainder term
  // like `x+5+\tfrac{3}{x-2}` (whose denominator is a sum). Use `distributed`
  // only where every term must be a bare monomial.
  distributed: (latex) => {
    // "Multiplied out" means no grouping left to multiply — and the engine
    // flattens `(y+12)+28` to `y+40`, its own answer, so the parenthesis has
    // to be read off the LaTeX rather than the parse.
    // A function's argument is no grouping (`\cos(80^\circ)`, `\sin(2x)`):
    // every trigonometric key graded `form` against itself (Precalculus
    // chapters 7–8 re-review, October 5, 2026).
    if (/[()]/.test(bareLatex(latex).replace(FUNCTION_ARGUMENT_GROUP, ''))) return false;
    if (writesUnitExponent(bareLatex(latex))) return false;
    if (!termFractionsReduced(latex)) return false;
    let expr;
    try {
      expr = parseLatex(preprocess(latex));
    } catch {
      return false;
    }
    if (!expr.isValid) return false;
    const holdsASum = (e) => {
      if (e.operator === 'Add') return true;
      if (TRIG_OPERATORS.has(e.operator)) return false;
      if (!e.ops || !e.ops.length) return false;
      return e.ops.some(holdsASum);
    };
    const terms = expr.operator === 'Add' ? expr.ops : [expr];
    return terms.every((term) => !holdsASum(term));
  },
  // "Subtract: $\tfrac{n^2}{n-4} - \tfrac{n+12}{n-4}$" answers with the plain
  // polynomial `n+3`. `expanded` cannot separate those — a difference of
  // fractions is a top-level sum too — and `single-fraction` does not apply,
  // because the answer is not a fraction at all. What is left is the fraction
  // bar itself: the prompt has one, the answer does not.
  //
  // Deliberately narrower than `expanded`, which still permits a remainder
  // term ("$x+5+\tfrac{3}{x-2}$"). Use this only where the ask is to clear the
  // denominator entirely.
  polynomial: (latex) => {
    const bare = bareLatex(latex);
    if (/\\[tdc]?frac|\\div|\//.test(bare)) return false;
    try {
      return parseLatex(preprocess(latex)).isValid;
    } catch {
      return false;
    }
  },
  // "Simplify: $3x^2+7x+9+7x^2+9x+8$" prints a sum worth exactly its own
  // combined form, so again only the shape separates them — here, whether two
  // terms share a variable-and-power signature. The engine keeps `3x^2` and
  // `7x^2` as distinct terms of the sum, which is what makes this checkable.
  // It does fold bare constants — `16x+9+8` parses to `16x+17`, its own
  // answer — so two written constant terms are read off the LaTeX instead.
  //
  // A term's signature is its variable monomial AND its radical part: the
  // engine boxes `2\sqrt2` as a number literal, and reading every literal as
  // "constant" made the simplified `3+2\sqrt2` two like terms of itself
  // (Elementary Algebra 9.4, September 27, 2026). `3`, `2\sqrt2`, `5\sqrt3`
  // and `x\sqrt2` are pairwise unlike; the radicand is compared as written
  // (the engine keeps `\sqrt8` apart from `\sqrt2`), since reducing it is
  // `simplified-radical`'s rule, not this one's.
  'no-like-terms': (latex) => {
    // Two written constants, and their imaginary twins: `i^2` left written is
    // a −1 not yet carried into the real part (`20i-12i^2` for `12+20i`), and
    // two written rational multiples of i (`5i+3i`, which parses to `8i`) are
    // like terms (Intermediate Algebra 8.8, October 3, 2026).
    if (writesNumeralLikeTerms(bareLatex(latex))) return false;
    if (writesImaginaryPower(bareLatex(latex)) || writesImaginaryDenominator(bareLatex(latex))) return false;
    // …and an exponent of 1 written out, and a fraction whose halves both
    // carry a minus (writesUnitExponent, writesSignedFractionHalves; grader
    // residuals, October 13, 2026).
    if (writesUnitExponent(bareLatex(latex)) || writesSignedFractionHalves(bareLatex(latex))) return false;
    // …and a numeral exponent still to work out is a term not yet combined:
    // `e^{\frac{10}{2}}-1` and `e^{10-5}-1` passed against `e^{5}-1`, where
    // `single-term` already refused `e^{10-6}` alone (Precalculus 4.6,
    // October 4, 2026).
    if (writesExponentArithmetic(bareLatex(latex)) || writesUnreducedExponent(bareLatex(latex))) return false;
    // …and numeral work the engine folds — a numeral product, a zero term, a
    // coefficient of 1, `+(-4)`, a number not yet distributed over a constant
    // sum (writesUnfinishedTerms, Precalculus chapters 5–6 re-review,
    // October 4, 2026).
    if (writesUnfinishedTerms(bareLatex(latex))) return false;
    // …and a factor of 1 written after the term, as `1x` is refused before
    // it: `z\cdot1` passed as the free coordinate of the dependent-system key
    // `(2z-6,z+1,z)` (Precalculus chapters 9–10 re-review, October 6, 2026).
    // Scientific notation's mantissa 1 (`1\times10^{-3}`) is its own writing.
    if (WRITES_TIMES_ONE.test(bareLatex(latex).replace(/(?<![\d.])1\s*(?:\\cdot|\\times)\s*10\s*\^/g, '10^'))) return false;
    // …and a coefficient before a sum with a factor still to cancel
    // (writesUncancelledCoefficient): `\frac13(6x+15)`, `6(\frac73x-2)`.
    if (writesUncancelledCoefficient(bareLatex(latex))) return false;
    // …and a trigonometric function's argument is a sum of terms too, held to
    // the same rules: `4\sin(\frac{2\pi}{10}x-\frac{\pi}{5})+4` and
    // `4\tan(\frac{\pi}{\frac{\pi}{2}}x)` passed against
    // `4\sin(\frac{\pi}{5}x-\frac{\pi}{5})+4` and `4\tan(2x)` — no rule looked
    // inside the parentheses (same re-review). A factored phase,
    // `\frac{\pi}{5}(x-1)`, is one term and passes.
    //
    // The argument is read with its degree marks taken off: `3\cdot45^\circ`
    // and `\frac{240^\circ}{3}` hid their numeral work behind the mark (a
    // numeral product is refused unless a power follows it, and the mark is
    // written as one), and passed against `135^\circ` and `80^\circ`
    // (Precalculus chapters 7–8 re-review, October 5, 2026).
    if (trigArguments(bareLatex(latex)).some((argument) => !FORM_PREDICATES['no-like-terms'](argument.replace(DEGREE_MARK, '')))) return false;
    // …and every group holding a sum is a sum held to the same rules, at any
    // depth: `\tan(\frac{15x-14x}{10})`, `\frac{3\theta+\theta}{2}` and the
    // denominator of `\frac{-\sqrt3+1}{1-(-\sqrt3)}` passed, because only the
    // top-level sum was read for like terms and unfinished numeral work
    // (same re-review). A comma-separated group is a list, not a sum.
    if (writtenGroups(bareLatex(latex)).some((group) => splitTopLevelTerms(group).filter((term) => term.trim()).length > 1
      && !withoutGroups(group).includes(',') && !FORM_PREDICATES['no-like-terms'](group))) return false;
    // …and so are two written inside a group: `(3-2)+(-4-5)i` for `1-9i`,
    // the "add the real parts, add the imaginary parts" line, passed — each
    // group was one constant term of the sum, and the engine folds what is
    // inside it (Precalculus 3.1, October 4, 2026). Every `(…)`/`{…}` group
    // at any depth is read (`\frac{3-2}{1}`, `x^{2+1}` alike), except a
    // comma-separated one, which is a list, not a sum.
    if (writtenGroups(bareLatex(latex)).some((group) => splitTopLevelTerms(group).filter((term) => term.trim()).length > 1
      && !withoutGroups(group).includes(',') && writesNumeralLikeTerms(group))) return false;
    // …and so does a sum of like radical constants (`\sqrt2+\sqrt2` parses to
    // `2\sqrt2`, `2\sqrt3+5\sqrt3` to `7\sqrt3`), so a variable-free term's
    // radical part is read off the LaTeX too.
    const radicalConstants = new Set();
    for (const term of splitTopLevelTerms(bareLatex(latex))) {
      const body = term.trim().replace(/^[+-]\s*/, '');
      const signature = body && /\\sqrt/.test(body) ? numericTermSignature(body) : null;
      if (signature === null) continue;
      if (radicalConstants.has(signature)) return false;
      radicalConstants.add(signature);
    }
    // …and two fractions over the same symbolic denominator are like terms
    // the engine keeps apart: `\frac{x}{x^2-2}-\frac{4}{x^2-2}+\frac{5x+3}{(x^2-2)^2}`
    // passed against the partial-fraction key `\frac{x-4}{x^2-2}+…`
    // (writesSharedDenominator, Precalculus knowledge checks re-review,
    // October 12, 2026).
    if (writesSharedDenominator(bareLatex(latex))) return false;
    if (!termFractionsReduced(latex)) return false;
    let expr;
    try {
      expr = parseLatex(preprocess(latex));
    } catch {
      return false;
    }
    if (!expr.isValid) return false;
    if (expr.operator !== 'Add') return true; // a single term has nothing to combine
    const signatures = new Set();
    for (const term of expr.ops) {
      const signature = likeTermSignature(term);
      if (signatures.has(signature)) return false;
      signatures.add(signature);
    }
    // A remainder term still improper — `x^3-3x^2+2x+\frac{x+6}{x+3}` for
    // `x^3-3x^2+2x+1+\frac{3}{x+3}` — holds a polynomial part not yet carried
    // into the quotient's terms, so the unfinished long division is uncombined
    // too (Intermediate Algebra 5.4, October 3, 2026). Read only on a sum, and
    // only for a one-variable denominator of degree one or more.
    if (expr.ops.some(improperFractionTerm)) return false;
    return true;
  },
  // "Multiply: $(w+5)(w+7)$" prints a product worth exactly its own expansion,
  // so the shape is again the only separator: the answer is a sum of terms
  // where the prompt is a product, a power, or a quotient.
  //
  // Like `factored`, a shape check and not a completeness check —
  // `x(x+5)+2(x+5)` is a top-level sum and passes. Ruling out the printed
  // product is the job.
  // `Complex` counts alongside `Add`: the engine folds `12+20i` into a complex
  // literal, and $a+bi$ is exactly the expanded form the prompt asks for.
  //
  // The one parse-shape predicate a decorative zero term can help: appending
  // `+0\cdot(x+2)` makes the engine read the printed `\frac{x^2-4}{x-2}` as an
  // Add. A padded response is judged on the term that carries it — and only
  // when stripping actually removed something, so an honest response is
  // parsed exactly as it was written.
  //
  // A term still written as a product of factors is not expanded either,
  // whatever the factors are: the worked example's own "Distribute." row,
  // `5x\cdot x+5x\cdot4y`, and `(5x)(x)+20xy` graded correct against
  // `5x^2+20xy` (Elementary Algebra 6.3, September 27, 2026) — the numeral
  // refusal (`6\cdot x+6\cdot8`) only saw numerals — and so is a power of a
  // parenthesized group, `(6x)^2-25` (6.4). writesFactorProduct reads each
  // load-bearing term; a plain monomial (`-\frac{1}{2}x^3y`) passes, and so
  // does a sum still holding a binomial factor (`x(x+5)+2(x+5)`), which
  // `distributed` owns. Uncombined like terms stay legal (`no-like-terms`
  // owns them), and so does an unreduced coefficient (`\frac{2}{72}xy`),
  // which `single-term` and `no-like-terms` refuse.
  expanded: (latex) => {
    const bare = bareLatex(latex);
    // A plain numeral is already in standard form, as a lone `i` (a Complex
    // literal) always was: `2` graded `form` against itself, so a complex-zero
    // list mixing a real member with a+bi members (`2,3+2i,3-2i`) refused its
    // own key (Precalculus 3.6, October 4, 2026). Only the bare numeral —
    // `3\cdot5`, `(2)(3)` and `2^3` still fail below.
    if (PLAIN_NUMERAL.test(bare)) return true;
    if (writesNumeralProduct(bare) || writesExponentArithmetic(bare) || writesNumeralPower(bare)) return false;
    if (writesImaginaryPower(bare) || writesUnitExponent(bare)) return false;
    const terms = loadBearingTerms(bare);
    if (terms.length > 1 && terms.some(writesFactorProduct)) return false;
    // A sign stacked on a parenthesized single term is the sign not yet
    // distributed: `1+(-9i)`, `-(9i)+1` and `1-(9i)` passed against `1-9i`
    // where `-8+(-24)i` was already refused (Precalculus 3.1, October 4,
    // 2026, round 2) — slope-intercept form's `2x-(-3)` rule, here for every
    // term. A group holding a sum (`-(x+1)`) is not this.
    if (writesSignedGroupTerm(bare)) return false;
    // A finished monomial is already in expanded form, as the bare numeral
    // is: the dependent-system key `(2z-6,z+1,z)` failed `expanded` against
    // itself for its free coordinate `z` (a lone term parses as no sum), so
    // the polynomial-tuple composition `expanded distributed no-like-terms`
    // refused every general solution (Precalculus chapters 9–10 re-review,
    // October 6, 2026). Only ONE written term that `single-term` passes and
    // that writes no product of factors: `(2)(z)`, `z\cdot2`, `(2x)(3x^2)`,
    // `x^2x^3`, `x(x+1)`, `(x+1)^2` and `\frac{4z}{2}` still fail, and the
    // padded `z+0` is two written terms, read below.
    if (splitTopLevelTerms(bare).length === 1 && !writesFactorProduct(bare)
      && FORM_PREDICATES['single-term'](latex)) return true;
    const written = terms.length === 1 && terms[0] !== bare ? terms[0] : latex;
    try {
      const expr = parseLatex(preprocess(written));
      return expr.isValid && (expr.operator === 'Add' || expr.operator === 'Complex');
    } catch {
      return false;
    }
  },
  // The monomial case of the same ask: "Multiply: $(5y^7)(-7y^4)$" has the
  // single term `-35y^{11}` as its answer, and both sides parse as a product,
  // so `expanded` cannot separate them — the count of coefficients and repeated
  // bases can.
  // A written-out multiplication is not yet a single term, and the engine
  // folds the numbers before the parse can see it — `\tfrac{3}{7}\cdot 21n`
  // canonicalizes to `9n`, its own answer. So the top-level `\cdot` is read off
  // the LaTeX, and the term structure off the parse. A sign with nothing left
  // to fold round it, `k\cdot\pi\cdot r^4`, is notation (dotsAreNotation).
  'single-term': (latex) => {
    // A written sum is not one term, however it folds: "$92+31s-92$"
    // canonicalizes to `31s`, its own answer, so the `+` has to be read off
    // the LaTeX. The leading sign is stripped first — `-35y^{11}` is one term.
    const bare = bareLatex(latex).replace(/^[-−]\s*/, '');
    // A plain numeral is one finished term, as it is under `expanded`: the
    // keys `0` and `[0,1]` graded `form` against themselves, refused for
    // having no base, and an interval key's endpoints are now read one by one
    // (ENDPOINT_FORM_TOKENS) (Precalculus chapters 5–6 re-review, October 4,
    // 2026). A sign on zero, `-0`, is ink to remove.
    if (PLAIN_NUMERAL.test(bare)) return !/^[-−]\s*0*\.?0*$/.test(bareLatex(latex));
    // A factor raised to the zero power is a written-out `1` the learner was
    // asked to remove ("Simplify: $7x^2y^0$" → `7x^2`); the engine folds it, so
    // it too has to be caught on the LaTeX. So is an exponent of 1
    // (writesUnitExponent).
    if (/\^\s*\{?\s*0\s*\}?/.test(bare) || writesUnitExponent(bare)) return false;
    if (writesNumeralProduct(bare) || writesExponentArithmetic(bare) || writesNumeralPower(bare)) return false;
    if (writesUnreducedExponent(bare) || writesImaginaryPower(bare) || writesPerfectNumeralRoot(bare)) return false;
    // Two numeral coefficients in the one product (`5xy13` for `65xy`), and
    // a parenthesized single term raised to a whole-number power — the
    // binomial term `1716x^{14}(-\frac12)^6` and `\frac{429}{16}(x^2)^7` for
    // `\frac{429x^{14}}{16}`, the numeral or nested power the engine folds
    // (Precalculus knowledge checks re-review, October 12, 2026).
    if (writesScatteredNumerals(bare) || writesPoweredSingleTermGroup(bare)) return false;
    // A coefficient fraction left unreduced is a division left undone:
    // `y=\frac{20}{4}x^2`, `\frac{20x^2}{4}` and `\frac{5}{1}x^2` passed
    // against `y=5x^2`, the variation constant not yet divided out
    // (Precalculus 3.9, October 4, 2026). The rules `no-like-terms` and
    // `factored` already hold a term to; a reduced `\frac{3}{4}x^2` passes.
    if (!numeralFractionsReduced(bare) || !termFractionsReduced(bare)) return false;
    // …and a compound fraction is a division not yet done:
    // `\frac{2\pi}{\frac13}` for `6\pi` (writesCompoundFraction).
    if (writesCompoundFraction(bare)) return false;
    let depth = 0;
    for (let i = 0; i < bare.length; i += 1) {
      if (bare[i] === '{' || bare[i] === '(') depth += 1;
      else if (bare[i] === '}' || bare[i] === ')') depth -= 1;
      else if (depth === 0 && (bare[i] === '+' || bare[i] === '-')) return false;
      else if (depth === 0 && (bare.startsWith('\\cdot', i) || bare.startsWith('\\times', i))
        && !dotsAreNotation(bare) && !SPLIT_PRODUCT.test(bare.trim())) return false;
    }
    try {
      const expr = parseLatex(preprocess(latex));
      if (!expr.isValid) return false;
      const parts = monomialParts(expr, { splitRadical: !/[()]/.test(bare) && bare.split('\\sqrt').length === 2 });
      if (parts === null) return false;
      // A pure imaginary term is one term — the unit i is its base — when the
      // i is written once: the keys `i` and `-i` graded `form` against
      // themselves, because the engine boxes `i` as a number literal and a
      // lone number has no base (Intermediate Algebra 8.8, October 3, 2026).
      // `i^{35}` is refused above, `i\cdot i\cdot i` at the `\cdot`.
      const value = expr.isNumberLiteral ? expr : null;
      if (parts.bases.size === 0 && value !== null && value.re === 0 && (value.im ?? 0) !== 0
        && (bare.match(IMAGINARY_LETTER) ?? []).length === 1) return true;
      return parts.bases.size >= 1;
    } catch {
      return false;
    }
  },
  // "Divide: $\tfrac{c+3}{5-c} \div \tfrac{c^2-9}{c-5}$" answers with one
  // reduced fraction. This one reads the LaTeX rather than the parse, because
  // the engine flattens `a/b ÷ c/d` into a single Divide — structurally
  // identical to the answer — while the written `\div` is still right there.
  //
  // When both halves are monomials the shape alone is not enough either
  // ($\tfrac{16a^7b^6}{24ab^8}$ is one fraction too), so those additionally
  // have to be reduced: no common numeric factor and no shared variable.
  'single-fraction': (latex) => {
    const bare = bareLatex(latex).replace(/^[-−]\s*/, '');
    if (/\\div/.test(bare) || !/^\\[tdc]?frac/.test(bare)) return false;
    if (writesNumeralProduct(bare) || writesExponentArithmetic(bare)) return false;
    if (writesUnreducedExponent(bare) || writesPerfectNumeralRoot(bare)) return false;
    // A numeral power (`\frac{1}{2^3y^3}`) is arithmetic left undone, and a
    // negative exponent (`\frac{1}{8}y^{-3}`) is the reciprocal the fraction
    // exists to write — neither is the one simplified fraction the ask names.
    if (writesNumeralPower(bare) || /\^\s*\{?\s*-/.test(bare)) return false;
    // `(2x^4)^5` is the same undone arithmetic behind a group.
    if (writesNumeralGroupPower(bare)) return false;
    // Each half has its like terms combined: `\frac{3p+6p}{8}` is the
    // half-worked `\frac{9p}{8}` (the engine folds the numerator first).
    if (fracHalves(bare).some((half) => !FORM_PREDICATES['no-like-terms'](half))) return false;
    // Each term of each half writes a variable once: `\frac{1}{q^4q^5}` is
    // the Product Property left unapplied to `\frac{1}{q^9}` (Elementary
    // Algebra knowledge check 6–10, September 27, 2026) — the refusal
    // `simplified-radical` makes of `z^3z^3`.
    if (fracHalves(bare).some((half) => splitTopLevelTerms(half).some((term) => {
      const read = term.trim() ? readRadicalTerm(term) : null;
      return Boolean(read) && [...read.letters.values()].some((count) => count > 1);
    }))) return false;
    // Each half is finished: one product of factors (`2(x-5)`, fully
    // factored) or a sum of plain terms (`3x+16`) — never a sum still holding
    // a grouped product, `3(x+5)+1` for `3x+16` (Elementary Algebra 8.5,
    // September 27, 2026), which the engine distributes before any parse
    // could show it.
    if (fracHalves(bare).some((half) => {
      const terms = splitTopLevelTerms(half).filter((term) => term.trim());
      // A function's argument is no grouped product: `\frac{1-\cos(4x)}{8}`
      // graded `form` against itself where `\cos4x` passed (Precalculus
      // chapters 7–8 re-review, October 5, 2026).
      return terms.length > 1 && terms.some((term) => /[()]/.test(term.replace(FUNCTION_ARGUMENT_GROUP, '')));
    })) return false;
    let depth = 0;
    for (let i = 0; i < bare.length; i += 1) {
      if (bare[i] === '{') depth += 1;
      else if (bare[i] === '}') depth -= 1;
      // A top-level `+` or `-` means a SUM of fractions, not one fraction —
      // `\frac{y}{6}+\frac{7}{9}` is the prompt, `\frac{3y+14}{18}` the answer.
      // The leading sign was stripped above, so anything left here is an
      // operator between terms.
      else if (depth === 0 && (bare[i] === '+' || bare[i] === '-'
        || bare.startsWith('\\cdot', i) || bare.startsWith('\\times', i))) return false;
    }
    // The reduced-ness test reads the WRITTEN halves, not the parse: the
    // engine folds `\frac{40}{88}` to the number 5/11 and `\frac{40x}{88}` to
    // a rational-coefficient product, so by the time it returns there is no
    // unreduced quotient left to inspect.
    const numeral = asFraction(latex);
    if (numeral) return gcd(numeral.numerator, numeral.denominator) === 1;
    // The LEADING fraction's written halves, whether or not anything trails
    // it. Requiring the fraction to be the whole response was the hole:
    // `\frac{40x}{88}\sqrt1` fell through to the parse below, where the
    // engine had already folded the unreduced quotient into
    // `\tfrac{5}{11}x` — a Multiply, not a Divide — and the fallback's
    // "not a quotient, nothing to reduce" branch passed the prompt this
    // exercise exists to reject. A trailing factor cannot make an unreduced
    // fraction reduced, so the written halves are still the test.
    const fraction = leadingWrittenFraction(bare);
    if (fraction) {
      const [numerator, denominator] = [fraction.numerator, fraction.denominator].map((half) => {
        let expr;
        try {
          expr = parseLatex(preprocess(half));
        } catch {
          return null;
        }
        return expr.isValid ? monomialMagnitude(expr) : null;
      });
      return reducedMonomialQuotient(numerator, denominator);
    }
    // A shape this predicate cannot read off the LaTeX (unbraced arguments):
    // fall back to the parsed structure.
    let expr;
    try {
      expr = parseLatex(preprocess(latex));
    } catch {
      return false;
    }
    if (!expr.isValid) return false;
    const quotient = expr.operator === 'Negate' ? expr.ops[0] : expr;
    if (quotient.operator !== 'Divide') return true;
    return reducedMonomialQuotient(...quotient.ops.map(monomialMagnitude));
  },
  // "Simplify: $\frac{x^2-x-2}{x^2-3x+2}$" answers with $\frac{x+1}{x-1}$ —
  // prompt and answer are BOTH one fraction, and what separates them is the
  // cancelled polynomial factor, which only a polynomial gcd can see. The
  // §6 class this token closes.
  //
  // Deliberately stricter in shape than `single-fraction`: the response must
  // be EXACTLY one written fraction. A fraction inside a bigger expression
  // (`\tfrac{a}{b}^5`, a sum of fractions) and a fraction inside either half
  // (the complex-fraction prompts, `\cfrac{\frac{2}{x^2-1}}{\frac{3}{x+1}}`)
  // both fail, so the lint can be silenced by this token on those prompts
  // too. A response with no fraction at all passes — the token composes the
  // way `lowest-terms` does, and in this class a non-fraction of the right
  // value was already fully cancelled.
  //
  // Everything the polynomial reader cannot digest — decimals, radicals,
  // absolute values — FAILS OPEN to the value check: a form check must never
  // reject a correct answer it cannot read.
  // "Enter your answer with a positive exponent" on a numeral power: the key
  // `\frac{1}{12^{15}}` is `single-power`, which by design also passes
  // `12^{-15}`, and `single-fraction` refuses the numeral power in the key
  // itself (Intermediate Algebra 5.2, October 3, 2026). Read off the writing:
  // no exponent opens with a minus sign. Composes with a shape token.
  'positive-exponents': (latex) => !/\^\s*\{?\s*(?:-|−|\\left\s*\(\s*-)/.test(bareLatex(latex)),
  'reduced-fraction': (latex) => {
    const bare = bareLatex(latex).replace(/^[-−]\s*/, '');
    const halves = writtenFractionHalves(bare);
    // A plain `/` counts as a fraction bar here: `\tfrac{p/2}{q/5}` is a
    // complex fraction however its inner quotients are written.
    if (!halves) return !/\\[tdc]?frac|\\div|\//.test(bare);
    // …but a rational EXPONENT's bar is no fraction bar of the expression:
    // the reduced monomial key `\frac{5n}{m^{1/4}}` graded `form` against
    // itself (Intermediate Algebra 8.3, October 3, 2026). The exponent is
    // still read: `\frac{1}{z^{6/3}}` keeps an exponent to finish.
    if (halves.some((half) => /\\[tdc]?frac|\\div|\//.test(withoutExponents(half)))) return false;
    if (writesUnreducedExponent(bare)) return false;
    // The polynomial reader fails open on such an exponent, so two one-term
    // halves are read off the writing instead: no common integer factor and
    // no letter outside a radical on both sides (`\frac{10n}{2m^{1/4}}`,
    // `\frac{n}{n^{1/4}}`). A half holding a radical fails it open the same
    // way, so `\frac{6x^2}{2\sqrt{x-5}}` — the numeral 2 left in both halves
    // — passed against the key `\frac{3x^2}{\sqrt{x-5}}` where
    // `\frac{6x^2}{2x}` grades `form` (Precalculus chapters 1–2 re-review,
    // October 4, 2026); it is read off the writing too.
    if (halves.some((half) => (half !== withoutExponents(half) && /\\[tdc]?frac|\//.test(half))
      || /\\sqrt(?![a-zA-Z])/.test(half))) {
      const reads = halves.map((half) => {
        const terms = splitTopLevelTerms(half).filter((piece) => piece.trim());
        return terms.length === 1 ? readRadicalTerm(terms[0]) : null;
      });
      if (reads.every(Boolean)) {
        if ([...reads[0].letters.keys()].some((letter) => reads[1].letters.has(letter))) return false;
        if (reads.every((read) => read.content !== null) && gcd(reads[0].content, reads[1].content) !== 1) return false;
      }
    }
    // `\frac{(2x^4)^5}{(4x^3)^2}` folds to a reduced quotient in the parse;
    // the powered numeral group is read off the writing (writesNumeralGroupPower).
    if (writesNumeralGroupPower(bare)) return false;
    const numeral = asFraction(latex);
    if (numeral) return gcd(numeral.numerator, numeral.denominator) === 1;
    const parsed = halves.map((half) => {
      let expr;
      try {
        expr = parseLatex(preprocess(half));
      } catch {
        return null;
      }
      return expr.isValid ? expr : null;
    });
    if (parsed.some((expr) => expr === null)) return true;
    return reducedPolynomialQuotient(parsed[0], parsed[1]);
  },
  // "Factor: $x^2+6x+8$" prints a polynomial that *is* its own factorization by
  // value, so only the shape separates `(x+2)(x+4)` from the prompt retyped.
  //
  // Deliberately a shape check, not a completeness check: `2(2x^2+8x+8)` passes
  // for `4x^2+16x+16`. Demanding full factorization would reject sound content
  // — the GCF-only exercises whose prompts say "by taking out the greatest
  // common factor" legitimately answer `-7a(a^2-3a+2)` — and a rule that fires
  // on correct content is a bug in the rule. Ruling out the printed polynomial
  // is the whole job here.
  // It does read one thing inside the factors: a numeral fraction left
  // unreduced (`(p-\frac{2}{12})^2`) is unfinished writing, not a shape
  // choice (numeralFractionsReduced).
  factored: (latex) => {
    const product = asFactoredProduct(latex);
    return product !== null && product.compound >= 1 && product.count >= 2 && numeralFractionsReduced(latex)
      && factorSumsFinished(latex);
  },
  // "Factor completely: $2x^2+8x+8$" answers `2(x+2)^2`, and `factored`
  // passes the half-done `(2x+4)(x+2)` and `2(x^2+4x+4)` too. This token is
  // `factored` plus completeness, read against the key (see factorProfile):
  // every polynomial factor primitive over the integers, and at least as many
  // non-constant factors, with multiplicity, as the key has. A key the reader
  // cannot take as an integer-coefficient product (a radical, a fraction
  // coefficient, a list) falls back to the shape check alone — the
  // `reduced-fraction` spirit. A RESPONSE factor it cannot read fails
  // instead: against an integer-coefficient key every correct complete
  // factorization is readable, and failing open let a cancelling pair
  // (`\cdot x\cdot\frac1x`, `(x+1)(x+1)^{-1}`, `|x|\frac{1}{|x|}`) buy the
  // unfinished `(x^2+4)(x^2-4)` the factor count it lacked.
  // Use it where the ask is "Factor" / "Factor completely" and the key is
  // complete; a GCF-only ask takes `gcf-factored`, composed with `factored`
  // when its key is not complete (see the ruling above).
  //
  // …and the sign is carried in front when a numeral can carry it. `2(-x-2)`,
  // `(-x-2)\cdot2` and `(x+2)(-2)` graded `correct` against `-2(x+2)`: each
  // factor is primitive up to a unit, and Gauss's lemma is blind to where
  // the −1 sits (grader residuals, October 13, 2026). With a numeral factor
  // other than ±1 or a bare variable factor written (`2(-x-2)`, `x(-x-2)`),
  // and the key's own polynomial factors leading positive, no polynomial
  // factor may lead negative (every term of its highest degree negative) and
  // no factor after the first may carry a written sign
  // (writesTrailingFactorSign). The rule is read against the key so a source
  // key written `x(1-2x)` still grades itself; with no monomial to absorb it
  // the sign stays free: `(1-2x)(x+3)`, `-(2-x)(x+3)`; and `-x(x+2)`,
  // `-(x+2)\cdot2` write their sign in front.
  'factored-completely': (latex, answer) => {
    if (!FORM_PREDICATES.factored(latex)) return false;
    const key = answer ? factorProfile(answer) : null;
    if (key === null || !key.integral) return true;
    const response = factorProfile(latex);
    if (response === null || !response.primitive || response.count < key.count) return false;
    if (key.negativeLead) return true;
    return !((response.numeral || response.monomial) && (response.negativeLead || writesTrailingFactorSign(latex)));
  },
  // "Factor the greatest common factor from $8a^3b+2a^2b^2-6ab^3$" answers
  // `2ab(4a^2+ab-3b^2)`, which is not complete, so it keeps `factored` — and
  // `factored` passed a common factor taken out only in part
  // (`2(4a^3b+a^2b^2-3ab^3)`, `-7(a^3-3a^2+2a)`), and on "factor out a
  // negative GCF" the positive one (`4b(-b^2+4b-2)` for `-4b(b^2-4b+2)`;
  // Intermediate Algebra 6.1, October 3, 2026). The GCF is all taken out
  // exactly when every polynomial factor left is primitive — no integer and
  // no variable common to its terms — and then, by Gauss's lemma, the
  // monomial outside is the key's up to sign; the sign is the book's rule
  // (a negative leading coefficient goes out with the GCF), so it is read
  // against the key's. Factoring further is allowed. A key the reader
  // cannot take as an integer-coefficient product falls back to `factored`.
  'gcf-factored': (latex, answer) => {
    if (!FORM_PREDICATES.factored(latex)) return false;
    const key = answer ? factorProfile(answer) : null;
    if (key === null || !key.integral) return true;
    const response = factorProfile(latex);
    return response !== null && response.primitive && response.negative === key.negative;
  },
  // "Write $y=-x^2+2x-4$ in standard form" answers $y=-(x-1)^2-3$ — completing
  // the square changes the shape, not the value, so the printed general form
  // grades `correct` by construction. The §6 "standard form" class, vertex
  // half: the response (after an optional written `y=` / `x=` / `f(x)=`
  // label) must be a single `a·(binomial)^2` term plus at most a constant.
  //
  // Read off the parse: a power of a sum survives canonicalization (that is
  // what `factored` already relies on), while the general form's `2x^2` is a
  // power of a bare symbol and can never satisfy the squared-binomial test.
  // Both orientations pass — $a(x-h)^2+k$ and the horizontal $a(y-k)^2+h$ are
  // the same shape in the other variable, and a predicate that took one and
  // refused the other would be an asymmetry no exercise chose.
  'vertex-form': (latex) => {
    let expr;
    try {
      expr = parseLatex(preprocess(stripWrittenLabel(bareLatex(latex))));
    } catch {
      return false;
    }
    if (!expr.isValid) return false;
    const isSquaredBinomialTerm = (e) => {
      if (e.operator === 'Negate') return isSquaredBinomialTerm(e.ops[0]);
      if (e.operator === 'Multiply') {
        const compound = e.ops.filter((op) => !isConstantExpr(op));
        return compound.length === 1 && isSquaredBinomialTerm(compound[0]);
      }
      return e.operator === 'Power'
        && e.ops[0].operator === 'Add' && !isConstantExpr(e.ops[0])
        && e.ops[1].isNumberLiteral && e.ops[1].re === 2;
    };
    const terms = expr.operator === 'Add' ? expr.ops : [expr];
    if (!(terms.length <= 2
      && terms.filter(isSquaredBinomialTerm).length === 1
      && terms.every((term) => isSquaredBinomialTerm(term) || isConstantExpr(term)))) return false;
    // The parse has already combined the constants, so the finished writing
    // is read off the LaTeX: the square completed but `+1+4` left for `+5`
    // (`-4(x+1)^2+1+4` graded `correct` against `-4(x+1)^2+5`), a numeral
    // product or power in front, a fraction unreduced or over 1, a sum inside
    // the square left unsimplified, or a written `+0` (Intermediate Algebra
    // 9.7, October 3, 2026). At most two written terms, at most one of them
    // variable-free and that one not zero.
    const bare = stripWrittenLabel(bareLatex(latex)).replace(/\\left\s*|\\right\s*/g, '');
    const written = splitTopLevelTerms(bare).map((term) => term.trim()).filter(Boolean);
    const constants = written.filter((term) => !hasVariableLetter(term));
    return written.length <= 2 && constants.length <= 1
      && !constants.some((term) => /^[+-]?\s*(?:0+(?:\.0*)?|\.0+)$/.test(term))
      && !written.some((term) => NUMERAL_PRODUCT.test(term) || NUMERAL_POWER.test(term))
      && numeralFractionsReduced(bare) && factorSumsFinished(bare);
  },
  // The conic half of the same class: "Write $25x^2+9y^2-100x-54y-44=0$ in
  // standard form" answers $\tfrac{(x-2)^2}{9}+\tfrac{(y-3)^2}{25}=1$, again
  // value-equal to the printed subject by construction. The response must be
  // an equation whose one side is exactly `1` and whose other side is a sum
  // or difference of at least two fractions, each a coefficient-1 squared
  // term ($x^2$, $y^2$, or a squared binomial) over a positive integer (a
  // bare squared term counts as over the unwritten 1). A
  // numerator that keeps its general-form coefficient (`\frac{9x^2}{144}`)
  // fails — that division was the step the exercise asks for.
  //
  // Read off the LaTeX like `single-fraction`, because the engine folds a
  // numeral quotient before any predicate can see it. A `/`-written quotient
  // (`x^2/16`) counts as a fraction too — MathLive converts a typed `/` to
  // `\frac`, but pasted text keeps the slash, and a correct answer must never
  // be rejected over the fraction notation it arrived in.
  'conic-standard-form': (latex) => {
    const sides = splitEquationSides(latex);
    if (!sides) return false;
    const [one, body] = sides[0] === '1' ? sides : [sides[1], sides[0]];
    if (one !== '1') return false;
    // splitTopLevelTerms keeps a LEADING sign on the first term (there is no
    // earlier term to split it from), and the shape test is sign-blind — a
    // hyperbola written with its negative term first,
    // $-\frac{x^2}{16}+\frac{y^2}{4}=1$, is the same standard form.
    const terms = splitTopLevelTerms(body).map((term) => term.trim().replace(/^[+-]\s*/, ''));
    if (terms.length < 2) return false;
    return terms.every((term) => {
      // A bare squared unit is the fraction over 1 with its denominator
      // unwritten — $(y-1)^2-\frac{x^2}{4}=1$ IS the standard form of a
      // hyperbola with $a=1$, and the source prints it that way rather than
      // as $\frac{(y-1)^2}{1}$. The general form still fails on its right
      // side or on a coefficient ($4(y-1)^2-x^2=4$).
      if (isSquaredConicUnit(term)) return true;
      const halves = writtenFractionHalves(term)
        ?? term.match(/^([^/]+)\/(\d+)$/)?.slice(1);
      if (!halves) return false;
      const [numerator, denominator] = halves.map((half) => half.replace(/\s+/g, ''));
      // … or over a reduced fraction, `\frac{y^2}{\frac14}`: a quadric's
      // semi-axis may be a half, and `4y^2` is the general form's term
      // (Calculus Volume 3 Section 2.6, December 22, 2026).
      return isSquaredConicUnit(numerator) && ((/^\d+$/.test(denominator) && Number(denominator) > 0)
        || (denominator.includes('frac') && isFinishedPositive(denominator))
        // … or a whole number squared, `\frac{x^2}{3963^2}`: Section 2.6
        // writes a quadric's semi-axes so. A base above 1, the exponent 2,
        // whichever way the key writes it: x²/a² + y²/b² = 1 with a² written
        // `a^2` IS standard form (the parent's ruling, December 22, 2026 —
        // against a key over `100`, `10^2` was told to write what it wrote).
        || (/^[1-9]\d*\^(?:\{2\}|2)$/.test(denominator) && parseInt(denominator, 10) > 1));
    });
  },
  // The parabola of the same class, in the conic chapter's own shape: "Write
  // $x^2-4x+8y+12=0$ in standard form" answers $(x-2)^2=-8(y+1)$, and the
  // origin cases $y^2=8x$ / $x^2=-6y$ are the same shape with both shifts
  // zero. `vertex-form` cannot serve it — that token wants $a(x-h)^2+k$ on
  // one side of a bare `y=` label, which is the FUNCTION reading the conic
  // chapter deliberately replaces with $(x-h)^2=4p(y-k)$. The response must
  // be an equation whose one side is a single coefficient-1 squared unit
  // ($x^2$, $y^2$, $(x-h)^2$, $(y-k)^2$) and whose other side is one term in
  // the OTHER variable: an optional numeric coefficient (integer, decimal, or
  // written fraction, or radical — the $4p$) on the bare variable or on its shifted
  // binomial, or that variable/binomial over an integer denominator. The
  // general form fails on its term count; $x=\frac{y^2}{8}$ fails because
  // neither side is a bare squared unit; the half-completed
  // $x^2=4x-8y-12$ fails on the sum. Both orientations pass.
  'parabola-standard-form': (latex) => {
    const sides = splitEquationSides(latex);
    if (!sides) return false;
    const variable = String.raw`([a-zA-Z])(?:_\{p+\})?`;
    // A shift is a nonzero integer, as in isSquaredConicUnit: `(y-0)^2=8x`
    // and `y^2=8(x-0)` leave the vertex substituted, not simplified
    // (Intermediate Algebra chapters 11–12 re-review, October 4, 2026).
    const shifted = String.raw`(?:${variable}|\(${variable}${NONZERO_SHIFT}\))`;
    const squaredUnit = new RegExp(String.raw`^${shifted}\^\{?2\}?$`);
    // The 4p may be irrational — a focus at $(\sqrt2,0)$ gives $y^2=4\sqrt2x$ —
    // so a coefficient is an integer/decimal, a written fraction, a radical,
    // or an integer times a radical.
    const radical = String.raw`\\sqrt(?:\{\d+\}|\d)`;
    const coefficient = String.raw`(?:\d+(?:\.\d+)?|\\[tdc]?frac\{[+-]?\d+\}\{\d+\}|\\[tdc]?frac\d\d|\d*${radical})?`;
    const linearTerm = new RegExp(String.raw`^[+-]?${coefficient}(?:\\cdot)?${shifted}$`);
    const linearOverInteger = new RegExp(String.raw`^[+-]?\\[tdc]?frac\{\(?${variable}(?:${NONZERO_SHIFT})?\)?\}\{\d+\}$`);
    // The same quotient written with a slash, $(x-2)^2=(y-1)/2$ — the
    // sibling `conic-standard-form` reads both spellings, and a value-equal
    // response in the very shape the ask names must never report 'form'.
    const linearOverIntegerSlash = new RegExp(String.raw`^[+-]?\(?${variable}(?:${NONZERO_SHIFT})?\)?/\d+$`);
    const letterOf = (match) => match.slice(1).find((group) => group !== undefined);
    const isParabola = (squared, linear) => {
      const unit = squared.match(squaredUnit);
      if (!unit) return false;
      const term = linear.match(linearTerm) ?? linear.match(linearOverInteger)
        ?? linear.match(linearOverIntegerSlash);
      return term !== null && letterOf(unit) !== letterOf(term);
    };
    return isParabola(sides[0], sides[1]) || isParabola(sides[1], sides[0]);
  },
  // The circle of the same class: "Write $x^2+y^2+10x+6y+30=0$ in standard
  // form" answers $(x+5)^2+(y+3)^2=4$. Standard form here is two coefficient-1
  // squared terms against a positive integer ($r^2$) — the printed general
  // form fails on its linear terms alone, and `…=0` fails on the right side.
  'circle-standard-form': (latex) => {
    const sides = splitEquationSides(latex);
    if (!sides) return false;
    // A sphere is the same form with a third squared unit, and its numbers
    // may be halves (Calculus Volume 3 Section 2.2, December 22, 2026): the
    // right side and each shift a positive whole number, a reduced fraction
    // over a denominator other than 1, or a plain decimal —
    // `(x+3)^2+(y-3.5)^2+(z-8)^2=\frac{29}{4}`. Each unit is in its own letter.
    const [radius, body] = isFinishedPositive(sides[0]) ? sides : [sides[1], sides[0]];
    if (!isFinishedPositive(radius)) return false;
    const terms = splitTopLevelTerms(body).map((term) => term.replace(/\s+/g, ''));
    if (terms.length !== 2 && terms.length !== 3) return false;
    const letters = terms.map((term) => SQUARED_SPHERE_UNIT.exec(term)).map((unit) => unit && (unit[1] ?? unit[2])
      && (unit[1] !== undefined || isFinishedPositive(unit[3])) && (unit[1] ?? unit[2]));
    return letters.every(Boolean) && new Set(letters).size === letters.length;
  },
  // "Write the point-slope form of an equation of a line with a slope of $-2$
  // that passes through $(-2,2)$" answers $y-2=-2(x+2)$. The prompt prints
  // nothing to retype, but the engine grades the distributed $y-2=-2x-4$ and
  // the scaled $2y-4=-4(x+2)$ equal to it — restatements the ask exists to
  // rule out (equation-equivalence grading accepts the slope-intercept
  // statement of the line too, so the shape is the whole test). One side
  // must be the bare output
  // variable plus at most a constant, coefficient 1; the other one single
  // term — a constant slope times the bare input variable or an
  // input-variable-plus-constant binomial. Both orientations pass, mirroring
  // `vertex-form`, and the collapsed origin case ($y=-3x$ through $(0,0)$) is
  // point-slope with both subtractions evaluated — rejecting it would reject
  // the authored answer of the degenerate exercise.
  //
  // That origin case is read against the key, though: `y=-3x` is also the
  // slope-intercept form of every line through the origin, and it graded
  // `correct` against `y-3=-3(x+1)`, whose ask names the point (−1, 3)
  // (Precalculus chapters 1–2 re-review, October 4, 2026). Both subtractions
  // left out stand for the point (0, 0), so they pass only where the key's own
  // point is the origin (`y-0=-3(x-0)`, which the parse folds to `y=-3x`).
  'point-slope-form': (latex, answer) => {
    // The bare variable, or variable ± constant with coefficient 1 — the
    // $y-y_1$ side, and equally the binomial inside the slope side's parens.
    const shiftedVariable = (e) => {
      if (e.symbol) return e.symbol;
      if (e.operator !== 'Add' || e.ops.length !== 2) return null;
      const compound = e.ops.filter((op) => !isConstantExpr(op));
      return compound.length === 1 && compound[0].symbol ? compound[0].symbol : null;
    };
    // One $m(x-x_1)$ term: sign and constant factors peeled off a shifted
    // variable, which is returned. An Add here is the distributed form —
    // exactly what fails.
    const slopeBinomial = (e) => {
      if (e.operator === 'Negate') return slopeBinomial(e.ops[0]);
      if (e.operator === 'Multiply') {
        const compound = e.ops.filter((op) => !isConstantExpr(op));
        return compound.length === 1 ? slopeBinomial(compound[0]) : null;
      }
      if (e.operator === 'Divide') {
        return isConstantExpr(e.ops[1]) ? slopeBinomial(e.ops[0]) : null;
      }
      return shiftedVariable(e) === null ? null : e;
    };
    // The point-slope reading of an equation, `{ origin }` (both shifts left
    // out), or null.
    const readPointSlope = (text) => {
      const sides = splitEquationSides(text);
      if (!sides) return null;
      const parsed = sides.map((side) => {
        let expr;
        try {
          expr = parseLatex(preprocess(side));
        } catch {
          return null;
        }
        return expr.isValid ? expr : null;
      });
      if (parsed.some((expr) => expr === null)) return null;
      const pointSlope = (pointSide, slopeSide) => {
        const output = shiftedVariable(pointSide);
        const binomial = slopeBinomial(slopeSide);
        const input = binomial && shiftedVariable(binomial);
        return output !== null && input && output !== input
          ? { origin: Boolean(pointSide.symbol && binomial.symbol) } : null;
      };
      return pointSlope(parsed[0], parsed[1]) ?? pointSlope(parsed[1], parsed[0]);
    };
    const read = readPointSlope(latex);
    if (!read) return false;
    if (read.origin && answer && readPointSlope(answer)?.origin === false) return false;
    const sides = splitEquationSides(latex);
    // The parse has evaluated the numbers, so their writing is read off the
    // LaTeX: the slope formula left unworked (`\frac{1-(-3)}{2}`), an
    // unreduced or sign-unfinished slope (`\frac{4}{2}`, `\frac{2}{-1}`), a
    // numeral product or power, and a point written as arithmetic
    // (`y-(1-4)`, `(x-3+1)`) fail; the substituted point `y-(-3)` passes
    // (Intermediate Algebra 3.3, September 28, 2026).
    return sides.every((side) => !splitTopLevelTerms(side)
      .some((term) => NUMERAL_PRODUCT.test(term) || NUMERAL_POWER.test(term)))
      && numeralFractionsReduced(latex) && lineNumeralsFinished(latex);
  },
  // "Rewrite that same line in slope-intercept form" answers $y=-2x-2$, and
  // the elementary-algebra phrasing "enter the expression that follows $y=$"
  // answers the bare $-2x-2$ — both value-equal to the undistributed
  // $-2(x+2)+2$ and the single fraction $\frac{-x-6}{3}$, which the engine
  // accepts and slope-intercept form is not. After an optional written
  // `y=`/`f(x)=` label (written, not parsed, exactly as in `vertex-form`),
  // the response is at most two terms: at most one linear monomial — a
  // constant coefficient on the bare input variable, nothing left to
  // distribute, no variable under a shared fraction bar — plus at most a
  // constant. A leftover non-label `=` (a point-slope response) fails.
  //
  // A one-letter label must be `y` (or the key's own label letter): the
  // label strip took any letter, so the line solved for x,
  // `x=-\frac{2}{3}y-\frac{2}{3}` — an equation the engine grades equal to
  // `y=-\frac{3}{2}x-1` — passed as slope-intercept form, which is y alone
  // on the left (Elementary Algebra 5, September 27, 2026). A function label
  // (`f(x)=`) still passes.
  //
  // Against a BARE key, though, the label is the quantity's own name: the
  // model `100-10t` answered `d=100-10t` graded `form` where `d(t)=` and `y=`
  // were `correct` (Precalculus chapters 1–2 re-review, October 4, 2026). A
  // letter that is a variable of neither the key nor the response's right
  // side is a label there, as the value grader already reads it; a letter
  // that is one (`t=100-10t`, or the solved-for-x line against a bare key in
  // x) still is not.
  //
  // A subscripted label (`T_n=10+4n`, `a_n=53-3n`) is a sequence's term
  // named the way the book writes it, and reads the same way: its BASE
  // letter is what must be a variable of neither side (the index `n` is the
  // input). It graded `form` against the bare key `10+4n`, the label
  // neither read nor stripped (Precalculus chapters 11–12 re-review,
  // October 12, 2026). Never `y`'s free pass: `y_1=` is a name, not y.
  'slope-intercept-form': (latex, answer) => {
    const labelOf = (text) => bareLatex(text)
      .match(/^([a-zA-Z])(_(?:[a-zA-Z0-9]|\{\s*[a-zA-Z0-9]+\s*\}))?\s*=(?![=<>])/);
    const writtenLetters = (text) => bareLatex(text).replace(/\\[a-zA-Z]+/g, ' ').match(/[a-zA-Z]/g) ?? [];
    const labelMatch = labelOf(latex);
    const label = labelMatch?.[1];
    const subscripted = Boolean(labelMatch?.[2]);
    const fullLabel = labelMatch?.[0].replace(/\s*=$/, '').replace(/[{}\s]/g, '');
    const keyMatch = answer ? labelOf(answer) : null;
    const keyLabel = keyMatch?.[0].replace(/\s*=$/, '').replace(/[{}\s]/g, '');
    const bare = subscripted ? bareLatex(latex).slice(labelMatch[0].length).trim() : stripWrittenLabel(bareLatex(latex));
    const namesBareKey = answer !== undefined && answer !== null && keyMatch == null
      && !writtenLetters(bare).includes(label) && !writtenLetters(answer).includes(label);
    if (label !== undefined && !(label === 'y' && !subscripted) && fullLabel !== keyLabel && !namesBareKey) return false;
    if (bare.includes('=')) return false;
    let expr;
    try {
      expr = parseLatex(preprocess(bare));
    } catch {
      return false;
    }
    if (!expr.isValid) return false;
    const isLinearMonomial = (e) => {
      if (e.symbol) return true;
      if (e.operator === 'Negate') return isLinearMonomial(e.ops[0]);
      if (e.operator === 'Multiply') {
        const compound = e.ops.filter((op) => !isConstantExpr(op));
        return compound.length === 1 && Boolean(compound[0].symbol);
      }
      if (e.operator === 'Divide') {
        return isConstantExpr(e.ops[1]) && isLinearMonomial(e.ops[0]);
      }
      return false;
    };
    const terms = expr.operator === 'Add' ? expr.ops : [expr];
    if (!(terms.length <= 2
      && terms.filter((term) => isLinearMonomial(term)).length <= 1
      && terms.every((term) => isLinearMonomial(term) || isConstantExpr(term)))) return false;
    // The parse has already combined `1-5` and reduced `\frac{2}{4}`, so the
    // finished writing is read off the LaTeX: at most one written constant
    // term, at most two terms, no numeral product or power left, and every
    // fraction reduced — `y=\frac12x+1-5` and `y=\frac{2}{4}x-4` graded
    // `correct` (Elementary Algebra knowledge check 1–5, September 27, 2026).
    const written = splitTopLevelTerms(bare.replace(/\\left\s*|\\right\s*/g, ''))
      .map((term) => term.trim()).filter(Boolean);
    // A written zero term (`2x+0`) and a parenthesized sum (`2(x-0)`, the
    // point-slope product through the origin) are the unworked origin-point
    // forms the parse folds to `2x`: both graded `correct` against `2x` and
    // `y=2x` (Precalculus chapters 1–2 re-review, October 4, 2026). A lone
    // `0` (the line y = 0) is the answer, not decoration.
    if (written.length > 1 && written.some(isZeroTerm)) return false;
    if (written.some((term) => [...term.matchAll(/\(([^()]*)\)/g)]
      .some(([, inner]) => splitTopLevelTerms(inner).filter((piece) => piece.trim()).length > 1))) return false;
    return written.length <= 2
      && written.filter((term) => !hasVariableLetter(term)).length <= 1
      && !written.some((term) => NUMERAL_PRODUCT.test(term) || NUMERAL_POWER.test(term))
      && numeralFractionsReduced(bare) && termFractionsReduced(bare)
      // …and every number finished: the unworked slope formula
      // `y=\frac{-3-1}{1-(-2)}x`, `y=(2+1)x-4`, `y=\frac{4}{-3}x` and
      // `y=2x-(-3)` graded `correct` (Intermediate Algebra 3.3, September
      // 28, 2026).
      && lineNumeralsFinished(bare, { signs: true });
  },
  // "Convert the equation from logarithmic to exponential form: $3=\log_7
  // 343$" answers $343=7^3$ — two true statements the engine grades equal, so
  // only the written notation separates them. The conversion is complete
  // exactly when no logarithm is left.
  // "Write the inequality … with the boundary line $x+y=3$. Keep $x+y$ on the
  // left side, as the boundary line is written": every half-plane restatement
  // (`y\ge3-x`) grades equal in value, so the standard-form writing is a
  // shape — every variable term on one side (a numeral coefficient at most,
  // each letter once), one numeral on the other, either orientation, an `=`
  // or one order relation between them, fractions reduced.
  'line-standard-form': (latex) => {
    const text = bareLatex(latex).replace(/\\left\s*|\\right\s*/g, '');
    let sides = splitAtTopLevel(text, ORDER_RELATION);
    if (sides.length === 1) sides = splitAtTopLevel(text, /^=(?![=<>])/);
    if (sides.length !== 2 || sides.some((side) => !side)) return false;
    const at = sides.findIndex(hasVariableLetter);
    if (at === -1 || hasVariableLetter(sides[1 - at])) return false;
    const constant = sides[1 - at].trim();
    if (asDecimal(constant) === null && asFraction(constant) === null) return false;
    const letters = [];
    for (const term of splitTopLevelTerms(sides[at]).map((t) => t.trim()).filter(Boolean)) {
      const match = term.replace(/^[+-]\s*/, '').match(
        /^(?:(?:\d+(?:\.\d+)?|\\[tdc]?frac\s*(?:\{\s*\d+\s*\}|\d)\s*(?:\{\s*\d+\s*\}|\d))\s*(?:\\cdot\s*)?)?([a-zA-Z])$/,
      );
      if (!match) return false;
      letters.push(match[1]);
    }
    return letters.length >= 1 && new Set(letters).size === letters.length && numeralFractionsReduced(text)
      // `x+y\ge\frac{6}{-2}` and `\frac{-6}{-2}` are sign work left undone.
      && lineNumeralsFinished(text);
  },
  // With a conversion KEY the token reads the key, as `translation` does: the
  // value path compares an equation's sides by value, so `64=64`, `64=2^6`
  // and `64=8^2` all graded `correct` against `64=4^3` ("Convert to
  // exponential form: $3=\log_4 64$") — none of them the conversion. The
  // response must be one power equal to a log-free number with the key's
  // base, exponent and number (conversionTriples). A key that is no
  // conversion equation (`100` for an evaluate ask) keeps the absence test.
  'exponential-form': (latex, answer) => conversionFormHolds(latex, answer, 'power')
    ?? !LOG_NAME.test(bareLatex(latex)),
  // The mirror conversion, "Convert to logarithmic form: $3^2=9$", keyed
  // `\log_3 9=2`: the value path reads both sides as the number 2, so `2=2`
  // and `\log_2 4=2` graded `correct` (Intermediate Algebra 10.3, October 3,
  // 2026). One logarithm equal to a log-free exponent, with the key's base,
  // argument and value. With no conversion key it asks only for that shape.
  'logarithmic-form': (latex, answer) => conversionFormHolds(latex, answer, 'log')
    ?? conversionTriples(latex, 'log').length > 0,
  // "Change the function $y=3(0.5)^x$ to one having $e$ as the base" answers
  // $3e^{(\ln 0.5)x}$ — the SAME function, so the printed subject grades
  // `correct` by construction and only the written base can refuse it. The
  // conversion is finished exactly when no base other than $e$ is raised to
  // an exponent that involves the variable. A power with a numeric exponent
  // (`x^2`) is a power function, not an exponential, and is left alone.
  'base-e': (latex) => {
    const bare = bareLatex(latex).replace(/\\left\s*|\\right\s*/g, '');
    for (let i = bare.indexOf('^'); i !== -1; i = bare.indexOf('^', i + 1)) {
      const exponent = bare[i + 1] === '{'
        ? readBalancedGroup(bare.slice(i + 1), 0)?.[0] ?? ''
        : bare.slice(i + 1, i + 2);
      // Only an exponent carrying the variable makes this an exponential.
      if (!/[a-zA-Z]/.test(exponent.replace(/\\[a-zA-Z]+/g, ''))) continue;
      const before = bare.slice(0, i).replace(/\s+$/, '');
      const base = before.endsWith(')')
        ? before.slice(before.lastIndexOf('(') + 1, -1)
        : before.match(/(?:\\[a-zA-Z]+|[0-9.]+|[a-zA-Z])$/)?.[0] ?? '';
      if (base.replace(/\s+/g, '') !== 'e') return false;
    }
    return true;
  },
  // "Find the exponential function through these two points", "write the
  // model": no token pinned an exponential-model key, so the half-worked
  // `6\cdot125^{x/3}`, `6(\sqrt[3]{125})^x`, `\frac{750}{125}(5)^x` and
  // `6\cdot5^x\cdot1` graded `correct` against `6(5)^x` (Precalculus chapter
  // 4 re-review, October 4, 2026). Read off the writing, after any label:
  //
  //   response := model-term (± constant)?      (either order)
  //   model-term := coefficient? power | power coefficient?
  //   power := numeral-base ^ (-)?rate? variable | e ^ (-)?rate? variable
  //
  // Every coefficient, base, rate and constant a finished numeral
  // (isFinishedModelNumeral, modelExponentRate, untakenPower); `\cdot`,
  // `\times`, juxtaposition and parentheses all multiply; a power in
  // parentheses (`6(5^x)`) is read through them. The constant is the
  // vertical shift of `90e^{-0.008377t}+75` and `-10^x+7` (Precalculus 4.2);
  // the coefficient may be an initial-value symbol, `A_0e^{\frac{\ln2}{3}t}`
  // (4.7), whose exact rate is finished too. `(e^{0.5})^x` is the power left
  // to take: its base is no numeral.
  'exponential-model': (latex) => readExponentialModel(latex) !== null,
  // "Use properties of logarithms to write $\log_5 25ab$ as a sum of
  // logarithms" answers $2+\log_5 a+\log_5 b$. Every written logarithm must
  // take an argument the log rules cannot break apart, so the printed
  // compound argument (`25ab`, a radical, a quotient, a power) is what fails.
  // A response with no logarithm at all passes: a fully-simplified expansion
  // can evaluate every term away, and there is nothing left unexpanded to
  // reject.
  //
  // `\ln` counts. The opener used to match only `\log`, so a natural-log
  // expression entered the loop zero times and the predicate returned true
  // for EVERY input — it failed open on exactly the prompts §4.5 is built
  // from, and a learner could pass by retyping `\ln(3x^2y)`.
  //
  // An argument that is a top-level SUM is accepted, because no log rule
  // splits a sum: `\ln(x+3)+\ln(x-1)` is the fully expanded form of
  // `\ln((x+3)(x-1))`, and demanding a bare atom there would reject the
  // correct answer — a rule firing on sound content. Only a product,
  // quotient, power, or juxtaposition is still expandable.
  //
  // Two more refusals (Intermediate Algebra 10.4, October 3, 2026). An
  // unbraced argument was read only up to its caret, so `\log_2 x^4` — the
  // Power Property left unapplied — and the retyped prompt `\log_2 3^7`
  // passed: a `^` right after the argument makes it a power. And a logarithm
  // of a numeral whose value is rational (`\log 10000`, `\log_9 9`,
  // `\log_4 2`, `\log 1`) — or of its own base (`\ln e`, `\log_b b`) — is a
  // number left unevaluated on a "simplify, if possible" ask; an irrational
  // one (`\log_2 5`, `\ln 3`) is a finished term.
  //
  // Three more (Precalculus 4.5, October 4, 2026). A sum argument that is a
  // polynomial factoring over the integers is a product still to split:
  // `-\ln(x^2-9)` for `-\ln(x+3)-\ln(x-3)` (reduciblePolynomialArgument). A
  // composite whole-number argument is too, when the key writes every
  // whole-number argument prime — the How To "expresses each whole number
  // factor as a product of primes", so `\log_b(14)` for
  // `\log_b(2)+\log_b(7)`. And written numeral arithmetic on the
  // coefficients — `\frac13\cdot2\ln x`, or a coefficient on a parenthesized
  // group of logarithms, `\frac12(3\log x-4\log y)` — is the distribution
  // left undone, unless the key itself is written factored out that way
  // (Intermediate Algebra 10.4's `\frac{1}{5}(4\log_4 x-…)`).
  'expanded-logarithms': (latex, answer) => {
    const bare = bareLatex(latex);
    const writing = logWriting(bare);
    if (writing === null) return false;
    for (const { argument: written, after, base } of writing.calls) {
      // A negated argument is a reflection, and no log rule splits it: the
      // key `\log_2(-(x-1))` graded `form` against itself, its leading sign
      // read as a product left to break apart (grader residuals, October 13,
      // 2026). The sign comes off one atom (`-x`) or one parenthesized sum
      // (`-(x-1)`), which is then read as any argument is, so
      // `-(x^2-1)` still fails on its factor; `-(x)` and `-2x` stay refused.
      const argument = unnegatedLogArgument(written);
      if (!irreducibleLogArgument(argument) || /^\s*\^/.test(after)) return false;
      if (logEvaluatesRationally(base, argument.replace(/\s+/g, ''))) return false;
      if (reduciblePolynomialArgument(argument)) return false;
    }
    const key = answer === undefined ? null : logWriting(bareLatex(answer));
    if (key !== null) {
      const composite = (calls) => calls.some(({ argument }) => /^\d+$/.test(argument.trim())
        && Number(argument) > 3 && !isPrime(Number(argument)));
      if (composite(writing.calls) && !composite(key.calls)) return false;
      if (writing.groupsOfLogarithms && !key.groupsOfLogarithms) return false;
    }
    return !writesNumeralProduct(bare);
  },
  // "Rewrite $\log_{0.5}(8)$ as a quotient of natural logarithms" is keyed
  // `\frac{\ln(8)}{\ln(0.5)}`, and the common-log quotient
  // `\frac{\log 8}{\log 0.5}` is the same number, so only the written base
  // can refuse it (Precalculus 4.5, October 4, 2026). At least one
  // logarithm, every one of them natural: `\ln`, or `\log_e`.
  'natural-log': (latex) => {
    const bare = bareLatex(latex);
    const calls = [...bare.matchAll(/\\(ln|log)(?![a-zA-Z])\s*(?:_\s*(\{\s*e\s*\}|e))?/g)];
    return calls.length > 0 && calls.every((call) => call[1] === 'ln' || call[2] !== undefined);
  },
  // "Find the exact value of $\cos\left(\tfrac{\pi}{4}\right)$" answers
  // $\tfrac{\sqrt2}{2}$ — and the printed subject IS that value, so retyping
  // the prompt grades `correct`. The step the ask names is carrying the
  // evaluation out, and it is finished exactly when no trigonometric function
  // is left to evaluate. Same absence test as `exponential-form`, over the
  // trigonometric names instead of the logarithmic ones; `\sin^{-1}` and
  // `\arcsin` are both spellings of the same unevaluated application, so the
  // inverse asks of §6.3 are covered by the same predicate. An absence test
  // needs no closed-world grammar: no value-preserving decoration can REMOVE
  // ink, so nothing a learner appends can buy the shape.
  //
  // The name ends at the next non-letter, never at `\b`: a numeral run
  // straight on — `\cos45^\circ`, `\sin135^\circ` — leaves no word boundary
  // after the name, so the unspaced retype read as "no function left" and
  // graded `correct` while `\cos 45^\circ` was `form` (Precalculus chapters
  // 5–6 re-review, October 4, 2026). `TRIG_NAME`'s boundary; the value path
  // always read it right.
  'evaluated-trig': (latex) => !TRIG_NAME.test(bareLatex(latex)),
  // "Simplify $(\tan t)(\cos t)$" answers $\sin t$ — value-equal to the
  // printed product by the quotient identity, so the prompt retyped back
  // grades correct and only the writing separates them. `evaluated-trig`
  // cannot be the token here: the answer IS a trigonometric function, and
  // requiring none would refuse it. What the ask names is CONDENSING to one
  // function, so the test counts applications instead of forbidding them —
  // `single-logarithm`'s job, one function family over.
  //
  // Deliberately NOT `single-logarithm`'s stricter "the term IS the function"
  // rule: a simplification legitimately answers $2\sin t$ or $-\sqrt3\cos t$,
  // where the coefficient is part of the simplified result rather than an
  // unapplied step. Counting is still a one-way test — no value-preserving
  // rewrite removes an application it does not have — so it needs no
  // closed-world grammar and fails open on writing it cannot read.
  //
  // The one application is not written under a fraction bar unless the key
  // writes its own there: `\frac{1}{\cot t}` against `\tan t` and
  // `\frac{1}{\cos t}` against `\sec t` — the reciprocal identity half
  // applied — graded `correct` (Precalculus chapters 5–6 re-review, October
  // 4, 2026). A key such as 7.1's `\frac{1}{\sin x}` ("in terms of
  // $\sin x$") puts its function in a denominator on purpose, and with no key
  // the test is not read.
  //
  // …and the one application is the KEY's: the same function on an argument
  // of the same value. `\cos(\frac{\pi}{2}-t)` against `\sin t` (the
  // cofunction prompt retyped), `\sin(-t)` against `-\sin t` (the odd step
  // undone) and `\sin(t+2\pi)` each write one application and graded
  // `correct` (Precalculus chapters 5–6 re-review, round 2, October 4, 2026).
  // Read off the parse, which keeps the function and its argument as written
  // (`\cos2\theta` is Cos(2θ)); the argument is compared by value, so
  // `\tan(\frac{x}{10})` and `\tan(0.1x)` meet the key `\tan(x/10)`, and its
  // writing is held to `no-like-terms` (`\tan(\frac{3x}{2}-\frac{7x}{5})`).
  // The rest of the response is finished numeral work: no bar over 1, no
  // written ×1, no coefficient of 1, no zero term (`\frac{\sin t}{1}`,
  // `\sin t\cdot1`). A different function of the same value is the identity
  // the ask names left unapplied — `\csc x` against 7.1's "in terms of
  // $\sin x$" key `\frac{1}{\sin x}`, `1-\cos^2\theta` against `\sin^2\theta`.
  'single-trig-function': (latex, answer) => {
    const bare = bareLatex(latex);
    if ((bare.match(new RegExp(TRIG_NAME.source, 'g')) || []).length !== 1) return false;
    if (answer !== undefined && !writesTrigInDenominator(answer) && writesTrigInDenominator(latex)) return false;
    if (!termFractionsReduced(bare) || writesUnfinishedTerms(bare) || WRITES_TIMES_ONE.test(bare)) return false;
    if (trigArguments(bare).some((argument) => !FORM_PREDICATES['no-like-terms'](argument))) return false;
    if (answer === undefined) return true;
    try {
      const [mine, key] = [latex, answer].map((text) => trigApplications(parseLatex(preprocess(text))));
      if (key.length !== 1) return true;
      return mine.length === 1 && mine[0].operator === key[0].operator && equivalent(mine[0].ops[0], key[0].ops[0]);
    } catch {
      return true;
    }
  },
  // "Write $\sin x\cos y$ as a sum" (product-to-sum) and "rewrite with no
  // exponent higher than 1" (power reduction) answer with a sum of single
  // trigonometric applications, and the printed product or power is
  // value-equal to it: `\sin(x)\cos(x)+\sin(y)\cos(y)` passed
  // `expanded no-like-terms` against `\frac12\sin(2x)+\frac12\sin(2y)`, and
  // `\cos x\cos\frac{2\pi}{3}-\sin x\sin\frac{2\pi}{3}` (the sum formula
  // with its special-angle factors left unevaluated) against
  // `-\frac12\cos x-\frac{\sqrt3}{2}\sin x` (Precalculus chapters 7–8
  // re-review, October 5, 2026). Read off the parse, which keeps products and
  // powers as written: no product holds two factors that write a
  // trigonometric function, no power of a writing that holds one
  // (`\cos^2(2x)`, `(1-\cos(6x))^2`), and no function under a bar
  // (`\frac{\sin x}{\cos x}`). An argument is the function's own business;
  // compose `no-like-terms` for finished numerals.
  'no-trig-products': (latex) => {
    let expr;
    try {
      expr = parseLatex(preprocess(latex));
    } catch {
      return false;
    }
    if (!expr.isValid) return false;
    const holdsTrig = (e) => TRIG_OPERATORS.has(e.operator) || (e.ops ?? []).some(holdsTrig);
    const unfinished = (e) => {
      if (TRIG_OPERATORS.has(e.operator)) return false;
      if ((e.operator === 'Power' || e.operator === 'Square') && holdsTrig(e.ops[0])
        && !(e.operator === 'Power' && e.ops[1].isNumberLiteral && e.ops[1].re === 1)) return true;
      if (e.operator === 'Multiply' && e.ops.filter(holdsTrig).length > 1) return true;
      if (e.operator === 'Divide' && holdsTrig(e.ops[1])) return true;
      return (e.ops ?? []).some(unfinished);
    };
    return !unfinished(expr);
  },
  // Sum-to-product: "Write $\sin(3\theta)+\sin\theta$ as a product" answers
  // `2\sin(2\theta)\cos\theta`, and the printed sum is value-equal to it, so
  // the item sat as multiple choice — `single-term` and `factored` both
  // refused the key itself (Precalculus chapters 7–8 re-review, October 5,
  // 2026). The response is one product: an optional finished numeral
  // coefficient and trigonometric applications (a power of one allowed),
  // nothing added, every argument finished (`no-like-terms`, degree marks
  // off, so `\frac{3\theta+\theta}{2}` is refused). With a key, the
  // applications are the KEY's: the same functions on arguments of the same
  // values, in any order — `\cos(-\theta)` for `\cos\theta` is the even
  // identity left unapplied.
  'trig-product': (latex, answer) => {
    const bare = bareLatex(latex);
    if (!termFractionsReduced(bare) || writesUnfinishedTerms(bare) || writesNumeralProduct(bare)
      || WRITES_TIMES_ONE.test(bare)) return false;
    if (trigArguments(bare).some((argument) => !FORM_PREDICATES['no-like-terms'](argument.replace(DEGREE_MARK, '')))) return false;
    let expr;
    try {
      expr = parseLatex(preprocess(latex));
    } catch {
      return false;
    }
    if (!expr.isValid) return false;
    let product = expr.operator === 'Negate' ? expr.ops[0] : expr;
    if (product.operator === 'Divide' && product.ops[1].isNumberLiteral) product = product.ops[0];
    const factors = product.operator === 'Multiply' ? product.ops : [product];
    const isApplication = (e) => TRIG_OPERATORS.has(e.operator)
      || (e.operator === 'Power' && TRIG_OPERATORS.has(e.ops[0].operator) && e.ops[1].isNumberLiteral)
      || (e.operator === 'Square' && TRIG_OPERATORS.has(e.ops[0].operator));
    const isConstant = (e) => e.unknowns.length === 0 && trigApplications(e).length === 0;
    if (!factors.every((e) => isApplication(e) || isConstant(e))) return false;
    const mine = factors.filter(isApplication).flatMap(trigApplications);
    if (mine.length < 1) return false;
    if (answer === undefined) return true;
    try {
      const key = trigApplications(parseLatex(preprocess(answer)));
      if (key.length !== mine.length) return false;
      const left = [...mine];
      return key.every((wanted) => {
        const at = left.findIndex((have) => have.operator === wanted.operator && equivalent(have.ops[0], wanted.ops[0]));
        if (at === -1) return false;
        left.splice(at, 1);
        return true;
      });
    } catch {
      return true;
    }
  },
  // "Evaluate $\log_2 8$" answers 3, the same hazard one function over. The
  // predicate is `exponential-form`'s, and the duplication is deliberate:
  // §6's rule is that the feedback has to name the step the exercise asks
  // for, and "write it in exponential form, with no logarithm left" describes
  // a conversion the learner was never asked to make. The phrase is the
  // difference, exactly as `single-power` exists apart from `lowest-terms`.
  // `\ln1` ran the numeral on with no `\b` after the name and graded
  // `correct` against `0` — `evaluated-trig`'s unspaced hole, one family over
  // (Precalculus chapters 5–6 re-review, October 4, 2026).
  'evaluated-logarithm': (latex) => !LOG_NAME.test(bareLatex(latex)),
  // "Translate into an algebraic equation: The sum of $7$ and $6$ gives $13$"
  // is keyed `7+6=13`, and ANY true numeric equation — `13=13`, `10+3=13` —
  // is equivalent to it in value, as `y=12` is to `2(y-4)=16`. The ask is the
  // writing itself, so the response must be the key as written: the same
  // operands in the same order (a translation keeps the sentence's order),
  // up to spacing, multiplication and division spellings, implicit
  // multiplication, and which side of the `=` each half sits on. It reads
  // the key, as the two conversion forms do; with no key it admits nothing.
  translation: (latex, answer) => {
    if (answer === undefined) return false;
    const student = translationSides(latex);
    const key = translationSides(answer);
    if (!student || !key || student.length !== key.length) return false;
    if (student.join('=') === key.join('=')) return true;
    return key.length === 2 && student[0] === key[1] && student[1] === key[0];
  },
  // "Convert $\tfrac{5\pi}{4}$ radians to degrees" answers $225^\circ$, and
  // the engine converts `^\circ` as an exact operator — $225^\circ$ and
  // $\tfrac{5\pi}{4}$ are the SAME value to it, so the printed subject grades
  // correct and only the written unit separates the two.
  //
  // Presence of a degree symbol is not enough: `\frac{5\pi}{4}+0^\circ` wears
  // one without moving the value. So the response has to BE a degree measure
  // — one load-bearing term, ending in the symbol, on a plain numeric head —
  // the closed-world shape `percent` uses against the identical attack.
  //
  // The mark is DEGREE_MARK's, not a literal `^\circ`, so every spelling the
  // parse path folds into π/180 satisfies the token that names it.
  degrees: (latex) => {
    const terms = loadBearingTerms(bareLatex(latex));
    if (terms.length !== 1) return false;
    const head = terms[0].trim().match(DEGREE_MARK_AT_END);
    if (!head) return false;
    const value = head[1].trim();
    // The head is a FINISHED count: `\frac{720}{3}^\circ` graded `correct`
    // against `240^\circ`, the division written under the mark, while
    // `\frac{720^\circ}{3}` was already refused (Precalculus chapters 5–6
    // re-review, October 4, 2026). A fraction head is held to `lowest-terms`'s
    // rule — reduced, one sign, no bar over 1 — so `\frac{45}{2}^\circ` and
    // `22\frac12^\circ` still pass, and an integer is never a fraction. A
    // mixed number's fraction is proper. Sums and products under the mark
    // (`(600-360)^\circ`, `{240+0}^\circ`) were never a numeral head.
    const fraction = asFraction(value) ?? asMixedNumber(value);
    if (!fraction) return asDecimal(value) !== null;
    if (fraction.negativeDenominator || fraction.signs > 1 || fraction.denominator === 1) return false;
    if (fraction.whole !== undefined && fraction.numerator >= fraction.denominator) return false;
    return gcd(fraction.numerator, fraction.denominator) === 1;
  },
  // The mirror ask — "Convert $225^\circ$ to radians", keyed
  // $\tfrac{5\pi}{4}$ — needs the opposite test, and needs it to be an
  // ABSENCE: a radian measure has no notation of its own (2 radians is
  // written `2`), so there is no shape to require, only the degree symbol to
  // rule out. That refuses the printed subject retyped back, which is the
  // whole job — but only if it rules out every spelling of the symbol, so it
  // reads DEGREE_MARK too. Narrowing from the old `\circ` to the mark also
  // stops a bare `\circ` (function composition, which carries no angle) from
  // failing a form it never violated.
  radians: (latex) => !DEGREE_MARK_ANYWHERE.test(bareLatex(latex)),
  // A differential, `<expression> d<variable>` (see "Differentials" above
  // checkAnswer, where differentialVerdict grades the value and the writing
  // together): for a caller that asks about the writing alone, it carries
  // the differential of the key's variable — of any letter with no key.
  differential: (latex, answerRaw) => {
    const key = answerRaw === undefined ? null : readDifferentialKey(answerRaw);
    const text = differentialText(latex).replace(DIFFERENTIAL_LABEL, '');
    return key ? differentialMark(key.variable).test(text) : /(?<!\\[a-zA-Z]*)d\s*[a-zA-Z]/.test(text);
  },
  // A general antiderivative, `<expression>+C` (see "General antiderivatives"
  // above checkAnswer; constantVerdict grades it): the writing alone carries
  // one top-level `+C`.
  'plus-constant': (latex) => {
    const body = withoutAntiderivativeLabel(constantText(latex));
    return body !== null && signedTopLevelTerms(body).filter((term) => PLAIN_CONSTANT_TERM.test(term)).length === 1;
  },
  // A general solution (see "General solutions" above checkAnswer;
  // solutionVerdict grades the family): the writing alone holds a `C`.
  'general-solution': (latex, answerRaw) => symbolLetters(constantText(latex)).some((letter) => letter === 'C' || letter === 'c')
    // …or, to a key with two numbered constants, a numbered letter.
    || (answerRaw != null && readSolutionKey(answerRaw)?.constants.length === 2 && /[a-zA-Z]\s*_/.test(constantText(latex))),
  // A vector's two writings (see "Vectors" above checkAnswer). checkAnswer
  // never reaches these — vectorVerdict grades the components and the
  // writing — and checkForm reads a vector through vectorFormHolds, where the
  // other tokens are per-component forms; alone, each names its writing.
  'component-form': (latex) => vectorWriting(latex).kind === 'bracket',
  'unit-vector-form': (latex) => {
    const basis = vectorWriting(latex).kind === 'other' ? basisDecomposition(latex, ['i', 'j', 'k']) : null;
    return basis !== null && !basis.unfinished;
  },
};

/**
 * "Solve the formula $7x+y=11$ for $y$" answers $y=11-7x$ — the same
 * condition as the printed formula, so equation-equivalence grading accepts
 * the prompt retyped back and only the isolation separates the two. The
 * variable is named in the token (`solved:y`) because isolation alone cannot
 * be the test: "Solve $x=5y-10$ for $y$" prints an equation that is already
 * solved — for $x$ — and proportional to the key, so an unparameterized
 * shape check would pass the very retype the token exists to reject. The
 * named variable must be written alone on one side and be absent from the
 * other; command names are stripped before the absence check (the `t` of
 * `\tfrac` is not the variable `t`), exactly as readFunctionNotation's `y`
 * guard reads its remainder.
 */
function writtenSolvedFor(latex, variable) {
  return solvedForSide(latex, variable) !== null;
}

/** The side opposite the isolated `variable` (see writtenSolvedFor), or null when it is not isolated. */
function solvedForSide(latex, variable) {
  // An inequality solved for the variable counts too — `y\ge-2x+3` for an
  // ask that pins "solved for y" (Elementary Algebra 4.7, September 27, 2026).
  const relationSides = splitAtTopLevel(bareLatex(latex).replace(/\\left\s*|\\right\s*/g, ''), ORDER_RELATION)
    .map((side) => side.replace(/\s+/g, ''));
  const sides = splitEquationSides(latex)
    ?? (relationSides.length === 2 && relationSides.every(Boolean) ? relationSides : null);
  if (!sides) return null;
  const isolated = (lone, rest) => lone === variable
    && !rest.replace(/\\[a-zA-Z]+/g, ' ').includes(variable);
  if (isolated(sides[0], sides[1])) return sides[1];
  if (isolated(sides[1], sides[0])) return sides[0];
  return null;
}

/**
 * The written sides of an equation, normalized for the `translation` form:
 * spacing, `\cdot`/`\times`/`*`, `\div`/`/`/`\frac`, a parenthesized
 * single term, braces around one character, and implicit multiplication all
 * read alike, so `2(y-4)=16` and `2\cdot\left(y-4\right)=16` are one
 * writing. null when there is no `=` at all.
 */
function translationSides(latex) {
  let text = bareLatex(latex)
    .replace(/[−–]/g, '-')
    .replace(/\\(?:cdot|times|ast)|×|·/g, '*')
    .replace(/\\div|÷/g, '/')
    .replace(/(\d),(?=\d{3}\b)/g, '$1')
    .replace(/\\\$/g, '')
    .replace(/\s+/g, '')
    // `2.50` and `2.5` are one numeral: a price written either way.
    .replace(/(\d\.\d*?)0+(?!\d)/g, '$1')
    .replace(/(\d)\.(?!\d)/g, '$1');
  for (let i = 0; i < 4; i += 1) {
    text = text.replace(/\\[tdc]?frac(?:\{([^{}]*)\}|(\w))(?:\{([^{}]*)\}|(\w))/g,
      (_, a1, a2, b1, b2) => `(${a1 ?? a2})/(${b1 ?? b2})`);
  }
  text = text.replace(/\{(\w)\}/g, '$1');
  for (let i = 0; i < 4; i += 1) text = text.replace(/\(([\w.]+)\)/g, '$1');
  text = text
    .replace(/([\w.)])(?=\()/g, '$1*')
    .replace(/(\))(?=[\w])/g, '$1*')
    .replace(/(\d)(?=[a-zA-Z])/g, '$1*');
  const sides = text.split(/=/);
  return sides.length >= 2 && sides.every(Boolean) ? sides : null;
}

/* --------------------------------------------------------------------------
 * Conversions between exponential and logarithmic form
 *
 * `b^y=x` and `\log_b x=y` state one relation among three numbers — the base
 * b, the exponent y and the number x — and a conversion is right exactly when
 * it keeps all three. Reading them is the whole check: two true equations
 * with equal side values (`64=2^6` and `64=4^3`) are different conversions,
 * and an identity key (`1=x^0`, from $0=\log_x 1$) is the right answer even
 * though the equation path cannot compare two identities.
 * ------------------------------------------------------------------------ */

const LOG_NAME = /\\log|\\ln(?![a-zA-Z])/;

/**
 * A side written as ONE power `b^y` — read from the writing, because the
 * engine folds `4^3` to 64 even uncanonicalized. The base must be a single
 * atom (a numeral, a letter, `e`, or a bracketed group) and the exponent a
 * braced group or one character, ending the side. null otherwise.
 */
function writtenPower(side) {
  const text = side.trim();
  let depth = 0;
  let caret = -1;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if ('{(['.includes(ch)) depth += 1;
    else if ('})]'.includes(ch)) depth -= 1;
    else if (ch === '^' && depth === 0) {
      if (caret !== -1) return null;
      caret = i;
    }
  }
  if (caret <= 0) return null;
  const base = text.slice(0, caret).trim();
  const exponent = text.slice(caret + 1).trim();
  const wraps = (s, open, close) => s.startsWith(open) && s.endsWith(close)
    && splitAtTopLevel(s.slice(1, -1), /^[\])}]/).length === 1;
  const atomBase = /^(?:\d+(?:\.\d+)?|[a-zA-Z])$/.test(base)
    || wraps(base, '(', ')') || wraps(base, '{', '}') || wraps(base, '[', ']');
  const atomExponent = /^[0-9a-zA-Z]$/.test(exponent) || wraps(exponent, '{', '}');
  if (!atomBase || !atomExponent) return null;
  const unbrace = (s) => (wraps(s, '{', '}') ? s.slice(1, -1) : s);
  return { base: unbrace(base), exponent: unbrace(exponent) };
}

/** A side written as ONE logarithm, as {base, argument} engine boxes, or null. */
function writtenLogarithm(side) {
  let json;
  try {
    const expr = ce.parse(spellLetterProducts(side, keyVariableLetters), { canonical: false });
    if (!expr.isValid) return null;
    json = expr.json;
  } catch {
    return null;
  }
  while (Array.isArray(json) && json[0] === 'Delimiter' && json.length === 2) [, json] = json;
  if (!Array.isArray(json)) return null;
  if (json[0] === 'Ln' && json.length === 2) return { base: ce.box('ExponentialE'), argument: ce.box(json[1]) };
  if (json[0] === 'Log' && (json.length === 2 || json.length === 3)) {
    return { base: ce.box(json.length === 3 ? json[2] : 10), argument: ce.box(json[1]) };
  }
  return null;
}

/**
 * Does the number side `side` restate the power `base^exponent`? It does
 * when any power written in it has that base and that exponent, by value —
 * the side itself (`e^{-1-2}` for `e^{-3}`, `\left(e^{-3}\right)`) or a
 * decorated copy (`e^{-3}+0`, `e^{-3}\cdot x^0`): the number written in
 * terms of the power is the power again. A power of another base or
 * exponent (`2^6` for `4^3`, the `e^{3}` of `\frac{1}{e^{3}}`) is not.
 */
function restatesPower(side, base, exponent) {
  const text = side.replace(/\\left\s*|\\right\s*|\s+/g, '');
  const opener = { ')': '(', '}': '{', ']': '[' };
  const same = (a, b) => equivalent(a, b) || equivalent(a.canonical, b.canonical);
  for (let caret = text.indexOf('^'); caret > 0; caret = text.indexOf('^', caret + 1)) {
    // The base: a bracketed group, a numeral, a command, or one letter.
    let from = caret - 1;
    if (opener[text[from]]) {
      let depth = 0;
      for (; from >= 0; from -= 1) {
        if (text[from] === text[caret - 1]) depth += 1;
        else if (text[from] === opener[text[caret - 1]]) depth -= 1;
        if (depth === 0) break;
      }
      if (from < 0) continue;
    } else if (/[\d.]/.test(text[from])) {
      while (from > 0 && /[\d.]/.test(text[from - 1])) from -= 1;
    } else if (/[a-zA-Z]/.test(text[from])) {
      let run = from;
      while (run > 0 && /[a-zA-Z]/.test(text[run - 1])) run -= 1;
      if (run > 0 && text[run - 1] === '\\') from = run - 1;
    } else continue;
    // The exponent: a braced group or one (signed) character.
    let to = caret + 1;
    if (text[to] === '{') {
      let depth = 0;
      for (; to < text.length; to += 1) {
        if (text[to] === '{') depth += 1;
        else if (text[to] === '}') depth -= 1;
        if (depth === 0) break;
      }
      if (to >= text.length) continue;
    } else if (text[to] === '-') to += 1;
    const otherBase = parseValid(text.slice(from, caret));
    const otherExponent = parseValid(text.slice(caret + 1, to + 1).replace(/^\{([\s\S]*)\}$/, '$1'));
    if (otherBase && otherExponent && same(otherBase, base) && same(otherExponent, exponent)) return true;
  }
  return false;
}

/**
 * Every (base, exponent, number) reading of an equation in the given form:
 * `power` reads `b^y=x`, `log` reads `\log_b x=y`, either side of the `=`
 * holding the power or logarithm and the other side holding no logarithm.
 * Components are engine expressions. Empty when the writing is not that form.
 */
function conversionTriples(latex, kind) {
  const sides = splitAtTopLevel(bareLatex(latex), /^=/);
  if (sides.length !== 2 || sides.some((side) => !side)) return [];
  const triples = [];
  for (const [lead, other] of [sides, [sides[1], sides[0]]]) {
    if (LOG_NAME.test(other)) continue;
    const value = parseValid(other);
    if (!value) continue;
    if (kind === 'power') {
      const power = writtenPower(lead);
      const base = power && parseValid(power.base);
      const exponent = power && parseValid(power.exponent);
      // The number side must be the number, not the power written again:
      // `e^{-3}=e^{-3}` keeps the key `e^{-3}=\frac{1}{e^3}`'s three values
      // and says nothing. A number side that reads as a power with the same
      // base and exponent (by value, under any wrapping brackets) is no
      // reading; a power of another base (`64=2^6` for `4^3`) still is one.
      if (base && exponent && !LOG_NAME.test(lead) && !restatesPower(other, base, exponent)) {
        triples.push({ base, exponent, number: value });
      }
    } else {
      const log = writtenLogarithm(lead);
      if (log) triples.push({ base: log.base, exponent: value, number: log.argument });
    }
  }
  return triples;
}

/**
 * Does the response keep the key's base, exponent and number? null when the
 * key itself is no conversion equation of this kind, so the caller falls
 * back to its key-free reading.
 */
function conversionFormHolds(latex, answer, kind) {
  if (answer === undefined) return null;
  const keyTriples = conversionTriples(answer, kind);
  if (keyTriples.length === 0) return null;
  const same = (a, b) => equivalent(a, b) || equivalent(a.canonical, b.canonical);
  return conversionTriples(latex, kind).some((triple) => keyTriples.some((key) => (
    same(triple.base, key.base) && same(triple.exponent, key.exponent) && same(triple.number, key.number))));
}

/**
 * The value step's escape for a conversion ask: a response that keeps the
 * key's three numbers IS the key's relation, whatever the equation path can
 * compare. Without it the identity key `1=x^0` graded its own answer `x^0=1`
 * `incorrect` — two identities are proportional nowhere the sampler looks.
 */
function conversionMatchesKey(written, answerRaw, spec) {
  const { tokens } = parseAnswerForm(spec);
  return (tokens.includes('exponential-form') && conversionFormHolds(written, answerRaw, 'power') === true)
    || (tokens.includes('logarithmic-form') && conversionFormHolds(written, answerRaw, 'log') === true);
}

const DENOMINATOR_TOKEN = /^denominator:(\d+)$/;
const SOLVED_TOKEN = /^solved:([a-zA-Z])$/;
// A measured quantity's two tokens (see "Measured quantities" above
// checkAnswer): how many significant figures the answer is written to, and
// how many units of the last one the value may differ by.
const SIG_FIGS_TOKEN = /^sig-figs:([1-9])$/;
const LAST_DIGIT_TOKEN = /^last-digit:([0-2])$/;
// A logarithm's answer (a pH, a pOH, a pK) in place of `sig-figs:<n>`: its
// figures are its decimal places, so the same comparison is counted from the
// decimal point (Chemistry 2e 14.2, November 30, 2026).
const DECIMAL_PLACES_TOKEN = /^decimal-places:([1-6])$/;
// (A third token, `worked:<value>`, gave a key a second right value from
// November 12 to 13, 2026, and is no longer a form: a key is the one value the
// book's own data give. It is refused like any unknown token.)
// A third, declared only where the STEM prints the value to be rounded or
// rewritten ("Round 0.424 to two significant figures", Chemistry 2e 1.5):
// see stemEcho below.
const STEM_VALUE_TOKEN = 'stem-value';
// A fourth, for a value the learner MEASURES on a drawing they make with a
// ruler and a protractor (Physics 1, Section 2.1, December 23, 2026). The
// question names a place ("to the nearest degree"), not a count of figures,
// so the value is compared at the key's place whatever count it shows, and
// the near-miss and rounding sentences speak of the drawing and the place.
const DRAWN_TOKEN = 'drawn';
const isMeasuredToken = (token) => SIG_FIGS_TOKEN.test(token) || DECIMAL_PLACES_TOKEN.test(token) || LAST_DIGIT_TOKEN.test(token) || token === STEM_VALUE_TOKEN || token === DRAWN_TOKEN;
// A value read off a graph (see "Graph readings" above checkAnswer): the
// token carries the smallest marked division of the axis it is read from.
const READING_TOKEN = /^reading:(\d+(?:\.\d+)?|\.\d+)$/;
const isParameterizedToken = (token) => DENOMINATOR_TOKEN.test(token) || SOLVED_TOKEN.test(token)
  || isMeasuredToken(token) || READING_TOKEN.test(token);

/**
 * Split an `answerForm` spec into its tokens, reporting any that name no
 * predicate. Exported so the shortcode and the content lint reject a typo
 * during authoring rather than silently grading nothing.
 */
export function parseAnswerForm(spec) {
  const tokens = String(spec ?? '').trim().split(/\s+/).filter(Boolean);
  const unknown = tokens.filter((token) => !(token in FORM_PREDICATES) && !isParameterizedToken(token));
  return { tokens, unknown, valid: tokens.length > 0 && unknown.length === 0 };
}

export const ANSWER_FORM_TOKENS = Object.freeze([...Object.keys(FORM_PREDICATES), 'denominator:<n>', 'solved:<variable>',
  'sig-figs:<n>', 'decimal-places:<n>', 'last-digit:<k>', 'stem-value', 'drawn', 'reading:<division>']);

/**
 * Feedback for a right value in the wrong shape. It names the shape rather
 * than the error ("Write the answer as a decimal", not "wrong form"), because
 * the learner's arithmetic was correct and only the last step is missing.
 */
const FORM_PHRASES = {
  fraction: 'as a fraction',
  'whole-number': 'as a whole number, with no decimal point',
  decimal: 'as a decimal',
  percent: 'as a percent, with the % sign',
  'rational-exponent': 'with a rational exponent in lowest terms, not a radical',
  radical: 'as a radical expression',
  'exact-log': 'in exact logarithmic form, not a decimal approximation',
  'exact-radical': 'in exact form, as a simplified radical rather than a decimal approximation',
  exact: 'in exact form, not as a decimal approximation',
  summation: 'in summation notation, with a Σ',
  'single-logarithm': 'condensed to one logarithm',
  'mixed-number': 'as a mixed number',
  'improper-fraction': 'as an improper fraction',
  'fraction-or-mixed-number': 'as a fraction or mixed number',
  'decimal-or-fraction': 'as one number, a decimal or a fraction',
  charge: 'as a charge, its number first and then its sign',
  'lowest-terms': 'in lowest terms',
  'scientific-notation': 'in scientific notation',
  'prime-product': 'as a product of prime factors',
  'single-power': 'as a single power',
  expanded: 'in expanded form',
  'no-like-terms': 'with like terms combined',
  polynomial: 'as a polynomial, with no fraction bar',
  distributed: 'with the parentheses multiplied out',
  'simplified-radical': 'as a simplified radical, with every product multiplied out and any fraction reduced',
  'single-term': 'as a single term',
  'single-fraction': 'as a single fraction',
  'positive-exponents': 'with positive exponents only',
  'reduced-fraction': 'as a single fraction with all common factors cancelled',
  factored: 'in factored form',
  'factored-completely': 'factored completely, with no factor that can be factored further',
  'gcf-factored': 'with the whole greatest common factor taken out, a negative one when the leading coefficient is negative',
  'point-slope-form': 'in point-slope form, y − y₁ = m(x − x₁), with the slope multiplying the parenthesized difference',
  'slope-intercept-form': 'in slope-intercept form, y = mx + b, with one constant term and every fraction reduced',
  'line-standard-form': 'in standard form, with the variable terms on one side and one number on the other',
  'vertex-form': 'in vertex form, with the square completed',
  'conic-standard-form': 'in standard form, with each squared term over its denominator and the right side equal to 1',
  'parabola-standard-form': 'in standard form, with the squared term alone on one side and a single multiple of the other variable (or its shifted binomial) on the other',
  'circle-standard-form': 'in standard form, with the squared binomials on the left and the squared radius on the right',
  'exponential-form': 'in exponential form, with no logarithm left: the logarithm\'s base, raised to its value, equals its argument',
  'logarithmic-form': 'in logarithmic form: the logarithm, to the power\'s base, of the number equals the exponent',
  'base-e': 'with e as the base',
  'exponential-model': 'as one exponential model, ab^x or ae^(kx), with every number in it worked out',
  'expanded-logarithms': 'as a sum of logarithms of single numbers and variables',
  'natural-log': 'with natural logarithms (ln) only',
  'evaluated-trig': 'as an exact value, with the trigonometric function evaluated',
  'single-trig-function': 'as a single trigonometric function',
  'no-trig-products': 'as a sum of single trigonometric functions, with no product or power of them left',
  'trig-product': 'as a product of trigonometric functions',
  'evaluated-logarithm': 'as a number, with the logarithm evaluated',
  translation: 'as the sentence reads: the same numbers and operations, in the order the words give them',
  degrees: 'in degrees, with the degree symbol',
  radians: 'in radians, not degrees',
  differential: 'as a differential, an expression multiplied by the differential of its variable, such as dx',
  'plus-constant': 'as a general antiderivative, ending in +C',
  'general-solution': 'as a general solution, with one arbitrary constant C',
  'component-form': 'in component form, its components listed between angle brackets',
  'unit-vector-form': 'in terms of the standard unit vectors i, j, k',
};

export function describeAnswerForm(spec) {
  const { tokens, valid } = parseAnswerForm(spec);
  if (!valid) return '';
  if (tokens.includes(DRAWN_TOKEN)) return DRAWN_ROUND_FEEDBACK;
  const phrases = tokens.map((token) => {
    const denominator = token.match(DENOMINATOR_TOKEN);
    if (denominator) return `with a denominator of ${denominator[1]}`;
    const solved = token.match(SOLVED_TOKEN);
    if (solved) return `solved for ${solved[1]}, with ${solved[1]} alone on one side`;
    const figures = token.match(SIG_FIGS_TOKEN);
    if (figures) return significantFiguresPhrase(Number(figures[1]));
    const places = token.match(DECIMAL_PLACES_TOKEN);
    if (places) return decimalPlacesPhrase(Number(places[1]));
    // The last-digit allowance is how the value is compared, not a shape
    // the learner writes: it has no phrase.
    if (LAST_DIGIT_TOKEN.test(token) || token === STEM_VALUE_TOKEN) return null;
    // Nor has a graph reading: any number its scale allows is the answer.
    if (READING_TOKEN.test(token)) return null;
    return FORM_PHRASES[token];
  }).filter(Boolean);
  // The number of figures reads last: "in scientific notation to 3
  // significant figures", whichever order the tokens were declared in.
  phrases.sort((a, b) => /significant figure|decimal place/.test(a) - /significant figure|decimal place/.test(b));
  // `last-digit:<k>` alone names no shape (the lint refuses it without its
  // `sig-figs`), and "now write it ." is not a sentence.
  if (phrases.length === 0) return '';
  // A phrase that holds a comma is closed by one before the next begins:
  // "…in radians, not degrees as a single term" ran two together.
  const joined = phrases.reduce((sentence, phrase, i) => `${sentence}${phrases[i - 1].includes(',') && !/^to \d/.test(phrase) ? ',' : ''} ${phrase}`);
  return `That value is right — now write it ${joined}.`;
}

const significantFiguresPhrase = (figures) => `to ${figures} significant figure${figures === 1 ? '' : 's'}`;
const decimalPlacesPhrase = (places) => `to ${places} decimal place${places === 1 ? '' : 's'}`;

/** A key that is a bare power of ten, `10^{28}`. */
const isBarePower = (answerRaw) => readNumeral(bareLatex(answerRaw ?? ''))?.bare === true;
/**
 * Whether a question's last sentence names the unit of what it asks: "… enter
 * the time in seconds, as a power of ten", "Give the density in Mg/µL, and
 * enter …"; not "enter the number of molecules as a power of ten", nor the
 * "in" of "the table of orders of magnitude in [Section 1.1](…)".
 */
const closingNamesUnit = (question) => /\bin\s+(?!\[|(?:the|an?|its|this|that|which|terms|words|scientific)\b)\S/
  .test(String(question ?? '').trim().replace(/\bin\s+\[[^\]]*\]\([^)]*\)/g, '').split(/(?<=[.?!][)”"]?)\s+(?=[A-Z])/).pop());

/**
 * The sentence for a measured-quantity response that earned `form`
 * (measuredVerdict's `reason`). Each names the one thing left to do: the
 * learner's chemistry was right.
 */
function measuredFormFeedback(reason, spec, bare = false) {
  const { figures, places, drawn } = measuredSpec(spec);
  if (drawn && reason === 'too-many') return DRAWN_ROUND_FEEDBACK;
  if (drawn && reason === 'unworked') return 'That value is right — now finish the calculation and enter just the result, to the place the question names.';
  const to = places === undefined ? significantFiguresPhrase(figures) : decimalPlacesPhrase(places);
  if (reason === 'order-of-magnitude') return ORDER_OF_MAGNITUDE_FEEDBACK;
  if (reason === 'too-many') return `That value is right — now round it ${to}.`;
  if (reason === 'tie') return `That value is right, and lies exactly halfway between two roundings. Carry one more digit if you can, or round to the even digit, and give it ${to}.`;
  if (reason === 'too-few') return `That agrees with the answer as far as it goes — now give it ${to}.`;
  // (A bare power of ten has no figures to count.)
  if (reason === 'unworked') return `That value is right — now finish the calculation and enter just the result, ${bare ? 'as a single power of ten' : to}.`;
  if (reason === 'percent') return 'That value is right — now write it as a percent, with the % sign.';
  if (reason === 'percent-typed') return 'That value is right — now write it as a decimal.';
  return describeAnswerForm(spec);
}

// The sentence for a measured quantity that misses its allowance by a hair
// (compareMeasured's `near`): still incorrect, and told the one cause a
// learner can act on. It names no direction and no size, and it is not said
// of a response written to the wrong count of figures and far from the key.
export const NEAR_MISS_FEEDBACK = 'Close, but not within rounding of the answer. If you rounded partway through, carry the extra digits through every step and round only the final result.';

// What is added to it where the form allows a unit of the last figure for a
// looked-up factor (`last-digit:1` or more): the commonest cause there is a
// value taken with fewer digits than its table prints — an atomic mass from
// memory, or from a table of four figures where this book's prints five.
// The two sentences of a value measured on the learner's own drawing
// (`drawn`): a near miss is a matter of the scale and the angles, not of
// digits carried or a table, and the rounding asked is the question's place.
export const DRAWN_NEAR_MISS_FEEDBACK = 'Close, but farther off than a careful drawing gives. Check your scale and each angle, and measure again.';
export const DRAWN_ROUND_FEEDBACK = 'That value is right — now round it to the place the question names.';

// The sentence for a graph reading that misses what the scale can be read to
// by less than one of its divisions (readingVerdict's `near`): the learner
// is on the right part of the right curve, and reads it again.
export const READING_NEAR_MISS_FEEDBACK = 'Close, but farther from the curve than the graph can be read. Find the given value on its axis again, follow it to the curve, and estimate where that point falls between the marked lines of the other axis.';

export const READING_UNWORKED_FEEDBACK = 'That value agrees with the graph — now enter it as one number, the value you read.';

// The example is the book's: an atomic mass in Chemistry, which is what the
// sentence says where a page names none. A book whose tables hold something
// else names it in data/grader.json (`tableExample`); the fillin shortcode
// writes it on the item as `data-table-example`, and the field hands it here
// (Physics 1, December 23, 2026).
export const nearMissTableSentence = (example = 'an atomic mass') => ` If you looked up a value, such as ${example}, use every digit the table prints.`;
export const NEAR_MISS_TABLE_SENTENCE = nearMissTableSentence();
/** A table or an appendix the item sends its learner to, not the table a ball rolls off. */
const NAMES_TABLE = /\bAppendix\b|\btables?\s+(?:of|above|below|in\s+\[?(?:Section|Appendix))\b/;

// The sentences for a measured quantity right but for its sign, or right in
// its digits and a thousand times off (compareMeasured's `sign` and
// `thousand`; Chemistry 2e chapter 5, November 14, 2026: `802` for −802 and
// `1.31` for 1310 J were a bare "Not quite"). Still incorrect, no key or
// allowance changed. Neither names a quantity — the grader does not know the
// item asks a heat — nor gives the sign or the unit.
export const WRONG_SIGN_FEEDBACK = 'The size is right, but the sign is not. Check whether the value should be positive or negative.';
export const VECTOR_SIGN_FEEDBACK = 'The sizes of the components are right, but not every sign is. Check the direction of each component against the positive directions.';
export const THOUSAND_FEEDBACK = 'The digits are right, but the value is a thousand times off. Check the unit the question asks for.';

// A whole-number key with a sign — an oxidation state or a formal charge
// (Chemistry 2e 4.2, 7.4; a charge of an ion is `whole-number charge` since
// November 16, 2026, `chargeVerdict` below) — answered with its size and the
// other sign (`3` for −3, `-1` for +1) is told WRONG_SIGN_FEEDBACK, as a
// measured quantity is; never for a key of 0. A sign typed after the number
// (`3-`, the way the source prints a charge, "P³⁻") does not read as math:
// against such a key it is `form` when the value is right, told to put the
// sign first, and otherwise incorrect. The message gives no digit, so it
// prints no key (Chemistry 7.1 gate probe, November 15, 2026).
export const SIGN_LAST_FEEDBACK = 'That has its sign after the number. Type the sign first.';
const WHOLE_NUMBER_FORM = /(?:^|\s)whole-number(?:\s|$)/;
/** A typed or keyed whole number with an optional leading sign, as a number; null when it is not one. */
const signedInteger = (raw) => {
  const match = /^\s*([+\-−–]?)\s*(\d+)\s*$/.exec(String(raw ?? ''));
  return match ? (match[1] && match[1] !== '+' ? -1 : 1) * Number(match[2]) : null;
};
/** A whole number typed with its sign AFTER it ("3-", "4+"), as a number; null otherwise. */
const signAfter = (raw) => {
  const match = /^\s*(\d+)\s*([+\-−–])\s*$/.exec(String(raw ?? ''));
  return match ? (match[2] === '+' ? 1 : -1) * Number(match[1]) : null;
};
/** For a whole-number key: 'form' or 'incorrect' for a sign typed last, null for anything else. */
function signLastVerdict(studentRaw, answerRaw, form) {
  if (!WHOLE_NUMBER_FORM.test(String(form ?? ''))) return null;
  const typed = signAfter(studentRaw);
  const key = signedInteger(answerRaw);
  if (typed === null || key === null) return null;
  return typed === key ? 'form' : 'incorrect';
}
// A CHARGE (`answerForm="whole-number charge"`; Derek, November 16, 2026):
// written as Section 4.2 of Chemistry 2e says, "the number first, followed
// by the sign (e.g., 2+), while oxidation number is written with the
// reversed sequence". The key stays the signed number (`4`, `-3`), read by
// the gates and the ledger as before; the learner types `4+`, `3-`.
//   number then sign, the key's value          correct
//   sign then number, the key's value          form, CHARGE_SIGN_FIRST_FEEDBACK
//   the bare size, no sign                     form, CHARGE_NO_SIGN_FEEDBACK
//   the size with the other sign, either order incorrect, WRONG_SIGN_FEEDBACK
//   anything else                              incorrect
// No message prints the number or the sign. Without `charge` a whole-number
// key (an oxidation state, a formal charge, a count) is graded as before.
export const CHARGE_SIGN_FIRST_FEEDBACK = 'That is how an oxidation number is written. A charge is written with its number first, then its sign.';
export const CHARGE_NO_SIGN_FEEDBACK = 'A charge carries its sign: type + or - after its number.';
const CHARGE_FORM = /(?:^|\s)charge(?:\s|$)/;
/** Under `charge`: `{ verdict, message }` for any response, or null when the item is no charge. */
function chargeVerdict(studentRaw, answerRaw, form) {
  if (!CHARGE_FORM.test(String(form ?? '')) || !WHOLE_NUMBER_FORM.test(String(form ?? ''))) return null;
  const key = signedInteger(answerRaw);
  if (key === null) return null;
  // A charge typed as the superscript the page prints it as (`4^{+}`, `^{3-}`)
  // is the same charge: the caret is dropped with the braces (audit G1,
  // November 24, 2026).
  const raw = String(studentRaw ?? '').replace(/\\(?:,|;|:|!|\s)/g, ' ').replace(/[{}]/g, '').replace(/\^/g, '').trim();
  if (!raw) return { verdict: 'empty', message: '' };
  const after = signAfter(raw);
  if (after !== null) {
    if (after === key) return { verdict: 'correct', message: '' };
    if (key !== 0 && after === -key) return { verdict: 'incorrect', message: WRONG_SIGN_FEEDBACK };
    return { verdict: 'incorrect', message: '' };
  }
  const signed = /^\s*([+\-−–])\s*(\d+)\s*$/.exec(raw);
  if (signed) {
    const value = (signed[1] === '+' ? 1 : -1) * Number(signed[2]);
    if (value === key) return { verdict: key === 0 ? 'correct' : 'form', message: key === 0 ? '' : CHARGE_SIGN_FIRST_FEEDBACK };
    if (key !== 0 && value === -key) return { verdict: 'incorrect', message: WRONG_SIGN_FEEDBACK };
    return { verdict: 'incorrect', message: '' };
  }
  const bare = /^\s*(\d+)\s*$/.exec(raw);
  if (bare) {
    if (Number(bare[1]) === Math.abs(key)) return key === 0 ? { verdict: 'correct', message: '' } : { verdict: 'form', message: CHARGE_NO_SIGN_FEEDBACK };
    return { verdict: 'incorrect', message: '' };
  }
  return { verdict: 'incorrect', message: '' };
}
/**
 * The key as a learner types it: a charge's signed key (`-3`) is typed number
 * first (`3-`); every other key as written. Tools that grade a key against
 * itself (verify-section, ledger-carry) grade this writing.
 */
export function keyAsTyped(answerRaw, form) {
  if (!CHARGE_FORM.test(String(form ?? '')) || !WHOLE_NUMBER_FORM.test(String(form ?? ''))) return answerRaw;
  const key = signedInteger(answerRaw);
  return key === null || key === 0 ? answerRaw : `${Math.abs(key)}${key < 0 ? '-' : '+'}`;
}
/** For a whole-number key with a sign: whether the response is its size with the other sign. */
function wholeNumberSignFlipped(studentRaw, answerRaw, form) {
  if (!WHOLE_NUMBER_FORM.test(String(form ?? ''))) return false;
  const typed = signedInteger(studentRaw);
  const key = signedInteger(answerRaw);
  return typed !== null && key !== null && key !== 0 && typed === -key;
}

// The sentence for the right solution set written in the other notation
// (notationMismatch), in the style of describeAnswerForm's.
const NOTATION_FEEDBACK = {
  interval: 'That solution set is right — now write it in interval notation.',
  inequality: 'That solution set is right — now write it as an inequality.',
};

// The tokens whose shape is a number: a response refused under only these,
// written with no letter in it, is arithmetic the learner left undone.
const NUMBER_SHAPE_TOKENS = new Set(['decimal', 'whole-number', 'fraction', 'percent', 'lowest-terms', 'mixed-number',
  'improper-fraction', 'fraction-or-mixed-number', 'decimal-or-fraction']);

/**
 * The feedback for a 'form' verdict on THIS response. A right value typed as
 * the unworked calculation — `(9+(-16))+4` for −3, `2.58\cdot1000` for 2,580 —
 * is told to finish the calculation ("enter just the result"), not to "write
 * it as a decimal", which reads as if the number were already there in the
 * wrong notation. Every other shape miss gets describeAnswerForm's sentence.
 *
 * On an inequality or interval the numbers read are its bounds
 * (boundNumbers), the same ones checkForm read: `p\ge\frac34+\frac16` and
 * `(-\infty,62+45]` are told to finish the calculation, while
 * `(-\infty,-\frac12]` against a `decimal` key is one number in the wrong
 * notation and keeps the token's sentence.
 */
// A fraction times a variable, typed straight through (`4/3x` for an ICE
// table's 4/3 x, Chemistry 2e 13.4): the field keeps the variable under the
// bar, `\frac{4}{3x}`, which is another value and was a bare "Not quite"
// (November 29, 2026). Said only of exactly that writing — one fraction, a
// numeral over a numeral and one letter — and only where the same fraction
// with the letter beside it is what the key takes, so a response wrong for
// any other reason hears nothing. Still incorrect: the sentence says how the
// response was read and how to type a product, and prints no number.
export const variableInDenominatorFeedback = (letter) => `That reads with ${letter} under the fraction bar. To multiply a fraction by ${letter}, press the right arrow key to leave the fraction before you type ${letter}.`;
const NUMERAL_OVER_NUMERAL_LETTER = /^([+-]?)\\[dt]?frac\{(\d+)\}\{(\d+)\s*([A-Za-z])\}$/;
function variableLeftInDenominator(studentRaw, spec, answerRaw) {
  const written = NUMERAL_OVER_NUMERAL_LETTER.exec(bareLatex(String(studentRaw ?? '')).replace(/−/g, '-'));
  if (!written) return '';
  const [, sign, over, under, letter] = written;
  if (checkAnswer(`${sign}\\frac{${over}}{${under}}${letter}`, answerRaw, { form: spec }) !== 'correct') return '';
  return variableInDenominatorFeedback(letter);
}

/**
 * `cosλ/T^2` typed key by key: the slash takes the angle into the fraction,
 * and the field holds, and shows, `\cos\frac{\lambda}{T^2}`. That is the
 * cosine of a fraction, so it stays `incorrect`; where the fraction of the
 * cosine is the answer, the line under the field says what was read and how
 * to type it (Physics 1's Chapter 4 Review, December 24, 2026).
 */
export const functionOfFractionFeedback = (name, letter) => `That puts the whole fraction inside ${name}. To divide ${name}(${letter}) itself, type the parentheses around ${letter} before you type the slash.`;
const FUNCTION_OF_FRACTION = new RegExp(String.raw`(${TRIG_HEAD})(${HEAD_POWER})\s*\\[dt]?frac\{\s*(\\[a-zA-Z]+(?![a-zA-Z])|[a-zA-Z])\s*`);
function fractionTakenIntoFunction(studentRaw, spec, answerRaw) {
  const text = String(studentRaw ?? '');
  const written = FUNCTION_OF_FRACTION.exec(text);
  if (!written || !keyWritesFunctionOf(written[1], written[3], answerRaw)) return '';
  const [match, head, power, letter] = written;
  const divided = `${text.slice(0, written.index)}\\frac{${head}${power}(${letter})${text.slice(written.index + match.length)}`;
  if (checkAnswer(divided, answerRaw, { form: spec }) !== 'correct') return '';
  return functionOfFractionFeedback(head.slice(1), GREEK_LETTERS[letter.slice(1)] ?? letter);
}

/**
 * The feedback for an 'incorrect' verdict on THIS response, or '' when
 * there is nothing to add to "Not quite". A variable typed under a fraction's
 * bar (variableLeftInDenominator), and three cases of a measured
 * quantity: a unit or two outside its allowance (NEAR_MISS_FEEDBACK, with
 * NEAR_MISS_TABLE_SENTENCE where a factor is looked up); right but for its
 * sign (WRONG_SIGN_FEEDBACK); its digits right and a thousand times off
 * (THOUSAND_FEEDBACK). A ratio typed with a colon and a ± where one value is
 * asked have their own sentences (colonRatio, plusMinusForOneValue). A near miss of a value measured on a drawing
 * (`drawn`) has its own sentence. `tableExample` is the page's book's word
 * for a looked-up value (nearMissTableSentence).
 */
export function describeIncorrectFeedback(studentRaw, spec, answerRaw, { tableExample, question, hint } = {}) {
  const joined = withJoinedSubscripts(studentRaw, answerRaw, { question });
  if (joined) return describeIncorrectFeedback(joined.student, spec, joined.answer, { tableExample, question: joined.options.question, hint });
  const multiple = multipleInAnotherUnit(readKeyboard(studentRaw, answerRaw), question);
  if (multiple) return multipleUnitFeedback(multiple);
  if (colonRatio(readKeyboard(studentRaw, answerRaw), answerRaw, question) !== null) return RATIO_FEEDBACK;
  if (plusMinusForOneValue(readKeyboard(studentRaw, answerRaw), answerRaw)) return PLUS_MINUS_FEEDBACK;
  const point = answerRaw === undefined ? '' : wrongPointFeedback(readKeyboard(studentRaw, answerRaw), answerRaw, question);
  if (point) return point;
  studentRaw = withoutDerivativeLabels(readKeyboard(studentRaw, answerRaw), answerRaw, spec);
  const charge = answerRaw === undefined ? null : chargeVerdict(studentRaw, answerRaw, spec);
  if (charge) return charge.verdict === 'incorrect' ? charge.message : '';
  const slipped = answerRaw === undefined ? '' : variableLeftInDenominator(studentRaw, spec, answerRaw);
  if (slipped) return slipped;
  const inside = answerRaw === undefined ? '' : fractionTakenIntoFunction(studentRaw, spec, answerRaw);
  if (inside) return inside;
  if (answerRaw !== undefined && wholeNumberSignFlipped(studentRaw, answerRaw, spec)) return WRONG_SIGN_FEEDBACK;
  const reading = answerRaw === undefined ? null : readingVerdict(studentRaw, answerRaw, { form: spec });
  if (reading !== null) return reading.verdict === 'incorrect' && reading.reason === 'near' ? READING_NEAR_MISS_FEEDBACK : '';
  const miss = answerRaw === undefined ? null : vectorMiss(studentRaw, answerRaw, { form: spec });
  if (miss === 'sign') return VECTOR_SIGN_FEEDBACK;
  const measured = miss ? { verdict: 'incorrect', reason: miss } : answerRaw === undefined ? null : measuredVerdict(studentRaw, answerRaw, { form: spec, question });
  if (measured === null || measured.verdict !== 'incorrect') return '';
  if (measured.reason === 'sign') return WRONG_SIGN_FEEDBACK;
  // A power of ten that counts something has no unit to check, and no digits
  // to be right: the sentence stands only where the closing names a unit.
  if (measured.reason === 'thousand') return isBarePower(answerRaw) && !closingNamesUnit(question) ? '' : THOUSAND_FEEDBACK;
  const { drawn, lastDigit, figures, places } = measuredSpec(spec);
  if (measured.reason === 'tie') return `That value lies exactly halfway between two roundings. Carry one more digit, then round ${places === undefined ? significantFiguresPhrase(figures) : decimalPlacesPhrase(places)}.`;
  if (measured.reason !== 'near') return '';
  if (drawn) return DRAWN_NEAR_MISS_FEEDBACK;
  // A book that names its own looked-up value sends its learner to a table by
  // name, in the stem or the hint; an item that does not gives every datum it
  // needs, and its near miss is a matter of rounding alone (Physics 1 Section
  // 3.5, December 24, 2026: a stem with every datum and $g$ was told "If you
  // looked up a value …"). A book that names none is Chemistry, whose atomic
  // masses are looked up unasked: its allowance of a unit says so.
  const looksUp = lastDigit >= 1 && (!tableExample || NAMES_TABLE.test(`${question ?? ''} ${hint ?? ''}`));
  return NEAR_MISS_FEEDBACK + (looksUp ? nearMissTableSentence(tableExample || undefined) : '');
}

/**
 * The key a `form` verdict is about: the item's own, unless that one alone
 * does not give `form` and an accepted key does. The sentence was always
 * written against the item's key, so `(4.0,-3.0)`, which is the accepted
 * twin `\langle 4.0,-3.0\rangle` in parentheses, was told to write two
 * significant figures, which it has, and not that parentheses name a point
 * (Physics 1's Chapter 2 Review, December 24, 2026).
 */
function keyOfFormVerdict(studentRaw, answerRaw, spec, { accept, ...rest } = {}) {
  const members = acceptedKeys(accept);
  if (answerRaw === undefined || members.length === 0) return answerRaw;
  const gives = (key) => checkAnswer(studentRaw, key, { ...rest, form: spec }) === 'form';
  return gives(answerRaw) ? answerRaw : members.find(gives) ?? answerRaw;
}

const IDLE_WHEN_MET = new Set(['evaluated-trig', 'radians']);
/** A numeral with this many decimal places is a rounding, not an exact decimal. */
const LONG_DECIMAL = /\.\d{8,}/;
/**
 * The sentence for the last step of a value that is right, where the token's
 * own phrase does not name the step; '' where it does. (The December 24, 2026
 * review of the Calculus volumes.)
 */
function finishingFeedback(studentRaw, tokens, answerRaw) {
  const bare = bareLatex(studentRaw ?? '');
  // `e-1.5` for `e-\frac32` is exact, and was told it was "a decimal
  // approximation". The value has been compared to nine figures by now, so a
  // short decimal in it is a fraction written another way.
  if (tokens.includes('exact') && WRITES_A_DECIMAL.test(bare) && !LONG_DECIMAL.test(bare)) {
    return 'That value is right — now write it with fractions in place of the decimals.';
  }
  if (tokens.length === 1 && tokens[0] === 'circle-standard-form') return unfinishedCircle(studentRaw);
  if (tokens.every((token) => token === 'single-term' || IDLE_WHEN_MET.has(token)) && tokens.includes('single-term')
    && tokens.every((token) => !IDLE_WHEN_MET.has(token) || FORM_PREDICATES[token](studentRaw ?? ''))
    && !/[=<>]|\\(?:le|ge|lt|gt|sum|int|lim)(?![a-zA-Z])/.test(bare)) {
    const members = splitTopLevelCommas(bare).filter((member) => member.trim());
    const sums = members.some((member) => signedTopLevelTerms(member.replace(/^\s*[[(]|[\])]\s*$/g, '')).length > 1);
    const pi = answerRaw !== undefined && splitTopLevelCommas(String(answerRaw)).every((member) => MULTIPLE_OF_PI.test(member.replace(/\s+/g, '')));
    const step = sums ? 'combine the terms' : 'multiply out every product and reduce every fraction';
    const goal = pi ? 'one number times π' : 'a single term';
    return `That value is right — now ${step}, so that ${members.length > 1 ? 'each answer' : 'it'} is ${goal}.`;
  }
  return '';
}
/** `8\pi`, `\frac{\pi}{6}`, `-\frac{32}{3}\pi`: a rational number times π. */
const MULTIPLE_OF_PI = /^-?(?:\d*(?:\.\d+)?\\pi|\\[tdc]?frac\{-?\d*\\pi\}\{\d+\}|\\[tdc]?frac\{-?\d+\}\{\d+\}\\pi)$/;
/**
 * `(x-3)^2+(y+1)^2=5^2` and `(x-3)^2+(y-(-1))^2=25` are in standard form but
 * for a number left to work out, and were told to write "the squared radius on
 * the right", which they had (Calculus Volume 3 §4.1).
 */
function unfinishedCircle(studentRaw) {
  const sides = splitEquationSides(studentRaw ?? '');
  if (!sides) return '';
  const holds = FORM_PREDICATES['circle-standard-form'];
  const signs = (side) => side.replace(/([+-])\s*(?:\\left\s*)?\(\s*([+-])\s*(\d+(?:\.\d+)?)\s*(?:\\right\s*)?\)/g, (match, outer, inner, number) => `${outer === inner ? '+' : '-'}${number}`);
  const worked = (side) => {
    if (/[a-zA-Z]/.test(side.replace(/\\(?:[tdc]?frac|cdot|times|left|right|sqrt)(?![a-zA-Z])/g, ''))) return side;
    try {
      const value = parseLatex(preprocess(side)).simplify();
      const [over, under] = value.isNumberLiteral ? [value.numerator?.re, value.denominator?.re] : [];
      if (!Number.isInteger(over) || !Number.isInteger(under) || under < 1) return side;
      return under === 1 ? String(over) : `\\frac{${over}}{${under}}`;
    } catch {
      return side;
    }
  };
  const joined = (change) => sides.map(change).join('=');
  if (holds(joined(worked))) return 'That equation is right — now work out the number on the side by itself, the squared radius.';
  if (holds(joined(signs))) return 'That equation is right — now write each double sign as one sign: subtracting a negative number is adding.';
  if (holds(joined((side) => worked(signs(side))))) return 'That equation is right — now work out the squared radius, and write each double sign as one sign.';
  return '';
}

/** `options` are the item's own (mode, question, variables, accept), as checkAnswer takes them. */
export function describeFormFeedback(studentRaw, spec, answerRaw, options = {}) {
  if (isDimension(answerRaw) && dimensionInCapitals(studentRaw, options.question) !== null) return DIMENSION_CAPITALS_FEEDBACK;
  const unlowered = answerRaw === undefined ? null : subscriptsLeftOff(readKeyboard(studentRaw, answerRaw), answerRaw, { ...options, form: spec });
  if (unlowered) return subscriptFeedback(unlowered);
  const putIn = answerRaw === undefined ? null : functionsPutIn(readKeyboard(studentRaw, answerRaw), answerRaw, { ...options, form: spec });
  if (putIn) {
    const names = putIn.map((name) => printedName(name.replace(/_.*$/, '')) + printedName(name.replace(/^.*(?=_)/, '')));
    return `That answer is right — now write it with ${names.join(' and ')} in place of ${names.length > 1 ? 'their expressions' : 'its expression'}.`;
  }
  const joined = withJoinedSubscripts(studentRaw, answerRaw, options);
  if (joined) return describeFormFeedback(joined.student, spec, joined.answer, joined.options);
  if (colonRatio(readKeyboard(studentRaw, answerRaw), answerRaw, options.question) !== null) return RATIO_FORM_FEEDBACK;
  studentRaw = componentNumber(studentRaw, answerRaw, options.question) ?? studentRaw;
  answerRaw = keyOfFormVerdict(studentRaw, answerRaw, spec, options);
  studentRaw = withoutDerivativeLabels(readKeyboard(studentRaw, answerRaw), answerRaw, spec);
  // A unit after a constant is no part of what its form sentence is about.
  studentRaw = (answerRaw === undefined ? null : constantWithUnit(studentRaw, answerRaw))?.value ?? studentRaw;
  const list = answerRaw === undefined ? null : wrappedList(studentRaw, answerRaw);
  if (list !== null) {
    if (list.count === 2 && checkFormAsGraded(list.inner, spec, answerRaw)) return WRAPPED_PAIR_FEEDBACK;
    studentRaw = list.inner;
  }
  if (answerRaw !== undefined) {
    if (rightIntervalForChain(studentRaw, answerRaw, { ...options, form: spec })) return NOTATION_FEEDBACK.inequality;
    const tuple = rightUnnamedTuple(studentRaw, answerRaw, { ...options, form: spec });
    if (tuple !== null) return unnamedTupleFeedback(tuple.names);
  }
  // A vector in the wrong writing is told which writing; a component left
  // unfinished gets the sentence of the per-component form it missed.
  const vector = answerRaw === undefined ? null : vectorVerdict(studentRaw, answerRaw, { form: spec, question: options.question });
  if (vector !== null) {
    if (vector.verdict !== 'form') return '';
    if (vector.reason !== 'component') return VECTOR_FEEDBACK[vector.reason];
    const rest = componentForm(parseAnswerForm(spec).tokens);
    const component = vector.member === undefined ? '' : describeFormFeedback(vector.member, componentSpec(rest, vector.component), vector.component);
    // "The answer is a number" was said of a vector (Calculus Volume 3 §6.5).
    return (component === NUMBER_KEY_FEEDBACK ? VECTOR_LETTER_FEEDBACK : component)
      || describeAnswerForm(rest) || VECTOR_FEEDBACK.component;
  }
  if (answerRaw !== undefined && (exactValueOfRoundedKey(studentRaw, answerRaw, spec)
    || exactMembersOfRoundedList(studentRaw, answerRaw, spec, true))) return EXACT_VALUE_FEEDBACK;
  const operator = answerRaw === undefined ? null : unevaluatedOperator(studentRaw, answerRaw);
  if (operator === 'derivative') return UNEVALUATED_DERIVATIVE_FEEDBACK;
  if (operator === 'limit') return UNEVALUATED_LIMIT_FEEDBACK;
  if (operator === 'series') return UNEVALUATED_SERIES_FEEDBACK;
  // Against a number key the integral keeps the letter sentence it had.
  if (operator === 'integral') return letterAgainstNumberKey(studentRaw, answerRaw, { form: spec }) ? letterFeedback(studentRaw, answerRaw) : UNEVALUATED_INTEGRAL_FEEDBACK;
  // Against a key that is one infinite series, a response that is not one
  // sigma is `form` before anything is compared: its sentence asks for the
  // notation and says nothing of the value. It read "That value is right"
  // over `x^2=4` (Calculus Volume 3 §7.4, December 23, 2026).
  if (answerRaw !== undefined && seriesAfterEquals(studentRaw, answerRaw) === null && notOneSigmaAgainstSeriesKey(studentRaw, answerRaw)) return SERIES_NOTATION_FEEDBACK;
  if (answerRaw !== undefined && letterAgainstNumberKey(studentRaw, answerRaw, { form: spec })) return letterFeedback(studentRaw, answerRaw);
  if (answerRaw !== undefined && decimalOfInverseTrigKey(studentRaw, answerRaw, { form: spec, degrees: true })) return EXACT_EXPRESSION_FEEDBACK;
  const differential = answerRaw === undefined ? null : differentialVerdict(studentRaw, answerRaw, { form: spec });
  if (differential !== null) return (differential.verdict === 'form' && differentialFeedback(differential)) || describeAnswerForm(spec);
  const constant = answerRaw === undefined ? null : constantVerdict(studentRaw, answerRaw, { form: spec });
  if (constant !== null) return (constant.verdict === 'form' && constantFeedback(constant)) || describeAnswerForm(spec);
  const solution = answerRaw === undefined ? null : solutionVerdict(studentRaw, answerRaw, { form: spec });
  if (solution !== null) return (solution.verdict === 'form' && solutionFeedback(solution)) || describeAnswerForm(spec);
  const charge = answerRaw === undefined ? null : chargeVerdict(studentRaw, answerRaw, spec);
  if (charge) return charge.verdict === 'form' ? charge.message : '';
  if (answerRaw !== undefined && signLastVerdict(studentRaw, answerRaw, spec) === 'form') return SIGN_LAST_FEEDBACK;
  // A measured quantity is told what its digits still need, before any other
  // reading: its `form` reasons are its own.
  const measured = answerRaw === undefined ? null : measuredVerdict(studentRaw, answerRaw, { form: spec, question: options.question });
  if (measured !== null && measured.verdict === 'form') return measuredFormFeedback(measured.reason, spec, isBarePower(answerRaw));
  if (answerRaw !== undefined && readingVerdict(studentRaw, answerRaw, { form: spec })?.verdict === 'form') return READING_UNWORKED_FEEDBACK;
  // The right solution set in the other notation is told which notation the
  // key uses, before any token's sentence: with no answerForm declared this
  // is the only 'form' a response can earn.
  const notation = answerRaw === undefined ? null : notationMismatch(studentRaw, answerRaw);
  if (notation) return NOTATION_FEEDBACK[notation];
  // The right degree count with its mark left off (degreeMarksRestored) is
  // told to add the mark, with or without `degrees` declared — with none,
  // describeAnswerForm has no sentence at all (Precalculus chapters 5–6
  // re-review, October 4, 2026).
  if (answerRaw !== undefined && degreeMarksRestored(studentRaw, answerRaw) !== null) {
    return `That number is right — now write it ${FORM_PHRASES.degrees}.`;
  }
  const { tokens, valid } = parseAnswerForm(spec);
  const general = describeAnswerForm(spec);
  if (!valid || !tokens.length) return general;
  const finish = finishingFeedback(studentRaw, tokens, answerRaw);
  if (finish) return finish;
  // `evaluated-trig` and `radians` ask for a trigonometric function worked out
  // and a degree mark dropped. A response that writes neither is told only
  // what is left: `\frac{4\pi}{4}` for π was told of "the trigonometric function
  // evaluated in radians, not degrees" on items about areas and volumes
  // (Calculus Volume 3 chapters 5–7, the December 24, 2026 review).
  const left = tokens.filter((token) => !IDLE_WHEN_MET.has(token) || !FORM_PREDICATES[token](studentRaw ?? ''));
  if (left.length > 0 && left.length < tokens.length) return describeFormFeedback(studentRaw, left.join(' '), answerRaw, options);
  // A `solved:<v>` composition whose response is already solved for v is told
  // only what the side still needs: `r=\frac{24}{4+6\sin\theta}` was told
  // "now write it solved for r, with r alone on one side with like terms
  // combined" (Precalculus 10.5, October 6, 2026).
  const solvedToken = tokens.find((token) => SOLVED_TOKEN.test(token));
  if (solvedToken && tokens.length > 1 && !tokens.some((token) => EQUATION_FORM_TOKENS.has(token))) {
    const variable = solvedToken.match(SOLVED_TOKEN)[1];
    const side = solvedForSide(preprocess(studentRaw ?? ''), variable);
    if (side !== null) {
      const keySide = answerRaw === undefined ? undefined : solvedForSide(preprocess(answerRaw), variable) ?? answerRaw;
      return describeFormFeedback(side, tokens.filter((token) => token !== solvedToken).join(' '), keySide);
    }
  }
  // A fraction left unreduced, or written inside a fraction, is what
  // `no-like-terms` and `distributed` refused, not uncombined terms: say so
  // (the partial-fraction term `\frac{6x-6}{(x-1)^2}`, the polar
  // `\frac{6}{1+\frac32\sin\theta}`; Precalculus chapters 9–10 re-review).
  if (tokens.some((token) => token === 'no-like-terms' || token === 'distributed')
    && (!termFractionsReduced(studentRaw ?? '') || writesCompoundFraction(bareLatex(studentRaw ?? '')))) {
    return 'That value is right — now reduce each fraction in it, with no fraction written inside a fraction.';
  }
  if (tokens.includes('exponential-model') && answerRaw !== undefined && overPreciseModel(studentRaw, answerRaw)) {
    return 'That model is right — now round each number in it to the places the question asks for.';
  }
  // A response already in factored form that missed only completeness is
  // told to keep going — "now write it factored completely" would read as
  // if the factoring it did had not registered.
  // A factored response whose only miss is a numeral fraction left unreduced
  // inside a factor is told exactly that.
  if (tokens.every((token) => token === 'factored' || token === 'factored-completely')
    && !numeralFractionsReduced(studentRaw)) {
    const product = asFactoredProduct(studentRaw);
    if (product !== null && product.compound >= 1 && product.count >= 2) {
      return 'That value is right and it is factored — now reduce each fraction in it to lowest terms.';
    }
  }
  // …and one that left a sum unsimplified inside a factor is told to finish it.
  if (tokens.every((token) => token === 'factored' || token === 'factored-completely' || token === 'gcf-factored')
    && numeralFractionsReduced(studentRaw) && !factorSumsFinished(studentRaw)) {
    const product = asFactoredProduct(studentRaw);
    if (product !== null && product.compound >= 1 && product.count >= 2) {
      return 'That value is right and it is factored — now simplify inside each set of parentheses.';
    }
  }
  if (tokens.length === 1 && tokens[0] === 'factored-completely' && checkFormAsGraded(studentRaw, 'factored')) {
    // Complete but for where the sign sits (`2(-x-2)`, `(x+2)(-2)`): say that.
    const response = factorProfile(studentRaw);
    const key = answerRaw === undefined ? null : factorProfile(answerRaw);
    if (response !== null && key !== null && response.primitive && response.count >= key.count
      && response.numeral && (response.negativeLead || writesTrailingFactorSign(studentRaw))) {
      return 'That value is right and it is factored — now write the negative sign in front, with the number, so each factor keeps a positive leading coefficient.';
    }
    return 'That value is right and it is factored — now keep factoring: one of its factors can still be factored further.';
  }
  if (!tokens.every((token) => NUMBER_SHAPE_TOKENS.has(token) || DENOMINATOR_TOKEN.test(token))) return general;
  const unworked = (piece) => {
    const written = bareLatex(bracketsAsParentheses(piece)).replace(/^[a-zA-Z]\s*=\s*/, '');
    const ink = written.replace(/\\(?:[tdc]?frac|cdot|times|div|sqrt|%)/g, ' ');
    if (/[a-zA-Z]/.test(ink)) return false;
    return !(asDecimal(written) !== null || asFraction(written) !== null || asMixedNumber(written) !== null
      || /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)\s*\\%$/.test(written));
  };
  // A list's members, and a ± response's branches, are each one number.
  const numbers = labelledCoordinates(studentRaw) ?? boundNumbers(studentRaw, answerRaw) ?? plusMinusExpansion(studentRaw)
    ?? (commasAreAllGrouping(studentRaw) ? [studentRaw] : splitTopLevelCommas(studentRaw));
  if (!numbers.some(unworked)) return general;
  const rest = tokens.filter((token) => token !== 'decimal').map((token) => {
    const denominator = token.match(DENOMINATOR_TOKEN);
    return denominator ? `with a denominator of ${denominator[1]}` : FORM_PHRASES[token];
  });
  return `That value is right — now finish the calculation and enter just the result${rest.length ? ` ${rest.join(' ')}` : ''}.`;
}

/**
 * The tokens that describe how ONE number is written, and so distribute over
 * the bounds of an inequality or interval (boundNumbers) the way a list form
 * distributes over members.
 */
const BOUND_FORM_TOKENS = new Set([...NUMBER_SHAPE_TOKENS, 'scientific-notation']);
const distributesOverBounds = (token) => BOUND_FORM_TOKENS.has(token) || DENOMINATOR_TOKEN.test(token);

/**
 * The tokens that describe how one exact ENDPOINT is written. Read whole, a
 * solution set's punctuation broke them: `simplified-radical`'s like-radicals
 * scan split `[1-\sqrt2,1+\sqrt2]` at the top-level signs and read the two
 * endpoints' `\sqrt2` as uncombined like terms, so the key failed itself on a
 * closed interval or a union while the open interval (a tuple) passed
 * (Intermediate Algebra 9.8, October 3, 2026). They distribute over the
 * endpoints of an interval or union and the numeric sides of an inequality
 * whose variable side is one letter (solutionSetEndpoints).
 */
// `single-term` joined them in the Precalculus chapters 5–6 re-review
// (October 4, 2026): read whole, the range key `[0,\pi]` was no single term
// and failed itself, while `evaluated-trig radians` alone passed the unworked
// `[1-1,\pi]` and `[0,\frac{2\pi}{2}]`.
const ENDPOINT_FORM_TOKENS = new Set(['simplified-radical', 'no-like-terms', 'exact-radical', 'exact', 'single-term']);

/**
 * boundNumbers() for a SOLUTION SET only — an interval, a union, or an
 * inequality whose every variable side is a lone letter — or null. A side
 * like `x^2+\sqrt8` is an expression the endpoint tokens read whole.
 */
function solutionSetEndpoints(latex, answerRaw) {
  const text = preprocess(latex ?? '').replace(/\\left\s*|\\right\s*/g, '').trim();
  const sides = splitAtTopLevel(text, ORDER_RELATION);
  if (sides.length >= 2 && sides.some((side) => hasVariableLetter(side) && !/^[a-zA-Z]$/.test(side))) return null;
  return boundNumbers(latex, answerRaw);
}

// A written order relation, in every spelling MathLive or a keyboard gives.
// The letter boundary keeps `\left` and `\leftarrow` from reading as `\le`.
const ORDER_RELATION = /^(?:\\(?:leqslant|geqslant|leq|geq|le|ge|lt|gt)(?![a-zA-Z])|<=|>=|[<>≤≥])/;
const INFINITE_BOUND = /^[+-]?\s*\\infty$/;

/**
 * Split `text` wherever `separator` (a `^`-anchored regex) matches outside
 * every `{}`/`()`/`[]` group. A control word is stepped over whole, so a
 * separator can match one (`\le`, `\cup`) but never the tail of another.
 */
function splitAtTopLevel(text, separator, separators = null) {
  const parts = [];
  let depth = 0;
  let start = 0;
  let i = 0;
  while (i < text.length) {
    if (depth === 0) {
      const match = text.slice(i).match(separator);
      if (match) {
        separators?.push(match[0]);
        parts.push(text.slice(start, i).trim());
        i += match[0].length;
        start = i;
        continue;
      }
    }
    const char = text[i];
    if (char === '\\') {
      i += text.slice(i).match(/^\\(?:[a-zA-Z]+|[\s\S])?/)[0].length;
      continue;
    }
    if (char === '{' || char === '(' || char === '[') depth += 1;
    else if (char === '}' || char === ')' || char === ']') depth -= 1;
    i += 1;
  }
  parts.push(text.slice(start).trim());
  return parts;
}

/**
 * `(a,b]`-shaped: one bracket pair enclosing everything, holding two or more
 * top-level members — an interval's endpoints, or an ordered pair's or
 * triple's coordinates. null for anything else.
 */
function delimitedMembers(piece) {
  if (!/^[([]/.test(piece) || !/[)\]]$/.test(piece)) return null;
  let depth = 0;
  for (let i = 0; i < piece.length; i += 1) {
    const char = piece[i];
    if (char === '\\') { i += 1; continue; }
    if (char === '{' || char === '(' || char === '[') depth += 1;
    else if (char === '}' || char === ')' || char === ']') {
      depth -= 1;
      if (depth === 0 && i < piece.length - 1) return null;
    }
  }
  if (depth !== 0) return null;
  const members = splitAtTopLevel(piece.slice(1, -1), /^,/);
  return members.length >= 2 && members.every(Boolean) ? members : null;
}

/**
 * The NUMBERS an inequality or interval response writes, or null when it is
 * neither.
 *
 * A value form was checked against the whole response, so on an inequality
 * or interval key it could not be declared at all — `decimal` read
 * `(-\infty,107]` as no decimal and failed the key itself — and without one
 * the retype hole the value forms close for a bare-number key stayed open:
 * Elementary Algebra 2.7's `p\ge\frac{11}{12}` accepted `p\ge\frac34+\frac16`
 * and `(-\infty,107]` accepted `(-\infty,62+45]`, and EA 3.6's `s\ge4000000`
 * accepted the unworked `s\ge\frac{80000}{0.02}` (September 27, 2026). A value
 * form describes how ONE number is written, so — like a list form over its
 * members (listFormAccepted) — it distributes over the numbers written:
 *
 * - an INEQUALITY (`x<5`, `5>x`, `-2\le x<7`, `0.42>0.4`): every side with no
 *   variable letter. The variable side is not a number and is not checked.
 * - an INTERVAL, or a `\cup` of them: every finite endpoint. `\infty` and
 *   `-\infty` always pass; an endpoint is checked even when it holds a
 *   letter.
 * - an ORDERED PAIR or triple, the same shape: every coordinate. `decimal`
 *   always read a pair this way (`(-1,2(-1)-4)` is unworked); now every value
 *   form does, so EA 5.2's `(2,\frac{3}{2})` can declare `lowest-terms` and
 *   refuse `(2,1+\frac12)`. A coordinate meets a form exactly as a bare
 *   number would: `2` fails `fraction` as it always has, so a pair mixing an
 *   integer and a fraction declares `lowest-terms`, not `fraction`.
 *
 * An inequality or interval with no finite numeric bound (`y<-2x+3`,
 * `(-\infty,\infty)`) passes a value form vacuously.
 *
 * The bounded quantity of an ESTIMATE chain is exempt the way a variable side
 * is: on "between which two consecutive whole numbers does $\sqrt{38}$ lie",
 * keyed `6<\sqrt{38}<7`, the middle side is the given number, not a bound,
 * so `decimal` failed the key itself, and with no form declared the unworked
 * `\sqrt{36}<\sqrt{38}<\sqrt{49}` graded `correct` (Intermediate Algebra 8.1,
 * October 3, 2026). Given the key, a side that is the key's own variable-free
 * middle (estimateQuantity) is not checked; every other side still is.
 */
function boundNumbers(latex, answerRaw) {
  const text = preprocess(latex ?? '').replace(/\\left\s*|\\right\s*/g, '').trim();
  const sides = splitAtTopLevel(text, ORDER_RELATION);
  if (sides.length >= 2) {
    if (sides.some((side) => !side)) return null;
    const given = answerRaw === undefined ? null : estimateQuantity(answerRaw);
    return sides.filter((side) => !hasVariableLetter(side) && !INFINITE_BOUND.test(side)
      && !(given !== null && sameWrittenQuantity(side, given)));
  }
  const endpoints = splitAtTopLevel(text, /^\\cup(?![a-zA-Z])/).map(delimitedMembers);
  if (endpoints.some((pair) => pair === null)) return null;
  return endpoints.flat().filter((bound) => !INFINITE_BOUND.test(bound));
}

/**
 * The middle side of a three-sided key chain whose middle holds no variable
 * letter — `\sqrt{38}` in `6<\sqrt{38}<7`, `\sqrt[3]{71}` in
 * `4<\sqrt[3]{71}<5` — or null. A chain bounds its middle, so a variable-free
 * middle is the quantity the exercise gave.
 */
function estimateQuantity(answerRaw) {
  const text = preprocess(answerRaw ?? '').replace(/\\left\s*|\\right\s*/g, '').trim();
  const sides = splitAtTopLevel(text, ORDER_RELATION);
  if (sides.length !== 3 || sides.some((side) => !side) || hasVariableLetter(sides[1])) return null;
  return sides[1];
}

// The same quantity, compared structurally on the parse (spacing and brace
// spelling aside), never by value: `\sqrt{36}` is not a given `6`.
function sameWrittenQuantity(side, given) {
  try {
    const [a, b] = [side, given].map((text) => parseLatex(text));
    return a.isValid && b.isValid && a.isSame(b);
  } catch {
    return false;
  }
}


/**
 * The letter a coordinate's label names, or null: a letter alone, or the
 * letter of a center of mass, `\bar{x}`, `\overline{x}`, `x_c`, `x_{cm}`, and
 * `xbar`, which is what the answer field makes of the word — it has no key
 * for the bar (Calculus Volume 3 §5.6, December 23, 2026).
 */
const CENTER_LETTER = /^(?:\\(?:bar|overline)\s*(?:\{\s*([a-zA-Z])\s*\}|([a-zA-Z]))|([a-zA-Z])bar|([a-zA-Z])\s*_\s*(?:c|\{\s*(?:cm?|CM|\\(?:text|mathrm)\s*\{\s*(?:cm?|CM)\s*\})\s*\}))$/;
function coordinateName(label) {
  const text = label.trim();
  const center = CENTER_LETTER.exec(text);
  if (center) return center.slice(1).find(Boolean);
  return new RegExp(`^${LABEL_LETTER}$`).test(text) ? text : null;
}
/** `(x,y)=(a,b)`, `(\bar{x},\bar{y})=(a,b)`: the members `x=a`, `y=b`, each name with its own value; or null. */
function namedTuple(raw) {
  const text = String(raw ?? '').replace(/\\(?:left|right)(?![a-zA-Z])\s*/g, '').trim();
  const label = /^\(([^()]*)\)\s*=(?!=)\s*(?=\()/.exec(text);
  if (!label) return null;
  const names = splitTopLevelCommas(label[1]).map(coordinateName);
  const values = delimitedMembers(text.slice(label[0].length));
  if (values === null || names.length !== values.length || names.includes(null) || new Set(names).size !== names.length) return null;
  return names.map((name, i) => `${name}=${values[i]}`);
}
/** `x_c=2.4` as `x=2.4`; any other member as it stands. */
function plainCoordinate(member) {
  const at = member.indexOf('=');
  const center = at > 0 ? CENTER_LETTER.exec(member.slice(0, at).trim()) : null;
  return center ? `${center.slice(1).find(Boolean)}${member.slice(at)}` : member;
}

/**
 * The coordinates of a solution typed as labelled equations — `x=6, y=1`, or
 * `(x=6, y=1)` — or null. A system's solution is keyed as the ordered pair
 * `(6,1)`, and the labelled spelling, the one a learner naturally types,
 * graded 'incorrect' (Elementary Algebra 5.2, September 27, 2026).
 *
 * The grader is not told the system's variables, so any distinct single
 * letters are accepted and read in the order typed — except that `x`, `y`,
 * `z` are always put in that order, the order every Cartesian pair is keyed
 * in, so `y=1, x=6` is the same pair. A repeated letter (`x=2, x=3`, a
 * solution SET) is never a pair. `arity`, when known, reconciles
 * digit-grouping commas the way the list graders do (`x=1,500, y=2`).
 */
function labelledCoordinates(raw, arity) {
  const text = String(raw ?? '').replace(/\\left\s*|\\right\s*/g, '').trim();
  if (!text.includes('=')) return null;
  const parts = (namedTuple(text) ?? ((text.startsWith('(') && delimitedMembers(text)) || splitTopLevelCommas(text))).map(plainCoordinate);
  const readings = arity === undefined || parts.length === arity ? [parts] : groupedReadings(parts, arity);
  for (const reading of readings) {
    const labelled = reading.map((part) => part.trim().match(LABELLED_MEMBER));
    if (reading.length < 2 || labelled.some((match) => !match)) continue;
    const letters = labelled.map((match) => match[1].replace(/\s+/g, ''));
    if (new Set(letters).size !== letters.length) continue;
    // A polar pair is keyed (r,θ), so `\theta=…, r=…` is the same pair.
    const polar = letters.length === 2 && letters.includes('r') && letters.includes('\\theta');
    const ordered = letters.every((letter) => 'xyz'.includes(letter)) || letters.every((letter) => 'uvw'.includes(letter))
      ? [...labelled].sort((a, b) => a[1].localeCompare(b[1]))
      : polar ? [...labelled].sort((a, b) => Number(b[1] === 'r') - Number(a[1] === 'r'))
        : labelled;
    return ordered.map((match) => stripGroupingCommas(match[2].trim()));
  }
  return null;
}

/** The members of a key written as one parenthesized tuple, `(6,1)`, or null. */
function tupleKeyMembers(answerRaw) {
  const text = preprocess(answerRaw ?? '').replace(/\\left\s*|\\right\s*/g, '').trim();
  return text.startsWith('(') && text.endsWith(')') ? delimitedMembers(text) : null;
}

/* ---------------------------------------------------------------------------
 * Solution SETS in inequality and interval notation
 *
 * Intermediate Algebra 2.5–2.7 ask for a solution "in interval notation", and
 * a learner who typed the right set as an inequality — `x\le-0.5` for
 * `(-\infty,-0.5]`, `-1\le x<4` for `[-1,4)` — was told `incorrect`: the
 * engine compares an inequality and an interval as two unrelated objects
 * (September 27, 2026). Both notations are read here into the same set — a
 * list of intervals, each endpoint a value (±Infinity) and a closedness — so
 * the right set in the other notation grades `form` ("now write it in
 * interval notation" / "as an inequality") and a wrong set stays `incorrect`.
 *
 * The same reading decides an inequality against an inequality key. The
 * engine drops the variable from the first link of a chain — `-1\le x<4`
 * boxes as `And(LessEqual(-1,4), Less(x,4))` — so `-2\le x<4` graded
 * `correct` against `-1\le x<4`; the set comparison sees the lower bound.
 *
 * Only the writing the sections teach is read: ONE variable letter standing
 * alone on its side, every other side a number with no letter in it (so
 * `y\ge-2x+3` and `x+y\ge3` keep the engine's equation-style comparison), a
 * simple (`x<5`, `5>x`) or chained (`-2\le x<7`, `7>x\ge-2`, one direction)
 * inequality, `\lor`/`\text{or}` joining pieces into a union and
 * `\land`/`\text{and}` intersecting them. MathLive's inline shortcuts type
 * "or" and "and" as `\lor` and `\land`. Anything else returns null and grades
 * exactly as before.
 * ------------------------------------------------------------------------ */

const OR_CONNECTIVE = /^(?:\\(?:lor|vee)(?![a-zA-Z])|\\(?:text|textrm|mathrm|operatorname)\s*\{\s*or\s*\})/;
const AND_CONNECTIVE = /^(?:\\(?:land|wedge)(?![a-zA-Z])|\\(?:text|textrm|mathrm|operatorname)\s*\{\s*and\s*\})/;
const NEGATIVE_INFINITY = /^-\s*\\infty$/;
const POSITIVE_INFINITY = /^\+?\s*\\infty$/;

function relationKind(written) {
  if (/^(?:<|\\lt)$/.test(written)) return 'lt';
  if (/^(?:>|\\gt)$/.test(written)) return 'gt';
  if (/^(?:<=|≤|\\leq?|\\leqslant)$/.test(written)) return 'le';
  if (/^(?:>=|≥|\\geq?|\\geqslant)$/.test(written)) return 'ge';
  return null;
}
const FLIPPED_RELATION = { lt: 'gt', le: 'ge', gt: 'lt', ge: 'le' };

function setWriting(latex) {
  return preprocess(String(latex ?? '').replace(BOUND_CURRENCY, '')).replace(/\\left\s*|\\right\s*/g, '').trim();
}

/** A finite numeric endpoint, `{ text, value }`, or null. */
// Euler's number is a number, as `\pi` is: `x>e` and `0<x<e` were no set at
// all, `incorrect` against `(e,\infty)` and `(0,e)` where `x>\pi` read as
// the set in the other notation (Calculus Volume 1 3.9, December 14, 2026).
// Only a lone `e` — not the tail of a command or part of a letter run.
const EULER_E = /(?<![a-zA-Z\\])e(?![a-zA-Z])/g;
function finiteBound(text) {
  if (!text || hasVariableLetter(String(text).replace(EULER_E, ' ')) || /\\infty/.test(text)) return null;
  try {
    const expr = parseLatex(text);
    if (!expr.isValid) return null;
    const value = expr.N();
    if (!Number.isFinite(value.re) || Math.abs(value.im ?? 0) > SAMPLE_TOLERANCE) return null;
    return { text, value: value.re };
  } catch {
    return null;
  }
}

/** The intervals an interval-notation response writes (`(a,b]`, `\cup` of them), or null. */
function intervalNotationSet(latex) {
  const text = setWriting(latex);
  if (!text) return null;
  const intervals = [];
  for (const piece of splitAtTopLevel(text, /^\\cup(?![a-zA-Z])/)) {
    const members = delimitedMembers(piece);
    if (!members || members.length !== 2) return null;
    const lo = NEGATIVE_INFINITY.test(members[0]) ? { value: -Infinity } : finiteBound(members[0]);
    const hi = POSITIVE_INFINITY.test(members[1]) ? { value: Infinity } : finiteBound(members[1]);
    // An ordered pair `(6,1)` is not an interval: an interval's ends ascend.
    if (!lo || !hi || !(lo.value < hi.value)) return null;
    intervals.push({ lo, hi, loClosed: piece[0] === '[', hiClosed: piece.at(-1) === ']' });
  }
  return intervals;
}

/**
 * The variable side of a one-variable inequality: a letter, or a function
 * label standing for one. The source writes a range as `f(x)\ge k`, and
 * `f(x)\ge\frac{8}{11}` graded `incorrect` against `[\frac{8}{11},\infty)`
 * where `y\ge\frac{8}{11}` got the interval-notation nudge (Precalculus 3.2,
 * October 4, 2026). The label is compared as written, spaces aside, so
 * `f(x)` and `y` are different variables.
 */
const INEQUALITY_VARIABLE = /^(?:[a-zA-Z]|[a-zA-Z](?:_\{p+\})?\s*\(\s*[a-zA-Z]\s*\))$/;

/**
 * A domain written by what it leaves out: `x\ne4`, `x\neq0,-4`. The source
 * of Calculus Volume 1, Chapter 1 prints its domains this way (`x\ne4`,
 * `{x|x\ne\frac{5}{2}}`), and a learner who typed one against the key
 * `(-\infty,4)\cup(4,\infty)` was told `incorrect` (December 13, 2026).
 * One variable, one not-equal sign, one or more numbers: the reals with
 * those points removed, as open intervals.
 */
const NOT_EQUAL = /^(?:\\neq?(?![a-zA-Z])|≠|!=)/;
function excludedPointsSet(text) {
  const sides = splitAtTopLevel(text, NOT_EQUAL);
  if (sides.length !== 2 || !INEQUALITY_VARIABLE.test(sides[0])) return null;
  // `x\ne\pm3` leaves out both: each ± member is its two branches.
  const points = splitAtTopLevel(sides[1], /^,/)
    .flatMap((member) => {
      const signed = member.match(/^(?:\\pm(?![a-zA-Z])|±)\s*([\s\S]+)$/);
      return signed ? [`-${signed[1]}`, signed[1]] : [member];
    })
    .map(finiteBound);
  if (points.some((point) => !point)) return null;
  points.sort((a, b) => a.value - b.value);
  if (points.some((point, i) => i > 0 && point.value === points[i - 1].value)) return null;
  const ends = [{ value: -Infinity }, ...points, { value: Infinity }];
  return {
    variable: sides[0].replace(/\s+/g, ''),
    intervals: ends.slice(1).map((hi, i) => ({ lo: ends[i], hi, loClosed: false, hiClosed: false })),
  };
}

const ABSOLUTE_INEQUALITY = /^(?:\||\\[lr]?vert(?![a-zA-Z]))\s*([a-zA-Z])\s*(?:([+-])\s*([^|<>≤≥=]+?))?\s*(?:\||\\[lr]?vert(?![a-zA-Z]))\s*(<=|>=|[<>≤≥]|\\(?:leqslant|geqslant|leq?|geq?|lt|gt)(?![a-zA-Z]))\s*([\s\S]+)$/;
const ABSOLUTE_INEQUALITY_FLIPPED = /^([\s\S]+?)\s*(<=|>=|[<>≤≥]|\\(?:leqslant|geqslant|leq?|geq?|lt|gt)(?![a-zA-Z]))\s*(?:\||\\[lr]?vert(?![a-zA-Z]))\s*([a-zA-Z])\s*(?:([+-])\s*([^|<>≤≥=]+?))?\s*(?:\||\\[lr]?vert(?![a-zA-Z]))$/;

const REVERSED_CENTRE = /^(?:\||\\[lr]?vert(?![a-zA-Z]))\s*((?:\\[a-zA-Z]+|[^|<>≤≥=a-zA-Z\\])+?)\s*-\s*([a-zA-Z])\s*(?:\||\\[lr]?vert(?![a-zA-Z]))([\s\S]+)$/;
/** `{ variable, intervals }` for a one-variable inequality response, or null. */
function inequalitySet(latex) {
  const text = setWriting(latex);
  if (!text) return null;
  const excluded = excludedPointsSet(text);
  if (excluded) return excluded;
  // `|x|<a` is the set `-a<x<a`, and `|x|>a` its complement's two rays: the
  // source of Calculus Volume 2 §5.6 writes a range of convergence this way,
  // and `|x|<1` was `incorrect` against `(-1,1)` where `-1<x<1` got the
  // interval-notation nudge (December 21, 2026). One letter between the
  // bars, a positive number on the other side.
  // Either order: `|x|<1` or `1>|x|`. `|x|<\infty` is every real.
  // `|1-x|<1` is `|x-1|<1`: the series $\\sum(1-x)^n$ leads a learner to write it.
  const reversed = REVERSED_CENTRE.exec(text);
  if (reversed) return inequalitySet(`|${reversed[2]}-(${reversed[1]})|${reversed[3]}`);
  const flippedBars = ABSOLUTE_INEQUALITY_FLIPPED.exec(text);
  const bars = ABSOLUTE_INEQUALITY.exec(text)
    ?? (flippedBars && [flippedBars[0], flippedBars[3], flippedBars[4], flippedBars[5], flippedBars[2], flippedBars[1]]);
  if (bars) {
    const [, letter, sign, centreText, relation, boundText] = bars;
    const kind = flippedBars && !ABSOLUTE_INEQUALITY.test(text) ? FLIPPED_RELATION[relationKind(relation)] : relationKind(relation);
    if (kind === 'lt' && POSITIVE_INFINITY.test(boundText.trim())) return inequalitySet(`-\\infty<${letter}<\\infty`);
    const bound = finiteBound(boundText);
    if (!kind || !bound || !(bound.value > 0)) return null;
    const strict = kind === 'lt' || kind === 'gt';
    // `|x-c|<a` is the interval about $c$: an interval of convergence is
    // written this way, and `|x-1|<1` was `incorrect` against `(0,2)` where
    // `|x|<2` got the interval-notation nudge against `(-2,2)` (Calculus
    // Volume 2 §6.1, December 22, 2026). The ends are numbers, worked here.
    if (sign) {
      const centre = finiteBound(centreText);
      if (!centre) return null;
      const c = sign === '-' ? `(${centreText})` : `-(${centreText})`;
      const [lo, hi] = [`${c}-(${boundText})`, `${c}+(${boundText})`];
      const [less, more] = strict ? ['<', '>'] : ['\\le ', '\\ge '];
      // Written about a centre it is still the stem's own inequality where
      // the exercise is to solve one: against a key written without bars it
      // is never `correct` (solutionSetVerdict reads `centred`).
      const set = kind === 'lt' || kind === 'le'
        ? inequalitySet(`${lo}${less}${letter}${less}${hi}`)
        : inequalitySet(`${letter}${less}${lo}\\lor ${letter}${more}${hi}`);
      return set && { ...set, centred: true };
    }
    return kind === 'lt' || kind === 'le'
      ? inequalitySet(`-(${boundText})${strict ? '<' : '\\le '}${letter}${strict ? '<' : '\\le '}${boundText}`)
      : inequalitySet(`${letter}${strict ? '<' : '\\le '}-(${boundText})\\lor ${letter}${strict ? '>' : '\\ge '}${boundText}`);
  }
  let variable = null;
  const intervals = [];
  for (const disjunct of splitAtTopLevel(text, OR_CONNECTIVE)) {
    let lo = { value: -Infinity };
    let hi = { value: Infinity };
    let loClosed = false;
    let hiClosed = false;
    for (const conjunct of splitAtTopLevel(disjunct, AND_CONNECTIVE)) {
      const relations = [];
      const sides = splitAtTopLevel(conjunct, ORDER_RELATION, relations);
      if (sides.length < 2 || sides.length > 3 || sides.some((side) => !side)) return null;
      // The variable is a letter other than `e` when one is written: in
      // `e<x<5` the `e` is the bound.
      const letterAt = sides.findIndex((side) => INEQUALITY_VARIABLE.test(side) && side.trim() !== 'e');
      const at = letterAt !== -1 ? letterAt : sides.findIndex((side) => INEQUALITY_VARIABLE.test(side));
      if (at === -1 || (sides.length === 3 && at !== 1)) return null;
      const written = sides[at].replace(/\s+/g, '');
      if (variable !== null && written !== variable) return null;
      variable = written;
      const kinds = relations.map(relationKind);
      if (kinds.some((kind) => kind === null)) return null;
      if (kinds.length === 2 && (kinds[0] === 'lt' || kinds[0] === 'le') !== (kinds[1] === 'lt' || kinds[1] === 'le')) {
        return null; // `-1\le x>4` states no interval
      }
      for (let r = 0; r < kinds.length; r += 1) {
        const variableOnLeft = r === at;
        const kind = variableOnLeft ? kinds[r] : FLIPPED_RELATION[kinds[r]];
        // A strict bound at infinity bounds nothing — `-\infty<x<\infty`
        // is every real, the interval `(-\infty,\infty)` written as an
        // inequality, and graded `incorrect` rather than the notation's
        // `form` (Precalculus 4.2, October 4, 2026). A closed one, or one
        // on the wrong side, states no interval.
        const boundText = (variableOnLeft ? sides[r + 1] : sides[r]).trim();
        if (INFINITE_BOUND.test(boundText)) {
          const positive = POSITIVE_INFINITY.test(boundText);
          if ((kind === 'lt' && positive) || (kind === 'gt' && !positive)) continue;
          return null;
        }
        const bound = finiteBound(boundText);
        if (!bound) return null;
        if (kind === 'lt' || kind === 'le') {
          if (bound.value < hi.value) { hi = bound; hiClosed = kind === 'le'; } else if (bound.value === hi.value) hiClosed &&= kind === 'le';
        } else if (bound.value > lo.value) {
          lo = bound; loClosed = kind === 'ge';
        } else if (bound.value === lo.value) loClosed &&= kind === 'ge';
      }
    }
    if (!(lo.value < hi.value)) return null;
    intervals.push({ lo, hi, loClosed, hiClosed });
  }
  return variable === null ? null : { variable, intervals };
}

function sameEndpoint(a, b) {
  if (!Number.isFinite(a.value) || !Number.isFinite(b.value)) return a.value === b.value;
  if (Math.abs(a.value - b.value) > 1e-9 * Math.max(1, Math.abs(a.value))) return false;
  return equivalent(parseLatex(a.text), parseLatex(b.text));
}

/** Do two interval lists describe the same set? Pieces match in any order. */
function sameSolutionSet(left, right) {
  if (left.length !== right.length) return false;
  const unused = [...right];
  return left.every((interval) => {
    const match = unused.findIndex((other) => sameEndpoint(interval.lo, other.lo)
      && sameEndpoint(interval.hi, other.hi)
      && (!Number.isFinite(interval.lo.value) || interval.loClosed === other.loClosed)
      && (!Number.isFinite(interval.hi.value) || interval.hiClosed === other.hiClosed));
    if (match === -1) return false;
    unused.splice(match, 1);
    return true;
  });
}

const THE_REALS = /^(?:[a-zA-Z]\s*\\in\s*)?(?:\\(?:mathbb|mathbf|Bbb)\s*(?:\{\s*R\s*\}|R)|\\(?:R|reals|Reals|real)(?![a-zA-Z])|ℝ)$/;
/**
 * The interval typed for a chained inequality whose ends are not plain
 * numbers, or whose variable is a Greek letter, written as that inequality —
 * `[0,\frac{\pi}{2}]` against `0\le\theta\le\frac{\pi}{2}`, `[0,9-r^2]` against
 * `0\le z\le9-r^{2}` — or null. The set reading above takes one Latin letter
 * between numbers, so these were `incorrect` where `[0,3]` for `0\le r\le3`
 * was told to write an inequality (Calculus Volume 3 §5.5, the December 24,
 * 2026 review). gradeAnswer() reads it only once the response is refused, and
 * a right one is `form`.
 */
function intervalAsChain(studentRaw, answerRaw) {
  const members = delimitedMembers(setWriting(studentRaw));
  if (members?.length !== 2) return null;
  const relations = [];
  const sides = splitAtTopLevel(setWriting(answerRaw), ORDER_RELATION, relations);
  if (sides.length !== 3 || !/^(?:[a-zA-Z]|\\[a-zA-Z]+)$/.test(sides[1].trim())) return null;
  const kinds = relations.map(relationKind);
  if (!kinds.every((kind) => kind === 'lt' || kind === 'le')) return null;
  const text = setWriting(studentRaw);
  const sign = (closed) => (closed ? '\\le ' : '<');
  return `${members[0]}${sign(text[0] === '[')}${sides[1]}${sign(text.at(-1) === ']')}${members[1]}`;
}
const rightIntervalForChain = (studentRaw, answerRaw, { form, ...options } = {}) => {
  const chain = intervalAsChain(studentRaw, answerRaw);
  return chain !== null && gradeUnlabelled(chain, answerRaw, options) === 'correct';
};

/**
 * The right values in one pair of parentheses where the key names each,
 * `(e^x,e^{y-x})` against `u=e^{x},v=e^{y-x}`: `incorrect` until the December
 * 24, 2026 review of Calculus Volume 3 §5.7, where the same two without the
 * parentheses, or after `T^{-1}(x,y)=`, are `correct`. It is `form`, never
 * `correct`: a pair is a point. The names must differ, and the key must write
 * a letter: `(1,2)` typed for the asymptotes `x=1,y=2` names neither. Returns
 * { names, inner } or null.
 */
function unnamedTuple(studentRaw, answerRaw, options = {}) {
  if (studentRaw == null || answerRaw == null || options.mode === 'unordered' || options.unordered === true) return null;
  const keys = splitTopLevelCommas(String(answerRaw)).map((member) => LABELLED_MEMBER.exec(member.trim()));
  if (keys.length < 2 || !keys.every(Boolean) || new Set(keys.map((key) => key[1])).size !== keys.length) return null;
  // Numbers alone name nothing: `(1,5)` for the line `y=1,z=5` stays `incorrect`.
  if (keys.every((key) => writtenLetters(key[2]).every((letter) => letter === 'e'))) return null;
  const text = String(studentRaw).replace(/\\(?:left|right)(?![a-zA-Z])\s*/g, '').trim();
  if (text[0] !== '(' || text.includes('=')) return null;
  const members = delimitedMembers(text);
  return members?.length === keys.length ? { names: keys.map((key) => key[1]), inner: keys.map((key, i) => `${key[1]}=${members[i]}`).join(',') } : null;
}
const rightUnnamedTuple = (studentRaw, answerRaw, options) => {
  const tuple = unnamedTuple(studentRaw, answerRaw, options);
  if (tuple === null) return null;
  const verdict = gradeUnlabelled(tuple.inner, answerRaw, options);
  return verdict === 'correct' || verdict === 'form' ? tuple : null;
};
export const unnamedTupleFeedback = (names) => `Those are the right expressions — now enter them as a list, each after its name: ${names.map((name) => `${name.replace(/[{}\\]/g, '')} = …`).join(', ')}.`;

/**
 * 'interval' when the response writes the key's interval-notation set as an
 * inequality, 'inequality' when it writes the key's inequality as intervals,
 * else null. describeFormFeedback names the notation from this.
 */
function notationMismatch(studentRaw, answerRaw) {
  const keyInequality = inequalitySet(answerRaw);
  if (keyInequality) {
    const typed = intervalNotationSet(studentRaw);
    return typed && sameSolutionSet(typed, keyInequality.intervals) ? 'inequality' : null;
  }
  const keyIntervals = intervalNotationSet(answerRaw);
  if (!keyIntervals) return null;
  // `\mathbb{R}` is the set the key `(-\infty,\infty)` writes as an interval
  // (Calculus Volume 3 §4.1, the December 24, 2026 review).
  if (THE_REALS.test(String(studentRaw ?? '').trim())) {
    return keyIntervals.length === 1 && keyIntervals[0].lo.value === -Infinity && keyIntervals[0].hi.value === Infinity ? 'interval' : null;
  }
  const typed = inequalitySet(bracketsAsParentheses(studentRaw));
  return typed && sameSolutionSet(typed.intervals, keyIntervals) ? 'interval' : null;
}

/**
 * The verdict on a solution-set response, or null to grade as before: an
 * inequality against an inequality key is decided by its set (the variable
 * must match), then by the declared form; the right set in the other
 * notation is 'form'.
 */
function solutionSetVerdict(studentRaw, answerRaw, options) {
  const keyInequality = inequalitySet(answerRaw);
  if (keyInequality) {
    const typed = inequalitySet(bracketsAsParentheses(studentRaw));
    if (typed) {
      if (typed.variable !== keyInequality.variable || !sameSolutionSet(typed.intervals, keyInequality.intervals)) {
        return 'incorrect';
      }
      // "Solve $|x+2|\\le6$": the stem retyped is the right set unsolved.
      if (typed.centred && !keyInequality.centred) return 'form';
      return checkFormAsGraded(bracketsAsParentheses(studentRaw), options.form, answerRaw) ? 'correct' : 'form';
    }
  }
  return notationMismatch(studentRaw, answerRaw) ? 'form' : null;
}

/* ---------------------------------------------------------------------------
 * Inequalities in two or more variables: the same HALF-PLANE
 *
 * `x\ge2y+6` against `x-2y\geq6` and `3y\ge2x-9` against
 * `y\geq\frac{2}{3}x-3` graded `incorrect` (Elementary Algebra knowledge check
 * 1–5, September 27, 2026): the engine compares two inequalities only when
 * they are written alike. Each side pair is read as `D > 0` or `D \ge 0`
 * (a `<`/`\le` relation negates its difference), and two inequalities are the
 * same when they share the strictness and one D is a POSITIVE constant
 * multiple of the other — sampled at points as numericallyEquivalent does, so
 * scaling both sides by a negative number must flip the relation to count.
 *
 * Only a key naming two or more variable letters is read this way: a
 * one-variable key is a solution set (inequalitySet), and reading `2q>-8` as
 * the half-line `q>-4` would let a "Solve" prompt be retyped as its answer.
 * The written shape an ask pins ("solved for y", "keep x+y on the left") is
 * the answerForm's to grade: `solved:y`, `line-standard-form`.
 * ------------------------------------------------------------------------ */

function linearRelation(latex) {
  const text = setWriting(latex);
  const relations = [];
  const sides = splitAtTopLevel(text, ORDER_RELATION, relations);
  if (sides.length !== 2 || sides.some((side) => !side)) return null;
  const kind = relationKind(relations[0]);
  if (!kind) return null;
  let left;
  let right;
  try {
    left = parseLatex(sides[0]);
    right = parseLatex(sides[1]);
  } catch {
    return null;
  }
  if (!left.isValid || !right.isValid) return null;
  const greater = kind === 'gt' || kind === 'ge';
  const letters = new Set(text.replace(/\\[a-zA-Z]+/g, ' ').match(/[a-zA-Z]/g) ?? []);
  return {
    difference: ce.box(['Subtract', greater ? left : right, greater ? right : left]),
    strict: kind === 'gt' || kind === 'lt',
    letters,
  };
}

function positiveMultiple(student, key) {
  const vars = [...new Set([...student.unknowns, ...key.unknowns])];
  let ratio = null;
  let agreed = 0;
  for (let i = 0; i < SAMPLE_POINTS.length && agreed < 5; i += 1) {
    const assignment = {};
    vars.forEach((name, j) => { assignment[name] = SAMPLE_POINTS[(i + 3 * j) % SAMPLE_POINTS.length] - 3; });
    const s = student.subs(assignment).N();
    const k = key.subs(assignment).N();
    if (![s.re, s.im, k.re, k.im].every(Number.isFinite) || Math.abs(s.im) > SAMPLE_TOLERANCE
      || Math.abs(k.im) > SAMPLE_TOLERANCE) continue;
    if (Math.abs(k.re) < 1e-9) {
      if (Math.abs(s.re) > 1e-9) return false;
      continue;
    }
    const r = s.re / k.re;
    if (ratio === null) ratio = r;
    else if (Math.abs(r - ratio) > 1e-9 * Math.max(1, Math.abs(ratio))) return false;
    agreed += 1;
  }
  return agreed >= 3 && ratio > 0;
}

/** The verdict on an inequality against a two-or-more-variable inequality key, or null. */
function halfPlaneVerdict(studentRaw, answerRaw, options) {
  const key = linearRelation(answerRaw);
  if (!key || key.letters.size < 2) return null;
  const typed = linearRelation(bracketsAsParentheses(studentRaw));
  if (!typed) return null;
  let same;
  try {
    same = typed.strict === key.strict && positiveMultiple(typed.difference, key.difference);
  } catch {
    same = false;
  }
  if (!same) return 'incorrect';
  return checkFormAsGraded(bracketsAsParentheses(studentRaw), options.form, answerRaw) ? 'correct' : 'form';
}

/* ---------------------------------------------------------------------------
 * Plus-or-minus responses
 *
 * Chapter 10 of Elementary Algebra solves quadratics by the Square Root
 * Property, completing the square, and the Quadratic Formula, and writes
 * every pair of solutions with ±: `x=\pm4`, `x=-4\pm3\sqrt{3}`,
 * `x=\frac{-3\pm\sqrt{201}}{8}`. A learner who types them that way meant the
 * two-member set the key lists, and graded `incorrect` (the engine reads
 * `\pm4` as `PlusMinus(0,4)` and a ± inside a fraction as a parse error).
 * MathLive types ± as `\pm` (inline shortcut `+-`, the shifted minus key of
 * the virtual keyboard); `\mp`, `±`, `∓` are read the same way.
 *
 * Each comma-separated member holding exactly one ± becomes its minus and
 * plus branches (a `+` left unary — after `=`, an opening bracket, or at the
 * start — is dropped, so `x=\pm4` reads `x=-4` and `x=4`), and the expanded
 * list is graded against a list key of the same size AS A SET: the ± states
 * no order, so an ordered key's order is not required of it. The key's
 * answerForm reaches each expanded member exactly as it would a typed list.
 * A member with two ± is not expanded unless they sit in different
 * coordinates of a point (independentCoordinateSigns); a ± response against
 * any other key is 'incorrect'.
 * ------------------------------------------------------------------------ */

const PLUS_MINUS = /\\pm(?![a-zA-Z])|\\mp(?![a-zA-Z])|±|∓/g;

// A point with a ± in each of two or three coordinates, `(\pm3,\pm4)`, names
// every sign combination — the four vertices the source writes that way —
// and graded `incorrect` against the four-point key (Intermediate Algebra
// chapters 11–12 re-review, October 4, 2026). Expanded as the Cartesian
// product of its signs, one ± per coordinate and `\pm` only: a `\mp` beside
// a `\pm` pairs the signs, which this reading would get wrong, so that
// member is still not expanded. A key listing only correlated points
// (`(2,3),(-2,-3)`) has fewer members than the product and still refuses it.
function independentCoordinateSigns(member, marks) {
  if (marks.length > 3 || marks.some((mark) => mark === '\\mp' || mark === '∓')) return false;
  const point = member.replace(/\\left\s*|\\right\s*/g, '').trim().match(/^\((.*)\)$/s);
  if (!point) return false;
  const coordinates = splitTopLevelCommas(point[1]);
  return coordinates.length >= 2
    && coordinates.every((coordinate) => (coordinate.match(PLUS_MINUS) ?? []).length <= 1);
}

function plusMinusBranches(member) {
  const marks = member.match(PLUS_MINUS) ?? [];
  if (marks.length === 0) return [member];
  // A `\mp` beside a `\pm` pairs the signs: `(\pm\frac{3\sqrt2}{2},\mp\frac{3\sqrt2}{2})`
  // is the two points of a key, the upper sign of each mark together and the
  // lower together. It graded `incorrect` against that two-point key
  // (Precalculus 9.3, October 6, 2026).
  if (marks.length > 1 && marks.some((mark) => mark === '\\mp' || mark === '∓')) return correlatedSignBranches(member);
  if (marks.length > 1) {
    if (!independentCoordinateSigns(member, marks)) return null;
    return firstSignBranches(member, marks[0]).flatMap(plusMinusBranches);
  }
  return firstSignBranches(member, marks[0]);
}

function correlatedSignBranches(member) {
  const branch = (upper) => {
    let text = member;
    for (let mark = text.match(new RegExp(PLUS_MINUS.source)); mark; mark = text.match(new RegExp(PLUS_MINUS.source))) {
      const [negative, positive] = firstSignBranches(text, mark[0]);
      text = ((mark[0] === '\\mp' || mark[0] === '∓') === upper) ? negative : positive;
    }
    return text;
  };
  return [branch(true), branch(false)];
}

function firstSignBranches(member, mark) {
  const at = member.search(PLUS_MINUS);
  const before = member.slice(0, at);
  const after = member.slice(at + mark.length).replace(/^\s*\{\s*\}/, '');
  const plus = /(?:^|[=({[,<>])\s*$/.test(before) ? '' : '+';
  return [`${before}-${after}`, `${before}${plus}${after}`];
}

/** The members a response with a ± in it stands for, or null when it has none (or two in one member, outside a point's coordinates). */
function plusMinusExpansion(raw) {
  const text = String(raw ?? '');
  if (!text.match(PLUS_MINUS)) return null;
  const expanded = [];
  for (const member of splitTopLevelCommas(text)) {
    const branches = plusMinusBranches(member);
    if (!branches) return null;
    expanded.push(...branches);
  }
  return expanded;
}

function checkFormToken(studentRaw, token, answerRaw) {
  const denominator = token.match(DENOMINATOR_TOKEN);
  if (denominator) {
    const fraction = asFraction(studentRaw);
    return fraction !== null && fraction.denominator === Number(denominator[1]);
  }
  const solved = token.match(SOLVED_TOKEN);
  if (solved) return writtenSolvedFor(studentRaw, solved[1]);
  // The shape half of a measured quantity, for a caller that asks about the
  // writing alone: one numeral showing that many significant figures.
  // checkAnswer never reaches this — measuredVerdict grades the value and the
  // figures together, because how close is close enough depends on both.
  const figures = token.match(SIG_FIGS_TOKEN);
  if (figures) {
    const numeral = readNumeral(bareLatex(studentRaw));
    const wanted = Number(figures[1]);
    return numeral !== null && /^(?:\\?%)?$/.test(numeral.rest.trim())
      && numeral.sigMin <= wanted && wanted <= numeral.sigMax;
  }
  // Nor does `stem-value` ask a shape: it is about the stem (stemEcho).
  if (LAST_DIGIT_TOKEN.test(token) || token === STEM_VALUE_TOKEN || token === DRAWN_TOKEN) return true;
  // A graph reading asks no shape of the writing: readingVerdict grades it.
  if (READING_TOKEN.test(token)) return true;
  return FORM_PREDICATES[token](studentRaw, answerRaw);
}

/**
 * The tokens that read ONE expression's terms or factors. Read whole, an
 * inequality with a letter in a bound was split at its top-level signs as if
 * it were one sum: `0\le x\le9-r^{2}` is not the terms `0\le x\le9` and
 * `-r^2`, but `no-like-terms` took the first for a written zero term and
 * refused the key itself, while `1\le x\le10-1-r^{2}` hid one of its two
 * constants behind the relation and graded `correct` (Calculus Volume 3 §5.5,
 * December 23, 2026). Each side is judged by itself; a side that is one
 * letter, the bounded variable, is not judged. A solution set with numeral
 * bounds keeps its own reading (ENDPOINT_FORM_TOKENS), which exempts the
 * quantity of an estimate.
 */
const RELATION_SIDE_TOKENS = new Set(['simplified-radical', 'no-like-terms', 'single-term', 'exact', 'exact-radical', 'expanded',
  'distributed', 'polynomial', 'single-power', 'reduced-fraction', 'no-trig-products']);
/** The sides of an inequality, simple or chained, but for a lone letter — or null when the writing is not one. */
function inequalitySides(latex) {
  const text = preprocess(latex ?? '').replace(/\\left\s*|\\right\s*/g, '').trim();
  if ([OR_CONNECTIVE, AND_CONNECTIVE].some((connective) => splitAtTopLevel(text, connective).length > 1)) return null;
  const sides = splitAtTopLevel(text, ORDER_RELATION);
  if (sides.length < 2 || sides.some((side) => !side)) return null;
  return sides.filter((side) => !new RegExp(`^${SUBSCRIPTED_LETTER}$`).test(side));
}

/**
 * Is `studentRaw` written in every form its exercise requires? Value equality
 * is checked separately — this only reads the shape. A value form on an
 * inequality or interval is required of each number it bounds with
 * (boundNumbers); every other token reads the whole response.
 */
export function checkForm(studentRaw, spec, answerRaw) {
  const { tokens, valid } = parseAnswerForm(spec);
  if (!valid) return true;
  // A vector is read per component (vectorFormHolds): under one of its two
  // tokens, or against a key that is one bracketed list. Against any other
  // key a bracketed response keeps the whole-writing reading it had.
  if (tokens.some((token) => VECTOR_FORM_TOKENS.has(token))
    || (answerRaw != null && VECTOR_MARK.test(String(answerRaw)) && vectorWriting(answerRaw).kind === 'bracket')) {
    return vectorFormHolds(studentRaw, tokens, answerRaw);
  }
  // `solved:<v>` with other tokens: the formula must be solved for v, and the
  // other tokens describe the side v equals — `a=\frac{b}{bc-1}` under
  // `solved:a single-fraction reduced-fraction` reads `\frac{b}{bc-1}`, so
  // `a=\frac{2b}{2bc-2}` and `a=\frac{1}{c-\frac1b}` are `form` (Intermediate
  // Algebra 7.4, October 3, 2026). Read whole, the equation was never a single
  // fraction, so the key itself failed and `solved:` stood alone, passing an
  // unfinished right side.
  const solvedToken = tokens.find((token) => SOLVED_TOKEN.test(token));
  if (solvedToken && tokens.length > 1) {
    const variable = solvedToken.match(SOLVED_TOKEN)[1];
    const side = solvedForSide(studentRaw, variable);
    if (side === null) return false;
    const keySide = solvedForSide(answerRaw ?? '', variable) ?? answerRaw;
    // An equation form (`slope-intercept-form`) still reads the whole equation.
    const whole = tokens.filter((token) => token !== solvedToken && EQUATION_FORM_TOKENS.has(token));
    const onSide = tokens.filter((token) => token !== solvedToken && !EQUATION_FORM_TOKENS.has(token));
    return (whole.length === 0 || checkForm(studentRaw, whole.join(' '), answerRaw))
      && (onSide.length === 0 || checkForm(side, onSide.join(' '), keySide));
  }
  const bounds = tokens.some(distributesOverBounds) ? boundNumbers(studentRaw, answerRaw) : null;
  // A SHAPE token on an ordered-pair or triple key describes each coordinate,
  // as a value form already does through boundNumbers: read whole, the
  // polynomial key `(15x+1,15x-9,15x^2-7x-2)` was no sum and failed
  // `expanded` against itself, while `polynomial` passed the unworked
  // `(3(5x+1)-2,5(3x-2)+1,(3x-2)(5x+1))` (Intermediate Algebra 10.1, October
  // 3, 2026). Coordinate i is checked against the key's coordinate i, and
  // only when the response is a tuple of the key's arity; an equation form or
  // `solved:` still reads the whole writing.
  // An open interval with an infinite end, `(2,\infty)`, is written as a pair
  // but is no point: read as coordinates, `\infty` failed `single-term` and
  // `(e,\infty)` failed itself (Calculus Volume 1 3.9, December 14, 2026). It
  // is read by its finite endpoints below.
  const tupleKey = answerRaw === undefined ? null : tupleKeyMembers(answerRaw);
  const keyMembers = tupleKey?.some((member) => INFINITE_BOUND.test(preprocess(member).replace(/\\left\s*|\\right\s*/g, '').trim()))
    ? null : tupleKey;
  const studentMembers = keyMembers ? tupleKeyMembers(studentRaw) : null;
  const coordinates = studentMembers?.length === keyMembers?.length ? studentMembers : null;
  const perCoordinate = (token) => coordinates !== null && !distributesOverBounds(token)
    && !EQUATION_FORM_TOKENS.has(token) && !SOLVED_TOKEN.test(token);
  const endpoints = coordinates === null && tokens.some((token) => ENDPOINT_FORM_TOKENS.has(token))
    ? solutionSetEndpoints(studentRaw, answerRaw) : null;
  const relationSides = coordinates === null && tokens.some((token) => RELATION_SIDE_TOKENS.has(token))
    ? inequalitySides(studentRaw) : null;
  // A polynomial shape token reads each side of an equation key (SIDE_FORM_TOKENS).
  const equationSides = coordinates === null && answerRaw !== undefined
    && tokens.some((token) => SIDE_FORM_TOKENS.has(token)) && topLevelEquationSides(preprocess(answerRaw)) !== null
    ? topLevelEquationSides(studentRaw) : null;
  return tokens.every((token) => {
    if (bounds !== null && distributesOverBounds(token)) {
      return bounds.every((bound) => checkFormToken(bound, token, answerRaw));
    }
    if (endpoints !== null && ENDPOINT_FORM_TOKENS.has(token)) {
      return endpoints.every((bound) => checkFormToken(bound, token, answerRaw));
    }
    if (relationSides !== null && RELATION_SIDE_TOKENS.has(token)) {
      return relationSides.every((side) => checkFormToken(side, token, answerRaw));
    }
    if (perCoordinate(token)) {
      // A coordinate the key itself rounds to a decimal is a number, not a
      // shape: the polar key `(2\sqrt{5},0.464)` failed `simplified-radical`
      // against itself for its angle, so no token held the radius simplified
      // (Precalculus chapters 7–8 re-review, October 5, 2026). Its place
      // takes a bare number; the value grader judges the rounding.
      const roundedPlace = (member, i) => /\./.test(keyMembers[i])
        && PLAIN_NUMBER_KEY.test(preprocess(keyMembers[i]).trim()) && PLAIN_NUMBER_KEY.test(preprocess(member).trim());
      return coordinates.every((member, i) => roundedPlace(member, i) || checkFormToken(member, token, keyMembers[i]));
    }
    if (equationSides !== null && SIDE_FORM_TOKENS.has(token)) {
      if (token === 'no-like-terms' && likeTermsAcrossSides(equationSides)) return false;
      return equationSides.every((side) => checkFormToken(side, token, answerRaw));
    }
    return checkFormToken(studentRaw, token, answerRaw);
  });
}

/**
 * What a parsed term is a multiple of — its variable and radical part with
 * the numeral coefficient dropped (`'constant'` for a number): two terms with
 * one signature are like terms. `\frac{\sqrt2}{2}` and `\frac{3\sqrt2}{4}`
 * share one, a numeral denominator being part of the coefficient.
 */
function likeTermSignature(term) {
  const parts = [];
  const walk = (e) => {
    if (e.operator === 'Multiply') e.ops.forEach(walk);
    else if (e.operator === 'Negate') walk(e.ops[0]);
    else if (e.isNumberLiteral) parts.push(...radicalParts(e.json));
    else if (e.operator === 'Divide' && e.ops[1].isNumberLiteral && radicalParts(e.ops[1].json).length === 0) {
      walk(e.ops[0]);
    } else {
      const base = e.operator === 'Power' ? e.ops[0] : e;
      const power = e.operator === 'Power' ? e.ops[1].toString() : '1';
      parts.push(`${base.toString()}^${power}`);
    }
  };
  walk(term);
  return parts.sort().join('*') || 'constant';
}

/**
 * Like terms written on BOTH sides of an equation, a collection not yet made:
 * `4x^2+4y^2=1+2x+x^2` passed `no-like-terms` read side by side against the
 * polar-to-rectangular key `3x^2+4y^2-2x-1=0` (Precalculus 10.5, October 6,
 * 2026). A side written as 0 holds no term.
 */
function likeTermsAcrossSides(sides) {
  const sets = [];
  for (const side of sides) {
    let expr;
    try {
      expr = parseLatex(preprocess(side));
    } catch {
      return false;
    }
    if (!expr.isValid) return false;
    const terms = (expr.operator === 'Add' ? expr.ops : [expr]).filter((term) => !(term.isNumberLiteral && term.re === 0 && (term.im ?? 0) === 0));
    sets.push(new Set(terms.map(likeTermSignature)));
  }
  return [...sets[0]].some((signature) => sets[1].has(signature));
}

/**
 * The polynomial shape tokens read each side of an equation key: the
 * general-form keys of rotated conics (`7x'^2+9y'^2-4=0`) failed `expanded`
 * against themselves — an equation parses as no sum — and `no-like-terms`
 * took the whole equation as one term, so the rotation substitution typed
 * unworked and `8x'^2-x'^2+9y'^2-4=0` graded `correct` under every token a
 * key could declare (Precalculus 10.4, October 6, 2026). Read only when the
 * key and the response are each exactly one equation; a one-letter label is
 * stripped before the form check ever sees it (variableLabelValue).
 */
const SIDE_FORM_TOKENS = new Set(['expanded', 'distributed', 'no-like-terms', 'polynomial']);
function topLevelEquationSides(latex) {
  const text = String(latex ?? '');
  if (/[<>]|\\(?:le|ge|leq|geq|leqslant|geqslant|ne|neq|lt|gt|approx)(?![a-zA-Z])|[≤≥≠]/.test(text)) return null;
  const sides = splitAtTopLevel(text, /^=/);
  return sides.length === 2 && sides.every((side) => side.trim()) ? sides.map((side) => side.trim()) : null;
}

/**
 * Read a response written in function notation. `f(x)` cannot be unwrapped
 * from the parse: it boxes as `Multiply(f, x)` (or as an unknown function
 * application for a capital name), so a learner answering a prompt phrased
 * in function notation ("If $f(x)$ is a linear function…") with `f(x)=-7x+3`
 * was graded incorrect against the authored `y=-7x+3`. The application is
 * read off the writing — one letter applied to one letter at the start,
 * MathLive's smart fences (`f\left(x\right)`) included — two ways:
 *
 * - A LABEL, `f(x)=RHS` with no further `=`: stripped, so the value that
 *   follows is graded; asVariableEquation() then unwraps a `y=`-labelled
 *   string on the other side as it always has. Only when no further `=`
 *   remains, so a genuine equation response is never half-eaten.
 * - An OUTPUT QUANTITY inside an equation — `f(x)-4=-\tfrac12(x+1)`, the
 *   point-slope shape a function-notation prompt invites: read as `y`, the
 *   variable those answers are authored in. Only when the REMAINDER of the
 *   response writes no `y` of its own and the argument is not `y` itself, so
 *   the reading can never collide with a meaning the response already gave
 *   `y` — the application being replaced does not count against itself, or a
 *   learner naming their function `y` (`y(t)-4=…`) would be refused the very
 *   rewrite that reads their notation.
 *
 * Applied to the student and the authored answer alike, so grading an answer
 * against its own text stays reflexive — the invariant self-grading
 * (tools/verify/verify-section.mjs) relies on.
 */
/**
 * The name may carry the `_{p…}` subscript foldPrimes() writes for a prime —
 * chapter 12's derivative asks invite `f'(x)=2x+3` (MathLive: `f^{\prime}(x)=`),
 * which folds to `f_{p}(x)=…` before this reads it — and the argument may be
 * a numeral (`f'(3)=6`, `f(2)=5`) for the LABEL reading only: an application
 * at a number is a value, never the output quantity `y` of an equation.
 */
// `f^{-1}(x)` is an application too — an inverse-formula ask answered in
// the notation the question used.
// A subscripted name is one too (`p_3(x)=`, `p_{2}(6)=`, `S_{10}(x)=`): it has its argument here.
const FUNCTION_APPLICATION_RE = /^[a-zA-Z](?:_(?:\{[a-zA-Z0-9]+\}|[a-zA-Z0-9]))?(?:\^\{-1\})?\s*(?:\\left\s*)?\(\s*([a-zA-Z]|-?\d+(?:\.\d+)?)\s*(?:\\right\s*)?\)\s*/;
/** A written Leibniz label, `\frac{dy}{dx}=…` or `\frac{d^2y}{dx^2}=…` — stripped the way `f'(x)=` is. */
const LEIBNIZ_LABEL_RE = /^\\[tdc]?frac\s*\{\s*d\s*(?:\^\s*(?:\{\s*\d\s*\}|\d))?\s*[a-zA-Z]?\s*\}\s*\{\s*d[a-zA-Z]\s*(?:\^\s*(?:\{\s*\d\s*\}|\d))?\s*\}\s*=(?![=<>])/;

/**
 * Does the writing give `y` a meaning of its own? Variables here are single
 * letters, so any `y` outside a command name counts — including one inside
 * an implicit product (`xy`), which a letter-boundary regex misses. Command
 * names are stripped whole, and over-detecting (a `y` inside `\text{…}`)
 * merely refuses the rewrite — the safe direction: the response grades as
 * written.
 */
const writesY = (latex) => latex.replace(/\\[a-zA-Z]+/g, ' ').includes('y');

/**
 * A Greek letter applied to a variable, as a label: `\mu(x)=e^{e^{x}}`, the
 * integrating factor in the page's own notation, graded `incorrect` against
 * the key `e^{e^{x}}` where `\mu=…`, `p(x)=…` and `m(x)=…` were read
 * (Calculus Volume 2 §4.5, December 21, 2026). The letter is any of
 * `\alpha`…`\omega` or a capital, never `\pi`, with the `_{p…}` of a prime
 * as a Latin label takes it. It is a label only where a Latin one is — an
 * `=` after the application and no other — and only when the letter is
 * written nowhere else: not in the rest of the writing, and not in the key
 * being graded beyond the key's own such label (keyGreekLetters). So
 * `\lambda(x+1)=2`, `\pi(x+1)`, `\theta(t)` with no `=`, and `\alpha(t)=…`
 * against a key in `\alpha` are the products they were.
 */
const GREEK_FUNCTION_LETTER = String.raw`\\(?:alpha|beta|gamma|delta|epsilon|varepsilon|zeta|eta|theta|vartheta|iota|kappa|lambda|mu|nu|xi|rho|sigma|varsigma|tau|upsilon|phi|varphi|chi|psi|omega|Gamma|Delta|Theta|Lambda|Xi|Sigma|Upsilon|Phi|Psi|Omega)(?![a-zA-Z])`;
// A density has two arguments or three, `\rho(x,y,z)=x^2+y^2` (Volume 3 §5.6).
const GREEK_ARGUMENT = String.raw`(?:[a-zA-Z]|${GREEK_FUNCTION_LETTER})`;
const GREEK_APPLICATION = String.raw`(${GREEK_FUNCTION_LETTER})\s*(?:_\{p+\})?\s*(?:\\left\s*)?\(\s*${GREEK_ARGUMENT}(?:\s*,\s*${GREEK_ARGUMENT})*\s*(?:\\right\s*)?\)`;
const GREEK_APPLICATION_LABEL_RE = new RegExp(String.raw`^\s*${GREEK_APPLICATION}\s*=(?![=<>])`);
const GREEK_APPLICATION_ONLY_RE = new RegExp(String.raw`^\s*${GREEK_APPLICATION}\s*$`);
// A subscripted letter is another symbol: `\theta_0` in the answer is not the
// label's `\theta`, so `\theta(t)=\theta_0\cos(…)` is the labelled answer. It
// was `incorrect` (Calculus Volume 3's second Knowledge Check, December 23, 2026).
const writesGreek = (text, letter) => new RegExp(String.raw`${letter.replace(/\\/g, '\\\\')}(?![a-zA-Z])(?!\s*_)`).test(text);
/** The Greek letters the key being graded writes outside a leading label of its own: held for one outermost checkAnswer(). */
let keyGreekLetters = '';
const keyGreek = (answerRaw, accept) => [answerRaw, ...String(accept ?? '').split(';;')].filter((key) => typeof key === 'string' && key.includes('\\'))
  .map((key) => { const label = GREEK_APPLICATION_LABEL_RE.exec(key); return label ? key.slice(label[0].length) : key; }).join(' ');
/** What follows a leading Greek application label, or null when the writing does not begin with one. */
function afterGreekLabel(latex) {
  const label = GREEK_APPLICATION_LABEL_RE.exec(latex);
  if (!label) return null;
  const rest = latex.slice(label[0].length);
  if (!rest.trim() || rest.includes('=') || writesGreek(rest, label[1]) || writesGreek(keyGreekLetters, label[1])) return null;
  return rest.trim();
}

function readFunctionNotation(latex) {
  const leibniz = latex.match(LEIBNIZ_LABEL_RE);
  if (leibniz && !latex.slice(leibniz[0].length).includes('=')) {
    return latex.slice(leibniz[0].length).trim();
  }
  const application = latex.match(FUNCTION_APPLICATION_RE);
  if (!application) return afterGreekLabel(latex) ?? latex;
  const rest = latex.slice(application[0].length);
  if (/^=(?![=<>])/.test(rest) && !rest.slice(1).includes('=')) {
    return rest.slice(1).trim();
  }
  if (/^[a-zA-Z]$/.test(application[1]) && rest.includes('=') && application[1] !== 'y' && !writesY(rest)) {
    return `y${rest}`;
  }
  return latex;
}

/**
 * A label whose argument is an expression — `g(m^2)=4m^2-7`, `f(x+2)=…`,
 * `h(f(-2))=…` — or which is itself an expression of applications —
 * `f(x)+f(2)=x^2+4`, `-f(x)=…`, `f(x)\cdot g(x)=…`: the quantity the ask
 * named ("find $g(m^2)$", "find $f(x)+f(2)$"), written before the answer
 * the way the book's worked examples write it. FUNCTION_APPLICATION_RE reads
 * only a letter or numeral argument, so these graded `incorrect` against a
 * right key (Intermediate Algebra 3.5, September 28, 2026). Stripped only
 * when the KEY writes no `=` (a key that is an equation — a polar
 * `r(1+\cos\theta)=5`, a translation `x(x+2)=15` — is compared as the
 * equation it is), when the response has exactly one `=` and no order
 * relation, and when the left side is nothing but applications joined by
 * `+`, `-`, `\cdot`, `\times` (one leading sign allowed) — `f(x)-4=…` keeps
 * its output-quantity reading. A name that appears inside its own argument
 * is a product, not an application (`x(x+2)=15`), and is left alone. A
 * single application at a letter or numeral is left to readFunctionNotation,
 * which already reads it. Not read: a quotient of applications (the
 * difference quotient `\frac{f(x+h)-f(x)}{h}=…`) and a coefficient
 * (`2f(x)=…`).
 */
// A combined function's name, `(f+g)`, `(f-g)`, `(f\cdot g)`, `(fg)`,
// `(f\circ g)`, `(\frac{f}{g})`, `(f/g)`, then the argument's opening
// parenthesis: the label the books print on every function-arithmetic answer
// (`(f+g)(x)=3x^2-6x-3`, `(f-g)(-2)=17`), which graded `incorrect` against a
// right key (Intermediate Algebra 5.1, October 3, 2026). Groups 1–2 (or 3–4
// for the fraction) are the two letters.
const COMBINED_FUNCTION_NAME_RE = /^\(\s*(?:([a-zA-Z])\s*(?:[+-]|\\cdot(?![a-zA-Z])|\\times(?![a-zA-Z])|\\circ(?![a-zA-Z])|\/)?\s*([a-zA-Z])|\\frac\{([a-zA-Z])\}\{([a-zA-Z])\})\s*\)\s*\(/;

/**
 * A CHAIN of two labels on a bare key — `y=f(x)=\frac{\sqrt[3]{x}}{2}`, the
 * source's own answer shape for "find a formula", or `f(x)=y=…` — read as the
 * function label alone, which the readers below already strip. The chain
 * graded `incorrect` (Precalculus 1.1, October 4, 2026). Exactly one letter
 * label and one function application, the letter neither the application's
 * argument nor written in the value: a letter on its own right side is an
 * equation, not a label (Intermediate Algebra chapters 11–12 re-review).
 */
const CHAIN_LETTER_LABEL = /^\s*([a-zA-Z])\s*=(?![=<>])/;
const CHAIN_APPLICATION_LABEL = /^\s*([a-zA-Z](?:_\{p+\})?(?:\^\{-1\})?\s*\(\s*([a-zA-Z])\s*\))\s*=(?![=<>])/;
function readLabelChain(latex, answerRaw) {
  if (answerRaw == null || preprocess(String(answerRaw)).includes('=')) return latex;
  const text = latex.replace(/\\(?:left|right)\s*/g, '');
  const letterFirst = text.match(CHAIN_LETTER_LABEL);
  const applicationAfter = letterFirst && text.slice(letterFirst[0].length).match(CHAIN_APPLICATION_LABEL);
  const applicationFirst = text.match(CHAIN_APPLICATION_LABEL);
  const letterAfter = applicationFirst && text.slice(applicationFirst[0].length).match(CHAIN_LETTER_LABEL);
  let letter;
  let application;
  let value;
  if (applicationAfter) {
    [letter, application] = [letterFirst[1], applicationAfter];
    value = text.slice(letterFirst[0].length + applicationAfter[0].length);
  } else if (letterAfter) {
    [letter, application] = [letterAfter[1], applicationFirst];
    value = text.slice(applicationFirst[0].length + letterAfter[0].length);
  } else {
    return latex;
  }
  if (!value.trim() || value.includes('=') || letter === application[2]) return latex;
  if (value.replace(/\\[a-zA-Z]+/g, ' ').includes(letter)) return latex;
  return `${application[1]}=${value}`;
}

/**
 * A label that is a norm or a word, and a subscript set upright: a speed
 * typed `\|\mathbf{v}(t)\|=\sqrt{9+4t^2}` was `invalid`, `\text{speed}=…`
 * `incorrect`, and `a_{\text{N}}=2` `form` under `decimal`, where `v(t)=…` and
 * `a_N=2` are read (Calculus Volume 3 chapter 3, December 22, 2026). The norm
 * of ONE letter — double bars, or single bars around an application
 * `|v(t)|` — and one `\text{word}` before the only `=` are stripped;
 * `a_{\text{N}}=` becomes `a_{N}=`, the label the readers below know. So is
 * one letter under a bar, `\bar{x}=`, or `xbar=` as the field has it. Only
 * against a key that is no equation (the callers' own condition), so
 * `|x|=5` stays an equation everywhere.
 */
const NORM_BAR = String.raw`(?:\\\||\\[lr]?Vert(?![a-zA-Z])\s*)`;
const NAMED_LABEL = new RegExp(String.raw`^\s*(?:\\(?:bar|overline)\s*(?:\{\s*[a-zA-Z]\s*\}|[a-zA-Z])|[a-zA-Z]bar|${NORM_BAR}\s*[a-zA-Z](?:'|\^\{?\\prime\}?)*\s*(?:\(\s*[a-zA-Z0-9]\s*\))?\s*${NORM_BAR}`
  + String.raw`|\|\s*[a-zA-Z](?:'|\^\{?\\prime\}?)*\s*\(\s*[a-zA-Z0-9]\s*\)\s*\|`
  + String.raw`|\\text\{\s*[a-zA-Z][a-zA-Z ]*\})\s*=(?![=<>])\s*`);
const UPRIGHT_SUBSCRIPT_LABEL = /^(\s*[a-zA-Z])_\{\s*\\(?:text|mathrm|textbf|mathbf)\s*\{\s*([a-zA-Z0-9]+)\s*\}\s*\}(\s*=(?![=<>]))/;
function readNamedLabel(text) {
  const named = NAMED_LABEL.exec(text);
  if (named) {
    const value = text.slice(named[0].length);
    return value.trim() && !value.includes('=') ? value : text;
  }
  return text.replace(UPRIGHT_SUBSCRIPT_LABEL, '$1_{$2}$3');
}

function readExpressionLabel(raw, answerRaw) {
  if (answerRaw == null || preprocess(String(answerRaw)).includes('=')) return raw;
  const unlabelled = readNamedLabel(raw.replace(/\\(?:left|right)\s*/g, ''));
  const latex = unlabelled === raw.replace(/\\(?:left|right)\s*/g, '') ? raw : unlabelled;
  const text = latex.replace(/\\(?:left|right)\s*/g, '');
  if ((text.match(/=/g) || []).length !== 1 || /[<>]|\\[lg]eq?(?![a-zA-Z])|\\ne(?![a-zA-Z])/.test(text)) return latex;
  const at = text.indexOf('=');
  const lhs = text.slice(0, at).trim();
  let i = 0;
  let applications = 0;
  let simple = true;
  if (lhs[i] === '-' || lhs[i] === '+') {
    i += 1;
    simple = false;
  }
  for (;;) {
    while (lhs[i] === ' ') i += 1;
    const name = lhs.slice(i).match(/^([a-zA-Z])(?:_\{p+\})?(?:\^\{-1\})?\s*\(/)
      || lhs.slice(i).match(COMBINED_FUNCTION_NAME_RE);
    if (!name) return latex;
    if (name.length > 2) simple = false;
    const open = i + name[0].length - 1;
    let depth = 0;
    let close = -1;
    for (let j = open; j < lhs.length; j += 1) {
      if (lhs[j] === '(') depth += 1;
      else if (lhs[j] === ')' && (depth -= 1) === 0) { close = j; break; }
    }
    if (close === -1) return latex;
    const argument = lhs.slice(open + 1, close).trim();
    const letters = name.length > 2 ? [name[1] || name[3], name[2] || name[4]] : [name[1]];
    if (!argument || letters.some((l) => argument.replace(/\\[a-zA-Z]+/g, ' ').includes(l))) return latex;
    if (!/^(?:[a-zA-Z]|-?\d+(?:\.\d+)?)$/.test(argument)) simple = false;
    applications += 1;
    i = close + 1;
    while (lhs[i] === ' ') i += 1;
    if (i >= lhs.length) break;
    const operator = lhs.slice(i).match(/^(?:[+-]|\\cdot(?![a-zA-Z])|\\times(?![a-zA-Z]))/);
    if (!operator) return latex;
    i += operator[0].length;
  }
  if (applications === 1 && simple) return latex;
  const value = text.slice(at + 1).trim();
  return value || latex;
}

/**
 * The equation reading of a LABELLED response, for the form check only.
 * `f(x)=5(x-3)` is the label reading `5(x-3)` for value grading — but as
 * writing it is also the collapsed-origin point-slope equation `y=5(x-3)`,
 * and an equation-shaped form predicate must be shown the equation, or a
 * correct value written in the very shape the ask names reports 'form'.
 * null when the response is not a labelled equation, or already gives `y` a
 * meaning of its own (as the argument or in the value).
 */
function functionLabelEquation(latex) {
  const application = latex.match(FUNCTION_APPLICATION_RE);
  if (!application || !/^[a-zA-Z]$/.test(application[1])) return null;
  const rest = latex.slice(application[0].length);
  if (!/^=(?![=<>])/.test(rest) || rest.slice(1).includes('=')) return null;
  if (application[1] === 'y' || writesY(rest)) return null;
  return `y${rest}`;
}

/**
 * The form check exactly as checkAnswer() applies it: on the
 * function-notation-normalized writing, a labelled value read as its value,
 * and the labelled-equation reading accepted too for a form that reads
 * equations. Exported so the content lint's cheap shape pre-filter can
 * never disagree with the grader about the same text.
 */
function formAcceptedAsWritten(written, spec, answerRaw) {
  const preprocessed = readExpressionLabel(readLabelChain(written, answerRaw), answerRaw);
  // A labelled VALUE is judged on the value alone. The whole equation was
  // read first, and a value form has no reading of an `=`: `no-like-terms`
  // and `simplified-radical` took `y=12q^2+9q^2`, `a_n=…` and
  // `y=8\sqrt2-9\sqrt2` as one unfinished term, so the printed prompt behind
  // any label graded `correct` where the bare prompt graded `form`
  // (Intermediate Algebra chapters 11–12 re-review, October 4, 2026). The
  // equation readings below stay for the forms that read equations. Read
  // after the function label is gone, so `f(x)=x` is never the trailing
  // label `=x` on the value `f(x)`.
  const normalized = readFunctionNotation(preprocessed);
  const value = variableLabelValue(normalized, spec);
  if (value !== null) return checkForm(value, spec, answerRaw);
  if (checkForm(normalized, spec, answerRaw)) return true;
  const equation = functionLabelEquation(preprocessed);
  return equation !== null && readsEquations(spec) && checkForm(equation, spec, answerRaw);
}

// Forms whose shape IS an equation: a `y=` on the response is part of what
// they read, never a label to strip.
const EQUATION_FORM_TOKENS = new Set([
  'point-slope-form', 'slope-intercept-form', 'vertex-form', 'conic-standard-form',
  'parabola-standard-form', 'circle-standard-form', 'line-standard-form', 'exponential-form', 'logarithmic-form', 'translation',
]);

/** Does the spec name a form that reads an equation (a named shape or `solved:`)? */
function readsEquations(spec) {
  const { tokens, valid } = parseAnswerForm(spec);
  return valid && tokens.some((token) => EQUATION_FORM_TOKENS.has(token) || SOLVED_TOKEN.test(token));
}

// The label may carry a subscript, `a_n=-3n+35`, `a_{n}=…`, `S_n=…`,
// `a_1=5`: a sequence's term or sum written before its formula the way the
// book's chapter 12 answers write it. The value grader already reads `a_n`
// as one variable, but the form check saw the whole equation, so the right
// formula graded `form` under `expanded`/`distributed` — and a key written
// `a_n=…` failed its own form (Intermediate Algebra chapters 11–12
// re-review, October 4, 2026). Only a letter or numeral index: a recursive
// formula's `a_{n-1}` is never a label.
// A lowercase Greek letter is a one-letter label too: a law-of-sines stem
// names its angles α, β, γ, and `\alpha=27.7^\circ` — value-graded as 27.7°
// like `A=27.7^\circ` — graded `form` under `degrees`, its label read as part
// of the writing (Precalculus chapters 7–8 re-review, October 5, 2026). Never
// `\pi`, which is a number, not a name.
const GREEK_LABEL_LETTER = String.raw`\\(?:alpha|beta|gamma|delta|epsilon|varepsilon|zeta|eta|theta|vartheta|iota|kappa|lambda|mu|nu|xi|rho|sigma|tau|upsilon|phi|varphi|chi|psi|omega)(?![a-zA-Z])`;
const LABEL_LETTER = String.raw`(?:[a-zA-Z]|${GREEK_LABEL_LETTER})`;
// The same two for text whose spaces and braces are gone.
const GREEK_LETTER_BARE = GREEK_LABEL_LETTER.replaceAll('(?![a-zA-Z])', '');
const LABEL_LETTER_BARE = LABEL_LETTER.replaceAll('(?![a-zA-Z])', '');
const SUBSCRIPTED_LETTER = String.raw`${LABEL_LETTER}(?:_(?:[a-zA-Z0-9]|\{\s*[a-zA-Z0-9]+\s*\}))?`;
// A coordinate's label in labelledCoordinates(): one letter, or a Greek
// one — the polar pair typed `r=9.8489,\theta=203.96^\circ` graded
// `incorrect` against `(9.8489,203.96^\circ)` where `x=6, y=1` grades
// against `(6,1)` (Precalculus knowledge checks re-review, October 12, 2026).
const LABELLED_MEMBER = new RegExp(String.raw`^(${LABEL_LETTER})\s*=(?![=<>])\s*([\s\S]+)$`);
const LEADING_VARIABLE_LABEL = new RegExp(String.raw`^\s*${SUBSCRIPTED_LETTER}\s*=(?![=<>])`);
const TRAILING_VARIABLE_LABEL = new RegExp(String.raw`(?<![=<>!])=\s*${SUBSCRIPTED_LETTER}\s*$`);

/**
 * The labels of the calculus of several variables, dropped before anything
 * is graded: `\frac{\partial f}{\partial x}=…`, `\partial f/\partial x=…`,
 * `\frac{\partial}{\partial x}f(x,y)=…`, `\frac{\partial^2f}{\partial x\partial y}=…`,
 * each at a point too (`…(2,-2)=`, `…|_{(2,-2)}=`); `f_x(x,y)=…`,
 * `f_x(2,-2)=…`, `F_\theta=…`; the differential and the increment, `dz=…`,
 * `\Delta z=…`; `dS/dt=…` with its slash flat, as pasted text has it; the directional derivative, `D_uf=…`,
 * `D_{\mathbf{u}}f(3,4)=…`; and the Jacobian's quotient,
 * `\frac{\partial(x,y)}{\partial(u,v)}=…`, two letters over two or three over
 * three (chapter 5, December 23, 2026); a divergence, a curl and a Laplacian,
 * `\operatorname{div}\mathbf{F}=`, `divF=`, `\nabla\cdot\mathbf{F}(1,2,3)=`,
 * `\operatorname{curl}\mathbf{F}\cdot\mathbf{k}=`, `\nabla^2f=` (chapter 6,
 * December 23, 2026: before a vector the curl's was read, before a scalar
 * none was). Each graded `incorrect`, `form` or `invalid`
 * where `f_x=…` and `\frac{df}{dx}=…` were read (Calculus Volume 3 chapter
 * 4, December 22, 2026).
 *
 * A label is what stands before the ONLY `=` of the response, or of one
 * member of a list, against a key that writes no `=` of its own; what follows
 * is graded as if typed alone. The name is not compared with anything, as
 * `f_x=`'s never was: the key's value under the wrong derivative's name
 * (`f_y=` for $f_x$) is `correct`, and another derivative's value is wrong
 * under any name — but for the inverse of the Jacobian asked
 * (labelsInverseJacobian). `label\approx…` leaves the `\approx` for the rounded-key
 * reading. A `differential` item reads its own `d<letter>=`
 * (differentialVerdict), so its response is left alone.
 */
const DERIVATIVE_LABEL_RE = (() => {
  // Matched against a head with its spaces and `\left`/`\right` removed.
  const letter = LABEL_LETTER.replaceAll('(?![a-zA-Z])', '');
  const greek = GREEK_LABEL_LETTER.replaceAll('(?![a-zA-Z])', '');
  const power = String.raw`(?:\^(?:\{\d\}|\d))?`;
  const group = String.raw`\((?:[^()]|\([^()]*\))+\)`;
  const point = String.raw`(?:${group}|(?:\||\\vert)_(?:\{(?:[^{}]|\{[^{}]*\})+\}|${group}))`;
  // A bracket holding a comma is an argument list, never a factor.
  const list = String.raw`\((?=(?:[^(),]|\([^()]*\))*,)(?:[^()]|\([^()]*\))+\)`;
  const fraction = String.raw`\\[tdc]?frac`;
  const below = String.raw`\{(?:\\partial${letter}${power})+\}`;
  const direction = String.raw`-?(?:\\(?:mathbf|vec|hat|boldsymbol|bm|overrightarrow)(?:\{(?:\\mathbf\{)?[a-zA-Z]{1,2}\}?\}|[a-zA-Z])|${letter})`;
  return new RegExp(`^(?:${[
    String.raw`${fraction}\{\\partial${power}${letter}(?:${list})?\}${below}${point}?`,
    String.raw`${fraction}\{\\partial${power}\}${below}${letter}(?:${list})?`,
    String.raw`\\partial${power}${letter}/(?:\\partial${letter}${power})+(?:${point})?`,
    String.raw`${fraction}\{d${power}${letter}\}\{d${letter}${power}\}`,
    String.raw`d${power}${letter}/d${letter}${power}`,
    String.raw`${letter}_(?:\{${letter}+\}|${letter})${list}`,
    String.raw`${letter}_(?:\{${letter}*${greek}${letter}*\}|${greek})(?:${list})?`,
    String.raw`${greek}_(?:\{${letter}+\}|${letter})(?:${list})?`,
    String.raw`(?:d|\\Delta)${letter}(?:${list})?`,
    ...[1, 2].flatMap((more) => {
      const letters = String.raw`\\partial\(${letter}(?:,${letter}){${more}}\)`;
      return [String.raw`${fraction}\{${letters}\}\{${letters}\}`, `${letters}/${letters}`];
    }),
    String.raw`D_(?:\{${direction}\}|${direction})${letter}(?:${list})?`,
  ].join('|')})$`);
})();
/**
 * Against a key that is a number or a percent, two more: a relative error,
 * `\frac{dV}{V}=13\%`, `\frac{\Delta z}{z}\approx0.13`, `dV/V=…`, bars or
 * none — the ratio of a quantity's change to that SAME quantity — and a value
 * at a point before `\approx`, `f(4.1,0.9)\approx0.6065`, whose `=` was
 * always read (Calculus Volume 3 §4.4, December 22, 2026). A key in letters
 * keeps its reading of `\frac{dy}{y}=…`, a separated equation.
 */
const RELATIVE_CHANGE_LABEL_RE = (() => {
  const letter = LABEL_LETTER.replaceAll('(?![a-zA-Z])', '');
  const change = String.raw`\|?(?:d|\\Delta)`;
  return new RegExp(String.raw`^\|?(?:\\[tdc]?frac\{${change}(${letter})\|?\}\{\|?\1\|?\}|${change}(${letter})\|?/\|?\2)\|?$`);
})();
const VALUE_AT_POINT_RE = /^[a-zA-Z]\((?=[^()]*,)[^()]+\)$/;
const numberKey = (answerRaw) => !/[a-zA-Z]/.test(String(answerRaw).replace(/\\(?:[tdc]?frac|sqrt|pi|left|right|cdot)(?![a-zA-Z])/g, ' '));
/**
 * The operators of a vector field as a label's whole head: a divergence, a
 * curl or a Laplacian of ONE name, of another such operator's (`div curl F`),
 * or of a parenthesised expression of names — sums, products, a scalar
 * multiple, a gradient: `\operatorname{div}(\mathbf{F}\times\mathbf{G})=`,
 * `\nabla\cdot(\nabla f)=`, `\nabla\times(2\mathbf{F}-\mathbf{G})=` (Calculus
 * Volume 3 §6.5, exercise 235, December 23, 2026). The whole may stand in
 * parentheses, and a point and one dot product may follow (`(1,2,3)`,
 * `\cdot\mathbf{k}`). `head` is labelHead()'s: no spaces.
 */
const FIELD_NAME = String.raw`(?:\\(?:mathbf|vec|boldsymbol|bm|overrightarrow|hat|mathit)(?:\{[a-zA-Z]\}|[a-zA-Z])|${LABEL_LETTER_BARE})(?:_(?:\{[a-zA-Z0-9]+\}|[a-zA-Z0-9]))?`;
const FIELD_WORD = String.raw`(?:\\(?:operatorname|mathrm|text)\{(?:div|curl|grad)\}|div|curl|grad)`;
const FIELD_OPERATOR_RE = /^(?:\\(?:operatorname|mathrm|text)\{(?:div|curl)\}|div|curl|\\nabla(?:\\cdot|\\times|\^(?:\{2\}|2)))/;
const FIELD_NAME_RE = new RegExp(`^${FIELD_NAME}`);
const FIELD_EXPRESSION_RE = new RegExp(String.raw`^(?:${FIELD_WORD}|\\nabla(?:\^(?:\{2\}|2))?|\\(?:cdot|times)|\\[tdc]?frac(?:\{\d+\}|\d)(?:\{\d+\}|\d)|\d+(?:\.\d+)?|[+\-*/(),]|${FIELD_NAME})+$`);
const parenthesized = (text) => (text[0] === '(' ? text.slice(0, groupEnd(text, 0, '()') + 1) : '');
/** What follows the operator and its operand at the head's start, or null. */
function afterFieldOperator(head) {
  const operator = FIELD_OPERATOR_RE.exec(head);
  if (!operator) return null;
  const rest = head.slice(operator[0].length);
  const group = parenthesized(rest);
  if (group) return group.endsWith(')') && group.length > 2 && /[a-zA-Z]/.test(group) && FIELD_EXPRESSION_RE.test(group) ? rest.slice(group.length) : null;
  const inner = afterFieldOperator(rest);
  if (inner !== null) return inner;
  const name = FIELD_NAME_RE.exec(rest);
  return name ? rest.slice(name[0].length) : null;
}
function isFieldOperatorLabel(head) {
  const whole = parenthesized(head);
  const inside = whole && afterFieldOperator(whole.slice(1, -1)) === '';
  let rest = inside ? head.slice(whole.length) : afterFieldOperator(head);
  if (rest === null) return false;
  rest = rest.slice(parenthesized(rest).length);
  return rest === '' || (rest.startsWith('\\cdot') && FIELD_NAME_RE.exec(rest.slice(5))?.[0].length === rest.length - 5);
}
const isDerivativeLabel = (head) => DERIVATIVE_LABEL_RE.test(head) || isFieldOperatorLabel(head);
/** What stands before a label's sign, as isDerivativeLabel reads it: no spaces, no `\left`, one spelling of ∂, Δ and d. */
const labelHead = (written) => written
  .replace(/∂/g, '\\partial ').replace(/[Δ∆]/g, '\\Delta ')
  .replace(/\\left\s*\./g, '').replace(/\\(?:left|right|displaystyle|bigg?|Bigg?)(?![a-zA-Z])|\\[,;:! ]|[\s~]/g, '')
  .replace(/\\(?:mathrm|operatorname)\{d\}/g, 'd');
function afterDerivativeLabel(member, ofNumber) {
  const at = /=|\\approx(?![a-zA-Z])|≈/.exec(member);
  if (!at || at.index === 0) return null;
  const rest = member.slice(at.index + (at[0] === '=' ? 1 : 0));
  if (/[=<>]|\\(?:le|ge|ne|lt|gt)(?:q|qslant)?(?![a-zA-Z])/.test(rest) || !rest.replace(/^(?:\\approx|≈)/, '').trim()) return null;
  const head = labelHead(member.slice(0, at.index));
  if (isDerivativeLabel(head)) return rest.trim();
  return ofNumber && (RELATIVE_CHANGE_LABEL_RE.test(head.replace(/\\[lr]?vert(?![a-zA-Z])/g, '|'))
    || (at[0] !== '=' && VALUE_AT_POINT_RE.test(head))) ? rest.trim() : null;
}
/**
 * Does the response label its value as the INVERSE of the Jacobian its
 * question asks for — `\frac{\partial(u,v)}{\partial(x,y)}=\frac32` where the
 * question names `\frac{\partial(x,y)}{\partial(u,v)}`, or only `J(u,v)`,
 * the same quantity? The two are reciprocals, so the right number under that
 * name is a wrong statement (Calculus Volume 3 §5.7, December 23, 2026). The
 * letters are compared as sets: one list's order is not judged. A question
 * that names both Jacobians, or neither, does not say which is asked, and the
 * label is dropped unread as every derivative's is.
 */
const jacobianText = (written) => String(written ?? '').replace(/∂/g, '\\partial')
  .replace(/\\(?:left|right|displaystyle)(?![a-zA-Z])|\\[,;:! ]|[\s~]/g, '')
  .replace(/\\varphi|[φϕ]/g, '\\phi').replace(/θ/g, '\\theta').replace(/ρ/g, '\\rho');
const JACOBIAN_QUOTIENT = /(?:\\[tdc]?frac\{)?\\partial\(([^()]*,[^()]*)\)(?:\}\{|\/)\\partial\(([^()]*,[^()]*)\)\}?/g;
const letterSet = (list) => list.split(',').sort().join(',');
function labelsInverseJacobian(studentRaw, answerRaw, question) {
  if (!question || !/\\partial|∂/.test(String(studentRaw ?? '')) || String(answerRaw ?? '').includes('=')) return false;
  const quotients = (written) => [...jacobianText(written).matchAll(JACOBIAN_QUOTIENT)].map((m) => [letterSet(m[1]), letterSet(m[2])]);
  const named = quotients(question);
  const functions = [...jacobianText(question).matchAll(/(?<![a-zA-Z\\])J\(([^()]*,[^()]*)\)/g)].map((m) => letterSet(m[1]));
  return splitTopLevelCommas(String(studentRaw)).some((member) => {
    const at = member.search(/=|\\approx(?![a-zA-Z])|≈/);
    const [label] = at > 0 && afterDerivativeLabel(member, false) !== null ? quotients(member.slice(0, at)) : [];
    if (!label) return false;
    const [above, below] = label;
    const asked = named.some(([n, d]) => n === above && d === below) || functions.includes(below);
    return !asked && (named.some(([n, d]) => n === below && d === above) || functions.includes(above));
  });
}
/** The response with the derivative labels of its members dropped — itself when it has none. */
function withoutDerivativeLabels(studentRaw, answerRaw, spec) {
  if (studentRaw == null || answerRaw == null || !/[=≈]|\\approx/.test(String(studentRaw))) return studentRaw;
  if (String(answerRaw).includes('=') || DIFFERENTIAL_FORM.test(String(spec ?? ''))) return studentRaw;
  // Without `differential`, a key that is one `<expression> d<variable>` keeps
  // its label refused, as it was; a total differential's is read.
  if (readDifferentialKey(answerRaw) !== null && totalDifferentialKey(answerRaw) === null) return studentRaw;
  const ofNumber = numberKey(answerRaw);
  let dropped = false;
  const members = splitTopLevelCommas(String(studentRaw)).map((member) => {
    const value = afterDerivativeLabel(member, ofNumber);
    if (value === null) return member;
    dropped = true;
    return value;
  });
  return dropped ? members.join(',') : studentRaw;
}

/**
 * The value side of a one-letter LABEL, `x=13`, for a form that describes a
 * value. The value grader already reads `x=13` as 13, so a Solve item keyed
 * `13` with `decimal` declared graded the learner's natural `x=13` as `form`
 * ("now write it as a decimal") — the form check read the raw writing. Only
 * the label is stripped: `x=7+6` is still the unevaluated `7+6`. The label
 * may trail, `-7=p`, the way the book's own worked examples end ("−3 = y").
 * null when there is no label, a further `=` follows, or the form reads
 * equations.
 */
function variableLabelValue(preprocessed, spec) {
  let rest;
  const label = preprocessed.match(LEADING_VARIABLE_LABEL);
  if (label) {
    rest = preprocessed.slice(label[0].length);
  } else {
    const trailing = preprocessed.match(TRAILING_VARIABLE_LABEL);
    if (!trailing) return null;
    rest = preprocessed.slice(0, trailing.index);
  }
  if (!rest.trim() || rest.includes('=')) return null;
  const { tokens, valid } = parseAnswerForm(spec);
  if (!valid || tokens.some((token) => EQUATION_FORM_TOKENS.has(token) || SOLVED_TOKEN.test(token))) return null;
  return rest;
}

export function checkFormAsGraded(raw, spec, answerRaw) {
  const lettered = withDAsLetter(raw, answerRaw, { form: spec });
  if (lettered) return checkFormAsGraded(lettered.student, lettered.options.form, lettered.answer);
  raw = readKeyboard(raw, answerRaw);
  // A charge is read whole by `chargeVerdict`: every writing it grades — a
  // number then a sign, a sign then a number, a bare size — is one a learner
  // can submit, so the replay grades a printed "1+" rather than calling it a
  // shape the form refuses.
  if (answerRaw !== undefined && chargeVerdict(raw, answerRaw, spec)) return /^\s*[+\-−–]?\s*\d+\s*[+\-−–]?\s*$/.test(String(raw ?? ''));
  // A zero typed with decimals against a `whole-number` zero key is graded
  // (wholeNumeralVerdict), so a stem's printed "0.000" reaches the grader.
  if (answerRaw !== undefined && wholeNumeralVerdict(raw, answerRaw, { form: spec }) === 'correct') return true;
  raw = withoutDerivativeLabels(raw, answerRaw, spec);
  raw = afterProbabilityLabel(raw, answerRaw) ?? raw;
  return formAcceptedAsWritten(preprocess(raw ?? ''), spec, answerRaw);
}

/**
 * The form check for a LIST answer, applied to each member.
 *
 * Both list paths return their verdict before the scalar path's form check
 * ever runs, so a declared `answerForm` was silently ignored the moment an
 * answer held a top-level comma. That is the retype hole the tokens exist to
 * close, reopened by punctuation: "Find $\cos t$ and $\sin t$, separated by a
 * comma" keyed `\frac{\sqrt3}{2},\frac12` accepted the printed
 * `\cos\frac{\pi}{6},\sin\frac{\pi}{6}` with `evaluated-trig` declared,
 * because the list grader never asked. tools/verify/verify-replay.mjs documented the
 * gap and skipped the whole class rather than reporting it, so 451 list-keyed
 * fillins sat outside the corpus gate.
 *
 * A form describes how ONE value is written, so the requirement distributes
 * over the members: every member of a `decimal` list is a decimal, every
 * member of an `evaluated-trig` list has no trigonometric function left.
 *
 * The members are the ones the VALUE grader used — split from the raw
 * response and then reconciled against the authored member count by
 * mergeGroupedNumbers, exactly as checkOrderedList/checkUnordered do it.
 * Splitting on raw commas alone was not the same reading: both value graders
 * rejoin a digit-grouped member ("1,536"), so `90^\circ, 1,536^\circ` graded
 * as the two members it is, while the form check saw three — the orphan "1"
 * being no degree measure at all. A fully correct answer was demoted to
 * `form` by the presence of a form token, and only ever for members that
 * reach 1,000. One splitting rule, threaded from the same answer, is the only
 * way the two cannot drift.
 */
function listFormAccepted(studentRaw, members, spec) {
  if (!members || members.length < 2) return checkFormAsGraded(studentRaw, spec);
  return members.every((member) => checkFormAsGraded(member, spec));
}

/**
 * A list verdict, with the declared form applied. Only a `correct` value can
 * become `form`: the same ordering the scalar path uses, so a learner whose
 * value is wrong is never told to rewrite it. The members checked are the
 * exact reading the value grader accepted — threading them from the grader
 * is the only way the two splits cannot drift.
 */
const withListForm = (result, studentRaw, spec) => (
  result.verdict === 'correct' && !listFormAccepted(studentRaw, result.members, spec)
    ? 'form'
    : result.verdict
);

// A key that is one bare number — the answer to a word problem, a count, a
// money amount — is the only place a currency sign or a unit word can mean
// "the same number, labelled". Anywhere else a letter is a variable.
const PLAIN_NUMBER_KEY = /^-?(?:\d+(?:\.\d*)?|\.\d+)$/;

// A leading dollar sign, before or after a minus: `\$237,186`, `-\$5`.
const CURRENCY_PREFIX = /^\s*(-?)\s*\\\$\s*/;
// A leading approximation sign, optionally behind a one-letter label:
// `\approx3.32`, `≈3.32`, `x\approx3.32`. A learner rounding a root to the
// hundredths the ask names types the sign the book prints beside the result,
// and it parsed 'invalid' (Intermediate Algebra 8.1, October 3, 2026). Read,
// like the `\$`, only on a bare-number key and only at the very start: the
// bare sign goes, a label keeps its `=` reading, and what follows is graded
// as typed — `\approx3.31` is still wrong, and a sign anywhere else
// (`3.32\approx`, `2\approx3.32`) is no reading of the answer at all.
//
// Since the Precalculus chapters 7–8 re-review (October 5, 2026) the label
// may be a Greek letter (`\alpha\approx27.7`), and the sign is read the same
// way on a key that is a bare number with a degree mark (`27.7^\circ`, a
// rounded angle) and at the start of each member of a list whose members are
// all such numbers (`\alpha\approx27.7^\circ,\beta\approx40.5^\circ`).
const APPROX_SIGN = String.raw`\s*(?:(${LABEL_LETTER})\s*)?(?:\\approx(?![a-zA-Z])|≈)\s*`;
const APPROX_PREFIX = new RegExp(String.raw`^${APPROX_SIGN}`);
const APPROX_MEMBER_PREFIX = new RegExp(String.raw`(^|,)${APPROX_SIGN}`, 'g');
/**
 * Is every top-level member of the key a bare number, with or without a
 * degree mark — so a leading `\approx` on a response member is a rounding
 * sign, never part of a value? A lone bare number takes the older scalar path.
 */
function approximableMembers(keyText) {
  const members = splitTopLevelCommas(keyText);
  return members.length > 0 && members.every((member) => {
    const text = member.trim();
    const head = text.match(DEGREE_MARK_AT_END);
    return PLAIN_NUMBER_KEY.test(head ? head[1].trim() : text);
  });
}
// A dollar sign directly before a numeral (or a minus and a numeral) anywhere
// in an inequality or interval response: `s\geq\$4,000,000`, `(-\infty,\$5]`.
const BOUND_CURRENCY = /\\\$\s*(?=-?\s*(?:\d|\.\d))/g;

// A number followed only by unit words: `140 miles`, `140\text{ miles}`,
// `74\mathrm{ft}`, `36ft^2`. Bare letters must run to two or more, so a
// single trailing letter (`140x`) is never read as a unit. A degree mark
// (`^\circ`, `°`, or MathLive's degree key `\degree`) counts too, with an optional `F`/`C` after it: `-6^\circ` or `96^\circ F`
// on a temperature key is the right number labelled, not a wrong one. So is
// the ohm, `0.025\ \Omega`, with its prefix (`k\Omega`, `\text{k}\Omega`), and
// a `\mu` before an upright unit (`\mu\text{m}`): neither is a word in letters,
// and each graded `incorrect` (Calculus Volume 3 §4.4, December 22, 2026).
// A rate is one too: a slash between units, `in^2/min`, `m/s`,
// `\text{ in}^2/\text{min}` (§4.5, the same day). It must follow a unit, so
// `12/x` and `12x/y` are the quotients they were.
const UNIT_WORDS = String.raw`((?!\s*\/)(?:(?:[kM]\s*)?(?:\\Omega(?![a-zA-Z])|[ΩΩ])|\\mu(?=\s*\\(?:text|textrm|mathrm|operatorname)\s*\{)|\\(?:text|textrm|mathrm|operatorname)\s*\{[^{}]*\}|[A-Za-z]{2,}|\^\{?[23]\}?|(?:\^\s*\{?\s*\\circ\s*\}?|\\degree\b|°)(?:\s*[CF](?![A-Za-z]))?|m(?=\s*\/)|\/\s*(?:[A-Za-z]+|(?=\\(?:text|textrm|mathrm|operatorname)\s*\{))|\\ |\s)+)$`;
const UNIT_TAIL = new RegExp(String.raw`^(-?(?:\d+(?:\.\d*)?|\.\d+))\s*${UNIT_WORDS}`);

// The same unit words after a numeral fraction or mixed number, `\frac{1}{6}
// \text{ hours}`, `2\frac{1}{2}\text{ hours}` — read off the writing before
// preprocess() groups a mixed number that a letter follows. A key that is one
// numeral fraction or mixed number is a quantity exactly as a bare-number key
// is, and its right value with a unit graded 'incorrect' where `0.5\text{
// hours}` reported 'unit' (Elementary Algebra knowledge check 1–5, September
// 27, 2026).
const FRACTION_UNIT_TAIL = new RegExp(String.raw`^(-?\s*(?:\d+\s*)?\\[tdc]?frac\s*(?:\{\s*\d+\s*\}|\d)\s*(?:\{\s*\d+\s*\}|\d))\s*${UNIT_WORDS}`);

/**
 * A key that is one constant holding π, e, a root or a logarithm,
 * `\frac{64000}{\pi}`: no letter, list, equation, percent or degree mark.
 */
const CONSTANT_COMMANDS = /\\(?:[tdc]?frac|sqrt|pi|cdot|times|left|right|exp|ln|log|sin|cos|tan|cot|sec|csc|arcsin|arccos|arctan)(?![a-zA-Z])/g;
function constantKey(answerRaw) {
  const key = String(answerRaw ?? '').trim();
  if (!key || /[=<>%|]|\\[,;:! ]*(?:circ|degree|infty)/.test(key) || splitTopLevelCommas(stripGroupingCommas(key)).length > 1) return false;
  if (/[a-df-zA-Z\\]/.test(key.replace(CONSTANT_COMMANDS, ' '))) return false;
  const text = preprocess(key);
  return !PLAIN_NUMBER_KEY.test(text) && asFraction(text) === null && asMixedNumber(text) === null;
}

/**
 * The unit after such a constant, `80\pi\text{ cm}^3`: { value }, or null.
 * The letter rule took every one for an unfinished formula — `form`, "still
 * has a letter in it", right number or wrong (Calculus Volume 3 §§4.5 and
 * 4.7, December 22, 2026). Upright words are a unit; bare letters only when
 * they spell one, so `2\pi rh` and `80\pi r^2` are the formulas they were.
 */
const BARE_UNITS = '(?:cm|mm|km|nm|inch(?:es)?|in|feet|foot|ft|yd|miles?|mi|mph|mg|kg|mL|sec(?:onds?)?|min(?:utes?)?|hours?|hr|days?|years?|yr|ohms?|rad|Hz|lb|oz|gal|units?|meters?|liters?)(?![a-zA-Z])';
const UPRIGHT_UNIT = String.raw`\\(?:text|textrm|mathrm|operatorname)\s*\{(?:[^{}]|\{[^{}]*\})*[a-zA-Z](?:[^{}]|\{[^{}]*\})*\}`;
const ONE_UNIT = String.raw`(?:(?:${UPRIGHT_UNIT}\s*)*(?:${UPRIGHT_UNIT}|(?<![a-zA-Z])${BARE_UNITS}|(?:(?<![a-zA-Z])[kM])?\\Omega(?![a-zA-Z])|Ω)(?:\s*(?:\^\s*(?:\{\s*-?\d\s*\}|\d)|[²³]))?)`;
const RATE_UNIT = String.raw`(?:${ONE_UNIT}|m|g|L|h|s)`;
const CONSTANT_UNIT_TAIL = new RegExp(String.raw`^([\s\S]*?[\d})πe]|[\s\S]*\\pi)(?:\s|\\[,;:! ])*(?:${ONE_UNIT}(?:\s*(?:\/|\\cdot\s*)?\s*${RATE_UNIT}(?:\s*\^\s*(?:\{\s*-?\d\s*\}|\d))?)*)\s*$`);
function constantWithUnit(studentRaw, answerRaw) {
  // `\frac{121\pi}{4}\approx95\text{ cm}^2` is the value and its rounding: the unit is the rounding's.
  if (studentRaw == null || /\\approx(?![a-zA-Z])|≈/.test(String(studentRaw)) || !constantKey(answerRaw)) return null;
  const tail = CONSTANT_UNIT_TAIL.exec(flatRate(studentRaw));
  return tail && !/\\(?:text|textrm|mathrm|operatorname)\s*$/.test(tail[1]) ? { value: tail[1] } : null;
}

/**
 * A rate as the field stacks it when `/` is typed — `12\frac{in^2}{min}`, or
 * `\frac{12in^2}{min}` with the number swept into the numerator — written
 * flat, `12 in^2/min`; anything else as typed.
 */
const POWERED = String.raw`(?:\s*\^\s*(?:\{\s*\d\s*\}|\d))?`;
const STACKED_RATE = new RegExp(String.raw`^([\s\S]*[\d})]|[\s\S]*\\pi)\s*\\[tdc]?frac\s*\{\s*(${RATE_UNIT}${POWERED})\s*\}\s*\{\s*(${RATE_UNIT}${POWERED})\s*\}\s*$`);
const SWEPT_RATE = new RegExp(String.raw`^\s*((?:[\s\S]*=)?\s*)\\[tdc]?frac\s*\{((?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*?(?:[\d})]|\\pi))((?:\s|\\[,;:! ])*${RATE_UNIT}${POWERED})\s*\}\s*\{\s*(${RATE_UNIT}${POWERED})\s*\}\s*$`);
function flatRate(studentRaw) {
  const text = String(studentRaw ?? '');
  if (!/\\[tdc]?frac/.test(text)) return text;
  const stacked = STACKED_RATE.exec(text);
  if (stacked) return `${stacked[1]} ${stacked[2]}/${stacked[3]}`;
  const swept = SWEPT_RATE.exec(text);
  return swept ? `${swept[1]}${swept[2]} ${swept[3].trim()}/${swept[4]}` : text;
}

/**
 * A list of numbers typed inside one pair of parentheses or brackets,
 * `(2,2,1)` for the dimensions keyed `1,2,2`: { inner, count }, or null. Three
 * numbers or more in one pair can only be the list, and are graded as it;
 * two are also a point or an interval, which a pair of solutions is not, so
 * the right pair is `form` (Calculus Volume 3 §4.8, December 22, 2026). Every
 * key member is a constant, so a key of points, equations or expressions, a
 * vector, a point and an interval keep their readings. A member's own
 * parentheses, `\frac{3(2-\sqrt{2})}{2\pi}`, are arithmetic: they made the key
 * "not a list", and the right pair in parentheses `incorrect` (§5.6, exercise
 * 339, December 23, 2026). A pin that asks for a pair or a point takes one.
 */
const PAIR_PIN = /\bordered pair\b|\bas a (?:pair|point)\b|\bthe point\b/;
function asksForPair(question) {
  const text = String(question ?? '');
  const from = text.lastIndexOf('Enter');
  return from >= 0 && PAIR_PIN.test(text.slice(from)) && !/\bseparated by\b|\bnot\b/.test(text.slice(from));
}
function wrappedList(studentRaw, answerRaw) {
  if (studentRaw == null || answerRaw == null) return null;
  const members = splitTopLevelCommas(String(answerRaw));
  if (members.length < 2 || commasAreAllGrouping(answerRaw)) return null;
  const arithmetic = (member) => {
    const bare = member.replace(/\\(?:left|right)(?![a-zA-Z])/g, '').trim();
    return /\([^()]*,/.test(bare) || bare.split('(').length !== bare.split(')').length ? member : bare.replace(/[()]/g, ' ');
  };
  if (members.some((member) => !member || /[=<>()[\]a-df-zA-Z\\]/.test(arithmetic(member).replace(CONSTANT_COMMANDS, ' ')))) return null;
  const text = String(studentRaw).replace(/\\(?:left|right)(?![a-zA-Z])\s*/g, '').trim();
  const closing = { '(': ')', '[': ']' }[text[0]];
  if (!closing || text.at(-1) !== closing || groupEnd(text, 0, `${text[0]}${closing}`) !== text.length - 1) return null;
  const inner = text.slice(1, -1);
  return splitTopLevelCommas(inner).length > 1 ? { inner, count: members.length } : null;
}
export const WRAPPED_PAIR_FEEDBACK = 'Those are the right numbers — now enter them as a list, with a comma between them and no parentheses or brackets around them. A pair in parentheses names a point or an interval.';

/**
 * A pair or interval of bare numbers with unit marks on its coordinates —
 * `(22^\circ,68^\circ)` against `(22,68)`, the two angles of a system
 * (Elementary Algebra 5.2, September 27, 2026). True when the key's members
 * are all bare numbers, at least one typed member carries a unit, and the
 * response with the units cut away grades 'correct': the scalar 'unit' rule,
 * per coordinate. A wrong coordinate keeps the response 'incorrect'.
 */
function unitCoordinates(studentRaw, answerRaw, options) {
  const keyText = preprocess(answerRaw ?? '').replace(/\\left\s*|\\right\s*/g, '').trim();
  const keyMembers = delimitedMembers(keyText);
  if (!keyMembers || !keyMembers.every((member) => PLAIN_NUMBER_KEY.test(member))) return false;
  const text = String(studentRaw ?? '').replace(/\\left\s*|\\right\s*/g, '').trim();
  const members = delimitedMembers(text);
  if (!members || members.length !== keyMembers.length) return false;
  let stripped = false;
  const numbers = members.map((member) => {
    const tail = preprocess(member).match(UNIT_TAIL);
    if (!tail) return member;
    stripped = true;
    return tail[1];
  });
  return stripped && gradeResponse(`${text[0]}${numbers.join(',')}${text.at(-1)}`, answerRaw, options) === 'correct';
}

/**
 * The response with the degree marks it left off put back, or null — the
 * mirror of the `unit` rule above. `240` against `240^\circ` graded
 * `incorrect`, with or without `degrees` (Precalculus chapters 5–6 re-review,
 * October 4, 2026): the right degree count, told it was wrong, where
 * `-6^\circ` against the bare key `-6` already hears `unit`. The verdict is
 * `form`, not `unit` — "enter it without the unit" is the opposite of what
 * the learner must do, and the mark is what the `degrees` sentence names.
 *
 * A mark goes back only where the key writes one on a bare number and the
 * response writes a bare number in the same place: a scalar, a list member,
 * or a pair's coordinate (`(22,68)` against `(22^\circ,68^\circ)`, the polar
 * `(9.8489,203.96)` against `(9.8489,203.96^\circ)`). An unordered key
 * restores only when EVERY member is marked, since its places are not fixed.
 * The caller grades the restored response, so a wrong count (`250`), the
 * key's radian value (`4.18879` reads 4.18879°), and written arithmetic
 * (`200+40` is no bare number) stay `incorrect`.
 */
function degreeMarksRestored(studentRaw, answerRaw, mode) {
  const keyText = preprocess(answerRaw ?? '').replace(/\\left\s*|\\right\s*/g, '').trim();
  const text = String(studentRaw ?? '').replace(/\\left\s*|\\right\s*/g, '').trim();
  const keyTuple = delimitedMembers(keyText);
  const keyMembers = keyTuple ?? splitTopLevelCommas(keyText);
  const markedNumber = (member) => {
    const head = member.trim().match(DEGREE_MARK_AT_END);
    return head !== null && PLAIN_NUMBER_KEY.test(head[1].trim());
  };
  const marked = keyMembers.map(markedNumber);
  if (!marked.some(Boolean) || (mode === 'unordered' && !marked.every(Boolean))) return null;
  const members = keyTuple ? delimitedMembers(text) : keyMembers.length === 1 ? [text] : splitTopLevelCommas(text);
  if (!members || members.length !== keyMembers.length) return null;
  let restored = false;
  const rebuilt = members.map((member, index) => {
    // A one-letter label may stand in front (`A=27.7`, `\alpha=27.7`): the
    // value grader reads it as the label it is, so the mark goes after the
    // number all the same.
    const written = preprocess(member).trim();
    const label = written.match(LEADING_VARIABLE_LABEL);
    if (!marked[index] || !PLAIN_NUMBER_KEY.test((label ? written.slice(label[0].length) : written).trim())) return member;
    restored = true;
    return `${member.trim()}^\\circ`;
  });
  if (!restored) return null;
  return keyTuple ? `${text[0]}${rebuilt.join(',')}${text.at(-1)}` : rebuilt.join(',');
}

/** Does the response grade `correct` once its missing degree marks are back? */
function degreeMarksDropped(studentRaw, answerRaw, options) {
  const restored = degreeMarksRestored(studentRaw, answerRaw, options.mode);
  return restored !== null && gradeResponse(restored, answerRaw, options) === 'correct';
}

/**
 * Grade a response against the authored answer.
 *
 * Returns 'correct', 'incorrect', 'invalid', 'empty', 'form' (right value,
 * wrong shape), or 'unit' (right number, vector, or expression in letters
 * with a unit attached: expressionWithUnit).
 *
 * On an answer that is a single bare number, a leading `\$` is dropped
 * before grading: `\$237,186` is the number the question asks for, and the
 * page's own answerDisplay prints it that way. A trailing unit word is NOT
 * accepted — any rule loose enough to take "140 miles" takes "140 feet", and
 * MathLive delivers typed letters as variables — but when removing it leaves
 * the right number the learner hears 'unit' ("enter it without the unit")
 * instead of 'incorrect'. A wrong number with a unit is still 'incorrect'.
 * (Prealgebra re-review, September 26, 2026.) Percent is untouched: `62\%`
 * and `0.62` are different values, and the `percent` form owns that ask.
 * The same rules reach list members (plainNumberMembers), pair coordinates
 * (unitCoordinates), and inequality bounds (BOUND_CURRENCY); a pair key also
 * reads labelled coordinates, `x=6, y=1` (labelledCoordinates).
 */
/**
 * Square brackets a learner types as grouping — `[9+(-16)]+4`,
 * `9-2[3-8(-2)]`, `\left[…\right]` — read as parentheses. The engine reads
 * a bracket pair as a list, so the retyped expression graded 'incorrect' or
 * 'invalid' where its parenthesized twin graded 'form' (Elementary Algebra
 * 1.4, September 2026). Only a matched `[…]` with no top-level comma is
 * rewritten: an interval (`[2,5)`, `[-1,3]`) or a list keeps its brackets,
 * and so does a root index (`\sqrt[3]{x}`).
 */
export function bracketsAsParentheses(latex) {
  const text = String(latex ?? '');
  if (!text.includes('[')) return text;
  const chars = [...text];
  const stack = [];
  for (let i = 0; i < chars.length; i += 1) {
    const char = chars[i];
    if (char === '(' || char === '{' || char === '[') {
      const rootIndex = char === '[' && /\\sqrt\s*$/.test(text.slice(0, i));
      stack.push({ char, at: i, comma: false, rootIndex });
    } else if (char === ',' && stack.length) {
      stack[stack.length - 1].comma = true;
    } else if (char === ')' || char === '}' || char === ']') {
      const open = stack.pop();
      if (open && open.char === '[' && char === ']' && !open.comma && !open.rootIndex) {
        chars[open.at] = '(';
        chars[i] = ')';
      }
    }
  }
  return chars.join('');
}

// A percent key, `4.5\%`: the one place a bare `4.5` is the right number with
// the sign left off rather than a value a hundred times too large.
const PERCENT_KEY = /^(-?(?:\d+(?:\.\d*)?|\.\d+))\s*\\%$/;

/* ---------------------------------------------------------------------------
 * General solutions over every integer k
 *
 * A trigonometric equation's general solution is keyed `\frac{\pi}{3}+k\pi`,
 * k any integer — and the same set is written `\frac{\pi}{3}-k\pi` or, as the
 * source's own worked examples print it, `\frac{\pi}{3}\pm k\pi`. Both graded
 * `incorrect`: the engine compares the two as functions of k (Precalculus
 * chapters 7–8 re-review, October 5, 2026). When the key writes the letter k,
 * a response member's ± directly before its k term reads `+`, and a member
 * whose k coefficient is negative is graded with k read as −k. The form is
 * checked on the writing with the ± read as `+` and the sign of k as typed.
 * Only the coefficient's sign is free: `\frac{\pi}{3}+2k\pi` (half the set)
 * and another letter stay `incorrect`.
 * ------------------------------------------------------------------------ */
const INTEGER_PARAMETER = /(?<!\\[a-zA-Z]*)k(?![a-zA-Z])/;
const INTEGER_PARAMETER_ALL = new RegExp(INTEGER_PARAMETER.source, 'g');

/** The member with a ± before a term holding k read as `+`. */
function integerFamilyPlusMinus(member) {
  return member.replace(new RegExp(PLUS_MINUS.source, 'g'), (mark, at) => {
    const term = splitTopLevelTerms(member.slice(at + mark.length))[0] ?? '';
    return INTEGER_PARAMETER.test(term) ? '+' : mark;
  });
}

/** Is the member affine in k (past a one-letter label) with a negative coefficient? */
function negativeIntegerCoefficient(member) {
  try {
    const text = preprocess(member);
    const label = text.match(LEADING_VARIABLE_LABEL);
    const expr = parseLatex(label ? text.slice(label[0].length) : text);
    if (!expr.isValid || expr.unknowns.join() !== 'k') return false;
    const at = (k) => expr.subs({ k }).N();
    const step = ce.box(['Subtract', at(1), at(0)]).N();
    const twice = ce.box(['Subtract', at(2), at(0)]).N();
    if (step.isNumberLiteral !== true || twice.isNumberLiteral !== true
      || Math.abs(step.im ?? 0) > 1e-12 || Math.abs(twice.re - 2 * step.re) > 1e-9 * Math.max(1, Math.abs(twice.re))) return false;
    return step.re < 0;
  } catch {
    return false;
  }
}

// The key is a general solution only when it writes k beside an angle — π or
// a degree mark — and no summation index: `-k\ln(4)` and `\sum_{k=1}^{5}`
// are not families, and `3-k` against `k+3` stays `incorrect`.
function integerFamilyKey(answerRaw) {
  const key = preprocess(answerRaw ?? '');
  return INTEGER_PARAMETER.test(key) && !/\\sum(?![a-zA-Z])/.test(key)
    && (/\\pi(?![a-zA-Z])/.test(key) || DEGREE_MARK_ANYWHERE.test(key));
}

function integerFamilyVerdict(studentRaw, answerRaw, options) {
  if (!integerFamilyKey(answerRaw) || !INTEGER_PARAMETER.test(String(studentRaw ?? ''))) return null;
  const members = splitTopLevelCommas(String(studentRaw ?? ''));
  const written = members.map(integerFamilyPlusMinus);
  const reflected = written.map((member) => (negativeIntegerCoefficient(member)
    ? member.replace(INTEGER_PARAMETER_ALL, '(-k)') : member));
  if (reflected.every((member, i) => member === members[i])) return null;
  const verdict = checkAnswer(reflected.join(','), answerRaw, { ...options, form: undefined });
  if (verdict !== 'correct') return verdict;
  const formHolds = written.length === 1
    ? checkFormAsGraded(written[0], options.form, answerRaw)
    : written.every((member) => checkFormAsGraded(member, options.form));
  return formHolds ? 'correct' : 'form';
}

/* ---------------------------------------------------------------------------
 * Measured quantities: `sig-figs:<n>` with `last-digit:<k>`
 *
 * A science book keys a computed quantity with the digits its data support —
 * "0.674 M", "4.585 × 10²² atoms" — and both ordinary readings of such a key
 * are wrong. Compared at 1e-9, the learner whose molar mass came from another
 * periodic table and ended one digit off (0.675) is marked wrong for correct
 * chemistry; compared with any tolerance wide enough to take that, the
 * unrounded calculator readout (0.67442) is marked right, and the book spends
 * a section of chapter 1 teaching that it is not the answer.
 *
 * `sig-figs:<n>` declares the key a measured quantity written to n
 * significant figures, and from there the comparison is made at the key's own
 * precision (significant-figures.mjs): the response rounded to n figures must
 * sit within k units of the key's nth digit, k being the `last-digit:<k>`
 * beside it. k = 0 is a rounding drill or arithmetic on printed numbers,
 * whose last digit is determined; k = 1 is a result computed from measured
 * data, molar masses, or constants, whose last digit is the uncertain one. A
 * right value shown to more or fewer figures is `form` with a sentence naming
 * the count; an unfinished calculation of the right value is `form` too.
 *
 * The response is read as a numeral, never as algebra: a plain decimal,
 * `a\times10^{n}`, or a calculator's `4.585e22`, behind an optional label
 * (`M=0.674`, `K_c=0.50`) or `\approx`. Whatever follows a right numeral is a
 * unit — one letter included (`0.674M`, `0.24g`), which on any other key is a
 * variable — and reports `unit`, the question having named it. The remaining
 * tokens of the form (`scientific-notation`, `decimal`, `percent`) are then
 * required of the numeral as written.
 *
 * A key has ONE value: what the book's own data give by the book's method
 * (docs/subjects/chemistry.md, "Numeric keys"). Two earlier designs gave it
 * more and are retired. A relative band in percent, `tolerance:<p>%`, was a
 * chapter's judgment, not the item's, and on the one item it took in chapter
 * 4 it let a molar mass rounded to three figures through (retired November
 * 12, 2026). A second value per item, `worked:<value>`, graded the source's
 * key and the table's as one answer and showed the learner both, which read
 * as the book disagreeing with itself (retired November 13, 2026, when the
 * book's periodic table became the data the keys are worked from). Neither
 * is a token now: each is refused as an unknown form.
 *
 * Only a single-numeral key is read this way; a list, a tuple, or an
 * expression key returns null and is graded as before (the content lint
 * refuses `sig-figs` on one).
 * ------------------------------------------------------------------------ */
function measuredSpec(spec) {
  const { tokens, valid } = parseAnswerForm(spec);
  if (!valid) return null;
  const figures = tokens.find((token) => SIG_FIGS_TOKEN.test(token));
  const places = tokens.find((token) => DECIMAL_PLACES_TOKEN.test(token));
  // Both declared is the lint's to refuse; the grader reads the figures.
  if (!figures && !places) return null;
  const lastDigit = tokens.find((token) => LAST_DIGIT_TOKEN.test(token));
  return {
    ...(figures ? { figures: Number(figures.match(SIG_FIGS_TOKEN)[1]) } : { places: Number(places.match(DECIMAL_PLACES_TOKEN)[1]) }),
    lastDigit: lastDigit ? Number(lastDigit.match(LAST_DIGIT_TOKEN)[1]) : 0,
    ...(figures && tokens.includes(DRAWN_TOKEN) ? { drawn: true } : {}),
    rest: tokens.filter((token) => !isMeasuredToken(token)).join(' '),
  };
}

// What may follow a measured numeral and still be its unit: letters (one is
// enough here), `\text{…}` and its kin, the Greek and degree marks units are
// written with, a solidus, a `\cdot` between unit factors, parentheses, and a
// unit's own small exponent (`m/s^2`, `mol^{-1}`). The wrapper may nest once:
// MathLive knows `kg` as a unit and writes it `\operatorname{\mathrm{kg}}`,
// which the first browser run of a measured-quantity page graded 'incorrect'
// for the right number (Chemistry 2e 1.6, the pilot).
// The same run showed three more spellings the field hands over: `min` typed
// as a unit arrives as the operator `\min`, `torr` as `t\lor r` (MathLive
// reads the "or"), and the book's own abbreviation for inches ends in a
// period, `in.`.
const MEASURED_UNIT_PIECE = String.raw`\s|[A-Za-zµμΩÅ°]|\\(?:text|textrm|mathrm|operatorname)\s*\{(?:[^{}]|\{[^{}]*\})*\}|\\(?:mu|Omega|degree|AA|circ|cdot|min|lor)(?![a-zA-Z])|\.|\/|\(|\)|\^\s*(?:\{\s*-?\d\s*\}|-?\d)|\^\s*\{?\s*\\circ\s*\}?`;
// A logarithm's name typed before its value, `pH=4.74`, `pK_a=4.74` (a
// learner writes it as the book's answers print it): a label, as `M=` is.
const LOGARITHM_LABEL = /^\s*(?:\\(?:mathrm|text)\s*\{\s*)?p(?:OH|H|K(?:_\{?[ab]\}?|[ab])?)\s*\}?\s*=(?![=<>])\s*/;
const MEASURED_UNIT_TAIL = new RegExp(`^(?:${MEASURED_UNIT_PIECE})+$`);
const MEASURED_UNIT_INK = /[A-Za-zµμΩÅ°]/;
const PERCENT_SIGN_ONLY = /^\\?%$/;
// The unit vector of a line after the number that multiplies it, as the book
// writes "−16 m û": `-16\hat{u}`, `-16\hat{\mathbf{u}}`, `-16\text{m}\hat{u}`,
// `(-16\text{m})\hat{u}`. It is read as the bare `u` always was, a label the
// question named (Physics 1's pilot, December 23, 2026: the hat form was
// `incorrect` and `-16u` `unit`). Not i, j or k: those are a vector's
// components, typed where one number is asked.
const LETTER_DRESS = String.raw`\\(?:mathbf|boldsymbol|bm|mathrm)`;
const DRESSED_LETTER = new RegExp(String.raw`${LETTER_DRESS}\s*(?:\{\s*([a-z])\s*\}|\s([a-z])(?![a-zA-Z]))`, 'g');
const LINE_UNIT_VECTOR = new RegExp(String.raw`\s*(?:${LETTER_DRESS}\s*\{\s*)?\\(?:wide)?hat\s*(?:\{\s*[a-hl-z]\s*\}|\s*[a-hl-z])(?:\s*\})?\s*$`);
function lineUnitVectorRead(text) {
  const hatted = text.replace(/\u00FB|u\u0302/g, '\\hat{u}').replace(DRESSED_LETTER, (match, braced, bare) => ` ${braced ?? bare}`);
  const tail = LINE_UNIT_VECTOR.exec(hatted);
  if (!tail) return text;
  const before = hatted.slice(0, tail.index).replace(/\\(?:left|right)(?![a-zA-Z])/g, '').trim();
  return `${/^\([^()]*\)$/.test(before) ? before.slice(1, -1).trim() : before} u`;
}

/**
 * A measured-quantity response as written: `{ numeral, percent, unit }` for
 * a numeral with nothing, a percent sign, or a unit after it; `{ value }`
 * (an exact-decimal numeral of what it evaluates to) for any other writing
 * the engine can evaluate to one real number; `{ verdict }` when it cannot.
 * `alongLine: false` leaves a line's unit vector (`lineUnitVectorRead`) as typed.
 */
function readMeasuredWriting(raw, { alongLine = true } = {}) {
  const unlabelled = String(raw ?? '')
    .replace(APPROX_PREFIX, (match, label) => (label ? `${label}=` : ''))
    .replace(CURRENCY_PREFIX, '$1');
  let text = bareLatex(unlabelled).replace(LEADING_VARIABLE_LABEL, '').replace(LOGARITHM_LABEL, '').trim();
  if (alongLine) text = lineUnitVectorRead(text);
  // A compound unit typed with a solidus: MathLive turns `/` into a fraction
  // over everything before it, so `0.674 mol/L` arrives as
  // `\\frac{0.674mol}{L}` and `-802 kJ/mol` as `-\\frac{802kJ}{mol}`. A
  // fraction whose denominator is unit ink alone, over a numerator that
  // opens with a numeral, is that numeral with its unit — read back as typed.
  const unitFraction = text.match(/^([+-]?)\s*\\[tdc]?frac\s*(?=\{)/);
  if (unitFraction) {
    const top = readBalancedGroup(text, unitFraction[0].length);
    const bottom = top && text[top[1]] === '{' ? readBalancedGroup(text, top[1]) : null;
    if (bottom && MEASURED_UNIT_TAIL.test(bottom[0]) && MEASURED_UNIT_INK.test(bottom[0]) && readNumeral(top[0]) !== null) {
      text = `${unitFraction[1]}${top[0]}/${bottom[0]}${text.slice(bottom[1])}`;
    }
  }
  const numeral = readNumeral(text);
  if (numeral !== null) {
    const rest = numeral.rest.trim();
    if (rest === '') return { numeral, percent: false, unit: false };
    if (PERCENT_SIGN_ONLY.test(rest)) return { numeral, percent: true, unit: false };
    if (MEASURED_UNIT_TAIL.test(rest) && MEASURED_UNIT_INK.test(rest)) return { numeral, percent: false, unit: true };
  }
  let expr;
  try {
    expr = parseLatex(text);
  } catch {
    return { verdict: 'invalid' };
  }
  if (!expr.isValid) return { verdict: 'invalid' };
  if (expr.unknowns.length !== 0) return { verdict: 'incorrect' };
  const evaluated = unchoppedValue(expr);
  if (!Number.isFinite(evaluated?.re) || Math.abs(evaluated.im ?? 0) !== 0) return { verdict: 'incorrect' };
  const value = numeralFromNumber(evaluated.re);
  return value === null ? { verdict: 'incorrect' } : { value };
}

/**
 * `9.6x10^4` typed for 9.6 × 10⁴: the letter x is the times sign a plain
 * keyboard has, and the first thing a learner types. Under
 * `scientific-notation`, against a key that is one number in scientific
 * notation (so no variable is in play), an x between a numeral and a power of
 * ten is rewritten as `\times`; null when that is not the case in hand. A
 * measured quantity (`sig-figs:<n>`) reads the same x in readNumeral.
 * November 14, 2026: every such response was a bare 'incorrect'.
 */
const LETTER_TIMES = /(\d|\.)\s*[xX]\s*(?=10\s*\^)/;
const SCIENTIFIC_KEY = /^[+-]?\s*(?:\d+\.?\d*|\.\d+)\s*(?:\\times|\\cdot)\s*10\s*\^\s*(?:\{\s*[+-]?\d+\s*\}|\d)$/;
function letterTimes(studentRaw, answerRaw, form) {
  const response = String(studentRaw ?? '');
  if (!LETTER_TIMES.test(response)) return null;
  if (!parseAnswerForm(form).tokens.includes('scientific-notation')) return null;
  if (!SCIENTIFIC_KEY.test(bareLatex(answerRaw ?? '').trim())) return null;
  return response.replace(LETTER_TIMES, '$1\\times');
}

/** An evaluated value written out to at least `places` decimal places (its zeros padded). */
function placesReadout(value, places) {
  if (value.exponent <= -places) return value;
  return { ...value, mantissa: value.mantissa * 10n ** BigInt(value.exponent + places), exponent: -places };
}

/**
 * A `whole-number` key that is one numeral, answered with one numeral
 * (Chemistry 17.4, December 3, 2026; Derek's recommendation 4):
 *
 * - against a key of ZERO, a zero written with decimals (`0.000`, `-0.00`)
 *   is the same exact zero — the page prints "0.000 V" and keys 0 V, and a
 *   zero has no tenths a count could be refusing. 'correct'. A nonzero key
 *   keeps the count's refusal of a decimal point (`2.0` against 2 is 'form').
 * - the right number with a unit typed after it (`0 V`, `6 V`, `0 kJ/mol`)
 *   is read by readMeasuredWriting, the measured-quantity reader, and told
 *   'unit' as a measured quantity is; a nonzero key written as a decimal
 *   with its unit is 'form', a wrong number with its unit 'incorrect'.
 *
 * Null for anything else (a list, an expression, `whole-number charge`), so
 * the ordinary grading applies.
 */
const ZERO_WITH_DECIMALS = /^[+\-−–]?(?:0+\.0*|\.0+)$/;
const WHOLE_NUMERAL_WRITTEN = /^[+\-−–]?\d+$/;
function wholeNumeralVerdict(studentRaw, answerRaw, options = {}) {
  const { tokens } = parseAnswerForm(options.form);
  if (!tokens.includes('whole-number') || tokens.includes('charge')) return null;
  if (options.unordered === true || options.mode === 'unordered') return null;
  const key = readNumeral(bareLatex(answerRaw ?? ''));
  if (key === null || key.rest.trim() !== '' || key.scientific || !WHOLE_NUMERAL_WRITTEN.test(key.written.trim())) return null;
  const typed = bareLatex(String(studentRaw ?? '')).replace(/\s+/g, '');
  if (key.mantissa === 0n && ZERO_WITH_DECIMALS.test(typed)) return 'correct';
  if (!/[A-Za-zµμΩÅ°]/.test(typed)) return null;
  const writing = readMeasuredWriting(studentRaw);
  if (!writing.numeral || !writing.unit || writing.numeral.scientific) return null;
  const numeral = writing.numeral;
  const zero = numeral.mantissa === 0n && key.mantissa === 0n;
  if (!zero && !sameNumber(numeral, key)) return 'incorrect';
  if (zero || WHOLE_NUMERAL_WRITTEN.test(numeral.written.trim())) return 'unit';
  return 'form';
}

/**
 * A question that asks for a fraction as a decimal ("Enter the fraction as a
 * decimal."): there `40%` is 0.40 written the other way, and is asked for the
 * decimal, as `decimal` asks a key that counts no figures; and `0.40%` is
 * another number, not 0.40 with a label (Physics 1's Chapter 5 Review, 89,
 * whose source prints "0.40 or 40%", December 27, 2026; Chemistry 21.3's
 * half-life fraction is the other item). So it is where the closing asks
 * "Enter the ratio … as a single number.": `40\%` was a bare "Not quite"
 * against 0.40, where `2:5` was `form` (Physics 1 Section 9.3, Problem 39,
 * December 28, 2026). Everywhere else a percent sign on the key's own number
 * is the label the question names.
 */
const FRACTION_AS_DECIMAL_ASK = /\b(?:fraction\b[^.?!]*\bas a decimal|ratio\b[^.?!]*\bas a single number)\b[^.?!]*[.?!]?\s*$/i;

const ORDER_OF_MAGNITUDE_ASK = /\borders? of magnitude\b/i;
export const ORDER_OF_MAGNITUDE_FEEDBACK = 'Now round that number to its order of magnitude, and enter just the power of ten.';

/**
 * The verdict for a response to a measured-quantity key, as
 * `{ verdict, reason? }`, or null when the form declares no `sig-figs`, or
 * the key is not one nonzero numeral (then the ordinary grading applies).
 */
function measuredVerdict(studentRaw, answerRaw, options = {}) {
  const spec = measuredSpec(options.form);
  if (spec === null || options.unordered === true || options.mode === 'unordered') return null;
  const key = readNumeral(bareLatex(answerRaw ?? ''));
  // A logarithm may be zero (pH 0.00); a count of figures needs a nonzero key.
  if (key === null || (key.mantissa === 0n && spec.places === undefined)) return null;
  const keyRest = key.rest.trim();
  const keyPercent = PERCENT_SIGN_ONLY.test(keyRest);
  if (keyRest !== '' && !keyPercent) return null;

  if (!preprocess(studentRaw ?? '')) return { verdict: 'empty' };
  if (String(studentRaw).includes('\\placeholder')) return { verdict: 'invalid' };
  const writing = readMeasuredWriting(studentRaw);
  if (writing.verdict) return writing;
  if (writing.value) {
    // A calculation left unfinished: right when its value, rounded to the
    // key's figures, sits within the allowance. The evaluation shows however
    // many digits it happens to (`\frac{1}{2}` shows one), so it is read as
    // a readout to be rounded, never as a count of figures.
    // Under `decimal-places` the readout is held to one place more than asked.
    const shown = spec.figures + 1;
    const readout = spec.places === undefined ? { ...writing.value, sigMin: shown, sigMax: shown } : placesReadout(writing.value, spec.places + 1);
    return compareMeasured(readout, key, spec).verdict === 'incorrect'
      ? { verdict: 'incorrect' }
      : { verdict: 'form', reason: 'unworked' };
  }
  if (writing.percent && !keyPercent && FRACTION_AS_DECIMAL_ASK.test(String(options.question ?? ''))) {
    const read = compareMeasured({ ...writing.numeral, exponent: writing.numeral.exponent - 2 }, key, spec);
    return read.verdict === 'correct' || read.reason === 'too-many' ? { verdict: 'form', reason: 'percent-typed' } : read;
  }
  let compared = compareMeasured(writing.numeral, key, spec);
  // A key written as a bare power of ten (`10^{-2}`) is an EXACT factor — an
  // SI prefix, a conversion defined by a power of ten — not a measurement
  // that happens to show one figure. `0.010` and `1.0\times10^{-2}` are that
  // factor, and "round to 1 significant figure" would be a false correction
  // (Chemistry 2e 1.4, the pilot's checker). A measured one-figure result is
  // keyed with its coefficient, `1\times10^{3}`, and keeps the count.
  // By the same reading `0.0104` is not the factor "unrounded": it is another number.
  if (key.bare && spec.places === undefined && compared.verdict === 'form' && compared.reason === 'too-many') {
    compared = { verdict: sameNumber(writing.numeral, key) ? 'correct' : 'incorrect' };
  }
  // …and where the question speaks of orders of magnitude, the bare power is an
  // estimate's order of magnitude (Physics 1's `order-of-magnitude` row): a
  // number whose own order it is — 5.6 × 10²⁷ for 10²⁸, by the rule of Section
  // 1.1 — is the right estimate left unrounded, and is asked for the rounding
  // (December 24, 2026; it was a bare "Not quite"). 10²⁷ and 2 × 10²⁷ are other
  // orders of magnitude, and stay `incorrect`. An SI prefix's factor
  // (Chemistry 2e 1.4) is asked by no such question.
  if (key.bare && !key.negative && spec.figures === 1 && compared.verdict === 'incorrect' && !writing.percent
    && ORDER_OF_MAGNITUDE_ASK.test(String(options.question ?? '')) && orderOfMagnitude(writing.numeral) === key.exponent) {
    return { verdict: 'form', reason: 'order-of-magnitude' };
  }
  if (compared.verdict !== 'correct') return compared;
  // A right number with its unit (or a percent sign the key does not carry)
  // is the right number labelled: the question names the unit.
  if (writing.unit || (writing.percent && !keyPercent)) return { verdict: 'unit' };
  if (keyPercent && !writing.percent) return { verdict: 'form', reason: 'percent' };
  const written = `${writing.numeral.written}${writing.percent ? '\\%' : ''}`;
  if (spec.rest && !checkForm(written, spec.rest, answerRaw)) return { verdict: 'form', reason: 'shape' };
  return { verdict: 'correct' };
}

/**
 * A question with the numbers that belong to a name taken out of its prose:
 * one joined to a word by a hyphen (`DC-3`, `carbon-14`), and a whole number
 * after a capitalized word inside a sentence (`a Boeing 747 climbing`,
 * `Freon 12,`), unless a unit follows it (`from Detroit 1 hour`). A learner
 * who typed `3` for the key 3.000 was refused for the 3 of the plane's name
 * (Physics 1 §2.3, December 24, 2026). An en dash is a range (`5 K–10 K`)
 * and a number in math is a number, so both are left.
 */
const HYPHENED_NAME = /(?<!\d\s)(?<![\w°µμΩ$-])([A-Za-z]+)-\d+[A-Za-z]?(?![\w.]*\d)/g;
const UNIT_WORD = String.raw`(?:(?:kilo|centi|milli|micro|nano|mega)?(?:met(?:er|re)|gram|lit(?:er|re)|second|joule|watt|newton|pascal|volt|ampere|ohm|mole|calorie)s?|hertz|hours?|minutes?|days?|weeks?|months?|years?|miles?|feet|foot|inch(?:es)?|yards?|pounds?|ounces?|gallons?|acres?|degrees?|percent|people|times|knots|atmospheres?)`;
const CAPITALIZED_NAME = new RegExp(String.raw`(?<=[a-z,;)]\s)([A-Z][a-z]{2,})\s\d+(?=[,;:?!)]|\.(?!\d)|$|\s(?!${UNIT_WORD}\b)[a-z]{3,})`, 'g');
const withoutNameNumbers = (question) => question.split(/((?<!\\)\$(?:[^$\\]|\\[^])*\$)/)
  .map((piece, i) => (i % 2 ? piece : piece.replace(HYPHENED_NAME, '$1').replace(CAPITALIZED_NAME, '$1'))).join('');

/**
 * The numbers a question prints, as numerals (readNumeral): each plain
 * decimal and each `a\times10^{n}`, in prose or in math, a thousands comma
 * read through. Not a digit that is part of a word, a formula, or a
 * subscript (`H2O`, `\ce{C4H8}`, `x_2`, `1s`), and not one inside a name
 * (`DC-3`, `Boeing 747`: withoutNameNumbers).
 */
export function stemNumerals(question) {
  const text = withoutNameNumbers(String(question ?? ''))
    .replace(/\\ce\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}/g, ' ')
    .replace(/[−–]/g, '-')
    .replace(/\{,\}/g, '')
    .replace(/(\d),(?=\d{3}(?!\d))/g, '$1')
    .replace(/×/g, '\\times ')
    .replace(/(10)([⁺⁻]?[⁰¹²³⁴-⁹]+)/g, (match, ten, power) => `${ten}^{${[...power].map((c) => (c === '⁻' ? '-' : c === '⁺' ? '+' : '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c))).join('')}}`);
  const out = [];
  for (let i = 0; i < text.length; i += 1) {
    if (!/\d/.test(text[i]) && !(text[i] === '.' && /\d/.test(text[i + 1] ?? ''))) continue;
    if (i > 0 && /[\w.^]/.test(text[i - 1])) { while (i < text.length && /[\d.]/.test(text[i])) i += 1; continue; }
    const numeral = readNumeral(text.slice(i));
    if (numeral === null) continue;
    const length = text.length - i - numeral.rest.length;
    // A minus sign, not the hyphen of a range or a compound word.
    const negative = text[i - 1] === '-' && !/[\w)\]}]/.test(text[i - 2] ?? ' ');
    if (!/^[A-Za-z]/.test(numeral.rest)) out.push({ ...numeral, negative });
    i += Math.max(length, 1) - 1;
  }
  return out;
}

/**
 * A measured-quantity response that IS a number the question prints, and
 * that earned `form`: `incorrect` instead. The form sentences say "that
 * value is right", and of a stem's own datum that is a tell — on a one-figure
 * key of 40 the stem's 37 °C was answered "now round it to 1 significant
 * figure" (Chemistry 2e 12.5, November 2026). The grader cannot tell a datum
 * that happens to round to the key from a value the learner worked out, so
 * no number of the stem earns the sentence — unless the form declares
 * `stem-value`: the stem prints the value itself, to be rounded or
 * rewritten (1.5's "Round 0.424 to two significant figures"). An unfinished
 * calculation is not a number of the stem and keeps its sentence.
 * `verify:replay` holds every sig-figs item to this from outside.
 *
 * Nor is the KEY's own number a tell, however many figures it is typed to:
 * `4` for the key `4.00` is the answer written short, and it was a bare "Not
 * quite" because the stem prints a 4.00 among its components, while the
 * sibling keys −11.00 and 15.00 were told to give more figures (Physics 1
 * §2.3, December 24, 2026). A stem number that only ROUNDS to the key (37 for
 * 40, 20 for 18) is still refused. The key's number written as a percent is
 * the key's own too: `40\%` for 0.40, where the stem prints 40% (Section 9.3).
 */
function stemEcho(measured, studentRaw, answerRaw, options) {
  if (measured.verdict !== 'form' || measured.reason === 'unworked' || !options.question) return false;
  if (parseAnswerForm(options.form).tokens.includes(STEM_VALUE_TOKEN)) return false;
  const { numeral } = readMeasuredWriting(studentRaw);
  const key = readNumeral(bareLatex(answerRaw ?? ''));
  const asKeyed = numeral && measured.reason === 'percent-typed' ? { ...numeral, exponent: numeral.exponent - 2 } : numeral;
  if (numeral && key !== null && sameNumber(asKeyed, key)) return false;
  return Boolean(numeral) && stemNumerals(options.question).some((printed) => sameNumber(printed, numeral));
}

/**
 * What is wrong with declaring `stem-value` on this item, for the content
 * lint, or null: the token is for a stem that prints the value to be rounded
 * or rewritten, so some number of the stem must earn `form` without it.
 */
export function stemValueProblem(question, answerRaw, spec, { mode } = {}) {
  const { tokens } = parseAnswerForm(spec);
  if (!tokens.includes(STEM_VALUE_TOKEN) || measuredSpec(spec) === null) return null;
  const form = tokens.filter((token) => token !== STEM_VALUE_TOKEN).join(' ');
  const earns = stemNumerals(question).some((printed) => checkAnswer(`${printed.negative ? '-' : ''}${printed.written.replace(/^[+-]/, '')}`, answerRaw, { mode, form }) === 'form');
  return earns ? null : '`stem-value` says the stem prints the value this item rounds or rewrites, and no number of the stem is the key\'s value in another writing — drop the token';
}

/**
 * What is wrong with declaring `spec` on the key `answerRaw` as a measured
 * quantity, as a sentence for the content lint — or null when nothing is, or
 * when the form names neither token. The pairing rules live here, beside the
 * grading they protect, so the lint cannot drift from what checkAnswer reads:
 *
 *   - `sig-figs:<n>` and `last-digit:<k>` are declared together. The
 *     allowance is the one judgment the tokens ask of an author (is the last
 *     digit determined, or uncertain?), so neither value is a default.
 *   - One significant figure has no last digit to spare: `sig-figs:1` takes
 *     `last-digit:0`.
 *   - The key is ONE nonzero numeral — a plain decimal or `a\times10^{n}`,
 *     with a `\%` only under `percent` — graded in order. A list, a tuple,
 *     or an expression falls back to the ordinary 1e-9 comparison, where the
 *     tokens would look declared and grade nothing.
 */
const PAIR_PROBLEM = 'a measured quantity declares exactly one `sig-figs:<n>` and one `last-digit:<k>` together — `last-digit:0` when the last digit is determined (a rounding drill, arithmetic on printed numbers), `last-digit:1` when it is the uncertain digit of a result computed from measured data';

const PLACES_PAIR_PROBLEM = 'a logarithm\'s answer declares exactly one `decimal-places:<n>` and one `last-digit:<k>` together — `last-digit:0` when the last place is determined (a logarithm of a printed number), `last-digit:1` when it is the uncertain place of a result computed from measured data';

export function measuredKeyProblem(answerRaw, spec, { mode } = {}) {
  const { tokens } = parseAnswerForm(spec);
  const figures = tokens.filter((token) => SIG_FIGS_TOKEN.test(token));
  const places = tokens.filter((token) => DECIMAL_PLACES_TOKEN.test(token));
  const allowance = tokens.filter((token) => LAST_DIGIT_TOKEN.test(token));
  const drawn = tokens.includes(DRAWN_TOKEN);
  if (drawn && (figures.length !== 1 || places.length !== 0 || allowance.length !== 1 || tokens.length !== 3)) {
    return '`drawn` is declared beside `sig-figs:<n> last-digit:<k>` and nothing else: it says the learner measures the value on a drawing of their own, one number to the place the question names';
  }
  if (drawn && allowance[0] === 'last-digit:0') {
    return '`drawn` says the value is measured on the learner\'s own drawing, and two careful drawings differ: declare `last-digit:1` or `last-digit:2` with it';
  }
  if (figures.length === 0 && places.length === 0 && allowance.length === 0) {
    return tokens.includes(STEM_VALUE_TOKEN) ? '`stem-value` is declared beside `sig-figs:<n> last-digit:<k>`: it says the stem prints the value that item rounds or rewrites' : null;
  }
  if (places.length !== 0) {
    if (figures.length !== 0) return '`decimal-places:<n>` and `sig-figs:<n>` are two counts of one answer\'s figures: a logarithm (a pH, a pOH, a pK) declares `decimal-places`, every other measured quantity `sig-figs` — never both';
    if (places.length !== 1 || allowance.length !== 1) return PLACES_PAIR_PROBLEM;
    if (places[0] === 'decimal-places:1' && allowance[0] !== 'last-digit:0') {
      return '`decimal-places:1` has no last place to spare — the one place is the logarithm\'s only figure, and one unit of it is a different answer; declare `last-digit:0`';
    }
    if (mode === 'unordered') return '`decimal-places` grades one number; it cannot be declared with answerMode="unordered"';
    if (tokens.some((token) => token === 'percent' || token === 'scientific-notation')) {
      return '`decimal-places` grades a logarithm, a plain decimal: it is declared without `percent` and `scientific-notation`';
    }
    const n = Number(places[0].match(DECIMAL_PLACES_TOKEN)[1]);
    const written = bareLatex(answerRaw ?? '').trim().match(/^-?\d+\.(\d+)$/);
    if (!written || written[1].length !== n) {
      return `a \`decimal-places:${n}\` key is ONE plain decimal written with exactly ${n} digit${n === 1 ? '' : 's'} after the point (\`4.74\`, \`-0.40\`), never in scientific notation; an answer of two quantities is two fill-ins`;
    }
    return null;
  }
  if (figures.length !== 1 || allowance.length !== 1) return PAIR_PROBLEM;
  if (figures[0] === 'sig-figs:1' && allowance[0] !== 'last-digit:0') {
    return '`sig-figs:1` has no last digit to spare — one unit of the only figure is a different answer; declare `last-digit:0`';
  }
  if (mode === 'unordered') return '`sig-figs` grades one number; it cannot be declared with answerMode="unordered"';
  // A vector in angle brackets is measured component by component
  // (unitlessVectorVerdict holds each member to the item's form), so the
  // pair stands on it: every component one numeral, a zero component the
  // exact `0` it is (componentSpec), and at least one that is not zero
  // (Physics 1's pilot shapes, December 23, 2026: "(−5.0 î − 3.0 ĵ) cm").
  const vector = vectorWriting(answerRaw ?? '');
  if (drawn && vector.kind === 'bracket') return '`drawn` grades one measured length or angle: give each its own fill-in, not a vector key';
  if (vector.kind === 'bracket') {
    const components = vector.members.map((member) => (ZERO_COMPONENT.test(member) ? 'zero' : readNumeral(bareLatex(member))));
    if (tokens.includes('percent') || components.some((component) => component === null || (component !== 'zero' && (component.mantissa === 0n || component.rest.trim() !== '')))) {
      return 'a `sig-figs` vector key is ONE list in angle brackets whose every component is one number — a decimal or `a\\times10^{n}`, or a bare `0` for a component that is exactly zero — with no `\\%`; a component in a letter or an expression cannot declare it';
    }
    if (components.every((component) => component === 'zero')) {
      return '`sig-figs` grades a nonzero number: the zero vector shows no significant figures, so its key declares `whole-number` instead';
    }
    if (components.some((component, i) => component === 'zero' && !/^\s*0\s*$/.test(vector.members[i]))) {
      return 'a zero component of a `sig-figs` vector key is written as a bare `0`: it is exact, and `0.0` would claim figures a zero does not show';
    }
    return null;
  }
  const key = readNumeral(bareLatex(answerRaw ?? ''));
  const rest = key === null ? null : key.rest.trim();
  if (key === null || key.mantissa === 0n || (rest !== '' && !PERCENT_SIGN_ONLY.test(rest))) {
    return '`sig-figs` grades ONE nonzero number — a decimal or `a\\times10^{n}` — so a list, a pair, a labelled or an expression key cannot declare it; give each quantity its own fill-in';
  }
  if (rest !== '' && !tokens.includes('percent')) {
    return 'a `sig-figs` key that ends in `\\%` declares `percent` too, or drops the sign and names the percent in the question';
  }
  return null;
}

/* ---------------------------------------------------------------------------
 * Graph readings: `reading:<division>`
 *
 * A question that asks for a value read off a graph ("Determine the volume
 * at 11.0 psi, using the P-V graph") has a range for its answer: two careful
 * learners read 17 and 18 from one curve, and the source prints "about 17–18
 * mL". A measured fill-in grades one number, so until November 17, 2026 such
 * a part was a self-check.
 *
 * The token declares a FACT about the figure — the smallest marked division
 * of the axis the value is read from, in the units of the answer (`reading:5`
 * for an axis with a line every 5 mL) — and the key is the value the
 * figure's own plotted data give at the point asked for. A response is right
 * within two tenths of that division either side of the key. The fraction is
 * fixed here, for every item: a scale is read to a tenth of its smallest
 * division (Chemistry 2e, Section 1.5), and a reading off a curve uses two
 * scales, the one the given value is found on and the one the answer is read
 * from. So no width is chosen by an author, which is what retired the
 * relative band `tolerance:<p>%` ("Measured quantities" above).
 *
 * No count of significant figures is asked: `17`, `17.5`, and `18` are all
 * readings. A unit after a right number reports `unit`, as for a measured
 * quantity, and an expression left unworked (`\frac{195}{11}`) reports `form`. A response outside the interval is `incorrect`, with `near` for
 * its reason when it is within one whole division of the key.
 *
 * The token is declared alone, on a key that is one numeral.
 * ------------------------------------------------------------------------ */
function readingSpec(spec) {
  const { tokens, valid } = parseAnswerForm(spec);
  if (!valid) return null;
  const token = tokens.find((candidate) => READING_TOKEN.test(candidate));
  if (!token || tokens.length !== 1) return null;
  const division = readNumeral(token.match(READING_TOKEN)[1]);
  return division === null || division.mantissa === 0n ? null : { division };
}

function readingVerdict(studentRaw, answerRaw, options = {}) {
  const spec = readingSpec(options.form);
  if (spec === null || options.unordered === true || options.mode === 'unordered') return null;
  const key = readNumeral(bareLatex(answerRaw ?? ''));
  if (key === null || key.rest.trim() !== '') return null;
  if (!preprocess(studentRaw ?? '')) return { verdict: 'empty' };
  if (String(studentRaw).includes('\\placeholder')) return { verdict: 'invalid' };
  const writing = readMeasuredWriting(studentRaw);
  if (writing.verdict) return writing;
  if (writing.percent) return { verdict: 'incorrect' };
  const response = writing.value ?? writing.numeral;
  if (withinReading(response, key, spec.division)) {
    // An expression is a calculation, not a reading: its value is right, and
    // the learner enters the number (the unworked-key rule of the lint).
    if (writing.value) return { verdict: 'form', reason: 'unworked' };
    return { verdict: writing.unit ? 'unit' : 'correct' };
  }
  return withinDivisions(response, key, spec.division) ? { verdict: 'incorrect', reason: 'near' } : { verdict: 'incorrect' };
}

/**
 * What is wrong with declaring `reading:<division>` in `spec` on the key
 * `answerRaw`, as a sentence for the content lint — or null when nothing is,
 * or the form names no reading. Beside the grading it protects, like
 * measuredKeyProblem.
 */
export function readingKeyProblem(answerRaw, spec, { mode } = {}) {
  const { tokens } = parseAnswerForm(spec);
  const readings = tokens.filter((token) => READING_TOKEN.test(token));
  if (readings.length === 0) return null;
  if (tokens.length !== 1) {
    return '`reading:<division>` is declared alone: a value read off a graph is any number its scale allows, so no count of figures (`sig-figs`, `last-digit`) and no shape is asked of it';
  }
  if (readNumeral(readings[0].match(READING_TOKEN)[1]).mantissa === 0n) {
    return '`reading:<division>` names the smallest marked division of the axis the value is read from, which is not zero';
  }
  if (mode === 'unordered') return '`reading` grades one number; it cannot be declared with answerMode="unordered"';
  const key = readNumeral(bareLatex(answerRaw ?? ''));
  if (key === null || key.rest.trim() !== '') {
    return '`reading` grades ONE number — the value the figure’s plotted data give at the point asked for — so a list, a pair, a range, or a labelled key cannot declare it; give each reading its own fill-in';
  }
  return null;
}

/* ---------------------------------------------------------------------------
 * An unevaluated derivative or limit
 *
 * The engine carries out `\frac{d}{dx}(x^2+3x)` and `\lim_{x\to2}(x^2+1)`,
 * so a response that only restates the ask graded `correct` against the
 * worked key (Calculus Volume 1 chapter 3 preparation, December 14, 2026).
 * When the KEY writes no such operator, a response that writes one is
 * `form`, with any answerForm or none: the derivative operator `\frac{d}{dx}`
 * (any variable, `\mathrm{d}`, `\frac{d^n}{dx^n}`) or the partial
 * `\frac{\partial}{\partial x}`, a prime on a bracketed
 * expression (`(x^2+3x)'`, `[…]''`, `(…)^{\prime}`), the engine's `D(…, x)`,
 * or `\lim`. A prime on a function LETTER (`f'(x)`, `3f'(x)-2g'(x)`) is a
 * symbol, not an operator, and so is a primed variable (`x'`). The left side
 * of a top-level `=` is a label (`\frac{dy}{dx}=…`, `f''(x)=…`) and is not
 * read: what is graded is what follows it.
 * ------------------------------------------------------------------------ */
export const UNEVALUATED_DERIVATIVE_FEEDBACK = 'That still asks for the derivative — carry out the differentiation and enter the result.';
export const SERIES_NOTATION_FEEDBACK = 'Write the answer in summation notation, as one sum with a Σ.';
export const UNEVALUATED_SERIES_FEEDBACK = 'That still asks for the sum of the series — find the sum and enter the result.';
export const UNEVALUATED_LIMIT_FEEDBACK = 'That still asks for the limit — evaluate the limit and enter its value.';
const DIFFERENTIAL_D = String.raw`(?:\\mathrm\s*\{\s*d\s*\}|d)`;
const DERIVATIVE_OPERATOR_RE = new RegExp(String.raw`\\[tdc]?frac\s*\{\s*${DIFFERENTIAL_D}\s*(?:\^\s*(?:\{\s*\d+\s*\}|\d))?\s*\}\s*\{\s*${DIFFERENTIAL_D}\s*[a-zA-Z]\s*(?:\^\s*(?:\{\s*\d+\s*\}|\d))?\s*\}`);
/** The partial operator with nothing in its numerator: `\frac{\partial}{\partial x}`, `\frac{\partial^2}{\partial x\partial y}`. */
const PARTIAL_OPERATOR_RE = new RegExp(String.raw`\\[tdc]?frac\s*\{\s*(?:\\partial(?![a-zA-Z])|∂)\s*(?:\^\s*(?:\{\s*\d+\s*\}|\d))?\s*\}\s*\{\s*(?:\\partial(?![a-zA-Z])|∂)`);
const BRACKET_PRIME_RE = /(?:\)|\]|\\right\s*[)\]])\s*(?:'|\^\s*\{?\s*\\prime)/;
const LIMIT_RE = /\\lim(?![a-zA-Z])/;

/**
 * Does an engine tree hold a derivative of an expression: a prime on a
 * bracket (`Derivative`) or a typed `D(…, x)`? Its `D` head is not read —
 * `f'(x)` parses to it, and so does the quotient `\frac{d}{t}` — so the
 * Leibniz operator is found in the writing (DERIVATIVE_OPERATOR_RE).
 */
function treeDifferentiates(json) {
  if (!Array.isArray(json)) return false;
  const [head, ...args] = json;
  if (head === 'Derivative') return true;
  if (head === 'Predicate' && args[0] === 'D' && args.length >= 3) return true;
  return args.some(treeDifferentiates);
}

/** The operators a writing leaves standing: { derivative, limit }. */
function writtenOperators(latex) {
  const text = String(latex ?? '');
  let differentiates = DERIVATIVE_OPERATOR_RE.test(text) || PARTIAL_OPERATOR_RE.test(text) || BRACKET_PRIME_RE.test(text);
  if (!differentiates && text.trim()) {
    try {
      differentiates = treeDifferentiates(ce.parse(spellLetterProducts(text, keyVariableLetters), { canonical: false }).json);
    } catch {
      differentiates = false;
    }
  }
  return { derivative: differentiates, limit: LIMIT_RE.test(text) };
}

/** Any integral sign: `\int`, `\iint`, `\iiint`, `\oint`, or the glyph. */
const WRITTEN_INTEGRAL_RE = /\\(?:i{1,3}nt|oint)(?![a-zA-Z])|[∫∬∭∮]/;

/** A sigma whose upper bound is infinity, in either order of its bounds. */
const WRITTEN_SERIES_RE = /\\sum(?![a-zA-Z])\s*(?:_(?:\{[^{}]*\}|[^{}\s])\s*)?\^\s*(?:\{\s*\+?\\infty\s*\}|\\infty|∞)|\\sum(?![a-zA-Z])\s*\^\s*(?:\{\s*\+?\\infty\s*\}|\\infty|∞)/;

const CONSTANT_APPLICATION_LABEL_RE = /^\s*[a-zA-Z]_(?:\{[a-zA-Z0-9]+\}|[a-zA-Z0-9])\s*(?:\\left\s*)?\((?:\\(?:pi|[tdc]?frac|sqrt)(?![a-zA-Z])|[0-9{}.+\-\/\s])+(?:\\right\s*)?\)\s*=(?![=<>])/;
/** The right side of `<no sigma> = <one sigma>` against a key that is one infinite series, else null. */
function seriesAfterEquals(studentRaw, answerRaw) {
  if (answerRaw == null || studentRaw == null) return null;
  const key = String(answerRaw);
  if (!WRITTEN_SERIES_RE.test(key) || !FORM_PREDICATES.summation(key)) return null;
  const sides = splitAtTopLevel(String(studentRaw), /^=/);
  if (sides.length !== 2 || !sides[0].trim() || /\\sum(?![a-zA-Z])/.test(sides[0])) return null;
  return FORM_PREDICATES.summation(sides[1]) ? sides[1] : null;
}

/**
 * Against a key that is ONE infinite series in sigma notation, is the
 * response anything else — a closed form, two sigmas added, a sigma squared?
 * It is `form` before anything evaluates it: the engine took 13 seconds over
 * `-\\frac{1}{(1+x)^2}` and 21 over a squared sigma against a power series,
 * a frozen tab, and returned `form` for one closed form and `incorrect` for
 * another (Calculus Volume 2 §6.2, December 22, 2026). A finite sigma is one
 * sigma and is still compared (and refused) term by term.
 */
function notOneSigmaAgainstSeriesKey(studentRaw, answerRaw) {
  if (answerRaw == null || studentRaw == null) return false;
  const key = String(answerRaw);
  if (!WRITTEN_SERIES_RE.test(key) || !FORM_PREDICATES.summation(key)) return false;
  const sides = splitAtTopLevel(String(studentRaw), /^=/);
  const graded = sides.length > 1 ? sides.slice(1).join('=') : String(studentRaw);
  if (!graded.trim()) return false;
  return !FORM_PREDICATES.summation(graded);
}

/** 'derivative', 'limit', 'integral' or 'series' when the response leaves one standing that the key does not, else null. */
function unevaluatedOperator(studentRaw, answerRaw) {
  if (answerRaw == null || studentRaw == null) return null;
  const sides = splitAtTopLevel(String(studentRaw), /^=/);
  const graded = sides.length > 1 ? sides.slice(1).join('=') : String(studentRaw);
  // An integral left standing, against a key that holds none, is `form`
  // before anything evaluates it: the engine's own integration of
  // `6\int_s^{2s}2x\,dx` against `18s^2` ran two minutes (Calculus Volume 1
  // §5.3, December 20, 2026) — a frozen tab — to return `incorrect`.
  if (WRITTEN_INTEGRAL_RE.test(graded) && !WRITTEN_INTEGRAL_RE.test(String(answerRaw))) return 'integral';
  // An infinite series left standing, against a key that holds no sum, is
  // `form` the same way: the engine ran `\\sum_{n=1}^{\\infty}\\frac{1}{n!}`
  // against `e-1` to its timeout (Calculus Volume 2 §5.2, December 21, 2026).
  if (WRITTEN_SERIES_RE.test(graded) && !/\\sum(?![a-zA-Z])/.test(String(answerRaw))) return 'series';
  // A finite sum left standing against a key in letters (a closed form for
  // $S_k$) is `form` too; against a number key it keeps the value reading
  // the `decimal` and `fraction` forms refuse.
  if (/\\sum(?![a-zA-Z])/.test(graded) && !/\\sum(?![a-zA-Z])/.test(String(answerRaw))
    && /[a-zA-Z]/.test(String(answerRaw).replace(/\\[a-zA-Z]+/g, ''))) return 'series';
  const response = writtenOperators(graded);
  if (!response.derivative && !response.limit) return null;
  const key = writtenOperators(answerRaw);
  if (response.derivative && !key.derivative) return 'derivative';
  if (response.limit && !key.limit) return 'limit';
  return null;
}

/**
 * Under `decimal`, against a ROUNDED decimal key (`-0.5926`), the exact value
 * written exactly — a fraction, a radical, a π or logarithm expression, no
 * decimal point — that rounds to the key at the key's own places
 * (`-\frac{16}{27}`): the learner has the number and has not rounded it,
 * which is `form`, told to round, never `incorrect` (Calculus Volume 1
 * chapter 3, December 14, 2026). An exact writing EQUAL to the key
 * (`\frac{1}{2}` for `0.5`) keeps the token's own sentence. The plain
 * `decimal` token only: a measured quantity's tokens read figures their way.
 */
export const EXACT_VALUE_FEEDBACK = 'That is the exact value — round it as the question asks.';
function exactValueOfRoundedKey(studentRaw, answerRaw, spec) {
  const { tokens, valid } = parseAnswerForm(spec);
  if (!valid || !tokens.includes('decimal')) return false;
  if (tokens.some((token) => SIG_FIGS_TOKEN.test(token) || DECIMAL_PLACES_TOKEN.test(token)
    || READING_TOKEN.test(token) || LAST_DIGIT_TOKEN.test(token))) return false;
  const key = /^-?\d*\.(\d+)$/.exec(preprocess(answerRaw ?? '').trim());
  if (!key) return false;
  const written = preprocess(studentRaw ?? '');
  if (!written || written.includes('\\placeholder')) return false;
  // A decimal point is the exact value's own only beside a constant or a
  // function — `-\frac{1.92}{\pi}` for `-0.61`, `\pi-3.14` for `0.001593`
  // (Calculus Volume 1 4.1, December 14, 2026); decimals alone
  // (`0.6112`, `0.61+0.001`) are another rounding, not the exact value.
  if (written.includes('.') && !/\\(?!(?:[tdc]?frac|cdot|times|left|right|div)(?![a-zA-Z]))[a-zA-Z]+|(?<![a-zA-Z\\])e(?![a-zA-Z])/.test(written)) return false;
  let value;
  try {
    const expr = parseLatex(written);
    if (!expr.isValid || expr.unknowns.length > 0) return false;
    value = expr.N();
  } catch {
    return false;
  }
  if (!Number.isFinite(value.re) || Math.abs(value.im ?? 0) > SAMPLE_TOLERANCE) return false;
  const target = Number(key[0]);
  const gap = Math.abs(value.re - target);
  return gap > 1e-12 * Math.max(1, Math.abs(target)) && gap <= 0.5 * 10 ** -key[1].length * (1 + 1e-9);
}

/**
 * The same courtesy per member of a list: `-\sqrt3,\sqrt3` against the
 * `decimal` key `-1.7321,1.7321` graded `incorrect` where `\sqrt3` against
 * `1.7321` is told to round (Calculus Volume 1 §5.7, December 20, 2026).
 * Every member must be right — as the key writes it, or as the exact value
 * of its rounded member — and one at least exact; unordered keys match in
 * any order.
 */
function exactMembersOfRoundedList(studentRaw, answerRaw, spec, unordered) {
  if (!parseAnswerForm(spec).tokens.includes('decimal')) return false;
  const keys = splitTopLevelCommas(answerRaw ?? '');
  const members = splitTopLevelCommas(studentRaw ?? '');
  if (keys.length < 2 || members.length !== keys.length || keys.length > 8) return false;
  if (!keys.every((key) => /^-?\d*\.?\d+$/.test(preprocess(key).trim()))) return false;
  // 'exact', 'same', or null for each member against each key member.
  const fit = members.map((member) => keys.map((key) => {
    if (exactValueOfRoundedKey(member, key, spec)) return 'exact';
    return checkAnswer(member, key, {}) === 'correct' ? 'same' : null;
  }));
  const assign = (i, used, sawExact) => {
    if (i === members.length) return sawExact;
    for (let j = 0; j < keys.length; j += 1) {
      if (used.has(j) || (!unordered && j !== i) || !fit[i][j]) continue;
      used.add(j);
      if (assign(i + 1, used, sawExact || fit[i][j] === 'exact')) return true;
      used.delete(j);
    }
    return false;
  };
  return assign(0, new Set(), false);
}

/* ---------------------------------------------------------------------------
 * Differentials: `answerForm="differential"`
 *
 * "Find the differential of $y=e^{x^2}$" is keyed `2xe^{x^{2}}dx`, and "find
 * $dV$" `4\pi r^{2}dr` (Calculus Volume 1 4.2). Read as any expression, `dx`
 * is the product d·x: the key typed back graded `correct`, but the labelled
 * `dy=2xe^{x^2}dx` and the distributed `\cos x\,dx-x\sin x\,dx` graded
 * `incorrect`, and the derivative with its `dx` left off was a bare "Not
 * quite". Under the token the key is `<expression> d<variable>` — the
 * variable is the letter after the key's last `d` — and:
 *
 * - a leading label `d<letter>=` (`dy=`, `dV=`, `dA=`) is dropped;
 * - every `d<variable>` of the response is read as ONE symbol, the
 *   differential, and the response is compared with the key's coefficient
 *   times that symbol as any two expressions are — so `(…)dx`, `…\cdot dx`,
 *   a sum with `dx` on every term, `dx` in a numerator, and `dx` written
 *   first all read, and a `dx` that multiplies only part of the sum does not;
 * - the coefficient with no `d<variable>` at all is `form`
 *   (reason `missing`), and so is the coefficient with a `d<variable>` that
 *   does not multiply all of it (`\cos x-x\sin x\,dx`, reason `misplaced`):
 *   the differentiation was right and the writing is not a differential;
 * - an unevaluated `\frac{d}{dx}(…)` or `(…)'` is `form` before this is
 *   reached (unevaluatedOperator).
 *
 * The token stands alone and reads one expression, never a list
 * (differentialKeyProblem). The stand-in symbol is a letter neither writing
 * uses, declared only for the call (forgetGradedSymbols).
 * ------------------------------------------------------------------------ */
const DIFFERENTIAL_FORM = /(?:^|\s)differential(?:\s|$)/;
const DIFFERENTIAL_VARIABLE = String.raw`(?:[a-zA-Z]|${GREEK_LABEL_LETTER})`;
const DIFFERENTIAL_KEY = new RegExp(String.raw`^([\s\S]*?)(?:\\cdot\s*)?d\s*(${DIFFERENTIAL_VARIABLE})$`);
const DIFFERENTIAL_LABEL = /^d\s*([a-zA-Z])\s*=(?![=<>])\s*/;
const DIFFERENTIAL_STAND_INS = ['Q', 'W', 'Z', 'J', 'U', 'H', 'K', 'M', 'G', 'B', 'Y', 'q', 'w', 'z', 'j', 'u'];

/** A writing as the differential reader takes it: preprocessed, an upright `\mathrm{d}` as `d`. */
// A thin space becomes a space before preprocess drops it: `\pi\,dr` must not
// close up into the control word `\pidr`.
const differentialText = (raw) => preprocess(bracketsAsParentheses(String(raw ?? '').replace(/\\[,;:!]/g, ' ')))
  .replace(/\\(?:mathrm|operatorname|text)\s*\{\s*d\s*\}/g, 'd').trim();

/** Every `d<variable>` of a writing — never the `d` inside a control word. */
function differentialMark(variable) {
  const letter = variable.replace(/\\/g, '\\\\');
  return new RegExp(String.raw`(?:\\cdot\s*)?(?<!\\[a-zA-Z]*)d\s*${letter}${variable.startsWith('\\') ? '(?![a-zA-Z])' : ''}`, 'g');
}

/** A differential key's { coefficient, variable }, or null when the key is not `<expression> d<variable>`. */
function readDifferentialKey(answerRaw) {
  const text = differentialText(answerRaw).replace(DIFFERENTIAL_LABEL, '');
  const shape = DIFFERENTIAL_KEY.exec(text);
  if (!shape) return null;
  let coefficient = shape[1].trim();
  if (coefficient === '' || coefficient === '+') coefficient = '1';
  else if (coefficient === '-') coefficient = '-1';
  return { coefficient, variable: shape[2] };
}

/** `written` with every `d<variable>` read as the one symbol `standIn`. */
const standInFor = (written, variable, standIn) => written.replace(differentialMark(variable),
  (match, at, text) => `${/(?:^|[{(+\-*=])\s*$/.test(text.slice(0, at)) ? '' : '\\cdot'}(${standIn})`);

/**
 * A TOTAL differential, `2xydx+x^{2}dy`: a key that is a sum, each term
 * holding one `d<variable>` outside any bracket, over two letters or more.
 * Read as products, `dx` and `dy` share the letter d — `2xydx+x^2dy` is
 * `3x^2yd` — so `3xydx` and `xydx+2x^2dy` graded `correct` (Calculus Volume 3
 * chapter 4, December 22, 2026). With or without `differential`, each
 * `d<variable>` is its own symbol, in the key and the response alike. Never
 * an integrand (`\iint…dxdy`), a Leibniz quotient, a list or an equation.
 * { text, variables }, or null.
 */
function totalDifferentialKey(answerRaw) {
  if (answerRaw == null || !/d[\s\S]*d/.test(String(answerRaw))) return null;
  const text = differentialText(answerRaw).replace(DIFFERENTIAL_LABEL, '');
  if (WRITTEN_INTEGRAL_RE.test(text) || /=|\}\s*\{\s*d\s*[a-zA-Z\\]/.test(text) || splitTopLevelCommas(text).length > 1) return null;
  const terms = splitAtTopLevel(text, /^[+-]/).map((term) => term.trim()).filter(Boolean);
  if (terms.length < 2) return null;
  const variables = new Set();
  for (const term of terms) {
    const marks = [...term.matchAll(new RegExp(String.raw`(?<!\\[a-zA-Z]*|_\{?)d\s*(${DIFFERENTIAL_VARIABLE})`, 'g'))];
    if (marks.length !== 1) return null;
    const before = term.slice(0, marks[0].index);
    if ((before.match(/[({]/g) ?? []).length !== (before.match(/[)}]/g) ?? []).length) return null;
    variables.add(marks[0][1]);
  }
  return variables.size > 1 ? { text, variables: [...variables] } : null;
}

/** The reading of a response against a total differential: { verdict, reason? }, or null when the key is not one. */
function totalDifferentialVerdict(studentRaw, answerRaw, options = {}) {
  const key = totalDifferentialKey(answerRaw);
  if (key === null) return null;
  let written = differentialText(studentRaw);
  if (!written) return { verdict: 'empty' };
  if (written.includes('\\placeholder')) return { verdict: 'invalid' };
  const label = DIFFERENTIAL_LABEL.exec(written);
  if (label && !key.variables.includes(label[1])) written = written.slice(label[0].length);
  const free = DIFFERENTIAL_STAND_INS.filter((letter) => !written.includes(letter) && !key.text.includes(letter));
  if (free.length < key.variables.length) return { verdict: 'incorrect' };
  const read = (text) => key.variables.reduce((so, variable, i) => standInFor(so, variable, free[i]), text);
  const erase = (text) => key.variables.reduce((so, variable) => so.replace(differentialMark(variable), '(1)'), text);
  const tokens = String(options.form ?? '').split(/\s+/).filter((token) => token && token !== 'differential').join(' ');
  if (DIFFERENTIAL_FORM.test(String(options.form ?? '')) && read(written) === written
    && checkAnswer(written, erase(key.text)) === 'correct') return { verdict: 'form', reason: 'missing-total' };
  return { verdict: checkAnswer(read(written), read(key.text), tokens ? { form: tokens } : {}) };
}

/**
 * The differential reading of a response: { verdict, reason?, variable }, or
 * null when the item declares no `differential` or its key is not one (the
 * lint refuses that key; the ordinary reading grades it).
 */
function differentialVerdict(studentRaw, answerRaw, options = {}) {
  if (!DIFFERENTIAL_FORM.test(String(options.form ?? '')) || answerRaw == null) return null;
  if (totalDifferentialKey(answerRaw) !== null) return totalDifferentialVerdict(studentRaw, answerRaw, options);
  const key = readDifferentialKey(answerRaw);
  if (key === null) return null;
  const { variable } = key;
  let written = differentialText(studentRaw);
  if (!written) return { verdict: 'empty', variable };
  if (written.includes('\\placeholder')) return { verdict: 'invalid', variable };
  const label = DIFFERENTIAL_LABEL.exec(written);
  if (label && label[1] !== variable) written = written.slice(label[0].length);
  const mark = differentialMark(variable);
  const settle = (verdict) => ({ verdict: verdict === 'invalid' || verdict === 'empty' ? verdict : 'incorrect', variable });
  if (!mark.test(written)) {
    const verdict = checkAnswer(written, key.coefficient);
    return verdict === 'correct' || verdict === 'form' ? { verdict: 'form', reason: 'missing', variable } : settle(verdict);
  }
  const standIn = DIFFERENTIAL_STAND_INS.find((letter) => !written.includes(letter) && !key.coefficient.includes(letter));
  if (!standIn) return settle('incorrect');
  // `\cdot(Q)` rather than a bare letter: a bare trigonometric argument
  // closes before a `\cdot` and would take a letter in (`\cos xQ`), and a
  // bracket after a control word or a decimal is read as its argument or its
  // repeating digits (`\pi(Q)`, `0.5(Q)`).
  const read = standInFor(written, variable, standIn);
  const verdict = checkAnswer(read, `(${key.coefficient})\\cdot ${standIn}`);
  if (verdict === 'correct' || verdict === 'form') return { verdict, variable };
  const erased = written.replace(differentialMark(variable), '');
  if (erased.trim() && checkAnswer(erased, key.coefficient) === 'correct') return { verdict: 'form', reason: 'misplaced', variable };
  return settle(verdict);
}

/**
 * A name the grader puts into a sentence of its own, in plain text: `\theta`
 * is θ, `c_1` and `c_{12}` are c₁ and c₁₂. The field shows a verdict's
 * sentence as text (fill-in.js, `textContent`), so TeX in one reaches the
 * learner as typed: "or with $\mathbf{i}$, $\mathbf{j}$" was on every vector
 * item of Physics 1 §2.4 (December 24, 2026). No sentence of this file holds
 * a dollar sign or a backslash (unit test).
 */
const GREEK_LETTERS = { alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', varepsilon: 'ε', zeta: 'ζ', eta: 'η', theta: 'θ', vartheta: 'θ', iota: 'ι', kappa: 'κ', lambda: 'λ', mu: 'μ', nu: 'ν', xi: 'ξ', pi: 'π', rho: 'ρ', sigma: 'σ', tau: 'τ', upsilon: 'υ', phi: 'φ', varphi: 'φ', chi: 'χ', psi: 'ψ', omega: 'ω' };
export const printedName = (name) => String(name ?? '')
  .replace(/\\?\b([a-z]+)\b/g, (word, letter) => GREEK_LETTERS[letter] ?? word)
  .replace(/_\{?(\d+)\}?/g, (match, digits) => [...digits].map((digit) => '₀₁₂₃₄₅₆₇₈₉'[digit]).join(''))
  .replace(/[\\{}$]/g, '');

export const differentialMissingFeedback = (variable) => `That expression is right — now write it as a differential: multiply it by d${printedName(variable)}.`;
export const differentialMisplacedFeedback = (variable) => `That expression is right — now multiply all of it by d${printedName(variable)}: put it in parentheses before d${printedName(variable)}, or write d${printedName(variable)} on every term.`;
export const TOTAL_DIFFERENTIAL_MISSING_FEEDBACK = 'Now write it as a differential: multiply each partial derivative by the differential of its own variable, such as dx or dy.';
function differentialFeedback(differential) {
  if (differential.reason === 'missing-total') return TOTAL_DIFFERENTIAL_MISSING_FEEDBACK;
  if (differential.reason === 'missing') return differentialMissingFeedback(differential.variable);
  if (differential.reason === 'misplaced') return differentialMisplacedFeedback(differential.variable);
  return '';
}

const DIFFERENTIAL_PROBLEM = 'a `differential` key is one expression ending in the differential of its variable, `<expression> d<variable>` (`2xe^{x^{2}}dx`, `4\\pi r^{2}dr`), and `differential` is declared alone';

/**
 * Why a `differential` item's key cannot be graded as one, or null. The lint
 * reports the sentence: declared on another key the token would grade nothing.
 */
export function differentialKeyProblem(answerRaw, spec, { mode } = {}) {
  const { tokens } = parseAnswerForm(spec);
  if (!tokens.includes('differential')) return null;
  if (tokens.length > 1) return `${DIFFERENTIAL_PROBLEM} — this item declares ${tokens.filter((token) => token !== 'differential').map((token) => `\`${token}\``).join(', ')} beside it`;
  if (mode === 'unordered') return `${DIFFERENTIAL_PROBLEM} — this item is an unordered list`;
  if (totalDifferentialKey(answerRaw) !== null) return null;
  const key = readDifferentialKey(answerRaw);
  if (key === null) return `${DIFFERENTIAL_PROBLEM} — this key does not end in one`;
  if (splitTopLevelCommas(key.coefficient).length > 1) return `${DIFFERENTIAL_PROBLEM} — this key is a list`;
  if (differentialMark(key.variable).test(key.coefficient)) return `${DIFFERENTIAL_PROBLEM} — this key writes $d${key.variable}$ more than once; key it as (…)d${key.variable}`;
  if (parseValid(key.coefficient) === null) return `${DIFFERENTIAL_PROBLEM} — what stands before this key's d${key.variable} is not an expression the grader reads`;
  return null;
}

/* ---------------------------------------------------------------------------
 * General antiderivatives: `answerForm="plus-constant"`
 *
 * "Find the general antiderivative of $\sin x$" is keyed `-\cos x+C`
 * (Calculus Volume 1 4.10 and chapter 5). Read as any expression, `C` is one
 * more variable: `-\cos x` with no constant was a bare "Not quite", and so
 * were `-\cos x+5+C` and `\frac{x^2}{2}-x+4\sin^2x+C` against
 * `\frac{x^{2}}{2}-x-2\cos(2x)+C` — each of them the same family of
 * functions as its key. Under the token the key is `<expression>+C`, and:
 *
 * - a label is dropped: a letter or a function application before `=`
 *   (`y=`, `F(x)=`), or an integral (`\int\sin x\,dx=`);
 * - the response's top-level terms that hold a letter and none of the key's
 *   variables are its constants. With them and the key's `+C` set aside,
 *   response minus key must be CONSTANT: the same number at every sample
 *   point where the key is real, and the response real wherever the key is
 *   (constantDifference);
 * - then exactly one constant, written `+C` or `+c`, is `correct`; none is
 *   `form` (reason `missing`); any other writing of it — `+K`, `+2C`, `-C`,
 *   `+C_1`, two of them — is `form` (reason `other`): the item's constant is
 *   the book's `+C`;
 * - an `\int` left standing in what is graded is `form` (reason `integral`).
 *
 * The token stands alone and reads one expression (constantKeyProblem).
 * ------------------------------------------------------------------------ */
const PLUS_CONSTANT_FORM = /(?:^|\s)plus-constant(?:\s|$)/;
const INTEGRAL_RE = /\\int(?![a-zA-Z])/;
const ANTIDERIVATIVE_LABEL = /^[a-zA-Z](?:_\{p+\})?(?:\(\s*[a-zA-Z](?:\s*,\s*[a-zA-Z])*\s*\))?$/;
const PLAIN_CONSTANT_TERM = /^\+?\s*[Cc]$/;
const CONSTANT_POINTS_REQUIRED = SAMPLES_REQUIRED + 1;

const constantText = (raw) => preprocess(bracketsAsParentheses(String(raw ?? '').replace(/\\[,;:!]/g, ' '))).replace(/\\left\s*(?!\|)|\\right\s*(?!\|)/g, '').trim();

// `\left|`/`\right|` are kept: with them dropped, nested bars
// (`\ln\left|\ln\left|\ln x\right|\right|`, as MathLive types them) became
// `\ln|\ln|\ln x||`, which the engine cannot pair, and graded `invalid`
// (Calculus Volume 1 §5.6, December 20, 2026).

/** The letters a writing uses as symbols: control words set aside, and Euler's e and the imaginary i. */
const symbolLetters = (text) => (text.replace(/\\[a-zA-Z]+/g, ' ').match(/[a-zA-Z]/g) ?? []).filter((letter) => letter !== 'e' && letter !== 'i');

/** What a response writes after its label, or null when it is an equation of another kind. */
function withoutAntiderivativeLabel(text) {
  const sides = splitAtTopLevel(text, /^=(?![=<>])/);
  if (sides.length === 1) return text;
  if (sides.length !== 2 || !sides[1]) return null;
  if (ANTIDERIVATIVE_LABEL.test(sides[0]) || INTEGRAL_RE.test(sides[0])) return sides[1];
  // A Greek letter applied to a variable labels as a Latin one does (afterGreekLabel).
  const greek = GREEK_APPLICATION_ONLY_RE.exec(sides[0]);
  return greek && !writesGreek(sides[1], greek[1]) && !writesGreek(keyGreekLetters, greek[1]) ? sides[1] : null;
}

/** A general antiderivative key's { expression, letters }, or null when the key is not `<expression>+C`. */
function readConstantKey(answerRaw) {
  const body = withoutAntiderivativeLabel(constantText(answerRaw));
  if (body === null) return null;
  const terms = signedTopLevelTerms(body);
  const rest = terms.filter((term) => !/^\+?\s*C$/.test(term));
  if (rest.length !== terms.length - 1 || rest.length === 0) return null;
  const expression = rest.join('');
  return { expression, letters: new Set(symbolLetters(expression)) };
}

/**
 * Do two expressions differ by a constant? Read at the sample points of
 * numericallyEquivalent, where the key is real: the response must be real
 * there too, and response minus key the same number at every one of them, on
 * four points at least (the first only sets the number). The key's domain is
 * searched near zero and below it when the fixed points hold too few; where
 * the positive points decided, the points below zero are still read for
 * whether the response is real where the key is (`\ln x` is no
 * antiderivative of 1/x where `\ln|x|` is keyed), but not for the number,
 * which may honestly differ on the other side of a pole.
 */
function constantDifference(responseExpr, keyExpr) {
  const vars = ce.box(['Subtract', responseExpr, keyExpr]).unknowns;
  if (vars.length === 0) return false;
  const real = (value, side, assignment) => Number.isFinite(value.re) && Math.abs(value.im ?? 0) <= SAMPLE_TOLERANCE * Math.max(1, Math.abs(value.re))
    && !outsideRealDomain(side, assignment);
  const shared = { offset: null };
  let agreed = 0;
  // 'agree', 'disagree', or 'skip'; `compare` false reads only whether the
  // response is real, and `state` holds the offset the points compare with.
  const read = (point, compare, state = shared) => {
    const assignment = {};
    vars.forEach((name, j) => { assignment[name] = point(j); });
    const key = sampleValue(keyExpr, assignment);
    if (!real(key, keyExpr, assignment)) return 'skip';
    const response = sampleValue(responseExpr, assignment);
    // Read only for whether the response is real, a value the engine cannot
    // compute says nothing: it numericizes `-\frac{1}{8e^{4x}}` as NaN at
    // x = -7.83, where the key `-\frac{1}{8}e^{-4x}` is an ordinary number.
    if ((!compare || state !== shared) && !Number.isFinite(response.re) && !outsideRealDomain(responseExpr, assignment)) return 'skip';
    if (!real(response, responseExpr, assignment)) return 'disagree';
    if (!compare) return 'skip';
    const difference = response.re - key.re;
    if (state.offset === null) state.offset = difference;
    return Math.abs(difference - state.offset) <= SAMPLE_TOLERANCE * Math.max(1, Math.abs(response.re), Math.abs(key.re)) ? 'agree' : 'disagree';
  };
  // A bar on one side only is read at every fixed point and shift, never
  // only the first four: `|x-9|-(9-x)` added to a key is zero up to 9
  // (agreesBeyondABar, December 21, 2026).
  const oneSidedBar = containsOperator(responseExpr, 'Abs') !== containsOperator(keyExpr, 'Abs');
  for (const shift of SAMPLE_SHIFTS) {
    for (let i = 0; i < SAMPLE_POINTS.length && (oneSidedBar || agreed < CONSTANT_POINTS_REQUIRED); i += 1) {
      const verdict = read((j) => SAMPLE_POINTS[(i + 2 * j) % SAMPLE_POINTS.length] + shift, true);
      if (verdict === 'disagree') return false;
      if (verdict === 'agree') agreed += 1;
    }
  }
  const search = (points, compare, state = shared) => {
    for (let i = 0; i < points.length; i += 1) {
      if (compare && state === shared && agreed >= CONSTANT_POINTS_REQUIRED) break;
      const verdict = read((j) => points[(i + 3 * j) % points.length], compare, state);
      if (verdict === 'disagree') return false;
      if (verdict === 'agree' && state === shared) agreed += 1;
    }
    return true;
  };
  if (!search(DOMAIN_SEARCH_POINTS.filter((point) => point > 0), true)) return false;
  const positiveDecided = agreed >= CONSTANT_POINTS_REQUIRED;
  // Where the positive points decided, the points below zero keep an offset
  // of their own: it may honestly differ across a pole, but it is still ONE
  // number there. `\frac13\sec^{-1}(\frac{|x|}{3})` and
  // `\frac13\sec^{-1}(\frac{x}{3})` agree for x > 3 and differ by
  // $\pi-2\sec^{-1}(|x|/3)$ for x < -3, which no constant is (Calculus
  // Volume 1 §5.7, December 20, 2026).
  if (!search(DOMAIN_SEARCH_POINTS.filter((point) => point < 0), true, positiveDecided ? { offset: null } : shared)) return false;
  return agreed >= CONSTANT_POINTS_REQUIRED;
}

/**
 * The general-antiderivative reading of a response: { verdict, reason? }, or
 * null when the item declares no `plus-constant` or its key is not
 * `<expression>+C` (the lint refuses that key).
 */
function constantVerdict(studentRaw, answerRaw, options = {}) {
  if (!PLUS_CONSTANT_FORM.test(String(options.form ?? '')) || answerRaw == null) return null;
  const key = readConstantKey(answerRaw);
  if (key === null) return null;
  const written = constantText(studentRaw);
  if (!written) return { verdict: 'empty' };
  if (written.includes('\\placeholder')) return { verdict: 'invalid' };
  const graded = withoutAntiderivativeLabel(written);
  if (graded === null) return { verdict: 'incorrect' };
  if (INTEGRAL_RE.test(graded)) return { verdict: 'form', reason: 'integral' };
  const isConstant = (term) => {
    const letters = symbolLetters(term);
    return letters.length > 0 && letters.every((letter) => !key.letters.has(letter));
  };
  const terms = signedTopLevelTerms(graded);
  const constants = terms.filter(isConstant);
  const rest = terms.filter((term) => !isConstant(term));
  if (rest.length === 0) return { verdict: 'incorrect' };
  let responseExpr;
  let keyExpr;
  try {
    responseExpr = parseLatex(readFunctionNotation(rest.join('')));
    keyExpr = parseLatex(readFunctionNotation(key.expression));
  } catch {
    return { verdict: 'invalid' };
  }
  if (!responseExpr.isValid) return { verdict: 'invalid' };
  if (!keyExpr.isValid) return { verdict: 'incorrect' };
  let same;
  try {
    same = constantDifference(responseExpr, keyExpr);
  } catch {
    same = false;
  }
  if (!same) return { verdict: 'incorrect' };
  if (constants.length === 0) return { verdict: 'form', reason: 'missing' };
  if (constants.length === 1 && PLAIN_CONSTANT_TERM.test(constants[0])) return { verdict: 'correct' };
  return { verdict: 'form', reason: 'other' };
}

export const CONSTANT_MISSING_FEEDBACK = 'That antiderivative is right — now add the arbitrary constant: a general antiderivative ends in +C.';
export const CONSTANT_OTHER_FEEDBACK = 'That antiderivative is right — now write its arbitrary constant as +C, once.';
export const UNEVALUATED_INTEGRAL_FEEDBACK = 'That still asks for the integral — carry out the integration and enter the result.';
function constantFeedback(constant) {
  if (constant.reason === 'missing') return CONSTANT_MISSING_FEEDBACK;
  if (constant.reason === 'other') return CONSTANT_OTHER_FEEDBACK;
  if (constant.reason === 'integral') return UNEVALUATED_INTEGRAL_FEEDBACK;
  return '';
}

const PLUS_CONSTANT_PROBLEM = 'a `plus-constant` key is one expression with the arbitrary constant added once, `<expression>+C` (`-\\cos x+C`), and `plus-constant` is declared alone';

/** Why a `plus-constant` item's key cannot be graded as one, or null (the lint reports it). */
/**
 * A Greek-letter variable, named or typed — `\theta`, `\phi`, `θ` — and never
 * `\pi`: a key in θ (`\sin\theta-\frac{\sin^3\theta}{3}+C`, Calculus Volume
 * 1 §5.5, December 20, 2026) has a variable though `symbolLetters` counts only
 * Latin letters. Read here alone, so the grading's own reading is unchanged.
 */
const GREEK_VARIABLE = /\\(?:alpha|beta|gamma|delta|epsilon|varepsilon|zeta|eta|theta|vartheta|iota|kappa|lambda|mu|nu|xi|rho|sigma|tau|upsilon|phi|varphi|chi|psi|omega)(?![a-zA-Z])|[α-ωϑϕ](?<!π)/;

export function constantKeyProblem(answerRaw, spec, { mode } = {}) {
  const { tokens } = parseAnswerForm(spec);
  if (!tokens.includes('plus-constant')) return null;
  if (tokens.length > 1) return `${PLUS_CONSTANT_PROBLEM} — this item declares ${tokens.filter((token) => token !== 'plus-constant').map((token) => `\`${token}\``).join(', ')} beside it`;
  if (mode === 'unordered') return `${PLUS_CONSTANT_PROBLEM} — this item is an unordered list`;
  const key = readConstantKey(answerRaw);
  if (key === null) return `${PLUS_CONSTANT_PROBLEM} — this key has no \`+C\` term of its own, or more than one`;
  if (splitTopLevelCommas(key.expression).length > 1) return `${PLUS_CONSTANT_PROBLEM} — this key is a list`;
  if (key.letters.has('C')) return `${PLUS_CONSTANT_PROBLEM} — this key writes C inside its expression too`;
  if (key.letters.size === 0 && !GREEK_VARIABLE.test(key.expression)) return `${PLUS_CONSTANT_PROBLEM} — this key's expression has no variable`;
  if (INTEGRAL_RE.test(key.expression)) return `${PLUS_CONSTANT_PROBLEM} — this key leaves an integral standing`;
  if (parseValid(key.expression) === null) return `${PLUS_CONSTANT_PROBLEM} — what this key adds C to is not an expression the grader reads`;
  return null;
}

/* ---------------------------------------------------------------------------
 * General solutions: `answerForm="general-solution"`
 *
 * "Find the general solution of $y'=3y+2$" is keyed `Ce^{3x}-\frac{2}{3}`,
 * and Calculus Volume 2 chapter 4 keys `\frac{1}{C-x^{2}}`,
 * `\sin(\ln t+C)`, `\ln(C-\cos x)`: one arbitrary constant, and not an added
 * term, so `plus-constant` refuses the key. Read as any expression, `C` is
 * one more variable, and `-\frac{1}{x^{2}+C}` — the same family, its
 * constant renamed — was "Not quite". Under the token the key is one
 * expression that holds the letter `C` anywhere, and what is compared is the
 * one-parameter FAMILY of functions (December 21, 2026):
 *
 * - a label is dropped as `plus-constant` drops one (`y=`, `P(t)=`);
 * - the response's symbols that the key does not hold beside its `C` are its
 *   constants. None is `form` (reason `missing`); two or more written as
 *   constants (`C_1`, `K`) are `form` (reason `several`). A letter the key
 *   holds beside its `C` and its independent variable is a parameter of the
 *   problem, held at a value while the family is compared
 *   (solutionAssignments);
 * - for each sampled value c of the key's C (both signs, several sizes;
 *   one where the key is real at fewer than four sample points is passed
 *   over) some real c' must make the response equal the key at every sample
 *   point where the key is real: c' is solved at one point, the one where
 *   the key moves most with its constant (a scan of the real line for sign
 *   changes, then bisection), and verified at all the others;
 * - and the converse, for sampled values of the response's constant, read
 *   at the points where the key's family is real: some value of the key's C
 *   gives that function wherever the key is real;
 * - both hold: `correct` when the constant is written `C` or `c`, and `form`
 *   (reason `other`) under any other name. Some of the key's constants
 *   matched and not all: `form` (reason `part`) — `e^{x+C}` for `Ce^{x}`
 *   gives only the positive solutions. None matched, or the response's
 *   family holds functions the key's does not: `incorrect`.
 *
 * Every value is computed here, over the reals, never by the engine
 * (realFunction): a logarithm of a non-positive number, an even root or a
 * non-integer power of a negative one, and a division by zero are no value.
 * The token stands alone and reads one expression (solutionKeyProblem, which
 * also holds the key to its own reading: its family must match itself).
 * ------------------------------------------------------------------------ */
const GENERAL_SOLUTION_FORM = /(?:^|\s)general-solution(?:\s|$)/;
const SOLUTION_CONSTANTS = [1.3, -0.7, 2.9, -2.1, 0.4, -4.6, 6.3, -0.15, 11.7, -13.2, 0.85, -1.4];
const SOLUTION_POINTS = [...new Set([...SAMPLE_POINTS, ...DOMAIN_SEARCH_POINTS, ...SAMPLE_POINTS.map((point) => -point),
  3.31, -3.31, 5.73, -5.73, 12.47, -12.47])];
const SOLUTION_POINTS_REQUIRED = SAMPLES_REQUIRED + 1;
const SOLUTION_CONSTANTS_REQUIRED = 3;
const SOLUTION_TOLERANCE = SAMPLE_TOLERANCE;
// Where a constant is looked for: every 0.05 across (−30, 30), and
// twenty-four values a decade from ±1e-12 out to ±1e12.
const SOLUTION_SCAN = (() => {
  const values = [0];
  for (let k = 1; k <= 600; k += 1) values.push(k * 0.05, -k * 0.05);
  for (let k = -288; k <= 288; k += 1) values.push(10 ** (k / 24), -(10 ** (k / 24)));
  return [...new Set(values)].sort((a, b) => a - b);
})();

// What a writing holds after its label (null: an equation of another kind).
// A capital letter before a bracket is then a product: the engine reads
// `C(x+2)` as a function C applied to x+2.
function solutionBody(text) {
  const body = withoutAntiderivativeLabel(text);
  return body === null ? null : body.replace(/(?<![_\\]|\\[a-zA-Z]+)([A-Z])\s*(\(|\\left\s*\|)/g, '$1\\cdot$2');
}

const REAL_UNARY = {
  Negate: (x) => -x,
  Sqrt: (x) => (x < 0 ? NaN : Math.sqrt(x)),
  Square: (x) => x * x,
  Exp: Math.exp,
  Ln: (x) => (x > 0 ? Math.log(x) : NaN),
  Lb: (x) => (x > 0 ? Math.log2(x) : NaN),
  Lg: (x) => (x > 0 ? Math.log10(x) : NaN),
  Abs: Math.abs,
  Sin: Math.sin,
  Cos: Math.cos,
  Tan: (x) => Math.sin(x) / Math.cos(x),
  Cot: (x) => Math.cos(x) / Math.sin(x),
  Sec: (x) => 1 / Math.cos(x),
  Csc: (x) => 1 / Math.sin(x),
  Arcsin: (x) => (Math.abs(x) <= 1 ? Math.asin(x) : NaN),
  Arccos: (x) => (Math.abs(x) <= 1 ? Math.acos(x) : NaN),
  Arctan: Math.atan,
  Arccot: (x) => Math.PI / 2 - Math.atan(x),
  Arcsec: (x) => (Math.abs(x) >= 1 ? Math.acos(1 / x) : NaN),
  Arccsc: (x) => (Math.abs(x) >= 1 ? Math.asin(1 / x) : NaN),
  Sinh: Math.sinh,
  Cosh: Math.cosh,
  Tanh: Math.tanh,
  Coth: (x) => 1 / Math.tanh(x),
  Sech: (x) => 1 / Math.cosh(x),
  Csch: (x) => 1 / Math.sinh(x),
  Arsinh: Math.asinh,
  Arcosh: (x) => (x >= 1 ? Math.acosh(x) : NaN),
  Artanh: (x) => (Math.abs(x) < 1 ? Math.atanh(x) : NaN),
  Arcoth: (x) => (Math.abs(x) > 1 ? Math.atanh(1 / x) : NaN),
  Arsech: (x) => (x > 0 && x <= 1 ? Math.acosh(1 / x) : NaN),
  Arcsch: (x) => (x !== 0 ? Math.asinh(1 / x) : NaN),
};
const REAL_CONSTANTS = { Pi: Math.PI, ExponentialE: Math.E, Half: 0.5, GoldenRatio: (1 + Math.sqrt(5)) / 2 };

/** A literal fraction p/q in lowest terms as [p, q], or null: what decides the sign of a negative base's power. */
function literalFraction(json) {
  if (typeof json === 'number') return Number.isInteger(json) ? [json, 1] : null;
  if (!Array.isArray(json)) return null;
  if (json[0] === 'Negate' && json.length === 2) {
    const inner = literalFraction(json[1]);
    return inner && [-inner[0], inner[1]];
  }
  if ((json[0] !== 'Rational' && json[0] !== 'Divide') || json.length !== 3) return null;
  const [p, q] = [json[1], json[2]];
  if (!Number.isInteger(p) || !Number.isInteger(q) || q === 0) return null;
  let [a, b] = [Math.abs(p), Math.abs(q)];
  while (b) [a, b] = [b, a % b];
  return [(p / a) * Math.sign(q), Math.abs(q) / a];
}

/** A real power: of a negative base only to an integer or to a literal fraction with an odd denominator. */
function realPower(base, exponent, fraction) {
  if (base > 0) return base ** exponent;
  if (base === 0) return exponent > 0 ? 0 : NaN;
  if (Number.isInteger(exponent)) return base ** exponent;
  if (!fraction || fraction[1] % 2 === 0) return NaN;
  return (fraction[0] % 2 === 0 ? 1 : -1) * (-base) ** exponent;
}

/**
 * A MathJSON expression as a function of an assignment, over the reals: NaN
 * wherever the expression is no real number. Throws on what it does not
 * read (a sum, an integral, an unknown function, the imaginary unit).
 */
function realFunction(json) {
  if (typeof json === 'number') return () => json;
  if (typeof json === 'string') {
    if (Object.hasOwn(REAL_CONSTANTS, json)) { const value = REAL_CONSTANTS[json]; return () => value; }
    // A letter, numbered or not, or a Greek letter's name — never `ImaginaryUnit`, `NaN`, `ComplexInfinity`.
    if (!/^[a-zA-Z](?:_[a-zA-Z0-9]+)?$/.test(json) && !/^[a-z]+$/.test(json)) throw new Error(`unread symbol ${json}`);
    return (env) => (Object.hasOwn(env, json) ? env[json] : NaN);
  }
  if (!Array.isArray(json)) {
    if (json && typeof json.num === 'string') { const value = Number(json.num.replace(/n$/, '')); return () => value; }
    if (json && typeof json.sym === 'string') return realFunction(json.sym);
    throw new Error('unread literal');
  }
  const [head, ...rest] = json;
  if (typeof head !== 'string') throw new Error('unread application');
  if (head === 'Power' && rest.length === 2) {
    const exponent = realFunction(rest[1]);
    if (rest[0] === 'ExponentialE') return (env) => Math.exp(exponent(env));
    const base = realFunction(rest[0]);
    const fraction = literalFraction(rest[1]);
    return (env) => realPower(base(env), exponent(env), fraction);
  }
  const ops = rest.map(realFunction);
  if (head === 'Add') return (env) => { let sum = 0; for (const op of ops) sum += op(env); return sum; };
  if (head === 'Multiply') return (env) => { let product = 1; for (const op of ops) product *= op(env); return product; };
  if (ops.length === 2) {
    const [a, b] = ops;
    if (head === 'Subtract') return (env) => a(env) - b(env);
    if (head === 'Divide' || head === 'Rational') return (env) => { const divisor = b(env); return divisor === 0 ? NaN : a(env) / divisor; };
    if (head === 'Root') {
      return (env) => {
        const [radicand, index] = [a(env), b(env)];
        if (radicand >= 0) return radicand ** (1 / index);
        return Number.isInteger(index) && Math.abs(index % 2) === 1 ? -((-radicand) ** (1 / index)) : NaN;
      };
    }
    if (head === 'Log') {
      return (env) => {
        const [argument, base] = [a(env), b(env)];
        return argument > 0 && base > 0 && base !== 1 ? Math.log(argument) / Math.log(base) : NaN;
      };
    }
  }
  if (ops.length === 1) {
    const [a] = ops;
    if (head === 'Log') return (env) => { const x = a(env); return x > 0 ? Math.log10(x) : NaN; };
    if (head === 'Delimiter' || head === 'Hold') return a;
    if (Object.hasOwn(REAL_UNARY, head)) { const f = REAL_UNARY[head]; return (env) => f(a(env)); }
  }
  throw new Error(`unread operator ${head}`);
}

/** A family as the sampler reads it: { names, constant, at(i, c) } over shared sample assignments, or null. */
function solutionFamily(expr, constant, assignments) {
  let value;
  try { value = realFunction(expr.json); } catch { return null; }
  return {
    constant,
    at: (i, c) => {
      const env = assignments[i];
      env[constant] = c;
      const result = value(env);
      return Number.isFinite(result) ? result : NaN;
    },
  };
}

/**
 * The sample assignments of a family's variables, one list per setting; the
 * book's rule keeps a radical's points positive. A key in one variable has
 * one setting. With more letters, the independent variable — the one a
 * key's label names (`P(t)=`), else `x`, else `t` — runs over the points
 * while the others, the problem's parameters, are held at one value each, in
 * two settings: the constant may then take a parameter in (`Cae^{x}` for
 * `Ce^{x}` beside a parameter a). With no such variable every letter moves
 * together, in one setting, and the constant takes none in.
 */
const SOLUTION_PARAMETERS = [[1.37, 0.61, 2.47, 0.83], [-0.71, 1.19, -2.47, 0.52]];
function solutionAssignments(variables, independent, positiveOnly) {
  const points = positiveOnly ? SOLUTION_POINTS.filter((point) => point > 0) : SOLUTION_POINTS;
  if (variables.length > 1 && independent !== null) {
    const parameters = variables.filter((name) => name !== independent);
    return SOLUTION_PARAMETERS.map((values) => points.map((point) => ({
      [independent]: point, ...Object.fromEntries(parameters.map((name, j) => [name, values[j % values.length] + 0.29 * Math.floor(j / values.length)])),
    })));
  }
  return [points.map((_, i) => Object.fromEntries(variables.map((name, j) => [name, points[(i + 3 * j) % points.length]])))];
}

/** compareFamilies over every setting the key is read in: the least of them — none, more, part, equal — or 'unread'. */
function compareSolutions(keyExpr, responseExpr, responseConstant, settings) {
  const order = ['none', 'more', 'part', 'equal'];
  let least = null;
  for (const assignments of settings) {
    const key = solutionFamily(keyExpr, 'C', assignments);
    const response = solutionFamily(responseExpr, responseConstant, assignments);
    if (key === null) return 'unread';
    if (response === null) return 'none';
    const relation = compareFamilies(key, response, assignments.length);
    if (relation === 'unread') continue;
    if (least === null || order.indexOf(relation) < order.indexOf(least)) least = relation;
    if (least === 'none') break;
  }
  return least ?? 'unread';
}

const solutionClose = (a, b) => Math.abs(a - b) <= SOLUTION_TOLERANCE * Math.max(1, Math.abs(a), Math.abs(b));

/** Every real zero of g that the scan brackets: a sign change between two scan values, or just inside the edge of g's domain. */
function scannedRoots(g, scale) {
  const roots = [];
  const settle = (low, high, gLow, gHigh) => {
    let [a, b, ga, gb] = [low, high, gLow, gHigh];
    for (let step = 0; step < 200; step += 1) {
      const middle = a + (b - a) / 2;
      if (middle <= a || middle >= b) break;
      const gm = g(middle);
      if (Number.isNaN(gm)) return;
      if ((gm > 0) === (ga > 0)) [a, ga] = [middle, gm]; else [b, gb] = [middle, gm];
    }
    const [root, residue] = Math.abs(ga) <= Math.abs(gb) ? [a, ga] : [b, gb];
    if (Math.abs(residue) <= SOLUTION_TOLERANCE * scale) roots.push(root);
  };
  // The last real value of g toward a scan value where it has none.
  const edge = (inside, outside) => {
    let [a, b] = [inside, outside];
    for (let step = 0; step < 80; step += 1) {
      const middle = a + (b - a) / 2;
      if (middle === a || middle === b) break;
      if (Number.isNaN(g(middle))) b = middle; else a = middle;
    }
    return a;
  };
  let previous = NaN;
  for (let k = 0; k < SOLUTION_SCAN.length; k += 1) {
    const value = g(SOLUTION_SCAN[k]);
    if (value === 0) roots.push(SOLUTION_SCAN[k]);
    if (k > 0) {
      const [low, high] = [SOLUTION_SCAN[k - 1], SOLUTION_SCAN[k]];
      if (!Number.isNaN(previous) && !Number.isNaN(value)) {
        if (previous !== 0 && value !== 0 && (previous > 0) !== (value > 0)) settle(low, high, previous, value);
      } else if (!Number.isNaN(value)) {
        const start = edge(high, low);
        const gStart = g(start);
        if (start !== high && gStart !== 0 && value !== 0 && (gStart > 0) !== (value > 0)) settle(start, high, gStart, value);
        else if (gStart === 0) roots.push(start);
      } else if (!Number.isNaN(previous)) {
        const end = edge(low, high);
        const gEnd = g(end);
        if (end !== low && gEnd !== 0 && previous !== 0 && (gEnd > 0) !== (previous > 0)) settle(low, end, previous, gEnd);
        else if (gEnd === 0) roots.push(end);
      }
    }
    previous = value;
  }
  return roots.sort((a, b) => Math.abs(a) - Math.abs(b));
}

/**
 * Is the member of `family` at the constant c one of `other`'s functions?
 * `other`'s constant is solved at the points where the member moves most
 * with c, and verified on the KEY's side's real domain: the member's when
 * `family` is the key (`keyIsMember`), else the found function's.
 */
function memberOfFamily(family, c, other, count, keyIsMember, domain = null) {
  const targets = Array.from({ length: count }, (_, i) => family.at(i, c));
  const nudged = c + 1e-3 * Math.max(1, Math.abs(c));
  const real = targets.map((_, i) => i).filter((i) => !Number.isNaN(targets[i]) && (domain === null || domain[i]));
  const moved = (i) => { const value = family.at(i, nudged); return Number.isNaN(value) ? 0 : Math.abs(value - targets[i]) / Math.max(Math.abs(targets[i]), 1e-9); };
  const movement = new Map(real.map((i) => [i, moved(i)]));
  // The three points that move most, then two from further down the order:
  // a pole of `other` in its constant can sit beside the root at one point
  // (`\frac{C}{1-Cx^{2}}` for the key `\frac{1}{C-x^{2}}`), not at them all.
  const ordered = [...real].sort((a, b) => movement.get(b) - movement.get(a));
  const starts = [...new Set([0, 1, 2, Math.floor(ordered.length / 3), Math.floor((2 * ordered.length) / 3)])]
    .filter((rank) => rank < ordered.length).map((rank) => ordered[rank]);
  for (const start of starts) {
    const target = targets[start];
    const roots = scannedRoots((value) => other.at(start, value) - target, Math.max(1, Math.abs(target)));
    for (const root of roots.slice(0, 200)) {
      let agreed = 0;
      let holds = true;
      for (let i = 0; i < count && holds; i += 1) {
        const found = other.at(i, root);
        if (keyIsMember ? Number.isNaN(targets[i]) : Number.isNaN(found)) continue;
        if (Number.isNaN(found) || Number.isNaN(targets[i]) || !solutionClose(found, targets[i])) holds = false;
        else agreed += 1;
      }
      if (holds && agreed >= SOLUTION_POINTS_REQUIRED) return true;
    }
  }
  return false;
}

/** The sampled constants at which a family is real at enough points (of `domain`, when given) to be compared. */
const usableConstants = (family, count, domain = null) => SOLUTION_CONSTANTS.filter((c) => {
  let real = 0;
  for (let i = 0; i < count; i += 1) if ((domain === null || domain[i]) && !Number.isNaN(family.at(i, c))) real += 1;
  return real >= SOLUTION_POINTS_REQUIRED;
});

/**
 * Two one-parameter families compared: 'equal', 'part' (the response gives
 * some of the key's functions and not all), 'more' (all of them, and others),
 * 'none', or 'unread' when the key is real for too few sampled constants.
 */
function compareFamilies(key, response, count) {
  const keyConstants = usableConstants(key, count);
  if (keyConstants.length < SOLUTION_CONSTANTS_REQUIRED) return 'unread';
  let matched = 0;
  for (let k = 0; k < keyConstants.length; k += 1) {
    if (memberOfFamily(key, keyConstants[k], response, count, true)) matched += 1;
    else if (matched > 0) return 'part';
    // Six constants of both signs and no match: the rest are not read.
    if (matched === 0 && k >= 5) return 'none';
  }
  if (matched === 0) return 'none';
  if (matched < keyConstants.length) return 'part';
  // The converse is read where the key's family lives: `\sin(\ln(Ct))` with
  // C < 0 is a function of t < 0, where the key `\sin(\ln t+C)` has none.
  const domain = Array.from({ length: count }, (_, i) => keyConstants.some((c) => !Number.isNaN(key.at(i, c))));
  for (const c of usableConstants(response, count, domain)) {
    if (!memberOfFamily(response, c, key, count, false, domain)) return 'more';
  }
  return 'equal';
}

/**
 * A general-solution key's { text, expr, variables, independent, constants },
 * or null when the key is neither one expression holding `C` nor one holding
 * two numbered constants of one letter (`c_1`, `c_2`; `a_0`, `a_1`).
 */
const NUMBERED_CONSTANT = /^([a-zA-Z])_(\d+)$/;
function readSolutionKey(answerRaw) {
  const text = solutionBody(constantText(answerRaw));
  if (text === null) return null;
  const lettered = symbolLetters(text).includes('C');
  let expr;
  try { expr = parseLatex(readFunctionNotation(text)); } catch { return null; }
  if (!expr.isValid) return null;
  let constants;
  if (lettered && expr.unknowns.includes('C')) constants = ['C'];
  else {
    // Two numbered constants of one letter, and no other symbol of that letter.
    const groups = new Map();
    for (const name of expr.unknowns) {
      const numbered = NUMBERED_CONSTANT.exec(name);
      if (numbered) groups.set(numbered[1], [...(groups.get(numbered[1]) ?? []), name]);
    }
    const pairs = [...groups.entries()].filter(([, names]) => names.length === 2);
    if (pairs.length !== 1 || [...groups.values()].some((names) => names.length > 2)) return null;
    const [letter, names] = pairs[0];
    if (expr.unknowns.some((name) => !names.includes(name) && name.replace(/_.*$/, '').toLowerCase() === letter.toLowerCase())) return null;
    constants = [...names].sort((a, b) => Number(a.slice(2)) - Number(b.slice(2)));
  }
  const variables = expr.unknowns.filter((name) => !constants.includes(name));
  const label = /^[a-zA-Z](?:_\{p+\})?\(\s*([a-zA-Z])\s*\)\s*=/.exec(constantText(answerRaw));
  const independent = [label?.[1], 'x', 't'].find((name) => variables.includes(name)) ?? null;
  return { text, expr, variables, independent, constants };
}

/* ---------------------------------------------------------------------------
 * General solutions with TWO arbitrary constants (Calculus Volume 3 chapter
 * 7, December 23, 2026)
 *
 * A second-order linear equation is keyed `c_{1}e^{5x}+c_{2}e^{-2x}`,
 * `e^{-x/2}(c_{1}\cos\frac{\sqrt{3}x}{2}+c_{2}\sin\frac{\sqrt{3}x}{2})`,
 * `c_{1}\cos x+c_{2}\sin x+x\sin x`: two numbered constants of one letter,
 * and the key AFFINE in them — y_p + k1·y_1 + k2·y_2 with y_1, y_2
 * independent over the sample points (solutionKeyProblem refuses any other).
 * What is compared is the two-parameter family, as a set of functions of
 * the independent variable where the key is real:
 *
 * - every sampled member of the response's family must be one of the key's:
 *   its two coordinates (k1, k2) are solved at two sample points and
 *   verified at all the others. One that is not: `incorrect` (a wrong
 *   family, or a wider one). This direction is linear algebra, whatever the
 *   response;
 * - three or more constants on members of the key's family: `form`
 *   (`several`);
 * - two constants. The coordinates are a map (a, b) → (k1, k2). Where that
 *   map is affine — the response is affine in its constants; tested on the
 *   samples, not assumed — its rank decides: 2 is the whole family
 *   (`equal`), 1 a proper part (`(c_1+c_2)e^{5x}`), 0 a constant that
 *   cancels (`incorrect`, as with one constant). Where it is not affine
 *   (`c_1e^{x}\cos(3x-c_2)`, `c_1^{2}e^{5x}+c_2e^{-2x}`): rank below 2 at
 *   every sample is a proper part; else each of eight sampled members of
 *   the key is looked for by a two-unknown Newton solve from the nearest
 *   points of a grid of starts, and verified at every sample point. All
 *   found: `equal`. Some: a proper part (`part`). None: `unmatched` — a
 *   `form` verdict whose sentence says the grader could not match the
 *   writing, never `correct` and never a claim that the answer is wrong.
 * ------------------------------------------------------------------------ */
const TWO_CONSTANT_SAMPLES = [[1.3, -0.7], [-2.1, 0.4], [0.85, 2.9], [-0.6, -1.7], [3.4, 1.1], [-4.6, 6.3], [0.3, -3.2], [2.2, 0.15]];
const TWO_CONSTANT_EXTRA = [0.9, -1.2, 2.6, -0.35, 1.9, -2.8, 0.55, 4.1];
const TWO_CONSTANT_GRID = [0, 0.1, 0.3, 0.5, 1, 1.5, 2, 3, 5, 8, 12, 20, 50].flatMap((value) => (value === 0 ? [0] : [value, -value]));
const TWO_CONSTANT_STARTS = 16;

/**
 * A two-constant key in one setting: its particular part and its two
 * solutions at every sample point where all three are real, and the pairs of
 * points its coordinates are solved at. 'unread' (an operation not
 * computed), 'few' (real at too few points), 'not-affine', or 'dependent'.
 */
function affineSolutionKey(expr, names, assignments) {
  let value;
  try { value = realFunction(expr.json); } catch { return 'unread'; }
  const at = (i, a, b) => {
    const env = assignments[i];
    env[names[0]] = a;
    env[names[1]] = b;
    const result = value(env);
    return Number.isFinite(result) ? result : NaN;
  };
  const points = [];
  for (let i = 0; i < assignments.length; i += 1) {
    const p = at(i, 0, 0);
    const u = at(i, 1, 0) - p;
    const v = at(i, 0, 1) - p;
    if (Number.isFinite(p) && Number.isFinite(u) && Number.isFinite(v)) points.push({ i, p, u, v });
  }
  if (points.length < SOLUTION_POINTS_REQUIRED + 2) return 'few';
  for (const [a, b] of TWO_CONSTANT_SAMPLES.slice(0, 4)) {
    if (points.some(({ i, p, u, v }) => !solutionClose(at(i, a, b), p + a * u + b * v))) return 'not-affine';
  }
  // The pairs of points where the coordinates are best read. A value there
  // is known to one part in 1e16 of its largest term, so each point's row
  // (u, v) is taken against the largest of |p|, |u|, |v|, and the pair
  // scored by the determinant of its two rows: 1 where each point reads one
  // coordinate alone. (`e^{5x}` and `e^{-2x}` at two positive points are
  // independent, and the second coordinate is lost in the first's size
  // there.) The solutions are dependent where the determinant, against its
  // own two products, is nothing at every pair.
  const scored = [];
  let independent = false;
  for (let m = 0; m < points.length; m += 1) {
    for (let n = m + 1; n < points.length; n += 1) {
      const [first, second] = [points[m].u * points[n].v, points[n].u * points[m].v];
      const size = Math.abs(first) + Math.abs(second);
      if (!(size > 0) || !Number.isFinite(size)) continue;
      if (Math.abs(first - second) > 1e-6 * size) independent = true;
      const rows = [points[m], points[n]].map(({ p, u, v }) => Math.max(Math.abs(p), Math.abs(u), Math.abs(v)));
      scored.push([Math.abs(first - second) / (rows[0] * rows[1]), m, n]);
    }
  }
  if (!independent) return 'dependent';
  scored.sort((a, b) => b[0] - a[0]);
  const pairs = scored.slice(0, 4).map(([, m, n]) => [points[m], points[n]]);
  const key = { points, pairs, at };
  // The coordinates of a function given by its values at the pair's points.
  key.solve = ([first, second], targetFirst, targetSecond) => {
    const det = first.u * second.v - second.u * first.v;
    const [r1, r2] = [targetFirst - first.p, targetSecond - second.p];
    return [(r1 * second.v - r2 * first.v) / det, (first.u * r2 - second.u * r1) / det];
  };
  /** The coordinates (k1, k2) of the function `target(i)` in the key's family, or null when it is not one of its members. */
  key.member = (target) => {
    const values = points.map(({ i }) => target(i));
    if (values.some((entry) => !Number.isFinite(entry))) return null;
    for (const pair of pairs) {
      const [k1, k2] = key.solve(pair, values[points.indexOf(pair[0])], values[points.indexOf(pair[1])]);
      if (Number.isFinite(k1) && Number.isFinite(k2)
        && points.every(({ p, u, v }, n) => solutionClose(p + k1 * u + k2 * v, values[n]))) return [k1, k2];
    }
    return null;
  };
  return key;
}

/** Two families compared in one setting: 'equal', 'part', 'several', 'unmatched', or 'none'. */
function compareTwoConstantFamilies(key, responseExpr, names, assignments) {
  let value;
  try { value = realFunction(responseExpr.json); } catch { return 'none'; }
  const at = (i, constants) => {
    const env = assignments[i];
    names.forEach((name, j) => { env[name] = constants[j]; });
    const result = value(env);
    return Number.isFinite(result) ? result : NaN;
  };
  const sample = ([a, b], s) => [a, b, ...names.slice(2).map((_, j) => TWO_CONSTANT_EXTRA[(s + 3 * j) % TWO_CONSTANT_EXTRA.length])];
  const coordinates = (constants) => key.member((i) => at(i, constants));
  // Every sampled member of the response is a member of the key's family.
  const read = [];
  for (const [s, pair] of TWO_CONSTANT_SAMPLES.entries()) {
    const constants = sample(pair, s);
    // A member that is real at none of the key's points says nothing (`\sqrt{c_1}` below zero).
    if (key.points.every(({ i }) => Number.isNaN(at(i, constants)))) continue;
    const found = coordinates(constants);
    if (found === null) return 'none';
    read.push([constants, found]);
  }
  if (read.length < SOLUTION_CONSTANTS_REQUIRED) return 'none';
  const size = Math.max(1, ...read.flatMap(([, found]) => found.map(Math.abs)));
  const near = (a, b, tolerance = 1e-7) => Math.abs(a - b) <= tolerance * size;
  if (read.every(([, found]) => near(found[0], read[0][1][0]) && near(found[1], read[0][1][1]))) return 'none';
  if (names.length > 2) return 'several';
  // Two columns that are not parallel: their determinant against their lengths.
  const rankTwo = (first, second) => {
    const lengths = Math.hypot(first[0], first[1]) * Math.hypot(second[0], second[1]);
    return lengths > 0 && Math.abs(first[0] * second[1] - second[0] * first[1]) > 1e-6 * lengths;
  };
  // Affine in its constants: the rank of the map decides.
  const origin = coordinates([0, 0]);
  const [east, north] = [coordinates([1, 0]), coordinates([0, 1])];
  if (origin && east && north) {
    const columns = [[east[0] - origin[0], east[1] - origin[1]], [north[0] - origin[0], north[1] - origin[1]]];
    const affine = read.every(([[a, b], found]) => near(found[0], origin[0] + a * columns[0][0] + b * columns[1][0])
      && near(found[1], origin[1] + a * columns[0][1] + b * columns[1][1]));
    if (affine) return rankTwo(columns[0], columns[1]) ? 'equal' : 'part';
  }
  // Not affine. The map's coordinates at the first pair of points, unverified, for the search.
  const [first, second] = key.pairs[0];
  const map = (a, b) => key.solve(key.pairs[0], at(first.i, [a, b]), at(second.i, [a, b]));
  const jacobian = (a, b) => {
    const [ha, hb] = [1e-5 * Math.max(1, Math.abs(a)), 1e-5 * Math.max(1, Math.abs(b))];
    const [ap, am, bp, bm] = [map(a + ha, b), map(a - ha, b), map(a, b + hb), map(a, b - hb)];
    return [[(ap[0] - am[0]) / (2 * ha), (ap[1] - am[1]) / (2 * ha)], [(bp[0] - bm[0]) / (2 * hb), (bp[1] - bm[1]) / (2 * hb)]];
  };
  const full = read.some(([[a, b]]) => {
    const [da, db] = jacobian(a, b);
    return [...da, ...db].every(Number.isFinite) && rankTwo(da, db);
  });
  if (!full) return 'part';
  const grid = [];
  for (const a of TWO_CONSTANT_GRID) {
    for (const b of TWO_CONSTANT_GRID) {
      const [k1, k2] = map(a, b);
      if (Number.isFinite(k1) && Number.isFinite(k2)) grid.push([a, b, k1, k2]);
    }
  }
  const reaches = ([t1, t2]) => {
    const scale = Math.max(1, Math.abs(t1), Math.abs(t2));
    const starts = grid.map(([a, b, k1, k2]) => [Math.hypot(k1 - t1, k2 - t2), a, b]).sort((x, y) => x[0] - y[0]).slice(0, TWO_CONSTANT_STARTS);
    for (const [, startA, startB] of starts) {
      let [a, b] = [startA, startB];
      let [k1, k2] = map(a, b);
      let miss = Math.hypot(k1 - t1, k2 - t2);
      for (let step = 0; step < 60 && miss > 1e-13 * scale; step += 1) {
        const [da, db] = jacobian(a, b);
        const det = da[0] * db[1] - db[0] * da[1];
        if (!Number.isFinite(det) || det === 0) break;
        const [r1, r2] = [t1 - k1, t2 - k2];
        const [moveA, moveB] = [(r1 * db[1] - r2 * db[0]) / det, (da[0] * r2 - da[1] * r1) / det];
        // A damped step: halved until the miss falls.
        let taken = false;
        for (let damp = 1; damp > 1e-4; damp /= 2) {
          const [nextA, nextB] = [a + damp * moveA, b + damp * moveB];
          const [n1, n2] = map(nextA, nextB);
          const nextMiss = Math.hypot(n1 - t1, n2 - t2);
          if (Number.isFinite(nextMiss) && nextMiss < miss) { [a, b, k1, k2, miss, taken] = [nextA, nextB, n1, n2, nextMiss, true]; break; }
        }
        if (!taken) break;
      }
      if (miss <= 1e-8 * scale && key.points.every(({ i, p, u, v }) => solutionClose(at(i, [a, b]), p + t1 * u + t2 * v))) return true;
    }
    return false;
  };
  const reached = TWO_CONSTANT_SAMPLES.filter(reaches).length;
  if (reached === TWO_CONSTANT_SAMPLES.length) return 'equal';
  return reached > 0 ? 'part' : 'unmatched';
}

/** compareTwoConstantFamilies over every setting the key is read in: the least of them, or 'unread'. */
function compareTwoConstantSolutions(keyExpr, keyNames, responseExpr, responseNames, settings) {
  const order = ['none', 'unmatched', 'part', 'several', 'equal'];
  let least = null;
  for (const assignments of settings) {
    const key = affineSolutionKey(keyExpr, keyNames, assignments);
    if (key === 'unread') return 'unread';
    if (typeof key === 'string') continue;
    const relation = compareTwoConstantFamilies(key, responseExpr, responseNames, assignments);
    if (least === null || order.indexOf(relation) < order.indexOf(least)) least = relation;
    if (least === 'none') break;
  }
  return least ?? 'unread';
}

/** A constant's name as the page prints it: `c_1`, `c_{12}`. */
const constantLatex = (name) => name.replace(/_(.{2,})$/, '_{$1}');
/** `c_1` and `C_1` are one name: the key's letter in either case. */
const constantNameKey = (name) => name.replace(/^[a-zA-Z]/, (letter) => letter.toLowerCase());

/** The two-constant reading of a response already past its label: { verdict, reason?, names? }. */
function twoConstantVerdict(graded, key) {
  const names = key.constants.map(constantLatex);
  // A subscript the caret never left — `c_{1e^{5x}}` — is no constant's name.
  if (/_\s*\{(?:[^{}]|\{[^{}]*\})*[\\^+\-=(]/.test(graded)) return { verdict: 'invalid' };
  // `D` and `N` are the engine's own functions, and a learner's second
  // constant after `C` or `M`: read here as the letters they are.
  const lettered = key.variables.some((name) => /^[DN]/.test(name)) ? graded
    : graded.replace(/(?<!\\[a-zA-Z]*|[_^]\{?)([DN])(?!\s*_)/g, (_, letter) => (letter === 'D' ? '\\mathrm{D}' : 'N_{9}'));
  let responseExpr;
  try { responseExpr = parseLatex(readFunctionNotation(lettered)); } catch { return { verdict: 'invalid' }; }
  if (!responseExpr.isValid) return { verdict: 'invalid' };
  const constants = responseExpr.unknowns.filter((name) => !key.variables.includes(name));
  if (constants.length < 2) return { verdict: 'form', reason: constants.length === 0 ? 'none-of-two' : 'one-of-two', names };
  const positiveOnly = !realVariables && (radicalOverSymbol(key.expr) || radicalOverSymbol(responseExpr));
  const relation = compareTwoConstantSolutions(key.expr, key.constants, responseExpr, constants, solutionAssignments(key.variables, key.independent, positiveOnly));
  if (relation === 'part') return { verdict: 'form', reason: 'part-of-two', names };
  if (relation === 'unmatched') return { verdict: 'form', reason: 'unmatched', names };
  if (relation === 'several') return { verdict: 'form', reason: 'more-than-two', names };
  if (relation !== 'equal') return { verdict: 'incorrect' };
  const wanted = key.constants.map(constantNameKey);
  return constants.map(constantNameKey).every((name) => wanted.includes(name)) ? { verdict: 'correct' } : { verdict: 'form', reason: 'other-two', names };
}

/**
 * The general-solution reading of a response: { verdict, reason? }, or null
 * when the item declares no `general-solution` or its key holds no `C` (the
 * lint refuses that key).
 */
function solutionVerdict(studentRaw, answerRaw, options = {}) {
  if (!GENERAL_SOLUTION_FORM.test(String(options.form ?? '')) || answerRaw == null) return null;
  const key = readSolutionKey(answerRaw);
  if (key === null) return null;
  const written = constantText(studentRaw);
  if (!written) return { verdict: 'empty' };
  if (written.includes('\\placeholder')) return { verdict: 'invalid' };
  const graded = solutionBody(written);
  if (graded === null) return { verdict: 'incorrect' };
  if (INTEGRAL_RE.test(graded)) return { verdict: 'form', reason: 'integral' };
  if (key.constants.length === 2) {
    const read = twoConstantVerdict(graded, key);
    if (read.verdict === 'correct') return read;
    // `c1e^{3x}+c2xe^{3x}`: both constants are there, typed without their
    // subscripts, and "this answer has one" was untrue of it.
    const lowered = numeralsLowered(graded, answerRaw);
    return lowered && twoConstantVerdict(lowered.text, key).verdict === 'correct' ? { verdict: 'form', reason: 'subscripts', subscripts: lowered.names } : read;
  }
  let responseExpr;
  try { responseExpr = parseLatex(readFunctionNotation(graded)); } catch { return { verdict: 'invalid' }; }
  if (!responseExpr.isValid) return { verdict: 'invalid' };
  const constants = responseExpr.unknowns.filter((name) => !key.variables.includes(name));
  if (constants.length === 0) return { verdict: 'form', reason: 'missing' };
  if (constants.length > 1) {
    return constants.every((name) => /^(?:[A-Z]|c)(?:_.+)?$/.test(name)) ? { verdict: 'form', reason: 'several' } : { verdict: 'incorrect' };
  }
  const positiveOnly = !realVariables && (radicalOverSymbol(key.expr) || radicalOverSymbol(responseExpr));
  const relation = compareSolutions(key.expr, responseExpr, constants[0], solutionAssignments(key.variables, key.independent, positiveOnly));
  if (relation === 'part') return { verdict: 'form', reason: 'part' };
  if (relation !== 'equal') return { verdict: 'incorrect' };
  return constants[0] === 'C' || constants[0] === 'c' ? { verdict: 'correct' } : { verdict: 'form', reason: 'other' };
}

export const SOLUTION_MISSING_FEEDBACK = 'A general solution holds one arbitrary constant, C — this answer has none.';
export const SOLUTION_OTHER_FEEDBACK = 'That general solution is right — now write its arbitrary constant as C.';
export const SOLUTION_SEVERAL_FEEDBACK = 'A general solution here holds one arbitrary constant — write it as C, once.';
export const SOLUTION_PART_FEEDBACK = 'This gives only some of the solutions — write the constant so that every solution is included.';
/**
 * The sentences of a two-constant key (twoConstantVerdict's reasons), worded
 * from the key's own names, `c_1` and `c_2`. `unmatched` claims nothing the
 * grader did not show: it found none of the key's sampled solutions in a
 * writing that is not a sum of constant multiples, and says so.
 */
export function twoConstantFeedback(reason, names) {
  const [first, second] = names.map(printedName);
  if (reason === 'none-of-two') return `A general solution here holds two arbitrary constants, ${first} and ${second} — this answer has none.`;
  if (reason === 'one-of-two') return `A general solution here holds two arbitrary constants, ${first} and ${second} — this answer has one.`;
  if (reason === 'more-than-two') return `A general solution here holds two arbitrary constants, ${first} and ${second} — this answer has more.`;
  if (reason === 'other-two') return `That general solution is right — now write its arbitrary constants as ${first} and ${second}.`;
  if (reason === 'part-of-two') return 'This gives only some of the solutions — write the constants so that every solution is included.';
  if (reason === 'unmatched') return `The grader could not match this writing to the general solution. Write it as a sum in which ${first} and ${second} each multiply one solution.`;
  return '';
}
function solutionFeedback(solution) {
  if (solution.reason === 'subscripts') return subscriptFeedback(solution.subscripts);
  if (solution.names) return twoConstantFeedback(solution.reason, solution.names);
  if (solution.reason === 'missing') return SOLUTION_MISSING_FEEDBACK;
  if (solution.reason === 'other') return SOLUTION_OTHER_FEEDBACK;
  if (solution.reason === 'several') return SOLUTION_SEVERAL_FEEDBACK;
  if (solution.reason === 'part') return SOLUTION_PART_FEEDBACK;
  if (solution.reason === 'integral') return UNEVALUATED_INTEGRAL_FEEDBACK;
  return '';
}

const GENERAL_SOLUTION_PROBLEM = 'a `general-solution` key is one expression that holds the arbitrary constant `C`, anywhere in it (`Ce^{3x}-\\frac{2}{3}`, `\\frac{1}{C-x^{2}}`), or two numbered constants of one letter, each multiplying one solution (`c_{1}e^{5x}+c_{2}e^{-2x}`), and `general-solution` is declared alone';

/**
 * Why a `general-solution` item's key cannot be graded as one, or null (the
 * lint reports it). `variables: 'real'` reads the key by a calculus book's
 * rule, as the page will.
 */
export function solutionKeyProblem(answerRaw, spec, { mode, variables } = {}) {
  const { tokens } = parseAnswerForm(spec);
  if (!tokens.includes('general-solution')) return null;
  if (tokens.length > 1) return `${GENERAL_SOLUTION_PROBLEM} — this item declares ${tokens.filter((token) => token !== 'general-solution').map((token) => `\`${token}\``).join(', ')} beside it`;
  if (mode === 'unordered') return `${GENERAL_SOLUTION_PROBLEM} — this item is an unordered list`;
  const text = solutionBody(constantText(answerRaw));
  if (text === null) return `${GENERAL_SOLUTION_PROBLEM} — this key is an equation; key the solution itself, \`y=…\` at most`;
  if (splitTopLevelCommas(text).length > 1) return `${GENERAL_SOLUTION_PROBLEM} — this key is a list`;
  const letters = symbolLetters(text);
  const paired = INTEGRAL_RE.test(text) ? null : readSolutionKey(answerRaw);
  const twoConstants = paired?.constants.length === 2;
  if (!twoConstants) {
    if (!letters.includes('C') && INTEGRAL_RE.test(text) && /[a-zA-Z]\s*_/.test(text)) return `${GENERAL_SOLUTION_PROBLEM} — this key leaves an integral standing`;
    if (!letters.includes('C')) return `${GENERAL_SOLUTION_PROBLEM} — this key holds no \`C\`, and no two numbered constants of one letter`;
    if (INTEGRAL_RE.test(text)) return `${GENERAL_SOLUTION_PROBLEM} — this key leaves an integral standing`;
    if (/(?<!\\[a-zA-Z]*)[Cc]\s*_/.test(text) || letters.includes('c')) {
      return `${GENERAL_SOLUTION_PROBLEM} — this key holds more than one constant (a numbered \`C\` that is not one of two, or \`c\` beside \`C\`)`;
    }
  }
  if (INTEGRAL_RE.test(text)) return `${GENERAL_SOLUTION_PROBLEM} — this key leaves an integral standing`;
  const key = paired ?? readSolutionKey(answerRaw);
  if (key === null) return `${GENERAL_SOLUTION_PROBLEM} — this key is not an expression the grader reads`;
  if (key.variables.length === 0) return `${GENERAL_SOLUTION_PROBLEM} — this key has no variable`;
  const outermost = gradingDepth === 0;
  if (outermost) realVariables = variables === 'real';
  try {
    const settings = solutionAssignments(key.variables, key.independent, !realVariables && radicalOverSymbol(key.expr));
    if (twoConstants) {
      const [first, second] = key.constants.map(constantLatex);
      const read = settings.map((assignments) => affineSolutionKey(key.expr, key.constants, assignments));
      if (read.includes('unread')) return `${GENERAL_SOLUTION_PROBLEM} — this key holds an operation the family reading does not compute`;
      if (read.includes('not-affine')) return `${GENERAL_SOLUTION_PROBLEM} — this key is not a sum in which $${first}$ and $${second}$ each multiply one solution (it is not affine in its two constants)`;
      if (read.includes('dependent')) return `${GENERAL_SOLUTION_PROBLEM} — the two solutions this key's $${first}$ and $${second}$ multiply are dependent, so it holds one arbitrary constant, not two`;
      if (read.every((entry) => entry === 'few')) return `${GENERAL_SOLUTION_PROBLEM} — this key is real at too few sample points to be compared`;
      if (compareTwoConstantSolutions(key.expr, key.constants, key.expr, key.constants, settings) !== 'equal') return `${GENERAL_SOLUTION_PROBLEM} — the grader cannot match this key's family against itself, so no response would be right`;
      return null;
    }
    if (solutionFamily(key.expr, 'C', settings[0]) === null) return `${GENERAL_SOLUTION_PROBLEM} — this key holds an operation the family reading does not compute`;
    const read = settings.map((assignments) => [solutionFamily(key.expr, 'C', assignments), assignments.length])
      .map(([family, count]) => [family, count, usableConstants(family, count)]).filter(([, , constants]) => constants.length >= SOLUTION_CONSTANTS_REQUIRED);
    if (read.length === 0) return `${GENERAL_SOLUTION_PROBLEM} — this key is real at too few sample points for too many values of C to be compared`;
    const moves = read.some(([family, count, constants]) => Array.from({ length: count }, (_, i) => i).some((i) => constants.some((c) => !Number.isNaN(family.at(i, c))
      && !Number.isNaN(family.at(i, constants[0])) && !solutionClose(family.at(i, c), family.at(i, constants[0])))));
    if (!moves) return `${GENERAL_SOLUTION_PROBLEM} — this key does not change with its C`;
    if (compareSolutions(key.expr, key.expr, 'C', settings) !== 'equal') return `${GENERAL_SOLUTION_PROBLEM} — the grader cannot match this key's family against itself, so no response would be right`;
  } finally {
    if (outermost) realVariables = false;
  }
  return null;
}

/**
 * The sentence a `general-solution` item's stem ends with, from its key:
 * "Enter the general solution as an expression in $x$ with the arbitrary
 * constant $C.$", or "… with the arbitrary constants $c_1$ and $c_2.$" on a
 * key with two (calculus.md ruling 107). Returns { variable, constants,
 * clause, sentence, holds(question) }, or null when the item declares no
 * `general-solution` or its key is not one. `holds` reads `c_{1}` as `c_1`,
 * and lets the stem name a parameter beside the variable ("in $x$ and $a$").
 */
export function solutionPin(answerRaw, spec) {
  if (!parseAnswerForm(spec).tokens.includes('general-solution') || answerRaw == null) return null;
  const key = readSolutionKey(answerRaw);
  if (key === null) return null;
  const names = key.constants.map(constantLatex);
  const clause = names.length === 2 ? `with the arbitrary constants $${names[0]}$ and $${names[1]}.$` : 'with the arbitrary constant $C.$';
  const opening = `Enter the general solution as an expression in $${key.independent ?? 'x'}$`;
  const plain = (text) => String(text ?? '').replace(/_\{(\w)\}/g, '_$1').replace(/\s+/g, ' ');
  return {
    variable: key.independent,
    constants: names,
    clause,
    sentence: `${opening} ${clause}`,
    // The opening words vary with what is asked (the solutions of a
    // boundary-value problem, a closed form, every power series solution:
    // calculus.md rulings 312, 324, 325); the variable and the constants
    // are what the grader holds a response to, so those are what is read.
    holds: (question) => plain(question).includes(plain(clause)) && (key.independent === null || plain(question).includes(`as an expression in $${key.independent}$`)),
  };
}

/* ---------------------------------------------------------------------------
 * A number is asked for, and the response still holds a letter
 *
 * Calculus Volume 1 4.8's Checkpoint 4.42 asks $\lim_{x\to0^+}x^{1/\ln x}$
 * and is keyed `e`; the stem's function typed without its limit,
 * `x^{1/\ln(x)}`, is e wherever it is defined and graded `correct`
 * (December 14, 2026). And the hint's formula `\frac{1}{2\pi r^2}` against
 * 4.1's key `\frac{1}{72\pi}` is the right working, not yet a number.
 *
 * When the KEY is one finite number — digits, π, e, radicals, logarithms and
 * trigonometric functions of numbers; no free letter, no list, point,
 * interval, inequality or equation — and what the response writes after its
 * label holds a free variable, the verdict is `form`, whatever the
 * response's value: the answer is a number, and the engine is never asked
 * whether an expression in a letter equals it. Left as they were: a numeral
 * with a unit (`5\text{ cm}`, `5 m`: `unit` or `incorrect` by its number), a
 * list, an equation or inequality other than a label (`2x=10`), and every
 * item graded as a measured quantity, a graph reading, or a charge.
 * ------------------------------------------------------------------------ */
export const VECTOR_LETTER_FEEDBACK = 'That still has a letter in it — the answer is a vector, and each of its components is a number.';
export const NUMBER_KEY_FEEDBACK = 'That still has a letter in it — the answer is a number. Evaluate it and enter the number.';
const NUMBER_KEY_EXEMPT_FORM = /(?:^|\s)(?:sig-figs:|decimal-places:|last-digit:|reading:|stem-value|drawn|charge|differential|plus-constant|general-solution)/;
/** The value of a key that is one finite number, or null (the paragraph above says which keys). */
function numberKeyValue(answerRaw, options = {}) {
  if (answerRaw == null) return null;
  if (options.mode === 'unordered' || options.unordered === true) return null;
  if (NUMBER_KEY_EXEMPT_FORM.test(String(options.form ?? ''))) return null;
  const keyText = String(answerRaw);
  // Nor a key that is itself a writing with a bound letter — "write the sum
  // in summation notation" keyed `\sum_{n=1}^{5}\frac{1}{n^3}`.
  if (/\\(?:text|textrm|mathrm|operatorname|ce|sum|prod|int|lim)(?![a-zA-Z])/.test(keyText)) return null;
  if (splitTopLevelCommas(keyText).length !== 1 || tupleKeyMembers(keyText) !== null || boundNumbers(keyText) !== null) return null;
  // A key that writes a letter is no number key, whatever it evaluates to
  // (`\\frac{x+1}{x+1}`); a function label before `=` is not the key's writing.
  let keyWriting;
  try { keyWriting = readFunctionNotation(preprocess(bracketsAsParentheses(keyText))); } catch { return null; }
  if (symbolLetters(keyWriting).length > 0) return null;
  const key = parseValid(bracketsAsParentheses(keyText));
  if (key === null || key.unknowns.length !== 0 || key.operator === 'Equal' || orderedContainer(key) !== null) return null;
  let keyValue;
  try { keyValue = key.N(); } catch { return null; }
  return Number.isFinite(keyValue.re) && Number.isFinite(keyValue.im ?? 0) ? keyValue : null;
}

function letterAgainstNumberKey(studentRaw, answerRaw, options = {}) {
  if (studentRaw == null || numberKeyValue(answerRaw, options) === null) return false;
  const unlabelled = String(studentRaw)
    .replace(APPROX_PREFIX, (match, label) => (label ? `${label}=` : ''))
    .replace(CURRENCY_PREFIX, '$1');
  let written = preprocess(bracketsAsParentheses(unlabelled));
  if (!written || written.includes('\\placeholder')) return false;
  if (splitTopLevelCommas(written).length !== 1) return false;
  // A numeral with its unit keeps its own verdicts.
  if (UNIT_TAIL.test(written) || FRACTION_UNIT_TAIL.test(unlabelled.trim())) return false;
  const measured = readMeasuredWriting(unlabelled, { alongLine: false });
  if (measured.numeral) return false;
  const numeral = readNumeral(bareLatex(unlabelled));
  if (numeral !== null && (numeral.rest.trim() === '' || MEASURED_UNIT_TAIL.test(numeral.rest.trim()))) return false;
  if (/^[+-]?\s*(?:\d+\s*)?\\[tdc]?frac\s*(?:\{\s*\d+\s*\}|\d)\s*(?:\{\s*\d+\s*\}|\d)\s*[A-Za-z]$/.test(written)) return false;
  written = readFunctionNotation(readExpressionLabel(readLabelChain(written, answerRaw), answerRaw))
    .replace(LEADING_VARIABLE_LABEL, '').replace(TRAILING_VARIABLE_LABEL, '');
  if (!written || splitAtTopLevel(written, /^=/).length > 1 || splitAtTopLevel(written, ORDER_RELATION).length > 1) return false;
  let response;
  try { response = parseLatex(written); } catch { return false; }
  return response.isValid && response.unknowns.length > 0;
}

/* ---------------------------------------------------------------------------
 * A number key that holds an inverse trigonometric function
 *
 * Physics 1 §2.3 keys a direction angle `-\arctan(2)`, and its stem asks for
 * "an exact expression with an inverse tangent". The hint's own ratio,
 * `\tan^{-1}(E_y/E_x)`, was told "the answer is a number. Evaluate it and
 * enter the number", and the learner who obeyed typed −63.4 and got a bare
 * "Not quite" (December 24, 2026). Such a key is an exact expression: the
 * letter sentence asks for the letters' values and leaves the function
 * standing, naming it only where the response already writes one, and a
 * decimal that is the key's value is `form`, asked for the exact expression.
 * ------------------------------------------------------------------------ */
const INVERSE_TRIG = /\\arc(?:sin|cos|tan|sec|csc|cot)(?![a-zA-Z])|\\(?:sin|cos|tan|sec|csc|cot)\s*\^\s*\{\s*-\s*1\s*\}/;
export const EXACT_KEY_LETTER_FEEDBACK = 'That still has a letter in it — work it out until no letter is left, and leave the answer as an exact expression.';
export const INVERSE_TRIG_LETTER_FEEDBACK = 'That still has a letter in it — put in the value of each letter, and keep the inverse trigonometric function in the answer.';
export const EXACT_EXPRESSION_FEEDBACK = 'That value is right — now enter it as an exact expression, not as a decimal.';
const letterFeedback = (studentRaw, answerRaw) => {
  if (!INVERSE_TRIG.test(String(answerRaw ?? ''))) return NUMBER_KEY_FEEDBACK;
  return INVERSE_TRIG.test(String(studentRaw ?? '')) ? INVERSE_TRIG_LETTER_FEEDBACK : EXACT_KEY_LETTER_FEEDBACK;
};

/**
 * Whether the response is a decimal of three figures or more that rounds
 * from such a key: read in radians, or in degrees where it carries the
 * degree mark or the question speaks of degrees (a key in radians only is
 * not 63.4). Two figures can be a guess, and stay `incorrect`.
 */
function decimalOfInverseTrigKey(studentRaw, answerRaw, options = {}) {
  if (!INVERSE_TRIG.test(String(answerRaw ?? ''))) return false;
  const typed = bareLatex(String(studentRaw ?? '').replace(APPROX_PREFIX, (match, label) => (label ? `${label}=` : '')))
    .replace(LEADING_VARIABLE_LABEL, '').trim();
  const numeral = readNumeral(typed);
  if (numeral === null || !/\./.test(numeral.written) || numeral.sigMin < 3) return false;
  const marked = /^(?:°|\^\s*(?:\{\s*\\circ\s*\}|\\circ))$/.test(numeral.rest.trim());
  if (!marked && numeral.rest.trim() !== '') return false;
  const value = numberKeyValue(answerRaw, options);
  if (value === null || Math.abs(value.im ?? 0) > 1e-12) return false;
  const size = Number(numeral.mantissa) * 10 ** numeral.exponent * (numeral.negative ? -1 : 1);
  const rounds = (exact) => Math.abs(size - exact) <= 0.5 * 10 ** numeral.exponent * (1 + 1e-9);
  const inDegrees = marked || options.degrees === true || /\^\s*\{?\s*\\circ|°|\bdegrees?\b/i.test(String(options.question ?? ''));
  return (!marked && rounds(value.re)) || (inDegrees && rounds(value.re * 180 / Math.PI));
}

/* ---------------------------------------------------------------------------
 * Every grading starts from the engine as a fresh page has it
 *
 * The engine declares a symbol in its global scope the first time an
 * expression boxes it, and keeps the type it infers there: once `f'(x)` was
 * read, `f` and `g` stayed functions and `x` a finite real, and three correct
 * writings graded after `3f'(x)-2g'(x)` and `3f(x)-2g(x)` turned `incorrect`
 * (`270x^4+39(x+1)^{-2}` against `270x^{4}+\frac{39}{(x+1)^{2}}`; Calculus
 * Volume 1 3.3 check, December 14, 2026). A learner grades item after item
 * on one page, so a verdict may not depend on what was graded before it.
 * Before and after each outermost checkAnswer, every global declaration the
 * gradings added is removed, and the parse cache, whose boxes are bound to
 * those declarations, is emptied with them. What a fresh page holds is
 * recorded once, when this module loads. It used to be recorded at the first
 * grading, so whatever the engine had read before that was kept for good:
 * after a form check of `V(x,y)=\pi x^2y`, `V` stayed a function and
 * `\frac{V}{HW}` graded `invalid` against `\frac{V}{WH}` (Calculus Volume 3
 * chapter 4, December 22, 2026).
 * ------------------------------------------------------------------------ */
const pageBindings = new Set(ce.context?.lexicalScope?.bindings?.keys() ?? []);
const pageUnsetSymbols = [];
const pageLibrary = [];
for (let scope = ce.context?.lexicalScope?.parent; scope; scope = scope.parent) {
  for (const [name, binding] of scope.bindings ?? []) {
    pageLibrary.push([binding, binding.operator, binding.value]);
    const definition = binding.value;
    if (/^[a-zA-Z]$/.test(name) && definition && definition._value === undefined && definition._isConstant === false) {
      pageUnsetSymbols.push([definition, { type: definition._type, inferredType: definition.inferredType }]);
    }
  }
}
let gradingDepth = 0;
function forgetGradedSymbols() {
  const bindings = ce.context?.lexicalScope?.bindings;
  if (!(bindings instanceof Map)) return;
  let removed = false;
  for (const name of [...bindings.keys()]) {
    if (!pageBindings.has(name)) {
      bindings.delete(name);
      removed = true;
    }
  }
  // The engine's own unit letters — m, s, J, A, C, K, F, W — are declared
  // in its system scope with no value, and are variables to a learner. The
  // compile fallback of `isEqual` (reached by a key in `f'(x)` and `g(x)`)
  // assigns its sample points to them and leaves the last one there: after
  // `…+C` was graded against 3.3's quotient-rule key, C was the number −385
  // on about every other run, and `20000+C` stopped being a response with a
  // letter in it. A general antiderivative is written with that C on every
  // item of 4.10 and chapter 5, so each is put back as the fresh page had it
  // (December 14, 2026). The type the engine infers for one of them stays
  // too: once `A^{-1}` had made `A` a number, `\det(A)=…` was `invalid`
  // (Precalculus 9.8, December 23, 2026).
  for (const [definition, fresh] of pageUnsetSymbols) {
    if (definition._value !== undefined || definition._type !== fresh.type || definition.inferredType !== fresh.inferredType) {
      definition._value = undefined;
      definition._type = fresh.type;
      definition.inferredType = fresh.inferredType;
      removed = true;
    }
  }
  // The same fallback assigns to an OPERATOR it lists among the unknowns, and
  // the engine then replaces the operator's definition with the number. After
  // the response `\sum m_iy_i,` was graded against a point key, `Add` was
  // 370.35 for the rest of the page, and `28x - (-12x)` against `40x` gave
  // `form` or `incorrect` from one call to the next. Every library definition
  // is put back as the module loaded it (Calculus Volume 3 chapter 4,
  // December 23, 2026).
  for (const [binding, operator, value] of pageLibrary) {
    if (binding.operator === operator && binding.value === value) continue;
    if (operator === undefined) delete binding.operator;
    else binding.operator = operator;
    if (value === undefined) delete binding.value;
    else binding.value = value;
    removed = true;
  }
  if (removed) parseCache.clear();
}

/* ---------------------------------------------------------------------------
 * Vectors
 *
 * Calculus Volume 3 keys a vector on nearly every page, and the engine reads
 * neither writing of one: `\langle 3,-4\rangle` parsed invalid as a key and
 * as a response, and `3i-4j` is a complex number to it (December 22, 2026).
 * A vector is graded here, before any other reading, per component:
 *
 * - The component form is ONE bracketed list of two or more members, the
 *   whole answer after a label (`\mathbf{u}=`, `\vec{u}=`, `\overrightarrow{PQ}=`,
 *   `\mathbf{r}(t)=`, `u=`, `\langle u,v\rangle=`): `\langle a,b\rangle`, `\left\langle…\right\rangle`,
 *   `\left<…\right>`, the unicode brackets, and the `<3,-4>` a learner types —
 *   MathLive emits the two keys as themselves. `2<x<5` and `x<3` are not one
 *   bracketed list and stay inequalities.
 * - A key in brackets is a vector; so is any key under `component-form` or
 *   `unit-vector-form`, which is how `3i-4j+2k` is declared one. Every other
 *   key grades as it did: Precalculus §8.8's bare `ai+bj` keys are untouched.
 * - A vector key takes both writings, the bracketed list and the combination
 *   of i, j, k (`\mathbf{i}`, `\hat{\imath}`, `\hat{i}`, `\vec{i}`), a missing
 *   basis vector reading as a zero component. `component-form` holds the
 *   response to the brackets and `unit-vector-form` to i, j, k; the other
 *   writing with the right components is `form`.
 * - The dimension is part of the answer: a two-component key never equals a
 *   three-component response, `\langle 3,-4\rangle` against `3i-4j+0k` included.
 * - Parentheses are a point: `(3,-4)` for a vector key, and a bracketed list
 *   for a point key, are `form` when every component matches.
 * - No vector arithmetic but one scalar multiple of one vector. A sum or
 *   difference of bracketed lists is `incorrect` — "compute 2u−v" must not be
 *   passable by retyping it — and a combination of i, j, k left inside
 *   parentheses (`2(4i-3j)-(2i-j)`) is `form`; scalars times or over ONE
 *   vector (`\frac{3i-4j}{5}`, `\frac{1}{\sqrt{4t^2+5}}\langle2t,2,1\rangle`:
 *   scaledParts, scaledFormHolds) and any order of the terms are the vector
 *   itself.
 * - Every other token on the key is a per-component form, as on a tuple: a
 *   bracketed response is held to it member by member, and so are the
 *   coefficients of an i, j, k response to a bracketed key. An i, j, k key
 *   keeps the whole-writing reading it had (`expanded no-like-terms`).
 * ------------------------------------------------------------------------ */
const VECTOR_FORM_TOKENS = new Set(['component-form', 'unit-vector-form']);
const ZERO_VECTOR = /^\s*\\(?:mathbf|boldsymbol|bm|vec|overrightarrow|textbf)\s*(?:\{\s*(?:\\(?:mathbf|boldsymbol|bm)\s*)?\{?\s*0\s*\}?\s*\}|0)\s*$/;
const VECTOR_MARK = /\\[lr]ang(?:le)?(?![a-zA-Z])|[\u27E8\u27E9\u3008\u3009\u2329\u232A<>]|\\[lg]t(?![a-zA-Z])/;
const VECTOR_LABEL = /^(?:\\(?:mathbf|boldsymbol|bm|vec|overrightarrow|overline|text|textbf|mathrm|hat)\s*(?:\{(?:[^{}]|\{[^{}]*\})*\}|[A-Za-z])|[A-Za-z])(?:_(?:\{[^{}]*\}|[A-Za-z0-9]))?(?:'|\^\{?\\prime\}?)*(?:\(\s*[A-Za-z0-9]{1,2}\s*\))?\s*=(?!=)/;
// The vector named by its components, `\langle u,v\rangle=` or `\langle f_x,f_y\rangle=`:
// bare letters only, so a list with a number or a sum in it is no label. The
// names are compared with nothing (Calculus Volume 3 §4.6, December 22, 2026).
const VECTOR_NAME = String.raw`\s*(?:[A-Za-z]|\\[a-zA-Z]+)(?:_(?:\{\s*[A-Za-z0-9]+\s*\}|[A-Za-z0-9]))?(?:'|\^\{?\\prime\}?)*\s*`;
const VECTOR_NAME_LIST_LABEL = new RegExp(String.raw`^[\u27E8<]${VECTOR_NAME}(?:,${VECTOR_NAME})+[\u27E9>]\s*=(?!=)`);
export const VECTOR_FEEDBACK = Object.freeze({
  point: 'Those components are right — now write it as a vector, in angle brackets or with i, j, k. Parentheses name a point.',
  'point-key': 'Those coordinates are right — now write it as a point, in parentheses. Angle brackets name a vector.',
  'point-key-basis': 'Those coordinates are right — now write it as a point, in parentheses. Unit vectors name a vector.',
  'component-form': 'That vector is right — now write it in component form, its components listed between angle brackets.',
  'unit-vector-form': 'That vector is right — now write it in terms of the standard unit vectors i, j, k.',
  combination: 'That vector is right — now finish it: multiply out the parentheses and combine, so each standard unit vector is written once.',
  component: 'Each component has the right value — now finish each one.',
  scaled: 'That vector is right — now finish it: work the number outside it into each component.',
  grouping: 'Between angle brackets a comma separates two components, so this reads as a vector with too many of them. Type a large number without a comma: 1500, not 1,500.',
  scalar: 'That is a number, and the answer is a vector — write it in component form, between angle brackets, or with i, j, k.',
  'scalar-component-form': 'That is a number, and the answer is a vector — write it in component form, its components listed between angle brackets.',
  'scalar-unit-vector-form': 'That is a number, and the answer is a vector — write it in terms of the standard unit vectors i, j, k.',
});

/**
 * How a response or key is written, past its label: `bracket` (one bracketed
 * list, with its `members`), `arithmetic` (brackets, but not one list),
 * `point` (one parenthesized list), or `other`.
 */
function vectorWriting(raw) {
  let text = String(raw ?? '')
    .replace(/\\(?:left|right)(?![a-zA-Z])\s*/g, '')
    .replace(/\\lang(?:le)?(?![a-zA-Z])\s*|[\u27E8\u3008\u2329]/g, '\u27E8')
    .replace(/\\rang(?:le)?(?![a-zA-Z])\s*|[\u27E9\u3009\u232A]/g, '\u27E9')
    .replace(/\\[lg]t(?![a-zA-Z])\s*/g, (mark) => (mark[1] === 'l' ? '<' : '>'))
    .replace(/\\(?:[,;:! ]|q?quad(?![a-zA-Z]))/g, ' ')
    .trim();
  const label = VECTOR_LABEL.exec(text) ?? VECTOR_NAME_LIST_LABEL.exec(text);
  if (label && !text.slice(label[0].length).includes('=')) text = text.slice(label[0].length).trim();
  else {
    // A compound label — `a+b=`, `2a=`, `PQ=`, `u\times v=`, `\text{proj}_u v=`,
    // `(r\cdot p)q=` — names what was computed: one `=`, and a left side
    // that is no vector itself (no bracket, no i, j, k term of its own; the
    // i of `divF=` is a letter of its name).
    const sides = text.split('=');
    if (sides.length === 2 && sides[0].trim() && sides[1].trim() && !/[\u27E8\u27E9<>]/.test(sides[0])
      && (basisTokens(basisLetters(sides[0]), ['i', 'j', 'k']).length === 0 || isDerivativeLabel(labelHead(sides[0])))) text = sides[1].trim();
  }
  // Parentheses around one bracketed list, or around it as a numerator
  // (`(<-x,-y>)/sqrt…` as the field has it), group it and change nothing.
  const list = (piece) => bracketMembers((piece.trim().startsWith('(') ? wholeGroup(piece) : null)?.trim() ?? piece);
  const members = list(text);
  if (members !== null) return { kind: 'bracket', members, text };
  // Scalars times or over ONE bracketed list are that vector, each member
  // read as the product it was typed as (`\frac{1}{\sqrt2}\langle1,1\rangle`,
  // `10\frac{\langle7,-1,3\rangle}{\sqrt{59}}`, `\frac{1}{\sqrt{4t^2+5}}\langle2t,2,1\rangle`);
  // a value form on the key reads the scalar and the list apart (scaledFormHolds).
  const scaled = scaledParts(text, list, []);
  if (scaled !== null) {
    return { kind: 'bracket', scaled: true, members: Object.values(scaled.parts), split: { scalars: scaled.scalars, inner: Object.values(scaled.inner) }, text };
  }
  if (/[\u27E8\u27E9]/.test(text)) return { kind: 'arithmetic', text };
  if (text.startsWith('(') && text.endsWith(')')) {
    const members = delimitedMembers(text);
    if (members !== null) return { kind: 'point', members, text };
  }
  return { kind: 'other', text };
}

/** The members of ONE bracketed list of two or more, `⟨a,b⟩` or `<a,b>` (already normalized), or null. */
function bracketMembers(text) {
  const inner = text.slice(1, -1);
  const angled = text.startsWith('\u27E8') && text.endsWith('\u27E9') && !/[\u27E8\u27E9]/.test(inner);
  const typed = text.startsWith('<') && text.endsWith('>') && !/[<>\u27E8\u27E9]|\\(?:le|ge|leq|geq|ne|neq)(?![a-zA-Z])/.test(inner);
  if (text.length < 2 || !(angled || typed)) return null;
  const members = splitTopLevelCommas(inner);
  return members.length >= 2 ? members : null;
}

/**
 * One vector with scalars multiplied onto it or dividing it — `S\,v`,
 * `\frac{v}{S}`, and those nested (`10\cdot\frac{1}{\sqrt{59}}v`,
 * `10\frac{v}{\sqrt{59}}`) — as `{ parts, inner, scalars }`: each part written
 * as the product it was typed as, the vector's own parts, and the scalars
 * (a divisor as `\frac{1}{S}`); null for anything else. A scalar is a number
 * (isNumericScalar) or ONE term in the item's letters that names none of
 * `letters`, the standard unit vectors here (isLetterScalar); under a bar,
 * which groups it, a sum too (`\frac{\langle x,y\rangle}{x^2+y^2}`, December 23, 2026):
 * `\frac{1}{\sqrt{4t^2+5}}`, `e^{-5t}`, `t`. Calculus Volume 3 Chapter 3 prints
 * every unit tangent and normal vector so (December 22, 2026). `base(piece,
 * bare)` reads the vector itself into its parts, `bare` inside a fraction's
 * numerator.
 */
function scaledParts(raw, base, letters, depth = 0) {
  const text = raw.trim();
  if (depth > 4) return null;
  const isScalar = (piece) => isNumericScalar(piece) || isLetterScalar(piece, letters);
  const each = (parts, wrap) => Object.fromEntries(Object.entries(parts).map(([name, value]) => [name, wrap(value)]));
  const read = (piece, bare) => {
    const own = base(piece, bare);
    return own ? { parts: own, inner: own, scalars: [] } : null;
  };
  const fraction = wholeFraction(text) ?? slashedGroup(text);
  if (fraction && (isScalar(fraction.under) || isLetterScalar(fraction.under, letters, true))) {
    const inner = read(fraction.over.trim(), true) ?? scaledParts(fraction.over, base, letters, depth + 1);
    return inner && {
      parts: each(inner.parts, (value) => `\\frac{1}{${fraction.under}}\\cdot\\left(${value}\\right)`),
      inner: inner.inner,
      scalars: [`\\frac{1}{${fraction.under}}`, ...inner.scalars],
    };
  }
  for (const start of text.matchAll(/[\u27E8<(\[]|\\[dt]?frac(?![a-zA-Z])/g)) {
    if (start.index === 0) continue;
    const prefix = text.slice(0, start.index).replace(/\s*(?:\\cdot|\\times|\*)\s*$/, '').trim();
    const sign = /^[+-]$/.test(prefix);
    if (!sign && !isScalar(prefix)) continue;
    const rest = text.slice(start.index);
    const inner = read(rest, false) ?? (rest.startsWith('\\') || slashedGroup(rest) ? scaledParts(rest, base, letters, depth + 1) : null);
    if (!inner) continue;
    const factor = sign ? `${prefix}1` : isNumericScalar(prefix) ? prefix : `\\left(${prefix}\\right)`;
    return {
      parts: each(inner.parts, (value) => `${factor}\\cdot\\left(${value}\\right)`),
      inner: inner.inner,
      // A sign belongs to the scalar it stands before (`-\frac13\langle1,2,2\rangle`).
      scalars: sign && inner.scalars.length > 0 ? [`${prefix}${inner.scalars[0]}`, ...inner.scalars.slice(1)]
        : [sign ? `${prefix}1` : prefix, ...inner.scalars],
    };
  }
  return null;
}

/**
 * One scalar term with a letter in it, in front of a vector or under one:
 * balanced, one term (a leading sign allowed, no sum unless `sums`: a whole
 * denominator is grouped by its bar), ending in no operator
 * or function name, naming none of `letters`, and readable by the engine.
 */
const SCALAR_NAMES = /\\(?:pi|theta|alpha|beta|gamma|omega|lambda|mu|phi|varphi|rho|sigma|tau|kappa)$/;
function isLetterScalar(raw, letters, sums = false) {
  const text = String(raw ?? '').trim();
  if (!text || /[\u27E8\u27E9<>=,]/.test(text) || !/[a-zA-Z]/.test(text)) return false;
  if (/[+\-*/^_]$/.test(text) || (/\\[a-zA-Z]+$/.test(text) && !SCALAR_NAMES.test(text))) return false;
  const depth = { '{': 0, '(': 0, '[': 0 };
  const opener = { '}': '{', ')': '(', ']': '[' };
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (char === '\\') { i += 1; continue; }
    if (char in depth) depth[char] += 1;
    else if (char in opener && (depth[opener[char]] -= 1) < 0) return false;
  }
  if (Object.values(depth).some((open) => open !== 0)) return false;
  if (!sums && signedTerms(text).length !== 1) return false;
  if (letters.length > 0 && basisTokens(basisLetters(text), letters).length > 0) return false;
  try {
    return parseLatex(readFunctionNotation(preprocess(bracketsAsParentheses(text)))).isValid;
  } catch {
    return false;
  }
}

/**
 * Does a scalar-in-front writing hold a per-component form? The product as
 * typed (`\frac13\cdot2`) holds `exact` and nothing stricter; under a number's
 * form or `simplified-radical` the writing holds when every scalar and the
 * vector's own component each hold it — `\frac13\langle1,2,2\rangle` under
 * `decimal-or-fraction`, `\frac{\sqrt2}{2}(i-j)` under `simplified-radical` —
 * and distributing the scalar is all that is left to do:
 * - no scalar is a bare integer or sign — `2\langle3,-2.5\rangle` is the
 *   multiplication "compute 2u" asks for, left undone;
 * - no component would then need reducing — `\frac{6i-8j}{10}` and
 *   `\frac12\langle2,4\rangle` hide a common factor (scaledReduces).
 * Arithmetic inside the list (`2\langle1+1,3\rangle`) is refused as it is
 * with no scalar.
 * Under `sig-figs` it never holds: the scalar is a measured number and the
 * multiplication is the calculation asked. "A 0.400-kg soccer ball …
 * undergoes acceleration given by a = (3.00i + 7.00j) m/s². Find the resultant
 * force" was answered by its own two data, `0.400(3.00i+7.00j)`, each at three
 * figures (Physics 1's second Knowledge Check, December 27, 2026), where
 * `0.400(3.00)` for a number is `form`. A bare minus sign is no scalar
 * (minusDistributed).
 */
function scaledFormHolds(split, i, held) {
  if (!split || split.scalars.length === 0) return false;
  if (String(held).split(' ').some((token) => SIG_FIGS_TOKEN.test(token))) return false;
  if (split.scalars.some((scalar) => /^[+-]?\s*\d+$/.test(scalar.trim()))) return false;
  const inner = split.inner[i] ?? '0';
  return split.scalars.every((scalar) => checkFormAsGraded(scalar, held))
    && checkFormAsGraded(inner, held) && !scaledReduces(split.scalars, inner);
}

/** An integer, or a fraction over an integer, as `{ over, under }` BigInts — `over` 1n when the numerator is no integer; else null. */
function integerRatio(raw) {
  const text = String(raw ?? '').trim().replace(/^[+-]\s*/, '')
    .replace(/^(\\[dt]?frac)\s*(\d)\s*(\d)$/, '$1{$2}{$3}').replace(/^(\\[dt]?frac)\s*(\d)\s*\{/, '$1{$2}{');
  if (/^\d+$/.test(text)) return { over: BigInt(text), under: 1n };
  const fraction = wholeFraction(text);
  if (!fraction || !/^\s*\d+\s*$/.test(fraction.under)) return null;
  const top = fraction.over.trim().replace(/^[+-]\s*/, '');
  return { over: /^\d+$/.test(top) ? BigInt(top) : 1n, under: BigInt(fraction.under.trim()) };
}

/** Would the scalars times this component, multiplied out, leave a common integer factor to cancel? */
function scaledReduces(scalars, inner) {
  const factors = [...scalars, inner].map(integerRatio);
  if (factors.at(-1) === null || factors.at(-1).over === 0n) return false;
  const known = factors.filter(Boolean);
  const over = known.reduce((product, factor) => product * factor.over, 1n);
  const under = known.reduce((product, factor) => product * factor.under, 1n);
  const gcd = (a, b) => (b === 0n ? a : gcd(b, a % b));
  return under > 1n && gcd(over, under) > 1n;
}

/** One number with no letter in it: digits, a fraction, a radical, π. */
function isNumericScalar(text) {
  const bare = String(text ?? '').trim();
  if (!bare || /[\u27E8\u27E9<>=,]/.test(bare)) return false;
  if (!/\d|\\pi(?![a-zA-Z])/.test(bare)) return false;
  return !/[a-zA-Z]/.test(bare.replace(/\\(?:[tdc]?frac|sqrt|pi|cdot|times)(?![a-zA-Z])/g, ' '));
}

/** Every spelling of a standard unit vector read as its bare letter. */
function basisLetters(text) {
  const bare = (match, braced, command, letter, offset, whole) => {
    const name = (braced ?? command ?? letter).replace('\\imath', 'i').replace('\\jmath', 'j');
    return `${/[a-zA-Z]$/.test(whole.slice(0, offset)) ? ' ' : ''}${name}`;
  };
  const WRAPPED = /\\(?:hat|widehat|vec|mathbf|boldsymbol|bm|mathrm|textbf|text)\s*(?:\{\s*(\\imath|\\jmath|[ijk])\s*\}|(\\imath|\\jmath)(?![a-zA-Z])|([ijk])(?![a-zA-Z]))/g;
  let out = String(text ?? '').replace(/\u00EE|\u0131\u0302|i\u0302/g, '\\hat{i}').replace(/\u0135|\u0237\u0302|j\u0302/g, '\\hat{j}').replace(/k\u0302/g, '\\hat{k}');
  for (let pass = 0; pass < 3 && WRAPPED.test(out); pass += 1) out = out.replace(WRAPPED, bare);
  return out.replace(/(\\imath|\\jmath)(?![a-zA-Z])/g, (match, command, offset, whole) => bare(match, undefined, command, undefined, offset, whole));
}

/**
 * The standard unit vectors a writing holds: each bare `i`, `j`, `k` of
 * `letters` outside a command name, an upright group and a subscript, with
 * whether it sits inside parentheses.
 */
function basisTokens(text, letters) {
  const found = [];
  let parens = 0;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (char === '\\') {
      const command = /^\\[a-zA-Z]+/.exec(text.slice(i));
      if (!command) { i += 1; continue; }
      i += command[0].length - 1;
      if (/^\\(?:text[a-z]*|mathrm|operatorname)$/.test(command[0])) {
        const group = /^\*?\s*\{[^{}]*\}/.exec(text.slice(i + 1));
        if (group) i += group[0].length;
      }
      continue;
    }
    if (char === '_') {
      const group = /^_\s*(?:\{[^{}]*\}|.)/.exec(text.slice(i));
      if (group) i += group[0].length - 1;
      continue;
    }
    if (char === '(') parens += 1;
    else if (char === ')') parens -= 1;
    else if (letters.includes(char)) found.push({ at: i, letter: char, parenthesized: parens > 0 });
  }
  return found;
}

/**
 * A vector typed with unit vectors, its thousands commas taken out:
 * `20,000k` and `1,500i-2,000j` are `20000k` and `1500i-2000j`. The engine
 * strips a grouping comma from a scalar and leaves one inside parentheses,
 * which may part a list, so `20,000k` was `incorrect` against
 * `\langle 0,0,20000\rangle` (Physics 1 §2.4, December 24, 2026). A sum of
 * unit vectors holds no list, so a comma that groups digits by three is
 * grouping there, in parentheses too — but only when every comma of the
 * writing is one. A bracketed list is returned as typed: `<20,000,0>` may be
 * two components or three, and nothing here guesses.
 */
const GROUPED_COEFFICIENT = /(?<![\d.,}])\d{1,3}(?:(?:,|\{,\})\d{3})+(?![\d,]|\{,\})/g;
function coefficientCommasRead(raw, letters) {
  if (!raw.includes(',') || VECTOR_MARK.test(raw) || basisTokens(basisLetters(raw), letters).length === 0) return raw;
  const read = raw.replace(GROUPED_COEFFICIENT, (number) => number.replace(/[{},]/g, ''));
  return read.replace(/\\,/g, '').includes(',') ? raw : read;
}

/** The writing with each standard unit vector replaced by a number. */
function basisSubstituted(text, tokens, values) {
  let out = '';
  let from = 0;
  for (const { at, letter } of tokens) {
    out += text.slice(from, at);
    const before = out.trimEnd();
    const after = text.slice(at + 1).trimStart();
    const leads = before === '' || /(?:[+\-({[=,*]|\\cdot|\\times)$/.test(before);
    const trails = /^(?:[0-9a-zA-Z(.]|\\(?!cdot|times)[a-zA-Z])/.test(after);
    out += `${leads ? '' : '\\cdot '}${values[letter]}${trails ? '\\cdot ' : ''}`;
    from = at + 1;
  }
  return out + text.slice(from);
}

/** Do two writings parse to the same value? Nothing else is asked of either. */
function sameValue(left, right) {
  try {
    const a = parseLatex(readFunctionNotation(preprocess(bracketsAsParentheses(left))));
    const b = parseLatex(readFunctionNotation(preprocess(bracketsAsParentheses(right))));
    return a.isValid && b.isValid && equivalentAllowingVariableEquation(a, b);
  } catch {
    return false;
  }
}

/** `\frac{N}{D}` as the whole writing: its two halves, or null. */
function wholeFraction(text) {
  const head = /^\\[dt]?frac\s*\{/.exec(text);
  if (!head) return null;
  const close = (open) => {
    let depth = 0;
    for (let i = open; i < text.length; i += 1) {
      if (text[i] === '\\') { i += 1; continue; }
      if (text[i] === '{') depth += 1;
      else if (text[i] === '}') { depth -= 1; if (depth === 0) return i; }
    }
    return -1;
  };
  const top = close(head[0].length - 1);
  if (top < 0) return null;
  const rest = /^\s*\{/.exec(text.slice(top + 1));
  if (!rest) return null;
  const open = top + rest[0].length;
  const bottom = close(open);
  if (bottom !== text.length - 1) return null;
  return { over: text.slice(head[0].length, top), under: text.slice(open + 1, bottom) };
}

/** One group, `(…)` or a bracketed list, over one number, letter, root or group after a flat slash, `(xi+yj)/3`: the two halves, or null. */
function slashedGroup(text) {
  const parts = /^([\u27E8<(][\s\S]*[\u27E9>)])\s*\/\s*(\d+(?:\.\d+)?|[a-zA-Z]|\\sqrt\s*(?:\d|\{[\s\S]*\})|\([\s\S]*\))$/.exec(text);
  if (!parts || (parts[1][0] === '(' ? wholeGroup(parts[1]) === null : bracketMembers(parts[1]) === null)) return null;
  if (parts[2][0] === '(' && wholeGroup(parts[2]) === null) return null;
  const root = /^\\sqrt\s*\{/.exec(parts[2]);
  if (root && groupEnd(parts[2], root[0].length - 1, '{}') !== parts[2].length - 1) return null;
  return { over: parts[1], under: parts[2] };
}

/** splitTopLevelTerms, each term keeping the minus sign it was split at. */
function signedTerms(text) {
  const terms = [];
  let depth = 0;
  let term = '';
  for (const char of text) {
    if (char === '{' || char === '(' || char === '[') depth += 1;
    else if (char === '}' || char === ')' || char === ']') depth -= 1;
    if (depth === 0 && (char === '+' || char === '-') && term.trim() && !/^[+-]$/.test(term.trim())) {
      terms.push(term);
      term = char === '-' ? '-' : '';
      continue;
    }
    term += char;
  }
  terms.push(term);
  return terms.map((part) => part.trim()).filter(Boolean);
}

/** The coefficient each term of `a i+b j+c k` writes, one term per letter, or null. */
function basisCoefficients(text, letters) {
  const coefficients = {};
  for (const term of signedTerms(text)) {
    const tokens = basisTokens(term, letters);
    if (tokens.length !== 1 || tokens[0].parenthesized || tokens[0].letter in coefficients) return null;
    const { at, letter } = tokens[0];
    const before = term.slice(0, at).replace(/(?:\\cdot|\\times|\*)\s*$/, '');
    const after = term.slice(at + 1).replace(/^\s*(?:\\cdot|\\times|\*)/, '');
    const alone = /(?:^|[+\-{])\s*$/.test(before) && /^\s*(?:$|\})/.test(after);
    // A number in parentheses after a minus, `(-5.0)i-(3.0)j`, is that number
    // with its sign: `-(3.0)` is no numeral to a form that counts figures,
    // and the right vector was `form` (Physics 1's pilot, December 23, 2026).
    coefficients[letter] = `${before}${alone ? '1' : ''}${after}`.replace(/^\s*\+\s*/, '').trim()
      .replace(/^-\s*(?:\\left\s*)?\(\s*(\d+(?:\.\d*)?|\.\d+)\s*(?:\\right\s*)?\)$/, '-$1');
  }
  return coefficients;
}

/**
 * A combination of i, j, k read into components, or null when the writing
 * holds none of them. `linear` is false for anything but a combination
 * (`3i^2`, `ij`, `3i+7`); `components` are value texts, and `coefficients`
 * the written ones when each letter has one term (or one such sum is over a
 * number), else null.
 */
function basisDecomposition(raw, letters) {
  // A function's bare fraction argument ends at the fraction: `\ln\frac{\pi}{4}k`
  // is `\ln(\frac{\pi}{4})k`, where the engine ran the logarithm on through the
  // number put in for k (December 22, 2026).
  const grouped = fractionArgumentsGrouped(basisLetters(raw)).trim();
  // Parentheses around the whole combination leave nothing to multiply out.
  const whole = grouped.startsWith('(') ? wholeGroup(grouped) : null;
  const text = whole ?? grouped;
  const tokens = basisTokens(text, letters);
  if (tokens.length === 0) return null;
  const at = (i, j, k) => basisSubstituted(text, tokens, { i, j, k });
  const components = [at(1, 0, 0), at(0, 1, 0), at(0, 0, 1)];
  // A component that is zero is left out of the sum: in parentheses the engine
  // logs the error parseZeroTerms works round.
  const sum = [2, 3, 5].map((weight, i) => (sameValue(components[i], '0') ? '' : `${weight}\\left(${components[i]}\\right)`)).filter(Boolean);
  const linear = sameValue(at(0, 0, 0), '0') && sameValue(at(2, 3, 5), sum.join('+') || '0');
  let written = basisCoefficients(text, letters);
  // Scalars over or times ONE combination are that vector, each coefficient
  // read as the quotient or product it was typed as: `\frac{3i-4j}{5}`,
  // `\frac15(3i-4j)`, `10\cdot\frac{1}{\sqrt{59}}(7i-j+3k)`,
  // `\frac{1}{\sqrt{9t^4+76t^2+16}}([3t^2-4]i+10tj)`.
  let scaled = false;
  let split = null;
  if (written === null) {
    const parts = scaledParts(text, (piece, bare) => {
      const group = wholeGroup(piece);
      return group !== null ? basisCoefficients(group, letters) : bare ? basisCoefficients(piece, letters) : null;
    }, letters);
    if (parts !== null) {
      written = parts.parts;
      split = { scalars: parts.scalars, inner: ['i', 'j', 'k'].map((letter) => parts.inner[letter] ?? '0') };
      scaled = true;
    }
  }
  return {
    text,
    linear,
    components,
    coefficients: written && ['i', 'j', 'k'].map((letter) => written[letter] ?? '0'),
    hasK: tokens.some((token) => token.letter === 'k'),
    // Left unfinished: a unit vector inside parentheses (but for the one
    // scalar above), or one named more than once (`8i-6j-2i+j`).
    unfinished: !scaled && (tokens.some((token) => token.parenthesized)
      || new Set(tokens.map((token) => token.letter)).size !== tokens.length),
    scaled,
    split,
  };
}

/** `\ln\frac{a}{b}`, `\sin\frac{a}{b}`, … with the fraction argument put in parentheses. */
function fractionArgumentsGrouped(text) {
  const CALL = /\\(?:ln|log|exp|sinh|cosh|tanh|arcsin|arccos|arctan|sin|cos|tan|sec|csc|cot)\s*(?=\\[dt]?frac\s*\{)/g;
  let out = '';
  let from = 0;
  for (const call of text.matchAll(CALL)) {
    const start = call.index + call[0].length;
    if (start < from) continue;
    let i = text.indexOf('{', start);
    let groups = 0;
    let depth = 0;
    for (; i < text.length && groups < 2; i += 1) {
      if (text[i] === '\\') { i += 1; continue; }
      if (text[i] === '{') depth += 1;
      else if (text[i] === '}' && (depth -= 1) === 0) groups += 1;
      else if (depth === 0 && text[i] !== ' ') break;
    }
    if (groups < 2) continue;
    out += `${text.slice(from, start)}\\left(${text.slice(start, i)}\\right)`;
    from = i;
  }
  return out + text.slice(from);
}

/** The inside of ONE group, `(…)` or `[…]`, that is the whole piece; or null. */
function wholeGroup(piece) {
  const text = piece.trim();
  const close = { '(': ')', '[': ']' }[text[0]];
  if (!close || !text.endsWith(close)) return null;
  let depth = 0;
  for (let i = 0; i < text.length; i += 1) {
    if (text[i] === '\\') { i += 1; continue; }
    if (text[i] === '(' || text[i] === '[') depth += 1;
    else if (text[i] === ')' || text[i] === ']') { depth -= 1; if (depth === 0 && i < text.length - 1) return null; }
  }
  return depth === 0 ? text.slice(1, -1) : null;
}

/** The letters that are standard unit vectors beside this key: not one its components use as a variable. */
const basisLettersFor = (components) => ['i', 'j', 'k'].filter((letter) => !components
  .some((component) => basisTokens(basisLetters(component), [letter]).length > 0));

/**
 * A point typed with its letter (Calculus Volume 3 chapter 2, December 22,
 * 2026): against a key that is a point — one parenthesized pair or triple —
 * ONE capital letter, optionally subscripted, directly before the tuple or
 * before `=` and the tuple (`Q(0,2)`, `P_1(1,2,3)`, `Q=(0,2)`) is a label,
 * and the tuple is what is graded. `Q(0,2)` was `incorrect`, and `D(6,1)`
 * `form` with the derivative's sentence — D is the engine's derivative
 * operator — whatever its coordinates. An inverse transformation before `=`,
 * `T^{-1}=(…)`, is one too. Returns the tuple, or null: a
 * lower-case `f(2)` and every other key are read as before.
 */
const POINT_LETTER = /^\s*[A-Z](?:_(?:\{[^{}]*\}|[A-Za-z0-9]))?\s*(?:(?:\^\s*\{\s*-\s*1\s*\}\s*)?=|)\s*(?=(?:\\left\s*)?\()/;
function letteredPoint(studentRaw, answerRaw) {
  if (answerRaw == null || studentRaw == null) return null;
  const unlettered = (piece) => {
    const letter = POINT_LETTER.exec(piece);
    if (!letter) return null;
    const tuple = piece.slice(letter[0].length);
    return vectorWriting(tuple).kind === 'point' && !tuple.includes('=') ? tuple : null;
  };
  if (tupleKeyMembers(answerRaw) !== null) return unlettered(String(studentRaw));
  // A key that is a LIST of points — `(5,0,0),(0,4,0),(0,0,2)`, in order or
  // not — reads each member of the response so: `A(5,0,0),B(0,4,0),C(0,0,2)`,
  // some members lettered or all.
  const keyMembers = splitTopLevelCommas(String(answerRaw));
  if (keyMembers.length < 2 || !keyMembers.every((member) => tupleKeyMembers(member) !== null)) return null;
  const members = splitTopLevelCommas(String(studentRaw).replace(/\\(?:left|right)(?![a-zA-Z])\s*/g, ''));
  const read = members.map(unlettered);
  return read.some((member) => member !== null) ? read.map((member, i) => member ?? members[i]).join(',') : null;
}

/**
 * A probability typed with its event, `P(X\le10,Y\ge5)=\frac{11}{39}`,
 * `P[X+Y\le6]=0.45`: against a key that is one number, what follows the sign
 * after the brackets, or null. The event is compared with nothing, as no
 * label's name is. A bracket with no relation in it is an ordinary
 * application (`P(3)=…`), and a key that states a relation or an equation is
 * never read so (Calculus Volume 3 §5.2, December 23, 2026).
 */
const PROBABILITY_HEAD = /^\s*(?:P|\\Pr(?![a-zA-Z])|\\(?:mathbb|mathrm|operatorname)\s*\{\s*P\s*\})\s*(?=[([])/;
const RELATION_WRITTEN = /[=<>≤≥]|\\(?:leq?|geq?|leqslant|geqslant|lt|gt|neq?)(?![a-zA-Z])/;
function afterProbabilityLabel(studentRaw, answerRaw) {
  if (studentRaw == null || answerRaw == null || RELATION_WRITTEN.test(String(answerRaw)) || !numberKey(answerRaw)) return null;
  const text = String(studentRaw).replace(/\\(?:left|right)(?![a-zA-Z])\s*/g, '')
    .replace(/\\lbrack(?![a-zA-Z])\s*/g, '[').replace(/\\rbrack(?![a-zA-Z])/g, ']');
  const head = PROBABILITY_HEAD.exec(text);
  if (!head) return null;
  const open = head[0].length;
  const close = groupEnd(text, open, text[open] === '(' ? '()' : '[]');
  if (text[close] !== (text[open] === '(' ? ')' : ']') || !RELATION_WRITTEN.test(text.slice(open + 1, close))) return null;
  const rest = /^\s*(?:=(?=\s*(?:\\approx(?![a-zA-Z])|≈))?|(?=\\approx(?![a-zA-Z])|≈))([\s\S]+)$/.exec(text.slice(close + 1));
  return rest && rest[1].trim() && !RELATION_WRITTEN.test(rest[1]) ? rest[1].trim() : null;
}

/**
 * A list of quantities typed with their names — `I_0=121.5,I_x=24.3,I_y=97.2`,
 * `T(1,0)=(2,1),T(0,1)=(-1,2)` — against a bare ordered list. Each label names
 * its member, so the values are put in the order the question asks for:
 * the order in which its pin ("Enter $I_x,$ $I_y,$ and $I_0,$ in that order")
 * writes the names. Where the question does not hold them all, the order
 * typed is graded as it always was, and then, for one letter with the
 * subscripts x, y, z, 0, that order. A label is one letter with a subscript,
 * or one letter applied (never to itself: `x(x+2)=15` is a product), before
 * the member's only `=`; every member has one and no two are alike, and the
 * key writes no `=`. Returns the readings to grade, best first, or null
 * (Calculus Volume 3 §§5.6 and 5.7, December 23, 2026).
 */
const MEMBER_NAME = /^([a-zA-Z])(?:_[a-zA-Z0-9]+)?(?:\(([^()]*)\))?$/;
const nameText = (written) => written.replace(/\\(?:left|right|text|mathrm)(?![a-zA-Z])|\\[,;:! ]|[\s{}~]/g, '');
const AXIS_ORDER = 'xyz0';
function namedMemberReadings(studentRaw, answerRaw, options) {
  if (studentRaw == null || answerRaw == null || !String(studentRaw).includes('=') || String(answerRaw).includes('=')) return null;
  const count = splitTopLevelCommas(String(answerRaw)).length;
  if (count < 2 || commasAreAllGrouping(answerRaw)) return null;
  const members = splitTopLevelCommas(String(studentRaw)).map((member) => {
    const at = member.indexOf('=');
    const name = at > 0 ? nameText(member.slice(0, at)) : '';
    const shape = MEMBER_NAME.exec(name);
    const value = member.slice(at + 1).trim();
    if (!shape || name.length === 1 || !value || RELATION_WRITTEN.test(value) || shape[2]?.replace(/\\[a-zA-Z]+/g, ' ').includes(shape[1])) return null;
    return { name, value };
  });
  if (members.length !== count || members.includes(null) || new Set(members.map(({ name }) => name)).size !== count) return null;
  const list = (order) => order.map(({ value }) => value).join(',');
  if (options.mode === 'unordered' || options.unordered === true) return [list(members)];
  const question = String(options.question ?? '');
  const pin = nameText(question.slice(Math.max(0, question.lastIndexOf('Enter'))));
  const placed = members.map((member) => ({
    ...member,
    at: pin.search(new RegExp(`(?<![a-zA-Z\\\\])${member.name.replace(/[()^+*.]/g, '\\$&')}(?![a-zA-Z0-9(])`)),
  }));
  if (placed.every(({ at }) => at >= 0)) return [list(placed.sort((a, b) => a.at - b.at))];
  const axis = ({ name }) => AXIS_ORDER.indexOf(name.slice(2));
  const oneLetter = members.every((member) => member.name[0] === members[0].name[0] && member.name.length === 3 && axis(member) >= 0);
  return oneLetter ? [list(members), list([...members].sort((a, b) => axis(a) - axis(b)))] : [list(members)];
}

/**
 * The same list under ANY name its pin gives, a bar and `\overline` alike — `x`, `\rho`,
 * `\bar{x}`, `M_{xy}`, `I_\theta`. Single and Greek letters were read in the
 * order typed, so the right numbers under swapped names were `correct` and
 * the right pairs in another order `incorrect`; a barred or hatted name was
 * not read (Calculus Volume 3 §5.6, December 23, 2026). A name is found only
 * as a whole item of the math after "Enter", and all of them must be there;
 * otherwise null, and the list is read as it was.
 */
const ANY_NAME = new RegExp(`^(?:\\\\(?:bar|hat|tilde))?${LABEL_LETTER_BARE}(?:_(?:[a-zA-Z0-9]|${GREEK_LETTER_BARE})+)?$`);
const plainName = (written) => nameText(written).replace(/\\overline/g, '\\bar').replace(/\\widehat/g, '\\hat')
  .replace(/\\widetilde/g, '\\tilde').replace(/\\varphi/g, '\\phi');
/** The members `name=value` of a list, or null when one is not so written or two names are alike. */
function namedList(raw, shape = ANY_NAME) {
  const members = splitTopLevelCommas(String(raw)).map((member) => {
    const at = member.indexOf('=');
    const name = at > 0 ? plainName(member.slice(0, at)) : '';
    const value = member.slice(at + 1).trim();
    return shape.test(name) && value && !RELATION_WRITTEN.test(value) ? { name, value, written: member.trim() } : null;
  });
  return members.length < 2 || members.includes(null) || new Set(members.map(({ name }) => name)).size !== members.length ? null : members;
}
function pinNamedReading(studentRaw, answerRaw, options) {
  if (studentRaw == null || answerRaw == null || !String(studentRaw).includes('=') || String(answerRaw).includes('=')) return null;
  if (options.mode === 'unordered' || options.unordered === true) return null;
  const question = String(options.question ?? '');
  const from = question.lastIndexOf('Enter');
  const members = from < 0 || commasAreAllGrouping(answerRaw) ? null : namedList(studentRaw, /./);
  if (members === null || members.length !== splitTopLevelCommas(String(answerRaw)).length) return null;
  const items = [...question.slice(from).matchAll(/\$([^$]+)\$/g)]
    .flatMap(([, math]) => splitTopLevelCommas(math)).map((item) => plainName(item).replace(/[.;]$/, ''));
  const placed = members.map((member) => ({ ...member, at: items.indexOf(member.name) }));
  if (placed.some(({ at }) => at < 0)) return null;
  return placed.sort((a, b) => a.at - b.at).map(({ value }) => value).join(',');
}
/**
 * A KEY that carries its names, `M_x=81,M_y=162`: the same names typed in
 * another order are the key's own list, put in its order. Names the
 * comparison of equations cannot hold (a bar, a hat, a Greek subscript) are
 * dropped from both once they are matched. null when the names differ or
 * there is nothing to do.
 */
const EQUATION_NAME = /^[a-zA-Z](?:_[a-zA-Z0-9]+)?$/;
function keyNamedReading(studentRaw, answerRaw) {
  if (studentRaw == null || answerRaw == null || !String(answerRaw).includes('=') || !String(studentRaw).includes('=')) return null;
  const keys = namedList(answerRaw);
  const typed = keys && namedList(studentRaw);
  if (!typed || typed.length !== keys.length) return null;
  const ordered = keys.map(({ name }) => typed.find((member) => member.name === name));
  if (ordered.includes(undefined)) return null;
  const list = (members, part) => members.map((member) => member[part]).join(',');
  if (!keys.every(({ name }) => EQUATION_NAME.test(name))) return { response: list(ordered, 'value'), key: list(keys, 'value') };
  return ordered.every((member, i) => member === typed[i]) ? null : { response: list(ordered, 'written'), key: answerRaw };
}

/**
 * A pair typed for a key that lists its coordinates as equations: against
 * `u=\frac{x-2y}{3},v=\frac{x+y}{3}`, `(u,v)=(…,…)` is the two equations and
 * `T^{-1}(x,y)=(…,…)`, a transformation's name before the pair, the two
 * values in the key's order. null for every other key and response.
 */
const TRANSFORMATION_LABEL = /^\s*[A-Z]\s*(?:\^\s*\{\s*-\s*1\s*\}\s*)?(?:\(\s*[a-zA-Z]\s*(?:,\s*[a-zA-Z]\s*)+\)\s*)?=\s*(?=\()/;
function tupleForEquations(studentRaw, answerRaw) {
  if (studentRaw == null || answerRaw == null || !String(answerRaw).includes('=')) return null;
  const keys = splitTopLevelCommas(String(answerRaw));
  if (keys.length < 2 || !keys.every((member) => LABELLED_MEMBER.test(member.trim()))) return null;
  const text = String(studentRaw).replace(/\\(?:left|right)(?![a-zA-Z])\s*/g, '').trim();
  const label = TRANSFORMATION_LABEL.exec(text);
  const members = namedTuple(text) ?? (label && delimitedMembers(text.slice(label[0].length)));
  return members?.length === keys.length ? members.join(',') : null;
}

/** The key as a vector — its components and how it is written — or null when it is not one. */
function vectorKey(answerRaw, declared) {
  const writing = vectorWriting(answerRaw);
  if (writing.kind === 'bracket') {
    return { writing: 'bracket', components: writing.members, letters: basisLettersFor(writing.members), text: writing.text };
  }
  if (declared.length === 0 || writing.kind !== 'other') return null;
  const basis = basisDecomposition(writing.text, ['i', 'j', 'k']);
  if (basis === null || !basis.linear) return null;
  const all = basis.coefficients ?? basis.components;
  return { writing: 'basis', components: basis.hasK ? all : all.slice(0, 2), letters: ['i', 'j', 'k'], text: basis.text };
}

/**
 * The components of a key the grader reads as a vector, or null. Exported for
 * the content lint: a bracketed key's commas part components, not the
 * members of a list that needs an order.
 */
export function vectorKeyComponents(answerRaw, spec) {
  const { tokens, valid } = parseAnswerForm(spec);
  return vectorKey(answerRaw, valid ? tokens.filter((token) => VECTOR_FORM_TOKENS.has(token)) : [])?.components ?? null;
}

/**
 * The form one component is held to: the item's per-component form, without
 * `scientific-notation` where the key's component is a bare `0` — a zero
 * component is `0` in any notation, and `\langle 0,0,4.8\times10^{-15}\rangle`
 * refused itself (December 22, 2026). Only a vector's component is read so.
 * The measured tokens go the same way: a zero shows no significant figures,
 * so `\langle -20,0\rangle` under `sig-figs:2 last-digit:0` answered `form`
 * to itself and to every writing of it; a zero component is exact, and `0`,
 * `0.0`, and a missing unit vector are each that zero (Physics 1's pilot
 * shapes, December 23, 2026: "D = (−20 m) î").
 */
const ZERO_COMPONENT = /^\s*[+-]?0+(?:\.0*)?\s*$/;
const MEASURED_COMPONENT_TOKEN = /^(?:sig-figs:[1-9]|last-digit:[0-2]|stem-value)$/;
function componentSpec(rest, component) {
  if (rest === undefined || !ZERO_COMPONENT.test(String(component ?? ''))) return rest;
  return rest.split(' ').filter((token) => token !== 'scientific-notation' && !MEASURED_COMPONENT_TOKEN.test(token)).join(' ') || undefined;
}

/** The other tokens of a vector item's form: each a per-component form. */
const componentForm = (tokens) => tokens.filter((token) => !VECTOR_FORM_TOKENS.has(token)).join(' ') || undefined;

/**
 * A measured vector with one minus sign in front of the whole of it,
 * `-(95i+280j)` or `-<95,280>`, as the vector that sign makes, `-95i-280j`:
 * University Physics prints an opposite force so ("F₃ = −(95 î + 280 ĵ) N",
 * 5.2), and the right answer in the source's own writing was `form`, told to
 * finish a calculation that is finished (Physics 1, December 27, 2026). Only
 * where the item counts figures, only a bare sign, and only over plain
 * numbers: `2(3i-4j)`, `-1(95i+280j)`, `-((100-5)i+280j)`, and a sum with a
 * second group are returned as typed, and so is every writing of an item
 * with no `sig-figs`, whose stem may ask for the opposite of a printed vector.
 */
function minusDistributed(raw, tokens, letters) {
  if (!tokens.some((token) => SIG_FIGS_TOKEN.test(token))) return raw;
  const { text } = vectorWriting(raw);
  const sign = /^-\s*(?=[\u27E8<([])/.exec(text);
  if (!sign) return raw;
  const plain = (coefficient) => {
    const numeral = readNumeral(coefficient);
    return numeral !== null && numeral.rest.trim() === '';
  };
  const opposite = (number) => {
    const written = number.trim();
    if (/^[+-]?0+(?:\.0*)?$/.test(written)) return written;
    return /^[-\u2212]/.test(written) ? written.slice(1).trim() : `-${written.replace(/^\+\s*/, '')}`;
  };
  const rest = text.slice(sign[0].length).trim();
  const members = bracketMembers(wholeGroup(rest)?.trim() ?? rest);
  if (members !== null) return members.every(plain) ? `\\langle ${members.map(opposite).join(',')}\\rangle` : raw;
  const group = wholeGroup(basisLetters(rest));
  const coefficients = group === null ? null : basisCoefficients(group, letters);
  if (coefficients === null || !Object.values(coefficients).every(plain)) return raw;
  return Object.entries(coefficients).map(([letter, number]) => `${opposite(number)}${letter}`).join('+').replace(/\+-/g, '-');
}

/** Does an i, j, k response hold the key's per-component forms? */
function basisFormHolds(basis, key, rest) {
  if (rest === undefined) return true;
  const perCoefficient = (spec) => basis.coefficients !== null
    && key.components.every((component, i) => {
      const held = componentSpec(spec, component);
      return held === undefined || checkFormAsGraded(basis.coefficients[i], held, component)
        || scaledFormHolds(basis.split, i, held);
    });
  if (key.writing !== 'basis') return perCoefficient(rest);
  // An i, j, k key keeps the whole-writing reading of its tokens — except a
  // token whose shape is one number (`decimal`, `lowest-terms`, …), which no
  // sum of terms can have: that one reads each coefficient.
  const tokens = rest.split(' ');
  const numeric = tokens.filter(distributesOverBounds).join(' ');
  const whole = tokens.filter((token) => !distributesOverBounds(token)).join(' ');
  return (!numeric || perCoefficient(numeric)) && (!whole || checkFormAsGraded(basis.text, whole, key.text));
}

/** Does the engine read this writing? An empty or half-filled one it does not. */
function readable(written) {
  const text = String(written ?? '');
  if (!text.trim() || text.includes('\\placeholder')) return false;
  try { return parseLatex(readFunctionNotation(preprocess(bracketsAsParentheses(text)))).isValid; } catch { return false; }
}

/**
 * Is the key ONE scalar: no list, point, interval, equation or relation? A
 * bracketed vector typed for it is a wrong answer, not an unreadable one:
 * `\langle2x,2y,2z\rangle` for the divergence `2x+2y+2z` was `invalid`
 * (Calculus Volume 3 §6.5, December 23, 2026). A key in i or j, `6i-5j` with no
 * form, may be the vector itself, and is left as it was.
 */
const scalarKey = (answerRaw) => !RELATION_WRITTEN.test(String(answerRaw)) && splitTopLevelCommas(String(answerRaw)).length === 1
  && !/\\(?:in|cup|cap|text[a-z]*|mathbb|infty|emptyset|varnothing)(?![a-zA-Z])/.test(String(answerRaw))
  && basisTokens(basisLetters(String(answerRaw)), ['i', 'j']).length === 0 && readable(answerRaw);

/**
 * A unit typed after a vector, `\langle3,-4\rangle\text{ N}`,
 * `3\mathbf{i}-4\mathbf{j}\ \text{m/s}`, `<3,-4>\frac{m}{s}` as the field stacks
 * a typed `m/s`: what stands before it, or null. A unit is what it is after a
 * constant (constantWithUnit): upright words, or bare letters that spell one.
 */
const VECTOR_END = String.raw`(?:[)\]}>\u27E9\u3009\u232A]|\\rang(?:le)?(?![a-zA-Z])|\\gt(?![a-zA-Z])|(?<![\\a-zA-Z])\d*[ijk])`;
// The SI symbols a mechanics answer carries, bare as the field leaves a typed
// one: `(-5.0i-3.0j) N`, `<3,-4> m`, `-20i m`, `<3,-4> m/s^2`, `<3,-4> kg m/s`,
// `<3,-4> N\cdot s`. A vector key holds no letter but i, j, k, and the tail is
// tried only on a response already refused, so a symbol of one letter is a
// unit here where after a scalar formula it could be a variable (Physics 1's
// pilot shapes, December 23, 2026: a right vector with `m` or `N` after it
// was `incorrect`).
const SI_UNIT = String.raw`(?:(?:[kMGmcn\u00B5\u03BC]|\\mu\s*)?(?:m|s|g|N|J|W|Pa|Hz)(?![a-zA-Z]))`;
const SI_UNITS = String.raw`(?:${SI_UNIT}${POWERED}(?:\s*(?:\/|\\cdot\s*|\u00B7\s*)?\s*${SI_UNIT}${POWERED})*)`;
const VECTOR_UNIT_ONLY = new RegExp(String.raw`^(?:\s|\\[,;:! ])*(?:${ONE_UNIT}(?:\s*(?:\/|\\cdot\s*)?\s*${RATE_UNIT}${POWERED})*`
  + String.raw`|m\s*\/\s*${RATE_UNIT}${POWERED}|\\[tdc]?frac\s*\{\s*${RATE_UNIT}${POWERED}\s*\}\s*\{\s*${RATE_UNIT}${POWERED}\s*\}`
  + String.raw`|${SI_UNITS}|\\[tdc]?frac\s*\{\s*${SI_UNITS}\s*\}\s*\{\s*${SI_UNITS}\s*\})\s*$`);
const VECTOR_ENDS = new RegExp(VECTOR_END, 'g');
/**
 * Every way to part a response into a vector and a unit after it, the
 * longest vector first. More than one where the unit opens with a letter
 * that also ends a vector: the k of `<3,-4> km` and `(3i-4j)kg` is the
 * unit's, and read as a basis vector it left `m` and `g` for the unit and
 * the response `incorrect` (December 23, 2026).
 */
function vectorUnitHeads(response) {
  const heads = [];
  for (const end of response.matchAll(VECTOR_ENDS)) {
    const at = end.index + end[0].length;
    if (VECTOR_UNIT_ONLY.test(response.slice(at))) heads.push(response.slice(0, at));
  }
  return heads.reverse();
}

/**
 * A vector typed with its unit inside the parentheses of a coefficient, as
 * the source writes "(−20 m) î" — `(-20\text{m})i`, `(3 N)i-(4 N)j` — with
 * those units taken out, or null: none there, or two different ones. Each was
 * `incorrect` where the same unit after the vector is `unit` (Physics 1's
 * pilot, December 23, 2026). The same without the parentheses, the source's
 * "Δr = −6.4 km î + 9.4 km ĵ", is read by coefficientUnitsBare (Section 4.1,
 * December 24, 2026).
 */
const VECTOR_GROUP = /(\\left\s*)?\(([^()]*)\)/g;
function vectorUnitsInside(response) {
  const units = new Set();
  const bare = response.replace(VECTOR_GROUP, (group, left, inside, index) => {
    const body = left ? inside.replace(/\\right\s*$/, '') : inside;
    for (const end of body.matchAll(/[\d}]/g)) {
      const at = end.index + 1;
      if (!VECTOR_UNIT_ONLY.test(body.slice(at)) || !readable(body.slice(0, at))) continue;
      units.add(body.slice(at).replace(/\\(?:text|mathrm|operatorname)(?![a-zA-Z])|\\[,;:! ]|[\s{}]/g, ''));
      // An unsigned number after a sign or at the start needs no parentheses:
      // `(-5.0cm)i-(3.0cm)j` is `(-5.0)i-3.0j`.
      const head = body.slice(0, at).trim();
      return /^[\d.]+$/.test(head) && /(?:^|[+-])\s*$/.test(response.slice(0, index)) ? head : `(${head})`;
    }
    return group;
  });
  const read = coefficientUnitsBare(bare, units);
  return units.size === 1 ? read : null;
}

/**
 * The terms of a sum of unit vectors with the unit between a coefficient and
 * its unit vector taken out, and added to `units`: `-6.4 km i`,
 * `-6.4\text{ km}\,\hat{i}`, and `-\frac{6.4m}{s}i`, as the field stacks a
 * typed solidus. A term is read only where all of it between its number and
 * its last letter is a unit, so `3ti` and `6.4k` stay as typed.
 */
const SWEPT_COEFFICIENT = /^(\s*[+-]?\s*)\\[tdc]?frac\s*\{\s*([+-]?\s*(?:\d+(?:\.\d*)?|\.\d+))\s*([^{}\d][^{}]*|\\(?:text|mathrm|operatorname)\s*\{[^{}]*\})\s*\}\s*\{((?:[^{}]|\{[^{}]*\})*)\}/;
function coefficientUnitsBare(response, units) {
  if (VECTOR_MARK.test(response)) return response;
  const text = basisLetters(response);
  const ends = basisTokens(text, ['i', 'j', 'k']).filter((token) => !token.parenthesized && /^\s*(?:[+-]|$)/.test(text.slice(token.at + 1)));
  let from = 0;
  let out = '';
  for (const end of ends) {
    const term = text.slice(from, end.at).replace(SWEPT_COEFFICIENT, (match, sign, number, over, under) => `${sign}${number} ${over}/${under}`);
    let kept = term;
    for (const digit of term.matchAll(/[\d}]/g)) {
      const at = digit.index + 1;
      const unit = term.slice(at).replace(/(?:\s|\\[,;:! ])+$/, '');
      if (!VECTOR_UNIT_ONLY.test(unit) || !readable(term.slice(0, at))) continue;
      units.add(unit.replace(/\\(?:text|mathrm|operatorname)(?![a-zA-Z])|\\[,;:! ]|[\s{}]/g, ''));
      kept = term.slice(0, at);
      break;
    }
    out += `${kept}${end.letter}`;
    from = end.at + 1;
  }
  return out + text.slice(from);
}

/**
 * The verdict on a response to a vector key, or on a bracketed list typed
 * for a point key, as `{ verdict, reason? }`; null when the item is neither
 * and grades as before. A right vector with a unit after it is `unit`, as a
 * right number is; it was `incorrect` (Calculus Volume 3 §6.1, December 23,
 * 2026). The writing is graded as typed first, so a letter the key has is
 * never taken for a unit.
 */
function vectorVerdict(studentRaw, answerRaw, options = {}) {
  const graded = unitlessVectorVerdict(studentRaw, answerRaw, options);
  if (graded === null || (graded.verdict !== 'incorrect' && graded.verdict !== 'invalid')) return graded;
  const { tokens, valid } = parseAnswerForm(options.form);
  if (vectorKey(answerRaw, valid ? tokens.filter((token) => VECTOR_FORM_TOKENS.has(token)) : []) === null) return graded;
  const heads = vectorUnitHeads(String(studentRaw ?? ''));
  const verdicts = heads.map((head) => unitlessVectorVerdict(head, answerRaw, options));
  const inside = vectorUnitsInside(String(studentRaw ?? ''));
  const without = inside === null ? null : unitlessVectorVerdict(inside, answerRaw, options);
  if (without?.verdict === 'correct') return { verdict: 'unit' };
  if (without?.verdict === 'form') return without;
  // `20 N` for `\langle 0,20\rangle` is one number too, its unit after it,
  // and gets the sentence a bare `20` gets (Physics 1 Section 9.2, Problem
  // 31, December 28, 2026). A letter of the key or of the question is no unit.
  // Read under `sig-figs` alone: `5\text{ N}` for the force `\langle3,-4\rangle`
  // of a Calculus item, its size, stays `incorrect` as it was ruled.
  const number = tokens.some((token) => SIG_FIGS_TOKEN.test(token)) ? measuredNumberAlone(studentRaw, answerRaw, options.question) : null;
  if (number !== null) return unitlessVectorVerdict(number, answerRaw, options);
  // An unrounded vector with its unit, `(1050i)kg m/s`, stacked by the field as
  // `\frac{(1050i)kgm}{s}`: rounded it is `unit` by expressionWithUnit, and
  // unrounded it was `incorrect`, the k of `kg` read as a unit vector or the
  // stack not read at all (Physics 1's Chapter 9 Review, Problem 86, December
  // 28, 2026).
  if (tokens.some((token) => SIG_FIGS_TOKEN.test(token))) {
    const unrounded = stackedUnitHeads(String(studentRaw ?? '')).map((head) => unitlessVectorVerdict(head, answerRaw, options)).find((read) => read?.verdict === 'form');
    if (unrounded) return unrounded;
  }
  if (!verdicts[0]) return graded;
  if (verdicts.some((bare) => bare?.verdict === 'correct')) return { verdict: 'unit' };
  const bare = verdicts[0];
  return bare.verdict === 'form' || vectorWriting(heads[0]).kind === 'bracket' ? bare : graded;
}

/** The vectors a response may be with a unit after it that is stacked, or that the field swept into a numerator with the vector. */
function stackedUnitHeads(response) {
  const swept = sweptUnit(response.trim());
  const splits = [...unitSplits(response), ...(swept !== null && /^$|=\s*$/.test(swept.prefix) ? unitSplits(swept.numerator) : [])];
  return splits.map(([expression]) => expression).filter((expression) => /[ijk>)}]\s*$|\\rangle\s*$/.test(expression));
}

/**
 * Why a measured vector is `incorrect`, where every component is right but for
 * one kind of slip: `near`, some a unit or two off and the rest right, or
 * `sign`, every size right and some sign not; else null. A component's own
 * item gives these two sentences, and a vector gave none: `0.70i-1.3j` for
 * `\langle 0.71,-1.3\rangle` was a bare "Not quite" (Physics 1's Chapter 9
 * Review, Problem 108, December 28, 2026). The sentence does not say which
 * component. A unit after the vector or in its coefficients is taken out; a
 * vector with a scalar in front, or in parentheses, is not read.
 */
function vectorMiss(studentRaw, answerRaw, { form } = {}) {
  const { tokens, valid } = parseAnswerForm(form);
  if (!valid || !tokens.some((token) => SIG_FIGS_TOKEN.test(token))) return null;
  const key = vectorKey(answerRaw, tokens.filter((token) => VECTOR_FORM_TOKENS.has(token)));
  if (key === null) return null;
  const raw = String(studentRaw ?? '');
  const rest = componentForm(tokens);
  for (const head of [raw, vectorUnitsInside(raw), ...vectorUnitHeads(raw), ...stackedUnitHeads(raw)]) {
    if (head === null) continue;
    const typed = vectorWriting(minusDistributed(coefficientCommasRead(head, key.letters), tokens, key.letters));
    if (typed.scaled || (typed.kind !== 'bracket' && typed.kind !== 'other')) continue;
    const basis = typed.kind === 'other' ? basisDecomposition(typed.text, key.letters) : null;
    if (basis?.hasK && key.components.length !== 3) continue;
    const members = typed.kind === 'bracket' ? typed.members : basis?.coefficients;
    if (!members || (typed.kind === 'bracket' && members.length !== key.components.length)) continue;
    const slips = key.components.map((component, i) => {
      const member = String(members[i] ?? '0').trim() || '0';
      if (ZERO_COMPONENT.test(component)) return ZERO_COMPONENT.test(member) ? '' : 'other';
      const read = measuredVerdict(member, component, { form: rest });
      if (read === null) return 'other';
      return read.verdict === 'incorrect' ? read.reason ?? 'other' : '';
    });
    for (const slip of ['near', 'sign']) if (slips.includes(slip) && slips.every((one) => one === '' || one === slip)) return slip;
  }
  return null;
}

/** The number of a response that is one number and a unit, `20 N` or `5\text{ m/s}`; null for any other, and where the "unit" is a letter of the item's own. */
function measuredNumberAlone(studentRaw, answerRaw, question) {
  const response = String(studentRaw ?? '');
  const writing = readMeasuredWriting(response);
  const typed = writing.unit === true ? NUMBER_THEN_UNIT.exec(response) : null;
  if (typed === null || !(EXPRESSION_UNIT.test(unwrapUpright(typed[2])) || PLAIN_UNIT.test(unwrapUpright(typed[2])))) return null;
  const known = new Set([...writtenLetters(answerRaw), ...questionLetters(question)]);
  return typed[2].search(UPRIGHT_WORDS) >= 0 || writtenLetters(typed[2]).some((letter) => !known.has(letter)) ? typed[1] : null;
}

/**
 * Is the number in front of (or under) a vector one of the question's own
 * data, left unmultiplied? `5.0(2.0i+4.0tj)` for the momentum of a 5.0-kg
 * particle of velocity (2.0i + 4.0tj) m/s was `correct` against
 * `\langle 10,20t\rangle`, whose components hold a letter and so count no
 * figures: it is the question typed back (Physics 1 Section 9.2, Problem 31,
 * December 28, 2026; scaledFormHolds is the rule under `sig-figs`). Only a
 * numeral the question prints, in front of components it prints, and only one
 * written with a decimal point or asked for in a unit: `5\langle 2x,3y\rangle`
 * for a gradient is the vector's own writing, and so is a common factor
 * taken out, `2(5i+10tj)`.
 */
function stemScalarLeft(split, rest, question) {
  if (!split || rest !== undefined) return false;
  const stem = String(question ?? '').trim() ? stemNumerals(String(question).replace(/(\d)(?=[A-Za-z])/g, '$1 ')).map(({ mantissa, exponent }) => Number(mantissa) * 10 ** exponent) : null;
  const printed = (numeral) => stem === null || stem.some((value) => Math.abs(value - Number(numeral)) <= 1e-12 * Math.abs(value));
  if (!split.inner.every((component) => (String(component).replace(/\^\s*(?:\{[^{}]*\}|\d)/g, '').match(/\d+(?:\.\d*)?|\.\d+/g) ?? []).every((numeral) => Number(numeral) === 0 || printed(numeral)))) return false;
  return split.scalars.some((scalar) => {
    const text = scalar.replace(/^\\[tdc]?frac\{1\}\{([^{}]*)\}$/, '$1').trim();
    if (!/^(?:\d+\.?\d*|\.\d+)$/.test(text) || !printed(text)) return false;
    return text.includes('.') || (stem !== null && namesAnswerUnit(question));
  });
}

/**
 * Whether a bracketed list with too many members has the key's count once
 * thousands commas are read as grouping: `<0,0,20,000>` for a key of three
 * (Physics 1 §2.4, December 24, 2026; it was a bare "Not quite", where the
 * page's own display writes 20,000). A member of one to three digits, no
 * leading zero, takes the three-digit members after it. The list stays
 * ambiguous, so nothing is graded by it: the sentence says how a comma was
 * read, whatever the components are worth.
 */
function groupedMembersFit(members, count) {
  if (members.length <= count) return false;
  const fits = (at, left) => {
    if (left === 0) return at === members.length;
    if (members.length - at < left) return false;
    if (fits(at + 1, left - 1)) return true;
    if (!/^\s*[+-]?\s*[1-9]\d{0,2}\s*$/.test(members[at])) return false;
    for (let next = at + 1; /^\s*\d{3}(?:\.\d+)?\s*$/.test(members[next] ?? ''); next += 1) {
      if (fits(next + 1, left - 1)) return true;
      if (members[next].includes('.')) break;
    }
    return false;
  };
  return fits(0, count);
}

/** The one number a writing holds between angle brackets, `<-2.0>` or `\langle-2.0\rangle`, or null. */
function loneBracketedNumber(written) {
  const { text } = vectorWriting(written);
  const inside = /^(?:\u27E8([^\u27E8\u27E9<>,]+)\u27E9|<([^\u27E8\u27E9<>,]+)>)$/.exec(text);
  const number = (inside?.[1] ?? inside?.[2] ?? '').trim();
  return number && isNumericScalar(number) && readable(number) ? number : null;
}

/** Does a question ask a point: the word, its coordinates, or a pair, and no interval, in its closing (or, with none, anywhere)? */
const POINT_ASK = /\b(?:points?|midpoint|coordinates?|ordered (?:pair|triple)|center of mass|centroid)\b/i;
function asksForPoint(question) {
  const text = String(question ?? '');
  const from = text.lastIndexOf('Enter');
  const closing = from >= 0 ? text.slice(from) : text;
  return POINT_ASK.test(closing) && !/\bintervals?\b/i.test(closing);
}

/**
 * The right coordinates of a point typed with unit vectors,
 * `\frac{2a}{3}i+\frac{2b}{3}j` for `(\frac{2a}{3},\frac{2b}{3})`: `form`, as
 * the same coordinates between angle brackets are (Physics 1 Section 9.6,
 * Problems 71 to 75, December 28, 2026; it was a bare "Not quite"). Only where
 * i, j and k are no letters of the key, and not for a bare `i` with no
 * question that asks a point, which is the imaginary unit.
 */
function pointInUnitVectors(written, answerRaw, question) {
  if (!/[ijk\u00EE\u0135]|\\[ij]math/.test(written) || !String(answerRaw).includes(',')) return false;
  const point = vectorWriting(answerRaw);
  if (point.kind !== 'point' || point.members.length > 3 || writtenLetters(answerRaw).some((letter) => 'ijk'.includes(letter))) return false;
  const typed = vectorWriting(written);
  if (typed.kind !== 'other' || splitTopLevelCommas(typed.text).length !== 1) return false;
  const letters = basisTokens(basisLetters(typed.text), ['i', 'j', 'k']).map(({ letter }) => letter);
  const asked = String(question ?? '').trim() ? asksForPoint(question) : letters.some((letter) => letter !== 'i');
  if (!asked || letters.length === 0) return false;
  const basis = basisDecomposition(typed.text, ['i', 'j', 'k']);
  return basis !== null && basis.linear && !(basis.hasK && point.members.length !== 3)
    && point.members.every((member, i) => readable(member) && sameValue(basis.components[i], member));
}

/** A member's one decimal coefficient, `0.667a` for `\frac{2a}{3}`: is it the key's, rounded where it stops? */
function roundedCoefficient(member, component) {
  const decimals = member.match(/\d*\.\d+/g) ?? [];
  const names = [...new Set(writtenLetters(component))];
  if (decimals.length !== 1 || names.length === 0 || /[_^]/.test(component)) return false;
  const value = (written, shift) => {
    try {
      return parseLatex(readFunctionNotation(preprocess(written))).subs(Object.fromEntries(names.map((name, i) => [name, shift + 0.7 * i]))).N().re;
    } catch { return NaN; }
  };
  const [first, second] = [1.3, 2.9].map((shift) => value(component, shift) / value(member, shift));
  if (!Number.isFinite(first) || !Number.isFinite(second) || Math.abs(first - second) > 1e-9) return false;
  const typed = Number(decimals[0]);
  return Math.abs(typed * first - typed) <= 0.5000001 * 10 ** -decimals[0].split('.')[1].length;
}

/**
 * What a wrong point is told where its writing is what is wrong: the count of
 * its coordinates, `(\frac{2a}{3},\frac{2b}{3},0)` for a point of two, and a
 * coefficient rounded where the closing asks an exact one, `(0.667a,0.667b)`.
 * Both stay `incorrect` (Physics 1 Section 9.6, December 28, 2026). '' for
 * any other response.
 */
export const EXACT_COEFFICIENT_FEEDBACK = 'Write each coefficient exactly, not as a rounded decimal.';
function wrongPointFeedback(studentRaw, answerRaw, question) {
  if (!asksForPoint(question)) return '';
  const [typed, key] = [vectorWriting(studentRaw), vectorWriting(answerRaw)];
  if (key.kind !== 'point' || typed.kind !== 'point' || !typed.members.every(readable)) return '';
  const count = (members) => ['', '', 'two', 'three'][members.length];
  if (typed.members.length !== key.members.length) {
    if (!count(key.members) || groupedMembersFit(typed.members, key.members.length)) return '';
    return `The answer is a point with ${count(key.members)} coordinates, and yours has ${count(typed.members) || typed.members.length}.`;
  }
  if (!/\bexact\b/i.test(String(question))) return '';
  const rounded = typed.members.map((member, i) => !sameValue(member, key.members[i]) && roundedCoefficient(member, key.members[i]));
  return rounded.some(Boolean) && typed.members.every((member, i) => rounded[i] || sameValue(member, key.members[i])) ? EXACT_COEFFICIENT_FEEDBACK : '';
}

/**
 * The names whose functions a right answer puts in their place —
 * `\frac{4m_1\cos(2t)+2m_2\sin(3t)}{m_1+m_2}` for
 * `\frac{m_1x_1+m_2x_2}{m_1+m_2}` where the question gives
 * `$x_1(t) = 4\cos(2t)$` and closes "in terms of … $x_1$, and $x_2$"
 * (Physics 1 Section 9.6, Problem 67(b), December 28, 2026) — or null. Only a
 * name with a subscript, defined in a `$…$` of its own, printed by the key and
 * by the closing, and left out of the response.
 */
const DEFINED_FUNCTION = /\$\s*([A-Za-z])_(?:\{\s*(\w+)\s*\}|(\w))\s*\(\s*[a-z]\s*\)\s*=\s*([^$=]+?)\s*\$/g;
function functionsPutIn(studentRaw, answerRaw, { accept, ...options } = {}) {
  const question = String(options.question ?? '');
  const closing = /\bin terms of\b[^]*$/.exec(question.slice(Math.max(0, question.lastIndexOf('Enter'))))?.[0];
  if (!closing || studentRaw == null || answerRaw == null) return null;
  const defined = [...question.matchAll(DEFINED_FUNCTION)].map(([, letter, braced, single, body]) => ({
    name: `${letter}_${braced ?? single}`, body, writing: new RegExp(String.raw`(?<![A-Za-z\\])${letter}_(?:\{\s*${braced ?? single}\s*\}|${braced ?? single}(?!\w))(?!\s*\()`, 'g'),
  }));
  const prints = (text, { writing }) => String(text).search(writing) >= 0;
  const left = defined.filter((one) => prints(answerRaw, one) && prints(closing, one) && !prints(studentRaw, one));
  if (left.length === 0) return null;
  const putIn = (text) => defined.reduce((written, { writing, body }) => written.replace(writing, () => `\\left(${body}\\right)`), String(text));
  return checkAnswer(putIn(studentRaw), putIn(answerRaw), { ...options, question: undefined }) === 'correct' ? left.map(({ name }) => name) : null;
}

function unitlessVectorVerdict(studentRaw, answerRaw, options) {
  if (answerRaw == null) return null;
  const { tokens, valid } = parseAnswerForm(options.form);
  const declared = valid ? tokens.filter((token) => VECTOR_FORM_TOKENS.has(token)) : [];
  const written = String(studentRaw ?? '');
  if (declared.length === 0 && !VECTOR_MARK.test(String(answerRaw)) && !VECTOR_MARK.test(written)) {
    return pointInUnitVectors(written, answerRaw, options.question) ? { verdict: 'form', reason: 'point-key-basis' } : null;
  }
  const key = vectorKey(answerRaw, declared);
  // `<-2.0>` for `\langle -2.0,0\rangle` (Physics 1 Section 3.1, Problem 25
  // (a), December 24, 2026): one number between angle brackets is a number
  // where a vector is asked, and gets the number's sentence. It did not parse,
  // so the field spoke of empty boxes, and there is none.
  const alone = key === null ? null : loneBracketedNumber(written);
  if (alone !== null) return unitlessVectorVerdict(alone, answerRaw, options);
  const response = key === null ? written : minusDistributed(coefficientCommasRead(written, key.letters), tokens, key.letters);
  const typed = vectorWriting(response);
  const matches = (members, components) => members.length === components.length
    && members.every((member, i) => sameValue(member, components[i]));
  if (key === null) {
    if (typed.kind !== 'bracket') return null;
    const point = vectorWriting(answerRaw);
    if (point.kind !== 'point') return scalarKey(answerRaw) && typed.members.every(readable) ? { verdict: 'incorrect' } : null;
    return matches(typed.members, point.members) ? { verdict: 'form', reason: 'point-key' } : { verdict: 'incorrect' };
  }
  if (!preprocess(response)) return { verdict: 'empty' };
  if (response.includes('\\placeholder')) return { verdict: 'invalid' };
  if (typed.kind === 'arithmetic') return { verdict: 'incorrect' };
  if (typed.kind === 'point') {
    return matches(typed.members, key.components) ? { verdict: 'form', reason: 'point' } : { verdict: 'incorrect' };
  }
  // The zero vector by its name: against a key whose components are all
  // zero, `\mathbf{0}`, `\vec{0}` and `\overrightarrow{0}` are the answer —
  // `form` where the stem asked for a writing — and a bare `0` is the right
  // value written as a scalar, `form` with the sentence that asks for the
  // components. Each was `incorrect` (the Chapter 3 blind solve, December
  // 22, 2026).
  if (typed.kind === 'other' && key.components.every((component) => /^\s*[+-]?0+(?:\.0*)?\s*$/.test(component))) {
    const writing = declared.includes('unit-vector-form') ? 'unit-vector-form' : 'component-form';
    if (ZERO_VECTOR.test(typed.text)) return declared.length > 0 ? { verdict: 'form', reason: writing } : { verdict: 'correct' };
    if (/^[+-]?0+(?:\.0*)?$/.test(typed.text.trim())) return { verdict: 'form', reason: writing };
  }
  // One number where a vector is asked — `5`, `\sqrt{29}`, `-\frac{3}{2}`,
  // whatever its value: `form`, with the sentence that the answer is a
  // vector. It was a bare "Not quite", which says nothing of the kind of
  // answer (Calculus Volume 3 chapter 6's open item, December 23, 2026). A
  // number with a unit, a letter, or a comma is read as before, and so is a
  // typed `0`: `form` against the zero vector (above), `incorrect` against
  // any other, as the Chapter 3 ruling left it.
  if (typed.kind === 'other' && isNumericScalar(typed.text) && !/^[+-]?0+(?:\.0*)?$/.test(typed.text.trim()) && readable(typed.text)) {
    return { verdict: 'form', reason: declared.includes('unit-vector-form') ? 'scalar-unit-vector-form' : declared.includes('component-form') ? 'scalar-component-form' : 'scalar' };
  }
  const rest = componentForm(tokens);
  if (typed.kind === 'bracket') {
    if (typed.members.some((member) => !member)) return { verdict: 'invalid' };
    if (typed.members.length !== key.components.length) {
      return groupedMembersFit(typed.members, key.components.length) ? { verdict: 'form', reason: 'grouping' } : { verdict: 'incorrect' };
    }
    const verdicts = typed.members.map((member, i) => {
      const held = componentSpec(rest, key.components[i]);
      const verdict = checkAnswer(member, key.components[i], { form: held, variables: options.variables });
      if (verdict !== 'form' || !typed.split) return verdict;
      // A scalar in front: the scalar and the list are each held to the form.
      if (held !== undefined) {
        return scaledFormHolds(typed.split, i, held)
          && checkAnswer(member, key.components[i], { variables: options.variables }) === 'correct' ? 'correct' : verdict;
      }
      // A scalar with a letter over a component the key writes as a number —
      // `e^{-5t}\langle0,\cos t,1\rangle`, `\frac1t\langle t,2t,t^2\rangle`
      // for `\langle1,2,t\rangle`: the scalar item's "the answer is a number,
      // evaluate it" is no verdict on a component the scalar was only
      // distributed over, so that component is compared by value, as the
      // i, j, k writing's always was (December 22, 2026).
      const lettered = typed.split.scalars.some((scalar) => !isNumericScalar(scalar) && !/^[+-]1$/.test(scalar));
      return lettered && sameValue(member, key.components[i]) ? 'correct' : verdict;
    });
    if (verdicts.some((verdict) => verdict === 'invalid' || verdict === 'empty')) return { verdict: 'invalid' };
    if (verdicts.some((verdict) => verdict === 'incorrect')) return { verdict: 'incorrect' };
    const unfinished = verdicts.findIndex((verdict) => verdict !== 'correct' && verdict !== 'unit');
    // A unit on the components, `\langle3\text{ N},-4\text{ N}\rangle`.
    if (unfinished < 0 && verdicts.includes('unit')) return { verdict: 'unit' };
    if (unfinished >= 0) return { verdict: 'form', reason: 'component', member: typed.members[unfinished], component: key.components[unfinished] };
    if (declared.includes('unit-vector-form')) return { verdict: 'form', reason: 'unit-vector-form' };
    return stemScalarLeft(typed.split, rest, options.question) ? { verdict: 'form', reason: 'scaled' } : { verdict: 'correct' };
  }
  const basis = basisDecomposition(typed.text, key.letters);
  if (basis === null) return { verdict: readable(typed.text) ? 'incorrect' : 'invalid' };
  // A measured component is compared as a measured number is, inside its
  // `last-digit` allowance, in this writing as in the brackets: against
  // `\langle 3.8,3.2\rangle` under `sig-figs:2 last-digit:1`, `<3.8,3.3>` was
  // `correct` and `3.8i+3.3j` `incorrect` (December 23, 2026). One shown to
  // more figures than asked that rounds to the key's, `8.66i+5.00j` against
  // `\langle 8.7,5.0\rangle`, or left as a calculation, is `form`, as it is
  // in the brackets; it was `incorrect` (the Physics 1 pilot, December 23,
  // 2026: the source prints its components so).
  const measured = rest !== undefined && rest.split(' ').some((token) => SIG_FIGS_TOKEN.test(token));
  const measuredAs = key.components.map((component, i) => (measured && basis.coefficients !== null && !ZERO_COMPONENT.test(component)
    ? checkAnswer(basis.coefficients[i] ?? '0', component, { form: componentSpec(rest, component), variables: options.variables }) : null));
  const sameComponent = (component, i) => sameValue(basis.components[i], component) || measuredAs[i] === 'correct' || measuredAs[i] === 'form';
  if (!basis.linear || (basis.hasK && key.components.length !== 3) || key.components.length > 3
    || !key.components.every(sameComponent)) return { verdict: 'incorrect' };
  if (declared.includes('component-form')) return { verdict: 'form', reason: 'component-form' };
  if (basis.unfinished) return { verdict: 'form', reason: 'combination' };
  // A component right only by its rounding, whatever scalar stands in front.
  const rounded = measuredAs.some((verdict, i) => verdict === 'form' && !sameValue(basis.components[i], key.components[i]));
  if (!rounded && basisFormHolds(basis, key, rest)) return stemScalarLeft(basis.split, rest, options.question) ? { verdict: 'form', reason: 'scaled' } : { verdict: 'correct' };
  // The first component not finished, so its own sentence is given, as in the brackets.
  const unfinished = measuredAs.indexOf('form');
  return { verdict: 'form', reason: 'component', ...(unfinished < 0 ? {} : { member: basis.coefficients[unfinished], component: key.components[unfinished] }) };
}

/** checkForm for a vector: the writing the tokens name, each other token read per component. */
function vectorFormHolds(studentRaw, tokens, answerRaw) {
  const declared = tokens.filter((token) => VECTOR_FORM_TOKENS.has(token));
  const rest = componentForm(tokens);
  const key = answerRaw == null ? null : vectorKey(answerRaw, declared);
  const letters = key?.letters ?? ['i', 'j', 'k'];
  const typed = vectorWriting(minusDistributed(coefficientCommasRead(String(studentRaw ?? ''), letters), tokens, letters));
  if (typed.kind === 'bracket') {
    if (declared.includes('unit-vector-form')) return false;
    return rest === undefined || typed.members.every((member, i) => {
      const component = key?.components.length === typed.members.length ? key.components[i] : undefined;
      const held = componentSpec(rest, component);
      return held === undefined || checkFormAsGraded(member, held, component) || scaledFormHolds(typed.split, i, held);
    });
  }
  if (declared.includes('component-form') || typed.kind !== 'other') return false;
  const basis = basisDecomposition(typed.text, key?.letters ?? ['i', 'j', 'k']);
  if (basis === null || basis.unfinished) return false;
  if (key !== null) return basisFormHolds(basis, key, rest);
  return rest === undefined || checkFormAsGraded(basis.text, rest);
}

/* ---------------------------------------------------------------------------
 * A line in space written as equations
 *
 * Calculus Volume 3 Section 2.5 keys a line by its symmetric equations,
 * `\frac{x+3}{7}=\frac{y-5}{-12}=\frac{z-9}{-7}`, and the same line has as
 * many right writings as it has points and direction vectors: another point,
 * the direction scaled or negated, the links in another order,
 * `-\frac{y-5}{12}`, and — where a direction number is zero — the list
 * `\frac{x-1}{1}=\frac{z-6}{-1},y=4`. The engine compared the chain link by
 * link and called each of them `incorrect` (December 22, 2026).
 *
 * When the KEY is a chain or a list of equations, every side linear in x, y
 * and z with z among them, and its links have rank 2 — a line — key and
 * response are each read as the linear equations their links give, rows over
 * (x, y, z, 1). The response is `correct` when its rows also have rank 2 and
 * the two sets stacked still have rank 2: the same line. One link missing
 * (a plane), a third independent equation (a point), a wrong point or
 * direction, and a response in another letter (the parametric equations in
 * t) are `incorrect`. A key with a declared form or `unordered` mode, or
 * that is anything else, grades as before.
 * ------------------------------------------------------------------------ */
const LINE_VARIABLES = ['x', 'y', 'z'];

/** The rows over (x, y, z, 1) of a chain or list of linear equations, or null when it is not one. */
function linearEquationRows(raw) {
  const text = preprocess(bracketsAsParentheses(String(raw ?? ''))).replace(/\\left\s*|\\right\s*/g, '');
  if (!text || /[<>]|\\(?:le|ge|leq|geq|ne|neq|lt|gt|approx|pm|mp)(?![a-zA-Z])/.test(text)) return null;
  const rows = [];
  for (const piece of splitTopLevelCommas(text)) {
    const sides = piece.split('=');
    if (sides.length < 2 || sides.some((side) => !side.trim())) return null;
    const read = sides.map((side) => {
      let expr;
      try { expr = parseLatex(side); } catch { return null; }
      if (!expr.isValid || expr.unknowns.some((name) => !LINE_VARIABLES.includes(name))) return null;
      const at = (x, y, z) => {
        const value = expr.subs({ x, y, z }).N();
        return value.isNumberLiteral === true && Math.abs(value.im ?? 0) < 1e-12 && Number.isFinite(value.re) ? value.re : NaN;
      };
      const constant = at(0, 0, 0);
      const row = [at(1, 0, 0) - constant, at(0, 1, 0) - constant, at(0, 0, 1) - constant, constant];
      const check = at(2, 3, 5);
      const expected = 2 * row[0] + 3 * row[1] + 5 * row[2] + constant;
      return row.every(Number.isFinite) && Math.abs(check - expected) <= 1e-9 * Math.max(1, Math.abs(expected)) ? row : null;
    });
    if (read.some((row) => row === null)) return null;
    for (let i = 1; i < read.length; i += 1) rows.push(read[i - 1].map((value, k) => value - read[i][k]));
  }
  return rows;
}

/** The rank of a small matrix, by elimination with partial pivoting. */
function matrixRank(matrix) {
  const rows = matrix.map((row) => [...row]);
  const scale = Math.max(1, ...rows.flat().map(Math.abs));
  let rank = 0;
  for (let column = 0; column < (rows[0]?.length ?? 0) && rank < rows.length; column += 1) {
    let pivot = rank;
    for (let i = rank + 1; i < rows.length; i += 1) if (Math.abs(rows[i][column]) > Math.abs(rows[pivot][column])) pivot = i;
    if (Math.abs(rows[pivot][column]) <= 1e-9 * scale) continue;
    [rows[rank], rows[pivot]] = [rows[pivot], rows[rank]];
    for (let i = rank + 1; i < rows.length; i += 1) {
      const factor = rows[i][column] / rows[rank][column];
      for (let k = column; k < rows[i].length; k += 1) rows[i][k] -= factor * rows[rank][k];
    }
    rank += 1;
  }
  return rank;
}

/** A consistent pair of independent equations: the coefficient part has rank 2 as the whole does. */
const isLineRows = (rows) => rows !== null && rows.length >= 2
  && matrixRank(rows) === 2 && matrixRank(rows.map((row) => row.slice(0, 3))) === 2;

/**
 * Whether a key is graded as a line in space (lineVerdict): a chain or list of
 * equations linear in x, y, z, with z in it, that has rank 2, under no
 * answerForm and no unordered mode. The lints ask it, so such a key needs no
 * order, no mode, and no value form: every writing of the line is taken.
 */
export function isLineKey(answerRaw, form, mode) {
  if (answerRaw == null || form || mode === 'unordered') return false;
  const keyText = String(answerRaw);
  if (!keyText.includes('=') || !/(?<![a-zA-Z\\])z(?![a-zA-Z])/.test(keyText)) return false;
  return isLineRows(linearEquationRows(keyText));
}

/** The verdict on a response to a key that is a line's equations, or null when the key is not one. */
function lineVerdict(studentRaw, answerRaw, options = {}) {
  if (answerRaw == null || options.form || options.mode === 'unordered' || options.unordered === true) return null;
  const keyText = String(answerRaw);
  if (!keyText.includes('=') || !/(?<![a-zA-Z\\])z(?![a-zA-Z])/.test(keyText)) return null;
  const key = linearEquationRows(keyText);
  if (!isLineRows(key)) return null;
  if (!preprocess(studentRaw ?? '')) return 'empty';
  if (String(studentRaw).includes('\\placeholder')) return 'invalid';
  // Bare values are not equations of a line: `1,5` for `y=1,z=5` passed the
  // old list grading. A response of equations that are not linear in x, y,
  // z still falls through to it.
  if (!String(studentRaw).includes('=')) return 'incorrect';
  const typed = linearEquationRows(studentRaw);
  if (typed === null) return null;
  return isLineRows(typed) && matrixRank([...key, ...typed]) === 2 ? 'correct' : 'incorrect';
}

/* ---------------------------------------------------------------------------
 * A unit typed after an expression in letters
 *
 * `(10-4t) m/s` against `10-4t` was `incorrect`, where a unit after a number
 * or a vector is `unit` (Physics 1's functions of time, December 24, 2026).
 * A unit's symbol is a letter, and so is a variable, so three things must
 * hold before one is read here:
 *
 * - the response as typed is already refused, and with its last unit taken
 *   off it grades `correct`; a response wrong without its unit stays
 *   `incorrect`;
 * - the unit is upright words, or holds a letter that neither the key, an
 *   accepted key, nor the question's mathematics has: against `mg`, `mg m` is
 *   the mass typed twice, and `mg N` is `incorrect` where the question names a
 *   normal force $N$ and `unit` where it names none;
 * - the key is one expression in a letter, or a vector.
 *
 * Any SI unit is `unit`, right or wrong, as after a number: the question names
 * it. So is the foot, the Calculus volumes' other unit of length (Volume 3
 * chapter 7, December 24, 2026). Another word (`x\text{ miles}`) keeps the `incorrect` it had.
 * The field sweeps what stands before a typed `/` into the numerator, so
 * `(10-4t) m/s` comes as `\frac{(10-4t)m}{s}` and `10-4t m/s` as
 * `10-\frac{4tm}{s}`; both are read back. After a vector only the first is:
 * `3i-\frac{4jm}{s}` keeps the `incorrect` it had.
 * ------------------------------------------------------------------------ */
const SIGNED_POWER = String.raw`(?:\s*\^\s*(?:\{\s*-?\s*\d\s*\}|\d)|[²³])?`;
const UNIT_NAME = '(?:(?:kilo|centi|milli)?(?:meters?|grams?|newtons?|joules?|watts?|pascals?)|seconds?|hours?|hertz|radians?|feet|foot)(?![a-zA-Z])(?:\\s+(?:squared|cubed))?';
const UNIT_SYMBOL = String.raw`(?:${UNIT_NAME}|(?:rad|ft|(?:[kMGmcn\u00B5\u03BC]|\\mu\s*)?(?:Pa|Hz|m|s|g|N|J|W))${SIGNED_POWER})`;
const UNIT_JOIN = String.raw`\s*(?:\\cdot(?![a-zA-Z])|\u00B7|\*)?\s*`;
const UNIT_RUN = String.raw`${UNIT_SYMBOL}(?:${UNIT_JOIN}${UNIT_SYMBOL})*`;
const UNIT_BELOW = String.raw`(?:${UNIT_RUN}|h(?:r|our)?)`;
const EXPRESSION_UNIT = new RegExp(String.raw`^\s*(?:${UNIT_RUN}(?:\s*(?:\/|\bper\b)\s*${UNIT_BELOW})?`
  + String.raw`|(?:${UNIT_RUN}${UNIT_JOIN})?\\[tdc]?frac\s*\{\s*${UNIT_RUN}\s*\}\s*\{\s*${UNIT_BELOW}\s*\})\s*$`);
const UNIT_DENOMINATOR = new RegExp(String.raw`^\s*${UNIT_BELOW}\s*$`);
const UPRIGHT_WORDS = /\\(?:text|textrm|mathrm|operatorname)\s*\{([^{}]*)\}/g;
const unwrapUpright = (latex) => latex.replace(UPRIGHT_WORDS, ' $1 ').replace(/\\[,;:! ]/g, ' ');
/** No unit is longer than this, `\text{ kilogram meters per second}` included. */
const LONGEST_UNIT = 60;

/** The single letters of a writing: no command's name, no upright word. */
const writtenLetters = (latex) => String(latex ?? '').replace(UPRIGHT_WORDS, ' ').replace(/\\[a-zA-Z]+/g, ' ').match(/[a-zA-Z]/g) ?? [];

/** The letters of a question: those of its mathematics, and one set in italics alone, `*m*`. */
const questionLetters = (question) => [...String(question ?? '').matchAll(/(?<!\\)\$((?:[^$\\]|\\[\s\S])*)\$|(?<![*\w])\*([a-zA-Z])\*(?![*\w])/g)]
  .flatMap(([, math, italic]) => (italic ? [italic] : writtenLetters(math)));

/** `prefix\frac{N}{D}` with D a unit, the fraction last: { prefix, numerator, unit }, or null. */
function sweptUnit(response) {
  for (const fraction of response.matchAll(/\\[tdc]?frac\s*(?=\{)/g)) {
    const top = fraction.index + fraction[0].length;
    const topEnd = groupEnd(response, top, '{}');
    const bottom = topEnd < 0 ? -1 : response.indexOf('{', topEnd + 1);
    if (bottom < 0 || response.slice(topEnd + 1, bottom).trim()) continue;
    const bottomEnd = groupEnd(response, bottom, '{}');
    if (bottomEnd < 0 || response.slice(bottomEnd + 1).trim()) continue;
    const unit = response.slice(bottom + 1, bottomEnd);
    return UNIT_DENOMINATOR.test(unwrapUpright(unit)) ? { prefix: response.slice(0, fraction.index), numerator: response.slice(top + 1, topEnd), unit } : null;
  }
  return null;
}

/** Every way to part a writing into an expression and a unit after it, `[expression, unit]`. */
function unitSplits(text) {
  const splits = [];
  for (let at = Math.max(1, text.length - LONGEST_UNIT); at < text.length; at += 1) {
    if (!/[a-zA-Z\\\u00B5\u03BC]/.test(text[at])) continue;
    const head = text.slice(0, at);
    // Inside a command's name, or raised or lowered: not the start of a unit.
    if (/\\[a-zA-Z]*$|[\^_]\s*$/.test(head) && !/\\\\$/.test(head)) continue;
    const unit = text.slice(at);
    if (!EXPRESSION_UNIT.test(unwrapUpright(unit))) continue;
    const expression = head.replace(/(?:\s|\\[,;:! ]|\\cdot)+$/, '');
    if (expression.trim()) splits.push([expression, unit]);
  }
  return splits;
}

/** Is the response the right expression with a unit after it? */
/**
 * Does the question's closing ("Enter the velocity $v(t)$ in meters per
 * second, as an expression in $t$.") name the answer's unit? Without one a
 * scalar key with a variable takes no unit, and `2x\text{ m}` stays
 * `incorrect`. A unit given to a variable ("with $t$ in seconds") is not it.
 */
const CLOSING_UNIT = /(?<!\b(?:with|where)\s+\$[^$]*\$\s+(?:is\s+)?(?:measured\s+)?)\bin\s+(?:units\s+of\s+)?(?:(?:square|cubic)\s+)?(?:kilo|centi|milli|micro|nano|mega|giga)?(?:met(?:er|re)|gram|newton|joule|watt|pascal|second|hour|hertz|radian)s?\b|(?<!\b(?:with|where)\s+\$[^$]*\$\s+(?:is\s+)?(?:measured\s+)?)\bin\s+(?:feet|ft)\b|(?<!\b(?:with|where)\s+\$[^$]*\$\s+(?:is\s+)?(?:measured\s+)?)\bin\s+(?:k?m|cm|kg|k?N|k?J|W|Pa|Hz|rad)(?![a-zA-Z])/;
const namesAnswerUnit = (question) => CLOSING_UNIT.test(/\bEnter\b[^]*$/.exec(String(question ?? ''))?.[0] ?? '');
/** "models the position (in feet) of a mass": the unit of the function asked for, named in the stem. */
const MODEL_UNIT = /\(in\s+(?:feet|(?:centi|kilo)?met(?:er|re)s)\)/;
function expressionWithUnit(studentRaw, answerRaw, options) {
  if (studentRaw == null || answerRaw == null) return false;
  const { tokens, valid } = parseAnswerForm(options.form);
  const vector = vectorKey(answerRaw, valid ? tokens.filter((token) => VECTOR_FORM_TOKENS.has(token)) : []) !== null;
  if (!vector && !namesAnswerUnit(options.question) && !MODEL_UNIT.test(String(options.question ?? ''))) return false;
  if (!vector && (!writtenLetters(answerRaw).some((letter) => letter !== 'e' && letter !== 'i') || !scalarKey(answerRaw))) return false;
  const response = String(studentRaw).trim();
  const swept = sweptUnit(response);
  const splits = unitSplits(response);
  if (swept !== null && (!vector || /^$|=\s*$/.test(swept.prefix))) {
    splits.push(...unitSplits(swept.numerator).map(([expression, unit]) => [`${swept.prefix} ${expression}`, `${unit}/${swept.unit}`]));
  }
  const known = new Set([answerRaw, ...acceptedKeys(options.accept)].flatMap(writtenLetters).concat(questionLetters(options.question)));
  const isUnit = (unit) => unit.search(UPRIGHT_WORDS) >= 0 || writtenLetters(unit).some((letter) => !known.has(letter));
  if (splits.some(([expression, unit]) => isUnit(unit) && gradeWithAccepted(expression, answerRaw, options) === 'correct')) return true;
  // A vector's components share one unit, and vectorUnitsInside has read it.
  const inside = vector ? null : coefficientUnitsTaken(response, isUnit);
  return inside !== null && gradeWithAccepted(inside, answerRaw, options) === 'correct';
}

/**
 * A response with the unit of each parenthesized coefficient taken out, or
 * null when there is none: `(-6\ \text{m/s}^2)t` is how the book writes −6t
 * with its units, its own stem `x(t) = (-3\ \text{m/s}^2)t^2` among them, and
 * against `-6t` it was a bare "Not quite" (Physics 1 Section 3.2, December
 * 24, 2026). Each coefficient has its own unit, `(5.0 m/s)t-(10 m/s^2)t^2`, so
 * they may differ. The field sweeps the number into the numerator when `/` is
 * typed, `\left(\frac{-6m}{s^2}\right)t`, and that is read back.
 */
const COEFFICIENT = String.raw`[+-]?\s*(?:\d+(?:\.\d*)?|\.\d+)`;
const COEFFICIENT_GROUP = /(?:\\left\s*)?\(((?:[^()])*?)(?:\\right\s*)?\)/g;
const COEFFICIENT_THEN_UNIT = new RegExp(String.raw`^\s*(${COEFFICIENT})((?:\s|\\[,;:! ])*\S[^]*)$`);
const COEFFICIENT_OVER_UNIT = new RegExp(String.raw`^\s*([+-]?)\s*\\[tdc]?frac\s*\{\s*(${COEFFICIENT})((?:[^{}]|\{[^{}]*\})*)\}\s*\{((?:[^{}]|\{[^{}]*\})*)\}\s*$`);
function coefficientUnitsTaken(response, isUnit) {
  let taken = false;
  const bare = response.replace(COEFFICIENT_GROUP, (group, body) => {
    const over = COEFFICIENT_OVER_UNIT.exec(body);
    const after = over ? null : COEFFICIENT_THEN_UNIT.exec(body);
    if (!over && !after) return group;
    const number = over ? `${over[1]}${over[2]}` : after[1];
    const unit = over ? `${over[3]}/${over[4]}` : after[2];
    if (!EXPRESSION_UNIT.test(unwrapUpright(unit)) || !isUnit(unit)) return group;
    taken = true;
    return `(${number})`;
  });
  return taken ? bare : null;
}

/**
 * A number with an SI unit typed after it as plain letters, `1s` or `5m`,
 * as `{ number }`, or null. Under `sig-figs` and `whole-number` any letter
 * after the number is its unit; under every other form a lone letter was a
 * variable (`140x`), so `1 km` was `unit` and `1 s` "Not quite" on one page
 * (Physics 1 Sections 3.1 and 3.6, December 24, 2026). Read only where the
 * question's closing names a unit for the answer, and where the letter is
 * none of the question's own, unless it is the symbol of the unit named:
 * against 5 in "the value of $m$", `5m` is the product it was.
 */
const NUMBER_THEN_UNIT = /^((?:\s*[A-Za-z]\s*=)?\s*[+-]?\s*(?:\d[\d,]*(?:\.\d*)?|\.\d+|\d*\s*\\[tdc]?frac\s*\{\s*\d+\s*\}\s*\{\s*\d+\s*\}))(?:\s|\\[,;:! ])*([^\s\d.,][^]*)$/;
const PLAIN_UNIT = /^\s*(?:[hKVACLd]|min)\s*$/;
const NUMBER_CLOSING_UNIT = /\bin\s+(?:minutes?|hours?|days?|years?|kelvins?|volts?|amperes?|coulombs?|lit(?:er|re)s?|feet|inches|miles?|yards?|pounds?)\b/;
const UNIT_NAMED = /\bin\s+(?:units\s+of\s+)?(?:(?:square|cubic)\s+)?(?:(met(?:er|re))|(second)|(gram)|(hour)|(newton)|(joule)|(watt)|(kelvin)|(volt)|(ampere)|(coulomb)|(lit(?:er|re))|(day))s?\b/;
const UNIT_SYMBOLS = ['m', 's', 'g', 'h', 'N', 'J', 'W', 'K', 'V', 'A', 'C', 'L', 'd'];
function numberWithPlainUnit(response, answerRaw, options) {
  const closing = /\bEnter\b[^]*$/.exec(String(options.question ?? ''))?.[0] ?? '';
  if (!namesAnswerUnit(options.question) && !NUMBER_CLOSING_UNIT.test(closing)) return null;
  const key = preprocess(answerRaw ?? '').trim();
  if (!PLAIN_NUMBER_KEY.test(key) && asFraction(key) === null && asMixedNumber(key) === null) return null;
  const typed = NUMBER_THEN_UNIT.exec(String(response ?? ''));
  if (!typed) return null;
  const unit = unwrapUpright(typed[2]);
  if (!EXPRESSION_UNIT.test(unit) && !PLAIN_UNIT.test(unit)) return null;
  const named = UNIT_NAMED.exec(closing);
  const symbol = named ? UNIT_SYMBOLS[named.slice(1).findIndex(Boolean)] : null;
  const known = new Set(questionLetters(options.question));
  const letters = writtenLetters(unit);
  return letters.some((letter) => letter === symbol || !known.has(letter)) ? { number: typed[1] } : null;
}

/**
 * The letter of the quantity a closing asks a multiple of — "Enter the average
 * acceleration in multiples of $g$." — when the response is a number with any
 * other unit, else null. `11.1 m/s²` for 11.1g was told "That value is right —
 * enter it without the unit", and the value in m/s² is 108 (Physics 1 Section
 * 3.3, December 24, 2026). `11.1g` is the number labelled, and stays `unit`.
 */
const MULTIPLE_CLOSING = /\bEnter\b[^.?!]*\bmultiples?\s+of\s+\$\s*([A-Za-z])\s*\$[^]*$/;
function multipleInAnotherUnit(response, question) {
  const letter = MULTIPLE_CLOSING.exec(String(question ?? ''))?.[1];
  if (!letter) return null;
  const writing = readMeasuredWriting(response);
  if (!writing.unit) return null;
  const rest = readNumeral(bareLatex(String(response ?? '')).replace(LEADING_VARIABLE_LABEL, '').trim())?.rest ?? '';
  return unwrapUpright(rest).replace(/\\mathbf|[{}\s]/g, '') === letter ? null : letter;
}
export const multipleUnitFeedback = (letter) => `The question asks for a multiple of ${letter}, which is a number with no unit. Find how many times ${letter} the value is, and enter that number alone.`;

/**
 * One component answered with its unit vector, `12\hat{i}` where the question
 * closes "Enter the $x$-component of the velocity in m/s.": the number alone,
 * or null. Under `sig-figs` a bare `12i` was `unit` and the hat `incorrect`,
 * and under `decimal` both were `incorrect` (Physics 1 Section 4.2, Problem
 * 29, December 24, 2026). Read only where the closing asks for a component:
 * against any other number `9i` may be the imaginary number it is.
 */
const COMPONENT_CLOSING = /\bEnter\b[^]*?\bcomponent\b[^]*$/;
function componentNumber(response, answerRaw, question) {
  if (!COMPONENT_CLOSING.test(String(question ?? '')) || !isNumericScalar(preprocess(answerRaw ?? '').trim())) return null;
  const text = basisLetters(String(response ?? '')).replace(/(?:\s|\\[,;:! ])+$/, '');
  const tokens = basisTokens(text, ['i', 'j', 'k']);
  if (tokens.length !== 1 || tokens[0].parenthesized || tokens[0].at !== text.length - 1) return null;
  const before = text.slice(0, -1).replace(/\\(?:left|right)(?![a-zA-Z])/g, '').trim();
  if (/^[+-]?$/.test(before)) return `${before}1`;
  return /^\([^()]*\)$/.test(before) ? before.slice(1, -1).trim() : before;
}
/**
 * A ratio typed with a colon, `20:1`, where the closing asks "Enter the ratio
 * of … to …" and the key is one number: its value as a numeral, '' where it
 * has none, or null for any other response. The right ratio is `form`, as
 * `20/1` is, and every other one `incorrect`; both are told to enter one
 * number. Both were `incorrect` with no reason (Physics 1 Sections 7.2 and
 * 7.3, December 27, 2026).
 */
const RATIO_CLOSING = /\bEnter the ratio of\b/;
const COLON_RATIO = /^(\d+(?:\.\d*)?|\.\d+)(?::|∶|\\colon(?![a-zA-Z]))(\d+(?:\.\d*)?|\.\d+)$/;
function colonRatio(response, answerRaw, question) {
  if (!RATIO_CLOSING.test(String(question ?? '')) || !PLAIN_NUMBER_KEY.test(String(answerRaw ?? '').trim())) return null;
  const typed = COLON_RATIO.exec(bareLatex(String(response ?? '')).replace(/\\[,;:! ]|[\s{}]/g, ''));
  if (!typed) return null;
  const value = String(Number((Number(typed[1]) / Number(typed[2])).toPrecision(12)));
  return PLAIN_NUMBER_KEY.test(value) ? value : '';
}
export const RATIO_FORM_FEEDBACK = 'That ratio is right — now enter it as a single number: divide the first number by the second.';
export const RATIO_FEEDBACK = 'Enter the ratio as a single number: divide the first number by the second.';

/**
 * Whether a response writes ± where the key is one value: `\pm\sqrt{2E/m}` for
 * a velocity whose direction the question gives (Physics 1 Section 8.4, Check
 * Your Understanding 8.11). It is two answers and stays `incorrect`, and the
 * line says why; it does not say that the size is right. A key that lists
 * values, states a relation, or writes ± itself is not one value.
 */
function plusMinusForOneValue(response, answerRaw) {
  const key = String(answerRaw ?? '').trim();
  return Boolean(key) && String(response ?? '').search(PLUS_MINUS) !== -1
    && !/[,;=<>]|\\(?:pm|mp|le|leq|ge|geq|lt|gt|ne|neq|approx|cup|text|mathrm|begin|emptyset|varnothing|langle)(?![a-zA-Z])|[±∓≤≥≠≈∪∅]/.test(key.replace(/\{,\}/g, '').replace(/\\[,;]/g, ' '));
}
export const PLUS_MINUS_FEEDBACK = 'The sign ± gives two answers, and the question asks for one. Decide which sign the question calls for, and enter that answer alone.';
export const COMPONENT_UNIT_FEEDBACK = 'That number is right — the question asks for one component, so enter the number alone, with no unit vector and no unit.';
export const NUMBER_NOT_VECTOR_FEEDBACK = 'That number is right — the answer is a number and not a vector, so enter it alone, with no unit vector and no unit.';
/** `4500i`: a number and a unit vector, where the key is a number. */
const NUMBER_TIMES_BASIS = /^[+-]?\s*(?:\d[\d,{}]*(?:\.\d*)?|\.\d+)(?:(?:\\times|\\cdot|×|·|\*)10\^(?:\{[+-]?\d+\}|\d))?[ij]$/;
/** The sentence of a `unit` verdict where the field's own does not fit, or ''. */
export function describeUnitFeedback(studentRaw, answerRaw, options = {}) {
  const response = readKeyboard(studentRaw, answerRaw);
  if (componentNumber(response, answerRaw, options.question) !== null) return COMPONENT_UNIT_FEEDBACK;
  // A magnitude answered with a vector was told to leave out "the unit", and
  // i is none (Physics 1's Chapter 9 Review, Problem 88, December 28, 2026).
  return isNumericScalar(preprocess(answerRaw ?? '').trim()) 
    && [response, ...vectorUnitHeads(String(response ?? ''))].some((head) => NUMBER_TIMES_BASIS.test(String(head ?? '').replace(/\\[,;:! ]|\s/g, ''))) ? NUMBER_NOT_VECTOR_FEEDBACK : '';
}

/**
 * A subscripted letter typed without its subscript, `\frac{m2g}{(m1+m2)}` for
 * the key `\frac{m_2}{m_1+m_2}g`: the field leaves a typed `m2` as m and 2,
 * and the response was "Not quite" with nothing said of the subscript
 * (Physics 1's Knowledge Check 2, Section 6.1, December 27, 2026). Calculus
 * ruled `c1` for `c_1` `form` in a general solution (docs/subjects/calculus.md,
 * ruling 307), and this is that verdict for every other key: never `correct`,
 * and only where the key writes that very letter with that very numeral below
 * it and the response, its subscripts lowered, is `correct`.
 */
const LETTER_WITH_NUMERAL = /(\\[a-zA-Z]+|[a-zA-Z])\s*(\d+)/g;
const NUMERAL_SUBSCRIPT = /(\\[a-zA-Z]+|[a-zA-Z])\s*_\s*(?:\{\s*(\d+)\s*\}|(\d))/g;
const nameHoldsSubscript = (base) => base.length === 1 || Object.hasOwn(GREEK_LETTERS, base.slice(1));
/**
 * A subscript in two parts, `v_{1,i}` ("the initial velocity of the first
 * object"): one name, however its second part is written — `v_{1,i}`,
 * `v_{1,\text{i}}`, `v_{1i}`, `v_{1\text{i}}` are one symbol where the key
 * writes such a name. The engine read the comma as a list, so a key that held
 * one matched its own letters only as the key spaced them:
 * `\frac{2m_1v_{1,i}}{m_1+m_2}` was `incorrect` against
 * `\frac{2m_1}{m_1+m_2}v_{1,i}` (Physics 1's Chapter 9 Review, December 28,
 * 2026). A first part that is a letter has to have its comma: `x_{max}` is one
 * word.
 */
const SPLIT_SUBSCRIPT = /(\\[a-zA-Z]+|[a-zA-Z])\s*_\s*\{\s*(?:(\d+)\s*(,?)|([a-zA-Z])\s*(,))(?:\s|\\[,;:! ])*(?:([a-zA-Z]+)|\\(?:text|textrm|mathrm)\s*\{\s*([a-zA-Z]+)\s*\})\s*\}/g;
/** Every such name of `text`: `{ base, first, second, comma, joined }`. */
const splitNames = (text) => [...String(text ?? '').matchAll(SPLIT_SUBSCRIPT)].filter(([, base]) => nameHoldsSubscript(base))
  .map(([, base, digits, comma, letter, afterLetter, plain, upright]) => ({ base, first: digits ?? letter, second: plain ?? upright, comma: Boolean(comma || afterLetter) }));
const joinSubscripts = (text) => (typeof text === 'string' ? text.replace(SPLIT_SUBSCRIPT, (match, base, digits, comma, letter, afterLetter, plain, upright) => (nameHoldsSubscript(base)
  ? `${base}_{${digits ?? letter}${plain ?? upright}}` : match)) : text);
/** `{ student, answer, options }` with every two-part subscript written one way, or null where the key has none or nothing changes. */
function withJoinedSubscripts(student, answer, options) {
  if (![answer, ...acceptedKeys(options.accept)].some((key) => splitNames(key).length)) return null;
  const read = { student: joinSubscripts(student), answer: joinSubscripts(answer), options: { ...options, accept: joinSubscripts(options.accept), question: joinSubscripts(options.question) } };
  return read.student === student && read.answer === answer && read.options.accept === options.accept && read.options.question === options.question ? null : read;
}
/**
 * The same name with its subscript left off or cut short, for a key that
 * writes it with its comma: `v1,i`, `v_1i`, and `v_1` for `v_{1,i}`. `v_1`
 * stands for it only where the key and the question write no `v_1` of their
 * own and one such name begins so; and `v_0` for the component `v_{0x}`, which
 * has no comma, is another quantity.
 */
function splitNamesLowered(text, keys, question, names) {
  const written = keys.flatMap(splitNames);
  const bare = new Set([...keys, question].flatMap((from) => [...String(from ?? '').matchAll(NUMERAL_SUBSCRIPT)].map(([, base, braced, digit]) => `${base}_${braced ?? digit}`)));
  let out = text;
  const seen = new Set();
  for (const { base, first, second, comma } of written) {
    if (!comma || !/^\d+$/.test(first) || seen.has(`${base}_${first}${second}`)) continue;
    seen.add(`${base}_${first}${second}`);
    const alone = !bare.has(`${base}_${first}`) && !written.some((other) => other.base === base && other.first === first && other.second !== second);
    const tail = String.raw`(\s*,?\s*${second}(?![a-zA-Z]))${alone ? '?' : ''}`;
    out = out.replace(new RegExp(String.raw`(?<![\\a-zA-Z])${base.replace('\\', '\\\\')}\s*(?:_\s*(?:\{\s*${first}\s*\}|${first})|${first})(?!\d|\.\d)${tail}`, 'g'), () => {
      names.add(`${base}_{${first},${second}}`);
      return `${base}_{${first}${second}}`;
    });
  }
  return out;
}
/** The response with each such letter's numeral lowered, and the letters it lowered: `{ text, names }`, or null where it has none. */
function numeralsLowered(studentRaw, answerRaw, accept, question) {
  const keyed = new Set([answerRaw, ...acceptedKeys(accept)].flatMap((key) => [...String(key ?? '').matchAll(NUMERAL_SUBSCRIPT)]
    .filter(([, base]) => nameHoldsSubscript(base)).map(([, base, braced, bare]) => `${base}_${braced ?? bare}`)));
  const keys = [answerRaw, ...acceptedKeys(accept)];
  const split = keys.some((key) => splitNames(key).some(({ comma }) => comma));
  if (keyed.size === 0 && !split) return null;
  const names = new Set();
  const whole = split ? splitNamesLowered(joinSubscripts(String(studentRaw ?? '')), keys, question, names) : String(studentRaw ?? '');
  const text = whole.replace(LETTER_WITH_NUMERAL, (match, base, numeral) => {
    if (!keyed.has(`${base}_${numeral}`)) return match;
    names.add(`${base}_${numeral}`);
    return `${base}_{${numeral}}`;
  });
  return names.size ? { text, names: [...names].sort() } : null;
}
/** The names whose subscript is all that is wrong with a response, or null. A general solution reads its own constants (solutionVerdict) and gives the same sentence. */
function subscriptsLeftOff(studentRaw, answerRaw, options = {}) {
  if (GENERAL_SOLUTION_FORM.test(String(options.form ?? ''))) return null;
  const lowered = numeralsLowered(studentRaw, answerRaw, options.accept, options.question);
  return lowered && checkAnswer(lowered.text, answerRaw, options) === 'correct' ? lowered.names : null;
}
export function subscriptFeedback(names) {
  const inWords = (members) => (members.length > 2 ? `${members.slice(0, -1).join(', ')}, and ${members.at(-1)}` : members.join(' and '));
  const isSplit = (name) => name.includes(',');
  const printed = names.filter((name) => !isSplit(name)).map((name) => printedName(name.replace(/_.*$/, '')) + printedName(name.replace(/^.*(?=_)/, '')));
  const listed = inWords(printed);
  if (names.some(isSplit)) {
    const whole = inWords(names.filter(isSplit).map((name) => `${printedName(name.replace(/_.*$/, ''))} with the whole subscript ${name.replace(/^.*_\{|\}$/g, '')}`));
    const plain = printed.length ? `${listed} with ${printed.length > 1 ? 'their subscripts' : 'its subscript'}, and ` : '';
    return `That answer is right — now write ${plain}${whole}: type an underscore (_) after the letter, then all of its subscript, then press the right-arrow key to leave the subscript.`;
  }
  return `That answer is right — now write ${listed} with ${names.length > 1 ? 'their subscripts' : 'its subscript'}: type an underscore (_) between the letter and the number, then press the right-arrow key to leave the subscript.`;
}

export function checkAnswer(studentRaw, answerRaw, options = {}) {
  if (gradingDepth === 0) {
    const joined = withJoinedSubscripts(studentRaw, answerRaw, options);
    if (joined) {
      const verdict = checkAnswer(joined.student, joined.answer, joined.options);
      // The key as written says which names have a comma, so a name cut short is read here.
      return verdict === 'incorrect' && subscriptsLeftOff(readKeyboard(joined.student, answerRaw), answerRaw, options) ? 'form' : verdict;
    }
    const lettered = withDAsLetter(studentRaw, answerRaw, options);
    if (lettered) return checkAnswer(lettered.student, lettered.answer, lettered.options);
    forgetGradedSymbols();
    realVariables = options.variables === 'real';
    keyVariableLetters = keyVariables(answerRaw, options.accept, options.question);
    keyGreekLetters = keyGreek(answerRaw, options.accept);
    declareKeyFunctions(answerRaw, options.accept);
    const component = componentNumber(readKeyboard(studentRaw, answerRaw), answerRaw, options.question);
    if (component !== null) {
      const alone = checkAnswer(component, answerRaw, options);
      return alone === 'correct' ? 'unit' : alone;
    }
    const ratio = colonRatio(readKeyboard(studentRaw, answerRaw), answerRaw, options.question);
    if (ratio !== null) return ratio && ['correct', 'form'].includes(checkAnswer(ratio, answerRaw, options)) ? 'form' : 'incorrect';
  }
  gradingDepth += 1;
  try {
    if (gradingDepth !== 1) return gradeWithAccepted(studentRaw, answerRaw, options);
    const response = readKeyboard(studentRaw, answerRaw, `${options.accept ?? ''} ${options.question ?? ''}`);
    const verdict = gradeWithAccepted(response, answerRaw, options);
    if ((verdict === 'unit' || verdict === 'form') && multipleInAnotherUnit(response, options.question)) return 'incorrect';
    if (verdict === 'correct' || verdict === 'unit' || verdict === 'empty') return verdict;
    const plain = numberWithPlainUnit(response, answerRaw, options);
    if (plain !== null) {
      const bare = gradeWithAccepted(plain.number, answerRaw, options);
      if (bare === 'correct') return 'unit';
      // `2\ s` against 1: the letter is a unit, not an unfinished formula.
      if (verdict === 'form' && bare === 'incorrect') return bare;
    }
    if (verdict !== 'incorrect' && verdict !== 'invalid') return verdict;
    if (expressionWithUnit(response, answerRaw, options)) return 'unit';
    return subscriptsLeftOff(response, answerRaw, options) || functionsPutIn(response, answerRaw, options) ? 'form' : verdict;
  } finally {
    gradingDepth -= 1;
    if (gradingDepth === 0) {
      forgetGradedSymbols();
      realVariables = false;
      keyVariableLetters = new Set();
      keyGreekLetters = '';
    }
  }
}

/**
 * A fill-in's `accept`: further keys, separated by `;;` (a bar is TeX's
 * absolute value), each graded exactly as the key is — the same answerForm
 * and mode. "Find $\int\frac{dx}{x\sqrt{x^2-9}}$" is keyed with the book's
 * rule `\frac13\sec^{-1}(\frac{|x|}{3})+C` and accepts the answer key's
 * barless `\frac13\sec^{-1}(\frac{x}{3})+C`, right for x > 3 (Calculus
 * Volume 1 §5.7, December 20, 2026).
 */
export const acceptedKeys = (accept) => String(accept ?? '').split(';;').map((member) => member.trim()).filter(Boolean);

function gradeWithAccepted(studentRaw, answerRaw, options) {
  if (labelsInverseJacobian(studentRaw, answerRaw, options.question)) return 'incorrect';
  const verdict = gradeAcceptedKeys(studentRaw, answerRaw, options);
  if (verdict !== 'incorrect') return verdict;
  for (const product of [numeralArgumentClosed(studentRaw), angleArgumentClosed(studentRaw, answerRaw, options.accept)]) {
    if (product === null) continue;
    const second = gradeAcceptedKeys(product, answerRaw, options);
    if (second === 'correct' || second === 'form') return second;
  }
  return verdict;
}

/**
 * `\ln2(2\ln2-1)` is two writings in one: ln(2(2 ln 2 − 1)), which is how the
 * engine and closeTrigArguments() read a bracket after numerals alone
 * (`\sin 2(x+1)`), and (ln 2)(2 ln 2 − 1), which a learner who factored means.
 * The field shows both alike. The first reading is graded first, so a key that
 * is `\ln(2(x+1))` or `\sin(2(x+1))` takes it as before; only a response that
 * is `incorrect` so is read as the product, and the product read must equal
 * the key (Calculus Volume 3 §5.1, exercise 25, December 23, 2026). Returns
 * the response with each such argument in parentheses, or null when it has none.
 */
function numeralArgumentClosed(studentRaw) {
  const text = String(studentRaw ?? '');
  if (!/\\(?:(?:arc)?(?:sin|cos|tan|cot|sec|csc)h?|ln|log)(?![a-zA-Z])/.test(text)) return null;
  const closed = closeTrigArguments(text, true);
  return closed === closeTrigArguments(text) ? null : closed;
}

/** One spelling of a Greek letter for comparing two writings: MathLive types `\phi`, the page prints `\varphi`. */
const oneGreekSpelling = (letter) => ({ '\\phi': '\\varphi', '\\epsilon': '\\varepsilon' }[letter] ?? letter);
const ANGLE_THEN_LETTER = new RegExp(String.raw`(${TRIG_HEAD})(${HEAD_POWER})\s*(\\(?!pi(?![a-zA-Z]))(?:${[...GREEK_ATOMS, 'epsilon'].join('|')})(?![a-zA-Z]))(?=\s*(?:\/\s*)?(?:[a-zA-Z]|\\(?:${[...GREEK_ATOMS, 'epsilon'].join('|')})(?![a-zA-Z])))`, 'g');
/** Does a key write this function of this letter alone, `\cos\lambda` or `\cos(\lambda)`? */
function keyWritesFunctionOf(head, letter, answerRaw, accept) {
  const alone = new RegExp(String.raw`(${TRIG_HEAD})${HEAD_POWER}\s*(?:(?:\\left\s*)?\(\s*(\\?[a-zA-Z]+)\s*(?:\\right\s*)?\)|(\\[a-zA-Z]+|[a-zA-Z])(?!\s*(?:[\w^.([/]|\\(?:left|${[...GREEK_ATOMS].join('|')})(?![a-zA-Z]))))`, 'g');
  return [answerRaw, ...acceptedKeys(accept)].some((key) => [...preprocess(key).matchAll(alone)]
    .some((written) => written[1] === head && oneGreekSpelling(written[2] ?? written[3]) === oneGreekSpelling(letter)));
}

/**
 * `4\pi^2\cos\lambda R_E` is two writings in one as well: the cosine of λR,
 * which is how a bare argument is read (`\sin xy`), and (cos λ)·R, which a
 * learner means who types the angle and then the next factor. The field shows
 * both alike. The first reading is graded first; only a response that is
 * `incorrect` so is read as the product, and the product must equal the key
 * (Physics 1's Chapter 4 Review, December 24, 2026). The second reading is
 * taken only where
 *  - the key itself writes that function of that letter alone, so a key
 *    `\cos(\omega t)` is never met by one;
 *  - the letter is Greek and not π, the name of an angle: `\sin xy` stays the
 *    sine of the product (docs/subjects/math.md);
 *  - what follows is a letter: `\cos\theta2` and `\cos\theta/2` stay with the
 *    number inside, where 2θ and θ/2 are angles a learner can mean.
 * Returns the response with each such angle in parentheses, or null.
 */
function angleArgumentClosed(studentRaw, answerRaw, accept) {
  const text = String(studentRaw ?? '');
  const closed = text.replace(ANGLE_THEN_LETTER, (match, head, power, letter) => (keyWritesFunctionOf(head, letter, answerRaw, accept)
    ? `${head}${power}(${letter})` : match));
  return closed === text ? null : closed;
}

/**
 * A dimension (Physics 1's `dimension` row): a product of powers of the base
 * quantities' capitals, `LT^{-1}`, `ML^{2}T^{-2}`, `L^{0}`.
 */
const DIMENSION_WRITING = /^(?:(?:[LMTINJ]|\\Theta(?![a-zA-Z]))(?:\^(?:\{-?\d+\}|-?\d+))?)+$/;
const isDimension = (written) => DIMENSION_WRITING.test(String(written ?? '').replace(/\s+/g, ''));
export const DIMENSION_CAPITALS_FEEDBACK = 'Use capital letters: L, M, and T.';
/**
 * A dimension typed in small letters, in capitals (`lt^{-1}` → `LT^{-1}`), on
 * an item that asks one — or null where it has none of the three. A label
 * before `=` is left as it is (`l^0=1` opens with a dimension, no label), and
 * so is a command's name.
 */
function dimensionInCapitals(studentRaw, question) {
  if (!asksDimension(question)) return null;
  const [, label, written] = /^([^=^]*=)?([^]*)$/.exec(String(studentRaw ?? ''));
  const capitals = written.replace(/\\[a-zA-Z]+|[lmt]/g, (match) => (match.length === 1 ? match.toUpperCase() : match));
  return capitals === written ? null : (label ?? '') + capitals;
}
/**
 * The sides of `L^0=1`, the writing the source prints for a dimensionless
 * quantity, on an item that asks a dimension — or null for any other
 * response. The first side is a dimension, so it is a statement and not a
 * label (`v=LT^{-1}` keeps its own reading): `L=1` read as "L is 1" graded
 * `correct` for a dimensionless quantity until December 24, 2026.
 */
function dimensionSides(studentRaw, question) {
  if (!asksDimension(question)) return null;
  const sides = String(studentRaw ?? '').split('=').map((side) => side.trim());
  return sides.length > 1 && sides.every(Boolean) && isDimension(sides[0]) ? sides : null;
}

/**
 * The zero vector keyed `\langle 0,0,0\rangle` with `accept="0"`, the way
 * the source writes it. A response graded against that `0` is no longer read
 * as one to a number key: a wrong vector `8.0i+6.0k` was told "the answer is
 * a number", and `0 m/s` was `correct`, its letters multiplied away, where a
 * unit after any other vector is `unit` (Physics 1 Section 4.1, December 24,
 * 2026).
 */
const isZeroVectorKey = (answerRaw, form) => vectorKeyComponents(answerRaw, form)?.every((component) => ZERO_COMPONENT.test(component)) ?? false;
function zeroForVector(studentRaw, verdict) {
  if (verdict === 'form') return 'incorrect';
  return verdict === 'correct' && readMeasuredWriting(studentRaw).unit === true ? 'unit' : verdict;
}

/** The key's verdict, or the best an accepted key gives: `correct` from any, else `form`/`unit` over `incorrect`. */
function gradeAcceptedKeys(studentRaw, answerRaw, options) {
  const { accept, ...rest } = options;
  const members = acceptedKeys(accept);
  const dimension = [answerRaw, ...members].some(isDimension);
  const sides = dimension ? dimensionSides(studentRaw, options.question) : null;
  if (sides !== null) return sides.every((side) => gradeAcceptedKeys(side, answerRaw, options) === 'correct') ? 'correct' : 'incorrect';
  // `L^{0}` accepts 1, and a wrong `L` was told "the answer is a number", which
  // hands the 1 over: of a dimension that is wrong, nothing is said.
  const gradeMember = (member) => {
    const verdict = gradeAnswer(studentRaw, member, rest);
    if (member !== answerRaw && ZERO_COMPONENT.test(member) && isZeroVectorKey(answerRaw, options.form)) return zeroForVector(studentRaw, verdict);
    return dimension && verdict === 'form' && letterAgainstNumberKey(studentRaw, member, rest) ? 'incorrect' : verdict;
  };
  const verdict = gradeMember(answerRaw);
  if (dimension) {
    const capitals = dimensionInCapitals(studentRaw, options.question);
    if (capitals !== null && gradeAcceptedKeys(capitals, answerRaw, options) === 'correct') return 'form';
  }
  if (verdict === 'correct' || members.length === 0) return verdict;
  let best = verdict;
  for (const member of members) {
    const other = gradeMember(member);
    if (other === 'correct') return 'correct';
    if (best === 'incorrect' && (other === 'form' || other === 'unit')) best = other;
  }
  return best;
}

/**
 * The value side of a response that restates the function asked for:
 * `\cot A=\frac{13}{84}` for "find $\cot A$", `\cos\frac{3\pi}{4}=-\frac{\sqrt2}{2}`,
 * `\log_28=3` — what the displayed answers themselves print. `y=`, `f(3)=` and
 * `f'(1)=` were read and these graded `incorrect` (the Calculus completion
 * audit, December 23, 2026). Read only where it cannot excuse a false
 * statement: one value, a key with no `=`, and the same function of the same
 * argument standing alone in the question with no `=` after it — so
 * `\cos\theta=\frac{\pi}{3}` behind "solve $\cos\theta=\frac12$" stays
 * `incorrect`. null when there is no such label.
 */
const FUNCTION_LABEL = /^\s*(\\(?:(?:arc)?(?:sin|cos|tan|cot|sec|csc)|sinh|cosh|tanh|coth|ln|log|(?:operatorname|mathrm)\s*\{\s*(?:\\mathrm\s*\{\s*)?[a-z]+\s*(?:\}\s*)?\})(?![a-zA-Z])[^=<>]*)=(?![=<>])([^=]+)$/;
const functionText = (written) => String(written ?? '')
  .replace(/\\(?:left|right|displaystyle)(?![a-zA-Z])|\\[,;:! ]/g, '').replace(/\\[tdc]frac/g, '\\frac')
  .replace(/\\(?:operatorname|mathrm)\s*\{\s*(?:\\mathrm\s*\{\s*)?([a-z]+)\s*(?:\}\s*)?\}/g, '\\$1')
  .replace(/[\s{}()]/g, '');
function afterFunctionLabel(studentRaw, answerRaw, question) {
  if (!question || studentRaw == null || /=/.test(String(answerRaw ?? '')) || splitTopLevelCommas(String(answerRaw ?? '')).length !== 1) return null;
  const label = FUNCTION_LABEL.exec(String(studentRaw));
  if (!label) return null;
  const head = functionText(label[1]);
  const asked = functionText(question);
  for (let at = asked.indexOf(head); at !== -1; at = asked.indexOf(head, at + 1)) {
    if (/(?:^|[$,;])$/.test(asked.slice(0, at)) && /^(?:$|[$.,;?])/.test(asked.slice(at + head.length))) return label[2].trim();
  }
  return null;
}

function gradeAnswer(studentRaw, answerRaw, options = {}) {
  const value = afterFunctionLabel(studentRaw, answerRaw, options.question);
  if (value !== null) return gradeAnswer(value, answerRaw, options);
  // Before a derivative's label is dropped: `f_x(2,-2)=` and `\sigma_x=` are
  // names in a list whose pin gives them.
  const pinned = pinNamedReading(studentRaw, answerRaw, options);
  if (pinned !== null) return gradeAnswer(pinned, answerRaw, options);
  const keyed = keyNamedReading(studentRaw, answerRaw);
  if (keyed !== null) return gradeAnswer(keyed.response, keyed.key, options);
  const unlabelled = withoutDerivativeLabels(studentRaw, answerRaw, options.form);
  const constant = NUMBER_KEY_EXEMPT_FORM.test(String(options.form ?? '')) ? null : constantWithUnit(unlabelled, answerRaw);
  if (constant !== null) {
    const verdict = gradeAnswer(constant.value, answerRaw, options);
    return verdict === 'correct' ? 'unit' : verdict;
  }
  const quantity = PLAIN_NUMBER_KEY.test(String(answerRaw ?? '').trim()) ? flatRate(unlabelled) : unlabelled;
  const verdict = gradeUnlabelled(quantity, answerRaw, options);
  if (verdict === 'incorrect' || verdict === 'invalid') {
    const list = wrappedList(unlabelled, answerRaw);
    if (list !== null) {
      const inner = gradeUnlabelled(list.inner, answerRaw, options);
      if ((list.count > 2 || (/^\s*(?:\\left\s*)?\(/.test(unlabelled) && asksForPair(options.question))) && inner !== 'invalid') return inner;
      if (inner === 'correct' || inner === 'form') return 'form';
    }
  }
  if ((verdict === 'incorrect' || verdict === 'invalid')
    && (rightIntervalForChain(unlabelled, answerRaw, options) || rightUnnamedTuple(unlabelled, answerRaw, options) !== null)) return 'form';
  return verdict === 'incorrect' && unsolvedBehindExponential(unlabelled, answerRaw, options) ? 'form' : verdict;
}

/**
 * Under `solved:y`, a LIST of the right curves with `y` still inside a logarithm or an
 * exponent: `e^{xy}=\frac12` for `y=-\frac{\ln2}{x}`. Every other unsolved
 * equation of the key's curve is a constant multiple of the key once its
 * denominators are cleared, compares equal, and is refused by the token as
 * `form`; no multiple relates these two, so the source's own level curves
 * graded `incorrect` (Calculus Volume 3 §4.1, December 22, 2026). The
 * response's equation is that curve when, at sample values of the key's other
 * letters, it holds at the key's `y`, changes sign there, and changes sign
 * nowhere else along `y` — so a second branch (`(e^{xy}-3)(y-1)=0`) stays
 * `incorrect`. Every key member takes its own response member. A key of one
 * equation keeps the reading it had.
 * Only an `incorrect` is ever raised, and never past `form`.
 */
function unsolvedBehindExponential(studentRaw, answerRaw, options) {
  const { tokens, valid } = parseAnswerForm(options.form);
  const token = valid ? tokens.find((entry) => SOLVED_TOKEN.test(entry)) : undefined;
  if (!token || studentRaw == null || answerRaw == null || !/\\(?:ln|log|exp)(?![a-zA-Z])|\^/.test(String(studentRaw))) return false;
  const variable = token.match(SOLVED_TOKEN)[1];
  const written = splitTopLevelCommas(String(studentRaw));
  const keys = splitTopLevelCommas(String(answerRaw)).map(parseValid);
  if (keys.length < 2 || written.length !== keys.length || keys.some((key) => !key)) return false;
  const solutions = keys.map(asVariableEquation);
  if (solutions.some((key) => key === null || key.variable !== variable || key.value.unknowns.includes(variable))) return false;
  const students = written.map(parseValid);
  if (students.some((student) => !student)) return false;
  const matches = (student, i) => equivalentAllowingVariableEquation(student, keys[i])
    || holdsOnlyAlong(student, variable, solutions[i].value);
  if (options.mode !== 'unordered' && options.unordered !== true) return students.every(matches);
  const unused = [...students];
  return keys.every((key, i) => {
    const at = unused.findIndex((student) => matches(student, i));
    if (at === -1) return false;
    unused.splice(at, 1);
    return true;
  });
}

/** Is `equation`, with `variable` inside a logarithm or an exponent, satisfied by `variable` = `value` and by nothing else? */
function holdsOnlyAlong(equation, variable, value) {
  if (equation.operator !== 'Equal' || equation.ops?.length !== 2) return false;
  if (!containsLogarithm(equation) && !equation.ops.some(variableExponent)) return false;
  const letters = value.unknowns;
  const unknowns = [...new Set(equation.ops.flatMap((side) => side.unknowns))];
  if (!unknowns.includes(variable) || unknowns.some((name) => name !== variable && !letters.includes(name))) return false;
  const relation = ce.box(['Subtract', equation.ops[0], equation.ops[1]]);
  const real = (sample) => (Number.isFinite(sample?.re) && Math.abs(sample.im ?? 0) <= SAMPLE_TOLERANCE ? sample.re : null);
  let agreed = 0;
  try {
    for (const sign of letters.length ? [1, -1] : [1]) {
      for (let i = 0; i < SAMPLE_POINTS.length; i += 1) {
        const assignment = {};
        letters.forEach((name, j) => { assignment[name] = sign * SAMPLE_POINTS[(i + 2 * j) % SAMPLE_POINTS.length]; });
        const on = real(sampleValue(value, assignment));
        if (on === null) continue;
        const along = (at) => real(sampleValue(relation, { ...assignment, [variable]: at }));
        const here = along(on);
        // A logarithm typed for the key's curve may be real on part of it.
        if (here === null) continue;
        const side = (direction) => ODD_ROOT_OFFSETS.flatMap((offset) => [offset, offset * Math.abs(on)])
          .filter((offset) => offset > 0).map((offset) => along(on + direction * offset)).filter((sample) => sample !== null);
        const [above, below] = [side(1), side(-1)];
        if (above.length === 0 || below.length === 0 || Math.abs(here) > SAMPLE_TOLERANCE * Math.max(1, Math.abs(on))) return false;
        const up = Math.sign(above[0]);
        if (up === 0 || above.some((sample) => Math.sign(sample) !== up) || below.some((sample) => Math.sign(sample) !== -up)) return false;
        agreed += 1;
      }
    }
  } catch {
    return false;
  }
  return agreed >= (letters.length ? SAMPLES_REQUIRED : 1);
}

function gradeUnlabelled(studentRaw, answerRaw, options = {}) {
  // A solution set of ONE member keyed `unordered` — "find all critical
  // points" where there is one — is that member: checkUnordered reads only
  // lists of two or more, so `2` graded `incorrect` against the key `2`
  // (Calculus Volume 1 4.3, December 14, 2026). It is graded as the same key
  // with no mode.
  if ((options.mode === 'unordered' || options.unordered === true) && answerRaw != null
    && splitTopLevelCommas(String(answerRaw)).length === 1) {
    const { mode, unordered, ...scalar } = options;
    return gradeAnswer(studentRaw, answerRaw, scalar);
  }
  const event = afterProbabilityLabel(studentRaw, answerRaw);
  if (event !== null) return gradeAnswer(event, answerRaw, options);
  const equations = tupleForEquations(studentRaw, answerRaw);
  if (equations !== null) return gradeAnswer(equations, answerRaw, options);
  const readings = namedMemberReadings(studentRaw, answerRaw, options);
  if (readings !== null) {
    const verdicts = readings.map((reading) => gradeAnswer(reading, answerRaw, options));
    return verdicts.find((verdict) => verdict === 'correct') ?? verdicts.find((verdict) => verdict === 'form' || verdict === 'unit') ?? verdicts[0];
  }
  // A point typed with its letter, `Q(0,2)` or `Q=(0,2)`, is the point.
  const lettered = letteredPoint(studentRaw, answerRaw);
  if (lettered !== null) return gradeAnswer(lettered, answerRaw, options);
  // A vector, in either writing, is graded per component (vectorVerdict).
  const vector = vectorVerdict(studentRaw, answerRaw, options);
  if (vector !== null) return vector.verdict;
  // A line's symmetric equations are compared as the line (lineVerdict).
  const line = lineVerdict(studentRaw, answerRaw, options);
  if (line !== null) return line;
  if (unevaluatedOperator(studentRaw, answerRaw) !== null) return 'form';
  // `\\cos x=\\sum…` against a series key: the source prints its answers so,
  // and the series after the one `=` is what is graded (Calculus Volume 2
  // §6.3, December 22, 2026 — it was `incorrect` before the right series).
  // `p_4(\\frac{\\pi}{12})=0.9659` and `S_{10}(2\\pi)=…`: a subscripted name at a
  // CONSTANT argument is a label too (the 6.3 re-checker; FUNCTION_APPLICATION_RE
  // reads only a letter or a numeral there).
  if (studentRaw != null && answerRaw != null && !String(answerRaw).includes('=')) {
    const valueLabel = CONSTANT_APPLICATION_LABEL_RE.exec(String(studentRaw));
    if (valueLabel && !String(studentRaw).slice(valueLabel[0].length).includes('=')) {
      return gradeAnswer(String(studentRaw).slice(valueLabel[0].length), answerRaw, options);
    }
  }
  const afterEquals = seriesAfterEquals(studentRaw, answerRaw);
  if (afterEquals !== null) return gradeAnswer(afterEquals, answerRaw, options);
  // A template with nothing typed into it is `invalid`, as everywhere; one
  // with something typed, a bound still open, stays `form` (Calculus Volume
  // 3 §7.4, December 23, 2026).
  if (notOneSigmaAgainstSeriesKey(studentRaw, answerRaw)) {
    return String(studentRaw).replace(/\\placeholder|\\sum|[\s{}_^]/g, '') === '' ? 'invalid' : 'form';
  }
  if (letterAgainstNumberKey(studentRaw, answerRaw, options)) return 'form';
  if (decimalOfInverseTrigKey(studentRaw, answerRaw, options)) return 'form';
  const differential = differentialVerdict(studentRaw, answerRaw, options) ?? totalDifferentialVerdict(studentRaw, answerRaw, options);
  if (differential !== null) return differential.verdict;
  const constant = constantVerdict(studentRaw, answerRaw, options);
  if (constant !== null) return constant.verdict;
  const solution = solutionVerdict(studentRaw, answerRaw, options);
  if (solution !== null) return solution.verdict;
  const charge = chargeVerdict(studentRaw, answerRaw, options.form);
  if (charge) return charge.verdict;
  const signLast = signLastVerdict(studentRaw, answerRaw, options.form);
  if (signLast !== null) return signLast;
  const wholeNumeral = wholeNumeralVerdict(studentRaw, answerRaw, options);
  if (wholeNumeral !== null) return wholeNumeral;
  const measured = measuredVerdict(studentRaw, answerRaw, options);
  if (measured !== null) return stemEcho(measured, studentRaw, answerRaw, options) ? 'incorrect' : measured.verdict;
  const reading = readingVerdict(studentRaw, answerRaw, options);
  if (reading !== null) return reading.verdict;
  const timesTyped = letterTimes(studentRaw, answerRaw, options.form);
  if (timesTyped !== null) return checkAnswer(timesTyped, answerRaw, options);
  const family = integerFamilyVerdict(studentRaw, answerRaw, options);
  if (family !== null) return family;
  // A ± response is the set of its two branches (plusMinusExpansion). A key
  // written with ± itself is not read this way — none is authored.
  const branches = plusMinusExpansion(studentRaw);
  // … unless it is a domain written by its excluded points (`x\ne\pm3`),
  // which the solution-set reading below decides.
  if (branches && !String(answerRaw ?? '').match(PLUS_MINUS) && !excludedPointsSet(setWriting(studentRaw))) {
    const keyMembers = splitTopLevelCommas(answerRaw ?? '');
    if (keyMembers.length < 2 || keyMembers.length !== branches.length || commasAreAllGrouping(answerRaw)) {
      return 'incorrect';
    }
    return checkAnswer(branches.join(', '), answerRaw, { ...options, mode: 'unordered' });
  }
  const percentKey = preprocess(answerRaw ?? '').match(PERCENT_KEY);
  if (percentKey && parseAnswerForm(options.form).tokens.includes('percent')) {
    // `\approx13\%` is the rounded percent, as `\approx3.32` is the number.
    studentRaw = String(studentRaw ?? '').replace(APPROX_PREFIX, (match, label) => (label ? `${label}=` : ''));
    // Under `percent`, `4.5` against `4.5\%` is the form the ask names with
    // the sign missing: 'form' ("as a percent, with the % sign"), never
    // 'incorrect'. Only when the typed number IS the key's number.
    const verdict = gradeResponse(studentRaw, answerRaw, options);
    if (verdict !== 'incorrect') return verdict;
    return gradeResponse(studentRaw, percentKey[1], {}) === 'correct' ? 'form' : verdict;
  }
  const keyMembers = tupleKeyMembers(answerRaw);
  const coordinates = keyMembers && labelledCoordinates(studentRaw, keyMembers.length);
  if (coordinates) return checkAnswer(`(${coordinates.join(',')})`, answerRaw, options);
  if (boundNumbers(answerRaw) !== null) {
    // A money bound, `s\geq\$4,000,000` against `s\ge4000000` (Elementary
    // Algebra 3.6): the `\$` in front of a number in an inequality or interval
    // is the same currency label a bare-number key drops, and it parsed
    // 'invalid'. Only a `\$` directly before a numeral goes.
    const unpriced = String(studentRaw ?? '').replace(BOUND_CURRENCY, '');
    const setVerdict = solutionSetVerdict(unpriced, answerRaw, options) ?? halfPlaneVerdict(unpriced, answerRaw, options);
    if (setVerdict !== null) return setVerdict;
    const verdict = gradeResponse(unpriced, answerRaw, options);
    if (verdict !== 'incorrect' && verdict !== 'invalid') return verdict;
    if (degreeMarksDropped(unpriced, answerRaw, options)) return 'form';
    return unitCoordinates(unpriced, answerRaw, options) ? 'unit' : verdict;
  }
  const keyText = preprocess(answerRaw ?? '');
  if (!PLAIN_NUMBER_KEY.test(keyText)) {
    if (approximableMembers(keyText)) {
      studentRaw = String(studentRaw ?? '').replace(APPROX_MEMBER_PREFIX, (match, lead, label) => `${lead}${label ? `${label}=` : ''}`);
    }
    const verdict = gradeResponse(studentRaw, answerRaw, options);
    if (verdict === 'incorrect' && exactMembersOfRoundedList(studentRaw, answerRaw, options.form,
      options.unordered === true || options.mode === 'unordered')) return 'form';
    // The right exponential model with its decimals not yet rounded as the
    // key rounds them is `form` (overPreciseModel), never `correct`.
    if (verdict === 'incorrect' && parseAnswerForm(options.form).tokens.includes('exponential-model')
      && overPreciseModel(studentRaw, answerRaw)) return 'form';
    // The right degree count with the mark left off is `form`
    // (degreeMarksRestored).
    if ((verdict === 'incorrect' || verdict === 'invalid') && degreeMarksDropped(studentRaw, answerRaw, options)) return 'form';
    if ((verdict !== 'incorrect' && verdict !== 'invalid')
      || (asFraction(keyText) === null && asMixedNumber(keyText) === null)) return verdict;
    const tail = String(studentRaw ?? '').trim().match(FRACTION_UNIT_TAIL);
    return tail && gradeResponse(tail[1], answerRaw, options) === 'correct' ? 'unit' : verdict;
  }
  const unpriced = (studentRaw ?? '')
    .replace(APPROX_PREFIX, (match, label) => (label ? `${label}=` : ''))
    .replace(CURRENCY_PREFIX, '$1');
  const verdict = gradeResponse(unpriced, answerRaw, options);
  if (verdict !== 'incorrect' && verdict !== 'invalid') return verdict;
  if (verdict === 'incorrect' && exactValueOfRoundedKey(unpriced, answerRaw, options.form)) return 'form';
  // A fraction with the unit, `\frac{9}{4}\text{ feet}` against `2.25`, is
  // the right number with a unit too (Precalculus 10.3, October 6, 2026).
  const tail = preprocess(unpriced).match(UNIT_TAIL) ?? String(unpriced ?? '').trim().match(FRACTION_UNIT_TAIL);
  if (tail && gradeResponse(tail[1], answerRaw, options) === 'correct') return 'unit';
  return verdict;
}

const LONE_SUPERSCRIPT = /\^\s*(?:[+\-*]|\{\s*[+\-*]\s*\})/;
function gradeResponse(rawStudent, answerRaw, options = {}) {
  const studentRaw = bracketsAsParentheses(rawStudent);
  let student = preprocess(studentRaw);
  if (!student) return 'empty';

  // An unfilled box in a fraction/exponent shows up as \placeholder{}.
  if (student.includes('\\placeholder')) return 'invalid';

  if (options.unordered === true || options.mode === 'unordered') {
    return withListForm(checkUnordered(studentRaw, answerRaw), studentRaw, options.form);
  }

  const asList = checkOrderedList(studentRaw, answerRaw);
  if (asList !== null) return withListForm(asList, studentRaw, options.form);

  const written = student;
  student = readFunctionNotation(readExpressionLabel(readLabelChain(student, answerRaw), answerRaw));
  if (!student) return 'invalid';

  let studentExpr;
  try {
    studentExpr = parseLatex(student);
  } catch {
    return 'invalid';
  }
  if (!studentExpr.isValid) return 'invalid';
  // A sign or a star left alone in an exponent (`T^-`, `T^*`) is an operator
  // the engine drops from a product, so `LT^-` graded `correct` against `L`.
  if (LONE_SUPERSCRIPT.test(student) && !LONE_SUPERSCRIPT.test(preprocess(answerRaw ?? ''))) return 'invalid';

  let answerExpr;
  try {
    // The key's brackets read as the response's do: `x^{\cot x}\cdot\left[…\right]`
    // parsed as a list times a power, NaN at every point, and its right
    // rewriting in parentheses graded `incorrect` (Calculus Volume 1
    // chapter 3 preparation, December 14, 2026).
    answerExpr = parseLatex(readFunctionNotation(preprocess(bracketsAsParentheses(answerRaw))));
  } catch {
    return 'incorrect';
  }
  if (!answerExpr.isValid) {
    // Author error, not student error — surface it during authoring.
    console.warn(`FillIn: answer prop is not valid LaTeX math: ${answerRaw}`);
    return 'incorrect';
  }

  if (!equivalentAllowingVariableEquation(studentExpr, answerExpr)
    && !conversionMatchesKey(written, answerRaw, options.form)) {
    // A tuple with too many members may be a digit-grouping misread — retry
    // the arity-reconciled readings once. Each candidate has strictly fewer
    // commas than the response, so the recursion cannot loop.
    for (const candidate of groupedTupleRewrites(studentRaw, answerRaw)) {
      const verdict = checkAnswer(candidate, answerRaw, options);
      if (verdict === 'correct' || verdict === 'form') return verdict;
    }
    return 'incorrect';
  }
  // Right value, wrong shape: report the form so the feedback names what to
  // change. The form reads the same function-notation-normalized writing the
  // value was graded on — a label the value check ignored must not be the
  // shape the form check rejects, and a labelled equation keeps its equation
  // reading (formAcceptedAsWritten). Checked last so a learner whose value
  // is wrong is never told to reduce a fraction that was not the answer.
  return formAcceptedAsWritten(written, options.form, answerRaw) ? 'correct' : 'form';
}

