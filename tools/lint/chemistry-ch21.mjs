/**
 * Chemistry lints the chapter 21 readings asked for (December 11, 2026). The
 * same shape as chemistry-ch20.mjs: each is a function of one page's text and
 * its items (`kind`, `params`, `inner`, `index`, `end`), returning
 * `[{ index, message }]`. `CH21_LINTS` names each; `CH21_LINTS_ON` lists the
 * ones lints-leaks.mjs runs on a Chemistry page. A lint named in `CH21_LINTS`
 * and not in `CH21_LINTS_ON` is measured and awaits its sweep (or, for the
 * typing example, the parent's ruling).
 *
 * The first reading — a key a unit or two from the source's print on an item
 * whose stem prints every mass it uses — is the keys gate's
 * (tools/verify/verify-source-keys.mjs `stemPrintsEveryMass`).
 */
import { readFileSync } from 'node:fs';
import { blankPreservingOffsets } from '../lib/content.mjs';
import { loadElements } from '../lib/elements.mjs';
import { BOOK_PROFILES, bookAppendixUrl, bookContentRoot, bookProfileOf, bookUrlPattern, chaptersOfBook, linkedBookFile } from '../lib/books.mjs';
import { asPrinted } from './chemistry-ch18.mjs';
import { unresolvedReferences } from './chemistry-notation.mjs';

/* ---------------------------------------------------------------------------
 * The chapters of Chemistry 2e, by number, and the topic a reference names.
 * A topic names the chapter whose title shares the most of its words (read
 * without a plural's ending, so "equilibria" is "equilibrium" and "ions" is
 * "ion"), and of two that share as many, the one whose title is more nearly
 * the topic ("solutions": chapter 11, Solutions and Colloids, not chapter
 * 3's Composition of Substances and Solutions); a tie, or no shared word,
 * names none.
 *
 * Any other book's titles are read from its chapter landings on disk
 * (December 23, 2026, Physics 1 gate rulings: a Physics topic was matched
 * against Chemistry's chapters). A chapter whose landing is not written is
 * not named.
 */
export const CHAPTER_TITLES = Object.freeze({
  1: 'Essential Ideas',
  2: 'Atoms, Molecules, and Ions',
  3: 'Composition of Substances and Solutions',
  4: 'Stoichiometry of Chemical Reactions',
  5: 'Thermochemistry',
  6: 'Electronic Structure and Periodic Properties of Elements',
  7: 'Chemical Bonding and Molecular Geometry',
  8: 'Advanced Theories of Covalent Bonding',
  9: 'Gases',
  10: 'Liquids and Solids',
  11: 'Solutions and Colloids',
  12: 'Kinetics',
  13: 'Fundamental Equilibrium Concepts',
  14: 'Acid-Base Equilibria',
  15: 'Equilibria of Other Reaction Classes',
  16: 'Thermodynamics',
  17: 'Electrochemistry',
  18: 'Representative Metals, Metalloids, and Nonmetals',
  19: 'Transition Metals and Coordination Chemistry',
  20: 'Organic Chemistry',
  21: 'Nuclear Chemistry',
});
const STOP = new Set(['and', 'the', 'of', 'on', 'in', 'a', 'an', 'this', 'that', 'text', 'book', 'for', 'to', 'with', 'other', 'its']);
const stems = (words) => new Set(String(words).toLowerCase().split(/[^a-z]+/).filter((word) => word.length >= 3 && !STOP.has(word)).map((word) => word.replace(/i(?:um|a)$/, 'i').replace(/s$/, '')));

const CHEMISTRY = BOOK_PROFILES['physical-sciences/chemistry'];
const bookFor = (filename) => bookProfileOf(filename) ?? CHEMISTRY;
/** The page's book's chapter titles by number; `chapters` (`[{ number, title }]`) stands in for the landings on disk. */
export function chapterTitlesFor(filename, chapters) {
  const book = bookFor(filename);
  if (book === CHEMISTRY && !chapters) return CHAPTER_TITLES;
  return Object.fromEntries((chapters ?? chaptersOfBook(book)).filter(({ title }) => title).map(({ number, title }) => [number, title]));
}

