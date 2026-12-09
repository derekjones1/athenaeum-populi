// Chemistry 2e Sections 18.1 (m68829) and 18.2 (m68830): the shapes the
// chapter-18 gate probe met (December 9, 2026).
//   18.1's printed 3: nine equations set three to a MathML table, one per
//   row, three tables side by side — each row read as an equation of its
//   own, so a model answer that changes one (the source's unbalanced "Na +
//   I₂ ⟶ 2NaI" balanced) reads as the correction it is.
// Skipped where the bundle is not checked out (CI fetches it).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { answerEquations, equationRuns, judgeKeyedUnit, lowestWholeOf, massPrints, massUnitClosing, sameSpeciesStates, withoutArrowCondition } from './verify-source-keys.mjs';
import { answerText, keyedUnits } from '../lib/keyed-units.mjs';
import { parseXml } from '../lib/openstax-source.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const moduleFile = (id) => path.join(root, `sources/openstax/osbooks-chemistry-bundle/modules/${id}/index.cnxml`);
const skip = !existsSync(moduleFile('m68829')) || !existsSync(moduleFile('m68830'));
const periodicity = skip ? [] : keyedUnits(readFileSync(moduleFile('m68829'), 'utf8'));
const preparation = skip ? [] : keyedUnits(readFileSync(moduleFile('m68830'), 'utf8'));

const NINE = 'Predict the formulas for the nine compounds that may form when each species in column 1 of the table reacts with each species in column 2. Column 1: Na, Sr, Al. Column 2: I, Se, O.';
const ROWS = ['2Na + Se ⟶ Na₂Se', '2Na + O₂ ⟶ Na₂O₂', 'Sr + I₂ ⟶ SrI₂', 'Sr + Se ⟶ SrSe', '2Sr + O₂ ⟶ 2SrO', '2Al + 3I₂ ⟶ 2AlI₃', '2Al + 3Se ⟶ Al₂Se₃', '4Al + 3O₂ ⟶ 2Al₂O₃'];
const nine = (first) => ({ type: 'selfcheck', question: NINE, model: `${[first, ...ROWS].join(', ')}.` });

test('equations set one per table row are read one per row, two tables joined', () => {
  const row = (text) => `<m:mtr><m:mtd><m:mtext>${text}</m:mtext></m:mtd></m:mtr>`;
  const table = (...rows) => `<m:math xmlns:m="http://www.w3.org/1998/Math/MathML"><m:mtable>${rows.map(row).join('')}</m:mtable></m:math>`;
  const solution = parseXml(`<solution xmlns:m="http://www.w3.org/1998/Math/MathML"><para>${table('A ⟶ B', 'C ⟶ D')}<newline/>${table('E ⟶ F', 'G ⟶ H')}</para></solution>`);
  assert.equal(answerText(solution), 'A ⟶ B ; C ⟶ D ; E ⟶ F ; G ⟶ H');
  // A table whose rows are not each one equation is read as before.
  const split = parseXml(`<solution xmlns:m="http://www.w3.org/1998/Math/MathML"><para>${table('A + B ⟶', 'C + D')}</para></solution>`);
  assert.equal(answerText(split), 'A + B ⟶ C + D');
});

test('18.1 printed 3: the nine equations are read, and the balanced first one reads as a change', { skip }, () => {
  const unit = periodicity.find((entry) => entry.id === 'fs-idp111201728');
  assert.equal(answerEquations(unit.answer).length, 9);
  assert.equal(judgeKeyedUnit(nine('Na + I₂ ⟶ 2NaI'), periodicity).status, 'reworded');
  const corrected = judgeKeyedUnit(nine('2Na + I₂ ⟶ 2NaI'), periodicity);
  assert.equal(corrected.status, 'diverges');
  assert.match(corrected.detail, /2Na \+ I₂ ⟶ 2NaI/);
  // Any other changed row is caught the same way.
  const changed = nine('Na + I₂ ⟶ 2NaI');
  assert.equal(judgeKeyedUnit({ ...changed, model: changed.model.replace('Na₂O₂', 'Na₂O') }, periodicity).status, 'diverges');
});

