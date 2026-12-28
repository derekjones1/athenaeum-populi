/**
 * Keyed units — how a book that renders only the exercises its source KEYS
 * is read by the two source gates.
 *
 * Chemistry 2e (docs/subjects/chemistry.md "Exercises") prints an answer for
 * its odd-numbered end-of-section exercises and for every Check Your
 * Learning, and a page builds no item on an answer an author derived. Its
 * exercises differ from the life-sciences books' in three ways the gates
 * have to read:
 *
 *   - the unit an item transcribes is often a LETTERED PART, and the parts
 *     are short ("(a) iron", "(b) 9.000") under a shared lead-in, where the
 *     life-sciences books' parts are whole sentences;
 *   - the answer to part (b) is the "(b) …" segment of ONE solution
 *     paragraph ("(a) 394 ft; (b) 5.9634 km; …");
 *   - most answers are numbers written to the significant figures the data
 *     support, in a decimal or as a × 10ⁿ.
 *
 * `verify-source-coverage` asks whether every keyed unit is on the page and
 * no unkeyed one is; `verify-source-keys` asks whether each item's key is
 * what its unit's answer segment prints. Both read units through this
 * module, so they cannot disagree about what a part is.
 */
import {
  CHAPTER_LEVEL_CLASSES, descendants, firstElement, localName, normalizeText, normalizeWhitespace, parseXml, phraseCoverage, tokenSimilarity,
} from './openstax-source.mjs';
import { stemOf } from './media-stem.mjs';
import { numeralFromNumber, readNumeral } from '../../assets/js/lib/math/significant-figures.mjs';
import { ELEMENTS, chemCanon } from '../../assets/js/lib/text/check-chem.mjs';

/** Books that render only keyed exercises, by source-map book key. */
export const KEYED_ONLY_BOOKS = Object.freeze(['chemistry', 'physics-1']);

/** The source `<section class>` that holds Chemistry's exercises. */
export const KEYED_EXERCISE_CLASS = 'exercises';

/**
 * Every class whose exercises a SECTION page of a keyed-only book carries:
 * Chemistry's one end-of-section class, and University Physics's two (Physics
 * 1 gate rulings, December 23, 2026). No class is in two of the books, so one
 * list serves them all; before it, every one of the gates read a Physics
 * module as holding no exercise and would have passed any page.
 */
export const KEYED_SECTION_CLASSES = Object.freeze([KEYED_EXERCISE_CLASS, 'review-conceptual-questions', 'review-problems']);

/**
 * The classes that belong to a CHAPTER: University Physics keeps each
 * chapter's Additional and Challenge Problems in its last module, and they go
 * on the Chapter Review page, not on that module's section page (decided
 * December 23, 2026; docs/subjects/physics.md, "Decided", 4). Their exercises
 * are units, carrying their class; `keyedUnits`' `scope` gives a page the
 * units it may carry. The list is openstax-source.mjs's, which finds each
 * chapter's review module by it.
 */
export { CHAPTER_LEVEL_CLASSES };

/** University Physics's in-text question, `<note class="check-understanding">` holding an `<exercise>`: the note's class, and its unit's. */
export const CHECK_UNDERSTANDING_CLASS = 'check-understanding';

/**
 * Whether a module is University Physics's, by the classes only it uses: its
 * units then carry `measured`, the answer with its vectors, subscripts, and
 * roots kept (`measuredText`).
 */
export const isMeasuredModule = (document) => descendants(document, (node) => (localName(node) === 'section'
  && (KEYED_SECTION_CLASSES.includes(node.attributes.class) || CHAPTER_LEVEL_CLASSES.includes(node.attributes.class)) && node.attributes.class !== KEYED_EXERCISE_CLASS)
  || (localName(node) === 'note' && node.attributes.class === CHECK_UNDERSTANDING_CLASS)).length > 0;

/** The shortest part that can stand for its exercise without the lead-in. */
const STANDALONE_WORDS = 4;
/** A part at least this long may be matched by its words instead of verbatim… */
const RESTATED_WORDS = 6;
/** …when the question prints this share of them. */
const RESTATED_FLOOR = 0.75;
/** The score of a part matched that way, times the share printed: always below a verbatim part's 1. */
const RESTATED_SCORE = 0.9;
/** How much of the lead-in an item's question must share with the exercise's. */
const LEAD_FLOOR = 0.25;
/** A whole (unlettered) exercise is matched at verify-source-keys' own floor. */
const WHOLE_FLOOR = 0.5;
// ₓ: an unknown subscript (21.1's ³⁶ₓP, the source's X set as the atomic number).
const SUBSCRIPTS = /[₀-₉ₓ]+/g;
const SUPERSCRIPTS = /[⁰¹²³⁴-⁹]+/g;
/**
 * Text with the markup the source never prints removed and the spellings the
 * page and the source disagree on folded, then `normalizeText`ed: inline HTML
 * and TeX control words dropped, Markdown link targets dropped, and a run of
 * Unicode sub/superscript digits read as one number set off by spaces (the
 * page's `C₆H₁₂O₆` and the source's spaced `<sub>` tags both become
 * "c 6 h 12 o 6"). `verify-source-coverage` exports this as `plain`.
 */
export const plain = (value) => normalizeText(String(value ?? '')
  // A grouped number is one number however the comma is spelled: the page's
  // `8{,}119` and `27,340` and the source's `8119` and `27,340` all read
  // as their digits (the math lint requires the grouping the source omits).
  .replace(/(\d)\{,\}(?=\d{3}(?!\d))/g, '$1')
  .replace(/(\d),(?=\d{3}(?!\d))/g, '$1')
  .replace(/<[^>]+>/g, ' ')
  .replace(/\\[a-zA-Z]+/g, ' ')
  .replace(/\]\([^)]*\)/g, ' ')
  .replace(SUBSCRIPTS, (run) => ` ${run.normalize('NFKC')} `)
  .replace(SUPERSCRIPTS, (run) => ` ${run.normalize('NFKC')} `)
  // Chapter 4's formulas and equations, which the source's MathML sets one
  // identifier at a time and the page prints in the book's Unicode print:
  //   an underline under a symbol is a lone "_" (MathML munder; the page's
  //   <u>N</u> is gone with the tags above);
  .replace(/\s+/g, ' ').replace(/ _ /g, ' ')
  //   a nuclide's two-letter symbol the source sets as two identifiers
  //   after its prescripts ("9 3 L i", 21.3's printed 9(d), `<mtext>L</mtext>
  //   <mtext>i</mtext>`, which renders "Li") is one symbol, as the page's
  //   "⁹₃Li" prints it — when the two letters are an element's symbol;
  .replace(/(?<=(?:^|[^\w.,])\d+ [+−–-]?\d+ )([A-Z]) ([a-z])(?![A-Za-z])/g, (pair, capital, small) => (ELEMENTS.has(`${capital}${small}`) ? `${capital}${small}` : pair))
  //   the aqueous state is one word, not "( a q )";
  .replace(/\(\s*a\s+q\s*\)/g, '(aq)')
  //   a two-letter symbol is one word before a state symbol ("H g ( l )");
  .replace(/(?<![A-Za-z])([A-Z]) ([a-z]) (?=\(\s*(?:s|l|g|aq)\s*\))/g, '$1$2 ')
  //   a run of symbols before a subscript or a parenthesis is one formula
  //   ("Pb ( N O 3 )", "Ca F 2", "K N O 3" with the N underlined);
  //   — but a molarity's M after its number is no symbol of the formula
  //   ("0.0784 M C 6 H 5 NH 2", 14.3: the page's "*M* C₆H₅NH₂" keeps it apart);
  .replace(/(?<![A-Za-z])[A-Z][a-z]?(?: [A-Z][a-z]?)+(?= \d| \()/g, (run, at, whole) => (/^M /.test(run) && /\d\s$/.test(whole.slice(0, at))
    ? `M ${run.slice(2).replace(/ /g, '')}` : run.replace(/ /g, '')))
  //   and a coefficient is its own number ("2HNO₃" is the source's "2 HNO 3").
  .replace(/(?<![\w.,])(\d+)(?=[A-Z[(])/g, '$1 ')
  //   A subshell is its shell number and its letter (chapter 6): the page's
  //   "1s²2s²" and "3d orbitals" are the source's "1 <em>s</em><sup>2</sup>"
  //   and "3 <em>d</em> orbitals".
  .replace(/(?<![\w.,])([1-7])([spdf])(?![A-Za-z])/g, '$1 $2'));

const padded = (value) => ` ${value} `;

/**
 * A question without its Markdown link targets: "Using the [periodic
 * table](/physical-sciences/…/a-the-periodic-table/), predict…" reads as the
 * source's "Using the periodic table, predict…". A link is not a word of the
 * stem (docs/subjects/chemistry.md, page skeleton rule 9), and its path is
 * six words no source stem prints — enough to take an unlettered exercise
 * carried one member at a time (2.6's six chlorides) under the floor.
 * …nor is the italic the book sets a state symbol in (docs/subjects/
 * chemistry.md "State symbols"): the page's "4NO₂(*g*)" is the source's
 * "4 NO 2 ( g )", read as the plain "4NO₂(g)" by every reader of the stem —
 * the asterisks kept 13.4's printed 37(a) from printing its own lead-in
 * character for character, and its key fell to the unmatched.
 */
export const plainStateSymbols = (value) => String(value ?? '').replace(/\(\s*\*(s|l|g|aq)\*\s*\)/g, '($1)');
// …and a complex's bracket escaped so that Markdown reads no link —
// "\[Cr(en)₃](NO₃)₃" (19.2's printed 31(e); the notation lint asks for one
// bracket escaped) — is the bracket, never a link's text: the escape is read
// off and the formula kept whole. A destination with a subscript digit in it
// is never a URL (the lint's own test), so the text read twice stays whole.
export const unlinked = (value) => plainStateSymbols(cePrinted(String(value ?? '')
  .replace(/(?<!\\)\[([^\]]*)\]\(([^)]*)\)/g, (link, text, target) => (/[₀-₉]/.test(target) ? link : text))
  .replace(/\\([[\]])/g, '$1')));

const SUB_DIGITS = '₀₁₂₃₄₅₆₇₈₉';
const SUP_CHARS = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '+': '⁺', '-': '⁻', '−': '⁻' };
const asSub = (digits) => [...digits].map((digit) => SUB_DIGITS[digit] ?? digit).join('');
const asSup = (text) => [...text].map((char) => SUP_CHARS[char] ?? char).join('');

/**
 * One mhchem formula or reaction as the book prints it in Unicode:
 * `Na2S(aq) + 2HCl(aq) ->` is "Na₂S(aq) + 2HCl(aq) ⟶", `SO4^2-` "SO₄²⁻",
 * `CuSO4*5H2O` (or `.`) "CuSO₄·5H₂O", `^{7}_{3}Li` "⁷₃Li".
 */
export function ceAsPrint(ce) {
  return String(ce)
    .replace(/<=>/g, '⇌').replace(/->/g, '⟶')
    .replace(/\^\{([^}]*)\}|\^([0-9]*[+\-−]|[0-9]+)/g, (match, braced, bare) => asSup(braced ?? bare))
    .replace(/_\{([0-9]+)\}|_([0-9]+)/g, (match, braced, bare) => asSub(braced ?? bare))
    // A sign set directly after a symbol, a digit, or a parenthesis is a charge ("Cl-(aq)", "Na+").
    .replace(/(?<=[A-Za-z0-9)\]₀-₉])([+\-])(?=[\s(}]|$)/g, (sign) => asSup(sign))
    // A digit after a symbol or a closing bracket is a subscript; a coefficient stands first.
    .replace(/(?<=[A-Za-z)\]₀-₉])([0-9]+)/g, (digits) => asSub(digits))
    .replace(/(?<=[A-Za-z0-9)₀-₉])\s*[*.]\s*(?=[0-9]*[A-Z(])/g, '·');
}

/**
 * Text with every `\ce{…}` set in the book's Unicode print, its `$` and the
 * space between two spans of one reaction split after its arrow
 * (`$\ce{Na2S(aq) + 2HCl(aq) ->}$ $\ce{2NaCl(aq) + H2S(g)}$`, the chapter-4
 * ruling for fill-in and multiple-choice stems) read as one reaction: the
 * source gates read a reaction printed that way exactly as the same reaction
 * typed in Unicode.
 */
export function cePrinted(text) {
  return String(text).replace(/\$?\\ce\{((?:[^{}]|\{[^{}]*\})*)\}\$?/g, (match, ce) => ceAsPrint(ce));
}

/**
 * Text with its TeX math read as the words and symbols it prints: `\ce{…}`
 * in the book's Unicode print, `\text{f}` as "f", `\Delta` as Δ, `^\circ`
 * as °, and the layout a display sets — `\begin{array}{ll}`, `&`, `\\[4pt]`,
 * `\hline`, `\begin{aligned}` — dropped. A selfcheck whose model answer is a
 * source's derivation set as display math (7.5's Hess's-law cycle for the
 * H–Cl bond energy) was read as "begin array ll ce delta circ hline", none of
 * which the source prints, and diverged at 28%.
 */
// A term in one variable set as math — `$4x$`, `$-4x$`, `$x$`,
// `$\frac{4}{3}x$` (13.4's changes in an ICE table) — read as the source
// prints it: "4 x", "−4 x", "( 4 )/( 3 ) x", the sign kept as U+2212.
// Only x, the variable of an ICE table: `$\frac{1}{2}m$` (9.4's kinetic
// energy) and the like keep the reading they had.
const VARIABLE_TERM = /^\s*([+−–-]?)\s*(?:\\[td]?frac\s*\{(\d+)\}\s*\{(\d+)\}|(\d+(?:\.\d+)?))?\s*(x)\s*$/;

export function texAsText(text) {
  return String(text ?? '').replace(/\$\$([\s\S]*?)\$\$|\$([^$]*)\$/g, (match, display, inline) => {
    const term = inline === undefined ? null : VARIABLE_TERM.exec(inline);
    if (term) {
      const [, sign, top, bottom, whole, variable] = term;
      return ` ${/[−–-]/.test(sign) ? '−' : ''}${top ? `( ${top} )/( ${bottom} ) ` : whole ? `${whole} ` : ''}${variable} `;
    }
    return mathAsText(display ?? inline);
  });
}

function mathAsText(tex) {
  return ` ${cePrinted(tex)
    .replace(/\\(?:begin|end)\{[^}]*\}(?:\{[lcr|\s]*\})?/g, ' ')
    .replace(/\\\\(?:\[[^\]]*\])?/g, ' ')
    .replace(/\\(?:hline|quad|qquad|left|right|,|;|!|\s)/g, ' ')
    .replace(/&/g, ' ')
    .replace(/\\(?:text|mathrm|textrm|mathit|operatorname|cancel)\s*\{([^{}]*)\}/g, ' $1 ')
    .replace(/\^\s*\{?\\circ\}?|\\circ/g, '°')
    .replace(/\\Delta/g, 'Δ')
    .replace(/\\(?:cdot|times)/g, '×')
    .replace(/\\[A-Za-z]+/g, ' ')
    // A power of ten stays one, as the source prints it ("5.8 × 10^{−6}",
    // 14.3's printed 35: a self-check that prints each species' value).
    .replace(/10\s*\^\s*\{\s*([−–-]?)\s*(\d+)\s*\}/g, (match, sign, digits) => `10\u0000${sign ? '−' : ''}${digits}\u0001`)
    .replace(/[{}^_]/g, ' ')
    .replace(/\u0000/g, '^{').replace(/\u0001/g, '}')} `;
}

/**
 * The word pairs a module's own glossary makes one: "covalent compound —
 * (also, molecular compound)" gives ["covalent", "molecular"], the shared
 * head noun dropped; "main-group element — (also, representative element)"
 * gives ["main group", "representative"]. Folded as `plain` folds. An answer
 * that says "molecular" to a stem that asks "ionic or covalent" (2.6) is
 * read through them.
 */
export function glossaryAliases(xml) {
  const pairs = [];
  for (const match of String(xml ?? '').matchAll(/<term>([^<]+)<\/term>\s*<meaning[^>]*>\s*\(also,?\s*([^)<]+)\)/g)) {
    const term = plain(match[1]).split(' ').filter(Boolean);
    for (const other of match[2].split(/\s+or\s+|,\s*/)) {
      const alias = plain(other).split(' ').filter(Boolean);
      if (!alias.length) continue;
      let shared = 0;
      while (shared < Math.min(term.length, alias.length) - 1
        && term[term.length - 1 - shared] === alias[alias.length - 1 - shared]) shared += 1;
      const a = term.slice(0, term.length - shared).join(' ');
      const b = alias.slice(0, alias.length - shared).join(' ');
      if (a && b && a !== b && !pairs.some(([x, y]) => (x === a && y === b) || (x === b && y === a))) pairs.push([a, b]);
    }
  }
  return pairs;
}

/**
 * The second names a module's own text gives a word in parentheses, "a
 * cation (a positive ion)", "an anion (a negative ion)" (7.1), as alias
 * pairs `glossaryAliases` gives: [word, name], and the word's regular plural
 * beside the name ("anions" → "negative ion"), since an answer sorts its
 * members in the plural ("P, I, Cl, and O would form anions"). Folded as
 * `plain` folds; one word before the parenthesis, two to four inside it,
 * each with its article.
 */
export function printedGlosses(xml) {
  const pairs = [];
  const text = String(xml ?? '').replace(/<[^>]+>/g, ' ');
  for (const match of text.matchAll(/\b(?:[Aa]n?|[Tt]he)\s+([a-z]{3,})\s+\((?:an?|the)\s+([a-z]+(?:\s+[a-z]+){1,3})\)/g)) {
    const [word, name] = [plain(match[1]), plain(match[2])];
    for (const pair of [[word, name], [`${word}s`, name]]) {
      if (!pairs.some(([a, b]) => a === pair[0] && b === pair[1])) pairs.push(pair);
    }
  }
  return pairs;
}

/** Every alias pair a module gives: its glossary's "(also, …)" and its text's "a cation (a positive ion)". */
export const moduleAliases = (xml) => [...glossaryAliases(xml), ...printedGlosses(xml)];

/**
 * The abbreviations a module prints for a name, in parentheses after it —
 * "the first ionization energy (IE<sub>1</sub>)" (6.5) — as `[name,
 * abbreviation]`, both as printed (the abbreviation's subscript run into
 * it: "IE1"). An abbreviation is one capital, then capitals or small
 * letters, and a subscript number; the name the run of words before the
 * parenthesis whose initials it holds, read back to the first word whose
 * initial is the abbreviation's first letter.
 */
export function printedAbbreviations(xml) {
  const pairs = [];
  const text = String(xml ?? '').replace(/<sub>(\d+)<\/sub>/g, '$1');
  for (const match of text.matchAll(/((?:[A-Za-z]+\s+){0,5}[A-Za-z]+)\s+\(([A-Z][A-Za-z]{0,4}\d*)\)/g)) {
    const words = match[1].split(/\s+/);
    const abbreviation = match[2];
    const initials = abbreviation.replace(/\d+$/, '').toLowerCase();
    // The words whose initials spell the letters of the abbreviation, in order.
    for (let from = words.length - 1; from >= 0; from -= 1) {
      const name = words.slice(from);
      const spelled = name.map((word) => word[0].toLowerCase()).join('');
      if (spelled === initials || (initials.length < name.length && name[0][0].toLowerCase() === initials[0] && initials.split('').every((letter) => spelled.includes(letter)))) {
        // A numbered abbreviation names its ordinal too: IE₁ is the FIRST ionization energy.
        const ordinal = /\d$/.test(abbreviation) && /^(?:first|second|third|fourth|fifth|sixth|seventh)$/i.test(words[from - 1] ?? '');
        const pair = [(ordinal ? [words[from - 1], ...name] : name).join(' ').toLowerCase(), abbreviation];
        if (!pairs.some(([a, b]) => a === pair[0] && b === pair[1])) pairs.push(pair);
        break;
      }
    }
  }
  return pairs;
}

/**
 * A `<media>` element inside a stem, as `markedStemText` writes it: the
 * image's file stem between marks no source text contains.
 */
const MEDIA_MARK = /\s*⟦media:([^⟧]*)⟧\s*/g;
/**
 * Where a marked stem's CLOSING begins: the paragraphs after its last
 * lettered paragraph that carry no label of their own — "(c) the Boyle’s law
 * equation" then "Comment on the likely accuracy of each method." (9.2's
 * Check Your Learning). The closing asks something of every part, or of the
 * parts together; it is no words of the last part (`markedParagraphs`).
 */
const CLOSING_MARK = '⟦closing⟧';
const withoutMarks = (text) => text.replace(MEDIA_MARK, ' ').split(CLOSING_MARK).join(' ').replace(/\s+/g, ' ').trim();
const marksIn = (text) => [...text.matchAll(MEDIA_MARK)].map((match) => match[1]);

/**
 * The lettered parts of a stem or a solution, read IN SEQUENCE — "(a)", then
 * the next "(b)" after it, and so on — as
 * `{ lead, parts: [{ label, text, media }] }`, or null when there are fewer
 * than two. A label counts only where the next expected letter stands at the
 * start of a word, so a state symbol — "(g)", "(s)", "(l)" are letters in
 * parentheses too — is never a part, and parts run past (h). In an answer a
 * label may stand directly before a superscript ("(a)^{133} Cs^{+}", a
 * nuclide's mass number), which `answerText` writes without a space.
 *
 * A stem read by `markedStemText` carries a mark for each image. The marks
 * are taken out of every `text` and listed in the part's `media`, so a part
 * that is ONLY an image ("(a) [structure] (b) [structure]", Chemistry 2.4) is
 * a part with an empty text and one image — and the last of them, which has
 * nothing but its image after the label, is still found.
 *
 * University Physics letters its stems "(a) … (b) …" and its answers "a. …;
 * b. …" (2.2's "a. 1.94 km, 7.24 km; b. proof"; 293 solutions). Read whole,
 * such an answer held every part to all of it, and a part keyed with its
 * sibling's value was confirmed. So an ANSWER that opens with "a." is read by
 * that label too, in sequence, a stray "(c)" or "B." among them included —
 * never a stem, where "a." may be prose. (6.2's printed 57 sets an empty
 * superscript after a label, "c.^{} 2.00 m/s²", and (c) had no answer.)
 */
const DOTTED_OPENING = /^\s*a\.,?(?:\s|$)/;
export function sequentialParts(whole, { answer = false } = {}) {
  // A closing marked after the last lettered paragraph (`CLOSING_MARK`) is
  // read apart: no label is looked for in it, and it is no part's text.
  const [stem, ...closed] = String(whole ?? '').split(CLOSING_MARK);
  const closing = closed.length ? withoutMarks(closed.join(' ')) : '';
  const marks = [];
  let from = 0;
  // A solution is typed more loosely than a stem: a label may follow a
  // semicolon with no space ("…is O₂;(d) F₂…", 8.4) and be followed by a
  // comma ("(c), [H₂] increases", 13.3). Read strictly, both exercises
  // lost every part after the slip and looked half-keyed.
  const before = answer ? '(?:^|[\\s;,])' : '(?:^|\\s)';
  // …and the last label may close the text, its answer being only an image.
  // A stray period after a label is read as a comma is: "… 3 d^{6} . (e).
  // Sm: 1 s^{2} …" (6.4's ions, erratum 3120) left part (e) unanswered and
  // its answer inside (d)'s.
  // …and a number may follow the label with no space: "(a)1.77 × 10^{–7} ;
  // (b) 1.6 × …" (15.1's printed 11) left part (a) holding every part's number.
  const after = answer ? '(?:[,:.]?\\s+|$|(?=\\^\\{)|(?=\\d))' : '(?:\\s+|(?=\\^\\{))';
  for (let code = 97; code <= 122; code += 1) {
    const label = String.fromCharCode(code);
    // (In an answer read out of MathML the label is spaced, "( a ) BaSO 4 ( s
    // ) ⇌ …; ( b ) …": 15.1's Example 1 Check Your Learning — and then it
    // opens the answer or follows a semicolon, as a state "( g )" never does.)
    // …and a STEM that opens "(a)" may drop a later label's first parenthesis:
    // "(a) What was the average velocity of the blast wave? b) Compare this
    // with the speed of sound …" (Physics 1's printed 3.29, and 3.89 on the
    // Chapter Review). Only after a sentence's end and before a capital: read
    // whole, either of two parts' values was confirmed for the other.
    const found = new RegExp(`${before}\\(${label}\\)${after}`).exec(stem.slice(from))
      ?? (answer ? new RegExp(`(?:^|;)\\s*\\(\\s+${label}\\s+\\)\\s+`).exec(stem.slice(from))
        : marks.length ? new RegExp(`(?<=[.?!])\\s+${label}\\)\\s+(?=[A-Z])`).exec(stem.slice(from)) : null);
    if (!found) break;
    marks.push({ label, start: from + found.index, end: from + found.index + found[0].length });
    from = from + found.index + found[0].length;
  }
  if (marks.length < 2 && answer && DOTTED_OPENING.test(stem)) {
    marks.length = 0;
    from = 0;
    for (let code = 97; code <= 122; code += 1) {
      const label = String.fromCharCode(code);
      const found = new RegExp(`(?:(?:^|[\\s;,])(?:\\(${label}\\)|${label}\\.(?:\\^\\{\\s*\\})?)|(?<=[.;]\\s*)${label.toUpperCase()}\\.)(?:,?\\s+|$)`).exec(stem.slice(from));
      if (!found) break;
      marks.push({ label, start: from + found.index, end: from + found.index + found[0].length });
      from += found.index + found[0].length;
    }
  }
  if (marks.length < 2) return null;
  const parts = marks.map((mark, index) => {
    const raw = stem.slice(mark.end, index + 1 < marks.length ? marks[index + 1].start : stem.length);
    return { label: mark.label, text: withoutMarks(raw), media: marksIn(raw) };
  });
  // An answer that only LISTS labels — "(a), (b), (c), (d), and (e)", the
  // nuclei that lie in the band of stability (21.1) — answers the exercise
  // whole: its labels name parts, they do not head answers.
  // (Labels with nothing between them and no "and" or comma are parts whose
  // answers are images — "(a) (b) (c)" — and stay parts.)
  if (answer && /,|\band\b/.test(stem) && parts.every((part) => !part.media.length && !part.text.replace(/\band\b|[.,;]/g, '').trim())) return null;
  const lead = withoutMarks(stem.slice(0, marks[0].start));
  // A stem whose parts finish its lead-in's sentence as a list — "…a shell
  // with (a) n = 2, (b) n = 5, and (c) n as a variable. Note you are only
  // looking at the orbitals with the specified n value, not those at lower
  // energies." (6.3) — ends that sentence in its last part; a sentence after
  // it belongs to the whole question, and every part shares it (`shared`).
  // Each part is the list item, without the comma and "and" that join it.
  // …and a pair joined by "and" alone: "Calculate Δ G ° using (a) free
  // energies of formation and (b) enthalpies of formation and entropies
  // (Appendix G). Do the results indicate …?" (16.4's Example 2 Check Your
  // Learning).
  const JOINED = /(?:,(?:\s+(?:and|or))?|\s+(?:and|or))$/;
  if (!answer && !closing && lead && !/[.?!:]$/.test(lead) && parts.slice(0, -1).every((part) => JOINED.test(part.text))) {
    const last = parts.at(-1);
    const end = /^(.*?[.?!])\s+(?=[A-Z])/.exec(last.text);
    if (end) {
      for (const part of parts.slice(0, -1)) part.text = part.text.replace(JOINED, '');
      const shared = last.text.slice(end[0].length).trim();
      last.text = end[1];
      return { lead, parts, closing: shared, shared: true };
    }
  }
  return { lead, parts, ...(closing ? { closing } : {}) };
}

/**
 * A solution's lettered parts for a stem lettered `labels` (`sequentialParts`
 * with `answer`), read also where the solution letters every part BUT THE
 * FIRST: "E _a = 108 kJ; A = 2.0 × 10^{8} s^{−1} ; k = …; (b) 1.81 × 10^{8} h
 * or …; (c) Assuming …" (12.5's sucrose, no "(a)") — the text before "(b)"
 * is (a)'s answer. Only when that reading letters exactly the stem's parts,
 * from (a), and (a)'s text is not empty.
 */
export function letteredAnswer(answer, labels = []) {
  const read = sequentialParts(answer, { answer: true });
  if (read || labels[0] !== 'a' || labels.length < 2 || /^\s*\(a\)/.test(String(answer ?? ''))) return read;
  const unmarked = sequentialParts(`(a) ${String(answer ?? '').trim()}`, { answer: true })
    // …or "a." left out before "b." (`DOTTED_OPENING`).
    ?? sequentialParts(`a. ${String(answer ?? '').trim()}`, { answer: true });
  return unmarked && unmarked.parts.length === labels.length && unmarked.parts.every((part, index) => part.label === labels[index])
    && unmarked.parts[0].text ? unmarked : null;
}

/**
 * Paragraphs (and display equations) as one marked stem, a `CLOSING_MARK`
 * before the paragraphs that follow the last LETTERED one — a paragraph that
 * opens "(a) ", "(b) ", … — when at least two are lettered and something
 * follows the last. Without lettered paragraphs, the stem as
 * `markedStemText` reads it. With `lists` (an exercise's stem), each item of
 * a lettered list (`letteredItems`) is a lettered paragraph.
 */
export function markedParagraphs(nodes, { lists = false } = {}) {
  const texts = nodes.flatMap((node) => (lists ? letteredItems(node) : null)?.map(({ label, item }) => `(${label}) ${markedStemText(item)}`)
    ?? [stemText(node, { marked: true, lists })]);
  const lettered = texts.map((text, index) => (/^\([a-z]\)\s/.test(text) ? index : -1)).filter((index) => index !== -1);
  const last = lettered.at(-1);
  if (lettered.length < 2 || last === texts.length - 1 || !texts.slice(last + 1).some((text) => withoutMarks(text))) {
    return normalizeWhitespace(texts.join(' '));
  }
  return normalizeWhitespace(`${texts.slice(0, last + 1).join(' ')} ${CLOSING_MARK} ${texts.slice(last + 1).join(' ')}`);
}

/** A problem's stem marked as `markedParagraphs` marks it: its child elements, each read whole. */
const markedProblem = (problem) => markedParagraphs((problem.children || []).filter((child) => typeof child !== 'string'), { lists: true });

/**
 * A nuclide's prescripts: MathML `msubsup` on an EMPTY base, the atomic
 * number below and the mass number above, set before the element's symbol
 * (`<msubsup><mrow/><mn>11</mn><mn>23</mn></msubsup><mtext>Na</mtext>`).
 * Returns `{ atomic, mass }` as text, or null for any other `msubsup`.
 */
function prescripts(node, textOf) {
  if (localName(node) !== 'msubsup') return null;
  const [base, sub, sup] = (node.children || []).filter((child) => typeof child !== 'string');
  if (!base || !sub || !sup || normalizeWhitespace(textOf(base))) return null;
  return { atomic: normalizeWhitespace(textOf(sub)), mass: normalizeWhitespace(textOf(sup)) };
}

/**
 * The items of a list that LETTERS them (`list-type="enumerated"
 * number-style="lower-alpha"`), as `[{ label, item }]`, or null for any other
 * node. Twelve stems of University Physics Volume 1's chapter 9 set their
 * parts so (printed 19 and 25 among them), where the rest of the book and
 * all of Chemistry type "(a) …" in the prose. The page prints the letters
 * the list generates, so they are read as typed ones are.
 */
function letteredItems(node) {
  if (localName(node) !== 'list' || node.attributes?.['list-type'] !== 'enumerated' || node.attributes['number-style'] !== 'lower-alpha') return null;
  const items = (node.children || []).filter((child) => localName(child) === 'item');
  return items.length <= 26 ? items.map((item, index) => ({ label: String.fromCharCode(97 + index), item })) : null;
}

/**
 * Prose of a node with lists, tables, and media left out, every element
 * boundary a space. An exercise's `<problem>` (or a piece of one, `lists`)
 * keeps a list that letters its items, "(a) … (b) …" (`letteredItems`); a
 * worked example's question does not, because its Solution letters its own
 * list and `answerText` reads no letter there to pair the parts by. With `marked`, each `<media>` leaves a mark naming its
 * image's file stem (`sequentialParts` reads and removes them).
 */
function stemText(node, { marked = false, lists = localName(node) === 'problem' } = {}) {
  const parts = [];
  const visit = (candidate) => {
    if (typeof candidate === 'string') { parts.push(candidate); return; }
    const name = localName(candidate);
    if (name === 'media' && marked) {
      // A table printed as an image ("This table has two main columns …",
      // 15.2's printed 68 ICE table) is transcribed as a Markdown table, the
      // image dropped (playbook "Figures"): no drawing a model answer owes.
      if (/^\s*This table\b/i.test(candidate.attributes?.alt || '')) return;
      const image = descendants(candidate, (child) => localName(child) === 'image')[0];
      const file = stemOf(image?.attributes?.src || '');
      if (file) parts.push(` ⟦media:${file}⟧ `);
      return;
    }
    const lettered = lists ? letteredItems(candidate) : null;
    if (lettered) {
      for (const { label, item } of lettered) { parts.push(` (${label}) `); visit(item); }
      return;
    }
    if (['list', 'table', 'media', 'figure'].includes(name)) return;
    // MathML `mphantom` is an invisible spacer: its content is never printed
    // (21.2's ²³⁸₉₂U sets a phantom 1 before the 92 to align it; read, it was "192").
    if (name === 'mphantom') return;
    // A nuclide's prescripts read mass number first, as the page prints
    // them (`\ce{^{7}_{3}Li}`, ⁷₃Li): MathML lists the subscript first.
    const nuclide = prescripts(candidate, (child) => stemText(child));
    if (nuclide) { parts.push(` ${nuclide.mass} ${nuclide.atomic} `); return; }
    for (const child of candidate.children || []) visit(child);
  };
  visit(node);
  return normalizeWhitespace(parts.join(' '));
}

/** A stem with a mark where each image stands — the text `sequentialParts`
 * splits when a part may be only an image. Never shown and never matched:
 * `stemText` is the stem. */
export const markedStemText = (node) => stemText(node, { marked: true });

/**
 * An answer node as text a numeral can be read out of: `<sup>` and MathML
 * `msup` exponents written `^{…}`, a MathML fraction as `(a)/(b)`, every
 * other element boundary a space. "2.957 × 10<sup>−2</sup> L" reads
 * "2.957 × 10^{−2} L", and a nuclide's MathML prescripts read
 * "^{23}_{11} Na".
 */
