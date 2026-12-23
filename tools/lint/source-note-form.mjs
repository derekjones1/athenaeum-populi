/**
 * The form of a Source note: `*Source note:* The …` — the label in italics,
 * then the sentence in roman (docs/authoring-playbook.md, "Source defects";
 * docs/subjects/calculus.md, ruling 66). Calculus Volume 3, 6.3 wrote its
 * eight notes whole in italics, `*Source note: the …*`, and the key-print
 * lint, which read the label form and `*(Source note: …)*` only, never
 * opened them (December 23, 2026).
 *
 * `sourceNoteFormHits` finds a line that STARTS a note in any other form, and
 * a note in ANY form that starts inside a line: a note is its own paragraph.
 * `sourceNoteSpans` finds every note in any form, for the key-print lint.
 * Prose that says "source note" and the attribution footer are no hit of
 * the first.
 *
 * An error on every page of every book. The math shelf was swept on December
 * 23, 2026, and the three life-sciences books (587 notes) later the same day;
 * the list of exempt books and the two pages let by for a printed key went
 * with them.
 */
import { blankPreservingOffsets, maskCode } from '../lib/content.mjs';

// A quote or list marker may stand before the note.
const LEAD = String.raw`[ \t>]*(?:(?:[-+*]|\d+[.)])[ \t]+)?`;
const LABEL = String.raw`source[ \t-]*notes?`;
const TAG = String.raw`<(?:em|i|strong|b)>`;
// Emphasis or a bracket, the label, then its punctuation or the closing mark.
const MARKED = new RegExp(String.raw`^(${LEAD})(?:[*_(\[]|${TAG})+${LABEL}(?:[ \t]*[:.—–-]|[*_)\]<])`, 'i');
// No mark at all: the punctuation is what makes it a label.
const BARE = new RegExp(String.raw`^(${LEAD})${LABEL}[ \t]*[:—–]`, 'i');
const RIGHT = new RegExp(String.raw`^${LEAD}\*Source note:\*[ \t]+\S`);

// Inside a line the label needs its own punctuation, since prose may set the
// words "source note" in italics or brackets; with no mark, it follows the end
// of a sentence.
const AFTER_SENTENCE = String.raw`(?<=[.!?][*_)”"’]*[ \t]+)Source notes?:`;
const INSIDE = String.raw`(?:[*_(\[]|${TAG})+${LABEL}(?:[ \t]*[:—–]|\.(?:[*_]|<)|(?:[*_)\]]|</\w+>)+[ \t]*:)|${AFTER_SENTENCE}`;
const LEAD_ONLY = new RegExp(`^${LEAD}$`);

/**
 * `[{ index, written, inside }]`, one per Source note that starts its line in a
 * form other than the book's, or (`inside`) starts after other text on its line.
 */
export function sourceNoteFormHits(src) {
  const text = maskCode(String(src))
    .replace(/<!--[\s\S]*?-->/g, blankPreservingOffsets)
    .replace(/<small>[\s\S]*?<\/small>/g, blankPreservingOffsets);
  const hits = [];
  let index = 0;
  let previous = '';
  for (const line of text.split('\n')) {
    // A lower-case bare label in the middle of a hard-wrapped paragraph is prose.
    const opens = !previous.trim() || />\}\}\s*$/.test(previous) || /^\s*Source/.test(line);
    const m = MARKED.exec(line) ?? (opens ? BARE.exec(line) : null);
    if (m && !RIGHT.test(line)) hits.push({ index: index + m[1].length, written: line.slice(m[1].length, m[1].length + 40).trim() });
    for (const note of line.matchAll(new RegExp(INSIDE, 'gi'))) {
      if (LEAD_ONLY.test(line.slice(0, note.index))) continue;
      hits.push({ index: index + note.index, written: line.slice(note.index, note.index + 40).trim(), inside: true });
    }
    index += line.length + 1;
    previous = line;
  }
  return hits;
}

const SPANS = new RegExp([
  String.raw`\*\(Source note:[\s\S]*?\)\*`,
  // the right form and every other marked one, wherever it stands in its line
  String.raw`(?:[*_(\[]|${TAG})+${LABEL}(?:[ \t]*[:.—–-]|[*_)\]<])[^\n]*`,
  // a bare label that follows a sentence on its line
  String.raw`${AFTER_SENTENCE}[^\n]*`,
  // a bare label that starts its line
  String.raw`(?<=^${LEAD})${LABEL}[ \t]*[:—–][^\n]*`,
].join('|'), 'gim');

/** Every Source note in `text`, in any form: match objects, `index` and `[0]` as `matchAll` gives them. */
export function sourceNoteSpans(text) {
  return [...String(text).matchAll(SPANS)];
}
