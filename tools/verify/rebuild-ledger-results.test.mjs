// rebuild-ledger-results.py names a results file by its page: `N.M.json` for
// a section, `N.review.json` for a Chapter Review. Until December 24, 2026 it
// read `N.M` only and stopped on Physics 1's `3.review.json` with a Python
// traceback, so a Chapter Review's results were merged from a folder of
// their own.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const tool = fileURLToPath(new URL('./rebuild-ledger-results.py', import.meta.url));
const paths = [
  'content/physical-sciences/physics-1/03-motion-along-a-straight-line/01-position-displacement-and-average-velocity.md',
  'content/physical-sciences/physics-1/03-motion-along-a-straight-line/chapter-review.md',
  'content/physical-sciences/physics-1/01-units-and-measurement/03-unit-conversion.md',
  'content/physical-sciences/physics-1/01-units-and-measurement/chapter-review.md',
  'content/physical-sciences/physics-1/13-gravitation/01-newtons-law-of-universal-gravitation.md',
  'content/physical-sciences/physics-1/01-units-and-measurement/01-the-scope-and-scale-of-physics.md',
];
const pageFor = (section) => spawnSync('python3', ['-c', `
import importlib.util, json, sys
spec = importlib.util.spec_from_file_location('rebuild', sys.argv[1])
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)
print(module.page_for(sys.argv[2], json.loads(sys.argv[3])))
`, tool, section, JSON.stringify(paths)], { encoding: 'utf8' });

test('a results file named N.M is its section page, and N.review its Chapter Review', () => {
  assert.equal(pageFor('3.1').stdout.trim(), paths[0]);
  assert.equal(pageFor('3.review').stdout.trim(), paths[1]);
  assert.equal(pageFor('1.review').stdout.trim(), paths[3]);
  assert.equal(pageFor('1.3').stdout.trim(), paths[2]);
  // The chapter is the page's folder: "/01-" is also in the path of chapter
  // 13's first section, which made Section 1.1 two pages.
  assert.equal(pageFor('13.1').stdout.trim(), paths[4]);
  assert.equal(pageFor('1.1').stdout.trim(), paths[5]);
});

test('any other name stops with a sentence, not a traceback', () => {
  for (const name of ['3.reviews', 'review', '3', 'x.1']) {
    const run = pageFor(name);
    assert.notEqual(run.status, 0, name);
    assert.match(run.stderr, /a results file is named N\.M\.json or N\.review\.json/, name);
    assert.doesNotMatch(run.stderr, /Traceback/, name);
  }
  // A chapter with no such page.
  assert.match(pageFor('2.review').stderr, /expected one page, found \[\]/);
});
