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
import {
  DISCLOSED_DEVIATIONS, DRAWN_CLAUSE, FIGURES_CLAUSE, atOtherFigures, driftedFrom, gateState, judgeKeyedUnit, judgeSectionPage, keyMembers, keyNumeral, staleDeviations, summaryLine, uncomparedLines, pageItems,
} from './verify-source-keys.mjs';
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
  // The source's components at other figures, fewer or more, are `figures`.
  assert.equal(verdict('\\langle 8.7,5.0\\rangle', 'sig-figs:2 last-digit:1').status, 'figures');
  assert.equal(verdict('\\langle 8.660,5.000\\rangle', 'sig-figs:4 last-digit:1').status, 'figures');
  assert.equal(verdict('\\langle 8.6,5.0\\rangle', 'sig-figs:2 last-digit:1').status, 'key-differs');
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

const arrow = (letter) => over(letter, '→');
const hat = (letter) => over(letter, '^');

test('parts that differ in a sign alone are each held to their own answer (2.3, printed 47)', () => {
  const lead = `For vectors ${math(arrow('B'), mo('='), mo('−'), hat('i'), mo('−'), mn('4'), hat('j'))} and ${math(arrow('A'), mo('='), mn('−3'), hat('i'), mo('−'), mn('2'), hat('j'))}, calculate`;
  const units = unitsOf(exercise('s1', `${lead} (a) ${math(arrow('A'), mo('+'), arrow('B'))} and its magnitude and direction angle, and (b) ${math(arrow('A'), mo('−'), arrow('B'))} and its magnitude and direction angle.`,
    `a. ${math(arrow('A'), mo('+'), arrow('B'), mo('='), mn('−4'), hat('i'), mo('−'), mn('6'), hat('j'))}, ${math(mo('|'), arrow('A'), mo('+'), arrow('B'), mo('|'), mo('='), mn('7.211'), mo(','), mi('θ'), mo('='), mn('236'), mo('°'))}; `
    + `b. ${math(arrow('A'), mo('−'), arrow('B'), mo('='), mn('−2'), hat('i'), mo('+'), mn('2'), hat('j'))}, ${math(mo('|'), arrow('A'), mo('−'), arrow('B'), mo('|'), mo('='), mn('2'), '<m:msqrt><m:mn>2</m:mn></m:msqrt>', mo(','), mi('θ'), mo('='), mn('135'), mo('°'))}`));
  const given = 'For vectors $\\vec{\\mathbf{B}} = -\\hat{\\mathbf{i}} - 4\\hat{\\mathbf{j}}$ and $\\vec{\\mathbf{A}} = -3\\hat{\\mathbf{i}} - 2\\hat{\\mathbf{j}}$, calculate';
  const stem = (sign) => `${given} $\\vec{\\mathbf{A}} ${sign} \\vec{\\mathbf{B}}$ and its magnitude and direction angle.`;
  const VECTOR = 'Enter the vector in component form.';
  const ANGLE = 'Enter the direction angle in degrees, to the nearest degree, measured counterclockwise from the positive $x$-axis.';
  const held = (sign, closing, answer, form, status, part) => {
    const verdict = judge(units, stem(sign), closing, answer, form);
    assert.equal(verdict.exercise.id, `s1(${part})`, `${sign} ${answer}`);
    assert.equal(verdict.status, status, `${sign} ${answer}`);
  };
  held('+', VECTOR, '\\langle -4,-6\\rangle', '', 'confirmed', 'a');
  held('+', 'Enter the magnitude to four significant figures.', '7.211', 'sig-figs:4 last-digit:0', 'confirmed', 'a');
  held('+', ANGLE, '236', 'sig-figs:3 last-digit:0', 'confirmed', 'a');
  held('-', VECTOR, '\\langle -2,2\\rangle', '', 'confirmed', 'b');
  held('-', ANGLE, '135', 'whole-number', 'confirmed', 'b');
  // The other part's answer is the wrong key of each.
  held('+', VECTOR, '\\langle -2,2\\rangle', '', 'key-differs', 'a');
  held('+', ANGLE, '135', 'whole-number', 'key-differs', 'a');
  held('-', VECTOR, '\\langle -4,-6\\rangle', '', 'key-differs', 'b');
  held('-', ANGLE, '236', 'sig-figs:3 last-digit:0', 'key-differs', 'b');
});

test('parts that differ in an operation, a bar, an order, or a case are each held to their own answer (2.4)', () => {
  const lead = 'For the vectors in the earlier figure, find';
  const products = (first, second) => math(mo('('), arrow('A'), mo(first), arrow('F'), mo(')'), ...(second ? [mo(second)] : []), mo('('), arrow('D'), mo('×'), arrow('B'), mo(')'));
  const units = unitsOf(
    exercise('s2', `${lead} (a) ${math(arrow('A'), mo('×'), arrow('B'))}, (b) ${math(mo('|'), arrow('A'), mo('×'), arrow('B'), mo('|'))}, (c) ${products('×', '·')}, and (d) ${products('·', '')}.`, 'a. 11; b. 12; c. 13; d. 14'),
    exercise('s3', `Assuming the axis is horizontal to the right, find (a) the component of vector ${math(hat('i'))} along vector ${math(arrow('F'))}, and (b) the component of vector ${math(arrow('F'))} along vector ${math(hat('i'))}.`, 'a. −0.866; b. −17.32'),
  );
  const part = (stem) => judge(units, stem, 'Enter the value.', '99').exercise.id;
  assert.equal(part(`${lead} $\\vec{\\mathbf{A}} \\times \\vec{\\mathbf{B}}$.`), 's2(a)');
  assert.equal(part(`${lead} $|\\vec{\\mathbf{A}} \\times \\vec{\\mathbf{B}}|$.`), 's2(b)');
  assert.equal(part(`${lead} $\\left|\\vec{\\mathbf{A}} \\times \\vec{\\mathbf{B}}\\right|$.`), 's2(b)');
  assert.equal(part(`${lead} $(\\vec{\\mathbf{A}} \\times \\vec{\\mathbf{F}}) \\cdot (\\vec{\\mathbf{D}} \\times \\vec{\\mathbf{B}})$.`), 's2(c)');
  assert.equal(part(`${lead} $(\\vec{\\mathbf{A}} \\cdot \\vec{\\mathbf{F}})(\\vec{\\mathbf{D}} \\times \\vec{\\mathbf{B}})$.`), 's2(d)');
  const along = 'Assuming the axis is horizontal to the right, find the component of vector';
  assert.equal(part(`${along} $\\hat{\\mathbf{i}}$ along vector $\\vec{\\mathbf{F}}$.`), 's3(a)');
  assert.equal(part(`${along} $\\vec{\\mathbf{F}}$ along vector $\\hat{\\mathbf{i}}$.`), 's3(b)');
  const sub = (letter) => math(`<m:msub><m:mi>${letter}</m:mi><m:mn>0</m:mn></m:msub>`);
  const cased = unitsOf(exercise('s4', `What are the dimensions and SI units of (a) ${sub('s')}, (b) ${sub('v')}, and (c) ${sub('S')}?`, 'a. 1; b. 2; c. 3'));
  for (const [symbol, label] of [['s_0', 'a'], ['v_0', 'b'], ['S_0', 'c']]) {
    assert.equal(judge(cased, `What are the dimensions and SI units of $${symbol}$?`, 'Enter the value.', '99').exercise.id, `s4(${label})`);
  }
});

