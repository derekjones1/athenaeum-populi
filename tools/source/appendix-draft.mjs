#!/usr/bin/env node
/**
 * appendix-draft — write the Markdown tables of a reference page from the
 * pinned CNXML, so that no cell of a data table is typed by hand.
 *
 *   node tools/source/appendix-draft.mjs --book chemistry --appendix G [--groups column|headings|rows] [--unfold N]
 *   node tools/source/appendix-draft.mjs --module <path/to/index.cnxml> [--book <book>] …
 *
 *   node tools/source/appendix-draft.mjs --book physics-1 --key-equations 2
 *
 * The last form prints the `## Key equations` table of a Chapter Review page.
 * The others print a DRAFT of the page body: each table's printed title as a bold
 * line, the header row, the data rows, and the table's footnotes as
 * sentences below it. The author finishes it — the frontmatter, the prose,
 * the figures, the footer — and `npm run verify:source-tables` then holds
 * every cell of the finished page to the CNXML, so a hand edit that changes
 * a value fails there. Lines the tool could not write in the house notation
 * are listed on stderr with their table row.
 *
 * What it writes (docs/subjects/chemistry.md "Notation" and "Appendices"):
 *   - a formula in a text cell in Unicode: `Al³⁺(*aq*)`, `BaC₂O₄·2H₂O`;
 *   - a MathML cell as `$\ce{…}$`: `$\ce{Ag2CrO4 + 2e^- -> 2Ag + CrO4^2-}$`;
 *   - a power of ten as math, with its coefficient: `$1.8 \times 10^{-5}$`;
 *   - a unit with a negative exponent as math: `$\text{J}\ \text{K}^{-1}$`;
 *   - a minus sign in a text cell as U+2212, whatever dash the source typed;
 *   - a table footnote as `*`, `†`, `‡`, `§` on the cell and a sentence
 *     below the table (a superscript numeral on a unit reads as a power);
 *   - a cell the source breaks across lines as one row per line, the row's
 *     other cells repeated (a `<br>` between math spans does not typeset);
 *   - a cell a `morerows` span carries down, repeated on each row;
 *   - a full-width group row (`--groups`): a `## heading` that starts a new
 *     table (`headings`, the default), a leading column repeated on each row
 *     (`column`), or a bold first cell on a row of its own (`rows`);
 *   - a table the print folds into side-by-side column sets (`--unfold 3`:
 *     six columns that are one three-column list set twice) as one list, the
 *     left set first.
 * An image in a cell is written `[img:<stem>]` for the author to resolve.
 *
 * Two of these are Chemistry's alone. In any other book (Physics 1 gate
 * rulings, December 23, 2026: Appendix C of University Physics came out as
 * `$\ce{μB=eℏ/2me}$`, and its atomic mass unit's two values as one number):
 *   - a MathML cell is plain TeX: `$\mu_\text{B}=\frac{e\hbar}{2m_e}$`,
 *     `$9.109\,382\,15\,(45) \times 10^{-31}\ \text{kg}$`;
 *   - a cell the source breaks across lines stays one cell: `<br>` between
 *     lines of words, one `\begin{aligned}…\end{aligned}` span when a line
 *     holds math (the table lint refuses `<br>` beside a math span).
 * The book is `--book`'s, or with `--module` the bundle the path lies in.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BOOK_PROFILES } from '../lib/books.mjs';
import { parseCliArgs } from '../lib/cli.mjs';
import { italicDescriptiveSubscripts } from '../lint/chemistry-readings.mjs';
import {
  KEY_EQUATIONS_CLASS, bundleSourceDirectory, chapterReviewModules, descendants, loadSourceLock, localName, parseCollectionXml, parseXml,
} from '../lib/openstax-source.mjs';
import { mediaStem, moduleTables, referenceTables } from '../lib/source-tables.mjs';
import { KEY_EQUATION_NOTES, TABLE_NOTES } from '../verify/verify-source-tables.mjs';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

const SUBSCRIPT = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉', '+': '₊', '-': '₋' };
const SUPERSCRIPT = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '+': '⁺', '-': '⁻' };
const ascii = (text) => text.replace(/[−–]/g, '-');
const unicodeRun = (text, table) => [...ascii(text)].map((char) => table[char] ?? null);
/** Subscript digits as plain ones, as `\\ce` takes them. */
const asciiDigits = (text) => text.replace(/[₀-₉]/g, (c) => String('₀₁₂₃₄₅₆₇₈₉'.indexOf(c)));
const STATES = new Set(['s', 'l', 'g', 'aq']);
const FOOTNOTE_MARKS = ['*', '†', '‡', '§'];

/** MathML → the body of a `\ce{…}`: a half-reaction, an equilibrium, a nuclide. */
export function mathToCe(node) {
  const flat = (current) => {
    if (typeof current === 'string') return current.trim();
    const name = localName(current);
    const kids = (current.children || []).filter((child) => typeof child !== 'string' || child.trim());
    if (name === 'mspace') return '';
    if (name === 'mo') {
      const symbol = kids.map(flat).join('');
      if (symbol === '⟶' || symbol === '→') return ' -> ';
      if (symbol === '⇌') return ' <=> ';
      if (symbol === '+') return ' + ';
      if (symbol === '−' || symbol === '–') return '-';
      return symbol;
    }
    if (name === 'mfrac') return `${flat(kids[0])}/${flat(kids[1])} `;
    if (name === 'msub') return `${flat(kids[0])}${flat(kids[1])}`;
    if (name === 'msup') return `${flat(kids[0])}^${ascii(flat(kids[1]).replace(/\s+/g, ''))}`;
    if (name === 'msubsup') {
      const base = flat(kids[0]);
      const sub = flat(kids[1]).replace(/\s+/g, '');
      const sup = ascii(flat(kids[2]).replace(/\s+/g, ''));
      return base ? `${base}${sub}^${sup}` : `^{${sup}}_{${sub}}`;
    }
    return kids.map(flat).join('');
  };
  return ascii(flat(node)).replace(/\s+/g, ' ').trim();
}

