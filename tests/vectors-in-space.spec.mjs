import { test, expect } from '@playwright/test';
import { focusMathField, gotoBuiltPage } from './helpers.mjs';

/**
 * Calculus Volume 3, Chapter 2 prints two typing lines: "type its components
 * between < and >, as in <3,-4>, or use the standard unit vectors, as in
 * 3i-4j" and "To enter ρ, θ, or φ, type rho, theta, or phi." These tests type
 * exactly that, key by key, into the real MathLive field, so the lines stay
 * true: the field must hold what the keyboard gave it and the grader must
 * read it (December 22, 2026).
 */


/** Type into one fill-in on a freshly loaded page; "→" is the right-arrow key. */
async function typeAndCheck(page, card, keystrokes) {
  await expect(card).toHaveCount(1);
  const field = card.locator('math-field');
  await focusMathField(page, field);
  for (const part of keystrokes.split(/(→)/)) {
    if (part === '→') await page.keyboard.press('ArrowRight');
    else if (part) await page.keyboard.type(part, { delay: 20 });
  }
  const value = await field.evaluate((el) => el.value);
  await card.getByRole('button', { name: /check/i }).click();
  return value;
}

/** The component's own state, not page text: "incorrect" contains "correct". */
async function expectStatus(card, status) {
  await expect
    .poll(async () => card.evaluate((el) => el.status), { timeout: 5000 })
    .toBe(status);
}

test('a vector typed between < and > grades correct, a wrong one incorrect, and the other writing is held back', async ({ page }) => {
  await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/01-vectors-in-the-plane/');
  // Keyed ⟨8,−4⟩. Selected by its question: a selector cannot hold the key's
  // backslashes (tools/build/browser-fixtures.test.mjs).
  const bracket = () => page.locator('fill-in[data-question*="PQ}-2"][data-answer-form^="component-form"]');
  // The keyboard's < and > stay as typed; the grader reads them as ⟨ and ⟩.
  expect(await typeAndCheck(page, bracket(), '<8,-4>')).toBe('<8,-4>');
  await expectStatus(bracket(), 'correct');
  await expect(bracket().locator('.ap-fillin-feedback')).toHaveText(/^Correct\b/);

  await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/01-vectors-in-the-plane/');
  await typeAndCheck(page, bracket(), '<-4,8>');
  await expectStatus(bracket(), 'incorrect');

  // The right vector in the writing the item did not ask for is neither.
  await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/01-vectors-in-the-plane/');
  await typeAndCheck(page, bracket(), '8i-4j');
  await expectStatus(bracket(), 'form');
});

test('a vector typed with i, j, and k grades correct, in the plane and in space', async ({ page }) => {
  await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/01-vectors-in-the-plane/');
  const plane = page.locator('fill-in[data-answer="16i-11j"]');
  expect(await typeAndCheck(page, plane, '16i-11j')).toBe('16i-11j');
  await expectStatus(plane, 'correct');

  await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/01-vectors-in-the-plane/');
  await typeAndCheck(page, plane, '16i+11j');
  await expectStatus(plane, 'incorrect');

  await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/05-equations-of-lines-and-planes-in-space/');
  const space = page.locator('fill-in[data-answer="3i-2j+4k"]');
  expect(await typeAndCheck(page, space, '3i-2j+4k')).toBe('3i-2j+4k');
  await expectStatus(space, 'correct');
});

test('the words rho, theta, and phi become the letters, and equations and triples written with them grade correct', async ({ page }) => {
  // Keyed ρcosφ=6, then r=16cosθ, then (2,π/3,2), each selected by its question.
  // MathLive turns "phi" into \phi; the key is written with \varphi.
  await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/07-cylindrical-and-spherical-coordinates/');
  const spherical = page.locator('fill-in[data-question^="The equation $z=6$ of a surface"][data-question$="Enter the equation in spherical coordinates."]');
  expect(await typeAndCheck(page, spherical, 'rhocosphi=6')).toBe('\\rho\\cos\\phi=6');
  await expectStatus(spherical, 'correct');

  // The same surface solved for ρ.
  await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/07-cylindrical-and-spherical-coordinates/');
  expect(await typeAndCheck(page, spherical, 'rho=6secphi')).toBe('\\rho=6\\sec\\phi');
  await expectStatus(spherical, 'correct');

  await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/07-cylindrical-and-spherical-coordinates/');
  const cylindrical = page.locator('fill-in[data-question^="The equation $x^2+y^2-16x=0$ of a surface"]');
  expect(await typeAndCheck(page, cylindrical, 'r=16costheta')).toBe('r=16\\cos\\theta');
  await expectStatus(cylindrical, 'correct');

  // A fraction keeps the caret in its denominator: the right-arrow key leaves
  // it. Without that key the comma lands under the bar and the triple is
  // read as wrong.
  await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/07-cylindrical-and-spherical-coordinates/');
  const triple = page.locator('fill-in[data-question*="{3},2).$ Enter $(r,"]');
  expect(await typeAndCheck(page, triple, '(2,pi/3→,2)')).toBe('\\left(2,\\frac{\\pi}{3},2\\right)');
  await expectStatus(triple, 'correct');
});

