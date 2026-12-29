import test from 'node:test';
import assert from 'node:assert/strict';
import { keyPlaceNamed, noteUnder, placesInNote, sourceKeyPlaceOfTwo } from './choice-note.mjs';
import { lintHugo } from './lints.mjs';

const places = (note, count = 4) => [...new Set(placesInNote(note, count).map(({ at }) => at + 1))];

test('an option named by its place is read, by ordinal and by letter', () => {
  for (const [note, expected] of [
    ['The source keys the first option.', [1]],
    ['The source’s option b reads “the manubriosternal joint”.', [2]],
    ['The source’s option a reads “soleus,” which could also be defended.', [1]],
    ['The source keys option (c).', [3]],
    ['The source keys option D; the page does not.', [4]],
    ['The source prints its last option twice.', [4]],
    ['The page prints a different fourth option.', [4]],
    ['The source’s second and third options are both true.', [2, 3]],
    ['The source’s options b and d are both true.', [2, 4]],
    ['The source keys the first option; the page keys a different option and replaces the second.', [1, 2]],
    ['The item is keyed C.', [3]],
    ['The source’s printed key of A is contradicted.', [1]],
  ]) assert.deepEqual(places(note), expected, note);
});

test('a word that is no place is not read as one', () => {
  for (const note of [
    'The page keys a different option, and the footer gives the reasoning.',
    'The module makes that option a second correct answer.',
    'That made it a second correct option.',
    'The answer to the last question does not fit; the choices here do.',
    'The source gives an option a reader could defend.',
    'No option but the source’s key a reader finds holds.',
    'The first sentence names an option of the second paragraph.',
  ]) assert.deepEqual(places(note), [], note);
});

test('the note read is the one directly under the item', () => {
  const page = 'ITEM\n\n*Source note:* The source keys the first option.\n';
  assert.deepEqual(noteUnder(page, 4), { index: 4, text: ' The source keys the first option.' });
  assert.equal(noteUnder('ITEM\n\nA paragraph.\n\n*Source note:* The first option.\n', 4), null);
});

// Anatomy and Physiology 9.1, as it stood until December 29, 2026, and as it stands.
test('multiplechoice: a Source note under the item does not name the place of the item\'s own key', () => {
  const item = (note) => `{{< multiplechoice question="Which is an amphiarthrosis?" answer="the first sternocostal joint" hint="h" >}}\nthe knee joint\nthe first sternocostal joint\nan intervertebral disc\na suture\n{{< /multiplechoice >}}\n\n*Source note:* ${note}\n`;
  const errors = (note, file = 'content/test.md') => lintHugo(item(note), file).errors.filter((e) => /the place of the option the item keys/.test(e));
  const drafted = 'The source’s option b reads “the manubriosternal joint”, which Section 9.3 classes as a symphysis; the page prints a different joint in that position.';
  assert.equal(errors(drafted).length, 1);
  assert.match(errors(drafted)[0], /says "option b", and that is the place/);
  for (const book of ['life-health-sciences/anatomy-physiology', 'math/precalculus', 'physical-sciences/chemistry']) {
    assert.equal(errors(drafted, `content/${book}/01-a/01-b.md`).length, 1, `${book}: on for every book`);
  }
  assert.deepEqual(errors('One source option reads “the manubriosternal joint”; the page prints a different joint in its place.'), []);
  assert.deepEqual(errors('The source keys the first option; the page keys a different option.'), [], 'the source\'s place, not the page\'s');
  assert.equal(errors('The source keys the first option; the page keys the second option.').length, 1);
  assert.equal(errors('The source keys the first option; the page is keyed B.').length, 1);
});

// Anatomy and Physiology 25.5, as it stood until December 29, 2026, and as it stands.
test('multiplechoice: under an item of two options a Source note names no place as a key', () => {
  const item = (note, options = ['true', 'false']) => `{{< multiplechoice question="Systemic blood pressure must stay above 60." answer="${options[0]}" hint="h" >}}\n${options.join('\n')}\n{{< /multiplechoice >}}\n\n*Source note:* ${note}\n`;
  const errors = (note, options) => lintHugo(item(note, options), 'content/test.md').errors.filter((e) => /the item has two options/.test(e));
  const drafted = 'The source keys the second option, which this section’s own sentences on mean arterial pressure contradict; the page keys a different option, and the footer gives the reasoning.';
  assert.equal(sourceKeyPlaceOfTwo(drafted, 2), 'second option');
  assert.equal(errors(drafted).length, 1);
  assert.match(errors(drafted)[0], /says "second option", and the item has two options/);
  assert.equal(errors('The source’s printed key of B is one that this section contradicts.').length, 1, 'a letter');
  assert.deepEqual(errors('The source’s key for this item is one that this section’s own sentences on mean arterial pressure contradict; the page keys the other option, and the footer gives the reasoning.'), []);
  assert.deepEqual(errors('The answer graded here is not the one the source prints.'), []);
  assert.deepEqual(errors('The source draws the second option with another slope.'), [], 'a place, and no word of a key');
  assert.deepEqual(errors(drafted, ['true', 'false', 'the section does not say']), [], 'of three options the source\'s place leaves two');
  assert.equal(sourceKeyPlaceOfTwo(drafted, 3), null);
});

test('the place of the source\'s key is not the place of the page\'s, and a graph item is read by its place', () => {
  const note = 'The source keys the second option, which this section contradicts; the page keys a different option.';
  assert.equal(keyPlaceNamed(note, 0, 2), null);
  assert.equal(keyPlaceNamed(note, 1, 2), 'second option');
  const spec = '{"kind":"number-line","min":0,"max":5}';
  const graph = (words) => lintHugo(`{{< multiplechoice mode="graph" question="Which graph?" answerIndex="1" hint="h" >}}\n${spec}\n===OPT===\n${spec}\n{{< /multiplechoice >}}\n\n*Source note:* ${words}\n`, 'content/test.md').errors.filter((e) => /the place of the option the item keys/.test(e)).length;
  assert.equal(graph('The source draws the second option with another slope.'), 1);
  assert.equal(graph('The source draws the first option with another slope.'), 0);
});
