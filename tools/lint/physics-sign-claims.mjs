#!/usr/bin/env node
/**
 * Each "always positive" and "never negative" of a page, with its line.
 *
 *   npm run claims:signs -- <page or directory>…
 *
 * A magnitude and a speed can be zero, so "always positive" is untrue of
 * them and "never negative" is true (docs/briefs/physics/claim-pass.md, on
 * "always" and "never"). Which quantity a sentence speaks of is the reader's
 * to judge: this prints the sentences to read, and it never fails on one. It
 * reads the whole page, a hint, an alt, a Source note, and the footer too,
 * and also finds "always a positive number" and "can never be negative". The
 * same claim in other words ("is positive at every time") is not found.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseCliArgs } from '../lib/cli.mjs';
import { walkFiles } from '../lib/content.mjs';

const CLAIM = /\balways\s+(?:an?\s+)?positive\b|\bnever\s+(?:be\s+)?(?:an?\s+)?negative\b/gi;

/** `[{ line, claim, context }]`, in page order; the context is the claim's own paragraph, 90 characters to each side. */
export function signClaims(text) {
  const src = String(text);
  return [...src.matchAll(CLAIM)].map((m) => {
    const end = m.index + m[0].length;
    const before = src.slice(Math.max(0, m.index - 90), m.index).split(/\n\s*\n/).at(-1);
    const after = src.slice(end, end + 90).split(/\n\s*\n/)[0];
    return {
      line: src.slice(0, m.index).split('\n').length,
      claim: m[0].replace(/\s+/g, ' '),
      context: `${before}⟦${m[0]}⟧${after}`.replace(/\s+/g, ' ').trim(),
    };
  });
}

function main(argv) {
  let targets = [];
  try { targets = parseCliArgs(argv, { positional: { name: 'page or directory' } }).positional; } catch (error) { console.error(`claims:signs: ${error.message}`); }
  if (!targets.length) {
    console.error('usage: npm run claims:signs -- <page or directory>…');
    return 2;
  }
  let count = 0;
  for (const file of targets.flatMap((target) => walkFiles(target, { filter: (name) => name.endsWith('.md') }))) {
    const claims = signClaims(readFileSync(file, 'utf8'));
    if (!claims.length) continue;
    count += claims.length;
    console.log(`\n${file}`);
    for (const { line, context } of claims) console.log(`  line ${line}: …${context}…`);
  }
  console.log(`\n${count} claim(s) about a sign to read: can the quantity be zero?`);
  return 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = main(process.argv.slice(2));