/** The chapter number a topic ("atoms, molecules, and ions", "acid-base") names, or null. */
export function chapterNamed(topic, titles = CHAPTER_TITLES) {
  const mine = stems(topic);
  let best = null;
  let tie = false;
  for (const [number, title] of Object.entries(titles)) {
    const theirs = stems(title);
    const shared = [...theirs].filter((stem) => mine.has(stem)).length;
    if (!shared) continue;
    const share = shared / theirs.size;
    if (!best || shared > best.shared || (shared === best.shared && share > best.share)) { best = { number: Number(number), shared, share }; tie = false; } else if (shared === best.shared && share === best.share) tie = true;
  }
  return best && !tie ? best.number : null;
}

// Words that open no topic in "the … chapter": an order, a whole, a part of the text.
const NOT_TOPIC = 'next|previous|preceding|later|earlier|following|last|first|final|whole|same|entire|opening|present|current|other|each|every|rest|end|this|that|text|reference|references|discussion|topic|photograph|figure|conditions|skills|pinned|two|three|four|five|six';
const FUNCTION_WORD = 'of|the|in|on|a|an|and|to|this|that|for|from|with|by|at|as|is|are|its|our|your';
const TOPIC_WORD = `(?!(?:${FUNCTION_WORD})\\b)[A-Za-z]+(?:-[A-Za-z]+)?`;
/** "the nuclear chemistry chapter", "the acid-base chapter": the topic before "chapter" (one to three words). */
export const TOPIC_CHAPTER = new RegExp(`\\bthe\\s+(?!(?:${NOT_TOPIC})\\b)((?:${TOPIC_WORD}\\s+){0,2}${TOPIC_WORD})\\s+chapter\\b(?!s)`, 'gi');
/** "the chapter on atoms, molecules, and ions", "a later chapter covering …": the topic after it. */
const CHAPTER_ON = /\bchapters? (?:on|covering)\s+([^([;:.?!—\n]+)/gi;

/** The prose a reference is read in: no front matter, no code, no alt, title, or longdesc, no footer (it quotes the source). */
const prose = (text) => String(text)
  .replace(/^---\n[\s\S]*?\n---\n/, blankPreservingOffsets)
  .replace(/```[\s\S]*?```|`[^`\n]*`/g, blankPreservingOffsets)
  .replace(/\b(?:alt|longdesc|title|aria-label)="[^"]*"/g, blankPreservingOffsets)
  .replace(/<small>[\s\S]*?<\/small>/g, blankPreservingOffsets);

/** The rest of a sentence from `at`: to a sentence's end (as `unresolvedReferences` reads it) or the line's end. */
const sentenceFrom = (text, at) => {
  const rest = text.slice(at);
  const end = rest.search(/[.?!](?=["”’)]?(?:\s|$))|\n/);
  return end === -1 ? rest : rest.slice(0, end + 1);
};

/* ---------------------------------------------------------------------------
 * 2. A chapter reference whose link lands in another chapter. Where a page
 * says "the chapter on <topic>" (or "the <topic> chapter") and the link to a
 * section of this book that follows it in the same sentence goes to a
 * chapter other than the one the topic names, the link resolves the
 * reference to the wrong place (21.1's first draft: "the chapter on atoms,
 * molecules, and ions" linked to Section 3.1). Held only where the topic
 * names one chapter (`chapterNamed`) and the linked chapter's title shares
 * none of the topic's words. Page-skeleton rule 9.
 */
export function chapterLinkElsewhere(text, items = [], filename = '', { chapters } = {}) {
  const book = bookFor(filename);
  const titles = chapterTitlesFor(filename, chapters);
  const sectionLink = new RegExp(String.raw`\]\(${bookUrlPattern(book)}(\d\d)-[^/)]*/[^)]*\)`);
  const src = prose(text);
  const hits = [];
  const seen = new Set();
  for (const pattern of [CHAPTER_ON, TOPIC_CHAPTER]) {
    for (const match of src.matchAll(new RegExp(pattern.source, pattern.flags))) {
      if (seen.has(match.index)) continue;
      seen.add(match.index);
      const topic = match[1].replace(/,?\s*(?:of this text|in this text|of this book)\s*$/i, '').replace(/[\s,]+$/, '');
      const named = chapterNamed(topic, titles);
      if (!named) continue;
      // The clause the reference stands in: a semicolon opens another (21.1's
      // Source note, "the source places … in the chapter on atoms, molecules,
      // and ions; it is in [Section 3.1 …](…)", says where the passage is).
      const clause = sentenceFrom(src, match.index + match[0].length).split(';')[0];
      const link = sectionLink.exec(clause);
      if (!link) continue;
      const landed = Number(link[1]);
      if (landed === named) continue;
      // A chapter with no landing yet has no title to compare: it may be the one meant.
      if (book !== CHEMISTRY && !titles[landed]) continue;
      if ([...stems(titles[landed] ?? '')].some((stem) => stems(topic).has(stem))) continue;
      hits.push({
        index: match.index,
        named,
        landed,
        message: `"${String(text).slice(match.index, match.index + match[0].length).replace(/\s+/g, ' ').trim()}" names chapter ${named} (${titles[named]}), and the link after it goes to chapter ${landed} (${titles[landed] ?? '?'}) — link the section of chapter ${named} the reference means, or, where the passage meant is in chapter ${landed}, a Source note that says the source places it in another chapter (page-skeleton rule 9)`,
      });
    }
  }
  return hits.sort((a, b) => a.index - b.index);
}

/* ---------------------------------------------------------------------------
 * 3. "the <topic> chapter" with no section after it. `chapterWithoutSection`
 * (chemistry-notation.mjs) reads "the chapter on X" and the earlier / later
 * chapter; the same reference in the other order — 2.5's "you will learn
 * more about radioactivity in the nuclear chemistry chapter" — passed. Read
 * as `unresolvedReferences` reads every reference: a "Section N.M" in the
 * same sentence resolves it.
 */
export function topicChapterWithoutSection(text, items = [], filename = '', { chapters } = {}) {
  const titles = chapterTitlesFor(filename, chapters);
  return unresolvedReferences(text, TOPIC_CHAPTER).map((hit) => {
    const topic = new RegExp(TOPIC_CHAPTER.source, 'i').exec(hit.written)?.[1] ?? '';
    const named = chapterNamed(topic, titles);
    return {
      index: hit.index,
      named,
      message: `"${hit.written}": a reference to another chapter names the section meant — a link, or "Section N.M Title" in plain text for a page not yet written, in the same sentence${named ? ` (the topic names chapter ${named}, ${titles[named]})` : ''} (playbook page-skeleton rule 9)`,
    };
  });
}

/* ---------------------------------------------------------------------------
 * 4. A typing example that is a species of another item's key on the page.
 * The `nuclide` closing prints an example ("… before the symbol: ^14_6C.");
 * `nuclideClosing` (chemistry-page.mjs) swaps it where the item's OWN key is
 * carbon-14. Where another item of the page keys ¹⁴₆C (21.2's printed 15(b),
 * an equation with ¹⁴₆C a product), every stem that prints the example
 * prints a species of that key. Measured, not on: whether that is a leak or
 * noise is the parent's ruling.
 */
const SUPER = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const SUB = '₀₁₂₃₄₅₆₇₈₉';
const plain = (digits) => [...digits].map((d) => (SUPER.includes(d) ? SUPER.indexOf(d) : SUB.includes(d) ? SUB.indexOf(d) : d)).join('');
const EXAMPLE = /before the symbol: \^(\d+)_(\d+)([A-Z][a-z]?)\.|before the symbol, as in (\d+)([A-Z][a-z]?)\./g;
/** The nuclides a key prints (¹⁴₆C, ¹⁴C, `\ce{^{14}_{6}C}`): `[{ mass, symbol }]`. */
export function nuclidesOf(key) {
  const out = [];
  for (const m of String(key ?? '').matchAll(/([⁰¹²³⁴-⁹]+)[₊₋]?[₀-₉]*([A-Z][a-z]?)/g)) out.push({ mass: plain(m[1]), symbol: m[2] });
  for (const m of String(key ?? '').matchAll(/\^\{?(\d+)\}?(?:_\{?-?\d+\}?)?\s*\{?([A-Z][a-z]?)/g)) out.push({ mass: m[1], symbol: m[2] });
  return out;
}

export function typingExampleIsSiblingKey(text, items) {
  const keyed = items.filter((item) => ['textin', 'fillin', 'multiplechoice'].includes(item.kind))
    .map((item) => ({ item, nuclides: [item.params?.answer, ...String(item.params?.accept ?? '').split('|')].flatMap(nuclidesOf) }));
  const hits = [];
  for (const item of items) {
    for (const example of String(item.params?.question ?? '').matchAll(EXAMPLE)) {
      const mass = example[1] ?? example[4];
      const symbol = example[3] ?? example[5];
      const other = keyed.find((entry) => entry.item !== item && entry.nuclides.some((n) => n.mass === mass && n.symbol === symbol));
      if (!other) continue;
      hits.push({
        index: item.index,
        message: `${item.kind}: its typing example ${example[0].replace(/^.*?(?:: |as in )/, '').replace(/\.$/, '')} is a species of another item's key on this page (${JSON.stringify(String(other.item.params.answer).slice(0, 60))}) — the parent's ruling: give the example another nuclide, or leave it as the closing's fixed words`,
      });
    }
  }
  return hits;
}

