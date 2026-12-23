import { test, expect } from '@playwright/test';
import { focusMathField, gotoBuiltPage } from './helpers.mjs';

/**
 * Calculus Volume 3, Chapter 5, as a learner meets it: answers typed key by
 * key into the real MathLive field (a region's bounds as a chained
 * inequality, an exact value with e or ln in it, a list of named moments, a
 * rounded sum, a Jacobian, an inverse transformation), a choice among
 * iterated integrals, and the figures: a contour map with a number on every
 * curve, solids in space, and no page that logs an error (December 23, 2026).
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

const feedback = (card) => card.locator('.ap-fillin-feedback');

test('5.2: bounds with a variable in them grade correct, an unreduced bound is a matter of form, and a wrong one is incorrect', async ({ page }) => {
  // Keyed y/2 ≤ x ≤ √y.
  await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/02-double-integrals-over-general-regions/');
  const bounds = page.locator('fill-in[data-question*="as Type II. Enter the inequality for $x$ in terms of $y,$"]');
  expect(await typeAndCheck(page, bounds, 'y/2→<=x<=sqrty')).toBe('\\frac{y}{2}\\le x\\le\\sqrt{y}');
  await expectStatus(bounds, 'correct');
  await expect(feedback(bounds)).toHaveText(/^Correct\b/);

  await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/02-double-integrals-over-general-regions/');
  expect(await typeAndCheck(page, bounds, '2y/4→<=x<=sqrty')).toBe('\\frac{2y}{4}\\le x\\le\\sqrt{y}');
  await expectStatus(bounds, 'form');
  await expect(feedback(bounds)).toHaveText(/^That value is right/);

  await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/02-double-integrals-over-general-regions/');
  await typeAndCheck(page, bounds, 'y/3→<=x<=sqrty');
  await expectStatus(bounds, 'incorrect');
});

test('5.3: the bounds of r in terms of θ grade correct, an uncombined bound is a matter of form, and the wrong function is incorrect', async ({ page }) => {
  // Keyed 0 ≤ r ≤ 4 sin θ.
  await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/03-double-integrals-in-polar-coordinates/');
  const bounds = page.locator('fill-in[data-question^="Express the region $D="][data-question*="le4y"][data-question*="Enter the inequality for $r,$"]');
  expect(await typeAndCheck(page, bounds, '0<=r<=4sintheta')).toBe('0\\le r\\le4\\sin\\theta');
  await expectStatus(bounds, 'correct');

  await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/03-double-integrals-in-polar-coordinates/');
  await typeAndCheck(page, bounds, '0<=r<=3sintheta+sintheta');
  await expectStatus(bounds, 'form');
  await expect(feedback(bounds)).toHaveText(/like terms combined/);

  await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/03-double-integrals-in-polar-coordinates/');
  await typeAndCheck(page, bounds, '0<=r<=4costheta');
  await expectStatus(bounds, 'incorrect');
});

test('5.5: the bounds of θ from 0, and of z between two surfaces, grade correct, and a wrong end does not', async ({ page }) => {
  await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/05-triple-integrals-in-cylindrical-and-spherical-coordinates/');
  // Keyed 0 ≤ θ ≤ π/2, then 9 − 3r² ≤ z ≤ 20 − r(cos θ + sin θ).
  const angle = page.locator('fill-in[data-question*="$z=9-3r^2,$"][data-answer-form*="radians"]');
  const height = page.locator('fill-in[data-question*="$z=9-3r^2,$"][data-question*="enter the inequality for $z$ in terms of"]');
  expect(await typeAndCheck(page, angle, '0<=theta<=pi/2')).toBe('0\\le\\theta\\le\\frac{\\pi}{2}');
  await expectStatus(angle, 'correct');
  expect(await typeAndCheck(page, height, '9-3r^2<=z<=20-r(costheta+sintheta)')).toBe('9-3r^2\\le z\\le20-r\\left(\\cos\\theta+\\sin\\theta\\right)');
  await expectStatus(height, 'correct');

  await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/05-triple-integrals-in-cylindrical-and-spherical-coordinates/');
  await typeAndCheck(page, angle, '0<=theta<=pi');
  await expectStatus(angle, 'incorrect');
  await typeAndCheck(page, height, '0<=z<=20-r(costheta+sintheta)');
  await expectStatus(height, 'incorrect');
});

test('5.3: bounds that start with a fraction need the right-arrow key, and the line under the field says so while they do', async ({ page }) => {
  // Keyed π/2 ≤ θ ≤ π.
  await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/03-double-integrals-in-polar-coordinates/');
  const bounds = page.locator('fill-in[data-question*="that lies in the second quadrant"][data-question*="Enter the inequality for $"][data-answer-form*="radians"]');
  const help = bounds.locator('.ap-fillin-help');
  const field = bounds.locator('math-field');
  await expect(bounds).toHaveCount(1);
  await focusMathField(page, field);
  await page.keyboard.type('pi/2', { delay: 20 });
  await expect(help).toHaveText('');
  await page.keyboard.type('<=theta<=pi', { delay: 20 });
  expect(await field.evaluate((el) => el.value)).toBe('\\frac{\\pi}{2\\le\\theta\\le\\pi}');
  await expect(help).toHaveText(/right-arrow key .*inequality sign/);
  await bounds.getByRole('button', { name: /check/i }).click();
  await expectStatus(bounds, 'invalid');
  await expect(help).toHaveText(/right-arrow key/);

  await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/03-double-integrals-in-polar-coordinates/');
  expect(await typeAndCheck(page, bounds, 'pi/2→<=theta<=pi')).toBe('\\frac{\\pi}{2}\\le\\theta\\le\\pi');
  await expectStatus(bounds, 'correct');
  await expect(help).toHaveText('');

  await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/03-double-integrals-in-polar-coordinates/');
  await typeAndCheck(page, bounds, 'pi/2→<=theta<=2pi');
  await expectStatus(bounds, 'incorrect');
});

test('5.2: an exact value with e in it grades correct, and the slash that takes 10e-49 for its numerator shows in the field', async ({ page }) => {
  // Keyed e²/4 + 10e − 49/4.
  await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/02-double-integrals-over-general-regions/');
  const volume = page.locator('fill-in[data-question^="Find the volume of the solid bounded above by $f(x,y)=10-2x+y$"]');
  expect(await typeAndCheck(page, volume, 'e^2→/4→+10*e-49/4')).toBe('\\frac{e^2}{4}+10\\cdot e-\\frac{49}{4}');
  await expectStatus(volume, 'correct');

  await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/02-double-integrals-over-general-regions/');
  expect(await typeAndCheck(page, volume, '(e^2+40e-49)/4')).toBe('\\frac{\\left(e^2+40e-49\\right)}{4}');
  await expectStatus(volume, 'correct');

  // MathLive reads 10e-49 as one number: another value, and it is on screen.
  await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/02-double-integrals-over-general-regions/');
  expect(await typeAndCheck(page, volume, 'e^2→/4→+10e-49/4')).toBe('\\frac{e^2}{4}+\\frac{10e-49}{4}');
  await expectStatus(volume, 'incorrect');
});

test('5.7: half of ln 2 grades correct with the 2 in parentheses or the half first, and ln2/2 is the logarithm of 2/2', async ({ page }) => {
  await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/07-change-of-variables-in-multiple-integrals/');
  const area = page.locator('fill-in[data-question^="Find the area of the region in the first quadrant bounded by the curves $xy=2,$ $xy=3,$"]');
  expect(await typeAndCheck(page, area, 'ln(2)/2')).toBe('\\frac{\\ln\\left(2\\right)}{2}');
  await expectStatus(area, 'correct');

  await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/07-change-of-variables-in-multiple-integrals/');
  expect(await typeAndCheck(page, area, '1/2→ln2')).toBe('\\frac12\\ln2');
  await expectStatus(area, 'correct');

  await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/07-change-of-variables-in-multiple-integrals/');
  expect(await typeAndCheck(page, area, 'ln2/2')).toBe('\\ln\\frac22');
  await expectStatus(area, 'incorrect');
});

test('5.6: moments of inertia are correct bare in the order asked or named in any order, and incorrect under the wrong names', async ({ page }) => {
  // Keyed 243/10, 486/5, 243/2 for I_x, I_y, I_0.
  await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/06-calculating-centers-of-mass-and-moments-of-inertia/');
  const moments = page.locator('fill-in[data-question^="Consider a lamina occupying the triangular region"][data-question*="Find the moments of inertia"][data-question*="(x,y)=xy.$"]');
  expect(await typeAndCheck(page, moments, '243/10→,486/5→,243/2')).toBe('\\frac{243}{10},\\frac{486}{5},\\frac{243}{2}');
  await expectStatus(moments, 'correct');

  await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/06-calculating-centers-of-mass-and-moments-of-inertia/');
  expect(await typeAndCheck(page, moments, 'I_0→=121.5,I_x→=24.3,I_y→=97.2')).toBe('I_0=121.5,I_{x}=24.3,I_{y}=97.2');
  await expectStatus(moments, 'correct');

  await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/06-calculating-centers-of-mass-and-moments-of-inertia/');
  await typeAndCheck(page, moments, 'I_x→=97.2,I_y→=24.3,I_0→=121.5');
  await expectStatus(moments, 'incorrect');

  // The bare values in the order asked, with two of their names exchanged.
  await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/06-calculating-centers-of-mass-and-moments-of-inertia/');
  await typeAndCheck(page, moments, 'I_y→=24.3,I_x→=97.2,I_0→=121.5');
  await expectStatus(moments, 'incorrect');

  await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/06-calculating-centers-of-mass-and-moments-of-inertia/');
  await typeAndCheck(page, moments, '97.2,24.3,121.5');
  await expectStatus(moments, 'incorrect');
});

test('5.4: a midpoint sum is correct to three places or in full, and rounded down it is not', async ({ page }) => {
  await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/04-triple-integrals/');
  const sum = page.locator('fill-in[data-answer="0.313"]');
  await expect(sum).toHaveAttribute('data-accept', '0.3125');
  for (const [typed, status] of [['0.313', 'correct'], ['0.3125', 'correct'], ['0.312', 'incorrect']]) {
    await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/04-triple-integrals/');
    expect(await typeAndCheck(page, sum, typed)).toBe(typed);
    await expectStatus(sum, status);
  }
});

test('5.7: a Jacobian grades correct simplified, the sum before the identity is a matter of form, and the other sign is incorrect', async ({ page }) => {
  // x = v sin(u²), y = v cos(u²): keyed 2uv.
  await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/07-change-of-variables-in-multiple-integrals/');
  const jacobian = page.locator('fill-in[data-answer="2uv"]');
  expect(await typeAndCheck(page, jacobian, '2uv')).toBe('2uv');
  await expectStatus(jacobian, 'correct');

  await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/07-change-of-variables-in-multiple-integrals/');
  expect(await typeAndCheck(page, jacobian, '2uvcos^2→(u^2)+2uvsin^2→(u^2)')).toBe('2uv\\cos^2\\left(u^2\\right)+2uv\\sin^2\\left(u^2\\right)');
  await expectStatus(jacobian, 'form');
  await expect(feedback(jacobian)).toHaveText(/^That value is right/);

  await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/07-change-of-variables-in-multiple-integrals/');
  await typeAndCheck(page, jacobian, '-2uv');
  await expectStatus(jacobian, 'incorrect');
});

test('5.7: an inverse transformation grades correct with u or v first, and incorrect with the two expressions exchanged', async ({ page }) => {
  // Keyed u = (x − 2y)/3, v = (x + y)/3.
  await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/07-change-of-variables-in-multiple-integrals/');
  const inverse = page.locator('fill-in[data-question*="$x=u+2v,$ $y=-u+v,$"]');
  expect(await typeAndCheck(page, inverse, 'u=(x-2y)/3→,v=(x+y)/3')).toBe('u=\\frac{\\left(x-2y\\right)}{3},v=\\frac{\\left(x+y\\right)}{3}');
  await expectStatus(inverse, 'correct');

  await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/07-change-of-variables-in-multiple-integrals/');
  await typeAndCheck(page, inverse, 'v=(x+y)/3→,u=(x-2y)/3');
  await expectStatus(inverse, 'correct');

  await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/07-change-of-variables-in-multiple-integrals/');
  await typeAndCheck(page, inverse, 'u=(x+y)/3→,v=(x-2y)/3');
  await expectStatus(inverse, 'incorrect');
});

test('5.5: among four iterated integrals, the one with the factor r and the right plane is correct, and the one without r is not', async ({ page }) => {
  await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/05-triple-integrals-in-cylindrical-and-spherical-coordinates/');
  const card = page.locator('multiple-choice[data-question^="Consider the region $E$ inside the right circular cylinder with equation"][data-question*="$z=4-y.$"]');
  await expect(card).toHaveCount(1);
  const options = card.locator('.ap-mc-option');
  await expect(options).toHaveCount(4);
  // An option is found by its own TeX, which a selector cannot hold.
  const pick = async (tex) => {
    const index = await options.evaluateAll((els, want) => els.findIndex((el) => el.dataset.value === want), tex);
    expect(index, tex).toBeGreaterThanOrEqual(0);
    await options.nth(index).click();
  };
  const bounds = String.raw`\int_{\theta=0}^{\theta=\pi}\int_{r=0}^{r=2\sin\theta}\int_{z=0}^{z=4-r\sin\theta}f(r,\theta,z)`;
  await pick(String.raw`$${bounds}\,dz\,dr\,d\theta$`);
  await expect(card).toContainText('Not quite');
  await expect(card).not.toContainText('Correct!');
  await pick(String.raw`$${bounds}r\,dz\,dr\,d\theta$`);
  await expect(card).toContainText('Correct!');
});

/* ---------------------------------------------------------------- figures */

