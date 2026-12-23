import { test, expect } from '@playwright/test';
import { focusMathField, gotoBuiltPage } from './helpers.mjs';

/**
 * Calculus Volume 3, Chapter 4, as a learner meets it: answers typed key by
 * key into the real MathLive field (a partial derivative's or a gradient's
 * label first, a differential, a percent, a rate with its unit, an exact
 * volume, a box's dimensions), a question held back until the one before it
 * is answered, and the figures: stacked fractions in the tree diagrams, an
 * exponent clear of its italic letter, a grouped tick, a flat sheet with all
 * its edges, and nothing drawn outside a figure (December 22, 2026).
 */

const CHAPTER = '/math/calculus-volume-3/04-differentiation-of-functions-of-several-variables/';
const PHONE = { width: 390, height: 844 };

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

/** The TeX of every formula a reader can see inside `scope`, spaces removed. */
const visibleTex = (scope) => scope.evaluate((el) => [...el.querySelectorAll('.katex')]
  .filter((node) => node.checkVisibility())
  .map((node) => (node.querySelector('annotation')?.textContent ?? node.textContent).replace(/\s+|\\left|\\right/g, '')));

test('4.3: a partial derivative typed with its label first grades correct, and a wrong one does not', async ({ page }) => {
  await gotoBuiltPage(page, '/math/calculus-volume-3/04-differentiation-of-functions-of-several-variables/03-partial-derivatives/');
  const partial = page.locator('fill-in[data-answer="8x+2y+3"]');
  expect(await typeAndCheck(page, partial, 'f_x→=8x+2y+3')).toBe('f_{x}=8x+2y+3');
  await expectStatus(partial, 'correct');

  // "del" is the keyboard's word for ∂.
  await gotoBuiltPage(page, '/math/calculus-volume-3/04-differentiation-of-functions-of-several-variables/03-partial-derivatives/');
  expect(await typeAndCheck(page, partial, 'delf/delx→=8x+2y+3')).toBe('\\frac{\\partial f}{\\partial x}=8x+2y+3');
  await expectStatus(partial, 'correct');

  await gotoBuiltPage(page, '/math/calculus-volume-3/04-differentiation-of-functions-of-several-variables/03-partial-derivatives/');
  await typeAndCheck(page, partial, 'f_x→=8x+2y');
  await expectStatus(partial, 'incorrect');
});

test('4.4: a total differential typed as a sum of two differentials grades correct against a stand-in key, and a wrong coefficient does not', async ({ page }) => {
  // No exercise of the section is keyed with one (docs/subjects/calculus.md,
  // ruling 240), so the shipped grader is given the key here, on the card
  // that asks for the value of dz of f(x,y)=4y²+x²y−2xy. The field writes a
  // typed dx as \differentialD x, which no unit test's plain "dx" shows.
  await gotoBuiltPage(page, '/math/calculus-volume-3/04-differentiation-of-functions-of-several-variables/04-tangent-planes-and-linear-approximations/');
  const card = page.locator('fill-in[data-question^="Find the differential $dz$ of the function"][data-question$="Enter the value of $dz.$"]');
  const useKey = () => card.evaluate((el) => { el.answer = '(2xy-2y)dx+(8y+x^{2}-2x)dy'; el.answerForm = ''; });
  await useKey();
  expect(await typeAndCheck(page, card, 'dz=(2xy-2y)dx+(x^2→+8y-2x)dy')).toBe('dz=\\left(2xy-2y\\right)\\differentialD x+\\left(x^2+8y-2x\\right)\\differentialD y');
  await expectStatus(card, 'correct');

  await gotoBuiltPage(page, '/math/calculus-volume-3/04-differentiation-of-functions-of-several-variables/04-tangent-planes-and-linear-approximations/');
  await useKey();
  await typeAndCheck(page, card, 'dz=(3xy-2y)dx+(x^2→+8y-2x)dy');
  await expectStatus(card, 'incorrect');
});

