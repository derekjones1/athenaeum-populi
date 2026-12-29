/**
 * Physics' titled boxes, the box counts of its footer, and the sentence that
 * gives the value of g (docs/subjects/physics.md; decided December 24, 2026,
 * Derek).
 *
 *   titled-box-shape   (every book) a `titledbox` has the source's title and
 *                      a body, and is none of the boxes that stay callouts
 *   titled-callout     (a Physics section) an info callout that opens with a
 *                      bold title is one of those boxes, and otherwise a
 *                      `titledbox`
 *   box-footer         (Physics) the footer says how many boxed equations and
 *                      how many titled boxes the page keeps
 *   gravity-sentence   (Physics) `Use $g$ = 9.80 m/s².` is written one way,
 *                      stands where a datum stands, before the ask, and is
 *                      on no item that prints its own value, asks for g, or
 *                      finds 9.8 m/s² (a self-check's model answer is read
 *                      for it)
 *   gravity-footer     (Physics) the footer names the added sentence where an
 *                      item carries it, and only there
 *
 * `physicsBoxHits(text, items, filename)` runs those the page's book is held
 * to and returns `[{ index, message }]`. tools/lint/lints-leaks.mjs calls it.
 *
 * Measured December 24, 2026 on every page of content/: 0 hits. The two pilot
 * pages keep 6 and 9 boxed equations, and each footer already said so.
 */
import { checkAnswer } from '../../assets/js/lib/math/check-answer.mjs';
import { hasUnpairedDollar, shortcodes } from '../lib/content.mjs';
import { sectionOfPage, subjectOf } from '../lib/books.mjs';
import { readPlain } from '../lib/rubric-run.mjs';
import { REASON_CLOSING } from './chemistry-readings.mjs';

const squash = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();
const firstLine = (inner) => inner.split('\n').map((line) => line.trim()).find(Boolean) ?? '';

/* ---- the boxes ------------------------------------------------------------ */

/**
 * The titles of the boxes that stay info callouts: an Interactive box, a
 * Problem-Solving Strategy (its own title follows in italics or after a
 * colon), and the objectives.
 */
const CALLOUT_TITLE = /^(?:Interactive\b[.:]?$|Problem-Solving Strategy\b|By the end of this section\b)/i;

/** The bold title a callout's first line is, or opens with: `**Weight**`, `**Box.** *Title.*`. Not a bold term that opens a sentence. */
function boldTitle(line) {
  const m = /^\*\*([^*]+)\*\*(.*)$/.exec(line);
  if (!m) return null;
  return m[2].trim() === '' || /[.:]$/.test(m[1]) || /^\s*[.:]/.test(m[2]) ? m[1].trim() : null;
}

export function titledBoxShape(text) {
  const hits = [];
  for (const { params, inner, index, closed } of shortcodes(text, 'titledbox')) {
    if (!closed) continue; // lints.mjs reports an unclosed shortcode
    const err = (message) => hits.push({ index, message: `titledbox: ${message}` });
    const title = squash(params.title);
    const body = inner.trim();
    if (!body) err('the box is empty — it holds the law or definition the source boxes');
    if (!title) {
      err(body && !body.replace(/\$\$[\s\S]*?\$\$/g, '').trim()
        ? 'a box of display equations with no title is an `equationbox`; a titled one needs its `title`'
        : 'missing non-empty `title` — it is the title the source prints on the box');
      continue;
    }
    if (hasUnpairedDollar(title)) err(`the title ${JSON.stringify(title)} holds a "$" nothing closes`);
    if (CALLOUT_TITLE.test(title)) {
      err(`${JSON.stringify(title)} is no law or definition — an Interactive box, a Problem-Solving Strategy, and the objectives are \`{{< callout type="info" >}}\``);
    }
    const repeated = boldTitle(firstLine(inner));
    if (repeated && squash(repeated).replace(/[.:]$/, '').toLowerCase() === title.replace(/[.:]$/, '').toLowerCase()) {
      err(`the body opens with the title ${JSON.stringify(title)} again — \`title\` prints it, so take it out of the body`);
    }
  }
  return hits;
}

