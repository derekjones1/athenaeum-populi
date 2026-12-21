#!/usr/bin/env node
/**
 * Grade typed responses against a key through the real grader, before a key
 * or a ruling is written into a page.
 *
 *   node tools/verify/probe-answer.mjs '[["<response>","<key>","<answerForm>"],…]'
 *
 * The argument is JSON, so every LaTeX backslash is doubled. The third member
 * is optional, and a fourth is the item's `answerMode` (`"unordered"`: a
 * reordered list is graded as the page grades it), and a fifth the fill-in's
 * `accept` (further keys, `;;`-separated). Prints one line per case: the response, the key, the form, and
 * the verdict (`correct`, `form`, `unit`, `incorrect`, …). An author probes
 * the key as typed, the stem's own expression retyped, and a half-worked
 * line; a parent probes a new answer shape before ruling on it
 * (docs/briefs/calculus/run.md).
 */
import { checkAnswer } from '../../assets/js/lib/math/check-answer.mjs';

export function probe(cases) {
  return cases.map(([response, key, form, mode, accept]) => {
    let verdict;
    try {
      verdict = checkAnswer(response, key, { ...(form ? { form } : {}), ...(mode ? { mode } : {}), ...(accept ? { accept } : {}) });
    } catch (error) {
      verdict = `threw: ${error.message}`;
    }
    return { response, key, form: [form, mode].filter(Boolean).join(' '), verdict: typeof verdict === 'object' ? JSON.stringify(verdict) : String(verdict) };
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  let cases;
  try {
    cases = JSON.parse(process.argv[2] ?? '');
    if (!Array.isArray(cases) || cases.some((entry) => !Array.isArray(entry) || entry.length < 2)) throw new Error('not a list of [response, key, form?]');
  } catch (error) {
    console.error(`probe-answer: the argument must be JSON like [["x+1","x+1","expanded"]] — ${error.message}`);
    process.exit(2);
  }
  for (const row of probe(cases)) {
    console.log(`${JSON.stringify(row.response)} vs ${JSON.stringify(row.key)} ${row.form} => ${row.verdict}`);
  }
}
