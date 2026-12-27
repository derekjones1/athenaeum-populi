// The display findings of the December 2026 review of Calculus Volumes 1 to 3
// that a layout or the stylesheet answers, held on the built pages.
import { expect, test } from '@playwright/test';
import { gotoBuiltPage } from './helpers.mjs';

const C = '/math/calculus-volume-';

test('a landing page links every title of its list to the page', async ({ page, request }) => {
  for (const [path, count] of [[`${C}1/`, 8], [`${C}2/`, 9], [`${C}3/`, 9], [`${C}1/02-limits/`, 5],
    // The last bullet, "Chapter Review", goes to a page titled "Chapter 2 Review".
    ['/physical-sciences/physics-1/02-vectors/', 5]]) {
    await gotoBuiltPage(page, path);
    const links = page.locator('.content li > a:has(strong), .content li > strong > a');
    await expect(links, path).toHaveCount(count);
    for (const href of await links.evaluateAll((all) => all.map((a) => a.href))) {
      expect((await request.get(href)).ok(), href).toBe(true);
    }
  }
});

test('a blank in a stem is a line to write on, never a rule across the card', async ({ page }) => {
  await gotoBuiltPage(page, `${C}2/03-techniques-of-integration/02-trigonometric-integrals/`);
  await expect(page.locator('multiple-choice', { hasText: '____' }).first()).toBeVisible();
  await expect(page.locator('multiple-choice hr, fill-in hr')).toHaveCount(0);
});

test('graph choices stand two to a row at a readable size, and one to a row on a phone', async ({ page }) => {
  const rows = async () => page.locator('.ap-mc-options:has(> .ap-mc-option-graph)').first().evaluate((el) => {
    const boxes = [...el.querySelectorAll('.ap-mc-option-graph')].map((option) => option.getBoundingClientRect());
    return { inRow: boxes.filter((box) => Math.abs(box.top - boxes[0].top) < 2).length, width: boxes[0].width };
  });
  await page.setViewportSize({ width: 760, height: 900 });
  await gotoBuiltPage(page, `${C}3/06-vector-calculus/01-vector-fields/`);
  expect(await rows()).toMatchObject({ inRow: 2 });
  expect((await rows()).width).toBeGreaterThanOrEqual(290);
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await rows()).toMatchObject({ inRow: 1 });
});

test('no page scrolls sideways on a phone where a long formula once pushed it', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ['1/05-integration/01-approximating-areas/', '2/03-techniques-of-integration/06-numerical-integration/',
    '3/05-multiple-integration/01-double-integrals-over-rectangular-regions/', '3/05-multiple-integration/04-triple-integrals/',
    '3/05-multiple-integration/05-triple-integrals-in-cylindrical-and-spherical-coordinates/']) {
    await gotoBuiltPage(page, C + path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), path).toBe(0);
  }
});

test('the end-of-proof box stands at the right edge, and a key-equations table shows no empty heading row', async ({ page }) => {
  await gotoBuiltPage(page, `${C}1/02-limits/04-continuity/`);
  await expect(page.locator('.ap-qed').first()).toHaveCSS('text-align', 'right');
  await gotoBuiltPage(page, `${C}1/03-derivatives/01-defining-the-derivative/`);
  const empty = page.locator('.content table > thead').filter({ hasNotText: /\S/ });
  await expect(empty.first()).toBeHidden();
});
