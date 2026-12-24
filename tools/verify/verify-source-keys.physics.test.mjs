/**
 * The key gate on University Physics answers (Physics 1 gate rulings,
 * December 23, 2026): vectors by component, a number by the quantity its
 * closing asks, a symbolic key through the grader. Before these a wrong
 * vector passed as the right one does, and either of "14.3 km, 65°" was
 * confirmed under either closing.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { keyedUnits } from '../lib/keyed-units.mjs';
import { judgeKeyedUnit, keyMembers, uncomparedLines } from './verify-source-keys.mjs';
import { moduleOutline } from './ledger-provenance.mjs';
import { SECTION_TABLE_BOOKS } from './verify-source-tables.mjs';
import { checkSources } from '../source/knowledge-check.mjs';
import { extractModuleProse } from '../source/source-diff.mjs';

const FILE = 'content/physical-sciences/physics-1/02-vectors/01-scalars-and-vectors.md';
const mi = (text) => `<m:mi>${text}</m:mi>`;
const mn = (text) => `<m:mn>${text}</m:mn>`;
const mo = (text) => `<m:mo>${text}</m:mo>`;
const over = (letter, mark) => `<m:mover accent="true">${mi(letter)}${mo(mark)}</m:mover>`;
const math = (...parts) => `<m:math><m:mrow>${parts.join('')}</m:mrow></m:math>`;
const exercise = (id, stem, answer) => `<exercise id="${id}"><problem><para>${stem}</para></problem>${answer ? `<solution><para>${answer}</para></solution>` : ''}</exercise>`;
const unitsOf = (...exercises) => keyedUnits(`<document xmlns="http://cnx.rice.edu/cnxml" xmlns:m="http://www.w3.org/1998/Math/MathML"><content><section class="review-problems"><title>Problems</title>${exercises.join('')}</section></content></document>`);
const judge = (units, stem, closing, answer, form = '') => judgeKeyedUnit({
  type: 'fillin', question: `${stem} ${closing}`, answer, form, options: [], line: 1,
}, units, { file: FILE });

const RESOLVE = 'Resolve the vector shown in the figure into its scalar components and express it in component form.';
const vector = unitsOf(exercise('v1', RESOLVE, math(over('A', '→'), mo('='), mn('8.66'), over('i', '^'), mo('+'), mn('5.00'), over('j', '^'), '<m:mtext>m</m:mtext>')));
const VECTOR_CLOSING = 'Enter the vector as $\\langle A_x,A_y\\rangle$, in meters.';

test('a vector key is compared component by component: order, sign, value, and figures', () => {
  const verdict = (answer, form = 'sig-figs:3 last-digit:1') => judge(vector, RESOLVE, VECTOR_CLOSING, answer, form);
  assert.equal(verdict('\\langle 8.66,5.00\\rangle').status, 'confirmed');
  for (const wrong of ['\\langle 9.66,5.00\\rangle', '\\langle 5.00,8.66\\rangle', '\\langle 8.66,-5.00\\rangle', '\\langle 8.66,0\\rangle', '\\langle 8.66,5.00,1.00\\rangle']) {
    assert.equal(verdict(wrong).status, 'key-differs', wrong);
  }
  assert.match(verdict('\\langle 9.66,5.00\\rangle').detail, /8\.66 for its x-component, where the key has 9\.66/);
  // Fewer figures than the source prints are its rounding; more are not its print.
  assert.equal(verdict('\\langle 8.7,5.0\\rangle', 'sig-figs:2 last-digit:1').status, 'confirmed');
  assert.equal(verdict('\\langle 8.660,5.000\\rangle', 'sig-figs:4 last-digit:1').status, 'figures-differ');
  assert.equal(judge(vector, RESOLVE, 'Enter the vector as $\\langle A_x,A_y\\rangle$, in centimeters.', '\\langle 8.66,5.00\\rangle').status, 'key-differs');
});

test('a component the source leaves out is zero, and a bare 0 is its key', () => {
  const stem = 'Write the displacement vector of the drone that flies due west in vector component form.';
  const units = unitsOf(exercise('v2', stem, math(over('D', '→'), mo('='), mo('('), mn('−20'), '<m:mtext>m</m:mtext>', mo(')'), over('i', '^'))));
  assert.equal(judge(units, stem, 'Enter the vector as $\\langle D_x,D_y\\rangle$, in meters.', '\\langle -20,0\\rangle', 'sig-figs:2 last-digit:1').status, 'confirmed');
  assert.equal(judge(units, stem, 'Enter the vector as $\\langle D_x,D_y\\rangle$, in meters.', '\\langle 0,-20\\rangle', 'sig-figs:2 last-digit:1').status, 'key-differs');
});

test('a part is held to its own answer under "a. …; b. …", never its sibling\'s', () => {
  const units = unitsOf(exercise('p1', '(a) Find the greatest height the ball reaches above the ground. (b) Find the time the ball spends in the air before landing.', 'a. 12.5 m; b. 3.19 s'));
  const height = 'Find the greatest height the ball reaches above the ground.';
  assert.equal(judge(units, height, 'Enter the height in meters.', '12.5').status, 'confirmed');
  assert.equal(judge(units, height, 'Enter the height.', '3.19').status, 'key-differs');
});

const WALK = 'A delivery man starts at the post office and drives 40 km north, then 20 km west. Find his net displacement.';
const walk = unitsOf(exercise('w1', WALK, `30.8 km, ${math(mn('35.7'), mo('°'))} west of north`));

test('a magnitude and a direction are each held to the unit the closing asks', () => {
  assert.equal(judge(walk, WALK, 'Enter the distance in kilometers.', '30.8').status, 'confirmed');
  assert.equal(judge(walk, WALK, 'Enter the angle in degrees.', '35.7').status, 'confirmed');
  assert.equal(judge(walk, WALK, 'Enter the distance in kilometers.', '35.7').status, 'key-differs');
  assert.equal(judge(walk, WALK, 'Enter the angle in degrees.', '30.8').status, 'key-differs');
  assert.match(judge(walk, WALK, 'Enter the answer.', '30.8').detail, /must name the one it keys/);
  assert.match(judge(walk, WALK, 'Enter the mass in kilograms.', '30.8').detail, /with none in it/);
});

test('one value printed in two units is held to the unit the closing names', () => {
  const stem = 'What is the magnitude of the velocity vector of the drone in the preceding example?';
  const units = unitsOf(exercise('u1', stem, math(mn('35.2'), '<m:mtext>m/s</m:mtext>', mo('='), mn('126.7'), '<m:mtext>km/h</m:mtext>')));
  assert.equal(judge(units, stem, 'Enter the speed in meters per second.', '35.2').status, 'confirmed');
  assert.equal(judge(units, stem, 'Enter the speed in km/h.', '126.7').status, 'confirmed');
  assert.equal(judge(units, stem, 'Enter the speed in meters per second.', '126.7').status, 'key-differs');
  assert.equal(judge(units, stem, 'Enter the speed in km/h.', '35.2').status, 'key-differs');
});

test('compass components are told apart by the direction the closing names', () => {
  const stem = 'A trapper walks from the cabin to the lake. Determine the components of the displacement.';
  const units = unitsOf(exercise('c1', stem, '3.8 km east, 3.2 km north, 7.0 km'));
  assert.equal(judge(units, stem, 'Enter the displacement to the east, in kilometers.', '3.8').status, 'confirmed');
  assert.equal(judge(units, stem, 'Enter the displacement to the east, in kilometers.', '3.2').status, 'key-differs');
});

test('two numbers in one unit that the closing does not tell apart are confirmed by name, never silently', () => {
  const stem = 'Find the distances to drive straight east and then straight north to arrive at the same point.';
  const units = unitsOf(exercise('t1', stem, '1.94 km, 7.24 km'));
  const verdict = judge(units, stem, 'Enter the distance in kilometers.', '1.94');
  assert.equal(verdict.status, 'confirmed');
  assert.match(verdict.several, /one of several numbers source t1 prints/);
  assert.equal(judge(units, stem, 'Enter the distance in kilometers.', '2.94').status, 'key-differs');
  const lines = uncomparedLines([{ page: 'p.md', line: 3, compared: true, detail: verdict.several }, { page: 'p.md', line: 9, compared: false, detail: 'x' }]);
  assert.match(lines[0], /1 Physics fill-in key\(s\) NOT compared/);
  assert.match(lines[1], /p\.md:9 x/);
  assert.match(lines[2], /confirmed against one of several numbers/);
  assert.deepEqual(uncomparedLines([]), []);
});

test('a symbolic key goes through the grader: equal, different, or unread and named', () => {
  const stem = 'Find the speed of the stone just before it reaches the ground in terms of the height.';
  const units = unitsOf(exercise('s1', stem, math(mi('v'), mo('='), `<m:msqrt>${mn('2')}${mi('g')}${mi('h')}</m:msqrt>`)));
  assert.equal(judge(units, stem, 'Enter $v$ in terms of $g$ and $h$.', '\\sqrt{2gh}').status, 'confirmed');
  assert.equal(judge(units, stem, 'Enter $v$ in terms of $g$ and $h$.', '(2gh)^{1/2}').status, 'confirmed');
  const wrong = judge(units, stem, 'Enter $v$ in terms of $g$ and $h$.', '\\sqrt{gh}');
  assert.equal(wrong.status, 'key-differs');
  assert.match(wrong.detail, /sqrt\{gh\}[\s\S]*sqrt/);
  const tension = 'Show the tension in the flexible medium in terms of the perpendicular force.';
  const unread = judge(unitsOf(exercise('s2', tension, math(mi('T'), mo('='), `<m:mfrac><m:msub>${mi('F')}${mo('⊥')}</m:msub><m:mrow>${mn('2')}${mi('sin')}${mi('θ')}</m:mrow></m:mfrac>`))), tension, 'Enter $T$.', '\\frac{F}{2\\sin\\theta}');
  assert.equal(unread.status, 'symbolic');
  assert.equal(unread.uncompared, true);
  assert.match(unread.detail, /cannot read/);
});

test('keyMembers reads a vector and a point, and nothing else', () => {
  assert.deepEqual(keyMembers('\\langle -5.0,-3.0\\rangle'), { kind: 'vector', members: ['-5.0', '-3.0'] });
  assert.deepEqual(keyMembers('(2.165, 1.250)'), { kind: 'point', members: ['2.165', '1.250'] });
  assert.equal(keyMembers('8.66'), null);
  assert.equal(keyMembers('(2gh)^{1/2}'), null);
});

const flyModule = new URL('../../sources/openstax/osbooks-university-physics-bundle/modules/m58278/index.cnxml', import.meta.url).pathname;
test('2.2\'s own Check Your Understanding vector holds a key to −5.0 and −3.0', {
  skip: !existsSync(flyModule) && !process.env.ATHENAEUM_REQUIRE_SOURCES
    && 'run npm run source:fetch -- --bundle university-physics-bundle first (not checked out)',
}, () => {
  const units = keyedUnits(readFileSync(flyModule, 'utf8'));
  const { stem } = units.find((unit) => unit.id === 'fs-id1167132406917');
  const closing = 'Enter the vector as $\\langle D_x,D_y\\rangle$, in centimeters.';
  assert.equal(judge(units, stem, closing, '\\langle -5.0,-3.0\\rangle', 'sig-figs:2 last-digit:1').status, 'confirmed');
  assert.equal(judge(units, stem, closing, '\\langle -5.0,3.0\\rangle', 'sig-figs:2 last-digit:1').status, 'key-differs');
});

/* ---- the other gates that read a Physics module ---------------------------- */

