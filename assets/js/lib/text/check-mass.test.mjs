// A typed mass-action expression (answerForm="mass-action", check-mass.mjs):
// Chemistry 2e 12.6's "[F] in terms of [F₂]", and from chapter 13 on the
// equilibrium-constant and reaction-quotient expressions.
import test from 'node:test';
import assert from 'node:assert/strict';
import { CHEM_FORMS, checkChem, chemCanon, chemKeyProblem, previewChem } from './check-chem.mjs';
import { checkText } from './check-text.mjs';
import {
  MASS_BRACKETS, MASS_CAPITAL_K, MASS_CAPITALS, MASS_LETTER_CAPITALS, MASS_SOLVE, MASS_SUM, MASS_TWICE, MASS_UNREAD,
  checkMassAction, massActionCanon, massActionKeyProblem, previewMassAction, readMassAction,
} from './check-mass.mjs';

const F = '[F] = (k₁[F₂]/k₋₁)¹⁄²';
const KC = 'Kc = [NH₃]²/([N₂][H₂]³)';
const KP = 'KP = P(NH₃)²/(P(N₂)P(H₂)³)';
const KA = 'Ka = [H₃O⁺][A⁻]/[HA]';
const grade = (typed, key) => checkMassAction(typed, key);
const all = (key, status, typed, message) => {
  for (const response of typed) {
    const verdict = grade(response, key);
    assert.equal(verdict.status, status, `${response} against ${key}`);
    assert.equal(verdict.message, message, `${response} against ${key}`);
  }
};

test('every algebraic writing of the expression is one answer', () => {
  all(F, 'correct', [
    '[F] = (k1[F2]/k-1)^(1/2)', '(k1[F2]/k-1)^1/2', '(k1[F2]/k-1)^{1/2}', '(k1[F2]/k-1)^0.5', '(k1[F2]/k-1)^.5', '(k1[F2]/k-1)^½', '(k₁[F₂]/k₋₁)¹⁄²',
    'sqrt(k1[F2]/k-1)', '√(k_1[F_2]/k_{-1})', '\\left(\\frac{k_1[\\ce{F2}]}{k_{-1}}\\right)^{1/2}',
    '(k1/k-1)^0.5 [F2]^0.5', 'k1^(1/2)[F2]^(1/2)/k-1^(1/2)', '[F2]^1/2 * k1^1/2 / k-1^1/2', '([F2] k1/k-1)^1/2', '[F]=((k1*[F2])/k-1)^{1/2}',
    '(k1[F2]/k-1)^1/2 = [F]', '(k1[F2(g)]/k-1)^1/2', '(k1 [F2] k-1^-1)^1/2',
  ]);
  all(KC, 'correct', ['[NH3]^2/([N2][H2]^3)', 'Kc = [NH3]^2/([N2][H2]^3)', 'K_c = [NH3]^2/([N2][H2]^3)', 'K=[NH3]2/([N2]*[H2]3)', 'Keq = [NH₃]²/([N₂][H₂]³)',
    '[NH3]^2 [N2]^-1 [H2]^-3', '[NH3]^2/[N2]/[H2]^3', '[NH3][NH3]^0[NH3]/([N2][H2]^3)'.replace('[NH3][NH3]^0[NH3]', '[NH3]^2'), '\\frac{[NH3]^2}{[N2][H2]^3}']);
  all(KP, 'correct', ['P(NH3)^2/(P(N2)P(H2)^3)', 'Kp = P_NH3^2/(P_N2 P_H2^3)', 'P_{NH3}^2/(P_{N2}P_{H2}^3)', 'p(NH3)^2/(p(N2)p(H2)^3)', 'K_P = P(NH₃)²/(P(N₂)P(H₂)³)']);
  all(KA, 'correct', ['[H3O+][A-]/[HA]', 'Ka = [A^-][H3O^+]/[HA]', '[H3O+]*[A-]/[HA]']);
});

test('a slash typed on one line is read both ways, and either reading that is the key is right', () => {
  all(KC, 'correct', ['[NH3]^2/[N2][H2]^3', '[NH3]^2 / [N2] [H2]^3']);
  all(F, 'correct', ['(k1/k-1 [F2])^(1/2)', '[F] = (k1/k-1*[F2])^.5']);
  // A written * after a quotient multiplies it, under both readings.
  all(KC, 'incorrect', ['[NH3]^2/[N2]*[H2]^3']);
  // The field reads back the stacked fraction typed flat.
  assert.equal(previewMassAction('[NH3]^2/[N2][H2]^3'), '[NH₃]²/([N₂][H₂]³)');
  assert.equal(readMassAction('[A]/[B][C]', { loose: true }).right.node.type, 'mul');
});