// 18.1's printed 9: a stem that asks the mass in kilograms, then in pounds,
// and an answer of "11 lb" alone. The pounds fill-in is held to 11; the
// pounds value under a closing that names kilograms is refused (the
// kilograms key itself is the page's own, a disclosed `key` deviation).
const FISH = 'What is the mass of fish, in kilograms, that one would have to consume to obtain a fatal dose of mercury, if the fish contains 30 parts per million of mercury by weight? (Assume that all the mercury from the fish ends up as mercury(II) chloride in the body and that a fatal dose is 0.20 g of HgCl₂.) How many pounds of fish is this?';
const fish = (unit, answer) => ({ type: 'fillin', form: 'sig-figs:2 last-digit:1', answer, question: `${FISH} Enter the mass in ${unit}.` });

test('a closing that names a unit of mass is never confirmed by the value printed in another', () => {
  assert.equal(massUnitClosing('How much? Enter the mass in kilograms.'), 'kg');
  assert.equal(massUnitClosing('How much? Enter the mass in pounds.'), 'lb');
  assert.equal(massUnitClosing('How much? Enter the heat in joules.'), null);
  assert.deepEqual(massPrints('11 lb').map((entry) => entry.unit), ['lb']);
  assert.deepEqual(massPrints('0.5035 g H _2').map((entry) => entry.unit), ['g']);
});

test('18.1 printed 9: pounds keyed 11 confirmed; 11 under the kilograms closing refused', { skip }, () => {
  assert.equal(judgeKeyedUnit(fish('pounds', '11'), periodicity).status, 'confirmed');
  const swapped = judgeKeyedUnit(fish('kilograms', '11'), periodicity);
  assert.equal(swapped.status, 'key-differs');
  assert.match(swapped.detail, /asks the value in kilograms, but source fs-idp74127408 prints 11 in pounds/);
  assert.equal(judgeKeyedUnit(fish('kilograms', '4.9'), periodicity).status, 'key-differs');
});

// 18.2's printed 1: "countercurrent fractionating tower" set over the arrow
// of the source's equation (MathML <m:mover>). A condition over an answer's
// arrow — words or Δ — is no species: the page's key without it is the
// source's equation, and no deviation is owed.
const CESIUM = 'Write an equation for the reduction of cesium chloride by elemental calcium at high temperature.';
const cesium = (answer) => ({ type: 'textin', form: 'equation', answer, question: CESIUM });

