/**
 * Source tables — one reading of a CNXML module's `<table>`s and of a page's
 * Markdown tables, reduced to the same comparable text.
 *
 * A reference page (Chemistry 2e's appendices: 403 rows of thermodynamic
 * data, 136 half-cell potentials, 121 solubility products) is data a keyed
 * exercise is worked from, so a digit that drifts in transcription is a wrong
 * answer three chapters away. Two tools read through this module:
 *
 *   tools/source/appendix-draft.mjs       writes a page's tables FROM the CNXML
 *   tools/verify/verify-source-tables.mjs compares a page's tables TO the CNXML
 *
 * They share the table STRUCTURE read here (rows, spans, carried cells) and
 * nothing else: the draft tool has its own Markdown emitter, and the gate
 * compares `sourceSkeleton` with `pageSkeleton`, neither of which the emitter
 * uses, so an emitter bug is not also a blind spot in the gate.
 *
 * A skeleton is the cell's characters with the typesetting taken away — tags,
 * `$…$`, `\ce{…}`, `\text{…}`, braces, spaces, emphasis — and the spellings
 * of one character folded together (the three minus signs, the arrows, the
 * multiplication dots). `1.6605402 <m:math>×</m:math> 10<sup>−27</sup> kg`
 * and `$1.6605402 \times 10^{-27}$ kg` are both `1.6605402×10-27kg`. With
 * `marks`, a sub- or superscript run keeps a `_` or `^` in front, so
 * `Al<sup>3+</sup>` and `Al³⁺` are both `Al^3+` while `Al₃₊` is not; marks
 * are compared only for a page cell that is not math, since MathML does not
 * say sub or super the way the text markup does.
 *
 * With `scripts`, every raised or lowered character of EITHER side carries
 * its own mark, however it is written — `<sup>`, `<m:msup>`, `^{24}`, `²⁴`,
 * the 2 of `\ce{H2O}` — so `10^{24}` is `10^2^4` and no longer `1024`; the
 * breaks between a cell's lines are kept as `⏎`. This is the reading the gate
 * compares (Physics 1 gate rulings, December 23, 2026: Physics's constants
 * and conversion factors are powers of ten, and a dropped `^` passed). The
 * plain and `marks` readings remain what a listed deviation is written in.
 *
 * A vector's arrow and a unit vector's hat are characters of the skeleton,
 * a combining mark after the letter (`a⃗`, `î`), so a page that
 * drops one differs (Physics 1 gate rulings, December 23, 2026).
 */
import {
  decodeXmlEntities, descendants, elementChildren, firstElement, localName, parseXml,
} from './openstax-source.mjs';

const SUB = '₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑₒₓₕₖₗₘₙₚₛₜ';
const SUB_ASCII = '0123456789+-=()aeoxhklmnpst';
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿⁱ';
const SUP_ASCII = '0123456789+-=()ni';

