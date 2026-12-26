import assert from 'node:assert/strict';
import test from 'node:test';
import { moduleTables, pageSkeleton, pageTables, sourceSkeleton, splitRow } from '../lib/source-tables.mjs';
import { parseXml } from '../lib/openstax-source.mjs';
import { compareTables } from './verify-source-tables.mjs';
import { cellMarkdown, draftTables, mathToCe } from '../source/appendix-draft.mjs';

const M = 'xmlns:m="http://www.w3.org/1998/Math/MathML"';
const table = (rows, { cols = 2, head = '' } = {}) => `<document ${M}><content><table id="t"><tgroup cols="${cols}">`
  + `${Array.from({ length: cols }, (_, i) => `<colspec colnum="${i + 1}" colname="c${i + 1}"/>`).join('')}`
  + `<thead>${head}</thead><tbody>${rows}</tbody></tgroup></table></content></document>`;
const row = (...cells) => `<row>${cells.map((cell) => (cell.startsWith('<entry') ? cell : `<entry>${cell}</entry>`)).join('')}</row>`;
const TIMES = '<m:math><m:mo>×</m:mo></m:math>';
const entryOf = (xml) => parseXml(`<entry ${M}>${xml}</entry>`).children[0];

test('a skeleton is the characters without the typesetting', () => {
  assert.equal(sourceSkeleton(entryOf(`1.6605402 ${TIMES}  10<sup>−27</sup> kg`)), '1.6605402×10-27kg');
  assert.equal(pageSkeleton('$1.6605402 \\times 10^{-27}$ kg'), '1.6605402×10-27kg');
  assert.equal(pageSkeleton('$6.02214076 \\times 10^{23}\\ \\text{mol}^{-1}$'), '6.02214076×1023mol-1');
  assert.equal(pageSkeleton('101,325 Pa'), pageSkeleton('$101{,}325$ Pa'), 'a thousands separator is typesetting');
  assert.equal(pageSkeleton('−531'), '-531', 'the three minus signs are one');
  assert.equal(pageSkeleton('–531'), '-531');
  assert.equal(pageSkeleton('Acid or Base\\*'), 'AcidorBase', 'a footnote mark is not content');
  assert.equal(pageSkeleton('\\[Co(en)₃\\](ClO₄)₃'), '[Co(en)3](ClO4)3', 'escaped brackets are brackets');
  assert.equal(pageSkeleton('$C^\\circ$(H₂O(*l*)) = 4.184 ${}^\\circ\\text{C}^{-1}$'), 'C°(H2O(l))=4.184°C-1', 'emphasis outside math is not a hydrate dot');
  assert.equal(pageSkeleton('$\\ce{CuSO4*5H2O}$'), 'CuSO4·5H2O', 'inside math it is');
});

test('marks tell a subscript from a superscript in a text cell', () => {
  const source = entryOf('Al<sup>3+</sup>(<emphasis effect="italics">aq</emphasis>)');
  assert.equal(sourceSkeleton(source, { marks: true }), 'Al^3+(aq)');
  assert.equal(pageSkeleton('Al³⁺(*aq*)', { marks: true }), 'Al^3+(aq)');
  assert.equal(pageSkeleton('Al₃₊(*aq*)', { marks: true }), 'Al_3+(aq)', 'the same characters, lowered, are a different cell');
  assert.equal(pageSkeleton('Al₃₊(*aq*)'), pageSkeleton('Al³⁺(*aq*)'), 'without marks they are not told apart');
});

test('MathML that a flat reading scrambles: a fraction, a nuclide', () => {
  const half = entryOf('<m:math><m:mfrac><m:mn>1</m:mn><m:mn>2</m:mn></m:mfrac><m:msub><m:mtext>H</m:mtext><m:mn>2</m:mn></m:msub></m:math>');
  assert.equal(sourceSkeleton(half), '1/2H2');
  assert.equal(pageSkeleton('$\\ce{1/2 H2}$'), '1/2H2');
  const nuclide = entryOf('<m:math><m:msubsup><m:mrow/><m:mrow><m:mn>6</m:mn></m:mrow><m:mn>14</m:mn></m:msubsup><m:mtext>C</m:mtext></m:math>');
  assert.equal(sourceSkeleton(nuclide), '146C', 'superscript first, as the page writes it');
  assert.equal(pageSkeleton('$\\ce{^{14}_{6}C}$'), '146C');
  assert.equal(mathToCe(nuclide.children[0]), '^{14}_{6}C');
});

