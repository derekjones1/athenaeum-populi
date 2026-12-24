/**
 * Run with:  node --test tools/verify/chapter-review.physics.test.mjs
 *
 * The source gates on a Chapter Review page (Physics 1, December 24, 2026).
 * It shares its module with the page of its chapter's last section, and
 * carries the chapter-level problems of that module alone. The page is
 * tools/fixtures/chapter-review-problems.mjs, Chapter 2's eleven keyed
 * problems, judged against the pinned m58280.
 */
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { REVIEW_ITEMS, reviewPage } from '../fixtures/chapter-review-problems.mjs';
import { CHAPTER_LEVEL_CLASSES, keyedUnits, unitFor } from '../lib/keyed-units.mjs';
import { loadSourceLock } from '../lib/openstax-source.mjs';
import { clearPracticeIndexCache, loadPracticeIndex } from '../lib/practice-index.mjs';
import { awaitingReview, checkCoveragePage, sourceExercises, struckEquations } from './verify-source-coverage.mjs';
import { changedNumbers, gateState, judgeSectionPage } from './verify-source-keys.mjs';
import { parseArgs, run, UsageError } from './ruling-try.mjs';
import { verifySection } from './verify-section.mjs';

const root = new URL('../../', import.meta.url).pathname;
const modules = path.join(root, 'sources/openstax/osbooks-university-physics-bundle/modules');
const pinned = {
  skip: !existsSync(modules) && !process.env.ATHENAEUM_REQUIRE_SOURCES
    && 'run npm run source:fetch -- --bundle university-physics-bundle first (not checked out)',
};
const xml = pinned.skip ? '' : readFileSync(path.join(modules, 'm58280/index.cnxml'), 'utf8');
const chapter = 'content/physical-sciences/physics-1/02-vectors';
const shared = { book: 'physics-1', bundle: 'university-physics-bundle', moduleId: 'm58280' };
const review = { ...shared, localPath: `${chapter}/chapter-review.md`, sourceChapter: '2', sourceSection: 'Chapter 2 Review' };
const last = { ...shared, localPath: `${chapter}/04-products-of-vectors.md`, sourceSection: '2.4' };

const keys = (page, entry = review) => {
  const state = gateState(root, []);
  judgeSectionPage(state, entry, page, xml);
  return { counts: state.counts, failures: state.failures.map((failure) => failure.detail) };
};
const coverageOf = (page, entry = review) => checkCoveragePage(entry, page, xml);
/** The items with the one whose text holds `from` changed. */
const changed = (from, to) => {
  assert.equal(REVIEW_ITEMS.filter((entry) => entry.item.includes(from)).length, 1, from);
  return REVIEW_ITEMS.map((entry) => ({ ...entry, item: entry.item.replace(from, () => to) }));
};
// Printed 63(a)-style: a Problem of Section 2.4 itself.
const SECTION_ITEM = '{{< fillin question="Find the angle between forces $\\vec{F}_1$ and $\\vec{F}_3$ in the figure above. Enter the angle in degrees." answer="131.9" hint="h" >}}';

test('a unit belongs to one kind of page, by its class', pinned, () => {
  const all = keyedUnits(xml);
  const chapterLevel = keyedUnits(xml, { scope: 'chapter' });
  const section = keyedUnits(xml, { scope: 'section' });
  assert.ok(chapterLevel.length > 0 && section.length > 0);
  assert.equal(chapterLevel.length + section.length, all.length);
  assert.ok(chapterLevel.every((unit) => CHAPTER_LEVEL_CLASSES.includes(unit.cls)));
  assert.ok(section.every((unit) => !CHAPTER_LEVEL_CLASSES.includes(unit.cls)));
});

test('the whole page passes both gates, every key confirmed', pinned, () => {
  const page = reviewPage();
  const { counts, failures } = keys(page);
  assert.deepEqual(failures, []);
  assert.equal(counts.fillin.confirmed, REVIEW_ITEMS.filter((entry) => entry.item.startsWith('{{< fillin')).length);
  const { results, failures: missing } = coverageOf(page);
  assert.deepEqual(missing, []);
  assert.equal(results.filter((row) => row.status === 'rendered').length, 18, 'eleven problems, eighteen lettered parts');
});