/** One character → its TeX, inside math. A character not listed is typed as it is, and named to the author. */
const TEX_CHARS = Object.freeze({
  α: '\\alpha', β: '\\beta', γ: '\\gamma', δ: '\\delta', ε: '\\varepsilon', ϵ: '\\epsilon', ζ: '\\zeta', η: '\\eta',
  θ: '\\theta', ι: '\\iota', κ: '\\kappa', λ: '\\lambda', μ: '\\mu', µ: '\\mu', ν: '\\nu', ξ: '\\xi', ο: '\\omicron', π: '\\pi',
  ρ: '\\rho', σ: '\\sigma', τ: '\\tau', υ: '\\upsilon', φ: '\\varphi', ϕ: '\\phi', χ: '\\chi', ψ: '\\psi', ω: '\\omega',
  Γ: '\\Gamma', Δ: '\\Delta', '∆': '\\Delta', Θ: '\\Theta', Λ: '\\Lambda', Ξ: '\\Xi', Π: '\\Pi', Σ: '\\Sigma', Υ: '\\Upsilon', ϒ: '\\Upsilon',
  Φ: '\\Phi', Ψ: '\\Psi', Ω: '\\Omega', ℏ: '\\hbar', ℓ: '\\ell', '∂': '\\partial', '∇': '\\nabla', '∞': '\\infty',
  '−': '-', '–': '-', '×': '\\times', '·': '\\cdot', '⋅': '\\cdot', '∙': '\\cdot', '÷': '\\div', '±': '\\pm', '∓': '\\mp', '=': '=',
  '≠': '\\neq', '≈': '\\approx', '≤': '\\leq', '≥': '\\geq', '<': '<', '>': '>', '→': '\\to', '⟶': '\\to', '∝': '\\propto',
  '∑': '\\sum', '∏': '\\prod', '∫': '\\int', '∮': '\\oint', '°': '^\\circ', '|': '\\vert', '…': '\\ldots', '⋯': '\\cdots', '′': "'", '%': '\\%',
});
const TEX_FUNCTIONS = new Set(['sin', 'cos', 'tan', 'sec', 'csc', 'cot', 'sinh', 'cosh', 'tanh', 'ln', 'log', 'exp', 'lim', 'max', 'min']);
const TEX_ACCENTS = Object.freeze({ '→': '\\vec', '⟶': '\\vec', '\u20d7': '\\vec', '^': '\\hat', ˆ: '\\hat', '\u0302': '\\hat', '˙': '\\dot', '¨': '\\ddot' });
const AFTER_OPERATOR = new RegExp(`(\\\\(?:times|cdot|pm|mp|approx|leq|geq|neq|to|${[...TEX_FUNCTIONS].join('|')}) |[=+]|^)␣`, 'g');
/** A thin space the MathML sets (`<m:mspace>`), until what stands beside it is known. */
const SPACE = '␣';

/**
 * MathML → the body of a `$…$` in a book that is not Chemistry: scripts,
 * fractions, Greek, `\times 10^{n}`, units and words upright in `\text{…}`,
 * a vector's arrow and hat with the bold the source sets. An `<m:mtable>`
 * is an `aligned` block, one row per printed line.
 */