test('a table is laid on its grid: spans carry, titles and group rows are marked', () => {
  const xml = table(
    row('<entry namest="c1" nameend="c2">aluminum</entry>')
    + row('<entry morerows="1">arsenic</entry>', 'first')
    + row('second'),
    { head: row('<entry namest="c1" nameend="c2">The Title</entry>') + row('Acid', 'Formula') },
  );
  const [parsed] = moduleTables(xml);
  assert.equal(parsed.columns, 2);
  assert.deepEqual(parsed.head.map((r) => r.spanning), [true, false]);
  assert.deepEqual(parsed.body.map((r) => r.spanning), [true, false, false]);
  assert.equal(parsed.body[2].cells[0].carried, true, 'the morerows cell appears again on the row below');
  assert.equal(sourceSkeleton(parsed.body[2].cells[0].node), 'arsenic');
});

test('a Markdown row splits on bars, but not inside math or a shortcode', () => {
  assert.deepEqual(splitRow('| a | $|x|$ | c \\| d |'), ['a', '$|x|$', 'c \\| d']);
  const { tables } = pageTables('## Heading\n\n**Title**\n\n| A | B |\n|---|---|\n| 1 | 2 |\n\ntext\n');
  assert.equal(tables.length, 1);
  assert.deepEqual([tables[0].heading, tables[0].title, tables[0].header, tables[0].rows], ['Heading', 'Title', ['A', 'B'], [['1', '2']]]);
});

const SOURCE = table(
  row('<entry namest="c1" nameend="c2">aluminum</entry>')
  + row('Al<sup>3+</sup>(<emphasis effect="italics">aq</emphasis>)', '–531')
  + row('meter (m)', '= 39.37 inches (in.)<newline/>= 1.094 yards (yd)')
  + row('<m:math><m:msup><m:mtext>Ce</m:mtext><m:mn>3</m:mn></m:msup><m:mo>+</m:mo><m:mn>3</m:mn><m:msup><m:mtext>e</m:mtext><m:mo>−</m:mo></m:msup><m:mo>⟶</m:mo><m:mtext>Ce</m:mtext></m:math>', '−2.483'),
  { head: row('<entry namest="c1" nameend="c2">Data</entry>') + row('Substance', `Value<footnote id="f">in kJ</footnote>`) },
);
const PAGE = [
  '**Data**', '',
  '| Substance | Value\\* |', '|---|---|',
  '| **aluminum** | |',
  '| Al³⁺(*aq*) | −531 |',
  '| meter (m) | = 39.37 inches (in.) |',
  '| meter (m) | = 1.094 yards (yd) |',
  '| $\\ce{Ce^3 + 3e^- -> Ce}$ | −2.483 |', '',
  '\\* in kJ', '',
].join('\n');

test('a faithful page matches: title, header, group row, split lines, footnote', () => {
  const result = compareTables(SOURCE, PAGE);
  assert.deepEqual(result.errors, []);
  assert.equal(result.cells, 1 + 2 + 1 + 2 + 2 + 2 + 2 + 1, 'every title, header, body cell, and footnote is counted');
});

test('a changed digit, a dropped row, and a lowered charge each fail', () => {
  assert.match(compareTables(SOURCE, PAGE.replace('−531', '−513')).errors.join('\n'), /the source reads "-531", the page "-513"/);
  assert.match(compareTables(SOURCE, PAGE.replace('| meter (m) | = 1.094 yards (yd) |\n', '')).errors.join('\n'), /the source has 5 row\(s\), the page 4/);
  assert.match(compareTables(SOURCE, PAGE.replace('Al³⁺', 'Al₃₊')).errors.join('\n'), /the source reads "Al\^3\+\(aq\)", the page "Al_3\+\(aq\)"/);
  assert.match(compareTables(SOURCE, PAGE.replace('\\* in kJ', '')).errors.join('\n'), /a table footnote is not on the page/);
  assert.match(compareTables(SOURCE, PAGE.replace('**Data**', '**Date**')).errors.join('\n'), /the source titles it "Data", the page "Date"/);
});

