/**
 * The lints the readings of Chemistry 2e chapter 17 asked for (December 3,
 * 2026), each `(text, items, filename) → [{ index, message }]`;
 * `CH17_LINTS` names each, and `CH17_LINTS_ON` the ones lints-leaks.mjs runs
 * on a Chemistry page. A lint is on only where the whole book was measured
 * clean; the counts are recorded below `CH17_LINTS_ON`.
 */
import { readFileSync } from 'node:fs';
import { blankPreservingOffsets, mathSpans } from '../lib/content.mjs';
import { subjectOf } from '../lib/books.mjs';
import { pageSkeleton, pageTables } from '../lib/source-tables.mjs';
import { equationBalance, readSpecies } from '../../assets/js/lib/text/check-chem.mjs';
import { readNuclear, readNuclearSpecies } from '../../assets/js/lib/text/check-nuclear.mjs';
import { stateFix } from './chemistry-ch13.mjs';

/*
 * 1. A state symbol in a `textin` stem is italic, as in every stem (playbook
 *    "Notation", "State symbols": "an item's stem included (lint), a
 *    `textin`'s too"). chemistry-ch13.mjs's `uprightStateSymbolsInStems`
 *    exempted a textin stem as rendering no italics; it does —
 *    layouts/shortcodes/textin.html prints the question through
 *    `_partials/mathtext.html`, which renders its prose as Markdown, and the
 *    field's aria-label (`plainMathText`) drops the emphasis markers. Read
 *    the same way: a parenthesized g, l, s, or aq directly after a Unicode
 *    formula, outside math — and, where chemistry-ch13.mjs's reading stops,
 *    after an equation's coefficient ("2B(aq)", "3 Ag⁺(aq)": 30 of the 76
 *    textin stems measured December 3, 2026 carry one). A digit run counts
 *    as a coefficient when no letter or decimal point precedes it, so
 *    "H2O(l)" and "0.5B(aq)" are not read as one.
 */
const UPRIGHT_STATE = /(?<![\p{L}*])(?<![\p{L}*.]\d+)((?:[A-Z][a-z]?|[₀-₉⁰-⁹⁺⁻]|\((?:[A-Z][a-z]?[₀-₉]*)+\)[₀-₉]*)+)\((g|l|s|aq)\)/gu;
const blankMath = (s) => {
  let out = String(s);
  for (const span of mathSpans(out, { allowNewlines: true })) out = out.slice(0, span.index) + blankPreservingOffsets(out.slice(span.index, span.index + span.length)) + out.slice(span.index + span.length);
  return out;
};
/** Every upright state symbol of `s` outside math, a coefficient's formula included. */
export const uprightStates = (s) => [...blankMath(s).matchAll(UPRIGHT_STATE)];
/** `question` with every upright state symbol outside math set italic (`stateFix`). */
export function textinStateFix(question) {
  let out = String(question);
  for (const m of uprightStates(out).reverse()) out = out.slice(0, m.index) + stateFix(m) + out.slice(m.index + m[0].length);
  return out;
}
export function uprightStateInTextinStem(text, items) {
  const hits = [];
  for (const item of items.filter((entry) => entry.kind === 'textin')) {
    const found = uprightStates(item.params.question ?? '');
    if (found.length) hits.push({ index: item.index, message: `textin (${String(item.params.question).slice(0, 40)}…): its stem sets the state symbol${found.length > 1 ? 's' : ''} of ${found.map((m) => m[0]).join(', ')} upright — a textin stem renders Markdown, and a state symbol in prose is italic, ${stateFix(found[0])} (playbook "Notation", "State symbols")` });
  }
  return hits;
}

/*
 * 2. A number field stops at its part's first question (playbook, "A choice
 *    and the self-check under it are one question"; gate round 2, 17.3). The
 *    "(gate)" there was the keys gate's reading allowance (keyed-units.mjs
 *    `firstAsk`: a fill-in that prints a lettered part only to its first
 *    question is still that part's) — nothing refused a field that printed
 *    the question on: 17.3's printed 25 kept "Is the reaction spontaneous at
 *    standard conditions?" over its fill-in and its equation field, the
 *    choice after them the item that answers it. Read: a fill-in, or a
 *    `textin` with answerForm equation or formula, whose stem holds a
 *    question sentence before its closing sentence, where a later
 *    multiple choice prints the same sentence and closes with a question
 *    that asks it (four in five of its content words). A question the
 *    number itself answers (16.3's "What can you say about the values of
 *    ΔS_univ?" over its fill-in, a choice per temperature after it) is not
 *    the choice's, and is left.
 */