test('a dropped keyed problem is refused, Additional or Challenge, and so is one dropped part', pinned, () => {
  const without = (drop) => coverageOf(reviewPage(REVIEW_ITEMS.filter((entry) => !drop(entry)))).failures.map((failure) => failure.detail);
  for (const id of new Set(REVIEW_ITEMS.map((entry) => entry.id))) {
    const failures = without((entry) => entry.id === id);
    assert.ok(failures.length > 0 && failures.every((detail) => detail.startsWith(`Chapter 2 Review m58280 ${id}`)), `${id}: ${failures.join('\n')}`);
  }
  const part = without((entry) => entry.item.includes('answer="5\\pi"'));
  assert.equal(part.length, 1);
  assert.match(part[0], /fs-id1167131128625\(b\) \(review-additional-problems\) has no rendered counterpart/);
});

test('a wrong key is refused: a number, an ordered pair\'s sign, a component\'s sign', pinned, () => {
  for (const [from, to] of [['answer="13.3"', 'answer="13.4"'], ['answer="(2r,\\pi+\\varphi)"', 'answer="(2r,\\pi-\\varphi)"'], ['or $\\vec{B}=4.0\\hat{i}-3.0', 'or $\\vec{B}=4.0\\hat{i}+3.0']]) {
    const { failures } = keys(reviewPage(changed(from, to)));
    assert.equal(failures.length, 1, `${to}: ${failures.join('\n')}`);
  }
});

