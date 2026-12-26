/**
 * The outside review of Chemistry (December 24, 2026): what the text graders
 * refused, or answered with a false sentence. Each entry's number is its
 * place in the review.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SPACE_IN_NAME_MESSAGE, checkText, gradeText } from './check-text.mjs';
import { EACH_SYMBOL_ONCE, chemKeyProblem, previewChem } from './check-chem.mjs';
import { RATE_COEFFICIENT, RATE_COEFFICIENT_INSIDE } from './check-rate.mjs';
import { MASS_LEFT_SIDE } from './check-mass.mjs';
import { readCondensed } from './check-condensed.mjs';

const status = (input, answer, options) => gradeText(input, answer, options).status;
const all = (inputs, answer, options, expected) => {
  for (const input of inputs) assert.equal(status(input, answer, options), expected, `${input} against ${answer}`);
};

test('#469: a cation with a state symbol, typed without spaces', () => {
  const cadmium = '3Cd(s) + 2Al³⁺(aq) ⟶ 3Cd²⁺(aq) + 2Al(s)';
  all([
    '3Cd(s)+2Al^3+(aq)->3Cd^2+(aq)+2Al(s)', '3Cd(s)+2Al3+(aq)->3Cd2+(aq)+2Al(s)', '3Cd(s)+2Al³⁺(aq)→3Cd²⁺(aq)+2Al(s)',
    '3Cd(s) + 2Al^3+(aq) -> 3Cd^2+(aq) +2Al(s)', '3Cd+2Al3+->3Cd2++2Al',
  ], cadmium, { form: 'equation' }, 'correct');
  all(['Cu(s)->Cu^2+(aq)+2e-', 'Cu(s) -> Cu^2+(aq) +2e-'], 'Cu(s) ⟶ Cu²⁺(aq) + 2e⁻', { form: 'equation' }, 'correct');
  all(['Ag+(aq)+e- -> Ag(s)', 'Ag+(aq)+e-->Ag(s)'], 'Ag⁺(aq) + e⁻ ⟶ Ag(s)', { form: 'equation' }, 'correct');
  all(['Cu(s)->Cu^+(aq)+2e-', 'Cu(s)->Cu^2+(aq)+e-'], 'Cu(s) ⟶ Cu²⁺(aq) + 2e⁻', { form: 'equation' }, 'incorrect');
  all(['3Cd(s)+2Al^2+(aq)->3Cd^2+(aq)+2Al(s)', '3Cd(s)+Al^3+(aq)->3Cd^2+(aq)+2Al(s)'], cadmium, { form: 'equation' }, 'incorrect');
  // One plus sign spaced and one not, on the same side.
  assert.equal(status('MnO4-(aq) + 8H+(aq)+5e- -> Mn2+(aq) + 4H2O(l)', 'MnO₄⁻(aq) + 8H⁺(aq) + 5e⁻ ⟶ Mn²⁺(aq) + 4H₂O(l)', { form: 'equation' }), 'correct');
});

test('#179 and its kin: the noun the stem asks for, typed after the name', () => {
  const geometry = { accept: 'tetrahedron', question: 'What is the arrangement? Enter the geometry.' };
  all(['tetrahedral geometry', 'a tetrahedral geometry', 'Tetrahedral shape', 'tetrahedral structure'], 'tetrahedral', geometry, 'correct');
  all(['linear geometry', 'geometry', 'octahedral geometry', 'tetrahedral hybridization'], 'tetrahedral', geometry, 'incorrect');
  const seesaw = { accept: 'sawhorse|see saw', question: 'Predict the structure. Enter the molecular structure.' };
  all(['seesaw shape', 'seesaw-shaped', 'see-saw molecular geometry', 'a sawhorse structure', 'seesaw molecule'], 'seesaw', seesaw, 'correct');
  const pair = { question: 'What are the electron-pair geometry and the molecular structure of SF₄? Enter the electron-pair geometry.', accept: 'trigonal bipyramid' };
  all(['trigonal bipyramidal geometry', 'trigonal bipyramidal electron-pair geometry', 'trigonal bipyramidal electron domain geometry'], 'trigonal bipyramidal', pair, 'correct');
  all(['trigonal bipyramidal molecular geometry', 'trigonal bipyramidal molecular structure', 'trigonal bipyramidal shape'], 'trigonal bipyramidal', pair, 'incorrect');
  const molecule = { question: 'What are the electron-pair geometry and the molecular structure? Enter the molecular structure around the carbon atom.' };
  all(['linear molecular structure', 'linear shape'], 'linear', molecule, 'correct');
  assert.equal(status('linear electron-pair geometry', 'linear', molecule), 'incorrect');
  // Any other closing request that names one noun.
  assert.equal(status('selenide ion', 'selenide', { question: 'Name Se²⁻. Enter the ion’s name.' }), 'correct');
  assert.equal(status('selenium ion', 'selenide', { question: 'Name Se²⁻. Enter the ion’s name.' }), 'incorrect');
  assert.equal(status('sublimation transition', 'sublimation', { question: 'Which is it? Enter the name of the phase transition.' }), 'correct');
  // Not without the stem's request, and the gates (no question) see the old grader.
  assert.equal(status('linear shape', 'linear', { question: 'Which kind of equation is it?' }), 'incorrect');
  assert.equal(checkText('tetrahedral geometry', 'tetrahedral'), 'incorrect');
  // A word of reference is no noun of the answer.
  assert.equal(status('mitosis name', 'mitosis', { question: 'Enter the name.' }), 'incorrect');
});

test('#188, #191: two of the item’s names typed as a pair, and V-shaped', () => {
  const bent = { accept: 'angular', question: 'Enter the molecular structure.' };
  all(['bent/angular', 'bent or angular', 'angular / bent', 'V-shaped', 'V shape', 'a V-shaped structure'], 'bent', bent, 'correct');
  all(['bent/linear', 'bent or linear', 'T-shaped', 'V'], 'bent', bent, 'incorrect');
  assert.equal(status('V-shaped', 'linear', { question: 'Enter the molecular structure.' }), 'incorrect');
  assert.equal(status('mitosis or meiosis', 'mitosis'), 'incorrect');
  assert.equal(status('aponeurosis sheet', 'aponeurosis', { question: 'Name the sheet of tissue that attaches a muscle.' }), 'incorrect');
});

test('#139, #34: a charge in parentheses is the charge', () => {
  all(['Tc(2+)', 'Tc(+2)', 'Tc (2+)'], 'Tc²⁺', { form: 'formula' }, 'correct');
  assert.equal(status('Se(2-)', 'Se²⁻', { form: 'formula' }), 'correct');
  assert.equal(status('Rb(1+)', 'Rb⁺', { form: 'formula' }), 'correct');
  assert.equal(status('57Co(3+)', '⁵⁷Co³⁺', { form: 'formula' }), 'correct');
  assert.equal(status('127I(-)', '¹²⁷I⁻', { form: 'formula' }), 'correct');
  all(['Tc(2-)', 'Tc(3+)', 'Tc()', 'Tc(2)'], 'Tc²⁺', { form: 'formula' }, 'incorrect');
  assert.equal(status('Al(3+)(aq)+3e- -> Al(s)', 'Al³⁺(aq) + 3e⁻ ⟶ Al(s)', { form: 'equation' }), 'correct');
  assert.equal(previewChem('SO4(2-)', 'formula'), 'SO₄²⁻');
});

test('#326: a coefficient inside a bracket is told so', () => {
  const law = { form: 'rate-law' };
  for (const input of ['rate = k[A][2B]^2', 'k[A][2B]', 'k[2A][B]^2']) {
    assert.deepEqual(gradeText(input, 'rate = k[A][B]²', law), { status: 'incorrect', message: RATE_COEFFICIENT_INSIDE }, input);
  }
  assert.equal(gradeText('Kc = [2NH3]^2/([N2][3H2]^3)', 'Kc = [NH₃]²/([N₂][H₂]³)', { form: 'mass-action' }).message, RATE_COEFFICIENT_INSIDE);
});

test('#328: a numbered rate constant is a rate constant', () => {
  const law = { form: 'rate-law' };
  all(['rate = k1[O3]', 'rate = k₁[O₃]', 'rate = k_1[O3]', 'rate = k_{1}[O3]', 'rate1 = k1[O3]', 'k2 [O3]'], 'rate = k[O₃]', law, 'correct');
  assert.equal(status('rate = k1[A][B]^2', 'rate = k[A][B]²', law), 'correct');
  assert.equal(status('rate = k1', 'rate = k', law), 'correct');
  all(['rate = k1[O3]^2', 'rate = k1[O2]', 'k-1[O3]', 'k2.5[O3]'], 'rate = k[O₃]', law, 'incorrect');
  // A number set apart from k is still a number in front of a concentration.
  assert.deepEqual(gradeText('k 2[NO][Cl2]', 'rate = k[NO]²[Cl₂]', law), { status: 'incorrect', message: RATE_COEFFICIENT });
  assert.equal(previewChem('rate = k1[O3]', 'rate-law'), 'rate = k₁[O₃]');
});

test('#431: the symbol typed on the left is compared', () => {
  const quotient = 'Qc = [O₃]²/[O₂]³';
  const mass = { form: 'mass-action' };
  all(['Qc = [O3]^2/[O2]^3', 'Q = [O3]^2/[O2]^3', 'Q_c = [O3]^2/[O2]^3', '[O3]^2/[O2]^3', 'x = [O3]^2/[O2]^3'], quotient, mass, 'correct');
  for (const left of ['Qp', 'Kc', 'K', 'KP']) assert.deepEqual(gradeText(`${left} = [O3]^2/[O2]^3`, quotient, mass), { status: 'form', message: MASS_LEFT_SIDE }, left);
  assert.equal(status('Qp = [O3]^3/[O2]^2', quotient, mass), 'incorrect');
  all(['K = [Ag+][Cl-]', 'Ksp = [Ag+][Cl-]', 'Keq = [Ag+][Cl-]'], 'Ksp = [Ag⁺][Cl⁻]', mass, 'correct');
  assert.equal(status('Qsp = [Ag+][Cl-]', 'Ksp = [Ag⁺][Cl⁻]', mass), 'form');
});

test('#360, #421, #75, #531, #370, #422: what an equation may list in accept', () => {
  const lists = (key, member) => assert.equal(chemKeyProblem(key, 'equation', member), null, member);
  const refuses = (key, member) => assert.match(chemKeyProblem(key, 'equation', member) ?? '', /is none of them|already graded/, member);
  const boric = 'H₃BO₃ + H₂O ⟶ H₄BO₄⁻ + H⁺';
  lists(boric, 'B(OH)₃ + H₂O ⇌ B(OH)₄⁻ + H⁺');
  assert.equal(status('B(OH)3 + 2H2O <=> B(OH)4- + H3O+', boric, { form: 'equation', accept: 'B(OH)₃ + H₂O ⇌ B(OH)₄⁻ + H⁺' }), 'correct');
  lists('NH₃ + OCH₃⁻ ⟶ NH₂⁻ + CH₃OH', 'NH₃ + CH₃O⁻ ⇌ NH₂⁻ + CH₃OH');
  // Another set of states.
  const bromine = '2NaBr(aq) + Cl₂(g) ⟶ 2NaCl(aq) + Br₂(l)';
  lists(bromine, '2NaBr(aq) + Cl₂(g) ⟶ 2NaCl(aq) + Br₂(aq)');
  assert.equal(status('2NaBr(aq) + Cl2(g) -> 2NaCl(aq) + Br2(aq)', bromine, { form: 'equation', accept: '2NaBr(aq) + Cl₂(g) ⟶ 2NaCl(aq) + Br₂(aq)' }), 'correct');
  assert.equal(status('2NaBr(s) + Cl2(g) -> 2NaCl(aq) + Br2(aq)', bromine, { form: 'equation', accept: '2NaBr(aq) + Cl₂(g) ⟶ 2NaCl(aq) + Br₂(aq)' }), 'form');
  // The dissolved acid as its ions, beside a key that already shows ions.
  const magnesia = 'Mg(OH)₂(s) + 2HCl(aq) ⟶ Mg²⁺(aq) + 2Cl⁻(aq) + 2H₂O(l)';
  const split = 'Mg(OH)₂(s) + 2H⁺(aq) + 2Cl⁻(aq) ⟶ Mg²⁺(aq) + 2Cl⁻(aq) + 2H₂O(l)';
  lists(magnesia, split);
  all(['Mg(OH)2(s) + 2H+(aq) + 2Cl-(aq) -> Mg^2+(aq) + 2Cl-(aq) + 2H2O(l)', 'Mg(OH)2 + 2H3O+ + 2Cl- -> Mg2+ + 2Cl- + 4H2O'], magnesia, { form: 'equation', accept: split }, 'correct');
  refuses(magnesia, 'Mg(OH)₂(s) + 2H⁺(aq) ⟶ Mg²⁺(aq) + 2H₂O(l)');
  refuses('Zn(s) + 2HBr(aq) ⟶ ZnBr₂(aq) + H₂(g)', 'Zn(s) + 2H⁺(aq) + 2Br⁻(aq) ⟶ Zn²⁺(aq) + 2Br⁻(aq) + H₂(g)');
  // An ion of the products carried by a molecule of a reactant.
  lists('HF(l) + BF₃(g) ⟶ H⁺ + BF₄⁻', '2HF + BF₃ ⟶ H₂F⁺ + BF₄⁻');
  lists('HNO₃(l) + HF(l) ⟶ H₂NO₃⁺ + F⁻', 'HNO₃ + 2HF ⟶ H₂NO₃⁺ + HF₂⁻');
  refuses('HF(l) + BF₃(g) ⟶ H⁺ + BF₄⁻', 'HF + HCl + BF₃ ⟶ H₂Cl⁺ + BF₄⁻');
});

test('#575, #588, #596: a name with a space inside a word is told so', () => {
  const spaced = [
    ['tetraammine copper(II)', 'tetraamminecopper(II)'], ['tricarbonato cobaltate(III)', 'tricarbonatocobaltate(III)'],
    ['tetraamminedibromo cobalt(III) sulfate', 'tetraamminedibromocobalt(III) sulfate'], ['potassium pentachloro cuprate(II)', 'potassium pentachlorocuprate(II)'],
    ['2-methyl butane', '2-methylbutane'], ['3,3-dibromo-2-iodo pentane', '3,3-dibromo-2-iodopentane'], ['2,2,4-trimethyl pentane', '2,2,4-trimethylpentane'],
    ['1-ethoxy butane', '1-ethoxybutane'], ['4-methyl pent-1-ene', '4-methyl-1-pentene'],
  ];
  for (const [input, answer] of spaced) assert.deepEqual(gradeText(input, answer), { status: 'form', message: SPACE_IN_NAME_MESSAGE }, input);
  for (const [input, answer] of [
    ['3-methyl butane', '2-methylbutane'], ['tetraammine copper(I)', 'tetraamminecopper(II)'], ['2-methyl propane', '2-methylbutane'],
    ['2 2-dibromobutan', '2,2-dibromobutane'], ['tri ammine copper(II)', 'tetraamminecopper(II)'],
  ]) assert.notEqual(gradeText(input, answer).message, SPACE_IN_NAME_MESSAGE, input);
  assert.equal(checkText('2-methyl butane', '2-methylbutane'), 'incorrect', 'a gate still reads no key in it');
});

test('#587, #357, #358: a structure typed where a molecular formula is asked', () => {
  const said = (input, answer) => assert.deepEqual(gradeText(input, answer, { form: 'formula' }), { status: 'form', message: EACH_SYMBOL_ONCE }, input);
  said('CH3CH2CH=CHCH3', 'C₅H₁₀');
  said('CH2=CHCH2CH2CH3', 'C₅H₁₀');
  said('CH≡CCH2CH2CH3', 'C₅H₈');
  said('CH#CCH2CH2CH3', 'C₅H₈');
  said('CH3CH2CH2CH2CH3', 'C₅H₁₂');
  said('HOO-', 'HO₂⁻');
  said('H2NNH2', 'H₄N₂');
  assert.deepEqual(gradeText('CH2=CH2', 'C₅H₁₀', { form: 'formula' }), { status: 'incorrect' }, 'other atoms: read, and wrong');
  assert.match(gradeText('ClNa', 'NaCl', { form: 'formula' }).message, /usual order/);
});

test('#602: an ester or an acid written from its other end', () => {
  const graph = (text) => readCondensed(text);
  for (const [a, b] of [
    ['CH3CH2CH2CH2OOCCH3', 'CH3COOCH2CH2CH2CH3'], ['HO2CCH3', 'CH3COOH'], ['CH3O2CCH2CH3', 'CH3CH2COOCH3'], ['CH3OOCH', 'HCOOCH3'],
  ]) {
    assert.equal(graph(a).status, 'read', a);
    assert.deepEqual(graph(a).graphs, graph(b).graphs, a);
  }
  // A peroxide and the isomeric ester stay what they are.
  assert.notDeepEqual(graph('CH3OOCH3').graphs, graph('CH3OCH2OH').graphs);
  assert.notDeepEqual(graph('CH3CH2OOCCH3').graphs, graph('CH3OOCCH2CH3').graphs);
  assert.equal(status('CH3COOH + CH3CH2CH2CH2OH -> CH3CH2CH2CH2OOCCH3 + H2O', 'CH₃CH₂CH₂CH₂OH + CH₃C(O)OH ⟶ CH₃C(O)OCH₂CH₂CH₂CH₃ + H₂O', { form: 'equation' }), 'correct');
  assert.equal(status('HO2CCH3', 'CH₃COOH', { form: 'condensed' }), 'correct');
  assert.equal(status('HO2CCH2CH3', 'CH₃COOCH₃', { form: 'condensed' }), 'incorrect');
});
