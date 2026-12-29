/**
 * A page's footer does not state what a multiple choice is keyed to.
 *
 * The note under such an item says that the page keys a different option and
 * sends the learner to the footer for the reasoning, and fifteen footers of
 * the life-sciences books gave the key there ("is re-keyed from the source's
 * "osteocytes" to "osteogenic cells"", "is keyed **B**, "a beaver damming a
 * river upstream,""). They were reworded on December 29, 2026
 * (docs/authoring-playbook.md, "Neither the note nor the footer prints a key
 * of the page"). An option's words alone are no statement of the key: a term
 * list, a figure, or the module's own sentence prints them for another reason
 * (`footerOptionKey`, lints-leaks.mjs), so what is read is the clause that
 * gives them AS the key.
 *
 * Read: each clause of the `Changes:` text (cut at its semicolons and
 * sentence ends) that speaks of keying, a form of "key" other than "key
 * term". It states the key of an item when
 * - the item's `answer` stands where the clause says what the item is keyed
 *   to: after "to", "as", "keyed", "keys", or "the key is", directly, or
 *   behind an option's letter or an article, or, in quotation marks, behind
 *   up to six words with no mark but a comma between them ("to the second
 *   option, "…""); in quotation marks right after "its key" or "the keyed
 *   option"; or before "is keyed" or "is the key";
 * - or the letter of the item's own option stands there ("keyed **C**",
 *   "keys C", "to option B").
 *
 * The source's key is allowed, in words ("from the source's "alveoli"") and
 * by its letter ("the module's own printed key of A", "the source keys D"),
 * where the source is the subject. So is the keyed option's word in a clause
 * that names it otherwise ("not from osteogenic cells").
 *
 * Not read: a key given in other words ("keyed to the larger gland"), which
 * is a reader's to find, and an option written as mathematics
 * (`footerOptionKey` reads those, whatever the clause says).
 *
 * On for every book and every multiple choice, with a Source note under the
 * item or not. The reading was written for the corrected items of the
 * life-sciences books; run over all 6,211 multiple choices of the books it
 * found two more footers that gave an answer, and nothing else: Anatomy and
 * Physiology 1.7 (a self-check's key, "X-rays", which is also a choice's) and
 * Calculus Volume 1, 4.5 ("keyed “False,”" of an exercise the page asks yes
 * or no). The rule is the core's for every book, so the lint is too.
 * `statedChoiceKeys` reads only the items with a note under them unless
 * `noted` is false; `node tools/lint/footer-text-key-report.mjs --stated`
 * lists what the lint refuses. On December 29, 2026, before the rewording:
 * 15 clauses on 13 pages under the corrected items, and 2 more over every
 * book; after it, none.
 */
import { shortcodes } from '../lib/content.mjs';
import { noteUnder } from './choice-note.mjs';

/** The page's last `<small>` footer: `{ start, end, body }`, or null. */
export function footerOf(text) {
  const footer = [...String(text).matchAll(/<small>([\s\S]*?)<\/small>/g)].at(-1);
  return footer ? { start: footer.index, end: footer.index + footer[0].length, body: footer[1] } : null;
}

/** The footer's `Changes:` text cut at its semicolons and sentence ends: `[{ index, text }]`. */
export function changesClauses(text) {
  const footer = footerOf(text);
  const label = footer ? footer.body.indexOf('Changes:') : -1;
  if (label === -1) return [];
  const from = label + 'Changes:'.length;
  const body = footer.body.slice(from);
  const at = footer.start + '<small>'.length + from;
  const found = [];
  let start = 0;
  for (const cut of [...body.matchAll(/(?<=;)\s+|(?<=[a-z)”"*`]\.)\s+(?=[A-Z*“"])/g), { index: body.length, 0: '' }]) {
    const clause = body.slice(start, cut.index);
    if (clause.trim()) found.push({ index: at + start + clause.search(/\S/), text: clause.trim() });
    start = cut.index + cut[0].length;
  }
  return found;
}

const KEYING = /\b(?:re-?)?key(?:s|ed|ing)?\b(?![\s-]+(?:terms?|concepts?|equations?)\b)/i;

