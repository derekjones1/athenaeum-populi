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
