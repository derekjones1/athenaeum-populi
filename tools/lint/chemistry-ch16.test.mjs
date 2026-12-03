// The lints the readings of Chemistry 2e 16.3–16.4 asked for (chemistry-ch16.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { shortcodes } from '../lib/content.mjs';
import { CH16_LINTS, CH16_LINTS_ON, closingNamesSymbol, entropyUnitForm, equilibriumSymbolCase, keyNumbers, keyOnLinkedPage, linkedChemistryFile, texAsText, unlinkedSectionInStem } from './chemistry-ch16.mjs';
import { lintLeaks } from './lints-leaks.mjs';

const CHEM = 'content/physical-sciences/chemistry/16-thermodynamics/04-free-energy.md';
const itemsOf = (text) => ['fillin', 'textin', 'multiplechoice', 'selfcheck'].flatMap((kind) => [...shortcodes(text, kind)].map((sc) => ({ kind, ...sc })));
const fillin = (question, answer = '-237.1', extra = '') => `{{< fillin\n  question="${question}"\n  answer="${answer}"\n  answerForm="sig-figs:4"${extra}\n>}}\n`;

test('a plain "Section N.M" in an exercise stem, or a plural "Sections" in the body, whose page exists is a link', () => {
  const sections = new Map([['5.3', 'Enthalpy'], ['13.2', 'Equilibrium Constants'], ['16.4', 'Free Energy']]);
  const run = (text) => unlinkedSectionInStem(text, [], CHEM, { sections });
  assert.equal(run(fillin('Use the values of Section 5.3 Enthalpy. Enter ΔH° in kJ.')).length, 1, 'a stem');
  assert.match(run(fillin('Use Section 13.2. Enter K.'))[0].message, /\[Section 13\.2 Equilibrium Constants\]/);
  assert.equal(run('The chapters on thermochemistry and equilibrium are resolved to Sections 5.3 and 13.2.\n').length, 1, 'plural in the body');
  assert.match(run('As Sections 5.3, 10.3, and 13.2 show.\n')[0].message, /Section 5\.3, Section 13\.2/, 'only the pages that exist');
  assert.deepEqual(run([
    fillin('Use the values of [Section 5.3 Enthalpy](/physical-sciences/chemistry/05-thermochemistry/03-enthalpy/). Enter ΔH° in kJ.'),
    fillin('Use the values of Section 17.1 Review. Enter ΔH° in kJ.'),
    fillin('Enter ΔH° in kJ.', '-237.1', '\n  hint="The values are in Section 5.3 Enthalpy."'),
    'The body names Section 5.3 Enthalpy (the body is chemistry-ch12c.mjs\'s lint).',
    'The source’s Sections 5.3 and 13.2.',
    '<small>Changes: the references resolved to Sections 5.3 and 13.2; the hint names Section 5.3 Enthalpy.</small>',
  ].join('\n')), [], 'a link, a page not yet written, a hint, the singular in the body, the source\'s, and the footer');
  assert.deepEqual(run('---\ntitle: X\nsource_section: "16.4"\n---\n' + fillin('Use Section 16.4. Enter K.')), [], 'the page\'s own section');
});

