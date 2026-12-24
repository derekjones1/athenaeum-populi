/**
 * The lints the readings of Sections 16.3 and 16.4 asked for (December 2,
 * 2026), each `(text, items, filename) → [{ index, message }]`;
 * `CH16_LINTS` names each, and `CH16_LINTS_ON` the ones lints-leaks.mjs runs
 * on a Chemistry page. A lint is on only where the whole book was measured
 * clean; the counts are recorded below `CH16_LINTS_ON`. (The written ask
 * over a number field, the first of the readings' five, widened chemistry-ch13b.mjs's
 * `writtenAskOverNumberField` in place.)
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { blankPreservingOffsets, mathSpans, shortcodes } from '../lib/content.mjs';
import { BOOK_PROFILES, bookContentPath, bookContentRoot, bookProfileOf, bookUrlRoot, linkedBookFile, sectionsOfBook } from '../lib/books.mjs';

// The page's own book (Physics 1 gate rulings, December 23, 2026): its
// sections, its links, its appendices. Called with no filename, or one
// outside these books, a lint reads as Chemistry's, as it did before.
const CHEMISTRY = BOOK_PROFILES['physical-sciences/chemistry'];
const bookFor = (filename) => bookProfileOf(filename) ?? CHEMISTRY;

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const blankRe = (s, re) => s.replace(re, blankPreservingOffsets);
const FRONTMATTER = /^---\n[\s\S]*?\n---\n/;
const FOOTER = /<small>[\s\S]*?<\/small>/g;
const QUESTION = /\bquestion="((?:[^"\\]|\\.)*)"/g;

/*
 * 1. A plain "Section N.M" in an exercise stem whose page exists is a link
 *    (playbook page-skeleton rule 9: "in the body, in an example, in a
 *    Source note, and in an exercise stem alike"). chemistry-ch12c.mjs's
 *    `unlinkedSectionReferences` reads the body and skips every item; this
 *    reads what it skips that the rule covers — the `question` of every item
 *    — and the plural "Sections 5.3, 10.3, and 13.2" in the body and the
 *    stems, which neither read before. A hint is plain text ("Hints") and is
 *    not read. The footer is not read: its clauses name sections to say what
 *    a reference was resolved to and what a hint quotes ("the reference to
 *    an earlier chapter followed by a link to the section meant, Section 2.3
 *    Atomic Structure and Symbolism"), 122 of them on December 2, 2026, and
 *    a plain name there is the footer's form. The sections are those of the
 *    page's own book (December 23, 2026, Physics 1 gate rulings: read with
 *    Chemistry's list, a Physics "Section 2.1" was a hit under Chemistry's
 *    title).
 */
