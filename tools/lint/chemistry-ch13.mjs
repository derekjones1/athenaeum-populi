/**
 * Chemistry lints the readings of Sections 12.7, 13.1, and 13.2 asked for
 * (November 29, 2026): the consistency reading's findings 2, 3, 6, and 8 and
 * the 12.7 checker's lesson on a repeated sentence. The same shape as
 * chemistry-ch12c.mjs: each is a function of one page's text and its items
 * (`kind`, `params`, `inner`, `index`), returning `[{ index, message }]`.
 * `CH13_LINTS` names each; `CH13_LINTS_ON` lists the ones lints-leaks.mjs
 * runs on a Chemistry page. Finding 6 (a 1000–2099 number with a decimal
 * part is no year) extends the house digit-grouping lint instead
 * (`decimalBand` in lints.mjs).
 */
import { BOOK_PROFILES, bookAppendixUrl, bookProfileOf, subjectOf } from '../lib/books.mjs';
import { blankPreservingOffsets, mathSpans, parseFrontmatter, shortcodes } from '../lib/content.mjs';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ACCENTED_TEX, GREEK_TEX, TEX_GROUP } from './chemistry-ch13b.mjs';
import { mappedCnxml } from './chemistry-ch14c.mjs';

const labelOf = (item) => `${item.kind} (${String(item.params.question ?? '').slice(0, 40)}…)`;
/** `s` with every math span (inline and display) blanked, offsets kept: `\ce{…}` is always inside one. */
const blankMath = (s) => {
  let out = String(s);
  for (const span of mathSpans(out, { allowNewlines: true })) out = out.slice(0, span.index) + blankPreservingOffsets(out.slice(span.index, span.index + span.length)) + out.slice(span.index + span.length);
  return out;
};
const STEM_KINDS = ['fillin', 'textin', 'multiplechoice', 'selfcheck', 'sortbins', 'graphplot'];

/*
 * 1. An appendix link in a stem is in the source's words or one parenthesis
 * (finding 2; playbook page-skeleton rule 9). Measured on the book: the link
 * text is a phrase of the source's sentence ("Using the [periodic
 * table](…)", "1.00 [pound](…)", "Using the data in [Appendix G](…)", "may
 * be found in [Appendix G](…)", "(See [Appendix E](…).)"), or the link is
 * "[Appendix X]" in an added parenthesis "(Standard enthalpies of formation
 * are in [Appendix G](…).)", "(Planck's constant and the speed of light are
 * in [Appendix D](…), the electron volt is in [Appendix C](…), …)". Refused:
 * a link "[Appendix X]" whose clause — from the last "(", ".", "?", "!",
 * ";", or ":" before it — opens with an imperative the item added ("Use the
 * value of $R$ in [Appendix D](…)", "; use the standard enthalpies of
 * formation in [Appendix G](…)", "Look up …"). "See" and "Refer to" are the
 * source's own forms and stay (15.1's "Refer to [Appendix J](…) for
 * solubility products for calcium salts.": refused until December 1, 2026,
 * the page had moved the link off the words the source links); "Using" is a
 * participle, not an imperative.
 * …and an imperative that is the SOURCE's own clause before its own link to
 * that appendix passes (16.3's printed 29, "Use the standard entropy data in
 * <link>Appendix G</link> to determine …"; 16.4's "Use the standard free
 * energy of formation data in Appendix G …"): the clause and "Appendix X"
 * stand together in the pinned CNXML, read through the source map
 * (`mappedCnxml`), or — for a page not yet mapped — in any module of the
 * book's bundle. Read so only with the page's filename; without it, refused.
 * The appendices and the bundle are those of the page's own book (December
 * 23, 2026, Physics 1 gate rulings); Chemistry's where no page is named.
 */