export function titledCallout(text) {
  const hits = [];
  for (const { inner, index, closed } of shortcodes(text, 'callout')) {
    if (!closed) continue;
    const title = boldTitle(firstLine(inner));
    if (title === null || CALLOUT_TITLE.test(title)) continue;
    hits.push({ index, message: `the callout titled ${JSON.stringify(title)} is a boxed law or definition — write \`{{< titledbox title="${title.replace(/[.:]$/, '')}" >}}\`, which prints no icon; only an Interactive box, a Problem-Solving Strategy, and the objectives are callouts` });
  }
  return hits;
}

/* ---- the footer ----------------------------------------------------------- */

const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
const counted = (n) => WORDS[n] ?? String(n);

const BOX_CLAUSES = [
  {
    name: 'equationbox',
    any: /\bboxed equations? kept (?:in|as)\b/,
    clause: (n) => (n === 1 ? 'boxed equation kept in a box' : `${counted(n)} boxed equations kept in boxes`),
  },
  {
    name: 'titledbox',
    any: /\btitled box(?:es)? kept (?:in|as)\b/,
    clause: (n) => (n === 1 ? 'titled box kept as a box with its title' : `${counted(n)} titled boxes kept as boxes with their titles`),
  },
];

/** The page's attribution footer, `{ index, prose }` (its line breaks read as spaces), or null. */
function footerOf(text) {
  const at = text.search(/^<small>/m);
  return at === -1 ? null : { index: at, prose: squash(text.slice(at)) };
}

export function boxFooter(text) {
  const footer = footerOf(text);
  if (!footer) return [];
  const hits = [];
  for (const { name, any, clause } of BOX_CLAUSES) {
    const count = [...shortcodes(text, name)].length;
    if (count === 0) {
      if (any.test(footer.prose)) hits.push({ index: footer.index, message: `the footer speaks of boxes kept, and the page has no \`${name}\` — take the clause out` });
      continue;
    }
    const wanted = clause(count);
    if (!new RegExp(String.raw`\b(?:its|the source[’']s) ${wanted}(?![\w-])`).test(footer.prose)) {
      hits.push({ index: footer.index, message: `the page has ${count} \`${name}\`${count === 1 ? '' : ' shortcodes'} and the footer does not say so — it says "its ${wanted}" (or "the source’s …"); a count is a word below ten and digits from 10` });
    }
  }
  return hits;
}

/* ---- the value of g ------------------------------------------------------- */

/** The one sentence. A text-in takes no `$` math, so there the letter is italic. */
export const GRAVITY_SENTENCE = 'Use $g$ = 9.80 m/s².';
const GRAVITY_SENTENCE_TEXTIN = 'Use *g* = 9.80 m/s².';
export const GRAVITY_CLAUSE = 'a sentence giving the value of $g$ added to each question whose answer needs it and whose stem gives none';

const LETTER = String.raw`(?:\$\s*g\s*\$|\$\s*g(?![A-Za-z_])|\*g\*|(?<![\w$*\\]|\d\s)g(?![\w$*]))`;
const PHRASE = String.raw`(?:acceleration (?:due to|of) (?:Earth[’']s )?gravity|gravitational acceleration|free-fall acceleration)`;
const NUMBER = String.raw`\d+(?:\.\d+)?`;
// "g = 9.8", "g to be 9.80", "$g = 9.80\ \text{m/s}^2$", "an acceleration due to gravity of 9.8".
const GIVES = String.raw`(?:${LETTER}|${PHRASE})\s*(?:\([^()]*\)\s*)?(?:=|≈|\\approx|equals?|to be|as|is|of)\s*(?:about\s+)?\$?\s*${NUMBER}`;
// "9.8 m/s² for $g$", "9.80 m/s^2 as the acceleration due to gravity".
const GIVEN = String.raw`${NUMBER}[^.?!;,]{0,25}\b(?:for|as)\s+(?:the\s+|an\s+)?(?:value of\s+)?(?:${LETTER}|${PHRASE})`;
const ASSIGNS = new RegExp(`${GIVES}|${GIVEN}`);
/** The unit m/s² or N/kg, in prose or in math. */
const UNIT = String.raw`(?:\\[ ,;]|\s|~)*\$?\s*(?:\\(?:text|mathrm)\s*\{\s*)?(?:m\s*\/\s*s\s*\}?\s*\$?\s*(?:²|\^\s*\{?\s*2\s*\}?|<sup>2<\/sup>)|m\/\(?s²|N\s*\/\s*kg)\s*\}?\s*\$?`;
const WHOLE_ASSIGNMENT = new RegExp(String.raw`(?:${LETTER}|${PHRASE})[^.?!]*?(?:=|≈|\\approx|to be|as|is|of)\s*(?:about\s+)?\$?\s*${NUMBER}(?:${UNIT})?\s*\$?\s*[.)]*$`);

