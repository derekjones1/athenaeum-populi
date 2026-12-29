// The lints the chapter 20 readings asked for (chemistry-ch20.mjs). The
// failing cases are 20.1's first draft, the passing ones the page as fixed.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CH20_LINTS, CH20_LINTS_ON, ceGreekBeforePlus, exerciseFamilies, hybridWord, ionDrawingWithoutBracketClause, lowercasedSymbols, printsOption, recallHintWithoutSection, rubricLowercasedSymbol, stemPrintsSiblingKey } from './chemistry-ch20.mjs';
import { shortcodes } from '../lib/content.mjs';
import { lintLeaks } from './lints-leaks.mjs';

const KINDS = ['fillin', 'multiplechoice', 'graphplot', 'textin', 'selfcheck', 'sortbins'];
const itemsOf = (text) => KINDS.flatMap((kind) => [...shortcodes(text, kind)].map((sc) => ({ kind, ...sc }))).sort((a, b) => a.index - b.index);

// 20.1's printed 18(a) self-check (3-methylpentane), as drafted and as fixed.
const methyl = (clause) => `{{< selfcheck question="Write the Lewis structure for the following hydrocarbon: 3-methylpentane." hint="Draw the longest chain the name gives." >}}
A chain of five carbon atoms joined by single bonds, with a CH₃ group and one hydrogen atom on the third carbon atom. Its molecular formula is C₆H₁₄.
===CHECKS===
a chain of five carbon atoms joined by single bonds
${clause}
{{< /selfcheck >}}
`;
// 20.1's bromination self-check: a symbol in \\ce and a bond between symbols.
const bromine = (clause) => `{{< selfcheck question="Describe the reaction." hint="h" >}}
In the saturated hydrocarbon, an existing C–H bond is broken, and a bond is formed to one of the bromine atoms in $\\ce{Br2}$.
===CHECKS===
${clause}
{{< /selfcheck >}}
`;

test('a rubric clause does not lowercase a symbol or formula of its model answer (20.1)', () => {
  assert.equal(rubricLowercasedSymbol(methyl('a ch₃ group and one hydrogen atom on the third carbon atom'), itemsOf(methyl('a ch₃ group and one hydrogen atom on the third carbon atom'))).length, 1);
  const ok = methyl('a CH₃ group and one hydrogen atom on the third carbon atom');
  assert.deepEqual(rubricLowercasedSymbol(ok, itemsOf(ok)), []);
  assert.deepEqual(lowercasedSymbols('an existing c–h bond is broken', bromine('').split('===CHECKS===')[0]).map((slip) => slip.clause), ['c', 'h']);
  assert.deepEqual(lowercasedSymbols('one of the bromine atoms in br₂', bromine('').split('===CHECKS===')[0]), [{ clause: 'br2', model: 'Br2' }], 'a formula set in \\ce');
  assert.deepEqual(lowercasedSymbols('five o=c=o molecules', 'Five O=C=O molecules plus six water molecules.').length, 3);
  assert.deepEqual(lowercasedSymbols('in the saturated hydrocarbon', 'In the saturated hydrocarbon, …'), [], 'the first ordinary word lowercased');
  assert.deepEqual(lowercasedSymbols('an existing C–H bond', 'An existing C–H bond is broken.'), [], '"An" is a word, not a symbol, at a clause\'s start');
  assert.deepEqual(lowercasedSymbols('ch₄ is the simplest alkane', 'CH₄ is the simplest alkane.').length, 1, 'a formula opening the clause keeps its case');
  assert.deepEqual(lowercasedSymbols('a row of five carbon atoms', 'Something else entirely.'), [], 'no run: the rubric-run lint\'s, not this one');
});

// 20.1's printed 17, as drafted: (b) printed (a)'s key; and as fixed.
const isooctane = (lead) => `{{< mediafigure src="chemistry/CNX_Chem_20_01_ex1_18a_img" kind="diagram" alt="A condensed formula." >}}
{{< /mediafigure >}}

{{< textin
  question="Isooctane is the common name of the isomer of C₈H₁₈ used as the standard of 100 for the gasoline octane rating, shown in the figure above. What is the IUPAC name for the compound? Enter the IUPAC name."
  answer="2,2,4-trimethylpentane"
  hint="Find the longest carbon chain."
>}}

{{< selfcheck question="${lead} is the isomer of C₈H₁₈ used as the standard of 100 for the gasoline octane rating. Name the other isomers that contain a five-carbon chain with three methyl substituents." hint="Place three methyl groups." >}}
2,2,3-trimethylpentane, 2,3,4-trimethylpentane, and 2,3,3-trimethylpentane.
===CHECKS===
2,2,3-trimethylpentane
{{< /selfcheck >}}
`;

