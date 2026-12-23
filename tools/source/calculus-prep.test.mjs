import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// calculus-prep.py is driven as a subprocess against the pinned checkout
// (sources/openstax/osbooks-calculus-bundle) for Volume 1 Chapter 2, whose
// numbers were checked against the PDF (index = printed folio + 8), and
// against a throwaway fixture bundle (CALC_BUNDLE) for the UNMAPPED flag.

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SCRIPT = path.join(HERE, 'calculus-prep.py');
const REPO = path.dirname(path.dirname(HERE));
const PDF = path.join(REPO, 'sources', 'Math', 'calculus-volume-1_-_WEB.pdf');
const hasPdftotext = spawnSync('pdftotext', ['-v']).error === undefined;
// The interpreter's own path, so a test can run it with an empty PATH.
const PYTHON = spawnSync('python3', ['-c', 'import sys; print(sys.executable)'], { encoding: 'utf8' }).stdout.trim();

function run(args, env = {}) {
  const result = spawnSync(PYTHON, [SCRIPT, ...args], { encoding: 'utf8', env: { ...process.env, ...env }, cwd: tmpdir() });
  return { status: result.status, out: result.stdout, err: result.stderr };
}

function ok(args, env) {
  const result = run(args, env);
  assert.equal(result.status, 0, `${args.join(' ')} failed: ${result.err}`);
  return result.out;
}

const shapeLine = (out, label) => out.split('\n').find((line) => new RegExp(`^ +${label.replace('.', '\\.')}  parts `).test(line)) ?? '';

test('inventory lists Chapter 2\'s modules in collection order, from any directory', () => {
  const out = ok(['inventory', '1', '2']);
  assert.match(out, /modules m53483 m53485 m53491 m53492 m53489 m53493/);
  const order = [...out.matchAll(/^2\.(\d) (m\d+)/gm)].map((m) => `${m[1]}:${m[2]}`);
  assert.deepEqual(order, ['0:m53483', '1:m53485', '2:m53491', '3:m53492', '4:m53489', '5:m53493']);
});

test('inventory counts keyed/total section exercises and keeps the review exercises apart', () => {
  const out = ok(['inventory', '1', '2']);
  const line = (n) => out.split('\n').find((l) => l.startsWith(`2.${n} `));
  assert.match(line(3), /section ex 24\/48 \(83–130\)/);
  assert.match(line(4), /section ex 23\/45 \(131–175\)/);
  assert.match(line(5), /section ex 16\/32 \(176–207\) \| review ex 12\/25 \(208–232\)/);
  assert.doesNotMatch(line(4), /review ex/);
  // Printed numbers run on through the chapter (the PDF agrees).
  assert.match(line(3), /examples 13 \(2\.13–25\)/);
  assert.match(line(3), /checkpoints 10 \(2\.11–20\)/);
});

test('inventory reads the mapped classes from the playbook table "The CNXML, element by element"', () => {
  const out = ok(['inventory', '1', '2']);
  const mapped = out.split('\n')[1];
  for (const cls of ['checkpoint', 'theorem', 'problem-solving', 'media-2', 'project']) assert.match(mapped, new RegExp(`note \\[[^\\]]*'${cls}'`));
  for (const cls of ['section-exercises', 'review-exercises', 'key-concepts', 'key-equations']) assert.match(mapped, new RegExp(`section \\[[^\\]]*'${cls}'`));
  // "Rule" joined the table with Volume 2's 3.2 (two class-less notes titled "Rule").
  assert.match(mapped, /class-less note titles \['Definition', 'Rule'\]/);
  // 2.4's class-less "Continuity from the Right and from the Left" note is not in the table.
  assert.match(out, /^2\.4 .*UNMAPPED note titled "Continuity from the Right and from the Left"/m);
  assert.doesNotMatch(out.split('\n').find((l) => l.startsWith('2.3 ')), /UNMAPPED/);
});

