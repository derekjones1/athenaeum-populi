/**
 * What Physics 1's Chapter 9 brought to the two source gates (gate round 1,
 * December 28, 2026), each on the pinned module with the page's own stem.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { keyedUnits, measuredQuantities, owedMeasures, pieceAsked, piecesOfExpression, ratioStated, replyOfThing, unitFor } from '../lib/keyed-units.mjs';
import { judgeKeyedUnit, pageItems } from './verify-source-keys.mjs';
import { LISTED_EXERCISES, checkCoveragePage, coverage, sourceExercises } from './verify-source-coverage.mjs';

const S = String.raw;
const root = new URL('../../', import.meta.url).pathname;
const modules = path.join(root, 'sources/openstax/osbooks-university-physics-bundle/modules');
const pinned = {
  skip: !existsSync(modules) && !process.env.ATHENAEUM_REQUIRE_SOURCES
    && 'run npm run source:fetch -- --bundle university-physics-bundle first (not checked out)',
};
const DIRECTORY = 'content/physical-sciences/physics-1/09-linear-momentum-and-collisions';
const PAGES = {
  '9.2': ['m58319', '02-impulse-and-collisions', 'section'],
  '9.3': ['m58320', '03-conservation-of-linear-momentum', 'section'],
  '9.4': ['m58321', '04-types-of-collisions', 'section'],
  '9.6': ['m58323', '06-center-of-mass', 'section'],
  R: ['m58324', 'chapter-review', 'chapter'],
};
const moduleXml = (id) => readFileSync(path.join(modules, id, 'index.cnxml'), 'utf8');

const F2 = 'sig-figs:2 last-digit:0';
const F3 = 'sig-figs:3 last-digit:0';
const fillin = (question, answer, form = F2) => `{{< fillin question="${question}" answer="${answer}"${form ? ` answerForm="${form}"` : ''} hint="h" >}}\n`;
const choice = (question, answer, options) => `{{< multiplechoice question="${question}" answer="${answer}" hint="h" >}}\n${options.join('\n')}\n{{< /multiplechoice >}}\n`;
const selfcheck = (question, answer, checks) => `{{< selfcheck question="${question}" hint="h" >}}\n${answer}\n===CHECKS===\n${checks.join('\n')}\n{{< /selfcheck >}}\n`;
const judge = (page, markdown) => {
  const [id, name, scope] = PAGES[page];
  const units = keyedUnits(moduleXml(id), { scope });
  return pageItems(markdown).map((item) => judgeKeyedUnit(item, units, { file: `${DIRECTORY}/${name}.md` }));
};
/** Each item's verdict in one word: its status, "uncompared", or "read it" where the gate asks to have it read. */
const statuses = (page, markdown) => judge(page, markdown).map((verdict) => (verdict?.uncompared ? 'uncompared' : verdict?.several ? 'read it' : verdict?.status));
const status = (page, markdown) => statuses(page, markdown)[0];
const cover = (page, unit, markdown, options = {}) => coverage(markdown, sourceExercises(moduleXml(PAGES[page][0]), { scope: PAGES[page][2] }), { keyedOnly: true, ...options }).find((row) => row.id === unit);

const ENTERPRISE = S`The U.S. Air Force uses “$10g$s” (an acceleration equal to $10 \times 9.8$ m/s²) as the maximum acceleration a human can withstand (but only for several seconds) and survive. How much time must the *Enterprise* spend accelerating if the humans on board are to experience an average of at most $10g$s of acceleration? (Assume the inertial dampeners are offline.)`;
test('Check Your Understanding 9.1: the 10g of an acceleration is no mass and no answer, and 7.7 × 10⁵ s = 8.9 d is one time', pinned, () => {
  const unit = 'fs-id1167131330811';
  assert.equal(cover('9.2', unit, fillin(`${ENTERPRISE} Enter the time in seconds.`, S`7.7\times10^{5}`)).status, 'rendered');
  assert.equal(cover('9.2', unit, fillin(`${ENTERPRISE} Enter the time in days.`, '8.9')).status, 'rendered');
  assert.equal(status('9.2', fillin(`${ENTERPRISE} Enter the time in seconds.`, S`7.7\times10^{5}`)), 'confirmed');
  assert.equal(status('9.2', fillin(`${ENTERPRISE} Enter the time in seconds.`, S`7.8\times10^{5}`)), 'key-differs');
  assert.equal(status('9.2', fillin(`${ENTERPRISE} Enter the time in days.`, '9.8')), 'key-differs');
});
test('a mass in grams stays a mass, and an acceleration in g the stem does not give stays owed', () => {
  assert.equal(measuredQuantities('a mass of 10 g')[0].unit, 'g1');
  assert.equal(owedMeasures('the mass is 10 g', 'Find the mass.').length, 1);
  assert.equal(owedMeasures('It moves at an acceleration of 12g for 3.0 s', 'Find the acceleration.').some((entry) => entry.numeral.printed === '12'), true);
});

