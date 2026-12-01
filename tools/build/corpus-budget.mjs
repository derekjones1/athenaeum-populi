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
 *   headroom   the playbooks of the book being written, and the readers
 *              that read them, keep a standing margin: each budget stands
 *              `words` above the consolidated size, a run spends the margin
 *              on a rule a reader asked for without asking Derek, and the
 *              run that would go over cuts the document back to its FULL
 *              margin (docs/briefs/consolidate.md). At no margin, a needed
 *              sentence became a decision for Derek and the budget, not the
 *              lesson, chose where a lesson went (chapter 14, November 30,
 *              2026). `--tighten` keeps the margin above the words in use.
 *
 * Usage:
 *   node tools/build/corpus-budget.mjs              print both tables; exit 1 over budget
 *   node tools/build/corpus-budget.mjs --tighten    lower each budget to the words now used
 *                                                   (rounded up to the next hundred; a budget with
 *                                                   headroom to the words plus its headroom); never
 *                                                   raises one
 *   node tools/build/corpus-budget.mjs --json       the same numbers as JSON
 *
   * A budget is raised by hand, by Derek's decision, never by this tool. One
 * raise stands approved (docs/briefs/consolidate.md, close-out step 3): a new
 * form section or shape row he approves raises its playbook's budget by the
 * words it lands with, and a reader's only by a row's line in the table of
 * shapes — the rest is read on demand, in each reader's `except` list
 * (tools/source/chemistry-shapes.test.mjs holds the lists to the playbook).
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
  const margin = headroomOf(budget);
  const isExempt = (file) => Object.keys(unbudgeted).some((pattern) => (
    pattern.endsWith('/') ? file.startsWith(pattern) : file === pattern));

  const documentRows = [];
  for (const file of docs) {
    if (isExempt(file)) continue;
    if (!Object.hasOwn(documents, file)) {
      problems.push(`${file} has no budget: add it to "documents" in ${BUDGET_FILE} at the words it has now, or to "unbudgeted" with the reason no agent reads it before working`);
      continue;
    }
    const words = countWords(readText(file));
    const limit = documents[file];
    const headroom = margin.documents.has(file) ? margin.words : 0;
    documentRows.push({ file, words, limit, headroom });
    if (words > limit) {
      const cut = headroom
        ? `its ${headroom} words of headroom are spent: cut it back to ${limit - headroom} words, its full headroom (docs/briefs/consolidate.md), before committing`
        : 'consolidate it (docs/briefs/consolidate.md) before committing';
      problems.push(`${file} is ${words} words, ${words - limit} over its budget of ${limit}: ${cut} — only a new form section or shape row Derek approved raises a budget, by its own words`);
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
    readerRows.push({ name, words, limit: reader.words, parts, headroom: margin.readers.has(name) ? margin.words : 0 });
    if (words > reader.words) {
      problems.push(`reader "${name}" reads ${words} words, ${words - reader.words} over its budget of ${reader.words}: an agent of this kind reads all of it before it writes — consolidate (docs/briefs/consolidate.md); a section read on demand belongs in the entry's "except"; the one raise is the table line of a new shape row Derek approved`);
    }
  }
  for (const file of margin.documents) {
    if (!Object.hasOwn(documents, file)) problems.push(`${BUDGET_FILE} gives headroom to ${file}, which has no budget`);
  }
  for (const name of margin.readers) {
    if (!Object.hasOwn(budget.readers || {}, name)) problems.push(`${BUDGET_FILE} gives headroom to reader "${name}", which is not a reader`);
  }
  return { documentRows, readerRows, problems };
}

/**
 * The standing margin: `{ words, documents, readers }` in the budget file's
 * `headroom`. A budget with headroom is the consolidated size plus `words`;
 * what a run has spent of it is `words − (budget − words in use)`.
 */
export function headroomOf(budget) {
  const { words = 0, documents = [], readers = [] } = budget.headroom || {};
  if (!Number.isInteger(words) || words < 0) throw new Error(`${BUDGET_FILE}: "headroom.words" must be a whole number of words`);
  return { words, documents: new Set(documents), readers: new Set(readers) };
}

/** Words of a row's headroom a run has spent (0 for a row with none). */
export const headroomSpent = ({ words, limit, headroom = 0 }) => Math.max(0, Math.min(headroom, headroom - (limit - words)));

/**
 * A budget lowered to the words in use, rounded up to the next hundred — or,
 * for a budget with headroom, to the words in use plus the headroom, so a
 * consolidation restores the margin and does not take it; never raised.
 */
export function tightened(budget, { documentRows, readerRows }) {
  const roundUp = (words, headroom = 0) => (headroom ? words + headroom : Math.ceil(words / 100) * 100);
  const next = structuredClone(budget);
  const changes = [];
  for (const { file, words, limit, headroom } of documentRows) {
    const target = roundUp(words, headroom);
    if (target < limit) {
      next.documents[file] = target;
      changes.push(`${file}: ${limit} → ${target}`);
    }
  }
  for (const { name, words, limit, headroom } of readerRows) {
    const target = roundUp(words, headroom);
    if (target < limit) {
      next.readers[name].words = target;
      changes.push(`reader "${name}": ${limit} → ${target}`);
    }
  }
  return { next, changes };
}

function table(rows, label) {
  const width = Math.max(...rows.map((row) => row[label].length), 10);
  const number = (n) => n.toLocaleString('en-US').padStart(7);
  return rows.map((row) => {
    const over = row.words > row.limit;
    const room = row.limit - row.words;
    const margin = row.headroom ? ` (${headroomSpent(row)} of ${row.headroom} headroom spent)` : '';
    return `  ${row[label].padEnd(width)} ${number(row.words)} / ${number(row.limit)}  ${over ? `OVER by ${-room}` : `${room} left`}${margin}`;
  }).join('\n');
}

function main() {
  const cli = parseCliArgs(process.argv.slice(2), { boolFlags: ['tighten', 'json'], positional: { max: 0 } });
  const budgetPath = path.join(root, BUDGET_FILE);
  const budget = JSON.parse(readFileSync(budgetPath, 'utf8'));
  const result = measure(budget);
  if (cli.bool('json')) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    const total = result.documentRows.reduce((sum, row) => sum + row.words, 0);
    console.log(`Operative documents: ${result.documentRows.length} files, ${total.toLocaleString('en-US')} words (words / budget)`);
    console.log(table([...result.documentRows].sort((a, b) => b.words - a.words), 'file'));
    console.log('\nReaders: what one agent reads before it writes (words / budget)');
    console.log(table(result.readerRows, 'name'));
  }
  if (cli.bool('tighten')) {
    if (result.problems.length) {
      console.error('\nNot tightened: fix these first.');
    } else {
      const { next, changes } = tightened(budget, result);
      if (changes.length) {
        writeFileSync(budgetPath, `${JSON.stringify(next, null, 2)}\n`);
        console.log(`\nTightened ${changes.length} budget(s):\n  ${changes.join('\n  ')}`);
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
  if (!cli.bool('json')) console.log('\ncorpus:budget — every document and every reader is inside its budget.');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main();
  } catch (error) {
    console.error(`corpus:budget: ${error.message}`);
    process.exit(2);
  }
}
