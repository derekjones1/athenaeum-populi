// The gate work deferred to chapter 18 of Chemistry (chemistry-ch18.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { shortcodes } from '../lib/content.mjs';
import { lintLeaks } from './lints-leaks.mjs';
import { CH18_LINTS, CH18_LINTS_ON, equationSpecies, linkedKeyReading, linkedText, spectatorIonsReading } from './chemistry-ch18.mjs';

const CHEM = 'content/physical-sciences/chemistry/17-electrochemistry/03-electrode-and-cell-potentials.md';
const itemsOf = (text) => ['fillin', 'textin', 'multiplechoice', 'selfcheck'].flatMap((kind) => [...shortcodes(text, kind)].map((sc) => ({ kind, ...sc }))).sort((a, b) => a.index - b.index);

test('spectator-ions-closing and stem-link-prints-key are on (0 hits each, December 9, 2026; 18.2 and 17.6 cleared by their footers)', () => {
  assert.deepEqual([...CH18_LINTS_ON], ['spectator-ions-closing', 'stem-link-prints-key']);
  for (const name of ['spectator-ions-closing', 'stem-link-prints-key']) assert.ok(CH18_LINTS[name], name);
  const page = '{{< textin\n  question="Determine the cell reaction for a cell of a cadmium electrode in 1 *M* cadmium nitrate and an aluminum electrode in 1 *M* aluminum nitrate. Enter the cell reaction."\n  answer="3Cd(s) + 2Al³⁺(aq) ⟶ 3Cd²⁺(aq) + 2Al(s)"\n  answerForm="equation"\n>}}\n';
  assert.equal(lintLeaks(page, CHEM).errors.filter((e) => /omitting spectator ions/.test(e)).length, 1, 'run on a Chemistry page');
  assert.deepEqual(lintLeaks(page, 'content/math/precalculus/01-x/01-x.md').errors.filter((e) => /omitting spectator ions/.test(e)), [], 'and on no other book');
});

