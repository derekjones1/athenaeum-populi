import { test, expect } from '@playwright/test';
import { focusMathField, gotoBuiltPage } from './helpers.mjs';

/**
 * The on-screen keyboard's subscript key (lib/math/keyboard-layout.mjs,
 * December 23, 2026). A touch device has no `_`, and Calculus Volume 3
 * chapter 7 asks answers with `c_1` and `c_2` in them, so the first layout
 * has a key for it under the exponent key. Every test here enters its answer
 * on that keyboard alone, at the narrowest width the suites use.
 */

const NARROW = { width: 390, height: 844 };

const KEYS = {
  subscript: '#@_{#?}',
  exponent: '#@^{#0}}',
  e: 'e',
  x: 'x',
};

/** Open the keyboard for one fill-in's field, by the field's own toggle. */
async function openKeyboard(page, card) {
  const field = card.locator('math-field');
  await focusMathField(page, field);
  await field.locator('[part~="virtual-keyboard-toggle"]').click();
  await expect(page.locator('.ML__keyboard .MLK__keycap:visible').first()).toBeVisible();
  return field;
}

/**
 * Tap keys, one after another. A name from KEYS, a digit or a sign is a key
 * of the first layout; `→` and `⌫` are its arrow and its delete key; `abc:c`
 * is a letter of the letters layout, and the keyboard is put back on the
 * first layout after it.
 */
async function tap(page, ...keys) {
  const keyboard = page.locator('.ML__keyboard');
  for (const key of keys) {
    if (key.startsWith('abc:')) {
      const letter = key.slice(4);
      await keyboard.locator('.MLK__toolbar .layer-switch:visible', { hasText: 'abc' }).click();
      await keyboard.locator('.MLK__keycap:visible', { hasText: new RegExp(`^${letter}${letter.toUpperCase()}$`) }).click();
      await keyboard.locator('.MLK__toolbar .layer-switch:visible', { hasText: '123' }).click();
    } else if (key === '→') await keyboard.locator('.MLK__row > [data-command*="moveToNextChar"]:visible').click();
    else if (key === '⌫') await keyboard.locator('.MLK__row > [data-command*="deleteBackward"]:visible').click();
    else {
      const value = (KEYS[key] ?? key).replace(/\\/g, '\\\\');
      await keyboard.locator(`.MLK__keycap:visible[data-keycap-value="${value}"]`).click();
    }
  }
}

test('the subscript key is named, stands under the exponent key, and the keyboard still fits a narrow screen', async ({ page }) => {
  await page.setViewportSize(NARROW);
  await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/07-cylindrical-and-spherical-coordinates/');
  await openKeyboard(page, page.locator('fill-in[data-question*="{3},2).$ Enter $(r,"]'));
  const keyboard = page.locator('.ML__keyboard');
  const subscript = keyboard.locator(`.MLK__keycap:visible[data-keycap-value="${KEYS.subscript}"]`);
  await expect(subscript).toHaveCount(1);
  await expect(subscript).toHaveAttribute('aria-label', 'subscript');
  await expect(subscript).toHaveAttribute('data-tooltip', 'subscript');

  // Both keys read in one moment: the keyboard slides up as it opens.
  const [exponent, box] = await page.evaluate(([up, down]) => [up, down].map((value) => {
    const key = [...document.querySelectorAll('.ML__keyboard .MLK__keycap')]
      .find((el) => el.offsetParent !== null && el.dataset.keycapValue === value);
    const { x, y, width, height } = key.getBoundingClientRect();
    return { x, y, width, height };
  }), [KEYS.exponent, KEYS.subscript]);
  expect(Math.round(box.x), 'the same column as the exponent key').toBe(Math.round(exponent.x));
  expect(Math.round(box.width), 'as wide as the exponent key').toBe(Math.round(exponent.width));
  expect(box.y, 'the row below').toBeGreaterThan(exponent.y + exponent.height - 1);
  expect(box.y).toBeLessThan(exponent.y + 2 * exponent.height);

  // Every key of the layout inside the screen, every row ending at its edge
  // or before, and the page no wider than it was.
  const fit = await page.evaluate(() => {
    const board = document.querySelector('.ML__keyboard');
    const shown = (el) => el.offsetParent !== null;
    // The arrows, the delete key and Shift are keys too, without the keycap's class.
    const keys = [...board.querySelectorAll('.MLK__row > :not(.separator)')].filter(shown).map((el) => el.getBoundingClientRect());
    const rows = [...board.querySelectorAll('.MLK__row')].filter(shown).map((el) => el.getBoundingClientRect());
    return {
      keys: keys.length,
      left: Math.min(...keys.map((r) => r.left)),
      right: Math.max(...keys.map((r) => r.right)),
      rows: rows.map((r) => Math.round(r.right)),
      narrowest: Math.min(...keys.map((r) => r.width)),
      page: document.documentElement.scrollWidth,
    };
  });
  expect(fit.keys, 'the keys of MathLive\'s numeric layout, one for one').toBe(35);
  expect(fit.left).toBeGreaterThanOrEqual(0);
  expect(fit.right).toBeLessThanOrEqual(NARROW.width);
  expect(fit.rows.length).toBe(4);
  for (const right of fit.rows) expect(right).toBeLessThanOrEqual(NARROW.width);
  expect(fit.narrowest, 'no key squeezed thinner than the exponent key').toBeGreaterThanOrEqual(Math.round(exponent.width) - 1);
  expect(fit.page, 'no horizontal scroll').toBe(NARROW.width);
});

