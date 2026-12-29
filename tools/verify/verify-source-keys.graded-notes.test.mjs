// The converse of verify-source-keys.test.mjs's "every corrected key of a
// Chemistry page has its Source note on the page", for Chemistry and, since
// December 28, 2026 (0 pages over), Physics 1: a note that says a key
// was corrected ("the answer graded here is not the one the source prints")
// stands over a corrected key, so a page carries no more such notes than it
// has DISCLOSED_DEVIATIONS entries (the 14.3–14.7 readings, December 1,
// 2026). The page alone cannot say this — chemistry-ch14c.mjs's
// `answer-graded-opening` holds the note's wording — so it is read here
// against the register. A register row (data/verification/
// source-print-differences.json) is an atomic-mass difference and carries
// the section's one DATA_SOURCE_NOTE, never this note, so it discharges none.
//
// Measured December 1, 2026: 0 pages over, once chapter 14's deviations
// were recorded at that run's close-out.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DISCLOSED_DEVIATIONS } from './verify-source-keys.mjs';
import { walkMarkdown } from '../lib/content.mjs';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

/** The notes on a page that say its key was corrected. */
export const CORRECTED_KEY_NOTE = /^\*Source note:\* the answers? graded (?:here|above|for (?:one|the)[^\n]{0,60}?) (?:is|are) not\b/gm;
export const correctedKeyNotes = (text) => (String(text).match(CORRECTED_KEY_NOTE) ?? []).length;

/** Pages with more corrected-key notes than disclosed deviations: `[{ page, notes, deviations }]`. */
export function notesOverDeviations(pages, deviations) {
  return pages.map(({ page, text }) => ({ page, notes: correctedKeyNotes(text), deviations: deviations.filter((d) => d.page === page).length }))
    .filter((row) => row.notes > row.deviations);
}

test('a corrected-key note is counted; a fixed "for this exercise" sentence and the data note are not', () => {
  const page = [
    '*Source note:* the answer graded here is not the one the source prints; the source’s value does not follow from the stem’s data.',
    '*Source note:* the answer graded above is not the one the source prints for this exercise.',
    '*Source note:* the answer graded for one of the equation items of this exercise is not the one the source prints.',
    '*Source note:* the answer graded for this exercise is written to the number of significant figures its data give, which is not the number the source prints.',
    '*Source note:* the source’s answer key for some exercises of this section was worked from atomic masses other than the ones in this book’s periodic table, or from a value rounded partway through.',
  ].join('\n\n');
  assert.equal(correctedKeyNotes(page), 3);
  const rows = notesOverDeviations([{ page: 'p.md', text: page }], [{ page: 'p.md' }, { page: 'p.md' }]);
  assert.deepEqual(rows, [{ page: 'p.md', notes: 3, deviations: 2 }]);
  assert.deepEqual(notesOverDeviations([{ page: 'p.md', text: page }], [{ page: 'p.md' }, { page: 'p.md' }, { page: 'p.md' }]), [], 'one entry per note');
});

const pages = (book) => walkMarkdown(path.join(repositoryRoot, 'content/physical-sciences', book))
  .map((file) => ({ page: path.relative(repositoryRoot, file), text: readFileSync(file, 'utf8') }));

test('no Chemistry or Physics page says a key was corrected that DISCLOSED_DEVIATIONS does not record', () => {
  for (const book of ['chemistry', 'physics-1']) {
    assert.ok(pages(book).some(({ text }) => correctedKeyNotes(text) > 0), `${book}: the notes are read`);
    assert.deepEqual(notesOverDeviations(pages(book), DISCLOSED_DEVIATIONS), []);
  }
});
