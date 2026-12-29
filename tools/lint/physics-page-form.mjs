/**
 * Nine forms a Physics page is held to, five asked for by the readings of
 * Chapter 3 (December 24, 2026), two by the checkers of Chapter 4, one by
 * those of Chapter 6, which is on for every book, and one by those of Chapter 7:
 *
 *   averageBarHits      the bar of an average is `\overline{v}`; `\bar{v}`
 *                       draws a short macron the book does not use
 *   positiveDirection   a closing that takes a direction as positive says so
 *                       one way: "with upward as the positive direction"
 *   footerCountHits     a count in the footer from ten up is in figures
 *                       ("13 items"); "powers of ten" is no count
 *   answerNoteHits      a Source note about a model answer stands INSIDE it;
 *                       after the `selfcheck` or `followup` it is read before
 *                       the item is answered, and its answer is not on the page
 *   followupValueHits   a follow-up's model answer prints its exercise's
 *                       result as the exercise's own fill-in takes it: "0.12 s"
 *                       above a field that answers 0.12 with "enter it to
 *                       three significant figures" teaches the figures twice
 *   stemFigureHits      an exercise that stands directly under a figure, in
 *                       Practice or on a Chapter Review page, names it ("in
 *                       the figure above"): unnamed, the figure is no part of
 *                       the item's ledger identity or its blind-solve packet
 *   rereadSentenceHits  a hint names the subsection, never the one sentence
 *   cutClauseHits       a rubric clause is a statement: it is not cut off
 *                       before the object of its last word ("an acceleration
 *                       of at most"), and it does not open on "which"
 *   purposeClauseHits   nor on "to" and a verb, what a thing is for without
 *                       the thing
 *
 * `physicsPageFormHits(text, items, filename)` runs all but `cutClauseHits`
 * and `purposeClauseHits`; lints-leaks.mjs runs those two itself, on every
 * book's pages. Measured
 * December 26, 2026 over the library: stemFigureHits 0 of Physics' 14 figures
 * (about 50 on finished pages of other books, most of them pictures the stem
 * does not need); rereadSentenceHits 2 in Physics, one hint of Section 1.5
 * printed twice (the life sciences' rule is another: there a hint may name
 * the sentence). cutClauseHits, December 27, 2026: 1 in Physics, 4.5's "which
 * grows in proportion to the time"; no clause of any book cut off after its
 * preposition; the other books' 41 clauses that opened on "which" were reworded
 * that day, and the lint reads every book. The first five, measured on the
 * whole book the same day: averageBarHits, positiveDirection, and
 * followupValueHits 0; footerCountHits 5, on finished pages (1.3 twice, 2.2,
 * 2.4, Appendix B); answerNoteHits 1 (the Chapter 2 Review page).
 */
import { checkAnswer } from '../../assets/js/lib/math/check-answer.mjs';
import { maskCode, shortcodes } from '../lib/content.mjs';
import { figureLikeBlocks, referencesContext } from '../lib/exercise-context.mjs';
import { graderOptionsFor } from '../lib/grader-options.mjs';
import { readPlain, readWords } from '../lib/rubric-run.mjs';
import { checkpointLines } from './chemistry-ch13b.mjs';

