import test from 'node:test';
import assert from 'node:assert/strict';
import { exponentHoldsSeparator, fractionHoldsSeparator, typingHelp, EXPONENT_CARET_HELP, FRACTION_CARET_HELP } from './fraction-caret.mjs';

test('a comma, an equals sign, or an inequality sign loose in a denominator is the caret left under the bar', () => {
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
    // `pi/2<=theta<=pi`, `y/2<=x<=sqrty`, `x>1/2>y`, and the same pasted.
    String.raw`\frac{\pi}{2\le\theta\le\pi}`,
    String.raw`\frac{y}{2\le x\le\sqrt{y}}`,
    String.raw`\frac{\pi}{2\geq\theta}`,
    String.raw`\frac{1}{2<x}`,
    String.raw`\frac{1}{2>y}`,
    String.raw`\frac{1}{2≤x}`,
    String.raw`\frac{1}{2\lt x}`,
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
    String.raw`\frac{\pi}{2}\le\theta\le\pi`,
    String.raw`0\le r\le\frac{\pi}{4}`,
    String.raw`\frac{1}{\left(x+1\right)}`,
    String.raw`\frac{1}{x\leftarrow2}`,
    String.raw`\frac{1}{P(X\le10)}`,
    String.raw`\frac{x\le1}{2}`,
    String.raw`\frac{\pi}{3`,
    String.raw`3,2=x`,
  ]) assert.equal(fractionHoldsSeparator(latex), false, latex);
});

test('the help is one line that names the key', () => {
  assert.match(FRACTION_CARET_HELP, /right-arrow key/);
  assert.match(FRACTION_CARET_HELP, /comma, =, or an inequality sign/);
  assert.doesNotMatch(FRACTION_CARET_HELP, /\n/);
});

test('a comma, an equals sign, or an inequality sign loose in an exponent is the caret left raised', () => {
  // What the field holds after `e^y<=x`, `e^x=1`, `(e^t,t)` and the like typed
  // without the right-arrow key.
  for (const latex of [
    String.raw`e^{y\le x}`,
    String.raw`e^{y\le x\le1}`,
    String.raw`0\le x\le e^{y\le1}`,
    String.raw`e^{y<x}`,
    String.raw`e^{y>x}`,
    String.raw`e^{y≥x}`,
    String.raw`e^{y\geq x}`,
    String.raw`e^{x=1}`,
    String.raw`y=e^{x=1}`,
    String.raw`\left(e^{t,t}\right)`,
    String.raw`(e^{t,t)}`,
    String.raw`x^{n,y}`,
    String.raw`2^{x^{y=3}}`,
    String.raw`\frac{1}{e^{y<x}}`,
    String.raw`e^{\frac{1}{2}=x}`,
    String.raw`\sqrt{e^{y\le x}}`,
  ]) assert.equal(exponentHoldsSeparator(latex), true, latex);
});

test('a separator where it belongs, and a limit of an integral or a sum, raise nothing', () => {
  for (const latex of [
    '',
    String.raw`e^{y}\le x`,
    String.raw`e^y\le x`,
    String.raw`x^2=4`,
    String.raw`e^{x},e^{y}`,
    String.raw`e^{f(x,y)}`,
    String.raw`e^{f\left(x,y\right)}`,
    String.raw`e^{a_{1,2}}`,
    String.raw`10^{1,000}`,
    String.raw`10^{1{,}000}`,
    String.raw`e^{x\ne1}`,
    String.raw`e^{\frac{1}{2,3}}`,
    String.raw`\int_{x=0}^{x=1}f(x)dx`,
    String.raw`\int_0^{x=1}f(x)dx`,
    String.raw`\int_{\theta=0}^{\theta=\pi}\int_{r=0}^{r=2\sin\theta}r\,dr\,d\theta`,
    String.raw`\sum_{n=1}^{n=10}n`,
    String.raw`\sum_\alpha^{n=10}n`,
    String.raw`\int^{x=1}_{x=0}f(x)dx`,
    String.raw`e^{y\le x`,
    String.raw`a\^{x=1}`,
  ]) assert.equal(exponentHoldsSeparator(latex), false, latex);
});

test('the field shows one line: the fraction\'s first, then the exponent\'s, else none', () => {
  assert.equal(typingHelp(String.raw`e^{y\le x}`), EXPONENT_CARET_HELP);
  assert.equal(typingHelp(String.raw`\frac{\pi}{2\le\theta}`), FRACTION_CARET_HELP);
  assert.equal(typingHelp(String.raw`e^{\frac{1}{2,3}}`), FRACTION_CARET_HELP, 'a fraction inside an exponent');
  assert.equal(typingHelp(String.raw`\frac{1}{2,3}+e^{y<x}`), FRACTION_CARET_HELP, 'both');
  assert.equal(typingHelp(String.raw`e^{y}\le x`), '');
  assert.equal(typingHelp(undefined), '');
  assert.match(EXPONENT_CARET_HELP, /right-arrow key/);
  assert.match(EXPONENT_CARET_HELP, /leave the exponent/);
  assert.match(EXPONENT_CARET_HELP, /comma, =, or an inequality sign/);
  assert.doesNotMatch(EXPONENT_CARET_HELP, /\n/);
});
