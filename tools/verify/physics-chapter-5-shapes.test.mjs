/**
 * What Physics 1's Chapter 5 brought to the two source gates (gate round 1,
 * December 27, 2026), each on the pinned module with the page's own stem: the
 * keys the page corrects, with and without their DISCLOSED_DEVIATIONS entry;
 * the working values no item asks; a key finer than a print that ends in
 * zeros; an answer of one image per part; a part whose item restates its
 * sibling's given; and an answer that is "see" and a link. Gate round 2 added
 * the Chapter Review's corrected keys, a Source note that says the answer was
 * added to, a value the sibling's self-check prints, and a ranking in letters.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { keyedUnits, owedMeasures } from '../lib/keyed-units.mjs';
import { stemOf } from '../lib/media-stem.mjs';
import { DISCLOSED_DEVIATIONS, gateState, judgeKeyedUnit, judgeSectionPage, pageItems, staleDeviations } from './verify-source-keys.mjs';
import { WORKING_VALUES, coverage, sourceExercises } from './verify-source-coverage.mjs';

const S = String.raw;
const root = new URL('../../', import.meta.url).pathname;
const modules = path.join(root, 'sources/openstax/osbooks-university-physics-bundle/modules');
const pinned = {
  skip: !existsSync(modules) && !process.env.ATHENAEUM_REQUIRE_SOURCES
    && 'run npm run source:fetch -- --bundle university-physics-bundle first (not checked out)',
};
const moduleXml = (id) => readFileSync(path.join(modules, id, 'index.cnxml'), 'utf8');
const DIRECTORY = 'content/physical-sciences/physics-1/05-newtons-laws-of-motion';
const NAMES = { m58297: '03-newtons-second-law', m58298: '04-mass-and-weight', m58299: '05-newtons-third-law', m58300: '06-common-forces', m58301: '07-drawing-free-body-diagrams' };
const fileOf = (id) => `${DIRECTORY}/${NAMES[id]}.md`;

const F2 = 'sig-figs:2 last-digit:0';
const F3 = 'sig-figs:3 last-digit:0';
const F4 = 'sig-figs:4 last-digit:0';
const fillin = (question, answer, form = '') => `{{< fillin question="${question}" answer="${answer}" answerForm="${form}" hint="h" >}}\n`;
const selfcheck = (question, model) => `{{< selfcheck question="${question}" hint="h" >}}\n${model}\n{{< /selfcheck >}}\n`;
const keys = (id, markdown) => {
  const units = keyedUnits(moduleXml(id), { scope: 'section' });
  return pageItems(markdown).map((item) => judgeKeyedUnit(item, units, { file: fileOf(id) }));
};
const statuses = (...args) => keys(...args).map((verdict) => verdict?.status ?? null);
const cover = (id, unit, markdown, options = {}) => coverage(markdown, sourceExercises(moduleXml(id), { scope: 'section' }), { keyedOnly: true, ...options }).find((row) => row.id === unit);
/** The keys gate's failures on a fragment judged as its own page, and the entries it used. */
const judged = (id, markdown, deviations = [], review = false) => {
  const state = gateState(root, deviations);
  const where = review ? { localPath: `${DIRECTORY}/chapter-review.md`, sourceSection: '5.review', sourceChapter: '5' } : { localPath: fileOf(id), sourceSection: `5.${Number(id.slice(1)) - 58294}` };
  judgeSectionPage(state, { book: 'physics-1', ...where, moduleId: id }, markdown, moduleXml(id));
  return { used: state.used, failures: state.failures.map(({ detail }) => detail.split('\n')[0]).filter((detail) => !/footer lacks/.test(detail)) };
};

