/**
 * The answer-verification ledger: a durable record that a HUMAN-EQUIVALENT
 * reading of each exercise re-derived its answer and agreed with it.
 *
 *   node tools/verify/answer-ledger.mjs check content [--min-exercises N]
 *   node tools/verify/answer-ledger.mjs list  content [--kind fillin] [--shard i/n]
 *   node tools/verify/answer-ledger.mjs merge <resultsDir>
 *   node tools/verify/answer-ledger.mjs stats content
 *   node tools/verify/answer-ledger.mjs rekey content   (one-off identity migration)
 *
 * WHY THIS EXISTS. `verify-answers.mjs` re-derives an answer only when it can
 * mechanically recognize what the prompt asks for; 79% of what it skips is
 * skipped as "prompt class not mechanically checkable", and it never reads
 * `multiplechoice` or `graphplot` at all. That leaves word problems, table
 * reads, graph reads, and every multiple choice resting on nothing but the
 * author's own arithmetic — which is where the one wrong answer found in the
 * August 14, 2026 review lived (a 3x3 system whose declared triple satisfied
 * none of its three printed equations, shipped in a knowledge check).
 *
 * Reading a prompt is the thing a regex cannot do, so that pass is done by
 * reading rather than by parsing. This file makes the result DURABLE:
 *
 *   - identity is the sha256 of the exercise's own normalized source — plus,
 *     when the stem, hint, or options name a figure, graph, or table on the
 *     page ("the graph above", "according to the table"), the source of the
 *     nearest such block in that direction (tools/lib/exercise-context.mjs);
 *     a verdict that read the answer off a figure belongs to THAT figure,
 *     and reversing its shading used to leave the verdict standing;
 *   - editing any semantic character of an exercise, or of the block it
 *     depends on, changes its hash, which drops it out of the ledger and
 *     fails the gate until it is re-read;
 *   - whitespace runs collapse first, so reflowing a shortcode does not
 *     invalidate a sound verdict;
 *   - the key is the hash alone, so the same exercise appearing in two books
 *     is verified once, and moving an exercise between files costs nothing.
 *
 * THE FLOOR IS NOT OPTIONAL. "Every exercise has an entry" passes vacuously if
 * extraction breaks and finds no exercises. `--min-exercises N` is the ratchet
 * against a gate that has quietly stopped reading the corpus, exactly as
 * `--min-verified` is for verify-answers.
 */
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { relative, resolve } from 'node:path';
import { parseCliArgs } from '../lib/cli.mjs';
import { maskCode, maskKeys, shortcodes, walkMarkdown } from '../lib/content.mjs';
import { dependencyOf, figureLikeBlocks, referencesContext } from '../lib/exercise-context.mjs';
import {
  LedgerFormatError, mergeResults, pruneLedger, readLedger as readLedgerAt, rekeyLedger, shardSlice,
} from '../lib/ledger.mjs';

export const LEDGER_PATH = 'data/verification/answer-ledger.json';

/** What a reading pass may conclude about an exercise. Anything else in a
 * record's `verdict` is a typo, and a typo is not a verification. */
export const VERDICTS = new Set(['ok', 'defect', 'unverifiable']);
export const HASH_RE = /^[0-9a-f]{16}$/;
const RECORD_FIELDS = new Set(['hash', 'verdict', 'note', 'solved']);
const SOLVED_FIELDS = new Set(['by', 'result', 'note']);

/**
 * The shortcodes that carry a gradeable answer, plus the two non-graded
 * interactive forms whose content still deserves a durable human-equivalent
 * read: `textin` (a normalized-text key, checked in check-text.mjs, not the
 * math grader) and `selfcheck` (no key at all — its model answer, the paired
 * inner content, is the thing to verify, so its hash below has to include
 * that inner content or an edited model answer would keep its old verdict).
 */
export const EXERCISE_KINDS = Object.freeze(['fillin', 'multiplechoice', 'graphplot', 'textin', 'selfcheck', 'sortbins']);

/** The kinds `solve-check.mjs` hands to the orchestrator, and the results a
 * `solved` field may carry. */
export const SOLVED_KINDS = new Set(['multiplechoice', 'textin', 'sortbins', 'fillin']);
export const SOLVED_RESULTS = new Set(['agrees', 'adjudicated']);

/**
 * Exercise identity. Whitespace runs collapse to one space so that reflowing
 * a shortcode across lines is not a semantic change; everything else — every
 * character of the question, answer, options, hint and config — is identity.
 * Hashing the raw source rather than a chosen list of params is deliberate: a
 * field list would be a second copy of the shortcode grammar, free to drift
 * away from the templates that actually read it.
 */
