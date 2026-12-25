/**
 * The answer shapes Physics 1's Chapter 3 brought to the two source gates
 * (gate round 1, December 24, 2026), each on the pinned module: the right key
 * confirmed, the wrong ones failed, and the item one part owes reported when
 * it is cut. The shapes of round 2, from "3.25(a)" on, are judged as a page. Every shape failed, or passed unread, before its rule.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { keyedUnits, owedMeasures, sequentialParts } from '../lib/keyed-units.mjs';
import { DISCLOSED_DEVIATIONS, gateState, judgeKeyedSortbins, judgeKeyedUnit, judgeSectionPage, pageItems } from './verify-source-keys.mjs';
import { WORKING_VALUES, checkCoveragePage, coverage, sourceExercises, staleWorking } from './verify-source-coverage.mjs';

const S = String.raw;
const modules = new URL('../../sources/openstax/osbooks-university-physics-bundle/modules/', import.meta.url).pathname;
const pinned = {
  skip: !existsSync(modules) && !process.env.ATHENAEUM_REQUIRE_SOURCES
    && 'run npm run source:fetch -- --bundle university-physics-bundle first (not checked out)',
};
const moduleXml = (id) => readFileSync(path.join(modules, id, 'index.cnxml'), 'utf8');
const FILE = 'content/physical-sciences/physics-1/03-motion-along-a-straight-line/01-position-displacement-and-average-velocity.md';

const F2 = 'sig-figs:2 last-digit:0';
const F3 = 'sig-figs:3 last-digit:0';
const fillin = (question, answer, form = '') => `{{< fillin question="${question}" answer="${answer}" answerForm="${form}" hint="h" >}}\n`;
const choice = (question, answer, options) => `{{< multiplechoice question="${question}" answer="${answer}" hint="h" >}}\n${options.join('\n')}\n{{< /multiplechoice >}}\n`;
const selfcheck = (question, model) => `{{< selfcheck question="${question}" hint="h" >}}\n${model}\n{{< /selfcheck >}}\n`;

/** The keys gate's verdict on each item of a fragment. */
const keys = (id, markdown, scope = 'section') => {
  const units = keyedUnits(moduleXml(id), { scope });
  return pageItems(markdown).map((item) => (item.type === 'sortbins' ? judgeKeyedSortbins(item, units, {}) : judgeKeyedUnit(item, units, { file: FILE })));
};
const statuses = (...args) => keys(...args).map((verdict) => verdict?.status ?? null);
/** The coverage gate's verdict on one unit of a module, by id. */
const cover = (id, unit, markdown, { scope = 'section', working } = {}) => coverage(markdown, sourceExercises(moduleXml(id), { scope }), { keyedOnly: true, ...(working ? { working } : {}) }).find((row) => row.id === unit);
const covered = (...args) => cover(...args).status;

const WOODPECKER = 'A woodpecker’s brain is specially protected from large accelerations by tendon-like attachments inside the skull. While pecking on a tree, the woodpecker’s head comes to a stop from an initial velocity of 0.600 m/s in a distance of only 2.00 mm.';
const W_A = `${WOODPECKER} Find the acceleration in meters per second squared and in multiples of $g$, where $g$ = 9.80 m/s².`;
const W_C = `${WOODPECKER} The tendons cradling the brain stretch, making its stopping distance 4.50 mm (greater than the head and, hence, less acceleration of the brain). What is the brain’s acceleration, expressed in multiples of $g$, where $g$ = 9.80 m/s²?`;
const IN_G = 'Enter the magnitude of the acceleration in multiples of $g$.';

test('3.41 and 3.61: "in multiples of g" asks the number before the g, never grams or gravity', pinned, () => {
  const missile = 'Assume an intercontinental ballistic missile goes from rest to a suborbital speed of 6.50 km/s in 60.0 s (the actual speed and time are classified). What is its average acceleration in meters per second squared and in multiples of $g$ (9.80 m/s²)?';
  const ofMissile = (answer) => fillin(`${missile} Enter the average acceleration in multiples of $g$.`, answer, F3);
  assert.deepEqual(statuses('m58284', ofMissile('11.1')), ['confirmed']);
  assert.deepEqual(statuses('m58284', ofMissile('108')), ['key-differs'], 'the same acceleration in m/s²');
  assert.equal(covered('m58284', 'fs-id1168325696669', ofMissile('11.1')), 'rendered');
  assert.deepEqual(statuses('m58285', fillin(`${W_A} ${IN_G}`, '9.18', F3)), ['confirmed']);
  assert.deepEqual(statuses('m58285', fillin(`${W_C} ${IN_G}`, '4.08', F3)), ['confirmed']);
  for (const wrong of ['40.0', '9.18']) assert.deepEqual(statuses('m58285', fillin(`${W_C} ${IN_G}`, wrong, F3)), ['key-differs'], wrong);
  assert.equal(covered('m58285', 'fs-id1168326972751(c)', fillin(`${W_C} ${IN_G}`, '4.08', F3)), 'rendered');
});