const TUG = 'Two teams of nine members each engage in a tug-of-war, pulling in opposite directions on a horizontal rope. Each of the first team’s members has an average mass of 68 kg and exerts an average force of 1350 N horizontally on the ground as they pull on the rope. Each of the second team’s members has an average mass of 73 kg and exerts an average force of 1365 N horizontally on the ground as they pull on the rope in the opposite direction.';
/* module, exercise, stem, key, form, wrong key */
const CORRECTED = [
  ['m58297', 'fs-id1165039507155', 'Andrea, a 63.0-kg sprinter, starts a race with an acceleration of 4.200 m/s². If the sprinter accelerates at that rate for 20.00 m and then maintains that velocity for the remainder of a 100.00-m dash, what will her time be for the race? Enter the time in seconds.', '9.258', F4, '9.257'],
  ['m58297', 'fs-id1165039466306', 'A car with a mass of 1000.0 kg accelerates from 0 to 90.0 km/h in 10.0 s. The driver applies the brakes when the car is moving at 90.0 km/h, and the car comes to rest after traveling 40.0 m. What is the net force on the car during its acceleration opposite to the motion? Enter the net force in newtons, with the direction of the car’s motion as the positive direction.', '-7810', F3, '7810'],
  ['m58298', 'fs-id1165036750933', 'For the example above, find the acceleration when the farmer’s applied force is 230.0 N. The stone’s weight is 180 N. Use $g$ = 9.80 m/s². Enter the acceleration in m/s².', '2.7', F2, '1.3'],
  ['m58298', 'fs-id1165038385707', 'A baseball catcher is performing a stunt for a television commercial. He will catch a baseball (mass 145 g) dropped from a height of 60.0 m above his glove. His glove stops the ball in 0.0100 s. What is the force exerted by his glove on the ball? Use $g$ = 9.80 m/s². Enter the magnitude of the force in newtons.', '499', F3, '496'],
  ['m58300', 'fs-id1165038204761(a)', `${TUG} What is the magnitude of the acceleration of the two teams, and which team wins? Enter the magnitude of the acceleration in m/s².`, '0.11', F2, '0.12'],
  ['m58300', 'fs-id1165038204761(b)', `${TUG} What is the tension in the section of rope between the teams? Enter the tension in newtons.`, S`1.222\times10^{4}`, F4, S`1.215\times10^{4}`],
];

/** The source's print, one unit from the key, that each corrected item accepts (`correctedAcceptFault`): the item as its page writes it. */
const PRINTS = { 9.258: '9.259', '-7810': '-7800', 2.7: '2.8', 5.8: '5.9' };
const accepting = (item) => item.replace(/answer="([^"]*)"/, (answer, key) => (PRINTS[key] ? `${answer} accept="${PRINTS[key]}"` : answer));

test('the corrected keys of Chapter 5 fail with no entry, and pass with theirs and no other key', pinned, () => {
  for (const [id, exercise, stem, key, form, wrong] of CORRECTED) {
    const entries = DISCLOSED_DEVIATIONS.filter((entry) => entry.page === fileOf(id) && entry.exercise === exercise && entry.kind === 'key');
    assert.equal(entries.length, 1, exercise);
    assert.equal(judged(id, fillin(stem, key, form)).failures.length, 1, `${exercise} undisclosed`);
    const filed = judged(id, accepting(fillin(stem, key, form)), entries);
    assert.deepEqual(filed.failures, [], exercise);
    if (PRINTS[key]) assert.match(judged(id, fillin(stem, key, form), entries).failures[0], /`accept` lacks that print/, exercise);
    assert.deepEqual(staleDeviations(entries, filed.used, [fileOf(id)]), []);
    const other = judged(id, fillin(stem, wrong, form), entries);
    assert.equal(other.failures.length, 1, `${exercise} keyed ${wrong}`);
    assert.equal(staleDeviations(entries, other.used, [fileOf(id)]).length, 1, `${exercise}: an entry no item uses is stale`);
  }
});