export function exerciseHash(rawShortcode) {
  const normalized = rawShortcode.replace(/\s+/g, ' ').trim();
  return createHash('sha256').update(normalized).digest('hex').slice(0, 16);
}

/**
 * Every answer-carrying exercise on one page's `source`, in page order. An
 * exercise that names page context carries `reference` (the phrase and
 * direction) and, when it resolves, `dependency: { kind, line, raw }`; its
 * `hash` then covers the dependency's source too. A reference that resolves
 * to nothing keeps raw-only identity — the lint reports it as a defect.
 * The content lint reads this as well, so that two items of one page with
 * one identity are refused by the identity the ledger uses.
 */
export function pageExercises(source) {
  // Code fences are documentation ABOUT shortcodes, not exercises. Blank
  // them in place so line numbers stay true to the file.
  const cleaned = maskCode(source);
  const lineOf = (index) => cleaned.slice(0, index).split('\n').length;
  const onPage = [];
  for (const kind of EXERCISE_KINDS) {
    for (const sc of shortcodes(cleaned, kind)) onPage.push({ kind, ...sc });
  }
  onPage.sort((a, b) => a.index - b.index);
  const blocks = figureLikeBlocks(cleaned, { exerciseSpans: onPage });
  return onPage.map((sc) => {
    const raw = cleaned.slice(sc.index, sc.end);
    const reference = referencesContext(sc);
    const block = dependencyOf(sc, blocks, reference);
    return {
      line: lineOf(sc.index),
      kind: sc.kind,
      hash: block ? exerciseHash(`${raw}\n${block.raw}`) : exerciseHash(raw),
      params: sc.params,
      inner: sc.inner,
      raw,
      ...(reference ? { reference } : {}),
      ...(block ? { dependency: { kind: block.kind, line: lineOf(block.index), raw: block.raw } } : {}),
    };
  });
}

/** Every answer-carrying exercise under `root` (`pageExercises`), each with
 * its `path`, in stable path order. */
export function extractExercises(root) {
  const found = [];
  for (const file of walkMarkdown(root)) {
    const path = relative(process.cwd(), file);
    for (const exercise of pageExercises(readFileSync(file, 'utf8'))) found.push({ path, ...exercise });
  }
  return found.sort((a, b) => (a.path === b.path ? a.line - b.line : a.path < b.path ? -1 : 1));
}

/**
 * The whole record contract, in one place, for both the result files a
 * reading pass writes and the ledger they merge into. Until this existed the
 * gate tested a record for presence and for the literal 'defect', so
 * `verdict: "typo"` counted as verified and `solved: {}` satisfied
 * `--require-solved`. Returns an error string or null.
 */
export function validateRecord(record, { requireHash = false } = {}) {
  if (typeof record !== 'object' || record === null || Array.isArray(record)) return 'record must be an object';
  const unknown = Object.keys(record).filter((key) => !RECORD_FIELDS.has(key));
  if (unknown.length) return `unknown field(s) ${unknown.join(', ')}`;
  if (requireHash && !(typeof record.hash === 'string' && HASH_RE.test(record.hash))) return 'missing or malformed hash (16 hex characters)';
  if (!VERDICTS.has(record.verdict)) return `verdict must be one of ok, defect, unverifiable (got ${JSON.stringify(record.verdict)})`;
  if (record.note !== undefined && !(typeof record.note === 'string' && record.note.trim())) return 'note must be a non-empty string';
  // A defect nobody described, or an "unverifiable" that does not say what
  // was missing, gives the follow-up queue nothing to act on.
  if ((record.verdict === 'defect' || record.verdict === 'unverifiable') && !record.note) return `${record.verdict === 'unverifiable' ? 'an' : 'a'} ${record.verdict} verdict needs a note saying what was wrong or what was missing`;
  if (record.solved !== undefined) {
    const solved = record.solved;
    if (typeof solved !== 'object' || solved === null || Array.isArray(solved)) return 'solved must be an object { by, result, note? }';
    const bad = Object.keys(solved).filter((key) => !SOLVED_FIELDS.has(key));
    if (bad.length) return `unknown solved field(s) ${bad.join(', ')}`;
    if (!(typeof solved.by === 'string' && solved.by.trim())) return 'solved.by must be a non-empty string';
    if (!SOLVED_RESULTS.has(solved.result)) return 'solved.result must be agrees or adjudicated';
    if (solved.result === 'adjudicated' && !(typeof solved.note === 'string' && solved.note.trim())) return 'an adjudicated solve needs a note';
  }
  return null;
}

