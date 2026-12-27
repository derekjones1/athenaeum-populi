/**
 * The lints the consistency reading of Physics 1's pilot asked for (Sections
 * 2.1 and 2.2, December 23, 2026): what two pages, or two items, of one book
 * say differently where they mean the same, and the forms a measured angle
 * and a value measured on a drawing take. Each is
 *
 *   (text, items, filename, options?) → [{ index, message }]
 *
 * A lint is on for Physics from the pilot's rulings, and for every other
 * pinned book where content/ had no hit that day (1,288 files);
 * `CONSISTENCY_OFF` lists the books it is off for, and why.
 */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { bookKeyOf, shortcodes, walkMarkdown } from '../lib/content.mjs';
import { bookProfileOf, reviewChapterOf, sectionOfPage } from '../lib/books.mjs';
import { keyedUnits } from '../lib/keyed-units.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const relative = (filename) => path.relative(root, path.resolve(root, String(filename))).split(path.sep).join('/');
const short = (text, length = 60) => String(text ?? '').replace(/\s+/g, ' ').trim().slice(0, length);
/** What the item asks to be entered: from its last "Enter", or the whole question. */
const closingOf = (item) => {
  const question = String(item.params?.question ?? '').replace(/\s+/g, ' ');
  const at = question.lastIndexOf('Enter ');
  return at === -1 ? question : question.slice(at);
};
const formOf = (item) => String(item.params?.answerForm ?? '');
const isDrawn = (item) => /(?:^|\s)drawn(?:\s|$)/.test(formOf(item));

/* 1. One image with two alts in one book. A reader who meets the figure
 *    twice is told of two figures (the trapper's map, Sections 2.1 and 2.2). */
const bookImages = new Map();
function imagesOfBook(bookKey) {
  if (!bookImages.has(bookKey)) {
    const images = [];
    const dir = path.join(root, 'content', ...bookKey.split('/'));
    if (existsSync(dir)) {
      for (const file of walkMarkdown(dir)) {
        for (const { params } of shortcodes(readFileSync(file, 'utf8'), 'mediafigure')) images.push({ page: relative(file), src: params.src, alt: params.alt ?? '' });
      }
    }
    bookImages.set(bookKey, images);
  }
  return bookImages.get(bookKey);
}
export function imageWithTwoAlts(text, items, filename = '', { images } = {}) {
  const page = relative(filename);
  const own = [...shortcodes(text, 'mediafigure')].map((figure) => ({ page, index: figure.index, src: figure.params.src, alt: figure.params.alt ?? '' }));
  const elsewhere = (images ?? imagesOfBook(bookKeyOf(filename))).filter((image) => image.page !== page);
  const flat = (alt) => alt.replace(/\s+/g, ' ').trim();
  const hits = [];
  own.forEach((figure, i) => {
    const other = [...own.slice(0, i), ...elsewhere].find((image) => image.src === figure.src && flat(image.alt) !== flat(figure.alt));
    if (other) hits.push({ index: figure.index, message: `the image ${JSON.stringify(figure.src)} has another alt ${other.page === page ? 'above on this page' : `in ${other.page}`} (“${short(other.alt)}…”, here “${short(figure.alt)}…”) — one image file has one alt wherever it appears in a book` });
  });
  return hits;
}

/* 2. An `answerDisplay` that names its quantity ("D = 16 m"): the display is
 *    the value with its unit. The name may have a math span of its own that
 *    closes before the sign, "$D$ = 16 m" (December 27, 2026; no book had one).
 *    A key that is itself an equation is shown whole. */
const NAMES_QUANTITY = /^\s*(?:\$?[^$"=]*[A-Za-z][^$"=]*|\$[^$"=]*[A-Za-z][^$"=]*\$\s*)=/;
export function displayNamesQuantity(text, items) {
  return items.filter((item) => item.kind === 'fillin' && NAMES_QUANTITY.test(String(item.params.answerDisplay ?? '')) && !String(item.params.answer ?? '').includes('='))
    .map((item) => ({ index: item.index, message: `fillin (${short(item.params.question, 50)}…): the answerDisplay ${JSON.stringify(short(item.params.answerDisplay))} names its quantity — the display is the value with its unit, alone; the question has named the quantity` }));
}