// Playbook "Formulas and equations", "An equation's `accept`": an equation
// item whose stem names whole salts and whose key shows ions closes "…,
// omitting spectator ions." (17.3 printed 25).
test('an equation item whose stem names a whole salt and whose key shows its ion closes "omitting spectator ions" (17.3 printed 25)', () => {
  const textin = (question, answer) => `{{< textin\n  question="${question}"\n  answer="${answer}"\n  answerForm="equation"\n>}}\n`;
  const run = (text) => CH18_LINTS['spectator-ions-closing'](text, itemsOf(text), CHEM);
  const stem = 'Determine the cell reaction for a cell made from an anode half-cell containing a cadmium electrode in 1 *M* cadmium nitrate and a cathode half-cell consisting of an aluminum electrode in 1 *M* aluminum nitrate solution.';
  const key = '3Cd(s) + 2Al³⁺(aq) ⟶ 3Cd²⁺(aq) + 2Al(s)';
  // Failing: 17.3 printed 25 before the closing.
  const before = run(textin(`${stem} Enter the cell reaction.`, key));
  assert.equal(before.length, 1, 'a salt by name, its ion in the key');
  assert.match(before[0].message, /cadmium nitrate.*Cd²⁺|Al³⁺/);
  // Passing: the closing.
  assert.deepEqual(run(textin(`${stem} Enter the cell reaction, omitting spectator ions.`, key)), [], '17.3 after');
  // A salt by formula (Knowledge Check 16–17).
  const kc = 'A galvanic cell has a chromium wire in a 1 *M* CrCl₃ solution and a copper wire in 1 *M* CuCl₂. Write the equation for the overall cell reaction.';
  assert.equal(run(textin(kc, '2Cr(s) + 3Cu²⁺(aq) ⟶ 2Cr³⁺(aq) + 3Cu(s)')).length, 1, 'CrCl₃ beside Cr³⁺');
  // Nearest innocent: a cell schematic names only ions; a salt the key prints whole; an ion's own formula.
  assert.deepEqual(run(textin('Write a balanced equation for the cell reaction of the following cell: Mg(*s*) | Mg²⁺(*aq*) ‖ Cu²⁺(*aq*) | Cu(*s*).', 'Mg(s) + Cu²⁺(aq) ⟶ Mg²⁺(aq) + Cu(s)')), [], 'only ions in the stem');
  assert.deepEqual(run(textin('Write the dissolution equation for the following slightly soluble compound: Ag₂SO₄. Enter the dissolution equation.', 'Ag₂SO₄(s) ⇌ 2Ag⁺(aq) + SO₄²⁻(aq)')), [], 'the salt is a species of the key');
  assert.deepEqual(run(textin('Balance the following equation according to the half-reaction method: MnO₄²⁻(*aq*) ⟶ MnO₄⁻(*aq*) + MnO₂(*s*) (in base).', '3MnO₄²⁻(aq) + 2H₂O(l) ⟶ 2MnO₄⁻(aq) + 4OH⁻(aq) + MnO₂(s)')), [], 'MnO₄ inside an ion is no salt');
  assert.deepEqual(run(textin('Complete and balance the following half-reaction: [Ag(NH₃)₂]⁺(*aq*) ⟶ Ag(*s*) + NH₃(*aq*). Type an electron as e-.', '[Ag(NH₃)₂]⁺(aq) + e⁻ ⟶ Ag(s) + 2NH₃(aq)')), [], 'a complex ion is no salt');
  assert.deepEqual(run(textin('Copper reacts with nitric acid, HNO₃. Enter the equation in the form of the example’s, with HNO₃(*aq*) and H⁺(*aq*) among the reactants.', 'Cu(s) + 2H⁺(aq) + 2HNO₃(aq) ⟶ Cu²⁺(aq) + 2NO₂(g) + 2H₂O(l)')), [], 'an acid and H⁺: the 17.1 rule, not this one');
  // The ionic forms are their own: reported, not counted.
  const ionic = (closing) => { const text = textin(`From the balanced molecular equation, write the complete ionic and net ionic equations for the following: Pb(NO₃)₂(*aq*) + H₂SO₄(*aq*) ⟶ PbSO₄(*s*) + 2HNO₃(*aq*). ${closing}`, 'Pb²⁺(aq) + SO₄²⁻(aq) ⟶ PbSO₄(s)'); return { hits: run(text), reading: spectatorIonsReading(itemsOf(text)[0]) }; };
  assert.deepEqual(ionic('Enter the net ionic equation.').hits, []);
  assert.equal(ionic('Enter the net ionic equation.').reading.form, 'net-ionic');
  assert.equal(ionic('Enter the complete ionic equation.').reading.form, 'complete-ionic');
  assert.equal(ionic('Enter the equation.').hits.length, 1, 'the same stem without the ionic closing');
  // 18.2 (December 9, 2026): molten lithium chloride. The overall equation is a hit (2LiCl(l) is a second right
  // answer); a half-reaction is written in ions by definition and is reported, not counted.
  const molten = (closing, answer) => { const text = textin(`Give balanced equations for the overall reaction in the electrolysis of molten lithium chloride and for the reactions occurring at the electrodes. ${closing}`, answer); return { hits: run(text), reading: spectatorIonsReading(itemsOf(text)[0]) }; };
  assert.equal(molten('Enter the equation for the overall reaction.', '2Li⁺ + 2Cl⁻ ⟶ 2Li(l) + Cl₂(g)').hits.length, 1, 'the overall equation');
  // The parent's ruling: a closing that names the ion form closes it too, and the message gives both closings.
  assert.deepEqual(molten('Enter the equation for the overall reaction, writing the molten salt as its separate ions.', '2Li⁺ + 2Cl⁻ ⟶ 2Li(l) + Cl₂(g)').hits, [], 'the ion form named');
  assert.equal(molten('Enter the equation for the overall reaction, writing the molten salt as its separate ions.', '2Li⁺ + 2Cl⁻ ⟶ 2Li(l) + Cl₂(g)').reading.form, 'closed');
  assert.match(molten('Enter the equation for the overall reaction.', '2Li⁺ + 2Cl⁻ ⟶ 2Li(l) + Cl₂(g)').hits[0].message, /omitting spectator ions.*as its separate ions/);
  assert.equal(molten('Enter the equation for the overall reaction, writing the ions separately.', '2Li⁺ + 2Cl⁻ ⟶ 2Li(l) + Cl₂(g)').hits.length, 1, 'nearest innocent wording is not the ruled closing');
  assert.deepEqual(molten('Enter the half-reaction at the cathode. Type an electron as e-.', 'Li⁺ + e⁻ ⟶ Li(l)').hits, [], 'a half-reaction');
  assert.equal(molten('Enter the half-reaction at the cathode. Type an electron as e-.', 'Li⁺ + e⁻ ⟶ Li(l)').reading.form, 'half-reaction');
  assert.deepEqual(equationSpecies('2Ag⁺(aq) + Ni(s) ⟶ Ni²⁺(aq) + 2Ag(s)').map((s) => s.formula), ['Ag⁺', 'Ni', 'Ni²⁺', 'Ag']);
});

