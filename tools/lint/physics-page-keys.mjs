/**
 * Two leaks a Physics or Chemistry page is read for as a WHOLE, both from the checkers of
 * Chapter 5 (December 27, 2026) — every other leak lint reads one item, or an
 * item and the one directly above it — and one form of a key.
 *
 *   hintPrintsPageKey      a hint that prints the key, or an `accept` member,
 *                          of ANOTHER text item of the page. Section 5.1 had
 *                          three hints with "the equation for the net external
 *                          force" beside a recall keyed "external force" in
 *                          another group. (lints.mjs reads a text item's own
 *                          hint; `subsectionHintPrintsKey` reads only a hint
 *                          that names a subsection.)
 *   displayPrintsLaterKey  an `answerDisplay` that contains the key of a later
 *                          item of the same exercise. The Chapter 5 Review's
 *                          105 (a) showed T₂ = mg/sin(arctan(½ tan θ)), and
 *                          two items on the learner is asked for the angle,
 *                          arctan(½ tan θ).
 *
 *   plainLongKey           a scalar `fillin` key of five or more digits before
 *                          its point, written plain: `18700` is keyed
 *                          `1.87\times10^{4}` (docs/subjects/physics.md, "The
 *                          figures of a measured key").
 *
 * `physicsPageKeyHits(text, items)` runs the first two, and lints-leaks.mjs
 * runs `plainLongKey` itself: all three on Physics and Chemistry. The first
 * two went on for Chemistry on December 28, 2026, when the six hints the
 * first found there (Sections 6.5, 20.2, and 21.1) were reworded; the second
 * found none.
 */
import { foldedForms, normalizeText } from '../../assets/js/lib/text/check-text.mjs';
import { exerciseFamilies } from './chemistry-ch20.mjs';

const lineAt = (text, index) => String(text).slice(0, index).split('\n').length;
const squash = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();

/* ---- a hint against every text key of the page ---------------------------- */

/**
 * The one-word spellings a hint may print: a Physics hint cannot be written
 * without the names of the quantities ("divide the net force by the mass"),
 * and a few `accept` members are everyday words ("line" for "straight line",
 * "way" for "direction"). The list is closed, and it is read for a ONE-WORD
 * spelling only: "external force", "straight line", and "change in velocity"
 * are read whole, whatever words they are made of. A one-word key that is not
 * here ("momentum", "tension", "origin", "derivative") is refused.
 */
export const WORKING_WORDS = Object.freeze(new Set([
  // Quantities.
  'force', 'mass', 'weight', 'acceleration', 'velocity', 'speed', 'displacement', 'distance', 'position', 'length', 'time', 'direction', 'magnitude', 'angle', 'energy', 'work', 'power',
  // Words of any instruction.
  'vector', 'component', 'unit', 'sum', 'line', 'way', 'idea', 'straight', 'constant', 'calculation', 'object', 'body', 'system',
].flatMap((word) => [word, ...foldedForms(word)])));

/** What a text item's grader takes, each spelling with its regular plural and singular. An equation's `accept` is no run of words. */
const spellingsOf = ({ answer, accept, answerForm }) => [answer, ...(answerForm === 'equation' ? [] : String(accept ?? '').split('|'))]
  .flatMap((member) => {
    const norm = normalizeText(String(member ?? ''));
    return norm ? [norm, ...foldedForms(norm)].map((form) => ({ member: squash(member), form })) : [];
  });

export function hintPrintsPageKey(text, items) {
  const keyed = items.filter((item) => item.kind === 'textin' && item.params?.answer)
    .map((item) => ({ item, spellings: spellingsOf(item.params).filter(({ form }) => !WORKING_WORDS.has(form)) }));
  return items.flatMap((item) => {
    const hint = normalizeText(String(item.params?.hint ?? ''));
    if (!hint) return [];
    return keyed.filter((key) => key.item !== item).flatMap((key) => {
      const printed = key.spellings.find(({ form }) => ` ${hint} `.includes(` ${form} `));
      return printed ? [{ index: item.index, message: `${item.kind} (${squash(item.params.question).slice(0, 40)}…): the hint prints ${JSON.stringify(printed.form)}, which the text item on line ${lineAt(text, key.item.index)} takes as its answer (${JSON.stringify(printed.member)}) — a hint is read against every text key of the page, in whatever group: name the equation or the subsection another way` }] : [];
    });
  });
}

/* ---- an answerDisplay against the later parts of its exercise -------------- */

/** One writing of a display: no dollars, no spacing commands, one fraction. */
const tex = (value) => String(value ?? '')
  .replace(/\\(?:left|right|displaystyle)(?![a-zA-Z])/g, '').replace(/\\[dt]frac(?![a-zA-Z])/g, '\\frac')
  .replace(/\\[,;:! ]|~|\$/g, '').replace(/−/g, '-').replace(/\{([a-zA-Z0-9])\}/g, '$1').replace(/\s+/g, '');

/**
 * A key that says nothing where it stands inside a longer display: a bare
 * number is any coefficient or exponent (the 6 of "−6t m/s"), and a plain
 * product of letters is a factor of what follows from it (the mg of
 * "2mg/tan θ"). A value with its unit and an expression with an operator, a
 * root, or a function are read.
 */
const isPlainRun = (form) => /^-?[\da-zA-Z.,{}^_]*$/.test(form);

/** What goes on with a unit and makes it another: "2.0 m/s²" is no "2.0 m/s" (6.1's Problem 43, an acceleration and a speed), nor "5.0 N·m" a "5.0 N". */
const UNIT_GOES_ON = /^(?:\^|\/|\\cdot(?![a-zA-Z]))/;