test('coverage: a corrected key clears the scrambled prints of 57, and the working values of 25 and 35 are filed', pinned, () => {
  const corrected = DISCLOSED_DEVIATIONS.filter((entry) => entry.page.startsWith(DIRECTORY));
  for (const [id, exercise, stem, key, form] of CORRECTED) {
    assert.equal(cover(id, exercise, fillin(stem, key, form), { corrected }).status, 'rendered', exercise);
  }
  for (const [at, printed, working, unitName] of [[0, 't_2 = 6.173 s', '6.173', 'the time of the second stage in seconds'], [1, 'a = −7.80 m/s²', '-7.80', 'the acceleration in m/s²']]) {
    const [id, exercise, stem, key, form] = CORRECTED[at];
    const page = fillin(stem, key, form);
    const [entry] = WORKING_VALUES.filter((row) => row.exercise === exercise);
    assert.equal(entry.printed, printed);
    assert.match(cover(id, exercise, page, { corrected, working: [] }).detail, /no item carries/);
    // An item that carries the value, or a value the source does not print, makes the entry stale.
    const carrier = fillin(stem.replace(/Enter .*$/, `Enter ${unitName}.`), working, form);
    assert.match(cover(id, exercise, page + carrier, { corrected }).detail, /the item at line \d+ carries it/, exercise);
    assert.match(cover(id, exercise, page, { corrected, working: [entry, { ...entry, printed: `${printed}?` }] }).detail, /prints no such value/);
  }
});

const SUIT = 'The weight of an astronaut plus their space suit on the Moon is only 250 N. What is the mass on the Moon? Take the acceleration due to gravity on the Moon to be 1.62 m/s². Enter the mass on the Moon in kilograms.';
test('5.4 Problem 41: 154 for a printed "150 kg" is the key at other figures, no correction', pinned, () => {
  assert.deepEqual(statuses('m58298', fillin(SUIT, '154', F3)), ['figures']);
  for (const wrong of ['156', '160', '144', '404', '25.5']) assert.notEqual(statuses('m58298', fillin(SUIT, wrong, F3))[0], 'figures', wrong);
});

const CARTS = ['Draw the free-body diagram for the situation shown in the figure above.', 'Redraw the free-body diagram for the figure above showing components; use $x$-axes parallel to the two ramps.'];
const shows = (...names) => names.map((name) => `{{< mediafigure src="physics-1/${name}" kind="diagram" alt="a" >}}\n{{< /mediafigure >}}`).join('\n\n');
test('5.7 Check Your Understanding 5.10: two unlettered images under two lettered parts are one to a part, by their vendored names', pinned, () => {
  const [a, b] = ['a', 'b'].map((part) => `CNX_UPhysics_05_07_2Carts-${part}_img`);
  assert.equal(stemOf('../../media/CNX_UPhysics_05_07_2Carts(a)_img.jpg'), a);
  const units = keyedUnits(moduleXml('m58301')).filter((unit) => unit.group === 'fs-id1165039074920');
  assert.deepEqual(units.map((unit) => unit.answerMedia), [[a], [b]]);
  const page = (first, second) => selfcheck(CARTS[0], shows(first)) + selfcheck(CARTS[1], shows(second));
  assert.deepEqual(statuses('m58301', page(a, b)), ['confirmed', 'confirmed']);
  assert.deepEqual(statuses('m58301', page(b, a)), ['key-differs', 'key-differs'], 'each part shows its own');
  for (const part of ['a', 'b']) {
    assert.equal(cover('m58301', `fs-id1165039074920(${part})`, page(a, b)).status, 'rendered');
  }
  assert.match(cover('m58301', 'fs-id1165039074920(b)', page(a, a)).detail, /no item carries the drawing/);
});

test('an unlettered answer of other than one image to a part, or with words, is every part\'s whole answer', () => {
  const image = (name) => `<media alt="x"><image src="../../media/${name}.jpg"/></media>`;
  const units = (solution) => keyedUnits(`<document xmlns="http://cnx.rice.edu/cnxml"><content><note class="check-understanding"><exercise id="q"><problem><para>(a) Draw the free-body diagram for the block. (b) Redraw it showing components along the ramp.</para></problem><solution><para>${solution}</para></solution></exercise></note></content></document>`).map((unit) => unit.answerMedia);
  assert.deepEqual(units(`${image('one')} ; ${image('two')}`), [['one'], ['two']]);
  assert.deepEqual(units(image('one')), [['one'], ['one']]);
  assert.deepEqual(units(`${image('one')}${image('two')}${image('three')}`), [['one', 'two', 'three'], ['one', 'two', 'three']]);
  assert.deepEqual(units(`Both are alike. ${image('one')}${image('two')}`), [['one', 'two'], ['one', 'two']]);
});

