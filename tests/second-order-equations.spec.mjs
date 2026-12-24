import { test, expect } from '@playwright/test';
import { focusMathField, gotoBuiltPage } from './helpers.mjs';

/**
 * Calculus Volume 3, Chapter 7, as a learner meets it: every key of the four
 * sections typed key by key into the real MathLive field, the way the hints
 * of the chapter say — an exponent of more than one character in
 * parentheses, and the right-arrow key while the caret is still inside an
 * exponent, a subscript, a square root, or a fraction, until it is back on
 * the line — and the slips beside them: a subscript or an exponent not left,
 * one arrow where two are needed, a constant of another name, a Σ with its
 * limits (December 23, 2026).
 *
 * Each row holds the keystrokes, the LaTeX the field emits for them, the
 * verdict, and the typing help line, which is empty unless the row names
 * one. `→` is the right-arrow key. A one-digit exponent leaves by itself,
 * so no row that types as the hints say has an arrow after one: under a
 * fraction bar that arrow leaves a parenthesis (the slips of 7.1).
 */

const SUM_LIMIT_HELP = 'Type the sum’s upper limit, then press the right-arrow key (→) to move to the lower limit.';
const SUBSCRIPT_HELP = 'Press the right-arrow key (→) to leave the subscript before typing the rest of the term.';
const EXPONENT_HELP = 'Press the right-arrow key (→) to leave the exponent before typing a comma, =, or an inequality sign.';