/*
 * Several nuclear equations to one unit — a decay series (21.3's printed 11,
 * seven steps) or a part answered with two equations (21.3's printed 27(c),
 * neptunium-239 formed and then converted) — are one `nuclear` text-in per
 * equation, each closing with its step: "Enter the equation for the first
 * step." The keys gate holds an item to an equation of the unit only by that
 * ordinal (gate probe, December 12, 2026): under "Enter the equation." any
 * step's equation is confirmed. On a page the items of one unit share their
 * stem — the question less its closing sentence — so two or more `nuclear`
 * text-ins with one stem must each name a step, and no two the same one.
 */
const STEP_CLOSING = /\bfor the (first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth) step\.\s*$/i;
const stemAndClosing = (question) => {
  const sentences = String(question ?? '').trim().split(/(?<=[.?!])\s+(?=[A-Z])/);
  return { stem: sentences.slice(0, -1).join(' '), closing: sentences.at(-1) ?? '' };
};
export function nuclearStepUnnamed(text, items) {
  const groups = new Map();
  for (const item of items) {
    if (item.kind !== 'textin' || item.params?.answerForm !== 'nuclear') continue;
    const { stem, closing } = stemAndClosing(item.params.question);
    if (!stem) continue;
    groups.set(stem, [...(groups.get(stem) ?? []), { item, closing }]);
  }
  const hits = [];
  for (const group of groups.values()) {
    if (group.length < 2) continue;
    const named = new Map();
    for (const { item, closing } of group) {
      const step = STEP_CLOSING.exec(closing)?.[1]?.toLowerCase();
      if (!step) {
        hits.push({ index: item.index, message: `textin: ${group.length} nuclear-equation items share this stem, and this one's closing "${closing.slice(0, 60)}" names no step — each closes "Enter the equation for the first step." (second, third, …), since the keys gate holds an item to its equation of the series only by that ordinal (playbook \`nuclear\` row, "A decay series is one item per step")` });
      } else if (named.has(step)) {
        hits.push({ index: item.index, message: `textin: two nuclear-equation items with one stem both close "for the ${step} step" — each step once, in order` });
      } else named.set(step, item);
    }
  }
  return hits;
}

