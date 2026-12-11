/**
 * Chemistry lints the chapter 20 readings asked for (December 10, 2026). The
 * same shape as chemistry-ch19.mjs: each is a function of one page's text and
 * its items (`kind`, `params`, `inner`, `index`, `end`), returning
 * `[{ index, message }]`. `CH20_LINTS` names each; `CH20_LINTS_ON` lists the
 * ones lints-leaks.mjs runs on a Chemistry page. A lint named in `CH20_LINTS`
 * and not in `CH20_LINTS_ON` is measured and awaits its sweep.
 *
 * The third reading — a drawing self-check under a source answer that hedges
 * ("There are several sets of answers; one is:") takes the Sample-answer
 * form — needs the source's words, which a page lint cannot see: it is the
 * keys gate's (tools/verify/verify-source-keys.mjs
 * `hedgedDrawingWithoutSample`).
 */
import { readPlain } from '../lib/rubric-run.mjs';
import { normalizeText } from '../../assets/js/lib/text/check-text.mjs';
import {
  CELL_CLOSING, CELL_CLOSING_LONG, CHARGE_CLOSING, CONFIGURATION_CLOSING, HYBRID_CLOSING, ORDERING_CLOSING, QUANTUM_CLOSING,
  directlyAboveLeak, numericKey,
} from './lints-leaks.mjs';

/* ---------------------------------------------------------------------------
 * 1. A rubric checkpoint that lowercases a chemical symbol. A `===CHECKS===`
 * clause is a run of the model answer's words, capitals not compared
 * (playbook "Selfchecks"); only a clause's first ordinary word is
 * lowercased. A formula, a symbol, or a bond written between symbols keeps
 * its print: 20.1's "a ch₃ group …", "in br₂", "five o=c=o molecules", "an
 * existing c–h bond" printed wrong symbols in the rendered checklist
 * (consistency reading of chapter 20, finding 1). Read: the clause's words
 * as printed (`readPlain`, subscripts as digits) against a run of the model
 * answer's that matches without case; a word of that run that is a symbol
 * or formula — element symbols with any counts, "CH3", "Br2", "O", "Cl" —
 * and that the clause prints in another case is a hit. The clause's first
 * word is held only where it is plainly a formula (a digit, or two
 * capitals), since "An existing …" opens a clause as "an existing …".
 */
const wordsAsPrinted = (text) => readPlain(text).match(/[\p{L}\p{N}+−]+/gu) ?? [];
const SYMBOLS = /^(?:[A-Z][a-z]?\d*)+[+−]?$/;
const isSymbolic = (word, first) => SYMBOLS.test(word) && (!first || /\d/.test(word) || (word.match(/[A-Z]/g) ?? []).length >= 2);

/** The words of `clause` whose case a run of `model` contradicts on a symbol: `[{ clause, model }]`, or [] (no run, or a run in the right case). */
export function lowercasedSymbols(clause, model) {
  const mine = wordsAsPrinted(clause);
  const theirs = wordsAsPrinted(model);
  if (!mine.length) return [];
  const lower = (word) => word.toLowerCase();
  let best = null;
  for (let at = 0; at + mine.length <= theirs.length; at += 1) {
    if (!mine.every((word, k) => lower(word) === lower(theirs[at + k]))) continue;
    const slips = mine.flatMap((word, k) => (word !== theirs[at + k] && isSymbolic(theirs[at + k], k === 0) ? [{ clause: word, model: theirs[at + k] }] : []));
    if (!slips.length) return [];
    if (!best) best = slips;
  }
  return best ?? [];
}

