import test from 'node:test';
import assert from 'node:assert/strict';
import { choiceKeysPrinted, footerOf, placeOf, report, rewordingFaults } from './footer-text-key-report.mjs';

const item = (kind, params = '') => `{{< ${kind} question="Complete: the ________." hint="Reread the opening." ${params} >}}${kind === 'textin' ? '' : `\nOne\nTwo\n{{< /${kind} >}}`}`;
const footer = (changes) => `<small>This section is adapted from [A Book, Section 1.1: A Title](https://openstax.org/books/a-book/pages/1-1-a-title) by An Author and OpenStax. Changes: ${changes}</small>\n`;
const page = (changes) => [
  '## Body',
  item('textin', 'answer="helicase"'),
  '## Practice',
  '### Describe the envelope',
  item('multiplechoice', 'answer="One"'),
  item('textin', 'answer="nuclear envelope" accept="nuclear membrane"'),
  '### List the contents',
  item('textin', 'answer="nucleoplasm"'),
  item('selfcheck'),
  item('textin', 'answer="phosphate"'),
  '---',
  footer(changes),
].join('\n\n');

const OLD = 'figures re-encoded; three recall items (nuclear envelope, with "nuclear membrane" accepted, nucleoplasm, and phosphate) added; helicase is keyed by the body item.';
const NEW = 'figures re-encoded; three recall items (the second item under the first Practice heading, with the objective\'s wording also accepted, and the first and third items under the second) added; the body item\'s term is not asked again.';

test('an item\'s place is counted from the page: its heading among its section\'s, and its position under it', () => {
  const text = page(OLD);
  const at = (answer) => placeOf(text, text.indexOf(`{{< textin question="Complete: the ________." hint="Reread the opening." answer="${answer}"`));
  assert.match(at('nuclear envelope').phrase, /^item 2 of 2 under the first of 2 headings of "Practice" \("Describe the envelope"\); text item 1 of 1 there$/);
  assert.match(at('phosphate').phrase, /^item 3 of 3 under the second of 2 headings of "Practice" \("List the contents"\); text item 2 of 2 there$/);
  assert.match(at('helicase').phrase, /^item 1 of 1 in "Body", under no sub-heading; text item 1 of 1 there$/);
});

test('the report lists every run of the footer by its item, with the words around it', () => {
  const items = report(page(OLD));
  assert.deepEqual(items.map((entry) => [entry.answer, entry.runs.map((run) => run.printed)]), [
    ['helicase', ['helicase']],
    ['nuclear envelope', ['nuclear envelope', 'nuclear membrane']],
    ['nucleoplasm', ['nucleoplasm']],
    ['phosphate', ['phosphate']],
  ]);
  assert.match(items[1].runs[0].context, /three recall items ⟦\(nuclear envelope/);
  assert.deepEqual(report(page(NEW)), []);
});

test('a rewording changes the Changes: clause and nothing else, and leaves no answer printed', () => {
  assert.deepEqual(rewordingFaults(page(OLD), page(NEW)), []);
  assert.deepEqual(rewordingFaults(page(OLD), page(OLD)), ['the footer was not reworded']);
  assert.deepEqual(rewordingFaults(page(NEW), page(NEW)), [], 'a page with nothing owed');
  assert.deepEqual(rewordingFaults('no footer', 'no footer'), []);
  assert.deepEqual(rewordingFaults(page(OLD), page(NEW).replace('answer="phosphate"', 'answer="phosphates"')), ['the page differs above its footer']);
  assert.deepEqual(rewordingFaults(page(OLD), `${page(NEW)}\nA line.\n`), ['the page differs below its footer']);
  assert.deepEqual(rewordingFaults(page(OLD), page(NEW).replace('by An Author', 'by Another')), ['the footer differs before its "Changes:" clause']);
  assert.deepEqual(rewordingFaults(page(OLD), page(NEW.replace('figures re-encoded', 'the phosphate figure re-encoded'))), ['the footer still prints "phosphate"']);
  assert.equal(footerOf(page(NEW)).body.startsWith('This section is adapted'), true);
});

test('the multiple-choice keys in words that a footer prints are listed, whole words only', () => {
  const text = (changes) => `{{< multiplechoice question="Which?" answer="Paresis." hint="Look above." >}}\nparesis\nplegia\n{{< /multiplechoice >}}\n\n${footer(changes)}`;
  const [hit] = choiceKeysPrinted(text('paresis, which the third Review Question keys, is a bullet only.'));
  assert.equal(hit.answer, 'Paresis');
  assert.match(hit.context, /⟦paresis⟧, which the third/);
  assert.deepEqual(choiceKeysPrinted(text('hemiparesis is a bullet only.')), []);
  assert.deepEqual(choiceKeysPrinted(text('the third item is a bullet only.')), []);
});
