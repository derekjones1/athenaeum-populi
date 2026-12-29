// List each display equation wider than its box at a phone's width, with its
// TeX, for a reader to rule: a row whose part in view reads as complete ("=
// −44." with the rest out of sight) is broken into rows; a row visibly cut in
// mid-symbol scrolls and stays (docs/subjects/physics.md, "Stems, closings,
// and displays"). A list to read, never a failure. Until December 28, 2026
// each author and each parent wrote this script anew.
//
// Usage:
//   node tools/build/wide-displays.mjs [--width <px>] <page.md | /built/route/> [...]
//
// Two kinds of page, in one run or apart:
//
//   content/…/<page>.md   the Markdown, before any build (an author's use):
//       each `$$…$$` is set by the repository's KaTeX under the site's own
//       stylesheet and fonts, in a box as wide as the one it gets on the
//       page (`boxAt`), and printed with its line.
//   /subject/book/…/      a built page, from the server the other screenshot
//       tools read (`npm run serve:public &`, port 1315; PORT or SHOT_BASE to
//       override), every model answer and follow-up opened first; printed
//       with the heading it stands under. It says what the BUILD holds: a
//       page edited since is read by its Markdown.
//
// `--width` is the viewport, 390 when it is left out. A display is a formula
// on its own row; an inline formula, which wraps, is not read. A display with
// no width of its own on the built page is counted as not measured, never
// passed over. Exit 0 whatever is listed, 1 when a page cannot be read, 2 on
// a usage error.
//
// Drives the installed Chrome through tools/build/chrome-stdio-shim.sh, as
// screenshot-tiles.mjs does and for the same reason.

import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { mathSpans, shortcodes } from '../lib/content.mjs'
import { renderMath } from '../lib/katex.mjs'

const ROOT = fileURLToPath(new URL('../../', import.meta.url))
const PHONE = 390
// What a phone's page takes from the viewport before a display gets its box,
// in px: read off the built pages of Physics 1, December 28, 2026.
const TAKEN = { page: 48, 'equation box': 82, 'titled box': 82, 'model answer': 121, callout: 105 }
const LIST_INDENT = 24

/** The box a display gets: its name and its width at a viewport. */
export function boxAt({ box, listed }, width) {
  return { name: listed ? `${box}, list item` : box, px: width - TAKEN[box] - (listed ? LIST_INDENT : 0) }
}

/** Every display of a page's Markdown, in order: `{ tex, line, box, listed }`. */
export function pageDisplays(markdown) {
  const holders = [['equationbox', 'equation box'], ['titledbox', 'titled box'], ['selfcheck', 'model answer'], ['callout', 'callout']]
    .flatMap(([kind, box]) => [...shortcodes(markdown, kind)].map((sc) => ({ box, from: sc.index, to: sc.end })))
  return mathSpans(markdown, { maskCode: true }).filter((span) => span.display).map(({ tex, index }) => {
    const inside = holders.filter((holder) => holder.from < index && index < holder.to).sort((a, b) => b.from - a.from)[0]
    // A list item's own display is indented under its text, or opens on its marker's line.
    const lead = markdown.slice(markdown.lastIndexOf('\n', index - 1) + 1, index)
    return { tex: tex.trim(), line: markdown.slice(0, index).split('\n').length, box: inside?.box ?? 'page', listed: /^(?:\s{2,}|\s*(?:[-*]|\d+\.)\s)/.test(lead) }
  })
}

/** One printed line of the list. */
export const rowText = ({ where, tex, wide, px, box }) => `  ${where}: ${wide}px in a ${px}px box${box && box !== 'page' ? ` (${box})` : ''} — ${tex.replace(/\s+/g, ' ')}`

