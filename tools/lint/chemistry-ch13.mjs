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
import { blankPreservingOffsets, mathSpans, parseFrontmatter, shortcodes } from '../lib/content.mjs';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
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
 */
const APPENDIX_LINK = /\[(Appendix [A-Z])\]\(\/physical-sciences\/chemistry\/appendices\/[^)]*\)/g;
const IMPERATIVE = /^(?:use|look\s+up|look|find|consult|take|get|obtain|check)\b/i;
const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const flatSource = (cnxml) => String(cnxml).replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').toLowerCase();
let bookText;
/** Every module of the Chemistry bundle, flattened (a page not yet in the source map). */
function chemistryBookText() {
  if (bookText !== undefined) return bookText;
  const modules = path.join(repositoryRoot, 'sources/openstax/osbooks-chemistry-bundle/modules');
  bookText = existsSync(modules) ? readdirSync(modules).map((id) => path.join(modules, id, 'index.cnxml')).filter(existsSync).map((file) => flatSource(readFileSync(file, 'utf8'))).join(' \n ') : '';
  return bookText;
}
const sourceText = new Map();
/** Whether the source prints `clause` directly before "Appendix X" (its own link's text). */
function sourcePrintsBefore(clause, appendix, filename) {
  if (!filename || !/\/chemistry\//.test(String(filename))) return false;
  if (!sourceText.has(filename)) {
    let mapped = null;
    try { mapped = mappedCnxml(filename); } catch { mapped = null; }
    sourceText.set(filename, mapped ? flatSource(mapped) : chemistryBookText());
  }
  const words = clause.replace(/\$[^$]*\$/g, ' ').replace(/[*_]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
  return Boolean(words) && sourceText.get(filename).includes(`${words} ${appendix.toLowerCase()}`);
}
export function appendixLinkImperative(text, items, filename = '') {
  const hits = [];
  for (const item of items.filter((entry) => STEM_KINDS.includes(entry.kind))) {
    const q = String(item.params.question ?? '');
    for (const m of q.matchAll(APPENDIX_LINK)) {
      const before = q.slice(0, m.index);
      const start = Math.max(...['(', '.', '?', '!', ';', ':'].map((mark) => before.lastIndexOf(mark))) + 1;
      const clause = before.slice(start).trim();
      if (IMPERATIVE.test(clause) && !sourcePrintsBefore(clause, m[1], filename)) hits.push({ index: item.index, message: `${labelOf(item)}: its stem sends the learner to ${m[1]} with an added imperative ("${clause.slice(0, 40)} [${m[1]}]") — link the source's own words, or add one parenthesis naming the thing: "(The gas constant is in [${m[1]}](…).)" (playbook page-skeleton rule 9)` });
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
 */
// …and "much less" or "much greater" than a number, ≪ ≫ \ll \gg (14.3's
// `$x \ll 0.25$` → `$x$ ≪ 0.25`; measured December 1, 2026: those two on
// the new 14.3 page, no other symbol given a number on the whole of content/).
const RELATIONS = { '=': '=', '<': '<', '>': '>', '\\approx': '≈', '\\le': '≤', '\\leq': '≤', '\\ge': '≥', '\\geq': '≥', '\\ll': '≪', '\\gg': '≫', '≪': '≪', '≫': '≫' };
const SYMBOL_RELATION_NUMBER = /^([^=<>≪≫]*?)\s*(=|<|>|≪|≫|\\approx|\\leq?|\\geq?|\\ll|\\gg)(?![A-Za-z])\s*([+\-−]?\d[\d.]*(?:\{,\}\d{3})*)(\s*\\times\s*10\s*\^\s*(?:\{[^{}]*\}|-?\d))?\s*$/;
/** `{ symbol, relation, number, power, fix }` when `tex` is a symbol given one number, else null; `fix` is the house writing. */
export function symbolGivenNumber(tex) {
  const m = SYMBOL_RELATION_NUMBER.exec(String(tex).trim());
  if (!m) return null;
  const symbol = m[1].trim();
  // A symbol, not arithmetic: no operator outside a sub- or superscript group.
  const bare = symbol.replace(/[_^]\s*(?:\{[^{}]*\}|\\[A-Za-z]+|.)/g, '');
  if (!symbol || !/[A-Za-z]/.test(bare) || /^[\d(+\-−]/.test(symbol) || /[+\-−/,;]|\\(?:t?frac|times|div|cdot|pm|ce|to|rightarrow|approx|leq?|geq?|neq?)(?![A-Za-z])/.test(bare)) return null;
  const number = m[3].replace(/^-/, '−').replace(/\{,\}/g, ',');
  const fix = m[4] ? `$${symbol}$ ${RELATIONS[m[2]]} $${m[3]}${m[4].replace(/^\s*/, ' ')}$` : `$${symbol}$ ${RELATIONS[m[2]]} ${number}`;
  return { symbol, relation: RELATIONS[m[2]], number: m[3], power: m[4] ?? '', fix };
}
/** Every inline span of `text` that `symbolGivenNumber` reads, outside an answer, an `answerDisplay`, or an `accept`: `{ index, length, tex, fix }`. */
export function symbolGivenNumberSpans(text) {
  const src = String(text);
  const spans = [];
  for (const span of mathSpans(src, { maskCode: true })) {
    if (span.display) continue;
    const found = symbolGivenNumber(span.tex);
    if (!found) continue;
    const lineStart = src.lastIndexOf('\n', span.index) + 1;
    const param = /(\w+)="(?:[^"\\]|\\.)*$/.exec(src.slice(lineStart, span.index))?.[1];
    if (param === 'answerDisplay' || param === 'answer' || param === 'accept') continue;
    spans.push({ index: span.index, length: span.length, tex: span.tex, fix: found.fix });
  }
  return spans;
}
export function symbolGivenNumberInMath(text) {
  return symbolGivenNumberSpans(text).map((span) => ({ index: span.index, message: `\`$${span.tex}$\` sets a symbol and its number in one math span — the symbol is math and the relation and the number are prose: \`${span.fix}\` (playbook "Notation"; an expression with a symbol on each side stays all math)` }));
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
 */
const DIRECTION_PAIRS = [['forward', 'reverse'], ['left', 'right'], ['toward the reactants', 'toward the products']];
const DIRECTION_WORD = /^(?:forward|reverse|backward|left|right|(?:to|toward|towards) the (?:left|right|reactants?|products?)|toward (?:reactants|products)|no (?:shift|change|effect)|neither)$/i;
export function directionOptions(text, items) {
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
