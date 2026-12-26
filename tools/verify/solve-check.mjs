/**
 * The orchestrator's own pass over a prose book's graded questions.
 *
 * A math fill-in's third reading is arithmetic (`verify-answers`). A prose
 * item has no equation, and `verify-source-keys` can only show that the page
 * keys what the SOURCE keys — it passed all four of the source's own wrong
 * keys in Biology unit 2. The reading that catches those is someone answering
 * the question. This tool makes that reading a recorded, required step:
 *
 *   emit     writes every solved-kind exercise (multiplechoice, textin,
 *            sortbins, fillin) under a root as a packet
 *            with the key, accept list, and hint STRIPPED — question and
 *            options only, plus the exercise hash — for the orchestrator to
 *            answer in writing before any key is looked at.
 *            `--residual-fillins` narrows a math root to the fill-ins
 *            neither mechanical reading could confirm: `verify-answers`
 *            could not parse the ask and `verify-source-keys` matched no
 *            printed source solution (or the item is on a page with no
 *            source module — a knowledge check) — and whose ledger record
 *            carries neither a derivation note nor a solve. That residual is
 *            the population a written solve is FOR; the rest already has a
 *            durable third reading.
 *   compare  grades those written answers against the live keys (an option
 *            match for multiplechoice; the real `check-text` grader for
 *            textin, so a right answer the accept list rejects surfaces as
 *            an accept-list gap; the real math grader for fillin, with the
 *            exercise's own answerMode and answerForm, so a solver's
 *            equivalent form counts and a value the form rule rejects still
 *            counts as agreeing on the value), prints every disagreement and every option
 *            the solver called "also defensible", and writes a ledger result
 *            file recording the outcome on each exercise. A fill-in the
 *            solver answered a unit or two from the key, right only by the
 *            item's `last-digit` allowance, is listed (`≈`): the grader
 *            cannot tell a route's rounding from a key off its data, so the
 *            orchestrator works each one against the book's own data
 *
 * The source is the authority. A disagreement is not a page defect; it is an
 * item the orchestrator must settle against the pinned CNXML and record as
 * `adjudicated` with the sentence that settles it — either by correcting the
 * key (an erratum, a DISCLOSED_DEVIATIONS line) or by recording why the key
 * stands. `compare` refuses to write a result for a disagreement that has no
 * adjudication, so the ledger can never say "solved" about an item nobody
 * resolved.
 *
 * The result lives on the answer-ledger record as
 *   solved: { by, result: 'agrees' | 'adjudicated', note? }
 * and `answer-ledger check --require-solved <prefix>` refuses a
 * multiplechoice or textin under that prefix without one, so a new prose
 * section cannot go green until the orchestrator has answered its questions.
 *
 * Answers file shape (what the orchestrator writes):
 *   { "by": "orchestrator", "answers": [
 *       { "hash": "…", "answer": "photosystem I",
 *         "alsoDefensible": "…optional other option…",
 *         "adjudicated": "…required when the answer disagrees with the key…" } ] }
 *
 *   residual lists every fill-in under a root that still lacks a third
 *            reading (the `--residual-fillins` population) and exits
 *            non-zero when there is one — the gate that keeps a new math
 *            fill-in from shipping on the author's arithmetic alone. It
 *            needs the pinned CNXML: with a bundle absent (a fresh clone)
 *            it says so and applies no rule, exactly as verify-source-keys
 *            does — unless ATHENAEUM_REQUIRE_SOURCES is set (CI, which
 *            fetches the checkouts first), when an absent bundle fails.
 *
 * Every command reads the answer ledger through answer-ledger.mjs, which
 * refuses a malformed one (a verdict outside the enum, a bare `solved: {}`),
 * so `compare` and `residual` exit 1 on a ledger `check` would refuse.
 *
 * Usage:
 *   node tools/verify/solve-check.mjs emit <content-root-or-page> [--out packets-dir] [--residual-fillins] [--context N] [--only hashes.json]
 *   node tools/verify/solve-check.mjs compare <answers.json> [content-root] [--out results-dir]
 *   node tools/verify/solve-check.mjs residual <content-root>
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { SOLVE_NOTE, extractExercises, readLedger } from './answer-ledger.mjs';
import { maskKeys } from '../lib/content.mjs';
import { checkText } from '../../assets/js/lib/text/check-text.mjs';
import { checkChem } from '../../assets/js/lib/text/check-chem.mjs';
import { CONDENSED_FORM_MESSAGE } from '../../assets/js/lib/text/check-condensed.mjs';
import { NUCLEAR_MASS_MISSING } from '../../assets/js/lib/text/check-nuclear.mjs';
import { normalizeText } from '../lib/openstax-source.mjs';
import { checkSortbins, parseSortbinsConfig } from '../../assets/js/lib/text/check-sortbins.mjs';
import { checkAnswer } from '../../assets/js/lib/math/check-answer.mjs';
import { graderOptionsFor } from '../lib/grader-options.mjs';
import { analyzeFillin } from './verify-answers.mjs';

export const SOLVED_KINDS = Object.freeze(['multiplechoice', 'textin', 'sortbins', 'fillin']);

// The provenance footer (`<small>…</small>`) names keys in prose — "the
// Matching exercise (key: D, E, B, A, C)", "keyed nosocomial, accepting
// HAI" — so a masked page that keeps it is not blind (the chapter 16 solver
// read the leak, September 12, 2026). The whole footer goes, not just the
// sentences that happen to say "key".
const maskFooter = (src) => src.replace(/<small>[\s\S]*?<\/small>/g, '<small>…</small>');

const compact = (value) => normalizeText(value).replace(/\s+/g, '');

/** One packet item: what the solver sees. Keys, accepts, and hints never
 * enter the packet. */
