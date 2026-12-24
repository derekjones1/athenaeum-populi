/**
 * University Physics Volume 1 read as keyed units (Physics 1 gate rulings,
 * December 23, 2026): the pinned Sections 2.1 (m58277) and 2.2 (m58278), and
 * the shapes of a measured answer on fixtures. Sections 2.1 and 2.2 are the
 * pilot, and no Physics page was on disk when the reader was written.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import {
  CHAPTER_LEVEL_CLASSES, CHECK_UNDERSTANDING_CLASS, KEYED_ONLY_BOOKS, askedMeasures, closingMeasure, exactCoordinate, keyedUnits, letteredAnswer,
  measuredQuantities, owedMeasures, sameMeasure, sequentialParts, twoMeasures, unitPrint, workedExampleUnits, workedExamples, angleOfAsked, listedReplies, listedReply, unitFor,
  dimensionOf, prefixOf,
} from './keyed-units.mjs';

const modules = new URL('../../sources/openstax/osbooks-university-physics-bundle/modules/', import.meta.url).pathname;
const pinned = {
  skip: !existsSync(modules) && !process.env.ATHENAEUM_REQUIRE_SOURCES
    && 'run npm run source:fetch -- --bundle university-physics-bundle first (not checked out)',
};
const moduleXml = (id) => readFileSync(path.join(modules, id, 'index.cnxml'), 'utf8');
const keyedOf = (id) => new Map(keyedUnits(moduleXml(id)).filter((unit) => unit.keyed).map((unit) => [unit.id, unit]));
/** A quantity as one string: "35.7 ° west of north", "D ⟨i −5.0, j −3.0⟩ cm". */
const said = (entry) => [
  entry.label, entry.kind === 'vector' ? `⟨${[...entry.components].map(([axis, numeral]) => `${axis} ${numeral.printed}`).join(', ')}⟩` : entry.numeral?.printed ?? entry.tex,
  unitPrint(entry.unit), entry.direction,
].filter(Boolean).join(' ');
const quantities = (unit) => measuredQuantities(unit.measured).map(said);

test('Physics 1 is a keyed-only book, and its chapter-level sets are named apart', () => {
  assert.ok(KEYED_ONLY_BOOKS.includes('physics-1'));
  assert.deepEqual([...CHAPTER_LEVEL_CLASSES], ['review-additional-problems', 'review-challenge']);
});

test('2.2: a lettered problem answered "a. …; b. …" gives each part its own answer', pinned, () => {
  const units = keyedOf('m58278');
  const a = units.get('fs-id1167132487189(a)');
  const b = units.get('fs-id1167132487189(b)');
  assert.equal(a.answer, '1.94 km, 7.24 km');
  assert.equal(b.answer, 'proof');
  assert.equal(a.cls, 'review-problems');
  assert.deepEqual(quantities(a), ['1.94 km', '7.24 km']);
  assert.deepEqual(quantities(b), []);
});

test('2.2: a Check Your Understanding note is a unit by its exercise id, its vector read by component', pinned, () => {
  const units = keyedOf('m58278');
  const fly = units.get('fs-id1167132406917');
  assert.equal(fly.cls, CHECK_UNDERSTANDING_CLASS);
  assert.equal(quantities(fly)[0], 'D ⟨i −5.0, j −3.0⟩ cm');
  assert.deepEqual(quantities(units.get('fs-id1167128918786')), ['D ⟨i −20⟩ m']);
  assert.deepEqual(quantities(units.get('fs-id1167132502120')), ['5.83 cm', '211 °']);
  assert.deepEqual(quantities(units.get('fs-id1167128919148')), ['35.2 m/s', '126.7 km/h']);
  assert.equal([...units.values()].filter((unit) => unit.cls === CHECK_UNDERSTANDING_CLASS).length, 4);
});