test('a stem link whose target prints the key: pages counted, appendix table cells reported apart', () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'ch18-'));
  mkdirSync(path.join(dir, 'appendices'));
  mkdirSync(path.join(dir, '09-gases'));
  writeFileSync(path.join(dir, 'appendices/j-solubility-products.md'), '---\ntitle: J\n---\n\n| Substance | K_sp |\n|---|---|\n| AgCl | $1.6 \\times 10^{-10}$ |\n| AgBr | $5.0 \\times 10^{-13}$ |\n\n*Source note:* an exercise of 15.1 keys $1.23 \\times 10^{-8}$ M for silver iodide.\n');
  writeFileSync(path.join(dir, '09-gases/02-ideal-gas-law.md'), '---\ntitle: 9.2\n---\n\n## Standard Conditions {#stp}\n\nAt STP one mole of gas occupies 22.4 L, so the sample fills 270 L.\n\n## Charles\'s Law\n\nThe table lists 270 and 22 for −3 °C; the balloon holds 1.25 L. The precipitate is silver bromide, AgBr. A cooled gas will contract.\n');
  const gases = '[Section 9.2](/physical-sciences/chemistry/09-gases/02-ideal-gas-law/)';
  const run = (text) => CH18_LINTS['stem-link-prints-key'](text, itemsOf(text), CHEM, { contentRoot: dir });
  const read = (text) => linkedKeyReading(text, itemsOf(text), CHEM, { contentRoot: dir });
  const fillin = (question, answer, display) => `{{< fillin\n  question="${question}"\n  answer="${answer}"\n  answerForm="sig-figs:3"\n  answerDisplay="${display}"\n>}}\n`;
  // Failing: the target prints the number with its unit.
  const hit = run(fillin(`Use ${gases}. Enter the volume in liters.`, '270', '$270\\ \\text{L}$'));
  assert.equal(hit.length, 1, '270 L on the linked page');
  assert.match(hit[0].message, /09-gases\/02-ideal-gas-law.*270 L.*line 7/);
  // Nearest innocent: the same number with no unit (9.5's balloon against 9.2's figure, the false hit of key-on-linked-page).
  assert.deepEqual(run(fillin(`Use ${gases}. Enter the volume in liters.`, '22.0', '$22.0\\ \\text{L}$')), [], '22 without its unit');
  assert.deepEqual(run(fillin(`Use ${gases}. Enter the temperature in kelvins.`, '270', '$270\\ \\text{K}$')), [], '270 printed, but not as 270 K');
  // An anchor reads its section only.
  assert.equal(run(fillin(`Use [STP](/physical-sciences/chemistry/09-gases/02-ideal-gas-law/#stp). Enter the volume in liters.`, '270', '$270\\ \\text{L}$')).length, 1, 'in the anchor\'s section');
  assert.deepEqual(run(fillin(`Use [STP](/physical-sciences/chemistry/09-gases/02-ideal-gas-law/#stp). Enter the volume in liters.`, '1.25', '$1.25\\ \\text{L}$')), [], 'outside the anchor\'s section');
  assert.match(linkedText('## A {#a}\n\nx\n\n## B\n\ny\n', 'a').text, /^## A[\s\S]*x\s*$/);
  // A textin's formula and a choice's words.
  const textin = (question, answer) => `{{< textin\n  question="${question}"\n  answer="${answer}"\n  answerForm="formula"\n>}}\n`;
  assert.equal(run(textin(`See ${gases}. Which silver salt precipitates first? Enter its formula.`, 'AgBr')).length, 1, 'a formula on the page');
  const choice = (question, answer, options) => `{{< multiplechoice\n  question="${question}"\n  answer="${answer}"\n>}}\n${options.join('\n')}\n{{< /multiplechoice >}}\n`;
  assert.equal(run(choice(`See ${gases}. What is the precipitate?`, 'silver bromide', ['silver bromide', 'silver chloride'])).length, 1, 'a choice key of six or more letters');
  assert.deepEqual(run(choice(`See ${gases}. Does a cooled gas expand or contract?`, 'contract', ['expand', 'contract'])), [], 'a key the stem prints is the stem\'s words');
  assert.deepEqual(run(choice(`See ${gases}. Is the precipitate a silver salt?`, 'yes', ['yes', 'no'])), [], 'a short common word is not read');
  // An appendix table cell is the item's design: reported, not counted.
  const appendix = textin('Use [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/). Which silver halide is the less soluble? Enter its formula.', 'AgBr');
  assert.deepEqual(run(appendix), [], 'not counted');
  const [reading] = read(appendix);
  assert.ok(reading.appendix && reading.table, 'reported apart, a table cell');
  const appendixNote = (answer, display) => run(fillin('Use [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/). Enter the molar solubility of AgI in moles per liter.', answer, display));
  assert.equal(appendixNote('1.23\\times10^{-8}', '$1.23 \\times 10^{-8}\\ \\text{M}$').length, 1, 'an appendix Source note that prints a key is counted (16.4)');
  assert.deepEqual(appendixNote('1.24\\times10^{-8}', '$1.24 \\times 10^{-8}\\ \\text{M}$'), [], 'another value');
  assert.deepEqual(run(fillin('Enter the volume in liters.', '270', '$270\\ \\text{L}$')), [], 'no link');
});

