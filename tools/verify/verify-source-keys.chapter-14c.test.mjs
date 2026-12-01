// Chemistry 2e Sections 14.3–14.7 (m68805–m68809), the gate pass before the
// wave (December 1, 2026): each keyed unit built as the page will carry it —
// the lead-in restated, the part's own data, the closing sentence — through
// `judgeKeyedUnit` with its right key and a wrong one, and through the
// coverage gate's requirement of each split part. What the hand probe found
// in the readers is taught here, one test each.
// Skipped where the bundle is not checked out (CI fetches it).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DISCLOSED_DEVIATIONS, answerEquations, gateState, judgeKeyedUnit, judgeSectionPage, speciesValues, staleDeviations,
} from './verify-source-keys.mjs';
import { coverage, sourceExercises } from './verify-source-coverage.mjs';
import { keyedUnits, labelledQuantities, askedQuantity, plain, relistedPart, texAsText, printedNumerals } from '../lib/keyed-units.mjs';
import { shapeOf } from '../source/chemistry-shapes.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const modules = path.join(root, 'sources/openstax/osbooks-chemistry-bundle/modules');
const fileOf = (id) => path.join(modules, id, 'index.cnxml');
const skip = !existsSync(fileOf('m68805'));
const cache = new Map();
const unitsOf = (id) => {
  if (!cache.has(id)) cache.set(id, keyedUnits(readFileSync(fileOf(id), 'utf8')));
  return cache.get(id);
};
const read = (id, item) => {
  const verdict = judgeKeyedUnit(item, unitsOf(id));
  return verdict ? [verdict.exercise.id, verdict.status] : null;
};
const fillin = (question, answer, form) => ({ type: 'fillin', question, answer, form });
const choice = (question, options, answer) => ({ type: 'multiplechoice', question, options, answer });
const shortcode = (item) => (item.type === 'fillin'
  ? `{{< fillin\n  question="${item.question}"\n  answer="${item.answer}"\n  answerForm="${item.form}"\n  hint="h"\n>}}\n`
  : `{{< multiplechoice\n  question="${item.question}"\n  answer="${item.answer}"\n  hint="h"\n>}}\n${item.options.join('\n')}\n{{< /multiplechoice >}}\n`);
const covered = (id, items, unit) => coverage(items.map(shortcode).join('\n'), sourceExercises(readFileSync(fileOf(id), 'utf8')), { keyedOnly: true })
  .find((entry) => entry.id === unit)?.status;

test('a Check Your Learning titled "Check Your Learning." is a keyed unit (14.3 Example 5)', { skip }, () => {
  const unit = unitsOf('m68805').find((entry) => entry.id === 'fs-idm1433984#check');
  assert.ok(unit, 'the unit is read');
  assert.equal(unit.keyed, true);
  assert.match(unit.answer, /1\.8 × 10\^\{−5\}/);
  assert.doesNotMatch(unit.stem, /^check your learning/i, 'the title is not part of the stem');
  // Held, and told from its twin, printed 43 (the same stem but its last
  // sentence, keyed 1.77 × 10⁻⁵): each refuses the other's key.
  const cyl = 'The pH of a solution of household ammonia, a 0.950-*M* solution of NH₃, is 11.612. What is $K_\\text{b}$ for NH₃. Enter the value of $K_\\text{b}$.';
  const ex43 = 'The pH of a solution of household ammonia, a 0.950 *M* solution of NH₃, is 11.612. Determine $K_\\text{b}$ for NH₃ from these data. Enter the value of $K_\\text{b}$.';
  assert.deepEqual(read('m68805', fillin(cyl, '1.8\\times10^{-5}', 'sig-figs:2 last-digit:0')), ['fs-idm1433984#check', 'confirmed']);
  assert.deepEqual(read('m68805', fillin(cyl, '2.8\\times10^{-5}', 'sig-figs:2 last-digit:0')), ['fs-idm1433984#check', 'key-differs']);
  assert.deepEqual(read('m68805', fillin(ex43, '1.77\\times10^{-5}', 'sig-figs:3 last-digit:0')), ['fs-idm93044768', 'confirmed']);
  assert.deepEqual(read('m68805', fillin(ex43, '1.8\\times10^{-5}', 'sig-figs:2 last-digit:0')), ['fs-idm93044768', 'figures-differ'], 'the CYL\'s 1.8 is printed 43\'s 1.77 to fewer figures: refused');
  // The coverage gate requires it.
  assert.equal(covered('m68805', [fillin(cyl, '1.8\\times10^{-5}', 'sig-figs:2 last-digit:0')], 'fs-idm1433984#check'), 'rendered');
  assert.equal(covered('m68805', [fillin(ex43, '1.77\\times10^{-5}', 'sig-figs:3 last-digit:0')], 'fs-idm1433984#check'), 'missing');
});