/** `part` inside `whole` as a term of its own: no digit, letter, or point of a longer one at either end, no unit that goes on, and not under a sign that makes it another value (−1 km shows no "1 km"). */
function containsTerm(whole, part) {
  for (let at = whole.indexOf(part); at !== -1; at = whole.indexOf(part, at + 1)) {
    const before = whole[at - 1] ?? '';
    const after = whole.slice(at + part.length);
    const longer = (/[\d.]/.test(part[0]) && /[\d.]/.test(before)) || (/[a-zA-Z]/.test(part[0]) && /[a-zA-Z\\]/.test(before))
      || (/[\d.]/.test(part.at(-1)) && /^(?:\d|\.\d)/.test(after)) || (/[a-zA-Z]/.test(part.at(-1)) && /^[a-zA-Z]/.test(after))
      || (/\d\\text(?:\{[^{}]*\}|[a-zA-Z])$/.test(part) && UNIT_GOES_ON.test(after));
    const negated = before === '-' && /^$|[(,={]/.test(whole[at - 2] ?? '');
    if (!longer && !negated) return true;
  }
  return false;
}

/** The words of a display, its `\text{…}` unwrapped: "$14\ \text{N, upward}$" → "14 n upward". */
const wordsOf = (display) => normalizeText(String(display ?? '').replace(/\\text\{([^{}]*)\}/g, ' $1 ').replace(/\\[,;:! ]|\$/g, ' '));

/** Does the display `shown` print the key of `later`? The key as it is written, or null. */
function keyPrinted(shown, later) {
  const { answer, answerDisplay, accept } = later.params;
  if (later.kind !== 'fillin' && !/[$\\]/.test(String(answer ?? ''))) {
    // A word or a choice in words: "upward". Under four letters it is a unit or a symbol.
    const key = normalizeText(String(answer ?? '').replace(/\.$/, ''));
    return /[a-z]{4}/.test(key) && ` ${wordsOf(shown)} `.includes(` ${key} `) ? squash(answer) : null;
  }
  const whole = tex(shown);
  // The same display twice is two parts with one answer, no part inside another.
  if (tex(answerDisplay) === whole) return null;
  return [answerDisplay, answer, ...String(accept ?? '').split(';;')].map((written) => squash(written)).find((written) => {
    const form = tex(written);
    return form && form !== whole && !isPlainRun(form) && containsTerm(whole, form);
  }) ?? null;
}

/**
 * Two items are of one exercise when their stems open with the same sentence,
 * word for word (five words or more: a page repeats the source's lead-in over
 * every part), wherever on the page they stand; or when `exerciseFamilies`
 * joins them: next to each other, with one lead-in, one stem up to the
 * closing, or eight words in a row shared by their first sentences.
 */
export function displayPrintsLaterKey(text, items) {
  const asked = items.filter((item) => item.params?.question);
  const families = exerciseFamilies(text, asked).map((family) => new Set(family.items));
  const leadOf = (item) => squash(item.params.question).split(/(?<=[.?!][)”’"]?)\s+/)[0];
  const oneExercise = (a, b) => (leadOf(a) === leadOf(b) && leadOf(a).split(' ').length >= 5) || families.some((family) => family.has(a) && family.has(b));
  return asked.flatMap((item, at) => {
    const shown = item.params.answerDisplay;
    if (!shown) return [];
    return asked.slice(at + 1).filter((later) => oneExercise(item, later)).flatMap((later) => {
      const key = keyPrinted(shown, later);
      return key ? [{ index: item.index, message: `${item.kind} (${squash(item.params.question).slice(0, 40)}…): its answerDisplay ${JSON.stringify(squash(shown))} contains the key of a later part of the same exercise, ${JSON.stringify(key)} (line ${lineAt(text, later.index)}) — show an equal form without it, and keep the source's own form in the key` }] : [];
    });
  });
}

/* ---- a long key written plain ---------------------------------------------- */

/**
 * A key under `whole-number` is left alone: it is a count, and a plain key of
 * that form refuses powers of ten as `form`. Digits after the point are not
 * counted (`0.01745` is plain), and a bare comma
 * makes a list (`120,350`), which is no scalar. Measured December 27, 2026: 0 in Physics, with
 * or without the `whole-number` exception. It is on for Physics and, since
 * later that day when its 4 keys were converted, for Chemistry. The
 * mathematics books are not read: their 179 are exact numbers (a sum, a count
 * of arrangements, an amount of money), and many of their stems ask for the
 * plain form ("Write the answer in decimal form", "Write as a whole number
 * using digits").
 */
export function plainLongKey(items) {
  return items.flatMap((item) => {
    if (item.kind !== 'fillin' || /(?:^|\s)whole-number(?:\s|$)/.test(String(item.params?.answerForm ?? ''))) return [];
    const key = squash(item.params?.answer);
    const [, whole] = /^[+-]?0*(\d*)(?:\.\d*)?$/.exec(key.replace(/−/g, '-').replace(/\{,\}|\\[,;:! ]/g, '')) ?? [];
    if (!whole || whole.length < 5) return [];
    return [{ index: item.index, message: `fillin (${squash(item.params.question).slice(0, 40)}…): the key ${JSON.stringify(key)} has ${whole.length} digits before its point and is written plain — key it in powers of ten, as in "1.87\\times10^{4}", and its answerDisplay the same way` }];
  });
}

export const physicsPageKeyHits = (text, items) => [...hintPrintsPageKey(text, items), ...displayPrintsLaterKey(text, items)];
