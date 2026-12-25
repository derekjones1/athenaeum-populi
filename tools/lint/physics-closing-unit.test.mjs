/** The unit a Physics closing names (physics-closing-unit.mjs): the symbol of a quotient or a product, the name of one unit. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { closingUnitHits, spelledUnit } from './physics-closing-unit.mjs';
import { lintLeaks } from './lints-leaks.mjs';

const PAGE = 'content/physical-sciences/physics-1/03-motion-along-a-straight-line/05-free-fall.md';
const CHEMISTRY = 'content/physical-sciences/chemistry/09-gases/01-gas-pressure.md';

test('a closing that spells out a quotient or a product unit is refused', () => {
  for (const unit of ['meters per second', 'meters per second squared', 'kilometers per hour', 'miles per hour', 'kilograms per cubic meter', 'feet per second per second', 'revolutions per minute', 'newtons per meter', 'kilometers per million years', 'newton-meters', 'joule seconds', 'kilogram meters per second', 'kilowatt-hours']) {
    assert.equal(spelledUnit(`How large is it? Enter the value in ${unit}.`), unit, unit);
    assert.equal(spelledUnit(`How large is it? Enter the value in ${unit}, with upward as the positive direction.`), unit, unit);
  }
});

test('a symbol, one named unit, a power of one unit, and the source\'s own words pass', () => {
  for (const question of [
    'How fast is it? Enter the speed in m/s.',
    'How far does it go? Enter the distance in meters.',
    'What is the area? Enter the area in square kilometers, as a power of ten.',
    'What is the volume? Enter the volume in cubic meters.',
    'What is the acceleration in meters per second squared and in multiples of $g$? Enter the acceleration in multiples of $g$.',
    'What is its speed in kilometers per hour? Enter the speed in km/h.',
    'Enter the average velocity as a percent of the speed of sound, as a number, without the percent sign.',
    'Enter the time in seconds, with two meters of cable per floor.',
  ]) assert.equal(spelledUnit(question), null, question);
});

test('it runs on Physics pages, on a fill-in alone, and on no other book', () => {
  const item = (kind) => `{{< ${kind} question="How fast is it? Enter the speed in meters per second." answer="7" hint="h" >}}\n`;
  const said = (text, file) => lintLeaks(text, file).errors.filter((error) => /spells out "meters per second"/.test(error)).length;
  assert.equal(said(item('fillin'), PAGE), 1);
  assert.equal(said(item('fillin'), 'content/physical-sciences/physics-1/knowledge-check-01-04.md'), 1);
  assert.equal(said(item('fillin'), CHEMISTRY), 0);
  assert.deepEqual(closingUnitHits([{ kind: 'textin', index: 0, params: { question: 'Enter the unit in meters per second.' } }]), []);
});