test('4.4: a percent labeled with its ratio, and an approximation labeled with ≈, grade correct', async ({ page }) => {
  await gotoBuiltPage(page, '/math/calculus-volume-3/04-differentiation-of-functions-of-several-variables/04-tangent-planes-and-linear-approximations/');
  const percent = page.locator('fill-in[data-question^="The radius $r$ and height $h$ of a right circular cylinder are measured"]');
  expect(await typeAndCheck(page, percent, 'dV/V→=13%')).toBe('\\frac{dV}{V}=13\\%');
  await expectStatus(percent, 'correct');

  const change = page.locator('fill-in[data-question$="Enter $dz,$ rounded to three decimal places."]');
  expect(await typeAndCheck(page, change, 'dz~~1.108')).toBe('dz\\approx1.108');
  await expectStatus(change, 'correct');

  await gotoBuiltPage(page, '/math/calculus-volume-3/04-differentiation-of-functions-of-several-variables/04-tangent-planes-and-linear-approximations/');
  await typeAndCheck(page, percent, '13');
  await expectStatus(percent, 'form');
});

test('4.5: a rate typed with its unit, in^2 or in^2/min, hears that the unit is left off', async ({ page }) => {
  await gotoBuiltPage(page, '/math/calculus-volume-3/04-differentiation-of-functions-of-several-variables/05-the-chain-rule/');
  const area = page.locator('fill-in[data-question^="A closed box is in the shape of a rectangular solid"]');
  await typeAndCheck(page, area, '12in^2');
  await expectStatus(area, 'unit');
  await expect(feedback(area)).toHaveText('That value is right — enter it without the unit.');

  // The "/" key puts what stands before it over a bar, and "min" is the
  // field's word for the minimum: the grader is handed \frac{12in^2}{\min}.
  await gotoBuiltPage(page, '/math/calculus-volume-3/04-differentiation-of-functions-of-several-variables/05-the-chain-rule/');
  await typeAndCheck(page, area, '12in^2→/min');
  await expectStatus(area, 'unit');
  await expect(feedback(area)).toHaveText('That value is right — enter it without the unit.');
});

test('4.6: a gradient typed with ∇f= first grades correct, and its components swapped do not', async ({ page }) => {
  await gotoBuiltPage(page, '/math/calculus-volume-3/04-differentiation-of-functions-of-several-variables/06-directional-derivatives-and-the-gradient/');
  const gradient = page.locator('fill-in[data-question*="First, enter the gradient vector"]');
  expect(await typeAndCheck(page, gradient, 'nablaf=<3,6>')).toBe('\\nabla f=<3,6>');
  await expectStatus(gradient, 'correct');

  await gotoBuiltPage(page, '/math/calculus-volume-3/04-differentiation-of-functions-of-several-variables/06-directional-derivatives-and-the-gradient/');
  await typeAndCheck(page, gradient, 'nablaf=<6,3>');
  await expectStatus(gradient, 'incorrect');
});

test('4.6: a direction as a unit vector is correct rationalized and unrationalized, and a vector of another length is not', async ({ page }) => {
  await gotoBuiltPage(page, '/math/calculus-volume-3/04-differentiation-of-functions-of-several-variables/06-directional-derivatives-and-the-gradient/');
  const direction = page.locator('fill-in[data-question*="$f(x,y)=xe^{-y},$"][data-question$="Enter the direction as a unit vector."]');
  expect(await typeAndCheck(page, direction, '<sqrt2→/2→,-sqrt2→/2→>')).toBe('<\\frac{\\sqrt2}{2},-\\frac{\\sqrt2}{2}>');
  await expectStatus(direction, 'correct');

  await gotoBuiltPage(page, '/math/calculus-volume-3/04-differentiation-of-functions-of-several-variables/06-directional-derivatives-and-the-gradient/');
  expect(await typeAndCheck(page, direction, '<1/sqrt2→→,-1/sqrt2→→>')).toBe('<\\frac{1}{\\sqrt2},-\\frac{1}{\\sqrt2}>');
  await expectStatus(direction, 'correct');

  await gotoBuiltPage(page, '/math/calculus-volume-3/04-differentiation-of-functions-of-several-variables/06-directional-derivatives-and-the-gradient/');
  await typeAndCheck(page, direction, '<1,-1>');
  await expectStatus(direction, 'incorrect');
});

