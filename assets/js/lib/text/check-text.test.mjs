import { test } from 'node:test';
import assert from 'node:assert/strict';
import { acceptedForms, checkText, closedForm, foldedForms, isOlderName, isPrefixName, matchesForm, normalizeText, numeralProblem, pluralFolds, singularFolds, gradeText, ARABIC_NUMERAL_MESSAGE, MISSING_NUMERAL_MESSAGE, OLDER_NAME_MESSAGE, PREFIX_NAME_MESSAGE, UNIT_SYMBOL_CASE_MESSAGE, UNNEEDED_NUMERAL_MESSAGE } from './check-text.mjs';
import { CLASSICAL_NAMES, systematicName } from './older-names.mjs';
import { ionicName } from './prefix-names.mjs';

test('normalizeText folds case, diacritics, quotes, dashes, punctuation, articles', () => {
  const cases = [
    ['Cell', 'cell'],
    ['  the   Cell. ', 'cell'],
    ['A hypothesis', 'hypothesis'],
    ['naïve', 'naive'],
    ["Hooke's law", 'hookes law'],
    ['Hooke’s law', 'hookes law'],
    ['5′ end', '5 end'],
    ['5ʹ end', '5 end'],
    ['light-dependent reactions', 'light dependent reactions'],
    ['light–dependent reactions', 'light dependent reactions'],
    ['light dependent reactions', 'light dependent reactions'],
    ['Type 2 diabetes', 'type 2 diabetes'],
    ['(prokaryote)', 'prokaryote'],
    ['', ''],
    [null, ''],
  ];
  for (const [input, expected] of cases) {
    assert.equal(normalizeText(input), expected, JSON.stringify(input));
  }
});

test('normalizeText strips only ONE leading article and never an inner one', () => {
  assert.equal(normalizeText('the the cell'), 'the cell');
  assert.equal(normalizeText('theory of the cell'), 'theory of the cell');
  assert.equal(normalizeText('anaerobic'), 'anaerobic');
  assert.equal(normalizeText('theme'), 'theme');
});

test('acceptedForms includes the answer, dedupes, and drops empties', () => {
  assert.deepEqual(acceptedForms('cell', 'cells|Cell||the cell'), ['cell', 'cells']);
  assert.deepEqual(acceptedForms('DNA'), ['dna']);
});

test('checkText verdicts', () => {
  assert.equal(checkText('', 'cell'), 'empty');
  assert.equal(checkText('   ', 'cell'), 'empty');
  assert.equal(checkText('Cell', 'cell'), 'correct');
  assert.equal(checkText('the cells', 'cell', { accept: 'cells' }), 'correct');
  assert.equal(checkText('cells', 'cell'), 'correct', 'the regular plural folds without an accept member');
  assert.equal(checkText('ribozyme', 'ribosome'), 'incorrect');
  assert.equal(checkText('meiosis', 'mitosis'), 'incorrect');
  assert.equal(checkText('deoxyribonucleic acid', 'DNA', { accept: 'deoxyribonucleic acid' }), 'correct');
});

test('checkText has no fuzzy tolerance — a one-letter slip is incorrect', () => {
  assert.equal(checkText('photosynthesys', 'photosynthesis'), 'incorrect');
  assert.equal(checkText('photosynthesi', 'photosynthesis'), 'incorrect');
});

test('checkText folds exactly a trailing s or es onto an accepted form', () => {
  assert.deepEqual(pluralFolds('cell'), ['cells', 'celles']);
  assert.deepEqual(pluralFolds(''), []);
  assert.equal(matchesForm('gases', 'gas'), true);
  assert.equal(checkText('Ribosomes', 'ribosome'), 'correct');
  assert.equal(checkText('gases', 'gas'), 'correct');
  assert.equal(checkText('glucose transporters', 'glucose transporter'), 'correct');
  assert.equal(checkText('hypotheses', 'hypothesis'), 'incorrect', 'an irregular plural is still listed in accept');
  assert.equal(checkText('hypotheses', 'hypothesis', { accept: 'hypotheses' }), 'correct');
  assert.equal(checkText('miRNAs', 'microRNA', { accept: 'miRNA' }), 'correct', 'the fold applies to accept members too');
  assert.equal(checkText('cellss', 'cell'), 'incorrect', 'the fold is one suffix, not a stem');
  assert.equal(checkText('cellular', 'cell'), 'incorrect');
  assert.equal(checkText('ribosomes', 'ribosomal'), 'incorrect', 'no stemming: only a literal s/es suffix');
});

test('a plural key accepts its regular singular (the fold runs both ways)', () => {
  assert.equal(matchesForm('gas', 'gases'), true);
  assert.equal(checkText('receptor', 'receptors'), 'correct');
  assert.equal(checkText('organism', 'organisms'), 'correct');
  assert.equal(checkText('hydrogen bond', 'hydrogen bonds'), 'correct', 'the last word of a phrase folds');
  assert.equal(checkText('Branch', 'branches'), 'correct', '-es after a sibilant');
  assert.equal(checkText('gene', 'genes'), 'correct');
  assert.equal(checkText('cytopathic effect', 'X', { accept: 'cytopathic effects' }), 'correct', 'accept members fold too');
  assert.equal(checkText('bacterium', 'bacteria'), 'incorrect', 'an irregular singular is still listed');
  assert.equal(checkText('mosquito', 'mosquitoes'), 'incorrect', '-oes is not stripped (toes/to, does/do)');
});

