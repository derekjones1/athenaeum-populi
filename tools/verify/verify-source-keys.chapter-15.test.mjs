// Chemistry 2e Sections 15.1 (m68811) and 15.2 (m68813), read by both source
// gates against the pinned CNXML: the gate pass before the wave (December 1,
// 2026). Each item is built as the page will carry it — the source's stem,
// its appendix link, the closing sentence — and its right key is confirmed
// and a wrong one refused (a sibling's, the stem's own, the other option);
// each piece the coverage gate must require is dropped once and the unit
// read missing.
// Skipped where the bundle is not checked out (CI fetches it).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DISCLOSED_DEVIATIONS, answerEquations, judgeKeyedUnit, judgedVerdict, keylessDeviations, pageItems, sourceMassActions, speciesValues } from './verify-source-keys.mjs';
import { coverage, sourceExercises } from './verify-source-coverage.mjs';
import { askedSpecies, effectColumns, iceRow, keyedUnits, sequentialParts, speciesClauses } from '../lib/keyed-units.mjs';
import { probeModule } from '../source/chemistry-gate-probe.mjs';
import { shapeOf } from '../source/chemistry-shapes.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const moduleFile = (id) => path.join(root, 'sources/openstax/osbooks-chemistry-bundle/modules', id, 'index.cnxml');
const skip = !existsSync(moduleFile('m68811')) || !existsSync(moduleFile('m68813'));
const xml = skip ? {} : { 15.1: readFileSync(moduleFile('m68811'), 'utf8'), 15.2: readFileSync(moduleFile('m68813'), 'utf8') };
const units = skip ? {} : { 15.1: keyedUnits(xml[15.1]), 15.2: keyedUnits(xml[15.2]) };
const read = (section, item) => {
  const verdict = judgeKeyedUnit(item, units[section]);
  return verdict ? [verdict.exercise.id, verdict.status] : null;
};
/** The item confirmed as `id`, and each wrong key refused as the same unit. */
const held = (section, item, wrongs, id, wrongStatus = 'key-differs') => {
  assert.deepEqual(read(section, item), [id, 'confirmed'], `${String(item.question).slice(-70)} keyed ${item.answer}`);
  for (const wrong of wrongs) assert.deepEqual(read(section, { ...item, answer: wrong }), [id, wrongStatus], `${String(item.question).slice(-70)} keyed ${wrong}`);
};
const fillin = (question, answer, form = '') => ({ type: 'fillin', question, answer, form });
const textin = (question, answer, form = '') => ({ type: 'textin', question, answer, form });
const choice = (question, options, answer) => ({ type: 'multiplechoice', question, options, answer });
const YES_NO = ['yes', 'no'];
const J = '[Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/)';
const quoted = (text) => String(text).replace(/"/g, '\\"');
/** An item as page markup (a selfcheck's `model` may hold a figure). */
const markup = (item) => {
  if (item.type === 'selfcheck') return `{{< selfcheck question="${quoted(item.question)}" hint="h" >}}\n${item.model}\n{{< /selfcheck >}}\n`;
  if (item.type === 'multiplechoice') return `{{< multiplechoice question="${quoted(item.question)}" answer="${quoted(item.answer)}" hint="h" >}}\n${item.options.join('\n')}\n{{< /multiplechoice >}}\n`;
  return `{{< ${item.type} question="${quoted(item.question)}" answer="${quoted(item.answer)}"${item.form ? ` answerForm="${item.form}"` : ''} hint="h" >}}\n`;
};
const covered = (section, items, id) => coverage(items.map(markup).join('\n'), sourceExercises(xml[section]), { keyedOnly: true }).find((entry) => entry.id === id)?.status;
/** Every item together renders the unit; without any one of them it is missing. */
const required = (section, items, id) => {
  assert.equal(covered(section, items, id), 'rendered', `${id} with every item`);
  items.forEach((item, at) => assert.equal(covered(section, items.filter((_, other) => other !== at), id), 'missing', `${id} without ${item.type} ${String(item.question).slice(-50)}`));
};

test('15.1 printed 1: the ICE rows — a plain arrow, an answer that reprints the part, a charge printed apart', { skip }, () => {
  const [a, , , d, e] = ['a', 'b', 'c', 'd', 'e'].map((label) => units[15.1].find((unit) => unit.id === `fs-idp13536336(${label})`));
  assert.deepEqual(iceRow(a.partText, a.answer).map((column) => [column.species, column.given, column.change]), [['ag+', true, 1], ['i-', false, 1]]);
  assert.deepEqual(iceRow(d.partText, d.answer).map((column) => column.change), [1, 2 / 3], 'the source underlines the given x, not the answered (2/3)x');
  assert.deepEqual(iceRow(e.partText, e.answer).map((column) => [column.species, column.given, column.change]), [['ca2+', false, 5], ['po43-', false, 3], ['oh-', true, 1]]);
  const lead = 'Complete the changes in concentrations for each of the following reactions:';
  const ice = (reaction, given, entry, asked) => `${lead} $\\ce{${reaction}}$. The change for ${given} is $${entry}$. Enter the change for ${asked} in terms of $x$.`;
  held(15.1, fillin(ice('AgI(s) -> Ag+(aq) + I-(aq)', 'Ag⁺', 'x', 'I⁻'), 'x'), ['2x', '-x'], 'fs-idp13536336(a)');
  held(15.1, fillin(ice('Mg3(PO4)2(s) -> 3Mg^2+(aq) + 2PO4^3-(aq)', 'Mg²⁺', 'x', 'PO₄³⁻'), '\\frac{2}{3}x'), ['x', '\\frac{3}{2}x'], 'fs-idp13536336(d)');
  // The equilibrium arrow the answer prints reads as well.
  held(15.1, fillin(ice('Mg(OH)2(s) <=> Mg^2+(aq) + 2OH-(aq)', 'Mg²⁺', 'x', 'OH⁻'), '2x'), ['x'], 'fs-idp13536336(c)');
  const reaction = 'Ca5(PO4)3OH(s) -> 5Ca^2+(aq) + 3PO4^3-(aq) + OH-(aq)';
  const both = [fillin(ice(reaction, 'OH⁻', 'x', 'Ca²⁺'), '5x'), fillin(ice(reaction, 'OH⁻', 'x', 'PO₄³⁻'), '3x')];
  held(15.1, both[0], ['3x', 'x'], 'fs-idp13536336(e)');
  held(15.1, both[1], ['5x'], 'fs-idp13536336(e)');
  required(15.1, both, 'fs-idp13536336(e)');
});

test('15.1 printed 9 and Example 1: the dissolution equation and its K_sp expression, two text-ins, both required', { skip }, () => {
  assert.deepEqual(answerEquations('LaF 3 ( s ) ⇌ La^{3+} ( a q ) + 3F^{−} ( a q ) K sp = [ La^{3+} ] [ F^{−} ]^{3}').map((entry) => entry.canon), ['1LaF3 <=> 1La^3+ + 3F^-']);
  assert.deepEqual(sourceMassActions('BaSO 4 ( s ) ⇌ Ba^{2+} ( a q ) + SO 4^{2−} ( a q ) K sp = [ Ba^{2+} ] [ SO 4^{2}^{−} ]').map((entry) => entry.canon), ['K:sp^1 = [Ba^2+]^1 [SO4^2-]^1'], 'a charge set as two superscripts');
  assert.equal(sequentialParts('( a ) X ( s ) ⇌ Y ; ( b ) Z', { answer: true }).parts.length, 2, 'a spaced label after a semicolon');
  const fourOne = sequentialParts('(a) V; (b) W; (c) X; (d) Y; (e) Z; (f) Cr 2 O 3 ( s ) + N 2 ( g ) + 4 H 2 O ( g ); (g) P 4 ( s ) + 6 Cl 2 ( g ) ⟶ 4 PCl 3 ( l )', { answer: true });
  assert.match(fourOne.parts[5].text, /4 H 2 O \( g \);?$/, 'a state "( g )" is no label (4.1\'s printed answer)');
  assert.match(fourOne.parts[6].text, /^P 4/);
  const nine = 'Write the ionic equation for the dissolution and the *K*<sub>sp</sub> expression for each of the following slightly soluble ionic compounds: LaF₃.';
  const pair = [textin(`${nine} Enter the ionic equation for the dissolution.`, 'LaF₃(s) ⇌ La³⁺(aq) + 3F⁻(aq)', 'equation'), textin(`${nine} Enter the *K*<sub>sp</sub> expression.`, 'Ksp = [La³⁺][F⁻]³', 'mass-action')];
  held(15.1, pair[0], ['LaF₃(s) ⇌ La³⁺(aq) + F⁻(aq)'], 'fs-idp13118608(a)');
  held(15.1, pair[1], ['Ksp = [La³⁺][F⁻]'], 'fs-idp13118608(a)');
  required(15.1, pair, 'fs-idp13118608(a)');
  const one = 'Write the dissolution equation and the solubility product for each of the following slightly soluble compounds: BaSO₄.';
  held(15.1, textin(`${one} Enter the dissolution equation.`, 'BaSO₄(s) ⇌ Ba²⁺(aq) + SO₄²⁻(aq)', 'equation'), ['Ag₂SO₄(s) ⇌ 2Ag⁺(aq) + SO₄²⁻(aq)'], 'fs-idm38560#check(a)');
  held(15.1, textin(`${one} Enter the solubility product expression.`, 'Ksp = [Ba²⁺][SO₄²⁻]', 'mass-action'), ['Ksp = [Ag⁺]²[SO₄²⁻]'], 'fs-idm38560#check(a)');
  // Printed 57: the equation, the expression, and the mass, each required.
  const milk = 'How many grams of Milk of Magnesia, Mg(OH)₂(*s*) (58.3 g/mol), would be soluble in 200 mL of water. *K*<sub>sp</sub> = $7.1 \\times 10^{-12}$. Include the ionic reaction and the expression for *K*<sub>sp</sub> in your answer. (*K*<sub>w</sub> = $1 \\times 10^{-14}$ = [H₃O⁺][OH⁻])';
  const three = [textin(`${milk} Enter the ionic reaction.`, 'Mg(OH)₂(s) ⇌ Mg²⁺(aq) + 2OH⁻(aq)', 'equation'), textin(`${milk} Enter the expression for *K*<sub>sp</sub>.`, 'Ksp = [Mg²⁺][OH⁻]²', 'mass-action'), fillin(`${milk} Enter the mass in grams.`, '1.23\\times10^{-3}', 'sig-figs:3 last-digit:1')];
  held(15.1, three[2], ['7.1\\times10^{-12}'], 'fs-idp2904912');
  required(15.1, three, 'fs-idp2904912');
});

test('15.1 printed 11: a number straight after its label is that part\'s alone', { skip }, () => {
  const stem = 'Solubilities for the following compounds are provided in grams per 100 mL of water. Because these compounds are only slightly soluble, assume that the volume does not change on dissolution and calculate the solubility product for each.';
  held(15.1, fillin(`${stem} BaSeO₄, 0.0118 g/100 mL. Enter the solubility product.`, '1.77\\times10^{-7}', 'sig-figs:3 last-digit:1'), ['1.6\\times10^{-6}'], 'fs-idp13270928(a)');
  held(15.1, fillin(`${stem} Ba(BrO₃)₂·H₂O, 0.30 g/100 mL. Enter the solubility product.`, '1.6\\times10^{-6}', 'sig-figs:2 last-digit:1'), ['1.8\\times10^{-7}'], 'fs-idp13270928(b)');
});

test('15.1 printed 59: two questions over one closed set, each choice held to its own part, both required', { skip }, () => {
  const unit = units[15.1].find((entry) => entry.id === 'fs-idp2976256');
  assert.deepEqual(unit.asked, [{ word: 'first', label: 'e' }, { word: 'last', label: 'a' }]);
  const lead = 'The carbonate ion concentration is gradually increased in a solution containing equal concentrations of the divalent cations of magnesium, calcium, strontium, barium, and manganese. Which of the following carbonates will precipitate first? Which will precipitate last? Explain.';
  const options = ['MgCO₃·3H₂O, $K_\\text{sp} = 1 \\times 10^{-5}$', 'CaCO₃, $K_\\text{sp} = 8.7 \\times 10^{-9}$', 'SrCO₃, $K_\\text{sp} = 7 \\times 10^{-10}$', 'BaCO₃, $K_\\text{sp} = 1.6 \\times 10^{-9}$', 'MnCO₃, $K_\\text{sp} = 8.8 \\times 10^{-11}$'];
  const first = choice(`${lead} Which carbonate will precipitate first?`, options, options[4]);
  const last = choice(`${lead} Which carbonate will precipitate last?`, options, options[0]);
  held(15.1, first, [options[0], options[1]], 'fs-idp2976256');
  held(15.1, last, [options[4]], 'fs-idp2976256');
  assert.equal(read(15.1, choice(`${lead} Which carbonate is it?`, options, options[4]))[1], 'key-differs', 'a closing that names neither question');
  required(15.1, [first, last], 'fs-idp2976256');
});

test('15.1 printed 15, 17, 23: a value per species — the value first, a check after, a judgment before — each held to its own', { skip }, () => {
  const values = (answer) => speciesValues(answer).map((entry) => `${entry.formula} ${entry.numeral.printed.trim()}`);
  assert.deepEqual(values('6.4 × 10^{−9} M = [Ag^{+} ], [Cl^{−} ] = 0.025 M . Check: ( 6.4 × 10^{−9} M )/( 0.025 M ) × 100% = 2.6 × 10^{−5} % , an insignificant change'), ['Ag+ 6.4 × 10^{−9}', 'Cl- 0.025']);
  assert.deepEqual(values('The change in initial concentration of common ion may be neglected. [Ba^{2+} ] = 2.4 × 10^{–4} M [F^{–} ] = 0.313 M'), ['Ba2+ 2.4 × 10^{–4}', 'F- 0.313']);
  const fifteen = `Assuming that no equilibria other than dissolution are involved, calculate the concentration of all solute species in each of the following solutions of salts in contact with a solution containing a common ion. Show that changes in the initial concentrations of the common ions can be neglected. AgCl(*s*) in 0.025 *M* NaCl. (Solubility products are in ${J}.)`;
  held(15.1, fillin(`${fifteen} Enter the equilibrium concentration of Ag⁺ in mol/L.`, '6.4\\times10^{-9}', 'sig-figs:2 last-digit:1'), ['0.025'], 'fs-idp14208112(a)');
  held(15.1, fillin(`${fifteen} Enter the equilibrium concentration of Cl⁻ in mol/L.`, '0.025', 'sig-figs:2 last-digit:0'), ['6.4\\times10^{-9}'], 'fs-idp14208112(a)');
  const seventeen = (part) => `Assuming that no equilibria other than dissolution are involved, calculate the concentration of all solute species in each of the following solutions of salts in contact with a solution containing a common ion. State whether or not it is appropriate to neglect the changes in the initial concentrations of the common ions. ${part} (Solubility products are in ${J}.)`;
  const neglect = 'Is it appropriate to neglect the change in the initial concentration of the common ion?';
  const tl = seventeen('TlCl(*s*) in 0.025 *M* TlNO₃.');
  held(15.1, choice(`${tl} ${neglect}`, YES_NO, 'no'), ['yes'], 'fs-idp14499248(a)');
  held(15.1, fillin(`${tl} Enter the equilibrium concentration of Cl⁻ in mol/L.`, '0.0056', 'sig-figs:2 last-digit:1'), ['0.031'], 'fs-idp14499248(a)');
  // The source prints "[Ti⁺]" for Tl⁺: the right label reads key-differs until its deviation is filed.
  assert.deepEqual(read(15.1, fillin(`${tl} Enter the equilibrium concentration of Tl⁺ in mol/L.`, '0.031', 'sig-figs:2 last-digit:1')), ['fs-idp14499248(a)', 'key-differs']);
  const ba = seventeen('BaF₂(*s*) in 0.313 *M* KF.');
  const baItems = [choice(`${ba} ${neglect}`, YES_NO, 'yes'), fillin(`${ba} Enter the equilibrium concentration of Ba²⁺ in mol/L.`, '2.4\\times10^{-4}', 'sig-figs:2 last-digit:1'), fillin(`${ba} Enter the equilibrium concentration of F⁻ in mol/L.`, '0.313', 'sig-figs:3 last-digit:0')];
  held(15.1, baItems[0], ['no'], 'fs-idp14499248(b)');
  required(15.1, baItems, 'fs-idp14499248(b)');
  // The corrected label is carried by its number (the coverage gate reads no deviation).
  assert.equal(covered(15.1, [choice(`${tl} ${neglect}`, YES_NO, 'no'), fillin(`${tl} Enter the equilibrium concentration of Tl⁺ in mol/L.`, '0.031'), fillin(`${tl} Enter the equilibrium concentration of Cl⁻ in mol/L.`, '0.0056')], 'fs-idp14499248(a)'), 'rendered');
  // Printed 23: the stem asks SO₄²⁻ alone; Ca²⁺, printed beside it, is not owed. The judgment is.
  const gyp = `Public Health Service standards for drinking water set a maximum of 250 mg/L ($2.60 \\times 10^{-3}$ *M*) of SO₄²⁻ because of its cathartic action (it is a laxative). Does natural water that is saturated with CaSO₄ (“gyp” water) as a result or passing through soil containing gypsum, CaSO₄·2H₂O, meet these standards? What is the concentration of SO₄²⁻ in such water? (Solubility products are in ${J}.)`;
  const gypItems = [fillin(`${gyp} Enter the concentration of SO₄²⁻ in mol/L.`, '7.8\\times10^{-3}', 'sig-figs:2 last-digit:1'), choice(gyp.replace(/ What is the concentration[^?]*\?/, '').replace(/ \(Solubility.*$/, ''), YES_NO, 'no')];
  held(15.1, gypItems[1], ['yes'], 'fs-idp14846704');
  required(15.1, gypItems, 'fs-idp14846704');
  // Printed 53(b): "the concentration of iodate ions" — [Cu²⁺] is printed on the way.
  const iodate = 'Perform the following calculations involving concentrations of iodate ions: Find the concentration of iodate ions in a saturated solution of Cu(IO₃)₂ (*K*<sub>sp</sub> = $7.4 \\times 10^{-8}$). Enter the concentration of IO₃⁻ in mol/L.';
  held(15.1, fillin(iodate, '5.3\\times10^{-3}', 'sig-figs:2 last-digit:1'), ['2.6\\times10^{-3}'], 'fs-idp2814128(b)');
  assert.equal(covered(15.1, [fillin(iodate, '5.3\\times10^{-3}')], 'fs-idp2814128(b)'), 'rendered');
});

test('15.1 printed 31: does / does not precipitate, yes or no per part', { skip }, () => {
  assert.equal(judgedVerdict('Does the following compound precipitate?', 'CaCO _3 does precipitate.').verdict, 'yes');
  assert.equal(judgedVerdict('Does the following compound precipitate?', 'The compound does not precipitate.').verdict, 'no');
  assert.equal(judgedVerdict('Will a precipitate form?', 'If this value is larger than K _sp , precipitation will occur. … This value is smaller than K _sp , so no precipitation will occur.'), null, 'clauses that disagree');
  const lead = `Which of the following compounds precipitates from a solution that has the concentrations indicated? (See ${J} for *K*<sub>sp</sub> values.) Does the following compound precipitate?`;
  held(15.1, choice(`${lead} CaCO₃: [Ca²⁺] = 0.003 *M*, [CO₃²⁻] = 0.003 *M*`, YES_NO, 'yes'), ['no'], 'fs-idp1466960(a)');
  held(15.1, choice(`${lead} Co(OH)₂: [Co²⁺] = 0.01 *M*, [OH⁻] = $1 \\times 10^{-7}$ *M*`, YES_NO, 'no'), ['yes'], 'fs-idp1466960(b)');
  held(15.1, choice(`${lead} Pb₃(PO₄)₂: [Pb²⁺] = 0.01 *M*, [PO₄³⁻] = $1 \\times 10^{-13}$ *M*`, YES_NO, 'yes'), ['no'], 'fs-idp1466960(d)');
});

test('15.1 printed 45: the reagent after the ions it separates is the key, and the stem\'s own ions are not', { skip }, () => {
  const lead = `What reagent might be used to separate the ions in each of the following mixtures, which are 0.1 *M* with respect to each ion? In some cases it may be necessary to control the pH. (Hint: Consider the *K*<sub>sp</sub> values given in ${J}.)`;
  held(15.1, textin(`${lead} Hg₂²⁺ and Cu²⁺. Enter the formula of the ion to add.`, 'SO₄²⁻', 'formula'), ['Hg₂²⁺', 'Cu²⁺', 'Ba²⁺'], 'fs-idp1955712(a)');
  const zinc = [textin(`${lead} Zn²⁺ and Sr²⁺. Enter the formula of the ion to add.`, 'OH⁻', 'formula'), fillin(`${lead} Zn²⁺ and Sr²⁺. Enter the concentration of OH⁻ to reach, in mol/L.`, '0.050', 'sig-figs:2 last-digit:0')];
  held(15.1, zinc[0], ['Zn²⁺', 'S²⁻'], 'fs-idp1955712(d)');
  held(15.1, zinc[1], ['0.1'], 'fs-idp1955712(d)');
  assert.equal(covered(15.1, [zinc[1]], 'fs-idp1955712(d)'), 'missing', 'the reagent is required');
  assert.equal(shapeOf('Hg 2^{2+} and Cu^{2+} : Add SO 4^{2−} .', lead).flag, undefined);
});

test('15.1 Examples 7, 8, 11, 12: Q and its yes or no; a concentration and the precipitate; the effect on each quantity', { skip }, () => {
  const seven = `Predict whether CaHPO₄ will precipitate from a solution with [Ca²⁺] = 0.0001 *M* and [HPO₄²⁻] = 0.001 *M*. (Solubility products are in ${J}.)`;
  const sevenItems = [fillin(`${seven} Enter the reaction quotient *Q*.`, '1\\times10^{-7}', 'sig-figs:1 last-digit:0'), choice(`${seven} Will CaHPO₄ precipitate?`, YES_NO, 'no')];
  held(15.1, sevenItems[0], ['7\\times10^{-7}'], 'fs-idp69099520#check');
  held(15.1, sevenItems[1], ['yes'], 'fs-idp69099520#check');
  required(15.1, sevenItems, 'fs-idp69099520#check');
  const eight = `Will KClO₄ precipitate when 20 mL of a 0.050-*M* solution of K⁺ is added to 80 mL of a 0.50-*M* solution of ClO₄⁻? (Hint: Use the dilution equation to calculate the concentrations of potassium and perchlorate ions in the mixture.) (Solubility products are in ${J}.)`;
  const eightItems = [fillin(`${eight} Enter the reaction quotient *Q*.`, '4.0\\times10^{-3}', 'sig-figs:2 last-digit:1'), choice(eight, YES_NO, 'no')];
  held(15.1, eightItems[0], ['1.05\\times10^{-2}'], 'fs-idp11872704#check', 'key-differs');
  required(15.1, eightItems, 'fs-idp11872704#check');
  const eleven = `If silver nitrate solution is added to a solution which is 0.050 *M* in both Cl⁻ and Br⁻ ions, at what [Ag⁺] would precipitation begin, and what would be the formula of the precipitate? (Solubility products are in ${J}.)`;
  const elevenItems = [fillin(`${eleven} Enter the concentration of Ag⁺ in mol/L.`, '1.0\\times10^{-11}', 'sig-figs:2 last-digit:1'), textin(`${eleven} Enter the formula of the precipitate.`, 'AgBr', 'formula')];
  held(15.1, elevenItems[1], ['AgCl', 'Ag⁺'], 'fs-idp1242128#check');
  required(15.1, elevenItems, 'fs-idp1242128#check');
  assert.deepEqual(speciesClauses('mass of NiCO _3 ( s ) increases, [Ni^{2+} ] increases, [ CO 3^{2−} ] decreases').map((clause) => `${clause.species} ${clause.said}`), ['mass:nico3 increases', 'ni2+ increases', 'co32- decreases']);
  const twelve = (added, asked) => `What is the effect on the amount of solid NiCO₃ and the concentrations of Ni²⁺ and CO₃²⁻ when each of the following are added to a saturated solution of NiCO₃: ${added}. What is the effect on ${asked}?`;
  const effects = ['increases', 'decreases', 'no effect'];
  const quantities = ['the amount of solid NiCO₃', 'the concentration of Ni²⁺', 'the concentration of CO₃²⁻'];
  const keys = { 'Ni(NO₃)₂': ['increases', 'increases', 'decreases'], 'KClO₄': ['no effect', 'no effect', 'no effect'], 'NiCO₃': ['increases', 'no effect', 'no effect'], 'K₂CO₃': ['increases', 'decreases', 'increases'] };
  Object.entries(keys).forEach(([added, said], part) => quantities.forEach((asked, at) => {
    held(15.1, choice(twelve(added, asked), effects, said[at]), effects.filter((effect) => effect !== said[at]), `fs-idp11083040#check(${'abcd'[part]})`);
  }));
  required(15.1, quantities.map((asked, at) => choice(twelve('K₂CO₃', asked), effects, keys['K₂CO₃'][at])), 'fs-idp11083040#check(d)');
});

test('15.2: printed 76 and 78 owe their drawings; 82 is two equations and its BF₄ is the source\'s; 84(c) a label and a yes or no', { skip }, () => {
  const lewis = 'Write the Lewis structures of the reactants and product of each of the following equations, and identify the Lewis acid and the Lewis base in each: $\\ce{CO2 + OH- -> HCO3-}$';
  const drawing = { type: 'selfcheck', question: lewis, model: '{{< mediafigure src="chemistry/CNX_Chem_15_02_Answer18a_img" kind="diagram" alt="Lewis structures." >}}\n{{< /mediafigure >}}\n\nCO₂, the Lewis acid, takes an electron pair from OH⁻, the Lewis base.' };
  const acid = choice(`${lewis}. Which reactant is the Lewis acid?`, ['CO₂', 'OH⁻'], 'CO₂');
  assert.deepEqual(read(15.2, pageItems(markup(drawing))[0]), ['fs-idm105219776(a)', 'confirmed']);
  assert.equal(read(15.2, acid)[1], 'prose-key', 'an image\'s label is no reading');
  assert.equal(covered(15.2, [acid], 'fs-idm105219776(a)'), 'missing', 'the choice alone does not carry the drawing');
  assert.equal(covered(15.2, [acid, drawing], 'fs-idm105219776(a)'), 'rendered');
  const hf = 'In dilute aqueous solution HF acts as a weak acid. However, pure liquid HF (boiling point = 19.5 °C) is a strong acid. In liquid HF, HNO₃ acts like a base and accepts protons. The acidity of liquid HF can be increased by adding one of several inorganic fluorides that are Lewis acids and accept F⁻ ion (for example, BF₃ or SbF₅). Write balanced chemical equations for the reaction of pure HNO₃ with pure HF and of pure HF with BF₃.';
  const equations = [textin(`${hf} Enter the equation for the reaction of HNO₃ with HF.`, 'HNO₃(l) + HF(l) ⟶ H₂NO₃⁺ + F⁻', 'equation'), textin(`${hf} Enter the equation for the reaction of HF with BF₃.`, 'HF(l) + BF₃(g) ⟶ H⁺ + BF₄', 'equation')];
  held(15.2, equations[0], [equations[1].answer], 'fs-idm47551360');
  assert.deepEqual(read(15.2, { ...equations[1], answer: 'HF(l) + BF₃(g) ⟶ H⁺ + BF₄⁻' }), ['fs-idm47551360', 'key-differs'], 'the source prints BF₄ with no charge: the corrected key is a filed deviation');
  required(15.2, equations, 'fs-idm47551360');
  const boric = 'Boric acid, H₃BO₃, is not a Brønsted-Lowry acid but a Lewis acid. (Hint: See the equation in Exercise 76.) What is the hybridization on the boron, and is it consistent with the shape you have predicted?';
  const c = [textin(`${boric} Enter the hybridization of boron. Type any superscript as an ordinary number.`, 'sp³'), choice(`${boric} Is the hybridization consistent with the shape you predicted?`, YES_NO, 'yes')];
  held(15.2, c[0], ['sp²'], 'fs-idm16601024(c)');
  held(15.2, c[1], ['no'], 'fs-idm16601024(c)');
  required(15.2, c, 'fs-idm16601024(c)');
});

test('chapter 15: the probe finds nothing in 15.1 and 15.2, and the shapes tool flags only 15.2\'s BF₄', { skip }, () => {
  assert.deepEqual(probeModule(xml[15.1]).findings, []);
  assert.deepEqual(probeModule(xml[15.2]).findings, []);
  const shape = (section, id) => { const unit = units[section].find((entry) => entry.id === id); return shapeOf(unit.answer, unit.partText ? `${unit.lead} ${unit.partText}` : unit.stem); };
  assert.deepEqual(shape(15.1, 'fs-idp13536336(a)').rows, ['change-in-x']);
  assert.deepEqual(shape(15.1, 'fs-idp13118608(a)').rows.slice(0, 2), ['equation', 'mass-action']);
  assert.ok(!shape(15.1, 'fs-idp13118608(a)').flag);
  assert.deepEqual(shape(15.1, 'fs-idp1955712(d)').rows, ['formula', 'number']);
  assert.equal(shape(15.1, 'fs-idp13270928(a)').shape, 'number');
  assert.match(shape(15.2, 'fs-idm47551360').flag ?? '', /not balanced/);
});

// Round 2 (December 1, 2026): what 15.2's landed page found in the gates.
test('15.2 printed 68: an ICE table printed as an image is transcribed, not owed as a drawing', { skip }, () => {
  const unit = units[15.2].find((entry) => entry.id === 'fs-idp18623376');
  assert.deepEqual(unit.answerMedia, [], 'a table image ("This table has …") is no drawing');
  const stem = 'Using the dissociation constant, $K_\\text{d}$ = $3.3 \\times 10^{-19}$, calculate the equilibrium concentrations of Cd²⁺ and CN⁻ in a 0.250-*M* solution of Cd(CN)₄²⁻.';
  const table = '| | $[\\ce{Cd(CN)4^2-}]$ | $[\\ce{CN-}]$ | $[\\ce{Cd^2+}]$ |\n|---|---|---|---|\n| Initial concentration (*M*) | 0.250 | 0 | 0 |\n| Equilibrium (*M*) | $0.250 - x$ | $4x$ | $x$ |';
  const model = `${table}\n\n[Cd²⁺] = $5.0 \\times 10^{-5}$ *M*; [CN⁻] = $2.0 \\times 10^{-4}$ *M*.`;
  const items = [fillin(`${stem} Enter the equilibrium concentration of Cd²⁺ in mol/L.`, '5.0\\times10^{-5}'), fillin(`${stem} Enter the equilibrium concentration of CN⁻ in mol/L.`, '2.0\\times10^{-4}'), { type: 'selfcheck', question: stem, model }];
  assert.equal(covered(15.2, items, 'fs-idp18623376'), 'rendered');
  assert.ok(['verbatim', 'reworded'].includes(read(15.2, pageItems(markup(items[2]))[0])[1]));
});

test('15.2 printed 78(b)–(d): the source equation, its drawing, and a describing sentence read as the source\'s, a wrong equation does not', { skip }, () => {
  const stem = 'Using Lewis structures, write a balanced equation for the following reaction: $\\ce{H3O+ + CH3- ->}$';
  const figure = '{{< mediafigure src="chemistry/CNX_Chem_15_02_Answer24b_img" kind="diagram" alt="Lewis structures." >}}\n{{< /mediafigure >}}';
  const own = { type: 'selfcheck', question: stem, model: `$\\ce{H3O+ + CH3- -> CH4 + H2O}$\n\n${figure}\n\nThe lone pair on the carbon atom of CH₃⁻ takes a proton from H₃O⁺, leaving a water molecule.` };
  assert.deepEqual(read(15.2, pageItems(markup(own))[0]), ['fs-idp26968080(b)', 'reworded']);
  const wrong = { ...own, model: own.model.replace('CH4 + H2O', 'CH3 + H3O') };
  assert.equal(read(15.2, pageItems(markup(wrong))[0])[1], 'diverges', 'another equation beside the drawing');
});

// Round 3 (December 1, 2026): what 15.1's landed page found.
import { loadElements } from '../lib/elements.mjs';

test('15.1: a key a unit from the print is a data difference only where an atomic mass enters the item', { skip }, () => {
  const elements = loadElements(root);
  const status = (item) => judgeKeyedUnit(item, units[15.1], { elements })?.status;
  const eleven = 'Solubilities for the following compounds are provided in grams per 100 mL of water. Because these compounds are only slightly soluble, assume that the volume does not change on dissolution and calculate the solubility product for each. NH₄MgAsO₄·6H₂O, 0.038 g/100 mL. Enter the value of $K_\\text{sp}$.';
  assert.equal(status(fillin(eleven, '2.3\\times10^{-9}', 'sig-figs:2 last-digit:1')), 'data-differs', '11(c): a mass enters — a register row');
  const fifteen = `Assuming that no equilibria other than dissolution are involved, calculate the concentration of all solute species in the following solution of a salt in contact with a solution containing a common ion. Show that changes in the initial concentrations of the common ions can be neglected. CaF₂(*s*) in 0.00133 *M* KF. (Solubility products are in ${J}.) Enter the equilibrium concentration of Ca²⁺ in mol/L.`;
  assert.equal(status(fillin(fifteen, '2.3\\times10^{-5}', 'sig-figs:2 last-digit:2')), 'key-differs', '15(b): no mass enters — a correction');
  const twentySeven = `Assuming that no equilibria other than dissolution are involved, calculate the concentrations of ions in a saturated solution of the following (see ${J} for solubility products): Ag₂SO₄. Enter the equilibrium concentration of Ag⁺ in mol/L.`;
  assert.notEqual(status(fillin(twentySeven, '2.9\\times10^{-2}', 'sig-figs:2 last-digit:1')), 'data-differs', '27(b): a K_sp fetched is no formula mass');
});

// Round 6 (December 1, 2026): the blind solve's re-rulings.
test('15.1 printed 45: the reagent as a multiple choice over ions — the keyed option is the source\'s reagent, the stem\'s own ions refused; coverage takes the choice', { skip }, () => {
  const lead = `What reagent might be used to separate the ions in each of the following mixtures, which are 0.1 *M* with respect to each ion? In some cases it may be necessary to control the pH. (Hint: Consider the $K_\\text{sp}$ values given in ${J}.) Hg₂²⁺ and Cu²⁺. Which ion, added, separates them?`;
  const options = ['SO₄²⁻', 'Cu²⁺', 'S²⁻', 'OH⁻'];
  const item = choice(lead, options, 'SO₄²⁻');
  held(15.1, item, ['Cu²⁺', 'S²⁻', 'OH⁻'], 'fs-idp1955712(a)');
  assert.equal(read(15.1, choice(lead, ['NO₃⁻', 'Cu²⁺', 'S²⁻', 'OH⁻'], 'NO₃⁻'))[1], 'key-differs', 'no option is the reagent');
  assert.equal(covered(15.1, [item], 'fs-idp1955712(a)'), 'rendered');
});

test('15.2 printed 84(a): a selfcheck carrying the source\'s equation and an added sentence reads reworded; another equation diverges', { skip }, () => {
  const stem = 'Boric acid, H₃BO₃, is not a Brønsted-Lowry acid but a Lewis acid. (Hint: See the equation in the exercise above on the Lewis structures of five reactions and their Lewis acids and bases.) Write an equation for its reaction with water.';
  const own = { type: 'selfcheck', question: stem, model: '$\\ce{H3BO3 + H2O -> H4BO4- + H+}$.\n\nThe borate ion is also written B(OH)₄⁻, and the hydrogen ion as H₃O⁺ with a second water molecule.' };
  const verdict = judgeKeyedUnit(pageItems(markup(own))[0], units[15.2]);
  assert.deepEqual([verdict.exercise.id, verdict.status], ['fs-idm16601024(a)', 'reworded']);
  assert.ok(verdict.added && verdict.addedSentences.length === 1, 'the added sentence is listed, so a filed solution entry is in use');
  assert.equal(read(15.2, pageItems(markup({ ...own, model: own.model.replace('H4BO4- + H+', 'B(OH)3 + H2O') }))[0])[1], 'diverges');
  assert.equal(covered(15.2, [own], 'fs-idm16601024(a)'), 'rendered');
});

// Derek's ruling (December 1, 2026): a `key` entry names its key wherever it
// excuses more than one quantity of its unit. Twelve entries did not, and one
// of them (11.4's mole fractions) hid a key the register did not list.
test('a key entry with no `key` that excuses two differently keyed items is refused; one item, or a named key, is not', () => {
  const entry = { page: 'p.md', exercise: 'fs-x(b)', kind: 'key', erratum: 1, reason: 'r' };
  const named = { ...entry, key: '2.9' };
  assert.equal(keylessDeviations(new Map([[entry, new Set(['2.9'])], [named, new Set(['2.9'])]])).length, 0);
  const [failure, ...rest] = keylessDeviations(new Map([[entry, new Set(['2.9', '1.4'])]]));
  assert.equal(rest.length, 0);
  assert.match(failure.detail, /fs-x\(b\) \(erratum 1\) names no key and excuses 2 items keyed "2.9", "1.4"/);
  // The filed register: no two `key` entries of one page and exercise without a `key` between them.
  const seen = new Map();
  for (const deviation of DISCLOSED_DEVIATIONS.filter((d) => d.kind === 'key')) {
    const id = `${deviation.page} ${deviation.exercise} ${deviation.itemType ?? ''}`;
    seen.set(id, [...(seen.get(id) ?? []), deviation]);
  }
  for (const [id, entries] of seen) if (entries.length > 1) assert.ok(entries.every((d) => d.key !== undefined), `${id}: several key entries, each must name its key`);
});

// Chemistry 2e Section 15.3 (m68814): three readings the gate pass before the
// wave taught the gate (December 1, 2026). Each item is the page's own.
const xml153 = existsSync(moduleFile('m68814')) ? readFileSync(moduleFile('m68814'), 'utf8') : null;
const units153 = xml153 ? keyedUnits(xml153) : [];
const read153 = (item) => {
  const verdict = judgeKeyedUnit(item, units153);
  return verdict ? [verdict.exercise.id, verdict.status] : null;
};
const held153 = (item, wrongs, id) => {
  assert.deepEqual(read153(item), [id, 'confirmed'], `${String(item.question).slice(-70)} keyed ${item.answer}`);
  for (const wrong of wrongs) assert.deepEqual(read153({ ...item, answer: wrong }), [id, 'key-differs'], `${String(item.question).slice(-70)} keyed ${wrong}`);
};

test('15.3 printed 103: the list ends at the semicolon before its reason — ZnS is listed, AgBr and PbI₂ are not', { skip: !xml153 }, () => {
  const lead = 'Does the following compound, when dissolved in a 0.01-*M* solution of HClO₄, have a solubility greater than in pure water?';
  const ask = (compound, answer) => choice(`${lead} ${compound}.`, YES_NO, answer);
  held153(ask('ZnS', 'yes'), ['no'], 'fs-idp12972608');
  held153(ask('BaF₂', 'yes'), ['no'], 'fs-idp12972608');
  held153(ask('AgBr', 'no'), ['yes'], 'fs-idp12972608');
  held153(ask('PbI₂', 'no'), ['yes'], 'fs-idp12972608');
});

test('15.3 printed 105: one word per column the answer\'s lead names, held by the closing\'s quantity — part (e) adds the solid itself', { skip: !xml153 }, () => {
  const lead = 'What is the effect on the amount of CaHPO₄ that dissolves and the concentrations of Ca²⁺ and HPO₄²⁻ when the following is added to a mixture of solid CaHPO₄ and water at equilibrium?';
  const options = ['increases', 'decreases', 'no effect'];
  const ask = (added, closing, answer) => choice(`${lead} ${added}. What is the effect on ${closing}?`, options, answer);
  held153(ask('CaHPO₄', 'the amount of solid CaHPO₄', 'increases'), ['no effect', 'decreases'], 'fs-idp12990000(e)');
  held153(ask('CaHPO₄', 'the concentration of Ca²⁺', 'no effect'), ['increases'], 'fs-idp12990000(e)');
  held153(ask('CaCl₂', 'the amount of solid CaHPO₄', 'increases'), ['decreases'], 'fs-idp12990000(a)');
  held153(ask('HCl', 'the concentration of Ca²⁺', 'increases'), ['decreases'], 'fs-idp12990000(b)');
  held153(ask('NaOH', 'the amount of solid CaHPO₄', 'decreases'), ['increases'], 'fs-idp12990000(d)');
  // The source heads its third column [OH⁻], not the [HPO₄²⁻] the stem asks:
  // no column is read for HPO₄²⁻, and the item is not confirmed through one.
  const e = units153.find((unit) => unit.id === 'fs-idp12990000(e)');
  assert.deepEqual(e.columns.map((column) => column.said), ['increase', 'no effect', 'no effect']);
  assert.equal(askedSpecies(e.columns, 'What is the effect on the concentration of HPO₄²⁻?'), null);
  assert.deepEqual(read153(ask('CaCl₂', 'the concentration of HPO₄²⁻', 'decreases')), ['fs-idp12990000(a)', 'prose-key']);
  assert.deepEqual(effectColumns('Effect on amount of solid X, [Y]:', 'increase, increase, decrease'), [], 'three words to two columns');
});

test('15.3 printed 101(a): a K_sp expression followed by its arithmetic in one chain is the expression', { skip: !xml153 }, () => {
  assert.deepEqual(sourceMassActions('K _sp = [Mg^{2+} ][F^{–} ]^{2} = (1.21 × 10^{–3} )(2 × 1.21 × 10^{–3} )^{2} = 7.09 × 10^{–9}').map((entry) => entry.canon), ['K:sp^1 = [F^-]^2 [Mg^2+]^1']);
  const stem = 'The following question is taken from a Chemistry Advanced Placement Examination and is used with the permission of the Educational Testing Service. Solve the following problem: MgF₂(*s*) ⇌ Mg²⁺(*aq*) + 2F⁻(*aq*). In a saturated solution of MgF₂ at 18 °C, the concentration of Mg²⁺ is 1.21 × 10⁻³ *M*. The equilibrium is represented by the preceding equation. Write the expression for the solubility-product constant, Ksp, and calculate its value at 18 °C. Enter the expression for Ksp.';
  held153(textin(stem, 'Ksp = [Mg²⁺][F⁻]²', 'mass-action'), ['Ksp = [Mg²⁺][F⁻]', 'Ksp = [Mg²⁺]²[F⁻]'], 'fs-idp11595856(a)');
});
