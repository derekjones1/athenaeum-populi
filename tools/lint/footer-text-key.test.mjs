import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { FOOTER_TEXT_KEY_OWED, footerTextKey, footerTextKeyHits } from './footer-text-key.mjs';
import { lintHugo } from './lints.mjs';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));
const PHYSICS = 'content/physical-sciences/physics-1/02-vectors/04-products-of-vectors.md';
const item = (params) => `{{< textin ${Object.entries({ question: 'Complete the sentence: “The quantity is called ________.”', hint: 'Reread the opening paragraph.', ...params }).map(([name, value]) => `${name}="${value}"`).join(' ')} >}}`;
const page = (changes, ...items) => `${items.join('\n\n')}\n\n---\n\n<small>This section is adapted from [University Physics Volume 1, Section 2.4: The Torque](https://openstax.org/books/university-physics-volume-1/pages/2-4-the-torque) by William Moebs and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/university-physics-volume-1). Changes: ${changes}</small>\n`;
const printed = (changes, params) => footerTextKeyHits(page(changes, item(params))).map((hit) => hit.printed);
const TORQUE = { answer: 'torque' };

test('Section 2.4\'s footer: the word the text item asks for, in a clause about an example', () => {
  const src = page('two printed values corrected in the example on the torque of a wrench, with a Source note.', item(TORQUE));
  const [hit] = footerTextKeyHits(src);
  assert.equal(hit.printed, 'torque');
  assert.equal(src.slice(hit.index, hit.index + 6), 'torque', 'the hit is where the footer prints it');
  const errors = lintHugo(src, PHYSICS).errors.filter((error) => /the footer prints/.test(error));
  assert.equal(errors.length, 1);
  assert.match(errors[0], /the footer prints "torque", which answers the textin on line 1 /);
  assert.deepEqual(printed('two printed values corrected in the example on the wrench, with a Source note.', TORQUE), [], 'as corrected');
});

test('the footer is read as the grader reads an answer: members, plurals, hyphens, capitals, spellings', () => {
  assert.deepEqual(printed('the drawing of three torques re-encoded; the example on the torque of a wrench corrected.', TORQUE), ['torques', 'torque'], 'a plural, and every place');
  assert.deepEqual(printed('the figure of the Pythagorean Theorem redrawn.', { answer: 'Pythagorean theorem' }), ['Pythagorean Theorem']);
  assert.deepEqual(printed('a clause on the moment of force added.', { ...TORQUE, accept: 'turning effect|moment of force' }), ['moment of force'], 'an accept member');
  assert.deepEqual(printed('the genetic-drift figure redrawn.', { answer: 'genetic drift' }), ['genetic-drift']);
  assert.deepEqual(printed('the renin/angiotensin drawing kept.', { answer: 'angiotensin' }), ['angiotensin']);
  assert.deepEqual(printed('the figure 225_Peptide_Bond re-kinded.', { answer: 'peptide bond' }), ['Peptide_Bond'], 'a file name is words');
  assert.deepEqual(printed('the pre-image kept.', { answer: 'preimage' }), ['pre-image'], 'a hyphen reads as nothing too');
  assert.deepEqual(printed('the caption of the figure (“**torque**,” in bold) kept.', TORQUE), ['torque'], 'markup and quotation marks aside');
  assert.deepEqual(printed('the sulphur drawing kept.', { answer: 'sulfur' }), ['sulphur']);
  assert.deepEqual(printed('the drawings of sp^3 hybrids kept.', { answer: 'sp³' }), ['sp^3'], 'a label graded by more than its spelling');
});

test('what prints no answer: part of a word, a phrase cut by punctuation, a title or an address, a lead-in', () => {
  assert.deepEqual(printed('the torquemeter kept.', TORQUE), []);
  assert.deepEqual(printed('the figure kept.', TORQUE), [], 'the source\'s section title is the page\'s own, not a disclosure');
  assert.deepEqual(printed('a link to [the next section](/physical-sciences/physics-1/torque/) added.', TORQUE), []);
  assert.deepEqual(printed('a link to [the section on torque](/physical-sciences/physics-1/next/) added.', TORQUE), ['torque'], 'a link\'s own words are read');
  for (const cut of ['the drawings of the blood; pressure in pascals.', 'units added to the drawing of blood. Pressure in pascals.', 'the drawing (of blood) pressure kept.']) {
    assert.deepEqual(printed(cut, { answer: 'blood pressure' }), [], cut);
  }
  assert.deepEqual(printed('the lead-in restated.', { answer: 'lead' }), []);
  assert.deepEqual(printed('the figure kept.', { answer: 'change' }), [], 'the footer\'s own label');
  assert.deepEqual(printed('the figure of the change kept.', { answer: 'change' }), ['change']);
  assert.deepEqual(printed('the figure kept. Changes: none.', { answer: 'change' }), ['Changes'], 'a second one is a word');
  assert.deepEqual(printed('the lead sheet redrawn.', { answer: 'lead' }), ['lead']);
});

test('what the rule leaves to another: a typed formula, a choice in words, and a page with no footer', () => {
  assert.deepEqual(printed('the drawing of NaCl kept.', { answer: 'NaCl', answerForm: 'formula' }), []);
  const choice = '{{< multiplechoice question="Which?" answer="Torque" hint="Look above." >}}\nTorque\nWork\n{{< /multiplechoice >}}';
  assert.deepEqual(footerTextKeyHits(page('the example on torque corrected.', choice)), []);
  assert.deepEqual(footerTextKeyHits(item(TORQUE)), []);
});

test('no word is exempt for being common', () => {
  for (const [answer, clause] of [['no', 'the exercises with no printed answer omitted.'], ['meters', 'the scale in meters added.'], ['two', 'its two titled boxes kept.'], ['source', 'the source’s equations typeset.']]) {
    assert.equal(printed(clause, { answer }).length, 1, answer);
  }
});

test('every book is held to the rule but the ones owed, and a book with nothing owed is on no list', () => {
  const src = page('the example on the torque of a wrench corrected.', item(TORQUE));
  for (const file of [PHYSICS, 'content/physical-sciences/physics-1/02-vectors/chapter-review.md', 'content/physical-sciences/physics-2/01-a/01-b.md', 'content/math/precalculus/01-a/01-b.md']) {
    assert.equal(footerTextKey(src, file).length, 1, file);
  }
  for (const book of ['life-health-sciences/anatomy-physiology', 'life-health-sciences/biology', 'life-health-sciences/microbiology']) {
    assert.equal(footerTextKey(src, `content/${book}/01-a/01-b.md`).length, 1, `${book} is held to the rule since December 24, 2026`);
    assert.deepEqual(footerTextKey(src, `content/${book}/01-a/01-b.md`, { [book]: 1 }), [], 'a book on the owed list is not read');
  }
  assert.deepEqual(Object.keys(FOOTER_TEXT_KEY_OWED), [], 'no book is owed');
  for (const [book, count] of Object.entries(FOOTER_TEXT_KEY_OWED)) {
    assert.deepEqual(footerTextKey(src, `content/${book}/01-a/01-b.md`), [], book);
    assert.ok(count > 0, book);
    const pages = readdirSync(path.join(ROOT, 'content', book), { recursive: true }).filter((file) => file.endsWith('.md'));
    assert.ok(pages.some((file) => footerTextKeyHits(readFileSync(path.join(ROOT, 'content', book, file), 'utf8')).length),
      `${book}: no footer prints a word item's answer any more — take the book off FOOTER_TEXT_KEY_OWED`);
  }
});
