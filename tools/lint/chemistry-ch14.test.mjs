// The lints of Chemistry 2e chapter 14 (chemistry-ch14.mjs), and the lints
// that read `decimal-places:<n>` beside `sig-figs:<n>`.
import test from 'node:test';
import assert from 'node:assert/strict';
import { CH14_LINTS, CH14_LINTS_ON, LOGARITHM_CLOSING, logarithmBySigFigs } from './chemistry-ch14.mjs';
import { footerKeySpellings, lintLeaks } from './lints-leaks.mjs';
import { lintHugo as lintContent } from './lints.mjs';

const CHEM = 'content/physical-sciences/chemistry/14-acid-base-equilibria/02-ph-and-poh.md';
const fillin = (question, answer, form) => `{{< fillin\n  question="${question}"\n  answer="${answer}"\n  answerForm="${form}"\n  answerDisplay="$${answer}$"\n  hint="Use the definition of pH."\n>}}\n`;
const item = (question, answer, form) => ({ kind: 'fillin', index: 0, params: { question, answer, answerForm: form } });
const STEM = 'Calculate the pH and the pOH of the following solution at 25 °C, for which the substance ionizes completely: 0.000259 *M* HClO₄.';

test('a logarithm asked by sig-figs is refused; by decimal-places it is not', () => {
  assert.equal(logarithmBySigFigs('', [item(`${STEM} Enter the pH.`, '3.587', 'sig-figs:4 last-digit:0')]).length, 1, 'the pH');
  assert.equal(logarithmBySigFigs('', [item(`${STEM} Enter the pOH.`, '10.413', 'sig-figs:5 last-digit:0')]).length, 1, 'the pOH');
  assert.equal(logarithmBySigFigs('', [item('… Enter the $pK_a$.', '4.74', 'sig-figs:3 last-digit:0')]).length, 1, 'a pK in math');
  assert.match(logarithmBySigFigs('', [item(`${STEM} Enter the pH.`, '3.587', 'sig-figs:4 last-digit:0')])[0].message, /declare `decimal-places:<n> last-digit:<k>`/);
  assert.deepEqual(logarithmBySigFigs('', [
    item(`${STEM} Enter the pH.`, '3.587', 'decimal-places:3 last-digit:0'),
    item('What are the hydronium and hydroxide ion concentrations in a solution whose pH is 6.52? Enter the hydronium ion concentration in mol/L.', '3.0\\times10^{-7}', 'sig-figs:2 last-digit:0'),
    item('Enter the pressure in pascals.', '101', 'sig-figs:3 last-digit:0'),
  ]), [], 'a logarithm by its token, a concentration from a pH, a word beginning with p');
  for (const closing of ['Enter the pH.', 'Enter the pOH of the solution.', 'Enter the pKa.', 'Enter the $pK_b$.']) assert.ok(LOGARITHM_CLOSING.test(closing), closing);
  for (const closing of ['Enter the pressure.', 'Enter the phase.', 'Enter the pHase.']) assert.ok(!LOGARITHM_CLOSING.test(closing), closing);
  assert.deepEqual(Object.keys(CH14_LINTS), ['logarithm-by-sig-figs']);
  assert.ok(CH14_LINTS_ON.includes('logarithm-by-sig-figs'), 'on: silent on the book');
});

test('the lint runs on a Chemistry page through lintLeaks', () => {
  const bad = lintLeaks(fillin(`${STEM} Enter the pH.`, '3.587', 'sig-figs:4 last-digit:0'), CHEM).errors;
  assert.ok(bad.some((e) => /closing asks for a logarithm/.test(e)), bad.join('\n'));
  const good = lintLeaks(fillin(`${STEM} Enter the pH.`, '3.587', 'decimal-places:3 last-digit:0'), CHEM).errors;
  assert.ok(!good.some((e) => /closing asks for a logarithm/.test(e)), good.join('\n'));
});

test('the pair lint reads decimal-places through measuredKeyProblem', () => {
  const errors = (form, answer = '3.587') => lintContent(fillin(`${STEM} Enter the pH.`, answer, form), CHEM).errors;
  assert.ok(!errors('decimal-places:3 last-digit:0').some((e) => /decimal-places/.test(e)), 'a sound item');
  assert.ok(errors('decimal-places:3').some((e) => /exactly one `decimal-places:<n>` and one `last-digit:<k>`/.test(e)), 'no allowance');
  assert.ok(errors('decimal-places:2 last-digit:0').some((e) => /exactly 2 digits after the point/.test(e)), 'a key not written to its places');
  assert.ok(errors('decimal-places:3 last-digit:0 sig-figs:4').some((e) => /never both/.test(e)), 'both counts');
  assert.ok(errors('decimal-places:9 last-digit:0').some((e) => /name no form/.test(e)), 'seven places and more are no form');
});

test('a logarithm key is a footer spelling at any count', () => {
  const spell = (answer, form) => footerKeySpellings({ kind: 'fillin', params: { answer, answerForm: form, answerDisplay: `$${answer}$` } }).map((s) => s.text);
  assert.deepEqual(spell('0.68', 'decimal-places:2 last-digit:0'), ['0.68']);
  assert.deepEqual(spell('0.68', 'sig-figs:2 last-digit:0'), [], 'a two-figure measured key is not, as before');
  assert.deepEqual(spell('-0.40', 'decimal-places:2 last-digit:0'), ['0.40']);
});

