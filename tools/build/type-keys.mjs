#!/usr/bin/env node
/**
 * Every fill-in key of a book, typed into its own answer field in Chrome.
 *
 * The ledger and the blind solve grade a key as LaTeX; a learner types it.
 * At the end of Calculus (December 23, 2026) every key of the three volumes
 * graded `correct` as written, and typed as printed about ninety did not:
 * every `[a,b]`, `sin^(-1)`, `sin^2x`, `(cos(x/2)+1)`. This reads each
 * built page, works out the keystrokes for each key, types them, presses
 * Check, and lists every verdict that is not `correct`.
 *
 *   npm run build
 *   node tools/build/type-keys.mjs math/calculus-volume-3
 *   node tools/build/type-keys.mjs math/calculus-volume-3/06-vector-calculus --out misses.json
 *
 * A miss is a question, not yet a defect: the keystrokes are this file's
 * reading of the key (`keystrokesFor`), and the line prints what the field
 * held. Run it when a chapter's pages are in, at a volume's end, and after a
 * MathLive upgrade. About two minutes a volume with three pages at a time.
 * The browser is the machine's own Chrome (AGENTS.md §Browsers).
 */
import { spawn } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const FUNCTION = /^(?:arc)?(?:sin|cos|tan|sec|csc|cot)$|^(?:sinh|cosh|tanh|coth|ln|log)$/;
const WORDS = {
  infty: 'oo', cup: 'U', le: '<=', leq: '<=', ge: '>=', geq: '>=', cdot: '*', times: '*', varphi: 'phi', varepsilon: 'epsilon',
  langle: '<', rangle: '>', circ: 'deg',
};
const GREEK = /^(?:alpha|beta|gamma|delta|epsilon|theta|lambda|mu|pi|rho|sigma|tau|phi|omega)$/;

function group(text, at) {
  let depth = 0;
  let i = at;
  do {
    if (text[i] === '\\') i += 1;
    else if (text[i] === '{') depth += 1;
    else if (text[i] === '}') depth -= 1;
    i += 1;
  } while (depth > 0 && i < text.length);
  return [text.slice(at + 1, i - 1), i];
}
function argument(text, from) {
  let at = from;
  while (text[at] === ' ') at += 1;
  if (text[at] === '{') return group(text, at);
  const command = /^\\[a-zA-Z]+/.exec(text.slice(at))?.[0];
  return command ? [command, at + command.length] : [text[at] ?? '', at + 1];
}

/**
 * The keys a learner presses for a LaTeX answer; `→` is the right arrow. null
 * for a writing this has no keys for (a fourth root, a matrix).
 */
export function keystrokesFor(latex) {
  let known = true;
  const read = (source) => {
    const text = source.replace(/(?<![a-zA-Z\\}])([\w.]+|\([^()]*\))\/(\d+|[a-z])/g, '\\frac{$1}{$2}');
    let out = '';
    let i = 0;
    const script = (mark, body, next) => {
      const keys = read(body);
      if (mark === '_') return `_${keys}${/^(?:\d+|[a-z])$/.test(keys) && /^\s*(?:[a-zA-Z(]|\\(?!frac))/.test(next) ? '' : '→'}`;
      return /^-?\d+$/.test(keys) && !/^\s*\d/.test(next) ? `^${keys}` : `^${keys.length > 1 ? `(${keys})` : keys}→`;
    };
    while (i < text.length) {
      const char = text[i];
      if (char === ' ') { i += 1; continue; }
      if (char === '{') { let body; [body, i] = group(text, i); out += read(body); continue; }
      if (char === '^' || char === '_') {
        let body;
        [body, i] = argument(text, i + 1);
        if (body === '\\circ') out += 'deg';
        else if (/(?:sum|int)(?:_[^→]*→)?$/.test(out)) out += `${char}${read(body)}→`;
        else if (char === '_') out += `_${read(body)}→`;
        // A one-digit exponent closes itself before an operator, not before the
        // comma or the closing bracket of a vector: `10^4,` leaves the comma raised.
        else out += /^\d$/.test(body) ? `^${body}${/^\s*(?:,|\\rangle|>)/.test(text.slice(i)) ? '→' : ''}` : `^${read(body).length > 1 ? `(${read(body)})` : read(body)}→`;
        continue;
      }
      if (char !== '\\') { out += char; i += 1; continue; }
      const name = /^\\([a-zA-Z]+|.)/.exec(text.slice(i))[1];
      i += name.length + 1;
      if (/^[dt]?frac$/.test(name)) {
        let top; let bottom;
        [top, i] = argument(text, i);
        [bottom, i] = argument(text, i);
        const keys = read(top);
        const plain = /^-?(?:[\d.]+|\d*(?:[a-zA-Z]|\\[a-zA-Z]+))$/.test(top);
        // A mixed number is typed with a space: 1 2/3.
        if (/\d$/.test(out) && /^\d+$/.test(top) && /^\d+$/.test(bottom)) { out += ` ${top}/${bottom}→`; continue; }
        const held = /[\w).→]$/.test(out);
        out += `${held ? '(' : ''}${plain ? keys : `(${keys})`}/${read(bottom)}→${held ? ')' : ''}`;
      } else if (name === 'sqrt') {
        let index = '';
        if (text[i] === '[') { const end = text.indexOf(']', i); index = text.slice(i + 1, end); i = end + 1; }
        let body;
        [body, i] = argument(text, i);
        if (index && index !== '3') known = false;
        out += `${index ? 'cbrt' : 'sqrt'}${read(body)}→`;
      } else if (FUNCTION.test(name)) {
        out += name;
        if (text[i] === '^' || text[i] === '_') {
          const mark = text[i];
          let body;
          [body, i] = argument(text, i + 1);
          out += script(mark, body, text.slice(i));
        } else if (name === 'log' && !/^\s*(?:\\left)?\s*\(/.test(text.slice(i))) out += ' '; // out of the base `log` opens
      } else if (name === 'operatorname' || name === 'mathbf' || name === 'mathrm') {
        let body;
        [body, i] = argument(text, i);
        out += read(body);
      } else if (name === 'sum' || name === 'int') out += name;
      else if (name === '%') out += '%';
      else if (name === 'lvert' || name === 'rvert') out += '|';
      else if (/^[,;:! ]$/.test(name) || name === 'left' || name === 'right') continue;
      else if (WORDS[name] || GREEK.test(name)) {
        // `Arho` stands as four letters: a product is typed with its sign.
        const run = /[a-zA-Z]+$/.exec(out)?.[0] ?? '';
        const parted = GREEK.test(name) || name.startsWith('var') ? run && !/(?:sin|cos|tan|sec|csc|cot|sinh|cosh|tanh|ln|log|sqrt)$/.test(run) : false;
        // `kpi` and `4pirho` are read as they stand (readKeyboard), and `single-term` takes no written sign.
        const mark = !parted || run.endsWith('pi') ? '' : run.endsWith('d') || name === 'pi' ? ' ' : '*';
        out += `${mark}${WORDS[name] ?? name}`;
      } else known = false;
    }
    return out;
  };
  const keys = read(String(latex)).replace(/→+$/, '');
  return known ? keys : null;
}