test('an exercise of the section, in place of its own or added, is refused and named', pinned, () => {
  const own = keys(reviewPage([...REVIEW_ITEMS, { section: 'Challenge problems', id: '', item: SECTION_ITEM }])).failures;
  assert.equal(own.length, 1);
  assert.match(own[0], /reads as no Additional or Challenge Problem of m58280, but as fs-id1167131113534 \(check-understanding\), which belongs on its section's page/);
  // The section's page holds the same item to its unit, and never to the chapter's.
  assert.deepEqual(keys(`## Practice\n\n${SECTION_ITEM}\n`, last).failures, []);
  assert.equal(keys(`## Practice\n\n${SECTION_ITEM}\n`, last).counts.fillin.confirmed, 1);
  const filler = keys(reviewPage([...REVIEW_ITEMS, { section: 'Challenge problems', id: '', item: SECTION_ITEM.replace(/question="[^"]*"/, 'question="How many meters are in a kilometer?"') }])).failures;
  assert.match(filler[0], /nothing added/);
});

test('the section\'s page is not asked for a chapter-level problem, nor the review page for a section\'s', pinned, () => {
  const classes = (scope) => [...new Set(sourceExercises(xml, { scope }).exercises.map((exercise) => exercise.cls))].sort();
  assert.deepEqual(classes('chapter'), [...CHAPTER_LEVEL_CLASSES].sort());
  assert.ok(classes('section').every((name) => !CHAPTER_LEVEL_CLASSES.includes(name)));
  assert.ok(coverageOf('', last).failures.every((failure) => !/review-(?:additional|challenge)/.test(failure.detail)));
});

test('a cancel stroke is owed by the page that carries its exercise', () => {
  const struck = '<equation><m:math><m:menclose notation="updiagonalstrike"><m:mtext>m</m:mtext></m:menclose></m:math></equation>';
  const module = (cls) => `<document><content><section class="${cls}"><exercise><problem><para>q</para></problem><solution>${struck}</solution></exercise></section></content></document>`;
  const strokes = (cls, scope) => JSON.stringify(struckEquations(module(cls), { scope }));
  assert.equal(strokes('review-challenge', 'section'), strokes('review-problems', 'chapter'), 'neither owes the other\'s');
  assert.notEqual(strokes('review-challenge', 'chapter'), strokes('review-challenge', 'section'));
});

test('the awaiting count leaves out a chapter whose review page is mapped', pinned, () => {
  const lock = loadSourceLock(root);
  const [before] = awaitingReview(root, lock, [{ moduleId: 'm58280' }], 'content/');
  const [after] = awaitingReview(root, lock, [{ moduleId: 'm58280' }], 'content/', [review]);
  assert.equal(before.keyed - after.keyed, 11);
  assert.deepEqual([before.mapped, after.mapped], [11, 0]);
});

test('a pair of coordinates is its signs and coefficients', pinned, () => {
  const units = keyedUnits(xml, { scope: 'chapter' });
  const lead = 'If the polar coordinates of a point are $(r,\\varphi)$ and its rectangular coordinates are $(x,y)$, determine the polar coordinates of the point';
  const unit = (pair) => unitFor(`${lead} $${pair}$.`, units, { type: 'fillin' })?.id;
  assert.equal(unit('(-x,y)'), 'fs-id1167131200226(a)');
  assert.equal(unit('(-2x,-2y)'), 'fs-id1167131200226(b)');
  assert.equal(unit('(3x,-3y)'), 'fs-id1167131200226(c)');
  assert.equal(unit('(-x,-y)'), undefined);
  assert.equal(unit('(3x,3y)'), undefined);
});

test('a component\'s sign is read however the sum is spaced', () => {
  const source = 'B → = −4.0 i ^ + 3.0 j ^ or B → = 4.0 i ^ − 3.0 j ^';
  assert.deepEqual(changedNumbers('$\\vec{B}=-4.0\\hat{i}+3.0\\hat{j}$ or $\\vec{B}=4.0\\hat{i}-3.0\\hat{j}$', source), []);
  assert.deepEqual(changedNumbers('$\\vec{B}=-4.0\\hat{i} + 3.0\\hat{j}$ or $\\vec{B}=4.0\\hat{i} - 3.0\\hat{j}$', source), []);
  assert.deepEqual(changedNumbers('$-4.0\\hat{\\mathbf{i}}+3.0\\hat{\\mathbf{j}}$ or $4.0\\hat{\\mathbf{i}}-3.0\\hat{\\mathbf{j}}$', source), []);
  assert.equal(changedNumbers('$\\vec{B}=-4.0\\hat{i}+3.0\\hat{j}$ or $\\vec{B}=4.0\\hat{i}+3.0\\hat{j}$', source).length, 1);
});

test('a Knowledge Check may not ask a review page\'s problem again: the practice index holds it', (t) => {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'review-index-'));
  t.after(() => { rmSync(dir, { recursive: true, force: true }); clearPracticeIndexCache(); });
  mkdirSync(path.join(dir, '02-vectors'));
  writeFileSync(path.join(dir, '02-vectors/chapter-review.md'), reviewPage());
  const index = loadPracticeIndex(dir);
  assert.equal(index.items.length, REVIEW_ITEMS.length);
  assert.equal(index.pages, 0, 'a review page is not counted as a section page');
});

test('ruling:try judges a fragment for a review page that does not exist yet', pinned, (t) => {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'review-try-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const file = path.join(dir, 'fragment.md');
  writeFileSync(file, `${REVIEW_ITEMS.find((entry) => entry.item.includes('answer="22.2"')).item}\n`);
  const args = ['--module', 'm58280', '--book', 'physical-sciences/physics-1', '--fragment', file];
  assert.match(run([...args, '--review']).text, /fillin.*: confirmed — paired with fs-id1167131515978/);
  assert.doesNotMatch(run(args).text, /paired with fs-id1167131515978/, 'without --review it is read as the section\'s');
  assert.throws(() => parseArgs(['--page', 'x.md', '--fragment', file, '--review']), UsageError);
});

test('the facts panel counts a review page\'s problems', () => {
  assert.match(verifySection(reviewPage(), review.localPath, { skipLint: true }).facts, new RegExp(`practice items ${REVIEW_ITEMS.length} `));
});
