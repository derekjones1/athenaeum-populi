// Organic names (organic-names.mjs, wired into check-text.mjs), Chemistry 2e
// chapter 20 (Derek, December 10, 2026): the locant of a double bond, a
// triple bond, or the principal group may stand before the parent name, as
// the book writes it, or before its suffix, as IUPAC 2013 does — both
// correct, either direction. Everything else about the name stays the key's.
import test from 'node:test';
import assert from 'node:assert/strict';
import { SPACE_IN_NAME_MESSAGE, gradeText } from './check-text.mjs';
import { isOrganicName, organicNameWritings } from './organic-names.mjs';

const PAIRS = [
  ['1-butyne', 'but-1-yne'],
  ['4-methyl-1-pentene', '4-methylpent-1-ene'],
  ['2-propanol', 'propan-2-ol'],
  ['2-pentanone', 'pentan-2-one'],
  ['trans-2-butene', 'trans-but-2-ene'],
  ['1,3-butadiene', 'buta-1,3-diene'],
  ['4-fluoro-4-methyl-1-octyne', '4-fluoro-4-methyloct-1-yne'],
  ['2-methyl-2-pentanol', '2-methylpentan-2-ol'],
  ['1,2-ethanediol', 'ethane-1,2-diol'],
  ['1,2,3-propanetriol', 'propane-1,2,3-triol'],
  ['cis-3-hexene', 'cis-hex-3-ene'],
  ['3,4-dimethyl-1-pentyne', '3,4-dimethylpent-1-yne'],
];

test('both locant placements are correct, either one the key', () => {
  for (const [book, iupac] of PAIRS) {
    assert.equal(gradeText(iupac, book).status, 'correct', `${iupac} under ${book}`);
    assert.equal(gradeText(book, iupac).status, 'correct', `${book} under ${iupac}`);
    assert.ok(organicNameWritings(book).includes(iupac), `${book} → ${iupac}`);
  }
});

test('another locant, a locant left out, cis/trans dropped or exchanged, a common name: still wrong', () => {
  const wrong = [
    ['trans-2-butene', '2-butene'], ['trans-2-butene', 'but-2-ene'], ['trans-2-butene', 'cis-2-butene'], ['trans-2-butene', 'cis-but-2-ene'],
    ['4-methyl-1-pentene', '4-methylpent-2-ene'], ['4-methyl-1-pentene', '4-methylpentene'],
    ['2-propanol', 'propan-1-ol'], ['2-propanol', 'propanol'], ['2-propanol', 'isopropyl alcohol'],
    ['1,3-butadiene', 'but-1,3-diene'], ['1,3-butadiene', 'buta-1,3-ene'],
  ];
  for (const [key, typed] of wrong) assert.equal(gradeText(typed, key).status, 'incorrect', `${typed} under ${key}`);
});

test('a space inside the name is the right compound, held open for its writing', () => {
  for (const [key, typed] of [['2,2-dibromobutane', '2,2-dibromo butane'], ['4-methyl-1-pentene', '4-methyl pent-1-ene']]) {
    assert.deepEqual(gradeText(typed, key), { status: 'form', message: SPACE_IN_NAME_MESSAGE }, `${typed} under ${key}`);
  }
});

test('the existing tolerance stays: a space for a hyphen, capitals', () => {
  assert.equal(gradeText('4 methylpent 1 ene', '4-methyl-1-pentene').status, 'correct');
  assert.equal(gradeText('4-Methylpent-1-ene', '4-methyl-1-pentene').status, 'correct');
  assert.equal(gradeText('Trans-2-Butene', 'trans-2-butene').status, 'correct');
});

test('no naming message of Section 2.7 is said to an organic name', () => {
  for (const [key, typed] of [['2-propanol', 'propan-1-ol'], ['1-butyne', 'butyne'], ['2,2-dibromobutane', 'dibromobutane']]) {
    assert.deepEqual(gradeText(typed, key), { status: 'incorrect' }, `${typed}: no message`);
  }
});

test('the guard reads organic names only', () => {
  for (const name of ['2,2-dibromobutane', '2-methylbutane', 'trans-1-chloropropene', '1-ethoxybutane', '1,2,3-trihydroxypropane', 'propan-2-ol', 'ethanol', 'methane']) {
    assert.ok(isOrganicName(name), name);
  }
  for (const word of ['lethal', 'methyl', 'dominant lethal', 'chromium(III) oxide', 'iron(II) chloride', 'the selenide ion', 'tetrahedral', 'sodium chloride', 'phenotype']) {
    assert.ok(!isOrganicName(word), word);
  }
  assert.deepEqual(organicNameWritings('2-methylbutane'), [], 'no unsaturation and no principal group: one writing');
});