test('a vector answered with a bare 0 is the zero vector (2.4, printed 67(h))', () => {
  const stem = 'Find the vector product of the unit vector and the vector that it is drawn along.';
  const units = unitsOf(exercise('z1', stem, '0'));
  const verdict = (answer) => judge(units, stem, 'Enter the vector product as a vector.', answer);
  assert.equal(verdict('\\langle 0,0,0\\rangle').status, 'confirmed');
  assert.equal(verdict('\\langle 0,0,5\\rangle').status, 'key-differs');
  assert.match(verdict('\\langle 0,0,5\\rangle').detail, /the zero vector/);
  // Another bare number is no vector, and a nonzero one stays a reader's to judge.
  const five = unitsOf(exercise('z1', stem, '5'));
  assert.equal(judge(five, stem, 'Enter the vector product as a vector.', '\\langle 0,0,0\\rangle').uncompared, true);
});

test('a value the source leaves as a multiple of π or a radical is held to a measured key (Chapter 2, printed 79(b))', () => {
  const stem = 'A skater coasts around one-half of a circle of radius 5.00 m. Find how far the skater went.';
  const units = unitsOf(exercise('q1', stem, math(mn('5'), mi('π'), '<m:mtext>m</m:mtext>')));
  const verdict = (answer, closing = 'Enter the distance in meters.', form = 'sig-figs:3 last-digit:0') => judge(units, stem, closing, answer, form);
  assert.equal(verdict('15.7').status, 'figures');
  assert.equal(verdict('16', undefined, 'sig-figs:2 last-digit:0').status, 'figures');
  for (const wrong of ['15.8', '-15.7', '1.57', '5.00']) assert.equal(verdict(wrong).status, 'key-differs', wrong);
  assert.match(verdict('15.8').detail, /which is 15\.708/);
  assert.match(verdict('15.7', 'Enter the distance in kilometers.').detail, /asks km/);
  assert.equal(verdict('5\\pi', undefined, '').status, 'confirmed');
  const root = unitsOf(exercise('q2', stem, math(mn('2'), '<m:msqrt><m:mn>5</m:mn></m:msqrt>', '<m:mtext>m</m:mtext>')));
  assert.equal(judge(root, stem, 'Enter the distance in meters.', '4.47', 'sig-figs:3 last-digit:0').status, 'figures');
  assert.equal(judge(root, stem, 'Enter the distance in meters.', '4.48', 'sig-figs:3 last-digit:0').status, 'key-differs');
});