test('a later part\'s stem does not print an earlier part\'s key (20.1\'s printed 17(b))', () => {
  const drafted = isooctane('Isooctane, 2,2,4-trimethylpentane,');
  assert.equal(exerciseFamilies(drafted, itemsOf(drafted)).length, 1);
  const hits = stemPrintsSiblingKey(drafted, itemsOf(drafted));
  assert.equal(hits.length, 1);
  assert.match(hits[0].message, /prints "2,2,4-trimethylpentane", the key of an earlier part/);
  const fixed = isooctane('Isooctane, the compound shown in the figure above,');
  assert.deepEqual(stemPrintsSiblingKey(fixed, itemsOf(fixed)), []);
});

test('not a sibling\'s key: a choice\'s key among its other options, or a number', () => {
  // 9.6: the lettered self-check after the choice lists every condition.
  const lead = 'Under which of the following sets of conditions does a real gas behave most like an ideal gas, and for which conditions is a real gas expected to deviate from ideal behavior? Explain.';
  const listed = `{{< multiplechoice question="${lead} Which set of conditions gives behavior most like an ideal gas?" answer="high temperature, low pressure" hint="h" >}}
high pressure, small volume
high temperature, low pressure
low temperature, high pressure
{{< /multiplechoice >}}

{{< selfcheck question="${lead} (a) high pressure, small volume; (b) high temperature, low pressure; (c) low temperature, high pressure." hint="h" >}}
Low pressures and high temperatures.
===CHECKS===
low pressures
{{< /selfcheck >}}
`;
  assert.deepEqual(stemPrintsSiblingKey(listed, itemsOf(listed)), []);
  const numbers = `{{< textin question="Consider the reaction of 1.0 mol of ethene with bromine, in moles: how much bromine is used? Enter the amount." answer="1.0" hint="h" >}}

{{< textin question="Consider the reaction of 1.0 mol of ethene with bromine, in moles: what is the product? Enter the name." answer="1,2-dibromoethane" hint="h" >}}
`;
  assert.deepEqual(stemPrintsSiblingKey(numbers, itemsOf(numbers)), [], 'a number key is out of scope');
});

// 20.3's geometry fields (printed 47), as drafted and as fixed; the body never prints "tetrahedral".
const geometryPage = (hint, body = 'Aldehydes and ketones both contain a carbonyl group.') => `---\ntitle: X\n---\n\n${body}\n\n## Practice\n\n{{< textin
  question="Describe the geometry about each carbon atom: (CH₃)₂CHOH. Enter the molecular geometry about each of the two end carbon atoms."
  answer="tetrahedral"
  accept="tetrahedron"
  hint="${hint}"
>}}
`;
const RECALL = 'Count the regions of electron density around each carbon atom the question names—a single, double, or triple bond counts as one region—and recall the geometry that number gives';