/** Every figure of the page has drawn its SVG. */
async function figuresReady(page) {
  await expect
    .poll(async () => page.evaluate(() => {
      const hosts = [...document.querySelectorAll('ap-figure')];
      return hosts.length > 0 && hosts.every((host) => host.querySelector('svg'));
    }), { timeout: 20_000 })
    .toBe(true);
}

/** What the page logs as an error or throws, from now on. */
function collectErrors(page) {
  const errors = [];
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', (error) => errors.push(String(error)));
  return errors;
}

test('5.1: the contour map draws the number of each of its twelve curves, with the curve cut away behind it', async ({ page }) => {
  const errors = collectErrors(page);
  await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/01-double-integrals-over-rectangular-regions/');
  await figuresReady(page);
  const map = page.locator('ap-figure svg[aria-label^="A contour map of f on the rectangle from x = −3 to 6"]');
  await expect(map).toHaveCount(1);
  const levels = ['−4', '−2', '0', '2', '4', '6', '8', '10', '12', '14', '16', '18'];
  const found = await map.evaluate((svg) => {
    const place = (t) => `${t.textContent}@${t.getAttribute('x')},${t.getAttribute('y')}`;
    const all = [...svg.querySelectorAll('text')];
    const drawn = new Set(all.filter((t) => !t.closest('mask')).map(place));
    // One mask holds the halo of each tick digit, the other of each level.
    return [...svg.querySelectorAll('mask')].map((mask) => [...mask.querySelectorAll('text')]
      .map((t) => ({ text: t.textContent, drawn: drawn.has(place(t)) })));
  });
  const labels = found.filter((mask) => mask.some((t) => t.text === '18'));
  expect(labels, 'the mask that holds the levels').toHaveLength(1);
  expect(labels[0].map((t) => t.text).sort()).toEqual([...levels].sort());
  expect(labels[0].filter((t) => !t.drawn), 'levels cut out of a curve and not printed').toEqual([]);
  expect(errors).toEqual([]);
});