test('a corrected cell needs its deviation, and a deviation needs its cell', () => {
  const corrected = PAGE.replace('Ce^3 + 3e^-', 'Ce^3+ + 3e^-');
  assert.match(compareTables(SOURCE, corrected).errors.join('\n'), /the source reads "Ce3\+3e-→Ce", the page "Ce3\+\+3e-→Ce"/);
  const notes = { deviations: [['Ce3+3e-→Ce', 'Ce3++3e-→Ce', 'the ion is printed without its plus sign']] };
  assert.deepEqual(compareTables(SOURCE, corrected, notes).errors, []);
  assert.match(compareTables(SOURCE, PAGE, notes).errors.join('\n'), /stale deviation/);
});

test('an added table is named, a folded table is unfolded, and a set is matched in any order', () => {
  const extra = `${PAGE}\n**Extra**\n\n| A |\n|---|\n| 1 |\n`;
  assert.match(compareTables(SOURCE, extra).errors.join('\n'), /the module has 1 table\(s\) and the page 2/);
  assert.deepEqual(compareTables(SOURCE, extra, { added: ['Extra'] }).errors, []);
  assert.match(compareTables(SOURCE, PAGE, { added: ['Extra'] }).errors.join('\n'), /1 added table\(s\) are listed but 0 found/);

  const folded = table(row('C', '5730 y', 'Bi', '5.01 d') + row('N', '9.97 m', 'Po', '138.4 d'), {
    cols: 4, head: row('Isotope', 'Half-Life', 'Isotope', 'Half-Life'),
  });
  const list = (rows) => `| Isotope | Half-Life |\n|---|---|\n${rows.map((r) => `| ${r.join(' | ')} |`).join('\n')}\n`;
  const inPrint = [['C', '5730 y'], ['N', '9.97 m'], ['Bi', '5.01 d'], ['Po', '138.4 d']];
  assert.deepEqual(compareTables(folded, list(inPrint), { unfold: 2 }).errors, []);
  const resorted = [inPrint[2], inPrint[0], inPrint[1], inPrint[3]];
  assert.notDeepEqual(compareTables(folded, list(resorted), { unfold: 2 }).errors, [], 'a different order fails unless the note allows it');
  assert.deepEqual(compareTables(folded, list(resorted), { unfold: 2, anyOrder: true }).errors, []);
  const wrong = resorted.map((r) => (r[0] === 'Po' ? ['Po', '138.5 d'] : r));
  assert.match(compareTables(folded, list(wrong), { unfold: 2, anyOrder: true }).errors.join('\n'), /138\.4d.*138\.5d/, 'a set still compares every cell');
});

test('an image in a cell stays visible until a note says what it is', () => {
  const xml = table(row('arsenic', '<entry><media alt="x"><image src="../../media/form1.jpg"/></media></entry>', '<entry><media alt="y"><image src="../../media/ls_arsenic.jpg"/></media></entry>'), {
    cols: 3, head: row('Acid', 'Formula', 'Lewis Structure'),
  });
  const page = '| Acid | Formula |\n|---|---|\n| arsenic | **H₂**AsO₄⁻ |\n';
  assert.match(compareTables(xml, page).errors.join('\n'), /\[img:form1\]/);
  const notes = { images: { form1: 'H_2AsO_4^-' }, figures: /^ls_/, droppedHeads: ['LewisStructure'] };
  assert.deepEqual(compareTables(xml, page, notes).errors, []);
  assert.match(compareTables(xml, page.replace('AsO₄⁻', 'AsO₄²⁻'), notes).errors.join('\n'), /H_2AsO_4\^-/);
});