test('a short part is its exercise\'s under a closing longer than its lead-in (2.4, printed 69(a))', () => {
  const units = unitsOf(exercise('l1', `For the vectors in the earlier figure, find (a) ${math(mo('('), arrow('A'), mo('×'), arrow('F'), mo(')'), mo('·'), arrow('D'))}, and (b) ${math(arrow('D'), mo('×'), arrow('B'))}.`, 'a. 0; b. 7'));
  const stem = 'For the vectors in the figure above, find $(\\vec{\\mathbf{A}} \\times \\vec{\\mathbf{F}}) \\cdot \\vec{\\mathbf{D}}$.';
  const verdict = judge(units, stem, 'Enter the value of the product.', '0', 'whole-number');
  assert.equal(verdict?.exercise.id, 'l1(a)');
  assert.equal(verdict.status, 'confirmed');
  assert.equal(judge(units, stem, 'Enter the value of the product.', '7', 'whole-number').status, 'key-differs');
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

/* ---- round 2: the forms of the first Physics pages (December 23, 2026) ------- */

test('a key at other figures is the source\'s number only where one rounds to the other', () => {
  const reads = (printed, key, figures) => atOtherFigures(keyNumeral(printed), keyNumeral(key), figures);
  for (const [printed, key, figures] of [['1.94', '1.9', 2], ['7.24', '7.2', 2], ['211', '211.0', 4], ['30.8', '31', 2], ['134', '130', 2], ['63.5', '63', 2], ['63.5', '64', 2], ['-10.39', '-10', 2], ['5.00', '5.0', 2],
    // A print that ends in zeros is read at two figures too: 5.4's printed 41.
    ['150', '154', 3], ['110', '113', 3], ['1500', '1510', 3], ['600', '604', 3], ['-7800', '-7810', 3]]) {
    assert.equal(reads(printed, key, figures), true, `${printed} as ${key}`);
  }
  for (const [printed, key, figures] of [['3.290', '3.291', 4], ['1.94', '2.0', 2], ['63.4', '64', 2], ['134', '140', 2], ['80', '82', 2], ['15.97', '-16', 2], ['0.3', '0', 1], ['0', '0.3', 1], ['150', '156', 3], ['600', '612', 3], ['1.50\\times10^{2}', '1.54\\times10^{2}', 3], ['150', '-154', 3]]) {
    assert.equal(reads(printed, key, figures), false, `${printed} as ${key}`);
  }
});

const pageOf = (items, clause = true) => `---\ntitle: "x"\n---\n\n## Practice\n\n${items}\n\n---\n\n<small>Adapted.${clause ? ` Changes: ${FIGURES_CLAUSE}; and so on.` : ''}</small>\n`;
const fill = (question, answer, form = '') => `{{< fillin question="${question}" answer="${answer}"${form ? ` answerForm="${form}"` : ''} hint="h" >}}\n`;
const DRIVE = 'Find the distances you would have to drive straight east and then straight north to arrive at the same point.';
const moduleOf = (...exercises) => `<document xmlns="http://cnx.rice.edu/cnxml" xmlns:m="http://www.w3.org/1998/Math/MathML"><content><section class="review-problems"><title>Problems</title>${exercises.join('')}</section></content></document>`;
const section = { book: 'physics-1', localPath: FILE, sourceSection: '2.1', moduleId: 'm0' };
const run = (page, xml, deviations = []) => {
  const state = gateState(process.cwd(), deviations);
  judgeSectionPage(state, section, page, xml);
  return state;
};

test('keys at other figures are counted under the footer\'s one clause, held both ways', () => {
  const xml = moduleOf(exercise('d1', DRIVE, '1.94 km, 7.24 km'));
  const rounded = fill(`${DRIVE} Enter the distance east in kilometers.`, '1.9', 'sig-figs:2 last-digit:0');
  const exact = fill(`${DRIVE} Enter the distance east in kilometers.`, '1.94', 'sig-figs:3 last-digit:0');
  const said = run(pageOf(rounded), xml);
  assert.deepEqual(said.failures, []);
  assert.equal(said.counts.fillin.figures, 1);
  assert.ok(said.notes.some((note) => /keys "1\.9", the source's 1\.94 at the figures its data support/.test(note)));
  assert.match(run(pageOf(rounded, false), xml).failures[0].detail, /lacks the clause .*answers are given to the significant figures their data support/);
  assert.match(run(pageOf(exact), xml).failures[0].detail, /no key of the page stands at other figures/);
  assert.deepEqual(run(pageOf(exact, false), xml).failures, []);
  // The clause counts in the footer alone.
  assert.equal(run(pageOf(`${rounded}\n${FIGURES_CLAUSE}`, false), xml).failures.length, 1);
  // A wrong number under the clause is still a correction.
  assert.match(run(pageOf(fill(`${DRIVE} Enter the distance east in kilometers.`, '2.0', 'sig-figs:2')), xml).failures[0].detail, /1\.94 km/);
  const line = summaryLine({ counts: { ...said.counts }, confirmed: 1, failures: [], sections: 1, sectionsSkipped: 0 });
  assert.match(line, /fillin 1, 1 of them at other figures/);
});

test('outside a book of the footer clause the same key stays a per-item correction', () => {
  const units = unitsOf(exercise('d1', DRIVE, '1.94 km, 7.24 km'));
  const item = { type: 'fillin', question: `${DRIVE} Enter the distance east in kilometers.`, answer: '1.9', form: 'sig-figs:2', options: [], line: 1 };
  assert.equal(judgeKeyedUnit(item, units, { file: 'content/physical-sciences/chemistry/01-a/01-b.md' }).status, 'figures-differ');
  assert.equal(judgeKeyedUnit(item, units, { file: FILE }).status, 'figures');
});

const DIVE = 'A cave diver enters a long underwater tunnel. How far from the entry point is she, and what is her displacement vector relative to it?';
const dive = unitsOf(exercise('n1', DIVE, `${math(over('D', '→'), mo('='), mn('−16'), '<m:mtext>m</m:mtext>', over('u', '^'))}, 16 m`));

test('a vector along a line is its signed number, and the bare distance beside it is its own', () => {
  const signed = 'Write the displacement as a number of meters times $\\hat{\\mathbf{u}}$, and enter that number.';
  const status = (closing, answer) => judge(dive, DIVE, closing, answer, 'sig-figs:2 last-digit:0').status;
  assert.equal(status(signed, '-16'), 'confirmed');
  assert.equal(status(signed, '16'), 'key-differs');
  assert.equal(status('Enter the distance in meters.', '16'), 'confirmed');
  assert.equal(status('Enter the distance in meters.', '-16'), 'key-differs');
  assert.equal(status(signed.replace('meters', 'kilometers'), '-16'), 'key-differs');
});

const bundled = (id) => new URL(`../../sources/openstax/osbooks-university-physics-bundle/modules/${id}/index.cnxml`, import.meta.url).pathname;
const pinned = {
  skip: !existsSync(bundled('m58278')) && !process.env.ATHENAEUM_REQUIRE_SOURCES
    && 'run npm run source:fetch -- --bundle university-physics-bundle first (not checked out)',
};

test('2.2 Problem 45: radicals and multiples of π, each of five quantities told by its closing', pinned, () => {
  const units = keyedUnits(readFileSync(bundled('m58278'), 'utf8'));
  const { stem } = units.find((unit) => unit.id === 'fs-id1167132319658');
  const status = (closing, answer, form) => judge(units, stem, closing, answer, form).status;
  const radial = (point) => `Enter the radial coordinate of point $${point}$ in meters.`;
  const angle = (point) => `Enter the angle coordinate of point $${point}$ in radians, between 0 and $2\\pi$.`;
  assert.equal(status('Enter the distance between the points in meters.', '8.60', 'sig-figs:3'), 'confirmed');
  assert.equal(status(radial('A'), '4.47', 'sig-figs:3'), 'figures');
  assert.equal(status(radial('B'), '4.24', 'sig-figs:3'), 'figures');
  assert.equal(status(angle('B'), '2.356', 'sig-figs:4'), 'figures');
  // 1.647π is 5.174: 5.176 corrects it.
  assert.equal(status(angle('A'), '5.176', 'sig-figs:4'), 'key-differs');
  assert.equal(status(angle('A'), '5.174', 'sig-figs:4'), 'figures');
  // Each under another's closing.
  for (const [closing, answer] of [[radial('A'), '4.24'], [radial('B'), '4.47'], [radial('A'), '8.60'], [angle('A'), '2.356'], [angle('B'), '4.24'], ['Enter the distance between the points in meters.', '4.47']]) {
    assert.equal(status(closing, answer, 'sig-figs:3'), 'key-differs', `${answer}: ${closing}`);
  }
  assert.match(judge(units, stem, 'Enter the radial coordinate in meters.', '4.47', 'sig-figs:3').detail, /must name the point/);
});

const FIVE = '\\langle -17,-10\\rangle';
test('2.2 Problem 37: a vector the source misnames is told in one sentence, and `sourceName` binds its deviation', pinned, () => {
  const xml = readFileSync(bundled('m58278'), 'utf8');
  const { stem } = keyedUnits(xml).find((unit) => unit.id === 'fs-id1167132612418');
  const page = (name, answer) => pageOf(fill(`${stem.replace(/"/g, '”')} Enter vector $\\vec{\\mathbf{${name}}}$ in component form.`, answer, 'sig-figs:2 last-digit:0'), name !== 'E');
  assert.deepEqual(run(page('F', FIVE), xml).failures, []);
  const [failure, ...more] = run(page('E', FIVE), xml).failures;
  assert.deepEqual(more, []);
  assert.match(failure.detail, /^the closing asks vector E, and source fs-id1167132612418 prints no E: .* to one it names F/);
  const entry = { page: FILE, exercise: 'fs-id1167132612418', kind: 'key', erratum: 5420, key: FIVE, sourceName: 'F', reason: 'r' };
  const filed = run(page('E', FIVE), xml, [entry]);
  assert.deepEqual(filed.failures, []);
  assert.deepEqual(staleDeviations([entry], filed.used, [FILE]), []);
  // Another vector's name, or a wrong value under its own `key`: not excused.
  assert.equal(run(page('E', FIVE), xml, [{ ...entry, sourceName: 'D' }]).failures.length, 1);
  const wrong = '\\langle 17,-10\\rangle';
  assert.equal(run(page('E', wrong), xml, [{ ...entry, key: wrong }]).failures.length, 1);
});

test('a source answer that is the word "proof" is confirmed by an argument, and listed', () => {
  const stem = 'Show that you still arrive at the same point if the east and north legs are reversed in order.';
  const xml = moduleOf(exercise('q1', stem, 'proof'));
  const check = (model) => pageOf(`{{< selfcheck question="${stem}" hint="h" >}}\n${model}\n===CHECKS===\nthe sums are equal\n{{< /selfcheck >}}\n`, false);
  const argued = run(check('Vector addition is commutative, so the two total displacements are equal, and both trips start from the same point, so they end at the same point.'), xml);
  assert.deepEqual(argued.failures, []);
  assert.equal(argued.counts.selfcheck.proof, 1);
  assert.match(uncomparedLines(argued.uncompared).join('\n'), /1 self-check\(s\) whose source answer is only "proof", or "see" and a link[\s\S]*q1/);
  assert.match(run(check('The two are equal.'), xml).failures[0].detail, /no argument/);
});

test('a stem that asks for an example takes the sample form, its sample the source\'s whole', () => {
  const stem = 'Give an example of a nonzero vector that has a component of zero.';
  const units = unitsOf(exercise('g1', stem, 'a unit vector of the x-axis'), exercise('g2', 'Give a specific example of a vector, stating its magnitude, units, and direction.', 'answers may vary'));
  const status = (question, model) => judgeKeyedUnit({ type: 'selfcheck', question, model, options: [], figures: [], line: 1 }, units, { file: FILE });
  const lead = 'A good answer names a nonzero vector and says which of its components is zero.';
  const right = status(stem, `${lead} Sample answer: a unit vector of the $x$-axis.`);
  assert.equal(right.status, 'reworded');
  assert.equal(right.swaps, undefined);
  const other = status(stem, `${lead} Sample answer: the velocity of a car driving due north.`);
  assert.equal(other.status, 'diverges');
  assert.match(other.detail, /does not carry the example/);
  assert.equal(status(stem, `${lead} Sample answer: a unit vector of the $y$-axis.`).status, 'diverges');
  assert.equal(status('Give a specific example of a vector, stating its magnitude, units, and direction.', 'A good answer names a vector quantity and states its magnitude, its units, and its direction.').status, 'unkeyed');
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

const ADD = 'Suppose you add two vectors $\\vec{\\mathbf{A}}$ and $\\vec{\\mathbf{B}}$.';
test('2.1 Conceptual Questions 5 and 7: each item of a listed answer is held to its own question\'s reply', pinned, () => {
  const units = keyedUnits(readFileSync(bundled('m58277'), 'utf8'));
  const choice = (question, options, answer) => judgeKeyedUnit({ type: 'multiplechoice', question, options, answer, line: 1 }, units, { file: FILE }).status;
  const ways = ['parallel', 'antiparallel'];
  const way = (size) => `${ADD} What relative direction between them produces the resultant with the ${size} magnitude? Are the two vectors parallel or antiparallel?`;
  assert.equal(choice(way('greatest'), ways, 'parallel'), 'confirmed');
  assert.equal(choice(way('greatest'), ways, 'antiparallel'), 'key-differs');
  assert.equal(choice(way('smallest'), ways, 'antiparallel'), 'confirmed');
  assert.equal(choice(way('smallest'), ways, 'parallel'), 'key-differs');
  const possible = (count) => `Is it possible for ${count} vectors of different magnitudes to add to zero?`;
  for (const [count, right, wrong] of [['two', 'no', 'yes'], ['three', 'yes', 'no']]) {
    assert.equal(choice(possible(count), ['yes', 'no'], right), 'confirmed', count);
    assert.equal(choice(possible(count), ['yes', 'no'], wrong), 'key-differs', count);
  }
  const largest = (answer) => judge(units, `${ADD} What is the maximum magnitude?`, 'Enter the maximum magnitude in terms of $A$ and $B$.', answer).status;
  assert.equal(largest('A+B'), 'confirmed');
  assert.equal(largest('B+A'), 'confirmed');
  for (const wrong of ['A-B', '\\left|A-B\\right|', '0', 'AB']) assert.equal(largest(wrong), 'key-differs', wrong);
  const smallest = (answer) => judge(units, `${ADD} What is the minimum magnitude?`, 'Enter the minimum magnitude in terms of $A$ and $B$.', answer);
  assert.equal(smallest('0').status, 'confirmed');
  assert.equal(smallest('\\left|A-B\\right|').status, 'key-differs');
  assert.match(smallest('\\left|A-B\\right|').detail, /answers that question "zero"/);
});

test('2.1: |A − B| for the printed "zero" passes only by its deviation, erratum 5423', pinned, () => {
  const xml = readFileSync(bundled('m58277'), 'utf8');
  const page = (answer) => pageOf(fill(`${ADD} What is the minimum magnitude? Enter the minimum magnitude in terms of $A$ and $B$.`, answer, ''), false);
  const entry = DISCLOSED_DEVIATIONS.find((row) => row.erratum === 5423);
  assert.equal(run(page('\\left|A-B\\right|'), xml).failures.length, 1);
  assert.deepEqual(run(page('\\left|A-B\\right|'), xml, [entry]).failures, []);
  assert.equal(run(page('A-B'), xml, [entry]).failures.length, 1, 'another key is not excused');
});

test('2.1: the direction angle of G is 291°, and never the 28.2 cm of G', pinned, () => {
  const units = keyedUnits(readFileSync(bundled('m58277'), 'utf8'));
  const { stem } = units.find((unit) => unit.id === 'fs-id1167132487194');
  const angle = 'Enter the direction angle of $\\vec{\\mathbf{G}}$ in degrees, to the nearest degree, measured counterclockwise from the horizontal direction.';
  assert.equal(judge(units, stem, angle, '291', 'sig-figs:3 last-digit:1').status, 'confirmed');
  assert.equal(judge(units, stem, angle, '69', 'sig-figs:2 last-digit:1').status, 'key-differs');
  assert.equal(judge(units, stem, angle, '28', 'sig-figs:2 last-digit:1').status, 'key-differs');
  assert.equal(judge(units, stem, 'Enter the magnitude of $\\vec{\\mathbf{G}}$ in centimeters.', '28', 'sig-figs:2 last-digit:1').status, 'figures');
  assert.equal(judge(units, stem, 'Enter the magnitude of $\\vec{\\mathbf{G}}$ in centimeters.', '291', 'sig-figs:3 last-digit:1').status, 'key-differs');
});

test('2.1 Check Your Understanding 2.1: a self-check over all five parts is the exercise\'s, and one under a part still leaks', pinned, () => {
  const xml = readFileSync(bundled('m58277'), 'utf8');
  const parts = keyedUnits(xml).filter((unit) => unit.group === 'fs-id1167132485087');
  assert.equal(parts.length, 5);
  const choices = parts.map((part) => `{{< multiplechoice question="${part.stem}" answer="${/^not/.test(part.answer) ? 'not equal' : 'equal'}" hint="h" >}}\nequal\nnot equal\n{{< /multiplechoice >}}`);
  const whole = `${parts[0].lead} ${parts.map((part) => `(${part.label}) ${part.partText}`).join(' ')} Give the reason for each answer.`;
  const reasons = parts.map((part) => `(${part.label}) ${part.answer}`);
  const check = (question, model) => `{{< selfcheck question="${question}" hint="h" >}}\n${model}\n{{< /selfcheck >}}`;
  const page = (...items) => pageOf(items.join('\n\n'), false);
  const failuresOf = (...items) => run(page(...items), xml).failures.map(({ detail }) => detail);
  assert.deepEqual(failuresOf(...choices, check(whole, reasons.join('; '))), []);
  // A reply left out, or one part's reason under another's letter.
  assert.match(failuresOf(...choices, check(whole, reasons.slice(0, 4).join('; '))).join(), /leaves out \(e\)/);
  const swapped = [reasons[0], '(b) not equal because they are antiparallel', ...reasons.slice(2)].join('; ');
  assert.match(failuresOf(...choices, check(whole, swapped)).join(), /gives \(b\) as "not equal because they are antiparallel/);
  // Before the last choice its model answer gives the keys away.
  assert.match(failuresOf(...choices.slice(0, 4), check(whole, reasons.join('; ')), choices[4]).join(), /stands before another item of it/);
  // Under one part alone the leak rule holds, and a followup answers it.
  const one = check(`${parts[1].stem} Give the reason.`, parts[1].answer);
  assert.match(failuresOf(...choices, one).join(), /stands under only 1 of the 5 parts/);
  assert.deepEqual(failuresOf(choices[0], choices[1], `{{< followup >}}\n${one}\n{{< /followup >}}`, ...choices.slice(2)), []);
});

test('a key measured on a drawing has its own footer clause, and each clause is held both ways', () => {
  const xml = moduleOf(exercise('d1', DRIVE, '1.94 km, 7.24 km'));
  const east = (form) => fill(`${DRIVE} Enter the distance east in kilometers, to the nearest tenth of a kilometer.`, '1.9', form);
  const north = (key, form) => fill(`${DRIVE} Enter the distance north in kilometers.`, key, form);
  const drawn = east('sig-figs:2 last-digit:1 drawn');
  const plain = 'sig-figs:2 last-digit:0';
  const details = (items, ...clauses) => run(`${pageOf(items, false).replace('Adapted.', `Adapted. Changes: ${clauses.join('; ')}.`)}`, xml).failures.map((failure) => failure.detail);
  assert.deepEqual(details(drawn, DRAWN_CLAUSE), []);
  assert.deepEqual(details(drawn + north('7.2', plain), DRAWN_CLAUSE, FIGURES_CLAUSE), []);
  assert.deepEqual(details(north('7.2', plain), FIGURES_CLAUSE), []);
  const one = (found, pattern) => { assert.equal(found.length, 1, JSON.stringify(found)); assert.match(found[0], pattern); };
  one(details(drawn), /1 item\(s\) are measured on the learner's own drawing .* lacks the clause/);
  one(details(drawn, DRAWN_CLAUSE, FIGURES_CLAUSE), /no key of the page that is not `drawn` stands at other figures/);
  one(details(drawn + north('7.2', plain), DRAWN_CLAUSE), /^1 key\(s\) stand at other figures/);
  one(details(north('7.2', plain), FIGURES_CLAUSE, DRAWN_CLAUSE), /no item of the page declares `drawn`/);
  // The clause is owed by a drawn key that equals the print, too.
  one(details(fill(`${DRIVE} Enter the distance east in kilometers, to the nearest hundredth of a kilometer.`, '1.94', 'sig-figs:3 last-digit:2 drawn')), /lacks the clause/);
});

// ---- Chapter 1 (December 24, 2026) ------------------------------------------
const unitsIn = (id) => keyedUnits(readFileSync(bundled(id), 'utf8'));
const judged = (id, type, question, answer, { form = '', accept = '', model } = {}) => judgeKeyedUnit({
  type, question, answer, accept, form, options: [], line: 1, ...(model === undefined ? {} : { model }),
}, unitsIn(id), { file: 'content/physical-sciences/physics-1/01-units-and-measurement/02-units-and-standards.md' });

const TIME = (given) => `The following time is given in seconds: ${given} s. Use metric prefixes to rewrite it so the numerical value is greater than one but less than 1000. For example, 7.9 × 10⁻² s could be written as either 7.9 cs or 79 ms.`;
test('1.2: the name of a prefix is held to the units the source prints, and its number to that unit', pinned, () => {
  const named = (given, answer, accept) => judged('m58270', 'textin', `${TIME(given)} Enter the name of the prefix.`, answer, { accept });
  const number = (given, closing, answer, form) => judged('m58270', 'fillin', `${TIME(given)} ${closing}`, answer, { form });
  assert.equal(named('9.57 × 10⁵', 'kilo').status, 'confirmed');
  assert.equal(named('9.57 × 10⁵', 'mega').status, 'key-differs');
  assert.equal(named('9.57 × 10⁵', 'kilo', 'mega').status, 'key-differs');
  assert.equal(named('3.16 × 10⁷', 'mega').status, 'confirmed');
  // The two prints of "4.5 cs or 45 ms": both, and never one alone.
  assert.equal(named('0.045', 'centi', 'milli').status, 'confirmed');
  assert.equal(named('0.045', 'centi').status, 'key-differs');
  assert.match(named('0.045', 'milli').detail, /prefix is centi or milli/);
  assert.equal(number('9.57 × 10⁵', 'Enter the time in kiloseconds.', '957', 'sig-figs:3 last-digit:0').status, 'confirmed');
  assert.equal(number('9.57 × 10⁵', 'Enter the time in kiloseconds.', '95.7', 'sig-figs:3 last-digit:0').status, 'key-differs');
  assert.equal(number('9.57 × 10⁵', 'Enter the time in megaseconds.', '957', 'sig-figs:3 last-digit:0').status, 'key-differs');
});

test('1.2: case tells Mm from mm', pinned, () => {
  const LENGTH = 'The following length is given in meters: 7.59 × 10⁷ m. Use metric prefixes to rewrite it so the numerical value is bigger than one but less than 1000. For example, 7.9 × 10⁻² m could be written either as 7.9 cm or 79 mm. Enter the name of the prefix.';
  assert.equal(judged('m58270', 'textin', LENGTH, 'mega').status, 'confirmed');
  assert.equal(judged('m58270', 'textin', LENGTH, 'milli').status, 'key-differs');
});

test('1.2 Conceptual Question 9: the first of three parts, whose letter the source leaves out, keeps its own answer', pinned, () => {
  const parts = unitsIn('m58270').filter((unit) => unit.group === 'fs-id1168329165634');
  assert.deepEqual(parts.map((unit) => unit.label), ['a', 'b', 'c']);
  assert.match(parts[0].answer, /^Base units are defined/);
  assert.match(parts[1].answer, /^A base quantity is chosen/);
  const verdict = (part, from) => judged('m58270', 'selfcheck', parts[part].stem, undefined, { model: parts[from].answer });
  assert.equal(verdict(0, 0).status, 'verbatim');
  assert.equal(verdict(0, 1).status, 'diverges');
});

test('1.1 and 1.5: a bare power of ten is its own number, 10²⁸ and not 10', pinned, () => {
  const form = 'sig-figs:1 last-digit:0';
  const water = (answer) => judged('m58273', 'fillin', 'Assuming the human body is primarily made of water, estimate the number of molecules in it. (Note that water has a molecular mass of 18 g/mol and there are roughly $10^{24}$ atoms in a mole.) Take the mass of a person from the table of orders of magnitude, and enter the number of molecules as a power of ten.', answer, { form });
  assert.equal(water('10^{28}').status, 'confirmed');
  for (const wrong of ['10^{27}', '10^{-28}', '10', '1\\times10^{27}']) assert.equal(water(wrong).status, 'key-differs', wrong);
  const impulses = (answer) => judged('m58269', 'fillin', 'Assuming one nerve impulse must end before another can begin, what is the maximum number of nerve impulses that can be fired in 1 second? Enter the order of magnitude as a power of ten.', answer, { form });
  assert.equal(impulses('10^{3}').status, 'confirmed');
  assert.equal(impulses('10^{4}').status, 'key-differs');
});

const KINEMATICS = 'Suppose quantity $s$ is a length and quantity $t$ is a time. Suppose the quantities $v$ and $a$ are defined by $v = ds/dt$ and $a = dv/dt$.';
const ARC = 'The arc length formula says the length $s$ of arc subtended by angle $\\theta$ in a circle of radius $r$ is given by the equation $s = r\\theta$.';
const POWERS = (of) => `Enter the dimension of ${of} as a product of powers of L, M, and T.`;
test('1.4: a dimension key, and each key it accepts, is held to the dimension the source prints', pinned, () => {
  const v = (answer, accept) => judged('m58272', 'fillin', `${KINEMATICS} What is the dimension of $v$? ${POWERS('$v$')}`, answer, { accept });
  assert.equal(v('LT^{-1}').status, 'confirmed');
  for (const wrong of ['LT^{-2}', 'LT', 'L', 'MLT^{-1}']) assert.equal(v(wrong).status, 'key-differs', wrong);
  assert.match(v('LT^{-1}', 'L').detail, /accepts the dimension "L"/);
  const angle = (answer, accept) => judged('m58272', 'fillin', `${ARC} What are the dimensions of $\\theta$? ${POWERS('$\\theta$')}`, answer, { accept });
  assert.equal(angle('L^{0}', '1').status, 'confirmed');
  assert.equal(angle('1', 'L^{0};;M^{0}').status, 'confirmed', 'a fill-in\'s `;;` list, member by member');
  assert.equal(angle('L').status, 'key-differs');
  assert.equal(angle('L^{0}', '1;;L').status, 'key-differs');
  // The integrals differ in one letter, and each is held to its own part.
  const integral = (letter, answer) => judged('m58272', 'fillin', `${KINEMATICS} What are the dimensions of $\\int ${letter}\\,dt$? ${POWERS(`$\\int ${letter}\\,dt$`)}`, answer);
  assert.equal(integral('v', 'L').status, 'confirmed');
  assert.equal(integral('a', 'LT^{-1}').status, 'confirmed');
  assert.equal(integral('v', 'LT^{-1}').status, 'key-differs');
  assert.equal(integral('a', 'L').status, 'key-differs');
});

test('Chapter 1, printed 81: parts that differ by the case of a letter are each held to their own dimension and SI unit', pinned, () => {
  const stem = (symbol) => `Consider the equation $s = s_0 + v_0t + a_0t^2/2 + j_0t^3/6 + S_0t^4/24 + ct^5/120$, where $s$ is a length and $t$ is a time. What are the dimensions and SI units of $${symbol}$?`;
  const dimension = (symbol, answer) => judged('m58275', 'fillin', `${stem(symbol)} ${POWERS(`$${symbol}$`)}`, answer);
  const units = ['m', 'm/s', 'm/s²', 'm/s³', 'm/s⁴', 'm/s⁵'];
  // (The choice asks the units alone, and is the part's all the same.)
  const unit = (symbol, answer, question = stem(symbol).replace('dimensions and SI units', 'SI units')) => judgeKeyedUnit({ type: 'multiplechoice', question, answer, accept: '', form: '', options: units, line: 1 },
    unitsIn('m58275'), { file: FILE });
  const keys = [['s_0', 'L', 'm'], ['v_0', 'LT^{-1}', 'm/s'], ['a_0', 'LT^{-2}', 'm/s²'], ['j_0', 'LT^{-3}', 'm/s³'], ['S_0', 'LT^{-4}', 'm/s⁴'], ['c', 'LT^{-5}', 'm/s⁵']];
  keys.forEach(([symbol, key, si], k) => {
    const [, otherKey, otherSi] = keys[(k + 1) % keys.length];
    assert.equal(dimension(symbol, key).status, 'confirmed', symbol);
    assert.equal(unit(symbol, si).status, 'confirmed', symbol);
    assert.equal(unit(symbol, si, `${stem(symbol)} What are the SI units of $${symbol}$?`).status, 'confirmed', symbol);
    assert.equal(dimension(symbol, otherKey).status, 'key-differs', symbol);
    assert.notEqual(unit(symbol, otherSi).status, 'confirmed', symbol);
  });
});

test('1.4: parts that are equations are each held to their own reply, one by one and in one self-check', pinned, () => {
  const xml = readFileSync(bundled('m58272'), 'utf8');
  const GIVEN = 'Consider the physical quantities $s$, $v$, $a$, and $t$ with dimensions $[s] = \\text{L}$, $[v] = \\text{LT}^{-1}$, $[a] = \\text{LT}^{-2}$, and $[t] = \\text{T}$.';
  const equations = ['$v^2 = 2as$', '$s = vt^2 + 0.5at^2$', '$v = s/t$', '$a = v/t$'];
  const items = (keys) => equations.map((equation, k) => `{{< multiplechoice question="${GIVEN} Determine whether the following equation is dimensionally consistent: ${equation}." answer="${keys[k]}" hint="h" >}}\nyes\nno\n{{< /multiplechoice >}}`).join('\n\n');
  const L2 = '$\\text{L}^2\\text{T}^{-2}$';
  const replies = [`Yes, both terms have dimension ${L2}.`, 'No.', 'Yes, both terms have dimension $\\text{LT}^{-1}$.', 'Yes, both terms have dimension $\\text{LT}^{-2}$.'];
  const whole = (order) => `{{< selfcheck question="${GIVEN} Determine whether each of the following equations is dimensionally consistent. ${equations.map((equation, k) => `(${'abcd'[k]}) ${equation}`).join('; ')}." hint="h" >}}\n${order.map((from, k) => `(${'abcd'[k]}) ${replies[from]}`).join(' ')}\n{{< /selfcheck >}}`;
  const failuresOf = (keys, order) => {
    const state = gateState(process.cwd(), []);
    judgeSectionPage(state, { ...section, sourceSection: '1.4', moduleId: 'm58272' }, pageOf(`${items(keys)}\n\n${whole(order)}`, false), xml);
    return state.failures.map(({ detail }) => detail);
  };
  const right = ['yes', 'no', 'yes', 'yes'];
  assert.deepEqual(failuresOf(right, [0, 1, 2, 3]), []);
  assert.equal(failuresOf(['yes', 'yes', 'yes', 'yes'], [0, 1, 2, 3]).length, 1, 'a wrong choice');
  assert.notDeepEqual(failuresOf(right, [1, 0, 2, 3]), [], 'two replies swapped');
});

test('1.5: a self-check on an estimate gives the source\'s as its sample, whole', pinned, () => {
  const stem = 'A floating-point operation is a single arithmetic operation such as addition, subtraction, multiplication, or division. Estimate the maximum number of floating-point operations a human being could possibly perform in a lifetime.';
  const xml = readFileSync(bundled('m58273'), 'utf8');
  const failuresOf = (sample) => {
    const state = gateState(process.cwd(), []);
    judgeSectionPage(state, { ...section, sourceSection: '1.5', moduleId: 'm58273' }, pageOf(`{{< selfcheck question="${stem}" hint="h" >}}\nA good answer states a rate at which a person could perform the operations and gives the total as an order of magnitude.${sample}\n{{< /selfcheck >}}`, false), xml);
    return state.failures.map(({ detail }) => detail).join('\n');
  };
  const sample = (power) => ` Sample answer: A reasonable estimate might be one operation per second for a total of $10^{${power}}$ in a lifetime.`;
  assert.equal(failuresOf(sample(9)), '');
  assert.match(failuresOf(sample(12)), /does not carry the estimate source fs-id1168326791766\(a\) gives/);
  assert.match(failuresOf(''), /only \d+% of the model answer's words come from source solution/);
});

test('1.4: a part that asks its own equation, without the source\'s "Determine whether…", is held to that part, and an equation of no exercise is not', pinned, () => {
  const units = unitsIn('m58272');
  const GIVEN = 'Consider the physical quantities $s$, $v$, $a$, and $t$ with dimensions ${[s] = \\text{L}}$, ${[v] = \\text{LT}^{-1}}$, ${[a] = \\text{LT}^{-2}}$, and ${[t] = \\text{T}}$.';
  const status = (equation, key) => judgeKeyedUnit(
    pageItems(`{{< multiplechoice question="${GIVEN} Is the equation ${equation} dimensionally consistent?" answer="${key}" hint="h" >}}\nyes\nno\n{{< /multiplechoice >}}`)[0],
    units, { file: 'content/physical-sciences/physics-1/01-units-and-measurement/04-dimensional-analysis.md' },
  )?.status;
  for (const [equation, key] of [['$v^2 = 2as$', 'yes'], ['$s = vt^2 + 0.5at^2$', 'no'], ['$v = s/t$', 'yes'], ['$a = v/t$', 'yes']]) {
    assert.equal(status(equation, key), 'confirmed', equation);
    assert.equal(status(equation, key === 'yes' ? 'no' : 'yes'), 'key-differs', equation);
  }
  assert.equal(status('$v^3 = 7as$', 'yes'), undefined, 'it is no part of the exercise');
});

test('1.4: an item whose stem drifted from its exercise fails, and an author\'s own item does not', pinned, () => {
  const xml = readFileSync(bundled('m58272'), 'utf8');
  const localPath = 'content/physical-sciences/physics-1/01-units-and-measurement/04-dimensional-analysis.md';
  const GIVEN = 'Consider the physical quantities $s$, $v$, $a$, and $t$ with dimensions ${[s] = \\text{L}}$, ${[v] = \\text{LT}^{-1}}$, ${[a] = \\text{LT}^{-2}}$, and ${[t] = \\text{T}}$.';
  const choice = (question, key = 'yes') => `{{< multiplechoice question="${question}" answer="${key}" hint="h" >}}\nyes\nno\n{{< /multiplechoice >}}`;
  const part = (equation, key) => choice(`${GIVEN} Is the equation ${equation} dimensionally consistent?`, key);
  const failuresOf = (items, book = 'physics-1') => {
    const state = gateState(process.cwd(), []);
    judgeSectionPage(state, { ...section, book, localPath, sourceSection: '1.4', moduleId: 'm58272' }, pageOf(items.join('\n\n'), false), xml);
    return state.failures.map(({ detail }) => detail);
  };
  const parts = [part('$v^2 = 2as$', 'yes'), part('$s = vt^2 + 0.5at^2$', 'no')];
  const own = choice('A quantity has the same dimension on both sides of an equation, and a term of the equation is the sine of a length. Can the equation be right?', 'no');
  assert.deepEqual(failuresOf(parts), []);
  assert.deepEqual(failuresOf([...parts, own]), [], 'the author\'s own item, after the exercise');
  // The equation of no part, under the exercise's givens: alone, after its items, and between them.
  const drifted = part('$v^3 = 7as$', 'yes');
  for (const items of [[drifted], [...parts, drifted], [parts[0], drifted, parts[1]]]) {
    const found = failuresOf(items);
    assert.equal(found.length, 1);
    assert.match(found[0], /reads as no exercise of m58272, so its key is compared with nothing, but it .*fs-id1168328369689/);
  }
  assert.match(failuresOf([parts[0], own, parts[1]])[0], /stands between two items of fs-id1168328369689/);
});

test('driftedFrom: the four signs, and what is none of them', () => {
  const sources = [{ id: 'e1(a)', group: 'e1', lead: 'A trapper walks a 5.0-km straight-line distance from her cabin to the lake.', stem: 'A trapper walks a 5.0-km straight-line distance from her cabin to the lake. Determine the east and north components of her displacement vector.' }];
  const row = (question, exercise = null, line = 1) => ({ item: { question, line }, exercise });
  const sign = (question, others = []) => { const own = row(question); return driftedFrom(own, [...others, own], sources)?.sign ?? null; };
  assert.match(sign('A trapper walks a 5.0-km straight-line distance from her cabin to the lake. How tired is she?'), /opens with a sentence of the stem of e1\(a\)/);
  assert.match(sign('After lunch the trapper walks a 5.0-km straight-line distance from the lake to her cabin and stops.'), /prints the lead-in of e1/);
  assert.match(sign('Determine the east component and the north component of the displacement vector of a hiker who walks a straight-line distance to the lake.'), /reads like the stem of e1\(a\)/);
  assert.match(sign('Two boats leave one harbor at noon on a calm day. Which is faster?', [row('Two boats leave one harbor at noon on a calm day. How far apart are they?', 'e2', 9)]), /the item of e2 at line 9 opens with/);
  assert.equal(sign('Is the straight-line displacement vector from her cabin to the lake east or north?'), null, 'short, and on the subject');
  assert.equal(sign('A vector is multiplied by a negative scalar. Which term describes the resulting vector in relation to the original vector?'), null);
});

test('9.1: the key of a part answered "same as a." is held to (a)\'s', pinned, () => {
  const question = 'A skater of mass 40 kg is carrying a box of mass 5 kg. The skater has a speed of 5 m/s with respect to the floor and is gliding without any friction on a smooth surface. Find the momentum of the box with respect to the floor after the skater puts the box down on the frictionless skating surface. Enter the magnitude of the momentum in kilogram-meters per second.';
  const verdict = (answer) => judgeKeyedUnit({ type: 'fillin', question, answer, form: '', options: [], line: 1 }, unitsIn('m58318'), { file: FILE });
  assert.equal(verdict('25').exercise.id, 'fs-id1167132331463(b)');
  assert.equal(verdict('25').status, 'confirmed');
  assert.equal(verdict('26').status, 'key-differs');
});