test('5.4 and 5.5: a solid in space draws at a readable size', async ({ page }) => {
  const drawn = async (selector) => {
    await figuresReady(page);
    const svg = page.locator(selector);
    await expect(svg).toHaveCount(1);
    const size = await svg.evaluate((el) => {
      const { width, height } = el.getBoundingClientRect();
      return { width, height, strokes: el.querySelectorAll('line, polyline, polygon, path').length };
    });
    expect(size.width).toBeGreaterThan(100);
    expect(size.height).toBeGreaterThan(100);
    expect(size.strokes).toBeGreaterThan(0);
  };
  await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/04-triple-integrals/');
  await drawn('ap-figure svg[aria-label^="The solid tetrahedron E with vertices at the origin"]');
  await gotoBuiltPage(page, '/math/calculus-volume-3/05-multiple-integration/05-triple-integrals-in-cylindrical-and-spherical-coordinates/');
  await drawn('ap-figure svg[aria-label^="The paraboloid z = 2 − x² − y² above the xy‐plane"]');
});

const PAGES = ['01-double-integrals-over-rectangular-regions', '02-double-integrals-over-general-regions',
  '03-double-integrals-in-polar-coordinates', '04-triple-integrals',
  '05-triple-integrals-in-cylindrical-and-spherical-coordinates',
  '06-calculating-centers-of-mass-and-moments-of-inertia', '07-change-of-variables-in-multiple-integrals'];

test('no page of the chapter logs an error while it loads and draws its figures', async ({ page }) => {
  const errors = collectErrors(page);
  for (const slug of PAGES) {
    errors.length = 0;
    await gotoBuiltPage(page, `/math/calculus-volume-3/05-multiple-integration/${slug}/`);
    await figuresReady(page);
    expect(errors, slug).toEqual([]);
  }
});