export function rubricLowercasedSymbol(text, items) {
  const hits = [];
  for (const item of items) {
    if (item.kind !== 'selfcheck') continue;
    const [model, rubric] = String(item.inner ?? '').split(/^[ \t]*===CHECKS===[ \t]*$/m);
    if (rubric === undefined) continue;
    for (const clause of rubric.split('\n').map((line) => line.trim()).filter(Boolean)) {
      const slips = lowercasedSymbols(clause, model);
      if (!slips.length) continue;
      const at = item.index + String(text).slice(item.index).indexOf(clause);
      hits.push({ index: at >= item.index ? at : item.index, message: `selfcheck: the rubric clause ${JSON.stringify(clause)} prints ${slips.map((slip) => `"${slip.clause}" for the model answer's "${slip.model}"`).join(', ')} — a clause starts lowercase only at its first ordinary word; a formula, a symbol, or a bond between symbols keeps its case (playbook "Selfchecks")` });
    }
  }
  return hits;
}

/* ---------------------------------------------------------------------------
 * The family of an item: the parts of one exercise, read as the
 * consecutive-questions rule of lints.mjs reads them — adjacent items (only
 * blank lines, or a figure, between) with the same lead-in up to its colon,
 * or the same stem up to its closing sentence (a form's typing closing set
 * aside) — and, beside those, adjacent items whose stems share a run of
 * eight or more words: a lead-in the page restates in its own order (20.1's
 * printed 17, "… the isomer of C₈H₁₈ used as the standard of 100 for the
 * gasoline octane rating …" in both parts).
 */
const FORM_CLOSINGS = () => [CELL_CLOSING_LONG, CELL_CLOSING, CHARGE_CLOSING, CONFIGURATION_CLOSING, HYBRID_CLOSING, ORDERING_CLOSING, QUANTUM_CLOSING];
const squeezed = (text) => String(text ?? '').split(/\s+/).filter(Boolean).join(' ');
const leadInOf = (question) => {
  const text = String(question ?? '');
  const colon = text.indexOf(':');
  const lead = colon === -1 ? '' : squeezed(text.slice(0, colon));
  return lead.split(' ').length >= 4 ? lead : '';
};
const withoutFormClosing = (text) => {
  let rest = text;
  for (let found = true; found;) {
    found = false;
    for (const closing of FORM_CLOSINGS()) {
      if (rest.endsWith(` ${closing}`)) { rest = rest.slice(0, -closing.length - 1); found = true; }
    }
  }
  return rest;
};
const sharedStemOf = (question) => {
  const text = withoutFormClosing(squeezed(question));
  const cut = Math.max(text.lastIndexOf('. ', text.length - 2), text.lastIndexOf('? ', text.length - 2));
  const stem = cut === -1 ? '' : text.slice(0, cut + 1);
  return stem.split(' ').length >= 8 ? stem : '';
};
const SHARED_RUN = 8;
/** A stem's first sentence, links read as their text: the run is the exercise's own lead, not an appendix parenthesis two exercises share. */
const firstSentence = (question) => {
  const text = squeezed(String(question ?? '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1'));
  return (/^[\s\S]*?[.?!](?=\s|$)/.exec(text) || [text])[0];
};
function sharesRun(a, b, run = SHARED_RUN) {
  const one = normalizeText(String(a ?? '')).split(' ').filter(Boolean);
  const two = ` ${normalizeText(String(b ?? '')).split(' ').filter(Boolean).join(' ')} `;
  for (let at = 0; at + run <= one.length; at += 1) {
    if (two.includes(` ${one.slice(at, at + run).join(' ')} `)) return true;
  }
  return false;
}
const BETWEEN_PARTS = /^(?:\s|\{\{<\s*mediafigure\b[^]*?\{\{<\s*\/mediafigure\s*>\}\})*$/;
const QUESTION_KINDS = new Set(['fillin', 'multiplechoice', 'textin', 'selfcheck', 'sortbins', 'graphplot']);

/**
 * The families of a page: arrays of two or more items, each in page order,
 * with `how` — 'lead-in' where the consecutive-questions rule links every
 * pair, 'shared-run' where a pair is linked only by a shared run of words.
 */
export function exerciseFamilies(text, items) {
  const src = String(text);
  const asked = items.filter((item) => QUESTION_KINDS.has(item.kind) && item.params?.question);
  const families = [];
  let current = null;
  for (let k = 0; k < asked.length; k += 1) {
    const item = asked[k];
    const prev = asked[k - 1];
    let link = null;
    if (prev && prev.end !== undefined && BETWEEN_PARTS.test(src.slice(prev.end, item.index))) {
      const [p, q] = [prev.params.question, item.params.question];
      if ((leadInOf(q) && leadInOf(q) === leadInOf(p)) || (sharedStemOf(q) && sharedStemOf(q) === sharedStemOf(p))) link = 'lead-in';
      else if (sharesRun(firstSentence(p), firstSentence(q))) link = 'shared-run';
    }
    if (link) {
      current.items.push(item);
      if (link === 'shared-run') current.how = 'shared-run';
    } else {
      if (current && current.items.length > 1) families.push(current);
      current = { items: [item], how: 'lead-in' };
    }
  }
  if (current && current.items.length > 1) families.push(current);
  return families;
}

/* ---------------------------------------------------------------------------
 * 2. A stem that prints a sibling's key. Within one family, a later item's
 * stem does not print an earlier sibling's key — a text-in's or a multiple
 * choice's, a name or formula of four or more characters (a number key is
 * out of scope): 20.1's printed 17(b), "Isooctane, 2,2,4-trimethylpentane,
 * is the isomer …", under 17(a) keyed 2,2,4-trimethylpentane (checker of
 * 20.1). The leak lint reads only the item directly above, and only its
 * stem, hint, and options against the key BELOW; this reads the other way.
 * A key the sibling's own stem already prints is no tell. Read with the leak
 * lint's own normalisation (`directlyAboveLeak`, the grader's spellings).
 */
export function stemPrintsSiblingKey(text, items) {
  const hits = [];
  const seen = new Set();
  for (const family of exerciseFamilies(text, items)) {
    for (let later = 1; later < family.items.length; later += 1) {
      const item = family.items[later];
      for (const sibling of family.items.slice(0, later)) {
        if (sibling.kind !== 'textin' && sibling.kind !== 'multiplechoice') continue;
        const key = String(sibling.params.answer ?? '').trim();
        if (key.replace(/\s+/g, '').length < 4 || /^(?:yes|no|true|false)\.?$/i.test(key) || numericKey(normalizeText(key))) continue;
        const keyed = sibling.kind === 'textin' ? sibling : { kind: 'textin', params: { answer: key } };
        if (directlyAboveLeak({ kind: 'textin', params: { question: sibling.params.question } }, keyed)) continue;
        const leak = directlyAboveLeak({ kind: 'textin', params: { question: item.params.question } }, keyed);
        if (!leak) continue;
        // A choice's key printed beside another of its options is not
        // singled out: 9.6's lettered self-check lists every condition the
        // choice above offers.
        if (sibling.kind === 'multiplechoice') {
          const others = String(sibling.inner ?? '').split('\n').map((option) => option.trim()).filter((option) => option && option !== key);
          if (others.some((option) => directlyAboveLeak({ kind: 'textin', params: { question: item.params.question } }, { kind: 'textin', params: { answer: option } }))) continue;
        }
        const id = `${item.index} ${leak.member ?? key}`;
        if (seen.has(id)) continue;
        seen.add(id);
        hits.push({ index: item.index, message: `${item.kind}: the stem prints ${JSON.stringify(leak.member ?? key)}, the key of an earlier part of the same exercise (${sibling.kind} "${String(sibling.params.question).slice(0, 50)}…") — the learner reads it before or after answering that part; restate the stem so it does not name the compound the earlier part asks for (playbook "Stems")` });
      }
    }
  }
  return hits;
}

export const CH20_LINTS = Object.freeze({
  'rubric-lowercased-symbol': rubricLowercasedSymbol,
  'stem-prints-sibling-key': stemPrintsSiblingKey,
});

/**
 * The lints lints-leaks.mjs runs on a Chemistry page. Measured December 10,
 * 2026 on every Chemistry page:
 *   rubric-lowercased-symbol — 0 hits (20.1's twelve clauses, lines 579–836
 *     of its first draft, were fixed by its author first). On.
 *   stem-prints-sibling-key — 1 hit, 15.1's reagent exercise ("What
 *     reagent might be used to separate the ions …"), whose part (b)
 *     mixture "SO₄²⁻ and Cl⁻" is the source's own and follows (a) keyed
 *     SO₄²⁻: a
 *     reorder or a ruling, the parent's to decide. Off until it is settled
 *     (20.1's printed 17(b), the case that asked for it, was fixed in round 1).
 * A lint goes on by adding its name to this list.
 */
export const CH20_LINTS_ON = Object.freeze(['rubric-lowercased-symbol']);