export function packetItem(exercise) {
  const item = {
    hash: exercise.hash,
    kind: exercise.kind,
    path: exercise.path,
    line: exercise.line,
    question: exercise.params.question || '',
  };
  if (exercise.kind === 'multiplechoice') {
    item.options = optionsOf(exercise);
  }
  if (exercise.kind === 'sortbins') {
    // The solver sees the bins and the item labels — never the assignments,
    // which ARE the key. The config is lint-guaranteed parseable, so a throw
    // here names a real corpus defect.
    const cfg = parseSortbinsConfig(exercise.inner.trim());
    item.bins = cfg.bins;
    item.items = cfg.items.map((entry) => entry.label);
  }
  if (exercise.kind === 'fillin') {
    // The answer's SHAPE is not the key: an unordered list, a required form
    // ("fraction", "solved:x") tell the solver how to write what they find.
    if (exercise.params.answerMode) item.answerMode = exercise.params.answerMode;
    if (exercise.params.answerForm) item.answerForm = exercise.params.answerForm;
  }
  // A text-in's form says how to TYPE the answer — a formula with its
  // subscripts and charge, a balanced equation — not what it is. The solver
  // brief sends the solver to the packet for it; until Chemistry chapter 2
  // the packet left it out and the solver found it on the masked page.
  if (exercise.kind === 'textin' && exercise.params.answerForm) item.answerForm = exercise.params.answerForm;
  // "The graph above", "the table below": the block the exercise is bound
  // to travels with it whatever --context says — a "below" reference was
  // out of reach of a backward-looking window entirely. Key-masked, which
  // is a no-op for a figure and the invariant made local.
  if (exercise.dependency) {
    item.dependency = { kind: exercise.dependency.kind, line: exercise.dependency.line, text: maskKeys(exercise.dependency.raw) };
  }
  return item;
}

/**
 * The fill-ins a written solve is for: out of `verify-answers`' reach, not
 * confirmed by `verify-source-keys` (`sourceStatus` maps `path:line` to that
 * gate's fillin verdict; a page absent from the map has no module to
 * confirm against), and recorded in the ledger with neither a derivation
 * note nor a solve. Everything else already carries a durable third reading.
 */
export function isResidualFillin(exercise, { sourceStatus, ledger }) {
  if (exercise.kind !== 'fillin') return false;
  if (analyzeFillin(exercise.params).status !== 'skip') return false;
  const status = sourceStatus.get(`${exercise.path}:${exercise.line}`);
  if (['confirmed', 'figures', 'disclosed'].includes(status)) return false;
  const record = ledger?.entries?.[exercise.hash];
  if (record && (record.note || record.solved)) return false;
  return true;
}

