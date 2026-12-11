import test from 'node:test';
import assert from 'node:assert/strict';
import { cellWritings, changeInXWritings, condensedWritings, configurationWritings, nuclearWritings, massActionWritings, orderingWritings, quantumWritings, rateLawWritings } from './typed-writings.mjs';
import { checkChem, ORDERING_NO_SIGN } from '../../assets/js/lib/text/check-chem.mjs';
import { QUANTUM_L_RANGE, QUANTUM_ML_RANGE, QUANTUM_SHELL, QUANTUM_SUBSHELL } from '../../assets/js/lib/text/check-quantum.mjs';

// verify:typed types these into the real field; here each is graded in Node,
// so a writing the grader refuses is found before a browser is started.
test('a configuration is typed as its stem asks, then unspaced, with carets, and in shell order', () => {
  const iron = '1s²2s²2p⁶3s²3p⁶4s²3d⁶';
  assert.deepEqual(configurationWritings(iron), [{ typed: '1s2 2s2 2p6 3s2 3p6 4s2 3d6', kind: 'spaced' }]);
  assert.deepEqual(configurationWritings(iron, { variants: true }).map(({ kind }) => kind), ['unspaced', 'caret', 'shell-order']);
  assert.equal(configurationWritings(iron, { variants: true })[2].typed, '1s2 2s2 2p6 3s2 3p6 3d6 4s2');
  for (const key of [iron, '[Kr]5s²4d¹⁰', '1s²2s²2p⁶3s²3p⁶4s²3d¹⁰4p⁶5s²4d¹⁰5p⁶6s²4f¹⁴5d¹⁰']) {
    for (const { typed } of [...configurationWritings(key), ...configurationWritings(key, { variants: true })]) {
      assert.equal(checkChem(typed, key, { form: 'configuration' }).status, 'correct', `${key}: ${typed}`);
    }
  }
});

test('an ordering is typed with <, then from the other end with >, then as a comma list', () => {
  const ions = 'Si⁴⁺ < Al³⁺ < Ca²⁺ < K⁺';
  assert.deepEqual(orderingWritings(ions), [{ typed: 'Si^4+ < Al^3+ < Ca^2+ < K^+', kind: 'less-than' }]);
  assert.deepEqual(orderingWritings(ions, { variants: true }), [
    { typed: 'K+ > Ca2+ > Al3+ > Si4+', kind: 'greater-than' },
    { typed: 'Si4+, Al3+, Ca2+, K+', kind: 'comma-list' },
  ]);
  for (const key of [ions, 'Rb < Li < N < F', 'Mg²⁺ < K⁺ < Br⁻ < As³⁻']) {
    for (const { typed, kind } of [...orderingWritings(key), ...orderingWritings(key, { variants: true })]) {
      // The comma list is an expected refusal: an ordering needs < or >.
      const verdict = checkChem(typed, key, { form: 'ordering' });
      if (kind === 'comma-list') assert.deepEqual(verdict, { status: 'incorrect', message: ORDERING_NO_SIGN }, `${key}: ${typed}`);
      else assert.equal(verdict.status, 'correct', `${key}: ${typed}`);
    }
  }
});

test('a set of quantum numbers is typed as its stem asks, then in every other writing, and four wrong sets show their messages', () => {
  assert.deepEqual(quantumWritings('4 0 0 +1/2'), [{ typed: '4 0 0 1/2', kind: 'spaced' }]);
  assert.deepEqual(quantumWritings('2 1 0 +1/2', { variants: true }).map(({ kind }) => kind),
    ['other-spin', 'other-ml', 'comma-list', 'labelled', 'decimal-spin', 'wrong-l-for-n', 'wrong-ml-for-l', 'wrong-shell', 'wrong-subshell']);
  const expected = { 'wrong-l-for-n': QUANTUM_L_RANGE, 'wrong-ml-for-l': QUANTUM_ML_RANGE, 'wrong-shell': QUANTUM_SHELL, 'wrong-subshell': QUANTUM_SUBSHELL };
  for (const key of ['4 0 0 +1/2', '2 1 0 +1/2', '3 2 0 +1/2', '2 1 −1 −1/2', '1 0 0 −1/2']) {
    for (const { typed, kind } of [...quantumWritings(key), ...quantumWritings(key, { variants: true })]) {
      const verdict = checkChem(typed, key, { form: 'quantum-numbers' });
      if (expected[kind]) assert.deepEqual(verdict, { status: 'incorrect', message: expected[kind] }, `${key}: ${typed}`);
      else assert.equal(verdict.status, 'correct', `${key}: ${typed} (${kind})`);
    }
  }
});

test('a charge key is typed number first (pass A) and sign first (pass B)', async () => {
  const { chargeWritings } = await import('./typed-writings.mjs');
  assert.deepEqual(chargeWritings('4'), { numberFirst: '4+', signFirst: '+4' });
  assert.deepEqual(chargeWritings('-3'), { numberFirst: '3-', signFirst: '-3' });
});

