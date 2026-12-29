/**
 * Leak and notation lints — the rules landed from the September 22, 2026
 * probe pass over the life-sciences corpus (Anatomy and Physiology chapters
 * 1–2 and their re-review, which found about 80 defects the per-section
 * checkers had passed, most of them one of the shapes below).
 *
 * lintLeaks(src, filename?) → { errors }
 *
 * A second module beside lints.mjs, run by `npm run lint` (lint-all.mjs),
 * in the same error format (`L<line>: <message>`) and with the same policy:
 * every rule is an error, and each landed with the corpus clean.
 *
 *   - an HTML character reference in a shortcode param (every book)
 *   - a chemical formula or ion in ASCII instead of Unicode sub/superscripts
 *     (life sciences, and Chemistry with the whole periodic table)
 *   - a `textin` key printed by the item directly above it in a Practice
 *     group or Knowledge Check — its stem, its options, or its hint (every
 *     book)
 *   - a root or derivative of a `textin` key in its own hint (every book)
 *   - an acronym cloze whose stem spells the acronym out right before the
 *     blank (every book)
 *   - a `multiplechoice` hint that prints the keyed option (life sciences)
 *
 * Landed September 23, 2026, each with the corpus clean (measured over every
 * book, every hit read; tools/lint/lints-leaks.test.mjs has the fixtures):
 *
 *   - a `textin` keyed to a number, a number word, or a number with a unit
 *     (every book; 1 hit, 1 true, Microbiology 26.2's tetanus-booster CYU)
 *   - a `selfcheck` hint that restates two or more of its own rubric
 *     clauses (every book; 1 hit, 1 true, Biology 32.1's flower whorls)
 *   - a `textin` hint that says "not X" where X is a graded spelling, or
 *     "not the … abbreviation" beside an abbreviation accept (every book;
 *     0 hits — the one known case, Microbiology 19.3's HLA, was fixed first)
 *
 * Landed October 16, 2026, with the corpus clean:
 *
 *   - a `selfcheck` model answer or rubric clause that prints the key of
 *     the graded item directly below it (every book; 12 hits, all read and
 *     all true, fixed by reordering within their objective groups — 8
 *     Biology pages, 4 Microbiology; "any later item" measured 151 and was
 *     rejected)
 *
 * Landed November 9, 2026, with Chemistry 2e pinned and no page yet authored
 * (so the corpus is clean by construction; the fixtures are the cases):
 *
 *   - a formula set by hand inside math — `H_2O` (italic, as variables),
 *     `\text{H}_2\text{O}`, `\mathrm{H_2O}` — where the book writes
 *     `\ce{H2O}` (Chemistry)
 *
 * Landed November 12, 2026, from the readings of Chemistry chapter 4 (each
 * fixed on its page by hand first; chapters 1–4 swept clean):
 *
 *   - a footer that prints a graded item's key: a measured fill-in's key of
 *     three or more significant figures as the key or its display writes
 *     it, or a formula or equation key (Chemistry; 4.3's "18.86")
 *   - a `###` heading under `## Practice` that ends with a period (every
 *     book: the objectives callout keeps the source's period, the heading
 *     drops it)
 *   - a unit set inside a stem's math after a power of ten,
 *     `$1.00 \times 10^{3}\ \text{kg}$` (Chemistry; an answer display is
 *     not a stem)
 *
 * Landed November 16, 2026: the checks chapters 5 and 6 left on the
 * playbook's open list, each a defect a reader caught and no gate could
 * (Chemistry; the readings are in chemistry-readings.mjs and tools/lib, the
 * measurements in docs/history/chemistry.md, "The chapter 5 and 6 lints"):
 *
 *   - a negative key under "how much heat is produced / released / evolved"
 *     (5.2's benzene, −39.0), and a hint on such an item that leads to a
 *     negative number (0 hits: chapter 5's fix pass had cleared them)
 *   - an answer display whose unit is not the unit the closing asks for (246
 *     closings, 230 read; 1 hit, 1.6's "in feet" over ft/cubit, fixed)
 *   - a colour keyed to light outside the visible range (6.1's cesium line)
 *   - a subshell label with an italic shell number, `$n$s` (0 hits)
 *   - a bare `f` or `i` subscript in math, `E_f` (0 hits)
 *   - a hyphen where the source means a dash: before a word that opens a
 *     clause, or between the numbers of a unit range (0 hits)
 *   - "Table N.M" or "Figure N.M" outside the footer and Source notes (0 hits)
 *   - a configuration in a figure description that does not hold its
 *     element's electrons (124 read; 1 miscount, 6.4's curium, which is the
 *     source figure's own and is quoted by the page's Source note)
 *   - a rubric clause of three or more words repeated in the footer or a
 *     Source note (0 hits; 6.1's footer had said "outside the visible range")
 */
import path from 'node:path';
import { bookKeyOf, blankPreservingOffsets, maskCode, mathSpans, shortcodes, SHORTCODE_PARAMS } from '../lib/content.mjs';
import { bookProfileOf, reviewChapterOf, sectionOfPage, subjectOf } from '../lib/books.mjs';
import { strictTextProblems } from '../lib/katex.mjs';
import { strayDollarHits } from './stray-dollar.mjs';
import { exactPinHits, exactPinInScope } from './exact-pin.mjs';
import { figureHyphenHits, figureHyphenInScope } from './figure-hyphen.mjs';
import { figureUprightHits, uprightVariableInScope } from './figure-upright-variable.mjs';
import { sourceNoteFormHits, sourceNoteSpans } from './source-note-form.mjs';
// The real textin grading normalizer, so a "printed key" here means printed
// in exactly the sense check-text.mjs would grade a retyped copy of it.
import { foldedForms, matchesForm, normalizeText } from '../../assets/js/lib/text/check-text.mjs';
import { chemCanon, hasFractionalCoefficient, readSpecies } from '../../assets/js/lib/text/check-chem.mjs';
import { isConfiguration } from '../../assets/js/lib/text/check-config.mjs';
import { isCellSchematic } from '../../assets/js/lib/text/check-cell.mjs';
import { isPossibleSet, isQuantumSet, readQuantum } from '../../assets/js/lib/text/check-quantum.mjs';
import { chemSpans } from '../verify/verify-replay.mjs';
import { amountHintProblem, heatAsk, isNegativeKey } from '../lib/heat-ask.mjs';
import { askedUnit, shownUnit, showsAskedUnit } from '../lib/item-units.mjs';
import { isWordRun, readWords } from '../lib/rubric-run.mjs';
import { cePrinted } from '../lib/keyed-units.mjs';
import { CH12_LINTS, CH12_LINTS_ON } from './chemistry-ch12.mjs';
import { CH12C_LINTS, CH12C_LINTS_ON } from './chemistry-ch12c.mjs';
import { CH13_LINTS, CH13_LINTS_ON } from './chemistry-ch13.mjs';
import { CH13B_LINTS, CH13B_LINTS_ON, CH13B_LINTS_LIFE_SCIENCES } from './chemistry-ch13b.mjs';
import { CH14_LINTS, CH14_LINTS_ON } from './chemistry-ch14.mjs';
import { CH14B_LINTS, CH14B_LINTS_ON } from './chemistry-ch14b.mjs';
import { CH15_LINTS, CH15_LINTS_ON } from './chemistry-ch15.mjs';
import { CH14C_LINTS, CH14C_LINTS_ON } from './chemistry-ch14c.mjs';
import { CH16_LINTS, CH16_LINTS_ON } from './chemistry-ch16.mjs';
import { CH17_LINTS, CH17_LINTS_ON } from './chemistry-ch17.mjs';
import { CH17B_LINTS, CH17B_LINTS_ON, CH17B_LINTS_EVERY_BOOK } from './chemistry-ch17b.mjs';
import { CH18_LINTS, CH18_LINTS_ON } from './chemistry-ch18.mjs';
import { CH18B_LINTS, CH18B_LINTS_ON } from './chemistry-ch18b.mjs';
import { CH19_LINTS, CH19_LINTS_ON } from './chemistry-ch19.mjs';
import { CH20_LINTS, CH20_LINTS_ON } from './chemistry-ch20.mjs';
import { CH21_LINTS, CH21_LINTS_ON } from './chemistry-ch21.mjs';
import { CH21B_LINTS, CH21B_LINTS_ON } from './chemistry-ch21b.mjs';
import { CONSOLIDATION_C_LINTS, CONSOLIDATION_C_LINTS_ON } from './chemistry-consolidation-c.mjs';
import { CONSOLIDATION_B_LINTS, CONSOLIDATION_B_LINTS_ON } from './chemistry-consolidation-b.mjs';
import { CONSOLIDATION_A_LINTS, CONSOLIDATION_A_LINTS_ON } from './chemistry-consolidation-a.mjs';
import { CONSOLIDATION_D_LINTS, CONSOLIDATION_D_LINTS_ON } from './chemistry-consolidation-d.mjs';
import { LINK_LINTS, LINK_LINTS_ON } from './chemistry-links.mjs';
import { DISPLAY_SIGN_LINTS, DISPLAY_SIGN_LINTS_ON } from './chemistry-display-sign.mjs';
import { SOURCE_NOTE_LINTS, SOURCE_NOTE_LINTS_ON } from './chemistry-source-note.mjs';
import { PAGE_LINTS, PAGE_LINTS_ON } from './chemistry-page.mjs';
import { closingUnitHits } from './physics-closing-unit.mjs';
import { physicsCh09Hits } from './physics-ch09.mjs';
import { physicsFormsBHits } from './physics-forms-b.mjs';
import { physicsFormHits } from './physics-forms.mjs';
import { cutClauseHits, physicsPageFormHits, purposeClauseHits } from './physics-page-form.mjs';
import { physicsPageKeyHits, plainLongKey } from './physics-page-keys.mjs';
import { runsOnPhysics } from './physics-rulings.mjs';
import { physicsBoxHits } from './physics-boxes.mjs';
import { runsOnReviewPage } from './physics-review-rulings.mjs';
import { REVIEW_LINTS } from './physics-review.mjs';
import { gradedBlock } from './graded-block.mjs';
import { CONSISTENCY_LINTS, consistencyRuns } from './consistency.mjs';
import { bareGreekMath, bareProportionality, chapterWithoutSection, bareSigmaPi, crowdedFractionRows, ungroupedNumberBeforeUnit, britishSpellingAndStraightApostrophes, italicOrbitalLetters, minusAsBond, minusAsGroupBond, overlappingRubricClauses, plainAnswerDisplays, straightApostrophes, greekOutsideMathInGradedItems } from './chemistry-notation.mjs';
import {
  chapterLandingLinks, choiceSelfcheckStems, colourOutsideVisible, dashHyphens, dataFiguresNoteVariants, DATA_FIGURES_NOTE, italicDescriptiveSubscripts,
  miscountedConfigurations, proseOnly, sourceNumberReferences, subshellLabelSlips,
} from './chemistry-readings.mjs';

/**
 * The list of members an ordering's stem prints in the key's order or its
 * exact reverse, or null. Either way the stem answers the item: the key's
 * order is retyped with < between the members, the reverse with > (6.5's
 * "list the following atoms in order of increasing radius: Mg, Ca, Rb, Cs"
 * and "…ions …: K⁺, Ca²⁺, Al³⁺, Si⁴⁺", the consistency reading of chapter 6).
 */
export function orderingStemAnswers(question, answer) {
  const key = chemCanon(answer, 'ordering');
  if (!key) return null;
  const reversed = key.split(' < ').reverse().join(' < ');
  return chemSpans(String(question ?? ''), 'ordering').find((span) => {
    const listed = chemCanon(span.replace(/\s*,\s*/g, ' < ').replace(/\s*>\s*/g, ' < '), 'ordering');
    return listed === key || listed === reversed;
  }) ?? null;
}

/** The sentence an electron configuration's stem closes with (Chemistry 6.4; lint). */
export const CONFIGURATION_CLOSING = 'Type each subshell followed by its number of electrons, with a space between subshells.';
/** The sentence an ordering's stem closes with (Chemistry 6.5; lint). */
export const ORDERING_CLOSING = 'Type the symbols in the order you rank them, separated by <.';
/**
 * The sentence a cell schematic's stem closes with (Chemistry 17.2; lint):
 * this one where the stem already omits concentrations ("Omitting solute
 * concentrations …"), and otherwise `CELL_CLOSING_LONG`.
 */
export const CELL_CLOSING = 'Type | for a single line and || for the double line.';
export const CELL_CLOSING_LONG = 'Type | for a single line and || for the double line, and leave out concentrations.';
/** Why a cell schematic's stem does not close as the lint asks, or null. */
export function cellClosingProblem(question) {
  const text = String(question ?? '').trim();
  const long = text.endsWith(CELL_CLOSING_LONG);
  const short = text.endsWith(CELL_CLOSING);
  if (!long && !short) return `close the stem "${CELL_CLOSING_LONG}" (or "${CELL_CLOSING}" where the stem already says to omit concentrations)`;
  if (short && !/concentration/i.test(text.slice(0, -CELL_CLOSING.length))) return `the stem says nothing of concentrations — close it "${CELL_CLOSING_LONG}"`;
  return null;
}
/**
 * An element of a cell schematic's key that the stem never prints, or null.
 * A graded schematic whose key carries an inert electrode the reaction does
 * not show (17.2's Check Your Learning keyed Pt(s) under a stem that named
 * no electrode) asks the learner to guess it: the stem names it, as the
 * source's exercise does ("using platinum as an inert electrode as needed").
 */
const ELEMENT_NAMES = { Pt: /\bplatinum\b/i, C: /\b(?:graphite|carbon)\b/i, Au: /\bgold\b/i, Pd: /\bpalladium\b/i };
export function cellUnnamedElement(question, answer) {
  const stem = String(question ?? '').replace(/\((?:s|l|g|aq)\)/g, '');
  const printed = new Set(stem.match(/[A-Z][a-z]?/g) || []);
  const keyed = String(answer ?? '').replace(/\((?:s|l|g|aq)\)/g, '').match(/[A-Z][a-z]?/g) || [];
  return keyed.find((symbol) => !printed.has(symbol) && !(ELEMENT_NAMES[symbol] && ELEMENT_NAMES[symbol].test(stem))) || null;
}
/**
 * The sentence a set of quantum numbers' stem closes with (Chemistry 6.3;
 * lint). Plain letters, not math: a `textin` stem takes no `$` (the
 * shortcode and the lint refuse it), so mₗ and mₛ are the Unicode
 * subscripts the page's rubrics already print.
 */
export const QUANTUM_CLOSING = 'Type the four values in the order n, l, mₗ, mₛ, separated by spaces.';

/**
 * The sentence a hybridization label's text-in closes with (Chemistry
 * chapter 8; lint): the field has no typing guide and a learner's keyboard
 * has no superscript. It names no label.
 */
export const HYBRID_CLOSING = 'Type any superscript as an ordinary number.';
/** The labels a hybridization key may be, in the book's print. */
export const HYBRID_KEYS = Object.freeze(['sp', 'sp²', 'sp³', 'sp³d', 'sp³d²']);

/**
 * The sentence a formal-charge fill-in closes with (Chemistry 7.4; lint),
 * the element's SYMBOL in place of `<Symbol>`: the source gate holds the item
 * to that element's number ("C −1, O +1"), and the example pair is no key of
 * the chapter (its keys are 0, −1, and +1).
 */
export const FORMAL_CHARGE_CLOSING = 'Enter the formal charge of <Symbol> as a signed number, the sign first, as +2 or −2.';
/**
 * Its twin for an oxidation state (Chemistry 4.2; lint since chapter 8, when
 * one exercise asked both — 8.2's strike-anywhere matches — and the gate
 * learned to hold each item to its own list). "oxidation number", which the
 * book also prints (Knowledge Check 4–5), is the same closing.
 */
export const OXIDATION_STATE_CLOSING = 'Enter the oxidation state of <Symbol> as a signed number, the sign first, as +2 or −1.';
/**
 * The example pair any signed closing ends with ("…, the sign first, as +2
 * or −1."). Its two numbers are the author's to choose — one positive, one
 * negative — and neither may be a key of a whole-number fill-in on the page
 * (lint): 8.2 keys an oxidation state of −2 beside two formal charges, whose
 * default pair "+2 or −2" would print it.
 */
export const EXAMPLE_PAIR = /, the sign first, as \+([1-9]\d*) or −([1-9]\d*)\.$/;
/**
 * The sentence a CHARGE fill-in closes with (Derek, November 16, 2026: a
 * charge is written as Section 4.2 says, number first, then sign), with its
 * `answerForm="whole-number charge"`. Its example pair, read by
 * CHARGE_PAIR, is no key of the page either. It is "1+ or 1−", and only on a
 * page that keys 1+ or 1− another, one positive and one negative (Derek,
 * December 29, 2026; docs/subjects/chemistry.md, the `charge` row): there the
 * fixed pair was required and then refused. `chargeClosing` gives the closing
 * a question ends with, whatever its pair, or null; the rule that reads the
 * page's keys says which pair it may be.
 */
export const CHARGE_CLOSING = 'Enter the charge with its number first and then its sign, as 1+ or 1−.';
export const CHARGE_PAIR = /, as ([1-9]\d*)\+ or ([1-9]\d*)−\.$/;
export function chargeClosing(question) {
  const text = String(question ?? '').trim();
  const pair = CHARGE_PAIR.exec(text);
  const words = CHARGE_CLOSING.replace(CHARGE_PAIR, '');
  return pair && new RegExp(`(?:^|\\s)${words}$`).test(text.slice(0, pair.index)) ? `${words}${pair[0]}` : null;
}
/**
 * A geometry name's two forms — the adjective and the solid's noun — and
 * seesaw's open form: each key takes the other as an `accept` member
 * (docs/subjects/chemistry.md, "A geometry name's `accept` members").
 */
/** The closing a charge item had until November 16, 2026 (sign first): refused. */
const OLD_CHARGE_CLOSING = /Enter the charge as a signed number, the sign first/;

/**
 * A page's own heading called "the … section" ("the Lewis Symbols section",
 * Chemistry 7.3): a heading of the same page is a subsection, and a Section
 * is a numbered page of the book ("Section 7.3"). Returns the phrases (lint, Chemistry; the 11 in chapters 1, 2 and 4 were
 * swept to "subsection" November 15, 2026).
 */
