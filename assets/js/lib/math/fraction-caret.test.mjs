import test from 'node:test';
import assert from 'node:assert/strict';
import { addsToFraction, exponentHoldsSeparator, fractionHoldsSeparator, subscriptHoldsMore, sumLacksLowerLimit, typingHelp, unitVectorLetters, EXPONENT_CARET_HELP, EXPONENT_UNIT_VECTOR_HELP, FRACTION_UNIT_VECTOR_HELP, FRACTION_CARET_HELP, FRACTION_SIGN_HELP, SUBSCRIPT_CARET_HELP, SUM_LIMIT_HELP } from './fraction-caret.mjs';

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

test('the rest of a term in a subscript is the caret left lowered', () => {
  // What the field holds after `c_1e^5x+c_2e^-2x`, `c_1cos3x+c_2sin3x`,
  // `c_1+c_2x`, `c_1e^x/2` and the like typed without the right-arrow key
  // (typed in Chrome, December 23, 2026).
  for (const latex of [
    String.raw`c_{1e^5x+c_{2e^{-2x}}}`,
    String.raw`C_{1e^5x+C_{2e^{-2x}}}`,
    String.raw`y=c_{1e^5x}`,
    String.raw`c_{1e^{\left(5x\right)}}`,
    String.raw`c_{1\cos3x+c_{2\sin3x}}`,
    String.raw`c_{1e^{-x\cos2x+c_{2e^{-x\sin2x}}}}`,
    String.raw`c_{1+c_{2x}}`,
    String.raw`\left(c_{1+c_{2x)e^{x}}}\right)`,
    String.raw`c_{1e^{\frac{x}{2}}}`,
    String.raw`c_{1\cdot e^5x}`,
    // As soon as it can be told: one keystroke past the index.
    String.raw`c_{1e}`,
    String.raw`c_{1x}`,
    String.raw`c_{2x}`,
    String.raw`c_{1+}`,
    String.raw`c_{1-}`,
    String.raw`c_{1(x}`,
    String.raw`c_{1)}`,
    String.raw`c_{1x^2}`,
    String.raw`c_{1\theta}`,
    String.raw`c_{2\pi}`,
    String.raw`c_{1\sqrt{x}}`,
    String.raw`c_{1\left(x+1\right)}`,
    String.raw`c_{\frac12}`,
    String.raw`c_{1,c_2}`,
    String.raw`c_{n\cos x}`,
    String.raw`c_{1\le x}`,
    String.raw`c_{1\times}`,
    String.raw`x_{0+1}`,
    String.raw`x_{0+h}`,
    String.raw`x_{0y}`,
    String.raw`x_{0=1}`,
    String.raw`r_{1=-2}`,
    String.raw`\lambda_{1=2}`,
    String.raw`y_{p=2}`,
    String.raw`y_{p+1}`,
    String.raw`y_{p+c}`,
  ]) assert.equal(subscriptHoldsMore(latex), true, latex);
});

