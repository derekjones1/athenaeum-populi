// Chemistry 2e Sections 18.11 (m68839) and 18.12 (m68840): the readings the
// two pages needed (December 10, 2026).
//   18.12 printed 115 (fs-idm124175648): "The empirical formula is XeF₆, and
//   the balanced reactions are:" and ONE math element holding two equations
//   with nothing between them, the first with Δ over its arrow — one formula
//   item and one equation item per equation, each held to its own piece.
//   18.11 printed 103 (fs-idm10171552): "Which is the stronger acid, HClO₃ or
//   HBrO₃? Why?" → "… HClO₃ is stronger than HBrO₃; …": the stem's
//   comparative stated of one option against the other is the choice.
//   18.11 printed 105 (fs-idm48157456): each part's answer is only an image
//   whose alt says "The image is labeled, “Square pyramidal.”" — the label a
//   geometry text-in is confirmed by, as 18.8's "The label, “…,” is written
//   under the structure."
// Skipped where the bundle is not checked out (CI fetches it).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { answerEquations, judgeKeyedUnit, optionAsPredicateSubject } from './verify-source-keys.mjs';
import { keyedUnits } from '../lib/keyed-units.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const moduleFile = (id) => path.join(root, `sources/openstax/osbooks-chemistry-bundle/modules/${id}/index.cnxml`);
const nobleSkip = !existsSync(moduleFile('m68840'));
const noble = nobleSkip ? [] : keyedUnits(readFileSync(moduleFile('m68840'), 'utf8'));
const halogenSkip = !existsSync(moduleFile('m68839'));
const halogens = halogenSkip ? [] : keyedUnits(readFileSync(moduleFile('m68839'), 'utf8'));

const XENON = 'A mixture of xenon and fluorine was heated. A sample of the white solid that formed reacted with hydrogen to yield 81 mL of xenon (at STP) and hydrogen fluoride, which was collected in water, giving a solution of hydrofluoric acid. The hydrofluoric acid solution was titrated, and 68.43 mL of 0.3172 *M* sodium hydroxide was required to reach the equivalence point. Determine the empirical formula for the white solid and write balanced chemical equations for the reactions involving xenon.';
const FORMED = `${XENON} Enter the equation for the reaction of xenon with fluorine.`;
const REDUCED = `${XENON} Enter the equation for the reaction of the white solid with hydrogen.`;
const FIRST = 'Xe(g) + 3F₂(g) ⟶ XeF₆(s)';
const SECOND = 'XeF₆(s) + 3H₂(g) ⟶ 6HF(g) + Xe(g)';
const equation = (question, answer) => ({ type: 'textin', form: 'equation', accept: '', answer, question });
const formula = (answer) => ({ type: 'textin', form: 'formula', accept: '', answer, question: `${XENON} Enter the empirical formula.` });

test('two equations run together in one math element, the first with Δ over its arrow, are read as two', () => {
  const answer = 'The empirical formula is XeF _6 , and the balanced reactions are: Xe ( g ) + 3F 2 ( g ) → Δ XeF 6 ( s ) XeF 6 ( s ) + 3H 2 ( g ) ⟶ 6HF ( g ) + Xe ( g )';
  const read = answerEquations(answer);
  assert.equal(read.length, 2);
  assert.deepEqual(read.map((entry) => entry.printed), ['Xe ( g ) + 3F 2 ( g ) → XeF 6 ( s )', 'XeF 6 ( s ) + 3H 2 ( g ) ⟶ 6HF ( g ) + Xe ( g )']);
  assert.deepEqual(read.map((entry) => entry.label), ['', ''], 'a sentence that introduces both labels neither');
  assert.deepEqual(answerEquations('Xe ( g ) + 3F 2 ( g ) → XeF 6 ( s ) Xe ( g ) + 3F 2 ( g ) ⟶ 6HF ( g )'), [], 'a run whose second half is no balanced reading stays unread');
});

test('18.12 printed 115: the formula item is held to the empirical formula', { skip: nobleSkip }, () => {
  assert.equal(judgeKeyedUnit(formula('XeF₆'), noble).status, 'confirmed');
  assert.equal(judgeKeyedUnit(formula('XeF₄'), noble).status, 'key-differs');
});

