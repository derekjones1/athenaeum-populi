// The lints the consistency reading of Chemistry 2e 12.5–12.6 asked for (chemistry-ch12c.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import { shortcodes } from '../lib/content.mjs';
import { CH12C_LINTS, CH12C_LINTS_ON, chemistrySections, functionNameOutsideMath, gasConstantUnit, italicQuantityInHeadings, italicSpeciesInItems, punctuationInDisplayMath, punctuationInInlineMath, unlinkedSectionReferences } from './chemistry-ch12c.mjs';
import { lintLeaks } from './lints-leaks.mjs';

const KINDS = ['fillin', 'multiplechoice', 'textin', 'selfcheck', 'sortbins'];
const itemsOf = (text) => KINDS.flatMap((kind) => [...shortcodes(text, kind)].map((sc) => ({ kind, ...sc }))).sort((a, b) => a.index - b.index);
const run = (lint, text, options) => lint(text, itemsOf(text), CHEM, options);
const fillin = (question, hint = 'h') => `{{< fillin\n  question="${question}"\n  answer="0.038"\n  answerForm="sig-figs:2 last-digit:0"\n  hint="${hint}"\n>}}\n`;
const CHEM = 'content/physical-sciences/chemistry/12-kinetics/05-collision-theory.md';

test('an unnamed species in Markdown italics in an item is refused; the molarity, the body, and a text-in quantity are not', () => {
  assert.equal(run(italicSpeciesInItems, fillin('For $\\ce{2A -> B}$, determine the average rate of disappearance of *A*. Enter the rate in mol/L/s.')).length, 1, '12.1');
  assert.equal(run(italicSpeciesInItems, fillin('For $\\ce{A -> B + C}$, enter the rate.', 'Compare [*A*] in two experiments.')).length, 1, 'a hint');
  assert.equal(run(italicSpeciesInItems, '{{< selfcheck question="What happens?" hint="h" >}}\nThe *BC* molecule meets an *A* atom.\n===CHECKS===\nthe A atom\n{{< /selfcheck >}}\n').length, 1, 'a model answer, two letters');
  assert.equal(run(italicSpeciesInItems, '{{< multiplechoice question="Which?" answer="*A*" hint="h" >}}\n*A*\nB\n{{< /multiplechoice >}}\n').length, 1, 'an option');
  assert.equal(run(italicSpeciesInItems, fillin('Use $T$ = 300 K: at what *T* does it double?')).length, 1, 'an italic quantity in an item is math, so it is refused too');
  assert.deepEqual(run(italicSpeciesInItems, fillin('A 0.10 *M* solution of A decomposes. Enter the rate of disappearance of A in mol/L/s.')), [], 'the molarity, and an upright species');
  assert.deepEqual(run(italicSpeciesInItems, `The reactants, *A* + *B*, collide.\n\n${fillin('Enter the rate of A in mol/L/s.')}`), [], 'the body keeps the source\'s italics');
  assert.deepEqual(run(italicSpeciesInItems, '{{< textin\n  question="A sample dissolved in CS₂ (*K*<sub>b</sub> = 2.34 °C/*m*): what is the formula?"\n  answer="S₈"\n  hint="h"\n>}}\n'), [], 'a text-in stem is prose: a subscripted quantity is italic HTML (11.4)');
});

test('the headings of the table an item names are read, a body table\'s are not', () => {
  const table = '| Time (s) | [*A*] (*M*) |\n|---|---|\n| 0.0 | 1.00 |\n\n';
  const sideways = '| Time (s) | 0.0 | 5.0 |\n|---|---|---|\n| [*A*] (*M*) | 1.00 | 0.775 |\n\n';
  const named = fillin('Graph the following data, shown in the table above. Enter the rate in mol/L/s.');
  assert.equal(run(italicSpeciesInItems, `${table}${named}`).length, 1, '12.4');
  assert.equal(run(italicSpeciesInItems, `${sideways}${named}`).length, 1, '12.1: a table on its side has its headings down the first column');
  assert.deepEqual(run(italicSpeciesInItems, `${table}${fillin('Enter the rate of A in mol/L/s.')}`), [], 'an item that does not name the table');
  assert.deepEqual(run(italicSpeciesInItems, `${table.replace('[*A*]', '[A]')}${named}`), []);
});

