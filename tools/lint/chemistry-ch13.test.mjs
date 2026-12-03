// The lints the readings of Chemistry 2e 12.7–13.2 asked for (chemistry-ch13.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import { shortcodes } from '../lib/content.mjs';
import { CH13_LINTS, CH13_LINTS_ON, appendixLinkImperative, directionOptions, markupInDescription, repeatedSentenceInStem, symbolGivenNumber, symbolGivenNumberInMath, uprightStateSymbolsInBody, uprightStateSymbolsInStems } from './chemistry-ch13.mjs';
import { lintLeaks } from './lints-leaks.mjs';

const KINDS = ['fillin', 'multiplechoice', 'textin', 'selfcheck', 'sortbins'];
const itemsOf = (text) => KINDS.flatMap((kind) => [...shortcodes(text, kind)].map((sc) => ({ kind, ...sc }))).sort((a, b) => a.index - b.index);
const run = (lint, text) => lint(text, itemsOf(text));
const fillin = (question) => `{{< fillin\n  question="${question}"\n  answer="0.038"\n  answerForm="sig-figs:2 last-digit:0"\n  hint="h"\n>}}\n`;
const textin = (question) => `{{< textin\n  question="${question}"\n  answer="x"\n  hint="h"\n>}}\n`;
const D = '[Appendix D](/physical-sciences/chemistry/appendices/d-fundamental-physical-constants/)';
const G = '[Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/)';
const CHEM = 'content/physical-sciences/chemistry/13-fundamental-equilibrium-concepts/02-equilibrium-constants.md';

test('an appendix link in a stem is in the source\'s words or one parenthesis; an added imperative is refused', () => {
  assert.equal(run(appendixLinkImperative, fillin(`What is $K_P$? Use the value of $R$ in ${D}. Enter the value of $K_P$.`)).length, 1, '13.2 as drafted');
  assert.equal(run(appendixLinkImperative, fillin(`Refer to [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/) for solubility products for calcium salts. Which is most soluble?`)).length, 0, '15.1 printed 21: the source\'s own sentence, its link on the words the source links');
  assert.equal(run(appendixLinkImperative, fillin(`What is the rate? (The factor for gallons is in [Appendix C](/physical-sciences/chemistry/appendices/c-units-and-conversion-factors/); use the standard enthalpies of formation in ${G}, with the water formed as a gas.)`)).length, 1, '9.5: an imperative inside the parenthesis');
  assert.equal(run(appendixLinkImperative, textin(`Look up the constant in ${D}.`)).length, 1);
  assert.deepEqual(run(appendixLinkImperative, [
    fillin(`What is $K_P$? (The gas constant is in ${D}.) Enter the value of $K_P$.`),
    fillin(`Using the data in ${G}, calculate the standard enthalpy change.`),
    fillin(`The $\\Delta H^\\circ_\\text{f}$ values may be found in ${G}.`),
    fillin('What is $K_P$ at 30 °C? (See [Appendix E](/physical-sciences/chemistry/appendices/e-water-properties/).) Enter the value.'),
    textin('Use the [periodic table](/physical-sciences/chemistry/appendices/a-the-periodic-table/) to give the name and symbol.'),
  ].join('\n')), [], 'a parenthesis, the source\'s words, "See", and a phrase linked');
});

test('a state symbol in a fill-in, multiple-choice, or self-check stem is italic; a text-in stem and math are not read', () => {
  assert.equal(run(uprightStateSymbolsInStems, fillin('A flask holds 0.0500 mol of NO(g) and 0.0155 mol of Cl₂(g).')).length, 1, '13.2 as drafted');
  assert.match(run(uprightStateSymbolsInStems, '{{< selfcheck question="Write the reaction of Mg(OH)₂(s) with HClO₄(aq)." hint="h" >}}\nx\n===CHECKS===\nx\n{{< /selfcheck >}}\n')[0].message, /Mg\(OH\)₂\(\*s\*\)/, '4.2');
  assert.equal(run(uprightStateSymbolsInStems, '{{< multiplechoice question="Which? E(g) ⟶ E⁺(g) + e⁻." answer="O" hint="h" >}}\nO\nS\n{{< /multiplechoice >}}\n').length, 1, '6.5');
  assert.deepEqual(run(uprightStateSymbolsInStems, [
    fillin('A flask holds 0.0500 mol of NO(*g*) and 230 g of SO₃(*g*); $\\ce{H2O(l) <=> H2O(g)}$.'),
    fillin('Which element(s) and the sample(s) of A (as drafted)?'),
    textin('Write the equilibrium expression for SO₃(g) ⇌ SO₂(g).'),
  ].join('\n')), [], 'italic, math, an English plural, and a text-in stem');
});

