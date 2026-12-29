/**
 * Test a ruling with the gates before it is sent to the author.
 *
 *   npm run ruling:try -- --page content/…/NN-section.md --fragment <file.md>
 *       [--replace <line>|<from>-<to> …] [--after <line>]
 *   npm run ruling:try -- --module mNNNNN --book physical-sciences/chemistry --fragment <file.md> [--review]
 *   … [--wording '<regex>' …] [--errata '<word>' …]
 *
 * A fragment is a Markdown file holding the item or items as the ruling would
 * have them on the page. On a page that exists, the trial page (the page with
 * the fragment in place) is built in memory — nothing under content/ is ever
 * written — and judged under the real page's path (the lints scope
 * themselves by it) by the gates' own code: verify-section's checks
 * (`verifySection`), the source-keys gate (`gateState`, `judgeSectionPage`,
 * `registerFailures`, `staleDeviations`, with DISCLOSED_DEVIATIONS read), and
 * the source-coverage gate (`checkCoveragePage`). What is printed is what the
 * ruling CHANGES: each failure the trial adds and each it removes, each
 * fragment item's keys verdict and the source exercise it was paired with,
 * the other items whose verdict moved, the units whose coverage moved, and
 * the page's other items of the fragment item's shortcode and answerForm
 * (its siblings) by their closing sentence. Two more lists are printed to be
 * read, and never fail: with --replace, a word diff of the replaced span and
 * the fragment, so that what differs is what the ruling says it changes
 * (`wordDiff`); and each key and `accept` member of the page that a sentence
 * the fragment adds prints, a stem, a hint, a display, a caption, or a Source
 * note (`keysPrinted`). A key that is a bare 0 to 4, "yes", or "no" is left
 * out of it and stays the reader's.
 *
 * Before the page exists (--module), the fragment is verified as a page of
 * the book would be (findings outside the fragment's own lines — the page
 * shape around it — are left out), each item is judged against the module's
 * keyed units, and the units the fragment covers are named. `--review` says
 * the fragment is for the Chapter Review page the module belongs to, so it is
 * judged against the chapter-level problems, and under that page's path.
 *
 * Last line `ruling:try — no new failure` or `ruling:try — N new
 * failure(s)`; exit 1 on a new failure, 2 on a usage error.
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CHAPTER_REVIEW_FILE } from '../lib/books.mjs';
import { shortcodes } from '../lib/content.mjs';
import { KEYED_ONLY_BOOKS, keyedUnits, moduleAliases, printedAbbreviations, printedNumerals } from '../lib/keyed-units.mjs';
import { bundleSourceDirectory, itemPages, loadSourceLock, pageScope } from '../lib/openstax-source.mjs';
import { verifySection } from './verify-section.mjs';
import {
  DISCLOSED_DEVIATIONS, ELEMENT_DATA_BOOKS, gateState, judgeKeyedSortbins, judgeKeyedUnit, judgeSectionPage,
  keyNumeral, linkedModule, pageItems, registerFailures, sameNumeral, staleDeviations,
} from './verify-source-keys.mjs';
import { numeralText, printsEqual, printsShaped, shapedKey } from '../source/knowledge-check.mjs';
import { foldedForms, normalizeText } from '../../assets/js/lib/text/check-text.mjs';
import { checkCoveragePage, coverage, sourceExercises } from './verify-source-coverage.mjs';
import { loadElements } from '../lib/elements.mjs';

export const REPO = fileURLToPath(new URL('../../', import.meta.url));
const ITEM_KINDS = ['fillin', 'textin', 'multiplechoice', 'sortbins', 'selfcheck'];
const ERRATA = 'docs/openstax-errata.md';
const USAGE = `usage: npm run ruling:try -- --page <content/…/page.md> --fragment <file.md> [--replace <line>|<from>-<to> …] [--after <line>]
       npm run ruling:try -- --module <mNNNNN> --book <shelf/book> --fragment <file.md> [--review]
       … [--wording '<regex>' …] [--errata '<word>' …]`;

export class UsageError extends Error {}

/* ---- arguments ------------------------------------------------------------ */

