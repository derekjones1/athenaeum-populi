// The findings of the December 2026 review of Chemistry that a layout, the
// stylesheet, or a script answers, held on the built pages. The number after
// each name is the review's.
import { expect, test } from '@playwright/test';
import { gotoBuiltPage } from './helpers.mjs';

const C = '/physical-sciences/chemistry/';
const NARROW_DESK = { width: 760, height: 900 };

/** The white between neighboring rows of a display's array, in px. A row is
 * read from its letters: their boxes, cut to the letter's own height, are
 * merged from the top down, and where two do not meet a row has ended. With
 * the rules (`\\hline`) taken as ink too, the last two gaps are a rule's. A
 * fraction's bar joins its own two halves. */
const rowGaps = (display) => {
  const ink = [];
  for (const el of display.querySelectorAll('.katex-html .mtable .mord, .katex-html .mtable .mrel')) {
    if (el.children.length || !el.textContent.trim()) continue;
    const range = document.createRange();
    range.selectNodeContents(el);
    const box = range.getBoundingClientRect();
    const size = parseFloat(getComputedStyle(el).fontSize);
    const middle = (box.top + box.bottom) / 2;
    ink.push([middle - size * 0.35, middle + size * 0.35]);
  }
  for (const el of display.querySelectorAll('.katex-html .mtable .mfrac')) {
    const parts = [...el.querySelectorAll('.mord')].filter((part) => !part.children.length && part.textContent.trim()).map((part) => part.getBoundingClientRect());
    const bar = el.querySelector('.frac-line').getBoundingClientRect();
    if (parts.length) ink.push([bar.top - 6, bar.bottom + 6]);
  }
  for (const el of display.querySelectorAll('.katex-html .mtable .hline')) {
    const box = el.getBoundingClientRect();
    ink.push([box.bottom - 1, box.bottom]);
  }
  ink.sort((one, two) => one[0] - two[0]);
  const gaps = [];
  let bottom = ink[0][1];
  for (const [top, end] of ink) {
    if (top > bottom) gaps.push(Math.round((top - bottom) * 10) / 10);
    bottom = Math.max(bottom, end);
  }
  return gaps;
};

test('rows that hold a fraction stand apart, and a rule clears the rows on both sides (#684)', async ({ page }) => {
  await gotoBuiltPage(page, `${C}03-composition-of-substances-and-solutions/02-determining-empirical-and-molecular-formulas/`);
  const stacked = page.locator('.content .katex-display').filter({ hasText: 'compound' }).filter({ has: page.locator('.mtable') }).first();
  for (const gap of await stacked.evaluate(rowGaps)) expect(gap).toBeGreaterThanOrEqual(12);

  await gotoBuiltPage(page, `${C}05-thermochemistry/03-enthalpy/`);
  const sum = page.locator('.content .katex-display:has(.hline)').first();
  for (const gap of await sum.evaluate(rowGaps)) expect(gap).toBeGreaterThanOrEqual(6);
});

test('a temperature\'s degree sign is the character, in a display, a fraction, and a stem (#688)', async ({ page }) => {
  for (const path of ['05-thermochemistry/01-energy-basics/', '01-essential-ideas/06-mathematical-treatment-of-measurement-results/']) {
    await gotoBuiltPage(page, C + path);
    const letters = await page.locator('.content .katex-html').evaluateAll((all) => all.map((el) => el.textContent));
    expect(letters.filter((text) => /°[CF]/.test(text)).length, path).toBeGreaterThan(3);
    expect(letters.filter((text) => /∘[CF]/.test(text)), path).toEqual([]);
  }
});

test('the stroke through a cancelled unit keeps to the unit (#686)', async ({ page }) => {
  await gotoBuiltPage(page, `${C}01-essential-ideas/06-mathematical-treatment-of-measurement-results/`);
  const outside = await page.locator('.content .cancel-pad').evaluateAll((all) => all.map((el) => parseFloat(getComputedStyle(el).paddingLeft) / parseFloat(getComputedStyle(el).fontSize)));
  expect(outside.length).toBeGreaterThan(5);
  expect(Math.max(...outside)).toBeLessThan(0.1);
});

test('a comparison sign that ends a stem stands beside the word before it (#687)', async ({ page }) => {
  await page.setViewportSize(NARROW_DESK);
  await gotoBuiltPage(page, `${C}06-electronic-structure-and-periodic-properties-of-elements/05-periodic-variations-in-element-properties/`);
  const ends = await page.locator('.ap-textin-question, .ap-fillin-question').evaluateAll((all) => all.map((el) => el.textContent).filter((text) => /[<>]\.?$/.test(text)).map((text) => text.slice(-4)));
  expect(ends.length).toBeGreaterThan(0);
  for (const end of ends) expect(end).toMatch(/\u00a0[<>]\.?$/);
});

