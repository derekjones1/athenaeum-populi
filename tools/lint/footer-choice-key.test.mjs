import test from 'node:test';
import assert from 'node:assert/strict';
import { changesClauses, footerChoiceKey, statedChoiceKeys } from './footer-choice-key.mjs';
import { lintHugo } from './lints.mjs';

const BIOLOGY = 'content/life-health-sciences/biology/01-a/01-b.md';
const NOTE = '*Source note:* The source keys another option than this page does, and the footer gives the reasoning.';
const page = (clause, { answer, options, note = NOTE }) => `## Practice

{{< multiplechoice question="Which one?" answer="${answer}" hint="Reread the opening." >}}
${options.join('\n')}
{{< /multiplechoice >}}

${note}

---

<small>This section is adapted from [A Book, Section 1.1: A Title](https://openstax.org/books/a-book/pages/1-1-a-title) by An Author and OpenStax. Changes: ${clause}</small>
`;
const CELLS = { answer: 'osteogenic cells', options: ['osteoblasts', 'osteoclasts', 'osteocytes', 'osteogenic cells'] };
const hits = (clause, item = CELLS) => footerChoiceKey(page(clause, item)).length;

// The clauses of the pages as they stood until December 29, 2026.
test('a clause that states the key of a corrected multiple choice is refused', () => {
  const four = (answer, at) => ({ answer, options: ['w', 'x', 'y', 'z'].map((filler, index) => (index === at ? answer : filler)) });
  for (const [clause, item] of [
    ['the Review Question on mitosis is re-keyed from the source’s "osteocytes" to "osteogenic cells", because the section says so;', CELLS],
    ['the item is re-keyed from the source’s "osteoprogenitor cells", a term the module never uses, to "osteogenic cells", because the section says so;', CELLS],
    ['the fifth Review Question’s keyed option, printed “processing visual information”, is given as “primary visual perception”, since the module says so;', four('primary visual perception', 3)],
    ['the first Review Question’s printed key, B, “Only cardiac muscle has gap junctions”, is corrected to option C, “Only cardiac muscle is capable of autorhythmicity”, with a visible Source note;', four('Only cardiac muscle is capable of autorhythmicity', 2)],
    ['the second Review Question’s keyed option “The capillary constricts.” as “The pulmonary arterioles constrict.”; that item’s last option replaced.', four('The pulmonary arterioles constrict.', 0)],
    ['the third Review Question is keyed “true”, not “false” as the source keys it, since the subsection says so;', { answer: 'true', options: ['true', 'false'] }],
    ['Exercise `eip-720` is keyed **B**, "a beaver damming a river upstream," rather than the module\'s own printed key of A;', four('a beaver damming a river upstream', 1)],
    ['the module makes autotrophs, not chemoautotrophs, the term that encompasses both, so this page keys **A, autotrophs**.', four('autotrophs', 0)],
    ['the item is corrected from the module\'s keyed solution ("A," decrease transplant rejection) to option B, on the module\'s own text;', four('predict genetic diseases', 1)],
    ['the module\'s printed solution keys D, but its own text contradicts D; keyed C above.', four('economically developed', 2)],
    ['the item is re-keyed to the option the section supports, "osteogenic cells";', CELLS],
    ['the note sits below the item, and its key, "osteogenic cells", is the section’s own;', CELLS],
    ['the section divides one kind of cell only, so "osteogenic cells" is now the key;', CELLS],
  ]) assert.equal(hits(clause, item), 1, clause);
});