export function parseArgs(argv) {
  const repeatable = new Set(['replace', 'wording', 'errata']);
  const single = new Set(['page', 'fragment', 'after', 'module', 'book']);
  const options = { replace: [], wording: [], errata: [] };
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (!token.startsWith('--')) throw new UsageError(`unexpected argument ${JSON.stringify(token)}`);
    const eq = token.indexOf('=');
    const flag = eq === -1 ? token.slice(2) : token.slice(2, eq);
    if (token === '--review') { options.review = true; continue; }
    if (!repeatable.has(flag) && !single.has(flag)) throw new UsageError(`unknown flag --${flag}`);
    let value = eq === -1 ? argv[i += 1] : token.slice(eq + 1);
    if (value === undefined) throw new UsageError(`--${flag} needs a value`);
    if (repeatable.has(flag)) options[flag].push(value);
    else if (flag in options) throw new UsageError(`--${flag} given twice`);
    else options[flag] = value;
  }
  if (options.page && options.module) throw new UsageError('--page and --module are two modes: give one');
  if (options.review && !options.module) throw new UsageError('--review goes with --module: a page that exists is read as what it is');
  if (options.fragment && !options.page && !options.module) throw new UsageError('a fragment needs --page or --module');
  if (options.module && !options.book) throw new UsageError('--module needs --book <shelf/book>');
  if (!options.fragment && (options.replace.length || options.after)) throw new UsageError('--replace and --after need --fragment');
  if (options.replace.length && options.after) throw new UsageError('--replace and --after are two placements: give one');
  if (!options.fragment && !options.wording.length && !options.errata.length) throw new UsageError('nothing to try: give --fragment, --wording, or --errata');
  if (options.wording.length && !options.page && !options.book) throw new UsageError('--wording needs --page or --book (the book to count in)');
  for (const spec of options.replace) {
    if (!/^\d+(?:-\d+)?$/.test(spec)) throw new UsageError(`--replace ${JSON.stringify(spec)}: a line or a range <from>-<to>`);
  }
  if (options.after && !/^\d+$/.test(options.after)) throw new UsageError(`--after ${JSON.stringify(options.after)}: a line number`);
  for (const pattern of options.wording) {
    try { new RegExp(pattern, 'g'); } catch (error) { throw new UsageError(`--wording ${JSON.stringify(pattern)}: ${error.message}`); }
  }
  return options;
}

/* ---- the trial page ------------------------------------------------------- */

const lineAt = (text, index) => text.slice(0, index).split('\n').length;

/** Every gradable item of a page: its type, first and last line. */
export function itemSpans(markdown) {
  const spans = [];
  for (const type of ITEM_KINDS) {
    for (const sc of shortcodes(markdown, type)) {
      spans.push({ type, start: lineAt(markdown, sc.index), end: lineAt(markdown, Math.max(sc.index, sc.end - 1)) });
    }
  }
  return spans.sort((a, b) => a.start - b.start);
}

/**
 * The trial page's lines and, for each, where it came from: `{ from: 'page',
 * line }` or `{ from: 'fragment', line }`. `replace` names items by their
 * first line (or a range of first lines); the fragment stands where the
 * first of them stood. `after` puts it after the item that starts at that
 * line (else after the line). With neither, it closes the last Practice
 * group (before the attribution footer's `---`), or on a Chapter Review page
 * the last group of problems.
 */