const PHONE = 'What if we had assumed the phone *did* bounce on impact? Would this have increased the force on the iPhone, decreased it, or made no difference?';
const bounce = (momentum) => S`If the phone bounces up with approximately the same initial speed as its impact speed, the change in momentum of the phone will be $\Delta\vec{\mathbf{p}} = m\Delta\vec{\mathbf{v}} - (-m\Delta\vec{\mathbf{v}}) = ${momentum}$. This is twice the momentum change than when the phone does not bounce, so the impulse-momentum theorem tells us that more force must be applied to the phone.

*Source note:* the source’s answer takes the phone to be in contact with the floor for the same time in both cases.`;
test('Check Your Understanding 9.2: a number closed up to its letter is the source’s, and another number is not', pinned, () => {
  // (A changed number is a swap, which the gate fails without a deviation.)
  const read = (momentum) => { const [verdict] = judge('9.2', selfcheck(PHONE, bounce(momentum), ['more force must be applied to the phone'])); return verdict.swaps?.length ? 'swapped' : verdict.status; };
  assert.equal(read(S`2m\Delta\vec{\mathbf{v}}`), 'verbatim');
  assert.equal(read(S`3m\Delta\vec{\mathbf{v}}`), 'swapped');
  assert.equal(read(S`m\Delta\vec{\mathbf{v}}`), 'swapped');
});

const PUFFER = 'A 4.5 kg puffer fish expands by 40% of its mass by taking in water. When the puffer fish is threatened, it releases the water toward the threat to move quickly forward. What is the ratio of the speed of the puffer fish forward to the speed of the expelled water backwards?';
const FISH = 'Enter the ratio of the speed of the puffer fish to the speed of the expelled water as a single number.';
const WATER = 'Enter the ratio of the speed of the expelled water to the speed of the puffer fish as a single number.';
test('Problem 39: "2:5" is 2/5, in the order the closing asks it', pinned, () => {
  assert.equal(status('9.3', fillin(`${PUFFER} ${FISH}`, '0.40')), 'confirmed');
  for (const key of ['0.67', '0.42', '2.5']) assert.equal(status('9.3', fillin(`${PUFFER} ${FISH}`, key)), 'key-differs', key);
  for (const key of ['0.40', '2.5']) assert.equal(status('9.3', fillin(`${PUFFER} ${WATER}`, key)), 'key-differs', key);
  // No order to read it in, no value.
  assert.equal(ratioStated('2:5', FISH), null);
  assert.equal(ratioStated('at 2:5 it stops', FISH, PUFFER), null);
});

const BUMPER = 'In an elastic collision, a 400-kg bumper car collides directly from behind with a second, identical bumper car that is traveling in the same direction. The initial speed of the leading bumper car is 5.60 m/s and that of the trailing car is 6.00 m/s. Assuming that the mass of the drivers is much, much less than that of the bumper cars, what are their final speeds?';
const car = (which, key) => fillin(`${BUMPER} Enter the final speed of the ${which} bumper car in m/s.`, key, F3);
test('Problem 47: each of two speeds is held to the car the closing names', pinned, () => {
  assert.deepEqual(statuses('9.4', car('leading', '6.00') + car('trailing', '5.60')), ['confirmed', 'confirmed']);
  assert.deepEqual(statuses('9.4', car('leading', '5.60') + car('trailing', '6.00')), ['key-differs', 'key-differs']);
  // A closing that names neither car is still one to read.
  assert.equal(status('9.4', fillin(`${BUMPER} Enter one of the final speeds in m/s.`, '6.00', F3)), 'read it');
});
test('`replyOfThing`: the closing names one of the things and no other, or none is taken', () => {
  const said = 'ball 1: $a$ , ball 2: $b$';
  assert.equal(replyOfThing(said, 'Enter the final velocity of ball 1 as a vector, in m/s.'), '$a$');
  assert.equal(replyOfThing(said, 'Enter the final velocity of ball 2 as a vector, in m/s.'), '$b$');
  assert.equal(replyOfThing(said, 'Enter the velocity of ball 2 relative to ball 1.'), null);
  assert.equal(replyOfThing(said, 'Enter the final velocity.'), null);
  assert.equal(replyOfThing('$x = 3$ , $y = 4$', 'Enter $x$.'), null);
});

