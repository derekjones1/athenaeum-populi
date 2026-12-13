// The nuclear-equation reader (check-nuclear.mjs, `answerForm="nuclear"`),
// Chemistry 2e chapter 21 (approved December 11, 2026), and the particle
// writings it lends the formula form for a "missing species" item. The
// playbook's verdict table is tested in tools/build/documentation.test.mjs;
// this file holds the reader, the book's particle table, and every keyed
// equation of the chapter as the source prints it.
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  NUCLEAR_ATOMIC_UNBALANCED, NUCLEAR_BOTH_UNBALANCED, NUCLEAR_CAPITALS, NUCLEAR_EXAMPLES, NUCLEAR_GAMMA_MISSING, NUCLEAR_MASS_UNBALANCED, NUCLEAR_UNREAD,
  NUCLEAR_WRONG_ATOMIC, checkNuclear, nuclearCanon, nuclearKeyProblem, previewNuclear, readNuclearSpecies,
} from './check-nuclear.mjs';
import { ISOTOPE_MASS_MESSAGE, NUCLIDE_NUMBERS_MESSAGE, NUCLIDE_UNREAD_MESSAGE, chemCanon, chemKeyProblem, checkChem, previewChem } from './check-chem.mjs';

const grade = (typed, key, accept = '') => checkChem(typed, key, { form: 'nuclear', accept });

test('every writing of a nuclide: either prescript first, braces, Unicode, spaces', () => {
  const key = '²⁷₁₃Al + ⁴₂He ⟶ ³⁰₁₅P + ¹₀n';
  for (const typed of [
    '^27_13Al + ^4_2He -> ^30_15P + ^1_0n', '_13^27Al + _2^4He -> _15^30P + _0^1n', '^{27}_{13}Al + ^{4}_{2}He --> ^{30}_{15}P + ^{1}_{0}n',
    '²⁷₁₃Al + ⁴₂He → ³⁰₁₅P + ¹₀n', '^27_13 Al+^4_2 He⟶^30_15 P+^1_0 n', '^4_2He + ^27_13Al -> ^1_0n + ^30_15P', ' ^ 27 _ 13 Al + ^4_2He -> ^30_15P + ^1_0n',
  ]) assert.equal(grade(typed, key).status, 'correct', typed);
});

test('the particles of the book\'s table, each in every writing it and its glossary print, are one species', () => {
  // Figure 21.2 ("Nuclearrxs"): ⁴₂He or ⁴₂α; ⁰₋₁e or ⁰₋₁β; ⁰₊₁e or ⁰₊₁β; ¹₁H or ¹₁p; ¹₀n; γ.
  const same = [
    ['^4_2He', '^4_2α', 'α', '^4_2alpha', 'alpha', 'ALPHA'],
    ['^0_-1e', '^0_-1β', 'β', 'β-', 'β^-', 'beta', 'beta-', '^0_-1beta', '⁰₋₁e', '^0_−1e', 'β⁻'],
    ['^0_+1e', '^0_1e', '^0_+1β', '^0_1β', 'β+', 'β^+', 'beta+', '⁰₊₁e', 'β⁺'],
    ['^1_1H', '^1_1p', '¹₁p'],
    ['^1_0n', '¹₀n'],
    ['γ', '^0_0γ', 'gamma'],
  ];
  const id = (text) => readNuclearSpecies(text).map((one) => `${one.a}_${one.z}`)[0];
  for (const writings of same) {
    for (const writing of writings) assert.equal(id(writing), id(writings[0]), `${writing} is ${writings[0]}`);
  }
  assert.notEqual(id('β+'), id('β'));
  // In an equation: an alpha decay with α, a beta decay with β, a positron emission with β+, gamma with the word.
  assert.equal(grade('^238_92U -> ^234_90Th + alpha', '²³⁸₉₂U ⟶ ²³⁴₉₀Th + ⁴₂He').status, 'correct');
  assert.equal(grade('^212_83Bi -> ^212_84Po + beta', '²¹²₈₃Bi ⟶ ²¹²₈₄Po + ⁰₋₁e').status, 'correct');
  assert.equal(grade('^212_83Bi -> ^212_84Po + β- ', '²¹²₈₃Bi ⟶ ²¹²₈₄Po + ⁰₋₁e').status, 'correct');
  assert.equal(grade('^1_0n -> ^1_1p + β', '¹₀n ⟶ ¹₁H + ⁰₋₁e').status, 'correct');
  assert.equal(grade('^1_1p -> ^1_0n + β+', '¹₁H ⟶ ¹₀n + ⁰₊₁e').status, 'correct');
  assert.equal(grade('^1_1p -> ^1_0n + β+ + gamma', '¹₁H ⟶ ¹₀n + ⁰₊₁e + γ').status, 'correct');
  // β+ typed with no space before the separator: the sign may be the charge or the plus.
  assert.equal(grade('^1_1p->^1_0n+β++γ', '¹₁H ⟶ ¹₀n + ⁰₊₁e + γ').status, 'correct');
  assert.equal(grade('^1_1p + β -> ^1_0n', '¹₁H + ⁰₋₁e ⟶ ¹₀n').status, 'correct');
});