test('the singular fold strips only a last word shaped like a regular plural', () => {
  assert.deepEqual(singularFolds('receptors'), ['receptor']);
  assert.deepEqual(singularFolds('gases'), ['gase', 'gas']);
  assert.deepEqual(singularFolds('genes'), ['gene'], '-es after a non-sibilant is not stripped (genes/gen, rates/rat)');
  assert.deepEqual(singularFolds(''), []);
  // Each of these was measured as a real textin key whose strip lands on a
  // different word; none is a regular plural.
  for (const [key, wrong] of [
    ['genus', 'genu'], ['taxis', 'taxi'], ['mitosis', 'mitosi'], ['stress', 'stres'],
    ['species', 'specie'], ['keystone species', 'keystone specie'],
    ['genetics', 'genetic'], ['epigenetics', 'epigenetic'], ['thermodynamics', 'thermodynamic'],
    ['70S', '70'],
  ]) {
    assert.deepEqual(singularFolds(normalizeText(key)), [], key);
    assert.equal(checkText(wrong, key), 'incorrect', `${key} must not accept ${wrong}`);
  }
  assert.deepEqual(foldedForms('cells'), ['cellss', 'cellses', 'cell']);
});

test('checkText reads "X (Y)" as correct only when X and Y each grade correct', () => {
  assert.equal(checkText('cyclic AMP (cAMP)', 'cyclic AMP', { accept: 'cAMP' }), 'correct');
  assert.equal(checkText('CAP (catabolite activator protein)', 'catabolite activator protein', { accept: 'CAP' }), 'correct');
  assert.equal(checkText('single-stranded origin (sso)', 'single-stranded origin', { accept: 'sso' }), 'correct');
  // a hedge — one half right, one half wrong — is not credited
  assert.equal(checkText('cAMP (cGMP)', 'cyclic AMP', { accept: 'cAMP' }), 'incorrect');
  assert.equal(checkText('meiosis (mitosis)', 'meiosis'), 'incorrect');
  // a parenthetical with no accepted half is still wrong, and the plural fold applies to each half
  assert.equal(checkText('receptors (proteins)', 'receptor'), 'incorrect');
  assert.equal(checkText('ribosomes (ribosome)', 'ribosome'), 'correct');
  // only one trailing parenthetical is read
  assert.equal(checkText('cyclic AMP (cAMP) (cAMP)', 'cyclic AMP', { accept: 'cAMP' }), 'incorrect');
});

// A hyphen folds to a space (normalizeText) AND to nothing (closedForm), so
// the hyphenated respelling of a closed compound grades correct without an
// accept member (October 27, 2026; before it, `fore-gut` for `foregut` had
// to be listed, Anatomy and Physiology 22.7).
test('checkText folds a hyphen to nothing as well as to a space', () => {
  assert.equal(closedForm('fore-gut'), 'foregut');
  assert.equal(closedForm('Light–dependent reactions'), 'lightdependent reactions');
  assert.equal(closedForm('the T-cell'), 'tcell');
  assert.equal(closedForm('light/dependent'), 'light dependent', 'a slash is still a space');
  assert.equal(checkText('fore-gut', 'foregut'), 'correct');
  assert.equal(checkText('semi-conservative', 'semiconservative'), 'correct');
  assert.equal(checkText('foregut', 'fore-gut'), 'correct', 'the fold runs both ways');
  assert.equal(checkText('T-cell', 'T cell'), 'correct', 'the space reading still grades');
  assert.equal(checkText('fore-guts', 'foregut'), 'correct', 'the plural fold applies to the closed reading');
  assert.equal(checkText('fore gut', 'foregut'), 'incorrect', 'a space never folds to nothing');
  assert.equal(checkText('semi-conservative', 'X', { accept: 'semiconservative' }), 'correct', 'accept members fold too');
});

test('the three element names English spells two ways are one name', () => {
  // Chemistry 2e's nomenclature items would otherwise need an accept member
  // on every sulfate; IUPAC itself prints "aluminium" and "caesium".
  assert.equal(checkText('sulphur', 'sulfur'), 'correct');
  assert.equal(checkText('copper(II) sulphate pentahydrate', 'copper(II) sulfate pentahydrate'), 'correct');
  assert.equal(checkText('sulphuric acid', 'sulfuric acid'), 'correct');
  assert.equal(checkText('aluminium fluoride', 'aluminum fluoride'), 'correct');
  assert.equal(checkText('caesium chloride', 'cesium chloride'), 'correct');
  assert.equal(checkText('aluminum fluoride', 'aluminium fluoride'), 'correct', 'in either direction');
  assert.equal(checkText('sulfite', 'sulfate'), 'incorrect');
  assert.equal(normalizeText('Aluminium sulphate'), 'aluminum sulfate');
});

test('a compound name is read with or without its parentheses and spaces, never without its numeral', () => {
  for (const typed of ['chromium(III) oxide', 'chromium (III) oxide', 'Chromium(iii) Oxide', 'chromium III oxide']) {
    assert.equal(checkText(typed, 'chromium(III) oxide'), 'correct', typed);
  }
  assert.equal(checkText('chromium(II) oxide', 'chromium(III) oxide'), 'incorrect');
  assert.equal(checkText('chromium oxide', 'chromium(III) oxide'), 'incorrect');
  assert.equal(checkText('cobalt(II) chloride hexahydrate', 'cobalt(II) chloride hexahydrate'), 'correct');
  assert.equal(checkText('cobalt(II) chloride', 'cobalt(II) chloride hexahydrate'), 'incorrect');
});