test('a condition over an answer\'s arrow is dropped before the equation is compared', () => {
  assert.equal(withoutArrowCondition('2CsCl ( l ) + Ca ( g ) → countercurrent fractionating tower 2Cs ( g ) + CaCl 2 ( l )'), '2CsCl ( l ) + Ca ( g ) → 2Cs ( g ) + CaCl 2 ( l )');
  assert.equal(withoutArrowCondition('2KClO 3 ( s ) → Δ 2KCl ( s ) + 3O 2 ( g )'), '2KClO 3 ( s ) → 2KCl ( s ) + 3O 2 ( g )');
  // A conversion chain's units are no condition: "⟶ mol HCl" is left alone.
  assert.equal(withoutArrowCondition('volume HCl solution ⟶ mol HCl'), 'volume HCl solution ⟶ mol HCl');
  const math = (over) => `<m:math xmlns:m="http://www.w3.org/1998/Math/MathML"><m:mtext>2KClO</m:mtext><m:msub><m:mtext></m:mtext><m:mn>3</m:mn></m:msub><m:mo>(</m:mo><m:mi>s</m:mi><m:mo>)</m:mo><m:mover><m:mo>→</m:mo><m:mtext>${over}</m:mtext></m:mover><m:mtext>2KCl</m:mtext><m:mo>(</m:mo><m:mi>s</m:mi><m:mo>)</m:mo><m:mo>+</m:mo><m:mtext>3O</m:mtext><m:msub><m:mtext></m:mtext><m:mn>2</m:mn></m:msub><m:mo>(</m:mo><m:mi>g</m:mi><m:mo>)</m:mo></m:math>`;
  const module = (over) => `<?xml version="1.0"?><document xmlns="http://cnx.rice.edu/cnxml" xmlns:m="http://www.w3.org/1998/Math/MathML"><content><section class="exercises"><title>Exercises</title><exercise id="k1"><problem><para>Write a balanced equation for the decomposition of potassium chlorate on heating.</para></problem><solution><para>${math(over)}</para></solution></exercise></section></content></document>`;
  const item = (answer) => ({ type: 'textin', form: 'equation', answer, question: 'Write a balanced equation for the decomposition of potassium chlorate on heating.' });
  for (const over of ['Δ', 'heat']) {
    const units = keyedUnits(module(over));
    assert.equal(judgeKeyedUnit(item('2KClO₃(s) ⟶ 2KCl(s) + 3O₂(g)'), units).status, 'confirmed', over);
    assert.equal(judgeKeyedUnit(item('KClO₃(s) ⟶ KCl(s) + O₂(g)'), units).status, 'key-differs', over);
    assert.equal(answerEquations(units[0].answer).length, 1, over);
  }
});

test('18.2 printed 1: the key without the words over the arrow is confirmed; another equation refused', { skip }, () => {
  assert.equal(judgeKeyedUnit(cesium('2CsCl(l) + Ca(g) ⟶ 2Cs(g) + CaCl₂(l)'), preparation).status, 'confirmed');
  assert.equal(judgeKeyedUnit(cesium('CsCl(l) + Ca(g) ⟶ Cs(g) + CaCl₂(l)'), preparation).status, 'key-differs');
  assert.equal(judgeKeyedUnit(cesium('2CsCl(l) + Ca(s) ⟶ 2Cs(s) + CaCl₂(s)'), preparation).status, 'key-differs');
});

// 18.2's printed 3: "Cathode (reduction): 2Li⁺ + 2e⁻ ⟶ 2Li(l) ; Anode
// (oxidation): 2Cl⁻ ⟶ Cl₂(g) + 2e⁻ ; Overall reaction: 2Li⁺ + 2Cl⁻ ⟶ 2Li(l) +
// Cl₂(g)". Each label is read before its equation, a closing's "half-reaction"
// is one word (its "reaction" named the overall's label too), each item is
// held to its own electrode, and the cathode keyed in lowest terms (Li⁺ + e⁻
// ⟶ Li(l), as the lint asks) is the source's doubled half-reaction.
const LITHIUM = 'Give balanced equations for the overall reaction in the electrolysis of molten lithium chloride and for the reactions occurring at the electrodes. You may wish to review [Section 17.7 Electrolysis](/physical-sciences/chemistry/17-electrochemistry/07-electrolysis/) for relevant examples.';
const CLOSING = {
  cathode: 'Enter the half-reaction at the cathode. Type an electron as e-.',
  anode: 'Enter the half-reaction at the anode. Type an electron as e-.',
  overall: 'Enter the equation for the overall reaction.',
};
const lithium = (which, answer) => ({ type: 'textin', form: 'equation', answer, question: `${LITHIUM} ${CLOSING[which]}` });