/* 3. "Answers may vary." before the sentence that says what a good answer has. */
export function answersVaryFirst(text, items) {
  return items.filter((item) => item.kind === 'selfcheck'
    && /\bAnswers (?:may|will) vary\.\s+(?:\*[^*]*\*\s*)?An? (?:good|complete|correct|full|strong) answer\b/.test(String(item.inner ?? '').split(/^===CHECKS===\s*$/m)[0]))
    .map((item) => ({ index: item.index, message: `selfcheck (${short(item.params.question, 50)}…): "Answers may vary." stands before the sentence that says what a good answer has — criteria first, then the source's words: "A good answer names …. Answers may vary."` }));
}

/* 4. The closing of an angle. In radians it says "as a decimal" (or "in terms
 *    of π"), since 2.356 and 3π/4 are both the angle; in degrees it says from
 *    where the angle is measured, since 36° west of north is 54° north of
 *    west. The angle BETWEEN two directions has no reference to name. */
const ANGLE = /\b(?:angles?|direction)\b/i;
export function angleClosing(text, items) {
  const hits = [];
  for (const item of items.filter(({ kind }) => kind === 'fillin')) {
    const closing = closingOf(item);
    if (!ANGLE.test(closing)) continue;
    const label = `fillin (${short(item.params.question, 50)}…)`;
    if (/\bin radians\b/.test(closing) && !/\bas a decimal\b|\bin terms of \$?\\?(?:pi|π)/.test(closing)) {
      hits.push({ index: item.index, message: `${label}: the closing asks for an angle in radians and not how to write it — "Enter the angle … in radians, as a decimal, measured …" (or "in terms of $\\pi$")` });
    }
    if (/\bin degrees\b(?! (?:Celsius|Fahrenheit))/.test(closing) && !/\bmeasured\b/.test(closing) && !/\bangles? between\b(?! 0| \$0)/.test(closing)) {
      hits.push({ index: item.index, message: `${label}: the closing asks for an angle in degrees and not from where it is measured — "Enter the angle in degrees, measured counterclockwise from the positive $x$-axis …" or "…, measured north of east." or, of a slope or a bank, "…, measured from the horizontal."` });
    }
  }
  return hits;
}

/* 5. A Greek letter spelled out in an alt: the letter itself is printed, as
 *    the figure prints it. "psi" after a number is the unit. */
const GREEK_NAME = /\b(?:alpha|beta|gamma|delta|epsilon|zeta|eta|theta|iota|kappa|lambda|mu|nu|xi|pi|rho|sigma|tau|upsilon|phi|chi|(?<!\d\s?)psi|omega)\b/gi;
export function greekWordInAlt(text) {
  const hits = [];
  for (const figure of shortcodes(text, 'mediafigure')) {
    const words = [...new Set([...String(figure.params.alt ?? '').matchAll(GREEK_NAME)].map((match) => match[0]))];
    if (words.length) hits.push({ index: figure.index, message: `the alt of ${JSON.stringify(figure.params.src)} spells out ${words.map((word) => JSON.stringify(word)).join(', ')} — print the letter the figure prints ("θ", "φ", "α"); a screen reader names it` });
  }
  return hits;
}

/* 6. An exercise the source prints in two modules of a book, keyed in both
 *    and carried on both pages: each page's footer says the other section
 *    asks it too. Two exercises are one where their stems open with the same
 *    sentence, whoever it is about ("his cabin", "her cabin"), of eight words
 *    or more: the two trapper exercises go on to different questions, and
 *    "If two vectors are equal, …" to more of them. Read from the pinned
 *    CNXML, so silent where the checkout is absent, as the lint of the
 *    source's own imperatives is (chemistry-ch13.mjs). */
const firstSentence = (stem) => String(stem).replace(/\s+/g, ' ').trim().match(/^.*?[.?!](?=\s|$)/)?.[0] ?? '';
const openingOf = (stem) => firstSentence(stem)
  .toLowerCase().replace(/\b(?:his|her|their|hers|theirs)\b/g, 'their').replace(/\b(?:he|she|they)\b/g, 'they');