/**
 * Page text above an exercise with every key masked, for a question that
 * reads "the table above" or "that same line". The WHOLE page goes through
 * `maskKeys` (every key param blanked, every selfcheck / graphplot /
 * sortbins body replaced) before the window is cut: the old order — cut,
 * then mask with a regex that needed both selfcheck tags in view — handed a
 * model answer through whenever the window opened inside one, and it never
 * masked a sortbins' `"bin"` assignments or a graphplot's answer config at
 * all. What is left is the page's prose, figures, tables, and earlier
 * QUESTIONS — never an answer.
 */
export function maskedContext(pageSource, line, lines) {
  return maskKeys(pageSource).split('\n').slice(Math.max(0, line - 1 - lines), line - 1).join('\n');
}

/**
 * A multiple choice's options. In `mode="graph"` each option is a figure
 * spec and the separator is `===OPT===`, not a line break — splitting on
 * newlines there yields one "option" per spec line and a key that matches
 * none of them.
 */
export function optionsOf(exercise) {
  const separator = exercise.params.mode === 'graph' ? '===OPT===' : '\n';
  return exercise.inner.split(separator).map((line) => line.trim()).filter(Boolean);
}

/** The keyed option's text: `answer` normally, the option at `answerIndex`
 * in graph mode (where `answer` is absent). */
export function keyedOption(exercise) {
  if (exercise.params.mode === 'graph') return optionsOf(exercise)[Number(exercise.params.answerIndex)] ?? '';
  return exercise.params.answer || '';
}

export function emitPackets(root, { residualFillins = null, context = 0, only = null } = {}) {
  const byPage = new Map();
  const seen = new Set();
  const pages = new Map();
  for (const exercise of extractExercises(root)) {
    if (!SOLVED_KINDS.includes(exercise.kind)) continue;
    if (residualFillins && !isResidualFillin(exercise, residualFillins)) continue;
    if (only && !only.has(exercise.hash)) continue;
    if (seen.has(exercise.hash)) continue;
    seen.add(exercise.hash);
    if (!byPage.has(exercise.path)) byPage.set(exercise.path, []);
    const item = packetItem(exercise);
    if (context > 0) {
      if (!pages.has(exercise.path)) pages.set(exercise.path, readFileSync(exercise.path, 'utf8'));
      item.pageContext = maskedContext(pages.get(exercise.path), exercise.line, context);
    }
    byPage.get(exercise.path).push(item);
  }
  return byPage;
}

/** A measured fill-in's allowance of a unit or two of the last place. */
const ALLOWANCE = /(^|\s)last-digit:[12](\s|$)/;

/**
 * Grade one written answer against the live exercise. Returns
 *   { status: 'agrees' | 'disagrees' | 'unrecognized', detail }
 * — 'unrecognized' is a multiplechoice answer that names no option, which is
 * a solver slip to fix, not a finding about the key. An agreeing fill-in
 * carries `allowance` when the solver's value is right only inside the
 * item's `last-digit` allowance, not the key itself.
 */