test('the draft writes the house notation from the CNXML', () => {
  const md = (xml) => cellMarkdown(entryOf(xml));
  assert.equal(md(`1.6605402 ${TIMES}  10<sup>−27</sup> kg`), '$1.6605402 \\times 10^{-27}$ kg');
  assert.equal(md('Al<sup>3+</sup>(<emphasis effect="italics">aq</emphasis>)'), 'Al³⁺(*aq*)');
  assert.equal(md('HCO<sub>3</sub> <sup>–</sup>(<emphasis effect="italics">aq</emphasis>)'), 'HCO₃⁻(*aq*)', 'a stray space before the charge goes');
  assert.equal(md('–531'), '−531', 'a minus sign in a sentence is U+2212');
  assert.equal(md('J K<sup>−1</sup>'), '$\\text{J}\\ \\text{K}^{-1}$');
  assert.equal(md('<emphasis effect="italics">K<sub>a</sub></emphasis> at 25 °C'), '$K_\\text{a}$ at 25 °C');
  assert.equal(md('[Co(en)<sub>3</sub>](ClO<sub>4</sub>)<sub>3</sub>'), '$\\ce{[Co(en)3](ClO4)3}$', 'bare, Markdown reads a link; escaped, KaTeX reads a display');
  assert.equal(md('[Co(en)<sub>2</sub>Cl<sub>2</sub>]Cl, <emphasis effect="italics">cis</emphasis>'), '$\\ce{[Co(en)2Cl2]Cl}$, *cis*');
  const draft = draftTables(SOURCE, { groups: 'rows' });
  assert.match(draft, /^\*\*Data\*\*$/m);
  assert.match(draft, /^\| Substance \| Value\\\* \|$/m);
  assert.match(draft, /^\| \*\*aluminum\*\* \|  \|$/m);
  assert.match(draft, /^\| meter \(m\) \| = 39\.37 inches \(in\.\) \|\n\| meter \(m\) \| = 1\.094 yards \(yd\) \|$/m, 'one row per printed line');
  assert.match(draft, /^\| \$\\ce\{Ce\^3 \+ 3e\^- -> Ce\}\$ \| −2\.483 \|$/m);
  assert.match(draft, /^\\\* in kJ$/m);
  assert.deepEqual(compareTables(SOURCE, draft).errors, [], 'what the draft writes, the gate accepts');
});

// A section page's table (17.3, December 3, 2026): its author dropped the
// last of 37 rows, and nothing read a section page's table against its
// module. Held: the data rows, each by its last number, in any order.
test('a section page\'s table keeps every source row and each row\'s last number (17.3)', async () => {
  const { compareSectionTables } = await import('./verify-source-tables.mjs');
  const potentials = table(
    row('F<sub>2</sub>(<emphasis effect="italics">g</emphasis>) + 2e<sup>−</sup> ⟶ 2F<sup>−</sup>(<emphasis effect="italics">aq</emphasis>)', '+2.866')
    + row('Cu<sup>2+</sup>(<emphasis effect="italics">aq</emphasis>) + 2e<sup>−</sup> ⟶ Cu(<emphasis effect="italics">s</emphasis>)', '+0.34')
    + row('Zn(OH)<sub>2</sub>(<emphasis effect="italics">s</emphasis>) + 2e<sup>−</sup> ⟶ Zn(<emphasis effect="italics">s</emphasis>) + 2OH<sup>−</sup>(<emphasis effect="italics">aq</emphasis>)', '−1.245')
    + row('Zn<sup>2+</sup>(<emphasis effect="italics">aq</emphasis>) + 2e<sup>−</sup> ⟶ Zn(<emphasis effect="italics">s</emphasis>)', '−0.7618')
    + row('Mg<sup>2</sup>(<emphasis effect="italics">aq</emphasis>) + 2e<sup>−</sup> ⟶ Mg(<emphasis effect="italics">s</emphasis>)', '−2.372')
    + row('Li<sup>+</sup>(<emphasis effect="italics">aq</emphasis>) + e<sup>−</sup> ⟶ Li(<emphasis effect="italics">s</emphasis>)', '−3.04'),
    { head: row('<entry namest="c1" nameend="c2">Selected Potentials</entry>') + row('Half-Reaction', 'E° (V)') },
  );
  const rows = [
    '| $\\ce{F2(g) + 2e^- -> 2F^-(aq)}$ | +2.866 |',
    '| $\\ce{Cu^2+(aq) + 2e^- -> Cu(s)}$ | +0.34 |',
    '| $\\ce{Zn^2+(aq) + 2e^- -> Zn(s)}$ | −0.7618 |',
    '| $\\ce{Zn(OH)2(s) + 2e^- -> Zn(s) + 2OH^-(aq)}$ | −1.245 |',
    '| $\\ce{Mg^2+(aq) + 2e^- -> Mg(s)}$ | −2.372 |',
    '| $\\ce{Li^+(aq) + e^- -> Li(s)}$ | −3.04 |',
  ];
  const page = (body, after = '') => ['## Body', '', '**Selected Potentials**', '', '| Half-Reaction | $E^\\circ$ (V) |', '|---|---|', ...body, '', after, '', '## Next', ''].join('\n');
  // A row moved and a charge restored: the rows are a set, held by number.
  assert.deepEqual(compareSectionTables(potentials, page(rows)).errors, []);
  // The last row dropped (17.3 as first authored).
  const dropped = compareSectionTables(potentials, page(rows.slice(0, -1))).errors.join('\n');
  assert.match(dropped, /the source has 6 data row\(s\), the page 5/);
  assert.match(dropped, /Li\+\(aq\)\+e-→Li\(s\).*-3\.04.*not on the page/);
  // A number changed: a defect unless a deviation and a Source note under the table say so.
  const changed = rows.map((line) => line.replace('+0.34', '+0.337'));
  assert.match(compareSectionTables(potentials, page(changed)).errors.join('\n'), /the source prints \+0\.34, the page \+0\.337/);
  const notes = { deviations: [['+0.34', '+0.337', 'a test correction']] };
  assert.match(compareSectionTables(potentials, page(changed), notes).errors.join('\n'), /no Source note under the table/);
  assert.deepEqual(compareSectionTables(potentials, page(changed, '*Source note:* the copper value is corrected.'), notes).errors, []);
  assert.match(compareSectionTables(potentials, page(rows, '*Source note:* x.'), notes).errors.join('\n'), /stale deviation/);
  // A titled source table the page does not carry.
  assert.match(compareSectionTables(potentials, '## Body\n\nNo table.\n').errors.join('\n'), /"SelectedPotentials" is not on the page/);
});

