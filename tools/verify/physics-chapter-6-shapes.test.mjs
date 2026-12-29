/**
 * What Physics 1's Chapter 6 brought to the two source gates (gate round 1,
 * December 27, 2026), each on the pinned module with the page's own stem: a
 * problem that says "Repeat the preceding problem"; a stem that letters "(b)"
 * and lost its "(a)"; an empty superscript after an answer's label; a value
 * "in the direction of" a vector; a short stem under an added parenthesis and
 * the sentence that gives g; a self-check that asks both parts of an exercise
 * in one stem; and the keys and answers the pages correct.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { firstLettered, keyedUnits, measuredQuantities, withoutGravity } from '../lib/keyed-units.mjs';
import { DISCLOSED_DEVIATIONS, gateState, judgeKeyedUnit, judgeSectionPage, pageItems, staleDeviations } from './verify-source-keys.mjs';
import { coverage, sourceExercises } from './verify-source-coverage.mjs';

const S = String.raw;
const root = new URL('../../', import.meta.url).pathname;
const modules = path.join(root, 'sources/openstax/osbooks-university-physics-bundle/modules');
const pinned = {
  skip: !existsSync(modules) && !process.env.ATHENAEUM_REQUIRE_SOURCES
    && 'run npm run source:fetch -- --bundle university-physics-bundle first (not checked out)',
};
const moduleXml = (id) => readFileSync(path.join(modules, id, 'index.cnxml'), 'utf8');
const DIRECTORY = 'content/physical-sciences/physics-1/06-applications-of-newtons-laws';
const NAMES = { m58303: '01-solving-problems-with-newtons-laws', m58304: '02-friction', m58305: '03-centripetal-force', m58306: '04-drag-force-and-terminal-speed' };
const fileOf = (id) => `${DIRECTORY}/${NAMES[id]}.md`;

const F2 = 'sig-figs:2 last-digit:0';
const F3 = 'sig-figs:3 last-digit:0';
const G = 'Use $g$ = 9.80 m/s².';
const fillin = (question, answer, form = '') => `{{< fillin question="${question}" answer="${answer}" answerForm="${form}" hint="h" >}}\n`;
const selfcheck = (question, model) => `{{< selfcheck question="${question}" hint="h" >}}\n${model}\n{{< /selfcheck >}}\n`;
const read = (id, markdown) => {
  const units = keyedUnits(moduleXml(id), { scope: 'section' });
  return pageItems(markdown).map((item) => judgeKeyedUnit(item, units, { file: fileOf(id) })).map((verdict) => (verdict ? [verdict.status, verdict.exercise.id] : null));
};
const cover = (id, unit, markdown, options = {}) => coverage(markdown, sourceExercises(moduleXml(id), { scope: 'section' }), { keyedOnly: true, ...options }).find((row) => row.id === unit);
/** The keys gate's failures on a fragment judged as its own page, and the entries it used. */
const judged = (id, markdown, deviations = []) => {
  const state = gateState(root, deviations);
  judgeSectionPage(state, { book: 'physics-1', localPath: fileOf(id), sourceSection: `6.${Number(id.slice(1)) - 58302}`, moduleId: id }, markdown, moduleXml(id));
  return { used: state.used, failures: state.failures.map(({ detail }) => detail.split('\n')[0]).filter((detail) => !/footer lacks/.test(detail)) };
};

