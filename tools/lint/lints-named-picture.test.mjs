// "The graph of Z against pressure above" (Chemistry 2e 9.6): a picture named
// by what it shows binds nothing when its name cannot tell it from its
// neighbours (exercise-context.mjs, `namedFigure`), and the reference check
// must not call that a figure the page lacks. November 30, 2026: with the
// named reading switched on, 14 sound items of five books failed here.
import test from 'node:test';
import assert from 'node:assert/strict';
import { lintHugo } from './lints.mjs';

const PAGE = 'content/physical-sciences/chemistry/09-gases/06-non-ideal-gas-behavior.md';
const figure = (src, alt, caption) => `{{< mediafigure src="chemistry/${src}" kind="diagram" alt="${alt}" >}}\n${caption}\n{{< /mediafigure >}}`;
const zGraph = figure('CNX_Chem_09_06_ZvsPgraph', 'Five curves on one pair of axes. Each plots Z against pressure in atmospheres.', 'A graph of the compressibility factor (Z) vs. pressure.');
const sixGraphs = figure('CNX_Chem_09_06_Exercise1_img', 'Six graphs, two to a row. Gas B: PV against P, a flat line; pressure runs along each lower axis.', 'Six gases.');
const item = '{{< selfcheck question="What is the effect of the volume of gas molecules on $Z$?" hint="Read the graph of $Z$ against pressure above, at low and at high pressures." >}}\nThe volume of the gas molecules raises $Z$.\n===CHECKS===\nraises Z\n{{< /selfcheck >}}';
const dangling = (text) => lintHugo(text, PAGE).errors.filter((error) => error.includes('names a figure'));

test('a named picture its name cannot single out is not a missing figure', () => {
  assert.deepEqual(dangling(`Body.\n\n${zGraph}\n\nMore.\n\n${sixGraphs}\n\n${item}\n`), [], 'two graphs say "against pressure": the item binds nothing, and the page has its picture');
  assert.deepEqual(dangling(`Body.\n\n${zGraph}\n\n${item}\n`), [], 'one graph says it: bound to it');
});

// …and in Chemistry, the book being written, a name that singles out no
// picture is its own error (December 1, 2026): the item is bound to none.
const unbound = (text, page = PAGE) => lintHugo(text, page).errors.filter((error) => error.includes('single out no one picture'));
test('in Chemistry a named picture its name cannot single out is an error; one it singles out is not', () => {
  const two = unbound(`Body.\n\n${zGraph}\n\nMore.\n\n${sixGraphs}\n\n${item}\n`);
  assert.equal(two.length, 1, two.join('\n'));
  assert.match(two[0], /"the graph of \$Z\$ against pressure above" names a picture by what it shows/);
  assert.deepEqual(unbound(`Body.\n\n${zGraph}\n\n${item}\n`), [], 'one graph says it: bound to it');
  // The name in words only the one description says.
  const named = item.replace('against pressure above', 'against pressure in atmospheres above');
  assert.deepEqual(unbound(`Body.\n\n${zGraph}\n\nMore.\n\n${sixGraphs}\n\n${named}\n`), []);
  // A hyphenated word is its parts: "five-curve" is "five" and "curve".
  const hyphen = item.replace('the graph of $Z$ against pressure above', 'the graph of the five-curve axes above');
  assert.deepEqual(unbound(`Body.\n\n${zGraph}\n\nMore.\n\n${sixGraphs}\n\n${hyphen}\n`), []);
  // A finished book keeps such a name: the check is on for Chemistry.
  assert.deepEqual(unbound(`Body.\n\n${zGraph}\n\nMore.\n\n${sixGraphs}\n\n${item}\n`, 'content/life-health-sciences/anatomy-physiology/05-the-integumentary-system/01-layers-of-the-skin.md'), []);
  // No picture at all above it is the missing-figure error, once.
  assert.deepEqual(unbound(`Body.\n\n${item}\n`), []);
});

test('a named picture with no picture above it is still a missing figure', () => {
  const none = dangling(`Body.\n\n${item}\n`);
  assert.equal(none.length, 1, none.join('\n'));
  assert.match(none[0], /"the graph of \$Z\$ against pressure above" names a figure, graph, or table, but no apfigure, mediafigure, inline <svg>, Markdown table, or image sits above it/);
  const tableOnly = dangling(`Body.\n\n| P | Z |\n|---|---|\n| 1 | 1.0 |\n\n${item}\n`);
  assert.equal(tableOnly.length, 1, 'a table is not the picture a "graph of" names');
});
