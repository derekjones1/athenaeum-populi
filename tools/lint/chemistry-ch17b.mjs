/**
 * The lints the readings of Chemistry 2e 17.5–17.7 asked for (December 4,
 * 2026), each `(text, items, filename) → [{ index, message }]`;
 * `CH17B_LINTS` names each, and `CH17B_LINTS_ON` the ones lints-leaks.mjs
 * runs on a Chemistry page. A lint is on only where the whole book was
 * measured clean; the counts are recorded below `CH17B_LINTS_ON`.
 */

import { readFileSync } from 'node:fs';
import { subjectOf } from '../lib/books.mjs';
import { pageBody } from './chemistry-ch17.mjs';

/*
 * 1. The atomic-mass Source note sits directly under `## Practice`
 *    (playbook "Numeric keys": "It sits directly under `## Practice`, before
 *    the first objective heading — or directly after the item, when the
 *    page's only such key is a Check Your Learning in the body (4.5)"). The
 *    source-keys gate checks that the note is there, not where; 17.7 printed
 *    it after an exercise. Read: the note's paragraph after `## Practice`
 *    has the heading as the line before it (blank lines aside); before
 *    `## Practice`, an item's closing `>}}`.
 */
const DATA_NOTE = /^\*Source note:\* the source[’']s answer key for some exercises of this section was worked from atomic masses/gm;
export function atomicMassNotePlacement(text) {
  const raw = String(text);
  const practice = raw.search(/^##[ \t]+Practice\b/m);
  const hits = [];
  for (const match of raw.matchAll(DATA_NOTE)) {
    const before = raw.slice(0, match.index).trimEnd();
    const previous = before.slice(before.lastIndexOf('\n') + 1);
    const inPractice = practice !== -1 && match.index > practice;
    if (inPractice ? /^##[ \t]+Practice\b/.test(previous) : /^\s*(?:\{\{<\s*\/\w+\s*)?>\}\}\s*$|\{\{<\s*\/\w+\s*>\}\}\s*$/.test(previous)) continue;
    hits.push({ index: match.index, message: `the atomic-mass Source note ("the source’s answer key for some exercises of this section was worked from atomic masses …") ${inPractice ? `follows "${previous.slice(0, 50)}"` : 'stands in the body after no item'} — it sits directly under \`## Practice\`, before the first objective heading, or directly after the item when the page's only such key is a Check Your Learning in the body (playbook "Numeric keys"; 17.7 printed it after an exercise)` });
  }
  return hits;
}

/*
 * 2. An array row that ends in a subscript directly before `\hline`: the
 *    rule is drawn at the row's depth, through the subscript (17.7's
 *    electrolysis array, the rendered reading of December 4, 2026). 17.4's
 *    arrays give the row depth with a spaced break, `\\[6pt] \hline
 *    \rule{0pt}{3ex}…`, and that form is accepted. Read: every
 *    `\begin{array}…\end{array}` (any book); each `\hline` after a plain
 *    `\\` (or directly after a row) whose row has a cell ending in a
 *    subscript — `_x`, `_{…}`, `_\text{…}`, a Unicode subscript digit, or a
 *    `\ce{…}` that ends in a count (`H2`) — with no `\strut`, `\mathstrut`,
 *    `\vphantom`, or `\rule` in the row, is a hit.
 */
const ARRAY = /\\begin\{array\}(?:\{[^{}]*\})?([\s\S]*?)\\end\{array\}/g;
const ENDS_IN_SUBSCRIPT = /(?:_\s*(?:[A-Za-z0-9]|\{[^{}]*\}|\\(?:text|mathrm|mathit)\s*\{[^{}]*\})|[₀-₉]|\\ce\s*\{[^{}]*[A-Za-z)\]]\d+\})\s*$/;
const DEPTH = /\\(?:strut|mathstrut|vphantom|rule)\b/;
export function arraySubscriptBeforeHline(text) {
  const hits = [];
  for (const array of String(text).matchAll(ARRAY)) {
    const body = array[1];
    const offset = array.index + array[0].indexOf(body);
    for (const rule of body.matchAll(/\\hline\b/g)) {
      const before = body.slice(0, rule.index).trimEnd();
      if (/\\\\\s*\[[^\]]*\]$/.test(before)) continue; // a spaced break: `\\[6pt]`
      const row = before.replace(/\\\\$/, '').trimEnd();
      const start = Math.max(row.lastIndexOf('\\\\'), row.lastIndexOf('\\hline'));
      const cells = row.slice(start === -1 ? 0 : start + (row.startsWith('\\\\', start) ? 2 : 6)).replace(/^\s*\[[^\]]*\]/, '');
      if (!cells.trim() || DEPTH.test(cells)) continue;
      const last = cells.split(/(?<!\\)&/).find((cell) => ENDS_IN_SUBSCRIPT.test(cell.trimEnd()));
      if (last === undefined) continue;
      hits.push({ index: offset + rule.index, message: `an array row ending in a subscript (“${last.trim().slice(-40)}”) stands directly before \`\\hline\`, and the rule is drawn through the subscript — give the row depth as 17.4's arrays do: \`\\\\[6pt] \\hline \\rule{0pt}{3ex}…\`` });
    }
  }
  return hits;
}