test('a geometry or hybridization recall hint names a section where the page does not teach the word (20.3)', () => {
  const drafted = geometryPage(`${RECALL}.`);
  const hits = recallHintWithoutSection(drafted, itemsOf(drafted));
  assert.equal(hits.length, 1);
  assert.match(hits[0].message, /keyed "tetrahedral", a molecular geometry this page's own prose never prints/);
  const fixed = geometryPage(`${RECALL}, from Section 7.6 Molecular Structure and Polarity.`);
  assert.deepEqual(recallHintWithoutSection(fixed, itemsOf(fixed)), []);
  const taught = geometryPage(`${RECALL}.`, 'Each carbon atom with four single bonds is tetrahedral.');
  assert.deepEqual(recallHintWithoutSection(taught, itemsOf(taught)), [], 'the body prints the word: its own paragraph is the home');
  const alt = geometryPage(`${RECALL}.`, '{{< mediafigure src="x" kind="diagram" alt="A tetrahedral carbon atom." >}}\n{{< /mediafigure >}}');
  assert.equal(recallHintWithoutSection(alt, itemsOf(alt)).length, 1, 'an alt is not the body');
  const pointer = geometryPage('Use the number of lone pairs with the figure of molecular structures in the body of this section.');
  assert.deepEqual(recallHintWithoutSection(pointer, itemsOf(pointer)), [], 'a hint that points into this page is homed (7.6)');
  const noHint = geometryPage('').replace(/\n  hint=""/, '');
  assert.deepEqual(recallHintWithoutSection(noHint, itemsOf(noHint)), [], 'a Knowledge Check item carries no hint');
  // Hybridization: sp³ written any way the body prints it.
  const hybrid = (body) => `${body}\n\n{{< textin question="Identify the hybridization of the central atom in SiF₄. Enter the hybridization. Type any superscript as an ordinary number." answer="sp³" hint="Count the regions of electron density around the central atom." >}}\n`;
  assert.equal(recallHintWithoutSection(hybrid('The carbon atoms use sp² orbitals.'), itemsOf(hybrid('The carbon atoms use sp² orbitals.'))).length, 1);
  for (const body of ['Each carbon atom is sp³ hybridized.', 'Each carbon atom is $sp^3$ hybridized.', 'Each carbon atom is sp<sup>3</sup> hybridized.']) {
    assert.deepEqual(recallHintWithoutSection(hybrid(body), itemsOf(hybrid(body))), [], body);
  }
  assert.equal(hybridWord('sp³d²'), 'sp3d2');
  assert.equal(hybridWord('spin'), null);
});

// 20.4's methyl amine drawing, as drafted (no bracket clause) and as fixed.
const ionDrawing = (clause) => `{{< selfcheck question="Write two complete balanced equations for the following reaction, one using condensed formulas and one using Lewis structures. Methyl amine is added to a solution of HCl. Draw the equation using Lewis structures." hint="h" >}}
{{< mediafigure src="chemistry/CNX_Chem_20_04_reaction1f_img" kind="diagram" alt="A reaction in Lewis structures, the methyl ammonium ion in square brackets with a plus sign outside." >}}
{{< /mediafigure >}}

On the right, the methyl ammonium ion, in square brackets with a plus charge outside them, has a nitrogen atom bonded to the CH₃ group and to three hydrogen atoms.
===CHECKS===
${clause}has a nitrogen atom bonded to the CH₃ group and to three hydrogen atoms
{{< /selfcheck >}}
`;

test('an ion\'s drawing carries a clause for its brackets and charge (20.4)', () => {
  const drafted = ionDrawing('');
  assert.equal(ionDrawingWithoutBracketClause(drafted, itemsOf(drafted)).length, 1);
  const fixed = ionDrawing('the methyl ammonium ion, in square brackets with a plus charge outside them\n');
  assert.deepEqual(ionDrawingWithoutBracketClause(fixed, itemsOf(fixed)), []);
  const formula = ionDrawing('PH₄⁺, a phosphorus atom single-bonded to four hydrogen atoms\n');
  assert.deepEqual(ionDrawingWithoutBracketClause(formula, itemsOf(formula)), [], 'a formula printed with its charge says it (15.2)');
  const altOnly = drafted.replace('On the right, the methyl ammonium ion, in square brackets with a plus charge outside them, has', 'On the right, the product has');
  assert.deepEqual(ionDrawingWithoutBracketClause(altOnly, itemsOf(altOnly)), [], 'the alt alone is no signal');
  const formal = drafted.replace('in square brackets with a plus charge outside them', 'whose formal charges a later part asks');
  assert.deepEqual(ionDrawingWithoutBracketClause(formal, itemsOf(formal)), [], 'a formal charge is not the ion\'s charge (8.2)');
});

test('the lints are registered, and every one is on', () => {
  assert.deepEqual(Object.keys(CH20_LINTS), ['rubric-lowercased-symbol', 'stem-prints-sibling-key', 'recall-hint-without-section', 'ion-drawing-without-bracket-clause', 'ce-greek-before-plus']);
  assert.deepEqual([...CH20_LINTS_ON], ['rubric-lowercased-symbol', 'stem-prints-sibling-key', 'recall-hint-without-section', 'ion-drawing-without-bracket-clause', 'ce-greek-before-plus']);
  const page = `---\ntitle: X\n---\n\n${methyl('a ch₃ group and one hydrogen atom on the third carbon atom')}`;
  const { errors } = lintLeaks(page, 'content/physical-sciences/chemistry/20-organic-chemistry/01-hydrocarbons.md');
  assert.ok(errors.some((e) => /keeps its case/.test(e)), 'on: lints-leaks.mjs runs it');
  const sibling = lintLeaks(`---\ntitle: X\n---\n\n${isooctane('Isooctane, 2,2,4-trimethylpentane,')}`, 'content/physical-sciences/chemistry/20-organic-chemistry/01-hydrocarbons.md').errors;
  assert.equal(sibling.filter((e) => /the key of an earlier part of the same exercise/.test(e)).length, 1, 'on since December 29, 2026');
});

test('the finished book: what each lint finds', () => {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const book = path.join(here, '..', '..', 'content', 'physical-sciences', 'chemistry');
  const files = [];
  const walk = (dir) => { for (const name of readdirSync(dir)) { const p = path.join(dir, name); if (statSync(p).isDirectory()) walk(p); else if (p.endsWith('.md')) files.push(p); } };
  walk(book);
  const found = Object.fromEntries(Object.keys(CH20_LINTS).map((name) => [name, []]));
  for (const file of files) {
    const text = readFileSync(file, 'utf8');
    for (const name of Object.keys(found)) {
      for (const hit of CH20_LINTS[name](text, itemsOf(text), file)) found[name].push(`${path.relative(book, file)}:${text.slice(0, hit.index).split('\n').length}`);
    }
  }
  assert.deepEqual(found['rubric-lowercased-symbol'], []);
  assert.deepEqual(found['stem-prints-sibling-key'], []);
  // The two ruled items still need their rulings: read without its path, 15.1 has those hits and no other.
  const ruled = readFileSync(path.join(book, '15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md'), 'utf8');
  const hits = stemPrintsSiblingKey(ruled, itemsOf(ruled));
  assert.equal(hits.length, 2, hits.map((hit) => hit.message).join('\n'));
  assert.match(ruled.slice(hits[0].index, hits[0].index + 700), /SO₄²⁻ and Cl⁻\. Which of these ions/);
  assert.match(ruled.slice(hits[1].index, hits[1].index + 700), /Ba²⁺ and Mg²⁺\. Which of these ions/);
  assert.deepEqual(found['recall-hint-without-section'], []);
  assert.deepEqual(found['ion-drawing-without-bracket-clause'], []);
  // Only the chapter in progress (21.2's annihilation display, its author's to fix); no finished page.
  assert.ok(found['ce-greek-before-plus'].every((hit) => hit.startsWith('21-nuclear-chemistry/')), found['ce-greek-before-plus'].join(', '));
});

test('ce-greek-before-plus: a Greek macro then " +" inside \\ce{} is drawn as a charge; braced, it is not (21.2)', () => {
  const hits = ceGreekBeforePlus('$$\\ce{^{0}_{-1}e + ^{0}_{+1}e -> \\gamma + \\gamma}$$');
  assert.equal(hits.length, 1);
  assert.match(hits[0].message, /\{\\gamma\} \+ \{\\gamma\}/);
  for (const fine of ['$$\\ce{^{0}_{-1}e + ^{0}_{+1}e -> {\\gamma} + {\\gamma}}$$', '$$\\ce{3O2(g) ->[$h\\nu$] 2O3(g)}$$', '$\\ce{^{60}_{27}Co -> ^{60}_{27}Co + \\gamma}$', '$\\alpha + \\beta$', '$$\\ce{A + \\gammaX}$$']) {
    assert.deepEqual(ceGreekBeforePlus(fine), [], fine);
  }
  assert.equal(ceGreekBeforePlus('$\\ce{\\alpha  + X}$').length, 1, 'any run of spaces');
});

test('stem-prints-sibling-key: a one-letter option is found as a whole symbol, not inside another (15.1 (e))', () => {
  for (const [stem, option, printed] of [
    ['Consider the $K_\\text{sp}$ values.', 'K⁺', false], ['Cl₂ and K⁺.', 'K⁺', true], ['$\\ce{K+}$ and water', 'K⁺', true],
    ['The metals K and Na.', 'K', true], ['Water at 298 K.', 'K', false], ['The $K_\\text{sp}$ of it.', 'K', false],
    ['SO₄²⁻ and Cl⁻.', 'Cl⁻', true], ['Cl₂ gas', 'Cl⁻', false], ['Hg₂²⁺ and Cu²⁺', 'Hg²⁺', false], ['CO₂ gas', 'CO', false],
    ['(a) high pressure, small volume; (b) low pressure', 'high pressure, small volume', true],
  ]) assert.equal(printsOption(stem, option), printed, `${option} in ${stem}`);
  const LEAD = 'What reagent might be used to separate the ions in the following mixture? (Hint: Consider the $K_\\text{sp}$ values given in Appendix J.)';
  const reagent = (mixture, key, others) => `{{< multiplechoice question="${LEAD} ${mixture}. Which of these ions might be used to separate them?" answer="${key}" hint="h" >}}\n${[key, ...others].join('\n')}\n{{< /multiplechoice >}}\n`;
  const PAGE = 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md';
  const count = (file, ...items) => stemPrintsSiblingKey(items.join('\n'), itemsOf(items.join('\n')), file).length;
  const second = reagent('SO₄²⁻ and Cl⁻', 'Ba²⁺', ['Na⁺', 'K⁺', 'NH₄⁺']);
  const fifth = reagent('Ba²⁺ and Mg²⁺', 'SO₄²⁻', ['Cl⁻', 'NO₃⁻']);
  assert.equal(count('another.md', second, fifth), 1, 'the K of the solubility product is no K⁺');
  assert.equal(count('another.md', second, reagent('Ba²⁺ and K⁺', 'SO₄²⁻', ['Cl⁻', 'NO₃⁻'])), 0, 'the key beside another option is not singled out');
  assert.equal(count(PAGE, second, fifth), 0, 'part (e) is ruled as part (b) is');
  assert.equal(count(PAGE, second, reagent('Ba²⁺ and Ca²⁺', 'SO₄²⁻', ['Cl⁻', 'NO₃⁻'])), 1, 'another stem of the page');
  assert.equal(count(PAGE.replace('/01-precipitation-and-dissolution', '/02-lewis-acids-and-bases'), second, fifth), 1, 'another page');
});

test('stem-prints-sibling-key: 15.1\'s reagent item is exempt by its page, its key, and its stem, and nothing else is', () => {
  const LEAD = 'What reagent might be used to separate the ions in the following mixture, which is 0.1 *M* with respect to each ion?';
  const reagent = (mixture, key) => `{{< multiplechoice question="${LEAD} ${mixture}. Which of these ions might be used to separate them?" answer="${key}" hint="h" >}}\nNO₃⁻\n${key}\nClO₃⁻\n{{< /multiplechoice >}}\n`;
  const PAGE = 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md';
  const count = (file, ...items) => stemPrintsSiblingKey(items.join('\n'), itemsOf(items.join('\n')), file).length;
  const first = reagent('Hg₂²⁺ and Cu²⁺', 'SO₄²⁻');
  const ruled = reagent('SO₄²⁻ and Cl⁻', 'Ba²⁺');
  assert.equal(count(PAGE, first, ruled), 0);
  assert.equal(count(`/a/tree/${PAGE}`, first, ruled), 0, 'an absolute path');
  assert.equal(count(PAGE.replace('/01-precipitation-and-dissolution', '/02-lewis-acids-and-bases'), first, ruled), 1, 'another page');
  assert.equal(count(PAGE, first, reagent('SO₄²⁻ and Br⁻', 'Ba²⁺')), 1, 'another stem of the page');
  assert.equal(count(PAGE, reagent('Hg₂²⁺ and Cu²⁺', 'SO₄²⁻ and Cl⁻'), ruled), 1, 'another key the ruled stem prints');
});

test('stem-prints-sibling-key: a particle key printed in a later part\'s equation is no tell (21.2)', () => {
  const lead = 'Complete the following equation by adding the missing species:';
  const item = (equation, key) => `{{< textin\n  question="${lead} ${equation}. Enter the missing species. Type the mass number, then the atomic number after an underscore, before the symbol: ^14_6C."\n  answer="${key}"\n  answerForm="formula"\n  hint="h"\n>}}\n`;
  const page = `## Practice\n\n${item('²³⁹₉₄Pu + ? ⟶ ²⁴²₉₆Cm + ¹₀n', '⁴₂He')}\n${item('²⁷₁₃Al + ⁴₂He ⟶ ? + ¹₀n', '³⁰₁₅P')}\n${item('³⁰₁₅P + ? ⟶ ³¹₁₆S + ¹₀n', '¹₁H')}`;
  const hits = stemPrintsSiblingKey(page, itemsOf(page));
  assert.equal(hits.length, 1, hits.map((hit) => hit.message).join('\n'));
  assert.match(hits[0].message, /³⁰₁₅P/, 'a nuclide key is still a tell');
});

test('a reply after its part\'s letter, or after a sentence, is a word and no symbol (Physics 1 §1.4)', () => {
  const consistent = '(a) Yes, both terms have dimension L²T⁻². (b) No. The first term has dimension LT.';
  assert.deepEqual(lowercasedSymbols('(b) no', consistent), []);
  assert.deepEqual(lowercasedSymbols('(b) no', '(a) Yes; (b) No'), []);
  assert.deepEqual(lowercasedSymbols('the terms differ no', 'The terms differ. No.'), []);
  // The symbols keep their case: nobelium in a sentence, a formula after a part's letter, a state symbol, a symbol opening a sentence.
  assert.equal(lowercasedSymbols('the element no decays', 'The element No decays.').length, 1);
  assert.equal(lowercasedSymbols('(b) br2 and water', '(a) HBr (b) Br2 and water').length, 1);
  assert.equal(lowercasedSymbols('solid na(s) cl atoms', 'solid Na(s) Cl atoms').length, 2);
  assert.equal(lowercasedSymbols('it reacts br is oxidized', 'It reacts. Br is oxidized.').length, 1);
});