/** In the page: every display, its box and its own width, with all that hides one opened. */
function measure() {
  for (const details of document.querySelectorAll('details')) details.open = true
  const headings = [...document.querySelectorAll('h1, h2, h3, h4')]
  return [...document.querySelectorAll('.katex-display')].map((display) => {
    for (let box = display; box && box !== document.body && display.clientWidth === 0; box = box.parentElement) {
      box.hidden = false
      if (getComputedStyle(box).display === 'none') box.style.setProperty('display', 'block', 'important')
    }
    const above = headings.filter((heading) => heading.compareDocumentPosition(display) & Node.DOCUMENT_POSITION_FOLLOWING).at(-1)
    return {
      px: display.clientWidth,
      wide: display.scrollWidth,
      tex: display.querySelector('annotation')?.textContent ?? '',
      heading: (above?.textContent ?? '').replace(/#\s*$/, '').trim().replace(/\s+/g, ' '),
    }
  })
}

const isWide = ({ wide, px }) => px > 0 && wide > px + 1

/** The displays of one Markdown page wider than their boxes, on a Playwright page. */
export async function wideInMarkdown(page, markdown, width = PHONE) {
  const displays = pageDisplays(markdown)
  // The stylesheet and its fonts are given to the page as if a server had them.
  await page.route('http://displays.local/**', (route) => {
    const file = path.join(ROOT, 'static', decodeURIComponent(new URL(route.request().url()).pathname))
    return existsSync(file) && path.extname(file) ? route.fulfill({ path: file }) : route.fulfill({ contentType: 'text/html', body: '<!doctype html>' })
  })
  await page.goto('http://displays.local/')
  await page.setContent(`<!doctype html><html><head><link rel="stylesheet" href="http://displays.local/katex/katex.min.css"><style>*{box-sizing:border-box} body{margin:0;font:16px/1.75 sans-serif}</style><style>${
  readFileSync(path.join(ROOT, 'assets/css/custom.css'), 'utf8')}</style></head><body class="content">${
  displays.map((display) => `<div style="width:${boxAt(display, width).px}px${display.box === 'model answer' ? ';font-size:15px' : ''}">${renderMath(display.tex, { display: true })}</div>`).join('\n')}</body></html>`, { waitUntil: 'load' })
  await page.evaluate(() => document.fonts.ready)
  const rows = await page.evaluate(measure)
  await page.unroute('http://displays.local/**')
  return {
    total: displays.length,
    unread: 0,
    rows: displays.map((display, at) => ({ ...rows[at], tex: display.tex, where: `L${display.line}`, box: boxAt(display, width).name })).filter(isWide),
  }
}

/** The displays of one built page wider than their boxes, or null when the server has no such page. */
export async function wideOnRoute(page, address) {
  const response = await page.goto(address, { waitUntil: 'load' })
  if (response && !response.ok()) return null
  await page.evaluate(() => document.fonts.ready)
  const rows = await page.evaluate(measure)
  return {
    total: rows.length,
    unread: rows.filter((row) => !(row.px > 0)).length,
    rows: rows.filter(isWide).map((row) => ({ ...row, where: `under ${JSON.stringify(row.heading)}` })),
  }
}

async function main() {
  const usage = (detail) => {
    if (detail) console.error(`wide-displays: ${detail}`)
    console.error('usage: node tools/build/wide-displays.mjs [--width <px>] <page.md | /built/page/route/> [...]')
    process.exit(2)
  }
  const args = process.argv.slice(2)
  const widthAt = args.indexOf('--width')
  const width = widthAt < 0 ? PHONE : Number(args.splice(widthAt, 2)[1])
  if (!(Number.isInteger(width) && width >= 200) || !args.length || args.some((arg) => arg.startsWith('--'))) usage()
  for (const target of args) {
    if (target.endsWith('.md') ? !existsSync(target) : !target.startsWith('/')) usage(`${target} is neither a Markdown file nor a route that opens with "/"`)
  }
  const { chromium } = await import('playwright')
  const base = process.env.SHOT_BASE ?? `http://127.0.0.1:${process.env.PORT || 1315}`
  const browser = await chromium.launch({ executablePath: fileURLToPath(new URL('./chrome-stdio-shim.sh', import.meta.url)) })
  let failed = false
  let listed = 0
  try {
    const page = await browser.newPage({ viewport: { width, height: 844 } })
    for (const target of args) {
      let found = null
      let why = `${base}${target} is not a page the server has`
      try {
        found = target.endsWith('.md') ? await wideInMarkdown(page, readFileSync(target, 'utf8'), width) : await wideOnRoute(page, base + target)
      } catch (error) { why = error.message.split('\n')[0] }
      if (!found) { failed = true; console.error(`✖ ${target}: not read — ${why}`); continue }
      listed += found.rows.length
      console.log(`${target}: ${found.rows.length} of ${found.total} display(s) wider than the box at ${width}px${found.unread ? `; ${found.unread} NOT measured (no width on the page)` : ''}`)
      for (const row of found.rows) console.log(rowText(row))
    }
  } finally {
    await browser.close()
  }
  console.log(`${listed} display(s) to read: one whose part in view reads as complete is broken into rows; one visibly cut in mid-symbol scrolls and stays`)
  process.exit(failed ? 1 : 0)
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main()