const lesson = `<document xmlns="http://cnx.rice.edu/cnxml" xmlns:m="http://www.w3.org/1998/Math/MathML"><content>
<section id="s1"><title>Vectors</title><para>A displacement has a magnitude and a direction.</para>
<example id="ex1"><para><title>A Walk</title>A hiker walks 3.00 km east and then 4.00 km north. Find the length of the displacement.</para>
<para><title>Strategy</title>We use the theorem of Pythagoras here.</para>
<para><title>Solution</title>The length is ${math(mi('D'), mo('='), mn('5.00'), '<m:mtext>km</m:mtext>')}.</para>
<para><title>Significance</title>A drive along the roads would be 7.00 km.</para></example>
<note class="check-understanding"><exercise id="c1"><problem><para>What does the arrow of a vector show?</para></problem><solution><para>Its direction.</para></solution></exercise></note></section>
<section class="key-concepts"><title>Summary</title><para>A vector has a magnitude and a direction in space.</para></section>
<section class="review-problems"><title>Problems</title><para>For the following problems assume the ground is level.</para></section>
</content></document>`;

test('provenance reads Key Concepts as the summary and nothing of a review set; the prose diff reads neither exercise', () => {
  const { sentences } = moduleOutline(lesson);
  assert.equal(sentences.find((entry) => /in space/.test(entry.text)).section, 'summary');
  assert.ok(!sentences.some((entry) => /ground is level/.test(entry.text)));
  const { text } = extractModuleProse(lesson);
  assert.match(text, /A displacement has a magnitude/);
  assert.doesNotMatch(text, /ground is level|arrow of a vector/);
  assert.match(extractModuleProse(lesson, { includeSolutions: true }).text, /arrow of a vector/);
  assert.ok(SECTION_TABLE_BOOKS.includes('physics-1'));
});

test('a Knowledge Check fill-in is held to the Solution, never to the Strategy or the Significance', () => {
  const page = (answer) => `---\ntitle: "x"\n---\n\n### 2.1 Vectors\n\n{{< fillin question="A hiker walks 3.00 km east and then 4.00 km north. Find the length of the displacement. Enter the length in kilometers." answer="${answer}" answerForm="sig-figs:3" hint="h" >}}\n`;
  const sources = (answer) => checkSources(page(answer), () => lesson, { file: 'content/physical-sciences/physics-1/knowledge-check-01-04.md' });
  assert.deepEqual(sources('5.00'), { confirmed: 1, failures: [] });
  assert.equal(sources('7.00').failures.length, 1);
});