/** Text as the comparison reads it: one kind of quotation mark and of hyphen, no emphasis, single spaces, lower case. */
const plain = (text) => String(text ?? '').replace(/[“”«»]/g, '"').replace(/[‘’]/g, "'").replace(/[\u2010-\u2015]/g, '-')
  .replace(/[*`]/g, '').replace(/\s+/g, ' ').trim();
const escaped = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** What a key follows: "keyed to", "keyed", "keys", "the key is", and, once the clause has spoken of the key, any "to" or "as". */
const GIVES = String.raw`\b(?:to|as|(?:re-?)?key(?:ed|s|ing)(?: (?:to|as))?|(?:key|answer)(?: [\p{L}']+){0,2} is)`;
const LETTER_FIRST = String.raw`(?:[\s,:]+(?:option )?\(?[a-h]\)?)?`;
const ARTICLE = String.raw`(?:(?:the|an?) )?`;
const DIRECTLY = String.raw`${LETTER_FIRST}[\s,:]+["(]*${ARTICLE}["(]*`;
/** …or up to six words before a quotation, none of them a word that turns to the source's option or to another thing. */
const QUOTED = String.raw`(?:,? (?!(?:from|source(?:'s)?|not|no|than|instead|with|without|on|in|for|by)\b)[\p{L}'-]+){1,6},? "${ARTICLE}`;

/** Whether the words before a form of "key" make it the source's ("the module's printed solution keys D") or a noun's ("the keyed unit", "option order and keys"). */
function notThePages(before, gives) {
  const subject = before.split(/[,;:()"]|\b(?:page|item)\b/).at(-1);
  if (/^(?:re-?)?keys\b/i.test(gives)) return /\b(?:source|module|solution|OpenStax|book)\b/i.test(subject) || /(?:\band|,|\bthe|\bits)\s*$/i.test(before);
  if (/^(?:re-?)?keyed\b/i.test(gives)) return /\b(?:source|module|OpenStax)(?:'s)?(?: [\p{L}']+)?[\s-]*$/iu.test(subject) || (/\b(?:the|its|an?|each|one|\p{L}+'s)\s*$/iu.test(before) && !/ (?:to|as)$/i.test(gives));
  return false;
}

/** What follows a key set without quotation marks: the end of a phrase, not more of one ("answer is no effect", "a yes-or-no question"). */
const ENDS = /^(?:["”.,;:)]|\s*$|\s+(?:-|\(|(?:rather|instead|not|because|since|for|as|where|and|with|by|under|above|below)\b))/i;

/** Whether `clause`, in `plain` form, gives the words `answer` as a key. */
function givesWords(clause, answer) {
  const words = escaped(plain(answer).replace(/\.$/, '').replace(/^(?:the|an?) /i, ''));
  if (!/\p{L}{2}/u.test(words)) return false;
  // (An option is quoted with its own capitals, its first letter aside: "NO", the gas, is no "no".)
  const same = (written) => written.slice(1) === words.replace(/\\(?=.)/g, '').slice(1);
  for (const match of clause.matchAll(new RegExp(`(${GIVES})(?=(?:${DIRECTLY}|${QUOTED})(${words})(?![\\p{L}\\p{N}])([^]*))`, 'giu'))) {
    const before = clause.slice(0, match.index);
    if (!same(match[2]) || !ENDS.test(match[3])) continue;
    if (/^(?:to|as)$/i.test(match[1]) ? KEYING.test(before) : !notThePages(before, match[1])) return true;
  }
  // "its key, "…"", "the keyed option "…""; the source's own is not the page's.
  for (const match of clause.matchAll(new RegExp(String.raw`\bkey(?:ed (?:option|choice|answer))?,? "${ARTICLE}(${words})(?![\p{L}\p{N}])`, 'giu'))) {
    if (same(match[1]) && !/\b(?:(?:source|module|OpenStax)'s(?: \p{L}+){0,2}|printed)\s*$/iu.test(clause.slice(0, match.index))) return true;
  }
  return new RegExp(String.raw`(?<![\p{L}\p{N}])${words}[.,]?"?(?:,| (?:is|are|becomes)(?: now)?) (?:keyed|(?:the|its) (?:page's )?key)\b(?! (?:unchanged|kept|and))`, 'iu').test(clause);
}

/** The words by which `clause` gives option `letter` as the page's key, or null. Two letters ("keyed C, D") key no one option. */
function givesLetter(clause, letter) {
  const named = String.raw`option \(?(?:${letter}|${letter.toLowerCase()})\)?`;
  const alone = String.raw`(?![\p{L}\p{N}']|,? (?:and |or )?[A-H](?![\p{L}\p{N}']))`;
  for (const match of clause.matchAll(new RegExp(String.raw`\b(?:((?:re-?)?key(?:ed|s)(?: (?:to|as))?) (?:${named}|\(?${letter}\)?)|to ${named})${alone}`, 'gu'))) {
    if (match[1] && notThePages(clause.slice(0, match.index), match[1])) continue;
    return match[0];
  }
  return null;
}

/**
 * Every clause of the page's footer that states the key of a multiple choice:
 * `[{ item, index, clause, stated }]`, `stated` 'words' or the letter's words.
 * `noted`: only items with a Source note directly under them, or a predicate
 * of its own.
 */
export function statedChoiceKeys(text, { noted = true } = {}) {
  const clauses = changesClauses(text).filter((clause) => KEYING.test(clause.text)).map((clause) => ({ ...clause, plain: plain(clause.text) }));
  if (!clauses.length) return [];
  const reads = typeof noted === 'function' ? noted : (item) => !noted || noteUnder(text, item.end) !== null;
  return [...shortcodes(text, 'multiplechoice')].filter((item) => item.params.mode !== 'graph' && item.params.answer && reads(item)).flatMap((item) => {
    const at = item.inner.split('\n').map((line) => line.trim()).filter(Boolean).indexOf(item.params.answer.trim());
    return clauses.flatMap((clause) => {
      const stated = givesWords(clause.plain, item.params.answer) ? 'words' : at === -1 ? null : givesLetter(clause.plain, String.fromCharCode(65 + at));
      return stated ? [{ item, index: clause.index, clause: clause.text, stated }] : [];
    });
  });
}

/** `(text) → [{ index, message }]`, for a page of any book: every multiple choice, corrected or not. */
export function footerChoiceKey(text) {
  return statedChoiceKeys(text, { noted: false }).map(({ item, index, clause, stated }) => {
    const corrected = noteUnder(text, item.end) !== null;
    const advice = corrected
      ? 'the note under the item sends the learner here for the reasoning; name the source\'s key, say that the page keys a different option, and give the reason without the option\'s words or letter'
      : 'a footer names an item by where it is or by what it asks, never by its answer; say what was done to the item without the option\'s words or letter';
    return {
      index,
      message: `the footer states ${stated === 'words' ? `${JSON.stringify(item.params.answer.slice(0, 60))} as` : `${JSON.stringify(stated)},`} the key of the ${corrected ? 'corrected ' : ''}multiple choice on line ${text.slice(0, item.index).split('\n').length} ("${(item.params.question || '?').slice(0, 50)}…"): ${JSON.stringify(clause.slice(0, 160))} — ${advice} (docs/authoring-playbook.md, "Neither the note nor the footer prints a key of the page")`,
    };
  });
}
