/**
 * Run with:  node --test tools/verify/verify-source-tables.physics.test.mjs
 *
 * The table gate on the Physics appendices (Physics 1 gate rulings, December
 * 23, 2026): a changed, turned, or dropped exponent, a dropped subscript, and
 * a cell the source sets on several lines, on what tools/source/appendix-draft.mjs
 * writes from the pinned CNXML; and, since December 24, 2026, the seven pages
 * themselves with their TABLE_NOTES.
 */
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { pageSkeleton, sourceSkeleton } from '../lib/source-tables.mjs';
import { parseXml } from '../lib/openstax-source.mjs';
import { draftTables } from '../source/appendix-draft.mjs';
import { constantDeviations, loadConstants } from '../source/constants-table.mjs';
import { SECTION_TABLE_NOTES, TABLE_NOTES, compareSectionTables, compareTables } from './verify-source-tables.mjs';

const modules = new URL('../../sources/openstax/osbooks-university-physics-bundle/modules/', import.meta.url).pathname;
const pinned = {
  skip: !existsSync(modules) && !process.env.ATHENAEUM_REQUIRE_SOURCES
    && 'run npm run source:fetch -- --bundle university-physics-bundle first (not checked out)',
};
const appendix = (id) => {
  const xml = readFileSync(`${modules}${id}/index.cnxml`, 'utf8');
  return { xml, page: draftTables(xml, { notation: 'tex' }) };
};
/** The page with one string replaced, which must be there. */
const changed = (page, from, to) => {
  assert.ok(page.includes(from), from);
  return page.replace(from, () => to);
};
const errorsOf = ({ xml }, page) => compareTables(xml, page).errors;

// Appendix B types a footnote mark as a literal `*`, which the page reading
// drops: its one row in TABLE_NOTES comes with the page.
const MARK = /^table 6 .*1centimetermercury\*/;

test('every table of the Physics appendices agrees with what the drafter writes', pinned, () => {
  for (const id of ['m58777', 'm58615', 'm58616', 'm58617', 'm58618', 'm58620']) {
    const own = appendix(id);
    assert.deepEqual(errorsOf(own, own.page).filter((error) => !MARK.test(error)), [], id);
  }
});

test('one exponent changed, turned, or dropped is reported, and one subscript dropped', pinned, () => {
  const constants = appendix('m58616');
  const factors = appendix('m58615');
  for (const [own, from, to] of [
    [constants, '\\times 10^{-24}\\ \\text{J/T}', '\\times 10^{-23}\\ \\text{J/T}'],
    [constants, '\\times 10^{-24}\\ \\text{J/T}', '\\times 10^{24}\\ \\text{J/T}'],
    [constants, '\\times 10^{23}', '\\times 1023'],
    [constants, '$m_e$', '$me$'],
    [constants, 'N_\\text{A}', 'N\\text{A}'],
    [constants, '\\text{m}^2', '\\text{m}2'],
    [constants, '\\text{m}^2', '\\text{m}_2'],
    [factors, '$10^{2}$', '$10^{3}$'],
    [factors, '$10^{2}$', '$10^{-2}$'],
    [factors, '$10^{2}$', '102'],
    [factors, '$10^{2}$', '$102$'],
  ]) {
    assert.equal(errorsOf(own, changed(own.page, from, to)).filter((error) => !MARK.test(error)).length, 1, `${from} → ${to}`);
  }
});