export function gradeAnswer(exercise, written) {
  if (exercise.kind === 'multiplechoice') {
    const options = optionsOf(exercise);
    // A graph-mode option is a figure spec nobody should retype: a bare
    // 0-based option number names it.
    const byNumber = exercise.params.mode === 'graph' && /^\d+$/.test(String(written).trim())
      ? options[Number(String(written).trim())] : undefined;
    const chosen = byNumber ?? options.find((option) => compact(option) === compact(written));
    if (!chosen) return { status: 'unrecognized', detail: `"${written}" is not one of the options` };
    const key = keyedOption(exercise);
    if (compact(chosen) === compact(key)) return { status: 'agrees', detail: chosen };
    return { status: 'disagrees', detail: `solver: "${chosen}"; key: "${key}"` };
  }
  if (exercise.kind === 'sortbins') {
    let cfg;
    try { cfg = parseSortbinsConfig(exercise.inner.trim()); }
    catch (error) { return { status: 'unrecognized', detail: `config unreadable: ${error.message}` }; }
    // A solver that writes the mapping as a JSON string (Biology ch41–45
    // solve, September 24, 2026: all four sortbins) means the object.
    if (typeof written === 'string' && written.trim().startsWith('{')) {
      try { written = JSON.parse(written); } catch { /* left unrecognized below */ }
    }
    if (typeof written !== 'object' || written === null || Array.isArray(written)) {
      return { status: 'unrecognized', detail: 'a sortbins answer is an object mapping each item label to a bin label' };
    }
    const placements = [];
    const wrong = [];
    for (const [index, entry] of cfg.items.entries()) {
      const answeredKey = Object.keys(written).find((key) => compact(key) === compact(entry.label));
      if (answeredKey === undefined) return { status: 'unrecognized', detail: `no answer for item "${entry.label}"` };
      const bin = cfg.bins.findIndex((label) => compact(label) === compact(written[answeredKey]));
      if (bin === -1) return { status: 'unrecognized', detail: `"${written[answeredKey]}" is not one of the bins` };
      placements[index] = bin;
      if (bin !== entry.bin) wrong.push(`"${entry.label}" → solver: "${cfg.bins[bin]}"; key: "${cfg.bins[entry.bin]}"`);
    }
    if (checkSortbins(placements, cfg).status === 'correct') {
      return { status: 'agrees', detail: `all ${cfg.items.length} assignments` };
    }
    return { status: 'disagrees', detail: wrong.join('; ') };
  }
  if (exercise.kind === 'fillin') {
    if (typeof written !== 'string' || !written.trim()) return { status: 'unrecognized', detail: 'a fillin answer is the LaTeX a learner would type' };
    let verdict;
    try {
      verdict = checkAnswer(written, exercise.params.answer || '', { mode: exercise.params.answerMode, form: exercise.params.answerForm, ...graderOptionsFor(exercise.path) });
    } catch (error) {
      return { status: 'unrecognized', detail: `grader threw on "${written}": ${error.message.slice(0, 80)}` };
    }
    if (verdict === 'invalid' || verdict === 'empty') return { status: 'unrecognized', detail: `"${written}" does not parse (${verdict})` };
    // 'form' is the right VALUE in a form the exercise does not accept — the
    // key is confirmed; the form rule is the page's, not the solver's.
    if (verdict === 'correct' || verdict === 'form') {
      const agreed = { status: 'agrees', detail: `${written}${verdict === 'form' ? ' (form differs)' : ''}` };
      // A `last-digit:1|2` allowance takes a neighbouring value as right, so
      // "agrees" there does not say the solver reached the KEY. Graded again
      // to the digit, a solver's value that no longer passes is reported
      // (`report.allowance`): a key left a unit off its data — worked from
      // another table's masses, say — agrees with every solver otherwise.
      const form = String(exercise.params.answerForm || '');
      if (ALLOWANCE.test(form)) {
        let exact;
        try {
          exact = checkAnswer(written, exercise.params.answer || '', { mode: exercise.params.answerMode, form: form.replace(ALLOWANCE, '$1last-digit:0$2'), ...graderOptionsFor(exercise.path) });
        } catch { exact = 'correct'; }
        if (exact !== 'correct' && exact !== 'form') agreed.allowance = `solver: "${written}"; key: "${exercise.params.answer}"`;
      }
      return agreed;
    }
    // The key alone refused it. Say what the LIVE item answers with its
    // accept list: a key right only under the stem's given (omega > 0) keeps
    // the other writing there, and the parent adjudicates with that in view
    // (Calculus Volume 3, 3.4's exercise 165, December 22, 2026). It stays
    // a disagreement: the accept list is not the key.
    let live = '';
    if (exercise.params.accept) {
      try {
        live = `; the live item, with its accept list, answers ${checkAnswer(written, exercise.params.answer || '', { mode: exercise.params.answerMode, form: exercise.params.answerForm, accept: exercise.params.accept, ...graderOptionsFor(exercise.path) })}`;
      } catch { live = ''; }
    }
    return { status: 'disagrees', detail: `solver: "${written}"; key: "${exercise.params.answer}" (${verdict})${live}` };
  }
  const verdict = checkText(written, exercise.params.answer || '', { accept: exercise.params.accept || '', form: exercise.params.answerForm, question: exercise.params.question || '' });
  // Under a chemistry form, 'form' is the right atoms or a balanced multiple
  // written another way: the key is confirmed, as a fill-in's is.
  // …except the right atoms of a structure not written as one (a molecular
  // formula for a condensed key, `CONDENSED_FORM_MESSAGE`, chapter 20): that
  // holds every isomer, and confirms no structure — the solver's answer is
  // reported, not counted.
  const formMessage = verdict === 'form' ? checkChem(written, exercise.params.answer || '', { accept: exercise.params.accept || '', form: exercise.params.answerForm }).message : null;
  if (formMessage?.startsWith(CONDENSED_FORM_MESSAGE.slice(0, CONDENSED_FORM_MESSAGE.indexOf(',')))) {
    return { status: 'disagrees', detail: `solver: "${written}"; key: "${exercise.params.answer}" (a molecular formula for a structure: no structure confirmed)` };
  }
  // …and a nuclear equation typed without its mass numbers (chapter 21,
  // `NUCLEAR_MASS_MISSING`): the right elements and particles, no number
  // confirmed. (Without an atomic number the symbol still fixes it, and the
  // mass numbers are typed: that one is confirmed.)
  if (formMessage?.startsWith(NUCLEAR_MASS_MISSING.slice(0, NUCLEAR_MASS_MISSING.indexOf(':')))) {
    return { status: 'disagrees', detail: `solver: "${written}"; key: "${exercise.params.answer}" (species without mass numbers: no nuclide confirmed)` };
  }
  if (verdict === 'correct' || verdict === 'form') return { status: 'agrees', detail: `${written}${verdict === 'form' ? ' (form differs)' : ''}` };
  return {
    status: 'disagrees',
    detail: `solver: "${written}"; key: "${exercise.params.answer}"${exercise.params.accept ? ` (accept: ${exercise.params.accept})` : ''}`,
  };
}

