#!/usr/bin/env node
/**
 * render-page-figures.mjs — render every inline `<svg>` figure and every
 * `$$…$$` display-math block on a content page to PNG, so a reviewer can
 * look at what a learner sees without building the site.
 *
 *   node tools/figures/render-page-figures.mjs <page.md> <outdir> [--svg-only|--math-only]
 *
 * Writes `<outdir>/L<line>.png` per inline SVG, `<outdir>/A<line>.png` per
 * `apfigure` spec (`--svg-only` keeps both figure kinds), and `<outdir>/B<line>.png`
 * per display block (line = the page line the figure or block starts on),
 * clearing that directory's old renders first so a line shift after an edit
 * never leaves a stale image under a live name. Prints one line per render:
 * the name and the SVG's aria-label, or the block's first TeX line. Exits 1
 * when a spec does not parse, does not build, or did not draw.
 *
 * Why it exists: the math re-review pilot (Prealgebra 1.2, September 26,
 * 2026) found a base-10-block figure drawing 3 rods and 7 ones under an alt
 * describing 17 + 26, and carried 1s set over the wrong column in three
 * `{array}` blocks — both render wrong without throwing, so no gate sees
 * them. Rendering is local-only QA (system Chrome, through the same stdio
 * shim the browser suites use); nothing here runs in `npm test` except the
 * pure extraction below.
 *
 * `apfigure` shortcodes render too, to `<outdir>/A<line>.png` (line = the
 * shortcode's open tag; the spec is the JSON line after it), through the same
 * graph-core builders the browser uses. Until October 12, 2026 they did not:
 * the Precalculus chapters 11–12 re-review's figure checkers found the brief
 * pointing here and wrote their own helper, so a reviewer who only ran this
 * tool saw a page's inline SVGs and none of its spec-first figures. A single
 * spec renders by hand with `render-figure.mjs`. The option graphs of a
 * `multiplechoice mode="graph"` render the same way, each to `A<line>.png`
 * at its own spec line, printed with its option number.
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { basename, join, resolve } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('../..', import.meta.url)));
const SHIM = join(ROOT, 'tools/build/chrome-stdio-shim.sh');

/** Inline SVG figures, `apfigure` specs, and display-math blocks, each with its 1-based start line. */
export function extractRenderables(markdown) {
  const lines = markdown.split('\n');
  const svgs = [];
  const specs = [];
  const blocks = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const ap = line.match(/\{\{<\s*apfigure\b([^>]*)>\}\}(.*)$/);
    if (ap) {
      // Read as the shortcode reads it: `kind` is "graph" where the tag names
      // none, and the spec is everything up to the closing tag, on one line or
      // on many. Both were skipped with no word until December 27, 2026: Physics
      // 8.4's first graph was drawn wrong and never rendered. A malformed spec,
      // a kind there is no builder for, or a missing closing tag is reported.
      const kind = /\bkind="([^"]*)"/.exec(ap[1])?.[1] ?? 'graph';
      const CLOSE = /\{\{<\s*\/apfigure\s*>\}\}/;
      let j = i;
      let inner = ap[2];
      while (!CLOSE.test(inner) && j + 1 < lines.length && !/\{\{<\s*apfigure\b/.test(lines[j + 1])) { j += 1; inner += `\n${lines[j]}`; }
      let spec = null;
      let error = !CLOSE.test(inner) ? 'no {{< /apfigure >}} closes it' : ['graph', 'numberline', 'figure', 'space'].includes(kind) ? null : `no builder for kind ${JSON.stringify(kind)}`;
      try { if (!error) spec = JSON.parse(inner.split(CLOSE)[0]); } catch (err) { error = err.message; }
      specs.push({ line: i + 1, kind, spec, error });
      if (!error) i = j;
      continue;
    }
    // A graph choice (`multiplechoice mode="graph"`) holds one graph spec per
    // option, split by `===OPT===`. They were not rendered until December 20,
    // 2026: a checker saw the page's figures and none of the graphs a learner
    // chooses among.
    if (/^\{\{<\s*multiplechoice\b/.test(line)) {
      let j = i;
      while (j < lines.length && !/>\}\}\s*$/.test(lines[j])) j++;
      if (/mode="graph"/.test(lines.slice(i, j + 1).join('\n'))) {
        let option = 0;
        for (j += 1; j < lines.length && !/^\{\{<\s*\/multiplechoice/.test(lines[j]); j++) {
          const text = lines[j].trim();
          if (!text || text === '===OPT===') continue;
          option += 1;
          let spec = null; let error = null;
          try { spec = JSON.parse(text); } catch (err) { error = err.message; }
          // An option may be drawn in space: `"kind":"space"` in its own spec (as the shortcode reads it).
          specs.push({ line: j + 1, kind: spec && spec.kind === 'space' ? 'space' : 'graph', spec, error, option, choiceLine: i + 1 });
        }
        i = j;
        continue;
      }
    }
    if (/<svg[\s>]/.test(line)) {
      let j = i;
      while (j < lines.length && !lines[j].includes('</svg>')) j++;
      const text = lines.slice(i, j + 1).join('\n');
      svgs.push({ line: i + 1, text: text.slice(text.indexOf('<svg')) });
      i = j;
    } else if (line.trim() === '$$') {
      let j = i + 1;
      while (j < lines.length && lines[j].trim() !== '$$') j++;
      blocks.push({ line: i + 1, tex: lines.slice(i + 1, j).join('\n') });
      i = j;
    } else {
      const one = line.trim().match(/^\$\$(.+)\$\$$/);
      if (one) blocks.push({ line: i + 1, tex: one[1] });
    }
  }
  return { svgs, specs, blocks };
}

function viewBoxSize(svg) {
  const m = svg.match(/viewBox="\s*[-\d.]+\s+[-\d.]+\s+([\d.]+)\s+([\d.]+)\s*"/);
  return m ? { w: Number(m[1]), h: Number(m[2]) } : { w: 600, h: 300 };
}

/**
 * Run `shot`; if it throws, once more; if it throws again, say so under `name`
 * and return false. One Chrome launch that failed among a page's hundred ended
 * the run with a stack trace and left the rest unrendered (Calculus Volume 3,
 * 6.6, December 23, 2026).
 */
export function tryShot(name, shot, log = console.log) {
  for (let attempt = 1; ; attempt++) {
    try { shot(); return true; } catch (err) {
      if (attempt < 2) continue;
      log(`${name} SHOT ERROR: ${String(err.message).split('\n')[0]}${err.code ? ` (${err.code})` : ''}`);
      return false;
    }
  }
}

function shoot(htmlPath, pngPath, width, height) {
  const shot = tryShot(basename(pngPath, '.png'), () => execFileSync(SHIM, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=2',
    `--window-size=${width},${height}`, `--screenshot=${pngPath}`, pathToFileURL(htmlPath).href,
  ], { stdio: 'ignore', timeout: 60_000 }));
  if (!shot) process.exitCode = 1;
  return shot;
}