test('a chemistry form sends the response to the formula reader, and gradeText carries its message', () => {
  assert.equal(checkText('co', 'CO'), 'correct', 'as words, capitals do not count');
  assert.equal(checkText('Co', 'CO', { form: 'formula' }), 'incorrect');
  assert.equal(checkText('CO', 'CO', { form: 'formula' }), 'correct');
  assert.equal(checkText('ClNa', 'NaCl', { form: 'formula' }), 'form');
  assert.equal(checkText('2H2 + O2 -> 2H2O', '2H₂(g) + O₂(g) ⟶ 2H₂O(l)', { form: 'equation' }), 'correct');
  assert.match(gradeText('H2 + O2 -> H2O', '2H₂(g) + O₂(g) ⟶ 2H₂O(l)', { form: 'equation' }).message, /not balanced/);
  assert.deepEqual(gradeText('cell', 'cell'), { status: 'correct' });
});

// Chemistry 2e Section 2.7 retires "ferrous chloride" for "iron(II)
// chloride". A learner who types the older name has the compound right, so
// the verdict is not "Not quite" — and it is not Correct either (November
// 11, 2026: until then the name was refused with no message).
test('an older name of the keyed compound is answered as an older name, never as correct and never by a gate', () => {
  const older = { status: 'form', message: OLDER_NAME_MESSAGE };
  assert.deepEqual(gradeText('ferrous chloride', 'iron(II) chloride'), older);
  assert.deepEqual(gradeText('Ferrous Chloride', 'iron(II) chloride'), older, 'capitals do not count');
  assert.deepEqual(gradeText('ferric nitrate', 'iron(III) nitrate'), older);
  assert.deepEqual(gradeText('cupric bromide', 'copper(II) bromide'), older);
  assert.deepEqual(gradeText('mercurous chloride', 'mercury(I) chloride'), older);
  assert.deepEqual(gradeText('stannic fluoride', 'tin(IV) fluoride'), older, '-ic is 4+ for tin, not 3+');
  assert.deepEqual(gradeText('cobaltous chloride hexahydrate', 'cobalt(II) chloride hexahydrate'), older);
  assert.deepEqual(gradeText('ferrous', 'iron(II)', { accept: 'iron(II) ion' }), older, 'an ion keyed bare');
  assert.deepEqual(gradeText('ferrous ion', 'iron(II)', { accept: 'iron(II) ion' }), older);

  // The older name of a DIFFERENT compound is plainly wrong.
  assert.deepEqual(gradeText('ferric chloride', 'iron(II) chloride'), { status: 'incorrect' });
  assert.deepEqual(gradeText('ferrous bromide', 'iron(II) chloride'), { status: 'incorrect' });
  assert.deepEqual(gradeText('stannic fluoride', 'tin(II) fluoride'), { status: 'incorrect' });
  // The systematic name is still the only correct one, and a name with no
  // classical word in it is read as before.
  assert.deepEqual(gradeText('iron(II) chloride', 'iron(II) chloride'), { status: 'correct' });
  assert.deepEqual(gradeText('chromic acid', 'chromium(VI) oxide'), { status: 'incorrect' });

  // Every gate calls checkText, which must never take an older name for a key.
  assert.equal(checkText('ferrous chloride', 'iron(II) chloride'), 'incorrect');
  assert.equal(isOlderName('ferrous chloride', 'iron(II) chloride'), true);
  assert.equal(isOlderName('iron(II) chloride', 'iron(II) chloride'), false);

  // The message names neither the metal nor the numeral.
  assert.doesNotMatch(OLDER_NAME_MESSAGE, /iron|roman|numeral|\(|II/i);
});

test('the classical names come in pairs, the -ous name the lower charge, and nothing else is read', () => {
  const numeral = { i: 1, ii: 2, iii: 3, iv: 4 };
  const charge = (name) => numeral[systematicName(name).split(' ')[1]];
  const metal = (name) => systematicName(name).split(' ')[0];
  const ous = CLASSICAL_NAMES.filter((name) => name.endsWith('ous'));
  assert.equal(ous.length * 2, CLASSICAL_NAMES.length);
  for (const lower of ous) {
    const higher = `${lower.slice(0, -3)}ic`;
    assert.ok(CLASSICAL_NAMES.includes(higher), `${lower} has its -ic partner`);
    assert.equal(metal(lower), metal(higher), `${lower} and ${higher} are one metal`);
    assert.ok(charge(lower) < charge(higher), `${lower} is the lower charge`);
  }
  assert.equal(systematicName('stannous fluoride'), 'tin ii fluoride');
  assert.equal(systematicName('nitric acid'), null);
  assert.equal(systematicName('sulfurous acid'), null);
  assert.equal(systematicName('iron ii chloride'), null);
  assert.equal(systematicName(''), null);
});

// Chemistry 2e Section 2.7 names two nonmetals' compound with Greek prefixes
// and a metal's compound as an ionic compound. "titanium tetrachloride" —
// which the section's own exercise prints as the name to replace — was a
// bare "Not quite" until November 14, 2026: the compound is right and the
// method is the other one, so the learner is told which method is asked.
test('a Greek-prefix name of the keyed metal compound is answered as the other naming method, never as correct and never by a gate', () => {
  const prefixed = { status: 'form', message: PREFIX_NAME_MESSAGE };
  assert.deepEqual(gradeText('titanium tetrachloride', 'titanium(IV) chloride'), prefixed);
  assert.deepEqual(gradeText('Titanium Tetrachloride', 'titanium(IV) chloride'), prefixed, 'capitals do not count');
  assert.deepEqual(gradeText('iron trichloride', 'iron(III) chloride'), prefixed);
  assert.deepEqual(gradeText('manganese dioxide', 'manganese(IV) oxide'), prefixed);
  assert.deepEqual(gradeText('dichromium trioxide', 'chromium(III) oxide'), prefixed, 'a prefix on the metal too');
  assert.deepEqual(gradeText('divanadium pentoxide', 'vanadium(V) oxide'), prefixed, 'the prefix’s vowel dropped before oxide');
  assert.deepEqual(gradeText('copper monoxide', 'copper(II) oxide'), prefixed);
  assert.deepEqual(gradeText('cobalt dichloride hexahydrate', 'cobalt(II) chloride hexahydrate'), prefixed, 'a hydrate’s own prefix stays');
  // A metal the book names with no numeral: the counts must give its one charge.
  assert.deepEqual(gradeText('magnesium dichloride', 'magnesium chloride'), prefixed);
  assert.deepEqual(gradeText('dialuminum trioxide', 'aluminum oxide'), prefixed);
  assert.deepEqual(gradeText('magnesium trichloride', 'magnesium chloride'), { status: 'incorrect' }, 'not magnesium’s charge');

  // The prefix name of a DIFFERENT compound is plainly wrong.
  assert.deepEqual(gradeText('titanium trichloride', 'titanium(IV) chloride'), { status: 'incorrect' });
  assert.deepEqual(gradeText('iron dichloride', 'iron(III) chloride'), { status: 'incorrect' });
  assert.deepEqual(gradeText('titanium tetrabromide', 'titanium(IV) chloride'), { status: 'incorrect' });
  // A molecular compound's prefix name is its name, and is graded as any word answer.
  assert.deepEqual(gradeText('carbon tetrachloride', 'carbon tetrachloride'), { status: 'correct' });
  assert.deepEqual(gradeText('carbon tetrachloride', 'carbon dioxide'), { status: 'incorrect' });
  assert.deepEqual(gradeText('hydrogen monochloride', 'hydrogen chloride'), { status: 'incorrect' }, 'hydrogen is not a metal');
  assert.deepEqual(gradeText('dinitrogen tetroxide', 'dinitrogen tetroxide'), { status: 'correct' });
  // The systematic name is still the only correct one.
  assert.deepEqual(gradeText('titanium(IV) chloride', 'titanium(IV) chloride'), { status: 'correct' });
  assert.deepEqual(gradeText('titanium chloride', 'titanium(IV) chloride'), { status: 'incorrect', message: MISSING_NUMERAL_MESSAGE }, 'no numeral and no prefix: the numeral is what is missing');

  // Every gate calls checkText, which must never take a prefix name for a key.
  assert.equal(checkText('titanium tetrachloride', 'titanium(IV) chloride'), 'incorrect');
  assert.equal(isPrefixName('titanium tetrachloride', 'titanium(IV) chloride'), true);
  assert.equal(isPrefixName('titanium(IV) chloride', 'titanium(IV) chloride'), false);

  // What the reader makes of a name, and what it does not read.
  assert.deepEqual(ionicName('titanium tetrachloride'), { numeral: 'titanium iv chloride', bare: 'titanium chloride', fixed: false });
  assert.equal(ionicName('titanium chloride'), null, 'no prefix');
  assert.equal(ionicName('carbon tetrachloride'), null, 'a nonmetal first');
  assert.equal(ionicName('tetrachloride'), null);
  assert.equal(ionicName('triiron tetroxide'), null, 'no whole-number charge');
  assert.equal(ionicName('copper disulfate'), null, 'only a monatomic anion');

  // The message names neither a metal nor a numeral, and does not call the name wrong.
  assert.doesNotMatch(PREFIX_NAME_MESSAGE, /titanium|roman|numeral|\(|IV|wrong|incorrect/i);
});

// The commonest slip in naming a metal's compound is the charge left out;
// the next is the charge typed as an ordinary number. Both were a bare "Not
// quite" on eleven items of Chemistry 2.7 until November 14, 2026.
test('a name keyed with a charge says when the numeral is missing, and when it is typed as an ordinary number', () => {
  const missing = { status: 'incorrect', message: MISSING_NUMERAL_MESSAGE };
  const arabic = { status: 'form', message: ARABIC_NUMERAL_MESSAGE };
  assert.deepEqual(gradeText('iron chloride', 'iron(II) chloride'), missing);
  assert.deepEqual(gradeText('Iron Chloride', 'iron(II) chloride'), missing, 'capitals do not count');
  assert.deepEqual(gradeText('titanium chloride', 'titanium(IV) chloride'), missing);
  assert.deepEqual(gradeText('cobalt chloride hexahydrate', 'cobalt(II) chloride hexahydrate'), missing);
  assert.deepEqual(gradeText('iron', 'iron(II)', { accept: 'iron(II) ion' }), missing, 'an ion keyed bare');
  assert.deepEqual(gradeText('iron ion', 'iron(II)', { accept: 'iron(II) ion' }), missing);
  assert.deepEqual(gradeText('iron(2) chloride', 'iron(II) chloride'), arabic);
  assert.deepEqual(gradeText('iron 2+ chloride', 'iron(II) chloride'), arabic);
  assert.deepEqual(gradeText('titanium(4) chloride', 'titanium(IV) chloride'), arabic);
  // A wrong charge is wrong, in either notation, and so is another metal.
  assert.deepEqual(gradeText('iron(3) chloride', 'iron(II) chloride'), { status: 'incorrect' });
  assert.deepEqual(gradeText('iron(III) chloride', 'iron(II) chloride'), { status: 'incorrect' });
  assert.deepEqual(gradeText('copper chloride', 'iron(II) chloride'), { status: 'incorrect' });
  assert.deepEqual(gradeText('iron bromide', 'iron(II) chloride'), { status: 'incorrect' });
  // The right name is still the only correct one, with or without parentheses.
  assert.deepEqual(gradeText('iron(II) chloride', 'iron(II) chloride'), { status: 'correct' });
  assert.deepEqual(gradeText('iron II chloride', 'iron(II) chloride'), { status: 'correct' });
  // Only a key that writes "metal(numeral)" is read: a Roman numeral elsewhere is not a charge.
  assert.deepEqual(gradeText('type diabetes', 'Type I diabetes'), { status: 'incorrect' });
  assert.deepEqual(gradeText('sodium chloride', 'potassium chloride'), { status: 'incorrect' });
  assert.equal(numeralProblem('iron chloride', 'iron(II) chloride'), 'missing');
  assert.equal(numeralProblem('iron(2) chloride', 'iron(II) chloride'), 'arabic');
  assert.equal(numeralProblem('iron(II) chloride', 'iron(II) chloride'), null);
  // Every gate calls checkText, which reads neither as the key.
  assert.equal(checkText('iron chloride', 'iron(II) chloride'), 'incorrect');
  assert.equal(checkText('iron(2) chloride', 'iron(II) chloride'), 'incorrect');
  // Neither message gives the numeral or names the metal.
  for (const message of [MISSING_NUMERAL_MESSAGE, ARABIC_NUMERAL_MESSAGE]) assert.doesNotMatch(message, /iron|\(I|II\b|\b[2-8]\b/);
});

test('a metal of one charge named with that charge as a Roman numeral is form, said (audit G13, November 24, 2026)', () => {
  for (const [typed, key] of [['aluminum(III) fluoride', 'aluminum fluoride'], ['aluminum (III) fluoride', 'aluminum fluoride'], ['Aluminium(III) fluoride', 'aluminum fluoride'],
    ['cesium(I) chloride', 'cesium chloride'], ['barium(II) oxide', 'barium oxide'], ['potassium(I) sulfide', 'potassium sulfide'], ['beryllium(II) chloride', 'beryllium chloride']]) {
    assert.deepEqual(gradeText(typed, key), { status: 'form', message: UNNEEDED_NUMERAL_MESSAGE }, typed);
    assert.equal(checkText(typed, key), 'incorrect', 'no gate reads it as the key');
  }
  // A numeral that is not the metal's charge, or another compound, stays plainly wrong.
  assert.deepEqual(gradeText('aluminum(II) fluoride', 'aluminum fluoride'), { status: 'incorrect' });
  assert.deepEqual(gradeText('aluminum(III) chloride', 'aluminum fluoride'), { status: 'incorrect' });
  // A metal of more than one charge is not this case.
  assert.deepEqual(gradeText('iron(III) chloride', 'iron(II) chloride'), { status: 'incorrect' });
  assert.doesNotMatch(UNNEEDED_NUMERAL_MESSAGE, /aluminum|\(I|II\b|\b[1-8]\b/);
});

test('a unit symbol keeps its case against a key that names the unit (audit G11, November 24, 2026; Chemistry 2e 1.4)', () => {
  for (const [typed, key, accept] of [['M', 'meters', 'm|metres'], ['KG', 'kilograms', 'kg'], ['Kg', 'kilograms', 'kg']]) {
    assert.equal(checkText(typed, key, { accept }), 'incorrect', typed);
    assert.deepEqual(gradeText(typed, key, { accept }), { status: 'form', message: UNIT_SYMBOL_CASE_MESSAGE }, typed);
  }
  for (const [typed, key, accept] of [['m', 'meters', 'm|metres'], ['Meters', 'meters', 'm|metres'], ['kg', 'kilograms', 'kg'], ['KILOGRAMS', 'kilograms', 'kg']]) {
    assert.equal(checkText(typed, key, { accept }), 'correct', typed);
  }
  // …with a plural s, and a square or cubic unit (round 2).
  for (const [typed, key, accept] of [['Ms', 'meters', 'm|metres'], ['Kgs', 'kilograms', 'kg'], ['M3', 'cubic meters', 'm3|m^3'], ['M^3', 'cubic meters', 'm3|m^3']]) {
    assert.equal(checkText(typed, key, { accept }), 'incorrect', typed);
    assert.deepEqual(gradeText(typed, key, { accept }), { status: 'form', message: UNIT_SYMBOL_CASE_MESSAGE }, typed);
  }
  for (const [typed, key, accept] of [['kgs', 'kilograms', 'kg'], ['m3', 'cubic meters', 'm3|m^3'], ['m^3', 'cubic meters', 'm3|m^3']]) assert.equal(checkText(typed, key, { accept }), 'correct', typed);
  // Only against a unit's name: another short member keeps the word grader's folding.
  assert.equal(checkText('dna', 'deoxyribonucleic acid', { accept: 'DNA' }), 'correct');
  assert.doesNotMatch(UNIT_SYMBOL_CASE_MESSAGE, /\b(?:m|kg|M|KG)\b/);
});

test('the increment sign a Mac keyboard types is read as the Greek capital delta', () => {
  assert.equal(normalizeText('\u2206'), normalizeText('\u0394'));
  assert.notEqual(normalizeText('\u2206'), '');
  assert.equal(checkText('\u2206', 'delta', { accept: '\u0394' }), 'correct');
  assert.equal(checkText('\u0394', 'delta', { accept: '\u0394' }), 'correct');
  assert.equal(checkText('\u2207', 'delta', { accept: '\u0394' }), 'empty');
});

test('a shape name typed with the source\'s angle after it is the shape (Chemistry 7.6: "bent (109°)")', () => {
  for (const typed of ['bent (109°)', 'bent (120°)', 'bent (<120°)', 'Bent (≈ 104.5 °)', 'bent']) assert.equal(checkText(typed, 'bent'), 'correct', typed);
  assert.equal(checkText('trigonal pyramidal (107°)', 'trigonal pyramidal'), 'correct');
  assert.equal(checkText('trigonal bipyramidal (90°)', 'trigonal bipyramid', { accept: 'trigonal bipyramidal' }), 'correct', 'through an accept member');
  // Narrow: a number AND a degree sign, once, against a shape's name only.
  for (const typed of ['bent (109)', 'bent (tetrahedral)', 'linear (180°)', 'bent (109°) (120°)']) assert.equal(checkText(typed, 'bent'), 'incorrect', typed);
  assert.equal(checkText('nitrogen (109°)', 'nitrogen'), 'incorrect');
  assert.equal(gradeText('bent (109°)', 'bent').status, 'correct');
});

test('a hybridization label (Chemistry 2e chapter 8): its writings fold, another order is form, a shape is told so', async () => {
  const { hybridLabel, HYBRID_ORDER_MESSAGE, HYBRID_SHAPE_MESSAGE } = await import('./check-text.mjs');
  const right = (typed, key) => assert.deepEqual(gradeText(typed, key), { status: 'correct' }, `${typed} against ${key}`);
  for (const typed of ['sp3d', 'sp³d', 'sp^3d', 'sp^{3}d', 'sp 3 d', 'sp3 d', 'SP3D', 'Sp3d', 'sp3d hybridized', 'sp3d-hybridized', 'sp3d hybridization', 'sp3d hybrid', 'sp3d hybrid orbitals', 'the sp3d hybrid orbital', 'sp3d.']) right(typed, 'sp³d');
  for (const typed of ['sp', 'SP', 's p', 'sp hybridized', 'sp1']) right(typed, 'sp');
  right('sp3d2', 'sp³d²');
  right('sp^3d^2', 'sp³d²');
  right('sp2', 'sp²');
  right('s1p3', 'sp³');
  // The key's own orbitals in another order: form, the field open, no label given.
  for (const [typed, key] of [['dsp3', 'sp³d'], ['d2sp3', 'sp³d²'], ['p3s', 'sp³'], ['dsp3 hybridized', 'sp³d']]) {
    assert.deepEqual(gradeText(typed, key), { status: 'form', message: HYBRID_ORDER_MESSAGE }, typed);
    assert.equal(checkText(typed, key), 'incorrect', `${typed}: every gate still reads it as incorrect`);
  }
  // Another label: plainly incorrect, nothing said.
  for (const [typed, key] of [['sp3', 'sp³d'], ['sp3d', 'sp³d²'], ['sp2', 'sp³'], ['sp3', 'sp'], ['d2sp3', 'sp³d'], ['sp32', 'sp³d²'], ['sp3 (tetrahedral)', 'sp³']]) {
    assert.deepEqual(gradeText(typed, key), { status: 'incorrect' }, `${typed} against ${key}`);
  }
  // A shape's name typed for the hybridization.
  for (const typed of ['tetrahedral', 'bent (109°)', 'Trigonal planar']) {
    assert.deepEqual(gradeText(typed, 'sp³'), { status: 'incorrect', message: HYBRID_SHAPE_MESSAGE }, typed);
  }
  assert.ok(!/sp/.test(HYBRID_ORDER_MESSAGE) && !/sp/.test(HYBRID_SHAPE_MESSAGE), 'no message gives a label');
  // Read only against a hybridization key: "sp 3" is no word of another key.
  assert.equal(checkText('sp 3', 'spectroscopy'), 'incorrect');
  assert.equal(hybridLabel('d2sp3'), 'sp3d2');
  assert.equal(hybridLabel('tetrahedral'), null);
});

test('a shape typed with the source\'s own qualifier after it is the shape (Chemistry 2e 8.2, printed 19(b))', () => {
  for (const typed of ['bent, with two lone pairs', 'bent with two lone pairs', 'Bent, with 2 lone pairs', 'bent (109°), with two lone pairs', 'bent, with one lone pair']) {
    assert.equal(checkText(typed, 'bent'), 'correct', typed);
  }
  assert.equal(checkText('trigonal pyramidal, with one lone pair', 'trigonal pyramidal'), 'correct');
  assert.equal(checkText('linear, with two lone pairs', 'bent'), 'incorrect', 'a different name stays wrong');
  assert.equal(checkText('with two lone pairs', 'bent'), 'incorrect', 'the qualifier alone');
  assert.equal(checkText('chlorine, with two lone pairs', 'chlorine'), 'incorrect', 'only against a shape key');
});

test('a straight apostrophe and the curly one are one character to the grader, either way round (Chemistry, chapter 8 sweep)', () => {
  for (const [typed, key] of [["Hund's rule", 'Hund’s rule'], ['Hund’s rule', "Hund's rule"], ['Hunds rule', 'Hund’s rule'], ["Le Châtelier's principle", 'Le Châtelier’s principle']]) {
    assert.deepEqual(gradeText(typed, key), { status: 'correct' }, `${typed} against ${key}`);
  }
  assert.equal(checkText("Avogadro's number", 'mole', { accept: 'Avogadro’s number' }), 'correct', 'an accept member written curly');
  assert.equal(normalizeText("Planck's constant"), normalizeText('Planck’s constant'));
});

test('a Greek letter and its English name are one spelling, either way round (November 26, 2026)', () => {
  for (const [typed, key] of [['α particle', 'alpha particle'], ['alpha particle', 'α particle'], ['Alpha-particle', 'α particle'], ['beta decay', 'β decay'],
    ['γ rays', 'gamma ray'], ['Δ', 'delta'], ['delta', 'Δ'], ['∆', 'delta'], ['beta oxidation', 'β-oxidation'], ['sigma bond', 'σ bond'], ['pi bonds', 'π bond'],
    ['ϕ', 'phi'], ['Σ', 'sigma'], ['beta2 microglobulin', 'β₂ microglobulin'], ['CCR5-delta32', 'CCR5-Δ32']]) {
    assert.deepEqual(gradeText(typed, key), { status: 'correct' }, `${typed} against ${key}`);
  }
  // The fold reads a letter as its own name and nothing else.
  assert.equal(checkText('gamma ray', 'β ray'), 'incorrect', 'another letter');
  assert.equal(checkText('a particle', 'α particle'), 'incorrect', 'the Latin letter it resembles');
  assert.equal(checkText('beta 2 microglobulin', 'β₂ microglobulin'), 'incorrect', 'a space the key does not have is still a member to list');
  // A mu directly before a Latin letter is a unit's micro prefix (NFKD reads U+00B5 as mu), never "mu".
  assert.equal(checkText('µm', 'micrometers', { accept: 'µm' }), 'correct');
  assert.equal(checkText('mum', 'micrometers', { accept: 'µm' }), 'incorrect');
  assert.equal(normalizeText('5 µL'), '5 μl');
  assert.equal(normalizeText('μ'), 'mu');
  // So neither is an accept member beside the other: the forms are one.
  assert.deepEqual(acceptedForms('delta', 'Δ'), ['delta']);
  assert.deepEqual(acceptedForms('β-oxidation', 'beta-oxidation'), ['beta oxidation']);
});

// Chemistry 2e 18.3's printed 37 names metalloid compounds both ways —
// "tellurium dioxide or tellurium(IV) oxide", "silane or silicon(IV)
// hydride" — and the module names its silicon halides with prefixes
// ("silicon tetrafluoride"). Against a key whose element is a metalloid and
// that prints a Roman numeral, a Greek-prefix name whose counts give that
// numeral is the same compound named the other way: correct. The numeral
// messages speak of an oxidation state, not a metal ion (December 9, 2026).
test('a metalloid compound\'s prefix name is correct against its Roman-numeral key, and the numeral messages say "element"', async () => {
  const { METALLOID_MISSING_NUMERAL_MESSAGE, METALLOID_ARABIC_NUMERAL_MESSAGE } = await import('./check-text.mjs');
  const status = (typed, key) => gradeText(typed, key).status;
  assert.equal(status('germanium tetrafluoride', 'germanium(IV) fluoride'), 'correct');
  assert.equal(status('germanium difluoride', 'germanium(IV) fluoride'), 'incorrect');
  // "antimony trisulfide" counts one antimony to three sulfurs, +6: another compound by its counts.
  assert.equal(status('antimony trisulfide', 'antimony(III) sulfide'), 'incorrect');
  assert.equal(status('diantimony trisulfide', 'antimony(III) sulfide'), 'correct');
  assert.equal(status('antimony pentasulfide', 'antimony(III) sulfide'), 'incorrect');
  assert.equal(status('silicon tetrahydride', 'silicon(IV) hydride'), 'correct');
  assert.equal(status('germanium tetrahydride', 'germanium(IV) hydride'), 'correct');
  assert.equal(status('tellurium dioxide', 'tellurium(IV) oxide'), 'correct');
  assert.equal(status('arsenic trichloride', 'arsenic(III) chloride'), 'correct');
  assert.equal(status('boron trifluoride', 'boron(III) fluoride'), 'correct');
  assert.equal(status('germane', 'germanium(IV) hydride'), 'incorrect');
  assert.equal(checkText('germanium tetrafluoride', 'germanium(IV) fluoride'), 'correct');
  assert.deepEqual(gradeText('germanium fluoride', 'germanium(IV) fluoride'), { status: 'incorrect', message: METALLOID_MISSING_NUMERAL_MESSAGE });
  assert.deepEqual(gradeText('antimony sulfide', 'antimony(III) sulfide'), { status: 'incorrect', message: METALLOID_MISSING_NUMERAL_MESSAGE });
  assert.deepEqual(gradeText('tellurium(4) oxide', 'tellurium(IV) oxide'), { status: 'form', message: METALLOID_ARABIC_NUMERAL_MESSAGE });
  assert.deepEqual(gradeText('silicon(4) hydride', 'silane', { accept: 'silicon(IV) hydride' }), { status: 'form', message: METALLOID_ARABIC_NUMERAL_MESSAGE });
  for (const message of [METALLOID_MISSING_NUMERAL_MESSAGE, METALLOID_ARABIC_NUMERAL_MESSAGE]) assert.doesNotMatch(message, /\bmetal\b|\bion\b/);
  // The metal cases, unchanged.
  assert.deepEqual(gradeText('titanium tetrachloride', 'titanium(IV) chloride'), { status: 'form', message: PREFIX_NAME_MESSAGE });
  assert.deepEqual(gradeText('iron chloride', 'iron(II) chloride'), { status: 'incorrect', message: MISSING_NUMERAL_MESSAGE });
  assert.deepEqual(gradeText('iron(2) chloride', 'iron(II) chloride'), { status: 'form', message: ARABIC_NUMERAL_MESSAGE });
  assert.equal(status('titanium trichloride', 'titanium(IV) chloride'), 'incorrect');
  // A molecular compound's prefix name keyed as such is untouched.
  assert.equal(status('carbon tetrachloride', 'carbon tetrachloride'), 'correct');
});

// Chemistry 2e 19.2's printed 31(h), keyed "diamminedichlorozinc(II)": typed
// without its numeral it was told "This metal forms more than one ion", false
// of zinc. A coordination compound's name gives the metal's oxidation state
// whatever the metal (19.2: "the oxidation state of the metal … in Roman
// numerals"), so the two numeral slips on a coordination name say that,
// and name neither the metal nor the numeral (December 10, 2026).
test('a coordination name typed without its numeral, or with it as a number, is told the name gives the oxidation state (19.2 printed 31(h))', async () => {
  const { COORDINATION_MISSING_NUMERAL_MESSAGE, COORDINATION_ARABIC_NUMERAL_MESSAGE, isCoordinationName } = await import('./check-text.mjs');
  const missing = { status: 'incorrect', message: COORDINATION_MISSING_NUMERAL_MESSAGE };
  const arabic = { status: 'form', message: COORDINATION_ARABIC_NUMERAL_MESSAGE };
  for (const [key, without, number] of [
    ['diamminedichlorozinc(II)', 'diamminedichlorozinc', 'diamminedichlorozinc(2)'],
    ['diamminedibromopalladium(II)', 'diamminedibromopalladium', 'diamminedibromopalladium(2)'],
    ['tetraamminecopper(II)', 'tetraamminecopper', 'tetraamminecopper(2)'],
    ['tetraamminedibromocobalt(III) sulfate', 'tetraamminedibromocobalt sulfate', 'tetraamminedibromocobalt(3) sulfate'],
    ['tricarbonatocobaltate(III)', 'tricarbonatocobaltate', 'tricarbonatocobaltate(3)'],
    ['hexaaquairon(III)', 'hexaaquairon', 'hexaaquairon(3)'],
  ]) {
    assert.ok(isCoordinationName(key), key);
    assert.deepEqual(gradeText(without, key), missing, without);
    assert.deepEqual(gradeText(number, key), arabic, number);
    assert.equal(checkText(without, key), 'incorrect');
  }
  // A plain metal compound's slips keep their own messages, a metalloid's too.
  for (const key of ['iron(II) chloride', 'titanium(IV) chloride', 'cobalt(II) chloride hexahydrate', 'iron(II)', 'germanium(IV) fluoride', 'nitrogen(IV) oxide', 'copper(I) carbonate', 'lead(II) chromate']) {
    assert.equal(isCoordinationName(key), false, key);
  }
  assert.deepEqual(gradeText('iron chloride', 'iron(II) chloride'), { status: 'incorrect', message: MISSING_NUMERAL_MESSAGE });
  assert.deepEqual(gradeText('iron(2) chloride', 'iron(II) chloride'), { status: 'form', message: ARABIC_NUMERAL_MESSAGE });
  // The message is true of a one-charge metal: it says nothing of how many ions the metal forms.
  assert.doesNotMatch(COORDINATION_MISSING_NUMERAL_MESSAGE, /more than one|only one/);
  for (const message of [COORDINATION_MISSING_NUMERAL_MESSAGE, COORDINATION_ARABIC_NUMERAL_MESSAGE]) {
    assert.match(message, /oxidation state/);
    assert.doesNotMatch(message, /zinc|cobalt|\(I|II\b|\b[2-8]\b/);
  }
});

test('a prefix\'s symbol, or a unit that begins with it, is asked for the prefix\'s name alone (Physics 1 §1.2)', () => {
  const told = { status: 'form', message: 'Enter the name of the prefix alone.' };
  for (const typed of ['k', 'ks', 'kilosecond', 'kiloseconds', '957 ks', 'kg', 'kilo second']) assert.deepEqual(gradeText(typed, 'kilo'), told, typed);
  for (const typed of ['M', 'Mm', 'megameters', 'Mg']) assert.deepEqual(gradeText(typed, 'mega'), told, typed);
  for (const typed of ['cs', '45 ms', 'milliseconds']) assert.deepEqual(gradeText(typed, 'centi', { accept: 'milli' }), told, typed);
  for (const typed of ['µs', 'μm', 'us']) assert.deepEqual(gradeText(typed, 'micro'), told, typed);
  // Another prefix is wrong and told nothing: Mm is not mm, and the case decides.
  for (const [typed, key] of [['mm', 'mega'], ['Ms', 'kilo'], ['megaseconds', 'kilo'], ['M', 'milli'], ['s', 'kilo'], ['K', 'kilo'], ['kilopotato', 'kilo'], ['mega', 'kilo']]) {
    assert.deepEqual(gradeText(typed, key), { status: 'incorrect' }, `${typed} for ${key}`);
  }
  // The name passes; a key that is no prefix is as it was.
  for (const typed of ['kilo', 'Kilo', 'kilo-']) assert.equal(gradeText(typed, 'kilo').status, 'correct', typed);
  assert.equal(gradeText('kg', 'kilogram', { accept: 'kg' }).status, 'correct');
  assert.deepEqual(gradeText('k', 'potassium'), { status: 'incorrect' });
});
