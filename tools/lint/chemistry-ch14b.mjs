/**
 * Chemistry lints for the end-of-page rules the chapter 14 authors dropped
 * (November 30, 2026): rules that hold of the FINISHED page, which no gate
 * read, so each reader found them late. The same shape as the sibling
 * modules: each lint is a function of one page's text and its items
 * (`kind`, `params`, `inner`, `closed`, `index`, as lints-leaks.mjs
 * collects them) returning `[{ index, message }]`, and `CH14B_LINTS` names
 * each; `CH14B_LINTS_ON` lists the ones lints-leaks.mjs runs, each measured
 * on the whole book before it went on.
 *
 *   1. added-closing-undisclosed — a stem closing with an added "Enter …" or
 *      "Type …" sentence, under a footer that names no such departure for
 *      its part of the page (14.2's sixteen Practice fill-ins).
 *   2. selfcheck-answers-later-item — a keyed `selfcheck` whose reveal
 *      prints the key of a LATER graded item of its `###` group, beyond the
 *      one directly after it, which lints-leaks.mjs already holds, by that
 *      rule's matching and, for an equation key, the equation or its
 *      reverse (14.1's acid self-checks above the base fields).
 *   3. in-chapter-reference-without-section — "later in this chapter",
 *      "another chapter", "a later chapter", … with no section after it in
 *      its sentence (14.1's "later in this chapter", the chapter 14
 *      landing's "another chapter of this text"); chemistry-notation.mjs's
 *      `chapterWithoutSection` holds "the chapter on …" and "the
 *      earlier / later chapter".
 */
import { subjectOf } from '../lib/books.mjs';
import { gradedBlock } from './graded-block.mjs';
import { normalizeText } from '../../assets/js/lib/text/check-text.mjs';
import { equationCanon, equationMemberPrinted, printedEquations, reversedCanon, selfcheckForwardLeak } from './lints-leaks.mjs';
import { unresolvedReferences } from './chemistry-notation.mjs';

const labelOf = (item) => `${item.kind} (${String(item.params.question ?? '').slice(0, 40)}…)`;
const isKnowledgeCheckText = (text) => /^## Chapter \d+:/m.test(text) && !/^## Practice[ \t]*$/m.test(text);

/** The graded block's offsets (`## Practice`, or a Chapter Review page's two problem headings), or null. */
const practiceRange = gradedBlock;
/** Does the page call its graded block Practice? A Chapter Review page does not. */
const hasPractice = (text) => /^## Practice[ \t]*$/m.test(text);

// ---- 1. a sentence added to a stem, named by the footer ---------------------

/**
 * A sentence added after a source stem: one that opens "Enter …" or
 * "Type …" (the closing that says what to enter, `CHARGE_CLOSING`,
 * `ORDERING_CLOSING`, `CONFIGURATION_CLOSING`, `QUANTUM_CLOSING`,
 * `HYBRID_CLOSING`, `LOGARITHM_CLOSING`'s "Enter the pH."). The source never
 * writes either (no CNXML module of the pinned bundle has a sentence that
 * opens with "Enter"), so the sentence is the page's. The stem's first
 * sentence is the source's and is not read.
 */
