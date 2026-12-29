/**
 * Lists to read, never a failure: what the source gates can point at on a
 * Physics page and cannot judge (proposed at Physics blocks 1 and 2, written
 * December 28, 2026). Each list is read by the checker under `--verbose`.
 *
 *   gravityUnsaid     an item whose exercise's solution prints 9.8, 9.80, or
 *                     9.81 and whose stem prints neither a value of g nor the
 *                     sentence `Use $g$ = 9.80 m/s².` (docs/subjects/
 *                     physics.md, "The value of $g$")
 *   acceptUnprinted   the members of a text item's `accept` that the module
 *                     does not print (chemistry.md, "An `accept` member is one
 *                     of two things"; physics.md lets a cloze's sound everyday
 *                     synonym stand, so a member here is read, not refused)
 *   tieUntaken        a measured key whose source solution prints arithmetic
 *                     that comes to an exact tie, or rounds twice across a
 *                     boundary, with the other rounding not in `accept`
 *                     (physics.md, "The figures of a measured key")
 *   unprintedLead     the sentences of a lettered exercise's lead-in and
 *                     closing that an item of one of its parts does not print
 *                     (physics.md, "The footer", the row on divided exercises)
 *
 * The first three are `npm run verify:source-keys`' (verify-source-keys.mjs),
 * the last `npm run verify:source-coverage`'s (verify-source-coverage.mjs).
 */
import { keyedUnits, plain, sequentialParts, sharedEnding, unitFor, unlinked } from '../lib/keyed-units.mjs';
import { linkedModule, normalizeText, pageScope } from '../lib/openstax-source.mjs';
import { arithmeticValue, roundsTwice } from '../source/knowledge-check.mjs';
import { atOtherFigures, declaredFigures, keyNumeral, sameNumeral } from './verify-source-keys.mjs';

/* ---- the value of g ------------------------------------------------------- */