const TABLE_EDGE = '\u241E';
export function answerText(node) {
  let rowsSplit = false;
  const visit = (candidate) => {
    if (typeof candidate === 'string') return candidate;
    const name = localName(candidate);
    const inner = () => (candidate.children || []).map(visit).join(' ');
    if (name === 'title') return '';
    // An invisible spacer (`mphantom`, 21.2's ²³⁸₉₂U): never printed, so never read.
    if (name === 'mphantom') return '';
    if (name === 'sup') return `^{${normalizeWhitespace(inner()).replace(/\s+/g, '')}}`;
    if (name === 'sub') return ` _${normalizeWhitespace(inner())} `;
    // A nuclide's prescripts, in the grader's own writing: "^{23}_{11} Na".
    const nuclide = prescripts(candidate, visit);
    if (nuclide) return ` ^{${nuclide.mass.replace(/\s+/g, '')}}_{${nuclide.atomic.replace(/\s+/g, '')}} `;
    if (name === 'msup') {
      const [base, exponent] = (candidate.children || []).filter((child) => typeof child !== 'string');
      return `${base ? visit(base) : ''}^{${exponent ? normalizeWhitespace(visit(exponent)).replace(/\s+/g, '') : ''}}`;
    }
    if (name === 'mfrac') {
      const [top, bottom] = (candidate.children || []).filter((child) => typeof child !== 'string');
      return ` (${top ? visit(top) : ''})/(${bottom ? visit(bottom) : ''}) `;
    }
    // An equation set as a table whose second row labels the species under
    // them by their Brønsted-Lowry roles (14.3's printed 8: "Mg(OH)₂(s) +
    // 2HCl(aq) ⟶ Mg²⁺(aq) + 2Cl⁻(aq) + 2H₂O(l)" over "BB BA – – CB CA"): the
    // equation, then each labelled species by its column, "; roles: Mg ( OH
    // ) 2 (BB), HCl (BA), …", as `roleLabelOption` reads a labelled answer.
    if (name === 'mtable') {
      const rows = (candidate.children || []).filter((child) => typeof child !== 'string' && localName(child) === 'mtr');
      const cells = (row) => (row.children || []).filter((child) => typeof child !== 'string' && localName(child) === 'mtd')
        .map((cell) => normalizeWhitespace(visit(cell)));
      if (rows.length === 2) {
        const [species, labels] = rows.map(cells);
        if (labels.some(Boolean) && labels.every((label) => /^(?:|BA|BB|CA|CB)$/.test(label))) {
          const roles = labels.map((label, at) => (label && species[at]
            ? `${species[at].replace(/\(\s*(?:s|l|g|a\s*q)\s*\)/g, ' ').replace(/[+⟶→]\s*$/, '').trim().replace(/^\d+\s*(?=[A-Z])/, '')} (${label})` : null)).filter(Boolean);
          return ` ${species.join(' ')} ; roles: ${roles.join(', ')} `;
        }
      }
      // Equations set one per row (18.1's printed 3: three tables of three
      // rows, "Na + I₂ ⟶ 2NaI" over "2Na + Se ⟶ Na₂Se" over …): each row an
      // equation of its own, the rows joined by " ; " as `answerEquations`
      // reads several — run together, the rows read as no equation at all,
      // and a model answer that changes one was never compared.
      const lines = rows.map((row) => normalizeWhitespace(visit(row)));
      // Tables side by side in one answer are separated the same way.
      if (rows.length >= 2 && lines.every((line) => (line.match(/[⟶→⇌]/g) || []).length === 1)) {
        rowsSplit = true;
        return ` ${TABLE_EDGE}${lines.join(' ; ')}${TABLE_EDGE} `;
      }
    }
    return ` ${inner()} `;
  };
  const text = normalizeWhitespace(visit(node)).replace(/\s*\^\{/g, '^{');
  // Two such tables side by side are joined by " ; "; an edge anywhere else is dropped.
  return rowsSplit ? text.replace(new RegExp(`${TABLE_EDGE}\\s*${TABLE_EDGE}`, 'g'), ' ; ').replace(new RegExp(`\\s*${TABLE_EDGE}\\s*`, 'g'), ' ').trim() : text;
}

// A sign is U+2212, an en dash (the source prints "–802 kJ"), or a hyphen —
// but only where no digit or letter stands before it, so the dash of a
// range ("68–71 cm") is never a minus.
// The first alternative is a power of ten with no coefficient — "× 10^{−2}",
// the factor an SI prefix stands for — read before the general numeral so its
// "10" is never taken for the number ten.
const NUMERAL_IN_TEXT = /(?<![\w.^{])(?:[×x]\s*)?10\s*\^\{\s*[−–-]?\d+\s*\}|(?<![\w.^{])[−–-]?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?(?:\s*[×x]\s*10\s*\^\{\s*[−–-]?\d+\s*\})?|(?<![\w.^{])[−–-]?\.\d+/g;
// A unit's own exponent ("cm^{3}", "mol^{−1}") is not a number the answer
// states; only the exponent of a power of ten is read, with its coefficient.
const UNIT_EXPONENT = /(?<!(?:^|[\s×x(])10\s*)\^\{[^}]*\}/g;

/**
 * Every numeral an answer segment prints, each as significant-figures.mjs
 * reads it (exact value, and the figures the writing shows): plain decimals,
 * thousands-grouped whole numbers, and `a × 10^{n}`.
 */
/**
 * A stray space after the decimal point of a leading zero — 17.3's "−0. 47
 * V" — closed up: one numeral, since no sentence ends at "0." before a digit.
 */
export const strayPointSpace = (text) => String(text ?? '').replace(/(?<![\d.])([−–-]?0)\.\s+(?=\d)/g, '$1.');

export function printedNumerals(text) {
  const numerals = [];
  for (const match of strayPointSpace(text).replace(UNIT_EXPONENT, ' ').matchAll(NUMERAL_IN_TEXT)) {
    const written = match[0]
      .replace(/[−–]/g, '-')
      .replace(/,(?=\d{3})/g, '')
      .replace(/^[×x]\s*/, '')
      .replace(/\s*[×x]\s*10\s*\^\{\s*(-?\d+)\s*\}/, '\\times10^{$1}')
      .replace(/^10\s*\^\{\s*(-?\d+)\s*\}$/, '10^{$1}');
    const numeral = readNumeral(written);
    if (numeral && numeral.rest === '') numerals.push({ ...numeral, printed: match[0] });
  }
  return numerals;
}

/*
 * One part answered in two units (Chemistry 2e 5.1: "(a) 47.6 J/°C; 11.38
 * cal °C⁻¹", "1310 J; 313 cal"). The page carries one fill-in per unit, each
 * closing with a sentence that names its unit ("Enter the heat capacity in
 * J/°C.", "Enter the heat in calories."), and both source gates read the
 * unit word: the keys gate holds each item to the number printed under the
 * unit its closing names, the coverage gate requires an item per unit.
 *
 * A unit is read by its leading energy unit — what tells the two numbers of
 * such an answer apart — J, kJ, cal, kcal, and the food Calorie (capital C),
 * by symbol or name.
 */
const UNIT_FAMILIES = [
  ['kJ', /^(?:kJ\b|kilojoules?\b)/i],
  ['kcal', /^(?:kcal\b|kilocalories?\b)/i],
  ['J', /^(?:J\b|joules?\b)/i],
  ['Cal', /^Cal(?:ories?)?\b/],
  ['cal', /^(?:cal\b|calories?\b)/i],
];
/** The energy unit a text opens with ("J/°C", "calories per degree"), or null. */
export function unitFamily(text) {
  const opening = String(text ?? '').trim();
  const found = UNIT_FAMILIES.find(([, pattern]) => pattern.test(opening));
  return found ? found[0] : null;
}

/** Each number of an answer with the energy unit printed after it: [{ numeral, unit }]. */
export function answerUnits(answer) {
  const out = [];
  for (const piece of String(answer ?? '').split(/[;,]|\s(?:or|and)\s/)) {
    const [numeral] = printedNumerals(piece);
    if (!numeral) continue;
    const unit = unitFamily(piece.slice(piece.indexOf(numeral.printed) + numeral.printed.length));
    if (unit) out.push({ numeral, unit });
  }
  return out;
}

/**
 * The units of a part the source asks in two units and answers in both
 * ("How much heat, in joules and in calories, …?" → "1310 J; 313 cal"), else
 * []. The stem must name both: "41,360 J/mol or 41.4 kJ/mol" (10.3) is one
 * value written twice under a stem that asks it once, and either number is
 * the key.
 */
export function twoUnitAnswer(answer, stem) {
  const asked = new Set([...String(stem ?? '').matchAll(/\bin\s+(?:the\s+)?(\S+)/gi)].map((match) => unitFamily(match[1])).filter(Boolean));
  const units = [...new Set(answerUnits(answer).map((entry) => entry.unit))].filter((unit) => asked.has(unit));
  return units.length >= 2 ? units : [];
}

/*
 * One part answered with several quantities, each NAMED in the answer
 * (Chemistry 2e 12.1), carried as one fill-in per quantity — or a fill-in
 * for those a learner can compute and a self-check for one that follows
 * from the learner's own graph — each fill-in closing with the quantity it
 * asks. Three ways an answer names them:
 *   - an interval in a heading: "average rate, 0 − 10 s = 0.0375 mol
 *     L⁻¹ s⁻¹; average rate, 10 − 20 s = 0.0265 …", asked "Enter the
 *     average rate between 0.0 s and 10.0 s in mol/L/s.";
 *   - a heading of words: "average rate for B formation = 0.0188 …;
 *     instantaneous rate for B formation = 0.012 …", asked by the word
 *     that tells the headings apart ("Enter the average rate of …");
 *   - a formula after each number: "1.05 × 10⁻⁶ mol/L/s, N₂ and 3.15 ×
 *     10⁻⁶ mol/L/s, H₂.", asked "Enter the rate of production of N₂ in
 *     mol/L/s.".
 * `verify-source-keys` holds each fill-in to the quantity its closing
 * names; `verify-source-coverage` renders the part only when every
 * quantity has its item.
 */
const INTERVAL_IN_HEAD = /(\d+(?:\.\d+)?)\s*[−–-]\s*(\d+(?:\.\d+)?)\s*([A-Za-z]+)\b/;
const QUANTITY_STOP = new Set(['the', 'and', 'for', 'of', 'rate', 'rates']);
/** The Arrhenius equation's symbols, each a heading's whole text, and the names a closing asks them by. */
// A change of a state function by its symbol (18.3's printed 41: "ΔH° = 87
// kJ; ΔG° = 44 kJ"), asked by "Enter the standard enthalpy change …".
const SYMBOL_QUANTITIES = [[/^E\s*_?\s*\{?\s*a\s*\}?$/, 'activation energy'], [/^A$/, 'frequency factor'], [/^k$/, 'rate constant'],
  [/^(?:Δ|\\Delta)\s*H\s*°?$/, 'enthalpy change'], [/^(?:Δ|\\Delta)\s*G\s*°?$/, 'free energy change'], [/^(?:Δ|\\Delta)\s*S\s*°?$/, 'entropy change']];
/**
 * The named quantities of an answer segment, or [] — each `{ printed,
 * numeral, interval, words, formula }` — only when EVERY piece of the
 * segment is one, and there are two or more.
 */
export function labelledQuantities(answer) {
  const text = String(answer ?? '').trim().replace(/\s*\.\s*$/, '');
  const table = tableQuantities(text);
  if (table.length) return table;
  const rows = colonRows(text);
  if (rows.length) return rows;
  // A heading is "name = value", or a name of words alone and a colon (17.4's
  // printed 29: "standard cell potential: 1.50 V, spontaneous; cell potential
  // under stated conditions: 1.43 V, spontaneous"); a heading a number opens
  // is a point, read by `colonRows` above.
  const headed =text.split(';').map((piece) => piece.trim()).filter(Boolean)
    .map((piece) => ({ piece, match: /^([^=]*?[A-Za-z][^=]*?)\s*=\s*([^=]+)$/.exec(piece) ?? /^([A-Za-z][A-Za-z\s-]*[A-Za-z])\s*:\s*([^:=]*\d[^:=]*)$/.exec(piece) }));
  if (headed.length >= 2 && headed.every((entry) => entry.match)) {
    const entries = headed.map(({ piece, match }) => {
      const interval = INTERVAL_IN_HEAD.exec(match[1]);
      // A heading that is the Arrhenius symbol of its quantity (12.5's
      // sucrose: "E _a = 108 kJ; A = 2.0 × 10^{8} s^{−1} ; k = …") is read
      // as the quantity's name, by which a closing asks it ("Enter the
      // frequency factor in s⁻¹.").
      const symbol = SYMBOL_QUANTITIES.find(([pattern]) => pattern.test(match[1].replace(/\*/g, '').trim()));
      return {
        printed: piece,
        numeral: printedNumerals(match[2])[0],
        interval: interval ? { from: Number(interval[1]), to: Number(interval[2]), unit: interval[3] } : null,
        words: plain(symbol ? symbol[1] : match[1].replace(INTERVAL_IN_HEAD, ' ')).split(' ').filter((word) => /^[a-z]{3,}$/.test(word) && !QUANTITY_STOP.has(word)),
        ...(symbol ? { name: symbol[1] } : {}),
        formula: null,
      };
    });
    // Each heading must tell its quantity apart — by an interval, or by a
    // word no other heading has. A heading that is only a symbol ("X CH₃OH =
    // 0.590", 11.4's mole fractions) is read by `heldNumber`'s own reader.
    const told = entries.every((entry) => entry.interval)
      || entries.every((entry) => entry.words.some((word) => !entries.some((other) => other !== entry && other.words.includes(word))));
    if (told && entries.every((entry) => entry.numeral)) return entries;
  }
  const after = text.split(/\s+and\s+|;/).map((piece) => /^(.*\d.*?),\s*([A-Z][A-Za-z0-9 _()]*?)\s*$/.exec(piece.trim()));
  if (after.length >= 2 && after.every(Boolean)) {
    const entries = after.map((match) => ({
      printed: match[0],
      numeral: printedNumerals(match[1])[0],
      interval: null,
      words: [],
      formula: chemCanon(match[2], 'formula'),
    }));
    if (entries.every((entry) => entry.numeral && entry.formula) && new Set(entries.map((entry) => entry.formula)).size === entries.length) return entries;
  }
  return [];
}

/*
 * A TABLE as the answer (Chemistry 2e 12.4's nitroglycerine: "[ A ] _0 ( M )
 * k × 10^{3} (s^{−1} ) 4.88 2.45 3.52 2.51 …"): two column headings, the
 * second a quantity printed times a power of ten, then the rows, each the
 * first column's value (the row's name: the experiment's initial
 * concentration) and the quantity. One entry per row, its `numeral` the
 * quantity itself — 2.45 under "k × 10³" is 2.45 × 10⁻³ — and its `row` the
 * first column's value, by which a closing sentence names it ("Enter the
 * rate constant for the experiment with an initial concentration of 4.88
 * mol/L, in s⁻¹."). Both gates read it through `labelledQuantities`.
 */
const TABLE_ANSWER = /^(.*?\S)\s+[A-Za-z]\s*×\s*10\s*\^\{\s*([−–-]?\d+)\s*\}\s*\(([^)]*)\)\s+((?:\d+(?:\.\d+)?\s*)+)$/;
function tableQuantities(text) {
  const table = TABLE_ANSWER.exec(text);
  if (!table) return [];
  const values = table[4].trim().split(/\s+/);
  if (values.length < 4 || values.length % 2) return [];
  const power = -Number(table[2].replace(/[−–]/, '-'));
  const entries = [];
  for (let at = 0; at < values.length; at += 2) {
    const numeral = printedNumerals(`${values[at + 1]} × 10^{${power}}`)[0];
    entries.push({ printed: `${values[at]} ${values[at + 1]}`, numeral, interval: null, words: [], formula: null, row: Number(values[at]) });
  }
  return entries.every((entry) => entry.numeral) && new Set(entries.map((entry) => entry.row)).size === entries.length ? entries : [];
}

/*
 * A value per listed point, each after the point and a colon (Chemistry 2e
 * 14.7's titration Check Your Learning: "0.00: 1.000; 15.0: 1.5111; 25.0: 7;
 * 40.0: 12.523", or "0.00 mL: 2.37; …; 25.00 mL: 8.29"): one entry per
 * point, its `numeral` the value, its `row` the point's number, by which a
 * closing sentence names it ("Enter the pH at 15.0 mL of added base." — 25.0
 * and the answer's 25.00 are one point). Every piece must be one, two or
 * more, the points distinct and in one unit (or none).
 */
const COLON_ROW = /^([−–-]?\d+(?:\.\d+)?)\s*([A-Za-z]+)?\s*:\s*(\S.*)$/;
function colonRows(text) {
  const pieces = text.split(';').map((piece) => piece.trim()).filter(Boolean);
  if (pieces.length < 2) return [];
  const entries = [];
  for (const piece of pieces) {
    const match = COLON_ROW.exec(piece);
    if (!match) return [];
    const numerals = printedNumerals(match[3]);
    if (numerals.length !== 1) return [];
    entries.push({ printed: piece, numeral: numerals[0], interval: null, words: [], formula: null, row: Number(match[1].replace(/[−–]/, '-')), rowPrinted: match[1], rowUnit: match[2] ?? null });
  }
  const unitsUsed = new Set(entries.map((entry) => entry.rowUnit).filter(Boolean));
  return new Set(entries.map((entry) => entry.row)).size === entries.length && unitsUsed.size <= 1 ? entries : [];
}

/**
 * The one quantity of `entries` (labelledQuantities) that an item's closing
 * sentence asks for: by its interval ("between 0.0 s and 10.0 s"), by its
 * formula, or by the one heading word no other heading shares — or null.
 */
export function askedQuantity(entries, closing) {
  const text = String(closing ?? '');
  // A table's row, by the value of its first column the closing names.
  if (entries.every((entry) => entry.row !== undefined)) {
    const named = new Set([...text.matchAll(/(?<![\d.])\d+(?:\.\d+)?(?![\d.])/g)].map((match) => Number(match[0])));
    const hit = entries.filter((entry) => named.has(entry.row));
    return hit.length === 1 ? hit[0] : null;
  }
  if (entries.every((entry) => entry.interval)) {
    const named = /\bbetween\s+(\d+(?:\.\d+)?)\s*([A-Za-z]+)\s+and\s+(\d+(?:\.\d+)?)\s*([A-Za-z]+)/.exec(text);
    if (!named) return null;
    const hit = entries.filter((entry) => entry.interval.from === Number(named[1]) && entry.interval.to === Number(named[3])
      && entry.interval.unit === named[2] && entry.interval.unit === named[4]);
    return hit.length === 1 ? hit[0] : null;
  }
  if (entries.every((entry) => entry.formula)) {
    const words = new Set(text.split(/\s+/).map((word) => chemCanon(word.replace(/[.,;:?]+$/, ''), 'formula')).filter(Boolean));
    const hit = entries.filter((entry) => words.has(entry.formula));
    return hit.length === 1 ? hit[0] : null;
  }
  const words = new Set(plain(text).split(' '));
  const hit = entries.filter((entry) => entry.words
    .filter((word) => !entries.some((other) => other !== entry && other.words.includes(word)))
    .some((word) => words.has(word)));
  return hit.length === 1 ? hit[0] : null;
}

/** The energy unit an item's closing sentence names ("Enter the heat in calories."), or null. */
export function closingUnit(question) {
  const closing = String(question ?? '').trim().split(/(?<=[.?!][)”’"]?)\s+/).pop();
  // Only an added "Enter … in <unit>." sentence: the source's own question
  // names both units ("How much heat, in joules and in calories, …?").
  const named = /^Enter\b.*\bin\s+(\S.*?)\.?$/.exec(closing);
  return named ? unitFamily(named[1]) : null;
}

/*
 * Lettered parts that are only the units of one sentence — "What is the
 * activity of a sample containing 1.00mg of tritium (a) in Bq and (b) in
 * Ci?" (21.6's Check Your Learning, fs-idp8743280; docs/subjects/chemistry.md
 * `two-units`) — are that one question asked in two units: each item prints
 * the sentence without the lettered units and closes "Enter the activity in
 * becquerels." / "… in curies.". Such a part is read by the unit its closing
 * names, by symbol or name: the energy units, and the activity units.
 */
const PART_UNIT_FAMILIES = [
  ...UNIT_FAMILIES,
  ['Bq', /^(?:Bq\b|[Bb]ecquerels?\b)/],
  ['Ci', /^(?:Ci\b|[Cc]uries?\b)/],
];
const partUnitFamily = (text) => {
  const opening = String(text ?? '').trim();
  return PART_UNIT_FAMILIES.find(([, pattern]) => pattern.test(opening))?.[0] ?? null;
};

/** The unit a lettered part that is only "in <unit>" (with a joining "and"/"or") asks — "in Bq and" → "Bq" — or null. */
export function unitOnlyPart(partText) {
  const match = /^in\s+(\S+?)(?:,?\s+(?:and|or))?\s*[?.]?$/i.exec(String(partText ?? '').trim());
  return match ? partUnitFamily(match[1]) : null;
}

/** The unit (energy or activity) an item's added "Enter … in <unit>." closing names, or null (`unitOnlyPart`). */
export function closingPartUnit(question) {
  const closing = String(question ?? '').trim().split(/(?<=[.?!][)”’"]?)\s+/).pop();
  const named = /^Enter\b.*\bin\s+(\S.*?)\.?$/.exec(closing);
  return named ? partUnitFamily(named[1]) : null;
}

/**
 * Each Check Your Learning of a module, whole: the question a worked
 * `<example>` ends with — the titled paragraph and any paragraph between it
 * and the `Answer:` note — as `{ id, cls, stem, keyed, answer }`, the id the
 * example's with `#check` appended.
 */
export function checkYourLearning(document) {
  const found = [];
  for (const example of descendants(document, (node) => localName(node) === 'example')) {
    const children = (example.children || []).filter((child) => typeof child !== 'string');
    const titleOf = (node) => normalizeWhitespace(stemText(firstElement(node, 'title') || { children: [] }));
    // An example may end with more than one Check Your Learning, each with
    // its own Answer note (5.2's fs-idp13199280: the copper's initial
    // temperature, then the final temperature). The first keeps the id
    // `<example id>#check` every page and ledger already cites; the second is
    // `#check2`, the third `#check3`.
    const starts = children.map((child, index) => (localName(child) === 'para' && /^check your learning\.?$/i.test(titleOf(child)) ? index : -1)).filter((index) => index !== -1);
    starts.forEach((at, ordinal) => {
      const next = starts[ordinal + 1] ?? children.length;
      const answerAt = children.findIndex((child, index) => index > at && index < next && localName(child) === 'note' && /^answer:?$/i.test(titleOf(child)));
      // Its paragraphs and the display equations between them: a Hess's-law
      // Check Your Learning prints its reactions as <equation>s (5.3's
      // "Calculate ΔH for the process: [equation] from the following
      // information: [two equations]"), and without them the stem is eight
      // words that read like any exercise that prints one of those reactions.
      const paragraphs = children.slice(at, answerAt === -1 ? at + 1 : answerAt).filter((child) => localName(child) === 'para' || localName(child) === 'equation');
      const read = (options) => normalizeWhitespace(paragraphs.map((para) => stemText(para, options)).join(' ')).replace(/^check your learning\.?\s*/i, '');
      const stem = read();
      if (!stem) return;
      // Marked by paragraph, so a closing after the last lettered paragraph
      // is told from that part (`markedParagraphs`).
      const marked = markedParagraphs(paragraphs).replace(/^check your learning\.?\s*/i, '');
      // The example whose Check Your Learning this one leans on ("the sweetened
      // tea described in [Example 3.14]", 3.3): the page restates that one's
      // given data (`unitFor`; the gate probe builds the item so).
      const links = paragraphs.flatMap((para) => descendants(para, (node) => localName(node) === 'link' && node.attributes['target-id']));
      const leansLink = links.find((link) => link.attributes['target-id'] !== example.attributes.id
        && descendants(document, (node) => localName(node) === 'example' && node.attributes.id === link.attributes['target-id']).length);
      const leans = leansLink?.attributes['target-id'];
      // The drawings set between its paragraphs and the Answer note (20.1:
      // "Name the following molecule:" and then the molecule), by file stem —
      // two Check Your Learnings of one text are told apart by them.
      const stemMedia = children.slice(at, answerAt === -1 ? at + 1 : answerAt)
        .flatMap((child) => (localName(child) === 'media' ? [child] : localName(child) === 'figure' ? descendants(child, (node) => localName(node) === 'media') : []))
        .map((media) => (descendants(media, (node) => localName(node) === 'image')[0]?.attributes?.src || '').split('/').pop().replace(/\.[a-z0-9]+$/i, ''))
        .filter(Boolean);
      found.push({
        ...(stemMedia.length ? { stemMedia } : {}),
        ...(leans ? { leansOn: leanTarget(document, paragraphs, leansLink, leans) } : {}),
        id: `${example.attributes.id || ''}#check${ordinal ? ordinal + 1 : ''}`, cls: 'check-your-learning', stem, marked,
        keyed: answerAt !== -1, answer: answerAt === -1 ? '' : answerText(children[answerAt]),
        answerMarked: answerAt === -1 ? '' : markedStemText(children[answerAt]),
      });
    });
  }
  return found;
}

/**
 * What a Check Your Learning that links another example leans on: that
 * example's own Check Your Learning (`<id>#check`) where the thing it names
 * is there — "the sweetened tea described in [Example 3.14]" (3.3), whose
 * tea is that example's Check Your Learning — or the example itself (`<id>`,
 * no keyed unit) where the thing is in the example's question and not its
 * Check Your Learning: "the antifreeze described in [Example 11.1]" (11.4,
 * fs-idp5504000#check) is the worked example's antifreeze, and the ammonia
 * solution of that example's Check Your Learning restated before it made
 * the gate probe read the item as the ammonia one. The thing is the last
 * word before the link, "described in" / "from" / "in" dropped; a link
 * this cannot read keeps the `#check` reading.
 */
function leanTarget(document, paragraphs, link, target) {
  const para = paragraphs.find((candidate) => (candidate.children || []).includes(link));
  const before = para ? normalizeWhitespace(stemText({ children: para.children.slice(0, para.children.indexOf(link)) })) : '';
  const thing = /([a-z][a-z-]+)\s+(?:described\s+)?(?:in|from|of)\s*$/i.exec(before)?.[1]?.toLowerCase();
  const [targetExample] = descendants(document, (node) => localName(node) === 'example' && node.attributes.id === target);
  if (!thing || !targetExample) return `${target}#check`;
  const children = (targetExample.children || []).filter((child) => typeof child !== 'string');
  const checkAt = children.findIndex((child) => localName(child) === 'para'
    && /^check your learning\.?$/i.test(normalizeWhitespace(stemText(firstElement(child, 'title') || { children: [] }))));
  const words = (nodes) => new Set(normalizeWhitespace(nodes.map((node) => stemText(node)).join(' ')).toLowerCase().split(/[^a-z-]+/));
  if (checkAt !== -1 && words(children.slice(checkAt)).has(thing)) return `${target}#check`;
  return words(children.slice(0, checkAt === -1 ? children.length : checkAt)).has(thing) ? target : `${target}#check`;
}

/**
 * Where a worked example's solution opens among its children, or -1: the
 * paragraph titled "Solution", or, in a Physics example with none, what
 * follows its Strategy, to the Significance. Four of Physics 1's 217 are set
 * so — the working goes on in the Strategy (5.5's package on a scale), in the
 * lettered list under it (6.3's flat curve, 10.5's rod and sphere), or in a
 * paragraph with no title (13.2's g at 400 km) — and none of the four was
 * listed (December 24, 2026).
 */
export function solutionStart(children, physics) {
  const opens = (child, words) => localName(child) === 'para' && words.test(normalizeWhitespace(stemText(firstElement(child, 'title') || { children: [] })));
  const titled = children.findIndex((child) => opens(child, /^solution\b/i));
  if (titled !== -1 || !physics) return titled;
  const strategy = children.findIndex((child, index) => index > 0 && opens(child, /^strategy\b/i));
  if (strategy === -1 || strategy + 1 >= children.length || opens(children[strategy + 1], /^(?:check your learning|significance)\.?$/i)) return -1;
  return strategy + 1;
}

/**
 * Each worked example of a module, whole: the question it asks — every
 * paragraph and equation before its titled `Solution` paragraph, the
 * example's own title dropped — and the Solution, up to the Check Your
 * Learning it ends with, as `answerText`. A Knowledge Check of a keyed-only
 * book re-asks the question and keys what the Solution prints
 * (docs/knowledge-check-playbook-chemistry.md, "Where the items come from").
 * Returns `{ id, cls, title, stem, marked, keyed, answer, leansOn, figures }`:
 * `leansOn` is the other example its question links ("the soft drink from
 * [Example 3.14]"), `figures` how many images the question holds.
 *
 * University Physics titles three parts, Strategy, Solution, and Significance
 * (docs/subjects/physics.md): the question ends before the Strategy, and the
 * answer before the Significance, whose numbers compare the result with
 * something else and would confirm a wrong key. One with no part titled
 * Solution is read as `solutionStart` says.
 */
export function workedExamples(xml) {
  const document = typeof xml === 'string' ? parseXml(xml) : xml;
  const physics = isMeasuredModule(document);
  const found = [];
  for (const example of descendants(document, (node) => localName(node) === 'example')) {
    const children = (example.children || []).filter((child) => typeof child !== 'string');
    const titleOf = (node) => normalizeWhitespace(stemText(firstElement(node, 'title') || { children: [] }));
    const solutionAt = solutionStart(children, physics);
    if (solutionAt < 1) continue;
    const checkAt = children.findIndex((child, index) => index > solutionAt && localName(child) === 'para' && /^(?:check your learning|significance)\.?$/i.test(titleOf(child)));
    const strategyAt = children.findIndex((child, index) => index > 0 && index < solutionAt && localName(child) === 'para' && /^strategy\b/i.test(titleOf(child)));
    const asked = children.slice(0, strategyAt === -1 ? solutionAt : strategyAt);
    const worked = children.slice(solutionAt, checkAt === -1 ? children.length : checkAt);
    const title = titleOf(asked[0]);
    const read = (options) => {
      const text = normalizeWhitespace(asked.map((child) => stemText(child, options)).join(' '));
      return title && text.startsWith(title) ? text.slice(title.length).trim() : text;
    };
    const stem = read();
    if (!stem) continue;
    const leans = asked.flatMap((child) => descendants(child, (node) => localName(node) === 'link' && node.attributes['target-id']))
      .map((link) => link.attributes['target-id']).find((target) => target !== example.attributes.id
        && descendants(document, (node) => localName(node) === 'example' && node.attributes.id === target).length);
    const marked = read({ marked: true });
    // The question as `answerText` writes it: a subscript is ` _2 ` and an
    // exponent `^{−9}`, so the numbers it GIVES can be told from the digits
    // of a formula ("the bond order for O 2" gives no 2, 8.4) and a power of
    // ten is one number, not a 10 and a −9 (6.1).
    const stemPrint = normalizeWhitespace(asked.map((child) => answerText(child)).join(' '));
    found.push({
      ...(leans ? { leansOn: leans } : {}),
      id: example.attributes.id || '', cls: 'worked-example', title, stem, marked, stemPrint,
      keyed: true, answer: normalizeWhitespace(worked.map((child) => answerText(child)).join(' ')),
      answerMarked: normalizeWhitespace(worked.map((child) => markedStemText(child)).join(' ')),
      ...(physics ? { measured: normalizeWhitespace(worked.map((child) => measuredText(child)).join(' ; ')) } : {}),
      figures: marksIn(marked).length + asked.filter((child) => localName(child) === 'figure').length,
    });
  }
  return found;
}

/**
 * The parts an answer NAMES instead of answering one by one — "Only (b)",
 * "(a), (b), (c), (d), and (e)" — as their labels, or null. Such an answer
 * says yes to the parts it names and no to the rest (13.3: which additions
 * raise the ionization; 21.1: which nuclei lie in the band of stability) —
 * or after a few words that end "in" ("This situation occurs in (a) and
 * (b).", 13.2: for which reactions of another exercise K_c equals K_P).
 */
export function namedParts(answer) {
  const text = String(answer ?? '').trim().replace(/[.;]$/, '').replace(/^[A-Z][a-z]*(?:\s+[a-z]+){0,3}\s+in\s+(?=\([a-z]\))/, '');
  if (!/^(?:only\s+)?\([a-z]\)(?:\s*,?\s*(?:and\s+)?\([a-z]\))*$/i.test(text)) return null;
  // Labels with nothing between them — no comma, no "and", no "only" — head
  // answers that are images ("(a) [diagram] (b) [diagram]", 6.4's orbital
  // diagrams, read without their images): parts, not a list of names.
  if (/\)\s*\(/.test(text) && !/,|\band\b|^only\b/i.test(text)) return null;
  return [...text.matchAll(/\(([a-z])\)/gi)].map((match) => match[1].toLowerCase());
}

/**
 * A reaction quotient and the direction the system proceeds, in one answer
 * — "Q _c 25 proceeds left", "Q _c undefined proceeds left", "Q _c = 6.45 ×
 * 10^{3} , forward." (13.2) — as `{ value, direction }`, or null. The page
 * carries it as two items, the quotient (a fill-in, or a self-check where it
 * is no number) and the direction (a multiple choice), and the coverage gate
 * requires both.
 */
export function quotientAndDirection(answer) {
  const match = /^\s*\*?Q\s*\*?\s*_?\s*\{?\s*[cP]?\s*\}?\s*\*?\s*=?\s*(.+?)\s*,?\s+(?:proceeds\s+)?(left|right|forward|reverse)\s*[.;]?\s*$/i.exec(String(answer ?? ''));
  return match ? { value: match[1].trim(), direction: match[2].toLowerCase() } : null;
}

/**
 * The coefficient of x in a change of an ICE table, as a number — the
 * source's "−2 x", "+2 x", "( 4 )/( 3 ) x", "– ( 1 )/( 4 ) x", "x", the
 * page's key `-2x`, `2x`, `\frac{4}{3}x`, `-\frac{1}{4}x` — or null for
 * anything else.
 */
export function changeInX(text) {
  const folded = String(text ?? '').replace(/\*/g, '').replace(/[−–]/g, '-').replace(/\\[td]?frac/g, '\\frac').replace(/\s+/g, '');
  const match = /^([+-]?)(?:\\frac\{(\d+)\}\{(\d+)\}|\((\d+)\)\/\((\d+)\)|(\d+(?:\.\d+)?))?x$/.exec(folded);
  if (!match) return null;
  const [, sign, fn, fd, pn, pd, whole] = match;
  const size = fn ? Number(fn) / Number(fd) : pn ? Number(pn) / Number(pd) : whole ? Number(whole) : 1;
  return sign === '-' ? -size : size;
}

/**
 * A part that is a reaction and its row of changes in an ICE table, some
 * entries given and the rest blank — "2 SO 3 ( g ) ⇌ 2 SO 2 ( g ) + O 2 ( g )
 * change ___ ___ + x", answered "−2 x , +2 x" (13.4's [11]; its Example 1
 * Check Your Learning prints the row with no "change", and its answer prints
 * the given entry too: "2 x , x , −2 x") — as one entry per column, `{
 * species, given, change }`: the species is the formula without its
 * coefficient and state (`tight`), `change` the coefficient of x
 * (`changeInX`), given or answered. A pure solid or liquid has no column
 * where the row is one entry short (NH₄Cl(s), Ni(s)). Null where the part is
 * no such row, or the answer is not one change per blank (or per column).
 *
 * The reaction may print a plain arrow (15.1's [1], "AgI ( s ) ⟶ Ag + ( a q )
 * + I − ( a q ) x _____"), and the answer may reprint the whole part — the
 * reaction, then every entry of the row, each answered one underlined ("AgI (
 * s ) ⇌ Ag^{+} ( a q ) + I^{−} ( a q ) x x _"): the row is then read after
 * the answer's last state, its underline marks dropped, one entry per column.
 */
/**
 * The reaction of a part that is a reaction and its row of changes (`iceRow`),
 * without the row — what the page's stem prints, the row itself set as a
 * table above the items (13.4's [11]) — or null for any other part.
 */
export function rowReaction(partText) {
  const text = String(partText ?? '');
  const last = [...text.matchAll(/\(\s*(?:g|s|l|aq|a q)\s*\)/g)].at(-1);
  if (!ICE_ARROW.test(text) || !last) return null;
  const row = text.slice(last.index + last[0].length).replace(/^\s*change\b/, '');
  return row.trim() && !row.replace(/_{3,}|[+−–-]?\s*(?:\(\s*\d+\s*\)\s*\/\s*\(\s*\d+\s*\)\s*)?(?:\d+(?:\.\d+)?\s*)?x\b/g, '').trim()
    ? text.slice(0, last.index + last[0].length) : null;
}

/**
 * The given entry a page's stem states in words — "The change for O₂ is
 * $+x$." (13.4's [11], its row set as a table above the items) — as `{
 * species, change }`, or null where the stem states none.
 */
export function statedChange(question) {
  const stated = /\bThe change for\s+(?:\$\\ce\{)?([^\s$}]+)\}?\$?\s+is\s+\$([^$]+)\$/.exec(String(question ?? ''));
  return stated ? { species: tight(stated[1]), change: changeInX(stated[2]) } : null;
}

const ICE_ARROW = /[⇌⟶]/;
const ICE_ENTRY = /_{3,}|[+−–-]?\s*(?:\(\s*\d+\s*\)\s*\/\s*\(\s*\d+\s*\)\s*)?(?:\d+(?:\.\d+)?\s*)?x\b/g;
/** An answer that reprints its part (`iceRow`): the row after its reaction, the underline marks dropped, entry by entry; else null. */
const reprintedRow = (answer) => {
  const text = String(answer ?? '');
  const last = [...text.matchAll(/\(\s*(?:g|s|l|aq|a q)\s*\)/g)].at(-1);
  if (!ICE_ARROW.test(text) || !last) return null;
  const row = text.slice(last.index + last[0].length).replace(/(^|\s)_(?=\s|$)/g, ' ').replace(/[;.]\s*$/, '');
  const entries = [...row.matchAll(ICE_ENTRY)].map((match) => match[0]);
  return entries.length && !row.replace(ICE_ENTRY, '').trim() && !entries.some((entry) => /^_+$/.test(entry)) ? entries : null;
};

export function iceRow(partText, answer) {
  const text = String(partText ?? '');
  const states = [...text.matchAll(/\(\s*(?:g|s|l|aq|a q)\s*\)/g)];
  if (!ICE_ARROW.test(text) || !states.length) return null;
  const last = states.at(-1);
  const reaction = text.slice(0, last.index + last[0].length);
  const row = text.slice(last.index + last[0].length).replace(/^\s*change\b/, '');
  const entries = [...row.matchAll(/_{3,}|[+−–-]?\s*(?:\(\s*\d+\s*\)\s*\/\s*\(\s*\d+\s*\)\s*)?(?:\d+(?:\.\d+)?\s*)?x\b/g)].map((match) => match[0]);
  if (!entries.length || row.replace(/_{3,}|[+−–-]?\s*(?:\(\s*\d+\s*\)\s*\/\s*\(\s*\d+\s*\)\s*)?(?:\d+(?:\.\d+)?\s*)?x\b/g, '').trim()) return null;
  // (A charge printed apart, "Ag + ( a q )", is no plus between species.)
  const species = reaction.split(ICE_ARROW).flatMap((side) => side.split(/\s\+\s(?!\(\s*(?:g|s|l|aq|a q)\s*\))/)).map((piece) => piece.trim()).filter(Boolean)
    .map((piece) => ({ species: tight(piece).replace(/^\d+/, '').replace(/\((?:g|s|l|aq)\)$/, ''), condensed: /\(\s*(?:s|l)\s*\)\s*$/.test(piece) }));
  const columns = species.length === entries.length ? species
    : species.filter((entry) => !entry.condensed).length === entries.length ? species.filter((entry) => !entry.condensed) : null;
  if (!columns) return null;
  const values = (reprintedRow(answer) ?? String(answer ?? '').replace(/[;.]\s*$/, '').split(/\s*[,;]\s*/)).map((value) => changeInX(value));
  if (values.some((value) => value === null)) return null;
  const blanks = entries.map((entry, at) => (/^_+$/.test(entry) ? at : -1)).filter((at) => at !== -1);
  if (!blanks.length || (values.length !== blanks.length && values.length !== entries.length)) return null;
  return columns.map((column, at) => {
    const given = !/^_+$/.test(entries[at]);
    const change = given ? changeInX(entries[at]) : values.length === entries.length ? values[at] : values[blanks.indexOf(at)];
    return { species: column.species, given, change };
  });
}

/** The column of an `iceRow` whose change a closing sentence asks ("Enter the change for SO₃ in terms of x."), or null. */
export function askedChange(row, closing) {
  const asked = /\bchange (?:for|in|of)\s+(?:\$\\ce\{)?([^\s$}]+)/i.exec(String(closing ?? ''));
  if (!asked || !row) return null;
  const species = tight(asked[1].replace(/[?,.;]+$/, ''));
  const own = row.filter((column) => column.species === species);
  return own.length === 1 ? own[0] : null;
}

const STRESS_NOUN = { T: 'temperature', V: 'volume', P: 'pressure' };
/**
 * One stress's response, of an answer that gives one per stress — "T
 * increase = shift right, V decrease = shift left"; "T increase = shift
 * right, V = no effect" (13.3's [8], under "How will an increase in
 * temperature affect …? How will a decrease in the volume … affect each?")
 * — for an item that asks ONE stress: the clause whose letter is the stress
 * the question names (temperature, volume, pressure), and whose change word,
 * where it prints one, the question prints too. Null unless the answer gives
 * two or more stresses and the question names exactly one of them.
 */
export function stressClause(answer, question) {
  return askedStress(stressClauses(answer), question)?.response ?? null;
}

/** An answer's stresses (`stressClause`) as `[{ stress, change, response }]`, or [] unless it gives two or more. */
export function stressClauses(answer) {
  const clauses = String(answer ?? '').split(/[,;]\s*/).map((clause) => /^\s*\*?([TVP])\*?\s*(increase|decrease)?\s*=\s*(.+?)\s*\.?\s*$/.exec(clause)).filter(Boolean)
    .map(([, letter, change, response]) => ({ stress: STRESS_NOUN[letter], change: change ?? null, response }));
  return clauses.length >= 2 && new Set(clauses.map((clause) => clause.stress)).size === clauses.length ? clauses : [];
}

/** The one of `stressClauses` a question asks — its stress named, and its change word where it prints one — or null. */
export function askedStress(clauses, question) {
  const asked = ` ${String(question ?? '').toLowerCase().replace(/[?.,;:]/g, ' ')} `;
  const named = clauses.filter((clause) => asked.includes(` ${clause.stress} `));
  if (named.length !== 1) return null;
  return !named[0].change || asked.includes(` ${named[0].change} `) ? named[0] : null;
}

/**
 * One species' response, of an answer that gives one per species in square
 * brackets — "[H _2 ] increases, [CO] decreases, [CH _3 OH] increases"
 * (13.3's [10] and [12], one multiple choice per species) — for an item whose
 * closing asks "the concentration of" one of them: that species' words. Null
 * unless the answer brackets two or more species and the closing names one.
 */
export function speciesClause(answer, closing) {
  return askedSpecies(speciesClauses(answer), closing)?.said ?? null;
}

/** An answer's bracketed species and their words (`speciesClause`) as `[{ species, said }]`, or [] unless it brackets two or more. */
export function speciesClauses(answer) {
  // The answer's first sentence is nothing but such clauses — never a
  // sentence of reasons that brackets a species in passing ("… which will
  // react with [CH 3 CO 2 −] …. Thus, [CH 3 CO 2 −] decreases and …", 14.6).
  const opening = String(answer ?? '').trim().split(/\.\s+(?=[A-Z])/)[0].replace(/[.;]\s*$/, '');
  // The solid's amount is said as its mass: "mass of NiCO _3 ( s ) increases,
  // [Ni^{2+} ] increases, [ CO 3^{2−} ] decreases" (15.1's Example 12 Check
  // Your Learning), its species `mass:` and the formula.
  const clauseOf = (piece) => {
    const bracketed = /^\[([^\][]+)\]\s*((?:increases|decreases|no change)(?: slightly)?)$/.exec(piece);
    if (bracketed) return { species: tight(bracketed[1]), printed: bracketed[1].replace(/[\s_]/g, ''), said: bracketed[2] };
    const mass = /^mass of\s+(.+?)\s*(?:\(\s*s\s*\))?\s+((?:increases|decreases|no change)(?: slightly)?)$/.exec(piece);
    return mass ? { species: `mass:${tight(mass[1])}`, printed: `mass of ${mass[1].replace(/[\s_]/g, '')}`, said: mass[2] } : null;
  };
  const clauses = opening.split(/\s*,\s*(?:and\s+)?|\s+and\s+/).map((piece) => clauseOf(piece.trim()));
  if (clauses.length < 2 || !clauses.every(Boolean)) return [];
  return new Set(clauses.map((clause) => clause.species)).size === clauses.length ? clauses : [];
}

/**
 * A lettered answer whose lead names its columns and each part answers one
 * word per column — "Effect on amount of solid CaHPO _4 , [Ca^{2+} ], [OH^{–}
 * ]: (a) increase, increase, decrease; … (e) increase, no effect, no effect"
 * (15.3's printed 105) — as `speciesClauses` reads clauses: one
 * `{ species, printed, said }` per column, the solid's amount its `mass:`
 * column, or [] unless the part's words stand one to a column. The column is
 * paired with the item by the closing's quantity (`askedSpecies`), never by
 * the part's own compound: part (e) adds the solid itself.
 */
export function effectColumns(lead, text) {
  const head = /^\s*Effect on\s+(.+?)\s*:\s*$/i.exec(String(lead ?? ''));
  if (!head) return [];
  const columns = head[1].split(/\s*,\s*(?:and\s+)?/).map((piece) => {
    const bracketed = /^\[([^\][]+)\]$/.exec(piece.trim());
    if (bracketed) return { species: tight(bracketed[1]), printed: `[${bracketed[1].replace(/[\s_]/g, '')}]` };
    const solid = /^(?:the\s+)?(?:amount|mass) of\s+(?:solid\s+)?(.+?)\s*(?:\(\s*s\s*\))?$/i.exec(piece.trim());
    return solid ? { species: `mass:${tight(solid[1])}`, printed: `amount of solid ${solid[1].replace(/[\s_]/g, '')}` } : null;
  });
  const words = String(text ?? '').trim().replace(/[;,.]\s*$/, '').split(/\s*,\s*/);
  if (columns.length < 2 || !columns.every(Boolean) || words.length !== columns.length
    || !words.every((word) => /^(?:increases?|decreases?|no (?:effect|change))$/i.test(word))) return [];
  return columns.map((column, at) => ({ ...column, said: words[at] }));
}

/** The one of `speciesClauses` whose concentration a closing sentence asks, or null. */
export function askedSpecies(clauses, closing) {
  // (The solid's amount, "What is the effect on the amount of solid NiCO₃?", is its `mass:` clause.)
  const solid = /\b(?:amount|mass) of (?:solid\s+)?(\S+)/i.exec(String(closing ?? ''));
  if (solid) return clauses.find((clause) => clause.species === `mass:${tight(solid[1].replace(/[?,.;]+$/, ''))}`) ?? null;
  const asked = /\bconcentration of\s+(\S+)/i.exec(String(closing ?? ''));
  if (!asked) return null;
  const species = tight(asked[1].replace(/[?,.;]+$/, ''));
  return clauses.find((clause) => clause.species === species) ?? null;
}

/** A part or an answer as the words that name a sample: its parenthetical
 * asides ("(18.02 g/mol)") and its articles and "of" dropped, space-padded. */
const sampleWords = (text) => padded(plain(String(text ?? '').replace(/\([^)]*\)/g, ' '))
  .split(' ').filter((word) => word && !['of', 'the', 'a', 'an'].includes(word)).join(' '));

/**
 * A lettered exercise answered by NAMING ONE of its parts — "Which of the
 * following represents the least number of molecules? (a) 20.0 g of H₂O
 * (18.02 g/mol) (b) 77.0 g of CH₄ … (e) …", answered "20.0 g H₂O represents
 * the least number of molecules since…" (3.1). Its parts are not questions:
 * they are the closed set the stem asks the learner to choose from, and the
 * page carries the exercise as ONE multiple choice whose options are the
 * parts (docs/subjects/chemistry.md "Exercises", the row "one of a closed set
 * the stem or its figure names"). Returns `{ lead, choices: [{ label, text }],
 * chosen }`, or null: the lead-in must ask "which of the following", the
 * answer must letter nothing and list no labels ("Only (b)" is one yes/no per
 * part), and it must name exactly one part by that part's own words.
 */
export function closedSet(stem, answer) {
  const lettered = sequentialParts(stem);
  if (!lettered) return null;
  const choices = lettered.parts.map(({ label, text }) => ({ label, text }));
  if (echoedNamedPart(stem, answer)) return null;
  // An answer that is ONE part's letter and that part's own words, and
  // nothing else — "(e) molecular crystals" under "Which best describes these
  // crystals? (a) ionic (b) covalent network … (e) molecular crystals";
  // "(b) metallic solid" under "Substance A is likely a(n): (a) ionic solid
  // (b) metallic solid …" (10.5) — chooses that part, whatever the lead-in
  // asks: the parts are the options.
  const echoed = /^\s*\(([a-z])\)\s*(.+?)\s*\.?\s*$/.exec(String(answer ?? ''));
  if (echoed && lettered.parts.some((part) => part.label === echoed[1] && tight(part.text).replace(/\.$/, '') === tight(echoed[2]))) {
    // …except under "Which of the following …?" that names no extreme
    // ("Which of the following will increase the percent of NH₃ …? (a) …"
    // → "(b) The addition of HCl", 14.3's printed 23): a lone letter there
    // says yes to its part and no to the others — the `names-parts` row, as
    // 13.3 carries the same question ("Only (b)") — not one choice of three.
    if (!echoedNamesParts(lettered.lead)) return { lead: lettered.lead, choices, chosen: echoed[1] };
    return null;
  }
  if (!/\bwhich of the following\b/i.test(lettered.lead)) return null;
  // A lone letter under a lead-in that asks for THE one part with the most
  // or least of something ("For which of the following substances is the
  // least energy required …?" → "(d)", 7.5): one choice, not one part named
  // among several — "Only (b)" or a list of letters stays yes or no per part.
  const lone = namedParts(answer);
  if (lone?.length === 1 && !/^\s*only\b/i.test(answer) && SUPERLATIVE.test(lettered.lead) && choices.some((choice) => choice.label === lone[0])) {
    return { lead: lettered.lead, choices, chosen: lone[0] };
  }
  if (!answer || sequentialParts(answer, { answer: true }) || namedParts(answer)) return null;
  // …or by its LETTER, as the one the answer calls the answer: "Although
  // both (b) and (c) are correct, (e) encompasses both and is the best
  // answer." (6.4, whose options are the stem's own "(d) Both Mg and S (e)
  // Both Si and S").
  const byLetter = chosenLetter(answer);
  if (byLetter && choices.some((choice) => choice.label === byLetter)) return { lead: lettered.lead, choices, chosen: byLetter };
  // …or by the one letter the answer prints, in the sentence that answers
  // the lead-in's "most" or "least": "Under which of the following sets of
  // conditions does a real gas behave most like an ideal gas …?" → "… The
  // conditions described in (b), high temperature and low pressure, are
  // therefore most likely to yield ideal gas behavior." (9.6).
  const letters = [...new Set([...String(answer).matchAll(/\(([a-z])\)/g)].map((match) => match[1]))];
  const extreme = /\b(?:most|least)\b/i;
  if (letters.length === 1 && extreme.test(lettered.lead) && choices.some((choice) => choice.label === letters[0])
    && String(answer).split(/(?<=[.?!])\s+/).some((sentence) => sentence.includes(`(${letters[0]})`) && extreme.test(sentence))) {
    return { lead: lettered.lead, choices, chosen: letters[0] };
  }
  const asked = askedTwice(lettered, answer);
  if (asked) return { lead: lettered.lead, choices, chosen: asked[0].label, asked };
  const said = sampleWords(answer);
  const named = lettered.parts.filter((part) => sampleWords(part.text).trim() && said.includes(sampleWords(part.text)));
  if (named.length !== 1) return null;
  return { lead: lettered.lead, choices, chosen: named[0].label };
}

/**
 * Two questions over one closed set, each answered by naming one part in a
 * sentence of its own that carries the question's word: "Which of the
 * following carbonates will precipitate first? Which will precipitate last?
 * Explain. (a) MgCO 3 • 3 H 2 O K sp = 1 × 1 0 − 5 … (e) MnCO 3 K sp = 8.8 ×
 * 1 0 − 11" → "MnCO _3 will form first since … MgCO _3 •3H _2 O will be the
 * last to precipitate since …" (15.1's printed 59). A part is named by its
 * formula, the words before any "K sp" it prints. Returns `[{ word, label }]`
 * in the lead-in's order, or null.
 */
const ASKED_WORD = /\b(first|last)\b/i;
function askedTwice(lettered, answer) {
  const words = [...String(lettered.lead).matchAll(/\bWhich\b[^?]*\?/g)].map((match) => ASKED_WORD.exec(match[0])?.[1]?.toLowerCase());
  if (words.length !== 2 || words.some((word) => !word) || words[0] === words[1]) return null;
  const formulaOf = (part) => tight(part.text.split(/\s+K\s*_?\s*sp\b/)[0]);
  const sentences = String(answer ?? '').split(/(?<=[.?!])\s+/);
  const asked = words.map((word) => {
    const own = sentences.filter((sentence) => new RegExp(`\\b${word}\\b`, 'i').test(sentence));
    if (own.length !== 1) return null;
    const said = tight(own[0]);
    const hits = lettered.parts.filter((part) => formulaOf(part) && said.includes(formulaOf(part)));
    const longest = hits.filter((part) => !hits.some((other) => other !== part && formulaOf(other).includes(formulaOf(part))));
    return longest.length === 1 ? { word, label: longest[0].label } : null;
  });
  return asked.every(Boolean) && asked[0].label !== asked[1].label ? asked : null;
}

/** A "which of the following" lead-in with no extreme and no "best": its lone echoed letter names a part (yes), not a choice. */
const echoedNamesParts = (lead) => /\bwhich of the following\b/i.test(lead) && !SUPERLATIVE.test(lead) && !/\bbest\b/i.test(lead);

/**
 * The part an answer names by its letter and its own words alone — "(b) The
 * addition of HCl" — under a lead-in `echoedNamesParts` reads as asking
 * which parts: its label, as `namedParts` gives "Only (b)"; else null.
 */
export function echoedNamedPart(stem, answer) {
  const lettered = sequentialParts(stem);
  const echoed = /^\s*\(([a-z])\)\s*(.+?)\s*\.?\s*$/.exec(String(answer ?? ''));
  if (!lettered || !echoed || !echoedNamesParts(lettered.lead)) return null;
  const same = (part) => tight(part.text).replace(/\.$/, '') === tight(echoed[2]) || (sampleWords(part.text).trim() && sampleWords(part.text) === sampleWords(echoed[2]));
  return lettered.parts.some((part) => part.label === echoed[1] && same(part)) ? [echoed[1]] : null;
}

/** A lead-in that asks for the one part at an extreme: "the least energy", "the most energy", "the largest", "the highest". */
const SUPERLATIVE = /\bthe\s+(?:most|least|largest|smallest|greatest|highest|lowest|strongest|weakest|longest|shortest|best)\b/i;

/** The one part letter an answer calls THE answer ("(e) … is the best answer", "(c) is correct"), or null. */
export function chosenLetter(answer) {
  const found = [...String(answer ?? '').matchAll(/\(([a-z])\)(?:[^().;]|\((?![a-z]\))[^)]*\))*?\bis\s+(?:the\s+)?(?:(?:best|correct|right)\s+)?(?:answer|correct)\b/gi)]
    .map((match) => match[1].toLowerCase());
  return new Set(found).size === 1 ? found[0] : null;
}

/** How alike an option must read to a part to be that part. */
const CHOICE_FLOOR = 0.5;

/**
 * The part each multiple-choice option is, as labels in option order, or
 * null unless the options are the parts one for one — every part an option,
 * no option two parts, none of them a part the stem does not print. An
 * option is the part it prints word for word; failing that, the one part it
 * reads most like by its words, clearly ahead of the next: a page that
 * corrects one value of a sample (3.1 prints CH₄'s molar mass 16.04 g/mol
 * where the source prints 16.06, with a Source note) still offers that part.
 */
export function choiceLabels(choices, options = []) {
  if (!choices?.length || options.length !== choices.length) return null;
  const labels = options.map((option) => {
    const exact = choices.filter((choice) => tight(choice.text) === tight(option));
    if (exact.length === 1) return exact[0].label;
    // A part that prints a constant in math ("MgCO 3 • 3 H 2 O K sp = 1 × 1 0
    // − 5", 15.1's printed 59), as an option "MgCO₃·3H₂O, $K_\text{sp} = 1
    // \times 10^{-5}$": character for character but for the times sign, the
    // comma before the constant, and the dot of a hydrate.
    const loose = (value) => tight(value).replace(/[×,]/g, '').replace(/[•∙]/g, '·');
    const near = choices.filter((choice) => loose(choice.text) === loose(option));
    if (near.length === 1) return near[0].label;
    const ranked = choices.map((choice) => ({ label: choice.label, score: tokenSimilarity(choice.text, option) }))
      .sort((a, b) => b.score - a.score);
    return ranked[0].score >= CHOICE_FLOOR && ranked[0].score > (ranked[1]?.score ?? 0) ? ranked[0].label : null;
  });
  return labels.every(Boolean) && new Set(labels).size === choices.length ? labels : null;
}

/**
 * An answer that sorts the parts by LETTER under the stem's categories —
 * "ionic: (b), (d), (e), (g), and (i); covalent: (a), (c), (f), (h), (j),
 * and (k)" (7.2) — regrouped by part: a Map from label to its category
 * ("ionic"), or null unless every segment is a category and a list of
 * labels only, two segments or more, and no label is in two.
 */
export function categoryLetterParts(answer) {
  const segments = String(answer ?? '').trim().replace(/[.;]$/, '').split(';')
    .map((segment) => /^\s*([A-Za-z][A-Za-z -]*?)\s*:\s*((?:\(\s*[a-z]\s*\)\s*,?\s*(?:and\s+)?)+)$/.exec(segment));
  if (segments.length < 2 || !segments.every(Boolean)) return null;
  const byPart = new Map();
  for (const [, category, labels] of segments) {
    for (const [, label] of labels.matchAll(/\(\s*([a-z])\s*\)/g)) {
      if (byPart.has(label)) return null;
      byPart.set(label, category.trim());
    }
  }
  return byPart;
}

/**
 * An answer that sorts the parts under category HEADS and still answers
 * each part — "amphiprotic: (a) NH₃ + H₃O⁺ ⟶ …, …; (b) …; not amphiprotic:
 * (c) Br⁻; (d) NH₄⁺; (e) AsO₄³⁻" (14.1's [13]): a Map from each of the
 * exercise's `labels` to the head it stands under ("amphiprotic"), or null
 * unless there are two heads or more, every label stands under one, and none
 * under two. The parts' own answers are read as before; this is the
 * category a "Is this species amphiprotic?" choice is held to.
 */
export function categoryHeadParts(answer, labels) {
  const text = String(answer ?? '');
  const heads = [...text.matchAll(/(?:^|[;.]\s*)([A-Za-z][A-Za-z -]*?)\s*:\s*(?=\(\s*[a-z]\s*\))/g)];
  if (heads.length < 2) return null;
  const byPart = new Map();
  for (const [index, head] of heads.entries()) {
    const body = text.slice(head.index + head[0].length, index + 1 < heads.length ? heads[index + 1].index : text.length);
    for (const [, label] of body.matchAll(/(?:^|[\s;,])\(\s*([a-z])\s*\)/g)) {
      if (!labels.includes(label)) continue;
      if (byPart.has(label)) return null;
      byPart.set(label, head[1].trim());
    }
  }
  return labels.every((label) => byPart.has(label)) ? byPart : null;
}

/**
 * An answer lettered by ROLE first and part second — "Oxidized: (a) Sn²⁺;
 * (b) Hg; (c) Al; reduced: (a) H₂O₂; (b) PbO₂; …" (17.1) — regrouped by
 * part: a Map from label to "Oxidized: Sn²⁺; reduced: H₂O₂; …", or null
 * when the answer is not that shape. Read in sequence, such an answer gives
 * part (c) everything after its first "(c)".
 */
export function roleFirstParts(answer) {
  const text = String(answer ?? '');
  const heads = [...text.matchAll(/(?:^|[;.]\s*)([A-Za-z][A-Za-z ]*(?:=\s*[A-Za-z ]+)?):\s*(?=\(a\)\s)/g)];
  if (heads.length < 2) return null;
  const byPart = new Map();
  heads.forEach((head, index) => {
    const body = text.slice(head.index + head[0].length, index + 1 < heads.length ? heads[index + 1].index : text.length);
    for (const part of sequentialParts(body, { answer: true })?.parts ?? []) {
      // The series' "and" before the last part ("(c) Mg(s); and (d) MnO₂(s)",
      // 17.2's printed 5) belongs to the series, not to part (c)'s value.
      const value = part.text.replace(/[;,.]?\s*\band\s*$/, '').replace(/[;,.]\s*$/, '').trim();
      byPart.set(part.label, [...(byPart.get(part.label) || []), `${head[1].trim()}: ${value}`]);
    }
  });
  return byPart.size ? new Map([...byPart].map(([label, roles]) => [label, roles.join('; ')])) : null;
}

/**
 * The text a keyed exercise's stem is SPLIT from. Usually its own stem, with
 * its images marked. But nine keyed exercises of Chemistry 2e ask about
 * "each reaction in [another exercise]" or "each cell in the previous
 * exercise" and answer part by part — "(a) 0.435 mol Na…; (b) …" — for parts
 * their own stem does not print: the parts are the OTHER exercise's (4.3,
 * 13.2, 17.1, 17.2, 17.7, 19.2), which is an even-numbered one the page
 * omits. For those the lettered parts are borrowed: this exercise's stem is
 * the lead-in, and each part is the referenced exercise's part, which is
 * what the page's item must restate for the question to be answerable.
 *
 * The reference is a `<link target-id>` to an exercise of the module, or the
 * words "the previous exercise" / "the preceding problem" (6.2 of Physics 1:
 * "Repeat the preceding problem for a car with four-wheel drive.").
 */
/** The exercise of the module an exercise's stem refers to — by `<link target-id>`, or as "the previous exercise" — or null. */
export function referencedExercise(exercise, document) {
  const problem = firstElement(exercise, 'problem');
  if (!problem) return null;
  const all = descendants(document, (node) => localName(node) === 'exercise');
  const linked = descendants(problem, (node) => localName(node) === 'link' && node.attributes['target-id'])
    .map((link) => all.find((candidate) => candidate.attributes.id === link.attributes['target-id'])).find(Boolean);
  const previous = /\b(?:previous|preceding) (?:exercise|problem)\b/i.test(stemText(problem)) ? all[all.indexOf(exercise) - 1] : null;
  const referenced = linked || previous || null;
  return referenced && referenced !== exercise && firstElement(referenced, 'problem') ? referenced : null;
}

const REFERS_WHOLE = /^(?:Answer|Repeat|Redo|Rework|Solve|Work|Do) the (?:preceding|previous) (?:problem|exercise)\b[\s,]*(.*?)[.?!\s]*$/i;
/**
 * What a Physics stem says beside "Answer the preceding problem" — "using
 * polar coordinates" (Chapter 7's printed Challenge Problems 103 and 105) — as
 * `{ ownWords }`, or `{}`: three words or more that the problem it refers to
 * does not print itself. Three words of eight are under the share that tells
 * an item prints a stem's own words, so `unitScore` looks for these alone.
 */
/** The points a stem prints, "( 2 R , 0 )", and one as its letters and digits alone ("3R2,R2" for (√3R/2, R/2), whose root the stem's reading drops). */
const pointsOf = (stem) => String(stem ?? '').match(/\([^()]*[\dA-Za-z][^()]*,[^()]*\)/g)?.filter((point) => !/[a-z]{3}/.test(point)) ?? [];
const pointInk = (point) => String(point).normalize('NFKC').replace(/\\[a-zA-Z]+/g, '').replace(/[^\dA-Za-z,]/g, '');
/** Every bracketed pair of a question, as `pointInk` writes one. */
const pointInks = (question) => [...String(question ?? '').replace(/\\(?:left|right)(?![a-z])/g, '').matchAll(/\(([^()]*,[^()]*)\)/g)].map((match) => pointInk(match[1]));
/** The points a problem repeated with another point prints in the place of the first one's, or []; whether a question prints every one of some points. */
export const movedPoints = (unit) => pointsOf(unit.ownWords ? unit.stem : '').map(pointInk);
export const printsPoints = (question, points) => { const said = pointInks(question); return points.length > 0 && points.every((point) => said.includes(point)); };
/** Whether a question is of the problem `other` where it might be read as `unit`'s: the two are one text but for a point (the Chapter 9 review's 106 and 108). */
export function ofOtherPoint(unit, units, question) {
  const own = movedPoints(unit);
  if (own.length) return !printsPoints(question, own);
  const theirs = pointsOf(unit.stem).map(pointInk);
  return theirs.length > 0 && !printsPoints(question, theirs)
    && units.some((other) => other !== unit && plain(other.refersStem) === plain(unit.stem) && printsPoints(question, movedPoints(other)));
}
/** The exercise at the head of a run of "Repeat the preceding problem …": the one whose stem says the whole problem. */
function headOfRepeats(exercise, document) {
  let at = exercise;
  for (let steps = 0; at && steps < 5 && REFERS_WHOLE.test(stemText(firstElement(at, 'problem')).trim()); steps += 1) at = referencedExercise(at, document);
  return at ?? exercise;
}
export function referringWords(stem, refersStem) {
  const ownWords = plain(REFERS_WHOLE.exec(String(stem ?? '').trim())?.[1] ?? '');
  return ownWords.split(' ').length >= 3 && !padded(plain(refersStem)).includes(padded(ownWords)) ? { ownWords } : {};
}

/**
 * A Physics stem whose letters stand inside a run of math — "Find the
 * particle’s speed at x = ( a ) 2.0 m , ( b ) 4.0 m , ( c ) 10.0 m , ( d ) Does
 * the particle turn around …? (e) Repeat part (d) if …" (Chapter 8's printed
 * 49), each letter spaced as MathML reads — with them written as any other
 * stem's, or null: only where they are then exactly the letters its answer has.
 */
function lettersFromMath(own, solution) {
  const closed = own.replace(/\(\s+([a-z])\s+\)(?=\s)/g, '($1)');
  const parts = closed === own ? null : sequentialParts(closed)?.parts;
  const theirs = parts && letteredAnswer(answerText(solution), parts.map((part) => part.label))?.parts;
  return theirs && theirs.length === parts.length && theirs.every((part, at) => part.label === parts[at].label) ? closed : null;
}

/**
 * The lettered questions of the worked example a Physics stem with no letters
 * of its own repeats — "Repeat [Example 8.10] when the particle’s mechanical
 * energy is +0.25 J.", answered "a. yes, …; b. same equilibrium points …" — or
 * null: the answer must letter exactly the example's questions.
 */
function questionsOfExample(exercise, document) {
  const problem = firstElement(exercise, 'problem');
  const solution = firstElement(exercise, 'solution');
  if (!solution || !isMeasuredModule(document) || sequentialParts(markedProblem(problem)) || !/^\s*(?:Repeat|Redo|Rework)\b/i.test(stemText(problem))) return null;
  const targets = descendants(problem, (node) => localName(node) === 'link' && node.attributes['target-id']).map((link) => link.attributes['target-id']);
  const example = descendants(document, (node) => localName(node) === 'example' && targets.includes(node.attributes.id))[0];
  const asked = example && (example.children || []).filter((child) => typeof child !== 'string' && localName(child) === 'para')[0];
  const parts = asked ? sequentialParts(markedStemText(asked))?.parts : null;
  const theirs = parts && letteredAnswer(answerText(solution), parts.map((part) => part.label))?.parts;
  return theirs && theirs.length === parts.length && theirs.every((part, at) => part.label === parts[at].label) ? parts : null;
}

/** The Solution of the example such a stem repeats (`questionsOfExample`), which an answer "same equilibrium points and types as in example" takes its own from. */
function repeatedExample(exercise, document) {
  const targets = descendants(firstElement(exercise, 'problem'), (node) => localName(node) === 'link' && node.attributes['target-id']).map((link) => link.attributes['target-id']);
  return workedExamples(document).find((example) => targets.includes(example.id))?.answer ?? '';
}

const withParts = (stem, parts) => `${stem} ${parts.map((part) => `(${part.label}) ${part.text} ${part.media.map((file) => `⟦media:${file}⟧`).join(' ')}`).join(' ')}`;

export function splittingStem(exercise, document) {
  const problem = firstElement(exercise, 'problem');
  const own = markedProblem(problem);
  const solution = firstElement(exercise, 'solution');
  if (solution && !sequentialParts(own) && isMeasuredModule(document)) {
    const closed = lettersFromMath(own, solution);
    if (closed) return closed;
    const lent = questionsOfExample(exercise, document);
    if (lent) return withParts(own, lent);
  }
  // …or names the parts it says yes to ("This situation occurs in (a) and
  // (b).", 13.2: one yes or no per part of the exercise it refers to).
  if (sequentialParts(own) || !solution || !(sequentialParts(answerText(solution), { answer: true }) || namedParts(answerText(solution)))) return own;
  const referenced = referencedExercise(exercise, document);
  const theirs = referenced && firstElement(referenced, 'problem') ? sequentialParts(markedStemText(firstElement(referenced, 'problem'))) : null;
  if (!theirs) return own;
  // (A Physics referred-to problem is a stem of given data, not a list of
  // reactions: 6.2's printed 58 is sixty words on a car on a slope before "(a)
  // On dry concrete.", and the item that repeats it prints them all. They are
  // the borrowed parts' lead-in as much as "Repeat the preceding problem …" is.)
  const given = isMeasuredModule(document) ? ` ${theirs.lead}` : '';
  return withParts(`${own}${given}`, theirs.parts);
}

/**
 * Every keyed-book unit of one module, in source order:
 *
 *   { id, group, cls, label, lead, partText, media, stem, keyed, answer }
 *
 * One unit per exercise, or per lettered part of one; one per Check Your
 * Learning (the question a worked `<example>` ends with, keyed by the
 * `Answer:` note after it), or per lettered part of one. `answer` is the
 * unit's own segment of the solution as `answerText`; `keyed` is false for an
 * exercise the source prints no solution for. `media` lists the images a
 * lettered part's stem holds, by file stem; a part that is only an image has
 * an empty `partText` and is told from its siblings by it (`unitScore`).
 * `answerMedia` lists the images its answer holds. A stem that takes its
 * parts from another exercise is split by them (`splittingStem`).
 *
 * A University Physics module (`isMeasuredModule`) gives the exercises of its
 * Conceptual Questions and Problems, of the chapter-level sets its chapter's
 * last module holds, and of its Check Your Understanding notes, by their own
 * ids, each unit with its class and with `measured` (`measuredText`), its
 * segment of the answer with the vectors, subscripts, and roots kept.
 *
 * `scope` keeps the units one kind of page carries (`pageScope`):
 * `'section'` all but the chapter-level ones, `'chapter'` those alone, none
 * given, all of them. Every unit is read before any is left out, so a stem
 * that points at an exercise of the other scope still finds it.
 */
export function keyedUnits(xml, { linked = null, scope = null } = {}) {
  const document = typeof xml === 'string' ? parseXml(xml) : xml;
  const whole = [];
  // An exercise whose stem points at an exercise of ANOTHER module — "…the
  // change in hybridization during the reactions in [Exercise 20.26]"
  // (20.4's printed 61 and 63, `<link target-id document="m68846">`): two
  // such stems are one text, and only the exercise each points at tells them
  // apart. With a reader for the other module (`linked`, the module id to
  // its CNXML or null), the unit carries that exercise's id and stem as
  // `refersTo` and `refersStem`, which `unitFor` reads to choose between
  // stems that tie. Its parts are not borrowed (`splittingStem` reads this
  // module only).
  const crossReference = (problem) => {
    if (!linked) return null;
    for (const link of descendants(problem, (node) => localName(node) === 'link' && node.attributes['target-id'] && node.attributes.document)) {
      const other = linked(link.attributes.document);
      if (!other) continue;
      const target = descendants(typeof other === 'string' ? parseXml(other) : other, (node) => localName(node) === 'exercise'
        && node.attributes.id === link.attributes['target-id'])[0];
      const theirs = target ? firstElement(target, 'problem') : null;
      if (theirs) return { refersTo: target.attributes.id, refersStem: stemText(theirs), refersModule: link.attributes.document };
    }
    return null;
  };
  const physics = isMeasuredModule(document);
  for (const section of descendants(document, (node) => (localName(node) === 'section'
    && (KEYED_SECTION_CLASSES.includes(node.attributes.class) || CHAPTER_LEVEL_CLASSES.includes(node.attributes.class)))
    || (localName(node) === 'note' && node.attributes.class === CHECK_UNDERSTANDING_CLASS))) {
    for (const exercise of descendants(section, (node) => localName(node) === 'exercise')) {
      const problem = firstElement(exercise, 'problem');
      if (!problem) continue;
      const solution = firstElement(exercise, 'solution');
      // A keyed exercise that sends the learner to another one ("Repeat
      // [Exercise 2.25] using an element that has three naturally occurring
      // isotopes"): the page restates the other exercise's text beside this
      // one's words, and `unitFor` reads that item as THIS exercise.
      const referenced = solution ? referencedExercise(exercise, document) : null;
      const elsewhere = solution && !referenced ? crossReference(problem) : null;
      whole.push({
        id: exercise.attributes.id || '', cls: section.attributes.class, stem: stemText(problem), marked: splittingStem(exercise, document),
        keyed: Boolean(solution), answer: solution ? answerText(solution) : '',
        answerMarked: solution ? markedStemText(solution) : '',
        ...(physics ? { measured: solution ? measuredText(solution) : '' } : {}),
        ...(referenced ? { refersTo: referenced.attributes.id || '', refersStem: stemText(firstElement(physics ? headOfRepeats(referenced, document) : referenced, 'problem')), ...(physics && splittingStem(exercise, document) !== markedProblem(problem) ? { referring: stemText(problem) } : {}), ...(physics ? referringWords(stemText(problem), stemText(firstElement(referenced, 'problem'))) : {}) } : {}),
        ...(elsewhere ?? {}),
        ...(physics && !referenced && questionsOfExample(exercise, document) ? { referring: stemText(problem), fromExample: true, exampleAnswer: repeatedExample(exercise, document) } : {}),
      });
    }
  }
  whole.push(...checkYourLearning(document));
  // Each answer image's CNXML alt, in `answerMedia`'s order (`answerAlts`):
  // the words an image-only answer prints are read from it — 18.8's
  // "The label, “Tetrahedral,” is written under the structure."
  const alts = new Map();
  for (const media of descendants(document, (node) => localName(node) === 'media')) {
    const image = descendants(media, (child) => localName(child) === 'image')[0];
    const file = stemOf(image?.attributes?.src || '');
    if (file && !alts.has(file)) alts.set(file, media.attributes?.alt || '');
  }
  const inScope = (unit) => !scope || CHAPTER_LEVEL_CLASSES.includes(unit.cls) === (scope === 'chapter');
  return splitUnits(whole.filter(inScope)).map((unit) => ((unit.answerMedia || []).length
    ? { ...unit, answerAlts: unit.answerMedia.map((file) => alts.get(file) ?? '') } : unit));
}

/** A lettered part's whole stem: the lead-in, the part, and — for the last part — the closing after it (`markedParagraphs`). */
export const closingStem = (lettered, part) => [lettered.lead,
  // (A closing that runs on in the part's own sentence, `sharedEnding`, follows it with no period.)
  lettered.shared && !/[.?!]$/.test(part.text) && !/^\p{Ll}/u.test(lettered.closing ?? '') ? `${part.text}.` : part.text,
  lettered.shared || part === lettered.parts.at(-1) ? lettered.closing : '']
  .filter(Boolean).join(' ').trim();

/** Adjectives a pair of parts divides between them, one noun after the second: "(a) initial and (b) final sound intensities". */
const PAIRED_WORDS = 'initial|final|maximum|minimum|upper|lower|inner|outer|first|second|average|instantaneous|horizontal|vertical|kinetic|potential|static|total|net';
const PAIR_FIRST = new RegExp(`^(${PAIRED_WORDS})\\s*,?\\s*(?:and|or)$`, 'i');
const PAIR_SECOND = new RegExp(`^(${PAIRED_WORDS})\\s+(\\p{L}[\\p{L} -]*?)(?:,?\\s+(?:and|or)(?:\\s+the)?|[,;.?])?$`, 'iu');
/** The last word of a noun phrase in the singular: "sound intensities" is one "sound intensity" to each part of the pair. */
const singular = (phrase) => phrase.replace(/ies$/, 'y').replace(/(ss|x|ch|sh)es$/, '$1').replace(/([^siu])s$/, '$1');
const DATUM = '[−–-]?\\d+(?:[.,]\\d+)*(?:\\s*×\\s*10\\s*[−–-]?\\s*\\d+)?';
const PART_JOIN = /[\s,;]*(?:[,;]|\b(?:and|or))$/;

/**
 * A Physics stem's lettered parts (`sequentialParts`) with the words the
 * source prints after one part, and means for others, given to each of them
 * (Physics 1, the pairing owed before Chapter 3, December 24, 2026):
 *
 *   - "at times of (a) 0.500 s, … (d) 2.00 s, and (e) 2.50 s for a rock thrown
 *     straight down … Bridge. The roadway …" (3.5's printed 67): every part is
 *     a number in one unit, and what follows the last one's is about them all.
 *     Held by (e) alone it paired every item of the exercise with (e), and,
 *     left out, with the ball of the printed 66. It opens the closing every
 *     part shares.
 *   - "the (a) initial and (b) final sound intensities and the (c) initial and
 *     (d) final sound wave amplitudes" (Chapter 17's printed 135): the noun
 *     after a pair is read into both, in the singular; (a) and (c) both read
 *     "initial and" before. Only of the pairs `PAIRED_WORDS` names. A part so
 *     read keeps the source's plural as `plural`, which a question may print.
 *
 * Any other stem is given back as it came. Both source gates divide a Physics
 * stem through this.
 */
export function sharedEnding(lettered) {
  if (!lettered || lettered.parts.length < 2) return lettered;
  const last = lettered.parts.at(-1);
  const bare = lettered.parts.slice(0, -1).map((part) => part.text.replace(PART_JOIN, ''));
  const unit = new RegExp(`^${DATUM}\\s*(\\S{1,12})$`).exec(bare[0])?.[1];
  if (unit && !/\d/.test(unit)) {
    const escaped = unit.replace(/[\\.*+?^${}()|[\]]/g, '\\$&');
    const alike = new RegExp(`^${DATUM}\\s*${escaped}$`);
    const ending = new RegExp(`^(${DATUM}\\s*${escaped})\\s+((?:for|from|of|after|before|when|while|if|in|on|with|under|by)\\s.+)$`, 's').exec(last.text);
    if (ending && bare.every((text) => alike.test(text))) {
      return {
        ...lettered,
        parts: lettered.parts.map((part, at) => ({ ...part, text: bare[at] ?? ending[1] })),
        closing: [ending[2], lettered.closing].filter(Boolean).join(' '),
        shared: true,
      };
    }
  }
  const parts = lettered.parts.map((part) => ({ ...part }));
  let closing = lettered.closing;
  let shared = false;
  for (let at = 0; at + 1 < parts.length; at += 1) {
    const one = PAIR_FIRST.exec(parts[at].text);
    // A sentence after the last part belongs to the whole question.
    const [, own, after] = (at + 2 === parts.length && !closing && /^(.*?[.?!])\s+(?=[A-Z])(.*)$/s.exec(parts[at + 1].text)) || [null, parts[at + 1].text, ''];
    const other = one && PAIR_SECOND.exec(own);
    if (!other || other[1].toLowerCase() === one[1].toLowerCase()) continue;
    for (const [index, word] of [[at, one[1]], [at + 1, other[1]]]) Object.assign(parts[index], { text: `${word} ${singular(other[2])}`, plural: `${word} ${other[2]}` });
    if (after) closing = after;
    shared = true;
  }
  return shared ? { ...lettered, parts, ...(closing ? { closing, shared: true } : {}) } : lettered;
}

/** A sentence that asks: a question, or an order to find something. */
const ASKS = /\?["”’)]*$|^(?:Calculate|Compute|Determine|Find|Estimate|Show|Verify|Draw|Sketch|Plot|Explain|Describe|Express|Write|Give|State|Name|List|Compare)\b/;
/**
 * A stem that letters "(b)" and prints no "(a)", with the "(a)" put back where
 * its first question starts, or null. What stands before that question is the
 * lead-in: 6.2 of Physics 1's printed 63, "The contestant now pulls the block
 * of ice … as shown below. The coefficient of friction of ice can be found in
 * [the table]. Calculate the minimum force F he must exert to get the block
 * moving. (b) What is its acceleration …?".
 */
export function firstLettered(marked) {
  const text = String(marked ?? '');
  const at = text.search(/(?<=[.?!]\)?)\s*\(b\)\s/);
  if (at < 0 || /(?:^|\s)\(a\)/.test(text.slice(0, at))) return null;
  const sentences = text.slice(0, at).split(/(?<=[.?!]\)?)\s+(?=[A-Z(])/);
  const first = sentences.findIndex((sentence) => ASKS.test(sentence.trim()));
  return first < 0 ? null : [...sentences.slice(0, first), '(a)', ...sentences.slice(first), text.slice(at).trim()].join(' ').trim();
}

/**
 * A Physics stem whose first part has lost its "(a)" — "What is the difference
 * between a base unit and a derived unit? (b) What … (c) What …" (1.2's printed
 * Conceptual Question 9) — read as `sequentialParts` reads one that keeps it
 * (`firstLettered`), or null. Only where the source's answer letters exactly
 * those parts from "a".
 */
export function unletteredFirstPart({ answer, measured }, marked) {
  const whole = measured === undefined ? null : firstLettered(marked);
  const read = whole && sequentialParts(whole);
  const answers = read && sequentialParts(answer, { answer: true });
  return read && answers && read.parts.length === answers.parts.length && !answers.lead ? read : null;
}

const SAME_QUESTIONS = /^Answer the same questions?\s+((?:if|for|when|with|assuming)\b.+?)[.?!\s]*$/i;
/** "Repeat part (d) if v = 2.0 m/s at x = 0." (Chapter 8's printed 49(e)): one earlier part's question. */
const REPEAT_PART = /^Repeat part \(([a-z])\)\s+((?:if|for|when|with|assuming)\b.+?)[.?!\s]*$/i;
/**
 * What ties a Physics part that asks its earlier parts' questions over again
 * to them — "(c) Answer the same questions if the force of air resistance is
 * proportional to the speed of the automobile." (Chapter 7's printed Challenge
 * Problem 107) — one record per part, in order: `repeats: { condition, asks }`
 * for that part, `repeatedUnder: [condition]` for each it repeats, `{}` for
 * any other. The page prints the earlier question and the condition, so by
 * its words the item is the earlier part's: `unitScore` gives it to this one.
 * Both source gates read a stem's parts through this.
 */
export function repeatedQuestions(parts) {
  const only = parts.map((part) => REPEAT_PART.exec(part.text.trim()));
  const conditions = parts.map((part, at) => only[at]?.[2] ?? SAME_QUESTIONS.exec(part.text.trim())?.[1] ?? null);
  const asksOf = (at, index) => index < at && conditions[index] === null && (!only[at] || only[at][1] === parts[index].label);
  return parts.map((part, at) => {
    if (conditions[at] === null) {
      const later = conditions.filter((condition, index) => condition !== null && asksOf(index, at));
      return later.length ? { repeatedUnder: later } : {};
    }
    const asks = parts.filter((_, index) => asksOf(at, index)).flatMap((earlier) => sentencesOf(earlier.text).filter((sentence) => ASKS.test(sentence)));
    return asks.length ? { repeats: { condition: conditions[at], asks } } : {};
  });
}

/** Whether a question prints the condition a part repeats its siblings' questions under, and not that part's own "Answer the same questions". */
// (…or prints the values it sets as the stem's own given, one of them new: "The velocity of the particle at $x$ = 0 is $v$ = 2.0 m/s. Does the particle turn around …?" for "if v = 2.0 m/s at x = 0", 8.4's printed 49(e).)
const underCondition = (condition, question, lead = '') => {
  if (/\banswer the same questions?\b/i.test(question)) return false;
  const asked = padded(plain(question));
  if (asked.includes(padded(plain(condition)))) return true;
  const set = [...hyphens(condition).matchAll(/(?<![A-Za-z])[A-Za-z]\s*=\s*-?\d+(?:\.\d+)?/g)].map(([equation]) => padded(plain(equation)));
  return set.length > 0 && set.every((equation) => asked.includes(equation)) && set.some((equation) => !padded(plain(lead)).includes(equation));
};

/**
 * An answer that letters its parts once per case — "If crate goes up: a. 3.46
 * kJ; … d. 0; If crate goes down: a. −0.39 kJ; … d. 0" (Chapter 7's printed
 * Additional Problem 99) — as `[{ when, parts }]`, or null. Every case letters
 * exactly the stem's parts. Read as one run, (d) held the whole second case
 * and the other parts had the first alone.
 */
export function answerCases(answer, labels) {
  const text = String(answer ?? '').trim();
  const heads = [...text.matchAll(/(?:^|[;.]\s*)(?:If|When|For)\s+([^:;.=$]{3,60}):\s*(?=(?:a\.|\(a\))\s)/g)];
  if (heads.length < 2 || heads[0].index !== 0) return null;
  const cases = heads.map((head, at) => ({
    when: head[1].trim(),
    parts: letteredAnswer(text.slice(head.index + head[0].length, heads[at + 1]?.index ?? text.length), labels)?.parts ?? [],
  }));
  return cases.every(({ parts }) => parts.length === labels.length && parts.every((part, at) => part.label === labels[at])) ? cases : null;
}

/** A unit's parts by label where its answer comes in cases (`answerCases`): the part's answer and measured reading in every case, and `cases` where they differ — one answer in every case is that answer. Null for any other answer. */
function casesOfAnswer(unit, labels) {
  const said = answerCases(unit.answer, labels);
  const read = said && answerCases(unit.measured, labels);
  if (!read || read.length !== said.length) return null;
  const bare = (text) => text.replace(/[\s;,]+$/, '');
  return new Map(labels.map((label, at) => {
    const cases = said.map(({ when, parts }, index) => ({ when, answer: bare(parts[at].text), measured: bare(read[index].parts[at].text) }));
    if (new Set(cases.map((entry) => entry.measured)).size === 1) return [label, { answer: cases[0].answer, measured: cases[0].measured }];
    return [label, { cases, answer: cases.map((entry) => `If ${entry.when}: ${entry.answer}`).join('; '), measured: cases.map((entry) => entry.measured).join('; ') }];
  }));
}

/** The case of a unit's `cases` a question names — its closing sentence, or else the whole of it — by the words no other case has ("up", "down"), or null. */
export function caseAsked(cases, question) {
  const words = (entry) => plain(entry.when).split(' ');
  for (const text of [lastSentence(question), question].map((one) => padded(plain(one)))) {
    const named = cases.filter((entry) => {
      const own = words(entry).filter((word) => !cases.some((other) => other !== entry && words(other).includes(word)));
      return own.length > 0 && own.every((word) => text.includes(padded(word)));
    });
    if (named.length === 1) return named[0];
  }
  return null;
}

/** Whole exercises as units: one each, or one per lettered part (`keyedUnits`). */
function splitUnits(whole) {
  const units = [];
  for (const { marked, answerMarked, ...unit } of whole) {
    // One of a closed set: one unit, its parts the options (`closedSet`).
    const closed = unit.keyed ? closedSet(marked ?? unit.stem, unit.answer) : null;
    if (closed) {
      units.push({ ...unit, group: unit.id, label: null, lead: closed.lead, partText: null, choices: closed.choices, chosen: closed.chosen, ...(closed.asked ? { asked: closed.asked } : {}), answerMedia: [] });
      continue;
    }
    const divided = sequentialParts(marked ?? unit.stem) ?? unletteredFirstPart(unit, marked);
    const lettered = unit.measured === undefined ? divided : sharedEnding(divided);
    if (!lettered) {
      // `media`: the images the stem holds (20.1's Check Your Learnings
      // "Name the following molecule:", told apart only by their drawing —
      // `unitFor` reads the item's figure against them).
      units.push({ ...unit, group: unit.id, label: null, lead: '', partText: null, media: [...marksIn(marked ?? ''), ...(unit.stemMedia ?? [])], answerMedia: marksIn(answerMarked ?? '') });
      continue;
    }
    const repeated = unit.measured === undefined ? [] : repeatedQuestions(lettered.parts);
    const inCases = unit.measured ? casesOfAnswer(unit, lettered.parts.map((part) => part.label)) : null;
    const byRole = roleFirstParts(unit.answer) ?? categoryLetterParts(unit.answer);
    const categories = byRole ? null : categoryHeadParts(unit.answer, lettered.parts.map((part) => part.label));
    const named = byRole ? null : (namedParts(unit.answer) ?? echoedNamedPart(marked ?? unit.stem, unit.answer));
    const answers = byRole
      ? { parts: [...byRole].map(([label, text]) => ({ label, text })) }
      // "Only (b)" answers every part: yes to the parts it names, no to the others.
      : named ? { parts: lettered.parts.map(({ label }) => ({ label, text: `${named.includes(label) ? 'yes' : 'no'} — the source answers ${JSON.stringify(unit.answer.trim())}` })) }
        : letteredAnswer(unit.answer, lettered.parts.map((part) => part.label));
    const drawn = sequentialParts(answerMarked ?? '', { answer: true });
    // The same segments of the measured reading: a part whose answer is
    // lettered and whose measured segment is not found has none, never all.
    const measures = unit.measured && answers ? letteredAnswer(unit.measured, lettered.parts.map((part) => part.label)) : null;
    // A Physics part answered "same as a." and nothing more (9.1's printed
    // 19(b)) is measured by that part's answer: read as it stands it prints
    // no quantity, and any key passed. Its `answer` keeps the source's words.
    const toldBy = (label) => {
      const other = unit.measured === undefined ? null : /^(?:the )?same as (?:in )?(?:part )?\(?([a-z])\)?[.;,\s]*$/i.exec(String(answers?.parts.find((candidate) => candidate.label === label)?.text ?? '').trim())?.[1].toLowerCase();
      return other && other !== label && answers.parts.some((candidate) => candidate.label === other) ? other : label;
    };
    // Images alone, unlettered, under a stem of as many lettered parts — 5.7's
    // Check Your Understanding, "(a) Draw the free-body diagram … (b) Redraw
    // it showing components", answered "[2Carts(a)] ; [2Carts(b)]" — are one
    // image to a part, in order. Fewer images, more, or any word beside them
    // is the whole answer of every part, as before.
    const images = marksIn(answerMarked ?? '');
    const imagePerPart = !answers && !drawn && images.length === lettered.parts.length && !/[\p{L}\p{N}]/u.test(unit.answer);
    for (const [at, part] of lettered.parts.entries()) {
      const segment = answers?.parts.find((candidate) => candidate.label === part.label);
      units.push({
        ...unit,
        id: `${unit.id}(${part.label})`,
        group: unit.id,
        label: part.label,
        lead: lettered.lead,
        partText: part.text,
        media: part.media,
        ...(part.plural ? { partPlural: part.plural } : {}),
        // The closing stays in the last part's stem, as the source runs on —
        // in every part's where it follows a list that ends the lead-in's
        // sentence (`sequentialParts`, `shared`).
        stem: closingStem(lettered, part),
        ...(lettered.shared ? { sharedClosing: lettered.closing } : {}),
        // The words the solution prints before its "(a)", for every part:
        // "There are several sets of answers; one is:" (20.1's printed 1),
        // which the part segments drop (verify-source-keys
        // `hedgedDrawingWithoutSample`).
        ...(answers?.lead && String(answers.lead).trim() ? { answerLead: String(answers.lead).trim() } : {}),
        // A lettered stem whose solution is not lettered answers every part
        // with the whole solution.
        answer: answers ? (segment ? segment.text.replace(/[;,]\s*$/, '').replace(categories ? /[;,.]?\s*[A-Za-z][A-Za-z -]*:\s*$/ : /$^/, '') : '') : imagePerPart ? '' : unit.answer,
        ...(unit.measured !== undefined ? { measured: answers ? measures?.parts.find((candidate) => candidate.label === toldBy(part.label))?.text ?? '' : unit.measured } : {}),
        // The category head its letter stands under (`categoryHeadParts`).
        ...(categories ? { category: categories.get(part.label) } : {}),
        // One word per column the answer's lead names (`effectColumns`).
        ...(segment && effectColumns(answers.lead, segment.text).length ? { columns: effectColumns(answers.lead, segment.text) } : {}),
        // False when the solution letters its parts and prints none for this
        // one (8.4 answers (a)–(c) of five parts): a part the source leaves
        // unkeyed inside a keyed exercise. `chemistry-shapes` flags it.
        answered: answers ? Boolean(segment) : true,
        // The images this part's answer holds, by file stem: a drawing
        // answer is confirmed by the page showing THAT image.
        answerMedia: drawn ? (drawn.parts.find((candidate) => candidate.label === part.label)?.media ?? []) : imagePerPart ? [images[at]] : images,
        ...(repeated[at] ?? {}),
        ...(inCases?.get(part.label) ?? {}),
      });
    }
  }
  return units;
}

/**
 * A module's worked examples as units the source gates' judges read
 * (`unitFor`, verify-source-keys `judgeKeyedUnit`): each example's question
 * the stem, its Solution the answer, split by lettered part as an exercise
 * is. They are NOT among `keyedUnits`: a section page prints a worked
 * example as prose and builds no item on it; a Knowledge Check does
 * (tools/source/knowledge-check.mjs `sources`).
 */
export function workedExampleUnits(xml) {
  return splitUnits(workedExamples(xml).map(({ title, figures, leansOn, ...unit }) => unit));
}

/**
 * How well a page question reads as one unit: `{ score, words }`, score 1
 * for a lettered part whose own words the question prints (beside a lead-in
 * that reads like the exercise's, or long enough to stand alone), the token
 * similarity for an unlettered exercise, 0 otherwise. `words` orders equal
 * scores, longest part first: "iron" also stands inside the item for
 * "iron oxide" and must not take it. `item.figure` is the image the page
 * item is bound to (exercise-context.mjs `mediaBindings`), read only for a
 * part that is nothing but an image.
 */
/**
 * A stem with nothing but its characters: TeX control words, math
 * delimiters, script marks, and spaces gone, compatibility forms folded
 * (`As³⁺`, `\ce{As^3+}`, and the source's "As 3+" are all `as3+`), a minus
 * sign of any kind a hyphen. `plain` drops a charge's sign with the rest of
 * the punctuation; this keeps it, and tells As³⁺ from As³⁻.
 */
// The page's `\ce{… <=> …}` and `$\Delta H$` are the source's "⇌" and "Δ H".
const tight = (value) => String(value ?? '').normalize('NFKC').replace(/<=>/g, '⇌').replace(/\\Delta(?![a-zA-Z])/g, 'Δ').replace(/\\[a-zA-Z]+/g, '')
  .replace(/[\s${}^_\\]/g, '').replace(/[−–]/g, '-').toLowerCase();

/** A question without the sentences the page adds after the source's stem to say what to enter. */
// …"Take the mass of Earth from the table …, and enter the number as a power of
// ten." is one of them (Chapter 1's estimates): it opens with what to use.
export const withoutClosing = (question) => question.replace(/(?:\s+(?:(?:Enter|Type)\b|(?:Take|Use|Round|Give)\b(?=(?:[^.?!]|\.(?=\d))*\benter\b))(?:[^.?!]|\.(?=\d))*[.?!])+\s*$/, '');

/** A Physics part's own words: its text without the "and" that leads on to the next part, "A → + B → and". */
const ownPart = (unit) => (unit.measured === undefined ? unit.partText : String(unit.partText).replace(/[\s,;]+(?:and|or)[\s,;.]*$/, ''));

/**
 * A text with its signs: arrows, hats, faces, and spacing gone, and every
 * operation kept — `$\vec{\mathbf{A}} \times \vec{\mathbf{B}}$` and the
 * source's "A → × B →" are one text, and neither is "A → · B →". `plain`
 * drops the operators, and `tight` a TeX one.
 */
const signed = (value) => texChars(value)
  .replace(/\\(?:vec|hat|widehat|overrightarrow|mathbf|mathrm|boldsymbol|text|left|right|to)(?![a-zA-Z])|\\[,;:! ]/g, '')
  .replace(/\\bullet(?![a-zA-Z])/g, '\\cdot').replace(/\\[lr]?vert(?![a-zA-Z])/g, '|').replace(/\\circ(?![a-zA-Z])/g, '°').replace(/\\var(?=[a-z])/g, '\\')
  .replace(/[\s${}^_]/g, '');
const OPERATION = /\\(?:times|cdot|int)|[+\-=|/]/;

/**
 * Whether a question prints a Physics part that is an expression — "v 2 = 2 a
 * s ;", "∫ v d t ,", "Ɵ?" (1.4's printed 51, 53, and 55) — as one whole span of
 * its math, `$v^2 = 2as$`, once more than the lead-in does; or, for a lone
 * symbol, asks it in the lead-in's own last words ("What are the dimensions of
 * $\theta$?"). `plain` splits the source's MathML letter by letter and reads
 * the page's "2as" as one word, so such a part read as unprinted and its item
 * was compared with nothing, or with a sibling (December 24, 2026).
 */
export function printsExpression(unit, question) {
  if (unit.measured === undefined || !unit.partText) return false;
  const bare = (text) => signed(text).replace(/[,;.?]+$/, '');
  const own = bare(ownPart(unit));
  if (!own) return false;
  const asked = withoutClosing(unlinked(question));
  if (OPERATION.test(own)) {
    const spans = [...asked.matchAll(/\$([^$]+)\$/g)].filter(([, tex]) => bare(tex) === own).length;
    return spans > signed(unit.lead ?? '').split(own).length - 1;
  }
  const ask = String(unit.lead ?? '').split(/(?<=[.?!])\s+/).pop();
  // (`s_0` as `s`: the lead-in's equation prints "v 0 t" where the page's reads "v 0t", so the count above cannot tell. Printed 81.)
  return /^(?:\\[A-Za-z]+|[A-Za-z])\d?$/.test(own) && ask.trim().split(/\s+/).length >= 3 && !/[.?!:]$/.test(ask.trim())
    && bare(asked).endsWith(signed(ask) + own);
}

/**
 * Of a Physics exercise's parts, the one whose text the question prints sign
 * for sign, or null; `chosen` is the part the word reading gives it.
 * Parts that differ in a sign or an operation alone — "(a) A + B … (b) A − B
 * …" (2.3's printed 47), "(A × F) · (D × B)" and "(A · F)(D × B)" (2.4's
 * printed 69) — are one run of words to `plain`, and every item of the first
 * was held to the second's answer (December 24, 2026). Read only where the
 * part holds an operation, outside the closing sentences, and beyond what
 * the lead-in prints; of two printed, the one that holds the other whole
 * ("| A × B |" over "A × B"). Parts that differ in
 * a letter's case alone, "s_0" and "S_0" (1.4's printed list of dimensions),
 * are told apart by the case the question prints.
 */
export function partBySigns(chosen, units, linkedQuestion) {
  // (A part that repeats its siblings' questions is told by its condition, `repeatedQuestions`, and its item prints a sibling's words.)
  if (chosen.measured === undefined || !chosen.partText || chosen.repeats) return null;
  const question = unlinked(linkedQuestion);
  return namedByClosing(chosen, units, question) ?? signedPart(chosen, units, question) ?? extendedPart(chosen, units, question);
}

/**
 * Of parts that are one datum each — "Find the particle’s speed at x = (a) 2.0
 * m, (b) 4.0 m, (c) 10.0 m" — the one the closing sentence prints, where every
 * item prints the whole list ("Enter the speed at $x$ = 4.0 m, in m/s."), or
 * null: none, or more than one.
 */
function namedByClosing(chosen, units, question) {
  const closing = lastSentence(question);
  if (!/^Enter\b/.test(closing)) return null;
  const datum = (unit) => /^[−–-]?\d/.test(ownPart(unit).trim()) && plain(ownPart(unit)).split(' ').length <= 4;
  if (!datum(chosen)) return null;
  const said = padded(plain(closing));
  const named = units.filter((unit) => unit.group === chosen.group && unit.partText && datum(unit) && said.includes(padded(plain(ownPart(unit)))));
  return named.length === 1 ? named[0] : null;
}

/**
 * The part whose text goes on from the chosen one's, where the question does
 * too: "Find the momentum of the box with respect to the floor." and "… after
 * she puts the box down on the frictionless skating surface." (9.1's printed
 * 19). The item of the second prints the first word for word, and where it
 * names the skater for "she" it prints the second in no one run. It is the
 * second's when the question's sentence runs on past the first's words and
 * holds half of the words the second adds; else null.
 */
function extendedPart(chosen, units, question) {
  const own = plain(ownPart(chosen));
  const asked = plain(question.replace(/[.?!](?=\s|$)/g, ' endofsentence '));
  if (own.split(' ').length < STANDALONE_WORDS || !padded(asked).includes(padded(own))) return null;
  if (padded(asked).includes(padded(`${own} endofsentence`))) return null;
  const longer = units.filter((unit) => unit.group === chosen.group && unit.partText && padded(plain(ownPart(unit))).startsWith(` ${own} `) && plain(ownPart(unit)) !== own)
    .map((unit) => ({ unit, share: phraseCoverage(plain(ownPart(unit)).slice(own.length), asked.slice(asked.indexOf(own) + own.length).split('endofsentence')[0]) }))
    .filter(({ share }) => share >= 0.5).sort((a, b) => b.share - a.share);
  return longer.length && longer[0].share !== longer[1]?.share ? longer[0].unit : null;
}

function signedPart(chosen, units, question) {
  const times = (needle, text) => text.split(needle).length - 1;
  const cased = signed(withoutClosing(question));
  const own = (unit) => signed(ownPart(unit)).replace(/[,;.?]+$/, '');
  const parts = units.filter((unit) => unit.group === chosen.group && unit.partText);
  const twins = parts.filter((unit) => own(unit).toLowerCase() === own(chosen).toLowerCase());
  const byCase = twins.filter((unit) => times(own(unit), cased) > times(own(unit), signed(unit.lead ?? '')));
  if (twins.length > 1) return byCase.length === 1 ? byCase[0] : null;
  const asked = cased.toLowerCase();
  const text = (unit) => own(unit).toLowerCase();
  const printed = parts.filter((unit) => OPERATION.test(text(unit))
    && times(text(unit), asked) > times(text(unit), signed(unit.lead ?? '').toLowerCase()));
  const whole = printed.filter((unit) => !printed.some((other) => text(other) !== text(unit) && text(other).includes(text(unit))));
  return whole.length === 1 ? whole[0] : null;
}

/** How many times a space-padded phrase stands in a space-padded text; two in a row share the space between them. */
const occurrences = (needle, haystack) => {
  let count = 0;
  for (let at = haystack.indexOf(needle); at !== -1; at = haystack.indexOf(needle, at + needle.length - 1)) count += 1;
  return count;
};

/**
 * A Physics question that asks ONE of the two things its lead-in asks — "What
 * are the SI units of s₀?" under "What are the dimensions and SI units of (a)
 * s₀, …" (Chapter 1's printed 81, one item per quantity asked) — with the
 * lead-in's own phrase set back, so that it is read as the part it is.
 */
function jointAsk(unit, question) {
  if (unit.measured === undefined || !unit.lead) return question;
  const joint = /\bthe (\p{L}[\p{L} ]*?) and (\p{L}[\p{L} ]*?) of\s*$/u.exec(unit.lead);
  if (!joint || question.includes(joint[0].trim())) return question;
  const half = joint.slice(1).map((one) => `the ${one} of `).find((ask) => question.includes(ask));
  return half ? question.replace(half, `${joint[0].trim()} `) : question;
}

export function unitScore(unit, linkedQuestion, item = {}) {
  const question = jointAsk(unit, unlinked(linkedQuestion));
  // A part's question asked over again under a later part's condition is that later part's (`repeatedQuestions`).
  if (unit.repeatedUnder?.some((condition) => underCondition(condition, question, unit.lead))) return { score: 0, words: 0 };
  if (unit.repeats && underCondition(unit.repeats.condition, question, unit.lead)) {
    const { condition, asks } = unit.repeats;
    const ask = asks.find((one) => phraseCoverage(plain(one), plain(question)) >= RESTATED_FLOOR);
    if (ask) return { score: 1, words: plain(condition).split(' ').length, near: tokenSimilarity(question, `${unit.lead ?? ''} ${ask} ${condition}`), exact: tight(condition).length };
  }
  // "Answer the preceding problem using polar coordinates." (`referringWords`):
  // the item prints those last words and, for the rest, the problem before.
  // Two such problems are one text, told apart by the points the two before
  // them print, "centered at (0, 2 m)" and "(2 m, 0)", which are one bag of
  // words: every point must stand in the question as it is printed.
  if (unit.ownWords && (unit.partText === null || unit.partText === undefined)) {
    // A problem repeated with another point ("if … the center of ball 2 is at
    // the point (√3R/2, R/2)", the Chapter 9 review's 108) prints that one in
    // the place of the other's, and is told by it.
    const moved = movedPoints(unit);
    if (moved.length && !printsPoints(question, moved)) return ownScore(unit, question, item);
    const points = moved.length ? [] : String(unit.refersStem).match(/\([^()]*\d[^()]*,[^()]*\)/g) ?? [];
    const prints = padded(plain(question)).includes(padded(unit.ownWords)) || (unit.ownWords.split(' ').length >= RESTATED_WORDS && phraseCoverage(unit.ownWords, plain(question)) >= RESTATED_FLOOR);
    // (Read by the share of that problem's words it prints, a hint aside: the
    // example's name and a parenthesis with its force are half of 103's item.)
    const share = phraseCoverage(String(unit.refersStem).replace(/\(\s*Hint\s*:[^()]*\)/gi, ' '), question);
    if (prints && share >= RESTATED_FLOOR && points.every((point) => tight(question).includes(tight(point)))) return { score: share, words: 0, near: share, exact: 0, refers: unit.refersTo };
  }
  const reading = ownScore(unit, question, item);
  // (A Physics part borrowed with its lead-in, `referring`, is the referring
  // problem's only where the question prints that problem's own words, "for a
  // car with four-wheel drive": every other word is the omitted problem's.)
  const referring = unit.referring && unit.partText !== null && unit.partText !== undefined;
  if (referring && phraseCoverage(unit.referring, question) < RESTATED_FLOOR) return { score: 0, words: 0 };
  if (!unit.refersTo) return reading;
  // A unit whose stem refers to another exercise. Its item restates that
  // exercise's text beside the unit's own words — the only place the learner
  // meets what is to be repeated — so the item is long where the stem is
  // short, and reads more like the exercise it quotes than like its own.
  // Where the question prints the unit's own words, the unit is read against
  // its stem AND the text it refers to, and the reading says which exercise
  // it quotes (`unitFor` then sets that exercise aside).
  const own = referring || phraseCoverage(unit.lead || unit.stem, question) >= RESTATED_FLOOR;
  if (!own) return reading;
  if (reading.score > 0) return { ...reading, refers: unit.refersTo };
  if (unit.partText !== null && unit.partText !== undefined) return reading;
  const score = tokenSimilarity(question, `${unit.stem} ${unit.refersStem}`);
  return score >= WHOLE_FLOOR ? { score, words: 0, near: score, exact: 0, refers: unit.refersTo } : reading;
}

/**
 * A part that is a reaction with a condition set OVER its arrow — one
 * lowercase word directly after the arrow, as `answerText` reads the source's
 * `<m:mover>` ("O 3 → sunlight O 2 + O", 12.6) — as a `textin` stem prints
 * it: the reaction, then "(in <the word>)". Null for any other part.
 */
export function conditionAfterReaction(partText) {
  const found = /^(.*\S)\s*(?:→|⟶)\s*([a-z]{3,})\s+(\S.*)$/.exec(String(partText ?? '').trim());
  return found ? `${found[1]} ⟶ ${found[3]} (in ${found[2]})` : null;
}

/**
 * A part that asks after several species at once — "the concentrations of
 * H 2 , CO, and CH 3 OH", "the concentration of each reactant and product"
 * (13.3's [10] and [12]) — narrowed to the one the question asks ("the
 * concentration of CO"), when the question prints the narrowed part
 * character for character (`tight`); else null. A listed species must be one
 * of the list's; "each reactant and product" takes the question's.
 */
const LISTED_SPECIES = /\bconcentrations of ((?:[^,?]+,\s*)+(?:and\s+)?[^,?]+?)(?=\s+at\b)/;

/**
 * A part's text up to and including its first question, when more follows
 * it; null when the part asks nothing with a question mark or ends with its
 * first question (then nothing is cut, and the part is printed whole).
 */
export function firstAsk(partText) {
  const sentences = String(partText ?? '').split(/(?<=[.?!])\s+/);
  const at = sentences.findIndex((sentence) => sentence.trim().endsWith('?'));
  return at === -1 || at === sentences.length - 1 ? null : sentences.slice(0, at + 1).join(' ');
}

/**
 * The species a part asks after together ("the concentrations of H 2 , CO,
 * and CH 3 OH at equilibrium", 13.3's [10]), as `[{ species, said }]` with
 * the one answer they share ("no changes.", its (f)) — `speciesClauses`' form,
 * so the coverage gate requires one item per species — or [] where the part
 * lists none or the answer is not "no change(s)".
 */
export function listedSpeciesClauses(partText, answer) {
  const listed = LISTED_SPECIES.exec(String(partText ?? ''));
  if (!listed || !/^\s*no changes?\s*\.?\s*$/i.test(String(answer ?? ''))) return [];
  const members = listed[1].split(/,\s*(?:and\s+)?|\s+and\s+/).map((member) => member.trim()).filter(Boolean);
  return members.length >= 2 ? members.map((member) => ({ species: tight(member), printed: member.replace(/[\s_]/g, ''), said: 'no change' })) : [];
}

export function narrowedPart(partText, question) {
  const text = String(partText ?? '');
  const held = tight(question);
  const listed = LISTED_SPECIES.exec(text);
  const members = listed ? listed[1].split(/,\s*(?:and\s+)?|\s+and\s+/).map((member) => member.trim()).filter(Boolean) : [];
  for (const member of members) {
    const candidate = text.replace(listed[0], `concentration of ${member}`);
    if (held.includes(tight(candidate))) return candidate;
  }
  const each = /\bconcentration of each reactant and product\b/.exec(text);
  const asked = each && /\bconcentration of\s+(\S+)/i.exec(String(question ?? ''));
  if (asked && !/^each$/i.test(asked[1])) {
    const candidate = text.replace(each[0], `concentration of ${asked[1]}`);
    if (held.includes(tight(candidate))) return candidate;
  }
  return null;
}

function ownScore(unit, question, item = {}) {
  // A sort into the stem's own categories (docs/subjects/chemistry.md
  // "Exercises", 2.5): the item asks the exercise's lead-in, which addresses
  // the parts together, and its LABELS are the parts. A part is this item's
  // when a label is the part character for character and the question reads
  // like the lead-in whole — a one-word label ("gold") says nothing about
  // which exercise it belongs to, so the lead-in is held to the whole-stem
  // floor, not the lettered part's.
  if (item.type === 'sortbins') {
    const listed = unit.measured === undefined ? null : sortedLetters(unit, question, item);
    return listed ? { score: 1, words: listed.letters.length, near: 1, exact: listed.letters.length } : sortedPartScore(unit, question, item);
  }
  // One of a closed set (`closedSet`): the item asks the lead-in and offers
  // every part, and nothing else, as its options. A missing option is a miss.
  if (unit.choices) {
    // The self-check that carries the answer's reason after the choice ("a
    // choice from the stem's set with a reason", 9.6's ideal-gas conditions)
    // prints the stem whole, parts and all, and has no options to read.
    if (item.type === 'selfcheck') {
      const whole = tokenSimilarity(question, unit.stem);
      return whole >= WHOLE_FLOOR ? { score: whole, words: 0, near: whole, exact: 0 } : { score: 0, words: 0 };
    }
    if (!choiceLabels(unit.choices, item.options)) return { score: 0, words: 0 };
    const near = tokenSimilarity(question, unit.lead);
    return near >= WHOLE_FLOOR ? { score: near, words: 0, near, exact: 0 } : { score: 0, words: 0 };
  }
  // One member of an unlettered list, asked yes or no (6.5: "Which atom
  // and/or ion is (are) isoelectronic with Br⁺: Se²⁺, Se, As⁻, Kr, Ga³⁺,
  // Cl⁻?" → "Se, As⁻", carried as "Is the following atom or ion
  // isoelectronic with Br⁺? Se²⁺" and five more): the member is this unit's
  // when its list holds it, under a question that reads like the lead-in.
  const member = memberAsked(unit, question, item) ?? (item.type === 'multiplechoice' ? memberAfterColon(unit, question) : null);
  if (member) {
    const lead = tokenSimilarity(unit.stem.slice(0, listStart(unit.stem) - 1), question);
    if (lead >= LEAD_FLOOR) return { score: 1, words: 1, near: lead, exact: tight(member).length };
  }
  // One labelled panel of the stem's image, asked yes or no (`panelAsked`,
  // 9.6's six graphs): the item's under a question that reads like the stem.
  const panel = item.type === 'multiplechoice' ? panelAsked(unit, question, item) : null;
  if (panel) {
    const lead = tokenSimilarity(unit.stem, question);
    if (lead >= LEAD_FLOOR) return { score: 1, words: 1, near: lead, exact: 0 };
  }
  // How much the question reads like THIS unit's whole stem, and whether it
  // prints the part character for character: what ranks two units that both
  // pass (`unitFor`). Sibling parts and twin exercises share most words.
  // A question that prints a configuration is also read as `plain` reads
  // both (the page's "1s²2s²2p⁶" is one word, the source's "1 s 2 2 s 2 2 p 6"
  // nine) — for a lettered part as for a whole exercise, or a whole exercise
  // read that way outranks the part the question prints verbatim (6.4: "…
  // given: [Kr]5s²4d¹⁰5p⁶" was read as the Zr exercise).
  // So is a question that prints a formula in the book's Unicode (7.3: the
  // page's "H₂CO" is one word, the source's "H 2 CO" two — and read raw, the
  // unkeyed twin's part "H 2" under the same lead-in read more like it).
  const configured = /\d[spdf][⁰¹²³⁴-⁹]/.test(question) || /[A-Za-z)][₀-₉⁰¹²³⁴-⁹⁺⁻]/.test(question);
  const near = Math.max(tokenSimilarity(question, unit.stem), configured ? tokenSimilarity(plain(question), plain(unit.stem)) : 0);
  if (unit.partText !== null && unit.partText !== undefined) {
    // A condition the source sets over a reaction's arrow ("O 3 → sunlight
    // O 2 + O", 12.6), which a `textin` stem cannot set, is printed after
    // the reaction as "(in sunlight)": the part as the question prints it.
    const moved = conditionAfterReaction(unit.partText);
    // A part that asks after several species at once, carried as one item
    // per species ("…the concentrations of H 2 , CO, and CH 3 OH at
    // equilibrium if more H 2 is added?" → "…the concentration of CO at
    // equilibrium if more H₂ is added?", 13.3's [10]): the part as the
    // question narrows it.
    const narrowed = moved ? null : narrowedPart(unit.partText, question);
    // (A Physics part without the "and" that leads on to the next one, which
    // no stem prints: `ownPart`.)
    const partText = narrowed ?? (moved && !tight(question).includes(tight(unit.partText)) && tight(question).includes(tight(moved)) ? moved : ownPart(unit));
    const part = plain(partText);
    // The length of the part printed character for character, so that of
    // "NO 2" and "NO 2 −" under one lead-in the longer one the question
    // prints is its part.
    // (A reaction and its ICE row, the row set as a table the stem does not
    // print, 13.4's [11]: the reaction printed is the part printed.)
    const rowReactionText = rowReaction(partText);
    const exact = part && tight(question).includes(tight(partText)) ? tight(partText).length
      : rowReactionText && tight(question).includes(tight(rowReactionText)) ? tight(rowReactionText).length : 0;
    if (!part) {
      // A part that is only an image: every sibling's item prints the same
      // words, so the part is the one whose image the item is bound to
      // ("the figure above" under that image's mediafigure), beside a
      // lead-in that reads like the exercise's.
      const bound = Boolean(item.figure) && (unit.media || []).includes(item.figure);
      const lead = unit.lead ? tokenSimilarity(unit.lead, question) : 1;
      return bound && lead >= LEAD_FLOOR ? { score: 1, words: 0, near, exact: 0 } : { score: 0, words: 0 };
    }
    // A part that is a pair of coordinates ("(−2 x , −2 y ), and", University
    // Physics Volume 1's printed 79): its signs and its coefficients are all
    // it says, and the word reading drops the one and splits the other, so
    // it is read character for character without the "and" that leads on.
    const pair = /^\(\s*[^(),]+,\s*[^(),]+\)(?=[\s,.;]*(?:and|or)?[\s,.;]*$)/.exec(unit.partText)?.[0];
    if (pair) {
      const held = tight(question).includes(tight(pair)) && (!unit.lead || tokenSimilarity(unit.lead, question) >= LEAD_FLOOR);
      return held ? { score: 1, words: 2, near, exact: tight(pair).length } : { score: 0, words: 0 };
    }
    const words = part.split(' ').length;
    const asked = padded(plain(question));
    // A part whose words the lead-in itself prints ("mm Hg" under a lead
    // that gives a pressure in mm Hg; the element In under any lead with
    // the word "in") is printed by every sibling's item. It is this part's
    // item only when it prints them once more than the lead does.
    const inLead = unit.lead ? occurrences(padded(part), padded(plain(unit.lead))) : 0;
    // A part that is a reaction (with its ΔH) the page sets as `$\ce{…}$`
    // reads apart word by word from the source's MathML ("2NH3(g)" is one
    // word, "2 NH 3 ( g )" five): it is printed when the question holds it
    // character for character (13.3's [8], whose stems restate one of the
    // lead-in's two questions at a time).
    const reactionPrinted = exact > 0 && /⇌/.test(partText) && !(unit.lead && tight(unit.lead).includes(tight(partText)));
    const expression = printsExpression(unit, question);
    const printed = occurrences(padded(part), asked) > inLead || reactionPrinted || Boolean(narrowed) || expression
      || Boolean(unit.partPlural && asked.includes(padded(plain(unit.partPlural))));
    if (!printed) {
      // A part the page had to restate — "the cube in part (a)" replaced by
      // that part's given data, a trailing "Explain." moved to the selfcheck
      // beside it — is still its part when the question prints most of a
      // long part's words. A short part ("iron", "9.000") is verbatim or
      // nothing: its siblings differ from it by one word.
      // Scored by the share printed, so that of two exercises with one
      // lead-in (1.4's two density-simulation exercises) the part the
      // question actually restates outranks its neighbour's.
      // …and only under its OWN lead-in: 1.4's two simulation exercises open
      // with the same sentence and then part ways, and a part of one must not
      // be read into an item that carries the other's lead-in.
      // (A lead-in that is a reaction the question prints in Unicode — "Consider
      // the equilibrium 4 NO 2 ( g ) + …", 13.4's [37] — is printed character
      // for character, word runs apart.)
      const underOwnLead = !unit.lead || phraseCoverage(unit.lead, question) >= RESTATED_FLOOR
        || (/⇌/.test(unit.lead) && tight(question).includes(tight(unit.lead)));
      // A part that is only a unit of the lead-in's sentence ("(a) in Bq and
      // (b) in Ci?", `unitOnlyPart`): a fill-in that prints the lead-in is
      // this part's when its closing names this part's unit, and never a
      // sibling's — the closing is the only word that tells them apart.
      const partUnit = unitOnlyPart(unit.partText);
      if (partUnit && item.type === 'fillin' && unit.lead && underOwnLead) {
        return closingPartUnit(question) === partUnit ? { score: 1, words, near, exact: 0 } : { score: 0, words: 0 };
      }
      // (A Physics part of several sentences is divided, one item per thing it
      // asks (docs/subjects/physics.md, "Several questions in one stem"), so
      // it is also read without the later sentences an item leaves to its
      // sibling. 5.6's printed 47(b), "Calculate the tension in a horizontal
      // strand … Compare this with the tension in the vertical strand": its
      // first item restates the mass part (a) gives, and read more like (a).)
      const divided = (unit.measured !== undefined || unit.physics) && underOwnLead ? sentencesOf(unit.partText) : [];
      const kept = divided.filter((sentence, at) => at === 0 || phraseCoverage(sentence, question) >= RESTATED_FLOOR).join(' ');
      const share = words >= RESTATED_WORDS && underOwnLead
        ? Math.max(phraseCoverage(unit.partText, question), divided.length > 1 && plain(kept).split(' ').length >= 2 * RESTATED_WORDS ? phraseCoverage(kept, question) : 0) : 0;
      if (share >= RESTATED_FLOOR) return { score: RESTATED_SCORE * share, words, near, exact };
      // A part that asks a number and then for words about it — "… How many
      // moles of CO 2 were in the new equilibrium mixture? Compare this with
      // the quantity in part (a), and discuss … Explain how it is possible
      // …" (13.4's [35](b)): the number's fill-in prints the part up to its
      // first question and no further, so no "discuss" or "explain" stands
      // over a number field; the self-check beside it prints the part whole
      // and carries the words. Only a fill-in is read so, and only where
      // something follows the question (`firstAsk`).
      const head = item.type === 'fillin' && underOwnLead ? firstAsk(unit.partText) : null;
      // A Physics part that gives two orders — "Find the equation of the path
      // of the particle. Draw the x- and y- axes and sketch the trajectory of
      // the particle." (4.2's printed 27(b)), a fill-in and a self-check: each
      // item prints its own sentence whole, half of the part's words. (Read
      // whole, both went to an unkeyed exercise's part.)
      const orders = (unit.measured !== undefined || unit.physics) && underOwnLead ? sentencesOf(unit.partText) : [];
      const own = orders.length < 2 ? undefined : orders.map(plain).find((sentence) => sentence.split(' ').length >= RESTATED_WORDS && asked.includes(padded(sentence)));
      if (own) return { score: RESTATED_SCORE, words: own.split(' ').length, near, exact };
      const headShare = head && plain(head).split(' ').length >= RESTATED_WORDS ? phraseCoverage(head, question) : 0;
      if (headShare >= RESTATED_FLOOR) return { score: RESTATED_SCORE * headShare, words: plain(head).split(' ').length, near, exact };
      // A part that is only a datum set inline in the lead-in's sentence —
      // "…contains two lines whose frequencies are (a) 3.45 × 10¹⁴ Hz and (b)
      // 6.53 × 10¹⁴ Hz. What are …?" (6.1) — restated per part in the
      // singular ("…contains a line whose frequency is 3.45 × 10¹⁴ Hz. …"),
      // since a stem may not print "(a)…(b)". The part is the item's when
      // the question prints the datum's numbers as one run, under a lead-in
      // it reads like. Below a restated part's score: siblings differ only
      // in the datum.
      const datum = dataRun(unit.partText);
      if (datum && unit.lead && tokenSimilarity(unit.lead, question) >= LEAD_FLOOR && padded(plain(question)).includes(padded(datum))) {
        return { score: RESTATED_SCORE * RESTATED_FLOOR, words: datum.split(' ').length, near, exact: 0 };
      }
      // A part that is a list of formulas, re-listed in another order — an
      // ordering's stem never lists its members in the key's order or its
      // reverse (docs/subjects/chemistry.md, the `ordering` row), so 10.1's "CH 4 , C 2
      // H 6 , C 3 H 8" is printed "C₂H₆, C₃H₈, CH₄": the part is the item's
      // when the question's list after a colon holds the same members, under
      // a lead-in it reads like.
      if (unit.lead && tokenSimilarity(unit.lead, question) >= LEAD_FLOOR && relistedPart(unit.partText, question)) {
        return { score: 1, words, near, exact: 0 };
      }
      // A part lent by an example ("Is the motion of the particle confined to
      // any regions on the x-axis, and if so, what are they?", 8.4's Check Your
      // Understanding 8.10(a)) is asked piece by piece, in the page's words: a
      // yes or no is the part's answered so, a fill-in the part's whose answer
      // prints a number. (`unitScore` holds the item to the stem's own words.)
      if (unit.fromExample && ((item.type === 'fillin' && /\d/.test(unit.measured ?? ''))
        || (item.type === 'multiplechoice' && item.options?.some((option) => /^(?:yes|no)$/i.test(option.trim())) && /^\s*(?:yes|no)\b/i.test(unit.measured ?? '')))) {
        return { score: RESTATED_SCORE * RESTATED_FLOOR, words: 0, near, exact: 0 };
      }
      return { score: 0, words: 0 };
    }
    // (A Physics lead-in is read without the closing the page adds: "For the
    // vectors in the figure above, find (A × F) · D. Enter the value of the
    // product.", 2.4's printed 69(a), was no item of its exercise.)
    // (…and with the words its parts share after the last of them, which are
    // as much of the question as the lead-in is: nine words of lead-in under
    // thirty-one of closing read as no lead-in at all, 3.5's printed 67.)
    const leads = unit.measured === undefined ? [] : [unit.lead, ...(unit.sharedClosing ? [`${unit.lead} ${unit.sharedClosing}`] : [])];
    const lead = !unit.lead ? 1 : Math.max(tokenSimilarity(unit.lead, question), ...leads.map((text) => tokenSimilarity(text, withoutClosing(question))));
    return lead >= LEAD_FLOOR || words >= STANDALONE_WORDS ? { score: 1, words, near, exact } : { score: 0, words: 0 };
  }
  // A stem that names an example or exercise of ANOTHER section (the
  // source's link, whose text the gates never read) as the page must —
  // "the example “Heat Flow in an Instant Ice Pack” in [Section 5.2](…)",
  // "the calcium chloride calorimetry exercise in [Section 5.2](…)" — and
  // restates that one's given data in a closing parenthesis "(In that
  // example, …)" before its "Enter …" sentence (docs/subjects/chemistry.md
  // "Stems"; chapter 5's run facts, decision 6). The added words are a third
  // of such an item and none is the source's, so the stem is also read
  // without them. Only an item that carries such a reference is read so.
  const own = withoutCrossReference(question);
  // …and read as `plain` reads both, where the page's print and the source's
  // markup tokenize apart: the page's "1s²2s²2p⁶" is one word, the source's
  // "1 s 2 2 s 2 2 p 6" nine (6.4's "Which ion … has the electron
  // configuration …?").
  // …and read without the sentences the page adds after the source's stem
  // to say what to enter ("Enter the formal charge of C as a signed number,
  // the sign first, as +2 or −2."): fourteen words of closing put a nine-word
  // Check Your Learning ("Calculate the formal charge for each atom in the
  // carbon monoxide molecule:", 7.4) under the floor of its own stem.
  // (A decimal point is no sentence's end: "Enter ΔS_univ for the freezing
  // at −10.00 °C in J/K.", 16.3.)
  // (…and, on Physics, without the sentence that gives $g$, `withoutGravity`:
  // it stands after the parenthesis read below, and hid it.)
  const closed = withoutClosing(question);
  const bare = unit.measured !== undefined || unit.physics ? withoutGravity(closed, unit.stem) : closed;
  const unclosed = bare !== question && bare.trim()
    ? Math.max(tokenSimilarity(bare, unit.stem), configured ? tokenSimilarity(plain(bare), plain(unit.stem)) : 0) : 0;
  // …and read from the sentence that opens as the unit's stem opens, where
  // the page first restates the example's given data a Check Your Learning
  // leans on ("Stems": a part restates its given data) — 16.3's Example
  // 16.4: "The entropy change for the process H₂O(s) ⟶ H₂O(l) is 22.1 J/K
  // and … . Using this information, determine if liquid water will
  // spontaneously freeze at the same temperatures. …": the example's
  // sentence is no word of the Check Your Learning's stem. Only after a
  // whole sentence, and only where the stem's first RESTATED_WORDS words
  // open that sentence.
  const opening = plain(String(unit.stem ?? '')).split(' ').slice(0, RESTATED_WORDS).join(' ');
  const sentences = bare.split(/(?<=[.?!])\s+/);
  const from = opening.split(' ').length === RESTATED_WORDS
    ? sentences.findIndex((sentence, at) => at > 0 && padded(plain(sentence)).startsWith(padded(opening).trimEnd())) : -1;
  const restated = from > 0 ? tokenSimilarity(sentences.slice(from).join(' '), unit.stem) : 0;
  // …and read without the one parenthesis the page adds after the source's
  // last sentence to give a datum the source assumes (`withoutAddedParenthesis`;
  // 21.3's boron-8 energy exercise): never where the source's own stem ends
  // with a parenthesis.
  const unadded = withoutAddedParenthesis(bare, unit.stem);
  const added = unadded ? Math.max(tokenSimilarity(unadded, unit.stem), configured ? tokenSimilarity(plain(unadded), plain(unit.stem)) : 0) : 0;
  const score = Math.max(near, own === null ? 0 : tokenSimilarity(own, unit.stem), unclosed, restated, added);
  return { score: score >= WHOLE_FLOOR ? score : 0, words: 0, near: Math.max(near, score), exact: 0 };
}

/** A comma list's members as formulas, sorted, or null where any member is no formula or there are fewer than two. */
function formulaSet(text) {
  const members = String(text ?? '').split(/,|\s+and\s+/).map((member) => member.replace(/^\s*and\s+/, '').trim()).filter(Boolean);
  if (members.length < 2) return null;
  const canon = members.map((member) => chemCanon(member, 'formula'));
  return canon.every(Boolean) ? canon.sort().join(' ') : null;
}

/**
 * Whether `question` prints a part that is a list of formulas ("CH 4 , C 2 H
 * 6 , C 3 H 8") with its members in another order: a list after one of its
 * colons, up to that sentence's end, holding the same formulas each once.
 */
export function relistedPart(partText, question) {
  // A list after a word and a colon ("acidity: HOCl, HOBr, HOI", 14.3's
  // ranking exercise) is the same list: the word names what to rank by.
  const part = formulaSet(partText) ?? formulaSet(String(partText ?? '').replace(/^\s*[A-Za-z]+(?:\s+[A-Za-z]+)?\s*:\s*/, ''));
  if (!part) return false;
  return String(question ?? '').split(':').slice(1)
    .some((after) => formulaSet(after.split(/[.?!](?:\s|$)/)[0]) === part);
}

/**
 * A lettered part that is only a datum — its text up to its first sentence
 * end is a number and at most a unit and a joining word ("3.45 × 10 14 Hz
 * and", "6.53 × 10 14 Hz. What are …") — as the run of its number tokens,
 * `plain`ed ("3 45 10 14"); else null.
 */
export function dataRun(partText) {
  const own = String(partText ?? '').split(/(?<=[.?!])\s+(?=[A-Z])|\?\s*/)[0].replace(/[.,;]\s*$/, '');
  // A measured number — a decimal, or a power of ten — never a formula's
  // subscript: "MgCl 2" is a compound, not a datum (2.6).
  if (!printedNumerals(own).some((numeral) => /[.×x]/.test(numeral.printed))) return null;
  const words = plain(own).split(' ').filter(Boolean);
  const numbers = words.filter((word) => /^\d+$/.test(word));
  if (!numbers.length || words.length - numbers.length > 3) return null;
  const first = words.findIndex((word) => /^\d+$/.test(word));
  const run = [];
  for (let at = first; at < words.length && /^\d+$/.test(words[at]); at += 1) run.push(words[at]);
  return run.length === numbers.length ? run.join(' ') : null;
}

/**
 * The members of an unlettered stem's list — the comma list after its last
 * colon, up to the question mark ("…with Br⁺: Se²⁺, Se, As⁻, Kr, Ga³⁺,
 * Cl⁻?") — as written, or [] when it has no such list of two or more.
 */
export function listMembers(stem) {
  const text = String(stem ?? '');
  const at = listStart(text);
  if (at === -1) return [];
  // The list ends at its question mark, whatever sentence follows it ("…:
  // [H₃O⁺], [OH⁻], …, [CO₃²⁻]? No calculations are needed to answer this
  // question.", 14.5's printed 72).
  const tail = text.slice(at);
  const asked = tail.indexOf('?');
  // …and at its own sentence's period, where the question follows it ("…the
  // following metals: Ag, Au, Mg, Ni, and Zn. Which of these metals could be
  // used …?", 17.6's printed 38).
  const listed = asked === -1 ? tail : tail.slice(0, asked);
  const ends = listed.search(/\.\s+(?=[A-Z])/);
  const members = (ends === -1 ? listed : listed.slice(0, ends)).replace(/[?.]\s*$/, '').split(/,|\s+or\s+/).map((member) => member.replace(/^\s*(?:or|and)\s+/, '').trim()).filter(Boolean);
  // A formula's subscripts are no words of it: the source's "C 2 H 2" is
  // one member, as "Se 2+" is; and a concentration's brackets are no words
  // ("[ H 3 O + ]", 14.5's printed 72).
  const words = (member) => member.split(' ').filter((word) => !/^[\d+−–\-[\]]+$/.test(word)).length;
  return members.length >= 2 && members.every((member) => words(member) <= 3) ? members : [];
}

/**
 * Where an unlettered stem's list begins: after its last colon ("…with
 * Br⁺: Se²⁺, Se, …?"), or, in a stem with no colon, after the question the
 * list follows ("Which of the following gases diffuse more slowly than
 * oxygen? F₂, Ne, N₂O, C₂H₂, NO, Cl₂, H₂S", 9.4). -1 when neither.
 */
export function listStart(stem) {
  const text = String(stem ?? '');
  const colon = text.lastIndexOf(':');
  if (colon !== -1) return colon + 1;
  const asked = text.lastIndexOf('?');
  return asked !== -1 && text.slice(asked + 1).trim() ? asked + 1 : -1;
}

/**
 * A panel of the stem's image that a yes-or-no item asks about, by the label
 * the image prints — "Which of these gases exhibit behavior significantly
 * different from that expected for ideal gases?" over six graphs labelled
 * Gas A to Gas F, answered "Gases C, E, and F" (9.6), carried as one item per
 * panel ending "…? Gas A" — as `{ label, wanted }`, or null. The answer must
 * be nothing but the labels' noun, in the plural, and their letters.
 */
export function panelAsked(unit, question, item = {}) {
  if (unit.partText !== null && unit.partText !== undefined) return null;
  const options = (item.options || []).map((option) => plain(option));
  if (options.length !== 2 || !options.includes('yes') || !options.includes('no')) return null;
  const asked = /^([A-Za-z]+)\s+([A-Z])$/.exec(String(question ?? '').split('?').pop().trim().replace(/\.$/, ''));
  const listed = /^\s*([A-Za-z]+)\s+([A-Z](?:\s*,\s*(?:and\s+)?[A-Z])*(?:\s*,?\s+and\s+[A-Z])?)\s*\.?\s*$/.exec(String(unit.answer ?? ''));
  if (!asked || !listed) return null;
  const noun = asked[1].toLowerCase();
  if (![`${noun}s`, `${noun}es`].includes(listed[1].toLowerCase())) return null;
  const letters = listed[2].match(/[A-Z]/g);
  return { label: `${asked[1]} ${asked[2]}`, wanted: letters.includes(asked[2]) ? 'yes' : 'no' };
}

/**
 * The member of an unlettered unit's list that a yes-or-no item asks about
 * — the text after the question's last question mark, when the list holds
 * it — or null.
 */
export function memberAsked(unit, question, item = {}) {
  if (unit.partText !== null && unit.partText !== undefined) return null;
  const options = (item.options || []).map((option) => plain(option));
  if (options.length !== 2 || !options.includes('yes') || !options.includes('no')) return null;
  const members = listMembers(unit.stem);
  const after = String(question ?? '').split('?').pop().trim().replace(/\.$/, '');
  const found = after ? members.find((member) => tight(member) === tight(after)) : null;
  if (found) return found;
  // …or the one member of the lead-in restated for it, "Consider the
  // following metal: Ag. Could this metal be used …?" for the stem's
  // "Consider the following metals: Ag, Au, Mg, Ni, and Zn. Which of these
  // metals could be used …?" (17.6's printed 38).
  const restated = /\bthe following [a-z]+:\s*([^.?:]+?)\.(?:\s|$)/.exec(String(question ?? ''))?.[1];
  return restated ? members.find((member) => tight(member) === tight(restated)) ?? null : null;
}

/**
 * The member of an unlettered unit's list that a multiple choice asks about
 * after its last colon — "Would the following atom be expected to form a
 * negative ion or a positive ion in binary ionic compounds: In?" (7.1, the
 * stem's list sorted into its categories one member at a time) — or null.
 * Read so, the member is this exercise's, not the unkeyed twin's lettered
 * part "In" under a lead-in that also says "in binary ionic compounds".
 */
export function memberAfterColon(unit, question) {
  if (unit.partText !== null && unit.partText !== undefined) return null;
  const at = String(question ?? '').lastIndexOf(':');
  if (at === -1) return null;
  const asked = String(question).slice(at + 1).replace(/[?.]\s*$/, '').trim();
  return asked ? listMembers(unit.stem).find((member) => tight(member) === tight(asked)) ?? null : null;
}

// The third form is a figure or table of another section named by a
// describing phrase, as page-skeleton rule 9 has the page name it — "the
// photograph of oil and water in a glass in [Section 11.3 Solubility](…)" for
// the source's bare link (11.4's fs-idp128725184, whose own stem is eleven
// words: the phrase put it under the floor, chapter 11's gate probe). The
// fourth is an example of the SAME page, "the example “Calculating Mole
// Fraction and Molality” above", whose given data the item restates in the
// same "(In that example, …)" parenthesis (11.4's antifreeze Check Your
// Learning, fs-idp5504000#check: a seventeen-word stem under a thirty-word
// parenthesis). A phrase may hold a short parenthesis of its own — "the
// figure of the galvanic cell based on copper and silver(I) ions in [Section
// 17.2 Galvanic Cells](…)" (17.3's Example 1 Check Your Learning) — and the
// restating parenthesis may open "(That cell has …" as well as "(In that …".
const CROSS_REFERENCE = /\bthe (?:example|exercise|figure|table) “[^”]*” in Section \d+\.\d+|\bthe [^,.;()“”]{1,60}? (?:example|exercise) in Section \d+\.\d+|\bthe (?:figure|photograph|photo|graph|table|diagram|drawing|image)\b(?:[^,.;()“”]|\([A-Za-z0-9]{1,4}\)){0,80}? in Section \d+\.\d+|\bthe (?:example|exercise) “[^”]*” above\b/g;
/**
 * A question without what the page adds when it names another section's
 * example, exercise, figure, or table: the reference itself, the parenthesis that restates
 * that one's given data ("(In that example, …)"), and a closing "Enter …"
 * sentence. Null when the question names no other section's example or
 * exercise. The question arrives unlinked ("Section 5.2", not its link).
 */
export function withoutCrossReference(question) {
  const text = String(question ?? '');
  if (!text.match(CROSS_REFERENCE)) return null;
  return text.replace(CROSS_REFERENCE, ' ')
    .replace(/\s*\((?:In th(?:at|is|ose)|Th(?:at|is|ose) [a-z]+) [^()]*(?:\([^()]*\)[^()]*)*\)/g, '')
    .replace(/(?:^|\s)Enter [^.]*\.\s*$/, '')
    .replace(/\s+/g, ' ').trim();
}

/**
 * A question (its closing "Enter …" sentences already set aside) without the
 * ONE parenthesis a page adds after the source's last sentence to give a
 * datum the source assumes (playbook "A datum the source assumes"): 21.3's
 * boron-8 energy exercise, "… How much energy … is produced by this
 * reaction? (The masses given are those of the neutral atoms, electrons
 * included. Use 1 amu = …, c = …, and 1 MeV = ….)" — thirty-odd words the
 * source does not print beside a stem of about forty, which took a
 * part-less exercise under the whole-stem floor and left its corrected key
 * unjudged. Read: the text ends with a parenthesis that opens a sentence of
 * its own (after ".", "?", or "!") and closes the text. A parenthesis the
 * SOURCE prints there still counts: where the source's stem itself ends
 * with a parenthesis, the question is returned whole, so a changed source
 * parenthesis is still read against the source. Null when nothing is set
 * aside.
 */
export function withoutAddedParenthesis(question, sourceStem) {
  const text = String(question ?? '').trimEnd();
  if (!text.endsWith(')') || /\)\s*[.?!]?\s*$/.test(String(sourceStem ?? ''))) return null;
  let depth = 0;
  for (let at = text.length - 1; at >= 0; at -= 1) {
    if (text[at] === ')') depth += 1;
    else if (text[at] === '(' && (depth -= 1) === 0) {
      const before = text.slice(0, at);
      return /[.?!]\s+$/.test(before) && before.trim() ? before.trim() : null;
    }
  }
  return null;
}

/**
 * A Physics question (its closing already set aside) without the sentence the
 * page adds to give $g$ (docs/subjects/physics.md, "The value of $g$") — never
 * where the source's own stem prints a value for it. 6.4's Check Your
 * Understanding 6.10 is thirteen words, "Find the terminal velocity of a
 * 50-kg skydiver falling in spread-eagle fashion.": with a parenthesis of
 * data and this sentence after it, the item read as no exercise at all.
 */
export function withoutGravity(question, sourceStem) {
  return /9\.80?\b/.test(String(sourceStem ?? '')) ? question : String(question ?? '').replace(/\s+Use [$*]?g[$*]? = 9\.80 m\/s(?:²|\s?\^?\{?2\}?)\.\s*$/, '');
}

/** A sortbins item's labels: `labels` (verify-source-keys `pageItems`) or `options` (verify-source-coverage `pageTexts`). */
export const sortLabels = (item = {}) => item.labels ?? item.options ?? [];

const LISTED_LETTERS = /^(.*?)\s+at\s+((?:[A-Za-z]_\{?[a-z]\}?[\s,]*(?:and\s+)?)+)\.?$/;
/**
 * A Physics part answered with a list of lettered symbols — "The acceleration
 * is zero at t_e and t_h" (Physics 1's printed 3.47(c)) — as `{ says, word,
 * letters }`: `says` the sentence before the list, `letters` what follows,
 * and `word` the one word the sentence gives them ("zero"), null where it says
 * something else ("has the greatest positive value"). Null for any other
 * answer.
 */
export function listedLetters(unit) {
  const match = LISTED_LETTERS.exec(String(unit?.measured ?? '').replace(/[$;]/g, ' ').replace(/\s+/g, ' ').trim());
  if (!match) return null;
  return { says: match[1], word: /\b(?:is|are)\s+([A-Za-z]+)$/.exec(match[1])?.[1].toLowerCase() ?? null, letters: [...match[2].matchAll(/_\{?([a-z])\}?/g)].map((found) => found[1]) };
}

/**
 * Whether a sortbins sorts the letters a part lists into the bin the part's
 * own word names: labels the bare letters, a bin of that word, every listed
 * letter a label, and a question that names what the sentence is about ("the
 * acceleration"). Returns `listedLetters`' reading with the bin's index, or
 * null.
 */
export function sortedLetters(unit, question, item = {}) {
  const read = listedLetters(unit);
  const labels = sortLabels(item);
  if (!read?.word || labels.length < 4 || !labels.every((label) => /^[a-z]$/.test(String(label).trim()))) return null;
  const bin = (item.bins ?? []).findIndex((name) => plain(name) === plain(read.word));
  const about = plain(read.says).split(' ').filter((word) => word.length > 3 && word !== plain(read.word));
  const asked = padded(plain(question));
  return bin !== -1 && about.length && about.every((word) => asked.includes(padded(word))) && read.letters.some((letter) => labels.includes(letter)) ? { ...read, bin } : null;
}

/** `ownScore` for a sortbins: score 1 when a label IS the unit's lettered part under a lead-in the question reads like whole. */
function sortedPartScore(unit, question, item) {
  const none = { score: 0, words: 0 };
  if (unit.partText === null || unit.partText === undefined || !plain(unit.partText) || !unit.lead) return none;
  const part = tight(unit.partText);
  if (!sortLabels(item).some((label) => tight(label) === part)) return none;
  const near = tokenSimilarity(unit.lead, question);
  return near >= WHOLE_FLOOR ? { score: 1, words: plain(unit.partText).split(' ').length, near, exact: part.length } : none;
}

/**
 * The lettered exercise a sortbins item sorts, as `{ group, parts }` — every
 * unit of that exercise, in source order — or null when no exercise's part
 * is one of its labels under a lead-in the question reads like
 * (`sortedPartScore`). Of two exercises that pass (a keyed one and its
 * unkeyed twin share a lead-in, 2.5), the one more of whose parts are
 * labels, then the one whose lead-in the question reads more like, then the
 * keyed one. The caller holds the item to the exercise: every label a part,
 * every part a label, each label in the bin its part's answer names.
 */
export function sortedExercise(linkedQuestion, units, item = {}) {
  const question = unlinked(linkedQuestion);
  const groups = new Map();
  for (const unit of units) {
    const group = groups.get(unit.group) || { group: unit.group, parts: [], hits: 0, near: 0, keyed: false };
    group.parts.push(unit);
    group.keyed = group.keyed || Boolean(unit.keyed);
    const reading = sortedPartScore(unit, question, item);
    if (reading.score > 0) {
      group.hits += 1;
      group.near = Math.max(group.near, reading.near);
    }
    groups.set(unit.group, group);
  }
  const passing = [...groups.values()].filter((group) => group.hits > 0)
    .sort((a, b) => b.hits - a.hits || b.near - a.near || Number(b.keyed) - Number(a.keyed));
  return passing.length ? { group: passing[0].group, parts: passing[0].parts.filter((unit) => unit.partText !== null && unit.partText !== undefined) } : null;
}

/** Whether a label is a part's own text (`sortedExercise`'s reading, for the caller). */
export const isPartLabel = (label, unit) => tight(label) === tight(unit.partText);

/**
 * The order of two passing readings of ONE exercise's parts, best first:
 * the stronger score (a part printed verbatim over one restated); then the
 * unit whose whole stem the question reads most like; then the longer part
 * printed character for character (a charge's sign included); then the
 * longer part in words.
 */
export const compareReadings = (a, b) => b.score - a.score || (b.near ?? 0) - (a.near ?? 0)
  || (b.exact ?? 0) - (a.exact ?? 0) || b.words - a.words;

/** One number that orders readings as `compareReadings` does, for a sort that has only a `tie`. */
export const readingRank = ({ near = 0, exact = 0, words = 0 }) => Math.round(near * 1000) * 1e6 + Math.min(exact, 999) * 1000 + Math.min(words, 999);

/**
 * The unit a page question transcribes, or null (`item` as in `unitScore`).
 *
 * Chosen in two steps, because two different things are being told apart.
 * FIRST the exercise: of every exercise with a passing unit, the one whose
 * stem the question reads most like, whole. Twin exercises put one part
 * ("Br", "0.710 kg of sodium carbonate…") under two lead-ins, and a short or
 * generic part of another exercise ("volume", "What is the rate constant?")
 * is printed by many questions verbatim — a score of 1 that says nothing
 * about which exercise is asked. THEN the part within it (`compareReadings`):
 * siblings share the lead-in, so there the part's own evidence decides.
 * Chapter 1 never needed the first step; the whole-book probe
 * (tools/source/chemistry-gate-probe.mjs) found about a hundred keyed parts
 * from chapter 2 on that were read as another exercise without it.
 */
/** How alike two question sentences must read to be one question (a link's words aside). */
const ASK_SAME = 0.8;

/** The last sentence of a text that ends in a question mark, with its link targets dropped; '' when none. */
export function lastAsk(text) {
  const sentences = unlinked(text).split(/(?<=[.?!])\s+/).map((sentence) => sentence.trim());
  return [...sentences].reverse().find((sentence) => sentence.endsWith('?')) || '';
}

/**
 * Of the parts of one exercise an item prints (`ranked`, best reading first),
 * the one whose own question is the item's LAST question, or null where that
 * is the first of them, or no one part. Both source gates read a restated
 * stem by it (8.2's printed Problem 27(b), whose stem prints (a)'s question
 * whole before its own: the coverage gate gave the item to (a)).
 */
export function partAsked(question, ranked) {
  const asked = lastAsk(question);
  if (!asked || !ranked[0]?.partText) return null;
  const pageAsk = plain(asked.replace(/\bthe\s+(?:item\s+before\s+the\s+previous\s+one|(?:(?:two|three)\s+)?previous\s+items?|(?:first|second|third|fourth|last)\s+items?(?:\s+of\s+this\s+exercise)?)\b/gi, ' '));
  const askOf = (unit) => lastAsk(unit.partText || '');
  const asks = (unit) => Boolean(askOf(unit)) && tokenSimilarity(pageAsk, plain(askOf(unit).replace(/\b(?:parts?\s+)?\([a-z]\)/gi, ' '))) >= ASK_SAME;
  const own = ranked.filter((unit) => unit.group === ranked[0].group && unit.partText && asks(unit));
  return own.length === 1 && !asks(ranked[0]) ? own[0] : null;
}

export function unitFor(linkedQuestion, units, item = {}) {
  const question = unlinked(linkedQuestion);
  const groups = new Map();
  for (const unit of units) {
    const reading = unitScore(unit, question, item);
    if (reading.score === 0) continue;
    const group = groups.get(unit.group) || { near: -1, score: 0, keyed: false, readings: [] };
    group.keyed = group.keyed || Boolean(unit.keyed);
    group.near = Math.max(group.near, reading.near ?? 0);
    group.score = Math.max(group.score, reading.score);
    group.readings.push({ unit, ...reading });
    groups.set(unit.group, group);
  }
  // An item that prints a referring exercise's own words and the text of the
  // exercise it refers to ("Repeat the following exercise using an element
  // that has three naturally occurring isotopes: Open the … simulator …") is
  // the referring exercise's, however much of it is the other's text. Only
  // an UNKEYED exercise is set aside this way — the one the page omits and
  // must therefore quote; two keyed exercises that refer to each other are
  // told apart as any two are.
  for (const group of [...groups.values()]) {
    for (const reading of group.readings) {
      if (reading.refers && groups.has(reading.refers) && !groups.get(reading.refers).keyed) groups.delete(reading.refers);
    }
  }
  // A Check Your Learning that leans on an earlier one opens with that one's
  // GIVEN data restated in its own sentence (docs/subjects/chemistry.md,
  // "Stems") — 3.3: "A teaspoon of table sugar containing about 0.01 mol
  // sucrose has been dissolved in a cup of tea with a volume of 200 mL. What
  // volume (mL) of the sweetened tea described above contains …?" — and so
  // reads, word for word, more like the earlier unit than like its own. Its
  // question is the one it ASKS: where the item's last question sentence is
  // the own question of exactly one passing whole unit, the item is that
  // unit's. (The earlier unit's own item asks the earlier question, and is
  // read as itself.)
  const asked = lastAsk(question);
  // (…and a problem that repeats the one before it with another point asks that
  // one's question, so the point it prints is read first: `referringWords`.)
  const moved = [...groups.values()].some((group) => group.readings.some(({ unit, refers, score }) => refers && unit.ownWords && score > 0));
  if (!moved && asked && asked.split(' ').length >= RESTATED_WORDS) {
    // A lettered part whose LEAD-IN asks that question asks it too (13.2:
    // "For which of the reactions in [Exercise 10] does K_c … equal K_P …?",
    // one yes/no per borrowed part, beside its unkeyed twin that refers to
    // Exercise 11): then no one whole unit is the question's own.
    const carriers = [...groups.values()].flatMap((group) => group.readings)
      .filter(({ unit }) => {
        const whole = unit.partText === null || unit.partText === undefined;
        const own = lastAsk(whole ? unit.stem : unit.lead || '');
        return own && tokenSimilarity(asked, own) >= ASK_SAME;
      });
    const wholeCarrier = carriers.find(({ unit }) => unit.partText === null || unit.partText === undefined);
    if (wholeCarrier && new Set(carriers.map(({ unit }) => unit.group)).size === 1) return wholeCarrier.unit;
  }
  let best = null;
  for (const group of groups.values()) {
    // Two exercises the question reads equally like: the stronger part,
    // then the KEYED one — a page renders no unkeyed exercise, so a stem
    // that is word for word a keyed exercise's and its unkeyed twin's
    // (9.2: the two differ only in the figure they point at) is the keyed one.
    // …and last, a Check Your Learning and an exercise that restate to one
    // stem word for word (14.4: Example 3's K₂CO₃ and printed 41(b)'s): the
    // item in the body is the Check Your Learning's, the item under
    // `## Practice` the exercise's (`pageItems` sets `practice`).
    const placed = (candidate) => (item.practice === undefined || !candidate ? 0
      : Number(candidate.readings.some(({ unit }) => String(unit.id).includes('#check') || unit.cls === CHECK_UNDERSTANDING_CLASS) !== item.practice));
    // …and a section's own exercise before a chapter-level one its module keeps.
    const own = (candidate) => (candidate ? Number(!candidate.readings.some(({ unit }) => CHAPTER_LEVEL_CLASSES.includes(unit.cls))) : 0);
    // …and, between two whole exercises whose stems are one text ("Name the
    // following molecule:", 20.1's two Check Your Learnings), the one whose
    // stem holds the image the item is bound to ("shown in the figure
    // above" under that image's mediafigure).
    const shown = (candidate) => Number(Boolean(item.figure && candidate)
      && candidate.readings.some(({ unit }) => !unit.label && (unit.media || []).includes(item.figure)));
    // …and, between two whole exercises whose stems are one text that point
    // at different exercises of another module (20.4's printed 61 and 63,
    // `refersModule`), the one whose referenced exercise the item restates
    // more of ("…during the following reaction: 2-butene reacts with
    // chlorine.").
    const restated = (candidate) => (candidate ? Math.max(0, ...candidate.readings
      .filter(({ unit }) => unit.refersModule && unit.refersStem).map(({ unit }) => tokenSimilarity(question, unit.refersStem))) : 0);
    const better = group.near - best?.near || group.score - best?.score || shown(group) - shown(best) || restated(group) - restated(best) || Number(group.keyed) - Number(best?.keyed) || placed(group) - placed(best) || own(group) - own(best);
    if (!best || better > 0) best = group;
  }
  if (!best) return listedUnit(question, units);
  // Two exercises that print one part under lead-ins one of which is the
  // other with words inserted — "…each of the following elements:" and
  // "…each of the following elements and its ions:" (19.1's printed 1(b)
  // and 2(a), both "Ti") — and a question that prints the shorter lead-in
  // and not the inserted words: the item is the shorter one's, however the
  // longer one's words tie it to the rest of the question.
  {
    const words = (text) => String(text ?? '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);
    const said = ` ${words(question).join(' ')} `;
    const top = [...best.readings].sort(compareReadings)[0]?.unit;
    if (top?.lead && top.partText) {
      const long = words(top.lead);
      for (const group of groups.values()) {
        if (group === best) continue;
        const twin = group.readings.find(({ unit }) => unit.lead && unit.partText && tight(unit.partText) === tight(top.partText));
        if (!twin) continue;
        const short = words(twin.unit.lead);
        if (short.length >= long.length || !said.includes(` ${short.join(' ')} `)) continue;
        let p = 0;
        while (p < short.length && short[p] === long[p]) p += 1;
        const s = short.length - p;
        if (long.slice(long.length - s).join(' ') !== short.slice(p).join(' ')) continue;
        const inserted = long.slice(p, long.length - s).join(' ');
        if (inserted && !said.includes(` ${inserted} `)) { best = group; break; }
      }
    }
  }
  const ranked = best.readings.sort(compareReadings);
  // A later part that leans on an earlier one restates that one's GIVEN
  // data ("Stems": 21.3's printed 39(b), "…The half-life of the decay of
  // rubidium by β emission is 4.7 × 10¹⁰ y. If some ⁸⁷₃₈Sr was initially
  // present in the rock, would the rock be younger … than the age calculated
  // in the previous item? Explain your answer."), and so reads, word for
  // word, more like the earlier part. Its question is the one it ASKS: where
  // the item's last question sentence is the own question of exactly one
  // part of the chosen exercise, and the top part's is not, the item is that
  // part's. The two asks are read folded (`plain`), the page's name for a
  // part ("the previous item", "Stems") and the source's letter ("in (a)",
  // "part (a)") set aside.
  const lastAsked = partAsked(question, ranked.map(({ unit }) => unit));
  if (lastAsked) return lastAsked;
  // An outline-then-answer exercise (9.3: "(a) Outline the steps necessary
  // to answer the following question: What volume of O₂ …? (b) Answer the
  // question."): the fill-in for (b) must print (a)'s question to be
  // answerable, so it prints both parts and reads most like (a), whose
  // answer is an outline with no number. A fill-in asks a number: of the
  // parts it prints verbatim, it is the one whose answer prints one.
  // (Not a sibling whose text the part itself prints whole and goes on from:
  // "Find the momentum of the box … after she puts the box down …", answered
  // "same as a." — Physics 1, 9.1's printed 19(b) — is no item of (a),
  // "Find the momentum of the box …".)
  if (item.type === 'fillin' && ranked[0].unit.label && !printedNumerals(ranked[0].unit.answer).length) {
    const top = padded(plain(ranked[0].unit.partText));
    const numeric = ranked.find((reading) => reading.score === ranked[0].score && reading.unit.group === ranked[0].unit.group
      && printedNumerals(reading.unit.answer).length && !(plain(reading.unit.partText) && top.includes(padded(plain(reading.unit.partText)))));
    if (numeric) return numeric.unit;
  }
  // Two parts of one exercise that read, folded, as one text (18.7's printed
  // 59: "(a) NH²⁻" and "(c) NH₂⁻") and answer with a drawing each: the item
  // is the part whose drawing its model answer shows. A part no sibling
  // reads like is never moved, so a neighbour's drawing still fails it.
  if (item.type === 'selfcheck' && (item.figures || []).length && ranked[0].unit.partText) {
    const shows = (unit) => (unit.answerMedia || []).some((file) => item.figures.includes(file));
    if (!shows(ranked[0].unit)) {
      const twin = ranked.find((reading) => reading.score === ranked[0].score && reading.unit.partText
        && tight(reading.unit.partText) === tight(ranked[0].unit.partText) && shows(reading.unit));
      if (twin) return twin.unit;
    }
  }
  return partBySigns(ranked[0].unit, units, question) ?? ranked[0].unit;
}

/* ---- Physics: a measured answer read out of its MathML --------------------
 *
 * University Physics (docs/subjects/physics.md; Physics 1 gate rulings,
 * December 23, 2026) answers with what `answerText` cannot tell apart: a
 * vector ("D → = (−5.0 î − 3.0 ĵ) cm"), a symbol's subscript beside its value
 * ("v₀ = 18 m/s", which reads "v 0 = 18"), a root whose sign is dropped
 * ("2√5 m", which reads "2 5 m"), one value in two units ("35.2 m/s = 126.7
 * km/h"), a magnitude with its direction ("30.8 m, 35.7° west of north").
 * So a Physics unit carries, beside `answer`, its `measured`: the same
 * segment as prose with its math in TeX between dollar signs, which
 * `measuredQuantities` reads into the quantities both gates compare.
 */

/** A minus or an en dash as a hyphen. */
const hyphens = (text) => String(text ?? '').replace(/[−–]/g, '-');

const TEX_CHARS = {
  α: 'alpha', β: 'beta', γ: 'gamma', δ: 'delta', ε: 'varepsilon', ϵ: 'epsilon', ζ: 'zeta', η: 'eta', θ: 'theta', Ɵ: 'theta', ɵ: 'theta', κ: 'kappa', λ: 'lambda', μ: 'mu', ν: 'nu',
  ξ: 'xi', π: 'pi', ρ: 'rho', σ: 'sigma', τ: 'tau', φ: 'phi', ϕ: 'phi', χ: 'chi', ψ: 'psi', ω: 'omega', Γ: 'Gamma', Δ: 'Delta', Θ: 'Theta', Λ: 'Lambda',
  Σ: 'Sigma', Φ: 'Phi', Ψ: 'Psi', Ω: 'Omega', '×': 'times', '·': 'cdot', '⋅': 'cdot', '•': 'cdot', '∑': 'sum', '∫': 'int', '∂': 'partial', '∞': 'infty', '±': 'pm',
  '≈': 'approx', '≃': 'approx', '≅': 'approx', '⇒': 'Rightarrow', '→': 'to', '≤': 'le', '≥': 'ge', '≠': 'ne', '⊥': 'perp', '∥': 'parallel', '∝': 'propto',
};
const FUNCTION_NAME = /^(?:arc(?:sin|cos|tan)|sin|cos|tan|cot|sec|csc|ln|log|exp)$/;
const texChars = (text) => [...hyphens(text).replace(/[\u200b-\u200d\u2060\ufeff]/g, '')].map((char) => (TEX_CHARS[char] ? `\\${TEX_CHARS[char]} ` : char === '′' ? "'" : char)).join('');

/** A MathML node in TeX: arrows `\vec{}`, hats `\hat{}`, words `\text{}`; a table's rows apart by ";". */
function mathTex(node) {
  if (typeof node === 'string') return texChars(node);
  const name = localName(node);
  const kids = (node.children || []).filter((child) => typeof child !== 'string');
  const own = () => normalizeWhitespace((node.children || []).filter((child) => typeof child === 'string').join(''));
  const all = () => normalizeWhitespace(kids.map(mathTex).join(' '));
  const at = (index) => (kids[index] ? normalizeWhitespace(mathTex(kids[index])) : '');
  switch (name) {
    case 'mphantom': case 'annotation': case 'annotation-xml': return '';
    case 'mspace': return ' ';
    case 'mi': {
      const text = own();
      if (FUNCTION_NAME.test(text)) return `\\${text} `;
      return text.length > 1 && /^[A-Za-z]+$/.test(text) ? `\\text{${text}}` : texChars(text);
    }
    case 'mn': case 'mo': return texChars(own());
    case 'mtext': {
      const text = own();
      if (FUNCTION_NAME.test(text)) return `\\${text} `;
      if (!/[A-Za-zµμ]/.test(text)) return texChars(text);
      // A part's own label set inside the math ("a.", 8.1's energies).
      if (/^(?:[a-z]\.|\([a-z]\))$/.test(text)) return `⟪${text}⟫`;
      // A unit keeps its `\text{}`; the comma run into it ("s,") and the
      // words beside it ("N and") are prose, where a piece may end.
      return hyphens(text).split(/\s+/).map((word) => {
        const [, own_, stop] = /^(.*?)([,;.]?)$/.exec(word);
        return `${/^[a-z]{3,}$/.test(own_) && !leadingUnit(own_) || /^(?:or|at|is|to)$/.test(own_) ? own_ : own_ && `\\text{${own_}}`}${stop ? ` ${stop}` : ''}`;
      }).join(' ');
    }
    case 'mfrac': return `\\frac{${at(0)}}{${at(1)}}`;
    case 'msqrt': return `\\sqrt{${all()}}`;
    case 'mroot': return `\\sqrt[${at(1)}]{${at(0)}}`;
    case 'msub': return `${at(0)}_{${at(1)}}`;
    case 'msup': return `${at(0)}^{${at(1)}}`;
    case 'msubsup': return `${at(0)}_{${at(1)}}^{${at(2)}}`;
    case 'munder': return `${at(0)}_{${at(1)}}`;
    case 'munderover': return `${at(0)}_{${at(1)}}^{${at(2)}}`;
    case 'mover': {
      const over = kids[1] ? normalizeWhitespace(stemText(kids[1])) : '';
      if (/^[→⇀⃗]$/.test(over)) return `\\vec{${at(0)}}`;
      if (/^[\^ˆ̂]$/.test(over)) return `\\hat{${at(0)}}`;
      if (/^[-−–—¯‾_]$/.test(over)) return `\\bar{${at(0)}}`;
      return at(0);
    }
    case 'mtable': return kids.map(mathTex).map((row) => row.trim()).filter(Boolean)
      // (A row that opens with "=" goes on with the row above it.)
      .reduce((text, row) => (text ? `${text}${/^(?:=|\\approx)/.test(row) ? ' ' : ' ; '}${row}` : row), '');
    default: {
      if (!kids.length) return texChars(own());
      // A brace that opens a system of equations and is never closed ("{ D_x =
      // …; D_y = …", 2.3's Solutions) groups its rows on the page and nothing
      // in TeX: kept, everything after it was one expression inside it. A
      // piecewise function's, whose rows are values and not equations, stays.
      const brace = (kid) => (localName(kid) === 'mo' ? (kid.children || []).join('').trim() : '');
      if (kids.length > 1 && brace(kids[0]) === '{' && !kids.some((kid) => brace(kid) === '}')) {
        const system = normalizeWhitespace(kids.slice(1).map(mathTex).join(' '));
        if (system.split(' ; ').every((row) => /=/.test(row))) return system;
      }
      return all();
    }
  }
}

/** An answer node as prose with its math in TeX between dollar signs (`measured`, above). */
export function measuredText(node) {
  const visit = (candidate) => {
    if (typeof candidate === 'string') return candidate;
    const name = localName(candidate);
    if (['title', 'media', 'figure'].includes(name)) return ' ';
    if (name === 'math') return ` $${normalizeWhitespace(mathTex(candidate))}$ `.replace(/⟪([^⟫]*)⟫/g, '$$ $1 $$').replace(/\$\s*\$/g, ' ');
    const inner = (candidate.children || []).map(visit).join('');
    // (An empty one is a slip of the source's markup: "c.<sup/> 2.00 m/s²", 6.2's printed 57.)
    if (['sup', 'sub'].includes(name)) return inner.trim() ? `${name === 'sup' ? '^' : '_'}{${inner.trim()}}` : '';
    return ['para', 'item', 'entry', 'row', 'equation', 'solution'].includes(name) ? ` ${inner} ` : inner;
  };
  return normalizeWhitespace(visit(node));
}

/* Units: a canonical name ("m1 s-2") read from a symbol or from words. */
/**
 * The units a metric prefix stands before, each with the prefixes the book
 * writes there (Section 1.2's table): "957 ks", "75.9 Mm", "230 Eg", "10^{6}
 * Mg/μL". A letter pair that is a word, a differential, or a dimension — "as",
 * "am", "ds", "ML" — is left out, and case tells Mm from mm.
 */
export const METRIC_PREFIXES = Object.freeze({
  yotta: ['Y', 1e24], zetta: ['Z', 1e21], exa: ['E', 1e18], peta: ['P', 1e15], tera: ['T', 1e12], giga: ['G', 1e9], mega: ['M', 1e6], kilo: ['k', 1e3], hecto: ['h', 1e2], deka: ['da', 1e1],
  deci: ['d', 1e-1], centi: ['c', 1e-2], milli: ['m', 1e-3], micro: ['μ', 1e-6], nano: ['n', 1e-9], pico: ['p', 1e-12], femto: ['f', 1e-15], atto: ['a', 1e-18], zepto: ['z', 1e-21], yocto: ['y', 1e-24],
});
const PREFIXED = [
  ['m', 'meter', 'Y Z E P T G M k c m μ n p f z y'], ['g', 'gram', 'Y Z E P T G M k c m μ n p f z y'], ['s', 'second', 'Y Z E P T G M k c m μ n p f z y'],
  ['L', 'liter', 'k d c m μ n p'], ['N', 'newton', 'G M k m μ n'], ['J', 'joule', 'E P T G M k m μ n'], ['W', 'watt', 'P T G M k m μ n'], ['Pa', 'pascal', 'G M k h'],
  ['Hz', 'hertz', 'T G M k'], ['V', 'volt', 'M k m μ'], ['eV', 'electronvolt', 'T G M k m'],
];
const PREFIX_SIZE = Object.fromEntries(Object.values(METRIC_PREFIXES));
const PREFIX_NAME = Object.fromEntries(Object.entries(METRIC_PREFIXES).map(([name, [symbol]]) => [symbol, name]));
const prefixedUnits = PREFIXED.flatMap(([base, name, prefixes]) => prefixes.split(' ').map((prefix) => ({ symbol: `${prefix}${base}`, name: `${PREFIX_NAME[prefix]}${name}`, prefix, base })));

const UNIT_SYMBOLS = {
  ...Object.fromEntries(prefixedUnits.flatMap(({ symbol, prefix, base }) => (prefix === 'μ' ? [symbol, `µ${base}`, `\\mu ${base}`] : [symbol]).map((written) => [written, symbol]))),
  My: 'My', Myr: 'My', Gy: 'Gy', Gyr: 'Gy', 'mm Hg': 'mmHg', mmHg: 'mmHg',
  m: 'm', cm: 'cm', mm: 'mm', km: 'km', nm: 'nm', 'μm': 'μm', 'µm': 'μm', '\\mu m': 'μm', pm: 'pm', fm: 'fm', ft: 'ft', mi: 'mi', nmi: 'nmi', yd: 'yd', AU: 'AU', ly: 'ly',
  g: 'g', kg: 'kg', mg: 'mg', 'μg': 'μg', '\\mu g': 'μg', lb: 'lb', lbm: 'lbm', oz: 'oz', t: null,
  s: 's', ms: 'ms', 'μs': 'μs', '\\mu s': 'μs', ns: 'ns', min: 'min', h: 'h', hr: 'h', y: 'y', yr: 'y',
  rad: 'rad', rev: 'rev', '°': '°', deg: '°', N: 'N', kN: 'kN', mN: 'mN', J: 'J', kJ: 'kJ', MJ: 'MJ', eV: 'eV', cal: 'cal', kcal: 'kcal', Cal: 'kcal', V: 'V', W: 'W', kW: 'kW', MW: 'MW', hp: 'hp',
  Pa: 'Pa', kPa: 'kPa', atm: 'atm', psi: 'psi', bar: 'bar', torr: 'torr', Hz: 'Hz', kHz: 'kHz', MHz: 'MHz', K: 'K', '°C': '°C', '°F': '°F', L: 'L', mL: 'mL', dB: 'dB', T: null,
  knots: 'knot', knot: 'knot', mph: 'mi/h', rpm: 'rev/min', '%': '%',
};
const UNIT_NAMES = {
  ...Object.fromEntries(prefixedUnits.map(({ symbol, name }) => [name, symbol])),
  'million year': 'My', 'billion year': 'Gy', 'millimeter of mercury': 'mmHg', 'millimeters of mercury': 'mmHg',
  meter: 'm', metre: 'm', centimeter: 'cm', millimeter: 'mm', kilometer: 'km', nanometer: 'nm', micrometer: 'μm', foot: 'ft', feet: 'ft', mile: 'mi', 'nautical mile': 'nmi', yard: 'yd',
  'astronomical unit': 'AU', 'light-year': 'ly', gram: 'g', kilogram: 'kg', milligram: 'mg', microgram: 'μg', pound: 'lb', ounce: 'oz', second: 's', millisecond: 'ms', microsecond: 'μs',
  nanosecond: 'ns', minute: 'min', hour: 'h', day: 'd', year: 'y', radian: 'rad', revolution: 'rev', degree: '°', 'degrees celsius': '°C', 'degree celsius': '°C', 'degrees fahrenheit': '°F',
  newton: 'N', kilonewton: 'kN', millinewton: 'mN', joule: 'J', kilojoule: 'kJ', megajoule: 'MJ', electronvolt: 'eV', 'electron volt': 'eV', calorie: 'cal', kilocalorie: 'kcal', watt: 'W', kilowatt: 'kW',
  megawatt: 'MW', horsepower: 'hp', pascal: 'Pa', kilopascal: 'kPa', atmosphere: 'atm', hertz: 'Hz', kilohertz: 'kHz', megahertz: 'MHz', kelvin: 'K', kelvins: 'K', volt: 'V', liter: 'L', milliliter: 'mL', decibel: 'dB', knot: 'knot', percent: '%',
};
const alternation = (table) => Object.keys(table).filter((key) => table[key]).sort((a, b) => b.length - a.length).map((key) => key.replace(/[\\.*+?^${}()|[\]]/g, '\\$&')).join('|');
const UNIT_NAME_RE = new RegExp(`^(?:(square|cubic)\\s+)?(${alternation(UNIT_NAMES)})(?:e?s)?(?![A-Za-z])(?:[\\s-]+(squared|cubed)\\b)?`, 'i');
const UNIT_SYMBOL_RE = new RegExp(`^(${alternation(UNIT_SYMBOLS)})(?![A-Za-z])(?:\\s*\\^\\s*\\{?\\s*(-?\\d+)\\s*\\}?|([²³]))?`);

/** The TeX a unit is set with taken off: `\text{m/s}`, `\frac{\text{m}}{\text{s}}`, `^{\circ}`, spacing. */
const bareUnits = (text) => hyphens(text)
  .replace(/\\(?:text|mathrm|textrm|rm)\s*\{([^{}]*)\}/g, ' $1 ')
  .replace(/\^\s*\{?\s*\\circ\s*\}?|\\(?:circ|degree)(?![a-z])/g, '°')
  // (A power inside it keeps its braces: 17.8's "\frac{\text{μW}}{\text{m}^{2}}".)
  .replace(/\\[dt]?frac\s*\{((?:[^{}]|\{[^{}]*\})*)\}\s*\{((?:[^{}]|\{[^{}]*\})*)\}/g, ' $1 / $2 ')
  .replace(/\\%/g, '%').replace(/\\cdot(?![a-z])|[·⋅•]/g, ' · ').replace(/\\[,;:! ]/g, ' ').replace(/\$/g, ' ')
  .replace(/°\s+([CF])(?![A-Za-z])/g, '°$1')
  .replace(/\s+/g, ' ');

/**
 * The unit a text opens with, by symbol or by name, as `{ unit, rest }` —
 * "m / s^{2} west", "meters per second squared.", "N · m", "newton-meters" —
 * `unit` canonical ("m1 s-2"), `rest` what follows it; or null.
 */
export function leadingUnit(text) {
  // ("m·s⁻¹", "m/s²": superscripts written as characters are powers.)
  // ("8.9 \\text{d}": an upright d alone is the day, 9.2's Check Your Understanding 9.1.)
  let rest = bareUnits(String(text ?? '').replace(/^(\s*)\\(?:text|textrm|mathrm)\s*\{\s*d\s*\}/, '$1 day ')).trimStart().replace(/⁻[⁰¹²³⁴-⁹]+/g, (run) => `^{${run.normalize('NFKC').replace(/−/g, '-')}}`)
    .replace(/^([^()]*?\/\s*)\(([^()]*)\)/, '$1$2');
  const powers = new Map();
  let below = false;
  for (let first = true; ; first = false) {
    let after = rest;
    if (!first) {
      const joined = /^\s*(\/|per\b|·|-(?=[a-z]{3})|\s(?=(?:m|s|kg|N|meters?|seconds?)(?![A-Za-z_(])))\s*/.exec(rest);
      // (A space joins two units only above the bar, "N m": after "m/s" the
      // next letter opens the next equation, "… m/s y = …".)
      if (!joined || (below && /^\s*$/.test(joined[1]))) break;
      if (/^(?:\/|per)/.test(joined[1])) below = true;
      after = rest.slice(joined[0].length);
    }
    const byName = UNIT_NAME_RE.exec(after);
    const bySymbol = byName ? null : UNIT_SYMBOL_RE.exec(after);
    if (!byName && !bySymbol) { if (first) return null; break; }
    let name;
    let power = 1;
    if (byName) {
      name = UNIT_NAMES[byName[2].toLowerCase()];
      const said = (byName[1] ?? byName[3] ?? '').toLowerCase();
      power = /^(?:square|squared)$/.test(said) ? 2 : said ? 3 : 1;
    } else {
      name = UNIT_SYMBOLS[bySymbol[1]];
      power = bySymbol[2] ? Number(bySymbol[2]) : bySymbol[3] ? (bySymbol[3] === '²' ? 2 : 3) : 1;
    }
    // "mph" and "rpm" are two units each.
    for (const [index, part] of name.split('/').entries()) powers.set(part, (powers.get(part) ?? 0) + (below || index ? -power : power));
    rest = after.slice((byName ?? bySymbol)[0].length);
  }
  const unit = [...powers].filter(([, power]) => power).sort(([a], [b]) => (a < b ? -1 : 1)).map(([name, power]) => `${name}${power}`).join(' ');
  return unit ? { unit, rest: rest.trim() } : null;
}

/** The name of the metric prefix a canonical unit is written with ("ks1" → "kilo", "Mm1" → "mega"), or null where it has none. */
export function prefixOf(unit) {
  const symbol = String(unit ?? '').split(' ').map((part) => /^(.*?)(-?\d+)$/.exec(part)).find((part) => part && Number(part[2]) > 0)?.[1];
  const found = prefixedUnits.find((entry) => entry.symbol === symbol);
  return found ? PREFIX_NAME[found.prefix] : null;
}

/** The base quantities' symbols (Section 1.4's table), as a dimension writes them. */
const DIMENSION_TERM = String.raw`(?:[LMTINJ]|\\Theta(?![a-z]))(?:\s*\^\s*-?\d+)?`;
const DIMENSION = new RegExp(String.raw`^\s*((?:${DIMENSION_TERM}\s*)+|1)(?:/\s*\(?\s*((?:${DIMENSION_TERM}\s*)+)\)?\s*)?(?=$|\s|[;,.(])`);
/**
 * The dimension a text opens with, as its powers ("L1 T-2"; '' for the
 * dimensionless `1` and `L^{0}`), or null: "LT^{-2}", "\text{LT}^{-2}",
 * "L/T^2", "L and units are meters (m)" (Physics 1's `dimension` row, December
 * 24, 2026). Its letters are never units: `\text{L}` is a length here, not a
 * liter.
 */
export function dimensionOf(text) {
  const read = DIMENSION.exec(hyphens(text).replace(/\\(?:text|mathrm|textrm)\s*\{([^{}]*)\}/g, '$1').replace(/[${}]/g, ''));
  if (!read) return null;
  const powers = new Map();
  for (const [side, sign] of [[read[1], 1], [read[2] ?? '', -1]]) {
    for (const [, letter, power] of side.matchAll(/([LMTINJ]|\\Theta)(?:\s*\^\s*(-?\d+))?/g)) powers.set(letter, (powers.get(letter) ?? 0) + sign * Number(power ?? 1));
  }
  return [...powers].filter(([, power]) => power).sort(([a], [b]) => (a < b ? -1 : 1)).map(([letter, power]) => `${letter}${power}`).join(' ');
}

/** Every dimension a measured answer prints: what follows its "=" ("[a] = LT^{-2}", "L^{0} = 1 (that is, …)"), or the whole of it. */
export const answerDimensions = (measured) => [...new Set(String(measured ?? '').split('=').map(dimensionOf).filter((read) => read !== null))];

/** A canonical unit as a message prints it: "m1 s-2" as "m·s⁻²", "km1" as "km". */
export const unitPrint = (unit) => {
  const parts = String(unit ?? '').split(' ').filter(Boolean).map((part) => /^(.*?)(-?\d+)$/.exec(part));
  const over = parts.filter((part) => Number(part[2]) > 0);
  // "m/s²", as an author writes it; "s⁻¹" where nothing stands above the bar.
  const side = (list, sign) => list.map(([, name, power]) => (Number(power) * sign === 1 ? name : `${name}${asSup(String(Number(power) * sign))}`)).join('·');
  if (!over.length) return side(parts, 1);
  const under = parts.filter((part) => Number(part[2]) < 0);
  return under.length ? `${side(over, 1)}/${under.length > 1 ? `(${side(under, -1)})` : side(under, -1)}` : side(over, 1);
};

/**
 * The unit vector a closing asks a signed number of ("Write the displacement
 * as a number of meters times $\\hat{\\mathbf{u}}$, and enter that number."), as
 * `{ basis, unit }`, or null (Physics 1's vector along a line, December 23, 2026).
 */
export function alongAsked(question) {
  const match = /\ba number of\s+([^$]+?)\s+times\s+\$\\hat\s*\{?\s*(?:\\(?:mathbf|boldsymbol|mathrm)\s*\{?\s*)?([A-Za-z])[\s}]*\$/.exec(lastSentence(question));
  return match && /\benter that number\b/i.test(lastSentence(question)) ? { basis: match[2], unit: leadingUnit(match[1])?.unit ?? null } : null;
}

/**
 * The unit of an acceleration told in multiples of gravity, "4.08 g"
 * (Physics 1's printed 3.41 and 3.61, December 24, 2026): never grams. A
 * number is in it where its symbol is an acceleration's (`measuredQuantities`),
 * and a closing asks it in the words "in multiples of $g$" — or "in $g$": a
 * unit is never set as a symbol, so `$g$` is gravity and not the gram.
 */
const GRAVITY_UNIT = '×g1';
const MULTIPLES_OF_G = /\bin\s+(?:multiples of\s+)?\$g\$(?![A-Za-z])/;

/** The unit an item's added "Enter … in <unit>." sentence names, canonical (`leadingUnit`), or null. */
export function closingMeasure(question) {
  const along = alongAsked(question);
  if (along) return along.unit;
  const closing = lastSentence(question);
  if (!/\benter\b/i.test(closing)) return null;
  // ("Enter the average velocity as a percent of the speed of sound …, as a
  // number, without the percent sign.": 3.29(b).)
  if (/\bwithout the percent sign\b/i.test(closing)) return '%1';
  if (MULTIPLES_OF_G.test(closing)) return GRAVITY_UNIT;
  const named = [...closing.matchAll(/\bin\s+(?:units of\s+)?/g)].map((match) => leadingUnit(closing.slice(match.index + match[0].length))).filter(Boolean);
  return named.at(-1)?.unit ?? null;
}
const lastSentence = (question) => String(question ?? '').trim().split(/(?<=[.?!][)”’"]?)\s+/).pop();

const NUMBER = String.raw`(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+|\.(?=\s+(?:\\text\{\s*)?(?:m|s|kg|N|J|W|Pa|rad|cm|km|Hz)(?![A-Za-z])))?|\.\d+`;
const QUOTIENT = new RegExp(String.raw`^([+-]?)\s*\\[dt]?frac\s*\{\s*(${NUMBER})\s*\}\s*\{\s*(${NUMBER})\s*\}(.*)$`);
// (A bare power of ten, "10^{28} atoms", is never the number 10: the source
// gates read Chapter 1's estimates as 10 until December 24, 2026.)
const MEASURE = new RegExp(String.raw`([+-]?)\s*(?:(?!10\s*\^\{)(${NUMBER})(?:\s*(?:\\times|×)\s*10\s*\^\{\s*(-?\d+)\s*\})?|10\s*\^\{\s*(-?\d+)\s*\})`);
const measureAt = new RegExp(`^${MEASURE.source}`);
/** One written number as significant-figures.mjs reads it, `printed` beside it. */
const measureNumeral = ([, sign, digits, power, bare], flip = false) => {
  const written = `${digits ? digits.replaceAll(',', '') : `10^{${bare}}`}${digits && power !== undefined ? `\\times10^{${power}}` : ''}`;
  const numeral = readNumeral(`${(sign === '-') !== flip ? '-' : ''}${written}`);
  return numeral && numeral.rest === '' ? { ...numeral, printed: `${numeral.negative ? '−' : ''}${digits ?? `10^{${bare}}`}${digits && power !== undefined ? ` × 10^{${power}}` : ''}` } : null;
};

/** `text` split where `test(text, index)` gives a separator's length, outside every bracket. */
function splitOutside(text, test) {
  const pieces = [];
  let depth = 0;
  let from = 0;
  for (let at = 0; at < text.length; at += 1) {
    if ('([{'.includes(text[at])) depth += 1;
    else if (')]}'.includes(text[at])) depth = Math.max(0, depth - 1);
    else if (depth === 0) {
      const length = test(text, at);
      if (length) { pieces.push(text.slice(from, at)); at += length - 1; from = at + 1; }
    }
  }
  pieces.push(text.slice(from));
  return pieces;
}
const matchAt = (pattern) => (text, at) => {
  pattern.lastIndex = at;
  return pattern.exec(text)?.[0].length ?? 0;
};
const PIECE_ENDS = matchAt(/;|,(?!\d{3}(?!\d))|\\Rightarrow(?![a-z])|(?<=\s)(?:and|or|so|at|to)(?=[\s,])|(?!(?<=\d)\.\s+(?:\\text\{\s*)?(?:m|s|kg|N|J|W|Pa|rad|cm|km|Hz)(?![A-Za-z]))\.(?=\s+[A-Z(\\])|\.(?=\s*(?:;|$))|(?<=[}\s])\.(?=\s+[a-z](?:_\{[^{}]*\})?\s*=)|(?<=\s)for(?=\s+(?:\\[a-z]+|[a-z])\s*=)/y);
const EQUALS = matchAt(/=|\\approx(?![a-z])/y);

/**
 * A combination of unit vectors as `{ components, unit, basis }`: each
 * coefficient a number, a unit after it, after the closing parenthesis, or
 * at the end — "( -5.0\hat{i} - 3.0\hat{j} ) \text{cm}", "( -20 \text{m} )
 * \hat{i}", "-6.4 \text{km} \hat{i} + 9.4 \text{km} \hat{j}" — or null for
 * anything else (a coefficient in letters, a basis vector written twice).
 */
export function vectorOf(side) {
  let text = bareUnits(String(side).replace(/\\(?:mathbf|boldsymbol)\s*\{([^{}]*)\}/g, '$1')).trim();
  if (!/\\hat/.test(text)) return null;
  let flip = false;
  let trailing = null;
  const whole = /^([+-]?)\s*\(/.exec(text);
  if (whole) {
    let depth = 0;
    let end = -1;
    for (let at = whole[0].length - 1; at < text.length && end === -1; at += 1) {
      if (text[at] === '(') depth += 1;
      else if (text[at] === ')' && (depth -= 1) === 0) end = at;
    }
    const inner = text.slice(whole[0].length, end);
    if (end !== -1 && /\\hat/.test(inner)) {
      const after = text.slice(end + 1).trim();
      trailing = after ? leadingUnit(after) : null;
      if (after && (!trailing || /\\hat|\d/.test(trailing.rest))) return null;
      flip = whole[1] === '-';
      text = inner.trim();
    }
  }
  const components = new Map();
  const units = new Set();
  while (text) {
    const opened = /^([+-]?)\s*(\(?)\s*/.exec(text);
    if (!opened[1] && components.size) {
      // What follows the last unit vector is the whole vector's unit.
      const last = leadingUnit(text);
      if (!last || /\\hat|\d/.test(last.rest)) return null;
      trailing = last;
      break;
    }
    text = text.slice(opened[0].length);
    const number = measureAt.exec(text);
    if (number) text = text.slice(number[0].length).trimStart();
    const unit = text.startsWith('\\hat') || text.startsWith(')') ? null : leadingUnit(text);
    if (unit) { units.add(unit.unit); text = unit.rest; }
    if (opened[2]) {
      if (!text.startsWith(')')) return null;
      text = text.slice(1).trimStart();
    }
    const basis = /^\\hat\s*\{?\s*([A-Za-z])\s*\}?\s*/.exec(text);
    if (!basis || components.has(basis[1])) return null;
    // A bare unit vector is one of it, exactly: no figures are claimed.
    const numeral = measureNumeral(number ?? [null, '', '1'], (opened[1] === '-') !== flip);
    if (!numeral) return null;
    components.set(basis[1], number ? numeral : { ...numeral, exact: true });
    text = text.slice(basis[0].length);
  }
  if (trailing) units.add(trailing.unit);
  return components.size && units.size <= 1 ? { components, unit: [...units][0] ?? null, basis: [...components.keys()], words: trailing?.rest ?? '' } : null;
}

/**
 * A combination of unit vectors whose coefficients are expressions, as the
 * angle brackets a learner types: "\text{-sin} ( 1.0 t ) \hat{i} + \cos ( 1.0
 * t ) \hat{j} + \hat{k}" → `\langle -\sin( 1.0 t ),…,1\rangle` (Chapter 4's
 * printed 31), a factor of the whole ("( 4.0 î + 3.0 ĵ + 5.0 k̂ ) t", its
 * printed 69(a)) multiplied into each — or null. `count` is the number of
 * components the key has; a `k̂` it leaves out still counts, so a key of two
 * is never held equal to a vector of three.
 */
export function bracketedVector(tex, count = 3) {
  let text = trigNames(tex).trim();
  if (!/\\hat/.test(text)) return null;
  let factor = '';
  const open = text.slice(0, Math.max(0, text.indexOf('(')));
  if (text.includes('(') && !/\\hat/.test(open)) {
    let depth = 0;
    let end = -1;
    for (let at = open.length; at < text.length && end === -1; at += 1) {
      if (text[at] === '(') depth += 1;
      else if (text[at] === ')' && (depth -= 1) === 0) end = at;
    }
    const inner = text.slice(open.length + 1, end);
    const after = text.slice(end + 1).trim();
    if (end !== -1 && /\\hat/.test(inner) && !/\\hat|[+-]/.test(after) && /^[+-]?[^+]*$/.test(open.trim())) {
      factor = `${open.trim()} ${after}`.trim();
      text = inner.trim();
    }
  }
  // A sign outside every bracket and after a unit vector opens the next term.
  const parts = splitOutside(text, (all, at) => (/[+-]/.test(all[at]) && /\\hat\s*\{?\s*[ijk]\s*\}?\s*$/.test(all.slice(0, at)) ? 1 : 0));
  const signs = [''];
  let from = 0;
  for (const part of parts.slice(0, -1)) { from += part.length; signs.push(text[from] === '-' ? '-' : ''); from += 1; }
  const found = new Map();
  for (const [index, part] of parts.entries()) {
    const match = /^(.*?)\\hat\s*\{?\s*([ijk])\s*\}?\s*$/.exec(part.trim());
    if (!match || /\\hat/.test(match[1]) || found.has(match[2])) return null;
    const own = match[1].trim();
    const size = own === '' ? '1' : own === '-' ? '-1' : own;
    found.set(match[2], factor || (signs[index] && size !== '1') ? `${signs[index]}${factor ? `${factor === '-' ? '-1' : factor} ` : ''}\\left(${size}\\right)` : `${signs[index]}${size}`);
  }
  return `\\langle ${['i', 'j', 'k'].slice(0, found.has('k') ? 3 : Math.max(2, count)).map((name) => found.get(name) ?? '0').join(',')}\\rangle`;
}
/** An expression whose sine or cosine the source set as words, "\text{-sin} ( 1.0 t )", with the function itself. */
export const trigNames = (tex) => hyphens(tex).replace(/\\text\s*\{\s*(-?)\s*(sin|cos|tan)\s*\}/g, '$1\\$2 ');

/** A symbol without its dress: `\vec{\mathbf{F}}_{\text{net}}` and `F_{net}` are one name. */
export const symbolName = (text) => hyphens(text).replace(/\\(?:vec|overrightarrow|mathbf|boldsymbol|mathrm|text|textit|mathit|left|right|bar|overline)(?![a-z])/g, '')
  .replace(/\\[,;:! ]/g, '').replace(/[\s{}*$]/g, '').replace(/\.$/, '');

const COMPASS = /\b(?:(?:north|south)(?:east|west)|north|south|east|west)\b(?:\s+(?:of|from)\s+(?:due\s+)?(?:north|south|east|west)\b)?|\bfrom\s+(?:the\s+)?(?:north|south|east|west|horizontal|vertical)\b/i;
/** The compass direction a text names ("west of north", "east", "from east"), lower case, or null. */
export const compassOf = (text) => COMPASS.exec(String(text ?? ''))?.[0].toLowerCase().replace(/\bthe\s+|\bdue\s+/g, '').replace(/\s+/g, ' ') ?? null;

/**
 * Every quantity a measured answer prints, in its order:
 *
 *   { kind: 'number', numeral, unit, direction, label, step, aside, clean }
 *   { kind: 'vector', components, unit, basis, label, … }
 *   { kind: 'point',  members, label, … }        members: { numeral, unit } or { tex }
 *   { kind: 'expression', tex, label, … }
 *
 * `label` is the symbol before the first "=" ("v_{0}"), or null. `step` is
 * true for every side of a chain of equalities but its last, unless the two
 * are one value in two units ("35.2 m/s = 126.7 km/h"). `aside` marks what a
 * parenthesis adds in words ("(equivalently, 54.2° north of west …)").
 * `clean` is false for a number read out of running prose, and `tex` is the
 * side as an expression, its units left out, for the grader. A subscript, an
 * exponent, and a number inside a fraction or a root are never quantities.
 */
const ACCELERATION_OF = /\baccelerations? of (?:about |at most )?[\d.]+\s*g\b/;
export function measuredQuantities(measured) {
  const out = [];
  const namesY = /(?<![\\A-Za-z_{])y(?:\s*[_^]\s*\{[^{}]*\})?\s*=/.test(String(measured ?? ''));
  // (Outside its math, a yes, a no, and a part's own "b." are no expression.)
  // (Nor is "145.5 m. Other root …" a part "m.": the letter after a number is
  // its unit. And measures of one unit with nothing between them, "0.9 s 0.5
  // s", the source's own lines, are two: Chapter 3's review, December 24, 2026.)
  // (A number set as words, "t = \text{0.29} \text{hr}", is the number: Chapter 4's review, December 24, 2026.)
  const said = hyphens(measured).replace(/\\text\{(\d+(?:\.\d+)?)\}/g, '$1').replace(/\$ \$(?=\s*(?:[^=+)$-][^$]*)?=)(?!\s*=)/g, '$ \u241F $').split('$').map((run, index) => (index % 2 ? run : run
    .replace(/(\d [ms])\.(?=\s|$)/g, '$1 ;').replace(/((?<![\d.])\d+(?:\.\d+)? ([A-Za-z]+)) (?=\d+(?:\.\d+)? \2(?![\w/^·]))/g, '$1 ; ')
    .replace(/(^|[\s;,])(?:[a-z]\.|\([a-z]\))(?=[\s,]|$)/g, '$1 ; ').replace(/\b(?:yes|no)\b/gi, ' '))).join(' ');
  // (Two runs of math side by side, each an equation, are two equations.)
  let text = ` ${said.replace(/\u241F/g, ' ; ').replace(/×/g, ' \\times ').replace(/(?<=\d)\s*°/g, ' ° ').replace(/\s+/g, ' ')
    // (An exponent set in pieces, "10^{- 8}", "10^{1 0}", is one number.)
    .replace(/(10\s*\^\{)([-\d ]+)(\})/g, (match, open, power, close) => `${open}${power.replace(/ /g, '')}${close}`)} `;
  // ("0.171 m/s² in the direction of F⃗_tot", 6.2's printed 51(c), is the
  // number: the vector it points along is no part of an expression.)
  text = text.replace(/(?<=[\d}] )in the (?:same )?direction of (?:\\vec\s*\{[^{}]*\}|\\overrightarrow\s*\{[^{}]*\})(?:\s*_\s*\{[^{}]*\})?(?=\s*(?:[.;,]|$))/g, '');
  const asides = [];
  text = text.replace(/\((?=\s*[A-Za-z]{3,})([^()]*(?:\([^()]*\)[^()]*)*)\)/g, (match, inner) => { asides.push(inner); return ' '; });
  // The symbol a heading ends with, the prose before it dropped ("the
  // velocity is v", "Pressure at h"); null where it is only words.
  const symbolOf = (heading) => symbolName(heading.split(':').pop().replace(/^.*(?<![\\A-Za-z_{])[A-Za-z]{2,}(?![A-Za-z}])/, '').replace(/^[\s.,]+/, '')) || null;
  const read = (source, aside) => {
    for (const piece of splitOutside(source, PIECE_ENDS)) {
      if (!piece.trim()) continue;
      const sides = splitOutside(piece, EQUALS).map((side) => side.trim()).filter(Boolean);
      const isValue = (side) => measureAt.test(side) || /^[+-]?\s*\(?\s*[+-]?\s*(?:[\d.]|\\hat\{\s*[ijk]\s*\})/.test(side);
      // Equations run together with nothing between them — "v_{y} = 2.9
      // \text{m/s} y = 3.3 \text{m}" — part where a number has its unit (or
      // is zero) and a symbol follows it before the next "=".
      const equations = [{ label: sides.length > 1 && !isValue(sides[0]) ? symbolOf(sides.shift()) : null, sides: [] }];
      sides.forEach((side, index) => {
        const opening = index < sides.length - 1 ? measureAt.exec(side) : null;
        // ("v = 0 y = 2.50 m": after a zero a bare letter is the next equation's symbol, never a unit.)
        const symbolNext = opening && /^[+-]?\s*0$/.test(opening[0].trim()) && /^[a-z]$/.test(side.slice(opening[0].length).trim());
        const unit = opening && !symbolNext ? leadingUnit(side.slice(opening[0].length)) : null;
        const next = unit ? unit.rest : opening && /^[+-]?\s*0$/.test(opening[0].trim()) ? side.slice(opening[0].length).trim() : '';
        if (/^(?:\||\\(?!frac|sqrt)|[A-Za-z](?![A-Za-z]))[^+=/]*$/.test(next)) {
          const at = side.lastIndexOf(next.slice(0, 1) === '|' ? next : next.split(' ')[0]);
          equations.at(-1).sides.push(at > 0 ? side.slice(0, at).trim() : side);
          equations.push({ label: symbolOf(next), sides: [] });
        } else if (unit && /^[A-Za-z]{2,}\s/.test(next) && symbolOf(next)) {
          // …and where words follow it and a symbol ends them: "Substituting
          // t = 2.0 s into this equation gives v(2.0 s) = … = 9.0 m/s" is two
          // equations, and the 9.0 is v(2.0 s)'s (Example 3.3; December 24,
          // 2026: read as one chain, its only quantity was the 2.0 s).
          const at = side.indexOf(next.split(' ')[0], opening[0].length);
          equations.at(-1).sides.push(at > 0 ? side.slice(0, at).trim() : side);
          equations.push({ label: symbolOf(next), sides: [] });
        } else equations.at(-1).sides.push(side);
      });
      for (const { label, sides: own } of equations) {
        const values = own.flatMap((side) => sideQuantities(side));
        values.forEach((value, index) => {
          const twoUnits = values.length === 2 && value.kind === 'number' && values[1].kind === 'number' && value.unit && values[1].unit && value.unit !== values[1].unit;
          // ("an acceleration of 10g": the g is gravity's, never a gram, 9.2's Check Your Understanding 9.1.)
          const inG = value.kind === 'number' && value.unit === 'g1' && (symbolKind(value.label ?? label) === 'L1 T-2' || (!value.clean && ACCELERATION_OF.test(value.tex ?? '')));
          // ("y′ = −6y", the Moon's fall told in the Earth's: a multiple of the y the answer has named, never six years.)
          if (value.kind === 'number' && value.unit === 'y1' && namesY && value.tex) {
            out.push({ kind: 'expression', tex: value.tex, label: value.label ?? label, step: own.length > 1 && index < values.length - 1, aside, clean: true });
            return;
          }
          out.push({ ...value, ...(inG ? { unit: GRAVITY_UNIT } : {}), label: value.label ?? label, step: Boolean(value.step) || (own.length > 1 && index < values.length - 1 && !twoUnits), aside });
        });
      }
    }
  };
  read(text, false);
  for (const inner of asides) read(inner, true);
  return out;
}

/**
 * The values a Physics answer leaves exact — "5 π m", "2 √5 m" — each as
 * `exactCoordinate` reads it, `{ numeral, unit }`; a bare multiple of π with no
 * unit is an angle. A side that is anything more is not among them.
 */
export const exactValues = (measured) => hyphens(measured).replace(/\$/g, ' ').split(/=|\\approx(?![a-z])|[;,](?!\d{3})/)
  .map((side) => exactCoordinate(side.trim())).filter(Boolean);

/** One side's quantities, each with the side's own TeX, its units left out, for the grader (`tex`). */
const sideQuantities = (side) => sideValues(side).map((value) => ({ tex: unitless(side), ...value }));

/**
 * A coordinate printed as a radical or a multiple of π, as `{ numeral, unit }`
 * — "2 \\sqrt{5} \\text{m}" is 4.4721… m, "1.647 \\pi" is 5.1742… rad — or
 * null. `numeral.exact` says that no figures are claimed: the value is written
 * to fifteen digits, `printed` as the source writes it.
 */
export function exactCoordinate(member) {
  const text = String(member).trim();
  const radical = /^([+-]?)\s*(\d+(?:\.\d+)?)?\s*\\sqrt\s*\{\s*(\d+(?:\.\d+)?)\s*\}\s*(.*)$/.exec(text);
  const turn = radical ? null : /^([+-]?)\s*(\d+(?:\.\d+)?)?\s*(?:\\pi(?![a-z])|π)\s*(.*)$/.exec(text);
  const [, sign, factor, ...tail] = radical ?? turn ?? [];
  if (sign === undefined) return null;
  const after = tail.at(-1);
  const unit = after ? leadingUnit(after) : null;
  if (after && (!unit || unit.rest)) return null;
  const numeral = numeralFromNumber((sign === '-' ? -1 : 1) * Number(factor ?? 1) * (radical ? Math.sqrt(Number(tail[0])) : Math.PI));
  return numeral && { numeral: { ...numeral, exact: true, printed: `${sign === '-' ? '−' : ''}${factor ?? ''}${radical ? `√${tail[0]}` : 'π'}` }, unit: unit?.unit ?? (turn ? 'rad1' : null) };
}

/**
 * A side that is one quotient of two written numbers and its unit — "2/3
 * m/s²" (Physics 1's Check Your Understanding 3.6), "−0.1/2400.0 km/s²" (its
 * Chapter 3 review's printed 91(a)) — as a number whose value is exact
 * (`exact`: no figures are claimed; `quotient`: `askedMeasures` may turn it
 * into the unit a closing asks), or null. Read as an expression, a decimal
 * key was compared with nothing, or with a number of the working.
 */
function printedQuotient(side) {
  const match = QUOTIENT.exec(side);
  if (!match || !Number(match[3].replaceAll(',', ''))) return null;
  const [over, under] = [match[2], match[3]].map((part) => Number(part.replaceAll(',', '')));
  const unit = match[4].trim() ? leadingUnit(match[4]) : null;
  if (match[4].trim() && (!unit || unit.rest)) return null;
  const numeral = numeralFromNumber((match[1] === '-' ? -1 : 1) * (over / under));
  return numeral && { kind: 'number', numeral: { ...numeral, exact: true, printed: `${match[1] === '-' ? '−' : ''}${match[2]}/${match[3]}` }, unit: unit?.unit ?? null, direction: null, clean: true, quotient: true };
}

/** A printed quotient (`printedQuotient`) in another unit of its kind, or [] where the two are not of one kind. */
function turnedInto(entry, unit) {
  if (!entry.quotient || !entry.unit || kindOf(entry.unit) === null || kindOf(entry.unit) !== kindOf(unit)) return [];
  const value = magnitudeOf(entry) / magnitudeOf({ numeral: readNumeral('1'), unit });
  const numeral = Number.isFinite(value) ? numeralFromNumber(value) : null;
  return numeral ? [{ ...entry, unit, numeral: { ...numeral, exact: true, printed: `${entry.numeral.printed} ${unitPrint(entry.unit)} (${String(Number(value.toPrecision(4))).replace('-', '−')})` }, turned: entry.numeral.printed }] : [];
}

/** A condition printed after a value, "t \\le 5.0 \\text{s}" or "5.0 \\text{s} \\le t \\le 11.0 \\text{s}", as the numbers it names. */
const WHEN_UNIT = String.raw`\s*(?:\\text\{[^{}]*\}\s*)?`;
const WHEN = new RegExp(String.raw`^(.*?\S)\s+((?:(?:${NUMBER})${WHEN_UNIT}(?:\\le(?![a-z])|<)\s*)?[a-z]\s*(?:\\[lg]e(?![a-z])|[<>])\s*(?:${NUMBER})${WHEN_UNIT})$`);

/**
 * One case of a function given piece by piece — "a(t) = 1.5 m/s² 5.0 s ≤ t ≤
 * 11.0 s" (Physics 1's printed 3.81(a)) — as its value, with the numbers of
 * its condition (`when`), or null. `askedMeasures` tells the cases apart by
 * the interval a closing names; read as an expression, each was compared with
 * nothing.
 */
function pieceOfFunction(side) {
  const match = WHEN.exec(side);
  if (!match) return null;
  const [value, ...more] = sideValues(match[1]);
  return !more.length && value?.kind === 'number' && value.clean ? { ...value, when: [...match[2].replace(/\\text\{[^{}]*\}/g, ' ').matchAll(/\d+(?:\.\d+)?/g)].map(([digits]) => Number(digits)) } : null;
}

/** A time printed in two units or three, "7 min 42 s" (4.5's printed 73(b)), as one number of the smallest, or null. */
const CLOCK_SIZE = { h: 3600, min: 60, s: 1 };
function clockTime(side) {
  const words = side.replace(/\\text\s*\{([^{}]*)\}/g, ' $1 ').replace(/\s+/g, ' ').trim();
  const match = /^(?:(\d+) (?:h|hr) )?(?:(\d+) min)?(?: ?(\d+(?:\.\d+)?) s)?$/.exec(words);
  const parts = match ? [['h', match[1]], ['min', match[2]], ['s', match[3]]].filter(([, digits]) => digits !== undefined) : [];
  if (parts.length < 2) return null;
  const last = parts.at(-1)[0];
  const numeral = numeralFromNumber(parts.reduce((sum, [name, digits]) => sum + Number(digits) * CLOCK_SIZE[name], 0) / CLOCK_SIZE[last]);
  return numeral && { kind: 'number', numeral: { ...numeral, printed: words.slice(0, words.lastIndexOf(' ')) }, unit: `${last}1`, direction: null, clean: true };
}

function sideValues(side) {
  const piece = pieceOfFunction(side);
  if (piece) return [piece];
  const vector = vectorOf(side);
  if (vector) return [{ kind: 'vector', ...vector, clean: true }];
  if (/\\hat|\\vec/.test(side)) return [{ kind: 'expression', clean: true }];
  // A point, its name before it: "P_{1} ( 2.165 \text{m} , 1.250 \text{m} )".
  const point = /^([A-Z](?:_\{[^{}]*\})?)?\s*\((.*,.*)\)$/.exec(side);
  if (point) {
    const members = splitOutside(point[2], matchAt(/,(?!\d{3}(?!\d))/y)).map((member) => {
      const [only, ...more] = sideQuantities(member.trim());
      return only && !more.length && only.kind === 'number' && only.clean ? { numeral: only.numeral, unit: only.unit } : exactCoordinate(member) ?? { tex: unitless(member) };
    });
    return [{ kind: 'point', members, tex: `(${splitOutside(point[2], matchAt(/,(?!\d{3}(?!\d))/y)).map(unitless).join(',')})`, ...(point[1] ? { label: symbolName(point[1]) } : {}), clean: true }];
  }
  const quotient = printedQuotient(side);
  if (quotient) return [quotient];
  const clock = clockTime(side);
  if (clock) return [clock];
  const opening = measureAt.exec(side);
  if (opening) {
    const after = side.slice(opening[0].length);
    const numeral = measureNumeral(opening);
    const unit = leadingUnit(after);
    // ("a_C = 0.26% g": a percent of g is asked and keyed as the percent, 4's printed 83.)
    const rest = unit ? (unit.unit === '%1' && unit.rest === 'g' ? '' : unit.rest) : after.trim();
    if (numeral && !rest) return [{ kind: 'number', numeral, unit: unit?.unit ?? null, direction: null, clean: true }];
    const direction = compassOf(rest);
    // Nothing after it but where it points.
    if (numeral && /^(?:measured|from|above|below|with|counterclockwise|clockwise|relative|in the direction)\b/.test(rest) && !/[\d=]/.test(rest)) return [{ kind: 'number', numeral, unit: unit?.unit ?? null, direction, clean: true }];
    if (numeral && direction && rest.split(' ').length <= 5 && !/[\d\\=]/.test(rest)) return [{ kind: 'number', numeral, unit: unit?.unit ?? null, direction, clean: true }];
  }
  // Words: the numbers they print, each with its unit.
  const prose = side.replace(/\\text\s*\{([^{}]*)\}/g, ' $1 ');
  if (/(?<![\\A-Za-z])[A-Za-z]{3,}/.test(prose.replace(/\\[A-Za-z]+/g, ' '))) {
    // ("tension 778 N" and "980 N directed upward" name the number; "1.12 s times 2 equals 2.24 s" is a sentence that uses it.)
    const sentence = SENTENCE_WORDS.test(prose);
    // ("0.714 s times 2 gives 1.43 s": what a sentence works out is its last number.)
    const works = /\b(?:times|equals?|gives?)\b/i.test(prose);
    return looseNumbers(side).map((entry, index, all) => (sentence ? { ...entry, sentence, ...(works && index < all.length - 1 ? { step: true } : {}) } : entry));
  }
  return [{ kind: 'expression', clean: true }];
}

/** A word that makes a sentence of the words around a number, where "tension 778 N" is only its name. */
const SENTENCE_WORDS = /\b(?:is|are|was|were|be|has|have|had|equals?|gives?|takes?|times|because|since|would|will|should|than|using|if|so|then|we|it|this|that|these|therefore|find|need|corresponds?|satisf\w+|assum\w+|consider\w*|makes?|becomes?|yields?)\b/i;

/** The numbers printed in running words, never one inside braces (a subscript, an exponent, a fraction, a root). */
function looseNumbers(side) {
  const found = [];
  let depth = 0;
  for (let at = 0; at < side.length; at += 1) {
    if (side[at] === '{') depth += 1;
    else if (side[at] === '}') depth = Math.max(0, depth - 1);
    else if (depth === 0 && /[\d.+-]/.test(side[at]) && !/[\w.^_]/.test(side[at - 1] ?? ' ')) {
      const number = measureAt.exec(side.slice(at));
      if (!number) continue;
      const after = side.slice(at + number[0].length);
      const unit = leadingUnit(after);
      const rest = (unit ? unit.rest : after).trim();
      const numeral = measureNumeral(number);
      // A coefficient ("2\pi", "3x") is no number the answer states.
      if (numeral && !(/^(?:\\(?!text)|[a-z](?![A-Za-z]))/.test(rest) && !/^a\b/.test(rest))) {
        found.push({ kind: 'number', numeral, unit: unit?.unit ?? null, direction: compassOf(rest.split(/[,;]/)[0].split(' ').slice(0, 4).join(' ')), clean: false });
      }
      at += number[0].length - 1;
    }
  }
  return found;
}

/** An expression without the units set in it: a learner types none. (`\text{Mg}` with no number before it is a weight, "F = Mg tan θ", never megagrams.) */
export const unitless = (tex) => String(tex).replace(/\\frac\{\s*\\text\{[^{}]*\}\s*\}\{\s*\\text\{[^{}]*\}(?:\s*\^\{[^{}]*\})?\s*\}/g, ' ')
  .replace(/(?<![_^]\s*\{\s*)(?<![_^])\\text\{[^{}]*\}(?:\s*\^\{[^{}]*\})?(?:\s*(?:\/|\\cdot)?\s*\\text\{[^{}]*\}(?:\s*\^\{[^{}]*\})?)*/g, (run, at, whole) => (leadingUnit(run)?.rest === '' && !(/^\\text\{Mg\}$/.test(run) && !/[\d})]\s*$/.test(String(whole).slice(0, at))) ? ' ' : run))
  .replace(/\s+/g, ' ').trim();

/** The multiple a closing asks for ("Enter how many times higher") of an answer that is a number times a symbol ("−6 y"): its size as a numeral, or null. */
export function timesAsked(entry, closing) {
  if (entry.kind !== 'expression' || !/\bhow many times\b/i.test(String(closing ?? ''))) return null;
  const match = new RegExp(String.raw`^[+-]?\s*(${NUMBER})\s*(?:\\[a-z]+|[A-Za-z])(?:_\{[^{}]*\})?$`).exec(String(entry.tex ?? '').trim());
  return match ? readNumeral(match[1]) : null;
}

const TIMES_WORD = { twice: '2', double: '2', thrice: '3', triple: '3', half: '0.5', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9', ten: '10' };
const RATIO_IN_LETTERS = new RegExp(String.raw`([A-Za-z](?:_\{[^{}]*\})?)\s*\(\s*([A-Za-z][A-Za-z ]*?)\s*\)\s*=\s*(${NUMBER})\s*(?:\\times|\\cdot|×)?\s*\1\s*\(\s*([A-Za-z][A-Za-z ]*?)\s*\)`);
const RATIO_IN_WORDS = new RegExp(String.raw`(?:^|[,;.]\s+)(?:(?:so|and|thus|therefore)\s+)?(?:the\s+)?([A-Za-z][A-Za-z -]*?)\s+has\s+(twice|double|triple|thrice|half|(?:two|three|four|five|six|seven|eight|nine|ten|\d+(?:\.\d+)?)\s+times)\s+the\s+([A-Za-z][A-Za-z ]*?)\s+of\s+(?:the\s+)?([A-Za-z][A-Za-z -]*?)\s*(?=[.;,]|$|\s(?:because|since)\b)`, 'i');
/**
 * The ratio a Physics answer states of two things under a closing that asks
 * "the ratio of … to …" (the `comparison` row): `{ label, numeral }` for
 * "W(bullet) = 20 × W(crate)" (7.3's printed 57) and "the first particle has
 * twice the kinetic energy of the second particle" (7.2's Conceptual Question
 * 9; its reason may follow, "… of the first because kinetic energy is …", 7.3's
 * Conceptual Question 13), `{ reversed: true }` where the closing asks it the other way round, or
 * null. Which way is read from the words that tell the two things apart. A bare
 * "2:5" is read in the order of the stem's own question (`stem`), its value
 * exact.
 */
const BARE_RATIO = new RegExp(String.raw`^\s*(${NUMBER})\s*(?::|∶|\\colon(?![a-z]))\s*(${NUMBER})\s*\.?\s*$`);
const RATIO_OF = /\bratio of (?:the )?(.+?) to (?:the |that of )?(.+?)\s*(?:\?|\.(?=\s|$)|\bas a (?:single )?(?:number|decimal|fraction)\b|$)/i;
export function ratioStated(measured, closing, stem = '') {
  if (!/\bEnter the ratio of\b/i.test(String(closing ?? ''))) return null;
  const text = hyphens(measured).replace(/\$/g, ' ').replace(/\s+/g, ' ');
  // "2:5" (9.3's printed 39) is its first number over its second, in the order
  // the stem's own question names the two things ("the ratio of the speed of
  // the puffer fish forward to the speed of the expelled water backwards").
  const bare = BARE_RATIO.exec(text);
  if (bare) {
    const [over, under] = [bare[1], bare[2]].map((part) => Number(part.replace(/,/g, '')));
    const theirs = RATIO_OF.exec(String(stem ?? ''));
    const ours = RATIO_OF.exec(String(closing));
    if (!theirs || !ours || !over || !under) return null;
    const words = (name) => plain(name).split(' ').filter(Boolean);
    const shares = (own, rival, name) => { const mine = words(own).filter((word) => !words(rival).includes(word)); return mine.filter((word) => words(name).includes(word)).length; };
    const straight = shares(theirs[1], theirs[2], ours[1]) + shares(theirs[2], theirs[1], ours[2]);
    const turned = shares(theirs[1], theirs[2], ours[2]) + shares(theirs[2], theirs[1], ours[1]);
    if (straight === turned) return null;
    if (turned > straight) return { reversed: true };
    const value = numeralFromNumber(over / under);
    return value && { label: null, numeral: { ...value, exact: true, printed: `${bare[1].trim()}:${bare[2].trim()}` } };
  }
  const letters = RATIO_IN_LETTERS.exec(text);
  const said = letters ? null : RATIO_IN_WORDS.exec(text);
  if (!letters && !said) return null;
  const [one, times, other] = letters ? [letters[2], letters[3], letters[4]] : [said[1], said[2], said[4]];
  const asked = padded(plain(closing));
  if (said && !asked.includes(padded(plain(said[3])))) return null;
  const at = (name, rival) => {
    const own = plain(name).split(' ').filter((word) => !plain(rival).split(' ').includes(word));
    return own.length && own.every((word) => asked.includes(padded(word))) ? asked.indexOf(padded(own[0])) : -1;
  };
  const [first, second] = [at(one, other), at(other, one)];
  if (first === -1 || second === -1) return null;
  if (first > second) return { reversed: true };
  const digits = TIMES_WORD[times.toLowerCase().split(' ')[0]] ?? times.split(' ')[0];
  return { label: letters ? symbolName(letters[1]) : null, numeral: { ...readNumeral(digits), printed: digits } };
}

const THING_STOPS = new Set(['the', 'of', 'that', 'those', 'and', 'a', 'an', 'each', 'is', 'are']);
const oneOfMany = (word) => word.replace(/ies$/, 'y').replace(/(?<=[a-z]{2})(?<!s)s$/, '');
/** A Physics answer that gives a value to each of several named things, as `[{ name, value }]`, or null (`replyOfThing`). */
export function repliesOfThings(measured) {
  const text = String(measured ?? '');
  const masked = text.replace(/\$[^$]*\$/g, (run) => '\u0001'.repeat(run.length));
  const heads = [...masked.matchAll(/(?:^\s*|\s*[,;]\s*(?:and\s+)?|\s+and\s+)([A-Za-z][A-Za-z -]*?(?:\s\d)?)\s*(?::|\s(?:is|are|was|were)(?=\s))/g)]
    .filter((head) => head[1].split(' ').length <= 9);
  if (heads.length < 2 || heads[0].index !== 0) return null;
  const parts = heads.map((head, at) => ({
    name: at && /^(?:that|those) of\b/i.test(head[1]) ? `${heads[at - 1][1].split(/ of /)[0]} ${head[1]}` : head[1],
    value: text.slice(head.index + head[0].length, heads[at + 1]?.index ?? text.length).trim(),
  }));
  return parts.every(({ value }) => /[\d$]/.test(value)) ? parts : null;
}

/** Those of them that are a vector in unit vectors ("ball 2: (2.2 m/s) î + (2.4 m/s) ĵ"), as `[{ name, value, vector }]`: owed one item each, which `owedMeasures` does not read. */
export const vectorsOfThings = (measured) => (repliesOfThings(measured) ?? []).map((part) => ({ ...part, vector: vectorOf(part.value.replace(/^\$|\$$/g, '').trim()) })).filter(({ vector }) => vector);

/**
 * The part of a Physics answer that is about the one thing a closing names,
 * where the answer gives a value to each of several — "the speed of the leading
 * bumper car is 6.00 m/s and that of the trailing bumper car is 5.60 m/s"
 * (9.4's printed 47), "ball 1: −(1.4 m/s) î − …, ball 2: …" (the Chapter 9
 * review's 106 and 108), "final velocity of cue ball is …, final velocities of
 * the other two balls are …" (104) — or null. The words no other heading has
 * tell one from another; the closing prints all of one heading's and none of
 * any other's. Read as one run, each number was confirmed under either
 * closing, and a labelled vector was compared with nothing.
 */
export function replyOfThing(measured, closing) {
  const parts = repliesOfThings(measured);
  if (!parts) return null;
  const words = (name) => plain(name).split(' ').filter((word) => word && !THING_STOPS.has(word)).map(oneOfMany);
  const own = parts.map(({ name }, at) => words(name).filter((word) => !parts.some((other, index) => index !== at && words(other.name).includes(word))));
  const asked = new Set(words(closing));
  const named = parts.filter((part, at) => own[at].length > 0 && own[at].every((word) => asked.has(word)) && own.every((theirs, index) => index === at || !theirs.some((word) => asked.has(word))));
  return named.length === 1 ? named[0].value : null;
}

/**
 * An expression given piece by piece, "{ h/2 − ¼gt², t < T; h − …, t ≥ T" (9.6's
 * printed 65), as `[{ tex, when }]`, or null.
 */
export function piecesOfExpression(tex) {
  const inner = /^\s*(?:\\left\s*)?\\?\{\s*(.*?)\s*\\?\}?\s*$/.exec(String(tex ?? ''))?.[1];
  const pieces = inner ? splitOutside(inner, matchAt(/;/y)).map((piece) => /^(.*\S)\s*,\s*([^,]*(?:[<>]|\\[lg]eq?(?![a-z]))[^,]*)$/.exec(piece.trim())) : [];
  return pieces.length > 1 && pieces.every(Boolean) ? pieces.map(([, own, when]) => ({ tex: own, when: when.trim() })) : null;
}
/** The one of such pieces whose condition the closing prints ("for $0 \\le t < T$" asks that of "t < T"), or null. */
export function pieceAsked(pieces, closing) {
  const bare = (text) => String(text).replace(/≤/g, '\\le').replace(/≥/g, '\\ge').replace(/\\([lg])eq(?![a-z])/g, '\\$1e').replace(/[\s{}]/g, '');
  const said = [...String(closing ?? '').matchAll(/\$([^$]+)\$/g)].map((match) => bare(match[1]));
  const named = pieces.filter(({ when }) => said.some((math) => math === bare(when) || math.endsWith(bare(when)) || math.startsWith(bare(when))));
  return named.length === 1 ? named[0] : null;
}

/**
 * The values an answer states as the two sides of one difference — "( 4.63 J ) −
 * ( −2.38 J ) = 7.00 J" (8.1's Check Your Understanding 8.1, which asks "What
 * are the potential energies … at x = 1 m and x = 2 m …? Verify that the
 * difference … is still 7 J.") — as `{ values, total }`, each a measured
 * quantity, or null. Only where the stem asks for more than one value: the
 * whole answer read as its last number, 7.00 J, refused both. `values` stand as
 * the stem lists them, the earlier first: a difference is the later less the
 * earlier. `places` are the "x = 1 m" the stem lists, one per value, or [].
 */
export function differenceStated(measured, stem) {
  return /\bwhat are\b/i.test(String(stem ?? '')) ? differenceSides(measured) : null;
}
/** The two sides and the result of "(a) − (b) = c", and nothing else, whatever asks it (`differenceStated`), or null. */
export function differenceSides(measured) {
  const text = hyphens(measured).replace(/\$|\\[ ,;](?=\s*\\text)/g, ' ').replace(/\s+/g, ' ').trim();
  const match = /^\(([^()]*)\)\s*-\s*\(([^()]*)\)\s*=([^=()]*)$/.exec(text);
  if (!match) return null;
  const [later, earlier, total] = match.slice(1).map((side) => { const read = measuredQuantities(side); return read.length === 1 && read[0].kind === 'number' ? read[0] : null; });
  return later && earlier && total ? { values: [earlier, later].map((value) => ({ ...value, ofDifference: true })), total } : null;
}
/** The places a question lists, "$x$ = 1 m and $x$ = 2 m", in order, once each. */
export const placesNamed = (text) => [...new Set([...String(text ?? '').matchAll(/\$([a-z])(?:\$\s*=\s*|\s*=\s*)([−–-]?\d+(?:\.\d+)?)/g)].map((match) => `${match[1]} = ${Number(hyphens(match[2]))}`))];

/**
 * The end of a range an answer states — "motion confined to −1.055 m ≤ x ≤
 * 1.055 m" (8.4's Check Your Understanding 8.10(a)) — that a closing asks as
 * "the greatest distance from the origin", as a measured quantity, or null.
 */
export function rangeEndAsked(measured, closing) {
  if (!/\b(?:greatest|largest|farthest|maximum) distance from the origin\b/i.test(String(closing ?? ''))) return null;
  const text = hyphens(measured).replace(/\$/g, ' ');
  const match = new RegExp(String.raw`(${MEASURE_SIDE})\\le(?![a-z])\s*[a-z]\s*\\le(?![a-z])\s*(${MEASURE_SIDE})`).exec(text);
  if (!match) return null;
  const ends = [match[1], match[2]].map((side) => measuredQuantities(side)[0]).filter((entry) => entry?.kind === 'number');
  if (ends.length !== 2) return null;
  const far = ends.reduce((one, other) => (Math.abs(valueOf(other.numeral)) >= Math.abs(valueOf(one.numeral)) ? other : one));
  return { ...far, numeral: { ...far.numeral, negative: false } };
}
const MEASURE_SIDE = String.raw`[+-]?\s*\d+(?:\.\d+)?\s*(?:\\text\{[^{}]*\}\s*)?`;

/**
 * The multiple an answer states in words under a closing that asks one of the
 * same thing — "Four times the original height would double the impact speed."
 * under "Enter the new height as a multiple of the original height." (8.3's
 * Conceptual Question 17) — as a numeral, or null. Read as number words, the
 * answer held 4 and 2 both.
 */
export function multipleStated(answer, closing) {
  const thing = /\bas a multiple of (the [a-z][a-z ]*?)[.,]?\s*$/i.exec(String(closing ?? '').trim())?.[1];
  if (!thing) return null;
  const said = [...String(answer ?? '').matchAll(new RegExp(String.raw`\b(?:(twice|double|triple|thrice|half)|(two|three|four|five|six|seven|eight|nine|ten|\d+(?:\.\d+)?)\s+times)\s+${thing}\b`, 'gi'))];
  if (said.length !== 1) return null;
  const word = (said[0][1] ?? said[0][2]).toLowerCase();
  const digits = TIMES_WORD[word] ?? word;
  return { ...readNumeral(digits), printed: digits };
}

/** Whether an answer says in words that there is none of what a closing asks: "so no work is done" under "Enter the work in joules." (7.1's Conceptual Question 5). */
export function saysNone(answer, closing) {
  // (An answer that opens "Zero, since the total energy of the system is zero …", 8.5's printed 65(a), says so of whatever is asked.)
  if (/^\s*zero\b(?=\s*(?:[.,;:]|$|since\b|because\b))/i.test(String(answer ?? ''))) return true;
  const noun = /\bEnter the (?:[a-z]+ ){0,3}?([a-z]+)(?= (?:in|done|on|by)\b|[.,])/i.exec(String(closing ?? ''))?.[1];
  return Boolean(noun) && new RegExp(String.raw`\bno (?:net |total )?${noun}\b|\b${noun} (?:[a-z]+ ){0,3}?is zero\b`, 'i').test(String(answer ?? ''));
}

/** A text's displayed equations with their alignment taken out: "a &= b \\\\[6pt] c &= d" is two statements, and a line that opens with "=" goes on with the one above it. */
export const alignmentsApart = (text) => String(text ?? '').replace(/\\(?:begin|end)\s*\{aligned\}/g, ' ').replace(/&/g, ' ')
  .replace(/\\\\(?:\s*\[[^\]]*\])?/g, ' ; ').replace(/;\s*(?==)/g, ' ');
/** The equations a text sets as math, one by one, as `symbolName` writes them (a prime is a prime, raised or not). */
export const equationsSet = (text) => [...alignmentsApart(text).matchAll(/\$\$?([^$]+)\$\$?/g)]
  .flatMap((match) => splitOutside(match[1], matchAt(/;|,(?!\d{3}(?!\d))|\\Rightarrow(?![a-z])/y)))
  .filter((piece) => /=/.test(piece))
  .map((piece) => symbolName(piece).replace(/\\prime|′/g, "'").replace(/\^'/g, "'").replace(/[.;,]+$/, ''));

/** The drawings a unit's answer adds: not, in Physics, the stem's own figure printed again beside it (4.3's printed 35(b)). */
export const answerDrawings = (unit) => (unit.measured === undefined ? unit.answerMedia ?? []
  : (unit.answerMedia ?? []).filter((file) => ![...(unit.media ?? []), ...(unit.stemMedia ?? [])].includes(file)));

/**
 * What a Physics answer says of the minimum or of the maximum, where it says
 * both — "minimum at apex of trajectory and maximum at launch and impact"
 * (4.3's printed 7(b), one multiple choice each) — told by the one the
 * closing asks, or null.
 */
export function extremeClause(unit, closing, item = {}) {
  if (unit.measured === undefined) return null;
  const asked = ['minimum', 'maximum'].filter((word) => new RegExp(`\\b${word}\\b`, 'i').test(closing));
  const pieces = String(unit.answer).split(/[;,]?\s*(?:\band\s+)?(?=\b(?:minimum|maximum)\b)/i).filter(Boolean);
  if (asked.length !== 1 || pieces.length !== 2 || !pieces.every((piece) => /^(?:minimum|maximum)\s+\S/i.test(piece))) return null;
  const own = pieces.filter((piece) => piece.toLowerCase().startsWith(asked[0]));
  if (own.length !== 1) return null;
  // (Said as the one option that holds its every word: "at launch and impact" is "at launch and at impact".)
  const words = (text) => plain(text).split(' ').filter((word) => !/^(?:at|of|the|and|a|an|in|on)$/.test(word));
  const said = words(own[0].replace(/^\S+\s+/, ''));
  const options = (item.options ?? []).filter((option) => said.every((word) => words(option).includes(word)));
  return options.length === 1 ? options[0] : own[0].replace(/^\S+\s+/, '').replace(/[\s.]+$/, '');
}

/**
 * The unit a Physics answer gives each letter of a formula, by letter —
 * "A = m/s², B = m/s^{5/2}" (Physics 1's printed 3.79(a)) — each as
 * `symbolName` writes it. A letter with a number is a quantity, and none of them.
 */
export function letterUnits(measured) {
  const found = [...hyphens(measured).matchAll(/(?<![A-Za-z\\_{])([A-Za-z](?:_\{[^{}]*\})?)\s*=\s*(\\text\{[^{}]*\}(?:\s*\^\{[^{}]*\})?)(?=\s*(?:$|[$;,.]|[A-Za-z](?:_\{[^{}]*\})?\s*=))/g)];
  return new Map(found.filter(([, , unit]) => leadingUnit(unit)).map(([, letter, unit]) => [symbolName(letter), symbolName(unit)]));
}

/** The letter whose unit an item's closing asks ("What is the unit of $A$?"), or null. */
export function unitOfAsked(closing) {
  const match = /\bunits? of \$([^$]+)\$\s*\??\s*$/i.exec(String(closing ?? ''));
  return match ? symbolName(match[1]) : null;
}

/** The component an item's closing asks: `x`, `y`, `z`, or null ("the $x$-component", "the horizontal component", "the vertical position"). */
export function componentAsked(closing) {
  const text = String(closing ?? '').replace(/\$/g, '');
  const named = /\b([xyz])\s*-?\s*(?:scalar\s+)?(?:component|coordinate)\b/.exec(text)?.[1];
  if (named) return named;
  if (/\bhorizontal (?:component|coordinate|position)\b/i.test(text)) return 'x';
  return /\bvertical (?:component|coordinate|position)\b/i.test(text) ? 'y' : null;
}

/** The polar coordinate an item's closing asks, by its place in the pair: 0 radial, 1 angle, or null. */
export function polarAsked(closing) {
  const text = String(closing ?? '');
  if (/\bradial coordinate\b/i.test(text)) return 0;
  return /\b(?:angle|angular) coordinate\b/i.test(text) ? 1 : null;
}

/** Whether a question's math names a symbol (`symbolName`) as a whole symbol, never as part of another. */
export function namesSymbol(question, label) {
  if (!label) return false;
  const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const whole = new RegExp(`(?<![A-Za-z\\\\_])${escaped}(?![A-Za-z0-9_])`);
  return [...String(question ?? '').matchAll(/\$([^$]+)\$|\*([^*]+)\*/g)].some((match) => whole.test(symbolName(match[1] ?? match[2])));
}

const AXES = ['i', 'j', 'k'];
/** A vector's component on an axis (0 for x) as a numeral; an absent one is zero. */
export const vectorComponent = (vector, axis) => vector.components.get(AXES[axis]) ?? null;

/**
 * An unlettered stem of several questions answered by a list of words, one
 * per question in the stem's order (2.1: "no, yes"; "parallel, sum of
 * magnitudes, antiparallel, zero"), as `{ questions, replies }`, or null
 * where the counts differ, a reply prints a digit (a list of quantities is
 * `measuredQuantities`'s), or the unit is a lettered part.
 */
export function listedReplies(unit) {
  if (unit?.measured === undefined || unit.label || unit.choices) return null;
  const questions = sentencesOf(unit.stem).filter((sentence) => sentence.endsWith('?'));
  const replies = String(unit.answer ?? '').trim().replace(/\.$/, '').split(/\s*[,;]\s*/);
  return questions.length >= 2 && replies.length === questions.length && replies.every((reply) => /^[A-Za-z][A-Za-z ’'-]*$/.test(reply)) ? { questions, replies } : null;
}
const sentencesOf = (text) => String(text ?? '').trim().split(/(?<=[.?!])\s+/).map((sentence) => sentence.trim()).filter(Boolean);
/** A question as a page and its source both write it: an arrow or a hat over a letter is no word. */
const questionWords = (text) => plain(String(text ?? '').replace(/\\(?:vec|hat|mathbf|boldsymbol|mathrm)(?![a-z])/g, ' ').replace(/[→^]/g, ' '));

/**
 * The reply to the one question of `listedReplies` an item prints, or null:
 * the item restates one of the source's questions word for word and no
 * other ("one item per question, each restating only its own"). An item
 * that prints none of them, or two, is read against the whole answer.
 */
export function listedReply(unit, question) {
  const at = listedReplyAt(unit, question);
  return at === null ? null : listedReplies(unit).replies[at];
}

/** The place in the stem's order of the one question an item prints (`listedReply`), or null. */
export function listedReplyAt(unit, question) {
  const listed = listedReplies(unit);
  if (!listed) return null;
  const said = new Set(sentencesOf(question).map(questionWords));
  const printed = listed.questions.flatMap((own, index) => (said.has(questionWords(own)) ? [index] : []));
  return printed.length === 1 ? printed[0] : null;
}

/** Whether an item prints every question of a stem answered by a list (`listedReplies`): its place on the page then says which it asks. */
export function printsEveryQuestion(unit, question) {
  const said = new Set(sentencesOf(question).map(questionWords));
  return listedReplies(unit)?.questions.every((own) => said.has(questionWords(own))) ?? false;
}

/** The times a text gives the symbol t, in its order and once each: "at $t = 0$ and … at $t$ = 6.0 min" → ['0', '6 min']. */
export function timesNamed(text) {
  const found = [...String(text ?? '').matchAll(/\$t(?:\$\s*=\s*|\s*=\s*)(\d+(?:\.\d+)?)(?:\s|\\ |\\text\{)*(ms|s|min|h)?(?![A-Za-z])/g)];
  return [...new Set(found.map(([, digits, unit]) => (Number(digits) === 0 ? '0' : `${Number(digits)}${unit ? ` ${unit}` : ''}`)))];
}

/**
 * The entries of `list` that belong to the one time a closing names, where
 * the source says which do: under a function of it ("v⃗(0) = 0, v⃗(1.0) = 8.0 î
 * + 6.0 k̂"; "|v⃗(1.0 s)| = 24.0 m/s", 4.1's printed 23(a), 4.2's 29(d)), or
 * after the time itself ("t = 2.0 s y = 28.4 m x = 36 m t = 4.0 s y = 17.6 m
 * …", 4.3's 45(e); `quantities` is the whole answer, in its order).
 * Otherwise the list as it came.
 */
export function atMoment(list, quantities, closing) {
  const [moment, ...more] = timesNamed(closing);
  if (moment === undefined || more.length) return list;
  const [size, unit] = moment.split(' ');
  const same = (digits, own) => Number(digits) === Number(size) && (!own || !unit || own === unit);
  const under = list.filter((entry) => {
    const match = /\((\d+(?:\.\d+)?)(ms|s|min|h)?\)\|?$/.exec(entry.label ?? '');
    return match && same(match[1], match[2]);
  });
  if (under.length) return under;
  const times = quantities.filter((entry) => entry.label === 't' && entry.kind === 'number');
  if (times.length < 2 || quantities[0] !== times[0]) return list;
  const timeOf = (entry) => times.filter((time) => quantities.indexOf(time) < quantities.indexOf(entry)).at(-1);
  const after = list.filter((entry) => {
    const time = entry.label !== 't' && quantities.includes(entry) ? timeOf(entry) : null;
    return time && same(String(valueOf(time.numeral)), String(time.unit ?? '').replace(/1$/, ''));
  });
  return after.length ? after : list;
}

/**
 * The one unit answered by a list (`listedReplies`) whose own words an item
 * prints — everything the source says before its first question, and one of
 * its questions — or null. "Suppose you add two vectors A and B. What is the
 * minimum magnitude?" is too little of a four-question stem for `unitScore`,
 * and its key was compared with nothing (2.1).
 */
function listedUnit(question, units) {
  const said = new Set(sentencesOf(question).map(questionWords));
  const found = units.filter((unit) => {
    if (listedReply(unit, question) === null) return false;
    const sentences = sentencesOf(unit.stem);
    const lead = sentences.slice(0, sentences.findIndex((sentence) => sentence.endsWith('?')));
    return lead.length > 0 && lead.every((sentence) => said.has(questionWords(sentence)));
  });
  return found.length === 1 ? found[0] : null;
}

/** The symbol an item's closing asks the direction angle of ("the direction angle of $\\vec{\\mathbf{G}}$" → `G`), or null. */
export function angleOfAsked(closing) {
  const match = /\bangle of (?:the )?(?:[a-z]+ )?\$([^$]+)\$/i.exec(String(closing ?? ''));
  return match ? symbolName(match[1]) : null;
}

/**
 * The quantities of `quantities` (`measuredQuantities`) an item with a
 * NUMBER for its key may be asking, told by its closing sentence: the
 * component it names, the symbol it names, the magnitude or the direction,
 * the unit ("in degrees" and "in meters" part "30.8 m, 35.7° west of
 * north"), the compass direction ("to the east"). Each word narrows what is
 * left only when something is left, except the unit: a closing that names a
 * unit is never held to a number printed in another. `units` is the units
 * the answer prints where the closing's is none of them.
 */
const CONDITION = /\bat \$[^$=]+(?:\$\s*=\s*[−+-]?\d|=\s*[−+-]?\d[^$]*\$)/g;
/** A closing that asks a whole length, speed, or magnitude, and no part of one along an axis. */
export const WHOLE_SIZE_ASK = /\bEnter the (?!.*\b(?:horizontal|vertical|component|coordinate)\b)(?:(?!and\b)[a-z]+ ){0,3}?(?:distance|length|speed|magnitude)\b/i;
/** The label of one component of a vector: C_x, D_1y, v_0x, B_total,x. */
export const COMPONENT_LABEL = /_(?:\d?[xyz]|[xyz]\d?|[A-Za-z]+,?[xyz])$/;

/**
 * Work the source prints in N·m ("15 N · m", Chapter 7's printed 85 to 91) is
 * that number of joules where the closing asks a work or an energy in joules.
 * A torque is not: neither one its symbol names, nor any under a question that
 * asks a torque and no work.
 */
const ENERGY_WORDS = /\b(?:work|energy|energies)\b/i;
const TORQUE_WORDS = /\b(?:torques?|moments?)\b/i;
const asksEnergy = (question) => {
  const closing = lastSentence(question);
  const before = String(question).slice(0, String(question).lastIndexOf(closing));
  return ENERGY_WORDS.test(closing) && !TORQUE_WORDS.test(closing) && (ENERGY_WORDS.test(before) || !TORQUE_WORDS.test(before));
};
const inNewtonMeters = (entry) => entry.unit === 'N1 m1' && symbolKind(entry.label) !== 'L1 N1';

export function askedMeasures(quantities, question) {
  const closing = lastSentence(question);
  const all = quantities.flatMap((entry) => {
    if (entry.kind === 'number') return [entry];
    // A vector along one line, on a unit vector the stem names (û).
    if (entry.kind === 'vector' && entry.basis.length === 1 && !AXES.includes(entry.basis[0])) {
      return [{ ...entry, kind: 'number', numeral: [...entry.components.values()][0], direction: null, along: entry.basis[0] }];
    }
    return [];
  });
  const narrowed = (list, test) => { const kept = list.filter(test); return kept.length ? kept : list; };
  const axis = componentAsked(closing);
  // "… as a number of meters times û": the signed number and no other. Any
  // other closing asks the bare distance printed beside it, where one is.
  const along = alongAsked(question);
  let left = along ? all.filter((entry) => entry.along === along.basis) : narrowed(all, (entry) => !entry.along);
  // A polar point's radial or angle coordinate ("A(2√5 m, 1.647π)").
  const polar = polarAsked(closing);
  if (polar !== null) {
    left = quantities.filter((entry) => entry.kind === 'point' && entry.members.length === 2 && entry.members.every((member) => member.numeral) && ['rad1', '°1'].includes(entry.members[1].unit))
      .map((entry) => ({ ...entry, kind: 'number', ...entry.members[polar], direction: null, point: true }));
  }
  if (axis) {
    const at = 'xyz'.indexOf(axis);
    // (A position is the coordinate itself: "t = 2.0 s y = 28.4 m x = 36 m", 4.3's printed 45(e).)
    const position = /\b(?:horizontal|vertical) position\b/i.test(closing) ? all.filter((entry) => entry.label === axis) : [];
    const labelled = position.length ? position : all.filter((entry) => new RegExp(`_(?:\\d?${axis}|${axis}\\d?|[A-Za-z]*,${axis})$`).test(entry.label ?? ''));
    const vectors = quantities.filter((entry) => entry.kind === 'vector' && entry.basis.every((name) => AXES.includes(name)))
      .map((entry) => ({ ...entry, kind: 'number', numeral: vectorComponent(entry, at) ?? readNumeral('0'), direction: null }));
    const points = quantities.filter((entry) => entry.kind === 'point' && entry.members[at]?.numeral)
      .map((entry) => ({ ...entry, kind: 'number', ...entry.members[at], direction: null }));
    const parts = labelled.length ? labelled : [...vectors, ...points];
    if (parts.length) left = parts;
  }
  // "The direction angle of G" is θ_G, never the G of "G = 28.2 cm, θ_G =
  // 291°"; where the source labels no θ_G, it is the angle with no other
  // vector's name on it.
  const angleOf = axis || polar !== null ? null : angleOfAsked(closing);
  if (angleOf) {
    const own = left.filter((entry) => entry.label === `\\theta_${angleOf}`);
    const bare = left.filter((entry) => ['°1', 'rad1'].includes(entry.unit) && (!entry.label || entry.label === '\\theta'));
    if (own.length || bare.length) left = own.length ? own : bare;
  }
  // (A symbol the closing gives a value is the condition, not what it asks:
  // "Enter the velocity at $t$ = 1.0 s" asks no t. Chapter 3's review.)
  const conditions = closing.replace(CONDITION, ' ');
  const named = left.filter((entry) => namesSymbol(conditions, entry.label));
  if (named.length) left = named;
  else if (!axis && polar === null) {
    if (/\bmagnitudes?\b/i.test(closing)) left = narrowed(left, (entry) => !entry.along && entry.unit !== '°1');
    else if (/\b(?:direction|angle)\b/i.test(closing)) left = narrowed(left, (entry) => entry.unit === '°1' || entry.unit === 'rad1');
  }
  // One case of a function given piece by piece: the one whose interval the closing names.
  const said = [...closing.matchAll(/\d+(?:\.\d+)?/g)].map(([digits]) => Number(digits));
  const within = (entry) => (entry.when?.every((bound) => said.includes(bound)) ? entry.when.length : 0);
  const nearest = Math.max(0, ...left.map(within));
  if (nearest) left = left.filter((entry) => within(entry) === nearest);
  const unit = closingMeasure(question);
  let units = null;
  if (unit) {
    const under = left.filter((entry) => entry.unit === unit);
    const bare = left.filter((entry) => !entry.unit);
    // (A quotient left in another unit is worth turning; a number printed in another is not the one asked.)
    const turned = under.length ? [] : left.flatMap((entry) => turnedInto(entry, unit)).concat(unit === 'J1' && asksEnergy(question) ? left.filter(inNewtonMeters).map((entry) => ({ ...entry, unit })) : []);
    if (!under.length && !turned.length && !bare.length && left.length) units = [...new Set(left.map((entry) => entry.unit))];
    left = under.length ? under : turned.length ? turned : bare;
  }
  // A distance is never one component of the vector it is the length of, where
  // the answer prints any other value in that unit ("D_y = 2.2 km … B = 6.2
  // km", 2.3's skier; Knowledge Check block 1, December 26, 2026).
  if (!named.length && !axis && WHOLE_SIZE_ASK.test(closing)) left = narrowed(left, (entry) => !COMPONENT_LABEL.test(entry.label ?? ''));
  // "… to one significant figure" asks the 6 of "= 5.9% ≈ 6%" (1.6's bag of apples).
  if (/\bto one significant figure\b/i.test(closing)) left = narrowed(left, (entry) => entry.numeral.sigMin <= 1);
  const direction = compassOf(closing);
  if (direction) left = narrowed(left, (entry) => entry.direction === direction);
  // …a closing that names none asks the one print with none ("3.8 km east,
  // 3.2 km north, 7.0 km"), or what the answer prints before its aside.
  // (Not "30.8 m, 35.7° west of north": two units, which the closing must tell apart.)
  else left = left.filter((entry) => !entry.direction || !left.some((other) => !other.direction && other.unit === entry.unit));
  if (!named.length && !direction) left = narrowed(left, (entry) => !entry.aside);
  return { left, units };
}

/** What one of each unit is in a base unit of its kind, for `sameMeasure`. */
const BASE_SIZE = { m: 1, g: 1e-3, s: 1, L: 1e-3, N: 1, J: 1, W: 1, Pa: 1, Hz: 1, V: 1, eV: 1.602e-19 };
const UNIT_SIZE = {
  ...Object.fromEntries(prefixedUnits.map(({ symbol, prefix, base }) => [symbol, PREFIX_SIZE[prefix] * BASE_SIZE[base]])), mmHg: 133.322,
  m: 1, cm: 1e-2, mm: 1e-3, km: 1e3, nm: 1e-9, 'μm': 1e-6, ft: 0.3048, mi: 1609.344, nmi: 1852, yd: 0.9144, kg: 1, g: 1e-3, mg: 1e-6, lb: 0.45359237,
  s: 1, ms: 1e-3, 'μs': 1e-6, min: 60, h: 3600, d: 86400, y: 3.156e7, rad: 1, '°': Math.PI / 180, rev: 2 * Math.PI, N: 1, kN: 1e3, mN: 1e-3, J: 1, kJ: 1e3, MJ: 1e6, cal: 4.186, kcal: 4186,
  W: 1, kW: 1e3, MW: 1e6, hp: 746, Pa: 1, kPa: 1e3, atm: 1.013e5, '%': 0.01, '×g': 9.80,
};
const magnitudeOf = ({ numeral, unit }) => {
  let value = Number(`${numeral.negative ? '-' : ''}${numeral.mantissa}e${numeral.exponent}`);
  for (const part of String(unit ?? '').split(' ').filter(Boolean)) {
    const [, name, power] = /^(.*?)(-?\d+)$/.exec(part);
    if (!UNIT_SIZE[name]) return NaN;
    value *= UNIT_SIZE[name] ** Number(power);
  }
  return value;
};
/** Whether two measures are one value printed in two units ("115 m/s, 414 km/h"; "0.40 or 40%"), to a part in a hundred. */
export const sameMeasure = (a, b) => a.unit !== b.unit && magnitudeOf(a) !== 0 && Math.abs(magnitudeOf(a) / magnitudeOf(b) - 1) < 0.01;

/** The measures a stem prints, each `{ numeral, unit }`. */
const givenMeasures = (stem) => [...String(stem).matchAll(/(?<![\w.])[+−–-]?\d[\d,]*(?:\.\d+)?(?:\s*×\s*10\s*\^?\{?\s*[−–-]?\d+\}?)?/g)].flatMap((match) => {
  const [numeral] = printedNumerals(match[0].replace(/×\s*10\s*\^?\{?\s*([−–-]?\d+)\}?/, '× 10^{$1}'));
  return numeral ? [{ numeral, unit: leadingUnit(String(stem).slice(match.index + match[0].length).replace(/^-(?=[A-Za-z])/, ''))?.unit ?? null }] : [];
});

/**
 * The quantities of an answer that is nothing but bare measures and vectors —
 * "30.8 m, 35.7° west of north", "3.8 km east, 3.2 km north, 7.0 km" (decided
 * December 23, 2026: one fill-in per quantity) — or []. One value in two units is one quantity
 * (`sameMeasure`), and what a parenthesis adds is none. Nor is the percent
 * beside a measure where the stem asks an uncertainty: "0.1 cm³ or 0.084%" is
 * one uncertainty written both ways, and the item carries the one in the
 * quantity's own unit (Chapter 1's printed 83(d) and 87(b), December 24, 2026).
 */
const PERCENT_UNIT = /^%1?$/;
const UNCERTAINTY_ASK = /(?<!\bpercent )\buncertaint(?:y|ies)\b[^.?]*[.?]?\s*$/i;
function bareMeasures(measured, stem = '') {
  const quantities = measuredQuantities(measured).filter((entry) => !entry.aside);
  const bare = (entry) => entry.clean && ((entry.kind === 'number' && !entry.step) || entry.kind === 'vector');
  if (quantities.length < 2 || !quantities.every(bare) || quantities.some((entry) => entry.kind === 'number' && entry.label && !/^(?:[A-Z]|\\theta(?:_[A-Za-z])?)$/.test(entry.label))) return [];
  const pieces = splitOutside(hyphens(measured).replace(/\$/g, ' '), PIECE_ENDS).filter((piece) => piece.trim() && !/^\s*\(/.test(piece));
  if (pieces.length === 1) return [];
  // (One value written twice in one unit, "4.79 × 10² Mg or 479 Mg", is one quantity: 1.2's Check Your Understanding.)
  const rewritten = (a, b) => a.unit === b.unit && /\sor\s/.test(String(measured)) && magnitudeOf(a) !== 0 && Math.abs(magnitudeOf(a) / magnitudeOf(b) - 1) < 1e-9;
  // (A value the answer gives another "at", and the stem gives too, is that one's condition: "79.6 MJ at 30 m/s", Chapter 7's printed 107(c). An angle is where a force points: "1620 N at 30°".)
  const atGiven = (entry, index) => index > 0 && entry.kind === 'number' && entry.unit && kindOf(entry.unit) !== 'A1' && entry.unit !== quantities[index - 1].unit
    && new RegExp(String.raw`\bat \$?\s*${hyphens(entry.numeral.printed).replace(/[.\\^{}]/g, '\\$&')}(?![\d.])`).test(hyphens(measured))
    && givenMeasures(stem).some((other) => other.unit === entry.unit && valueOf(other.numeral) === valueOf(entry.numeral));
  return quantities.filter((entry, index) => !atGiven(entry, index) && !(entry.kind === 'number' && quantities.slice(0, index).some((other) => other.kind === 'number' && (sameMeasure(other, entry) || rewritten(other, entry))))
    && !(PERCENT_UNIT.test(entry.unit ?? '') && quantities.length === 2 && UNCERTAINTY_ASK.test(String(stem)) && quantities.some((other) => other.kind === 'number' && other.unit && !PERCENT_UNIT.test(other.unit))));
}

/* What a unit measures, by what it is made of, and the words a stem asks each kind with (`namedKind`). */
const UNIT_KIND = {
  ...Object.fromEntries(prefixedUnits.map(({ symbol, base }) => [symbol, { m: 'L', g: 'M', s: 'T' }[base] ?? base])),
  ...Object.fromEntries(['m', 'cm', 'mm', 'km', 'nm', 'μm', 'pm', 'fm', 'ft', 'mi', 'nmi', 'yd', 'AU', 'ly'].map((name) => [name, 'L'])),
  ...Object.fromEntries(['s', 'ms', 'μs', 'ns', 'min', 'h', 'd', 'y', 'My', 'Gy'].map((name) => [name, 'T'])),
  ...Object.fromEntries(['g', 'kg', 'mg', 'μg', 'lbm'].map((name) => [name, 'M'])),
  ...Object.fromEntries(['rad', 'rev', '°'].map((name) => [name, 'A'])),
  N: 'N', kN: 'N', mN: 'N', lb: 'N', oz: 'N', J: 'J', kJ: 'J', MJ: 'J', eV: 'J', cal: 'J', kcal: 'J', W: 'W', kW: 'W', MW: 'W', hp: 'W',
  Pa: 'Pa', kPa: 'Pa', atm: 'Pa', psi: 'Pa', bar: 'Pa', torr: 'Pa', mmHg: 'Pa', Hz: 'Hz', kHz: 'Hz', MHz: 'Hz', L: 'L3', mL: 'L3', knot: 'L1 T-1', '×g': 'L1 T-2',
};
const KIND_WORDS = {
  '': /\bhow many\b|\bratio\b|\bfactors?\b|\bcoefficients?\b|\bfractions?\b|\btimes\b|\bnumber of\b|\bwhat (?:is the )?number\b|\befficien|\bmultiples?\b|\bcompare/i,
  '%1': /\bpercent|\bfractions?\b|\buncertaint|\berror\b|\befficien|\bhow much\b|\bdiscrepanc|\bcompare/i,
  L1: /\bdistances?\b|\bdisplacements?\b|\bfar\b|\bfarther\b|\bheights?\b|\bhigh(?:er|est)?\b|\btall|\blengths?\b|\bhow (?:much )?long(?:er)? (?:is|are|was|were|should|must)\b|\bradi(?:us|i)\b|\bdiameters?\b|\bpositions?\b|\bwavelengths?\b|\bamplitudes?\b|\bdepths?\b|\bdeep|\bwid(?:th|e)|\bthick|\bwhere\b|\bseparat|\bstretch|\bcompress|\belongat|\baltitudes?\b|\belevations?\b|\bcoordinates?\b|\brange\b|\bland|\bcenter of (?:mass|gravity)\b|\bfocus\b|\baxis\b|\bnodes?\b|\blever arm\b|\bsize\b|\bclose\b|\bnear\b/i,
  T1: /\btimes?\b|\bhow long\b|\bwhen\b|\bperiods?\b|\bintervals?\b|\bduration\b|\blifetime\b|\bage\b|\bhow (?:soon|quickly)\b/i,
  M1: /\bmass(?:es)?\b|\bhow much\b(?!.*\bweigh)|\bkilograms?\b|\bheav/i,
  'L1 T-1': /\bspeeds?\b|\bvelocit|\bfast(?:er)?\b|\brate\b|\bcomponents?\b/i,
  'L1 T-2': /\baccelerat|\bgravity\b|\$?\bg\b/i,
  N1: /\bforces?\b|\btensions?\b|\bweigh|\bfriction|\bdrag\b|\bthrust\b|\breading\b|\breactions?\b|\bsupport|\bload\b|\bpull|\bpush/i,
  J1: /\benerg|\bwork\b|\bheat\b|\bhow much\b/i,
  W1: /\bpowers?\b|\brate\b/i,
  A1: /\bangles?\b|\bdirections?\b|\bphase\b|\borientation\b|\bwhere\b|\brevolutions?\b|\bdegrees\b|\bwhich way\b|\bforces?\b|\bvelocit|\bturns?\b|\bangular displacement\b|\btilt|\bbank/i,
  'A1 T-1': /\bangular (?:velocit|speed|frequen)|\brotation(?:al)? (?:rate|speed|velocit)|\brate\b|\bspin|\bfrequen|\brevolutions?\b|\bspeeds?\b|\bfast(?:er)?\b|\bprecess|\bvelocit/i,
  'A1 T-2': /\baccelerat/i,
  'T-1': /\bfrequen|\brate\b|\boften\b|\bangular\b/i,
  Hz1: /\bfrequen|\bbeats?\b|\boften\b|\bnote\b|\bovertones?\b|\bharmonics?\b/i,
  'L1 N1': /\btorques?\b|\bmoments?\b|\bwork\b/i,
  'L2 M1': /\binertia\b/i,
  'L1 M1 T-1': /\bmoment(?:um|a)\b|\bimpulse/i,
  'L2 M1 T-1': /\bangular moment/i,
  L2: /\bareas?\b|\bsurface\b|\bcross.section/i,
  L3: /\bvolumes?\b|\bhow much\b/i,
  'L3 T-1': /\brate\b|\bflow\b/i,
  'L-3 M1': /\bdensit/i,
  'L-1': /\bwave ?numbers?\b/i,
  Pa1: /\bpressures?\b|\bstress|\bmodul/i,
  'L-2 N1': /\bpressures?\b|\bstress|\bmodul/i,
  'L-2 W1': /\bintensit|\bpowers?\b/i,
  dB1: /\blevels?\b|\bdecibels?\b|\bloud|\bintensit/i,
};
/** What a symbol stands for, as a unit's kind, for an answer in letters ("v(t) = 10t − 12t²"). */
const SYMBOL_KIND = { v: 'L1 T-1', a: 'L1 T-2', x: 'L1', y: 'L1', r: 'L1', s: 'L1', d: 'L1', h: 'L1', R: 'L1', D: 'L1', F: 'N1', T: 'N1', N: 'N1', w: 'N1', t: 'T1', m: 'M1', K: 'J1', U: 'J1', W: 'J1', E: 'J1', p: 'L1 M1 T-1', P: 'W1',
  '\\theta': 'A1', '\\phi': 'A1', '\\omega': 'A1 T-1', '\\alpha': 'A1 T-2', '\\tau': 'L1 N1', L: 'L2 M1 T-1', l: 'L2 M1 T-1', I: 'L2 M1', f: 'Hz1', '\\lambda': 'L1' };
const symbolKind = (label) => SYMBOL_KIND[/^\|?(\\[a-z]+|[A-Za-z])(?:_\w+)?(?:\([a-z](?:_\w+)?(?:,[a-z])?\))?\|?$/.exec(label ?? '')?.[1]];
const valueOf = (numeral) => Number(`${numeral.negative ? '-' : ''}${numeral.mantissa}e${numeral.exponent}`);
const kindOf = (unit) => {
  const powers = new Map();
  for (const [, name, power] of String(unit ?? '').split(' ').filter(Boolean).map((part) => /^(.*?)(-?\d+)$/.exec(part))) {
    if (name === '%' || name === 'dB') return `${name}1`;
    if (!UNIT_KIND[name]) return null;
    for (const [, dim, own] of (/ /.test(UNIT_KIND[name]) || /\d$/.test(UNIT_KIND[name]) ? UNIT_KIND[name] : `${UNIT_KIND[name]}1`).split(' ').map((part) => /^(.*?)(-?\d+)$/.exec(part))) powers.set(dim, (powers.get(dim) ?? 0) + Number(own) * Number(power));
  }
  return [...powers].filter(([, power]) => power).sort(([a], [b]) => (a < b ? -1 : 1)).map(([dim, power]) => `${dim}${power}`).join(' ');
};
const ASKS_FIRST = /\b(?:what|which|how|where|when|why|is|are|does|do|will|can)\b/i;
const ORDERS = /(?:^|[,;:]\s+(?:and\s+|then\s+)?|\band\s+|\bthen\s+|\(\w\)\s*)(?:calculate|determine|find|estimate|compute|express|write|give|derive|show|identify|state|list|name|restate|solve|assign|convert|rewrite|obtain|evaluate|verify|compare|draw|sketch|plot|use)\b/i;
/** What a stem asks, its givens left out: each question from its first asking word ("If …, how long does it take …?"), each order from its verb; the whole stem where it has neither. */
const askingText = (stem) => sentencesOf(stem).map((sentence) => {
  const from = sentence.endsWith('?') ? sentence.search(/\b(?:what|which|how|where|when)\b/i) : -1;
  const at = from !== -1 ? from : sentence.endsWith('?') ? sentence.search(ASKS_FIRST) : sentence.search(ORDERS);
  // (What an "if" adds after the question is given: "How long a time does he have … if the shot was released at a height of 2.20 m", 3.5.)
  // …and a "when" that sets the moment asks no time ("When she lands, where will she find the ball?", 4.3).
  return at === -1 ? '' : sentence.slice(at).replace(/(?<=\w)(?<!\band)\s+(?:if|when)\s+[^,?]*(?=[,?])/gi, '').replace(/^when\b[^,?]*,(?=.*\b(?:what|which|how|where)\b)/i, '');
}).filter(Boolean).join(' ') || String(stem);

/** Words of an asking sentence that ask several things, or one thing several times. */
const MANY = /\b(?:and|each|both|these|those|every|two|three|four|five|respectively|following|versus)\b|\bcompare the\b.*\bwith that of\b/i;

/**
 * An answer that ranks two quantities by their letters and then gives the
 * reason or the case: "N_A > N_B because for θ < 90°, cos θ < 1", "N_A > N_B
 * when θ = 10°" (Physics 1's Chapter 5 review, Additional Problem 85(b) and
 * (c)). The ranking is the answer, and a choice carries it; a number after
 * "because" or "when" is the reason's or the case's, and nothing asks it. The
 * comparison holds no number, and no other sentence or clause follows.
 */
const COMPARED_IN_LETTERS = /^\s*\$[^$=\d]*[<>][^$=\d]*\$\s+(?:because|since|when|if|as|for)\b(?:\$[^$]*\$|[^$;.])*[;.]?\s*$/;

/**
 * The quantities of a Physics answer a page owes an item each, or []: every
 * number, vector, coordinate, and labelled expression it prints as a result
 * (`measuredQuantities`), one value once however often it is written.
 *
 * An answer that is nothing but bare measures owes them all (`bareMeasures`).
 * In any other — "y = −8.23 m; v₁ = −18.9 m/s" (3.5's printed 67(a)), "D =
 * (200 î + 300 ĵ) yd, D = 360.5 yd, 56.3° north of east" (2.3's printed 57)
 * — what the working prints on the way is not owed ("I₀ = 340.48 kg·m², I_f
 * = 268.8 kg·m², ω_f = 25.33 rpm", under "What is her final angular
 * velocity?"): a page asks what the exercise asks (physics.md, "one per
 * quantity asked"). It is on the way
 *   - where the asking sentences name its kind nowhere and name the kind of
 *     another the answer prints: the rule `clausesLacking` holds a species to;
 *   - where its name is a square or a function of an angle ("v² = 78.4"),
 *     or a component no asking sentence names beside the whole;
 *   - where it stands in a sentence of the working, beside a result of its
 *     kind that does not, or repeats what the stem gives.
 *
 * Several results of one kind that one question asks once are marked with
 * one `oneOf`: an item for any of them carries them.
 */
export function owedMeasures(measured, stem = '') {
  if (COMPARED_IN_LETTERS.test(String(measured ?? ''))) return [];
  const difference = differenceStated(measured, stem);
  if (difference) return difference.values;
  const bare = bareMeasures(measured, stem);
  if (bare.length) return bare;
  const asks = askingText(stem);
  const knowns = /\bknowns\b/i.test(asks);
  // The stem's own measures: a value it prints with another unit is another value ("t = 1.0 s" gives no −1.0 cm/s).
  const names = (unit) => String(unit ?? '').replace(/-?\d+/g, '').split(' ').sort().join(' ');
  const given = givenMeasures(stem);
  // (A case of a function given piece by piece is what is asked, though the stem's own function prints its number.)
  const isGiven = (entry) => !entry.when && given.some((other) => Math.abs(valueOf(other.numeral)) === Math.abs(valueOf(entry.numeral)) && (!other.unit || !entry.unit || names(other.unit) === names(entry.unit)));
  const read = measuredQuantities(measured).filter((entry) => !entry.aside && !entry.step).flatMap((entry) => {
    // (A zero beside a coordinate in letters is no quantity of its own: "(x_CM,
    // y_CM, z_CM) = (0, 0, h/4)" is one point, carried by the item keyed with
    // it, 9.6's printed 73 and 75.)
    if (entry.kind === 'point') return entry.members.flatMap((member, at) => (member.numeral && !(member.numeral.mantissa === 0n && entry.members.some((other) => !other.numeral)) ? [{ ...entry, kind: 'number', numeral: member.numeral, unit: member.unit, direction: null, coordinate: at }] : []));
    if (entry.kind !== 'expression') return [entry];
    const exact = exactCoordinate(String(entry.tex ?? ''));
    if (exact) return [{ ...entry, kind: 'number', ...exact, direction: null }];
    // (An expression in no letter, "−tan^{-1}(2)", is a value left exact, never a function.)
    return entry.label ? [{ ...entry, constant: !/[A-Za-z]/.test(String(entry.tex).replace(/\\[A-Za-z]+/g, '')) }] : [];
  });
  const kind = (entry) => {
    if (entry.kind === 'expression') return symbolKind(entry.label) ?? 'none';
    if (entry.coordinate !== undefined) return null;
    return kindOf(entry.unit);
  };
  // (A vector or a length with no unit of measure is asked as one: "find A + B
  // and its magnitude", 2.3's printed 47.)
  const asked = (entry) => kind(entry) === null || Boolean(KIND_WORDS[kind(entry)]?.test(asks))
    || (entry.kind === 'vector' && (!entry.unit || /\bvectors?\b|\bresultant\b/i.test(asks)))
    || (entry.kind === 'number' && !entry.unit && /^\|/.test(entry.label ?? '') && /\bmagnitudes?\b/i.test(asks));
  const named = read.some((entry) => kind(entry) !== null && asked(entry));
  const isStart = (entry) => (/_\{?0/.test(entry.label ?? '') && entry.kind === 'number' && entry.numeral.mantissa === 0n) || /^C_\d$/.test(entry.label ?? '');
  const isResult = (entry) => !/\^\d$|^\\(?:sin|cos|tan)/.test(entry.label ?? '') && !isStart(entry);
  const isAxis = (entry) => /_\w*[xy]$/.test(entry.label ?? '');
  const whole = (entry) => read.some((other) => other !== entry && other.kind === entry.kind && kind(other) === kind(entry) && !isAxis(other));
  let results = knowns ? read.filter((entry) => entry.kind !== 'expression') : read.filter((entry) => isResult(entry) && (named ? asked(entry) : entry.kind !== 'expression')
    && !(isAxis(entry) && whole(entry) && !/\bcomponents?\b|\bhorizontal|\bvertical|\bvector|\bin the \$?[xy]\b/i.test(asks)));
  // A starting value is on the way to the others where nothing asks for it ("Determine
  // the object's velocities at t = 1.0 s and t = 6.0 s", 3's printed Additional
  // Problem, whose working prints v₀ = −8.2 cm/s first).
  const isInitial = (entry) => /_\{?0/.test(entry.label ?? '');
  if (!knowns && !/\binitial|\bbegin|\bstart|\boriginal|\blaunch|\btake.?off|\bthrow|\bthrown|\bleav|\bbefore\b|\bfirst\b|_\{?0/i.test(asks)) {
    results = results.filter((entry) => !(isInitial(entry) && results.some((other) => !isInitial(other) && kind(other) === kind(entry))));
  }
  // What the stem gives is a result only where nothing else of its kind is one.
  if (!knowns) results = results.filter((entry) => !(entry.kind === 'number' && isGiven(entry) && (!named || results.some((other) => other.kind === 'number' && kind(other) === kind(entry) && !isGiven(other)))));
  results = results.filter((entry) => !entry.sentence || !results.some((other) => !other.sentence && kind(other) === kind(entry)));
  // …nor is it one where the answer only says it again in a sentence on its way
  // to what is asked ("at an acceleration of 10g, the time required is …",
  // 9.2's Check Your Understanding 9.1).
  if (!knowns) results = results.filter((entry) => !(entry.kind === 'number' && !entry.clean && !entry.label && entry.unit === GRAVITY_UNIT && isGiven({ ...entry, unit: null })
    && results.some((other) => other.kind === 'number' && other.clean && !isGiven(other))));
  // An expression beside a measure is the working of it ("v(t) = 9.0t² î, so v(3.0 s) = 81.0 î m/s").
  // (Not where a function is asked and no measure of its kind is a result: Check
  // Your Understanding 3.8(a), whose list ends at part (c)'s "t = 1 s".)
  const functionAsked = /\bfunctions?\b/i.test(asks) && !results.some((entry) => entry.kind !== 'expression' && entry.unit);
  if (!functionAsked && read.some((entry) => entry.kind !== 'expression' && entry.unit)) results = results.filter((entry) => entry.kind !== 'expression' || entry.constant);
  // What a vector says already is no second quantity: its components in words
  // ("the fly moved 5.0 cm to the left and 3.0 cm down", 2.2), or the length
  // of one along an axis ("or, equivalently, |A × B| = 40.1", 2.4) — unless
  // the stem asks for components or a magnitude by name.
  const vectors = read.filter((entry) => entry.kind === 'vector');
  if (!/\bcomponents?\b|\bcoordinates?\b|\bmagnitudes?\b/i.test(asks)) {
    results = results.filter((entry) => entry.kind !== 'number' || entry.coordinate !== undefined || !vectors.some((vector) => vector.unit === entry.unit
      && [...vector.components.values()].some((numeral) => numeral.mantissa !== 0n && Math.abs(valueOf(numeral)) === Math.abs(valueOf(entry.numeral)))));
  }
  // One value once: the last of a name's expressions, and a number printed
  // again, in another unit, or to other figures.
  // (Not where the stem asks it in both units, "both in nautical miles and in kilometers".)
  const both = twoMeasures(measured, stem);
  const owed = results.filter((entry, index) => {
    if (both.includes(entry.unit)) return !results.slice(0, index).some((other) => other.unit === entry.unit && other.label === entry.label && valueOf(other.numeral) === valueOf(entry.numeral));
    if (entry.kind === 'expression') return !results.slice(index + 1).some((other) => other.label === entry.label);
    if (entry.kind !== 'number') return true;
    return !results.slice(0, index).some((other) => other.kind === 'number' && other.coordinate === entry.coordinate && (other.label === entry.label || (entry.coordinate === undefined && (!other.label || !entry.label)))
      && (sameMeasure(other, entry) || (other.unit === entry.unit && magnitudeOf(other) !== 0 && Math.abs(magnitudeOf(other) / magnitudeOf(entry) - 1) < 1e-9)));
  });
  // Several of one kind under a question that asks one of it ("How long a time
  // are her feet in the air?", whose answer prints the time to the top on its
  // way to 1.14 s) are one result: which, the keys gate says.
  const several = (entry) => {
    const words = KIND_WORDS[kind(entry)];
    if (knowns || !words || MANY.test(asks)) return true;
    return [...asks.matchAll(/[A-Za-z]+(?:s|ies)\b/g)].some(([word]) => !/ss$|^(?:is|does|was|has|its|this|as|us|radius|focus|times)$/i.test(word) && words.test(word));
  };
  return owed.map((entry) => (named && asked(entry) && !entry.when && !several(entry) && owed.some((other) => other !== entry && kind(other) === kind(entry)) ? { ...entry, oneOf: kind(entry) } : entry));
}

/**
 * The vectors of a Physics answer that is EITHER of them — "B = −4.0 î + 3.0 ĵ
 * or B = 4.0 î − 3.0 ĵ" (Chapter 2's printed 85) — or []: each side of every
 * "or" is one vector, all under one name. A page carries the answer as one
 * fill-in, keyed with one of them and accepting the others, so none is owed
 * an item of its own (December 24, 2026).
 */
export function alternativeVectors(measured) {
  const sides = String(measured ?? '').replace(/\$/g, ' ').split(/\sor\s/).map((side) => measuredQuantities(side));
  if (sides.length < 2 || !sides.every((side) => side.length === 1 && side[0].kind === 'vector')) return [];
  return new Set(sides.map(([entry]) => entry.label)).size === 1 ? sides.map(([entry]) => entry) : [];
}

/** The two units a Physics stem asks one value in ("in meters per second and in kilometers per hour") and the answer prints, or []. */
export function twoMeasures(measured, stem) {
  const asked = new Set([...String(stem ?? '').matchAll(/\bin\s+/gi)].map((match) => leadingUnit(String(stem).slice(match.index + match[0].length))?.unit).filter(Boolean));
  const units = [...new Set(measuredQuantities(measured).filter((entry) => entry.kind === 'number').map((entry) => entry.unit))].filter((unit) => unit && asked.has(unit));
  return units.length >= 2 ? units : [];
}