test('labels before equations: a capital, and a word in parentheses before the colon', () => {
  const read = answerEquations('Cathode (reduction): 2Li^{+} + 2e^{−} ⟶ 2Li ( l ) ; Anode (oxidation): 2Cl^{−} ⟶ Cl 2 ( g ) + 2e^{−} ; Overall reaction: 2Li^{+} + 2Cl^{−} ⟶ 2Li ( l ) + Cl 2 ( g )');
  assert.deepEqual(read.map((entry) => entry.label), ['cathode reduction', 'anode oxidation', 'overall reaction']);
  // A parenthesis AFTER its equation is still that equation's label.
  assert.deepEqual(answerEquations('2Na + Cl 2 ⟶ 2NaCl (complete) H 2 + Cl 2 ⟶ 2HCl (net)').map((entry) => entry.label), ['complete', 'net']);
  assert.equal(lowestWholeOf('1Li^+ + 1e^- -> 1Li', '2Li^+ + 2e^- -> 2Li'), true);
  assert.equal(sameSpeciesStates('Li⁺ + e⁻ ⟶ Li(l)', '2Li^{+} + 2e^{−} ⟶ 2Li ( l )'), true);
  assert.equal(sameSpeciesStates('Li⁺ + e⁻ ⟶ Li(s)', '2Li^{+} + 2e^{−} ⟶ 2Li ( l )'), false);
});

test('18.2 printed 3: each electrode item held to its own equation, the cathode in lowest terms', { skip }, () => {
  const status = (which, answer) => judgeKeyedUnit(lithium(which, answer), preparation).status;
  assert.equal(status('cathode', 'Li⁺ + e⁻ ⟶ Li(l)'), 'confirmed');
  assert.equal(status('anode', '2Cl⁻ ⟶ Cl₂(g) + 2e⁻'), 'confirmed');
  assert.equal(status('overall', '2Li⁺ + 2Cl⁻ ⟶ 2Li(l) + Cl₂(g)'), 'confirmed');
  // Every swap refused.
  assert.equal(status('cathode', '2Cl⁻ ⟶ Cl₂(g) + 2e⁻'), 'key-differs');
  assert.equal(status('anode', 'Li⁺ + e⁻ ⟶ Li(l)'), 'key-differs');
  assert.equal(status('anode', '2Li⁺ + 2Cl⁻ ⟶ 2Li(l) + Cl₂(g)'), 'key-differs');
  assert.equal(status('overall', '2Cl⁻ ⟶ Cl₂(g) + 2e⁻'), 'key-differs');
  // Only the lowest scale, and only the source's states.
  assert.equal(status('cathode', '4Li⁺ + 4e⁻ ⟶ 4Li(l)'), 'key-differs');
  assert.equal(status('cathode', 'Li⁺ + e⁻ ⟶ Li(s)'), 'key-differs');
  assert.equal(status('overall', 'Li⁺ + Cl⁻ ⟶ Li(l) + ½Cl₂(g)'), 'key-differs');
});

// The page sets the nine equations three to a line, a blank line between,
// and the page reader runs the lines together ("… ⟶ Na₂O₂ Sr + I₂ ⟶ SrI₂"):
// the run is split where one equation ends and the next begins, so the
// corrected first equation still reads as a change.
test('equations the page reader runs together are split for the changed-equation check', () => {
  assert.equal(equationRuns('2Na + O₂ ⟶ Na₂O₂ Sr + I₂ ⟶ SrI₂'), '2Na + O₂ ⟶ Na₂O₂ ; Sr + I₂ ⟶ SrI₂');
  assert.equal(equationRuns('4C(s, graphite) + 5H₂(g) ⟶ C₄H₁₀(g)'), '4C(s, graphite) + 5H₂(g) ⟶ C₄H₁₀(g)');
  assert.equal(equationRuns('Yes, it is.'), 'Yes, it is.');
});

