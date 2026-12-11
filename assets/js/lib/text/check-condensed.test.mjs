// The condensed-structural-formula reader (check-condensed.mjs) and the
// equation grader's structural reading of a species (check-chem.mjs),
// Chemistry 2e chapter 20 (December 10, 2026). The playbook's verdict table
// is tested in tools/build/documentation.test.mjs; this file holds the
// reader itself, the source's own prints, and every flagged equation of the
// chapter.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  CONDENSED_BONDS_MESSAGE, CONDENSED_EXAMPLES, CONDENSED_ISOMER_MESSAGE, CONDENSED_VALENCE_MESSAGE,
  checkCondensed, condensedFormMessage, condensedKeyProblem, condensedText, printCondensed, readCondensed,
} from './check-condensed.mjs';
import { chemCanon, chemKeyProblem, checkChem, previewChem } from './check-chem.mjs';
import { checkText } from './check-text.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..');
const canon = (text) => chemCanon(text, 'condensed');

test('one structure, every writing: chains, leading H, branches, counted groups, repeated units, typed bonds', () => {
  const same = [
    ['CH3CH(OH)CH3', '(CH3)2CHOH', 'HOCH(CH3)2', 'CH3CHOHCH3', 'CH₃CH(OH)CH₃', 'CH_3CH(OH)CH_3', 'CH 3 CH ( OH ) CH 3'],
    ['CH2=CH2', 'CH2CH2', 'H2C=CH2', 'H2CCH2'],
    ['CH≡CCH2CH3', 'CH#CCH2CH3', 'CHCCH2CH3', 'HC#CCH2CH3', 'CH3CH2C#CH'],
    ['CH3COOH', 'CH3CO2H', 'CH3C(O)OH', 'CH3C(=O)OH', 'HOOCCH3'],
    ['CH3(CH2)4CH3', 'CH3CH2CH2CH2CH2CH3', 'CH3-CH2-CH2-CH2-CH2-CH3', 'CH3–CH2–CH2–CH2–CH2–CH3'],
    ['(CH3)3CCl', 'CH3C(CH3)2Cl', 'ClC(CH3)3', 'CH3CCl(CH3)CH3'],
    ['CH3CHO', 'CH3CH=O', 'CH3C(O)H'],
    ['CH3COCH3', 'CH3C(O)CH3', '(CH3)2CO', 'CH3C(=O)CH3'],
    ['CH3CONH2', 'CH3C(O)NH2', 'H2NCOCH3'],
    ['CH3OCH3', 'H3COCH3'],
    ['(CH3)2CHCH2CH=CH2', 'CH2=CHCH2CH(CH3)2', 'CH2CHCH2CH(CH3)CH3'],
    ['CH3CH2CH2CH(CH3)CHCH2', 'CH3CH2CH2CH(CH3)CH=CH2'],
  ];
  for (const writings of same) {
    const key = canon(writings[0]);
    assert.ok(key, `${writings[0]} reads`);
    for (const writing of writings) assert.equal(canon(writing), key, `${writing} is ${writings[0]}`);
  }
});

test('isomers are other compounds, and the reader names what it does not read', () => {
  assert.notEqual(canon('CH3CH2CH2OH'), canon('CH3CH(OH)CH3'));
  assert.notEqual(canon('CH3OCH2CH3'), canon('CH3CH(OH)CH3'));
  assert.notEqual(canon('CH2=CHCH2CH3'), canon('CH3CH=CHCH3'));
  assert.notEqual(canon('HOCH2CH2OH'), canon('CH3OCH2OH'));
  // A molecular formula, a carbon count, a ring, a charge: no structure.
  for (const text of ['C3H8O', 'C2H5OH', 'C6H6', 'CH3NH3+', 'CH₃NH₃⁺', 'cyclohexane']) assert.equal(canon(text), null, text);
  assert.equal(readCondensed(condensedText('CH3CH3CH3')).status, 'valence');
  assert.equal(readCondensed(condensedText('C3H8O')).status, 'unread');
  assert.equal(readCondensed(condensedText('OOHCOCH3')).status, 'ambiguous', 'an atom that can hang from more than one neighbour');
});