test('inventory flags a note class, section class, and element kind the playbook does not name', () => {
  const bundle = mkdtempSync(path.join(tmpdir(), 'calculus-prep-'));
  try {
    mkdirSync(path.join(bundle, 'collections'), { recursive: true });
    writeFileSync(path.join(bundle, 'collections', 'calculus-volume-1.collection.xml'),
      '<col:collection xmlns:col="http://cnx.rice.edu/collxml" xmlns:md="http://cnx.rice.edu/mdml"><col:content><col:subcollection><md:title>Limits</md:title><col:content><col:module document="m00001"/><col:module document="m00002"/></col:content></col:subcollection></col:content></col:collection>', 'utf8');
    const doc = (body) => `<document xmlns="http://cnx.rice.edu/cnxml" xmlns:m="http://www.w3.org/1998/Math/MathML"><title>T</title><metadata xmlns:md="http://cnx.rice.edu/mdml"><md:abstract><list><item>One</item></list></md:abstract></metadata><content>${body}</content></document>`;
    for (const [id, body] of [['m00001', '<para>Intro</para>'], ['m00002', '<note class="weird"><para>x</para></note><section class="odd-set"><title>S</title><para><code>x</code></para></section><section class="section-exercises"><para>Evaluate.</para><exercise><problem><para>1</para></problem><solution><para>2</para></solution></exercise></section>']]) {
      mkdirSync(path.join(bundle, 'modules', id), { recursive: true });
      writeFileSync(path.join(bundle, 'modules', id, 'index.cnxml'), doc(body), 'utf8');
    }
    const out = ok(['inventory', '1', '1'], { CALC_BUNDLE: bundle });
    assert.match(out, /UNMAPPED note class="weird", section class="odd-set", <code>/);
    assert.match(out, /section ex 1\/1 \(1–1\)/);
  } finally {
    rmSync(bundle, { recursive: true, force: true });
  }
});

test('shapes classes 2.3\'s solutions and numbers its checkpoints and exercises as printed', () => {
  const out = ok(['shapes', 'm53492']);
  assert.match(out.split('\n').find((l) => /^ +2\.\d+  parts/.test(l)), /^ +2\.11 /, 'Section 2.3 opens with Checkpoint 2.11');
  assert.match(shapeLine(out, '87'), /integer +49$/);
  assert.match(shapeLine(out, '91'), /fraction +-\\frac\{5\}\{7\}$/);
  assert.match(shapeLine(out, '85'), /radical .*=> \\sqrt\{19\}$/);
  assert.match(shapeLine(out, '103'), /infinite +-∞$/);
  assert.match(shapeLine(out, '115'), /lettered\[a:integer b:integer\] .*a\. 9; b\. 7/);
  assert.match(shapeLine(out, '129'), /electric field/, 'the Coulomb\'s-law exercise is 129');
  assert.match(out, /\[83–86\] In the following exercises, use the limit laws/);
  assert.match(out, /section exercises: keyed 24 of 48/);
  assert.doesNotMatch(out, /REVIEW EXERCISES/);
});

test('shapes classes 2.4\'s true/false, answers-vary, and interval keys and finds the rocket chain', () => {
  const out = ok(['shapes', 'm53489']);
  assert.match(shapeLine(out, '161'), /true-false +False\. /);
  assert.match(shapeLine(out, '157'), /answers-vary +Answers may vary/);
  assert.match(shapeLine(out, '2.24'), /interval +\[-3,\+∞\)/);
  assert.match(out, /section exercises: keyed 23 of 45/);
  assert.match(out, /"previous exercise": .*171/);
  assert.match(out, /171 \(keyed\) builds on 170 \(unkeyed\)/);
});