test('18.1 printed 3 as the page sets it, three lines of three: the balanced first equation reads as a change', { skip }, () => {
  const lines = `2Na + I₂ ⟶ 2NaI, 2Na + Se ⟶ Na₂Se, 2Na + O₂ ⟶ Na₂O₂ Sr + I₂ ⟶ SrI₂, Sr + Se ⟶ SrSe, 2Sr + O₂ ⟶ 2SrO 2Al + 3I₂ ⟶ 2AlI₃, 2Al + 3Se ⟶ Al₂Se₃, 4Al + 3O₂ ⟶ 2Al₂O₃.`;
  assert.equal(judgeKeyedUnit({ type: 'selfcheck', question: NINE, model: lines }, periodicity).status, 'diverges');
  assert.equal(judgeKeyedUnit({ type: 'selfcheck', question: NINE, model: lines.replace(/^2Na \+ I₂/, 'Na + I₂') }, periodicity).status, 'reworded');
});

// The page then set the nine equations as `$\ce{…}$` math, three spans to a
// line: the changed-equation check reads the spans in the book's Unicode
// print, so the typeset correction reads as the same change as the typed one
// (it had passed as `verbatim`, the TeX read as no equation at all).
test('18.1 printed 3 set as \\ce math, several spans to a line: the balanced first equation reads as a change', { skip }, () => {
  const ce = (eq) => `$\\ce{${eq}}$`;
  const rows = [['2Na + I2 -> 2NaI', '2Na + Se -> Na2Se', '2Na + O2 -> Na2O2'], ['Sr + I2 -> SrI2', 'Sr + Se -> SrSe', '2Sr + O2 -> 2SrO'], ['2Al + 3I2 -> 2AlI3', '2Al + 3Se -> Al2Se3', '4Al + 3O2 -> 2Al2O3']];
  const model = (first) => `${[[first, ...rows[0].slice(1)], ...rows.slice(1)].map((row) => row.map(ce).join(', ')).join(' ')}.`;
  const corrected = judgeKeyedUnit({ type: 'selfcheck', question: NINE, model: model('2Na + I2 -> 2NaI') }, periodicity);
  assert.equal(corrected.status, 'diverges');
  assert.match(corrected.detail, /2Na \+ I₂ ⟶ 2NaI/);
  assert.notEqual(judgeKeyedUnit({ type: 'selfcheck', question: NINE, model: model('Na + I2 -> 2NaI') }, periodicity).status, 'diverges');
  // Any other typeset row changed is caught the same way.
  assert.equal(judgeKeyedUnit({ type: 'selfcheck', question: NINE, model: model('Na + I2 -> 2NaI').replace('Na2O2', 'Na2O') }, periodicity).status, 'diverges');
});

// Set as `\ce` math, 18.2's aluminum model answer prints the source's
// "Sinter" equation, which the source runs into the sentence after it ("…
// + 3H 2 O ( g ) Dissolve in Na _3 AlF _6 ( l ) and electrolyze: …"): the
// source side is read with that sentence set apart, so the source's own
// equation is not "an equation the source does not print"; a changed one is.
test('18.2 printed 3 set as \\ce math: the source\'s equation before a sentence is read as printed', { skip }, () => {
  const question = 'Describe the production of metallic aluminum by electrolytic reduction.';
  const model = (sinter) => `Extract from ore: $\\ce{AlO(OH)(s) + NaOH(aq) + H2O(l) -> Na[Al(OH)4](aq)}$ Recover: $\\ce{2Na[Al(OH)4](s) + H2SO4(aq) ->}$ $\\ce{2Al(OH)3(s) + Na2SO4(aq) + 2H2O(l)}$ Sinter: $\\ce{${sinter}}$ Dissolve in Na₃AlF₆(*l*) and electrolyze: $\\ce{Al^3+ + 3e- -> Al(s)}$.`;
  assert.notEqual(judgeKeyedUnit({ type: 'selfcheck', question, model: model('2Al(OH)3(s) -> Al2O3(s) + 3H2O(g)') }, preparation).status, 'diverges');
  assert.equal(judgeKeyedUnit({ type: 'selfcheck', question, model: model('2Al(OH)3(s) -> Al2O3(s) + 3H2O(l) + O2(g)') }, preparation).status, 'diverges');
});