// Chemistry 21.4 (December 12, 2026): the seaborgium row of the table of
// transuranium elements prints two reactions in one entry, an <m:mtable> in
// the source and an `aligned` display on the page. The page skeleton kept
// the display's frame (`aligned&…\&…aligned`), so the cell did not open with
// a number, and the section reading took the atomic number for the row's
// last number while the source's was the reactions'.
test('an aligned display is the lines of one cell, as the source\'s mtable is (21.4)', async () => {
  const { compareSectionTables } = await import('./verify-source-tables.mjs');
  const nuclide = (mass, charge, symbol) => `<m:msubsup><m:mrow/><m:mrow><m:mn>${charge}</m:mn></m:mrow><m:mn>${mass}</m:mn></m:msubsup><m:mtext>${symbol}</m:mtext>`;
  const reaction = (a, b, c) => `<m:mtr><m:mtd>${nuclide(...a)}<m:mo>+</m:mo>${nuclide(...b)}<m:mo>⟶</m:mo>${nuclide(...c)}</m:mtd></m:mtr>`;
  const two = `<m:math><m:mtable columnalign="left">${reaction([206, 82, 'Pb'], [54, 24, 'Cr'], [257, 106, 'Sg'])}${reaction([249, 98, 'Cf'], [18, 8, 'O'], [263, 106, 'Sg'])}</m:mtable></m:math>`;
  const display = '$\\begin{aligned} &\\ce{^{206}_{82}Pb + ^{54}_{24}Cr -> ^{257}_{106}Sg} \\\\ &\\ce{^{249}_{98}Cf + ^{18}_{8}O -> ^{263}_{106}Sg} \\end{aligned}$';
  assert.equal(pageSkeleton(display), sourceSkeleton(entryOf(two)));
  assert.equal(pageSkeleton('$\\ce{A \\& B}$'), 'A\\&B', 'an escaped ampersand is not an alignment point');
  const module = table(row('seaborgium', 'Sg', '106', two), { cols: 4, head: row('Name', 'Symbol', 'Atomic Number', 'Reaction') });
  const page = (cell) => ['## Body', '', '| Name | Symbol | Atomic Number | Reaction |', '|---|---|---|---|', `| seaborgium | Sg | 106 | ${cell} |`, '', '## Next', ''].join('\n');
  assert.deepEqual(compareSectionTables(module, page(display)).errors, []);
  assert.match(compareSectionTables(module, page(display.replace('{18}_{8}O', '{16}_{8}O'))).errors.join('\n'), /the row "seaborgium" \(column 4\) — the source prints/);
  // The atomic number, an earlier column, is held too, and the display still reads.
  assert.match(compareSectionTables(module, page(display).replace('| 106 |', '| 107 |')).errors.join('\n'), /the row "seaborgium" \(column 3\) — the source prints 106, the page 107/);
});

