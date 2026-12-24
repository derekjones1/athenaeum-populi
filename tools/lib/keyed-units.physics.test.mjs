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
  dimensionOf, prefixOf, sharedEnding,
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

const fillinPart = (id, scope, question) => unitFor(question, keyedUnits(moduleXml(id), { scope }), { type: 'fillin', options: [] })?.id;

test('3.5: what the source prints after the last time is every part\'s, and the ball of printed 66 is not the rock of 67', pinned, () => {
  const [ball, rock] = ['fs-id1168325735578', 'fs-id1168328277363'];
  const closings = {
    [rock]: ['for a rock thrown straight down with an initial velocity of 14.0 m/s from the Verrazano Narrows Bridge in New York City', 'The roadway of this bridge is 70.0 m above the water.'],
    [ball]: ['for a ball thrown straight up with an initial velocity of 15.0 m/s', 'Take the point of release to be $y_0 = 0$.'],
  };
  const times = { a: '0.500 s', b: '1.00 s', c: '1.50 s', d: '2.00 s', e: '2.50 s' };
  for (const [exercise, [thrown, given]] of Object.entries(closings)) {
    for (const [label, time] of Object.entries(times).filter(([letter]) => exercise === rock || letter !== 'e')) {
      for (const question of [
        `Calculate the displacement and velocity at a time of ${time} ${thrown}. ${given} Enter the displacement in meters.`,
        `Calculate the velocity at $t = ${time.replace(' s', '\\ \\text{s}')}$ ${thrown}. Enter the velocity in meters per second.`,
        `A ${thrown.replace(/^for a (\w+)/, '$1 is')}. ${given} What is the displacement at ${time}? Enter it in meters.`,
      ]) assert.equal(fillinPart('m58286', 'section', question), `${exercise}(${label})`, question);
    }
  }
});

test('9.1: a part that goes on from another\'s words is the one a question that goes on asks (printed 19), and "same as a." is (a)\'s answer', pinned, () => {
  const given = 'A skater of mass 40 kg is carrying a box of mass 5 kg. The skater has a speed of 5 m/s with respect to the floor and is gliding without any friction on a smooth surface. Find the momentum of the box with respect to the floor';
  const ask = (rest) => fillinPart('m58318', 'section', `${given}${rest}. Enter the magnitude of the momentum in kilogram-meters per second.`);
  assert.equal(ask(''), 'fs-id1167132331463(a)');
  assert.equal(ask(' after she puts the box down on the frictionless skating surface'), 'fs-id1167132331463(b)');
  assert.equal(ask(' after the skater puts the box down on the frictionless skating surface'), 'fs-id1167132331463(b)');
  const units = keyedOf('m58318');
  assert.equal(units.get('fs-id1167132331463(b)').measured, units.get('fs-id1167132331463(a)').measured);
});

test('Chapter 17, printed 135: the noun after a pair of parts is both parts\'', pinned, () => {
  const given = 'Suppose that the sound level from a source is 75 dB and then drops to 52 dB, with a frequency of 600 Hz.';
  const asks = { a: 'initial sound intensity', b: 'final sound intensity', c: 'initial sound wave amplitude', d: 'final sound wave amplitude' };
  for (const [label, asked] of Object.entries(asks)) {
    for (const words of [asked, asked.replace('intensity', 'intensities').replace('amplitude', 'amplitudes')]) {
      assert.equal(fillinPart('m58382', 'chapter', `${given} Determine the ${words}. The air temperature is 24.00 °C and the air density is 1.184 kg/m³. Enter it.`), `fs-id1165039103690(${label})`, words);
    }
  }
});

test('sharedEnding divides only a list of one kind of number, or a named pair', () => {
  const read = (stem) => { const parts = sharedEnding(sequentialParts(stem)); return [parts.parts.map((part) => part.text), parts.closing ?? null]; };
  assert.deepEqual(read('Find the speed at (a) 2 s, (b) 4 s, and (c) 6 s after it is dropped.'), [['2 s', '4 s', '6 s'], 'after it is dropped.']);
  // A last part whose own words tell it apart, another unit, and parts that are phrases stay as they stand.
  for (const stem of [
    'What are the positions of a particle (a) 5.0 m directly above the origin and (b) 2.0 m below the origin?',
    'Find the speed at (a) 2 s, (b) 4 m, and (c) 6 s after it is dropped.',
    'Calculate (a) the work of the applied force, (b) the work of friction, and (c) the total work.',
    'Find the (a) amplitude, (b) wave number, and (c) period of the wave.',
  ]) assert.deepEqual(sharedEnding(sequentialParts(stem)), sequentialParts(stem), stem);
});

test('a fraction whose unit holds a power is one unit: μW/m² (17, printed 135)', pinned, () => {
  const units = new Map(keyedUnits(moduleXml('m58382'), { scope: 'chapter' }).map((unit) => [unit.id, unit]));
  assert.deepEqual(['a', 'b', 'c', 'd'].map((label) => quantities(units.get(`fs-id1165039103690(${label})`)).at(-1)), ['I 31.62 μW/m²', 'I 0.16 μW/m²', 's_max 104.39 μm', 's_max 7.43 μm']);
  assert.deepEqual(measuredQuantities('$I = 4.0 \\frac{\\text{kg}^{2}}{\\text{m}^{3}}$').map(said).length, 1);
});