test('a comma typed with the caret still under a fraction bar brings up the right-arrow line, and leaving the fraction takes it away', async ({ page }) => {
  // The field's one line of typing help (lib/math/fraction-caret.mjs): shown
  // while a denominator holds a loose comma or equals sign, before any Check.
  await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/07-cylindrical-and-spherical-coordinates/');
  const triple = page.locator('fill-in[data-question*="{3},2).$ Enter $(r,"]');
  const help = triple.locator('.ap-fillin-help');
  const field = triple.locator('math-field');
  await focusMathField(page, field);
  await page.keyboard.type('(2,pi/3', { delay: 20 });
  await expect(help).toHaveText('');
  await page.keyboard.type(',2)', { delay: 20 });
  await expect(help).toHaveText(/right-arrow key/);
  await triple.getByRole('button', { name: /check/i }).click();
  await expect.poll(async () => triple.evaluate((el) => el.status)).not.toBe('correct');
  await expect(help).toHaveText(/right-arrow key/);

  await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/07-cylindrical-and-spherical-coordinates/');
  expect(await typeAndCheck(page, triple, '(2,pi/3→,2)')).toBe('\\left(2,\\frac{\\pi}{3},2\\right)');
  await expectStatus(triple, 'correct');
  await expect(help).toHaveText('');
});

test('an inequality sign typed with the caret still under a fraction bar brings up the same line', async ({ page }) => {
  // `pi/2<=theta<=pi`, the bounds of a region: `<` alone is enough, and the
  // line stays while the field turns `<=` into `\le`.
  await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/07-cylindrical-and-spherical-coordinates/');
  const triple = page.locator('fill-in[data-question*="{3},2).$ Enter $(r,"]');
  const help = triple.locator('.ap-fillin-help');
  const field = triple.locator('math-field');
  await focusMathField(page, field);
  await page.keyboard.type('pi/2', { delay: 20 });
  await expect(help).toHaveText('');
  await page.keyboard.type('<=theta<=pi', { delay: 20 });
  expect(await field.evaluate((el) => el.value)).toBe('\\frac{\\pi}{2\\le\\theta\\le\\pi}');
  await expect(help).toHaveText(/right-arrow key .*inequality sign/);

  await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/07-cylindrical-and-spherical-coordinates/');
  await focusMathField(page, field);
  await page.keyboard.type('pi/2', { delay: 20 });
  await page.keyboard.press('ArrowRight');
  await page.keyboard.type('<=theta<=pi', { delay: 20 });
  expect(await field.evaluate((el) => el.value)).toBe('\\frac{\\pi}{2}\\le\\theta\\le\\pi');
  await expect(help).toHaveText('');
});

