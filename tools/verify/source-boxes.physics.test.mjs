/**
 * A Physics page's worked examples and titled boxes against its module's
 * titles (source-boxes.mjs, December 28, 2026): each planted defect is named
 * with what to write instead, and the sound form is quiet.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { boxFailures, exampleFailures, moduleBoxTitles, moduleExamples, pageExamples, structureFailures } from './source-boxes.mjs';

const module = (body) => `<document xmlns="http://cnx.rice.edu/cnxml" xmlns:m="http://www.w3.org/1998/Math/MathML"><content>${body}</content></document>`;
const example = (title, parts) => `<example id="${title}"><para><title>${title}</title>The question.</para>${parts.map((part) => `<para><title>${part}</title>Words.</para>`).join('')}<figure><title>A figure</title><media alt="x"/></figure></example>`;
const note = (title, cls = '') => `<note id="n"${cls ? ` class="${cls}"` : ''}><title>${title}</title><para>Words.</para></note>`;
const printed = (title, parts) => `**Example.** *${title}.* The question.\n\n${parts.map((part) => `**${part}.** Words with a **key term.**\n`).join('\n')}\n`;
const ALL = ['Strategy', 'Solution', 'Significance'];

test('an example prints the parts the source titles, in order, and no other', () => {
  const xml = module(example('A Ball', ALL) + example('A Rock', ['solution', 'Significance']));
  assert.deepEqual(moduleExamples(xml), [{ title: 'A Ball', parts: ALL }, { title: 'A Rock', parts: ['Solution', 'Significance'] }]);
  const page = (ball, rock) => `## Two examples\n\n${printed('A Ball', ball)}\n${printed('A Rock', rock)}\n{{< fillin question="q" answer="1" hint="h" >}}\n\n**Strategy.** Not an example's.\n`;
  assert.deepEqual(exampleFailures(page(ALL, ['Solution', 'Significance']), xml), []);
  assert.deepEqual(pageExamples(page(ALL, ['Solution'])).map(({ parts }) => parts), [ALL, ['Solution']]);
  // A part supplied, one left out, and two exchanged.
  for (const [ball, rock, named] of [[ALL, ALL, 'A Rock'], [['Strategy', 'Solution'], ['Solution', 'Significance'], 'A Ball'], [['Solution', 'Strategy', 'Significance'], ['Solution', 'Significance'], 'A Ball']]) {
    const found = exampleFailures(page(ball, rock), xml);
    assert.equal(found.length, 1);
    assert.match(found[0], new RegExp(`^line \\d+: the worked example “${named}” prints the parts .* an example prints the parts the source titles`));
  }
});

test('an example left out, an example of no module, and two of one title', () => {
  const xml = module(example('Final Velocity', ALL) + example('Final Velocity', ['Strategy', 'Solution']));
  assert.deepEqual(exampleFailures(printed('Final Velocity', ALL) + printed('Final Velocity', ['Strategy', 'Solution']), xml), []);
  assert.match(exampleFailures(printed('Final Velocity', ALL), xml)[0], /“Final Velocity” is not on the page/);
  assert.match(exampleFailures(printed('Final Velocity', ALL) + printed('Final Velocity', ['Strategy', 'Solution']) + printed('Mine', ALL), xml)[0], /“Mine” is none of the source's/);
});

test('titled boxes are the notes that have no class, in order and word for word', () => {
  const xml = module(note('Displacement') + note('Interactive', 'interactive') + note('Summary of Equations (constant <m:math><m:mi>a</m:mi></m:math>)'));
  assert.deepEqual(moduleBoxTitles(xml), ['Displacement', 'Summary of Equations (constant a)']);
  const box = (title) => `{{< titledbox title="${title}" >}}\nWords.\n{{< /titledbox >}}\n\n`;
  const [first, second] = [box('Displacement'), box('Summary of Equations (constant $a$)')];
  assert.deepEqual(boxFailures(first + second, xml), []);
  assert.match(boxFailures(second + first, xml)[0], /line 1: the titled box “Summary of Equations \(constant a\)” stands where the module's titled box 1 is “Displacement”/);
  assert.match(boxFailures(first, xml)[0], /the page ends its titled boxes where the module's titled box 2 is/);
  assert.match(boxFailures(first + box('Summary of the Equations (constant $a$)') , xml)[0], /line 5: the titled box “Summary of the Equations/);
  assert.match(boxFailures(first + second + box('Mine'), xml)[0], /where the module boxes no further titled law or definition/);
});

test('only a section page of Physics is read', () => {
  const xml = module(note('Displacement'));
  const failures = (section) => structureFailures(section, 'No box.', xml).length;
  assert.equal(failures({ localPath: 'content/physical-sciences/physics-1/03-motion/01-position.md' }), 1);
  assert.equal(failures({ localPath: 'content/physical-sciences/physics-1/03-motion/chapter-review.md', sourceChapter: '3' }), 0);
  assert.equal(failures({ localPath: 'content/physical-sciences/chemistry/01-essential-ideas/01-a.md' }), 0);
});
