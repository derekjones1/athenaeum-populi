// The lints the readings of Chemistry 2e 12.7–13.2 asked for (chemistry-ch13.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import { shortcodes } from '../lib/content.mjs';
import { CH13_LINTS, CH13_LINTS_ON, appendixLinkImperative, markupInDescription, repeatedSentenceInStem, uprightStateSymbolsInBody, uprightStateSymbolsInStems } from './chemistry-ch13.mjs';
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

test('every lint that is on runs on a Chemistry page and nowhere else', () => {
  for (const name of CH13_LINTS_ON) assert.ok(CH13_LINTS[name], name);
  const page = '---\ntitle: X\ndescription: "K_c"\n---\n\nBody.\n';
  assert.equal(lintLeaks(page, CHEM).errors.filter((e) => /description is plain text/.test(e)).length, 1);
  assert.deepEqual(lintLeaks(page, 'content/life-health-sciences/biology/01-x/01-x.md').errors.filter((e) => /description is plain text/.test(e)), []);
  assert.equal(lintLeaks('| Sb₂S₃(s) | −174.89 |\n', CHEM).errors.filter((e) => /state symbol upright/.test(e)).length, 1, 'the body lint is on');
});
