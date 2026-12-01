// Chemistry 2e Section 14.2 (m68804), read by the keys gate against the
// pinned CNXML: the first logarithms, keyed under `decimal-places:<n>`
// (November 30, 2026). Each item is built as the page will carry it — the
// source's own stem, then its closing sentence ("Enter the pH.") — and its
// right key is confirmed and a wrong one refused: a sibling's ("pH = 3.587;
// pOH = 10.413" — each closing holds its own), a near one, and one written
// to other places than the source prints.
// Skipped where the bundle is not checked out (CI fetches it).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { judgeKeyedUnit, labelledLogarithms } from './verify-source-keys.mjs';
import { keyedUnits } from '../lib/keyed-units.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const file = path.join(root, 'sources/openstax/osbooks-chemistry-bundle/modules/m68804/index.cnxml');
const skip = !existsSync(file);
const units = skip ? [] : keyedUnits(readFileSync(file, 'utf8'));
const read = (item) => {
  const verdict = judgeKeyedUnit(item, units);
  return verdict ? [verdict.exercise.id, verdict.status] : null;
};
const fillin = (question, answer, form) => ({ type: 'fillin', question, answer, form });
const part = (solution) => `Calculate the pH and the pOH of the following solution at 25 °C, for which the substance ionizes completely: ${solution}.`;
const held = (item, wrongs, id, wrongStatus = 'key-differs') => {
  assert.deepEqual(read(item), [id, 'confirmed'], `${item.question.slice(-60)} keyed ${item.answer}`);
  for (const wrong of wrongs) assert.deepEqual(read({ ...item, answer: wrong }), [id, wrongStatus], `${item.question.slice(-60)} keyed ${wrong}`);
};

test('the labelled logarithms of an answer', () => {
  const values = (answer) => labelledLogarithms(answer).map((entry) => `${entry.label} ${entry.numeral.printed.trim()}`);
  assert.deepEqual(values('pH = 3.587; pOH = 10.413'), ['pH 3.587', 'pOH 10.413']);
  assert.deepEqual(values('pOH = 11.6, pH = 2.4'), ['pOH 11.6', 'pH 2.4']);
  assert.deepEqual(values('pOH = pH = 6.5156'), ['pOH 6.5156', 'pH 6.5156']);
  assert.deepEqual(values('pH = 3.587; pH = 3.6'), [], 'a label twice is no reading');
  assert.deepEqual(values('[H3O+] = 3.0 × 10^{−7} M'), []);
});

test('14.2 K5: a pH and a pOH per part, each held to its own', { skip }, () => {
  const id = (letter) => `fs-idm78388032(${letter})`;
  const DP3 = 'decimal-places:3 last-digit:0';
  const DP2 = 'decimal-places:2 last-digit:0';
  held(fillin(`${part('0.000259 *M* HClO₄')} Enter the pH.`, '3.587', DP3), ['10.413', '3.588'], id('a'));
  held(fillin(`${part('0.000259 *M* HClO₄')} Enter the pOH.`, '10.413', DP3), ['3.587', '10.412'], id('a'));
  held(fillin(`${part('0.21 *M* NaOH')} Enter the pOH.`, '0.68', DP2), ['13.32'], id('b'));
  held(fillin(`${part('0.21 *M* NaOH')} Enter the pH.`, '13.32', DP2), ['0.68'], id('b'));
  // A negative pOH, and its size with the other sign refused.
  held(fillin(`${part('2.5 *M* KOH')} Enter the pOH.`, '-0.40', DP2), ['0.40'], id('d'));
  // A key written to other places than the source prints: 14.40 where (d) prints 14.4.
  assert.deepEqual(read(fillin(`${part('2.5 *M* KOH')} Enter the pH.`, '14.40', DP2)), [id('d'), 'figures-differ']);
  assert.deepEqual(read(fillin(`${part('2.5 *M* KOH')} Enter the pH.`, '14.4', 'decimal-places:1 last-digit:0')), [id('d'), 'confirmed'], 'the print as it stands');
  assert.deepEqual(read(fillin(`${part('0.000259 *M* HClO₄')} Enter the pH.`, '3.5870', 'decimal-places:4 last-digit:0')), [id('a'), 'figures-differ']);
});