/**
 * Compare a whole answers file against the live corpus. Returns the report
 * and the ledger result records that may be written (every agreement, and
 * every disagreement or flag that carries an adjudication).
 */
export function compareAnswers(answersFile, root, ledger) {
  const exercises = new Map();
  for (const exercise of extractExercises(root)) {
    if (SOLVED_KINDS.includes(exercise.kind) && !exercises.has(exercise.hash)) exercises.set(exercise.hash, exercise);
  }
  const by = answersFile.by || 'orchestrator';
  const report = { agrees: [], disagrees: [], flagged: [], unrecognized: [], missing: [], unanswered: [], allowance: [] };
  const results = [];
  const answered = new Set();

  for (const entry of answersFile.answers || []) {
    const exercise = exercises.get(entry.hash);
    if (!exercise) { report.missing.push(entry.hash); continue; }
    answered.add(entry.hash);
    const where = `${exercise.path}:${exercise.line}`;
    const graded = gradeAnswer(exercise, entry.answer || '');
    const existing = ledger?.entries?.[exercise.hash];
    // An exercise with no record yet (a re-hashed item, or a new section)
    // gets one from the solve itself: the orchestrator answering the
    // question and agreeing with the key — or settling the disagreement
    // against the source — is an independent re-derivation.
    const base = existing
      ? { hash: exercise.hash, verdict: existing.verdict, ...(existing.note ? { note: existing.note } : {}) }
      : { hash: exercise.hash, verdict: 'ok', note: SOLVE_NOTE };
    const flagged = Boolean(entry.alsoDefensible);

    if (graded.status === 'unrecognized') {
      report.unrecognized.push(`${where}: ${graded.detail}`);
      continue;
    }
    if (graded.allowance) report.allowance.push(`${where}: ${graded.allowance}`);
    if (graded.status === 'agrees' && !flagged) {
      report.agrees.push(where);
      results.push({ ...base, solved: { by, result: 'agrees' } });
      continue;
    }
    // A disagreement, or an agreement with another option called defensible:
    // both need the orchestrator's adjudication before anything is recorded.
    const kind = graded.status === 'disagrees' ? 'disagrees' : 'flagged';
    const line = `${where}: ${graded.detail}${flagged ? ` — also defensible: "${entry.alsoDefensible}"` : ''}`;
    if (entry.adjudicated) {
      report[kind].push(`${line}\n    adjudicated: ${entry.adjudicated}`);
      results.push({ ...base, solved: { by, result: 'adjudicated', note: entry.adjudicated } });
    } else {
      report[kind].push(`${line}\n    NOT ADJUDICATED — settle it against the pinned CNXML and add "adjudicated"`);
    }
  }
  for (const [hash, exercise] of exercises) {
    if (!answered.has(hash) && (exercise.path.startsWith(answersFile.scope || '\0'))) {
      report.unanswered.push(`${exercise.path}:${exercise.line}`);
    }
  }
  const unresolved = [...report.disagrees, ...report.flagged].filter((line) => line.includes('NOT ADJUDICATED')).length;
  return { report, results, unresolved };
}