const appendixLink = (book) => new RegExp(`\\[(Appendix [A-Z])\\]\\(${bookAppendixUrl(book)}[^)]*\\)`, 'g');
/** The parenthesis the message shows, in the book's own terms. */
const APPENDIX_EXAMPLE = { chemistry: 'The gas constant', physics: 'The mass of Earth' };
const IMPERATIVE = /^(?:use|look\s+up|look|find|consult|take|get|obtain|check)\b/i;
const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const flatSource = (cnxml) => String(cnxml).replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').toLowerCase();
const bookTexts = new Map();
/** Every module of the book's bundle, flattened (a page not yet in the source map). */
function bundleText(book) {
  if (bookTexts.has(book.bundleDir)) return bookTexts.get(book.bundleDir);
  const modules = path.join(repositoryRoot, book.bundleDir, 'modules');
  const bookText = existsSync(modules) ? readdirSync(modules).map((id) => path.join(modules, id, 'index.cnxml')).filter(existsSync).map((file) => flatSource(readFileSync(file, 'utf8'))).join(' \n ') : '';
  bookTexts.set(book.bundleDir, bookText);
  return bookText;
}
const sourceText = new Map();
/** Whether the source prints `clause` directly before "Appendix X" (its own link's text). */
function sourcePrintsBefore(clause, appendix, filename) {
  const book = bookProfileOf(filename);
  if (!book) return false;
  if (!sourceText.has(filename)) {
    let mapped = null;
    try { mapped = mappedCnxml(filename); } catch { mapped = null; }
    sourceText.set(filename, mapped ? flatSource(mapped) : bundleText(book));
  }
  const words = clause.replace(/\$[^$]*\$/g, ' ').replace(/[*_]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
  return Boolean(words) && sourceText.get(filename).includes(`${words} ${appendix.toLowerCase()}`);
}
export function appendixLinkImperative(text, items, filename = '') {
  const hits = [];
  const book = bookProfileOf(filename) ?? BOOK_PROFILES['physical-sciences/chemistry'];
  const link = appendixLink(book);
  for (const item of items.filter((entry) => STEM_KINDS.includes(entry.kind))) {
    const q = String(item.params.question ?? '');
    for (const m of q.matchAll(link)) {
      const before = q.slice(0, m.index);
      const start = Math.max(...['(', '.', '?', '!', ';', ':'].map((mark) => before.lastIndexOf(mark))) + 1;
      const clause = before.slice(start).trim();
      if (IMPERATIVE.test(clause) && !sourcePrintsBefore(clause, m[1], filename)) hits.push({ index: item.index, message: `${labelOf(item)}: its stem sends the learner to ${m[1]} with an added imperative ("${clause.slice(0, 40)} [${m[1]}]") — link the source's own words, or add one parenthesis naming the thing: "(${APPENDIX_EXAMPLE[book.subject]} is in [${m[1]}](…).)" (playbook page-skeleton rule 9)` });
    }
  }
  return hits;
}

/*
 * 2. A state symbol in a prose stem is italic (finding 3; playbook
 * "Notation", state symbols): a parenthesized g, l, s, or aq directly after
 * a Unicode formula — "NO(g)", "Cl₂(g)", "Mg(OH)₂(s)", "E⁺(g)" — outside
 * math (so outside `\ce{…}`) in the question of a fill-in, multiple choice,
 * or self-check is `NO(*g*)`. A `textin` stem is read by chemistry-ch17.mjs
 * (`uprightStateInTextinStem`: it renders Markdown too), and an alt or longdesc is never read. `uprightStateSymbolsInBody`
 * reads the body prose the same way (items, shortcode tags, the footer, the
 * frontmatter, code, and math blanked).
 */
const UPRIGHT_STATE = /(?<![\p{L}\d*])((?:[A-Z][a-z]?|[₀-₉⁰-⁹⁺⁻]|\((?:[A-Z][a-z]?[₀-₉]*)+\)[₀-₉]*)+)\((g|l|s|aq)\)/gu;
const uprightStates = (s) => [...blankMath(s).matchAll(UPRIGHT_STATE)];
export const stateFix = (m) => `${m[1]}(*${m[2]}*)`;
export function uprightStateSymbolsInStems(text, items) {
  const hits = [];
  for (const item of items.filter((entry) => ['fillin', 'multiplechoice', 'selfcheck'].includes(entry.kind))) {
    const found = uprightStates(item.params.question ?? '');
    if (found.length) hits.push({ index: item.index, message: `${labelOf(item)}: its stem sets the state symbol${found.length > 1 ? 's' : ''} of ${found.map((m) => m[0]).join(', ')} upright — a state symbol in prose is italic, ${stateFix(found[0])} (playbook "Notation")` });
  }
  return hits;
}
const bodyProse = (text) => {
  let out = String(text).replace(/^---\n[\s\S]*?\n---\n/, blankPreservingOffsets);
  for (const kind of STEM_KINDS) for (const sc of shortcodes(out, kind)) out = out.slice(0, sc.index) + blankPreservingOffsets(out.slice(sc.index, sc.end)) + out.slice(sc.end);
  return blankMath(out.replace(/\{\{<[\s\S]*?>\}\}/g, blankPreservingOffsets).replace(/`[^`\n]*`/g, blankPreservingOffsets).replace(/<small>[\s\S]*?<\/small>/g, blankPreservingOffsets));
};
export function uprightStateSymbolsInBody(text) {
  return [...bodyProse(text).matchAll(UPRIGHT_STATE)]
    .map((m) => ({ index: m.index, message: `"${m[0]}" sets its state symbol upright in prose — write ${stateFix(m)} (playbook "Notation": italic in prose, upright inside \\ce{…})` }));
}

/*
 * 4. A front-matter `description` is plain text (finding 8): it is read in
 * search results and link previews, so no `_`, `$`, or `\` — "Kc and KP",
 * not "K_c and K_P".
 */
export function markupInDescription(text) {
  const description = parseFrontmatter(String(text)).attributes.description;
  if (description == null) return [];
  const marks = [...new Set(String(description).match(/[_$\\]/g) ?? [])];
  if (!marks.length) return [];
  const at = String(text).search(/^description:/m);
  return [{ index: Math.max(0, at), message: `the front-matter description carries ${marks.map((mark) => `"${mark}"`).join(', ')} — a description is plain text (search, link previews): write "Kc" or the quantity's name, never math or an underscore` }];
}

/*
 * 5. No sentence of an item's question is repeated back to back (the 12.7
 * checker's lesson): repeating a stem whole and adding a closing that names
 * the ask doubles the stem's last sentence when that sentence is the ask.
 * Sentences end at ".", "?", or "!" and a space; compared after trimming.
 */
export function repeatedSentenceInStem(text, items) {
  const hits = [];
  for (const item of items.filter((entry) => STEM_KINDS.includes(entry.kind))) {
    const sentences = String(item.params.question ?? '').split(/(?<=[.?!])\s+/).map((s) => s.trim()).filter(Boolean);
    for (let i = 1; i < sentences.length; i += 1) {
      if (sentences[i] === sentences[i - 1]) hits.push({ index: item.index, message: `${labelOf(item)}: its stem says "${sentences[i].slice(0, 60)}" twice in a row — the closing repeats the source's ask; drop one` });
    }
  }
  return hits;
}

/*
 * 6. A symbol given a number is the symbol in math and the relation and the
 * number in prose (Derek, November 29, 2026, settling "For Derek" item 1 of
 * the 12.7–13.2 run; playbook "Notation"): `$K_c$ = 17`, `$n$ = 3`,
 * `$\Delta H$ < 0`, never `$K_c = 17$`. A power of ten is its own span,
 * `$K_P$ = $4.50 \times 10^{-5}$`. Read: an inline span that is one symbol,
 * one of = < > ≈ ≤ ≥, and one number. Not read: display math; an `answer`,
 * `answerDisplay`, or `accept`; a left side that is arithmetic (`2l + 1 = 5`,
 * `1660/4 = 415`); a right side that is a list, a fraction, or a symbol
 * (`n = 1, 2, 3`, `Q_c = K_c`) — those are expressions and stay all math.
 *
 * On a Physics page (`physicsSymbolGivenNumber`; December 23, 2026, Physics
 * 1 gate rulings) the number may carry its unit, `$v = 4.0\ \text{m/s}$` →
 * `$v$ = 4.0 m/s`, `$\theta = 30^\circ$` → `$\theta$ = 30°`, and the left
 * side is one symbol by its own grammar: a letter, a Greek letter, or a
 * vector, with its subscript, an optional Δ, an argument (`v(0)`), or bars
 * about it. Anything else on the left is an equation and stays all math —
 * `\sum F_x = 0`, `\int F\,dx = 5\ \text{J}`, `\sin\theta = 0.5` — as far
 * as this lint reads: a product of letters against a number and its unit,
 * `mg = 98\ \text{N}`, passes here and is refused by `symbolValueUnit` and
 * `stemValueUnit`, so a page writes `$mg$ = 98 N` — and so does a bare zero, which states a condition
 * (`$t = 0$`, `$\vec{\mathbf{F}}_{\text{net}} = 0$`, `$v > 0$`). A condition on
 * any other number is written as a value is, `$x$ < 1`, and so is a pair,
 * `$x = \pm 6\ \text{cm}$` → `$x$ = ±6 cm`; a range with two ends,
 * `$0 \le x \le 4.88$`, stays math (the consistency reading of Chapter 8,
 * December 27, 2026). Alone in a
 * table's cell a zero is a datum like the cells beside it, so the one rule
 * holds a whole column: `| $t_0$ = 0 |` over `| $t_1$ = 9 |` (3.1's table).
 */
// …and "much less" or "much greater" than a number, ≪ ≫ \ll \gg (14.3's
// `$x \ll 0.25$` → `$x$ ≪ 0.25`; measured December 1, 2026: those two on
// the new 14.3 page, no other symbol given a number on the whole of content/).
const RELATIONS = { '=': '=', '<': '<', '>': '>', '\\approx': '≈', '\\le': '≤', '\\leq': '≤', '\\ge': '≥', '\\geq': '≥', '\\ll': '≪', '\\gg': '≫', '≪': '≪', '≫': '≫' };
const SYMBOL_RELATION_NUMBER = /^([^=<>≪≫]*?)\s*(=|<|>|≪|≫|\\approx|\\leq?|\\geq?|\\ll|\\gg)(?![A-Za-z])\s*((?:[+\-−±]|\\pm(?![A-Za-z]))?\s*\d[\d.]*(?:\{,\}\d{3})*)(\s*\\times\s*10\s*\^\s*(?:\{[^{}]*\}|-?\d))?\s*$/;
/** The number of a match as prose prints it: `\pm 6` → "±6", `-3` → "−3", `1{,}200` → "1,200". */
const numberInProse = (number) => number.replace(/^\\pm\s*|^±\s*/, '±').replace(/^-\s*/, '−').replace(/^([+−])\s+/, '$1').replace(/\{,\}/g, ',');
/** `{ symbol, relation, number, power, fix }` when `tex` is a symbol given one number, else null; `fix` is the house writing. */
export function symbolGivenNumber(tex) {
  const m = SYMBOL_RELATION_NUMBER.exec(String(tex).trim());
  if (!m) return null;
  const symbol = m[1].trim();
  // A symbol, not arithmetic: no operator outside a sub- or superscript group.
  const bare = symbol.replace(/[_^]\s*(?:\{[^{}]*\}|\\[A-Za-z]+|.)/g, '');
  if (!symbol || !/[A-Za-z]/.test(bare) || /^[\d(+\-−]/.test(symbol) || /[+\-−/,;]|\\(?:t?frac|times|div|cdot|pm|ce|to|rightarrow|approx|leq?|geq?|neq?)(?![A-Za-z])/.test(bare)) return null;
  const number = numberInProse(m[3]);
  const fix = m[4] ? `$${symbol}$ ${RELATIONS[m[2]]} $${m[3]}${m[4].replace(/^\s*/, ' ')}$` : `$${symbol}$ ${RELATIONS[m[2]]} ${number}`;
  return { symbol, relation: RELATIONS[m[2]], number: m[3], power: m[4] ?? '', fix };
}
const SCRIPT = `\\s*[_^]\\s*(?:${TEX_GROUP}|\\\\(?:text|mathrm)${TEX_GROUP}|\\\\[A-Za-z]+|[A-Za-z0-9*])`;
const ONE_SYMBOL = `(?:\\\\Delta(?![A-Za-z])\\s*)?(?:[A-Za-z]|\\\\ell(?![A-Za-z])|${GREEK_TEX}|${ACCENTED_TEX}|\\\\(?:text|mathrm)${TEX_GROUP})'*(?:${SCRIPT})*'*`;
const PHYSICS_SYMBOL = new RegExp(`^(?:${ONE_SYMBOL}(?:\\([^()]*\\))?|(?:\\\\left)?\\|${ONE_SYMBOL}(?:\\\\right)?\\|)$`);
const PHYSICS_RELATION_NUMBER = new RegExp(`${SYMBOL_RELATION_NUMBER.source.replace(/\\s\*\$$/, '')}(.*)$`);
const SUPERSCRIPTS = { '-': '⁻', '−': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
/** Words set in `\text` after a number that are the sentence's, not a unit. */
const NO_UNIT = /^(?:and|or|if|when|where|for|at|as|so|to|is|in|on|then|but|with|from)$/i;
/**
 * The TeX after a number as the unit prose prints: `\ \text{m/s}^2` →
 * " m/s²", `\ \text{N}\cdot\text{m}` → " N·m", `^\circ` → "°". '' where
 * nothing follows, null where what follows is no unit.
 */
export function unitInProse(tail) {
  let rest = String(tail).trim();
  if (!rest) return '';
  let unit = '';
  while (rest) {
    const m = /^(?:\\[ ,;:!]|\\(?:quad|thinspace)(?![A-Za-z])|[~\s]|\{\})+/.exec(rest);
    if (m) { rest = rest.slice(m[0].length); continue; }
    const word = /^\\(?:text|mathrm|textrm)\{([^{}]*)\}/.exec(rest);
    const degree = /^(?:\^\s*(?:\\circ(?![A-Za-z])|\{\s*\\circ\s*\})|\\degree(?![A-Za-z])|°)/.exec(rest);
    const power = /^\^\s*(?:\{([-−]?\d+)\}|(\d))/.exec(rest);
    const mark = /^(?:\\cdot(?![A-Za-z])|[·⋅/%]|\\%|\\mu(?![A-Za-z])|\\Omega(?![A-Za-z]))/.exec(rest);
    if (word) {
      const text = word[1].replace(/~/g, ' ').trim();
      if (!text || /\s/.test(text) || !/^[\p{L}°%/·⋅()²³⁻¹\d^-]+$/u.test(text) || NO_UNIT.test(text)) return null;
      unit += text.replace(/⋅/g, '·').replace(/\^(-?\d+)/g, (_, digits) => [...digits].map((d) => SUPERSCRIPTS[d]).join(''));
    } else if (degree) unit += '°';
    else if (power && unit) unit += [...(power[1] ?? power[2])].map((d) => SUPERSCRIPTS[d]).join('');
    else if (mark) unit += { '\\cdot': '·', '⋅': '·', '\\%': '%', '\\mu': 'µ', '\\Omega': 'Ω' }[mark[0]] ?? mark[0];
    else return null;
    rest = rest.slice((word ?? degree ?? power ?? mark)[0].length);
  }
  if (!/[\p{L}°%]/u.test(unit)) return null;
  return /^(?:°(?!C|F)|%)/.test(unit) ? unit : ` ${unit}`;
}
/** `symbolGivenNumber` as a Physics page reads it: the number with an optional unit, the left side one symbol. */
export function physicsSymbolGivenNumber(tex, { datum = false } = {}) {
  const m = PHYSICS_RELATION_NUMBER.exec(String(tex).trim());
  if (!m) return null;
  const symbol = m[1].trim();
  const unit = unitInProse(m[5]);
  if (unit === null || !PHYSICS_SYMBOL.test(symbol)) return null;
  if (!datum && !unit && !m[4] && /^[+\-−]?0(?:\.0*)?$/.test(m[3])) return null;
  const number = numberInProse(m[3]);
  const fix = m[4] ? `$${symbol}$ ${RELATIONS[m[2]]} $${m[3]}${m[4].replace(/^\s*/, ' ')}$${unit}` : `$${symbol}$ ${RELATIONS[m[2]]} ${number}${unit}`;
  return { symbol, relation: RELATIONS[m[2]], number: m[3], power: m[4] ?? '', unit: unit.trim(), fix };
}
/** Every inline span of `text` that `symbolGivenNumber` reads, outside an answer, an `answerDisplay`, or an `accept`: `{ index, length, tex, fix }`. */
export function symbolGivenNumberSpans(text, filename = '') {
  const read = subjectOf(filename) === 'physics' ? physicsSymbolGivenNumber : symbolGivenNumber;
  const src = String(text);
  const spans = [];
  for (const span of mathSpans(src, { maskCode: true })) {
    if (span.display) continue;
    const lineAt = src.lastIndexOf('\n', span.index) + 1;
    const datum = /^[ \t]*\|/.test(src.slice(lineAt, span.index)) && /\|\s*$/.test(src.slice(lineAt, span.index)) && /^\s*\|/.test(src.slice(span.index + span.length));
    const found = read(span.tex, { datum });
    if (!found) continue;
    const lineStart = src.lastIndexOf('\n', span.index) + 1;
    const param = /(\w+)="(?:[^"\\]|\\.)*$/.exec(src.slice(lineStart, span.index))?.[1];
    if (param === 'answerDisplay' || param === 'answer' || param === 'accept') continue;
    // An angle in a question string or a hint keeps its degree in math, since
    // the plain sign is refused there (lints.mjs, `UNICODE_MATH`): of the two
    // rules, this one told the author of 5.6's bird to write what the other
    // refused (Physics 1, December 27, 2026).
    // So are the plain ≤ and ≥: there each is a math span of its own,
    // `$x$ $\ge$ 4.88 m` (the consistency reading of Chapter 8).
    const inItem = ['question', 'hint'].includes(param);
    const relation = inItem ? { '≤': '$\\le$', '≥': '$\\ge$' }[found.relation] ?? found.relation : found.relation;
    const fix = found.unit === '°' && inItem
      ? `$${found.symbol}$ ${relation} $${found.number.replace(/−/g, '-')}^\\circ$` : found.fix.replace(`$ ${found.relation} `, () => `$ ${relation} `);
    spans.push({ index: span.index, length: span.length, tex: span.tex, fix });
  }
  return spans;
}
/**
 * A symbol given an angle whose degree is math, in running text of a Physics
 * page: `$\theta$ = $5^\circ$` → `$\theta$ = 5°` (physics.md, "Decided", 2;
 * "Stems, closings, and displays"). A parameter of an item is not running
 * text and keeps the math. `{ index, written, fix }`.
 */
export function angleSetAsMath(text, filename = '') {
  if (subjectOf(filename) !== 'physics') return [];
  const src = String(text);
  return [...src.matchAll(/(?<![\\$])\$([^$\n]+)\$ ([=<>≈≤≥]) \$([-−]?\d[\d.]*)\s*\^\s*(?:\\circ|\{\s*\\circ\s*\})\$(?!\$)/g)]
    .filter((match) => PHYSICS_SYMBOL.test(match[1].trim()) && !/\w+="(?:[^"\\]|\\.)*$/.test(src.slice(src.lastIndexOf('\n', match.index) + 1, match.index)))
    .map((match) => ({ index: match.index, written: match[0], fix: `$${match[1]}$ ${match[2]} ${match[3].replace(/^-/, '−')}°` }));
}
export function symbolGivenNumberInMath(text, items, filename = '') {
  const angles = angleSetAsMath(text, filename).map((hit) => ({ index: hit.index, message: `\`${hit.written}\` sets an angle's degree as math in running text — body prose keeps the plain sign: \`${hit.fix}\` (a question string keeps the math)` }));
  const stays = subjectOf(filename) === 'physics'
    ? 'a condition on a number is written so too; a bare zero, `$t = 0$`, a range with two ends, and an expression with a symbol on each side stay all math'
    : 'an expression with a symbol on each side stays all math';
  return [...angles, ...symbolGivenNumberSpans(text, filename).map((span) => ({ index: span.index, message: `\`$${span.tex}$\` sets a symbol and its number in one math span — the symbol is math and the relation and the number are prose: \`${span.fix}\` (playbook "Notation"; ${stays})` }))];
}