test('a state symbol in body prose is italic; items, math, and the footer are not read', () => {
  assert.equal(uprightStateSymbolsInBody('| Sb₂S₃(s) | −174.9 |\n').length, 1, 'Appendix G');
  assert.deepEqual(uprightStateSymbolsInBody(`Water, H₂O(*l*), and $\\ce{NO(g)}$.\n\n${textin('SO₃(g)?')}\n<small>NO(g) in the footer.</small>\n`), []);
});

test('a front-matter description is plain text', () => {
  assert.equal(markupInDescription('---\ntitle: Equilibrium Constants\ndescription: "The constants K_c and K_P."\n---\n\nBody.\n').length, 1, '13.2 as drafted');
  assert.equal(markupInDescription('---\ntitle: X\ndescription: "The constant $K$ and \\\\ce."\n---\n').length, 1);
  assert.deepEqual(markupInDescription('---\ntitle: X\ndescription: "The constants Kc and KP, sp² and sp³."\n---\n\nThe $K_c$ in the body.\n'), []);
  assert.deepEqual(markupInDescription('---\ntitle: X\n---\n'), [], 'no description');
});

test('no sentence of a stem is repeated back to back', () => {
  assert.equal(run(repeatedSentenceInStem, fillin('A catalyst lowers $E_a$. What is the activation energy? What is the activation energy? ')).length, 1, '12.7 as drafted');
  assert.deepEqual(run(repeatedSentenceInStem, fillin('What is the activation energy? Enter the activation energy in kilojoules. What is the activation energy?')), [], 'repeated, but not back to back');
  assert.deepEqual(run(repeatedSentenceInStem, fillin('What is the rate. What is the rate? Enter it.')), [], 'different sentences');
});

test('a symbol given a number is the symbol in math and the relation and number in prose', () => {
  assert.equal(symbolGivenNumber('K_c = 17').fix, '$K_c$ = 17', 'the form 13.2 did not take');
  assert.equal(symbolGivenNumber('Z = 11').fix, '$Z$ = 11', 'the playbook\'s own old example');
  assert.equal(symbolGivenNumber('c = -10').fix, '$c$ = −10', 'the minus sign becomes U+2212');
  assert.equal(symbolGivenNumber('K_P = 4.50 \\times 10^{-5}').fix, '$K_P$ = $4.50 \\times 10^{-5}$', 'a power of ten keeps its own span');
  assert.equal(symbolGivenNumber('\\Delta H < 0').fix, '$\\Delta H$ < 0');
  assert.equal(symbolGivenNumber('l \\geq 1').fix, '$l$ ≥ 1');
  assert.equal(symbolGivenNumber('P^* \\approx 0').fix, '$P^*$ ≈ 0');
  assert.equal(symbolGivenNumber('k_{-1} = 5').fix, '$k_{-1}$ = 5', 'a minus sign inside a subscript is no arithmetic');
  for (const expression of ['Q_c = K_c', 'n = 1, 2, 3', 'm_l = -1, 0, +1', '2l + 1 = 5', '1660/4 = 415', '1 + 2 = 3', 'm_s = +\\frac{1}{2}', 'q = c \\times m \\times \\Delta T', 'K_c = 0.64 = Q_c', 'Q_c < K_c \\ (0.040 < 0.64)', '\\ln k', 'x', '1.00 - 0.7576 = 0.2424', '\\theta = 25.25^\\circ', 'T = 800\\ {}^\\circ\\text{C}']) {
    assert.equal(symbolGivenNumber(expression), null, expression);
  }
  assert.equal(symbolGivenNumberInMath('An orbital with $n = 3$ and $l = 1$.\n').length, 2, 'chapter 6 before the sweep');
  assert.match(symbolGivenNumberInMath(fillin('The reaction has $K_c = 17$. Enter $Q_c$.'))[0].message, /\$K_c\$ = 17/, 'a stem');
  assert.deepEqual(symbolGivenNumberInMath([
    'An orbital with $n$ = 3; $K_P$ = $4.50 \\times 10^{-5}$; $Q_c = K_c$.',
    '$$K_c = 0.64$$',
    '{{< fillin\n  question="What is $x$?"\n  answer="3"\n  answerDisplay="$x = 3$"\n  hint="h"\n>}}',
    'In code: `$n = 3$`.',
  ].join('\n\n')), [], 'the house form, display math, an answerDisplay, and code');
});

