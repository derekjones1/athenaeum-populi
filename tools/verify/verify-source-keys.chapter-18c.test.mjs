// Chemistry 2e Section 18.8 (m68836): the two readings the 18.8 page needed
// (December 9, 2026).
//   Printed (fs-idp5265904): "(a) P = 3+; … (e) P = 3−; …" — ONE symbol per
//   part, the sign after the number: under a stem that asks an oxidation
//   state, "P = 3−" is −3, and the bare 3 of it is no key.
//   Printed (fs-idm54656592): each part's answer is only an image, whose
//   CNXML alt quotes the geometry printed under it ("The label,
//   “Tetrahedral,” is written under the structure."): a geometry text-in is
//   confirmed by that label, through its key or an accept member.
// Skipped where the bundle is not checked out (CI fetches it).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { judgeKeyedUnit, pageItems } from './verify-source-keys.mjs';
import { keyedUnits } from '../lib/keyed-units.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const moduleFile = (id) => path.join(root, `sources/openstax/osbooks-chemistry-bundle/modules/${id}/index.cnxml`);
const skip = !existsSync(moduleFile('m68836'));
const phosphorus = skip ? [] : keyedUnits(readFileSync(moduleFile('m68836'), 'utf8'));

const oxidation = (compound, answer) => ({
  type: 'fillin', form: 'whole-number', answer,
  question: `Assign an oxidation state to phosphorus in the following: ${compound}. Enter the oxidation state of P as a signed number, the sign first, as +2 or −1.`,
});

test('18.8 printed (e): a lone "P = 3−" under an oxidation-state stem is −3, and its bare 3 is no key', { skip }, () => {
  const status = (compound, answer) => judgeKeyedUnit(oxidation(compound, answer), phosphorus).status;
  assert.equal(status('Na₃P', '-3'), 'confirmed', 'P = 3−');
  assert.notEqual(status('Na₃P', '3'), 'confirmed', 'the sign dropped');
  for (const [compound, answer] of [['NaH₂PO₃', '3'], ['PF₅', '5'], ['P₄O₆', '3'], ['K₃PO₄', '5'], ['Na₄P₂O₇', '5']]) {
    assert.equal(status(compound, answer), 'confirmed', `${compound} keyed ${answer}`);
  }
  assert.notEqual(status('PF₅', '-5'), 'confirmed', 'P = 5+ keyed −5');
  assert.notEqual(status('Na₃P', '5'), 'confirmed', 'another part\'s number');
});

const geometry = (formula, answer, accept = '') => ({
  type: 'textin', answer, accept, form: '',
  question: `Draw the Lewis structure and describe the geometry for the following: ${formula}. Enter the geometry.`,
});

test('18.8 printed 8: a geometry text-in over an image-only answer is confirmed by the label the image\'s alt quotes', { skip }, () => {
  const judge = (formula, answer, accept) => judgeKeyedUnit(geometry(formula, answer, accept), phosphorus);
  assert.equal(judge('PF₄⁺', 'tetrahedral', 'tetrahedron').status, 'confirmed');
  assert.equal(judge('PF₆⁻', 'octahedral', 'octahedron').status, 'confirmed');
  assert.equal(judge('POF₃', 'tetrahedral', 'tetrahedron').status, 'confirmed');
  const bipyramid = judge('PF₅', 'trigonal bipyramid', 'trigonal bipyramidal');
  assert.equal(bipyramid.status, 'confirmed', 'the accept member is the alt\'s label');
  assert.deepEqual(bipyramid.labelled, { member: 'trigonal bipyramidal', label: 'Trigonal bipyramidal' }, 'the verdict names the member that matched');
  assert.equal(judge('PF₄⁺', 'tetrahedral', 'tetrahedron').labelled.member, 'tetrahedral');
  assert.equal(judge('PF₅', 'trigonal bipyramid', '').status, 'key-differs', 'no member is the label');
  assert.equal(judge('PF₆⁻', 'tetrahedral', 'tetrahedron').status, 'key-differs', 'another part\'s label');
  assert.equal(judge('PF₄⁺', 'square planar', 'tetrahedral geometry').status, 'key-differs', 'a member that only contains the label');
});