const squash = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();
const sentencesOf = (question) => squash(question).split(/(?<=[.?!][)”’"]?)\s+/);

export function averageBarHits(text) {
  return [...String(text).matchAll(/\\bar(?![a-zA-Z])/g)].map((m) => ({ index: m.index, message: 'the average bar is `\\overline{…}` (`$\\overline{v}$`) — `\\bar` draws a short macron over the letter, and the book has one bar' }));
}

export function positiveDirection(items) {
  return items.flatMap((item) => sentencesOf(item.params?.question)
    .filter((sentence) => /^\(?(?:Enter|Choose|Select)\b/.test(sentence) && /\bas (?:the )?positive\b/i.test(sentence) && !/\bwith (?:[^,.;]+ )as the positive direction\b/.test(sentence))
    .map((sentence) => ({ index: item.index, message: `${item.kind}: the closing ${JSON.stringify(sentence)} takes a direction as positive in its own words — write "…, with <the direction> as the positive direction."` })));
}

const TENS = '(?:twen|thir|for|fif|six|seven|eigh|nine)ty';
const FROM_TEN = `(?:ten|eleven|twelve|(?:thir|four|fif|six|seven|eigh|nine)teen|${TENS}(?:-(?:one|two|three|four|five|six|seven|eight|nine))?)`;
const FOOTER_COUNT = new RegExp(`(?<!\\b(?:powers? of|base|nearest|factors? of) )\\b${FROM_TEN}\\b(?= [\\p{L}“])(?! times\\b)`, 'giu');
export function footerCountHits(text) {
  return [...String(text).matchAll(/<small>[\s\S]*?<\/small>/g)].flatMap((footer) => {
    // Quoted words are the source's.
    const said = footer[0].replace(/“[^”]*”/g, (quote) => `“${' '.repeat(quote.length - 2)}”`);
    return [...said.matchAll(FOOTER_COUNT)].map((m) => ({ index: footer.index + m.index, message: `the footer spells out the count "${squash(said.slice(m.index, m.index + 40))}…" — a count from ten up is in figures` }));
  });
}

const NAMES_ANSWER = /\b(?:the|this|its) model answer\b|\bmodel answers?\b|\bthis answer\b|\bthe answer above\b/i;
export function answerNoteHits(text) {
  const src = String(text);
  const hits = [];
  for (const close of src.matchAll(/\{\{<\s*\/(selfcheck|followup)\s*>\}\}/g)) {
    let at = close.index + close[0].length;
    // Every note of the run that stands directly after it.
    for (let note = /^\s*\n(\*Source note:\*[^\n]*)/.exec(src.slice(at)); note; note = /^\s*\n(\*Source note:\*[^\n]*)/.exec(src.slice(at))) {
      const named = NAMES_ANSWER.exec(note[1]);
      const index = at + note[0].length - note[1].length;
      if (named) hits.push({ index, message: `the Source note after the ${close[1]} speaks of "${named[0]}", which the learner has not revealed — put it inside the model answer, before \`===CHECKS===\`` });
      at += note[0].length;
    }
  }
  return hits;
}

/* ---- a follow-up's value against its exercise's field ---------------------- */

const SUPER = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-' };
/** Math and prose flattened to one spelling: `$172.80\ \text{m}$` and "172.80 m"; `\text{m/s}^2` and "m/s²". */
const plain = (value) => String(value ?? '')
  .replace(/\\(?:text|mathrm)\{([^{}]*)\}/g, '$1').replace(/\\(?:left|right)(?![a-zA-Z])/g, '')
  .replace(/\\[ ,;:!]|~/g, ' ').replace(/\\times\s*/g, '× ').replace(/\\cdot\s*/g, '·')
  .replace(/\^\{?(-?\d+)\}?/g, '^$1').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, (run) => `^${[...run].map((c) => SUPER[c]).join('')}`)
  .replace(/\$/g, '').replace(/−/g, '-').replace(/[ \t]+/g, ' ');
const MEASURED = /(?<![\d.\w^])([+-]?\d[\d,]*(?:\.\d+)?)(?: ?× ?10\^(-?\d+))? ?((?:[a-zA-ZΩμ°%][a-zA-Zμ]*)(?:\^-?\d+)?(?:[/·][a-zA-ZΩμ]+(?:\^-?\d+)?)*)/gu;
const measures = (value) => [...plain(value).matchAll(MEASURED)].map(([written, numeral, power, unit]) => {
  const digits = numeral.replace(/,/g, '').replace(/^\+/, '');
  return { written: written.trim(), typed: power ? `${digits}\\times10^{${power}}` : digits, value: Number(digits) * 10 ** Number(power ?? 0), unit };
});
/** Two writings of one result: 0.12 and 0.120, 172.80 and 173. The next quantity of a problem is farther off than this. */
const SAME_RESULT = 0.02;

export function followupValueHits(text, items, filename) {
  const hits = [];
  const book = graderOptionsFor(filename);
  const fillins = items.filter((item) => item.kind === 'fillin' && item.params?.answer);
  for (const box of shortcodes(String(text), 'followup')) {
    for (const check of shortcodes(String(box.inner ?? ''), 'selfcheck')) {
      const lead = sentencesOf(check.params.question)[0];
      if (lead.split(' ').length < 5) continue;
      const printed = measures(String(check.inner ?? '').split(/^[ \t]*===CHECKS===/m)[0]);
      for (const item of fillins.filter((entry) => sentencesOf(entry.params.question)[0] === lead)) {
        const { answer, answerForm: form, answerMode: mode, accept, question } = item.params;
        const [key] = measures(item.params.answerDisplay);
        if (!key || !key.value) continue;
        const near = printed.filter((entry) => entry.unit === key.unit && Math.abs(entry.value - key.value) <= SAME_RESULT * Math.abs(key.value));
        const graded = near.map((entry) => {
          try { return { ...entry, verdict: checkAnswer(entry.typed, answer, { form, mode, accept, question, ...book }) }; } catch { return { ...entry, verdict: 'invalid' }; }
        });
        // A working that ends at its unrounded value and then gives the rounded
        // one prints the result as the field takes it (3.53 (c): "172.8 m (173 m …)").
        if (!graded.length || graded.some((entry) => entry.verdict === 'correct')) continue;
        hits.push({ index: box.index, message: `followup: its model answer prints "${graded[0].written}", which its exercise's own fill-in (key ${answer}) grades \`${graded[0].verdict}\` — print the result to the figures the field takes, and say in a Source note what the source prints` });
      }
    }
  }
  return hits;
}

/* ---- a stem's figure, and a hint's sentence -------------------------------- */

const EXERCISES = ['multiplechoice', 'fillin', 'textin', 'selfcheck', 'sortbins', 'graphplot'];
export function stemFigureHits(text, filename) {
  const src = maskCode(String(text));
  const exercises = EXERCISES.flatMap((kind) => [...shortcodes(src, kind)].map((sc) => ({ kind, ...sc }))).sort((a, b) => a.index - b.index);
  const review = /\/chapter-review\.md$/.test(String(filename));
  return figureLikeBlocks(src, { exerciseSpans: exercises }).filter((block) => block.kind !== 'table').flatMap((block) => {
    if (!review && [...src.slice(0, block.index).matchAll(/^## (.+)$/gm)].pop()?.[1].trim() !== 'Practice') return [];
    const item = exercises.find((entry) => entry.index >= block.end);
    // A follow-up's opening tag is no text between the two.
    if (!item || src.slice(block.end, item.index).replace(/\{\{<\s*followup\s*>\}\}/, '').trim()) return [];
    if (referencesContext({ kind: item.kind, params: { question: item.params.question } })) return [];
    return [{ index: item.index, message: `${item.kind}: it stands directly under a figure its question does not name — say where the figure is ("as in the figure above"), so that the reader looks and the figure goes with the item to the ledger and the blind solve` }];
  });
}

const REREAD_SENTENCE = /\b(?:re-?read|look (?:again )?at|go back to)\b(?:(?!\bsubsection (?:the|that|which|whose)\b)[^.?!]){0,60}?\bsentences?\b/i;
export function rereadSentenceHits(items) {
  return items.flatMap((item) => {
    const said = REREAD_SENTENCE.exec(squash(item.params?.hint));
    return said ? [{ index: item.index, message: `${item.kind}: the hint sends the learner to one sentence ("${said[0]}") — name the subsection, and the question to ask of it` }] : [];
  });
}

/* ---- a rubric clause that is no statement ---------------------------------- */

/**
 * The words a clause may not be cut off after, beside those `danglingCheckpoint`
 * (chemistry-ch13b.mjs) refuses wherever they end one ("to", "of", "the",
 * "than", …). These can end a sound clause — "the block the string pulls on",
 * "the ball the hand acts on" — so each is refused only where the model answer
 * goes on, with no stop between, to the words it governs: "where the rock is
 * thrown from | as the origin" (4.3) governs nothing after it. A word that is
 * as often an adverb is left out: "the block slides down" stands without "the
 * incline" (down, up, off, over, through, across, along, around, above, below).
 */
const GOVERNS = /(?:^|\s)(at (?:most|least)|at|in|on|by|from|into|onto|upon|between|among|against|towards?|within|without|during|per|as|its|their|his|her|every|whose|which)[\s.,;:]*$/i;
const GOVERNED = /^[^\S\n]*(?!(?:as|at|in|on|by|for|from|to|with|and|or|but|so|if|because|since|while|when|where|until|unless|that|which|than|not|is|are|was|were|has|have|had|does|do|can|will|would|must|may)\b)[(\p{L}\p{N}+−]/iu;
/**
 * "which is less than that of the truck", "in which the net force is zero",
 * "whose mass is 2 kg": the thing it speaks of is in the words before it.
 * Any preposition may stand first ("the axis about which it turns", "the
 * path along which the force acts"): eleven were listed until December 28,
 * 2026, and a clause that opened on another passed.
 */
const RELATIVE = /^(?:(?:about|above|across|after|against|along|among|around|at|before|behind|below|beneath|beside|between|beyond|by|during|for|from|in|inside|into|near|of|off|on|onto|outside|over|past|per|through|throughout|to|towards?|under|until|upon|via|with|within|without) )?(?:which|who|whom|whose)\b/i;

/** Every place `clause` has in `model` as a run of words: the text before it and the text after it, as read. */
function placesOf(clause, model) {
  const plain = readPlain(model);
  const words = [...plain.matchAll(/(?:k\u0302|[\p{L}\p{N}+−])+/gu)];
  const needle = readWords(clause).join('');
  const places = [];
  for (let from = 0; needle && from < words.length; from++) {
    let run = '';
    for (let to = from; to < words.length && run.length < needle.length; to++) {
      run += words[to][0].toLowerCase();
      if (run === needle) places.push({ before: plain.slice(0, words[from].index), after: plain.slice(words[to].index + words[to][0].length) });
    }
  }
  return places;
}

export function cutClauseHits(text) {
  const src = String(text);
  return checkpointLines(src).flatMap(({ index, line, group }) => {
    const places = placesOf(line, src.slice(src.lastIndexOf('>}}', group) + 3, group));
    if (!places.length) return []; // lints.mjs refuses a clause that is no run of the answer
    const last = GOVERNS.exec(line)?.[1];
    // A stop, a dash, or a new line ends what the word could govern.
    if (last && places.every(({ after }) => GOVERNED.test(after))) {
      return [{ index, message: `checkpoint "${line}" is cut off after "${last}" — the model answer goes on "${squash(places[0].after).slice(0, 40)}": copy the run through the thing "${last}" speaks of` }];
    }
    const opens = RELATIVE.exec(line)?.[0];
    // "Which of the two is heavier does not matter." opens a sentence of its own.
    if (opens && places.every(({ before }) => before.trim() && !/[.?!:][)”’"]?\s*$|\n\s*$/.test(before))) {
      return [{ index, message: `checkpoint "${line}" opens on "${opens}" and does not say what it speaks of — start the run at the words before it ("${squash(places[0].before).slice(-40)}"), or give the model answer a sentence of its own there` }];
    }
    return [];
  });
}

/* ---- a rubric clause that is only a purpose --------------------------------- */

/** "to uncover", "to regenerate"; not the preposition of "to a stationary observer" or "to its midpoint". */
const INFINITIVE = /^to (?!(?:an?|the|this|that|these|those|its|his|her|their|our|your|my|one|two|three|each|every|both|all|any|some|either|another|other|what|which|whom|whose|it|them|us|you|me|him)\b)[a-z]+\b/i;

/**
 * A clause that opens, in mid-sentence, on "to" and a verb says what something
 * is FOR and not what ("to uncover the fundamental mechanisms that underlie
 * every phenomenon", 1.1): the run starts at the thing that does it. A comma
 * brings the statement after it ("to balance the acid, the respiration rate
 * goes up"), and a purpose that is the whole answer has no words before it to
 * take; both stand.
 *
 * On for Physics since December 27, 2026, when its one clause (1.1) was
 * reworded, and for every book since later that day, when the 30 of four
 * finished books were (Anatomy and Physiology 11, Microbiology 1, Biology 6,
 * Chemistry 12).
 * Its twin, a clause that opens on "it" or "they" with no noun before it, was
 * measured the same day and is not written, which Derek decided that day: 24
 * in Physics and 280 in the other books. Each of Physics' is the source's own sentence, or
 * half of one, whose noun the stem or the clause above names ("they are
 * orthogonal").
 */
export function purposeClauseHits(text) {
  const src = String(text);
  return checkpointLines(src).flatMap(({ index, line, group }) => {
    if (!INFINITIVE.test(line) || /,\s/.test(line)) return [];
    const places = placesOf(line, src.slice(src.lastIndexOf('>}}', group) + 3, group));
    if (!places.length || !places.every(({ before }) => before.trim() && !/[.?!:][)”’"]?\s*$|\n\s*$/.test(before))) return [];
    return [{ index, message: `checkpoint "${line}" says only what something is for — start the run at the words before it ("${squash(places[0].before).slice(-40)}")` }];
  });
}

export function physicsPageFormHits(text, items, filename) {
  return [
    ...averageBarHits(text), ...positiveDirection(items), ...footerCountHits(text), ...answerNoteHits(text), ...followupValueHits(text, items, filename),
    ...stemFigureHits(text, filename), ...rereadSentenceHits(items),
  ];
}