test('a rate law is typed as the field\'s guide says, then reversed with plain orders and no "rate ="', () => {
  assert.deepEqual(rateLawWritings('rate = k[NO]²[Cl₂]'), [{ typed: 'rate = k[NO]^2[Cl2]', kind: 'guide' }]);
  assert.deepEqual(rateLawWritings('rate = k[NO]²[Cl₂]', { variants: true }), [{ typed: 'k[Cl2][NO]2', kind: 'reversed-plain-order' }]);
  assert.deepEqual(rateLawWritings('rate = k'), [{ typed: 'rate = k', kind: 'guide' }]);
  for (const key of ['rate = k[NO]²[Cl₂]', 'rate = k[NOCl]²', 'rate = k[I⁻][OCl⁻]', 'rate = k[A]²', 'rate = k', 'rate = k[CH₃CHO]²', 'rate = k[OCl⁻]²[I⁻]', 'rate = k[S₂O₈²⁻][I⁻]']) {
    for (const { typed } of [...rateLawWritings(key), ...rateLawWritings(key, { variants: true })]) {
      assert.equal(checkChem(typed, key, { form: 'rate-law' }).status, 'correct', `${key}: ${typed}`);
    }
  }
});

test('a mass-action key is typed as the guide says, and in a second ordinary writing; both grade right (Chemistry 2e 12.6)', () => {
  assert.deepEqual(massActionWritings('[F] = (k₁[F₂]/k₋₁)¹⁄²'), [{ typed: '[F] = (k1[F2]/k-1)^(1/2)', kind: 'guide' }]);
  assert.deepEqual(massActionWritings('[F] = (k₁[F₂]/k₋₁)¹⁄²', { variants: true }), [{ typed: '(k1[F2]/k-1)^0.5', kind: 'right-side-plain-powers' }]);
  assert.deepEqual(massActionWritings('Kc = [NH₃]²/([N₂][H₂]³)', { variants: true }), [{ typed: '[NH3]2/([N2][H2]3)', kind: 'right-side-plain-powers' }]);
  assert.deepEqual(massActionWritings('Ksp = [Ag⁺]²[CrO₄²⁻]'), [{ typed: 'Ksp = [Ag^+]^2[CrO4^2-]', kind: 'guide' }]);
  for (const key of ['[F] = (k₁[F₂]/k₋₁)¹⁄²', 'Kc = [NH₃]²/([N₂][H₂]³)', 'KP = P(NH₃)²/(P(N₂)P(H₂)³)', 'Ksp = [Ag⁺]²[CrO₄²⁻]', 'Ka = [H₃O⁺][A⁻]/[HA]', '[A] = [B]¹⁄³']) {
    for (const { typed } of [...massActionWritings(key), ...massActionWritings(key, { variants: true })]) {
      assert.equal(checkChem(typed, key, { form: 'mass-action' }).status, 'correct', `${key}: ${typed}`);
    }
  }
});

test('a cell schematic is typed as its stem asks, then bare, with the species of a phase reversed, and with a concentration (Chemistry 2e 17.2)', async () => {
  const { CELL_CONCENTRATION } = await import('../../assets/js/lib/text/check-cell.mjs');
  const AU = 'Pt(s) | Cu⁺(aq), Cu²⁺(aq) ‖ Au³⁺(aq) | Au(s)';
  assert.deepEqual(cellWritings(AU), [{ typed: 'Pt(s) | Cu^+(aq), Cu^2+(aq) || Au^3+(aq) | Au(s)', kind: 'closing' }]);
  assert.deepEqual(cellWritings(AU, { variants: true }), [
    { typed: 'Pt|Cu2+,Cu+||Au3+|Au', kind: 'bare-reversed-in-phase' },
    { typed: 'Pt(s) | 1 M Cu^+(aq), Cu^2+(aq) || Au^3+(aq) | Au(s)', kind: 'wrong-concentration' },
  ]);
  // A key that holds H⁺ is also typed with H₃O⁺ in its place, graded right
  // (December 3, 2026); no key on disk holds H⁺ yet, so this is the only
  // place the variant is exercised.
  assert.deepEqual(cellWritings('Pt(s) | H₂(g) | H⁺(aq) ‖ Cu²⁺(aq) | Cu(s)', { variants: true }).find((w) => w.kind === 'hydronium-for-proton'),
    { typed: 'Pt(s) | H2(g) | H3O^+(aq) || Cu^2+(aq) | Cu(s)', kind: 'hydronium-for-proton' });
  assert.equal(cellWritings(AU, { variants: true }).some((w) => w.kind === 'hydronium-for-proton'), false, 'only a key that holds H⁺');
  for (const key of [AU, 'Mg(s) | Mg²⁺(aq) ‖ Ni²⁺(aq) | Ni(s)', 'Zn(s) | Zn²⁺(aq) ‖ Sn⁴⁺(aq), Sn²⁺(aq) | Pt(s)', 'Pt(s) | H₂(g) | H⁺(aq) ‖ Cu²⁺(aq) | Cu(s)']) {
    for (const { typed, kind } of [...cellWritings(key), ...cellWritings(key, { variants: true })]) {
      const verdict = checkChem(typed, key, { form: 'cell' });
      if (kind.startsWith('wrong-')) assert.deepEqual(verdict, { status: 'form', message: CELL_CONCENTRATION }, `${key}: ${typed}`);
      else assert.equal(verdict.status, 'correct', `${key}: ${typed}`);
    }
  }
});

