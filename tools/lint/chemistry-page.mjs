/**
 * Rules of the Chemistry playbook that a consolidation turned into gates
 * (docs/briefs/consolidate.md, "Consolidating a whole document": before any
 * rewording, a rule a script could hold becomes a lint). Each is
 * `(text, items, filename) → [{ index, message }]`; `PAGE_LINTS` names each
 * and `PAGE_LINTS_ON` the ones on. The counts measured on the whole book
 * are recorded below.
 */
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

/*
 * 2. A section page's description closes with where it comes from: "—
 *    adapted from OpenStax Chemistry 2e, Section N.M.", N.M the numbers of
 *    its folder and its file ("The section page, in order", rule 9).
 */
const SECTION_PAGE = /physical-sciences\/chemistry\/(\d\d)-[^/]+\/(\d\d)-[^/]+\.md$/;
export function descriptionEnding(text, items, filename = '') {
  const page = SECTION_PAGE.exec(String(filename).split('\\').join('/'));
  // A fragment with no front matter is a test's, not a page: `validate`
  // refuses a page without one.
  const front = /^---\n([\s\S]*?)\n---/.exec(text)?.[1];
  if (!page || front === undefined) return [];
  const field = /^description:[ \t]*(?:[>|][-+]?[ \t]*\n)?((?:.*\n?)(?:^[ \t]+.*\n?)*)/m.exec(front);
  const description = (field?.[1] ?? '').replace(/\s+/g, ' ').trim().replace(/^["']|["']$/g, '');
  const ending = `— adapted from OpenStax Chemistry 2e, Section ${Number(page[1])}.${Number(page[2])}.`;
  if (description.endsWith(ending)) return [];
  return [{ index: 0, message: `the frontmatter description does not end "${ending}"` }];
}

/*
 * 3. A section page's first figure, and only it, is `eager="true"`: it is
 *    in the first screen, and a lazy image there arrives late (rule 9).
 */
export function firstFigureNotEager(text, items, filename = '') {
  if (!SECTION_PAGE.test(String(filename).split('\\').join('/'))) return [];
  const [first, ...later] = [...shortcodes(text, 'mediafigure')].sort((a, b) => a.index - b.index);
  if (!first) return [];
  const hits = later.filter((figure) => figure.params.eager === 'true')
    .map((figure) => ({ index: figure.index, message: `mediafigure ${figure.params.src ?? ''}: eager="true" on a figure that is not the page's first — only the first is eager` }));
  if (first.params.eager !== 'true') hits.unshift({ index: first.index, message: `mediafigure ${first.params.src ?? ''}: the page's first figure is not eager="true"` });
  return hits;
}

export const PAGE_LINTS = Object.freeze({
  'stem-unpunctuated': stemUnpunctuated,
  'description-ending': descriptionEnding,
  'first-figure-not-eager': firstFigureNotEager,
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
 */
export const PAGE_LINTS_ON = Object.freeze(['stem-unpunctuated', 'description-ending', 'first-figure-not-eager']);
