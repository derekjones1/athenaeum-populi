/**
 * The templates of a corrected key's Source note (December 4, 2026; the
 * Chemistry 17.4 run's "For Derek" item 5; playbook "Source defects and
 * Source notes"). `(text, items) → [{ index, message }]`;
 * `SOURCE_NOTE_LINTS` names the lint and `SOURCE_NOTE_LINTS_ON` says it is on.
 *
 * A corrected key's note opens "*Source note:* the answer graded here is
 * not the one the source prints" (chemistry-ch14c.mjs holds the opening;
 * "above", a plural, and "for <what the item asks>" are its other forms),
 * and then closes with a period or names ONE cause after a semicolon, in
 * the words of `CORRECTED_KEY_CAUSES`. The data's home is the one slot:
 * the stem, the table, the figure, the example, or an appendix by its
 * link, and two homes are joined "the stem’s and [Appendix K](…)’s data".
 * A cause no template names is a sentence of its own after the note's
 * first, which alone is read here. A key written to its data's figures
 * takes the fixed sentence of chemistry-readings.mjs (`DATA_FIGURES_NOTE`),
 * and "written to the figures its data give" in a note's first sentence is
 * read as that sentence shortened.
 *
 * Measured December 4, 2026 (Chemistry, 82 corrected-key notes on 36
 * pages): 30 hits on 18 pages — 29 notes in no template and the figures
 * sentence shortened once (6.2). Swept the same day, each note read
 * against its item and its `DISCLOSED_DEVIATIONS` reason (eight figures
 * keys moved to `DATA_FIGURES_NOTE`, so 74 notes): 0 hits. On. The
 * life-sciences and math books carry no note of this kind (0 and 0).
 *
 * The appendix links and the significant-figures section are the page's own
 * book's (December 23, 2026, Physics 1 gate rulings: a Physics note could
 * link only Chemistry's). Outside Chemistry the section may also be named in
 * plain text: Physics 1's pilot, chapter 2, precedes its Section 1.6, and a
 * page not yet written is named, not linked (page-skeleton rule 9);
 * `section-reference-unlinked` asks for the link once the page is on disk.
 */
import { appendixLetterClass, BOOK_PROFILES, bookAppendixUrl, bookProfileOf, bookUrlRoot } from '../lib/books.mjs';
import { DATA_FIGURES_NOTE } from './chemistry-readings.mjs';

const literal = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * The causes a corrected key's note names, each `{ pattern, quoted }`:
 * the pattern the lint reads, and the sentence as the playbook quotes it
 * (the test holds the playbook to `quoted`).
 */
export function correctedKeyCauses(book) {
  const home = String.raw`(?:the stem|the table|the figure|the example|\[Appendix [${appendixLetterClass(book)}]\]\(${literal(bookAppendixUrl(book))}[a-z0-9-]+/\))`;
  const HOMES = `${home}’s(?: and ${home}’s)? data`;
  const section = book.significantFiguresSection;
  const name = `Section ${section.number} ${section.title}`;
  const link = literal(`[${name}](${bookUrlRoot(book)}${section.path}/)`);
  const figures = book.subject === 'chemistry' ? link : `(?:${link}|${literal(name)})`;
  return Object.freeze({
    data: { pattern: `the source’s (?:(?:value|order|unit) does|values do) not follow from ${HOMES}`, quoted: 'the source’s value does not follow from the stem’s data.' },
    'rounded-intermediate': { pattern: `the source’s (?:value is|values are) worked from a rounded intermediate result, not from ${HOMES} carried unrounded`, quoted: 'the source’s value is worked from a rounded intermediate result, not from the stem’s data carried unrounded.' },
    rounding: { pattern: `the source’s printed answer is not rounded by the significant-figure rules of ${figures}`, quoted: `the source’s printed answer is not rounded by the significant-figure rules of [${name}](…).` },
    'another-quantity': { pattern: 'the source’s (?:value answers|values answer) a different quantity than the question’s words ask for', quoted: 'the source’s value answers a different quantity than the question’s words ask for.' },
    'equation-unbalanced': { pattern: 'the source’s equation does not balance', quoted: 'the source’s equation does not balance.' },
    misprint: { pattern: 'the source’s answer misprints one letter of (?:an element symbol|the name)', quoted: 'the source’s answer misprints one letter of an element symbol.' },
  });
}
const CHEMISTRY = BOOK_PROFILES['physical-sciences/chemistry'];
export const CORRECTED_KEY_CAUSES = correctedKeyCauses(CHEMISTRY);