test('the right expression written another way is form, with the one thing to change', () => {
  all(F, 'form', ['(k1 F2/k-1)^1/2', 'F = (k1[F2]/k-1)^1/2'], MASS_BRACKETS);
  all(KC, 'form', ['(NH3)^2/((N2)(H2)^3)', 'NH3^2/(N2 H2^3)'], MASS_BRACKETS);
  all(F, 'form', ['[F]^2 = k1[F2]/k-1', 'k1[F2] = k-1[F]^2', 'k1/k-1 = [F]^2/[F2]'], MASS_SOLVE);
  all(KC, 'form', ['Kc[N2][H2]^3 = [NH3]^2'], MASS_SOLVE);
  all(F, 'form', ['[F2]^(1/2)[F2]^0*(k1/k-1)^(1/2)', '(k1[F2][F2]/(k-1[F2]))^.5'], MASS_TWICE);
  all(F, 'form', ['(k1[f2]/k-1)^1/2'], MASS_CAPITALS);
  all(KC, 'form', ['[nh3]^2/([n2][h2]^3)'], MASS_CAPITALS);
  all('Kc = [A]²/[B]', 'form', ['[a]^2/[b]'], MASS_LETTER_CAPITALS);
  all(F, 'form', ['(K1[F2]/K-1)^1/2', '(K_1[F2]/K_{-1})^1/2'], MASS_CAPITAL_K);
});

test('a wrong expression gets no sentence; what is no expression, or a sum, is told so', () => {
  all(F, 'incorrect', ['(k1[F2]/k-1)', '(k-1[F2]/k1)^1/2', '(k1[F2]/k-1)^2', '(k[F2]/k-1)^1/2', '2(k1[F2]/k-1)^1/2', '[F2] = (k1[F]/k-1)^1/2', '(k1[F]/k-1)^1/2',
    '(k1[F2])^1/2', '(k1[F2][F]/k-1)^1/2', '(K1[f2]/K-1)^1/2', 'k', '(k1[Cl2]/k-1)^1/2', '(k2[F2]/k-1)^1/2']);
  all(KC, 'incorrect', ['[N2][H2]^3/[NH3]^2', '[NH3]/([N2][H2])', '[NH3]^2/([N2][H2]^2)', 'P(NH3)^2/(P(N2)P(H2)^3)', '[NH3]^2', '[NH3]^2/([N2][H2]^3[H2O])']);
  all(KP, 'incorrect', ['[NH3]^2/([N2][H2]^3)']);
  all(KA, 'incorrect', ['[H3O+][A-]', '[HA]/([H3O+][A-])', '[H3O][A]/[HA]', '[H3O+][A+]/[HA]', '[H3O+][B-]/[HB]']);
  all(KA, 'form', ['[h3o+][a-]/[ha]'], MASS_CAPITALS);
  all(F, 'incorrect', ['F2 <=> 2F', 'the square root of k1', '1/2', '(k1[F2]/k-1', '[F] = k1 = k-1', '(k1[fluorine gas]/k-1)^1/2'], MASS_UNREAD);
  all(F, 'incorrect', ['k1[F2] - k-1[F]^2', '(k1[F2] + k-1)^1/2'], MASS_SUM);
  assert.deepEqual(grade('', F), { status: 'empty' });
  assert.deepEqual(grade('   ', F), { status: 'empty' });
});

