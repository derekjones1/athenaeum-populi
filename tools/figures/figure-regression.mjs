#!/usr/bin/env node
/**
 * Figure regression check — every spec-first figure must render byte for
 * byte across an engine change (assets/js/lib/math/graph-core.mjs).
 *
 *   npm run figures:snapshot -- <out.json> [--exclude <path>]... [--root <dir>]
 *       Render every figure under content/ through `toSvgString` and write
 *       { "<page>#<n>": "<svg>" } to <out.json>. Run BEFORE the change.
 *   npm run figures:compare -- <before.json> [<after.json>] [--exclude <path>]... [--root <dir>]
 *       Render again (or read <after.json>) and report every figure whose
 *       serialized SVG differs from <before.json>. Exits 1 on any difference.
 *
 * Figures are `apfigure` bodies, the options of a `multiplechoice
 * mode="graph"`, and any legacy `<div class="ap-figure" data-spec=…>`. A spec
 * the engine refuses is recorded as `ERROR <message>`, so a change that makes
 * a figure throw (or stop throwing) is a difference too. `--exclude` skips
 * every page whose path contains the given text — a page being edited during
 * the change, whose figures differ by its author's hand, not the engine's.
 *
 * Written December 20, 2026, from the Calculus Volume 1, Chapter 6 engine
 * round's scratchpad pair, because the repository had no such check.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { relative, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFigure, buildGraph, buildNumberLine, buildSpace, toSvgString } from '../../assets/js/lib/math/graph-core.mjs';
import { maskCode, shortcodes, walkMarkdown } from '../lib/content.mjs';
import { decodeHtmlEntities } from '../lib/html.mjs';

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const BUILDERS = { graph: buildGraph, numberline: buildNumberLine, figure: buildFigure, space: buildSpace };

/** `[[kind|null, json]]`, every figure spec on one page, in page order per family. */
export function pageSpecs(source) {
  const src = maskCode(source);
  const specs = [];
  for (const { params, inner, closed } of shortcodes(src, 'apfigure')) {
    if (closed) specs.push([params.kind || 'graph', inner.trim()]);
  }
  for (const { params, inner, closed } of shortcodes(src, 'multiplechoice')) {
    if (!closed || params.mode !== 'graph') continue;
    for (const opt of inner.split(/^===OPT===$/m)) {
      const body = opt.trim();
      if (body.startsWith('{')) specs.push([null, body]);
    }
  }
  for (const m of src.matchAll(/<div[^>]*class="ap-figure"[^>]*data-spec=(?:"([^"]*)"|'([^']*)')/g)) {
    specs.push([null, decodeHtmlEntities(m[1] ?? m[2])]);
  }
  return specs;
}

/** The serialized SVG of one spec, or `ERROR <message>` when the engine refuses it. */
export function renderSpec(kind, json) {
  try {
    const spec = JSON.parse(json);
    const k = kind ?? spec.kind ?? spec.type ?? 'graph';
    return toSvgString(spec, { builder: BUILDERS[k] });
  } catch (e) {
    return `ERROR ${e.message}`;
  }
}

/** `{ snapshot, rendered, threw }` for every page under `root`, minus excluded paths. */
export function snapshotTree(root = resolve(REPO, 'content'), { exclude = [] } = {}) {
  const snapshot = {};
  let rendered = 0;
  let threw = 0;
  for (const file of walkMarkdown(root)) {
    const rel = relative(REPO, file).replace(/\\/g, '/');
    if (exclude.some((x) => rel.includes(x) || file.includes(x))) continue;
    pageSpecs(readFileSync(file, 'utf8')).forEach(([kind, json], i) => {
      const svg = renderSpec(kind, json);
      snapshot[`${rel}#${i}`] = svg;
      if (svg.startsWith('ERROR ')) threw++; else rendered++;
    });
  }
  return { snapshot, rendered, threw };
}

/** `{ same, differ: [key…] }` — a key present on one side only differs. */
export function compareSnapshots(before, after) {
  let same = 0;
  const differ = [];
  for (const key of new Set([...Object.keys(before), ...Object.keys(after)])) {
    if (before[key] === after[key]) same++; else differ.push(key);
  }
  return { same, differ };
}

function parseArgs(argv) {
  const positional = [];
  const exclude = [];
  let root;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--exclude') exclude.push(argv[++i]);
    else if (argv[i] === '--root') root = resolve(argv[++i]);
    else positional.push(argv[i]);
  }
  return { positional, exclude, root };
}

const USAGE = 'usage: figure-regression.mjs snapshot <out.json> | compare <before.json> [<after.json>]  [--exclude <path>]... [--root <dir>]';

export function main(argv = process.argv.slice(2), log = console.log) {
  const [command, ...rest] = argv;
  const { positional, exclude, root } = parseArgs(rest);
  if (command === 'snapshot' && positional.length === 1) {
    const { snapshot, rendered, threw } = snapshotTree(root, { exclude });
    writeFileSync(positional[0], JSON.stringify(snapshot));
    log(`${rendered + threw} figures: ${rendered} rendered, ${threw} threw — written to ${positional[0]}`);
    return 0;
  }
  if (command === 'compare' && (positional.length === 1 || positional.length === 2)) {
    const before = JSON.parse(readFileSync(positional[0], 'utf8'));
    const after = positional[1] ? JSON.parse(readFileSync(positional[1], 'utf8')) : snapshotTree(root, { exclude }).snapshot;
    const { same, differ } = compareSnapshots(before, after);
    log(`${same} identical, ${differ.length} differ`);
    for (const key of differ) log(`  ${key}`);
    return differ.length ? 1 : 0;
  }
  log(USAGE);
  return 2;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = main();
}
