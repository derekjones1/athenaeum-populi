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
  CHAPTER_LEVEL_CLASSES, CHECK_UNDERSTANDING_CLASS, KEYED_ONLY_BOOKS, askedMeasures, closingMeasure, keyedUnits, letteredAnswer,
  measuredQuantities, owedMeasures, sameMeasure, sequentialParts, twoMeasures, unitPrint, workedExampleUnits, workedExamples,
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
