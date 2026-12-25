import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { focusMathField, gotoBuiltPage } from './helpers.mjs';

/**
 * Calculus Volume 3, Chapter 3, as a learner meets it: answers typed key by
 * key into the real MathLive field (a scalar in front of a bracket vector,
 * the zero vector, three parametric equations, the word "omega", an
 * equation solved another way), and figure labels whose subscripts are
 * drawn as subscripts inside one <text> element (December 22, 2026).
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

test('a unit tangent vector typed as a scalar in front of a bracket vector grades correct, and the wrong scalar does not', async ({ page }) => {
  // Keyed ⟨1/3,2/3,2/3⟩ and displayed as (1/3)⟨1,2,2⟩. The right-arrow key
  // leaves the denominator before the bracket opens.
  await gotoBuiltPage(page, '/math/calculus-volume-3/03-vector-valued-functions/02-calculus-of-vector-valued-functions/');
  const tangent = () => page.locator('fill-in[data-question^="Find the unit tangent vector"][data-question*="t+1,2t+1,2t+2"]');
  expect(await typeAndCheck(page, tangent(), '1/3→<1,2,2>')).toBe('\\frac13<1,2,2>');
  await expectStatus(tangent(), 'correct');

  await gotoBuiltPage(page, '/math/calculus-volume-3/03-vector-valued-functions/02-calculus-of-vector-valued-functions/');
  await typeAndCheck(page, tangent(), '1/2→<1,2,2>');
  await expectStatus(tangent(), 'incorrect');
});

test('a bare 0 for the zero vector is held back as a matter of form, and <0,0,0> grades correct', async ({ page }) => {
  await gotoBuiltPage(page, '/math/calculus-volume-3/03-vector-valued-functions/02-calculus-of-vector-valued-functions/');
  // Selected by its form: a selector cannot hold the question's backslashes,
  // and this is the one derivative here whose key is whole numbers.
  const zero = () => page.locator('fill-in[data-question^="Compute the derivative of the vector-valued function"][data-answer-form="decimal"]');
  expect(await typeAndCheck(page, zero(), '0')).toBe('0');
  await expectStatus(zero(), 'form');

  await gotoBuiltPage(page, '/math/calculus-volume-3/03-vector-valued-functions/02-calculus-of-vector-valued-functions/');
  expect(await typeAndCheck(page, zero(), '<0,0,0>')).toBe('<0,0,0>');
  await expectStatus(zero(), 'correct');
});

test('a tangent line typed as three parametric equations: bare in order is correct, bare with x and y swapped is not, and labeled in any order is correct', async ({ page }) => {
  // Keyed x=t+1, y=−t+1, z=0.
  await gotoBuiltPage(page, '/math/calculus-volume-3/03-vector-valued-functions/02-calculus-of-vector-valued-functions/');
  const line = () => page.locator('fill-in[data-question^="Find an equation of the tangent line to the curve"][data-question*="e^t,e^{-t},0"]');
  expect(await typeAndCheck(page, line(), 't+1,-t+1,0')).toBe('t+1,-t+1,0');
  await expectStatus(line(), 'correct');

  await gotoBuiltPage(page, '/math/calculus-volume-3/03-vector-valued-functions/02-calculus-of-vector-valued-functions/');
  await typeAndCheck(page, line(), '-t+1,t+1,0');
  await expect.poll(async () => line().evaluate((el) => el.status), { timeout: 5000 }).toMatch(/^(incorrect|form)$/);

  await gotoBuiltPage(page, '/math/calculus-volume-3/03-vector-valued-functions/02-calculus-of-vector-valued-functions/');
  expect(await typeAndCheck(page, line(), 'z=0,x=t+1,y=-t+1')).toBe('z=0,x=t+1,y=-t+1');
  await expectStatus(line(), 'correct');
});

test('the word omega becomes the letter inside an answer, and the velocity written with it grades correct', async ({ page }) => {
  // Keyed ⟨−bω sin(ωt), bω cos(ωt)⟩.
  await gotoBuiltPage(page, '/math/calculus-volume-3/03-vector-valued-functions/02-calculus-of-vector-valued-functions/');
  const velocity = page.locator('fill-in[data-question^="A particle moves on a circular path of radius $b$"][data-question*="Enter the velocity"]');
  const value = await typeAndCheck(page, velocity, '<-bomegasin(omegat),bomegacos(omegat)>');
  expect(value).toContain('\\omega');
  expect(value).not.toMatch(/omega(?<!\\omega)/);
  expect(value.match(/\\omega/g)).toHaveLength(4);
  await expectStatus(velocity, 'correct');
});

test('a curve keyed y=2∛x is also correct as y^3=8x', async ({ page }) => {
  await gotoBuiltPage(page, '/math/calculus-volume-3/03-vector-valued-functions/01-vector-valued-functions-and-space-curves/');
  const curve = page.locator('fill-in[data-question*="(t)=t^3"][data-question*="{i}+2t"][data-question$="Enter the rectangular equation."]');
  expect(await typeAndCheck(page, curve, 'y^3→=8x')).toBe('y^3=8x');
  await expectStatus(curve, 'correct');
});

/**
 * Every <text> of a figure, read in the page: its runs (a bare text node or
 * a <tspan>), each with its computed font and its box on screen, and each
 * character's baseline and height from the SVG text API.
 */
