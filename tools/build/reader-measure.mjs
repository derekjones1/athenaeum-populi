/**
 * What an agent actually held, measured from its transcript.
 *
 *   node tools/build/reader-measure.mjs <transcript.jsonl | directory> […]
 *
 * `corpus:words` counts the words of the fixed documents a reader is told
 * to read. That is not what the agent holds when it starts to write: the run
 * facts, the keys file, the listed shape rows and forms, the source module,
 * and the tool definitions are all in its context too (the chapter 14
 * observer's report, November 30, 2026: an author held about 117 thousand
 * tokens before its first line, where the count's 24,400 words had been
 * read as about 40 thousand). This tool reads the number off the transcript
 * the harness keeps for every agent:
 *
 *   before   the context of the request that made the agent's FIRST write
 *            (a Write, Edit, or NotebookEdit call) — what it had read
 *            before it wrote a line. Blank for an agent that wrote nothing.
 *   peak     the largest context of any request.
 *   reads    the files it opened with Read before that first write.
 *
 * `--coverage <document>` asks a second question, of the whole transcript:
 * how much of ONE document reached each agent, and did the part its brief
 * names reach it? (Chapter 15's first checker of 15.1 read 240 of the
 * playbook's 3,140 lines, and nothing showed it.) A line of the document
 * counts when its text stands in the RESULT of one of the agent's tool
 * calls, whatever the call was: a Read, a `sed`, a `cat`, a slice printed
 * by a script. What a call asked for is not counted, only what came back:
 * a shell command whose output is too long returns a two-kilobyte preview
 * and a path, and `… | head -c N` cuts a section short, and either reads as
 * a whole section in the command (Physics Chapter 9: six of fourteen
 * authors and checkers were short of up to 502 lines this way). `--through
 * <heading>` names the required part, from the document's first line to the
 * line before the heading after that one of the same or a higher level
 * ("Notation": the top through the end of "Notation"); the tool prints the
 * lines of that part that did not reach each agent and exits 1 when
 * `--require <words>` names agents (by a word of their description) and one
 * of them is short of any.
 *
 * `--reading <directory>` asks it of the reading files a prep tool wrote
 * (`node tools/source/physics-reading.mjs <chapter> --write <directory>`):
 * one folder per page, in it the files each reader is handed. Every agent
 * that opened one of a page's files for a reader is held to all of that
 * reader's files, whole; the tool prints what did not reach it and exits 1.
 * A file no agent opened is named, and is no failure: its reader may not
 * have been launched yet.
 *
 * A request's context is its input tokens plus the cached tokens read and
 * written. A directory is read for every `*.jsonl` in it (a session's
 * `subagents/` folder), each named by the `description` of the
 * `.meta.json` beside it. The tool reports; it is not a gate — a transcript
 * is on the machine that ran the agent and nowhere else.
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const WRITES = new Set(['Write', 'Edit', 'NotebookEdit']);

const contextOf = (usage) => (usage.input_tokens ?? 0) + (usage.cache_read_input_tokens ?? 0) + (usage.cache_creation_input_tokens ?? 0);

/**
 * Measure one transcript, given as its JSONL text.
 *
 * @returns {{ requests: number, before: number | null, peak: number, reads: string[] }}
 */
export function measureTranscript(text) {
  let before = null;
  let peak = 0;
  const reads = [];
  const seen = new Set();
  for (const line of String(text).split('\n')) {
    if (!line.trim()) continue;
    let row;
    try {
      row = JSON.parse(line);
    } catch {
      continue;
    }
    const message = row?.type === 'assistant' ? row.message : null;
    if (!message?.usage) continue;
    // One request is logged as one row per content block, each repeating
    // the request's usage: its id tells them apart.
    const context = contextOf(message.usage);
    if (message.id) seen.add(message.id); else seen.add(`#${seen.size}`);
    peak = Math.max(peak, context);
    for (const block of Array.isArray(message.content) ? message.content : []) {
      if (block?.type !== 'tool_use') continue;
      if (before === null && WRITES.has(block.name)) before = context;
      if (before === null && block.name === 'Read' && block.input?.file_path && !reads.includes(block.input.file_path)) reads.push(block.input.file_path);
    }
  }
  return { requests: seen.size, before, peak, reads };
}