const SLOPE = S`Calculate the maximum acceleration of a car that is heading up a $4.00^\circ$ slope (one that makes an angle of $4.00^\circ$ with the horizontal) under the following road condition:`;
const HALF = 'Assume that only half the weight of the car is supported by the two drive wheels and that the coefficient of static friction is involved—that is, the tires are not allowed to slip during the acceleration. (Ignore rolling.)';
const ROADS = [['on dry concrete.', '9.1', F2, '9.2'], ['on wet concrete.', '6.2', F2, '6.3'], [S`on ice, assuming that $\mu_\text{s}$ = 0.100, the same as for shoes on ice.`, '0.294', F3, '0.295']];
const FOUR = 'Repeat the following problem for a car with four-wheel drive:';
const drive = (opening, [road, key, form]) => fillin(`${opening}${SLOPE} ${road} ${HALF} ${G} Enter the maximum acceleration in m/s².`, key, form);
test('6.2 Problem 59, "Repeat the preceding problem": its items are its own parts, and the unkeyed 58 without the words is still 58', pinned, () => {
  const page = ROADS.map((road) => drive(`${FOUR} `, road)).join('\n');
  assert.deepEqual(read('m58304', page), [['figures', 'fs-id1165038248967(a)'], ['figures', 'fs-id1165038248967(b)'], ['confirmed', 'fs-id1165038248967(c)']]);
  assert.deepEqual(read('m58304', ROADS.map(([road, , form, wrong]) => drive(`${FOUR} `, [road, wrong, form])).join('\n')).map(([status]) => status), ['key-differs', 'key-differs', 'key-differs']);
  for (const part of ['a', 'b', 'c']) {
    assert.equal(cover('m58304', `fs-id1165038248967(${part})`, page).status, 'rendered', part);
    assert.equal(cover('m58304', `fs-id1165038247675(${part})`, page).status, 'omitted', part);
  }
  const bare = ROADS.map((road) => drive('', road)).join('\n');
  assert.deepEqual(read('m58304', bare).map(([status, id]) => [status, id.split('(')[0]]), Array(3).fill(['unkeyed-unit', 'fs-id1165038247675']));
  assert.equal(cover('m58304', 'fs-id1165038247675(a)', bare).status, 'unkeyed-rendered');
});

test('a stem that letters "(b)" and prints no "(a)" is divided before its first question', () => {
  assert.equal(firstLettered('The block is on ice. The coefficient is given. Calculate the force. (b) What is its acceleration?'), 'The block is on ice. The coefficient is given. (a) Calculate the force. (b) What is its acceleration?');
  assert.equal(firstLettered('What is a base unit? (b) What is a derived unit?'), '(a) What is a base unit? (b) What is a derived unit?');
  assert.equal(firstLettered('The Sun orbits once. (A light-year is a distance.) Calculate its acceleration. Is the frame inertial? (b) Calculate the speed.'), 'The Sun orbits once. (A light-year is a distance.) (a) Calculate its acceleration. Is the frame inertial? (b) Calculate the speed.');
  for (const whole of ['A block slides. (a) Find its speed. (b) Find its height.', 'A block slides. Its mass is 2 kg. (b) Find its height.', 'Find the speed of the block.']) assert.equal(firstLettered(whole), null, whole);
});

const ICE = 'A contestant in a winter sporting event pushes a 45.0-kg block of ice across a frozen lake. The contestant now pulls the block of ice with a rope over his shoulder at the same angle above the horizontal as shown in the figure above. The coefficient of friction of ice can be found in the table of approximate coefficients above.';
test('6.2 Problem 63: the "(a)" its stem lost is put back, and its item is not the unkeyed 62 rendered', pinned, () => {
  const page = fillin(`${ICE} Calculate the minimum force $F$ he must exert to get the block moving. ${G} Enter the magnitude of the minimum force in newtons.`, '46', F2)
    + fillin(`${ICE} He exerts the minimum force $F$ needed to get the block moving. What is its acceleration once it starts to move, if that force is maintained? ${G} Enter the magnitude of the acceleration in m/s².`, '0.66', F2);
  assert.deepEqual(read('m58304', page), [['figures', 'fs-id1165037150306(a)'], ['figures', 'fs-id1165037150306(b)']]);
  assert.equal(cover('m58304', 'fs-id1165036765363(a)', page).status, 'omitted');
  assert.equal(cover('m58304', 'fs-id1165037150306(b)', page).status, 'rendered');
  assert.equal(cover('m58304', 'fs-id1165037150306(b)', page.split('\n')[0]).status, 'missing', 'each part is owed');
});

