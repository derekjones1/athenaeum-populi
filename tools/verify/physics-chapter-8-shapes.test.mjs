/**
 * What Physics 1's Chapter 8 brought to the two source gates (gate round 2,
 * December 27, 2026), each on the pinned module with the page's own stem.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { saysNone, differenceSides, differenceStated, keyedUnits, multipleStated, partAsked, rangeEndAsked, repeatedQuestions } from '../lib/keyed-units.mjs';
import { DISCLOSED_DEVIATIONS, judgeKeyedUnit, pageItems } from './verify-source-keys.mjs';
import { coverage, sourceExercises } from './verify-source-coverage.mjs';

const S = String.raw;
const root = new URL('../../', import.meta.url).pathname;
const modules = path.join(root, 'sources/openstax/osbooks-university-physics-bundle/modules');
const pinned = {
  skip: !existsSync(modules) && !process.env.ATHENAEUM_REQUIRE_SOURCES
    && 'run npm run source:fetch -- --bundle university-physics-bundle first (not checked out)',
};
const DIRECTORY = 'content/physical-sciences/physics-1/08-potential-energy-and-conservation-of-energy';
const PAGES = {
  '8.1': ['m58312', '01-potential-energy-of-a-system', 'section'],
  '8.2': ['m58313', '02-conservative-and-non-conservative-forces', 'section'],
  '8.3': ['m58314', '03-conservation-of-energy', 'section'],
  '8.4': ['m58315', '04-potential-energy-diagrams-and-stability', 'section'],
  '8.5': ['m58661', '05-sources-of-energy', 'section'],
  R: ['m58661', 'chapter-review', 'chapter'],
};
const moduleXml = (id) => readFileSync(path.join(modules, id, 'index.cnxml'), 'utf8');

const F2 = 'sig-figs:2 last-digit:0';
const fillin = (question, answer, form = F2) => `{{< fillin question="${question}" answer="${answer}"${form ? ` answerForm="${form}"` : ''} hint="h" >}}\n`;
const choice = (question, answer, options) => `{{< multiplechoice question="${question}" answer="${answer}" hint="h" >}}\n${options.join('\n')}\n{{< /multiplechoice >}}\n`;
const selfcheck = (question, answer, checks) => `{{< selfcheck question="${question}" hint="h" >}}\n${answer}\n===CHECKS===\n${checks.join('\n')}\n{{< /selfcheck >}}\n`;
const judge = (page, markdown) => {
  const [id, name, scope] = PAGES[page];
  const units = keyedUnits(moduleXml(id), { scope });
  return pageItems(markdown).map((item) => judgeKeyedUnit(item, units, { file: `${DIRECTORY}/${name}.md` }));
};
/** Each item's verdict: `[status, unit]`, or null where it pairs with none. */
const read = (page, markdown) => judge(page, markdown).map((verdict) => (verdict ? [verdict.uncompared ? 'uncompared' : verdict.status, verdict.exercise.id] : null));
/** …in the source's order (`pageItems` lists the choices before the fill-ins). */
const readInOrder = (page, markdown) => read(page, markdown).sort(([, one], [, other]) => (one < other ? -1 : 1));
const cover = (page, unit, markdown) => coverage(markdown, sourceExercises(moduleXml(PAGES[page][0]), { scope: PAGES[page][2] }), { keyedOnly: true }).find((row) => row.id === unit);