test('the verdicts: coefficients, a species typed twice, sides exchanged, wrong numbers, unbalanced, unreadable', () => {
  const key = '²³⁵₉₂U ⟶ ⁹⁶₃₇Rb + ¹³⁵₅₅Cs + 4¹₀n';
  assert.equal(grade('^235_92U -> ^96_37Rb + ^135_55Cs + 4^1_0n', key).status, 'correct');
  assert.equal(grade('^235_92U -> ^96_37Rb + ^135_55Cs + 2^1_0n + 2^1_0n', key).status, 'correct');
  assert.equal(grade('^235_92U -> ^96_37Rb + ^135_55Cs + ^1_0n + ^1_0n + ^1_0n + ^1_0n', key).status, 'correct');
  assert.equal(grade('^235_92U -> ^96_37Rb + ^135_55Cs + 3^1_0n', key).message, NUCLEAR_MASS_UNBALANCED);
  assert.equal(grade('^235_92U -> ^96_37Rb + ^135_54Cs + 4^1_0n', key).message, NUCLEAR_WRONG_ATOMIC);
  assert.equal(grade('^96_37Rb + ^135_55Cs + 4^1_0n -> ^235_92U', key).status, 'incorrect');
  assert.equal(grade('^96_37Rb + ^135_55Cs + 4^1_0n -> ^235_92U', key).message, undefined);
  assert.equal(grade('^235_92U -> ^96_37Rb + ^135_55CS + 4^1_0n', key).message, NUCLEAR_CAPITALS);
  assert.equal(grade('^235_92U -> ^96_37Rb + ^135_55Cs + 4n', key).status, 'form');
  // Atomic numbers off alone, and both.
  assert.equal(grade('^14_7N + ^4_2He -> ^17_8O + ^1_0n', '¹⁴₇N + ⁴₂He ⟶ ¹⁷₈O + ¹₁H').message, NUCLEAR_ATOMIC_UNBALANCED);
  assert.equal(grade('^14_7N + ^4_2He -> ^17_8O + ^0_0γ', '¹⁴₇N + ⁴₂He ⟶ ¹⁷₈O + ¹₁H').message, NUCLEAR_BOTH_UNBALANCED);
  for (const typed of ['^14_7N + ^4_2He', '^14_7N + ^4_2He -> ^17_8O -> ^1_1H', '^14_7N + ^4_2He <=> ^17_8O + ^1_1H', '2H2 + O2 -> 2H2O', '^14_7N(g) + ^4_2He -> ^17_8O + ^1_1H', '^14_7N^+ + ^4_2He -> ^17_8O + ^1_1H']) {
    assert.equal(grade(typed, '¹⁴₇N + ⁴₂He ⟶ ¹⁷₈O + ¹₁H').message, NUCLEAR_UNREAD, typed);
  }
  assert.equal(checkNuclear('   ', '¹⁴₇N + ⁴₂He ⟶ ¹⁷₈O + ¹₁H').status, 'empty');
});

test('no message names a species of the key, and the example in a sentence is none of the item\'s species', () => {
  const key = '¹⁴₇N + ¹₀n ⟶ ¹⁴₆C + ¹₁H';
  const verdict = grade('^14N + ^1n -> ^14C + ^1H', key);
  assert.equal(verdict.status, 'form');
  assert.ok(!verdict.message.includes('^14_6C'), verdict.message);
  assert.ok(verdict.message.includes(NUCLEAR_EXAMPLES[1]));
  assert.ok(grade('N + n -> C + H', key).message.includes(NUCLEAR_EXAMPLES[1]));
});