test('Appendix C\'s Planck cell keeps its two lines in one cell, and each line is compared', pinned, () => {
  const own = appendix('m58616');
  const symbol = '$\\begin{aligned}&h \\\\ &\\hbar=\\frac{h}{2\\pi}\\end{aligned}$';
  const row = own.page.split('\n').find((line) => line.includes(symbol));
  const value = row.split(' | ')[2].replace(/ \|$/, '');
  const [first] = value.replace(/^\$\\begin\{aligned\}|\\end\{aligned\}\$$/g, '').split(' \\\\ ').map((line) => `$${line.replace(/^&/, '')}$`);
  for (const [from, to] of [
    [symbol, '$h$'],
    [symbol, '$\\hbar=\\frac{h}{2\\pi}$'],
    [symbol, '$\\begin{aligned}&\\hbar=\\frac{h}{2\\pi} \\\\ &h\\end{aligned}$'],
    [symbol, '$h\\hbar=\\frac{h}{2\\pi}$'],
    [value, first],
    [row, `| Planck’s constant | $h$ | ${first} |`],
  ]) assert.notDeepEqual(errorsOf(own, changed(own.page, from, to)), [], to);
  // One row per printed line, as Chemistry's pages write it, is still read:
  // the source breaks the symbol with a <newline/>, the value inside one
  // formula, which each row repeats.
  const split = (one, two) => changed(own.page, row, `| Planck’s constant | ${one} | ${value} |\n| Planck’s constant | ${two} | ${value} |`);
  const [h, bar] = ['$h$', '$\\hbar=\\frac{h}{2\\pi}$'];
  assert.deepEqual(errorsOf(own, split(h, bar)), []);
  assert.notDeepEqual(errorsOf(own, split(bar, h)), []);
});

const table = (...rows) => `<document xmlns:m="http://www.w3.org/1998/Math/MathML"><table><tgroup cols="2"><colspec colname="c1"/><colspec colname="c2"/><tbody>${rows.map((cells) => `<row>${cells.map((cell) => `<entry>${cell}</entry>`).join('')}</row>`).join('')}</tbody></tgroup></table></document>`;
const page = (...rows) => ['| a | b |', '|---|---|', ...rows.map((cells) => `| ${cells.join(' | ')} |`)].join('\n');

test('a word cell keeps its lines with <br>, its rows never exchanging one', () => {
  const xml = table(['x', 'one<newline/>two'], ['y', 'three<newline/>four']);
  const errors = (...rows) => compareTables(xml, page(...rows)).errors;
  assert.deepEqual(errors(['x', 'one<br>two'], ['y', 'three<br>four']), []);
  assert.deepEqual(errors(['x', 'one'], ['x', 'two'], ['y', 'three<br>four']), []);
  assert.deepEqual(errors(['x', 'one'], ['x', 'two'], ['y', 'three'], ['y', 'four']), []);
  for (const rows of [
    [['x', 'one<br>four'], ['y', 'three<br>two']], [['x', 'one'], ['y', 'three<br>four']], [['x', 'onetwo'], ['y', 'three<br>four']],
    [['x', 'one'], ['x', 'four'], ['y', 'three'], ['y', 'two']],
  ]) assert.notDeepEqual(errors(...rows), [], JSON.stringify(rows));
});

test('the writings of one script are one reading, and a script on the line is another', () => {
  const read = (source) => sourceSkeleton(parseXml(`<entry xmlns:m="http://www.w3.org/1998/Math/MathML">${source}</entry>`), { scripts: true });
  const msup = (base, up) => `<m:math><m:msup><m:mn>${base}</m:mn><m:mn>${up}</m:mn></m:msup></m:math>`;
  const same = (source, pages, others) => {
    for (const cell of pages) assert.equal(pageSkeleton(cell, { scripts: true }), read(source), cell);
    for (const cell of others) assert.notEqual(pageSkeleton(cell, { scripts: true }), read(source), cell);
  };
  for (const source of ['10<sup>24</sup>', msup('10', '24')]) same(source, ['$10^{24}$', '10²⁴', '10<sup>24</sup>'], ['$1024$', '1024', '$10^{-24}$', '$10^24$', '$10_{24}$', '10₂₄']);
  same(msup('10', '−3'), ['$10^{-3}$', '10⁻³'], ['$10-3$', '$10^{3}$', '$10^-3$']);
  same('Hg<sub>2</sub><sup>2+</sup> + 2e<sup>−</sup>', ['$\\ce{Hg2^2+ + 2e^-}$', '$\\ce{Hg2^{2+} + 2e-}$', 'Hg₂²⁺ + 2e⁻'], ['$\\ce{Hg22+ + 2e^-}$', '$\\ce{Hg2^2+ + 2e}$', '$\\ce{Hg2^2+} + 2e-$']);
  same('H<sub>2</sub>O', ['$\\ce{H2O}$', 'H₂O', '$\\text{H}_2\\text{O}$'], ['H2O', '$\\text{H}2\\text{O}$', '$\\ce{2HO}$']);
  // A base's two scripts are one writing in either order.
  same('<m:math><m:msubsup><m:mi>m</m:mi><m:mi>e</m:mi><m:mn>2</m:mn></m:msubsup></m:math>', ['$m_e^2$', '$m^2_e$'], ['$m_2^e$', '$m_e2$']);
  same('25 °C', ['$25^\\circ\\text{C}$', '25 °C'], ['25 C']);
});