test('the source\'s own key, and an option\'s word that is not given as the key, are allowed', () => {
  for (const clause of [
    'the Review Question on mitosis is re-keyed from the source’s "osteocytes" to a different option, because the section says osteocytes lack mitotic activity;',
    'the Review Question on which cells do not originate from osteogenic cells is re-keyed to a different option, because the section gives them another origin;',
    'the other glossary terms are Key terms bullets only: those a source Review Question keys or prints (osteoblast, osteogenic cells, lacunae);',
    'two recall items added from the glossary, osteogenic cells and lacunae;',
    'the figure is redrawn to osteogenic cells and its labels re-encoded;',
    'the source\'s printed solution keys D, a term the module never uses, and the page keys a different option;',
    'the source keys D for the item, which the section contradicts;',
    'another item is keyed to a different option from the source’s "osteogenic cells";',
    'the item is keyed to a different option from the module\'s own printed key of D;',
    'the two-answer item (keyed C, D) rebuilt as a sort-into-bins item;',
  ]) assert.equal(hits(clause), 0, clause);
  // An unquoted answer that only begins a longer phrase, and the gas NO, are no "no".
  const no = { answer: 'no', options: ['yes', 'no'] };
  assert.equal(hits('the exercises the source keys carried as items: the third option stands on every part because one part’s answer is no effect;', no), 0);
  assert.equal(hits('the exercise the source keys carried to NO and H₂;', no), 0);
  assert.equal(hits('the item is keyed no, as the subsection says;', no), 1);
});

test('every multiple choice of every book is read, with a Source note under it or not', () => {
  const clause = 'the item is re-keyed from the source’s "osteocytes" to "osteogenic cells";';
  const bare = page(clause, { ...CELLS, note: 'A paragraph.' });
  assert.equal(footerChoiceKey(bare).length, 1);
  assert.match(footerChoiceKey(bare)[0].message, /the key of the multiple choice on line 3 .*never by its answer/);
  assert.deepEqual(statedChoiceKeys(bare), [], 'the reading of the items with a note is still there to ask for');
  assert.equal(statedChoiceKeys(bare, { noted: false }).length, 1);
  const noted = page(clause, CELLS);
  assert.match(footerChoiceKey(noted)[0].message, /the key of the corrected multiple choice on line 3 .*the note under the item sends the learner here/);
  for (const book of ['life-health-sciences/biology', 'life-health-sciences/a-new-book', 'math/precalculus', 'physical-sciences/physics-1']) {
    for (const text of [bare, noted]) {
      assert.equal(lintHugo(text, `content/${book}/01-a/01-b.md`).errors.filter((e) => /the footer states/.test(e)).length, 1, book);
    }
  }
});

// The two footers of finished books that the reading found once it was run on
// every multiple choice (December 29, 2026), as they stood and as they stand.
test('a footer that gives an answer of the page in passing is refused, and its rewording passes', () => {
  const rays = { answer: 'X-rays', options: ['nuclear physics', 'radiopharmaceuticals', 'the link between radiation and cancer', 'X-rays'], note: 'A paragraph.' };
  assert.equal(hits('the CT Interactive Link Question graded as a `selfcheck` (the module\'s own definition sentence fixes its key, "X-rays"), the MRI and PET Interactive Link Questions left as prompts in their callouts;', rays), 1);
  assert.equal(hits('the CT Interactive Link Question graded as a `selfcheck` (the module\'s own definition sentence fixes its key), the MRI and PET Interactive Link Questions left as prompts in their callouts;', rays), 0);
  const verdict = { answer: 'false', options: ['true', 'false'], note: 'A paragraph.' };
  assert.equal(hits('the yes-or-no and true-or-false exercises ask only for the verdict (the exercise asking whether a concave-down function has to cross the axis, keyed “False,” is asked yes or no);', verdict), 1);
  assert.equal(hits('the yes-or-no and true-or-false exercises ask only for the verdict (the exercise asking whether a concave-down function has to cross the axis, whose printed answer is a true-or-false verdict, is asked yes or no);', verdict), 0);
});

test('the clauses of a footer keep their places, and the content lint reports the clause', () => {
  const text = page('figures re-encoded; the item is keyed to "osteogenic cells"; one box kept. Two figures added.', CELLS);
  const cut = changesClauses(text);
  assert.deepEqual(cut.map((clause) => clause.text), ['figures re-encoded;', 'the item is keyed to "osteogenic cells";', 'one box kept.', 'Two figures added.']);
  for (const clause of cut) assert.equal(text.slice(clause.index, clause.index + clause.text.length), clause.text);
  assert.deepEqual(changesClauses('No footer here.'), []);
  const errors = lintHugo(text, BIOLOGY).errors.filter((e) => /the footer states/.test(e));
  assert.equal(errors.length, 1);
  assert.match(errors[0], /states "osteogenic cells" as the key of the corrected multiple choice on line 3 \("Which one\?…"\)/);
});