const SECTION_RUN = /\bSections? ((?:\d+\.\d+\b(?:,? (?:and |or )?)?)+)/g;
const ITEM_KINDS = ['fillin', 'textin', 'multiplechoice', 'selfcheck', 'sortbins', 'graphplot'];
export function unlinkedSectionInStem(text, items, filename, { sections } = {}) {
  const book = bookFor(filename);
  const known = sections ?? new Map([...sectionsOfBook(book)].map(([number, page]) => [number, page.title]));
  const src = String(text);
  let blanked = blankRe(blankRe(src, FRONTMATTER), FOOTER);
  blanked = blankRe(blanked, /\[[^\]]*\]\([^)]*\)/g);
  // The places read: every item's question, and (plural only) the body outside the items.
  const places = [];
  for (const q of blanked.matchAll(QUESTION)) places.push({ from: q.index, to: q.index + q[0].length });
  let body = blanked;
  for (const kind of ITEM_KINDS) for (const sc of shortcodes(src, kind)) body = body.slice(0, sc.index) + blankPreservingOffsets(body.slice(sc.index, sc.end)) + body.slice(sc.end);
  body = blankRe(body, /\{\{<[\s\S]*?>\}\}/g);
  const own = /^source_section:\s*"?([\d.]+)"?/m.exec(src)?.[1];
  const hits = [];
  const read = (str, offset, singular) => {
    for (const m of str.matchAll(SECTION_RUN)) {
      const numbers = m[1].match(/\d+\.\d+/g);
      const plural = m[0].startsWith('Sections');
      if (!plural && !singular) continue;
      if (/\bsource[’']s\s+$/.test(str.slice(Math.max(0, m.index - 12), m.index))) continue;
      const linkable = numbers.filter((n) => known.has(n) && n !== own);
      if (linkable.length) hits.push({ index: offset + m.index, message: `"${m[0].trim()}" is plain text in ${singular ? 'an exercise stem' : 'the body'} and the page${linkable.length > 1 ? 's' : ''} of ${linkable.map((n) => `Section ${n}`).join(', ')} exist${linkable.length > 1 ? '' : 's'} — link each, [Section ${linkable[0]} ${known.get(linkable[0])}](${bookUrlRoot(book)}…/), as in the body (playbook page-skeleton rule 9)` });
    }
  };
  for (const place of places) read(blanked.slice(place.from, place.to), place.from, true);
  read(body, 0, false);
  return hits.sort((a, b) => a.index - b.index);
}

/*
 * 2. The entropy and molar-heat-capacity unit is J/(mol K) (playbook,
 *    Notation: a quotient unit's denominator in parentheses, the gas
 *    constant's form): "J/mol·K", "J/K·mol", "J/mol K", "J/mol-K",
 *    "J/mol/K", "J mol⁻¹ K⁻¹", and their kJ forms are findings in prose,
 *    stems, hints, table cells, and inline math (read with `\text{}`,
 *    `\cdot`, and `^{-1}` unwrapped). A `$$` display is not read. The footer
 *    is not read: it names the source's form where it discloses the change
 *    ("the unit of $R$ written J/(mol K) … where the source prints
 *    J/mol/K"), as 12.5's, 16.3's, and 16.4's do. Scope: every Chemistry
 *    page but `appendices/` (Knowledge Checks read) — the appendices reproduce the source's
 *    reference tables in its exponent form (coordinator's ruling, December 2,
 *    2026). Called with no filename, the text is read (the tests). The
 *    appendices are the page's own book's (December 23, 2026, Physics 1 gate
 *    rulings).
 */
const ENTROPY_UNIT = /(?<![A-Za-z])(k?J)\s*(?:\/\s*mol\s*(?:[·⋅\-/]\s*|\s+)K|\/\s*K\s*(?:[·⋅\-]\s*|\s+)mol|\s*mol\s*⁻¹\s*K\s*⁻¹|\s*K\s*⁻¹\s*mol\s*⁻¹)(?![A-Za-z₀-₉⁰-⁹_{])/g;
/** Inline TeX read as text: `\text{J/mol}\cdot\text{K}` → "J/mol·K", `\text{mol}^{-1}` → "mol⁻¹". */
export const texAsText = (tex) => String(tex)
  .replace(/\^\{?\s*-\s*1\s*\}?/g, '⁻¹')
  .replace(/\\(?:text|mathrm|textrm|operatorname)\s*\{/g, '').replace(/\\ce\s*\{/g, '\\ce ')
  .replace(/\\cdot|\\times|\\bullet/g, '·').replace(/\\[ ,;:!]|~/g, ' ')
  .replace(/[{}]/g, '');
/** Is this file one of its own book's appendix pages? */
const isAppendixPage = (filename) => String(filename).replace(/\\/g, '/').includes(`${bookContentPath(bookFor(filename)).replace(/^content\//, '')}/appendices/`);
export function entropyUnitForm(text, items, filename = '') {
  if (filename && isAppendixPage(filename)) return [];
  const what = bookFor(filename) === CHEMISTRY ? 'the entropy and heat-capacity unit' : 'a unit per mole and per kelvin';
  let prose = blankRe(blankRe(String(text), FRONTMATTER), FOOTER);
  const hits = [];
  for (const span of mathSpans(prose, { allowNewlines: true })) {
    prose = prose.slice(0, span.index) + blankPreservingOffsets(prose.slice(span.index, span.index + span.length)) + prose.slice(span.index + span.length);
    if (span.display) continue;
    for (const m of texAsText(span.tex).matchAll(ENTROPY_UNIT)) hits.push({ index: span.index, message: `inline math \`${span.tex.trim().slice(0, 60)}\` writes the unit "${m[0].trim()}" — the form is ${m[1]}/(mol K): \`\\text{${m[1]}/(mol K)}\` (playbook, Notation: a quotient unit's denominator in parentheses)` });
  }
  for (const m of prose.matchAll(ENTROPY_UNIT)) hits.push({ index: m.index, message: `"${m[0].trim()}" — ${what} is written ${m[1]}/(mol K) (playbook, Notation: a quotient unit's denominator in parentheses, as R's 8.314 J/(mol K))` });
  return hits.sort((a, b) => a.index - b.index);
}

/*
 * 3. The equilibrium symbols keep the case Section 13.2 defines: $K_c$,
 *    $Q_c$, $K_P$, $Q_P$ — never `K_p`, `Q_p`, `K_C`, `Q_C` (16.4's draft
 *    took the source's $Q_C$ and $K_p$). Read in math (`K_p`, `K_{p}`,
 *    `K_\text{p}`) and in plain text ("Kp", "QC"). The footer is not read:
 *    it names the source's symbol where it discloses the change ("the
 *    equilibrium constants the source writes $Q_C$ and $K_p$ written $Q_c$
 *    and $K_P$").
 */
const WRONG_CASE = { p: 'P', C: 'c' };
const MATH_SYMBOL = /(?<![A-Za-z\\])([KQ])_(?:\{\s*(?:\\(?:text|mathrm)\s*\{\s*)?([pC])\s*\}?\s*\}|\\(?:text|mathrm)\s*\{\s*([pC])\s*\}|([pC]))(?![A-Za-z0-9'])/g;
const PLAIN_SYMBOL = /(?<![A-Za-z\\_])([KQ])([pC])(?![A-Za-z0-9₀-₉⁰-⁹⁺⁻(])/g;
export function equilibriumSymbolCase(text) {
  let src = blankRe(blankRe(String(text), FRONTMATTER), FOOTER);
  const hits = [];
  const spans = mathSpans(src, { allowNewlines: true });
  for (const span of spans) {
    for (const m of span.tex.matchAll(MATH_SYMBOL)) {
      const sub = m[2] ?? m[3] ?? m[4];
      hits.push({ index: span.index, message: `\`${m[0]}\` — the book's symbol is $${m[1]}_${WRONG_CASE[sub]}$ (Section 13.2 defines $K_c$, $Q_c$, $K_P$, $Q_P$)` });
    }
  }
  for (const span of spans) src = src.slice(0, span.index) + blankPreservingOffsets(src.slice(span.index, span.index + span.length)) + src.slice(span.index + span.length);
  src = blankRe(src, /\{\{<\s*\w+|\b[a-zA-Z]+="|\]\([^)]*\)/g);
  for (const m of src.matchAll(PLAIN_SYMBOL)) hits.push({ index: m.index, message: `"${m[0]}" — the book's symbol is ${m[1]}${WRONG_CASE[m[2]]} (Section 13.2 defines Kc, Qc, KP, QP)` });
  return hits.sort((a, b) => a.index - b.index);
}

/*
 * 4. A fill-in's key printed on a page its stem links to (16.4: an
 *    appendix's Source note printed an exercise's key). For each `fillin`
 *    whose question holds a Markdown link to another page of the book, that
 *    page's text outside its tables — prose, Source notes, footer — is
 *    searched for the key: its number as the key or its display writes it
 *    (a mantissa, thousands separators dropped), of three or more figures
 *    (a `decimal-places` key at any count), a negative key with either
 *    minus (a positive key never matches a printed negative). Pages are read from disk (`contentRoot`), cached;
 *    a link resolves in the page's own book (December 23, 2026, Physics 1 gate rulings).
 */
const pageCache = new Map();
/** The file a site-root link to a Chemistry page names, or null. */
export const linkedChemistryFile = (target, contentRoot) => linkedBookFile(target, CHEMISTRY, contentRoot);
const sigFigs = (number) => {
  const digits = number.replace(/^[-−+]/, '');
  if (!/^(?:\d+\.?\d*|\.\d+)$/.test(digits)) return null;
  if (digits.includes('.')) return digits.replace('.', '').replace(/^0+/, '').length;
  return digits.replace(/^0+/, '').replace(/0+$/, '').length;
};
/** The spellings of a fill-in's key searched for: `{ number, negative }`. */
export function keyNumbers(params) {
  const answer = String(params.answer ?? '').trim();
  const form = String(params.answerForm ?? '');
  if (!answer || /\bwhole-number\b/.test(form)) return [];
  const declared = /\bsig-figs:(\d+)/.exec(form);
  const mantissa = answer.replace(/\s*\\times\s*10\^\{?[^}]*\}?\s*$/, '').replace(/\{,\}|,(?=\d{3}\b)/g, '');
  const display = String(params.answerDisplay ?? '').replace(/\{,\}|(?<=\d),(?=\d{3}\b)/g, '');
  const first = /[-−]?\d*\.?\d+/.exec(display);
  const out = new Map();
  for (const raw of [mantissa, first?.[0]].filter(Boolean)) {
    const number = raw.replace(/^[-−+]/, '');
    const figures = sigFigs(number);
    if (figures === null) continue;
    if (!number.includes('.') && /^(?:1[5-9]|20)\d\d$/.test(number)) continue;
    if (!/\bdecimal-places:/.test(form) && Math.max(figures, declared && raw === mantissa ? Number(declared[1]) : 0) < 3) continue;
    out.set(number, { number, negative: /^[-−]/.test(raw) });
  }
  return [...out.values()];
}
const outsideTables = (s) => s.replace(/^[ \t]*\|.*$/gm, blankPreservingOffsets);
export function keyOnLinkedPage(text, items, filename = '', { read = (file) => readFileSync(file, 'utf8'), contentRoot } = {}) {
  const book = bookFor(filename);
  const hits = [];
  const self = filename ? path.resolve(root, filename) : null;
  for (const item of items.filter((i) => i.kind === 'fillin')) {
    const question = String(item.params.question ?? '');
    const spellings = keyNumbers(item.params);
    if (!spellings.length) continue;
    for (const link of new Set([...question.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]))) {
      const file = linkedBookFile(link, book, contentRoot ?? bookContentRoot(book));
      if (!file || file === self) continue;
      if (!pageCache.has(file)) pageCache.set(file, outsideTables(read(file)).replace(/(?<=\d),(?=\d{3}\b)/g, '').replace(/\{,\}/g, ''));
      const page = pageCache.get(file);
      for (const { number, negative } of spellings) {
        const escaped = number.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const at = new RegExp(`${negative ? '(?<![\\d.])[-−]' : '(?<![\\d.\\-−])'}${escaped}(?!\\d|\\.\\d)`).exec(page);
        if (!at) continue;
        const line = page.slice(0, at.index).split('\n').length;
        hits.push({ index: item.index, message: `fillin (${question.slice(0, 50)}…): its key ${negative ? '−' : ''}${number} is printed on the page its stem links to, ${path.relative(root, file)}:${line} (outside its tables: ${JSON.stringify(page.slice(Math.max(0, at.index - 40), at.index + number.length + 20).replace(/\s+/g, ' ').trim())}) — the learner follows the link and reads the answer; cut the value from that page's prose or note` });
      }
    }
  }
  return hits;
}

/*
 * A closing sentence names its quantity in words: "Enter the standard free
 * energy change in kilojoules.", never "Enter $\\Delta G^\\circ$ in
 * kilojoules." (playbook "Stems", "**"Enter the … in …" is added only where
 * the source stem leaves the unit open**"). A symbol after its words ("the
 * heat, $q$,"), a unit set as math, and the unitless constant's "Enter the
 * value of $K$." are not read.
 */
export function closingNamesSymbol(text, items) {
  const hits = [];
  for (const item of items) {
    if (item.kind !== 'fillin' && item.kind !== 'textin') continue;
    const symbol = /\bEnter \$[^$]+\$/.exec(String(item.params?.question ?? ''));
    if (symbol) hits.push({ index: item.index, message: `${item.kind} (${String(item.params.question).slice(0, 40)}…): the closing \`${symbol[0]}\` names its quantity by a symbol — a closing names its quantity in words ("Enter the standard free energy change in kilojoules."); only a unitless constant closes "Enter the value of $K$." (playbook "Stems")` });
  }
  return hits;
}

export const CH16_LINTS = Object.freeze({
  'closing-names-symbol': closingNamesSymbol,
  'unlinked-section-in-stem': unlinkedSectionInStem,
  'entropy-unit-form': entropyUnitForm,
  'equilibrium-symbol-case': equilibriumSymbolCase,
  'key-on-linked-page': keyOnLinkedPage,
});

/**
 * Measured December 2, 2026 on the whole book (118 pages under
 * content/physical-sciences/chemistry/). On, silent: unlinked-section-in-stem
 * (0 in stems, 0 plural in the body; the footer's 122 plain names are its
 * form and not read) and equilibrium-symbol-case (0 outside the footer; 16.4's
 * footer names the source's $Q_C$ and $K_p$). entropy-unit-form measured 3
 * (5.1's NIST Source note "112.4 J/mol K", fixed; Appendix D's R row and
 * Appendix G's S° heading, out of scope by ruling; the J/mol K and J/mol·K of
 * 9.5, 10.3, 12.5, and 16.4 all in displays), then on, silent. Measured,
 * awaiting a sweep: key-on-linked-page, 1 false (9.5's balloon key
 * 270 against 270 K in 9.2's Charles's-law figure alt) — it stays measured.
 * closing-names-symbol, December 3, 2026: 2 (16.3's two freezing items,
 * "Enter $\\Delta S_\\text{univ}$ for the freezing …"), fixed, then on.
 */
export const CH16_LINTS_ON = Object.freeze(['unlinked-section-in-stem', 'equilibrium-symbol-case', 'entropy-unit-form', 'closing-names-symbol']);