const STRAND = S`Calculate the tension in a horizontal strand of spider web if the same spider, of mass $2.00 \times 10^{-5}$ kg, sits motionless in the middle of it much like the tightrope walker in [the figure of the walker with a long pole above](#tightrope). The strand sags at an angle of $12^\circ$ below the horizontal. Use $g$ = 9.80 m/s². Enter the tension in newtons.`;
const HUNG = S`Calculate the tension in a vertical strand of spider web if a spider of mass $2.00 \times 10^{-5}$ kg hangs motionless on it. Use $g$ = 9.80 m/s². Enter the tension in newtons.`;
test('5.6 Problem 47(b): the item that restates part (a)\'s mass and leaves the ratio to its sibling is still (b)\'s', pinned, () => {
  const read = (stem, key, form) => keys('m58300', fillin(stem, key, form)).map(({ status, exercise }) => [status, exercise.id])[0];
  assert.deepEqual(read(STRAND, S`4.7\times10^{-4}`, F2), ['figures', 'fs-id1165036763040(b)']);
  assert.deepEqual(read(STRAND, S`1.96\times10^{-4}`, F3), ['key-differs', 'fs-id1165036763040(b)']);
  assert.deepEqual(read(HUNG, S`1.96\times10^{-4}`, F3), ['confirmed', 'fs-id1165036763040(a)']);
  assert.deepEqual(read(HUNG, S`4.7\times10^{-4}`, F2), ['key-differs', 'fs-id1165036763040(a)']);
});

const BIRD = S`A bird has a mass of 26 g and perches in the middle of a stretched telephone line, as shown in the figure above. Show that the tension in the line can be calculated using the equation $T = \frac{mg}{2\sin\theta}$. Assume that each half of the line is straight.`;
test('5.6 Problem 51(a): an answer that is "see" and a link takes the page\'s own argument, listed for the reader', pinned, () => {
  assert.deepEqual(statuses('m58300', selfcheck(BIRD, 'The bird is at rest, so the net force on the point of the line where it perches is zero, and the two upward components of the tension together support its weight.')), ['proof']);
  assert.deepEqual(statuses('m58300', selfcheck(BIRD, 'The forces balance.')), ['diverges']);
});

