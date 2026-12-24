/**
 * Resolve every external URL printed in the content tree and report the
 * ones that no longer answer. Report-only: it needs the network, and a
 * publisher's bot wall (403/406 to a script) is not a dead page, so it is
 * not part of `npm test` or `npm run ci`. Run it by hand before calling a
 * book complete, and after a source re-pin.
 *
 * The biology completion audit (September 5, 2026) was the first time the
 * 198 openstax.org/l/ Link to Learning redirects were followed; four had
 * rotted to 404 (errata 314–317). Nothing had checked them before because
 * `check:links` reads only the built site's internal links.
 *
 *   node tools/build/check-external-links.mjs [content-root] [--only-openstax]
 *        [--concurrency 8] [--json out.json] [--register file.json]
 *
 * Exit 0 always unless --strict, in which case a confirmed 404/410 or a
 * network failure fails the run (bot walls still pass).
 *
 * Redirects are followed by hand, so a result names the last address it
 * reached (`finalUrl`) even when that address never answers. A HEAD that
 * answers 404/410/403/405/406/5xx is repeated as a GET (comtradeplus.un.org
 * and nvlpubs.nist.gov answer HEAD 404 and GET 200); a result with no
 * answer or a 5xx is tried twice more before it is recorded.
 *
 * `--register` writes the committed register of the root's addresses that
 * are not ok (external-links-register.mjs: one sorted row per address, a
 * hand-set `browser` field kept). Each physical-sciences book has its own
 * (`externalLinksRegister`, tools/lib/books.mjs), which
 * tools/lint/chemistry-links.mjs reads offline:
 *
 *   … content/physical-sciences/chemistry --register data/verification/external-links.json
 *   … content/physical-sciences/physics-1 --register data/verification/external-links-physics-1.json
 *
 * The file is replaced whole, so a register is written only from its own
 * book's whole content root; any other pair is refused (exit 2) before a
 * link is followed. The math and life-sciences books have no register:
 * their dead links were handled by errata at their completion audits.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { walkFiles } from '../lib/content.mjs';
import { classify, registerRefusal, registerRows, retryAsGet, serializeRegister, shouldRetry } from './external-links-register.mjs';

const args = process.argv.slice(2);
const flag = (name) => { const i = args.indexOf(`--${name}`); return i === -1 ? undefined : (args[i + 1] ?? true); };
const root = args.find((a) => !a.startsWith('--') && args[args.indexOf(a) - 1]?.startsWith('--') !== true && !/^\d+$/.test(a)) || 'content';
const onlyOpenstax = args.includes('--only-openstax');
const strict = args.includes('--strict');
const concurrency = Number(flag('concurrency') || 8);
const jsonOut = typeof flag('json') === 'string' ? flag('json') : null;
const registerOut = typeof flag('register') === 'string' ? flag('register') : null;
const refusal = registerOut ? registerRefusal(root, registerOut) : null;
if (refusal) {
  console.error(`check-external-links: no register written — ${refusal}`);
  process.exit(2);
}

// A backtick ends a URL: the corpus prints source URLs inside inline-code
// spans in its footers (`https://openstax.org/l/22AntiMicrob`), and swallowing
// the closing delimiter reported the live link as a 404.
const URL_RE = /https?:\/\/[^\s)"'<>\]`]+/g;
const SKIP = /^https?:\/\/(?:openstax\.org\/(?!l\/)|creativecommons\.org|athenaeumpopuli\.org)/;

const found = new Map(); // url -> Set(paths)
for (const file of walkFiles(root)) {
  if (!file.endsWith('.md')) continue;
  const text = readFileSync(file, 'utf8');
  for (const m of text.matchAll(URL_RE)) {
    const url = m[0].replace(/[.,;:]+$/, '');
    if (SKIP.test(url)) continue;
    if (onlyOpenstax && !/^https?:\/\/openstax\.org\/l\//.test(url)) continue;
    if (!found.has(url)) found.set(url, new Set());
    found.get(url).add(file);
  }
}

const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128 Safari/537.36 athenaeum-populi-link-check';
async function request(url, method) {
  let current = url;
  for (let hop = 0; hop < 10; hop += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 30_000);
    try {
      const res = await fetch(current, { method, redirect: 'manual', signal: controller.signal, headers: { 'user-agent': UA, accept: method === 'HEAD' ? '*/*' : 'text/html,*/*' } });
      await res.body?.cancel().catch(() => {});
      const location = res.headers.get('location');
      if (res.status >= 300 && res.status < 400 && location) { current = new URL(location, current).href; continue; }
      return { status: res.status, finalUrl: current };
    } catch (error) {
      return { status: 0, error: error?.cause?.code || error?.name || String(error), finalUrl: current };
    } finally { clearTimeout(timer); }
  }
  return { status: 0, error: 'too many redirects', finalUrl: current };
}

async function probeOnce(url) {
  const head = await request(url, 'HEAD');
  return head.status && !retryAsGet(head.status) ? head : request(url, 'GET');
}

async function probe(url) {
  let result = await probeOnce(url);
  for (let attempt = 0; attempt < 2 && shouldRetry(result); attempt += 1) result = await probeOnce(url);
  return result;
}

const urls = [...found.keys()].sort();
const results = [];
let next = 0;
await Promise.all(Array.from({ length: Math.min(concurrency, urls.length) }, async () => {
  while (next < urls.length) {
    const url = urls[next++];
    const r = await probe(url);
    results.push({ url, ...r, kind: classify(r), pages: [...found.get(url)].sort() });
  }
}));
results.sort((a, b) => a.url.localeCompare(b.url));

const tally = {};
for (const r of results) tally[r.kind] = (tally[r.kind] || 0) + 1;
console.log(`external links: ${urls.length} distinct URL(s) across ${root} — ${Object.entries(tally).map(([k, v]) => `${v} ${k}`).join(', ')}`);
for (const r of results) {
  if (r.kind === 'ok') continue;
  console.log(`  ${r.kind.padEnd(11)} ${r.status || r.error}  ${r.url}${r.finalUrl && r.finalUrl !== r.url ? `  →  ${r.finalUrl}` : ''}`);
  for (const p of r.pages) console.log(`               ${p}`);
}
if (jsonOut) writeFileSync(jsonOut, JSON.stringify(results, null, 1));
if (registerOut) {
  const previous = existsSync(registerOut) ? JSON.parse(readFileSync(registerOut, 'utf8')).rows ?? [] : [];
  writeFileSync(registerOut, serializeRegister(root, registerRows(results, previous, new Date().toLocaleDateString('en-CA'))));
  console.log(`register written: ${registerOut}`);
}
if (strict && results.some((r) => r.kind === 'dead' || r.kind === 'unreachable')) process.exit(1);
