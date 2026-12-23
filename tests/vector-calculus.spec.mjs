import { test, expect } from '@playwright/test';
import { focusMathField, gotoBuiltPage } from './helpers.mjs';

/**
 * Calculus Volume 3, Chapter 6, as a learner meets it: answers typed key by
 * key into the real MathLive field (a gradient and a curl in angle brackets
 * or with i, j, and k, a zero curl, a label in front, a potential function,
 * a root times π, a parameterization in u and v, an absolute value, a number
 * in scientific notation and one with its unit), a choice between
 * conservative and not, and the figures: vector fields in the plane and in
 * space with their arrows, and no page that logs an error (December 23, 2026).
 */

/**
 * Type into one fill-in on a freshly loaded page; "→" is the right-arrow key.
 * "|" is pressed with Shift held, as on a keyboard: type('|') sends the
 * backslash key without Shift, which opens MathLive's LaTeX mode instead.
 */
async function typeAndCheck(page, card, keystrokes) {
  await expect(card).toHaveCount(1);
  const field = card.locator('math-field');
  await focusMathField(page, field);
  for (const part of keystrokes.split(/([→|])/)) {
    if (part === '→') await page.keyboard.press('ArrowRight');
    else if (part === '|') await page.keyboard.press('Shift+Backslash');
    else if (part) await page.keyboard.type(part, { delay: 20 });
  }
  const value = await field.evaluate((el) => el.value);
  await card.getByRole('button', { name: /check/i }).click();
  return value;
}

/** The component's own state, not page text: "incorrect" contains "correct". */
async function expectStatus(card, status, message) {
  await expect
    .poll(async () => card.evaluate((el) => el.status), { timeout: 5000, message })
    .toBe(status);
}

const feedback = (card) => card.locator('.ap-fillin-feedback');

test('6.1: a gradient typed as a vector grades correct in either writing, and a scalar or a wrong component does not', async ({ page }) => {
  // Keyed ⟨2xy + y, x² + x + 2yz, y²⟩.
  for (const [keys, value, status, message] of [
    ['<2xy+y,x^2+x+2yz,y^2>', '<2xy+y,x^2+x+2yz,y^2>', 'correct', /^Correct/],
    ['(2xy+y)i+(x^2+x+2yz)j+y^2k', '\\left(2xy+y\\right)i+\\left(x^2+x+2yz\\right)j+y^2k', 'correct'],
    ['nablaf=<2xy+y,x^2+x+2yz,y^2>', '\\nabla f=<2xy+y,x^2+x+2yz,y^2>', 'correct'],
    ['2xy+y', '2xy+y', 'incorrect', /^Not quite/],
    ['<2xy+y,x^2+x+yz,y^2>', '<2xy+y,x^2+x+yz,y^2>', 'incorrect', /^Not quite/],
  ]) {
    await gotoBuiltPage(page, '/math/calculus-volume-3/06-vector-calculus/01-vector-fields/');
    const gradient = page.locator('fill-in[data-question^="Find the gradient vector field of the function $f(x,y,z)=x^2y+xy+y^2z.$"]');
    expect(await typeAndCheck(page, gradient, keys), keys).toBe(value);
    await expectStatus(gradient, status, keys);
    if (message) await expect(feedback(gradient), keys).toHaveText(message);
  }
});

test('6.1: a force with every component in scientific notation grades correct, and a wrong sign does not', async ({ page }) => {
  // The right-arrow key leaves each exponent.
  for (const [keys, value, status, message] of [
    ['<-1.49063*10^-18→,4.96876*10^-19→,-9.93753*10^-19→>', '<-1.49063\\cdot10^{-18},4.96876\\cdot10^{-19},-9.93753\\cdot10^{-19}>', 'correct'],
    ['<-1.49063*10^-18→,4.96876*10^-19→,9.93753*10^-19→>', '<-1.49063\\cdot10^{-18},4.96876\\cdot10^{-19},9.93753\\cdot10^{-19}>', 'incorrect'],
  ]) {
    await gotoBuiltPage(page, '/math/calculus-volume-3/06-vector-calculus/01-vector-fields/');
    const force = page.locator('fill-in[data-question^="The mass of asteroid 1"]');
    expect(await typeAndCheck(page, force, keys), keys).toBe(value);
    await expectStatus(force, status, keys);
    if (message) await expect(feedback(force), keys).toHaveText(message);
  }
});