test('6.2 Problem 57 (c): an empty superscript after "c." hides no answer', pinned, () => {
  const parts = keyedUnits(moduleXml('m58304')).filter((unit) => unit.group === 'fs-id1165037112519');
  assert.deepEqual(parts.map((unit) => unit.answer.trim()), ['10.8 m/s^{2}', '7.85 m/s^{2}', '2.00 m/s^{2}']);
  assert.doesNotMatch(parts[2].measured, /\^\{\}/);
});

test('6.2 Problem 51 (c): a value in the direction of a vector is the value', () => {
  const [only, ...more] = measuredQuantities(S`$0.171 \text{m/s}^{2}$ in the direction of $\vec{F}_{tot}$`);
  assert.deepEqual([more.length, only.kind, only.numeral.printed, only.unit], [0, 'number', '0.171', 'm1 s-2']);
  assert.notEqual(measuredQuantities(S`$2 \vec{F}_{tot}$`)[0].kind, 'number', 'a multiple of the vector');
});

const DIVER = 'Find the terminal velocity of a 50-kg skydiver falling in spread-eagle fashion.';
const DATA = '(Use 1.21 kg/m³ for the density of air, the cross-sectional area of 0.70 m² given in the example above, and the drag coefficient of a horizontal skydiver from the table of drag coefficients above.)';
test('6.4 Check Your Understanding 6.10: an added parenthesis and the sentence on g do not outweigh thirteen words of source', pinned, () => {
  const item = (key) => fillin(`${DIVER} ${DATA} ${G} Enter the magnitude of the terminal velocity in m/s.`, key, F2);
  assert.deepEqual(read('m58306', item('34')), [['confirmed', 'fs-id1165038974070']]);
  assert.deepEqual(read('m58306', item('44')), [['key-differs', 'fs-id1165038974070']]);
  assert.deepEqual(judged('m58306', item('34')).failures, []);
  assert.equal(withoutGravity(`${DIVER} ${G}`, DIVER), DIVER);
  assert.equal(withoutGravity(`${DIVER} ${G}`, `${DIVER} Use g = 9.80 m/s².`), `${DIVER} ${G}`, 'where the source gives it, it counts');
});

const BOX = 'Suppose a child is riding on a merry-go-round at a distance about halfway between its center and edge. She has a lunch box resting on wax paper, so that there is very little friction between it and the merry-go-round. Which path shown in the figure above, as viewed from the ground, will the lunch box take when she lets go?';
const TRAIL = 'The lunch box leaves a trail in the dust on the merry-go-round. What is the shape of the dust trail? Explain your answers.';
const PATH = 'If there is no friction, then there is no centripetal force. This means that in the inertial frame of the ground, the lunch box will move along a straight path tangent to the circle, and thus follows path $B$. This is a result of Newton’s first law of motion.';
const DUST = 'The dust trail traces the motion of the box relative to the merry-go-round and will be radially out.';
const NOTE = '\n\n*Source note:* the trail is radially outward only at first; seen in the rotating frame it then curves backward, against the rotation.';
test('6.3 Conceptual Question 13: a self-check that asks both parts is read against both answers', pinned, () => {
  const at = (question, model) => read('m58305', selfcheck(question, model))[0];
  assert.deepEqual(at(`${BOX} ${TRAIL}`, `${PATH} ${DUST}${NOTE}`), ['verbatim', 'fs-id1165039099187']);
  assert.deepEqual(judged('m58305', selfcheck(`${BOX} ${TRAIL}`, `${PATH} ${DUST}${NOTE}`)).failures, [], 'a note that comments asks no entry');
  // A sentence of the page's own, an answer cut short, or one question alone is read as before.
  assert.equal(at(`${BOX} ${TRAIL}`, `${PATH} ${DUST} Seen from the ground the box keeps the speed it had when she let it go, which no horizontal force changes.${NOTE}`)[0], 'diverges');
  assert.equal(at(`${BOX} ${TRAIL}`, `${PATH}${NOTE}`)[0], 'diverges');
  assert.equal(at(`${BOX.split(' Which path')[0]} ${TRAIL}`, `${PATH} ${DUST}${NOTE}`)[0], 'diverges');
});

