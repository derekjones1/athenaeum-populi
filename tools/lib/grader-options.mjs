/**
 * The grading rules a page's book sets, for every tool that grades an item
 * the way its page does. data/grader.json is the one list; the fillin
 * shortcode reads the same file for the page itself.
 *
 *   checkAnswer(response, key, { mode, form, ...graderOptionsFor(file) })
 *
 * `realVariables` — a calculus book, or a calculus-based one (Physics 1) —
 * gives `{ variables: 'real' }`: a variable under a radical is not assumed
 * nonnegative, and `|x|` for `x` beside a radical is another function
 * (assets/js/lib/math/check-answer.mjs, `realVariables`). Every other book
 * gives `{}`.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const RULES = JSON.parse(readFileSync(fileURLToPath(new URL('../../data/grader.json', import.meta.url)), 'utf8'));

/** The books graded over every real, as paths under content/. */
export const REAL_VARIABLE_BOOKS = Object.freeze([...RULES.realVariables]);

/** checkAnswer() options for an item of `file` (absolute, or relative to the repository or to content/). */
export function graderOptionsFor(file) {
  const path = `/${String(file ?? '').replaceAll('\\', '/')}`;
  return REAL_VARIABLE_BOOKS.some((book) => path.includes(`/${book}/`)) ? { variables: 'real' } : {};
}
