/**
 * Rules of the Chemistry playbook that a consolidation turned into gates
 * (docs/briefs/consolidate.md, "Consolidating a whole document": before any
 * rewording, a rule a script could hold becomes a lint). Each is
 * `(text, items, filename) → [{ index, message }]`; `PAGE_LINTS` names each
 * and `PAGE_LINTS_ON` the ones on. The counts measured on the whole book
 * are recorded below.
 */
import { bookProfileOf, descriptionEnding as bookDescriptionEnding, isChapterLanding, reviewChapterOf, sectionOfPage } from '../lib/books.mjs';
import { shortcodes } from '../lib/content.mjs';

/*
 * 1. A stem that does not end as a sentence ends ("Stems", "Every stem ends
 *    with its punctuation"). A part that closes the stem takes a period:
 *    "…the following molecule? CH₄." — a formula, a state symbol's closing
 *    parenthesis, and a quoted statement included — and it takes it before
 *    an added "Enter …", "Type …", or "Sort …" sentence too (an added
 *    question — "In which direction …?" — is the checker's to read). The one exception is the
 *    playbook's: a part that is a bare number to be rounded or counted, alone
 *    or with one unit, or one span of arithmetic (1.5's "…to two significant
 *    figures: 0.436", "…measurement? 53 cm", "…significant figures. $628
 *    \times 342$"), where a period would read as part of the numeral. A
 *    number followed by more ("0.10 M HCl", "2-methylpropane", "3d") is no
 *    bare number. A self-check's question is `selfcheck-question-unpunctuated`
 *    (chemistry-ch15.mjs).
 */
const ENDS_AS_A_SENTENCE = /[.?!:][)”’"*]*\s*$/;
const NUMBER = String.raw`[−-]?\d[\d,.]*`;
// One span of arithmetic: digits and operators, and no letter outside a TeX
// command (`\times`, `\frac`) — `$K_c$` and `$\ce{…}$` are no numbers.
const ARITHMETIC = String.raw`\$(?:\\(?!ce\b|text\b)[A-Za-z]+|[^$A-Za-z\\])*\d(?:\\(?!ce\b|text\b)[A-Za-z]+|[^$A-Za-z\\])*\$`;
// …alone, or with one unit after it ("53 cm", "0.17 g/mL"; "1 butene" is a name).
const BARE_NUMBER_PART = new RegExp(String.raw`(?:^|[.?:]\s+)(?:${NUMBER}|${ARITHMETIC})(?:\s[^\s\d]\S{0,4})?$`);
const ADDED_SENTENCE_UNCLOSED = /[^.?!:)”’"*\s][)”’"*]*\s+(?:Enter|Type|Sort)\s/;
export function stemUnpunctuated(text, items) {
  const hits = [];
  for (const item of items) {
    if (item.kind === 'selfcheck') continue;
    const question = String(item.params?.question ?? '').trim();
    if (!question) continue;
    if (!ENDS_AS_A_SENTENCE.test(question) && !BARE_NUMBER_PART.test(question)) {
      hits.push({ index: item.index, message: `${item.kind}: its stem ends "…${question.slice(-30)}" with no punctuation — a part that closes the stem takes a period ("…the following molecule? CH₄."); only a bare number to be rounded or counted takes none` });
    }
    const added = ADDED_SENTENCE_UNCLOSED.exec(question);
    if (added) {
      hits.push({ index: item.index, message: `${item.kind}: "…${question.slice(Math.max(0, added.index - 20), added.index + added[0].length + 12)}…" — the part before an added sentence takes its period first ("…the following molecule? CH₄. Enter …")` });
    }
  }
  return hits;
}

