/** The twelve forms of physics-forms.mjs, eleven of them proposed at the end of Physics block 1: each planted, and what must stay silent. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  altGlyphHits, bracketedProductHits, checkPageHits, dimensionClosingHits, dimensionLineHits, DIMENSION_TYPING_LINE, drawnLengthHits, exactZeroHits, oneFigureHits, ORDER_OF_MAGNITUDE_ASK, orderOfMagnitudeHits,
  physicsFormHits, plainComponents, unbracedProducts, vectorFormHits, vectorLastDigitHits, vectorUnitHits,
} from './physics-forms.mjs';
import { DRAWN_CLAUSE, FIGURES_CLAUSE } from '../verify/verify-source-keys.mjs';
import { shortcodes } from '../lib/content.mjs';
import { checkAnswer } from '../../assets/js/lib/math/check-answer.mjs';
import { lintLeaks } from './lints-leaks.mjs';

const raw = String.raw;
const PAGE = 'content/physical-sciences/physics-1/01-units-and-measurement/04-dimensional-analysis.md';
const CHECK = 'content/physical-sciences/physics-1/knowledge-check-01-04.md';
const CHEMISTRY = 'content/physical-sciences/chemistry/09-gases/01-gas-pressure.md';
const item = (question, answer, answerForm = '', more = {}) => ({ kind: 'fillin', index: 0, params: { question, answer, answerForm, ...more } });
const count = (lint, ...said) => lint([item(...said)]).length;

test('order-of-magnitude: a bare power of ten has one form and one closing', () => {
  const FORM = 'sig-figs:1 last-digit:0';
  assert.equal(count(orderOfMagnitudeHits, 'How many? Take the masses from the table, and enter the number as a power of ten.', '10^{11}', FORM), 0);
  assert.equal(count(orderOfMagnitudeHits, 'How long? Enter the time in seconds, as a power of ten.', '10^{-8}', FORM), 0);
  assert.match(orderOfMagnitudeHits([item('How many? Enter the number as a power of ten.', '10^{11}', 'whole-number')])[0].message, /write `answerForm="sig-figs:1 last-digit:0"`/);
  assert.match(orderOfMagnitudeHits([item('How far? Enter the distance in meters.', '10^{9}', FORM)])[0].message, /does not end "as a power of ten\."/);
  assert.equal(count(orderOfMagnitudeHits, 'How many? Enter the number.', '10^2', ''), 2, 'both');
  assert.equal(count(orderOfMagnitudeHits, 'How far? Enter the distance in meters.', raw`3\times10^{4}`, FORM), 0, 'a measured number');
});

test('order-of-magnitude: an estimate says "order of magnitude", so that the grader can ask for the rounding (1.5)', () => {
  const FORM = 'sig-figs:1 last-digit:0';
  const said = (question, key = '10^{9}') => orderOfMagnitudeHits([item(question, key, FORM)]).map(({ message }) => message);
  // Section 1.5's two items, as they were and as they are.
  const SUN = 'The average density of the Sun is about $10^{3}$ kg/m³. Estimate the diameter of the Sun. (The mass of the Sun is about $10^{30}$ kg.)';
  const silent = said(`${SUN} Enter the diameter in meters, as a power of ten.`);
  assert.equal(silent.length, 1);
  assert.match(silent[0], /asks for an estimate.* — close "Enter the order of magnitude of the diameter in meters, as a power of ten\."/);
  assert.deepEqual(said(`${SUN} Enter the order of magnitude of the diameter in meters, as a power of ten.`), []);
  const END = 'Enter the number as a power of ten.';
  for (const ask of ['Given that it subtends half a degree, estimate its distance.', 'Approximately how many generations have passed?', 'Roughly how many tiles cover it?', 'Calculate the approximate number of atoms in it.', 'What is the approximate number of atoms in it?', 'Use the table to estimate the number.']) {
    assert.equal(said(`${ask} ${END}`).length, 1, ask);
    assert.deepEqual(said(`${ask} Round each quantity to its order of magnitude first, then enter the number as a power of ten.`), [], ask);
    assert.deepEqual(said(`${ask} Take the mass from the table of orders of magnitude, and enter the number as a power of ten.`), [], ask);
  }
  // Section 1.3's exact conversion, and an estimate that is a datum.
  assert.deepEqual(said('The density of nuclear matter is about $10^{18}$ kg/m³. Given that 1 mL is equal in volume to 1 cm³, what is the density of nuclear matter in megagrams per microliter (that is, Mg/µL)? Enter the density in Mg/µL, as a power of ten.', '10^{6}'), []);
  for (const datum of ['How long do they take? (Take $10^{9}$ operations, an estimate of the maximum number.)', 'There are roughly $10^{24}$ molecules in a mole. How many are in 100 moles?', 'Scientists estimate that a galaxy holds $10^{11}$ stars. How many do ten hold?']) assert.deepEqual(said(`${datum} ${END}`), [], datum);
});

test('order-of-magnitude: the pattern is the grader’s own, and is what turns "incorrect" into a request to round', () => {
  const grader = readFileSync(new URL('../../assets/js/lib/math/check-answer.mjs', import.meta.url), 'utf8');
  assert.equal(/^(?:export )?const ORDER_OF_MAGNITUDE_ASK = (.+?);?$/m.exec(grader)?.[1], String(ORDER_OF_MAGNITUDE_ASK));
  const graded = (question) => checkAnswer(raw`1.3\times10^{9}`, '10^{9}', { form: 'sig-figs:1 last-digit:0', question });
  assert.equal(graded('Enter the order of magnitude of the diameter in meters, as a power of ten.'), 'form');
  assert.equal(graded('Enter the diameter in meters, as a power of ten.'), 'incorrect');
});

const DIMENSION = 'What is the dimension of $v$? Enter the dimension of $v$ as a product of powers of L, M, and T.';
test('dimension: the closing names the powers of L, M, and T, and nothing after', () => {
  for (const key of ['LT^{-1}', 'L', 'L^{0}', 'ML^{2}T^{-2}']) assert.equal(count(dimensionClosingHits, DIMENSION, key), 0, key);
  for (const wrong of ['What is the dimension of $v$? Enter the dimension of $v$.', DIMENSION.replace('and T.', 'and T, or as 1.'), 'What is its dimension? Enter it.']) {
    assert.match(dimensionClosingHits([item(wrong, 'LT^{-1}')])[0].message, /as a product of powers of L, M, and T\./, wrong);
  }
  assert.equal(count(dimensionClosingHits, 'A rod of length $L$ is cut. Enter the length in terms of $L$.', 'L'), 0, 'a length');
  assert.equal(count(dimensionClosingHits, 'The dimensions of a box are $L$ and $M$. Enter the area in terms of $L$ and $M$.', 'LM'), 0, 'the dimensions of a box');
});

test('dimension: the typing line stands once, word for word, directly above the first item', () => {
  const field = `{{< fillin\n  question="${DIMENSION}"\n  answer="LT^{-1}"\n>}}`;
  const run = (...blocks) => {
    const text = blocks.join('\n\n');
    return dimensionLineHits(text, [...shortcodes(text, 'fillin')].map((one) => ({ kind: 'fillin', ...one }))).map(({ message }) => message);
  };
  assert.deepEqual(run('Text.', DIMENSION_TYPING_LINE, field, field), []);
  assert.deepEqual(run('Text.'), []);
  assert.match(run('Text.', field)[0], /no typing line directly above it: \*To enter a dimension, type/);
  assert.match(run(DIMENSION_TYPING_LINE, 'Text.', field).join('\n'), /directly above/);
  assert.deepEqual(run(DIMENSION_TYPING_LINE, field, DIMENSION_TYPING_LINE, field).length, 1);
  assert.match(run(DIMENSION_TYPING_LINE.replace('ML^-3', 'LT^-1'), field)[0], /word for word/);
  assert.match(run(DIMENSION_TYPING_LINE)[0], /asks for no dimension/);
});

test('one-figure-percent: an uncertainty of one figure says so', () => {
  const ask = 'What is the percent uncertainty? Enter the percent uncertainty as a number, without the percent sign';
  assert.equal(count(oneFigureHits, `${ask}, to one significant figure.`, '4', 'sig-figs:1 last-digit:0'), 0);
  assert.match(oneFigureHits([item(`${ask}.`, '4', 'sig-figs:1 last-digit:0')])[0].message, /", to one significant figure\."/);
  assert.equal(count(oneFigureHits, `${ask}.`, '4.2', 'sig-figs:2 last-digit:0'), 0, 'two figures');
  assert.equal(count(oneFigureHits, 'Enter the mass in exagrams.', '8', 'sig-figs:1 last-digit:0'), 0, 'no uncertainty');
});

test('graphical-method: a three-figure length takes last-digit:2, an angle keeps 1', () => {
  const length = (form) => count(drawnLengthHits, 'Enter the distance in kilometers, to the nearest tenth of a kilometer.', '14.3', form, { answerDisplay: raw`$14.3\ \text{km}$` });
  assert.equal(length('sig-figs:3 last-digit:1 drawn'), 1);
  assert.equal(length('sig-figs:3 last-digit:2 drawn'), 0);
  assert.equal(length('sig-figs:3 last-digit:0'), 0, 'a computed length');
  assert.equal(count(drawnLengthHits, 'Enter the distance in meters, to the nearest meter.', '28', 'sig-figs:2 last-digit:1 drawn'), 0, 'two figures');
  assert.equal(count(drawnLengthHits, 'Enter the direction angle in degrees, to the nearest degree.', '291', 'sig-figs:3 last-digit:1 drawn', { answerDisplay: raw`$291^\circ$` }), 0);
});

test('an exact zero is a count', () => {
  assert.equal(count(exactZeroHits, 'Enter the work in joules.', '0', 'whole-number'), 0);
  for (const [key, form] of [['0', ''], ['0', 'decimal'], ['0.0', 'sig-figs:2 last-digit:0']]) assert.match(exactZeroHits([item('Enter the work in joules.', key, form)])[0].message, /`answerForm="whole-number"`/);
  for (const key of ['0.01', raw`\langle 0,0,3\rangle`, '10']) assert.equal(count(exactZeroHits, 'Enter it.', key), 0, key);
});

test('last-digit:1 is never set on a vector', () => {
  assert.equal(count(vectorLastDigitHits, 'Enter it.', raw`\langle -5.0,-3.0\rangle`, 'sig-figs:2 last-digit:0'), 0);
  for (const place of [1, 2]) assert.match(vectorLastDigitHits([item('Enter it.', raw`\langle -5.0,-3.0\rangle`, `sig-figs:2 last-digit:${place}`)])[0].message, /write `last-digit:0`/);
  assert.equal(count(vectorLastDigitHits, 'Enter it.', '5.0', 'sig-figs:2 last-digit:1'), 0, 'a number');
});

test('a vector of plain numbers carries a form (2.3, 2.4, 6.1, and the Chapter 9 Review)', () => {
  const ASK = 'Enter the vector as a vector, in meters.';
  // The six keys that had none, as they stood on December 29, 2026.
  const KEYS = [raw`\langle -4,-6\rangle`, raw`\langle -2,2\rangle`, raw`\langle -3,-16\rangle`, raw`\langle 0,0,-2\rangle`, raw`\langle -7,2\rangle`, raw`\langle -1.4,-0.4\rangle`];
  for (const key of [...KEYS, raw`\left\langle 1,1\right\rangle`, raw`\langle 2.0\times10^{3},0\rangle`, raw`\langle 20{,}000,0\rangle`]) {
    assert.match(vectorFormHits([item(ASK, key)])[0]?.message ?? '(silent)', /a sum left undone in a component is graded correct — write `answerForm="decimal"` .*`answerForm="sig-figs:N last-digit:0"`/, key);
    for (const form of ['decimal', 'sig-figs:2 last-digit:0']) assert.equal(count(vectorFormHits, ASK, key, form), 0, `${key} ${form}`);
  }
  // A zero vector, a unit vector (exact, along an axis, rounded), a letter, a number alone.
  for (const key of [raw`\langle 0,0,0\rangle`, raw`\langle 0.0,0\rangle`, raw`\langle 0.8,0.6\rangle`, raw`\langle 0,-1,0\rangle`, raw`\langle 6.0t,-21t^{2},10t^{-3}\rangle`, raw`\langle 10,20t\rangle`, raw`\langle \frac{5.00}{m},\frac{3.00}{m}\rangle`, '5.0']) assert.equal(count(vectorFormHits, ASK, key), 0, key);
  assert.equal(count(vectorFormHits, 'What is its direction? Enter the unit vector in component form.', raw`\langle 0.55,0.83\rangle`), 0, 'a rounded unit vector');
  assert.equal(count(vectorFormHits, ASK, raw`\langle 0.55,0.83\rangle`), 1, 'the same numbers, no unit vector asked');
  assert.deepEqual(plainComponents(raw`\langle -1.5\times10^{-2},20{,}000,0\rangle`), [-0.015, 20000, 0]);
  // What the form is for: the grader takes the sum undone without it, and asks for the sum with it.
  const graded = (response, form) => checkAnswer(response, KEYS[0], { form, question: ASK });
  assert.equal(graded(raw`\langle -3-1,-2-4\rangle`, ''), 'correct');
  assert.equal(graded(raw`\langle -3-1,-2-4\rangle`, 'decimal'), 'form');
  for (const right of [raw`-4i-6j`, raw`\langle -4.0,-6.0\rangle`]) assert.equal(graded(right, 'decimal'), 'correct', right);
  // It runs on a Physics page, and on no page of another book.
  const src = `Text.\n\n{{< fillin\n  question="Find it. ${ASK}"\n  answer="${KEYS[0]}"\n  hint="Look."\n>}}\n`;
  const run = (file) => lintLeaks(src, file).errors.filter((error) => /a sum left undone in a component/.test(error)).length;
  assert.deepEqual([run(PAGE), run(CHECK), run(CHEMISTRY)], [1, 1, 0]);
});

test('the unit of a vector stands outside a stem’s math', () => {
  const stem = (tex) => count(vectorUnitHits, `A force $${tex}$ acts.`, '1');
  for (const wrong of [raw`\vec{\mathbf{F}}_1 = 18\hat{\mathbf{i}}\ \text{N}`, raw`(3.0\hat{\mathbf{i}} - 2.0\hat{\mathbf{j}})\ \text{kg·m/s}`, raw`\left(3\hat{\mathbf{i}} + 4\hat{\mathbf{j}}\right)\,\mathrm{m}`]) assert.equal(stem(wrong), 1, wrong);
  for (const right of [
    raw`\vec{\mathbf{F}} = (5\ \text{N/m})y\hat{\mathbf{i}} + (10\ \text{N/m})x\hat{\mathbf{j}}`, raw`\hat{\mathbf{v}}_{1,\text{i}}`, raw`\hat{\mathbf{i}}\ \text{and}\ \hat{\mathbf{j}}`, raw`\hat{\mathbf{i}}\text{-component}`,
  ]) assert.equal(stem(right), 0, right);
  // A unit between the number and the unit vector is the stem rule's, on the same page.
  const src = `Text.\n\n{{< fillin\n  question="A walk of $${raw`(2.0\ \text{km})\hat{\mathbf{i}}`}$ ends. Enter it."\n  answer="1"\n  hint="Look."\n>}}\n`;
  assert.equal(lintLeaks(src, PAGE).errors.filter((error) => /inside the math — a symbol with its value/.test(error)).length, 1);
});

test('an alt says an arrow and a hat in words', () => {
  const figure = (alt, longdesc = '') => `{{< mediafigure src="p/x" kind="diagram" alt="${alt}"${longdesc ? ` longdesc="${longdesc}"` : ''} >}}\n{{< /mediafigure >}}\n`;
  for (const glyph of ['A\u20D7', '\u00EE', '\u0135', 'k\u0302', '\u00FB']) assert.match(altGlyphHits(figure(`The arrow is labeled ${glyph}, to the right.`))[0].message, /"vector A" and a hat in words/, glyph);
  assert.equal(altGlyphHits(figure('An axis.', 'It is 3i\u0302 long.')).length, 1, 'after a number, in the long description');
  for (const right of ['Vector A, i hat, and θ at 5 × 10³ m.', 'The h\u00F4tel on the Rh\u00F4ne.', 'A caf\u00E9.']) assert.equal(altGlyphHits(figure(right)).length, 0, right);
});

test('a bracketed product in a stem is braced', () => {
  assert.equal(count(bracketedProductHits, raw`Show that $(\vec{\mathbf{B}} \times \vec{\mathbf{C}}) \cdot \vec{\mathbf{A}}$ is the volume.`, '1'), 1);
  assert.equal(count(bracketedProductHits, raw`Show that ${'$'}{(\vec{\mathbf{B}} \times \vec{\mathbf{C}})} \cdot \vec{\mathbf{A}}$ is the volume.`, '1'), 0);
  assert.equal(count(bracketedProductHits, raw`Show that $$(A \times B)$$ is so.`, '1'), 0, 'a display');
  assert.deepEqual(unbracedProducts(raw`x + [2(a \cdot b) + c] \times (d \times e)`), [raw`[2(a \cdot b) + c]`, raw`(d \times e)`]);
  for (const right of [raw`\vec{A} \times (\vec{F} + 2\vec{C})`, raw`\left(a \times b\right) \cdot c`, raw`\frac{(a \times b)}{c}`, raw`\sqrt{(a \cdot b)}`, raw`\left\{(a \times b)\right\}`, raw`(a, \cdots)`, raw`(a) \times (b)`]) assert.deepEqual(unbracedProducts(right), [], right);
});

test('a Knowledge Check’s footer has no clause on figures, and the page no appendix link', () => {
  const page = (footer, body = 'Text.') => `${body}\n\n<small>Changes: ${footer}.</small>\n`;
  assert.equal(checkPageHits(page('no question carries a hint'), CHECK).length, 0);
  for (const clause of [FIGURES_CLAUSE, DRAWN_CLAUSE]) {
    assert.match(checkPageHits(page(clause), CHECK)[0].message, /take the clause out/);
    assert.equal(checkPageHits(page(clause), PAGE).length, 0, 'a section page');
  }
  const link = 'See [Appendix D](/physical-sciences/physics-1/appendices/d-astronomical-data/#planets).';
  assert.match(checkPageHits(page('none', link), CHECK)[0].message, /put the value in the question/);
  assert.equal(checkPageHits(page('none', link), PAGE).length, 0);
  assert.equal(checkPageHits(page('none', 'See [Section 1.3](/physical-sciences/physics-1/01-units-and-measurement/03-unit-conversion/).'), CHECK).length, 0);
});

test('they are on for Physics, and for no other book', () => {
  const src = 'Text.\n\n{{< fillin\n  question="How far does it go? Enter the distance in meters."\n  answer="0"\n  answerForm="decimal"\n  hint="Look."\n>}}\n';
  const run = (file) => lintLeaks(src, file).errors.filter((error) => /is an exact zero/.test(error)).length;
  assert.equal(run(PAGE), 1);
  assert.equal(run(CHEMISTRY), 0);
  assert.equal(lintLeaks(`Text.\n\n<small>Changes: ${FIGURES_CLAUSE}.</small>\n`, CHECK).errors.filter((error) => /take the clause out/.test(error)).length, 1);
  assert.deepEqual(physicsFormHits('Text.', [], PAGE), []);
});
