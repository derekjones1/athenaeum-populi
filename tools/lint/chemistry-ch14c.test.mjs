// The lints the 14.3–14.7 readings asked for (chemistry-ch14c.mjs): each
// breaking case, a passing case, and the nearest sound case, from real pages.
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CH14C_LINTS, CH14C_LINTS_ON, answerGradedOpening, contentWords, genericSpeciesUprightInBody, hintPlainMolarUnit,
  headingDepthOffSource, headingDepthsOff, hintPrintsKeyWord, percentClosing, percentClosingWording, printsWord, sectionDepths,
} from './chemistry-ch14c.mjs';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { lintLeaks } from './lints-leaks.mjs';
import { shortcodes } from '../lib/content.mjs';

const KINDS = ['fillin', 'multiplechoice', 'graphplot', 'textin', 'selfcheck', 'sortbins'];
const itemsOf = (text) => KINDS.flatMap((kind) => [...shortcodes(text, kind)].map((sc) => ({ kind, ...sc }))).sort((a, b) => a.index - b.index);
const textin = (question, answer, hint, extra = '') => `{{< textin question="${question}" answer="${answer}"${extra} hint="${hint}" >}}\n`;
const fillin = (question, hint = 'Use the definition.') => `{{< fillin\n  question="${question}"\n  answer="78.3"\n  answerForm="sig-figs:3"\n  answerDisplay="$78.3$"\n  hint="${hint}"\n>}}\n`;
const run = (lint, text) => lint(text, itemsOf(text));

// ---- 1 ----------------------------------------------------------------------

const ICE = 'Complete the sentence from the solution of the example on the pH of an acidic salt solution: “Using the provided information, an ________ for this system is prepared.”';

test('1. a hint that prints a word of a two-word key is refused (14.4, "ICE table")', () => {
  const bad = textin(ICE, 'ICE table', 'Reread the sentence just before its table.');
  const hits = run(hintPrintsKeyWord, bad);
  assert.equal(hits.length, 1);
  assert.match(hits[0].message, /the hint prints "table", a word of the key "ICE table"/);
  assert.deepEqual(run(hintPrintsKeyWord, textin(ICE, 'ICE table', 'Reread the sentence of that example’s solution that follows its first calculation.')), [], '14.4 as fixed');
  assert.equal(run(hintPrintsKeyWord, textin(ICE, 'ICE table', 'Reread the paragraph before the tables.')).length, 1, 'a plural is the word');
});

test('1. the nearest sound cases: a one-word key, a word the stem prints, a rate law, a short word', () => {
  assert.deepEqual(run(hintPrintsKeyWord, textin('What is the term for a solution that resists a change in pH?', 'buffer', 'Reread the opening of the section on buffers.')), [], 'one word: the leak rules’');
  assert.deepEqual(run(hintPrintsKeyWord, textin('What is the term for the total of all possible kinds of energy present in a substance?', 'internal energy', 'Reread the opening paragraphs, on substances as reservoirs of energy.')), [], '5.3: the stem prints "energy"');
  assert.deepEqual(run(hintPrintsKeyWord, textin('What is the rate law for the elementary reaction A + 2B ⟶ products?', 'rate = k[A][B]²', 'Write the rate from the molecularity.', ' answerForm="rate-law"')), [], '12.6: a rate law is a form');
  assert.deepEqual(run(hintPrintsKeyWord, textin(ICE, 'ICE table', 'Find where ICE is first named.')), [], '"ICE" has three letters');
  assert.deepEqual(contentWords('the conjugate base of this acid'), ['conjugate', 'base', 'acid']);
  assert.equal(printsWord('naming acids', 'acid'), 'acids');
  assert.equal(printsWord('acidic', 'acid'), null, 'a whole word only');
});

// ---- 2 ----------------------------------------------------------------------

test('2. a percent closing without the house words is refused (10.6)', () => {
  const bad = fillin('What is the percent by mass of titanium in this compound? Enter the percent by mass of titanium.');
  const hits = run(percentClosingWording, bad);
  assert.equal(hits.length, 1);
  assert.match(hits[0].message, /as a number, without the percent sign/);
  assert.deepEqual(run(percentClosingWording, fillin('What is the percent yield? Enter the percent yield as a number, without the percent sign.')), [], 'the house words');
  assert.equal(run(percentClosingWording, fillin('What is the ionization? Give it as a percent.')).length, 1, '"as a percent"');
});