export function buildTrial(pageText, fragmentText, { replace = [], after = null } = {}) {
  const pageLines = pageText.split('\n');
  const fragmentLines = fragmentText.replace(/\n+$/, '').split('\n');
  const spans = itemSpans(pageText);
  const origin = pageLines.map((_, index) => ({ from: 'page', line: index + 1 }));
  const fragment = fragmentLines.map((_, index) => ({ from: 'fragment', line: index + 1 }));
  let removed = [];
  let at;
  if (replace.length) {
    for (const spec of replace) {
      const [from, to] = spec.split('-').map(Number);
      const chosen = spans.filter((span) => (to === undefined ? span.start === from : span.start >= from && span.start <= to));
      if (!chosen.length) throw new UsageError(`--replace ${spec}: no item starts ${to === undefined ? 'at line' : 'in lines'} ${spec} (items start at ${spans.map((span) => span.start).slice(0, 12).join(', ')}${spans.length > 12 ? ', …' : ''})`);
      // A range takes everything from its first item's first line to its last item's last.
      if (to !== undefined) removed.push({ start: chosen[0].start, end: Math.max(...chosen.map((span) => span.end)) });
      else removed.push(...chosen.map((span) => ({ start: span.start, end: span.end })));
    }
    removed.sort((a, b) => a.start - b.start);
    for (let i = 1; i < removed.length; i += 1) {
      if (removed[i].start <= removed[i - 1].end) throw new UsageError('--replace: two replaced spans overlap');
    }
    at = removed[0].start - 1;
  } else if (after) {
    const line = Number(after);
    if (line < 1 || line > pageLines.length) throw new UsageError(`--after ${after}: the page has ${pageLines.length} lines`);
    const span = spans.find((candidate) => candidate.start === line);
    const end = span ? span.end : line;
    at = end;
  } else {
    const practice = pageLines.findLastIndex((line) => /^##[ \t]+(?:Practice|Additional problems|Challenge problems)\b/.test(line));
    if (practice === -1) throw new UsageError('the page has no `## Practice` heading (nor a Chapter Review page\'s problems) to append to: give --after or --replace');
    let end = pageLines.findIndex((line, index) => index > practice && (/^##[ \t]/.test(line) || /^---[ \t]*$/.test(line)));
    if (end === -1) end = pageLines.length;
    while (end > practice + 1 && !pageLines[end - 1].trim()) end -= 1;
    at = end;
  }
  const keep = (index) => !removed.some((span) => index + 1 >= span.start && index + 1 <= span.end);
  const lines = [];
  const from = [];
  const insert = () => {
    const blankBefore = lines.length && lines.at(-1).trim() !== '';
    if (blankBefore && !replace.length) { lines.push(''); from.push({ from: 'fragment', line: 0 }); }
    lines.push(...fragmentLines);
    from.push(...fragment);
    if (!replace.length) { lines.push(''); from.push({ from: 'fragment', line: 0 }); }
  };
  pageLines.forEach((line, index) => {
    if (index === at) insert();
    if (keep(index)) { lines.push(line); from.push(origin[index]); }
  });
  if (at >= pageLines.length) insert();
  const replaced = spans.filter((span) => removed.some((r) => span.start >= r.start && span.start <= r.end));
  return { text: lines.join('\n'), origin: from, replaced, removed: removed.map((span) => pageLines.slice(span.start - 1, span.end).join('\n')).join('\n') };
}

/* ---- what the fragment says ------------------------------------------------ */

/** Prose as its sentences, a link read by its words. */
const unaddressed = (text) => String(text ?? '').replace(/\]\([^)]*\)/g, ']');
const sentencesOf = (text) => unaddressed(text).split(/(?<=[.?!][)\]”’"*]*)\s+/).map((sentence) => sentence.replace(/\s+/g, ' ').trim()).filter(Boolean);

/**
 * Every run of words a fragment shows a reader: `{ line, part, sentence, own }`,
 * `own` true for what stands on an item of its own (a key in ITS display or
 * among ITS options is no giveaway; one in its stem or its hint is).
 */
export function fragmentSentences(fragmentText) {
  const said = [];
  const say = (line, part, text, own = false) => sentencesOf(text).forEach((sentence) => said.push({ line, part, sentence, own }));
  let prose = fragmentText;
  for (const kind of [...ITEM_KINDS, 'graphplot', 'mediafigure', 'apfigure']) {
    for (const sc of shortcodes(fragmentText, kind)) {
      const line = lineAt(fragmentText, sc.index);
      const p = sc.params;
      for (const [name, part] of [['question', 'stem'], ['hint', 'hint'], ['caption', 'caption'], ['alt', 'alt'], ['longdesc', 'longdesc']]) say(line, part, p[name]);
      say(line, 'display', p.answerDisplay, true);
      if (kind === 'multiplechoice') for (const option of (sc.inner ?? '').split('\n')) say(line, 'option', option, true);
      if (kind === 'selfcheck') for (const paragraph of (sc.inner ?? '').split(/===CHECKS===|\n[ \t]*\n/)) say(line, 'model answer', paragraph, true);
      if (kind === 'sortbins') for (const [, label] of (sc.inner ?? '').matchAll(/"((?:[^"\\]|\\.)*)"(?!\s*:)/g)) say(line, 'label', label, true);
      prose = prose.slice(0, sc.index) + prose.slice(sc.index, sc.end).replace(/[^\n]/g, ' ') + prose.slice(sc.end);
    }
  }
  prose = prose.replace(/\{\{<[\s\S]*?>\}\}/g, (tag) => tag.replace(/[^\n]/g, ' '));
  for (const { 0: paragraph, index } of prose.matchAll(/\S(?:[^\n]|\n(?![ \t]*\n))*/g)) {
    say(lineAt(prose, index), /^\*Source note:\*/.test(paragraph) ? 'Source note' : 'text', paragraph);
  }
  return said.sort((a, b) => a.line - b.line);
}

/** A key read by eye and never looked for: it stands in every other sentence. */
const BY_EYE = /^(?:[0-4]|yes|no)$/i;

/** Whether a sentence prints a key: a number by its value with its sign aside, a vector or an expression whole, a word or a phrase by itself. */
function printsKey(said, key, type, file) {
  // (A section's or a figure's number is no value.)
  const sentence = said.replace(/\b(Sections?|Figures?|Chapters?|Appendix)\s+\d+(?:\.\d+)?/g, '$1');
  const numeral = keyNumeral(key);
  if (numeral) return printedNumerals(numeralText(sentence)).some((printed) => sameNumeral({ ...printed, negative: false }, { ...numeral, negative: false }));
  const shaped = type === 'fillin' ? shapedKey(key) : null;
  if (shaped) return printsShaped(sentence, shaped) || (!shaped.vector && printsEqual(sentence, key, file));
  const word = normalizeText(key);
  const text = ` ${normalizeText(sentence)} `;
  return word.length > 0 && [word, ...foldedForms(word)].some((form) => text.includes(` ${form} `));
}

/**
 * The keys and `accept` members of the trial page that a sentence the fragment
 * ADDS prints (one the page as it stands, `pageText`, does not hold):
 * `{ key, type, place, line, part, sentence }`, a Source note's first. A list
 * to read, never a verdict: an ordinary word or a datum recurs by chance.
 */
export function keysPrinted({ text, origin }, pageText, fragmentText, file = '') {
  const flat = unaddressed(pageText).replace(/\s+/g, ' ');
  const added = fragmentSentences(fragmentText).filter(({ sentence }) => !flat.includes(sentence));
  const hits = [];
  if (!added.length) return hits;
  for (const item of pageItems(text)) {
    if (!['fillin', 'textin', 'multiplechoice'].includes(item.type)) continue;
    const place = origin[item.line - 1] ?? { from: 'page', line: item.line };
    const keys = [...new Set([item.answer, ...String(item.accept ?? '').split(item.type === 'fillin' ? ';;' : '|')].map((key) => key.trim()).filter((key) => key && !BY_EYE.test(key)))];
    for (const { line, part, sentence, own } of added) {
      const itself = place.from === 'fragment' && place.line === line;
      // (A choice's stem may name the things it offers.)
      if (itself && (own || (part === 'stem' && item.type === 'multiplechoice'))) continue;
      for (const key of keys) if (printsKey(sentence, key, item.type, file)) hits.push({ key, type: item.type, place, line, part, sentence });
    }
  }
  return hits.sort((a, b) => (b.part === 'Source note') - (a.part === 'Source note') || a.line - b.line);
}

/**
 * The words that differ between two texts, white space aside: each run as
 * "… before [-gone-] {+new+} after …", three words of the common text on each
 * side; [] where no word differs, and null where more than half the replaced
 * words are gone: that fragment is another item, and a diff of it says nothing.
 */
export function wordDiff(before, after) {
  const a = before.split(/\s+/).filter(Boolean);
  const b = after.split(/\s+/).filter(Boolean);
  const common = Array.from({ length: a.length + 1 }, () => new Uint32Array(b.length + 1));
  for (let i = a.length - 1; i >= 0; i -= 1) for (let j = b.length - 1; j >= 0; j -= 1) common[i][j] = a[i] === b[j] ? common[i + 1][j + 1] + 1 : Math.max(common[i + 1][j], common[i][j + 1]);
  if (a.length && common[0][0] < a.length / 2) return null;
  const runs = [];
  let [i, j] = [0, 0];
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) { i += 1; j += 1; continue; }
    const [fromA, fromB] = [i, j];
    while ((i < a.length || j < b.length) && !(i < a.length && j < b.length && a[i] === b[j])) {
      if (j >= b.length || (i < a.length && common[i + 1][j] >= common[i][j + 1])) i += 1; else j += 1;
    }
    const [gone, come] = [a.slice(fromA, i).join(' '), b.slice(fromB, j).join(' ')];
    runs.push([`${fromA > 3 ? '… ' : ''}${a.slice(Math.max(0, fromA - 3), fromA).join(' ')}`.trim(), gone && `[-${gone}-]`, come && `{+${come}+}`, `${a.slice(i, i + 3).join(' ')}${i + 3 < a.length ? ' …' : ''}`.trim()].filter(Boolean).join(' '));
  }
  return runs;
}