const ATOMS = 'The potential energy function for either one of the two atoms in a diatomic molecule is often approximated by $U(x) = a/x^{12} - b/x^6$ where $x$ is the distance between the atoms.';
const SEPARATION = S`At what distance of separation does the potential energy have a local minimum (not at $x = \infty$)?`;
const POSITIVE = 'Take $a$ and $b$ to be positive.';
const ATOM = 'fs-id1165035907249';
const [atomA, atomB, atomC] = [
  fillin(`${ATOMS} ${SEPARATION} ${POSITIVE} Enter the distance in terms of $a$ and $b$.`, S`\left(\frac{2a}{b}\right)^{1/6}`, ''),
  fillin(`${ATOMS} ${SEPARATION} What is the force on an atom at this separation? ${POSITIVE} Enter the force in newtons.`, '0', 'whole-number'),
  fillin(`${ATOMS} How does the force vary with the separation distance? ${POSITIVE} Enter the force $F(x)$ in terms of $a$, $b$, and $x$.`, S`\frac{12a}{x^{13}}-\frac{6b}{x^{7}}`, ''),
];
test('Problem 27(b): a stem that prints (a)’s question whole and then its own is (b)’s, in both gates', pinned, () => {
  assert.deepEqual(read('8.2', atomA + atomB).map(([, unit]) => unit), [`${ATOM}(a)`, `${ATOM}(b)`]);
  for (const part of ['a', 'b', 'c']) assert.equal(cover('8.2', `${ATOM}(${part})`, atomA + atomB + atomC).status, 'rendered', part);
  // Without its own item (b) is missing: (a)'s item is no item of it.
  assert.notEqual(cover('8.2', `${ATOM}(b)`, atomA + atomC).status, 'rendered');
  // …and (b)'s item is none of (a)'s.
  assert.notEqual(cover('8.2', `${ATOM}(a)`, atomB + atomC).status, 'rendered');
});

test('the part an item asks is its last question; an item that asks the first of them stays', () => {
  const unit = (id, partText) => ({ id, group: 'g', partText });
  const parts = [unit('a', 'How far does the block slide along the ramp?'), unit('b', 'What is the speed of the block at the bottom?')];
  assert.equal(partAsked('A block slides. How far does the block slide along the ramp? What is the speed of the block at the bottom? Enter it.', parts)?.id, 'b');
  assert.equal(partAsked('A block slides. How far does the block slide along the ramp? Enter it.', parts), null);
  assert.equal(partAsked('A block slides. Find its mass.', parts), null);
});

test('Problem 27(c): "∼ x⁶" is held to the power of the letter', pinned, () => {
  const ask = (key) => read('8.2', fillin(`${ATOMS} How does the force vary with the separation distance? ${POSITIVE} Enter the force $F(x)$ in terms of $a$, $b$, and $x$.`, key, ''));
  assert.deepEqual(ask('x^{6}'), [['confirmed', `${ATOM}(c)`]]);
  assert.deepEqual(ask('4ax^{6}'), [['confirmed', `${ATOM}(c)`]]);
  // The page's key is the force itself, a correction with its deviation.
  assert.deepEqual(ask(S`\frac{12a}{x^{13}}-\frac{6b}{x^{7}}`), [['key-differs', `${ATOM}(c)`]]);
  assert.deepEqual(ask('4ax^{7}'), [['key-differs', `${ATOM}(c)`]]);
  assert.deepEqual(ask('4a'), [['key-differs', `${ATOM}(c)`]]);
  assert.ok(DISCLOSED_DEVIATIONS.some((entry) => entry.exercise === `${ATOM}(c)` && entry.erratum === 6557));
});