test('2. the nearest sound cases: a first sentence that names a percent, a closing that asks for another quantity', () => {
  assert.deepEqual(run(percentClosingWording, fillin('Enter the percent of the sample that remains after 10 min. What is the mass left? Enter the mass in grams.')), [], 'the first sentence is the source’s');
  assert.equal(percentClosing('A 5.0% solution is diluted. Enter the molarity in mol/L.'), null);
});

// ---- 3 ----------------------------------------------------------------------

test('3. a hint that prints a plain molar unit is refused', () => {
  const bad = fillin('What is the pH? Enter the pH.', 'Assume the change is small compared with 0.0325 M, as the example above does.');
  const hits = run(hintPlainMolarUnit, bad);
  assert.equal(hits.length, 1);
  assert.match(hits[0].message, /0\.0325 M/);
  assert.equal(run(hintPlainMolarUnit, fillin('What is the pH? Enter the pH.', 'Compare with 5.3 mM.')).length, 1, 'millimolar');
  assert.deepEqual(run(hintPlainMolarUnit, fillin('What is the pH? Enter the pH.', 'Assume the change is small compared with 0.0325 *M*, as the example above does.')), [], '14.5 as written');
});

test('3. the nearest sound cases: math, a millimolar in italics, a symbol after a number', () => {
  const hint = 'Use $c = 0.674\\ M$, a 5.3 m*M* stock, 2 Mg atoms, and 3 MnO₄⁻ ions.';
  assert.deepEqual(run(hintPlainMolarUnit, fillin('What is the pH? Enter the pH.', hint)), []);
});

// ---- 4 ----------------------------------------------------------------------

const BODY = (math) => `Body text.\n\n$$${math}$$\n\nMore.\n`;

test('4. an unnamed species set upright in body math is refused', () => {
  for (const math of ['K_\\text{a} = \\frac{[\\ce{H3O+}][\\ce{A-}]}{[\\ce{HA}]}', '\\ce{B(aq)} + \\ce{H2O(l)} \\ce{<=>} \\ce{HB+(aq)} + \\ce{OH-(aq)}', '[\\text{HA}]_0']) {
    assert.ok(run(genericSpeciesUprightInBody, BODY(math)).length >= 1, math);
  }
  assert.match(run(genericSpeciesUprightInBody, BODY('[\\ce{HA}]'))[0].message, /italic in the body/);
});

test('4. the nearest sound cases: 14.3 and 14.6 as written, an item, a named species, the ampere', () => {
  assert.deepEqual(run(genericSpeciesUprightInBody, BODY('K_\\text{a} = \\frac{[\\ce{H3O+}][A^-]}{[HA]}')), [], '14.6');
  assert.deepEqual(run(genericSpeciesUprightInBody, BODY('B(\\text{aq}) + \\ce{H2O(l)} \\ce{<=>} HB^+(\\text{aq}) + \\ce{OH-(aq)}')), [], '14.3');
  const item = fillin('What is $[\\ce{A-}]$ when $[\\ce{HA}] = 0.10$ *M*? Enter the concentration in mol/L.');
  assert.deepEqual(run(genericSpeciesUprightInBody, `Body.\n\n${item}`), [], 'upright in an item');
  assert.deepEqual(run(genericSpeciesUprightInBody, BODY('\\ce{HBr} + \\ce{B2H6} + 1.5\\ \\text{A}')), [], 'a named species, a unit');
});

// ---- 5 ----------------------------------------------------------------------

test('5. "the answer graded here is" opens only the corrected key’s note, in one form', () => {
  const bad = '*Source note:* the answer graded here is the value the source prints; the stem’s data give another.\n';
  assert.equal(answerGradedOpening(bad).length, 1);
  assert.equal(answerGradedOpening('*Source note:* the answer graded here is not exactly the one the source prints for this exercise.\n').length, 1, '4.2');
  assert.deepEqual(answerGradedOpening('*Source note:* the answer graded here is not the one the source prints; the source’s value does not follow from the stem’s data.\n'), []);
  assert.deepEqual(answerGradedOpening('*Source note:* the answer graded for this exercise is written to the number of significant figures its data give, which is not the number the source prints.\n'), [], 'a fixed "for this exercise" sentence');
});