/** The built pages at or under `path` that hold a fill-in, as routes: an alias page, which only redirects, holds none. */
function routesUnder(path) {
  const at = `${root}public/${path}`;
  if (!existsSync(at)) return [];
  return [
    ...(existsSync(`${at}/index.html`) && readFileSync(`${at}/index.html`, 'utf8').includes('<fill-in') ? [`/${path}/`] : []),
    ...readdirSync(at, { withFileTypes: true }).filter((entry) => entry.isDirectory()).flatMap((entry) => routesUnder(`${path}/${entry.name}`)),
  ];
}

async function main() {
  const args = process.argv.slice(2);
  const flag = (name) => { const i = args.indexOf(name); return i === -1 ? undefined : args.splice(i, 2)[1]; };
  const out = flag('--out');
  const pages = Number(flag('--pages') ?? 3);
  const queue = args.flatMap((path) => routesUnder(path.replace(/^\/|\/$/g, '')));
  if (!queue.length) { console.error('usage: node tools/build/type-keys.mjs <built path> [--pages 3] [--out misses.json]'); process.exit(2); }
  const { chromium } = await import('@playwright/test');
  const port = process.env.PORT ?? '1323';
  const base = `http://127.0.0.1:${port}`;
  const server = spawn(process.execPath, [`${root}tools/build/serve-public.mjs`], { env: { ...process.env, PORT: port }, stdio: 'ignore' });
  let browser;
  const tally = {};
  const misses = [];
  try {
    for (let tries = 0; ; tries += 1) {
      try { await fetch(base); break; } catch (error) {
        if (tries > 50) throw error;
        await new Promise((done) => { setTimeout(done, 200); });
      }
    }
    browser = await chromium.launch({ executablePath: `${root}tools/build/chrome-stdio-shim.sh` });
    await Promise.all(Array.from({ length: pages }, async () => {
      const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
      while (queue.length) {
        const route = queue.shift();
        const response = await page.goto(`${base}${route}`, { waitUntil: 'load' });
        // A build that runs meanwhile takes pages away, and no items would read as no misses.
        if (!response?.ok()) throw new Error(`${route}: ${response?.status()} — is a build running?`);
        // A follow-up is hidden until its item is right.
        await page.evaluate(() => document.querySelectorAll('ap-followup, [hidden]').forEach((el) => { if (el.querySelector('fill-in')) el.hidden = false; }));
        for (const item of await page.$$('fill-in')) {
          const key = await item.evaluate((el) => el.dataset.answer);
          const keys = keystrokesFor(key);
          let result = { status: 'untyped' };
          if (keys !== null) {
            await item.evaluate((el) => el.scrollIntoView({ block: 'center' }));
            await page.waitForFunction((el) => typeof el.querySelector('math-field')?.executeCommand === 'function', item);
            await item.evaluate((el) => el.querySelector('math-field').focus());
            await page.waitForFunction((el) => document.activeElement === el.querySelector('math-field'), item);
            for (const char of keys) {
              await page.keyboard.press(char === '→' ? 'ArrowRight' : char === ' ' ? 'Space' : /[A-Z~!@#$%^&*()_+{}|:"<>?]/.test(char) ? `Shift+${char}` : char);
            }
            result = await item.evaluate(async (el) => {
              const field = el.querySelector('math-field').value;
              [...el.querySelectorAll('button')].find((button) => /check/i.test(button.textContent)).click();
              for (let tries = 0; tries < 200 && !el.status; tries += 1) await new Promise((done) => { setTimeout(done, 10); });
              return { field, status: el.status || 'none' };
            });
          }
          tally[result.status] = (tally[result.status] ?? 0) + 1;
          if (result.status !== 'correct') misses.push({ route, question: await item.evaluate((el) => el.dataset.question), key, keys, ...result });
        }
      }
    }));
  } finally {
    await browser?.close();
    server.kill();
  }
  for (const { route, key, keys, field, status } of misses) console.log(`${status}  ${route}\n    key    ${key}\n    typed  ${keys}\n    field  ${field}`);
  console.log(JSON.stringify(tally));
  if (out) writeFileSync(out, `${JSON.stringify(misses, null, 1)}\n`);
  process.exitCode = misses.length ? 1 : 0;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
