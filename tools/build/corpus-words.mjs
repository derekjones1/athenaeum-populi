/**
 * The words of the documents an agent reads before it works: a meter, not a
 * gate.
 *
 * Every run teaches rules. Until November 26, 2026 a rule was only ever
 * added, and the Chemistry subject playbook reached 37,900 words in
 * seventeen days. From then until December 1 each document had a budget
 * that failed `npm test`, first at the words in use and then with 3% of
 * headroom, and a document with half of it spent blocked the next run until
 * it was consolidated. The number did its work badly: a consolidation made
 * to reach it reworded sentences and moved rules for the sake of the count,
 * and each time a second reader found rules an agent could no longer reach
 * (two of 24 edits on November 30; three of four moves on December 1). What
 * had stopped the growth was not the limit but how a rule is written and
 * where a lesson goes (docs/briefs/consolidate.md), which never remove a
 * rule.
 *
 * So no number here is a limit. This tool counts, and prints each count
 * beside the words the document had when it was last recorded. Since
 * December 28, 2026 a block ends with a reading of the added text for drift
 * and not with a consolidation (docs/briefs/consolidate.md, "At a block's
 * end"); a whole document is consolidated only when Derek asks
 * ("Consolidating a whole document"), by the cuts that cannot lose a rule.
 *
 * Two tables, both from `data/corpus-words.json`:
 *
 *   documents  one number per operative document: its words at its last
 *              consolidation. Every Markdown file under `docs/` and the
 *              agent files at the root must be listed here or under
 *              `uncounted` with its reason, so a new document is counted
 *              from the day it lands.
 *   readers    what ONE agent reads before it writes: a list of documents,
 *              each whole or cut to named sections, and the words they came
 *              to together at the last consolidation. This is the number
 *              that answers "will the author still be reading at the end":
 *              a document can hold form sections an author opens only when
 *              the run facts name them, and those count for the document,
 *              not the reader.
 *
 * What still fails (exit 1), because each is a broken map and not a size: a
 * document with no entry, an entry for a file that is gone, a reader's
 * section that no longer exists.
 *
 * Usage:
 *   node tools/build/corpus-words.mjs                  print both tables
 *   node tools/build/corpus-words.mjs --record <file>… after a consolidation: record the words
 *                                                      now in use for each named document and
 *                                                      for every reader that reads one of them
 *   node tools/build/corpus-words.mjs --json           the same numbers as JSON
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseCliArgs } from '../lib/cli.mjs';
import { walkMarkdown } from '../lib/content.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const WORDS_FILE = 'data/corpus-words.json';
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

/** Every document the count must account for, as repository-relative paths. */
export function operativeDocs(repositoryRoot = root) {
  const docs = walkMarkdown(path.join(repositoryRoot, 'docs'))
    .map((absolute) => path.relative(repositoryRoot, absolute).split(path.sep).join('/'));
  return [...ROOT_DOCS.filter((name) => existsSync(path.join(repositoryRoot, name))), ...docs].sort();
}

/**
 * Count the corpus. Returns the rows of both tables and the problems: a
 * document with no entry, an entry or an exemption for a file that is gone,
 * a reader's section that no longer exists. A count above the recorded one
 * is never a problem. `readText` and `docs` are injectable for the tests.
 */
export function measure(counts, {
  docs = operativeDocs(),
  readText = (file) => readFileSync(path.join(root, file), 'utf8'),
  // A document absent from this checkout but exempt by name (a gitignored
  // local file) is not a stale exemption.
  fileExists = (file) => existsSync(path.join(root, file)),
} = {}) {
  const problems = [];
  const documents = counts.documents || {};
  const uncounted = counts.uncounted || {};
  const isExempt = (file) => Object.keys(uncounted).some((pattern) => (
    pattern.endsWith('/') ? file.startsWith(pattern) : file === pattern));

  const documentRows = [];
  for (const file of docs) {
    if (isExempt(file)) continue;
    if (!Object.hasOwn(documents, file)) {
      problems.push(`${file} has no entry: add it to "documents" in ${WORDS_FILE} at the words it has now, or to "uncounted" with the reason no agent reads it before working`);
      continue;
    }
    documentRows.push(countRow({ file, words: countWords(readText(file)), recorded: documents[file] }));
  }
  for (const file of Object.keys(documents)) {
    if (!docs.includes(file)) problems.push(`${WORDS_FILE} counts ${file}, which does not exist`);
    if (isExempt(file)) problems.push(`${WORDS_FILE} lists ${file} under both "documents" and "uncounted"`);
  }
  for (const pattern of Object.keys(uncounted)) {
    const live = pattern.endsWith('/') ? docs.some((file) => file.startsWith(pattern)) : docs.includes(pattern) || !fileExists(pattern);
    if (!live) problems.push(`${WORDS_FILE} exempts ${pattern}, which matches no document`);
  }

  const readerRows = [];
  for (const [name, reader] of Object.entries(counts.readers || {})) {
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
    readerRows.push(countRow({ name, words, recorded: reader.words, parts }));
  }
  return { documentRows, readerRows, problems };
}

