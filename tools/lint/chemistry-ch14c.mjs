/**
 * Chemistry lints the readings of 14.3–14.7 asked for (December 1, 2026).
 * The same shape as the sibling modules: each lint is a function of one
 * page's text (code and comments masked, as lints-leaks.mjs hands it) and
 * its items (`kind`, `params`, `inner`, `closed`, `index`, `end`) returning
 * `[{ index, message }]`; `CH14C_LINTS` names each, and `CH14C_LINTS_ON`
 * lists the ones lints-leaks.mjs runs, each measured on the whole of
 * `content/` before it went on.
 *
 *   1. hint-prints-key-word — a text-recall item whose key has two or more
 *      words, where the hint prints one of the key's content words (14.4's
 *      "ICE table" cloze, its hint "just before its table").
 *   2. percent-closing-wording — a fill-in whose closing sentence asks for a
 *      percent without the house words "as a number, without the percent
 *      sign".
 *   3. hint-plain-molar-unit — a hint that prints a number and a plain `M`
 *      where prose writes `*M*`.
 *   4. generic-species-upright-in-body — `\ce{HA}`, `\ce{A-}`, `\ce{B}`,
 *      `\ce{HB+}` (and `\text{HA}`) in body math: an unnamed species is
 *      italic in the body, upright only in an item.
 *   5. answer-graded-opening — a Source note that opens "the answer graded
 *      here is" with anything but "not the one the source prints".
 *   6. heading-depth-off-source — a body heading whose title is a CNXML
 *      `<section>`'s, at another depth than the CNXML nests it (14.3's
 *      "Ternary Acids and Bases" set `###` under a sibling). Reads the pinned
 *      module through data/openstax/source-map.json; a page with no mapped
 *      module, or a checkout without the bundle, is not read.
 */

import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { mathSpans } from '../lib/content.mjs';

const labelOf = (item) => `${item.kind} (${String(item.params.question ?? '').slice(0, 40)}…)`;

// ---- 1. a hint that prints a word of a multi-word key -----------------------

/**
 * Words too common to give a key away. A content word is four letters or
 * more and not one of these.
 */
export const STOPWORDS = new Set(`
  that this these those with from have has had which their there they them than then into onto each more most
  other some such only also been were what when where will would does done your yours very much many same both
  either neither about above below after before between over under while because through during without within
  upon just like make makes made being here thus
`.trim().split(/\s+/));

/** The content words of a key: four letters or more, not a stopword, lowercased. */
export function contentWords(key) {
  return [...new Set(String(key ?? '').toLowerCase().split(/[^\p{L}]+/u)
    .filter((w) => w.length >= 4 && !STOPWORDS.has(w)))];
}

/** Does `text` print `word` as a word, its plural or singular included? */
export function printsWord(text, word) {
  const stem = word.replace(/(?:es|s)$/, '');
  const forms = [word, `${word}s`, `${word}es`, stem].filter((f) => f.length >= 4);
  const re = new RegExp(`(?<![\\p{L}])(?:${[...new Set(forms)].join('|')})(?![\\p{L}])`, 'iu');
  const m = re.exec(String(text ?? ''));
  return m ? m[0] : null;
}

/*
 * 1. A hint never prints the key (playbook "Hints"); for a key of two or
 * more words, one of its content words printed by the hint gives the rest
 * away ("ICE table" under "just before its table", 14.4). Text-recall items
 * only; a one-word key is the leak rules' (lints-leaks.mjs).
 */
export function hintPrintsKeyWord(text, items) {
  const hits = [];
  for (const item of items) {
    if (item.kind !== 'textin') continue;
    const key = String(item.params.answer ?? '').trim();
    // An equation or a rate law is a form, not words: "rate = k[A]²" opens
    // every rate law, and the hint that says "rate" names the quantity asked.
    if (key.split(/\s+/).length < 2 || /[=⟶⇌→]/.test(key) || ['equation', 'rate-law', 'formula'].includes(item.params.answerForm)) continue;
    for (const word of contentWords(key)) {
      const printed = printsWord(item.params.hint, word);
      // A word the stem prints is no leak: 2.7's "hydrogen bromide" is asked of HBr.
      if (!printed || printsWord(item.params.question, word)) continue;
      hits.push({
        index: item.index,
        message: `${labelOf(item)}: the hint prints "${printed}", a word of the key ${JSON.stringify(key)} — a hint names where to look or what to ask, never a word of a key of two or more words (14.4's "ICE table" under "just before its table"; playbook "Hints")`,
      });
      break;
    }
  }
  return hits;
}

// ---- 2. the percent closing --------------------------------------------------

export const PERCENT_WORDING = 'as a number, without the percent sign';

/** The sentence of a stem, after its first, that asks for a percent, or null. */
export function percentClosing(question) {
  const sentences = String(question ?? '').trim().split(/(?<=[.?!])\s+/);
  return sentences.slice(1).find((s) => /^(?:Enter|Type|Give|Write)\b[^.?!]*\bpercent(?:age)?\b/i.test(s) || /\bas a percent(?:age)?\b/i.test(s)) ?? null;
}