test('the "Read as:" echo prints in the book\'s print; the key is held to it', () => {
  assert.equal(previewNuclear('^27_13Al + alpha -> ^30_15P + ^1_0n'), '²⁷₁₃Al + α ⟶ ³⁰₁₅P + ¹₀n');
  assert.equal(previewNuclear('^0_1e'), '⁰₊₁e');
  assert.equal(previewChem('4^1_0n + beta+ -> ^4_2He', 'nuclear'), '4¹₀n + β⁺ ⟶ ⁴₂He');
  assert.equal(chemKeyProblem('²⁷₁₃Al + ⁴₂He ⟶ ³⁰₁₅P + ¹₀n', 'nuclear'), null);
  assert.match(chemKeyProblem('^27_13Al + ^4_2He -> ^30_15P + ^1_0n', 'nuclear'), /book's print/);
  assert.equal(chemKeyProblem('^27_13Al + ^4_2He -> ^30_15P + ^1_0n', 'nuclear', '', { written: false }), null);
  assert.match(chemKeyProblem('²⁷₁₃Al + ⁴₂He ⟶ ³⁰₁₅P', 'nuclear'), /does not balance in mass number/);
  assert.match(chemKeyProblem('²⁷Al + ⁴₂He ⟶ ³⁰₁₅P + ¹₀n', 'nuclear'), /without its atomic number/);
  // No accept member is the key in another writing.
  assert.match(nuclearKeyProblem('²⁷₁₃Al + ⁴₂He ⟶ ³⁰₁₅P + ¹₀n', '⁴₂α + ²⁷₁₃Al ⟶ ³⁰₁₅P + ¹₀n'), /already graded correct/);
  assert.equal(grade('^27_13Al + ^4_2He -> ^30_15P + ^1_0n', '²⁷₁₃Al + ⁴₂He ⟶ ³⁰₁₅P + ¹₀n').status, 'correct');
});

// Every keyed equation of chapter 21 as the source's MathML reads (the gate's
// answerText writing). Each reads under the form, and the source's defects
// are refused by the key rule, never silently read.
test('chapter 21: every keyed source equation reads, and each defect is refused', () => {
  const sound = [
    '^{27}_{13} Al +^{4}_{2} He ⟶^{30}_{15} P +^{1}_{0} n', '^{239}_{94} Pu +^{4}_{2} He ⟶^{242}_{96} Cm +^{1}_{0} n',
    '^{14}_{7} N +^{4}_{2} He ⟶^{17}_{8} O +^{1}_{1} H', '^{235}_{92} U ⟶^{96}_{37} Rb +^{135}_{55} Cs + 4^{1}_{0} n',
    '^{232}_{90} Th +^{1}_{0} n ⟶^{233}_{90} Th', '^{238}_{92} U +^{2}_{1} H ⟶^{239}_{92} U +^{1}_{1} H',
    '^{125}_{53} I +^{0}_{−1} e ⟶^{125}_{52} Te', '^{1}_{0} n ⟶^{1}_{1} p +^{0}_{-1} e', '^{212}_{83} Bi ⟶^{212}_{84} Po +^{0}_{-1} e',
    '^{90}_{38} Sr ⟶^{90}_{39} Y +^{0}_{-1} e', '^{241}_{95} Am +^{4}_{2} He ⟶^{244}_{97} Bk +^{1}_{0} n',
    '^{239}_{94} Pu + 15^{1}_{0} n ⟶^{254}_{100} Fm + 6^{0}_{−1} e', '^{250}_{98} Cf +^{11}_{5} B ⟶^{257}_{103} Lr + 4^{1}_{0} n',
    '^{249}_{98} Cf +^{15}_{7} N ⟶^{260}_{105} Db + 4^{1}_{0} n', '^{133}_{53} I ⟶^{133}_{54} Xe +^{0}_{−1} e',
    '^{238}_{92} U ⟶^{234}_{90} Th +^{4}_{2} He', '^{234}_{90} Th ⟶^{234}_{91} Pa +^{0}_{-1} e', '^{238}_{92} U +^{1}_{0} n ⟶^{239}_{93} Np +^{0}_{-1} e',
  ];
  for (const printed of sound) {
    assert.equal(chemKeyProblem(printed, 'nuclear', '', { written: false }), null, printed);
    assert.ok(nuclearCanon(printed), printed);
    assert.equal(grade(previewNuclear(printed), previewNuclear(printed)).status, 'correct', printed);
  }
  const defects = [
    ['^{14}_{7} C +^{1}_{0} n ⟶^{14}_{6} C +^{1}_{1} H', /atomic number 7 on C/], // 21.2 fs-idp225643904(b): ¹⁴₇N is meant
    ['^{238}_{192} U +^{2}_{1} H ⟶^{239}_{92} U +^{1}_{1} H', /atomic number 192 on U/], // as read before the mphantom fix: refused, never read
    ['^{8}_{5} B ⟶^{8}_{4} Be +^{0}_{-1} e', /atomic number/], // 21.3 fs-idp92569456(b): a positron is asked
    ['^{1}_{1} p +^{0}_{-1} e ⟶^{1}_{0} p', /not the particle's/], // 21.3 fs-idp50277600(c): ¹₀n is meant
  ];
  for (const [printed, why] of defects) assert.match(chemKeyProblem(printed, 'nuclear', '', { written: false }) ?? '', why, printed);
  assert.equal(chemCanon('²⁷₁₃Al + ⁴₂He ⟶ ³⁰₁₅P + ¹₀n', 'nuclear'), chemCanon(sound[0], 'nuclear'));
});

// Parent ruling (chapter 21 gate, round 3): a γ ray among the products is free
// where the key prints none; among the reactants it is not; where the key
// prints one it is required, and its absence is `form`.
test('a γ ray among the products: free where the key prints none, required where it prints one', () => {
  const capture = '¹²⁵₅₃I + ⁰₋₁e ⟶ ¹²⁵₅₂Te';
  const thorium = '²³²₉₀Th + ¹₀n ⟶ ²³³₉₀Th';
  for (const [key, typed] of [
    [thorium, '^232_90Th + ^1_0n -> ^233_90Th + γ'], [thorium, '^232_90Th + ^1_0n -> ^233_90Th + gamma'], [thorium, '^232_90Th + ^1_0n -> γ + ^233_90Th'],
    [thorium, '^232_90Th + ^1_0n -> ^233_90Th + ^0_0γ'], [thorium, '^232_90Th + ^1_0n -> ^233_90Th + 2gamma'], [capture, '^125_53I + ^0_-1e -> ^125_52Te + gamma'],
    [capture, '^125_53I + beta -> ^125_52Te + ^0_0gamma'],
  ]) assert.equal(grade(typed, key).status, 'correct', `${typed} against ${key}`);
  // Among the reactants: not free (balanced, another reaction — no message).
  assert.deepEqual(grade('^232_90Th + ^1_0n + γ -> ^233_90Th', thorium), { status: 'incorrect' });
  // The other verdicts read past a free γ: the capitals, the atomic-number sentence, a multiple, a wrong atomic number.
  assert.equal(grade('^232_90TH + ^1_0n -> ^233_90Th + gamma', thorium).message, NUCLEAR_CAPITALS);
  assert.equal(grade('^232Th + ^1n -> ^233Th + gamma', thorium).status, 'form');
  assert.equal(grade('2^232_90Th + 2^1_0n -> 2^233_90Th + gamma', thorium).status, 'form');
  assert.equal(grade('^232_91Th + ^1_0n -> ^233_90Th + gamma', thorium).message, NUCLEAR_WRONG_ATOMIC);
  assert.equal(grade('^232_90Th + ^1_0n -> ^233_90Th + ^1_0γ', thorium).status, 'incorrect');
  // An X-ray is no species of the form.
  assert.equal(grade('^125_53I + ^0_-1e -> ^125_52Te + X-ray', capture).message, NUCLEAR_UNREAD);
  // The key prints γ: the response without it is form, with a sentence that names no species.
  const cobalt = '⁶⁰₂₇Co ⟶ ⁶⁰₂₈Ni + ⁰₋₁e + γ';
  assert.equal(grade('^60_27Co -> ^60_28Ni + ^0_-1e + gamma', cobalt).status, 'correct');
  assert.deepEqual(grade('^60_27Co -> ^60_28Ni + ^0_-1e', cobalt), { status: 'form', message: NUCLEAR_GAMMA_MISSING });
  assert.doesNotMatch(NUCLEAR_GAMMA_MISSING, /[\^_]|\d|γ|gamma/);
  assert.equal(grade('^60_27Co -> ^60_28Ni + ^0_-1e + 2gamma', cobalt).status, 'incorrect');
  assert.equal(grade('^60_27Co -> ^60_28Ni + ^0_-1e + γ', cobalt).status, 'correct');
  // The key lint: an accept member that is the key with a γ product added is already correct.
  assert.match(nuclearKeyProblem(thorium, '²³²₉₀Th + ¹₀n ⟶ ²³³₉₀Th + γ'), /γ ray added, already graded correct/);
  assert.equal(chemKeyProblem(cobalt, 'nuclear'), null);
});

test('a "missing species" item is a formula item, and every writing of a particle key is the key', () => {
  const formula = (typed, key) => checkChem(typed, key, { form: 'formula' });
  for (const [key, writings] of [
    ['¹₀n', ['^1_0n', '_0^1n', '¹₀n']], ['⁰₋₁e', ['^0_-1e', 'beta', 'β-', '^0_-1β']], ['⁰₊₁e', ['^0_+1e', '^0_1e', 'beta+', 'β^+']],
    ['⁴₂He', ['^4_2He', 'alpha', '^4_2α']], ['¹₁H', ['^1_1H', '^1_1p']], ['³⁰₁₅P', ['^30_15P']],
  ]) {
    assert.equal(chemKeyProblem(key, 'formula'), null, key);
    for (const typed of writings) assert.equal(formula(typed, key).status, 'correct', `${typed} for ${key}`);
  }
  assert.equal(formula('^1n', '¹₀n').status, 'form');
  assert.equal(formula('^1_1n', '¹₀n').status, 'incorrect');
  assert.equal(formula('beta', '⁰₊₁e').status, 'incorrect');
  assert.equal(formula('^4He', '⁴₂He').status, 'form');
  // A nuclide key keeps the formula form's verdicts for an element typed; a
  // key printing both numbers gives the both-numbers writing as its example.
  assert.equal(formula('He', '⁴₂He').message, NUCLIDE_NUMBERS_MESSAGE.replace('<example>', '^14_6C'));
  assert.equal(formula('Cs+', '¹³³Cs⁺').message, ISOTOPE_MASS_MESSAGE);
  // A response that does not read as a nuclide — numbers run together, a number alone, a name.
  for (const [typed, key] of [['3414Si', '³⁴₁₄Si'], ['4525Mn+', '⁴⁵₂₅Mn⁺'], ['15', '³⁶₁₅P'], ['silicon-34', '³⁴₁₄Si'], ['42He', '⁴₂He'], ['34 14 Si', '³⁴₁₄Si']]) {
    assert.deepEqual(formula(typed, key), { status: 'incorrect', message: NUCLIDE_UNREAD_MESSAGE.replace('<example>', '^14_6C') }, typed);
  }
  // …the example avoids the key's element; a mass-number key keeps the compound sentence.
  assert.match(formula('carbon', '¹⁴₆C').message, /\^9_4Be/);
  assert.match(formula('15', '¹³³Cs⁺').message, /Ca3\(PO4\)2/);
  // A plausible wrong mass number is no typing slip: incorrect, no message.
  assert.deepEqual(formula('^35_14Si', '³⁴₁₄Si'), { status: 'incorrect' });
  assert.equal(formula('^4_3He', '⁴₂He').status, 'incorrect');
  assert.equal(chemCanon('¹₀n', 'formula'), chemCanon('^{1}_{0} n', 'formula'));
  assert.equal(previewChem('beta+', 'formula'), 'β⁺');
});

test('an excited nucleus, its asterisk after the symbol, reads and balances as its ground state (21.3\'s ⁶⁰₂₇Co*; parent ruling December 12, 2026)', () => {
  // The body display as the source prints it, and as \ce writes it.
  assert.equal(previewNuclear('^60_27Co* -> ^0_0γ + ^60_27Co'), '⁶⁰₂₇Co* ⟶ ⁰₀γ + ⁶⁰₂₇Co');
  assert.equal(previewNuclear('^{60}_{27}Co^{*} -> ^{0}_{0}gamma + ^{60}_{27}Co'), '⁶⁰₂₇Co* ⟶ ⁰₀γ + ⁶⁰₂₇Co');
  assert.equal(previewNuclear('^60_27Co∗ -> ^60_27Co + γ'), '⁶⁰₂₇Co* ⟶ ⁶⁰₂₇Co + γ');
  assert.equal(nuclearKeyProblem('⁶⁰₂₇Co* ⟶ ⁰₀γ + ⁶⁰₂₇Co'), null, 'reads, balances, and is in the book\'s print');
  assert.match(nuclearKeyProblem('⁶⁰₂₇Co* ⟶ ⁰₀γ + ⁶⁰₂₈Co'), /atomic number 28 on Co/);
  // Counted as the nuclide itself: the asterisk typed against a key that prints none is the key.
  assert.equal(grade('^212_83Bi -> ^212_84Po* + beta', '²¹²₈₃Bi ⟶ ²¹²₈₄Po + ⁰₋₁e').status, 'correct');
  // Only an element's symbol takes one: a particle with an asterisk does not read.
  assert.equal(grade('^1_0n* -> ^1_1p + beta', '¹₀n ⟶ ¹₁p + ⁰₋₁e').message, NUCLEAR_UNREAD);
});