/*
 * 7. A "which direction" choice offers the key's word and its opposite
 * (playbook "Shape rows", the `direction` row; "For Derek" item 2 of the
 * same run): forward, reverse; left, right; toward the reactants, toward
 * the products — each pair in that order whichever is the key, and a third
 * option only "no shift". Read: a `multiplechoice` every option of which is
 * a direction word (so "left" beside "top" in a figure question is not
 * read). Refused: a pair out of order, words of two pairs mixed, another
 * spelling ("to the left", "backward", "no change").
 *
 * Those pairs are the shifts of an equilibrium. On a Physics page (December
 * 23, 2026, Physics 1 gate rulings) the options are the closed set the stem
 * names, in the stem's order — "to the left or to the right?" → to the left,
 * to the right — with "neither" or "no change" allowed last, named or not.
 * The words read are left, right, up, down, clockwise, counterclockwise,
 * forward, backward, and reverse, in either writing ("left", "to the left",
 * "upward").
 */
const DIRECTION_PAIRS = [['forward', 'reverse'], ['left', 'right'], ['toward the reactants', 'toward the products']];
const DIRECTION_WORD = /^(?:forward|reverse|backward|left|right|(?:to|toward|towards) the (?:left|right|reactants?|products?)|toward (?:reactants|products)|no (?:shift|change|effect)|neither)$/i;
const PHYSICS_DIRECTION = /(?<![\p{L}-])(?:(?:to|toward|towards)\s+the\s+)?(left|right|up|down|clockwise|counterclockwise|counter-clockwise|anticlockwise|forward|backward|reverse)(?:wards?|(?<=ward)s)?(?![\p{L}-])/giu;
const PHYSICS_NEUTRAL = /^(?:neither|no change)$/i;
const directionName = (word) => word.toLowerCase().replace(/^(?:counter-|anti)clockwise$/, 'counterclockwise');
/** The direction an option names whole, or null: "to the left" → "left". */
const optionDirection = (option) => {
  const m = [...option.matchAll(PHYSICS_DIRECTION)][0];
  return m && m[0] === option ? directionName(m[1]) : null;
};
/**
 * The sets of directions a stem offers, each in the stem's order: directions
 * of one sentence joined by "or" or by commas ("up, down, or to the left").
 * "The block moves to the right" offers nothing.
 */