test('14.2 K7: a concentration from a pH (sig-figs), each ion held to its own', { skip }, () => {
  const stem = 'What are the hydronium and hydroxide ion concentrations in a solution whose pH is 6.52?';
  const SF2 = 'sig-figs:2 last-digit:0';
  held(fillin(`${stem} Enter the hydronium ion concentration in mol/L.`, '3.0\\times10^{-7}', SF2), ['3.3\\times10^{-8}'], 'fs-idp61935360');
  held(fillin(`${stem} Enter the hydroxide ion concentration in mol/L.`, '3.3\\times10^{-8}', SF2), ['3.0\\times10^{-7}'], 'fs-idp61935360');
});

test('14.2 Check Your Learning: a pH to two places, a pOH and a pH to one', { skip }, () => {
  const water = 'Water exposed to air contains carbonic acid, H₂CO₃, due to the reaction between carbon dioxide and water: $\\ce{CO2(aq) + H2O(l) <=> H2CO3(aq)}$. Air-saturated water has a hydronium ion concentration caused by the dissolved CO₂ of $2.0 \\times 10^{-6}$ *M*, about 20-times larger than that of pure water. Calculate the pH of the solution at 25 °C. Enter the pH.';
  held(fillin(water, '5.70', 'decimal-places:2 last-digit:0'), ['5.71', '5.69'], 'fs-idp62701056#check');
  assert.deepEqual(read(fillin(water, '5.700', 'decimal-places:3 last-digit:0')), ['fs-idp62701056#check', 'figures-differ']);
  const vinegar = 'The hydronium ion concentration of vinegar is approximately $4 \\times 10^{-3}$ *M*. What are the corresponding values of pOH and pH?';
  held(fillin(`${vinegar} Enter the pOH.`, '11.6', 'decimal-places:1 last-digit:0'), ['2.4'], 'fs-idm90070400#check');
  held(fillin(`${vinegar} Enter the pH.`, '2.4', 'decimal-places:1 last-digit:0'), ['11.6'], 'fs-idm90070400#check');
});

// Round 2 (November 30, 2026): what the forms of 14.1 and 14.2 found in the gates.
import { answerEquations, ionsNamedInWords } from './verify-source-keys.mjs';
import { coverage, sourceExercises } from './verify-source-coverage.mjs';
import { loadElements } from '../lib/elements.mjs';

const file141 = path.join(root, 'sources/openstax/osbooks-chemistry-bundle/modules/m68803/index.cnxml');
const skip141 = !existsSync(file141);

test('two equations to one part separated by a comma are read one by one', () => {
  const equations = answerEquations('NH 3 + H 3 O^{+} ⟶ NH 4 OH + H 2 O , NH 3 + OCH 3^{−} ⟶ NH 2^{−} + CH 3 OH ');
  assert.equal(equations.length, 2);
  assert.equal(answerEquations('C(s, graphite) + O 2 (g) ⟶ CO 2 (g)').length, 1, 'a state\'s comma splits nothing');
  assert.deepEqual(ionsNamedInWords('Enter the hydronium ion concentration in mol/L.'), ['H3O+']);
  assert.deepEqual(ionsNamedInWords('Enter the hydroxide ion concentration in mol/L.'), ['OH-']);
});

