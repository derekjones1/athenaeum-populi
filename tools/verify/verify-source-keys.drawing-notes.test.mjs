// A Source note that says the source's drawing is wrong or inexact stands
// under a model answer the page added a sentence to (playbook "Source
// defects", the 9.2 drawing-flaw rule). The keys gate lists that sentence
// as a drawing's describing sentence — never a failure — so nothing held a
// flaw sentence to its `solution` entry in DISCLOSED_DEVIATIONS until 18.7
// (December 9, 2026: three flaw sentences passed with no entry filed).
// Held here by count: a page has at least as many `solution` entries as it
// has such notes.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { DISCLOSED_DEVIATIONS } from './verify-source-keys.mjs';

const root = fileURLToPath(new URL('../..', import.meta.url));
const book = 'content/physical-sciences/chemistry';
const DRAWING_NOTE = /^\s*\*Source note:\* the source’s drawing\b/gm;

export const drawingNotes = (text) => (String(text).match(DRAWING_NOTE) || []).length;

function pages(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    return statSync(full).isDirectory() ? pages(full) : name.endsWith('.md') ? [full] : [];
  });
}

test('the pattern reads a drawing note and nothing else', () => {
  assert.equal(drawingNotes('*Source note:* the source’s drawing in the model answer above is inexact in the arrows between its structures.\n'), 1);
  assert.equal(drawingNotes('   *Source note:* the source’s drawing of graph (a) is inexact at the right-hand end of its curve.\n'), 1, 'indented under a list item');
  assert.equal(drawingNotes('*Source note:* the source’s sentence gives $P_2$ and $V_2$ each the other’s role.\n'), 0);
});

test('every Source note on a source drawing has a `solution` entry in DISCLOSED_DEVIATIONS for its page', () => {
  const short = [];
  for (const file of pages(path.join(root, book))) {
    const local = path.relative(root, file);
    const notes = drawingNotes(readFileSync(file, 'utf8'));
    if (!notes) continue;
    const filed = DISCLOSED_DEVIATIONS.filter((entry) => entry.page === local && entry.kind === 'solution').length;
    if (filed < notes) short.push(`${local}: ${notes} drawing note(s), ${filed} solution entr${filed === 1 ? 'y' : 'ies'}`);
  }
  assert.deepEqual(short, []);
});