test('6.2: a root times π needs the right-arrow key after the root', async ({ page }) => {
  // Keyed 2√10 π + 2√10 π².
  for (const [keys, value, status, message] of [
    ['2sqrt10→pi+2sqrt10→pi^2', '2\\sqrt{10}\\pi+2\\sqrt{10}\\pi^2', 'correct'],
    ['2sqrt10pi+2sqrt10pi^2', '2\\sqrt{10\\pi+2\\sqrt{10\\pi^2}}', 'incorrect'],
  ]) {
    await gotoBuiltPage(page, '/math/calculus-volume-3/06-vector-calculus/02-line-integrals/');
    const integral = page.locator('fill-in[data-question*="(3t),t"]');
    expect(await typeAndCheck(page, integral, keys), keys).toBe(value);
    await expectStatus(integral, status, keys);
    if (message) await expect(feedback(integral), keys).toHaveText(message);
  }

  // Keyed 18√2 π².
  for (const [keys, value, status, message] of [
    ['18sqrt2→pi^2', '18\\sqrt2\\pi^2', 'correct'],
    ['18sqrt2pi^2', '18\\sqrt{2\\pi^2}', 'incorrect'],
  ]) {
    await gotoBuiltPage(page, '/math/calculus-volume-3/06-vector-calculus/02-line-integrals/');
    const mass = page.locator('fill-in[data-question^="Calculate the mass of a spring"]');
    expect(await typeAndCheck(page, mass, keys), keys).toBe(value);
    await expectStatus(mass, status, keys);
    if (message) await expect(feedback(mass), keys).toHaveText(message);
  }
});

test('6.2: a line integral rounded to three places is correct, and one rounded short, cut off, or of the other sign is not', async ({ page }) => {
  for (const [keys, value, status, message] of [
    ['-1.538', '-1.538', 'correct'],
    ['-1.54', '-1.54', 'incorrect'],
    ['-1.537', '-1.537', 'incorrect'],
    ['1.538', '1.538', 'incorrect'],
  ]) {
    await gotoBuiltPage(page, '/math/calculus-volume-3/06-vector-calculus/02-line-integrals/');
    const rounded = page.locator('fill-in[data-answer="-1.538"]');
    expect(await typeAndCheck(page, rounded, keys), keys).toBe(value);
    await expectStatus(rounded, status, keys);
    if (message) await expect(feedback(rounded), keys).toHaveText(message);
  }
});

test('6.3: a potential function is correct with or without + C or its name, and a wrong term is incorrect', async ({ page }) => {
  // Keyed eˣy³ + xy; the page accepts + C.
  for (const [keys, value, status, message] of [
    ['e^x→y^3→+xy', 'e^{x}y^3+xy', 'correct'],
    ['e^x→y^3→+xy+C', 'e^{x}y^3+xy+C', 'correct'],
    ['f(x,y)=e^x→y^3→+xy', 'f\\left(x,y\\right)=e^{x}y^3+xy', 'correct'],
    ['e^x→y^3→+x', 'e^{x}y^3+x', 'incorrect'],
  ]) {
    await gotoBuiltPage(page, '/math/calculus-volume-3/06-vector-calculus/03-conservative-vector-fields/');
    const potential = page.locator('fill-in[data-answer="e^{x}y^{3}+xy"]');
    expect(await typeAndCheck(page, potential, keys), keys).toBe(value);
    await expectStatus(potential, status, keys);
    if (message) await expect(feedback(potential), keys).toHaveText(message);
  }
});