test('9.1: parts set as a lettered list are parts, each with its own answer (printed 19)', pinned, () => {
  const units = keyedOf('m58318');
  assert.ok(!units.has('fs-id1167132331463'), 'the exercise is no longer one unit with no question in it');
  const [a, b] = ['(a)', '(b)'].map((label) => units.get(`fs-id1167132331463${label}`));
  assert.match(a.lead, /^A skater of mass 40 kg .* smooth surface\.$/);
  assert.equal(a.partText, 'Find the momentum of the box with respect to the floor.');
  assert.equal(b.partText, 'Find the momentum of the box with respect to the floor after she puts the box down on the frictionless skating surface.');
  assert.deepEqual([a.answer, b.answer], ['magnitude: 25 kg · m/s', 'same as a.']);
  assert.deepEqual(quantities(a), ['25 kg·m/s']);
});

test('a lettered list in a stem: its closing, its image, and the lists that are not read', () => {
  const module = (stem, solution = 'a. 4 m; b. 5 m') => `<document xmlns="http://cnx.rice.edu/cnxml"><metadata/><content><section class="review-problems"><exercise id="x"><problem>${stem}</problem><solution><para>${solution}</para></solution></exercise></section></content></document>`;
  const list = (attributes) => `<list ${attributes}><item>Find the height.</item><item>Find the width.</item></list>`;
  const lettered = 'list-type="enumerated" number-style="lower-alpha"';
  const read = (stem) => keyedUnits(module(stem));
  // A paragraph after the list is the closing, no words of part (b) (9.114's Challenge Problem).
  const closed = read(`<para>A box is dropped.</para><media><image src="Box.jpg"/></media>${list(lettered)}<para>Neglect the air.</para>`);
  assert.deepEqual(closed.map((unit) => [unit.id, unit.partText, unit.answer]), [['x(a)', 'Find the height.', '4 m'], ['x(b)', 'Find the width.', '5 m']]);
  assert.match(closed[1].stem, /Find the width\. Neglect the air\.$/);
  // The list inside the paragraph reads the same.
  assert.deepEqual(read(`<para>A box is dropped. ${list(lettered)}</para>`).map((unit) => unit.id), ['x(a)', 'x(b)']);
  // A bulleted or numbered list letters nothing, and stays out of the stem.
  for (const other of ['list-type="bulleted"', 'list-type="enumerated" number-style="arabic"', 'list-type="enumerated"']) {
    const units = read(`<para>A box is dropped.</para>${list(other)}`);
    assert.deepEqual(units.map((unit) => [unit.id, unit.stem]), [['x', 'A box is dropped.']], other);
  }
});

test('2.1: magnitude, direction, and compass components, and what a parenthesis only restates', pinned, () => {
  const units = keyedOf('m58277');
  const walk = units.get('fs-id1167132559167');
  assert.deepEqual(quantities(walk).slice(0, 2), ['30.8 m', '35.7 ° west of north']);
  assert.deepEqual(owedMeasures(walk.measured).map(said), ['30.8 m', '35.7 ° west of north']);
  assert.deepEqual(owedMeasures(units.get('fs-id1167132546070').measured).map(said), ['3.8 km east', '3.2 km north', '7.0 km']);
});

test('2.1 and 2.2: an exercise the source prints no answer for is no keyed unit', pinned, () => {
  for (const id of ['m58277', 'm58278']) {
    const xml = moduleXml(id);
    const bare = [...xml.matchAll(/<exercise id="([^"]+)"[\s\S]*?<\/exercise>/g)].filter((match) => !match[0].includes('<solution')).map((match) => match[1]);
    assert.ok(bare.length > 5, id);
    const keyed = new Set([...keyedOf(id).values()].map((unit) => unit.group ?? unit.id));
    assert.deepEqual(bare.filter((exercise) => keyed.has(exercise)), [], id);
  }
});

test('the last module of Chapter 2 gives its chapter-level exercises as units that carry their class', pinned, () => {
  const classes = new Set([...keyedOf('m58280').values()].map((unit) => unit.cls));
  for (const cls of [...CHAPTER_LEVEL_CLASSES, 'review-problems', CHECK_UNDERSTANDING_CLASS]) assert.ok(classes.has(cls), cls);
});