const SHELL = 'A 2.50-kg fireworks shell is fired straight up from a mortar and reaches a height of 110.0 m. The mortar itself is a tube 0.450 m long. What is the average force on the shell in the mortar? Express your answer in newtons and as a ratio to the weight of the shell. Neglect air resistance.';
const KNEE = 'A person supports 66.0 kg of her mass on one knee. During strenuous exercise, it is possible to exert forces to the joints that are easily 10 times greater than the weight being supported. What is the maximum force of friction under such conditions? The frictional forces in joints are relatively small in all circumstances except when the joints deteriorate, such as from injury or arthritis. Increased frictional forces can cause further damage and pain.';
const CLIMBER = 'Consider the 52.0-kg mountain climber shown in the figure above. Find the tension in the rope and the force that the mountain climber must exert with her feet on the vertical rock face to remain stationary. Assume that the force is exerted parallel to her legs. Also, assume negligible force exerted by her arms.';
const CHILD = 'A 22.0-kg child is riding a playground merry-go-round. One centripetal force is exerted if it is rotating at 40.0 rev/min and he is 1.25 m from its center, and a second is exerted if it rotates at 3.00 rev/min and he is 8.00 m from its center. Compare each force with his weight.';
/* module, exercise, erratum, stem, key, form, wrong key, does the key fail with no entry (a key that rounds from the source's own print does not) */
const CORRECTED = [
  ['m58303', 'fs-id1165037223036(c)', 6451, `${SHELL} Enter the ratio of the average net force to the weight of the shell.`, '244', F3, '243', true],
  ['m58304', 'fs-id1165037233270(b)', 6452, `${KNEE} ${G} Enter the maximum force of friction in newtons.`, '100', F2, '120', false],
  ['m58304', 'fs-id1165038191800(a)', 6453, `${CLIMBER} ${G} Enter the tension in newtons.`, '510', F2, '530', false],
  ['m58304', 'fs-id1165038191800(a)', 6453, `${CLIMBER} ${G} Enter the magnitude of the force that she must exert with her feet in newtons.`, '270', F2, '290', false],
  ['m58305', 'fs-id1165039087650(c)', 6458, `${CHILD} ${G} Enter the ratio of the second force to his weight.`, '0.0806', F3, '0.0805', true],
];
/** The source's print, one unit from the key, that each corrected item accepts (`correctedAcceptFault`): the item as its page writes it. */
const PRINTS = { 244: '245', 0.0806: '0.0807', 0.22: '0.21', 10.2: '10.1' };
const accepting = (item) => item.replace(/answer="([^"]*)"/, (answer, key) => (PRINTS[key] ? `${answer} accept="${PRINTS[key]}"` : answer));

test('the corrected keys of Chapter 6 pass with their entry and no other key, and the entry is in use', pinned, () => {
  for (const [id, exercise, erratum, stem, key, form, wrong, fails] of CORRECTED) {
    const entries = DISCLOSED_DEVIATIONS.filter((entry) => entry.page === fileOf(id) && entry.exercise === exercise && entry.key === key);
    assert.deepEqual(entries.map((entry) => [entry.erratum, entry.kind]), [[erratum, 'key']], exercise);
    assert.equal(judged(id, fillin(stem, key, form)).failures.length, fails ? 1 : 0, `${exercise} ${key}, no entry`);
    const filed = judged(id, accepting(fillin(stem, key, form)), entries);
    assert.deepEqual([filed.failures, staleDeviations(entries, filed.used, [fileOf(id)])], [[], []], `${exercise} ${key}`);
    const other = judged(id, fillin(stem, wrong, form), entries);
    assert.equal(other.failures.length, 1, `${exercise} keyed ${wrong}`);
    assert.equal(staleDeviations(entries, other.used, [fileOf(id)]).length, 1, `${exercise}: an entry no item uses is stale`);
  }
});