const FORCES = S`An object is acted on by three simultaneous forces: $\vec{\mathbf{F}}_1 = (-3.00\hat{\mathbf{i}} + 2.00\hat{\mathbf{j}})$ N, $\vec{\mathbf{F}}_2 = (6.00\hat{\mathbf{i}} - 4.00\hat{\mathbf{j}})$ N, and $\vec{\mathbf{F}}_3 = (2.00\hat{\mathbf{i}} + 5.00\hat{\mathbf{j}})$ N. The object experiences acceleration of 4.23 m/s². If the object begins from rest, find the components of the velocity of the object after 5.00 s. Enter the velocity as a vector, in m/s.`;
/* exercise, erratum, stem, key, form, wrong key */
const REVIEWED = [
  ['fs-id1165039072013', 6384, S`Two forces of 25 and 45 N act on an object. Their directions differ by $70^\circ$. The resulting acceleration has magnitude of 10.0 m/s². What is the mass of the body? Enter the mass in kilograms.`, '5.8', F2, '5.7'],
  ['fs-id1165039439518(a)', 6385, 'Find an equation to determine the magnitude of the net force required to stop a car of mass $m$, given that the initial speed of the car is $v_0$ and the stopping distance is $x$. Enter the magnitude of the net force in terms of $m$, $v_0$, and $x$.', S`\frac{mv_0^{2}}{2x}`, '', S`\frac{mv_0^{2}}{x}`],
  ['fs-id1165039470594', 6386, 'A force acts on a car of mass $m$ so that the speed $v$ of the car increases with position $x$ as $v = kx^2$, where $k$ is constant and all quantities are in SI units. Find the force acting on the car as a function of position. Enter the force in newtons, in terms of $m$, $k$, and $x$.', '2mk^{2}x^{3}', '', '2mk^{2}x^{4}'],
  ['fs-id1165039464319(b)', 6387, S`On June 25, 1983, shot-putter Udo Beyer of East Germany threw the 7.26-kg shot 22.22 m, which at that time was a world record. The shot was released at a height of 2.20 m with a projection angle of $45.0^\circ$. If while in Beyer’s hand the shot was accelerated uniformly over a distance of 1.20 m, what was the net force on it? (Take the shot to start from rest in Beyer’s hand.) Use $g$ = 9.80 m/s². Enter the magnitude of the net force in newtons.`, '599', F3, '610'],
  ['fs-id1165039484259(d)', 6392, FORCES, S`\langle 18.1,10.9\rangle`, F3, S`\langle 18.1,-10.9\rangle`],
];
test('the Chapter Review\'s corrected keys fail with no entry, and pass with theirs and no other key', pinned, () => {
  for (const [exercise, erratum, stem, key, form, wrong] of REVIEWED) {
    const own = DISCLOSED_DEVIATIONS.filter((entry) => entry.page === `${DIRECTORY}/chapter-review.md` && entry.exercise === exercise);
    assert.deepEqual(own.map((entry) => [entry.erratum, entry.key]), [[erratum, key]], exercise);
    assert.equal(judged('m58301', fillin(stem, key, form), [], true).failures.length, 1, `${exercise}, no entry`);
    const filed = judged('m58301', accepting(fillin(stem, key, form)), own, true);
    assert.deepEqual([filed.failures, filed.used.size], [[], 1], exercise);
    assert.equal(judged('m58301', fillin(stem, wrong, form), own, true).failures.length, 1, `${exercise} keyed ${wrong}`);
  }
  // 107(d) is the source's own vector: asked in the misprinted unit it needs no entry, and the entry is stale.
  const misprint = judged('m58301', fillin(FORCES.replace('in m/s.', 'in m/s².'), REVIEWED[4][3], F3), DISCLOSED_DEVIATIONS.filter((entry) => entry.erratum === 6392), true);
  assert.deepEqual([misprint.failures, misprint.used.size], [[], 0]);
});

