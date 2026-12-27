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
 * (docs/briefs/calculus/run.md). A seventh member is the item's `question`:
 * the grader reads it for the order its pin gives a list's names, for the
 * Jacobian asked, and for stem numbers, so a labelled response probed
 * without it is not graded as the page grades it (Calculus Volume 3 §5.6,
 * December 23, 2026: swapped names printed `correct` here and `incorrect` on
 * the page).
 *
 *   node tools/verify/probe-answer.mjs --runs <n> --file <cases.json>
 *
 * grades every case n times and prints the SET of verdicts each gave: the
 * engine has given one comparison both verdicts from call to call
 * (docs/subjects/math.md, "The engine's `isEqual()` guesses on hyperbolic
 * functions"), so a shape is ruled on many runs, never one. A sixth member
 * of a case is the verdict expected. Exit 1 when a case gave two verdicts
 * or not the one expected (docs/briefs/calculus/kc-run.md §1).
 *
 *   node tools/verify/probe-answer.mjs --page <content page> …
 *
 * grades by the rule of that page's book (data/grader.json): a calculus
 * page's variables run over every real, so `|x|` for `x` beside a radical is
 * refused there and taken on an algebra page. Give it in either form; every
 * probe of a calculus item does. The rule in force is printed first.
 *
 *   node tools/verify/probe-answer.mjs --page <content page> --item <line> '["<response>",…]'
 *
 * grades each response against the fill-in that stands at that line of the
 * page, by its own key, form, mode, `accept`, and question: nothing is copied,
 * so nothing is left out (December 27, 2026: probes of Physics 8.4 left out the
 * `accept` that a right form needed). A case may also be an object with the
 * item's own names, { response, answer, answerForm, answerMode, accept,
 * question, expected }. A case probed without its question, on a key or a
 * response the question can turn, is followed by a `note:` that says why
 * (`questionReads`); its verdict may not be the page's.
 */
import { readFileSync } from 'node:fs';
import { checkAnswer, parseAnswerForm } from '../../assets/js/lib/math/check-answer.mjs';
import { graderOptionsFor } from '../lib/grader-options.mjs';
import { shortcodes } from '../lib/content.mjs';

/** A case as the list `probe` reads; an object names an item's own parameters. */
const asList = (entry) => (Array.isArray(entry) || !entry ? entry
  : [entry.response, entry.answer ?? entry.key, entry.answerForm ?? entry.form, entry.answerMode ?? entry.mode, entry.accept, entry.expected, entry.question]);
const isCase = (entry) => { const list = asList(entry); return Array.isArray(list) && typeof list[0] === 'string' && typeof list[1] === 'string'; };

/**
 * What the grader reads in the question that could turn this verdict, or null:
 * said of a case probed without one. The letters are those outside a command
 * and outside upright text.
 */
export function questionReads(response, key, form = '') {
  const letters = (text) => new Set(String(text ?? '').replace(/\\(?:text|mathrm|operatorname)\s*\{[^{}]*\}|\\[A-Za-z]+/g, ' ').match(/[A-Za-z]/g) ?? []);
  if (/\\partial/.test(`${response}${key}`)) return 'which Jacobian it asks';
  if (/=/.test(response) && /[,;]/.test(key)) return 'the order it gives the names of a list';
  if (/\b(?:sig-figs|decimal-places):/.test(form ?? '')) return 'the numbers its stem prints, and the unit and the form its closing asks';
  const own = letters(key);
  if ([...letters(response)].some((letter) => !own.has(letter))) return 'the unit its closing names, and its own letters';
  if (/\\circ|°|\\pi/.test(`${response}${key}`)) return 'whether it speaks of degrees';
  return null;
}

/** The fill-in whose shortcode covers a line of a page, as a case with no response, or null. */
export function itemAt(markdown, line) {
  const lineOf = (index) => markdown.slice(0, index).split('\n').length;
  const item = shortcodes(markdown, 'fillin').find((sc) => lineOf(sc.index) <= line && line <= lineOf(sc.end ?? sc.index + String(sc.raw ?? sc.open ?? '').length));
  if (!item) return null;
  const { answer, answerForm, answerMode, accept, question } = item.params;
  return { answer, answerForm, answerMode, accept, question };
}