const point = (stem, key, letter) => fillin(S`${stem} Enter the center of mass as a point $(x_\text{CM}, y_\text{CM}, z_\text{CM})$, in terms of $${letter}$.`, key, '');
test('Problems 73 and 75: a point with zero coordinates is carried whole by the item keyed with it', pinned, () => {
  const CONE = 'Find the center of mass of a cone of uniform density that has a radius $R$ at the base, height $h$, and mass $M$. Let the origin be at the center of the base of the cone and have $+z$ going through the cone vertex.';
  const PLATE = 'Find the center of mass of a uniform thin semicircular plate of radius $R$. Let the origin be at the center of the semicircle, the plate arc from the $+x$ axis to the $-x$ axis, and the $z$ axis be perpendicular to the plate.';
  for (const [unit, stem, letter, right, wrong] of [
    ['fs-id1167134942005', CONE, 'h', S`\left(0,0,\frac{h}{4}\right)`, S`\left(0,0,\frac{h}{3}\right)`],
    ['fs-id1167134895265', PLATE, 'R', S`\left(0,\frac{4R}{3\pi},0\right)`, S`\left(0,\frac{2R}{\pi},0\right)`],
  ]) {
    assert.equal(cover('9.6', unit, point(stem, right, letter)).status, 'rendered');
    assert.equal(status('9.6', point(stem, right, letter)), 'confirmed');
    assert.equal(status('9.6', point(stem, wrong, letter)), 'key-differs');
  }
  // A point of numbers owes its zero as it did.
  assert.equal(owedMeasures('$( x , y ) = ( 0 , 3.0 \\text{m} )$', 'Find the point.').length, 2);
});

const FALLING = 'Two particles of masses $m_1$ and $m_2$ separated by a horizontal distance $D$ are let go from the same height $h$ at different times. Particle 1 starts at $t = 0$, and particle 2 is let go at $t = T$. Find the vertical position of the center of mass at a time before the first particle strikes the ground. Assume no air resistance.';
test('Problem 65: an expression given piece by piece is compared with the interval the closing names', pinned, () => {
  const piece = (when, key) => status('9.6', fillin(`${FALLING} Enter the vertical position of the center of mass for $${when}$.`, key, ''));
  // The source's own pieces, each under its interval and not under the other's.
  const [early, late] = [S`\frac{h}{2}-\frac{1}{4}gt^{2}`, S`h-\frac{1}{2}gt^{2}-\frac{1}{4}gT^{2}+\frac{1}{2}gtT`];
  assert.equal(piece(S`0 \le t < T`, early), 'confirmed');
  assert.equal(piece(S`t \ge T`, late), 'confirmed');
  assert.equal(piece(S`t \ge T`, early), 'key-differs');
  // The corrected keys differ from the print: a filed deviation answers for each, and is in use.
  assert.equal(piece(S`0 \le t < T`, S`h-\frac{m_1gt^{2}}{2(m_1+m_2)}`), 'key-differs');
  assert.equal(piecesOfExpression('a + b'), null);
  assert.equal(pieceAsked([{ tex: 'a', when: 't < T' }, { tex: 'b', when: 't < T' }], 'for $t < T$'), null);
});

const CIRCLES = S`Two particles of masses $m_1$ and $m_2$ move uniformly in different circles of radii $R_1$ and $R_2$ about the origin in the $x$, $y$-plane. The coordinates of the two particles in meters are given as follows ($z = 0$ for both). Here $t$ is in seconds: $x_1(t) = 4\cos(2t)$, $y_1(t) = 4\sin(2t)$, $x_2(t) = 2\cos\left(3t - \frac{\pi}{2}\right)$, $y_2(t) = 2\sin\left(3t - \frac{\pi}{2}\right)$. Decide if the center of mass moves in a circle by plotting its trajectory.`;
test('Problem 67(c): the reason printed with a "yes" corrected to "no" is owed by no item, once the correction is filed', pinned, () => {
  const unit = 'fs-id1167131507173(c)';
  const ask = (key) => choice(`${CIRCLES} Does the center of mass move in a circle?`, key, ['yes', 'no']);
  const filed = [{ exercise: unit, kind: 'key', key: 'no' }];
  const read = (key, corrected) => { const row = cover('9.6', unit, ask(key), { corrected }); return row.status === 'rendered' && !row.missing?.length; };
  assert.equal(read('no', filed), true);
  assert.equal(read('no', [{ exercise: 'fs-id1167131507173', kind: 'key' }]), true);
  assert.equal(read('no', []), false);
  assert.equal(read('yes', filed), false);
  assert.equal(read('no', [{ exercise: 'fs-id1167131507173(a)', kind: 'key', key: 'no' }]), false);
});

