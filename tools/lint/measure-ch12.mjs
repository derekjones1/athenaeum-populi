// Measure the lints of chemistry-ch12.mjs (and the "prints the rate law"
// lint read anywhere in the body) on the whole Chemistry book, before any
// is turned on: every hit, by lint, page, and line.
//   node tools/lint/measure-ch12.mjs [content-root]
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { blankPreservingOffsets, maskCode, shortcodes, walkMarkdown } from '../lib/content.mjs';
import { CH12_LINTS, CH12_LINTS_ON } from './chemistry-ch12.mjs';
import { rateLawFooterHits } from './lints-leaks.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const KINDS = ['fillin', 'multiplechoice', 'graphplot', 'textin', 'selfcheck', 'sortbins'];
const LINTS = { ...CH12_LINTS, 'rate-law-anywhere': (text, items) => rateLawFooterHits(text, items, { anywhere: true }) };

export function measure(contentRoot = path.join(root, 'content/physical-sciences/chemistry')) {
  const hits = Object.fromEntries(Object.keys(LINTS).map((name) => [name, []]));
  for (const file of walkMarkdown(contentRoot)) {
    const src = readFileSync(file, 'utf8');
    const text = maskCode(src).replace(/<!--[\s\S]*?-->/g, blankPreservingOffsets);
    const items = KINDS.flatMap((kind) => [...shortcodes(text, kind)].map((sc) => ({ kind, ...sc }))).sort((a, b) => a.index - b.index);
    for (const [name, lint] of Object.entries(LINTS)) {
      for (const hit of lint(text, items)) hits[name].push({ file: path.relative(root, file), line: src.slice(0, hit.index).split('\n').length, message: hit.message });
    }
  }
  return hits;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const hits = measure(process.argv[2]);
  for (const [name, list] of Object.entries(hits)) {
    console.log(`\n## ${name}: ${list.length} hit(s)${CH12_LINTS_ON.includes(name) ? ' (on)' : ''}`);
    for (const hit of list) console.log(`- ${hit.file}:${hit.line} — ${hit.message.slice(0, 240)}`);
  }
}