test('an upright picture is no taller than about 600 px, and nothing is stretched (#693)', async ({ page }) => {
  for (const viewport of [NARROW_DESK, { width: 1280, height: 900 }]) {
    await page.setViewportSize(viewport);
    for (const path of ['04-stoichiometry-of-chemical-reactions/05-quantitative-chemical-analysis/', '05-thermochemistry/02-calorimetry/', '13-fundamental-equilibrium-concepts/01-chemical-equilibria/']) {
      await gotoBuiltPage(page, C + path);
      const images = await page.locator('.ap-mediafigure[style*="--ap-upright-width"] > img').evaluateAll((all) => all.map((img) => {
        const box = img.getBoundingClientRect();
        return { height: box.height, ratio: box.width / box.height / (img.getAttribute('width') / img.getAttribute('height')) };
      }));
      expect(images.length, path).toBeGreaterThan(0);
      for (const { height, ratio } of images) {
        expect(height, path).toBeLessThanOrEqual(660);
        expect(Math.abs(ratio - 1)).toBeLessThan(0.02);
      }
    }
  }
});

test('"Enlarge figure" is there only where the file is larger than the drawing (#698)', async ({ page }) => {
  for (const viewport of [NARROW_DESK, { width: 1280, height: 900 }, { width: 390, height: 844 }]) {
    await page.setViewportSize(viewport);
    await gotoBuiltPage(page, `${C}10-liquids-and-solids/05-the-solid-state-of-matter/`);
    const figures = await page.locator('.ap-mediafigure:has(> .ap-mediafigure-actions)').evaluateAll((all) => all.map((figure) => {
      const img = figure.querySelector('img');
      return { stem: figure.dataset.stem, share: img.getBoundingClientRect().width / img.getAttribute('width'), link: figure.querySelector('.ap-mediafigure-enlarge').getClientRects().length > 0 };
    }));
    expect(figures.length).toBeGreaterThan(5);
    for (const { stem, share, link } of figures) expect(link, `${stem} at ${viewport.width} px, drawn at ${share.toFixed(2)}`).toBe(share < 0.9);
  }
});

test('no accessible name of a question or an option holds LaTeX or a formula twice (#705)', async ({ request }) => {
  for (const path of ['08-advanced-theories-of-covalent-bonding/01-valence-bond-theory/', '10-liquids-and-solids/03-phase-transitions/', '12-kinetics/01-chemical-reaction-rates/', 'knowledge-check-12-15/']) {
    const html = await (await request.get(C + path)).text();
    const names = [...html.matchAll(/aria-label="((?:Rate your response to|Answer choices? for|Answer choice): [^"]*)"/g)].map((m) => m[1]);
    expect(names.length, path).toBeGreaterThan(3);
    expect(names.filter((name) => /[\\{}$]/.test(name)), path).toEqual([]);
  }
  const html = await (await request.get(`${C}08-advanced-theories-of-covalent-bonding/01-valence-bond-theory/`)).text();
  expect(html).toContain('three π bonds');
});

test('the space under a step of several paragraphs is no less than the space inside it (#719)', async ({ page }) => {
  await page.setViewportSize(NARROW_DESK);
  await gotoBuiltPage(page, `${C}07-chemical-bonding-and-molecular-geometry/03-lewis-symbols-and-structures/`);
  const steps = await page.locator('.content ol > li:has(> p ~ p):not(:last-child)').evaluateAll((all) => all.map((li) => {
    const paragraphs = [...li.children].filter((el) => el.tagName === 'P').slice(-2).map((el) => el.getBoundingClientRect());
    return { under: li.nextElementSibling.getBoundingClientRect().top - li.getBoundingClientRect().bottom, last: li.lastElementChild.tagName, inside: paragraphs[1].top - paragraphs[0].bottom };
  }));
  expect(steps.length).toBeGreaterThan(3);
  for (const { under, last, inside } of steps) if (last === 'P' && inside < 40) expect(under).toBeGreaterThanOrEqual(inside);
});

test('a list folded into pairs of columns has a double rule after each pair, and no other table has one (#730)', async ({ page }) => {
  await gotoBuiltPage(page, `${C}09-gases/03-stoichiometry-of-gaseous-substances-mixtures-and-reactions/`);
  const rules = await page.locator('.content table').evaluateAll((all) => all.map((table) => ({
    fold: Number(table.dataset.fold || 0),
    double: [...table.tHead.rows[0].cells].map((cell, i) => (getComputedStyle(cell).borderInlineEndStyle === 'double' ? i + 1 : 0)).filter(Boolean),
    columns: table.tHead.rows[0].cells.length,
  })));
  expect(rules.some(({ fold }) => fold === 2)).toBe(true);
  for (const { fold, double, columns } of rules) {
    const expected = [];
    if (fold) for (let i = fold; i < columns; i += fold) expected.push(i);
    expect(double).toEqual(expected);
  }
});

