// The lints the chapter 20 readings asked for (chemistry-ch20.mjs). The
// failing cases are 20.1's first draft, the passing ones the page as fixed.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CH20_LINTS, CH20_LINTS_ON, exerciseFamilies, lowercasedSymbols, rubricLowercasedSymbol, stemPrintsSiblingKey } from './chemistry-ch20.mjs';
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

test('the lints are registered; the rubric lint is on, the sibling lint measured and off', () => {
  assert.deepEqual(Object.keys(CH20_LINTS), ['rubric-lowercased-symbol', 'stem-prints-sibling-key']);
  assert.deepEqual([...CH20_LINTS_ON], ['rubric-lowercased-symbol']);
  const page = `---\ntitle: X\n---\n\n${methyl('a ch₃ group and one hydrogen atom on the third carbon atom')}`;
  const { errors } = lintLeaks(page, 'content/physical-sciences/chemistry/20-organic-chemistry/01-hydrocarbons.md');
  assert.ok(errors.some((e) => /keeps its case/.test(e)), 'on: lints-leaks.mjs runs it');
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
  // Off: the one hit awaits the parent's ruling (15.1's reagent exercise, part (b)).
  assert.ok(found['stem-prints-sibling-key'].every((hit) => hit.startsWith('15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md:')), found['stem-prints-sibling-key'].join(', '));
});
