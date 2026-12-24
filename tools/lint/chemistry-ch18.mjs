/**
 * The gate work deferred to chapter 18 of Chemistry 2e (Knowledge Check 6's
 * recommendations, December 2026), each `(text, items, filename) →
 * [{ index, message }]`; `CH18_LINTS` names each, and `CH18_LINTS_ON` the
 * ones lints-leaks.mjs runs on every Chemistry page (all three, from
 * December 9, 2026, each at 0 hits). The measurements are recorded below
 * `CH18_LINTS_ON`.
 */

import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadElements } from '../lib/elements.mjs';
import { ceAsPrint as bookCe } from '../lib/keyed-units.mjs';
import { BOOK_PROFILES, bookContentRoot, bookProfileOf, linkedBookFile } from '../lib/books.mjs';
import { keyNumbers } from './chemistry-ch16.mjs';
import { DISCLOSED_DEVIATIONS } from '../verify/verify-source-keys.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

let elementTable = null;
function elements() {
  if (elementTable) return elementTable;
  const { elements: rows } = loadElements();
  elementTable = {
    symbols: new Set(rows.map((row) => row.symbol)),
    metals: new Set(rows.filter((row) => row.category === 'metal').map((row) => row.symbol)),
    metalByName: new Map(rows.filter((row) => row.category === 'metal').map((row) => [row.name, row.symbol])),
  };
  return elementTable;
}

/* ---------------------------------------------------------------------------
 * Formulas as the book prints them in a stem or key: Unicode subscripts and
 * charges (`Pb(NO₃)₂`, `Cu²⁺`), coefficients in ASCII digits.
 */
const SUBSCRIPT = '₀-₉';
const CHARGE = '⁰¹²³⁴-⁹⁺⁻';
const toSubscript = (digits) => digits.replace(/\d/g, (d) => '₀₁₂₃₄₅₆₇₈₉'[d]);
/** The element symbols of a formula, in order; null when a symbol is no element. */
export function symbolsOf(formula) {
  const { symbols } = elements();
  const found = [...String(formula).matchAll(/[A-Z][a-z]?/g)].map((m) => m[0]);
  return found.every((symbol) => symbols.has(symbol)) ? found : null;
}
/**
 * The species of an equation key, each `{ formula, charged }`: the key split
 * on `+` and the arrow, a leading coefficient and a state symbol dropped.
 * The electron (`e⁻`) is not a species.
 */
export function equationSpecies(key) {
  return String(key).replace(/\*/g, '').split(/\s*(?:⟶|->|⇌|<=>|→)\s*|\s+\+\s+/)
    .map((part) => part.trim().replace(/^\d+(?:\/\d+)?\s*/, '').replace(/\((?:s|l|g|aq)(?:,[^)]*)?\)$/, '').trim())
    .filter((formula) => formula && !/^e[⁻-]$/.test(formula))
    .map((formula) => ({ formula, charged: new RegExp(`[⁺⁻]$`).test(formula) }));
}
const ionCore = (ion) => ion.replace(new RegExp(`[${CHARGE}]+$`, 'u'), '');
/** A stem formula holds an ion's core: `Pb` in `Pb(NO₃)₂`, `NO₃` in it, `Cl` in `CuCl₂` — never `C` in `Cl`. */
const holdsCore = (formula, core) => new RegExp(`${core.replace(/[()]/g, '\\$&')}(?![a-z])${/[₀-₉]$/.test(core) ? `(?![${SUBSCRIPT}])` : ''}`, 'u').test(formula);

/*
 * 1. The spectator-ions closing (playbook "Formulas and equations", the
 *    bullet "An equation's `accept`": "An equation item whose stem names
 *    whole salts and whose key shows ions closes "…, omitting spectator
 *    ions." ("Enter the cell reaction, omitting spectator ions.", 17.3
 *    printed 25): without it the salt form is a second right answer the
 *    grader refuses"). Read: a `textin` with `answerForm="equation"` whose
 *    key shows an ion (other than H⁺ and H₃O⁺, which the 17.1 acid rule
 *    governs) and whose stem names a whole salt of that ion —
 *      a. a formula: an uncharged stem formula of two or more elements, one
 *         of them a metal or the ammonium group, that holds the ion's core
 *         (`Cu` of Cu²⁺ in CuCl₂) and is no species of the key; or
 *      b. a name: a metal's name (Appendix A), an optional Roman-numeral
 *         charge ("lead (II)" too), and an anion word (`-ide`, `-ate`,
 *         `-ite`), where the metal or the anion is the ion's and the key
 *         prints that metal only as the ion or the bare element (17.3's
 *         "1 M cadmium nitrate" beside Cd²⁺; Knowledge Check 4–5's "sodium
 *         carbonate" beside CO₃²⁻) —
 *    and whose last sentence does not say "omitting spectator ions" or name
 *    the ion form ("as its separate ions", `ION_FORM_CLOSING`). A last
 *    sentence that asks the "net ionic equation" or the "complete ionic
 *    equation" names its own form, and so does one that asks a
 *    "half-reaction" (written in ions by definition: 18.2's molten lithium
 *    chloride, December 9, 2026); `spectatorIonsReading` reports those
 *    items as a question for the parent and the lint does not count them.
 */