/** 9.8, 9.80, or 9.81 as a print of g: not 9.8 N, 9.8 kg, or 9.8 × 10³ (8.5's cow). */
const G_PRINT = /(?<![\d.])9\.8[01]?(?!\d)(?!\s*(?:\\text\s*\{\s*)?(?:k?N|k?J|kg|g|s|m|cm|km|W|Pa)\b(?!\s*\}?\s*[/·]))(?!\s*(?:×|\\times)\s*10)/;
/** A stem that gives a value: Earth's, or another world's beside g or the word "gravity". */
const G_GIVEN = /(?<![\d.])9\.8[01]?(?!\d)|\$?g\$?\s*=\s*\$?\d|\bgravit\w*[^.?!]*?\d[\d.]*\$?\s*(?:\\text\s*\{\s*)?m\/s/i;
/** A key that is g itself, in any unit or sign: its item takes no sentence. */
const G_KEY = /^-?9\.8[01]?$/;

/**
 * `solutions` are the texts of the exercise's keyed answers by unit id: the
 * value may stand in the working of part (a) and be needed in (b), whose item
 * prints it no more. Returns the sentence to list, or null. What it cannot
 * see: a key that needs g where no solution prints one, which is most of
 * them, and a value the item's figure prints.
 */
export function gravityUnsaid(item, solutions) {
  if (G_KEY.test(String(item.answer ?? '').trim()) || G_GIVEN.test(item.question)) return null;
  for (const [id, answer] of solutions) {
    const found = G_PRINT.exec(answer ?? '');
    if (found) return `the source's solution (${id}) works with ${found[0]} (${JSON.stringify(answer.slice(Math.max(0, found.index - 40), found.index + 30).trim())}), and the stem prints no value of g and no sentence \`Use $g$ = 9.80 m/s².\` — add the sentence where the key needs g`;
  }
  return null;
}

/* ---- accept members ------------------------------------------------------- */

/** A key or a member as the module's text is folded, without the leading article the grader drops (check-text.mjs, LEADING_ARTICLE). */
const withoutArticle = (value) => normalizeText(value).replace(/^(?:a|an|the) /, '');

/**
 * The members of a text item's `accept` that the module (`text`, padded, as
 * `readModule` folds it) prints nowhere. Set aside: the key with words after
 * it ("average location" for `average`: physics.md, "The practice floor and
 * fillers"; "a linear function" for `linear`), and a piece of the key. A key
 * with an `answerForm` is not read: its members are notation. What it cannot
 * see: a member the module prints in another sense ("idea" for `estimate`,
 * where 1.7 prints only "The idea is to figure out …").
 */
export function acceptUnprinted(item, text) {
  if (item.type !== 'textin' || item.form) return [];
  const key = withoutArticle(item.answer);
  return String(item.accept ?? '').split('|').map((member) => member.trim()).filter(Boolean).filter((member) => {
    const said = withoutArticle(member);
    return said && !text.includes(` ${said} `) && !`${said} `.startsWith(`${key} `) && !` ${key} `.includes(` ${said} `);
  });
}

/* ---- ties ----------------------------------------------------------------- */

/** One side of a printed equation without the dress `arithmeticValue` does not read: a unit in pieces ("\text{m} / \text{s}"), an inverse function's angle in degrees. */
const bareSide = (side) => {
  const text = side.replace(/(\\text\s*\{[^{}]*\})(?:\s*[/·]\s*\\text\s*\{[^{}]*\}|\s*\^\s*\{?-?\d+\}?)+/g, '$1').trim();
  return /^\\(?:tan|sin|cos)\s*\^\s*\{\s*-1\s*\}/.test(text) ? `\\frac{180}{\\pi}(${text})` : text;
};

/** The number one side opens with, as the source prints it, its unit set aside; null where it is none. */
const printedNumber = (side) => keyNumeral((side.split('$').find((piece) => piece.trim()) ?? '')
  .replace(/\\text\s*\{[\s\S]*$/, ' ').replace(/(\d)\s*[°%a-zA-Zµμ,;][\s\S]*$/, '$1').replace(/[.\s]+$/, ''));

/**
 * The sentence for a measured key at a tie, from the arithmetic its source
 * solution prints (`= 91.35 s + 12.3 s = 103.65 s`), worked by
 * `roundsTwice` as `kc sources` works a check's (tools/source/
 * knowledge-check.mjs); or from a print with more figures than the key that
 * rounds to another number than the key ("59.5" beside the key 59). Null
 * where nothing printed is worked, or `accept` holds what it should.
 *
 * It works a side that is numbers alone and stands directly before a print of
 * the key. A University Physics solution prints one for about one measured
 * key in twenty, so the checker still computes every key to one more figure.
 * A key it lists may be right as it stands: the source's own rounded steps
 * can come to a tie that the unrounded ones do not.
 */
export function tieUntaken(item, measured) {
  const figures = declaredFigures(item.form);
  const key = keyNumeral(item.answer);
  if (item.type !== 'fillin' || !figures || !key || !measured) return null;
  const sides = String(measured).replace(/\u2212|\u2013/g, '-').split(/=|≈|\\approx(?![a-zA-Z])/);
  for (const [at, side] of sides.entries()) {
    const printed = printedNumber(side);
    if (!printed || !(sameNumeral(printed, key) || atOtherFigures(printed, key, figures))) continue;
    const before = at ? bareSide(sides[at - 1].split('$').filter((piece) => piece.trim()).at(-1) ?? '') : '';
    const worked = before && arithmeticValue(before) !== null ? roundsTwice(item, `$${before} = ${item.answer}$`) : null;
    if (worked) return worked;
    // (The print itself is a value at more figures: rounded half up it must be the key.)
    if (printed.sigMin > figures) {
      const drop = 10n ** BigInt(printed.mantissa.toString().length - figures);
      const up = { ...printed, mantissa: ((2n * printed.mantissa + drop) / (2n * drop)) * drop };
      const twice = sameNumeral(up, key) ? null : roundsTwice(item, `$${printed.negative ? '-' : ''}${printed.mantissa}\\times 10^{${printed.exponent}} = ${item.answer}$`);
      if (twice) return `the source prints ${side.split('$').find((piece) => piece.trim()).trim().replace(/\s+/g, ' ').slice(0, 40)}, which rounds to another number than the key — a value that rounds twice across a boundary takes the other rounding in \`accept\``;
    }
  }
  return null;
}

/* ---- the lead-in and the closing of a divided exercise --------------------- */

/** The share of a sentence's words that a stem prints in its runs of four, under which the sentence is looked at word by word. */
const PRINTED_SHARE = 0.6;
/** …and the share of its words of three letters or more, singular and plural one, under which it is listed. A number the stem lacks lists it at any share. */
const WORD_SHARE = 0.8;

const singular = (word) => word.replace(/ies$/, 'y').replace(/(ss|x|ch|sh)es$/, '$1').replace(/(?<=[^su])s$/, '');
/** `plain`, with a function's name kept as a word (`\\cos` is the source's "cos"). */
const read = (text) => plain(String(text).replace(/\\(sin|cos|tan|ln|log|exp)(?![a-z])/g, ' $1 '));
const wordsOf = (text) => new Set(text.split(' ').map((word) => (/^\d/.test(word) ? word : singular(word))));

function printsSentence(sentence, question, covers) {
  const theirs = read(sentence);
  const ours = read(question);
  if (covers(theirs, ours) >= PRINTED_SHARE) return true;
  const page = wordsOf(ours);
  const wanted = [...wordsOf(theirs)].filter((word) => /^\d*\.\d+$|^\d{2,}/.test(word) || /^\p{L}{3,}$/u.test(word));
  if (!wanted.length) return true;
  if (wanted.some((word) => /^\d/.test(word) && !page.has(word))) return false;
  return wanted.filter((word) => page.has(word)).length / wanted.length >= WORD_SHARE;
}

/** A sentence that only asks for the reason: "Explain.", "Why?", "Justify your answer." */
const REASON_DEMAND = /^(?:Explain|Discuss|Justify|Describe|Elaborate|Why)(?: your (?:answer|reasoning|response|choice))?\s*[.?!]$/;

/** How a question opens; "If …," and "When …, find" cut off the same way are conditions, and stay listed. */
const ASKS = /^(?:Find|Determine|Calculate|Compute|Estimate|What|How|Which)\b/;
/** What a learner may need, in a cut-off question: a number, a unit, or a word that opens a condition or a source of data. Wide on purpose, since a hit only keeps the sentence on the list. */
const HOLDS_DATUM = new RegExp([
  '[\\d°%/]',
  '\\b(?:one|two|three|four|five|six|seven|eight|nine|ten|half|twice|double|zero)\\b',
  '\\bin (?:SI|[a-zµμ]{1,3}|[A-Z][a-z]?)\\b',
  '\\b(?:met(?:er|re)|gram|kilogram|second|minute|hour|newton|joule|watt|pascal|hertz|degree|radian|kelvin|horsepower|(?:kilo|centi|milli)met(?:er|re))s?\\b',
  '\\b(?:if|when|where|while|during|until|unless|before|after|for|from|with|without|under|using|use|given|assum\\w*|suppos\\w*|neglect\\w*|ignor\\w*|tak(?:e|ing)|relative|positive|negative)\\b',
].join('|'), 'i');
/** A part that is a sentence of its own, not the end of the lead-in's: "Does the particle turn around …?", not "4.0 m,". */
const ownSentence = (text) => /^\p{Lu}/u.test(text) && /[.?!]$/.test(text) && text.split(/\s+/).length >= 4;

/**
 * Whether the last sentence of a lead-in is only the question of the parts
 * before `unit`: "Find the particle’s speed at x = (a) 2.0 m, … (d) Does the
 * particle turn around …?" (8.4). It is cut off by the first letter, its first
 * part ends it, the part of `unit` is a sentence of its own, and it holds no
 * datum (`HOLDS_DATUM`).
 */
const earlierQuestion = (sentence, lettered, unit) => lettered.lead.trim().endsWith(sentence)
  && !/[.?!:]$/.test(sentence) && ASKS.test(sentence) && !HOLDS_DATUM.test(sentence)
  && !ownSentence(lettered.parts[0].text.trim()) && ownSentence(unit.partText.trim());

/**
 * For the items of a page that a lettered part of an exercise is matched to
 * (`unitFor`), each sentence of the exercise's lead-in, and of the closing
 * after its last part, that they do not print: `[{ exercise, sentence, items:
 * [{ line, part }] }]`, one row per sentence, in the source's order. Words
 * folded as the gates fold them; a list, since a question set as a list
 * ("Determine whether each of the following …") is rightly said another way,
 * and a datum of another part is rightly left out. `covers` is the coverage
 * gate's `runCoverage`; `exercises` its `sourceExercises(xml).exercises`.
 *
 * Two kinds are left out, neither of which was a finding when the first list
 * was read (Physics 1, Chapters 1 to 9): a bare demand for the reason that a
 * `selfcheck` of the same exercise prints (`REASON_DEMAND`), and the question
 * of the parts before that the first letter cuts off (`earlierQuestion`).
 *
 * Not read: a sentence inside the last part's own paragraph, which may be
 * about every part, and what a figure or its caption prints.
 */
export function unprintedLead(items, exercises, moduleXml, section, covers) {
  const units = keyedUnits(moduleXml, { linked: linkedModule, scope: pageScope(section) });
  const rows = new Map();
  const matched = items.filter((item) => item.question).map((item) => ({ item, unit: unitFor(unlinked(item.question), units, item) }));
  // One of the two kinds left out, and another item of the exercise does print it.
  const printedElsewhere = (sentence, lettered, item, unit) => {
    const others = matched.filter((other) => other.unit?.group === unit.group);
    if (REASON_DEMAND.test(sentence)) return item.type !== 'selfcheck' && others.some((other) => other.item.type === 'selfcheck' && other.item.question.includes(sentence));
    return earlierQuestion(sentence, lettered, unit)
      && others.some((other) => other.unit.label < unit.label && printsSentence(sentence, unlinked(other.item.question), covers));
  };
  for (const { item, unit } of matched) {
    if (!unit || unit.partText === null || unit.partText === undefined) continue;
    const exercise = exercises.find((one) => one.id === unit.group);
    const lettered = exercise ? sharedEnding(sequentialParts(exercise.marked ?? exercise.stem)) : null;
    if (!lettered) continue;
    for (const text of [lettered.lead, lettered.closing].filter(Boolean)) {
      for (const sentence of text.split(/(?<=[.?!])\s+(?=[A-Z(“])/).map((piece) => piece.trim()).filter(Boolean)) {
        if (printsSentence(sentence, unlinked(item.question), covers) || printedElsewhere(sentence, lettered, item, unit)) continue;
        const id = `${unit.group}\n${sentence}`;
        if (!rows.has(id)) rows.set(id, { exercise: unit.group, sentence, items: [] });
        rows.get(id).items.push({ line: item.line, part: `(${unit.label})` });
      }
    }
  }
  return [...rows.values()].map((row) => ({ ...row, items: row.items.sort((a, b) => a.line - b.line) }));
}

/* ---- printing ------------------------------------------------------------- */

const LISTS = {
  gravity: 'item(s) whose source solution works with g and whose stem gives no value',
  accept: 'text item(s) with an `accept` member the module does not print',
  tie: 'measured key(s) at a tie or a double rounding whose `accept` lacks the other rounding',
};

/** The lines a run of `verify:source-keys` prints of its lists: a count of each, and under `verbose` each row by name. Empty where no list has a row. */
export function readingLines(readings, { verbose = false } = {}) {
  return Object.entries(LISTS).flatMap(([kind, what]) => {
    const rows = (readings ?? []).filter((row) => row.kind === kind);
    if (!rows.length) return [];
    return [`  · to read: ${rows.length} ${what}${verbose ? ':' : ' (--verbose lists them)'}`,
      ...(verbose ? rows.map((row) => `      ${row.page}:${row.line} ${row.detail}`) : [])];
  });
}

/** The rows of the three lists for one Physics item: `[{ kind, detail }]`. `exercise` is the units of its exercise, `unit` its own, `text` the module's. */
export function itemReadings(item, unit, exercise, text) {
  const rows = [];
  const gravity = unit ? gravityUnsaid(item, exercise.map((one) => [one.id, one.answer])) : null;
  if (gravity) rows.push({ kind: 'gravity', detail: gravity });
  const members = acceptUnprinted(item, text);
  if (members.length) rows.push({ kind: 'accept', detail: `the key ${JSON.stringify(item.answer)} accepts ${members.map((member) => JSON.stringify(member)).join(', ')}` });
  const tie = unit ? tieUntaken(item, unit.measured) : null;
  if (tie) rows.push({ kind: 'tie', detail: `the key ${JSON.stringify(item.answer)}${item.accept ? ` (accept ${JSON.stringify(item.accept)})` : ''}: ${tie}` });
  return rows;
}