/** What `isResidualFillin` needs: every mapped page's fill-in verdict from
 * the source-key gate and the ledger. The gate needs the pinned CNXML on
 * disk; a bundle it cannot read leaves its pages' fill-ins unconfirmed,
 * which lands them in the residual — the safe side — and the skip lines
 * say so. */
export async function residualContext() {
  const { checkCorpus, skipLines } = await import('./verify-source-keys.mjs');
  const { loadSourceLock } = await import('../lib/openstax-source.mjs');
  const corpus = checkCorpus(process.cwd(), { contentRoot: 'content' });
  const skipped = skipLines(process.cwd(), loadSourceLock(process.cwd()), corpus.skipped);
  for (const line of skipped) console.error(line);
  const sourceStatus = new Map(corpus.verdicts.map((v) => [`${v.page}:${v.line}`, v.status]));
  return { context: { sourceStatus, ledger: readLedger() }, skipped: skipped.length > 0 };
}

/* ---- CLI ------------------------------------------------------------------ */

if (process.argv[1] && resolve(process.argv[1]) === new URL(import.meta.url).pathname) {
  const [command, ...rest] = process.argv.slice(2);
  const valued = new Set(['--out', '--context', '--only', '--pages-out']);
  const positional = rest.filter((a, i) => !a.startsWith('--') && !valued.has(rest[i - 1]));
  const outIndex = rest.indexOf('--out');
  const out = outIndex === -1 ? null : rest[outIndex + 1];

  if (command === 'emit') {
    const root = positional[0];
    if (!root || !existsSync(root)) {
      console.error('usage: node tools/verify/solve-check.mjs emit <content-root-or-page> [--out packets-dir] [--pages-out masked-pages-dir] [--residual-fillins] [--context N] [--only hashes.json]');
      process.exit(2);
    }
    let residualFillins = null;
    if (rest.includes('--residual-fillins')) {
      const { context: residual } = await residualContext();
      residualFillins = residual;
    }
    const contextIndex = rest.indexOf('--context');
    const context = contextIndex === -1 ? 0 : Number(rest[contextIndex + 1]) || 0;
    // `--only <file>`: a JSON array of hashes, or one hash per line — the
    // follow-up pass for the items a solver marked UNSEEN.
    const onlyIndex = rest.indexOf('--only');
    let only = null;
    if (onlyIndex !== -1) {
      const text = readFileSync(rest[onlyIndex + 1], 'utf8');
      only = new Set(text.trim().startsWith('[') ? JSON.parse(text) : text.split(/\s+/).filter(Boolean));
    }
    const packets = emitPackets(root, { residualFillins, context, only });
    let items = 0;
    for (const list of packets.values()) items += list.length;
    // `--pages-out <dir>`: every page that has a packet, whole, with every
    // key masked — what a fresh solver reads instead of the live page, so
    // it can answer from the prose without ever seeing a shortcode's key.
    const pagesOutIndex = rest.indexOf('--pages-out');
    if (pagesOutIndex !== -1) {
      const pagesOut = rest[pagesOutIndex + 1];
      mkdirSync(pagesOut, { recursive: true });
      // Two books can share a section file name (Biology 3.2 and
      // Microbiology 7.2 are both 02-carbohydrates.md); a colliding name
      // gets its chapter folder as a prefix, or one page silently
      // overwrites the other and its items lose their source (September 23,
      // 2026: 3 of 225 pages).
      const seen = new Map();
      for (const page of packets.keys()) seen.set(basename(page), (seen.get(basename(page)) || 0) + 1);
      for (const page of packets.keys()) {
        const name = seen.get(basename(page)) > 1 ? `${basename(dirname(page))}--${basename(page)}` : basename(page);
        writeFileSync(join(pagesOut, name), maskFooter(maskKeys(readFileSync(page, 'utf8'))));
      }
      console.log(`masked ${packets.size} page(s) into ${pagesOut}/`);
    }
    if (out) {
      mkdirSync(out, { recursive: true });
      for (const [page, list] of packets) {
        const name = `${basename(page, '.md')}-${list[0].hash.slice(0, 6)}.json`;
        writeFileSync(join(out, name), `${JSON.stringify({ page, items: list }, null, 1)}\n`);
      }
      console.log(`emitted ${items} item(s) across ${packets.size} page(s) into ${out}/ — keys, accepts, and hints stripped`);
    } else {
      process.stdout.write(`${JSON.stringify([...packets].map(([page, list]) => ({ page, items: list })), null, 1)}\n`);
    }
    process.exit(0);
  }

  if (command === 'compare') {
    const file = positional[0];
    const root = positional[1] || 'content';
    if (!file || !existsSync(file)) {
      console.error('usage: node tools/verify/solve-check.mjs compare <answers.json> [content-root] [--out results-dir]');
      process.exit(2);
    }
    const answersFile = JSON.parse(readFileSync(file, 'utf8'));
    const { report, results, unresolved } = compareAnswers(answersFile, root, readLedger());
    for (const line of report.unrecognized) console.error(`? ${line}`);
    for (const line of report.disagrees) console.log(`✗ ${line}`);
    for (const line of report.flagged) console.log(`⚑ ${line}`);
    for (const hash of report.missing) console.error(`? no live exercise carries hash ${hash} (edited since the packet was emitted?)`);
    for (const line of report.unanswered) console.error(`· unanswered: ${line}`);
    // Not a disagreement and not a block: a list to read. Each row is either
    // a route's rounding (the allowance's purpose) or a key off its data.
    for (const line of report.allowance) console.log(`≈ ${line} — agrees only inside the last-digit allowance`);
    console.log(`solve-check: ${report.agrees.length} agree, ${report.disagrees.length} disagree, ${report.flagged.length} flagged, `
      + `${report.unrecognized.length} unrecognized, ${report.missing.length} missing, ${report.unanswered.length} unanswered; `
      + `${unresolved} unresolved${report.allowance.length ? `; ${report.allowance.length} inside the allowance only (≈ above — work each against the book's data)` : ''}`);
    if (out) {
      if (unresolved || report.unrecognized.length || report.missing.length) {
        console.error(`✖ not writing results: ${unresolved} unresolved disagreement(s)/flag(s), ${report.unrecognized.length} unrecognized, ${report.missing.length} missing`);
        process.exit(1);
      }
      mkdirSync(out, { recursive: true });
      const target = join(out, `${basename(file, '.json')}-solved.json`);
      writeFileSync(target, `${JSON.stringify({ results }, null, 1)}\n`);
      console.log(`wrote ${results.length} ledger record(s) to ${target} — merge with \`npm run ledger:merge -- ${out}\``);
    }
    process.exit(unresolved ? 1 : 0);
  }

  if (command === 'residual') {
    const root = positional[0] || 'content';
    if (!existsSync(root)) {
      console.error('usage: node tools/verify/solve-check.mjs residual <content-root>');
      process.exit(2);
    }
    const { context, skipped } = await residualContext();
    const seen = new Set();
    const residual = [];
    for (const exercise of extractExercises(root)) {
      if (seen.has(exercise.hash) || !isResidualFillin(exercise, context)) continue;
      seen.add(exercise.hash);
      residual.push(exercise);
    }
    if (skipped) {
      console.log(`⊘ fill-in third-reading gate not applied: a source bundle is not checked out, so ${residual.length} fill-in(s) under ${root} could not be judged against a source solution`);
      // Strict mode (CI, which fetches the pinned checkouts first): an
      // absent bundle is a failure, not a skip — the same switch
      // verify-source-keys reads.
      if (process.env.ATHENAEUM_REQUIRE_SOURCES) {
        console.error('✖ fill-in third reading: a source bundle is not checked out and ATHENAEUM_REQUIRE_SOURCES is set — run npm run source:fetch');
        process.exit(1);
      }
      process.exit(0);
    }
    for (const exercise of residual) console.error(`✗ ${exercise.path}:${exercise.line} fillin has no third reading: ${(exercise.params.question || '').slice(0, 80)}`);
    console.log(`${residual.length ? '✖' : '✓'} fill-in third reading: ${residual.length} fill-in(s) under ${root} that verify-answers cannot read, no source solution confirms, and no ledger note or solve explains`);
    if (residual.length) {
      console.error('  · derive each one and record a note, or answer it blind: `npm run solve:emit -- <root> --residual-fillins --out <dir>`, then `npm run solve:compare` and `npm run ledger:merge`');
    }
    process.exit(residual.length ? 1 : 0);
  }

  console.error('usage: node tools/verify/solve-check.mjs <emit|compare|residual> …');
  process.exit(2);
}