const GRADED_NOTE = /^\*Source note:\* the answers? graded [^\n]*/gm;
const CORRECTED = /^\*Source note:\* the answers? graded [^\n]*?\b(?:is|are) not the ones? the source prints([^\n]*)$/;
const templates = new Map();
/** The causes of a book, and the pattern of a corrected key's note after "is not the one the source prints". */
function templateOf(book) {
  if (!templates.has(book.key)) {
    const causes = book === CHEMISTRY ? CORRECTED_KEY_CAUSES : correctedKeyCauses(book);
    templates.set(book.key, { causes, template: new RegExp(`^(?: for [^;,:\\n]{1,90}?)?(?:; (?:${Object.values(causes).map((cause) => cause.pattern).join('|')}))?\\.(?: [^\\n]*)?$`) });
  }
  return templates.get(book.key);
}
const SHORT_FIGURES = /^\*Source note:\* the answers? graded [^.;\n]*\bwritten to the figures\b/;

/**
 * On a Physics page a corrected key's note never says the source's sign or
 * direction is what is wrong (decided December 23, 2026, Derek;
 * docs/subjects/physics.md, "The figures of a measured key"): a learner who
 * reads "the source's direction is reversed" beside an item has the answer,
 * since the Answer Key's print is one search away. The words are read after
 * "for <what the item asks>", so an item that asks a direction may be named
 * by it. No Physics page had such a key when the rule was written (the
 * pilot, Sections 2.1 and 2.2: 0 hits).
 */
const SIGN_OR_DIRECTION = /\b(?:signs?|directions?|opposite|reversed?)\b/i;
const ASKED_SLOT = /^ for [^;,:\n]{1,90}?(?=;|\.(?: |$))/;

export function correctedKeyNoteTemplate(text, items = [], filename = '') {
  const { causes, template } = templateOf(bookProfileOf(filename) ?? CHEMISTRY);
  const physics = bookProfileOf(filename)?.subject === 'physics';
  const visible = String(text).replace(/<small>[\s\S]*?<\/small>/g, (footer) => footer.replace(/[^\n]/g, ' '));
  const hits = [];
  for (const note of visible.matchAll(GRADED_NOTE)) {
    const written = note[0].trimEnd();
    const corrected = CORRECTED.exec(written);
    if (corrected) {
      if (template.test(corrected[1])) {
        const word = physics ? SIGN_OR_DIRECTION.exec(corrected[1].replace(ASKED_SLOT, '')) : null;
        if (word) hits.push({ index: note.index, message: `"${written.slice(0, 150)}…": a corrected key's Source note says "${word[0]}" — a note that tells the learner the source's sign or direction is the fault hands over the answer (the printed magnitude, turned around); name the quantity and give the cause in the template's words, "the source’s value does not follow from the stem’s data." (docs/subjects/physics.md, "The figures of a measured key")` });
        continue;
      }
      hits.push({ index: note.index, message: `"${written.slice(0, 150)}…": a corrected key's Source note matches no template — after "is not the one the source prints" (and "for <what the item asks>") it closes with a period, or names one cause after a semicolon: ${Object.values(causes).map((cause) => `"${cause.quoted}"`).join(' / ')} The data's home is the stem, the table, the figure, the example, or an appendix by its link, two joined "the stem’s and [Appendix ${bookProfileOf(filename)?.subject === 'physics' ? 'D' : 'K'}](…)’s data"; a cause none of these names is a sentence of its own after the cause-free one (playbook "Source defects and Source notes")` });
    } else if (SHORT_FIGURES.test(written)) {
      hits.push({ index: note.index, message: `"${written.slice(0, 150)}…": the figures sentence is written whole — ${JSON.stringify(DATA_FIGURES_NOTE)} (playbook "Source defects and Source notes")` });
    }
  }
  return hits;
}

/**
 * A corrected key of a Physics page under `last-digit:1` or `2` (December
 * 26, 2026, Derek; docs/subjects/physics.md, "The figures of a measured
 * key"). A key that corrects the source is `last-digit:0`, and where the
 * source's print, rounded to the key's figures, is one unit of the last
 * figure away, that rounded print is the item's `accept`: `last-digit:1`
 * passes the source's print and also the neighbour on the far side, which
 * nothing vouches for (4.3's Problem 59 (a): 15 with 16 accepted, and 14 is
 * a wrong method's answer). Read: each corrected-key note of the visible
 * page and the `fillin` it stands under — the last one before it, or the
 * last two to six where the note says "the two items above" or names two
 * quantities "above". Not read: an angle coordinate under the `decimal`
 * token, which the `polar-coordinates` row gives `last-digit:1` for its own
 * cause (the angle rounded in degrees converts one unit away), and every
 * page that is not Physics: a Chemistry key that uses a fetched value (an
 * atomic mass, an appendix's constant) takes `last-digit:1` for that,
 * corrected or not, and no lint can tell where a key's numbers come from
 * (docs/subjects/chemistry.md, "Numeric keys").
 *
 * Measured December 26, 2026 (Physics 1, every page): 5 hits before the
 * five keys of Sections 2.2 and 3.5 and the Chapter 3 Review were
 * converted, 0 after. On.
 */
