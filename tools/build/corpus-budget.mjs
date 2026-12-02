/**
 * The word budget of the documents an agent reads before it works.
 *
 * Every run teaches rules, and until November 26, 2026 a rule was only ever
 * added: the Chemistry subject playbook reached 37,900 words in seventeen
 * days, about 55,000 tokens an author had to read and obey before writing
 * one page. Three consolidations had been done by hand (Microbiology in
 * September, math in October, Chemistry in November), each after the fact.
 * This gate makes the consolidation part of every close-out
 * (docs/briefs/consolidate.md): a document over its budget fails `npm test`,
 * so a run that adds a rule past the budget cuts one before it commits.
 *
 * Two budgets, both in `data/corpus-budget.json`:
 *
 *   documents  one number of words per operative document. Every Markdown
 *              file under `docs/` and the three agent files at the root must
 *              be listed here or under `unbudgeted` with its reason, so a
 *              new document has a budget the day it lands.
 *   readers    what ONE agent reads before it writes: a list of documents,
 *              each whole or cut to named sections, and the words they may
 *              come to together. This is the number that answers "will the
 *              author still be reading at the end": a document can hold
 *              form sections an author opens only when the run facts name
 *              them, and those count against the document, not the reader.
 *   headroom   every budget is a CONSOLIDATED SIZE plus a headroom the
 *              tool works out from it: `percent` of the size, rounded up to
 *              the next `roundTo` words. The numbers under `documents` and
 *              each reader's `words` are the sizes. A run spends headroom
 *              on a rule a reader asked for without asking Derek. A
 *              document with `duePercent` of its headroom spent is DUE: it
 *              is consolidated back to its size between runs, before the
 *              next one opens (`--due` exits 1 for a recipe's first step).
 *              Only past the whole headroom does the gate fail, and then
 *              the run consolidates before it commits.
 *
 *              Why a share and not a number of words: from November 26 to
 *              December 1, 2026 every budget stood at the words in use, and
 *              then four playbooks kept 150 words. One section (15.3) spent
 *              148 of them; the recipe, which kept none, was at its budget
 *              twice in a day; the playbook was consolidated twice in two
 *              days, for 213 and 337 words; and eight "For Derek" items
 *              were about room. Sections 12.3–15.3 put about 600 words into
 *              what an author always reads and about 270 into the recipe:
 *              three percent of either is one Knowledge Check block of
 *              lessons, and the half that makes a document due is about two
 *              chapters.
 *
 * Usage:
 *   node tools/build/corpus-budget.mjs              print both tables; exit 1 over budget
 *   node tools/build/corpus-budget.mjs --due        the same, and exit 1 when a document or a
 *                                                   reader is due for consolidation
 *   node tools/build/corpus-budget.mjs --tighten    lower each consolidated size to the words now
 *                                                   in use (after a consolidation); never raises one
 *   node tools/build/corpus-budget.mjs --json       the same numbers as JSON
 *
 * A consolidated size is raised by hand, by Derek's decision, never by this
 * tool. One raise stands approved (docs/briefs/consolidate.md, close-out
 * step 3): a new form section or shape row he approves raises its playbook's
 * size by the words it lands with, and a reader's only by a row's line in the
 * table of shapes — the rest is read on demand, in each reader's `except`
 * list (tools/source/chemistry-shapes.test.mjs holds the lists to the
 * playbook).
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseCliArgs } from '../lib/cli.mjs';
import { walkMarkdown } from '../lib/content.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const BUDGET_FILE = 'data/corpus-budget.json';
/** The agent files at the repository root: read first, acted on unchecked. */
export const ROOT_DOCS = ['AGENTS.md', 'CLAUDE.md'];

/** Words as `wc -w` counts them: runs of non-whitespace. */
export function countWords(text) {
  const words = text.match(/\S+/g);
  return words ? words.length : 0;
}

/**
 * The sections of a Markdown document: each heading's level, its text, and
 * the lines from the heading to the next heading of the same or a higher
 * level (so a `##` section holds its `###` subsections). A `#` line inside a
 * fenced code block is not a heading.
 */