test('an index, a label, a base of a logarithm, and a limit bring up nothing', () => {
  for (const latex of [
    '',
    // The same answers with the caret taken out.
    String.raw`c_1e^{5x}+c_2e^{-2x}`,
    String.raw`c_1e^5x+c_2e^{-2x}`,
    String.raw`c_1e^{\left(5x\right)}+c_2e^{\left(-2x\right)}`,
    String.raw`c_{1}e^{5x}+c_{2}e^{-2x}`,
    String.raw`c_1\cos3x+c_2\sin3x`,
    String.raw`c_1+c_2x`,
    String.raw`\left(c_1+c_2x\right)e^{x}`,
    String.raw`c_1e^{\frac{x}{2}}`,
    // Indices finished pages key, or a learner types.
    String.raw`C_1`,
    String.raw`c_{12}`,
    String.raw`x_{10}`,
    String.raw`x_{0}`,
    String.raw`\theta_{0}`,
    String.raw`a_{n}`,
    String.raw`a_{n+1}`,
    String.raw`a_{n-1}`,
    String.raw`a_{n+2}`,
    String.raw`a_{n+}`,
    String.raw`a_{2n}`,
    String.raw`a_{2n+1}`,
    String.raw`x_{i}`,
    String.raw`x_{i+1}`,
    String.raw`x_{-1}`,
    String.raw`a_{1,2}`,
    String.raw`a_{i,j}`,
    String.raw`a_n=\frac{2}{3}a_{n-1}`,
    String.raw`(n+2)(n+1)a_{n+2}-(n+1)a_{n+1}+a_n=0`,
    // Labels.
    String.raw`F_{x}`,
    String.raw`f_{xy}`,
    String.raw`f_{\times}`,
    String.raw`r_{\min}`,
    String.raw`m_{\tan}=5`,
    String.raw`K_{sp}`,
    String.raw`K_{\text{sp}}`,
    String.raw`\text{p}K_\text{a}`,
    String.raw`v_{\mathrm{avg}}`,
    // The base of a logarithm, as keyed and as the field writes a typed one.
    String.raw`\log_{2}8`,
    String.raw`\log_{\frac{1}{3}}\frac{1}{27}=x`,
    String.raw`\log_{x}`,
    String.raw`\log_{10x}`,
    String.raw`\log_{_2x}`,
    String.raw`\log_{_{2x}}`,
    String.raw`\log_{_{\frac13}27}`,
    // Limits and evaluation bars.
    String.raw`\int_{x=0}^{x=1}f(x)dx`,
    String.raw`\int^{x=1}_{x=0}f(x)dx`,
    String.raw`\int_{\theta=0}^{\theta=\pi}\int_{r=0}^{r=2\sin\theta}r\,dr\,d\theta`,
    String.raw`\int_{-2+\sqrt{y}}^{y-y^3/16}(2x+5y)\,dx`,
    String.raw`\int_{r^2}^r z\,dz`,
    String.raw`\int_{\sin^{-1}(2/3)}^{\pi/2}(2-3\sin\theta)^2\,d\theta`,
    String.raw`\sum_{n=1}^{\infty}a_n`,
    String.raw`\lim_{x\to1^-}f(x)`,
    String.raw`\min_{x\ge0}f`,
    String.raw`\left.x^2\right|_{x=0}^{x=1}`,
    String.raw`x^2\Big|_{x=1}`,
    String.raw`\left[x^2\right]_{0+1}^{2}`,
    // Not a subscript at all.
    String.raw`c_{1e`,
    String.raw`c\_{1e}`,
  ]) assert.equal(subscriptHoldsMore(latex), false, latex);
});

test('the subscript\'s line comes before the fraction\'s and the exponent\'s', () => {
  assert.equal(typingHelp(String.raw`c_{1e^5x+c_{2e^{-2x}}}`), SUBSCRIPT_CARET_HELP);
  assert.equal(typingHelp(String.raw`c_{1+c_{2x}}`), SUBSCRIPT_CARET_HELP);
  // Everything after the index is in the subscript, the later slip too:
  // retyping starts at the subscript.
  assert.equal(typingHelp(String.raw`c_{1e^{x=1}}`), SUBSCRIPT_CARET_HELP, 'an exponent inside the subscript');
  assert.equal(typingHelp(String.raw`c_{1=\frac{2}{3,c_2=1}}`), SUBSCRIPT_CARET_HELP, 'a fraction inside the subscript');
  assert.equal(typingHelp(String.raw`\frac{1}{2,3}+c_{1x}`), SUBSCRIPT_CARET_HELP, 'a fraction beside it');
  // With the subscript left, the other two are as they were.
  assert.equal(typingHelp(String.raw`c_1e^{x=1}`), EXPONENT_CARET_HELP);
  assert.equal(typingHelp(String.raw`c_1=\frac{2}{3,c_2=1}`), FRACTION_CARET_HELP);
  assert.equal(typingHelp(String.raw`a_{n+1}=\frac{1}{2,3}`), FRACTION_CARET_HELP);
  assert.equal(typingHelp(String.raw`c_1e^{5x}+c_2e^{-2x}`), '');
  assert.equal(typingHelp(String.raw`a_{n+1}`), '');
  assert.match(SUBSCRIPT_CARET_HELP, /right-arrow key \(→\)/);
  assert.match(SUBSCRIPT_CARET_HELP, /leave the subscript/);
  assert.doesNotMatch(SUBSCRIPT_CARET_HELP, /\n/);
});

