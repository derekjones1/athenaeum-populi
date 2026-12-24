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
import { keyedUnits } from '../lib/keyed-units.mjs';
import { loadSourceLock } from '../lib/openstax-source.mjs';
import {
  awaitingLine, awaitingReview, cancelShortfall, chapterLevelExercises, checkCoveragePage, coverage, sameFigureAlt, sourceExercises, struckEquations,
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

test('a key at other figures carries its quantity, and a vector along a line its signed number', () => {
  const stem = 'Find the distances you would have to drive straight east and then straight north to arrive at the same point.';
  const xml = problems(stem, '1.94 km, 7.24 km');
  const at = (answer) => `{{< fillin question="${stem} Enter the distance in kilometers." answer="${answer}" answerForm="sig-figs:2 last-digit:0" hint="h" >}}\n`;
  assert.equal(verdictOf(xml, `${at('1.9')}\n${at('7.2')}`).status, 'rendered');
  assert.match(verdictOf(xml, `${at('1.9')}\n${at('7.3')}`).detail, /7\.24 km/);
  const dive = 'A cave diver enters a tunnel and swims back. How far from the entry point is she, and what is her displacement vector relative to it?';
  const vector = '<m:math><m:mrow><m:mover accent="true"><m:mi>D</m:mi><m:mo>→</m:mo></m:mover><m:mo>=</m:mo><m:mn>−16</m:mn><m:mtext>m</m:mtext><m:mover accent="true"><m:mi>u</m:mi><m:mo>^</m:mo></m:mover></m:mrow></m:math>';
  const along = problems(dive, `${vector}, 16 m`);
  const bare = fillin(`${dive} Enter the distance in meters.`, '16');
  const signed = fillin(`${dive} Write the displacement as a number of meters times $\\hat{\\mathbf{u}}$, and enter that number.`, '-16');
  assert.equal(verdictOf(along, `${bare}\n${signed}`).status, 'rendered');
  assert.equal(verdictOf(along, bare).status, 'missing');
  assert.equal(verdictOf(along, signed).status, 'missing');
});

test('an answer that prints the stem\'s own figure again owes no drawing', pinned, () => {
  assert.equal(sourceExercises(moduleXml('m58278')).answerMedia.has('fs-id1167132612418'), false);
  const alt = 'The figure shows five vectors drawn on the plane, and Vector E has a magnitude of 20.0.';
  assert.equal(sameFigureAlt(alt, alt.replace('Vector E', 'Vector F')), true);
  assert.equal(sameFigureAlt(alt, alt.replace('20.0', '30.0')), false);
  assert.equal(sameFigureAlt(alt, `${alt} The sum is drawn.`), false);
  assert.equal(sameFigureAlt('', ''), false);
});

const vectorMath = (letter, x, sign, y) => `<m:math><m:mrow><m:mover accent="true"><m:mi>${letter}</m:mi><m:mo>→</m:mo></m:mover><m:mo>=</m:mo><m:mn>${x}</m:mn><m:mover accent="true"><m:mi>i</m:mi><m:mo>^</m:mo></m:mover><m:mo>${sign}</m:mo><m:mn>${y}</m:mn><m:mover accent="true"><m:mi>j</m:mi><m:mo>^</m:mo></m:mover></m:mrow></m:math>`;

test('either of two vectors the source joins with "or" is one item that accepts the other (Chapter 2, printed 85)', () => {
  const stem = 'Vectors P and Q are two orthogonal vectors in one plane and they have identical magnitudes. If P is given, find Q.';
  const xml = problems(stem, `${vectorMath('Q', '−4.0', '+', '3.0')} or ${vectorMath('Q', '4.0', '−', '3.0')}`);
  const item = (answer, accept) => `{{< fillin question="${stem} Enter one such vector in component form." answer="${answer}" answerForm="sig-figs:2 last-digit:0"${accept ? ` accept="${accept}"` : ''} hint="h" >}}\n`;
  const [first, second] = ['\\langle -4.0,3.0\\rangle', '\\langle 4.0,-3.0\\rangle'];
  assert.equal(verdictOf(xml, item(first, second)).status, 'rendered');
  assert.equal(verdictOf(xml, item(second, first)).status, 'rendered');
  // Without the other, or with a wrong one, it is still owed, and the failure says where it goes.
  for (const page of [item(first), item(second), item(first, '\\langle 4.0,3.0\\rangle'), item(first, first)]) {
    const verdict = verdictOf(xml, page);
    assert.equal(verdict.status, 'missing', page);
    assert.match(verdict.detail, /either of two or more vectors[\s\S]*`accept`/);
  }
  // Two vectors that are not alternatives owe an item each, whatever an accept holds.
  for (const both of [`${vectorMath('Q', '−4.0', '+', '3.0')} and ${vectorMath('Q', '4.0', '−', '3.0')}`, `${vectorMath('Q', '−4.0', '+', '3.0')} or ${vectorMath('R', '4.0', '−', '3.0')}`]) {
    assert.equal(verdictOf(problems(stem, both), item(first, second)).status, 'missing', both);
  }
});

test('2.3: the items of "A + B" render part (a) and those of "A − B" part (b) (printed 47)', pinned, () => {
  const source = sourceExercises(moduleXml('m58279'));
  const item = (sign, closing, answer) => fillin(`For vectors $\\vec{\\mathbf{B}} = -\\hat{\\mathbf{i}} - 4\\hat{\\mathbf{j}}$ and $\\vec{\\mathbf{A}} = -3\\hat{\\mathbf{i}} - 2\\hat{\\mathbf{j}}$, calculate $\\vec{\\mathbf{A}} ${sign} \\vec{\\mathbf{B}}$ and its magnitude and direction angle. ${closing}`, answer);
  const sum = [item('+', 'Enter the vector in component form.', '\\langle -4,-6\\rangle'), item('+', 'Enter the magnitude.', '7.211'), item('+', 'Enter the direction angle in degrees.', '236')];
  const difference = [item('-', 'Enter the vector in component form.', '\\langle -2,2\\rangle'), item('-', 'Enter the magnitude.', '2\\sqrt{2}'), item('-', 'Enter the direction angle in degrees.', '135')];
  const status = (page) => coverage(page.join('\n'), source, { keyedOnly: true }).filter((row) => row.group === 'fs-id1167132251647').map((row) => row.status);
  assert.deepEqual(status([...sum, ...difference]), ['rendered', 'rendered']);
  assert.deepEqual(status(sum), ['rendered', 'missing']);
  assert.deepEqual(status(difference), ['missing', 'rendered']);
});

test('a vector whose key is a filed correction carries the vector its closing names (2.3, printed 61(a))', () => {
  const stem = 'A controller monitors two planes that travel in straight paths from the tower. Find the position vectors of the planes relative to the tower.';
  const xml = problems(stem, `${vectorMath('P', '12.3', '+', '7.1')}, ${vectorMath('Q', '−34.3', '+', '3.0')}`);
  const ask = (closing, answer) => fillin(`${stem} ${closing}`, answer);
  const [P, Q] = ['Enter $\\vec{\\mathbf{P}}$ as a vector.', 'Enter $\\vec{\\mathbf{Q}}$ as a vector.'];
  const fixed = '\\langle -12,7.1\\rangle';
  const other = ask(Q, '\\langle -34,3.0\\rangle');
  const filed = [{ exercise: 'e1', kind: 'key', itemType: 'fillin', erratum: 1, key: fixed }];
  const judged = (page, corrected = filed) => coverage(page, sourceExercises(xml), { keyedOnly: true, corrected })[0];
  assert.equal(judged(`${ask(P, fixed)}\n${other}`).status, 'rendered');
  assert.equal(judged(`${ask('Enter the position of the first plane as a vector.', fixed)}\n${other}`).status, 'rendered');
  // Not without the filed entry, nor under another key, and it stands for one vector only.
  assert.equal(judged(`${ask(P, fixed)}\n${other}`, []).status, 'missing');
  assert.equal(judged(`${ask(P, '\\langle -13,7.1\\rangle')}\n${other}`).status, 'missing');
  assert.equal(judged(other).status, 'missing');
  assert.match(judged(ask(P, fixed)).detail, /Q = /);
  assert.equal(judged(ask('Enter the position of the first plane as a vector.', fixed)).status, 'missing');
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

test('2.1: an item that asks the direction angle of G carries θ_G, and the magnitude alone leaves it owed', pinned, () => {
  const { stem } = keyedUnits(moduleXml('m58277')).find((unit) => unit.id === 'fs-id1167132487194');
  const ask = (closing, answer) => fillin(`${attribute(stem)} ${closing}`, answer);
  const magnitude = ask('Enter the magnitude of $\\vec{\\mathbf{G}}$ in centimeters.', '28.2');
  const angle = ask('Enter the direction angle of $\\vec{\\mathbf{G}}$ in degrees.', '291');
  const status = (page) => coverage(page, sourceExercises(moduleXml('m58277')), { keyedOnly: true }).find((row) => row.id === 'fs-id1167132487194');
  assert.equal(status(`${magnitude}\n${angle}`).status, 'rendered');
  assert.equal(status(magnitude).status, 'missing');
  assert.match(status(magnitude).detail, /291/);
});

test('one uncertainty the source writes in the quantity\'s unit and as a percent is one item (Chapter 1, printed 83(d) and 87(b))', () => {
  const stem = 'A piston sweeps a cylinder of 7.500 ± 0.002 cm in diameter over 3.250 ± 0.001 cm. Find the uncertainty in this volume.';
  const xml = problems(stem, '0.1 cm<sup>3</sup> or 0.084%');
  assert.equal(verdictOf(xml, fillin(`${stem} Enter the uncertainty in cubic centimeters.`, '0.1')).status, 'rendered');
  // The one in the quantity's own unit is owed: the percent alone, or a wrong number, leaves it so.
  const run = 'A runner completes a 42.188-km course in 2 h, 30 min, and 12 s. What is the uncertainty in the average speed?';
  const speed = problems(run, '0.07%, 0.003 m/s');
  assert.equal(verdictOf(speed, fillin(`${run} Enter the uncertainty in m/s.`, '0.003')).status, 'rendered');
  assert.match(verdictOf(speed, fillin(`${run} Enter the uncertainty as a percent.`, '0.07')).detail, /"0\.003 m\/s"/);
  // Where the stem asks something else, a percent beside a measure is its own quantity.
  const float = 'A woman floats in fresh water with part of her body above the surface. Find her density and the part of her volume above seawater.';
  const both = verdictOf(problems(float, '960 kg, 6.34%'), fillin(`${float} Enter the mass in kilograms.`, '960'));
  assert.equal(both.status, 'missing');
  assert.match(both.detail, /6\.34 ?%/);
});

test('1.2 Conceptual Question 9: a first part without its letter is a part, and one part\'s item dropped is named', pinned, () => {
  const xml = moduleXml('m58270');
  const parts = sourceExercises(xml).exercises.filter((exercise) => String(exercise.id).startsWith('fs-id1168329165634'));
  assert.ok(parts.length >= 1);
  const units = keyedUnits(xml).filter((unit) => unit.group === 'fs-id1168329165634');
  assert.equal(units.length, 3);
  const page = (list) => list.map((unit) => selfcheck({ stem: unit.stem, answer: unit.answer })).join('\n');
  const statuses = (list) => coverage(page(list), sourceExercises(xml), { keyedOnly: true }).filter((row) => String(row.id).startsWith('fs-id1168329165634')).map((row) => row.status);
  assert.ok(statuses(units).every((status) => status === 'rendered'), statuses(units).join());
  assert.ok(statuses(units.slice(1)).some((status) => status !== 'rendered'));
});
