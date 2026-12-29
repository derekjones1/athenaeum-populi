/**
 * A page's attribution footer prints no answer of the page's text items.
 *
 * The footer stands on the page the item is answered on, and a learner can
 * read it first: Section 2.4 of Physics 1 asked for "torque" in its last
 * Practice item and printed the word a few lines below, in a `Changes:`
 * clause about a worked example. A reader found it; `verify-section` had
 * passed the page (December 24, 2026). The older footer rules
 * (lints-leaks.mjs) read a fill-in's number or expression, an option written
 * as mathematics, and a typed formula, never a word.
 *
 * Every run of the footer's words is asked of the grader itself (`checkText`)
 * against the `textin`'s `answer` and `accept`, so a member, a plural or a
 * singular, a hyphenated or closed spelling, and a British one are all read
 * as grading reads them, and nothing else is. As in the rules for a stem and
 * a hint (lints.mjs, "textin shortcode rules"), a hyphen is a space: the key
 * "genetic drift" is printed by "the genetic-drift figure".
 *
 * Not read: a link's address, the words of a link to openstax.org, whose
 * title is the page's own and stands at its head, and the label `Changes:`
 * that every footer carries. A run that goes over
 * the end of a sentence or out of a parenthesis is no phrase.
 *
 * Not held to it, and why:
 * - A `textin` with an `answerForm`. A formula, an equation, or an ordering
 *   is no word: `footerKeySpellings` (lints-leaks.mjs) reads those.
 * - A `multiplechoice` whose option is words: an option's word stands in a
 *   footer for many another reason (`footerOptionKey`, lints-leaks.mjs). What
 *   is read of it is a clause that states the option as the item's key, on
 *   every book (footer-choice-key.mjs).
 *   (A cloze is a `textin`, and is read: "torque" was one.)
 * - No common word is exempt. Of the 5,610 answers and members the books'
 *   word items take, none is "yes", "no", or a number in words, and of the
 *   names of twelve SI units only meters, kilograms, and mole are among
 *   them; Chemistry's two are avoidable in their footers. The words of the footer's own fixed clauses
 *   ("source", in 1,085 of 1,287 footers; "math", in 126 of the physical
 *   sciences' 179) are each the key of one Biology item, and of none in a
 *   book held to the rule. A page that needs such a word keys another.
 */
import { bookKeyOf, shortcodes } from '../lib/content.mjs';
import { acceptedForms, checkText, closedForm, foldedForms, isHybridKey, normalizeText } from '../../assets/js/lib/text/check-text.mjs';
import { isOrganicName } from '../../assets/js/lib/text/organic-names.mjs';

/**
 * The finished books whose footers still name their text items by their
 * answers, each with its count of such items: none. The three life-sciences
 * books, whose footers listed the key terms each added item was keyed to,
 * stood here on December 24, 2026 (Anatomy and Physiology 880 items, Biology
 * 1,118, Microbiology 465) and were reworded that day. Every book is held to
 * the rule, a new one from its first page; a book put on this list comes off
 * when its footers are reworded (footer-text-key.test.mjs fails while a book
 * with no hit is still on it).
 */
export const FOOTER_TEXT_KEY_OWED = Object.freeze({});

/**
 * A word: what stands between spaces, dashes, hyphens, slashes, and
 * underscores. A figure's file name is words too: "225_Peptide_Bond" printed
 * the key of Anatomy and Physiology 2.5's recall item.
 */
const WORD = /[^\s/\-_\u2010-\u2015]+/g;
/** A word a phrase does not go past: the end of a clause, or of a parenthesis it does not open. */
const closes = (word) => /[;:]$/.test(word) || /\p{L}{3}["”’*_`]*[.?!]["”’)]*$/u.test(word) || (/\)[,.]?$/.test(word) && !word.includes('('));

/**
 * The footer with every link's address, the whole of a link to openstax.org,
 * and the word "lead-in" blanked in place. A lead-in is not lead: 125 footers
 * name one, and on Chemistry's 18.4 the metal is a key.
 */
const readable = (footer) => footer
  // The footer's own label, the same on every page, tells a learner nothing:
  // Biology 45.4 keys "change". Only the first, and only as the label.
  .replace(/\bChanges:/, (label) => `${' '.repeat(label.length - 1)}:`)
  .replace(/\blead-ins?\b/gi, (word) => ' '.repeat(word.length))
  .replace(/\[[^\]]*\]\(https?:\/\/openstax\.org\/[^)]*\)/g, (link) => ' '.repeat(link.length))
  .replace(/\]\([^)\s]*\)/g, (address) => `]${' '.repeat(address.length - 1)}`);

/** Every run of `footer`'s words the grader takes for the item: `[{ index, printed }]`. */
function printedAnswers(footer, words, { answer = '', accept = '' }) {
  const members = [answer, ...accept.split('|')].filter((member) => member.trim());
  if (!members.length) return [];
  const found = [];
  const taken = new Set([
    ...acceptedForms(answer, accept), ...acceptedForms(answer, accept, closedForm),
  ].flatMap((form) => [form, ...foldedForms(form)]));
  // These two are graded by more than their spelling; each run is asked.
  const wider = members.some((member) => isHybridKey(member) || isOrganicName(member.trim()));
  const longest = Math.max(...members.map((member) => (member.match(WORD) ?? []).length)) + 1;
  for (let first = 0; first < words.length; first += 1) {
    for (let last = first; last < Math.min(first + longest, words.length); last += 1) {
      // The grader drops an article; the run that opens after it is the phrase.
      if (last > first && /^(?:the|an?)$/i.test(words[first][0])) break;
      const start = words[first].index;
      const run = footer.slice(start, words[last].index + words[last][0].length);
      if ((wider || taken.has(normalizeText(run)) || taken.has(closedForm(run)))
        && checkText(run, answer, { accept }) === 'correct') {
        found.push({ index: start, printed: run });
        first = last;
        break;
      }
      if (closes(words[last][0])) break;
    }
  }
  return found;
}

/**
 * Every place the page's footer prints a word item's answer, whatever the
 * book: `[{ item, index, printed }]`, all of an item's, so that one pass over
 * the footer clears it.
 */
export function footerTextKeyHits(text) {
  const footer = [...String(text).matchAll(/<small>([\s\S]*?)<\/small>/g)].at(-1);
  if (!footer) return [];
  const body = readable(footer[1]);
  const words = [...body.matchAll(WORD)];
  const at = footer.index + '<small>'.length;
  return [...shortcodes(text, 'textin')].filter((item) => item.params.answerForm === undefined).flatMap((item) => (
    printedAnswers(body, words, item.params).map(({ index, printed }) => ({
      item, index: at + index, printed: printed.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ''),
    }))));
}

/** `(text, filename) → [{ index, message }]`, for a page of a book held to the rule. */
export function footerTextKey(text, filename = '', owed = FOOTER_TEXT_KEY_OWED) {
  if (bookKeyOf(filename) in owed) return [];
  return footerTextKeyHits(text).map(({ item, index, printed }) => ({
    index,
    message: `the footer prints ${JSON.stringify(printed)}, which answers the textin on line ${text.slice(0, item.index).split('\n').length} ("${(item.params.question || '?').slice(0, 50)}…") — a learner can read the footer first; name the thing by where it is or what it shows, never by the item's key or an accept member (docs/authoring-playbook.md, "Neither the note nor the footer prints a key of the page")`,
  }));
}