const ELASTIC = S`Derive the equations giving the final speeds for two objects that collide elastically, with the mass of the objects being $m_1$ and $m_2$ and the initial speeds being $v_{1,\text{i}}$ and $v_{2,\text{i}} = 0$ (i.e., second object is initially stationary).`;
const object = (which, key) => fillin(S`${ELASTIC} Enter the final velocity of the ${which} object in terms of $m_1$, $m_2$, and $v_{1,\text{i}}$, with the direction of the first object’s initial motion as the positive direction.`, key, '');
test('Review 98: v_1,f and v_2,f are the first object’s and the second’s', pinned, () => {
  const [first, second] = [S`\frac{m_1-m_2}{m_1+m_2}v_{1,i}`, S`\frac{2m_1}{m_1+m_2}v_{1,i}`];
  assert.deepEqual(statuses('R', object('first', first) + object('second', second)), ['confirmed', 'confirmed']);
  assert.deepEqual(statuses('R', object('first', second) + object('second', first)), ['key-differs', 'key-differs']);
});

const CUE = 'Two billiard balls are at rest and touching each other on a pool table. The cue ball travels at 3.8 m/s along the line of symmetry between these balls and strikes them simultaneously. If the collision is elastic, what is the velocity of the three balls after the collision?';
test('Review 104: the cue ball’s vector, and the other balls’ speed', pinned, () => {
  const cue = (key) => status('R', fillin(`${CUE} Enter the final velocity of the cue ball as a vector, in m/s, with the positive $x$-axis in its initial direction of motion.`, key));
  assert.equal(cue(S`\langle -0.76,0\rangle`), 'confirmed');
  assert.equal(cue(S`\langle 0.76,0\rangle`), 'key-differs');
  const other = (key) => status('R', fillin(`${CUE} Enter the final speed of each of the other two balls in m/s.`, key));
  assert.equal(other('2.6'), 'confirmed');
  assert.equal(other('0.76'), 'key-differs');
});

