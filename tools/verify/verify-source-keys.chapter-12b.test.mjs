// Chemistry 2e Sections 12.3–12.4, read by both source gates against the
// pinned CNXML (docs/briefs/chemistry/run.md §1 step 6a, the hand probe):
// a rate law as a `textin` with `answerForm="rate-law"`, held to the law the
// answer prints wherever it stands (alone, before "; k = …" or "with k = …",
// in a sentence, inside a derivation); each order a whole-number fill-in held
// to the order the answer states for the species its closing names, or the
// overall order; a rate constant held to the number after "k =", never an
// order beside it; a table as the answer (the nitroglycerine exercise) one
// fill-in per row, each held to its row and required by the coverage gate;
// and a yes-or-no question asked "whether … is first order" answered with no
// yes or no. Skipped where the bundle is not checked out (CI fetches it).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { answerOrders, judgeKeyedUnit, rateConstants, sourceRateLaws } from './verify-source-keys.mjs';
import { coverage, sourceExercises } from './verify-source-coverage.mjs';
import { keyedUnits, labelledQuantities } from '../lib/keyed-units.mjs';
import { probeModule } from '../source/chemistry-gate-probe.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const MODULES = { 12.3: 'm68789', 12.4: 'm68791' };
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
const escaped = (text) => text.replace(/"/g, '\\"');

const NOCL = 'Nitrosyl chloride, NOCl, decomposes to NO and Cl₂: 2NOCl(g) ⟶ 2NO(g) + Cl₂(g). Determine the rate law, the rate constant, and the overall order for this reaction from the following data, shown in the table above.';
const NO_CL2 = 'Nitrogen monoxide reacts with chlorine according to the equation: $\\ce{2NO(g) + Cl2(g) -> 2NOCl(g)}$. The following initial rates of reaction have been observed for certain reactant concentrations, shown in the table above. What is the rate law that describes the rate’s dependence on the concentrations of NO and Cl₂? What is the rate constant? What are the orders with respect to each reactant?';
const ALCOHOL = 'Alcohol is removed from the bloodstream by a series of metabolic reactions. The first reaction produces acetaldehyde; then other products are formed. The following data have been determined for the rate at which alcohol is removed from the blood of an average male, although individual rates can vary by 25–30%. Women metabolize alcohol a little more slowly than men: see the table above. Determine the rate law, the rate constant, and the overall order for this reaction.';
const ACETALDEHYDE = 'Acetaldehyde decomposes when heated to yield methane and carbon monoxide according to the equation: CH₃CHO(g) ⟶ CH₄(g) + CO(g). Determine the rate law and the rate constant for the reaction from the following experimental data, shown in the table above.';
const HYPOCHLORITE = 'Use the provided initial rate data to derive the rate law for the reaction whose equation is: OCl⁻(aq) + I⁻(aq) ⟶ OI⁻(aq) + Cl⁻(aq), shown in the table above. Determine the rate law expression and the value of the rate constant k with appropriate units for this reaction.';
const A_BC = 'For the reaction A ⟶ B + C, the following data were obtained at 30 °C, shown in the table above. What is the order of the reaction with respect to [A], and what is the rate law?';
const HOURS = 'Enter the value of the rate constant for concentrations in mol/L and time in hours.';
const SECONDS = 'Enter the value of the rate constant for concentrations in mol/L and time in seconds.';

test('a rate law is read wherever the answer prints it, in the text\'s print and the MathML\'s', () => {
  assert.deepEqual(sourceRateLaws('rate = k [NOCl]^{2} ; k = 8.0 × 10^{−8} L/mol/h; second order').map((law) => law.canon), ['k [NOCl]^2']);
  assert.deepEqual(sourceRateLaws('rate = k [ CH 3 CHO ]^{2} with k = 6.73 × 10^{−6} L/mol/s').map((law) => law.canon), ['k [CH3CHO]^2']);
  assert.deepEqual(sourceRateLaws('… yields: rate = k [ OCl^{−} ]^{2} [ I^{−} ]^{1} 0.00184 = k (0.0040)^{2}').map((law) => law.canon), ['k [I^-]^1 [OCl^-]^2']);
  assert.deepEqual(sourceRateLaws('rate = k ; k = 2.0 × 10^{−2} mol L^{−1} h^{−1}').map((law) => law.canon), ['k']);
  assert.deepEqual(sourceRateLaws('Rate _1 = k [O _3 ]').map((law) => law.canon), ['k [O3]^1']);
  assert.deepEqual(sourceRateLaws('The plot is nicely linear, so the reaction is second order.'), []);
});

test('orders and rate constants are read with whose they are', () => {
  assert.deepEqual(answerOrders('order in NO = 2; order in H _2 = 1; overall order = 3').map(({ species, value }) => [species, value]), [['NO', 2], ['H2', 1], [null, 3]]);
  assert.deepEqual(answerOrders('rate = k [NO]^{2} [Cl _2 ]; k = 9.1 …; second order in NO; first order in Cl _2').map(({ species, value }) => [species, value]), [['NO', 2], ['Cl2', 1]]);
  assert.deepEqual(answerOrders('The rate law is second order in A and is written as rate = k [ A ]^{2} .').map(({ species, value }) => [species, value]), [['A', 2]]);
  assert.deepEqual(answerOrders('The reaction is zero order.').map(({ species, value }) => [species, value]), [[null, 0]]);
  assert.deepEqual(rateConstants('rate = k [NOCl]^{2} ; k = 8.0 × 10^{−8} L/mol/h; second order').map((numeral) => numeral.printed), ['8.0 × 10^{−8}']);
});

test('12.3: each rate law is confirmed against its own exercise, and a law with an order changed or dropped is refused', { skip }, () => {
  const held = (question, right, wrongs, id) => {
    assert.deepEqual(read(12.3, textin(question, right)), [id, 'confirmed'], right);
    for (const wrong of wrongs) assert.deepEqual(read(12.3, textin(question, wrong)), [id, 'key-differs'], wrong);
  };
  held(NOCL, 'rate = k[NOCl]²', ['rate = k[NOCl]', 'rate = k'], 'fs-idm263803776');
  held(NO_CL2.replace('$\\ce{2NO(g) + Cl2(g) -> 2NOCl(g)}$', '2NO(g) + Cl₂(g) ⟶ 2NOCl(g)'), 'rate = k[NO]²[Cl₂]', ['rate = k[NO][Cl₂]²', 'rate = k[NO]²'], 'fs-idm238094880');
  held(ALCOHOL, 'rate = k', ['rate = k[C₂H₅OH]'], 'fs-idm32841312');
  held(ACETALDEHYDE, 'rate = k[CH₃CHO]²', ['rate = k[CH₃CHO]'], 'fs-idm234815200#check');
  held(HYPOCHLORITE, 'rate = k[OCl⁻]²[I⁻]', ['rate = k[OCl⁻][I⁻]²'], 'fs-idm285627376#check');
  held(A_BC, 'rate = k[A]²', ['rate = k[A]'], 'fs-idm49483024(a)');
});

test('12.3: each order is held to the species its closing names, and k to the number after "k ="', { skip }, () => {
  const both = (question, right, wrongs, id, form = 'whole-number') => {
    assert.deepEqual(read(12.3, fillin(question, right, form)), [id, 'confirmed'], `${question.slice(-60)} keyed ${right}`);
    for (const wrong of wrongs) assert.deepEqual(read(12.3, fillin(question, wrong, form)), [id, 'key-differs'], `${question.slice(-60)} keyed ${wrong}`);
  };
  both(`${NO_CL2} Enter the order with respect to NO.`, '2', ['1', '3'], 'fs-idm238094880');
  both(`${NO_CL2} Enter the order with respect to Cl₂.`, '1', ['2'], 'fs-idm238094880');
  both(`${NO_CL2} ${HOURS}`, '9.1', ['2', '1'], 'fs-idm238094880', 'sig-figs:2 last-digit:0');
  both(`${NOCL.replace('2NOCl(g) ⟶ 2NO(g) + Cl₂(g)', '$\\ce{2NOCl(g) -> 2NO(g) + Cl2(g)}$')} Enter the overall order of the reaction as a number.`, '2', ['1', '8'], 'fs-idm263803776');
  both(`${NOCL.replace('2NOCl(g) ⟶ 2NO(g) + Cl₂(g)', '$\\ce{2NOCl(g) -> 2NO(g) + Cl2(g)}$')} ${HOURS}`, '8.0\\times10^{-8}', ['2'], 'fs-idm263803776', 'sig-figs:2 last-digit:0');
  both(`${ALCOHOL} Enter the overall order of the reaction as a number.`, '0', ['1', '2'], 'fs-idm32841312');
  both(`${ALCOHOL} ${HOURS}`, '2.0\\times10^{-2}', ['0', '0.9'], 'fs-idm32841312', 'sig-figs:2 last-digit:0');
  const CHECK = 'The rate law for the reaction: $\\ce{H2(g) + 2NO(g) -> N2O(g) + H2O(g)}$ has been determined to be $\\text{rate} = k[\\ce{NO}]^2[\\ce{H2}]$. What are the orders with respect to each reactant, and what is the overall order of the reaction?';
  both(`${CHECK} Enter the order with respect to NO.`, '2', ['1', '3'], 'fs-idm235878704#check');
  both(`${CHECK} Enter the order with respect to H₂.`, '1', ['2', '3'], 'fs-idm235878704#check');
  both(`${CHECK} Enter the overall order of the reaction as a number.`, '3', ['1', '2'], 'fs-idm235878704#check');
  both(`${A_BC.replace('A ⟶ B + C', '$\\ce{A -> B + C}$').replace('[A]', '[*A*]')} Enter the order with respect to *A*.`, '2', ['1'], 'fs-idm49483024(a)');
  // The source's 5.75 × 10⁴ is keyed 5.8 × 10⁴ (erratum 3564): a correction
  // the gate reads as one — the same number to fewer figures (12c's test).
  assert.deepEqual(read(12.3, fillin(`${HYPOCHLORITE.replace(' k ', ' $k$ ')} ${SECONDS}`, '5.8\\times10^{4}', 'sig-figs:2 last-digit:0')), ['fs-idm285627376#check', 'figures-differ']);
  assert.deepEqual(read(12.3, fillin(`${HYPOCHLORITE.replace(' k ', ' $k$ ')} ${SECONDS}`, '5.75\\times10^{4}', 'sig-figs:3 last-digit:0')), ['fs-idm285627376#check', 'confirmed']);
});

const NITRO = 'Nitroglycerine is an extremely sensitive explosive. In a series of carefully controlled experiments, samples of the explosive were heated to 160 °C and their first-order decomposition studied. Determine the average rate constants for each experiment using the following data, shown in the table above.';
const ROWS = [['4.88', '2.45'], ['3.52', '2.51'], ['2.29', '2.53'], ['1.81', '2.58'], ['5.33', '2.36'], ['4.05', '2.47'], ['2.95', '2.48'], ['1.72', '2.43']];
const row = (concentration, k) => fillin(`${NITRO} Enter the rate constant for the experiment with an initial concentration of ${concentration} mol/L, in $\\text{s}^{-1}$.`, `${k}\\times10^{-3}`, 'sig-figs:3 last-digit:0');

test('a table as the answer is one quantity per row, named by its first column, the power of ten of its heading applied', () => {
  const rows = labelledQuantities('[ A ] _0 ( M ) k × 10^{3} (s^{−1} ) 4.88 2.45 3.52 2.51 2.29 2.53 1.81 2.58');
  assert.deepEqual(rows.map((entry) => [entry.row, entry.numeral.mantissa, entry.numeral.exponent]), [[4.88, 245n, -5], [3.52, 251n, -5], [2.29, 253n, -5], [1.81, 258n, -5]]);
});

test('12.4: the nitroglycerine table is eight fill-ins, each held to its row, and the part is rendered only with all eight', { skip }, () => {
  for (const [concentration, k] of ROWS) assert.deepEqual(read(12.4, row(concentration, k)), ['fs-idp157675232', 'confirmed'], concentration);
  assert.deepEqual(read(12.4, row('4.88', '2.51')), ['fs-idp157675232', 'key-differs'], 'a sibling row\'s constant');
  assert.deepEqual(read(12.4, fillin(`${NITRO} Enter the rate constant in $\\text{s}^{-1}$.`, '2.45\\times10^{-3}', 'sig-figs:3 last-digit:0')), ['fs-idp157675232', 'key-differs'], 'a closing that names no row');
  const page = (rows) => rows.map(([concentration, k]) => {
    const item = row(concentration, k);
    return `{{< fillin question="${escaped(item.question)}" answer="${item.answer}" answerForm="${item.form}" hint="h" >}}\n`;
  }).join('\n');
  const status = (rows) => coverage(page(rows), sourceExercises(M[12.4]), { keyedOnly: true }).find((verdict) => verdict.id === 'fs-idp157675232')?.status;
  assert.equal(status(ROWS), 'rendered');
  assert.equal(status(ROWS.slice(1)), 'missing');
});

test('12.4: an order from a graph, the order of a reaction the answer states without its species, and a yes or no asked "whether"', { skip }, () => {
  const SO2CL2 = 'Use the data provided to graphically determine the order and rate constant of the following reaction: $\\ce{SO2Cl2 -> SO2 + Cl2}$, shown in the table above. Enter the order of the reaction.';
  assert.deepEqual(read(12.4, fillin(SO2CL2, '1')), ['fs-idp145037952', 'confirmed']);
  assert.deepEqual(read(12.4, fillin(SO2CL2, '2')), ['fs-idp145037952', 'key-differs']);
  const PENICILLIN = 'Some bacteria are resistant to the antibiotic penicillin because they produce penicillinase, an enzyme with a molecular weight of $3 \\times 10^{4}$ g/mol that converts penicillin into inactive molecules. Although the kinetics of enzyme-catalyzed reactions can be complex, at low concentrations this reaction can be described by a rate law that is first order in the catalyst (penicillinase) and that also involves the concentration of penicillin. From the following data, shown in the table above: 1.0 L of a solution containing 0.15 µg ($0.15 \\times 10^{-6}$ g) of penicillinase, determine the order of the reaction with respect to penicillin and the value of the rate constant.';
  assert.deepEqual(read(12.4, fillin(`${PENICILLIN} Enter the order of the reaction with respect to penicillin.`, '1')), ['fs-idp55838576', 'confirmed']);
  assert.deepEqual(read(12.4, fillin(`${PENICILLIN} Enter the order of the reaction with respect to penicillin.`, '7')), ['fs-idp55838576', 'key-differs']);
  // The source's 1.0 × 10⁷ keyed 1 × 10⁷ (erratum 3566): the figures differ, a correction.
  assert.deepEqual(read(12.4, fillin(`${PENICILLIN} Enter the value of the rate constant for concentrations in mol/L and time in minutes.`, '1\\times10^{7}', 'sig-figs:1 last-digit:0')), ['fs-idp55838576', 'figures-differ']);
  assert.deepEqual(read(12.4, fillin(`${PENICILLIN} Enter the value of the rate constant for concentrations in mol/L and time in minutes.`, '1', 'sig-figs:1 last-digit:0')), ['fs-idp55838576', 'key-differs'], 'the order typed for k');
  const FIRST = 'Graph the following data, shown in the table above, to determine whether the reaction $\\ce{A -> B + C}$ is first order.';
  const choice = (question, answer) => ({ type: 'multiplechoice', question, options: ['yes', 'no'], answer });
  assert.deepEqual(read(12.4, choice(FIRST, 'no')), ['fs-idp35909968#check', 'confirmed']);
  assert.deepEqual(read(12.4, choice(FIRST, 'yes')), ['fs-idp35909968#check', 'key-differs']);
  const SECOND = 'Do the following data, shown in the table above, fit a second-order rate law?';
  assert.deepEqual(read(12.4, choice(SECOND, 'yes')), ['fs-idp69093472#check', 'confirmed']);
  assert.deepEqual(read(12.4, choice(SECOND, 'no')), ['fs-idp69093472#check', 'key-differs']);
});

test('12.4: the half-life on tungsten names its example and restates one datum, and binds its own unit; the probe finds nothing in chapter 12', { skip }, () => {
  const HALF = 'What is the half-life (min) for the thermal decomposition of ammonia on tungsten (see the example “Graphical Determination of Zero-Order Rate Constant” above)? (The initial ammonia concentration is 0.0028 mol/L.) Enter the half-life in minutes.';
  assert.deepEqual(read(12.4, fillin(HALF, '18', 'sig-figs:2 last-digit:1')), ['fs-idm494886672#check', 'confirmed']);
  assert.deepEqual(read(12.4, fillin(HALF, '35', 'sig-figs:2 last-digit:1')), ['fs-idm494886672#check', 'key-differs']);
  for (const section of ['12.3', '12.4']) assert.deepEqual(probeModule(M[section]).findings, [], section);
});