test('an equation the words before it substitute into is read apart from the value they give (3.2\'s first example)', pinned, () => {
  const nine = workedExamples(moduleXml('m58283')).flatMap((one) => measuredQuantities(one.measured)).filter((entry) => entry.numeral?.printed === '9.0');
  assert.ok(nine.length > 0 && nine.every((entry) => unitPrint(entry.unit) === 'm/s'));
  const said90 = measuredQuantities('Substituting $t = 2.0 \\text{s}$ into this equation gives $v ( 2.0 \\text{s} ) = [ 3.0 + 1.5 ( 2.0 )^{2} ] \\text{m/s} = 9.0 \\text{m/s}$. ; ').filter((entry) => !entry.step).map(said);
  assert.deepEqual(said90, ['t 2.0 s', 'v(2.0s) 9.0 m/s']);
});

test('every worked example is listed, one with no part titled Solution too (5.5, 6.3, 10.5, 13.2)', pinned, () => {
  for (const id of ['m58299', 'm58305', 'm58330', 'm58346']) {
    const xml = moduleXml(id);
    assert.equal(workedExamples(xml).length, [...xml.matchAll(/<example\b/g)].length, id);
  }
  const example = workedExamples(moduleXml('m58346')).find((one) => one.id === 'fs-id1168327872551');
  assert.ok(example?.answer, 'an untitled paragraph after the Strategy');
  // Only University Physics: elsewhere an example with no Solution is not one the tool can read.
  const bare = '<document xmlns="http://cnx.rice.edu/cnxml"><content><example id="e"><para><title>T</title>How far?</para><para><title>Strategy</title>Think.</para><para>It is 5.</para></example></content></document>';
  assert.deepEqual(workedExamples(bare), []);
});

test('the quantities a part owes: every one its question asks, and none that is given, worked through, or said again', pinned, () => {
  const owed = (id, unitId, scope) => {
    const unit = keyedUnits(moduleXml(id), scope ? { scope } : {}).find((one) => one.id === unitId);
    return owedMeasures(unit.measured, unit.stem).map(said);
  };
  // A position and a velocity (3.5's printed 67).
  assert.deepEqual(owed('m58286', 'fs-id1168328277363(a)').map((one) => one.replace(/^\S+ /, '')), ['−8.23 m', '−18.9 m/s']);
  // A vector, its magnitude, and its angle (2.3's printed 47).
  assert.equal(owed('m58279', 'fs-id1167132251647(a)').length, 3);
  // A distance and the coordinates of two points (2.2).
  assert.equal(owed('m58278', 'fs-id1167132303332').length, 5);
  assert.equal(owed('m58278', 'fs-id1167132319658').length, 5);
  // Two distances, each asked in two units (Chapter 2's review).
  assert.equal(owed('m58280', 'fs-id1167131376976', 'chapter').length, 4);
  // Said again: a length along an axis after its vector (2.4), and a vector's components in words (2.2).
  assert.deepEqual(owed('m58280', 'fs-id1167131331227').length, 2);
  assert.ok(!owed('m58278', 'fs-id1167132406917').includes('3.0 cm'));
  // …but a magnitude asked by name is owed, whatever its vector.
  const along = '$\\vec{F} = 5.0 \\hat{j} \\text{N}$ , so $| \\vec{F} | = 5.0 \\text{N}$';
  assert.equal(owedMeasures(along, 'Find the force and its magnitude.').length, 2);
  // On the way: a starting value nothing asks for, and a height an "if" clause gives (Chapter 3).
  assert.deepEqual(owed('m58287', 'fs-id1168057455309', 'chapter'), ['v −7.0 cm/s', 'v −1.0 cm/s']);
  assert.equal(owed('m58287', 'fs-id1168055146907(b)', 'chapter').length, 2, 'asked at the beginning and the end');
  assert.equal(owed('m58286', 'fs-id1168325702557').length, 1);
  // …the time a "when" sets the moment by, and the mass a weight is worked from (Chapters 4 and 5).
  const all = new Map(['m58291', 'm58298'].flatMap((id) => keyedUnits(moduleXml(id)).map((unit) => [unit.id, unit])));
  for (const [id, quantity] of [['fs-id1165166625989', 'x 86.0 m'], ['fs-id1165168033133(b)', 'x 43.2 m'], ['fs-id1165037939746(a)', 'w_Earth 1.5 × 10^{3} N']]) {
    assert.deepEqual(owedMeasures(all.get(id).measured, all.get(id).stem).map(said), [quantity]);
  }
  // Given: the factor the stem prints (1.3).
  assert.ok(!owed('m58271', 'fs-id1168328059712').includes('4.45'));
});