test('14.1 13(a): each equation text-in held to the reactant its closing names', { skip: skip141 }, () => {
  const units141 = keyedUnits(readFileSync(file141, 'utf8'));
  const lead = 'State which of the following species are amphiprotic and write chemical equations illustrating the amphiprotic character of these species: NH₃.';
  const textin = (closing, answer) => ({ type: 'textin', question: `${lead} ${closing}`, answer, form: 'equation' });
  const status = (item) => judgeKeyedUnit(item, units141)?.status;
  const second = 'NH₃ + OCH₃⁻ ⟶ NH₂⁻ + CH₃OH';
  assert.equal(status(textin('Enter the equation for the reaction of NH₃ with OCH₃⁻.', second)), 'confirmed');
  assert.equal(status(textin('Enter the equation for the reaction of NH₃ with H₃O⁺.', second)), 'key-differs', 'the sibling\'s equation under the other closing');
  assert.equal(status(textin('Enter the equation for the reaction of NH₃ with H₃O⁺.', 'NH₃ + H₃O⁺ ⟶ NH₄⁺ + H₂O')), 'key-differs', 'the corrected equation: a disclosed deviation (erratum 3672)');
  assert.equal(status(textin('Enter the equation for the reaction of NH₃ with OCH₃⁻.', 'NH₃ + H₃O⁺ ⟶ NH₄⁺ + H₂O')), 'key-differs');
});

test('14.2: a logarithm a unit from the source is never an atomic-mass register row', { skip }, () => {
  const elements = loadElements(root);
  const status = (item) => judgeKeyedUnit(item, units, { elements })?.status;
  const sixty = 'The ionization constant for water ($K_w$) is $9.311 \\times 10^{-14}$ at 60 °C. Calculate [H₃O⁺], [OH⁻], pH, and pOH for pure water at 60 °C. Enter the pH.';
  assert.equal(status(fillin(sixty, '6.5155', 'decimal-places:4 last-digit:1')), 'key-differs', 'decision 8: a filed deviation, not data-differs');
  assert.equal(status(fillin(sixty, '6.5158', 'decimal-places:4 last-digit:1')), 'key-differs');
  assert.equal(status(fillin(`${part('2.5 *M* KOH')} Enter the pH.`, '14.43', 'decimal-places:2 last-digit:1')), 'key-differs');
});

test('14.2: the coverage gate reads an ion named in words (exercises 7 and 9)', { skip }, () => {
  const xml = readFileSync(file, 'utf8');
  const shortcode = (question, answer) => `{{< fillin\n  question="${question}"\n  answer="${answer}"\n  answerForm="sig-figs:1 last-digit:0"\n  hint="h"\n>}}\n`;
  const lime = 'Calculate the hydronium ion concentration and the hydroxide ion concentration in lime juice from its pH. See the figure of the pH and pOH scales above for useful information. Read the pH to the nearest whole number.';
  const seven = 'What are the hydronium and hydroxide ion concentrations in a solution whose pH is 6.52?';
  const verdict = (page, id) => coverage(page, sourceExercises(xml), { keyedOnly: true }).find((entry) => entry.id === id)?.status;
  const both = (stem) => shortcode(`${stem} Enter the hydronium ion concentration in mol/L.`, '1\\times10^{-2}') + shortcode(`${stem} Enter the hydroxide ion concentration in mol/L.`, '1\\times10^{-12}');
  assert.equal(verdict(both(lime), 'fs-idp268784'), 'rendered');
  assert.equal(verdict(shortcode(`${lime} Enter the hydronium ion concentration in mol/L.`, '1\\times10^{-2}'), 'fs-idp268784'), 'missing', 'one ion only');
  assert.equal(verdict(both(seven), 'fs-idp61935360'), 'rendered');
  // The keys gate reads the decision-9 stem as exercise 9.
  assert.deepEqual(read(fillin(`${lime} Enter the hydronium ion concentration in mol/L.`, '1\\times10^{-2}', 'sig-figs:1 last-digit:0')), ['fs-idp268784', 'confirmed']);
  assert.deepEqual(read(fillin(`${lime} Enter the hydronium ion concentration in mol/L.`, '1\\times10^{-12}', 'sig-figs:1 last-digit:0')), ['fs-idp268784', 'key-differs']);
});

