/**
 * The coverage gate on University Physics (Physics 1 gate rulings, December
 * 23, 2026), judged on the pinned Section 2.1 (m58277) with a fixture page:
 * no Physics page was on disk when it was written. Before it the gate read
 * no Physics exercise at all, and any page passed as "0 of 0".
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { loadSourceLock } from '../lib/openstax-source.mjs';
import {
  awaitingLine, awaitingReview, cancelShortfall, chapterLevelExercises, checkCoveragePage, coverage, sourceExercises, struckEquations,
} from './verify-source-coverage.mjs';

const root = new URL('../../', import.meta.url).pathname;
const modules = path.join(root, 'sources/openstax/osbooks-university-physics-bundle/modules');
const pinned = {
  skip: !existsSync(modules) && !process.env.ATHENAEUM_REQUIRE_SOURCES
    && 'run npm run source:fetch -- --bundle university-physics-bundle first (not checked out)',
};
const moduleXml = (id) => readFileSync(path.join(modules, id, 'index.cnxml'), 'utf8');
const section = { book: 'physics-1', localPath: 'content/physical-sciences/physics-1/02-vectors/01-scalars-and-vectors.md', sourceSection: '2.1', moduleId: 'm58277' };
const attribute = (text) => text.replace(/"/g, '”').replace(/[{}]/g, ' ');
const selfcheck = (exercise) => `{{< selfcheck question="${attribute(exercise.stem)}" hint="h" >}}\n${attribute(exercise.answer ?? 'model')}\n{{< /selfcheck >}}\n`;
const fillin = (question, answer) => `{{< fillin question="${question}" answer="${answer}" hint="h" >}}\n`;

test('2.1: a page with every keyed exercise passes, and one keyed Problem dropped fails by name', pinned, () => {
  const xml = moduleXml('m58277');
  const { exercises } = sourceExercises(xml);
  const keyed = exercises.filter((exercise) => exercise.keyed);
  const page = (list) => list.map(selfcheck).join('\n');
  const whole = checkCoveragePage(section, page(keyed), xml);
  assert.deepEqual(whole.failures, []);
  // The unkeyed exercises are omitted and counted, not owed.
  assert.ok(whole.results.filter((row) => row.status === 'omitted').length > 5);
  const dropped = keyed.find((exercise) => exercise.id === 'fs-id1167132674455');
  assert.equal(dropped.cls, 'review-problems');
  const { failures } = checkCoveragePage(section, page(keyed.filter((exercise) => exercise !== dropped)), xml);
  assert.equal(failures.length, 1);
  assert.match(failures[0].detail, /fs-id1167132674455 \(review-problems\) has no rendered counterpart/);
});

test('2.1: an item built on an unkeyed exercise fails', pinned, () => {
  const xml = moduleXml('m58277');
  const { exercises } = sourceExercises(xml);
  const unkeyed = exercises.filter((exercise) => !exercise.keyed).sort((a, b) => b.stem.length - a.stem.length)[0];
  const page = [...exercises.filter((exercise) => exercise.keyed), unkeyed].map(selfcheck).join('\n');
  const { failures } = checkCoveragePage(section, page, xml);
  assert.equal(failures.length, 1);
  assert.match(failures[0].detail, new RegExp(`${unkeyed.id} is UNKEYED in the source`));
});

test('a chapter\'s last section is never held to the Additional and Challenge Problems, which are counted', pinned, () => {
  const xml = moduleXml('m58280');
  const chapterLevel = chapterLevelExercises(xml);
  assert.ok(chapterLevel.keyed > 0 && chapterLevel.unkeyed > 0);
  assert.ok(sourceExercises(xml).exercises.every((exercise) => !['review-additional-problems', 'review-challenge'].includes(exercise.cls)));
  assert.deepEqual(chapterLevelExercises(moduleXml('m58277')), { keyed: 0, unkeyed: 0 });
  const [row] = awaitingReview(root, loadSourceLock(root), [{ moduleId: 'm58280' }], 'content/');
  assert.equal(row.mapped, chapterLevel.keyed);
  assert.ok(row.keyed > row.mapped);
  assert.match(awaitingLine(row), new RegExp(`Physics 1: ${row.keyed} keyed .* awaiting the Chapter Review page \\(${row.mapped} of them`));
  assert.deepEqual(awaitingReview(root, loadSourceLock(root), [], 'content/life-health-sciences/'), []);
});

const module = (body) => `<document xmlns="http://cnx.rice.edu/cnxml" xmlns:m="http://www.w3.org/1998/Math/MathML"><content>${body}</content></document>`;
const problems = (stem, answer) => module(`<section class="review-problems"><title>Problems</title><exercise id="e1"><problem><para>${stem}</para></problem><solution><para>${answer}</para></solution></exercise></section>`);
const verdictOf = (xml, page) => coverage(page, sourceExercises(xml), { keyedOnly: true })[0];

test('every quantity of a bare measured answer needs its item', () => {
  const stem = 'A delivery man drives 40 km north and then 20 km west from the post office. Find the net displacement vector.';
  const xml = problems(stem, '30.8 km, 35.7° west of north');
  const length = fillin(`${stem} Enter the distance in kilometers.`, '30.8');
  const angle = fillin(`${stem} Enter the angle in degrees.`, '35.7');
  assert.equal(verdictOf(xml, `${length}\n${angle}`).status, 'rendered');
  const alone = verdictOf(xml, length);
  assert.equal(alone.status, 'missing');
  assert.match(alone.detail, /35\.7 ?° west of north/);
});

test('one value the stem asks in two units needs an item closing with each', () => {
  const stem = 'What is the speed of the drone in the preceding example, in m/s and in km/h?';
  const xml = problems(stem, '35.2 m/s = 126.7 km/h');
  const metric = fillin(`${stem} Enter the speed in m/s.`, '35.2');
  assert.match(verdictOf(xml, metric).detail, /no item for it closes naming km\/h/);
  assert.equal(verdictOf(xml, `${metric}\n${fillin(`${stem} Enter the speed in km/h.`, '126.7')}`).status, 'rendered');
});

test('slanted strokes are counted, and a lost one names the book\'s own playbook', () => {
  const stroke = (kind) => `<equation><m:math><m:menclose notation="${kind}"><m:mtext>km</m:mtext></m:menclose></m:math></equation>`;
  const xml = module(`${stroke('updiagonalstrike')}${stroke('downdiagonalstrike')}<section class="review-challenge">${stroke('updiagonalstrike')}</section>`);
  assert.equal(struckEquations(xml), 2);
  assert.equal(cancelShortfall(xml, '$\\cancel{\\text{km}}$ and $\\cancel{\\text{km}}$'), null);
  const { failures } = checkCoveragePage(section, '$\\cancel{\\text{km}}$', xml);
  assert.equal(failures.length, 1);
  assert.match(failures[0].detail, /strikes out units in 2 math block\(s\)[\s\S]*docs\/subjects\/physics\.md/);
});