const PARTICLE = 'A 4.0-kg particle moving along the $x$-axis is acted upon by the force whose functional form appears in the figure above.';
const DASHED = '(The dashed lines show that the force stays constant beyond the part drawn.)';
const SPEEDS = `${PARTICLE} The velocity of the particle at $x = 0$ is $v$ = 6.0 m/s. Find the particle’s speed at $x$ = 2.0 m, 4.0 m, and 10.0 m. ${DASHED}`;
const GRAPH = 'fs-id1165037089798';
const speed = (at, key) => fillin(`${SPEEDS} Enter the speed at $x$ = ${at} m, in m/s.`, key);
const turns = (key, given = 'The velocity of the particle at $x = 0$ is $v$ = 6.0 m/s. ', condition = '') => choice(`${PARTICLE} ${DASHED} ${given}Does the particle turn around at some point and head back toward the origin${condition}?`, key, ['yes', 'no']);
const IF_SLOW = ' if $v$ = 2.0 m/s at $x = 0$';
test('Problem 49: letters inside a stem’s math part it, and each item is held to its own part', pinned, () => {
  const page = speed('2.0', '5.6') + speed('4.0', '5.2') + speed('10.0', '6.4') + turns('no') + turns('yes', '', IF_SLOW);
  assert.deepEqual(readInOrder('8.4', page), ['a', 'b', 'c', 'd', 'e'].map((part) => ['confirmed', `${GRAPH}(${part})`]));
  for (const part of ['a', 'b', 'c', 'd', 'e']) assert.equal(cover('8.4', `${GRAPH}(${part})`, page).status, 'rendered', part);
  assert.deepEqual(readInOrder('8.4', speed('2.0', '6.4') + speed('4.0', '5.6') + turns('yes') + turns('no', '', IF_SLOW)),
    ['a', 'b', 'd', 'e'].map((part) => ['key-differs', `${GRAPH}(${part})`]));
  // The condition as the stem's own given, 2.0 m/s for 6.0 m/s, is (e)'s too.
  assert.deepEqual(read('8.4', turns('yes', 'The velocity of the particle at $x$ = 0 is $v$ = 2.0 m/s. ')), [['confirmed', `${GRAPH}(e)`]]);
  // Without its item a part is missing.
  assert.notEqual(cover('8.4', `${GRAPH}(b)`, speed('2.0', '5.6') + speed('10.0', '6.4')).status, 'rendered');
});

test('"Repeat part (d) if …" repeats that part alone', () => {
  const parts = [{ label: 'a', text: 'What is its speed?' }, { label: 'b', text: 'Does it turn around?' }, { label: 'c', text: 'Repeat part (b) if v = 2.0 m/s.' }];
  assert.deepEqual(repeatedQuestions(parts), [{}, { repeatedUnder: ['if v = 2.0 m/s'] }, { repeats: { condition: 'if v = 2.0 m/s', asks: ['Does it turn around?'] } }]);
});

const WELL = 'Repeat the example above when the particle’s mechanical energy is +0.25 J. (The potential energy in the example above is $U(x) = 2(x^4 - x^2)$.)';
const CONFINED = 'fs-id1165037217195';
const farthest = (key) => fillin(`${WELL} Enter the greatest distance from the origin that the particle reaches, in meters.`, key);
const confined = (key) => choice(`${WELL} Is the particle’s motion confined?`, key, ['yes', 'no']);
const points = (zero, stable) => selfcheck(`${WELL} Are there any equilibrium points, and if so, where are they and are they stable or unstable?`,
  `Same equilibrium points and types as in the example above: the particle has an unstable equilibrium at $x = ${zero}$, and it has stable equilibria at $x$ = −${stable} m and $x$ = +${stable} m.`, ['the particle has an unstable equilibrium', 'it has stable equilibria']);
test('Check Your Understanding 8.10: a lettered answer takes the example’s lettered questions', pinned, () => {
  assert.deepEqual(read('8.4', confined('yes') + farthest('1.1') + points('0', '0.707')), [['confirmed', `${CONFINED}(a)`], ['figures', `${CONFINED}(a)`], ['reworded', `${CONFINED}(b)`]]);
  assert.deepEqual(read('8.4', confined('no') + farthest('0.92') + farthest('-1.1') + points('0', '0.92')).map(([status]) => status), ['key-differs', 'key-differs', 'key-differs', 'reworded']);
  assert.deepEqual(read('8.4', points('0', '0.38') + points('0', '1.41')).map(([status]) => status), ['reworded', 'diverges'], 'a number the example’s Solution prints nowhere');
  for (const part of ['a', 'b']) assert.equal(cover('8.4', `${CONFINED}(${part})`, confined('yes') + farthest('1.1') + points('0', '0.707')).status, 'rendered', part);
  assert.notEqual(cover('8.4', `${CONFINED}(b)`, confined('yes') + farthest('1.1')).status, 'rendered');
  assert.equal(rangeEndAsked(S`motion confined to $-1.055 \text{m} \le x \le 1.055 \text{m}$`, 'Enter the greatest speed, in m/s.'), null, 'another closing');
});