/** The keys a fragment's added words print, as the report lists them: one line a key, with the first place and how many more. */
function reportKeys(report, all) {
  const hits = [...Map.groupBy(all, ({ key, type, place }) => `${label(place)} ${type} ${key}`).values()].map(([first, ...more]) => ({ ...first, more: more.length }));
  report.say(`keys the added words print: ${hits.length} (a list to read, never a failure; a key that is a bare 0 to 4, "yes", or "no" is not looked for)`);
  report.list(hits.map(({ key, type, place, line, part, sentence, more }) => `${label(place)} ${type} ${JSON.stringify(short(key, 60))} — in the ${part} at fragment L${line}: ${JSON.stringify(short(sentence, 160))}${more ? `, and in ${more} more sentence(s)` : ''}`), 20);
}

/** `L12` on the page, `fragment L3` in the fragment. */
const label = (place) => (place.from === 'fragment' ? `fragment L${place.line}` : `L${place.line}`);

/** A message's trial line numbers rewritten as page or fragment lines, so a
 * finding of the page as it stands matches the same finding on the trial. */
function relabel(message, origin) {
  const at = (n) => origin[Number(n) - 1] ?? { from: 'page', line: Number(n) };
  return message
    .replace(/\bL(\d+):/g, (_, n) => `${label(at(n))}:`)
    .replace(/\bline (\d+)\b/g, (_, n) => `line ${label(at(n)).replace(/^L/, '')}`);
}

const identity = (text) => text.split('\n').map((_, index) => ({ from: 'page', line: index + 1 }));

/** Multiset difference: what `after` has that `before` has not. */
function added(before, after) {
  const count = new Map();
  for (const key of before) count.set(key, (count.get(key) ?? 0) + 1);
  const out = [];
  for (const key of after) {
    if (count.get(key)) count.set(key, count.get(key) - 1);
    else out.push(key);
  }
  return out;
}

/* ---- the book and its module -------------------------------------------- */

function sourceMap(repo) {
  return JSON.parse(readFileSync(path.join(repo, 'data/openstax/source-map.json'), 'utf8'));
}

