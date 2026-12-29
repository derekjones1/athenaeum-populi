import assert from 'node:assert/strict';
import test from 'node:test';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { emitPackets } from './solve-check.mjs';
import { sourceGatesNotRun, verifySection } from './verify-section.mjs';

/**
 * The per-page verifier ran over all 595 files inside `npm test` without a
 * single test of its own — the only untested module on that path. These
 * pin the two contracts that matter to its callers: an author's run lints
 * (steps 1–2) and replays (step 10), verify-all's `--skip-lint` run does not, and every finding
 * fails — there is no non-failing tier.
 */
const verifier = fileURLToPath(new URL('./verify-section.mjs', import.meta.url));
const repoRoot = fileURLToPath(new URL('../../', import.meta.url));

function run(args) {
  return spawnSync(process.execPath, [verifier, ...args], { cwd: repoRoot, encoding: 'utf8' });
}

// A page inside a chapter but NOT a numbered section (no `NN-` prefix), so
// the section-only rules — Practice block, hints, rubrics — stay out of the
// way and the two findings are exactly the ones planted: one lint defect
// (`\dfrac`) and one grader defect (an MC whose answer is not among its
// options), so the two tiers of finding are distinguishable.
const fixture = mkdtempSync(join(tmpdir(), 'ap-verify-section-'));
const section = join(fixture, 'content', 'math', 'book', '01-chapter', 'note.md');
mkdirSync(join(fixture, 'content', 'math', 'book', '01-chapter'), { recursive: true });
const page = (body) => `---\ntitle: A Section\nweight: 1\n---\n\n${body}\n`;
const dirty = page([
  'Compute $\\dfrac{1}{2}$.',
  '{{< multiplechoice question="Which?" answer="c" hint="h" >}}\na\nb\n{{< /multiplechoice >}}',
].join('\n\n'));
const clean = page('{{< fillin question="Find $1+1$." answer="2" answerForm="decimal" hint="h" >}}');

test('an author run lints and grades; every finding fails the run', () => {
  writeFileSync(section, dirty);
  const result = run([section]);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.match(result.stderr, /\\dfrac is banned/, 'step 1 (lint) fires');
  assert.match(result.stderr, /is not one of the options/, 'step 5 (grader) fires');
  assert.match(result.stderr, /✖ \d+ problem\(s\)\./);
});

test('--skip-lint drops the lints and the replay only, so verify-all can leave the lint pass to lint-all', () => {
  writeFileSync(section, dirty);
  const result = run(['--skip-lint', section]);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.doesNotMatch(result.stderr, /\\dfrac is banned/, 'the lint finding is not repeated');
  assert.match(result.stderr, /is not one of the options/, 'the grader finding still fails');
});

test('a clean page reports success in the shared banner shape', () => {
  writeFileSync(section, clean);
  const result = run([section]);
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stdout, /✓ 1 section\(s\) verified\./);
  assert.equal(result.stderr, '');
});

test('the replay check runs on the page: an item its own stem answers fails, with its line and what to do (Physics 1, December 28, 2026)', () => {
  const copied = '{{< fillin question="Find the value of $3 + 4$." answer="7" hint="h" >}}';
  writeFileSync(section, page(copied));
  const result = run([section]);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.match(result.stderr, /✗ .*note\.md: L6: accepts its own printed "3 \+ 4".* — the item can be passed by copying its own prompt: declare an answerForm/);
  // The sound form: a whole number is asked, and the sum is not one.
  writeFileSync(section, page(copied.replace('answer="7"', 'answer="7" answerForm="whole-number"')));
  assert.equal(run([section]).stderr, '');
  // verify-all's run leaves it to `verify:replay`, which reads every page.
  writeFileSync(section, page(copied));
  assert.doesNotMatch(run(['--skip-lint', section]).stderr, /accepts its own printed/);
});

test('the facts panel counts the graded items solve:emit writes, body and Practice together, and the graphplots beside them', () => {
  const fill = (n) => `{{< fillin question="Find $${n}+1$." answer="${n + 1}" hint="h" >}}`;
  const items = [
    fill(1), '{{< selfcheck question="Why?" hint="h" >}}\nSo.\n{{< /selfcheck >}}', '## Practice',
    fill(2), fill(2), // one item twice is one packet
    '{{< textin question="Name it." answer="mass" hint="h" >}}',
    '{{< multiplechoice question="Which?" answer="a" hint="h" >}}\na\nb\n{{< /multiplechoice >}}',
    '{{< sortbins question="Sort." hint="h" >}}\n{"bins":["A","B"],"items":[{"label":"x","bin":0},{"label":"y","bin":1},{"label":"z","bin":0},{"label":"w","bin":1}]}\n{{< /sortbins >}}',
  ];
  const facts = (body) => verifySection(page(body.join('\n\n')), section, { skipLint: true }).facts;
  assert.match(facts(items), /, graded items 5 \(what solve:emit writes\), key terms /, 'two fill-ins, a text-in, a choice, a sort; no self-check');
  const plotted = [...items, '{{< graphplot question="Plot." hint="h" ariaLabel="A grid." >}}\n{}\n{{< /graphplot >}}'];
  assert.match(facts(plotted), /graded items 5 \(what solve:emit writes\), graphplots 1, /, 'a graphplot is graded and never emitted');
  writeFileSync(section, page(plotted.join('\n\n')));
  assert.equal([...emitPackets(section).values()].flat().length, 5, 'and it is what the tool itself emits');
});

test('a bad command line is a usage error, never a silent run', () => {
  assert.equal(run([]).status, 2, 'no files');
  const bogus = run(['--bogus', section]);
  assert.equal(bogus.status, 2);
  assert.match(bogus.stderr, /unknown flag --bogus/);
});

test('a page of a mapped book is told which source gates this run did not make, and any other page is not', () => {
  const map = { sections: [{ localPath: 'content/physical-sciences/physics-1/01-units-and-measurement/01-a.md' }] };
  const line = /not run here: verify:source-keys and verify:source-coverage/;
  assert.match(sourceGatesNotRun(['content/physical-sciences/physics-1/04-motion/02-b.md'], map), line, 'a page of the book not mapped yet, too');
  assert.match(sourceGatesNotRun(['/tmp/copy/content/physical-sciences/physics-1/01-units-and-measurement/01-a.md'], map), line);
  assert.equal(sourceGatesNotRun(['content/math/book/01-chapter/note.md', 'README.md'], map), '');
  const real = run(['content/physical-sciences/physics-1/02-vectors/01-scalars-and-vectors.md']);
  assert.equal(real.status, 0, real.stdout + real.stderr);
  assert.match(real.stdout, /✓ 1 section\(s\) verified\.\n {2}not run here: /);
  writeFileSync(section, clean);
  assert.doesNotMatch(run([section]).stdout, line);
});

test.after(() => rmSync(fixture, { recursive: true, force: true }));