const TRUCK = selfcheck(S`What is the maximum acceleration a small $1.00 \times 10^{3}$-kg utility truck can achieve on dry concrete? Will a metal cabinet lying on the wooden bed of the truck slip if it accelerates at this rate? Solve both problems assuming the truck has four-wheel drive.`,
  S`The drive wheels support the whole weight of the truck, so its maximum acceleration is $9.8\ \text{m/s}^2$. The cabinet will slip.` + '\n\n*Source note:* the source’s answer gives the last sentence only; the acceleration was added here.');
const INCLINE = selfcheck(S`Show that the acceleration of any object down an incline where friction behaves simply (that is, where $f_\text{k} = \mu_\text{k} N$), as in the figure above, is $a = g(\sin\theta - \mu_\text{k}\cos\theta)$. Note that the acceleration is independent of mass and reduces to the expression for a frictionless incline, $a = g\sin\theta$, when friction becomes negligibly small ($\mu_\text{k} = 0$).`,
  S`Along the axis perpendicular to the incline, there is no acceleration. Along the axis that points down the incline, the net force is $mg\sin\theta - \mu_\text{k} mg\cos\theta$, and the mass cancels:` + '\n\n'
  + S`$$\begin{aligned} \text{net}\ F_y &= 0 \Rightarrow N = mg\cos\theta \\ \text{net}\ F_x &= ma \\ a &= g(\sin\theta - \mu_\text{k}\cos\theta) \end{aligned}$$` + '\n\n*Source note:* the source’s answer gives the three lines of equations only; the two sentences before them were added here.');
const STOKES = selfcheck('Using Stokes’ law, verify that the units for viscosity are kilograms per meter per second.',
  S`Stokes’ law is $F_\text{s} = 6\pi r\eta v$. Solving for the viscosity, $\eta = \frac{F_\text{s}}{6\pi r v}$. Considering only the units, this becomes $[\eta] = \frac{\text{kg}}{\text{m} \cdot \text{s}}$. The newton is kg·m/s², so N/(m·m/s) is kg/(m·s).`);
test('the model answers Chapter 6 adds to each fail with no `solution` entry and pass with theirs', pinned, () => {
  for (const [id, erratum, page] of [['m58304', 6454, TRUCK], ['m58304', 6455, INCLINE], ['m58306', 6456, STOKES]]) {
    const entries = DISCLOSED_DEVIATIONS.filter((entry) => entry.erratum === erratum);
    assert.deepEqual(entries.map((entry) => [entry.page, entry.kind]), [[fileOf(id), 'solution']]);
    assert.equal(judged(id, page).failures.length, 1, `${erratum}, no entry`);
    const filed = judged(id, page, entries);
    assert.deepEqual([filed.failures, filed.used.size], [[], 1], String(erratum));
  }
});