const ENERGIES = 'In the example above, what are the potential energies of the particle at $x$ = 1 m and $x$ = 2 m with respect to zero at $x$ = 1.5 m? (The force on the particle in the example above is $F = -ax^2$, with $a$ = 3 N/m².)';
const DIFFERENCE = 'fs-id1165035695796';
const energy = (at, key) => fillin(`${ENERGIES} Enter the potential energy at $x$ = ${at} m, in joules.`, key);
const verify = (model) => selfcheck(`${ENERGIES} Verify that the difference of potential energy is still 7 J.`, model, ['the difference is 7.0 J']);
test('Check Your Understanding 8.1: a difference states its two values', pinned, () => {
  assert.deepEqual(read('8.1', energy('1', '-2.4') + energy('2', '4.6')), [['figures', DIFFERENCE], ['figures', DIFFERENCE]]);
  for (const [at, key] of [['1', '2.4'], ['2', '-4.6'], ['1', '7.0'], ['2', '7.0'], ['1', '4.6'], ['2', '-2.4']]) assert.deepEqual(read('8.1', energy(at, key)), [['key-differs', DIFFERENCE]], `${key} at ${at}`);
  assert.deepEqual(read('8.1', verify(S`$(4.6\ \text{J}) - (-2.4\ \text{J}) = 7.0\ \text{J}$`)), [['reworded', DIFFERENCE]]);
  for (const wrong of [S`$(4.6\ \text{J}) - (-2.4\ \text{J}) = 6.0\ \text{J}$`, S`$(4.6\ \text{J}) - (2.4\ \text{J}) = 7.0\ \text{J}$`, S`$(5.6\ \text{J}) - (-1.4\ \text{J}) = 7.0\ \text{J}$`]) assert.deepEqual(read('8.1', verify(wrong)), [['diverges', DIFFERENCE]], wrong);
  assert.equal(cover('8.1', DIFFERENCE, energy('1', '-2.4') + energy('2', '4.6')).status, 'rendered');
  assert.notEqual(cover('8.1', DIFFERENCE, energy('2', '4.6')).status, 'rendered');
});

test('a difference is two values only where the stem asks for more than one', () => {
  const said = '$( 4.63 \\text{J} ) - ( -2.38 \\text{J} ) = 7.00 \\text{J}$';
  assert.equal(differenceStated(said, 'What is the change in the energy?'), null);
  assert.deepEqual(differenceStated(said, 'What are the energies?').values.map(({ numeral }) => numeral.printed), ['−2.38', '4.63']);
  assert.equal(differenceSides('$( 4.63 \\text{J} ) + ( -2.38 \\text{J} ) = 2.25 \\text{J}$'), null);
});

const SPRING = 'Find $x(t)$ for the mass-spring system in the example above if the particle starts from $x_0 = 0$ at $t = 0$.';
const POSITIVE_WAY = ' Take the particle to move in the positive direction at $t = 0$.';
const position = (key, way = POSITIVE_WAY) => fillin(`${SPRING}${way} Enter the position $x(t)$ as an expression in $t$, $E$, $k$, and $m$.`, key, '');
const velocity = (key, way = POSITIVE_WAY) => fillin(`${SPRING} What is the particle’s initial velocity?${way} Enter the initial velocity in terms of $E$ and $m$.`, key, '');
test('Check Your Understanding 8.11: a printed ± is the plus branch where the stem says which way', pinned, () => {
  const statuses = (markdown) => read('8.4', markdown).map(([status]) => status);
  const [x, v] = [S`\sqrt{\frac{2E}{k}}\sin\left(\sqrt{\frac{k}{m}}t\right)`, S`\sqrt{\frac{2E}{m}}`];
  assert.deepEqual(statuses(position(x) + velocity(v)), ['confirmed', 'confirmed']);
  assert.deepEqual(statuses(position(x.replace(S`\sin`, S`\cos`)) + velocity(S`\sqrt{\frac{2E}{k}}`) + position(`-${x}`) + velocity(`-${v}`)), Array(4).fill('key-differs'));
  assert.deepEqual(statuses(position(x, '') + velocity(v, '')), ['key-differs', 'key-differs']);
});