/** The sentences of a question; a decimal point ends none. */
const sentencesOf = (question) => question.split(/(?<=[.?!]\)?)\s+/).map((s) => s.trim()).filter(Boolean);

/**
 * A sentence of the stem that hands the learner a value of g the way the
 * added sentence does, in another form. "Use …" and "Take …" are read
 * whatever follows the value; "Let …", "Assume …", and a bare "$g$ = …" only
 * where the value ends the sentence, since a source stem says "Assume that
 * $g$ = 9.83 m/s² at the pole" (13.7) and "where $g$ = 9.80 m/s²" (3.4).
 */
function offForm(sentence) {
  const plain = sentence.replace(/^\(/, '');
  if (/^(?:Use|Take|Using|Taking)\b/.test(plain)) return ASSIGNS.test(plain);
  if (/^(?:Let|Assume|Set|Suppose|Consider)\b/.test(plain)) return ASSIGNS.test(plain) && WHOLE_ASSIGNMENT.test(plain);
  return new RegExp(`^${LETTER}\\s*(?:=|≈)`).test(plain) && WHOLE_ASSIGNMENT.test(plain);
}

/** The value of g a stem prints as its own datum, as written, or null. */
function ownValue(stem) {
  const near = new RegExp(String.raw`(?<![\d.])9\.[78]\d*${UNIT}`).exec(stem);
  if (near) return near[0].trim();
  const letter = new RegExp(String.raw`${LETTER}\s*(?:=|≈|\\approx)\s*\$?\s*${NUMBER}`).exec(stem);
  if (letter) return letter[0].trim();
  // Another world's: "On Mars, where the acceleration of gravity is 3.7
  // m/s²" needs no 9.80 — unless the stem also asks about Earth (15.6's
  // pendulum taken from Earth to the Moon needs both).
  if (/\bEarth\b/.test(stem)) return null;
  const phrase = new RegExp(String.raw`${PHRASE}[^.?!;]{0,40}?${NUMBER}${UNIT}`).exec(stem);
  return phrase ? phrase[0].trim() : null;
}

/** Does this closing ask for g itself (not for something in multiples of it)? */
const ASKS_G = new RegExp(String.raw`(?:^|[.?!]\s+)Enter (?:the )?(?:(?:value|magnitude) of )?(?:the )?(?:${PHRASE}|\$g\$)(?![^.]*\bmultiples? of\b)`);

/** Would the value the sentence prints, retyped, be this item's key, a component of it, or its size? */
function printsKey({ kind, params }) {
  const key = params.answer ?? '';
  if (kind !== 'fillin') return new RegExp(String.raw`(?<![\d.])9\.80?${UNIT}`).test(key);
  if (/\\langle/.test(key)) return (key.match(/\d+(?:\.\d+)?/g) ?? []).some((n) => Number(n) === 9.8);
  return ['9.80', '9.8', '-9.80', '-9.8'].some((typed) => {
    try { return checkAnswer(typed, key, { mode: params.answerMode, form: params.answerForm }) === 'correct'; } catch { return false; }
  });
}

/**
 * Does this self-check's model answer give 9.8 or 9.80 m/s² as a RESULT? It
 * has no key, so `printsKey` passed it: Section 6.2's Problem 49(c) finds a
 * truck's greatest acceleration, "(1.0)(9.80 m/s²) = 9.8 m/s²" (December 27,
 * 2026). Only an item that asks about an acceleration, or for the knowns, is
 * read: in any other, "the acceleration is 9.80 m/s², so v = …" is a step.
 * Passed over, since a value of g is there to be worked with: a factor or a
 * term ("(5.00 kg)(9.80 m/s²)", "9.80 m/s² × sin 30°"), a restated datum
 * ("with g = 9.80 m/s²", "the acceleration due to gravity is 9.80 m/s²"), and
 * a comparison ("g is not 9.80 m/s²", "less than 9.8 m/s²"). "The acceleration
 * is g = 9.80 m/s²" is the answer, and so is "a = g = 9.80 m/s²".
 */
const ASKS_ACCELERATION = /\baccelerat|\bknowns\b/i;
const G_RESULT = /(?<![\d.])9\.80?(?![\d.])\s*(?:m\s*\/\s*s\s*2|N\s*\/\s*kg)(?!\d)/g;
const G_ANSWERS = new RegExp(String.raw`(?:=\s*g|\baccelerat\w*\b(?! (?:due to|of) (?:Earth[’']s )?gravity)[^.?!]*?\b(?:is|are|equals?|of|with)\s+(?:(?:just|simply|still|also|then|always|the|an?)\s+)*(?:g|` + PHRASE + String.raw`))\s*(?:=|,|\(|:)\s*$`);
const G_DATUM = new RegExp(String.raw`(?:\bg|` + PHRASE + String.raw`)\s*(?:=|≈|,|\(|:|is|of|to be|as)?\s*$`);
const G_WORKED_BEFORE = /(?:[×*·\/(]|[\p{L}\p{N})]\s*[+−]\s+|[\p{N})][+−]|\b(?:not|than|by|use|using|with|times|multiples of))\s*[−-]?\s*$/u;
const G_WORKED_AFTER = /^\s*(?:[×*·\/]|\(\s*[\d−]|[+−]\s*\d|(?:sin|cos|tan|times)\b)/;
function answersG({ kind, params, inner }, question) {
  if (kind !== 'selfcheck' || !ASKS_ACCELERATION.test(question)) return null;
  const answer = String(inner ?? '').split(/^[ \t]*===CHECKS===/m)[0].replace(/^\*Source note:\*.*$/gm, ' ');
  const read = readPlain(answer).replace(/[^\S\n]+/g, ' ');
  for (const m of read.matchAll(G_RESULT)) {
    const before = read.slice(0, m.index).replace(/[−-]$/, (sign, at, all) => (/[\p{N})]$/u.test(all.slice(0, at)) ? sign : ''));
    const after = read.slice(m.index + m[0].length);
    if (G_WORKED_AFTER.test(after)) continue;
    if (!G_ANSWERS.test(before) && (G_DATUM.test(before) || (G_WORKED_BEFORE.test(before) && !(/\(\s*$/.test(before) && !/^\s*\)/.test(after))))) continue;
    return m[0];
  }
  return null;
}

