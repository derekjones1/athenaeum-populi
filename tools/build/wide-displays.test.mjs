/**
 * `wide-displays.mjs` (Physics 1, December 28, 2026): the list of displays a
 * phone cuts, which each author and parent wrote a script for before.
 */
import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { boxAt, pageDisplays, rowText } from './wide-displays.mjs'

const tool = fileURLToPath(new URL('./wide-displays.mjs', import.meta.url))
const run = (args, env = {}) => spawnSync(process.execPath, [tool, ...args], { encoding: 'utf8', timeout: 90_000, env: { ...process.env, ...env } })

const WIDE = '\\vec{\\mathbf{v}}(t) = (4.0\\ \\text{m/s})\\hat{\\mathbf{i}} + (3.0\\ \\text{m/s})\\hat{\\mathbf{j}} + (2.0\\ \\text{m/s})\\hat{\\mathbf{k}} = -44.'
const PAGE = `---
title: "A page"
---

## Velocity

$$v = v_0 + at$$

$$
${WIDE}
$$

- The first step:

  $$F = ma$$

{{< equationbox >}}
$$W = \\vec{\\mathbf{F}} \\cdot \\vec{\\mathbf{d}}$$
{{< /equationbox >}}

{{< titledbox title="A law" >}}
$$p = mv$$
{{< /titledbox >}}

{{< selfcheck question="Why?" >}}
Since

$$${WIDE}$$

it is so.
{{< /selfcheck >}}

An inline $a = b$ is not read, nor \`$$c = d$$\` in code.
`

test('every display of the Markdown is read, with its line and the box it stands in', () => {
  const displays = pageDisplays(PAGE)
  assert.deepEqual(displays.map(({ line, box, listed }) => [line, box, listed]), [
    [7, 'page', false], [9, 'page', false], [15, 'page', true], [18, 'equation box', false], [22, 'titled box', false], [28, 'model answer', false],
  ])
  assert.equal(displays[1].tex, WIDE)
  assert.deepEqual(displays.map((display) => boxAt(display, 390).px), [342, 342, 318, 308, 308, 269])
})

test('a row prints the place, both widths, and the TeX on one line', () => {
  assert.equal(rowText({ where: 'L9', tex: 'a\n  = b', wide: 401, px: 308, box: 'equation box' }), '  L9: 401px in a 308px box (equation box) — a = b')
  assert.equal(rowText({ where: 'under "Work"', tex: 'a', wide: 401, px: 342 }), '  under "Work": 401px in a 342px box — a')
})

test('a bad width, an unknown option, and a target of neither kind are refused before Chrome starts', () => {
  for (const args of [[], ['--width', '390'], ['--width', 'x', '/a/'], ['--wide', '/a/'], ['no-such-page.md'], ['a/route/']]) {
    const result = run(args)
    assert.equal(result.status, 2, args.join(' '))
    assert.match(result.stderr, /usage: .*wide-displays\.mjs \[--width <px>\]/)
  }
})

const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
test('in Chrome: the wide displays of a Markdown page and of a built one, hidden ones opened, and never a failure', { skip: !existsSync(chrome) && 'Google Chrome is not installed' }, () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'wide-'))
  const file = path.join(dir, 'page.md')
  writeFileSync(file, PAGE)
  const box = (px, tex, held = ['', '']) => `${held[0]}<div class="katex-display" style="width:${px}px;overflow-x:auto"><div style="width:400px;height:9px"></div><math><annotation style="display:none">${tex}</annotation></math></div>${held[1]}`
  mkdirSync(path.join(dir, 'built'))
  writeFileSync(path.join(dir, 'built', 'index.html'), `<!doctype html><meta charset="utf-8"><h2>Work <a>#</a></h2>${box(342, 'W = Fd')}${box(500, 'fits')}
<h3>Practice</h3>${box(269, 'K = 1', ['<details><summary>s</summary>', '</details>'])}${box(300, 'U = 2', ['<div hidden>', '</div>'])}${box(300, 'p = 3', ['<div style="display:none">', '</div>'])}${box(0, 'q = 4')}`)
  const env = { SHOT_BASE: `file://${dir}` }
  const result = run([file, '/built/index.html'], env)
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /page\.md: 2 of 6 display\(s\) wider than the box at 390px\n {2}L9: \d{3}px in a 342px box — \\vec/)
  assert.match(result.stdout, /\n {2}L28: \d{3}px in a 269px box \(model answer\) — \\vec/)
  assert.match(result.stdout, /\/built\/index\.html: 4 of 6 display\(s\) wider than the box at 390px; 1 NOT measured/)
  assert.match(result.stdout, /\n {2}under "Work": 400px in a 342px box — W = Fd\n {2}under "Practice": 400px in a 269px box — K = 1\n.*U = 2\n.*p = 3\n/)
  assert.match(result.stdout, /\n6 display\(s\) to read/)
  // Nothing is wide on a wide screen; the Markdown's boxes follow the width.
  assert.match(run(['--width', '900', file]).stdout, /page\.md: 0 of 6 display\(s\) wider than the box at 900px/)
  const missing = run(['/no-such-page/index.html'], env)
  assert.equal(missing.status, 1)
  assert.match(missing.stderr, /\/no-such-page\/index\.html: not read/)
})