/* ---------------------------------------------------------------------------
 * 5. A body link to a table appendix whose row is a fill-in's key (21.3–21.4
 * consistency reading F1). `stem-link-prints-key` (chemistry-ch18.mjs) reads
 * the links of an item's stem; a link in the BODY to a `lookup: true`
 * appendix (C–M) opens the same table as a dialog over the page, and where a
 * row names a substance or nuclide that a fill-in's stem names and prints a
 * value that, rounded to the key's significant figures, is the key, the
 * learner reads the answer from the dialog (21.3: Appendix M's ²²⁶₈₈Ra row,
 * 1600 y, and the radium-226 half-life item keyed 2 × 10³ y). Not read: an
 * item whose own stem links that appendix (a lookup item by design), a row
 * whose first cell is an equation (K, L), a zero value. Cleared where a
 * clause of the footer's "Changes:" names the appendix, the row's substance,
 * and says it prints the answer or the key — 21.3's "Appendix M, which the
 * body links, prints in its radium-226 row the answer to the radium-226
 * half-life exercise".
 *
 * The links, and the letters read, are the page's own book's (December 23,
 * 2026, Physics 1 gate rulings): its `lookupLetters`, or, while the book
 * profile names none, every appendix it has — the appendix's own `lookup:
 * true` decides. On a Physics page a row's name may be four letters, or a
 * capitalized three ("Moon", "Mars", "Sun" of the astronomical table).
 */