/* ---- round 2: the Chapter Review page, and 6.1's Problem 29 ---- */
const REVIEW = `${DIRECTORY}/chapter-review.md`;
const reviewed = (markdown, deviations = []) => {
  const state = gateState(root, deviations);
  judgeSectionPage(state, { book: 'physics-1', localPath: REVIEW, sourceSection: 'Chapter 6 Review', sourceChapter: '6', moduleId: 'm58306' }, markdown, moduleXml('m58306'));
  return { used: state.used, failures: state.failures.map(({ detail }) => detail.split('\n')[0]).filter((detail) => !/footer lacks/.test(detail)) };
};
const CRATE = S`A crate of mass 100.0 kg rests on a rough surface inclined at an angle of $37.0^\circ$ with the horizontal. A massless rope to which a force can be applied parallel to the surface is attached to the crate and leads to the top of the incline. In its present state, the crate is just ready to slip and start to move down the plane. The coefficient of friction is 80% of that for the static case. With an applied force slightly greater than the maximum force that can be applied upward along the plane on the rope and not move the block, the block will slide up the plane. Once it begins to move, what is its acceleration and what reduced force is necessary to keep it moving upward at constant speed? ${G} Enter the magnitude of the reduced force in newtons.`;
const BACON = 'A piece of bacon starts to slide down the pan when one side of a pan is raised up 5.0 cm. If the length of the pan from pivot to the raising point is 23.5 cm, what is the coefficient of static friction between the pan and the bacon? Enter the coefficient of static friction.';
const JUMP = S`A skydiver is at an altitude of 1520 m. After 10.0 seconds of free fall, he opens his parachute and finds that the air resistance, $F_\text{D}$, is given by the formula $F_\text{D} = -bv$, where $b$ is a constant and $v$ is the velocity. If $b$ = 7.50 (in kg/s), and the mass of the skydiver is 82.0 kg, first set up differential equations for the velocity and the position, and then find the time the skydiver is in the air after the parachute opens. ${G} Enter the time in seconds.`;
test('the Chapter Review’s three corrected keys fail with no entry, pass with theirs, and no other key does', pinned, () => {
  for (const [exercise, erratum, stem, key, form, wrong] of [
    ['fs-id1165039077028(c)', 6463, CRATE, '1060', F3, '1040'],
    ['fs-id1165035654187', 6464, BACON, '0.22', F2, '0.23'],
    ['fs-id1165039416120(d)', 6465, JUMP, '10.2', F3, '10.3'],
  ]) {
    const entries = DISCLOSED_DEVIATIONS.filter((entry) => entry.page === REVIEW && entry.exercise === exercise);
    assert.deepEqual(entries.map((entry) => [entry.erratum, entry.kind, entry.key]), [[erratum, 'key', key]], exercise);
    assert.equal(reviewed(fillin(stem, key, form)).failures.length, 1, `${exercise}, no entry`);
    const filed = reviewed(accepting(fillin(stem, key, form)), entries);
    assert.deepEqual([filed.failures, filed.used.size], [[], 1], exercise);
    assert.equal(reviewed(fillin(stem, wrong, form), entries).failures.length, 1, `${exercise} keyed ${wrong}`);
  }
});

const TENDON = (added) => selfcheck('Two muscles in the back of the leg pull upward on the Achilles tendon, as shown in the figure above. (These muscles are called the medial and lateral heads of the gastrocnemius muscle.) Find the magnitude and direction of the total force on the Achilles tendon. What type of movement could be caused by this force?',
  `The total force on the Achilles tendon is 376 N pointing up (along the dashed line in the figure); the force is used to raise the heel of the foot.${added}`);
test('6.1 Problem 29: the words added to the source’s answer need the entry their note owes (6462)', pinned, () => {
  const page = TENDON(' (The magnitude is 380 N to two significant figures.)\n\n*Source note:* the source’s answer begins at “376 N”; the words before it, and the sentence in parentheses, are added here.');
  const entries = DISCLOSED_DEVIATIONS.filter((entry) => entry.erratum === 6462);
  assert.deepEqual(entries.map((entry) => [entry.page, entry.exercise, entry.kind]), [[fileOf('m58303'), 'fs-id1165036901084', 'solution']]);
  assert.equal(judged('m58303', page).failures.length, 1);
  const filed = judged('m58303', page, entries);
  assert.deepEqual([filed.failures, filed.used.size], [[], 1]);
});

const KNEE_AT_REST = `What is the maximum frictional force in the knee joint of a person who supports 66.0 kg of her mass on that knee? (Use the coefficient of static friction for bone lubricated by synovial fluid in the table of approximate coefficients above.) ${G} Enter the maximum frictional force in newtons.`;
test('6.2 Problem 47(a): the key 10 is the source’s 10.0 at two figures, so it needs no entry, and 47(b)’s is not its own', pinned, () => {
  const entries = DISCLOSED_DEVIATIONS.filter((entry) => entry.erratum === 6452);
  const { failures, used } = judged('m58304', fillin(KNEE_AT_REST, '10', F2), entries);
  assert.deepEqual([failures, used.size], [[], 0]);
});
