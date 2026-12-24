/**
 * Run with:  node --test tools/lib/source-tables.physics.test.mjs
 *
 * The notation of the Physics appendices, read alike from the CNXML and from
 * the page (Physics 1 gate rulings, December 23, 2026). Each pair of cells
 * that agrees has a neighbour one character away that must not.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { parseXml } from './openstax-source.mjs';
import { moduleTables, pageSkeleton, sourceSkeleton } from './source-tables.mjs';

const entry = (cell) => moduleTables(parseXml(`<document xmlns:m="http://www.w3.org/1998/Math/MathML"><table><tgroup cols="1"><colspec colname="c1"/><tbody><row><entry>${cell}</entry></row></tbody></tgroup></table></document>`))[0].body[0].cells[0].node;
const math = (body) => `<m:math><m:mrow>${body}</m:mrow></m:math>`;
function reads(source, page, others) {
  const want = sourceSkeleton(entry(source));
  assert.equal(pageSkeleton(page), want, page);
  for (const other of others) assert.notEqual(pageSkeleton(other), want, `${other} is not ${want}`);
}
const letter = (char) => math(`<m:mi>${char}</m:mi>`);

test('every Greek letter is its own, the var- forms, ℏ and ℓ among them', () => {
  const letters = {
    alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ϵ', varepsilon: 'ε', zeta: 'ζ', eta: 'η', theta: 'θ', vartheta: 'ϑ', iota: 'ι', kappa: 'κ',
    lambda: 'λ', mu: 'μ', nu: 'ν', xi: 'ξ', omicron: 'ο', pi: 'π', varpi: 'ϖ', rho: 'ρ', varrho: 'ϱ', sigma: 'σ', varsigma: 'ς', tau: 'τ', upsilon: 'υ',
    phi: 'ϕ', varphi: 'φ', chi: 'χ', psi: 'ψ', omega: 'ω', Gamma: 'Γ', Delta: 'Δ', Theta: 'Θ', Lambda: 'Λ', Xi: 'Ξ', Pi: 'Π', Sigma: 'Σ',
    Upsilon: 'Υ', Phi: 'Φ', Psi: 'Ψ', Omega: 'Ω', hbar: 'ℏ', ell: 'ℓ',
  };
  const names = Object.keys(letters);
  names.forEach((name, index) => {
    reads(letter(letters[name]), `$\\${name}$`, names.filter((unused, at) => at !== index).map((other) => `$\\${other}$`));
  });
  reads(letter('ϒ'), '$\\Upsilon$', ['$Y$', '$\\upsilon$']);
  reads(letter('ν'), '$\\nu$', ['$v$', '$$']);
});

test('an arrow and a hat are read, and one dropped, added, or exchanged is a difference', () => {
  const over = (body, mark) => math(`<m:mstyle mathvariant="bold"><m:mover accent="true"><m:mi>${body}</m:mi><m:mo stretchy="false">${mark}</m:mo></m:mover></m:mstyle>`);
  reads(over('a', '→'), '$\\vec{\\mathbf{a}}$', ['$\\mathbf{a}$', '$\\hat{\\mathbf{a}}$', '$\\vec{\\mathbf{b}}$', '$a \\to$']);
  reads(over('i', '^'), '$\\hat{\\mathbf{i}}$', ['$\\mathbf{i}$', '$\\vec{\\mathbf{i}}$', '$\\hat{\\mathbf{j}}$']);
  reads(over('ω', '→'), '$\\vec{\\omega}$', ['$\\omega$', '$\\vec{\\alpha}$']);
  reads(over('ω', '→'), '$\\vec\\omega$', []);
  reads(over('AB', '→'), '$\\vec{AB}$', ['$A\\vec{B}$', '$\\vec{A}B$']);
  reads(letter('a'), '$a$', ['$\\vec{a}$', '$\\hat{a}$']);
});

test('a fraction is read by its braces, however they nest', () => {
  const over = (top, bottom) => `<m:mfrac><m:mrow>${top}</m:mrow><m:mrow>${bottom}</m:mrow></m:mfrac>`;
  const sub = (base, index) => `<m:msub><m:mi>${base}</m:mi><m:mtext>${index}</m:mtext></m:msub>`;
  reads(math(over('<m:mi>R</m:mi>', sub('N', 'A'))), '$\\frac{R}{N_\\text{A}}$', ['$\\frac{N_\\text{A}}{R}$', '$RN_\\text{A}$', '$\\frac{R}{N_\\text{B}}$', '$\\frac{R}{N}_\\text{B}$']);
  reads(math(over(over('<m:mi>a</m:mi>', '<m:mi>b</m:mi>'), sub('c', '1'))), '$\\frac{\\dfrac{a}{b}}{c_{1}}$', ['$\\frac{\\dfrac{b}{a}}{c_{1}}$', '$\\frac{\\dfrac{a}{b}}{c_{2}}$']);
  reads(math(over('<m:mn>1</m:mn>', '<m:mn>2</m:mn>')), '$\\frac12$', ['$\\frac21$']);
  reads(math(over('<m:mover><m:mi>F</m:mi><m:mo>→</m:mo></m:mover>', '<m:mi>m</m:mi>')), '$\\frac{\\vec{\\mathbf{F}}}{m}$', ['$\\frac{\\mathbf{F}}{m}$']);
});

test('a value keeps its digits, its power of ten, its sign, and its unit', () => {
  const value = math('<m:mn>9.274 009 15</m:mn><m:mspace width="0.2em"/><m:mo>×</m:mo><m:msup><m:mn>10</m:mn><m:mn>−24</m:mn></m:msup><m:mspace width="0.2em"/><m:mtext>J/T</m:mtext>');
  reads(value, '$9.274\\,009\\,15 \\times 10^{-24}\\ \\text{J/T}$', [
    '$9.274\\,009\\,15 \\times 10^{-23}\\ \\text{J/T}$', '$9.274\\,009\\,15 \\times 10^{24}\\ \\text{J/T}$',
    '$9.274\\,009\\,16 \\times 10^{-24}\\ \\text{J/T}$', '$9.274\\,009\\,15 \\times 10^{-24}\\ \\text{J/K}$', '$9.274\\,009\\,15\\ 10^{-24}\\ \\text{J/T}$',
  ]);
});

test('the lines of an aligned cell are the source table\'s lines, in order', () => {
  const lines = (...rows) => `<m:math><m:mtable>${rows.map((row) => `<m:mtr><m:mtd><m:mn>${row}</m:mn><m:mtext>u</m:mtext></m:mtd></m:mtr>`).join('')}</m:mtable></m:math>`;
  const page = (...rows) => `$\\begin{aligned}${rows.map((row) => `&${row}\\ \\text{u}`).join(' \\\\ ')}\\end{aligned}$`;
  reads(lines('1.5', '2.5'), page('1.5', '2.5'), [page('2.5', '1.5'), page('1.5'), page('1.5', '2.6')]);
});

test('the other operators the drafter writes are read, each as itself', () => {
  const signs = { '±': 'pm', '∓': 'mp', '≠': 'neq', '≤': 'leq', '≥': 'geq', '÷': 'div', '∝': 'propto', '∞': 'infty', '∑': 'sum', '∫': 'int', '∂': 'partial', '|': 'vert', '…': 'ldots' };
  const names = Object.values(signs);
  for (const [sign, name] of Object.entries(signs)) {
    reads(math(`<m:mi>x</m:mi><m:mo>${sign}</m:mo><m:mi>y</m:mi>`), `$x\\${name} y$`, [...names.filter((other) => other !== name).map((other) => `$x\\${other} y$`), '$xy$']);
  }
});