test('a change in an ICE table, an expression in x, is typed as a coefficient then x, and in a second writing; both grade right (Chemistry 2e 13.4)', async () => {
  const { checkAnswer } = await import('../../assets/js/lib/math/check-answer.mjs');
  assert.deepEqual(changeInXWritings('-2x'), { keys: '-2x', variant: { keys: '-2*x', kind: 'times-sign' } });
  assert.deepEqual(changeInXWritings('x'), { keys: 'x', variant: null });
  assert.deepEqual(changeInXWritings('\\frac{4}{3}x'), { keys: '4x/3', variant: { keys: '(4/3)x', kind: 'fraction-before-x' } });
  assert.deepEqual(changeInXWritings('-\\frac{1}{4}x'), { keys: '-x/4', variant: { keys: '-(1/4)x', kind: 'fraction-before-x' } });
  assert.equal(changeInXWritings('0.50'), null);
  assert.equal(changeInXWritings('6.00\\times10^{-2}'), null);
  for (const key of ['-2x', '2x', 'x', '-x', '3x', '-3x', '\\frac{4}{3}x', '-\\frac{2}{3}x', '-\\frac{1}{4}x']) {
    const { keys, variant } = changeInXWritings(key);
    for (const typed of [keys, variant?.keys].filter(Boolean)) assert.equal(await checkAnswer(typed, key, {}), 'correct', `${key}: ${typed}`);
  }
});

test('a condensed formula is typed as the guide says (pass A), then with a bond left out or a single bond typed (pass B), each graded correct', () => {
  for (const key of ['CH₃CH(OH)CH₃', 'CH₂=CH₂', 'CH≡CCH₂CH₃', 'CH₃COOH', 'HOCH₂CH₂OH', '(CH₃)₃CCl', 'CH₃CH₂CH₂CH(CH₃)CH=CH₂', 'CH₃(CH₂)₄CH₃']) {
    const { guide, variant, variantKind } = condensedWritings(key);
    assert.doesNotMatch(guide, /[₀-₉≡]/, `${key}: the guide types plain digits and #`);
    assert.equal(checkChem(guide, key, { form: 'condensed' }).status, 'correct', `${key} typed ${guide}`);
    assert.ok(['bonds-left-out', 'single-bonds-typed'].includes(variantKind), `${key}: ${variantKind}`);
    assert.notEqual(variant, guide, `${key}: pass B is another writing`);
    assert.equal(checkChem(variant, key, { form: 'condensed' }).status, 'correct', `${key} typed ${variant}`);
  }
});

test('a nuclear equation, and a particle keyed alone, is typed as the guide says (pass A), then atomic number first with p, alpha, and beta (pass B), each graded correct', () => {
  for (const [key, form] of [
    ['²⁷₁₃Al + ⁴₂He ⟶ ³⁰₁₅P + ¹₀n', 'nuclear'], ['²³⁹₉₄Pu + 15¹₀n ⟶ ²⁵⁴₁₀₀Fm + 6⁰₋₁e', 'nuclear'], ['¹⁴₇N + ⁴₂He ⟶ ¹⁷₈O + ¹₁H', 'nuclear'],
    ['¹²⁵₅₃I + ⁰₋₁e ⟶ ¹²⁵₅₂Te', 'nuclear'], ['¹₁H ⟶ ¹₀n + ⁰₊₁e + γ', 'nuclear'], ['¹₀n', 'formula'], ['⁰₋₁e', 'formula'], ['⁰₊₁e', 'formula'], ['⁴₂He', 'formula'], ['¹₁H', 'formula'],
  ]) {
    const { guide, variant, variantKind } = nuclearWritings(key);
    assert.doesNotMatch(guide, /[₀-₉⁰-⁹¹²³⟶]/, `${key}: the guide types plain digits and ->`);
    assert.equal(checkChem(guide, key, { form }).status, 'correct', `${key} typed ${guide}`);
    // An equation whose key prints no γ product is typed with one added (free).
    const plusGamma = form === 'nuclear' && !key.includes('γ');
    assert.equal(variantKind, plusGamma ? 'atomic-first-particle-words-plus-gamma' : 'atomic-first-particle-words', key);
    assert.equal(variant.endsWith(' + gamma'), plusGamma, `${key} typed ${variant}`);
    assert.notEqual(variant, guide, `${key}: pass B is another writing`);
    assert.equal(checkChem(variant, key, { form }).status, 'correct', `${key} typed ${variant}`);
  }
});
