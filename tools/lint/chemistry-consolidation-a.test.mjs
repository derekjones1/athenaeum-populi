// The lints the 18–21 block's consolidation (rewriter A) turned out of
// docs/subjects/chemistry.md, "Exercises".
import test from 'node:test';
import assert from 'node:assert/strict';
import { clozeHintReread, CONSOLIDATION_A_LINTS, CONSOLIDATION_A_LINTS_ON } from './chemistry-consolidation-a.mjs';

const item = (question, hint, kind = 'textin') => ({ kind, index: 7, params: { question, hint, answer: 'charges' } });
const CLOZE = 'Complete the sentence from the Crystal Field Theory subsection, on how CFT treats the ligands: “Both are treated as point ________.”';

test('a cloze whose hint opens "Reread" passes', () => {
  assert.deepEqual(clozeHintReread('', [item(CLOZE, 'Reread the second paragraph of the Crystal Field Theory subsection.')]), []);
});

test('a cloze whose hint opens otherwise is refused at the item', () => {
  const hits = clozeHintReread('', [item(CLOZE, 'Recall what CFT treats the ligands as.')]);
  assert.equal(hits.length, 1);
  assert.equal(hits[0].index, 7);
  assert.match(hits[0].message, /Reread/);
  assert.equal(clozeHintReread('', [item(CLOZE, '')]).length, 1, 'no hint at all');
  assert.equal(clozeHintReread('', [item(CLOZE, 'Look again.', 'multiplechoice')]).length, 1, 'any kind of item');
});

test('an item that is not a cloze is not read', () => {
  assert.deepEqual(clozeHintReread('', [item('What is the coordination number of the complex?', 'Count the donor atoms.')]), []);
  assert.deepEqual(clozeHintReread('', [item('Using the sentence, complete the sentence below.', 'Count.')]), [], 'only a stem that opens with the frame');
});

test('the lint is registered and on', () => {
  assert.equal(CONSOLIDATION_A_LINTS['cloze-hint-reread'], clozeHintReread);
  assert.deepEqual([...CONSOLIDATION_A_LINTS_ON], ['cloze-hint-reread']);
});