async function readLabels(figure) {
  await expect(figure).toHaveCount(1);
  await figure.scrollIntoViewIfNeeded();
  await expect.poll(async () => figure.locator('svg text').count(), { timeout: 20_000 }).toBeGreaterThan(0);
  return figure.evaluate((host) => [...host.querySelectorAll('svg text')].map((text) => {
    let index = 0;
    const runs = [...text.childNodes].filter((node) => node.textContent.length).map((node) => {
      const tspan = node.nodeType === Node.ELEMENT_NODE;
      const style = getComputedStyle(tspan ? node : text);
      const range = document.createRange();
      range.selectNodeContents(node);
      const box = range.getBoundingClientRect();
      const first = index;
      index += node.textContent.length;
      return {
        text: node.textContent,
        tspan,
        dy: tspan ? node.getAttribute('dy') : null,
        fontSize: parseFloat(style.fontSize),
        fontWeight: style.fontWeight,
        fontStyle: style.fontStyle,
        top: box.top, bottom: box.bottom, left: box.left, right: box.right, height: box.height,
        baseline: text.getStartPositionOfChar(first).y,
        charHeight: text.getExtentOfChar(first).height,
      };
    });
    return { label: text.textContent.replace(/\s+/g, ''), nested: text.querySelectorAll('text').length, runs };
  }));
}

const bold = (run) => Number(run.fontWeight) >= 700 || run.fontWeight === 'bold';

/**
 * A label with a subscript is one <text>; the subscript is a <tspan> that is
 * shorter than its base letter and sits below the base letter's baseline.
 */
function expectSubscript(labels, label, base, sub, count = 1) {
  const found = labels.filter((entry) => entry.label === label);
  expect(found, `<text> elements reading ${label}`).toHaveLength(count);
  for (const entry of found) {
    const at = entry.runs.findIndex((run, k) => run.text.trim() === sub && k > 0 && entry.runs[k - 1].text.trim().endsWith(base));
    expect(at, `${label}: a run "${sub}" straight after "${base}"`).toBeGreaterThan(0);
    const subRun = entry.runs[at], baseRun = entry.runs[at - 1];
    expect(subRun.tspan, `${label}: the subscript is a <tspan>`).toBe(true);
    expect(Number(subRun.dy), `${label}: the subscript's dy moves it down`).toBeGreaterThan(0);
    expect(subRun.fontSize).toBeLessThan(baseRun.fontSize);
    expect(subRun.charHeight).toBeLessThan(baseRun.charHeight);
    expect(subRun.height, `${label}: the subscript's box is shorter than the base letter's`).toBeLessThan(baseRun.height);
    expect(subRun.baseline, `${label}: the subscript's baseline is below the base letter's`).toBeGreaterThan(baseRun.baseline);
    expect(subRun.bottom, `${label}: the subscript reaches below the base letter`).toBeGreaterThan(baseRun.bottom);
    expect(subRun.left, `${label}: the subscript starts where the base letter ends`).toBeGreaterThanOrEqual(baseRun.right - 1);
  }
  return found;
}

const trajectory = (page) => page.locator('ap-figure:has(svg[aria-label^="A dashed curve labeled Trajectory"])');
const projectile = (page) => page.locator('ap-figure:has(svg[aria-label^="A dashed parabola opening down, from the origin"])');
const pendulum = (page) => page.locator('ap-figure:has(svg[aria-label^="A pendulum hanging from a horizontal support"])');