test('6.3: conservative or not is right on its key and wrong on the other option, and the potential function waits for it', async ({ page }) => {
  await gotoBuiltPage(page, '/math/calculus-volume-3/06-vector-calculus/03-conservative-vector-fields/');
  const potential = page.locator('fill-in[data-answer="3x^{2}+5xy+2y^{2}"]');
  await expect(potential).toHaveCount(1);
  await expect(potential).toBeHidden();
  const yes = page.locator('multiple-choice[data-question^="Determine whether the vector field"][data-question*="(6x+5y)"]');
  await yes.locator('.ap-mc-option[data-value="not conservative"]').click();
  await expect(yes).toContainText('Not quite');
  await expect(yes).not.toContainText('Correct!');
  await yes.locator('.ap-mc-option[data-value="conservative"]').click();
  await expect(yes).toContainText('Correct!');
  const no = page.locator('multiple-choice[data-question^="Determine whether the vector field"][data-question*="(-y+e^x"]');
  await no.locator('.ap-mc-option[data-value="conservative"]').click();
  await expect(no).toContainText('Not quite');
  await expect(no).not.toContainText('Correct!');
  await no.locator('.ap-mc-option[data-value="not conservative"]').click();
  await expect(no).toContainText('Correct!');
  await expect(potential).toBeVisible();
  expect(await typeAndCheck(page, potential, '3x^2→+5xy+2y^2')).toBe('3x^2+5xy+2y^2');
  await expectStatus(potential, 'correct');
});

test('6.4: Green’s theorem gives a negative exact value, and an area with π', async ({ page }) => {
  // Keyed −20π, an exact value.
  for (const [keys, value, status, message] of [
    ['-20pi', '-20\\pi', 'correct'],
    ['20pi', '20\\pi', 'incorrect'],
    ['-62.83', '-62.83', 'incorrect'],
  ]) {
    await gotoBuiltPage(page, '/math/calculus-volume-3/06-vector-calculus/04-greens-theorem/');
    const integral = page.locator('fill-in[data-question*="y^3"][data-question*="-x^3y^2"]');
    expect(await typeAndCheck(page, integral, keys), keys).toBe(value);
    await expectStatus(integral, status, keys);
    if (message) await expect(feedback(integral), keys).toHaveText(message);
  }

  // Keyed 3π/8; without the right-arrow key π joins the denominator.
  for (const [keys, value, status, message] of [
    ['3pi/8', '\\frac{3\\pi}{8}', 'correct'],
    ['3/8→pi', '\\frac38\\pi', 'correct'],
    ['3/8pi', '\\frac{3}{8\\pi}', 'incorrect'],
  ]) {
    await gotoBuiltPage(page, '/math/calculus-volume-3/06-vector-calculus/04-greens-theorem/');
    const area = page.locator('fill-in[data-question*="the region bounded by hypocycloid"]');
    expect(await typeAndCheck(page, area, keys), keys).toBe(value);
    await expectStatus(area, status, keys);
    if (message) await expect(feedback(area), keys).toHaveText(message);
  }
});

test('6.5: a curl grades correct in either writing and with its label first, and swapped components or a sum do not', async ({ page }) => {
  // Keyed ⟨1, x², y²⟩.
  for (const [keys, value, status, message] of [
    ['<1,x^2,y^2>', '<1,x^2,y^2>', 'correct'],
    ['i+x^2j+y^2k', 'i+x^2j+y^2k', 'correct'],
    ['curl F=<1,x^2,y^2>', 'curlF=<1,x^2,y^2>', 'correct'],
    ['nablaxxF=<1,x^2,y^2>', '\\nabla\\times F=<1,x^2,y^2>', 'correct'],
    ['curl F=<1,y^2,x^2>', 'curlF=<1,y^2,x^2>', 'incorrect'],
    ['1+x^2+y^2', '1+x^2+y^2', 'incorrect', /^Not quite/],
  ]) {
    await gotoBuiltPage(page, '/math/calculus-volume-3/06-vector-calculus/05-divergence-and-curl/');
    const curl = page.locator('fill-in[data-question^="Find the curl of"][data-question*="(x,y,z)=x^2z"]');
    expect(await typeAndCheck(page, curl, keys), keys).toBe(value);
    await expectStatus(curl, status, keys);
    if (message) await expect(feedback(curl), keys).toHaveText(message);
  }
});

