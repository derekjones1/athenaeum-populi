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

function main(argv) {
  const targets = argv.filter((arg) => !arg.startsWith('--'));
  const verbose = argv.includes('--reads');
  if (!targets.length) {
    console.error('usage: node tools/build/reader-measure.mjs <transcript.jsonl | directory> […] [--reads]');
    return 2;
  }
  const files = targets.flatMap(transcriptsAt);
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