export function mathToTex(node, { warn = () => {} } = {}) {
  const command = (tex) => (/\\[A-Za-z]+$/.test(tex) ? `${tex} ` : tex);
  const symbols = (text) => [...text].map((char) => {
    if (Object.hasOwn(TEX_CHARS, char)) return command(TEX_CHARS[char]);
    if (char !== SPACE && /[^\x20-\x7e]/.test(char)) warn(`math character ${JSON.stringify(char)} has no TeX form here`);
    return /[{}#&$_\\]/.test(char) ? `\\${char}` : char;
  }).join('');
  const words = (text) => {
    const inner = text.trim();
    if (TEX_FUNCTIONS.has(inner)) return `\\${inner} `;
    if (/^[·⋅.]{3}$/.test(inner)) return inner.startsWith('.') ? '\\ldots ' : '\\cdots ';
    // Upright words and units keep their letters; a symbol, a sign, or a
    // number set as text is math (Ω, Δ, =, /, −12).
    return inner.split(/([A-Za-zÅå][A-Za-zÅå./ -]*)/).map((part, index) => (index % 2 ? `\\text{${part}}` : symbols(part))).join('');
  };
  // Digits before the point are grouped by threes, `1{,}240` (lint), unless the source spaces them itself.
  const number = (text) => symbols(text.trim().replace(/(?<=\d)\s+(?=\d)/g, SPACE)).replace(/(?<=\d),(?=\d{3})/g, '{,}')
    .replace(/^\d{4,}(?=\.|$)/, (digits) => digits.replace(/\B(?=(?:\d{3})+$)/g, '{,}'));
  const flat = (current, bold = false) => {
    if (typeof current === 'string') return symbols(current.trim());
    const name = localName(current);
    const kids = (current.children || []).filter((child) => typeof child !== 'string' || child.trim());
    const plain = kids.every((child) => typeof child === 'string') ? kids.join('') : null;
    const strong = bold || current.attributes?.mathvariant === 'bold';
    const kid = (index) => (kids[index] === undefined ? '' : flat(kids[index], strong)).trim();
    const all = () => kids.map((child) => flat(child, strong)).join('');
    const script = (index, wide = false) => {
      const body = kid(index).replace(/^\^\\circ$/, '\\circ');
      return !wide && (/^[A-Za-z0-9]$/.test(body) || /^\\(?:[A-Za-z]+|text\{[^{}]*\})$/.test(body)) ? body : `{${body}}`;
    };
    // A base that is more than one atom is grouped: (ab)² is not ab².
    const base = () => {
      const body = kid(0);
      // `/s` squared is one over s², not (/s)².
      if (/^\/\\text\{[^{}]*\}$/.test(body)) return body;
      return /^(?:[A-Za-z0-9.()[\]]*|\\(?:text|vec|hat|mathbf|sqrt)\{(?:[^{}]|\{[^{}]*\})*\}|\\[A-Za-z]+)$/.test(body) ? body : `{${body}}`;
    };
    if (name === 'mspace') return SPACE;
    if (name === 'mphantom') return '';
    if (name === 'mn' && plain !== null) return number(plain);
    if (name === 'mtext' && plain !== null) return words(plain);
    if (name === 'mi' && plain !== null) {
      const letter = plain.trim();
      if (/^[A-Za-z]{2,}$/.test(letter)) return words(letter);
      if (!strong) return symbols(letter);
      return /^[A-Za-z]$/.test(letter) ? `\\mathbf{${letter}}` : `\\boldsymbol{${symbols(letter).trim()}}`;
    }
    if (name === 'mo' && plain !== null) return symbols(plain.replace(/[\u2061-\u2064\s]/g, ''));
    if (name === 'mfrac') return `\\frac{${kid(0)}}{${kid(1)}}`;
    if (name === 'msqrt') return `\\sqrt{${all().trim()}}`;
    if (name === 'mroot') return `\\sqrt[${kid(1)}]{${kid(0)}}`;
    if (name === 'msub') return `${base()}_${script(1)}`;
    if (name === 'msup') {
      const body = base();
      return `${body}^${script(1, body === '10')}`;
    }
    // Superscript first, the order the table gate reads a base with both.
    if (name === 'msubsup') return `${base()}^${script(2)}_${script(1)}`;
    if (name === 'munderover') return `${base()}_${script(1)}^${script(2)}`;
    if (name === 'munder') return `${base()}_${script(1)}`;
    if (name === 'mover') {
      const letters = (part) => (typeof part === 'string' ? part : (part?.children || []).map(letters).join(''));
      const accent = letters(kids[1]).trim();
      if (Object.hasOwn(TEX_ACCENTS, accent)) return `${TEX_ACCENTS[accent]}{${kid(0)}}`;
      if (!/^[¯–—−_]$/.test(accent)) warn(`an accent ${JSON.stringify(accent)} was written as a bar`);
      return `\\overline{${kid(0)}}`;
    }
    if (name === 'menclose') {
      if ((current.attributes?.notation ?? '').includes('strike')) return `\\cancel{${all().trim()}}`;
      warn(`<menclose notation="${current.attributes?.notation ?? ''}"> was written without its enclosure`);
      return all();
    }
    if (name === 'mfenced') {
      const fence = (mark, fallback) => symbols(current.attributes?.[mark] ?? fallback);
      return `${fence('open', '(')}${kids.map((child) => flat(child, strong).trim()).join(symbols(current.attributes?.separators ?? ','))}${fence('close', ')')}`;
    }
    if (name === 'mtable') {
      // Lines of one cell share their left edge; a two-column table is
      // aligned where its columns meet, as the print aligns it at `=`.
      const rows = kids.map((row) => (row.children || []).filter((child) => typeof child !== 'string').map((child) => flat(child, strong).trim()));
      return `\\begin{aligned}${rows.map((cells) => (cells.length === 1 ? `&${cells[0]}` : cells.join('&'))).join(' \\\\ ')}\\end{aligned}`;
    }
    return all();
  };
  return flat(node)
    // The thin space: none beside an operator, which TeX spaces itself, or
    // after a function's name; a word space before a unit; else thin.
    .replace(/␣+/g, SPACE)
    .replace(AFTER_OPERATOR, '$1')
    .replace(/␣(?=\\(?:times|cdot|pm|mp|approx|leq|geq|neq|to)(?![A-Za-z])|[=+]|$)/g, '')
    .replace(/␣(?=\\text)/g, '\\ ')
    .replace(/␣/g, '\\,')
    // A unit's dot is set close, as the house writes it.
    .replace(/((?:\\text\{[^{}]*\}|\\Omega )(?:\^(?:\w|\{[^{}]*\}))?)\\cdot (?=\\text|\\Omega)/g, '$1{\\cdot}')
    .replace(/(?<=[\w.)}])\\times /g, ' \\times ')
    // The space that ends a macro's name is needed only before a letter.
    .replace(/(\\[A-Za-z]+) (?=[^A-Za-z\\]|$)/g, (whole, name) => (name === '\\times' ? whole : name))
    .trim();
}

const isTimes = (node) => typeof node !== 'string' && localName(node) === 'math'
  && descendants(node, (child) => ['mi', 'mn', 'mtext', 'mfrac', 'msub', 'msup'].includes(localName(child))).length === 0;

/**
 * One cell → Markdown. Works on a linear string in which a sub- or
 * superscript is ⟦_…⟧ / ⟦^…⟧ and an italic run is ⟦i…⟧, so the house
 * notation can be decided by what stands NEXT to what.
 */
