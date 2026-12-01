/**
 * What an agent actually held, measured from its transcript.
 *
 *   node tools/build/reader-measure.mjs <transcript.jsonl | directory> […]
 *
 * `corpus:budget` counts the words of the fixed documents a reader is told
 * to read. That is not what the agent holds when it starts to write: the run
 * facts, the keys file, the listed shape rows and forms, the source module,
 * and the tool definitions are all in its context too (the chapter 14
 * observer's report, November 30, 2026: an author held about 117 thousand
 * tokens before its first line, where the budget's 24,400 words had been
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
 * how much of ONE document did each agent open, and did it open the part
 * its brief names? (Chapter 15's first checker of 15.1 read 240 of the
 * playbook's 3,140 lines, and nothing showed it.) Lines are counted from
 * every Read of the file (its offset and limit) and every `sed -n 'A,Bp'`
 * over it in a Bash call; a `grep` over it is not a reading. `--through
 * <heading>` names the required part, from the document's first line to the
 * line before the heading after that one of the same or a higher level
 * ("Notation": the top through the end of "Notation"); the tool prints the
 * lines of that part each agent did not open and exits 1 when `--require
 * <words>` names agents (by a word of their description) and one of them
 * left any unread.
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

/**
 * The lines of the document at `documentPath` a transcript opened: a Set of
 * 1-based line numbers no greater than `lineCount`.
 */
export function linesRead(text, documentPath, lineCount) {
  const read = new Set();
  const add = (from, to) => {
    for (let line = Math.max(1, from); line <= Math.min(lineCount, to); line += 1) read.add(line);
  };
  const names = (candidate) => typeof candidate === 'string' && (candidate === documentPath || candidate.endsWith(`/${documentPath}`));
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
      if (block?.type !== 'tool_use') continue;
      const input = block.input ?? {};
      if (block.name === 'Read' && names(input.file_path)) {
        const from = Number(input.offset) || 1;
        add(from, from + (Number(input.limit) || 2000) - 1);
      } else if (block.name === 'Bash' && typeof input.command === 'string') {
        // Each `sed` script whose file argument is the document: its `A,Bp` ranges.
        for (const [, single, double, file] of input.command.matchAll(/\bsed\s+(?:-[a-zA-Z]+\s+)*(?:'([^']*)'|"([^"]*)")\s+(\S+)/g)) {
          if (!names(file.replace(/[;&|)]+$/, '').replace(/^["']|["']$/g, ''))) continue;
          for (const [, from, to] of (single ?? double).matchAll(/(\d+),(\d+)p/g)) add(Number(from), Number(to));
        }
      }
    }
  }
  return read;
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
    const read = linesRead(readFileSync(file, 'utf8'), document, total);
    const label = labelOf(file);
    const missing = [];
    for (let line = 1; line <= last; line += 1) if (!read.has(line)) missing.push(line);
    const held = require.length ? require.some((word) => label.includes(word)) : false;
    const gaps = runsOf(missing).map(([from, to]) => (from === to ? `${from}` : `${from}–${to}`)).join(', ');
    console.log(`${String(read.size).padStart(6)} read  ${missing.length ? `${held ? '✗' : '·'} ${missing.length} of the required unread (${gaps})` : '✓ the required part whole'}  ${label}`);
    if (held && missing.length) short += 1;
  }
  if (short) console.log(`\n✗ ${short} agent(s) held to the reading left part of it unread: resume each with the ranges above.`);
  return short ? 1 : 0;
}

function main(argv) {
  const valued = new Set(['--coverage', '--through', '--require']);
  const options = {};
  const targets = [];
  for (let i = 0; i < argv.length; i += 1) {
    if (valued.has(argv[i])) options[argv[i]] = argv[i += 1];
    else if (!argv[i].startsWith('--')) targets.push(argv[i]);
  }
  const verbose = argv.includes('--reads');
  if (!targets.length) {
    console.error('usage: node tools/build/reader-measure.mjs <transcript.jsonl | directory> […] [--reads] [--coverage <document> [--through <heading>] [--require <word,word>]]');
    return 2;
  }
  const files = targets.flatMap(transcriptsAt);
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