/** The read-time check `readLedger` runs on every entry. */
/** The note `solve-check.mjs compare` writes on an item that had no record
 * yet. It says nothing about where the item came from, so a merge never lets
 * it replace a note that does. */
export const SOLVE_NOTE = 'orchestrator solve (solve-check.mjs)';

/** A note that says only that the item was solved: SOLVE_NOTE, possibly
 * followed by `ledger-carry`'s " | carried …" history. */
export const isPlaceholderNote = (note) => !note || note === SOLVE_NOTE || note.startsWith(`${SOLVE_NOTE} |`);

/**
 * What a merge stores over an existing record with the SAME verdict. A
 * record's parts come from different passes — the author's provenance note,
 * the orchestrator's `solved` — and a merged result file rarely carries both,
 * so wholesale replacement made the outcome depend on merge order: a compare
 * run before the author results were merged wrote SOLVE_NOTE over every
 * author note it later met (every graded item of Anatomy and Physiology
 * chapters 1–2), and a notes file merged after a solve dropped `solved`. Same hash means the same item text, so an absent
 * `solved` or a SOLVE_NOTE keeps what the ledger already knows. A changed
 * verdict is a re-read and replaces the record whole.
 */
export function combineRecords(existing, record) {
  if (existing.verdict !== record.verdict) return record;
  const note = isPlaceholderNote(record.note) && !isPlaceholderNote(existing.note)
    ? existing.note
    : record.note;
  const solved = record.solved ?? existing.solved;
  return {
    verdict: record.verdict,
    ...(note ? { note } : {}),
    ...(solved ? { solved } : {}),
  };
}

export const validateEntry = (key, record) => (HASH_RE.test(key) ? validateRecord(record) : 'key is not a 16-hex exercise hash');

/** Read the answer ledger, refusing a malformed one (see `validateRecord`). */
export function readLedger(path = LEDGER_PATH, options = {}) {
  return readLedgerAt(path, { ...options, validate: validateEntry });
}

function usage(detail) {
  console.error(`answer-ledger: ${detail}`);
  console.error('usage: node tools/verify/answer-ledger.mjs <check|list|merge|prune|rekey|stats> [root|resultsDir] [--kind k] [--verdict v] [--unverified] [--shard i/n] [--context N] [--min-exercises N] [--max-unverifiable N] [--require-solved prefix[,prefix]] [--require-provenance prefix[,prefix]] [--ledger path]');
  process.exit(2);
}