// Chemistry 21.4 (December 12, 2026): the page corrects meitnerium's atomic
// number, 107 in the source, to 109, with a Source note. The reading held a
// row's last numeric cell only — the reaction — so the correction was not
// read, could not be listed, and a slip in any earlier column passed.
test('every numeric cell of a section row is held, not the last alone (21.4)', async () => {
  const { compareSectionTables, numericCellDifferences } = await import('./verify-source-tables.mjs');
  const module = table(
    row('bohrium', 'Bh', '107', '209 83Bi + 54 24Cr ⟶ 262 107Bh + 1 0n')
    + row('meitnerium', 'Mt', '107', '209 83Bi + 58 26Fe ⟶ 266 109Mt + 1 0n'),
    { cols: 4, head: row('Name', 'Symbol', 'Atomic Number', 'Reaction') },
  );
  const page = (z, after = '') => ['## Body', '', '| Name | Symbol | Atomic Number | Reaction |', '|---|---|---|---|',
    '| bohrium | Bh | 107 | 209 83Bi + 54 24Cr ⟶ 262 107Bh + 1 0n |',
    `| meitnerium | Mt | ${z} | 209 83Bi + 58 26Fe ⟶ 266 109Mt + 1 0n |`, '', after, '', '## Next', ''].join('\n');
  assert.deepEqual(compareSectionTables(module, page('107')).errors, []);
  const result = compareSectionTables(module, page('107'));
  assert.equal(result.cells, 4, 'two numeric cells in each of two rows');
  assert.match(compareSectionTables(module, page('109')).errors.join('\n'), /the row "meitnerium" \(column 3\) — the source prints 107, the page 109/);
  const notes = { deviations: [['107', '109', 'erratum 4192']] };
  assert.match(compareSectionTables(module, page('109'), notes).errors.join('\n'), /\(column 3\) corrects 107 to 109, and there is no Source note/);
  assert.deepEqual(compareSectionTables(module, page('109', '*Source note:* meitnerium is 109.'), notes).errors, []);
  // A listing the page no longer needs is stale under the widened reading.
  assert.match(compareSectionTables(module, page('107', '*Source note:* x.'), notes).errors.join('\n'), /stale deviation "107" → "109"/);

  // Rows laid column on column: a cell that opens with a number on either
  // side is compared whole (18.5's first row, a reaction the page rewrites).
  assert.deepEqual(numericCellDifferences(['MH or MH2 → MOH', 'ionic'], ['2M + H2 → 2MH', 'ionic']).differences, [['2', '2 2 2', 0]]);
  assert.deepEqual(numericCellDifferences(['H2O', 'water'], ['H2O', 'water']), { compared: 0, differences: [] }, 'a formula cell is not a numeric cell');
  // A page that sets the row in fewer cells: the numeric cells in order.
  assert.deepEqual(numericCellDifferences(['24.0', '2.69', '6.13'], ['24.0', '2.69 6.13']).differences, [['24.0 | 2.69 | 6.13', '24.0 | 2.69 6.13', null]]);
  assert.deepEqual(numericCellDifferences(['C', '12.01', '12.01'], ['C', '12.01 (12.01)']).differences, [['12.01 | 12.01', '12.01 12.01', null]]);
  assert.deepEqual(numericCellDifferences(['a', '1.5', '', '2'].filter(Boolean), ['a', 'note', '1.5', '2']).differences, [], 'an added text cell does not shift the numbers');
  assert.deepEqual(numericCellDifferences(['+0.34'], ['0.34']).differences, [], 'a plus sign is the page\'s to drop');
});

