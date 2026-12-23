/**
 * Every writing the real answer field emitted for a learner's keystrokes,
 * graded. The fixture is recorded by tools/build/keyboard-writings.mjs (its
 * header says how to add a case and when to record again); here no browser
 * runs. A `note` says why the field shows something other than what was meant.
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { checkAnswer, checkFormAsGraded, describeFormFeedback, readKeyboard } from './check-answer.mjs';

const cases = JSON.parse(readFileSync(new URL('./keyboard-writings.json', import.meta.url), 'utf8'));
const R = String.raw;

test('every recorded keyboard writing is graded as the keystrokes meant', () => {
  assert.ok(cases.length > 250);
  for (const { keys, latex, key, form, mode, question, verdict } of cases) {
    assert.ok(latex, `${keys}: no LaTeX recorded`);
    for (const variables of [undefined, 'real']) {
      assert.equal(checkAnswer(latex, key, { form, mode, question, variables }), verdict, `typed ${keys}, emitted ${latex}, key ${key}`);
    }
  }
});

test('a keyboard writing is read back only where the keystrokes can mean nothing else', () => {
  for (const [typed, key] of [
    [R`\sec x`, R`\sec x`], [R`2\sec^2x`, R`2\sec^{2}x`], [R`\sec`, R`\sec x`], [R`\frac{1}{\sec}`, R`\sec x`],
    [R`x\in[2,5]`, '[2,5]'], [R`x\ge2`, R`x\ge2`], [R`2x,y\ge3`, R`y\ge3`], [R`x_{12}`, 'x'], [R`(2)U(3)`, '6U'],
    ['inf', 'fin'], [R`x\times x`, 'x^{2}'], ['12x/y', R`\frac{12x}{y}`], [R`\operatorname{sech}x`, R`\operatorname{sech}x`],
  ]) assert.equal(readKeyboard(typed, key), typed);
  // Read twice, a writing is what it was read once.
  for (const { latex, key } of cases) assert.equal(readKeyboard(readKeyboard(latex, key), key), readKeyboard(latex, key));
});

test('the feedback and the form gate read a keyboard writing as the verdict does', () => {
  assert.equal(checkFormAsGraded(R`\left(\cos x\right)\differentialD x`, 'differential', R`\cos x\,dx`), true);
  assert.equal(
    describeFormFeedback(R`\frac{d}{\differentialD x}\left(x^3\right)`, '', '3x^{2}'),
    describeFormFeedback(R`\frac{d}{dx}\left(x^3\right)`, '', '3x^{2}'),
  );
});