test('6.5: a zero curl is the zero vector, and a bare 0 is a matter of form', async ({ page }) => {
  for (const [keys, value, status, message] of [
    ['<0,0,0>', '<0,0,0>', 'correct'],
    ['0i+0j+0k', '0i+0j+0k', 'correct'],
    ['0', '0', 'form', /^That vector is right — now write it in component form/],
    ['<0,0,1>', '<0,0,1>', 'incorrect'],
  ]) {
    await gotoBuiltPage(page, '/math/calculus-volume-3/06-vector-calculus/05-divergence-and-curl/');
    const zero = page.locator('fill-in[data-question^="Use $"][data-question$="{r}$ as a vector."]');
    expect(await typeAndCheck(page, zero, keys), keys).toBe(value);
    await expectStatus(zero, status, keys);
    if (message) await expect(feedback(zero), keys).toHaveText(message);
  }
});

test('6.5: the divergence of a cross product grades correct with div(F×G)= in front, and a wrong sign does not', async ({ page }) => {
  for (const [keys, value, status, message] of [
    ['2z+3x', '2z+3x', 'correct'],
    ['div(FxxG)=2z+3x', 'div\\left(F\\times G\\right)=2z+3x', 'correct'],
    ['nabla*(FxxG)=2z+3x', '\\nabla\\cdot\\left(F\\times G\\right)=2z+3x', 'correct'],
    ['div(FxxG)=2z-3x', 'div\\left(F\\times G\\right)=2z-3x', 'incorrect'],
  ]) {
    await gotoBuiltPage(page, '/math/calculus-volume-3/06-vector-calculus/05-divergence-and-curl/');
    const divergence = page.locator('fill-in[data-answer="2z+3x"]');
    expect(await typeAndCheck(page, divergence, keys), keys).toBe(value);
    await expectStatus(divergence, status, keys);
    if (message) await expect(feedback(divergence), keys).toHaveText(message);
  }
});

test('6.6: a parameterization in u and v grades correct, with a root for the sine too, and with sine and cosine exchanged it does not', async ({ page }) => {
  // Keyed ⟨3 cos u, 3 sin u, v⟩.
  for (const [keys, value, status, message] of [
    ['<3cosu,3sinu,v>', '<3\\cos u,3\\sin u,v>', 'correct'],
    ['3cosui+3sinuj+vk', '3\\cos ui+3\\sin uj+vk', 'correct'],
    ['<3cosu,sqrt(9-9cos^2→u)→,v>', '<3\\cos u,\\sqrt{\\left(9-9\\cos^2u\\right)},v>', 'correct'],
    ['<3sinu,3cosu,v>', '<3\\sin u,3\\cos u,v>', 'incorrect'],
  ]) {
    await gotoBuiltPage(page, '/math/calculus-volume-3/06-vector-calculus/06-surface-integrals/');
    const surface = page.locator('fill-in[data-question*="shown in the graph above, with $x=3"]');
    expect(await typeAndCheck(page, surface, keys), keys).toBe(value);
    await expectStatus(surface, status, keys);
    if (message) await expect(feedback(surface), keys).toHaveText(message);
  }
});