const label = ({ kind, params }) => `${kind} (${squash(params.question).slice(0, 40)}…)`;

/** The sentence as this kind of item writes it, and where it stands in the question as a sentence of its own (-1: nowhere). */
function sentenceIn({ kind, params }) {
  const wanted = kind === 'textin' ? GRAVITY_SENTENCE_TEXTIN : GRAVITY_SENTENCE;
  const padded = ` ${squash(params.question)} `;
  return { wanted, at: padded.indexOf(` ${wanted} `) };
}

/**
 * The closings the page adds to a stem, which are asks, so the value of g
 * stands before them: a self-check's demand for the reason, and the one
 * question a choice's buttons answer. Every other kind has none but a
 * fill-in's "Enter …", read below.
 */
const MAY_FOLLOW = {
  selfcheck: { says: `but for the one sentence "${REASON_CLOSING}"`, passes: (after) => after === REASON_CLOSING },
  multiplechoice: { says: 'but for the one question the choice closes with', passes: (after) => sentencesOf(after).length === 1 && after.endsWith('?') },
};

const ASKS = /\?$|^(?:\([a-z]\)\s*)?(?:Find|Calculate|Determine|Compute|Estimate|What|Which|How)\b/;
/**
 * Does the value of g stand after such a closing? The demand for the reason is
 * known by its words. A choice's closing is known only where the stem asked
 * before it: a last question that prints every option, after another ask. One
 * question alone is the source's own, and the value stands after it.
 */