// Round 3 (November 30, 2026): the three forms of 14.1's page the gate did not read.
import { roleLabelOption } from './verify-source-keys.mjs';
import { categoryHeadParts } from '../lib/keyed-units.mjs';

test('14.1 [9], the role row: a choice held to the species carrying the asked label', { skip: skip141 }, () => {
  const units141 = keyedUnits(readFileSync(file141, 'utf8'));
  const lead = 'Identify and label the Brønsted-Lowry acid, its conjugate base, the Brønsted-Lowry base, and its conjugate acid in the following equation:';
  const choice = (equation, closing, options, answer) => ({ type: 'multiplechoice', question: `${lead} $\\ce{${equation}}$. ${closing}`, options, answer });
  const read141 = (item) => { const v = judgeKeyedUnit(item, units141); return v ? [v.exercise.id, v.status] : null; };
  const acid = 'Which reactant is the Brønsted-Lowry acid?';
  const conjugate = 'Which product is its conjugate base?';
  assert.deepEqual(read141(choice('HNO3 + H2O -> H3O+ + NO3-', acid, ['HNO₃', 'H₂O'], 'HNO₃')), ['fs-idp110525216(a)', 'confirmed']);
  assert.deepEqual(read141(choice('HNO3 + H2O -> H3O+ + NO3-', acid, ['HNO₃', 'H₂O'], 'H₂O')), ['fs-idp110525216(a)', 'key-differs'], 'the other reactant');
  assert.deepEqual(read141(choice('HNO3 + H2O -> H3O+ + NO3-', conjugate, ['H₃O⁺', 'NO₃⁻'], 'NO₃⁻')), ['fs-idp110525216(a)', 'confirmed']);
  assert.deepEqual(read141(choice('HNO3 + H2O -> H3O+ + NO3-', conjugate, ['H₃O⁺', 'NO₃⁻'], 'H₃O⁺')), ['fs-idp110525216(a)', 'key-differs'], 'the conjugate acid');
  assert.deepEqual(read141(choice('CN- + H2O -> HCN + OH-', acid, ['CN⁻', 'H₂O'], 'H₂O')), ['fs-idp110525216(b)', 'confirmed'], 'the acid printed second');
  // (e) prints "OH⁻(CB and CA)": the page asks the acid alone; a conjugate's choice would hold OH⁻ either way.
  assert.deepEqual(read141(choice('O^2- + H2O -> 2OH-', acid, ['O²⁻', 'H₂O'], 'H₂O')), ['fs-idp110525216(e)', 'confirmed']);
  assert.deepEqual(read141(choice('O^2- + H2O -> 2OH-', acid, ['O²⁻', 'H₂O'], 'O²⁻')), ['fs-idp110525216(e)', 'key-differs']);
  assert.deepEqual(roleLabelOption('O^{2−} (BB), H _2 O(BA) OH^{−} (CB and CA)', { question: 'x. Which product is its conjugate acid?', options: ['OH⁻', 'H₂O'] }), ['OH⁻']);
  assert.equal(roleLabelOption('HNO _3 (BA), H _2 O(BB)', { question: 'x. Which reactant is oxidized?', options: ['HNO₃', 'H₂O'] }), null, 'no proton role asked');
});

