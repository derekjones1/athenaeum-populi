// The lints the readings of Chemistry 17.5–17.7 asked for (chemistry-ch17b.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import { shortcodes } from '../lib/content.mjs';
import { CH17B_LINTS, CH17B_LINTS_ON, CH17B_LINTS_EVERY_BOOK } from './chemistry-ch17b.mjs';
import { lintLeaks } from './lints-leaks.mjs';

const CHEM = 'content/physical-sciences/chemistry/17-electrochemistry/07-electrolysis.md';
const itemsOf = (text) => ['fillin', 'textin', 'multiplechoice', 'selfcheck'].flatMap((kind) => [...shortcodes(text, kind)].map((sc) => ({ kind, ...sc }))).sort((a, b) => a.index - b.index);
for (const name of CH17B_LINTS_ON) test(`${name} is a lint`, () => assert.ok(CH17B_LINTS[name]));

// 17.7 (readings of 17.5–17.7, December 4, 2026) printed the atomic-mass
// Source note after an exercise; playbook "Numeric keys": "It sits directly
// under `## Practice`, before the first objective heading — or directly
// after the item, when the page's only such key is a Check Your Learning in
// the body (4.5)."
test('the atomic-mass Source note sits directly under ## Practice (17.7)', () => {
  const run = CH17B_LINTS['atomic-mass-note-placement'];
  const note = '*Source note:* the source’s answer key for some exercises of this section was worked from atomic masses other than the ones in this book’s periodic table, or from a value rounded partway through. The answers here are worked from this book’s table (Appendix A), and only the final result is rounded, so some differ from the source’s in their last digits.\n';
  const fillin = '{{< fillin\n  question="Enter the mass in grams."\n  answer="2.0"\n  answerForm="sig-figs:2 last-digit:1"\n>}}\n';
  const page = (practice) => `Body.\n\n## Practice\n\n${practice}`;
  assert.deepEqual(run(page(`${note}\n### Objective\n\n${fillin}`), []), [], 'directly under the heading');
  const hits = run(page(`### Objective\n\n${fillin}\n${note}`), []);
  assert.equal(hits.length, 1, '17.7 before: after an exercise');
  assert.match(hits[0].message, /directly under `## Practice`/);
  assert.equal(run(page(`Some words.\n\n${note}`), []).length, 1, 'a paragraph between');
  assert.deepEqual(run(`**Check Your Learning**\n\n${fillin}\n${note}\n## Practice\n\n${fillin}`, []), [], '4.5: directly after a body item');
  assert.equal(run(`Body paragraph.\n\n${note}\n## Practice\n`, []).length, 1, 'in the body, after no item');
  const leaks = lintLeaks(`---\ntitle: T\n---\n\n${page(`### Objective\n\n${fillin}\n${note}`)}`, CHEM).errors.filter((e) => /directly under `## Practice`/.test(e));
  assert.equal(leaks.length, CH17B_LINTS_ON.includes('atomic-mass-note-placement') ? 1 : 0, 'lintLeaks runs it when on');
});

// 17.7's array (the rendered reading, December 4, 2026): a row that ends in a
// subscript directly before `\hline` has the rule drawn through the
// subscript. 17.4's arrays give the row depth with `\\[6pt]` before it.
test('an array row that ends in a subscript before \\hline is given depth (17.7)', () => {
  const run = (tex) => CH17B_LINTS['array-subscript-before-hline'](`Body.\n\n$$\\begin{array}{l} ${tex} \\end{array}$$\n`, []);
  assert.equal(run('\\text{cathode:} \\\\ E^\\circ_\\text{cathode} \\\\ \\hline \\text{cell:}').length, 1, 'a \\text subscript, then \\\\ \\hline');
  assert.equal(run('\\ce{2H+(aq) + 2e- -> H2} \\\\ \\hline \\text{cell:}').length, 1, 'a \\ce count');
  assert.equal(run('x_{2} \\\\ \\hline y').length, 1, 'a braced subscript');
  assert.equal(run('a & b_n \\\\ \\hline c & d').length, 1, 'any cell of the row');
  assert.match(run('x_{2} \\\\ \\hline y')[0].message, /\\\\\[6pt\]/);
  assert.deepEqual(run('\\ce{2H+(aq) + 2e- -> H2} \\\\[6pt] \\hline \\rule{0pt}{3ex}\\text{cell:}'), [], '17.4\'s form: \\\\[6pt]');
  assert.deepEqual(run('\\ce{2H+(aq) + 2e- -> H2(g)} \\\\ \\hline y'), [], 'a state symbol ends the row');
  assert.deepEqual(run('E^\\circ_\\text{cell} = +1.43\\ \\text{V} \\\\ \\hline y'), [], 'a unit ends the row');
  assert.deepEqual(run('\\hline x_2 \\\\ y'), [], 'a rule before the first row');
  assert.deepEqual(run('x_2\\strut \\\\ \\hline y'), [], 'a strut gives the row depth');
  assert.deepEqual(run('\\ce{SO4^2-} \\\\ \\hline y'), [], 'a superscript ends the row');
  // On for every book (the sweep of December 4, 2026: Chemistry 10.3 and
  // Intermediate Algebra 12.1, 12.2 given depth): lintLeaks runs it on any page.
  assert.ok(CH17B_LINTS_EVERY_BOOK.includes('array-subscript-before-hline'));
  const page = '---\ntitle: T\n---\n\n$$\\begin{array}{c|cc} &a_1&a_2\\\\ \\hline x&1&2 \\end{array}$$\n';
  const refused = (filename) => lintLeaks(page, filename).errors.filter((e) => /stands directly before `\\hline`/.test(e)).length;
  assert.equal(refused(CHEM), 1, 'a Chemistry page');
  assert.equal(refused('content/math/intermediate-algebra/12-sequences-series-and-binomial-theorem/01-sequences.md'), 1, 'a math page (Intermediate Algebra 12.1)');
  assert.equal(refused('content/life-health-sciences/biology/01-x/01-y.md'), 1, 'a life-sciences page');
});

// The 17.5 gate run: the symbol-value-unit lint refused
// `$E_\text{cell} = +1.43\ \text{V}$` as the one row of a "cell:" array
// inside inline math, and passed 17.4's multi-row arrays of the same shape —
// it split the whole span on "=", and two equalities are not two sides.
// Playbook "Notation": the rule is for running text; "display math keeps"
// its form, and an array inside `$…$` is a stacked display, not a sentence.
test('symbol-value-unit: an array inside inline math is a display, one row or many; a sentence\'s span is read', () => {
  const page = (body) => `---\ntitle: T\n---\n\n${body}\n`;
  const refused = (body) => lintLeaks(page(body), CHEM).errors.filter((e) => /sets a symbol's value and unit inside inline math/.test(e)).length;
  assert.equal(refused('The cell potential is $E_\\text{cell} = +1.43\\ \\text{V}$ here.'), 1, 'running text');
  assert.equal(refused('$\\begin{array}{l} \\text{cell:} \\\\ \\ce{Zn(s) + 2MnO2(s) -> ZnO(s) + Mn2O3(s)} \\\\ E_\\text{cell} = +1.43\\ \\text{V} \\end{array}$'), 0, 'one row with a value');
  assert.equal(refused('$\\begin{array}{l} \\text{Anode:} \\\\ E^\\circ_{\\ce{Co^2+}/\\ce{Co}} = -0.28\\ \\text{V} \\\\ \\text{Cathode:} \\\\ E^\\circ_{\\ce{Fe^2+}/\\ce{Fe}} = -0.447\\ \\text{V} \\end{array}$'), 0, '17.4: two rows with a value');
});

// The 17.5–17.7 readings: a footer that named the keys of two multiple-choice
// items passed — footer-quotes-textin-key reads `textin` keys only.
test('a footer that prints a multiple-choice key, quoted or in a clause that names the choice, without its other options', () => {
  const run = (footer, items) => { const text = `Body.\n\n## Practice\n\n${items}\n---\n\n<small>Changes: ${footer}</small>\n`; return CH17B_LINTS['footer-prints-choice-key'](text, itemsOf(text), CHEM); };
  const choice = (question, answer, options) => `{{< multiplechoice\n  question="${question}"\n  answer="${answer}"\n>}}\n${options.join('\n')}\n{{< /multiplechoice >}}\n`;
  const spont = choice('Is the reaction spontaneous or nonspontaneous?', 'nonspontaneous', ['spontaneous', 'nonspontaneous']);
  const anode = choice('Which electrode is the site of oxidation?', 'the zinc electrode', ['the zinc electrode', 'the copper electrode', 'the salt bridge']);
  const term = choice('Which term names a cell that an outside source of power drives?', 'electrolytic cell', ['electrolytic cell', 'galvanic cell']);
  const both = run('a select-the-term multiple-choice item on the sentence that defines the electrolytic cell; and a multiple-choice item whose key is the zinc electrode.', term + anode);
  assert.equal(both.length, 2, 'two keys, each in a clause that names one choice');
  assert.deepEqual(run('a multiple-choice item keyed nonspontaneous, as the source prints it.', spont), [], 'a key the stem prints (spontaneous or nonspontaneous) is the stem\'s words');
  assert.deepEqual(run('4 multiple-choice items asking, for each part, whether it is the electrolytic cell.', term), [], 'a count of items names a group, not one choice');
  assert.match(both[0].message, /multiple-choice/);
  assert.equal(run('the answer “the zinc electrode” kept.', anode).length, 1, 'a quotation, three words');
  assert.deepEqual(run('a spontaneous-or-nonspontaneous multiple-choice item per reaction.', spont), [], 'every option named: the item described, not keyed');
  assert.deepEqual(run('the exercise adapted as 2 multiple-choice items.', spont + anode), [], 'no key');
  const yes = choice('Could Mg be used?', 'yes', ['yes', 'no']);
  assert.deepEqual(run('one yes-or-no multiple-choice item per metal; the answer yes printed in the body.', yes), [], 'a common short word is not read');
  assert.deepEqual(run('the figure of the zinc electrode re-encoded as WebP.', anode), [], 'a clause that names no choice, unquoted: an ordinary phrase');
  // The sweep of December 4, 2026 (2.1 L206): a clause that prints another
  // item's whole option list names that item's options and keys no other;
  // the same key beside the item it keys, outside such a list, is a hit.
  const xy = choice('Do compounds X and Y illustrate a law?', 'the law of multiple proportions', ['the law of definite proportions', 'the law of multiple proportions', 'neither']);
  const proust = choice('Which law does the following statement describe? All samples of a pure compound contain the same elements in the same proportion by mass.', 'the law of definite proportions', ['the law of multiple proportions', 'the law of definite proportions', 'the law of conservation of matter']);
  assert.deepEqual(run('for compounds X and Y, a three-option multiple-choice item in the stem’s own order (the law of definite proportions, the law of multiple proportions, or neither).', xy + proust), [], '2.1: another item\'s whole option list');
  assert.equal(run('a select-the-term multiple-choice item on what Proust demonstrated, and a text-recall item on the second name of the law of definite proportions.', xy + proust).length, 1, '2.1 before the sweep: the key beside the item it keys');
  assert.equal(run('for compounds X and Y, a multiple-choice item (the law of definite proportions or neither).', xy + proust).length, 1, 'part of an option list is no list');
  assert.ok(CH17B_LINTS_ON.includes('footer-prints-choice-key'), 'on: 0 hits on the book after the sweep, December 4, 2026');
});

// 17.6 (the 17.5–17.7 readings): the five sacrificial-anode yes/no items had
// their keys in the body ("a more active metal such as zinc or magnesium"),
// a Key term, and a figure, and the footer said nothing. Playbook "The
// footer": a body that prints the key of an item the page cannot move "is
// disclosed in ONE clause" — linted for rate laws only until now.
test('a list-members yes/no family whose yes-set a body sentence prints is disclosed in the footer (17.6)', () => {
  const run = (body, footer) => { const text = `${body}\n\n## Practice\n\n${['Ag', 'Au', 'Mg', 'Ni', 'Zn'].map((metal) => `{{< multiplechoice\n  question="Consider the following metal: ${metal}. Could this metal be used as a sacrificial anode?"\n  answer="${['Mg', 'Zn'].includes(metal) ? 'yes' : 'no'}"\n>}}\nyes\nno\n{{< /multiplechoice >}}\n`).join('\n')}\n---\n\n<small>Changes: ${footer}</small>\n`; return CH17B_LINTS['list-members-key-in-body'](text, itemsOf(text), CHEM); };
  const body = 'Corrosion can be prevented by connecting the tank to a more active metal such as zinc or magnesium.';
  const hits = run(body, 'the 3 exercises adapted as 7 items.');
  assert.equal(hits.length, 1, '17.6 before: one hit for the family');
  assert.match(hits[0].message, /Mg, Zn|Zn, Mg/);
  assert.ok(CH17B_LINTS_ON.includes('list-members-key-in-body'), 'on: 0 hits on the book, December 4, 2026');
  assert.deepEqual(run(body, 'the paragraph on cathodic protection prints the keys of two of the sacrificial-anode multiple-choice items, which remain as the source asks them.'), [], '17.6 after: the clause');
  assert.equal(run('Use $\\ce{Mg}$ or $\\ce{Zn}$ as the anode.', 'nothing.').length, 1, 'formulas in \\ce');
  assert.deepEqual(run('Zinc, magnesium, and silver are metals.', 'nothing.'), [], 'a no-member in the sentence: a list, not the key');
  assert.deepEqual(run('Zinc is a metal. Magnesium burns.', 'nothing.'), [], 'the yes-members in different sentences');
});