const METEOR = S`On February 15, 2013, a superbolide meteor (brighter than the Sun) entered Earth’s atmosphere over Chelyabinsk, Russia, and exploded at an altitude of 23.5 km. Eyewitnesses could feel the intense heat from the fireball, and the blast wave from the explosion blew out windows in buildings. The blast wave took approximately 2 minutes 30 seconds to reach ground level. The blast wave traveled at $10^\circ$ above the horizon.`;
const M_A = `${METEOR} What was the average velocity of the blast wave? Enter the average velocity in meters per second.`;
const M_B = `${METEOR} Compare this with the speed of sound, which is 343 m/s at sea level. Enter the average velocity as a percent of the speed of sound at sea level, as a number, without the percent sign.`;

test('3.29: a part lettered "b)" is a part, and a percent is asked without its sign', pinned, () => {
  assert.deepEqual(statuses('m58282', fillin(M_A, '900', F2) + fillin(M_B, '260', F2)), ['figures', 'figures']);
  assert.deepEqual(statuses('m58282', fillin(M_A, '260', F2) + fillin(M_B, '900', F2)), ['key-differs', 'key-differs']);
  assert.deepEqual(statuses('m58282', fillin(M_B, '2.0', F2)), ['key-differs'], 'the Mach number is no percent');
  const both = fillin(M_A, '900', F2) + fillin(M_B, '260', F2);
  for (const part of ['a', 'b']) assert.equal(covered('m58282', `fs-id1168329063635(${part})`, both), 'rendered', part);
  assert.equal(covered('m58282', 'fs-id1168329063635(b)', fillin(M_A, '900', F2)), 'missing', 'the percent is owed its item');
  // A lone "b)" opens no list: a stem must have opened "(a)" first.
  const lettered = (stem) => sequentialParts(stem)?.parts?.length ?? 0;
  assert.equal(lettered('A ball falls. (a) How far does it fall? b) How fast is it at the end?'), 2);
  assert.equal(lettered('A ball falls from the point b) How fast is it at the end?'), 0);
});

test('Check Your Understanding 3.6: a printed fraction is its decimal at the key\'s figures', pinned, () => {
  const bicycle = 'A bicycle has a constant velocity of 10 m/s. A person starts from rest and begins to run to catch up to the bicycle in 30 s when the bicycle is at the same position as the person. What is the acceleration of the person? Enter the acceleration in meters per second squared.';
  assert.match(statuses('m58285', fillin(bicycle, '0.67', F2))[0], /^(?:confirmed|figures)$/);
  for (const wrong of ['0.33', '0.66', '1.5']) assert.deepEqual(statuses('m58285', fillin(bicycle, wrong, F2)), ['key-differs'], wrong);
  assert.equal(covered('m58285', 'fs-id1168326827856', fillin(bicycle, '0.67', F2)), 'rendered');
});

test('Review 3.91: a printed quotient with a unit is its value in the unit the closing asks', pinned, () => {
  const ride = 'A motorcycle that is slowing down uniformly covers 2.0 successive km in 80 s and 120 s, respectively.';
  const slowing = (answer) => fillin(`${ride} Calculate the acceleration of the motorcycle. Enter the acceleration in meters per second squared.`, answer, F2);
  const at = (end, answer) => fillin(`${ride} Calculate its velocity at the beginning and end of the 2-km trip. Enter the velocity at the ${end} of the trip in kilometers per hour.`, answer, F2);
  const review = { scope: 'chapter' };
  assert.deepEqual(statuses('m58287', slowing('-0.042'), 'chapter'), ['figures']);
  for (const wrong of ['0.042', '-0.42']) assert.deepEqual(statuses('m58287', slowing(wrong), 'chapter'), ['key-differs'], wrong);
  const page = slowing('-0.042') + at('beginning', '51') + at('end', '21');
  assert.ok(!keys('m58287', page, 'chapter').some((verdict) => verdict.status === 'key-differs'));
  for (const part of ['a', 'b']) assert.equal(covered('m58287', `fs-id1168055146907(${part})`, page, review), 'rendered', part);
  assert.equal(covered('m58287', 'fs-id1168055146907(b)', slowing('-0.042') + at('beginning', '51'), review), 'missing');
});

const CLIFF = 'There is a 250-m-high cliff at Half Dome in Yosemite National Park in California. Suppose a boulder breaks loose from the top of this cliff. Assuming a reaction time of 0.300 s, how long a time will a tourist at the bottom have to get out of the way after hearing the sound of the rock breaking loose (neglecting the height of the tourist, which would become negligible anyway if hit)? The speed of sound is 335.0 m/s on this day. Use $g$ = 9.80 m/s². Enter the time in seconds.';
const TOURIST = 'fs-id1168325780878(b)';