function closedBefore({ kind, params, inner }, before) {
  const sentences = sentencesOf(before);
  const last = sentences.at(-1) ?? '';
  if (kind === 'selfcheck') return sentences.includes(REASON_CLOSING) ? REASON_CLOSING : null;
  if (kind !== 'multiplechoice' || params.mode === 'graph' || !last.endsWith('?')) return null;
  const options = String(inner ?? '').split('\n').map(squash).filter(Boolean);
  return options.length > 1 && options.every((option) => last.includes(option)) && sentences.slice(0, -1).some((sentence) => ASKS.test(sentence)) ? last : null;
}

export function gravitySentence(text, items) {
  const hits = [];
  for (const item of items) {
    const question = squash(item.params.question);
    if (!question) continue;
    const err = (message) => hits.push({ index: item.index, message: `${label(item)}: ${message}` });
    const { wanted, at } = sentenceIn(item);
    const stem = at === -1 ? question : `${question.slice(0, at)} ${question.slice(at + wanted.length)}`;
    const off = sentencesOf(stem).find(offForm);
    if (off) {
      err(at === -1
        ? `${JSON.stringify(off.slice(0, 80))} gives the value of g in another form — the added sentence is \`${wanted}\`, word for word`
        : `the stem gives the value of g twice — ${JSON.stringify(off.slice(0, 80))} beside \`${wanted}\``);
      continue;
    }
    if (at === -1) continue;
    const own = ownValue(stem);
    if (own) {
      err(`the stem prints its own value of g, ${JSON.stringify(own)} — it keeps that one, and \`${wanted}\` is taken out`);
      continue;
    }
    if (ASKS_G.test(question)) {
      err(`the item's answer is g itself — an item that asks for g takes no \`${wanted}\``);
      continue;
    }
    if (printsKey(item)) {
      err(`\`${wanted}\` prints this item's key, ${JSON.stringify(item.params.answer)}, for a learner to retype — the item takes no such sentence`);
      continue;
    }
    const result = answersG(item, stem);
    if (result) {
      err(`\`${wanted}\` prints the ${result} this self-check's model answer finds — the item takes no such sentence, and its working may name the value of g`);
      continue;
    }
    const before = question.slice(0, at);
    const after = question.slice(at + wanted.length).trim();
    if (item.kind === 'fillin') {
      if (/(?:^|[.?!]\s+)Enter\b/.test(before) || !/\benter\b/i.test(after)) {
        err(`\`${wanted}\` stands after the stem's last sentence and before the closing "Enter …": a datum comes before the ask`);
      }
      continue;
    }
    const may = MAY_FOLLOW[item.kind];
    const closed = closedBefore(item, before);
    if (closed) {
      err(`\`${wanted}\` stands after ${JSON.stringify(closed.slice(0, 60))}, which closes the item: a datum comes before the ask`);
    } else if (after && !may?.passes(after)) {
      err(`\`${wanted}\` stands last in the stem of a ${item.kind}${may ? `, ${may.says}` : ''}, and ${JSON.stringify(after.slice(0, 60))} follows it`);
    }
  }
  return hits;
}

export function gravityFooter(text, items) {
  const footer = footerOf(text);
  if (!footer) return [];
  const carried = items.filter((item) => sentenceIn(item).at !== -1);
  const says = footer.prose.includes(GRAVITY_CLAUSE);
  if (carried.length && !says) {
    return [{ index: footer.index, message: `${carried.length === 1 ? 'an item gives' : `${carried.length} items give`} the value of g and the footer does not say so — it says "${GRAVITY_CLAUSE}"` }];
  }
  if (!carried.length && /\bgiving the value of (?:\$g\$|\*g\*|g)(?!\w)/.test(footer.prose)) {
    return [{ index: footer.index, message: `the footer speaks of a sentence giving the value of g, and no item carries \`${GRAVITY_SENTENCE}\` — take the clause out` }];
  }
  return [];
}

/* ---- what runs ------------------------------------------------------------ */

export function physicsBoxHits(text, items, filename) {
  const hits = titledBoxShape(text);
  if (subjectOf(filename) !== 'physics') return hits;
  // Only a numbered section holds the source's notes: a Knowledge Check opens
  // with a callout of its own, "**Test yourself on Chapters 1–4.** …".
  if (sectionOfPage(filename)) hits.push(...titledCallout(text));
  hits.push(...boxFooter(text), ...gravitySentence(text, items), ...gravityFooter(text, items));
  return hits;
}
