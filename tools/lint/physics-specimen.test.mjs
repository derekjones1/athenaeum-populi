/**
 * One sound Physics page and the defects the gates must catch on it.
 *
 * tools/fixtures/physics-specimen.md is a page in the forms
 * docs/subjects/physics.md gives for University Physics Volume 1 — vectors
 * in the prose, a measured vector keyed in angle brackets, a magnitude and a
 * direction asked separately, a symbolic answer, a choice between the
 * stem's own two words — cut from Section 2.1 on December 23, 2026, before
 * the book had a page, with the first titled box of the book, Section 2.4's. It is read through the two lints `npm run lint`
 * runs, as the pilot's pages will be. Sound, it reports only that it is too
 * short for the practice floor; each defect planted in it is reported.
 *
 * This is the test that a gate turned on for Physics stays on and stays
 * quiet on sound physics: a rule that begins to refuse `$\sum F_x = 0$` or
 * "12 N·m to the left" fails here, and so does one that stops reading the
 * book.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { lintHugo } from './lints.mjs';
import { lintLeaks } from './lints-leaks.mjs';
import { loadPracticeIndexForBook } from '../lib/practice-index.mjs';

const PAGE = 'content/physical-sciences/physics-1/02-vectors/01-scalars-and-vectors.md';
const specimen = readFileSync(fileURLToPath(new URL('../fixtures/physics-specimen.md', import.meta.url)), 'utf8');
const lint = (src) => [
  ...lintHugo(src, PAGE, { loadPracticeIndex: loadPracticeIndexForBook }).errors,
  ...lintLeaks(src, PAGE).errors,
];
// The specimen is a cut, not a section: two objectives, three practice items.
const floor = (error) => /at least \d+ are required/.test(error);

test('the sound Physics specimen reports nothing but its own shortness', () => {
  assert.deepEqual(lint(specimen).filter((error) => !floor(error)), []);
  assert.equal(lint(specimen).filter(floor).length, 2, 'and the practice floor reads the page');
});

const TITLED_BOX = /\{\{< titledbox[\s\S]*?\{\{< \/titledbox >\}\}/.exec(specimen)[0];
const DEFECTS = [
  ['a measured vector keyed in i, j', 'answer="\\langle -5.0,-3.0\\rangle"', 'answer="-5.0\\mathbf{i}-3.0\\mathbf{j}"', /`sig-figs` grades ONE nonzero number/],
  ['a zero component written with a decimal', 'answer="\\langle -5.0,-3.0\\rangle"', 'answer="\\langle -5.0,0.0\\rangle"', /zero component .* bare `0`/],
  ['a closing whose unit is not the display\'s', 'Enter the magnitude in meters."', 'Enter the magnitude in centimeters."', /the closing asks for the answer in cm/],
  ['a Greek letter outside math in a stem', 'Enter the angle in degrees, measured north of east."', 'Find θ. Enter the angle in degrees, measured north of east."', /unicode math character "θ"/],
  ['a description that names another book', 'Physics Volume 1, Section 2.1.', 'Chemistry 2e, Section 2.1.', /does not end "— adapted from OpenStax University Physics Volume 1, Section 2\.1\."/],
  ['a hint that does the arithmetic', 'hint="The two legs are perpendicular, so the displacement is the hypotenuse of a right triangle."', 'hint="Square 12.0 and 28.4, add them, and take the square root."', /does the item/],
  ['a value and its unit inside inline math', 'has magnitude 4.9 N', 'has magnitude $F = 4.9\\ \\text{N}$', /sets a symbol's value and unit inside inline math/],
  ['punctuation inside inline math', 'by $D$ or', 'by $D,$ or', /ends with its sentence's punctuation/],
  ['a self-check with no checkpoints', '===CHECKS===\nnames a vector quantity\nstates its magnitude, its unit, and its direction\n', '', /requires rubric checkpoints/],
  ['a Practice heading that keeps the objective\'s period', '### Describe the difference between vector and scalar quantities', '### Describe the difference between vector and scalar quantities.', /ends with a period/],
  ['a footer with another license', '[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)', '[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)', /this page's book is licensed under \[CC BY-NC-SA 4\.0\]/],
  ['a boxed equation set in an info callout', '{{< equationbox >}}\n$$\\vec{\\mathbf{B}} = \\alpha\\vec{\\mathbf{A}}$$\n{{< /equationbox >}}', '{{< callout type="info" >}}\n$$\\vec{\\mathbf{B}} = \\alpha\\vec{\\mathbf{A}}$$\n{{< /callout >}}', /a boxed equation is `\{\{< equationbox >\}\}`/],
  ['a sentence inside an equation box', '$$\\vec{\\mathbf{B}} = \\alpha\\vec{\\mathbf{A}}$$\n{{< /equationbox >}}', 'Scalar multiplication:\n\n$$\\vec{\\mathbf{B}} = \\alpha\\vec{\\mathbf{A}}$$\n{{< /equationbox >}}', /equationbox holds the display equation the source boxes/],
  ['a boxed law with no title', '{{< titledbox title="Scalar Product (Dot Product)" >}}', '{{< titledbox >}}', /titledbox: missing non-empty `title`/],
  ['an Interactive box set as a titled box', '{{< titledbox title="Scalar Product (Dot Product)" >}}', '{{< titledbox title="Interactive" >}}', /is no law or definition/],
  ['a boxed law set in an info callout', TITLED_BOX, TITLED_BOX.replace('{{< titledbox title="Scalar Product (Dot Product)" >}}', () => '{{< callout type="info" >}}\n**Scalar Product (Dot Product)**\n').replace('{{< /titledbox >}}', () => '{{< /callout >}}'), /the callout titled "Scalar Product \(Dot Product\)" is a boxed law or definition/],
  ['a footer that leaves out the titled box', 'its titled box kept as a box with its title; ', '', /the page has 1 `titledbox` and the footer does not say so/],
  ['a footer that miscounts the boxed equations', 'its boxed equation kept in a box;', 'its two boxed equations kept in boxes;', /the page has 1 `equationbox` and the footer does not say so/],
  ['a key term set as a definition list', '- **scalar quantity** — quantity that', '**scalar quantity**\n: quantity that', /Key terms: .* is no entry of the list/],
];

for (const [name, sound, defect, message] of DEFECTS) {
  test(`planted in the specimen, ${name} is reported`, () => {
    assert.ok(specimen.includes(sound), 'the specimen still holds the sound text');
    // A function, since `$$` in a replacement string is one `$`: a planted
    // display would arrive as inline math.
    const errors = lint(specimen.replace(sound, () => defect)).filter((error) => !floor(error));
    assert.ok(errors.some((error) => message.test(error)), `${name}: ${JSON.stringify(errors).slice(0, 600)}`);
  });
}
