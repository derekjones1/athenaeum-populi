/**
 * What Physics 1's Chapter 7 brought to the two source gates (gate round 1,
 * December 27, 2026), each on the pinned module with the page's own stem: work
 * printed in N·m; "Answer the preceding problem using polar coordinates.",
 * twice; an answer in cases; a part that asks its siblings' questions over
 * again; a ratio stated in letters or in words; an answer that says there is
 * none; and a fill-in that prints two parts whole.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { answerCases, askedMeasures, caseAsked, keyedUnits, measuredQuantities, owedMeasures, ratioStated, referringWords, repeatedQuestions, saysNone } from '../lib/keyed-units.mjs';
import { DISCLOSED_DEVIATIONS, judgeKeyedUnit, pageItems } from './verify-source-keys.mjs';
import { coverage, sourceExercises } from './verify-source-coverage.mjs';

const S = String.raw;
const root = new URL('../../', import.meta.url).pathname;
const modules = path.join(root, 'sources/openstax/osbooks-university-physics-bundle/modules');
const pinned = {
  skip: !existsSync(modules) && !process.env.ATHENAEUM_REQUIRE_SOURCES
    && 'run npm run source:fetch -- --bundle university-physics-bundle first (not checked out)',
};
const DIRECTORY = 'content/physical-sciences/physics-1/07-work-and-kinetic-energy';
const PAGES = { m58719: ['01-work', 'section'], m58308: ['02-kinetic-energy', 'section'], m58309: ['03-work-energy-theorem', 'section'], m58310: ['chapter-review', 'chapter'] };
const moduleXml = (id) => readFileSync(path.join(modules, id, 'index.cnxml'), 'utf8');

const F2 = 'sig-figs:2 last-digit:0';
const G = 'Use $g$ = 9.80 m/s².';
const fillin = (question, answer, form = F2) => `{{< fillin question="${question}" answer="${answer}" answerForm="${form}" hint="h" >}}\n`;
const choice = (question, answer, options) => `{{< multiplechoice question="${question}" answer="${answer}" hint="h" >}}\n${options.join('\n')}\n{{< /multiplechoice >}}\n`;
/** Each item's verdict on the page of module `id`: `[status, unit]`, or null where it pairs with none. */
const read = (id, markdown) => {
  const [name, scope] = PAGES[id];
  const units = keyedUnits(moduleXml(id), { scope });
  return pageItems(markdown).map((item) => judgeKeyedUnit(item, units, { file: `${DIRECTORY}/${name}.md` })).map((verdict) => (verdict ? [verdict.status, verdict.exercise.id] : null));
};
const cover = (id, unit, markdown) => coverage(markdown, sourceExercises(moduleXml(id), { scope: PAGES[id][1] }), { keyedOnly: true }).find((row) => row.id === unit);

const PARTICLE = S`Consider a particle on which several forces act, one of which is known to be constant in time: $\vec{\mathbf{F}}_1 = (3\hat{\mathbf{i}} + 4\hat{\mathbf{j}})$ N. As a result, the particle moves along the *x*-axis from $x$ = 0 to $x$ = 5 m in some time interval. What is the work done by $\vec{\mathbf{F}}_1$? Enter the work in joules.`;
test('Review Problem 85: work printed in N·m is asked in joules', pinned, () => {
  const unit = 'fs-id1165038377029';
  assert.deepEqual(read('m58310', fillin(PARTICLE, '15')), [['confirmed', unit]]);
  assert.deepEqual(read('m58310', fillin(PARTICLE, '25')), [['key-differs', unit]]);
  assert.equal(cover('m58310', unit, fillin(PARTICLE, '15')).status, 'rendered');
});