test('WORKING_VALUES: a value of the working is owed no item, and only that value', pinned, () => {
  const page = fillin(CLIFF, '6.09', 'sig-figs:3 last-digit:1');
  assert.equal(covered('m58286', TOURIST, page), 'rendered');
  // The register frees the working alone: the answer, at a key the source does not print, is still owed.
  const other = fillin(CLIFF, '6.10', 'sig-figs:3 last-digit:1');
  assert.match(cover('m58286', TOURIST, other).detail, /a quantity no item carries: "6\.09 s"/);
  assert.match(cover('m58286', TOURIST, other, { working: [] }).detail, /quantities no item carries: "0\.75 s", "6\.09 s"/);
  // 3.29(b) against the gate without its entry.
  assert.equal(covered('m58282', 'fs-id1168329063635(b)', fillin(M_B, '260', F2)), 'rendered');
  assert.equal(covered('m58282', 'fs-id1168329063635(b)', fillin(M_B, '260', F2), { working: [] }), 'missing');
  // Check Your Understanding 3.8(c) needs none since round 3: "$t = 0, t = 1$ s." had lost its
  // unit to the full stop, and the factored velocity was then owed in the time's place.
  const particle = S`A particle starts from rest and has an acceleration function $a(t) = \left(5 - \left(10\ \frac{1}{\text{s}}\right)t\right)\ \frac{\text{m}}{\text{s}^2}$. When is the velocity zero? The velocity is zero at $t = 0$, when the particle starts from rest. Enter the other time at which the velocity is zero, in seconds.`;
  assert.equal(covered('m58287', 'fs-id1168057460348(c)', fillin(particle, '1', 'whole-number')), 'rendered');
  assert.deepEqual(statuses('m58287', fillin(particle, '2', 'whole-number')), ['key-differs']);
  // …and that unit does not make (a)'s function the working of (c)'s time.
  const owed = keyedUnits(moduleXml('m58287'), { scope: 'section' }).filter(({ id }) => id.startsWith('fs-id1168057460348')).map((unit) => owedMeasures(unit.measured, unit.stem).map((entry) => entry.label));
  assert.deepEqual(owed, [['v(t)'], ['x(t)'], ['t']]);
});

test('a stale WORKING_VALUES entry fails: a value the source does not print, one an item carries, and a part or exercise it lacks', pinned, () => {
  const entry = WORKING_VALUES.find(({ exercise }) => exercise === 'fs-id1168325780878');
  const page = fillin(CLIFF, '6.09', 'sig-figs:3 last-digit:1');
  const unprinted = cover('m58286', TOURIST, page, { working: [entry, { ...entry, printed: '0.85 s' }] });
  assert.equal(unprinted.status, 'missing');
  assert.match(unprinted.detail, /files "0\.85 s".*the source prints no such value there/);
  const carried = cover('m58286', TOURIST, page + fillin(CLIFF, '0.75', F2));
  assert.equal(carried.status, 'missing');
  assert.match(carried.detail, /files "0\.75 s".*the item at line \d+ carries it/);
  const stale = (change) => staleWorking({ moduleId: 'm58286' }, sourceExercises(moduleXml('m58286')), moduleXml('m58286'), [{ ...entry, ...change }]);
  assert.deepEqual(stale({}), []);
  assert.match(stale({ part: 'f' })[0], /is no part of fs-id1168325780878/);
  assert.match(stale({ exercise: 'fs-id999' })[0], /m58286 does not print/);
  // Every entry on file names its module's own part, with its reason.
  for (const filed of WORKING_VALUES) {
    assert.ok(filed.reason, filed.exercise);
    const xml = moduleXml(filed.module);
    assert.deepEqual(staleWorking({ moduleId: filed.module }, sourceExercises(xml), xml, [filed]), []);
  }
});

test('3.55(c): a self-check that prints both values clears a part no entry is filed for', pinned, () => {
  const heart = 'Blood is accelerated from rest to 30.0 cm/s in a distance of 1.80 cm by the left ventricle of the heart. How long does the acceleration take?';
  const steps = 'To solve this part, first identify the unknown, then discuss how you chose the appropriate equation to solve for it. After choosing the equation, show your steps in solving for the unknown, checking your units.';
  const time = fillin(`${heart} Enter the time in seconds.`, '0.120', F3);
  const unit = 'fs-id1168329462605(c)';
  assert.equal(covered('m58285', unit, time + selfcheck(`${heart} ${steps}`, '$a$ = 250 cm/s², $t$ = 0.120 s.')), 'rendered');
  assert.equal(covered('m58285', unit, time), 'missing');
});

