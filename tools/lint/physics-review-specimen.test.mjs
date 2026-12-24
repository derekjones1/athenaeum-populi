/**
 * One sound Chapter Review page and the defects the gates must catch on it.
 *
 * tools/fixtures/physics-review-specimen.md is a page in the form
 * docs/subjects/physics.md gives ("The Chapter Review page"): Chapter 2's
 * whole Key equations table and four of its eleven keyed chapter-level
 * exercises, written December 24, 2026, before the book had such a page. It
 * is read through the two lints `npm run lint` runs, as a page in content/
 * is, and its math is rendered. Sound, it reports nothing; each defect
 * planted in it is reported. It is never copied into content/.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { lintHugo } from './lints.mjs';
import { lintLeaks } from './lints-leaks.mjs';
import { mathSpans } from '../lib/content.mjs';
import { renderMath } from '../lib/katex.mjs';
import { loadPracticeIndexForBook } from '../lib/practice-index.mjs';

const PAGE = 'content/physical-sciences/physics-1/02-vectors/chapter-review.md';
const specimen = readFileSync(fileURLToPath(new URL('../fixtures/physics-review-specimen.md', import.meta.url)), 'utf8');
const lint = (src) => [
  ...lintHugo(src, PAGE, { loadPracticeIndex: loadPracticeIndexForBook }).errors,
  ...lintLeaks(src, PAGE).errors,
];

test('the sound Chapter Review specimen reports nothing, and its math renders', () => {
  assert.deepEqual(lint(specimen), []);
  const spans = [...mathSpans(specimen)];
  assert.ok(spans.length >= 31);
  assert.equal((specimen.match(/^\| (?!Name)/gm) ?? []).length, 31, 'the chapter\'s 31 key equations');
  for (const row of specimen.match(/\$\$?[^$]+\$\$?/g)) assert.doesNotThrow(() => renderMath(row.replace(/^\$+|\$+$/g, ''), false), row);
});

const FIRST_CLOSING = 'Enter the distance south in kilometers."';
const DEFECTS = [
  ['a title with the chapter\'s name', 'title: Chapter 2 Review', 'title: Vectors Review', /the title is "Vectors Review"/],
  ['another chapter\'s number', 'source_review: "2"', 'source_review: "3"', /needs `source_review: "2"`/],
  ['a section\'s frontmatter key', 'source_review: "2"', 'source_review: "2"\nsource_section: "2.5"', /declares `source_section`/],
  ['a description that names a section', 'Volume 1,\n  Chapter 2.', 'Volume 1,\n  Section 2.4.', /does not end "— adapted from OpenStax University Physics Volume 1, Chapter 2\."/],
  ['a lead paragraph in other words', 'the problems the book sets on the chapter as a whole', 'its problems', /one paragraph, word for word/],
  ['a Summary', '## Additional problems', '## Summary\n\nVectors add.\n\n## Additional problems', /`## Summary` is no heading of a Chapter Review page/],
  ['the source\'s capitals in a heading', '## Challenge problems', '## Challenge Problems', /`## Challenge Problems` is no heading/],
  ['an objective group', '## Additional problems\n', '## Additional problems\n\n### Resolve a vector\n', /headings only/],
  ['an objectives callout', '## Key equations', '{{< callout type="info" >}}\nVectors.\n{{< /callout >}}\n\n## Key equations', /no objectives callout/],
  ['another table header', '| Name | Equation |', '| Quantity | Equation |', /table's header is/],
  ['an equation cell with no math', '| $A_z = z_e - z_b$ |', '| A = z |', /its equation cell is not one inline formula/],
  ['a bar that ends a cell', '$B = \\vert\\alpha\\vert A$', '$B = |\\alpha| A$', /has 4 cells, not 2/],
  ['an item above the problem headings', '## Key equations', '{{< selfcheck question="What is a vector?" hint="Recall the definition." >}}\nA quantity with a direction.\n===CHECKS===\nnames magnitude and direction\n{{< /selfcheck >}}\n\n## Key equations', /stands under neither/],
  ['a missing hint', /\n {2}hint="The speed is the magnitude of the velocity vector\."/, '', /hint/],
  ['a measured key with no last digit declared', 'answerForm="sig-figs:3 last-digit:0"\n  answerDisplay="$22.2', 'answerForm="sig-figs:3"\n  answerDisplay="$22.2', /declares exactly one `sig-figs:<n>` and one `last-digit:<k>`/],
  ['a closing whose unit is not the display\'s', FIRST_CLOSING, 'Enter the distance south in meters."', /the closing asks for the answer in m/],
  ['a hint that does the arithmetic', 'hint="The speed is the magnitude of the velocity vector."', 'hint="Square 18.0 and 13.0, add them, and take the square root."', /does the item/],
  ['a degree sign outside math in a stem', 'in the direction $35.0^\\circ$ south', 'in the direction 35.0° south', /°|degree/],
  ['a typing line with no vector item', '## Challenge problems\n', '## Challenge problems\n\n*To enter a vector, type it with the unit vectors, as in 3i-4j, or list its components between < and >, as in <3,-4>. No hats are needed.*\n', /stands on a page with no vector item/],
  ['a footer that opens as a section\'s', '<small>This chapter review is adapted from [University Physics Volume 1, Chapter 2: Vectors]', '<small>This section is adapted from [University Physics Volume 1, Section 2.4: Vectors]', /the footer opens "This chapter review is adapted from/],
  ['a footer with another chapter\'s name', 'Chapter 2: Vectors]', 'Chapter 2: Motion]', /the chapter is "Vectors"/],
  ['a footer that links the source\'s section', '/pages/2-key-equations', '/pages/2-summary', /the footer opens/],
  ['a footer silent on the added sentences', ', with a sentence added after each stem naming what to enter', '', /sentence/],
  ['a footer with another license', '[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)', '[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)', /licensed under \[CC BY-NC-SA 4\.0\]/],
  ['no footer', /<small>[\s\S]*<\/small>\n/, '', /footer/],
];
for (const [name, sound, defect, message] of DEFECTS) {
  test(`a planted defect is reported: ${name}`, () => {
    // Through a function: `$$` and `$&` in a replacement string are not literal.
    const broken = specimen.replace(sound, () => defect);
    assert.notEqual(broken, specimen, 'the defect is planted');
    assert.ok(lint(broken).some((error) => message.test(error)), `no error matched ${message}; got:\n${lint(broken).join('\n') || '(none)'}`);
  });
}