test('6.6: the length of the cross product is r or |r|, and not its opposite or its square', async ({ page }) => {
  for (const [keys, value, status, message] of [
    ['r', 'r', 'correct'],
    ['|r|', '\\left|r\\right|', 'correct'],
    ['-r', '-r', 'incorrect'],
    ['r^2', 'r^2', 'incorrect'],
  ]) {
    await gotoBuiltPage(page, '/math/calculus-volume-3/06-vector-calculus/06-surface-integrals/');
    const length = page.locator('fill-in[data-answer="r"]');
    expect(await typeAndCheck(page, length, keys), keys).toBe(value);
    await expectStatus(length, status, keys);
    if (message) await expect(feedback(length), keys).toHaveText(message);
  }
});

test('6.6: a mass flux typed with its unit hears that the unit is left off', async ({ page }) => {
  for (const [keys, value, status, message] of [
    ['400', '400', 'correct'],
    ['400kg/s', '\\frac{400\\operatorname{\\mathrm{kg}}}{s}', 'unit', 'That value is right — enter it without the unit.'],
  ]) {
    await gotoBuiltPage(page, '/math/calculus-volume-3/06-vector-calculus/06-surface-integrals/');
    const flux = page.locator('fill-in[data-answer="400"]');
    expect(await typeAndCheck(page, flux, keys), keys).toBe(value);
    await expectStatus(flux, status, keys);
    if (message) await expect(feedback(flux), keys).toHaveText(message);
  }
});

test('6.7: Stokes’ theorem with the orientation right is π and not −π, and a zero is typed 0', async ({ page }) => {
  for (const [keys, value, status, message] of [
    ['pi', '\\pi', 'correct'],
    ['-pi', '-\\pi', 'incorrect'],
  ]) {
    await gotoBuiltPage(page, '/math/calculus-volume-3/06-vector-calculus/07-stokes-theorem/');
    const circulation = page.locator('fill-in[data-question*="is the surface shown in the figure above. The boundary curve"]');
    expect(await typeAndCheck(page, circulation, keys), keys).toBe(value);
    await expectStatus(circulation, status, keys);
    if (message) await expect(feedback(circulation), keys).toHaveText(message);
  }

  for (const [keys, value, status, message] of [
    ['0', '0', 'correct'],
    ['1', '1', 'incorrect'],
  ]) {
    await gotoBuiltPage(page, '/math/calculus-volume-3/06-vector-calculus/07-stokes-theorem/');
    const closed = page.locator('fill-in[data-question^="Let $S$ be ellipsoid"]');
    expect(await typeAndCheck(page, closed, keys), keys).toBe(value);
    await expectStatus(closed, status, keys);
    if (message) await expect(feedback(closed), keys).toHaveText(message);
  }
});

test('6.8: the flux through a sphere is 16√6 π, with the right-arrow key after the root', async ({ page }) => {
  for (const [keys, value, status, message] of [
    ['16sqrt6→pi', '16\\sqrt6\\pi', 'correct'],
    ['16pisqrt6', '16\\pi\\sqrt6', 'correct'],
    ['16sqrt6pi', '16\\sqrt{6\\pi}', 'incorrect'],
  ]) {
    await gotoBuiltPage(page, '/math/calculus-volume-3/06-vector-calculus/08-the-divergence-theorem/');
    const flux = page.locator('fill-in[data-question*="x^2+y^2+z^2=6"]');
    expect(await typeAndCheck(page, flux, keys), keys).toBe(value);
    await expectStatus(flux, status, keys);
    if (message) await expect(feedback(flux), keys).toHaveText(message);
  }
});