test('a torque in N·m is no number of joules', () => {
  const asked = (measured, question) => askedMeasures(measuredQuantities(measured), question);
  const newtonMeters = S`$15 \text{N} \cdot \text{m}$`;
  assert.deepEqual(asked(newtonMeters, 'What is the work done? Enter the work in joules.').left.map((entry) => entry.unit), ['J1']);
  for (const [measured, question] of [
    [newtonMeters, 'What is the torque on the wheel? Enter the torque in joules.'],
    [newtonMeters, 'What is the torque on the wheel? Enter the work in joules.'],
    [S`$\tau = 15 \text{N} \cdot \text{m}$`, 'What is the work done? Enter the work in joules.'],
    [newtonMeters, 'What is the work done? Enter the work in kilojoules.'],
  ]) assert.deepEqual([asked(measured, question).left, asked(measured, question).units], [[], ['N1 m1']], `${measured} ${question}`);
});

const SAME_FORCE = 'Find the work done by the same force in the example “Work Done by a Variable Force over a Curved Path” of [Section 7.1 Work](/physical-sciences/physics-1/07-work-and-kinetic-energy/01-work/), between the same points, $A$ = (0, 0) and $B$ = (2 m, 2 m), over a circular arc of radius 2 m,';
const FORCE = S`(The force in that example is $\vec{\mathbf{F}} = (5\ \text{N/m})y\hat{\mathbf{i}} + (10\ \text{N/m})x\hat{\mathbf{j}}$.)`;
const arc = (center, coordinates, key) => fillin(`${SAME_FORCE} centered at ${center}. Evaluate the path integral using ${coordinates} coordinates. ${FORCE} Enter the work in joules.`, key);
test('Review Problems 103 and 105, one text: the arc’s center says which of the two an item is', pinned, () => {
  const [first, second] = ['fs-id1165037170309', 'fs-id1165037884039'];
  assert.deepEqual(read('m58310', arc('(0, 2 m)', 'polar', '36') + arc('(2 m, 0)', 'polar', '24')), [['figures', first], ['figures', second]]);
  assert.deepEqual(read('m58310', arc('(0, 2 m)', 'polar', '24') + arc('(2 m, 0)', 'polar', '36')), [['key-differs', first], ['key-differs', second]]);
  assert.deepEqual(read('m58310', arc('(2 m, 2 m)', 'polar', '36').replace('$B$ = (2 m, 2 m)', '$B$ = (1 m, 1 m)')), [null], 'the points of neither');
  const page = arc('(0, 2 m)', 'polar', '36') + arc('(2 m, 0)', 'polar', '24');
  for (const unit of [first, second]) assert.equal(cover('m58310', unit, page).status, 'rendered', unit);
  for (const unit of ['fs-id1165037017869', 'fs-id1165037198591']) assert.equal(cover('m58310', unit, page).status, 'omitted', unit);
  assert.equal(cover('m58310', second, arc('(0, 2 m)', 'polar', '36')).status, 'missing', 'one item is not both');
  // The omitted 102's own words are no item of either.
  const omitted = arc('(0, 2 m)', 'Cartesian', '36');
  assert.ok(!read('m58310', omitted).some((verdict) => [first, second].includes(verdict?.[1])));
  assert.equal(cover('m58310', first, omitted).status, 'missing');
});

test('a stem’s own words beside "Answer the preceding problem" are three or more, and none of that problem’s', () => {
  assert.deepEqual(referringWords('Answer the preceding problem using polar coordinates.', 'Find the work using Cartesian coordinates.'), { ownWords: 'using polar coordinates' });
  assert.deepEqual(referringWords('Answer the preceding problem using polar coordinates.', 'Find the work using polar coordinates.'), {});
  assert.deepEqual(referringWords('Repeat the preceding problem.', 'Find the work.'), {});
  assert.deepEqual(referringWords('Find the work in the preceding problem using polar coordinates.', 'Find the work.'), {});
});

