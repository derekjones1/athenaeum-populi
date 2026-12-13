/**
 * Chemistry lints the readings of Sections 21.5–21.6 asked for (December 12,
 * 2026). The same shape as chemistry-ch21.mjs: each is a function of one
 * page's text, its items, and its filename, returning `[{ index, message }]`.
 * `CH21B_LINTS` names each; `CH21B_LINTS_ON` lists the ones lints-leaks.mjs
 * runs on a Chemistry page. A lint named in `CH21B_LINTS` and not in
 * `CH21B_LINTS_ON` is measured and awaits its sweep.
 *
 * Both read the page as lints-leaks.mjs hands it over (code and comments
 * blanked, offsets kept), one line at a time: a paragraph, a list item, a
 * table row, and a shortcode parameter are each one line in this book.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { blankPreservingOffsets } from '../lib/content.mjs';
import { asPrinted } from './chemistry-ch18.mjs';
import { nuclidesNamed, nuclidesOf } from './chemistry-ch21.mjs';

const CHEMISTRY_ROOT = fileURLToPath(new URL('../../content/physical-sciences/chemistry', import.meta.url));
const posix = (file) => String(file).replace(/\\/g, '/');

/** The page's lines with where each starts: `[{ start, line }]`. */
const linesOf = (text) => {
  const out = [];
  let start = 0;
  for (const line of String(text).split('\n')) { out.push({ start, line }); start += line.length + 1; }
  return out;
};
/** The text with its front matter and its footer (`<small>…</small>`) blanked. */
const withoutFrontMatterAndFooter = (text) => String(text)
  .replace(/^---\n[\s\S]*?\n---\n/, blankPreservingOffsets)
  .replace(/<small>[\s\S]*?<\/small>/g, blankPreservingOffsets);
const SOURCE_NOTE_LINE = /^\s*(?:>\s*)*\*Source note:\*/;

/* ---------------------------------------------------------------------------
 * 1. A half-life a page prints for a nuclide that differs from Appendix M.
 * Where a page prints a half-life for a named nuclide that Appendix M lists
 * (21.5's first draft: "Americium-241, an α emitter with a half-life of 458
 * years", Appendix M 432.2 y; a stem's "I-131 has a half-life of 8.70 days",
 * M 8.040 d; 21.6's "Cobalt-60 ($t_{1/2}$ = 5.26 y)", M 5.27 y), and the
 * value differs from the row at the page's own printed figures after the
 * units are converted, the page carries a Source note that names the
 * nuclide and links Appendix M or names a half-life authority (the IAEA's
 * chart, NNDC, ENSDF, NUBASE). Page-skeleton rule 9 and "Source defects and
 * Source notes".
 *
 * A reading is a half-life cue ("half-life", "half-lives", `t_{1/2}`) in a
 * sentence with a value and a time unit bound to it ("half-life of 432
 * years", "half-life is 3.82 days", `$t_{1/2}$ = 5.26 y`, "1.3 billion
 * years"), and one nuclide bound to it: "the half-life of radium-226 is …";
 * the nuclide just before the parenthesis the cue stands in ("Cobalt-60
 * ($t_{1/2}$ = 5.26 y)"); or else the one nuclide the sentence names, a
 * sentence that names two or more being passed. Nuclides are "element-A",
 * "X-A", ²²⁶Ra, or `\ce{^{226}_{88}Ra}`.
 *
 * What it cannot see: a half-life in a table row or list with no cue word in
 * the row; a value not bound to the cue ("decays with a half-life that is
 * five days long"), or a second value in a list ("half-lives of 5.27 y and
 * 8.04 d"); a sentence that names two nuclides; a nuclide named only by its
 * element ("radon's half-life"); minutes written "m" on a page; an alt or extended description;
 * the footer and Source notes, which are where a difference is told; and any
 * nuclide Appendix M has no row for (thorium-229, tritium).
 */