export function probe(cases, book = {}) {
  return cases.map(asList).map(([response, key, form, mode, accept, , question]) => {
    const reads = question ? null : questionReads(response, key, form);
    const noted = (row) => (reads ? { ...row, note: `probed without its question, where the grader reads ${reads}` } : row);
    let verdict;
    // A form the grader does not know is graded as no form at all: a ruling
    // probed under `interval` (no such token) passed every case, `(1-2,1)`
    // included (Calculus Volume 2 chapter 6, December 22, 2026).
    if (form && !parseAnswerForm(form).valid) {
      return noted({ response, key, form: [form, mode].filter(Boolean).join(' '), verdict: `unknown answerForm ${JSON.stringify(form)}` });
    }
    try {
      verdict = checkAnswer(response, key, { ...(form ? { form } : {}), ...(mode ? { mode } : {}), ...(accept ? { accept } : {}), ...(question ? { question } : {}), ...book });
    } catch (error) {
      verdict = `threw: ${error.message}`;
    }
    return noted({ response, key, form: [form, mode].filter(Boolean).join(' '), verdict: typeof verdict === 'object' ? JSON.stringify(verdict) : String(verdict) });
  });
}

/** Every case graded `runs` times: { response, key, form, verdicts, expected, ok } per case. */
export function probeMany(cases, runs = 25, book = {}) {
  const seen = cases.map(() => new Set());
  let notes = [];
  for (let i = 0; i < runs; i += 1) { const rows = probe(cases, book); notes = rows.map((row) => row.note); rows.forEach((row, k) => seen[k].add(row.verdict)); }
  return cases.map(asList).map((entry, k) => {
    const verdicts = [...seen[k]];
    const expected = entry[5] ?? null;
    return { response: entry[0], key: entry[1], form: [entry[2], entry[3]].filter(Boolean).join(' '), verdicts, expected, ok: verdicts.length === 1 && (!expected || verdicts[0] === expected), ...(notes[k] ? { note: notes[k] } : {}) };
  });
}

const argument = (name) => process.argv[process.argv.indexOf(name) + 1];
/** `--page <file>`: that book's rule, announced; {} without the flag. */
function pageRule() {
  if (!process.argv.includes('--page')) return {};
  const rule = graderOptionsFor(argument('--page'));
  console.log(`graded as ${argument('--page')}: ${rule.variables === 'real' ? 'variables over every real' : 'variables under a radical nonnegative'}`);
  return rule;
}

if (import.meta.url === `file://${process.argv[1]}` && process.argv.includes('--runs')) {
  const runs = Number(argument('--runs'));
  let cases;
  try {
    cases = JSON.parse(readFileSync(argument('--file'), 'utf8'));
    if (!Number.isInteger(runs) || runs < 1 || !Array.isArray(cases) || cases.some((entry) => !isCase(entry))) throw new Error('not --runs <n> --file <a JSON list of [response, key, form?, mode?, accept?, expected?, question?]>');
  } catch (error) {
    console.error(`probe-answer: ${error.message}`);
    process.exit(2);
  }
  const rows = probeMany(cases, runs, pageRule());
  for (const row of rows) {
    console.log(`${row.ok ? 'ok  ' : 'FAIL'} ${JSON.stringify(row.response)} vs ${JSON.stringify(row.key)} ${row.form} => ${row.verdicts.join(' | ')}${row.expected ? ` (expected ${row.expected})` : ''}`);
    if (row.note) console.log(`     note: ${row.note}`);
  }
  const bad = rows.filter((row) => !row.ok).length;
  console.log(bad ? `${bad} case(s) gave two verdicts or not the one expected` : `all ${rows.length} case(s): one verdict each over ${runs} run(s)`);
  process.exit(bad ? 1 : 0);
} else if (import.meta.url === `file://${process.argv[1]}`) {
  let cases;
  try {
    cases = JSON.parse(process.argv.slice(2).filter((entry, i, all) => !['--page', '--item'].includes(entry) && !['--page', '--item'].includes(all[i - 1]))[0] ?? '');
    if (process.argv.includes('--item')) {
      if (!process.argv.includes('--page')) throw new Error('--item <line> needs --page <content page>');
      const item = itemAt(readFileSync(argument('--page'), 'utf8'), Number(argument('--item')));
      if (!item) throw new Error(`no fill-in stands at line ${argument('--item')} of ${argument('--page')}`);
      if (!Array.isArray(cases) || cases.some((entry) => typeof entry !== 'string')) throw new Error('with --item the argument is a list of responses, ["<response>",…]');
      cases = cases.map((response) => ({ response, ...item }));
    }
    if (!Array.isArray(cases) || cases.some((entry) => !isCase(entry))) throw new Error('not a list of [response, key, form?]');
  } catch (error) {
    console.error(`probe-answer: the argument must be JSON like [["x+1","x+1","expanded"]] — ${error.message}`);
    process.exit(2);
  }
  for (const row of probe(cases, pageRule())) {
    console.log(`${JSON.stringify(row.response)} vs ${JSON.stringify(row.key)} ${row.form} => ${row.verdict}`);
    if (row.note) console.log(`  note: ${row.note}`);
  }
}