test('the verdicts: isomer, molecular formula, capitals, valence, other atoms', () => {
  const key = 'CH₃CH(OH)CH₃';
  assert.equal(checkCondensed('(CH3)2CHOH', key).status, 'correct');
  assert.deepEqual(checkCondensed('CH3CH2CH2OH', key), { status: 'incorrect', message: CONDENSED_ISOMER_MESSAGE });
  const molecular = checkCondensed('C3H8O', key);
  assert.equal(molecular.status, 'form');
  assert.match(molecular.message, /^That has the right atoms — now write it as a condensed structural formula/);
  assert.equal(checkCondensed('ch3ch(oh)ch3', key).status, 'form');
  assert.match(checkCondensed('ch3ch(oh)ch3', key).message, /fix the capitals/);
  assert.deepEqual(checkCondensed('CH3CH3CH3', 'CH₃CH₂CH₃'), { status: 'incorrect', message: CONDENSED_VALENCE_MESSAGE });
  assert.deepEqual(checkCondensed('CH3CH2OH', key), { status: 'incorrect' });
  assert.equal(checkCondensed('OOHCOCH3', 'CH₃OC(O)OH').status, 'form', 'more than one structure, the key\'s among them');
  assert.equal(checkCondensed('OOHCOCH3', 'CH₃OC(O)OH').message, CONDENSED_BONDS_MESSAGE);
  // The text-in entry point dispatches the form.
  assert.equal(checkText('HOCH(CH3)2', key, { form: 'condensed' }), 'correct');
  assert.equal(checkChem('CH3CH2CH2OH', key, { form: 'condensed' }).status, 'incorrect');
});

test('the form sentence\'s example is never the key\'s structure nor its atoms', () => {
  for (const example of CONDENSED_EXAMPLES) assert.ok(canon(example), example);
  for (const key of CONDENSED_EXAMPLES) {
    const message = condensedFormMessage([readCondensed(condensedText(key))]);
    const shown = /as in (\S+)\.$/.exec(message)[1];
    assert.notEqual(canon(shown), canon(key), `${key}'s message shows another structure`);
  }
});