const sentencesOf = (text) => String(text ?? '').split(/(?<=[.?!][)”’"]?)\s+(?=[A-Z(¿$])/).map((sentence) => sentence.trim()).filter(Boolean);
const STOP = new Set(['the', 'and', 'are', 'for', 'was', 'were', 'what', 'this', 'that', 'with', 'from', 'does', 'will', 'its', 'not', 'nonspontaneous']);
const contentWords = (text) => String(text ?? '').toLowerCase().replace(/\$[^$]*\$/g, ' ').match(/[a-z]{3,}/g)?.filter((word) => !STOP.has(word)) ?? [];
const IMPERATIVE_ASK = /^(?:Calculate|Determine|Find|Compute|Predict|Estimate|Write|Identify|Give|State|Explain|Show|Name|Describe)\b/;
export function numberFieldAsksChoice(text, items) {
  const hits = [];
  const fields = items.filter((item) => item.kind === 'fillin' || (item.kind === 'textin' && /^(?:equation|formula)$/.test(String(item.params.answerForm ?? ''))));
  const choices = items.filter((item) => item.kind === 'multiplechoice');
  for (const field of fields) {
    const sentences = sentencesOf(field.params.question);
    // The field's own ask: a question or an imperative of the stem, besides
    // the choice's question. A stem whose only ask is the choice's (1.6's
    // weight lifter and Erlenmeyer flask: the number is the working behind
    // the yes-or-no question) cannot stop before it, and is left.
    const asks = sentences.slice(0, -1).filter((sentence) => sentence.endsWith('?') || IMPERATIVE_ASK.test(sentence));
    for (const asked of sentences.slice(0, -1).filter((sentence) => sentence.endsWith('?'))) {
      if (!asks.some((ask) => ask !== asked)) continue;
      const words = contentWords(asked);
      if (!words.length) continue;
      const answering = choices.find((choice) => {
        if (choice.index <= field.index || !String(choice.params.question ?? '').includes(asked)) return false;
        const closing = new Set(contentWords(sentencesOf(choice.params.question).pop()));
        return words.filter((word) => closing.has(word)).length / words.length >= 0.8;
      });
      if (answering) hits.push({ index: field.index, message: `${field.kind} (${String(field.params.question).slice(0, 40)}…): its stem asks "${asked}" before its closing sentence, and the choice after it answers that question — a number or equation field stops at its part's first question (playbook, "A choice and the self-check under it are one question"); end this stem before it, and keep it in the choice's` });
    }
  }
  return hits;
}

/*
 * 3. A section table that reprints Appendix L's half-reactions prints its
 *    values (readings of 17.3: its table printed +0.558 for MnO₄⁻ + 2H₂O +
 *    3e⁻ ⟶ MnO₂ + 4OH⁻ where Appendix L had been corrected to +0.595,
 *    erratum 3496). Read: every row of a Chemistry page's Markdown table
 *    whose first cell is a half-reaction (an arrow and an electron) that
 *    Appendix L also prints — the species matched, state symbols ignored —
 *    prints in its last cell the appendix's value rounded to the row's own
 *    decimals (17.3's +0.34 for copper, the appendix's +0.337). The appendix
 *    is read from this repository's page.
 */
const APPENDIX_L = 'content/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials.md';
const halfReactionKey = (cell) => pageSkeleton(cell).replace(/\((?:aq|s|l|g)\)/g, '');
const isHalfReaction = (key) => /→/.test(key) && /e-/.test(key);
const potentialOf = (cell) => {
  const match = /^([+-]?)(\d+)(?:\.(\d+))?$/.exec(pageSkeleton(cell));
  return match ? { text: pageSkeleton(cell), value: Number(`${match[1]}${match[2]}.${match[3] ?? ''}`.replace(/\.$/, '')), decimals: (match[3] ?? '').length } : null;
};
let appendixCache = null;
function appendixPotentials(appendix) {
  if (appendix === undefined && appendixCache) return appendixCache;
  const text = appendix ?? readFileSync(new URL(`../../${APPENDIX_L}`, import.meta.url), 'utf8');
  const map = new Map();
  for (const table of pageTables(text).tables) {
    for (const row of table.rows) {
      const key = halfReactionKey(row[0] ?? '');
      const potential = potentialOf(row.at(-1) ?? '');
      if (isHalfReaction(key) && potential && !map.has(key)) map.set(key, potential);
    }
  }
  if (appendix === undefined) appendixCache = map;
  return map;
}
export function sectionPotentialAgreesWithAppendix(text, items, filename = '', { appendix } = {}) {
  if (String(filename).replace(/\\/g, '/').endsWith(APPENDIX_L)) return [];
  const potentials = appendixPotentials(appendix);
  const hits = [];
  const lineStarts = [0];
  for (let at = text.indexOf('\n'); at !== -1; at = text.indexOf('\n', at + 1)) lineStarts.push(at + 1);
  for (const table of pageTables(text).tables) {
    table.rows.forEach((row, index) => {
      const key = halfReactionKey(row[0] ?? '');
      const printed = potentialOf(row.at(-1) ?? '');
      const listed = isHalfReaction(key) && printed && potentials.get(key);
      if (!listed) return;
      // Rounded half away from zero; a row that prints more decimals than
      // the appendix claims a figure the appendix does not have.
      const rounded = Math.sign(listed.value) * Math.round(Math.abs(listed.value) * 10 ** printed.decimals + 1e-9) / 10 ** printed.decimals;
      const agrees = printed.decimals <= listed.decimals && Math.abs(printed.value - rounded) < 1e-12;
      if (!agrees) hits.push({ index: lineStarts[table.line + 1 + index] ?? 0, message: `the table's row for ${String(row[0]).slice(0, 60)} prints ${printed.text} V, and Appendix L prints ${listed.text} V for the same half-reaction — a section table that reprints an appendix row prints the appendix's value, rounded to the row's decimals (17.3 printed +0.558 where Appendix L had been corrected to +0.595)` });
    });
  }
  // A body display whose subscript names a couple (readings of 17.5–17.7:
  // 17.6's rust display printed E°(Fe²⁺/Fe) = −0.44 V, Appendix L's −0.447
  // cut short). Read in the body's math (`pageBody`): `E^\circ_{\ce{X}/\ce{Y}}
  // = value`. The couple is the appendix row whose one species besides the
  // electrons, H⁺ (H₃O⁺), H₂O, and OH⁻ is X on the left and Y on the right;
  // a couple no row prints is not read. The value carries the appendix's
  // figures or more — not rounded as a table row may be, since the display
  // names the appendix's datum: −0.44 for −0.447 is a hit, −0.4470 is not.
  // Where several rows print the couple, agreeing with one is enough.
  const couples = appendixCouples(appendix);
  const body = pageBody(text);
  for (const span of mathSpans(body, { allowNewlines: true })) {
    for (const match of span.tex.matchAll(COUPLE_DISPLAY)) {
      const [, oxidized, reduced, sign, digits] = match;
      const [whole, fraction = ''] = digits.split('.');
      const printed = { text: `${sign === '+' ? '+' : sign ? '−' : ''}${digits}`, value: Number(`${sign && sign !== '+' ? '-' : ''}${whole}.${fraction}`.replace(/\.$/, '')), decimals: fraction.length };
      const only = (side, name) => side.has(name) && [...side].every((other) => other === name || SPECTATORS.has(other));
      const rows = couples.filter((row) => only(row.reactants, species(oxidized)) && only(row.products, species(reduced)));
      if (!rows.length) continue;
      if (rows.some((row) => printed.decimals >= row.potential.decimals && Math.abs(printed.value - row.potential.value) < 1e-12)) continue;
      hits.push({ index: span.index + match.index, message: `the body prints E° for ${pageSkeleton(oxidized)}/${pageSkeleton(reduced)} as ${printed.text} V, and Appendix L prints ${rows.map((row) => `${row.potential.text}`).join(' or ')} V for that couple — a body display that names a couple prints the appendix's value at its figures or more (17.6 printed −0.44 for −0.447)` });
    }
  }
  return hits;
}
const COUPLE_DISPLAY = /E\^(?:\\circ|\{\\circ\})_\{\s*\\ce\{([^{}]*)\}\s*\/\s*\\ce\{([^{}]*)\}\s*\}\s*&?=\s*([+\-−]?)\s*(\d+(?:\.\d+)?)/g;
const SPECTATORS = new Set(['e-', 'H+', 'H2O', 'OH-']);
/** A `\ce` species as one spelling: no carets, braces, states, or coefficient; H₃O⁺ read as H⁺. */
const species = (tex) => {
  const out = String(tex).replace(/\((?:aq|s|l|g)\)/g, '').replace(/[\^{}\s]/g, '').replace(/^\d+(?=[A-Za-z[(])/, '');
  return out === 'H3O+' ? 'H+' : out;
};
let couplesCache = null;
function appendixCouples(appendix) {
  if (appendix === undefined && couplesCache) return couplesCache;
  const text = appendix ?? readFileSync(new URL(`../../${APPENDIX_L}`, import.meta.url), 'utf8');
  const rows = [];
  for (const table of pageTables(text).tables) {
    for (const row of table.rows) {
      const ce = /\\ce\{(.*)\}/.exec(row[0] ?? '');
      const potential = potentialOf(row.at(-1) ?? '');
      if (!ce || !potential || !/->/.test(ce[1])) continue;
      const [left, right] = ce[1].split('->').map((side) => new Set(side.split(/\s\+\s/).map(species).filter((name) => name && name !== 'e-')));
      rows.push({ reactants: left, products: right, potential });
    }
  }
  if (appendix === undefined) couplesCache = rows;
  return rows;
}

/*
 * 3b. A body display that prints a half-reaction with its value beside it
 *     (19.1's example "Activity of the Transition Metals": "Cr₂O₇²⁻ + 14H⁺ +
 *     6e⁻ ⟶ 2Cr³⁺ + 7H₂O +1.33 V", Appendix L's row +1.232 V; December 10,
 *     2026). Read in the body's math: a `\ce{…}` half-reaction (an arrow and
 *     an electron) followed on the same row — nothing between but spaces,
 *     `&`, `\quad`, and an optional `E° =` — by a value in volts. It is
 *     matched to an Appendix L row with the same species and coefficients,
 *     states ignored, H₃O⁺ read as H⁺ + H₂O and the water counted across the
 *     sides (the appendix writes the acid rows with H₃O⁺), or a whole-number
 *     multiple of one. The value agrees when it is the row's value rounded to
 *     the display's own decimals (+1.51 for +1.507) and prints no more
 *     decimals than the row; a half-reaction no row prints is not read
 *     (19.1's TiO₂/Ti²⁺ −0.50 V).
 */
const HALF_DISPLAY = /\\ce\{((?:[^{}]|\{[^{}]*\})*)\}((?:\s|&|\\q?quad\b|\\[,;: ]|~)*)(?:E\^(?:\\circ|\{\\circ\})(?:_\{(?:[^{}]|\{[^{}]*\})*\}|_\\text\{[^{}]*\}|_[A-Za-z])?\s*(?:&\s*)?=\s*)?([+\-−]?)\s*(\d+(?:\.\d+)?)\s*(?:\\[ ,;]|~|\s)*(?:\\text\{\s*V\s*\}|\\mathrm\{V\}|V\b)/g;
/** A half-reaction's `\ce` text as species → net coefficient (left positive, right negative), H₃O⁺ as H⁺ + H₂O; null unless one arrow and an electron. */
function halfReactionTerms(ce) {
  const sides = String(ce).split(/\s*(?:->|<=>|<-->)\s*/);
  if (sides.length !== 2) return null;
  const net = new Map();
  const add = (name, n) => { const v = (net.get(name) ?? 0) + n; if (Math.abs(v) < 1e-9) net.delete(name); else net.set(name, v); };
  sides.forEach((side, at) => {
    for (const term of side.split(/\s+\+\s+/)) {
      const t = term.trim().replace(/\((?:aq|s|l|g)(?:,[^)]*)?\)/g, '').replace(/[{}\s]/g, '');
      const m = /^(\d+(?:\.\d+)?)?(.+)$/.exec(t);
      if (!m) continue;
      const n = Number(m[1] ?? 1) * (at === 0 ? 1 : -1);
      const name = m[2].replace(/\^/g, '').replace(/−/g, '-');
      if (name === 'H3O+') { add('H+', n); add('H2O', n); } else add(name, n);
    }
  });
  return net.has('e-') ? net : null;
}
const sameHalfReaction = (a, b) => {
  if (a.size !== b.size) return false;
  let factor = null;
  for (const [name, n] of a) {
    if (!b.has(name)) return false;
    const r = n / b.get(name);
    if (r <= 0) return false;
    if (factor === null) factor = r; else if (Math.abs(r - factor) > 1e-9) return false;
  }
  return true;
};
let halfRowsCache = null;
function appendixHalfReactions(appendix) {
  if (appendix === undefined && halfRowsCache) return halfRowsCache;
  const text = appendix ?? readFileSync(new URL(`../../${APPENDIX_L}`, import.meta.url), 'utf8');
  const rows = [];
  for (const table of pageTables(text).tables) {
    for (const row of table.rows) {
      const ce = /\\ce\{(.*)\}/.exec(row[0] ?? '');
      const potential = potentialOf(row.at(-1) ?? '');
      const terms = ce && potential ? halfReactionTerms(ce[1]) : null;
      if (terms) rows.push({ terms, potential });
    }
  }
  if (appendix === undefined) halfRowsCache = rows;
  return rows;
}
export function halfReactionDisplayAgreesWithAppendix(text, items, filename = '', { appendix } = {}) {
  if (String(filename).replace(/\\/g, '/').endsWith(APPENDIX_L)) return [];
  const rows = appendixHalfReactions(appendix);
  const hits = [];
  const body = pageBody(text);
  for (const span of mathSpans(body, { allowNewlines: true })) {
    for (const match of span.tex.matchAll(HALF_DISPLAY)) {
      const [, ce, , sign, digits] = match;
      const terms = halfReactionTerms(ce);
      if (!terms) continue;
      const listed = rows.filter((row) => sameHalfReaction(terms, row.terms));
      if (!listed.length) continue;
      const fraction = digits.split('.')[1] ?? '';
      const value = Number(`${sign && sign !== '+' ? '-' : ''}${digits}`);
      const agrees = listed.some(({ potential }) => {
        if (fraction.length > potential.decimals) return false;
        const rounded = Math.sign(potential.value) * Math.round(Math.abs(potential.value) * 10 ** fraction.length + 1e-9) / 10 ** fraction.length;
        return Math.abs(value - rounded) < 1e-12;
      });
      if (agrees) continue;
      const printed = `${sign && sign !== '+' ? '−' : sign === '+' ? '+' : ''}${digits}`;
      hits.push({ index: span.index + match.index, message: `the body prints ${pageSkeleton(ce).slice(0, 60)} at ${printed} V, and Appendix L prints ${listed.map((row) => row.potential.text).join(' or ')} V for that half-reaction — a body display beside an appendix row prints the appendix's value, rounded to the display's decimals (19.1 printed +1.33 for dichromate, the appendix's +1.232)` });
    }
  }
  return hits;
}

/*
 * 4. Every equation the body prints balances (readings of 17.3: its second
 *    example printed Cr + Fe²⁺ ⟶ Cr³⁺ + Fe, the source's print, now written
 *    balanced with a Source note). Read: every `\ce{…}` with one arrow in the
 *    math of the page's body — before `## Practice`, items and the footer
 *    blanked — that check-chem.mjs's equation reader reads (`equationBalance`:
 *    one arrow, every species a formula); one that balances in no reading of
 *    its species is a hit.
 */
const ceGroups = (tex) => {
  const out = [];
  for (const match of tex.matchAll(/\\ce\s*\{/g)) {
    let depth = 1;
    let at = match.index + match[0].length;
    for (; at < tex.length && depth; at += 1) depth += tex[at] === '{' ? 1 : tex[at] === '}' ? -1 : 0;
    out.push({ offset: match.index, body: tex.slice(match.index + match[0].length, at - 1) });
  }
  return out;
};
/** The page's body: before `## Practice`, every shortcode (an item's text included) and the footer blanked. */
export function pageBody(text) {
  const practice = String(text).search(/^##[ \t]+Practice\b/m);
  let body = practice === -1 ? String(text) : String(text).slice(0, practice);
  body = body.replace(/\{\{<\s*(selfcheck|multiplechoice|sortbins)\b[\s\S]*?\{\{<\s*\/\1\s*>\}\}/g, blankPreservingOffsets)
    .replace(/\{\{<[\s\S]*?>\}\}/g, blankPreservingOffsets)
    .replace(/<small>[\s\S]*?<\/small>/g, blankPreservingOffsets);
  return body;
}
// What the page says an equation is not yet: a skeleton (4.1's "(unbalanced)",
// 17.1's "unbalanced") or the start of a balancing (4.2's "Write a balanced
// equation for …" over its skeleton), in the span or the paragraph above it.
const UNBALANCED_SAID = /\bunbalanced\b|\bskeleton\b|\bwrite a balanced\b|\bbalanc(?:e|ing) (?:the|this|it)\b/i;
// A display asked as a reaction that does not occur (19.1's Example "Refining
// Redox": "Why does the reaction not occur as:" over 4Ag + 8CN⁻ ⟶
// 4[Ag(CN)₂]⁻, the display ending in "?"): the display ends in a question
// mark set right after its `\ce{…}` group (5.3's "ΔH° = ?" asks for a
// quantity, not about the equation, and is still read), or the sentence
// right before it — the paragraph's last, ending in a colon — says the
// reaction does not (or cannot) occur.
const ASKED_DISPLAY_END = /\\ce\s*\{(?:[^{}]|\{[^{}]*\})*\}\s*(?:\\text\s*\{\s*\?\s*\}|\?)\s*$/;
const DOES_NOT_OCCUR_SAID = /\b(?:does|do|did|would|could|can|will)(?:n[’']t|(?:\s+[^\s.!?:]+){0,3}?\s+not)\s+(?:occur|happen|take\s+place|proceed|go)\b[^.!?]*:\s*$|\bcannot\s+(?:occur|happen|take\s+place|proceed|go)\b[^.!?]*:\s*$/i;
// A nuclear display (21.2's `\ce{^{212}_{84}Po -> ^{208}_{82}Pb + ^{4}_{2}He}`):
// a species with both prescripts makes the equation nuclear, read by
// check-nuclear.mjs and balanced by mass numbers and atomic numbers — atoms
// are not conserved in it. A nuclide whose atomic number is not its
// element's, or a species missing a number, does not balance either.
const NUCLEAR_DISPLAY = /\^\s*\{?\s*\d+\s*\}?\s*_\s*\{?\s*[+\-−]?\s*\d+\s*\}?\s*(?:[A-Z][a-z]?|[npeαβγ]|\\(?:alpha|beta|gamma))/;
// A chain (21.4's summary `\ce{^{238}_{92}U + ^{1}_{0}n -> ^{239}_{92}U
// ->[\beta^{-}] ^{239}_{93}Np ->[\beta^{-}] ^{239}_{94}Pu}`, the source's print,
// each step's emitted particle over its arrow): each arrow is a step, read
// from the species before it to the species after it. A step whose arrow is
// labeled with a particle (β⁻, α, …, a label that reads as one complete
// species) balances with that particle counted among its products; an
// unlabeled step — or one whose label is no particle — balances as it stands.
// A one-arrow display with no label is read whole, as before. The typed
// answer form still reads one arrow (check-nuclear.mjs).
const CHAIN_ARROW = /(?:-->|->|→|⟶)((?:\[[^\[\]]*\]){0,2})/g;
const balancedReading = (reading) => {
  const sum = (side, key) => side.reduce((total, species) => total + species.coef * species[key], 0);
  const whole = reading.sides.flat().every((species) => !species.missing && !species.wrong);
  const [left, right] = reading.sides;
  return whole && sum(left, 'a') === sum(right, 'a') && sum(left, 'z') === sum(right, 'z');
};
function chainBalance(text) {
  const arrows = [...text.matchAll(CHAIN_ARROW)];
  const segments = [];
  let from = 0;
  for (const arrow of arrows) {
    segments.push(text.slice(from, arrow.index));
    from = arrow.index + arrow[0].length;
  }
  segments.push(text.slice(from));
  for (let i = 0; i < arrows.length; i += 1) {
    const reading = readNuclear(`${segments[i]} -> ${segments[i + 1]}`).readings[0];
    if (!reading) return { read: true, balanced: false };
    const emitted = [...arrows[i][1].matchAll(/\[([^\[\]]*)\]/g)]
      .map((label) => readNuclearSpecies(label[1]))
      .filter((species) => species.length === 1 && !species[0].missing && !species[0].wrong)
      .map(([species]) => species);
    if (!balancedReading({ sides: [reading.sides[0], [...reading.sides[1], ...emitted]] })) return { read: true, balanced: false };
  }
  return { read: true, balanced: true };
}
// An `aligned` row's alignment mark (`\ce{^{239}_{92}U &-> ^{239}_{93}Np + ^{0}_{-1}e}`,
// the Notation table's steps aligned at the arrow) is no species: read as a space.
export function nuclearBalance(body) {
  if (!NUCLEAR_DISPLAY.test(body)) return null;
  const text = String(body).replace(/&/g, ' ').replace(/\\(alpha|beta|gamma)\b/g, '$1').replace(/<-->|<=>|⇌/g, '⇌');
  const arrows = [...text.matchAll(CHAIN_ARROW)];
  if (!text.includes('⇌') && (arrows.length > 1 || arrows.some((arrow) => arrow[1]))) return chainBalance(text);
  const reading = readNuclear(text).readings[0];
  if (!reading) return { read: true, balanced: false };
  return { read: true, balanced: balancedReading(reading) };
}
const balanceOf = (body) => nuclearBalance(body) ?? equationBalance(body);
// The chemical rows of an `aligned` display (4.2's and 17.1's half-reaction
// steps, `\ce{Cr2O7^2- + 14H+ &-> 2Cr^3+ + 7H2O}`; 13.2's equilibria aligned
// at `&<=>` beside their Kc): a `\ce` group aligned at its arrow is a row; a
// group on the next row that opens `{} +` (`&\quad \ce{{} + 2Cr^3+ + 7H2O}`)
// continues the row above it; a row that is nothing but `\ce` groups, plus
// signs, and cell marks (13.2's `\ce{2NH3(g) + 3I2(g)} &\ce{<=>} \ce{N2(g) + 6HI(g)}`)
// is the one equation it prints. A nuclear row is read by the group loop.
export function alignedChemicalRows(tex) {
  const rows = [];
  for (const aligned of String(tex).matchAll(/\\begin\{aligned\}([\s\S]*?)\\end\{aligned\}/g)) {
    let last = null;
    for (const row of aligned[1].split(/\\\\(?:\[[^\]]*\])?/)) {
      const groups = ceGroups(row);
      let rest = row;
      for (const group of groups) rest = rest.replace(`\\ce{${group.body}}`, ' ');
      if (groups.length > 1 && !/[^\s+&]/.test(rest)) {
        const joined = groups.map((group) => group.body).join(' ').replace(/&/g, ' ').replace(/\s+/g, ' ').trim();
        last = null;
        if (/->|<=>|<-->/.test(joined) && !NUCLEAR_DISPLAY.test(joined)) rows.push(joined);
        continue;
      }
      let next = null;
      for (const group of groups) {
        if (last !== null && /^\s*\{\}\s*\+/.test(group.body)) rows[last] += ` ${group.body.replace(/^\s*\{\}/, '')}`;
        else if (/&\s*(?:->|<=>|<-->)/.test(group.body) && !NUCLEAR_DISPLAY.test(group.body)) {
          rows.push(group.body.replace(/&/g, ' '));
          next = rows.length - 1;
        }
      }
      last = next;
    }
  }
  return rows.map((row) => row.replace(/\s+/g, ' ').trim());
}
// A step of the half-reaction method (4.2's list: "Balance all elements
// except oxygen and hydrogen", "Balance oxygen atoms by adding H₂O
// molecules", "Balance hydrogen atoms by adding H⁺ ions", then charge; 17.1's
// "Balance each half-reaction for O by adding H₂O"): a display under a step
// before the charge step shows a half-reaction balanced only so far — the
// skeleton (step 1) in nothing, step 2 in every element but H and O, step 3
// in every element but H, step 4 in every atom. The stage is read from the
// step's own instruction (its italic lead, else its first sentence), and
// only where the sequence goes on — another display follows before the next
// heading or example — so the last row of each sequence, the charge step's,
// and the summed equation are read whole, in atoms and charge.
const BALANCING_STAGES = [
  { said: /\bskelet(?:al|on)\b|^write the (?:two )?half-reactions\b/i, ignore: null, stage: 'the skeleton' },
  { said: /\ball elements except\b/i, ignore: ['H', 'O', 'charge'], stage: 'every element but H and O' },
  { said: /\b(?:oxygen|O)\b(?:\s+atoms)?\s+by adding\b/i, ignore: ['H', 'charge'], stage: 'every element but H' },
  { said: /\b(?:hydrogen|H)\b(?:\s+atoms)?\s+by adding\b/i, ignore: ['charge'], stage: 'every atom' },
];
export function balancingStage(paragraph) {
  const step = String(paragraph).trim().replace(/^\d+\.\s*/, '');
  const lead = (/^\*([^*]+)\*/.exec(step)?.[1] ?? step.split(/(?<=[.:])\s/)[0]).trim();
  return BALANCING_STAGES.find((stage) => stage.said.test(lead)) ?? null;
}
// Does the row balance in every element (and the charge) its stage leaves
// unignored? Each side's species read one way, as the source writes them.
export function stageHolds(row, ignore) {
  if (!ignore) return true;
  const sides = String(row).split(/\s*(?:<-->|<=>|->)\s*/);
  if (sides.length !== 2) return false;
  const totals = [];
  for (const side of sides) {
    const sum = { charge: 0 };
    for (const part of side.split(/\s+\+\s+/)) {
      const [species] = readSpecies(part.trim(), { equation: true });
      if (!species) return false;
      sum.charge += species.charge * species.coef;
      for (const [element, count] of Object.entries(species.atoms)) sum[element] = (sum[element] ?? 0) + count * species.coef;
    }
    totals.push(sum);
  }
  return [...new Set([...Object.keys(totals[0]), ...Object.keys(totals[1])])]
    .every((key) => ignore.includes(key) || Math.abs((totals[0][key] ?? 0) - (totals[1][key] ?? 0)) < 1e-9);
}
const sequenceGoesOn = (body, span) => /^\$\$/.exec(body.slice(span.index + span.length).match(/\$\$|^#{1,6}[ \t]|\*\*Example\b/m)?.[0] ?? '') !== null;
export function bodyEquationBalances(text) {
  const hits = [];
  const body = pageBody(text);
  const spans = mathSpans(body, { allowNewlines: true });
  // A reaction split after its arrow into two inline spans (the phone-width
  // rule, "Notation": `$\ce{^{18}_{8}O + ^{1}_{1}p ->}$ $\ce{^{18}_{9}F + ^{1}_{0}n}$`,
  // 21.3's PET reaction): a span that is one `\ce` group ending in its arrow,
  // followed across white space alone by a span that is one `\ce` group with
  // no arrow, is read as the one equation the two print. A nuclear one is
  // balanced joined; a chemical one is left unread, as each half was before.
  const ONE_GROUP = /^\s*\\ce\s*\{([\s\S]*)\}\s*$/;
  const joinedAt = new Map();
  for (let i = 0; i + 1 < spans.length; i += 1) {
    const [first, second] = [spans[i], spans[i + 1]];
    if (first.display || second.display || /\S/.test(body.slice(first.index + first.length, second.index))) continue;
    const [head, tail] = [ONE_GROUP.exec(first.tex), ONE_GROUP.exec(second.tex)];
    if (!head || !tail || ceGroups(first.tex).length !== 1 || ceGroups(second.tex).length !== 1) continue;
    if (!/(?:->|⟶|→)\s*$/.test(head[1]) || /->|<=>|<-->|⟶|→|⇌/.test(tail[1])) continue;
    joinedAt.set(i, `${head[1]} ${tail[1]}`);
    i += 1;
  }
  for (const [at, span] of spans.entries()) {
    if (joinedAt.has(at - 1)) continue;
    const before = body.slice(0, span.index).trimEnd();
    const paragraph = before.slice(before.lastIndexOf('\n\n') + 1);
    if (UNBALANCED_SAID.test(span.tex) || UNBALANCED_SAID.test(paragraph.replace(/\$\$[\s\S]*?\$\$/g, ''))) continue;
    if (ASKED_DISPLAY_END.test(span.tex.trim()) || DOES_NOT_OCCUR_SAID.test(paragraph)) continue;
    // An equation set in the cells of an array, one `\ce{…}` a cell (18.4's
    // rows of oxidation numbers under "S(s) + O₂(g) ⟶ 2SO₂(s)", the source's
    // print, which no group alone carried): a row that is nothing but `\ce`
    // groups, plus signs, and cell marks is read as the one equation it prints.
    for (const array of span.tex.matchAll(/\\begin\{array\}\{[^}]*\}([\s\S]*?)\\end\{array\}/g)) {
      for (const row of array[1].split(/\\\\/)) {
        const groups = ceGroups(row);
        if (groups.length < 2) continue;
        let rest = row;
        for (const group of groups) rest = rest.replace(`\\ce{${group.body}}`, ' ');
        if (/[^\s+&]/.test(rest)) continue;
        const joined = row.replace(/\\ce\s*\{/g, ' ').replace(/[&}]/g, ' ').replace(/\s+/g, ' ').trim();
        if (!/->|<=>|<-->|⟶|→|⇌/.test(joined)) continue;
        const { read, balanced } = balanceOf(joined);
        if (read && !balanced) hits.push({ index: span.index, message: `the body's equation \`${joined.slice(0, 70)}\`, set across the cells of an array, does not balance in atoms and charge — a displayed reaction is printed balanced, with a Source note where the source's print is not` });
      }
    }
    const stage = balancingStage(paragraph);
    const staged = stage && sequenceGoesOn(body, span) ? stage : null;
    for (const row of alignedChemicalRows(span.tex)) {
      const { read, balanced } = equationBalance(row);
      if (!read || balanced || (staged && stageHolds(row, staged.ignore))) continue;
      if (staged) hits.push({ index: span.index, message: `the body's equation \`\\ce{${row.slice(0, 70)}}\`, a row of an aligned display under a step that balances ${staged.stage}, does not balance in ${staged.stage} — each step's row holds what its step has balanced` });
      else hits.push({ index: span.index, message: `the body's equation \`\\ce{${row.slice(0, 70)}}\`, a row of an aligned display, does not balance in atoms and charge — a displayed reaction is printed balanced (a step of the half-reaction method before its charge step is read for what that step balances; the last row of each sequence and the summed equation, whole), with a Source note where the source's print is not` });
    }
    if (joinedAt.has(at)) {
      const joined = joinedAt.get(at);
      const nuclear = nuclearBalance(joined);
      if (nuclear && !nuclear.balanced) hits.push({ index: span.index, message: `the body's nuclear equation \`\\ce{${joined.slice(0, 70)}}\`, split after its arrow into two spans, does not balance in mass numbers and atomic numbers, or prints an atomic number that is not its element's — a displayed reaction is printed balanced, with a Source note where the source's print is not` });
      continue;
    }
    for (const group of ceGroups(span.tex)) {
      if (!/->|<=>|<-->|⟶|→|⇌/.test(group.body)) continue;
      // A group that is part of an equation printed across several (14.3's
      // "HA(aq) + \ce{H2O(l) <=> H3O+(aq)} + A⁻", 4.1's "\frac{7}{2}\,\ce{O2 -> …}",
      // 17.1's "\ce{3Cu(s) -> 3Cu^2+(aq)} + 6e⁻") is not read alone.
      // An environment's opening (`\begin{aligned}` before its first row) is
      // not part of an equation: its closing brace is not a group's.
      const outsideBefore = span.tex.slice(0, group.offset).replace(/\\[,;:! ]|\\quad|\\qquad/g, ' ').trimEnd().replace(/\\begin\{[a-z*]+\}(?:\{[^{}]*\})?$/, '').trimEnd();
      const outsideAfter = span.tex.slice(group.offset + group.body.length + 5).replace(/^\s*\}/, '').replace(/\\[,;:! ]/g, ' ').trimStart();
      if (/[+}\d]$/.test(outsideBefore) || /^[+\d\\]/.test(outsideAfter) && !/^\\(?:\\|q?quad|text|end)/.test(outsideAfter)) continue;
      const nuclear = nuclearBalance(group.body);
      // A chemical row aligned at its arrow is read above, as a row.
      if (!nuclear && group.body.includes('&')) continue;
      const { read, balanced } = nuclear ?? equationBalance(group.body);
      if (read && !balanced && nuclear) hits.push({ index: span.index, message: `the body's nuclear equation \`\\ce{${group.body.slice(0, 70)}}\` does not balance in mass numbers and atomic numbers, or prints an atomic number that is not its element's — a displayed reaction is printed balanced, with a Source note where the source's print is not` });
      else if (read && !balanced) hits.push({ index: span.index, message: `the body's equation \`\\ce{${group.body.slice(0, 70)}}\` does not balance in atoms and charge — a displayed reaction is printed balanced (17.3's Cr + Fe²⁺ ⟶ Cr³⁺ + Fe, the source's print, is written balanced with a Source note)` });
    }
  }
  return hits;
}

/*
 * 5. A hint that names the arithmetic after its first word (readings of
 *    17.3: "Find which species is oxidized …, then subtract the anode’s …
 *    from the cathode’s" passed, since lints-leaks.mjs reads a hint's
 *    opening word only; playbook "Hints": "Divide the mass by the volume" is
 *    the forbidden shape). Read: an imperative subtract, add, divide, or
 *    multiply that opens a clause anywhere after the hint's first word and
 *    names both operands — "subtract A from B", "add A to B", "add A and B",
 *    "divide A by B", "divide A into B", "multiply A by B", "multiply A and
 *    B". A hint whose opening word is the arithmetic is the opening-word
 *    lint's. Adding a species "to the side" or "to both sides" balances an
 *    equation and is not read.
 *    On a Physics page, vector addition by its named graphical method is the
 *    section's own operation, not the item's arithmetic, and is not read
 *    (December 23, 2026, Physics 1 gate rulings: "add the vectors head to
 *    tail" was read as "add A to B"): "add/subtract the vectors", and any
 *    "add …" that ends "head to tail", "tip to tail", or "tail to tip". A
 *    phrase that prints a number, or names magnitudes, lengths, or
 *    components, is still read.
 */
const OPERATION = /(?:^|[.;:]\s+|,\s*(?:then\s+|and\s+)?|\b(?:then|and)\s+)((subtract|add|divide|multiply)\s+((?:(?![.;:,]|\b(?:from|to|by|into|and)\b)\S+\s*){1,10}?)\b(from|to|by|into|and)\s+([^.;:,]+))/gi;
const PAIRS = { subtract: ['from'], add: ['to', 'and'], divide: ['by', 'into'], multiply: ['by', 'and'] };
const HEAD_TO_TAIL = String.raw`(?:head|tip|tail)[- ]to[- ](?:head|tip|tail)\b`;
const VECTOR_ADDITION = new RegExp(String.raw`\b(?:add|subtract)\s+(?:(?:(?!\b(?:to|from|by|into)\b)[^.;:,])*?\b${HEAD_TO_TAIL}|the\s+(?:two\s+|three\s+)?vectors\b(?:(?!\b(?:then|multiply|divide|add|subtract)\b)[^.;:,])*)`, 'gi');
const withoutVectorAddition = (hint) => hint.replace(VECTOR_ADDITION, (phrase) => (/\d|\b(?:magnitude|length|component)s?\b/i.test(phrase.replace(/_\{?\d+\}?/g, '')) ? phrase : ' '.repeat(phrase.length)));
const OPENING_ARITHMETIC = /^(?:first,?\s+)?(?:multiply|divide|add|subtract|cube|square)\b/i;
export function hintNamesOperation(text, items, filename = '') {
  const hits = [];
  const physics = subjectOf(filename) === 'physics';
  for (const item of items.filter((entry) => entry.kind !== 'selfcheck')) {
    const hint = String(item.params.hint ?? '');
    if (!hint || OPENING_ARITHMETIC.test(hint)) continue;
    for (const match of (physics ? withoutVectorAddition(hint) : hint).matchAll(OPERATION)) {
      const [, phrase, verb, , joint, second] = match;
      if (!PAIRS[verb.toLowerCase()].includes(joint.toLowerCase())) continue;
      if (/^(?:the|each|both|either)\s+sides?\b/i.test(second.trim())) continue;
      // A relative clause is one operand's ("add the electrons that fill its valence s and p orbitals", 7.1).
      if (/\b(?:that|which|who|whose)\b/i.test(match[3])) continue;
      hits.push({ index: item.index, message: `${item.kind} (${String(item.params.question ?? '').slice(0, 40)}…): the hint ${JSON.stringify(phrase.trim())} names the arithmetic and both its operands — a hint names the tool (the equation by name, the rule, the table), never the operation on this item's quantities (playbook "Hints": "Divide the mass by the volume")` });
    }
  }
  return hits;
}

/*
 * 6. A footer quotation that prints a `textin`'s plain-word key (readings of
 *    17.3: its footer quoted “the difference in potential between”, the key
 *    and the accept of a cloze on the page; playbook: a footer prints no key,
 *    and lints-leaks.mjs's footer-key rule reads numbers, formulas, and
 *    equations only). Read: every quotation (“…”, "…") inside the footer
 *    (`<small>…</small>`); a word `textin`'s key or accept member of two or
 *    more words, or of one word of six or more letters, printed whole inside
 *    it (case and the curly apostrophe folded) is a hit, once per quotation.
 *    And unquoted: a footer clause (between semicolons) that names a single
 *    recall or cloze item ("a recall", "a cloze", "a text-recall item", "the
 *    added cloze") printing such a key outside its quotations is a hit, once
 *    per clause. A key elsewhere in the footer is an ordinary word the
 *    footer needs (a figure's name, 1.2's plasma torch, 2.2's electron) and
 *    is not read.
 */
const fold = (text) => String(text).toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();
export function footerQuotesTextinKey(text, items) {
  const hits = [];
  const words = items.filter((item) => item.kind === 'textin' && !item.params.answerForm);
  for (const footer of String(text).matchAll(/<small>[\s\S]*?<\/small>/g)) {
    const quotes = [...footer[0].matchAll(/“([^”]*)”|"([^"]*)"/g)].map((quote) => ({ text: fold(quote[1] ?? quote[2]), index: footer.index + quote.index }));
    const spellingsOf = (item) => [item.params.answer, ...String(item.params.accept ?? '').split('|')].map(fold)
      .filter((spelling) => spelling && (spelling.includes(' ') || /^\p{L}{6,}$/u.test(spelling) || /^\p{L}+(?:-\p{L}+)+$/u.test(spelling) && spelling.length >= 6));
    const holds = (quote, spelling) => new RegExp(`(?<![\\p{L}\\p{N}])${spelling.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\p{N}])`, 'u').test(quote);
    for (const quote of quotes) {
      const keyed = words.map((item) => ({ item, found: spellingsOf(item).find((spelling) => holds(quote.text, spelling)) })).filter((entry) => entry.found);
      if (!keyed.length) continue;
      const [{ item, found }] = keyed;
      hits.push({ index: quote.index, message: `the footer quotes “${quote.text.slice(0, 60)}”, which prints ${JSON.stringify(found)}, the key or an accepted answer of the textin (${String(item.params.question ?? '').slice(0, 40)}…)${keyed.length > 1 ? ` and of ${keyed.length - 1} more` : ''} — name the item by where its sentence is ("a cloze on the second body paragraph's sentence about what may be measured"), never by its words` });
    }
    // Unquoted: a clause that names a single recall or cloze item prints no
    // key outside its quotations either (6.3, 9.4, 10.4, 12.5, 12.7, 14.1,
    // re-review of December 3, 2026: "a recall of the key terms definition
    // of a reaction diagram"). Elsewhere a key is an ordinary word the
    // footer needs (1.2's plasma torch, 7.6's seesaw figure) and is left.
    let at = 0;
    for (const clause of footer[0].split(';')) {
      const start = footer.index + at;
      at += clause.length + 1;
      if (!RECALL_NAMED.test(clause)) continue;
      const unquoted = fold(clause.replace(/“[^”]*”|"[^"]*"/g, ' '));
      const keyed = words.map((item) => ({ item, found: spellingsOf(item).find((spelling) => holds(unquoted, spelling)) })).filter((entry) => entry.found);
      if (!keyed.length) continue;
      const [{ item, found }] = keyed;
      hits.push({ index: start, message: `the footer clause “${fold(clause).slice(0, 60)}…” names a recall or cloze item and prints ${JSON.stringify(found)}, the key or an accepted answer of the textin (${String(item.params.question ?? '').slice(0, 40)}…)${keyed.length > 1 ? ` and of ${keyed.length - 1} more` : ''} — name the item by where its sentence is ("a recall of the Key terms definition of the plot of energy against reaction progress"), never by its key` });
    }
  }
  return hits;
}
const RECALL_NAMED = /\b(?:a|one|the added|added)\s+(?:filler\s+)?(?:text-recall item|recall|cloze)\b/i;

/*
 * 7. Every item asks a different thing (chemistry-inherited.md "Leaks and
 *    each thing once"; re-review of 8.4: two choices of one Check Your
 *    Learning printed its stem word for word, one for σ or π and one for
 *    bonding or antibonding, neither saying which it asked). Read: two items
 *    of one kind whose questions are the same text (whitespace folded) with
 *    no figure between them — "in the figure above" binds each to the
 *    figure before it, so a figure between makes two asks (12.7's pairs of
 *    reaction diagrams); a stem that names no figure binds none, so a
 *    figure between does not part it (14.4's two K₂CO₃ choices). A choice
 *    and its self-check share a stem by rule
 *    and are different kinds. The later item is the hit. A keyed exercise
 *    of the source that repeats a Check Your Learning stands where the
 *    footer says it repeats (chemistry.md "A Check Your Learning item is
 *    not repeated in `## Practice`"; 14.4's K₂CO₃ part, 4.4's Freon-12).
 *    A figure is a `mediafigure` or an `apfigure`, a redrawn graph (December
 *    23, 2026, Physics 1 gate rulings: "in the graph above" under each of
 *    two redrawn graphs is two asks).
 */
const FIGURE = /\{\{<\s*(?:media|ap)figure\b/g;
export function repeatedStem(text, items) {
  const hits = [];
  if (/<small>[^\n]*\brepeat(?:s|ing)\b[^\n]*\bsource/.test(String(text))) return hits;
  const figures = [...String(text).matchAll(FIGURE)].map((match) => match.index);
  const figureBefore = (index) => figures.filter((at) => at < index).length;
  const seen = new Map();
  for (const item of [...items].sort((a, b) => a.index - b.index)) {
    const question = String(item.params.question ?? '').replace(/\s+/g, ' ').trim();
    if (!question) continue;
    // Only a stem that names a figure binds one (14.4's hydronium drawing
    // between its two K₂CO₃ choices binds neither).
    const bound = /\b(?:figure|drawing|diagram|graph|photograph|image|shown)\b/i.test(question) ? figureBefore(item.index) : -1;
    const key = `${item.kind}\u0000${bound}\u0000${question}`;
    const first = seen.get(key);
    if (first === undefined) { seen.set(key, item.index); continue; }
    const line = String(text).slice(0, first).split('\n').length;
    hits.push({ index: item.index, message: `${item.kind} (${question.slice(0, 50)}…): an earlier ${item.kind} (line ${line}) prints this stem word for word, bound to the same figure or to none — two parts of one exercise that ask different things each close with the question they key ("Is the orbital bonding or antibonding?"), and one ask twice is removed (each thing once)` });
  }
  return hits;
}

/*
 * 8. A stem asks its question once (re-review of 17.3, December 3, 2026: its
 *    last choice kept the source's "Is the reaction spontaneous at standard
 *    conditions?" and closed "Is the reaction spontaneous or nonspontaneous
 *    at standard conditions?"; its five siblings print one question). Read:
 *    two question sentences of one stem where every word of the EARLIER is a
 *    word of the LATER (math blanked; four words or more) and nothing is
 *    asked between them — only a parenthesis that says where the data are,
 *    or an equation. The closing a page adds names its options
 *    ("spontaneous or nonspontaneous") and so holds the words of the
 *    yes-or-no question before it; the source's sentence is the one removed.
 *    Not this: a closing that says WHICH of a stem's several asks the item
 *    keys. It is narrower than the sentence it picks from (15.3's "What is
 *    the effect on the amount of CaHPO₄ that dissolves?" after "…the amount
 *    … and the concentrations …?"; 14.3's "Which conjugate acid is the
 *    stronger acid?"), or another part's ask stands between (13.2's "Explain
 *    your answer.", 16.4's "If not, under what temperature conditions …?").
 */
const wordsOfQuestion = (sentence) => blankMath(sentence).toLowerCase().match(/[\p{L}\p{N}₀-₉⁰-⁹⁺⁻]+/gu) ?? [];
const ASKS_NOTHING = /^(?:\(.*\)|(?:\$[^$]*\$\s*)+)[.:;,]?$/;
export function questionAskedTwice(text, items) {
  const hits = [];
  for (const item of items) {
    const question = String(item.params.question ?? '').replace(/\s+/g, ' ').trim();
    // A parenthesis of several sentences is one ("(Take room temperature as
    // 25 °C. Standard reduction potentials are in Appendix L.)", 17.4).
    const sentences = [];
    for (const piece of question.split(/(?<=[.?!][)”’"]?)\s+/)) {
      const open = sentences.length ? sentences[sentences.length - 1] : '';
      const depth = (open.match(/\(/g) ?? []).length - (open.match(/\)/g) ?? []).length;
      if (open.startsWith('(') && depth > 0) sentences[sentences.length - 1] = `${open} ${piece}`;
      else sentences.push(piece);
    }
    const isQuestion = (sentence) => /\?[)”’"]?$/.test(sentence) && !sentence.startsWith('(');
    let found = null;
    for (let i = 0; i < sentences.length && !found; i += 1) {
      if (!isQuestion(sentences[i])) continue;
      const earlier = wordsOfQuestion(sentences[i]);
      if (earlier.length < 4) continue;
      for (let j = i + 1; j < sentences.length; j += 1) {
        if (isQuestion(sentences[j])) {
          const later = new Set(wordsOfQuestion(sentences[j]));
          if (earlier.every((word) => later.has(word))) found = { first: sentences[i], second: sentences[j] };
          break;
        }
        if (!ASKS_NOTHING.test(sentences[j])) break;
      }
    }
    if (found) hits.push({ index: item.index, message: `${item.kind} (${question.slice(0, 40)}…): its stem asks one question twice, with nothing asked between — “${found.first}” and then “${found.second}” — drop the earlier sentence, the source's, and keep the closing question, which names what the item keys (each thing once)` });
  }
  return hits;
}

/*
 * 9. A body sentence that points at a figure below it has a figure below it
 *    (the 17.5–17.7 gate run, December 4, 2026: 17.6's rust passage, whose
 *    source links the statue photograph, is written "as illustrated in the
 *    figure below" for the rust diagram that follows; verify-section passed
 *    the sentence with no figure after it at all). Read in the body only —
 *    an item's stem is bound by the answer ledger — and a figure, photograph,
 *    diagram, or image "below" needs a `mediafigure` or an `apfigure` (a
 *    redrawn graph) after it on the page. Which figure it is stays the
 *    reader's to check. On a Physics page a "below" that takes an object
 *    says where a thing is and points at no figure (December 23, 2026,
 *    Physics 1 gate rulings: "the image is below the axis").
 */
const FIGURE_BELOW = /\b(?:the|a)\s+(?:figure|photograph|diagram|image)s?\b[^.\n]{0,80}?\bbelow\b/gi;
const PLACED_BELOW = /\b(?:is|are|was|were|lies?|sits?|forms?|appears?|falls?|hangs?|located|formed)\b[^.\n]*\bbelow$/i;
const BELOW_OBJECT = /^\s+(?:(?:the|an?|its|each)\s+(?!(?:figure|photograph|diagram|image|graph|text|paragraph|table)\b)\p{L}|(?:sea level|ground|zero)\b)/u;
export function figureBelowResolves(text, items = [], filename = '') {
  const raw = String(text);
  const physics = subjectOf(filename) === 'physics';
  const hits = [];
  for (const match of pageBody(raw).matchAll(FIGURE_BELOW)) {
    const after = raw.slice(match.index + match[0].length);
    if (physics && PLACED_BELOW.test(match[0]) && BELOW_OBJECT.test(after)) continue;
    if (!/\{\{<\s*(?:media|ap)figure\b/.test(after)) {
      hits.push({ index: match.index, message: `"${match[0].slice(0, 60)}" points at a figure below, and no figure follows it on the page — put the figure after the sentence, or name the one it means by its place` });
    }
  }
  return hits;
}

export const CH17_LINTS = Object.freeze({
  'figure-below-resolves': figureBelowResolves,
  'question-asked-twice': questionAskedTwice,
  'repeated-stem': repeatedStem,
  'upright-state-in-textin-stem': uprightStateInTextinStem,
  'number-field-asks-choice': numberFieldAsksChoice,
  'section-potential-agrees-with-appendix': sectionPotentialAgreesWithAppendix,
  'half-reaction-display-agrees-with-appendix': halfReactionDisplayAgreesWithAppendix,
  'body-equation-balances': bodyEquationBalances,
  'hint-names-operation': hintNamesOperation,
  'footer-quotes-textin-key': footerQuotesTextinKey,
});

/**
 * Measured December 3, 2026 (whole book): upright-state-in-textin-stem — 77
 * stems on 11 pages (chapters 4, 5, 6, 8, 12, 13, Knowledge Check 12–15),
 * swept the same day, then on.
 */
export const CH17_LINTS_ON = Object.freeze(['figure-below-resolves', 'question-asked-twice', 'repeated-stem', 'upright-state-in-textin-stem', 'section-potential-agrees-with-appendix', 'body-equation-balances', 'number-field-asks-choice', 'hint-names-operation', 'footer-quotes-textin-key', 'half-reaction-display-agrees-with-appendix']);
/*
 * Measured December 3, 2026 (whole book, gate round 2): number-field-asks-choice
 * — 6 stems on 6 pages (1.6 L392 and L583, 5.2 L400, 6.1 L441, 8.4 L289,
 * 16.4 L734), none on 17.3; swept the same day (each fill-in stops at the
 * question it keys, a footer clause each), then on. Narrowed the same day:
 * 1.6's two were not defects (each stem's only ask is the choice's yes-or-no
 * question, the number its working; their stems are the source's again), so
 * a hit needs an ask of the field's own beside the choice's question;
 * re-measured with 1.6 restored, 0.
 */
/*
 * Measured December 10, 2026 (whole book, 140 Chemistry pages, before the
 * chapter 19 pages existed): half-reaction-display-agrees-with-appendix — 0
 * hits; it reads 18.5's Cl₂, Br₂, and I₂ displays (each the appendix row at
 * two decimals; a changed value is a hit). On.
 */
/*
 * Measured December 3, 2026 (whole book, readings of 17.3):
 * section-potential-agrees-with-appendix — 0 hits (36 of 17.3's 37 rows are
 * Appendix L rows and agree; the +0.558 replayed on 17.3 fails), on.
 * body-equation-balances — 13 hits before the page's own words were read
 * (six skeletons marked "unbalanced" in 4.1 and 17.1, 4.2's skeleton under
 * "Write a balanced equation for", four groups of an equation printed across
 * several \ce groups in 4.1, 14.3, 14.7, 17.1); 0 after; 577 of the book's
 * 703 body equations read. On.
 * hint-names-operation — 4 hits; two in 7.1 were one operand holding "and"
 * ("the electrons that fill its valence s and p orbitals"), read out; 2
 * remain, both 9.3 ("then divide the mass by the moles", "then divide it by
 * the mass of one empirical-formula unit"); swept the same day (the
 * definition of molar mass; how many empirical-formula units make one
 * molecule), then on.
 * footer-quotes-textin-key — 6 quotations on 4 pages (6.1 L460 “the
 * blackbody figure above”; 6.5 L343 “first ionization potential” and “1st
 * ionization energy”; 7.6 L990 “tetrahedral” and “tetrahedral geometry”, 11
 * items; 11.5 L218 “(shown in the drawing of a Cottrell precipitator
 * below)”); swept the same day (each clause describes the change without
 * printing the key or accept), then on.
 * Widened December 3, 2026 (re-review of 6.1, whose footer printed the
 * cloze's key "blackbody" unquoted, in its figure-alt clause): a key printed
 * as a whole word anywhere in a footer — 25 hits on 12 pages after 6.1's fix, most an
 * ordinary word the footer needs (figure names, "the mass of the electron"),
 * so the unquoted reading is narrowed to a clause naming a single recall or
 * cloze item: 6 hits (6.3, 9.4, 10.4, 12.5, 12.7, 14.1), each a filler named
 * by its key-term; swept the same day (each named by its definition's or
 * sentence's subject), 0. 6.1's figure-alt clause is not such a clause and
 * was rewritten by hand.
 */
/*
 * Measured December 3, 2026 (whole book, re-review of 8.4): repeated-stem —
 * 2 hits before 8.4 was fixed (8.4 L110, the bonding-or-antibonding choice,
 * now closing with its question as the σ-or-π choice does; 14.4 L320, the
 * exercise's K₂CO₃ part, which repeats the salts Check Your Learning's first
 * part, as the source does, with a footer clause). 14.4's repeat is the
 * playbook's own exception, so the lint reads the footer for it: 0, and on.
 */
/*
 * Measured December 3, 2026 (whole book, re-review of 17.3):
 * question-asked-twice — as first written (every word of the shorter of two
 * questions in the longer) 17 stems, 13 of them a closing that says which
 * of a stem's several asks the item keys (12.6, 13.2, 14.3, 15.1, 15.2,
 * 15.3, 16.4), which is the house form; narrowed to an earlier question
 * whose words the later holds with nothing asked between: 4 (17.3 L356;
 * 16.4 L373, L670, L911). Swept the same day (the earlier sentence left
 * out, a footer clause each page), then on.
 */
/*
 * Measured December 4, 2026 (whole book, the 17.5–17.7 gate run):
 * figure-below-resolves — 0 hits on 123 pages (every body "figure … below"
 * of the book has a figure after it); on.
 */
/*
 * Widened December 12, 2026 (hardening run after Sections 21.3–21.4):
 * body-equation-balances reads the chemical rows of an `aligned` display
 * aligned at `&->` or `&<=>`, which no reading had read — 69 rows on 6
 * pages (4.1, 4.2, 13.2, 17.1, 17.2), a continuation row `{} + …` joined to
 * its row and 13.2's row of groups aligned at `&\ce{<=>}` read as one. Read
 * whole, 32 of them fail, every one a step of the half-reaction method
 * before its charge step (4.2's two examples, 17.1's two: the skeleton,
 * then every element but H and O, then every element but H, then every
 * atom, eight rows each); read for what the step's instruction says it has
 * balanced, 0, the charge steps' rows, the multiplied rows, and the summed
 * equations read whole.
 * No row was a trailing-cell mis-read, a mis-counted electron, or a true
 * imbalance.
 */