export function sections(text) {
  const lines = text.split('\n');
  const headings = [];
  let fenced = false;
  lines.forEach((line, index) => {
    if (/^\s*(```|~~~)/.test(line)) fenced = !fenced;
    if (fenced) return;
    const match = /^(#{1,6})\s+(.*?)\s*$/.exec(line);
    if (match) headings.push({ level: match[1].length, title: match[2], start: index });
  });
  return headings.map((heading, i) => {
    const next = headings.slice(i + 1).find((later) => later.level <= heading.level);
    const end = next ? next.start : lines.length;
    return { ...heading, end, text: lines.slice(heading.start, end).join('\n') };
  });
}

/**
 * The one section a name picks: a heading whose text is the name, or begins
 * with it (the form sections carry their token after a colon). A name that
 * picks no heading, or two, is an error — the reader map names what an agent
 * is told to read, and a renamed heading must fail here, not read as zero.
 */
export function sectionNamed(text, name, file = 'the document') {
  const all = sections(text);
  const exact = all.filter((section) => section.title === name);
  const found = exact.length ? exact : all.filter((section) => section.title.startsWith(name));
  if (found.length !== 1) {
    throw new Error(`${file}: "${name}" names ${found.length} headings; a reader's section must name exactly one`);
  }
  return found[0];
}

/**
 * The words of one entry of a reader's list: the whole file, only the named
 * sections, or the file without the named sections. `except` sections may
 * nest inside one another; each line is dropped once.
 */
export function entryWords(text, { only, except } = {}, file = 'the document') {
  if (only && except) throw new Error(`${file}: a reader's entry takes "only" or "except", not both`);
  if (only) {
    const lines = text.split('\n');
    const keep = new Set();
    for (const name of only) {
      const section = sectionNamed(text, name, file);
      for (let i = section.start; i < section.end; i += 1) keep.add(i);
    }
    return countWords(lines.filter((_, i) => keep.has(i)).join('\n'));
  }
  if (except) {
    const lines = text.split('\n');
    const drop = new Set();
    for (const name of except) {
      const section = sectionNamed(text, name, file);
      for (let i = section.start; i < section.end; i += 1) drop.add(i);
    }
    return countWords(lines.filter((_, i) => !drop.has(i)).join('\n'));
  }
  return countWords(text);
}

/** Every document the budget must account for, as repository-relative paths. */
export function operativeDocs(repositoryRoot = root) {
  const docs = walkMarkdown(path.join(repositoryRoot, 'docs'))
    .map((absolute) => path.relative(repositoryRoot, absolute).split(path.sep).join('/'));
  return [...ROOT_DOCS.filter((name) => existsSync(path.join(repositoryRoot, name))), ...docs].sort();
}

/**
 * Measure the corpus against a budget. Returns the rows of both tables and
 * the problems: a document over budget, a reader over budget, a document
 * with no budget, a budget or an exemption for a file that is gone, a
 * reader's section that no longer exists. `readText` and `docs` are
 * injectable for the tests.
 */
export function measure(budget, {
  docs = operativeDocs(),
  readText = (file) => readFileSync(path.join(root, file), 'utf8'),
  // A document absent from this checkout but exempt by name (a gitignored
  // local file) is not a stale exemption.
  fileExists = (file) => existsSync(path.join(root, file)),
} = {}) {
  const problems = [];
  const documents = budget.documents || {};
  const unbudgeted = budget.unbudgeted || {};
  const rule = headroomRule(budget);
  const isExempt = (file) => Object.keys(unbudgeted).some((pattern) => (
    pattern.endsWith('/') ? file.startsWith(pattern) : file === pattern));

  const documentRows = [];
  for (const file of docs) {
    if (isExempt(file)) continue;
    if (!Object.hasOwn(documents, file)) {
      problems.push(`${file} has no budget: add it to "documents" in ${BUDGET_FILE} at the words it has now, or to "unbudgeted" with the reason no agent reads it before working`);
      continue;
    }
    const row = budgetRow({ file, words: countWords(readText(file)), size: documents[file] }, rule);
    documentRows.push(row);
    if (row.over) {
      problems.push(`${file} is ${row.words} words, ${row.words - row.limit} over its budget of ${row.limit} (${row.size} consolidated + ${row.headroom} of headroom): consolidate it back to ${row.size} words (docs/briefs/consolidate.md, "Consolidating a whole document") before committing — only Derek raises a consolidated size, and a new form section or shape row he approved raises it by its own words`);
    }
  }
  for (const file of Object.keys(documents)) {
    if (!docs.includes(file)) problems.push(`${BUDGET_FILE} budgets ${file}, which does not exist`);
    if (isExempt(file)) problems.push(`${BUDGET_FILE} lists ${file} under both "documents" and "unbudgeted"`);
  }
  for (const pattern of Object.keys(unbudgeted)) {
    const live = pattern.endsWith('/') ? docs.some((file) => file.startsWith(pattern)) : docs.includes(pattern) || !fileExists(pattern);
    if (!live) problems.push(`${BUDGET_FILE} exempts ${pattern}, which matches no document`);
  }

  const readerRows = [];
  for (const [name, reader] of Object.entries(budget.readers || {})) {
    let words = 0;
    const parts = [];
    for (const entry of reader.reads) {
      if (!docs.includes(entry.file)) {
        problems.push(`reader "${name}" reads ${entry.file}, which does not exist`);
        continue;
      }
      try {
        const count = entryWords(readText(entry.file), entry, entry.file);
        words += count;
        parts.push({ file: entry.file, words: count });
      } catch (error) {
        problems.push(`reader "${name}": ${error.message}`);
      }
    }
    const row = budgetRow({ name, words, size: reader.words, parts }, rule);
    readerRows.push(row);
    if (row.over) {
      problems.push(`reader "${name}" reads ${words} words, ${words - row.limit} over its budget of ${row.limit} (${row.size} consolidated + ${row.headroom} of headroom): an agent of this kind reads all of it before it writes — consolidate what it reads (docs/briefs/consolidate.md); a section read on demand belongs in the entry's "except"; the one raise is the table line of a new shape row Derek approved`);
    }
  }
  const due = [...documentRows, ...readerRows].filter((row) => row.due);
  return { documentRows, readerRows, problems, due, rule };
}

/**
 * The headroom rule of a budget file: `{ percent, roundTo, duePercent }`
 * under `headroom`. A file with no `headroom` gives none, and every size is
 * then a hard limit.
 */
export function headroomRule(budget) {
  if (!budget.headroom) return { percent: 0, roundTo: 1, duePercent: 100 };
  const { percent, roundTo = 1, duePercent = 50 } = budget.headroom;
  const whole = (n, least) => Number.isInteger(n) && n >= least;
  if (!(typeof percent === 'number' && percent >= 0 && percent <= 25)) {
    throw new Error(`${BUDGET_FILE}: "headroom.percent" must be a share of a document's size from 0 to 25`);
  }
  if (!whole(roundTo, 1)) throw new Error(`${BUDGET_FILE}: "headroom.roundTo" must be a whole number of words, 1 or more`);
  if (!(whole(duePercent, 1) && duePercent <= 100)) throw new Error(`${BUDGET_FILE}: "headroom.duePercent" must be a whole number from 1 to 100`);
  return { percent, roundTo, duePercent };
}

/**
 * The headroom of one consolidated size: `percent` of it, rounded up to the
 * next `roundTo` words, so a short brief still has room for a sentence.
 */
export function headroomFor(size, { percent, roundTo }) {
  if (!percent) return 0;
  return Math.max(roundTo, Math.ceil((size * percent) / 100 / roundTo) * roundTo);
}

/**
 * One row of either table: the words in use against a consolidated size and
 * its headroom. `spent` is what stands above the size (never more than the
 * headroom), `due` says the consolidation falls before the next run, `over`
 * that the gate fails.
 */
export function budgetRow({ words, size, ...rest }, rule) {
  const headroom = headroomFor(size, rule);
  const limit = size + headroom;
  const spent = Math.max(0, Math.min(headroom, words - size));
  const over = words > limit;
  const due = !over && headroom > 0 && spent * 100 >= headroom * rule.duePercent;
  return { ...rest, words, size, headroom, limit, spent, due, over };
}

/**
 * Each consolidated size lowered to the words in use, where a consolidation
 * (or a rule become a gate) took the document under it; never raised. The
 * headroom follows the size.
 */
export function tightened(budget, { documentRows, readerRows }) {
  const next = structuredClone(budget);
  const changes = [];
  for (const { file, words, size } of documentRows) {
    if (words < size) {
      next.documents[file] = words;
      changes.push(`${file}: ${size} → ${words}`);
    }
  }
  for (const { name, words, size } of readerRows) {
    if (words < size) {
      next.readers[name].words = words;
      changes.push(`reader "${name}": ${size} → ${words}`);
    }
  }
  return { next, changes };
}

function table(rows, label) {
  const width = Math.max(...rows.map((row) => row[label].length), 10);
  const number = (n) => n.toLocaleString('en-US').padStart(7);
  return rows.map((row) => {
    const state = row.over ? `OVER by ${row.words - row.limit}` : `${row.limit - row.words} left`;
    const spent = row.headroom ? `${row.spent} of ${row.headroom} headroom spent` : 'no headroom';
    return `  ${row[label].padEnd(width)} ${number(row.words)} / ${number(row.size)} + ${row.headroom.toLocaleString('en-US').padStart(5)}  ${state.padEnd(11)} (${spent})${row.due ? '  DUE' : ''}`;
  }).join('\n');
}

function main() {
  const cli = parseCliArgs(process.argv.slice(2), { boolFlags: ['tighten', 'json', 'due'], positional: { max: 0 } });
  const budgetPath = path.join(root, BUDGET_FILE);
  const budget = JSON.parse(readFileSync(budgetPath, 'utf8'));
  const result = measure(budget);
  if (cli.bool('json')) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    const total = result.documentRows.reduce((sum, row) => sum + row.words, 0);
    console.log(`Operative documents: ${result.documentRows.length} files, ${total.toLocaleString('en-US')} words (words / consolidated size + headroom)`);
    console.log(table([...result.documentRows].sort((a, b) => b.words - a.words), 'file'));
    console.log('\nReaders: what one agent reads before it writes (words / consolidated size + headroom)');
    console.log(table(result.readerRows, 'name'));
  }
  if (cli.bool('tighten')) {
    if (result.problems.length) {
      console.error('\nNot tightened: fix these first.');
    } else {
      const { next, changes } = tightened(budget, result);
      if (changes.length) {
        writeFileSync(budgetPath, `${JSON.stringify(next, null, 2)}\n`);
        console.log(`\nTightened ${changes.length} consolidated size(s):\n  ${changes.join('\n  ')}`);
      } else {
        console.log('\nNothing to tighten.');
      }
    }
  }
  if (result.problems.length) {
    console.error(`\ncorpus:budget — ${result.problems.length} problem(s):`);
    for (const problem of result.problems) console.error(`  ✗ ${problem}`);
    process.exit(1);
  }
  const names = result.due.map((row) => row.file || `reader "${row.name}"`);
  if (!cli.bool('json')) {
    console.log('\ncorpus:budget — every document and every reader is inside its budget.');
    if (names.length) {
      console.log(`\nDue for consolidation — ${result.rule.duePercent}% or more of the headroom is spent. Name each under the history's "Next", not "For Derek", and consolidate it in its own session before the next run opens (docs/briefs/consolidate.md, "Consolidating a whole document"):\n  ${names.join('\n  ')}`);
    }
  }
  if (cli.bool('due') && names.length) {
    console.error(`\ncorpus:budget --due — ${names.length} due: consolidate before this run adds a word.`);
    process.exit(1);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main();
  } catch (error) {
    console.error(`corpus:budget: ${error.message}`);
    process.exit(2);
  }
}
