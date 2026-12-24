import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { moduleTables, pageSkeleton, pageTables, sourceSkeleton } from '../lib/source-tables.mjs';
import { parseXml } from '../lib/openstax-source.mjs';
import { draftTables, notationOf } from './appendix-draft.mjs';

// The appendix drafter writes Chemistry's MathML as \ce{…} and every other
// book's as plain TeX (Physics 1 gate rulings, December 23, 2026).

const here = path.dirname(fileURLToPath(import.meta.url));
const repositoryRoot = path.resolve(here, '../..');
const skipWithout = (bundle) => !existsSync(path.join(repositoryRoot, 'sources/openstax', bundle)) && !process.env.ATHENAEUM_REQUIRE_SOURCES && `the ${bundle} checkout is absent`;

const table = (cell) => parseXml(`<document xmlns:m="http://www.w3.org/1998/Math/MathML"><content><table><tgroup cols="2"><colspec colnum="1" colname="c1"/><colspec colnum="2" colname="c2"/><thead><row><entry>Quantity</entry><entry>Value</entry></row></thead><tbody><row><entry>q</entry><entry>${cell}</entry></row></tbody></tgroup></table></content></document>`);
function draft(cell, notation = 'tex') {
  const warnings = [];
  const text = draftTables(table(cell), { notation, warn: (message) => warnings.push(message) });
  return { cells: text.split('\n').slice(2).filter(Boolean).map((line) => line.replace(/^\| q \| (.*) \|$/, '$1')), warnings };
}
const one = (cell) => {
  const { cells, warnings } = draft(cell);
  assert.deepEqual(warnings, []);
  assert.equal(cells.length, 1, 'the row stays one row');
  return cells[0];
};
const math = (body) => `<m:math><m:mrow>${body}</m:mrow></m:math>`;
const thin = '<m:mspace width="0.2em"/>';
const MAGNETON = math('<m:msub><m:mi>μ</m:mi><m:mtext>B</m:mtext></m:msub><m:mo>=</m:mo><m:mfrac><m:mrow><m:mi>e</m:mi><m:mi>ℏ</m:mi></m:mrow><m:mrow><m:mn>2</m:mn><m:msub><m:mi>m</m:mi><m:mi>e</m:mi></m:msub></m:mrow></m:mfrac>');
const value = (digits, power, unit) => `<m:mn>${digits}</m:mn>${thin}<m:mo>×</m:mo>${thin}<m:msup><m:mn>10</m:mn><m:mn>${power}</m:mn></m:msup>${thin}<m:mtext>${unit}</m:mtext>`;
const lines = (...rows) => `<m:math><m:mtable>${rows.map((row) => `<m:mtr><m:mtd columnalign="left">${row}</m:mtd></m:mtr>`).join('')}</m:mtable></m:math>`;

test('a book that is not Chemistry writes plain TeX: subscripts, fractions, Greek, powers of ten, upright units', () => {
  assert.equal(one(MAGNETON), '$\\mu_\\text{B}=\\frac{e\\hbar}{2m_e}$');
  assert.equal(one(math(value('9.274 009 15', '−24', 'J/T'))), '$9.274\\,009\\,15 \\times 10^{-24}\\ \\text{J/T}$');
  assert.equal(one(math('<m:mtext>kg</m:mtext><m:mo>·</m:mo><m:msup><m:mtext>m</m:mtext><m:mn>2</m:mn></m:msup><m:msup><m:mrow><m:mtext>/s</m:mtext></m:mrow><m:mn>2</m:mn></m:msup>')), '$\\text{kg}{\\cdot}\\text{m}^2/\\text{s}^2$');
  assert.equal(one('<m:math><m:mo>Σ</m:mo></m:math>'), '$\\Sigma$', 'a lone operator is not a multiplication sign');
  assert.equal(one('1.5 <m:math><m:mo>×</m:mo></m:math> 10<sup>−3</sup>'), '$1.5 \\times 10^{-3}$');
  assert.equal(one(math('<m:mo>|</m:mo><m:mi>x</m:mi><m:mo>|</m:mo>')), '$\\vert x\\vert$', 'a bar would end the table cell');
  assert.equal(one(math('<m:mtext>sin</m:mtext><m:mspace width="0.2em"/><m:mi>θ</m:mi>')), '$\\sin \\theta$');
});

