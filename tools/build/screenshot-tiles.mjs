// Capture a built page as readable viewport tiles, top to bottom, for the
// rendered-page reading (docs/briefs/chemistry/render-reader.md): a reader
// compares the tiles with the printed book's pages. One full-page screenshot
// of a section is 20,000 px tall and unreadable; tiles of one viewport, with
// an overlap so no line is cut on both, are.
//
// Usage:
//   npm run build && npm run serve:public &   (port 1315; set PORT or
//                                               SHOT_BASE to override)
//   node tools/build/screenshot-tiles.mjs [--width 390] <outDir> </built/page/route/> [...]
//
// Writes <outDir>/<last route segment>/tile-NN.png (light theme, 1100×1500,
// 120 px overlap) and prints, per route, the tile count, the page height,
// and how many KaTeX errors and page errors the visit raised — a page that
// reports either is not ready to be read.
//
// `--width <px>` reads the page at another viewport: `--width 390` is a phone,
// its tiles 390 px wide and 844 px tall. With it each route also prints the
// document's scrollWidth against the viewport and names the widest element
// that runs past the right edge — one a learner cannot reach, so nothing
// inside a box that scrolls sideways of its own (a wide equation or table) —
// or says that none does. Give the phone tiles their own <outDir>: a tile's
// name does not carry the width.
//
// Drives the installed Chrome through tools/build/chrome-stdio-shim.sh, as
// screenshot-page.mjs does and for the same reason.

import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const chromeShim = fileURLToPath(new URL('./chrome-stdio-shim.sh', import.meta.url))
const args = process.argv.slice(2)
const widthAt = args.indexOf('--width')
const asked = widthAt < 0 ? null : Number(args.splice(widthAt, 2)[1])
const [outRoot, ...routes] = args
if (!outRoot || routes.length === 0 || (asked !== null && !(Number.isInteger(asked) && asked >= 200)) || args.some((arg) => arg.startsWith('--'))) {
  console.error('usage: node tools/build/screenshot-tiles.mjs [--width <px>] <outDir> </built/page/route/> [...]')
  process.exit(2)
}
const base = process.env.SHOT_BASE ?? `http://127.0.0.1:${process.env.PORT || 1315}`
const WIDTH = asked ?? 1100
const HEIGHT = asked === null ? 1500 : 844
const OVERLAP = 120

/** In the page: its scrollWidth, and the element that runs farthest past the right edge outside any box that scrolls sideways itself. */
function overflowOf(width) {
  const held = (element) => {
    for (let box = element.parentElement; box && box !== document.body; box = box.parentElement) {
      const { overflowX } = getComputedStyle(box)
      if (/auto|scroll/.test(overflowX)) return 'scrolls'
      if (/hidden|clip/.test(overflowX) && box.getBoundingClientRect().right <= width + 1) return 'cut'
    }
    return null
  }
  let widest = null
  for (const element of document.body.querySelectorAll('*')) {
    const box = element.getBoundingClientRect()
    if (box.width <= 1 || box.height <= 1 || box.left >= width || box.right <= width + 1 || (widest && box.right <= widest.right)) continue
    // (KaTeX's stretchy roots are 400em drawings cut to size, and its MathML is for a screen reader.)
    if (element.closest('.katex svg, .katex-mathml')) continue
    // A box that cuts its content off loses it too, in the page's own text;
    // the theme's breadcrumb above it is meant to be cut.
    const by = held(element)
    if (by === 'scrolls' || (by === 'cut' && !element.closest('.content'))) continue
    if (getComputedStyle(element).visibility === 'hidden') continue
    const classes = typeof element.className === 'string' ? element.className.trim().split(/\s+/).filter(Boolean).slice(0, 3) : []
    widest = {
      right: Math.round(box.right),
      wide: Math.round(box.width),
      top: Math.round(box.top + window.scrollY),
      name: `<${element.tagName.toLowerCase()}${element.id ? `#${element.id}` : ''}${classes.map((name) => `.${name}`).join('')}>`,
      text: (element.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60),
    }
  }
  return { scrollWidth: document.documentElement.scrollWidth, widest }
}

const browser = await chromium.launch({ executablePath: chromeShim })
const context = await browser.newContext({
  viewport: { width: WIDTH, height: HEIGHT },
  colorScheme: 'light',
  deviceScaleFactor: 1,
})
let failed = false
for (const route of routes) {
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', (error) => errors.push(String(error)))
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()) })
  await page.goto(base + route, { waitUntil: 'networkidle' })
  const name = route.replace(/\/$/, '').split('/').pop()
  const dir = path.join(outRoot, name)
  mkdirSync(dir, { recursive: true })
  const total = await page.evaluate(() => document.documentElement.scrollHeight)
  let index = 0
  for (let top = 0; top < total; top += HEIGHT - OVERLAP) {
    await page.evaluate((y) => window.scrollTo(0, y), top)
    await page.waitForTimeout(350)
    // A lazy image far from its neighbours starts loading only once it is
    // in view: wait for the ones this tile shows.
    await page.evaluate(() => Promise.all([...document.images].filter((img) => {
      const box = img.getBoundingClientRect()
      return box.bottom > 0 && box.top < window.innerHeight && !img.complete
    }).map((img) => new Promise((resolve) => {
      img.onload = resolve
      img.onerror = resolve
      setTimeout(resolve, 3000)
    }))))
    index += 1
    await page.screenshot({ path: path.join(dir, `tile-${String(index).padStart(2, '0')}.png`) })
  }
  const katexErrors = await page.evaluate(() => document.querySelectorAll('.katex-error').length)
  if (katexErrors || errors.length) failed = true
  console.log(`${name}: ${index} tiles, height ${total}px, katex errors ${katexErrors}, page errors ${errors.length}${errors.length ? ` — ${errors.slice(0, 3).join(' | ')}` : ''}`)
  if (asked !== null) {
    const { scrollWidth, widest } = await page.evaluate(overflowOf, WIDTH)
    console.log(`  scrollWidth ${scrollWidth}px at a ${WIDTH}px viewport${scrollWidth > WIDTH ? ` — ${scrollWidth - WIDTH}px too wide` : ''}; ${widest
      ? `widest element past the edge: ${widest.name}, ${widest.wide}px wide, its right edge at ${widest.right}px, ${widest.top}px down the page (${JSON.stringify(widest.text)})`
      : 'no element runs past the edge'}`)
  }
  await page.close()
}
await browser.close()
process.exit(failed ? 1 : 0)