test('14.1 [13], sorted-by-letter with equations: each choice held to the head its letter stands under', { skip: skip141 }, () => {
  assert.deepEqual([...categoryHeadParts('amphiprotic: (a) A + B ⟶ C + D, E; (b) F; not amphiprotic: (c) Br^{−}; (d) NH 4^{+} ; (e) AsO 4^{3−}', ['a', 'b', 'c', 'd', 'e'])],
    [['a', 'amphiprotic'], ['b', 'amphiprotic'], ['c', 'not amphiprotic'], ['d', 'not amphiprotic'], ['e', 'not amphiprotic']]);
  assert.equal(categoryHeadParts('Oxidized: (a) Sn; reduced: (a) H2O2', ['a']), null, 'a label under two heads');
  assert.equal(categoryHeadParts('(a) 2; (b) 3', ['a', 'b']), null);
  const units141 = keyedUnits(readFileSync(file141, 'utf8'));
  const read141 = (item) => { const v = judgeKeyedUnit(item, units141); return v ? [v.exercise.id, v.status] : null; };
  const lead = 'State which of the following species are amphiprotic and write chemical equations illustrating the amphiprotic character of these species:';
  const choice = (species, answer) => ({ type: 'multiplechoice', question: `${lead} ${species}. Is this species amphiprotic?`, options: ['amphiprotic', 'not amphiprotic'], answer });
  for (const [species, id, right, wrong] of [['NH₃', 'a', 'amphiprotic', 'not amphiprotic'], ['HPO₄²⁻', 'b', 'amphiprotic', 'not amphiprotic'], ['Br⁻', 'c', 'not amphiprotic', 'amphiprotic'], ['NH₄⁺', 'd', 'not amphiprotic', 'amphiprotic'], ['AsO₄³⁻', 'e', 'not amphiprotic', 'amphiprotic']]) {
    assert.deepEqual(read141(choice(species, right)), [`fs-idp125665056(${id})`, 'confirmed'], species);
    assert.deepEqual(read141(choice(species, wrong)), [`fs-idp125665056(${id})`, 'key-differs'], `${species} keyed ${wrong}`);
  }
  assert.ok(!/not amphiprotic/.test(units141.find((unit) => unit.id === 'fs-idp125665056(b)').answer), "(b)'s answer ends before the next head");
});

test('14.1 [1], open-equation: "One example for …" is one case of several, carried whole as the sample', { skip: skip141 }, () => {
  const units141 = keyedUnits(readFileSync(file141, 'utf8'));
  const question = 'Write equations that show NH₃ as both a conjugate acid and a conjugate base.';
  const sample = 'One example for NH₃ as a conjugate acid: $\\ce{NH2- + H+ -> NH3}$; as a conjugate base: $\\ce{NH4+(aq) + OH-(aq) -> NH3(aq) + H2O(l)}$.';
  const opening = 'A good answer writes one equation in which a base gains a proton to form NH₃, so that NH₃ is the conjugate acid of that base, and one equation in which an acid loses a proton to form NH₃, so that NH₃ is the conjugate base of that acid.';
  const status = (model) => judgeKeyedUnit({ type: 'selfcheck', question, model, figures: [] }, units141)?.status;
  assert.equal(status(`${opening} Sample answer: ${sample}`), 'reworded');
  assert.equal(status(`${opening} ${sample}`), 'diverges', 'without the label it is not the sample form');
  assert.equal(status(`${opening} Sample answer: One example for NH₃ as a conjugate acid: $\\ce{NH2- + H+ -> NH3}$.`), 'diverges', 'the sample cut short');
});

// Round 4 (November 30, 2026): the sample form under "suitable … equations", and a correction inside a sample.
import { oneCaseOfSeveral } from './verify-source-keys.mjs';

test('one case of several: "One example for", "An example is", a "suitable"/"an appropriate" equation asked', () => {
  assert.ok(oneCaseOfSeveral('One example for NH _3 as a conjugate acid: …', ''));
  assert.ok(oneCaseOfSeveral('Amphiprotic species may … An example is H _2 O. As an acid: …', ''));
  assert.ok(oneCaseOfSeveral('', 'Show by suitable net ionic equations that the following species can act as a Brønsted-Lowry acid: HCl.'));
  assert.ok(oneCaseOfSeveral('', 'Write an equation for the reaction of an appropriate acid with ammonia.'));
  assert.ok(!oneCaseOfSeveral('HCl ( aq ) ⟶ H^{+} ( a q ) + Cl^{−} ( a q )', 'Write the equation for the reaction of HCl with water.'));
});