test('c, the subscript key, 1, and the keyboard\'s right arrow enter c_1 and leave the subscript', async ({ page }) => {
  await page.setViewportSize(NARROW);
  await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/07-cylindrical-and-spherical-coordinates/');
  const card = page.locator('fill-in[data-question*="{3},2).$ Enter $(r,"]');
  const field = await openKeyboard(page, card);
  await tap(page, 'abc:c', 'subscript', '1', '→');
  expect(await field.evaluate((el) => el.value)).toBe('c_1');
  // Out of the subscript: what comes next stands on the line.
  await tap(page, '+', 'abc:c', 'subscript', '2', '→', 'x');
  expect(await field.evaluate((el) => el.value)).toBe('c_1+c_2x');
  await expect(card.locator('.ap-fillin-help')).toHaveText('');
});

test('a general solution is entered on the keyboard alone, and the line for a subscript comes and goes there too', async ({ page }) => {
  await page.setViewportSize(NARROW);
  await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/07-cylindrical-and-spherical-coordinates/');
  const card = page.locator('fill-in[data-question*="{3},2).$ Enter $(r,"]');
  const help = card.locator('.ap-fillin-help');
  const field = await openKeyboard(page, card);

  // The slip: e tapped with the caret still in the subscript.
  await tap(page, 'abc:c', 'subscript', '1');
  await expect(help).toHaveText('');
  await tap(page, 'e');
  await expect(help).toHaveText('Press the right-arrow key (→) to leave the subscript before typing the rest of the term.');
  await tap(page, '⌫');
  await expect(help).toHaveText('');

  // c_1 e^(5x) + c_2 e^(-2x): an arrow out of each subscript and each exponent.
  await tap(page, '→', 'e', 'exponent', '(', '5', 'x', ')', '→', '+');
  await tap(page, 'abc:c', 'subscript', '2', '→', 'e', 'exponent', '(', '-', '2', 'x', ')', '→');
  await expect(help).toHaveText('');
  expect(await field.evaluate((el) => el.value)).toBe('c_1e^{\\left(5x\\right)}+c_2e^{\\left(-2x\\right)}');
});

test('the keyboard\'s exponent box keeps every key until the arrow, with no parentheses, after its own e key', async ({ page }) => {
  // On a hardware keyboard an exponent takes one digit and leaves; the box
  // this key opens does not. And MathLive's e key wrote `\\exponentialE`, on
  // which the exponent key raised nothing (lib/math/keyboard-layout.mjs).
  await page.setViewportSize(NARROW);
  await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/07-cylindrical-and-spherical-coordinates/');
  const card = page.locator('fill-in[data-question*="{3},2).$ Enter $(r,"]');
  const field = await openKeyboard(page, card);
  await tap(page, 'abc:c', 'subscript', '1', '→', 'e', 'exponent', '5', 'x', '→', '+');
  await tap(page, 'abc:c', 'subscript', '2', '→', 'e', 'exponent', '-', '2', 'x', '→');
  expect(await field.evaluate((el) => el.value)).toBe('c_1e^{5x}+c_2e^{-2x}');
  await expect(card.locator('.ap-fillin-help')).toHaveText('');
});