test('6.8: a flux in scientific notation is correct, too few figures or no power of ten is a matter of form, and a unit is left off', async ({ page }) => {
  // Keyed 2.259 × 10⁸.
  for (const [keys, value, status, message] of [
    ['2.259*10^8', '2.259\\cdot10^8', 'correct'],
    ['2.259xx10^8', '2.259\\times10^8', 'correct'],
    ['2.26*10^8', '2.26\\cdot10^8', 'form', /4 significant figures/],
    ['225900000', '225900000', 'form', /scientific notation/],
    ['2.259*10^8→Vm', '2.259\\cdot10^8Vm', 'unit', 'That value is right — enter it without the unit.'],
    ['2.259*10^7', '2.259\\cdot10^7', 'incorrect'],
  ]) {
    await gotoBuiltPage(page, '/math/calculus-volume-3/06-vector-calculus/08-the-divergence-theorem/');
    const flux = page.locator('fill-in[data-question^="Three stationary point charges"]');
    expect(await typeAndCheck(page, flux, keys), keys).toBe(value);
    await expectStatus(flux, status, keys);
    if (message) await expect(feedback(flux), keys).toHaveText(message);
  }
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

/**
 * One figure's size on screen and its arrows. An arrow is a filled three-point
 * head: a closed subpath of the field's one path of heads, or a polygon of
 * its own (which the head of an axis is too).
 */
async function readArrows(page, selector) {
  await figuresReady(page);
  const svg = page.locator(selector);
  await expect(svg).toHaveCount(1);
  return svg.evaluate((el) => {
    const { width, height } = el.getBoundingClientRect();
    const filled = (tag) => [...el.querySelectorAll(`${tag}[fill="currentColor"]`)];
    return {
      width,
      height,
      field: filled('path').reduce((n, path) => n + (path.getAttribute('d').match(/M[^MZa]*Z/g) ?? []).length, 0),
      single: filled('polygon').filter((head) => head.getAttribute('points').trim().split(' ').length === 3).length,
    };
  });
}

function expectReadable({ width, height }) {
  expect(width).toBeGreaterThan(100);
  expect(height).toBeGreaterThan(100);
}

test('6.1: a vector field in the plane draws its arrows at a readable size', async ({ page }) => {
  await gotoBuiltPage(page, '/math/calculus-volume-3/06-vector-calculus/01-vector-fields/');
  const figure = await readArrows(page, 'ap-figure svg[aria-label^="Arrows with dots at their tails on a coordinate plane"]');
  expectReadable(figure);
  // 221 lattice points; a vector too short to show a direction is a dot.
  expect(figure.field).toBeGreaterThan(150);
});

test('6.6, 6.7, and 6.8: a surface in space draws at a readable size with its arrows', async ({ page }) => {
  await gotoBuiltPage(page, '/math/calculus-volume-3/06-vector-calculus/06-surface-integrals/');
  const sphere = await readArrows(page, 'ap-figure svg[aria-label^="A sphere ruled by its circles of latitude and longitude."]');
  expectReadable(sphere);
  // Two normal vectors, and no axes.
  expect(sphere.single).toBe(2);

  await gotoBuiltPage(page, '/math/calculus-volume-3/06-vector-calculus/07-stokes-theorem/');
  const tube = await readArrows(page, 'ap-figure svg[aria-label^="A bent tube S in a box of arrows"]');
  expectReadable(tube);
  expect(tube.field).toBeGreaterThan(0);

  await gotoBuiltPage(page, '/math/calculus-volume-3/06-vector-calculus/08-the-divergence-theorem/');
  const box = await readArrows(page, 'ap-figure svg[aria-label^="The box with x from 0 to 2, y from 1 to 4, and z from 0 to 1"]');
  expectReadable(box);
  expect(box.field).toBeGreaterThan(0);
});

const PAGES = ['01-vector-fields', '02-line-integrals', '03-conservative-vector-fields', '04-greens-theorem',
  '05-divergence-and-curl', '06-surface-integrals', '07-stokes-theorem', '08-the-divergence-theorem'];

test('no page of the chapter logs an error while it loads and draws its figures', async ({ page }) => {
  const errors = collectErrors(page);
  for (const slug of PAGES) {
    errors.length = 0;
    await gotoBuiltPage(page, `/math/calculus-volume-3/06-vector-calculus/${slug}/`);
    await figuresReady(page);
    expect(errors, slug).toEqual([]);
  }
});