/**
 * One row of either table: the words in use beside the words recorded at
 * the last consolidation, and the change between them. The change says how
 * much a block's runs added; it is never a reason to cut.
 */
export function countRow({ words, recorded, ...rest }) {
  return { ...rest, words, recorded, change: words - recorded };
}

/**
 * The counts with the words now in use recorded for each named document and
 * for every reader that reads one of them — what a consolidation ends with,
 * whether it left the document shorter or longer than it was recorded. A
 * name that is no document of the count is an error.
 */
export function recorded(counts, { documentRows, readerRows }, names) {
  const next = structuredClone(counts);
  const changes = [];
  for (const name of names) {
    const row = documentRows.find((candidate) => candidate.file === name);
    if (!row) throw new Error(`--record: ${name} is no document of ${WORDS_FILE}`);
    if (row.words !== row.recorded) {
      next.documents[name] = row.words;
      changes.push(`${name}: ${row.recorded} → ${row.words}`);
    }
  }
  for (const row of readerRows) {
    if (row.words !== row.recorded && row.parts.some((part) => names.includes(part.file))) {
      next.readers[row.name].words = row.words;
      changes.push(`reader "${row.name}": ${row.recorded} → ${row.words}`);
    }
  }
  return { next, changes };
}

function table(rows, label) {
  const width = Math.max(...rows.map((row) => row[label].length), 10);
  const number = (n) => n.toLocaleString('en-US').padStart(7);
  return rows.map((row) => {
    const share = row.recorded ? ` (${row.change > 0 ? '+' : '−'}${(Math.abs(row.change) * 100 / row.recorded).toFixed(1)}%)` : '';
    const change = row.change === 0 ? 'as recorded' : `${row.change > 0 ? '+' : '−'}${Math.abs(row.change).toLocaleString('en-US')} since ${row.recorded.toLocaleString('en-US')}${share}`;
    return `  ${row[label].padEnd(width)} ${number(row.words)}  ${change}`;
  }).join('\n');
}

function main() {
  const cli = parseCliArgs(process.argv.slice(2), { boolFlags: ['record', 'json'], positional: { name: 'document' } });
  const countsPath = path.join(root, WORDS_FILE);
  const counts = JSON.parse(readFileSync(countsPath, 'utf8'));
  const result = measure(counts);
  if (cli.positional.length && !cli.bool('record')) throw new Error('a document is named only with --record');
  if (cli.bool('json')) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    const total = result.documentRows.reduce((sum, row) => sum + row.words, 0);
    console.log(`Operative documents: ${result.documentRows.length} files, ${total.toLocaleString('en-US')} words (words now, and the change since each was last consolidated)`);
    console.log(table([...result.documentRows].sort((a, b) => b.words - a.words), 'file'));
    console.log('\nReaders: what one agent reads before it writes');
    console.log(table(result.readerRows, 'name'));
  }
  if (cli.bool('record')) {
    if (!cli.positional.length) throw new Error('--record names the documents that were consolidated: --record docs/subjects/chemistry.md');
    if (result.problems.length) {
      console.error('\nNot recorded: fix these first.');
    } else {
      const { next, changes } = recorded(counts, result, cli.positional);
      if (changes.length) {
        writeFileSync(countsPath, `${JSON.stringify(next, null, 2)}\n`);
        console.log(`\nRecorded ${changes.length} count(s):\n  ${changes.join('\n  ')}`);
      } else {
        console.log('\nNothing to record: each is at its recorded words.');
      }
    }
  }
  if (result.problems.length) {
    console.error(`\ncorpus:words — ${result.problems.length} problem(s):`);
    for (const problem of result.problems) console.error(`  ✗ ${problem}`);
    process.exit(1);
  }
  if (!cli.bool('json')) {
    console.log('\ncorpus:words — every document is counted and every reader\'s list resolves. No count is a limit: at a block\'s end the added text is read for drift (docs/briefs/consolidate.md).');
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main();
  } catch (error) {
    console.error(`corpus:words: ${error.message}`);
    process.exit(2);
  }
}