test('no sentence names a symbol or a power of the key', () => {
  for (const message of [MASS_UNREAD, MASS_SUM, MASS_BRACKETS, MASS_TWICE, MASS_SOLVE, MASS_CAPITALS, MASS_LETTER_CAPITALS, MASS_CAPITAL_K]) {
    assert.doesNotMatch(message, /F₂|\[F|k₁|k1|NH|¹⁄²|1\/2|square root/);
  }
});

test('the field reads back what it has read, in the book\'s print', () => {
  assert.equal(previewMassAction('[F] = (k1[F2]/k-1)^(1/2)'), F);
  assert.equal(previewMassAction('sqrt(k1[F2]/k-1)'), '√(k₁[F₂]/k₋₁)');
  assert.equal(previewMassAction('K_c = [NH3]^2/([N2][H2]^3)'), 'Kc = [NH₃]²/([N₂][H₂]³)');
  assert.equal(previewMassAction('Kp = P_NH3^2/(P_N2 P_H2^3)'), 'Kp = P(NH₃)²/(P(N₂)P(H₂)³)');
  assert.equal(previewMassAction('[A]^-1 [B]^1.5'), '[A]⁻¹[B]³⁄²');
  assert.equal(previewMassAction('[H3O+][A-]/[HA]'), '[H₃O⁺][A⁻]/[HA]');
  for (const unread of ['', 'the square root', 'k1[F2] - k-1', '(k1[F2', '[f2]']) assert.equal(previewMassAction(unread), '', unread);
});

test('a key is the expression in print, solved for one quantity, reading one way', () => {
  for (const key of [F, KC, KP, KA, 'Qc = [SO₃]²/([SO₂]²[O₂])', '[NOCl₂] = k₁[NO][Cl₂]/k₋₁', 'Ksp = [Ag⁺]²[CrO₄²⁻]']) assert.equal(massActionKeyProblem(key), null, key);
  assert.match(massActionKeyProblem('[F] = (k1[F2]/k-1)^1/2'), /not written in print.*"\[F\] = \(k₁\[F₂\]\/k₋₁\)¹⁄²"/);
  assert.match(massActionKeyProblem('(k₁[F₂]/k₋₁)¹⁄²'), /no left side/);
  assert.match(massActionKeyProblem('[F]² = k₁[F₂]/k₋₁'), /no left side that is one quantity/);
  assert.match(massActionKeyProblem('[F] = √(k₁[F₂]/k₋₁)'), /writes a root/);
  assert.match(massActionKeyProblem('Kc = [NH₃]²/[N₂][H₂]³'), /reads two ways/);
  assert.match(massActionKeyProblem('Kc = [NH₃][NH₃]/([N₂][H₂]³)'), /twice/);
  assert.match(massActionKeyProblem('Kc = NH₃²/(N₂H₂³)'), /square brackets|does not read/);
  assert.match(massActionKeyProblem('Kc = [NH₃]² + [N₂]'), /does not read as a mass-action expression/);
  assert.match(massActionKeyProblem(F, '(k1[F2]/k-1)^0.5'), /no accept list/);
});

test('the form is dispatched with the other chemistry forms, and the word grader reads it', () => {
  assert.ok(CHEM_FORMS.includes('mass-action'));
  assert.equal(checkChem('sqrt(k1[F2]/k-1)', F, { form: 'mass-action' }).status, 'correct');
  assert.equal(checkChem('(k1[F2]/k-1)^1/2.', F, { form: 'mass-action' }).status, 'correct', 'a closing period is not part of it');
  assert.equal(checkText('(k1[F2]/k-1)^(1/2)', F, { form: 'mass-action' }), 'correct');
  assert.equal(checkText('(k-1[F2]/k1)^(1/2)', F, { form: 'mass-action' }), 'incorrect');
  assert.equal(previewChem('(k1[F2]/k-1)^.5', 'mass-action'), '(k₁[F₂]/k₋₁)¹⁄²');
  assert.equal(chemKeyProblem(F, 'mass-action'), null);
  // One spelling for the key and for the source's print of it.
  assert.equal(chemCanon(F, 'mass-action'), '[F]^1 = [F2]^0.5 k-1^-0.5 k1^0.5');
  assert.equal(massActionCanon('[F] = ( k _1 [F _2 ] / k _{−1} )^{1/2}'), chemCanon(F, 'mass-action'));
  assert.equal(massActionCanon('nothing here'), null);
});

// Chemistry 2e 13.2's Example 4 Check Your Learning: "Write the equations
// relating K_c to K_P", answered K_P = K_c(RT)^−1 and K_P = K_c(RT). The gas
// constant R and the temperature T are symbols with a net power; before
// chapter 13 a bare R or T read as no formula and nothing read.
const KP1 = 'KP = Kc(RT)⁻¹';
const KP0 = 'KP = Kc(RT)';
test('the gas constant and the temperature: R and T are symbols with a net power', () => {
  for (const key of [KP1, KP0]) assert.equal(massActionKeyProblem(key), null, key);
  all(KP1, 'correct', ['KP = Kc(RT)^-1', 'Kc/(RT)', 'Kc(RT)^-1', 'Kc R^-1 T^-1', 'KP = Kc/RT', 'Kp = Kc/(R*T)', 'K_P = K_c (RT)^{-1}', 'KP = Kc/R/T']);
  all(KP1, 'incorrect', ['Kc(RT)', 'Kc(RT)^2', 'Kc RT^-1', 'Kc/(RT)^-1', 'KP = Kc', 'Kc = Kc(RT)^-1', 'K = Kc(RT)^-1'], undefined);
  all(KP1, 'form', ['KP(RT) = Kc', 'Kc = KP(RT)'], MASS_SOLVE);
  all(KP0, 'correct', ['Kc(RT)', 'KP = KcRT', 'Kc*R*T', 'Kc R T', 'KP = Kc(RT)^1']);
  all(KP0, 'incorrect', ['Kc(RT)^-1', 'Kc/RT', 'KP(RT) = Kc', 'KP = Kc(RT)^2'], undefined);
  all(KP0, 'form', ['Kc = KP/(RT)', 'KP/(RT) = Kc'], MASS_SOLVE);
  // A K or a Q on the right makes the left side the quantity asked, not a label.
  assert.equal(readMassAction(KP1).left.label, false);
  assert.equal(readMassAction(KC).left.label, true, 'Kc = [NH₃]²/… keeps its label: K = … is another name for it');
  assert.equal(chemCanon(KP1, 'mass-action'), 'K:p^1 = K:c^1 R^-1 T^-1');
  assert.equal(massActionCanon('K _P = K _c ( RT )^{-1}'), chemCanon(KP1, 'mass-action'), 'the source\'s print of it');
  // The field reads back the product in its parentheses.
  assert.equal(previewMassAction('KP = Kc(RT)^-1'), KP1);
  assert.equal(previewMassAction('Kc(RT)'), 'Kc(RT)');
  assert.equal(previewMassAction('Kc/RT'), 'Kc/(RT)');
});

test('R and T are read only where no species is meant: in square brackets, or with a small letter or a digit after, they are what they were', () => {
  // A general species in square brackets stays a species.
  assert.equal(chemCanon('Kc = [R][T]', 'mass-action'), 'K:c^1 = [?R]^1 [?T]^1');
  // Radium, tellurium, titanium are element symbols, not R or T: a bare one is a concentration without brackets.
  for (const typed of ['Kc Ra', 'Kc Te', 'Kc Ti']) assert.equal(readMassAction(typed).symbols.some((entry) => entry.constant), false, typed);
  assert.equal(readMassAction('Kc T2').junk, true, 'T₂ is no symbol');
  // Every key the corpus carried before, and the acid's general species, read as before.
  assert.equal(chemCanon(F, 'mass-action'), '[F]^1 = [F2]^0.5 k-1^-0.5 k1^0.5');
  assert.match(chemCanon(KA, 'mass-action'), /^K:a\^1 = \S+\^1 \[H3O\^\+\]\^1 \[HA\]\^-1$/);
  all(KA, 'correct', ['[H3O+][A-]/[HA]']);
  all(KC, 'correct', ['K = [NH3]^2/([N2][H2]^3)']);
});

// Chemistry 2e 13.2's reaction quotients: a pure solid or liquid typed into
// the expression, an inverted quotient, a numerator of 1 dropped, an ion
// without its charge — each a wrong expression, with no sentence.
test('13.2: a solid or a liquid in the expression, an ion without its charge, a quotient inverted are wrong', () => {
  all('Qc = [SO₂]', 'correct', ['[SO2]', 'Qc = [SO2]', 'Q = [SO2]']);
  all('Qc = [SO₂]', 'incorrect', ['Qc = [BaO][SO2]/[BaSO3]', '[BaO][SO2]', '1/[SO2]'], undefined);
  all('Qc = 1/([P₄][O₂]⁵)', 'correct', ['1/([P4][O2]^5)', '[P4]^-1[O2]^-5', '1/[P4][O2]^5']);
  all('Qc = 1/([P₄][O₂]⁵)', 'incorrect', ['[P4O10]/([P4][O2]^5)', '[P4][O2]^5'], undefined);
  all('Qc = [CO₂]/([CH₄][O₂]²)', 'incorrect', ['[CO2][H2O]^2/([CH4][O2]^2)'], undefined);
  all('Qc = [H₂O]⁵', 'incorrect', ['[H2O]', '[CuSO4][H2O]^5'], undefined);
  all('Qc = [NH₄⁺][OH⁻]/[NH₃]', 'correct', ['[NH4+][OH-]/[NH3]']);
  all('Qc = [NH₄⁺][OH⁻]/[NH₃]', 'incorrect', ['[NH4][OH]/[NH3]', '[NH4+][OH-]/([NH3][H2O])'], undefined);
  all('Kc = [Ag⁺][Cl⁻]', 'incorrect', ['[Ag+][Cl-]/[AgCl]'], undefined);
  for (const key of ['Qc = [CH₃Cl][HCl]/([CH₄][Cl₂])', 'Qc = [Br]²/[Br₂]', 'Qc = [CO₂]⁸[H₂O]¹⁰/([C₄H₁₀]²[O₂]¹³)', 'Kc = 1/([Pb²⁺][Cl⁻]²)', 'Qc = [H₂O]⁵', 'Qc = [SO₂]']) assert.equal(massActionKeyProblem(key), null, key);
});