test('a listed correction still holds the scripts it does not name', () => {
  const xml = table(['x', '5.1 × 10<sup>15</sup> y']);
  const notes = { deviations: [['5.1×1015y', '4.41×1014y', 'a corrected half-life']] };
  assert.deepEqual(compareTables(xml, page(['x', '$4.41 \\times 10^{14}$ y']), notes).errors, []);
  assert.notDeepEqual(compareTables(xml, page(['x', '$4.41 \\times 1014$ y']), notes).errors, []);
});

test('a section page\'s numeric cell keeps its power of ten', () => {
  const xml = table(['mass', '6.0 × 10<sup>24</sup>'], ['radius', '6.4 × 10<sup>−6</sup>'], ['day', '24']);
  const errors = (mass, radius) => compareSectionTables(xml, page(['mass', mass], ['radius', radius], ['day', '24'])).errors;
  assert.deepEqual(errors('$6.0 \\times 10^{24}$', '$6.4 \\times 10^{-6}$'), []);
  for (const [mass, radius] of [['$6.0 \\times 1024$', '$6.4 \\times 10^{-6}$'], ['$6.0 \\times 10^{23}$', '$6.4 \\times 10^{-6}$'],
    ['$6.0 \\times 10^{24}$', '$6.4 \\times 10^{6}$'], ['$6.0 \\times 10^{24}$', '$6.4 \\times 10-6$']]) assert.equal(errors(mass, radius).length, 1, `${mass}, ${radius}`);
});

/** An appendix page of the book with its module and its notes, as the gate pairs them. */
const written = (slug, id) => ({
  xml: readFileSync(`${modules}${id}/index.cnxml`, 'utf8'),
  page: readFileSync(new URL(`../../content/physical-sciences/physics-1/appendices/${slug}.md`, import.meta.url), 'utf8'),
  notes: TABLE_NOTES[`university-physics-bundle:${id}`],
});
const differences = (own, from, to) => compareTables(own.xml, from === undefined ? own.page : changed(own.page, from, to), own.notes).errors;

test('the split heads, the titled lines, and the footnote of Appendix B are tables of the page', pinned, () => {
  const own = written('b-conversion-factors', 'm58615');
  assert.deepEqual(differences(own), []);
  for (const [from, to] of [
    ['| Unit | in. | ft | mi |', '| Unit | in. | mi | ft |'],
    ['| Unit | J | erg | ft·lb |', '| Unit | J | erg | eV |'],
    ['=0.293\\ \\text{W}', '=0.239\\ \\text{W}'],
    ['| 1 gallon |', '| 1 quart |'],
    ['3.785', '3.788'],
    ['3.087', '3.088'],
    ['9.80665', '9.80656'],
    ['| 1 fermi | $10^{-15}$ |  |  |\n', ''],
  ]) assert.notDeepEqual(differences(own, from, to), [], `${from} → ${to}`);
});