const ELEMENT_NAME = new Map(loadElements().elements.map((element) => [element.symbol, element.name.toLowerCase()]));
const ELEMENT_SYMBOL = new Map([...ELEMENT_NAME].map(([symbol, name]) => [name, symbol]));
/** The nuclides a text names, as "226Ra": printed (²²⁶Ra, `\ce{^{226}_{88}Ra}`) or spelled (radium-226, Ra-226). */
export function nuclidesNamed(text) {
  const out = new Set(nuclidesOf(text).map((n) => `${n.mass}${n.symbol}`));
  for (const m of String(text).matchAll(/\b([A-Za-z]+)-(\d{1,3})(?![\d.])/g)) {
    const symbol = ELEMENT_NAME.has(m[1]) ? m[1] : ELEMENT_SYMBOL.get(m[1].toLowerCase());
    if (symbol) out.add(`${m[2]}${symbol}`);
  }
  return out;
}
const NUMBER_IN = /(?<![\d.^{_])([+\-−]?\d[\d,]*(?:\.\d+)?|[+\-−]?\.\d+)(?:\s*×\s*10\^?\{?([+\-−]?\d+)\}?)?/g;
const toNumber = (mantissa, power) => Number(`${mantissa.replace(/[−]/g, '-').replace(/,/g, '')}e${String(power ?? 0).replace('−', '-')}`);
/** A fill-in key's value and how it is graded: `{ value, figures, places }`, or null. */
function keyValue(params) {
  const answer = asPrinted(String(params.answer ?? '').replace(/\{,\}/g, ''));
  const m = new RegExp(`^\\s*${NUMBER_IN.source}\\s*$`).exec(answer);
  if (!m) return null;
  const form = String(params.answerForm ?? '');
  const figures = Number(/\bsig-figs:(\d+)/.exec(form)?.[1] ?? 0) || null;
  const places = /\bdecimal-places:(\d+)/.exec(form)?.[1];
  return { value: toNumber(m[1], m[2]), figures, places: places === undefined ? null : Number(places) };
}
const sameAsKey = (value, key) => {
  if (!value) return false;
  if (key.figures) return Number(value.toPrecision(key.figures)) === Number(key.value.toPrecision(key.figures));
  if (key.places !== null) return value.toFixed(key.places) === key.value.toFixed(key.places);
  return Math.abs(value - key.value) <= 1e-12 * Math.abs(key.value);
};
/** An appendix's table rows: `{ line, names: [spelling], nuclides: Set, values: [number], cells }`. */
export function appendixRows(page, { shortNames = false } = {}) {
  const rows = [];
  String(page).split('\n').forEach((raw, i) => {
    if (!/^\s*\|/.test(raw) || /^\s*\|[\s|:-]+\|\s*$/.test(raw)) return;
    const cells = raw.trim().replace(/^\||\|$/g, '').split('|').map((cell) => cell.trim());
    if (/[⟶⇌→]|->|<=>/.test(asPrinted(cells[0]))) return;
    const values = cells.slice(1).flatMap((cell) => [...asPrinted(cell).matchAll(NUMBER_IN)].map((m) => toNumber(m[1], m[2]))).filter((v) => Number.isFinite(v) && v !== 0);
    if (!values.length) return;
    const nuclides = nuclidesNamed(cells[0]);
    const names = [];
    for (const cell of cells) {
      const printed = asPrinted(cell).replace(/\\/g, '').replace(/\((?:s|l|g|aq)\)/g, '').replace(/[‡†]/g, '').trim();
      if (!printed || /^[+\-−]?[\d.,\s×^{}-]+(?:\s*[A-Za-z%]{0,3})?$/.test(printed)) continue;
      const formula = printed.replace(/\s+/g, '');
      if (/^[A-Z][A-Za-z₀-₉⁰-⁹⁺⁻()[\]·]*$/.test(formula) && ((formula.match(/[A-Z]/g) ?? []).length >= 2 || /[₀-₉]/.test(formula))) names.push({ formula });
      else {
        const word = printed.split(/[,(]/)[0].trim();
        if (/^\p{L}[\p{L}’' -]{4,}$/u.test(word) || (shortNames && /^(?:\p{L}{4}|\p{Lu}\p{Ll}{2})$/u.test(word))) names.push({ word });
      }
    }
    if (nuclides.size || names.length) rows.push({ line: i + 1, nuclides, names, values, cells });
  });
  return rows;
}
const namesIn = (row, printedText, rawText) => {
  const nuclides = nuclidesNamed(rawText);
  for (const n of row.nuclides) if (nuclides.has(n)) return true;
  const folded = printedText.replace(/\((?:s|l|g|aq)\)/g, '');
  return row.names.some((name) => (name.formula
    ? new RegExp(`(?<![A-Za-z₀-₉])${escapeRe(name.formula)}(?![a-z₀-₉⁰-⁹⁺⁻])`).test(folded)
    : new RegExp(`(?<![\\p{L}])${escapeRe(name.word)}(?![\\p{L}])`, 'iu').test(printedText)));
};
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const lookupLink = (book) => new RegExp(String.raw`\]\((${escapeRe(bookAppendixUrl(book))}([a-z])-[^)#\s]*)[^)\s]*\)`, 'g');

/** Every reading: `{ item, letter, file, row, value }` — cleared ones with `disclosed: true`. */
export function bodyLinkAppendixReading(text, items, filename = '', { read = (file) => readFileSync(file, 'utf8'), contentRoot } = {}) {
  if (/\/appendices\//.test(filename)) return [];
  const book = bookFor(filename);
  const letters = book.lookupLetters.length ? book.lookupLetters : book.appendixLetters;
  let body = String(text).replace(/^---\n[\s\S]*?\n---\n/, blankPreservingOffsets).replace(/<small>[\s\S]*?<\/small>/g, blankPreservingOffsets);
  for (const item of items) body = body.slice(0, item.index) + blankPreservingOffsets(body.slice(item.index, item.end)) + body.slice(item.end);
  const footer = /<small>[\s\S]*?\bChanges:([\s\S]*?)<\/small>/.exec(String(text))?.[1] ?? '';
  const appendices = new Map();
  for (const m of body.matchAll(lookupLink(book))) {
    const letter = m[2].toUpperCase();
    if (appendices.has(letter) || !letters.includes(letter)) continue;
    const file = linkedBookFile(m[1], book, contentRoot ?? bookContentRoot(book));
    if (!file) continue;
    const page = read(file);
    if (!/^lookup:\s*true\s*$/m.test(page.split(/\n---\n/)[0])) continue;
    appendices.set(letter, { file, rows: appendixRows(page, { shortNames: book !== CHEMISTRY }) });
  }
  const out = [];
  for (const item of items.filter((i) => i.kind === 'fillin')) {
    const key = keyValue(item.params);
    if (!key) continue;
    const question = String(item.params.question ?? '');
    const printed = asPrinted(question);
    for (const [letter, { file, rows }] of appendices) {
      if (new RegExp(`/appendices/${letter.toLowerCase()}-`).test(question)) continue;
      const row = rows.find((r) => namesIn(r, printed, question) && r.values.some((v) => sameAsKey(v, key)));
      if (!row) continue;
      const disclosed = footer.split(';').some((clause) => new RegExp(`\\bAppendix ${letter}\\b`).test(clause) && /\bprints?\b/.test(clause) && /\b(?:answers?|keys?)\b/.test(clause) && namesIn(row, asPrinted(clause), clause));
      out.push({ item, letter, file, row, value: row.values.find((v) => sameAsKey(v, key)), disclosed });
    }
  }
  return out;
}
export function bodyLinkAppendixRowKey(text, items, filename = '', options = {}) {
  const chemistry = bookFor(filename) === CHEMISTRY;
  const thing = chemistry ? 'substance' : 'quantity or body';
  return bodyLinkAppendixReading(text, items, filename, options).filter((r) => !r.disclosed).map((r) => ({
    index: r.item.index,
    message: `fillin (${String(r.item.params.question ?? '').slice(0, 50)}…): the body links Appendix ${r.letter}, which opens over the page, and its row at line ${r.row.line} (“${r.row.cells.join(' | ').slice(0, 60)}”) names this stem's ${thing} and prints ${r.value}, the key to its figures — the learner reads the answer from the dialog; where the link and the item both stand, disclose it in a footer clause that names Appendix ${r.letter}, the row's ${thing}, and the item, saying the row prints its answer${chemistry ? " (21.3's radium-226 clause)" : ''}`,
  }));
}

/* ---------------------------------------------------------------------------
 * 6. A Key-terms alias before the dash (F12). The book's form is
 * `- **term** — (also, alias) definition`; 21.4's first draft printed
 * `- **fissile** (or fissionable) — …`. Any parenthesis between the bold
 * headword and the em dash is the alias in the wrong place.
 */
export function keyTermAliasBeforeDash(text) {
  const src = String(text);
  const heading = /^## Key terms[ \t]*$/m.exec(src);
  if (!heading) return [];
  const after = heading.index + heading[0].length;
  const next = /^## /m.exec(src.slice(after));
  const block = src.slice(after, next ? after + next.index : src.length);
  const hits = [];
  for (const bullet of block.matchAll(/^- \*\*(.+?)\*\*([^\n—]*?)\s*—/gm)) {
    if (!/\(/.test(bullet[2])) continue;
    hits.push({ index: after + bullet.index, message: `Key terms: ${JSON.stringify(bullet[0].slice(0, 50))} sets ${JSON.stringify(bullet[2].trim())} between the headword and the dash — an alias goes after the dash: \`- **${bullet[1]}** — (also, alias) definition\`` });
  }
  return hits;
}

/* ---------------------------------------------------------------------------
 * 7. A hint that prints an accepted answer of another item of its group
 * (21.4 checker, defect 2: the supercritical-mass choice's hint said
 * "fissionable material", an `accept` member of the fissile recall item
 * above it). Read: the key and accept members of one or two words of each
 * text-recall `textin` (no `answerForm`), of four letters or more,
 * whole-word, case folded, in the hints of the OTHER items of the same group
 * of `## Practice` (a `###` objective, or the whole block where it has
 * none). A word the item's own stem or another item's stem already prints is
 * not the hint's leak and is not read.
 */
const practiceGroups = (text, items) => {
  const src = String(text);
  const start = /^## Practice[ \t]*$/m.exec(src);
  if (!start) return [];
  const rest = src.slice(start.index + start[0].length);
  const end = start.index + start[0].length + (/^## /m.exec(rest)?.index ?? rest.length);
  const cuts = [start.index, ...[...src.slice(start.index, end).matchAll(/^### /gm)].map((m) => start.index + m.index), end];
  return cuts.slice(0, -1).map((from, i) => items.filter((item) => item.index >= from && item.index < cuts[i + 1])).filter((group) => group.length > 1);
};
const recallWords = (item) => {
  if (item.kind !== 'textin' || item.params?.answerForm) return [];
  return [item.params.answer, ...String(item.params.accept ?? '').split('|')]
    .map((key) => String(key ?? '').trim())
    .filter((key) => /^\p{L}[\p{L}'’-]*(?: \p{L}[\p{L}'’-]*)?$/u.test(key) && key.length >= 4);
};
export function hintPrintsSiblingAccept(text, items) {
  const hits = [];
  for (const group of practiceGroups(text, items)) {
    for (const keyed of group) {
      for (const word of recallWords(keyed)) {
        const re = new RegExp(`(?<![\\p{L}])${escapeRe(word)}(?![\\p{L}])`, 'iu');
        for (const other of group) {
          if (other === keyed || !re.test(String(other.params?.hint ?? ''))) continue;
          if (re.test(String(other.params?.question ?? ''))) continue;
          if (hits.some((hit) => hit.index === other.index && hit.keyed === keyed)) continue;
          hits.push({ index: other.index, word, keyed, message: `${other.kind} (${String(other.params?.question ?? '').slice(0, 40)}…): its hint prints “${word}”, an accepted answer of the recall item “${String(keyed.params.question ?? '').slice(0, 50)}…” in the same group — a hint names where to read, not another item's answer` });
        }
      }
    }
  }
  return hits;
}

export const CH21_LINTS = Object.freeze({
  'chapter-link-elsewhere': chapterLinkElsewhere,
  'topic-chapter-without-section': topicChapterWithoutSection,
  'typing-example-is-sibling-key': typingExampleIsSiblingKey,
  'nuclear-step-unnamed': nuclearStepUnnamed,
  'body-link-appendix-row-key': bodyLinkAppendixRowKey,
  'key-term-alias-before-dash': keyTermAliasBeforeDash,
  'hint-prints-sibling-accept': hintPrintsSiblingAccept,
});

/**
 * The lints lints-leaks.mjs runs on a Chemistry page. Measured December 11,
 * 2026 on every Chemistry page:
 *   chapter-link-elsewhere — 0 hits (121 chapter references with a link in
 *     their clause read; 21.1's "atoms, molecules, and ions" → Section 3.1
 *     was fixed by its author first, as a Source note). On.
 *   topic-chapter-without-section — 1 hit, 2.5 The Periodic Table line 109
 *     ("you will learn more about radioactivity in the nuclear chemistry
 *     chapter"), a finished page: it wants "(Section 21.3 Radioactive Decay)"
 *     in plain text, a link once that page is written. Fixed the same day
 *     ("…in the nuclear chemistry chapter, Section 21.3 Radioactive
 *     Decay)"); re-measured at 0 hits. On.
 *   typing-example-is-sibling-key — 4 hits, all 21.2's four missing-species
 *     stems, whose ^14_6C is a species of printed 15(b)'s key; 15(b)'s own
 *     stem prints ¹⁴C, so the example gives away only carbon's atomic
 *     number. Off: the parent's ruling.
 *   nuclear-step-unnamed — measured December 12, 2026 on all 152 Chemistry
 *     pages (5 nuclear items, all 21.2's): 0 hits; on the gate's scratch
 *     21.3 page, 0 with the step closings and 9 with "Enter the equation."
 *     on the seven series items and 27(c)'s two. On.
 * Measured December 12, 2026 on all 154 Chemistry pages (21.3–21.4 drafts
 * included), the Key-terms lint on all 1,120 pages of the corpus:
 *   body-link-appendix-row-key — 9 hits, all on finished pages, each a
 *     compute item whose answer a body-linked lookup appendix prints: 5.3
 *     L895 (SbCl₅, G's SbCl₅(g) −394.34 against the key −394 for the solid)
 *     and L913 (NO(g), G 90.25); 12.4 L559 (³²P, M 14.29 d); 14.3 L211, L1027,
 *     and L1330 (HSO₄⁻, H 1.2 × 10⁻²) and L267 and L1338 (NH₃, I 1.8 × 10⁻⁵);
 *     15.1 L1419 (BaSO₄, J 1.08 × 10⁻¹⁰). 21.3's radium-226 item is cleared
 *     by its footer. The parent's ruling the same day: every hit true (5.3's
 *     SbCl₅ too — its Source note says the values are not the solid's, and
 *     the gas row prints the key), each disclosed in its page's footer in
 *     21.3's form; re-measured at 0. On.
 *   key-term-alias-before-dash — 0 on Chemistry (21.4's fissile already
 *     moved); 12 in other books (Microbiology's "(plural: …)", "(B cells)",
 *     Prealgebra's "(of a right triangle)"), which this module does not
 *     read. On.
 *   hint-prints-sibling-accept — 0 hits by `###` group (21.4's hint already
 *     reworded); read over the whole Practice block, 1 (2.2 L118's "the mass
 *     of the electron", a place in the body, against L196's recall key in
 *     another objective), so the group is the scope. On.
 * A lint goes on by adding its name to this list.
 */
export const CH21_LINTS_ON = Object.freeze(['chapter-link-elsewhere', 'topic-chapter-without-section', 'nuclear-step-unnamed', 'key-term-alias-before-dash', 'hint-prints-sibling-accept', 'body-link-appendix-row-key']);