test('a worked example ends its question before Strategy and its answer before Significance', pinned, () => {
  for (const [id, count] of [['m58277', 2], ['m58278', 5]]) {
    const examples = workedExamples(moduleXml(id));
    assert.equal(examples.length, count, id);
    for (const example of examples) {
      assert.doesNotMatch(example.stem, /\bStrategy\b/, example.id);
      assert.doesNotMatch(example.answer, /\bSignificance\b/, example.id);
    }
    assert.ok(workedExampleUnits(moduleXml(id)).every((unit) => typeof unit.measured === 'string'));
  }
});

test('"a. …" is a part label in an answer only, and only from a in order', () => {
  assert.deepEqual(letteredAnswer('a. 1.94 km, 7.24 km; b. proof', ['a', 'b']).parts.map((part) => part.text.replace(/[;,]\s*$/, '')), ['1.94 km, 7.24 km', 'proof']);
  assert.equal(sequentialParts('Point a. is above point b. on the line.'), null);
  assert.equal(sequentialParts('b. 3 m; a. 2 m', { answer: true }), null);
});

test('the closing sentence tells the quantities of one answer apart', () => {
  const walk = measuredQuantities('30.8 m, $35.7 °$ west of north (equivalently, $54.2 °$ north of west)');
  const asked = (list, closing) => askedMeasures(list, `Find it. ${closing}`).left.map((entry) => entry.numeral.printed);
  assert.deepEqual(asked(walk, 'Enter the distance, in meters.'), ['30.8']);
  assert.deepEqual(asked(walk, 'Enter the angle, in degrees.'), ['35.7']);
  const compass = measuredQuantities('3.8 km east, 3.2 km north, 7.0 km');
  assert.deepEqual(asked(compass, 'Enter the displacement to the east, in kilometers.'), ['3.8']);
  assert.deepEqual(asked(compass, 'Enter the displacement to the north, in kilometers.'), ['3.2']);
  assert.deepEqual(asked(compass, 'Enter the total distance, in kilometers.'), ['7.0']);
  const vector = measuredQuantities('$\\vec{D} = ( -5.0 \\hat{i} - 3.0 \\hat{j} ) \\text{cm}$');
  assert.deepEqual(asked(vector, 'Enter the $y$-component, in centimeters.'), ['−3.0']);
});

test('a coordinate printed as a radical or a multiple of π has its value', () => {
  const value = (member) => { const read = exactCoordinate(member); return read && [Number(`${read.numeral.negative ? '-' : ''}${read.numeral.mantissa}e${read.numeral.exponent}`).toFixed(4), read.unit, read.numeral.printed]; };
  assert.deepEqual(value('2 \\sqrt{5} \\text{m}'), ['4.4721', 'm1', '2√5']);
  assert.deepEqual(value('1.647 \\pi'), ['5.1742', 'rad1', '1.647π']);
  assert.deepEqual(value('-\\pi'), ['-3.1416', 'rad1', '−π']);
  for (const other of ['2 \\sqrt{g h}', '\\pi r', '3', '\\theta']) assert.equal(exactCoordinate(other), null, other);
});

test('units are read as an author writes them, and one value in two units is one quantity', () => {
  for (const [written, unit] of [['meters per second', 'm/s'], ['m/s²', 'm/s²'], ['$\\text{m/s}^{2}$', 'm/s²'], ['m·s⁻¹', 'm/s'], ['degrees', '°'], ['N·m', 'N·m'], ['kg/(m·s)', 'kg/(m·s)']]) {
    assert.equal(unitPrint(closingMeasure(`Find it. Enter the value in ${written}.`)), unit, written);
  }
  const speeds = '$35.2 \\text{m/s} = 126.7 \\text{km/h}$';
  const [first, second] = measuredQuantities(speeds);
  assert.ok(sameMeasure(first, second));
  assert.equal(twoMeasures(speeds, 'What is the speed in m/s and in km/h?').length, 2);
  assert.deepEqual(twoMeasures(speeds, 'What is the speed?'), []);
});