const CRATE = S`A 40-kg crate is pushed at constant velocity a distance 8.0 m along a $30^\circ$ incline by the horizontal force $\vec{\mathbf{F}}$, as shown in the figure above. The coefficient of kinetic friction between the crate and the incline is $\mu_k$ = 0.40. Calculate the work done by`;
const crate = (force, way, key) => fillin(`${CRATE} the ${force} force. ${G} Enter the work done by the ${force} force in kilojoules, if the crate moves ${way} the incline.`, key);
const NET = fillin(`${CRATE} the net force. Enter the work in joules.`, '0', 'whole-number');
const CASES = [['applied', '3.5', '-0.39'], ['frictional', '-1.9', '-1.2'], ['gravitational', '-1.6', '1.6']];
test('Review Problem 99: a key is held to the case its closing names, and one item carries the zero of both', pinned, () => {
  const unit = (part) => `fs-id1165036793037(${part})`;
  const verdicts = (way, pick) => read('m58310', CASES.map((row) => crate(row[0], way, row[pick])).join('')).map(([status]) => status);
  assert.deepEqual(read('m58310', CASES.map(([force, up]) => crate(force, 'up', up)).join('')), ['a', 'b', 'c'].map((part) => ['figures', unit(part)]));
  assert.deepEqual(verdicts('down', 2), ['confirmed', 'figures', 'figures']);
  assert.deepEqual(verdicts('down', 1), Array(3).fill('key-differs'), 'the keys of the way up');
  assert.deepEqual(verdicts('up', 2), Array(3).fill('key-differs'), 'the keys of the way down');
  assert.deepEqual(verdicts('along', 1), Array(3).fill('key-differs'), 'a closing that names no case');
  assert.deepEqual(read('m58310', NET), [['confirmed', unit('d')]]);
  assert.deepEqual(read('m58310', NET.replace('answer="0"', 'answer="2"')), [['key-differs', unit('d')]]);
  const page = CASES.map(([force, up, down]) => crate(force, 'up', up) + crate(force, 'down', down)).join('') + NET;
  for (const part of ['a', 'b', 'c', 'd']) assert.equal(cover('m58310', unit(part), page).status, 'rendered', part);
  const half = cover('m58310', unit('b'), CASES.map(([force, up]) => crate(force, 'up', up)).join('') + NET);
  assert.equal(half.status, 'missing', 'each case is owed');
  assert.match(half.detail, /−1\.18 kJ \(if crate goes down\)/);
});

test('an answer is in cases only where every case letters exactly the stem’s parts', () => {
  const cases = answerCases('If crate goes up: a. 3.46 kJ; b. 0; If crate goes down: a. −0.39 kJ; b. 0', ['a', 'b']);
  assert.deepEqual(cases.map((entry) => [entry.when, entry.parts.map((part) => part.label)]), [['crate goes up', ['a', 'b']], ['crate goes down', ['a', 'b']]]);
  assert.equal(caseAsked(cases, 'Find the work. Enter the work in joules, if the crate moves down the incline.'), cases[1]);
  assert.equal(caseAsked(cases, 'Find the work. Enter the work in joules.'), null);
  for (const [answer, labels] of [['a. 3.46 kJ; b. 0', ['a', 'b']], ['If crate goes up: a. 3.46 kJ; b. 0', ['a', 'b']], ['If crate goes up: a. 1 J; b. 0; If crate goes down: a. 2 J', ['a', 'b']]]) assert.equal(answerCases(answer, labels), null, answer);
});