test('a quantity symbol in a table heading or a caption is math', () => {
  assert.equal(italicQuantityInHeadings('| *T* (K) | *k* (L/mol/s) |\n|---|---|\n| 555 | 3.5 |\n').length, 1, '12.5');
  assert.equal(italicQuantityInHeadings('| Time (h) | Δ*t* (h) |\n|---|---|\n| 0.00 | |\n').length, 1, '12.1');
  assert.equal(italicQuantityInHeadings('| Initial [N₂O₅] (*M*) | 4.88 | 3.52 |\n|---|---|---|\n| *t* (s) | 300 | 300 |\n').length, 1, '12.4: a table on its side');
  assert.equal(italicQuantityInHeadings('{{< mediafigure src="x" kind="diagram" alt="a" >}}\nThe probability (*y* axis) against distance.\n{{< /mediafigure >}}\n').length, 1, '6.3: a caption');
  assert.deepEqual(italicQuantityInHeadings('| $T$ (K) | $k$ (L/mol/s) | [*A*] (*M*) | H₂O(*l*) |\n|---|---|---|---|\n| *t* | 1 | 2 | 3 |\n'), [], 'math, a bracketed species, the molarity, a phase label, and a body cell');
  const caption = (words) => `{{< mediafigure src="x" kind="diagram" alt="a" >}}\n${words}\n{{< /mediafigure >}}\n`;
  assert.deepEqual(italicQuantityInHeadings(caption('These three representations of *n*-butane are not isomers; nor is *o*-xylene.')), [], '20.1: a name\'s italic prefix');
  assert.equal(italicQuantityInHeadings(caption('The *x*-axis gives the time.')).length, 1, 'an axis named by its variable is still a symbol');
  assert.equal(italicQuantityInHeadings(caption('For *n*-butane, *n* moles.')).length, 1, 'a bare *n* beside a prefix is still a symbol');
  assert.deepEqual(italicQuantityInHeadings('{{< mediafigure src="x" kind="diagram" alt="*k* in alt" >}}\nA graph of $\\ln k$ against $\\frac{1}{T}$ for CO₂(*g*).\n{{< /mediafigure >}}\n'), []);
});

test('a function name is never outside the math its argument is in', () => {
  assert.equal(functionNameOutsideMath('A plot of ln $k$ versus $\\frac{1}{T}$ is linear.').length, 1);
  assert.equal(functionNameOutsideMath('| $\\frac{1}{T}$ | ln *k* |').length, 1);
  assert.equal(functionNameOutsideMath('the log $K$ of the reaction').length, 1);
  assert.deepEqual(functionNameOutsideMath('A plot of $\\ln k$ versus $\\frac{1}{T}$, and of ln[H₂O₂] against time; a kiln $T$; the *log* button.'), []);
});

test('no comma, period, or semicolon ends an inline math span; a TeX space and display math are not read', () => {
  assert.equal(punctuationInInlineMath('plot $\\ln k$ against $\\frac{1}{T},$ which').length, 1, '12.5');
  assert.equal(punctuationInInlineMath('the factor $\\frac{3}{2}.$ The').length, 1, '4.3');
  assert.deepEqual(punctuationInInlineMath('$0.5$, $k\\,$ and $a\\;$; then $\\frac{1}{T}$, and\n\n$$x = 1.$$\n'), []);
});

