// The rate-law form (`answerForm="rate-law"`, Chemistry 2e 12.3; Derek,
// November 26, 2026): what is free, what is form, and what is said.
import test from 'node:test';
import assert from 'node:assert/strict';
import { checkChem, chemCanon, chemKeyProblem, previewChem } from './check-chem.mjs';
import {
  RATE_ATOM_ORDER, RATE_BRACKETS, RATE_LETTER_CAPITALS, RATE_CAPITALS, RATE_CAPITAL_K, RATE_COEFFICIENT, RATE_NO_K, RATE_NUMBER_K, RATE_SUM, RATE_TWICE, RATE_UNREAD,
} from './check-rate.mjs';
import { gradeText } from './check-text.mjs';

const grade = (typed, key) => checkChem(typed, key, { form: 'rate-law' });
const KEY = 'rate = k[NO]²[Cl₂]';

test('the factors in any order, any left side or none, and every writing of an order are right', () => {
  for (const typed of ['rate = k[NO]^2[Cl2]', 'Rate = k[Cl2][NO]^2', 'k[NO]^{2}[Cl_2]', 'k[NO]^(2)[Cl₂]', 'k [NO]2 [Cl2]', 'k[NO]2[Cl2]',
    'k[NO]²[Cl₂]^1', 'k*[NO]^2*[Cl2]', 'k·[NO]^2×[Cl2]', 'k[NO]^2 x [Cl2]', 'k[NO(g)]^2[Cl2(g)]', 'r = k[NO]^2[Cl2]', 'v = k[NO]^2[Cl2]',
    'k[NO]^2[Cl2] = rate', 'rate = k[NO]^2[Cl2].', 'rate = k[NO]^2[CO]^0[Cl2]']) {
    assert.deepEqual(grade(typed, KEY), { status: 'correct' }, typed);
  }
  assert.equal(grade('k[OCl-][I-]', 'rate = k[I⁻][OCl⁻]').status, 'correct');
  assert.equal(grade('k[OCl^-][I^-]', 'rate = k[I⁻][OCl⁻]').status, 'correct');
  assert.equal(grade('k[S2O82-][I-]', 'rate = k[S₂O₈²⁻][I⁻]').status, 'correct', 'a bare charge reads every way the formula field reads it');
  assert.equal(grade('rate = k', 'rate = k').status, 'correct');
  assert.equal(grade('k[A]^0', 'rate = k').status, 'correct', 'a factor to the power 0 written out');
  assert.equal(grade('k[A]^2', 'rate = k[A]²').status, 'correct');
});

test('the right law written another way is form, and the sentence names no species and no order', () => {
  const cases = [
    ['[NO]^2[Cl2]', RATE_NO_K], ['9.1[NO]^2[Cl2]', RATE_NUMBER_K], ['rate = 9.1e0[NO]^2[Cl2]', RATE_NUMBER_K],
    ['k(NO)^2(Cl2)', RATE_BRACKETS], ['k NO^2 Cl2', RATE_BRACKETS], ['k{NO}^2{Cl2}', RATE_BRACKETS],
    ['k[no]^2[cl2]', RATE_CAPITALS], ['K[NO]^2[Cl2]', RATE_CAPITAL_K], ['k[NO][NO][Cl2]', RATE_TWICE],
  ];
  for (const [typed, message] of cases) assert.deepEqual(grade(typed, KEY), { status: 'form', message }, typed);
  assert.deepEqual(grade('k[ClNO]^2', 'rate = k[NOCl]²'), { status: 'form', message: RATE_ATOM_ORDER });
  // An unnamed species' letter is no element's symbol: the short sentence (12.3's checker).
  assert.deepEqual(grade('k[a]^2', 'rate = k[A]²'), { status: 'form', message: RATE_LETTER_CAPITALS });
  assert.deepEqual(grade('rate = 2.0e-2', 'rate = k'), { status: 'form', message: RATE_NUMBER_K });
  for (const message of [RATE_NO_K, RATE_NUMBER_K, RATE_BRACKETS, RATE_CAPITAL_K, RATE_TWICE, RATE_UNREAD, RATE_SUM, RATE_COEFFICIENT]) {
    assert.doesNotMatch(message, /\b(?:NO|Cl|first|second|zero)\b|²/, message);
  }
});

