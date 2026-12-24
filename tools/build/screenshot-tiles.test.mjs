/**
 * `screenshot-tiles.mjs --width <px>` (Physics 1's pilot, December 23, 2026):
 * a rendered-page reader sees a phone, and is told what runs off its edge.
 */
import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const tool = fileURLToPath(new URL('./screenshot-tiles.mjs', import.meta.url))
const run = (args, env = {}) => spawnSync(process.execPath, [tool, ...args], { encoding: 'utf8', timeout: 90_000, env: { ...process.env, ...env } })

test('a width that is no whole number of pixels, and an unknown option, are refused before Chrome starts', () => {
  for (const args of [['--width'], ['--width', 'x', 'out', '/a/'], ['--width', '39.5', 'out', '/a/'], ['--width', '390', 'out'], ['--wide', '390', 'out', '/a/']]) {
    const result = run(args)
    assert.equal(result.status, 2, args.join(' '))
    assert.match(result.stderr, /^usage: .*--width <px>/)
  }
})

const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
test('at 390 px the tiles are a phone’s, and the element past the edge is named', { skip: !existsSync(chrome) && 'Google Chrome is not installed' }, () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'tiles-'))
  try {
    const page = (name, body) => {
      mkdirSync(path.join(dir, name))
      writeFileSync(path.join(dir, name, 'index.html'), `<!doctype html><meta charset="utf-8"><body style="margin:0">${body}`)
      return `/${name}/index.html`
    }
    const wide = page('wide', '<p>text</p><div class="too-wide" style="width:600px">runs off</div>')
    // A box that scrolls sideways of its own, and a KaTeX drawing cut to size.
    const fits = page('fits', '<div style="overflow-x:auto"><table style="width:900px"><tr><td>x</td></tr></table></div><span class="katex" style="display:block;width:50px;height:20px;overflow:hidden"><svg width="7000" height="20"><path d="M0 0H7000V9H0z"/></svg></span>')
    const cut = page('cut', '<div style="width:300px;overflow:hidden"><p style="width:500px;white-space:nowrap">a breadcrumb</p></div><div class="content"><div style="width:380px;overflow:hidden"><p class="lost" style="width:450px">text cut off</p></div></div>')
    const shots = path.join(dir, 'out')
    const result = run(['--width', '390', shots, wide, fits, cut], { SHOT_BASE: `file://${dir}` })
    assert.equal(result.status, 0, result.stderr)
    assert.match(result.stdout, /scrollWidth 600px at a 390px viewport — 210px too wide; widest element past the edge: <div\.too-wide>, 600px wide/)
    assert.match(result.stdout, /scrollWidth 390px at a 390px viewport; no element runs past the edge/)
    assert.match(result.stdout, /scrollWidth 390px at a 390px viewport; widest element past the edge: <p\.lost>, 450px wide/)
    const png = readFileSync(path.join(shots, 'index.html', 'tile-01.png'))
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [390, 844])
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})