test('18.8 printed 8: the drawing self-check beside each text-in still pairs with its own image', { skip }, () => {
  const drawing = (formula, image) => pageItems(`{{< selfcheck question="Draw the Lewis structure and describe the geometry for the following: ${formula}." hint="h" >}}\n`
    + `{{< mediafigure src="chemistry/CNX_Chem_18_08_Exercise${image}_img" kind="diagram" alt="A Lewis structure." >}}\n{{< /mediafigure >}}\n\n`
    + 'The phosphorus atom is single-bonded to the fluorine atoms.\n===CHECKS===\nthe phosphorus atom is single-bonded\nto the fluorine atoms\n{{< /selfcheck >}}\n')[0];
  assert.equal(judgeKeyedUnit(drawing('PF₅', '8b'), phosphorus).status, 'confirmed');
  assert.equal(judgeKeyedUnit(drawing('PF₆⁻', '8c'), phosphorus).status, 'confirmed');
  assert.equal(judgeKeyedUnit(drawing('PF₅', '8c'), phosphorus).status, 'key-differs', 'PF₅ shown with PF₆⁻\'s drawing');
});

// Chemistry 2e Section 18.9 (m68837), printed fs-idp59653392: "Which is the
// stronger acid, H₂SO₄ or H₂SeO₄? Why?" → "As H₂SO₄ and H₂SeO₄ are both
// oxyacids … As sulfur is more electronegative than selenium, H₂SO₄ is the
// stronger acid." The reason names both options; the choice is the one option
// the answer makes the subject of the stem's own predicate ("is the stronger
// acid") — never the first or last named.
const oxygenSkip = !existsSync(moduleFile('m68837'));
const oxygen = oxygenSkip ? [] : keyedUnits(readFileSync(moduleFile('m68837'), 'utf8'));
const strongerAcid = (answer) => ({
  type: 'multiplechoice', answer, options: ['H₂SO₄', 'H₂SeO₄'],
  question: 'Which is the stronger acid, H₂SO₄ or H₂SeO₄? Why? You may wish to review the chapter on acid-base equilibria.',
});
const withAnswer = (said) => oxygen.map((unit) => (unit.id === 'fs-idp59653392' ? { ...unit, answer: said } : unit));

test('18.9 printed: the option the answer makes the subject of the stem\'s predicate is the choice', { skip: oxygenSkip }, () => {
  assert.equal(judgeKeyedUnit(strongerAcid('H₂SO₄'), oxygen).status, 'confirmed');
  const other = judgeKeyedUnit(strongerAcid('H₂SeO₄'), oxygen);
  assert.equal(other.status, 'key-differs', 'the other option keyed');
  assert.equal(other.severalNamed, undefined, 'refused as a reading, not as no reading');
});

test('18.9 printed: the stem\'s predicate stated of neither option, or of both, is still no one choice', { skip: oxygenSkip }, () => {
  const neither = withAnswer('As H _2 SO _4 and H _2 SeO _4 are both oxyacids, the acid strength depends on the relative electronegativity of the central atom.');
  for (const key of ['H₂SO₄', 'H₂SeO₄']) {
    const verdict = judgeKeyedUnit(strongerAcid(key), neither);
    assert.equal(verdict.status, 'key-differs', `neither, keyed ${key}`);
    assert.equal(verdict.severalNamed, true);
  }
  const both = withAnswer('In water H _2 SO _4 is the stronger acid, and in acetic acid H _2 SeO _4 is the stronger acid.');
  assert.equal(judgeKeyedUnit(strongerAcid('H₂SO₄'), both).severalNamed, true, 'both');
  const negated = withAnswer('As H _2 SO _4 and H _2 SeO _4 are both oxyacids, H _2 SeO _4 is not the stronger acid.');
  assert.equal(judgeKeyedUnit(strongerAcid('H₂SeO₄'), negated).status, 'key-differs', 'a negated predicate is no choice');
});