test('no comma, period, or semicolon ends a display equation, before a closing environment or not; inline math and a TeX space are not read', () => {
  assert.equal(punctuationInDisplayMath(String.raw`gives

$$\frac{v_\text{A}}{v_\text{B}} = \left(\frac{m_\text{B}}{m_\text{A}}\right)^{1/2}.$$

Since`).length, 1, '9.4');
  assert.equal(punctuationInDisplayMath(String.raw`$$
\begin{aligned}
x &= 2 \\
&= 3.7\ {}^\circ\text{C}.
\end{aligned}
$$`).length, 1, '11.4: before \\end{aligned}');
  assert.match(punctuationInDisplayMath('$$a = b,$$\nwhere')[0].message, /ends with no comma/);
  assert.equal(punctuationInDisplayMath('$$a = b;$$').length, 1);
  assert.deepEqual(punctuationInDisplayMath(String.raw`$$x = 1$$

$$k\,$$

$$\begin{aligned} a &= 1.5 \\ b &= 2 \end{aligned}$$

the inline $x = 1.$ is the other lint's`), []);
});

test('a plain "Section N.M" whose page exists is a link in the body and a Source note', () => {
  const sections = new Map([['12.6', { title: 'Reaction Mechanisms', url: '/physical-sciences/chemistry/12-kinetics/06-reaction-mechanisms/' }], ['4.2', { title: 'Classifying Chemical Reactions', url: '/physical-sciences/chemistry/04-stoichiometry-of-chemical-reactions/02-classifying-chemical-reactions/' }]]);
  const page = (body) => `---\ntitle: Rate Laws\nsource_section: "12.3"\n---\n\n${body}\n`;
  assert.equal(run(unlinkedSectionReferences, page('(Section 12.6 Reaction Mechanisms)'), { sections }).length, 1);
  assert.equal(run(unlinkedSectionReferences, page('*Source note:* the step is shown in Section 12.6 Reaction Mechanisms.'), { sections }).length, 1);
  assert.deepEqual(run(unlinkedSectionReferences, page('([Section 12.6 Reaction Mechanisms](/physical-sciences/chemistry/12-kinetics/06-reaction-mechanisms/)), Section 12.7 Catalysis'), { sections }), [], 'linked, and a page not yet written');
  assert.deepEqual(run(unlinkedSectionReferences, page(`${fillin('x', 'Reread Section 12.6 Reaction Mechanisms.')}\n<small>Section 12.6 Reaction Mechanisms in plain text.</small>`), { sections }), [], 'a hint and the footer');
  assert.deepEqual(run(unlinkedSectionReferences, page('this example is not part of the source’s Section 4.2, nor of Section 12.3.'), { sections: new Map([...sections, ['12.3', { title: 'Rate Laws', url: '/physical-sciences/chemistry/12-kinetics/03-rate-laws/' }]]) }), [], '4.2: the source\'s section, and the page\'s own');
  assert.ok(chemistrySections().get('12.6') === 'Reaction Mechanisms', 'the book\'s sections are read from the pages');
});

test('the gas constant\'s unit in prose has its parentheses', () => {
  assert.equal(gasConstantUnit('which has a value 8.314 J/mol/K, and').length, 1, '12.5');
  assert.equal(gasConstantUnit('use R = 0.08206 L atm/mol/K here').length, 1);
  assert.deepEqual(gasConstantUnit('8.314 J/(mol K) and 0.08206 L atm/(mol K); the source prints J/mol/K; $8.314\\ \\text{J/mol/K}$'), []);
});

test('every lint that is on runs on a Chemistry page and nowhere else', () => {
  for (const name of CH12C_LINTS_ON) assert.ok(CH12C_LINTS[name], name);
  const page = 'R has a value 8.314 J/mol/K.\n';
  assert.equal(lintLeaks(page, CHEM).errors.filter((e) => /gas constant's unit/.test(e)).length, 1);
  assert.deepEqual(lintLeaks(page, 'content/life-health-sciences/biology/01-x/01-x.md').errors.filter((e) => /gas constant's unit/.test(e)), []);
});