const wordsOf = (text) => String(text).toLowerCase().replace(/’s\b|'s\b/g, '').match(/[\p{L}\d.]*[\p{L}\d]/gu) ?? [];
/** What an item's stem opens with, for "is this exercise carried here?": its first eight words, pronouns folded. */
const headOf = (text) => wordsOf(openingOf(`${text} .`.replace(/ \.$/, ' ')) || text).slice(0, 8).join(' ');

// The two sets a chapter's last module keeps for the whole chapter: the Chapter Review page's, never its section's.
const CHAPTER_CLASSES = new Set(['review-additional-problems', 'review-challenge']);
/** `[{ id, opening, printed }]`: the keyed exercises of one module that a section page carries, or with `chapterLevel` those its Chapter Review page does. */
export function keyedOpenings(xml, { chapterLevel = false } = {}) {
  const seen = new Map();
  for (const unit of keyedUnits(xml)) {
    if (!unit.keyed || CHAPTER_CLASSES.has(unit.cls) !== chapterLevel) continue;
    const opening = openingOf(unit.lead || unit.stem);
    if (wordsOf(opening).length >= 8) seen.set(unit.group ?? unit.id, { id: unit.group ?? unit.id, opening, printed: firstSentence(unit.lead || unit.stem) });
  }
  return [...seen.values()];
}
let mapRows = null;
const openingsByBook = new Map();
/** What a footer calls a page: "Section 2.1", "Chapter 10 Review". */
const pageName = (section) => (/^\d+\.\d+$/.test(section) ? `Section ${section}` : section);
/** `[{ page, section, exercises, heads }]`: a book's written sections and Chapter Review pages, their keyed source exercises and their items' heads. */
function sectionsWithExercises(book) {
  if (!openingsByBook.has(book.key)) {
    if (!mapRows) {
      const map = JSON.parse(readFileSync(path.join(root, 'data/openstax/source-map.json'), 'utf8'));
      mapRows = [...map.sections, ...(map.reviews ?? []).map((row) => ({ ...row, sourceSection: `Chapter ${row.sourceChapter} Review`, chapterLevel: true }))];
    }
    openingsByBook.set(book.key, mapRows.filter((row) => row.book === book.lockBook && existsSync(path.join(root, row.localPath))).flatMap((row) => {
      const module = path.join(root, book.bundleDir, 'modules', row.moduleId, 'index.cnxml');
      if (!existsSync(module)) return [];
      return [{ page: row.localPath, section: row.sourceSection, exercises: keyedOpenings(readFileSync(module, 'utf8'), { chapterLevel: row.chapterLevel }), heads: headsOf(readFileSync(path.join(root, row.localPath), 'utf8')) }];
    }));
  }
  return openingsByBook.get(book.key);
}
/** The heads of a page's items. */
export function headsOf(text) {
  return new Set(['fillin', 'textin', 'multiplechoice', 'selfcheck', 'sortbins'].flatMap((kind) => [...shortcodes(text, kind)].map((item) => headOf(item.params.question))));
}
const COMMON = new Set(['what', 'which', 'when', 'where', 'that', 'this', 'with', 'from', 'their', 'they', 'about', 'your', 'shown', 'following', 'figure', 'have', 'does', 'into', 'section', 'exercise', 'question', 'source']);
const contentWords = (text) => new Set(wordsOf(text).filter((word) => word.length > 3 && !COMMON.has(word)));
export function exerciseInTwoSections(text, items, filename = '', { sections } = {}) {
  const book = bookProfileOf(filename);
  const chapter = reviewChapterOf(filename);
  const here = chapter === null ? sectionOfPage(filename) : `Chapter ${chapter} Review`;
  if (!book || !here) return [];
  const all = sections ?? sectionsWithExercises(book);
  const own = all.find((entry) => entry.section === here);
  if (!own) return [];
  const heads = headsOf(text);
  const footer = [...text.matchAll(/<small>([\s\S]*?)<\/small>/g)].at(-1);
  const clauses = (footer?.[1] ?? '').replace(/\s+/g, ' ').split(';');
  const spent = new Set();
  const hits = [];
  for (const exercise of own.exercises) {
    if (!heads.has(headOf(exercise.opening))) continue;
    for (const other of all) {
      if (other.section === here || !other.heads.has(headOf(exercise.opening)) || !other.exercises.some(({ opening }) => opening === exercise.opening)) continue;
      const about = contentWords(exercise.opening);
      const at = clauses.findIndex((clause, i) => !spent.has(i) && /\bask(?:s|ed)\b/.test(clause)
        && new RegExp(`${pageName(other.section).replace('.', '\\.')}(?!\\d)`).test(clause) && [...contentWords(clause)].some((word) => about.has(word)));
      if (at !== -1) { spent.add(at); continue; }
      hits.push({ index: footer?.index ?? 0, message: `the source prints the exercise “${short(exercise.printed, 70)}…” in ${pageName(other.section)} as well (${other.page}), and both pages carry it — the footer says so, in a clause of its own that names what it is about: "the source asks about … in ${pageName(other.section)} as well" (playbook "The footer")` });
    }
  }
  return hits;
}

/* 7. A value measured on the learner's own drawing (`drawn`). Its question
 *    names a place, and a question that names one beside an allowance is such
 *    an item: "to the nearest degree" with `last-digit:1` and no `drawn` tells
 *    a learner whose drawing is a degree off to carry more digits. */
export function drawnNamesPlace(text, items) {
  const hits = [];
  for (const item of items.filter(({ kind }) => kind === 'fillin')) {
    const place = /\bto the nearest\b/.test(String(item.params.question ?? '').replace(/\s+/g, ' '));
    const label = `fillin (${short(item.params.question, 50)}…)`;
    if (isDrawn(item) && !/\bto the nearest\b/.test(closingOf(item))) {
      hits.push({ index: item.index, message: `${label}: \`drawn\` says the learner measures this on a drawing, and the closing names no place — "Enter the distance in meters, to the nearest meter."; its feedback sends the learner to "the place the question names"` });
    } else if (!isDrawn(item) && place && /(?:^|\s)last-digit:[12](?:\s|$)/.test(formOf(item))) {
      hits.push({ index: item.index, message: `${label}: the question asks for a value "to the nearest …" with an allowance and without \`drawn\` — a value measured on the learner's own drawing declares \`${formOf(item)} drawn\`; a computed one is asked with no place named` });
    }
  }
  return hits;
}

/**
 * The books each lint is OFF for, by the prefix of the book's key: each had a
 * hit on December 23, 2026, or its reason. Every other pinned book runs it.
 */
export const CONSISTENCY_OFF = Object.freeze({
  'image-with-two-alts': [],
  // An algebra or calculus display prints "$x = 31$" by those books' own rule, and eight Chemistry displays name ΔH or c.
  'display-names-quantity': ['math/', 'physical-sciences/chemistry'],
  'answers-vary-first': [],
  // The angles of a triangle and of a rotation have no reference to name.
  'angle-closing': ['math/', 'physical-sciences/chemistry'],
  // "alpha helix", "beta tubulin", and "gamma rays" are names in those books' figures.
  'greek-word-in-alt': ['life-health-sciences/', 'physical-sciences/chemistry'],
  // Reads the books of tools/lib/books.mjs only, whose exercises it can parse.
  'exercise-in-two-sections': [],
  // One Chemistry item (1.6) rounds a computed value "to the nearest" unit.
  'drawn-names-place': ['physical-sciences/chemistry'],
});
/** Does this lint run on the page's book? */
export const consistencyRuns = (name, bookKey) => Boolean(bookKey) && !CONSISTENCY_OFF[name].some((prefix) => bookKey.startsWith(prefix));

export const CONSISTENCY_LINTS = Object.freeze({
  'image-with-two-alts': imageWithTwoAlts,
  'display-names-quantity': displayNamesQuantity,
  'answers-vary-first': answersVaryFirst,
  'angle-closing': angleClosing,
  'greek-word-in-alt': greekWordInAlt,
  'exercise-in-two-sections': exerciseInTwoSections,
  'drawn-names-place': drawnNamesPlace,
});
