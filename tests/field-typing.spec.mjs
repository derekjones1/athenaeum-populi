import { test, expect } from '@playwright/test';
import { focusMathField, gotoBuiltPage } from './helpers.mjs';

/**
 * What the answer field mends as it is typed in (lib/math/field-mending.mjs,
 * December 23, 2026, found typing Calculus Volume 3 chapter 7): a parenthesis
 * after a decimal, and the limits of a sum in the order they are read — with
 * the line of help a sum has while its lower limit is empty
 * (lib/math/fraction-caret.mjs). Typed key by key into the real MathLive
 * field; what is asserted is what the field holds, not a verdict.
 */

/** Type keystrokes; "→" is the right-arrow key, "⇥" Tab. Shift is held where a keyboard needs it. */
async function type(page, keystrokes, { delay = 20 } = {}) {
  for (const key of keystrokes) {
    if (key === '→') await page.keyboard.press('ArrowRight');
    else if (key === '⇥') await page.keyboard.press('Tab');
    else if (/[A-Z~!@#$%^&*()_+{}|:"<>?]/.test(key)) await page.keyboard.press(`Shift+${key}`);
    else await page.keyboard.type(key, { delay });
  }
}

const valueOf = (field) => field.evaluate((el) => el.value);

test('a function\'s parenthesis after a decimal opens as it does after an integer, alone and inside another', async ({ page }) => {
  await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/07-cylindrical-and-spherical-coordinates/');
  const field = page.locator('fill-in[data-question*="{3},2).$ Enter $(r,"] math-field');
  const typed = async (keystrokes, options) => {
    await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/07-cylindrical-and-spherical-coordinates/');
    await focusMathField(page, field);
    await type(page, keystrokes, options);
    return valueOf(field);
  };
  // After an integer, as it always was.
  expect(await typed('(2cos(8t)+1)')).toBe('\\left(2\\cos\\left(8t\\right)+1\\right)');
  // After a decimal: was `\left(0.5\cos\left(8t)+1\right)\right)`.
  expect(await typed('(0.5cos(8t)+1)')).toBe('\\left(0.5\\cos\\left(8t\\right)+1\\right)');
  expect(await typed('0.1cos(14t)')).toBe('0.1\\cos\\left(14t\\right)');
  // As fast as the keys can come: MathLive's own `input` event lags behind.
  expect(await typed('(0.5cos(8t)+1)', { delay: 0 })).toBe('\\left(0.5\\cos\\left(8t\\right)+1\\right)');
  // Section 7.3's exercise 101, as its key is printed.
  expect(await typed('e^(-6t)→(0.051cos(8t)+0.03825sin(8t))-1/20→cos(10t)'))
    .toBe('e^{\\left(-6t\\right)}\\left(0.051\\cos\\left(8t\\right)+0.03825\\sin\\left(8t\\right)\\right)-\\frac{1}{20}\\cos\\left(10t\\right)');
  // A letter or nothing between the decimal and the parenthesis.
  expect(await typed('(0.5x(2x+1)+3)')).toBe('\\left(0.5x\\left(2x+1\\right)+3\\right)');
  expect(await typed('(2.5(8t)+1)')).toBe('\\left(2.5\\left(8t\\right)+1\\right)');
});

test('an arrow key that lands after a bare parenthesis mends nothing', async ({ page }) => {
  await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/07-cylindrical-and-spherical-coordinates/');
  const field = page.locator('fill-in[data-question*="{3},2).$ Enter $(r,"] math-field');
  await focusMathField(page, field);
  await field.evaluate((el) => { el.value = '0.5\\cos(8t)'; el.position = 0; });
  for (let i = 0; i < 9; i += 1) await page.keyboard.press('ArrowRight');
  expect(await valueOf(field)).toBe('0.5\\cos(8t)');
});

test('a sum is typed in the order it is read, and its line of help is there while the caret is in the upper limit', async ({ page }) => {
  await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/07-cylindrical-and-spherical-coordinates/');
  const card = page.locator('fill-in[data-question*="{3},2).$ Enter $(r,"]');
  const help = card.locator('.ap-fillin-help');
  const field = card.locator('math-field');
  await focusMathField(page, field);

  // `sum` opens both boxes, the caret in the upper one: the line says what to do.
  await type(page, 'sum');
  expect(await valueOf(field)).toBe('\\sum_{\\placeholder{}}^{\\placeholder{}}');
  await expect(help).toHaveText('Type the sum’s upper limit, then press the right-arrow key (→) to move to the lower limit.');
  // `_` goes to the lower limit — it lowered a subscript inside the upper one — and the line goes.
  await type(page, '_');
  expect(await valueOf(field)).toBe('\\sum_{\\placeholder{}}^{\\placeholder{}}');
  await expect(help).toHaveText('');
  await type(page, 'n=0');
  expect(await valueOf(field)).toBe('\\sum_{n=0}^{\\placeholder{}}');
  await expect(help).toHaveText('');
  // The arrow leaves the sign; `^` goes back to its upper limit; the arrow leaves again.
  await type(page, '→^infty→(-1)^n→/n!→x^(2n)');
  expect(await valueOf(field)).toBe('\\sum_{n=0}^{\\infty}\\frac{\\left(-1\\right)^{n}}{n!}x^{\\left(2n\\right)}');
  await expect(help).toHaveText('');
});

test('the other orders: no arrow before ^, the field\'s own upper-limit-first, Tab, and an integral', async ({ page }) => {
  await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/07-cylindrical-and-spherical-coordinates/');
  const card = page.locator('fill-in[data-question*="{3},2).$ Enter $(r,"]');
  const help = card.locator('.ap-fillin-help');
  const field = card.locator('math-field');
  const typed = async (keystrokes) => {
    await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/07-cylindrical-and-spherical-coordinates/');
    await focusMathField(page, field);
    await type(page, keystrokes);
    return valueOf(field);
  };
  // As LaTeX is written: `^` typed in the lower limit goes to the upper one.
  expect(await typed('sum_n=0^infty→x^n')).toBe('\\sum_{n=0}^{\\infty}x^{n}');
  await expect(help).toHaveText('');
  // The order the field opens for, untouched: the arrow goes upper, lower, out.
  expect(await typed('suminfty')).toBe('\\sum_{\\placeholder{}}^{\\infty}');
  await expect(help).toHaveText(/upper limit.*right-arrow key .*lower limit/);
  await type(page, '→');
  await expect(help).toHaveText('');
  await type(page, 'n=0→x^n');
  expect(await valueOf(field)).toBe('\\sum_{n=0}^{\\infty}x^{n}');
  expect(await typed('suminfty⇥n=0⇥x^n')).toBe('\\sum_{n=0}^{\\infty}x^{n}');
  // An integral and a product open the same way and take the same keys.
  expect(await typed('int_0→^2pi→4dtheta')).toBe('\\int_0^{2\\pi}4d\\theta');
  await expect(help).toHaveText('');
  expect(await typed('prod_k=1^n→k')).toBe('\\prod_{k=1}^{n}k');
  // A capital sigma is not the sign, and the line for a subscript does not claim it is one.
  expect(await typed('Sigma_n=0')).toBe('\\Sigma_{n=0}');
  await expect(help).toHaveText('');
  // An exponent in a lower limit, with the upper one filled, is an exponent.
  expect(await typed('sumn→k=1^2')).toBe('\\sum_{k=1^2}^{n}');
});

test('on the on-screen keyboard a sum with its limits is the long press of +, filled with the keyboard\'s arrow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/07-cylindrical-and-spherical-coordinates/');
  const card = page.locator('fill-in[data-question*="{3},2).$ Enter $(r,"]');
  const help = card.locator('.ap-fillin-help');
  const field = card.locator('math-field');
  await focusMathField(page, field);
  await field.locator('[part~="virtual-keyboard-toggle"]').click();
  const keyboard = page.locator('.ML__keyboard');
  const key = (value) => keyboard.locator(`.MLK__row > [data-keycap-value="${value}"]:visible`);
  const arrow = keyboard.locator('.MLK__row > [data-command*="moveToNextChar"]:visible');
  await expect(key('+')).toBeVisible();
  // Let the keyboard finish sliding up before pressing and holding.
  await expect.poll(async () => (await key('+').boundingBox()).y).toBeLessThan(844);
  await page.waitForTimeout(500);

  const plus = await key('+').boundingBox();
  await page.mouse.move(plus.x + plus.width / 2, plus.y + plus.height / 2);
  await page.mouse.down();
  const variant = page.locator('.MLK__variant-panel .MLK__keycap').first();
  await expect(variant).toBeVisible();
  const box = await variant.boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 4 });
  await page.mouse.up();
  expect(await valueOf(field)).toBe('\\sum_{\\placeholder{}}^{\\placeholder{}}');
  await expect(help).toHaveText(/upper limit.*right-arrow key .*lower limit/);

  await key('n').click();
  await arrow.click();
  await expect(help).toHaveText('');
  await key('n').click();
  await key('=').click();
  await key('0').click();
  await arrow.click();
  await key('x').click();
  expect(await valueOf(field)).toBe('\\sum_{n=0}^{n}x');
  await expect(help).toHaveText('');
});

