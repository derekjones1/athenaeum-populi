#!/usr/bin/env node
/**
 * What the answer field makes of a learner's keystrokes, recorded.
 *
 * MathLive rewrites what is typed: `dx` becomes `\differentialD x`, `min`
 * the operator `\min`, `>=` one sign. A grader test written in plain LaTeX
 * shows none of it — Calculus Volume 1's `(cosx-xsinx)dx`, typed as printed,
 * was `invalid` with every unit test green (December 23, 2026). The fixture
 * assets/js/lib/math/keyboard-writings.json holds, per case, the keystrokes
 * (`→` is the right-arrow key), the LaTeX the real field emitted, and the key,
 * form and verdict that writing is graded by; keyboard-writings.test.mjs
 * grades every one in `npm test`, with no browser.
 *
 *   npm run build                                # once; any built page serves
 *   node tools/build/keyboard-writings.mjs          compare the fixture with the field
 *   node tools/build/keyboard-writings.mjs --write  record what the field emits
 *
 * To add a case, write its `keys`, `key`, `form` and `verdict` with an empty
 * `latex`, and run with --write. A case whose verdict rests on the item's
 * question (the names its pin gives) carries it as `question`. Run it again whenever MathLive is upgraded
 * or a shortcut is added in fill-in.js. The browser is the machine's own
 * Chrome (AGENTS.md §Browsers).
 */
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium, expect } from '@playwright/test';
import { focusMathField, gotoBuiltPage } from '../../tests/helpers.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const FIXTURE = `${root}assets/js/lib/math/keyboard-writings.json`;
const PAGE = '/math/calculus-volume-1/04-applications-of-derivatives/02-linear-approximations-and-differentials/';
const PORT = '1321';
const SHIFTED = /[A-Z~!@#$%^&*()_+{}|:"<>?]/;

const write = process.argv.includes('--write');
const cases = JSON.parse(readFileSync(FIXTURE, 'utf8'));
const server = spawn(process.execPath, [`${root}tools/build/serve-public.mjs`], { env: { ...process.env, PORT }, stdio: 'ignore' });
let browser;
let changed = 0;
try {
  const base = `http://127.0.0.1:${PORT}`;
  for (let tries = 0; ; tries += 1) {
    try { await fetch(base); break; } catch (error) {
      if (tries > 50) throw error;
      await new Promise((done) => { setTimeout(done, 200); });
    }
  }
  browser = await chromium.launch({ executablePath: `${root}tools/build/chrome-stdio-shim.sh` });
  const page = await browser.newPage({ baseURL: base });
  await gotoBuiltPage(page, PAGE);
  await focusMathField(page, page.locator('fill-in math-field').first());
  for (const entry of cases) {
    // A new field each time, set as fill-in.js sets the page's own: MathLive
    // remembers the last keystrokes, and a cleared field reads them on.
    await page.evaluate(() => {
      const model = document.querySelector('fill-in math-field:not(#recorder)');
      document.querySelector('#recorder')?.remove();
      const el = document.createElement('math-field');
      el.id = 'recorder';
      model.parentElement.prepend(el);
      el.inlineShortcuts = { ...model.inlineShortcuts };
      el.focus();
    });
    const field = page.locator('#recorder');
    await expect.poll(() => field.evaluate((el) => document.activeElement === el)).toBe(true);
    for (const key of entry.keys) {
      // Shift is held where a keyboard needs it: `|` sent without it is read
      // as the backslash on the same key, which opens MathLive's LaTeX mode.
      if (key === '→') await page.keyboard.press('ArrowRight');
      else if (SHIFTED.test(key)) await page.keyboard.press(`Shift+${key}`);
      else await page.keyboard.type(key);
    }
    const latex = await field.evaluate((el) => el.value);
    if (latex === entry.latex) continue;
    changed += 1;
    console.log(`${entry.keys}\n  recorded ${entry.latex}\n  field    ${latex}`);
    entry.latex = latex;
  }
} finally {
  await browser?.close();
  server.kill();
}
if (write) writeFileSync(FIXTURE, `[\n${cases.map((entry) => `  ${JSON.stringify(entry)}`).join(',\n')}\n]\n`);
console.log(`${cases.length} case(s), ${changed} ${write ? 'recorded anew' : 'differ from the fixture'}`);
process.exitCode = changed && !write ? 1 : 0;