/** Fold the spellings of one character together and drop everything that is typesetting. */
function fold(text) {
  return text
    .replace(/[−–—‐‑-]/g, '-')
    .replace(/[⟶→]/g, '→')
    .replace(/[⇌⇄⟷↔]/g, '⇌')
    .replace(/[∙⋅•·]/g, '·')
    .replace(/[µμ]/g, 'μ')
    .replace(/∆/g, 'Δ')
    .replace(/ϒ/g, 'Υ')
    .replace(/…/g, '...')
    .replace(/⋯/g, '···')
    .replace(/[\u2329\u3008]/g, '⟨').replace(/[\u232a\u3009]/g, '⟩')
    .replace(/[′’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/(\d),(?=\d{3}(?!\d))/g, '$1')
    .replace(/\s+/g, '');
}

/** Where a raised or lowered run opens and closes, and a line break, until `withScripts` reads them: private-use characters. */
const RAISE = '\ue010';
const LOWER = '\ue011';
const CLOSE = '\ue012';
const BREAK = '\ue013';
const raised = (text) => `${RAISE}${text}${CLOSE}`;
const lowered = (text) => `${LOWER}${text}${CLOSE}`;

/**
 * A folded text whose runs are opened and closed → the same text with every
 * script character marked by itself (`10^2^4`), so where one run ends and the
 * next begins is no difference. A base's raised characters are put before
 * its lowered ones, the two orders being one writing; a degree sign and a
 * prime are raised already; empty lines at a cell's ends are no lines.
 */
function withScripts(text) {
  const levels = [];
  const read = [];
  for (const char of fold(text)) {
    if (char === RAISE) levels.push('^');
    else if (char === LOWER) levels.push('_');
    else if (char === CLOSE) levels.pop();
    else if (char === BREAK) read.push(['', '⏎']);
    else read.push([(char === '°' || char === "'") && levels.at(-1) === '^' ? levels.slice(0, -1).join('') : levels.join(''), char]);
  }
  let out = '';
  for (let at = 0; at < read.length;) {
    if (!read[at][0]) { out += read[at][1]; at += 1; continue; }
    let end = at;
    while (end < read.length && read[end][0]) end += 1;
    const run = read.slice(at, end).map(([level, char]) => ({ up: level[0] === '^', text: `${level}${char}` }));
    out += [...run.filter((entry) => entry.up), ...run.filter((entry) => !entry.up)].map((entry) => entry.text).join('');
    at = end;
  }
  return out.replace(/⏎+/g, '⏎').replace(/^⏎|⏎$/g, '');
}

/** A formula typed with `_` and `^` runs (`H_2PO_4^2-`, a `TABLE_NOTES` image) with its runs opened and closed. */
const typedScripts = (text) => text.replace(/_(\d+)/g, (whole, run) => lowered(run)).replace(/\^(\d*[+-]|\d+)/g, (whole, run) => raised(run));

/** What `<m:mover>` sets over its base, and the page's macro for it → the skeleton's combining mark. */
const OVER_MARKS = Object.freeze({
  '→': '\u20d7', '⟶': '\u20d7', '\u20d7': '\u20d7', '^': '\u0302', ˆ: '\u0302', '\u0302': '\u0302',
  // An average's bar, typed as whatever dash is at hand; `fold` has made it one.
  '-': '\u0305', '¯': '\u0305',
});
const accented = (base, mark) => ([...base].length > 1 ? `[${base}]${mark}` : `${base}${mark}`);

/** The media stem an `<image src>` names: `../../media/CNX_x_img.jpg` → `CNX_x_img`. */
export function mediaStem(src) {
  return String(src || '').replace(/^.*\//, '').replace(/\.[a-z0-9]+$/i, '');
}

/**
 * A source cell's skeleton. `images` maps a media stem to the text the page
 * writes for it (a formula printed as an image) or to `''` (a drawing the
 * page shows as a figure outside the table); an image with no entry stays
 * visible as `[img:<stem>]`, so an unreviewed one cannot match anything.
 */
export function sourceSkeleton(node, { marks = false, scripts = false, images = {} } = {}) {
  const walk = (current) => {
    if (typeof current === 'string') return current;
    const name = localName(current);
    if (name === 'footnote') return '';
    if (name === 'newline') return scripts ? BREAK : ' ';
    if (scripts && name === 'mtr') return `${BREAK}${(current.children || []).map(walk).join('')}${BREAK}`;
    if (name === 'media') {
      const image = descendants(current, (child) => localName(child) === 'image')[0];
      const stem = mediaStem(image?.attributes.src);
      // The listed text carries its `_`/`^` marks; a plain reading drops them.
      if (!Object.hasOwn(images, stem)) return `[img:${stem}]`;
      if (scripts) return typedScripts(images[stem]);
      return marks ? images[stem] : images[stem].replace(/[_^]/g, '');
    }
    const kids = (current.children || []).filter((child) => typeof child !== 'string' || child.trim());
    // MathML that a flat reading would scramble: a fraction is num/den, and a
    // base with both scripts reads superscript first — the order the page's
    // LaTeX writes a nuclide (`^{14}_{6}C`) and a quantity (`H^\circ_\text{f}`).
    if (name === 'mfrac' && kids.length === 2) return `${walk(kids[0])}/${walk(kids[1])}`;
    if (scripts && ['msub', 'munder'].includes(name) && kids.length === 2) return `${walk(kids[0])}${lowered(walk(kids[1]))}`;
    if (scripts && name === 'msup' && kids.length === 2) return `${walk(kids[0])}${raised(walk(kids[1]))}`;
    if (scripts && ['msubsup', 'munderover'].includes(name) && kids.length === 3) return `${walk(kids[0])}${raised(walk(kids[2]))}${lowered(walk(kids[1]))}`;
    if (name === 'msubsup' && kids.length === 3) return `${walk(kids[0])}${walk(kids[2])}${walk(kids[1])}`;
    if (name === 'mover' && kids.length === 2) {
      const mark = OVER_MARKS[fold(walk(kids[1]))];
      if (mark) return accented(fold(walk(kids[0])), mark);
    }
    const inner = (current.children || []).map(walk).join('');
    if (scripts && name === 'sub') return lowered(inner);
    if (scripts && name === 'sup') return raised(inner);
    if (marks && name === 'sub') return `_${inner}`;
    if (marks && name === 'sup') return `^${inner}`;
    return inner;
  };
  return scripts ? withScripts(walk(node)) : fold(walk(node));
}

/** The footnotes a source cell carries, each as its skeleton, `scripts` as in `sourceSkeleton`. */
export function sourceFootnotes(node, { scripts = false } = {}) {
  return descendants(node, (child) => localName(child) === 'footnote')
    .map((footnote) => scripts ? sourceSkeleton({ ...footnote, name: 'para' }, { scripts }) : fold((footnote.children || []).map(function text(child) {
      return typeof child === 'string' ? child : (child.children || []).map(text).join('');
    }).join('')));
}

/** `\frac`, `\vec` and `\hat`, until the groups after them are read: private-use characters, so no page text can hold them. */
const FRACTION = '\ue000';
/** The brace a `cases` display opens with, until the grouping braces are gone: the source prints it as a character. */
const CASES = '\ue003';
const ACCENT_MACROS = Object.freeze({ '\ue001': '\u20d7', '\ue002': '\u0302', '\ue004': '\u0305' });

const LATEX_WORDS = Object.freeze({
  times: '×', cdot: '·', circ: '°', degree: '°',
  rightarrow: '→', longrightarrow: '→', to: '→', rightleftharpoons: '⇌', pm: '±', mp: '∓', approx: '≈', '%': '%',
  div: '÷', neq: '≠', ne: '≠', leq: '≤', le: '≤', geq: '≥', ge: '≥', propto: '∝', infty: '∞', partial: '∂', nabla: '∇',
  sum: '∑', prod: '∏', int: '∫', oint: '∮', vert: '|', lvert: '|', rvert: '|', ldots: '...', dots: '...', cdots: '···',
  log: 'log', ln: 'ln', exp: 'exp', sin: 'sin', cos: 'cos', tan: 'tan', sec: 'sec', csc: 'csc', cot: 'cot',
  sinh: 'sinh', cosh: 'cosh', tanh: 'tanh', lim: 'lim', max: 'max', min: 'min',
  // The var- form is the other glyph: the source's ε is \varepsilon, its ϕ is \phi.
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ϵ', varepsilon: 'ε', zeta: 'ζ', eta: 'η', theta: 'θ', vartheta: 'ϑ',
  iota: 'ι', kappa: 'κ', lambda: 'λ', mu: 'μ', nu: 'ν', xi: 'ξ', omicron: 'ο', pi: 'π', varpi: 'ϖ', rho: 'ρ', varrho: 'ϱ',
  sigma: 'σ', varsigma: 'ς', tau: 'τ', upsilon: 'υ', phi: 'ϕ', varphi: 'φ', chi: 'χ', psi: 'ψ', omega: 'ω',
  Gamma: 'Γ', Delta: 'Δ', Theta: 'Θ', Lambda: 'Λ', Xi: 'Ξ', Pi: 'Π', Sigma: 'Σ', Upsilon: 'Υ', Phi: 'Φ', Psi: 'Ψ', Omega: 'Ω',
  hbar: 'ℏ', ell: 'ℓ',
  // The relations of University Physics's key equations (December 24, 2026).
  equiv: '≡', Leftrightarrow: '⇔', perp: '⊥', parallel: '∥', langle: '⟨', rangle: '⟩',
  // Read with the group that follows, in readGroups.
  frac: FRACTION, dfrac: FRACTION, tfrac: FRACTION, vec: '\ue001', hat: '\ue002', overline: '\ue004', bar: '\ue004',
});

/** The TeX argument at `from` — a balanced `{…}`, or one character — as `{ body, end }`, or null. */
function argumentAt(text, from) {
  let start = from;
  while (text[start] === ' ') start += 1;
  if (start >= text.length || text[start] === '}' || text[start] === '$') return null;
  if (text[start] !== '{') return { body: text[start], end: start + 1 };
  let depth = 0;
  for (let index = start; index < text.length; index += 1) {
    if (text[index] === '{') depth += 1;
    if (text[index] === '}') depth -= 1;
    if (!depth) return { body: text.slice(start + 1, index), end: index + 1 };
  }
  return null;
}

/**
 * A fraction as num/den and an accent as its letter and its mark, the groups
 * read by their braces: `\frac{R}{N_\text{A}}` was read as `RNA` when the
 * groups were a pattern with no brace inside it. The last one first, so that
 * what a group holds has been read before the group is.
 */
function readGroups(text) {
  let out = text;
  for (let at = out.length - 1; at >= 0; at -= 1) {
    const isFraction = out[at] === FRACTION;
    const mark = ACCENT_MACROS[out[at]];
    if (!isFraction && !mark) continue;
    const first = argumentAt(out, at + 1);
    const second = first && isFraction ? argumentAt(out, first.end) : null;
    if (!first || (isFraction && !second)) continue;
    const read = isFraction ? `${first.body}/${second.body}` : accented(first.body.replace(/[{}\s]/g, ''), mark);
    out = out.slice(0, at) + read + out.slice((second ?? first).end);
  }
  return out;
}

/**
 * mhchem's own scripts written out, so `\ce{Hg2^2+}` reads as `Hg_{2}^{2+}`:
 * digits after a letter or a closing bracket are lowered, a run after `^` or
 * `_` ends where mhchem ends it, and a sign that closes a formula is its
 * charge. A coefficient (`2H2O`, `1/2O2`) opens its formula and is not.
 */
function chemistryScripts(text) {
  let out = '';
  for (let at = text.indexOf('\\ce{'); at !== -1; at = text.indexOf('\\ce{')) {
    const group = argumentAt(text, at + 3);
    if (!group) break;
    out += `${text.slice(0, at)}{${group.body.split(/(\s+)/).map((word) => (/^(?:<=>|<-+>?|-+>|[+-])$/.test(word) ? word : word
      .replace(/\^(?!\{)(\d*[+-]|\d+)/g, '^{$1}').replace(/_(?!\{)(\d+)/g, '_{$1}')
      .replace(/(?<=[A-Za-z)\]])(\d+)/g, '_{$1}')
      .replace(/(?<=[A-Za-z)\]}])([+-])$/, '^{$1}')))
      .join('')}}`;
    text = text.slice(group.end);
  }
  return out + text;
}

/** `^` and `_` with their arguments, inside a math span, as opened and closed runs; the last first, as `readGroups` does. */
function mathScripts(text) {
  let out = text;
  for (let at = out.length - 1; at >= 0; at -= 1) {
    if (out[at] !== '^' && out[at] !== '_') continue;
    const argument = argumentAt(out, at + 1);
    if (argument) out = out.slice(0, at) + (out[at] === '^' ? raised : lowered)(argument.body) + out.slice(argument.end);
  }
  return out;
}

/** A page cell's skeleton. `marks` asks for the `_`/`^` run marks (a non-math cell only), `scripts` for every script character's own (above). */
export function pageSkeleton(cell, { marks = false, scripts = false } = {}) {
  let text = scripts ? chemistryScripts(cell)
    .replace(/<br\s*\/?>/gi, BREAK).replace(/<sup>/gi, RAISE).replace(/<sub>/gi, LOWER).replace(/<\/su[bp]>/gi, CLOSE)
    .replace(/\\\\(?:\[\d+pt\])?/g, BREAK) : cell;
  text = text
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/\\([|[\]])/g, '$1')
    .replace(/\\\*|[†‡§]/g, '')
    .replace(/<\/?(?:sub|sup|u|strong|em)>/gi, '');
  const isMath = /\$/.test(text);
  // Math: arrows and words first (mhchem's `->` and `<=>`), then the
  // typesetting. `\frac{1}{2}` and mhchem's `1/2` are both `1/2`.
  // An `aligned` display is lines of one cell, as the source's `<m:mtable>`
  // is: its frame, row breaks (`\\[14pt]` too) and alignment points are typesetting.
  text = text
    .replace(/\\(?:begin|end)\{(?:aligned|gathered)\}/g, '')
    .replace(/\\begin\{cases\}/g, scripts ? `${CASES}${BREAK}` : CASES).replace(/\\end\{cases\}/g, '')
    .replace(/\\\\(?:\[\d+pt\])?/g, ' ')
    .replace(/<=>/g, '⇌')
    .replace(/-->|->/g, '→')
    .replace(/\\(?:text|ce|mathrm|mathit|textit|pu)\s*\{/g, '{')
    .replace(/\\([A-Za-z]+|%)/g, (whole, word) => LATEX_WORDS[word] ?? '')
    .replace(/\\[ ,;:!]/g, ' ')
    .replace(/\{,\}/g, '');
  text = readGroups(text);
  // Inside a `$…$` span a `*` is mhchem's hydrate dot and `^`/`_` are
  // typesetting; outside one a `*` is emphasis.
  text = text.split(/(\$[^$]*\$)/).map((part, index) => (index % 2
    ? (scripts ? mathScripts(part) : part).replace(/[\^_]/g, '').replace(/\*/g, '·').replace(/(?<!\\)&/g, '')
    : part.replace(/\*/g, ''))).join('');
  text = text.replace(/[${}]/g, '').replaceAll(CASES, '{');
  const run = (alphabet, ascii, mark) => {
    const pattern = new RegExp(`[${alphabet}]+`, 'g');
    text = text.replace(pattern, (chars) => {
      const plain = [...chars].map((char) => ascii[alphabet.indexOf(char)]).join('');
      if (scripts) return (mark === '^' ? raised : lowered)(plain);
      return `${marks && !isMath ? mark : ''}${plain}`;
    });
  };
  run(SUB, SUB_ASCII, '_');
  run(SUP, SUP_ASCII, '^');
  return scripts ? withScripts(text) : fold(text);
}

/**
 * Every `<table>` in a module, in document order, with its rows laid on the
 * table's column grid: a cell a `morerows` span carries into the rows below
 * it appears there again, marked `carried`, so each row reads whole; a cell
 * spanning every column (`namest`…`nameend`) marks its row `spanning` — the
 * table's printed title in `<thead>`, a group heading in `<tbody>`.
 *
 * @returns {{ id: string, columns: number, head: Row[], body: Row[] }[]}
 *   Row = { cells: ({ node, colSpan, carried } | null)[], spanning: boolean }
 */
export function moduleTables(xml) {
  const document = typeof xml === 'string' ? parseXml(xml) : xml;
  return descendants(document, (node) => localName(node) === 'table').map((table) => {
    const tgroup = firstElement(table, 'tgroup');
    const columns = Number(tgroup?.attributes.cols || 0);
    const names = new Map(elementChildren(tgroup, 'colspec').map((spec, index) => [spec.attributes.colname, index]));
    const layout = (section) => {
      const carry = new Array(columns).fill(null);
      return elementChildren(firstElement(tgroup, section), 'row').map((row) => {
        const cells = new Array(columns).fill(null);
        for (let column = 0; column < columns; column += 1) {
          if (carry[column]) {
            cells[column] = { node: carry[column].node, colSpan: 1, carried: true };
            carry[column].rows -= 1;
            if (!carry[column].rows) carry[column] = null;
          }
        }
        let cursor = 0;
        for (const entry of elementChildren(row, 'entry')) {
          const start = names.has(entry.attributes.namest) ? names.get(entry.attributes.namest) : null;
          while (start === null && cells[cursor]) cursor += 1;
          const from = start ?? cursor;
          const to = names.has(entry.attributes.nameend) ? names.get(entry.attributes.nameend) : from;
          cells[from] = { node: entry, colSpan: to - from + 1, carried: false };
          for (let column = from + 1; column <= to; column += 1) cells[column] = { node: null, colSpan: 0, carried: false };
          const more = Number(entry.attributes.morerows || 0);
          if (more) carry[from] = { node: entry, rows: more };
          cursor = to + 1;
        }
        // A title or a group heading: one entry across every column — or, in
        // `<thead>`, a lone first entry (some tables omit the span).
        const filled = cells.filter((cell) => cell?.node).length;
        const spanning = columns > 1 && (cells[0]?.colSpan === columns || (section === 'thead' && filled === 1 && Boolean(cells[0]?.node)));
        return { cells, spanning };
      });
    };
    return { id: table.attributes.id || '', columns, head: layout('thead'), body: layout('tbody') };
  });
}

const entryOf = (children) => ({ name: 'entry', attributes: {}, children });
const mathOf = (math, children) => ({ ...math, children: [{ name: 'm:mrow', attributes: {}, children }] });
const readCell = (node) => ({ node, colSpan: 1, carried: false });
const isBold = (node) => {
  const kids = (node?.children || []).filter((child) => typeof child !== 'string' || child.trim());
  return kids.length === 1 && typeof kids[0] !== 'string' && localName(kids[0]) === 'emphasis' && kids[0].attributes.effect === 'bold';
};
/** A body row that is a heading row: every filled cell bold, two or more of them past the first column. */
const headsRow = (row) => !row.spanning && row.cells.slice(1).filter((cell) => cell?.node && sourceSkeleton(cell.node)).length > 1
  && row.cells.every((cell) => !cell?.node || !sourceSkeleton(cell.node) || isBold(cell.node));

/**
 * One line of a list of relations → the two cells the page sets it as: an
 * equation parts before its first `=` (`1 gallon` | `= 3.788 liters`), a line
 * of words before a formula after its colon (`Mass of Earth` | `5.97 × …`).
 */
function lineCells(para) {
  const kids = (para.children || []).filter((child) => typeof child !== 'string' || child.trim());
  if (typeof kids[0] === 'string' && /:\s*$/.test(kids[0])) {
    return [entryOf([kids[0].replace(/:\s*$/, '')]), entryOf(kids.slice(1))];
  }
  const math = kids[0];
  if (kids.length !== 1 || typeof math === 'string' || localName(math) !== 'math') return null;
  let parts = (math.children || []).filter((child) => typeof child !== 'string' || child.trim());
  if (parts.length === 1 && localName(parts[0]) === 'mrow') parts = parts[0].children.filter((child) => typeof child !== 'string' || child.trim());
  const at = parts.findIndex((child) => typeof child !== 'string' && localName(child) === 'mo' && (child.children || []).join('').trim() === '=');
  return at > 0 ? [entryOf([mathOf(math, parts.slice(0, at))]), entryOf([mathOf(math, parts.slice(at))])] : null;
}

/**
 * A module's tables as a REFERENCE PAGE sets them: `moduleTables`, and what
 * Physics 1's appendices needed (December 24, 2026). The drafter and the gate
 * both read a module through this, so a page is drafted in the shape it is
 * held to. Each reading but the first is asked for by the module's notes:
 *   - a `<tfoot>` row that opens with `*` is the footnote of the cell whose
 *     text ends with `*` (Appendix B's centimeter of mercury);
 *   - `splitHeads`: a row of bold cells inside the body opens a second table,
 *     with that row as its header (Appendix B's lengths in inches, feet, and
 *     miles; Appendix D's diameters), so no header stands in mid-table;
 *   - `headRow`: the header row is a row of data (Appendix E's triangle), and
 *     the page names the columns;
 *   - `summaryRows`: rows the module gives only in the table's `summary`, its
 *     text description, and the print leaves out (Appendix D's Neptune and
 *     Moon); each is refused unless the summary reads it, and closes the table;
 *   - `lineTables`: the paragraphs under a bold paragraph of one of these
 *     titles are a table of that title, one row per line (`lineCells`).
 */
export function referenceTables(xml, { splitHeads = false, headRow = false, summaryRows = [], lineTables = [] } = {}) {
  const document = typeof xml === 'string' ? parseXml(xml) : xml;
  const nodes = descendants(document, (node) => localName(node) === 'table');
  let found = 0;
  const tables = moduleTables(document).flatMap((table, index) => {
    const foot = elementChildren(firstElement(firstElement(nodes[index], 'tgroup'), 'tfoot'), 'row')
      .flatMap((row) => elementChildren(row, 'entry'))
      .find((entry) => typeof entry.children?.[0] === 'string' && entry.children[0].trim().startsWith('*'));
    const noted = (cell) => {
      const text = cell?.node?.children?.at(-1);
      if (!foot || typeof text !== 'string' || !text.trimEnd().endsWith('*')) return cell;
      const note = { name: 'footnote', attributes: {}, children: [foot.children[0].replace(/^\s*\*/, ''), ...foot.children.slice(1)] };
      return { ...cell, node: { ...cell.node, children: [...cell.node.children.slice(0, -1), text.trimEnd().slice(0, -1), note] } };
    };
    const summary = nodes[index].attributes?.summary || '';
    const restored = summaryRows.filter((row) => summary.includes(row.map((cell) => cell.replace(/(?<=\d),(?=\d{3})/g, '')).join(', ')))
      .map((row) => ({ cells: Array.from({ length: table.columns }, (_, column) => readCell(entryOf(row[column] ? [row[column]] : []))), spanning: false }));
    found += restored.length;
    let { head } = table;
    let body = foot ? table.body.map((row) => ({ ...row, cells: row.cells.map(noted) })) : table.body;
    body = [...body, ...restored];
    if (headRow) { body = [...head, ...body]; head = []; }
    if (!splitHeads) return [{ ...table, order: index, head, body }];
    const parts = [{ ...table, order: index, head, body: [] }];
    for (const row of body) {
      if (!headsRow(row)) parts.at(-1).body.push(row);
      else if (parts.at(-1).head.length || parts.at(-1).body.length) parts.push({ ...table, order: index, head: [row], body: [] });
      else parts.at(-1).head = [row];
    }
    return parts;
  });
  if (found !== summaryRows.length) throw new Error(`${summaryRows.length} summary row(s) are asked for, ${found} found in a table's summary`);
  if (!lineTables.length) return tables;
  // The titled lines, set among the tables in the order the module prints them.
  const wanted = lineTables.map((title) => fold(title));
  const out = [];
  let open = null;
  let at = -1;
  for (const block of descendants(document, (node) => ['table', 'para'].includes(localName(node)))) {
    if (localName(block) === 'table') {
      open = null;
      at += 1;
      out.push(...tables.filter((table) => table.order === at));
      continue;
    }
    const text = sourceSkeleton(block);
    if (isBold(block) && wanted.includes(text)) {
      open = { id: block.attributes.id || '', columns: 2, lines: true, head: [{ cells: [readCell(entryOf(block.children[0].children)), null], spanning: true }], body: [] };
      out.push(open);
      continue;
    }
    const cells = open && lineCells(block);
    if (cells) open.body.push({ cells: cells.map(readCell), spanning: false });
    else open = null;
  }
  return out;
}

/**
 * A module's lists of formulas held to the page's: every `<item>`, in order,
 * against every numbered line (`1. …`) of the page, script for script. A
 * figure inside an item stands after its line on the page and is not read; a
 * corrected formula is asked of `deviates`, as a corrected cell is.
 * Returns `{ items, errors }`. (Physics 1, Appendix E: 64 formulas that no
 * table holds.)
 */
export function compareLists(document, markdown, deviates = () => false) {
  const withoutMedia = (node) => (typeof node === 'string' ? node : { ...node, children: (node.children || []).filter((child) => typeof child === 'string' || localName(child) !== 'media').map(withoutMedia) });
  const source = descendants(document, (node) => localName(node) === 'item').map((node) => sourceSkeleton(withoutMedia(node), { scripts: true }));
  const page = markdown.split('\n').flatMap((line, index) => {
    const match = line.match(/^\d+\. (.*)$/);
    return match ? [{ line: index + 1, text: match[1] }] : [];
  });
  const errors = [];
  let items = 0;
  if (source.length !== page.length) errors.push(`the module lists ${source.length} item(s), the page ${page.length}`);
  for (let index = 0; index < Math.min(source.length, page.length); index += 1) {
    const got = pageSkeleton(page[index].text, { scripts: true });
    if (got === source[index] || deviates(source[index], got)) items += 1;
    else errors.push(`list item ${index + 1} (page line ${page[index].line}): the source reads ${JSON.stringify(source[index])}, the page ${JSON.stringify(got)}`);
  }
  return { items, errors };
}

/** Split one Markdown table row into its cells; `\|` is a literal bar, and a bar inside `$…$` or a shortcode is not a separator. */
export function splitRow(line) {
  const cells = [];
  let current = '';
  let math = false;
  let shortcode = 0;
  const body = line.trim().replace(/^\|/, '').replace(/\|\s*$/, '');
  for (let index = 0; index < body.length; index += 1) {
    const char = body[index];
    if (char === '\\' && index + 1 < body.length) { current += char + body[index + 1]; index += 1; continue; }
    if (char === '$') math = !math;
    if (body.startsWith('{{<', index)) shortcode += 1;
    if (body.startsWith('>}}', index)) shortcode = Math.max(0, shortcode - 1);
    if (char === '|' && !math && !shortcode) { cells.push(current.trim()); current = ''; continue; }
    current += char;
  }
  cells.push(current.trim());
  return cells;
}

/**
 * A page's Markdown tables and the headings between them, in order.
 *
 * @returns {{ tables: { line: number, heading: string, title: string, header: string[], rows: string[][] }[] }}
 *   `heading` is the nearest `##`/`###` heading above the table and `title`
 *   the bold line directly above it, each '' when absent.
 */
export function pageTables(markdown) {
  const lines = markdown.split('\n');
  const tables = [];
  let heading = '';
  for (let index = 0; index < lines.length; index += 1) {
    const headingMatch = lines[index].match(/^#{2,4}\s+(.*?)\s*$/);
    if (headingMatch) { heading = headingMatch[1]; continue; }
    if (!/^\s*\|/.test(lines[index]) || !/^\s*\|?\s*:?-{3,}/.test(lines[index + 1] || '')) continue;
    let above = index - 1;
    while (above >= 0 && !lines[above].trim()) above -= 1;
    const titleMatch = above >= 0 ? lines[above].match(/^\*\*(.+?)\*\*\s*$/) : null;
    const header = splitRow(lines[index]);
    const rows = [];
    let cursor = index + 2;
    for (; cursor < lines.length && /^\s*\|/.test(lines[cursor]); cursor += 1) rows.push(splitRow(lines[cursor]));
    tables.push({ line: index + 1, heading, title: titleMatch ? titleMatch[1] : '', header, rows });
    index = cursor - 1;
  }
  return { tables };
}

export { decodeXmlEntities };
