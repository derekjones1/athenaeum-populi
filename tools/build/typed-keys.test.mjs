import test from 'node:test';
import assert from 'node:assert/strict';
import { keysFor, shapeVariants } from './typed-keys.mjs';
import { checkAnswer } from '../../assets/js/lib/math/check-answer.mjs';

test('the default keystrokes of a number are the key itself, and of a symbolic or vector key what a learner presses', () => {
  for (const [key, keys] of [
    ['-16', '-16'],
    ['4.50\\times10^{-3}', '4.50*10^-3'],
    ['10^{-7}', '10^-7'],
    ['-2x', '-2x'],
    ['A+B', 'A+B'],
    ['\\left|A-B\\right|', '|A-B|'],
    ['\\langle -5.0,-3.0\\rangle', '<-5.0,-3.0>'],
    ['\\langle -20,0\\rangle', '<-20,0>'],
  ]) assert.equal(keysFor(key), keys, key);
  assert.equal(keysFor(''), null);
  assert.equal(keysFor('\\sqrt[4]{x}'), null);
});

const typed = (answer, info) => shapeVariants(answer, info).map(({ keys, expect }) => [keys, expect]);
const RADIANS = 'Enter the angle coordinate of point $B$ in radians, as a decimal, measured counterclockwise from the positive $x$-axis, between 0 and $2\\pi$.';
const LINE = 'Write the displacement as a number of meters times $\\hat{\\mathbf{u}}$, the unit vector in the positive direction, and enter that number.';

test('a measured vector is typed with i and j, in brackets, with a space, and with a figure too many', () => {
  const form = 'sig-figs:2 last-digit:0';
  assert.deepEqual(typed('\\langle 6.0,-10\\rangle', { form }), [['6.0i-10j', 'correct'], ['<6.0,-10>', 'correct'], ['<6.0, -10>', 'correct'], ['6.02i-10.2j', 'form']]);
  assert.equal(typed('\\langle -20,0\\rangle', { form })[0][0], '-20i');
  assert.equal(typed('\\langle 0,3.0,-4.0\\rangle', { form })[0][0], '3.0j-4.0k');
  // A Calculus vector, which is not measured, has no such writings.
  assert.deepEqual(typed('\\langle 3,-4\\rangle', {}), []);
});

test('a number along a line, an angle in radians, and a drawn measurement', () => {
  assert.deepEqual(typed('-16', { closing: LINE }), [['-16u', 'unit']]);
  assert.deepEqual(typed('2.356', { closing: RADIANS }), [['3pi/4', 'form']]);
  assert.deepEqual(typed('3.142', { closing: RADIANS }), [['pi', 'form']]);
  assert.deepEqual(typed('5.176', { closing: RADIANS }), [['1.648pi', 'form']]);
  const drawn = (k) => ({ form: `sig-figs:2 last-digit:${k} drawn` });
  assert.deepEqual(typed('36', drawn(1)), [['37', 'correct'], ['35', 'correct'], ['40', 'incorrect']]);
  assert.deepEqual(typed('7.3', drawn(2)), [['7.4', 'correct'], ['7.2', 'correct'], ['7', 'incorrect']]);
  // 80 is the key and 70 the nearest round number that is wrong.
  assert.equal(typed('80', drawn(1))[2][0], '70');
  assert.deepEqual(typed('36', { form: 'sig-figs:2 last-digit:1' }), []);
});

test('the numbers among them get in Node the verdict they are to get on the page', () => {
  for (const [key, form] of [['36', 'sig-figs:2 last-digit:1 drawn'], ['7.3', 'sig-figs:2 last-digit:2 drawn'], ['134', 'sig-figs:3 last-digit:2 drawn'], ['80', 'sig-figs:2 last-digit:1 drawn']]) {
    for (const { keys, expect } of shapeVariants(key, { form })) assert.equal(checkAnswer(keys, key, { form }), expect, `${key}: ${keys}`);
  }
});

test('a function whose closing names its unit is typed with the unit after it', () => {
  const closing = 'Enter the velocity $v(t)$ in meters per second, as an expression in $t$.';
  assert.deepEqual(typed('10-4t', { closing }), [['(10-4t)m/s', 'unit']]);
  assert.equal(checkAnswer('(10-4t)m/s', '10-4t', { variables: 'real', question: closing }), 'unit');
  // No unit named, or the unit's letter is one of the key's.
  assert.deepEqual(typed('A+B', { closing: 'Enter the magnitude in terms of $A$ and $B$.' }), []);
  assert.deepEqual(typed('mt', { closing: 'Enter the position in meters.' }), []);
});