test('what every calculus key is typed with: powers and bases of functions, a space, a fraction in parentheses, e and a slash', async ({ page }) => {
  await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/07-cylindrical-and-spherical-coordinates/');
  const field = page.locator('fill-in[data-question*="{3},2).$ Enter $(r,"] math-field');
  await focusMathField(page, field);
  for (const [keys, value] of [
    // A whole number in a function's exponent, then the argument.
    ['sin^2x', '\\sin^2x'],
    ['csc^2(3x)', '\\csc^2\\left(3x\\right)'],
    ['cos^2x-sin^2x', '\\cos^2x-\\sin^2x'],
    ['sin^-1(x/3)+C', '\\sin^{-1}\\left(\\frac{x}{3}\\right)+C'],
    ['sin^2→x', '\\sin^2x'],
    ['sin^(n-1)→x', '\\sin^{\\left(n-1\\right)}x'],
    // A logarithm's base, with and without its _.
    ['log_4(1/16)=-2', '\\log_4\\left(\\frac{1}{16}\\right)=-2'],
    ['log_2x', '\\log_2x'],
    ['log4→x', '\\log_4x'],
    // A space straight inside parentheses stays there.
    ['(x sin x)', '\\left(x\\sin x\\right)'],
    // A bracket closed from inside a fraction or a root closes its own.
    ['(cos(x/2)+1)', '\\left(\\cos\\left(\\frac{x}{2}\\right)+1\\right)'],
    ['(cos(sqrtx)+1)', '\\left(\\cos\\left(\\sqrt{x}\\right)+1\\right)'],
    ['e^(pi/4)→+1', 'e^{\\left(\\frac{\\pi}{4}\\right)}+1'],
    ['[0,pi/2]', '\\left\\lbrack0,\\frac{\\pi}{2}\\right\\rbrack'],
    // e is the number e.
    ['10e-49/4', '10e-\\frac{49}{4}'],
    ['5x-3/4', '5x-\\frac34'],
    // A common logarithm, a mixed number, a power of a primed letter.
    ['2log(x)+3log(y)', '2\\log_{}\\left(x\\right)+3\\log_{}\\left(y\\right)'],
    ['log_(1/3)→9', '\\log_{\\left(\\frac13\\right)}9'],
    ['1 2/3', '1\\frac23'],
    ['12/3', '\\frac{12}{3}'],
    ['x\'^2+3y\'^2-12=0', 'x^{\\prime2}+3y^{\\prime2}-12=0'],
  ]) {
    await field.evaluate((el) => { el.value = ''; el.focus(); });
    await type(page, keys);
    expect(await valueOf(field), keys).toBe(value);
  }
});