const SHIP = S`A 1100.0-kg artillery shell fired from a battleship is accelerated at $2.40 \times 10^{4}$ m/s². What is the magnitude of the force exerted on the ship by the artillery shell, and why?`;
const SHIP_SOURCE = S`The force exerted on the ship is also $2.64 \times 10^{7}$ N because it is opposite the shell’s direction of motion.`;
const SHIP_ADDED = 'The force on the ship is equal in magnitude, by Newton’s third law, to the force that the ship exerts on the shell.';
const ORBIT = 'Astronauts in orbit are apparently weightless. This means that a clever method of measuring the mass of astronauts is needed to monitor their mass gains or losses, and adjust their diet. One way to do this is to exert a known force on an astronaut and measure the acceleration produced. Suppose a net external force of 50.0 N is exerted, and an astronaut’s acceleration is measured to be 0.893 m/s². By exerting a force on the astronaut, the vehicle in which she orbits experiences an equal and opposite force. Discuss how this would affect the measurement of the astronaut’s acceleration. Propose a method by which recoil of the vehicle is avoided.';
const ORBIT_ANSWER = 'If the force could be exerted on the astronaut by another source (other than the spaceship), then the spaceship would not experience a recoil. When the spaceship does recoil, it accelerates in the direction opposite to the astronaut’s, so the acceleration measured from the spaceship is the sum of the magnitudes of the two accelerations. The measured acceleration is larger than the astronaut’s own acceleration, and the mass worked out from it is too small.';
const noted = (text) => `\n\n*Source note:* ${text}`;
test('a Source note inside a model answer that says the page added to it asks a `solution` entry; one that comments does not', pinned, () => {
  const entries = (erratum) => DISCLOSED_DEVIATIONS.filter((entry) => entry.erratum === erratum);
  for (const [id, erratum, page] of [
    ['m58299', 6394, selfcheck(SHIP, `${SHIP_SOURCE} ${SHIP_ADDED}${noted('the source’s answer is the first sentence alone; the sentence on Newton’s third law is added here.')}`)],
    ['m58297', 6391, selfcheck(ORBIT, `${ORBIT_ANSWER}${noted('the last two sentences of the answer are added here.')}`)],
  ]) {
    assert.deepEqual(entries(erratum).map((entry) => entry.kind), ['solution']);
    assert.equal(judged(id, page).failures.length, 1, `${erratum}, no entry`);
    const filed = judged(id, page, entries(erratum));
    assert.deepEqual([filed.failures, filed.used.size], [[], 1], String(erratum));
  }
  assert.match(judged('m58299', selfcheck(SHIP, `${SHIP_SOURCE} ${SHIP_ADDED}${noted('the last sentence was added for this page.')}`)).failures[0], /says the page added to the source's answer/);
  // The source's answer whole, and a note that corrects or completes it: nothing to disclose.
  assert.deepEqual(judged('m58299', selfcheck(SHIP, `${SHIP_SOURCE}${noted('the reason given here is the direction of the force, not its magnitude.')}`)).failures, []);
  // …and a word of the source's left out is still refused.
  assert.equal(judged('m58299', selfcheck(SHIP, `${SHIP_SOURCE.replace(' because it is opposite the shell’s direction of motion', '')}${noted('the reason is left out.')}`)).failures.length, 1);
});

const LEG = 'A leg is suspended in a traction system, as shown in the figure above.';
const LETTERS = S` Here $\vec{\mathbf{T}}$ is the tension, $\vec{\mathbf{w}}_{\text{leg}}$ is the weight of the leg, and $\vec{\mathbf{w}}$ is the weight of the load that provides the tension. Express answers in terms of the unknown masses and angle.`;
test('5.6 Problem 55(b): the force the source prints beside the tension is carried by the self-check that asks it under (a)', pinned, () => {
  const tension = fillin(`${LEG} What is the tension in the rope?${LETTERS} Enter the tension in terms of $m$ and $g$.`, 'mg');
  const force = (printed) => selfcheck(`${LEG} Which pulley in the figure is used to calculate the force exerted on the foot?${LETTERS} Draw the free-body diagram of that pulley, and give the force exerted on the foot.`,
    `The free-body diagram of pulley 4:\n\n${shows('CNX_UPhysics_05_06_TractionFBD_img')}\n\nThe tension and the force are\n\n$$\\begin{aligned} T &= mg \\\\ F &= ${printed} \\end{aligned}$$`);
  const read = (page) => cover('m58300', 'fs-id1165036892618(b)', page);
  assert.equal(read(tension + force(S`2T\cos\theta = 2mg\cos\theta`)).status, 'rendered');
  assert.match(read(tension + force(S`2T\sin\theta = 2mg\sin\theta`)).detail, /no item carries: "F = /, 'another expression for F');
  assert.match(read(tension).detail, /no item carries: "F = /, 'the self-check is gone');
  assert.notEqual(read(force(S`2T\cos\theta = 2mg\cos\theta`)).status, 'rendered', 'the part’s own item is gone');
});

test('a ranking in letters owes no number of its reason or its case', () => {
  for (const answer of [S`$N_{\text{A}} > N_{\text{B}}$ because for $\theta < 90 °$ , $\cos \theta < 1$ ;`, S`$N_{\text{A}} > N_{\text{B}}$ when $\theta = 10 °$`]) assert.deepEqual(owedMeasures(answer, 'Compare the two forces.'), [], answer);
  // A result after it, a number in the comparison, or an equation is owed as before.
  for (const answer of [S`$N_{\text{A}} > N_{\text{B}}$ ; $\theta = 10 °$`, S`$N_{\text{A}} > N_{\text{B}}$ because $\theta < 90 °$ . The angle is $10 °$`, S`$\theta = 10 °$ when $N_{\text{A}} > N_{\text{B}}$`]) assert.notDeepEqual(owedMeasures(answer, 'What is the angle?'), [], answer);
});