const SPEEDS = 'hen a car travels at 15 m/s, its engine delivers 20 hp to its wheels.';
const RESIST = 'if the force of air resistance is proportional to the speed of the automobile?';
const POWER = `W${SPEEDS} What is the power delivered to the wheels when the car travels at 30 m/s`;
const ENERGY = `W${SPEEDS} How much energy does the car use in covering 10 km at 30 m/s`;
const EFFICIENT = 'Assume that the engine is 25% efficient. (1 hp = 746 W.) Enter the energy in megajoules.';
test('Review Problem 107(c), "Answer the same questions if …": its condition makes an item its own', pinned, () => {
  const [a, c] = ['fs-id1165038015692(a)', 'fs-id1165038015692(c)'];
  const page = (power, energy) => fillin(`${POWER} ${RESIST} Enter the power in horsepower.`, power) + fillin(`${ENERGY} ${RESIST} ${EFFICIENT}`, energy);
  assert.deepEqual(read('m58310', page('80', '80')), [['confirmed', c], ['figures', c]]);
  assert.deepEqual(read('m58310', page('40', '40')), [['key-differs', c], ['key-differs', c]]);
  assert.equal(cover('m58310', c, page('80', '80')).status, 'rendered', '"at 30 m/s" is a condition, and no item owes it');
  assert.equal(cover('m58310', c, page('80', '80').split('\n')[0]).status, 'missing', 'the energy is owed');
  const first = fillin(`Suppose that the air resistance a car encounters is independent of its speed. W${SPEEDS} What is the power delivered to the wheels when the car travels at 30 m/s? Enter the power in horsepower.`, '40');
  assert.deepEqual(read('m58310', first), [['confirmed', a]]);
  assert.equal(cover('m58310', a, page('80', '80')).status, 'missing', '(a) is not carried by (c)’s items');
});

test('a part repeats the questions of the parts before it, and gives them its condition', () => {
  const parts = [{ text: 'What is the power?' }, { text: 'How long does it take? Assume no friction.' }, { text: 'Answer the same questions if the load is doubled.' }, { text: 'Explain.' }];
  assert.deepEqual(repeatedQuestions(parts), [
    { repeatedUnder: ['if the load is doubled'] }, { repeatedUnder: ['if the load is doubled'] },
    { repeats: { condition: 'if the load is doubled', asks: ['What is the power?', 'How long does it take?'] } }, {},
  ]);
});

test('a value "at" another is its condition only where the stem gives it, and an angle never is', () => {
  const owed = (measured, stem) => owedMeasures(measured, stem).map((entry) => entry.numeral.printed);
  assert.deepEqual(owed('80 hp, 79.6 MJ at 30 m/s', 'What are the power and the energy at 30 m/s?'), ['80', '79.6']);
  assert.deepEqual(owed('80 hp, 79.6 MJ at 30 m/s', 'What are the power, the energy, and the speed?'), ['80', '79.6', '30']);
  assert.deepEqual(owed('1500 N; 1620 N at 30 °', 'A boom stands at 30 ° above the horizontal. What are the tension and the force?'), ['1500', '1620', '30']);
});

const STOP = 'Compare the work required to stop a 100-kg crate sliding at 1.0 m/s and an 8.0-g bullet traveling at 500 m/s.';
const ratioOf = (one, other) => `${STOP} Enter the ratio of the work required to stop the ${one} to the work required to stop the ${other}.`;
test('7.3 Problem 57: "W(bullet) = 20 × W(crate)" is the ratio 20', pinned, () => {
  const unit = 'fs-id1165036754213';
  assert.deepEqual(read('m58309', fillin(ratioOf('bullet', 'crate'), '20')), [['confirmed', unit]]);
  assert.deepEqual(read('m58309', fillin(ratioOf('bullet', 'crate'), '40')), [['key-differs', unit]]);
  assert.deepEqual(read('m58309', fillin(ratioOf('crate', 'bullet'), '20')), [['key-differs', unit]], 'the other way round');
  assert.equal(cover('m58309', unit, fillin(ratioOf('bullet', 'crate'), '20')).status, 'rendered');
  assert.equal(cover('m58309', unit, fillin(`${STOP} Enter the work in joules.`, '20')).status, 'missing');
});

const PARTICLES = 'One particle has mass $m$ and a second particle has mass $2m$. The second particle is moving with speed $v$ and the first with speed $2v$. How do their kinetic energies compare?';
test('7.2 Conceptual Question 9: "twice the kinetic energy" is the ratio 2', pinned, () => {
  const energies = (one, other) => `${PARTICLES} Enter the ratio of the kinetic energy of the ${one} particle to the kinetic energy of the ${other} particle.`;
  const verdict = (question, key) => read('m58308', fillin(question, key, 'whole-number'))[0][0];
  assert.equal(verdict(energies('first', 'second'), '2'), 'confirmed');
  assert.equal(verdict(energies('first', 'second'), '4'), 'key-differs');
  assert.equal(verdict(energies('second', 'first'), '2'), 'key-differs');
});