/*
 * 2. A percent is keyed bare with the stem naming it ("Enter the percent
 * yield as a number, without the percent sign"; playbook "A percent"). The
 * book's closings all carry those words; a fill-in that asks for a percent
 * in its closing without them is refused.
 */
export function percentClosingWording(text, items) {
  return items.filter((item) => item.kind === 'fillin').flatMap((item) => {
    const closing = percentClosing(item.params.question);
    if (!closing || String(item.params.question).includes(PERCENT_WORDING)) return [];
    return [{
      index: item.index,
      message: `${labelOf(item)}: its closing ${JSON.stringify(closing.slice(0, 60))} asks for a percent without the house words — "Enter the percent yield ${PERCENT_WORDING}." (playbook "A percent")`,
    }];
  });
}

// ---- 3. a hint's molar unit --------------------------------------------------

/** A number and a plain molar unit (`0.10 M`, `5.3 mM`), outside math, where prose writes `*M*`. */
const PLAIN_MOLAR = /[\d⁰-⁹]\s?(?:m|µ)?M(?![\p{L}\d*])/gu;
const withoutMath = (s) => String(s ?? '').replace(/\$[^$]*\$/g, (m) => ' '.repeat(m.length));

/*
 * 3. The molar unit after a number is `*M*` in prose and stems (playbook
 * "The molar unit after a number is `*M*` in prose and stems"); a hint is
 * prose.
 */
export function hintPlainMolarUnit(text, items) {
  const hits = [];
  for (const item of items) {
    const m = PLAIN_MOLAR.exec(withoutMath(item.params.hint));
    PLAIN_MOLAR.lastIndex = 0;
    if (!m) continue;
    hits.push({
      index: item.index,
      message: `${labelOf(item)}: the hint prints "${String(item.params.hint).slice(Math.max(0, m.index - 8), m.index + m[0].length)}" — the molar unit after a number is \`*M*\` in prose, a hint included ("0.30 *M*", "5.3 m*M*"; playbook "The molar unit after a number is \`*M*\` in prose and stems")`,
    });
  }
  return hits;
}

// ---- 4. an unnamed species in body math ---------------------------------------

/**
 * An unnamed species set upright inside math: `\ce{HA}`, `\ce{A-}`,
 * `\ce{B}`, `\ce{HB+}`, `\ce{BH+}`, a state allowed, and `\text{HA}` or
 * `\mathrm{HA}` (an upright `A` or `B` alone in `\text` is a unit, the
 * ampere, and not read).
 */
export const UPRIGHT_GENERIC = /\\ce\{\s*(?:HA|A\^?-|B|HB\^?\+|BH\^?\+)\s*(?:\((?:aq|s|l|g)\))?\s*\}|\\(?:text|mathrm)\{\s*(?:HA|HB|BH)\s*\}/g;

/*
 * 4. An unnamed species is upright in an item and its table's headings,
 * italic in the body (playbook "Notation", "An unnamed species (A, BC) is
 * upright in an item and its table's headings, italic in the body"): 14.3
 * and 14.6 write `[HA]`, `[A^-]`, `B(\text{aq})`, `[HB^+]`. Math outside
 * every item is read.
 */
export function genericSpeciesUprightInBody(text, items) {
  const inItem = (index) => items.some((item) => index >= item.index && index < (item.end ?? item.index));
  const hits = [];
  for (const span of mathSpans(text)) {
    if (inItem(span.index)) continue;
    for (const m of span.tex.matchAll(UPRIGHT_GENERIC)) {
      hits.push({
        index: span.index,
        message: `\`${m[0]}\`: an unnamed species in the body is italic math, \`[HA]\`, \`[A^-]\`, \`B(\\text{aq})\`, \`[HB^+]\` — upright \`\\ce{…}\` only inside an item (playbook "Notation", "An unnamed species (A, BC) is upright in an item and its table's headings, italic in the body")`,
      });
    }
  }
  return hits;
}

// ---- 5. "the answer graded here" opens only a corrected key's note ---------------

export const GRADED_HERE_OPENING = '*Source note:* the answer graded here is not the one the source prints';
const GRADED_HERE = /^\*Source note:\* the answer graded here is\b(?! not the one the source prints)[^\n]{0,60}/gm;

/*
 * 5. "the answer graded here is not the one the source prints" is the ONE
 * opening for a corrected key (playbook "Source defects and Source notes");
 * a note that opens "the answer graded here is …" any other way ("is the
 * value the source prints", "is not exactly the one") is refused. Whether a
 * note that opens right stands over a disclosed deviation is the register's
 * question, read in tools/verify/verify-source-keys.graded-notes.test.mjs.
 */
export function answerGradedOpening(text) {
  return [...String(text).matchAll(GRADED_HERE)].map((m) => ({
    index: m.index,
    message: `"${m[0].slice(0, 80)}…": "the answer graded here is …" opens only the note for a corrected key, and in one form, "${GRADED_HERE_OPENING} …" — a key that is the source's needs no note, and another departure takes its own fixed sentence (playbook "Source defects and Source notes")`,
  }));
}