const LETTERS = ['a', 'b', 'c', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l'];
const SIGN = { a: 0, b: 0, c: 0, e: 1, f: 0, g: 0, h: 1, i: 2, j: 2, k: 2, l: 2 };
const bins = (sign, letters = LETTERS) => `{{< sortbins question="The figure above gives a graph of velocity versus time. At which times is the acceleration zero? At which times is it negative? Sort each lettered time by the sign of the acceleration there." hint="h" >}}\n${JSON.stringify({ bins: ['positive', 'zero', 'negative'], items: letters.map((label) => ({ label, bin: sign[label] })) })}\n{{< /sortbins >}}\n`;

test('3.47(c), (d): a sortbins of lettered times is held to each printed list, whole, and carries both parts', pinned, () => {
  const [right] = keys('m58285', bins(SIGN));
  assert.equal(right.status, 'confirmed');
  assert.match(right.several, /"positive" for a, b, c, f, g/, 'the bin no list names is told to the checker');
  for (const [letter, bin] of [['e', 2], ['i', 0], ['b', 1], ['a', 2]]) {
    assert.deepEqual(statuses('m58285', bins({ ...SIGN, [letter]: bin })), ['key-differs'], `${letter} in bin ${bin}`);
  }
  assert.deepEqual(statuses('m58285', bins(SIGN, LETTERS.filter((letter) => letter !== 'h'))), ['key-differs'], 'a listed letter left out');
  assert.deepEqual(statuses('m58285', bins({ ...SIGN, d: 0 }, [...LETTERS, 'd'])), ['confirmed'], 'd, in no list');
  for (const part of ['c', 'd']) assert.equal(covered('m58285', `fs-id1168326917624(${part})`, bins(SIGN)), 'rendered', part);
  assert.notEqual(covered('m58285', 'fs-id1168326917624(c)', ''), 'rendered');
});

const LEAVES = 'A particle at rest leaves the origin with its velocity increasing with time according to $v(t) = 3.2t$ m/s. At 5.0 s, the particle’s velocity starts decreasing according to $[16.0 - 1.5(t - 5.0)]$ m/s. This decrease continues until $t$ = 11.0 s, after which the particle’s velocity remains constant at 7.0 m/s. What is the acceleration of the particle as a function of time?';
const PIECES = ['between $t = 0$ and $t$ = 5.0 s', 'between $t$ = 5.0 s and $t$ = 11.0 s', 'after $t$ = 11.0 s'];
const pieces = (...answers) => answers.map((answer, index) => (answer === null ? '' : fillin(`${LEAVES} Enter the acceleration ${PIECES[index]} in meters per second squared.`, answer, answer === '0' ? 'whole-number' : F2))).join('');

test('3.81(a): a function given piece by piece is one value per interval, asked by the interval', pinned, () => {
  assert.deepEqual(statuses('m58287', pieces('3.2', '1.5', '0')), ['confirmed', 'confirmed', 'confirmed']);
  assert.deepEqual(statuses('m58287', pieces('1.5', '3.2', '0')), ['key-differs', 'key-differs', 'confirmed'], 'the pieces swapped');
  assert.deepEqual(statuses('m58287', pieces('3.2', '-1.5', '0')), ['confirmed', 'key-differs', 'confirmed'], 'the corrected sign waits for its deviation');
  const unit = 'fs-id1168054988599(a)';
  assert.equal(covered('m58287', unit, pieces('3.2', '1.5', '0')), 'rendered');
  assert.match(cover('m58287', unit, pieces(null, '1.5', '0')).detail, /3\.2 m\/s²/);
  assert.match(cover('m58287', unit, pieces('3.2', null, '0')).detail, /1\.5 m\/s²/);
});

test('3.79(a): one choice of the unit of each letter, held to that letter', pinned, () => {
  const rocket = 'Between $t = 0$ and $t = t_0$, a rocket moves straight upward with an acceleration given by $a(t) = A - Bt^{1/2}$, where $A$ and $B$ are constants. If $x$ is in meters and $t$ is in seconds, what are the units of $A$ and $B$?';
  const units = [S`$\text{m/s}^{2}$`, S`$\text{m/s}^{5/2}$`];
  const of = (letter, index) => choice(`${rocket} What is the unit of $${letter}$?`, units[index], units);
  assert.deepEqual(statuses('m58287', of('A', 0) + of('B', 1)), ['confirmed', 'confirmed']);
  assert.deepEqual(statuses('m58287', of('A', 1) + of('B', 0)), ['key-differs', 'key-differs']);
  const unit = 'fs-id1168057715927(a)';
  assert.equal(covered('m58287', unit, of('A', 0) + of('B', 1)), 'rendered');
  assert.match(cover('m58287', unit, of('A', 0)).detail, /the unit of B/);
});

test('Conceptual Question 3.21: "how many times higher" asks the multiple in "y′ = −6y"', pinned, () => {
  const fall = 'The severity of a fall depends on your speed when you strike the ground. All factors but the acceleration from gravity being the same, how many times higher could a safe fall occur on the Moon than on Earth (gravitational acceleration on the Moon is about one-sixth that of the Earth)? Enter how many times higher, as a whole number.';
  assert.deepEqual(statuses('m58286', fillin(fall, '6', 'whole-number')), ['confirmed']);
  assert.deepEqual(statuses('m58286', fillin(fall, '5', 'whole-number')), ['key-differs']);
  assert.equal(covered('m58286', 'fs-id1168328296713', fillin(fall, '6', 'whole-number')), 'rendered');
});

test('3.67: of ten signed answers, the one cut is the one reported, though (a)\'s velocity is (b)\'s displacement', pinned, () => {
  const rock = [['0.500', '-8.23', '-18.9'], ['1.00', '-18.9', '-23.8'], ['1.50', '-32.0', '-28.7'], ['2.00', '-47.6', '-33.6'], ['2.50', '-65.6', '-38.5']];
  const items = rock.flatMap(([time, ...values], index) => values.map((answer, at) => ({
    name: `${'abcde'[index]}${at}`,
    text: fillin(`Calculate the displacement and velocity at a time of ${time} s for a rock thrown straight down with an initial velocity of 14.0 m/s from the Verrazano Narrows Bridge in New York City. The roadway of this bridge is 70.0 m above the water. Use $g$ = 9.80 m/s². Enter the ${at ? 'velocity in meters per second' : 'displacement in meters'}, with upward as the positive direction.`, answer, F3),
  })));
  const page = (cut) => items.filter(({ name }) => name !== cut).map(({ text }) => text).join('');
  assert.ok(statuses('m58286', page(null)).every((status) => status === 'confirmed'));
  const lacking = (cut) => 'abcde'.split('').filter((part) => covered('m58286', `fs-id1168328277363(${part})`, page(cut)) !== 'rendered');
  assert.deepEqual(lacking(null), []);
  assert.deepEqual(lacking('a1'), ['a']);
  assert.deepEqual(lacking('b0'), ['b']);
});

/* ---- round 2, judged as the page is ---------------------------------------- */

const root = new URL('../../', import.meta.url).pathname;
const DIRECTORY = 'content/physical-sciences/physics-1/03-motion-along-a-straight-line';
const NAMES = ['01-position-displacement-and-average-velocity', '02-instantaneous-velocity-and-speed', '03-average-and-instantaneous-acceleration', '04-motion-with-constant-acceleration', '05-free-fall', '06-finding-velocity-and-displacement-from-acceleration'];
/** The keys gate's failures on a fragment read as Section 3.n's page, one line each; `filed` false: with no deviation. */
const failures = (n, markdown, { filed = false } = {}) => {
  const moduleId = `m${58281 + n}`;
  const section = { book: 'physics-1', localPath: `${DIRECTORY}/${NAMES[n - 1]}.md`, sourceSection: `3.${n}`, moduleId };
  const state = gateState(root, filed ? DISCLOSED_DEVIATIONS : []);
  judgeSectionPage(state, section, markdown, moduleXml(moduleId));
  return state.failures.map(({ detail }) => detail.split('\n')[0]).filter((detail) => !/footer lacks/.test(detail));
};
const pageOf = (n) => readFileSync(path.join(root, DIRECTORY, `${NAMES[n - 1]}.md`), 'utf8');

test('3.25(a): position vectors the stem does not name are asked by its times, in its order', pinned, () => {
  const car = 'A car is 2.0 km west of a traffic light at $t = 0$ and 5.0 km east of the light at $t$ = 6.0 min. Assume the origin of the coordinate system is the light and the positive $x$ direction is eastward. What are the car’s position vectors at these two times?';
  const at = (time, x) => fillin(`${car} Enter the position at ${time} as a vector, in kilometers.`, S`\langle ${x},0\rangle`, F2);
  assert.deepEqual(failures(1, at('$t = 0$', '-2.0') + at('$t$ = 6.0 min', '5.0')), []);
  const swapped = failures(1, at('$t = 0$', '5.0') + at('$t$ = 6.0 min', '-2.0'));
  assert.equal(swapped.length, 2);
  assert.match(swapped[0], /prints −2\.0 for its x-component, where the key has 5\.0 in x_1/);
  assert.equal(failures(1, at('$t$ = 3.0 min', '-2.0')).length, 1, 'a time the stem does not give asks neither');
});

test('a Source note inside a model answer is the page\'s own, and the source\'s sentence beside it is whole', pinned, () => {
  const trip = 'If you divide the total distance traveled on a car trip (as determined by the odometer) by the elapsed time of the trip, are you calculating average speed or magnitude of average velocity? Under what circumstances are these two quantities the same?';
  const note = '\n\n*Source note:* this takes the trip to be along a straight road; on a road that curves, the distance traveled is greater than the magnitude of the displacement\neven with no reversal.';
  const answer = 'Average speed. They are the same if the car doesn’t reverse direction.';
  assert.deepEqual(failures(2, selfcheck(trip, answer + note)), []);
  for (const cut of [' direction', ' the same', 'Average speed. ']) {
    const [failure] = failures(2, selfcheck(trip, answer.replace(cut, '') + note));
    assert.match(failure ?? '', /read without its Source note, does not carry every word|of the model answer's words/, cut);
  }
  assert.match(failures(2, selfcheck(trip, `${answer} ${note.replace(/\s*\*Source note:\*/, '')}`))[0], /of the model answer's words/, 'the same words with no label are a model answer');
});

test('"Give an example in which …" takes the sample form, and its sample is the source\'s', pinned, () => {
  const ask = 'Give an example in which velocity is zero yet acceleration is not.';
  const opening = 'A good answer describes a motion, names the instant at which its velocity is zero, and says that its acceleration at that instant is not zero. Sample answer: ';
  assert.deepEqual(failures(3, selfcheck(ask, `${opening}A ball is thrown into the air and its velocity is zero at the apex of the throw, but acceleration is not zero.`)), []);
  assert.match(failures(3, selfcheck(ask, `${opening}A car stops at a light and its brakes hold it still.`))[0], /does not carry the example/);
  // Conceptual Question 3.17, "State two scenarios …": the source's two carried whole pass, one of them does not.
  const two = 'State two scenarios of the kinematics of a single object where three known quantities require two kinematic equations to solve for the unknowns.';
  const first = 'A good answer names three known quantities and two unknown ones in each scenario. Sample answer: If the acceleration, time, and displacement are the knowns, and the initial and final velocities are the unknowns, then two kinematic equations must be solved simultaneously.';
  assert.deepEqual(failures(4, selfcheck(two, `${first} Also if the final velocity, time, and displacement are the knowns then two kinematic equations must be solved for the initial velocity and acceleration.`)), []);
  assert.equal(failures(4, selfcheck(two, first)).length, 1);
});

test('Check Your Understanding 3.2(a): a function printed with its unit is the function, its unit the closing\'s', pinned, () => {
  const velocity = (answer) => fillin(S`The position of an object as a function of time is $x(t) = (-3\ \text{m/s}^2)t^2$. What is the velocity of the object as a function of time? Enter the velocity $v(t)$ in m/s, as an expression in $t$.`, answer);
  assert.deepEqual(failures(2, velocity('-6t')), []);
  for (const wrong of ['6t', '-6', '-5t', '-6t^{2}']) assert.equal(failures(2, velocity(wrong)).length, 1, wrong);
});

test('Conceptual Question 3.15: with both questions on both items, the nth choice is held to the nth reply', pinned, () => {
  const sign = (which, answer) => choice(`Plus and minus signs are used in one-dimensional motion to indicate direction. What is the sign of an acceleration that reduces the magnitude of a negative velocity? Of a positive velocity? Choose the sign for the ${which} velocity.`, answer, ['plus', 'minus']);
  assert.deepEqual(failures(3, sign('negative', 'plus') + sign('positive', 'minus')), []);
  assert.equal(failures(3, sign('negative', 'minus') + sign('positive', 'plus')).length, 2);
  assert.match(failures(3, sign('negative', 'plus'))[0], /names more than one of the options/, 'one item for two replies is held to neither');
});

test('3.69(a): a minus the source sets as text is its number\'s sign', pinned, () => {
  const helicopter = 'A rescue helicopter is hovering over a person whose boat has sunk. One of the rescuers throws a life preserver straight down to the victim with an initial velocity of 1.40 m/s and observes that it takes 1.8 s to reach the water. List the knowns in this problem.';
  const knowns = (a) => selfcheck(helicopter, `Knowns: $a$ = ${a} m/s², $v_0$ = −1.4 m/s, $t$ = 1.8 s, $y_0$ = 0 m.`);
  assert.deepEqual(failures(5, knowns('−9.8')), []);
  assert.match(failures(5, knowns('9.8'))[0], /"−9\.8" → "9\.8"/);
});

test('Conceptual Question 3.21: a derivation in symbols is read by its characters, and a changed step is named', pinned, () => {
  const fall = 'The severity of a fall depends on your speed when you strike the ground. All factors but the acceleration from gravity being the same, how many times higher could a safe fall occur on the Moon than on Earth (gravitational acceleration on the Moon is about one-sixth that of the Earth)? Show how the answer follows from the equations of free fall.';
  const steps = (last, middle = "t' = 6t") => selfcheck(fall, S`Earth $v = v_0 - gt = -gt$; Moon $v' = -\frac{g}{6}t'$; $v = v'$, $-gt = -\frac{g}{6}t'$, $${middle}$; Earth $y = -\frac{1}{2}gt^2$; Moon $y' = -\frac{1}{2}\frac{g}{6}(6t)^2 = -\frac{1}{2}g6t^2 = -6(\frac{1}{2}gt^2) = ${last}$.`);
  assert.deepEqual(failures(5, steps('-6y')), [], 'as printed');
  assert.match(failures(5, steps('6y'))[0], /"−6y" → "6y"/);
  assert.match(failures(5, steps('-6y', "t' = 5t"))[0], /6t.* → .*5t/);
  assert.deepEqual(failures(5, steps('6y'), { filed: true }), [], 'erratum 5537');
  assert.match(failures(5, selfcheck(fall, S`Earth $v = -gt$; Moon $v' = -\frac{g}{6}t'$; so $y' = 6y$.`))[0], /of the model answer's words/, 'a derivation cut short is not one with a changed step');
});

test('3.69(b): the size of a printed coordinate carries it where the source prints that size too', pinned, () => {
  const height = (answer) => fillin('A rescue helicopter is hovering over a person whose boat has sunk. One of the rescuers throws a life preserver straight down to the victim with an initial velocity of 1.40 m/s and observes that it takes 1.8 s to reach the water. How high above the water was the preserver released? Use $g$ = 9.80 m/s². Enter the height in meters.', answer, F2);
  const unit = 'fs-id1168328204005(b)';
  assert.equal(covered('m58286', unit, height('18')), 'rendered');
  for (const other of ['1.8', '16']) assert.equal(covered('m58286', unit, height(other)), 'missing', other);
});

test('3.71(b): the time to the board is working, and the time in the air is still owed', pinned, () => {
  const diver = (answer) => fillin('A diver bounces straight up from a diving board, avoiding the diving board on the way down, and falls feet first into a pool. She starts with a velocity of 4.00 m/s and her takeoff point is 1.80 m above the pool. How long a time are her feet in the air? Use $g$ = 9.80 m/s². Enter the time in seconds.', answer, F3);
  const unit = 'fs-id1168327942440(b)';
  assert.equal(covered('m58286', unit, diver('1.14')), 'rendered');
  assert.equal(covered('m58286', unit, diver('1.14'), { working: [] }), 'missing');
  assert.match(cover('m58286', unit, diver('0.82')).detail, /files "0\.82 s".*the item at line \d+ carries it/);
});

test('3.55(b): a known the page adds to the source\'s list is listed for the reader, or disclosed; and an entry for one part excuses no other', pinned, () => {
  const blood = 'Blood is accelerated from rest to 30.0 cm/s in a distance of 1.80 cm by the left ventricle of the heart.';
  const notes = (markdown, deviations) => {
    const state = gateState(root, deviations);
    judgeSectionPage(state, { book: 'physics-1', localPath: `${DIRECTORY}/${NAMES[3]}.md`, sourceSection: '3.4', moduleId: 'm58285' }, markdown, moduleXml('m58285'));
    return { notes: state.notes.join('\n'), failures: state.failures.filter(({ detail }) => !/footer lacks/.test(detail)) };
  };
  const knowns = (more) => selfcheck(`${blood} List the knowns in this problem.`, `Knowns: $v$ = 30.0 cm/s, $x$ = 1.80 cm${more}.`);
  const added = ', $v_0$ = 0 cm/s, and $x_0$ = 0 cm';
  assert.match(notes(knowns(added), []).notes, /added sentence \(read it against the source\): Knowns: v_0 = 0, x_0 = 0/);
  assert.match(notes(knowns(added), DISCLOSED_DEVIATIONS).notes, /on purpose \(erratum 5539\)/);
  assert.doesNotMatch(notes(knowns(''), []).notes, /added sentence/);
  const time = selfcheck(`${blood} How long does the acceleration take? To solve this part, first identify the unknown, then discuss how you chose the appropriate equation to solve for it. After choosing the equation, show your steps in solving for the unknown, checking your units.`, 'The unknown is a mass, and it is found by weighing the ventricle on a balance.');
  // ((c) has its own entry since round 3, erratum 5541: (b)'s does not excuse it.)
  assert.equal(notes(time, DISCLOSED_DEVIATIONS.filter((entry) => entry.erratum !== 5541)).failures.length, 1);
});

test('the six deviations of the section pages: each entry binds on its page, and without them the changed answers fail', pinned, () => {
  const errata = { 1: [5536], 4: [5538, 5539], 5: [5531, 5537], 6: [5532] };
  for (const [n, numbers] of Object.entries(errata)) {
    const localPath = `${DIRECTORY}/${NAMES[n - 1]}.md`;
    const section = { book: 'physics-1', localPath, sourceSection: `3.${n}`, moduleId: `m${58281 + Number(n)}` };
    const xml = moduleXml(section.moduleId);
    const state = gateState(root, DISCLOSED_DEVIATIONS);
    judgeSectionPage(state, section, pageOf(n), xml);
    const own = DISCLOSED_DEVIATIONS.filter((entry) => entry.page === localPath);
    for (const number of numbers) assert.ok(own.some((entry) => entry.erratum === number), `${localPath}: ${number}`);
    assert.ok(own.every((entry) => state.used.has(entry)), `${localPath}: an entry binds nothing`);
    assert.deepEqual(checkCoveragePage(section, pageOf(n), xml).failures, []);
    const theirs = new Set(own.filter((entry) => numbers.includes(entry.erratum)).map((entry) => entry.exercise));
    assert.deepEqual(state.failures.filter(({ detail }) => [...theirs].some((id) => detail.includes(id))), [], localPath);
  }
  // (5536 and 5539 add words and change none, so a page may pass without them.)
  for (const n of [4, 5, 6]) assert.notDeepEqual(failures(n, pageOf(n)), [], `3.${n} without its entries`);
});

/* ---- round 3: the Chapter Review page, and what the parent had left ---------- */

const REVIEW = `${DIRECTORY}/chapter-review.md`;
const review = (markdown, deviations = []) => {
  const state = gateState(root, deviations);
  judgeSectionPage(state, { book: 'physics-1', localPath: REVIEW, sourceSection: '3.review', sourceChapter: '3', moduleId: 'm58287' }, markdown, moduleXml('m58287'));
  return { state, failures: state.failures.filter(({ detail }) => !/footer lacks/.test(detail)).map(({ detail }) => detail) };
};

test('Additional Problem fs-id1168057455309: the time a closing sets is a condition, and each of two velocities belongs to its own time', pinned, () => {
  const stem = 'An object has an acceleration of +1.2 cm/s². At $t$ = 4.0 s, its velocity is −3.4 cm/s. Determine the object’s velocities at $t$ = 1.0 s and $t$ = 6.0 s.';
  const at = (time, answer) => fillin(`${stem} Enter the velocity at $t$ = ${time} s in cm/s.`, answer, F2);
  assert.deepEqual(review(at('1.0', '-7.0') + at('6.0', '-1.0')).failures, []);
  assert.match(review(at('1.0', '-1.0')).failures[0], /gives as v = −7\.0 cm\/s/, 'the other time’s velocity');
  assert.match(review(at('6.0', '-7.0')).failures[0], /gives as v = −1\.0 cm\/s/);
  assert.equal(review(at('1.0', '-8.2')).failures.length, 1, 'the velocity at t = 0');
});

test('Additional Problems fs-id1168055124296 and fs-id1168055324264: a unit before a full stop is a unit, and two measures of one unit side by side are two', pinned, () => {
  const jumps = 'Compare the time in the air of a basketball player who jumps 1.0 m vertically off the floor with that of a player who jumps 0.3 m vertically. Use $g$ = 9.80 m/s².';
  const air = (height, answer) => fillin(`${jumps} Enter the time in the air of the player who jumps ${height} m, in seconds.`, answer, F2);
  assert.deepEqual(review(air('1.0', '0.90') + air('0.3', '0.49')).failures, []);
  assert.equal(review(air('0.3', '0.30')).failures.length, 1, 'the height');
  assert.equal(review(air('0.3', '0.25')).failures.length, 1, 'the time up alone');
  const unit = (id, markdown) => cover('m58287', id, markdown, { scope: 'chapter' });
  assert.equal(unit('fs-id1168055124296', air('1.0', '0.90') + air('0.3', '0.49')).status, 'rendered');
  assert.equal(unit('fs-id1168055124296', air('1.0', '0.90')).status, 'missing', 'one time of the two');
  const roof = (answer) => fillin('An object is dropped from a roof of a building of height $h$. During the last second of its descent, it drops a distance $h/3$. Calculate the height of the building. Use $g$ = 9.80 m/s². Enter the height in meters.', answer, F3);
  assert.deepEqual(review(roof('146')).failures, []);
  assert.equal(unit('fs-id1168055324264', roof('146')).status, 'rendered');
  for (const wrong of ['144', '148']) assert.equal(review(roof(wrong)).failures.length, 1, wrong);
});

test('Challenge Problem (c): the position the source compares on the way to the time is working', pinned, () => {
  const time = fillin('The position of a particle moving along the $x$-axis varies with time according to $x(t) = 5.0t^2 - 4.0t^3$ m. Find the time at which the position is a maximum. Enter the time in seconds.', '0.83', F2);
  const unit = (working) => cover('m58287', 'fs-id1168055190126(c)', time, { scope: 'chapter', ...(working ? { working } : {}) }).status;
  assert.equal(unit(), 'rendered');
  assert.equal(unit([]), 'missing');
});

test('3.69(b): a height keyed with the sign of the coordinate fails', pinned, () => {
  const height = (answer) => fillin('A rescue helicopter is hovering over a person whose boat has sunk. One of the rescuers throws a life preserver straight down to the victim with an initial velocity of 1.40 m/s and observes that it takes 1.8 s to reach the water. How high above the water was the preserver released? Use $g$ = 9.80 m/s². Enter the height in meters.', answer, F2);
  assert.deepEqual(failures(5, height('18')), []);
  assert.match(failures(5, height('-18'))[0], /a negative number, for what has a size and no sign/);
});

test('round 3’s deviations bind on their pages, and without them the pages fail', pinned, () => {
  const page = readFileSync(path.join(root, REVIEW), 'utf8');
  const own = DISCLOSED_DEVIATIONS.filter((entry) => entry.page === REVIEW);
  assert.deepEqual(own.map((entry) => entry.erratum).sort(), [5533, 5534, 5535]);
  const { state, failures: left } = review(page, DISCLOSED_DEVIATIONS);
  assert.deepEqual(left, []);
  assert.ok(own.every((entry) => state.used.has(entry)));
  assert.equal(review(page).failures.length, 3);
  assert.deepEqual(failures(4, pageOf(4), { filed: true }), []);
  assert.equal(DISCLOSED_DEVIATIONS.find((entry) => entry.erratum === 5541).exercise, 'fs-id1168329462605(c)');
});
