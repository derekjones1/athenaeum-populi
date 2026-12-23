import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { SOURCE_NOTE_FORM_EXEMPT, SOURCE_NOTE_KEY_PENDING, sourceNoteFormHits, sourceNoteFormInScope } from './source-note-form.mjs';
import { lintLeaks } from './lints-leaks.mjs';

const CH6 = 'content/math/calculus-volume-3/06-vector-calculus/03-conservative-vector-fields.md';
const CHEM = 'content/physical-sciences/chemistry/03-composition-of-substances-and-solutions/03-molarity.md';
const NEW = 'content/math/some-new-book/01-a/01-b.md';
const SENTENCE = 'the source prints a minus sign here.';
const page = (note) => `Body text.\n\n${note}\n\nMore text.\n`;
const formErrors = (src, file = CH6) => lintLeaks(src, file).errors.filter((e) => /not in the book's form/.test(e));

const WRONG = [
  `*Source note: ${SENTENCE}*`,
  `_Source note: ${SENTENCE}_`,
  `_Source note:_ ${SENTENCE}`,
  `**Source note:** ${SENTENCE}`,
  `**Source note.** ${SENTENCE}`,
  `***Source note:*** ${SENTENCE}`,
  `Source note: ${SENTENCE}`,
  `source note: ${SENTENCE}`,
  `*Source Note:* ${SENTENCE}`,
  `*source note:* ${SENTENCE}`,
  `*Source note*: ${SENTENCE}`,
  `*Source note.* ${SENTENCE}`,
  `*Source note* ${SENTENCE}`,
  `*Source notes:* ${SENTENCE}`,
  `*Source-note:* ${SENTENCE}`,
  `*(Source note: ${SENTENCE})*`,
  `(Source note: ${SENTENCE})`,
  `<em>Source note:</em> ${SENTENCE}`,
  `*Source note:*${SENTENCE}`,
  `> *Source note: ${SENTENCE}*`,
  `- *Source note: ${SENTENCE}*`,
  `  *Source note: ${SENTENCE}*`,
];

test('a line that starts a Source note in another form is an error that shows the right one', () => {
  for (const note of WRONG) {
    const errors = formErrors(page(note));
    assert.equal(errors.length, 1, note);
    assert.match(errors[0], /^L3: .*`\*Source note:\* The …`/, note);
  }
  assert.equal(sourceNoteFormHits(`${WRONG[0]}\n\n${WRONG[3]}\n`).length, 2, 'each note');
});

test("the book's form passes, in a quote, a list, or an indent too", () => {
  for (const lead of ['', '> ', '- ', '1. ', '  ']) {
    assert.deepEqual(formErrors(page(`${lead}*Source note:* The source prints *E. coli* here.`)), [], lead);
  }
});

test('a Source note that starts inside a line is an error in every form, the right one too', () => {
  const marked = WRONG.filter((form) => /^[*_(<]/.test(form) && !form.startsWith('*Source note* '));
  for (const note of [...marked, `Source note: ${SENTENCE}`, '*Source note:* The source prints a minus sign.']) {
    const src = page(`The matrix has no inverse. ${note}`);
    const errors = formErrors(src);
    assert.equal(errors.length, 1, note);
    assert.match(errors[0], /^L3: .*starts inside a line/, note);
    assert.equal(sourceNoteFormHits(src)[0].index, src.indexOf(note), note);
    assert.deepEqual(formErrors(src, 'content/life-health-sciences/biology/01-a/01-b.md'), [], 'exempt shelf');
  }
  assert.equal(formErrors(page(`3. The matrix has none. *(Source note: ${SENTENCE})*`)).length, 1, 'in a list item');
  assert.deepEqual(formErrors(page('3. The matrix has none.\n\n   *Source note:* The source prints a minus sign.')), [], 'its own paragraph in a list item');
  assert.equal(formErrors(page('*Source note:* The first. *Source note:* The second.')).length, 1, 'a second note on the line');
});

test('"source note" in prose, a footer, a comment, or code is not flagged', () => {
  for (const text of [
    'The correction has a source note: it stands under the figure.',
    'Source notes are set under the item they belong to.',
    'Each correction is disclosed, and the\nsource note: a line of its own, says which.',
    'A reader finds the *source note* under the figure.',
    'The limit is corrected (source note) and so is the key (see the Source note).',
    'The table has one source note: it is about the second row.',
    '<small>Changes: one limit is corrected, with a\nSource note: the source prints the other.</small>',
    '<!--\nSource note: ask the parent.\n-->',
    '```\n*Source note: an example*\n```',
  ]) {
    assert.deepEqual(formErrors(page(text)), [], text);
  }
});

test('the form is an error on every page outside the exempt list', () => {
  for (const file of [CH6, CHEM, NEW, 'content/math/calculus-volume-3/knowledge-check-05-06.md', `/Users/x/repo/${CH6}`]) {
    assert.equal(formErrors(page(WRONG[0]), file).length, 1, file);
  }
  const root = fileURLToPath(new URL('../../content/', import.meta.url));
  for (const prefix of SOURCE_NOTE_FORM_EXEMPT) {
    assert.equal(sourceNoteFormInScope(`content/${prefix}01-x.md`), false, prefix);
    assert.ok(existsSync(root + prefix), `${prefix} names a directory`);
  }
});

test('a note in another form is still read for a printed key, on exempt books too', () => {
  const fill = '{{< fillin\n  question="Find the time."\n  answer="17.5"\n  hint="Reread the example."\n>}}';
  const keyErrors = (note, file) => lintLeaks(`## Practice\n\n### Integrate\n\n${fill}\n\n${note}\n`, file).errors
    .filter((e) => /a Source note prints "17\.5"/.test(e));
  const forms = [...WRONG, `*Source note:* ${SENTENCE}`].map((note) => note.replace(SENTENCE, 'the source prints 17.5 seconds.'));
  for (const note of forms) {
    for (const file of [CH6, 'content/math/calculus-volume-1/05-integration/04-x.md']) assert.equal(keyErrors(note, file).length, 1, `${file}: ${note}`);
    assert.equal(keyErrors(note.replace('17.5', '17.55'), CH6).length, 0, note);
  }
  for (const note of forms.filter((form) => /^[*_(<S]/.test(form))) {
    assert.equal(keyErrors(`The answer is checked. ${note}`, CH6).length, 1, `inside a line: ${note}`);
  }
  for (const path of SOURCE_NOTE_KEY_PENDING) {
    assert.equal(keyErrors('*Source note: the source prints 17.5 seconds.*', `content/${path}`).length, 0, path);
    assert.equal(keyErrors('*Source note:* The source prints 17.5 seconds.', `content/${path}`).length, 1, `${path}: the right form is read`);
  }
  assert.equal(keyErrors('A source note may say 17.5 seconds.', CH6).length, 0, 'prose');
});
