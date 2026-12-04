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
 */
import { DATA_FIGURES_NOTE } from './chemistry-readings.mjs';

const HOME = String.raw`(?:the stem|the table|the figure|the example|\[Appendix [A-M]\]\(/physical-sciences/chemistry/appendices/[a-z0-9-]+/\))`;
const HOMES = `${HOME}’s(?: and ${HOME}’s)? data`;
const SECTION_1_5 = '[Section 1.5 Measurement Uncertainty, Accuracy, and Precision](/physical-sciences/chemistry/01-essential-ideas/05-measurement-uncertainty-accuracy-and-precision/)';
const literal = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * The causes a corrected key's note names, each `{ pattern, quoted }`:
 * the pattern the lint reads, and the sentence as the playbook quotes it
 * (the test holds the playbook to `quoted`).
 */
export const CORRECTED_KEY_CAUSES = Object.freeze({
  data: { pattern: `the source’s (?:(?:value|order|unit) does|values do) not follow from ${HOMES}`, quoted: 'the source’s value does not follow from the stem’s data.' },
  'rounded-intermediate': { pattern: `the source’s (?:value is|values are) worked from a rounded intermediate result, not from ${HOMES} carried unrounded`, quoted: 'the source’s value is worked from a rounded intermediate result, not from the stem’s data carried unrounded.' },
  rounding: { pattern: literal(`the source’s printed answer is not rounded by the significant-figure rules of ${SECTION_1_5}`), quoted: 'the source’s printed answer is not rounded by the significant-figure rules of [Section 1.5 Measurement Uncertainty, Accuracy, and Precision](…).' },
  'another-quantity': { pattern: 'the source’s (?:value answers|values answer) a different quantity than the question’s words ask for', quoted: 'the source’s value answers a different quantity than the question’s words ask for.' },
  'equation-unbalanced': { pattern: 'the source’s equation does not balance', quoted: 'the source’s equation does not balance.' },
  misprint: { pattern: 'the source’s answer misprints one letter of (?:an element symbol|the name)', quoted: 'the source’s answer misprints one letter of an element symbol.' },
});

const GRADED_NOTE = /^\*Source note:\* the answers? graded [^\n]*/gm;
const CORRECTED = /^\*Source note:\* the answers? graded [^\n]*?\b(?:is|are) not the ones? the source prints([^\n]*)$/;
const TEMPLATE = new RegExp(`^(?: for [^;,:\\n]{1,90}?)?(?:; (?:${Object.values(CORRECTED_KEY_CAUSES).map((cause) => cause.pattern).join('|')}))?\\.(?: [^\\n]*)?$`);
const SHORT_FIGURES = /^\*Source note:\* the answers? graded [^.;\n]*\bwritten to the figures\b/;

export function correctedKeyNoteTemplate(text) {
  const visible = String(text).replace(/<small>[\s\S]*?<\/small>/g, (footer) => footer.replace(/[^\n]/g, ' '));
  const hits = [];
  for (const note of visible.matchAll(GRADED_NOTE)) {
    const written = note[0].trimEnd();
    const corrected = CORRECTED.exec(written);
    if (corrected) {
      if (TEMPLATE.test(corrected[1])) continue;
      hits.push({ index: note.index, message: `"${written.slice(0, 150)}…": a corrected key's Source note matches no template — after "is not the one the source prints" (and "for <what the item asks>") it closes with a period, or names one cause after a semicolon: ${Object.values(CORRECTED_KEY_CAUSES).map((cause) => `"${cause.quoted}"`).join(' / ')} The data's home is the stem, the table, the figure, the example, or an appendix by its link, two joined "the stem’s and [Appendix K](…)’s data"; a cause none of these names is a sentence of its own after the cause-free one (playbook "Source defects and Source notes")` });
    } else if (SHORT_FIGURES.test(written)) {
      hits.push({ index: note.index, message: `"${written.slice(0, 150)}…": the figures sentence is written whole — ${JSON.stringify(DATA_FIGURES_NOTE)} (playbook "Source defects and Source notes")` });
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

export const SOURCE_NOTE_LINTS = Object.freeze({ 'corrected-key-note-template': correctedKeyNoteTemplate, 'source-note-before-display': sourceNoteBeforeDisplay });
export const SOURCE_NOTE_LINTS_ON = Object.freeze(['corrected-key-note-template', 'source-note-before-display']);