// ---- 6. a heading's depth follows the CNXML's nesting ---------------------------

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const headingTitle = (s) => String(s).replace(/<[^>]+>/g, '').replace(/\$[^$]*\$/g, '').replace(/[*_`]/g, '')
  .normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

/**
 * Each CNXML `<section>` title, read as a heading title, and the depths it
 * is nested at (1 for a top-level section). A title is a section's when it
 * is the first element inside it; a title used twice (12.4's "First-Order
 * Reactions", a section and a half-life subsection) keeps both depths.
 */
export function sectionDepths(cnxml) {
  const depths = new Map();
  let depth = 0;
  for (const m of String(cnxml).matchAll(/<section\b[^>]*>\s*(?:<title>([\s\S]*?)<\/title>)?|<\/section>/g)) {
    if (m[0].startsWith('</')) { depth -= 1; continue; }
    depth += 1;
    if (!m[1]) continue;
    const title = headingTitle(m[1]);
    if (!depths.has(title)) depths.set(title, new Set());
    depths.get(title).add(depth);
  }
  return depths;
}

/**
 * The body headings (`##` depth 1, `###` depth 2, `####` depth 3, up to the
 * Summary, Key equations, Key terms, or Practice, whose headings are the
 * page's) whose title is a CNXML section's at another depth.
 */
export function headingDepthsOff(text, cnxml) {
  const depths = sectionDepths(cnxml);
  const hits = [];
  const end = /^## (?:Summary|Key equations|Key terms|Practice)\b/m.exec(text)?.index ?? text.length;
  for (const m of String(text).slice(0, end).matchAll(/^(#{2,4}) ([^\n]+)$/gm)) {
    const want = depths.get(headingTitle(m[2]));
    const got = m[1].length - 1;
    if (!want || want.has(got)) continue;
    const at = [...want].sort()[0];
    hits.push({
      index: m.index,
      message: `"${m[0]}": the source nests the section "${m[2]}" at depth ${at}, a \`${'#'.repeat(at + 1)}\` heading, where the page sets it at depth ${got} — a section heading sits where the CNXML nests it (14.3's "Ternary Acids and Bases", a top-level section of the source, had been set \`###\` under its sibling)`,
    });
  }
  return hits;
}

let sourceMap;
/** The pinned CNXML of the page `filename` maps to, or null (no entry, or no bundle checked out). */
export function mappedCnxml(filename) {
  const local = String(filename).replace(/\\/g, '/').replace(/^.*?(?=content\/)/, '');
  sourceMap ??= JSON.parse(readFileSync(path.join(repositoryRoot, 'data/openstax/source-map.json'), 'utf8'));
  const entry = sourceMap.sections.find((s) => s.localPath === local);
  const bundle = entry && sourceMap.bundles[entry.bundle] && path.join(repositoryRoot, 'sources/openstax', path.basename(sourceMap.bundles[entry.bundle].repository));
  const file = bundle && path.join(bundle, 'modules', entry.moduleId, 'index.cnxml');
  return file && existsSync(file) ? readFileSync(file, 'utf8') : null;
}

/* 6. Read through the source map: (text, items, filename). */
export function headingDepthOffSource(text, items, filename = '') {
  const cnxml = filename ? mappedCnxml(filename) : null;
  return cnxml ? headingDepthsOff(text, cnxml) : [];
}

export const CH14C_LINTS = Object.freeze({
  'hint-prints-key-word': hintPrintsKeyWord,
  'percent-closing-wording': percentClosingWording,
  'hint-plain-molar-unit': hintPlainMolarUnit,
  'generic-species-upright-in-body': genericSpeciesUprightInBody,
  'answer-graded-opening': answerGradedOpening,
  'heading-depth-off-source': headingDepthOffSource,
});

/*
 * Measured December 1, 2026 on the whole of content/ (the lints read a
 * chemistry page only; the other books for the count):
 * hint-prints-key-word: 2 in the book (2.7's "hydrogen bromide" under "a
 * compound of hydrogen", 2.7's "binary acid" under "on naming acids"), 18
 * before the equation, rate-law, and stem narrowing; both hints rewritten
 * (each with its family), then 0; on.
 * percent-closing-wording: 1 in the book (10.6's titanium fill-in, "Enter
 * the percent by mass of titanium."), given the house words, then 0; on.
 * hint-plain-molar-unit: 0 in the book (1 in Precalculus, "5 M&Ms"); on.
 * generic-species-upright-in-body: 0 (14.3 and 14.6 write them italic); on.
 * answer-graded-opening: 1 (4.2's "is not exactly the one the source
 * prints" over a key widened to any state of
 * Ca(OH)₂), rewritten as the widened key's fixed sentence, then 0; on.
 * heading-depth-off-source: 0 on the 75 mapped chemistry pages (219 body
 * headings matched a CNXML section title; 5 before a title used twice kept
 * both its depths and the Practice block's headings were left unread); on.
 */
export const CH14C_LINTS_ON = Object.freeze(['hint-prints-key-word', 'percent-closing-wording', 'hint-plain-molar-unit', 'generic-species-upright-in-body', 'answer-graded-opening', 'heading-depth-off-source']);