test('shapes reports 2.5\'s proofs, its graph exercises 180–185, and its review exercises apart', () => {
  const out = ok(['shapes', 'm53493']);
  assert.match(shapeLine(out, '189'), /proof +Let δ=ε\. If /);
  assert.match(out, /\[180–181\] The following graph/);
  assert.match(out, /\[184–185\] The following graph/);
  const [section, review] = out.split('## REVIEW EXERCISES');
  assert.ok(review, 'the review exercises have their own heading');
  assert.match(section, /section exercises: keyed 16 of 32/);
  assert.match(review, /review exercises: keyed 12 of 25/);
  assert.match(review, /^ +209  parts/m);
  assert.doesNotMatch(section, /^ +209  parts/m);
});

test('shapes WATCH catches "if possible" and a preceding-exercise chain (2.2)', () => {
  const out = ok(['shapes', 'm53491']);
  assert.match(out, /"if possible": .*instruction governing 50–54/);
  assert.match(out, /"preceding exercise": .*37/, '"the preceding two exercises" is caught');
  assert.match(out, /31 \(keyed\) builds on 30 \(unkeyed\)/);
  assert.match(shapeLine(out, '2.9'), /lettered\[a:infinite b:infinite c:dne\]/);
});

test('pages finds Chapter 2\'s section ranges and answer-key pages', { skip: !hasPdftotext || !existsSync(PDF) }, () => {
  const out = ok(['pages', '1', '2']);
  assert.match(out, /^2\.3 +m53492 +148–163$/m);
  assert.match(out, /^2\.4 +m53489 +163–177$/m);
  assert.match(out, /^2\.5 +m53493 +177–189$/m);
  assert.match(out, /^answer key +699–706$/m);
  assert.match(out, /ak 699: Checkpoint/);
  assert.match(out, /ak 700: Section 2\.1 Exercises, Section 2\.2 Exercises/);
  assert.match(out, /ak 702: Section 2\.3 Exercises/);
  assert.match(out, /ak 704: Section 2\.4 Exercises/);
  assert.match(out, /ak 706: Section 2\.5 Exercises, Review Exercises/);
});

test('run-facts prints the template rows with the existing page names and URL slugs', { skip: !hasPdftotext || !existsSync(PDF) }, () => {
  const out = ok(['run-facts', '1', '2']);
  assert.match(out, /^\| 2\.3 The Limit Laws \| m53492 \| `02-limits\/03-the-limit-laws\.md` \| 148–163 \|$/m);
  assert.match(out, /^\| 2\.2 The Limit of a Function \| m53491 \| `02-limits\/02-the-limit-of-a-function\.md` \| 124–148 \|$/m);
  assert.match(out, /pages\/2-5-the-precise-definition-of-a-limit$/m);
});

test('a missing module, an unknown module, and a missing pdftotext give clean errors', () => {
  // Every module of the three volumes is checked out, so the missing module is
  // staged: a bundle holding Volume 3's collection and no modules.
  const bare = mkdtempSync(path.join(tmpdir(), 'calc-bundle-'));
  let missing;
  try {
    const collection = path.join('collections', 'calculus-volume-3.collection.xml');
    mkdirSync(path.join(bare, 'collections'));
    copyFileSync(path.join(REPO, 'sources', 'openstax', 'osbooks-calculus-bundle', collection), path.join(bare, collection));
    missing = run(['inventory', '3', '2'], { CALC_BUNDLE: bare });
  } finally {
    rmSync(bare, { recursive: true, force: true });
  }
  assert.equal(missing.status, 2);
  assert.match(missing.err, /module m\d+ is not checked out/);
  assert.equal(missing.out, '', 'nothing is printed before the error');
  const unknown = run(['shapes', 'm99999']);
  assert.notEqual(unknown.status, 0);
  assert.match(unknown.err, /m99999 is in no chapter/);
  const noTool = run(['pages', '1', '2'], { PATH: '/nonexistent' });
  assert.notEqual(noTool.status, 0);
  assert.match(noTool.err, /pdftotext is not installed/);
  for (const result of [missing, unknown, noTool]) assert.doesNotMatch(result.err, /Traceback/);
});