export function cellMarkdown(node, { warn = () => {}, footnoteMark = () => '*', notation = 'ce' } = {}) {
  // Plain TeX is set aside whole and put back at the end, so that no rule
  // below for the cell's words reads inside it.
  const spans = [];
  const linear = (current) => {
    if (typeof current === 'string') return current.replace(/\s+/g, ' ');
    const name = localName(current);
    const inner = () => (current.children || []).map(linear).join('');
    if (name === 'newline') return '⟦BR⟧';
    if (name === 'footnote') return `⟦FN${footnoteMark(current)}⟧`;
    if (name === 'media') {
      const image = descendants(current, (child) => localName(child) === 'image')[0];
      return `[img:${mediaStem(image?.attributes.src)}]`;
    }
    if (name === 'math' && notation === 'tex') {
      const body = mathToTex(current, { warn });
      if (body === '\\times') return '×';
      // A bare count beside words (`1 newton`) is text.
      if (/^\d[\d.]*$/.test(body)) return body;
      return body ? `⟦M:${spans.push(body) - 1}⟧` : '';
    }
    if (name === 'math') return isTimes(current) ? '×' : `⟦ce:${mathToCe(current)}⟧`;
    if (name === 'sub') return `⟦_${inner()}⟧`;
    if (name === 'sup') return `⟦^${inner()}⟧`;
    if (name === 'emphasis') {
      if (current.attributes.class === 'emphasis-one' || current.attributes.effect === 'bold') return `⟦B:${inner()}⟧`;
      return `⟦I:${inner()}⟧`;
    }
    return inner();
  };
  // `HCO<sub>3</sub> <sup>–</sup>`: a space the source typed between a
  // formula and its charge is not part of the formula.
  let text = linear(node).trim().replace(/(⟦_[^⟧]+⟧) (⟦\^\d*[+−–-]⟧)/g, '$1$2');

  const exponent = (raw) => ascii(raw).replace(/^\+/, '');
  const grouped = (number) => number.replace(/,/g, '{,}');
  // a × 10ⁿ, and a bare 10ⁿ.
  text = text.replace(/(\d[\d.,]*)\s*×\s*10⟦\^([^⟧]+)⟧/g, (whole, a, n) => `$${grouped(a)} \\times 10^{${exponent(n)}}$`);
  text = text.replace(/(?<![\d.$])10⟦\^([^⟧]+)⟧/g, (whole, n) => `$10^{${exponent(n)}}$`);
  // A compound unit with a negative exponent: J K⁻¹, kg m⁻¹ s⁻², J∙g⁻¹∙°C⁻¹.
  text = text.replace(/((?:[A-Za-zμ°]+(?:⟦\^[^⟧]+⟧)?(?:[ ∙·](?=[A-Za-zμ°]))?)+)/g, (whole) => {
    if (!/⟦\^[−–-]\d+⟧/.test(whole)) return whole;
    const parts = [...whole.matchAll(/([A-Za-zμ°]+)(?:⟦\^([^⟧]+)⟧)?([ ∙·])?/g)];
    // A degree sign in math is ^\circ (lint): °C → {}^\circ\text{C}.
    const upright = (unit) => (unit.startsWith('°') ? `{}^\\circ\\text{${unit.slice(1)}}` : `\\text{${unit}}`);
    return `$${parts.map(([, unit, power, joiner]) => `${upright(unit)}${power ? `^{${exponent(power)}}` : ''}`
      + (joiner === ' ' ? '\\ ' : joiner ? '{\\cdot}' : '')).join('')}$`;
  });
  // An italic symbol with a subscript label: Kₐ, K_sp, pK_w, ΔH.
  text = text.replace(/⟦I:([^⟦⟧]*)⟦_([^⟧]+)⟧([^⟦⟧]*)⟧/g, (whole, base, sub, tail) => `$${base}_\\text{${sub}}${tail}$`);
  text = text.replace(/⟦I:([^⟦⟧]+)⟧⟦_([A-Za-z]+)⟧/g, (whole, base, sub) => `$${base}_\\text{${sub}}$`);
  // What is left of a superscript: a charge or a positive power, in Unicode.
  text = text.replace(/⟦\^([^⟧]+)⟧/g, (whole, raw) => {
    const chars = unicodeRun(raw.replace(/\s+/g, ''), SUPERSCRIPT);
    if (chars.includes(null)) { warn(`superscript ${JSON.stringify(raw)} has no Unicode form`); return `^${raw}`; }
    return chars.join('');
  });
  text = text.replace(/⟦_([^⟧]+)⟧/g, (whole, raw) => {
    const chars = unicodeRun(raw.replace(/\s+/g, ''), SUBSCRIPT);
    if (chars.includes(null)) { warn(`subscript ${JSON.stringify(raw)} has no Unicode form`); return `_${raw}`; }
    return chars.join('');
  });
  text = text.replace(/⟦B:([^⟦⟧]*)⟧/g, '**$1**');
  // Italics: a state symbol or a word (cis, trans, E.C.) is emphasis; a
  // one- or two-letter symbol of a quantity is math.
  text = text.replace(/⟦I:([^⟦⟧]*)⟧/g, (whole, inner) => (
    STATES.has(inner.trim()) || /^[A-Za-z.]{3,}$/.test(inner.trim()) ? `*${inner.trim()}*` : `$${inner.trim()}$`));
  // A complex's square brackets in a text cell: `[Co(en)₃](ClO₄)₃` is a
  // Markdown LINK to "ClO₄". The formula is set in \ce, as Appendix G's
  // are (the Chemistry review of December 24, 2026, #821).
  text = text.split(/(\$[^$]*\$|⟦ce:[^⟧]*⟧|\[img:[^\]]*\])/).map((part, index) => (
    index % 2 ? part : part.replace(/[^\s|,]*\[[^\s|,]*\][^\s|,]*/g, (formula) => `⟦ce:${asciiDigits(formula)}⟧`))).join('');
  text = text.replace(/⟦ce:([^⟧]*)⟧/g, (whole, body) => `$\\ce{${body}}$`);
  text = text.replace(/\s*⟦BR⟧\s*/g, '<br>');
  text = text.replace(/\s*⟦FN(.)⟧/g, (whole, mark) => (mark === '*' ? '\\*' : mark));
  // A minus sign in a sentence is U+2212, whatever dash the source typed.
  text = text.split(/(\$[^$]*\$)/).map((part, index) => (index % 2 ? part : part.replace(/(^|[\s(=])[\u2013\u2212-](?=\d)/g, '$1\u2212'))).join('');
  text = text.replace(/\|/g, '\\|').replace(/\s+/g, ' ').trim();
  text = text.replace(/⟦M:(\d+)⟧/g, (whole, index) => `$${spans[Number(index)]}$`);
  if (notation === 'tex' && text.includes('<br>') && text.includes('$')) text = alignedCell(text, warn);
  if (/[⟦⟧]/.test(text)) warn(`unresolved markup in ${JSON.stringify(text)}`);
  return text;
}