export function namedDirections(question) {
  const stem = String(question ?? '');
  const runs = [];
  let end = 0;
  for (const m of stem.matchAll(PHYSICS_DIRECTION)) {
    const gap = stem.slice(end, m.index);
    if (runs.length && !/[.?!;]/.test(gap) && (/\bor\b/i.test(gap) || /^\s*,\s*$/.test(gap))) runs.at(-1).push(directionName(m[1]));
    else runs.push([directionName(m[1])]);
    end = m.index + m[0].length;
  }
  return runs.filter((run) => run.length > 1);
}
function physicsDirectionOptions(items) {
  const hits = [];
  for (const item of items.filter((entry) => entry.kind === 'multiplechoice')) {
    const options = String(item.inner ?? '').split('\n').map((line) => line.trim()).filter(Boolean);
    const directions = options.map(optionDirection);
    if (directions.filter(Boolean).length < 2 || !options.every((option, i) => directions[i] || PHYSICS_NEUTRAL.test(option))) continue;
    const offered = PHYSICS_NEUTRAL.test(options.at(-1)) ? directions.slice(0, -1) : directions;
    if (namedDirections(item.params.question).some((run) => run.join() === offered.join())) continue;
    hits.push({ index: item.index, message: `${labelOf(item)}: its options are ${options.map((option) => `"${option}"`).join(', ')} — a direction choice offers the closed set its stem names, in the stem's order ("Is it to the left or to the right?": to the left, to the right); "neither" or "no change" only last` });
  }
  return hits;
}
export function directionOptions(text, items, filename = '') {
  if (subjectOf(filename) === 'physics') return physicsDirectionOptions(items);
  const hits = [];
  for (const item of items.filter((entry) => entry.kind === 'multiplechoice')) {
    const options = String(item.inner ?? '').split('\n').map((line) => line.trim()).filter(Boolean);
    if (options.length < 2 || !options.every((option) => DIRECTION_WORD.test(option))) continue;
    const pair = DIRECTION_PAIRS.find(([first, second]) => options[0] === first && options[1] === second);
    if (pair && (options.length === 2 || (options.length === 3 && options[2] === 'no shift'))) continue;
    hits.push({ index: item.index, message: `${labelOf(item)}: its options are ${options.map((option) => `"${option}"`).join(', ')} — a direction choice offers the key's word and its opposite, in this order: ${DIRECTION_PAIRS.map((entry) => entry.join(', ')).join('; ')}; a third option only "no shift" (playbook "Shape rows", the \`direction\` row)` });
  }
  return hits;
}