// 18.2's lithium chloride anode item links Section 17.7, whose display prints
// its key in `\ce` with states ("2Cl-(l) -> Cl2(g) + 2e-"): an equation key is
// compared whole with the target's display equations, states and markup
// folded. The parent's ruling (December 9, 2026): the hit stands where the
// page's footer names the linked section as printing the item's key.
test('an equation key printed in a linked page\'s display: a hit, cleared by a footer that names the section as printing the key', () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'ch18-eq-'));
  mkdirSync(path.join(dir, '17-electrochemistry'));
  writeFileSync(path.join(dir, '17-electrochemistry/07-electrolysis.md'), '---\ntitle: 17.7\n---\n\nThe reactions are:\n\n$$\\begin{array}{l} \\text{anode:} \\\\ \\ce{2Cl-(l) -> Cl2(g) + 2e-} \\\\[6pt] \\text{cathode:} \\\\ \\ce{Na+(l) + e- -> Na(l)} \\end{array}$$\n');
  const stem = 'Give balanced equations for the electrolysis of molten lithium chloride. You may wish to review the chapter on electrochemistry ([Section 17.7 Electrolysis](/physical-sciences/chemistry/17-electrochemistry/07-electrolysis/)) for relevant examples.';
  const textin = (closing, answer) => `{{< textin\n  question="${stem} ${closing}"\n  answer="${answer}"\n  answerForm="equation"\n>}}\n`;
  const page = (body, changes = 'the source’s equations typeset as KaTeX math') => `${body}\n<small>This section is adapted from X. Changes: ${changes}; and the 7 exercises omitted.</small>\n`;
  const run = (text) => CH18_LINTS['stem-link-prints-key'](text, itemsOf(text), 'content/physical-sciences/chemistry/18-representative-metals-metalloids-and-nonmetals/02-occurrence.md', { contentRoot: dir });
  const anode = textin('Enter the half-reaction at the anode. Type an electron as e-.', '2Cl⁻ ⟶ Cl₂(g) + 2e⁻');
  // Failing: the key, states folded, is the display's first equation; no footer says so.
  const hits = run(page(anode));
  assert.equal(hits.length, 1);
  assert.match(hits[0].message, /07-electrolysis.*2Cl⁻ ⟶ Cl₂\(g\) \+ 2e⁻/);
  assert.equal(run(page(textin('Enter the half-reaction at the anode. Type an electron as e-.', '2Cl⁻(l) ⟶ Cl₂(g) + 2e⁻'))).length, 1, 'with the state symbol too');
  // Passing: the footer names Section 17.7 as printing the key.
  assert.deepEqual(run(page(anode, 'the page of Section 17.7 that the exercise’s stem links, print the key of the anode item, which remains as the source asks it')), []);
  // Nearest innocent: another equation; a footer naming another section, or naming 17.7 without "the key".
  assert.deepEqual(run(page(textin('Enter the half-reaction at the cathode. Type an electron as e-.', 'Li⁺ + e⁻ ⟶ Li(l)'))), [], 'not on the page');
  assert.equal(run(page(anode, 'the page of Section 17.3 that the stem links prints the key')).length, 1, 'another section');
  assert.equal(run(page(anode, 'the reference to Section 17.7 linked to that page')).length, 1, 'the section named, not as printing the key');
});