/**
 * A cell of several lines, one of which holds math, as one `aligned` span:
 * `$h$<br>$\hbar=…$` is refused by the table lint (lints.mjs, "table cell
 * joins math spans"). Words go into `\text{…}`; a line whose words carry
 * markup math cannot hold is left as it is and named to the author.
 */
function alignedCell(text, warn) {
  const lines = text.split('<br>').map((line) => line.trim().split(/(\$[^$]*\$)/).filter(Boolean));
  if (lines.flat().some((part) => !part.startsWith('$') && /[*[\\{}]/.test(part))) {
    warn(`lines with both math and markup: ${JSON.stringify(text)} — write one aligned span`);
    return text;
  }
  const rows = lines.map((parts) => parts.map((part) => (part.startsWith('$') ? part.slice(1, -1) : `\\text{${part}}`)).join(''));
  return `$\\begin{aligned}${rows.map((row) => `&${row}`).join(' \\\\ ')}\\end{aligned}$`;
}

/** Whose notation a book's tables are drafted in: `ce` for Chemistry, `tex` for every other book. */
export function notationOf({ book = '', modulePath = '' } = {}) {
  const chemistry = Object.values(BOOK_PROFILES).filter((profile) => profile.subject === 'chemistry');
  if (book) return chemistry.some((profile) => profile.lockBook === book) ? 'ce' : 'tex';
  const where = path.resolve(modulePath).replaceAll('\\', '/');
  return chemistry.some((profile) => where.includes(`/${path.basename(profile.bundleDir)}/`)) ? 'ce' : 'tex';
}

/** A module's tables as a Markdown draft. */
export function draftTables(xml, { groups = 'headings', unfold = 0, warn = () => {}, notation = 'ce', notes: moduleNotes = {} } = {}) {
  const out = [];
  for (const [tableIndex, table] of referenceTables(xml, moduleNotes).entries()) {
    // A table's notes are marked * † ‡ § in order of first appearance; a note
    // the source repeats word for word (a folded table's second column set)
    // keeps its first mark.
    const notes = [];
    const where = (row) => (message) => warn(`table ${tableIndex + 1} row ${row}: ${message}`);
    const footnoteMark = (footnote) => {
      const text = cellMarkdown({ name: 'entry', attributes: {}, children: footnote.children }, { warn: where('footnote'), notation });
      let index = notes.indexOf(text);
      if (index === -1) { notes.push(text); index = notes.length - 1; }
      if (index >= FOOTNOTE_MARKS.length) warn(`table ${tableIndex + 1} has more than ${FOOTNOTE_MARKS.length} notes`);
      return FOOTNOTE_MARKS[index] ?? '?';
    };
    const cell = (entry, row) => (entry?.node ? cellMarkdown(entry.node, { warn: where(row), footnoteMark, notation }) : '');
    const title = table.head.filter((row) => row.spanning).map((row) => cell(row.cells[0], 'title')).join(' ');
    const headRows = table.head.filter((row) => !row.spanning);
    let header = headRows.length ? headRows.at(-1).cells.map((entry) => cell(entry, 'header')) : [];
    let body = table.body.flatMap((row, index) => {
      const cells = row.cells.map((entry) => cell(entry, index + 1));
      const lines = Math.max(...cells.map((text) => text.split('<br>').length));
      if (row.spanning || lines === 1 || notation === 'tex') return [{ spanning: row.spanning, cells }];
      // One row per printed line; a cell with a single line repeats.
      return Array.from({ length: lines }, (unused, line) => ({
        spanning: false,
        cells: cells.map((text) => { const parts = text.split('<br>'); return parts.length === 1 ? text : (parts[line] ?? ''); }),
      }));
    });
    if (unfold) {
      // Six columns that are one three-column list printed twice: the left
      // set top to bottom, then the right set.
      const sets = table.columns / unfold;
      header = header.slice(0, unfold);
      const unfolded = [];
      for (let set = 0; set < sets; set += 1) {
        for (const row of body) {
          const cells = row.cells.slice(set * unfold, (set + 1) * unfold);
          if (cells.some((text) => text)) unfolded.push({ spanning: false, cells });
        }
      }
      body = unfolded;
    }
    const rule = (cells) => `|${cells.map(() => '---').join('|')}|`;
    const line = (cells) => `| ${cells.join(' | ')} |`;
    const open = (cells) => { out.push(line(cells), rule(cells)); };
    if (title) out.push(`**${title}**`, '');
    if (groups === 'column' && body.some((row) => row.spanning)) {
      open(['Group', ...header]);
      let group = '';
      for (const row of body) {
        if (row.spanning) group = row.cells[0];
        else out.push(line([group, ...row.cells]));
      }
    } else if (groups === 'headings' && body.some((row) => row.spanning)) {
      let opened = false;
      for (const row of body) {
        if (row.spanning) { out.push('', `## ${row.cells[0]}`, ''); opened = false; continue; }
        if (!opened) { if (header.length) open(header); opened = true; }
        out.push(line(row.cells));
      }
    } else {
      if (header.length) open(header);
      else if (table.lines) open(['Unit', 'Equivalents']);
      else if (body.length) {
        // The source prints no column headings; a Markdown table needs them.
        open(body[0].cells.map(() => ''));
        warn(`table ${tableIndex + 1}: the source has no header row — name the columns`);
      }
      for (const row of body) out.push(line(row.spanning ? [`**${row.cells[0]}**`, ...row.cells.slice(1)] : row.cells));
    }
    out.push('');
    notes.forEach((text, index) => {
      const mark = FOOTNOTE_MARKS[index] ?? '?';
      out.push(`${mark === '*' ? '\\*' : mark} ${text}`, '');
    });
  }
  return out.join('\n');
}

/* ---- key equations (the Chapter Review page) ------------------------------ */

/** Characters of the key-equations tables that `TEX_CHARS` has no entry for; the Greek capitals Τ and Β are typed for the Latin T and B (13, 16). */
const KEY_EQUATION_CHARS = Object.freeze({
  '≡': '\\equiv ', '⇔': '\\Leftrightarrow ', '⊥': '\\perp ', '∥': '\\parallel ', '\u2329': '\\langle ', '\u232a': '\\rangle ', Τ: 'T', Β: 'B',
});

/** The index after the bracket that closes the one at `from`, or -1. */
function closingAt(tex, from, open, close) {
  let depth = 0;
  for (let at = from; at < tex.length; at += 1) {
    if (tex[at] === '\\') { at += 1; continue; }
    if (tex[at] === open) depth += 1;
    if (tex[at] === close) { depth -= 1; if (!depth) return at + 1; }
  }
  return -1;
}

/**
 * One key equation's TeX (`mathToTex`) in the page's writing: a brace over
 * lines a `cases` display, `A_x^2` and not `A^2_x`, a prime and not `^{'}`,
 * a vector's letter bold wherever the source forgot it, `\left(…\right)`
 * around a fraction or a sum, spaces around the signs, and no comma or period
 * at the end of a line, as a display has none.
 */
export function keyEquationTex(tex) {
  // Subscripts as the section pages set them: the source's own upright or
  // italic is kept, but for "final", which is a word however the source sets
  // it (the lint's own reading, `italicDescriptiveSubscripts`), and for an
  // index a sum runs over, which is a variable (Chapter 3 sets one upright).
  const subscripts = (text) => italicDescriptiveSubscripts(text, { initial: false })
    .reduceRight((out, hit) => out.slice(0, hit.index) + out.slice(hit.index).replace(/_\s*(?:\{\s*f\s*\}|f)/, () => '_\\text{f}'), text)
    .replace(/_\\text\{i\}/g, (written) => (/\\sum(?![A-Za-z])/.test(text) ? '_i' : written));
  const argument = String.raw`(?:\\text\{[^{}]*\}|\\[A-Za-z]+|\w|\{(?:[^{}]|\{[^{}]*\})*\})`;
  let out = tex.replace(/[≡⇔⊥∥\u2329\u232aΤΒ]/g, (char) => KEY_EQUATION_CHARS[char])
    .replace(/\\\{\\begin\{aligned\}([\s\S]*?)\\end\{aligned\}/g, (whole, lines) => `\\begin{cases} ${lines.replace(/(^| \\\\ )&/g, '$1')} \\end{cases}`)
    .replace(/\^\{'\}/g, "'")
    .replace(/_\{\}/g, '')
    .replace(/\{([A-Z])\}(?=\^)/g, '$1')
    .replace(/_\{\\mathbf\{(\w)\}\}/g, '_$1')
    .replace(/_\\(max|min)(?![A-Za-z])/g, '_\\text{$1}')
    // Symbols the source typed as words: GM_E, m M_E, β(dB) the other way round.
    .replace(/\\text\{(GM|M)\}(?=_)/g, '$1').replace(/\(dB\)/g, '(\\text{dB})')
    .replace(/\\vec\{([A-Za-z0])\}/g, '\\vec{\\mathbf{$1}}').replace(/\\vec\{(\\[a-z]+)\}/g, '\\vec{\\boldsymbol{$1}}')
    .replace(new RegExp(String.raw`(?<!\\int)\^(${argument})_(${argument})`, 'g'), '_$2^$1')
    .replace(new RegExp(String.raw`\\int\^(${argument})_(${argument})`, 'g'), '\\int_$2^$1')
    .replace(/\\text\{const\}\.$/, '\\text{const.}');
  // `{(a+b)}^2`: the source's own parentheses are the group.
  for (let at = out.indexOf('{('); at !== -1; at = out.indexOf('{(', at + 1)) {
    const end = closingAt(out, at, '{', '}');
    if (end !== -1 && closingAt(out, at + 1, '(', ')') === end - 1 && /[\^_]/.test(out[end] ?? '') && (out.slice(0, at).endsWith('\\Delta') || !/[\^_A-Za-z}]/.test(out[at - 1] ?? ''))) out = out.slice(0, at) + out.slice(at + 1, end - 1) + out.slice(end);
  }
  // Thin spaces: a function's argument needs none, a word takes a full space.
  out = out.replace(/\\,(?=\\(?:sin|cos|tan|ln|log|hat|frac|Leftrightarrow|begin)(?![A-Za-z]))/g, '')
    .replace(/(\\text\{[^{}]*\})\\,/g, '$1\\ ').replace(/,\\,/g, ',\\ ').replace(/\\,(?=\(\\text)/g, '\\ ')
    .replace(/\\,(?=[A-Za-z]_\w\([a-z]\)=)/g, '\\quad ')
    .replace(/(\\omega )\\,/g, '$1');
  if (out.includes('\\int')) out = out.replace(/(?<=[)}\d])(?:\\,)?d(?=(?:[a-z]|\\[a-z]+)(?!\w))/g, '\\,d');
  // Delimiters that stand around a fraction or a sum grow with it.
  for (const [open, close] of [['(', ')'], ['[', ']']]) {
    for (let at = out.length - 1; at >= 0; at -= 1) {
      if (out[at] !== open || out.slice(0, at).endsWith('\\left')) continue;
      const end = closingAt(out, at, open, close);
      if (end !== -1 && /\\(?:frac|sum)(?![A-Za-z])/.test(out.slice(at, end))) out = `${out.slice(0, at)}\\left${open}${out.slice(at + 1, end - 1)}\\right${close}${out.slice(end)}`;
    }
  }
  // Signs at the top level: a relation is spaced, and a sign between two terms.
  let spaced = '';
  let depth = 0;
  for (const char of out) {
    if (char === '{') depth += 1;
    if (char === '}') depth -= 1;
    const before = spaced.trimEnd();
    if (!depth && char === '=') spaced = `${before} = `;
    else if (!depth && '+-'.includes(char) && /[\w)}\]']$/.test(before) && !/\\(?:pm|mp|cdot|times|equiv|Leftrightarrow)$/.test(before)) spaced = `${before} ${char} `;
    else if (char === ' ' && spaced.endsWith(' ')) continue;
    else spaced += char;
  }
  return subscripts(spaced
    .replace(/\s*\\cdot(?![A-Za-z]) ?/g, ' \\cdot ').replace(/ \\\\ &/g, ' \\\\ &')
    .replace(/(\\[A-Za-z]+) (?=\\(?![\\ ]|end))/g, (whole, name) => (/^\\(?:cdot|times|to|pm|mp|leq|geq|equiv|Leftrightarrow|quad)$/.test(name) ? whole : name))
    .replace(/(?<=[^\s\\])(\\(?:leq|equiv|Leftrightarrow|pm|mp)(?![A-Za-z]))/g, ' $1')
    .replace(/(?<=\\(?:sin|cos|tan|ln) )(?=\()|(?<=\\(?:sin|cos|tan|ln)) (?=\()/g, '')
    .replace(/(?<!\\ldots|[.,])[.,](?= \\\\ | \\end\{cases\}|$)/g, '')
    .replace(/(\\[A-Za-z]+) (?=\})/g, '$1').replace(/ +/g, ' ').trim());
}

/**
 * A key equation with its small pieces at display size. KaTeX sets a table
 * cell in text style, where the arrow or hat inside a fraction is a speck,
 * and the limits of a sum on a line of a `cases` stack touch the line above
 * (the Chapter 2 Review's reader, December 24, 2026). `\displaystyle` opens an
 * equation that holds such a fraction, and stands before each such sum, since
 * a line of `cases` is set small again; `\\[14pt]` between those lines keeps the
 * limits apart (KaTeX counts it from the line's strut, so 6pt adds nothing).
 * `\dfrac` is banned (lint). `verify:source-tables` reads both as typesetting.
 */
export function displayedWhereSmall(tex) {
  const stack = tex.indexOf('\\begin{cases}');
  const line = stack === -1 ? tex : tex.slice(0, stack);
  const accented = [...line.matchAll(/\\frac(?![A-Za-z])/g)].some(({ index }) => {
    const top = closingAt(line, index + '\\frac'.length, '{', '}');
    const end = top === -1 ? -1 : closingAt(line, top, '{', '}');
    return end !== -1 && /\\(?:vec|hat|overline|bar)(?![A-Za-z])/.test(line.slice(index, end));
  });
  let stacked = tex.slice(line.length);
  if (/\\sum(?![A-Za-z])/.test(stacked)) stacked = stacked.replace(/\\sum(?![A-Za-z])/g, '\\displaystyle$&').replace(/\\\\(?!\[)/g, '\\\\[14pt]');
  return `${accented ? '\\displaystyle' : ''}${accented && /^[A-Za-z]/.test(line) ? ' ' : ''}${line}${stacked}`;
}

/** A name cell as words: its math one span per symbol, the print's line breaks gone, "$\phi$ = 0.00" with the value in prose. */
export function keyEquationName(text) {
  const words = text.replace(/<br>/g, ' ').replace(/\$([^$]*)\$/g, (whole, tex) => {
    if (!tex.includes('\\text{')) return `$${keyEquationTex(tex)}$`;
    const flat = tex.replace(/\\(?:begin|end)\{aligned\}/g, '').replace(/ \\\\ &/g, ' ').replace(/^&/, '');
    return flat.split(/(\\text\{[^{}]*\})/).filter(Boolean).map((part) => {
      if (part.startsWith('\\text{')) return part.slice(6, -1);
      const symbol = part.replace(/^(?:\\,|\\ )+|(?:\\,|\\ )+$/g, '').trim();
      if (!symbol) return ' ';
      const given = /^([^=]+)=([\d.]+)$/.exec(symbol);
      return ` ${given ? `$${keyEquationTex(given[1])}$ = ${given[2]}` : `$${keyEquationTex(symbol)}$`} `;
    }).join('');
  });
  return words.replace(/\s+/g, ' ').replace(/\s+([,.]|-(?=\w))/g, '$1').trim();
}

/**
 * The `## Key equations` table of a Chapter Review page, drafted from the
 * module's `key-equations` section: `| Name | Equation |`, one page row per
 * source row. A cell that stacks equations stays one cell, a `cases` display
 * where the source sets a brace and an `aligned` one where it sets none. ''
 * for a module with no such section. `notes` is the module's
 * `KEY_EQUATION_NOTES` entry: its `typeset` corrections are made in the rows
 * they name, and its `note` is set under the table.
 */
export function draftKeyEquations(xml, { warn = () => {}, notes = {} } = {}) {
  const [section] = descendants(typeof xml === 'string' ? parseXml(xml) : xml, (node) => localName(node) === 'section' && node.attributes.class === KEY_EQUATIONS_CLASS);
  if (!section) return '';
  const rows = moduleTables(section).flatMap((table) => table.body);
  const lines = rows.map((row, index) => {
    const quiet = (message) => { if (![...Object.keys(KEY_EQUATION_CHARS)].some((char) => message.includes(JSON.stringify(char)))) warn(`row ${index + 1}: ${message}`); };
    const filled = row.cells.filter((entry) => entry?.node).map((entry) => cellMarkdown(entry.node, { warn: quiet, notation: 'tex' })).filter(Boolean);
    if (filled.length !== 2) warn(`row ${index + 1}: ${filled.length} filled cell(s), not a name and an equation`);
    const [name = '', ...equations] = filled;
    if (!equations.every((cell) => /^\$[^$]*\$$/.test(cell))) warn(`row ${index + 1}: the equation cell is not one math span: ${JSON.stringify(equations)}`);
    const corrected = (tex) => (notes.typeset ?? []).filter(([row]) => row === keyEquationName(name)).reduce((written, [, from, to]) => {
      if (!written.includes(from)) warn(`row ${index + 1}: the correction of ${JSON.stringify(from)} has nothing to correct`);
      return written.replace(from, () => to);
    }, tex);
    return `| ${keyEquationName(name)} | ${equations.map((cell) => cell.replace(/\$([^$]*)\$/g, (whole, tex) => `$${displayedWhereSmall(corrected(keyEquationTex(tex)))}$`)).join(' ')} |`;
  });
  return ['## Key equations', '', '| Name | Equation |', '|---|---|', ...lines, '', ...(notes.note ? [notes.note, ''] : [])].join('\n');
}

/** `--book <book> --key-equations <chapter>`: the module is found by its class (`chapterReviewModules`). */
function mainKeyEquations(bookKey, chapterNumber) {
  const lock = loadSourceLock(repositoryRoot);
  const book = lock.books.get(bookKey);
  if (!book) throw new Error('--key-equations takes a chapter number beside a --book in the source lock');
  const sourceRoot = bundleSourceDirectory(repositoryRoot, lock, book.bundleKey);
  const moduleXml = (moduleId) => readFileSync(path.join(sourceRoot, 'modules', moduleId, 'index.cnxml'), 'utf8');
  const chapter = parseCollectionXml(readFileSync(path.join(sourceRoot, book.collectionPath), 'utf8')).chapters[Number(chapterNumber) - 1];
  if (!chapter) throw new Error(`${bookKey} has no chapter ${JSON.stringify(chapterNumber)}`);
  const moduleId = chapterReviewModules(chapter.moduleIds, moduleXml)?.keyEquationsModuleId;
  if (!moduleId) throw new Error(`${bookKey} chapter ${chapterNumber} has no chapter-level key-equations table`);
  const warnings = [];
  process.stdout.write(`${draftKeyEquations(moduleXml(moduleId), { warn: (message) => warnings.push(message), notes: KEY_EQUATION_NOTES[`${book.bundleKey}:${moduleId}`] })}\n`);
  for (const warning of warnings) console.error(`! ${warning}`);
  if (warnings.length) console.error(`${warnings.length} cell(s) need the author's hand`);
}

function main(argv) {
  const cli = parseCliArgs(argv, { valueFlags: ['book', 'appendix', 'module', 'groups', 'unfold', 'key-equations'] });
  const flags = { get: (name) => cli.flag(name) };
  if (flags.get('key-equations')) return mainKeyEquations(flags.get('book'), flags.get('key-equations'));
  let modulePath = flags.get('module');
  if (!modulePath) {
    const lock = loadSourceLock(repositoryRoot);
    const book = lock.books.get(flags.get('book'));
    if (!book) throw new Error('name a --book in the source lock (and an --appendix letter), or a --module path');
    const sourceRoot = bundleSourceDirectory(repositoryRoot, lock, book.bundleKey);
    const collection = parseCollectionXml(readFileSync(path.join(sourceRoot, book.collectionPath), 'utf8'));
    const letter = String(flags.get('appendix') || '').toUpperCase();
    const moduleId = collection.backMatterModuleIds[letter.charCodeAt(0) - 65];
    if (!/^[A-Z]$/.test(letter) || !moduleId) throw new Error(`${flags.get('book')} has no appendix ${JSON.stringify(letter)}`);
    modulePath = path.join(sourceRoot, 'modules', moduleId, 'index.cnxml');
  }
  const warnings = [];
  const draft = draftTables(parseXml(readFileSync(modulePath, 'utf8')), {
    groups: flags.get('groups') || 'headings',
    unfold: Number(flags.get('unfold') || 0),
    notation: notationOf({ book: flags.get('book'), modulePath }),
    warn: (message) => warnings.push(message),
    notes: TABLE_NOTES[`${path.basename(path.resolve(modulePath, '../../..')).replace(/^osbooks-/, '')}:${path.basename(path.dirname(modulePath))}`],
  });
  process.stdout.write(`${draft}\n`);
  for (const warning of warnings) console.error(`! ${warning}`);
  if (warnings.length) console.error(`${warnings.length} cell(s) need the author's hand`);
}

if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(`appendix-draft: ${error.message}`);
    process.exit(2);
  }
}