test('4.7: the question that names the critical point waits for the point, and an absolute minimum does not give away where it is', async ({ page }) => {
  await gotoBuiltPage(page, '/math/calculus-volume-3/04-differentiation-of-functions-of-several-variables/07-maxima-minima-problems/');
  const point = page.locator('fill-in[data-question*="-x^2-5y^2+8x-10y-13"][data-question$="Enter the critical point $(x,y).$"]');
  const kind = page.locator('multiple-choice[data-question*="-x^2-5y^2+8x-10y-13"]');
  await expect(kind).toHaveCount(1);
  await expect(kind).toBeHidden();
  expect((await visibleTex(page.locator('body'))).filter((tex) => tex.includes('(4,-1)'))).toEqual([]);
  await typeAndCheck(page, point, '(4,-1)');
  await expectStatus(point, 'correct');
  await expect(kind).toBeVisible();
  expect((await visibleTex(kind)).some((tex) => tex.includes('(4,-1)'))).toBe(true);
  await kind.locator('.ap-mc-option[data-value="local maximum"]').click();
  await expect(kind).toContainText('Correct');

  // The checkpoint on the rectangle: the value, then the point.
  const value = page.locator('fill-in[data-question*="4x^2-2xy+6y^2-8x+2y+3"][data-question$="Enter the absolute minimum value."]');
  const where = page.locator('fill-in[data-question*="4x^2-2xy+6y^2-8x+2y+3"][data-question$="where the absolute minimum occurs."]');
  await expect(where).toHaveAttribute('data-answer', '(1,0)');
  await typeAndCheck(page, value, '-1');
  await expectStatus(value, 'correct');
  await expect(feedback(value)).toHaveText(/^Correct\b/);
  const shown = await visibleTex(feedback(value));
  expect(shown).toEqual(['-1']);
});

test('4.7: the exact volume of the can is correct as one fraction, and the unworked product is a matter of form', async ({ page }) => {
  await gotoBuiltPage(page, '/math/calculus-volume-3/04-differentiation-of-functions-of-several-variables/07-maxima-minima-problems/');
  const can = page.locator('fill-in[data-question^="Find the maximum volume of a cylindrical soda can"]');
  expect(await typeAndCheck(page, can, '64000/pi')).toBe('\\frac{64000}{\\pi}');
  await expectStatus(can, 'correct');

  await gotoBuiltPage(page, '/math/calculus-volume-3/04-differentiation-of-functions-of-several-variables/07-maxima-minima-problems/');
  expect(await typeAndCheck(page, can, 'pi(40/pi→)^2→*40')).toBe('\\pi\\left(\\frac{40}{\\pi}\\right)^2\\cdot40');
  await expectStatus(can, 'form');
  await expect(feedback(can)).toHaveText('That value is right — now write it as a single fraction.');
});