const APPENDIX_M = 'appendices/m-half-lives-for-several-radioactive-isotopes.md';
const UNIT_OF = (word) => {
  const w = word.toLowerCase();
  if (/^(?:s|secs?|seconds?)$/.test(w)) return 's';
  if (/^(?:m|mins?|minutes?)$/.test(w)) return 'min';
  if (/^(?:h|hrs?|hours?)$/.test(w)) return 'h';
  if (/^(?:d|days?)$/.test(w)) return 'd';
  if (/^(?:y|yrs?|years?)$/.test(w)) return 'y';
  return null;
};
const SECONDS = { s: [1], min: [60], h: [3600], d: [86400], y: [365.25 * 86400, 365 * 86400] };
/** The factors that turn a value in `from` into `to` (a year is 365.25 or 365 days, either read). */
const factors = (from, to) => {
  if (from === to) return [1];
  return SECONDS[from].flatMap((a) => SECONDS[to].map((b) => a / b));
};
const SUPER_DIGITS = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-' };
const NUM = String.raw`(\d[\d,]*(?:\.\d+)?|\.\d+)`;
const POW = String.raw`(?:\s*×\s*10\s*(?:\^\s*\{?\s*(-?\d+)\s*\}?|([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)))?`;
const SCALE = String.raw`(?:\s+(thousand|million|billion))?`;
// Minutes are "min" on a page: an "m" after a number is metres there.
const UNIT = String.raw`\s*(years?|yrs?|y|days?|d|hours?|hrs?|h|minutes?|mins?|seconds?|secs?|s)(?![A-Za-z\d])`;
const VALUE = `${NUM}${POW}${SCALE}${UNIT}`;
// Appendix M writes minutes "m".
const ROW_VALUE = `${NUM}${POW}${SCALE}${UNIT.replace('|s)', '|s|m)')}`;
const HEDGE = String.raw`(?:(?:about|approximately|roughly|only|just|nearly|almost|around|some|close to)\s+)?`;
const CUE = /half-li(?:fe|ves)\b|t_\{?1\/2\}?|t_\{\\frac\{?1\}?\{?2\}?\}|t½/gi;
const BOUND_VALUE = new RegExp(String.raw`^\s*(?:(?:of|is|was|=|:|≈|equal to|equals|being)\s*)?${HEDGE}${VALUE}`, 'i');
const NUCLIDE_TOKEN = String.raw`[A-Za-z]+-\d{1,3}(?![\d.])|\^\{?\d+\}?(?:_\{?\d+\}?)?\s*\{?[A-Z][a-z]?\}?|[⁰¹²³⁴⁵⁶⁷⁸⁹]+[A-Z][a-z]?`;
const BOUND_NUCLIDE = new RegExp(String.raw`^\s*of\s+(${NUCLIDE_TOKEN})\s*(?:(?:,[^,]{0,60},\s*)?(?:is|was|being|=|equals)\s*|,\s*)${HEDGE}${VALUE}`, 'i');
/** The nuclides a text names (`nuclidesNamed`), a sentence's closing period after a mass number read as no decimal ("cobalt-60."). */
const nuclidesIn = (text) => nuclidesNamed(String(text).replace(/(\d)\.(?!\d)/g, '$1 '));

const sigFigs = (digits) => {
  const d = digits.replace(/,/g, '');
  if (d.includes('.')) return d.replace('.', '').replace(/^0+/, '').length;
  return Math.max(1, d.replace(/^0+/, '').replace(/0+$/, '').length);
};
/** A value match's `{ value, unit, figures, printed }`. */
const readValue = (m, offset = 1) => {
  const [mantissa, caretPower, superPower, scale, unitWord] = m.slice(offset, offset + 5);
  const power = caretPower ?? (superPower ? [...superPower].map((c) => SUPER_DIGITS[c]).join('') : '0');
  const scaled = { thousand: 1e3, million: 1e6, billion: 1e9 }[scale?.toLowerCase()] ?? 1;
  return { value: Number(mantissa.replace(/,/g, '')) * 10 ** Number(power) * scaled, unit: UNIT_OF(unitWord), figures: sigFigs(mantissa), printed: m[0].slice(m[0].lastIndexOf(mantissa, m[0].length - unitWord.length - 1)).trim() };
};

