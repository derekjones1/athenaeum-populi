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
  ['a footer that leaves out the typing line', ', and a line on how to type a vector above the first item that asks for one', '', /its footer does not list it/],
  ['a law named in a hint without its article', 'hint="Ask whether a temperature points anywhere."', 'hint="Write conservation of energy for it."', /names a conservation law without its article/],
  ['a footer that calls the source by the library\'s name', '[University Physics Volume 1, Section 2.1', '[Physics 1, Section 2.1', /the attribution calls the source "Physics 1"/],
  ['a product that does not come to its result', '{{< equationbox >}}\n', 'So $$d = (3.0\\ \\text{m/s})(2.0\\ \\text{s}) = 5.0\\ \\text{m}$$\n\n{{< equationbox >}}\n', /does not come to/],
  ['a footer that leaves out the titled box', 'its titled box kept as a box with its title; ', '', /the page has 1 `titledbox` and the footer does not say so/],
  ['a footer that miscounts the boxed equations', 'its boxed equation kept in a box;', 'its two boxed equations kept in boxes;', /the page has 1 `equationbox` and the footer does not say so/],
  ['a vector key with an allowance', 'answer="\\langle -5.0,-3.0\\rangle"\n  answerForm="sig-figs:2 last-digit:0"', 'answer="\\langle -5.0,-3.0\\rangle"\n  answerForm="sig-figs:2 last-digit:1"', /"last-digit:1" on a vector loosens every component/],
  ['a bracketed product with no braces', 'Find the displacement. Enter', 'It is also $(\\vec{\\mathbf{A}} \\times \\vec{\\mathbf{B}}) \\cdot \\vec{\\mathbf{C}}$. Find the displacement. Enter', /can break at the end of a line/],
  ['a key term set as a definition list','- **scalar quantity** — quantity that', '**scalar quantity**\n: quantity that', /Key terms: .* is no entry of the list/],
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

/* ---- sound physics that rules misread (Chapter 5, December 27, 2026) ------ */

/** The errors, of the rules read here, that a passage set before the specimen's Key terms adds to it. */
const added = (passage) => lint(specimen.replace('## Key terms', () => `${passage}\n\n## Key terms`))
  .filter((error) => /asks for a ratio|degree as math|in one math span|unicode math character|prints the answer|the choice's question drops|its hint and the hint/.test(error));
const field = (question, answer, form) => `{{< fillin\n  question="${question}"\n  answer="${answer}"\n  answerForm="${form}"\n  answerDisplay="$${answer}$"\n  hint="Read the figure."\n>}}`;
const choice = (question, answer, options) => `{{< multiplechoice\n  question="${question}"\n  answer="${answer}"\n  hint="One hint."\n>}}\n${options.join('\n')}\n{{< /multiplechoice >}}`;

test('5.4 and 7.2: a measured ratio is a measured number, an exact one a count, and a ratio with no form is still asked for one', () => {
  const ratio = (answer, form, closing = 'Enter the ratio of this force to his weight.') => added(field(`A sled exerts a force of 3680 N on a passenger who weighs 735 N. ${closing}`, answer, form)).length;
  assert.equal(ratio('5.00', 'sig-figs:3 last-digit:0'), 0);
  assert.equal(ratio('2', 'whole-number', 'Enter the ratio of the kinetic energy of the first particle to the kinetic energy of the second particle.'), 0);
  assert.equal(ratio('5', ''), 1);
  assert.equal(ratio('5', 'whole-number', 'Write the percent as a ratio.'), 1);
  assert.equal(ratio('0.20', 'sig-figs:2 last-digit:0', 'Write the percent as a ratio.'), 1);
});

test('"Decided", 2: a symbol given an angle takes the plain sign in running text, and keeps the math in a question string', () => {
  assert.deepEqual(added('The rope makes an angle $\\theta$ = 5° with the horizontal, and $\\theta_1$ = −30.5° here.'), []);
  assert.match(added('The rope makes an angle $\\theta$ = $5^\\circ$ with the horizontal.').join(), /body prose keeps the plain sign: `\$\\theta\$ = 5°`/);
  assert.match(added('The rope makes an angle $\\theta = 5^\\circ$ with the horizontal.').join(), /are prose: `\$\\theta\$ = 5°`/);
  const asked = (angle) => added(field(`Determine the tension when ${angle}. Enter the tension in newtons.`, '1.5', 'sig-figs:2 last-digit:0'));
  assert.deepEqual(asked('$\\theta$ = $5^\\circ$'), []);
  assert.match(asked('$\\theta = 5^\\circ$').join(), /are prose: `\$\\theta\$ = \$5\^\\circ\$`/, 'the writing the next rule takes');
  assert.match(asked('$\\theta$ = 5°').join(), /unicode math character "°"/);
});

test('5.6: an alt states the labels its figure prints, though the choice below is among them, and never the keyed one alone', () => {
  const pulleys = (alt, options = ['Pulley 1', 'Pulley 2', 'Pulley 3', 'Pulley 4', 'Pulley 5'], answer = 'Pulley 4') => added(
    `{{< mediafigure src="physics-1/CNX_UPhysics_02_01_vector" kind="diagram" alt="${alt}" >}}\n{{< /mediafigure >}}\n\n${choice('Which pulley in the figure above is used to calculate the force exerted on the foot?', answer, options)}`).length;
  assert.equal(pulleys('The rope goes from pulley 3 down to pulley 4, level with the foot.'), 0);
  assert.equal(pulleys('The rope goes down to pulley 4, level with the foot.'), 1);
  assert.equal(pulleys('The rope goes from the fixed pulley to the foot pulley.', ['the fixed pulley', 'the foot pulley'], 'the foot pulley'), 1, 'a description is no label');
});

test('5.3: a closing "Explain your answer." is the self-check\'s alone; any other sentence of the stem stays in the choice', () => {
  const pair = (ours, theirs) => added(`${choice(ours, 'no', ['yes', 'no'])}\n\n{{< selfcheck question="${theirs}" hint="One hint." >}}\nNo. The object would hang motionless in the air.\n===CHECKS===\nthe object would hang motionless in the air\n{{< /selfcheck >}}`);
  const stem = 'A rock is thrown straight up. Is the force on it zero at the top?';
  assert.deepEqual(pair(stem, `${stem} Explain your answer.`), []);
  assert.deepEqual(pair(stem, `${stem} Give the reason for your answer.`), []);
  assert.match(pair('A rock is thrown straight up. Is the force on it zero?', 'A rock is thrown straight up. Explain your answer. Is the force on it zero?').join(), /the choice's question drops "Explain your answer\."/);
});