test('the entropy unit is J/(mol K) outside display math', () => {
  for (const unit of ['J/mol·K', 'J/mol⋅K', 'J/K·mol', 'J/mol K', 'J/mol-K', 'J/mol/K', 'J/K mol', 'J mol⁻¹ K⁻¹', 'J K⁻¹ mol⁻¹', 'kJ/mol·K', 'kJ/K mol']) {
    assert.equal(entropyUnitForm(`The entropy is 188.8 ${unit} at 298 K.\n`).length, 1, unit);
  }
  assert.equal(entropyUnitForm('| $S^\\circ$ ($\\text{J}\\ \\text{K}^{-1}\\ \\text{mol}^{-1}$) |\n').length, 1, 'Appendix G\'s heading');
  assert.equal(entropyUnitForm('$188.8\\ \\text{J/mol}\\cdot\\text{K}$ and $70.0\\ \\text{J/mol K}$\n').length, 2, 'inline math');
  assert.equal(entropyUnitForm(fillin('With S° = 70.0 J/mol·K, enter ΔS° in J/K.', '-118.8', '\n  hint="Use 188.8 J/K·mol."')).length, 2, 'a stem and a hint');
  assert.deepEqual(entropyUnitForm([
    'The entropy is 188.8 J/(mol K), the heat capacity 75.3 J/(mol K), and ΔS 118.8 J/K; ΔH is −285.8 kJ/mol K₂SO₄ ...',
    '$$\\Delta S = (1\\ \\text{mol})188.8\\ \\text{J/mol}\\cdot\\text{K} - 70.0\\ \\text{J/mol K}$$',
    '$188.8\\ \\text{J/(mol K)}$ and $-285.8\\ \\text{kJ/mol}\\ \\ce{K2SO4}$',
    '<small>Changes: the unit written J/(mol K) where the source prints J/K·mol or J/mol/K.</small>',
  ].join('\n\n')), [], 'the form, J/K, a formula after kJ/mol, a display, and the footer');
  assert.equal(texAsText('\\text{J}\\ \\text{mol}^{-1}\\ \\text{K}^{-1}'), 'J mol⁻¹ K⁻¹');
});

test('the equilibrium symbols keep the case Section 13.2 defines', () => {
  for (const tex of ['$K_p$', '$Q_C$', '$K_C$', '$Q_p$', '$K_{p}$', '$K_\\text{p}$', '$K_{\\text{p}} = 4.5$']) assert.equal(equilibriumSymbolCase(`At equilibrium ${tex} holds.\n`).length, 1, tex);
  assert.equal(equilibriumSymbolCase('Write it as Kp.\n').length, 1, 'plain text');
  assert.deepEqual(equilibriumSymbolCase([
    'The constants $K_c$, $Q_c$, $K_P$, $Q_P$, $K_{c1}$, $K_{c\'}$, $K_\\text{sp}$, and Kc, KP, Qc in plain text.',
    '| KC₂H₃O₂, potassium acetate | KCl |',
    '<small>Changes: the equilibrium constants the source writes $Q_C$ and $K_p$ written $Q_c$ and $K_P$.</small>',
  ].join('\n')), [], 'the book\'s symbols, a formula, and the footer');
});

test('a fill-in\'s key printed on a page its stem links to (outside its tables)', () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'ch16-'));
  mkdirSync(path.join(dir, 'appendices'));
  const appendix = 'appendices/g-standard-thermodynamic-properties-for-selected-substances';
  writeFileSync(path.join(dir, `${appendix}.md`), '---\ntitle: G\n---\n\n| H₂O(l) | −237.1 | 70.0 |\n\n*Source note:* the source prints −237.2 for the free energy, and 16.4\'s exercise keys −228.6.\n');
  const link = `[Appendix G](/physical-sciences/chemistry/${appendix}/)`;
  const run = (text) => keyOnLinkedPage(text, itemsOf(text), CHEM, { contentRoot: dir });
  const hit = run(fillin(`Use ${link}. Enter ΔG° in kJ.`, '-228.6'));
  assert.equal(hit.length, 1, 'the Source note prints the key');
  assert.match(hit[0].message, /228\.6.*appendices\/g-standard.*:7/);
  assert.equal(run(fillin(`Use ${link}. Enter ΔG° in kJ.`, '-228.6', '\n  answerDisplay="$-228.6\\ \\text{kJ}$"')).length, 1, 'a hyphen key against a Unicode minus');
  assert.deepEqual(run(fillin(`Use ${link}. Enter ΔG° in kJ.`, '-237.1')), [], 'a table cell is the datum, not a leak');
  assert.deepEqual(run(fillin(`Use ${link}. Enter ΔG° in kJ.`, '228.6')), [], 'the positive key: the page prints −228.6');
  assert.deepEqual(run(fillin(`Use ${link}. Enter ΔG° in kJ.`, '70', '\n  answerForm="sig-figs:2"')), [], 'two figures are too few to read');
  assert.deepEqual(run(fillin('Enter ΔG° in kJ.', '-228.6')), [], 'no link');
  assert.equal(linkedChemistryFile('https://openstax.org/x', dir), null);
  assert.deepEqual(keyNumbers({ answer: '2.32\\times10^{8}', answerForm: 'sig-figs:3' }).map((k) => k.number), ['2.32']);
});

