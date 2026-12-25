// Three things the stylesheet does that only a browser can show. The page
// under test is made here from the site's own custom.css and KaTeX, so no
// build is needed; Chrome is the installed one, through the shim the browser
// suites use. Where there is no Chrome the tests are skipped, and say so.
//
//   1. A display equation shows the whole of its last line: its scroll box
//      cut the "dt" under a fraction bar and the subscripts of "t₂ − t₁",
//      and a fix by `overflow-y: visible` or `auto` brings back a vertical
//      scrollbar.
//   2. A heading whose words nearly fill the line has no empty line under it.
//   3. A breadcrumb's name that does not fit ends in an ellipsis.
// (Physics 1 Chapter 3, December 24, 2026.)
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import katex from 'katex';
import { chromium } from '@playwright/test';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const SHIM = `${ROOT}tools/build/chrome-stdio-shim.sh`;
const found = Boolean(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH)
  || ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', `${process.env.HOME}/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`].some(existsSync)
  || ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser'].some((name) => spawnSync('which', [name]).status === 0);
const skip = found ? false : 'no installed Chrome';

const display = (tex) => katex.renderToString(tex, { displayMode: true, throwOnError: true });
const DISPLAYS = ['v(t) = \\frac{d}{dt}x(t)', 't_2 - t_1', 'x = x_0 + v_0t + \\frac{1}{2}at^2', '\\int_0^{\\pi/2}\\tfrac{d\\theta}{\\sqrt{1-k^2\\sin^2\\theta}}'];
const WIDE = `x = ${Array.from({ length: 40 }, (_, i) => `a_{${i}}`).join(' + ')}`;

// The theme's own rules for the parts under test, as Hextra's compiled
// stylesheet sets them; custom.css comes after, as on the site.
const THEME = `*{box-sizing:border-box;margin:0;padding:0;border:0 solid} body{font:16px/1.5 Helvetica,Arial,sans-serif}
.content{padding:0 24px;max-width:720px} .content p{margin-top:24px;line-height:28px} .content h3{font-size:24px;line-height:32px;margin-top:32px;font-weight:600}
.subheading-anchor{margin-left:4px;opacity:0} .subheading-anchor::after{content:"#";padding-inline:4px}
.crumbs{display:flex;gap:4px;overflow:hidden;font-size:14px;width:340px} .hx\\:whitespace-nowrap{white-space:nowrap}
.hx\\:text-ellipsis{text-overflow:ellipsis;overflow:hidden;min-width:24px} .hx\\:inline-block{display:inline-block}`;

const crumb = (name) => `<div class="hx:whitespace-nowrap hx:text-ellipsis"><a href="#" class="hx:inline-block">${name}</a></div>`;
const HTML = `<!doctype html><html><head><style>${readFileSync(`${ROOT}static/katex/katex.min.css`, 'utf8')}</style><style>${THEME}</style><style>${readFileSync(`${ROOT}assets/css/custom.css`, 'utf8')}</style></head><body>
<div class="crumbs">${crumb('Physical Sciences')}${crumb('Physics 1')}${crumb('Motion Along a Straight Line')}<div class="hx:whitespace-nowrap" id="own">Finding Velocity and Displacement from Acceleration</div></div>
<div class="content"><p>Text above.</p>${DISPLAYS.map((tex) => `${display(tex)}<p>Text between.</p>`).join('')}
<div class="ap-titled-box"><p>Text.</p>${display(DISPLAYS[0])}<p>Text.</p></div><div class="ap-equation-box">${display(DISPLAYS[0])}</div>
<section id="wide">${display(WIDE)}</section>
<h3><span id="words">Explain velocity and time</span> <a href="#h" class="subheading-anchor"></a></h3><p>Text.</p></div></body></html>`;

test('what the stylesheet shows in a browser', { skip }, async (t) => {
  const browser = await chromium.launch({ executablePath: SHIM });
  try {
    for (const width of [1280, 390]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      await page.setContent(HTML);

      await t.test(`${width} px: a display shows its whole last line and has no vertical scrollbar`, async () => {
        const rows = await page.evaluate(() => [...document.querySelectorAll('.katex-display')].map((el) => ({
          tex: el.querySelector('annotation').textContent.slice(0, 30),
          hidden: el.scrollHeight - el.clientHeight,
          overflowY: getComputedStyle(el).overflowY,
        })));
        assert.equal(rows.length, DISPLAYS.length + 3);
        for (const row of rows) {
          assert.ok(row.hidden <= 0, `${row.tex}: ${row.hidden} px of the display are cut or scroll`);
          assert.equal(row.overflowY, 'hidden', `${row.tex}: a box that may scroll down shows a scrollbar`);
        }
      });

      await t.test(`${width} px: a wide display scrolls inside itself, and the space round a display is what it was`, async () => {
        const { wide, page: over, gaps } = await page.evaluate(() => {
          const el = document.querySelector('#wide .katex-display');
          const box = (node) => node.getBoundingClientRect();
          return {
            wide: el.scrollWidth > el.clientWidth + 1,
            page: document.documentElement.scrollWidth > window.innerWidth,
            gaps: [...document.querySelectorAll('.content > .katex-display')].map((d) => {
              const math = box(d.querySelector('.katex'));
              return [math.top - box(d.previousElementSibling).bottom, box(d.nextElementSibling).top - math.bottom].map(Math.round);
            }),
          };
        });
        assert.equal(wide, true);
        assert.equal(over, false, 'the page itself scrolls sideways');
        // KaTeX's 1em above; the next paragraph's own 24px below.
        for (const gap of gaps) assert.deepEqual(gap, [16, 24]);
      });

      await t.test(`${width} px: a heading that fills its line has no empty line under it`, async () => {
        const heights = await page.evaluate(() => {
          const heading = document.querySelector('h3');
          const words = document.querySelector('#words');
          words.style.whiteSpace = 'nowrap';
          // The column ends 3 px after the last word: no room for the "#".
          heading.style.width = `${Math.ceil(words.getBoundingClientRect().width) + 3}px`;
          // …and it is the page's own right edge, with the gutter after it.
          heading.style.marginLeft = 'auto';
          return heading.getBoundingClientRect().height;
        });
        assert.equal(heights, 32, 'the permalink takes a line of its own');
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth), false);
      });

      await t.test(`${width} px: a breadcrumb's name that does not fit ends in an ellipsis`, async () => {
        const rows = await page.evaluate(() => [...document.querySelectorAll('.crumbs a, #own')].map((el) => {
          const style = getComputedStyle(el);
          const outer = el.id ? el : el.parentElement;
          return { name: el.textContent, cut: outer.scrollWidth > outer.clientWidth || el.scrollWidth > el.clientWidth, dots: style.display === 'block' && style.overflowX === 'hidden' && style.textOverflow === 'ellipsis' };
        }));
        assert.equal(rows.length, 4);
        assert.ok(rows.every((row) => row.cut), JSON.stringify(rows));
        assert.deepEqual(rows.filter((row) => !row.dots).map((row) => row.name), []);
        const strip = await page.evaluate(() => { const el = document.querySelector('.crumbs'); return el.scrollWidth - el.clientWidth; });
        assert.ok(strip <= 0, 'the row itself cuts the last name');
      });
      await page.close();
    }
  } finally {
    await browser.close();
  }
});
