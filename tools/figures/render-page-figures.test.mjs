// The render tool's page reader: every inline SVG and every display block,
// each at the line it starts on (the PNG names the reviewer cites back).
import test from 'node:test';
import assert from 'node:assert/strict';
import { extractRenderables, tryShot } from './render-page-figures.mjs';

test('finds multi-line SVGs, fenced and one-line display blocks, with start lines', () => {
  const page = [
    'Intro $x$ inline stays out.', // 1
    '<svg viewBox="0 0 10 10" role="img" aria-label="a">', // 2
    '  <rect/>', // 3
    '</svg>', // 4
    '$$', // 5
    '\\begin{array}{r}', // 6
    '\\overset{1}{4}3 \\\\', // 7
    '\\end{array}', // 8
    '$$', // 9
    '$$a + b = b + a$$', // 10
  ].join('\n');
  const { svgs, blocks } = extractRenderables(page);
  assert.deepEqual(svgs.map((s) => s.line), [2]);
  assert.match(svgs[0].text, /^<svg[\s\S]*<\/svg>$/);
  assert.deepEqual(blocks.map((b) => b.line), [5, 10]);
  assert.equal(blocks[1].tex, 'a + b = b + a');
  assert.match(blocks[0].tex, /overset/);
});

test('finds apfigure shortcodes with their kind and parsed spec, and reports a bad spec', () => {
  const page = [
    '{{< apfigure kind="graph" >}}', // 1
    '{"ariaLabel":"The line y = 2x + 1.","lines":[{"slope":2,"intercept":1}]}', // 2
    '{{< /apfigure >}}', // 3
    '', // 4
    '{{< apfigure kind="figure" >}}', // 5
    '{not json', // 6
    '{{< /apfigure >}}', // 7
  ].join('\n');
  const { svgs, specs, blocks } = extractRenderables(page);
  assert.deepEqual(svgs, []);
  assert.deepEqual(blocks, []);
  assert.deepEqual(specs.map((s) => [s.line, s.kind]), [[1, 'graph'], [5, 'figure']]);
  assert.equal(specs[0].spec.lines[0].slope, 2);
  assert.equal(specs[0].error, null);
  assert.equal(specs[1].spec, null);
  assert.match(specs[1].error, /JSON/);
});

test('finds each option graph of a graph choice, numbered, and skips a text choice', () => {
  const page = [
    '{{< multiplechoice', // 1
    '  question="Which graph?"', // 2
    '  mode="graph"', // 3
    '  answerIndex="1"', // 4
    '>}}', // 5
    '{"ariaLabel":"first","lines":[{"slope":1,"intercept":0}]}', // 6
    '===OPT===', // 7
    '{"ariaLabel":"second","lines":[{"slope":2,"intercept":0}]}', // 8
    '===OPT===', // 9
    '{bad', // 10
    '{{< /multiplechoice >}}', // 11
    '{{< multiplechoice', // 12
    '  question="Which word?"', // 13
    '>}}', // 14
    'one', // 15
    '===OPT===', // 16
    'two', // 17
    '{{< /multiplechoice >}}', // 18
  ].join('\n');
  const { specs } = extractRenderables(page);
  assert.deepEqual(specs.map((s) => [s.line, s.kind, s.option, s.choiceLine]),
    [[6, 'graph', 1, 1], [8, 'graph', 2, 1], [10, 'graph', 3, 1]]);
  assert.equal(specs[1].spec.ariaLabel, 'second');
  assert.match(specs[2].error, /JSON/);
});

test('a graph-choice option drawn in space keeps its kind', () => {
  const page = [
    '{{< multiplechoice', '  mode="graph"', '  question="Which point?"', '>}}',
    '{"kind":"space","ariaLabel":"a point in space","points":[{"at":[1,2,3]}]}',
    '===OPT===',
    '{"ariaLabel":"flat","lines":[{"slope":1,"intercept":0}]}',
    '{{< /multiplechoice >}}',
  ].join('\n');
  const { specs } = extractRenderables(page);
  assert.deepEqual(specs.map((s) => s.kind), ['space', 'graph']);
});

test('a failed Chrome launch is tried once more, then reported by name, and never ends the run', () => {
  const run = (failures) => { let calls = 0; const said = []; const ok = tryShot('A601', () => { calls += 1; if (calls <= failures) throw Object.assign(new Error('Command failed\nmore'), { code: 'ETIMEDOUT' }); }, (line) => said.push(line)); return { ok, calls, said }; };
  assert.deepEqual(run(0), { ok: true, calls: 1, said: [] });
  assert.deepEqual(run(1), { ok: true, calls: 2, said: [] });
  assert.deepEqual(run(9), { ok: false, calls: 2, said: ['A601 SHOT ERROR: Command failed (ETIMEDOUT)'] });
});