test('the standing figures note beside a decimal-places key: accepted word for word, a variant refused', async () => {
  const { DATA_FIGURES_NOTE } = await import('./chemistry-readings.mjs');
  const item = fillin('Calculate the pH and the pOH of the following solution at 25 °C, for which the substance ionizes completely: 2.5 *M* KOH. Enter the pH.', '14.40', 'decimal-places:2 last-digit:1');
  const page = `${item}\n${DATA_FIGURES_NOTE}\n`;
  assert.ok(!lintLeaks(page, CHEM).errors.some((e) => /Source note/.test(e)), 'the note as written');
  const variant = page.replace('significant figures its data give, which', 'significant figures its data give; that');
  assert.ok(lintLeaks(variant, CHEM).errors.some((e) => /Source note/.test(e)), 'a variant');
});

// Round 5 (November 30, 2026): two lints the readings of 14.2 asked for.
import { itemsNotSetOff, sourceNotesBeforeFigure } from './lints.mjs';

test('an item shortcode is set off by blank lines; inside a followup items may touch', () => {
  const fill = (n) => `{{< fillin\n  question="Enter ${n}."\n  answer="${n}"\n  hint="h"\n>}}`;
  const mc = '{{< multiplechoice question="Gate?" answer="a" hint="h" >}}\na\nb\n{{< /multiplechoice >}}';
  const sides = (text) => itemsNotSetOff(text).map((hit) => `${hit.kind} ${hit.side}`);
  assert.deepEqual(sides(`Intro.\n\n${fill(2)}\n${fill(3)}\n\nEnd.\n`), ['fillin after', 'fillin before'], '14.2: one fill-in directly under another');
  assert.deepEqual(sides(`Intro.\n${fill(2)}\nTrailing.\n`), ['fillin before', 'fillin after'], 'a paragraph line either side');
  assert.deepEqual(sides(`Intro.\n\n${mc}\n{{< followup >}}\n${fill(4)}\n${fill(5)}\n{{< /followup >}}\n\nEnd.\n`), ['multiplechoice after', 'followup before'], 'the followup is the block');
  assert.deepEqual(sides(`---\ntitle: X\n---\n${fill(1)}\n\n${mc}\n\n{{< followup >}}\n${fill(4)}\n\n${fill(5)}\n{{< /followup >}}\n\n<!-- a comment -->\n${fill(6)}\n`), [], 'front matter, blank lines, items touching inside a followup, a comment above');
  const page = `---\ntitle: X\n---\n\nIntro.\n\n${fill(2)}\n${fill(3)}\n`;
  assert.ok(lintContent(page, CHEM).errors.some((e) => /no blank line between/.test(e)), 'lintHugo runs it');
  assert.ok(!lintContent(page.replace(`>}}\n{{<`, '>}}\n\n{{<'), CHEM).errors.some((e) => /no blank line between/.test(e)));
});

test('a Source note above a figure its paragraph introduces, plain paragraphs between, is an error', () => {
  const figure = '{{< mediafigure src="chemistry/X" kind="photo" alt="A thing." >}}\n{{< /mediafigure >}}';
  const note = '*Source note:* the source says otherwise.';
  const pointer = 'The acid also corrodes statues (shown in the figure below).';
  const at = (text) => sourceNotesBeforeFigure(text).map((hit) => hit.between);
  assert.deepEqual(at(`${pointer}\n\n${note}\n\n${figure}\n`), [0], 'directly above: on, as before');
  assert.deepEqual(at(`${pointer}\n\n${note}\n\nAnother paragraph.\n\n${figure}\n`), [1], 'one plain paragraph between (14.2)');
  assert.deepEqual(at(`${pointer}\n\n${note}\n\n**Pressure Units**\n\n| a | b |\n|---|---|\n| 1 | 2 |\n`), [1], 'a table and its bold title (9.1)');
  assert.deepEqual(at(`${pointer}\n\n${figure}\n\n${note}\n`), [], 'the note after the figure');
  assert.deepEqual(at(`${pointer}\n\n${note}\n\n## Heading\n\n${figure}\n`), [], 'a heading between ends the reach');
  assert.deepEqual(at(`A plain paragraph.\n\n${note}\n\n${figure}\n`), [], 'no pointer');
  // The pointer is prose. A figure whose own description says "the table
  // below" sends the note under it nowhere (Anatomy and Physiology 11.3 and
  // 11.5, December 23, 2026), and neither does a note above this one.
  const pointing = '{{< mediafigure src="chemistry/Y" kind="diagram" alt="The rows of the table below, as an image." >}}\nThe muscles are listed in the table below.\n{{< /mediafigure >}}';
  assert.deepEqual(at(`${pointing}\n\n${note}\n\n| a | b |\n|---|---|\n| 1 | 2 |\n`), [], 'a note on a caption stays under its figure');
  assert.deepEqual(at(`${pointer}\n\n${note}\n\n${note}\n\n${figure}\n`), [0, 0], 'two notes under one pointer are both hits');
  assert.deepEqual(at(`${pointer}\n\n${note}\n\nAnother paragraph.\n\n${note}\n\n${figure}\n`), [1], 'a note after another paragraph is that paragraph\'s');
  const gap = `---\ntitle: X\n---\n\n${pointer}\n\n${note}\n\nAnother paragraph.\n\n${figure}\n`;
  assert.ok(lintContent(gap, CHEM).errors.some((e) => /Source note stands between[\s\S]*1 plain paragraph before it/.test(e)), 'the gap form is an error (9.1, 9.3 moved)');
  assert.ok(!lintContent(gap.replace(`${note}\n\n`, '').replace(`${figure}\n`, `${figure}\n\n${note}\n`), CHEM).errors.some((e) => /Source note stands between/.test(e)), 'the note moved after the figure');
  assert.ok(lintContent(gap.replace('\n\nAnother paragraph.', ''), CHEM).errors.some((e) => /Source note stands between/.test(e)), 'the direct form still is');
});