test('a sum whose lower limit is still its empty box has the line about its limits', () => {
  // What the field holds after `sum`, `suminfty`, and — before the field sent
  // `_` to the lower limit — `sum_n=0` (typed in Chrome, December 23, 2026).
  for (const latex of [
    String.raw`\sum_{\placeholder{}}^{\placeholder{}}`,
    String.raw`\sum_{\placeholder{}}^{\infty}`,
    String.raw`x+\sum_{\placeholder{}}^{\placeholder{}}`,
    String.raw`\sum_{}^{\infty}`,
    String.raw`\sum_{\placeholder{}}^{_{n=0}}`,
    String.raw`\sum_{\placeholder{}}^{\frac{_{n=0}^{\infty}\left(-1\right)^{n}}{n!}x^{\left(2n\right)}}`,
  ]) {
    assert.equal(sumLacksLowerLimit(latex), true, latex);
    assert.equal(typingHelp(latex), SUM_LIMIT_HELP, latex);
    assert.equal(typingHelp(latex, { caret: 'upper-limit' }), SUM_LIMIT_HELP, latex);
  }
  for (const latex of [
    '',
    String.raw`\sum_{n=0}^{\placeholder{}}`,
    String.raw`\sum_{n=0}^{\infty}x^{n}`,
    String.raw`\sum_{n}^{\placeholder{}}`,
    String.raw`\sum_n^{\infty}`,
    String.raw`\sum x`,
    String.raw`\summary_{}`,
    String.raw`\int_{\placeholder{}}^{2xdx}`,
    String.raw`\prod_{\placeholder{}}^{\placeholder{}}`,
  ]) {
    assert.equal(sumLacksLowerLimit(latex), false, latex);
    assert.notEqual(typingHelp(latex), SUM_LIMIT_HELP, latex);
  }
  assert.match(SUM_LIMIT_HELP, /right-arrow key \(→\)/);
  assert.match(SUM_LIMIT_HELP, /upper limit.*lower limit/);
  assert.doesNotMatch(SUM_LIMIT_HELP, /\n/);
});

test('the line about a sum\'s limits goes when the caret has left the upper limit, and comes before the others', () => {
  const opened = String.raw`\sum_{\placeholder{}}^{\placeholder{}}`;
  assert.equal(typingHelp(opened, { caret: 'elsewhere' }), '', 'the caret sent to the lower limit');
  assert.equal(typingHelp(opened, {}), SUM_LIMIT_HELP, 'the caret not known');
  assert.equal(typingHelp(String.raw`c_{1x}+\sum_{\placeholder{}}^{\placeholder{}}`, { caret: 'upper-limit' }), SUM_LIMIT_HELP);
  assert.equal(typingHelp(String.raw`c_{1x}+\sum_{\placeholder{}}^{\placeholder{}}`, { caret: 'elsewhere' }), SUBSCRIPT_CARET_HELP);
  assert.equal(typingHelp(String.raw`\sum_{n=0}^{\infty}c_{1x}`, { caret: 'elsewhere' }), SUBSCRIPT_CARET_HELP);
});

test('a `_` typed at a sum is no subscript left too late', () => {
  for (const latex of [
    // In the upper limit, before the field sent the key to the lower one.
    String.raw`\sum_{\placeholder{}}^{_{n=0}}`,
    String.raw`\sum_{\placeholder{}}^{_{n=0}^{\infty}\left(-1\right)^{n}}`,
    String.raw`\int_{x}^{_0^1}`,
    String.raw`\int_{4d\theta}^{_{0}^{2\pi}}`,
    // A subscript on nothing.
    String.raw`_{n=0}`,
    String.raw`x^{_{n=0}}`,
    // A capital sigma typed for the sign.
    String.raw`\Sigma_{n=0}^{\infty}\left(-1\right)^{n}`,
    String.raw`\frac{\Sigma_{n=0}^{\infty}\left(-1\right)^{n}}{n!}x^{\left(2n\right)}`,
  ]) assert.equal(subscriptHoldsMore(latex), false, latex);
  // An index left too late under a sum's own term is still one.
  assert.equal(subscriptHoldsMore(String.raw`\sum_{n=0}^{\infty}a_{nx^n}`), true);
  assert.equal(typingHelp(String.raw`\Sigma_{n=0}^{\infty}x^{n}`), '');
});