function main() {
  let cli;
  try {
    cli = parseCliArgs(process.argv.slice(2), {
      commands: ['check', 'list', 'merge', 'prune', 'rekey', 'stats'],
      valueFlags: ['kind', 'verdict', 'shard', 'context', 'min-exercises', 'max-unverifiable', 'require-solved', 'require-provenance', 'ledger'],
      boolFlags: ['unverified'],
    });
  } catch (error) {
    usage(error.message);
    return;
  }
  const { command, positional, flag, bool } = cli;
  const ledgerPath = flag('ledger') ?? LEDGER_PATH;

  if (command === 'merge') {
    const dir = positional[0];
    if (!dir) usage('merge needs a results directory');
    mergeResults({
      dir,
      path: ledgerPath,
      // A record missing its hash or verdict used to be skipped in silence,
      // which drops a reading pass's verdict without saying so. It is the
      // same refusal on the way in as on the way out: one record contract.
      validate: (record) => validateRecord(record, { requireHash: true }),
      validateEntry,
      decisionOf: (record) => record.verdict,
      // `solved` is the orchestrator's own answer to the question (see
      // solve-check.mjs); it rides along with the verdict so a re-read that
      // does not repeat the solve keeps the record of it.
      toRecord: (record) => ({
        verdict: record.verdict,
        ...(record.note ? { note: record.note } : {}),
        ...(record.solved ? { solved: record.solved } : {}),
      }),
      combine: combineRecords,
    });
    return;
  }

  const root = positional[0] || 'content';
  const exercises = extractExercises(resolve(root));

  if (command === 'prune') {
    pruneLedger({ path: ledgerPath, live: new Set(exercises.map((e) => e.hash)), validateEntry });
    return;
  }

  if (command === 'rekey') {
    // The migration for a changed identity scheme: every exercise whose
    // hash now covers a dependency block inherits the record its raw-only
    // hash held. See rekeyLedger for why this cannot launder a later edit.
    const moves = new Map();
    for (const e of exercises) {
      if (!e.dependency) continue;
      const legacy = exerciseHash(e.raw);
      if (legacy === e.hash) continue;
      if (!moves.has(legacy)) moves.set(legacy, new Set());
      moves.get(legacy).add(e.hash);
    }
    rekeyLedger({
      path: ledgerPath, moves, live: new Set(exercises.map((e) => e.hash)), decisionOf: (r) => r.verdict, validateEntry,
    });
    return;
  }

  if (command === 'list') {
    const kind = flag('kind');
    let subset = kind ? exercises.filter((e) => e.kind === kind) : exercises;
    const unverifiedOnly = bool('unverified');
    // `--verdict unverifiable` is the follow-up queue: the items a reader saw
    // but could not settle from the shortcode alone. Pair it with `--context N`
    // so the figure or table they name travels with them.
    const verdict = flag('verdict');
    if (unverifiedOnly || verdict) {
      const ledger = readLedger(ledgerPath);
      subset = subset.filter((e) => (unverifiedOnly
        ? !ledger.entries[e.hash]
        : ledger.entries[e.hash]?.verdict === verdict));
    }
    // Deduplicate by hash BEFORE sharding: an exercise repeated across books
    // is one question, and splitting its copies across two shards would pay to
    // verify it twice while making the shard sizes lie.
    const seen = new Set();
    let unique = subset.filter((e) => (seen.has(e.hash) ? false : seen.add(e.hash)));
    const shard = flag('shard');
    if (shard) {
      try {
        unique = shardSlice(unique, shard);
      } catch (error) {
        usage(error.message);
      }
    }
    // A "read the graph above" exercise cannot be verified from the shortcode
    // alone — the figure it names is elsewhere on the page. `--context N`
    // attaches the N lines of page text before the shortcode so a follow-up
    // pass can see the inline SVG, table, or worked example it depends on.
    // The page is key-masked first (`maskKeys`), the same way solve-check
    // packets are: the reader holds the listed item's own params already,
    // and a neighbour's key is no part of re-deriving this one.
    const contextLines = flag('context') === null ? 0 : Number(flag('context'));
    const pageCache = new Map();
    const contextFor = (e) => {
      if (!contextLines) return undefined;
      if (!pageCache.has(e.path)) pageCache.set(e.path, maskKeys(readFileSync(e.path, 'utf8')).split('\n'));
      const lines = pageCache.get(e.path);
      return lines.slice(Math.max(0, e.line - 1 - contextLines), e.line - 1).join('\n');
    };
    process.stdout.write(`${JSON.stringify(unique.map((e) => ({
      hash: e.hash, kind: e.kind, path: e.path, line: e.line, params: e.params, inner: e.inner.trim(),
      ...(e.dependency ? { dependency: { kind: e.dependency.kind, line: e.dependency.line } } : {}),
      ...(contextLines ? { pageContext: contextFor(e) } : {}),
    })), null, 1)}\n`);
    return;
  }

  const ledger = readLedger(ledgerPath);
  const unique = new Map();
  for (const e of exercises) if (!unique.has(e.hash)) unique.set(e.hash, e);
  const missing = [...unique.values()].filter((e) => !ledger.entries[e.hash]);
  const defects = [...unique.values()].filter((e) => ledger.entries[e.hash]?.verdict === 'defect');
  // `--require-solved prefix[,prefix]`: every multiplechoice/textin under a
  // prefix must carry the orchestrator's `solved` result. A prose book's
  // questions have no arithmetic to re-derive, so the solve IS the third
  // reading, and a section cannot go green without it.
  const solvedPrefixes = (flag('require-solved') ?? '').split(',').map((p) => p.trim()).filter(Boolean);
  const unsolved = [...unique.values()].filter((e) => SOLVED_KINDS.has(e.kind)
    && solvedPrefixes.some((prefix) => e.path.startsWith(prefix))
    && !ledger.entries[e.hash]?.solved);
  const solvedCount = [...unique.values()].filter((e) => ledger.entries[e.hash]?.solved).length;
  // `--require-provenance prefix[,prefix]`: every record under a prefix says
  // where its item came from — not only the solve placeholder — and a
  // Knowledge Check record opens with its `KC <n> <N.M> §` tie. About 3,300
  // life-sciences notes were lost to the placeholder before this gate
  // (restored September 26, 2026); `ledger:provenance` derives them.
  const provenancePrefixes = (flag('require-provenance') ?? '').split(',').map((p) => p.trim()).filter(Boolean);
  const unprovenanced = [...unique.values()].filter((e) => {
    const record = ledger.entries[e.hash];
    if (!record || !provenancePrefixes.some((prefix) => e.path.startsWith(prefix))) return false;
    return isPlaceholderNote(record.note) || (/(^|[\\/])knowledge-check-\d+-\d+\.md$/.test(e.path) && !record.note.startsWith('KC '));
  });

  if (command === 'stats') {
    const byKind = {};
    for (const e of unique.values()) {
      byKind[e.kind] ??= { total: 0, verified: 0 };
      byKind[e.kind].total += 1;
      if (ledger.entries[e.hash]) byKind[e.kind].verified += 1;
    }
    console.log(`${exercises.length} exercise instance(s), ${unique.size} unique`);
    for (const [kind, s] of Object.entries(byKind)) {
      console.log(`  ${kind.padEnd(15)} ${String(s.verified).padStart(5)}/${String(s.total).padEnd(5)} verified`);
    }
    console.log(`  ledger entries: ${Object.keys(ledger.entries).length}`);
    return;
  }

  // check
  const min = Number(flag('min-exercises') ?? 0);
  const maxUnverifiable = flag('max-unverifiable') === null ? Infinity : Number(flag('max-unverifiable'));
  const unverifiable = [...unique.values()].filter((e) => ledger.entries[e.hash]?.verdict === 'unverifiable');
  const problems = [];
  if (unique.size < min) {
    problems.push(`found ${unique.size} unique exercises, below the --min-exercises floor of ${min} — extraction may have stopped reading the corpus`);
  }
  // "Read it and could not tell" is an honest verdict, but it is also the
  // cheapest one to reach for. A ceiling keeps it from quietly becoming the
  // whole corpus, which would leave the gate passing while proving nothing.
  if (unverifiable.length > maxUnverifiable) {
    problems.push(`${unverifiable.length} exercise(s) recorded 'unverifiable', over the --max-unverifiable ceiling of ${maxUnverifiable}`);
  }
  if (missing.length) {
    const sample = missing.slice(0, 5).map((e) => `${e.path}:${e.line} (${e.kind}, ${e.hash})`);
    problems.push(`${missing.length} exercise(s) have no current verification record:\n    ${sample.join('\n    ')}${missing.length > 5 ? `\n    …and ${missing.length - 5} more` : ''}`);
  }
  if (defects.length) {
    const sample = defects.slice(0, 5).map((e) => `${e.path}:${e.line} — ${ledger.entries[e.hash].note ?? 'recorded defect'}`);
    problems.push(`${defects.length} exercise(s) are recorded as DEFECTIVE and still shipped:\n    ${sample.join('\n    ')}`);
  }
  if (unsolved.length) {
    const sample = unsolved.slice(0, 5).map((e) => `${e.path}:${e.line} (${e.kind}, ${e.hash})`);
    problems.push(`${unsolved.length} exercise(s) under ${solvedPrefixes.join(', ')} have no orchestrator solve (see tools/verify/solve-check.mjs):\n    ${sample.join('\n    ')}${unsolved.length > 5 ? `\n    …and ${unsolved.length - 5} more` : ''}`);
  }
  if (unprovenanced.length) {
    const sample = unprovenanced.slice(0, 5).map((e) => `${e.path}:${e.line} (${e.kind}) — ${ledger.entries[e.hash].note ?? 'no note'}`);
    problems.push(`${unprovenanced.length} record(s) under ${provenancePrefixes.join(', ')} carry no provenance note — run \`npm run ledger:provenance -- <root> --out <dir>\` and merge its output:\n    ${sample.join('\n    ')}${unprovenanced.length > 5 ? `\n    …and ${unprovenanced.length - 5} more` : ''}`);
  }
  if (problems.length) {
    console.error(`✖ answer ledger: ${problems.join('\n  ')}`);
    process.exit(1);
  }
  const confirmed = unique.size - unverifiable.length;
  console.log(`✓ answer ledger: ${unique.size} unique exercises, every one carries a verification record (${confirmed} independently re-derived, ${unverifiable.length} unverifiable from the exercise text alone)`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  try {
    main();
  } catch (error) {
    if (!(error instanceof LedgerFormatError)) throw error;
    console.error(`✖ answer ledger: ${error.message}`);
    process.exit(1);
  }
}