test('a vector keeps its arrow or hat, and the bold the source sets', () => {
  const vector = (letter, mark) => `<m:mover accent="true"><m:mi>${letter}</m:mi><m:mo stretchy="false">${mark}</m:mo></m:mover>`;
  assert.equal(one(math(`<m:mstyle mathvariant="bold">${vector('a', '→')}</m:mstyle>`)), '$\\vec{\\mathbf{a}}$');
  assert.equal(one(math(`<m:mstyle mathvariant="bold">${vector('i', '^')}</m:mstyle>`)), '$\\hat{\\mathbf{i}}$');
  assert.equal(one(math(vector('ω', '→'))), '$\\vec{\\omega}$');
});

test('the lines of one cell stay apart: <br> between words, one aligned span when a line holds math', () => {
  assert.equal(one(lines(value('1.66', '−27', 'kg'), `<m:mn>931.5</m:mn>${thin}<m:mtext>MeV</m:mtext>`)),
    '$\\begin{aligned}&1.66 \\times 10^{-27}\\ \\text{kg} \\\\ &931.5\\ \\text{MeV}\\end{aligned}$');
  assert.equal(one(`<emphasis effect="italics">h</emphasis><newline/>${math('<m:mi>ℏ</m:mi>')}`), '$\\begin{aligned}&h \\\\ &\\hbar\\end{aligned}$');
  assert.equal(one('first line<newline/>second line'), 'first line<br>second line');
});

test('Chemistry is as it was: \\ce, and one row per printed line', () => {
  assert.deepEqual(draft(MAGNETON, 'ce').cells, ['$\\ce{μB=eℏ/2me}$']);
  assert.deepEqual(draft('first line<newline/>second line', 'ce').cells, ['first line', 'second line']);
  assert.equal(draftTables(table(MAGNETON)), draftTables(table(MAGNETON), { notation: 'ce' }), 'and the default');
});

test('the notation is the book\'s, or the bundle\'s that a --module path lies in', () => {
  assert.equal(notationOf({ book: 'chemistry' }), 'ce');
  assert.equal(notationOf({ book: 'physics-1' }), 'tex');
  assert.equal(notationOf({ modulePath: 'sources/openstax/osbooks-chemistry-bundle/modules/m68865/index.cnxml' }), 'ce');
  assert.equal(notationOf({ modulePath: 'sources/openstax/osbooks-university-physics-bundle/modules/m58616/index.cnxml' }), 'tex');
});

const cli = (...args) => execFileSync(process.execPath, [path.join(here, 'appendix-draft.mjs'), ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });

test('Physics Appendix C drafts with no \\ce, and every number of it is the source\'s', { skip: skipWithout('osbooks-university-physics-bundle') }, () => {
  const text = cli('--book', 'physics-1', '--appendix', 'C');
  assert.doesNotMatch(text, /\\ce\{|<br>/);
  assert.ok(text.includes('| Bohr magneton | $\\mu_\\text{B}=\\frac{e\\hbar}{2m_e}$ | $9.274\\,009\\,15\\,(23) \\times 10^{-24}\\ \\text{J/T}$ |'));
  const xml = readFileSync(path.join(repositoryRoot, 'sources/openstax/osbooks-university-physics-bundle/modules/m58616/index.cnxml'), 'utf8');
  const source = moduleTables(parseXml(xml))[0].body.map((row) => sourceSkeleton(row.cells[2].node));
  // The skeleton reader knows no \pi yet; it stands in one value of the table.
  const page = pageTables(text).tables[0].rows.map((cells) => pageSkeleton(cells[2].replaceAll('\\pi', 'π')));
  assert.equal(source.length, 21);
  assert.deepEqual(page, source);
});

test('Chemistry\'s Appendix L drafts in \\ce', { skip: skipWithout('osbooks-chemistry-bundle') }, () => {
  const text = cli('--book', 'chemistry', '--appendix', 'L');
  assert.match(text, /\$\\ce\{[^$]*->[^$]*\}\$/);
  assert.doesNotMatch(text, /\\begin\{aligned\}|\\frac/);
});

test('Physics Appendix B drafts its two halves and its lines as tables, a bare count as text', { skip: skipWithout('osbooks-university-physics-bundle') }, () => {
  const text = cli('--book', 'physics-1', '--appendix', 'B', '--groups', 'rows');
  const headers = pageTables(text).tables.map((table) => table.header.map((cell) => cell.replace(/\*/g, '')).join(' '));
  assert.ok(headers.includes(' in. ft mi') && headers.includes(' eV cal Btu'), 'each second half has its own header');
  assert.equal(headers.filter((header) => header === 'Unit Equivalents').length, 5);
  assert.match(text, /\| 1 newton \|/);
  assert.match(text, /=1\{,\}000\\ \\text\{cm\}/);
});
