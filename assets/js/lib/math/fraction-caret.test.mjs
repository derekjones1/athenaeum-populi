import test from 'node:test';
import assert from 'node:assert/strict';
import { fractionHoldsSeparator, FRACTION_CARET_HELP } from './fraction-caret.mjs';

test('a comma or an equals sign loose in a denominator is the caret left under the bar', () => {
  // What the field holds after `(2,pi/3,2)`, `y=1/2x=3` and the like typed
  // without the right-arrow key.
  for (const latex of [
    String.raw`\left(2,\frac{\pi}{3,2}\right)`,
    String.raw`(2,\frac{\pi}{3,2)}`,
    String.raw`\frac{1}{2=x}`,
    String.raw`x=\frac{1}{2},y=\frac{3}{4,z=5}`,
    String.raw`\dfrac{a}{b,c}`,
    String.raw`\frac{\frac{1}{2}}{3,4}`,
    String.raw`\frac{1}{\frac{2}{3,4}}`,
    String.raw`\frac{x^{2}}{3,2}`,
  ]) assert.equal(fractionHoldsSeparator(latex), true, latex);
});

test('a separator where it belongs raises nothing', () => {
  for (const latex of [
    '',
    String.raw`\left(2,\frac{\pi}{3},2\right)`,
    String.raw`y=\frac{1}{2}x`,
    String.raw`\frac{1}{f(x,y)}`,
    String.raw`\frac{1}{f\left(x,y\right)}`,
    String.raw`\frac{1}{a_{1,2}}`,
    String.raw`\frac{1}{1{,}000}`,
    String.raw`\frac{1}{1,000}`,
    String.raw`\frac{1,2}{3}`,
    String.raw`\frac{1}{x\ne2}`,
    String.raw`\frac{\pi}{3`,
    String.raw`3,2=x`,
  ]) assert.equal(fractionHoldsSeparator(latex), false, latex);
});

test('the help is one line that names the key', () => {
  assert.match(FRACTION_CARET_HELP, /right-arrow key/);
  assert.doesNotMatch(FRACTION_CARET_HELP, /\n/);
});
