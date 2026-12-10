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
import { compoundSegments, judgeKeyedUnit, judgeSelfcheck, pageItems, readModule } from './verify-source-keys.mjs';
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

// Chemistry 2e Section 18.10 (m68838): answers that list several compounds,
// the value of each set after its formula.
//   Printed (fs-idm129605056): "SF _6 : S = 6+; SO _2 F _2 : S = 6+; KHS: S
//   = 2−" — each "<compound>: <element> = <n><sign>", the sign after the
//   number. The item whose stem names KHS is held to KHS's −2, and the SF₆
//   item to SF₆'s +6: no other compound's number is its key.
//   Printed 91 (fs-idm213191488): "SO _2 , sp^{2} 4+; SO _3 , sp^{2} , 6+; H _2 SO
//   _4 , sp^{3} , 6+" — each compound's hybridization and oxidation state
//   after its formula and a comma: the SO₂ items are held to SO₂'s sp² and
//   +4, never SO₃'s or H₂SO₄'s.
const sulfurSkip = !existsSync(moduleFile('m68838'));
const sulfur = sulfurSkip ? [] : keyedUnits(readFileSync(moduleFile('m68838'), 'utf8'));
const sulfurState = (compound, answer) => ({
  type: 'fillin', form: 'whole-number', answer,
  question: `Determine the oxidation state of sulfur in ${compound}. Enter the oxidation state of S as a signed number, the sign first, as +2 or −1.`,
});

test('18.10 printed: "KHS: S = 2−" in a three-compound answer holds the KHS item to −2', { skip: sulfurSkip }, () => {
  const status = (compound, answer) => judgeKeyedUnit(sulfurState(compound, answer), sulfur).status;
  assert.equal(status('KHS', '-2'), 'confirmed', 'KHS keyed −2');
  assert.equal(status('KHS', '6'), 'key-differs', 'KHS keyed +6, another compound\'s number');
  const swapped = judgeKeyedUnit(sulfurState('SF₆', '-2'), sulfur);
  assert.equal(swapped.status, 'key-differs', 'SF₆ keyed −2, KHS\'s number');
  assert.match(swapped.detail, /oxidation state in SF6\b/, 'refused as SF₆\'s own value, not as no reading');
  assert.equal(status('SF₆', '6'), 'confirmed');
  assert.equal(status('SO₂F₂', '6'), 'confirmed');
  assert.equal(status('KHS', '2'), 'key-differs', 'the sign dropped');
});

const sulfurPair = (compound, closing, answer, type = 'fillin') => ({
  type, answer, accept: '', ...(type === 'fillin' ? { form: 'whole-number' } : { form: '' }),
  question: `Give the hybridization and oxidation state for sulfur in ${compound}. ${closing}`,
});
const STATE = 'Enter the oxidation state of S as a signed number, the sign first, as +2 or −1.';
const HYBRID = 'Enter the hybridization of sulfur. Type any superscript as an ordinary number.';

test('18.10 printed 91: each oxidation state is held to its own compound', { skip: sulfurSkip }, () => {
  const status = (compound, answer) => judgeKeyedUnit(sulfurPair(compound, STATE, answer), sulfur).status;
  assert.equal(status('SO₂', '4'), 'confirmed');
  assert.equal(status('SO₃', '6'), 'confirmed');
  assert.equal(status('H₂SO₄', '6'), 'confirmed');
  const swapped = judgeKeyedUnit(sulfurPair('SO₂', STATE, '6'), sulfur);
  assert.equal(swapped.status, 'key-differs', 'SO₂ keyed +6, SO₃\'s number');
  assert.match(swapped.detail, /oxidation state in SO2\b/);
  assert.equal(status('SO₃', '4'), 'key-differs', 'SO₃ keyed +4, SO₂\'s number');
  assert.equal(status('H₂SO₄', '-4'), 'key-differs', 'the sign reversed');
});

test('18.10 printed 91: each hybridization is held to its own compound', { skip: sulfurSkip }, () => {
  const status = (compound, answer) => judgeKeyedUnit(sulfurPair(compound, HYBRID, answer, 'textin'), sulfur).status;
  assert.equal(status('SO₂', 'sp²'), 'confirmed');
  assert.equal(status('SO₃', 'sp²'), 'confirmed');
  assert.equal(status('H₂SO₄', 'sp³'), 'confirmed');
  assert.equal(status('SO₂', 'sp³'), 'key-differs', 'SO₂ keyed H₂SO₄\'s sp³');
  assert.equal(status('H₂SO₄', 'sp²'), 'key-differs', 'H₂SO₄ keyed SO₂\'s sp²');
});

test('compoundSegments reads only an answer whose every segment opens with a formula', () => {
  assert.deepEqual(compoundSegments('SF _6 : S = 6+; SO _2 F _2 : S = 6+; KHS: S = 2−').map((entry) => entry.formula), ['SF6', 'SO2F2', 'KHS']);
  assert.deepEqual(compoundSegments('SO _2 , sp^{2} 4+; SO _3 , sp^{2} , 6+; H _2 SO _4 , sp^{3} , 6+').map((entry) => entry.formula), ['SO2', 'SO3', 'H2SO4']);
  assert.deepEqual(compoundSegments('KHS: S = 2−'), [], 'one compound');
  assert.deepEqual(compoundSegments('The answer is: 6+; KHS: S = 2−'), [], 'a segment that opens with words');
  assert.deepEqual(compoundSegments('(a) H = 1+, C = 2+, and N = 3−'), []);
});

// 18.10 printed 97 (fs-idm104555280): "There are many possible answers
// including: … and …" is a varying-answer solution, so the page's model
// answer opens with its own sentence of criteria (the Sample-answer form) and
// the test is that the source's sample is carried whole (December 9, 2026).
test('18.10 printed 97: "There are many possible answers including:" is read as a varying sample', { skip: sulfurSkip }, () => {
  const question = 'Write two balanced chemical equations in which sulfuric acid acts as an oxidizing agent.';
  const sample = 'There are many possible answers including: $\\ce{Cu(s) + 2H2SO4(l) -> CuSO4(aq) + SO2(g) + 2H2O(l)}$ and $\\ce{C(s) + 2H2SO4(l) -> CO2(g) + 2SO2(g) + 2H2O(l)}$.';
  const model = `A correct answer writes two chemical equations in which sulfuric acid acts as an oxidizing agent: in each, sulfuric acid is reduced, the other reactant is oxidized, and the equation is balanced in atoms. Sample answer: ${sample}`;
  const source = readModule(readFileSync(moduleFile('m68838'), 'utf8'));
  const item = (text) => pageItems(`{{< selfcheck question="${question}" hint="h" >}}\n${text}\n===CHECKS===\nsulfuric acid is reduced\nthe other reactant is oxidized\n{{< /selfcheck >}}\n`)[0];
  const kept = judgeSelfcheck(item(model), source);
  assert.equal(kept.status, 'reworded');
  assert.match(kept.detail, /varying-answer/);
  const dropped = judgeSelfcheck(item(model.replace(/ and \$\\ce\{C\(s\).*$/, '.')), source);
  assert.equal(dropped.status, 'diverges', 'the second sample equation dropped');
});