test('2.1: a list of words answers a stem\'s questions one by one, and a list of quantities is none', pinned, () => {
  const units = keyedOf('m58277');
  const add = units.get('fs-id1167132352997');
  assert.deepEqual(listedReplies(add).replies, ['parallel', 'sum of magnitudes', 'antiparallel', 'zero']);
  const lead = 'Suppose you add two vectors $\\vec{\\mathbf{A}}$ and $\\vec{\\mathbf{B}}$.';
  const smallest = `${lead} What is the minimum magnitude? Enter the minimum magnitude in terms of $A$ and $B$.`;
  assert.equal(listedReply(add, smallest), 'zero');
  assert.equal(unitFor(smallest, [...units.values()], { type: 'fillin' })?.id, add.id);
  // Without the stem's own opening the question names no exercise.
  assert.equal(unitFor('What is the minimum magnitude? Enter it.', [...units.values()], { type: 'fillin' }), null);
  // Two of its questions, or none in its words: no one reply.
  assert.equal(listedReply(add, `${lead} What is the maximum magnitude? What is the minimum magnitude?`), null);
  assert.equal(listedReply(add, `${lead} How small can the resultant be?`), null);
  assert.equal(listedReplies(units.get('fs-id1167132473641')), null, '16 m; D = −16 m û');
  assert.equal(listedReplies(units.get('fs-id1167132559167')), null, '30.8 m, 35.7° west of north');
});

test('2.1: "the direction angle of G" is θ_G, and the magnitude of G is G', pinned, () => {
  const quantitiesOf = measuredQuantities(keyedOf('m58277').get('fs-id1167132487194').measured);
  const left = (closing) => askedMeasures(quantitiesOf, closing).left.map(said);
  assert.equal(angleOfAsked('Enter the direction angle of $\\vec{\\mathbf{G}}$ in degrees.'), 'G');
  assert.equal(angleOfAsked('Enter the angle in degrees, measured west of north.'), null);
  assert.deepEqual(left('Enter the direction angle of $\\vec{\\mathbf{G}}$ in degrees.'), left('Enter the angle $\\theta_G$ in degrees.'));
  assert.match(left('Enter the direction angle of $\\vec{\\mathbf{G}}$ in degrees.').join(), /291/);
  assert.match(left('Enter the magnitude of $\\vec{\\mathbf{G}}$ in centimeters.').join(), /^(?!.*291).*28\.2/);
  // One vector's angle is never another's.
  assert.doesNotMatch(left('Enter the direction angle of $\\vec{\\mathbf{H}}$.').join(), /28\.2/);
});

test('a bare power of ten, a prefixed unit, and a letter that only looks like one', () => {
  const read = (measured) => measuredQuantities(measured).map(said);
  assert.deepEqual(measuredQuantities('$10^{28}$ atoms').map(({ numeral }) => [numeral.mantissa, numeral.exponent].join()), ['1,28']);
  assert.deepEqual(read('957 ks'), ['957 ks']);
  assert.deepEqual(read('75.9 Mm'), ['75.9 Mm']);
  assert.notDeepEqual(read('75.9 Mm'), read('75.9 mm'));
  // A weight is no megagram: "F = Mg tan θ" keeps its letters.
  assert.match(JSON.stringify(measuredQuantities('$F = \\text{Mg} \\tan \\theta$').map((entry) => entry.tex ?? entry.unit)), /Mg/);
  // One value written twice in one unit is one quantity, two values are two.
  assert.equal(owedMeasures('$4.79 \\times 10^{2}$ Mg or 479 Mg').length <= 1, true);
  assert.equal(owedMeasures('470 Mg, 479 Mg').length, 2);
});

test('prefixOf and dimensionOf read a unit and a dimension, whatever its order or spelling', () => {
  assert.deepEqual(['ks', 'Ms', 'ms', 'Mm', 'cs', 'Eg', 'ng', 'Tm'].map((unit) => prefixOf(`${unit}1`)), ['kilo', 'mega', 'milli', 'mega', 'centi', 'exa', 'nano', 'tera']);
  assert.deepEqual(['m1 s-1', 'min1', 'mol1', ''].map(prefixOf), [null, null, null, null]);
  assert.equal(dimensionOf('LT^{-1}'), dimensionOf('T^{-1}L'));
  assert.equal(dimensionOf('L^{0}'), dimensionOf('1'));
  assert.notEqual(dimensionOf('LT^{-1}'), dimensionOf('LT^{-2}'));
});