test('Problem 45: the axis an expression is told with is no part of it', pinned, () => {
  const wall = (key) => read('8.4', fillin('A mysterious constant force of 10 N acts horizontally on everything. The direction of the force is found to be always pointed toward a wall in a big hall. Find the potential energy of a particle due to this force when it is at a distance $x$ from the wall, assuming the potential energy at the wall to be zero. Enter the potential energy $U(x)$ in joules, as an expression in $x$, with $x$ in meters.', key, ''));
  assert.deepEqual(wall('10x'), [['confirmed', 'fs-id1165037161695']]);
  assert.deepEqual(wall('-10x'), [['key-differs', 'fs-id1165037161695']]);
});

test('Review Problem 85(a): an energy printed in N·m', pinned, () => {
  const lost = (key) => read('R', fillin('A 300 g hockey puck is shot across an ice-covered pond. Before the hockey puck was hit, the puck was at rest. After the hit, the puck has a speed of 40 m/s. The puck comes to rest after going a distance of 30 m. The energy of the puck changes over time. Give the numerical values of any work or energy involved. Enter the energy the puck loses, in joules.', key));
  assert.deepEqual(lost('240'), [['confirmed', 'fs-id1165036770551(a)']]);
  assert.deepEqual(lost('480'), [['key-differs', 'fs-id1165036770551(a)']]);
});

test('Conceptual Question 17: the multiple is the one of the thing the closing names', pinned, () => {
  const height = (key) => read('8.3', fillin('Neglecting air resistance, how much would I have to raise the vertical height if I wanted to double the impact speed of a falling object? Enter the new height as a multiple of the original height.', key, 'whole-number'));
  assert.deepEqual(height('4'), [['confirmed', 'fs-id1165037058344']]);
  assert.deepEqual(height('2'), [['key-differs', 'fs-id1165037058344']]);
  const said = 'Four times the original height would double the impact speed.';
  assert.equal(multipleStated(said, 'Enter the new speed as a multiple of the original speed.'), null);
  assert.equal(multipleStated(said, 'Enter the new height in meters.'), null);
});

test('Problem 65(a): an answer that opens "Zero" is zero', pinned, () => {
  const lowest = (key, form) => read('8.5', fillin('A block of mass 200 g is attached at the end of a massless spring at equilibrium length of spring constant 50 N/m. The other end of the spring is attached to the ceiling and the mass is released at a height considered to be where the gravitational potential energy is zero. What is the net potential energy of the block at the instant the block is at the lowest point? Enter the net potential energy in joules.', key, form));
  assert.deepEqual(lowest('0', 'whole-number'), [['confirmed', 'fs-id1165038384337(a)']]);
  assert.deepEqual(lowest('-0.15', F2), [['key-differs', 'fs-id1165038384337(a)']]);
  // …of whatever the closing asks, and only where the word stands for the answer.
  assert.equal(saysNone('Zero, since nothing moves', 'Enter the speed in m/s.'), true);
  assert.equal(saysNone('Zero-point motion remains', 'Enter the speed in m/s.'), false);
});

test('8.2 Conceptual Question 7 and 8.3’s special case: a model answer completed or corrected binds to its erratum, once', pinned, () => {
  const line = (unit) => DISCLOSED_DEVIATIONS.filter((entry) => entry.exercise === unit).map((entry) => [entry.kind, entry.erratum, entry.page]);
  assert.deepEqual(line('fs-id1165039277023'), [['solution', 6560, `${DIRECTORY}/${PAGES['8.2'][1]}.md`]]);
  assert.deepEqual(line('fs-id1165037215522'), [['solution', 6561, `${DIRECTORY}/${PAGES['8.3'][1]}.md`]]);
  // The units are the two exercises, by their stems.
  const stem = (page, unit) => keyedUnits(moduleXml(PAGES[page][0]), { scope: 'section' }).find((entry) => entry.id === unit)?.stem;
  assert.match(stem('8.2', 'fs-id1165039277023'), /physical meaning of a non-conservative force/);
  assert.match(stem('8.3', 'fs-id1165037215522'), /special case of the work-energy theorem/);
});
