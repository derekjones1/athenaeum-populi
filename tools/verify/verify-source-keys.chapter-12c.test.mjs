// Chemistry 2e Sections 12.5–12.6, read by both source gates against the
// pinned CNXML (docs/briefs/chemistry/run.md §1 step 6a, the hand probe):
// two rate laws in one answer, one text-in per reaction, each held to the
// law of the reaction its stem prints and both required; a condition the
// source sets over an arrow printed "(in sunlight)" after the reaction; an
// order the answer states as "[H₂] must enter the rate law to the first
// power"; a step the answer names by a Roman numeral ("Step II") under a
// stem that numbers its steps 1, 2, 3; two questions answered "No. … Yes. …",
// one yes/no per question, each held to its own reply and both required; an
// answer that letters every part but the first (the sucrose exercise), its
// three Arrhenius quantities held each to the one its closing names and all
// three required; a key that is the source's number to other figures read
// `figures-differ`, a figure-count correction; and a `key` deviation limited
// to one item of its unit (`itemType`). Skipped where the bundle is not
// checked out (CI fetches it).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  answerOrders, askedQuestionOf, checkCorpus, judgeKeyedUnit, lawsForReaction, questionReplies, reactionReactants, sameToFewerFigures,
} from './verify-source-keys.mjs';
import { coverage, sourceExercises } from './verify-source-coverage.mjs';
import { conditionAfterReaction, keyedUnits, labelledQuantities, letteredAnswer, printedNumerals } from '../lib/keyed-units.mjs';
import { probeModule } from '../source/chemistry-gate-probe.mjs';
import { shapeOf } from '../source/chemistry-shapes.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const MODULES = { 12.5: 'm68793', 12.6: 'm68794' };
const file = (id) => path.join(root, 'sources/openstax/osbooks-chemistry-bundle/modules', id, 'index.cnxml');
const skip = !Object.values(MODULES).every((id) => existsSync(file(id)));
const M = skip ? {} : Object.fromEntries(Object.entries(MODULES).map(([key, id]) => [key, readFileSync(file(id), 'utf8')]));
const units = skip ? {} : Object.fromEntries(Object.entries(M).map(([key, xml]) => [key, keyedUnits(xml)]));
const read = (section, item) => {
  const verdict = judgeKeyedUnit(item, units[section]);
  return verdict ? [verdict.exercise.id, verdict.status] : null;
};
const textin = (question, answer) => ({ type: 'textin', question, answer, form: 'rate-law' });
const fillin = (question, answer, form = 'whole-number') => ({ type: 'fillin', question, answer, form });
const choice = (question, options, answer) => ({ type: 'multiplechoice', question, options, answer });
const selfcheck = (question, model) => ({ type: 'selfcheck', question, model, figures: [] });
const held = (section, item, wrongs, id, status = 'confirmed') => {
  assert.deepEqual(read(section, item), [id, status], `${item.question.slice(-70)} keyed ${item.answer}`);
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

test('the readers: an unmarked first part, the Arrhenius symbols, a condition over an arrow, an order said as a power, one reaction\'s law, the questions answered yes or no, a number to other figures', () => {
  const sucrose = 'E _a = 108 kJ; A = 2.0 × 10^{8} s^{−1} ; k = 3.2 × 10^{−10} s^{−1} ; (b) 1.81 × 10^{8} h or 7.6 × 10^{6} day; (c) Assuming that …';
  assert.deepEqual(letteredAnswer(sucrose, ['a', 'b', 'c']).parts.map((part) => part.label), ['a', 'b', 'c']);
  assert.match(letteredAnswer(sucrose, ['a', 'b', 'c']).parts[0].text, /^E _a = 108 kJ; A = .*s\^\{−1\} ;?$/);
  assert.equal(letteredAnswer(sucrose, ['a', 'b']), null, 'only where it letters exactly the stem\'s parts');
  assert.equal(letteredAnswer('One answer for the whole exercise.', ['a', 'b']), null);
  assert.deepEqual(labelledQuantities('E _a = 108 kJ; A = 2.0 × 10^{8} s^{−1} ; k = 3.2 × 10^{−10} s^{−1}').map((entry) => entry.name), ['activation energy', 'frequency factor', 'rate constant']);
  assert.equal(conditionAfterReaction('O 3 → sunlight O 2 + O'), 'O 3 ⟶ O 2 + O (in sunlight)');
  assert.equal(conditionAfterReaction('O 3 + Cl ⟶ O 2 + ClO'), null, 'no word over the arrow');
  assert.deepEqual(answerOrders('[H _2 ] must enter the rate law to the first power. Doubling [NO] increases the rate by a factor of 4. [NO] must enter the rate law to the second power.').map(({ species, value }) => [species, value]), [['H2', 1], ['NO', 2]]);
  assert.deepEqual(reactionReactants('What is the rate law for the elementary termolecular reaction A + 2B ⟶ products?'), ['A', 'B']);
  assert.deepEqual(reactionReactants('… for 3A ⟶ products?'), ['A']);
  assert.equal(reactionReactants('… A + 2B ⟶ products? For 3A ⟶ products?'), null, 'two reactions: no one reaction');
  const laws = 'Rate = k [ A ][ B ]^{2} ; Rate = k [ A ]^{3}';
  assert.deepEqual(lawsForReaction(laws, '… reaction 3A ⟶ products?').map((law) => law.printed), ['Rate = k [ A ]^{3}']);
  assert.equal(lawsForReaction('rate = k [NOCl]^{2} ; k = 8.0 × 10^{−8} L/mol/h', '2NOCl(g) ⟶ 2NO(g) + Cl₂(g)'), null, 'one law: not this reader');
  const asked = ['In general, can we predict the effect of doubling the concentration of A on the rate of the overall reaction A + B ⟶ C ?', 'Can we predict the effect if the reaction is known to be an elementary reaction?'];
  assert.deepEqual(questionReplies('No. In general, we cannot predict it. Yes. If the reaction is elementary, it doubles.', asked.join(' ')).replies, ['no', 'yes']);
  assert.equal(questionReplies('No. In general, we cannot predict it.', asked.join(' ')), null, 'one reply to two questions');
  assert.equal(askedQuestionOf(asked, 'Can the effect be predicted in general, for the overall reaction?'), 0);
  assert.equal(askedQuestionOf(asked, 'Can the effect be predicted if the reaction is known to be an elementary reaction?'), 1);
  assert.equal(askedQuestionOf(asked, 'Can the effect be predicted?'), -1, 'a closing that names neither');
  const n = (text) => printedNumerals(text)[0];
  assert.equal(sameToFewerFigures(n('1.81 × 10^{8}'), n('1.8 × 10^{8}'), 2), true);
  assert.equal(sameToFewerFigures(n('110'), n('113'), 3), true);
  assert.equal(sameToFewerFigures(n('110'), n('177'), 3), false);
  assert.equal(sameToFewerFigures(n('1.8'), n('2'), null), false, 'only a key that declares its figures');
});

test('12.6: the termolecular reactions are two text-ins, each held to its own reaction\'s law, and both are required', { skip }, () => {
  const T1 = 'What is the rate law for the elementary termolecular reaction A + 2B ⟶ products?';
  const T2 = 'What is the rate law for the elementary termolecular reaction 3A ⟶ products?';
  held(12.6, textin(T1, 'rate = k[A][B]²'), ['rate = k[A]³', 'rate = k[A]²[B]'], 'fs-idm4441216');
  held(12.6, textin(T2, 'rate = k[A]³'), ['rate = k[A][B]²', 'rate = k[A]²'], 'fs-idm4441216');
  assert.deepEqual(read(12.6, textin('What is the rate law for the elementary termolecular reaction A + 2B ⟶ products? For 3A ⟶ products?', 'rate = k[A][B]²')), ['fs-idm4441216', 'key-differs'], 'the whole stem prints two reactions: one item per reaction');
  const both = [textin(T1, 'rate = k[A][B]²'), textin(T2, 'rate = k[A]³')];
  assert.equal(covered(12.6, both, 'fs-idm4441216'), 'rendered');
  assert.equal(covered(12.6, both.slice(0, 1), 'fs-idm4441216'), 'missing');
  assert.equal(covered(12.6, both.slice(1), 'fs-idm4441216'), 'missing');
});

const L = 'Write the rate law for the following elementary reaction: ';
test('12.6: the five elementary reactions, (a)\'s "sunlight" printed after its reaction and nothing looser', { skip }, () => {
  held(12.6, textin(`${L}O₃ ⟶ O₂ + O (in sunlight).`, 'rate = k[O₃]'), ['rate = k[O₃]²', 'rate = k[O₃][Cl]'], 'fs-idp199466816(a)');
  held(12.6, textin(`${L}O₃ + Cl ⟶ O₂ + ClO.`, 'rate = k[O₃][Cl]'), ['rate = k[O₃][NO]'], 'fs-idp199466816(b)');
  held(12.6, textin(`${L}ClO + O ⟶ Cl + O₂.`, 'rate = k[ClO][O]'), ['rate = k[ClO]'], 'fs-idp199466816(c)');
  held(12.6, textin(`${L}O₃ + NO ⟶ NO₂ + O₂.`, 'rate = k[O₃][NO]'), ['rate = k[O₃][Cl]'], 'fs-idp199466816(d)');
  held(12.6, textin(`${L}NO₂ + O ⟶ NO + O₂.`, 'rate = k[NO₂][O]'), ['rate = k[NO₂]'], 'fs-idp199466816(e)');
  assert.equal(read(12.6, textin(`${L}O₃ ⟶ O₂ + O (under sunlight).`, 'rate = k[O₃]')), null, 'another word than "in"');
  assert.equal(read(12.6, textin(`${L}O₃ ⟶ O₂ + O (in light).`, 'rate = k[O₃]')), null, 'another word than the source\'s');
});

// The AP question: a table of four experiments above the items, each stem
// the lead-in through "…shown in the table above." and "Consider the
// following question:" restated in the singular, then its part.
const E8 = 'Experiments were conducted to study the rate of the reaction represented by this equation. This question is taken from the Chemistry Advanced Placement Examination and is used with the permission of the Educational Testing Service. $\\ce{2NO(g) + 2H2(g) -> N2(g) + 2H2O(g)}$. Initial concentrations and rates of reaction are given here, shown in the table above. Consider the following question: ';
const E8T = E8.replace('$\\ce{2NO(g) + 2H2(g) -> N2(g) + 2H2O(g)}$', '2NO(g) + 2H₂(g) ⟶ N₂(g) + 2H₂O(g)');
const A8 = `${E8}Determine the order for each of the reactants, NO and H₂, from the data given and show your reasoning.`;
const C8 = `${E8}Calculate the value of the rate constant, $k$, for the reaction. Include units.`;
const UNIT = `${C8} What is the unit of the rate constant?`;
const K8 = `${C8} Enter the value of the rate constant for concentrations in mol/L and time in minutes.`;
const UNITS = ['mol/L/min', 'min⁻¹', 'L/mol/min', 'L²/mol²/min'];
const E8E = `${E8}The following sequence of elementary steps is a proposed mechanism for the reaction. Step 1: $\\ce{NO + NO <=> N2O2}$. Step 2: $\\ce{N2O2 + H2 <=> H2O + N2O}$. Step 3: $\\ce{N2O + H2 <=> N2 + H2O}$. Based on the data presented, which of these is the rate determining step? Show that the mechanism is consistent with the observed rate law for the reaction and the overall stoichiometry of the reaction.`;

test('12.6: the AP question — each order held to its species, the law, the unit and k apart, the step named by its Roman numeral', { skip }, () => {
  held(12.6, fillin(`${A8} Enter the order with respect to NO.`, '2'), ['1', '4'], 'fs-idm20987200(a)');
  held(12.6, fillin(`${A8} Enter the order with respect to H₂.`, '1'), ['2'], 'fs-idm20987200(a)');
  const reasoning = 'Doubling [H₂] doubles the rate. [H₂] must enter the rate law to the first power. Doubling [NO] increases the rate by a factor of 4. [NO] must enter the rate law to the second power.';
  assert.deepEqual(read(12.6, selfcheck(A8, reasoning)), ['fs-idm20987200(a)', 'verbatim']);
  held(12.6, textin(`${E8T}Write the overall rate law for the reaction.`, 'rate = k[NO]²[H₂]'), ['rate = k[NO][H₂]', 'rate = k[NO]²[H₂]²'], 'fs-idm20987200(b)');
  // The source prints mol² L⁻² min⁻¹, the inverse of the unit of a third-order
  // constant: the page keys L²/mol²/min, a correction (key-differs until its
  // deviation is filed). Were the source's own unit an option, it is the one
  // the gate confirms — the deviation is not vacuous.
  assert.deepEqual(read(12.6, choice(UNIT, UNITS, 'L²/mol²/min')), ['fs-idm20987200(c)', 'key-differs']);
  assert.deepEqual(read(12.6, choice(UNIT, UNITS, 'L/mol/min')), ['fs-idm20987200(c)', 'key-differs']);
  const printed = ['mol/L/min', 'min⁻¹', 'L/mol/min', 'mol²/L²/min'];
  assert.deepEqual(read(12.6, choice(UNIT, printed, 'mol²/L²/min')), ['fs-idm20987200(c)', 'confirmed']);
  assert.deepEqual(read(12.6, choice(UNIT, printed, 'L/mol/min')), ['fs-idm20987200(c)', 'key-differs']);
  held(12.6, fillin(K8, '5.0\\times10^{3}', 'sig-figs:2 last-digit:0'), ['2', '3', '5.0\\times10^{-3}'], 'fs-idm20987200(c)');
  held(12.6, fillin(`${E8}For experiment 2, calculate the concentration of NO remaining when exactly one-half of the original amount of H₂ had been consumed. Enter the concentration in mol/L.`, '0.0050', 'sig-figs:2 last-digit:0'), ['0.0040', '0.0060'], 'fs-idm20987200(d)');
  const STEPS = ['Step 1', 'Step 2', 'Step 3'];
  held(12.6, choice(`${E8E} Which step is the rate-determining step?`, STEPS, 'Step 2'), ['Step 1', 'Step 3'], 'fs-idm20987200(e)');
  const discussion = 'Step II is the rate-determining step. If step I gives N₂O₂ in adequate amount, steps 1 and 2 combine to give $\\ce{2NO + H2 -> H2O + N2O}$. This reaction corresponds to the observed rate law. Combine steps 1 and 2 with step 3, which occurs by supposition in a rapid fashion, to give the appropriate stoichiometry.';
  assert.ok(['verbatim', 'reworded'].includes(read(12.6, selfcheck(E8E, discussion))[1]));
});

const Q4 = 'In general, can we predict the effect of doubling the concentration of *A* on the rate of the overall reaction $\\ce{A + B -> C}$? Can we predict the effect if the reaction is known to be an elementary reaction?';
const GENERAL = `${Q4} Can the effect be predicted in general, for the overall reaction?`;
const ELEMENTARY = `${Q4} Can the effect be predicted if the reaction is known to be an elementary reaction?`;
test('12.6: two questions answered "No. … Yes. …" — one yes/no each, held to its own reply, both required; the Check Your Learning a selfcheck in math', { skip }, () => {
  held(12.6, choice(GENERAL, ['yes', 'no'], 'no'), ['yes'], 'fs-idp146992064');
  held(12.6, choice(ELEMENTARY, ['yes', 'no'], 'yes'), ['no'], 'fs-idp146992064');
  assert.deepEqual(read(12.6, choice(Q4, ['yes', 'no'], 'no')), ['fs-idp146992064', 'key-differs'], 'no closing: the stem\'s last question is asked, and its reply is yes');
  const whole = 'No. In general, for the overall reaction, we cannot predict the effect of changing the concentration without knowing the rate law. Yes. If the reaction is an elementary reaction, then doubling the concentration of *A* doubles the rate.';
  assert.deepEqual(read(12.6, selfcheck(Q4, whole)), ['fs-idp146992064', 'verbatim']);
  const items = [choice(GENERAL, ['yes', 'no'], 'no'), choice(ELEMENTARY, ['yes', 'no'], 'yes'), selfcheck(Q4, whole)];
  assert.equal(covered(12.6, items, 'fs-idp146992064'), 'rendered');
  assert.equal(covered(12.6, items.slice(1), 'fs-idp146992064'), 'missing');
  assert.equal(covered(12.6, [items[0], items[2]], 'fs-idp146992064'), 'missing');
  const FLUORINE = 'The first step of a proposed multistep mechanism is: $\\ce{F2(g) <=> 2F(g)}$ (fast). Derive the equation relating atomic fluorine concentration to molecular fluorine concentration.';
  assert.deepEqual(read(12.6, selfcheck(FLUORINE, '$[\\ce{F}] = \\left(\\dfrac{k_1[\\ce{F2}]}{k_{-1}}\\right)^{1/2}$')), ['fs-idp252983408#check', 'verbatim']);
});

const S15 = 'The hydrolysis of the sugar sucrose to the sugars glucose and fructose, $\\ce{C12H22O11 + H2O -> C6H12O6 + C6H12O6}$, follows a first-order rate law for the disappearance of sucrose: rate = $k$[C₁₂H₂₂O₁₁] (The products of the reaction, glucose and fructose, have the same molecular formulas but differ in the arrangement of the atoms in their molecules.) ';
const A15 = `${S15}In neutral solution, $k$ = $2.1 \\times 10^{-11}$ s⁻¹ at 27 °C and $8.5 \\times 10^{-11}$ s⁻¹ at 37 °C. Determine the activation energy, the frequency factor, and the rate constant for this equation at 47 °C (assuming the kinetics remain consistent with the Arrhenius equation at this temperature).`;
const B15 = `${S15}When a solution of sucrose with an initial concentration of 0.150 M reaches equilibrium, the concentration of sucrose is $1.65 \\times 10^{-7}$ M. How long will it take the solution to reach equilibrium at 27 °C in the absence of a catalyst? Because the concentration of sucrose at equilibrium is so low, assume that the reaction is irreversible. (In neutral solution, $k$ = $2.1 \\times 10^{-11}$ s⁻¹ at 27 °C.) Enter the time in hours.`;
const EA = fillin(`${A15} Enter the activation energy in kJ/mol.`, '108', 'sig-figs:3 last-digit:1');
const AF = fillin(`${A15} Enter the frequency factor in s⁻¹.`, '2.0\\times10^{8}', 'sig-figs:2 last-digit:1');
const K47 = fillin(`${A15} Enter the rate constant at 47 °C in s⁻¹.`, '3.2\\times10^{-10}', 'sig-figs:2 last-digit:1');

test('12.5: the sucrose answer letters every part but (a); (a)\'s three quantities each held to its closing and all required; (b) one value in hours', { skip }, () => {
  held(12.5, EA, ['2.0\\times10^{8}', '3.2\\times10^{-10}'], 'fs-idm167771040(a)');
  held(12.5, AF, ['3.2\\times10^{-10}', '108'], 'fs-idm167771040(a)');
  held(12.5, K47, ['2.0\\times10^{8}', '2.1\\times10^{-11}'], 'fs-idm167771040(a)');
  const B = fillin(B15, '1.81\\times10^{8}', 'sig-figs:3 last-digit:1');
  held(12.5, B, ['108', '2.0\\times10^{8}'], 'fs-idm167771040(b)');
  // One value printed twice ("1.81 × 10^{8} h or 7.6 × 10^{6} day"): keyed
  // with either, under the closing that names its unit — the days' number
  // under "in hours" is refused.
  assert.deepEqual(read(12.5, { ...B, answer: '7.6\\times10^{6}', form: 'sig-figs:2 last-digit:1' }), ['fs-idm167771040(b)', 'key-differs'], 'the days under a closing that asks hours');
  assert.deepEqual(read(12.5, { ...B, question: B.question.replace('Enter the time in hours.', 'Enter the time in days.'), answer: '7.6\\times10^{6}', form: 'sig-figs:2 last-digit:1' }), ['fs-idm167771040(b)', 'confirmed'], 'one value printed twice: keyed with either');
  // The data give two figures (k = 2.1 × 10⁻¹¹): 1.8 × 10⁸ is the source's
  // 1.81 × 10⁸ to fewer figures — a figure-count correction, not another number.
  assert.deepEqual(read(12.5, { ...B, answer: '1.8\\times10^{8}', form: 'sig-figs:2 last-digit:1' }), ['fs-idm167771040(b)', 'figures-differ']);
  const C = selfcheck(`${S15}Why does assuming that the reaction is irreversible simplify the calculation in part (b)?`, 'Assuming that the reaction is irreversible simplifies the calculation because we do not have to account for any reactant that, having been converted to product, returns to the original state.');
  assert.deepEqual(read(12.5, C), ['fs-idm167771040(c)', 'verbatim']);
  const page = [EA, AF, K47, B, C];
  assert.equal(covered(12.5, page, 'fs-idm167771040(a)'), 'rendered');
  for (const dropped of [EA, AF, K47]) assert.equal(covered(12.5, page.filter((item) => item !== dropped), 'fs-idm167771040(a)'), 'missing', dropped.question.slice(-40));
  assert.equal(covered(12.5, page, 'fs-idm167771040(b)'), 'rendered');
});

test('12.5: the activation energy of N₂O₅ to three figures is a figure-count correction, 177 another number; the other numeric items', { skip }, () => {
  const CYL = 'The rate constant for the rate of decomposition of N₂O₅ to NO and O₂ in the gas phase is 1.66 L/mol/s at 650 K and 7.39 L/mol/s at 700 K: $\\ce{2N2O5(g) -> 4NO(g) + 3O2(g)}$. Assuming the kinetics of this reaction are consistent with the Arrhenius equation, calculate the activation energy for this decomposition. Enter the activation energy in kJ/mol.';
  assert.deepEqual(read(12.5, fillin(CYL, '110', 'sig-figs:2 last-digit:0')), ['fs-idm160727824#check', 'confirmed']);
  assert.deepEqual(read(12.5, fillin(CYL, '113', 'sig-figs:3 last-digit:1')), ['fs-idm160727824#check', 'figures-differ']);
  assert.deepEqual(read(12.5, fillin(CYL, '177', 'sig-figs:3 last-digit:1')), ['fs-idm160727824#check', 'key-differs']);
  const D7 = 'The rate of a certain reaction doubles for every 10 °C rise in temperature. ';
  held(12.5, fillin(`${D7}How much faster does the reaction proceed at 45 °C than at 25 °C? Enter how many times faster as a number.`, '4'), ['128', '2'], 'fs-idm166001648(a)');
  held(12.5, fillin(`${D7}How much faster does the reaction proceed at 95 °C than at 25 °C? Enter how many times faster as a number.`, '128'), ['4', '64'], 'fs-idm166001648(b)');
  held(12.5, fillin('The rate constant at 325 °C for the decomposition reaction $\\ce{C4H8 -> 2C2H4}$ is $6.1 \\times 10^{-8}$ s⁻¹, and the activation energy is 261 kJ per mole of C₄H₈. Determine the frequency factor for the reaction. Enter the frequency factor in s⁻¹.', '3.9\\times10^{15}', 'sig-figs:2 last-digit:1'), ['6.1\\times10^{-8}', '3.9\\times10^{14}'], 'fs-idm128511072');
  held(12.5, fillin('An elevated level of the enzyme alkaline phosphatase (ALP) in human serum is an indication of possible liver or bone disorder. The level of serum ALP is so low that it is very difficult to measure directly. However, ALP catalyzes a number of reactions, and its relative concentration can be determined by measuring the rate of one of these reactions under controlled conditions. One such reaction is the conversion of p-nitrophenyl phosphate (PNPP) to p-nitrophenoxide ion (PNP) and phosphate ion. Control of temperature during the test is very important; the rate of the reaction increases 1.47 times if the temperature changes from 30 °C to 37 °C. What is the activation energy for the ALP–catalyzed conversion of PNPP to PNP and phosphate? Enter the activation energy in kJ/mol.', '43.0', 'sig-figs:3 last-digit:1'), ['1.47', '37'], 'fs-idm131383728');
  held(12.5, fillin('Hydrogen iodide, HI, decomposes in the gas phase to produce hydrogen, H₂, and iodine, I₂. The value of the rate constant, $k$, for the reaction was measured at several different temperatures and the data are shown here, shown in the table above. What is the value of the activation energy (in kJ/mol) for this reaction?', '177', 'sig-figs:3 last-digit:1'), ['555', '110'], 'fs-idm58458096');
});

test('12.5, 12.6: the probe finds nothing, for the right reason, and the shapes tool names each shape', { skip }, () => {
  for (const section of ['12.5', '12.6']) assert.deepEqual(probeModule(M[section]).findings, [], section);
  const unit = (section, id) => units[section].find((entry) => entry.id === id);
  const shaped = (section, id) => shapeOf(unit(section, id).answer, unit(section, id).stem).component;
  assert.match(shaped(12.6, 'fs-idm4441216'), /^one textin answerForm="rate-law" per law \(2\)/);
  assert.match(shaped(12.6, 'fs-idp146992064'), /^one multiplechoice \(yes or no\) per question \(2\)/);
  assert.match(shaped(12.6, 'fs-idm20987200(a)'), /^one whole-number fillin per order \(H2, NO\)/);
  assert.match(shaped(12.6, 'fs-idm20987200(e)'), /^multiplechoice over the stem's steps \(Step 1, Step 2, Step 3\)/);
  assert.match(shaped(12.5, 'fs-idm167771040(a)'), /^one fillin per quantity \(3\)/);
  assert.match(shaped(12.5, 'fs-idm167771040(b)'), /^one fillin, keyed with either value/);
});

// The corrected unit of k (12.6 (c)) read by the corpus walk on a page of
// its own: refused with no deviation; cleared by a `key` entry; and an entry
// limited to the multiple choice (`itemType`) still holds the k fill-in
// under the same part to the source's 5.0 × 10³.
test('12.6: the corrected unit of k is a disclosed correction, and its entry excuses no other item of the part', { skip }, () => {
  const tmp = mkdtempSync(path.join(os.tmpdir(), 'chemistry-12c-'));
  try {
    symlinkSync(path.join(root, 'sources'), path.join(tmp, 'sources'));
    mkdirSync(path.join(tmp, 'data/openstax'), { recursive: true });
    for (const name of ['chemistry', 'verification']) symlinkSync(path.join(root, 'data', name), path.join(tmp, 'data', name));
    symlinkSync(path.join(root, 'data/openstax/source-lock.json'), path.join(tmp, 'data/openstax/source-lock.json'));
    const local = 'content/physical-sciences/chemistry/12-kinetics/06-reaction-mechanisms.md';
    writeFileSync(path.join(tmp, 'data/openstax/source-map.json'), JSON.stringify({ sections: [{ localPath: local, bundle: 'chemistry-bundle', book: 'chemistry', sourceSection: '12.6', moduleId: 'm68794', sourceTitle: 'Reaction Mechanisms' }] }));
    mkdirSync(path.dirname(path.join(tmp, local)), { recursive: true });
    const walk = (k, deviations) => {
      writeFileSync(path.join(tmp, local), `---\ntitle: Reaction Mechanisms\n---\n\n${shortcode(choice(UNIT, UNITS, 'L²/mol²/min'))}\n${shortcode(fillin(K8, k, 'sig-figs:2 last-digit:0'))}`);
      const { failures, counts } = checkCorpus(tmp, { contentRoot: local, register: 'check', deviations });
      return { failures: failures.map((failure) => failure.detail.split('\n')[0]), disclosed: [counts.multiplechoice.disclosed, counts.fillin.disclosed] };
    };
    const filed = { page: local, exercise: 'fs-idm20987200(c)', kind: 'key', erratum: 3600, reason: 'the unit of k inverted' };
    const right = '5.0\\times10^{3}';
    const none = walk(right, []);
    assert.equal(none.failures.length, 1);
    assert.match(none.failures[0], /whose unit is none of the options; page keys "L²\/mol²\/min"/);
    assert.deepEqual(walk(right, [filed]), { failures: [], disclosed: [1, 0] });
    // An entry with no `key` and no `itemType` used to excuse a wrong k beside
    // it; since December 1, 2026 an entry that excuses two keys is refused.
    const both = walk('2', [filed]).failures;
    assert.equal(both.length, 1);
    assert.match(both[0], /names no key and excuses 2 items keyed "L²\/mol²\/min", "2"/);
    const typed = { ...filed, itemType: 'multiplechoice' };
    assert.deepEqual(walk(right, [typed]), { failures: [], disclosed: [1, 0] });
    const wrong = walk('2', [typed]);
    assert.equal(wrong.failures.length, 1);
    assert.match(wrong.failures[0], /fillin keys the rate constant "2", which source fs-idm20987200\(c\) prints as 5\.0 × 10\^\{3\}/);
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
});