const ITEMS_ABOVE = { two: 2, three: 3, four: 4, five: 5, six: 6 };
const SHORTCODE = /\{\{< (\w+)\b[\s\S]*?>\}\}/g;
export function correctedKeyLastDigit(text, items = [], filename = '') {
  if (bookProfileOf(filename)?.subject !== 'physics') return [];
  const visible = String(text).replace(/<small>[\s\S]*?<\/small>/g, (footer) => footer.replace(/[^\n]/g, ' '));
  const shortcodes = [...visible.matchAll(SHORTCODE)].map((match) => ({ kind: match[1], body: match[0], end: match.index + match[0].length }));
  const hits = [];
  for (const note of visible.matchAll(GRADED_NOTE)) {
    const written = note[0].trimEnd();
    if (!CORRECTED.test(written)) continue;
    const counted = /\bfor the (two|three|four|five|six) items above\b/.exec(written);
    const count = counted ? ITEMS_ABOVE[counted[1]] : /\bgraded for the [^;.]*? and the [^;.]*? above\b/.test(written) ? 2 : 1;
    for (const item of shortcodes.filter((shortcode) => shortcode.end <= note.index).slice(-count)) {
      if (item.kind !== 'fillin') continue;
      const form = /\banswerForm="([^"]*)"/.exec(item.body)?.[1] ?? '';
      const allowance = /\blast-digit:([12])\b/.exec(form);
      if (!allowance || /(?:^| )decimal(?: |$)/.test(form)) continue;
      const key = /\banswer="([^"]*)"/.exec(item.body)?.[1] ?? '';
      hits.push({ index: note.index, message: `the corrected key ${JSON.stringify(key)} is under "last-digit:${allowance[1]}" — a key that corrects the source takes "last-digit:0", and where the source's print, rounded to the key's figures, is one unit of the last figure away, that rounded print is its accept; "last-digit:1" also passes the neighbour on the far side (docs/subjects/physics.md, "The figures of a measured key")` });
    }
  }
  return hits;
}

/**
 * A Source note between a sentence that runs into a display and that
 * display (December 4, 2026; the block-end consolidation, playbook "Source
 * defects and Source notes": "A note never stands between a sentence that
 * runs into a display and that display"). The 17.5–17.7 run put the note
 * there on two pages (17.5's fuel cell reactions, 17.7's Q = It), and a
 * reader caught each. Read: a `*Source note:*` paragraph whose next block
 * is display math (`$$`), or that carries the display on its own next
 * line, and whose previous block is a prose paragraph that does not close
 * its sentence — it ends in a colon, a comma, or a word, not in ". ? !"
 * (a closing quotation mark, parenthesis, or emphasis after the stop is
 * passed). Not read: a note after a closed sentence (it is that
 * paragraph's), a note between two displays (16.4's notation notes follow
 * the display they are about), and a note above a table or a figure
 * (`sourceNotesBeforeFigure`, lints.mjs). The footer is not read.
 *
 * Measured December 4, 2026 (Chemistry, every page): 0 hits — both pages
 * of the 17.5–17.7 run were corrected in that run. On.
 */
const OPENS_A_BLOCK = /^(?:\{\{|\||#|[-*+] |\d+\. |\$\$|<|---|```|>)/;
const SENTENCE_CLOSED = /[.?!][”’"')\]*_]*$/;
export function sourceNoteBeforeDisplay(text) {
  const visible = String(text).replace(/<small>[\s\S]*?<\/small>/g, (footer) => footer.replace(/[^\n]/g, ' '));
  const blocks = [];
  for (const match of visible.matchAll(/[^\n](?:[^\n]|\n(?![ \t]*\n))*/g)) blocks.push({ index: match.index, text: match[0].trim() });
  const hits = [];
  blocks.forEach((block, at) => {
    if (!block.text.startsWith('*Source note:*') || at === 0) return;
    const display = /\n[ \t]*\$\$/.test(block.text) || (at + 1 < blocks.length && blocks[at + 1].text.startsWith('$$'));
    if (!display) return;
    const lead = blocks[at - 1].text;
    if (!lead || OPENS_A_BLOCK.test(lead) || lead.endsWith('$$') || SENTENCE_CLOSED.test(lead)) return;
    hits.push({ index: block.index, message: `a Source note stands between a sentence that runs into a display (${JSON.stringify(lead.slice(-60))}) and that display — the note follows the display (playbook "Source defects and Source notes")` });
  });
  return hits;
}

export const SOURCE_NOTE_LINTS = Object.freeze({ 'corrected-key-note-template': correctedKeyNoteTemplate, 'corrected-key-last-digit': correctedKeyLastDigit, 'source-note-before-display': sourceNoteBeforeDisplay });
export const SOURCE_NOTE_LINTS_ON = Object.freeze(['corrected-key-note-template', 'corrected-key-last-digit', 'source-note-before-display']);
