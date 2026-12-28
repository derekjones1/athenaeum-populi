/** The two whole-page leaks of a Physics page, and its long keys (physics-page-keys.mjs, December 27, 2026). */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { shortcodes } from '../lib/content.mjs';
import { physicsPageKeyHits, WORKING_WORDS } from './physics-page-keys.mjs';
import { lintLeaks } from './lints-leaks.mjs';

const PAGE = 'content/physical-sciences/physics-1/05-newtons-laws-of-motion/01-forces.md';
const CHEMISTRY = 'content/physical-sciences/chemistry/09-gases/01-gas-pressure.md';
const recall = (answer, accept = '') => `{{< textin\n  question="Fill in the blank in the section’s own words: “_____ acts on a body.”"\n  answer="${answer}"\n${accept ? `  accept="${accept}"\n` : ''}  hint="Reread the opening of the section."\n>}}`;
const fillin = (question, answer, display, { hint = 'h', accept = '' } = {}) => `{{< fillin\n  question="${question}"\n  answer="${answer}"\n${accept ? `  accept="${accept}"\n` : ''}  answerDisplay="${display}"\n  hint="${hint}"\n>}}`;
const choice = (question, answer) => `{{< multiplechoice\n  question="${question}"\n  answer="${answer}"\n  hint="h"\n>}}\nupward\ndownward\n{{< /multiplechoice >}}`;
const errorsOf = (text, page, pattern) => lintLeaks(text, page).errors.filter((error) => pattern.test(error));

/* ---- (A) a hint against every text key of the page ------------------------ */

const hintHits = (hint, ...key) => errorsOf(`## Forces\n\n${recall(...key)}\n\n## Practice\n\nTwo forces act.\n\n${fillin('What is the net force? Enter it in newtons.', '5.0', '$5.0\\ \\text{N}$', { hint })}\n`, PAGE, /read against every text key of the page/);

test('a hint that prints the key of a text item in another group is refused (5.1)', () => {
  const [hit, ...more] = hintHits('Use the equation for the net external force, and find its size.', 'external force', 'external');
  assert.equal(more.length, 0);
  assert.match(hit, /prints "external force".*text item on line 3/);
  assert.equal(hintHits('Use the boxed equation of the Vector Notation for Force subsection.', 'external force', 'external').length, 0);
});

test('an accept member and a regular plural are printed keys too', () => {
  assert.equal(hintHits('Ask which quantity of motion is kept.', 'momentum', 'quantity of motion').length, 1);
  assert.equal(hintHits('Add the external forces.', 'external force').length, 1);
  assert.equal(hintHits('Find the tensions in the two ropes.', 'tension').length, 1);
  assert.equal(hintHits('Look up the extension of the spring.', 'tension').length, 0, 'inside a longer word');
});

test('the names of the quantities are working words of a hint, alone and not in a phrase', () => {
  for (const word of ['mass', 'weight', 'acceleration', 'force', 'direction', 'units']) {
    assert.ok(WORKING_WORDS.has(word), word);
    assert.equal(hintHits(`Divide by the ${word} of the block.`, word).length, 0, word);
  }
  assert.equal(hintHits('Draw a line along the rope.', 'straight line', 'line').length, 0);
  assert.equal(hintHits('Draw a straight line along the rope.', 'straight line', 'line').length, 1);
  assert.equal(hintHits('Find the change in velocity first.', 'acceleration', 'change in velocity').length, 1);
  for (const word of ['momentum', 'tension', 'origin', 'derivative', 'external', 'torque']) assert.ok(!WORKING_WORDS.has(word), word);
});

/* ---- (B) an answerDisplay against the later parts of its exercise ---------- */

const LEAD = 'Hanging from the ceiling over a baby bed is a string with plastic shapes.';
const DISPLAY = /contains the key of a later part/;
const T2 = (display) => fillin(`${LEAD} Find the tension in each section. Enter the tension $T_2$ in terms of $m$, $g$, and $\\theta$.`, '\\frac{mg}{\\sin(\\arctan(\\frac{1}{2}\\tan\\theta))}', display);
const T3 = fillin(`${LEAD} Find the tension in each section. Enter the tension $T_3$ in terms of $m$, $g$, and $\\theta$.`, '\\frac{2mg}{\\tan\\theta}', '$\\frac{2mg}{\\tan\\theta}$');
const PHI = (lead = LEAD) => fillin(`${lead} Find the angle $\\phi$. Enter the angle $\\phi$ in terms of $\\theta$.`, '\\arctan(\\frac{1}{2}\\tan\\theta)', '$\\arctan(\\tfrac{1}{2}\\tan\\theta)$');
const page = (...parts) => `## Practice\n\n${parts.join('\n\n')}\n`;
const displayHits = (...parts) => errorsOf(page(...parts), PAGE, DISPLAY);
const SOURCE = '$\\frac{mg}{\\sin\\left(\\arctan(\\frac{1}{2} \\tan\\theta)\\right)}$';