test('a parent the key writes with no locant takes the locant 1, in either placement, and no other locant', () => {
  const right = [
    ['trans-1-chloropropene', 'trans-1-chloroprop-1-ene'], ['trans-1-chloropropene', 'trans-1-chloro-1-propene'],
    ['propene', 'prop-1-ene'], ['propene', '1-propene'],
    ['2-methylpropene', '2-methylprop-1-ene'], ['2-methylpropene', '2-methyl-1-propene'],
    ['ethanol', 'ethan-1-ol'], ['ethanol', '1-ethanol'], ['methanol', 'methan-1-ol'],
    ['cis-1-chloro-2-bromoethene', 'cis-1-chloro-2-bromoeth-1-ene'],
  ];
  for (const [key, typed] of right) assert.equal(gradeText(typed, key).status, 'correct', `${typed} under ${key}`);
  const wrong = [
    ['trans-1-chloropropene', 'trans-1-chloroprop-2-ene'], ['trans-1-chloropropene', 'trans-1-chloro-2-propene'],
    ['trans-1-chloropropene', '1-chloroprop-1-ene'], ['trans-1-chloropropene', 'cis-1-chloroprop-1-ene'],
    ['ethanol', 'ethan-2-ol'], ['ethanol', '2-ethanol'], ['propene', 'prop-2-ene'], ['methanol', 'methan-2-ol'],
    // The converse: a key that prints the locant does not take the name without it.
    ['1-butyne', 'butyne'], ['1-butyne', 'but-yne'], ['2-propanol', 'propanol'],
    // A ketone's locant is never 1, and a multiplied suffix's locants are the author's (accept).
    ['propanone', 'propan-1-one'], ['ethanediol', 'ethane-1,2-diol'],
  ];
  for (const [key, typed] of wrong) assert.equal(gradeText(typed, key).status, 'incorrect', `${typed} under ${key}`);
  for (const name of ['propanone', 'butanone', 'ethanal', 'ethanediol', 'cyclohexene', 'hexadecene', 'tert-butanol', '2-methylbutane']) {
    assert.deepEqual(organicNameWritings(name), [], `${name}: no locant added`);
  }
});

test('an ether\'s common name of two different groups takes them in either order, apart or run together (20.2)', () => {
  const right = [
    ['butyl ethyl ether', 'ethyl butyl ether'], ['butyl ethyl ether', 'ethylbutyl ether'], ['butyl ethyl ether', 'butylethyl ether'],
    ['ethyl propyl ether', 'propyl ethyl ether'], ['ethyl propyl ether', 'propylethyl ether'],
    ['methyl propyl ether', 'propyl methyl ether'],
    ['isopropylmethyl ether', 'methyl isopropyl ether'], ['isopropylmethyl ether', 'methylisopropyl ether'], ['isopropylmethyl ether', 'isopropyl methyl ether'],
    ['methyl tert-butyl ether', 'tert-butyl methyl ether'], ['ethylmethyl ether', 'methyl ethyl ether'],
  ];
  for (const [key, typed] of right) assert.equal(gradeText(typed, key).status, 'correct', `${typed} under ${key}`);
  const wrong = [
    // A different group, the alkoxy name under a common-name key, a doubled group.
    ['butyl ethyl ether', 'methyl butyl ether'], ['butyl ethyl ether', 'ethyl pentyl ether'], ['ethyl propyl ether', 'methyl propyl ether'],
    ['isopropylmethyl ether', 'propyl methyl ether'], ['butyl ethyl ether', '1-ethoxybutane'], ['butyl ethyl ether', 'ethoxybutane'],
    ['diethyl ether', 'ethyl ethyl ether'], ['isopropylmethyl ether', 'isopropyl ether'], ['butyl ethyl ether', 'butyl ethyl'],
  ];
  for (const [key, typed] of wrong) assert.equal(gradeText(typed, key).status, 'incorrect', `${typed} under ${key}`);
  for (const name of ['diethyl ether', 'dimethyl ether', 'dipropyl ether', 'ethyl ethyl ether', 'crown ether', 'petroleum ether']) {
    assert.deepEqual(organicNameWritings(name), [], `${name}: one writing`);
  }
  assert.deepEqual(organicNameWritings('butyl ethyl ether'), ['butylethyl ether', 'n-butyl ethyl ether', 'n-butylethyl ether', 'ethyl butyl ether', 'ethylbutyl ether', 'ethyl n-butyl ether']);
  // 20.1's figure labels the unbranched groups n-propyl and n-butyl.
  assert.ok(organicNameWritings('ethyl propyl ether').includes('ethyl n-propyl ether'));
  assert.ok(organicNameWritings('methyl n-propyl ether').includes('propyl methyl ether'));
  assert.ok(!organicNameWritings('isopropylmethyl ether').some((writing) => /n-/.test(writing)));
  assert.ok(!organicNameWritings('ethylmethyl ether').some((writing) => /n-/.test(writing)));
});