test('an inequality sign or an equals sign typed with the caret still in an exponent brings up the line for the exponent', async ({ page }) => {
  // After `e^y` the caret stays raised, so `<=x` joins the exponent
  // (lib/math/fraction-caret.mjs, December 23, 2026). A one-digit exponent
  // leaves by itself, and so brings up nothing.
  await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/07-cylindrical-and-spherical-coordinates/');
  const triple = page.locator('fill-in[data-question*="{3},2).$ Enter $(r,"]');
  const help = triple.locator('.ap-fillin-help');
  const field = triple.locator('math-field');
  await focusMathField(page, field);
  await page.keyboard.type('e^y', { delay: 20 });
  await expect(help).toHaveText('');
  await page.keyboard.type('<=x', { delay: 20 });
  expect(await field.evaluate((el) => el.value)).toBe('e^{y\\le x}');
  await expect(help).toHaveText(/right-arrow key .*leave the exponent/);

  await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/07-cylindrical-and-spherical-coordinates/');
  await focusMathField(page, field);
  await page.keyboard.type('e^y', { delay: 20 });
  await page.keyboard.press('ArrowRight');
  await page.keyboard.type('<=x', { delay: 20 });
  expect(await field.evaluate((el) => el.value)).toBe('e^{y}\\le x');
  await expect(help).toHaveText('');

  await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/07-cylindrical-and-spherical-coordinates/');
  await focusMathField(page, field);
  await page.keyboard.type('e^x=1', { delay: 20 });
  await expect(help).toHaveText(/leave the exponent/);

  await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/07-cylindrical-and-spherical-coordinates/');
  await focusMathField(page, field);
  await page.keyboard.type('x^2=4', { delay: 20 });
  expect(await field.evaluate((el) => el.value)).toBe('x^2=4');
  await expect(help).toHaveText('');
});

test('the rest of a term typed with the caret still in a subscript brings up the line for the subscript, and the arrows keep it away', async ({ page }) => {
  // After `c_1` the caret stays lowered, so the general solution of a
  // second-order equation typed straight through is one long subscript
  // (lib/math/fraction-caret.mjs, December 23, 2026, for Calculus Volume 3
  // chapter 7). The line is there one keystroke past the index.
  await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/07-cylindrical-and-spherical-coordinates/');
  const triple = page.locator('fill-in[data-question*="{3},2).$ Enter $(r,"]');
  const help = triple.locator('.ap-fillin-help');
  const field = triple.locator('math-field');
  await focusMathField(page, field);
  await page.keyboard.type('c_1', { delay: 20 });
  await expect(help).toHaveText('');
  await page.keyboard.type('e', { delay: 20 });
  expect(await field.evaluate((el) => el.value)).toBe('c_{1e}');
  await expect(help).toHaveText('Press the right-arrow key (→) to leave the subscript before typing the rest of the term.');
  await page.keyboard.type('^5x+c_2e^-2x', { delay: 20 });
  expect(await field.evaluate((el) => el.value)).toBe('c_{1e^5x+c_{2e^{-2x}}}');
  await expect(help).toHaveText(/right-arrow key .*leave the subscript/);
  await triple.getByRole('button', { name: /check/i }).click();
  await expect(help).toHaveText(/leave the subscript/);

  // The same answer with the arrows: out of each subscript and each exponent.
  await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/07-cylindrical-and-spherical-coordinates/');
  await focusMathField(page, field);
  for (const part of 'c_1→e^(5x)→+c_2→e^(-2x)'.split(/(→)/)) {
    if (part === '→') await page.keyboard.press('ArrowRight');
    else await page.keyboard.type(part, { delay: 20 });
    await expect(help).toHaveText('');
  }
  expect(await field.evaluate((el) => el.value)).toBe('c_1e^{\\left(5x\\right)}+c_2e^{\\left(-2x\\right)}');

  // Pressing the arrow after the slip does not mend it: the line stays until
  // what the subscript took in is deleted.
  await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/07-cylindrical-and-spherical-coordinates/');
  await focusMathField(page, field);
  await page.keyboard.type('c_1+', { delay: 20 });
  await expect(help).toHaveText(/leave the subscript/);
  await page.keyboard.press('Backspace');
  await expect(help).toHaveText('');
  await page.keyboard.press('ArrowRight');
  await page.keyboard.type('+c_2', { delay: 20 });
  await page.keyboard.press('ArrowRight');
  await page.keyboard.type('x', { delay: 20 });
  expect(await field.evaluate((el) => el.value)).toBe('c_1+c_2x');
  await expect(help).toHaveText('');

  // An index with arithmetic in it is an index: nothing.
  await gotoBuiltPage(page, '/math/calculus-volume-3/02-vectors-in-space/07-cylindrical-and-spherical-coordinates/');
  await focusMathField(page, field);
  await page.keyboard.type('a_n+1', { delay: 20 });
  expect(await field.evaluate((el) => el.value)).toBe('a_{n+1}');
  await expect(help).toHaveText('');
});