/*
 * 3. A footer that prints a multiple-choice key (the 17.5–17.7 readings: a
 *    footer named the keys of two multiple-choice items and passed, since
 *    chemistry-ch17.mjs's footer-quotes-textin-key reads `textin` keys
 *    only). Read as that lint reads a textin: a key that is an option's own
 *    words of three or more words, or of one or two words one of which has
 *    six or more letters ("nonspontaneous", "paramagnetic"; "yes", "no",
 *    "acidic or basic" options are not read — a common word the footer
 *    needs); printed whole (case and the curly apostrophe folded) inside a
 *    footer quotation, or in a footer clause (between semicolons) that
 *    names a single multiple-choice item ("a multiple-choice item", "one
 *    yes-or-no multiple-choice item", "the added choice"; a count of
 *    "4 multiple-choice items" names a group). A key the item's own stem
 *    prints ("Is the reaction spontaneous or nonspontaneous?") is the
 *    stem's words, and a footer that quotes the stem is not keying it; it
 *    is not read. A quotation or clause that also prints
 *    every other option of the item describes it ("a spontaneous-or-
 *    nonspontaneous multiple-choice item") and is not a hit; so does one
 *    that prints the key as one of the whole option list of another
 *    multiple choice of the page (2.1: "a three-option multiple-choice item
 *    in the stem's own order (the law of definite proportions, the law of
 *    multiple proportions, or neither)" names the options of the compounds
 *    X and Y item, and keys no other). Once per item
 *    and stretch.
 */