let appendixCache = null;
/** Appendix M's rows by nuclide ("241Am"): `{ value, unit, printed, line }`. */
export function appendixMRows(page = null) {
  if (!page && appendixCache) return appendixCache;
  const source = page ?? readFileSync(path.join(CHEMISTRY_ROOT, APPENDIX_M), 'utf8');
  const rows = new Map();
  String(source).split('\n').forEach((raw, i) => {
    if (!/^\s*\|/.test(raw)) return;
    const cells = raw.trim().replace(/^\||\|$/g, '').split('|').map((cell) => cell.trim());
    const nuclide = nuclidesOf(cells[0])[0];
    if (!nuclide || cells.length < 2) return;
    const m = new RegExp(`^${ROW_VALUE}$`).exec(asPrinted(cells[1]).trim());
    if (!m) return;
    const read = readValue(m);
    rows.set(`${nuclide.mass}${nuclide.symbol}`, { ...read, printed: asPrinted(cells[1]).trim(), line: i + 1 });
  });
  if (!page) appendixCache = rows;
  return rows;
}

/**
 * Whether a page's value agrees with a row: the row, in the page's unit,
 * lies within half a unit of the page's last printed figure (432 years for
 * 432.2 y; 23.5 min for 23.45 min, a half read either way); or, where the
 * page prints more figures than the row, the page's value, in the row's
 * unit and rounded to the row's figures, is the row's (radon-222's 3.823 days beside 3.82 d — but
 * neptunium-239's 2.36 days, 2.4 at two figures, beside 2.3 d is not).
 */
export function agreesWithRow(read, row) {
  const half = 0.5 * 10 ** (Math.floor(Math.log10(Math.abs(read.value))) - read.figures + 1);
  return factors(row.unit, read.unit).some((f) => Math.abs(row.value * f - read.value) <= half * (1 + 1e-9)
    || (row.figures && read.figures > row.figures && Number((read.value / f).toPrecision(row.figures)) === Number(row.value.toPrecision(row.figures))));
}