const ANION_WORD = /^(?:[a-z]+(?:ide|ate|ite)|hydroxide|cyanide)$/;
const lastSentence = (question) => {
  const parts = String(question).replace(/\*/g, '').trim().split(/(?<=[.?!])\s+(?=[A-Z(])/);
  return parts[parts.length - 1] ?? '';
};
// The anion words whose ion a key prints (`carbonate` of CO₃²⁻ beside
// "sodium carbonate", Knowledge Check 4–5).
const ANION_ION = Object.freeze({
  fluoride: 'F', chloride: 'Cl', bromide: 'Br', iodide: 'I', oxide: 'O', sulfide: 'S', hydroxide: 'OH', cyanide: 'CN',
  nitrate: 'NO₃', nitrite: 'NO₂', sulfate: 'SO₄', sulfite: 'SO₃', carbonate: 'CO₃', phosphate: 'PO₄', chromate: 'CrO₄',
  dichromate: 'Cr₂O₇', permanganate: 'MnO₄', acetate: 'CH₃CO₂', oxalate: 'C₂O₄', perchlorate: 'ClO₄', chlorate: 'ClO₃',
});
function namedSalts(question) {
  const { metalByName } = elements();
  const words = String(question).replace(/\*/g, '').toLowerCase().replace(/\s+\(([ivx]+)\)/g, '($1)').match(/[a-z]+(?:\([ivx]+\))?/g) ?? [];
  const salts = [];
  for (let at = 0; at + 1 < words.length; at++) {
    const metal = words[at].replace(/\([ivx]+\)$/, '');
    const anion = words[at + 1];
    const cation = metalByName.get(metal) ?? (metal === 'ammonium' ? 'NH₄' : null);
    if (cation && ANION_WORD.test(anion)) salts.push({ text: `${words[at]} ${anion}`, cores: [cation, ANION_ION[anion]].filter(Boolean), metal: cation });
  }
  return salts;
}
function stemFormulas(question) {
  const plain = String(question).replace(/\*/g, '').replace(/\((?:s|l|g|aq)\)/g, ' ');
  const re = new RegExp(`(?<![\\p{L}${SUBSCRIPT}])((?:[A-Z][a-z]?[${SUBSCRIPT}]*|\\((?:[A-Z][a-z]?[${SUBSCRIPT}]*)+\\)[${SUBSCRIPT}]*)+)(?![\\p{L}${CHARGE}${SUBSCRIPT}\\]()])`, 'gu');
  const { metals } = elements();
  return [...plain.matchAll(re)].map((m) => m[1]).filter((formula) => {
    const symbols = symbolsOf(formula);
    return symbols && new Set(symbols).size >= 2 && (symbols.some((symbol) => metals.has(symbol)) || formula.includes('NH₄'));
  });
}
// The parent's ruling (December 9, 2026): a closing that names the ion form
// closes the item as "omitting spectator ions" does — 18.2's molten lithium
// chloride, "…, writing the molten salt as its separate ions.", where every
// ion reacts and no spectator is left to omit.
const ION_FORM_CLOSING = /\bas (?:its|their) separate ions\b/i;
/** The reading of one equation item: `{ form, ion, salt }` or null when it names no salt of a key ion. */
export function spectatorIonsReading(item) {
  if (item.kind !== 'textin' || !/\bequation\b/.test(item.params.answerForm ?? '')) return null;
  const species = equationSpecies(item.params.answer ?? '');
  const ions = species.filter((s) => s.charged && !/^H(?:₃O)?⁺$/.test(s.formula)).map((s) => s.formula);
  if (!ions.length) return null;
  const question = String(item.params.question ?? '');
  const keyFormulas = new Set(species.map((s) => s.formula));
  let found = null;
  for (const formula of stemFormulas(question)) {
    if (keyFormulas.has(formula)) continue;
    const ion = ions.find((candidate) => holdsCore(formula, ionCore(candidate)));
    if (ion) { found = { ion, salt: formula }; break; }
  }
  if (!found) {
    for (const salt of namedSalts(question)) {
      const ion = ions.find((candidate) => salt.cores.includes(ionCore(candidate)));
      if (!ion) continue;
      const neutral = species.filter((s) => !s.charged && s.formula !== salt.metal && holdsCore(s.formula, salt.metal));
      if (!neutral.length) { found = { ion, salt: salt.text }; break; }
    }
  }
  if (!found) return null;
  const closing = lastSentence(question);
  const form = /omitting spectator ions/i.test(closing) || ION_FORM_CLOSING.test(closing) ? 'closed'
    : /\bnet ionic equation/i.test(closing) ? 'net-ionic'
      : /\bcomplete ionic equation/i.test(closing) ? 'complete-ionic'
        : /\bhalf-reaction\b/i.test(closing) || /\bEnter the [^.]*\bhalf-reaction\b/i.test(question) ? 'half-reaction' : 'hit';
  return { form, ...found, closing };
}
export function spectatorIonsClosing(text, items) {
  const hits = [];
  for (const item of items) {
    const reading = spectatorIonsReading(item);
    if (!reading || reading.form !== 'hit') continue;
    hits.push({ index: item.index, message: `the equation item's stem names the whole salt ${reading.salt} and its key shows the ion ${reading.ion}, and its last sentence (“${reading.closing.slice(0, 60)}”) does not close "…, omitting spectator ions." (17.3 printed 25) or name the ion form ("…, writing the molten salt as its separate ions.", 18.2, where every ion reacts) — without it the salt form is a second right answer the grader refuses (playbook "Formulas and equations", "An equation's \`accept\`"; 17.3 printed 25)` });
  }
  return hits;
}

/*
 * 2. A corrected key's source value printed in another item of its page
 *    (`corrected-key-source-value`; playbook "Source defects and Source
 *    notes": a Source note never prints the source's value, and no item
 *    beside the corrected one prints it either). For each DISCLOSED_DEVIATIONS
 *    entry of the page that carries a `sourcePrint` (the value the source
 *    prints where the page keys another, copied from the pinned CNXML), every
 *    OTHER item of the page — a self-check's model answer and checks, any
 *    item's `hint` and `answerDisplay`; never a stem, an option, or prose
 *    outside the items — is read, through `asPrinted` (`$…$`, `\ce{…}`), for
 *    that value as an exact token:
 *      - a numeral whole (`0.031` is not read inside `0.0313` or `10.031`),
 *        its sign as printed (U+2212, the en dash, and the hyphen one minus;
 *        a positive value is not read after a minus), thin spaces and
 *        thousands commas folded, and a power of ten read as one with its
 *        mantissa (`5.9 × 10⁻⁷` against `5.9 \times 10^{-7}`; a bare `5.9`
 *        is not `5.9 × 10⁻⁷`, nor the reverse);
 *      - a formula whole, no letter, digit, subscript, or charge beside it
 *        (`BF₄` is not read in `BF₄⁻`), and an equation whole with its
 *        states and spaces folded.
 *    The corrected item itself — the item keyed with the entry's `key` — is
 *    not read. An entry with no `key` excuses one item only
 *    (keylessDeviations), which the page does not name, so every item is
 *    read; that item's own display prints its key, which differs from the
 *    source's value by the register's test.
 *    The source value printed beside its corrected key is the source's
 *    superseded value for the same quantity: the learner is graded on one
 *    number and shown the other.
 *    Measured December 9, 2026 (130 pages, 161 entries with the field): 3
 *    hits on 2 pages, none of another quantity. 16.4 L1002, 60(d)'s
 *    self-check, prints "0.031 atm" twice in its model answer and once in
 *    each of two checks beside 60(b)'s fill-in keyed 0.0313 (the entry's
 *    reason says the model answer keeps the source's 0.031 atm); 15.1
 *    L1095, 15(c)'s self-check, divides by the source's 0.2238 in its check
 *    line, the [SO₄²⁻] keyed 0.224 (a figures correction) carried to four
 *    figures as a working value. The parent's rulings, the same day: 16.4
 *    TRUE, fixed on the page (0.0313 atm, a `solution` entry under 3844);
 *    15.1 no hit, a carried digit, which the narrowing below reads. Second
 *    sitting: 0 hits; turned on.
 */
const SUPERSCRIPT_DIGITS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const superscriptToDigits = (text) => [...text].map((c) => (c === '⁻' ? '-' : String(SUPERSCRIPT_DIGITS.indexOf(c)))).join('');
/** A text read for value tokens: `asPrinted`, every minus a hyphen, thin spaces and thousands commas folded, a power of ten as `10^E`. */
export function valueText(text) {
  return asPrinted(String(text).replace(/\\(?:left|right)\b/g, ''))
    .replace(/[   ]/g, ' ')
    .replace(/(?<=\d),(?=\d{3}(?!\d))/g, '')
    .replace(/10\s*\^\s*\{?\s*(-?)\s*(\d+)\s*\}?/g, '10^$1$2')
    .replace(/10(⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (m, power) => `10^${superscriptToDigits(power)}`)
    .replace(/\s*(?:×|\\cdot)\s*(?=10\^)/g, ' × ');
}
/** A `sourcePrint` read as a token: `{ re, label }`, a numeral's or a formula's. */
export function sourceValueToken(print) {
  const numeral = /^([−–-]?)(\d+(?:\.\d+)?)(?:\s*×\s*10(⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+))?$/.exec(String(print).trim());
  if (numeral) {
    const [, sign, mantissa, power] = numeral;
    const exponent = power ? superscriptToDigits(power) : null;
    const lead = sign ? '(?<![\\d.])-\\s?' : '(?<![\\d.\\-])(?<!-\\s)';
    const tail = exponent !== null ? `\\s*×\\s*10\\^${escapeRe(exponent)}(?!\\d)` : '(?!\\s*×\\s*10\\^)';
    return { kind: 'numeral', label: print, re: new RegExp(`${lead}${escapeRe(mantissa)}(?!\\d|\\.\\d)${tail}`) };
  }
  if (/[⟶⇌→]|->/.test(print)) return { kind: 'equation', label: print, folded: foldEquation(print) };
  const formula = asPrinted(print).trim();
  return { kind: 'formula', label: print, re: new RegExp(`(?<![A-Za-z0-9${SUBSCRIPT}])${escapeRe(formula)}(?![a-z0-9${SUBSCRIPT}${CHARGE}+\\-])`, 'u') };
}
const pageOf = (filename) => (filename ? path.relative(root, path.resolve(root, filename)).split(path.sep).join('/') : '');
/** The texts of an item the rule reads: `[{ field, text }]`. */
function itemTexts(item) {
  const texts = [];
  if (item.kind === 'selfcheck') {
    const [model, checks = ''] = String(item.inner ?? '').split(/^===CHECKS===\s*$/m);
    texts.push({ field: 'model answer', text: model }, { field: 'checks', text: checks });
  }
  for (const field of ['hint', 'answerDisplay']) if (item.params?.[field]) texts.push({ field, text: item.params[field] });
  return texts;
}
/** Every reading of one page: `{ item, entry, field, match, context }`. */
/*
 *    The parent's ruling (December 9, 2026, 15.1's 15(c)): where the entry
 *    corrects figures only — its key is its `sourcePrint` rounded to fewer
 *    figures (0.2238 keyed 0.224) — the source value as an OPERAND of a
 *    computation is a carried digit, which the playbook's "A worked example
 *    never reuses a value it has rounded" requires, and is not read: inside
 *    a `$…$` span that holds an operator (`\frac`, `\div`, `/`, a binary
 *    `+` or minus, a `\times` that is no power of ten's), before the span's
 *    last `=`. The same value as a span's result or in prose still fires.
 */
const numeralParts = (text) => {
  const m = /^\s*([−–-]?)(\d+(?:\.\d+)?)\s*(?:(?:×|\\times)\s*10\^?\{?([−–-]?\d+)\}?|×\s*10(⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+))?\s*$/.exec(String(text));
  if (!m) return null;
  const exponent = m[3] !== undefined ? Number(m[3].replace(/[−–]/, '-')) : m[4] !== undefined ? Number(superscriptToDigits(m[4])) : 0;
  return { negative: Boolean(m[1]), mantissa: m[2], exponent };
};
const significant = (mantissa) => mantissa.replace('.', '').replace(/^0+/, '').length;
/** Whether `key` is `print` rounded to fewer significant figures (a figures-only correction). */
export function figuresOnly(key, print) {
  const k = numeralParts(key);
  const p = numeralParts(print);
  if (!k || !p || k.negative !== p.negative) return false;
  const kf = significant(k.mantissa);
  if (kf >= significant(p.mantissa)) return false;
  const value = Number(p.mantissa) * 10 ** p.exponent;
  const rounded = Number(value.toPrecision(kf));
  const keyed = Number(k.mantissa) * 10 ** k.exponent;
  return Math.abs(rounded - keyed) <= Math.abs(keyed) * 1e-9;
}
const OPERATOR = /\\frac|\\div|\/|(?<=[\w)}\]]\s*)[+\-−](?=\s*[\w({\\])|\\times(?!\s*10\^)/;
/** The text with every computation's operands blanked: the part before a `$…$` span's last `=` (the whole span with none), where the span holds an operator. */
export function withoutOperands(text) {
  return String(text).replace(/\$\$?([^$]+)\$\$?/g, (span, body) => {
    if (!OPERATOR.test(body.replace(/\^\{?[−-]?\d+\}?/g, '^E'))) return span;
    const last = body.lastIndexOf('=');
    return last === -1 ? ' ' : `$${body.slice(last)}$`;
  });
}
export function sourceValueReading(text, items, filename = '', { deviations = null } = {}) {
  const page = pageOf(filename);
  const entries = (deviations ?? registerDeviations()).filter((entry) => entry.page === page && entry.kind === 'key' && entry.sourcePrint !== undefined);
  const out = [];
  for (const entry of entries) {
    const token = sourceValueToken(entry.sourcePrint);
    // A source answer that is a plain WORD ("zero", erratum 5423's minimum
    // magnitude) is the language's before it is the source's: an item whose
    // own stem prints it ("Is it possible for two vectors of different
    // magnitudes to add to zero?") tells nothing of another item's corrected
    // value by using it in its hint (Physics 1, Section 2.1, December 23,
    // 2026). A numeral or a formula is held as before, in the stem or not.
    const word = /^[a-z]+$/.test(String(entry.sourcePrint).trim());
    const carried = token.kind === 'numeral' && entry.key !== undefined && figuresOnly(entry.key, entry.sourcePrint);
    for (const item of items) {
      if (entry.key !== undefined && String(item.params?.answer ?? '').trim() === entry.key) continue;
      if (word && token.re.test(valueText(item.params?.question ?? ''))) continue;
      for (const { field, text: raw } of itemTexts(item)) {
        const printed = valueText(carried ? withoutOperands(raw) : raw);
        let at = -1;
        let match = '';
        if (token.re) {
          const m = token.re.exec(printed);
          if (m) { at = m.index; match = m[0]; }
        } else {
          const squeezed = printed.replace(/\((?:s|l|g|aq)\)/g, '').replace(/\s+/g, '');
          at = squeezed.indexOf(token.folded);
          if (at !== -1) match = token.label;
        }
        if (at === -1) continue;
        out.push({ item, entry, field, match, context: printed.slice(Math.max(0, at - 50), at + match.length + 30).replace(/\s+/g, ' ').trim() });
      }
    }
  }
  return out;
}
let register = null;
function registerDeviations() {
  register ??= DISCLOSED_DEVIATIONS;
  return register;
}
export function correctedKeySourceValue(text, items, filename = '', options = {}) {
  return sourceValueReading(text, items, filename, options).map((r) => ({
    index: r.item.index,
    message: `${r.item.kind} (${String(r.item.params?.question ?? '').replace(/\s+/g, ' ').slice(0, 50)}…): its ${r.field} prints ${JSON.stringify(r.match)} (“${r.context}”), the source's value ${JSON.stringify(r.entry.sourcePrint)} that this page corrects to ${r.entry.key !== undefined ? JSON.stringify(r.entry.key) : 'another key'} for ${r.entry.exercise} (erratum ${r.entry.erratum}) — the learner is graded on one value and shown the other; print the page's key (playbook "Source defects and Source notes")`,
  }));
}

/*
 * 3. A stem link whose target prints the key (chemistry-ch16.mjs's
 *    key-on-linked-page reads fill-ins only, outside tables, and no
 *    anchor). For every graded item — `fillin`, `textin`, `multiplechoice`
 *    — whose question links to another page of the book (an anchor reads
 *    its heading's section only), the target's text (frontmatter dropped,
 *    `\ce{…}` and math read as the book prints them) is searched for:
 *      - a fill-in's key: its number of three or more figures as
 *        key-on-linked-page reads it (`keyNumbers`), followed within a few
 *        characters by its unit — the unit its `answerDisplay` prints after
 *        the number; a key with no unit is read as the number alone;
 *      - a `textin`'s key: the key and each `accept`, states and spaces
 *        folded, of two or more element symbols or five or more letters;
 *      - a multiple choice's key: the correct option's words, of three or
 *        more words or one of six or more letters ("yes", "no",
 *        "increases" are a stem's words, not a key) — and not printed in
 *        the stem itself.
 *    A target under `appendices/` is data the item fetches: a key that is a
 *    table cell there is the item's design, so `linkedKeyReading` reports
 *    those hits apart (`appendix`, `table`) and the lint does not count
 *    them; an appendix's prose or Source note that prints a key (16.4) is
 *    counted.
 */
const SUB_DIGITS = '₀₁₂₃₄₅₆₇₈₉';
const SUP_CHARS = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '+': '⁺', '-': '⁻' };
const ceAsPrint = (tex) => tex
  .replace(/\^\{?(\d*[+-])\}?/g, (m, charge) => [...charge].map((c) => SUP_CHARS[c]).join(''))
  .replace(/([A-Za-z)\]])(\d+)/g, (m, before, digits) => before + [...digits].map((d) => SUB_DIGITS[d]).join(''))
  .replace(/\s*(?:->|<=>|→)\s*/g, ' ⟶ ');