/** The text of every tool result of a transcript, in order: what came back to the agent, not what it asked for. */
export function toolResults(text) {
  const results = [];
  for (const line of String(text).split('\n')) {
    if (!line.trim()) continue;
    let row;
    try {
      row = JSON.parse(line);
    } catch {
      continue;
    }
    if (row?.type !== 'user' || !Array.isArray(row.message?.content)) continue;
    for (const block of row.message.content) {
      if (block?.type !== 'tool_result') continue;
      const content = block.content;
      if (typeof content === 'string') results.push(content);
      else if (Array.isArray(content)) results.push(content.map((part) => (typeof part?.text === 'string' ? part.text : '')).join('\n'));
    }
  }
  return results;
}

/** A line with its runs of white space made one space, and the line number a Read or a `cat -n` puts in front removed. */
const squash = (line) => line.replace(/^\s*\d+(?:\t|→)/, '').replace(/\s+/g, ' ').trim();

/**
 * The shortest line the tool looks for. A shorter one (a blank line, a
 * table's rule, a two-word heading) stands in too many results to say
 * anything: it counts as delivered when the nearest longer line on each side
 * of it was.
 */
export const SHORTEST_LINE_SOUGHT = 24;

/**
 * The lines of a document that reached an agent: the 1-based numbers of the
 * lines whose text stands in a result of one of its tool calls.
 *
 * @param {string} text the transcript, as JSONL
 * @param {string} document the document's text
 * @returns {Set<number>}
 */
export function linesDelivered(text, document) {
  const results = toolResults(text);
  const whole = new Set();
  for (const result of results) for (const line of result.split('\n')) whole.add(squash(line));
  // A line can also come back inside a longer one (a script that prints a
  // slice of the file as one string), so a line no result holds whole is
  // looked for inside each result.
  const joined = results.map((result) => result.split('\n').map(squash).join(' '));
  // And a script that prints the file in slices of so many characters ends
  // one result in the middle of a line and opens the next with the rest of
  // it: with every space taken out, the results end to end hold that line.
  const dense = (line) => line.replace(/\s+/g, '');
  let endToEnd = null;
  const acrossResults = (line) => {
    endToEnd ??= results.map((result) => result.split('\n').map((piece) => dense(squash(piece))).join('')).join('');
    return endToEnd.includes(dense(line));
  };
  const lines = String(document).split('\n').map((line) => line.replace(/\s+/g, ' ').trim());
  const found = lines.map((line) => (line.length < SHORTEST_LINE_SOUGHT ? null : whole.has(line) || joined.some((result) => result.includes(line)) || acrossResults(line)));
  const delivered = new Set();
  let before = true;
  for (let i = 0; i < lines.length; i += 1) {
    if (found[i] !== null) {
      before = found[i];
      if (found[i]) delivered.add(i + 1);
      continue;
    }
    let after = true;
    for (let j = i + 1; j < lines.length; j += 1) if (found[j] !== null) { after = found[j]; break; }
    if (before && after) delivered.add(i + 1);
  }
  return delivered;
}

/**
 * The 1-based last line of the part of a Markdown document that runs from
 * its top through the section headed `heading`, or null when no heading has
 * those words.
 */