export function addedClosing(question) {
  const sentences = String(question ?? '').trim().split(/(?<=[.?!])\s+/);
  return sentences.slice(1).find((s) => /^(?:Enter|Type) [a-z$“"]/.test(s)) ?? null;
}

/**
 * Does a footer clause (one `;`-separated clause of `Changes:`) name added
 * closing sentences? The book's words, tallied on the 58 pages that carry
 * one (November 30, 2026): "with a sentence added after each fill-in stem
 * saying what to enter", "each stem closed by a sentence naming what to
 * enter", "each stem closing with a sentence that names the unit to
 * enter", "each stem followed by a sentence naming the quantity and unit to
 * enter", "a sentence naming what to enter added where a stem leaves it
 * open", "each closing with a sentence on how to type the order", "each with
 * the sentence “Enter the reaction quotient.” added", "closing with the
 * comparison it asks for", "a sentence or question added naming what it
 * asks". So: a sentence or question, added (or closing, closed by, followed
 * by, ending with), saying what is asked (enter, name, ask, type, unit,
 * quantity, "says what"); or a quoted "Enter …" sentence.
 */
export function disclosesAddedClosing(clause) {
  const c = String(clause);
  if (/“(?:Enter|Type) [^”]*”/.test(c)) return true;
  if (/\b(?:closing|closes|closed) with the [^;,]{0,40}\b(?:it asks|asked)\b/.test(c)) return true;
  // The sentence and the word that adds it stand together: "a sentence
  // [naming what to enter] added", "added sentences", "closing with a
  // sentence", "closed by a sentence" — not "a closing period added to the
  // sentence that introduces the table" or "each bare value set in a
  // sentence that names the quantity" (9.1, 1.4), which add no sentence.
  return ADDED_SENTENCE.test(c)
    && /\benter\b|\bnam(?:e|es|ing)\b|\bask(?:s|ing)?\b|\btype\b|\bunits?\b|\bquantit(?:y|ies)\b|\b(?:says|saying) (?:what|which|how)\b/i.test(c);
}
const ADDED_SENTENCE = /\b(?:a|an|one|the|each) (?:closing )?(?:sentence|question)s?\b[^;,.]{0,60}?\badded\b|\badded (?:closing )?(?:sentence|question)s?\b|\b(?:closed|closing|closes|ending|ends|followed|given) (?:by|with|a|an) (?:(?:a|an|one|the) )?(?:added )?(?:closing )?(?:sentence|question)\b/;

/*
 * The "Draw …" closing of a self-check (December 11, 2026; checker of
 * 20.4, L3): the Lewis-structure half of an exercise asked in a self-check
 * under the same stem, closed "Draw the Lewis structure.", "Draw the Lewis
 * structures.", or "Draw the equation using Lewis structures." (20.1–20.4).
 * Unlike "Enter …", the source DOES write sentences that open "Draw" ("Draw
 * a Lewis structure, predict the molecular geometry by VSEPR, and determine
 * the hybridization of sulfur for the following: SO₂ molecule.", 8.2's lead-in,
 * restated as a self-check's last sentence), so the added one is read by
 * its shape: a self-check stem's LAST sentence, not its first, that opens
 * "Draw" and is a plain clause of at most nine words — lower-case words
 * and "Lewis", no comma, colon, formula, or "and" (every source "Draw"
 * sentence of the pinned bundle asks two things, or names its subject
 * with a comma, a colon, or a formula).
 */
const DRAW_CLOSING = /^Draw (?:[a-z]+|Lewis)(?: (?:[a-z]+|Lewis)){0,7}\.$/;
export function addedDrawClosing(item) {
  if (item.kind !== 'selfcheck') return null;
  const sentences = String(item.params?.question ?? '').trim().split(/(?<=[.?!])\s+/);
  const last = sentences.length > 1 ? sentences[sentences.length - 1] : '';
  return DRAW_CLOSING.test(last) && !/ and /.test(last) ? last : null;
}

/**
 * Does a footer clause name added "Draw …" closings? The book's words
 * (20.1–20.4): "closed with a sentence saying so (“Draw the Lewis
 * structure.”, …)", "its stem closing “Draw the equation using Lewis
 * structures.”", "its stem closing with a sentence saying so", "its stem
 * closing with a sentence saying to draw the structures". So: a quoted
 * “Draw …” sentence, or an added or closing sentence (as for "Enter …")
 * "saying so" or saying to draw, in a clause about a self-check, a Lewis
 * structure, or a drawing. An "Enter …" clause does not cover it: 20.4's
 * Practice clause named its added "Enter" sentences, and its two "Draw"
 * closings went undisclosed under it.
 */
export function disclosesAddedDrawClosing(clause) {
  const c = String(clause);
  if (/“Draw [^”]*”/.test(c)) return true;
  return ADDED_SENTENCE.test(c) && /\bsaying so\b|\b(?:saying|says) to draw\b|\bto draw\b/i.test(c) && /self-check|\bLewis\b|\bdraw/i.test(c);
}

/**
 * Which items a disclosing clause speaks of: 'practice' (it names the
 * Practice block, the end-of-section exercises, an exercise, or a part),
 * 'body' (a Check Your Learning or a worked example, and none of those), or
 * 'both' (neither, or both — "a sentence added after each stem that leaves
 * it open", 13.4).
 *
 * A Physics clause (December 23, 2026, Physics 1 gate rulings) names the
 * body's items "Check Your Understanding" and the practice groups as the
 * source does: Conceptual Questions, Problems, Additional Problems,
 * Challenge Problems. "The Check Your Understanding exercises" are the
 * body's, and a "Problem-Solving Strategy" box is no practice group.
 */
export function clauseScope(clause, subject = 'chemistry') {
  if (subject === 'physics') {
    const rest = String(clause).replace(/Check Your Understanding(?: (?:exercise|problem|question)s?)?/gi, 'CYU');
    const inPractice = PRACTICE_WORDS.test(rest) || /\bconceptual questions?\b|\bproblems?\b(?![- ]solving)/i.test(rest);
    const inBody = /\bCYU\b|\bworked examples?\b|\bthe (?:\w+ )?example\b/i.test(rest);
    return inPractice === inBody ? 'both' : inPractice ? 'practice' : 'body';
  }
  const practice = PRACTICE_WORDS.test(clause);
  const body = /Check Your Learning|\bworked examples?\b|\bthe (?:\w+ )?example\b/i.test(clause);
  if (practice && !body) return 'practice';
  if (body && !practice) return 'body';
  return 'both';
}

const PRACTICE_WORDS = /\bPractice\b|end-of-section|\bexercises?\b|\bknowledge check\b|\bevery fill-in\b|\b(?:lettered )?parts?\b/i;

/** The `Changes:` clauses of the page's footer, each `;`-separated clause on its own. */
export function footerClauses(text) {
  const footer = [...String(text).matchAll(/<small>[\s\S]*?<\/small>/g)].map((m) => m[0]).join(' ');
  const changes = footer.indexOf('Changes:');
  return changes === -1 ? [] : footer.slice(changes + 'Changes:'.length).split(';').map((c) => c.replace(/\s+/g, ' ').trim()).filter(Boolean);
}

/*
 * 1. A stem that closes with an added sentence is a departure, and the
 * footer names it (playbook "The footer", "It names every departure from
 * the source in one clause each"; "Stems", "The source stem stays
 * verbatim. What an item adds goes after it"). Read by part of the page:
 * the body's items (a worked example's Check Your Learning) and the
 * Practice block's (a Knowledge Check is all Practice) each need a clause
 * that names the sentences and speaks of that part, or of both (14.2's
 * clause sat inside the Check Your Learning clause and its sixteen Practice
 * fill-ins had none). One hit per part, at its first such item. The footer
 * is read clause by clause, not item by item: a clause that names the
 * sentences of some items of a part is taken for all of that part's.
 *
 * On a Physics page (December 23, 2026, Physics 1 gate rulings) the body's
 * items are its Check Your Understanding, and an item under a `##` heading
 * that is one of the source's groups is a practice item on a page with no
 * `## Practice` (the chapter's Additional and Challenge Problems). The
 * "Draw …" reading is Chemistry's: a Physics stem's last sentence "Draw the
 * reaction forces between the two blocks." is the source's own.
 */
const PHYSICS_GROUP = /^(?:Conceptual Questions|Problems|Additional Problems|Challenge Problems)$/i;
/** Is the `##` heading above `index` one of the source's exercise groups? */
const underPhysicsGroup = (src, index) => PHYSICS_GROUP.test([...src.slice(0, index).matchAll(/^## ([^\n]*?)[ \t]*$/gm)].at(-1)?.[1] ?? '');
export function addedClosingUndisclosed(text, items, filename = '') {
  const subject = subjectOf(filename);
  const physics = subject === 'physics';
  const src = String(text);
  if (!/<small>/.test(src)) return [];
  const range = practiceRange(src);
  const kc = isKnowledgeCheckText(src);
  const partOf = (index) => (kc || (range && index > range[0] && index < range[1]) || (physics && underPhysicsGroup(src, index)) ? 'practice' : 'body');
  const first = {};
  for (const item of items) {
    if (!addedClosing(item.params.question)) continue;
    const part = partOf(item.index);
    first[part] ??= item;
  }
  const clauses = footerClauses(src);
  const scopes = clauses.filter(disclosesAddedClosing).map((clause) => clauseScope(clause, subject));
  const check = physics ? 'Check Your Understanding' : 'Check Your Learning';
  const NAME = { body: `the ${check} items in the body`, practice: kc || (physics && !hasPractice(src)) ? 'the items' : 'the Practice items' };
  const CLAUSE = { body: `"with a sentence added after each stem naming the quantity to enter" in the ${check} clause`, practice: `"with a sentence added after each fill-in stem saying what to enter" in the ${physics && !hasPractice(src) && !kc ? 'exercises’' : 'Practice'} clause` };
  const hits = Object.entries(first)
    .filter(([part]) => !scopes.some((s) => s === 'both' || s === part))
    .map(([part, item]) => ({
      index: item.index,
      message: `${labelOf(item)}: ${NAME[part]} close with an added sentence (${JSON.stringify(addedClosing(item.params.question).slice(0, 50))}) and the footer names no such departure for them — add ${CLAUSE[part]} (playbook "The footer", "It names every departure from the source in one clause each")`,
    }));
  if (physics) return hits.sort((a, b) => a.index - b.index);
  // The "Draw …" closings of self-checks, read the same way by part, each
  // part needing a clause that names THOSE sentences (`disclosesAddedDrawClosing`).
  const firstDraw = {};
  for (const item of items) {
    if (!addedDrawClosing(item)) continue;
    firstDraw[partOf(item.index)] ??= item;
  }
  const drawScopes = clauses.filter(disclosesAddedDrawClosing).map((clause) => clauseScope(clause));
  for (const [part, item] of Object.entries(firstDraw)) {
    if (drawScopes.some((s) => s === 'both' || s === part)) continue;
    hits.push({
      index: item.index,
      message: `${labelOf(item)}: ${NAME[part]} include self-checks closing with an added sentence (${JSON.stringify(addedDrawClosing(item))}) and the footer names no such departure for them — add "its stem closing with a sentence saying so (“${addedDrawClosing(item)}”)" to that exercise's clause (playbook "The footer", "It names every departure from the source in one clause each")`,
    });
  }
  return hits.sort((a, b) => a.index - b.index);
}

// ---- 2. a reveal that answers a later item of its group ---------------------

/** The offset each item's `###` group starts at (the nearest `##` or `###` heading above it). */
function groupStarts(text) {
  return [...String(text).matchAll(/^#{2,3} [^\n]*$/gm)].map((m) => m.index);
}
const groupOf = (starts, index) => {
  let at = -1;
  for (const s of starts) if (s < index) at = s; else break;
  return at;
};

/** The normalized key and options of a graded item: a textin's members, a multiple choice's options. */
function labelsOf(item) {
  // An equation field's accept members are its own reaction written another
  // way, not labels of a closed set (November 30, 2026): read as words they
  // drop the arrow, so `H₃O⁺ ⇌ H⁺ + H₂O` would label another item's key.
  if (item.kind === 'textin') {
    const accept = item.params.answerForm === 'equation' ? [] : String(item.params.accept ?? '').split('|');
    return [item.params.answer, ...accept].map((s) => normalizeText(String(s ?? ''))).filter(Boolean);
  }
  if (item.kind === 'multiplechoice') return String(item.inner ?? '').split('\n').map((s) => normalizeText(s.replace(/\.$/, ''))).filter(Boolean);
  return [];
}

/**
 * Is `later`'s key a label of a closed set its group asks again — the key
 * or an option of ANOTHER graded item of the group ("bent", "tetrahedral",
 * "sp³", "left")? Such a key is a word of the group's vocabulary: a reveal
 * that prints it of one molecule or one system ("the HOH molecule is bent")
 * does not answer the item that asks it of another (7.6's VSEPR group,
 * 8.2's hybridization group, 13.2's direction items: 41 of the 42 first
 * hits). Read against the group's other items, never the page's.
 */
function isGroupLabel(later, others) {
  const key = normalizeText(String(later.params.answer ?? '').replace(/\.$/, ''));
  return Boolean(key) && others.some((other) => other !== later && labelsOf(other).includes(key));
}

/** The reveal of a selfcheck — its model answer and its rubric clauses — normalized, one line apart. */
function revealOf(sc) {
  return String(sc.inner ?? '').replace(/^[ \t]*===CHECKS===[ \t]*$/m, '').split('\n').map((line) => normalizeText(line)).join(' \n ');
}

/**
 * Does the reveal print, beside `later`'s key, the key of another graded
 * item of the group that differs from it? Then it lists the set's members —
 * 8.2's AB₃ self-check, "Trigonal planar, sp²; trigonal pyramidal … sp³;
 * T-shaped … sp³d" — and singles no item out: the textin form of the
 * distractor exception ("a reveal that prints a distractor beside the key is
 * a contrast and stands").
 */
function isContrast(sc, later, others) {
  const key = normalizeText(String(later.params.answer ?? '').replace(/\.$/, ''));
  const reveal = ` ${revealOf(sc)} `;
  return others.some((other) => {
    if (other === later || other.kind !== later.kind) return false;
    const otherKey = normalizeText(String(other.params.answer ?? '').replace(/\.$/, ''));
    return otherKey.length > 1 && otherKey !== key && reveal.includes(` ${otherKey} `);
  });
}

/** The equations a selfcheck's reveal prints (lints-leaks.mjs `printedEquations`). */
const revealEquations = (sc) => printedEquations(sc.inner);

/**
 * Does the reveal print the equation `later` (an equation text-recall item)
 * is keyed to, either way round? 14.1: the H₃O⁺-acid self-check's sample
 * `H₃O⁺ ⟶ H⁺ + H₂O` above the H₂O-base field keyed `H₂O + H⁺ ⟶ H₃O⁺` — the
 * same reaction read backwards, which whole-word matching cannot see. Its
 * species, coefficients, and sides are compared; states are not. Returns
 * null or `{ field, member, norm }`.
 */
export function equationLeak(sc, later) {
  if (later.kind !== 'textin' || later.params.answerForm !== 'equation') return null;
  const key = equationCanon(later.params.answer);
  if (!key) return null;
  const hit = revealEquations(sc).find((eq) => eq === key || eq === reversedCanon(key));
  if (hit) return { field: 'model answer', member: later.params.answer, norm: hit === key ? 'the same equation' : 'its reverse' };
  // An `accept` member is the key's reaction written another way (its other
  // arrow, or the water / H⁺ form of the transfer), searched for the same way.
  const member = equationMemberPrinted(sc.inner, later.params);
  return member ? { field: 'model answer', ...member } : null;
}

/**
 * Every pair (keyed `selfcheck`, later graded item) whose reveal prints the
 * later item's key, by `selfcheckForwardLeak`'s matching and exceptions (a
 * textin's graded spellings; a multiple choice's keyed option, not a count,
 * not printed by its own stem, and not beside a distractor the reveal also
 * prints), less a key that is a label of its group (`isGroupLabel`) and a
 * reveal that lists the group's keys (`isContrast`).
 * `scope`: 'group' — Practice (or a Knowledge Check) only, the same `###`
 * group; for the item directly after the self-check only the equation
 * reading is made, since lints-leaks.mjs's rule already holds its key as
 * words; 'page' — any later item of the page,
 * any group, body included (the measurement, not a lint; its labels are
 * read against the later item's own group). `labels: false` keeps the
 * label keys and the contrasts (the measurement before the narrowing).
 */
export function selfcheckLaterLeaks(text, items, { scope = 'group', labels = true } = {}) {
  const src = String(text);
  const range = isKnowledgeCheckText(src) ? [-1, src.length] : practiceRange(src);
  const inPractice = (index) => Boolean(range) && index > range[0] && index < range[1];
  const starts = groupStarts(src);
  const groupItems = (index) => items.filter((item) => groupOf(starts, item.index) === groupOf(starts, index));
  const hits = [];
  for (let k = 0; k < items.length; k += 1) {
    const sc = items[k];
    if (sc.kind !== 'selfcheck' || !sc.closed) continue;
    if (scope === 'group' && !inPractice(sc.index)) continue;
    for (let j = k + 1; j < items.length; j += 1) {
      const later = items[j];
      if (scope === 'group' && (!inPractice(later.index) || groupOf(starts, later.index) !== groupOf(starts, sc.index))) break;
      // The item directly after the self-check: lints-leaks.mjs holds its
      // key as words; it does not read an equation backwards, so that
      // reading is made here for the next item too.
      const nextInGroup = scope === 'group' && j === k + 1;
      const leak = (nextInGroup ? null : selfcheckForwardLeak(sc, later)) ?? equationLeak(sc, later);
      if (!leak) continue;
      if (labels && (isGroupLabel(later, groupItems(later.index)) || isContrast(sc, later, groupItems(later.index)))) continue;
      hits.push({ sc, later, between: j - k - 1, ...leak });
    }
  }
  return hits;
}

/*
 * 2. A keyed `selfcheck` whose reveal answers a LATER keyed item of the
 * group goes after that item, and the footer says so (playbook "Added
 * items", "A keyed `selfcheck` whose reveal answers a LATER keyed item of
 * the group goes after that item"; chemistry-inherited.md "A `selfcheck`'s
 * reveal never prints the key of the graded item after it").
 */
export function selfcheckAnswersLaterItem(text, items) {
  return selfcheckLaterLeaks(text, items).map((hit) => ({
    index: hit.later.index,
    message: `${labelOf(hit.later)}: its key ${JSON.stringify(hit.member)} is printed (as ${JSON.stringify(hit.norm)}) in the ${hit.field} of the selfcheck ${hit.between} item${hit.between === 1 ? '' : 's'} above it in its group — move the selfcheck to after this item and say so in the footer (playbook "Added items", "A keyed \`selfcheck\` whose reveal answers a LATER keyed item of the group goes after that item")`,
  }));
}

// ---- 3. a reference to another part of the book, resolved --------------------

/**
 * The references rule 9 resolves that `chapterWithoutSection` does not read:
 * "later in this chapter", "earlier in this chapter", "previously in this
 * chapter" ("… in the chapter", 2's landing); "another chapter" (13.1, the
 * chapter 14 landing); "a later / previous / preceding / next chapter"
 * (singular; `chapterWithoutSection` reads "an" and "the"); and "a later
 * section / module / part / topic of this chapter" (singular). Not read —
 * no one section to name: "later chapters", "subsequent chapters", "other
 * chapters", "this and subsequent chapters", "preceding sections of this
 * chapter", "previous modules of this chapter", "thus far in this chapter",
 * "throughout this chapter", "for most of this chapter", "later in the
 * text" (no chapter named).
 */
export const IN_CHAPTER_REFERENCE = /\b(?:later|earlier|previously)\s+in\s+(?:this|the)\s+chapter\b|\banother\s+(?:text\s+)?chapter\b(?!s)|\ba\s+(?:later|previous|preceding|next)\s+(?:text\s+)?chapter\b(?!s)|\b(?:a|an|the)\s+(?:later|earlier|previous|preceding|next|last|final)\s+(?:section|module|part|topic)\s+of\s+(?:this|the)\s+chapter\b/gi;

/*
 * 3. A reference to a whole chapter is resolved to the section meant: the
 * source's words stay and the section follows in parentheses, a link where
 * the page exists, "Section 14.4 Hydrolysis of Salts" in plain text where
 * it does not (playbook, "The section page, in order", rule 9, "A reference
 * to a whole chapter is resolved to the section meant"). Body, stems,
 * hints, model answers, captions, Source notes, and landings are read; the
 * footer, alts, and longdescs are not (`unresolvedReferences`).
 */
export function inChapterReferenceWithoutSection(text) {
  const src = String(text);
  // A reference resolved to this page — 13.2's "mentioned previously in this
  // chapter (earlier in this section)" — names the passage meant: it is on
  // the page. Read in the rest of the reference's sentence, as
  // `unresolvedReferences` reads "Section N.M".
  const sameSection = (index) => {
    const rest = src.slice(index);
    const end = rest.search(/[.?!](?=["”’)]?(?:\s|$))|\n/);
    return /\bthis section\b/i.test(end === -1 ? rest : rest.slice(0, end + 1));
  };
  return unresolvedReferences(text, IN_CHAPTER_REFERENCE).filter((hit) => !sameSection(hit.index)).map((hit) => ({
    index: hit.index,
    message: `"${hit.written}": a reference to another part of the book names the section meant — the source's words, then the section in parentheses, "later in this chapter ([Section N.M Title](…))", or "(Section N.M Title)" in plain text for a page not yet written (playbook "The section page, in order", rule 9, "A reference to a whole chapter is resolved to the section meant")`,
  }));
}

/*
 * 3b. next-section-reference-without-section — "the next section", "the
 * previous section", "the preceding section", "the following section" (and
 * "a …"), the source's reference to a neighbouring module, unresolved: rule
 * 9 has it name the section meant, "([Section 3.1 …](…))", or, where the
 * passage meant is on the same page (the source's "section" is a part of
 * this one), "(later in this section)" / "(earlier in this section)" (18.2's
 * "In the next section (later in this section), we will see how the Pidgeon
 * process …"). Read as rule 3 is, by `unresolvedReferences`: a "Section N.M"
 * or "this section" in the rest of the sentence resolves it; the footer,
 * alts, and longdescs are not read. Measured December 9, 2026; on since
 * December 13, 2026.
 */
export const NEXT_SECTION_REFERENCE = /\b(?:the|a)\s+(?:next|previous|preceding|following)\s+section\b(?!s)/gi;
export function nextSectionReferenceWithoutSection(text) {
  const src = String(text);
  const sameSection = (index) => {
    const rest = src.slice(index);
    const end = rest.search(/[.?!](?=["”’)]?(?:\s|$))|\n/);
    return /\bthis section\b/i.test(end === -1 ? rest : rest.slice(0, end + 1));
  };
  return unresolvedReferences(text, NEXT_SECTION_REFERENCE).filter((hit) => !sameSection(hit.index)).map((hit) => ({
    index: hit.index,
    message: `"${hit.written}": a reference to a neighbouring section names the section meant — "([Section N.M Title](…))", or, where the passage meant is on this page, "(later in this section)" / "(earlier in this section)" (playbook "The section page, in order", rule 9)`,
  }));
}

/*
 * 4. bullet-in-formula — the bullet U+2022 inside a chemical formula: a
 *    hydrate's dot is the raised dot U+00B7, "NaCH₃CO₂·3H₂O" (the source
 *    prints "NaCH 3 CO 2 •3H 2 O" in 14.6's printed 62; the formula field
 *    reads "·", and the bullet renders as a large disc). Read on the whole
 *    page text, stems and alt text included: a bullet between a formula's
 *    end (a letter, a digit, a subscript, a bracket) and its next part (a
 *    count or a capital).
 */
const BULLET_IN_FORMULA = /[A-Za-z0-9₀-₉)\]]\s?\u2022\s?\d*\s?[A-Z([]/g;
export function bulletInFormula(text) {
  return [...String(text).matchAll(BULLET_IN_FORMULA)].map((match) => ({
    index: match.index,
    message: `"${match[0]}": a hydrate's dot is the raised dot · (U+00B7), not the bullet • (U+2022) — "NaCH₃CO₂·3H₂O" (playbook "Formulas and equations": FeCl₃·2H₂O)`,
  }));
}

export const CH14B_LINTS = Object.freeze({
  'added-closing-undisclosed': addedClosingUndisclosed,
  'selfcheck-answers-later-item': selfcheckAnswersLaterItem,
  'in-chapter-reference-without-section': inChapterReferenceWithoutSection,
  'bullet-in-formula': bulletInFormula,
  'next-section-reference-without-section': nextSectionReferenceWithoutSection,
});

/*
 * Measured November 30, 2026 on the whole book (103 files: sections,
 * landings, Knowledge Checks, appendices). added-closing-undisclosed: 15
 * hits (14 a body's Check Your Learning closings the footer never named,
 * chapters 1–11, and 12.7's Practice), cleared by footer clauses, then 0.
 * Its "Draw …" reading (December 11, 2026): 17 added closings found, all in
 * chapter 20, 0 hits (20.4's two were disclosed after its checker's reading).
 * selfcheck-answers-later-item: 42 before the label and contrast narrowing
 * (7.6's VSEPR group, 8.2's hybridization groups, 13.2's direction items),
 * 0 after; its equation-or-reverse reading 2 (14.1, the acid self-checks
 * above the base fields), cleared by moving them, then 0. At scope 'page'
 * (the measurement) 5 more pairs, each read on its page the same day and
 * none a defect: 2.1's body Check Your Learning names the law a Practice
 * recall item keys (what a body does); 6.3 "2p" (a figure alt's "2p sub
 * y"), 8.1 "no" (a longdesc sentence opening "No"), 9.6 "b" (the option
 * letter "(b)"), and 12.3 "rate = k" (the first words of another reaction's
 * rate law) are chance matches. A sixth pair is the one to read.
 * in-chapter-reference-without-section: 12 ("later / earlier / previously in
 * this chapter" on chapters 1–8 and 13 and the chapter 2 landing), cleared
 * by naming the sections, then 0. All three on.
 */
/*
 * bullet-in-formula, measured December 1, 2026 on the whole book (and every
 * page of content/): 0 hits (06-buffers.md's one, NaCH₃CO₂•3H₂O, had already
 * been rewritten with ·). On.
 */
/*
 * next-section-reference-without-section, measured December 9, 2026 on the
 * book (chapter 18's drafts included): 8 hits, chapters 1–17 — 1.4 L144,
 * 3.2 L20, 3.4 L18, 5.3 L263, 10.4 L33, 11.4 L182 and L393, 17.3 L122;
 * 18.2's "(later in this section)" passes. Resolved December 13, 2026:
 * 1.4, 3.2, and 3.4 meant the neighbouring page (the section linked after
 * the source's words); 5.3, 10.4, 11.4 (twice), and 17.3 meant a passage of
 * the same page ("(later in this section)" / "(earlier in this section)").
 * 0 hits on the book. On.
 */
export const CH14B_LINTS_ON = Object.freeze(['added-closing-undisclosed', 'selfcheck-answers-later-item', 'in-chapter-reference-without-section', 'bullet-in-formula', 'next-section-reference-without-section']);