test('what is not a rate law is told so; a wrong order, a species missing or added, or another species is incorrect with nothing said', () => {
  for (const typed of ['NO + Cl2 -> NOCl', 'rate = -Δ[NO]/Δt', 'second order', 'rate = k[NO]^2[Cl2] (third order)']) {
    assert.deepEqual(grade(typed, KEY), { status: 'incorrect', message: RATE_UNREAD }, typed);
  }
  assert.deepEqual(grade('k[NO]^2 + [Cl2]', KEY), { status: 'incorrect', message: RATE_SUM });
  assert.deepEqual(grade('k 2[NO][Cl2]', KEY), { status: 'incorrect', message: RATE_COEFFICIENT });
  for (const typed of ['k[NO][Cl2]', 'k[NO]^2', 'k[NO]^2[Cl2][O2]', 'k[NO]^2[Cl2]^2', 'k[NO2]^2[Cl2]', 'k[NO]^2[Cl]']) {
    assert.deepEqual(grade(typed, KEY), { status: 'incorrect' }, typed);
  }
  assert.deepEqual(grade('k[A]', 'rate = k'), { status: 'incorrect' }, 'a species added to a zero-order law');
  // An ion typed without its charge, every factor otherwise right: the formula field's
  // sentence, its examples sharing no element with the key (12.3's checker). A wrong charge
  // or a wrong order beside it gets nothing.
  const { message } = grade('k[OCl]^2[I]', 'rate = k[OCl⁻]²[I⁻]');
  assert.equal(grade('k[OCl]^2[I]', 'rate = k[OCl⁻]²[I⁻]').status, 'incorrect');
  assert.match(message, /^An ion’s symbol ends with its charge/);
  for (const element of ['Cl', 'I', 'O']) assert.doesNotMatch(message.split('as in ')[1], new RegExp(`\\b${element}(?![a-z])`), element);
  assert.equal(grade('k[OCl-]^2[I]', 'rate = k[OCl⁻]²[I⁻]').message, message, 'one charge left off');
  assert.deepEqual(grade('k[OCl+]^2[I-]', 'rate = k[OCl⁻]²[I⁻]'), { status: 'incorrect' }, 'a wrong charge');
  assert.deepEqual(grade('k[OCl]^2[I]^2', 'rate = k[OCl⁻]²[I⁻]'), { status: 'incorrect' }, 'a wrong order beside it');
  assert.deepEqual(grade('', KEY), { status: 'empty' });
});

test('the field reads back what it has read, in the book\'s print', () => {
  assert.equal(previewChem('rate = k[NO]^2[Cl2]', 'rate-law'), 'rate = k[NO]²[Cl₂]');
  assert.equal(previewChem('k[OCl^-][I-]', 'rate-law'), 'k[OCl⁻][I⁻]');
  assert.equal(previewChem('k[A]^2', 'rate-law'), 'k[A]²');
  assert.equal(previewChem('NO + Cl2 -> NOCl', 'rate-law'), '');
});

test('the gates read the source\'s print and the page\'s print as one law', () => {
  const nocl = chemCanon('rate = k[NO]²[Cl₂]', 'rate-law');
  for (const printed of ['rate = *k*[NO]^{2}[Cl_{2}]', 'rate = k [NO]^{2} [Cl _2 ]', 'Rate = k[Cl₂][NO]²']) assert.equal(chemCanon(printed, 'rate-law'), nocl, printed);
  assert.equal(chemCanon('rate = k [ CH 3 CHO ] 2', 'rate-law'), chemCanon('rate = k[CH₃CHO]²', 'rate-law'));
  assert.equal(chemCanon('rate = k [ OCl − ] 2 [ I − ] 1', 'rate-law'), chemCanon('rate = k[OCl⁻]²[I⁻]', 'rate-law'));
  assert.equal(chemCanon('rate = *k*[I^{−}][OCl^{−}]', 'rate-law'), chemCanon('rate = k[I⁻][OCl⁻]', 'rate-law'));
  assert.equal(chemCanon('rate = *k*[*A*]^{2}', 'rate-law'), chemCanon('rate = k[A]²', 'rate-law'));
  assert.equal(chemCanon('rate = *k*', 'rate-law'), 'k');
  // 12.6's subscripted left side is no part of the law (left out of the form: the key opens "rate = k").
  assert.equal(chemCanon('Rate _1 = k [O _3 ]', 'rate-law'), chemCanon('rate = k[O₃]', 'rate-law'));
  assert.notEqual(chemCanon('rate = k[NO][Cl₂]²', 'rate-law'), nocl);
  assert.equal(chemCanon('rate = 9.1[NO]²', 'rate-law'), null);
});

test('the key is written in print, once per factor, with no accept list (the lint)', () => {
  for (const key of ['rate = k[NO]²[Cl₂]', 'rate = k', 'rate = k[A]²', 'rate = k[I⁻][OCl⁻]', 'rate = k[CH₃CHO]²']) assert.equal(chemKeyProblem(key, 'rate-law'), null, key);
  for (const key of ['rate = k[NO]^2', 'Rate = k[A]', 'rate = 9.1[NO]²', 'rate = k[NO]¹', 'rate = k[A]⁰', 'rate = k[NO]²[NO]', 'rate = k[NO(g)]²', 'rate = k[OCl-]', 'k[NO]²']) {
    assert.ok(chemKeyProblem(key, 'rate-law'), key);
  }
  assert.match(chemKeyProblem('rate = k[A]', 'rate-law', 'k[A]'), /no accept list/);
});

test('the text grader hands a rate law to this reader', () => {
  assert.equal(gradeText('k[Cl2][NO]2', KEY, { form: 'rate-law' }).status, 'correct');
  assert.equal(gradeText('k[NO][Cl2]2', KEY, { form: 'rate-law' }).status, 'incorrect');
});