export const CH13_LINTS = Object.freeze({
  'appendix-link-imperative': appendixLinkImperative,
  'upright-state-symbols-in-stems': uprightStateSymbolsInStems,
  'upright-state-symbols-in-body': uprightStateSymbolsInBody,
  'markup-in-description': markupInDescription,
  'repeated-sentence-in-stem': repeatedSentenceInStem,
  'symbol-given-number-in-math': symbolGivenNumberInMath,
  'direction-options': directionOptions,
});

/**
 * The lints lints-leaks.mjs runs on a Chemistry page. Measured November 29,
 * 2026 on the whole book, every hit a true violation, swept the same day
 * after the 12.7–13.2 blind solve: appendix-link-imperative 1 (9.5),
 * upright-state-symbols-in-stems 5 items (4.2 four self-checks, 6.5 one
 * multiple choice), upright-state-symbols-in-body 5 (Appendix G's table);
 * the other two silent. The last two went on the same evening, at Derek's
 * word on the run's open items: symbol-given-number-in-math 121 spans in 17
 * pages (90 of them chapter 6's quantum numbers), swept; direction-options
 * silent, 13.2's ten choices already in the three pairs.
 */
export const CH13_LINTS_ON = Object.freeze(['appendix-link-imperative', 'upright-state-symbols-in-stems', 'upright-state-symbols-in-body', 'markup-in-description', 'repeated-sentence-in-stem', 'symbol-given-number-in-math', 'direction-options']);