const balls = (at) => S`Two identical billiard balls collide. The first one is initially traveling at $(2.2\hat{\mathbf{i}} - 0.4\hat{\mathbf{j}})$ m/s and the second one at $(-1.4\hat{\mathbf{i}} + 2.4\hat{\mathbf{j}})$ m/s. Suppose they collide when the center of ball 1 is at the origin and the center of ball 2 is at the point $${at}$ where $R$ is the radius of the balls. What is the final velocity of each ball? Assume that the collision is elastic and that the balls are smooth.`;
const [AT_106, AT_108] = [S`(2R, 0)`, S`\left(\frac{\sqrt{3}R}{2}, \frac{R}{2}\right)`];
const ball = (at, which, key, form = '') => fillin(`${balls(at)} Enter the final velocity of ball ${which} as a vector, in m/s.`, key, form);
const [ONE, TWO] = ['fs-id1167133403316', 'fs-id1167132273346'];
test('Review 106 and 108: each ball has its own vector', pinned, () => {
  assert.deepEqual(statuses('R', ball(AT_106, 1, S`\langle -1.4,-0.4\rangle`) + ball(AT_106, 2, S`\langle 2.2,2.4\rangle`)), ['confirmed', 'confirmed']);
  assert.deepEqual(statuses('R', ball(AT_106, 2, S`\langle -1.4,-0.4\rangle`) + ball(AT_106, 1, S`\langle 2.2,2.4\rangle`)), ['key-differs', 'key-differs']);
  // 108's print is what its items are held to, so the corrected keys need their deviations.
  assert.equal(status('R', ball(AT_108, 1, S`\langle 1.4,-1.7\rangle`)), 'confirmed');
  assert.equal(status('R', ball(AT_108, 1, S`\langle 0.71,-1.3\rangle`)), 'key-differs');
});
test('Review 106 and 108: one text but for a point, told by it in both gates', pinned, () => {
  const units = keyedUnits(moduleXml('m58324'), { scope: 'chapter' });
  const pairs = (at) => unitFor(`${balls(at)} Enter the $x$-component of the final velocity of ball 2 in m/s.`, units, { type: 'fillin' })?.id;
  assert.equal(pairs(AT_106), ONE);
  assert.equal(pairs(AT_108), TWO);
  // (107's point, (0, 2R): 107 has no answer, and its item is not 108's.)
  assert.notEqual(pairs('(0, 2R)'), TWO);
  const first = ball(AT_106, 1, S`\langle -1.4,-0.4\rangle`) + ball(AT_106, 2, S`\langle 2.2,2.4\rangle`);
  const second = ball(AT_108, 1, S`\langle 1.4,-1.7\rangle`) + ball(AT_108, 2, S`\langle -2.8,0.012\rangle`);
  assert.equal(cover('R', ONE, first + second).status, 'rendered');
  assert.equal(cover('R', TWO, first + second).status, 'rendered');
  // One's items stood for the other, and the other was never reported missing.
  // (No item at all is told from an item that leaves a ball out, which has a `detail`.)
  for (const [unit, markdown] of [[TWO, first + first], [ONE, second + second]]) {
    const row = cover('R', unit, markdown);
    assert.deepEqual([row.status, row.detail], ['missing', undefined], unit);
  }
});
test('Review 104, 106 and 108: a ball with no item is missing (gate round 2)', pinned, () => {
  const [one, two] = [ball(AT_106, 1, S`\langle -1.4,-0.4\rangle`), ball(AT_106, 2, S`\langle 2.2,2.4\rangle`)];
  const read = (unit, markdown) => cover('R', unit, markdown);
  assert.equal(read(ONE, one + two).status, 'rendered');
  assert.match(read(ONE, one).detail, /ball 2: \( 2\.2/);
  assert.match(read(ONE, two).detail, /ball 1: - \( 1\.4/);
  // 108 asks ball 2 one component an item, corrected keys and all: whether a key is right is the keys gate's to say.
  const part = (axis, key) => fillin(`${balls(AT_108)} Enter the $${axis}$-component of the final velocity of ball 2 in m/s.`, key);
  const first = ball(AT_108, 1, S`\langle 0.71,-1.3\rangle`);
  assert.equal(read(TWO, first + part('x', '0.088') + part('y', '3.3')).status, 'rendered');
  assert.match(read(TWO, first + part('x', '0.088')).detail, /ball 2/);
  assert.match(read(TWO, part('x', '0.088') + part('y', '3.3')).detail, /ball 1/);
  // A self-check that prints the vector carries it.
  assert.equal(read(ONE, one + selfcheck(`${balls(AT_106)}`, S`ball 1: $-(1.4)\hat{i} - (0.4)\hat{j}$, ball 2: $(2.2)\hat{i} + (2.4)\hat{j}$`, ['ball 2 moves up'])).status, 'rendered');
  const cue = fillin(`${CUE} Enter the final velocity of the cue ball as a vector, in m/s, with the positive $x$-axis in its initial direction of motion.`, S`\langle -0.76,0\rangle`);
  const others = fillin(`${CUE} Enter the final speed of each of the other two balls in m/s.`, '2.6') + fillin(`${CUE} Enter the angle in degrees at which each of the other two balls moves after the collision, measured from the initial direction of the cue ball.`, '30', 'decimal');
  assert.equal(read('fs-id1167133829088', cue + others).status, 'rendered');
  assert.match(read('fs-id1167133829088', others).detail, /cue ball/);
});

test('Review 114 (d): a part the source’s answer letters no reply for is omitted by a listed decision, and a keyed part is not (gate round 4)', pinned, () => {
  const JUMP = 'fs-id1167132278372';
  const section = { book: 'physics-1', localPath: `${DIRECTORY}/chapter-review.md`, moduleId: 'm58324', sourceSection: 'Chapter 9 Review', sourceChapter: '9' };
  const entry = LISTED_EXERCISES.find((one) => one.exercise === JUMP);
  const run = (listings, xml = moduleXml('m58324')) => {
    const { results, failures } = checkCoveragePage(section, 'No items.\n', xml, { listings });
    return { d: results.find((row) => row.id === `${JUMP}(d)`)?.status, c: results.find((row) => row.id === `${JUMP}(c)`)?.status, said: failures.map(({ detail }) => detail).filter((detail) => /LISTED_EXERCISES/.test(detail)) };
  };
  assert.deepEqual(run([entry]), { d: 'listed', c: 'missing', said: [] });
  assert.equal(run([]).d, 'missing', 'the part the page forgot still fails');
  // The entry may not excuse a part the source answers.
  const wrong = run([{ ...entry, parts: ['(c)'] }]);
  assert.match(wrong.said.join(), /omits fs-id1167132278372\(c\), which the source’s own answer letters/);
});