/** A page's or a key's text as the book prints it: `\ce{…}` as Unicode, math and emphasis markers dropped. */
export function asPrinted(text) {
  return String(text)
    .replace(/\\ce\{((?:[^{}]|\{[^{}]*\})*)\}/g, (m, body) => ceAsPrint(body))
    .replace(/\\(?:text|mathrm)\{([^{}]*)\}/g, '$1').replace(/\\[,;: ]|~/g, ' ').replace(/\{,\}/g, ',')
    .replace(/\\times/g, '×').replace(/\\circ/g, '°').replace(/[$*]/g, '')
    .replace(/[−–]/g, '-').replace(/\s*[⟶→]\s*|\s*->\s*/g, ' ⟶ ').replace(/[ \t]+/g, ' ');
}
const foldEquation = (text) => asPrinted(text).replace(/\((?:s|l|g|aq)\)/g, '').replace(/\s+/g, '');
const slug = (heading) => heading.toLowerCase().replace(/[*_`$\\]/g, '').replace(/[^\p{L}\p{N}\s-]/gu, '').trim().replace(/\s+/g, '-');
/** The target's text a link reads: the whole page, or its anchor's heading section. */
export function linkedText(page, anchor) {
  const body = String(page).replace(/^---\n[\s\S]*?\n---\n/, (m) => m.replace(/[^\n]/g, ' '));
  if (!anchor) return { text: body, offset: 0 };
  const headings = [...body.matchAll(/^(#{1,6})[ \t]+(.+?)(?:[ \t]+\{#([\w-]+)\})?[ \t]*$/gm)];
  const at = headings.findIndex((h) => (h[3] ?? slug(h[2])) === anchor);
  if (at === -1) {
    const id = body.search(new RegExp(`id="${anchor.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`));
    return id === -1 ? { text: body, offset: 0 } : { text: body.slice(id), offset: id };
  }
  const level = headings[at][1].length;
  const next = headings.slice(at + 1).find((h) => h[1].length <= level);
  return { text: body.slice(headings[at].index, next ? next.index : undefined), offset: headings[at].index };
}
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function keySpellings(item) {
  const { params } = item;
  if (item.kind === 'fillin') {
    const display = asPrinted(params.answerDisplay ?? '');
    const unit = /\d\s*(?:×\s*10\^\{?-?\d+\}?)?\s*([A-Za-zÅ°µ%][A-Za-zÅ°µ%/·⁻¹²³^{}0-9 -]{0,20})/.exec(display)?.[1]?.replace(/[{}]/g, '').trim().split(/\s+(?:of|at|in|for|and|or)\b/)[0] ?? '';
    return keyNumbers(params).map(({ number, negative }) => ({
      label: `${negative ? '−' : ''}${number}${unit ? ` ${unit}` : ''}`,
      re: new RegExp(`${negative ? '(?<![\\d.])-' : '(?<![\\d.\\-])'}${escapeRe(number)}(?!\\d|\\.\\d)${unit ? `\\s*(?:×\\s*10\\^?\\{?-?\\d+\\}?\\s*)?${escapeRe(unit.split(/\s/)[0])}` : ''}`),
    }));
  }
  if (item.kind === 'textin') {
    const keys = [params.answer, ...String(params.accept ?? '').split('|')].map((k) => String(k ?? '').trim()).filter(Boolean);
    return keys.filter((key) => {
      const symbols = asPrinted(key).match(/[A-Z][a-z]?/g) ?? [];
      return symbols.length >= 2 || (asPrinted(key).match(/\p{L}/gu) ?? []).length >= 5;
    }).map((key) => ({ label: key, folded: foldEquation(key), word: /^[\p{L} '-]+$/u.test(key) }));
  }
  if (item.kind === 'multiplechoice') {
    const key = asPrinted(params.answer ?? '').trim();
    const words = key.match(/\p{L}+/gu) ?? [];
    if (!key || !(words.length >= 3 || words.some((w) => w.length >= 6))) return [];
    if (asPrinted(params.question ?? '').toLowerCase().includes(key.toLowerCase())) return [];
    return [{ label: key, word: true, folded: key.toLowerCase() }];
  }
  return [];
}
/*
 *    An equation key (a `textin` whose key prints an arrow) is also compared
 *    whole with each display equation of the target — every `\ce{…}` span
 *    with an arrow, read in the book's print by keyed-units' `ceAsPrint`
 *    (bare charges "Cl-" as "Cl⁻", "e-" as "e⁻"), states, spaces, and
 *    markup folded: 18.2's lithium chloride anode item against 17.7's
 *    "2Cl⁻(l) ⟶ Cl₂(g) + 2e⁻" (December 9, 2026).
 *    A hit is cleared (`disclosed`) where the item's page's footer names the
 *    linked section as printing the item's key: a clause of the `<small>`
 *    "Changes:" paragraph (between semicolons) that names "Section N.M", the
 *    target's number, and says it prints "the key" — 18.2's "the page of
 *    Section 17.7 that the exercise's stem links, print the key of the anode
 *    item …", the parent's ruling.
 */
const foldDisplay = (text) => String(text).replace(/\((?:s|l|g|aq|cr)(?:,[^)]*)?\)/g, '').replace(/[−-](?=$|[\s+⟶⇌])/g, '⁻').replace(/\s+/g, '').replace(/→/g, '⟶');
export function displayEquations(page) {
  return [...String(page).matchAll(/\\ce\{((?:[^{}]|\{[^{}]*\})*)\}/g)].map((m) => ({ body: m[1], index: m.index }))
    .filter(({ body }) => /->|<=>|⟶|⇌|→/.test(body))
    .map(({ body, index }) => ({ printed: bookCe(body).replace(/\s+/g, ' ').trim(), folded: foldDisplay(bookCe(body)), index }));
}
/** The target's section number from its path (`…/17-electrochemistry/07-electrolysis.md` → "17.7"); null for an appendix. */
export function sectionNumber(file) {
  const m = /\/(\d+)-[^/]+\/(\d+)-[^/]+\.md$/.exec(String(file));
  return m ? `${Number(m[1])}.${Number(m[2])}` : null;
}
/** Whether the page's footer names section `number` as printing the item's key. */
export function footerDisclosesKey(text, number) {
  if (!number) return false;
  const footer = /<small>[\s\S]*?\bChanges:([\s\S]*?)<\/small>/.exec(String(text))?.[1] ?? '';
  const section = new RegExp(`\\bSection ${number.replace('.', '\\.')}(?![\\d.]\\d)`);
  return footer.split(';').some((clause) => section.test(clause) && /\bprints? the key\b/.test(clause));
}
/**
 * Every reading of one page: `{ item, link, file, appendix, label, line, context }`.
 * A link resolves in the page's own book (December 23, 2026, Physics 1 gate
 * rulings: resolved in Chemistry's only, a Physics page read nothing).
 */
export function linkedKeyReading(text, items, filename = '', { read = (file) => readFileSync(file, 'utf8'), contentRoot } = {}) {
  const out = [];
  const book = bookProfileOf(filename) ?? BOOK_PROFILES['physical-sciences/chemistry'];
  const self = filename ? path.resolve(root, filename) : null;
  for (const item of items.filter((i) => ['fillin', 'textin', 'multiplechoice'].includes(i.kind))) {
    const spellings = keySpellings(item);
    if (!spellings.length) continue;
    for (const link of new Set([...String(item.params.question ?? '').matchAll(/\]\((\/[^)\s]+)\)/g)].map((m) => m[1]))) {
      const file = linkedBookFile(link, book, contentRoot ?? bookContentRoot(book));
      if (!file || file === self) continue;
      const anchor = /#([^?]+)$/.exec(link)?.[1] ?? null;
      const page = read(file);
      const { text: target, offset } = linkedText(page, anchor);
      const printed = asPrinted(target);
      const folded = printed.replace(/\((?:s|l|g|aq)\)/g, '');
      for (const spelling of spellings) {
        let at = -1;
        let match = '';
        if (spelling.re) {
          const m = spelling.re.exec(printed);
          if (m) { at = m.index; match = m[0]; }
        } else if (spelling.word) {
          const m = new RegExp(`(?<![\\p{L}\\p{N}])${escapeRe(asPrinted(spelling.label).trim())}(?![\\p{L}\\p{N}])`, 'iu').exec(printed);
          if (m) { at = m.index; match = m[0]; }
        } else {
          // A formula or equation: spaces and states folded on both sides.
          const squeezed = folded.replace(/\s+/g, '');
          const i = squeezed.indexOf(spelling.folded);
          const boundary = i !== -1 && !/[A-Za-z₀-₉⁰-⁹⁺⁻]/.test(squeezed[i + spelling.folded.length] ?? '') && !/[A-Za-z₀-₉]/.test(squeezed[i - 1] ?? '');
          if (boundary) {
            // Map the squeezed offset back to the printed text, roughly: count non-space characters.
            let seen = 0;
            for (let j = 0; j < folded.length; j++) { if (!/\s/.test(folded[j])) { if (seen === i) { at = j; break; } seen++; } }
            match = spelling.label;
          }
        }
        if (at === -1 && item.kind === 'textin' && /[⟶⇌→]|->/.test(spelling.label)) {
          const key = foldDisplay(asPrinted(spelling.label));
          const display = displayEquations(target).find((eq) => eq.folded === key);
          if (display) { at = asPrinted(target.slice(0, display.index)).length; match = display.printed; }
        }
        if (at === -1) continue;
        const lineText = printed.split('\n')[printed.slice(0, at).split('\n').length - 1] ?? '';
        out.push({
          item, link, file, anchor, appendix: /\/appendices\//.test(file), table: /^\s*\|/.test(lineText), label: spelling.label, match,
          disclosed: footerDisclosesKey(text, sectionNumber(file)),
          line: page.slice(0, offset).split('\n').length + printed.slice(0, at).split('\n').length - 1,
          context: printed.slice(Math.max(0, at - 50), at + match.length + 30).replace(/\s+/g, ' ').trim(),
        });
        break;
      }
    }
  }
  return out;
}
export function stemLinkPrintsKey(text, items, filename = '', options = {}) {
  return linkedKeyReading(text, items, filename, options).filter((r) => !(r.appendix && r.table) && !r.disclosed).map((r) => ({
    index: r.item.index,
    message: `${r.item.kind} (${String(r.item.params.question ?? '').slice(0, 50)}…): its stem links to ${path.relative(root, r.file)}${r.anchor ? `#${r.anchor}` : ''}, which prints its key ${JSON.stringify(r.label)} (line ${r.line}${r.table ? ', a table row' : ''}: “${r.context}”) — the learner follows the link and reads the answer; cut the value from that page, or link where the data stand without the answer`,
  }));
}

export const CH18_LINTS = Object.freeze({
  'spectator-ions-closing': spectatorIonsClosing,
  'stem-link-prints-key': stemLinkPrintsKey,
  'corrected-key-source-value': correctedKeySourceValue,
});
export const CH18_LINTS_ON = Object.freeze(['spectator-ions-closing', 'stem-link-prints-key', 'corrected-key-source-value']);
/*
 * Measured December 9, 2026 (130 pages under content/physical-sciences/
 * chemistry, chapter 18's drafts included), first sitting:
 * spectator-ions-closing — 1 hit: 18.2 L159, the overall equation of molten
 * lithium chloride (2Li⁺ + 2Cl⁻ ⟶ 2Li(l) + Cl₂(g); 2LiCl(l) is a second
 * right answer, and "omitting spectator ions" is not its remedy — the ions
 * all react). 2 closed (17.3 L340, Knowledge Check 16–17 L140); reported,
 * not counted: 6 net-ionic and 4 complete-ionic (4.1, Knowledge Check 4–5),
 * 2 half-reactions (18.2 L145, L152).
 * stem-link-prints-key — 0 hits on a page; 7 on an appendix, every one a
 * table cell (2.5's four element names on Appendix A; 15.1's CaSO₄·2H₂O
 * twice and AgBr on Appendix J). key-on-linked-page's one false hit (9.5's
 * 270 L against 270 in 9.2's figure alt) is not read: the unit is.
  * Second sitting, the same day: spectator-ions-closing — 0 (18.2 L167 now
 * closes "writing the molten salt as its separate ions", the ruled ion-form
 * closing), turned on. stem-link-prints-key — 1 counted, so it stays off:
 * 17.6 L95's cloze ("The formation of the protective layer is called
 * ________, … ([Section 18.1 Periodicity](…))"), its key "passivation"
 * printed in 18.1's body (line 34) once 17.6's forward reference was linked;
 * 18.2 L160's anode key against 17.7's display "2Cl⁻(l) ⟶ Cl₂(g) + 2e⁻" is
 * cleared by its footer (the ruling); the 7 appendix table cells as before. key-on-linked-page (chemistry-ch16.mjs) stays: this lint does not
 * cover its case of a number printed without the unit its display names
 * (16.4's −228.6 in an appendix Source note, display "−228.6 kJ").
 */
