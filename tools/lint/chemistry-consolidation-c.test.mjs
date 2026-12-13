// The lints the 18–21 block's consolidation built from "Graded items"
// (Chemistry 2e): a ligand's abbreviation the stem does not print, and a
// hybridization label typed with digits.
import test from 'node:test';
import assert from 'node:assert/strict';
import { CONSOLIDATION_C_LINTS, CONSOLIDATION_C_LINTS_ON, hybridizationLabelDigits, ligandAbbreviationNotInStem } from './chemistry-consolidation-c.mjs';

const textin = (params) => ({ kind: 'textin', index: 0, params: { answerForm: 'formula', ...params } });

test('a key with a ligand abbreviation the stem does not print is a hit', () => {
  const hits = ligandAbbreviationNotInStem('', [textin({ question: 'Write the formula of tris(ethylenediamine)cobalt(III) ion.', answer: '[Co(en)₃]³⁺' })]);
  assert.equal(hits.length, 1);
  assert.match(hits[0].message, /"en"/);
  assert.equal(ligandAbbreviationNotInStem('', [textin({ question: 'Write the formula of the oxalato complex.', answer: '[Fe(ox)₃]³⁻' })]).length, 1, 'ox, the word "oxalato" is not the abbreviation');
  assert.equal(ligandAbbreviationNotInStem('', [textin({ answerForm: 'equation', question: 'Write the equation.', answer: 'Ca²⁺(aq) + [EDTA]⁴⁻(aq) ⟶ [Ca(EDTA)]²⁻(aq)' })]).length, 1, 'an equation key');
  assert.equal(ligandAbbreviationNotInStem('', [textin({ question: 'Formula of [Co(NH₃)₆]³⁺ with ethylenediamine?', answer: '[Co(NH₃)₆]³⁺', accept: '[Co(en)₃]³⁺' })]).length, 1, 'an accept member');
});

test('a stem that prints the abbreviation, or a key with none, is not', () => {
  assert.deepEqual(ligandAbbreviationNotInStem('', [textin({ question: 'Write the formula of the complex ion of Co³⁺ with three en ligands.', answer: '[Co(en)₃]³⁺' })]), []);
  assert.deepEqual(ligandAbbreviationNotInStem('', [textin({ question: 'Write the formula: [Pt(en)₂Cl₂]Cl₂ written whole.', answer: '[Pt(en)₂Cl₂]Cl₂' })]), []);
  assert.deepEqual(ligandAbbreviationNotInStem('', [textin({ question: 'Write the formula with edta.', answer: '[Ca(EDTA)]²⁻' })]), [], 'EDTA in either case');
  assert.deepEqual(ligandAbbreviationNotInStem('', [textin({ question: 'Write the formula of potassium dicyanoargentate.', answer: 'K[Ag(CN)₂]' })]), []);
  assert.deepEqual(ligandAbbreviationNotInStem('', [textin({ answerForm: 'condensed', question: 'x', answer: '[Co(en)₃]³⁺' })]), [], 'another form');
  assert.deepEqual(ligandAbbreviationNotInStem('', [{ kind: 'fillin', index: 0, params: { question: 'x', answer: '[Co(en)₃]' } }]), [], 'another kind');
});

test('a hybridization label typed with digits or a caret is a hit', () => {
  for (const written of ['sp3', 'sp2', 'sp3d', 'sp3d2', 'sp^3', 'sp^{3}d', '$sp^3$']) {
    assert.equal(hybridizationLabelDigits(`The carbon atom is ${written} hybridized.`).length, 1, written);
  }
  assert.equal(hybridizationLabelDigits('  answer="The nitrogen atom is sp3, with one lone pair."').length, 1, 'a selfcheck answer');
});

test('a label in Unicode, a media src, or a word is not', () => {
  assert.deepEqual(hybridizationLabelDigits('The carbon atom is sp³ hybridized; sulfur is sp³d², and sp alone.'), []);
  assert.deepEqual(hybridizationLabelDigits('{{< mediafigure src="chemistry/CNX_Chem_08_02_sp3Geom" kind="diagram" >}}'), []);
  assert.deepEqual(hybridizationLabelDigits('See /media/sp3-orbitals.svg and wasp3 and sp30.'), []);
});

test('both are named and on', () => {
  assert.deepEqual(Object.keys(CONSOLIDATION_C_LINTS).sort(), ['hybridization-label-digits', 'ligand-abbreviation-not-in-stem']);
  assert.deepEqual([...CONSOLIDATION_C_LINTS_ON].sort(), ['hybridization-label-digits', 'ligand-abbreviation-not-in-stem']);
});