test('a value in another unit is not the later key: 2.0 m/s² shows no 2.0 m/s (6.1, Problem 43)', () => {
  const BLOCKS = 'Two blocks are connected by a massless rope as shown in the figure above.';
  const part = (asks, value, unit) => fillin(`${BLOCKS} Find the ${asks}.`, value, `$${value}\\ ${unit}$`);
  const speed = part('speed with which the hanging mass hits the floor', '2.0', '\\text{m/s}');
  assert.equal(displayHits(part('acceleration of the system', '2.0', '\\text{m/s}^2'), speed).length, 0);
  assert.equal(displayHits(part('torque', '5.0', '\\text{N} \\cdot \\text{m}'), part('force', '5.0', '\\text{N}')).length, 0);
  // The value itself in a longer display is still the key.
  assert.equal(displayHits(fillin(`${BLOCKS} Find the velocity.`, '2.0', '$2.0\\ \\text{m/s} = 7.2\\ \\text{km/h}$'), speed).length, 1);
  assert.equal(displayHits(fillin(`${BLOCKS} Find the velocity.`, '2.0', '$2.0\\ \\text{m/s}, \\text{upward}$'), speed).length, 1);
});

test('an answerDisplay that contains the key of a later part is refused (Chapter 5 Review, 105)', () => {
  const [hit, ...more] = displayHits(T2(SOURCE), T3, PHI());
  assert.equal(more.length, 0);
  assert.match(hit, /arctan.*line 17/);
  assert.equal(displayHits(T2('$mg\\sqrt{1+4\\cot^2\\theta}$'), T3, PHI()).length, 0, 'the equal form');
  assert.equal(displayHits(PHI(), T3, T2(SOURCE)).length, 0, 'an earlier part’s key is already answered');
});

test('one exercise is one opening sentence, or parts standing together', () => {
  assert.equal(displayHits(T2(SOURCE), 'Prose between the parts.', PHI()).length, 1, 'one opening sentence, apart');
  assert.equal(displayHits(T2(SOURCE), PHI('A lamp hangs from two cords of one length.')).length, 0, 'another exercise');
});

const STEM = 'A rope pulls a crate up a ramp.';
const pair = (first, second) => displayHits(first, second).length;
const part = (ask, answer, display) => fillin(`${STEM} ${ask}`, answer, display);

test('a value is read with its unit, and a bare number, a factor, or a sign is no key', () => {
  assert.equal(pair(part('What are the forces?', '3', '$14\\ \\text{N}$ and $25\\ \\text{N}$'), part('What is the second?', '25', '$25\\ \\text{N}$')), 1);
  assert.equal(pair(part('What is $v(t)$?', '-6t', '$-6t\\ \\text{m/s}$'), part('What is $v$ at 1 s?', '-6', '$-6\\ \\text{m/s}$')), 0, 'a coefficient');
  assert.equal(pair(part('What is $x$?', '-1', '$-1\\ \\text{km}$'), part('How far is it?', '1', '$1\\ \\text{km}$')), 0, 'the magnitude');
  assert.equal(pair(part('What is $T_1$?', '\\frac{2mg}{\\tan\\theta}', '$\\frac{2mg}{\\tan\\theta}$'), part('What is the weight?', 'mg', '$mg$')), 0, 'a factor');
  assert.equal(pair(part('What is $T_1$?', '125', '$125\\ \\text{N}$'), part('What is $T_2$?', '25', '$25\\ \\text{N}$')), 0, 'inside a longer number');
  assert.equal(pair(part('What is $T_1$?', '25', '$25\\ \\text{N}$'), part('What is $T_2$?', '25', '$25\\ \\text{N}$')), 0, 'two parts with one answer');
});