// ---- 6 ----------------------------------------------------------------------

// 14.3's shape: "Binary Acids and Bases" nested under "Effect of Molecular
// Structure …", "Ternary Acids and Bases" a top-level section beside it.
const CNXML = `<document><content>
<section id="a"><title>Acid and Base Ionization Constants</title><para>…</para></section>
<section id="b"><title>Effect of Molecular Structure on Acid-Base Strength</title>
<section id="c"><title>Binary Acids and Bases</title><para>…</para></section>
</section>
<section id="d"><title>Ternary Acids and Bases</title><figure><title>A figure</title></figure></section>
</content></document>`;
const page = (ternary) => `Intro.\n\n## Acid and Base Ionization Constants\n\n## Effect of Molecular Structure on Acid-Base Strength\n\n### Binary Acids and Bases\n\n${ternary} Ternary Acids and Bases\n\nText.\n\n## Summary\n\n## Practice\n\n### Ternary Acids and Bases\n`;

test('6. a section heading set deeper than the CNXML nests it is refused (14.3, "Ternary Acids and Bases")', () => {
  const hits = headingDepthsOff(page('###'), CNXML);
  assert.equal(hits.length, 1);
  assert.match(hits[0].message, /nests the section "Ternary Acids and Bases" at depth 1, a `##` heading, where the page sets it at depth 2/);
  assert.deepEqual(headingDepthsOff(page('##'), CNXML), [], '14.3 as fixed; the Practice block’s headings are the page’s');
  assert.deepEqual([...sectionDepths(CNXML).get('binary acids and bases')], [2]);
  assert.equal(sectionDepths(CNXML).has('a figure'), false, 'a figure’s title is no section’s');
});

test('6. the nearest sound cases: a title the source uses at two depths, a heading the source does not have', () => {
  const twice = '<section><title>First-Order Reactions</title></section><section><title>The Half-Life of a Reaction</title><section><title>First-Order Reactions</title></section></section>';
  assert.deepEqual(headingDepthsOff('## First-Order Reactions\n\n## The Half-Life of a Reaction\n\n### First-Order Reactions\n', twice), [], '12.4');
  assert.deepEqual(headingDepthsOff('### A heading of the page\n', CNXML), []);
});

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const P143 = 'content/physical-sciences/chemistry/14-acid-base-equilibria/03-relative-strengths-of-acids-and-bases.md';
test('6. read through the source map: 14.3 as written, and as it was', { skip: !existsSync(path.join(root, 'sources/openstax/osbooks-chemistry-bundle/modules')) && 'the chemistry bundle is not checked out' }, () => {
  const text = readFileSync(path.join(root, P143), 'utf8');
  assert.deepEqual(headingDepthOffSource(text, [], P143), []);
  assert.equal(headingDepthOffSource(text.replace(/^## Ternary Acids and Bases/m, '### Ternary Acids and Bases'), [], P143).length, 1);
  assert.deepEqual(headingDepthOffSource('### Ternary Acids and Bases\n', [], 'content/physical-sciences/chemistry/14-acid-base-equilibria/_index.md'), [], 'an unmapped page');
});

// ---- wiring -----------------------------------------------------------------

test('every lint is named, every lint on is a lint, and lints-leaks.mjs runs those on a chemistry page', () => {
  for (const name of CH14C_LINTS_ON) assert.equal(typeof CH14C_LINTS[name], 'function', name);
  const page = 'content/physical-sciences/chemistry/14-acid-base-equilibria/06-buffers.md';
  const bad = `Body.\n\n$$[\\ce{HA}]$$\n\n${fillin('What is the pH? Enter the pH.', 'Compare with 0.0325 M.')}`;
  const errors = lintLeaks(bad, page).errors.join('\n');
  assert.equal(/an unnamed species in the body is italic math/.test(errors), CH14C_LINTS_ON.includes('generic-species-upright-in-body'));
  assert.equal(/the molar unit after a number is `\*M\*` in prose, a hint included/.test(errors), CH14C_LINTS_ON.includes('hint-plain-molar-unit'));
  const bio = lintLeaks(bad, 'content/life-health-sciences/biology/08-photosynthesis/01-overview-of-photosynthesis.md').errors.join('\n');
  assert.doesNotMatch(bio, /unnamed species in the body|a hint included/, 'chemistry only');
});