// Physics 1's Chapter 5 Review, 107(a) and 101 (December 27, 2026): the line
// above a vector's field says "type it with the unit vectors, as in 3i-4j".
test('a unit vector in a denominator or an exponent is the caret left behind, where the key is a vector', () => {
  const S = String.raw;
  const [letters, numbers] = [S`\langle \frac{5.00}{m},\frac{3.00}{m}\rangle`, S`\langle -2.5\times10^{2},-4.3\times10^{2}\rangle`].map((answer) => unitVectorLetters({ answer }));
  assert.deepEqual([letters, numbers], ['ijk', 'ijk']);
  assert.equal(unitVectorLetters({ answer: '3i-4j', form: 'unit-vector-form decimal' }), 'ijk');
  assert.equal(unitVectorLetters({ answer: S`\langle \frac{a}{k},b\rangle` }), 'ij', 'a constant the key writes is a letter');
  assert.equal(unitVectorLetters({ answer: S`\langle \sin t,\frac{1}{\sqrt{2}}\rangle` }), 'ijk', 'the i of \\sin is no letter');
  for (const answer of [S`\frac{1}{k}`, '3x', '', undefined]) assert.equal(unitVectorLetters({ answer }), '');
  for (const latex of [S`\frac{5}{\operatorname{mi}+\frac{3}{mj}}`, S`\frac{5}{\operatorname{\mathrm{mi}}+\frac{3}{mj}}`, S`\frac{5}{\operatorname{\mathrm{mi}}}`, S`\frac{5}{mi+\frac{3}{mj}}`, S`\frac{3}{5i-\frac{4}{5j}}`, S`\frac{5}{m\hat{i}}`, S`\frac{5}{m\hat{\mathbf{i}}}`, S`2i+\frac{3}{4k}`]) {
    assert.equal(typingHelp(latex, { unitVectors: 'ijk' }), FRACTION_UNIT_VECTOR_HELP, latex);
    assert.equal(typingHelp(latex), '', `${latex}, no vector`);
  }
  for (const latex of [S`-2.5\cdot10^{2i-4.3\cdot10^{2j}}`, S`e^{2ti}`]) assert.equal(typingHelp(latex, { unitVectors: 'ijk' }), EXPONENT_UNIT_VECTOR_HELP, latex);
  assert.equal(typingHelp(S`\langle\frac{5}{m,\frac{3}{m>}}`, { unitVectors: 'ijk' }), FRACTION_CARET_HELP, 'the separator’s own line first');
  // Where the letter belongs: after the fraction, on top of it, in a unit, a command, or parentheses; and a k the key writes.
  for (const latex of [S`\frac{5}{m}i+\frac{3}{m}j`, S`\frac{5i+3j}{m}`, S`10^{2}i`, S`\frac{5N}{\operatorname{kg}}`, S`\frac{5N}{\operatorname{\mathrm{kg}}}`, S`\frac{5}{\mathrm{min}}`, S`\frac{5N}{kg}i`, S`\frac{1}{\sin t}i`, S`\frac{1}{\pi}i`, S`\frac{1}{\min}`, S`\frac{1}{\left(i\right)}`]) {
    assert.equal(typingHelp(latex, { unitVectors: 'ijk' }), '', latex);
  }
  assert.equal(typingHelp(S`\frac{a}{k}i`, { unitVectors: 'ij' }), '');
});

// Physics 1's Chapter 6 Review, Problem 125 (December 27, 2026): F/4 − μ_k g.
test('a letter run on after a name the item gives is the caret left in the subscript', () => {
  const S = String.raw;
  const names = [S`\mu_k`, 'R_E'];
  for (const latex of [S`\frac{F}{4}-\mu_{kg}`, S`\frac{F}{4}-\mu_{\operatorname{\mathrm{kg}}}`, S`\mu_{\operatorname{kg}}`, S`4R_{Ex}`]) {
    assert.equal(typingHelp(latex, { names }), SUBSCRIPT_CARET_HELP, latex);
    assert.equal(typingHelp(latex), '', `${latex}, a label where the item gives no such name`);
  }
  for (const latex of [S`\frac{F}{4}-\mu_{k}g`, S`\mu_k g`, S`\mu_{\text{kg}}`, S`\mu_{sg}`, S`v_{kg}`, S`9.8\operatorname{\mathrm{kg}}`]) assert.equal(typingHelp(latex, { names }), '', latex);
});

test('a sign after a number alone in a denominator, where the key adds to a fraction over a number', () => {
  const S = String.raw;
  for (const answer of [S`\frac{F}{4}-\mu_k g`, S`\frac{x^{3}}{3}+C`, S`\frac{e^{x^{2}}}{2}+C`]) assert.equal(addsToFraction({ answer }), true, answer);
  for (const answer of [S`\frac{F}{4}`, S`\frac{1}{x}+1`, S`\frac{1}{2}+\frac{1}{x-1}`, 'x-3', '', undefined]) assert.equal(addsToFraction({ answer }), false, answer);
  assert.equal(addsToFraction({ answer: S`\frac{1}{2}+x`, accept: S`\frac{1}{2-x}` }), false, 'a sum under a bar in an accepted form');
  for (const latex of [S`\frac{F}{4-\mu_{k}g}`, S`\frac{F}{4-g}\mu_{k}`, S`\frac{F}{4-}`, S`\frac{F}{4+x}`]) {
    assert.equal(typingHelp(latex, { addsToFraction: true }), FRACTION_SIGN_HELP, latex);
    assert.equal(typingHelp(latex), '', latex);
  }
  for (const latex of [S`\frac{F}{4}-\mu_{k}g`, S`\frac{F}{\left(4-x\right)}`, S`\frac{F}{x-4}`, S`\frac{F-4x}{4}`, S`\frac{1}{-2}`]) assert.equal(typingHelp(latex, { addsToFraction: true }), '', latex);
  // The caret still lowered comes first.
  assert.equal(typingHelp(S`\frac{F}{4-\mu_{kg}}`, { addsToFraction: true, names: [S`\mu_k`] }), SUBSCRIPT_CARET_HELP);
});