/** The description of a frontmatter block, its folded lines joined. */
export function descriptionOf(front) {
  const field = /^description:[ \t]*(?:[>|][-+]?[ \t]*\n)?((?:.*\n?)(?:^[ \t]+.*\n?)*)/m.exec(front);
  return (field?.[1] ?? '').replace(/\s+/g, ' ').trim().replace(/^["']|["']$/g, '');
}

/*
 * 2. A section page's description closes with where it comes from: "—
 *    adapted from OpenStax Chemistry 2e, Section N.M.", N.M the numbers of
 *    its folder and its file ("The section page, in order", rule 9). The
 *    source is the page's own book's: "OpenStax University Physics Volume 1"
 *    on a Physics 1 page (December 23, 2026, Physics 1 gate rulings).
 */
export function descriptionEnding(text, items, filename = '') {
  const section = sectionOfPage(filename);
  // A fragment with no front matter is a test's, not a page: `validate`
  // refuses a page without one.
  const front = /^---\n([\s\S]*?)\n---/.exec(text)?.[1];
  if (!section || front === undefined) return [];
  const description = descriptionOf(front);
  const ending = bookDescriptionEnding(bookProfileOf(filename), section);
  if (description.endsWith(ending)) return [];
  return [{ index: 0, message: `the frontmatter description does not end "${ending}"` }];
}

/*
 * 3. A section page's first figure, and only it, is `eager="true"`: it is
 *    in the first screen, and a lazy image there arrives late (rule 9). A
 *    chapter's landing (`NN-…/_index.md`) is read the same way: chapter
 *    19's landing opened with a lazy chapter-opening photo and nothing said
 *    so (December 10, 2026). A redrawn graph (`apfigure`) has no eager
 *    parameter: on a page that opens with one, the first raster after it is
 *    still the eager figure. A Chapter Review page is read as a section is.
 */
export function firstFigureNotEager(text, items, filename = '') {
  if (!sectionOfPage(filename) && !isChapterLanding(filename) && reviewChapterOf(filename) === null) return [];
  const [first, ...later] = [...shortcodes(text, 'mediafigure')].sort((a, b) => a.index - b.index);
  if (!first) return [];
  const hits = later.filter((figure) => figure.params.eager === 'true')
    .map((figure) => ({ index: figure.index, message: `mediafigure ${figure.params.src ?? ''}: eager="true" on a figure that is not the page's first — only the first is eager` }));
  if (first.params.eager !== 'true') hits.unshift({ index: first.index, message: `mediafigure ${first.params.src ?? ''}: the page's first figure is not eager="true"` });
  return hits;
}

/*
 * 4. An item identified only by formatting is also named in words ("Stems"):
 *    a stem that underlines its item keeps the `<u>` and names the words the
 *    `<u>` holds in a sentence of its own — 1.1's "(The underlined item is
 *    “Ni powder”.)", 4.2's "(The underlined atom is N.)" before the closing.
 */
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export function underlinedItemUnnamed(text, items) {
  const hits = [];
  for (const item of items) {
    const question = String(item.params?.question ?? '').trim();
    for (const [, inner] of question.matchAll(/<u>(.*?)<\/u>/g)) {
      if (!new RegExp(String.raw`\(The underlined \w+ is “?${escape(inner)}”?\.\)`).test(question)) {
        hits.push({ index: item.index, message: `${item.kind}: its stem underlines "${inner}" and does not name it in words — add "(The underlined item is “${inner}”.)"` });
      }
    }
  }
  return hits;
}

/*
 * 5. A select-the-term multiple choice is a question and never opens with a
 *    blank ("Added items", "Where no cloze is unique"): "________ discovered
 *    that…" reads aloud as nothing.
 */
export function choiceOpensWithBlank(text, items) {
  return items.filter((item) => item.kind === 'multiplechoice' && /^\s*_{2,}/.test(String(item.params?.question ?? '')))
    .map((item) => ({ index: item.index, message: 'multiplechoice: its stem opens with a blank — a select-the-term item is a question ("Which … does the following statement describe?" or "Which …?"), never opened by a blank' }));
}

/*
 * 6. A tilde that means "about" before a math span goes inside the span
 *    ("Notation"): `(${\sim}10^{-3}$ mol)`, never `(~$10^{-3}$ mol)`, where
 *    the line can break between them. `~~` (struck text) is not read.
 */
export function tildeOutsideMath(text) {
  const hits = [];
  for (const match of String(text).matchAll(/(?<!~)[~∼] ?\$(?!\$)/g)) {
    hits.push({ index: match.index, message: `"${String(text).slice(match.index, match.index + 16)}…": a tilde that means "about" goes inside the math span, \`\${\\sim}10^{-3}$\`` });
  }
  return hits;
}

/*
 * 7. An equation key printed with ⇌ whose reactants hold a strong acid or
 *    the hydroxide ion lists its one-way writing in `accept` ("Formulas and
 *    equations"): the grader answers a one-way arrow on a ⇌ key with "this
 *    reaction does not go to completion", which is false of a proton
 *    transfer from HBr or to OH⁻ (14.1's two H₂PO₄⁻ items). The six strong
 *    acids are the ones 14.3's table lists; a solid hydroxide is no
 *    reactant here — its dissolution is an equilibrium (15.1).
 */
const STRONG_REACTANTS = new Set(['HClO₄', 'HCl', 'HBr', 'HI', 'HNO₃', 'H₂SO₄', 'OH⁻']);
export function strongReactantArrow(text, items) {
  const hits = [];
  for (const item of items) {
    const answer = String(item.params?.answer ?? '');
    if (item.kind !== 'textin' || item.params?.answerForm !== 'equation' || !answer.includes('⇌')) continue;
    const strong = answer.split('⇌')[0].split(' + ')
      .map((species) => species.trim().replace(/^\d+/, '').replace(/\((?:s|l|g|aq)\)$/, ''))
      .find((species) => STRONG_REACTANTS.has(species));
    if (!strong) continue;
    const oneWay = answer.replace('⇌', '⟶');
    if (!String(item.params?.accept ?? '').split('|').map((member) => member.trim()).includes(oneWay)) {
      hits.push({ index: item.index, message: `textin: its equation key is printed with ⇌ and ${strong} is a reactant — list the one-way writing in accept ("${oneWay}"), or the grader tells a learner who types it that the reaction does not go to completion` });
    }
  }
  return hits;
}

/*
 * 8. A formula key that carries a mass number closes its stem with the
 *    sentence that says how the numbers are typed ("Shape rows", the
 *    `nuclide` row): with its atomic number, "Type the mass number, then the
 *    atomic number after an underscore, before the symbol: ^14_6C."; with
 *    the mass number alone, "Type the mass number before the symbol, as in
 *    14C." Where carbon-14 is the key, the example is another nuclide in
 *    the same writing. Read: a `textin` with `answerForm="formula"` whose
 *    key opens with superscript digits.
 */
const NUCLIDE_BOTH = 'Type the mass number, then the atomic number after an underscore, before the symbol: ^14_6C.';
const NUCLIDE_MASS = 'Type the mass number before the symbol, as in 14C.';
// A particle keyed alone ("add the missing species", 21.2: ¹₀n, ⁰₋₁e, ⁰₊₁e) is a nuclide here too.
const NUCLIDE_KEY = /^([⁰¹²³⁴-⁹]+)([₊₋]?[₀-₉]*)([A-Z][a-z]?|[npeαβγ])/;
const plainDigits = (digits) => [...digits].map((d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(d) !== -1 ? '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(d) : '₀₁₂₃₄₅₆₇₈₉'.indexOf(d)).join('');
export function nuclideClosing(text, items) {
  const hits = [];
  for (const item of items) {
    if (item.kind !== 'textin' || item.params?.answerForm !== 'formula') continue;
    const key = NUCLIDE_KEY.exec(String(item.params?.answer ?? ''));
    if (!key) continue;
    const [mass, atomic, symbol] = [plainDigits(key[1]), plainDigits(key[2]), key[3]];
    const question = String(item.params?.question ?? '').trim();
    const sentence = atomic ? NUCLIDE_BOTH : NUCLIDE_MASS;
    let sound = question.endsWith(sentence);
    if (mass === '14' && symbol === 'C') {
      // The example would print the key: another nuclide, in the same writing.
      const other = atomic
        ? /Type the mass number, then the atomic number after an underscore, before the symbol: \^(\d+)_(\d+)([A-Z][a-z]?)\.$/.exec(question)
        : /Type the mass number before the symbol, as in (\d+)()([A-Z][a-z]?)\.$/.exec(question);
      sound = Boolean(other) && !(other[1] === '14' && other[3] === 'C');
    }
    if (!sound) {
      hits.push({ index: item.index, message: `textin: its key ${item.params.answer} carries a mass number${atomic ? ' and an atomic number' : ''}, and its stem does not end "${sentence}"${mass === '14' && symbol === 'C' ? ' with another nuclide as the example (carbon-14 is the key)' : ''}` });
    }
  }
  return hits;
}

/*
 * 9. `## Key terms` is a list with one bullet per term, "- **term** —
 *    definition." ("The section page, in order", rule 7). The Physics
 *    specimen wrote a Markdown definition list ("**term**" over ":
 *    definition") and passed: every other Key-terms rule reads bullets, and
 *    read none. Anything else in the section is reported, once a page, with
 *    how many blocks differ; an empty section too. A `*Source note:*`
 *    paragraph stands after the list.
 */
const KEY_TERM_ENTRY = /^- \*\*.+?\*\*[^\n—]*— \S/;
export function keyTermsForm(text) {
  const heading = /^## Key terms[ \t]*$/m.exec(text);
  if (!heading) return [];
  const after = heading.index + heading[0].length;
  const end = /^(?:#{1,2} |---[ \t]*$|<small>)/m.exec(text.slice(after));
  const section = text.slice(after, end ? after + end.index : text.length);
  // A block runs to a blank line or to the next bullet.
  const blocks = [...section.matchAll(/^[^\n]*\S[^\n]*(?:\n(?!- )[^\n]*\S[^\n]*)*/gm)]
    .filter((block) => !/^\*Source note:\*/.test(block[0]));
  const form = 'the section is a list, one `- **term** — definition.` per term';
  if (!blocks.length) return [{ index: heading.index, message: `Key terms: the section holds no entry — ${form}` }];
  const other = blocks.filter((block) => !KEY_TERM_ENTRY.test(block[0]));
  if (!other.length) return [];
  return [{ index: after + other[0].index, message: `Key terms: ${JSON.stringify(other[0][0].slice(0, 50))} is no entry of the list (${other.length} of ${blocks.length} blocks) — ${form}` }];
}

export const PAGE_LINTS = Object.freeze({
  'key-terms-form': keyTermsForm,
  'nuclide-closing': nuclideClosing,
  'stem-unpunctuated': stemUnpunctuated,
  'description-ending': descriptionEnding,
  'first-figure-not-eager': firstFigureNotEager,
  'underlined-item-unnamed': underlinedItemUnnamed,
  'choice-opens-with-blank': choiceOpensWithBlank,
  'tilde-outside-math': tildeOutsideMath,
  'strong-reactant-arrow': strongReactantArrow,
});

/*
 * Measured December 1, 2026 on the 78 section pages and four Knowledge
 * Checks of the book. stem-unpunctuated: 28 — 6.5's six isoelectronic
 * choices, 9.4's seven diffusion choices, and 14.5's five concentration
 * choices (each a part that closes its stem, given its period); 14.7's two
 * quoted statements (the period inside the closing quotation mark); 1.5's
 * four "(to two significant figures)" and 1.6's four stems whose
 * parenthesis ran into the added sentence (a period after the parenthesis,
 * as 15.1's were ruled) — each page's footer says so; 1.5's 26 bare numbers
 * are the exception; then 0. description-ending 0. first-figure-not-eager
 * 0, no page with a second eager figure. All three on.
 *
 * Measured December 2, 2026, the 12–15 block's consolidation, on the 78
 * section pages and five Knowledge Checks: underlined-item-unnamed 0 (1.1's
 * four underlined items and 4.2's four underlined atoms each name it in
 * words), choice-opens-with-blank
 * 0, tilde-outside-math 0. All three on.
 *
 * Measured December 2, 2026, with chapter 16's first run, on the same pages
 * before the fix: strong-reactant-arrow 2 (14.1's H₂PO₄⁻ with HBr and with
 * OH⁻; the 12–15 check's HSO₃⁻ with HI already listed its one-way arrow);
 * both given the arrow in accept, then 0. On.
 *
 * Measured December 4, 2026, the 15–17 block's consolidation, on every page
 * of the book: nuclide-closing 0 (2.3's four ions keyed with a mass number
 * and 2.5's four isotopes keyed with both numbers each close with their
 * sentence). On.
 *
 * Widened December 10, 2026 (chapter 19's lessons): first-figure-not-eager
 * reads the chapter landings too. Measured on the 19 landings: 0 (each
 * opens with its eager chapter photo; chapter 8's second figure is lazy).
 * On as widened.
 *
 * Measured December 23, 2026 (Physics 1 pilot), on every Key terms section of
 * the book: key-terms-form 0 in 109 sections
 * (766 entries and 11 Source notes). On, for Chemistry and Physics.
 */
export const PAGE_LINTS_ON = Object.freeze(['stem-unpunctuated', 'description-ending', 'first-figure-not-eager',
  'underlined-item-unnamed', 'choice-opens-with-blank', 'tilde-outside-math', 'strong-reactant-arrow', 'nuclide-closing', 'key-terms-form']);