const fold = (text) => String(text).toLowerCase().replace(/<[^>]+>/g, ' ').replace(/[’‘]/g, "'").replace(/[*_]/g, '').replace(/\s+/g, ' ').trim();
const holds = (stretch, spelling) => new RegExp(`(?<![\\p{L}\\p{N}])${spelling.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\p{N}])`, 'u').test(stretch);
const CHOICE_NAMED = /\b(?:a|one|the|each|added|filler)\s+(?:[\w-]+\s+){0,2}?(?:multiple-choice item|choice)\b(?!s)/i;
const readableKey = (key) => {
  const words = key.match(/\p{L}+/gu) ?? [];
  return /^[\p{L}\p{N}' ()-]+$/u.test(key) && (words.length >= 3 || words.some((word) => word.length >= 6));
};
export function footerPrintsChoiceKey(text, items) {
  const hits = [];
  const optionLists = items.filter((item) => item.kind === 'multiplechoice').map((item) => String(item.inner ?? '').split('\n').map(fold).filter(Boolean)).filter((options) => options.length >= 2);
  const choices = items.filter((item) => item.kind === 'multiplechoice' && item.params.answer).map((item) => {
    const key = fold(item.params.answer);
    const others = String(item.inner ?? '').split('\n').map(fold).filter((option) => option && option !== key);
    return { item, key, others };
  }).filter((choice) => readableKey(choice.key) && !holds(fold(choice.item.params.question ?? ''), choice.key));
  // The key printed as one of the whole option list of a multiple choice of
  // the page — this item's or another's — describes that item's options.
  const listsOptions = (stretch, key) => optionLists.some((options) => options.includes(key) && options.every((option) => holds(stretch, option)));
  for (const footer of String(text).matchAll(/<small>[\s\S]*?<\/small>/g)) {
    const stretches = [...footer[0].matchAll(/“([^”]*)”|"([^"]*)"/g)].map((quote) => ({ text: fold(quote[1] ?? quote[2]), index: footer.index + quote.index, quoted: true }));
    let at = 0;
    for (const clause of footer[0].split(';')) {
      if (CHOICE_NAMED.test(clause)) stretches.push({ text: fold(clause.replace(/“[^”]*”|"[^"]*"/g, ' ')), index: footer.index + at, quoted: false });
      at += clause.length + 1;
    }
    for (const stretch of stretches) {
      for (const { item, key, others } of choices) {
        if (!holds(stretch.text, key) || (others.length && others.every((option) => holds(stretch.text, option))) || listsOptions(stretch.text, key)) continue;
        hits.push({ index: stretch.index, message: `the footer ${stretch.quoted ? `quotes “${stretch.text.slice(0, 60)}”` : `clause “${stretch.text.slice(0, 60)}…” names a multiple-choice item and`} prints ${JSON.stringify(key)}, the key of the multiple-choice (${String(item.params.question ?? '').slice(0, 40)}…) — name the item by what it asks or where it is, never by its key` });
      }
    }
  }
  return hits;
}

/*
 * 4. A list-members yes/no family whose key the body prints is disclosed in
 *    ONE footer clause (playbook "The footer": "A body table, figure, or
 *    worked example that prints the key of an item the page cannot move …
 *    is disclosed in ONE clause"; linted for rate laws only until 17.6,
 *    whose five sacrificial-anode items had their keys in a body sentence,
 *    a Key term, and a figure, and no clause). Read: a family is three or
 *    more yes/no multiple choices whose stems differ in one word, the
 *    member; its key is the set of members keyed yes. The body (before
 *    `## Practice`, items and footer blanked; Key terms included) prints
 *    the key where one sentence names every yes-member — its formula, in
 *    prose or `\ce{…}`, or the element's name from Appendix A — and no
 *    no-member. A family of one yes-member is not read (one name in a
 *    sentence is not a key), nor a figure (its drawing is not text). The
 *    disclosure: a footer clause that says the body "prints the key(s) of"
 *    multiple-choice items. The element names are read on a Chemistry page
 *    only (December 23, 2026, Physics 1 gate rulings: "N" and "W" on a
 *    Physics page are the newton and the watt, not nitrogen and tungsten).
 */
const SUB = '₀₁₂₃₄₅₆₇₈₉';
const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '+': '⁺', '-': '⁻' };
const ceAsProse = (tex) => tex.replace(/\$\s*\\ce\{([^{}]*)\}\s*\$|\\ce\{([^{}]*)\}/g, (match, a, b) => (a ?? b)
  .replace(/\^\{?(\d*[+-])\}?/g, (m, charge) => [...charge].map((c) => SUP[c]).join(''))
  .replace(/([A-Za-z)\]])(\d+)/g, (m, before, digits) => before + [...digits].map((d) => SUB[d]).join('')));
const APPENDIX_A = 'content/physical-sciences/chemistry/appendices/a-the-periodic-table.md';
let elementNames = null;
function namesOfElements() {
  if (elementNames) return elementNames;
  elementNames = new Map();
  try {
    const text = readFileSync(new URL(`../../${APPENDIX_A}`, import.meta.url), 'utf8');
    for (const row of text.matchAll(/^\|\s*\d+\s*\|\s*([A-Z][a-z]?)\s*\|\s*([a-z]+)\s*\|/gm)) elementNames.set(row[1], row[2]);
  } catch { /* no appendix: formulas only */ }
  return elementNames;
}
const yesNo = (item) => {
  const options = String(item.inner ?? '').split('\n').map((line) => line.trim().toLowerCase()).filter(Boolean);
  return item.kind === 'multiplechoice' && options.length === 2 && options.includes('yes') && options.includes('no');
};
export function listMembersKeyInBody(text, items, filename = '') {
  const raw = String(text);
  const families = new Map();
  for (const item of items.filter(yesNo)) {
    const words = String(item.params.question ?? '').trim().split(/\s+/);
    words.forEach((word, at) => {
      const key = `${words.length}\u0000${words.map((w, i) => (i === at ? '§' : w)).join(' ')}`;
      if (!families.has(key)) families.set(key, []);
      families.get(key).push({ item, member: word.replace(/[.,:;?]+$/, ''), yes: String(item.params.answer).trim().toLowerCase() === 'yes' });
    });
  }
  const footer = (raw.match(/<small>[\s\S]*?<\/small>/g) ?? []).join(' ');
  const disclosed = /\bprints? the keys? of\b[^;]*\bmultiple-choice\b/i.test(footer);
  const body = ceAsProse(pageBody(raw));
  const sentences = [...body.matchAll(/[^.?!\n]+(?:[.?!]+|\n|$)/g)];
  const names = filename && subjectOf(filename) !== 'chemistry' ? new Map() : namesOfElements();
  const named = (sentence, member) => {
    const formula = new RegExp(`(?<![\\p{L}\\p{N}₀-₉⁰-⁹⁺⁻])${member.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\p{N}₀-₉⁰-⁹⁺⁻])`, 'u');
    return formula.test(sentence) || (names.has(member) && new RegExp(`\\b${names.get(member)}\\b`, 'i').test(sentence));
  };
  const hits = [];
  const seen = new Set();
  for (const family of families.values()) {
    if (family.length < 3 || new Set(family.map((entry) => entry.member)).size !== family.length) continue;
    const yes = family.filter((entry) => entry.yes).map((entry) => entry.member);
    const no = family.filter((entry) => !entry.yes).map((entry) => entry.member);
    if (yes.length < 2 || !no.length) continue;
    const id = family.map((entry) => entry.item.index).join(',');
    if (seen.has(id)) continue;
    seen.add(id);
    const printed = sentences.find((sentence) => yes.every((member) => named(sentence[0], member)) && !no.some((member) => named(sentence[0], member)));
    if (!printed || disclosed) continue;
    const first = family.find((entry) => entry.yes).item;
    hits.push({ index: first.index, message: `the yes/no multiple choices on ${family.map((entry) => entry.member).join(', ')} are keyed yes for ${yes.join(', ')}, and the body prints that set (line ${raw.slice(0, printed.index).split('\n').length}: “${printed[0].trim().slice(0, 80)}”) — the page cannot move the body, so the footer discloses it in ONE clause that names the items and prints no key ("the paragraph on … prints the keys of … multiple-choice items, which remain as the source asks them"; playbook "The footer")` });
  }
  return hits;
}

export const CH17B_LINTS = Object.freeze({
  'list-members-key-in-body': listMembersKeyInBody,
  'footer-prints-choice-key': footerPrintsChoiceKey,
  'atomic-mass-note-placement': atomicMassNotePlacement,
  'array-subscript-before-hline': arraySubscriptBeforeHline,
});

export const CH17B_LINTS_ON = Object.freeze(['atomic-mass-note-placement', 'list-members-key-in-body', 'footer-prints-choice-key']);
/*
 * The lints of this module that read any book's page, not Chemistry's only
 * (lints-leaks.mjs runs these on every page): an array's rule is drawn the
 * same way in every book.
 */
export const CH17B_LINTS_EVERY_BOOK = Object.freeze(['array-subscript-before-hline']);
/*
 * Measured December 4, 2026 (whole book, 126 pages): list-members-key-in-body
 * — 0 hits. 17.6's family (Mg, Zn yes of Ag, Au, Mg, Ni, Zn) is printed by
 * its cathodic-protection sentence and its Key term and carries the clause;
 * with the clause cut, 1 hit. No other family of the book has a sentence
 * naming its whole yes-set. On.
 */
/*
 * Measured December 4, 2026 (every book, 1,092 pages): atomic-mass-note-placement
 * — 0 hits (nine notes: seven directly under `## Practice`, 4.5's and 13.2's
 * directly after a body item; 17.7's already moved). On.
 */
/*
 * Measured December 4, 2026 (every book, 1,092 pages): array-subscript-before-hline
 * — 4 hits: Chemistry 10.3 L216 (ΔH_vap before the sum's rule); Intermediate
 * Algebra 12.1 L305 and L342 (a table's header row a_1 … a_5), 12.2 L408
 * (+S_n … +a_1). Off until they are fixed; lints-leaks.mjs runs a CH17B lint
 * on a Chemistry page only, so the math hits need their own wiring.
 * Swept December 4, 2026: the four rows given 17.4's `\\[6pt] \hline
 * \rule{0pt}{3ex}` (each confirmed a row ending in a subscript), the lint
 * wired for every book (`CH17B_LINTS_EVERY_BOOK`) — 0 hits on every book. On.
 */
/*
 * Swept December 4, 2026: footer-prints-choice-key — 4.3 L480 and 9.4 L276
 * named their added items by what they ask; 2.1 L206's text-recall clause
 * ("the glossary entry for the second name of the law of definite
 * proportions", beside the Proust item it keys) and 4.2 L1134's quoted
 * repair (“AgCl is insoluble”) reworded, the footer rule being that it
 * "never prints or contains an item's key"; 2.1 L206's option-list clause
 * read as no hit (the whole option list of another item). 0 hits on the
 * book. On.
 */
/*
 * Measured December 4, 2026: footer-prints-choice-key — Chemistry 6 hits on 4
 * pages: 2.1 L206 (two clauses; "the law of definite proportions", one
 * printed as another item's option list, one naming a text-recall item's
 * glossary entry), 4.2 L1134 (two quotations of the repaired “AgCl is
 * insoluble”), 4.3 L480 (a choice named by "what coefficients provide"),
 * 9.4 L276 (a choice named by "the Key-terms definition of effusion").
 * Read wider first (any clause that says "multiple-choice" or "choice",
 * stem words included): 45. Off. The life-sciences books, where it does not
 * run, measure 409 and the math books 22 (their footers quote corrected
 * source sentences).
 */