export function lastLineThrough(markdown, heading) {
  const lines = String(markdown).split('\n');
  const level = (line) => /^(#{1,6}) /.exec(line)?.[1].length ?? 0;
  const at = lines.findIndex((line) => level(line) && line.replace(/^#+ /, '').trim() === heading);
  if (at < 0) return null;
  for (let i = at + 1; i < lines.length; i += 1) if (level(lines[i]) && level(lines[i]) <= level(lines[at])) return i;
  return lines.length;
}

/** A sorted list of numbers as runs: [[1, 4], [9, 9]]. */
export function runsOf(numbers) {
  const runs = [];
  for (const n of [...numbers].sort((a, b) => a - b)) {
    if (runs.length && n === runs.at(-1)[1] + 1) runs.at(-1)[1] = n;
    else runs.push([n, n]);
  }
  return runs;
}

/** The transcripts a path names: itself, or every `*.jsonl` directly inside a directory. */
export function transcriptsAt(target) {
  if (!statSync(target).isDirectory()) return [target];
  return readdirSync(target).filter((name) => name.endsWith('.jsonl')).sort().map((name) => path.join(target, name));
}

/** The agent's description from the `.meta.json` beside its transcript, else the file's name. */
function labelOf(file) {
  const meta = file.replace(/\.jsonl$/, '.meta.json');
  if (existsSync(meta)) {
    try {
      const { description, model } = JSON.parse(readFileSync(meta, 'utf8'));
      if (description) return model ? `${description} (${model})` : description;
    } catch { /* fall through to the file name */ }
  }
  return path.basename(file, '.jsonl');
}

const thousands = (n) => (n === null ? '—' : `${Math.round(n / 1000)}k`);

const gapsOf = (missing) => runsOf(missing).map(([from, to]) => (from === to ? `${from}` : `${from}–${to}`)).join(', ');

/** The lines 1 to `last` of a document that did not reach a transcript. */
export function linesShort(transcript, document, last = String(document).split('\n').length) {
  const delivered = linesDelivered(transcript, document);
  const missing = [];
  for (let line = 1; line <= last; line += 1) if (!delivered.has(line)) missing.push(line);
  return missing;
}

function coverage(files, document, through, require) {
  if (!existsSync(document)) {
    console.error(`--coverage: no such document ${document}`);
    return 2;
  }
  const markdown = readFileSync(document, 'utf8');
  const total = markdown.split('\n').length;
  const last = through ? lastLineThrough(markdown, through) : total;
  if (last === null) {
    console.error(`--through: ${document} has no heading "${through}"`);
    return 2;
  }
  console.log(`${document}: ${total} lines${through ? `; required, the top through "${through}": lines 1–${last}` : ''}`);
  let short = 0;
  for (const file of files) {
    const transcript = readFileSync(file, 'utf8');
    const reached = linesDelivered(transcript, markdown).size;
    const label = labelOf(file);
    const missing = linesShort(transcript, markdown, last);
    const held = require.length ? require.some((word) => label.includes(word)) : false;
    console.log(`${String(reached).padStart(6)} reached it  ${missing.length ? `${held ? '✗' : '·'} ${missing.length} of the required did not (${gapsOf(missing)})` : '✓ the required part whole'}  ${label}`);
    if (held && missing.length) short += 1;
  }
  if (short) console.log(`\n✗ ${short} agent(s) held to the reading are short of part of it: resume each with the ranges above, to be read with the Read tool.`);
  return short ? 1 : 0;
}

/**
 * The reading files under a directory, by page and reader: `<directory>/<page>/<reader>-<n>.md`.
 *
 * @returns {{ page: string, reader: string, files: string[] }[]}
 */
export function readingSets(directory) {
  const sets = [];
  for (const page of readdirSync(directory).sort()) {
    const folder = path.join(directory, page);
    if (!statSync(folder).isDirectory()) continue;
    const byReader = new Map();
    for (const name of readdirSync(folder).sort()) {
      const match = /^([a-z][a-z-]*)-(\d+)\.md$/.exec(name);
      if (!match) continue;
      if (!byReader.has(match[1])) byReader.set(match[1], []);
      byReader.get(match[1]).push(path.join(folder, name));
    }
    for (const [reader, list] of byReader) sets.push({ page, reader, files: list.sort((a, b) => Number(/-(\d+)\.md$/.exec(a)[1]) - Number(/-(\d+)\.md$/.exec(b)[1])) });
  }
  return sets;
}

/** The files a transcript opened with the Read tool, as the absolute paths it gave. */
export function filesOpened(text) {
  const opened = new Set();
  for (const line of String(text).split('\n')) {
    if (!line.trim()) continue;
    let row;
    try {
      row = JSON.parse(line);
    } catch {
      continue;
    }
    if (row?.type !== 'assistant') continue;
    for (const block of Array.isArray(row.message?.content) ? row.message.content : []) {
      if (block?.type === 'tool_use' && block.name === 'Read' && typeof block.input?.file_path === 'string') opened.add(path.resolve(block.input.file_path));
    }
  }
  return opened;
}

function reading(files, directory) {
  if (!existsSync(directory) || !statSync(directory).isDirectory()) {
    console.error(`--reading: no such directory ${directory}`);
    return 2;
  }
  const sets = readingSets(directory);
  if (!sets.length) {
    console.error(`--reading: ${directory} holds no <page>/<reader>-<n>.md`);
    return 2;
  }
  const transcripts = files.map((file) => ({ file, text: readFileSync(file, 'utf8') })).map((entry) => ({ ...entry, opened: filesOpened(entry.text) }));
  let short = 0;
  for (const set of sets) {
    const absolute = set.files.map((file) => path.resolve(file));
    const readers = transcripts.filter((entry) => absolute.some((file) => entry.opened.has(file)));
    const name = `${set.page} ${set.reader} (${set.files.length} file${set.files.length === 1 ? '' : 's'})`;
    if (!readers.length) {
      console.log(`  · ${name}: no agent opened it`);
      continue;
    }
    for (const entry of readers) {
      const gaps = [];
      for (const file of set.files) {
        const missing = linesShort(entry.text, readFileSync(file, 'utf8'));
        if (missing.length) gaps.push(`${path.basename(file)} lines ${gapsOf(missing)}`);
      }
      console.log(`  ${gaps.length ? '✗' : '✓'} ${name}: ${gaps.length ? `short of ${gaps.join('; ')}` : 'whole'}  ${labelOf(entry.file)}`);
      if (gaps.length) short += 1;
    }
  }
  if (short) console.log(`\n✗ ${short} agent(s) are short of part of their reading: resume each with the files and lines above, to be read with the Read tool.`);
  return short ? 1 : 0;
}

function main(argv) {
  const valued = new Set(['--coverage', '--through', '--require', '--reading']);
  const options = {};
  const targets = [];
  for (let i = 0; i < argv.length; i += 1) {
    if (valued.has(argv[i])) options[argv[i]] = argv[i += 1];
    else if (!argv[i].startsWith('--')) targets.push(argv[i]);
  }
  const verbose = argv.includes('--reads');
  if (!targets.length) {
    console.error('usage: node tools/build/reader-measure.mjs <transcript.jsonl | directory> […] [--reads] [--coverage <document> [--through <heading>] [--require <word,word>]] [--reading <directory>]');
    return 2;
  }
  const files = targets.flatMap(transcriptsAt);
  if (options['--reading']) return reading(files, options['--reading']);
  if (options['--coverage']) return coverage(files, options['--coverage'], options['--through'], (options['--require'] ?? '').split(',').filter(Boolean));
  console.log(`${'before'.padStart(7)} ${'peak'.padStart(6)} ${'reads'.padStart(5)}  agent`);
  for (const file of files) {
    const { before, peak, reads } = measureTranscript(readFileSync(file, 'utf8'));
    console.log(`${thousands(before).padStart(7)} ${thousands(peak).padStart(6)} ${String(reads.length).padStart(5)}  ${labelOf(file)}`);
    if (verbose) for (const read of reads) console.log(`${' '.repeat(22)}${read}`);
  }
  console.log(`\n${files.length} transcript(s). before = context tokens at the first write; peak = the largest request.`);
  return 0;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) process.exitCode = main(process.argv.slice(2));