const MARBLES = 'Two marbles of masses $m$ and $2m$ are dropped from a height $h$. Compare their kinetic energies when they reach the ground.';
test('7.3 Conceptual Question 13: a reason may follow the ratio, "twice the kinetic energy of the first because …"', pinned, () => {
  const energies = (one, other) => `${MARBLES} Enter the ratio of the kinetic energy of the ${one} marble to the kinetic energy of the ${other} marble as a single number.`;
  const verdict = (question, key) => read('m58309', fillin(question, key, 'whole-number'))[0];
  assert.deepEqual(verdict(energies('second', 'first'), '2'), ['confirmed', 'fs-id1165038013807']);
  assert.equal(verdict(energies('second', 'first'), '4')[0], 'key-differs');
  assert.equal(verdict(energies('first', 'second'), '2')[0], 'key-differs');
});

test('Chapter Review Problem 107(d): the completed model answer binds to erratum 6562, once', pinned, () => {
  const lines = DISCLOSED_DEVIATIONS.filter((entry) => entry.exercise === 'fs-id1165038015692(d)');
  assert.deepEqual(lines.map((entry) => [entry.kind, entry.erratum, entry.page]), [['solution', 6562, 'content/physical-sciences/physics-1/07-work-and-kinetic-energy/chapter-review.md']]);
  assert.match(keyedUnits(readFileSync(path.join(modules, 'm58310/index.cnxml'), 'utf8'), { scope: 'chapter' }).find((unit) => unit.id === lines[0].exercise).stem, /tell you about air resistance/);
});

test('a ratio is read only under a closing that asks one, of the two things and the quantity it compares', () => {
  const closing = 'Enter the ratio of the mass of the first ball to the mass of the second ball.';
  const said = (text, ask = closing) => ratioStated(text, ask);
  assert.equal(said('The first ball has three times the mass of the second ball.').numeral.printed, '3');
  assert.equal(said('The first ball has half the mass of the second ball.').numeral.printed, '0.5');
  assert.equal(said('The first ball has three times the mass of the second ball.', 'Enter the mass of the first ball.'), null);
  assert.equal(said('The first ball has three times the speed of the second ball.'), null);
  assert.equal(said('The first ball has three times the mass of the third ball.'), null);
});

const TOSS = 'Suppose you throw a ball upward and catch it when it returns at the same height. How much work does the gravitational force do on the ball over its entire trip? Enter the work in joules.';
test('7.1 Conceptual Question 5: "so no work is done" is 0 and no other number', pinned, () => {
  assert.deepEqual(read('m58719', fillin(TOSS, '0', 'whole-number')), [['confirmed', 'fs-id1165039247264']]);
  assert.deepEqual(read('m58719', fillin(TOSS, '2', 'whole-number')), [['key-differs', 'fs-id1165039247264']]);
  assert.equal(saysNone('The displacement is zero, so no work is done.', 'Enter the work in joules.'), true);
  assert.equal(saysNone('The displacement is zero, so no work is done.', 'Enter the distance in meters.'), false);
});

const SPRING = 'The spring in the example above is compressed 6 cm from its equilibrium length. Does the spring force do positive or negative work and what is the magnitude? (The spring constant found in the example above is 3 N/cm.) Enter the magnitude of the work in joules.';
test('7.1 Check Your Understanding 7.4: the fill-in that prints both parts carries the one answered with a number', pinned, () => {
  const sign = choice('The spring in the example above is compressed 6 cm from its equilibrium length. Does the spring force do positive or negative work?', 'negative', ['positive', 'negative']);
  const page = sign + fillin(SPRING, '0.54');
  for (const part of ['a', 'b']) assert.equal(cover('m58719', `fs-id1165039397452(${part})`, page).status, 'rendered', part);
  assert.notEqual(cover('m58719', 'fs-id1165039397452(b)', sign).status, 'rendered');
});