/** The module file of a section, or why it cannot be read. */
function moduleFile(repo, section) {
  const lock = loadSourceLock(repo);
  if (!lock.bundles[section.bundle]) return { skip: `bundle ${section.bundle} is not in the source lock` };
  const directory = bundleSourceDirectory(repo, lock, section.bundle);
  if (!existsSync(directory)) return { skip: `no source checkout at ${path.relative(repo, directory)}/ (npm run source:fetch -- --bundle ${section.bundle})` };
  const file = path.join(directory, 'modules', section.moduleId, 'index.cnxml');
  if (!existsSync(file)) return { skip: `module ${section.moduleId} is not in the checkout` };
  return { xml: readFileSync(file, 'utf8') };
}

/* ---- the gates on one page ----------------------------------------------- */

/** The source-keys gate on one page text, as the real gate judges it. */
function keysGate(repo, section, markdown, xml, { register = true } = {}) {
  const state = gateState(repo, DISCLOSED_DEVIATIONS);
  judgeSectionPage(state, section, markdown, xml);
  if (register) state.failures.push(...registerFailures(repo, state.differences, [section.localPath]));
  state.failures.push(...staleDeviations(DISCLOSED_DEVIATIONS, state.used, [section.localPath]));
  return state;
}

/** One item's outcome in a gate state: its failure, or its verdict and notes. */
function outcomeAt(state, localPath, line) {
  const failure = state.failures.find((entry) => entry.page === localPath && entry.line === line);
  if (failure) return `FAILS: ${failure.detail.split('\n')[0]}`;
  const verdict = state.verdicts.find((entry) => entry.page === localPath && entry.line === line);
  const notes = state.notes.filter((note) => note.startsWith(`${localPath}:${line} `)).map((note) => note.slice(`${localPath}:${line} `.length));
  return [verdict ? verdict.status : notes.length ? null : 'confirmed', ...notes].filter(Boolean).join('; ');
}

/** The source exercise the keys gate pairs an item with (keyed-only books). */
function pairing(item, units, options) {
  if (!units) return null;
  try {
    const verdict = item.type === 'sortbins' ? judgeKeyedSortbins(item, units, { aliases: options.aliases }) : judgeKeyedUnit(item, units, options);
    return verdict?.exercise?.id ?? null;
  } catch { return null; }
}

