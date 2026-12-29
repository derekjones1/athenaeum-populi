/**
 * A Source note directly under a multiple choice, and the option it names by
 * its place.
 *
 * Such a note is read beside the item, by the learner and by the blind
 * solver, so it does not give the key. lints.mjs refuses one that prints the
 * key in words. Anatomy and Physiology 9.1 gave it by place (December 29,
 * 2026): "The source's option b reads …; the page prints a different joint in
 * that position", under an item keyed at option b. A place in a note is the
 * place of the option the SOURCE keys (docs/subjects/life-sciences.md,
 * "Multiple choice"), so a note that names the place of the item's own
 * `answer` is refused; where the page replaced the source's keyed option in
 * its own place, the note quotes that option instead (22.4, "The capillary
 * constricts.").
 *
 * Under an item of two options the place of the source's key is no safer:
 * the page's key is the other one. Anatomy and Physiology 25.5 read "The
 * source keys the second option, which … contradict; the page keys a
 * different option" under a true-or-false item (the same day). So a note
 * that speaks of a key and names either place there is refused too
 * (`sourceKeyPlaceOfTwo`); it says that the source's key is one the section
 * contradicts and that the page keys the other option. A note that names a
 * place and speaks of no key ("the source draws the first option with
 * another slope") is not read.
 *
 * Read as a place:
 * - an ordinal before "option" or "choice", with one word between them or
 *   none ("the second option", "its last printed option"), alone or in a
 *   list ("the second and third options"); "a second correct option" counts
 *   and is not read;
 * - an ordinal with its noun left out ("the page keys a different option and
 *   replaces the first"), where the clause or the note ends after it, or an
 *   "and" or an "or" follows it; only in a note that also says "option",
 *   since "the first" may be a sentence;
 * - a letter after "option", in either case, in parentheses or not, alone or
 *   in a list. The "a" of "an option a reader …" or "the option a reader …"
 *   is the article, and is not read;
 * - a capital letter after a form of "key" ("keyed C", "the source keys B",
 *   "the printed key of D").
 */

const ORDINALS = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth'];
const ORDINAL = `(?:${ORDINALS.join('|')}|last)`;
const LIST = (one) => `${one}(?:(?:\\s*,\\s*(?:and\\s+|or\\s+)?|\\s+(?:and|or)\\s+)(?:the\\s+)?${one})*`;
const LETTER = '(?:\\([a-h]\\)|[a-h](?![\\p{L}\\p{N}’\']))';

const PLACES = [
  new RegExp(`(?<!\\ba\\s+)\\b(${LIST(ORDINAL)})(?:\\s+[\\p{L}-]+)?\\s+(?:options?|choices?)\\b`, 'giu'),
  new RegExp(`(?<!\\b(?:an|the|one|another|no|any|each|this|that)\\s+(?=\\p{L}+\\s+a\\s+\\p{L}))\\b(?:options?|choices?)\\s+(${LIST(LETTER)})`, 'giu'),
  new RegExp(`\\b[Kk]ey(?:s|ed)?\\s+(?:(?:to|as|of|is)\\s+)?[*“"(]*(${LIST('[A-H](?![\\p{L}\\p{N}’\'])')})`, 'gu'),
];
const BARE = new RegExp(`\\bthe\\s+(${LIST(ORDINAL)})(?=\\s*(?:[.,;:)]|$|\\b(?:and|or)\\b))`, 'giu');

/** The Source note directly under an item that ends at `end`: `{ index, text }`, its label left off, or null. */
export function noteUnder(text, end) {
  const note = /^[ \t]*\r?\n[ \t]*\r?\n?[ \t]*(?:\*Source note:\*([^\n]*)|\*\(Source note:([\s\S]*?)\)\*)/.exec(String(text).slice(end, end + 2000));
  return note ? { index: end + note.index, text: note[1] ?? note[2] } : null;
}

/** Every option `note` names by its place among `count`: `[{ at, written }]`, `at` from 0. */
export function placesInNote(note, count) {
  const found = [];
  const patterns = /\boptions?\b/i.test(note) ? [...PLACES, BARE] : PLACES;
  for (const pattern of patterns) {
    for (const match of note.matchAll(pattern)) {
      for (const [word] of match[1].matchAll(/\p{L}+/gu)) {
        const lower = word.toLowerCase();
        const at = lower === 'last' ? count - 1 : ORDINALS.includes(lower) ? ORDINALS.indexOf(lower) : lower.length === 1 ? lower.charCodeAt(0) - 97 : -1;
        if (at >= 0) found.push({ at, written: match[0].trim() });
      }
    }
  }
  return found;
}

/** The words by which `note` names the place of the item's own key, option `at` of `count`, or null. */
export function keyPlaceNamed(note, at, count) {
  return placesInNote(note, count).find((place) => place.at === at)?.written ?? null;
}

/**
 * The words by which `note`, under an item of two options, names a place
 * while it speaks of a key, or null: of two, the source's key gives the
 * page's.
 */
export function sourceKeyPlaceOfTwo(note, count) {
  if (count !== 2 || !/\b(?:re-?)?key(?:s|ed)?\b/i.test(note)) return null;
  return placesInNote(note, count)[0]?.written ?? null;
}