test('the key lint: unreadable, unclosed, or ambiguous keys and redundant accept members are refused', () => {
  assert.match(condensedKeyProblem('C₆H₆'), /does not read/);
  assert.match(condensedKeyProblem('CH₃CH₃CH₃'), /does not close every atom's bonds/);
  assert.match(condensedKeyProblem('OOHCOCH₃'), /more than one structure/);
  assert.match(chemKeyProblem('CH₃CH(OH)CH₃', 'condensed', '(CH3)2CHOH'), /already graded correct/);
  assert.equal(chemKeyProblem('CH₃CH(OH)CH₃', 'condensed', 'CH3CH2CH2OH'), null, 'another substance may be a member');
  assert.equal(previewChem('CH3CH=CHCH3', 'condensed'), printCondensed('CH3CH=CHCH3'));
  assert.equal(previewChem('CH3CH=CHCH3', 'condensed'), 'CH₃CH=CHCH₃');
});

// Every condensed formula chapter 20's four modules print in a key, read
// from the CNXML: each reads as exactly one structure that closes. The ones
// the reader cannot read are listed with the reason, and nothing else.
const modules = ['m68846', 'm68847', 'm68848', 'm68849'];
const moduleFile = (id) => path.join(root, `sources/openstax/osbooks-chemistry-bundle/modules/${id}/index.cnxml`);
const skip = !existsSync(moduleFile('m68846'));

test('every condensed formula chapter 20 prints in its solutions reads as one structure', { skip }, async () => {
  const { keyedUnits } = await import('../../../../tools/lib/keyed-units.mjs');
  const { condensedPieces } = await import('../../../../tools/source/chemistry-shapes.mjs');
  const read = [];
  for (const id of modules) {
    for (const unit of keyedUnits(readFileSync(moduleFile(id), 'utf8')).filter((entry) => entry.keyed && entry.answer)) {
      for (const piece of condensedPieces(unit.answer)) {
        assert.ok(canon(piece), `${unit.id}: ${piece}`);
        read.push(piece);
      }
    }
  }
  assert.ok(read.length >= 20, `${read.length} condensed formulas read`);
});

test('chapter 20\'s six flagged equations: read by structure, any writing right, an isomer or a molecular formula not', () => {
  const equations = [
    ['CH≡CCH₂CH₃ + 2I₂ ⟶ CHI₂CI₂CH₂CH₃', 'HC#CCH2CH3 + 2I2 -> CH3CH2CI2CHI2', 'C4H6 + 2I2 -> C4H6I4'],
    ['CH₃CH=CHCH₃ + H₂O ⟶ CH₃CH₂CH(OH)CH₃', 'CH3CHCHCH3 + H2O -> CH3CH2CHOHCH3', 'C4H8 + H2O -> C4H10O'],
    ['CH₃CH₂OH ⟶ CH₂=CH₂ + H₂O', 'HOCH2CH3 -> CH2CH2 + H2O', 'C2H5OH -> C2H4 + H2O'],
    ['CH₃CH₂CH₂CH₂OH + CH₃C(O)OH ⟶ CH₃C(O)OCH₂CH₂CH₂CH₃ + H₂O', 'CH3(CH2)3OH + CH3COOH -> CH3COO(CH2)3CH3 + H2O', 'C4H10O + C2H4O2 -> C6H12O2 + H2O'],
    ['2CH₃CH₂COOH + CaCO₃ ⟶ (CH₃CH₂COO)₂Ca + CO₂ + H₂O', '2CH3CH2CO2H + CaCO3 -> (CH3CH2COO)2Ca + CO2 + H2O', '2C3H6O2 + CaCO3 -> (CH3CH2COO)2Ca + CO2 + H2O'],
    ['CH₃NH₂ + H₃O⁺ ⟶ CH₃NH₃⁺ + H₂O', 'H2NCH3 + H3O^+ -> CH3NH3^+ + H2O', 'CH5N + H3O^+ -> CH3NH3^+ + H2O'],
  ];
  for (const [key, other, molecular] of equations) {
    assert.ok(chemCanon(key, 'equation'), `${key} reads`);
    assert.equal(chemKeyProblem(key, 'equation', '', { written: false }), null, key);
    assert.equal(checkChem(other, key, { form: 'equation' }).status, 'correct', other);
    const verdict = checkChem(molecular, key, { form: 'equation' });
    assert.equal(verdict.status, 'form', molecular);
    assert.match(verdict.message, /condensed structural formula/, molecular);
  }
  // The source's own spaced print, a bond beside the arrow.
  assert.ok(chemCanon('CH 3 CH = CHCH 3 + H 2 O ⟶ CH 3 CH 2 CH(OH)CH 3', 'equation'));
  assert.ok(chemCanon('CH 3 CH 2 OH ⟶ CH 2 = CH 2 + H 2 O', 'equation'));
  // An isomer for a species is another reaction.
  assert.deepEqual(checkChem('CH3OCH3 -> CH2=CH2 + H2O', 'CH₃CH₂OH ⟶ CH₂=CH₂ + H₂O', { form: 'equation' }), { status: 'incorrect', message: CONDENSED_ISOMER_MESSAGE });
  // A salt of a carboxylic acid written whole is one species however it is
  // written: the metal first or last, the carboxylate -COO or -CO₂ (20.3's
  // printed 51(b), December 11, 2026).
  const key = '2CH₃CH₂COOH + CaCO₃ ⟶ (CH₃CH₂COO)₂Ca + CO₂ + H₂O';
  for (const salt of ['Ca(CH3CH2COO)2', 'Ca(CH3CH2CO2)2', '(CH3CH2CO2)2Ca', '(CH3CH2COO)2Ca', 'Ca(CH₃CH₂COO)₂']) {
    assert.equal(checkChem(`2CH3CH2COOH + CaCO3 -> ${salt} + CO2 + H2O`, key, { form: 'equation' }).status, 'correct', salt);
  }
  // …but only where the carboxylate's acid reads as one structure: a carbon
  // count, or a group that is no carboxylate, stays the "same atoms" form.
  for (const salt of ['Ca(C2H5COO)2', 'Ca(CH3COOCH2)2']) {
    const verdict = checkChem(`2CH3CH2COOH + CaCO3 -> ${salt} + CO2 + H2O`, key, { form: 'equation' });
    assert.equal(verdict.status, 'form', salt);
    assert.match(verdict.message, /same atoms as the answer’s/, salt);
  }
  // Another acid's salt, another metal, or another count is another reaction.
  for (const salt of ['Ca(CH3CH2CH2COO)2', 'Mg(CH3CH2COO)2', 'Ca(CH3CH2COO)']) {
    assert.equal(checkChem(`2CH3CH2COOH + CaCO3 -> ${salt} + CO2 + H2O`, key, { form: 'equation' }).status, 'incorrect', salt);
  }
  // The ionic writings grade as before.
  assert.equal(checkChem('2CH3CH2COOH + CaCO3 -> Ca2+ + 2CH3CH2COO- + CO2 + H2O', key, { form: 'equation' }).status, 'incorrect');
});

test('an equation of ordinary formulas grades as before, and a bare = is still an arrow', () => {
  assert.equal(checkChem('2H2 + O2 -> 2H2O', '2H₂ + O₂ ⟶ 2H₂O', { form: 'equation' }).status, 'correct');
  assert.equal(checkChem('2H2 + O2 = 2H2O', '2H₂ + O₂ ⟶ 2H₂O', { form: 'equation' }).status, 'correct');
  assert.equal(checkChem('C2H5OC2H5 + 6O2 -> 4CO2 + 5H2O', 'C₂H₅OC₂H₅ + 6O₂ ⟶ 4CO₂ + 5H₂O', { form: 'equation' }).status, 'correct', 'a carbon count is no structure');
});