test('Appendix D\'s second heading row opens a second table, and its masses are lines', pinned, () => {
  const own = written('d-astronomical-data', 'm58617');
  assert.deepEqual(differences(own), []);
  for (const [from, to] of [['Density (g/cm³)', 'Density (kg/m³)'], ['5.97 \\times 10^{24}', '5.97 \\times 10^{23}'], ['0.384 from', '0.386 from'], ['317.83', '317.38']]) {
    assert.notDeepEqual(differences(own, from, to), [], `${from} → ${to}`);
  }
  // The two rows the print leaves out are held to the table's text description.
  assert.notDeepEqual(differences(own, '49,528', '49,582'), []);
  assert.throws(() => compareTables(own.xml, own.page, { ...own.notes, summaryRows: [['Pluto', '2377', '0.00', '1.9']] }), /summary row/);
});

test('Appendix E\'s formulas are held one by one, and its header row is a row', pinned, () => {
  const own = written('e-mathematical-formulas', 'm58618');
  assert.deepEqual(differences(own), []);
  for (const [from, to] of [
    ['\\sin(90^\\circ-\\theta)=\\cos \\theta', '\\sin(90^\\circ-\\theta)=\\sin \\theta'],
    ['\\frac{\\sin 2ax}{4a}', '\\frac{\\sin 2ax}{2a}'],
    ['x^2+a^2)^{3/2}', 'x^2+a^2)^{2/3}'],
    ['7. $\\sin^2 \\theta+\\cos^2 \\theta=1$\n', ''],
    ['$=\\frac{1}{2}bh$', '$=\\frac{1}{3}bh$'],
  ]) assert.notDeepEqual(differences(own, from, to), [], `${from} → ${to}`);
});

test('Appendices A, C, and G hold their corrections, and a source\'s error put back is reported', pinned, () => {
  for (const [slug, id, from, to] of [
    ['a-units', 'm58777', 'pascal (Pa)', 'pascal (P)'],
    ['a-units', 'm58777', '| Charge density: line |', '| Charge density: surface |'],
    ['c-fundamental-constants', 'm58616', '8.987551786', '8.987551788'],
    ['c-fundamental-constants', 'm58616', '=1{,}240', '=1{,}420'],
    ['g-the-greek-alphabet', 'm58620', '$\\Psi$', '$\\psi$'],
    ['g-the-greek-alphabet', 'm58620', '| Iota |', '| lota |'],
  ]) {
    const own = written(slug, id);
    if (own.notes.constants) {
      own.notes = { ...own.notes, deviations: constantDeviations(loadConstants(undefined, own.notes.constants)).map(([source, onPage, name]) => [pageSkeleton(source, { scripts: true }), pageSkeleton(onPage, { scripts: true }), name]) };
    }
    assert.deepEqual(differences(own), [], slug);
    assert.notDeepEqual(differences(own, from, to), [], `${from} → ${to}`);
  }
});

test('3.2’s speed table: the corrected speed limit is disclosed, and only with its Source note', pinned, () => {
  const xml = readFileSync(`${modules}m58283/index.cnxml`, 'utf8');
  const page = readFileSync(new URL('../../content/physical-sciences/physics-1/03-motion-along-a-straight-line/02-instantaneous-velocity-and-speed.md', import.meta.url), 'utf8');
  const notes = SECTION_TABLE_NOTES['university-physics-bundle:m58283'];
  assert.deepEqual(compareSectionTables(xml, page, notes).errors, []);
  assert.match(compareSectionTables(xml, page, {}).errors[0], /the source prints 56, the page 55/);
  assert.equal(compareSectionTables(xml, page.replace(/\*Source note:\* the source’s table gives the rural speed limit[^\n]*\n/, ''), notes).errors.length, 1);
  assert.match(compareSectionTables(xml, changed(page, '| 24.6 | 55 |', '| 24.6 | 54 |'), notes).errors.join('\n'), /54/);
});
