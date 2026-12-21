import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { compareSnapshots, main, pageSpecs, snapshotTree } from './figure-regression.mjs';

const spec = (slope) => JSON.stringify({ ariaLabel: 'a line', xMin: -2, xMax: 2, yMin: -2, yMax: 2, lines: [{ slope, intercept: 0 }] });
const page = (a, b) => ['---', 'title: "T"', '---', '', '{{< apfigure kind="graph" >}}', a, '{{< /apfigure >}}', '', '{{< apfigure kind="graph" >}}', b, '{{< /apfigure >}}', ''].join('\n');

test('a snapshot compared with itself is identical, and a changed figure is reported', () => {
  const root = mkdtempSync(join(tmpdir(), 'figure-regression-'));
  try {
    mkdirSync(join(root, 'math'));
    const file = join(root, 'math', 'p.md');
    writeFileSync(file, page(spec(1), spec(-1)));
    const before = snapshotTree(root);
    assert.equal(before.rendered, 2);
    assert.equal(before.threw, 0);
    for (const svg of Object.values(before.snapshot)) assert.match(svg, /^<svg /);
    assert.deepEqual(compareSnapshots(before.snapshot, snapshotTree(root).snapshot).differ, []);

    writeFileSync(file, page(spec(1), spec(0.5)));
    const after = snapshotTree(root).snapshot;
    const { same, differ } = compareSnapshots(before.snapshot, after);
    assert.equal(same, 1);
    assert.equal(differ.length, 1);
    assert.match(differ[0], /math\/p\.md#1$/);

    // --exclude skips the page; the CLI exits 1 on a difference.
    assert.equal(snapshotTree(root, { exclude: ['math/p.md'] }).rendered, 0);
    const out = join(root, 'before.json');
    writeFileSync(out, JSON.stringify(before.snapshot));
    const lines = [];
    assert.equal(main(['compare', out, '--root', root], (l) => lines.push(l)), 1);
    assert.equal(lines[0], '1 identical, 1 differ');
    assert.equal(main(['snapshot', join(root, 'now.json'), '--root', root], () => {}), 0);
    assert.equal(main(['compare', join(root, 'now.json'), '--root', root], () => {}), 0);
    assert.equal(Object.keys(JSON.parse(readFileSync(join(root, 'now.json'), 'utf8'))).length, 2);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('graph options of a multiplechoice are figures; a refused spec is recorded, not thrown', () => {
  const mc = ['{{< multiplechoice question="Which?" mode="graph" answerIndex="0" >}}', spec(1), '===OPT===', spec(2), '{{< /multiplechoice >}}'].join('\n');
  assert.equal(pageSpecs(mc).length, 2);
  const root = mkdtempSync(join(tmpdir(), 'figure-regression-'));
  try {
    writeFileSync(join(root, 'p.md'), page('{"xMin": 1, "xMax": 0}', 'not json'));
    const { threw, snapshot } = snapshotTree(root);
    assert.equal(threw, 2);
    for (const svg of Object.values(snapshot)) assert.match(svg, /^ERROR /);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