test('18.12 printed 115: each equation item is held to the equation its closing names', { skip: nobleSkip }, () => {
  const status = (question, answer) => judgeKeyedUnit(equation(question, answer), noble).status;
  assert.equal(status(FORMED, FIRST), 'confirmed', 'xenon with fluorine');
  assert.equal(status(REDUCED, SECOND), 'confirmed', 'the white solid with hydrogen');
  const swapped = judgeKeyedUnit(equation(FORMED, SECOND), noble);
  assert.equal(swapped.status, 'key-differs', 'the first item keyed with the second equation');
  assert.match(swapped.detail, /closing sentence asks/);
  assert.equal(status(REDUCED, FIRST), 'key-differs', 'the second item keyed with the first equation');
  assert.equal(status(FORMED, 'Xe(g) + F₂(g) ⟶ XeF₆(s)'), 'key-differs', 'unbalanced');
  assert.equal(status(FORMED, 'Xe(g) + 2F₂(g) ⟶ XeF₄(s)'), 'key-differs', 'another product');
  assert.equal(status(REDUCED, 'XeF₆(s) + 3H₂(g) ⟶ 3HF(g) + Xe(g)'), 'key-differs', 'unbalanced');
  assert.equal(status(FORMED, 'Xe(g) + 3F₂(g) ⟶ XeF₆(g)'), 'key-differs', 'a state the source does not print');
});

const Q103 = 'Which is the stronger acid, HClO₃ or HBrO₃? Why?';
const acid = (answer) => ({ type: 'multiplechoice', answer, options: ['HClO₃', 'HBrO₃'], question: Q103 });

test('18.11 printed 103: "HClO₃ is stronger than HBrO₃" makes HClO₃ the choice', { skip: halogenSkip }, () => {
  assert.equal(judgeKeyedUnit(acid('HClO₃'), halogens).status, 'confirmed');
  const other = judgeKeyedUnit(acid('HBrO₃'), halogens);
  assert.equal(other.status, 'key-differs');
  assert.equal(other.severalNamed, undefined, 'refused as a reading, not as no reading');
});

test('optionAsPredicateSubject reads the comparative only against another option', () => {
  const options = ['HClO₃', 'HBrO₃'];
  const read = (answer) => optionAsPredicateSubject(Q103, answer, options);
  assert.equal(read('In oxyacids with similar formulas, the acid strength increases. HClO _3 is stronger than HBrO _3 ; Cl is more electronegative than Br.'), 'HClO₃');
  assert.equal(read('HBrO _3 is stronger than HClO _3 .'), 'HBrO₃');
  assert.equal(read('HClO _3 is stronger than water, and HBrO _3 too.'), null, 'compared with no option');
  assert.equal(read('HClO _3 is not stronger than HBrO _3 .'), null, 'negated');
  assert.equal(read('HClO _3 is stronger than HBrO _3 , and HBrO _3 is stronger than HClO _3 .'), null, 'both');
  assert.equal(read('HClO _3 is weaker than HBrO _3 .'), null, 'another comparative');
  assert.equal(optionAsPredicateSubject('Which is the stronger acid, H₂SO₄ or H₂SeO₄?', 'H _2 SO _4 is the stronger acid.', ['H₂SO₄', 'H₂SeO₄']), 'H₂SO₄', '18.9 still read');
});

const L105 = 'Predict the molecular geometries and draw Lewis structures for each of the following. You may wish to review the chapter on chemical bonding and molecular geometry ([Section 7.3 Lewis Symbols and Structures](/physical-sciences/chemistry/07-chemical-bonding-and-molecular-geometry/03-lewis-symbols-and-structures/) and [Section 7.6 Molecular Structure and Polarity](/physical-sciences/chemistry/07-chemical-bonding-and-molecular-geometry/06-molecular-structure-and-polarity/)).';
const geometry = (species, answer, accept = '') => ({ type: 'textin', form: '', answer, accept, question: `${L105} ${species}. Enter the molecular geometry.` });

test('18.11 printed 105: "The image is labeled, “…”" is the label a geometry text-in is confirmed by', { skip: halogenSkip }, () => {
  const judge = (species, answer, accept) => judgeKeyedUnit(geometry(species, answer, accept), halogens);
  assert.equal(judge('IF₅', 'square pyramidal', 'square pyramid').status, 'confirmed');
  assert.equal(judge('I₃⁻', 'linear').status, 'confirmed');
  assert.equal(judge('PCl₅', 'trigonal bipyramidal', 'trigonal bipyramid').status, 'confirmed');
  assert.equal(judge('SeF₄', 'seesaw').status, 'confirmed', '“Seesaw.” without the comma before it');
  const tee = judge('ClF₃', 'T-shaped');
  assert.equal(tee.status, 'confirmed');
  assert.deepEqual(tee.labelled, { member: 'T-shaped', label: 'T-shaped' }, 'the period inside the quote is no part of the label');
  assert.equal(judge('ClF₃', 'seesaw').status, 'key-differs', 'another part\'s label');
  assert.equal(judge('IF₅', 'octahedral', 'octahedron').status, 'key-differs');
  assert.equal(judge('IF₅', 'pyramidal').status, 'key-differs', 'a word of the label is not the label');
});