export function ownHeadingCalledSection(src) {
  const headings = new Set([...String(src).matchAll(/^##+ (.+)$/gm)].map((match) => match[1].trim().toLowerCase()));
  return [...String(src).matchAll(/\bthe ([A-Z][^.;:,()[\]]{2,60}?) section\b/g)].filter((match) => headings.has(match[1].toLowerCase())).map((match) => match[0]);
}

/**
 * A stem without the closings its form prescribes word for word (the typing
 * guide of an ordering, a charge, a cell …): what is left ends with the
 * sentence that asks. One reading for the rules that tell the parts of one
 * exercise (lints.mjs, chemistry-ch20.mjs). `text` is single-spaced.
 */
export function withoutFormClosing(text) {
  const fixed = [CELL_CLOSING_LONG, CELL_CLOSING, CONFIGURATION_CLOSING, HYBRID_CLOSING, ORDERING_CLOSING, QUANTUM_CLOSING];
  let rest = String(text ?? '');
  for (let closing = true; closing;) {
    closing = [...fixed, chargeClosing(rest)].find((one) => one && rest.endsWith(` ${one}`));
    if (closing) rest = rest.slice(0, -closing.length - 1);
  }
  return rest;
}

/** The elements a formal-charge stem may name in words: [name, the root of its -ide name]. */
const NAMED_ELEMENTS = Object.freeze({
  H: ['hydrogen', 'hydr'], B: ['boron', 'bor'], Be: ['beryllium', null], C: ['carbon', 'carb'], N: ['nitrogen', 'nitr'], O: ['oxygen', 'ox'],
  F: ['fluorine', 'fluor'], P: ['phosphorus', 'phosph'], S: ['sulfur', 'sulf'], Cl: ['chlorine', 'chlor'], Se: ['selenium', 'selen'],
  Br: ['bromine', 'brom'], I: ['iodine', 'iod'], Xe: ['xenon', null],
  // 10.6's rutile: "What is the oxidation number of titanium?"
  Ti: ['titanium', null],
});

/**
 * Why a whole-number fill-in's stem that asks `asked` ("formal charge")
 * does not close with `closing` word for word about an element the stem
 * prints — or null. `closing` holds `<Symbol>`.
 */
export function signedClosingProblem(question, closing) {
  // A formula the stem sets as `$\\ce{ClO3-}$` (a fill-in stem may hold
  // math, 8.2) is read as it prints: ClO₃⁻.
  const text = cePrinted(String(question ?? '')).trim();
  const [head, tail] = closing.split('<Symbol>');
  const escape = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // The example pair is free (EXAMPLE_PAIR); the words around it are not.
  const pair = /as \+\d+ or −\d+\.$/;
  const tailPattern = escape(tail.replace(pair, '')) + 'as \\+[1-9]\\d* or −[1-9]\\d*\\.';
  const heads = [head, ...(/oxidation state/.test(head) ? [head.replace('oxidation state', 'oxidation number')] : [])];
  const match = heads.map((one) => new RegExp(`(?:^|\\s)${escape(one)}([A-Z][a-z]?)${tailPattern}$`).exec(text)).find(Boolean);
  if (!match) return `close the stem word for word "${closing}", the element's symbol in place of <Symbol> (the example pair may be another, neither number a key of the page)`;
  const symbol = match[1];
  const before = text.slice(0, match.index);
  if (!ALL_ELEMENTS.has(symbol)) return `"${symbol}" in the closing is no element's symbol`;
  // The symbols of every formula the stem prints ("Al(OH)₃" prints Al, O, H; "NCl₃" N and Cl).
  const printed = before.split(/\s+/).map((token) => token.replace(/^[^A-Z(\[]+|[.,;:?!)”’]+$/g, ''))
    .filter((token) => /^(?:[A-Z][a-z]?|[\d₀-₉⁰¹²³⁴-⁹⁺⁻()[\]·])+$/.test(token))
    .flatMap((token) => token.match(/[A-Z][a-z]?/g) ?? []);
  // …or by name, as 7.4's Check Your Learning prints "the carbon monoxide
  // molecule" (its structure in the figure): "carbon" is C, "-oxide" is O.
  const words = before.toLowerCase().split(/[^a-z]+/).filter(Boolean);
  const named = Object.entries(NAMED_ELEMENTS).filter(([, [name, root]]) => words.some((word) => word === name || (root && word.endsWith(`${root}ide`)))).map(([named]) => named);
  if (!printed.includes(symbol) && !named.includes(symbol)) return `the closing names ${symbol}, which the stem does not print (as a symbol in a formula, or by the element's name)`;
  return null;
}

/**
 * A full possible set of quantum numbers of the key's n and l that a stem
 * prints, as it prints it, or null: four values in a row ("4 0 0 ½") or
 * labelled ("n = 4, l = 0, mₗ = 0, mₛ = +½"). Such a stem answers its item.
 */
export function quantumStemAnswers(question, answer) {
  const key = readQuantum(answer);
  if (!isPossibleSet(key)) return null;
  return chemSpans(String(question ?? ''), 'quantum-numbers').find((span) => {
    const set = readQuantum(span);
    return isPossibleSet(set) && set.n === key.n && set.l === key.l;
  }) ?? null;
}

// The rubric-checkpoint coverage helper lints.mjs holds every checkpoint to.
import { phraseCoverage } from '../lib/openstax-source.mjs';

const lineOf = (src, index) => src.slice(0, index).split('\n').length;

/** Does `needle` (already normalized) occur as a whole-word run in `haystack` (already normalized)? */
function containsWholeWordRun(haystack, needle) {
  return Boolean(needle) && ` ${haystack} `.includes(` ${needle} `);
}

/** A short, stable label for an item in a diagnostic, in lints.mjs's shape. */
const labelOf = (kind, params) => `${kind} (${(params.question || '?').slice(0, 40)}…)`;

/**
 * Every spelling of a textin the grader takes: its members and their two-way
 * regular-plural folds. An equation field's `accept` members are equations,
 * not words (November 30, 2026): they are searched for as equations by
 * `equationMemberPrinted`, and only the key is read here as words.
 */
function gradedSpellings(params) {
  const accept = params.answerForm === 'equation' ? [] : (params.accept || '').split('|');
  const members = [params.answer || '', ...accept]
    .map((raw) => ({ raw, norm: normalizeText(raw) }))
    .filter((m) => m.norm);
  const out = [];
  for (const member of members) {
    for (const norm of [member.norm, ...foldedForms(member.norm)]) {
      out.push({ member: member.raw, norm });
    }
  }
  return out;
}

/** An equation's canonical form (`chemCanon`, states dropped), with either arrow read as one; null when it is not one. */
export const equationCanon = (text) => {
  const canon = chemCanon(String(text ?? ''), 'equation');
  return canon ? canon.replace(' <=> ', ' -> ') : null;
};
/** The same canon read from the other side. */
export const reversedCanon = (canon) => canon.split(' -> ').reverse().join(' -> ');

/** The equations a text prints, as `equationCanon`s: each `\ce{…}` span that reads as one, and each plain clause with a reaction arrow. */
export function printedEquations(text) {
  const inner = String(text ?? '');
  const spans = [...inner.matchAll(/\\ce\{((?:[^{}]|\{[^{}]*\})*)\}/g)].map((m) => equationCanon(m[1]));
  const plain = inner.replace(/\$[^$]*\$/g, ' ').split(/[;.]\s|\n/).filter((s) => /[⟶⇌→]|->/.test(s))
    .map((s) => equationCanon(s.replace(/^[^:]*:\s*/, '')));
  return [...spans, ...plain].filter(Boolean);
}

/**
 * An equation field's `accept` member that `text` prints as an equation,
 * either way round (states not compared): `{ member, norm }`, or null. The
 * key is read by the word rules (`gradedSpellings`) and, in a selfcheck's
 * reveal, by chemistry-ch14b.mjs's `equationLeak`.
 */
export function equationMemberPrinted(text, params) {
  if (params.answerForm !== 'equation' || !params.accept) return null;
  const printed = printedEquations(text);
  if (!printed.length) return null;
  for (const member of String(params.accept).split('|').map((m) => m.trim()).filter(Boolean)) {
    const canon = equationCanon(member);
    if (!canon) continue;
    if (printed.includes(canon)) return { member, norm: 'the same equation' };
    if (printed.includes(reversedCanon(canon))) return { member, norm: 'its reverse' };
  }
  return null;
}

// ---- number-keyed textins ----------------------------------------------------

/** Cardinal number words; ordinals ("first law") name things, so they are not here. */
const NUMBER_WORD = /^(?:zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million|billion)$/;
const NUMBER_TOKEN = (t) => /^\d+$/.test(t) || NUMBER_WORD.test(t);
/**
 * Unit words a measurement key ends with, normalized (`µm` decomposes to
 * Greek `μm`; `°C` to `c`; `400×` loses its sign, so `400x` is matched by
 * shape). Singular and plural both, since normalizeText does not fold.
 */
const UNITS = new Set(('μm um nm mm cm m km micrometer micrometers micrometre micrometres micron microns nanometer nanometers '
  + 'millimeter millimeters meter meters g mg kg μg ug gram grams l ml liter liters litre litres percent c f degree degrees '
  + 'x times fold bp kb kbp mb kda da mv mmhg second seconds minute minutes hour hours day days week weeks month months year years decade decades').split(' '));

/**
 * Is a normalized textin answer a number — all digits, number words, or a
 * number followed by one unit word (`5 0 μm`, `400x`, `two`) — or does it
 * hold a number-and-unit run (`every 10 years`)? A number inside a name
 * (`glyceraldehyde 3 phosphate`, `BSL 4`, `5′ end`, `CCR5 delta 32`) is
 * not: no unit follows it and the answer is more than the number.
 */
export function numericKey(norm) {
  const tokens = norm.split(' ').filter(Boolean);
  if (!tokens.length) return false;
  const isNumberWithUnit = (run) => {
    let k = 0;
    while (k < run.length && NUMBER_TOKEN(run[k])) k += 1;
    if (k === 0) return run.length === 1 && /^\d+x$/.test(run[0]);
    return k === run.length || (k === run.length - 1 && UNITS.has(run[k]));
  };
  if (isNumberWithUnit(tokens)) return true;
  // A number-and-unit run anywhere in the answer ("every 10 years").
  return tokens.some((t, i) => NUMBER_TOKEN(t) && i + 1 < tokens.length && UNITS.has(tokens[i + 1]) && !NUMBER_TOKEN(tokens[i + 1]));
}

// ---- chemistry notation ------------------------------------------------------

/**
 * Element symbols a formula token may be built from. Deuterium (`D`) is left
 * out on purpose: with it, `CD4` and `CD8` (the T-cell markers) read as
 * formulas.
 */
const ELEMENTS = new Set(('H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn '
  + 'Ga Ge As Se Br Kr Rb Sr Y Zr Mo Ag Cd Sn I Xe Cs Ba Pt Au Hg Pb Bi Rn Ra U').split(' '));
/**
 * The whole periodic table, for a chemistry book. The life-sciences set
 * above is deliberately short — every symbol added there is another way for
 * an abbreviation (`CD4`, `Th1`, `No`) to parse as a formula — but a general
 * chemistry text writes compounds of every element, and its prose has no
 * immunology shorthand to collide with.
 */
const ALL_ELEMENTS = new Set(('H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn '
  + 'Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm '
  + 'Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt '
  + 'Ds Rg Cn Nh Fl Mc Lv Ts Og D').split(' '));
/** Cofactor abbreviations that carry a charge in the source (`NAD⁺`, `NADP⁺`, `FAD`). */
const COFACTORS = new Set(['NAD', 'NADP', 'FAD']);
/** The one-element molecules that are formulas; `B12`, `C3`, `K1` and the like are not. */
const DIATOMIC_ETC = new Set(['O2', 'N2', 'H2', 'O3', 'I2', 'S8', 'P4', 'Cl2', 'F2', 'Br2']);
/**
 * Tokens that parse as element runs with digits but name something else:
 * vaccine and virus designations, a Creative Commons licence, a histone
 * variant, the numbered postsynaptic potentials of a summation worked
 * example (`IPSP1`, `IPSP2` — I, P, S are all elements; `EPSP1` never
 * matched because E is not). Influenza subtypes (`H1N1`, `H5N1`) are
 * matched by shape below.
 */
const NOT_FORMULAS = new Set(['PCV13', 'PPSV23', 'SV40', 'CC0', 'HSV1', 'HSV2', 'H2A', 'H2B', 'H3', 'H4', 'F0', 'F1', 'F1F0', 'F0F1', 'C3', 'C4', 'C5', 'IPSP1', 'IPSP2', 'IPSP3']);

/** The bare-sign ions a lone symbol may form, by symbol. */
const ION_CHARGES = { H: '+', K: '+', Na: '+', Li: '+', Ag: '+', Cl: '-', Br: '-', I: '-', F: '+-' };
/**
 * The same for a chemistry book: the other +1 metals a general chemistry
 * text writes, and fluoride only (no F plasmid here, so `F+` is not an ion).
 */
const CHEMISTRY_ION_CHARGES = { ...ION_CHARGES, F: '-', Rb: '+', Cs: '+', Cu: '+', Au: '+', Tl: '+' };

const SUB = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉' };
const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '+': '⁺', '-': '⁻', '−': '⁻' };

// A run of element symbols with optional counts, or a cofactor, then an
// optional charge (`+`, `-`, `2+`, `3−`). The charge may be followed by `/`
// (`Na+/K+`) but not by a letter or digit, so `C-terminal` and `N-linked`
// back off to a bare, digit-free symbol, which is not a hit.
const FORMULA_RE = /(?<![\p{L}\p{N}_./#&-])((?:NADP|NAD|FAD)|(?:[A-Z][a-z]?\d*)+?)(\d?[+\-−])?(?![\p{L}\p{N}_]|[+\-−]|\.\p{L})/gu;

/**
 * The Unicode spelling of an ASCII formula token, or null when the token is
 * not chemistry. A charge digit is a superscript and a count is a subscript;
 * a lone element with a digit and a sign (`Ca2+`, `Fe3+`) carries the digit
 * as its charge, a compound (`NH4+`, `NO3-`) as a count.
 */
export function unicodeFormula(token, { chemistry = false } = {}) {
  const elements = chemistry ? ALL_ELEMENTS : ELEMENTS;
  const ionCharges = chemistry ? CHEMISTRY_ION_CHARGES : ION_CHARGES;
  const m = /^((?:NADP|NAD|FAD)|(?:[A-Z][a-z]?\d*)+?)(\d?[+\-−])?$/u.exec(token);
  if (!m) return null;
  let [, base, charge = ''] = m;
  // Where the digit before a sign lands depends on how the regex split the
  // token, so settle it here: in a compound (`NH4+`, `NO3-`) the digit is a
  // count, and on a lone element (`Ca2+`, `Fe3+`, `S2-`) it is the charge.
  const capitals = (base.match(/[A-Z]/g) || []).length;
  if (/^\d/.test(charge) && capitals > 1) {
    base += charge[0];
    charge = charge.slice(1);
  } else if (/^[+\-−]$/.test(charge) && capitals === 1 && /^[A-Z][a-z]?\d$/.test(base)) {
    charge = base.slice(-1) + charge;
    base = base.slice(0, -1);
  }
  if (COFACTORS.has(base)) return charge ? base + [...charge].map((c) => SUP[c]).join('') : null;
  const parts = base.match(/[A-Z][a-z]?\d*/g) || [];
  if (!parts.length || !parts.every((p) => elements.has(p.replace(/\d+/g, '')))) return null;
  // Influenza subtypes, and the NCBI Bookshelf (`NBK555891`) and PubMed
  // Central (`PMC1234567`) ids a Source note cites — N, B, K, P, M, C are
  // all elements (Anatomy and Physiology 14.3).
  // An intravenous fluid's trade name — D5W, D10W: "dextrose 5% in water"
  // (D is deuterium and W tungsten; Chemistry 2e 3.4, the first page to
  // print one in an exercise stem).
  if (/^H\d+N\d+$/.test(base) || /^(?:NBK|PMC)\d+$/.test(base) || /^D\d+W$/.test(base) || NOT_FORMULAS.has(base)) return null;
  // `Ca2` + `+`: the regex is lazy, so a lone element's digit lands in the
  // charge group already; a compound's trailing count stays in the base.
  const hasDigit = /\d/.test(base + charge.replace(/[+\-−]/, ''));
  if (!hasDigit && !charge) return null;
  if (parts.length === 1 && !charge && !DIATOMIC_ETC.has(base)) return null;
  // A lone symbol with a bare sign is an ion only for the charges the
  // element takes: `O+` and `B-` are blood groups, and `K-` is the "K-" of
  // "K- and r-selected". F takes both signs because the F plasmid's donor
  // and recipient strains are printed F⁺ and F⁻ by the source.
  if (parts.length === 1 && !/\d/.test(base + charge)) {
    const sign = charge === '+' ? '+' : '-';
    if (!(ionCharges[base] || '').includes(sign)) return null;
  }
  const uni = base.replace(/\d/g, (d) => SUB[d]) + [...charge].map((c) => SUP[c]).join('');
  return uni === token ? null : uni;
}

// ---- formulas set by hand inside math ----------------------------------------

/** Blank every `\name{…}` group (balanced braces) of the named commands, offsets kept. */
function blankCommandGroups(tex, names) {
  const open = new RegExp(String.raw`\\(?:${names.join('|')})\s*\{`, 'g');
  let out = tex;
  for (const m of tex.matchAll(open)) {
    let depth = 0;
    let end = -1;
    for (let i = m.index + m[0].length - 1; i < tex.length; i += 1) {
      if (tex[i] === '\\') { i += 1; continue; }
      if (tex[i] === '{') depth += 1;
      else if (tex[i] === '}') { depth -= 1; if (depth === 0) { end = i; break; } }
    }
    if (end === -1) continue;
    out = out.slice(0, m.index) + ' '.repeat(end + 1 - m.index) + out.slice(end + 1);
  }
  return out;
}

const SUBSCRIPT_DIGITS = String.raw`_\s*(?:\d|\{\s*\d+\s*\})`;
// `\text{H}_2`, `\mathrm{O}_2`: an upright element symbol with a count hung on it.
const UPRIGHT_SYMBOL_WITH_COUNT = new RegExp(String.raw`\\(?:text|textrm|mathrm)\s*\{\s*([A-Z][a-z]?)\s*\}\s*${SUBSCRIPT_DIGITS}`, 'g');
// `\mathrm{H_2O}`: the count inside the upright group.
const UPRIGHT_GROUP_WITH_COUNT = new RegExp(String.raw`\\mathrm\s*\{[^{}]*?([A-Z][a-z]?)${SUBSCRIPT_DIGITS}[^{}]*\}`, 'g');
// `H_2O`, `CO_2`, `H_2SO_4`: a run of two or more capitalised symbols, bare in math.
const BARE_SYMBOL_RUN = new RegExp(String.raw`(?<![A-Za-z\\}])((?:[A-Z][a-z]?(?:${SUBSCRIPT_DIGITS})?){2,})(?![A-Za-z])`, 'g');
const BARE_SYMBOL = new RegExp(String.raw`([A-Z][a-z]?)(${SUBSCRIPT_DIGITS})?`, 'g');

/**
 * Every chemical formula in one math span that is typeset by hand where the
 * book writes `\ce{…}`, as `{ index, written, why }` (index into `tex`).
 *
 * Three spellings, all of which render, which is why nothing else catches
 * them. Bare `H_2O` is the worst: TeX sets letters in math italic, as
 * variables, so water prints as the product H₂·O in the wrong face.
 * `\text{H}_2\text{O}` and `\mathrm{H_2O}` are upright but each author
 * spaces them differently, and a page that mixes them with `\ce{H2O}` shows
 * one compound three ways.
 *
 * A bare run is a formula only when it cannot be a product of variables:
 * every symbol an element, at least one carrying a count and at least one
 * not. `P_1V_1` and `C_1V_1 = C_2V_2` (every symbol subscripted) and `PV`
 * (none) are the gas and dilution laws and are left alone; so is a lone
 * `N_2` or `K_2`, which no rule can tell from a variable. Those are the
 * checker's to read on the rendered page.
 *
 * `bareRuns: false` leaves the bare runs unread: in a Physics book a run of
 * capitals is a product of quantities, and `PV_1`, `F_1W`, and `K_1U` were
 * all read as formulas (December 23, 2026, Physics 1 gate rulings).
 */
export function handSetFormulas(tex, { bareRuns = true } = {}) {
  const hits = [];
  const outsideCe = blankCommandGroups(tex, ['ce', 'pu']);
  for (const re of [UPRIGHT_SYMBOL_WITH_COUNT, UPRIGHT_GROUP_WITH_COUNT]) {
    for (const m of outsideCe.matchAll(re)) {
      if (ALL_ELEMENTS.has(m[1])) hits.push({ index: m.index, written: m[0], why: 'upright' });
    }
  }
  if (!bareRuns) return hits.sort((a, b) => a.index - b.index);
  // Bare runs are read with every command group that sets text blanked, and
  // every remaining command name too (`\Delta H_2…` must not lend its letters).
  const bare = blankCommandGroups(outsideCe, ['text', 'textrm', 'mathrm', 'operatorname', 'textbf', 'textit', 'mathbf'])
    .replace(/\\[a-zA-Z]+/g, (name) => ' '.repeat(name.length));
  for (const m of bare.matchAll(BARE_SYMBOL_RUN)) {
    const parts = [...m[1].matchAll(BARE_SYMBOL)];
    if (!parts.every((part) => ALL_ELEMENTS.has(part[1]))) continue;
    const counted = parts.filter((part) => part[2]).length;
    if (counted === 0 || counted === parts.length) continue;
    hits.push({ index: m.index, written: m[1], why: 'italic' });
  }
  return hits.sort((a, b) => a.index - b.index);
}

/** `H_2SO_4` → `H2SO4`: the mhchem spelling of a hand-set formula, for the message. */
const ceSpelling = (written) => written
  .replace(/\\(?:text|textrm|mathrm)\s*\{([^{}]*)\}/g, '$1')
  .replace(/_\s*\{?\s*(\d+)\s*\}?/g, '$1')
  .replace(/\s+/g, '');

/** `src` reduced to reader-visible text for the notation rule, offsets kept. */
function notationText(src) {
  return maskCode(src)
    .replace(/<!--[\s\S]*?-->/g, blankPreservingOffsets)
    .replace(/\$\$[\s\S]*?\$\$/g, blankPreservingOffsets)
    .replace(/(?<!\\)\$[^$\n]+?(?<!\\)\$/g, blankPreservingOffsets)
    .replace(/https?:\/\/[^\s)>"]+/g, blankPreservingOffsets)
    .replace(/\]\([^)]*\)/g, (m) => `]${blankPreservingOffsets(m.slice(1))}`)
    // `accept` members are what a learner TYPES, so they stay ASCII; `src`
    // is a media path.
    .replace(/\b(?:accept|src|href|id)="[^"]*"/g, blankPreservingOffsets)
    // The attribution footer is the disclosure record, and it quotes the
    // source's own ASCII when it says what was changed ("set in Unicode
    // where the source prints "H+"").
    .replace(/<small>[\s\S]*?<\/small>/g, blankPreservingOffsets);
}

// ---- the "directly above" leak ---------------------------------------------

/** The reader-visible text an item shows before it is answered, by field. */
function printedFields(item) {
  const fields = [['stem', item.params.question || ''], ['hint', item.params.hint || '']];
  if (item.kind === 'multiplechoice' && item.params.mode !== 'graph') {
    fields.push(['options', item.inner.split('\n').map((s) => s.trim()).filter(Boolean).join('\n')]);
  }
  if (item.kind === 'sortbins') {
    try {
      const config = JSON.parse(item.inner);
      fields.push(['bins and labels', [...(config.bins || []), ...(config.items || []).map((i) => i.label)].join('\n')]);
    } catch { /* the sortbins parser rule in lints.mjs names a broken config */ }
  }
  return fields;
}

/** Normalized one line at a time, so a whole-word run never spans two options. */
const normalizedLines = (value) => value.split('\n').map(normalizeText).join(' \n ');

/**
 * Does `prev` — an item as `shortcodes()` yields it, plus its `kind` — print
 * the key of the `textin` directly below it? Returns null, `{ option,
 * member }` when a whole multiple-choice option IS a graded spelling, or
 * `{ field, member, norm }` for a whole-word run in the stem, hint, options,
 * or sortbins labels. Exported for the reorder tooling that fixes a hit.
 */
export function directlyAboveLeak(prev, textin) {
  const spellings = gradedSpellings(textin.params);
  if (prev.kind === 'multiplechoice' && prev.params.mode !== 'graph') {
    const options = prev.inner.split('\n').map((s) => normalizeText(s.replace(/\.$/, ''))).filter(Boolean);
    const option = spellings.find((s) => options.includes(s.norm));
    if (option) return { option: true, member: option.member };
  }
  // A formula or ion key (`answerForm`) is printed only where its own
  // characters are, charge included: the normalized text drops a charge, so
  // the stem's "(NH₄)₂CO₃" read as printing the key "NH₄⁺" of the item that
  // asks for the cation's symbol (Chemistry 2.6) — and the charge is what
  // that item grades. A neutral formula the item above prints is still a hit.
  const formula = textin.params.answerForm !== undefined;
  const tight = (value) => String(value ?? '').replace(/\s+/g, '');
  for (const [field, value] of printedFields(prev)) {
    const haystack = normalizedLines(value);
    const hit = spellings.find((s) => containsWholeWordRun(haystack, s.norm)
      && (!formula || tight(value).includes(tight(s.member))));
    if (hit) return { field, member: hit.member, norm: hit.norm };
    const equation = equationMemberPrinted(value, textin.params);
    if (equation) return { field, ...equation };
  }
  return null;
}

/**
 * Does the closed `selfcheck` `sc` print, in its model answer or one of its
 * rubric clauses, the key of `next` — the graded item directly below it?
 * Returns null or `{ field, member, norm }`. `count` is the MC hint rule's
 * count pattern. Exported for the reorder tooling that fixes a hit.
 */
export function selfcheckForwardLeak(sc, next, count = /^(?:\d+|zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)$/) {
  // A formula text-in's key printed only as a concentration's label — "[OH⁻]
  // = 2.8 × 10⁻³ M" in 15.1's printed 15(d) reveal, above 45(d)'s "Enter
  // the formula of the ion to add." keyed OH⁻ — names no species as an
  // answer: the bracketed labels are read out for that key alone.
  // …and a multiple choice keyed with an ion's formula (15.1's printed
  // 45(d), "Which ion, added, separates them?" keyed OH⁻ after the ruling
  // made the reagent text-ins choices): the same reading. Only a key that
  // carries a charge: a neutral formula ("CO") is also a word.
  const formulaKey = (next.kind === 'textin' && next.params.answerForm === 'formula')
    || (next.kind === 'multiplechoice' && /[⁺⁻+−-]$/.test(String(next.params.answer ?? '').trim()) && Boolean(chemCanon(String(next.params.answer ?? ''), 'formula')));
  const parts = (formulaKey ? sc.inner.replace(/\[[^\][\n]*\]/g, ' ') : sc.inner).split(/^[ \t]*===CHECKS===[ \t]*$/m);
  const fields = [['model answer', normalizedLines(parts[0])]];
  for (const clause of (parts[1] || '').split('\n').map((c) => c.trim()).filter(Boolean)) {
    fields.push(['rubric clause', normalizeText(clause)]);
  }
  const stem = normalizeText(next.params.question || '');
  let spellings;
  if (next.kind === 'textin') {
    spellings = gradedSpellings(next.params);
  } else if (next.kind === 'multiplechoice' && next.params.mode !== 'graph' && next.closed) {
    const key = normalizeText((next.params.answer || '').replace(/\.$/, ''));
    if (!key || count.test(key)) return null;
    spellings = [key, ...foldedForms(key)].map((norm) => ({ member: next.params.answer, norm }));
    if (spellings.some((s) => containsWholeWordRun(stem, s.norm))) return null;
    const distractors = next.inner.split('\n').map((s) => normalizeText(s.replace(/\.$/, ''))).filter((o) => o && o !== key);
    if (distractors.some((o) => [o, ...foldedForms(o)].some((f) => fields.some(([, hay]) => containsWholeWordRun(hay, f))))) return null;
  } else {
    return null;
  }
  for (const [field, hay] of fields) {
    const hit = spellings.find((s) => containsWholeWordRun(hay, s.norm));
    if (hit) return { field, member: hit.member, norm: hit.norm };
  }
  if (next.kind === 'textin') {
    const inModel = equationMemberPrinted(parts[0], next.params);
    if (inModel) return { field: 'model answer', ...inModel };
    const inClause = equationMemberPrinted(parts[1] || '', next.params);
    if (inClause) return { field: 'rubric clause', ...inClause };
  }
  return null;
}

// ---- a units choice under closings that print its key ------------------------

/** The stem's first sentence, the part the parts of one exercise share. */
const firstSentenceOf = (question) => (/^[\s\S]*?[.?!](?=\s|$)/.exec(question) || [question])[0].trim();

/** Do two stems belong to one exercise: the same first sentence, or the same first 80 characters? */
function sameExercise(a, b) {
  const qa = String(a ?? '').trim();
  const qb = String(b ?? '').trim();
  if (!qa || !qb) return false;
  return firstSentenceOf(qa) === firstSentenceOf(qb) || (qa.length >= 80 && qb.length >= 80 && qa.slice(0, 80) === qb.slice(0, 80));
}

/**
 * The unit a multiple choice is keyed to, read by the closing reader, when
 * the key holds a slash or more than one unit symbol ("mol/L/s",
 * "mol L⁻¹ s⁻¹"); null otherwise. A one-symbol key is left alone: `N` keys
 * nitrogen in 7.2, not the newton.
 */
function compoundUnitKey(answer) {
  const key = String(answer ?? '').trim();
  const unit = askedUnit(`Enter the value in ${key}.`);
  if (!unit) return null;
  return key.includes('/') || unit.split(/[\s/·]+/).filter(Boolean).length > 1 ? unit : null;
}

/**
 * Multiple choices keyed to a compound unit whose exercise has another item
 * closing "… in <that unit>." Returns `[{ item, sibling }]`. Exported for
 * the test.
 */
export function unitChoiceUnderClosings(items) {
  const hits = [];
  for (const item of items) {
    if (item.kind !== 'multiplechoice' || item.params.mode === 'graph') continue;
    const key = String(item.params.answer ?? '').trim();
    const unit = compoundUnitKey(key);
    if (!unit) continue;
    const sibling = items.find((other) => other !== item
      && sameExercise(item.params.question, other.params.question)
      && (String(other.params.question ?? '').includes(`in ${key}`) || askedUnit(other.params.question) === unit));
    if (sibling) hits.push({ item, sibling });
  }
  return hits;
}

// ---- Chemistry chapter 4: what its readers found -----------------------------

/**
 * The `###` objective headings of a page's `## Practice` block that end with
 * a period. The objectives callout keeps the source's sentence period; the
 * heading drops it (Chemistry 4.x shipped "### Derive … equations." beside
 * its siblings). Exported for the library-wide count.
 */
/**
 * A hint that names a subsection by the words of ANOTHER item's key on the
 * same page: 12.2's two "the catalyst subsection" hints beside a recall keyed
 * `catalyst`, and 2.7's six "the subsection on binary acids" above the recall
 * keyed `binary acid` (reworded November 25, 2026). The playbook's rule: a
 * subsection whose title is a key is named by position. Read per clause of
 * the hint, so a key that is only a word of some other locator ("the
 * calculation of the mass of the electron") is not a hit. Typed keys only: a
 * multiple choice prints its key among its options, so a subsection named
 * after one (2.6's "the Ionic Compounds subsection", 3.4's "Mass-Volume
 * Percentage") gives nothing away (11 hits when they were read, all of
 * that kind).
 */
export function subsectionHintPrintsKey(items) {
  const keyed = items
    .filter((it) => it.kind === 'textin' && it.params.answer)
    .map((it) => ({ item: it, key: normalizeText(String(it.params.answer).replace(/\.$/, '')).replace(/^(?:the|a|an) /, '') }))
    .filter((k) => k.key.length >= 5 && !numericKey(k.key));
  const hits = [];
  for (const item of items) {
    const hint = item.params?.hint;
    if (!hint || !/subsection/i.test(hint)) continue;
    for (const clause of String(hint).split(/[.;,:—]/)) {
      if (!/subsection/i.test(clause)) continue;
      const hay = normalizeText(clause);
      for (const k of keyed) {
        if (k.item === item) continue;
        if ([k.key, ...foldedForms(k.key)].some((form) => containsWholeWordRun(hay, form))) hits.push({ item, keyItem: k.item, key: k.item.params.answer });
      }
    }
  }
  return hits;
}

export function practicePeriodHeadings(text) {
  const practice = /^## Practice[ \t]*$/m.exec(text);
  if (!practice) return [];
  const start = practice.index + practice[0].length;
  const next = /^## /m.exec(text.slice(start));
  const block = text.slice(start, next ? start + next.index : text.length);
  return [...block.matchAll(/^###[ \t]+(.*?)[ \t]*$/gm)]
    // A heading that ends in math carries its period inside it: `$\cos x.$`.
    .filter((m) => /\.\$?$/.test(m[1]) && !/\.\.\.$|…$/.test(m[1]))
    .map((m) => ({ index: start + m.index, heading: m[1] }));
}

/**
 * The significant figures of a plain decimal written as a key writes it
 * ("18.86" → 4, "0.0250" → 3, "1500" → 2); null for anything else.
 */
function writtenSigFigs(number) {
  const digits = number.replace(/^[-−+]/, '');
  if (!/^(?:\d+\.?\d*|\.\d+)$/.test(digits)) return null;
  if (digits.includes('.')) return digits.replace('.', '').replace(/^0+/, '').length;
  return digits.replace(/^0+/, '').replace(/0+$/, '').length;
}

/**
 * The spellings of a graded item's key that its page's footer must not
 * print: a measured fill-in's key of three or more significant figures (a
 * logarithm's, `decimal-places`, at any count),
 * written as the key writes it and as its answer display does (the mantissa
 * of a power of ten, thousands separators dropped), and a formula or an
 * equation key. A whole-number key is a count, and a year-shaped integer is
 * never measured; both are left out, so "38 items" and "2019" never fire.
 */
export function footerKeySpellings(item) {
  const answer = String(item.params.answer ?? '').trim();
  const form = String(item.params.answerForm ?? '');
  if (!answer) return [];
  if (item.kind === 'textin') {
    return ['formula', 'condensed', 'nuclear', 'equation', 'configuration', 'ordering', 'quantum-numbers', 'rate-law', 'mass-action', 'cell'].includes(form) ? [{ kind: form, text: answer }] : [];
  }
  if (item.kind !== 'fillin' || /\bwhole-number\b/.test(form)) return [];
  const declared = /\bsig-figs:(\d+)/.exec(form);
  const numbers = [];
  const mantissa = answer.replace(/\s*\\times\s*10\^\{?[^}]*\}?\s*$/, '').replace(/\{,\}|,(?=\d{3}\b)/g, '');
  numbers.push(mantissa);
  const display = String(item.params.answerDisplay ?? '').replace(/\{,\}|(?<=\d),(?=\d{3}\b)/g, '');
  const first = /[-−]?\d*\.?\d+/.exec(display);
  if (first) numbers.push(first[0]);
  const spellings = [];
  for (const number of new Set(numbers.map((n) => n.replace(/^[-−+]/, '')))) {
    const figures = writtenSigFigs(number);
    if (figures === null) continue;
    if (!number.includes('.') && /^(?:1[5-9]|20)\d\d$/.test(number)) continue;
    // A logarithm's key (`decimal-places`) is always its own spelling: a pH
    // of 0.68 shows two figures and is still the key.
    if (!/\bdecimal-places:/.test(form) && Math.max(figures, declared && number === mantissa.replace(/^[-−+]/, '') ? Number(declared[1]) : 0) < 3) continue;
    spellings.push({ kind: 'number', text: number });
  }
  return spellings;
}

/** Where `spelling` stands whole in `footer` (a number not inside a longer one, a formula not inside a longer one). */
function footerPrints(footer, spelling) {
  const escaped = spelling.text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  if (spelling.kind === 'number') {
    const plain = footer.replace(/(?<=\d),(?=\d{3}\b)/g, '').replace(/\{,\}/g, '');
    return new RegExp(`(?<![\\d.])${escaped}(?!\\d|\\.\\d)`).test(plain);
  }
  const FORMULA_CHAR = '[\\p{L}\\p{N}₀-₉⁰¹²³⁴-⁹⁺⁻·([\\]]';
  return new RegExp(`(?<!${FORMULA_CHAR})${escaped}(?!${FORMULA_CHAR})`, 'u').test(footer);
}

// ---- a key printed by a Source note or the footer ----------------------------

/**
 * A key or a note as the comparison reads it: no `$`, no KaTeX spacing or
 * `\left`/`\right`, `\tfrac`/`\dfrac` read as `\frac`, braces around a single
 * character or command dropped, digit-group commas dropped, a Unicode minus
 * and superscript digit read as typed.
 */
export function keyComparable(value) {
  let s = String(value ?? '')
    .replace(/\$/g, ' ')
    .replace(/\\(?:,|;|:|!|quad|qquad|thinspace|medspace)|\\ (?=\S)/g, ' ')
    .replace(/\\(?:left|right)(?![a-zA-Z])/g, '')
    .replace(/\\[dt]frac(?![a-zA-Z])/g, '\\frac')
    .replace(/\{,\}/g, '')
    .replace(/(?<=\d),(?=\d{3}(?!\d))/g, '')
    .replace(/[−–]/g, '-')
    .replace(/[²³¹⁰⁴-⁹]/g, (glyph) => `^${glyph.normalize('NFKC')}`);
  for (let previous = null; previous !== s;) {
    previous = s;
    s = s.replace(/\{\s*(\\[a-zA-Z]+|[^{}\s\\])\s*\}/g, '$1');
  }
  return s;
}

/** Where `key` (raw) stands whole in `text` (raw), spacing aside; null when it does not. */
export function printsKey(text, key) {
  const needle = keyComparable(key).replace(/\s+/g, '');
  if (!needle) return null;
  const body = [...needle].map((c) => c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('\\s*');
  const re = new RegExp(`(?<![A-Za-z0-9.\\\\])${body}(?![A-Za-z0-9]|\\.\\d)`);
  const m = re.exec(keyComparable(text));
  return m ? m[0] : null;
}

/**
 * Source notes that print the key of an adjacent graded item: the `answer`
 * of the nearest `fillin` above and below the note, and the key option of the
 * nearest `multiplechoice` above and below, inside the note's `##`/`###`
 * block. A Source note is read on the page the item is answered on (Calculus
 * Volume 1 §5.4, December 20, 2026: a note printed "t^2-6t+18" and the next
 * item's key, another "17.5"). A note in any form is read, the wrong ones
 * too (source-note-form.mjs).
 */
export function sourceNoteKeyHits(text, items) {
  const hits = [];
  const headings = [...text.matchAll(/^#{2,3}[ \t]/gm)].map((m) => m.index);
  const blockOf = (index) => headings.filter((h) => h <= index).length;
  for (const note of sourceNoteSpans(text)) {
    const block = blockOf(note.index);
    const near = [];
    for (const kind of ['fillin', 'multiplechoice']) {
      const same = items.filter((item) => item.kind === kind && blockOf(item.index) === block && String(item.params.answer ?? '').trim());
      const above = same.filter((item) => item.index < note.index).at(-1);
      const below = same.find((item) => item.index > note.index);
      near.push(...[above, below].filter(Boolean));
    }
    for (const item of near) {
      // A one-digit key or a yes/no option is in any sentence about its item.
      const key = String(item.params.answer).trim();
      if (/^\d$/.test(key) || /^(?:yes|no|true|false)\.?$/i.test(key)) continue;
      const printed = printsKey(note[0], item.params.answer);
      if (printed) hits.push({ index: note.index, item, key: item.params.answer, printed });
    }
  }
  return hits;
}

/**
 * A fill-in key the footer must not print, beyond the chemistry rule's
 * measured numbers: an expression (a letter or a backslash command) or a
 * number of three or more significant digits written with a decimal point
 * or as a fraction — so "2 items" and "2019" never fire.
 */
export function footerExpressionKey(answer) {
  const key = keyComparable(answer).replace(/\s+/g, '');
  // Fewer than four characters, or a lone constant or radical (`\pi`,
  // `-\infty`, `\sqrt3`, `\frac{\sqrt2}2`, a letter): any trigonometry or
  // limits footer prints those (measured December 20, 2026: ~70 such hits).
  if (key.length < 4 || LONE_CONSTANT.some((re) => re.test(key))) return false;
  const numeral = key.replace(/\\frac/g, '');
  if (/^[-+]?[\d.{}/]+$/.test(numeral) && (key.includes('.') || /\\frac|\//.test(key))) {
    return numeral.replace(/\D/g, '').replace(/^0+/, '').length >= 3;
  }
  return /[A-Za-z]/.test(key);
}

/** A key that is one constant or radical, normalized and unspaced. */
const LONE_CONSTANT = [
  /^-?[A-Za-z]$/,
  /^-?\\[A-Za-z]+$/,
  /^-?\d*\\sqrt(?:\d+|\{\d+\}|[A-Za-z])$/,
  /^-?\\frac\{?\d*\\sqrt\{?\d+\}?\}?\{?\d+\}?$/,
  // …with a whole-number or simple-fraction coefficient: `2\pi`, `3e`, `\frac{\pi}{2}`, `\frac{3\pi}{4}`
  /^-?\d+(?:\\[A-Za-z]+|[A-Za-z])$/,
  /^-?\\frac\{?\d*(?:\\[A-Za-z]+|[A-Za-z])\}?\{?\d+\}?$/,
];

/** Footers that print a fill-in key `footerExpressionKey` admits. */
export function footerExpressionKeyHits(text, items) {
  const hits = [];
  const keys = items.filter((item) => item.kind === 'fillin' && footerExpressionKey(item.params.answer));
  for (const footer of text.matchAll(/<small>[\s\S]*?<\/small>/g)) {
    for (const item of keys) {
      const printed = printsKey(footer[0], item.params.answer);
      if (printed) hits.push({ index: footer.index, item, key: item.params.answer, printed });
    }
  }
  return hits;
}

/**
 * A multiple-choice key the footer must not print: the keyed option when it
 * is written as mathematics and `footerExpressionKey` admits it (Precalculus
 * 12.2, December 20, 2026: a keyed difference quotient printed whole).
 *
 * An option in words is not read here. (A clause that STATES the key of a
 * multiple choice, "re-keyed from … to …" or "keyed “False,”", is refused on
 * every book: footer-choice-key.mjs, December 29, 2026.) Measured
 * December 20, 2026 over every book, the
 * keyed option of two or more words printed in the footer came to 468 hits,
 * of two kinds and neither a leak the page does not already carry: an answer
 * every item of its kind offers ("no solution", "does not exist", "no
 * change" — about 60), and the life-sciences footers' own disclosure, which
 * quotes the module sentence each added item is keyed from and lists the
 * key terms (about 400; the sentence stands in the page's body).
 */
export function footerOptionKey(answer) {
  const option = String(answer ?? '').trim().replace(/\.$/, '');
  return /[$\\^_=]/.test(option) && footerExpressionKey(option);
}

/** Footers that print a multiple-choice key `footerOptionKey` admits. */
export function footerOptionKeyHits(text, items) {
  const hits = [];
  const keys = items.filter((item) => item.kind === 'multiplechoice' && item.params.mode !== 'graph' && footerOptionKey(item.params.answer));
  for (const footer of text.matchAll(/<small>[\s\S]*?<\/small>/g)) {
    for (const item of keys) {
      const printed = printsKey(footer[0], String(item.params.answer).trim().replace(/\.$/, ''));
      if (printed) hits.push({ index: footer.index, item, key: item.params.answer, printed });
    }
  }
  return hits;
}

/** A power of ten in a stem's inline math followed, inside the same span, by a unit set as text. */
export const STEM_POWER_UNIT = /\\times\s*10\s*\^\s*(?:\{[^{}]*\}|-?\d)\s*(?:\\ |\\,)\s*\\(?:text|mathrm)\s*\{/;
/** Any number in a stem's inline math followed, inside the same span, by a unit set as text: `$\Delta H = -314\ \text{kJ}$` (chapter 5). */
export const STEM_NUMBER_UNIT = /\d(?:\{,\}\d)*\s*(?:\\ |\\,)\s*\\(?:text|mathrm)\s*\{(?!\s*(?:and|or|of|for|to|in)\b)/;

/**
 * A parenthesized coefficient with its unit that multiplies a variable:
 * `(-3\ \text{m/s}^2)t^2` (Physics 1's Check Your Understanding 3.2). It is
 * part of an expression, and its unit cannot leave the math. A unit vector
 * after the parenthesis is no variable: `(2.0\ \text{km})\hat{\mathbf{i}}`
 * is a value with its direction. It multiplies a function or a bracketed sum
 * the same way: `(10\ \text{N})\sin[(0.1\ \text{m}^{-1})x]` and
 * `(10\ \text{m})\{1 + \cos[…]\}` (7.1's printed 43).
 */
const COEFFICIENT_UNIT = /(?:\left\s*)?\(\s*[+\-−]?\s*[\d.]+(?:\{,\}\d+)*\s*(?:\\ |\\,)\s*\\(?:text|mathrm)\s*\{[^{}]*\}(?:\s*\^\s*(?:\{[^{}]*\}|-?\d))?\s*(?:\\right\s*)?\)(?=\s*(?:[A-Za-z]|(?:\\left\s*)?\\\{|\\(?:sin|cos|tan|exp|ln)(?![A-Za-z])|\\(?:alpha|beta|gamma|delta|theta|phi|omega|tau|lambda|mu|rho)(?![A-Za-z])))/g;
const GROUP_PAIRS = { '{': '}', '(': ')', '[': ']' };
/** The index after the group that opens at `at`, its brackets balanced, or -1. */
const groupEnd = (tex, at) => {
  const open = [];
  for (let index = at; index < tex.length; index += 1) {
    if (GROUP_PAIRS[tex[index]]) open.push(GROUP_PAIRS[tex[index]]);
    else if (tex[index] === open.at(-1)) {
      open.pop();
      if (!open.length) return index + 1;
    }
  }
  return -1;
};
/** Whether TeX holds a letter that stands for a quantity, its units and its commands aside. */
const holdsVariable = (tex) => /[A-Za-z]/.test(tex.replace(/\\(?:text|mathrm)\s*\{[^{}]*\}/g, ' ').replace(/\\(?:alpha|beta|gamma|delta|theta|phi|omega|tau|lambda|mu|rho)(?![A-Za-z])/g, 'x').replace(/\\[A-Za-z]+/g, ' '));
/**
 * A span without its fractions and its bracketed sums that hold a variable:
 * `\frac{x + 9\ \text{m}}{9\ \text{m}}` (Physics 1's 7.1, printed 41) is
 * an expression as a coefficient is, and its units cannot leave the math. A
 * fraction of numbers alone, a bracket with no variable, and a bracket that
 * holds an equation are values, and stay.
 */
const withoutExpressions = (tex) => {
  let out = '';
  for (let at = 0; at < tex.length;) {
    const fraction = /^\\[dt]?frac\s*(?=\{)/.exec(tex.slice(at));
    if (fraction) {
      const middle = groupEnd(tex, at + fraction[0].length);
      const next = middle === -1 ? -1 : middle + /^\s*/.exec(tex.slice(middle))[0].length;
      const end = tex[next] === '{' ? groupEnd(tex, next) : -1;
      if (end !== -1 && holdsVariable(tex.slice(at, end))) { out += ' '; at = end; continue; }
    } else if ('(['.includes(tex[at])) {
      const end = groupEnd(tex, at);
      const inside = end === -1 ? '' : tex.slice(at + 1, end - 1);
      if (/[+\-−]/.test(inside) && !inside.includes('=') && holdsVariable(inside)) { out += ' '; at = end; continue; }
    }
    out += tex[at];
    at += 1;
  }
  return out;
};
/** `STEM_NUMBER_UNIT` on a span without such coefficients and expressions: a value set with its unit inside a stem's math. */
export const stemValueUnit = (tex) => STEM_NUMBER_UNIT.test(withoutExpressions(String(tex).replace(COEFFICIENT_UNIT, ' ')));

/**
 * Is this inline math nothing but a symbol set equal to a value with its
 * unit — `q = -2.9\ \text{kJ}`, `T_\text{i} = 248\ {}^\circ\text{C}`? In
 * running text that is the symbol in math and the value and unit in prose
 * (`$q$ = −2.9 kJ`), body and stem alike (Derek, November 14, 2026).
 * Arithmetic stays math: a fraction, a product, a relation between two
 * quantities (`1\ \text{ppm} = 10^{3}\ \text{ppb}`), a formula in words.
 * So does an equation between numbers, whatever signs or bars are about
 * them: `\lvert -0.75\rvert\ \text{km} = 0.75\ \text{km}` gives no symbol
 * a value (Physics 1's Example 3.1).
 */
export function symbolValueUnit(tex) {
  const sides = String(tex).split('=');
  if (sides.length !== 2) return false;
  const [left, right] = sides.map((side) => side.trim());
  if (!left || /^[\d+\-−(]|\\t?frac|\\times|\\div|\\cdot/.test(left) || STEM_NUMBER_UNIT.test(left)) return false;
  // A symbol, not a quantity named in words ("percent yield = …").
  if (/^\\(?:text|mathrm)\s*\{/.test(left) || /^\\%/.test(left)) return false;
  // …and a symbol has a letter of its own: bars, units, and spaces are none.
  if (!/[A-Za-zΑ-Ωα-ω]/.test(left.replace(/\\(?:text|mathrm)\s*\{[^{}]*\}|\\(?:left|right|[lr]?vert|[lr]Vert|bigl?|bigr|[,;:! ])/g, ' '))) return false;
  const value = /^[+\-−]?\d[\d.]*(?:\{,\}\d+)*\s*(?:\\times\s*10\s*\^\s*(?:\{[^{}]*\}|-?\d)\s*)?(?:\\ |\\,)\s*(.+)$/.exec(right);
  if (!value) return false;
  const unit = value[1];
  return /^(?:\\(?:text|mathrm)\s*\{|\{\}\^\\circ)/.test(unit) && !/\\t?frac|\\times|\\div|[+=]|\\left|\\right/.test(unit);
}

// ---- the lint ----------------------------------------------------------------

/**
 * The registries of named Chemistry lints, each with the list of those that
 * are on: what lintLeaks runs on a Chemistry page, and — for the names
 * tools/lint/physics-rulings.mjs rules `on` — on a Physics page. Every lint
 * takes `(text, items, filename)`. A function, not a constant: several of
 * the lint modules import this one, so their registries are not yet bound
 * when this module is evaluated first.
 */
export const chemistryLintRegistries = () => Object.freeze([
  // The lints the readings of 12.3–12.4 asked for that are on (chemistry-ch12.mjs).
  [CH12_LINTS, CH12_LINTS_ON],
  // And those the 12.5–12.6 reading asked for (chemistry-ch12c.mjs).
  [CH12C_LINTS, CH12C_LINTS_ON],
  // And those the 12.7–13.2 readings asked for (chemistry-ch13.mjs).
  [CH13_LINTS, CH13_LINTS_ON],
  // And those the 13.3–13.4 readings asked for (chemistry-ch13b.mjs).
  [CH13B_LINTS, CH13B_LINTS_ON],
  // And chapter 14's: a logarithm's answer is not asked by `sig-figs` (chemistry-ch14.mjs).
  [CH14_LINTS, CH14_LINTS_ON],
  // And the end-of-page rules chapter 14's authors dropped, each behind its own switch (chemistry-ch14b.mjs).
  [CH14B_LINTS, CH14B_LINTS_ON],
  // And those the 14.3–14.7 readings asked for (chemistry-ch14c.mjs).
  [CH14C_LINTS, CH14C_LINTS_ON],
  // And those the 15.1–15.2 readings asked for (chemistry-ch15.mjs).
  [CH15_LINTS, CH15_LINTS_ON],
  // And those the 16.3–16.4 readings asked for (chemistry-ch16.mjs).
  [CH16_LINTS, CH16_LINTS_ON],
  // And those the chapter 17 readings asked for (chemistry-ch17.mjs).
  [CH17_LINTS, CH17_LINTS_ON],
  // And those the 17.5–17.7 readings asked for (chemistry-ch17b.mjs).
  [CH17B_LINTS, CH17B_LINTS_ON],
  // And the gate work deferred to chapter 18 (chemistry-ch18.mjs).
  [CH18_LINTS, CH18_LINTS_ON],
  // And those the 18.8–18.9 readings asked for (chemistry-ch18b.mjs).
  [CH18B_LINTS, CH18B_LINTS_ON],
  // And those the chapter 19 lessons asked for (chemistry-ch19.mjs).
  [CH19_LINTS, CH19_LINTS_ON],
  // And those the chapter 20 readings asked for (chemistry-ch20.mjs).
  [CH20_LINTS, CH20_LINTS_ON],
  // And those the chapter 21 readings asked for (chemistry-ch21.mjs).
  [CH21_LINTS, CH21_LINTS_ON],
  // And those the 21.5–21.6 readings asked for (chemistry-ch21b.mjs).
  [CH21B_LINTS, CH21B_LINTS_ON],
  // And those the 18–21 block's consolidation built from "Graded items" (chemistry-consolidation-c.mjs).
  [CONSOLIDATION_C_LINTS, CONSOLIDATION_C_LINTS_ON],
  // And those the 18–21 consolidation turned out of "Shape rows" (chemistry-consolidation-b.mjs).
  [CONSOLIDATION_B_LINTS, CONSOLIDATION_B_LINTS_ON],
  // And those the 18–21 consolidation turned out of "Exercises" (chemistry-consolidation-a.mjs).
  [CONSOLIDATION_A_LINTS, CONSOLIDATION_A_LINTS_ON],
  // And the one the 18–21 consolidation turned out of the run recipe (chemistry-consolidation-d.mjs).
  [CONSOLIDATION_D_LINTS, CONSOLIDATION_D_LINTS_ON],
  // And the footer's disclosure of a dead address and of the WebP figures (chemistry-links.mjs).
  [LINK_LINTS, LINK_LINTS_ON],
  // And a plus sign on every positive signed display (chemistry-display-sign.mjs).
  [DISPLAY_SIGN_LINTS, DISPLAY_SIGN_LINTS_ON],
  // And the templates of a corrected key's Source note (chemistry-source-note.mjs).
  [SOURCE_NOTE_LINTS, SOURCE_NOTE_LINTS_ON],
  // And the playbook rules a consolidation turned into gates (chemistry-page.mjs).
  [PAGE_LINTS, PAGE_LINTS_ON],
]);

/**
 * Every `\ce{…}` in `tex` whose last character before its closing brace is a
 * period, comma, or semicolon, as `{ index, written, mark }` (index of the
 * `\ce`). Braces nest (`\ce{X_{(l)}}`), and a backslash escapes the next
 * character.
 */
export function ceTrailingPunctuation(tex) {
  const hits = [];
  for (const m of tex.matchAll(/\\ce\s*\{/g)) {
    let depth = 1;
    let at = m.index + m[0].length;
    for (; at < tex.length && depth; at++) {
      if (tex[at] === '\\') { at++; continue; }
      if (tex[at] === '{') depth++;
      else if (tex[at] === '}') depth--;
    }
    if (depth) continue;
    const close = at - 1;
    const mark = tex[close - 1];
    if (/[.,;]/.test(mark) && tex[close - 2] !== '\\') hits.push({ index: m.index, written: tex.slice(m.index, close + 1), mark });
  }
  return hits;
}

/*
 * The rate laws a page's BODY prints, with where each stands: every run from
 * "rate =" through its bracketed factors and orders, in prose or Unicode
 * (`rate = k[NO]²[Cl₂]`) or in math (`$\text{rate} = k[\ce{NO}]^2[\ce{Cl2}]$`),
 * or the last link of a chain (`\text{rate} = k[\ce{NO}]^m[\ce{Cl2}]^n = k[\ce{NO}]^2[\ce{Cl2}]`, 12.3),
 * read by the grader's own reader (`chemCanon(…, 'rate-law')`). An item's own
 * text is no body: its shortcode is blanked first.
 */
const RATE_LAW_IN_BODY = /(?:\brate\s*)?=\s*k(?![A-Za-z_])(?:\s*\\?\[[^\][\n]*\\?\](?:\s*\^\s*\{[^}\n]*\}|\s*\^\s*-?\d+|[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)?)*(?![ \t]*[\^_[(])(?![A-Za-z0-9])/gi;
export function bodyRateLaws(text) {
  const blank = (match) => match.replace(/[^\n]/g, ' ');
  const body = String(text)
    .replace(/\{\{<\s*(selfcheck|multiplechoice|sortbins)\b[\s\S]*?\{\{<\s*\/\1\s*>\}\}/g, blank)
    .replace(/\{\{<\s*(?:fillin|textin|graphplot)\b[\s\S]*?>\}\}/g, blank);
  // Math as it prints: \text{rate}, \ce{NO}, \left[ … \right], the braces of a group.
  const printed = body.replace(/\\(?:text|mathrm|ce)\s*\{([^{}]*)\}/g, (match, inner) => inner.padEnd(match.length, ' '))
    .replace(/\\(?:left|right)\s*(?=[[\]])/g, (match) => ' '.repeat(match.length));
  return [...printed.matchAll(RATE_LAW_IN_BODY)]
    .map((match) => ({ index: match.index, printed: match[0].replace(/\s+/g, ' ').trim(), canon: chemCanon(`rate ${match[0].replace(/^\s*rate\s*/i, '')}`.replace(/\\\[/g, '[').replace(/\\\]/g, ']'), 'rate-law') }))
    .filter((entry) => entry.canon);
}

/*
 * A rate law the body prints keys a rate-law item, and the page cannot move
 * the body: the footer discloses it (playbook "The footer", "A body table or
 * figure that prints the key of a later item the page cannot move") in a
 * clause that says the body "prints the rate law" (12.3's printed-25
 * exercise, its law printed in the example above). `anywhere: false` reads
 * the body ABOVE the item; `true`, the whole body outside every item and
 * the footer (12.3's list of rate laws below the acetaldehyde item).
 */
// Read anywhere in the body since November 27, 2026 (measured silent on the book).
export const RATE_LAW_ANYWHERE = true;
export function rateLawFooterHits(text, items, { anywhere = false } = {}) {
  const footers = [...String(text).matchAll(/<small>This\b[\s\S]*?<\/small>/g)];
  const laws = bodyRateLaws(String(text).replace(/<small>This\b[\s\S]*?<\/small>/g, (match) => match.replace(/[^\n]/g, ' ')));
  const disclosed = footers.some((footer) => /prints the rate law/.test(footer[0]));
  const hits = [];
  for (const item of items.filter((entry) => entry.kind === 'textin' && entry.params.answerForm === 'rate-law')) {
    const key = chemCanon(item.params.answer, 'rate-law');
    const printed = key && laws.find((law) => (anywhere || law.index < item.index) && law.canon === key);
    if (printed && !disclosed) {
      hits.push({ index: item.index, message: `${labelOf(item.kind, item.params)}: the body ${printed.index < item.index ? 'above' : 'below'} prints its key's law (${JSON.stringify(printed.printed)}, line ${String(text).slice(0, printed.index).split('\n').length}) — say so in the footer, in a clause that says the body "prints the rate law" of the item and names the item, never the law (playbook "The footer")` });
    }
  }
  return hits;
}

export function lintLeaks(src, filename = '') {
  // A path is read by its segments (book, chapter, practice set), so it is
  // normalized first: `09-joints//02-…` names the same page as the clean path.
  if (filename) filename = path.normalize(filename);
  const errors = [];
  const err = (i, msg) => errors.push(`L${lineOf(src, i)}: ${msg}`);
  const book = bookKeyOf(filename);
  const lifeSciences = book.startsWith('life-health-sciences/');
  // Chemistry 2e: Unicode formulas in prose like the life sciences, and
  // `\ce{…}` for every formula inside math (docs/subjects/chemistry.md).
  const chemistry = book === 'physical-sciences/chemistry';
  // University Physics Volume 1 (and Volumes 2 and 3 when pinned): the same
  // page as Chemistry's, none of its chemical notation (tools/lib/books.mjs;
  // each rule below was ruled for it, tools/lint/physics-rulings.mjs).
  const physics = subjectOf(filename) === 'physics';
  // A rule both books are held to asks `physical`; one about chemical
  // notation or a chemistry item's field asks `chemistry` (the Physics 1
  // gate rulings of December 23, 2026).
  const physical = chemistry || physics;
  // A chapter's Chapter Review page: a section page's rules, less those
  // physics-review-rulings.mjs rules off, and its own (physics-review.mjs).
  const isChapterReview = reviewChapterOf(filename) !== null;
  // Code examples and HTML comments are documentation, not authored content.
  const text = maskCode(src).replace(/<!--[\s\S]*?-->/g, blankPreservingOffsets);

  // ---- HTML character references in shortcode params -----------------------
  // Hugo templates escape attribute text, so `alt="a &quot;Sunlight&quot;
  // box"` ships as `&amp;quot;Sunlight&amp;quot;` and a screen reader reads
  // "ampersand quot" aloud (Biology 8.1 and 47.1, twelve of them in two
  // alts). Authors reached for the entity because a bare `"` ends the param;
  // the fix is a character that does not: ‘…’ or '…'. Body prose is not
  // touched — Markdown decodes `&lt;` there and it renders correctly.
  for (const name of Object.keys(SHORTCODE_PARAMS)) {
    for (const { params, index } of shortcodes(text, name)) {
      for (const [param, value] of Object.entries(params)) {
        const m = /&(?:[a-z][a-z0-9]*|#\d+|#x[0-9a-f]+);/i.exec(value);
        if (m) {
          err(index, `${name}: param \`${param}\` holds the HTML character reference \`${m[0]}\` — the template escapes attribute text, so it ships double-escaped and a screen reader reads the entity's letters; write the character itself (‘…’ or '…' for quotation marks)`);
        }
      }
    }
  }

  // ---- chemistry in ASCII ---------------------------------------------------
  // Life-science prose writes formulas and ions with Unicode sub- and
  // superscripts (docs/subjects/life-sciences.md, Notation). The ASCII form
  // is not just untidy: a screen reader voices `Ca2+` as "C a 2 plus", the
  // same as a coefficient, where `Ca²⁺` is read as a superscript; and
  // `CO2`/`CO₂` are two different strings to the site search. Microbiology
  // 8.3 had flattened about twenty of its source's `H<sup>+</sup>` to `H+`
  // beside five `H⁺`. Alt and longdesc text is held to the same form (it is
  // read aloud, which is the point); `accept` members are exempt because
  // they are what a learner types, and math spans are TeX.
  // Physics is read with the life sciences' short element table: the whole
  // table holds more symbols that are quantity letters too.
  if (lifeSciences || physical) {
    const visible = notationText(src);
    // An abbreviation the page defines in parentheses after the name whose
    // initials it is — "glucose-6-phosphate (G6P)", "fructose-6-phosphate
    // (F6P)" (16.4's printed 62) — is a name, not a formula, wherever the
    // page prints it. "carbon dioxide (CO2)" defines nothing: CO2 is no
    // initials of "carbon dioxide".
    const defined = new Set([...src.matchAll(/([A-Za-z0-9]+(?:-[A-Za-z0-9]+)+|[A-Za-z]+(?: [A-Za-z0-9]+)+)\s+\(([A-Z][A-Za-z0-9]{1,7})\)/g)]
      .filter((match) => match[1].split(/[-\s]+/).map((piece) => (/^\d+$/.test(piece) ? piece : piece[0])).join('').toUpperCase() === match[2].toUpperCase()
        || match[1].split(/[-\s]+/).slice(-match[2].replace(/\d+/g, 'D').length).map((piece) => (/^\d+$/.test(piece) ? piece : piece[0])).join('').toUpperCase() === match[2].toUpperCase())
      .map((match) => match[2]));
    for (const m of visible.matchAll(FORMULA_RE)) {
      if (defined.has(m[0])) continue;
      // A token wrapped whole in quotation marks is a quotation of the
      // string itself (a Source note naming the printed "N2N2"), and one
      // wrapped in asterisks is an italic gene symbol (*USP14*).
      const around = visible[m.index - 1] + visible[m.index + m[0].length];
      if (/^(?:["“”'‘’]{2}|\*\*|__)$/.test(around ?? '')) continue;
      // A maker's name for a model, "Hummer H2 SUV" (Physics 1 6.4's drag
      // table): a capitalised name before it and the kind of vehicle after it.
      // "An H2 SUV" and "Liquid H2" are still hydrogen.
      const [ahead, behind] = [visible.slice(Math.max(0, m.index - 200), m.index), visible.slice(m.index + m[0].length, m.index + m[0].length + 40)];
      if (/(?:^|[^\p{L}])(?!(?:An?|The|This|Each|Every|One|Liquid|Compressed)\s)\p{Lu}\p{Ll}+ $/u.test(ahead) && /^ (?:SUV|sedan|coupe|pickup|minivan|hatchback|motorcycle)\b/i.test(behind)) continue;
      // A contributor's account name in a photograph's credit, with the agency
      // after a slash: "(credit a: modification of work by OS541/DoD" (6.1).
      if (/\(credit\b[^()]*(?:\bby|\band|[:,;]) $/.test(ahead) && /^\/\p{Lu}/u.test(behind)) continue;
      // The one formula a stem prints as it is TYPED: the closing sentence
      // of a hydrate item, "Type the dot as a period, as in CuSO4.5H2O."
      // (the hydrate rule below requires it, so this rule cannot refuse it).
      if (chemistry && /Type the dot as a period, as in $/.test(visible.slice(Math.max(0, m.index - 40), m.index))) continue;
      const uni = unicodeFormula(m[0], { chemistry });
      if (uni) err(m.index, `ASCII chemistry \`${m[0]}\` — write \`${uni}\` with Unicode sub/superscripts (a screen reader reads \`${m[0]}\` as letters and a bare number); only an \`accept\` member stays typeable ASCII`);
    }
  }

  // ---- a formula set by hand inside math ------------------------------------
  // In the Chemistry book every formula inside `$…$` or `$$…$$` is
  // `\ce{…}`: Hugo's KaTeX carries mhchem, which sets the symbols upright,
  // the counts as subscripts, the charges as superscripts, and the reaction
  // arrows at their proper length from one plain spelling. handSetFormulas()
  // has the three hand spellings and what it deliberately does not flag.
  // On Physics only the two upright spellings are read.
  if (physical) {
    for (const span of mathSpans(src, { maskCode: true })) {
      // `tex` starts after the opening delimiter: one `$` inline, two for display.
      const texStart = span.index + (span.display ? 2 : 1);
      for (const hit of handSetFormulas(span.tex, { bareRuns: chemistry })) {
        const reason = hit.why === 'italic'
          ? 'math sets bare letters italic, as variables, so this prints as a product of them'
          : 'a formula spaced by hand never matches the ones mhchem sets beside it';
        err(texStart + hit.index, `formula \`${hit.written}\` is set by hand inside math — write \`\\ce{${ceSpelling(hit.written)}}\` (${reason})`);
      }
    }
  }

  // ---- a symbol with its value, in running text ------------------------------
  // One form wherever a sentence gives a symbol its value: the symbol in
  // math, the equals sign, value, and unit in prose — `$q$ = −2.9 kJ` — so a
  // worked example and the exercise under it read alike (the stem half of
  // the rule is the unit lint further down; a stem's math is also spoken
  // whole). An `answerDisplay` is a math display, not a sentence, and
  // display math keeps `\Delta H = -92.2\ \text{kJ}`.
  // An environment inside `$…$` (`\begin{array}` rows: 17.4's half-cell
  // stacks, 17.5's "cell:" arrays) is a stacked display, not a sentence, and
  // keeps display math's form; read whole, it was refused with one "=" and
  // passed with two (the 17.5 gate run, December 4, 2026).
  if (physical) {
    for (const span of mathSpans(src, { maskCode: true })) {
      if (span.display || /\\begin\s*\{/.test(span.tex) || !symbolValueUnit(span.tex)) continue;
      const lineStart = src.lastIndexOf('\n', span.index) + 1;
      const param = /(\w+)="(?:[^"\\]|\\.)*$/.exec(src.slice(lineStart, span.index))?.[1];
      if (param === 'answerDisplay' || param === 'answer' || param === 'question') continue;
      err(span.index, `\`$${span.tex.slice(0, 50)}$\` sets a symbol's value and unit inside inline math — in running text the symbol is math and the value and unit are prose: \`${physics ? '$a$ = −9.8 m/s²' : '$q$ = −2.9 kJ'}\` (the minus sign U+2212)`);
    }
  }

  // ---- a character the build's KaTeX refuses inside \text{…} --------------
  // The gates render math with `strict: 'ignore'`; Hugo's build renders with
  // strict mode on, which refuses some Unicode inside a text group — ≡, ×,
  // −, Greek letters — and fails the whole build (7.5's `D_\text{C≡O}`, which
  // `verify-section` passed). Every book: the build is one.
  for (const span of mathSpans(src, { maskCode: true })) {
    const texStart = span.index + (span.display ? 2 : 1);
    for (const { group, character } of strictTextProblems(span.tex)) {
      err(texStart, `\`${group}\` holds "${character}" (U+${character.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')}), which the build's KaTeX (strict mode) refuses inside a text group and fails the site build on — write it as math outside the group (\\equiv, \\times, -, \\alpha), or in \\ce{…}`);
    }
  }

  // ---- punctuation closing a \ce{…} ------------------------------------------
  // mhchem reads a period, comma, or semicolon typed last inside `\ce{…}` as
  // part of the formula and draws a period as a raised dot (the hydrate
  // dot), so `\ce{H2O.}` prints "H₂O·". The sentence's punctuation goes
  // after the closing `$`, where the glue span holds it on the formula's line.
  // Every book: `\ce` is the Chemistry book's, but a formula anywhere is read
  // the same way.
  for (const span of mathSpans(src, { maskCode: true })) {
    const texStart = span.index + (span.display ? 2 : 1);
    for (const hit of ceTrailingPunctuation(span.tex)) {
      err(texStart + hit.index, `\`${hit.written}\` ends with \`${hit.mark}\` inside the braces — mhchem draws it as part of the formula (a period as a raised dot); put the punctuation after the closing \`$\``);
    }
  }

  // ---- items in page order -----------------------
  const KINDS = ['fillin', 'multiplechoice', 'graphplot', 'textin', 'selfcheck', 'sortbins'];
  const items = KINDS.flatMap((kind) => [...shortcodes(text, kind)].map((sc) => ({ kind, ...sc })))
    .sort((a, b) => a.index - b.index);
  // The Practice block (`## Practice` to the next `## `), or the whole of a
  // Knowledge Check. A body item sits under prose that prints its topic
  // anyway, at the source's own note position, so adjacency means nothing
  // there; in a Practice group the item above is the last thing read.
  const isKnowledgeCheck = /knowledge-check-\d+-\d+\.md$/.test(filename);
  // A Chapter Review page's block is its two problem headings (graded-block.mjs).
  const [practiceStart, practiceEnd] = isKnowledgeCheck ? [-1, text.length] : (gradedBlock(text) ?? [Infinity, text.length]);
  const inPractice = (index) => index > practiceStart && index < practiceEnd;

  // ---- "Type a fraction as 1/2." never on an expression in a variable ------
  // A change in an ICE table keyed `\frac{4}{3}x` (Chemistry 2e 13.4): typed
  // as told, "4/3x" is 4/(3x) and graded wrong, and the sentence on only some
  // blanks says which ones are fractions. The math field draws what "/" makes.
  for (const item of items) {
    if (!physical || item.kind !== 'fillin') continue;
    if (/^[+-]?(?:\\[td]?frac\{\d+\}\{\d+\})?\d*(?:\.\d+)?[a-z]$/.test(String(item.params.answer ?? '').trim())
      && /Type a fraction as 1\/2\./.test(String(item.params.question ?? ''))) {
      err(item.index, `${labelOf('fillin', item.params)}: its key is an expression in a variable, which no fraction sentence fits ("4/3x" is read as 4/(3x)) — remove "Type a fraction as 1/2."`);
    }
  }
  for (let k = 0; k < items.length; k += 1) {
    const item = items[k];
    if (item.kind !== 'textin') continue;
    const where = labelOf('textin', item.params);
    const spellings = gradedSpellings(item.params);

    // ---- the key carries an operator the text grader drops (Chemistry) -----
    // The text grader reads `/`, `·`, `×`, `*`, and `°` as spaces, so
    // `kg/m3` and `kg·m3` are one string and `°K` is `K`. A derived unit's
    // quotient-or-product is the very thing such an item tests, and the body
    // teaches that kelvin takes no degree sign: the pilot's 1.4 page marked
    // "meters·second" right for a speed and "°K" right for a temperature.
    // Such a key is a `multiplechoice` whose distractors are the product,
    // the inverse, and the degree-marked form.
    // ---- a formula keyed as a word (Chemistry) -------------------------------
    // The word grader lowercases and drops punctuation: `CO` passes for `Co`,
    // `No` for `NO`, `FeCl3` for `FeCl₃·2H₂O`'s first half typed alone.
    // A key that reads as a formula declares answerForm="formula" (and an
    // equation "equation"), which grades capitals, subscripts, and charge.
    if (chemistry && item.params.answerForm === undefined) {
      const key = String(item.params.answer ?? '').trim();
      const question = String(item.params.question ?? '');
      const marked = /[\d₀-₉⁰¹²³⁴-⁹⁺⁻()[\]·^]/.test(key) || (key.match(/[A-Z]/g) || []).length >= 2;
      const symbol = /^[A-Z][a-z]?$/.test(key) && /\b(?:symbol|formula)/i.test(question);
      if (/[‖║∥]|\|\|/.test(key) && isCellSchematic(key)) {
        // The word grader drops the lines and the charges: the two half-cells
        // exchanged would pass, and so would a line for a comma.
        err(item.index, `${where}: its key ${JSON.stringify(key)} is a cell schematic graded as words — declare answerForm="cell"`);
      } else if (/^rate\s*=\s*k\b/i.test(key)) {
        // The word grader drops the brackets and the superscripts: k[NO]²[Cl₂]
        // would pass for k[NO][Cl₂]², and the factors in another order fail.
        err(item.index, `${where}: its key ${JSON.stringify(key)} is a rate law graded as words — declare answerForm="rate-law"`);
      } else if (/^(?:\[[^\]]+\]|[KQ][A-Za-z]{0,3})\s*=.*[[(]/.test(key) && chemCanon(key, 'mass-action')) {
        // The word grader drops the brackets, the slash, and the powers:
        // [NH₃]²/([N₂][H₂]³) would pass for its own inverse.
        err(item.index, `${where}: its key ${JSON.stringify(key)} is a mass-action expression graded as words — declare answerForm="mass-action"`);
      } else if (/⟶|→|⇌|->/.test(key)) {
        err(item.index, `${where}: its key ${JSON.stringify(key)} is an equation graded as words — declare answerForm="equation"`);
      } else if (isConfiguration(key)) {
        // The word grader drops the superscripts' meaning and the order:
        // `1s22s22p6` would have to be typed as the key's characters.
        err(item.index, `${where}: its key ${JSON.stringify(key)} is an electron configuration graded as words — declare answerForm="configuration"`);
      } else if (isQuantumSet(key)) {
        // The word grader reads "4 0 0 +1/2" as four words: another possible
        // set of the shell and subshell (any mₗ, either spin) is refused.
        err(item.index, `${where}: its key ${JSON.stringify(key)} is a set of quantum numbers graded as words (only the key's own set passes) — declare answerForm="quantum-numbers"`);
      } else if (/[<>]/.test(key) && chemCanon(key, 'ordering')) {
        // The word grader drops `<`, so the members typed in ANY order pass.
        err(item.index, `${where}: its key ${JSON.stringify(key)} is an ordering graded as words (the word grader drops "<", so any order passes) — declare answerForm="ordering"`);
      } else if ((marked || symbol) && readSpecies(key).length) {
        err(item.index, `${where}: its key ${JSON.stringify(key)} is a chemical formula graded as a word (the word grader ignores capitals, so "CO" passes for "Co") — declare answerForm="formula"`);
      }
    }

    // ---- a hydrate key says how its dot is typed (Chemistry) ----------------
    // The formula field's guide shows subscripts and a charge and nothing
    // else. A centered dot is on no keyboard, and nothing on the 2.7 page
    // said the grader reads a period for it (the rendered-page reading).
    if (chemistry && item.params.answerForm === 'formula' && String(item.params.answer ?? '').includes('·')
      && !/Type the dot as a period, as in \S+\.\S+\./.test(String(item.params.question ?? ''))) {
      err(item.index, `${where}: its key is a hydrate's formula, and the field's guide does not say how a centered dot is typed — close the stem "Type the dot as a period, as in Na2CO3.10H2O." (a hydrate whose formula holds no key of the page)`);
    }

    // ---- a half-reaction key says how its electron is typed (Chemistry) ----
    // The equation field's guide shows subscripts, a charge, and the arrow.
    // Nothing on the 4.2 page said an electron is typed at all, and a bare
    // "2e" does not read (the rendered-page reading of Chemistry 4.2).
    if (chemistry && item.params.answerForm === 'equation' && /(?:^|[\s+⟶])\d*\s*e⁻/.test(String(item.params.answer ?? ''))
      && !/Type an electron as e-\./.test(String(item.params.question ?? ''))) {
      err(item.index, `${where}: its key is a half-reaction, and the field's guide does not say how an electron is typed — close the stem "Type an electron as e-."`);
    }

    // ---- a key with a fractional coefficient says how a fraction is typed --
    // A formation equation is written for one mole of its product (Chemistry
    // 2e 5.3: "4C(s, graphite) + 5H₂(g) + ½O₂(g) ⟶ C₂H₅OC₂H₅(l)"), and the
    // equation field's guide says nothing of fractions: ½ is on no keyboard.
    if (chemistry && item.params.answerForm === 'equation' && hasFractionalCoefficient(item.params.answer)
      && !/Type a fraction as 1\/2\./.test(String(item.params.question ?? ''))) {
      err(item.index, `${where}: its key has a fractional coefficient, and the field's guide does not say how a fraction is typed — close the stem "Type a fraction as 1/2."`);
    }

    // ---- a configuration or an ordering says how it is typed -----------------
    // Neither field carries a typing guide (a configuration's would print a
    // configuration, an ordering's a list), so the stem closes with the
    // sentence — one that prints no key: "Type each subshell as 1s2 2s2 …"
    // would hand over the start of every configuration in the book.
    if (chemistry && item.params.answerForm === 'configuration'
      && !String(item.params.question ?? '').includes(CONFIGURATION_CLOSING)) {
      err(item.index, `${where}: an electron configuration's field has no typing guide — close the stem "${CONFIGURATION_CLOSING}"`);
    }
    if (physical && item.params.answerForm === 'ordering'
      && !String(item.params.question ?? '').includes(ORDERING_CLOSING)) {
      err(item.index, `${where}: an ordering's field has no typing guide — close the stem "${ORDERING_CLOSING}"`);
    }
    // A cell schematic's field has no guide either (Chemistry 17.2): the stem
    // closes with how the two lines are typed, and with "leave out
    // concentrations" unless it already says to omit them.
    if (chemistry && item.params.answerForm === 'cell') {
      const problem = cellClosingProblem(item.params.question);
      if (problem) err(item.index, `${where}: a cell schematic's field has no typing guide — ${problem}`);
      const unnamed = cellUnnamedElement(item.params.question, item.params.answer);
      if (unnamed) err(item.index, `${where}: the key's ${unnamed} is nowhere in the stem — name the electrode the learner is to use ("using platinum as an inert electrode as needed")`);
    }
    // ---- a hybridization label (Chemistry chapter 8) ------------------------
    // A plain text-in whose grader folds the label's writings (`sp3d`,
    // `sp^3d`, "sp3d hybridized"): no accept, no form, the key in the book's
    // print, and the stem closing with how a superscript is typed.
    const hybridKey = String(item.params.answer ?? '').normalize('NFKC').toLowerCase().replace(/[\s^{}]/g, '');
    if (chemistry && /^sp\d?(?:d\d?)?$/.test(hybridKey)) {
      const problems = [];
      if (!HYBRID_KEYS.includes(item.params.answer)) problems.push(`its key ${JSON.stringify(item.params.answer)} is written in print, with Unicode superscripts (${HYBRID_KEYS.join(', ')})`);
      if (!String(item.params.question ?? '').trim().endsWith(HYBRID_CLOSING)) problems.push(`the stem closes, last, "${HYBRID_CLOSING}"`);
      if (item.params.accept !== undefined) problems.push('it takes no `accept` (the grader folds every writing of the label)');
      if (item.params.answerForm !== undefined) problems.push('it declares no `answerForm`');
      if (problems.length) err(item.index, `${where}: a hybridization label — ${problems.join('; ')}`);
    }
    if (chemistry && item.params.answerForm === 'quantum-numbers'
      && !String(item.params.question ?? '').includes(QUANTUM_CLOSING)) {
      err(item.index, `${where}: a set of quantum numbers' field has no typing guide — close the stem "${QUANTUM_CLOSING}"`);
    }
    if (item.params.answerForm === 'quantum-numbers') {
      const printed = quantumStemAnswers(item.params.question, item.params.answer);
      if (printed) err(item.index, `${where}: the stem prints ${JSON.stringify(printed)}, a set of quantum numbers for the key's own n and l — the stem answers the item`);
    }
    if (item.params.answerForm === 'ordering') {
      const printed = orderingStemAnswers(item.params.question, item.params.answer);
      if (printed) err(item.index, `${where}: the stem prints the members as ${JSON.stringify(printed)}, in the key's order or its reverse — the stem answers the item: list the members alphabetically`);
    }

    if (physical && item.params.answerForm === undefined) {
      const operator = [String(item.params.answer ?? ''), ...String(item.params.accept ?? '').split('|')]
        .find((member) => /[\/·×*°]/.test(member));
      if (operator) {
        err(item.index, `${where}: its key ${JSON.stringify(operator)} carries an operator or degree sign the text grader reads as a space (a product would pass for the quotient, "°K" for "K") — ask a derived unit or a degree-marked unit as a \`multiplechoice\``);
      }
    }

    // ---- the key is a word of its own objective heading (Chemistry) -------
    // Chemistry 2e keys only half its exercises, so an objective with no
    // keyed exercise is covered by fillers alone — and the easy filler is a
    // recall of the objective's own words. The pilot's 1.2 page filled
    // "Distinguish between mass and weight" with two textins keyed `weight`
    // and `mass`: with the heading printing both, each is answered by
    // elimination, and nothing else in the group was graded. The
    // life-sciences books treat a heading-printed key as a preference (their
    // groups always hold keyed source items too); here it is the rule.
    if (physical && inPractice(item.index)) {
      const before = text.slice(0, item.index);
      const headings = [...before.matchAll(/^###[ \t]+(.+)$/gm)];
      const heading = headings.length ? headings[headings.length - 1] : null;
      if (heading && heading.index > practiceStart) {
        const headingText = normalizeText(heading[1]);
        const printed = spellings.find((s) => containsWholeWordRun(headingText, s.norm));
        if (printed) {
          err(item.index, `${where}: its key ${JSON.stringify(printed.member)} is printed (as ${JSON.stringify(printed.norm)}) in its own objective heading \`### ${heading[1].trim()}\` — a filler's key is never a word its heading prints; blank a word of the body sentence the heading does not print`);
        }
      }
    }

    // ---- the "directly above" leak ----------------------------------------
    // The item directly above a `textin` is the last thing a learner read
    // before the blank, so if its stem, its options, or its hint prints the
    // key — or a plural or singular the grader folds onto it — the recall
    // item is answered
    // by copying. This was the top defect class of A&P chapter 1 (the
    // `X-ray` textin under "…which of the following are X-rays best used to
    // visualize?"; `nutrient` under "…statements about nutrients…";
    // `isotope` under "It has seven stable isotopes"), and 42 textins in
    // Biology and Microbiology sat directly under a multiple choice that
    // offered their key as an option. A hint or stem further up the page is
    // not this rule: measured September 2026, "anywhere on the page" hit
    // topic words by the hundred and was rejected (docs/subjects/
    // microbiology.md). "Directly above" is the previous interactive item
    // of a Practice block or Knowledge Check, across a `###` group heading too:
    // the last item of one group and the first textin of the next sit one
    // above the other on the page (Biology 3.3: an option "histones" over a
    // `histone` cloze). It landed with the A&P
    // hits fixed by that book's own re-review and 289 Biology and
    // Microbiology groups (Knowledge Checks included) cleared: 285 by
    // moving recall items up the group, which leaves every source item's
    // relative order alone, and four by hand, three of them with a reworded
    // author-written hint. Source stems and options are never edited to
    // pass it — order the group so the recall item comes before the items
    // that print its key.
    const prev = items[k - 1];
    const leak = prev && inPractice(item.index) && inPractice(prev.index) ? directlyAboveLeak(prev, item) : null;
    if (leak?.option) {
      // The documented special case, with its own message: a whole option
      // that IS the key (a distractor, or the same fact keyed twice back to
      // back, where the multiple choice's feedback hands it over).
      err(item.index, `${where}: the multiplechoice directly above it offers ${JSON.stringify(leak.member)} as an option — the textin's own key; order the group so the recall item comes first (source options are never edited)`);
    } else if (leak) {
      err(item.index, `${where}: its key ${JSON.stringify(leak.member)} is printed (as ${JSON.stringify(leak.norm)}) in the ${leak.field} of the ${prev.kind} directly above it — order the group so the recall item comes before the items that print its key, or word that hint by role`);
    }

    // ---- the hint prints a root or derivative of the key ------------------
    // lints.mjs already refuses a hint that prints an accepted spelling as a
    // whole-word run. What it cannot see is the key inside a longer word or
    // a word built on the key's root: A&P 1.4 "…and the micronutrients are
    // the three basic classes of this" (`nutrient`), 1.6 "This word also
    // names 'pronation'" (`prone`) and "'supination'" (`supine`); Biology's
    // "phospholipids" for `lipid`, "Metabolomics" for `metabolome`,
    // "lignified" for `lignin`. So for a one-word spelling of five letters or
    // more, a hint word that CONTAINS it, or that shares its first
    // max(4, length − 2) letters, prints the answer's root. Under five
    // letters a key is a syllable of too many unrelated words (`cell` in
    // "cellulose", `ion` everywhere), so it is left to the whole-word rule.
    const hint = normalizeText(item.params.hint || '');
    if (hint) {
      const hintWords = hint.split(' ');
      let found = null;
      for (const { member, norm } of spellings) {
        if (found) break;
        if (norm.includes(' ') || norm.length < 5 || norm !== normalizeText(member)) continue;
        const need = Math.max(4, norm.length - 2);
        for (const word of hintWords) {
          if (word === norm || foldedForms(norm).includes(word)) continue; // lints.mjs's whole-word rule
          let common = 0;
          while (common < word.length && common < norm.length && word[common] === norm[common]) common += 1;
          if (word.includes(norm) || common >= need) {
            found = { member, word };
            break;
          }
        }
      }
      if (found) {
        err(item.index, `${where}: the hint's word ${JSON.stringify(found.word)} prints the root of ${JSON.stringify(found.member)} — a hint says WHERE to look (the subsection, figure, or table), never the key or a word built on it`);
      }
    }

    // ---- the acronym cloze ----------------------------------------------------
    // "…fluorescence-activated cell sorter, or ________" keyed `FACS`: the
    // stem spells the acronym out in the words right before the blank, so
    // the item tests initials, not recall (Microbiology 20.5, twice; the KC
    // playbook's "abbreviated ____" rule). Up to three short words may sit
    // between the spelled-out name and the blank ("…, or", "…, abbreviated").
    const answer = (item.params.answer || '').trim();
    const question = (item.params.question || '').replace(/\*+/g, '');
    const blank = question.search(/_{3,}/);
    if (blank >= 0 && /^[A-Z][A-Za-z]{1,6}$/.test(answer) && (answer.match(/[A-Z]/g) || []).length >= 2) {
      const initials = answer.replace(/[a-z]/g, '').toLowerCase();
      const before = question.slice(0, blank).split(/[^\p{L}\d]+/u).filter(Boolean);
      for (let gap = 0; gap <= 3; gap += 1) {
        const end = before.length - gap;
        const words = before.slice(end - initials.length, end);
        if (end - initials.length >= 0 && words.every((w, j) => w[0].toLowerCase() === initials[j])) {
          err(item.index, `${where}: the answer ${JSON.stringify(answer)} is the initials of "${words.join(' ')}", printed right before the blank — ask for the name the acronym stands for, or key the item on something the stem does not spell out`);
          break;
        }
      }
    }

    // ---- a number-keyed textin ----------------------------------------------
    // Numbers are `fillin` territory: the text grader compares strings, so
    // `5 µm`, `5.0 µm`, `5.0 micrometers`, and `five` are four different
    // answers to it, and an accept list never covers them all
    // (docs/subjects/life-sciences.md, "Never a textin whose answer is a
    // number"). The September 22, 2026 sweep found seven shipped — each a
    // summary cloze whose blank fell on a count or a measurement — and the
    // rule landed on September 23 with Microbiology 26.2's "every 10 years"
    // Check Your Understanding converted. Fix: blank a different phrase, or
    // make the item a `multiplechoice` whose options are module-printed or
    // adjacent values, disclosed in the footer. A set of quantum numbers
    // (`answerForm="quantum-numbers"`, Chemistry 6.3) is four numbers read
    // as values by its own grader, never compared as a string.
    if (item.params.answerForm !== 'quantum-numbers' && numericKey(normalizeText(item.params.answer || ''))) {
      err(item.index, `${where}: the answer ${JSON.stringify(item.params.answer)} is a number (or a number with a unit) — a numeric key is never graded as typed text; blank a different phrase, or make it a multiplechoice whose options are module-printed or adjacent values, disclosed in the footer`);
    }

    // ---- a hint that rules out a graded spelling ------------------------------
    // "Not X" in a hint, where X is the key or an accept member (plurals
    // folded as the grader folds them), tells a learner who knows the
    // accepted answer to type something else. Microbiology 19.3's MHC hint
    // said the answer was "not the human-specific" abbreviation, so a
    // correct `HLA`, an accept member, graded wrong in the learner's head
    // before it was typed. Two shapes: "not X" (after an optional article or
    // "just"/"only") where a run of up to five words starting there is a
    // graded spelling, and "not the … abbreviation/acronym" on an item that
    // accepts an abbreviation. Fix: drop the contradicting clause.
    if (item.params.hint) {
      const words = normalizeText(item.params.hint).split(' ');
      const members = spellings.map((s) => s.norm);
      const abbreviations = [item.params.answer || '', ...(item.params.accept || '').split('|')]
        .map((a) => a.trim()).filter((a) => /^[A-Z][A-Za-z0-9-]*[A-Z0-9]$/.test(a) && (a.match(/[A-Z]/g) || []).length >= 2);
      let contradiction = null;
      for (let i = 0; i < words.length && !contradiction; i += 1) {
        if (words[i] !== 'not') continue;
        const start = ['the', 'a', 'an', 'just', 'only'].includes(words[i + 1]) ? i + 2 : i + 1;
        for (let len = 1; len <= 5 && start + len <= words.length; len += 1) {
          const phrase = words.slice(start, start + len).join(' ');
          const member = members.find((m) => matchesForm(phrase, m));
          if (member) { contradiction = `"not ${phrase}"`; break; }
        }
        if (!contradiction && abbreviations.length && words.slice(i + 1, i + 6).some((w) => /^(?:abbreviation|acronym|initialism)s?$/.test(w))) {
          contradiction = `"not … abbreviation" beside the accepted abbreviation ${JSON.stringify(abbreviations[0])}`;
        }
      }
      if (contradiction) {
        err(item.index, `${where}: the hint's ${contradiction} rules out a spelling the grader accepts — drop the contradicting clause; a hint says where to look, never what the answer is not`);
      }
    }
  }

  // ---- a selfcheck hint that restates its rubric ----------------------------
  // A selfcheck's rubric is what the learner marks their answer against, so
  // a hint that already names two of its clauses hands over the answer the
  // learner was asked to compose: Biology 32.1's "Work through the
  // definitions of staminate and carpellate flowers" over a rubric of
  // `pollen`, `carpellate`, `staminate`. Coverage is the same
  // phraseCoverage ≥ 0.8 lints.mjs holds each checkpoint to against the
  // model answer, here against the hint; one covered clause is allowed,
  // because a hint that names its topic ("Reread the frameshift panel" over
  // "a frameshift mutation") is where-to-look: at one clause the
  // September 23, 2026 measurement found 13 hints, mostly topic-naming ones
  // like that, too noisy for an error. At two clauses the corpus had exactly
  // the one above, rewritten when the rule landed.
  // ---- `scientific-notation` only where the question asks for it ------------
  // The token refuses a plain decimal as `form` ("…now write it in
  // scientific notation"), which is right only when the question says so.
  // Where the stem does not, a learner who types 0.000123 for 1.23 × 10⁻⁴ is
  // told to change the form of an answer nothing asked to be in that form
  // (the consistency reading of chapter 6). Corpus clean when it landed
  // (November 15, 2026: 34 such fill-ins, every stem names the notation).
  for (const item of items) {
    if (item.kind !== 'fillin' || !/(?:^|\s)scientific-notation(?:\s|$)/.test(String(item.params.answerForm ?? ''))) continue;
    if (!/scientific|exponential/i.test(String(item.params.question ?? ''))) {
      err(item.index, `${labelOf('fillin', item.params)}: answerForm declares scientific-notation, but the question does not ask for it — drop the token, or ask "in scientific notation" (or "exponential notation") as the source does`);
    }
  }

  // Widened for Chemistry (December 11, 2026; checker of 20.4, L1): ONE
  // clause of four or more words that the hint repeats word for word —
  // case, punctuation, and spacing folded (`normalizeText`) — is a hit on
  // its own, whatever the other clauses. 20.4's pyridine hint, "Draw a
  // six-membered ring of five carbon atoms and one nitrogen atom with
  // alternating double bonds, then give the nitrogen atom of the ion one
  // more bond", copied clause 1 and only paraphrased clause 3, so the
  // two-clause count saw one. Under four words a copied clause is a topic
  // ("the average kinetic energy", 9.5; "a tentative explanation", 1.1),
  // the case the one-clause allowance above keeps.
  const VERBATIM_CLAUSE_WORDS = 4;
  for (const item of items) {
    if (item.kind !== 'selfcheck' || !item.closed || !(item.params.hint || '').trim()) continue;
    const parts = item.inner.split(/^[ \t]*===CHECKS===[ \t]*$/m);
    if (parts.length !== 2) continue;
    const clauses = parts[1].split('\n').map((c) => c.trim()).filter(Boolean);
    const covered = clauses.filter((c) => phraseCoverage(c, item.params.hint) >= 0.8);
    if (covered.length >= 2) {
      err(item.index, `${labelOf('selfcheck', item.params)}: the hint restates ${covered.length} of its rubric clauses (${covered.map((c) => JSON.stringify(c)).join(', ')}) — a hint says WHERE to look (the subsection, paragraph, or figure), never the points the answer must make`);
      continue;
    }
    if (!physical) continue;
    const hint = ` ${normalizeText(item.params.hint)} `;
    const copied = clauses.find((c) => {
      const folded = normalizeText(c);
      return folded.split(' ').filter(Boolean).length >= VERBATIM_CLAUSE_WORDS && hint.includes(` ${folded} `);
    });
    if (copied) {
      err(item.index, `${labelOf('selfcheck', item.params)}: the hint copies the rubric clause ${JSON.stringify(copied)} word for word — a hint says WHERE to look (the subsection, paragraph, or figure), never the points the answer must make`);
    }
  }

  // ---- a selfcheck answer that prints the key of the item below it ---------
  // The forward twin of the "directly above" rule. A selfcheck's model
  // answer and its ===CHECKS=== rubric are shown the moment the learner
  // reveals them, so when the very next item of the Practice block (or
  // Knowledge Check) is a `textin` or `multiplechoice` whose key the reveal
  // prints, that item is answered by copying what was just read: Biology
  // 5.2's "…the surrounding fluid becomes hypotonic…" over a `hypotonic`
  // cloze, 6.5's vitamins-as-coenzymes answer over a `coenzyme` cloze.
  // A key here is exactly the key of the rules above: a textin's graded
  // spellings (members and their plural folds); a multiple choice's keyed
  // option (trailing period dropped, plurals folded), with the MC hint rule's
  // exemptions — a count, a graph-mode item, a key the item's own stem
  // already prints, and a contrast: a reveal that also prints a distractor
  // ("lysosomes … peroxisomes") does not single the key out. Only the NEXT
  // shortcode is this rule: measured October 16, 2026, "any later item in
  // the block" found 151 hits that were mostly topic words a long answer
  // names in passing, items further down. Fix by reordering within the
  // `###` objective group — the recall item above the selfcheck, or the
  // selfcheck to the group's end; keys, stems, and model answers are never
  // edited to pass it.
  {
    const COUNT = /^(?:\d+|zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)$/;
    for (let k = 0; k + 1 < items.length; k += 1) {
      const sc = items[k];
      const next = items[k + 1];
      if (sc.kind !== 'selfcheck' || !sc.closed || !inPractice(sc.index) || !inPractice(next.index)) continue;
      const leak = selfcheckForwardLeak(sc, next, COUNT);
      if (leak) {
        err(next.index, `${labelOf(next.kind, next.params)}: its key ${JSON.stringify(leak.member)} is printed (as ${JSON.stringify(leak.norm)}) in the ${leak.field} of the selfcheck directly above it — the reveal answers it; order the group so this item comes before the selfcheck, or the selfcheck goes to the group's end (keys and model answers are never edited)`);
      }
    }
  }

  // ---- a multiple-choice hint that prints the keyed option -----------------
  // The multiple-choice twin of lints.mjs's textin hint rule. A hint is read
  // by exactly the learner who does not know the answer, so "Uracil replaces
  // thymine only in RNA" under a uracil-keyed item, or "Recall which
  // mechanism depends on the conjugation pilus" under a conjugation-keyed
  // one, answers it. Of the 18 life-sciences hits re-read on September 22,
  // 2026, 15 were that, two printed the key inside a subsection title the
  // hint named (reworded too: there the title IS the answer), and one was a
  // count (below). Folding plurals both ways then found two more true hits
  // ("proto-oncogene" for `oncogenes`, "releases" for `release`) and one
  // contrast hint naming a distractor's plural, which is skipped.
  // Not a hit: a hint that prints a distractor the same way
  // (a contrast, "X does this, Y does that"), a key the stem already prints,
  // and a key that is a count — a number word in a counting hint is almost
  // always a different count ("the first shell holds at most two
  // electrons" for a how-many-shells item). Life sciences only: a math hint
  // states the decision rule ("opposite signs mean a hyperbola"), which
  // names the answer category by design.
  // An objective heading under `## Practice` drops the source's period —
  // in every book. First enforced for Chemistry (chapter 4); the 15 such
  // headings in Biology, Microbiology and Precalculus were cleared on
  // November 12, 2026 and the rule left the Chemistry block.
  for (const { index, heading } of practicePeriodHeadings(text)) {
    err(index, `Practice heading \`### ${heading}\` ends with a period — the objectives callout keeps the source's period; the heading drops it`);
  }
  // ---- Chemistry: the checks chapters 5 and 6 left open ----------------------
  // Each was a defect a reader caught after every gate had passed the page
  // (docs/subjects/chemistry.md listed them as "lints not yet written" until
  // November 16, 2026). The readings and their incidents are in
  // chemistry-readings.mjs, tools/lib/heat-ask.mjs, and tools/lib/item-units.mjs.
  // Physics is held to them too, but for the readings of a chemical label
  // (the inner `chemistry` guards; December 23, 2026).
  if (physical) {
    for (const item of items) {
      const question = String(item.params.question ?? '');
      const where = labelOf(item.kind, item.params);
      if (item.kind === 'fillin' && heatAsk(question) === 'amount') {
        // 5.2's benzene item was keyed −39.0 from its source's "q_rx = −39.0 kJ".
        if (isNegativeKey(item.params.answer)) {
          err(item.index, `${where}: keyed ${item.params.answer}, a negative number, under a question that asks how much heat is produced, released, or evolved — the verb already says which way the heat goes, so the amount is positive; a signed key belongs to a stem that asks q, ΔH, or the heat involved (playbook "Numeric keys")`);
        }
        // Two positive items of 5.2 carried "q_reaction = −q_solution" in the
        // hint: a learner who followed it typed −1.34 and was marked wrong.
        const leads = amountHintProblem(item.params.hint);
        if (leads) {
          err(item.index, `${where}: the question asks an amount of heat, a positive number, and its hint leads to a negative one: ${leads} — close the hint with "the heat produced is the size of …", or name the heat balance without the signed equation`);
        }
      }
      if (item.kind === 'fillin') {
        const asked = askedUnit(question);
        const shown = shownUnit(item.params.answerDisplay);
        if (asked && shown && !showsAskedUnit(asked, shown)) {
          err(item.index, `${where}: the closing asks for the answer in ${asked}, and the answer display shows ${shown} — the learner types a bare number, so the closing and the display name one unit, written one way`);
        }
      }
      const key = item.kind === 'selfcheck' ? item.inner.split(/^[ \t]*===CHECKS===[ \t]*$/m)[0] : item.params.answer;
      const colour = colourOutsideVisible(question, key);
      if (colour) err(item.index, `${where}: ${colour} — the answer is the region the light falls in, read from the page's own spectrum; where the source's answer names a colour, that is a correction with a Source note`);
    }
    // Chapter 12.1 shipped a multiple choice keyed `mol/L/s` beside two
    // fill-ins of the same exercise closing "Enter … in mol/L/s.": the
    // sibling closings print the units item's key. Measured November 25,
    // 2026 on the whole book before it was turned on (0 hits over the 8
    // unit-keyed choices).
    for (const hit of unitChoiceUnderClosings(items)) {
      err(hit.item.index, `${labelOf('multiplechoice', hit.item.params)}: keyed ${JSON.stringify(hit.item.params.answer)}, and the closing of a sibling item of the same exercise (line ${lineOf(src, hit.sibling.index)}) asks for its answer in that unit — the sibling items' closings print this unit: keep the units question in the part's self-check`);
    }
    // The same run's other leak: a hint that names a subsection by another
    // item's key. Left to readers on November 25 (10 hits of a wider rule,
    // judged harmless); narrowed to the clause that names the subsection and
    // turned on once 2.7's six hints were reworded (0 hits).
    for (const hit of subsectionHintPrintsKey(items)) {
      err(hit.item.index, `${labelOf(hit.item.kind, hit.item.params)}: the hint names a subsection by the words of another item's key on this page (${JSON.stringify(hit.key)}, line ${lineOf(src, hit.keyItem.index)}) — name that subsection by its position ("the next-to-last subsection of the body"), never by its title`);
    }
    if (chemistry) {
      for (const hit of subshellLabelSlips(text)) {
        err(hit.index, `\`${hit.written}\` sets the shell number italic and the subshell letter upright — a subshell label with a variable shell number is one upright token, n included: \`${hit.upright}\` (\`$n$\` alone, the quantum number, stays math)`);
      }
    }
    for (const span of mathSpans(src, { maskCode: true })) {
      const texStart = span.index + (span.display ? 2 : 1);
      for (const hit of italicDescriptiveSubscripts(span.tex, { initial: chemistry })) {
        err(texStart + hit.index, `\`${hit.written}\` in \`$${span.tex.slice(0, 40)}$\` is an italic subscript — "final" and "initial" are words, and a descriptive subscript is upright: \`${hit.upright}\` (an index a sum runs over stays italic; a letter that names a point on a graph is a label, and upright too, with every other letter of its row: \`$t_\\text{a}$\` … \`$t_\\text{f}$\`)`);
      }
    }
    if (chemistry) {
      // Chapter 8's notation rulings (docs/subjects/chemistry.md "Notation";
      // each measured on the whole book before it was turned on).
      for (const hit of italicOrbitalLetters(text)) {
        err(hit.index, `\`${hit.written}\` sets an orbital letter italic — an orbital, subshell, or hybridization label is upright Unicode in prose (\`2p\`, \`sp³d²\`, "an s orbital"), whatever the source italicizes; state symbols and axis letters keep their italics`);
      }
      for (const hit of bareGreekMath(text)) {
        err(hit.index, `\`${hit.written}\` is a bare ${hit.letter} set as math outside a multiple choice or fill-in — write the letter (${hit.letter}) in the body, a caption, an alt, a text-in, or a self-check; math is for a multiple-choice or fill-in question, option, or hint (and the self-check that shares its stem), and for an orbital symbol with a subscript, superscript, or star`);
      }
    }
    for (const hit of greekOutsideMathInGradedItems(text, { physics })) {
      err(hit.index, `"${hit.written}": the Greek letter ${hit.letter} stands outside math in a multiple choice or fill-in — set it as math, \`${hit.tex}\`, in the question, the options, the hint, and the key alike (a hyphenated prefix of a name, "α-amino acid", keeps the letter; ${physics ? 'a text-in, a sort-into-bins label, and a rubric clause take the letter itself, and a self-check’s question and model answer set it as math, as the body does' : 'a text-in, a self-check, and a sort-into-bins label take the letter itself'}; playbook "Notation")`);
    }
    if (chemistry) {
      for (const hit of bareSigmaPi(text)) {
        err(hit.index, `"${hit.written}": a bare ${hit.letter} names a bond or orbital in running prose — write it with its name, "${hit.name} (${hit.letter})" ("a sigma (σ) bond", "pi (π) bonding"); item text, alts and longdescs, math, and a label with a subscript, superscript, or star stay as they are (playbook "Notation", σ and π)`);
      }
      for (const hit of minusAsBond(text)) {
        err(hit.index, `"${hit.written}" draws a bond with the minus sign U+2212 — a single bond between symbols is an en dash (H–C≡C–H)`);
      }
      // Chapter 10's reading (F3): 10.2 and 10.3 copied the source's "−OH".
      for (const hit of minusAsGroupBond(text)) {
        err(hit.index, `"${hit.written}" draws a group's bond with the minus sign U+2212 — the bond is an en dash: "${hit.dash}" (playbook "Notation"; a charge, a signed number, and a temperature keep the minus sign), and the footer says the source's minus sign was written as a dash`);
      }
    }
    for (const hit of britishSpellingAndStraightApostrophes(text).filter((one) => one.kind === 'spelling')) {
      err(hit.index, `"${hit.written}" — American spelling, the source's: labeled, color, gray (a word the source itself spells otherwise is quoted in curly quotation marks)`);
    }
    for (const hit of overlappingRubricClauses(text)) {
      err(hit.index, `selfcheck: the rubric clause ${JSON.stringify(hit.inner)} is wholly inside the clause ${JSON.stringify(hit.outer)} — the same words tick both boxes; split the model answer's words at a seam so the clauses are disjoint runs ("lesser; more heat would be lost …" / "and so ΔT … would be lesser")`);
    }
    for (const hit of straightApostrophes(text)) {
      err(hit.index, `a straight ' ${hit.kind === 'opening' ? 'opening a quotation' : 'in a word'} ("${text.slice(Math.max(0, hit.index - 8), hit.index + 3).replace(/\s+/g, ' ')}") — the house writes the curly ${hit.kind === 'opening' ? '‘' : '’'} in prose, alts, and item text (the grader reads either as typed)`);
    }
    // Chapter 9's notation readings (November 17, 2026; measured on the
    // whole book, every hit fixed before they were turned on).
    for (const hit of bareProportionality(text)) {
      err(hit.index, `"${hit.written}": a bare ∝ outside math renders as a speck in the body face — write \`$\\propto$\` (playbook "Notation")`);
    }
    // Chapter 11's consistency reading (November 25, 2026; measured on the
    // whole book, all eighteen resolved before it was turned on).
    for (const hit of chapterWithoutSection(text)) {
      err(hit.index, `"${hit.written}": a reference to another chapter names the section meant — a link, or "Section N.M Title" in plain text for a page not yet written, in the same sentence (playbook page-skeleton rule 9)`);
    }
    for (const hit of ungroupedNumberBeforeUnit(text)) {
      err(hit.index, `\`${hit.written}\`: ${hit.value} stands before a unit in math, so it is no year — group it: \`${hit.grouped}\` (playbook "Notation", digit grouping)`);
    }
    for (const hit of crowdedFractionRows(text)) {
      err(hit.index, `\`${hit.written}\`: two rows of an aligned display that each hold a fraction are separated by a bare \`\\\\\` — write \`\\\\[6pt]\` so one row's denominator does not sit on the next row's numerator (playbook "Notation")`);
    }
    for (const hit of plainAnswerDisplays(text)) {
      err(hit.index, `${hit.kind}: answerDisplay="${hit.written}" has no math — every answerDisplay is math, the value as the book prints it (\`$4$\`, \`$2+$\`, \`$-2$\`)`);
    }
    for (const hit of dashHyphens(proseOnly(text))) {
      err(hit.index, `"${hit.written}" is the source's hyphen where it means a dash — write "${hit.dash}" (an em dash between clauses, an en dash in a range), and say so in the footer`);
    }
    for (const hit of sourceNumberReferences(text)) {
      err(hit.index, `"${hit.written}" is the source's number, and the site numbers no table or figure — name it by what it shows and where it is (${physics ? '"the table of metric prefixes in Section 1.2"' : '"the table of specific heats of common substances in Section 5.1"'})`);
    }
    const sourceNotes = sourceNoteSpans(text);
    const quoted = sourceNotes.map((note) => note[0]).join('\n');
    if (chemistry) for (const figure of shortcodes(text, 'mediafigure')) {
      const description = [figure.params.alt, figure.params.longdesc, figure.inner].join('\n');
      for (const hit of miscountedConfigurations(description, quoted)) {
        const number = hit.number ? `, and ${hit.symbol} is element ${hit.number}` : '';
        err(figure.index, `mediafigure: its description gives \`${hit.written}\`, which holds ${hit.counted} electrons where ${hit.symbol} has ${hit.expected}${number} — re-read the figure; if the figure itself prints it, a Source note on the page quotes the configuration and says what it should be`);
      }
    }
    // The footer and the Source notes are read on the page the item is
    // answered on. 6.1's footer said the cesium line fell "outside the
    // visible range", which is a clause of that self-check's rubric. Three
    // words or more: a two-word clause ("the volume", "no electrons") is in
    // any sentence about its item (8 such hits measured, none a leak).
    const clauses = items.filter((item) => item.kind === 'selfcheck' && item.closed).flatMap((item) => {
      const rubric = item.inner.split(/^[ \t]*===CHECKS===[ \t]*$/m)[1] ?? '';
      return rubric.split('\n').map((clause) => clause.trim()).filter((clause) => readWords(clause).length >= 3).map((clause) => ({ item, clause }));
    });
    const said = [
      ...[...text.matchAll(/<small>[\s\S]*?<\/small>/g)].map((match) => ({ what: 'the footer', index: match.index, words: match[0] })),
      ...sourceNotes.map((match) => ({ what: 'a Source note', index: match.index, words: match[0] })),
    ];
    // A note inside the item's own model answer is read when the learner
    // reveals it, with the rubric beside it: it is part of the reveal
    // (Physics 1 Section 3.2, December 24, 2026). In another item's model
    // answer, or in the open page, it is read before the item is answered.
    const revealedWith = (item, index) => index > item.index && index < item.end;
    for (const { what, index, words } of said) {
      for (const { item, clause } of clauses) {
        if (revealedWith(item, index)) continue;
        if (isWordRun(clause, words)) {
          err(index, `${what} repeats ${JSON.stringify(clause)}, a point of the rubric of ${labelOf('selfcheck', item.params)} — it is read on the page the item is answered on; say THAT the answer differs from the source's, or where the item is, never what the answer is`);
        }
      }
    }
  }

  // ---- Chemistry: what only reading the pilot's six pages together found ----
  // Each page had passed its own author and checker; these four shapes were
  // legal on any one page and wrong across them (November 9, 2026).
  // Physics is held to all but a formal charge, an oxidation state, an ion's
  // charge, a molecule's geometry, and a rate law (December 23, 2026).
  if (physical) {
    for (const item of items) {
      const question = String(item.params.question ?? '');
      const where = labelOf(item.kind, item.params);
      // 1.6 wrote "Enter the temperature in degrees Celsius, with its sign."
      // on its two negative keys and on none of its positive ones.
      if (/\bwith its sign\b/i.test(question)) {
        err(item.index, `${where}: "with its sign" — a negative answer is typed with its minus sign as a matter of course, and the phrase, which pages wrote on negative keys only, tells the learner the sign; drop it`);
      }
      // A hint that does the item: the pilot's pages carried "Multiply by
      // nine-fifths, then add 32" and "Every digit here is significant"
      // after the rule against them was written. The line the playbook
      // draws by pairs ("Hints") is drawn here by the two shapes a pattern
      // can see: an arithmetic imperative, and a verdict on this number's
      // digits. Every auto-graded kind is read: chapter 2's counts and
      // formulas are `textin`s and multiple choices, and "Add the protons
      // and neutrons" does a `textin` as surely as it does a `fillin`.
      if (item.kind !== 'selfcheck') {
        const hint = String(item.params.hint ?? '');
        const does = /^(?:first,?\s+)?(?:multiply|divide|add|subtract|cube|square)\b/i.exec(hint)
          || /\bevery (?:non-?zero )?(?:digit|zero)\b[^.]*\bsignificant\b|\bplaceholder zero\b|\bis a final 5\b/i.exec(hint);
        if (does) {
          err(item.index, `${where}: the hint ${JSON.stringify(hint.slice(0, 60))} does the item ("${does[0]}") — a hint names the tool (the equation by name, the rule, the table), never the arithmetic on this item's numbers or a verdict on its digits (playbook "Hints")`);
        }
      }
      // A formal charge per element (7.4) closes with the one sentence the
      // source gate reads, about an element the stem prints.
      const wholeNumber = item.kind === 'fillin' && /(?:^|\s)whole-number(?:\s|$)/.test(String(item.params.answerForm ?? ''));
      const closingSentence = question.split(/(?<=[.?!])\s+/).pop();
      // An item of an exercise that asks oxidation states AND formal charges
      // (8.2) is the closing's: an oxidation-state closing is read below.
      if (chemistry && wholeNumber && /\bformal charges?\b/i.test(question) && !/\boxidation (?:states?|numbers?)\b/i.test(closingSentence)) {
        const problem = signedClosingProblem(question, FORMAL_CHARGE_CLOSING);
        if (problem) err(item.index, `${where}: a formal charge — ${problem}`);
      }
      // …and an oxidation state (chapter 8): the gate holds each item to the
      // list its closing names where one answer gives both.
      if (chemistry && wholeNumber && /\boxidation (?:states?|numbers?)\b/i.test(closingSentence)) {
        const problem = signedClosingProblem(question, OXIDATION_STATE_CLOSING);
        if (problem) err(item.index, `${where}: an oxidation state — ${problem}`);
      }
      // The example pair a signed closing prints is no key of the page: a
      // learner reads "as +2 or −2" beside an item keyed −2.
      // A charge (Derek, November 16, 2026): number first, its own closing
      // and its own token, each only with the other.
      if (chemistry && item.kind === 'fillin') {
        const form = String(item.params.answerForm ?? '');
        const isCharge = /(?:^|\s)charge(?:\s|$)/.test(form);
        const closes = chargeClosing(question) !== null;
        if (OLD_CHARGE_CLOSING.test(question)) err(item.index, `${where}: "Enter the charge as a signed number, the sign first …" asks a charge sign first — a charge is written number first, then sign (Section 4.2): close "${CHARGE_CLOSING}" and declare answerForm="whole-number charge"`);
        if (isCharge && !wholeNumber) err(item.index, `${where}: \`charge\` is declared only beside \`whole-number\` (answerForm="whole-number charge")`);
        if (isCharge && !closes) err(item.index, `${where}: a charge closes word for word "${CHARGE_CLOSING}" (on a page that keys 1+ or 1− the example pair is another, one positive and one negative, neither a key of the page)`);
        if (closes && !isCharge) err(item.index, `${where}: the charge closing asks for the number first — declare answerForm="whole-number charge", or the field answers \`2+\` as a sign typed last`);
      }
      const chargePair = CHARGE_PAIR.exec(question);
      const pair = EXAMPLE_PAIR.exec(question) ?? (chargePair ? [chargePair[0], chargePair[1], chargePair[2]] : null);
      if (wholeNumber && pair) {
        const keys = new Set(items.filter((other) => other.kind === 'fillin' && /(?:^|\s)whole-number(?:\s|$)/.test(String(other.params.answerForm ?? '')))
          .map((other) => Number(String(other.params.answer ?? '').replace(/[−–]/g, '-').replace(/^\+/, ''))));
        const printed = [Number(pair[1]), -Number(pair[2])].filter((value) => keys.has(value));
        const signed = (value) => (chargePair ? `${Math.abs(value)}${value > 0 ? '+' : '−'}` : `${value > 0 ? '+' : '−'}${Math.abs(value)}`);
        if (printed.length) err(item.index, `${where}: its closing's example pair ("as ${signed(Number(pair[1]))} or ${signed(-Number(pair[2]))}.") prints ${printed.map(signed).join(' and ')}, a key of a whole-number fill-in on this page — choose a pair neither number of which is a key here`);
        // A charge's pair is the fixed one until the page keys one of its two numbers.
        if (chargePair && !(Number(pair[1]) === 1 && Number(pair[2]) === 1) && !keys.has(1) && !keys.has(-1)) {
          err(item.index, `${where}: its closing's example pair is "${pair[1]}+ or ${pair[2]}−", and no whole-number fill-in of this page keys 1+ or 1− — close "${CHARGE_CLOSING}" (docs/subjects/chemistry.md, the \`charge\` row)`);
        }
      }
      // A display equation set inline in a stem and run into the next
      // sentence: "…$d = \frac{m}{V}$ Considering that…" (1.3).
      const run = /\$[^$]*=[^$]*\$[ \t]+([A-Z][a-z]{2,})/.exec(question);
      if (run) {
        err(item.index, `${where}: the inline equation runs into the next sentence ("… ${run[1]}") with no punctuation — an equation set inline in a stem ends its sentence with a period`);
      }
    }
    // A heading of this page called "the … section" (7.3's "the Lewis
    // Symbols section"): it is a subsection; a Section is a numbered page.
    for (const phrase of ownHeadingCalledSection(text)) {
      err(text.indexOf(phrase), `"${phrase}" names a heading of this page — call it a subsection ("${phrase.replace(/section$/, 'subsection')}"); "Section" is a numbered page of the book`);
    }
    // Two text-ins for one stem's electron-pair geometry and molecular
    // structure (7.6) come in the stem's order: the geometry first.
    const geometrySeen = new Map();
    if (chemistry) for (const item of items.filter((entry) => entry.kind === 'textin')) {
      const question = String(item.params.question ?? '');
      const half = /\s*Enter the (electron-pair geometry|molecular structure)\.\s*$/.exec(question);
      if (!half) continue;
      const stem = question.slice(0, half.index);
      if (half[1] === 'electron-pair geometry' && geometrySeen.get(stem) === 'molecular structure') {
        err(item.index, `${labelOf('textin', item.params)}: the electron-pair geometry is asked after the molecular structure of the same stem — the stem asks the geometry first; put this item first`);
      }
      if (!geometrySeen.has(stem)) geometrySeen.set(stem, half[1]);
    }
    // A geometry key's other form (`tetrahedron` beside `tetrahedral`; Derek,
    // November 18, 2026) is `geometry-accept-set`'s to require
    // (chemistry-ch18b.mjs), which took this rule over on December 10, 2026.
    // Chapter 10's consistency reading (November 18, 2026; each measured on
    // the whole book before it went on). F4: a choice and the self-check
    // after it under one source stem share the stem — the choice drops no
    // sentence of it but a closing "Explain your answer." — and one hint (10.4's
    // frozen-laundry pair did both).
    for (const hit of choiceSelfcheckStems(text, { ownDemand: physical })) {
      if (hit.dropped.length) {
        err(hit.index, `multiplechoice: the self-check after it asks the same stem, and the choice's question drops ${hit.dropped.map((sentence) => JSON.stringify(sentence)).join(' and ')} — a choice keeps every sentence of the stem it shares, closing with its own question after them`);
      }
      if (hit.hintDiffers) {
        err(hit.index, `multiplechoice: its hint and the hint of the self-check after it, under the same stem, differ — the two items of one stem share one hint word for word (a member whose hint differs is a tell; playbook "Hints")`);
      }
    }
    // F2: a section page links a reference to another chapter to the
    // section meant, never to the chapter's landing (10.1's "[chapter on
    // chemical bonding and molecular geometry](/…/07-…/)").
    // Page and link are both the page's own book's.
    if (sectionOfPage(filename) !== null || isChapterReview) {
      for (const hit of chapterLandingLinks(text, bookProfileOf(filename))) {
        err(hit.index, `the link [${hit.written}](${hit.target}) goes to a chapter's landing — resolve the reference to the section meant and link that section, ${physics ? '"the chapter on vectors ([Section 2.1 Scalars and Vectors](…))"' : '"the chapter on thermochemistry ([Section 5.3 Enthalpy](…))"'} (playbook, page-skeleton rule 9)`);
      }
    }
    // F6: the "figures from the data" Source note is chapter 9's sentence.
    for (const hit of dataFiguresNoteVariants(text)) {
      err(hit.index, `the Source note ${JSON.stringify(hit.written.slice(0, 80))}… says its answer is written to the figures its data give in its own words — the note is one sentence, word for word: ${JSON.stringify(DATA_FIGURES_NOTE)}`);
    }
    // A footer that says a defect was "kept as printed" on a page that
    // carries no Source note (7.5 said it twice): the learner meets the
    // defect on the page, so the page says so where it stands.
    for (const footer of text.matchAll(/<small>[\s\S]*?<\/small>/g)) {
      const kept = /\b(?:kept|left|stands?) as (?:the source )?printed\b/i.exec(footer[0]);
      if (kept && !src.includes('*Source note:*')) {
        err(footer.index + kept.index, `the footer says a defect was "${kept[0]}", and the page carries no \`*Source note:*\` — a defect kept on the page is noted where it stands`);
      }
    }
    // The footer is on the page the learner answers on. 1.2's said
    // "(blank: gravity)" of an added cloze.
    for (const footer of text.matchAll(/<small>[\s\S]*?<\/small>/g)) {
      const blank = /\(blank:/i.exec(footer[0]);
      if (blank) {
        err(footer.index + blank.index, 'the footer prints an added item\'s key ("(blank: …)") — name the item by where its sentence is ("a cloze on the Summary sentence that defines weight"), never by its answer');
      }
    }
    // A footer that prints a graded item's key: 4.3's said "keyed with the
    // source's 18.86" of a Check Your Learning fill-in. The footer is read on
    // the page the item is answered on, so naming an item by its key answers
    // it (the "(blank: …)" rule above is the cloze case of the same thing).
    const keyed = items.flatMap((item) => footerKeySpellings(item).map((spelling) => ({ item, spelling })));
    for (const footer of text.matchAll(/<small>[\s\S]*?<\/small>/g)) {
      for (const { item, spelling } of keyed) {
        if (footerPrints(footer[0], spelling)) {
          err(footer.index, `the footer prints ${JSON.stringify(spelling.text)}, the key of ${labelOf(item.kind, item.params)} — name an item by where it is or what it asks (${physics ? '"the Check Your Understanding on the hiker’s path"' : '"the Check Your Learning of the propane example"'}), never by its key`);
        }
      }
    }
  }

  // ---- Chemistry: the rate-law footer and the named lints -------------------
  if (chemistry) {
    // A rate law the body prints keys a rate-law item, and the page cannot
    // move the body: the footer discloses it (`rateLawFooterHits`).
    for (const hit of rateLawFooterHits(text, items, { anywhere: RATE_LAW_ANYWHERE })) err(hit.index, hit.message);
    // The named lints of tools/lint/chemistry-*.mjs that are on (chemistryLintRegistries).
    for (const [lints, on] of chemistryLintRegistries()) for (const name of on) for (const hit of lints[name](text, items, filename)) err(hit.index, hit.message);
  }

  // ---- Chemistry and Physics: a stem's units and the Key terms ---------------
  if (physical) {
    // A unit inside a stem's math after a power of ten: "$1.00 \times
    // 10^{3}\ \text{kg}$" is read aloud as a product of the number and the
    // word (the stem's math is spoken whole). The unit goes outside the
    // math: "$1.00 \times 10^{3}$ kg". An answer display is not a stem.
    for (const item of items) {
      for (const span of String(item.params.question ?? '').matchAll(/(?<!\$)\$([^$]+)\$(?!\$)/g)) {
        const unit = STEM_POWER_UNIT.exec(span[1]);
        if (unit) {
          err(item.index, `${labelOf(item.kind, item.params)}: the stem's math \`${span[1].slice(0, 50)}\` sets a unit after its power of ten inside the math — close the math before the unit: \`$1.00 \\times 10^{3}$ kg\``);
        } else if (stemValueUnit(span[1])) {
          // The same for any value (chapter 5's ΔH): a symbol with its value
          // is the symbol in math and the value and unit in prose,
          // `$\Delta H^\circ$ = −314 kJ`, as `($d$ = 0.7134 g/mL)`.
          err(item.index, `${labelOf(item.kind, item.params)}: the stem's math \`${span[1].slice(0, 50)}\` sets a unit after its value inside the math — a symbol with its value is the symbol in math and the value and unit in prose: \`${physics ? '$a$ = −9.8 m/s²' : '$\\Delta H^\\circ$ = −314 kJ'}\``);
        }
      }
    }
    // Key terms: every definition closes with a period (1.5's seven did not).
    const keyTerms = /^## Key terms[ \t]*$/m.exec(text);
    if (keyTerms) {
      const after = keyTerms.index + keyTerms[0].length;
      const next = /^## /m.exec(text.slice(after));
      const block = text.slice(after, next ? after + next.index : text.length);
      for (const bullet of block.matchAll(/^- [^\n]*(?:\n(?!- |\n)[^\n]+)*/gm)) {
        if (!/[.!?][)”"*]*\s*$/.test(bullet[0])) {
          err(after + bullet.index, `Key terms: the entry ${JSON.stringify(bullet[0].slice(0, 40))}… does not end with a period — every definition closes with one`);
        }
        // An alias — the glossary's "(also, …)" — is roman and outside the
        // bold: `- **solution** — (also, homogeneous mixture) combination of …`.
        const entry = /^- \*\*([^*]*)\*\*\s*—\s*([*_]*\(also\b[^)]*\)[*_]*)?/.exec(bullet[0]);
        if (entry && /\(also\b/.test(entry[1])) {
          err(after + bullet.index, `Key terms: the alias of ${JSON.stringify(bullet[0].slice(0, 40))}… is inside the bold — an alias is roman and outside the bold: \`- **solution** — (also, homogeneous mixture) combination of …\``);
        } else if (entry?.[2] && /[*_]/.test(entry[2])) {
          err(after + bullet.index, `Key terms: the alias of ${JSON.stringify(bullet[0].slice(0, 40))}… is set in italics or bold — an alias is roman and outside the bold: \`- **solution** — (also, homogeneous mixture) combination of …\``);
        }
      }
    }
  }

  // Physics: the named Chemistry lints ruled `on` for it (physics-rulings.mjs).
  if (physics) {
    for (const [lints, on] of chemistryLintRegistries()) {
      for (const name of on) if (runsOnPhysics(name) && (!isChapterReview || runsOnReviewPage(name))) for (const hit of lints[name](text, items, filename)) err(hit.index, hit.message);
    }
    // A Chapter Review page's own form, and its landing's bullet (physics-review.mjs).
    for (const lint of Object.values(REVIEW_LINTS)) for (const hit of lint(text, items, filename)) err(hit.index, hit.message);
  }

  // Physics: a closing names a quotient or product unit by its symbol (physics-closing-unit.mjs).
  if (physics) for (const hit of closingUnitHits(items)) err(hit.index, hit.message);
  // …and seven forms the Chapter 3 and 4 readings asked for (physics-page-form.mjs).
  if (physics) for (const hit of physicsPageFormHits(text, items, filename)) err(hit.index, hit.message);
  // …and the readings of Chapter 9: the printed arithmetic, data taken from an appendix, and ten forms (physics-ch09.mjs).
  if (physics) for (const hit of physicsCh09Hits(text, items)) err(hit.index, hit.message);
  // …and twelve forms, eleven of them proposed at the end of block 1: keys and closings of a shape, a stem's math, an alt, a Knowledge Check (physics-forms.mjs).
  if (physics) for (const hit of physicsFormHits(text, items, filename)) err(hit.index, hit.message);
  // …and six more: friction's subscript, a law's article, a function's value, a person in a picture, the source's name, a self-check's Greek letter (physics-forms-b.mjs).
  if (physics) for (const hit of physicsFormsBHits(text, items)) err(hit.index, hit.message);
  // Every book: a rubric clause is a statement, not cut off, not opened on "which", and not opened on a purpose (physics-page-form.mjs).
  for (const hit of [...cutClauseHits(text), ...purposeClauseHits(text)]) err(hit.index, hit.message);
  // Physics and Chemistry: a hint against every text key of the page, an answerDisplay against the later parts of its exercise (physics-page-keys.mjs).
  if (physical) for (const hit of physicsPageKeyHits(text, items)) err(hit.index, hit.message);
  // Physics and Chemistry: a long key written plain. The mathematics books are not read: their long keys are exact numbers, and many of their stems ask for the plain form.
  if (physical) for (const hit of plainLongKey(items)) err(hit.index, hit.message);

  // The titled box (every book), and Physics' box counts and value of g (physics-boxes.mjs).
  for (const hit of physicsBoxHits(text, items, filename)) err(hit.index, hit.message);

  // What two items or two pages of one book say differently, and the closing
  // of an angle and of a value measured on a drawing (consistency.mjs).
  for (const [name, lint] of Object.entries(CONSISTENCY_LINTS)) if (consistencyRuns(name, book) && (!isChapterReview || runsOnReviewPage(name))) for (const hit of lint(text, items, filename)) err(hit.index, hit.message);

  // The 17.5–17.7 lints that read every book's page (chemistry-ch17b.mjs).
  for (const name of CH17B_LINTS_EVERY_BOOK) for (const hit of CH17B_LINTS[name](text, items, filename)) err(hit.index, hit.message);

  if (lifeSciences) {
    // A rubric clause that only restates the stem (chemistry-ch13b.mjs; on since December 9, 2026).
    for (const name of CH13B_LINTS_LIFE_SCIENCES) for (const hit of CH13B_LINTS[name](text, items)) err(hit.index, hit.message);
    // A Key-terms parenthesis between the bold headword and the dash
    // (Chemistry's key-term-alias-before-dash, chemistry-ch21.mjs; on for the
    // life sciences December 12, 2026). The bullet mirrors its glossary
    // entry: a parenthesis the glossary prints inside the headword —
    // `adenosine triphosphate (ATP)`, `F plasmid (fertility factor)` — goes
    // inside the bold; one it prints after — `(singular: alga)`, `(also,
    // karyokinesis)` — goes after the dash. Microbiology had eight between
    // the two (1.3, 6.2, 8.1, 11.6, 18.1), moved the same day; Biology 2e and
    // Anatomy and Physiology had none.
    for (const hit of CH21_LINTS['key-term-alias-before-dash'](text)) {
      const bullet = /^- \*\*(.+?)\*\*([^\n—]*?)\s*—/.exec(text.slice(hit.index));
      err(hit.index, `Key terms: ${JSON.stringify(bullet[0].slice(0, 60))} sets ${JSON.stringify(bullet[2].trim())} between the headword and the dash — set it where the book's Glossary entry does: inside the bold when the glossary's headword prints it (\`- **${bullet[1]} ${bullet[2].trim()}** — …\`, an abbreviation or a second name), after the dash when the glossary prints it before the definition (\`- **algae** — (singular: alga) …\`)`);
    }
  }

  // ---- a multiple-choice hint that prints the keyed option --------------------
  // The life sciences and, since December 23, 2026, Physics.
  if (lifeSciences || physics) {
    const COUNT = /^(?:\d+|zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)$/;
    for (const item of items) {
      if (item.kind !== 'multiplechoice' || item.params.mode === 'graph' || !item.closed) continue;
      const key = normalizeText((item.params.answer || '').replace(/\.$/, ''));
      const hint = normalizeText(item.params.hint || '');
      if (!key || !hint || COUNT.test(key)) continue;
      const printsKey = [key, ...foldedForms(key)].some((s) => containsWholeWordRun(hint, s));
      if (!printsKey || containsWholeWordRun(normalizeText(item.params.question || ''), key)) continue;
      const distractors = item.inner.split('\n').map((s) => normalizeText(s.replace(/\.$/, ''))).filter((o) => o && o !== key);
      if (distractors.some((o) => [o, ...foldedForms(o)].some((f) => containsWholeWordRun(hint, f)))) continue;
      err(item.index, `${labelOf('multiplechoice', item.params)}: the hint prints the keyed option ${JSON.stringify(item.params.answer)} — a hint says WHERE to look (the subsection, figure, or table), never the key or the fact the correct option asserts`);
    }
  }

  // ---- a Source note or the footer printing a key (every book) --------------
  // Errors on every book (December 20, 2026: the other books' 59 hits were
  // reworded); the footer rule is not run on Chemistry.
  for (const hit of sourceNoteKeyHits(text, items)) {
    err(hit.index, `a Source note prints ${JSON.stringify(hit.printed)}, the key of the adjacent ${labelOf(hit.item.kind, hit.item.params)} — a note is read on the page the item is answered on; say what the source printed and THAT the page differs, never the answer`);
  }
  if (!chemistry) {
    for (const hit of footerExpressionKeyHits(text, items)) {
      // Physics' measured keys are the rule's above: one footer, one report.
      if (physics && footerKeySpellings(hit.item).some((spelling) => footerPrints(text.slice(hit.index).split('</small>')[0], spelling))) continue;
      err(hit.index, `the footer prints ${JSON.stringify(hit.printed)}, the key of ${labelOf(hit.item.kind, hit.item.params)} (line ${lineOf(src, hit.item.index)}) — name an item by where it is or what it asks, never by its key`);
    }
  }
  for (const hit of footerOptionKeyHits(text, items)) {
    err(hit.index, `the footer prints ${JSON.stringify(hit.printed)}, the keyed option of ${labelOf(hit.item.kind, hit.item.params)} (line ${lineOf(src, hit.item.index)}) — name an item by where it is or what it asks, never by its key`);
  }

  // ---- a Source note in a form other than the book's -------------------------
  // (tools/lint/source-note-form.mjs). Errors on every book (December 23,
  // 2026; docs/authoring-playbook.md, "Source defects").
  for (const hit of sourceNoteFormHits(src)) {
    if (hit.inside) {
      err(hit.index, `the Source note ${JSON.stringify(hit.written)}… starts inside a line, not in the book's form — give it a paragraph of its own after the sentence it follows: \`*Source note:* The …\``);
      continue;
    }
    err(hit.index, `the Source note ${JSON.stringify(hit.written)}… is not in the book's form — write \`*Source note:* The …\`: the label alone in italics, colon inside, then the sentence in roman`);
  }

  // ---- a stray `$` (tools/lint/stray-dollar.mjs) ----------------------------
  // Errors on every book (December 20, 2026: Biology 17.3's "$1000" escaped).
  for (const hit of strayDollarHits(src)) {
    const what = hit.param
      ? `${hit.param} ${JSON.stringify(hit.excerpt)} holds a "$" nothing closes`
      : `the paragraph starting ${JSON.stringify(hit.excerpt)} holds ${hit.count} unescaped "$", an odd number`;
    err(hit.index, `${what} — Hugo's KaTeX pass refuses the page; close the math span, delete the stray "$", or escape money as \\$`);
  }

  // ---- a non-terminating fraction key with no exact-value pin ---------------
  // (tools/lint/exact-pin.mjs). Errors on the books in `EXACT_PIN_SCOPES`
  // (December 20, 2026; docs/subjects/calculus.md, ruling 48).
  if (exactPinInScope(filename)) {
    for (const hit of exactPinHits(src)) {
      err(hit.index, `fillin: the key ${JSON.stringify(hit.answer)} has no terminating decimal and the stem never asks for an exact value — a learner who types the rounded decimal is marked incorrect untold; end the stem with "Enter the exact value."`);
    }
  }

  // ---- a word hyphen typed as ASCII "-" in a drawn figure label -------------
  // (tools/lint/figure-hyphen.mjs). Errors on every math page (December 20,
  // 2026; the engine prints every ASCII "-" in a label as U+2212).
  if (figureHyphenInScope(filename)) {
    for (const hit of figureHyphenHits(src)) {
      err(hit.index, `figure label ${JSON.stringify(hit.text)}: the hyphen in ${JSON.stringify(hit.word)} would print as a minus sign — type the Unicode hyphen U+2010 (\u2010) for a word, or U+2212 (\u2212) if a minus is meant`);
    }
  }

  // ---- a variable standing upright in a drawn figure label ------------------
  // (tools/lint/figure-upright-variable.mjs). Errors on the books in
  // `UPRIGHT_VARIABLE_SCOPES` (December 23, 2026; docs/subjects/math.md,
  // "Static figures").
  if (uprightVariableInScope(filename)) {
    for (const hit of figureUprightHits(src, { physics })) {
      err(hit.index, `figure label ${JSON.stringify(hit.text)}: ${hit.letters.join(', ')} would print upright — a variable is italic: "italic": true on the entry, or \\\\mathit{…} round the letter where the label holds words or the entry takes no italic key; a vector's name is \\\\mathbf{…}`);
    }
  }
  return { errors };
}