async function checkMotionFigures(page) {
  await gotoBuiltPage(page, '/math/calculus-volume-3/03-vector-valued-functions/04-motion-in-space/');

  const path = await readLabels(trajectory(page));
  const [at] = expectSubscript(path, 'at', 'a', 't');
  const [aN] = expectSubscript(path, 'aN', 'a', 'N');
  expectSubscript(path, 't0', 't', '0');
  for (const entry of [at, aN]) {
    // A bold upright vector name with an italic scalar under it.
    expect(bold(entry.runs[0]), `${entry.label}: the vector name is bold`).toBe(true);
    expect(entry.runs[0].fontStyle).toBe('normal');
    expect(bold(entry.runs[1]), `${entry.label}: the subscript is not bold`).toBe(false);
    expect(entry.runs[1].fontStyle).toBe('italic');
  }
  const [v] = path.filter((entry) => entry.label === 'v');
  expect(bold(v.runs[0])).toBe(true);
  const [theta] = path.filter((entry) => entry.label === 'θ');
  expect(theta.runs[0].fontStyle).toBe('italic');
  expect(bold(theta.runs[0])).toBe(false);

  const shot = await readLabels(projectile(page));
  expectSubscript(shot, 'v0', 'v', '0');
  const [v0x] = expectSubscript(shot, 'v0x', 'v', '0');
  const [v0y] = expectSubscript(shot, 'v0y', 'v', '0');
  for (const entry of [v0x, v0y]) {
    // v bold, then the subscript: an upright 0 and an italic letter, at one
    // size on one lowered baseline.
    const [name, zero, letter] = entry.runs;
    expect(entry.runs).toHaveLength(3);
    expect(bold(name), `${entry.label}: the vector name is bold`).toBe(true);
    expect(zero.fontStyle).toBe('normal');
    expect(letter.fontStyle).toBe('italic');
    expect(bold(letter)).toBe(false);
    expect(letter.fontSize).toBe(zero.fontSize);
    expect(letter.baseline).toBeCloseTo(zero.baseline, 1);
  }
  // Both sides of an equation carry their own subscript, in one <text>.
  for (const entry of expectSubscript(shot, 'vx=v0x', 'v', 'x', 4)) {
    const zero = entry.runs.find((run) => run.text === '0');
    const name = entry.runs[entry.runs.indexOf(zero) - 1];
    expect(bold(name)).toBe(true);
    expect(zero.baseline).toBeGreaterThan(name.baseline);
    expect(zero.height).toBeLessThan(name.height);
  }
  expectSubscript(shot, 'vy=0', 'v', 'y');
  expectSubscript(shot, 'vy=-v0y'.replace('-', shot.some((entry) => entry.label.includes('−')) ? '−' : '-'), 'v', 'y');
  for (const scalar of ['H', 'R', 'θ']) {
    const [entry] = shot.filter((candidate) => candidate.label === scalar);
    expect(entry.runs[0].fontStyle, `${scalar} is italic`).toBe('italic');
  }
  for (const entry of [...path, ...shot]) expect(entry.nested).toBe(0);
}

async function checkPendulumFigure(page) {
  await gotoBuiltPage(page, '/math/calculus-volume-2/06-power-series/04-working-with-taylor-series/');
  const labels = await readLabels(pendulum(page));
  expectSubscript(labels, 'θ=θmax', 'θ', 'max');
  expectSubscript(labels, 'θ=−θmax', 'θ', 'max');
}

test('figure labels with subscripts are one <text> with a lowered, smaller <tspan>, bold names bold and scalars italic, at the default width', async ({ page }) => {
  await checkMotionFigures(page);
  await checkPendulumFigure(page);
});

test('the same subscripts hold on a 390-pixel-wide screen', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await checkMotionFigures(page);
  await checkPendulumFigure(page);
});

test('the same subscripts hold at twice the device scale', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, deviceScaleFactor: 2, viewport: { width: 1280, height: 720 } });
  const page = await context.newPage();
  try {
    await checkMotionFigures(page);
    // FIGURE_SHOT_DIR=<folder> keeps a 2× picture of each figure for a reader.
    const shots = process.env.FIGURE_SHOT_DIR;
    if (shots) {
      mkdirSync(shots, { recursive: true });
      await trajectory(page).screenshot({ path: join(shots, 'trajectory.png') });
      await projectile(page).screenshot({ path: join(shots, 'projectile.png') });
    }
    await checkPendulumFigure(page);
    if (shots) await pendulum(page).screenshot({ path: join(shots, 'pendulum.png') });
  } finally {
    await context.close();
  }
});