/** The keys a keyboard sends with Shift held (tools/build/keyboard-writings.mjs). */
const SHIFTED = /[A-Z~!@#$%^&*()_+{}|:"<>?]/;

/** Type into a focused field, one key at a time. */
async function typeKeys(page, keys) {
  for (const key of keys) {
    // `|` sent without Shift is the backslash on the same key, which opens
    // MathLive's LaTeX mode.
    if (key === '→') await page.keyboard.press('ArrowRight');
    else if (SHIFTED.test(key)) await page.keyboard.press(`Shift+${key}`);
    else await page.keyboard.type(key);
    await page.waitForTimeout(15);
  }
}

/** The component's own state, not page text: "incorrect" contains "correct". */
async function expectStatus(card, status, message) {
  await expect
    .poll(async () => card.evaluate((el) => el.status), { timeout: 5000, message })
    .toBe(status);
}

/**
 * Type each row into its item and check it. The page is loaded once and
 * again whenever a row comes back to an item already typed into; `pre` is a
 * multiple-choice item and the option that opens the row's follow-up.
 */
async function typeRows(page, path, rows) {
  let used = null;
  for (const { card: selector, keys, value, status, help = '', message, pre } of rows) {
    if (!used || used.has(selector)) {
      await gotoBuiltPage(page, path);
      used = new Set();
    }
    used.add(selector);
    if (pre && !used.has(pre[0])) {
      await page.locator(pre[0]).locator(`.ap-mc-option[data-value="${pre[1]}"]`).click();
      used.add(pre[0]);
    }
    const card = page.locator(selector);
    await expect(card, keys).toHaveCount(1);
    const field = card.locator('math-field');
    await focusMathField(page, field);
    await typeKeys(page, keys);
    if (value !== undefined) expect(await field.evaluate((el) => el.value), keys).toBe(value);
    await expect(card.locator('.ap-fillin-help'), keys).toHaveText(help);
    await card.getByRole('button', { name: /check/i }).click();
    await expectStatus(card, status, keys);
    if (message) await expect(card.locator('.ap-fillin-feedback'), keys).toHaveText(message);
  }
}

// An exponent of more than one character in parentheses, and the right-arrow
// key wherever the caret is still inside a subscript, an exponent, a root, or
// a fraction, until it is back on the line: after a denominator, then again
// after the parenthesis of the exponent that holds it. A one-digit exponent
// has left by itself and takes no arrow. A space leaves a subscript as the
// arrow does.
test('7.1: a general solution with c_1 and c_2 grades correct for each kind of root, typed as the hints say', async ({ page }) => {
  const path = '/math/calculus-volume-3/07-second-order-differential-equations/01-second-order-linear-equations/';
  await typeRows(page, path, [
    { card: 'fill-in[data-answer="c_{1}e^{3x}+c_{2}xe^{3x}"]', keys: 'c_1→e^(3x)→+c_2→xe^(3x)', value: 'c_1e^{\\left(3x\\right)}+c_2xe^{\\left(3x\\right)}', status: 'correct', message: /^Correct/ },
    { card: 'fill-in[data-question*="+10y=0.$ Enter the general s"][data-question$="nts $c_1$ and $c_2.$"]', keys: 'e^x→(c_1→cos3x+c_2→sin3x)', value: 'e^{x}\\left(c_1\\cos3x+c_2\\sin3x\\right)', status: 'correct' },
    { card: 'fill-in[data-answer="c_{1}e^{-7x}+c_{2}xe^{-7x}"]', keys: 'c_1→e^(-7x)→+c_2→xe^(-7x)', value: 'c_1e^{\\left(-7x\\right)}+c_2xe^{\\left(-7x\\right)}', status: 'correct' },
    { card: 'fill-in[data-answer="c_{1}e^{5x/2}+c_{2}e^{-x}"]', keys: 'c_1→e^(5x/2→)→+c_2→e^(-x)', value: 'c_1e^{\\left(\\frac{5x}{2}\\right)}+c_2e^{\\left(-x\\right)}', status: 'correct' },
    { card: 'fill-in[data-answer="c_{1}e^{-x/6}+c_{2}xe^{-x/6}"]', keys: 'c_1→e^(-x/6→)→+c_2→xe^(-x/6→)', value: 'c_1e^{\\left(-\\frac{x}{6}\\right)}+c_2xe^{\\left(-\\frac{x}{6}\\right)}', status: 'correct' },
    { card: 'fill-in[data-answer="c_{1}+c_{2}e^{9x}"]', keys: 'c_1→+c_2→e^(9x)', value: 'c_1+c_2e^{\\left(9x\\right)}', status: 'correct' },
    { card: 'fill-in[data-answer="c_{1}e^{-2x}+c_{2}xe^{-2x}"]', keys: 'c_1→e^(-2x)→+c_2→xe^(-2x)', value: 'c_1e^{\\left(-2x\\right)}+c_2xe^{\\left(-2x\\right)}', status: 'correct' },
    { card: 'fill-in[data-question^="Find the general solution to the linear differential equation $y"][data-question*="+y=0.$ Enter the general solution"]', keys: 'e^(-x/2→)→(c_1→cos(sqrt3→x/2→)+c_2→sin(sqrt3→x/2→))', value: 'e^{\\left(-\\frac{x}{2}\\right)}\\left(c_1\\cos\\left(\\frac{\\sqrt3x}{2}\\right)+c_2\\sin\\left(\\frac{\\sqrt3x}{2}\\right)\\right)', status: 'correct' },
    { card: 'fill-in[data-answer="c_{1}e^{-11x}+c_{2}e^{11x}"]', keys: 'c_1→e^(-11x)→+c_2→e^(11x)', value: 'c_1e^{\\left(-11x\\right)}+c_2e^{\\left(11x\\right)}', status: 'correct' },
    { card: 'fill-in[data-question*="+81y=0.$ Enter the general s"][data-question$="nts $c_1$ and $c_2.$"]', keys: 'c_1→cos(9x)+c_2→sin(9x)', value: 'c_1\\cos\\left(9x\\right)+c_2\\sin\\left(9x\\right)', status: 'correct' },
    { card: 'fill-in[data-answer="c_{1}+c_{2}x"]', keys: 'c_1→+c_2→x', value: 'c_1+c_2x', status: 'correct' },
    { card: 'fill-in[data-question*="linear differential equation $3y"]', keys: 'c_1→e^((1+sqrt22→)/3→x)→+c_2→e^((1-sqrt22→)/3→x)', value: 'c_1e^{\\left(\\frac{\\left(1+\\sqrt{22}\\right)}{3}x\\right)}+c_2e^{\\left(\\frac{\\left(1-\\sqrt{22}\\right)}{3}x\\right)}', status: 'correct' },
    // Other right writings of the same solutions.
    { card: 'fill-in[data-question*="+10y=0.$ Enter the general s"][data-question$="nts $c_1$ and $c_2.$"]', keys: 'c_1→e^x→cos(3x)+c_2→e^x→sin(3x)', value: 'c_1e^{x}\\cos\\left(3x\\right)+c_2e^{x}\\sin\\left(3x\\right)', status: 'correct' },
    { card: 'fill-in[data-answer="c_{1}e^{-2x}+c_{2}xe^{-2x}"]', keys: '(c_1→+c_2→x)e^(-2x)', value: '\\left(c_1+c_2x\\right)e^{\\left(-2x\\right)}', status: 'correct' },
    { card: 'fill-in[data-question*="+81y=0.$ Enter the general s"][data-question$="nts $c_1$ and $c_2.$"]', keys: 'c_1→cos9x+c_2→sin9x', value: 'c_1\\cos9x+c_2\\sin9x', status: 'correct' },
    { card: 'fill-in[data-answer="c_{1}e^{-11x}+c_{2}e^{11x}"]', keys: 'c_1 e^(-11x)→+c_2 e^(11x)', value: 'c_1e^{\\left(-11x\\right)}+c_2e^{\\left(11x\\right)}', status: 'correct' },
    { card: 'fill-in[data-answer="c_{1}e^{5x/2}+c_{2}e^{-x}"]', keys: 'c_1→e^(5/2→x)→+c_2→e^(-x)', value: 'c_1e^{\\left(\\frac52x\\right)}+c_2e^{\\left(-x\\right)}', status: 'correct' },
    // The closing parenthesis typed under the bar, then an arrow out of the fraction and one out of the exponent.
    { card: 'fill-in[data-answer="c_{1}e^{5x/2}+c_{2}e^{-x}"]', keys: 'c_1→e^(5x/2)→→+c_2→e^(-x)', value: 'c_1e^{\\left(\\frac{5x}{2}\\right)}+c_2e^{\\left(-x\\right)}', status: 'correct' },
    { card: 'fill-in[data-answer="c_{1}e^{-x/6}+c_{2}xe^{-x/6}"]', keys: 'c_1→e^(-x/6)→→+c_2→xe^(-x/6)', value: 'c_1e^{\\left(-\\frac{x}{6}\\right)}+c_2xe^{\\left(-\\frac{x}{6}\\right)}', status: 'correct' },
  ]);
});

// e^11x is e, then 1 raised, then 1x on the line: nothing the field can
// name as a slip.
test('7.1: a subscript or an exponent not left is told apart: the line for a subscript shows, and a one-digit exponent is a wrong answer with no line', async ({ page }) => {
  const path = '/math/calculus-volume-3/07-second-order-differential-equations/01-second-order-linear-equations/';
  await typeRows(page, path, [
    { card: 'fill-in[data-answer="c_{1}e^{-11x}+c_{2}e^{11x}"]', keys: 'c_1e^-11x+c_2e^11x', value: 'c_{1e^{-11x+c_{2e^11x}}}', status: 'invalid', help: SUBSCRIPT_HELP, message: /^Couldn’t read that as math/ },
    { card: 'fill-in[data-answer="c_{1}e^{-11x}+c_{2}e^{11x}"]', keys: 'c_1e', value: 'c_{1e}', status: 'form', help: SUBSCRIPT_HELP },
    { card: 'fill-in[data-answer="c_{1}e^{-11x}+c_{2}e^{11x}"]', keys: 'c_1→e^-11x→+c_2→e^11x', value: 'c_1e^{-11x}+c_2e^11x', status: 'incorrect', message: /^Not quite/ },
    { card: 'fill-in[data-answer="c_{1}e^{3x}+c_{2}xe^{3x}"]', keys: 'c_1→e^3x+c_2→xe^3x', value: 'c_1e^3x+c_2xe^3x', status: 'incorrect' },
    // One arrow after a fraction in an exponent is enough (field-mending.mjs), and a second does no harm.
    { card: 'fill-in[data-answer="c_{1}e^{5x/2}+c_{2}e^{-x}"]', keys: 'c_1→e^(5x/2)→+c_2→e^(-x)', value: 'c_1e^{\\left(\\frac{5x}{2}\\right)}+c_2e^{\\left(-x\\right)}', status: 'correct' },
    // Under a fraction bar an arrow after a one-digit exponent leaves the parenthesis, and its ) deletes what followed.
    { card: 'fill-in[data-question*="$y(0)=0,$ $y(1)=2.$ Ente"]', keys: '2/(e^6→-e^(-7)→)→e^(6x)→-2/(e^6→-e^(-7)→)→e^(-7x)', value: '\\frac{2}{\\left(e^6\\right)e^{\\left(6x\\right)}-\\frac{2}{\\left(e^6\\right)e^{\\left(-7x\\right)}}}', status: 'incorrect', pre: ['multiple-choice[data-question*="$y(0)=0,$ $y(1)=2.$ How many"]', 'exactly one solution'] },
    { card: 'fill-in[data-answer="4x"]', keys: 'y_1=4x', value: 'y_{1=4x}', status: 'incorrect', help: SUBSCRIPT_HELP },
    { card: 'fill-in[data-answer="4x"]', keys: 'e^x=1', value: 'e^{x=1}', status: 'invalid', help: EXPONENT_HELP },
    { card: 'fill-in[data-answer="4x"]', keys: 'x^2=4', value: 'x^2=4', status: 'incorrect' },
  ]);
});

test('7.1: derivatives, initial-value problems, and decimals grade correct as typed', async ({ page }) => {
  const path = '/math/calculus-volume-3/07-second-order-differential-equations/01-second-order-linear-equations/';
  await typeRows(page, path, [
    { card: 'fill-in[data-answer="4x"]', keys: '4x', value: '4x', status: 'correct' },
    { card: 'fill-in[data-answer="4x"]', keys: 'y\'=4x', value: 'y^{\\prime}=4x', status: 'correct' },
    { card: 'fill-in[data-answer="12e^{-2x}+54e^{-3x}"]', keys: '12e^(-2x)→+54e^(-3x)', value: '12e^{\\left(-2x\\right)}+54e^{\\left(-3x\\right)}', status: 'correct' },
    { card: 'fill-in[data-answer="-e^{-2x}+e^{5x}"]', keys: '-e^(-2x)→+e^(5x)', value: '-e^{\\left(-2x\\right)}+e^{\\left(5x\\right)}', status: 'correct' },
    { card: 'fill-in[data-question*="Solve the following init"]', keys: 'e^x→(2cos3x-sin3x)', value: 'e^{x}\\left(2\\cos3x-\\sin3x\\right)', status: 'correct' },
    { card: 'fill-in[data-answer="te^{-7t}"]', keys: 'te^(-7t)', value: 'te^{\\left(-7t\\right)}', status: 'correct' },
    { card: 'fill-in[data-answer="0.0367"]', keys: '0.0367', value: '0.0367', status: 'correct' },
    { card: 'fill-in[data-answer="0.1490"]', keys: '0.1490', value: '0.1490', status: 'correct' },
    { card: 'fill-in[data-answer="0.1490"]', keys: '0.149', value: '0.149', status: 'correct' },
    { card: 'fill-in[data-answer="-2e^{-2x}+2e^{-3x}"]', keys: '-2e^(-2x)→+2e^(-3x)', value: '-2e^{\\left(-2x\\right)}+2e^{\\left(-3x\\right)}', status: 'correct' },
    { card: 'fill-in[data-question*="(0)=10.$ Enter the solution"][data-question$="n expression in $x.$"]', keys: '3cos(2x)+5sin(2x)', value: '3\\cos\\left(2x\\right)+5\\sin\\left(2x\\right)', status: 'correct' },
    { card: 'fill-in[data-answer="-e^{6x}+2e^{-5x}"]', keys: '-e^(6x)→+2e^(-5x)', value: '-e^{\\left(6x\\right)}+2e^{\\left(-5x\\right)}', status: 'correct' },
    { card: 'fill-in[data-question*="initial-value problem $2"]', keys: '2e^(-x/5→)→+7/5→xe^(-x/5→)', value: '2e^{\\left(-\\frac{x}{5}\\right)}+\\frac75xe^{\\left(-\\frac{x}{5}\\right)}', status: 'correct' },
    { card: 'fill-in[data-question*="initial-value problem $2"]', keys: '2e^(-x/5)→→+7/5→xe^(-x/5)', value: '2e^{\\left(-\\frac{x}{5}\\right)}+\\frac75xe^{\\left(-\\frac{x}{5}\\right)}', status: 'correct' },
    { card: 'fill-in[data-question*=")=-24.$ Enter the solution a"][data-question$="n expression in $x.$"]', keys: '3cos(8x)-3sin(8x)', value: '3\\cos\\left(8x\\right)-3\\sin\\left(8x\\right)', status: 'correct' },
    { card: 'fill-in[data-question*="+15y=0,$ $y(0)=-2,$"]', keys: 'e^((-5/2→)x)→(-2cos(sqrt35→/2→x)+4sqrt35→/35→sin(sqrt35→/2→x))', value: 'e^{\\left(\\left(-\\frac52\\right)x\\right)}\\left(-2\\cos\\left(\\frac{\\sqrt{35}}{2}x\\right)+\\frac{4\\sqrt{35}}{35}\\sin\\left(\\frac{\\sqrt{35}}{2}x\\right)\\right)', status: 'correct' },
    { card: 'fill-in[data-question*="+15y=0,$ $y(0)=-2,$"]', keys: 'e^(-5x/2→)→(-2cos(sqrt35→x/2→)+4/sqrt35→→sin(sqrt35→x/2→))', value: 'e^{\\left(-\\frac{5x}{2}\\right)}\\left(-2\\cos\\left(\\frac{\\sqrt{35}x}{2}\\right)+\\frac{4}{\\sqrt{35}}\\sin\\left(\\frac{\\sqrt{35}x}{2}\\right)\\right)', status: 'correct' },
  ]);
});

// The field writes '' as one double prime and ' as a prime.
test('7.1: a differential equation typed with the apostrophe key grades correct', async ({ page }) => {
  const path = '/math/calculus-volume-3/07-second-order-differential-equations/01-second-order-linear-equations/';
  await typeRows(page, path, [
    { card: 'fill-in[data-question*="solution that is $y=c_1e"]', keys: '5y\'\'+19y\'-4y=0', value: '5y^{\\doubleprime}+19y^{\\prime}-4y=0', status: 'correct' },
  ]);
});

// No arrow after the one-digit exponents e^6 and e^2: each has left by itself.
test('7.1: a boundary-value problem opens after its count of solutions, and its solution grades correct', async ({ page }) => {
  const path = '/math/calculus-volume-3/07-second-order-differential-equations/01-second-order-linear-equations/';
  await typeRows(page, path, [
    { card: 'fill-in[data-question*="$y(0)=0,$ $y(1)=2.$ Ente"]', keys: '2/(e^6-e^(-7)→)→e^(6x)→-2/(e^6-e^(-7)→)→e^(-7x)', value: '\\frac{2}{\\left(e^6-e^{\\left(-7\\right)}\\right)}e^{\\left(6x\\right)}-\\frac{2}{\\left(e^6-e^{\\left(-7\\right)}\\right)}e^{\\left(-7x\\right)}', status: 'correct', pre: ['multiple-choice[data-question*="$y(0)=0,$ $y(1)=2.$ How many"]', 'exactly one solution'] },
    { card: 'fill-in[data-question*="$y(0)=0,$ $y(1)=2.$ Ente"]', keys: '2e^(6x)→/(e^6-e^(-7)→)→-2e^(-7x)→/(e^6-e^(-7)→)', value: '\\frac{2e^{\\left(6x\\right)}}{\\left(e^6-e^{\\left(-7\\right)}\\right)}-\\frac{2e^{\\left(-7x\\right)}}{\\left(e^6-e^{\\left(-7\\right)}\\right)}', status: 'correct', pre: ['multiple-choice[data-question*="$y(0)=0,$ $y(1)=2.$ How many"]', 'exactly one solution'] },
    { card: 'fill-in[data-question*="$y(0)=2,$ $y(1)=-1.$ Ent"]', keys: '2e^(2x)→-(2e^2+1)/e^2→xe^(2x)', value: '2e^{\\left(2x\\right)}-\\frac{\\left(2e^2+1\\right)}{e^2}xe^{\\left(2x\\right)}', status: 'correct', pre: ['multiple-choice[data-question*="$y(0)=2,$ $y(1)=-1.$ How many"]', 'exactly one solution'] },
    { card: 'fill-in[data-question*="Enter the solutions as a"]', keys: '4cos(3x)+Csin(3x)', value: '4\\cos\\left(3x\\right)+C\\sin\\left(3x\\right)', status: 'correct', pre: ['multiple-choice[data-question*="+9y=0,$ $y(0)=4,$"]', 'infinitely many solutions'] },
    { card: 'fill-in[data-question*="Enter the solutions as a"]', keys: '4cos(3x)+c_2→sin(3x)', value: '4\\cos\\left(3x\\right)+c_2\\sin\\left(3x\\right)', status: 'form', message: /arbitrary constant/, pre: ['multiple-choice[data-question*="+9y=0,$ $y(0)=4,$"]', 'infinitely many solutions'] },
  ]);
});

// A fraction before a letter takes the arrow to leave its denominator.
test('7.2: every key of the section grades correct, typed as the hints say', async ({ page }) => {
  const path = '/math/calculus-volume-3/07-second-order-differential-equations/02-nonhomogeneous-linear-equations/';
  await typeRows(page, path, [
    { card: 'fill-in[data-answer="c_{1}e^{-x}+c_{2}e^{4x}-2"]', keys: 'c_1→e^(-x)→+c_2→e^(4x)→-2', value: 'c_1e^{\\left(-x\\right)}+c_2e^{\\left(4x\\right)}-2', status: 'correct' },
    { card: 'fill-in[data-question*="d the general solution to $y"][data-question$="nts $c_1$ and $c_2.$"]', keys: 'c_1→e^(2t)→+c_2→te^(2t)→+sint+cost', value: 'c_1e^{\\left(2t\\right)}+c_2te^{\\left(2t\\right)}+\\sin t+\\cos t', status: 'correct' },
    { card: 'fill-in[data-answer="c_{1}e^{4x}+c_{2}e^{x}-xe^{x}"]', keys: 'c_1→e^(4x)→+c_2→e^x→-xe^x', value: 'c_1e^{\\left(4x\\right)}+c_2e^{x}-xe^{x}', status: 'correct' },
    { card: 'fill-in[data-question*="cos2t.$ Enter the general so"][data-question$="nts $c_1$ and $c_2.$"]', keys: 'c_1→e^(-3t)→+c_2→e^(2t)→-5cos2t+sin2t', value: 'c_1e^{\\left(-3t\\right)}+c_2e^{\\left(2t\\right)}-5\\cos2t+\\sin2t', status: 'correct' },
    { card: 'fill-in[data-question*="Enter $z_1$ as an expres"]', keys: '(3x+3)/(11x^2', value: '\\frac{\\left(3x+3\\right)}{\\left(11x^2\\right)}', status: 'correct' },
    { card: 'fill-in[data-question*="Enter $z_2$ as an expres"]', keys: '(2x+2)/(11x', value: '\\frac{\\left(2x+2\\right)}{\\left(11x\\right)}', status: 'correct' },
    { card: 'fill-in[data-question*="sec x.$ Enter the general so"][data-question$="nts $c_1$ and $c_2.$"]', keys: 'c_1→cosx+c_2→sinx+cosxln|cosx|+xsinx', value: 'c_1\\cos x+c_2\\sin x+\\cos x\\ln\\left|\\cos x\\right|+x\\sin x', status: 'correct' },
    { card: 'fill-in[data-question*="differential equation $x"]', keys: 'c_1→e^t→+c_2→te^t→+te^t→ln|t|', value: 'c_1e^{t}+c_2te^{t}+te^{t}\\ln\\left|t\\right|', status: 'correct' },
    { card: 'fill-in[data-question*="conditions $y(0)=-1,$ $y"]', keys: '-347/343→+4/343→e^(7x)→+2/7→x^2e^(7x)→-4/49→xe^(7x)', value: '-\\frac{347}{343}+\\frac{4}{343}e^{\\left(7x\\right)}+\\frac27x^2e^{\\left(7x\\right)}-\\frac{4}{49}xe^{\\left(7x\\right)}', status: 'correct' },
    { card: 'fill-in[data-question*="conditions $y(0)=-2,$ $y"]', keys: '-57/25→+3/25→e^(5x)→+1/5→xe^(5x)→+4/25→e^(-5x)', value: '-\\frac{57}{25}+\\frac{3}{25}e^{\\left(5x\\right)}+\\frac15xe^{\\left(5x\\right)}+\\frac{4}{25}e^{\\left(-5x\\right)}', status: 'correct' },
    { card: 'fill-in[data-question*="-4y=8$ using the method of u"][data-question$="nts $c_1$ and $c_2.$"]', keys: 'c_1→e^(-4x/3→)→+c_2→e^x→-2', value: 'c_1e^{\\left(-\\frac{4x}{3}\\right)}+c_2e^{x}-2', status: 'correct' },
    { card: 'fill-in[data-question*="16y=e^{-2x}$ using the metho"][data-question$="nts $c_1$ and $c_2.$"]', keys: 'c_1→cos4x+c_2→sin4x+1/20→e^(-2x)', value: 'c_1\\cos4x+c_2\\sin4x+\\frac{1}{20}e^{\\left(-2x\\right)}', status: 'correct' },
    { card: 'fill-in[data-answer="c_{1}e^{2x}+c_{2}xe^{2x}+2x^{2}+5x+4"]', keys: 'c_1→e^(2x)→+c_2→xe^(2x)→+2x^2+5x+4', value: 'c_1e^{\\left(2x\\right)}+c_2xe^{\\left(2x\\right)}+2x^2+5x+4', status: 'correct' },
    { card: 'fill-in[data-question*="os x$ using the method of un"][data-question$="nts $c_1$ and $c_2.$"]', keys: 'c_1→e^(-x)→+c_2→xe^(-x)→+1/2→sinx-1/2→cosx', value: 'c_1e^{\\left(-x\\right)}+c_2xe^{\\left(-x\\right)}+\\frac12\\sin x-\\frac12\\cos x', status: 'correct' },
    { card: 'fill-in[data-question*="cos2x$ using the method of u"][data-question$="nts $c_1$ and $c_2.$"]', keys: 'c_1→cosx+c_2→sinx-1/3→xcos2x-5/9→sin2x', value: 'c_1\\cos x+c_2\\sin x-\\frac13x\\cos2x-\\frac59\\sin2x', status: 'correct' },
    { card: 'fill-in[data-question*="5y=xe^{-5x}+4$ using the met"][data-question$="nts $c_1$ and $c_2.$"]', keys: 'c_1→e^(-5x)→+c_2→xe^(-5x)→+1/6→x^3e^(-5x)→+4/25', value: 'c_1e^{\\left(-5x\\right)}+c_2xe^{\\left(-5x\\right)}+\\frac16x^3e^{\\left(-5x\\right)}+\\frac{4}{25}', status: 'correct' },
    { card: 'fill-in[data-question*="3y=x^2-4x+11.$ Find a partic"][data-question$="n expression in $x.$"]', keys: '-1/3→x^2+4/3→x-35/9', value: '-\\frac13x^2+\\frac43x-\\frac{35}{9}', status: 'correct' },
    { card: 'fill-in[data-question*="form for the particular solution $y_p(x)$ of the equation $2"]', keys: '(1/4→x^2-5/8→x-33/32→)e^(-x)', value: '\\left(\\frac14x^2-\\frac58x-\\frac{33}{32}\\right)e^{\\left(-x\\right)}', status: 'correct' },
    { card: 'fill-in[data-question*="x.$ Find a particular so"]', keys: '(-1/10→x^2-11/25→x-27/250→)e^x→cosx+(-3/10→x^2+2/25→x+39/250→)e^x→sinx', value: '\\left(-\\frac{1}{10}x^2-\\frac{11}{25}x-\\frac{27}{250}\\right)e^{x}\\cos x+\\left(-\\frac{3}{10}x^2+\\frac{2}{25}x+\\frac{39}{250}\\right)e^{x}\\sin x', status: 'correct' },
    { card: 'fill-in[data-question*="^{3x}$ using either the meth"][data-question$="nts $c_1$ and $c_2.$"]', keys: 'c_1→+c_2→e^(-2x)→+1/15→e^(3x)', value: 'c_1+c_2e^{\\left(-2x\\right)}+\\frac{1}{15}e^{\\left(3x\\right)}', status: 'correct' },
    { card: 'fill-in[data-answer="c_{1}e^{2x}+c_{2}e^{-4x}+xe^{2x}"]', keys: 'c_1→e^(2x)→+c_2→e^(-4x)→+xe^(2x)', value: 'c_1e^{\\left(2x\\right)}+c_2e^{\\left(-4x\\right)}+xe^{\\left(2x\\right)}', status: 'correct' },
    { card: 'fill-in[data-question*="-9y=8x$ using the method of"][data-question$="nts $c_1$ and $c_2.$"]', keys: 'c_1→e^(3x)→+c_2→e^(-3x)→-8x/9', value: 'c_1e^{\\left(3x\\right)}+c_2e^{\\left(-3x\\right)}-\\frac{8x}{9}', status: 'correct' },
    { card: 'fill-in[data-question*="i/2,$ using the method of va"][data-question$="nts $c_1$ and $c_2.$"]', keys: 'c_1→cos2x+c_2→sin2x-3/2→xcos2x+3/4→sin2xln(sin2x)', value: 'c_1\\cos2x+c_2\\sin2x-\\frac32x\\cos2x+\\frac34\\sin2x\\ln\\left(\\sin2x\\right)', status: 'correct' },
    { card: 'fill-in[data-question*="solutions, $y_1(x)=x^2$"]', keys: '1/2→+10/3→x^2lnx', value: '\\frac12+\\frac{10}{3}x^2\\ln x', status: 'correct' },
  ]);
});

test('7.2: a logarithm without its absolute value is accepted, and a general solution is not a particular one', async ({ page }) => {
  const path = '/math/calculus-volume-3/07-second-order-differential-equations/02-nonhomogeneous-linear-equations/';
  await typeRows(page, path, [
    { card: 'fill-in[data-question*="sec x.$ Enter the general so"][data-question$="nts $c_1$ and $c_2.$"]', keys: 'c_1→cosx+c_2→sinx+cosxln(cosx)+xsinx', value: 'c_1\\cos x+c_2\\sin x+\\cos x\\ln\\left(\\cos x\\right)+x\\sin x', status: 'correct' },
    { card: 'fill-in[data-question*="differential equation $x"]', keys: 'c_1→e^t→+c_2→te^t→+te^t→lnt', value: 'c_1e^{t}+c_2te^{t}+te^{t}\\ln t', status: 'correct' },
    { card: 'fill-in[data-question*="solutions, $y_1(x)=x^2$"]', keys: 'c_1→x^2+c_2→/x→+1/2→+10/3→x^2lnx', value: 'c_1x^2+\\frac{c_2}{x}+\\frac12+\\frac{10}{3}x^2\\ln x', status: 'incorrect' },
  ]);
});

// e^x-2 with no arrow is e^{x-2}; after a parenthesis one arrow leaves the
// exponent, and a second does no harm.
test('7.2: after an exponent of one letter the arrow matters, and one or two arrows after a fraction in an exponent leave it', async ({ page }) => {
  const path = '/math/calculus-volume-3/07-second-order-differential-equations/02-nonhomogeneous-linear-equations/';
  await typeRows(page, path, [
    { card: 'fill-in[data-question*="-4y=8$ using the method of u"][data-question$="nts $c_1$ and $c_2.$"]', keys: 'c_1→e^(-4x/3→)→+c_2→e^x-2', value: 'c_1e^{\\left(-\\frac{4x}{3}\\right)}+c_2e^{x-2}', status: 'incorrect', message: /^Not quite/ },
    { card: 'fill-in[data-question*="-4y=8$ using the method of u"][data-question$="nts $c_1$ and $c_2.$"]', keys: 'c_1→e^(-4x/3)→→+c_2→e^x→-2', value: 'c_1e^{\\left(-\\frac{4x}{3}\\right)}+c_2e^{x}-2', status: 'correct' },
    { card: 'fill-in[data-question*="-4y=8$ using the method of u"][data-question$="nts $c_1$ and $c_2.$"]', keys: 'c_1→e^(-4x/3)→+c_2→e^x→-2', value: 'c_1e^{\\left(-\\frac{4x}{3}\\right)}+c_2e^{x}-2', status: 'correct' },
  ]);
});

test('7.3: every key of the section grades correct, typed as the hints say, a decimal before cos( inside parentheses too', async ({ page }) => {
  const path = '/math/calculus-volume-3/07-second-order-differential-equations/03-applications/';
  await typeRows(page, path, [
    { card: 'fill-in[data-question*="A 200-g mass stretches a spring 5 cm. Find t"]', keys: '0.1cos(14t)', value: '0.1\\cos\\left(14t\\right)', status: 'correct' },
    { card: 'fill-in[data-question*="A 200-g mass stretches a spring 5 cm. Find t"]', keys: '1/10→cos(14t)', value: '\\frac{1}{10}\\cos\\left(14t\\right)', status: 'correct' },
    { card: 'fill-in[data-question*="A 200-g mass stretches a spring 5 cm. The ma"]', keys: '7/pi', value: '\\frac{7}{\\pi}', status: 'correct' },
    { card: 'fill-in[data-question*="What is the amplitude? E"]', keys: 'sqrt17', value: '\\sqrt{17}', status: 'correct' },
    { card: 'fill-in[data-answer="0.245"]', keys: '0.245', value: '0.245', status: 'correct' },
    { card: 'fill-in[data-question*="is the frequency of moti"]', keys: '2/pi', value: '\\frac{2}{\\pi}', status: 'correct' },
    { card: 'fill-in[data-answer="0.6e^{-2t}-0.2e^{-6t}"]', keys: '0.6e^(-2t)→-0.2e^(-6t)', value: '0.6e^{\\left(-2t\\right)}-0.2e^{\\left(-6t\\right)}', status: 'correct' },
    { card: 'fill-in[data-question*="A 1-lb weight stretches"]', keys: '1/2→e^(-8t)→+4te^(-8t)', value: '\\frac12e^{\\left(-8t\\right)}+4te^{\\left(-8t\\right)}', status: 'correct' },
    { card: 'fill-in[data-question*="stretches a spring 49 cm"]', keys: '-0.24e^(-2t)→cos(4t)-0.12e^(-2t)→sin(4t)', value: '-0.24e^{\\left(-2t\\right)}\\cos\\left(4t\\right)-0.12e^{\\left(-2t\\right)}\\sin\\left(4t\\right)', status: 'correct' },
    { card: 'fill-in[data-question*="applied to the system. F"]', keys: '-1/2→cos(4t)+9/4→sin(4t)+1/2→e^(-2t)→cos(4t)-2e^(-2t)→sin(4t)', value: '-\\frac12\\cos\\left(4t\\right)+\\frac94\\sin\\left(4t\\right)+\\frac12e^{\\left(-2t\\right)}\\cos\\left(4t\\right)-2e^{\\left(-2t\\right)}\\sin\\left(4t\\right)', status: 'correct' },
    { card: 'fill-in[data-question*="damping. What is the tra"]', keys: '1/2→e^(-2t)→cos(4t)-2e^(-2t)→sin(4t)', value: '\\frac12e^{\\left(-2t\\right)}\\cos\\left(4t\\right)-2e^{\\left(-2t\\right)}\\sin\\left(4t\\right)', status: 'correct' },
    { card: 'fill-in[data-question*="damping. What is the ste"]', keys: '-1/2→cos(4t)+9/4→sin(4t)', value: '-\\frac12\\cos\\left(4t\\right)+\\frac94\\sin\\left(4t\\right)', status: 'correct' },
    { card: 'fill-in[data-question*="circuit where $L=1/5$ H,"]', keys: '-25e^(-t)→cos(3t)-7e^(-t)→sin(3t)+25', value: '-25e^{\\left(-t\\right)}\\cos\\left(3t\\right)-7e^{\\left(-t\\right)}\\sin\\left(3t\\right)+25', status: 'correct' },
    { card: 'fill-in[data-question*="a spring 2 ft. Find the"]', keys: '1/6→cos(4t)-2sin(4t)', value: '\\frac16\\cos\\left(4t\\right)-2\\sin\\left(4t\\right)', status: 'correct' },
    { card: 'fill-in[data-question*="8 ft/sec. What is the pe"]', keys: 'pi/2', value: '\\frac{\\pi}{2}', status: 'correct' },
    { card: 'fill-in[data-question*="8 ft/sec. What is the fr"]', keys: '2/pi', value: '\\frac{2}{\\pi}', status: 'correct' },
    { card: 'fill-in[data-question*="A 400-g mass stretches a spring 5 cm. Find t"]', keys: '0.15cos(14t)', value: '0.15\\cos\\left(14t\\right)', status: 'correct' },
    { card: 'fill-in[data-question*="A 400-g mass stretches a spring 5 cm. The ma"]', keys: '7/pi', value: '\\frac{7}{\\pi}', status: 'correct' },
    { card: 'fill-in[data-question*="of 10 m/sec. Find the po"]', keys: '5sin(2t)', value: '5\\sin\\left(2t\\right)', status: 'correct' },
    { card: 'fill-in[data-question*="of 10 m/sec. Find the pe"]', keys: 'pi', value: '\\pi', status: 'correct' },
    { card: 'fill-in[data-question*="of 10 m/sec. Find the fr"]', keys: '1/pi', value: '\\frac{1}{\\pi}', status: 'correct' },
    { card: 'fill-in[data-question*="velocity of 10 m/sec. At"]', keys: 'pi/2', value: '\\frac{\\pi}{2}', status: 'correct' },
    { card: 'fill-in[data-question*="An 800-lb weight (25 slu"]', keys: 'e^(-t/5→)→(20cos(3t)+15sin(3t))', value: 'e^{\\left(-\\frac{t}{5}\\right)}\\left(20\\cos\\left(3t\\right)+15\\sin\\left(3t\\right)\\right)', status: 'correct' },
    { card: 'fill-in[data-answer="5e^{-4t}+10te^{-4t}"]', keys: '5e^(-4t)→+10te^(-4t)', value: '5e^{\\left(-4t\\right)}+10te^{\\left(-4t\\right)}', status: 'correct' },
    { card: 'fill-in[data-question*="A 64-lb weight is attach"]', keys: '7e^(-pi/4→)→/6', value: '\\frac{7e^{\\left(-\\frac{\\pi}{4}\\right)}}{6}', status: 'correct' },
    { card: 'fill-in[data-question*="A mass that weighs 6 lb"]', keys: '1/12→cos(8sqrt2→t)-2sqrt2→/21→sin(8sqrt2→t)+8/21→sin(4t)', value: '\\frac{1}{12}\\cos\\left(8\\sqrt2t\\right)-\\frac{2\\sqrt2}{21}\\sin\\left(8\\sqrt2t\\right)+\\frac{8}{21}\\sin\\left(4t\\right)', status: 'correct' },
    { card: 'fill-in[data-question*="circuit where $L=2$ H, $"]', keys: 'e^(-6t)→(0.051cos(8t)+0.03825sin(8t))-1/20→cos(10t)', value: 'e^{\\left(-6t\\right)}\\left(0.051\\cos\\left(8t\\right)+0.03825\\sin\\left(8t\\right)\\right)-\\frac{1}{20}\\cos\\left(10t\\right)', status: 'correct' },
    { card: 'fill-in[data-answer="e^{-10t}(-32t-5)+5"]', keys: 'e^(-10t)→(-32t-5)+5', value: 'e^{\\left(-10t\\right)}\\left(-32t-5\\right)+5', status: 'correct' },
    { card: 'fill-in[data-answer="2e^{-10t}(160t+9)"]', keys: '2e^(-10t)→(160t+9)', value: '2e^{\\left(-10t\\right)}\\left(160t+9\\right)', status: 'correct' },
    // A fraction in a parenthesized exponent with its ) typed under the bar: two arrows.
    { card: 'fill-in[data-question*="An 800-lb weight (25 slu"]', keys: 'e^(-t/5)→→(20cos(3t)+15sin(3t))', value: 'e^{\\left(-\\frac{t}{5}\\right)}\\left(20\\cos\\left(3t\\right)+15\\sin\\left(3t\\right)\\right)', status: 'correct' },
    { card: 'fill-in[data-question*="A 64-lb weight is attach"]', keys: '7e^(-pi/4)→→/6', value: '\\frac{7e^{\\left(-\\frac{\\pi}{4}\\right)}}{6}', status: 'correct' },
    // Exercise 101 in other writings.
    { card: 'fill-in[data-question*="circuit where $L=2$ H, $"]', keys: '0.051e^(-6t)→cos(8t)+0.03825e^(-6t)→sin(8t)-1/20→cos(10t)', value: '0.051e^{\\left(-6t\\right)}\\cos\\left(8t\\right)+0.03825e^{\\left(-6t\\right)}\\sin\\left(8t\\right)-\\frac{1}{20}\\cos\\left(10t\\right)', status: 'correct' },
    { card: 'fill-in[data-question*="circuit where $L=2$ H, $"]', keys: 'e^(-6t)→(0.051*cos(8t)+0.03825*sin(8t))-1/20→cos(10t)', value: 'e^{\\left(-6t\\right)}\\left(0.051\\cdot\\cos\\left(8t\\right)+0.03825\\cdot\\sin\\left(8t\\right)\\right)-\\frac{1}{20}\\cos\\left(10t\\right)', status: 'correct' },
    { card: 'fill-in[data-question*="circuit where $L=2$ H, $"]', keys: 'e^(-6t)→(0.051cos8t+0.03825sin8t)-1/20→cos(10t)', value: 'e^{\\left(-6t\\right)}\\left(0.051\\cos8t+0.03825\\sin8t\\right)-\\frac{1}{20}\\cos\\left(10t\\right)', status: 'correct' },
    { card: 'fill-in[data-question*="A 200-g mass stretches a spring 5 cm. Find t"]', keys: '0.1cos14t', value: '0.1\\cos14t', status: 'correct' },
  ]);
});

// `sum` opens a Σ with the caret in its upper limit and a line of help; `_`
// and `^` go to the limits, so the sum is typed in the order it is read, or
// upper limit, arrow, lower limit, arrow. The subscript line stays silent
// under the Σ. No arrow after the one-digit exponent of (k!)^2.
test('7.4: a power series typed in the order it is read grades correct, with the line of help for the upper limit and none for a subscript under the Σ', async ({ page }) => {
  const path = '/math/calculus-volume-3/07-second-order-differential-equations/04-series-solutions-of-differential-equations/';
  await typeRows(page, path, [
    { card: 'fill-in[data-question*="+2xy=0.$ Take $a_0=1$ and en"][data-question$=" summation notation."]', keys: 'sum', value: '\\sum_{\\placeholder{}}^{\\placeholder{}}', status: 'invalid', help: SUM_LIMIT_HELP },
    { card: 'fill-in[data-question*="+2xy=0.$ Take $a_0=1$ and en"][data-question$=" summation notation."]', keys: 'sum_n=0', value: '\\sum_{n=0}^{\\placeholder{}}', status: 'form', message: 'Write the answer in summation notation, as one sum with a Σ.' },
    { card: 'fill-in[data-question*="+2xy=0.$ Take $a_0=1$ and en"][data-question$=" summation notation."]', keys: 'sum_n=0→^infty→(-1)^n→/n!→x^(2n)', value: '\\sum_{n=0}^{\\infty}\\frac{\\left(-1\\right)^{n}}{n!}x^{\\left(2n\\right)}', status: 'correct', message: /^Correct/ },
    { card: 'fill-in[data-question*="Take $a_0=0$ and $a_1=1$"]', keys: '-5sum_n=1→^infty→(-x/5→)^n→/n!', value: '-5\\sum_{n=1}^{\\infty}\\frac{\\left(-\\frac{x}{5}\\right)^{n}}{n!}', status: 'correct' },
    { card: 'fill-in[data-question*="+2xy=0.$ Take $a_0=1$ and en"][data-question$=" summation notation."]', keys: 'suminfty→n=0', value: '\\sum_{n=0}^{\\infty}', status: 'form' },
    { card: 'fill-in[data-question*="+2xy=0.$ Take $a_0=1$ and en"][data-question$=" summation notation."]', keys: 'suminfty→n=0→(-1)^n→/n!→x^(2n)', value: '\\sum_{n=0}^{\\infty}\\frac{\\left(-1\\right)^{n}}{n!}x^{\\left(2n\\right)}', status: 'correct', message: /^Correct/ },
    { card: 'fill-in[data-question*="+2xy=0.$ Take $a_0=1$ and en"][data-question$=" summation notation."]', keys: 'suminfty→n=0→(-1)^n→x^(2n)→/n!', value: '\\sum_{n=0}^{\\infty}\\frac{\\left(-1\\right)^{n}x^{\\left(2n\\right)}}{n!}', status: 'correct' },
    { card: 'fill-in[data-question*="+2xy=0.$ Take $a_0=1$ and en"][data-question$=" summation notation."]', keys: 'suminfty→m=0→(-1)^m→/m!→x^(2m)', value: '\\sum_{m=0}^{\\infty}\\frac{\\left(-1\\right)^{m}}{m!}x^{\\left(2m\\right)}', status: 'correct' },
    { card: 'fill-in[data-question*="+2xy=0.$ Take $a_0=1$ and en"][data-question$=" summation notation."]', keys: 'suminfty→n=0→(-1)^n→/n!→x^2n', value: '\\sum_{n=0}^{\\infty}\\frac{\\left(-1\\right)^{n}}{n!}x^2n', status: 'incorrect' },
    { card: 'fill-in[data-question*="+2xy=0.$ Take $a_0=1$ and en"][data-question$=" summation notation."]', keys: 'x_0=1', value: 'x_{0=1}', status: 'form', help: SUBSCRIPT_HELP },
    { card: 'fill-in[data-question*="of order 0. Take $a_0=1."]', keys: 'suminfty→k=1→(-1)^k→2k/(2^(2k)→(k!)^2)→x^(2k-1)', value: '\\sum_{k=1}^{\\infty}\\frac{\\left(-1\\right)^{k}2k}{\\left(2^{\\left(2k\\right)}\\left(k!\\right)^2\\right)}x^{\\left(2k-1\\right)}', status: 'correct' },
    { card: 'fill-in[data-question*="of order 0. Take $a_0=1."]', keys: 'suminfty→k=1→(-1)^k→2k/2^(2k)→(k!)^2→x^(2k-1)', value: '\\sum_{k=1}^{\\infty}\\frac{\\left(-1\\right)^{k}2k}{2^{\\left(2k\\right)}\\left(k!\\right)^2}x^{\\left(2k-1\\right)}', status: 'correct' },
    { card: 'fill-in[data-question*="Take $a_0=0$ and $a_1=1$"]', keys: '-5suminfty→n=1→(-x/5→)^n→/n!', value: '-5\\sum_{n=1}^{\\infty}\\frac{\\left(-\\frac{x}{5}\\right)^{n}}{n!}', status: 'correct' },
    { card: 'fill-in[data-question*="Take $a_0=0$ and $a_1=1$"]', keys: '-5suminfty→n=1→(-x)^n→/(5^n→n!)', value: '-5\\sum_{n=1}^{\\infty}\\frac{\\left(-x\\right)^{n}}{\\left(5^{n}n!\\right)}', status: 'correct' },
    { card: 'fill-in[data-question*="-2xy=0.$ Take $a_0=1$ and en"][data-question$=" summation notation."]', keys: 'suminfty→n=0→x^(2n)→/n!', value: '\\sum_{n=0}^{\\infty}\\frac{x^{\\left(2n\\right)}}{n!}', status: 'correct' },
    { card: 'fill-in[data-question*="Take $a_0=1$ and $a_1=0$"]', keys: 'suminfty→n=0→x^(2n)→/(2^n→n!)', value: '\\sum_{n=0}^{\\infty}\\frac{x^{\\left(2n\\right)}}{\\left(2^{n}n!\\right)}', status: 'correct' },
  ]);
});

test('7.4: closed forms and a sum of six terms grade correct, and a constant of another name is a matter of form', async ({ page }) => {
  const path = '/math/calculus-volume-3/07-second-order-differential-equations/04-series-solutions-of-differential-equations/';
  await typeRows(page, path, [
    { card: 'fill-in[data-answer="Ce^{-x^{2}}"]', keys: 'Ce^(-x^2)', value: 'Ce^{\\left(-x^2\\right)}', status: 'correct' },
    { card: 'fill-in[data-answer="Ce^{-x^{2}}"]', keys: 'e^(-x^2)', value: 'e^{\\left(-x^2\\right)}', status: 'form' },
    { card: 'fill-in[data-answer="Ce^{-x^{2}}"]', keys: 'c_1→e^(-x^2)', value: 'c_1e^{\\left(-x^2\\right)}', status: 'form' },
    { card: 'fill-in[data-answer="C(x+1)^{3}"]', keys: 'C(x+1)^3', value: 'C\\left(x+1\\right)^3', status: 'correct' },
    { card: 'fill-in[data-answer="c_{0}+c_{1}e^{-x/5}"]', keys: 'c_0→+c_1→e^(-x/5→)', value: 'c_0+c_1e^{\\left(-\\frac{x}{5}\\right)}', status: 'correct' },
    { card: 'fill-in[data-answer="c_{0}+c_{1}e^{-x/5}"]', keys: 'c_1→+c_2→e^(-x/5→)', value: 'c_1+c_2e^{\\left(-\\frac{x}{5}\\right)}', status: 'form' },
    { card: 'fill-in[data-answer="Ce^{x^{2}}"]', keys: 'Ce^(x^2)', value: 'Ce^{\\left(x^2\\right)}', status: 'correct' },
    { card: 'fill-in[data-answer="Cx^{3}"]', keys: 'Cx^3', value: 'Cx^3', status: 'correct' },
    { card: 'fill-in[data-question*="Enter the first six nonz"]', keys: '1-3x+x^3/3→-x^4/2→+x^6/45→-x^7/42', value: '1-3x+\\frac{x^3}{3}-\\frac{x^4}{2}+\\frac{x^6}{45}-\\frac{x^7}{42}', status: 'correct' },
    { card: 'fill-in[data-question*="Enter the first six nonz"]', keys: '1-3x+2x^3/3!→-12x^4/4!→+16x^6/6!→-120x^7/7!', value: '1-3x+\\frac{2x^3}{3!}-\\frac{12x^4}{4!}+\\frac{16x^6}{6!}-\\frac{120x^7}{7!}', status: 'correct' },
  ]);
});

/* ------------------------------------------------------ on-screen keyboard */

test('7.1: a general solution entered on the on-screen keyboard alone grades correct', async ({ page }) => {
  // c, the subscript key, 1, the keyboard's arrow, +, c, subscript, 2, arrow, x.
  await page.setViewportSize({ width: 390, height: 844 });
  await gotoBuiltPage(page, '/math/calculus-volume-3/07-second-order-differential-equations/01-second-order-linear-equations/');
  const card = page.locator('fill-in[data-answer="c_{1}+c_{2}x"]');
  await expect(card).toHaveCount(1);
  const field = card.locator('math-field');
  await focusMathField(page, field);
  await field.locator('[part~="virtual-keyboard-toggle"]').click();
  const keyboard = page.locator('.ML__keyboard');
  await expect(keyboard.locator('.MLK__keycap:visible').first()).toBeVisible();
  const key = (value) => keyboard.locator(`.MLK__keycap:visible[data-keycap-value="${value}"]`);
  const arrow = keyboard.locator('.MLK__row > [data-command*="moveToNextChar"]:visible');
  const letterC = async () => {
    await keyboard.locator('.MLK__toolbar .layer-switch:visible', { hasText: 'abc' }).click();
    await keyboard.locator('.MLK__keycap:visible', { hasText: /^cC$/ }).click();
    await keyboard.locator('.MLK__toolbar .layer-switch:visible', { hasText: '123' }).click();
  };
  await letterC();
  await key('#@_{#?}').click();
  await key('1').click();
  await arrow.click();
  await key('+').click();
  await letterC();
  await key('#@_{#?}').click();
  await key('2').click();
  await arrow.click();
  await key('x').click();
  expect(await field.evaluate((el) => el.value)).toBe('c_1+c_2x');
  await expect(card.locator('.ap-fillin-help')).toHaveText('');
  await card.getByRole('button', { name: /check/i }).click();
  await expectStatus(card, 'correct');
});

/* ------------------------------------------------------------------ pages */

const PAGES = ['01-second-order-linear-equations', '02-nonhomogeneous-linear-equations', '03-applications',
  '04-series-solutions-of-differential-equations'];

test('no page of the chapter logs an error while it loads and draws its figures', async ({ page }) => {
  const errors = [];
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', (error) => errors.push(String(error)));
  for (const slug of PAGES) {
    errors.length = 0;
    await gotoBuiltPage(page, `/math/calculus-volume-3/07-second-order-differential-equations/${slug}/`);
    await expect
      .poll(async () => page.evaluate(() => [...document.querySelectorAll('ap-figure')].every((host) => host.querySelector('svg'))), { timeout: 20_000 })
      .toBe(true);
    expect(errors, slug).toEqual([]);
  }
});