test('a display that prints a later choice in words is refused', () => {
  assert.equal(pair(part('What is the force?', '14', '$14\\ \\text{N, upward}$'), choice(`${STEM} Which way does it point?`, 'upward')), 1);
  assert.equal(pair(part('What is the force?', '14', '$14\\ \\text{N}$'), choice(`${STEM} Which way does it point?`, 'upward')), 0);
});

/* ---- (C) a long key written plain ------------------------------------------ */

const LONG = /digits before its point and is written plain/;
const longHits = (answer, form, page = PAGE) => errorsOf(`## Practice\n\n{{< fillin\n  question="A truck pulls. What is the force? Enter it in newtons."\n  answer="${answer}"\n  answerForm="${form}"\n  answerDisplay="$F$"\n  hint="h"\n>}}\n`, page, LONG);

test('a scalar key of five or more digits is keyed in powers of ten', () => {
  const [hit, ...more] = longHits('18700', 'sig-figs:3 last-digit:0');
  assert.equal(more.length, 0);
  assert.match(hit, /the key "18700" has 5 digits/);
  for (const key of ['-18700', '−18700', '18700.5', '18{,}700', '1870000', '10000']) assert.equal(longHits(key, 'sig-figs:3 last-digit:0').length, 1, key);
  assert.equal(longHits('28684', 'decimal').length, 1, 'whatever its form');
  for (const key of ['1870', '-9999', '1870.25', '0.01745', '0.00769', '00012', '1.87\\times10^{4}', '10^{5}', '\\langle 17000,10000\\rangle', '12000t', '17000,10000', '120,350']) assert.equal(longHits(key, 'sig-figs:3 last-digit:0').length, 0, key);
});

test('a count under whole-number stays plain; Chemistry is read, and the mathematics books are not', () => {
  assert.equal(longHits('12500', 'whole-number').length, 0);
  assert.equal(longHits('18700', 'sig-figs:3 last-digit:0', CHEMISTRY).length, 1);
  assert.equal(longHits('12500', 'whole-number', CHEMISTRY).length, 0);
  // "Write the answer in decimal form" is keyed 400000, and a sum 40375.
  for (const math of ['content/math/prealgebra/10-polynomials/05-integer-exponents-and-scientific-notation.md', 'content/math/calculus-volume-1/05-integration/01-approximating-areas.md']) assert.equal(longHits('400000', 'decimal', math).length, 0, math);
});

/* ---- where they run -------------------------------------------------------- */

test('they run on a Physics page and a Chemistry page, not on another book’s, and the finished pages are clean', () => {
  const both = page(recall('momentum'), 'A cart rolls.', fillin('How fast is it? Enter the speed in m/s.', '2', '$2\\ \\text{m/s}$', { hint: 'Use the momentum.' }), T2(SOURCE), PHI());
  const pattern = /every text key of the page|contains the key of a later part/;
  assert.equal(errorsOf(both, PAGE, pattern).length, 2);
  assert.equal(errorsOf(both, CHEMISTRY, pattern).length, 2);
  assert.equal(errorsOf(both, 'content/math/calculus-volume-1/02-limits/01-a-preview-of-calculus.md', pattern).length, 0);
  const root = new URL('../../content/physical-sciences/', import.meta.url);
  const files = readdirSync(root, { recursive: true }).filter((file) => String(file).endsWith('.md'));
  assert.ok(files.filter((file) => String(file).startsWith('chemistry')).length > 100 && files.filter((file) => String(file).startsWith('physics-1')).length > 30);
  let displays = 0;
  let powers = 0;
  for (const file of files) {
    const text = readFileSync(new URL(String(file), root), 'utf8');
    const items = ['multiplechoice', 'fillin', 'textin', 'selfcheck', 'sortbins', 'graphplot'].flatMap((kind) => [...shortcodes(text, kind)].map((sc) => ({ kind, ...sc }))).sort((a, b) => a.index - b.index);
    displays += items.filter((item) => item.params.answerDisplay).length;
    powers += items.filter((item) => item.kind === 'fillin' && /10\^\{?[4-9]/.test(item.params.answer)).length;
    assert.deepEqual(physicsPageKeyHits(text, items).map((hit) => hit.message), [], String(file));
  }
  assert.ok(displays > 400, `${displays} displays read`);
  assert.ok(powers > 10, `${powers} long keys in powers of ten read`);
});