const sentencesOf = (printed) => printed.split(/(?<=[.?!][”"’)]?)\s+(?=[A-Z“"(\[¹²³⁴⁵⁶⁷⁸⁹^])/);
/** The parenthesis around `at` in `sentence`: `{ open, close }`, or null. */
const enclosingParen = (sentence, at) => {
  let depth = 0;
  for (let i = at - 1; i >= 0; i--) {
    if (sentence[i] === ')') depth++;
    else if (sentence[i] === '(') {
      if (depth === 0) {
        const close = sentence.indexOf(')', at);
        return close === -1 ? null : { open: i, close };
      }
      depth--;
    }
  }
  return null;
};

/** The nuclides a sentence names, each with where it stands: `[{ at, end, nuclide }]`. */
const nuclideTokens = (sentence) => [...sentence.matchAll(new RegExp(NUCLIDE_TOKEN, 'g'))]
  .map((m) => ({ at: m.index, end: m.index + m[0].length, names: [...nuclidesIn(m[0])] }))
  .filter((t) => t.names.length === 1).map((t) => ({ at: t.at, end: t.end, nuclide: t.names[0] }));
// A nuclide after one of these words is another's relative ("the daughter
// of uranium-238", "decays into neptunium-239"), not the cue's subject.
const RELATIVE_BEFORE = /\b(?:of|from|to|into|than|by|and|or)\s*$/i;
// Between the subject and its cue, a short clause with no other relation.
const LINK_BETWEEN = /^[^;:()]{0,60}$/;
const LINK_STOP = /\b(?:of|from|to|into|than|daughter|product|parent)\b/i;
/**
 * The one nuclide a cue bound to a value belongs to, or null: the nuclide
 * just before the parenthesis the cue stands in, or the one inside it
 * before the cue; else, of the nuclides the sentence names before the cue,
 * the only one, set off from the cue by a short clause ("Americium-241, an
 * α emitter with a half-life …", "Neptunium-239 is also radioactive, with a
 * half-life …"); else the sentence's only nuclide. Never one after "of",
 * "into", "from" and their like.
 */
function nuclideOfCue(sentence, at, tokens) {
  const subject = (t) => !RELATIVE_BEFORE.test(sentence.slice(0, t.at));
  const paren = enclosingParen(sentence, at);
  if (paren) {
    const before = tokens.filter((t) => t.end <= paren.open && /^\s*$/.test(sentence.slice(t.end, paren.open)));
    if (before.length === 1 && subject(before[0])) return before[0].nuclide;
    const inside = new Set(tokens.filter((t) => t.at > paren.open && t.end <= at).map((t) => t.nuclide));
    if (inside.size === 1) return [...inside][0];
  }
  const earlier = tokens.filter((t) => t.end <= at);
  const distinctEarlier = new Set(earlier.map((t) => t.nuclide));
  if (distinctEarlier.size === 1) {
    const last = earlier[earlier.length - 1];
    const between = sentence.slice(last.end, at);
    if (earlier.every(subject) && LINK_BETWEEN.test(between) && !LINK_STOP.test(between)) return last.nuclide;
  }
  const distinct = new Set(tokens.map((t) => t.nuclide));
  if (distinct.size === 1 && tokens.every(subject)) return tokens[0].nuclide;
  return null;
}

/** Every reading of the page that differs from its row (with `all`, every reading): `{ index, nuclide, read, row, disclosed, agrees }`. */
export function halfLifeReadings(text, items = [], filename = '', { rows = appendixMRows(), all = false } = {}) {
  if (/\/appendices\//.test(posix(filename))) return [];
  const body = withoutFrontMatterAndFooter(text)
    .replace(/\b(?:alt|longdesc|title|aria-label|ariaLabel)="[^"]*"/g, blankPreservingOffsets);
  const lines = linesOf(body);
  const notes = linesOf(text).filter(({ line }) => SOURCE_NOTE_LINE.test(line)).map(({ line }) => line);
  const out = [];
  for (const { start, line } of lines) {
    if (SOURCE_NOTE_LINE.test(line) || !/half-li|t_\{|t½/i.test(line)) continue;
    for (const sentence of sentencesOf(asPrinted(line))) {
      const tokens = nuclideTokens(sentence);
      for (const cue of sentence.matchAll(new RegExp(CUE.source, CUE.flags))) {
        const after = sentence.slice(cue.index + cue[0].length);
        let nuclide = null;
        let read = null;
        const bound = BOUND_NUCLIDE.exec(after);
        if (bound) {
          const own = [...nuclidesIn(bound[1])];
          if (own.length === 1) { nuclide = own[0]; read = readValue(bound, 2); }
        } else {
          const value = BOUND_VALUE.exec(after);
          if (!value) continue;
          read = readValue(value);
          nuclide = nuclideOfCue(sentence, cue.index, tokens);
        }
        if (!nuclide || !read?.unit) continue;
        const row = rows.get(nuclide);
        if (!row) continue;
        const agrees = agreesWithRow(read, row);
        if (agrees && !all) continue;
        const disclosed = notes.some((note) => {
          const names = new Set([...nuclidesIn(note), ...nuclidesIn(asPrinted(note))]);
          return names.has(nuclide) && (/\/appendices\/m-/.test(note) || /\bIAEA\b|International Atomic Energy Agency|Nuclear Data|\bNNDC\b|\bENSDF\b|NUBASE|Live Chart of Nuclides/.test(note));
        });
        // Where the value stands in the line as written (the reading is of the printed line).
        const at = line.indexOf(read.printed.split(/\s/)[0]);
        out.push({ index: start + Math.max(at, 0), nuclide, read, row, disclosed, agrees });
      }
    }
  }
  return out;
}

export function halfLifeAgainstAppendixM(text, items = [], filename = '', options = {}) {
  return halfLifeReadings(text, items, filename, options).filter((r) => !r.disclosed).map((r) => ({
    index: r.index,
    message: `the page prints a half-life of ${r.read.printed} for ${r.nuclide.replace(/^(\d+)(.*)$/, '$2-$1')}, and Appendix M's row (line ${r.row.line}) prints ${r.row.printed}, which differs at the page's ${r.read.figures} figure${r.read.figures === 1 ? '' : 's'} — keep the source's value and add a Source note that names the nuclide and links [Appendix M](/physical-sciences/chemistry/appendices/m-half-lives-for-several-radioactive-isotopes/) ("the source prints … for americium-241; Appendix M of this book gives 432.2 y"), or, where the value is the IAEA's and not M's, names that authority`,
  }));
}

/* ---------------------------------------------------------------------------
 * 2. A reference to a written section that is not a link. Page-skeleton
 * rule 9: "a reference to another section is a link to that section's
 * page" — in the body, an example, a Source note, and a stem alike; a
 * section whose page is not written yet is named in plain text. A plain
 * "Section N.M" (with or without its title) whose page is on disk, outside
 * any Markdown link, is a hit — in the body, a Source note, a stem, a
 * caption, and a model answer.
 *
 * Exempt: a hint (rule 9 and "Hints": a hint names a section in plain text);
 * a parameter that cannot hold a link (alt, ariaLabel, answer, accept,
 * placeholder, answerForm, title); the front matter (its description's
 * "adapted from … Section N.M."); the footer's own "adapted from [Chemistry
 * 2e, Section N.M: …](…)", a link already; a reference to the page's own
 * section; and a section the footer says is left unlinked ("Section N.M …
 * left unlinked, since …" in one clause: a stem's link that would print the
 * item's key, 9.5's form).
 *
 * The footer is not read (`{ footer: true }` reads it): page-skeleton rule 9 names
 * the body, an example, a Source note, and a stem, and the footers of the
 * finished pages name the sections their links go to in plain text.
 *
 * What it cannot see: "Sections 5.1 and 5.2" and "Sections 5.1–5.3" (a
 * plural names no one page); "section 5.1" in lower case; a reference by
 * title alone; and whether a link's text and target agree (other lints').
 */
let sectionCache = null;
/** The written section pages of the book: Map "5.1" → `{ file, url, title }`. */
export function chemistrySections(contentRoot = CHEMISTRY_ROOT) {
  if (contentRoot === CHEMISTRY_ROOT && sectionCache) return sectionCache;
  const out = new Map();
  if (existsSync(contentRoot)) {
    for (const chapter of readdirSync(contentRoot).filter((d) => /^\d{2}-/.test(d)).sort()) {
      const dir = path.join(contentRoot, chapter);
      for (const page of readdirSync(dir).filter((f) => /^\d{2}-.*\.md$/.test(f)).sort()) {
        const source = readFileSync(path.join(dir, page), 'utf8');
        const title = /^title:\s*["']?(.*?)["']?\s*$/m.exec(source.split(/\n---\n/)[0])?.[1] ?? '';
        out.set(`${Number(chapter.slice(0, 2))}.${Number(page.slice(0, 2))}`, { file: path.join(dir, page), url: `/physical-sciences/chemistry/${chapter}/${page.replace(/\.md$/, '')}/`, title });
      }
    }
  }
  if (contentRoot === CHEMISTRY_ROOT) sectionCache = out;
  return out;
}

/** The section number a page's filename names ("21.5"), or null. */
const ownSection = (filename) => {
  const m = /\/(\d{2})-[^/]+\/(\d{2})-[^/]+\.md$/.exec(posix(filename));
  return m ? `${Number(m[1])}.${Number(m[2])}` : null;
};
const NO_LINK_PARAMS = /\b(?:hint|alt|ariaLabel|aria-label|answer|accept|placeholder|answerForm|title)="[^"]*"/g;
// A link's text and target, the text holding at most one level of brackets.
const MARKDOWN_LINK = /\[(?:[^\[\]]|\[[^\[\]]*\])*\]\([^)\s]*(?:\s+"[^"]*")?\)/g;
const SECTION_REF = /\bSection (\d{1,2})\.(\d{1,2})(?![\d.]\d)/g;

export function sectionReferenceUnlinked(text, items = [], filename = '', { sections = chemistrySections(), footer: readFooter = false } = {}) {
  if (!/physical-sciences\/chemistry\//.test(posix(filename))) return [];
  const own = ownSection(filename);
  const src = String(text);
  const footer = /<small>([\s\S]*?)<\/small>\s*$/.exec(src.trimEnd())?.[1] ?? '';
  const unlinked = new Set();
  for (const clause of footer.split(';')) {
    if (!/\bunlinked\b|\bnot linked\b|\bwithout (?:a|its) link\b/.test(clause)) continue;
    for (const m of clause.matchAll(SECTION_REF)) unlinked.add(`${Number(m[1])}.${Number(m[2])}`);
  }
  const masked = src
    .replace(/^---\n[\s\S]*?\n---\n/, blankPreservingOffsets)
    .replace(NO_LINK_PARAMS, blankPreservingOffsets)
    .replace(MARKDOWN_LINK, blankPreservingOffsets)
    .replace(readFooter ? /(?!)/ : /<small>[\s\S]*?<\/small>/g, blankPreservingOffsets);
  const hits = [];
  for (const m of masked.matchAll(SECTION_REF)) {
    const number = `${Number(m[1])}.${Number(m[2])}`;
    if (number === own || unlinked.has(number)) continue;
    const page = sections.get(number);
    if (!page) continue;
    const title = page.title && masked.slice(m.index + m[0].length).startsWith(` ${page.title}`) ? ` ${page.title}` : '';
    const where = src.slice(0, m.index).lastIndexOf('<small>') > src.slice(0, m.index).lastIndexOf('</small>') ? 'the footer' : 'the page';
    hits.push({
      index: m.index,
      message: `"${m[0]}${title}" in ${where} names a section whose page is written, and is not a link — write [Section ${number} ${page.title}](${page.url}) (page-skeleton rule 9); a hint keeps it in plain text, and a stem whose link would print the item's key keeps it unlinked with a footer clause that says so`,
    });
  }
  return hits;
}

export const CH21B_LINTS = Object.freeze({
  'half-life-against-appendix-m': halfLifeAgainstAppendixM,
  'section-reference-unlinked': sectionReferenceUnlinked,
});

/**
 * The lints lints-leaks.mjs runs on a Chemistry page. Measured December 12,
 * 2026 on all 156 Chemistry pages (the 21.5–21.6 drafts included):
 *   half-life-against-appendix-m — 19 bound readings. Read at the page's
 *     figures only, 2 hits on finished pages: 21.3 L160 (a stem's radon-222
 *     3.823 days, M 3.82 d) and 21.4 L55 (neptunium-239 2.36 days, M 2.3
 *     d). The parent's ruling the same day: a page that prints more figures
 *     and rounds to the row is no difference (radon-222 cleared), and 21.4
 *     took a Source note on neptunium-239 that links Appendix M — removed
 *     the same day, when the row was corrected to the IAEA's 2.356 d
 *     (erratum 4264). On.
 *   section-reference-unlinked — reading the footer, 221 hits, every one a
 *     changes-list naming in plain text the sections its links go to; the
 *     parent's ruling: the footer is not read (rule 9 names the body,
 *     examples, Source notes, and stems). The rest: 0 (817 references, 419
 *     linked, 395 in hints). On.
 * A lint goes on by adding its name to this list.
 */
export const CH21B_LINTS_ON = Object.freeze(['half-life-against-appendix-m', 'section-reference-unlinked']);