test('the lints that are on run on a Chemistry page and nowhere else; the measured ones do not run', () => {
  for (const name of CH16_LINTS_ON) assert.ok(CH16_LINTS[name], name);
  assert.deepEqual([...CH16_LINTS_ON].sort(), ['closing-names-symbol', 'entropy-unit-form', 'equilibrium-symbol-case', 'unlinked-section-in-stem']);
  const page = 'At equilibrium $K_p$ holds, and S° is 188.8 J/mol·K.\n';
  assert.equal(lintLeaks(page, CHEM).errors.filter((e) => /the book's symbol is/.test(e)).length, 1);
  assert.deepEqual(lintLeaks(page, 'content/math/precalculus/01-x/01-x.md').errors.filter((e) => /the book's symbol is/.test(e)), []);
  assert.equal(lintLeaks(page, CHEM).errors.filter((e) => /entropy and heat-capacity unit/.test(e)).length, 1, 'entropy-unit-form is on');
});

test('entropy-unit-form reads every Chemistry page but an appendix', () => {
  const heading = '| $S^\\circ$ ($\\text{J}\\ \\text{K}^{-1}\\ \\text{mol}^{-1}$) |\n';
  assert.equal(entropyUnitForm(heading, [], CHEM).length, 1);
  assert.equal(entropyUnitForm(heading, [], 'content/physical-sciences/chemistry/knowledge-check-12-15.md').length, 1, 'a Knowledge Check is read');
  assert.deepEqual(entropyUnitForm(heading, [], 'content/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances.md'), []);
  assert.deepEqual(lintLeaks(heading, 'content/physical-sciences/chemistry/appendices/d-fundamental-physical-constants.md').errors.filter((e) => /writes the unit/.test(e)), []);
});

test('a closing names its quantity in words: "Enter $…$" is refused, a unitless constant keeps "Enter the value of $K$"', () => {
  const run = (text) => closingNamesSymbol(text, itemsOf(text));
  assert.equal(run(fillin('What can you say about $\\Delta S_\\text{univ}$? Enter $\\Delta S_\\text{univ}$ for the freezing at −10.00 °C in J/K.')).length, 1, 'a symbol alone, a decimal inside the sentence');
  assert.match(run(fillin('Calculate the change. Enter $\\Delta G^\\circ$ in kilojoules.'))[0].message, /names its quantity in words/);
  assert.deepEqual(run([
    fillin('Calculate the constant. Enter the value of $K_\\text{sp}$.'),
    fillin('Calculate the heat. Enter the heat, $q$, in kilojoules.'),
    fillin('Find the frequency. Enter the frequency in $\\text{s}^{-1}$.'),
    fillin('Fill the row. Enter the change for SO₂ in terms of $x$.'),
    fillin('Enter the entropy change of the universe for the freezing at −10.00 °C in J/K.'),
  ].join('\n')), [], 'the constant, a symbol after its words, a unit in math, a change in x, and words');
  assert.ok(CH16_LINTS_ON.includes('closing-names-symbol'), 'on');
  assert.equal(lintLeaks(`---\ntitle: X\n---\n${fillin('Enter $\\Delta G^\\circ$ in kilojoules.')}`, CHEM).errors.filter((e) => /names its quantity in words/.test(e)).length, 1);
});