test('14.1 [3]: a sample-form self-check under "suitable … equations" carries its part\'s equation whole', { skip: skip141 }, () => {
  const units141 = keyedUnits(readFileSync(file141, 'utf8'));
  const question = (species) => `Show by suitable net ionic equations that the following species can act as a Brønsted-Lowry acid: ${species}.`;
  const model = (species, equation) => `A good answer shows by a suitable net ionic equation, balanced in atoms and in charge, that ${species} can act as a Brønsted-Lowry acid, giving up a proton. Sample answer: $\\ce{${equation}}$.`;
  const status = (species, equation) => judgeKeyedUnit({ type: 'selfcheck', question: question(species), model: model(species, equation), figures: [] }, units141)?.status;
  assert.equal(status('H₃O⁺', 'H3O+(aq) -> H+(aq) + H2O(l)'), 'reworded', '(a): the source\'s "( a q )" read as the equation it is');
  assert.equal(status('CH₃CO₂H', 'CH3CO2H(aq) -> H+(aq) + CH3CO2-(aq)'), 'reworded', '(d)');
  assert.equal(status('H₃O⁺', 'H3O+(aq) -> H+(aq)'), 'diverges', 'a sample cut short');
  assert.equal(status('H₃O⁺', 'HCl(aq) -> H+(aq) + Cl-(aq)'), 'diverges', 'another part\'s equation');
});

test('14.1 [11]: a correction inside a sample answer is read as in a plain model answer', { skip: skip141 }, () => {
  const units141 = keyedUnits(readFileSync(file141, 'utf8'));
  const question = 'What are amphiprotic species? Illustrate with suitable equations.';
  const opening = 'A good answer says that amphiprotic species may either gain or lose a proton, and illustrates it with one equation in which a species acts as an acid and one in which it acts as a base.';
  const sample = (state) => `Sample answer: Amphiprotic species may either gain or lose a proton in a chemical reaction, thus acting as a base or an acid. An example is H₂O. As an acid: $\\ce{H2O(${state}) + NH3(aq) <=> NH4+(aq) + OH-(aq)}$. As a base: $\\ce{H2O(${state}) + HCl(aq) <=> H3O+(aq) + Cl-(aq)}$.`;
  const verdict = (state) => judgeKeyedUnit({ type: 'selfcheck', question, model: `${opening} ${sample(state)}`, figures: [] }, units141);
  const corrected = verdict('l');
  assert.equal(corrected.status, 'reworded');
  assert.deepEqual(corrected.swaps, [['aq', 'l'], ['aq', 'l']], 'the state changed: the filed deviation (3678) is in use, and without one the page fails');
  const asPrinted = verdict('aq');
  assert.equal(asPrinted.status, 'reworded');
  assert.equal(asPrinted.swaps, undefined, 'the source\'s own states: nothing to disclose');
});

// November 30, 2026: an equation field's `accept` (the key under the other
// arrow, or the water / H⁺ form) is not a source print. The item is held by
// its KEY alone: a member neither confirms a wrong key nor fails a right one.
test('14.1: an equation item is confirmed by its key, never by an accept member', { skip: skip141 }, () => {
  const units141 = keyedUnits(readFileSync(file141, 'utf8'));
  const lead = 'State which of the following species are amphiprotic and write chemical equations illustrating the amphiprotic character of these species: NH₃.';
  const closing = 'Enter the equation for the reaction of NH₃ with OCH₃⁻.';
  const item = (answer, accept) => ({ type: 'textin', question: `${lead} ${closing}`, answer, accept, form: 'equation' });
  const status = (entry) => judgeKeyedUnit(entry, units141)?.status;
  assert.equal(status(item('NH₃ + OCH₃⁻ ⟶ NH₂⁻ + CH₃OH', 'NH₃ + OCH₃⁻ ⇌ NH₂⁻ + CH₃OH')), 'confirmed');
  assert.equal(status(item('NH₃ + OCH₃⁻ ⇌ NH₂⁻ + CH₃OH', 'NH₃ + OCH₃⁻ ⟶ NH₂⁻ + CH₃OH')), 'key-differs', 'the source\'s print as a member vouches for nothing');
});