test('every titled Check Your Learning of the bundle is a unit, and keyed', { skip }, () => {
  let titled = 0;
  let read = 0;
  for (const id of readdirSync(modules)) {
    if (!existsSync(fileOf(id))) continue;
    const xml = readFileSync(fileOf(id), 'utf8');
    titled += (xml.match(/<title>\s*check your learning\.?\s*<\/title>/gi) || []).length;
    const checks = keyedUnits(xml).filter((unit) => unit.id.includes('#check'));
    assert.ok(checks.every((unit) => unit.keyed), `${id}: a Check Your Learning with no answer`);
    read += new Set(checks.map((unit) => unit.id.replace(/\(.*$/, ''))).size;
  }
  assert.equal(read, titled);
  assert.equal(read, 292);
});

test('14.7: a value per listed point, each fill-in held to ITS point', { skip }, () => {
  const entries = labelledQuantities('0.00 mL: 2.37; 15.0 mL: 3.92; 25.00 mL: 8.29; 30.0 mL: 12.097');
  assert.deepEqual(entries.map((entry) => [entry.row, entry.numeral.printed]), [[0, '2.37'], [15, '3.92'], [25, '8.29'], [30, '12.097']]);
  assert.equal(askedQuantity(entries, 'Enter the pH at 25.0 mL of added base.').numeral.printed, '8.29', '25.0 is the answer\'s 25.00');
  assert.deepEqual(labelledQuantities('0.00: 1.000; 15.0: 1.5111').map((entry) => entry.row), [0, 15]);
  assert.deepEqual(labelledQuantities('0.00 mL: 2.37; 15.0 g: 3.92'), [], 'points in two units are no list');
  const stem = 'Calculate the pH for the strong acid/strong base titration between 50.0 mL of 0.100 *M* HNO₃(*aq*) and 0.200 *M* NaOH (titrant) at the listed volumes of added base: 0.00 mL, 15.0 mL, 25.0 mL, and 40.0 mL.';
  const at = (volume, answer, form) => fillin(`${stem} Enter the pH at ${volume} mL of added base.`, answer, form);
  const id = 'fs-idm49336656#check';
  assert.deepEqual(read('m68809', at('0.00', '1.000', 'decimal-places:3 last-digit:0')), [id, 'confirmed']);
  assert.deepEqual(read('m68809', at('0.00', '12.523', 'decimal-places:3 last-digit:0')), [id, 'key-differs'], 'the 40.0 mL value at 0.00 mL');
  assert.deepEqual(read('m68809', at('15.0', '1.5111', 'decimal-places:4 last-digit:0')), [id, 'confirmed']);
  assert.deepEqual(read('m68809', at('15.0', '12.523', 'decimal-places:3 last-digit:0')), [id, 'key-differs'], 'the 40.0 mL value at 15.0 mL');
  assert.deepEqual(read('m68809', at('25.0', '7.00', 'decimal-places:2 last-digit:0')), [id, 'figures-differ'], 'the source prints 7');
  assert.deepEqual(read('m68809', at('40.0', '12.523', 'decimal-places:3 last-digit:1')), [id, 'confirmed']);
  const weak = 'Calculate the pH for the weak acid/strong base titration between 50.0 mL of 0.100 *M* HCOOH(*aq*) (formic acid) and 0.200 *M* NaOH (titrant) at the listed volumes of added base: 0.00 mL, 15.0 mL, 25.0 mL, and 30.0 mL.';
  const weakAt = (volume, answer) => fillin(`${weak} Enter the pH at ${volume} mL of added base.`, answer, 'decimal-places:2 last-digit:1');
  assert.deepEqual(read('m68809', weakAt('25.0', '8.29')), ['fs-idm99459616#check', 'confirmed']);
  assert.deepEqual(read('m68809', weakAt('25.0', '3.92')), ['fs-idm99459616#check', 'key-differs']);
  // The coverage gate requires one fill-in per point.
  const four = [['0.00', '2.37'], ['15.0', '3.92'], ['25.0', '8.29'], ['30.0', '12.097']].map(([volume, answer]) => weakAt(volume, answer));
  assert.equal(covered('m68809', four, 'fs-idm99459616#check'), 'rendered');
  assert.equal(covered('m68809', four.slice(0, 3), 'fs-idm99459616#check'), 'missing', 'the 30.0 mL point has no item');
});

test('a key deviation may name its `key`: one point of four corrected, the others still held', { skip }, () => {
  const page = 'content/physical-sciences/chemistry/14-acid-base-equilibria/07-acid-base-titrations.md';
  const stem = 'Calculate the pH for the strong acid/strong base titration between 50.0 mL of 0.100 *M* HNO₃(*aq*) and 0.200 *M* NaOH (titrant) at the listed volumes of added base: 0.00 mL, 15.0 mL, 25.0 mL, and 40.0 mL.';
  const at = (volume, answer, form) => fillin(`${stem} Enter the pH at ${volume} mL of added base.`, answer, form);
  const markdown = (zero) => [at('0.00', zero, 'decimal-places:3 last-digit:0'), at('15.0', '1.5111', 'decimal-places:4 last-digit:0'),
    at('25.0', '7.00', 'decimal-places:2 last-digit:0'), at('40.0', '12.523', 'decimal-places:3 last-digit:1')].map(shortcode).join('\n');
  const failures = (md, scratch) => {
    // The case's own register: the live one without this page's filed
    // entries (14.7's own, filed December 1, 2026), plus the case's.
    const deviations = [...DISCLOSED_DEVIATIONS.filter((entry) => entry.page !== page), ...scratch];
    const state = gateState(root, deviations);
    judgeSectionPage(state, { localPath: page, book: 'chemistry' }, md, readFileSync(fileOf('m68809'), 'utf8'));
    return [...state.failures, ...staleDeviations(deviations, state.used, [page])].map((failure) => failure.detail);
  };
  const entry = (extra = {}) => ({ page, exercise: 'fs-idm49336656#check', kind: 'key', erratum: 0, reason: 'test', ...extra });
  assert.equal(failures(markdown('1.000'), []).length, 1, 'the 7.00 fails with no entry');
  assert.deepEqual(failures(markdown('1.000'), [entry({ key: '7.00' })]), []);
  assert.deepEqual(failures(markdown('12.523'), [entry()]), [], 'an entry with no key excuses every point of the unit — the swap too');
  const held = failures(markdown('12.523'), [entry({ key: '7.00' })]);
  assert.equal(held.length, 1, 'an entry that names its key leaves the swap refused');
  assert.match(held[0], /for the row "0\.00: 1\.000"/);
  const stale = failures(markdown('1.000'), [entry({ key: '7.00' }), { ...entry(), exercise: 'fs-idm99459616#check' }]);
  assert.equal(stale.length, 1);
  assert.match(stale[0], /drop the stale entry/);
});

test('the shapes tool reads a labelled pH, a percent ionization, and K a2 as numbers', () => {
  for (const text of ['pH = 2.41', 'pH 11.16', 'pH = 5.222', 'percent ionization = 1.3%', 'K a2 = 1.5 × 10^{−11}']) {
    const read = shapeOf(text);
    assert.equal(read.shape, 'number', text);
    assert.deepEqual(read.rows, ['number'], text);
  }
  assert.match(shapeOf('pH = 2.41').component, /decimal-places/);
  assert.doesNotMatch(shapeOf('percent ionization = 1.3%').component, /decimal-places/);
  const points = shapeOf('0.00 mL: 2.37; 15.0 mL: 3.92; 25.00 mL: 8.29; 30.0 mL: 12.097');
  assert.equal(points.quantities, 4);
  assert.match(points.component, /one fillin per listed point \(4\).*15\.0 mL/);
  assert.equal(shapeOf('The solution is acidic.').shape, 'words', 'a word stays a word');
});

test('14.3 printed 18: a ranking re-listed after its "acidity:" label is the part', { skip }, () => {
  assert.ok(relistedPart('acidity: HOCl, HOBr, HOI', 'Rank the compounds … and explain the order you assign: acidity: HOBr, HOCl, HOI. Type the symbols in the order you rank them, separated by <.'));
  assert.ok(!relistedPart('acidity: HOCl, HOBr, HOI', 'Rank …: acidity: HOBr, HOCl, HClO.'));
  const lead = 'Rank the compounds in the following group in order of increasing acidity, and explain the order you assign: acidity:';
  const ordering = (members, answer) => ({ type: 'textin', form: 'ordering', question: `${lead} ${members}. Type the symbols in the order you rank them, separated by <.`, answer });
  assert.deepEqual(read('m68805', ordering('HOBr, HOCl, HOI', 'HOI < HOBr < HOCl')), ['fs-idm83972448(c)', 'confirmed']);
  assert.deepEqual(read('m68805', ordering('HOBr, HOCl, HOI', 'HOCl < HOBr < HOI')), ['fs-idm83972448(c)', 'key-differs']);
  assert.deepEqual(read('m68805', ordering('HOClO, HOCl, HOClO₂, HOClO₃', 'HOCl < HOClO < HOClO₂ < HOClO₃')), ['fs-idm83972448(d)', 'confirmed']);
});

test('14.3 printed 18(e): an ordering with "<<" is that order, keyed with <', { skip }, () => {
  const question = 'Rank the compounds in the following group in order of increasing basicity, and explain the order you assign: basicity: NH₂⁻, HS⁻, HTe⁻, PH₂⁻. Type the symbols in the order you rank them, separated by <.';
  const ordering = (answer) => ({ type: 'textin', form: 'ordering', question, answer });
  assert.deepEqual(read('m68805', ordering('HTe⁻ < HS⁻ < PH₂⁻ < NH₂⁻')), ['fs-idm83972448(e)', 'confirmed']);
  assert.deepEqual(read('m68805', ordering('HS⁻ < HTe⁻ < PH₂⁻ < NH₂⁻')), ['fs-idm83972448(e)', 'key-differs']);
});

test('a molarity\'s M is no symbol of the formula after it', () => {
  assert.equal(plain('0.0784 M C 6 H 5 NH 2 , a weak base'), plain('0.0784 *M* C₆H₅NH₂, a weak base'));
  assert.equal(plain('Ca F 2'), 'caf 2', 'a run of symbols is still one formula');
});

test('14.3 printed 35(b): the C₆H₅NH₂ part is read, and each species held to its value', { skip }, () => {
  const lead = 'Calculate the concentration of all solute species in the following solution of an acid or base. Assume that the ionization of water can be neglected, and show that the change in the initial concentrations can be neglected.';
  assert.deepEqual(read('m68805', { type: 'selfcheck', question: `${lead} 0.0784 *M* C₆H₅NH₂, a weak base.`, model: 'Solving for x gives 5.81 × 10⁻⁶ M.', figures: [] })?.[0], 'fs-idp3008704(b)');
  const unit = unitsOf('m68805').find((entry) => entry.id === 'fs-idp3008704(a)');
  assert.deepEqual(speciesValues(unit.answer).map((entry) => [entry.formula, entry.numeral.printed]),
    [['H3O+', '1.6 × 10^{−5}'], ['ClO-', '1.6 × 10^{−5}'], ['HClO-', '0.0092'], ['OH-', '6.1 × 10^{−10}']], 'the source prints [HClO⁻], a typo');
  const part = (species, answer) => fillin(`${lead} 0.0092 *M* HClO, a weak acid. Enter the equilibrium concentration of ${species} in mol/L.`, answer, 'sig-figs:2 last-digit:1');
  assert.deepEqual(read('m68805', part('H₃O⁺', '1.6\\times10^{-5}')), ['fs-idp3008704(a)', 'confirmed']);
  assert.deepEqual(read('m68805', part('H₃O⁺', '6.1\\times10^{-10}')), ['fs-idp3008704(a)', 'key-differs']);
  assert.deepEqual(read('m68805', part('OH⁻', '1.6\\times10^{-5}')), ['fs-idp3008704(a)', 'key-differs']);
  // A self-check that prints each value covers the part (a power of ten in math read whole).
  assert.deepEqual(printedNumerals(texAsText('[OH⁻] = $5.8 \\times 10^{-6}$ *M*')).map((numeral) => numeral.printed), ['5.8 × 10^{−6}']);
});

test('14.5 printed 49: a value printed after its bracket with no "=" is that species\'', { skip }, () => {
  const stem = 'Calculate the concentration of each species present in a 0.010-*M* solution of phthalic acid, C₆H₄(CO₂H)₂. $\\ce{C6H4(CO2H)2(aq) + H2O(l) <=> H3O+(aq) + C6H4(CO2H)(CO2)-(aq)}$ $K_\\text{a}$ = $1.1 \\times 10^{-3}$; $\\ce{C6H4(CO2H)(CO2)-(aq) + H2O(l) <=> H3O+(aq) + C6H4(CO2)2^2-(aq)}$ $K_\\text{a}$ = $3.9 \\times 10^{-6}$.';
  const of = (species, answer) => fillin(`${stem} Enter the equilibrium concentration of ${species} in mol/L.`, answer, 'sig-figs:2 last-digit:0');
  assert.deepEqual(read('m68807', of('C₆H₄(CO₂H)₂', '7.2\\times10^{-3}')), ['fs-idm125378656', 'confirmed']);
  assert.deepEqual(read('m68807', of('C₆H₄(CO₂H)₂', '2.8\\times10^{-3}')), ['fs-idm125378656', 'key-differs']);
  assert.deepEqual(read('m68807', of('OH⁻', '3.6\\times10^{-12}')), ['fs-idm125378656', 'confirmed']);
  assert.deepEqual(read('m68807', of('OH⁻', '3.9\\times10^{-6}')), ['fs-idm125378656', 'key-differs']);
});

test('14.3 Example 7: a concentration beside a percent, each held to its own', { skip }, () => {
  const stem = 'Calculate the hydroxide ion concentration and the percent ionization of a 0.0325-*M* solution of ammonia, a weak base with a $K_\\text{b}$ of $1.76 \\times 10^{-5}$.';
  const id = 'fs-idp77193872#check';
  assert.deepEqual(read('m68805', fillin(`${stem} Enter the hydroxide ion concentration in mol/L.`, '7.56\\times10^{-4}', 'sig-figs:3 last-digit:0')), [id, 'confirmed']);
  assert.deepEqual(read('m68805', fillin(`${stem} Enter the hydroxide ion concentration in mol/L.`, '2.33', 'sig-figs:3 last-digit:0')), [id, 'key-differs']);
  assert.deepEqual(read('m68805', fillin(`${stem} Enter the percent ionization.`, '2.33', 'sig-figs:3 last-digit:0')), [id, 'confirmed']);
  assert.deepEqual(read('m68805', fillin(`${stem} Enter the percent ionization.`, '7.56\\times10^{-4}', 'sig-figs:3 last-digit:0')), [id, 'key-differs']);
});

test('14.6 printed 62: "37 g (0.27 mol)" under "Enter the mass in grams." is the 37', { skip }, () => {
  const stem = 'How much solid NaCH₃CO₂•3H₂O must be added to 0.300 L of a 0.50-*M* acetic acid solution to give a buffer with a pH of 5.00? (Hint: Assume a negligible change in volume as the solid is added.) Enter the mass in grams.';
  assert.deepEqual(read('m68808', fillin(stem, '37', 'sig-figs:2 last-digit:1')), ['fs-idm105355104', 'confirmed']);
  assert.deepEqual(read('m68808', fillin(stem, '0.27', 'sig-figs:2 last-digit:1')), ['fs-idm105355104', 'key-differs']);
});

test('14.3 printed 16: a choice closed by a semicolon before its reason', { skip }, () => {
  const pair = (members, options, answer) => choice(`Predict which compound in the following pair of compounds is more acidic and explain your reasoning: ${members}. Which is more acidic?`, options, answer);
  assert.deepEqual(read('m68805', pair('NH₃ or H₂O', ['NH₃', 'H₂O'], 'H₂O')), ['fs-idm117245456(b)', 'confirmed']);
  assert.deepEqual(read('m68805', pair('NH₃ or H₂O', ['NH₃', 'H₂O'], 'NH₃')), ['fs-idm117245456(b)', 'key-differs']);
  assert.deepEqual(read('m68805', pair('PH₃ or HI', ['PH₃', 'HI'], 'HI')), ['fs-idm117245456(c)', 'confirmed']);
  assert.deepEqual(read('m68805', pair('PH₃ or HI', ['PH₃', 'HI'], 'PH₃')), ['fs-idm117245456(c)', 'key-differs']);
});

test('14.3 printed 25: the direction a sentence of concentration changes shifts to', { skip }, () => {
  const part = (added, answer) => choice(`What is the effect on the concentrations of NO₂⁻, HNO₂, and OH⁻ when the following is added to a solution of KNO₂ in water: ${added}. In which direction will the system proceed to reach equilibrium?`, ['left', 'right', 'no shift'], answer);
  for (const [added, letter, right] of [['HCl', 'a', 'right'], ['HNO₂', 'b', 'left'], ['NaOH', 'c', 'left'], ['NaCl', 'd', 'no shift'], ['KNO₂', 'e', 'right']]) {
    assert.deepEqual(read('m68805', part(added, right)), [`fs-idp5155408(${letter})`, 'confirmed'], added);
    for (const wrong of ['left', 'right', 'no shift'].filter((option) => option !== right)) {
      assert.deepEqual(read('m68805', part(added, wrong)), [`fs-idp5155408(${letter})`, 'key-differs'], `${added} keyed ${wrong}`);
    }
  }
});

test('14.3 printed 8: the role labels after an equation are no part of it', { skip }, () => {
  assert.equal(answerEquations('Mg ( OH ) 2 ( s ) + 2HCl ( a q ) ⟶ Mg^{2+} ( a q ) + 2 Cl^{−} ( a q ) + 2H 2 O ( l ) BB BA CB CA').length, 1);
  const question = 'Gastric juice, the digestive fluid produced in the stomach, contains hydrochloric acid, HCl. Milk of Magnesia, a suspension of solid Mg(OH)₂ in an aqueous medium, is sometimes used to neutralize excess stomach acid. Write a complete balanced equation for the neutralization reaction, and identify the conjugate acid-base pairs. Enter the balanced equation.';
  const equation = (answer) => ({ type: 'textin', form: 'equation', question, answer });
  assert.deepEqual(read('m68805', equation('Mg(OH)₂(s) + 2HCl(aq) ⟶ Mg²⁺(aq) + 2Cl⁻(aq) + 2H₂O(l)')), ['fs-idm98070544', 'confirmed']);
  assert.deepEqual(read('m68805', equation('Mg(OH)₂(s) + 2HCl(aq) ⟶ MgCl₂(aq) + 2H₂O(l)')), ['fs-idm98070544', 'key-differs']);
});

test('14.3–14.7: numbers the shapes tool once read as words are confirmed as fill-ins', { skip }, () => {
  const cases = [
    ['m68805', 'White vinegar is a 5.0% by mass solution of acetic acid in water. If the density of white vinegar is 1.007 g/cm³, what is the pH? Enter the pH.', '2.41', '2.44', 'decimal-places:2 last-digit:1', 'fs-idp35201920'],
    ['m68805', 'Calculate the pH in a 0.010-*M* solution of caffeine, a weak base: $\\ce{C8H10N4O2(aq) + H2O(l) <=> C8H10N4O2H+(aq) + OH-(aq)}$ $K_\\text{b}$ = $2.5 \\times 10^{-4}$. Enter the pH.', '11.16', '11.61', 'decimal-places:2 last-digit:1', 'fs-idm114522688#check'],
    ['m68805', 'Only a small fraction of a weak acid ionizes in aqueous solution. What is the percent ionization of a 0.100-*M* solution of acetic acid, CH₃CO₂H? $\\ce{CH3CO2H(aq) + H2O(l) <=> H3O+(aq) + CH3CO2-(aq)}$ $K_\\text{a}$ = $1.8 \\times 10^{-5}$. Enter the percent ionization.', '1.3', '1.8', 'sig-figs:2 last-digit:0', 'fs-idm159829376#check'],
    ['m68807', 'The ion HTe⁻ is an amphiprotic species; it can act as either an acid or a base. What is $K_\\text{a}$ for the acid reaction of HTe⁻ with H₂O? Enter the value of $K_\\text{a}$.', '1.5\\times10^{-11}', '4.3\\times10^{-12}', 'sig-figs:2 last-digit:1', 'fs-idp153083664(a)'],
    ['m68808', 'What will be the pH of a buffer solution prepared from 0.20 mol NH₃, 0.40 mol NH₄NO₃, and just enough water to give 1.00 L of solution? Enter the pH.', '8.95', '8.59', 'decimal-places:2 last-digit:1', 'fs-idp11558384'],
    ['m68808', 'A buffer solution is prepared from equal volumes of 0.200 *M* acetic acid and 0.600 *M* sodium acetate. Use $1.80 \\times 10^{-5}$ as $K_\\text{a}$ for acetic acid. What is the pH of the solution? Enter the pH.', '5.222', '5.220', 'decimal-places:3 last-digit:1', 'fs-idm148474576(a)'],
    ['m68809', 'Calculate the pH at the following point in a titration of 40 mL (0.040 L) of 0.100 *M* barbituric acid ($K_\\text{a}$ = $9.8 \\times 10^{-5}$) with 0.100 *M* KOH: 39 mL of KOH solution added. Enter the pH.', '5.60', '8.35', 'decimal-places:2 last-digit:1', 'fs-idp255636208(c)'],
  ];
  for (const [module, question, right, wrong, form, id] of cases) {
    assert.deepEqual(read(module, fillin(question, right, form)), [id, 'confirmed'], `${id} keyed ${right}`);
    assert.deepEqual(read(module, fillin(question, wrong, form)), [id, 'key-differs'], `${id} keyed ${wrong}`);
  }
});

import { probeModule } from '../source/chemistry-gate-probe.mjs';

test('the gate probe reads chapter 14\'s new units clean: a label\'s digit is no key, the source\'s own question no closing', { skip }, () => {
  for (const id of ['m68805', 'm68806', 'm68807', 'm68808', 'm68809']) {
    assert.deepEqual(probeModule(readFileSync(fileOf(id), 'utf8')).findings.map((finding) => `${finding.unit}: ${finding.detail}`), [], id);
  }
  // The percent rule holds only the page's added closing: the source's own
  // question (which asks both) holds the item to neither.
  const stem = 'Calculate the hydroxide ion concentration and the percent ionization of a 0.0325-*M* solution of ammonia, a weak base with a $K_\\text{b}$ of $1.76 \\times 10^{-5}$.';
  assert.deepEqual(read('m68805', fillin(stem, '7.56\\times10^{-4}', '')), ['fs-idp77193872#check', 'confirmed']);
});

import { pageItems } from './verify-source-keys.mjs';

test('14.4: twins that restate to one stem — the body item is the Check Your Learning\'s, the Practice item the exercise\'s', { skip }, () => {
  const salt = (formula, answer) => choice(`Determine whether an aqueous solution of the following salt is acidic, basic, or neutral: ${formula}.`, ['acidic', 'basic', 'neutral'], answer);
  const body = ['K₂CO₃', 'CaCl₂', 'KH₂PO₄', '(NH₄)₂CO₃'].map((formula, at) => salt(formula, ['basic', 'neutral', 'acidic', 'basic'][at]));
  const practice = ['FeCl₃', 'K₂CO₃', 'NH₄Br', 'KClO₄'].map((formula, at) => salt(formula, ['acidic', 'basic', 'acidic', 'neutral'][at]));
  const markdown = `Body.\n\n${body.map(shortcode).join('\n')}\n## Practice\n\n${practice.map(shortcode).join('\n')}`;
  const items = pageItems(markdown).sort((a, b) => a.line - b.line);
  assert.deepEqual(items.map((item) => item.practice), [false, false, false, false, true, true, true, true]);
  const ids = items.map((item) => judgeKeyedUnit(item, unitsOf('m68806')).exercise.id);
  assert.equal(ids[0], 'fs-idm161229856#check(a)');
  assert.equal(ids[5], 'fs-idm161278480(b)');
  // Without a Practice heading (an item read alone) the twins still tie as before.
  assert.ok(['fs-idm161229856#check(a)', 'fs-idm161278480(b)'].includes(judgeKeyedUnit(salt('K₂CO₃', 'basic'), unitsOf('m68806')).exercise.id));
  const page = 'content/physical-sciences/chemistry/14-acid-base-equilibria/04-hydrolysis-of-salts.md';
  const state = gateState(root, DISCLOSED_DEVIATIONS.filter((entry) => entry.page !== page));
  judgeSectionPage(state, { localPath: page, book: 'chemistry' }, markdown, readFileSync(fileOf('m68806'), 'utf8'));
  assert.deepEqual(state.failures.map((failure) => failure.detail), [], 'no part of printed 41 reads as standing alone');
});

// Rulings of December 1, 2026 (the parent's list): what the gates were taught for them.
test('14.3 printed 8: the role label row is read by column, and the role choices held (14.1\'s form)', { skip }, () => {
  const unit = unitsOf('m68805').find((entry) => entry.id === 'fs-idm98070544');
  assert.match(unit.answer, /; roles: Mg \( OH \) 2 \(BB\), HCl \(BA\), Cl\^\{−\} \(CB\), H 2 O \(CA\)$/);
  const lead = 'Gastric juice, the digestive fluid produced in the stomach, contains hydrochloric acid, HCl. Milk of Magnesia, a suspension of solid Mg(OH)₂ in an aqueous medium, is sometimes used to neutralize excess stomach acid. Write a complete balanced equation for the neutralization reaction, and identify the conjugate acid-base pairs. In $\\ce{Mg(OH)2(s) + 2HCl(aq) -> Mg^2+(aq) + 2Cl-(aq) + 2H2O(l)}$,';
  const acid = (answer) => choice(`${lead} which reactant is the Brønsted-Lowry acid?`, ['Mg(OH)₂', 'HCl'], answer);
  const base = (answer) => choice(`${lead} which product is its conjugate base?`, ['Mg²⁺', 'Cl⁻', 'H₂O'], answer);
  assert.deepEqual(read('m68805', acid('HCl')), ['fs-idm98070544', 'confirmed']);
  assert.deepEqual(read('m68805', acid('Mg(OH)₂')), ['fs-idm98070544', 'key-differs']);
  assert.deepEqual(read('m68805', base('Cl⁻')), ['fs-idm98070544', 'confirmed']);
  for (const wrong of ['Mg²⁺', 'H₂O']) assert.deepEqual(read('m68805', base(wrong)), ['fs-idm98070544', 'key-differs'], wrong);
});

test('14.3 printed 23: a lone echoed letter under "Which of the following …?" with no extreme names parts', { skip }, () => {
  for (const label of ['a', 'b', 'c']) assert.ok(unitsOf('m68805').some((unit) => unit.id === `fs-idm4769600(${label})`), label);
  const part = (addition, answer) => choice(`Will the following increase the percent of NH₃ that is converted to the ammonium ion in water? ${addition}.`, ['yes', 'no'], answer);
  for (const [addition, letter, right, wrong] of [['Addition of NaOH', 'a', 'no', 'yes'], ['Addition of HCl', 'b', 'yes', 'no'], ['Addition of NH₄Cl', 'c', 'no', 'yes']]) {
    assert.deepEqual(read('m68805', part(addition, right)), [`fs-idm4769600(${letter})`, 'confirmed'], addition);
    assert.deepEqual(read('m68805', part(addition, wrong)), [`fs-idm4769600(${letter})`, 'key-differs'], `${addition} keyed ${wrong}`);
  }
  // An echoed letter under any other lead-in is still one choice (10.5: "Substance A is likely a(n): …").
  const xml105 = readFileSync(fileOf('m68770'), 'utf8');
  assert.ok(keyedUnits(xml105).some((unit) => unit.choices && /likely a\(n\)/.test(unit.lead)), '10.5\'s echoed choice stays a closed set');
});

test('14.3 printed 35(a): a species the answer prints no value for is refused (the [HClO⁻] typo, held by a filed key entry)', { skip }, () => {
  const lead = 'Calculate the concentration of all solute species in the following solution of an acid or base. Assume that the ionization of water can be neglected, and show that the change in the initial concentrations can be neglected. 0.0092 *M* HClO, a weak acid.';
  assert.deepEqual(read('m68805', fillin(`${lead} Enter the equilibrium concentration of HClO in mol/L.`, '0.0092', 'sig-figs:2 last-digit:0')), ['fs-idp3008704(a)', 'key-differs']);
  assert.deepEqual(read('m68805', fillin(`${lead} Enter the equilibrium concentration of HClO in mol/L.`, '6.1\\times10^{-10}', 'sig-figs:2 last-digit:1')), ['fs-idp3008704(a)', 'key-differs']);
  assert.deepEqual(read('m68805', fillin(`${lead} Enter the equilibrium concentration of OH⁻ in mol/L.`, '6.1\\times10^{-10}', 'sig-figs:2 last-digit:1')), ['fs-idp3008704(a)', 'confirmed']);
});

import { listMembers } from '../lib/keyed-units.mjs';

test('14.5 printed 72: a list of bracketed concentrations before "? No calculations …", one yes/no per member', { skip }, () => {
  const unit = unitsOf('m68807').find((entry) => entry.id === 'fs-idp94973072');
  assert.equal(listMembers(unit.stem).length, 5, 'the list ends at its question mark; brackets are no words');
  const stem = 'Which of the following concentrations would be practically equal in a calculation of the equilibrium concentrations in a 0.134-*M* solution of H₂CO₃, a diprotic acid: [H₃O⁺], [OH⁻], [H₂CO₃], [HCO₃⁻], [CO₃²⁻]? No calculations are needed to answer this question. Is the following concentration one of them?';
  for (const [member, right] of [['[H₃O⁺]', 'yes'], ['[OH⁻]', 'no'], ['[H₂CO₃]', 'no'], ['[HCO₃⁻]', 'yes'], ['[CO₃²⁻]', 'no']]) {
    const item = (answer) => choice(`${stem} ${member}`, ['yes', 'no'], answer);
    assert.deepEqual(read('m68807', item(right)), ['fs-idp94973072', 'confirmed'], member);
    assert.deepEqual(read('m68807', item(right === 'yes' ? 'no' : 'yes')), ['fs-idp94973072', 'key-differs'], `${member} flipped`);
  }
});

test('14.5 Example 1 Check Your Learning: a species the stem gives and does not ask is no required part', { skip }, () => {
  const stem = 'The concentration of H₂S in a saturated aqueous solution at room temperature is approximately 0.1 *M*. Calculate [H₃O⁺], [HS⁻], and [S²⁻] in the solution: $\\ce{H2S(aq) + H2O(l) <=> H3O+(aq) + HS-(aq)}$ $K_\\text{a1}$ = $8.9 \\times 10^{-8}$; $\\ce{HS-(aq) + H2O(l) <=> H3O+(aq) + S^2-(aq)}$ $K_\\text{a2}$ = $1.0 \\times 10^{-19}$.';
  const of = (species, answer, form) => fillin(`${stem} Enter the equilibrium concentration of ${species} in mol/L.`, answer, form);
  const three = [of('H₃O⁺', '9\\times10^{-5}', 'sig-figs:1 last-digit:0'), of('HS⁻', '9\\times10^{-5}', 'sig-figs:1 last-digit:0'), of('S²⁻', '1.0\\times10^{-19}', 'sig-figs:2 last-digit:0')];
  assert.equal(covered('m68807', three, 'fs-idp1592608#check'), 'rendered', '[H₂S] is given (0.1 M) and not asked');
  assert.equal(covered('m68807', three.slice(0, 2), 'fs-idp1592608#check'), 'missing', 'an asked species still owes its item');
  // A species the stem gives but ALSO asks stays owed: 13.4's NH₃ (0.25 M given, its equilibrium concentration asked) is not this reading.
  const xml134 = readFileSync(fileOf('m68801'), 'utf8');
  const nh3 = 'What are the equilibrium concentrations in a 0.25 *M* NH₃ solution? $\\ce{NH3(aq) + H2O(l) <=> NH4+(aq) + OH-(aq)}$ $K_c$ = $1.8 \\times 10^{-5}$.';
  const two = [['OH⁻', '2.1\\times10^{-3}'], ['NH₄⁺', '2.1\\times10^{-3}']].map(([species, answer]) => fillin(`${nh3} Enter the equilibrium concentration of ${species} in mol/L.`, answer, 'sig-figs:2 last-digit:0'));
  const status = coverage(two.map(shortcode).join('\n'), sourceExercises(xml134), { keyedOnly: true }).find((entry) => entry.id === 'fs-idm94442464#check')?.status;
  assert.equal(status, 'missing', 'NH₃ (its stem asks the equilibrium concentrations in its first sentence) is still owed');
});