test('the four rate relations a question compares each stand on one line (#742)', async ({ page }) => {
  await page.setViewportSize(NARROW_DESK);
  await gotoBuiltPage(page, `${C}12-kinetics/01-chemical-reaction-rates/`);
  const lines = await page.locator('.ap-mc-option-formula').evaluateAll((all) => all.map((option) => option.getBoundingClientRect().height));
  expect(lines.length).toBeGreaterThan(3);
  expect(Math.max(...lines)).toBeLessThan(80);
});

test('a drawing in a model answer has the full column (#694)', async ({ page }) => {
  await page.setViewportSize(NARROW_DESK);
  await gotoBuiltPage(page, `${C}15-equilibria-of-other-reaction-classes/02-lewis-acids-and-bases/`);
  const answer = page.locator('self-check:has(.ap-mediafigure[data-wide])').first();
  await answer.locator('summary').first().click();
  expect((await answer.locator('.ap-mediafigure[data-wide] > img').first().boundingBox()).width).toBeGreaterThan(600);
});

test('no option is read as a block: a "> 1" is a sign and a number (#754)', async ({ page }) => {
  await gotoBuiltPage(page, `${C}13-fundamental-equilibrium-concepts/02-equilibrium-constants/`);
  await expect(page.locator('.ap-mc-option :is(blockquote, ul, ol, h1, h2, h3)')).toHaveCount(0);
  const more = page.locator('.ap-mc-option').filter({ hasText: /^\s*(?:> ?1|greater than 1|.*>.*)/ }).first();
  await expect(more).toBeVisible();
  expect(await more.getAttribute('aria-label')).toMatch(/>|greater/);
});

test('a long table keeps its heading row in view, and on a phone still scrolls sideways by itself (#819)', async ({ page }) => {
  const path = `${C}appendices/g-standard-thermodynamic-properties-for-selected-substances/`;
  for (const [width, top] of [[760, 48], [1280, 0]]) {
    await page.setViewportSize({ width, height: 900 });
    await gotoBuiltPage(page, path);
    await page.evaluate(() => window.scrollTo(0, 5000));
    const heading = page.locator('.content table > thead th').first();
    await expect.poll(async () => heading.evaluate((el) => Math.round(el.getBoundingClientRect().top))).toBe(top);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await gotoBuiltPage(page, path);
  await expect(page.locator('.content table').first()).not.toHaveClass(/ap-table-long/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
});

test('a unit in a stem does not break at its slash (#710)', async ({ page }) => {
  await gotoBuiltPage(page, `${C}05-thermochemistry/01-energy-basics/`);
  const units = page.locator(':is(.ap-fillin-question, .ap-mc-question, .ap-textin-question, .ap-selfcheck-question) .ap-nowrap');
  expect(await units.count()).toBeGreaterThan(0);
  for (const unit of await units.all()) expect(await unit.evaluate((el) => el.getClientRects().length)).toBe(1);
});

test('an isotope\'s name and a bond\'s stand whole, and no formula\'s own markup is touched (#707)', async ({ page }) => {
  await gotoBuiltPage(page, `${C}21-nuclear-chemistry/03-radioactive-decay/`);
  const names = page.locator('.content .ap-nowrap').filter({ hasText: /^[A-Za-z]+-\d+m?$/ });
  expect(await names.count()).toBeGreaterThan(10);
  expect(await names.evaluateAll((all) => all.filter((el) => el.getClientRects().length > 1).map((el) => el.textContent))).toEqual([]);
  await expect(page.locator('math .ap-nowrap')).toHaveCount(0);
});

test('a nuclide in a text field\'s question is stacked, and an equilibrium constant has its letter lowered (#678, #690)', async ({ page }) => {
  await gotoBuiltPage(page, `${C}21-nuclear-chemistry/02-nuclear-equations/`);
  const nuclides = await page.locator('.ap-textin-question .ap-nuclide').evaluateAll((all) => all.map((el) => {
    const [mass, number] = [...el.children].map((part) => part.getBoundingClientRect());
    return { ends: Math.abs(mass.right - number.right), over: number.top - mass.top };
  }));
  expect(nuclides.length).toBeGreaterThan(0);
  for (const { ends, over } of nuclides) { expect(ends).toBeLessThan(1); expect(over).toBeGreaterThan(2); }

  await gotoBuiltPage(page, `${C}13-fundamental-equilibrium-concepts/02-equilibrium-constants/`);
  await expect(page.locator('.ap-textin-question').filter({ hasText: /\bK[cP]\b/ }).first().locator('sub', { hasText: /^[cP]$/ }).first()).toBeVisible();
});

test('a fraction in the Key equations list is set at a display\'s size (#685)', async ({ page }) => {
  await gotoBuiltPage(page, `${C}12-kinetics/01-chemical-reaction-rates/`);
  const sizes = await page.locator('h2:has(> #key-equations) + ul > li > .katex .mfrac .mord').evaluateAll((all) => all.map((el) => parseFloat(getComputedStyle(el).fontSize)));
  expect(sizes.length).toBeGreaterThan(0);
  expect(Math.max(...sizes)).toBeGreaterThanOrEqual(18);
});