test('4.8: a box\'s dimensions in another order are correct, bare or in parentheses, and 3365 watches is correct where 3366 is not', async ({ page }) => {
  await gotoBuiltPage(page, '/math/calculus-volume-3/04-differentiation-of-functions-of-several-variables/08-lagrange-multipliers/');
  const box = page.locator('fill-in[data-question$="Enter the three dimensions in feet, separated by commas."]');
  const watches = page.locator('fill-in[data-question*="a watch manufacturer can produce"][data-answer="3365"]');
  expect(await typeAndCheck(page, box, '2,1,2')).toBe('2,1,2');
  await expectStatus(box, 'correct');
  await typeAndCheck(page, watches, '3365');
  await expectStatus(watches, 'correct');

  await gotoBuiltPage(page, '/math/calculus-volume-3/04-differentiation-of-functions-of-several-variables/08-lagrange-multipliers/');
  expect(await typeAndCheck(page, box, '(2,1,2)')).toBe('\\left(2,1,2\\right)');
  await expectStatus(box, 'correct');
  await typeAndCheck(page, watches, '3366');
  await expectStatus(watches, 'incorrect');

  await gotoBuiltPage(page, '/math/calculus-volume-3/04-differentiation-of-functions-of-several-variables/08-lagrange-multipliers/');
  await typeAndCheck(page, box, '2,2,2');
  await expectStatus(box, 'incorrect');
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

/**
 * What each figure draws, measured in the page in CSS pixels: `frame` is the
 * SVG's box on screen; a <text>'s `runs` are its text nodes, each with the
 * box of its INK (the glyphs, from the canvas text metrics at the run's own
 * font, set at the start the SVG text API gives — getBBox is the line of
 * type, which a digit does not fill); a shape's `box` is its path's box with
 * half its stroke. The masks that carry a tint and the rects that show it
 * through are not drawn shapes, and a clipped shape is cut to its clip.
 */
async function readFigures(page, selector = 'ap-figure svg') {
  await figuresReady(page);
  const figures = await page.evaluate((css) => {
    const canvas = document.createElement('canvas').getContext('2d');
    const box = (x0, y0, x1, y1) => ({ left: x0, top: y0, right: x1, bottom: y1 });
    const onScreen = (el, b) => {
      const m = el.getScreenCTM();
      const c = [[b.left, b.top], [b.right, b.top], [b.left, b.bottom], [b.right, b.bottom]]
        .map(([x, y]) => new DOMPoint(x, y).matrixTransform(m));
      return box(Math.min(...c.map((p) => p.x)), Math.min(...c.map((p) => p.y)), Math.max(...c.map((p) => p.x)), Math.max(...c.map((p) => p.y)));
    };
    const union = (boxes) => box(Math.min(...boxes.map((b) => b.left)), Math.min(...boxes.map((b) => b.top)), Math.max(...boxes.map((b) => b.right)), Math.max(...boxes.map((b) => b.bottom)));
    return [...document.querySelectorAll(css)].map((svg) => {
      const r = svg.getBoundingClientRect();
      const shapes = [], texts = [];
      for (const el of svg.querySelectorAll('text, line, polyline, polygon, path, circle, ellipse, rect')) {
        if (el.closest('mask, defs, clipPath') || (el.tagName === 'rect' && el.hasAttribute('mask'))) continue;
        if (el.tagName === 'text') {
          let index = 0;
          const runs = [];
          const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
          for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            const text = node.data, first = index;
            index += text.length;
            if (!text.trim()) continue;
            const lead = text.length - text.trimStart().length;
            const style = getComputedStyle(node.parentElement);
            canvas.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
            const ink = canvas.measureText(text.trim());
            const start = el.getStartPositionOfChar(first + lead);
            const b = box(start.x - ink.actualBoundingBoxLeft, start.y - ink.actualBoundingBoxAscent, start.x + ink.actualBoundingBoxRight, start.y + ink.actualBoundingBoxDescent);
            runs.push({ text: text.trim(), italic: style.fontStyle === 'italic', fontSize: parseFloat(style.fontSize), baseline: start.y, box: onScreen(el, b) });
          }
          if (runs.length) texts.push({ text: el.textContent, runs, box: union(runs.map((run) => run.box)) });
          continue;
        }
        const b = el.getBBox(), style = getComputedStyle(el);
        const half = style.stroke === 'none' ? 0 : parseFloat(style.strokeWidth) / 2;
        let s = onScreen(el, box(b.x - half, b.y - half, b.x + b.width + half, b.y + b.height + half));
        const clip = el.closest('[clip-path]')?.getAttribute('clip-path')?.match(/#([^)"']+)/)?.[1];
        const window_ = clip && document.getElementById(clip)?.firstElementChild;
        if (window_) {
          const w = window_.getBBox(), c = onScreen(el, box(w.x, w.y, w.x + w.width, w.y + w.height));
          s = box(Math.max(s.left, c.left), Math.max(s.top, c.top), Math.min(s.right, c.right), Math.min(s.bottom, c.bottom));
          if (s.left > s.right || s.top > s.bottom) continue;
        }
        shapes.push({ tag: el.tagName, box: s, source: el.outerHTML.slice(0, 160) });
      }
      return { label: svg.getAttribute('aria-label'), frame: box(r.left, r.top, r.right, r.bottom), texts, shapes };
    });
  }, selector);
  expect(figures.length, `figures matching ${selector}`).toBeGreaterThan(0);
  return figures;
}

const inside = (b, frame, slack = 0.5) => b.left >= frame.left - slack && b.top >= frame.top - slack
  && b.right <= frame.right + slack && b.bottom <= frame.bottom + slack;
const overlap = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 0
  && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 0;
const join = (...boxes) => ({
  left: Math.min(...boxes.map((b) => b.left)), top: Math.min(...boxes.map((b) => b.top)),
  right: Math.max(...boxes.map((b) => b.right)), bottom: Math.max(...boxes.map((b) => b.bottom)),
});

/** 4.5's tree diagrams, each with the number of fractions its spec writes. */
const TREES = [['It starts at z = f(x, y)', 'leads to x = x(t)', 8], ['It starts at z = f(x, y)', 'leads to x = g(u, v)', 14],
  ['It starts at w = f(x, y, z)', 'three branches', 21], ['It starts at w = f(x, y)', 'two branches', 14]];

async function checkTrees(page) {
  await gotoBuiltPage(page, `${CHAPTER}05-the-chain-rule/`);
  for (const [root, branch, count] of TREES) {
    const [tree, ...more] = await readFigures(page, `ap-figure svg[aria-label*="${root}"][aria-label*="${branch}"]`);
    const name = `${root}, ${branch}`;
    expect(more, name).toHaveLength(0);
    // A fraction is a bar (the figure's only rects) with one text centered over it and one under it.
    const bars = tree.shapes.filter((shape) => shape.tag === 'rect');
    expect(bars, `${name}: fraction bars`).toHaveLength(count);
    const parts = new Set();
    const labels = bars.map((bar) => {
      const { left, right, top, bottom } = bar.box, middle = (left + right) / 2, reach = 2 * (right - left);
      const near = tree.texts.filter((t) => Math.abs((t.box.left + t.box.right) / 2 - middle) < 0.2 * (right - left));
      const over = near.filter((t) => t.box.bottom <= top && top - t.box.bottom < reach / 4);
      const under = near.filter((t) => t.box.top >= bottom && t.box.top - bottom < reach / 4);
      expect(over, `${name}: one numerator over the bar at ${middle.toFixed(0)}, ${top.toFixed(0)}`).toHaveLength(1);
      expect(under, `${name}: one denominator under the bar at ${middle.toFixed(0)}, ${top.toFixed(0)}`).toHaveLength(1);
      expect(over[0].text).toMatch(/^[∂d][zwxy]$/);
      expect(under[0].text).toMatch(/^[∂d][xyztuv]$/);
      for (const part of [over[0], under[0]]) {
        expect(part.box.left, `${part.text} is no wider than its bar`).toBeGreaterThanOrEqual(left - 0.5);
        expect(part.box.right, `${part.text} is no wider than its bar`).toBeLessThanOrEqual(right + 0.5);
        parts.add(part);
      }
      return { text: `${over[0].text}/${under[0].text}`, box: join(bar.box, over[0].box, under[0].box) };
    });
    expect(parts.size, `${name}: no part serves two bars`).toBe(2 * count);
    for (const text of tree.texts) if (!parts.has(text)) labels.push(text);
    for (const label of labels) expect(inside(label.box, tree.frame), `${name}: ${label.text} is inside the figure`).toBe(true);
    const clashes = [];
    labels.forEach((a, i) => labels.slice(i + 1).forEach((b) => { if (overlap(a.box, b.box)) clashes.push(`${a.text} on ${b.text}`); }));
    expect(clashes, `${name}: labels that overlap`).toEqual([]);
  }
}

test('4.5: every stacked fraction of the tree diagrams is whole and inside its figure, and no two labels overlap, at the default width and at 390 pixels', async ({ page }) => {
  await checkTrees(page);
  await page.setViewportSize(PHONE);
  await checkTrees(page);
});

async function checkExponents(page) {
  await gotoBuiltPage(page, `${CHAPTER}05-the-chain-rule/`);
  const [ellipse] = await readFigures(page, 'ap-figure svg[aria-label^="The ellipse x² + 3y² + 4y − 4 = 0"]');
  const equation = ellipse.texts.filter((t) => t.text.replace(/\s+/g, '') === 'x2+3y2+4y−4=0');
  expect(equation).toHaveLength(1);
  const { runs } = equation[0];
  const exponents = runs.filter((run, k) => run.text === '2' && runs[k - 1]?.italic);
  expect(exponents).toHaveLength(2);
  for (const exponent of exponents) {
    const letter = runs[runs.indexOf(exponent) - 1];
    expect(['x', 'y']).toContain(letter.text);
    expect(exponent.fontSize).toBeLessThan(letter.fontSize);
    expect(exponent.baseline, `the exponent of ${letter.text} is raised`).toBeLessThan(letter.baseline);
    expect(overlap(letter.box, exponent.box), `the exponent's ink and ${letter.text}'s`).toBe(false);
    expect(exponent.box.left, `the exponent starts after ${letter.text}'s ink`).toBeGreaterThan(letter.box.right);
  }
}

test('4.5: an exponent in a figure\'s equation never touches its italic letter, at one and two device pixels, at both widths', async ({ browser, baseURL }) => {
  for (const deviceScaleFactor of [1, 2]) {
    for (const viewport of [{ width: 1280, height: 720 }, PHONE]) {
      const context = await browser.newContext({ baseURL, deviceScaleFactor, viewport });
      try {
        await checkExponents(await context.newPage());
      } finally {
        await context.close();
      }
    }
  }
});

test('4.7: ticks of a thousand or more are grouped on a surface\'s box, at both widths', async ({ page }) => {
  for (const viewport of [null, PHONE]) {
    if (viewport) await page.setViewportSize(viewport);
    await gotoBuiltPage(page, `${CHAPTER}07-maxima-minima-problems/`);
    const [trough] = await readFigures(page, 'ap-figure svg[aria-label^="The surface f(x, y) = 4x² + 9y² + 8x − 36y + 24"]');
    const [profit] = await readFigures(page, 'ap-figure svg[aria-label^="The surface f(x, y) = 48x + 96y"]');
    const ticks = (figure) => figure.texts.map((t) => t.text).filter((t) => /^−?[\d,]+$/.test(t));
    expect(ticks(trough)).toEqual(expect.arrayContaining(['2,000', '4,000']));
    expect(ticks(profit)).toEqual(expect.arrayContaining(['−2,000', '−4,000']));
    for (const tick of [...ticks(trough), ...ticks(profit)]) expect(tick).not.toMatch(/\d{4}/);
  }
});

/**
 * The strokes of an outline (width 1.3) in one figure, and the corners of its
 * tinted flat face: the corners of the hull of every mask polygon in `grey`.
 */
async function readSheet(page, selector, grey) {
  await figuresReady(page);
  const svg = page.locator(selector);
  await expect(svg).toHaveCount(1);
  return svg.evaluate((el, fill) => {
    const faces = [...el.querySelectorAll('mask polygon')].filter((p) => p.getAttribute('fill') === fill)
      .map((p) => [...p.points].map((q) => [q.x, q.y]));
    const strokes = [...el.querySelectorAll('line[stroke-width="1.3"]')].filter((l) => !l.closest('mask'))
      .map((l) => [[l.x1.baseVal.value, l.y1.baseVal.value], [l.x2.baseVal.value, l.y2.baseVal.value]]);
    return { faces, strokes };
  }, grey);
}

/** The stretches of the edge a→b that no stroke lies on, as [from, to] in its own length. */
function gapsAlong([a, b], strokes) {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const u = [(b[0] - a[0]) / length, (b[1] - a[1]) / length];
  const along = (p) => (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1];
  const off = (p) => Math.abs((p[0] - a[0]) * u[1] - (p[1] - a[1]) * u[0]);
  const spans = strokes.filter((s) => s.every((p) => off(p) < 0.1))
    .map((s) => s.map(along).sort((x, y) => x - y)).filter(([s, e]) => e > 0 && s < length).sort((x, y) => x[0] - y[0]);
  const gaps = [];
  let at = 0;
  for (const [s, e] of spans) { if (s > at + 0.1) gaps.push([at, s]); at = Math.max(at, e); }
  if (length > at + 0.1) gaps.push([at, length]);
  return gaps;
}

test('4.6: the flat sheet behind the bowl is one closed face with all four edges stroked, and the tangent plane under the surface keeps its open edges whole, at both widths', async ({ page }) => {
  for (const viewport of [null, PHONE]) {
    if (viewport) await page.setViewportSize(viewport);
    await gotoBuiltPage(page, `${CHAPTER}06-directional-derivatives-and-the-gradient/`);

    // The sheet is a `polygons` entry tinted 0.2 (#333333).
    const sheet = await readSheet(page, 'ap-figure svg[aria-label*="in front of a flat sheet, its tangent plane"]', '#333333');
    expect(sheet.faces, 'the sheet is one face').toHaveLength(1);
    const [corners] = sheet.faces;
    expect(corners).toHaveLength(4);
    const edges = corners.map((p, k) => [p, corners[(k + 1) % 4]]);
    const gaps = edges.map((edge) => gapsAlong(edge, sheet.strokes));
    // Three edges are clear of the bowl. The top one passes behind its rim,
    // which hides two short stretches between its ends and nothing else.
    expect(gaps.filter((g) => g.length === 0), 'edges stroked from corner to corner').toHaveLength(3);
    const [top] = gaps.filter((g) => g.length);
    const length = Math.hypot(...edges[gaps.indexOf(top)][0].map((v, k) => v - edges[gaps.indexOf(top)][1][k]));
    expect(top).toHaveLength(2);
    for (const [from, to] of top) {
      expect(from).toBeGreaterThan(1);
      expect(to).toBeLessThan(length - 1);
      expect(to - from).toBeLessThan(15);
    }

    // The tangent plane is a `surfaces` entry tinted 0.3 (#4d4d4d), under the
    // surface: its two near edges are in the open.
    const plane = await readSheet(page, 'ap-figure svg[aria-label*="above its tangent plane at the point"]', '#4d4d4d');
    expect(plane.faces.length).toBeGreaterThan(0);
    const points = plane.faces.flat();
    const least = (f) => points.reduce((best, p) => (f(p) < f(best) ? p : best));
    const left = least((p) => p[0]), right = least((p) => -p[0]), low = least((p) => -p[1]);
    expect(gapsAlong([left, low], plane.strokes), 'the front edge').toEqual([]);
    expect(gapsAlong([low, right], plane.strokes), 'the right edge').toEqual([]);
  }
});

const PAGES = ['01-functions-of-several-variables', '02-limits-and-continuity', '03-partial-derivatives',
  '04-tangent-planes-and-linear-approximations', '05-the-chain-rule', '06-directional-derivatives-and-the-gradient',
  '07-maxima-minima-problems', '08-lagrange-multipliers'];

test('no figure of the chapter draws anything outside its own box, at both widths', async ({ page }) => {
  const outside = [];
  for (const viewport of [null, PHONE]) {
    if (viewport) await page.setViewportSize(viewport);
    for (const slug of PAGES) {
      await gotoBuiltPage(page, `${CHAPTER}${slug}/`);
      for (const { label, frame, texts, shapes } of await readFigures(page)) {
        expect(texts.length + shapes.length, `${slug}: ${label}`).toBeGreaterThan(0);
        for (const item of [...texts, ...shapes]) {
          if (!inside(item.box, frame)) outside.push(`${viewport ? 390 : 'default'} ${slug}, "${label.slice(0, 60)}": ${item.text ?? item.source}`);
        }
      }
    }
  }
  expect(outside).toEqual([]);
});