const closingSentence = (question) => String(question ?? '').trim().split(/(?<=[.?!][)”’"]?)\s+/).pop();
const short = (text, n = 110) => (text.length > n ? `${text.slice(0, n - 1)}…` : text);

/* ---- output --------------------------------------------------------------- */

class Report {
  constructor() { this.lines = []; this.newFailures = 0; }
  say(line) { this.lines.push(line); }
  /** A list, at most `cap` lines, the rest counted. */
  list(entries, cap, indent = '  ') {
    for (const entry of entries.slice(0, cap)) this.lines.push(`${indent}${entry}`);
    if (entries.length > cap) this.lines.push(`${indent}… ${entries.length - cap} more`);
  }
}

/* ---- the modes ------------------------------------------------------------ */

function tryOnPage(repo, options, report) {
  const localPath = path.relative(repo, path.resolve(options.page)).split(path.sep).join('/');
  if (!localPath.startsWith('content/') || !existsSync(path.join(repo, localPath))) throw new UsageError(`--page ${options.page}: not a page under content/`);
  const pageText = readFileSync(path.join(repo, localPath), 'utf8');
  const fragmentText = readFileSync(path.resolve(options.fragment), 'utf8');
  const trial = buildTrial(pageText, fragmentText, { replace: options.replace, after: options.after });
  const pageOrigin = identity(pageText);
  const placed = options.replace.length
    ? `replacing ${trial.replaced.map((span) => `${span.type} L${span.start}`).join(', ')}`
    : options.after ? `after L${options.after}` : 'appended to the last Practice group';
  report.say(`ruling:try ${localPath} — fragment ${path.basename(options.fragment)} ${placed}`);
  if (options.replace.length) {
    const runs = wordDiff(trial.removed, fragmentText);
    report.say(`word diff, the replaced text against the fragment: ${!runs ? 'not printed — fewer than half the replaced words are kept' : runs.length ? `${runs.length} change(s), each to be one the ruling names` : 'no word differs'}`);
    report.list(runs ?? [], 60);
  }
  reportKeys(report, keysPrinted(trial, pageText, fragmentText, localPath));

  // 1. verify-section
  const strip = (message) => message.replace(`${localPath}: `, '');
  const before = verifySection(pageText, localPath);
  const after = verifySection(trial.text, localPath);
  const beforeKeys = before.problems.map((message) => relabel(strip(message), pageOrigin));
  const afterKeys = after.problems.map((message) => relabel(strip(message), trial.origin));
  const adds = added(beforeKeys, afterKeys);
  const removes = added(afterKeys, beforeKeys);
  report.newFailures += adds.length;
  report.say(`verify-section: ${adds.length} added, ${removes.length} removed (page as it stands: ${before.problems.length} problem(s))`);
  report.list(adds.map((message) => `+ ${short(message, 300)}`), 6);
  report.list(removes.map((message) => `- ${short(message, 160)}`), 3);
  const practiceCount = (facts) => /practice items (\d+)/.exec(facts ?? '')?.[1];
  if (practiceCount(before.facts) !== practiceCount(after.facts)) report.say(`  practice items ${practiceCount(before.facts)} → ${practiceCount(after.facts)}`);

  const fragmentItems = pageItems(trial.text).filter((item) => trial.origin[item.line - 1]?.from === 'fragment');
  const section = itemPages(sourceMap(repo)).find((entry) => entry.localPath === localPath);

  // 2 and 3. the source gates
  if (!section) {
    report.say('source-keys gate: skipped — the page is not in data/openstax/source-map.json');
    report.say('source-coverage gate: skipped — the page is not in data/openstax/source-map.json');
  } else {
    const module = moduleFile(repo, section);
    if (module.skip) {
      report.say(`source-keys gate: skipped — ${module.skip}`);
      report.say(`source-coverage gate: skipped — ${module.skip}`);
    } else {
      const xml = module.xml;
      const base = keysGate(repo, section, pageText, xml);
      const tried = keysGate(repo, section, trial.text, xml);
      const failureKey = (state, origin) => state.failures.map((entry) => `${entry.line ? `${label(origin[entry.line - 1] ?? { from: 'page', line: entry.line })}: ` : ''}${relabel(entry.detail.split('\n')[0], origin)}`);
      const keyAdds = added(failureKey(base, pageOrigin), failureKey(tried, trial.origin));
      const keyRemoves = added(failureKey(tried, trial.origin), failureKey(base, pageOrigin));
      report.newFailures += keyAdds.length;
      report.say(`source-keys gate (${section.moduleId}, DISCLOSED_DEVIATIONS read): ${keyAdds.length} failure(s) added, ${keyRemoves.length} removed`);
      const units = KEYED_ONLY_BOOKS.includes(section.book) ? keyedUnits(xml, { linked: linkedModule, scope: pageScope(section) }) : null;
      const judgeOptions = {
        aliases: units ? moduleAliases(xml) : [], abbreviations: units ? printedAbbreviations(xml) : [],
        elements: ELEMENT_DATA_BOOKS.includes(section.book) ? loadElements(repo) : null, file: section.localPath,
      };
      report.list(fragmentItems.map((item) => {
        const exercise = pairing(item, units, judgeOptions);
        return `${label(trial.origin[item.line - 1])} ${item.type}${item.form ? ` (${item.form})` : ''}: ${short(outcomeAt(tried, localPath, item.line), 150)} — ${exercise ? `paired with ${exercise}` : 'no keyed unit'}`;
      }), 8);
      // Every other item whose verdict the trial moved.
      const baseItems = new Map(pageItems(pageText).map((item) => [item.line, outcomeAt(base, localPath, item.line)]));
      const moved = [];
      for (const item of pageItems(trial.text)) {
        const place = trial.origin[item.line - 1];
        if (place?.from !== 'page') continue;
        const was = baseItems.get(place.line);
        const now = outcomeAt(tried, localPath, item.line);
        if (was !== now) moved.push(`L${place.line} ${item.type}: ${short(was ?? '?', 60)} → ${short(now, 80)}`);
      }
      report.list(moved, 4);
      const lineless = keyAdds.filter((entry) => !/^(fragment )?L\d+: /.test(entry));
      report.list(lineless.map((entry) => `+ ${short(entry, 200)}`), 3);
      report.list(keyRemoves.map((entry) => `- ${short(entry, 140)}`), 2);

      const covBase = checkCoveragePage(section, pageText, xml);
      const covTrial = checkCoveragePage(section, trial.text, xml);
      const covKey = (result, origin) => result.failures.map((entry) => relabel(entry.detail, origin));
      const covAdds = added(covKey(covBase, pageOrigin), covKey(covTrial, trial.origin));
      const covRemoves = added(covKey(covTrial, trial.origin), covKey(covBase, pageOrigin));
      report.newFailures += covAdds.length;
      const covered = (row) => row && !['missing', 'unkeyed-rendered', 'omitted'].includes(row.status);
      const baseRows = new Map(covBase.results.map((row) => [row.id, row]));
      const lost = [];
      const gained = [];
      for (const row of covTrial.results) {
        const was = baseRows.get(row.id);
        if (covered(was) && !covered(row)) lost.push(`${row.id}: ${was.status} → ${row.status}`);
        if (!covered(was) && covered(row)) gained.push(`${row.id}: ${was?.status ?? 'absent'} → ${row.status}${row.line ? ` (${label(trial.origin[row.line - 1] ?? { from: 'page', line: row.line })})` : ''}`);
      }
      report.say(`source-coverage gate: ${lost.length} unit(s) no longer covered, ${gained.length} newly covered; ${covAdds.length} failure(s) added, ${covRemoves.length} removed`);
      report.list(lost.map((entry) => `- ${entry}`), 4);
      report.list(gained.map((entry) => `+ ${entry}`), 3);
      report.list(covAdds.filter((entry) => !lost.some((row) => entry.includes(` ${row.split(':')[0]} `))).map((entry) => `+ ${short(entry, 200)}`), 3);
    }
  }

  // 4. siblings
  const seen = new Set();
  for (const item of fragmentItems) {
    const kind = `${item.type}|${item.form ?? ''}`;
    if (seen.has(kind)) continue;
    seen.add(kind);
    // The form's KIND is the form with its counts taken out: a ruling that
    // keys `decimal-places:3` is read beside the page's `decimal-places:2`
    // items too, since they close the same way ("Enter the pOH.").
    const kindOf = (form) => String(form ?? '').replace(/\d+/g, '<n>');
    const onPage = pageItems(trial.text).filter((other) => trial.origin[other.line - 1]?.from === 'page' && other.type === item.type);
    const siblings = onPage.filter((other) => (other.form ?? '') === (item.form ?? ''));
    const kin = onPage.filter((other) => !siblings.includes(other) && kindOf(other.form) === kindOf(item.form));
    const others = onPage.length - siblings.length - kin.length;
    const more = [kin.length ? `${kin.length} more of the kind ${kindOf(item.form)}` : '', others ? `${others} ${item.type} of other forms` : ''].filter(Boolean).join(', ');
    report.say(`siblings (${item.type}${item.form ? ` answerForm="${item.form}"` : ''}): ${siblings.length} on the page${more ? ` (and ${more})` : ''}`);
    report.list([
      ...siblings.map((other) => `L${trial.origin[other.line - 1].line}: ${short(closingSentence(other.question), 120)}`),
      ...kin.map((other) => `L${trial.origin[other.line - 1].line} [${other.form}]: ${short(closingSentence(other.question), 100)}`),
    ], 6);
  }
}

function tryBeforePage(repo, options, report) {
  const map = sourceMap(repo);
  const bookName = options.book.split('/').pop();
  const book = map.books[bookName];
  if (!book || book.contentPath !== `content/${options.book}`) throw new UsageError(`--book ${options.book}: no such book in data/openstax/source-map.json`);
  const mapped = (options.review ? map.reviews : map.sections).find((entry) => entry.moduleId === options.module);
  const section = mapped ?? {
    localPath: `${book.contentPath}/99-ruling-try/${options.review ? CHAPTER_REVIEW_FILE : '99-ruling-try.md'}`, bundle: book.bundle, book: bookName,
    moduleId: options.module, sourceSection: '?', ...(options.review ? { sourceChapter: '99' } : {}),
  };
  const fragmentText = readFileSync(path.resolve(options.fragment), 'utf8').replace(/\n+$/, '');
  // The fragment inside the least page shape the lints read; findings outside
  // the fragment's own lines are that shape's, and are left out.
  const head = ['---', 'title: "ruling:try"', '---', '', ...(options.review ? ['## Additional problems', ''] : ['## Practice', '', '### ruling:try', ''])];
  const page = [...head, fragmentText, ''].join('\n');
  const origin = page.split('\n').map((_, index) => (index >= head.length && index < head.length + fragmentText.split('\n').length
    ? { from: 'fragment', line: index - head.length + 1 } : { from: 'shape', line: index + 1 }));
  report.say(`ruling:try ${options.module} (${mapped ? mapped.localPath : `unmapped, judged as ${section.localPath}`}) — fragment ${path.basename(options.fragment)}`);
  const result = verifySection(page, section.localPath);
  const mine = [];
  let shape = 0;
  for (const message of result.problems.map((entry) => entry.replace(`${section.localPath}: `, ''))) {
    const at = /^L(\d+):/.exec(message);
    if (at && origin[Number(at[1]) - 1]?.from !== 'fragment') { shape += 1; continue; }
    mine.push(relabel(message, origin));
  }
  report.newFailures += mine.length;
  report.say(`verify-section: ${mine.length} failure(s) in the fragment (${shape} finding(s) of the page shape around it left out)`);
  report.list(mine.map((message) => `+ ${short(message, 300)}`), 8);
  reportKeys(report, keysPrinted({ text: page, origin }, '', fragmentText, section.localPath));

  const module = moduleFile(repo, section);
  if (module.skip) {
    report.say(`source-keys gate: skipped — ${module.skip}`);
    report.say(`source-coverage gate: skipped — ${module.skip}`);
    return;
  }
  const xml = module.xml;
  const state = gateState(repo, DISCLOSED_DEVIATIONS);
  judgeSectionPage(state, section, page, xml);
  report.newFailures += state.failures.length;
  report.say(`source-keys gate (${options.module}, DISCLOSED_DEVIATIONS read; register and stale entries not judged without the page): ${state.failures.length} failure(s)`);
  const units = KEYED_ONLY_BOOKS.includes(section.book) ? keyedUnits(xml, { linked: linkedModule, scope: pageScope(section) }) : null;
  const judgeOptions = {
    aliases: units ? moduleAliases(xml) : [], abbreviations: units ? printedAbbreviations(xml) : [],
    elements: ELEMENT_DATA_BOOKS.includes(section.book) ? loadElements(repo) : null, file: section.localPath,
  };
  const items = pageItems(page).filter((item) => origin[item.line - 1]?.from === 'fragment');
  report.list(items.map((item) => {
    const exercise = pairing(item, units, judgeOptions);
    return `${label(origin[item.line - 1])} ${item.type}${item.form ? ` (${item.form})` : ''}: ${short(outcomeAt(state, section.localPath, item.line), 150)} — ${exercise ? `paired with ${exercise}` : 'no keyed unit'}`;
  }), 10);
  report.list(state.failures.filter((entry) => !entry.line).map((entry) => `+ ${short(entry.detail.split('\n')[0], 200)}`), 3);
  // (A key filed in DISCLOSED_DEVIATIONS carries the value it corrects, as on the page: `checkCoveragePage`.)
  const corrected = DISCLOSED_DEVIATIONS.filter((entry) => entry.page === section.localPath);
  const judged = coverage(page, sourceExercises(xml, { scope: pageScope(section) }), { keyedOnly: KEYED_ONLY_BOOKS.includes(section.book), corrected });
  const rows = judged.filter((row) => ['rendered', 'folded', 'graded-il'].includes(row.status));
  // A unit an item of the fragment reads as its own, still owed an item of its own kind.
  const partly = judged.filter((row) => row.status === 'missing' && row.detail);
  report.say(`source-coverage: the whole module cannot be judged from a fragment; it covers ${rows.length} unit(s)${partly.length ? `, and ${partly.length} in part` : ''}`);
  report.list(rows.map((row) => `${row.id} ${row.status}${row.line ? ` by ${label(origin[row.line - 1] ?? { from: 'shape', line: row.line })}` : ''}`), 6);
  report.list(partly.map((row) => `${row.id} in part: ${short(row.detail, 160)}`), 3);
}

/* ---- the counts ----------------------------------------------------------- */

function markdownFiles(directory) {
  const out = [];
  for (const name of readdirSync(directory)) {
    const full = path.join(directory, name);
    if (statSync(full).isDirectory()) out.push(...markdownFiles(full));
    else if (name.endsWith('.md')) out.push(full);
  }
  return out;
}

function counts(repo, options, report) {
  const bookKey = options.book ?? path.relative(repo, path.resolve(options.page)).split(path.sep).slice(1, 3).join('/');
  for (const pattern of options.wording) {
    const directory = path.join(repo, 'content', bookKey);
    if (!existsSync(directory)) { report.say(`wording /${pattern}/: no book at content/${bookKey}`); continue; }
    const forms = new Map();
    for (const file of markdownFiles(directory)) {
      for (const match of readFileSync(file, 'utf8').matchAll(new RegExp(pattern, 'g'))) {
        if (!match[0]) continue;
        forms.set(match[0], (forms.get(match[0]) ?? 0) + 1);
      }
    }
    const sorted = [...forms].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    report.say(`wording /${pattern}/ across content/${bookKey}: ${sorted.reduce((sum, [, n]) => sum + n, 0)} match(es), ${sorted.length} form(s)`);
    report.list(sorted.map(([form, n]) => `${String(n).padStart(5)} ${short(JSON.stringify(form), 100)}`), 6);
  }
  for (const word of options.errata) {
    const file = path.join(repo, ERRATA);
    if (!existsSync(file)) { report.say(`errata "${word}": no errata log here`); continue; }
    const needle = word.toLowerCase();
    const hits = readFileSync(file, 'utf8').split('\n').map((line, index) => ({ line, index }))
      .filter(({ line }) => line.toLowerCase().includes(needle));
    report.say(`errata "${word}": ${hits.length} line(s) of ${ERRATA}`);
    report.list(hits.map(({ line, index }) => `L${index + 1}: ${short(line.trim(), 130)}`), 5);
  }
}

/* ---- main ----------------------------------------------------------------- */

/** Run the tool; returns { text, status }. Paths resolve against `cwd`. */
export function run(argv, { repo = REPO, cwd = process.cwd() } = {}) {
  let options;
  const report = new Report();
  const previous = process.cwd();
  try {
    options = parseArgs(argv);
    for (const key of ['page', 'fragment']) if (options[key]) options[key] = path.resolve(cwd, options[key]);
    if (options.fragment && !existsSync(options.fragment)) throw new UsageError(`--fragment ${options.fragment}: no such file`);
    // verify-section reads data/media relative to the working directory.
    process.chdir(repo);
    if (options.fragment && options.page) tryOnPage(repo, options, report);
    else if (options.fragment) tryBeforePage(repo, options, report);
    counts(repo, options, report);
  } catch (error) {
    if (error instanceof UsageError) return { text: `ruling:try: ${error.message}\n${USAGE}`, status: 2 };
    throw error;
  } finally {
    process.chdir(previous);
  }
  const n = report.newFailures;
  report.say(n ? `ruling:try — ${n} new failure(s)` : 'ruling:try — no new failure');
  return { text: report.lines.join('\n'), status: n ? 1 : 0 };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { text, status } = run(process.argv.slice(2), { cwd: process.env.INIT_CWD || process.cwd() });
  (status === 2 ? console.error : console.log)(text);
  process.exit(status);
}