test('a direction choice offers one of three pairs, in order, and a third option only "no shift"', () => {
  const choice = (...options) => `{{< multiplechoice question="In which direction will the system proceed to reach equilibrium?" answer="${options[0]}" hint="h" >}}\n${options.join('\n')}\n{{< /multiplechoice >}}\n`;
  for (const options of [['forward', 'reverse'], ['left', 'right'], ['toward the reactants', 'toward the products'], ['left', 'right', 'no shift']]) {
    assert.deepEqual(run(directionOptions, choice(...options)), [], options.join(', '));
  }
  for (const options of [['reverse', 'forward'], ['right', 'left'], ['toward the products', 'toward the reactants'], ['forward', 'left'], ['to the left', 'to the right'], ['forward', 'backward'], ['left', 'right', 'no change'], ['left', 'right', 'neither'], ['left', 'no shift', 'right']]) {
    assert.equal(run(directionOptions, choice(...options)).length, 1, options.join(', '));
  }
  assert.deepEqual(run(directionOptions, choice('left', 'right', 'top', 'bottom')), [], 'a place in a figure, not a direction');
  assert.deepEqual(run(directionOptions, choice('increases', 'decreases')), []);
});

test('every lint that is on runs on a Chemistry page and nowhere else', () => {
  for (const name of CH13_LINTS_ON) assert.ok(CH13_LINTS[name], name);
  const page = '---\ntitle: X\ndescription: "K_c"\n---\n\nBody.\n';
  assert.equal(lintLeaks(page, CHEM).errors.filter((e) => /description is plain text/.test(e)).length, 1);
  assert.deepEqual(lintLeaks(page, 'content/life-health-sciences/biology/01-x/01-x.md').errors.filter((e) => /description is plain text/.test(e)), []);
  assert.equal(lintLeaks('| Sb₂S₃(s) | −174.89 |\n', CHEM).errors.filter((e) => /state symbol upright/.test(e)).length, 1, 'the body lint is on');
  assert.equal(lintLeaks('The shell with $n = 3$.\n', CHEM).errors.filter((e) => /symbol and its number in one math span/.test(e)).length, 1, 'the notation lint is on');
  assert.deepEqual(lintLeaks('The shell with $n = 3$.\n', 'content/math/precalculus/01-x/01-x.md').errors.filter((e) => /symbol and its number/.test(e)), [], 'and only on Chemistry');
});

test('symbol-given-number-in-math reads ≪ and ≫ (\\ll, \\gg) against a number (14.3, December 1, 2026)', () => {
  assert.equal(symbolGivenNumber('x \\ll 0.25').fix, '$x$ ≪ 0.25');
  assert.equal(symbolGivenNumber('x ≪ 0.5').fix, '$x$ ≪ 0.5');
  assert.equal(symbolGivenNumber('x \\gg 0.010').fix, '$x$ ≫ 0.010');
  assert.equal(symbolGivenNumber('K_\\text{b} \\gg K_\\text{a}'), null, 'a symbol on each side stays all math');
  assert.equal(symbolGivenNumber('8.6 \\times 10^{-6} \\ll 0.15'), null, 'a number on each side is no symbol given a number');
  assert.equal(symbolGivenNumber('\\text{if } x \\ll 0.15\\ M\\text{, then } (0.15 - x) \\approx 0.15'), null);
  assert.equal(symbolGivenNumberInMath('Since $x \\ll 0.25$, the change is neglected.\n').length, 1);
  assert.deepEqual(symbolGivenNumberInMath('Since $x$ ≪ 0.25, the change is neglected.\n'), []);
});

test('L1 (16.3, 16.4): the source\'s own "Use … in Appendix G" before its own link passes; an added imperative is still refused', () => {
  const S163 = 'content/physical-sciences/chemistry/16-thermodynamics/03-the-second-and-third-laws-of-thermodynamics.md';
  const S164 = 'content/physical-sciences/chemistry/16-thermodynamics/04-free-energy.md';
  const lint = (text, filename) => appendixLinkImperative(text, itemsOf(text), filename);
  // 16.3's printed 29 (CNXML line 301), and 16.4's printed 33 lead-in and the Check Your Learnings of Examples 1, 5, 7.
  assert.deepEqual(lint(fillin(`Use the standard entropy data in ${G} to determine the change in entropy for the following reaction. The process occurs at the standard conditions and 25 °C: $\\ce{C(s, graphite) + O2(g) -> CO2(g)}$. Enter the entropy change in J/K.`), S163), []);
  for (const own of ['Use the standard free energy of formation data in', 'Use standard enthalpy and entropy data from', 'Use the information in', 'Use the thermodynamic data provided in']) {
    assert.deepEqual(lint(fillin(`${own} ${G} to calculate it. Enter the value.`), S164), [], own);
  }
  // An imperative the page adds, on the same page, is still refused…
  assert.equal(lint(fillin(`What is $\\Delta S^\\circ$? Use the values in ${G}. Enter the entropy change in J/K.`), S163).length, 1);
  // …and the source's words before ANOTHER appendix than the one it links are no licence.
  assert.equal(lint(fillin(`Use the standard entropy data in ${D} to determine it.`), S163).length, 1);
  // With no page to read the source through, the lint refuses as before.
  assert.equal(lint(fillin(`Use the standard entropy data in ${G} to determine it.`)).length, 1);
});