const BODY = 'margin:8px;background:#fff;color:#111;font-family:sans-serif';

async function main() {
  const args = process.argv.slice(2);
  const [page, out] = args.filter((a) => !a.startsWith('--'));
  if (!page || !out) {
    console.error('usage: node tools/figures/render-page-figures.mjs <page.md> <outdir> [--svg-only|--math-only]');
    process.exit(2);
  }
  const { svgs, specs, blocks } = extractRenderables(readFileSync(page, 'utf8'));
  mkdirSync(out, { recursive: true });
  for (const f of readdirSync(out)) if (/^[LAB]\d+\.(html|png)$/.test(f)) rmSync(join(out, f));

  if (!args.includes('--math-only') && specs.length) {
    const core = await import(pathToFileURL(join(ROOT, 'assets/js/lib/math/graph-core.mjs')).href);
    const builders = { graph: core.buildGraph, numberline: core.buildNumberLine, figure: core.buildFigure, space: core.buildSpace };
    for (const { line, kind, spec, error, option, choiceLine } of specs) {
      if (error) { console.log(`A${line} SPEC ERROR: ${error}`); process.exitCode = 1; continue; }
      let svg;
      try {
        svg = core.toSvgString(spec, { builder: builders[kind], color: null });
      } catch (err) {
        console.log(`A${line} BUILD ERROR: ${err.message}`);
        process.exitCode = 1;
        continue;
      }
      const { w, h } = viewBoxSize(svg);
      const drawn = Math.min(600, w);
      // a spec wider than the column (a 528px number line with row labels)
      // scales down to it on the page, so draw it at the column width here too
      if (drawn < w) svg = svg.replace(/ width="[\d.]+" height="[\d.]+"/, ` width="${drawn}" height="${(h * drawn / w).toFixed(1)}"`);
      const html = join(out, `A${line}.html`);
      writeFileSync(html, `<!doctype html><html><head><meta charset="utf-8"></head><body style="${BODY};width:600px">${svg}</body></html>`);
      if (!shoot(html, join(out, `A${line}.png`), 620, Math.ceil(h * (drawn / w)) + 60)) continue;
      const where = option ? `[option ${option} of the graph choice at line ${choiceLine}] ` : '';
      console.log(`A${line} ${where}${spec.ariaLabel || '(no ariaLabel)'}`);
    }
  }

  if (!args.includes('--math-only')) {
    for (const { line, text } of svgs) {
      const { w, h } = viewBoxSize(text);
      // The drawn width: a `width:100%` SVG stretches to the 600px column
      // (capped by its max-width), so its height scales up with it — the
      // window must follow or the bottom is cut off. Margins add ~48px.
      const style = (text.match(/<svg[^>]*style="([^"]*)"/) || [, ''])[1];
      const maxWidth = Number((style.match(/max-width:\s*([\d.]+)px/) || [])[1]) || Infinity;
      const drawn = Math.min(600, maxWidth, /(^|;)\s*width:\s*100%/.test(style) ? Infinity : w);
      const scale = drawn / w;
      const html = join(out, `L${line}.html`);
      writeFileSync(html, `<!doctype html><html><head><meta charset="utf-8"></head><body style="${BODY};width:600px">${text}</body></html>`);
      if (!shoot(html, join(out, `L${line}.png`), 620, Math.ceil(h * scale) + 60)) continue;
      console.log(`L${line} ${(text.match(/aria-label="([^"]*)"/) || [, '(no aria-label)'])[1]}`);
    }
  }
  if (!args.includes('--svg-only') && blocks.length) {
    const katex = (await import(pathToFileURL(join(ROOT, 'node_modules/katex/dist/katex.mjs')).href)).default;
    const css = pathToFileURL(join(ROOT, 'node_modules/katex/dist/katex.min.css')).href;
    for (const { line, tex } of blocks) {
      let body;
      try {
        body = katex.renderToString(tex, { displayMode: true, throwOnError: true });
      } catch (err) {
        console.log(`B${line} KATEX ERROR: ${err.message}`);
        continue;
      }
      const html = join(out, `B${line}.html`);
      writeFileSync(html, `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${css}"></head><body style="${BODY};font-size:24px;width:max-content;min-width:600px">${body}</body></html>`);
      const rows = (tex.match(/\\\\/g) || []).length + 1;
      // A wide step table overflows a 600px column and the screenshot crops
      // it (three fixers re-shot at 1,500px in the EA chapter 8–9 re-review):
      // the body grows to the block's own width and the window leaves room;
      // a row of stacked fractions is about twice a plain row's height.
      if (!shoot(html, join(out, `B${line}.png`), 1600, 80 + rows * (/\\[dt]?frac/.test(tex) ? 110 : 50))) continue;
      console.log(`B${line} ${tex.split('\n').find((l) => l.trim() && !l.includes('\\begin')) || tex}`.slice(0, 120));
    }
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await main();
}
