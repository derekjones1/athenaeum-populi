// Chemistry 2e Sections 13.1 and 13.2, read by both source gates against the
// pinned CNXML (docs/briefs/chemistry/run.md §1 step 6a, the hand probe), and
// the source's print of K, Q, and P for the whole chapter (13.3 and 13.4
// included: the chapter's prep is done once):
//   the expressions the answers print, read by `sourceMassActions` — after a
//   comparison ("< 1"), after a sentence's opening word ("Since"), chained to
//   a value ("K_P = P_H₂O = 0.042"), and in the gas constant and the
//   temperature ("K_P = K_c(RT)^−1");
//   a reaction quotient and the direction ("Q_c 25 proceeds left"): a
//   fill-in and a multiple choice per part, each held to its part's own, and
//   both required;
//   one comparison of the stem's ("> 1", "< 1", "≈ 1"), which fold to one
//   bare numeral as words: the answer's FIRST comparison is the key;
//   an exercise about the reactions of another ("For which of the reactions
//   in [Exercise 10] does K_c equal K_P?" → "This situation occurs in (a) and
//   (b)."): one yes/no per borrowed part, each held to its own;
//   the source's "homogenous", a letter from the option "homogeneous";
//   a part that is only a reaction, printed word for word by the items of
//   other exercises on the same reaction: the exercise first, then the part.
// Skipped where the bundle is not checked out (CI fetches it).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { judgeKeyedUnit, sourceMassActions } from './verify-source-keys.mjs';
import { coverage, sourceExercises } from './verify-source-coverage.mjs';
import { keyedUnits, namedParts, quotientAndDirection } from '../lib/keyed-units.mjs';
import { probeModule } from '../source/chemistry-gate-probe.mjs';
import { figureRows, rowsFor, shapeOf } from '../source/chemistry-shapes.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const MODULES = { 13.1: 'm68797', 13.2: 'm68798', 13.3: 'm68799', 13.4: 'm68801' };
const file = (id) => path.join(root, 'sources/openstax/osbooks-chemistry-bundle/modules', id, 'index.cnxml');
const skip = !Object.values(MODULES).every((id) => existsSync(file(id)));
const M = skip ? {} : Object.fromEntries(Object.entries(MODULES).map(([key, id]) => [key, readFileSync(file(id), 'utf8')]));
const units = skip ? {} : Object.fromEntries(Object.entries(M).map(([key, xml]) => [key, keyedUnits(xml)]));
const read = (section, item) => {
  const verdict = judgeKeyedUnit(item, units[section]);
  return verdict ? [verdict.exercise.id, verdict.status] : null;
};
const textin = (question, answer) => ({ type: 'textin', question, answer, form: 'mass-action' });
const fillin = (question, answer, form = 'sig-figs:2 last-digit:0') => ({ type: 'fillin', question, answer, form });
const choice = (question, options, answer) => ({ type: 'multiplechoice', question, options, answer });
const selfcheck = (question, model) => ({ type: 'selfcheck', question, model, figures: [] });
const held = (section, item, wrongs, id) => {
  assert.deepEqual(read(section, item), [id, 'confirmed'], `${item.question.slice(-70)} keyed ${item.answer}`);
  for (const wrong of wrongs) assert.deepEqual(read(section, { ...item, answer: wrong }), [id, 'key-differs'], `${item.question.slice(-70)} keyed ${wrong}`);
};
const escaped = (text) => text.replace(/"/g, '\\"');
const shortcode = (item) => {
  if (item.type === 'textin') return `{{< textin question="${escaped(item.question)}" answer="${item.answer}" answerForm="${item.form}" hint="h" >}}\n`;
  if (item.type === 'fillin') return `{{< fillin question="${escaped(item.question)}" answer="${item.answer}" answerForm="${item.form}" hint="h" >}}\n`;
  if (item.type === 'multiplechoice') return `{{< multiplechoice question="${escaped(item.question)}" answer="${item.answer}" hint="h" >}}\n${item.options.join('\n')}\n{{< /multiplechoice >}}\n`;
  return `{{< selfcheck question="${escaped(item.question)}" hint="h" >}}\n${item.model}\n{{< /selfcheck >}}\n`;
};
const covered = (section, items, id) => coverage(items.map(shortcode).join('\n'), sourceExercises(M[section]), { keyedOnly: true }).find((verdict) => verdict.id === id)?.status;

test('the readers: the source\'s print of K, Q, and P; a quotient and its direction; the parts an answer names', () => {
  const printed = (answer) => sourceMassActions(answer).map((entry) => entry.canon);
  assert.deepEqual(printed('K _c = [Ag^{+} ][Cl^{−} ] < 1. AgCl is insoluble; thus, the concentrations of ions are much less than 1 M '), ['K:c^1 = [Ag^+]^1 [Cl^-]^1']);
  assert.deepEqual(printed('K c = ( 1 )/( [ Pb^{2+} ] [ Cl^{−} ]^{2} ) > 1 because PbCl _2 is insoluble and formation of the solid will reduce the concentration of ions to a low level (<1 M ).'), ['K:c^1 = [Cl^-]^-2 [Pb^2+]^-1']);
  assert.deepEqual(printed('Since K c = ( [ C 6 H 6 ] )/( [ C 2 H 2 ]^{3} ) , a value of K _c ≈ 10 means that C _6 H _6 predominates over C _2 H _2 .'), ['K:c^1 = [C2H2]^-3 [C6H6]^1']);
  assert.deepEqual(printed('K P = P H 2 O = 0.042 .'), ['K:p^1 = P[H2O]^1'], 'the expression, not the value chained to it');
  assert.deepEqual(printed('K _P = K _c ( RT )^{−1} '), ['K:p^1 = K:c^1 R^-1 T^-1']);
  assert.deepEqual(printed('K _P = K _c ( RT )'), ['K:p^1 = K:c^1 R^1 T^1']);
  assert.deepEqual(printed('Q _c = [SO _2 ]'), ['Q:c^1 = [SO2]^1']);
  assert.deepEqual(printed('Q c = ( 1 )/( [ P 4 ] [ O 2 ]^{5} ) '), ['Q:c^1 = [O2]^-5 [P4]^-1']);
  // A value is no expression, nor a chain of values after no K or Q.
  for (const value of ['K _c = 4.3', 'K _P = 1.6 × 10^{−4} ', 'Q _c = 0, forward.', '[NH _3 ] = 9.1 × 10^{−2} M', 'P O 2 = 49 torr', 'P N 2 O 3 = 1.90 atm and P NO = P NO 2 = 1.90 atm', '[ OH^{−} ] = [ NH 4^{+} ] = 0.0021 M ; [NH _3 ] = 0.25 M', 'T increase = shift right, V decrease = shift left']) {
    assert.deepEqual(printed(value), [], value);
  }
  assert.deepEqual(quotientAndDirection('Q _c 25 proceeds left;'), { value: '25', direction: 'left' });
  assert.deepEqual(quotientAndDirection('Q _c undefined proceeds left;'), { value: 'undefined', direction: 'left' });
  assert.deepEqual(quotientAndDirection('Q _c = 6.45 × 10^{3} , forward.'), { value: '6.45 × 10^{3}', direction: 'forward' });
  assert.equal(quotientAndDirection('The system will shift toward the reactants to reach equilibrium.'), null);
  assert.deepEqual(namedParts('This situation occurs in (a) and (b).'), ['a', 'b']);
  assert.deepEqual(namedParts('Only (b)'), ['b']);
  assert.equal(namedParts('NO is a catalyst for the same reason as in part (a).'), null);
});

test('13.2 to 13.4: every mass-action unit the shapes tool counts is read, and keyed in print it is confirmed', { skip }, () => {
  const keys = {
    13.2: {
      'fs-idp281095456(a)': 'Qc = [CH₃Cl][HCl]/([CH₄][Cl₂])', 'fs-idp281095456(b)': 'Qc = [NO]²/([N₂][O₂])', 'fs-idp281095456(c)': 'Qc = [SO₃]²/([SO₂]²[O₂])',
      'fs-idp281095456(d)': 'Qc = [SO₂]', 'fs-idp281095456(e)': 'Qc = 1/([P₄][O₂]⁵)', 'fs-idp281095456(f)': 'Qc = [Br]²/[Br₂]', 'fs-idp281095456(g)': 'Qc = [CO₂]/([CH₄][O₂]²)',
      'fs-idp281095456(h)': 'Qc = [H₂O]⁵', 'fs-idp131083248': 'Qc = [NH₄⁺][OH⁻]/[NH₃]', 'fs-idp168372720#check(a)': 'Qc = [SO₃]²/([SO₂]²[O₂])',
      'fs-idp168372720#check(b)': 'Qc = [C₂H₄]²/[C₄H₈]', 'fs-idp168372720#check(c)': 'Qc = [CO₂]⁸[H₂O]¹⁰/([C₄H₁₀]²[O₂]¹³)',
      'fs-idp237194960(a)': 'Kc = [Ag⁺][Cl⁻]', 'fs-idp237194960(b)': 'Kc = 1/([Pb²⁺][Cl⁻]²)', 'fs-idp61604544': 'Kc = [C₆H₆]/[C₂H₂]³', 'fs-idp103369136': 'KP = P(H₂O)',
      'fs-idp74619616#check(a)': 'KP = Kc(RT)⁻¹', 'fs-idp74619616#check(b)': 'KP = Kc(RT)', 'fs-idp74619616#check(c)': 'KP = Kc(RT)',
    },
    13.3: { 'fs-idp65024704(a)': 'Kc = [CH₃OH]/([H₂]²[CO])', 'fs-idp201703744(a)': 'Kc = [CO][H₂]/[H₂O]' },
    13.4: { 'fs-idp121255200(a)': 'Kc = [NH₃]⁴[O₂]⁷/([NO₂]⁴[H₂O]⁶)', 'fs-idp78773232(a)': 'Kc = [C]²/([A][B]²)' },
  };
  for (const [section, byId] of Object.entries(keys)) {
    for (const [id, key] of Object.entries(byId)) {
      const unit = units[section].find((entry) => entry.id === id);
      assert.ok(unit, id);
      assert.deepEqual(read(section, textin(unit.stem, key)), [id, 'confirmed'], `${id} ${key}`);
    }
  }
});

const Q10 = 'Write the mathematical expression for the reaction quotient, Qc, for the following reaction: ';
const R10 = {
  a: ['CH₄(g) + Cl₂(g) ⇌ CH₃Cl(g) + HCl(g)', 'CH4(g) + Cl2(g) <=> CH3Cl(g) + HCl(g)'], b: ['N₂(g) + O₂(g) ⇌ 2NO(g)', 'N2(g) + O2(g) <=> 2NO(g)'],
  c: ['2SO₂(g) + O₂(g) ⇌ 2SO₃(g)', '2SO2(g) + O2(g) <=> 2SO3(g)'], d: ['BaSO₃(s) ⇌ BaO(s) + SO₂(g)', 'BaSO3(s) <=> BaO(s) + SO2(g)'],
  e: ['P₄(g) + 5O₂(g) ⇌ P₄O₁₀(s)', 'P4(g) + 5O2(g) <=> P4O10(s)'], f: ['Br₂(g) ⇌ 2Br(g)', 'Br2(g) <=> 2Br(g)'],
  g: ['CH₄(g) + 2O₂(g) ⇌ CO₂(g) + 2H₂O(l)', 'CH4(g) + 2O2(g) <=> CO2(g) + 2H2O(l)'], h: ['CuSO₄·5H₂O(s) ⇌ CuSO₄(s) + 5H₂O(g)', 'CuSO4*5H2O(s) <=> CuSO4(s) + 5H2O(g)'],
};
const Q10item = (label, key) => textin(`${Q10}${R10[label][0]}.`, key);
const Q16item = (label, key) => choice(`Is the following system a homogeneous equilibrium or a heterogeneous equilibrium? $\\ce{${R10[label][1]}}$.`, ['homogeneous', 'heterogeneous'], key);
const Q18item = (label, key) => choice(`Does $K_c$ (calculated using concentrations) equal $K_P$ (calculated using pressures) for the following reaction? $\\ce{${R10[label][1]}}$.`, ['yes', 'no'], key);
const EX1 = (reaction, key) => textin(`Write the concentration-based reaction quotient expression for the following reaction: ${reaction}.`, key);

test('13.2 [10], [24], Example 1: each reaction quotient held to its own part; a solid, a liquid, an uncharged ion, another part\'s expression refused', { skip }, () => {
  held(13.2, Q10item('a', 'Qc = [CH₃Cl][HCl]/([CH₄][Cl₂])'), ['Qc = [CH₄][Cl₂]/([CH₃Cl][HCl])', 'Qc = [NO]²/([N₂][O₂])'], 'fs-idp281095456(a)');
  held(13.2, Q10item('b', 'Qc = [NO]²/([N₂][O₂])'), ['Qc = [NO]/([N₂][O₂])', 'Qc = [CH₃Cl][HCl]/([CH₄][Cl₂])'], 'fs-idp281095456(b)');
  held(13.2, Q10item('c', 'Qc = [SO₃]²/([SO₂]²[O₂])'), ['Qc = [SO₃]/([SO₂][O₂])'], 'fs-idp281095456(c)');
  held(13.2, Q10item('d', 'Qc = [SO₂]'), ['Qc = [BaO][SO₂]/[BaSO₃]', 'Qc = [BaO][SO₂]', 'Qc = 1/[SO₂]'], 'fs-idp281095456(d)');
  held(13.2, Q10item('e', 'Qc = 1/([P₄][O₂]⁵)'), ['Qc = [P₄O₁₀]/([P₄][O₂]⁵)', 'Qc = [P₄][O₂]⁵', 'Qc = 1/([P₄][O₂])'], 'fs-idp281095456(e)');
  held(13.2, Q10item('f', 'Qc = [Br]²/[Br₂]'), ['Qc = [Br]/[Br₂]'], 'fs-idp281095456(f)');
  held(13.2, Q10item('g', 'Qc = [CO₂]/([CH₄][O₂]²)'), ['Qc = [CO₂][H₂O]²/([CH₄][O₂]²)', 'Qc = [CO₂]/([CH₄][O₂])'], 'fs-idp281095456(g)');
  held(13.2, Q10item('h', 'Qc = [H₂O]⁵'), ['Qc = [CuSO₄][H₂O]⁵', 'Qc = [H₂O]'], 'fs-idp281095456(h)');
  held(13.2, textin('Write the reaction quotient expression for the ionization of NH₃ in water.', 'Qc = [NH₄⁺][OH⁻]/[NH₃]'), ['Qc = [NH₄][OH]/[NH₃]', 'Qc = [NH₄⁺][OH⁻]/([NH₃][H₂O])', 'Qc = [NH₃]/([NH₄⁺][OH⁻])'], 'fs-idp131083248');
  held(13.2, EX1('2SO₂(g) + O₂(g) ⇌ 2SO₃(g)', 'Qc = [SO₃]²/([SO₂]²[O₂])'), ['Qc = [SO₃]/([SO₂][O₂])'], 'fs-idp168372720#check(a)');
  held(13.2, EX1('C₄H₈(g) ⇌ 2C₂H₄(g)', 'Qc = [C₂H₄]²/[C₄H₈]'), ['Qc = [C₄H₈]/[C₂H₄]²'], 'fs-idp168372720#check(b)');
  held(13.2, EX1('2C₄H₁₀(g) + 13O₂(g) ⇌ 8CO₂(g) + 10H₂O(g)', 'Qc = [CO₂]⁸[H₂O]¹⁰/([C₄H₁₀]²[O₂]¹³)'), ['Qc = [CO₂]⁸/([C₄H₁₀]²[O₂]¹³)'], 'fs-idp168372720#check(c)');
});

test('13.2: one reaction in several exercises — [10], [16], [18], [12], Examples 1, 2, and 4 — each item its own exercise\'s, and each required', { skip }, () => {
  const ex2 = fillin('For the reaction $\\ce{2SO2(g) + O2(g) <=> 2SO3(g)}$, the concentrations at equilibrium are [SO₂] = 0.90 *M*, [O₂] = 0.35 *M*, and [SO₃] = 1.1 *M*. What is the value of the equilibrium constant, $K_c$?', '4.3', 'sig-figs:2 last-digit:1');
  const ex4 = textin('Write the equation relating Kc to KP for the following reaction: 2SO₂(g) + O₂(g) ⇌ 2SO₃(g). Write KP in terms of Kc, R, and T.', 'KP = Kc(RT)⁻¹');
  const ex5 = fillin('Use the provided information to calculate $K_c$ for the following reaction at 550 °C: $\\ce{H2(g) + CO2(g) <=> CO(g) + H2O(g)}$ $K_c$ = ?; $\\ce{CoO(s) + CO(g) <=> Co(s) + CO2(g)}$ $K_{c1}$ = 490; $\\ce{CoO(s) + H2(g) <=> Co(s) + H2O(g)}$ $K_{c2}$ = 67.', '0.14', 'sig-figs:2 last-digit:1');
  const [f12, f12d] = [fillin(`${LEAD12}${P12.f[0]} Enter the reaction quotient.`, '4', 'sig-figs:1 last-digit:0'), choice(`${LEAD12}${P12.f[0]} ${DIRECTION}`, ['left', 'right'], 'left')];
  const A = `${Q4}$\\ce{AgCl(s) <=> Ag+(aq) + Cl-(aq)}$. Is $K_c$ > 1, < 1, or ≈ 1? Explain your answer.`;
  const B = `${Q4}$\\ce{Pb^2+(aq) + 2Cl-(aq) <=> PbCl2(s)}$. Is $K_c$ > 1, < 1, or ≈ 1? Explain your answer.`;
  const four = [
    textin(`${Q4}AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq). Is Kc > 1, < 1, or ≈ 1? Explain your answer. Write the expression for the equilibrium constant, Kc.`, 'Kc = [Ag⁺][Cl⁻]'), choice(`${A} Is $K_c$ > 1, < 1, or ≈ 1?`, CMP, '< 1'), selfcheck(A, 'model'),
    textin(`${Q4}Pb²⁺(aq) + 2Cl⁻(aq) ⇌ PbCl₂(s). Is Kc > 1, < 1, or ≈ 1? Explain your answer. Write the expression for the equilibrium constant, Kc.`, 'Kc = 1/([Pb²⁺][Cl⁻]²)'), choice(`${B} Is $K_c$ > 1, < 1, or ≈ 1?`, CMP, '> 1'), selfcheck(B, 'model'),
  ];
  const eight = choice('For a titration to be effective, the reaction must be rapid and the yield of the reaction must essentially be 100%. Is $K_c$ > 1, < 1, or ≈ 1 for a titration reaction?', CMP, '> 1');
  const owned = [
    [Q10item('b', 'Qc = [NO]²/([N₂][O₂])'), 'fs-idp281095456(b)'], [Q16item('b', 'homogeneous'), 'fs-idp57788496(b)'], [Q18item('b', 'yes'), 'fs-idp14899216(b)'],
    [Q10item('c', 'Qc = [SO₃]²/([SO₂]²[O₂])'), 'fs-idp281095456(c)'], [Q16item('c', 'homogeneous'), 'fs-idp57788496(c)'], [Q18item('c', 'no'), 'fs-idp14899216(c)'],
    [EX1('2SO₂(g) + O₂(g) ⇌ 2SO₃(g)', 'Qc = [SO₃]²/([SO₂]²[O₂])'), 'fs-idp168372720#check(a)'], [ex2, 'fs-idp54423808#check'], [ex4, 'fs-idp74619616#check(a)'], [ex5, 'fs-idm384162720#check'], [eight, 'fs-idp57598704'],
  ];
  const page = [...owned.map(([item]) => item), f12, f12d, ...four];
  for (const [item, id] of owned) {
    assert.equal(read(13.2, item)[0], id);
    assert.equal(covered(13.2, page, id), 'rendered', id);
    // Before: an item of another exercise printing the same reaction ([18]'s
    // choice, [12](f)'s fill-in, Example 2's or 4's item) rendered the part —
    // and [4]'s choice, whose options "> 1", "< 1", "≈ 1" fold to "1", read
    // as a list Example 2's and 5's stems print.
    assert.equal(covered(13.2, page.filter((other) => other !== item), id), 'missing', `${id} without its own item`);
  }
});

const Q4 = 'Among the solubility rules previously discussed is the statement: All chlorides are soluble except Hg₂Cl₂, AgCl, PbCl₂, and CuCl. Write the expression for the equilibrium constant for the reaction represented by the equation ';
const CMP = ['> 1', '< 1', '≈ 1'];
test('13.2 [4], [6], [8]: the expression, then one of the stem\'s comparisons — the answer\'s first — then the reason', { skip }, () => {
  const A = `${Q4}$\\ce{AgCl(s) <=> Ag+(aq) + Cl-(aq)}$. Is $K_c$ > 1, < 1, or ≈ 1? Explain your answer.`;
  const B = `${Q4}$\\ce{Pb^2+(aq) + 2Cl-(aq) <=> PbCl2(s)}$. Is $K_c$ > 1, < 1, or ≈ 1? Explain your answer.`;
  const AT = `${Q4}AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq). Is Kc > 1, < 1, or ≈ 1? Explain your answer. Write the expression for the equilibrium constant, Kc.`;
  const BT = `${Q4}Pb²⁺(aq) + 2Cl⁻(aq) ⇌ PbCl₂(s). Is Kc > 1, < 1, or ≈ 1? Explain your answer. Write the expression for the equilibrium constant, Kc.`;
  held(13.2, textin(AT, 'Kc = [Ag⁺][Cl⁻]'), ['Kc = [Ag⁺][Cl⁻]/[AgCl]', 'Kc = 1/([Ag⁺][Cl⁻])'], 'fs-idp237194960(a)');
  held(13.2, textin(BT, 'Kc = 1/([Pb²⁺][Cl⁻]²)'), ['Kc = [PbCl₂]/([Pb²⁺][Cl⁻]²)', 'Kc = [Pb²⁺][Cl⁻]²'], 'fs-idp237194960(b)');
  held(13.2, choice(`${A} Is $K_c$ > 1, < 1, or ≈ 1?`, CMP, '< 1'), ['> 1', '≈ 1'], 'fs-idp237194960(a)');
  // (b)'s reason prints "(<1 M)": the comparison is the first, "> 1".
  held(13.2, choice(`${B} Is $K_c$ > 1, < 1, or ≈ 1?`, CMP, '> 1'), ['< 1', '≈ 1'], 'fs-idp237194960(b)');
  assert.ok(['verbatim', 'reworded'].includes(read(13.2, selfcheck(A, '$K_c$ = [Ag⁺][Cl⁻] < 1. AgCl is insoluble; thus, the concentrations of ions are much less than 1 *M*.'))[1]));
  const Q6 = 'Benzene is one of the compounds used as octane enhancers in unleaded gasoline. It is manufactured by the catalytic conversion of acetylene to benzene: $\\ce{3C2H2(g) <=> C6H6(g)}$. Which value of $K_c$ would make this reaction most useful commercially? $K_c$ ≈ 0.01, $K_c$ ≈ 1, or $K_c$ ≈ 10. Explain your answer.';
  const O6 = ['$K_c$ ≈ 0.01', '$K_c$ ≈ 1', '$K_c$ ≈ 10'];
  held(13.2, choice(Q6, O6, O6[2]), [O6[0], O6[1]], 'fs-idp61604544');
  held(13.2, choice('For a titration to be effective, the reaction must be rapid and the yield of the reaction must essentially be 100%. Is $K_c$ > 1, < 1, or ≈ 1 for a titration reaction?', CMP, '> 1'), ['< 1', '≈ 1'], 'fs-idp57598704');
  // Neither gate asks a number of [4]: its "1" is a comparison's.
  const page = [textin(AT, 'Kc = [Ag⁺][Cl⁻]'), choice(`${A} Is $K_c$ > 1, < 1, or ≈ 1?`, CMP, '< 1'), selfcheck(A, 'model')];
  assert.equal(covered(13.2, page, 'fs-idp237194960(a)'), 'rendered');
  // Options that fold to "1" are no list a stem prints: Example 2's stem prints "1.1 M", and the choice renders it not.
  assert.equal(covered(13.2, [page[1]], 'fs-idp54423808#check'), 'missing');
});

const LEAD12 = 'The initial concentrations or pressures of reactants and products are given for the following system. Calculate the reaction quotient and determine the direction in which the system will proceed to reach equilibrium. ';
const DIRECTION = 'In which direction will the system proceed to reach equilibrium?';
const P12 = {
  a: ['$\\ce{2NH3(g) <=> N2(g) + 3H2(g)}$ $K_c$ = 17; [NH₃] = 0.20 *M*, [N₂] = 1.00 *M*, [H₂] = 1.00 *M*.', '25', 'left'],
  b: ['$\\ce{2NH3(g) <=> N2(g) + 3H2(g)}$ $K_P$ = $6.8 \\times 10^{4}$; NH₃ = 3.0 atm, N₂ = 2.0 atm, H₂ = 1.0 atm.', '0.22', 'right'],
  c: ['$\\ce{2SO3(g) <=> 2SO2(g) + O2(g)}$ $K_c$ = 0.230; [SO₃] = 0.00 *M*, [SO₂] = 1.00 *M*, [O₂] = 1.00 *M*.', null, 'left'],
  d: ['$\\ce{2SO3(g) <=> 2SO2(g) + O2(g)}$ $K_P$ = 16.5; SO₃ = 1.00 atm, SO₂ = 1.00 atm, O₂ = 1.00 atm.', '1.00', 'right'],
  e: ['$\\ce{2NO(g) + Cl2(g) <=> 2NOCl(g)}$ $K_c$ = $4.6 \\times 10^{4}$; [NO] = 1.00 *M*, [Cl₂] = 1.00 *M*, [NOCl] = 0 *M*.', '0', 'right'],
  f: ['$\\ce{N2(g) + O2(g) <=> 2NO(g)}$ $K_P$ = 0.050; NO = 10.0 atm, N₂ = O₂ = 5 atm.', '4', 'left'],
};
test('13.2 [12] and Example 3: each part\'s quotient and direction held to its own, and both required', { skip }, () => {
  const numbers = ['25', '0.22', '1.00', '0', '4'];
  for (const [label, [data, quotient, direction]] of Object.entries(P12)) {
    const id = `fs-idp110211104(${label})`;
    const stem = `${LEAD12}${data}`;
    const directed = choice(`${stem} ${DIRECTION}`, ['left', 'right'], direction);
    held(13.2, directed, [direction === 'left' ? 'right' : 'left'], id);
    // (c)'s quotient is undefined: the choice first, then a self-check for it.
    const value = quotient === null
      ? selfcheck(`${stem} What is the reaction quotient for these concentrations?`, '$Q_c$ undefined; proceeds left')
      : fillin(`${stem} Enter the reaction quotient.`, quotient, quotient === '0' ? 'whole-number' : quotient === '4' ? 'sig-figs:1 last-digit:0' : quotient === '1.00' ? 'sig-figs:3 last-digit:0' : 'sig-figs:2 last-digit:0');
    if (quotient !== null) held(13.2, value, numbers.filter((number) => number !== quotient), id);
    else assert.deepEqual(read(13.2, value), [id, 'verbatim']);
    const page = quotient === null ? [directed, value] : [value, directed];
    assert.equal(covered(13.2, page, id), 'rendered', id);
    assert.equal(covered(13.2, [value], id), 'missing', `${id}: no direction`);
    assert.equal(covered(13.2, [directed], id), 'missing', `${id}: no quotient`);
  }
  const EX3 = 'Calculate the reaction quotient and determine the direction in which the following reaction will proceed to reach equilibrium. ';
  const P3 = {
    a: ['A 1.00-L flask containing 0.0500 mol of NO(g), 0.0155 mol of Cl₂(g), and 0.500 mol of NOCl: $\\ce{2NO(g) + Cl2(g) <=> 2NOCl(g)}$ $K_c$ = $4.6 \\times 10^{4}$.', '6.45\\times10^{3}', 'sig-figs:3 last-digit:1', 'forward'],
    b: ['A 5.0-L flask containing 17 g of NH₃, 14 g of N₂, and 12 g of H₂: $\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$ $K_c$ = 0.060.', '0.23', 'sig-figs:2 last-digit:1', 'reverse'],
    c: ['A 2.00-L flask containing 230 g of SO₃(g): $\\ce{2SO3(g) <=> 2SO2(g) + O2(g)}$ $K_c$ = 0.230.', '0', 'whole-number', 'forward'],
  };
  for (const [label, [data, quotient, form, direction]] of Object.entries(P3)) {
    const id = `fs-idp174376240#check(${label})`;
    const value = fillin(`${EX3}${data} Enter the reaction quotient.`, quotient, form);
    const directed = choice(`${EX3}${data} ${DIRECTION}`, ['forward', 'reverse'], direction);
    held(13.2, value, ['6.45\\times10^{3}', '0.23', '0'].filter((number) => number !== quotient), id);
    held(13.2, directed, [direction === 'forward' ? 'reverse' : 'forward'], id);
    assert.equal(covered(13.2, [value, directed], id), 'rendered', id);
    assert.equal(covered(13.2, [value], id), 'missing', `${id}: no direction`);
  }
});

test('13.2 [16] and [18]: one choice per reaction of [10], each held to its own; the source\'s "homogenous" is the option "homogeneous"', { skip }, () => {
  const kinds = { a: 'homogeneous', b: 'homogeneous', c: 'homogeneous', d: 'heterogeneous', e: 'heterogeneous', f: 'homogeneous', g: 'heterogeneous', h: 'heterogeneous' };
  const equal = { a: 'yes', b: 'yes', c: 'no', d: 'no', e: 'no', f: 'no', g: 'no', h: 'no' };
  for (const label of Object.keys(kinds)) {
    held(13.2, Q16item(label, kinds[label]), [kinds[label] === 'homogeneous' ? 'heterogeneous' : 'homogeneous'], `fs-idp57788496(${label})`);
    held(13.2, Q18item(label, equal[label]), [equal[label] === 'yes' ? 'no' : 'yes'], `fs-idp14899216(${label})`);
  }
  // [18] is split by [10]'s parts, its twin [19] (Exercise 11's) unkeyed: no item is read as the twin.
  assert.deepEqual(units[13.2].filter((unit) => unit.group === 'fs-idp14899216').map((unit) => unit.answer.split(' — ')[0]), Object.values(equal));
  const page = Object.keys(equal).map((label) => Q18item(label, equal[label]));
  for (const label of Object.keys(equal)) {
    assert.equal(covered(13.2, page, `fs-idp14899216(${label})`), 'rendered');
    assert.equal(covered(13.2, page.filter((_, at) => at !== Object.keys(equal).indexOf(label)), `fs-idp14899216(${label})`), 'missing', `(${label}) dropped`);
  }
});

test('13.2: the values — [20], [22] (a link to Appendix E kept), Examples 2, 4 (d), and 5 — each held to its own number', { skip }, () => {
  const Q20 = 'Convert the value of $K_c$ to a value of $K_P$ or the value of $K_P$ to a value of $K_c$: ';
  held(13.2, fillin(`${Q20}$\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$ $K_c$ = 0.50 at 400 °C. Enter the value of $K_P$.`, '1.6\\times10^{-4}', 'sig-figs:2 last-digit:1'), ['50.2', '1.6\\times10^{4}'], 'fs-idp102347760(a)');
  held(13.2, fillin(`${Q20}$\\ce{H2(g) + I2(g) <=> 2HI(g)}$ $K_c$ = 50.2 at 448 °C. Enter the value of $K_P$.`, '50.2', 'sig-figs:3 last-digit:0'), ['1.6\\times10^{-4}'], 'fs-idp102347760(b)');
  held(13.2, fillin(`${Q20}$\\ce{Na2SO4*10H2O(s) <=> Na2SO4(s) + 10H2O(g)}$ $K_P$ = $4.08 \\times 10^{-25}$ at 25 °C. Enter the value of $K_c$.`, '5.31\\times10^{-39}', 'sig-figs:3 last-digit:1'), ['4.08\\times10^{-25}'], 'fs-idp102347760(c)');
  held(13.2, fillin(`${Q20}$\\ce{H2O(l) <=> H2O(g)}$ $K_P$ = 0.122 at 50 °C. Enter the value of $K_c$.`, '4.60\\times10^{-3}', 'sig-figs:3 last-digit:1'), ['0.122'], 'fs-idp102347760(d)');
  held(13.2, fillin('What is the value of the equilibrium constant expression for the change $\\ce{H2O(l) <=> H2O(g)}$ at 30 °C? (See [Appendix E](/physical-sciences/chemistry/appendices/e-water-properties/).) Enter the value of $K_P$.', '0.042'), ['0.42', '30'], 'fs-idp103369136');
  held(13.2, fillin('For the reaction $\\ce{2SO2(g) + O2(g) <=> 2SO3(g)}$, the concentrations at equilibrium are [SO₂] = 0.90 *M*, [O₂] = 0.35 *M*, and [SO₃] = 1.1 *M*. What is the value of the equilibrium constant, $K_c$?', '4.3', 'sig-figs:2 last-digit:1'), ['0.90', '43'], 'fs-idp54423808#check');
  const D = fillin('At 227 °C, the following reaction has $K_c$ = 0.0952: $\\ce{CH3OH(g) <=> CO(g) + 2H2(g)}$ What would be the value of $K_P$ at this temperature?', '1.6\\times10^{2}', 'sig-figs:2 last-digit:1');
  held(13.2, D, ['0.0952', '16'], 'fs-idp74619616#check(d)');
  assert.deepEqual(read(13.2, { ...D, answer: '160' }), ['fs-idp74619616#check(d)', 'confirmed'], 'one value printed twice: keyed with either');
  held(13.2, fillin('Use the provided information to calculate $K_c$ for the following reaction at 550 °C: $\\ce{H2(g) + CO2(g) <=> CO(g) + H2O(g)}$ $K_c$ = ?; $\\ce{CoO(s) + CO(g) <=> Co(s) + CO2(g)}$ $K_{c1}$ = 490; $\\ce{CoO(s) + H2(g) <=> Co(s) + H2O(g)}$ $K_{c2}$ = 67.', '0.14', 'sig-figs:2 last-digit:1'), ['490', '67'], 'fs-idm384162720#check');
});

test('13.2 Example 4 (a)–(c): K_P in terms of K_c, R, and T, each held to its own reaction\'s', { skip }, () => {
  const EX4 = (reaction, key) => textin(`Write the equation relating Kc to KP for the following reaction: ${reaction}. Write KP in terms of Kc, R, and T.`, key);
  held(13.2, EX4('2SO₂(g) + O₂(g) ⇌ 2SO₃(g)', 'KP = Kc(RT)⁻¹'), ['KP = Kc(RT)', 'KP = Kc(RT)²', 'KP = Kc'], 'fs-idp74619616#check(a)');
  held(13.2, EX4('N₂O₄(g) ⇌ 2NO₂(g)', 'KP = Kc(RT)'), ['KP = Kc(RT)⁻¹', 'KP = Kc'], 'fs-idp74619616#check(b)');
  held(13.2, EX4('C₃H₈(g) + 5O₂(g) ⇌ 3CO₂(g) + 4H₂O(g)', 'KP = Kc(RT)'), ['KP = Kc(RT)⁻¹', 'KP = Kc(RT)²'], 'fs-idp74619616#check(c)');
});

test('13.1 and 13.2: the self-checks the gates want, and nothing more', { skip }, () => {
  assert.deepEqual(read(13.1, selfcheck('What does it mean to describe a reaction as “reversible”?', 'The reaction can proceed in both the forward and reverse directions.')), ['fs-idp156600272', 'verbatim']);
  assert.deepEqual(read(13.1, selfcheck('If a reaction is reversible, when can it be said to have reached equilibrium?', 'When a system has reached equilibrium, no further changes in the reactant and product concentrations occur; the forward and reverse reactions continue to proceed, but at equal rates.')), ['fs-idp77430432', 'verbatim']);
  const five = selfcheck('If the concentrations of products and reactants are equal, is the system at equilibrium?', 'Not necessarily. A system at equilibrium is characterized by *constant* reactant and product concentrations, but the values of the reactant and product concentrations themselves need not be equal.');
  assert.deepEqual(read(13.1, five), ['fs-idp9783616', 'verbatim']);
  assert.equal(covered(13.1, [five], 'fs-idp9783616'), 'rendered', '"Not necessarily" prints no yes or no: no choice is wanted');
  assert.deepEqual(read(13.2, selfcheck('Explain why an equilibrium between $\\ce{Br2(l)}$ and $\\ce{Br2(g)}$ would not be established if the container were not a closed vessel shown in the figure of the bromine bottle in [Section 13.1 Chemical Equilibria](/physical-sciences/chemistry/13-fundamental-equilibrium-concepts/01-chemical-equilibria/).', 'Equilibrium cannot be established between the liquid and the gas phase if the top is removed from the bottle because the system is not closed; one of the components of the equilibrium, the Br₂ vapor, would escape from the bottle until all liquid disappeared. Thus, more liquid would evaporate than can condense back from the gas phase to the liquid phase.')), ['fs-idp194491952', 'verbatim']);
  assert.deepEqual(read(13.2, choice('The following reaction has $K_P$ = $4.50 \\times 10^{-5}$ at 720 K. $\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$ If a reaction vessel is filled with each gas to the partial pressures listed, in which direction will it shift to reach equilibrium? $P$(NH₃) = 93 atm, $P$(N₂) = 48 atm, and $P$(H₂) = 52 atm.', ['toward the reactants', 'toward the products'], 'toward the reactants')), ['fs-idp86297984', 'confirmed']);
});

test('chapter 13: the probe finds nothing, for the right reason, and the shapes tool names each shape', { skip }, () => {
  for (const section of ['13.1', '13.2', '13.3', '13.4']) assert.deepEqual(probeModule(M[section]).findings, [], section);
  const unit = (section, id) => units[section].find((entry) => entry.id === id);
  const shaped = (section, id) => shapeOf(unit(section, id).answer, unit(section, id).stem);
  assert.match(shaped(13.2, 'fs-idp110211104(a)').component, /^fillin for the quotient \(25\), then a multiplechoice for the direction \(left, right\), keyed left/);
  assert.match(shaped(13.2, 'fs-idp110211104(c)').component, /^multiplechoice for the direction FIRST, then a selfcheck/);
  assert.match(shaped(13.2, 'fs-idp110211104(e)').component, /^whole-number fillin for the quotient \(0\)/);
  assert.match(shaped(13.2, 'fs-idp237194960(a)').component, /^textin answerForm="mass-action" for the expression, then multiplechoice over the stem's comparisons \(> 1, < 1, ≈ 1\), keyed < 1, then a selfcheck/);
  assert.equal(shaped(13.2, 'fs-idp237194960(a)').noNumber, true, 'the "1" of "< 1" is no number key');
  assert.ok(!rowsFor(unit(13.2, 'fs-idp237194960(a)')).includes('number'), 'no number row for it');
  assert.deepEqual(figureRows(unit(13.2, 'fs-idp237194960(a)')), [], 'and no figure-count row: before, the screen read its "1" as a key');
  assert.match(shaped(13.2, 'fs-idp57598704').component, /^multiplechoice over the stem's comparisons \(> 1, < 1, ≈ 1\), keyed > 1$/);
  assert.deepEqual(shaped(13.2, 'fs-idp14899216(a)').rows, ['names-parts']);
  assert.deepEqual(shaped(13.2, 'fs-idp103369136').rows, ['number', 'mass-action']);
  assert.equal(shaped(13.2, 'fs-idp102347760(a)').shape, 'number');
  assert.equal(shaped(13.2, 'fs-idp74619616#check(a)').shape, 'mass-action');
});
