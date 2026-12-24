/**
 * A fill-in under `answerForm="decimal-or-fraction"` whose key is a fraction
 * with no terminating decimal — 5/3, -2/9 — and whose stem never says an
 * exact value is wanted. The grader takes 1.667 for no such key: a learner
 * who rounds, as the form's name invites, is marked incorrect without having
 * been told (docs/subjects/calculus.md, ruling 48; Calculus Volume 1,
 * Chapter 6, seven items on one page, December 20, 2026).
 *
 * The stem passes when it holds the word "exact" in any case: "Enter the
 * exact value.", "Enter the exact value of the area.", "exact values".
 */
import { blankPreservingOffsets, maskCode, shortcodes } from '../lib/content.mjs';

/** The books the lint is an error on; add another by its path. */
export const EXACT_PIN_SCOPES = ['content/math/calculus-volume-1/', 'content/math/calculus-volume-2/', 'content/math/calculus-volume-3/', 'content/physical-sciences/physics-'];
export const exactPinInScope = (filename) => EXACT_PIN_SCOPES.some((scope) => String(filename ?? '').replace(/\\/g, '/').includes(scope));

const gcd = (a, b) => (b === 0n ? a : gcd(b, a % b));

/**
 * `{ numerator, denominator }` (BigInt, reduced, denominator positive) when
 * `answer` is one signed rational written `\frac{a}{b}`, `\tfrac`, `\dfrac`,
 * or `a/b` with integer a and b; otherwise null.
 */
export function readFractionKey(answer) {
  const s = String(answer ?? '').trim().replace(/\s+/g, '');
  const m = /^([+-]?)(?:\\[dt]?frac\{([+-]?\d+)\}\{([+-]?\d+)\}|\\[dt]?frac(\d)(\d)|([+-]?\d+)\/([+-]?\d+))$/.exec(s);
  if (!m) return null;
  let numerator = BigInt(m[2] ?? m[4] ?? m[6]);
  let denominator = BigInt(m[3] ?? m[5] ?? m[7]);
  if (denominator === 0n) return null;
  if (m[1] === '-') numerator = -numerator;
  if (denominator < 0n) { numerator = -numerator; denominator = -denominator; }
  const g = gcd(numerator < 0n ? -numerator : numerator, denominator) || 1n;
  return { numerator: numerator / g, denominator: denominator / g };
}

/** True when the reduced denominator has a prime factor other than 2 and 5. */
export function nonTerminating({ denominator }) {
  let d = denominator;
  while (d % 2n === 0n) d /= 2n;
  while (d % 5n === 0n) d /= 5n;
  return d !== 1n;
}

/** `[{ index, answer, question }]`, one per fill-in that wants the exact-value pin and lacks it. */
export function exactPinHits(src) {
  const text = maskCode(src).replace(/<!--[\s\S]*?-->/g, blankPreservingOffsets);
  const hits = [];
  for (const { params, index } of shortcodes(text, 'fillin')) {
    if (!String(params.answerForm ?? '').split(/\s+/).includes('decimal-or-fraction')) continue;
    const answer = String(params.answer ?? '');
    // A list key is out of scope: ruling 51 governs a list's stem, and a
    // comma-separated key is not one rational.
    // A point or a bracket vector — ONE parenthesized or angle-bracketed
    // tuple — is read by its members: a coordinate that does not terminate
    // wants the pin as a lone fraction does (5.6's centre of mass on Volume
    // 3's second Knowledge Check, December 23, 2026).
    if (params.answerMode) continue;
    const tuple = /^\s*(?:\(|\\left\(|\\langle)\s*([^()]*?)\s*(?:\)|\\right\)|\\rangle)\s*$/.exec(answer);
    if (answer.includes(',') && !tuple) continue;
    const members = tuple ? tuple[1].split(',').map((member) => member.trim()) : [answer];
    if (!members.some((member) => { const key = readFractionKey(member); return key && nonTerminating(key); })) continue;
    const question = String(params.question ?? '');
    if (/exact/i.test(question)) continue;
    // A stem that asks for an "expression" (3.1's "Find the simplified
    // expression for the average velocity", key 1/3): pinning an exact value
    // would tell the learner the expression is a constant.
    if (/\bexpression/i.test(question)) continue;
    hits.push({ index, answer, question });
  }
  return hits;
}