// Ruled December 12, 2026: a section table's corrected number needs its
// Source note DIRECTLY under the table. 3.1's table of the elements passed on
// the potassium example's note, two paragraphs and a figure further down.
test('a section table\'s Source note sits directly under it, past its footnotes only', async () => {
  const { compareSectionTables, sourceNoteUnder } = await import('./verify-source-tables.mjs');
  const lines = ['| A | B |', '|---|---|', '| 1 | 2 |', '', '\\* a footnote', '† another', '', '*Source note:* x.', '', 'Body.'];
  assert.equal(sourceNoteUnder(lines, 2), true, 'past the table\'s footnotes');
  assert.equal(sourceNoteUnder(['| 1 |', '', 'Body text.', '', '*Source note:* x.'], 0), false, 'a body paragraph between');
  assert.equal(sourceNoteUnder(['| 1 |', '', '{{< mediafigure src="x" >}}', '', '*Source note:* x.'], 0), false, 'a figure between');
  assert.equal(sourceNoteUnder(['| 1 |', '', '## Next', '', '*Source note:* x.'], 0), false, 'a heading between');
  assert.equal(sourceNoteUnder(['| 1 |', '', '*Source note:* first.', '', '*Source note:* second.'], 0), true);
  const module = table(row('C', '12.01'), { head: row('Element', 'Mass') });
  const page = (after) => ['## Body', '', '| Element | Mass |', '|---|---|', '| C | 12.011 |', '', ...after, '', '## Next', ''].join('\n');
  const notes = { deviations: [['12.01', '12.011', 'periodic table']] };
  assert.deepEqual(compareSectionTables(module, page(['*Source note:* from Appendix A.']), notes).errors, []);
  assert.match(compareSectionTables(module, page(['Body paragraph.', '', '*Source note:* about something else.']), notes).errors.join('\n'), /no Source note under the table/);
});

// Chemistry 21.6 (December 12, 2026): the table "Health Effects of
// Radiation" prints the exposure 1000 once with morerows="2" and 2000 once
// with morerows="3" — over two rows and the note row after them. The page
// repeats each exposure on every row its span covers, as the appendix rule
// does, and the section reading took the repeated number for a changed one.
test('a section row inside a morerows span may leave the carried cell blank or repeat it exactly (21.6)', async () => {
  const { compareSectionTables } = await import('./verify-source-tables.mjs');
  const module = table(
    row('400', 'possible death', 'within 2 months')
    + row('<entry morerows="2">1000</entry>', 'destruction of intestinal lining', '—')
    + row('internal bleeding', '—')
    + row('death', '1–2 weeks')
    + row('<entry/>', 'coma', '—')
    + row('<entry morerows="3">2000</entry>', 'loss of consciousness;', 'minutes')
    + row('death', 'hours to days'),
    { cols: 3, head: row('Exposure (rem)', 'Health Effect', 'Time to Onset') },
  );
  const page = (body) => ['## Body', '', '| Exposure (rem) | Health Effect | Time to Onset |', '|---|---|---|', ...body, '', '## Next', ''].join('\n');
  const rows = (first, second, coma = '', last = '2000') => [
    '| 400 | possible death | within 2 months |', '| 1000 | destruction of intestinal lining | — |',
    `| ${first} | internal bleeding | — |`, `| ${second} | death | 1–2 weeks |`, `| ${coma} | coma | — |`,
    '| 2000 | loss of consciousness; | minutes |', `| ${last} | death | hours to days |`,
  ];
  assert.deepEqual(compareSectionTables(module, page(rows('', ''))).errors, [], 'the carried cell left blank');
  assert.deepEqual(compareSectionTables(module, page(rows('1000', '1000'))).errors, [], 'the carried cell repeated');
  assert.deepEqual(compareSectionTables(module, page(rows('1000', ''))).errors, [], 'repeated on one row, blank on the other');
  assert.deepEqual(compareSectionTables(module, page(rows('', '', '', ''))).errors, [], 'a span that runs past the table\'s end, blank');
  assert.equal(compareSectionTables(module, page(rows('1000', '1000'))).rows, 7);
  assert.equal(compareSectionTables(module, page(rows('1000', '1000', '1000'))).tables, 1, 'an untitled table whose page repeats its spans is still paired');
  // Any other number on a row the span covers still differs.
  assert.match(compareSectionTables(module, page(rows('1000', '2000'))).errors.join('\n'), /the row "death" — the source prints 1 -2, the page 2000 \| 1 -2/);
  assert.match(compareSectionTables(module, page(rows('100', ''))).errors.join('\n'), /the row "internalbleeding" — the source prints no number, the page 100/);
  // A number repeated on a row outside every span still differs.
  assert.match(compareSectionTables(module, page(rows('1000', '1000', '1000'))).errors.join('\n'), /the row "coma" — the source prints no number, the page 1000/);
});
