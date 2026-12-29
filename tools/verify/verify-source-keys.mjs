/**
 * Corpus-wide cross-check of authored answer keys against the pinned OpenStax
 * source — the third look at every keyed answer in a prose book.
 *
 * A math fill-in gets three independent readings: the author keys it, the
 * checker re-derives it, and `verify-answers` re-derives it AGAIN from the
 * printed question with no agent in the loop. A prose book's exercises have
 * no equation to substitute into, so until this tool the third reading was a
 * person re-reading the checker's report. This closes that gap for every
 * item that is mechanically comparable to the module the page transcribes:
 *
 *   multiplechoice  the keyed option must be the option the CNXML
 *                   `<solution>` names (a bare letter, "C. …" plus the option
 *                   text, or the option text itself), with the option list
 *                   unedited — an edited distractor changes what is gradable
 *   textin          the answer must be a glossary term (or complete one with
 *                   the words the prompt places around the blank: "________
 *                   reasoning" keys `deductive` for "deductive reasoning"),
 *                   a bolded `<term>`, a phrase of the module's summary
 *                   section, or at least a phrase the module prints
 *   selfcheck       a model answer matched to a source exercise must be made
 *                   of the source solution's own words (token coverage ≥
 *                   MODEL_COVERAGE_FLOOR); a locally written self-check has no
 *                   source and is counted, not judged, and so is one whose
 *                   matched source exercise is UNKEYED — Microbiology prints
 *                   no answer for its Short Answer and Critical Thinking
 *                   questions, so those model answers are author-written
 *                   from the module by policy (docs/subjects/microbiology.md)
 *                   and there is nothing to compare them against. (Its
 *                   Check Your Understanding questions are list items in a
 *                   <note>, not <exercise>s, so a self-check built from one
 *                   reports 'unmatched', not 'unkeyed'.)
 *   multiplechoice  one matched to a source exercise that prints NO
 *                   solution is 'unkeyed' too: the life-sciences rule
 *                   (docs/subjects/life-sciences.md, "Unkeyed source questions")
 *                   lets an unkeyed prose question be graded when ONE
 *                   sentence, table, or lettered figure of the module fixes
 *                   its answer, and that reading is the ledger note plus
 *                   the orchestrator's blind solve — there is no source key
 *                   for this tool to confirm, so it counts and notes it.
 *
 *   sortbins        the bins must name a source table's data columns, and no
 *                   item may read better under a different column than the
 *                   one it is keyed to; a config matching no table is
 *                   counted as unmatched, not judged
 *
 *   fillin          (math pages) every number the page keys must be printed
 *                   by the CNXML `<solution>` of the exercise the question
 *                   transcribes — fractions and mixed numbers are read off
 *                   the MathML, number words ("thirty-two") off the prose,
 *                   and a value the page rounds to fewer places than the
 *                   source (or the source to fewer than the page) still
 *                   agrees. The exercise is matched by prose AND by the
 *                   numbers in the question, because a Try It and its
 *                   Example share every word but the values. A symbolic
 *                   answer ($-x-3$, an interval) is counted, not judged; so
 *                   is a question whose source solution prints no value (a
 *                   figure-only solution). `verify-answers` re-derives what
 *                   it can from the question alone; this is the OTHER third
 *                   reading, for the word problems and rounding asks it
 *                   cannot parse — and it is the only gate that sees a
 *                   source solution that is itself wrong (errata 342–344).
 *
 * A page item whose question matches no source exercise is COUNTED as
 * unmatched, never failed and never silently dropped, exactly as
 * verify-answers counts a prompt class it cannot read: on a prose page that is
 * an author-written item (legitimate, disclosed in the ledger and the footer);
 * on a math page it is a multiplechoice converted from a source fill-in, whose
 * value verify-answers and the ledger already cover. In the books of
 * `DRIFT_BOOKS` one that is plainly a source exercise's fails (`driftedFrom`).
 *
 * A key the page changes ON PURPOSE (the module's own text contradicts the
 * source key; see docs/subjects/life-sciences.md, "A source key that the module's
 * own text contradicts") is listed in DISCLOSED_DEVIATIONS with its erratum
 * number. Every entry must still be exercised — a listed deviation the corpus
 * no longer carries is a stale allowlist and fails the run — and every
 * deviation the corpus carries must be listed, so a re-keyed item can never
 * ship without an errata entry behind it. On a life-sciences page the entry's
 * item also has its Source note and its decisions entry, or is a proved
 * one-word typo (corrected-key-notes.mjs).
 *
 * The comparison needs the pinned CNXML, and `/sources/` is gitignored: it
 * exists on an authoring machine after `npm run source:fetch` and never in
 * CI or a fresh clone (docs/architecture.md: `npm test` is offline and does
 * not fetch upstream). A bundle whose checkout directory is ABSENT is
 * therefore skipped by default — every one of its sections counted and named
 * on stderr, never failed — while a checkout that IS present is held to the
 * full rule, so a module missing from a real checkout is still a failure. A
 * run that skipped anything prints its count in a shape the baseline
 * rewriter does not read and applies no `--min-confirmed` floor: a partial
 * count is not a baseline, and a skipped gate must never look like a passed
 * one. `ATHENAEUM_REQUIRE_SOURCES=1` (set by CI, which now fetches the
 * pinned checkouts before `npm run ci`) turns that skip into a failure: a
 * bundle absent under strict mode exits 1 instead of exiting 0 partial, so
 * CI can never go green on an unread corpus.
 *
 * Usage: node tools/verify/verify-source-keys.mjs [content-root] [--min-confirmed N] [--verbose] [ATHENAEUM_REQUIRE_SOURCES=1]
 *
 * `--min-confirmed N` fails the run when the confirmed count is not EXACTLY N
 * (the verify-answers ratchet: below is shrinking coverage, above is an
 * unrecorded gain; `npm run baseline:update` records either deliberately).
 *
 * On a Physics page a run also counts, and under `--verbose` names, what a
 * reader clears and the gate does not judge (source-readings.mjs): an item
 * whose solution works with g and whose stem gives none, an `accept` member
 * the module does not print, and a key at a tie. None is a failure. The
 * `accept` of a key that corrects the source is one, on a Chemistry page as on
 * a Physics page: `correctedAcceptFault`.
 */

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import {
  parseXml, descendants, elementChildren, firstElement, textContent, localName,
  normalizeText, normalizeWhitespace, tokenSimilarity, phraseCoverage,
  loadSourceLock, bundleSourceDirectory, itemPages, linkedModule, pageScope, scopedModuleXml,
} from '../lib/openstax-source.mjs';
import { integerFlag, parseCliArgs } from '../lib/cli.mjs';
import { bookProfileOf, subjectOf } from '../lib/books.mjs';
import { shortcodes } from '../lib/content.mjs';
import { mediaBindings } from '../lib/exercise-context.mjs';
import { parseSortbinsConfig } from '../../assets/js/lib/text/check-sortbins.mjs';
import { foldedForms, hybridLabel, isHybridKey } from '../../assets/js/lib/text/check-text.mjs';
import { IMAGE_LABELS } from '../lib/image-labels.mjs';
import { sameShape } from '../lib/shape-names.mjs';
import { STATE_DIFFERS, chemCanon, checkEquation, equationBalance } from '../../assets/js/lib/text/check-chem.mjs';
import { missingSpecies, nuclearEquations } from '../../assets/js/lib/text/check-nuclear.mjs';
import { readMassAction } from '../../assets/js/lib/text/check-mass.mjs';
import { isOrganicName } from '../../assets/js/lib/text/organic-names.mjs';
import { readNumeral, withinPercent, withinReading } from '../../assets/js/lib/math/significant-figures.mjs';
import { loadElements } from '../lib/elements.mjs';
import { acceptedKeys, checkAnswer } from '../../assets/js/lib/math/check-answer.mjs';
import { graderOptionsFor } from '../lib/grader-options.mjs';
import { massAsk, molarMass, statesNoNumber } from './molar-mass.mjs';
// (A cycle: source-readings.mjs works a solution's arithmetic with knowledge-check.mjs, which imports this file. Each uses the other inside functions only.)
import { itemReadings, readingLines } from './source-readings.mjs';
import { DECISIONS, correctedKeyFaults, correctedKeyLine, lineUnder } from './corrected-key-notes.mjs';
import {
  KEYED_ONLY_BOOKS, answerUnits, askedChange, askedQuantity, ceAsPrint, cePrinted, changeInX, iceRow, statedChange, choiceLabels, labelledQuantities, closingUnit, isPartLabel, keyedUnits, letterUnits, listedLetters, sortedLetters, timesAsked, differenceSides, differenceStated, multipleStated, placesNamed, rangeEndAsked, ratioStated, replyOfThing, piecesOfExpression, pieceAsked, saysNone, caseAsked, unitOfAsked, listMembers, memberAsked, moduleAliases, panelAsked, plain as foldedPlain, texAsText, printedAbbreviations, printedNumerals, sequentialParts, answerDrawings, askedMeasures, COMPONENT_LABEL, WHOLE_SIZE_ASK, atMoment, bracketedVector, closingMeasure, equationsSet, exactValues, extremeClause, trigNames, letteredAnswer, listedReplies, listedReply, leadingUnit, printsEveryQuestion, timesNamed, answerDimensions, dimensionOf, prefixOf, printsExpression, measuredQuantities, namesSymbol, sameMeasure, symbolName, unitPrint, vectorComponent, sortedExercise, askedSpecies, speciesClause, stressClause, twoUnitAnswer, unitFor, unlinked, withoutClosing,
} from '../lib/keyed-units.mjs';

/** A page question must share this much of a source problem's vocabulary to
 * count as a transcription of it; below this it is an author-written item. */
export const MATCH_FLOOR = 0.5;

/** The share of a self-check model answer's tokens that must come from the
 * source solution. A half of a two-part solution scores 1; the light
 * reformattings the life-sciences playbook allows score ≥ 0.8; a model answer that
 * brings its own claims falls well under. */
export const MODEL_COVERAGE_FLOOR = 0.7;
/** A source solution of this many words or fewer is a key, not a model answer (see judgeSelfcheck). */
export const SHORT_SOLUTION_WORDS = 4;
const shortSolutionWords = (solution) => normalizeWhitespace(solution).split(/\s+/).filter(Boolean).length;

/**
 * Keys the page deliberately changes from the pinned source, each backed by a
 * confirmed erratum (docs/openstax-errata.md) and named in the page footer.
 * `kind: 'key'` — the page keys a different option; `kind: 'solution'` — a
 * selfcheck model answer corrects a wrong source solution; `kind: 'options'` — an
 * option's wording differs from the source list; `kind: 'assignment'` — a
 * sortbins bins an item against the source table (exercise = the table id).
 * An optional `itemType` ('multiplechoice', 'fillin', …) limits a `key`
 * entry to that item of its unit, where the unit carries several; an
 * optional `key` (the item's answer exactly as the page keys it) limits it
 * to the one item keyed with it, where the unit carries several quantities;
 * an entry that excuses two differently keyed items must name its `key`
 * (keylessDeviations). An optional `sourceName` is the name the source's
 * answer gives the quantity the item's closing names otherwise (Physics 1
 * 2.2's vector E, the answer's "f. F"): the entry binds only while the
 * keyed value is the one the source prints under that name.
 * An optional `sourcePrint` on a Chemistry `key` entry is the value the
 * SOURCE prints where the page keys another, copied from the pinned CNXML's
 * own solution for the exercise (never from the `reason` prose), in the
 * book's Unicode print: a numeral as a string with every minus written as
 * U+2212 (`'313'`, `'−291.9'`), a power of ten as `'5.9 × 10⁻⁷'`; a formula
 * as the source prints it, misprint and all (`'AIF₃·3H₂O'`, `'MgC1₂'`, an
 * uncharged `'BF₄'`); an equation whole. Where the source prints several
 * values, it is the one the entry's item corrects. An entry whose source
 * prints no value for the item, or a word or a sentence, carries none; the
 * entries without it are listed with their reasons in
 * verify-source-keys.source-print.test.mjs. The content lint
 * `corrected-key-source-value` (tools/lint/chemistry-ch18.mjs) reads it.
 * `typo: true` on a life-sciences `key` entry says the page keys the source's
 * own option with one misspelled word corrected, which takes no Source note
 * and no decisions entry; the gate proves it (corrected-key-notes.mjs).
 */
export const DISCLOSED_DEVIATIONS = Object.freeze([
  {
    page: 'content/physical-sciences/chemistry/01-essential-ideas/06-mathematical-treatment-of-measurement-results.md',
    exercise: 'fs-idm75569040#check',
    kind: 'key',
    erratum: 2910,
    sourcePrint: '177.66',
    reason: 'the Check Your Learning answer prints "354.07 K, 177.66 °F" for 80.92 °C; by the rules Section 1.5 teaches, 80.92 × 9/5 = 145.656 keeps four figures (145.7) and adding the exact 32 gives 177.7 °F, as every sibling temperature key in the module rounds (5371 °F, −33.4 °C, 113 °F), so the Fahrenheit fill-in keys 177.7; the kelvin fill-in keeps the source\'s 354.07',
  },
  {
    page: 'content/physical-sciences/chemistry/01-essential-ideas/06-mathematical-treatment-of-measurement-results.md',
    exercise: 'fs-idm125803088',
    kind: 'key',
    erratum: 2878,
    sourcePrint: '68',
    reason: 'the source solution prints "68–71 cm" for a ball of 27 to 28 in.; 27 in × 2.54 cm/in (exact) = 68.58 cm, which rounds to 69 cm at two significant figures, so the lower-circumference fill-in keys 69; the other three bounds (71 cm, 400 g, 450 g) are the source\'s',
  },
  {
    page: 'content/physical-sciences/chemistry/02-atoms-molecules-and-ions/03-atomic-structure-and-symbolism.md',
    exercise: 'fs-idm112612912',
    kind: 'solution',
    erratum: 2931,
    reason: 'the sample answer prints "The average mass would be 20.18 amu" for a guessed neon mixture of 91% Ne-20 and 9% Ne-22; 20.18 comes from the mass numbers, and the isotopic masses in the section\'s table give 0.91 × 19.9924 + 0.09 × 21.9914 = 20.172, so the model answer prints 20.17 amu',
  },
  {
    page: 'content/physical-sciences/chemistry/02-atoms-molecules-and-ions/07-chemical-nomenclature.md',
    exercise: 'fs-idp268321696(e)',
    kind: 'key',
    erratum: 2964,
    sourcePrint: 'AIF₃·3H₂O',
    reason: 'the source solution prints "AIF₃·3H₂O" for aluminum fluoride trihydrate, with a capital I where the lowercase l of Al belongs: no element has the symbol A, and aluminum\'s symbol is Al in the stem\'s own compound name and in part (f) of the first exercise ("AlF₃"), so the formula text-in keys AlF₃·3H₂O',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/28-development-and-inheritance/05-adjustments-of-the-infant-at-birth-and-postnatal-stages.md',
    exercise: 'fs-id810682',
    kind: 'options',
    erratum: 2846,
    reason: 'the source distractor c "ductus arteriosis" misspells the structure the module m46335 and the 28.3 glossary (m46316) spell "ductus arteriosus"; the page prints "ductus arteriosus" in its place; key a "foramen ovale", options b and d, and option order unchanged',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/27-the-reproductive-system/01-anatomy-and-physiology-of-the-testicular-reproductive-system.md',
    exercise: 'fs-id2002473',
    kind: 'options',
    erratum: 2836,
    reason: 'the source distractor C "support spermatogenesis" is a second true answer to "Leydig cells ________." — the module m46400\'s own fs-id2368387 says maintaining normal concentrations of testosterone, which Leydig cells produce, "promotes spermatogenesis", and fs-id2765667 says the rise of testosterone at puberty is "initiating spermatogenesis"; the page prints "produce inhibins" in its place (fs-id2780238 gives that to the Sertoli cells: "FSH also stimulates the Sertoli cells to produce hormones called inhibins"); key A "secrete testosterone", options B and D, and option order unchanged',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/21-the-lymphatic-and-immune-system/03-the-adaptive-immune-response-t-lymphocytes-and-their-functional-types.md',
    exercise: 'fs-id2169042',
    kind: 'options',
    erratum: 2529,
    reason: 'the source distractor C "tolerance." is also correct by the module ("The process of eliminating T cells that might attack the cells of one\'s own body is referred to as T cell tolerance", fs-id1961110) for "The elimination of self-reactive thymocytes is called ________."; the page replaces it with the module\'s "clonal expansion." (fs-id2264083: "This proliferation of T cells is called clonal expansion"); key B "negative selection." and option order unchanged',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/21-the-lymphatic-and-immune-system/02-barrier-defenses-and-the-innate-immune-response.md',
    exercise: 'fs-id1850767',
    kind: 'key',
    erratum: 2528,
    reason: 'two corrections on one item, errata 2528 and 2530 (the gate takes one entry per exercise, so both are folded here under kind key, the keyed text being checked first): 2528 — the keyed source option D "microphages" misspells "macrophages", the module\'s own phagocyte (fs-id2170684), and the page prints "macrophages" (key D unchanged); 2530 — the source distractor C "complement" is also correct, since no sentence of m46571 gives complement an antiviral role and 21.5 (m46569) says "Bacteria and fungi are especially susceptible to damage by complement proteins, whereas viruses are taken care of by interferons and cytotoxic T cells", so the page replaces it with the module\'s "antiviral proteins" (fs-id2760204: infected cells "induce them to make antiviral proteins"); options A, B and option order unchanged',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/22-the-respiratory-system/02-the-lungs.md',
    exercise: 'fs-id2321808',
    kind: 'key',
    erratum: 2579,
    reason: 'the source keys C "respiratory" for "The ________ circulation picks up oxygen for cellular use and drops off carbon dioxide for removal from the body.", a circulation no sentence of m46551 names; the module\'s Blood Supply subsection says gas exchange "requires blood from the pulmonary circulation" and its Summary says "The function of the pulmonary circulation is to aid in gas exchange", so the page keys option A "pulmonary" (options and option order unchanged)',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/22-the-respiratory-system/05-transport-of-gases.md',
    exercise: 'fs-id1525443',
    kind: 'key',
    erratum: 2580,
    reason: 'two corrections on one item, errata 2580 and 2581 (the gate takes one entry per exercise, so both are folded here under kind key, the keyed text being checked first): 2580 — the source keys A "Chloride is removed from the erythrocyte." for "Which of the following occurs during the chloride shift?", which the module\'s own definition contradicts ("As bicarbonate builds up in erythrocytes, it is moved across the membrane into the plasma in exchange for chloride ions by a mechanism called the chloride shift", m46545), so the page keys option C "Bicarbonate is removed from the erythrocyte."; 2581 — the source distractor B "Chloride is exchanged for bicarbonate." is also correct by the same sentence, so the page replaces it with "The electrical charge of the erythrocyte is altered.", which the module makes false ("neither the electrical charge of the erythrocytes nor that of the blood is altered"); options A and D and option order unchanged',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/22-the-respiratory-system/01-organs-and-structures-of-the-respiratory-system.md',
    exercise: 'fs-id2024583',
    kind: 'key',
    erratum: 2584,
    reason: 'the source keys A "alveoli" for "Which of the following structures is the most distal (or last) component of the bronchial tree?", but the module\'s own glossary defines the bronchial tree as "collective name for the multiple branches of the bronchi and bronchioles of the respiratory system" and its body makes the respiratory bronchiole "the smallest type of bronchiole, which then leads to an alveolar duct, opening into a cluster of alveoli" (fs-id2757673), so the page keys option D "respiratory bronchioles" (options and option order unchanged; found by the blind solve, October 27, 2026)',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/22-the-respiratory-system/04-gas-exchange.md',
    exercise: 'fs-id2228521',
    kind: 'key',
    erratum: 2582,
    reason: 'two corrections on one item, errata 2582 and 2583 (the gate takes one entry per exercise, so both are folded here under kind key, the keyed text being checked first): 2582 — the source keys A "The capillary constricts." for "When ventilation is not sufficient, which of the following occurs?", but the module\'s own account is "constricting the pulmonary arterioles that serves the dysfunctional alveolus" (fs-id2584577) and 22.2 (m46551) says the pulmonary capillaries "lack smooth muscle fibers", so the page prints the keyed option as "The pulmonary arterioles constrict." (key position A unchanged); 2583 — the source distractor D "The bronchioles dilate." is also true by the module (fs-id2229918: "A greater partial pressure of carbon dioxide in the alveoli causes the bronchioles to increase their diameter"), so the page replaces it with "Blood flow to the affected alveolus increases.", which fs-id2584577 makes false; options B and C and option order unchanged (claim pass, October 27, 2026)',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/19-the-cardiovascular-system-the-heart/02-cardiac-muscle-and-electrical-activity.md',
    exercise: 'fs-id2481331',
    kind: 'key',
    erratum: 2426,
    reason: 'the source keys B "Only cardiac muscle has gap junctions." for "Which of the following is unique to cardiac muscle cells?", which no sentence of the module asserts and which 10.8 contradicts ("Single-unit smooth muscle tissue contains gap junctions", m46478); the module fixes C: "This property is known as autorhythmicity. Neither smooth nor skeletal muscle can do this." (fs-id1754472); the page keys option C "Only cardiac muscle is capable of autorhythmicity" (options and option order unchanged)',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/19-the-cardiovascular-system-the-heart/03-cardiac-cycle.md',
    exercise: 'fs-id2672256',
    kind: 'options',
    erratum: 2425,
    reason: 'the source distractor B "ventricular systole" is also correct by the module ("S1 is the sound created by the closing of the atrioventricular valves during ventricular contraction", fs-id2624692) for "The first heart sound represents which portion of the cardiac cycle?"; the page replaces it with the module phrase "opening of the atrioventricular valves" (summary fs-id1246209: "opening the atrioventricular valves"); key C "closing of the atrioventricular valves" and option order unchanged',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/19-the-cardiovascular-system-the-heart/05-development-of-the-heart.md',
    exercise: 'fs-id1985735',
    kind: 'key',
    erratum: 2424,
    reason: 'the source keys D "cardiogenic tubes" for "The two tubes that eventually fuse to form the heart are referred to as the ________.", a name the module never uses; the module says the lumened cardiogenic cords "are referred to as endocardial tubes. The two tubes migrate together and fuse to form a single primitive heart tube" (fs-id2485730), and its glossary defines endocardial tubes; the page keys option B "endocardial tubes" (options and option order unchanged)',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/18-the-cardiovascular-system-blood/03-erythrocytes.md',
    exercise: 'fs-id1546796',
    kind: 'options',
    erratum: 2383,
    reason: 'the source distractor "myeoblasts" misspells "myeloblasts" ("Aging and damaged erythrocytes are removed from the circulation by ________."); the page prints "myeloblasts"; key "macrophages" unchanged',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/16-the-neurological-exam/05-the-coordination-and-gait-exams.md',
    exercise: 'fs-id1481522',
    kind: 'key',
    erratum: 2316,
    reason: 'the keyed option "processing visual information" (what cannot be attributed to the cerebellum) is attributed to the cerebellum by the module itself ("Visual cortex information is also part of the processing that occurs in the cerebrocerebellum", fs-id1335742); the page prints the keyed option as "primary visual perception", the cortical function (key D and option order unchanged)',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/15-the-autonomic-nervous-system/04-drugs-that-affect-the-autonomic-system.md',
    exercise: 'fs-id1632365',
    kind: 'options',
    erratum: 2286,
    reason: 'the source distractor "anticholinergic drug" is also correct by the module (Table 15.2 gives anticholinergics "Increase sympathetic tone"; the body says sympathetic action dilates the bronchioles) and in practice (inhaled muscarinic antagonists are bronchodilators); the page replaces it with the module term "nicotinic agonist" (Table 15.2: conflicting signals cancel); key B "sympathomimetic drug" unchanged',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/15-the-autonomic-nervous-system/01-divisions-of-the-autonomic-nervous-system.md',
    exercise: 'fs-id2766993',
    kind: 'key',
    erratum: 2285,
    typo: true,
    reason: 'the source option "intermural ganglion" misspells the module\'s own term "intramural ganglia" (fs-id2754854); the page prints the option as "intramural ganglion" (key A unchanged)',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/11-the-muscular-system/01-interactions-of-skeletal-muscles-their-fascicle-arrangement-and-their-lever-systems.md',
    exercise: 'fs-id2761928',
    kind: 'options',
    erratum: 2090,
    reason: 'the source distractor "a fixator" is also true by the module\'s own glossary ("synergist that assists an agonist"); the page replaces it with "a load", the module\'s own lever term for "an object being lifted or any resistance to a movement" (key "a synergist" unchanged)',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/10-muscle-tissue/06-exercise-and-muscle-performance.md',
    exercise: 'fs-id1285054',
    kind: 'options',
    erratum: 2065,
    reason: 'the source distractor "Fast fibers have many mitochondria" is true of fast oxidative fibers by the book\'s own 10.5 ("possess high amounts of mitochondria"); the page narrows it to "Fast glycolytic fibers have many mitochondria" (key unchanged)',
  },
  {
    page: 'content/life-health-sciences/microbiology/21-skin-and-eye-infections/02-bacterial-infections-of-the-skin-and-eyes.md',
    exercise: 'fs-id1167663644101',
    kind: 'options',
    erratum: 687,
    reason: 'the source option "Proproniobacterium acnes" misspells the genus the module itself prints as Propionibacterium; the page prints the option as "Propionibacterium acnes" (key unchanged)',
  },
  {
    page: 'content/life-health-sciences/microbiology/21-skin-and-eye-infections/03-viral-infections-of-the-skin-and-eyes.md',
    exercise: 'fs-id1167663630739',
    kind: 'options',
    erratum: 691,
    reason: 'the source option "parvovirus 19" drops the B from the name the module itself prints as parvovirus B19; the page prints the option as "parvovirus B19" (key unchanged)',
  },
  {
    page: 'content/life-health-sciences/microbiology/10-biochemistry-of-the-genome/04-structure-and-function-of-cellular-genomes.md',
    exercise: 'fs-id1172100837488',
    kind: 'options',
    erratum: 547,
    reason: 'the source distractors "linear" and "double stranded" are both true of eukaryotic genomes by the module\'s own sentences, so the item was double-keyed; the page prints "circular" and "single stranded" in their place (key "diploid" unchanged)',
  },
  {
    page: 'content/life-health-sciences/microbiology/11-mechanisms-of-microbial-genetics/02-dna-replication.md',
    exercise: 'fs-id1167662553709',
    kind: 'options',
    erratum: 548,
    reason: 'the source option "3′-AGGCTTGAC-4′" names a 4′ end that no nucleic acid strand has; the page prints "3′-AGGCTTGAC-5′" (key unchanged)',
  },
  {
    page: 'content/life-health-sciences/microbiology/08-microbial-metabolism/07-biogeochemical-cycles.md',
    exercise: 'fs-id1167662519291',
    kind: 'options',
    erratum: 515,
    reason: 'the source option "chemoautrophy" misspells the term the module itself prints as chemoautotroph; the page prints the option as "chemoautotrophy" (key unchanged)',
  },
  {
    page: 'content/life-health-sciences/microbiology/05-the-eukaryotes-of-microbiology/03-fungi.md',
    exercise: 'fs-id1172100506672',
    kind: 'options',
    erratum: 475,
    reason: 'the source option "Rhizopus stolonifera" misspells the genus-species name the module itself prints as Rhizopus stolonifer; the page prints the option with the correct spelling (key unchanged)',
  },
  {
    page: 'content/life-health-sciences/microbiology/05-the-eukaryotes-of-microbiology/05-lichens.md',
    exercise: 'fs-id1172099523194',
    kind: 'options',
    erratum: 482,
    reason: 'the source distractor "a basidiomycete" is true by the module\'s own sentence that "the fungal partners belong to the Ascomycota and Basidiomycota", so the item was double-keyed; the page replaces that option with "a cyanobacterium" (key unchanged)',
  },
  {
    page: 'content/life-health-sciences/biology/34-animal-nutrition-and-the-digestive-system/04-digestive-system-regulation.md',
    exercise: 'fs-idp144627040',
    kind: 'options',
    erratum: 442,
    reason: 'the source distractor "gastric inhibitory peptide" is true by the module\'s own sentence that it "also inhibits acid production", so the item was double-keyed; the page replaces that option with "secretin" (key unchanged)',
  },
  {
    page: 'content/life-health-sciences/biology/30-plant-form-and-physiology/04-leaves.md',
    exercise: 'fs-idp28882000',
    kind: 'options',
    erratum: 437,
    reason: 'the source distractor "epidermis" is true by the module\'s own sentence "Guard cells are the only epidermal cells to contain chloroplasts", so the item was double-keyed; the page replaces that option with "endodermis" (key unchanged)',
  },
  {
    page: 'content/life-health-sciences/biology/08-photosynthesis/02-the-light-dependent-reactions-of-photosynthesis.md',
    exercise: 'fs-idm133225312',
    kind: 'key',
    erratum: 393,
    reason: 'the source keys "2" photons to fully reduce one NADP⁺ to NADPH, following a single electron through the two photosystems; NADP⁺ takes up two electrons (m66465 defines the NAD(P)⁺/NAD(P)H couple as two electrons and a proton) and each needs one photon per photosystem, so the page keys "4"',
  },
  {
    page: 'content/life-health-sciences/microbiology/04-prokaryotic-diversity/06-archaea.md',
    exercise: 'fs-id1172097276615',
    kind: 'options',
    erratum: 373,
    reason: 'the source distractor "They are always anaerobes." is true by the module\'s own Art Connection caption (methanogens among "obligate anaerobic" organisms in an oxygen-free rumen), so the item was double-keyed; the page replaces that option with "They oxidize sulfur to produce sulfuric acid.", which the module prints of Sulfolobus, a crenarchaeote, not of the methanogens (key unchanged)',
  },
  {
    page: 'content/life-health-sciences/microbiology/04-prokaryotic-diversity/04-gram-positive-bacteria.md',
    exercise: 'fs-id1172100813972',
    kind: 'options',
    erratum: 370,
    reason: 'the source option reads "Streptococcus pneumonia", omitting the terminal e from the species epithet; the page prints the valid binomial "Streptococcus pneumoniae" (key unchanged)',
  },
  {
    page: 'content/life-health-sciences/biology/40-the-circulatory-system/03-mammalian-heart-and-blood-vessels.md',
    exercise: 'fs-idm133142336',
    kind: 'key',
    erratum: 267,
    reason: 'source keys "Blood in the pulmonary artery is deoxygenated" as the false statement, but the module\'s own text sends blood from the right ventricle "to the pulmonary arteries and on to the lungs for re-oxygenation" and has the left atrium receive "the oxygen-rich blood from the lungs via the pulmonary veins", so that option is true and "Blood in the pulmonary vein is deoxygenated" is the false one; the page keys that option',
  },
  {
    page: 'content/life-health-sciences/biology/41-osmotic-regulation-and-excretion/05-hormonal-control-of-osmoregulatory-functions.md',
    exercise: 'fs-idm77856336',
    kind: 'key',
    erratum: 268,
    reason: 'source keys "granular cells of the juxtaglomerular apparatus" for where renin is made, but the module\'s own table lists renin as produced in "Kidney nephrons" and its prose says it "is produced by the granular cells of the afferent and efferent arterioles", which makes "the kidneys" and "the nephrons" true as well; the page keys "all of the above"',
  },
  {
    page: 'content/life-health-sciences/biology/38-the-musculoskeletal-system/04-muscle-contraction-and-locomotion.md',
    exercise: 'fs-idm30541680',
    kind: 'key',
    erratum: 256,
    reason: 'source keys "none of the above" for what a muscle fiber\'s ability to generate tension depends on, but the module\'s own text says "The number of cross-bridges formed between actin and myosin determine the amount of tension" and that maximal tension "occurs when thick and thin filaments overlap to the greatest degree", which makes the option "overlap of myosin and actin" true; the page keys that option',
  },
  {
    page: 'content/life-health-sciences/biology/39-the-respiratory-system/02-gas-exchange-across-respiratory-surfaces.md',
    exercise: 'fs-idp77276032',
    kind: 'solution',
    erratum: 257,
    reason: 'the source solution says a doctor detects "a restrictive disease" such as fibrosis when a patient has increased resistance in the lungs, but the module\'s own text ties resistance to a low FEV1/FVC ratio "characteristic of asthma" (an obstructive condition) and the Breathing section defines restrictive disease as reduced compliance; the page\'s model answer says an obstructive condition such as asthma',
  },
  {
    page: 'content/life-health-sciences/biology/36-sensory-systems/02-somatosensation.md',
    exercise: 'fs-idm75363216',
    kind: 'key',
    erratum: 250,
    reason: 'source keys "Merkel\'s disks; glabrous" for the receptor found only in one skin type that detects skin deflection, but the module\'s own text places Merkel\'s disks "both in skin that has hair and on glabrous skin" responding to light touch, and its glossary says hair receptors "detect hair movement and skin deflection"; the page keys "hair receptors; hairy"',
  },
  {
    page: 'content/life-health-sciences/biology/36-sensory-systems/02-somatosensation.md',
    exercise: 'fs-idp18848768',
    kind: 'options',
    erratum: 251,
    reason: 'the exercise copy of the Visual Connection prints "Pacini corpuscles" where the note copy and the module body print "Pacinian corpuscles"; the page prints "Pacinian" (key unchanged)',
  },
  {
    page: 'content/life-health-sciences/biology/33-the-animal-body-basic-form-and-function/02-animal-primary-tissues.md',
    exercise: 'fs-idp135609056',
    kind: 'key',
    erratum: 239,
    reason: 'source keys "columnar" as the epithelial cell best adapted to aid diffusion, but the module\'s own text says simple squamous epithelia "facilitate diffusion in tissues, such as the areas of gas exchange in the lungs" and its glossary defines squamous epithelia as "specialized in aiding diffusion"; the page keys "squamous"',
  },
  {
    page: 'content/life-health-sciences/biology/33-the-animal-body-basic-form-and-function/02-animal-primary-tissues.md',
    exercise: 'fs-idp270762368',
    kind: 'options',
    erratum: 240,
    reason: 'the source option reads "Pseudostratisfied columnar epithilia" (two typos in both printed copies of the Visual Connection); the page prints "Pseudostratified columnar epithelia" (key unchanged)',
  },
  {
    page: 'content/life-health-sciences/biology/34-animal-nutrition-and-the-digestive-system/01-digestive-systems.md',
    exercise: 'fs-idp230293872',
    kind: 'key',
    erratum: 244,
    reason: 'source keys "horse" as the pseudo-ruminant, an animal the module never names, while its own definition (a three-chambered stomach of omasum, abomasum, and reticulum with a large fermenting cecum; "such as camels and alpacas") describes camelids, not the single-stomached horse; the page replaces the keyed option with "camel" and keys it, distractors unchanged',
  },
  {
    page: 'content/life-health-sciences/biology/29-vertebrates/07-the-evolution-of-primates.md',
    exercise: 'fs-idm71000698',
    kind: 'options',
    erratum: 222,
    reason: 'source keys "three-color vision" as the human trait not shared by primates, a trait the module never mentions, while its distractor "Hip structure supporting bipedalism" is also not shared by the module\'s own text ("bipedalism ... differentiate humans from the other hominoids"); the page keeps the key and replaces that distractor and the unsourced olfactory one with traits from the module\'s shared-adaptations list (rotating shoulder joint; stereoscopic vision)',
  },
  {
    page: 'content/life-health-sciences/biology/27-introduction-to-animal-diversity/02-features-used-to-classify-animals.md',
    exercise: 'fs-idp48306544',
    kind: 'options',
    erratum: 213,
    reason: 'the module prints this Visual Connection twice; its exercise copy reads "Animals that display radial symmetry are diploblasts", which the module\'s own echinoderm sentence ("display modified radial symmetry as adults" — triploblasts) makes a second false statement, so the page keeps the body note\'s copy "Animals that display only radial symmetry during their lifespans are diploblasts" (key unchanged)',
  },
  {
    page: 'content/life-health-sciences/biology/28-invertebrates/04-superphylum-lophotrochozoa-mollusks-and-annelids.md',
    exercise: 'fs-idm43860096',
    kind: 'options',
    erratum: 214,
    reason: 'the module prints this Visual Connection twice; its exercise copy reads "Mollusks have a radula for grinding food", which the module\'s own "present in all groups except the bivalves" makes a second false statement, so the page keeps the body note\'s copy "Most mollusks have a radula for grinding food" (key unchanged)',
  },
  {
    page: 'content/life-health-sciences/biology/26-seed-plants/01-evolution-of-seed-plants.md',
    exercise: 'fs-idp35796256',
    kind: 'key',
    erratum: 205,
    reason: 'source keys "flower" as the structure besides the seed that diminishes reliance on water, but the module\'s own text says "Both seeds and pollen ... allowed seed plants to reduce or eliminate their dependence on water" and its summary repeats "Two major innovations were seeds and pollen"; the page keys "pollen"',
  },
  {
    page: 'content/life-health-sciences/biology/27-introduction-to-animal-diversity/01-features-of-the-animal-kingdom.md',
    exercise: 'fs-idm67872016',
    kind: 'key',
    erratum: 207,
    reason: 'source keys "the gastrula stage" for the stage in which cell layers develop into tissues or organs, but the module\'s own sentence is that germ layers "develop into certain tissue types, organs, and organ systems during a process called organogenesis"; the page keys "the organogenesis stage"',
  },
  {
    page: 'content/life-health-sciences/biology/25-seedless-plants/03-bryophytes.md',
    exercise: 'fs-idp148910848',
    kind: 'options',
    erratum: 203,
    reason: 'distractor "mosses" is also correct by the module\'s own sentence "Mosses have stomata only on the sporophyte"; the page reads "moss gametophytes", which that sentence makes false (key "hornworts" unchanged)',
  },
  {
    page: 'content/life-health-sciences/biology/25-seedless-plants/04-seedless-vascular-plants.md',
    exercise: 'fs-idm28125280',
    kind: 'key',
    erratum: 194,
    reason: 'source keys "Mosses decompose rocks and release nitrogen", which the module never says; its own sentence is "Because they establish symbiotic relationships with nitrogen-fixing cyanobacteria, mosses replenish the soil with nitrogen", so the page keys "Mosses harbor cyanobacteria that fix nitrogen"',
  },
  {
    page: 'content/life-health-sciences/biology/21-viruses/02-virus-infections-and-hosts.md',
    exercise: 'fs-idm138486528',
    kind: 'key',
    erratum: 185,
    reason: 'source keys "Newly released virions can infect adjacent cells" as the statement NOT true of viral replication, but the module\'s own Egress paragraph says released virions "are able to infect adjacent cells"; the page keys "Viral replication does not affect host cell function", contradicted by the cytopathic-effects sentence, and replaces the also-false first option ("A lysogenic cycle kills the host cell") with the module\'s own "In the lysogenic cycle, phage DNA is incorporated into the host genome"',
  },
  {
    page: 'content/life-health-sciences/biology/21-viruses/03-prevention-and-treatment-of-viral-infections.md',
    exercise: 'fs-idp41822000',
    kind: 'options',
    erratum: 176,
    reason: 'distractor "Phage therapy" is also NOT used to treat active viral disease by the module\'s own account ("using bacteriophages in the treatment of bacterial infections"), making two options correct; the page reads "Acyclovir", which the module names as a drug against "active viral disease" (key "Antibiotics" unchanged)',
  },
  {
    page: 'content/life-health-sciences/biology/23-protists/01-eukaryotic-origins.md',
    exercise: 'eip-197',
    kind: 'options',
    erratum: 183,
    reason: 'source option reads "Archea"; the page spells it "Archaea" as the module does everywhere else (key unchanged)',
  },
  {
    page: 'content/life-health-sciences/biology/17-biotechnology-and-genomics/01-biotechnology.md',
    exercise: 'fs-id1768985',
    kind: 'key',
    erratum: 172,
    reason: 'source keys "all of the above", but the module\'s own sentence "The Flavr Savr tomato did not successfully stay in the market" contradicts the in-the-supermarket option and "does not undergo soft rot" overstates "slow the softening and rotting process"; the page keys the directly-taught "was created to have better flavor and shelf-life"',
  },
  {
    page: 'content/life-health-sciences/biology/17-biotechnology-and-genomics/04-applying-genomics.md',
    exercise: 'fs-id1685167',
    kind: 'key',
    erratum: 166,
    reason: 'source keys "decrease transplant rejection", which the module never mentions outside this exercise; its own Predicting Disease Risk subsection teaches option (b) ("Predicting disease risk involves screening currently healthy individuals by genome analysis"), so the page keys "predict genetic diseases that a person may have inherited"',
  },
  {
    page: 'content/life-health-sciences/biology/19-the-evolution-of-populations/01-population-evolution.md',
    exercise: 'fs-idp1822224',
    kind: 'options',
    erratum: 163,
    reason: 'source option (a), the 12 yy / 8 YY / 4 Yy census, is itself out of Hardy-Weinberg proportions by the module\'s own arithmetic (observed .33/.17/.50 vs expected .17/.49/.34), making two options correct; the page carries an exactly-in-equilibrium 6 YY / 12 Yy / 6 yy census there (key unchanged)',
  },
  {
    page: 'content/life-health-sciences/biology/16-gene-expression/06-eukaryotic-translational-and-post-translational-gene-regulation.md',
    exercise: 'fs-id1404412',
    kind: 'key',
    erratum: 154,
    reason: 'source keys "protein function"; the module\'s own phosphorylation solution says modifying a protein "can alter accessibility to the chromosome" and "can alter translation (by altering the transcription factor binding or function)", so the other options are also true and the section supports "all of the above"',
  },
  {
    page: 'content/life-health-sciences/biology/08-photosynthesis/02-the-light-dependent-reactions-of-photosynthesis.md',
    exercise: 'fs-idm144749168',
    kind: 'key',
    erratum: 115,
    reason: 'source keys photosystem II; the module credits PSII, the cytochrome complex, and ATP synthase with the proton gradient, so photosystem I is the complex not involved',
  },
  {
    page: 'content/life-health-sciences/biology/08-photosynthesis/03-using-light-energy-to-make-organic-molecules.md',
    exercise: 'fs-idm55613456',
    kind: 'options',
    erratum: 116,
    reason: 'distractor "the use of RuBisCO to form 3-PGA" is also true by the module ("This process is called carbon fixation"); the page reads "to form G3P", which the module assigns to the reduction stage',
  },
  {
    page: 'content/life-health-sciences/biology/09-cell-communication/01-signaling-molecules-and-cellular-receptors.md',
    exercise: 'fs-idp91702432',
    kind: 'options',
    erratum: 122,
    reason: 'source option d reads "downsteam"; the page spells it "downstream" (key unchanged)',
  },
  {
    page: 'content/life-health-sciences/biology/10-cell-reproduction/01-cell-division.md',
    exercise: 'fs-id1414909',
    kind: 'key',
    erratum: 120,
    reason: 'source keys "half"; a diploid cell (2n, 46) has twice the chromosomes of a haploid cell (n, 23)',
  },
  {
    page: 'content/life-health-sciences/biology/10-cell-reproduction/05-prokaryotic-cell-division.md',
    exercise: 'fs-id1466552',
    kind: 'key',
    erratum: 121,
    reason: 'source keys "cell plate", a plant-cell structure the module never mentions; the module says the FtsZ ring directs formation of a septum',
  },
  {
    page: 'content/life-health-sciences/biology/12-mendels-experiments-and-heredity/03-laws-of-inheritance.md',
    exercise: 'fs-idm70127392',
    kind: 'solution',
    erratum: 133,
    reason: 'source solution answers the RrYY × rrYy seed-shape cross with flower-color genotypes (PpYY, PpYy, ppYY, ppYy) copied from an unrelated item; the page derives RrYY, RrYy, rrYY, rrYy with the same 1:1 ratio and 2 × 2 grid',
  },
{
    page: 'content/life-health-sciences/biology/30-plant-form-and-physiology/02-stems.md',
    exercise: 'fs-idm51419472',
    kind: 'key',
    erratum: 223,
    reason: 'source keys "A and B" (cortex and pith; phloem) and its solution names the epidermis, which is not an option; the module describes phloem as sieve-tube cells, companion cells, phloem parenchyma, and fibers and says only the cortex and pith are "composed of parenchyma cells" — the page keys A alone',
  },
  {
    page: 'content/life-health-sciences/biology/43-animal-reproduction-and-development/03-human-reproductive-anatomy-and-gametogenesis.md',
    exercise: 'fs-idm37463664',
    kind: 'key',
    erratum: 276,
    reason: 'source keys "seminiferous tubules" for where most of the semen is made, but the module\'s own text says "The seminal vesicle glands account for 60 percent of the bulk of semen", "Prostate gland secretions account for about 30 percent", and that spermatic duct secretions are "about 10 percent of the total"; the page keys "seminal vesicles"',
  },
  {
    page: 'content/life-health-sciences/biology/43-animal-reproduction-and-development/04-hormonal-control-of-human-reproduction.md',
    exercise: 'fs-idm71478992',
    kind: 'options',
    erratum: 278,
    reason: 'source keys "progesterone" for the hormone that causes endometrial regrowth and lists "estrogen" as a distractor, but the module\'s own text says "Estradiol is the reproductive hormone in females that assists in endometrial regrowth" and that the endometrium "begins to regrow" as estrogen levels rise, so that distractor is also true; the page keeps the key and replaces "estrogen" with "inhibin", which the module gives only an FSH-inhibiting role',
  },
  {
    page: 'content/life-health-sciences/biology/45-population-and-community-ecology/05-human-population-growth.md',
    exercise: 'fs-idm142904224',
    kind: 'key',
    erratum: 290,
    reason: 'source keys "economically underdeveloped" for a country with zero population growth, but the module\'s own text says "Other developed countries, such as Italy, have zero population growth" and places the highest growth "in less economically developed countries of Africa and Asia"; the page keys "economically developed"',
  },
  {
    page: 'content/math/elementary-algebra/10-quadratic-equations/04-solve-applications-modeled-by-quadratic-equations.md',
    exercise: 'fs-id1166502223035',
    kind: 'key',
    erratum: 342,
    reason: 'source prints "The distance to the opposite corner is 3.2" for a field whose width w satisfies w^2+(2w)^2=(w+4)^2, so w=1+sqrt(5)≈3.236 and the asked-for diagonal is w+4≈7.236; 3.2 is the width rounded, and the page keys 7.2',
  },
  {
    page: 'content/math/elementary-algebra/10-quadratic-equations/04-solve-applications-modeled-by-quadratic-equations.md',
    exercise: 'fs-id1166502222992',
    kind: 'key',
    erratum: 343,
    reason: 'source prints the ball reaching 48 feet "on the way down in 5.5 seconds", but -16t^2+96t=48 gives t=3±sqrt(6), and 3+sqrt(6)=5.449… rounds to 5.4; the page keys 0.6 and 5.4',
  },
  {
    page: 'content/math/intermediate-algebra/02-solving-linear-equations/07-solve-absolute-value-inequalities.md',
    exercise: 'fs-id1167835534335',
    kind: 'key',
    erratum: 344,
    reason: 'source prints the production range as "207,500 to 2,225,000 bottles", but 215,000+7,500=222,500; the page keys 207500 and 222500',
  },
  {
    page: 'content/life-health-sciences/biology/46-ecosystems/02-energy-flow-through-ecosystems.md',
    exercise: 'fs-idm130633648',
    kind: 'key',
    erratum: 298,
    reason: 'source keys "chemoautotrophs" as the term that encompasses all organisms that make their own food using inorganic molecules, but the module\'s own text says "Photosynthetic and chemosynthetic organisms are both grouped into a category known as autotrophs: organisms capable of synthesizing their own food (more specifically, capable of using inorganic carbon as a carbon source)"; chemoautotrophs is the subset that excludes the photoautotrophs; the page keys "autotrophs"',
  },
  {
    page: 'content/life-health-sciences/microbiology/23-urogenital-system-infections/03-bacterial-infections-of-the-reproductive-system.md',
    exercise: 'fs-id1167662475199',
    kind: 'options',
    erratum: 718,
    reason: 'source option d misspells the genus as "Haemophilis ducreyi"; the page prints "Haemophilus ducreyi" (key unchanged)',
  },
  {
    page: 'content/life-health-sciences/microbiology/24-digestive-system-infections/05-protozoan-infections-of-the-gastrointestinal-tract.md',
    exercise: 'fs-id1167662480378',
    kind: 'key',
    erratum: 754,
    typo: true,
    reason: 'source keys option C "Cyclospora cayetanesis" (missing "n") — a one-word source misspelling the module itself spells "cayetanensis" four times; the page corrects the option in place and keys "Cyclospora cayetanensis"',
  },
  {
    page: 'content/life-health-sciences/microbiology/24-digestive-system-infections/03-bacterial-infections-of-the-gastrointestinal-tract.md',
    exercise: 'fs-id1167660271315',
    kind: 'key',
    erratum: 744,
    typo: true,
    reason: 'source keys option B "Vibrio cholera" (missing the final "e"), one of six sites where the module drops the "e" after spelling "Vibrio cholerae" correctly at first mention; the page corrects the option in place and keys "Vibrio cholerae"',
  },
  {
    page: 'content/life-health-sciences/microbiology/24-digestive-system-infections/05-protozoan-infections-of-the-gastrointestinal-tract.md',
    exercise: 'fs-id1167662499528',
    kind: 'options',
    erratum: 754,
    reason: 'source option c misspells the species as "Cyclospora cayetanesis"; the page prints "Cyclospora cayetanensis" (key unchanged)',
  },
  {
    page: 'content/life-health-sciences/microbiology/25-circulatory-and-lymphatic-system-infections/02-bacterial-infections-of-the-circulatory-and-lymphatic-systems.md',
    exercise: 'fs-id1167661292060',
    kind: 'options',
    erratum: 767,
    reason: 'source distractor "Bacillus moniliformis" carries the Glossary appendix\'s wrong genus for the rat-bite fever agent the module itself names "Streptobacillus moniliformis" three times; the page prints "Streptobacillus moniliformis" (key unchanged)',
  },
  {
    page: 'content/life-health-sciences/microbiology/26-nervous-system-infections/04-fungal-and-parasitic-diseases-of-the-nervous-system.md',
    exercise: 'fs-id1167660333416',
    kind: 'key',
    erratum: 797,
    typo: true,
    reason: 'the source KEY (option C) "Trypanosoma brucei rhodanese" misspells the subspecies the module body prints as "rhodesiense"; the page keys "Trypanosoma brucei rhodesiense" (one-word typo rule); option order and letter unchanged.',
  },
  {
    page: 'content/life-health-sciences/microbiology/26-nervous-system-infections/04-fungal-and-parasitic-diseases-of-the-nervous-system.md',
    exercise: 'fs-id1167662646869',
    kind: 'options',
    erratum: 798,
    reason: 'source distractor "Entameba histolyticum" misspells both genus and epithet; the page prints "Entamoeba histolytica" (one-word typo rule); option order and key unchanged.',
  },  {
    page: 'content/life-health-sciences/biology/04-cell-structure/03-eukaryotic-cells.md',
    exercise: 'fs-id1419640',
    kind: 'solution',
    erratum: 901,
    reason: 'the model answer keeps the source solution verbatim but appends a Source note correcting the question\'s premise that red blood cells are ribosome-rich (mature erythrocytes have no organelles, Section 40.2); the note lowers the solution-word coverage below the floor',
  },
  {
    page: 'content/life-health-sciences/biology/07-cellular-respiration/04-oxidative-phosphorylation.md',
    exercise: 'fs-idp50822512',
    kind: 'solution',
    erratum: 910,
    reason: 'the source solution says the chain "can no longer pump electrons into the intermembrane space", but the module\'s own caption says protons are pumped there; the page\'s model answer says "pump protons (hydrogen ions)" and adds a Source note',
  },
  {
    page: 'content/life-health-sciences/biology/10-cell-reproduction/04-cancer-and-the-cell-cycle.md',
    exercise: 'fs-idp23568448',
    kind: 'options',
    erratum: 918,
    reason: 'the source option "E6 inactivates p53" is also true of the keyed "E6 binding marks p53 for degradation", so the item was double-keyed; the page prints "E6 binding causes p53 to trigger apoptosis" in its place (key unchanged)',
  },
  {
    page: 'content/life-health-sciences/biology/14-dna-structure-and-function/01-historical-basis-of-modern-understanding.md',
    exercise: 'eip-758',
    kind: 'options',
    erratum: 922,
    reason: 'the source option "Bacteriophages could spread DNA encoding toxins to new bacteria" describes transduction, which the book\'s Section 22.2 separates from transformation, so the keyed "All of the above" was wrong as printed; the page prints "Bacteria could take up DNA encoding toxins that other bacteria shed into their environment" (key unchanged)',
  },
  {
    page: 'content/life-health-sciences/biology/14-dna-structure-and-function/06-dna-repair.md',
    exercise: 'fs-id2008893',
    kind: 'solution',
    erratum: 923,
    reason: 'the source solution cites xeroderma pigmentosa as a mismatch-repair failure, but the same module attributes it to defective nucleotide excision repair enzymes; the page\'s model answer drops the example and adds a Source note',
  },
  {
    page: 'content/life-health-sciences/biology/16-gene-expression/04-eukaryotic-transcription-gene-regulation.md',
    exercise: 'fs-id1808039',
    kind: 'options',
    erratum: 924,
    reason: 'the source options "a transcription factor" (required by the module\'s own opening paragraph and Summary) and "a protein" (true of RNA polymerase itself) made the item double-keyed; the page prints "a repressor" and "mRNA" in their place (key "RNA polymerase" unchanged)',
  },
  {
    page: 'content/life-health-sciences/biology/22-prokaryotes-bacteria-and-archaea/03-prokaryotic-metabolism.md',
    exercise: 'eip-113',
    kind: 'options',
    erratum: 928,
    reason: 'the source distractor "photoautotrophs" is true by the module\'s own definition (photoautotrophs use sunlight and carbon dioxide; phototrophs that "do not fix carbon" are "not photosynthetic"), so the cyanobacteria item was double-keyed; the page replaces that option with "photoheterotrophs" (key unchanged)',
  },
  {
    page: 'content/life-health-sciences/biology/28-invertebrates/06-superphylum-ecdysozoa-arthropods.md',
    exercise: 'fs-idp45105856',
    kind: 'options',
    erratum: 933,
    reason: 'the source option "Insects have both dorsal and ventral blood vessels." is also false by the module (only "the tubular dorsal blood vessel"; the figure\'s alt: "a dorsal blood vessel that has multiple hearts along its length"), so the "which is false" item was double-keyed; the page prints "Insects have a dorsal blood vessel with multiple hearts along its length." (key unchanged)',
  },
  {
    page: 'content/life-health-sciences/biology/29-vertebrates/01-chordates.md',
    exercise: 'fs-idm71000689',
    kind: 'options',
    erratum: 934,
    reason: 'the source distractor "Vertebrates" is true by the module\'s own "Craniata/Vertebrata" clade that "includes the primitively jawless Myxini (hagfishes)" and its Summary\'s "Craniata… is considered to be synonymous with Vertebrata", so the hagfish item was double-keyed; the page replaces that option with "Gnathostomes" (key unchanged)',
  },
  {
    page: 'content/life-health-sciences/biology/20-phylogenies-and-the-history-of-life/01-organizing-life-on-earth.md',
    exercise: 'fs-idp28640208',
    kind: 'options',
    erratum: 987,
    reason: 'the source distractor "DNA" is true by the module\'s own sentence that researchers "may use data from fossils, from studying the body part structures, or molecules that an organism uses, and DNA analysis" to construct a phylogeny, so the item was double-keyed; the page replaces that option with "scientific names" (key "evolutionary history" unchanged)',
  },
  {
    page: 'content/life-health-sciences/biology/22-prokaryotes-bacteria-and-archaea/01-prokaryotic-diversity.md',
    exercise: 'eip-440',
    kind: 'solution',
    erratum: 990,
    reason: 'the source solution names the endolith\'s second feature "Hypolith – survival in low humidity/water environment", but a hypolith lives beneath rocks (the question\'s organism lives inside rock) and the term names a habitat, not a tolerance; the page\'s model answer gives the tolerance of a low humidity/water environment, with a source note naming the source\'s "hypolith"',
  },
  {
    page: 'content/life-health-sciences/biology/45-population-and-community-ecology/04-population-dynamics-and-regulation.md',
    exercise: 'eip-720',
    kind: 'key',
    erratum: 948,
    reason: 'source keys "snow in winter" as the event that would not lower Yellowstone\'s grey wolf carrying capacity, but the module\'s own text says winter carrying capacity "is much lower than it is during the summer," names cold winter weather and forest fire as density-independent mortality and disease as density-dependent; the page keys "a beaver damming a river upstream," the one option the module does not tie to lower carrying capacity',
  },
  {
    page: 'content/life-health-sciences/microbiology/05-the-eukaryotes-of-microbiology/02-parasitic-helminths.md',
    exercise: 'fs-id1172102097375',
    kind: 'options',
    erratum: 963,
    reason: 'the source distractors "fluke" and "trematode" are true by the module\'s own sentence that "the flukes (trematodes) are nonsegmented flatworms that ... attach to the inner walls of intestines", so the item was double-keyed; the page replaces them with "cestode" and "tapeworm" (key "nematode" unchanged)',
  },
  {
    page: 'content/life-health-sciences/microbiology/11-mechanisms-of-microbial-genetics/06-how-asexual-prokaryotes-achieve-genetic-diversity.md',
    exercise: 'fs-id1167663637654',
    kind: 'options',
    erratum: 973,
    reason: 'the source distractor "transformation" is true by the module\'s own sentence that "bacterial transformation is an important mechanism for the acquisition of genetic elements encoding virulence factors and antibiotic resistance", so the item was double-keyed; the page replaces that option with "vertical gene transfer" (key "conjugation" unchanged)',
  },
  {
    page: 'content/life-health-sciences/microbiology/24-digestive-system-infections/01-anatomy-and-normal-microbiota-of-the-digestive-system.md',
    exercise: 'fs-id1167663737442',
    kind: 'options',
    erratum: 980,
    reason: 'the source distractors "It produces acids that lower the pH of the stomach." and "It speeds up the process by which microbes are flushed from the digestive tract." are also NOT ways by the module (it credits the microbiota only with competitive exclusion and bacteriocins, stomach acid to the stomach, and flushing to the constant movement of materials), so the item had three keys; the page replaces the first with the module\'s bacteriocin sentence ("It secretes protein toxins that bind to specific receptors on the surface of susceptible bacteria.") and drops the second (three options; key D unchanged)',
  },
  {
    page: 'content/life-health-sciences/biology/28-invertebrates/02-phylum-cnidaria.md',
    exercise: 'fs-idm248646960',
    kind: 'solution',
    erratum: 993,
    reason: 'the source solution calls nematocysts "stinging cells", but the module names the cnidocyte as the stinging cell and the nematocyst as the stinging organelle within it; the page\'s model answer says "stinging organelles within cnidocytes", with a source note naming the source\'s wording',
  },
  {
    page: 'content/life-health-sciences/biology/28-invertebrates/02-phylum-cnidaria.md',
    exercise: 'eip-386',
    kind: 'solution',
    erratum: 994,
    reason: 'the source solution says sponges "reproduce by external fertilization", but section 28.1 has water-borne sperm fertilize oocytes borne in the mesohyl of other sponges; the page\'s model answer and rubric say sponges release sperm into the water to fertilize eggs held in other sponges\' mesohyl, with a source note',
  },
  {
    page: 'content/life-health-sciences/biology/28-invertebrates/06-superphylum-ecdysozoa-arthropods.md',
    exercise: 'eip-184',
    kind: 'options',
    erratum: 1002,
    reason: 'the source option "Prevents dessication" misspells desiccation; the page prints "Prevents desiccation" (key unchanged)',
  },
  {
    page: 'content/life-health-sciences/biology/28-invertebrates/06-superphylum-ecdysozoa-arthropods.md',
    exercise: 'fs-idp55772880',
    kind: 'solution',
    erratum: 1003,
    reason: 'the source question asks for the "superclasses" of Arthropoda and the solution names four groups, but the module classifies the phylum into five subphyla including the extinct Trilobita; the page keeps the source question and solution and appends a source note to the model answer',
  },
  {
    page: 'content/life-health-sciences/biology/29-vertebrates/01-chordates.md',
    exercise: 'fs-idm154235264',
    kind: 'key',
    erratum: 995,
    reason: 'source keys "cephalochordates" as the invertebrates most closely related to vertebrates, but the module\'s own phylogeny draws Urochordata as the sister of Vertebrata, its Summary calls the question debated, and phylogenomic analyses place the urochordates (tunicates) there; the page keys "urochordates", with a source note on the body sentence claiming molecular support for cephalochordates',
  },
  {
    page: 'content/life-health-sciences/biology/34-animal-nutrition-and-the-digestive-system/01-digestive-systems.md',
    exercise: 'fs-idp82804064',
    kind: 'options',
    erratum: 1005,
    reason: 'in an "untrue" question, the source option "Cows do not have upper teeth" is also untrue (the module says ruminants lack upper incisor teeth), so the item had two keys; the page prints "Cows do not have upper incisor teeth" (key unchanged)',
  },
  {
    page: 'content/life-health-sciences/biology/34-animal-nutrition-and-the-digestive-system/02-nutrition-and-energy-production.md',
    exercise: 'fs-idm12790176',
    kind: 'options',
    erratum: 1006,
    reason: 'the source option "fat" is also true by the module ("stored as glycogen in the liver and muscle cells, and in fat cells"); the page prints "cellulose" in its place (key "glycogen" unchanged)',
  },
  {
    page: 'content/life-health-sciences/biology/35-the-nervous-system/01-neurons-and-glial-cells.md',
    exercise: 'eip-837',
    kind: 'options',
    erratum: 1007,
    reason: 'the source option "microglia" is as defensible as the keyed astrocytes (the module says microglia "protect the brain from invading microorganisms"); the page prints "oligodendrocytes" in its place (key "astrocytes" unchanged)',
  },
  {
    page: 'content/life-health-sciences/biology/33-the-animal-body-basic-form-and-function/01-animal-form-and-function.md',
    exercise: 'fs-idm126918432',
    kind: 'key',
    erratum: 1008,
    reason: 'source keys "transverse" for the plane dividing dorsal from ventral, but the module\'s own body-planes figure labels the goat\'s back-from-belly plane "Frontal plane" and the module names the frontal plane "coronal"; the page keys "coronal"',
  },
  {
    page: 'content/life-health-sciences/biology/38-the-musculoskeletal-system/03-joints-and-skeletal-movement.md',
    exercise: 'eip-407',
    kind: 'solution',
    erratum: 1011,
    reason: 'the source solution says the hip moves the femur "in a protracted motion" and "retracts the femur" in a step, but the module defines protraction and retraction as horizontal-plane movements; the page\'s model answer and rubric say the hip flexes and extends, with a source note',
  },
  {
    page: 'content/life-health-sciences/biology/43-animal-reproduction-and-development/01-reproduction-methods.md',
    exercise: 'fs-idp65241328',
    kind: 'options',
    erratum: 1018,
    reason: 'the source option "asexual" is also true of the keyed fragmentation, which the module lists as a form of asexual reproduction; the page prints "sexual" in its place (key "fragmentation" unchanged)',
  },
  {
    page: 'content/life-health-sciences/biology/46-ecosystems/03-biogeochemical-cycles.md',
    exercise: 'eip-996',
    kind: 'options',
    erratum: 1021,
    reason: 'the source options "Increase use of fuel sources that do not produce carbon dioxide as a by-product" and "Decrease livestock agriculture" also reduce carbon dioxide (the module says animal husbandry increases atmospheric carbon) and the module ranks no approach; the page prints "Increase the burning of fossil fuels" and "Increase livestock agriculture" in their place (key unchanged)',
  },
  {
    page: 'content/life-health-sciences/microbiology/15-microbial-mechanisms-of-pathogenicity/01-characteristics-of-infectious-disease.md',
    exercise: 'fs-id1167584863097',
    kind: 'options',
    erratum: 611,
    reason: 'the source option "skin infection acquired from a dog bite" is also noncommunicable by the module\'s definition (not spread from one person to another), so it double-keys the question; the page prints "gonorrhea acquired through intimate contact with an infected person" in its place (key unchanged)',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/03-the-cellular-level-of-organization/06-cellular-differentiation.md',
    exercise: 'fs-id1183443',
    kind: 'key',
    erratum: 1807,
    typo: true,
    reason: 'the source misspells "pluripotency" as "pleuripotency" in the stem and in every option of the ordering item (the module body spells it pluripotency); the page prints the corrected spelling in the stem, the options, and the key — the keyed option (D) and its order are unchanged',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/03-the-cellular-level-of-organization/02-the-cytoplasm-and-cellular-organelles.md',
    exercise: 'fs-id1514835',
    kind: 'options',
    erratum: 1814,
    reason: 'the source option "the pool water containing chlorine" is a second correct completion of the cytoplasm-is-to-cytosol analogy, because the module\'s Summary says the cytosol "consists mainly of water, but also contains various dissolved nutrients and other molecules"; the page prints "the chlorine" in its place (key "the water" unchanged)',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/04-the-tissue-level-of-organization/06-tissue-injury-and-aging.md',
    exercise: 'fs-id1467980',
    kind: 'options',
    erratum: 1842,
    reason: 'the source distractor "meylin" is a misspelling of "myelin" (the §4.5 module m46057 defines myelin in its glossary; m46058 never prints the word); the page prints "myelin" and the footer discloses the one-word correction',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/06-bone-tissue-and-the-skeletal-system/03-bone-structure.md',
    exercise: 'fs-id1521592',
    kind: 'options',
    erratum: 1930,
    reason: 'the source distractor "compact bone" is a second correct completion of "The diaphysis contains ________" — the module says "The walls of the diaphysis are composed of dense and hard compact bone"; the page prints "articular cartilage" in its place (key "fat stores" unchanged)',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/06-bone-tissue-and-the-skeletal-system/03-bone-structure.md',
    exercise: 'fs-id320806',
    kind: 'key',
    erratum: 1931,
    reason: 'the source keys "osteocytes" for "Which of the following cells are capable of undergoing mitosis?", but the module says osteocytes "lack mitotic activity" and that osteogenic cells "are the only bone cells that divide"; the page keys "osteogenic cells"',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/06-bone-tissue-and-the-skeletal-system/03-bone-structure.md',
    exercise: 'fs-id1107187',
    kind: 'key',
    erratum: 1932,
    reason: 'the source keys "osteoprogenitor cells" for "Which cells do not originate from osteogenic cells?", but the module says osteoclasts "originate from monocytes and macrophages, two types of white blood cells, not from osteogenic cells", and osteoprogenitor cells are the osteogenic cells themselves; the page keys "osteoclasts"',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/06-bone-tissue-and-the-skeletal-system/03-bone-structure.md',
    exercise: 'fs-id1419507',
    kind: 'options',
    erratum: 1933,
    reason: 'the source distractor "lamellae" is a second correct answer to "Which of the following are found in compact bone and cancellous bone?" — the module\'s own spongy-bone figure (606_Spongy_Bone) labels lamellae inside a trabecula and its alt describes "concentric lamellae" there; the page prints "perforating canals" in its place (the body places them only in compact bone; key "lacunae" unchanged)',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/06-bone-tissue-and-the-skeletal-system/04-bone-formation-and-development.md',
    exercise: 'fs-id1514097',
    kind: 'solution',
    erratum: 1939,
    reason: 'the source model answer says secondary ossification centers "form later, and there are two of them, one in each epiphysis", a fixed count the book\'s own §8.5 module m46376 contradicts ("Small bones, such as the phalanges, will develop only one secondary ossification center… Large bones, such as the femur, will develop several"); the page\'s model answer says they form later, usually after birth, in the epiphyses — typically one in each epiphysis, with a phalanx having one and the femur several — and the rubric checkpoint grades the location, not the count',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/06-bone-tissue-and-the-skeletal-system/03-bone-structure.md',
    exercise: 'fs-id1509482',
    kind: 'options',
    erratum: 1941,
    reason: 'the source distractor "bone remodeling" is a second correct answer to "Which of the following occurs in the spongy bone of the epiphysis?" — the module\'s own spongy-bone figure (606_Spongy_Bone) boxes the femoral head and draws osteoclasts and osteoblasts on a trabecula there, and the body says "Osteoclasts are continually breaking down old bone while osteoblasts are continually forming new bone"; the page prints "osteon formation" in its place (the module says "Compact bone is dense and composed of osteons, while spongy bone is less dense and made up of trabeculae", whose osteocytes "are not arranged in concentric circles"; key "hematopoiesis" unchanged)',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/07-axial-skeleton/05-embryonic-development-of-the-axial-skeleton.md',
    exercise: 'fs-id1894914',
    kind: 'options',
    erratum: 1958,
    reason: 'the source distractor "intramembranous ossification, which forms the facial bones." is a second correct answer to "Embryonic development of the axial skeleton involves ________." — the book\'s own §6.4 module m46301 says "The flat bones of the face, most of the cranial bones, and a good deal of the clavicles (collarbones) are formed via intramembranous ossification, while bones at the base of the skull and the long bones form via endochondral ossification"; the page prints "intramembranous ossification, which forms the vertebrae" in its place (the module says the vertebral cartilage models "ossify into bone through the process of endochondral ossification"; key "endochondral ossification, which forms the ribs and sternum" unchanged)',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/09-joints/01-classification-of-joints.md',
    exercise: 'fs-id2303902',
    kind: 'key',
    erratum: 2017,
    reason: 'the source keys B "the manubriosternal joint" for "Which of these joints is classified as a synarthrosis?"; the book\'s own §9.3 module m46381 says "A narrow symphysis is found at the manubriosternal joint" and "a symphysis is functionally classified as an amphiarthrosis", so on the book\'s terms that joint is an amphiarthrosis; the page prints and keys option B as "the first sternocostal joint", which m46381 makes a synchondrosis ("Permanent synchondroses that do not ossify are found at the first sternocostal joint") and "functionally classified as a synarthrosis" (distractors unchanged)',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/11-the-muscular-system/02-naming-skeletal-muscles.md',
    exercise: 'fs-id4354529',
    kind: 'options',
    erratum: 2089,
    reason: 'the source distractor "muscle name" is a second correct answer to "The location of a muscle’s insertion and origin can determine ________." — the module\'s own fs-id2279191 says "The location of a muscle’s attachment can also appear in its name" and its summary "The origin and/or insertion can also be features used to name a muscle"; the page prints "fascicle arrangement" in its place (described in §11.1 m46487, never tied to attachment location in m46498; key "action" unchanged)',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/11-the-muscular-system/04-axial-muscles-of-the-abdominal-wall-and-thorax.md',
    exercise: 'fs-id2442596',
    kind: 'options',
    erratum: 2091,
    reason: 'the source distractors "interior oblique" and "exterior oblique" misspell the muscle names the module m46485 prints throughout as "internal oblique" and "external oblique" ("Which of the following abdominal muscles is not a part of the anterior abdominal wall?"); the page prints the module\'s spellings; key "quadratus lumborum" unchanged',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/11-the-muscular-system/03-axial-muscles-of-the-head-neck-and-back.md',
    exercise: 'fs-id2471871',
    kind: 'options',
    erratum: 2092,
    reason: 'the source distractor "rotating of the vertebral column" is a second correct answer to "What is the function of the erector spinae?" — the module\'s own fs-id2586421 says the erector spinae group "controls flexion, lateral flexion, and rotation of the vertebral column"; the page prints "elevation of the mandible" in its place (the module gives it to the masseter, fs-id2101141, and the temporalis, tbl-ch11_04, never to the erector spinae; key "postural support" unchanged)',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/11-the-muscular-system/06-appendicular-muscles-of-the-pelvic-girdle-and-lower-limbs.md',
    exercise: 'fs-id1469672',
    kind: 'options',
    erratum: 2093,
    reason: 'the source distractor "soleus" is defensible as an answer to "What is the largest muscle in the lower leg?" — the module m46482 never says which leg muscle is largest (fs-id2421915 calls the gastrocnemius only "The most superficial and visible muscle of the calf"), and by volume the soleus is larger; the page prints "popliteus" in its place (one of the "four deep muscles in the posterior compartment of the leg" fs-id2421915 names, never called large; key "gastrocnemius" unchanged)',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/17-the-endocrine-system/08-gonadal-and-placental-hormones.md',
    exercise: 'fs-id1399907',
    kind: 'options',
    erratum: 2344,
    reason: 'the source distractor "peptide hormones" is a second correct answer to "The gonads produce what class of hormones?" — the module m46670\'s own fs-id1423637 says "the testes produce the peptide hormone inhibin"; the page prints "glycoprotein hormones" in its place (a class m46667 names, given to no gonadal hormone in this book); key "steroid hormones" unchanged',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/20-the-cardiovascular-system-blood-vessels-and-circulation/05-circulatory-pathways.md',
    exercise: 'fs-id2107147',
    kind: 'options',
    erratum: 2478,
    reason: 'the source distractor "The brachial artery is the distal branch of the axillary artery." is a second true answer to "Which of the following statements is true?" — the module m46646\'s own fs-id1595346 says the axillary artery "continues into the upper arm, or brachium, and becomes the brachial artery"; the page prints "The brachial artery bifurcates into the radial and ulnar arteries at the wrist." in its place (the same paragraph says the brachial artery bifurcates "As the brachial artery approaches the coronoid fossa"); key "The radial and ulnar arteries join to form the palmar arch." unchanged',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/23-the-digestive-system/03-the-mouth-pharynx-and-esophagus.md',
    exercise: 'fs-id1890969',
    kind: 'options',
    erratum: 2632,
    reason: 'the source distractor "lower esophageal sphincter" is a defensible second answer to "Which structure is located where the esophagus penetrates the diaphragm?" — the module m46511\'s own fs-id2101903 says "Surrounding this sphincter is the muscular diaphragm"; the page prints "laryngopharynx" in its place (fs-id1707702 puts it in the pharynx, its inferior border connecting to the esophagus, far above the diaphragm); key "esophageal hiatus" unchanged',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/24-metabolism-and-nutrition/04-protein-metabolism.md',
    exercise: 'fs-id1863134',
    kind: 'options',
    erratum: 2674,
    reason: 'the source distractor "converted to acetyl CoA" is a second true answer to "If an amino acid is not used to create new proteins, it can be ________." — the module m46493\'s own fs-id2864299 says amino acids are transported "to be converted into fats or acetyl CoA and used in the Krebs cycle", and its Critical Thinking solution fs-id1387774 says they "are broken down into pyruvate, acetyl CoA, or intermediates of the Krebs cycle"; the page prints "stored in the pancreas" in its place (fs-id2508882: "the body has no capacity or mechanism for their storage"); key "converted to glucose or ketones" unchanged',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/24-metabolism-and-nutrition/07-nutrition-and-diet.md',
    exercise: 'fs-id3085772',
    kind: 'options',
    erratum: 2676,
    reason: 'the source distractor "improper bone development" is a second true answer to "A deficiency in vitamin A can result in ________." — the module m46467\'s own Fat-soluble Vitamins table (tbl-ch25_03) gives vitamin A the Function "Eye and bone development, immune function"; the page prints "beriberi" in its place (the module\'s Water-soluble Vitamins table tbl-ch25_04 ties beriberi to thiamine deficiency); key "improper eye development or sight" unchanged',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/24-metabolism-and-nutrition/04-protein-metabolism.md',
    exercise: 'fs-id2058342',
    kind: 'options',
    erratum: 2675,
    reason: 'the source distractor "supply energy for the cell" is a second true answer to "Amino acids are needed to ________." — the module m46493\'s own fs-id3342803 says "Amino acids can also be used as a source of energy" and "amino acids can serve as a source of energy production through the Krebs cycle"; the page prints "activate trypsinogen" in its place (fs-id1265347 gives that to enterokinase, which "binds to trypsinogen and converts it into its active form, trypsin"); key "build new proteins" unchanged',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/25-the-urinary-system/05-physiology-of-urine-formation.md',
    exercise: 'fs-id2459453',
    kind: 'key',
    erratum: 2730,
    reason: 'the source keys B "false" for "Systemic blood pressure must stay above 60 so that the proper amount of filtration occurs.", but the module m46433\'s own fs-id2533120 says "as long as mean arterial pressure is above approximately 60 mm Hg, the pressure will be adequate to maintain glomerular filtration. Blood pressures below this level will impair renal function and cause systemic disorders that are severe enough to threaten survival", so the statement is true by the module; the page keys option A "true" (options and option order unchanged)',
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/25-the-urinary-system/03-gross-anatomy-of-the-kidney.md',
    exercise: 'fs-id2415782',
    kind: 'options',
    erratum: 2733,
    reason: 'the source distractor "it is displace by the heart" misspells "displaced" ("The right kidney is slightly lower because ________."); the page prints "it is displaced by the heart"; key "it is displaced by the liver" unchanged',
  },
  {
    page: 'content/physical-sciences/chemistry/03-composition-of-substances-and-solutions/01-formula-mass-and-the-mole-concept.md',
    exercise: 'fs-idp40492096',
    kind: 'key',
    key: '27.0',
    erratum: 2987,
    sourcePrint: '26.98',
    reason: 'the source answers "AlPO4: 1.000 mol, or 26.98 g Al; Al2Cl6: 1.994 mol, or 53.74 g Al; Al2S3: 3.00 mol, or 80.94 g Al" for 122 g, 266 g, and 225 g of the three compounds: four figures from three-figure data, 53.74 following from no set of atomic masses (266/266.66 × 2 × 26.98 = 53.83) and 80.94 from the moles rounded to 3.00 before multiplying (80.86); the gaps are outside the chapter\'s 0.05 percent band, so the page keys the three masses the book\'s periodic table gives at three figures (the multiple choice among the samples keeps the source\'s answer)',
  },
  {
    page: 'content/physical-sciences/chemistry/03-composition-of-substances-and-solutions/01-formula-mass-and-the-mole-concept.md',
    exercise: 'fs-idp40492096',
    kind: 'key',
    key: '53.8',
    erratum: 2987,
    sourcePrint: '53.74',
    reason: 'the source answers "AlPO4: 1.000 mol, or 26.98 g Al; Al2Cl6: 1.994 mol, or 53.74 g Al; Al2S3: 3.00 mol, or 80.94 g Al" for 122 g, 266 g, and 225 g of the three compounds: four figures from three-figure data, 53.74 following from no set of atomic masses (266/266.66 × 2 × 26.98 = 53.83) and 80.94 from the moles rounded to 3.00 before multiplying (80.86); the gaps are outside the chapter\'s 0.05 percent band, so the page keys the three masses the book\'s periodic table gives at three figures (the multiple choice among the samples keeps the source\'s answer)',
  },
  {
    page: 'content/physical-sciences/chemistry/03-composition-of-substances-and-solutions/01-formula-mass-and-the-mole-concept.md',
    exercise: 'fs-idp40492096',
    kind: 'key',
    key: '80.9',
    erratum: 2987,
    sourcePrint: '80.94',
    reason: 'the source answers "AlPO4: 1.000 mol, or 26.98 g Al; Al2Cl6: 1.994 mol, or 53.74 g Al; Al2S3: 3.00 mol, or 80.94 g Al" for 122 g, 266 g, and 225 g of the three compounds: four figures from three-figure data, 53.74 following from no set of atomic masses (266/266.66 × 2 × 26.98 = 53.83) and 80.94 from the moles rounded to 3.00 before multiplying (80.86); the gaps are outside the chapter\'s 0.05 percent band, so the page keys the three masses the book\'s periodic table gives at three figures (the multiple choice among the samples keeps the source\'s answer)',
  },
  {
    page: 'content/physical-sciences/chemistry/03-composition-of-substances-and-solutions/03-molarity.md',
    exercise: 'fs-idm81897840#check',
    kind: 'key',
    erratum: 2997,
    sourcePrint: '0.674',
    reason: 'the Check Your Learning gives "CoCl2 (128.9 g/mol)" and answers "0.674 M"; the molar mass of CoCl2 is 129.83 g/mol by the book\'s periodic table (58.933 + 2 × 35.45), so the stem prints it at the source\'s four figures, 129.8, and the key is what the stem then gives, 6.52 ÷ 129.8 ÷ 0.0750 = 0.670 (until November 14, 2026 the stem and key stood as the source prints them; a learner who took the molar mass from the table was marked wrong with nothing said)',
  },
  {
    page: 'content/physical-sciences/chemistry/03-composition-of-substances-and-solutions/03-molarity.md',
    exercise: 'fs-idm62322112(d)',
    kind: 'key',
    erratum: 2998,
    sourcePrint: '5.9 × 10⁻⁷',
    reason: 'the source answers "5.9 × 10^−7 mol FeSO4" for 325 mL of 1.8 × 10^−6 M FeSO4; the product is exactly 5.85 × 10^−7, a tie that Section 1.5\'s round-half-to-even rule, which this module applies to 1.325 mol ("properly rounded to 1.32 mol"), rounds to 5.8 × 10^−7; the mass keyed beside it, 8.9 × 10^−5 g, is the source\'s',
  },
  {
    page: 'content/physical-sciences/chemistry/03-composition-of-substances-and-solutions/03-molarity.md',
    exercise: 'fs-idm27167936',
    kind: 'key',
    erratum: 2999,
    sourcePrint: '0.5000',
    reason: 'the source answers "0.5000 L" for 0.1718 L of a 0.3556-M solution diluted to 0.1222 M; 0.1718 × 0.3556 / 0.1222 = 0.49993, which is 0.4999 L at the four figures of the data and of the source\'s own answer — no atomic mass enters, so this is the stem\'s arithmetic and not the periodic table\'s (until November 13, 2026 the source\'s value was the key and 0.4999 a second right answer)',
  },
  {
    page: 'content/physical-sciences/chemistry/04-stoichiometry-of-chemical-reactions/01-writing-and-balancing-chemical-equations.md',
    exercise: 'fs-idp122928448(c)',
    kind: 'key',
    erratum: 3003,
    sourcePrint: 'MgC1₂',
    reason: 'the source solution prints "MgC1₂(aq) + 2NaOH(aq) ⟶ Mg(OH)₂(s) + 2NaCl(aq)" for magnesium chloride and sodium hydroxide, with the digit one where the lowercase l of Cl belongs: no element has the symbol C1, the stem names "magnesium chloride", and the same answer writes "NaCl" correctly, so the equation text-in keys MgCl₂(aq) + 2NaOH(aq) ⟶ Mg(OH)₂(s) + 2NaCl(aq)',
  },
  {
    page: 'content/physical-sciences/chemistry/04-stoichiometry-of-chemical-reactions/02-classifying-chemical-reactions.md',
    exercise: 'fs-idp89462576(b)',
    kind: 'solution',
    erratum: 3007,
    reason: 'the source solution prints "Na2CO3(aq) + H2S(g) ⟶ Na2S(aq) + CO2(g) + H2O(l)" for sodium carbonate and hydrogen sulfide; by the book\'s own Appendix H, H2S (Ka 8.9 × 10^−8) is a weaker acid than H2CO3 (4.3 × 10^−7) and HS⁻ (1.0 × 10^−19) far weaker than HCO3⁻ (4.7 × 10^−11), so sulfide and carbon dioxide do not form and the reaction stops at NaHS + NaHCO3; the self-check\'s model answer is Na₂CO₃(aq) + H₂S(g) ⟶ NaHS(aq) + NaHCO₃(aq)',
  },
  {
    page: 'content/physical-sciences/chemistry/04-stoichiometry-of-chemical-reactions/03-reaction-stoichiometry.md',
    exercise: 'fs-idp147780304(c)',
    kind: 'key',
    erratum: 3015,
    sourcePrint: '6.8 × 10²',
    reason: 'the source answers "6.8 × 10^2 g NaNO3" for the mass required to produce 128 g of oxygen: two figures where the data give three, and the same part\'s moles are printed to three (8.00), so the mass fill-in keys 6.80 × 10^2, the source\'s value written to the figures its data give',
  },
  {
    page: 'content/physical-sciences/chemistry/04-stoichiometry-of-chemical-reactions/03-reaction-stoichiometry.md',
    exercise: 'fs-idp147780304(d)',
    kind: 'key',
    erratum: 3016,
    sourcePrint: '1665',
    reason: 'the source answers "1665 mol CO2" for the combustion of 20.0 kg of carbon: four figures from data that give three, the same part\'s mass (73.3 kg) having three, so the moles fill-in keys 1.67 × 10^3',
  },
  {
    page: 'content/physical-sciences/chemistry/04-stoichiometry-of-chemical-reactions/03-reaction-stoichiometry.md',
    exercise: 'fs-idp272460112(b)',
    kind: 'key',
    erratum: 3018,
    sourcePrint: '1.25',
    reason: 'the source answers "1.25 mol GaCl3" for 2.6 L of 1.44 M HCl: three figures from a two-figure volume, the same part\'s mass (2.2 × 10^2 g) having two, so the moles fill-in keys 1.2',
  },
  {
    page: 'content/physical-sciences/chemistry/04-stoichiometry-of-chemical-reactions/05-quantitative-chemical-analysis.md',
    exercise: 'fs-idp204697696',
    kind: 'key',
    erratum: 3026,
    sourcePrint: '34.99',
    reason: 'the source answers "34.99 mL KOH" for 40.00 mL of 0.0656 M H3PO4 titrated with 0.1500 M KOH: four figures from a three-figure molarity (the calculation gives 34.987), as no other numeric key of the module does, so the fill-in keys 35.0',
  },
  {
    page: 'content/physical-sciences/chemistry/04-stoichiometry-of-chemical-reactions/05-quantitative-chemical-analysis.md',
    exercise: 'fs-idp80717680#check',
    kind: 'key',
    erratum: 3027,
    sourcePrint: '0.2648',
    reason: 'the Check Your Learning answer prints "0.2648 M" for 23.24 mL of 0.09113 M KMnO4 against 20.00 mL of oxalic acid; the data give 23.24 × 0.09113 × 5/2 ÷ 20.00 = 0.264733, which is 0.2647 M to four figures (0.2648 follows from rounding the intermediate to 2.118 mmol), so the fill-in keys 0.2647 under last-digit:0 with the source\'s 0.2648 in accept, which still grades it right',
  },
  {
    page: 'content/physical-sciences/chemistry/05-thermochemistry/01-energy-basics.md',
    exercise: 'fs-idm11773136(a)',
    kind: 'key',
    erratum: 3047,
    sourcePrint: '11.38',
    reason: 'the source solution prints "11.38 cal °C^−1" for the heat capacity of 45.8 g of nitrogen gas in calories: four figures from data that give three, the same answer\'s other values (47.6, 407, 97.3) having three (47.632 ÷ 4.184 = 11.384), so the fill-in keys 11.4',
  },
  {
    page: 'content/physical-sciences/chemistry/05-thermochemistry/01-energy-basics.md',
    exercise: 'fs-idm11773136(b)',
    kind: 'key',
    erratum: 3048,
    sourcePrint: '97.3',
    reason: 'the source solution prints "97.3 cal °C^−1" for the heat capacity of 1.00 pound of aluminum: the rounded 407 J/°C divided by 4.184, where the carried value is 406.87 ÷ 4.184 = 97.245, so the fill-in keys 97.2',
  },
  {
    page: 'content/physical-sciences/chemistry/05-thermochemistry/01-energy-basics.md',
    exercise: 'fs-idp23764656',
    kind: 'key',
    erratum: 3049,
    sourcePrint: '7.47',
    reason: 'the source solution prints "Energy required = 7.47 kWh" for 892 L of water cooling 13 °F: 7.47 follows from no route on the page (the data give 7.487 kWh) and carries three figures where 1.0 g/mL and a 13 °F change give two, so the fill-in keys 7.5',
  },
  {
    page: 'content/physical-sciences/chemistry/05-thermochemistry/02-calorimetry.md',
    exercise: 'fs-idp13199280#check',
    kind: 'key',
    erratum: 3053,
    sourcePrint: '335.6',
    reason: 'the Check Your Learning answer prints "335.6 °C" for 248 g of copper dropped into 390 mL of water at 22.6 °C reaching 39.9 °C: four figures from a three-figure change (17.3 °C; the worked example prints 248 °C), so the fill-in keys 336',
  },
  {
    page: 'content/physical-sciences/chemistry/05-thermochemistry/02-calorimetry.md',
    exercise: 'fs-idm19242032#check',
    kind: 'key',
    erratum: 3054,
    sourcePrint: '1.34',
    reason: 'the Check Your Learning answer prints "1.34 × 10^3 kJ, or 1.34 kJ" for 200 g of solution warming 1.6 °C: the first value carries the unit of the second, and a change of 1.6 °C has two figures, so the fill-in keys 1.3',
  },
  {
    page: 'content/physical-sciences/chemistry/05-thermochemistry/02-calorimetry.md',
    exercise: 'fs-idm19242032#check',
    kind: 'solution',
    erratum: 3054,
    reason: 'the selfcheck beside the fill-in: its model answer prints "1.3 × 10^3 J, or 1.3 kJ" for the source\'s "1.34 × 10^3 kJ, or 1.34 kJ", the figures and the unit the fill-in keys (one cause with the key entry above)',
  },
  {
    page: 'content/physical-sciences/chemistry/05-thermochemistry/02-calorimetry.md',
    exercise: 'fs-idm50720272',
    kind: 'key',
    erratum: 3055,
    sourcePrint: '1',
    reason: 'the source solution prints "The temperature of the coffee will drop 1 degree" for 180 g of coffee at 95 °C and a 45 g silver spoon at 25 °C: the data (0.24 J/g °C, 45 g) give two figures and the drop is 0.990 °C, so the fill-in keys 0.99',
  },
  {
    page: 'content/physical-sciences/chemistry/05-thermochemistry/02-calorimetry.md',
    exercise: 'fs-idp22524928',
    kind: 'key',
    erratum: 3058,
    sourcePrint: '22.6',
    reason: 'the source solution prints "22.6" for the 3.21 g of NH4NO3 dissolved in 100.0 g of water, where the question asks how much the temperature would change: 22.6 is the final temperature (24.9 − 2.3), the change from the example\'s heat is −2.4 °C, so the fill-in keys −2.4',
  },
  {
    page: 'content/physical-sciences/chemistry/05-thermochemistry/02-calorimetry.md',
    exercise: 'fs-idp22524928',
    kind: 'solution',
    erratum: 3058,
    reason: 'the selfcheck beside the fill-in: its model answer gives the change, "about 2.4 °C", for the source\'s final temperature "22.6" (one cause with the key entry above)',
  },
  {
    page: 'content/physical-sciences/chemistry/05-thermochemistry/02-calorimetry.md',
    exercise: 'fs-idp40934400',
    kind: 'key',
    erratum: 3056,
    sourcePrint: '11.7',
    reason: 'the source solution prints "11.7 kJ" for the 0.740 g of TNT burned in a calorimeter of 534 J/°C holding 675 mL of water, warming 3.5 °C: it follows only from 4.18 J/g °C (this book\'s 4.184 gives 11.75) and carries three figures from a two-figure change, so the fill-in keys 12',
  },
  {
    page: 'content/physical-sciences/chemistry/05-thermochemistry/02-calorimetry.md',
    exercise: 'fs-idm40185072',
    kind: 'solution',
    erratum: 3059,
    reason: 'the source solution gives q_rxn = −(q_solution + q_calorimeter) and then names "the latter term (q_rxn)"; the latter term of that equation is q_calorimeter, and q_rxn is its left-hand side, so the model answer prints "the latter term (q_calorimeter)"',
  },
  {
    page: 'content/physical-sciences/chemistry/05-thermochemistry/03-enthalpy.md',
    exercise: 'fs-idp107667280',
    kind: 'key',
    erratum: 3076,
    sourcePrint: '81',
    reason: 'the source solution prints "81 kJ mol^−1" for the enthalpy of solution of 3.0 g of CaCl2 in 150.0 g of water warming 3.4 °C: it prints no sign for an exothermic dissolution and divides the rounded 2.2 kJ (4.18 × 153.0 × 3.4 = 2174 J gives 80.4 kJ/mol), so the fill-in keys −80',
  },
  {
    page: 'content/physical-sciences/chemistry/05-thermochemistry/03-enthalpy.md',
    exercise: 'fs-idp103280960',
    kind: 'key',
    erratum: 3077,
    sourcePrint: '5204.4',
    reason: 'the source solution prints "5204.4 kJ" for the heat from burning 4.00 moles of acetylene: five figures from a three-figure amount, so the fill-in keys 5.20 × 10^3',
  },
  {
    page: 'content/physical-sciences/chemistry/05-thermochemistry/03-enthalpy.md',
    exercise: 'fs-idp28899760',
    kind: 'key',
    erratum: 3078,
    sourcePrint: '90.3',
    reason: 'the source solution prints "90.3 kJ/mol" for the enthalpy of formation of NO from 66.4 kJ and −114.1 kJ: the sum 180.5 has four figures and the 2 is exact, so (66.4 + 114.1) ÷ 2 = 90.25, and the fill-in keys 90.25',
  },
  {
    page: 'content/physical-sciences/chemistry/05-thermochemistry/03-enthalpy.md',
    exercise: 'fs-idp184430560',
    kind: 'key',
    erratum: 3079,
    sourcePrint: '−54.04',
    reason: 'the source solution prints "−54.04 kJ mol^−1" for how much heat is produced by the decomposition of 1 mole of H2O2: that is the enthalpy change, and "how much heat is produced" asks an amount (the source\'s own prose gives the heat of an exothermic change as a positive number), so the fill-in keys 54.04',
  },
  {
    page: 'content/physical-sciences/chemistry/05-thermochemistry/03-enthalpy.md',
    exercise: 'fs-idp86137744',
    kind: 'key',
    erratum: 3080,
    sourcePrint: '−2660',
    reason: 'the source solution prints "−2660 kJ mol^−1" for the enthalpy of combustion of butane: 4(−393.51) + 5(−241.82) + 126 = −2657.14 is good to the units place, as every other Appendix G sum on the page is carried, so the fill-in keys −2657',
  },
  {
    page: 'content/physical-sciences/chemistry/05-thermochemistry/03-enthalpy.md',
    exercise: 'fs-idp214849200',
    kind: 'key',
    erratum: 3081,
    sourcePrint: '−66.4',
    reason: 'the source solution prints "–66.4 kJ" for how much heat is evolved in the production of 1 mole of TiO2: that is the enthalpy change (−66.388 kJ from Appendix G), and "how much heat is evolved" asks an amount, so the fill-in keys 66.4',
  },
  {
    page: 'content/physical-sciences/chemistry/05-thermochemistry/03-enthalpy.md',
    exercise: 'fs-idp211817568(d)',
    kind: 'key',
    erratum: 3082,
    sourcePrint: '75.4',
    reason: 'the source solution prints "75.4 °C" for the temperature rise of 4.00 kg of water heated by 25.0 g of propane burning at −2,219.2 kJ/mol: it follows only from a molar mass of 44.0 and 4.18 J/g °C (this book\'s 44.097 and 4.184 give 75.175), so the fill-in keys 75.2',
  },
  {
    page: 'content/physical-sciences/chemistry/05-thermochemistry/03-enthalpy.md',
    exercise: 'fs-idp140766896',
    kind: 'key',
    erratum: 3084,
    sourcePrint: '7.43',
    reason: 'the source solution prints "7.43 g" for the mass of water that gives the heat of 100 g of steam cooled from 110 °C to 100 °C: the 10 °C change has two figures (the value is 7.425), so the fill-in keys 7.4',
  },
  {
    page: 'content/physical-sciences/chemistry/05-thermochemistry/03-enthalpy.md',
    exercise: 'fs-idp161282368',
    kind: 'key',
    erratum: 3085,
    sourcePrint: '459.6',
    reason: 'the source solution prints "459.6 kJ" for the heat released when 1 mole of manganese is burned to Mn3O4: it follows from −1378.83, the enthalpy of formation Appendix G prints with two digits exchanged (erratum 3386; the page\'s appendix prints −1387.83), which has six figures, and the 3 in 3 Mn is exact, so −1387.83 ÷ 3 = −462.610 and the fill-in keys 462.610',
  },
  {
    page: 'content/physical-sciences/chemistry/05-thermochemistry/03-enthalpy.md',
    exercise: 'fs-idp146867872',
    kind: 'key',
    erratum: 3086,
    sourcePrint: '25',
    reason: 'the source solution prints "25 kJ mol^−1" for the enthalpy of solution of NH4NO3 under the ice-pack example\'s conditions: it divides the example\'s rounded 1.0 kJ, where the heat carried unrounded (1023.9 J) gives 25.53 kJ/mol, so the fill-in keys 26',
  },
  {
    page: 'content/physical-sciences/chemistry/06-electronic-structure-and-periodic-properties-of-elements/01-electromagnetic-energy.md',
    exercise: 'fs-idp28548400',
    kind: 'key',
    erratum: 3092,
    sourcePrint: '9.502 × 10⁻¹⁵',
    reason: 'the source solution prints "E = 9.502 × 10^−15 J" for the X-ray of wavelength 2.090 × 10^−11 m: it is h times the frequency already rounded to 1.434 × 10^19 s^−1, where hc/λ carried unrounded is 9.5047 × 10^−15 J, so the energy fill-in keys 9.505; the frequency key is the source\'s',
  },
  {
    page: 'content/physical-sciences/chemistry/06-electronic-structure-and-periodic-properties-of-elements/02-the-bohr-model.md',
    exercise: 'fs-idp247735616#check',
    kind: 'key',
    erratum: 3102,
    sourcePrint: '−6.053 × 10⁻²⁰',
    reason: 'the Check Your Learning answer prints "−6.053 × 10^–20 J" for the electron promoted to n = 6, from the source\'s k = 2.179 × 10^−18 J; this book\'s Rydberg constant in joules (Appendix D, 2.1798724 × 10^−18) is 2.180 × 10^−18 J at four figures, and −k/36 = −6.0556 × 10^−20, so the fill-in keys −6.056',
  },
  {
    page: 'content/physical-sciences/chemistry/06-electronic-structure-and-periodic-properties-of-elements/02-the-bohr-model.md',
    exercise: 'fs-idp30549440#check',
    kind: 'key',
    key: '6.201\\times10^{-19}',
    erratum: 3102,
    sourcePrint: '6.198 × 10⁻¹⁹',
    reason: 'the Check Your Learning answer prints "6.198 × 10^–19 J; 3.205 × 10^−7 m" for He+ falling from n = 5 to n = 3, from the source\'s k = 2.179 × 10^−18 J; with this book\'s 2.180 × 10^−18 J the energy is 6.2009 × 10^−19 J and the wavelength 3.2035 × 10^−7 m, so the fill-ins key 6.201 and 3.204',
  },
  {
    page: 'content/physical-sciences/chemistry/06-electronic-structure-and-periodic-properties-of-elements/02-the-bohr-model.md',
    exercise: 'fs-idp30549440#check',
    kind: 'key',
    key: '3.204\\times10^{-7}',
    erratum: 3102,
    sourcePrint: '3.205 × 10⁻⁷',
    reason: 'the Check Your Learning answer prints "6.198 × 10^–19 J; 3.205 × 10^−7 m" for He+ falling from n = 5 to n = 3, from the source\'s k = 2.179 × 10^−18 J; with this book\'s 2.180 × 10^−18 J the energy is 6.2009 × 10^−19 J and the wavelength 3.2035 × 10^−7 m, so the fill-ins key 6.201 and 3.204',
  },
  {
    page: 'content/physical-sciences/chemistry/06-electronic-structure-and-periodic-properties-of-elements/02-the-bohr-model.md',
    exercise: 'fs-idp171106816',
    kind: 'key',
    erratum: 3102,
    sourcePrint: '−8.716 × 10⁻¹⁸',
    reason: 'the source solution prints "−8.716 × 10^−18 J" for the lowest energy of the electron in He+, −4k from the source\'s k = 2.179 × 10^−18 J; with this book\'s 2.180 × 10^−18 J it is −8.720 × 10^−18, so the fill-in keys −8.720',
  },
  {
    page: 'content/physical-sciences/chemistry/06-electronic-structure-and-periodic-properties-of-elements/02-the-bohr-model.md',
    exercise: 'fs-idp44268800',
    kind: 'key',
    erratum: 3102,
    sourcePrint: '−3.405 × 10⁻²⁰',
    reason: 'the source solution prints "−3.405 × 10^−20 J" for an electron with n = 8 in hydrogen, −k/64 from the source\'s k = 2.179 × 10^−18 J; with this book\'s 2.180 × 10^−18 J it is −3.40625 × 10^−20, so the fill-in keys −3.406',
  },
  {
    page: 'content/physical-sciences/chemistry/06-electronic-structure-and-periodic-properties-of-elements/02-the-bohr-model.md',
    exercise: 'fs-idp21050416',
    kind: 'key',
    erratum: 3102,
    sourcePrint: '2.856',
    reason: 'the source solution prints "2.856 eV" for the photon of the n = 5 to n = 2 transition in hydrogen, from the source\'s k = 2.179 × 10^−18 J; with this book\'s 2.180 × 10^−18 J it is 4.578 × 10^−19 J, 2.8577 eV at 1.602 × 10^−19 J/eV, so the fill-in keys 2.858',
  },
  {
    page: 'content/physical-sciences/chemistry/06-electronic-structure-and-periodic-properties-of-elements/02-the-bohr-model.md',
    exercise: 'fs-idp90797744',
    kind: 'key',
    erratum: 3102,
    sourcePrint: '1.471 × 10⁻¹⁷',
    reason: 'the source solution prints "1.471 × 10^−17 J" for the photon of the n = 2 to n = 1 transition in Li2+, from the source\'s k = 2.179 × 10^−18 J; with this book\'s 2.180 × 10^−18 J it is 14.715 × 10^−18 exactly, a tie that the rounding rule of Appendix B takes up to 1.472 × 10^−17, so the fill-in keys 1.472',
  },
  {
    page: 'content/physical-sciences/chemistry/06-electronic-structure-and-periodic-properties-of-elements/02-the-bohr-model.md',
    exercise: 'fs-idm7154736',
    kind: 'key',
    erratum: 3104,
    sourcePrint: '33.9',
    reason: 'the source solution prints "33.9 Å" for the radius of the n = 8 orbit in hydrogen: with a0 = 5.292 × 10^−11 m and the exact n, 64 a0 = 33.8688 Å, which has four figures, so the fill-in keys 33.87',
  },
  {
    page: 'content/physical-sciences/chemistry/06-electronic-structure-and-periodic-properties-of-elements/01-electromagnetic-energy.md',
    exercise: 'fs-idm104859984(a)',
    kind: 'solution',
    erratum: 3093,
    reason: 'the source solution prints "The color of (a) is red" for the cesium line of frequency 3.45 × 10^14 Hz, which is 869 nm, beyond the visible range of every figure in the section, so the self-check\'s model answer says the line is in the infrared and not seen as a color',
  },
  {
    page: 'content/physical-sciences/chemistry/06-electronic-structure-and-periodic-properties-of-elements/03-development-of-quantum-theory.md',
    exercise: 'fs-idm127368704',
    kind: 'solution',
    erratum: 3116,
    reason: 'the source solution sets the magnetic quantum number as "m₁", with the digit 1 for its subscript; the symbol is m_l, the letter l, as the exercise\'s own question and the rest of the module write it, so the model answer prints m_l',
  },
  {
    page: 'content/physical-sciences/chemistry/07-chemical-bonding-and-molecular-geometry/06-molecular-structure-and-polarity.md',
    exercise: 'fs-idp67177072(e)',
    kind: 'key',
    erratum: 3142,
    reason: 'the source solution prints the electron-pair geometry of SeF₄ as "trigonal bypyramidal"; the word is "trigonal bipyramidal" in the module\'s own text, its glossary, and its figure of electron-pair geometries, so the item keys the name as the module spells it',
  },
  {
    page: 'content/physical-sciences/chemistry/07-chemical-bonding-and-molecular-geometry/02-covalent-bonding.md',
    exercise: 'fs-idm28148800(e)',
    kind: 'key',
    erratum: 3143,
    reason: 'the source solution orders the series "Ba, H, As, N, O" by increasing electronegativity; the module\'s own figure of electronegativity values gives arsenic 2.0 and hydrogen 2.1, so arsenic comes before hydrogen and the item keys the order the figure gives',
  },
  {
    page: 'content/physical-sciences/chemistry/07-chemical-bonding-and-molecular-geometry/02-covalent-bonding.md',
    exercise: 'fs-idp31566784',
    kind: 'solution',
    erratum: 3144,
    reason: 'the source answers "N, O, F, and Cl" to which atoms leave sulfur with a positive partial charge; bromine, 2.8 in the module\'s table of electronegativities against sulfur\'s 2.5, belongs in the list, so the model answer names N, O, F, Cl, and Br',
  },
  {
    page: 'content/physical-sciences/chemistry/07-chemical-bonding-and-molecular-geometry/05-strengths-of-ionic-and-covalent-bonds.md',
    exercise: 'fs-idp12625232(c)',
    kind: 'solution',
    erratum: 3168,
    reason: 'the source solution explains the first and second ionization energies of Ca and K partly by "the extra energy required to break the pairing of the electrons" and says Ca\'s second ionization removes "a lone electron"; Section 6.5 says that removing one electron of a pair removes the pair\'s repulsion and makes removal easier, so the model answer gives only the reasons that section gives — the one more proton of Ca, the lower 3p level of K⁺ — and Ca\'s second electron as the remaining electron in the outer 4s level',
  },
  {
    page: 'content/physical-sciences/chemistry/07-chemical-bonding-and-molecular-geometry/05-strengths-of-ionic-and-covalent-bonds.md',
    exercise: 'fs-idp12625232(d)',
    kind: 'solution',
    erratum: 3145,
    reason: 'the source solution says magnesium\'s higher first ionization energy "mainly reflects the unpairing of the 2s electron"; the electron removed from magnesium is a 3s electron, and Section 6.5 of the book gives the reason for the order of such a pair — an s electron is harder to remove than a p electron of the same shell — and says that removing one electron of a pair removes the pair\'s repulsion, so the model answer gives the reason Section 6.5 gives',
  },
  {
    page: 'content/physical-sciences/chemistry/08-advanced-theories-of-covalent-bonding/02-hybrid-atomic-orbitals.md',
    exercise: 'fs-idm32929264(d)',
    kind: 'solution',
    erratum: 3179,
    reason: 'the source solution gives the oxidation states of P₄S₃ as "P +1, S −1⅓"; by the definition in Section 4.2 (the charge an atom would have if the compound were ionic), the electronegativities in Section 7.2\'s figure (S 2.5, P 2.1), and the structure the source\'s own answer draws, each sulfur atom is −2, the phosphorus atom bonded to three sulfur atoms is +3, and each of the other three phosphorus atoms is +1; the model answer gives those values and keeps the source\'s chlorate values and formal charges',
  },
  {
    page: 'content/physical-sciences/chemistry/08-advanced-theories-of-covalent-bonding/04-molecular-orbital-theory.md',
    exercise: 'fs-idm63124960',
    kind: 'solution',
    erratum: 3181,
    reason: 'the source solution says "the pairing of the two bonding electrons lowers the energy of the system"; the question asks why one electron in the bonding orbital of H₂ is lower in energy than in a 1s atomic orbital, and the module\'s own text gives the reason — electrons in a σs orbital are attracted by both nuclei at the same time and are more stable than in the isolated atoms — so the model answer is that sentence, turned to the question\'s one electron',
  },
  {
    page: 'content/physical-sciences/chemistry/08-advanced-theories-of-covalent-bonding/04-molecular-orbital-theory.md',
    exercise: 'fs-idm165679168(b)',
    kind: 'solution',
    erratum: 3182,
    reason: 'the source solution says ψ for an atomic orbital and ψ for a molecular orbital "are quantum-mechanical constructs that represent the probability of finding the electron"; ψ is the wave function and its square gives the probability, as the module\'s own text names the molecular orbital by Ψ², so the model answer prints "constructs whose squares represent the probability"; since November 24, 2026 it also drops "only one electron at a time", which the answer gives as a difference though ψ for a molecular orbital also describes one electron (IUPAC Gold Book), printing "describes the behavior of an electron based on a single atom" (erratum 3466)',
  },
  {
    page: 'content/physical-sciences/chemistry/08-advanced-theories-of-covalent-bonding/04-molecular-orbital-theory.md',
    exercise: 'fs-idm76747104',
    kind: 'solution',
    erratum: 3178,
    reason: 'the source solution says that in fluorine "atoms in the 2s orbital are closer to the nucleus and more stable"; an orbital holds electrons, not atoms, and the sentence explains why fluorine\'s 2s electrons are more stable than lithium\'s, so the model answer prints "electrons in the 2s orbital"',
  },
  {
    page: 'content/physical-sciences/chemistry/09-gases/01-gas-pressure.md',
    exercise: 'fs-idm5509408#check',
    kind: 'key',
    erratum: 3205,
    sourcePrint: '10.3',
    reason: 'the Check Your Learning answer prints "10.3 m" for the height of a water column at normal atmospheric pressure; the stem gives the density of water as 1.0 g/cm³, two figures, and 101,325 Pa ÷ (1.0 × 10³ kg/m³ × 9.81 m/s²) = 10.33 m keeps two, as the module\'s other keys keep the figures of their data (32 psi gives 2.2 × 10² kPa), so the fill-in keys 10 at two significant figures',
  },
  {
    page: 'content/physical-sciences/chemistry/09-gases/01-gas-pressure.md',
    exercise: 'fs-idm51193840',
    kind: 'key',
    erratum: 3210,
    sourcePrint: '1.30 × 10³',
    reason: 'the source answer prints "Venus: 1.30 × 10³ lb in⁻²" for 88.8 atm; the module\'s table gives 14.7 psi for 1 atm and 88.8 × 14.7 = 1305.36, which is 1.31 × 10³ at the three figures the answer shows; the source\'s print is what a factor a little under the table\'s gives (the exact 14.69595 puts the product at 1305.0003, on the rounding edge), so this is the book\'s table against the source\'s factor, not an arithmetic slip: the Venus fill-in keys 1.31 × 10³ and its last-digit allowance still grades the source\'s print right; the Earth fill-in keeps the source\'s 14.7',
  },
  {
    page: 'content/physical-sciences/chemistry/09-gases/02-relating-pressure-volume-amount-and-temperature-the-ideal-gas-law.md',
    exercise: 'fs-idp10418864#check(a)',
    kind: 'key',
    erratum: 3234,
    reason: 'the Check Your Learning answer prints "(a) about 17–18 mL" for the volume at 11.0 psi read from the P-V graph; the figure (CNX_Chem_09_03_BoylesLaw1) draws its point labeled (15.0, 13.0) at about 15.8 mL, so the curve as drawn reaches 11.0 psi at 18.4 mL (measured on the 1300-pixel image: the stroke spans 18.0 to 18.7), where the labeled points give 17.7. A reading is of the curve that is drawn: the fill-in keys 18.4 under reading:5, 17.4 to 19.4, which takes the source\'s 18 and the calculated 17.7 and not its 17. Found by the blind solver, who read 18.5, November 17, 2026',
  },
  {
    page: 'content/physical-sciences/chemistry/09-gases/02-relating-pressure-volume-amount-and-temperature-the-ideal-gas-law.md',
    exercise: 'fs-idp10418864#check(c)',
    kind: 'key',
    erratum: 3206,
    sourcePrint: '17.7',
    reason: 'the Check Your Learning answer prints "(c) 17.7 mL" for 30.0 mL × 6.5 psi ÷ 11.0 psi = 17.73 mL; the stem\'s 6.5 psi has two figures, and the example this item follows rounds its own 13.0 psi × 15.0 mL ÷ 7.5 mL to 26 psi, two figures, so the fill-in keys 18',
  },
  {
    page: 'content/physical-sciences/chemistry/09-gases/02-relating-pressure-volume-amount-and-temperature-the-ideal-gas-law.md',
    exercise: 'fs-idm221278704',
    kind: 'key',
    erratum: 3220,
    sourcePrint: '12.1',
    reason: 'the source answer prints "12.1 L", three figures, for 2.50 L × 373.15 K ÷ 77.15 K = 12.09 L; −196 °C is given to the units place, so the kelvin temperature is 77 K, two figures (the addition rule of Section 1.5), and the quotient keeps two: the fill-in keys 12. Every other temperature of the module is 200 K or more and carries three figures, which is why its other keys keep three. Found by the blind solver, November 17, 2026',
  },
  {
    page: 'content/physical-sciences/chemistry/09-gases/02-relating-pressure-volume-amount-and-temperature-the-ideal-gas-law.md',
    exercise: 'fs-idm72969744#check',
    kind: 'key',
    erratum: 3562,
    sourcePrint: '350',
    reason: 'the Check Your Learning answer prints "350 bar" for 2520 mol × 8.314 L kPa/(mol K) × 300.15 K ÷ 180 L = 34,936 kPa = 349.4 bar; the amount has four figures, the kelvin temperature three, and the 180 L of the stem counts every printed digit (a whole-number datum does, from chapter 2 on), so the result keeps three: the fill-in keys 349. The source\'s 350 is the two-figure reading of 180 L, and the first key followed it (sig-figs:2, under which 349 was told to round and 340 and 360 graded correct). Found by the trailing-zero scan, November 25, 2026',
  },
  {
    page: 'content/physical-sciences/chemistry/09-gases/02-relating-pressure-volume-amount-and-temperature-the-ideal-gas-law.md',
    exercise: 'fs-idm71892416',
    kind: 'key',
    erratum: 3207,
    sourcePrint: '5561',
    reason: 'the source answer prints "5561 L", four figures, for 35.4 L × 151 atm × 310.15 K ÷ 298.15 K = 5560.5 L; the stem\'s volume and pressure have three figures each and every other key of the module keeps the figures of its data, so the fill-in keys 5.56 × 10³ at three significant figures',
  },
  {
    page: 'content/physical-sciences/chemistry/09-gases/02-relating-pressure-volume-amount-and-temperature-the-ideal-gas-law.md',
    exercise: 'fs-idm153017968(a)',
    kind: 'solution',
    erratum: 3399,
    reason: 'the source solution to part (a) says only "The number of particles in the gas increases as the volume increases", which any increasing relation satisfies; the model answer adds "if the volume increases by a certain factor, the number of particles increases by the same factor", as the section says of direct proportion',
  },
  {
    page: 'content/physical-sciences/chemistry/09-gases/03-stoichiometry-of-gaseous-substances-mixtures-and-reactions.md',
    exercise: 'fs-idp143452448#check',
    kind: 'key',
    erratum: 3235,
    sourcePrint: '1.137',
    reason: 'the Check Your Learning answer prints "1.137 atm", four figures, for 0.0388 + 0.147 + 0.0803 = 0.2661 mol in 5.73 L at 25 °C; the sum of moles is good to the thousandths place, the volume and the kelvin temperature (298 K) have three figures each, and 0.2661 mol × 0.08206 L atm/(mol K) × 298.15 K ÷ 5.73 L = 1.136 atm, so the fill-in keys 1.14 at three significant figures, as the module\'s other keys keep the figures of their data (1.87 atm for the next example\'s check)',
  },
  {
    page: 'content/physical-sciences/chemistry/09-gases/03-stoichiometry-of-gaseous-substances-mixtures-and-reactions.md',
    exercise: 'fs-idp46681200#check',
    kind: 'key',
    erratum: 3236,
    sourcePrint: '0.537',
    reason: 'the Check Your Learning answer prints "0.537 L" for oxygen collected over water at 29.0 °C and 764 torr with a volume of 0.560 L; the module\'s table gives the vapor pressure of water at 29 °C as 30.0 torr, so the dry oxygen is at 734.0 torr and 0.560 L × 734.0 torr ÷ 764 torr = 0.5380 L; the source\'s 0.537 is what the table\'s next row (30 °C, 31.8 torr) gives, 0.5367 L, so the fill-in keys 0.538',
  },
  {
    page: 'content/physical-sciences/chemistry/09-gases/04-effusion-and-diffusion-of-gases.md',
    exercise: 'fs-idp190361360',
    kind: 'key',
    erratum: 3237,
    sourcePrint: '4.2',
    reason: 'the source answer prints "4.2 hours", two figures, for a hydrogen balloon beside a helium balloon that takes 6 hours; 6 hours has one figure, 6 h × √(2.0160 ÷ 4.0026) = 4.26 h, and the module\'s other keys keep the figures of their data (52 mL/s from 79 mL/s, 32 h from 8.0 h), so the fill-in keys 4 at one significant figure',
  },
  {
    page: 'content/physical-sciences/chemistry/09-gases/05-the-kinetic-molecular-theory.md',
    exercise: 'fs-idm203397264#check',
    kind: 'key',
    erratum: 3238,
    sourcePrint: '441',
    reason: 'the Check Your Learning answer prints "441 m/s" for the root-mean-square speed of oxygen molecules at −23 °C, which is what 250 K gives; this book converts with 273.15 (Section 1.6), so the temperature is 250.15 K and √(3 × 8.314 J/(mol K) × 250.15 K ÷ 0.031998 kg/mol) = 441.58 m/s: the fill-in keys 442',
  },
  {
    page: 'content/physical-sciences/chemistry/09-gases/05-the-kinetic-molecular-theory.md',
    exercise: 'fs-idm150122880(c)',
    kind: 'key',
    erratum: 3239,
    sourcePrint: '29.48',
    reason: 'the source answer prints "(c) 29.48 g mol⁻¹", four figures, for the molar mass of dry air of density 1.2256 g/L at 1 atm and 20 °C; 20 °C is 293 K, three figures, and 1.2256 g/L × 0.08206 L atm/(mol K) × 293.15 K ÷ 1 atm = 29.483 g/mol, so the fill-in keys 29.5. The source carries guard digits from part to part of this exercise and prints them as its answers; each part is keyed to the figures its own data give',
  },
  {
    page: 'content/physical-sciences/chemistry/09-gases/05-the-kinetic-molecular-theory.md',
    exercise: 'fs-idm150122880(d)',
    kind: 'key',
    erratum: 3239,
    sourcePrint: '1.0966',
    reason: 'the source answer prints "(d) 1.0966 g L⁻¹", five figures, for the density of air at 1.30 × 10² °F; that temperature has three figures (54.4 °C, 327.59 K carried) and 1.2256 g/L × 293.15 K ÷ 327.59 K = 1.0967 g/L, so the fill-in keys 1.10 at three significant figures',
  },
  {
    page: 'content/physical-sciences/chemistry/09-gases/05-the-kinetic-molecular-theory.md',
    exercise: 'fs-idm150122880(e)',
    kind: 'key',
    erratum: 3239,
    sourcePrint: '0.129',
    reason: 'the source answer prints "(e) 0.129 g/L", three figures, for the difference in mass of 1.00 L of the cool and the hot air; the hot air\'s density is good to the hundredths place (1.10 g/L), so the difference 1.2256 g − 1.0967 g = 0.1289 g is too, and the fill-in keys 0.13 g at two significant figures',
  },
  {
    page: 'content/physical-sciences/chemistry/09-gases/05-the-kinetic-molecular-theory.md',
    exercise: 'fs-idm150122880(f)',
    kind: 'key',
    key: '4.0\\times10^{5}',
    erratum: 3239,
    sourcePrint: '4.01 × 10⁵',
    reason: 'the source answer prints "(f) 4.01 × 10⁵ g; net lifting capacity = 384 lb", three figures each, for a balloon of 1.1 × 10⁵ ft³; the volume has two figures, so 1.1 × 10⁵ ft³ × 28.317 L/ft³ × 0.12886 g/L = 4.014 × 10⁵ g is keyed 4.0 × 10⁵ g, and that lifting power in pounds (884.9 lb, good to the tens place) less 500 lb is 385 lb, keyed 380 lb at two significant figures',
  },
  {
    page: 'content/physical-sciences/chemistry/09-gases/05-the-kinetic-molecular-theory.md',
    exercise: 'fs-idm150122880(f)',
    kind: 'key',
    key: '380',
    erratum: 3239,
    sourcePrint: '384',
    reason: 'the source answer prints "(f) 4.01 × 10⁵ g; net lifting capacity = 384 lb", three figures each, for a balloon of 1.1 × 10⁵ ft³; the volume has two figures, so 1.1 × 10⁵ ft³ × 28.317 L/ft³ × 0.12886 g/L = 4.014 × 10⁵ g is keyed 4.0 × 10⁵ g, and that lifting power in pounds (884.9 lb, good to the tens place) less 500 lb is 385 lb, keyed 380 lb at two significant figures',
  },
  {
    page: 'content/physical-sciences/chemistry/09-gases/05-the-kinetic-molecular-theory.md',
    exercise: 'fs-idm150122880(h)',
    kind: 'key',
    erratum: 3245,
    sourcePrint: '39.1',
    reason: 'the source answer prints "(h) 39.1 kJ min⁻¹", worked from a density printed in g/L (erratum 3245); with 0.5005 g/mL, 1718.6 mol × 2044.0 kJ/mol (Appendix G, water formed as a gas) ÷ 90 min = 3.903 × 10⁴ kJ/min, and 90 minutes has two figures at most (erratum 3239), so the fill-in keys 3.9 × 10⁴',
  },
  {
    page: 'content/physical-sciences/chemistry/09-gases/06-non-ideal-gas-behavior.md',
    exercise: 'fs-idp133812128#check(a)',
    kind: 'key',
    erratum: 3240,
    sourcePrint: '46.562',
    reason: 'the Check Your Learning answer prints "(a) 46.562 atm", five figures, for 21.3 g of N₂ in a 560-mL flask at 145 °C by the ideal gas law; the data have three figures, and with this book\'s molar mass (28.014 g/mol, 0.76033 mol) and 418.15 K the pressure is 46.589 atm — the source\'s digits are what 28.02 g/mol and 418 K give — so the fill-in keys 46.6 at three significant figures',
  },
  {
    page: 'content/physical-sciences/chemistry/09-gases/06-non-ideal-gas-behavior.md',
    exercise: 'fs-idp133812128#check(b)',
    kind: 'key',
    erratum: 3240,
    sourcePrint: '46.594',
    reason: 'the Check Your Learning answer prints "(b) 46.594 atm", five figures, for the same sample by the van der Waals equation (a = 1.39 L² atm/mol², b = 0.0391 L/mol); with 0.76033 mol and 418.15 K the pressure is 49.200 atm − 2.562 atm = 46.638 atm, and the data have three figures, so the fill-in keys 46.6 at three significant figures',
  },
  {
    page: 'content/physical-sciences/chemistry/09-gases/06-non-ideal-gas-behavior.md',
    exercise: 'fs-idp133812128#check(c)',
    kind: 'solution',
    erratum: 3240,
    reason: 'the Check Your Learning answer to part (c), "The van der Waals equation takes into account the volume of the gas molecules themselves as well as intermolecular attractions", is kept whole, and the model answer adds one sentence: with parts (a) and (b) keyed to the three figures their data give, both are 46.6 atm, so the "difference" the part asks about is 0.05 atm in the digits carried, and the model answer says so',
  },
  {
    page: 'content/physical-sciences/chemistry/09-gases/06-non-ideal-gas-behavior.md',
    exercise: 'fs-idm89275552(c)',
    kind: 'solution',
    erratum: 3253,
    reason: 'the source solution to part (c) says "The greater the compressibility, the more the volume matters. At low pressures … the effect of the volume of the gas molecules on Z would be a small lowering compressibility. At higher pressures, the effect of the volume of the gas molecules themselves on Z would increase compressibility"; the module\'s own text says the volume of the molecules makes a gas less compressible, so that Z increases with pressure, and it never lowers Z, so the model answer says that the volume of the molecules raises Z, by little at low pressures and by more at high pressures',
  },
  {
    page: 'content/physical-sciences/chemistry/10-liquids-and-solids/01-intermolecular-forces.md',
    exercise: 'fs-idp57460448',
    kind: 'solution',
    erratum: 3301,
    reason: 'the source solution says "H-bonding is the principle IMF holding the protein strands together"; the word that means "chief" is "principal" ("principle" is a rule or law), so the model answer prints "the principal IMF"',
  },
  {
    page: 'content/physical-sciences/chemistry/10-liquids-and-solids/01-intermolecular-forces.md',
    exercise: 'fs-idp19547744',
    kind: 'solution',
    erratum: 3302,
    reason: 'the answer says "Only rather small dipole-dipole interactions from C-H bonds are available to hold n-butane in the liquid state"; n-butane is nonpolar and, as the module itself says of hydrocarbons, has only dispersion forces, so the model answer names dispersion forces',
  },
  {
    page: 'content/physical-sciences/chemistry/10-liquids-and-solids/02-properties-of-liquids.md',
    exercise: 'fs-idm183311984',
    kind: 'solution',
    erratum: 3288,
    reason: 'the answer ends "The lower the temperature, the less the intermolecular forces are overcome, and so the less viscous the liquid"; a colder liquid is more viscous, as the answer\'s own first half says of a hotter one, so the model answer prints "the more viscous the liquid"; since November 24, 2026 the model answer also opens with a sentence on the size, shape, and hydrogen bonding of molasses\' sugars, which the question asks about and the source\'s answer leaves out (erratum 3483)',
  },
  {
    page: 'content/physical-sciences/chemistry/10-liquids-and-solids/02-properties-of-liquids.md',
    exercise: 'fs-idp7578512#check',
    kind: 'key',
    erratum: 3289,
    sourcePrint: '0.36',
    reason: 'the Check Your Learning answer prints "diameter = 0.36 mm" for a rise of 8.4 cm; the example\'s own data (T = 71.99 mN/m, 1.0 g/cm³, 9.8 m/s²) give 0.3498 mm, and 0.36 is the example\'s rounded 12 cm scaled (0.25 mm × 12/8.4), so the fill-in keys 0.35',
  },
  {
    page: 'content/physical-sciences/chemistry/10-liquids-and-solids/03-phase-transitions.md',
    exercise: 'fs-idm143693744#check',
    kind: 'key',
    erratum: 3290,
    sourcePrint: '30.1',
    reason: 'the Check Your Learning answer prints 30.1 kPa for acetone at 25.0 °C, which takes 25.0 °C as 298 K; with T = t + 273.15 (329.65 K and 298.15 K) the Clausius-Clapeyron equation gives 30.31 kPa, so the fill-in keys 30.3',
  },
  {
    page: 'content/physical-sciences/chemistry/10-liquids-and-solids/03-phase-transitions.md',
    exercise: 'fs-idm69576896',
    kind: 'key',
    erratum: 3291,
    sourcePrint: '1125',
    reason: 'the answer prints 1125 kJ for 422 g of water from 23.5 °C to steam at 150 °C; this book\'s data for water (4.184 and 1.864 J/g °C, 40.656 kJ/mol, 18.015 g/mol) give 1126.8 kJ and the section example\'s own values give 1126.6 to 1126.9, so the fill-in keys 1127; 1125 needs an enthalpy of vaporization printed nowhere in the book',
  },
  {
    page: 'content/physical-sciences/chemistry/10-liquids-and-solids/04-phase-diagrams.md',
    exercise: 'fs-idm135170880',
    kind: 'solution',
    erratum: 3292,
    reason: 'part (d) asks the reader to circle each triple point; the answer image circles only the graphite-liquid-gas point, and the diagram has a second triple point where the diamond, graphite, and liquid regions meet, so the model answer names it in words after the source\'s image',
  },
  {
    page: 'content/physical-sciences/chemistry/10-liquids-and-solids/04-phase-diagrams.md',
    exercise: 'fs-idm163161056',
    kind: 'solution',
    erratum: 3293,
    reason: 'the answer says water at 40 °C becomes a liquid "at pressures higher than about 75 torr"; Appendix E gives the vapor pressure of water at 40 °C as 55.3 torr, so the model answer prints "about 55 torr"',
  },
  {
    page: 'content/physical-sciences/chemistry/10-liquids-and-solids/04-phase-diagrams.md',
    exercise: 'fs-idm211145632#check',
    kind: 'solution',
    erratum: 3294,
    reason: 'the Check Your Learning answer prints "s ⟶ g at −58 °C" at 0.3 kPa and "l ⟶ g at 78 °C" at 50 kPa; ice has a vapor pressure of about 0.26 kPa at −10 °C (the module prints 0.20, erratum 3303) and the triple point is 0.6 kPa at 0.01 °C, so ice at 0.3 kPa sublimes between −10 °C and 0 °C, and Appendix E\'s vapor pressures put the boiling point at 50 kPa near 81 °C; the model answer prints those',
  },
  {
    page: 'content/physical-sciences/chemistry/10-liquids-and-solids/04-phase-diagrams.md',
    exercise: 'fs-idm81431296#check',
    kind: 'solution',
    erratum: 3295,
    reason: 'the Check Your Learning answer prints "l ⟶ g at −10 °C" at 1500 kPa and "s ⟶ g at −60 °C" at 50 kPa; the carbon dioxide phase diagram the question reads, as drawn, gives about −35 °C and about −84 °C, so the model answer prints the figure\'s readings',
  },
  {
    page: 'content/physical-sciences/chemistry/10-liquids-and-solids/06-lattice-structures-in-crystalline-solids.md',
    exercise: 'fs-idp184563440',
    kind: 'key',
    erratum: 3296,
    sourcePrint: '20.2',
    reason: 'the answer prints 20.2° from a spacing of 0.4164 nm and a wavelength of 0.2879 nm, both of four figures; the sibling exercise keys four (2.874 Å), so the fill-in keys 20.22',
  },
  {
    page: 'content/physical-sciences/chemistry/10-liquids-and-solids/06-lattice-structures-in-crystalline-solids.md',
    exercise: 'fs-idp79703472#check',
    kind: 'key',
    erratum: 3297,
    sourcePrint: '144',
    reason: 'part (a) prints 144 pm for silver from an edge of 409 pm; 409 × √2 / 4 = 144.60, which rounds to 145, so the fill-in keys 145',
  },
  {
    page: 'content/physical-sciences/chemistry/10-liquids-and-solids/06-lattice-structures-in-crystalline-solids.md',
    exercise: 'fs-idp160437296#check',
    kind: 'key',
    erratum: 3298,
    sourcePrint: '1.33',
    reason: 'the Check Your Learning answer prints 1.33 Å for the potassium ion; the stem gives an edge of 6.28 Å and a chloride radius of 1.82 Å, and 6.28/2 − 1.82 = 1.32, so the fill-in keys 1.32',
  },
  {
    page: 'content/physical-sciences/chemistry/10-liquids-and-solids/06-lattice-structures-in-crystalline-solids.md',
    exercise: 'fs-idm39353008#check',
    kind: 'key',
    erratum: 3304,
    sourcePrint: '2.23',
    reason: 'the Check Your Learning answer prints 2.23 g/cm³ for the density nickel would have in a simple cubic cell; its data (an edge of 0.3524 nm, 58.693 g/mol, 6.022 × 10²³) carry four figures and its own printed 9.746 × 10⁻²³ g over 4.376 × 10⁻²³ cm³ is 2.227, so the fill-in keys 2.227 and the model answer prints it; the density of 8.90 g/cm³ in the stem is the value compared against, not a datum of the calculation',
  },
  {
    page: 'content/physical-sciences/chemistry/10-liquids-and-solids/06-lattice-structures-in-crystalline-solids.md',
    exercise: 'fs-idm39353008#check',
    kind: 'solution',
    erratum: 3304,
    reason: 'the model answer prints 2.227 g/cm³ where the source prints 2.23, the same correction as the fill-in above it',
  },
  {
    page: 'content/physical-sciences/chemistry/10-liquids-and-solids/06-lattice-structures-in-crystalline-solids.md',
    exercise: 'fs-idp122808832',
    kind: 'solution',
    erratum: 3300,
    reason: 'the answer prints "can be occupied be a cation" and "the formula for thallium is TlI"; the model answer prints "by a cation" and "the formula for thallium iodide is TlI"',
  },
  // The fix pass of November 24, 2026 (errata 3402–3497, and amendments of
  // 3069, 3159, and 3174).
  {
    page: 'content/physical-sciences/chemistry/01-essential-ideas/02-phases-and-classification-of-matter.md',
    exercise: 'fs-idm11351120',
    kind: 'solution',
    erratum: 3404,
    reason: 'the sample answer lists "salt, sodium chloride" as two of Gatorade\'s ingredients; table salt is sodium chloride, and the drink\'s label has sodium citrate in that place, so the model answer prints "sodium citrate"',
  },
  {
    page: 'content/physical-sciences/chemistry/02-atoms-molecules-and-ions/01-early-ideas-in-atomic-theory.md',
    exercise: 'fs-idp28025040#check',
    kind: 'solution',
    erratum: 3412,
    reason: 'the Check Your Learning answer divides the two mass ratios after rounding them, 4.77 ÷ 5.96 = 0.800; carried, 4.774 ÷ 5.961 = 0.801, so the model answer prints the ratios with their digits carried and 0.801 ≈ 4/5',
  },
  {
    page: 'content/physical-sciences/chemistry/02-atoms-molecules-and-ions/02-evolution-of-atomic-theory.md',
    exercise: 'fs-idm61727056(d)',
    kind: 'solution',
    erratum: 3416,
    reason: 'the answer to part (d) says only that the paths match the predictions, though the part asks for a generalization; the model answer adds it from the source\'s own answers to (b) and (c): the more protons, the more and the larger the deflections, and at higher energy the smaller',
  },
  {
    page: 'content/physical-sciences/chemistry/04-stoichiometry-of-chemical-reactions/04-reaction-yields.md',
    exercise: 'fs-idm19471568',
    kind: 'solution',
    erratum: 3437,
    reason: 'the question asks whether to agree to buy a trillion gold atoms for $5 and why; the source answer gives only the reason, so the model answer opens with "No." and the mass of the atoms the reason rests on, "only about 0.33 nanogram (3.3 × 10⁻¹⁰ g)"',
  },
  {
    page: 'content/physical-sciences/chemistry/05-thermochemistry/01-energy-basics.md',
    exercise: 'fs-idp23764656',
    kind: 'solution',
    erratum: 3439,
    reason: 'the answer lists the assumptions but never says which way they move the result, which the question asks; the model answer adds "The last two assumptions both make the estimate low, a negative error" and why (its energy is erratum 3049\'s 7.5 kWh)',
  },
  {
    page: 'content/physical-sciences/chemistry/05-thermochemistry/03-enthalpy.md',
    exercise: 'fs-idp107963312#check',
    kind: 'key',
    erratum: 3069,
    sourcePrint: '−338',
    reason: 'the Check Your Learning answer prints "ΔH = −338 kJ" for iron and chlorine forming FeCl₂; chlorine is the limiting reactant (0.025388 mol against the iron\'s 0.025428), and 8.60 kJ ÷ 0.025388 mol gives −339 kJ/mol, where −338 divides by the moles of the reactant in excess: a correction, not a register row, so the fill-in keys −339',
  },
  {
    page: 'content/physical-sciences/chemistry/05-thermochemistry/03-enthalpy.md',
    exercise: 'fs-idp181957264',
    kind: 'solution',
    erratum: 3443,
    reason: 'the question asks for the choice of rocket fuel on the basis of the heat released by 1.00 g of each substance; the answer names B₂H₆ without those heats, so the model answer adds them from Appendix G: B₂H₆ "releases about 73.6 kJ per gram", CH₄ 50.0, N₂H₄ 16.7',
  },
  {
    page: 'content/physical-sciences/chemistry/07-chemical-bonding-and-molecular-geometry/03-lewis-symbols-and-structures.md',
    exercise: 'fs-idm49800144',
    kind: 'solution',
    erratum: 3159,
    reason: 'the stem asks for the Lewis symbols of the ions and of the atoms they come from; each source answer draws the ions only, so each model answer adds a sentence on the two atoms\' Lewis symbols',
  },
  {
    page: 'content/physical-sciences/chemistry/07-chemical-bonding-and-molecular-geometry/06-molecular-structure-and-polarity.md',
    exercise: 'fs-idp54012352#check',
    kind: 'solution',
    erratum: 3459,
    reason: 'the Check Your Learning asks for the electron-group geometry, molecular structure, and bond angles, and the sample answer gives no bond angle; the model answer adds "The angles between its neighboring bonds are about 90°."',
  },
  {
    page: 'content/physical-sciences/chemistry/07-chemical-bonding-and-molecular-geometry/06-molecular-structure-and-polarity.md',
    exercise: 'fs-idp87226080',
    kind: 'solution',
    erratum: 3174,
    reason: 'the answer says "All of these molecules and ions contain polar bonds", where the module\'s table of electronegativities gives P and H the same value (2.1), so P–H is not polar by the book\'s data; the model answer is corrected to agree with the table',
  },
  {
    page: 'content/physical-sciences/chemistry/07-chemical-bonding-and-molecular-geometry/06-molecular-structure-and-polarity.md',
    exercise: 'fs-idp56829344(c)',
    kind: 'solution',
    erratum: 3460,
    reason: 'the answer to the ozone and ammonia simulation exercise answers only its last part; the model answer adds sentences on ozone\'s bond and molecular dipoles and on the direction of ammonia\'s bond dipoles before the source\'s sentence, kept whole',
  },
  {
    page: 'content/physical-sciences/chemistry/08-advanced-theories-of-covalent-bonding/04-molecular-orbital-theory.md',
    exercise: 'fs-idm133690944',
    kind: 'solution',
    erratum: 3467,
    reason: 'the exercise asks why N₂²⁺ is diamagnetic and O₂⁴⁺ paramagnetic; the answer gives the filling order only, so the model answer adds that all eight valence electrons of N₂²⁺ are paired and that the last two of O₂⁴⁺ go unpaired into the two π orbitals',
  },
  {
    page: 'content/physical-sciences/chemistry/09-gases/03-stoichiometry-of-gaseous-substances-mixtures-and-reactions.md',
    exercise: 'fs-idp39473616(b)',
    kind: 'key',
    erratum: 3475,
    sourcePrint: '3.72 × 10³',
    reason: 'the exercise prints CCl₂F₂ + 4H₂ ⟶ CH₂F₂ + 2HCl, which has eight hydrogen atoms on the left and four on the right, and keys 3.72 × 10³ L of hydrogen from it; balanced with 2H₂, 1.000 × 10⁶ g of CCl₂F₂ needs 1.86 × 10³ L at 35 °C and 225 atm, so the page prints the balanced equation and the fill-in keys 1.86 × 10³',
  },
  {
    page: 'content/physical-sciences/chemistry/09-gases/06-non-ideal-gas-behavior.md',
    exercise: 'fs-idm89275552(d)',
    kind: 'solution',
    erratum: 3479,
    reason: 'part (d) asks first what intermolecular attractions do to Z, and the answer never says; the model answer begins "Intermolecular attractions lower Z: they pull the molecules a little closer together, which makes the gas more compressible than an ideal gas."',
  },
  {
    page: 'content/physical-sciences/chemistry/09-gases/06-non-ideal-gas-behavior.md',
    exercise: 'fs-idm89275552(b)',
    kind: 'solution',
    erratum: 3401,
    reason: 'part (b)\'s answer says the ideal gas approximation breaks down "at a high pressure and temperature", where the section (and the same solution\'s part (e), "Low temperatures") puts the breakdown at high pressure and LOW temperature; the model answer reads "at a high pressure and low temperature" — one word added, which the gate reads as an insertion since December 10, 2026; its closing words now read "and the actual pressure is significantly different from"',
  },
  {
    page: 'content/physical-sciences/chemistry/09-gases/04-effusion-and-diffusion-of-gases.md',
    exercise: 'fs-idp44111184',
    kind: 'solution',
    erratum: 3477,
    reason: 'the Graham\'s-law derivation says gases at one temperature "will have the same kinetic energy", where it is the AVERAGE kinetic energy that is equal, and stops at the ratio of speeds; the model answer reads "the same average kinetic energy" and closes with the rates of effusion (Section 9.5), the relation given in words too — the added word is read as an insertion since December 10, 2026',
  },
  {
    page: 'content/physical-sciences/chemistry/03-composition-of-substances-and-solutions/01-formula-mass-and-the-mole-concept.md',
    exercise: 'fs-idp17737968',
    kind: 'solution',
    erratum: 3424,
    reason: 'the answer divides "the mass of compound by the molar mass of the compound expressed in grams"; a molar mass is expressed in grams per mole, as the module says, and the mass divided is the mass in grams — the model answer reads "divide the mass of compound in grams by the molar mass of the compound expressed in grams per mole", the added words read as insertions since December 10, 2026',
  },
  {
    page: 'content/physical-sciences/chemistry/11-solutions-and-colloids/04-colligative-properties.md',
    exercise: 'fs-idp40718720(b)',
    kind: 'key',
    erratum: 3501,
    sourcePrint: '100.5',
    reason: 'the source answer prints "100.5 °C" for 115.0 g of sucrose in 350.0 g of water; water\'s normal freezing and boiling points are taken as exactly 0 °C and 100 °C (Derek, November 25, 2026: the module\'s seven water keys split, three at tenths and four exact, and one rule covers them), so the boiling point keeps the decimal places of its elevation, 0.512 °C/m × 0.95990 m = 0.491 °C, and the fill-in keys 100.491',
  },
  {
    page: 'content/physical-sciences/chemistry/11-solutions-and-colloids/04-colligative-properties.md',
    exercise: 'fs-idp140267616(b)',
    kind: 'key',
    erratum: 3502,
    sourcePrint: '−1.8',
    reason: 'the source answer prints "−1.8 °C" for 115.0 g of sucrose in 350.0 g of water; water\'s normal freezing and boiling points are taken as exactly 0 °C and 100 °C (Derek, November 25, 2026: the module\'s seven water keys split, three at tenths and four exact, and one rule covers them), so the freezing point keeps the decimal places of its depression, 1.86 °C/m × 0.95990 m = 1.79 °C, and the fill-in keys −1.79',
  },
  {
    page: 'content/physical-sciences/chemistry/11-solutions-and-colloids/04-colligative-properties.md',
    exercise: 'fs-idp5504000#check',
    kind: 'key',
    erratum: 3503,
    sourcePrint: '109.2',
    reason: 'the Check Your Learning answer prints "109.2 °C" for the antifreeze of the module\'s first example (17.88 m ethylene glycol); water\'s normal freezing and boiling points are taken as exactly 0 °C and 100 °C (Derek, November 25, 2026: the module\'s seven water keys split, three at tenths and four exact, and one rule covers them), so the boiling point keeps the decimal places of its elevation, 0.512 °C/m × 17.884 m = 9.16 °C, and the fill-in keys 109.16',
  },
  {
    page: 'content/physical-sciences/chemistry/11-solutions-and-colloids/04-colligative-properties.md',
    exercise: 'fs-idm61658912(c)',
    kind: 'key',
    key: '0.19',
    erratum: 3504,
    sourcePrint: '0.192',
    reason: 'the source answer prints "X Cl2 = 0.192" for 25 g of Cl₂ in 125 g of dichloromethane; 25 g has two figures and 0.3526 mol ÷ 1.8245 mol = 0.1933, which no table of masses rounds to 0.192, so the Cl₂ fill-in keys 0.19 at two significant figures; the CH₂Cl₂ fill-in keys the table\'s 0.807 beside the source\'s 0.808, a register row',
  },
  {
    page: 'content/physical-sciences/chemistry/11-solutions-and-colloids/04-colligative-properties.md',
    exercise: 'fs-idp14106448#check',
    kind: 'key',
    erratum: 3563,
    sourcePrint: '−9.3',
    reason: 'the Check Your Learning answer prints "−9.3 °C" for a 1.85 m solution in nitrobenzene, worked with the K_f = 8.1 °C/m the module\'s table prints; reference tables give 6.85 to 7.00 (Kaye and Laby 6.90), so the page\'s table prints 6.90 and the fill-in keys 5.67 °C − 6.90 × 1.85 °C = −7.1 °C at two significant figures (erratum 3505, the source\'s extra figure, is the same answer\'s other defect)',
  },
  {
    page: 'content/physical-sciences/chemistry/11-solutions-and-colloids/04-colligative-properties.md',
    exercise: 'fs-idm4591712',
    kind: 'solution',
    erratum: 3506,
    reason: 'the source answer computes the depression with "5.14 °C/m" for benzene\'s K_f where the module\'s own table prints 5.12 °C/m; the model answer prints 5.12 (the result, 5.1 °C, is the same)',
  },
  {
    page: 'content/physical-sciences/chemistry/11-solutions-and-colloids/04-colligative-properties.md',
    exercise: 'fs-idp13479328',
    kind: 'solution',
    erratum: 3518,
    reason: 'the source answer divides by a molar mass of HgCl2 of "271.496 g"; the model answer divides by 271.49, the molar mass from this book\'s periodic table, with an item Source note (the result, 1.27 °C, is the same)',
  },
  {
    page: 'content/physical-sciences/chemistry/12-kinetics/01-chemical-reaction-rates.md',
    exercise: 'fs-idm82430624',
    kind: 'key',
    erratum: 3548,
    sourcePrint: 'CIF₃',
    reason: 'the source solution prints the product\'s rate expression as "Δ[CIF₃]" for chlorine trifluoride, with a capital I where the lowercase l of Cl belongs: CIF₃ would be carbon, iodine, and fluorine, and the stem\'s own reaction and its "formation of ClF₃" print ClF₃, so the multiple choice keys the chain with Δ[ClF₃], every other term as printed',
  },
  {
    page: 'content/physical-sciences/chemistry/12-kinetics/01-chemical-reaction-rates.md',
    exercise: 'fs-idm57147216(a)',
    kind: 'key',
    erratum: 3553,
    sourcePrint: '0.0375',
    reason: 'the source answer prints "0.0375 mol L⁻¹ s⁻¹" for the average rate between 0.0 s and 10.0 s; the table gives [A] as 1.00 M at 0.0 s and 0.625 M at 10.0 s, so the change is good to the hundredths place (0.38 M, two figures) and the rate is 0.038 mol/L/s, as the module\'s own table of hydrogen peroxide data holds 0.125 − 0.0625 to −0.062 and its rate to 0.010; the second interval (0.625 − 0.360) keeps three figures and stands at 0.0265',
  },
  {
    page: 'content/physical-sciences/chemistry/12-kinetics/01-chemical-reaction-rates.md',
    exercise: 'fs-idm57147216(c)',
    kind: 'key',
    erratum: 3554,
    sourcePrint: '0.0188',
    reason: 'the source answer prints "0.0188 mol L⁻¹ s⁻¹" for the average rate of formation of B between 0.00 s and 10.0 s, half of its 0.0375; the concentration change 1.00 − 0.625 is good to the hundredths place, two figures, so half of the unrounded 0.0375 is 0.019 mol/L/s',
  },
  {
    page: 'content/physical-sciences/chemistry/12-kinetics/02-factors-affecting-reaction-rates.md',
    exercise: 'fs-idm49710224',
    kind: 'solution',
    erratum: 3550,
    reason: 'the source answer to part (b) ends "a slight excess of A" beside "a roughly equal amount of BC, AB, and C"; the stem starts 15 molecules of A and 10 of BC, and each reaction A + BC ⟶ AB + C uses one of each, so A stays five above BC throughout and is about twice each of the others when they are equal; the model answer prints "an excess of A"',
  },
  {
    page: 'content/physical-sciences/chemistry/12-kinetics/03-rate-laws.md',
    exercise: 'fs-idm285627376#check',
    kind: 'key',
    erratum: 3564,
    sourcePrint: '5.75 × 10⁴',
    reason: 'the source answer prints k = 5.75 × 10⁴ mol⁻² L² s⁻¹; its data (0.0040 and 0.0020 M, two figures each) give the rate constant to two figures, 5.8 × 10⁴, and the fill-in keys that with the standing figures note',
  },
  {
    page: 'content/physical-sciences/chemistry/12-kinetics/03-rate-laws.md',
    exercise: 'fs-idm285627376#check',
    kind: 'solution',
    erratum: 3564,
    reason: 'the self-check\'s model answer is the source\'s derivation whole, its result printed as the data\'s two figures, k = 5.8 × 10⁴ mol⁻² L² s⁻¹, for the source\'s 5.75 × 10⁴',
  },
  {
    page: 'content/physical-sciences/chemistry/12-kinetics/04-integrated-rate-laws.md',
    exercise: 'fs-idm148528000#check',
    kind: 'key',
    erratum: 3565,
    sourcePrint: '16.7',
    reason: 'the source answer prints 16.7 days for 90% of iodine-131 to decay; the stem\'s data (90%, 0.138 d⁻¹) give two figures through the logarithm, and the fill-in keys 17 with the standing figures note',
  },
  {
    page: 'content/physical-sciences/chemistry/12-kinetics/04-integrated-rate-laws.md',
    exercise: 'fs-idp55838576',
    kind: 'key',
    erratum: 3566,
    sourcePrint: '1.0 × 10⁷',
    reason: 'the source answer prints k = 1.0 × 10⁷ L mol⁻¹ min⁻¹; the enzyme\'s molecular weight is printed "3 × 10⁴ g/mol", one figure, so the constant is good to one figure, 1 × 10⁷, which the fill-in keys with the standing figures note',
  },
  {
    page: 'content/physical-sciences/chemistry/12-kinetics/04-integrated-rate-laws.md',
    exercise: 'fs-idp89138768',
    kind: 'key',
    erratum: 3567,
    sourcePrint: '252',
    reason: 'the source answer prints 252 days for 1/64 of the dose to remain; six half-lives of the stem\'s 42 days (two figures) is 250 days to two figures, which the fill-in keys with the standing figures note',
  },
  {
    page: 'content/physical-sciences/chemistry/12-kinetics/06-reaction-mechanisms.md',
    exercise: 'fs-idm20987200(c)',
    kind: 'key',
    itemType: 'multiplechoice',
    erratum: 3600,
    reason: 'the source answer prints k = 5.0 × 10³ mol² L⁻² min⁻¹; the law it gives, rate = k[NO]²[H₂], is third order, and k = rate/([NO]²[H₂]) has the unit (mol L⁻¹ min⁻¹)/(mol³ L⁻³) = L² mol⁻² min⁻¹, the inverse of the print, so the unit multiple choice keys L²/mol²/min; the k fill-in keeps the source\'s 5.0 × 10³',
  },
  {
    page: 'content/physical-sciences/chemistry/12-kinetics/06-reaction-mechanisms.md',
    exercise: 'fs-idm20987200(e)',
    kind: 'solution',
    erratum: 3608,
    reason: 'the source answer says "Step II is the rate-determining step. If step I gives N₂O₂ …" under a stem that numbers its steps 1, 2, and 3 and beside its own "steps 1 and 2"; the model answer prints "Step 2" and "step 1"',
  },
  {
    page: 'content/physical-sciences/chemistry/12-kinetics/05-collision-theory.md',
    exercise: 'fs-idm128511072',
    kind: 'key',
    erratum: 3601,
    sourcePrint: '3.9 × 10¹⁵',
    reason: 'the source answer prints A = 3.9 × 10¹⁵ s⁻¹; k = 6.1 × 10⁻⁸ s⁻¹ at 598.15 K with Eₐ = 261 kJ/mol gives Eₐ/RT = 52.480 and A = 3.78 × 10¹⁵ s⁻¹, 3.8 × 10¹⁵ at the data\'s two figures (the print follows from rounding Eₐ/RT to 52.5 before the exponential)',
  },
  {
    page: 'content/physical-sciences/chemistry/12-kinetics/05-collision-theory.md',
    exercise: 'fs-idm131383728',
    kind: 'key',
    erratum: 3602,
    sourcePrint: '43.0',
    reason: 'the source answer prints 43.0 kJ/mol; the two temperatures enter only through their difference, 37 °C − 30 °C = 7 °C, one figure, so the activation energy (43.03 kJ/mol unrounded) is good to one figure, 40 kJ/mol, which the fill-in keys with the standing figures note (Derek, November 29, 2026)',
  },
  {
    page: 'content/physical-sciences/chemistry/12-kinetics/05-collision-theory.md',
    exercise: 'fs-idm58458096',
    kind: 'key',
    erratum: 3603,
    sourcePrint: '177',
    reason: 'the source answer prints 177 kJ/mol; least squares over the stem\'s four points and each of the six pairs of points give 179.92 to 180.03 kJ/mol, and no route through the stem\'s data gives 177, so the fill-in keys 180',
  },
  {
    page: 'content/physical-sciences/chemistry/12-kinetics/05-collision-theory.md',
    exercise: 'fs-idm167771040(a)',
    kind: 'key',
    key: '110',
    erratum: 3604,
    sourcePrint: '108',
    reason: 'the source answer prints Eₐ = 108 kJ and A = 2.0 × 10⁸ s⁻¹; the stem\'s rate constants have two figures and 37 °C − 27 °C is 10 °C, so Eₐ (108.22 kJ/mol unrounded) is keyed 110 with the standing figures note, and the frequency factor those data give is 1.43 × 10⁸ s⁻¹, keyed 1.4 × 10⁸ (erratum 3605: the print follows from no route and, with the printed Eₐ, contradicts the answer\'s own k at 47 °C, which stands)',
  },
  {
    page: 'content/physical-sciences/chemistry/12-kinetics/05-collision-theory.md',
    exercise: 'fs-idm167771040(a)',
    kind: 'key',
    key: '1.4\\times10^{8}',
    erratum: 3604,
    sourcePrint: '2.0 × 10⁸',
    reason: 'the source answer prints Eₐ = 108 kJ and A = 2.0 × 10⁸ s⁻¹; the stem\'s rate constants have two figures and 37 °C − 27 °C is 10 °C, so Eₐ (108.22 kJ/mol unrounded) is keyed 110 with the standing figures note, and the frequency factor those data give is 1.43 × 10⁸ s⁻¹, keyed 1.4 × 10⁸ (erratum 3605: the print follows from no route and, with the printed Eₐ, contradicts the answer\'s own k at 47 °C, which stands)',
  },
  {
    page: 'content/physical-sciences/chemistry/12-kinetics/05-collision-theory.md',
    exercise: 'fs-idm167771040(b)',
    kind: 'key',
    erratum: 3606,
    sourcePrint: '1.81 × 10⁸',
    reason: 'the source answer prints 1.81 × 10⁸ h beside 7.6 × 10⁶ day; the stem\'s rate constant, 2.1 × 10⁻¹¹ s⁻¹, has two figures, so the time is 1.8 × 10⁸ h, which the fill-in keys with the standing figures note',
  },
  {
    page: 'content/physical-sciences/chemistry/13-fundamental-equilibrium-concepts/02-equilibrium-constants.md',
    exercise: 'fs-idp103369136',
    kind: 'key',
    erratum: 3621,
    sourcePrint: '0.042',
    reason: 'the source answer prints K_P = 0.042; Appendix E gives water\'s vapor pressure at 30 °C as 31.8 torr, three figures, and 760 torr per atmosphere is exact, so K_P is 0.0418, which the fill-in keys with the standing figures note (the source\'s own K_P at 50 °C in the exercise before, 0.122, carries the same appendix\'s 92.5 torr to three figures)',
  },
  {
    page: 'content/physical-sciences/chemistry/12-kinetics/07-catalysis.md',
    exercise: 'fs-idm121944048',
    kind: 'solution',
    erratum: 3626,
    reason: 'the source answer says a catalyst provides "a path with a lower reaction energy"; the module\'s own text and Summary say it provides a lower activation energy, and its first figure draws the catalyzed and uncatalyzed curves between the same reactant and product energies, so the model answer prints "a lower activation energy"',
  },
  {
    page: 'content/physical-sciences/chemistry/13-fundamental-equilibrium-concepts/04-equilibrium-calculations.md',
    exercise: 'fs-idp88215808#check2',
    kind: 'key',
    key: '0.07',
    erratum: 3652,
    sourcePrint: '0.06',
    reason: 'the source answer prints [H2] = 0.06 M, [I2] = 1.06 M, [HI] = 1.88 M, which follow from x rounded to 0.94 before it is subtracted and return K = 55.6 for the stem\'s 50.5; x carried (0.93498) gives 0.0650, 1.0650 and 1.8700, so the fill-ins key 0.07, 1.07 and 1.87, each with a Source note',
  },
  {
    page: 'content/physical-sciences/chemistry/13-fundamental-equilibrium-concepts/04-equilibrium-calculations.md',
    exercise: 'fs-idp88215808#check2',
    kind: 'key',
    key: '1.07',
    erratum: 3652,
    sourcePrint: '1.06',
    reason: 'the source answer prints [H2] = 0.06 M, [I2] = 1.06 M, [HI] = 1.88 M, which follow from x rounded to 0.94 before it is subtracted and return K = 55.6 for the stem\'s 50.5; x carried (0.93498) gives 0.0650, 1.0650 and 1.8700, so the fill-ins key 0.07, 1.07 and 1.87, each with a Source note',
  },
  {
    page: 'content/physical-sciences/chemistry/13-fundamental-equilibrium-concepts/04-equilibrium-calculations.md',
    exercise: 'fs-idp88215808#check2',
    kind: 'key',
    key: '1.87',
    erratum: 3652,
    sourcePrint: '1.88',
    reason: 'the source answer prints [H2] = 0.06 M, [I2] = 1.06 M, [HI] = 1.88 M, which follow from x rounded to 0.94 before it is subtracted and return K = 55.6 for the stem\'s 50.5; x carried (0.93498) gives 0.0650, 1.0650 and 1.8700, so the fill-ins key 0.07, 1.07 and 1.87, each with a Source note',
  },
  {
    page: 'content/physical-sciences/chemistry/13-fundamental-equilibrium-concepts/04-equilibrium-calculations.md',
    exercise: 'fs-idm19235840',
    kind: 'solution',
    erratum: 3653,
    reason: 'the source answer to part (b) confirms the assumption "by comparing the initial concentration of the H2S to its concentration at equilibrium (0.824 atm versus 0.810 atm)"; the quantities are pressures, as the stem asks and the units say, so the model answer prints "pressure"',
  },
  {
    page: 'content/physical-sciences/chemistry/13-fundamental-equilibrium-concepts/04-equilibrium-calculations.md',
    exercise: 'fs-idp291800000',
    kind: 'solution',
    erratum: 3658,
    reason: 'the source answer to part (b) gives the amount of CO2 and the origin of the water but neither compares it with part (a) nor says whether it is reasonable, as the question asks; the model answer adds the comparison and says the second mixture does not follow from the first (CO + CO2 is 0.53 mol before and 0.90 mol after, with only H2 and water added or removed)',
  },
  {
    page: 'content/physical-sciences/chemistry/14-acid-base-equilibria/01-bronsted-lowry-acids-and-bases.md',
    exercise: 'fs-idp125665056(a)',
    kind: 'key',
    erratum: 3672,
    sourcePrint: 'NH₃ + H₃O⁺ ⟶ NH₄OH + H₂O',
    reason: 'the source answer\'s first equation for NH3, "NH3 + H3O+ ⟶ NH4OH + H2O", balances neither in atoms (H 6, O 1 on the left; H 7, O 2 on the right) nor in charge (1+ against 0); the text-in keys NH3 + H3O+ ⟶ NH4+ + H2O, the proton transfer the exercise illustrates, with a Source note',
  },
  {
    page: 'content/physical-sciences/chemistry/14-acid-base-equilibria/01-bronsted-lowry-acids-and-bases.md',
    exercise: 'fs-idm62869120',
    kind: 'solution',
    erratum: 3678,
    reason: 'the source answer writes water as H2O(aq) in both of its example equations; the module writes liquid water H2O(l) everywhere else (its Check Your Learning, exercise 5(a), the body), so the model answer prints H2O(l)',
  },
  {
    page: 'content/physical-sciences/chemistry/14-acid-base-equilibria/02-ph-and-poh.md',
    exercise: 'fs-idp63054032',
    kind: 'solution',
    erratum: 3674,
    reason: 'the source answer takes the square root of "2.910 × 10−14", where the stem gives Kw = 2.9 × 10−14 at 40 °C; the model answer prints (2.9 × 10−14)^(1/2), the stem\'s datum, and keeps the result 1.7 × 10−7',
  },
  {
    page: 'content/physical-sciences/chemistry/14-acid-base-equilibria/02-ph-and-poh.md',
    exercise: 'fs-idp62460480',
    kind: 'key',
    erratum: 3675,
    sourcePrint: '6.5156',
    reason: 'the source answer prints pH = pOH = 6.5156, the logarithm of its own rounded 3.051 × 10−7; the stem\'s Kw = 9.311 × 10−14 gives [H3O+] = 3.05139 × 10−7 and pH = 6.51550, so the two fill-ins key 6.5155 at decimal-places:4 last-digit:0 with the source\'s 6.5156 in accept (still graded right), with one Source note',
  },
  {
    page: 'content/physical-sciences/chemistry/14-acid-base-equilibria/02-ph-and-poh.md',
    exercise: 'fs-idm78388032(a)',
    kind: 'key',
    erratum: 3688,
    sourcePrint: '10.413',
    reason: 'the source answer prints pOH = 10.413 for 0.000259 M HClO4, as if the 14.00 of pH + pOH = 14.00 were exact; pKw = 14.00 has two decimal places (Kw = 1.0 × 10−14, two figures), and the module\'s own worked example rounds 14.00 − 1.903 to 12.10, so 14.00 − 3.587 is 10.41, which the fill-in keys at decimal-places:2 last-digit:1 with the plural figures note it shares with part (d)',
  },
  {
    page: 'content/physical-sciences/chemistry/14-acid-base-equilibria/02-ph-and-poh.md',
    exercise: 'fs-idm78388032(d)',
    kind: 'key',
    erratum: 3676,
    sourcePrint: '14.4',
    reason: 'the source answer prints pH = 14.4 for 2.5 M KOH; the concentration has two figures, so the pOH, −0.40, and the pH have two decimal places, 14.00 + 0.40 = 14.40, which the fill-in keys with the standing figures note',
  },
  // Chemistry 2e 14.3–14.7 (December 1, 2026).
  {
    page: 'content/physical-sciences/chemistry/14-acid-base-equilibria/03-relative-strengths-of-acids-and-bases.md',
    exercise: 'fs-idm82380304(f)',
    kind: 'key',
    erratum: 3689,
    sourcePrint: '6.3 × 10⁻¹³',
    reason: 'the source answer prints K_b = 6.3 × 10−13 for HSO3− as a base; 1.0 × 10−14 ÷ 1.6 × 10−2 is exactly 6.25 × 10−13, a tie, which Section 1.5\'s round-half-to-even writes 6.2 × 10−13; the fill-in keys 6.2 × 10−13 at sig-figs:2 last-digit:1 (the half-up 6.3 graded right too) with the Source note in 1.6\'s wording',
  },
  {
    page: 'content/physical-sciences/chemistry/14-acid-base-equilibria/03-relative-strengths-of-acids-and-bases.md',
    exercise: 'fs-idm75310368',
    kind: 'key',
    key: '0.050',
    erratum: 3691,
    sourcePrint: '0.049',
    reason: 'the source answer prints [C10H14N2] = 0.049 M for 0.050 M nicotine; 0.050 − 0.0002 is 0.0498, which is 0.050 at the stem\'s thousandths place (0.049 truncates), keyed 0.050 with the plural figures note',
  },
  {
    page: 'content/physical-sciences/chemistry/14-acid-base-equilibria/03-relative-strengths-of-acids-and-bases.md',
    exercise: 'fs-idm75310368',
    kind: 'key',
    key: '2\\times10^{-4}',
    erratum: 3691,
    sourcePrint: '1.9 × 10⁻⁴',
    reason: 'the source answer prints [C10H14N2H+] = [OH−] = 1.9 × 10−4 M; Kb1 = 7 × 10−7 has one figure, so x has one: 2 × 10−4, keyed at sig-figs:1 with the plural figures note',
  },
  {
    page: 'content/physical-sciences/chemistry/14-acid-base-equilibria/03-relative-strengths-of-acids-and-bases.md',
    exercise: 'fs-idm75310368',
    kind: 'key',
    key: '5\\times10^{-11}',
    erratum: 3691,
    sourcePrint: '5.3 × 10⁻¹¹',
    reason: 'the source answer prints [H3O+] = 5.3 × 10−11 M; from Kw over the one-figure [OH−] it has one figure, 5 × 10−11, keyed at sig-figs:1 with the plural figures note',
  },
  {
    page: 'content/physical-sciences/chemistry/14-acid-base-equilibria/03-relative-strengths-of-acids-and-bases.md',
    exercise: 'fs-idm93044768',
    kind: 'key',
    erratum: 3692,
    sourcePrint: '1.77 × 10⁻⁵',
    reason: 'the source answer prints Kb = 1.77 × 10−5 from pH 11.612 of 0.950 M NH3; the pOH worked through 14.00 has at most two decimal places, so [OH−] and Kb have two figures, 1.8 × 10−5 — the value the module\'s own Check Your Learning on the same data prints — keyed with the standing figures note',
  },
  {
    page: 'content/physical-sciences/chemistry/14-acid-base-equilibria/03-relative-strengths-of-acids-and-bases.md',
    exercise: 'fs-idp3008704(a)',
    kind: 'key',
    key: '0.0092',
    erratum: 3703,
    reason: 'the source answer labels the hypochlorous acid concentration "[HClO−] = 0.0092 M", a typo for [HClO]; the fill-in asks [HClO] and keys 0.0092, the source\'s value under its correct label',
  },
  {
    page: 'content/physical-sciences/chemistry/14-acid-base-equilibria/05-polyprotic-acids.md',
    exercise: 'fs-idp1592608#check',
    kind: 'key',
    key: '9\\times10^{-5}',
    erratum: 3693,
    sourcePrint: '0.000094',
    reason: 'the source answer prints [H3O+] = [HS−] = 0.000094 M; the only concentration datum, "approximately 0.1 M", has one figure, so x has one: 9 × 10−5, keyed at sig-figs:1 with the plural figures note',
  },
  {
    page: 'content/physical-sciences/chemistry/14-acid-base-equilibria/05-polyprotic-acids.md',
    exercise: 'fs-idp1592608#check',
    kind: 'key',
    key: '1.0\\times10^{-19}',
    erratum: 3693,
    sourcePrint: '1 × 10⁻¹⁹',
    reason: 'the source answer prints [S2−] = 1 × 10−19 M; [S2−] equals Ka2 exactly (the ratio [HS−]/[H3O+] is 1), and the stem prints Ka2 = 1.0 × 10−19, so the key keeps its two figures, 1.0 × 10−19, with the plural figures note',
  },
  {
    page: 'content/physical-sciences/chemistry/14-acid-base-equilibria/05-polyprotic-acids.md',
    exercise: 'fs-idp153083664(a)',
    kind: 'key',
    erratum: 3695,
    sourcePrint: '1.5 × 10⁻¹¹',
    reason: 'the source answer prints Ka2 = 1.5 × 10−11 for HTe−; this book\'s Appendix H (and the source\'s own) prints 1.6 × 10−11, which the fill-in keys, linked to Appendix H, with the item Source note "the answer graded for this exercise is this book’s Appendix H value; the source’s answer prints another."',
  },
  {
    page: 'content/physical-sciences/chemistry/14-acid-base-equilibria/05-polyprotic-acids.md',
    exercise: 'fs-idp153083664(c)',
    kind: 'solution',
    erratum: 3695,
    reason: 'the source solution prints [Te2−] = x = 1.5 × 10−11 M from its Ka2 of 1.5 × 10−11; with this book\'s Appendix H value the model answer prints 1.6 × 10−11 (the percent, 1.1 × 10−7%, stands)',
  },
  {
    page: 'content/physical-sciences/chemistry/14-acid-base-equilibria/06-buffers.md',
    exercise: 'fs-idm148474576(c)',
    kind: 'key',
    erratum: 3696,
    sourcePrint: '5.220',
    reason: 'the source answer prints pH = 5.220 after 3.00 mL of 0.034 M HCl is added to 0.200 L of the buffer; 5.220 is what the unmixed concentrations, 0.200 M and 0.600 M, give when they are taken as the buffer\'s own, but a buffer prepared from equal volumes holds 0.100 M acetic acid and 0.300 M acetate, 0.0200 and 0.0600 mol in 0.200 L, and those give 5.2189, keyed 5.219 at decimal-places:3 last-digit:0 (every number is in the stem; the blind solver named the source\'s reading)',
  },
  {
    page: 'content/physical-sciences/chemistry/14-acid-base-equilibria/07-acid-base-titrations.md',
    exercise: 'fs-idm49336656#check',
    kind: 'key',
    key: '1.512',
    erratum: 3697,
    sourcePrint: '1.5111',
    reason: 'the source answer prints 1.5111 at 15.0 mL; 2.00 mmol in 65.0 mL is 0.03077 M, pH 1.5119, three places from three-figure data: 1.512, with the plural figures note',
  },
  {
    page: 'content/physical-sciences/chemistry/14-acid-base-equilibria/07-acid-base-titrations.md',
    exercise: 'fs-idm49336656#check',
    kind: 'key',
    key: '7.00',
    erratum: 3697,
    sourcePrint: '7',
    reason: 'the source answer prints "7" at 25.0 mL, the equivalence point; the example above prints pH = 7.00 (pKw = 14.00), keyed 7.00 at decimal-places:2 last-digit:1 with the plural figures note',
  },
  {
    page: 'content/physical-sciences/chemistry/14-acid-base-equilibria/07-acid-base-titrations.md',
    exercise: 'fs-idm49336656#check',
    kind: 'key',
    key: '12.52',
    erratum: 3697,
    sourcePrint: '12.523',
    reason: 'the source answer prints 12.523 at 40.0 mL; a pH worked through 14.00 has at most two decimal places, 12.52, with the plural figures note',
  },
  {
    page: 'content/physical-sciences/chemistry/14-acid-base-equilibria/07-acid-base-titrations.md',
    exercise: 'fs-idm99459616#check',
    kind: 'key',
    key: '8.28',
    erratum: 3698,
    sourcePrint: '8.29',
    reason: 'the source answer prints 8.29 at the equivalence point (labelled 25.00 mL); it is worked from Kb rounded to 5.6 × 10−11, and Kb carried unrounded gives 8.284, keyed 8.28 with the Source note for a key the source\'s own arithmetic misrounds',
  },
  {
    page: 'content/physical-sciences/chemistry/14-acid-base-equilibria/07-acid-base-titrations.md',
    exercise: 'fs-idm99459616#check',
    kind: 'key',
    key: '12.10',
    erratum: 3698,
    sourcePrint: '12.097',
    reason: 'the source answer prints 12.097 at 30.0 mL; a pH worked through 14.00 has at most two decimal places, 12.10',
  },
  {
    page: 'content/physical-sciences/chemistry/14-acid-base-equilibria/07-acid-base-titrations.md',
    exercise: 'fs-idp255636208(c)',
    kind: 'key',
    erratum: 3699,
    sourcePrint: '5.60',
    reason: 'the source answer prints pH = 5.60 at 39 mL; 40 mL and 39 mL are known to the mL, so the 0.1 mmol of acid left has one figure and the pH one decimal place, 5.6, with the plural figures note',
  },
  {
    page: 'content/physical-sciences/chemistry/14-acid-base-equilibria/07-acid-base-titrations.md',
    exercise: 'fs-idp255636208(e)',
    kind: 'key',
    erratum: 3699,
    sourcePrint: '11.08',
    reason: 'the source answer prints pH = 11.08 at 41 mL, from [OH−] rounded to 1.2 × 10−3; the 0.1 mmol of excess base has one figure, so the pH has one decimal place, 11.1, with the plural figures note',
  },
  {
    page: 'content/physical-sciences/chemistry/14-acid-base-equilibria/03-relative-strengths-of-acids-and-bases.md',
    exercise: 'fs-idm117245456(e)',
    kind: 'solution',
    erratum: 3707,
    reason: 'the source answer says "Br is to the left and below S"; bromine (group 17, period 4) is to the right of and below sulfur (group 16, period 3), and the model answer says "to the right and below"',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/02-lewis-acids-and-bases.md',
    exercise: 'fs-idm87668752#check',
    kind: 'key',
    erratum: 3791,
    sourcePrint: '2.9 × 10⁻²²',
    reason: 'the Check Your Learning answer prints "2.9 × 10⁻²² M"; the formation constant it is worked from, Appendix K\'s for Ag(CN)₂⁻, has one significant figure, so the fill-in keys 3 × 10⁻²² mol/L at one figure (decision 26)',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/02-lewis-acids-and-bases.md',
    exercise: 'fs-idm47551360',
    kind: 'key',
    key: 'HF(l) + BF₃(g) ⟶ H⁺ + BF₄⁻',
    erratum: 3800,
    sourcePrint: 'BF₄',
    reason: 'the source solution prints the second equation\'s product "BF₄" with no charge, so the equation does not balance in charge; HF + BF₃ gives H⁺ and the tetrafluoroborate ion, BF₄⁻, and the text-in for that reaction keys it (decision 31)',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/02-lewis-acids-and-bases.md',
    exercise: 'fs-idm105219776(a)',
    kind: 'solution',
    erratum: 3793,
    reason: 'the source\'s answer drawing for CO₂ + OH⁻ ⟶ HCO₃⁻ shows the negatively charged oxygen atom of HCO₃⁻ with two lone pairs where it has three; the model answer keeps the image and adds one sentence naming the flaw, with a Source note after the block (the 9.2 drawing-flaw rule)',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/02-lewis-acids-and-bases.md',
    exercise: 'fs-idp26968080(c)',
    kind: 'solution',
    erratum: 3798,
    reason: 'the source\'s answer drawing for CaO + SO₃ ⟶ CaSO₄ prints the sulfate ion\'s charge as 1−; it is 2−; the model answer keeps the image and adds one sentence naming the flaw, with a Source note after the block (the 9.2 drawing-flaw rule)',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md',
    exercise: 'fs-idp13270928(d)',
    kind: 'key',
    erratum: 3758,
    sourcePrint: '7.91 × 10⁻²²',
    reason: '11(d): the source prints 7.91 × 10⁻²² from a rounded molar solubility; the data give 7.95 × 10⁻²² (decision 12)',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md',
    exercise: 'fs-idp14208112(b)',
    kind: 'key',
    key: '2.3\\times10^{-5}',
    erratum: 3759,
    sourcePrint: '2.2 × 10⁻⁵',
    reason: '15(b): the source prints [Ca²⁺] 2.2 × 10⁻⁵ M, a misround of its own 2.26 × 10⁻⁵; the key is 2.3 × 10⁻⁵ (decision 13), and [F⁻] is the stem\'s 0.00133 M at its three figures for the source\'s 0.0013',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md',
    exercise: 'fs-idp14208112(b)',
    kind: 'key',
    key: '0.00133',
    erratum: 3759,
    sourcePrint: '0.0013',
    reason: '15(b): the source prints [Ca²⁺] 2.2 × 10⁻⁵ M, a misround of its own 2.26 × 10⁻⁵; the key is 2.3 × 10⁻⁵ (decision 13), and [F⁻] is the stem\'s 0.00133 M at its three figures for the source\'s 0.0013',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md',
    exercise: 'fs-idp14208112(b)',
    kind: 'solution',
    erratum: 3760,
    reason: '15(b): the model answer prints [Ca²⁺] = 2.3 × 10⁻⁵ M for the source\'s misrounded 2.2 × 10⁻⁵, [F⁻] = 0.00133 M (the stem\'s datum at its figures) for 0.0013, and its check line from those values (decision 13) (erratum 3760: the check line, which divides the change in [Ca²⁺] by [F⁻]; the key corrections are 3759)',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md',
    exercise: 'fs-idp14208112(c)',
    kind: 'key',
    key: '0.224',
    erratum: 3761,
    sourcePrint: '0.2238',
    reason: '15(c): the source prints [SO₄²⁻] 0.2238 M (four figures from three-figure data; key 0.224) and [Ag⁺] 7.4 × 10⁻³ M, twice a rounded x; the key is 7.3 × 10⁻³ (decision 13)',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md',
    exercise: 'fs-idp14208112(c)',
    kind: 'key',
    key: '7.3\\times10^{-3}',
    erratum: 3761,
    sourcePrint: '7.4 × 10⁻³',
    reason: '15(c): the source prints [SO₄²⁻] 0.2238 M (four figures from three-figure data; key 0.224) and [Ag⁺] 7.4 × 10⁻³ M, twice a rounded x; the key is 7.3 × 10⁻³ (decision 13)',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md',
    exercise: 'fs-idp14208112(c)',
    kind: 'solution',
    erratum: 3762,
    reason: '15(c): the model answer prints [SO₄²⁻] = 0.224 M and [Ag⁺] = 7.3 × 10⁻³ M, as the keys do (decision 13) (erratum 3762: the check line\'s fraction after "× 100%"; the key corrections are 3761)',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md',
    exercise: 'fs-idp14499248(a)',
    kind: 'key',
    key: '0.031',
    erratum: 3764,
    reason: '17(a): the source labels the thallium(I) concentration "[Ti⁺]"; the fill-in asks [Tl⁺] and keys the source\'s 0.031 (decision 14)',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md',
    exercise: 'fs-idp14499248(c)',
    kind: 'key',
    key: '3\\times10^{-5}',
    erratum: 3765,
    sourcePrint: '2.9 × 10⁻⁵',
    reason: '17(c): the source prints [C₂O₄²⁻] = 2.9 × 10⁻⁵ M, two figures from the one-figure K_sp of MgC₂O₄; the fill-in keys 3 × 10⁻⁵ (decision 14; the source\'s [Mg²⁺] 0.0244 stands)',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md',
    exercise: 'fs-idp14499248(d)',
    kind: 'key',
    key: '0.051',
    erratum: 3766,
    reason: '17(d): the source labels the hydroxide concentration "[C₂)₄²⁻] = 0.051 M" (a misprint for [OH⁻], key 0.051 unchanged) and prints [Ca²⁺] 5.18 × 10⁻⁴, three figures from a two-figure K_sp; keyed 5.2 × 10⁻⁴ (decision 14 as amended) (errata 3766, the label, and 3767, the [Ca²⁺] figures)',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md',
    exercise: 'fs-idp14499248(d)',
    kind: 'key',
    key: '5.2\\times10^{-4}',
    erratum: 3766,
    sourcePrint: '5.18 × 10⁻⁴',
    reason: '17(d): the source labels the hydroxide concentration "[C₂)₄²⁻] = 0.051 M" (a misprint for [OH⁻], key 0.051 unchanged) and prints [Ca²⁺] 5.18 × 10⁻⁴, three figures from a two-figure K_sp; keyed 5.2 × 10⁻⁴ (decision 14 as amended) (errata 3766, the label, and 3767, the [Ca²⁺] figures)',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md',
    exercise: 'fs-idp14922048',
    kind: 'key',
    erratum: 3770,
    sourcePrint: '0.72',
    reason: '25: the source keys 0.72 g from Appendix J\'s K_sp for CaSO₄·2H₂O, not the stem\'s 2.4 × 10⁻⁵, which the item keeps; the stem\'s constant gives 0.34 g (decision 15)',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md',
    exercise: 'fs-idp15085264(a)',
    kind: 'key',
    erratum: 3772,
    sourcePrint: '1.3 × 10⁻⁵',
    reason: '27(a): the source prints 1.3 × 10⁻⁵ M, the value for silver chloride; AgI\'s K_sp gives 1.2 × 10⁻⁸ M for both ions (decision 16)',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md',
    exercise: 'fs-idp15085264(b)',
    kind: 'key',
    key: '2.9\\times10^{-2}',
    erratum: 3773,
    sourcePrint: '2.88 × 10⁻²',
    reason: '27(b): the source prints 2.88 × 10⁻² and 1.44 × 10⁻² M, three figures from a two-figure K_sp; keyed 2.9 × 10⁻² and 1.4 × 10⁻² (decision 16)',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md',
    exercise: 'fs-idp15085264(b)',
    kind: 'key',
    key: '1.4\\times10^{-2}',
    erratum: 3773,
    sourcePrint: '1.44 × 10⁻²',
    reason: '27(b): the source prints 2.88 × 10⁻² and 1.44 × 10⁻² M, three figures from a two-figure K_sp; keyed 2.9 × 10⁻² and 1.4 × 10⁻² (decision 16)',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md',
    exercise: 'fs-idp15085264(c)',
    kind: 'key',
    key: '4\\times10^{-5}',
    erratum: 3774,
    sourcePrint: '3.7 × 10⁻⁵',
    reason: '27(c): the source prints 3.7 × 10⁻⁵ and 7.4 × 10⁻⁵ M, two figures from a one-figure K_sp; keyed 4 × 10⁻⁵ and 7 × 10⁻⁵ (decision 16)',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md',
    exercise: 'fs-idp15085264(c)',
    kind: 'key',
    key: '7\\times10^{-5}',
    erratum: 3774,
    sourcePrint: '7.4 × 10⁻⁵',
    reason: '27(c): the source prints 3.7 × 10⁻⁵ and 7.4 × 10⁻⁵ M, two figures from a one-figure K_sp; keyed 4 × 10⁻⁵ and 7 × 10⁻⁵ (decision 16)',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md',
    exercise: 'fs-idp1351072(a)',
    kind: 'key',
    erratum: 3775,
    sourcePrint: '1.45 × 10⁻⁴',
    reason: '29(a): the source prints 1.45 × 10⁻⁴, three figures from the two-figure [Cl⁻]; keyed 1.5 × 10⁻⁴ (decision 17)',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md',
    exercise: 'fs-idp1809552',
    kind: 'key',
    key: '2.28',
    erratum: 3777,
    sourcePrint: '2.25',
    reason: '41: the source works from Appendix J\'s 1.4 × 10⁻⁷ for NiCO₃, not the stem\'s 1.36 × 10⁻⁷; the stem\'s constants give 2.28 L and 7.4 × 10⁻⁷ g (decision 19)',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md',
    exercise: 'fs-idp1809552',
    kind: 'key',
    key: '7.4\\times10^{-7}',
    erratum: 3777,
    sourcePrint: '7.2 × 10⁻⁷',
    reason: '41: the source works from Appendix J\'s 1.4 × 10⁻⁷ for NiCO₃, not the stem\'s 1.36 × 10⁻⁷; the stem\'s constants give 2.28 L and 7.4 × 10⁻⁷ g (decision 19)',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md',
    exercise: 'fs-idp2904912',
    kind: 'key',
    itemType: 'fillin',
    erratum: 3782,
    sourcePrint: '1.23 × 10⁻³',
    reason: '57: the source\'s 1.23 × 10⁻³ g takes the cube root of K_sp/6 for K_sp/4; the stem\'s K_sp and molar mass give 1.4 × 10⁻³ g (decision 23)',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/02-lewis-acids-and-bases.md',
    exercise: 'fs-idp26968080(a)',
    kind: 'solution',
    erratum: 3797,
    reason: '78(a): the source\'s answer drawing for HCl + PH₃ draws its second row with a flaw the model answer names in one sentence after the image, with a Source note after the block (the 9.2 drawing-flaw rule)',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/03-coupled-equilibria.md',
    exercise: 'fs-idp135248',
    kind: 'key',
    key: '4\\times10^{-21}',
    erratum: 3806,
    sourcePrint: '4.4 × 10⁻²²',
    reason: 'printed 90: the source prints 4.4 × 10⁻²² M; Appendix K\'s K_f for Fe(CN)₆³⁻, 2 × 10⁴³ (one figure), gives 0.0888/(2 × 10⁴³ × (1.0 × 10⁻⁴)⁶) = 4.44 × 10⁻²¹, keyed 4 × 10⁻²¹; no route through this book\'s data reproduces the print (decision 8)',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/03-coupled-equilibria.md',
    exercise: 'fs-idm235264',
    kind: 'key',
    key: '7.63',
    erratum: 3807,
    sourcePrint: '7.66',
    reason: 'printed 99: the stem prints K = 1.0 × 10⁻²⁶ for H₂S and the source\'s 7.66 was worked from 8.9 × 10⁻²⁷ (Appendix H\'s K_a1 K_a2); the stem stands and its constant gives pH 7.63 (decision 10)',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/03-coupled-equilibria.md',
    exercise: 'fs-idp11595856(c)',
    kind: 'key',
    key: '1.78\\times10^{-9}',
    erratum: 3808,
    sourcePrint: '1.77 × 10⁻⁹',
    reason: 'printed 101(c): the source\'s ion product 1.77 × 10⁻⁹ squares [F⁻] rounded to 1.33 × 10⁻³; carried, 1.00 × 10⁻³ × (1.3333 × 10⁻³)² = 1.78 × 10⁻⁹ (decision 11)',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/03-coupled-equilibria.md',
    exercise: 'fs-idp12990000(a)',
    kind: 'key',
    itemType: 'multiplechoice',
    key: 'decreases',
    erratum: 3816,
    reason: 'printed 105(a), CaCl₂: the source answers under the heading "amount of solid CaHPO₄" where the stem asks "the amount of CaHPO₄ that dissolves", the inverse quantity; the first choice of the part asks the stem\'s quantity and is keyed for it (ruled after the blind solve, which read the item two ways); the source prints increase',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/03-coupled-equilibria.md',
    exercise: 'fs-idp12990000(b)',
    kind: 'key',
    itemType: 'multiplechoice',
    key: 'increases',
    erratum: 3816,
    reason: 'printed 105(b), HCl: the source answers under the heading "amount of solid CaHPO₄" where the stem asks "the amount of CaHPO₄ that dissolves", the inverse quantity; the first choice of the part asks the stem\'s quantity and is keyed for it (ruled after the blind solve, which read the item two ways); the source prints decrease',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/03-coupled-equilibria.md',
    exercise: 'fs-idp12990000(d)',
    kind: 'key',
    itemType: 'multiplechoice',
    key: 'increases',
    erratum: 3816,
    reason: 'printed 105(d), NaOH: the source answers under the heading "amount of solid CaHPO₄" where the stem asks "the amount of CaHPO₄ that dissolves", the inverse quantity; the first choice of the part asks the stem\'s quantity and is keyed for it (ruled after the blind solve, which read the item two ways); the source prints decrease',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/03-coupled-equilibria.md',
    exercise: 'fs-idp12990000(e)',
    kind: 'key',
    itemType: 'multiplechoice',
    key: 'no effect',
    erratum: 3816,
    reason: 'printed 105(e), CaHPO₄: the source answers under the heading "amount of solid CaHPO₄" where the stem asks "the amount of CaHPO₄ that dissolves", the inverse quantity; the first choice of the part asks the stem\'s quantity and is keyed for it (ruled after the blind solve, which read the item two ways); the source prints increase',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md',
    exercise: 'fs-idp14499248(c)',
    kind: 'key',
    key: '0.02444',
    erratum: 3765,
    sourcePrint: '0.0244',
    reason: '17(c): the source prints [Mg²⁺] = 0.0244 M, three figures where the data (2.250 L, 8.156 g) give four; the fill-in keys 0.02444 (figures)',
  },
  {
    page: 'content/physical-sciences/chemistry/16-thermodynamics/02-entropy.md',
    exercise: 'fs-idm203140096(b)',
    kind: 'solution',
    erratum: 3823,
    reason: 'the exercise prints 2Fe(s) + 3/2O₂(g) ⟶ Fe₂O₂(s), which does not balance in oxygen, and its answer says "a net loss of three moles of gas"; with iron(III) oxide, Fe₂O₃, the equation balances and loses the 3/2 mol of O₂ it consumes, so the page prints the equation with Fe₂O₃ and the model answer reads "a net loss of one and a half moles of gas" (the sign, negative, is the source\'s)',
  },
  {
    page: 'content/physical-sciences/chemistry/16-thermodynamics/03-the-second-and-third-laws-of-thermodynamics.md',
    exercise: 'fs-idp33735696(a)',
    kind: 'key',
    key: '107.2',
    erratum: 3832,
    sourcePrint: '107',
    reason: 'printed 21(a): the source prints 107 J/K, three figures where Appendix G\'s entropies (SnCl₄(l) 258.6, SnCl₄(g) 365.8) give 107.2 to the tenths place; the fill-in keys 107.2 (figures)',
  },
  {
    page: 'content/physical-sciences/chemistry/16-thermodynamics/03-the-second-and-third-laws-of-thermodynamics.md',
    exercise: 'fs-idp33735696(c)',
    kind: 'key',
    key: '133.23',
    erratum: 3832,
    sourcePrint: '133.2',
    reason: 'printed 21(c): the source prints 133.2 J/K, four figures where Appendix G\'s entropies (Cu(s) 33.15, Cu(g) 166.38) give 133.23 to the hundredths place; the fill-in keys 133.23 (figures)',
  },
  {
    page: 'content/physical-sciences/chemistry/16-thermodynamics/03-the-second-and-third-laws-of-thermodynamics.md',
    exercise: 'fs-idp127896592(a)',
    kind: 'key',
    key: '2.9',
    erratum: 3833,
    sourcePrint: '2.86',
    reason: 'printed 29(a): the source prints 2.86 J/K, to the hundredths place where Appendix G\'s entropies O₂(g) 205.2 and CO₂(g) 213.8 end at the tenths (213.8 − (5.740 + 205.2) = 2.86, 2.9 at the tenths); the fill-in keys 2.9 (figures)',
  },
  {
    page: 'content/physical-sciences/chemistry/16-thermodynamics/03-the-second-and-third-laws-of-thermodynamics.md',
    exercise: 'fs-idp173892208#check',
    kind: 'key',
    key: '-120.8',
    erratum: 3834,
    sourcePrint: '−120.6',
    reason: 'Example 16.5\'s Check Your Learning: the source prints −120.6 J K⁻¹ mol⁻¹ for H₂(g) + C₂H₄(g) ⟶ C₂H₆(g); Table 16.2 and Appendix G (H₂ 130.7, C₂H₄ 219.3, C₂H₆ 229.2) give 229.2 − 350.0 = −120.8 J/K, which the fill-in keys; the source\'s value does not follow from the table\'s data',
  },
  {
    page: 'content/physical-sciences/chemistry/16-thermodynamics/04-free-energy.md',
    exercise: 'fs-idm117444432#check',
    kind: 'key',
    key: '100.4',
    erratum: 3835,
    sourcePrint: '102.0',
    reason: 'Example 1\'s Check Your Learning: the source prints ΔG° = 102.0 kJ/mol for C₂H₆(g) ⟶ H₂(g) + C₂H₄(g); Appendix G gives 100.4 by both routes (ΔH° − TΔS° at 298 K, 136.4 − 36.0; and ΔG°f, 68.4 − (−32.0)), which the fill-in keys; no route through this book\'s data reaches 102.0',
  },
  {
    page: 'content/physical-sciences/chemistry/16-thermodynamics/04-free-energy.md',
    exercise: 'fs-idm232248480#check',
    kind: 'key',
    key: '314',
    erratum: 3836,
    sourcePrint: '313',
    reason: 'Example 5\'s Check Your Learning: the source prints 313 K for the boiling point of CS₂; Appendix G gives ΔH°/ΔS° = 313.87 K, 314 K at the three figures of 27.2 kJ/mol — the print is the quotient truncated; the fill-in keys 314',
  },
  {
    page: 'content/physical-sciences/chemistry/16-thermodynamics/04-free-energy.md',
    exercise: 'fs-idm195989408(c)',
    kind: 'key',
    key: '-291.8',
    erratum: 3837,
    sourcePrint: '−291.9',
    reason: 'printed 33(c): Appendix G gives −53.6 − 238.25 = −291.85 kJ exactly, a tie at the tenths; Section 1.5\'s round-half-to-even gives −291.8, which the fill-in keys; the source rounds half up to −291.9',
  },
  {
    page: 'content/physical-sciences/chemistry/16-thermodynamics/04-free-energy.md',
    exercise: 'fs-idm195989408(f)',
    kind: 'key',
    key: '-154.2',
    erratum: 3837,
    sourcePrint: '−154.3',
    reason: 'printed 33(f): Appendix G gives −58.2 − 29.25 − 66.8 = −154.25 kJ exactly, a tie at the tenths; Section 1.5\'s round-half-to-even gives −154.2, which the fill-in keys; the source prints −154.3',
  },
  {
    page: 'content/physical-sciences/chemistry/16-thermodynamics/04-free-energy.md',
    exercise: 'fs-idm207879392(b)',
    kind: 'key',
    key: '566.2',
    erratum: 3838,
    sourcePrint: '566',
    reason: 'printed 37(b): the source prints 566 °C, three figures where the data give T = 839.4 K (four figures), 566.2 °C; the fill-in keys 566.2 (figures)',
  },
  {
    page: 'content/physical-sciences/chemistry/16-thermodynamics/04-free-energy.md',
    exercise: 'fs-idm128725552(e)',
    kind: 'key',
    key: '0.040',
    erratum: 3839,
    sourcePrint: '0.04',
    reason: 'printed 41(e): the source prints K = 0.04, one figure where the given 8.0 kJ gives two; the fill-in keys 0.040 (figures); the stem prints SnCl₄(l) ⟶ SnCl₄(g) where the source prints (l) on both sides (the footer says so)',
  },
  {
    page: 'content/physical-sciences/chemistry/16-thermodynamics/04-free-energy.md',
    exercise: 'fs-idm182192304(b)',
    kind: 'key',
    key: '2.42\\times10^{-3}',
    erratum: 3840,
    sourcePrint: '2.51 × 10⁻³',
    reason: 'printed 43(b): the source prints K = 2.51 × 10⁻³; Appendix G\'s data give 2.42 × 10⁻³ (three figures: ΔG° = 13.68 kJ fixes ln K to three decimal places), which the fill-in keys',
  },
  {
    page: 'content/physical-sciences/chemistry/16-thermodynamics/04-free-energy.md',
    exercise: 'fs-idm182192304(d)',
    kind: 'key',
    key: '0.229',
    erratum: 3841,
    sourcePrint: '0.219',
    reason: 'printed 43(d): the source prints K = 0.219; Appendix G\'s data give 0.229, which the fill-in keys (one cause with printed 47)',
  },
  {
    page: 'content/physical-sciences/chemistry/16-thermodynamics/04-free-energy.md',
    exercise: 'fs-idm217271728',
    kind: 'key',
    key: '286',
    erratum: 3841,
    sourcePrint: '287',
    reason: 'printed 47: the source prints 287 K; Appendix G\'s data give 286 K, which the fill-in keys (one cause with printed 43(d))',
  },
  {
    page: 'content/physical-sciences/chemistry/16-thermodynamics/04-free-energy.md',
    exercise: 'fs-idm217271728',
    kind: 'solution',
    erratum: 3841,
    reason: 'printed 47\'s selfcheck: its model answer prints "greater than 286 K", the temperature Appendix G\'s data give and the fill-in keys, for the source\'s 287 K (one cause with the key entry above)',
  },
  {
    page: 'content/physical-sciences/chemistry/16-thermodynamics/04-free-energy.md',
    exercise: 'fs-idm113450896',
    kind: 'key',
    key: '6.3\\times10^{18}',
    erratum: 3842,
    sourcePrint: '5.35 × 10¹⁵',
    reason: 'printed 49: the source prints K = 5.35 × 10¹⁵; Appendix G\'s free energies of formation at 25 °C give 6.3 × 10¹⁸ (two figures: ΔG° = −107.3 kJ fixes ln K to two decimal places), which the fill-in keys; the stem adds the temperature and the appendix parenthesis (the footer says so)',
  },
  {
    page: 'content/physical-sciences/chemistry/16-thermodynamics/04-free-energy.md',
    exercise: 'fs-idm208071680(b)',
    kind: 'key',
    key: '0.0313',
    erratum: 3844,
    sourcePrint: '0.031',
    reason: 'printed 60(b): the source prints K_p = 0.031, two figures where the data (8.58 kJ/mol, 298 K) give three; the fill-in keys 0.0313 (figures)',
  },
  {
    page: 'content/physical-sciences/chemistry/16-thermodynamics/04-free-energy.md',
    exercise: 'fs-idm208071680(d)',
    kind: 'solution',
    erratum: 3844,
    reason: 'printed 60(d): the source\'s answer prints the limiting pressure as 0.031 atm twice, the two-figure K_p of 60(b); the model answer prints 0.0313 atm, the value 60(b)\'s fill-in keys, so the page does not print the superseded value beside the corrected key (lint corrected-key-source-value)',
  },
  {
    page: 'content/physical-sciences/chemistry/18-representative-metals-metalloids-and-nonmetals/03-structure-and-general-properties-of-the-metalloids.md',
    exercise: 'fs-idp50725056(c)',
    kind: 'solution',
    erratum: 3943,
    reason: 'printed 33(c): the exercise asks for the molecular structure of Si2H6 and the source\'s answer says only that it is linear along the Si-Si bond, which gives no geometry about either silicon atom; the model answer keeps that sentence and adds one saying the four bonds about each silicon atom point to the corners of a tetrahedron, and the Source note after the block says a sentence was added',
  },
  {
    page: 'content/physical-sciences/chemistry/16-thermodynamics/04-free-energy.md',
    exercise: 'fs-idm260990256(b)',
    kind: 'solution',
    erratum: 3845,
    reason: 'printed 35(b): the source\'s model answer says the calculation agrees with the value in Appendix G, and this book\'s Appendix G prints no standard free energy of formation for liquid phosphoric acid; the model answer\'s first sentence is replaced by one saying so, the state-function sentence stays the source\'s, and the Source note after the block says which sentence is not the source\'s',
  },
  {
    page: 'content/physical-sciences/chemistry/17-electrochemistry/03-electrode-and-cell-potentials.md',
    exercise: 'fs-idm2030592(b)',
    kind: 'key',
    key: '0.46',
    erratum: 3887,
    sourcePrint: '0.4626',
    reason: 'printed 21(b): the source prints +0.4626 V, worked with copper\'s +0.337 V (the module\'s body text, its figure, Appendix L); the page\'s table prints +0.34 V, from which Example 1 works this same reaction to +0.46 V, which the fill-in keys',
  },
  {
    page: 'content/physical-sciences/chemistry/17-electrochemistry/03-electrode-and-cell-potentials.md',
    exercise: 'fs-idm226975904#check',
    kind: 'solution',
    erratum: 3888,
    reason: 'Example 2\'s Check Your Learning: the source\'s model answer prints Br₂(l) in the first equation and Br₂(s) in the second; the table\'s half-reaction, whose +1.0873 V the answer uses, is Br₂(aq), which the model answer writes in both (an item Source note)',
  },
  {
    page: 'content/physical-sciences/chemistry/17-electrochemistry/04-potential-free-energy-and-equilibrium.md',
    exercise: 'fs-idp16667568#check',
    kind: 'key',
    key: '-56.1',
    erratum: 3898,
    sourcePrint: '−56.2',
    reason: 'Example 1\'s Check Your Learning: the source prints −56.2 kJ/mol, worked from E°cell rounded to +0.291 V and used again; Appendix L\'s 0.153 − (−0.1375) = 0.2905 V carried unrounded gives −2 × 96,485 × 0.2905 = −56.058 kJ, −56.1 kJ/mol (an item Source note after the K item covers both)',
  },
  {
    page: 'content/physical-sciences/chemistry/17-electrochemistry/04-potential-free-energy-and-equilibrium.md',
    exercise: 'fs-idp16667568#check',
    kind: 'key',
    key: '6.5\\times10^{9}',
    erratum: 3898,
    sourcePrint: '6.8 × 10⁹',
    reason: 'Example 1\'s Check Your Learning: the source prints K = 6.8 × 10⁹, worked from E°cell rounded to +0.291 V and used again; 0.2905 V carried unrounded gives 10^(2 × 0.2905/0.0592) = 6.519 × 10⁹, 6.5 × 10⁹ (RT/F gives 6.63 at 298.15 K and 6.70 at 298 K, inside last-digit:2); one Source note after the item covers both corrected keys',
  },
  {
    page: 'content/physical-sciences/chemistry/17-electrochemistry/04-potential-free-energy-and-equilibrium.md',
    exercise: 'fs-idm240817536#check',
    kind: 'key',
    key: '1400',
    erratum: 3899,
    sourcePrint: '1440',
    reason: 'Example 2\'s Check Your Learning: the source prints Q = 1440, three figures from concentrations of two (0.15²/0.025³ = 1440.0); the fill-in keys 1400 at sig-figs:2 (the standing figures note after the E_cell item covers both)',
  },
  {
    page: 'content/physical-sciences/chemistry/17-electrochemistry/04-potential-free-energy-and-equilibrium.md',
    exercise: 'fs-idm240817536#check',
    kind: 'key',
    key: '1.968',
    erratum: 3899,
    sourcePrint: '1.97',
    reason: 'Example 2\'s Check Your Learning: the source prints +1.97 V; Appendix L\'s 0.337 − (−1.662) = 1.999 V is good to the third decimal, and 1.999 − (0.0592/6) log 1440 = 1.96784 is +1.968 V at four figures (the standing figures note)',
  },
  {
    page: 'content/physical-sciences/chemistry/17-electrochemistry/04-potential-free-energy-and-equilibrium.md',
    exercise: 'fs-idm3860960(c)',
    kind: 'key',
    key: '-2.753',
    erratum: 3897,
    sourcePrint: '−2.733',
    reason: 'printed 29(c): the source prints −2.733 V for the cell potential under the stated conditions, which no route reaches; Q = 0.11³/(0.023² × 1.0⁶) = 2.516 and −2.7493 − (0.0592/6) log 2.516 = −2.75325 V, −2.753 V (an item Source note)',
  },
  {
    page: 'content/physical-sciences/chemistry/17-electrochemistry/04-potential-free-energy-and-equilibrium.md',
    exercise: 'fs-idp17461440(b)',
    kind: 'key',
    key: '3.1\\times10^{-21}',
    erratum: 3898,
    sourcePrint: '2.6 × 10⁻²¹',
    reason: 'printed 31(b): the source prints 2.6 × 10⁻²¹, worked from E° rounded to −0.77 V and used again; −1.17 − (−0.4030) = −0.7670 V carried unrounded gives exp(2 × 96,485.332 × (−0.7670)/(8.314463 × 377)) = 3.114 × 10⁻²¹, 3.1 × 10⁻²¹ (the unrounded-data note)',
  },
  {
    page: 'content/physical-sciences/chemistry/17-electrochemistry/04-potential-free-energy-and-equilibrium.md',
    exercise: 'fs-idp17461440(c)',
    kind: 'key',
    key: '4.7\\times10^{21}',
    erratum: 3899,
    sourcePrint: '4.693 × 10²¹',
    reason: 'printed 31(c): the source prints 4.693 × 10²¹, four figures where 0.851 − 0.21 = 0.641 V is good to two; the RT/F route gives 4.680 × 10²¹ (4.7, the source\'s own value at two figures) and the 0.0592 V route 4.523 (4.5), taken by last-digit:2 (the standing figures note)',
  },
  {
    page: 'content/physical-sciences/chemistry/17-electrochemistry/05-batteries-and-fuel-cells.md',
    exercise: 'fs-idm100291296(b)',
    kind: 'key',
    key: '4.2\\times10^{15}',
    erratum: 3903,
    sourcePrint: '3.5 × 10¹⁵',
    reason: 'printed 33(b): the source prints Q = 3.5 × 10¹⁵ for the dead battery, worked from E°cell rounded to 0.46 V; Appendix L\'s 0.7996 − 0.337 = 0.4626 V carried unrounded with the 0.0592 V of Section 17.4 gives 10^(2 × 0.4626/0.0592) = 4.250 × 10¹⁵, 4.2 × 10¹⁵ (RT/F 4.356, 4.4, two units apart: last-digit:2); one plural Source note after the concentration item covers both',
  },
  {
    page: 'content/physical-sciences/chemistry/17-electrochemistry/05-batteries-and-fuel-cells.md',
    exercise: 'fs-idm100291296(c)',
    kind: 'key',
    key: '5.1\\times10^{-9}',
    erratum: 3903,
    sourcePrint: '5.6 × 10⁻⁹',
    reason: 'printed 33(c): the source prints [Ag⁺] = 5.6 × 10⁻⁹ M, from its 3.5 × 10¹⁵; with K carried unrounded, √(0.11/4.250 × 10¹⁵) = 5.088 × 10⁻⁹ M, 5.1 × 10⁻⁹ (RT/F 5.03, 5.0, inside last-digit:1); the plural Source note after this item',
  },
  {
    page: 'content/physical-sciences/chemistry/17-electrochemistry/06-corrosion.md',
    exercise: 'fs-idp47040832',
    kind: 'solution',
    erratum: 3915,
    reason: 'printed 40: the source\'s model answer gives copper as 0.34 V, the 17.3 table\'s print; the stem names Appendix L, whose Cu²⁺/Cu is +0.337 V, and the model answer prints +0.337 V, with a Source note after the block',
  },
  {
    page: 'content/physical-sciences/chemistry/17-electrochemistry/06-corrosion.md',
    exercise: 'fs-idm80636048',
    kind: 'solution',
    erratum: 3915,
    reason: 'printed 42: the source\'s model answer calls lithium\'s reduction potential “high”; Appendix L prints −3.04 V, the most negative of its table, and the model answer reads “this very negative potential”, with a Source note after the block',
  },
  {
    page: 'content/physical-sciences/chemistry/17-electrochemistry/07-electrolysis.md',
    exercise: 'fs-idm171259104',
    kind: 'key',
    key: '0.83',
    erratum: 3917,
    sourcePrint: '0.79',
    reason: 'printed 48: the source prints 0.79 L, reached only by ignoring the water vapor its own hint asks about, at 20–22 °C; n(H₂) = 2.345 × 2700/(2 × 96,485) = 0.032811 mol at 25 °C (298.15 K) under 760 − 23.8 torr gives 0.8287 L, 0.83 L (an item Source note)',
  },
  {
    page: 'content/physical-sciences/chemistry/18-representative-metals-metalloids-and-nonmetals/01-periodicity.md',
    exercise: 'fs-idp111201728',
    kind: 'solution',
    erratum: 3924,
    reason: 'printed 3: the source solution prints “Na + I₂ ⟶ 2NaI”, unbalanced in sodium; the model answer prints 2Na + I₂ ⟶ 2NaI, with a Source note after the block',
  },
  {
    page: 'content/physical-sciences/chemistry/18-representative-metals-metalloids-and-nonmetals/03-structure-and-general-properties-of-the-metalloids.md',
    exercise: 'fs-idp50984592(a)',
    kind: 'key',
    key: '79.3',
    erratum: 3942,
    sourcePrint: '87',
    reason: 'printed 41(a): the source prints ΔH° = 87 kJ for BF₃(g) + 3H₂O(l) ⟶ B(OH)₃(s) + 3HF(g); Appendix G (H₃BO₃(s) −1094.33, HF(g) −273.3, BF₃(g) −1136.0, H₂O(l) −285.83) gives 79.26 kJ, 79.3 at the tenths, which the fill-in keys; no route through this book\'s data reaches 87',
  },
  {
    page: 'content/physical-sciences/chemistry/18-representative-metals-metalloids-and-nonmetals/03-structure-and-general-properties-of-the-metalloids.md',
    exercise: 'fs-idp50984592(a)',
    kind: 'key',
    key: '35.6',
    erratum: 3942,
    sourcePrint: '44',
    reason: 'printed 41(a): the source prints ΔG° = 44 kJ; Appendix G\'s free energies of formation (−968.92, −275.4, −1119.4, −237.1) give 35.58 kJ, 35.6, which the fill-in keys (ΔH° − TΔS° gives 35.78 at 298.15 K and 35.80 at 298 K); the source\'s 44 is its own rounded 87 kJ less 298 K × 145.83 J/K (43.54), a value that does not follow from Appendix G\'s data',
  },
  {
    page: 'content/physical-sciences/chemistry/18-representative-metals-metalloids-and-nonmetals/03-structure-and-general-properties-of-the-metalloids.md',
    exercise: 'fs-idp50984592(b)',
    kind: 'key',
    key: '-110.0',
    erratum: 3942,
    sourcePrint: '−109.9',
    reason: 'printed 41(b): the source prints ΔH° = −109.9 kJ for BCl₃(g) + 3H₂O(l) ⟶ B(OH)₃(s) + 3HCl(g); Appendix G (H₃BO₃(s) −1094.33, HCl(g) −92.307, BCl₃(g) −403.8, H₂O(l) −285.83) gives −109.961 kJ, −110.0 at the tenths BCl₃\'s −403.8 leaves, which the fill-in keys; the print is the sum truncated',
  },
  {
    page: 'content/physical-sciences/chemistry/18-representative-metals-metalloids-and-nonmetals/03-structure-and-general-properties-of-the-metalloids.md',
    exercise: 'fs-idp50984592(b)',
    kind: 'key',
    key: '-154.8',
    erratum: 3942,
    sourcePrint: '−154.7',
    reason: 'printed 41(b): the source prints ΔG° = −154.7 kJ; Appendix G\'s free energies of formation (−968.92, −95.299, −388.7, −237.1) give −154.817 kJ, −154.8, which the fill-in keys (ΔH° − TΔS° gives −154.51 at 298.15 K); neither route through this book\'s data gives −154.7',
  },
  {
    page: 'content/physical-sciences/chemistry/18-representative-metals-metalloids-and-nonmetals/03-structure-and-general-properties-of-the-metalloids.md',
    exercise: 'fs-idp50984592(c)',
    kind: 'key',
    key: '-510.1',
    erratum: 3942,
    sourcePrint: '−510',
    reason: 'printed 41(c): the source prints ΔH° = −510 kJ, three figures where Appendix G\'s data (B₂H₆(g) 36.4, to the tenths) give −510.08 kJ, −510.1 (four figures); the fill-in keys −510.1 (figures)',
  },
  {
    page: 'content/physical-sciences/chemistry/18-representative-metals-metalloids-and-nonmetals/03-structure-and-general-properties-of-the-metalloids.md',
    exercise: 'fs-idp50984592(c)',
    kind: 'key',
    key: '-602.8',
    erratum: 3942,
    sourcePrint: '−601.5',
    reason: 'printed 41(c): the source prints ΔG° = −601.5 kJ for B₂H₆(g) + 6H₂O(l) ⟶ 2B(OH)₃(s) + 6H₂(g); Appendix G\'s free energies of formation (H₃BO₃(s) −968.92, B₂H₆(g) 87.6, H₂O(l) −237.1) give −602.84 kJ, −602.8, which the fill-in keys (ΔH° − TΔS° gives −602.43 at 298.15 K); no route through this book\'s data reaches −601.5',
  },
  {
    page: 'content/physical-sciences/chemistry/18-representative-metals-metalloids-and-nonmetals/06-occurrence-preparation-and-properties-of-carbonates.md',
    exercise: 'fs-idm136160016(c)',
    kind: 'solution',
    erratum: 3960,
    reason: 'printed 57(c): the source solution prints "2NaHCO3(s) + NaH2PO4(aq) ⟶ Na3PO4(aq) + 2CO2(g) + 2H2O(l)" for baking powder; by the book\'s own Appendix H, HPO4²⁻ (Ka 4.2 × 10^−13) is about a million times weaker an acid than H2CO3 (4.3 × 10^−7), so it cannot give its hydrogen ion to HCO3⁻ and phosphate does not form; the self-check\'s model answer is NaHCO₃(s) + NaH₂PO₄(aq) ⟶ Na₂HPO₄(aq) + CO₂(g) + H₂O(l), with its reasons',
  },
  {
    page: 'content/physical-sciences/chemistry/07-chemical-bonding-and-molecular-geometry/04-formal-charges-and-resonance.md',
    exercise: 'fs-idm30783968',
    kind: 'solution',
    erratum: 3456,
    reason: 'the source\'s answer drawing for H₂SO₄ shows two of the four nonbonding electrons on each double-bonded oxygen atom as single dots; the model answer keeps the image and its describing sentence says so, with a Source note after the block (the 9.2 drawing-flaw rule; filed December 9, 2026, when the drawing-notes test first counted the notes)',
  },
  {
    page: 'content/physical-sciences/chemistry/18-representative-metals-metalloids-and-nonmetals/07-occurrence-preparation-and-properties-of-nitrogen.md',
    exercise: 'fs-idp29787040(e)',
    kind: 'solution',
    erratum: 3971,
    reason: 'the source\'s answer drawing for N₃⁻ joins its resonance forms with equilibrium half-arrows where Section 7.4 and the module\'s own NO₂ figure use the double-headed arrow; the model answer keeps the image and adds one sentence naming the flaw, with a Source note after the block (the 9.2 drawing-flaw rule)',
  },
  {
    page: 'content/physical-sciences/chemistry/18-representative-metals-metalloids-and-nonmetals/07-occurrence-preparation-and-properties-of-nitrogen.md',
    exercise: 'fs-idp9296992(a)',
    kind: 'solution',
    erratum: 3971,
    reason: 'the source\'s answer drawing for NO₂ joins its resonance forms with equilibrium half-arrows where Section 7.4 and the module\'s own NO₂ figure use the double-headed arrow; the model answer keeps the image and adds one sentence naming the flaw, with a Source note after the block (the 9.2 drawing-flaw rule)',
  },
  {
    page: 'content/physical-sciences/chemistry/18-representative-metals-metalloids-and-nonmetals/07-occurrence-preparation-and-properties-of-nitrogen.md',
    exercise: 'fs-idp9296992(b)',
    kind: 'solution',
    erratum: 3971,
    reason: 'the source\'s answer drawing for NO₂⁻ joins its resonance forms with equilibrium half-arrows where Section 7.4 and the module\'s own NO₂ figure use the double-headed arrow; the model answer keeps the image and adds one sentence naming the flaw, with a Source note after the block (the 9.2 drawing-flaw rule)',
  },
  {
    page: 'content/physical-sciences/chemistry/18-representative-metals-metalloids-and-nonmetals/08-occurrence-preparation-and-properties-of-phosphorus.md',
    exercise: 'fs-idm2951584(c)',
    kind: 'solution',
    erratum: 3979,
    reason: 'the source\'s answer writes PF₅(l), where phosphorus pentafluoride boils at 188.3 K and is a gas; the model answer is a Sample answer that keeps the source equation and adds sentences naming the state and the other product the page\'s body allows, with a Source note after the block',
  },
  {
    page: 'content/physical-sciences/chemistry/18-representative-metals-metalloids-and-nonmetals/08-occurrence-preparation-and-properties-of-phosphorus.md',
    exercise: 'fs-idm2951584(d)',
    kind: 'solution',
    erratum: 3979,
    reason: 'the source\'s answer writes PCl₅(l), where the module\'s own body calls phosphorus(V) chloride an off-white solid; the model answer keeps both source equations and adds one sentence naming the flaw, with a Source note after the block',
  },
  {
    page: 'content/physical-sciences/chemistry/18-representative-metals-metalloids-and-nonmetals/10-occurrence-preparation-and-properties-of-sulfur.md',
    exercise: 'fs-idm135267520',
    kind: 'solution',
    erratum: 4001,
    reason: 'the source\'s answer says sulfur forms double bonds only at high temperatures, where the section keys SO₂ and SO₃ as sp² and Section 18.4 says sulfur–oxygen π bonds are well known, and it gives no reason; the model answer narrows the sentence to sulfur–sulfur double bonds and adds Section 18.4\'s reason (size and orbital overlap), with a Source note after the block',
  },
  {
    page: 'content/physical-sciences/chemistry/19-transition-metals-and-coordination-chemistry/01-occurrence-preparation-and-properties-of-transition-metals-and-their-compounds.md',
    exercise: 'fs-idm273943792#check',
    kind: 'solution',
    erratum: 4027,
    reason: 'the Check Your Learning answer calls CO "the reducing agent that accepts electrons"; a reducing agent gives up electrons (Section 4.2), as the module\'s own Example "Refining Redox" says of silver, which "loses electrons" as it is oxidized; the model answer writes "gives up electrons", with a Source note after the block',
  },
  {
    page: 'content/physical-sciences/chemistry/19-transition-metals-and-coordination-chemistry/01-occurrence-preparation-and-properties-of-transition-metals-and-their-compounds.md',
    exercise: 'fs-idm283590960(e)',
    kind: 'key',
    erratum: 4028,
    sourcePrint: '[Kr]5s²4d⁶',
    reason: 'the source\'s answer prints Ru as [Kr]5s²4d⁶, where the table of electron configurations in Section 6.4 gives ruthenium [Kr]5s¹4d⁷; the configuration text-in keys the table\'s, with a Source note after the item',
  },
  {
    page: 'content/physical-sciences/chemistry/19-transition-metals-and-coordination-chemistry/01-occurrence-preparation-and-properties-of-transition-metals-and-their-compounds.md',
    exercise: 'fs-idp5436400(b)',
    kind: 'key',
    erratum: 4029,
    sourcePrint: 'FeCl₃(aq) + 3Na⁺(aq) + 3OH⁻(aq) ⟶ Fe(OH)₃(s) + 3Na⁺(aq) + 3Cl⁺(aq)',
    reason: 'the source\'s answer prints the chloride product as 3Cl⁺(aq), so the equation does not balance in charge; the equation text-in keys 3Cl⁻(aq), with a Source note after the item',
  },
  {
    page: 'content/physical-sciences/chemistry/19-transition-metals-and-coordination-chemistry/01-occurrence-preparation-and-properties-of-transition-metals-and-their-compounds.md',
    exercise: 'fs-idp5436400(f)',
    kind: 'key',
    erratum: 4030,
    sourcePrint: 'Ti(s) + xsF₂(g) ⟶ TiF₄(g)',
    reason: 'the source\'s answer writes "xs" (excess) where fluorine\'s coefficient stands, so the equation does not balance; the equation text-in keys Ti(s) + 2F₂(g) ⟶ TiF₄(s), the solid it is at room temperature, with a Source note after the item',
  },
  {
    page: 'content/physical-sciences/chemistry/19-transition-metals-and-coordination-chemistry/01-occurrence-preparation-and-properties-of-transition-metals-and-their-compounds.md',
    exercise: 'fs-idm278997936(b)',
    kind: 'solution',
    erratum: 4031,
    reason: 'the source\'s answer, 4TiCl₃(s) + CrO₄²⁻(aq) + 8H⁺(aq) ⟶ 4Ti⁴⁺(aq) + Cr(s) + 4H₂O(l) + 12Cl⁻(aq), is for titanium(III) chloride and chromate ion, not the iron(II) chloride and dichromate ion the question names, and it does not balance in charge; the model answer is the oxidation of iron(II) by dichromate in acid, with a Source note after the block',
  },
  {
    page: 'content/physical-sciences/chemistry/19-transition-metals-and-coordination-chemistry/01-occurrence-preparation-and-properties-of-transition-metals-and-their-compounds.md',
    exercise: 'fs-idm278997936(f)',
    kind: 'solution',
    erratum: 4032,
    reason: 'the source\'s answer, CrCl₃(s) + 3NaOH(aq) ⟶ Cr(OH)₃(s) + 3Na⁺(aq) + 3Cl⁻(aq), is for chromium(III) chloride, not the iron(III) chloride the question names; the model answer is the same reaction for the question\'s own reactants, with a Source note after the block',
  },
  {
    page: 'content/physical-sciences/chemistry/19-transition-metals-and-coordination-chemistry/01-occurrence-preparation-and-properties-of-transition-metals-and-their-compounds.md',
    exercise: 'fs-idm232830240(c)',
    kind: 'key',
    erratum: 4033,
    sourcePrint: 'MnO⁴⁻ + 5Fe²⁺ + 8H⁺ ⟶ Mn²⁺ + 5Fe₃ + 4H₂O',
    reason: 'the source\'s answer prints permanganate as MnO⁴⁻ and iron(III) as Fe₃, with no charge, so the equation balances in neither atoms nor charge; the equation text-in keys MnO₄⁻(aq) + 5Fe²⁺(aq) + 8H⁺(aq) ⟶ Mn²⁺(aq) + 5Fe³⁺(aq) + 4H₂O(l), with a Source note after the item',
  },
  {
    page: 'content/physical-sciences/chemistry/19-transition-metals-and-coordination-chemistry/02-coordination-chemistry-of-transition-metals.md',
    exercise: 'fs-idp151424672(d)',
    kind: 'solution',
    erratum: 4055,
    reason: 'the source\'s answer gives the coordination number and formula and lists no isomers, though the question asks for all isomers where appropriate; the model answer names the isomers from the Isomerism in Complexes subsection\'s own text and figures, with a Source note after the block',
  },
  {
    page: 'content/physical-sciences/chemistry/19-transition-metals-and-coordination-chemistry/02-coordination-chemistry-of-transition-metals.md',
    exercise: 'fs-idp151424672(e)',
    kind: 'solution',
    erratum: 4055,
    reason: 'the source\'s answer gives the coordination number and formula and lists no isomers, though the question asks for all isomers where appropriate; the model answer names the isomers from the Isomerism in Complexes subsection\'s own text and figures, with a Source note after the block',
  },
  {
    page: 'content/physical-sciences/chemistry/19-transition-metals-and-coordination-chemistry/02-coordination-chemistry-of-transition-metals.md',
    exercise: 'fs-idp151424672(g)',
    kind: 'solution',
    erratum: 4055,
    reason: 'the source\'s answer gives the coordination number and formula and lists no isomers, though the question asks for all isomers where appropriate; the model answer names the isomers from the Isomerism in Complexes subsection\'s own text and figures, with a Source note after the block',
  },
  {
    page: 'content/physical-sciences/chemistry/19-transition-metals-and-coordination-chemistry/02-coordination-chemistry-of-transition-metals.md',
    exercise: 'fs-idp39161552(b)',
    kind: 'key',
    erratum: 4056,
    reason: 'the source\'s answer prints "tetraaminecopper(II) ion", one m short: NH₃ as a ligand is "ammine" (the Naming of Complexes subsection\'s own word, and its table of ligands), "amine" being an organic compound\'s class; the page keys "tetraamminecopper(II)", with a Source note after the naming items',
  },
  {
    page: 'content/physical-sciences/chemistry/19-transition-metals-and-coordination-chemistry/02-coordination-chemistry-of-transition-metals.md',
    exercise: 'fs-idp39161552(c)',
    kind: 'key',
    erratum: 4056,
    reason: 'the source\'s answer prints "tetraaminedibromocobalt(III) sulfate", one m short: NH₃ as a ligand is "ammine" (the Naming of Complexes subsection\'s own word, and its table of ligands), "amine" being an organic compound\'s class; the page keys "tetraamminedibromocobalt(III) sulfate", with a Source note after the naming items',
  },
  {
    page: 'content/physical-sciences/chemistry/19-transition-metals-and-coordination-chemistry/02-coordination-chemistry-of-transition-metals.md',
    exercise: 'fs-idp39161552(d)',
    kind: 'key',
    erratum: 4056,
    reason: 'the source\'s answer prints "tetraamineplatinum(II) tetrachloroplatinate(II)", one m short: NH₃ as a ligand is "ammine" (the Naming of Complexes subsection\'s own word, and its table of ligands), "amine" being an organic compound\'s class; the page keys "tetraammineplatinum(II) tetrachloroplatinate(II)", with a Source note after the naming items',
  },
  {
    page: 'content/physical-sciences/chemistry/19-transition-metals-and-coordination-chemistry/02-coordination-chemistry-of-transition-metals.md',
    exercise: 'fs-idp39161552(f)',
    kind: 'key',
    erratum: 4056,
    reason: 'the source\'s answer prints "diaminedibromopalladium(II)", one m short: NH₃ as a ligand is "ammine" (the Naming of Complexes subsection\'s own word, and its table of ligands), "amine" being an organic compound\'s class; the page keys "diamminedibromopalladium(II)", with a Source note after the naming items',
  },
  {
    page: 'content/physical-sciences/chemistry/19-transition-metals-and-coordination-chemistry/02-coordination-chemistry-of-transition-metals.md',
    exercise: 'fs-idp39161552(h)',
    kind: 'key',
    erratum: 4056,
    reason: 'the source\'s answer prints "diaminedichlorozinc(II)", one m short: NH₃ as a ligand is "ammine" (the Naming of Complexes subsection\'s own word, and its table of ligands), "amine" being an organic compound\'s class; the page keys "diamminedichlorozinc(II)", with a Source note after the naming items',
  },
  {
    page: 'content/physical-sciences/chemistry/19-transition-metals-and-coordination-chemistry/03-spectroscopic-and-magnetic-properties-of-coordination-compounds.md',
    exercise: 'fs-idm69906288',
    kind: 'solution',
    erratum: 4076,
    reason: 'the source\'s answer drawing for [FeF₆]³⁻ puts six electrons in the d orbitals, where iron(III) has five, all unpaired; the model answer keeps the image and adds one sentence naming the flaw, with a Source note after the block (the 9.2 drawing-flaw rule)',
  },
  {
    page: 'content/physical-sciences/chemistry/20-organic-chemistry/01-hydrocarbons.md',
    exercise: 'fs-idp51534160',
    kind: 'solution',
    erratum: 4092,
    reason: 'the source\'s answer drawing for the isomers of C₄H₉Cl prints the name of its fourth structure, 1-chloro-2-methylpropane, twice; the model answer keeps the image and adds one sentence naming the flaw, with a Source note after the block (the 9.2 drawing-flaw rule)',
  },
  {
    page: 'content/physical-sciences/chemistry/20-organic-chemistry/01-hydrocarbons.md',
    exercise: 'fs-idp51005312',
    kind: 'solution',
    erratum: 4093,
    reason: 'the source\'s answer drawing for the isomers of the –C₅H₁₁ group draws the carbon atom that bears two CH₃ groups in its fourth structure with three bonds and no hydrogen atom; the model answer keeps the image and adds one sentence naming the flaw, with a Source note after the block (the 9.2 drawing-flaw rule)',
  },
  {
    page: 'content/physical-sciences/chemistry/20-organic-chemistry/01-hydrocarbons.md',
    exercise: 'fs-idp64361104',
    kind: 'solution',
    erratum: 4094,
    reason: 'the source\'s answer drawing for benzene shows one resonance structure where the stem asks for resonance structures; the model answer keeps the image and adds one sentence saying how the second structure differs, with a Source note after the block (the 9.2 drawing-flaw rule)',
  },
  {
    page: 'content/physical-sciences/chemistry/20-organic-chemistry/02-alcohols-and-ethers.md',
    exercise: 'fs-idm20515632(e)',
    kind: 'key',
    erratum: 4083,
    reason: 'the source\'s answer prints the IUPAC name of glycerine as "l,2,3-trihydroxypropane", a letter l for the digit one and a name the section\'s rule does not give (the final -e of the hydrocarbon is replaced by -ol, and the section\'s own body names the compound 1,2,3-propanetriol); the name text-in keys 1,2,3-propanetriol, with a Source note after the item',
  },
  {
    page: 'content/physical-sciences/chemistry/20-organic-chemistry/02-alcohols-and-ethers.md',
    exercise: 'fs-idm39860656',
    kind: 'solution',
    erratum: 4102,
    reason: 'the source\'s answer to "all isomers" of C₂H₆O₂ gives two of the five (HOCH₂CH₂OH and CH₃OCH₂OH); the model answer keeps it and adds a sentence naming the other three, CH₃CH(OH)₂, CH₃OOCH₃, and CH₃CH₂OOH, with a Source note after the block',
  },
  {
    page: 'content/physical-sciences/chemistry/20-organic-chemistry/02-alcohols-and-ethers.md',
    exercise: 'fs-idp115280(a)',
    kind: 'solution',
    erratum: 4109,
    reason: 'the source\'s answer drawing for the MTBE equation shows no lone pairs where the stem asks for Lewis structures; the model answer keeps the image and adds one sentence naming the flaw, with a Source note after the block (the 9.2 drawing-flaw rule)',
  },
  {
    page: 'content/physical-sciences/chemistry/20-organic-chemistry/02-alcohols-and-ethers.md',
    exercise: 'fs-idm1615328(b)',
    kind: 'solution',
    erratum: 4110,
    reason: 'the source\'s answer drawing for the dehydration of ethanol prints a plus sign before its arrow with nothing after it; the model answer keeps the image and adds one sentence naming the flaw, with a Source note after the block (the 9.2 drawing-flaw rule)',
  },
  {
    page: 'content/physical-sciences/chemistry/20-organic-chemistry/03-aldehydes-ketones-carboxylic-acids-and-esters.md',
    exercise: 'fs-idp71829088',
    kind: 'solution',
    erratum: 4113,
    reason: 'the source\'s answer to the two-carbon ketone exercise reads "a ketone contains a group bonded to two additional carbon atoms" and never names the group; the model answer adds "carbonyl", with a Source note after the block',
  },
  {
    page: 'content/physical-sciences/chemistry/20-organic-chemistry/03-aldehydes-ketones-carboxylic-acids-and-esters.md',
    exercise: 'fs-idp40990752(b)',
    kind: 'solution',
    erratum: 4114,
    reason: 'the source\'s answer drawing for propionic acid and calcium carbonate draws the carbonate ion with three carbon–oxygen single bonds and no double bond; the model answer keeps the image and adds one sentence saying a carbonate ion has one double bond and two single bonds, with a Source note after the block (the 9.2 drawing-flaw rule)',
  },
  {
    page: 'content/physical-sciences/chemistry/20-organic-chemistry/04-amines-and-amides.md',
    exercise: 'fs-idp39423488',
    kind: 'solution',
    erratum: 4115,
    reason: 'the source\'s answer prints "+ Cl" for chlorine and "CH₃CH(Cl)H(Cl)CH₃" for the product of 2-butene and chlorine, and marks the carbon atoms that change by underlining; the model answer writes Cl₂ and CH₃CH(Cl)CH(Cl)CH₃ in full and names those carbon atoms in a sentence, with a Source note after the block',
  },
  {
    page: 'content/physical-sciences/chemistry/21-nuclear-chemistry/01-nuclear-structure-and-stability.md',
    exercise: 'fs-idp85198000#check',
    kind: 'key',
    erratum: 4137,
    sourcePrint: '6.0 × 10¹⁷',
    reason: 'the source\'s answer prints the density of the hydrogen nucleus as 6.0 × 10¹⁷ kg/m³, two figures, where its data (a diameter of 1.75 fm and the proton\'s mass) give three; the page keys 5.96 × 10¹⁷, with the standing figures Source note after the Check Your Learning\'s last item',
  },
  {
    page: 'content/physical-sciences/chemistry/21-nuclear-chemistry/01-nuclear-structure-and-stability.md',
    exercise: 'fs-idp47733552#check',
    kind: 'key',
    erratum: 4135,
    sourcePrint: '7.810',
    reason: 'the source\'s answer prints 7.810 MeV/nucleon for fluorine-19; the stem\'s atomic mass and the page\'s constants, carried unrounded, give 148.36 MeV and 7.808 MeV/nucleon (no atomic mass is fetched, so this is a correction and not a register row); the page keys 7.808, with a Source note after the item',
  },
  {
    page: 'content/physical-sciences/chemistry/21-nuclear-chemistry/01-nuclear-structure-and-stability.md',
    exercise: 'fs-idm96451808(c)',
    kind: 'key',
    erratum: 4136,
    reason: 'the source\'s answer lists ²⁰⁴Bi among the nuclei within the band of stability; the figure the stem names shows no stable nuclide at Z = 83, n = 121, and ²⁰⁴Bi is radioactive (IAEA Live Chart: half-life 11.22 h); the page keys "no", with a Source note after the item',
  },
  {
    page: 'content/physical-sciences/chemistry/21-nuclear-chemistry/02-nuclear-equations.md',
    exercise: 'fs-idp74968928(a)',
    kind: 'key',
    erratum: 4134,
    sourcePrint: '148.8',
    reason: 'the source\'s answer prints 148.8 MeV per atom for fluorine-19, which no route from the stem\'s data reaches and which contradicts its own part (b), 7.808 MeV/nucleon × 19; the page keys 148.4, with a Source note after the item',
  },
  {
    page: 'content/physical-sciences/chemistry/21-nuclear-chemistry/02-nuclear-equations.md',
    exercise: 'fs-idp225643904(b)',
    kind: 'key',
    erratum: 4133,
    sourcePrint: '¹⁴₇C + ¹₀n ⟶ ¹⁴₆C + ¹₁H',
    reason: 'the source\'s answer prints ¹⁴₇C + ¹₀n ⟶ ¹⁴₆C + ¹₁H, a carbon atom with nitrogen\'s atomic number, for the production of ¹⁴C from ¹⁴N; the page keys ¹⁴₇N + ¹₀n ⟶ ¹⁴₆C + ¹₁H, with a Source note after the item',
  },
  {
    page: 'content/physical-sciences/chemistry/21-nuclear-chemistry/03-radioactive-decay.md',
    exercise: 'fs-idp133528864#check',
    kind: 'key',
    erratum: 4172,
    sourcePrint: '3.7 × 10⁹',
    reason: 'the source\'s answer to the rubidium-strontium Check Your Learning of the rock-dating example prints 3.7 × 10⁹ y; the stem\'s masses (each Sr-87 atom once an Rb-87 atom, the two molar masses alike) and half-life, carried unrounded, give 3.8 × 10⁹ y; the page keys 3.8 × 10⁹, with a Source note after the item',
  },
  {
    page: 'content/physical-sciences/chemistry/21-nuclear-chemistry/03-radioactive-decay.md',
    exercise: 'fs-idp13838752',
    kind: 'solution',
    erratum: 4174,
    reason: 'the source\'s answer to the exercise on the types of radiation names the neutron by the letter η; the model answer writes n, the neutron\'s symbol in the table of particles of Section 21.2, with a Source note after the block',
  },
  {
    page: 'content/physical-sciences/chemistry/21-nuclear-chemistry/03-radioactive-decay.md',
    exercise: 'fs-idp50277600(a)',
    kind: 'key',
    erratum: 4175,
    sourcePrint: '¹₀n ⟶ ¹₁p + ⁰₊₁e',
    reason: 'the source\'s answer for the change in the nucleus on emission of a β particle prints ¹₀n ⟶ ¹₁p + ⁰₊₁e, the positron\'s charge, so the equation does not balance in atomic number (0 ⟶ 2); the page keys ¹₀n ⟶ ¹₁p + ⁰₋₁e, with a Source note after the item',
  },
  {
    page: 'content/physical-sciences/chemistry/21-nuclear-chemistry/03-radioactive-decay.md',
    exercise: 'fs-idp50277600(c)',
    kind: 'key',
    erratum: 4176,
    sourcePrint: '¹₁p + ⁰₋₁e ⟶ ¹₀p',
    reason: 'the source\'s answer for the change in the nucleus on capture of an electron prints ¹₀p, a proton symbol with the neutron\'s numbers, for the neutron; the page keys ¹₁p + ⁰₋₁e ⟶ ¹₀n, with a Source note after the item',
  },
  {
    page: 'content/physical-sciences/chemistry/21-nuclear-chemistry/03-radioactive-decay.md',
    exercise: 'fs-idp87827184',
    kind: 'solution',
    erratum: 4177,
    reason: 'the source\'s model answer to the half-life definition exercise gives the half-life of carbon-14 as 5770 years, three times, where this section gives 5730; the model answer prints 5730, with a Source note after the block',
  },
  {
    page: 'content/physical-sciences/chemistry/21-nuclear-chemistry/03-radioactive-decay.md',
    exercise: 'fs-idp18159360',
    kind: 'key',
    erratum: 4178,
    sourcePrint: '0.973',
    reason: 'the source\'s answer prints 0.973, from (1/2)^0.04 with the exponent 1000/24,000 rounded to 0.04; the stem\'s 24,000 y gives two figures, and (1/2)^(1000/24,000) = 0.9715 rounds to 0.97; the page keys 0.97, with the standing figures Source note after the item',
  },
  {
    page: 'content/physical-sciences/chemistry/21-nuclear-chemistry/03-radioactive-decay.md',
    exercise: 'fs-idp226288768',
    kind: 'solution',
    erratum: 4180,
    reason: 'the source\'s model answer to the plutonium-trapping exercise opens “c = 0”, a symbol this section never defines, and uses a half-life of ²³⁹Pu the stem does not state; the stem gives the half-life in parentheses and the model answer opens with what the stem\'s data give, with a Source note after the block',
  },
  {
    page: 'content/physical-sciences/chemistry/21-nuclear-chemistry/03-radioactive-decay.md',
    exercise: 'fs-idp168859936',
    kind: 'key',
    erratum: 4182,
    sourcePrint: '17.5',
    reason: 'the source\'s answer prints 17.5 MeV, which no route from the stem\'s masses reaches; the mass lost in the β⁺ process, 8.0246 − 8.0053 − 2(0.00055) = 0.0182 amu, gives 17.0 MeV with the constants the page adds in parentheses (no atomic mass is fetched, so this is a correction and not a register row); the page keys 17.0, with a Source note after the item',
  },
  {
    page: 'content/physical-sciences/chemistry/21-nuclear-chemistry/03-radioactive-decay.md',
    exercise: 'fs-idp92569456(b)',
    kind: 'key',
    erratum: 4183,
    sourcePrint: '⁸₅B ⟶ ⁸₄Be + ⁰₋₁e',
    reason: 'the source\'s answer for beryllium-8 and a positron prints ⁸₅B ⟶ ⁸₄Be + ⁰₋₁e, an electron for the positron, so the equation does not balance in atomic number (5 ⟶ 3); the page keys ⁸₅B ⟶ ⁸₄Be + ⁰₊₁e, with a Source note after the item',
  },
  {
    page: 'content/physical-sciences/chemistry/21-nuclear-chemistry/03-radioactive-decay.md',
    exercise: 'fs-idp92569456(c)',
    kind: 'key',
    erratum: 4184,
    key: '²³⁸₉₂U + ¹₀n ⟶ ²³⁹₉₃Np + ⁰₋₁e',
    sourcePrint: '²³⁸₉₂U + ¹₀n ⟶ ²³⁹₉₃Np + ⁰₋₁Np',
    reason: 'the source\'s answer to the first step of the neptunium-239 part prints the electron\'s symbol as “Np”, ²³⁸₉₂U + ¹₀n ⟶ ²³⁹₉₃Np + ⁰₋₁Np; the page keys ²³⁸₉₂U + ¹₀n ⟶ ²³⁹₉₃Np + ⁰₋₁e for that step, with a Source note after the item',
  },
  {
    page: 'content/physical-sciences/chemistry/21-nuclear-chemistry/05-uses-of-radioisotopes.md',
    exercise: 'fs-idp88874912(a)',
    kind: 'key',
    key: '¹³¹₅₃I ⟶ ¹³¹₅₄Xe + ⁰₋₁e',
    erratum: 4220,
    sourcePrint: '¹³³₅₃I ⟶ ¹³³₅₄Xe + ⁰₋₁e',
    reason: 'the source\'s answer to printed exercise 57(a) prints ¹³³₅₃I ⟶ ¹³³₅₄Xe + ⁰₋₁e, the decay of iodine-133, where the stem asks for the decay of iodine-131; the page keys ¹³¹₅₃I ⟶ ¹³¹₅₄Xe + ⁰₋₁e, with a Source note after the item',
  },
  {
    page: 'content/physical-sciences/chemistry/21-nuclear-chemistry/06-biological-effects-of-radiation.md',
    exercise: 'fs-idp14100336(a)',
    kind: 'key',
    key: '1.76\\times10^{10}',
    erratum: 4235,
    sourcePrint: '7.64 × 10⁹',
    reason: 'the source\'s answer to printed exercise 61(a) prints 7.64 × 10⁹ Bq for 2.234 g of thorium-229 (t½ = 7340 y); the stem\'s data, with the molar mass 229 g/mol the page adds, give 1.76 × 10¹⁰ Bq, and 7.64 × 10⁹ is that value divided by 2.303, log 2 used for ln 2; the page keys 1.76 × 10¹⁰, with the plural Source note after the exercise',
  },
  {
    page: 'content/physical-sciences/chemistry/21-nuclear-chemistry/06-biological-effects-of-radiation.md',
    exercise: 'fs-idp14100336(b)',
    kind: 'key',
    key: '0.475',
    erratum: 4235,
    sourcePrint: '2.06 × 10⁻²',
    reason: 'the source\'s answer to printed exercise 61(b) prints 2.06 × 10⁻² Ci, a further factor of ten from its own (a) divided by 3.7 × 10¹⁰ (0.2065); the stem\'s data give 1.76 × 10¹⁰ Bq, which is 0.475 Ci; the page keys 0.475, with the plural Source note after the exercise',
  },
  {
    page: 'content/math/calculus-volume-1/01-functions-and-graphs/03-trigonometric-functions.md',
    exercise: 'fs-id1170572171308',
    kind: 'solution',
    erratum: 4295,
    reason: 'the source solution to Checkpoint 1.21 prints its chain with every trigonometric function name dropped (1+θ = 1+θ/θ = … = θ); the page restores the names from the identity being proved, 1+cot²θ = csc²θ, with a Source note inside the self-check',
  },
  {
    page: 'content/math/calculus-volume-1/04-applications-of-derivatives/04-the-mean-value-theorem.md',
    exercise: 'fs-id1165042595286',
    kind: 'solution',
    erratum: 4351,
    reason: 'the source solution to the two-cars exercise (printed 191) is the one word "Yes"; the proof it asks for is printed under exercise 193 (solution fs-id1165042595447), whose own answer is not printed; the page gives that proof as the model answer of the self-check, with a Source note after it',
  },
  {
    page: 'content/math/calculus-volume-2/03-techniques-of-integration/05-other-strategies-for-integration.md',
    exercise: 'fs-id1165040757800',
    kind: 'key',
    key: '1273.37',
    erratum: 4489,
    reason: 'the source\'s answer to printed exercise 291 is 1276.14 for the area of the surface generated by revolving y = eˣ, 0 ≤ x ≤ 3, about the x-axis; the table formula gives π[u√(1+u²) + ln(u+√(1+u²))] from u = 1 to u = e³, which is 1273.37, and 1276.14 is that value with the lower limit\'s π ln(1+√2) left out; the page keys 1273.37, with a Source note after the item',
  },
  {
    page: 'content/math/calculus-volume-2/06-power-series/01-power-series-and-functions.md',
    exercise: 'fs-id1170572476611',
    kind: 'solution',
    erratum: 4760,
    reason: 'the source solution to printed exercise 43 shows only that the series converges for |x| < 1/r, which does not establish R = 1/r; the page\'s model answer adds that the series diverges for |x| > 1/r, with a Source note after it',
  },
  {
    page: 'content/math/calculus-volume-2/06-power-series/01-power-series-and-functions.md',
    exercise: 'fs-id1170572176149',
    kind: 'solution',
    erratum: 4758,
    reason: 'the source solution to printed exercise 49 writes the even series with the subscripts and exponents 2n+1, the terms that are zero here; the page\'s model answer writes 2n, with a Source note after it',
  },
  {
    page: 'content/math/calculus-volume-3/03-vector-valued-functions/02-calculus-of-vector-valued-functions.md',
    exercise: 'fs-id1169736976861',
    kind: 'solution',
    erratum: 4944,
    reason: 'the source solution to printed exercise 73 sets v(t)·v(t) equal to the speed k; the dot product of a vector with itself is the square of its magnitude, so the page\'s model answer writes k², with a Source note after it',
  },
  {
    page: 'content/math/calculus-volume-3/04-differentiation-of-functions-of-several-variables/04-tangent-planes-and-linear-approximations.md',
    exercise: 'fs-id1167794046716',
    kind: 'solution',
    erratum: 5016,
    reason: 'the source solution to printed exercise 193 stops at Δz = 2xΔx + 3Δy + (Δx)², short of the form its own question asks for, and never names ε₁ or ε₂; the page\'s model answer keeps the source\'s solution whole and adds one sentence that writes it in that form with ε₁ = Δx and ε₂ = 0',
  },
  {
    page: 'content/physical-sciences/physics-1/02-vectors/02-coordinate-systems-and-components-of-a-vector.md',
    exercise: 'fs-id1167132612418',
    kind: 'key',
    itemType: 'fillin',
    erratum: 5420,
    key: '\\langle -17,-10\\rangle',
    sourceName: 'F',
    reason: 'the answer to Problem 37 letters its fifth vector "f. F", and the figure in the stem names that vector E and shows no F; the components are the same (−17.32, −10.00), so the item asks for E and keys them at two significant figures',
  },
  {
    page: 'content/physical-sciences/physics-1/02-vectors/02-coordinate-systems-and-components-of-a-vector.md',
    exercise: 'fs-id1167132303332',
    kind: 'key',
    itemType: 'fillin',
    erratum: 5421,
    key: '3.291',
    sourcePrint: '3.290',
    reason: 'the answer to Problem 43 prints P₂(−1.900 m, 3.290 m); 3.800 sin(2π/3) = 3.2909, which is 3.291 at the four figures the answer prints, so the y-coordinate fill-in keys 3.291',
  },
  {
    page: 'content/physical-sciences/physics-1/02-vectors/02-coordinate-systems-and-components-of-a-vector.md',
    exercise: 'fs-id1167132319658',
    kind: 'key',
    itemType: 'fillin',
    erratum: 5422,
    key: '5.176',
    sourcePrint: '1.647π',
    reason: 'the answer to Problem 45 prints 1.647π for the angle of A(2.00 m, −4.00 m); 2π − arctan 2 = 5.1760 = 1.6476π, which rounds to 1.648π, so the angle fill-in keys 5.176 rad where 1.647π is 5.174',
  },
  {
    page: 'content/physical-sciences/physics-1/02-vectors/01-scalars-and-vectors.md',
    exercise: 'fs-id1167132352997',
    kind: 'key',
    itemType: 'fillin',
    erratum: 5423,
    key: '\\left|A-B\\right|',
    sourcePrint: 'zero',
    reason: 'the answer to Conceptual Question 5 gives the minimum magnitude of the resultant of two vectors as "zero"; for two given magnitudes the resultant is smallest when the vectors are antiparallel, |A − B|, and that is zero only when the magnitudes are equal, as the module\'s next keyed answer says (two vectors of different magnitudes cannot add to zero), so the minimum-magnitude fill-in keys |A − B|',
  },
  {
    page: 'content/physical-sciences/physics-1/02-vectors/03-algebra-of-vectors.md',
    exercise: 'fs-id1167132465129',
    kind: 'key',
    itemType: 'fillin',
    erratum: 5465,
    key: '-12',
    sourcePrint: '12.278',
    reason: 'the answer to Problem 61(a) prints R_B = (12.278 î + 7.089 ĵ + 2.500 k̂) km; the Boeing moves 30° north of west, so with x to the east its x-component is −(2.500/tan 10°) cos 30° = −12.279 km, and the source\'s own part (b), 23.131 km, needs the negative value, so the fill-in for that component keys −12 at two significant figures',
  },
  {
    page: 'content/physical-sciences/physics-1/03-motion-along-a-straight-line/05-free-fall.md',
    exercise: 'fs-id1168325780878(b)',
    kind: 'key',
    itemType: 'fillin',
    erratum: 5531,
    key: '6.10',
    sourcePrint: '6.09',
    reason: 'the answer to Problem 77(b) prints 6.09 s; the rock takes √(2(250)/9.80) = 7.143 s to fall, the sound 250/335.0 = 0.746 s to arrive, and the tourist 0.300 s to react, which leaves 6.097 s, so the fill-in keys 6.10 at three significant figures',
  },
  {
    page: 'content/physical-sciences/physics-1/03-motion-along-a-straight-line/06-finding-velocity-and-displacement-from-acceleration.md',
    exercise: 'fs-id1168054988599(a)',
    kind: 'key',
    itemType: 'fillin',
    erratum: 5532,
    key: '-1.5',
    sourcePrint: '1.5',
    reason: 'the answer to Problem 81(a) prints 1.5 m/s² for the acceleration between 5.0 s and 11.0 s; the velocity the stem gives there, 16.0 − 1.5(t − 5.0), has the derivative −1.5, and the source\'s own part (b) integrates it as decreasing, so the fill-in for that interval keys −1.5',
  },
  {
    page: 'content/physical-sciences/physics-1/03-motion-along-a-straight-line/01-position-displacement-and-average-velocity.md',
    exercise: 'fs-id1168327144875',
    kind: 'solution',
    erratum: 5536,
    reason: 'Conceptual Question 1 asks for an example and says "Identify each quantity in your example specifically", and the source\'s sample gives the drive alone; the model answer carries that sample whole and adds three sentences that say what the distance traveled, the displacement, and the magnitude of the displacement are in it; a Source note on the page says so',
  },
  {
    page: 'content/physical-sciences/physics-1/03-motion-along-a-straight-line/05-free-fall.md',
    exercise: 'fs-id1168328296713',
    kind: 'solution',
    erratum: 5537,
    reason: 'the answer to Conceptual Question 21 ends its derivation "= −6(½gt²) = −6y"; its own expression for the fall on Earth is y = −½gt², so −6(½gt²) is 6y, and the model answer\'s last step says so; a Source note on the page says the step is not as printed',
  },
  {
    page: 'content/physical-sciences/physics-1/03-motion-along-a-straight-line/04-motion-with-constant-acceleration.md',
    exercise: 'fs-id1168327145366(c)',
    kind: 'solution',
    erratum: 5538,
    reason: 'the answer to Problem 53(c) works "½at² = 2.40 m/s² (12.0 s)² = 172.80 m", which drops the ½ it has just written (2.40 × 12.0² is 345.6); the model answer restores it, ½(2.40 m/s²)(12.0 s)² = 172.80 m; a Source note on the page says so',
  },
  {
    page: 'content/physical-sciences/physics-1/03-motion-along-a-straight-line/04-motion-with-constant-acceleration.md',
    exercise: 'fs-id1168329462605(b)',
    kind: 'solution',
    erratum: 5539,
    reason: 'the answer to Problem 55(b) lists as the knowns v = 30.0 cm/s and x = 1.80 cm alone, though the stem says the blood starts from rest and the source\'s sketch for part (a) lists the values at the start; the model answer adds v₀ = 0 cm/s and x₀ = 0 cm; a Source note on the page says so',
  },
  {
    page: 'content/physical-sciences/physics-1/03-motion-along-a-straight-line/04-motion-with-constant-acceleration.md',
    exercise: 'fs-id1168329462605(c)',
    kind: 'solution',
    erratum: 5541,
    reason: 'Problem 55(c) asks for the unknown, how the equation was chosen, the steps, and a check of the units, and the source answers "a = 250 cm/s², t = 0.12 s" alone; the model answer keeps the two results, the time as 0.120 s at the three figures of the data, and adds what the stem asks for: v² = v₀² + 2a(x − x₀) gives (30.0 cm/s)²/(2 × 1.80 cm) = 250 cm/s², and v = v₀ + at gives 30.0/250 = 0.120 s; a Source note on the page says the working was added',
  },
  {
    page: 'content/physical-sciences/physics-1/03-motion-along-a-straight-line/chapter-review.md',
    exercise: 'fs-id1168055478200(b)',
    kind: 'key',
    itemType: 'fillin',
    erratum: 5533,
    key: '7.9\\times10^{-8}',
    sourcePrint: '7.8 × 10⁻⁸',
    reason: 'the answer to Additional Problem 89(b) prints 7.8 × 10⁻⁸ s; the electron leaves the region at √((4.0 × 10⁵)² + 2(6.0 × 10¹²)(0.050)) = 8.718 × 10⁵ m/s, and (8.718 − 4.0) × 10⁵/(6.0 × 10¹²) = 7.86 × 10⁻⁸ s, so the fill-in keys 7.9 × 10⁻⁸ at two significant figures',
  },
  {
    page: 'content/physical-sciences/physics-1/03-motion-along-a-straight-line/chapter-review.md',
    exercise: 'fs-id1168055388728(c)',
    kind: 'key',
    itemType: 'fillin',
    erratum: 5534,
    key: '2880',
    sourcePrint: '2874.28',
    reason: 'the answer to Additional Problem 103(c) prints 2874.28 m/s², worked from the two speeds already rounded to 5.42 m/s and 4.64 m/s; unrounded, (5.4222 + 4.6433)/(3.50 × 10⁻³) = 2875.8 m/s², which is 2880 at three significant figures, so the fill-in keys 2880',
  },
  {
    page: 'content/physical-sciences/physics-1/03-motion-along-a-straight-line/chapter-review.md',
    exercise: 'fs-id1168055309639(c)',
    kind: 'key',
    itemType: 'fillin',
    erratum: 5535,
    key: '33.4',
    sourcePrint: '−33.3',
    reason: 'the answer to Additional Problem 109(c) prints −33.3 m for a distance; the fall from 75.0 m takes 3.912 s, and 75.0 − 4.90(2.912)² = 33.4 m is what is left for its last second, so the fill-in keys 33.4',
  },
  {
    page: 'content/physical-sciences/physics-1/04-motion-in-two-and-three-dimensions/03-projectile-motion.md',
    exercise: 'fs-id1165167599002(d)',
    kind: 'key',
    itemType: 'fillin',
    erratum: 5917,
    key: '46.7',
    sourcePrint: '46.8',
    reason: 'the answer to Check Your Understanding 4.3(d) prints 46.8 m/s, worked from the vertical component already rounded to 44.3 m/s; √(15.0² + 2(9.80)(100.0)) = 46.74 m/s, so the fill-in for the magnitude keys 46.7',
  },
  {
    page: 'content/physical-sciences/physics-1/04-motion-in-two-and-three-dimensions/03-projectile-motion.md',
    exercise: 'fs-id1165166622226(a)',
    kind: 'key',
    itemType: 'fillin',
    erratum: 5918,
    key: '5610',
    sourcePrint: '5619',
    reason: 'the answer to Problem 37(a) prints 5619 m, worked from 439 m/s and 12.8 s, both rounded; unrounded, 438.89 × 12.778 = 5608 m, which is 5610 at three significant figures, so the fill-in keys 5610',
  },
  {
    page: 'content/physical-sciences/physics-1/04-motion-in-two-and-three-dimensions/03-projectile-motion.md',
    exercise: 'fs-id1165168033133(b)',
    kind: 'key',
    itemType: 'fillin',
    erratum: 5919,
    key: '44',
    sourcePrint: '43.2',
    reason: 'the answer to Problem 45(b) prints 43.2 m, worked from 18 m/s and 2.4 s, both rounded; unrounded, 18.054 × 2.4448 = 44.1 m, so the fill-in keys 44',
  },
  {
    page: 'content/physical-sciences/physics-1/04-motion-in-two-and-three-dimensions/03-projectile-motion.md',
    exercise: 'fs-id1165168033133(e)',
    kind: 'key',
    itemType: 'fillin',
    erratum: 5920,
    key: '17',
    sourcePrint: '17.6',
    reason: 'the answer to Problem 45(e) prints y = 17.6 m at 4.0 s, worked from a vertical velocity rounded to 24 m/s; unrounded, 23.959(4.0) − 4.90(4.0)² = 17.4 m, so the fill-in for that time keys 17',
  },
  {
    page: 'content/physical-sciences/physics-1/04-motion-in-two-and-three-dimensions/03-projectile-motion.md',
    exercise: 'fs-id1165168033133(e)',
    kind: 'key',
    itemType: 'fillin',
    erratum: 5921,
    key: '-33',
    sourcePrint: '−32.4',
    reason: 'the answer to Problem 45(e) prints y = −32.4 m at 6.0 s, worked from a vertical velocity rounded to 24 m/s; unrounded, 23.959(6.0) − 4.90(6.0)² = −32.6 m, so the fill-in for that time keys −33',
  },
  {
    page: 'content/physical-sciences/physics-1/04-motion-in-two-and-three-dimensions/03-projectile-motion.md',
    exercise: 'fs-id1165166779111(a)',
    kind: 'key',
    itemType: 'fillin',
    erratum: 5922,
    key: '0.43',
    reason: 'the answer to Problem 51(a) prints two speeds, "y = 2.9 m/s" and "y = 3.3 m/s", and no height; (3.333 sin 60°)²/(2 × 9.80) = 0.425 m, so the fill-in keys 0.43',
  },
  {
    page: 'content/physical-sciences/physics-1/04-motion-in-two-and-three-dimensions/03-projectile-motion.md',
    exercise: 'fs-id1165166779111(b)',
    kind: 'key',
    itemType: 'fillin',
    erratum: 5923,
    key: '64',
    sourcePrint: '65.5',
    reason: 'the answer to Problem 51(b) prints 65.5°, worked from 12.0 km/h rounded to 3.3 m/s; unrounded, sin θ = √(2(9.80)(0.46))/3.333 = 0.9008 and θ = 64.3°, so the fill-in keys 64',
  },
  {
    page: 'content/physical-sciences/physics-1/04-motion-in-two-and-three-dimensions/03-projectile-motion.md',
    exercise: 'fs-id1165166481497(a)',
    kind: 'key',
    itemType: 'fillin',
    erratum: 5924,
    key: '15',
    sourcePrint: '15.6',
    reason: 'the answer to Problem 59(a) prints 15.6°, worked from a time rounded to 1.1 s; the receiver takes 10.0/9.4 = 1.064 s, so sin θ = 9.80(1.064)/(2 × 20.0) = 0.2606 and θ = 15.1°, and the fill-in keys 15',
  },
  {
    page: 'content/physical-sciences/physics-1/04-motion-in-two-and-three-dimensions/04-uniform-and-nonuniform-circular-motion.md',
    exercise: 'fs-id1165169065802',
    kind: 'key',
    itemType: 'fillin',
    erratum: 5925,
    key: '1.133\\times10^{-2}',
    sourcePrint: '1.135 × 10⁻²',
    reason: 'the answer to Problem 65 prints 1.135 × 10⁻² m/s², worked from a period rounded to 1.94 × 10⁷ s; with 224.7 days = 1.9414 × 10⁷ s, 4π²(1.082 × 10¹¹)/T² = 1.133 × 10⁻² m/s², so the fill-in keys 1.133 × 10⁻²',
  },
  {
    page: 'content/physical-sciences/physics-1/04-motion-in-two-and-three-dimensions/04-uniform-and-nonuniform-circular-motion.md',
    exercise: 'fs-id1165168934860',
    kind: 'key',
    itemType: 'fillin',
    erratum: 5926,
    key: '142',
    sourcePrint: '144.',
    reason: 'the answer to Problem 67 prints 144. m/s², worked from a speed rounded to 3.8 m/s; at 6 revolutions per second, 0.100(12π)² = 142.1 m/s², so the fill-in keys 142',
  },
  {
    page: 'content/physical-sciences/physics-1/04-motion-in-two-and-three-dimensions/chapter-review.md',
    exercise: 'fs-id1165039309472',
    kind: 'key',
    itemType: 'fillin',
    erratum: 5927,
    key: '-2.1',
    sourcePrint: '−2.24',
    reason: 'the answer to Additional Problem 87 prints −2.24 m/s for the x-component of the velocity, worked from an angular speed rounded to 0.89 rad/s; unrounded it is −2.07 m/s, so the fill-in for x keys −2.1',
  },
  {
    page: 'content/physical-sciences/physics-1/04-motion-in-two-and-three-dimensions/chapter-review.md',
    exercise: 'fs-id1165039309472',
    kind: 'key',
    itemType: 'fillin',
    erratum: 5927,
    key: '-4.0',
    sourcePrint: '−3.87',
    reason: 'the answer to Additional Problem 87 prints −3.87 m/s for the y-component of the velocity, worked from an angular speed rounded to 0.89 rad/s; unrounded it is −3.97 m/s, so the fill-in for y keys −4.0',
  },
  {
    page: 'content/physical-sciences/physics-1/04-motion-in-two-and-three-dimensions/03-projectile-motion.md',
    exercise: 'fs-id1165167599002(c)',
    kind: 'solution',
    erratum: 5930,
    reason: 'the answer to Check Your Understanding 4.3(c) names the equations for the vertical motion by number, and the last number it gives belongs to the pair for horizontal motion; the model answer names the equations that are meant; a Source note on the page says so',
  },
  {
    page: 'content/physical-sciences/physics-1/04-motion-in-two-and-three-dimensions/05-relative-motion-in-one-and-two-dimensions.md',
    exercise: 'fs-id1165039267950',
    kind: 'solution',
    erratum: 5939,
    reason: 'Conceptual Question 13 asks why the player does not need to watch the ball, and the source\'s answer says only which reference frame he watches; the model answer carries the source\'s words and adds one sentence that gives the reason; a Source note on the page says so',
  },
  // Chapter 5 (Physics 1), December 27, 2026: the numbers are reserved, and the parent logs the errata at the close-out.
  {
    page: 'content/physical-sciences/physics-1/05-newtons-laws-of-motion/03-newtons-second-law.md',
    exercise: 'fs-id1165039507155',
    kind: 'key',
    itemType: 'fillin',
    erratum: 6378,
    key: '9.258',
    sourcePrint: '9.259',
    reason: 'the answer to Problem 25 prints 9.259 s, the sum of two times already rounded, 3.086 s and 6.173 s, the second worked from a speed rounded to 12.96 m/s; unrounded, √(2(20.00)/4.200) + 80.00/√(2(4.200)(20.00)) = 3.0861 + 6.1721 = 9.2582 s, so the fill-in keys 9.258',
  },
  {
    page: 'content/physical-sciences/physics-1/05-newtons-laws-of-motion/03-newtons-second-law.md',
    exercise: 'fs-id1165039466306',
    kind: 'key',
    itemType: 'fillin',
    erratum: 6379,
    key: '-7810',
    sourcePrint: '−7.80 × 10³',
    reason: 'the answer to Problem 35 prints −7.80 × 10³ N, worked from an acceleration rounded to −7.80 m/s²; 90.0 km/h is 25.0 m/s and −(25.0)²/(2 × 40.0) = −7.8125 m/s², so the net force on 1000.0 kg is −7812.5 N and the fill-in keys −7810 at three significant figures',
  },
  {
    page: 'content/physical-sciences/physics-1/05-newtons-laws-of-motion/04-mass-and-weight.md',
    exercise: 'fs-id1165036750933',
    kind: 'key',
    itemType: 'fillin',
    erratum: 6380,
    key: '2.7',
    sourcePrint: '2.78',
    reason: 'the answer to Check Your Understanding 5.6 prints 2.78 m/s², worked from the example’s mass rounded to 18 kg; 180/9.80 = 18.37 kg, and (230.0 − 180)/18.37 = 2.72 m/s², so the fill-in keys 2.7',
  },
  {
    page: 'content/physical-sciences/physics-1/05-newtons-laws-of-motion/04-mass-and-weight.md',
    exercise: 'fs-id1165038385707',
    kind: 'key',
    itemType: 'fillin',
    erratum: 6382,
    key: '499',
    sourcePrint: '497',
    reason: 'the answer to Problem 49 prints 497 N, which is the net force on the ball, 0.145(34.29)/0.0100 = 497.2 N; the glove also holds up the ball’s weight, 0.145(9.80) = 1.42 N, so its force is 498.7 N and the fill-in keys 499',
  },
  {
    page: 'content/physical-sciences/physics-1/05-newtons-laws-of-motion/06-common-forces.md',
    exercise: 'fs-id1165038204761(a)',
    kind: 'key',
    itemType: 'fillin',
    erratum: 6383,
    key: '0.11',
    sourcePrint: '65',
    reason: 'the answer to Problem 57 is scrambled, “a. 65 N b. 1.22 × 10⁴ m/s²”: part (a) asks an acceleration and gets a force, the mass of one team times it; 9(1365 − 1350)/(9(68 + 73)) = 0.106 m/s², so the fill-in keys 0.11',
  },
  {
    page: 'content/physical-sciences/physics-1/05-newtons-laws-of-motion/06-common-forces.md',
    exercise: 'fs-id1165038204761(b)',
    kind: 'key',
    itemType: 'fillin',
    erratum: 6383,
    key: '1.222\\times10^{4}',
    sourcePrint: '1.22 × 10⁴',
    reason: 'the answer to Problem 57 is scrambled, “a. 65 N b. 1.22 × 10⁴ m/s²”: part (b) asks a tension and gets an acceleration’s unit on the tension’s number; 9(1350) + 9(68)(0.10638) = 12,215 N, which is 1.222 × 10⁴ at the four figures the sum keeps, so the fill-in keys that in newtons',
  },
  {
    page: 'content/physical-sciences/physics-1/05-newtons-laws-of-motion/03-newtons-second-law.md',
    exercise: 'fs-id1165039487882(c)',
    kind: 'solution',
    erratum: 6391,
    reason: 'Problem 27(c) asks how the recoil of the vehicle would affect the measurement of the astronaut’s acceleration and then for a method that avoids it, and the source answers the method alone; the model answer carries that sentence whole and adds two, that the acceleration measured from the spaceship is the sum of the magnitudes of the two accelerations and that the mass worked out from it is too small, which is the source\'s own part (b) read for the question; a Source note in the answer says so',
  },
  {
    page: 'content/physical-sciences/physics-1/05-newtons-laws-of-motion/05-newtons-third-law.md',
    exercise: 'fs-id1165038378988(b)',
    kind: 'solution',
    erratum: 6394,
    reason: 'the answer to Problem 51(b) gives as the reason that the force on the ship is as large as the force on the shell only that it "is opposite the shell’s direction of motion", which is its direction; the model answer carries that sentence whole and adds one that names Newton’s third law; a Source note in the answer says so',
  },
  {
    page: 'content/physical-sciences/physics-1/05-newtons-laws-of-motion/chapter-review.md',
    exercise: 'fs-id1165039072013',
    kind: 'key',
    itemType: 'fillin',
    erratum: 6384,
    key: '5.8',
    sourcePrint: '5.90 kg',
    reason: 'the answer to Additional Problem 73 prints 5.90 kg; forces of 25 N and 45 N whose directions differ by 70° have the resultant √(25² + 45² + 2(25)(45) cos 70°) = 58.48 N, and 58.48/10.0 = 5.848 kg, so the fill-in keys 5.8',
  },
  {
    page: 'content/physical-sciences/physics-1/05-newtons-laws-of-motion/chapter-review.md',
    exercise: 'fs-id1165039439518(a)',
    kind: 'key',
    itemType: 'fillin',
    erratum: 6385,
    key: '\\frac{mv_0^{2}}{2x}',
    sourcePrint: 'F_net = m(v² − v₀²)/2x',
    reason: 'the answer to Additional Problem 77(a) keeps the final speed v, which the stem sets to zero (the car is stopped), and with v = 0 it is −mv₀²/2x, where the question asks a magnitude; the fill-in keys mv₀²/2x, and the source\'s own part (b), 2590 N, is that expression',
  },
  {
    page: 'content/physical-sciences/physics-1/05-newtons-laws-of-motion/chapter-review.md',
    exercise: 'fs-id1165039470594',
    kind: 'key',
    itemType: 'fillin',
    erratum: 6386,
    key: '2mk^{2}x^{3}',
    sourcePrint: 'F = 2mk²x²',
    reason: 'the answer to Additional Problem 83 finds a = 2kxv = 2kx(kx²) = 2k²x³ and then prints F = ma = 2mk²x²; m times its own acceleration is 2mk²x³, so the fill-in keys that',
  },
  {
    page: 'content/physical-sciences/physics-1/05-newtons-laws-of-motion/chapter-review.md',
    exercise: 'fs-id1165039464319(b)',
    kind: 'key',
    itemType: 'fillin',
    erratum: 6387,
    key: '599',
    sourcePrint: '601 N',
    reason: 'the answer to Additional Problem 95(b) prints 601 N, worked from the speed at release rounded to 14.1 m/s; unrounded, v² = 9.80(22.22)²/(22.22 + 2.20) = 198.1 m²/s² and 7.26(198.1)/(2 × 1.20) = 599.4 N, so the fill-in keys 599',
  },
  {
    page: 'content/physical-sciences/physics-1/05-newtons-laws-of-motion/chapter-review.md',
    exercise: 'fs-id1165039484259(d)',
    kind: 'key',
    itemType: 'fillin',
    erratum: 6392,
    key: '\\langle 18.1,10.9\\rangle',
    sourcePrint: '(18.1 î + 10.9 ĵ) m/s²',
    reason: 'the answer to Additional Problem 107(d) prints the velocity after 5.00 s in m/s², a misprint for m/s: its numbers are the acceleration (3.627, 2.176) m/s² times 5.00 s; the fill-in keys the source\'s own vector and closes with m/s',
  },
  // Chapter 6 (Physics 1), December 27, 2026: the numbers are reserved, and the parent logs the errata at the close-out.
  {
    page: 'content/physical-sciences/physics-1/06-applications-of-newtons-laws/01-solving-problems-with-newtons-laws.md',
    exercise: 'fs-id1165037223036(c)',
    kind: 'key',
    itemType: 'fillin',
    erratum: 6451,
    key: '244',
    sourcePrint: '245',
    reason: 'the answer to Problem 35(c) prints a ratio of 245, worked from an acceleration rounded to 2.40 × 10³ m/s²; unrounded, the average acceleration over the weight’s is v²/(2dg) = 110.0/0.450 = 244.4, so the fill-in keys 244',
  },
  {
    page: 'content/physical-sciences/physics-1/06-applications-of-newtons-laws/02-friction.md',
    exercise: 'fs-id1165037233270(b)',
    kind: 'key',
    itemType: 'fillin',
    erratum: 6452,
    key: '100',
    sourcePrint: '97.0 N',
    reason: 'the answer to Problem 47(b) prints 97.0 N, which is the coefficient of kinetic friction, 0.015, times 6468 N; the part asks the maximum force of friction, which takes the coefficient of static friction, 0.016: 0.016(10)(66.0)(9.80) = 103.5 N, so the fill-in keys 100 at two significant figures (part (a)’s 10.0 N comes from neither coefficient at its three figures, 10.3 N or 9.70 N; it rounds to the page’s 10)',
  },
  {
    page: 'content/physical-sciences/physics-1/06-applications-of-newtons-laws/02-friction.md',
    exercise: 'fs-id1165038191800(a)',
    kind: 'key',
    itemType: 'fillin',
    erratum: 6453,
    key: '510',
    sourcePrint: '512 N',
    reason: 'the answer to Problem 61(a) prints “272 N, 512 N” to a question that asks the tension first and the force of the feet second: the first number is the force and the second the tension; with N the weight 52.0(9.80) = 509.6 N, the force is 509.6/(cos 15°/tan 31° + sin 15°) = 273.0 N, which the source prints as 272, and the tension is 512.1 N, so the fill-in for the tension keys 510',
  },
  {
    page: 'content/physical-sciences/physics-1/06-applications-of-newtons-laws/02-friction.md',
    exercise: 'fs-id1165038191800(a)',
    kind: 'key',
    itemType: 'fillin',
    erratum: 6453,
    key: '270',
    sourcePrint: '272 N',
    reason: 'the answer to Problem 61(a) prints “272 N, 512 N” to a question that asks the tension first and the force of the feet second: the first number is the force and the second the tension; with N the weight 52.0(9.80) = 509.6 N, the force is 509.6/(cos 15°/tan 31° + sin 15°) = 273.0 N, which the source prints as 272, and the tension is 512.1 N, so the fill-in for the force keys 270',
  },
  {
    page: 'content/physical-sciences/physics-1/06-applications-of-newtons-laws/02-friction.md',
    exercise: 'fs-id1165037027752(c)',
    kind: 'solution',
    erratum: 6454,
    reason: 'Problem 49(c) asks both problems over for a truck with four-wheel drive, the maximum acceleration and whether the cabinet slips, and the source answers the second alone, “The cabinet will slip.”; the model answer carries that sentence and adds the working before it, 9.8 m/s² for the truck and at most 4.9 m/s² for the cabinet, and a comparison with the truck on two drive wheels after it; a Source note in the answer says so',
  },
  {
    page: 'content/physical-sciences/physics-1/06-applications-of-newtons-laws/02-friction.md',
    exercise: 'fs-id1165038010694',
    kind: 'solution',
    erratum: 6455,
    reason: 'Problem 53 asks to show that a = g(sin θ − μ_k cos θ), and the source prints three lines of equations, the last of them the result, with no step from the net force to it; the model answer carries the three lines and adds two sentences before them, on the axis with no acceleration and on the net force along the other; a Source note in the answer says so',
  },
  {
    page: 'content/physical-sciences/physics-1/06-applications-of-newtons-laws/03-centripetal-force.md',
    exercise: 'fs-id1165039087650(c)',
    kind: 'key',
    itemType: 'fillin',
    erratum: 6458,
    key: '0.0806',
    sourcePrint: '0.0807',
    reason: 'the answer to Problem 65(c) prints 0.0807 for the second force over the child’s weight, worked from the force rounded to 17.4 N; unrounded, 8.00(3.00 × 2π/60)²/9.80 = 0.08057, so the fill-in keys 0.0806',
  },
  {
    page: 'content/physical-sciences/physics-1/06-applications-of-newtons-laws/04-drag-force-and-terminal-speed.md',
    exercise: 'fs-id1165039434228',
    kind: 'solution',
    erratum: 6456,
    reason: 'Problem 85 asks to verify that the units of viscosity are kg/(m·s), and the source’s answer states the result where the units of F/(6πrv) are to be worked out; the model answer carries that answer whole and adds one sentence, that the newton is kg·m/s² and N/(m·m/s) is therefore kg/(m·s); a Source note in the answer says so',
  },
  {
    page: 'content/physical-sciences/physics-1/06-applications-of-newtons-laws/01-solving-problems-with-newtons-laws.md',
    exercise: 'fs-id1165036901084',
    kind: 'solution',
    erratum: 6462,
    reason: 'the answer to Problem 29 opens at “376 N pointing up”, with no subject; the model answer carries the source’s answer whole and adds the words before it, “The total force on the Achilles tendon is”, and a sentence that gives the magnitude at two significant figures, 380 N, as the fill-in beside it keys it; a Source note in the answer says so',
  },
  {
    page: 'content/physical-sciences/physics-1/06-applications-of-newtons-laws/chapter-review.md',
    exercise: 'fs-id1165039077028(c)',
    kind: 'key',
    itemType: 'fillin',
    erratum: 6463,
    key: '1060',
    sourcePrint: '1080 N',
    reason: 'the answer to Additional Problem 111(c) prints a reduced force of 1080 N, which is the 1200 N of its part (b) less 100.0 kg times 1.2 m/s², both rounded; unrounded, the force that balances the weight’s part along the plane and the kinetic friction is 980 sin 37.0° + 0.80 tan 37.0° (980 cos 37.0°) = 1.80(589.8) = 1061.6 N, so the fill-in keys 1060',
  },
  {
    page: 'content/physical-sciences/physics-1/06-applications-of-newtons-laws/chapter-review.md',
    exercise: 'fs-id1165035654187',
    kind: 'key',
    itemType: 'fillin',
    erratum: 6464,
    key: '0.22',
    sourcePrint: '0.21',
    reason: 'the answer to Additional Problem 119 prints 0.21, which is 5.0/23.5 = 0.213, the sine of the pan’s angle: the 23.5 cm is the length of the pan itself, from the pivot to the end that is raised, and the coefficient of static friction is the tangent, 5.0/√(23.5² − 5.0²) = 0.218, so the fill-in keys 0.22 and accepts 0.21',
  },
  {
    page: 'content/physical-sciences/physics-1/06-applications-of-newtons-laws/chapter-review.md',
    exercise: 'fs-id1165039416120(d)',
    kind: 'key',
    itemType: 'fillin',
    erratum: 6465,
    key: '10.2',
    sourcePrint: '10.1 s',
    reason: 'the answer to Challenge Problem 133(d) prints 10.1 s; from 98.0 m/s with 1520 − 490 = 1030 m to fall, x(t) = 107.15t − 100.0(1 − e^(−0.09146t)) reaches 1030 m at t = 10.18 s (at 10.1 s the skydiver has fallen 1022 m), so the fill-in keys 10.2 and accepts 10.1',
  },
  // Chapters 7 and 8 (Physics 1), December 27, 2026: the numbers are reserved, and the parent logs the errata at the close-out.
  {
    page: 'content/physical-sciences/physics-1/07-work-and-kinetic-energy/01-work.md',
    exercise: 'fs-id1165039434039(a)',
    kind: 'key',
    itemType: 'fillin',
    erratum: 6553,
    key: '2.31',
    sourcePrint: '2.32 kN',
    reason: 'the answer to Problem 39(a) prints a tension of 2.32 kN; the stem’s two spring constants give 204(4.88) + 111(16.7 − 4.88) = 995.5 + 1312.0 = 2307.5 N, so the fill-in keys 2.31 and accepts 2.32',
  },
  {
    page: 'content/physical-sciences/physics-1/07-work-and-kinetic-energy/01-work.md',
    exercise: 'fs-id1165039296456',
    kind: 'solution',
    erratum: 6556,
    reason: 'Conceptual Question 1 asks three things, the last of them how energy is changed in form without work, and the source’s answer ends at “no energy is transferred”; the model answer keeps the source’s words and adds one sentence that answers it; a Source note on the page says so',
  },
  {
    page: 'content/physical-sciences/physics-1/07-work-and-kinetic-energy/03-work-energy-theorem.md',
    exercise: 'fs-id1165036886605',
    kind: 'key',
    itemType: 'fillin',
    erratum: 6554,
    key: '0.24',
    sourcePrint: '0.25',
    reason: 'the answer to Problem 61 prints 0.25; the spring’s 14.4 J over the friction’s (3.0)(9.80)(2.0) = 58.8 J is 0.2449, which the print rounded to 0.245 and then again, so the fill-in keys 0.24 and accepts 0.25',
  },
  {
    page: 'content/physical-sciences/physics-1/07-work-and-kinetic-energy/04-power.md',
    exercise: 'fs-id1165036763179(a)',
    kind: 'key',
    itemType: 'fillin',
    erratum: 6555,
    key: '223',
    sourcePrint: '224 s',
    reason: 'the answer to Problem 75(a) prints 224 s; the work is 1.50 × 10⁵ kg times ½(250)² + 9.80(12,000) = 148,850 m²/s², or 2.2328 × 10¹⁰ J, which 100 MW does in 223.3 s, so the fill-in keys 223 and accepts 224',
  },
  {
    page: 'content/physical-sciences/physics-1/08-potential-energy-and-conservation-of-energy/01-potential-energy-of-a-system.md',
    exercise: 'fs-id1165039237492',
    kind: 'solution',
    erratum: 6558,
    reason: 'the answer to Check Your Understanding 8.4 gives no reply to the question on the speed at point B, and its reason speaks of a downward force that pulls the mass down, where the example releases the block from rest; the model answer gives both replies, with the reason from the balance of energies; a Source note on the page says so',
  },
  {
    page: 'content/physical-sciences/physics-1/08-potential-energy-and-conservation-of-energy/02-conservative-and-non-conservative-forces.md',
    exercise: 'fs-id1165035907249(c)',
    kind: 'key',
    itemType: 'fillin',
    erratum: 6557,
    key: '\\frac{12a}{x^{13}}-\\frac{6b}{x^{7}}',
    sourcePrint: '∼ x^{6}',
    reason: 'the answer to Problem 27(c) prints ∼ x⁶; the force is minus the derivative of a/x¹² − b/x⁶, which is 12a/x¹³ − 6b/x⁷, no power of x alone, so the fill-in keys that expression',
  },
  {
    page: 'content/physical-sciences/physics-1/08-potential-energy-and-conservation-of-energy/04-potential-energy-diagrams-and-stability.md',
    exercise: 'fs-id1165037046686(c)',
    kind: 'solution',
    erratum: 6559,
    reason: 'the answer to Problem 51(c) writes the velocity in its inequality as v, where the stem names it v with the subscript a; the model answer writes the subscript; a Source note on the page says so',
  },
  {
    page: 'content/physical-sciences/physics-1/08-potential-energy-and-conservation-of-energy/02-conservative-and-non-conservative-forces.md',
    exercise: 'fs-id1165039277023',
    kind: 'solution',
    erratum: 6560,
    reason: 'the answer to Conceptual Question 7 says only that a non-conservative force takes energy away from the system; such a force can add energy too, as a push does, and what marks it is that its work depends on the path; the model answer keeps the source’s sentence and adds one that says so; a Source note on the page says so',
  },
  {
    page: 'content/physical-sciences/physics-1/08-potential-energy-and-conservation-of-energy/03-conservation-of-energy.md',
    exercise: 'fs-id1165037215522',
    kind: 'solution',
    erratum: 6561,
    reason: 'the answer on “E = K + U constant is a special case of the work-energy theorem” makes the condition that no non-conservative forces act on the object; such a force may act and do no work, as the normal force does, so the model answer writes that the non-conservative forces do no work; a Source note on the page says so',
  },
  {
    page: 'content/physical-sciences/physics-1/07-work-and-kinetic-energy/chapter-review.md',
    exercise: 'fs-id1165038015692(d)',
    kind: 'solution',
    erratum: 6562,
    reason: 'the answer to Challenge Problem 107(d), which asks what the results say about air resistance, gives only the mileages of a resistance proportional to speed; the model answer keeps the source’s sentence and adds one that answers the question; a Source note on the page says so',
  },
  // Physics 1 Chapter 9 (December 28, 2026).
  {
    page: 'content/physical-sciences/physics-1/09-linear-momentum-and-collisions/03-conservation-of-linear-momentum.md',
    exercise: 'fs-id1167134815718',
    kind: 'solution',
    erratum: 6722,
    reason: 'the answer to Check Your Understanding 9.3 ends with the final velocity, 0.135 m/s to the left, and gives no reply to the question on its sign; the model answer keeps the source’s answer and adds a sentence that does: the momentum of the smaller cart, to the left, is larger in size than the first cart’s, so the sign is negative; a Source note on the page says so',
  },
  {
    page: 'content/physical-sciences/physics-1/09-linear-momentum-and-collisions/03-conservation-of-linear-momentum.md',
    exercise: 'fs-id1167131502254',
    kind: 'solution',
    erratum: 6723,
    reason: 'the answer to Check Your Understanding 9.4 finds the change of momentum of a ball that stops, +(1.4 kg·m/s) ĵ, and gives no reply to the question whether that is larger, smaller, or the same as with the bounce; the model answer adds a sentence that compares it with the one in the example: it is half as large; a Source note on the page says so',
  },
  {
    page: 'content/physical-sciences/physics-1/09-linear-momentum-and-collisions/03-conservation-of-linear-momentum.md',
    exercise: 'fs-id1167134946131',
    kind: 'solution',
    erratum: 6724,
    reason: 'the answer to Check Your Understanding 9.5 writes the impulse of friction as the change of momentum and does not state the additional condition that the question asks for; the model answer adds two sentences that do: the impulse of friction during the collision is small enough to neglect, or is known, and only then does the initial momentum give the final momentum; a Source note on the page says so',
  },
  {
    page: 'content/physical-sciences/physics-1/09-linear-momentum-and-collisions/03-conservation-of-linear-momentum.md',
    exercise: 'fs-id1167134591651',
    kind: 'solution',
    erratum: 6725,
    reason: 'the answer to Check Your Understanding 9.6 says that the impulse is the change in momentum multiplied by the time required for the change; the impulse is the average force multiplied by that time, and it equals the change in momentum, so the model answer’s first sentence says so; it also reads “the comet” for the misprint “the comment”; a Source note on the page says so',
  },
  {
    page: 'content/physical-sciences/physics-1/09-linear-momentum-and-collisions/04-types-of-collisions.md',
    exercise: 'fs-id1167134815837',
    kind: 'solution',
    erratum: 6726,
    reason: 'the answer to Check Your Understanding 9.7 says that the first puck misses the second and continues on at 2.5 m/s to the left; in the example the second puck is the one that moves before the collision, and the solution v₁,f = 0, v₂,f = 2.5 m/s leaves it moving, so the model answer exchanges the two; a Source note on the page says so',
  },
  {
    page: 'content/physical-sciences/physics-1/09-linear-momentum-and-collisions/04-types-of-collisions.md',
    exercise: 'fs-id1167131502676',
    kind: 'solution',
    erratum: 6727,
    reason: 'the answer to Check Your Understanding 9.8 says that with zero friction the car will continue to slide indefinitely; in the example the vehicle that slides, and whose skid gives the speed, is the truck, so the model answer says “the truck”; a Source note on the page says so',
  },
  {
    page: 'content/physical-sciences/physics-1/09-linear-momentum-and-collisions/05-collisions-in-multiple-dimensions.md',
    exercise: 'fs-id1167133324899',
    kind: 'solution',
    erratum: 6728,
    reason: 'the answer to Check Your Understanding 9.9 says that with initial velocities not at right angles the physical result would not change; the final velocity depends on the angle between them, and only the conservation of momentum in each direction stays, so the last sentence of the model answer says that; a Source note on the page says so',
  },
  {
    page: 'content/physical-sciences/physics-1/09-linear-momentum-and-collisions/05-collisions-in-multiple-dimensions.md',
    exercise: 'fs-id1167132239513',
    kind: 'solution',
    erratum: 6729,
    reason: 'the answer to Check Your Understanding 9.10 calls the number of moles the number of gas molecules and writes it N, calls the molar mass of air its molecular mass, prints 7.59 × 10¹ mol where (2500 × 6894.8)(0.011)/(8.31 × 300) is 7.61 × 10¹, and calls the 2.2 kg of air about 10 times less than the mass of the tank and safe to neglect, where it is between 6 and 7 times less, about 15 percent; it also gives no reply to the question how the solution method would change; the model answer corrects the five and adds a sentence on the method; a Source note on the page says so',
  },
  {
    page: 'content/physical-sciences/physics-1/09-linear-momentum-and-collisions/05-collisions-in-multiple-dimensions.md',
    exercise: 'fs-id1167132302338',
    kind: 'solution',
    erratum: 6730,
    reason: 'the answer to Conceptual Question 15 gives the angle, 90°, and no example, which the question asks for; the model answer keeps the source’s sentences and adds one, a projectile in flight without air resistance; a Source note on the page says so',
  },
  {
    page: 'content/physical-sciences/physics-1/09-linear-momentum-and-collisions/06-center-of-mass.md',
    exercise: 'fs-id1167134947596',
    kind: 'solution',
    erratum: 6731,
    reason: 'the answer to Check Your Understanding 9.11 computes 455 km and then puts the center of mass of the Sun, Earth, Moon system 4.6 km from the center of the Sun; the model answer’s last sentence prints the 455 km of the calculation; a Source note on the page says so',
  },
  {
    page: 'content/physical-sciences/physics-1/09-linear-momentum-and-collisions/07-rocket-propulsion.md',
    exercise: 'fs-id1167133451449',
    kind: 'solution',
    erratum: 6732,
    reason: 'the answer to Check Your Understanding 9.14 says that m is the mass of the rocket plus the initial mass of the fuel, and then writes m = m_R + m_g(t), which is the fuel remaining at the time t, so the model answer says “remaining”; it also adds a sentence on the example’s own use of dm_g/dt for the rate at which the gas is ejected, a positive number, where the two rates are equal in size and opposite in sign; a Source note on the page says so',
  },
  {
    page: 'content/physical-sciences/physics-1/09-linear-momentum-and-collisions/07-rocket-propulsion.md',
    exercise: 'fs-id1167133603524',
    kind: 'solution',
    erratum: 6733,
    reason: 'the answer to Conceptual Question 17 says that the thrust does not depend on the relative speeds of the gases and rocket; the thrust is the speed of the gases relative to the rocket times the rate at which they are ejected, and what it does not depend on is the speed of the rocket, so the model answer’s clause says that; a Source note on the page says so',
  },
  {
    page: 'content/physical-sciences/physics-1/09-linear-momentum-and-collisions/06-center-of-mass.md',
    exercise: 'fs-id1167134780700',
    kind: 'key',
    itemType: 'fillin',
    erratum: 6734,
    key: 'h-\\frac{m_1gt^{2}}{2(m_1+m_2)}',
    sourcePrint: 'h/2 − ¼gt²',
    reason: 'the answer to Problem 65 prints h/2 − ¼gt² for t < T; both particles start at the height h, and particle 1 alone has fallen, by ½gt², so the center of mass is at h − m₁gt²/(2(m₁ + m₂)); the source starts at h/2 and takes equal masses, which the stem does not say, so the fill-in for that interval keys the expression in the two masses',
  },
  {
    page: 'content/physical-sciences/physics-1/09-linear-momentum-and-collisions/06-center-of-mass.md',
    exercise: 'fs-id1167134780700',
    kind: 'key',
    itemType: 'fillin',
    erratum: 6734,
    key: 'h-\\frac{g\\left(m_1t^{2}+m_2(t-T)^{2}\\right)}{2(m_1+m_2)}',
    sourcePrint: 'h − ½gt² − ¼gT² + ½gtT',
    reason: 'the answer to Problem 65 prints h − ½gt² − ¼gT² + ½gtT for t ≥ T, which is the height of the center of mass of two equal masses; the stem names m₁ and m₂ and does not make them equal, and particle 2 has then fallen by ½g(t − T)², so the fill-in for that interval keys h − g(m₁t² + m₂(t − T)²)/(2(m₁ + m₂))',
  },
  {
    page: 'content/physical-sciences/physics-1/09-linear-momentum-and-collisions/06-center-of-mass.md',
    exercise: 'fs-id1167131507173(c)',
    kind: 'key',
    itemType: 'multiplechoice',
    erratum: 6735,
    key: 'no',
    sourcePrint: 'yes',
    reason: 'the answer to Problem 67(c) prints “yes, with R = (1/(m₁ + m₂))√(16m₁² + 4m₂²)”, which leaves out the cross term; the two particles turn at 2 and 3 rad/s, so the square of the distance from the origin has the term 16m₁m₂ cos(t − π/2) over (m₁ + m₂)² as well, and changes with time: the center of mass does not move in a circle, and the item keys no',
  },
  {
    page: 'content/physical-sciences/physics-1/09-linear-momentum-and-collisions/07-rocket-propulsion.md',
    exercise: 'fs-id1167132243654(a)',
    kind: 'key',
    itemType: 'fillin',
    erratum: 6736,
    key: '0.421',
    sourcePrint: '0.413',
    reason: 'the answer to Problem 77(a) prints 0.413 m/s, which is 10.0 ln(5.00/4.75) − (5.00/5.00)(0.100), with the velocity of the fluid relative to the squid; the item takes that velocity relative to the water, as its stem says, and (0.250(10.0) − 5.00(0.100))/4.75 = 0.421 m/s, so the fill-in keys 0.421',
  },
  {
    page: 'content/physical-sciences/physics-1/09-linear-momentum-and-collisions/07-rocket-propulsion.md',
    exercise: 'fs-id1167132243654(b)',
    kind: 'key',
    itemType: 'fillin',
    erratum: 6736,
    key: '0.105',
    sourcePrint: 'about 0.2 J',
    reason: 'the answer to Problem 77(b) prints about 0.2 J, the 5.00 N times the final speed times the 0.100 s; the squid starts from rest, and at a constant acceleration it moves ½(0.421)(0.100) = 0.02105 m, so the friction takes 0.105 J and the fill-in keys that',
  },
  {
    page: 'content/physical-sciences/physics-1/09-linear-momentum-and-collisions/07-rocket-propulsion.md',
    exercise: 'fs-id1167132616660',
    kind: 'key',
    itemType: 'fillin',
    erratum: 6737,
    key: '4.7',
    sourcePrint: '4.9 km/s',
    reason: 'the answer to Problem 81 prints 4.9 km/s, which is 200/ln(1250/1200), with the 50 kg of fuel not in the 1200 kg; the stem gives 1200 kg as the total rocket mass, and 200/ln(1200/1150) = 4.70 × 10³ m/s, so the fill-in keys 4.7',
  },
  {
    page: 'content/physical-sciences/physics-1/09-linear-momentum-and-collisions/chapter-review.md',
    exercise: 'fs-id1167132463268',
    kind: 'key',
    itemType: 'fillin',
    erratum: 6738,
    key: '\\frac{m^{2}g}{b}\\left(1-e^{-b\\tau/m}\\right)',
    sourcePrint: '(m²/b)g⃗(e^(−bτ/m) − 1)',
    reason: 'the answer to Additional Problem 90 integrates mg⃗e^(−bt/m) from 0 to τ and prints (m²/b)g⃗(e^(−bτ/m) − 1), whose sign is wrong: it points up, and the ball gains momentum downward; the integral is (m²/b)g⃗(1 − e^(−bτ/m)), so the fill-in, with downward as the positive direction, keys that size',
  },
  {
    page: 'content/physical-sciences/physics-1/09-linear-momentum-and-collisions/chapter-review.md',
    exercise: 'fs-id1167132273346',
    kind: 'key',
    itemType: 'fillin',
    erratum: 6739,
    key: '\\langle 0.71,-1.3\\rangle',
    sourcePrint: '(1.4 m/s) î − (1.7 m/s) ĵ',
    reason: 'the answer to Additional Problem 108 prints (1.4 î − 1.7 ĵ) m/s for ball 1 and (−2.8 î + 0.012 ĵ) m/s for ball 2; smooth balls exchange the components of their velocities along the line of centers, here (√3/2, ½), which are 1.7053 and −0.0124 m/s, and keep the others, so ball 1 has (0.712 î − 1.259 ĵ) m/s and its fill-in keys that at two significant figures',
  },
  {
    page: 'content/physical-sciences/physics-1/09-linear-momentum-and-collisions/chapter-review.md',
    exercise: 'fs-id1167132273346',
    kind: 'key',
    itemType: 'fillin',
    erratum: 6739,
    key: '0.088',
    sourcePrint: '−2.8',
    reason: 'the answer to Additional Problem 108 prints (1.4 î − 1.7 ĵ) m/s for ball 1 and (−2.8 î + 0.012 ĵ) m/s for ball 2; smooth balls exchange the components of their velocities along the line of centers, here (√3/2, ½), which are 1.7053 and −0.0124 m/s, and keep the others, so ball 2 has the x-component −1.4 + 1.7177(√3/2) = 0.0876 m/s, and its fill-in keys 0.088',
  },
  {
    page: 'content/physical-sciences/physics-1/09-linear-momentum-and-collisions/chapter-review.md',
    exercise: 'fs-id1167132273346',
    kind: 'key',
    itemType: 'fillin',
    erratum: 6739,
    key: '3.3',
    sourcePrint: '0.012',
    reason: 'the answer to Additional Problem 108 prints (1.4 î − 1.7 ĵ) m/s for ball 1 and (−2.8 î + 0.012 ĵ) m/s for ball 2; smooth balls exchange the components of their velocities along the line of centers, here (√3/2, ½), which are 1.7053 and −0.0124 m/s, and keep the others, so ball 2 has the y-component 2.4 + 1.7177(½) = 3.259 m/s, and its fill-in keys 3.3',
  },
  {
    page: 'content/physical-sciences/physics-1/09-linear-momentum-and-collisions/chapter-review.md',
    exercise: 'fs-id1167133717950',
    kind: 'key',
    itemType: 'fillin',
    erratum: 6740,
    key: '\\frac{\\pi}{8}',
    sourcePrint: '1/8',
    reason: 'the answer to Additional Problem 110 prints θ_cm = 1/8; one of eight equal slices is π/4 rad wide and its center of mass is on the line that halves it, at π/8 rad from an edge, so the fill-in for the angle keys π/8',
  },
  {
    page: 'content/physical-sciences/physics-1/09-linear-momentum-and-collisions/chapter-review.md',
    exercise: 'fs-id1167132201915',
    kind: 'solution',
    erratum: 6741,
    reason: 'the answer to Challenge Problem 116 prints “combining this equation with the conditions given above give v₁,ᵢ = v₁,ᵢ”; the model answer prints “gives”; a Source note on the page says so',
  },
  // The outside review of the whole book, December 24, 2026.
  {
    page: 'content/physical-sciences/chemistry/04-stoichiometry-of-chemical-reactions/04-reaction-yields.md',
    exercise: 'fs-idm49726752',
    kind: 'solution',
    erratum: 6125,
    reason: 'the outline says "Then compare the amount of Cr to the amount of acid present" after converting mol Cr to mol H3PO4; what is compared is the acid needed (0.50 mol) with the acid present (0.75 mol), and the printed step works only because the ratio is 1:1; the model answer and its check read "the amount of acid needed"',
  },
  {
    page: 'content/physical-sciences/chemistry/06-electronic-structure-and-periodic-properties-of-elements/03-development-of-quantum-theory.md',
    exercise: 'fs-idp68295120',
    kind: 'solution',
    erratum: 6138,
    reason: 'the source solution writes the magnetic quantum number as a bare "m"; the module’s symbol is m_l, and a bare m is the mass on the same page, so the model answer prints m_l',
  },
  {
    page: 'content/physical-sciences/chemistry/06-electronic-structure-and-periodic-properties-of-elements/03-development-of-quantum-theory.md',
    exercise: 'fs-idm24126560',
    kind: 'solution',
    erratum: 6139,
    reason: 'the source solution heads the last column of the table with "s"; its values, +1/2 and −1/2, are those of m_s, the module’s symbol for the spin quantum number, so the model answer’s table prints m_s',
  },
  {
    page: 'content/physical-sciences/chemistry/06-electronic-structure-and-periodic-properties-of-elements/04-electronic-structure-of-atoms-electron-configurations.md',
    exercise: 'fs-idp108900240',
    kind: 'solution',
    erratum: 6144,
    reason: 'the source solution prints only "The charge on the ion."; with 18 electrons given, the atomic number identifies the ion equally well, so the model answer names both and says why',
  },
  {
    page: 'content/physical-sciences/chemistry/07-chemical-bonding-and-molecular-geometry/04-formal-charges-and-resonance.md',
    exercise: 'fs-idp137881216(b)',
    kind: 'solution',
    erratum: 6152,
    reason: 'the stem asks for all possible resonance structures of SO₂ and the answer draws the two octet structures; the model answer adds a sentence on the third, with two double bonds and every formal charge zero',
  },
  {
    page: 'content/physical-sciences/chemistry/07-chemical-bonding-and-molecular-geometry/05-strengths-of-ionic-and-covalent-bonds.md',
    exercise: 'fs-idp12625232(a)',
    kind: 'solution',
    erratum: 6154,
    reason: 'the source solution says "the Ca radius loses the outermost energy level"; the atom loses it, so the model answer says that the Ca atom loses its outermost occupied energy level and that the outermost electrons left are in the n = 3 level',
  },
  {
    page: 'content/physical-sciences/chemistry/07-chemical-bonding-and-molecular-geometry/03-lewis-symbols-and-structures.md',
    exercise: 'fs-idp15556576(k)',
    kind: 'solution',
    erratum: 6150,
    reason: 'the source\'s answer drawing for C₂²⁺ leaves out the square brackets the module\'s procedure calls for; the drawing is given them and the model answer says so',
  },
  {
    page: 'content/physical-sciences/chemistry/09-gases/05-the-kinetic-molecular-theory.md',
    exercise: 'fs-idm150122880(g)',
    kind: 'key',
    erratum: 3245,
    sourcePrint: '270',
    reason: 'the stem prints liquid propane\'s density as 0.5005 g/L and the source answers "(g) 270 L" from it; the density is 0.5005 g/mL (NIST), so the page prints g/mL, and 40.0 gal × 3.7854 L/gal × 500.5 g/L ÷ 44.097 g/mol × 7 × 22.414 L/mol = 2.70 × 10⁵ L is keyed',
  },
  {
    page: 'content/physical-sciences/chemistry/09-gases/05-the-kinetic-molecular-theory.md',
    exercise: 'fs-idm178556768',
    kind: 'solution',
    erratum: 6179,
    reason: 'the answer says "there are a range of values of molecular speeds"; the model answer reads "there is a range"',
  },
  {
    page: 'content/physical-sciences/chemistry/10-liquids-and-solids/01-intermolecular-forces.md',
    exercise: 'fs-idm118983568#check',
    kind: 'solution',
    erratum: 6186,
    reason: 'the Check Your Learning answer says "methylamine possesses an −NH group"; methylamine is CH₃NH₂, as the stem prints it, so the model answer prints "an –NH₂ group"',
  },
  {
    page: 'content/physical-sciences/chemistry/10-liquids-and-solids/01-intermolecular-forces.md',
    exercise: 'fs-idp12526608',
    kind: 'solution',
    erratum: 6188,
    reason: 'the answer says "Water has stronger hydrogen bonds", as if H₂S had weaker ones; the module says hydrogen bonding needs H bonded to F, O, or N, so the model answer says that water molecules form hydrogen bonds and H₂S molecules, held by dipole-dipole and dispersion forces, do not',
  },
  {
    page: 'content/physical-sciences/chemistry/10-liquids-and-solids/03-phase-transitions.md',
    exercise: 'fs-idm202797040',
    kind: 'solution',
    erratum: 6194,
    reason: 'the answer says "The solution remains at 0 °C until all the ice is melted"; ice in liquid water is two phases of one substance, not a solution, so the model answer says "The mixture of ice and water"',
  },
  {
    page: 'content/physical-sciences/chemistry/10-liquids-and-solids/06-lattice-structures-in-crystalline-solids.md',
    exercise: 'fs-idp80497568',
    kind: 'solution',
    erratum: 6210,
    reason: 'the answer prints "Mg, 0.65; Li, 0.60", with no unit and the atoms\' symbols; the values are the radii of the ions in angstroms, so the model answer prints "Mg²⁺, 0.65 Å; Li⁺, 0.60 Å"',
  },
  {
    page: 'content/physical-sciences/chemistry/11-solutions-and-colloids/04-colligative-properties.md',
    exercise: 'fs-idp128725184',
    kind: 'solution',
    erratum: 6217,
    reason: 'the source answer calls the attractions between molecules "bonds", says that their "strength … is stronger", and calls the two-layer mixture a "heterogeneous region"; the model answer reads "the attractions between like molecules are stronger than the attractions between unlike molecules" and "a heterogeneous mixture"',
  },
  {
    page: 'content/physical-sciences/chemistry/12-kinetics/07-catalysis.md',
    exercise: 'fs-idm268031984(b)',
    kind: 'solution',
    erratum: 6235,
    reason: 'the source answer says only that NO is a catalyst for the same reason as in part (a); the model answer states that reason for NO (it reacts in the second step, is regenerated in the third, and is not used up), so that a learner can judge an explanation by it, with a Source note after the block',
  },
  {
    page: 'content/physical-sciences/chemistry/13-fundamental-equilibrium-concepts/02-equilibrium-constants.md',
    exercise: 'fs-idp194491952',
    kind: 'solution',
    erratum: 6237,
    reason: 'the source answer removes "the top … from the bottle"; the photograph the exercise names shows a sealed glass tube, so the model answer prints "if the container is open" and "escape from the container"',
  },
  {
    page: 'content/physical-sciences/chemistry/13-fundamental-equilibrium-concepts/02-equilibrium-constants.md',
    exercise: 'fs-idp110211104(c)',
    kind: 'solution',
    erratum: 6238,
    reason: 'the source answer prints the fragment "Q_c undefined proceeds left"; the model answer writes it as a sentence and adds the reason, that [SO3] = 0 puts zero in the denominator',
  },
  {
    page: 'content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md',
    exercise: 'fs-idp14208112(d)',
    kind: 'solution',
    erratum: 6264,
    reason: '15(d): the source\'s check compares x, the zinc ion concentration, with [OH⁻]; each Zn(OH)₂ releases two OH⁻, so the change is 2x and the check is 4.0 × 10⁻⁷%; the model answer prints 2x with the carried digits',
  },
  {
    page: 'content/physical-sciences/chemistry/16-thermodynamics/04-free-energy.md',
    exercise: 'fs-idm193107712',
    kind: 'key',
    key: '92',
    erratum: 6275,
    sourcePrint: '90',
    reason: 'the source prints 90 kJ/mol for the free energy of formation of S²⁻(aq), one figure; −RT ln(8 × 10⁻⁵¹) = 285.9 kJ/mol, which the one-figure constant fixes to a few tenths, and 285.9 − 39.5 − 2(77.1) = 92.2; the fill-in keys 92 (figures)',
  },
  {
    page: 'content/physical-sciences/chemistry/20-organic-chemistry/02-alcohols-and-ethers.md',
    exercise: 'fs-idm48177328#check',
    kind: 'key',
    erratum: 6334,
    reason: 'the source\'s answer prints the common name as "isopropylmethyl ether", the two branches run together, where the answers to its exercise on three ethers print "butyl ethyl ether", "ethyl propyl ether", and "methyl propyl ether"; the text-in keys "isopropyl methyl ether", and the grader takes the source\'s writing too, with a Source note after the item',
  },
  {
    page: 'content/physical-sciences/chemistry/20-organic-chemistry/02-alcohols-and-ethers.md',
    exercise: 'fs-idm20515632(c)',
    kind: 'key',
    erratum: 6336,
    reason: 'the source\'s answer prints "ethanediol" with no position numbers, where the section\'s body and drawing name 1,2-ethanediol and 1,1-ethanediol is another compound; the text-in keys 1,2-ethanediol and accepts the source\'s name, with a Source note after the item',
  },
  {
    page: 'content/physical-sciences/chemistry/14-acid-base-equilibria/03-relative-strengths-of-acids-and-bases.md',
    exercise: 'fs-idm117245456(a)',
    kind: 'solution',
    erratum: 6248,
    reason: 'the source answer says "higher electronegativity of the central ion"; sulfur and selenium are the central atoms of these ions, so the model answer says "central atom"',
  },
  {
    page: 'content/physical-sciences/chemistry/14-acid-base-equilibria/03-relative-strengths-of-acids-and-bases.md',
    exercise: 'fs-idm83972448(a)',
    kind: 'solution',
    erratum: 6249,
    reason: 'the source answer says "a greater release of hydrogen atoms"; an acid releases hydrogen ions, as the section body says, so the model answer says "hydrogen ions"',
  },
  {
    page: 'content/physical-sciences/chemistry/14-acid-base-equilibria/03-relative-strengths-of-acids-and-bases.md',
    exercise: 'fs-idm83972448(f)',
    kind: 'solution',
    erratum: 6249,
    reason: 'the source answer says "the oxidation state of the central ion"; bromine is the central atom, so the model answer says "central atom"',
  },
  {
    page: 'content/physical-sciences/chemistry/19-transition-metals-and-coordination-chemistry/02-coordination-chemistry-of-transition-metals.md',
    exercise: 'fs-idp151424672(f)',
    kind: 'solution',
    erratum: 4055,
    reason: 'the source\'s answer gives the coordination number and formula and lists no isomers, though the question asks for all isomers where appropriate; the model answer names the coordination isomers from the Isomerism in Complexes subsection\'s own text, with a Source note after the block',
  },
  {
    page: 'content/physical-sciences/chemistry/19-transition-metals-and-coordination-chemistry/01-occurrence-preparation-and-properties-of-transition-metals-and-their-compounds.md',
    exercise: 'fs-idm278997936(c)',
    kind: 'solution',
    erratum: 4045,
    reason: 'the source\'s answer writes the reaction of chromium(II) with chromate ion, CrO₄²⁻, where the question names dichromate ion, Cr₂O₇²⁻, in acid; the model answer is 6Cr²⁺ + Cr₂O₇²⁻ + 14H⁺ ⟶ 8Cr³⁺ + 7H₂O, with a Source note after the block',
  },
  {
    page: 'content/physical-sciences/chemistry/19-transition-metals-and-coordination-chemistry/02-coordination-chemistry-of-transition-metals.md',
    exercise: 'fs-idp74861776(b)',
    kind: 'solution',
    erratum: 4065,
    reason: 'the source\'s answer is "none"; NO can stand at an axial or an equatorial position of the trigonal bipyramid, so the complex has two geometric isomers, which the model answer names, with a Source note after the block',
  },
  {
    page: 'content/physical-sciences/chemistry/07-chemical-bonding-and-molecular-geometry/05-strengths-of-ionic-and-covalent-bonds.md',
    exercise: 'fs-idp28520976',
    kind: 'solution',
    erratum: 6157,
    reason: 'the source answer names the structure and gives no bond energies, which the question asks the reader to use; the model answer adds the two sums, 1444 kJ/mol and 1370 kJ/mol, with a Source note after the block',
  },
  {
    page: 'content/physical-sciences/chemistry/07-chemical-bonding-and-molecular-geometry/06-molecular-structure-and-polarity.md',
    exercise: 'fs-idp17356704#check',
    kind: 'solution',
    erratum: 6161,
    reason: 'the source answer says that any molecule with five electron pairs around the central atom, none of them lone pairs, is trigonal bipyramidal; the model answer opens with what a good answer must hold (five regions of electron density, no lone pairs) and prints the source\'s sentence as its sample',
  },
]);

/* ---- source side ---------------------------------------------------------- */

/** Text of a node with every subtree named in `excludedNames` left out. */
function textExcluding(node, excludedNames) {
  const parts = [];
  const visit = (candidate) => {
    if (typeof candidate === 'string') { parts.push(candidate); return; }
    if (excludedNames.includes(localName(candidate))) return;
    for (const child of candidate.children || []) visit(child);
  };
  visit(node);
  return parts.join(' ');
}

/** Text of a node with its enumerated option lists left out (a problem's
 * stem), or included (a solution that is itself a list). */
function proseOf(node, { withLists }) {
  const parts = [];
  const visit = (candidate) => {
    if (typeof candidate === 'string') { parts.push(candidate); return; }
    if (!withLists && localName(candidate) === 'list') return;
    for (const child of candidate.children || []) visit(child);
  };
  visit(node);
  return normalizeWhitespace(parts.join(' '));
}

/** Option and key text compared with every space removed: the source writes
 * `G<sub>1</sub>` (read as "G 1") where the page writes `G₁`, and `cis-trans`
 * where the page keeps the hyphen. Inline HTML on the page (`P<sub>O₂</sub>`
 * for the source's MathML "P O 2") is stripped first so a tag name never
 * leaks into the comparison. */
export const compact = (value) => normalizeText(String(value ?? '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, '');

/**
 * Which option a source `<solution>` names, as a 0-based index, or null when
 * the solution is prose. Three forms occur in the corpus: a bare letter
 * ("A"), a letter plus the option text ("C. The downstream cellular response
 * would be inhibited."), and the option text alone. A prose solution that
 * happens to start with the word "A" is not a letter: the letter form needs
 * either nothing after it or a restatement of the option it names.
 */
export function keyedOptionIndex(solution, options) {
  const several = keyedOptionIndices(solution);
  if (several) return several[0];
  const text = normalizeWhitespace(solution);
  const bare = text.match(/^([A-Ea-e])\s*[.:]?$/);
  if (bare) return bare[1].toUpperCase().charCodeAt(0) - 65;
  const byText = options.findIndex((option) => compact(option) === compact(text));
  if (byText !== -1) return byText;
  const lettered = text.match(/^([A-Ea-e])\s*[.:]\s+(.+)$/s);
  if (lettered) {
    const index = lettered[1].toUpperCase().charCodeAt(0) - 65;
    const option = options[index];
    if (option && tokenSimilarity(lettered[2], option) >= MATCH_FLOOR) return index;
  }
  return null;
}

/**
 * A solution that keys MORE than one option — "A and B.", "B, D", "A & C: …"
 * — as the 0-based indices it names, or null. Biology 2e prints a few of
 * these (m66597's parenchyma Visual Connection keys "A and B" against a
 * four-option list); a page must key exactly one option, so every such
 * exercise is a key-differs that needs an erratum and a DISCLOSED_DEVIATIONS
 * line. Without this the letter list read as prose and the gate never
 * compared the page's key at all.
 */
export function keyedOptionIndices(solution) {
  const text = normalizeWhitespace(solution);
  const several = text.match(/^([A-Ea-e])((?:\s*(?:,|and|&|\/)\s*[A-Ea-e])+)\s*(?:[.:]|$)/);
  if (!several) return null;
  const letters = [several[1], ...[...several[2].matchAll(/(?:,|and|&|\/)\s*([A-Ea-e])/g)].map((m) => m[1])];
  return letters.map((letter) => letter.toUpperCase().charCodeAt(0) - 65);
}

/** A glossary `<term>` and the spellings it licenses: "triacylglycerol (also,
 * triglyceride)" → both; "deoxyribonucleic acid (DNA)" → both. */
export function termAlternates(term) {
  const alternates = [];
  const base = term.replace(/\s*\(([^)]*)\)\s*/g, (_, inner) => {
    alternates.push(inner.replace(/^\s*also,?\s*/i, ''));
    return ' ';
  });
  alternates.unshift(base);
  return alternates.map((value) => normalizeWhitespace(value)).filter(Boolean);
}

export function readModule(xml) {
  const document = parseXml(xml);
  // Fill in the Blank exercises ride in their own `<section class="…">`
  // alongside Multiple Choice, Short Answer, and Critical Thinking — the
  // grouping is how the source tells the item TYPES apart, since a
  // `<problem>`/`<solution>` pair looks identical whichever type it is.
  const fillInTheBlankIds = new Set(
    descendants(document, (node) => localName(node) === 'section'
      && /fill-in-the-blank/.test(node.attributes.class || ''))
      .flatMap((section) => descendants(section, (node) => localName(node) === 'exercise'))
      .map((exercise) => exercise.attributes.id || '')
      .filter(Boolean),
  );
  const exercises = descendants(document, (node) => localName(node) === 'exercise').map((exercise) => {
    const problem = firstElement(exercise, 'problem');
    const solution = firstElement(exercise, 'solution');
    const list = problem ? descendants(problem, (node) => localName(node) === 'list')[0] : null;
    const options = list ? elementChildren(list, 'item').map((item) => normalizeWhitespace(textContent(item))) : [];
    const solutionText = solution ? proseOf(solution, { withLists: true }) : '';
    const problemText = problem ? proseOf(problem, { withLists: false }) : '';
    return {
      id: exercise.attributes.id || '',
      isFillInTheBlank: fillInTheBlankIds.has(exercise.attributes.id || ''),
      problem: problemText,
      // The numbers a fill-in judgment reads: the problem's, to tell a Try
      // It from the Example it shadows; the solution's, to confirm a key.
      problemValues: problem ? mathmlValues(problem) : [],
      problemShape: problem ? mathmlShape(problem) : [0, 0, 0, 0],
      solutionValues: solution ? mathmlValues(solution).concat(unitTotals(solutionText)) : [],
      solutionSpans: solution ? unitSpans(solutionText) : [],
      // A problem that shows a figure may be answered from a figure the page
      // draws differently (its own graph, its own fraction diagram), so its
      // solution cannot confirm the page's key.
      figure: problem ? descendants(problem, (node) => ['media', 'image'].includes(localName(node))).length > 0 : false,
      options,
      solution: solutionText,
      keyed: options.length ? keyedOptionIndex(solutionText, options) : null,
      keyedAll: options.length ? keyedOptionIndices(solutionText) : null,
    };
  }).filter((exercise) => exercise.problem);
  const glossary = descendants(document, (node) => localName(node) === 'definition')
    .map((definition) => normalizeWhitespace(textContent(firstElement(definition, 'term') || '')))
    .filter(Boolean)
    .flatMap(termAlternates)
    .map(compact);
  const terms = descendants(document, (node) => localName(node) === 'term')
    .map((term) => compact(textContent(term)))
    .filter(Boolean);
  const tables = descendants(document, (node) => localName(node) === 'table').map((table) => {
    const tgroup = firstElement(table, 'tgroup');
    if (!tgroup) return null;
    const rowsOf = (parent) => (parent
      ? elementChildren(parent, 'row').map((row) => elementChildren(row, 'entry')
        .map((entry) => normalizeWhitespace(textContent(entry))))
      : []);
    const headRows = rowsOf(firstElement(tgroup, 'thead'));
    // The table's caption rides as a spanning single-entry thead row; the
    // column headers are the LAST thead row (42 of the corpus's 64 tables
    // carry summary="", so @summary is never the title).
    const title = (headRows.find((row) => row.length === 1) || [''])[0];
    const header = headRows.length ? headRows[headRows.length - 1] : [];
    return { id: table.attributes.id || '', title, header, rows: rowsOf(firstElement(tgroup, 'tbody')) };
  }).filter((table) => table && table.rows.length);
  const summarySections = descendants(document, (node) => localName(node) === 'section'
    && (node.attributes.class || '') === 'summary');
  // The body's Check Your Understanding questions. A page item converted from
  // one of these has no source exercise, however much end-matter vocabulary it
  // shares: m58848 (§12.1) asks "what does a blue colony mean and why is it
  // blue?" in a body box and "what do blue colonies represent?" in its
  // Multiple Choice, and the body item was reported as a false key-differs
  // against the exercise.
  const checkQuestions = new Set(
    descendants(document, (node) => localName(node) === 'note'
      && /check-your-understanding/.test(node.attributes.class || ''))
      .flatMap((note) => descendants(note, (node) => localName(node) === 'item'))
      .map((item) => compact(textContent(item)))
      .filter(Boolean),
  );
  return {
    exercises,
    checkQuestions,
    glossary: new Set(glossary),
    terms: new Set(terms),
    tables,
    summary: summarySections.length
      ? ` ${normalizeText(summarySections.map((node) => textContent(node)).join(' '))} `
      : '',
    text: ` ${normalizeText(textContent(document))} `,
    // The module's prose with every exercise's apparatus removed — not just
    // its own `<solution>`, but every `<problem>` stem too, since a stem can
    // print the very word a DIFFERENT exercise keys (a Multiple Choice
    // distractor, a lettered option). Used only by the body-keys measurement
    // (tools/verify/measure-body-keys.mjs): `text` above is what `judgeTextin`
    // grades against today, and deliberately still includes solutions.
    // `bodyProse` keeps sentence punctuation (for reporting the closest
    // sentence); `bodyText` is its normalizeText form, padded for a
    // word-bounded search.
    bodyProse: normalizeWhitespace(textExcluding(document, ['problem', 'solution'])),
    bodyText: ` ${normalizeText(textExcluding(document, ['problem', 'solution']))} `,
  };
}

/* ---- page side ------------------------------------------------------------ */

/** A Source note inside a model answer that says the page added to the answer or changed it. */
const ANSWER_CHANGED_NOTE = /\*Source note:\*[^\n]*(?:\b(?:is|are|was|were) added\b|\bnot the one the source prints\b)/;
const SOURCE_NOTE_PARAGRAPH = /^[ \t]*\*Source note:\*[^\n]*(?:\n(?![ \t]*(?:\n|===))[^\n]+)*/m;
export function pageItems(markdown) {
  const items = [];
  // The source image each item is bound to ("the figure above"), by which a
  // lettered part that is only an image is told from its siblings.
  const figures = mediaBindings(markdown);
  const figureOf = (kind, sc) => figures.get(`${kind}:${sc.index}`) || '';
  // An item inside a `followup` is shown only once the item before the
  // wrapper is answered (layouts/shortcodes/followup.html); `conditionalUnwrapped`
  // asks for exactly that of some items.
  const followups = [...shortcodes(markdown, 'followup')];
  const held = (sc) => (followups.some((wrapper) => sc.index > wrapper.index && sc.index < wrapper.end) ? { followup: true } : {});
  for (const sc of shortcodes(markdown, 'multiplechoice')) {
    items.push({
      type: 'multiplechoice',
      ...held(sc),
      line: lineOf(markdown, sc.index),
      figure: figureOf('multiplechoice', sc),
      question: sc.params.question || '',
      answer: sc.params.answer || '',
      options: sc.inner.split('\n').map((line) => line.trim()).filter(Boolean),
    });
  }
  for (const sc of shortcodes(markdown, 'fillin')) {
    items.push({
      type: 'fillin',
      ...held(sc),
      line: lineOf(markdown, sc.index),
      figure: figureOf('fillin', sc),
      question: sc.params.question || '',
      answer: sc.params.answer || '',
      accept: sc.params.accept || '',
      form: sc.params.answerForm || '',
    });
  }
  for (const sc of shortcodes(markdown, 'textin')) {
    items.push({
      type: 'textin',
      ...held(sc),
      line: lineOf(markdown, sc.index),
      figure: figureOf('textin', sc),
      question: sc.params.question || '',
      answer: sc.params.answer || '',
      accept: sc.params.accept || '',
      form: sc.params.answerForm || '',
    });
  }
  for (const sc of shortcodes(markdown, 'sortbins')) {
    let config;
    // The lint names an unparseable config; here it is simply not a page item.
    try { config = parseSortbinsConfig(sc.inner.trim()); } catch { continue; }
    items.push({
      type: 'sortbins',
      line: lineOf(markdown, sc.index),
      question: sc.params.question || '',
      bins: config.bins,
      items: config.items,
    });
  }
  for (const sc of shortcodes(markdown, 'selfcheck')) {
    items.push({
      type: 'selfcheck',
      ...held(sc),
      line: lineOf(markdown, sc.index),
      figure: figureOf('selfcheck', sc),
      question: sc.params.question || '',
      // The optional ===CHECKS=== tail holds rubric checkpoints — clauses of
      // the model answer restated for self-marking. Judging reads the model
      // part only: the checkpoints repeat its words, and counting them twice
      // would distort phraseCoverage against the source solution.
      model: normalizeWhitespace(sc.inner.split(/^[ \t]*===CHECKS===[ \t]*$/m)[0]),
      // …and the same without its `*Source note:*` paragraphs, where it has
      // one: the page's own words about the answer, read apart in a Physics
      // unit (`judgeKeyedUnit`; 3.2's two, December 24, 2026).
      ...(SOURCE_NOTE_PARAGRAPH.test(sc.inner) ? { unnoted: normalizeWhitespace(sc.inner.split(/^[ \t]*===CHECKS===[ \t]*$/m)[0].replace(new RegExp(SOURCE_NOTE_PARAGRAPH.source, 'gm'), ' ')) } : {}),
      // The images the model answer shows, by file stem: a drawing the
      // source answers with is confirmed by the page showing that image.
      figures: [...sc.inner.matchAll(/\{\{<\s*mediafigure\b[^>]*?\bsrc="([^"]*)"/g)].map((match) => match[1].split('/').pop()),
    });
  }
  // Whether each item stands under `## Practice` (an exercise) or in the
  // body (a Check Your Learning): `unitFor`'s last tie-break between twins.
  const practiceAt = markdown.search(/^## Practice\s*$/m);
  if (practiceAt !== -1) {
    const practiceLine = lineOf(markdown, practiceAt);
    for (const item of items) item.practice = item.line > practiceLine;
  }
  return items;
}

const lineOf = (text, index) => text.slice(0, index).split('\n').length;

/** A page stem that is one of the module's Check Your Understanding questions
 * verbatim is a converted body question: it has no source exercise, whatever
 * end-matter stem it happens to resemble. */
const isCheckQuestion = (question, source) => Boolean(source.checkQuestions && source.checkQuestions.has(compact(question)));

export function bestExercise(question, exercises, options = []) {
  let best = null;
  for (const exercise of exercises) {
    const score = tokenSimilarity(question, exercise.problem);
    // Two source exercises can share a stem verbatim — m66559 (§24.2) asks
    // "Which of the following statements is true?" in both of its Visual
    // Connections. The stem alone cannot tell them apart and the first one
    // read used to win, so a page item's own option list breaks the tie.
    const tie = options.length && exercise.options.length
      ? tokenSimilarity(options.join(' '), exercise.options.join(' '))
      : 0;
    if (!best || score > best.score || (score === best.score && tie > best.tie)) {
      best = { score, tie, exercise };
    }
  }
  return best && best.score >= MATCH_FLOOR ? best.exercise : null;
}

/* ---- judgments ------------------------------------------------------------ */

/**
 * One multiplechoice against its source exercise. Returns
 *   { status: 'confirmed' }
 *   { status: 'unmatched' }                   no source exercise reads like it
 *                                             (an author-written item, or a
 *                                             math page's converted fill-in)
 *   { status: 'unkeyed' }                     the source prints NO solution at
 *                                             all — an unkeyed Short Answer,
 *                                             Critical Thinking, or lettered
 *                                             Critical Thinking question the
 *                                             page grades from the module's
 *                                             own sentence, table, or figure
 *                                             (docs/subjects/life-sciences.md, "Unkeyed
 *                                             source questions"); the ledger
 *                                             note and the blind solve are
 *                                             its readings, not this one
 *   { status: 'prose-key' }                   the source solution names no option
 *   { status: 'key-differs', detail }         page keys another option
 *   { status: 'options-differ', detail }      an option's wording differs
 */
export function judgeMultipleChoice(item, source, { partsNotOptions = false } = {}) {
  if (isCheckQuestion(item.question, source)) return { status: 'unmatched' };
  const exercise = bestExercise(item.question, source.exercises, item.options || []);
  if (!exercise) return { status: 'unmatched' };
  if (!normalizeWhitespace(exercise.solution)) return { status: 'unkeyed', exercise };
  if (exercise.keyed === null) return { status: 'prose-key', exercise };
  // A source list that shares no entry with the page's options is not this
  // item's option list: a math exercise's lettered PARTS ("a. lim … b. lim …",
  // Calculus Volume 1 Checkpoint 2.8) read as options, and its solution's
  // "a." as the key letter A. The page asks one part as its own multiple
  // choice, so the source names none of ITS options — a prose key, read by
  // the checker and the blind solve. Math pages only (`partsNotOptions`): on
  // a prose book the same shape is a multiple choice with every option
  // reworded, which stays a finding.
  const sourceOptionSet = new Set(exercise.options.map(compact));
  if (partsNotOptions && !(item.options || []).some((option) => sourceOptionSet.has(compact(option)))) {
    return { status: 'prose-key', exercise };
  }
  if (exercise.keyedAll && exercise.keyedAll.length > 1) {
    const letters = exercise.keyedAll.map((index) => String.fromCharCode(65 + index)).join(' and ');
    return {
      status: 'key-differs',
      exercise,
      detail: `source ${exercise.id} keys ${letters} (more than one option); page keys ${JSON.stringify(item.answer)}`,
    };
  }
  const sourceAnswer = exercise.options[exercise.keyed] || '';
  if (compact(sourceAnswer) !== compact(item.answer)) {
    return {
      status: 'key-differs',
      exercise,
      detail: `source ${exercise.id} keys ${String.fromCharCode(65 + exercise.keyed)} ${JSON.stringify(sourceAnswer)}; page keys ${JSON.stringify(item.answer)}`,
    };
  }
  // Order is free (a page may shuffle distractors); wording is not.
  const sorted = (options) => options.map(compact).sort();
  const pageOptions = sorted(item.options);
  const sourceOptions = sorted(exercise.options);
  const edited = pageOptions.length !== sourceOptions.length
    || pageOptions.some((option, index) => option !== sourceOptions[index]);
  if (edited) {
    return {
      status: 'options-differ',
      exercise,
      detail: `source ${exercise.id} options: ${exercise.options.join(' | ')}\n    page options:   ${item.options.join(' | ')}`,
    };
  }
  return { status: 'confirmed', exercise };
}

/**
 * Where a textin answer comes from: 'glossary' (a term or one of its
 * parenthetical spellings), 'glossary-completed' (the prompt's words around
 * the blank complete the term), 'term' (a bolded `<term>` in the body),
 * 'summary' (a phrase of the module's own summary section), 'body' (a phrase the module prints), or 'unsourced'.
 */
export function judgeTextin(item, source) {
  const answer = compact(item.answer);
  if (!answer) return { status: 'unsourced', detail: 'empty answer' };
  if (source.glossary.has(answer)) return { status: 'glossary' };
  const filled = compact(item.question.replace(/_{3,}/, ` ${item.answer} `));
  for (const term of source.glossary) {
    if (term.length > answer.length && term.includes(answer) && filled.includes(term)) {
      return { status: 'glossary-completed' };
    }
  }
  if (source.terms.has(answer)) return { status: 'term' };
  // The module summary is source-keyed prose one register above the
  // glossary: a summary-sentence cloze tests the concept, not the word.
  // Reported as its own provenance so coverage of summary-derived items is
  // visible; checked before 'body' only for the label — the summary is part
  // of the module text either way. (A summary-derived MULTIPLECHOICE stays
  // 'unmatched' by design: an author-written item resting on the ledger
  // reading and the blind solve.)
  if (source.summary.includes(` ${normalizeText(item.answer)} `)) return { status: 'summary' };
  if (source.text.includes(` ${normalizeText(item.answer)} `)) return { status: 'body' };
  // The grader folds a regular plural both ways, so a key the module prints
  // only in its other number is still printed ("clone" against "clones").
  // The fold also bridges markup that splits a plural: textContent joins
  // child nodes with a space, so "<term>plasmid</term>s" reads "plasmid s",
  // and the key "plasmids" is found as its folded "plasmid".
  for (const form of foldedForms(normalizeText(item.answer))) {
    if (source.text.includes(` ${form} `)) return { status: 'body' };
  }
  return { status: 'unsourced', detail: `${JSON.stringify(item.answer)} is not a glossary term, a bolded term, or a phrase the module prints` };
}

/**
 * Whether a textin's key (or one of its `accept` alternates) is recoverable
 * from a module's BODY prose alone (`source.bodyProse`/`bodyText` — every
 * exercise's `<problem>` and `<solution>` removed, so a Fill in the Blank's
 * own solution cannot vouch for its own key). Used for the Fill in the Blank
 * body-print gate (`unprintableFillInTheBlank`) and by
 * `tools/verify/measure-body-keys.mjs`'s corpus measurement.
 *
 * A form is "printed" when, after the runtime grader's own two-way plural
 * fold (`foldedForms`, assets/js/lib/text/check-text.mjs — a trailing
 * "s"/"es" added, or stripped from a regular-plural-shaped last word):
 *   - the compact key or an accept alternate is a substring of the compact
 *     body ("LD50" against a body that prints "LD<sub>50</sub>", which text
 *     extraction renders "LD 50" — compact strips the space either way);
 *   - OR every word of a multi-word key appears somewhere in the body,
 *     independently and in any order ("chlorophylls and carotenoids" against
 *     a body that lists the two pigments separately, in the other order,
 *     with unrelated text between them; "Protista and Monera" against a body
 *     that names both kingdoms in a longer list);
 *   - OR some body word starts with the key's own first characters, its last
 *     two dropped but never fewer than six kept ("bacilli" against a body
 *     that only ever prints "bacillus"; "epidemiology" against
 *     "epidemiological"; "aspergillomas" against "aspergilloma") — a
 *     same-root inflection a body-reading learner plainly recovers, checked
 *     only for a single-word key since a body "token" is one word.
 */
export function keyPrintedInBody(answer, accept, source) {
  const bodyCompact = compact(source.bodyProse ?? '');
  const candidates = [answer, ...String(accept || '').split('|')].filter(Boolean);
  for (const candidate of candidates) {
    const normalized = normalizeText(candidate);
    if (!normalized) continue;
    for (const form of [normalized, ...foldedForms(normalized)]) {
      if (bodyCompact.includes(compact(form))) return true;
    }
  }
  const words = normalizeText(answer).split(' ').filter(Boolean);
  if (words.length > 1 && words.every((word) => bodyCompact.includes(compact(word)))) return true;
  if (words.length === 1) {
    const [word] = words;
    const prefixLength = Math.min(word.length, Math.max(6, word.length - 2));
    const prefix = word.slice(0, prefixLength);
    const bodyWords = normalizeText(source.bodyProse ?? '').split(' ').filter(Boolean);
    if (prefix && bodyWords.some((token) => token.startsWith(prefix))) return true;
  }
  return false;
}

/**
 * A life-sciences `textin` matched (by the same stem-similarity `bestExercise`
 * every other judgment here uses) to one of its module's Fill in the Blank
 * exercises, whose key `keyPrintedInBody` cannot recover from the module's
 * body prose — see docs/subjects/life-sciences.md, "Text recall" ("A
 * `textin` key is printed in the module's BODY").
 * Returns the exercise it matched (to name in a failure), or null when the
 * item matches no Fill in the Blank exercise at all (an ordinary
 * `judgeTextin` case) or its key IS recoverable from the body.
 */
export function unprintableFillInTheBlank(item, source) {
  const fillInTheBlankExercises = source.exercises.filter((exercise) => exercise.isFillInTheBlank);
  if (!fillInTheBlankExercises.length) return null;
  const exercise = bestExercise(item.question, fillInTheBlankExercises);
  if (!exercise) return null;
  return keyPrintedInBody(item.answer, item.accept, source) ? null : exercise;
}

/**
 * A selfcheck model answer against the source solution its question matches:
 * 'verbatim', 'reworded' (coverage ≥ MODEL_COVERAGE_FLOOR), 'diverges',
 * 'unmatched' when no source exercise reads like the question, or 'unkeyed'
 * when the matched exercise carries no solution at all.
 *
 * 'unkeyed' is not a weaker 'unmatched': the QUESTION is transcribed from the
 * source and the match is real; what is absent is the answer. Biology keyed
 * every exercise, so this case could not arise; Microbiology keys its
 * multiple-choice, fill-in, true/false, and matching sets and prints no
 * answer for 224 of its 226 Short Answer and all 159 of its Critical Thinking
 * questions, whose model answers this project writes from the module's own
 * sentences under a policy the checker and the blind solve enforce instead.
 * Measuring such a model answer against an empty solution scores 0 and would
 * fail every one of them. (The book's Check Your Understanding questions are
 * not exercises at all — bulleted items inside a <note> — so readModule never
 * sees them and their self-checks report 'unmatched'.)
 */
/** A solution that says answers vary and then goes on to print a sample. */
// … and "There are many possible answers including: …" (Chemistry 18.10).
const VARYING_SAMPLE_RE = /^(?:(?:the )?(?:answers?|responses?) (?:may|will) vary\.|there are many possible answers,? including:?)\s+\S/i;
const OPEN_ANSWER_RE = /^(?:the )?(?:answers?|responses?) (?:is open|are open|will vary)(?: and will vary)?\.?$/i;

/** A solution that says, anywhere in it, that its answer is one of several a learner could give. */
const VARYING_EXERCISE_RE = /\b(?:answers?|responses?) (?:may|will) vary\b|\bother answers\b[^.]*\bpossible\b/i;

/**
 * The source's hedge over an answer it draws: "There are several sets of
 * answers; one is: (a) C₅H₁₂ [structure] …" (20.1's printed 1), "Answers
 * will vary", "There are many possible answers", "Other answers … are
 * possible". A drawing self-check under it takes the Sample-answer form
 * (docs/subjects/chemistry.md "Selfchecks", the "Answers will vary" form):
 * the criteria sentence, then "Sample answer:" and the source's drawing —
 * never a rubric of the sample's own details (20.1's checker: "a row of
 * five carbon atoms joined by single bonds" fails 2-methylbutane).
 */
export const HEDGED_ANSWER_RE = /\bthere are several (?:sets of )?(?:possible |correct )?answers\b|\b(?:answers?|responses?) (?:may|will) vary\b|\bmany possible answers\b|\bother answers\b[^.]*\bpossible\b/i;

/**
 * The switch of that rule (December 10, 2026, the chapter 20 readings).
 * Measured on every Chemistry page: the one hedged drawing of the whole
 * bundle is 20.1's printed 1, already in the form — 0 hits; on.
 */
export const HEDGED_DRAWING_SAMPLE_FORM_ON = true;

/**
 * A drawing self-check under a hedging source answer whose model answer is
 * not in the Sample-answer form: the detail of the failure, or null. `unit`
 * is the part's keyed unit; `units` every unit of the module (the hedge is
 * printed once, before part (a), and holds for every part of the exercise).
 */
export function hedgedDrawingWithoutSample(item, unit, units) {
  if (item.type !== 'selfcheck' || !(unit.answerMedia || []).length) return null;
  const answers = [unit.answerLead ?? '', unit.answer, ...units.filter((other) => other.group === unit.group && other !== unit).map((other) => other.answer)].join(' ');
  const hedge = HEDGED_ANSWER_RE.exec(answers);
  if (!hedge || /\bSample answer:/.test(String(item.model ?? ''))) return null;
  return `source ${unit.id}'s exercise hedges its drawn answer ("${hedge[0]}"), and the drawing self-check's model answer is not in the Sample-answer form — open with what every right answer has, then "Sample answer:" and the source's drawing; the rubric is the opening sentence's clauses, never the sample's own details (docs/subjects/chemistry.md "Selfchecks")`;
}

/**
 * A solution that opens as one case of several, without the words "answers
 * vary": "One example for NH₃ as a conjugate acid: …; as a conjugate base:
 * …" (14.1's [1]) — the playbook's "one possible case without the words".
 * Unlike VARYING_EXERCISE_RE its sentence IS the sample, and is carried.
 */
const ONE_CASE_RE = /^\s*one example (?:for|of)\b|\ban example is\b/i;

/**
 * A question that asks for one case of several by its own words: "Show by
 * suitable net ionic equations that each of the following species can act
 * as a Brønsted-Lowry acid" (14.1's [3]); "Illustrate with suitable
 * equations." (its [11]); an equation for "an appropriate acid". The
 * source's equation is one of many right ones: the sample form.
 */
const SUITABLE_ASK_RE = /\b(?:suitable|an appropriate)\b[^.?!]*\bequations?\b|\bequations?\b[^.?!]*\b(?:suitable|an appropriate)\b/i;

/** Whether an answer is one case of several, by its own words (ONE_CASE_RE) or the question's (SUITABLE_ASK_RE). */
export const oneCaseOfSeveral = (answer, question) => ONE_CASE_RE.test(String(answer ?? '')) || SUITABLE_ASK_RE.test(String(question ?? ''));

/**
 * The words a sample-form model answer changes in the source's answer —
 * `{ swaps?, edits? }` read on the sample alone (after "Sample answer:"),
 * so a correction inside it (14.1's H₂O(aq) printed H₂O(l), erratum 3678)
 * puts its `solution` deviation in use, and an undisclosed one fails, as in
 * a plain model answer.
 */
function sampleChanges(answer, model) {
  const sample = String(model ?? '').replace(/^.*?\bSample answer:\s*/s, '');
  const swaps = swappedWords(sample, answer);
  const edits = swappedWords(sample, answer, { all: true });
  return { ...(swaps.length ? { swaps } : {}), ...(edits.length ? { edits } : {}) };
}

/**
 * A question that asks for one of many correct answers by its own words:
 * "Write a set of quantum numbers for …"; "Identify a molecule with trigonal
 * bipyramidal molecular structure." (7.6); "… there may be more than one
 * correct answer …" (4.2); "Explain how you could experimentally determine
 * …" (1.1: a method, of which the source gives one). Added November 24,
 * 2026 with the fix pass that put those three in the sample-answer form.
 * "Identify at least two biologically important metals …" (19.2's chelation
 * Check Your Learning, source answer "Ca, Fe, Zn, and Cu"): December 10, 2026.
 */
const ASKS_FOR_A_SET_RE = /\bwrite a set of\b|\bidentify an? (?:molecule|compound|substance|element|ion)\b|\bmore than one correct answer\b|\bexplain how you could\b|\bidentify (?:two|three|four|\d+) sets of\b|\bidentify at least (?:one|two|three|four|\d+)\b/i;

/**
 * An answer that is two alternatives, either right: two comma lists of as
 * many members, " or " between them ("4 x , 7 x , −4 x , −6 x or −4 x , −7
 * x , 4 x , 6 x", 13.4's Example 1 Check Your Learning (c)).
 */
export function alternativeLists(answer) {
  const sides = String(answer ?? '').replace(/[.;]\s*$/, '').split(/\s+or\s+/);
  if (sides.length !== 2) return false;
  const [one, two] = sides.map((side) => side.split(/\s*,\s*/).map((member) => member.trim()).filter(Boolean));
  return one.length >= 2 && one.length === two.length && [...one, ...two].every((member) => member.split(/\s+/).length <= 3);
}

/** Whether a model answer carries a part's sample whole — its segment less any sentence that only says answers vary. */
function sampleCarried(segment, model) {
  const sample = segment.split(/(?<=[.!?])\s+/).filter((sentence) => !VARYING_EXERCISE_RE.test(sentence)).join(' ').trim();
  // The model's math read as it prints ("$-4x$" is the source's "−4 x").
  if (Boolean(sample) && Math.max(phraseCoverage(sample, model), phraseCoverage(sample, texAsText(model))) >= 0.95) return true;
  // A sample that is only the source's equation(s): each read as an
  // equation, since the source's "( a q )" is no word run of the page's
  // "(aq)" (14.1's [3]). Every equation the source prints, and nothing of
  // the sample but equations; a state changed is `sampleChanges`' to report.
  const theirs = answerEquations(sample);
  const own = String(model ?? '').replace(/^.*?\bSample answer:\s*/s, '');
  const ours = answerEquations(texAsText(own).replace(/\.\s*$/, ''));
  return theirs.length > 0 && theirs.length === ours.length && theirs.every((entry, index) => entry.canon === ours[index].canon)
    && !foldedPlain(sample.replace(/[^;,]*⟶[^;,]*|[^;,]*⇌[^;,]*/g, ' ')).trim();
}

/**
 * The lettered exercise whose LEAD-IN — its problem before part (a) — a
 * question reads like, or null. The self-check that carries a lettered
 * answer whole after one choice per part asks the lead-in alone
 * (docs/subjects/chemistry.md, "parts named by FORMULA": listing the parts
 * binds it to one), and 11.2's "What is the expected electrical
 * conductivity of the following solutions?" shares too few words with a
 * problem that prints four formulas after it for `bestExercise` to read it.
 */
export function leadInExercise(question, exercises) {
  let best = null;
  for (const exercise of exercises) {
    const at = exercise.problem.search(/\(a\)/);
    if (at <= 0 || !/\(b\)/.test(exercise.problem.slice(at))) continue;
    const score = tokenSimilarity(question, exercise.problem.slice(0, at));
    if (!best || score > best.score) best = { score, exercise };
  }
  return best && best.score >= MATCH_FLOOR ? best.exercise : null;
}

/** The words that name a part by its position on the page ("Stems"): "the previous item", "the item before the previous one", "the first item of this exercise", "the two previous items". */
const POSITION_WORDS = /\bthe\s+(?:item\s+before\s+the\s+previous\s+one|(?:(?:two|three)\s+)?previous\s+items?|(?:first|second|third|fourth|last)(?:\s+of\s+the\s+(?:two|three|four)\s+previous)?\s+items?(?:\s+of\s+this\s+exercise)?)\b/i;

/**
 * A model answer that is ONE mathematical statement and nothing else, read
 * as the characters it prints: `$|x^2-1|=|x-1|\cdot|x+1|<\varepsilon/3\cdot3=\varepsilon$`
 * is the source's "|x2−1|=|x−1|·|x+1|<ε/3·3=ε" (Calculus Volume 1,
 * Checkpoint 2.28: the line that completes a proof). The word matcher has
 * nothing to count there — its only "words" are the control words, which
 * the source's MathML does not print — so it called a verbatim line a 50%
 * departure (December 13, 2026). `null` for a model answer with any prose.
 * An integral sign prints as ∫ and a fraction prints no word of its own —
 * MathML's <mfrac> is its two parts — so `\int_a^b\tfrac{dx}{x}` reads
 * "∫abdxx" as the source does (Calculus Volume 1, Exercise 5.6's
 * fs-id1170572448465, December 20, 2026: "int" and "tfrac" left in made a
 * verbatim chain a 29% departure).
 */
const MATH_GLYPHS = { varepsilon: 'ε', epsilon: 'ε', delta: 'δ', cdot: '·', times: '×', le: '≤', leq: '≤', ge: '≥', geq: '≥', ne: '≠', neq: '≠', infty: '∞', to: '→', pm: '±', pi: 'π', theta: 'θ', int: '∫' };
export function printedMath(model) {
  const text = String(model ?? '').trim();
  if (!/^\$\$?[^$]+\$\$?[.,;]?$/.test(text)) return null;
  return text
    .replace(/\\(?:left|right|limits|displaystyle|[dt]?frac(?![a-zA-Z])|,|;|!|:| )/g, '')
    .replace(/\\([a-zA-Z]+)/g, (_, word) => MATH_GLYPHS[word] ?? word)
    .replace(/[\s${}^_]/g, '')
    .replace(/[\u2212\u2013]/g, '-')
    .replace(/[.,;]$/, '');
}

/**
 * A model answer with its math read letter by letter, as MathML prints it:
 * the source's `<mi>c</mi><mi>x</mi>` is two one-letter tokens, which the
 * word matcher passes over, while TeX's `$u=cx$` is the one token "cx" the
 * source never prints (Calculus Volume 1, Exercise 5.5's fs-id1170571276371,
 * December 20, 2026: a verbatim "Setting u = cx and du = c dx gets you …"
 * read 45%). Control words and the words of `\text{…}` stay whole; the
 * prose around the math is untouched. The source's single letters are
 * already invisible to the matcher, so this reading only makes the page's
 * math as invisible as the source's is — numbers and prose still count.
 * Not for a model answer that is all mathematics (see judgeSelfcheck).
 */
export function mathLettersApart(model) {
  return texAsText(String(model ?? '').replace(/\$\$([\s\S]*?)\$\$|\$([^$]*)\$/g, (match) => match.replace(
    /\\(?:text|mathrm|textrm|mathit|operatorname)\s*\{[^{}]*\}|\\[A-Za-z]+|(\p{L}{2,})/gu,
    (whole, run) => (run ? run.split('').join(' ') : whole),
  )));
}

export function judgeSelfcheck(item, source, { leadIn = false } = {}) {
  if (isCheckQuestion(item.question, source)) return { status: 'unmatched' };
  const exercise = bestExercise(item.question, source.exercises) ?? (leadIn ? leadInExercise(item.question, source.exercises) : null);
  if (!exercise) return { status: 'unmatched' };
  if (!normalizeWhitespace(exercise.solution)) return { status: 'unkeyed', exercise };
  // "Answer is open and will vary." keys nothing: the page's model answer
  // must add checkable criteria (Biology 21.2), which no overlap with the
  // source's one sentence can measure. A solution that goes on to give a
  // sample answer ("Responses will vary. A possible answer is …") is still
  // compared.
  if (OPEN_ANSWER_RE.test(normalizeWhitespace(exercise.solution))) return { status: 'unkeyed', exercise };
  // A short source solution — an Interactive Link key such as "Cortisol." —
  // cannot carry the 2–6 rubric checkpoints a life-sciences selfcheck needs,
  // so the page's model answer wraps it in one sentence that restates the
  // question. Measuring that sentence by how many of ITS words come from the
  // solution fails every such item; the whole key being present is the test.
  // A part the solution names by its letter is named by its position on the
  // page ("Stems": "for the same reason as in part (a)" → "… as in the item
  // before the previous one", 12.7, where (b)'s choice stands between): in a
  // short answer the position's words alone put the model under the floor,
  // so the two are read without them.
  const positional = /\bparts?\s+\([a-z]\)/i.test(exercise.solution) && POSITION_WORDS.test(item.model)
    ? phraseCoverage(item.model.replace(new RegExp(POSITION_WORDS.source, 'gi'), ' '), exercise.solution.replace(/\bparts?\s+\([a-z]\)/gi, ' '))
    : 0;
  // A model answer that is all mathematics is printedMath's to read, by its
  // characters in order; a token set would pass a swapped pair of limits.
  // A chemical equation's letters are formulas and state symbols, words to
  // keep (17.3's Example 2: Br₂(aq) for the source's Br₂(l)).
  const lettersApart = printedMath(item.model) || /\\ce\s*\{/.test(String(item.model ?? '')) ? 0 : phraseCoverage(mathLettersApart(item.model), exercise.solution);
  const coverage = Math.max(phraseCoverage(item.model, exercise.solution), positional, lettersApart);
  if (coverage >= 0.95) return { status: 'verbatim', exercise, coverage };
  {
    const printed = printedMath(item.model);
    const sourcePrinted = normalizeWhitespace(exercise.solution).replace(/\s/g, '').replace(/[\u2212\u2013]/g, '-').replace(/[.,;]$/, '');
    if (printed && printed === sourcePrinted) return { status: 'verbatim', exercise, coverage: 1, detail: 'one mathematical statement, the same characters as the source solution' };
  }
  if (shortSolutionWords(exercise.solution) <= SHORT_SOLUTION_WORDS
    && phraseCoverage(exercise.solution, item.model) >= 0.95) {
    return { status: 'reworded', exercise, coverage, detail: 'short source solution carried whole in the model answer' };
  }
  // A source "none" to "Specify whether the following complexes have
  // isomers" (19.2's printed 33(b)), the model answer a sentence that states
  // none of that noun — "The complex has no isomers.", "… does not have any
  // isomers." — as the choice judge reads a "Does … have …?" (December 10, 2026).
  {
    const asked = /\bwhether\b[^.?]*?\bha(?:s|ve)\s+(?:any\s+)?([a-z]+?)(?:es|s)?\b/i.exec(item.question);
    if (asked && /^\s*none\s*\.?\s*$/i.test(normalizeWhitespace(exercise.solution))
      && new RegExp(`\\b(?:no|not\\s+have\\s+any|not\\s+any)\\s+${asked[1]}`, 'i').test(item.model)) {
      return { status: 'reworded', exercise, coverage, detail: `the source's "none" stated as no ${asked[1]}s in the model answer` };
    }
  }
  // "Answers will vary. Sample answer: Gatorade contains ..." (Chemistry 1.2):
  // the sample is one answer among many, so the page's model answer opens
  // with a sentence saying what any good answer contains and the rubric is
  // that sentence (docs/subjects/chemistry.md, Exercises). The opening
  // sentence is the page's by rule; the test is that the source's sample is
  // carried whole beside it.
  if (VARYING_SAMPLE_RE.test(normalizeWhitespace(exercise.solution))
    && Math.max(phraseCoverage(exercise.solution, item.model), phraseCoverage(exercise.solution, texAsText(item.model))) >= 0.95) {
    return { status: 'reworded', exercise, coverage, detail: 'varying-answer source solution carried whole in the model answer' };
  }
  if (coverage >= MODEL_COVERAGE_FLOOR) return { status: 'reworded', exercise, coverage };
  // A bare value or bare symbols — "m = 18.58 g, V = 5.7 mL" (Chemistry 1.4)
  // — has no words for a rubric's quantity clause, so the model answer names
  // the quantity in the QUESTION's words: "The mass of the unknown material
  // is m = 18.58 g, and the volume is V = 5.7 mL." The solution is carried
  // whole, and what was added is the question's.
  if (phraseCoverage(exercise.solution, item.model) >= 0.95
    && phraseCoverage(item.model, `${exercise.solution} ${item.question}`) >= MODEL_COVERAGE_FLOOR) {
    return { status: 'reworded', exercise, coverage, detail: 'source solution carried whole, framed in the question\'s words' };
  }
  return {
    status: 'diverges',
    exercise,
    coverage,
    detail: `only ${Math.round(coverage * 100)}% of the model answer's words come from source solution ${exercise.id}`,
  };
}

/**
 * A sortbins exercise against the module's tables. The bins must each name a
 * distinct DATA column of one table's header (the first column is the row
 * label); every item label is then measured against each column's rows (row
 * label + that column's cell), and an item that reads strictly better under
 * a different column than the one it is keyed to is a mis-binned item.
 * Returns 'confirmed' | 'unmatched' | 'assignment-differs'. Conservative on
 * purpose: the mapping is also blind-solved (solve-check), so this reading
 * only fails an assignment the table itself contradicts.
 */
export function judgeSortbins(item, source) {
  // First pass: bins are DATA COLUMNS (m66391's replication table —
  // Property | Prokaryotes | Eukaryotes). Second pass: the TRANSPOSED
  // layout, where the categories are rows (10.5's cell-division table —
  // organisms down the side, aspects across the top); bins then match
  // distinct row labels and an item is measured against its bin-row's
  // cells. Both passes give every bin a distinct anchor, or the exercise is
  // unmatched.
  let match = null;
  for (const table of source.tables) {
    if (table.header.length < 2 || !table.rows.length) continue;
    const columns = item.bins.map((bin) => {
      let top = null;
      // Column 0 is usually the row-label column, but a table with no label
      // column (tab-ch12-02-01) keys its first bin there, so it is scanned
      // too; the distinct-anchor rule below still rejects a label column
      // that happens to resemble a bin.
      for (let column = 0; column < table.header.length; column += 1) {
        const score = tokenSimilarity(bin, table.header[column]);
        if (!top || score > top.score) top = { score, column };
      }
      return top && top.score >= MATCH_FLOOR ? top.column : -1;
    });
    if (columns.includes(-1) || new Set(columns).size !== columns.length) continue;
    match = { table, columns };
    break;
  }
  if (!match) {
    for (const table of source.tables) {
      if (!table.rows.length) continue;
      const rows = item.bins.map((bin) => {
        let top = null;
        for (let r = 0; r < table.rows.length; r += 1) {
          const score = tokenSimilarity(bin, table.rows[r][0] || '');
          if (!top || score > top.score) top = { score, row: r };
        }
        return top && top.score >= MATCH_FLOOR ? top.row : -1;
      });
      if (rows.includes(-1) || new Set(rows).size !== rows.length) continue;
      match = { table, rows };
      break;
    }
  }
  if (!match) return { status: 'unmatched' };
  const { table } = match;
  const binName = (bin) => (match.columns
    ? table.header[match.columns[bin]]
    : (table.rows[match.rows[bin]] || [])[0] || '');
  const coverageFor = (entry, bin) => {
    if (match.columns) {
      return Math.max(0, ...table.rows.map(
        (row) => phraseCoverage(entry.label, match.columns[bin] === 0
          ? row[0] || ''
          : `${row[0] || ''} ${row[match.columns[bin]] || ''}`),
      ));
    }
    const row = table.rows[match.rows[bin]] || [];
    const scores = [];
    for (let c = 1; c < row.length; c += 1) {
      scores.push(phraseCoverage(entry.label, `${table.header[c] || ''} ${row[c] || ''}`));
    }
    return Math.max(0, ...scores);
  };
  const mismatches = [];
  let sourced = 0;
  for (const entry of item.items) {
    const keyed = coverageFor(entry, entry.bin);
    if (keyed >= MODEL_COVERAGE_FLOOR) sourced += 1;
    for (let bin = 0; bin < item.bins.length; bin += 1) {
      if (bin === entry.bin) continue;
      const rival = coverageFor(entry, bin);
      if (rival >= MODEL_COVERAGE_FLOOR && rival > keyed) {
        mismatches.push(`item ${JSON.stringify(entry.label)} reads as ${JSON.stringify(binName(bin))} in table ${table.id}, not the page's ${JSON.stringify(item.bins[entry.bin])}`);
      }
    }
  }
  if (mismatches.length) return { status: 'assignment-differs', table, detail: mismatches.join('\n    ') };
  if (!sourced) return { status: 'unmatched' };
  return { status: 'confirmed', table };
}

/* ---- math fill-ins -------------------------------------------------------- */

const ONES = Object.freeze({
  zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
  eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19,
});
const TENS = Object.freeze({ twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 });
const MULTIPLES = Object.freeze({ twice: 2, double: 2, doubled: 2, triple: 3, tripled: 3, thrice: 3, half: 0.5, dozen: 12 });

/** The values the number words of a printed solution name ("thirty-two
 * 49-cent stamps", "five drinks", "twenty-six"). An ordinal or a fraction word
 * ("one-fourth", "ten-thousands") names no value. Signs are not read: the
 * callers compare magnitudes where these matter. */
export function numberWords(text) {
  const values = [];
  for (const word of String(text).toLowerCase().split(/[^a-z-]+/)) {
    if (!word) continue;
    const [head, tail, more] = word.split('-');
    if (more !== undefined) continue;
    if (head in TENS && (tail === undefined || tail in ONES)) values.push(TENS[head] + (tail ? ONES[tail] : 0));
    else if (head in ONES && tail === undefined) values.push(ONES[head]);
    else if (head in MULTIPLES && tail === undefined) values.push(MULTIPLES[head]);
  }
  return values;
}

/** Every number in a run of text. A thousands-grouped figure (207,500) is
 * one number; a bare comma between short runs (8,22) separates two; a
 * Unicode minus is a minus. */
const NUMBER_RE = /(?<![\d.])-?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?(?!\d)|(?<![\d.])-?\.\d+/g;
export function textNumbers(text) {
  return [...String(text).replace(/[\u2212\u2013]/g, '-').replace(/\$/g, '').matchAll(NUMBER_RE)]
    .map((m) => Number(m[0].replace(/,/g, '')))
    .filter(Number.isFinite);
}

/** A mixed-unit measurement's total in the smaller unit: "4 lbs. 8 oz." is
 * 72 ounces, "9 ft 2 in" is 110 inches, "11 gal. 2 qt." is 46 quarts — the
 * form a page keys so the value is gradable as one number. The CNXML may set
 * the abbreviation's period apart ("8 lbs . 15 oz", Elementary Algebra 1.10). */
export function unitTotals(text) {
  const totals = [];
  const plain = String(text).replace(/[\u2212\u2013]/g, '-');
  for (const m of plain.matchAll(/(\d+(?:\.\d+)?)\s*(?:lbs?|pounds?)\s*\.?\s*(?:,|and)?\s*(\d+(?:\.\d+)?)\s*(?:oz|ounces?)\b/gi)) totals.push(16 * Number(m[1]) + Number(m[2]));
  for (const m of plain.matchAll(/(\d+(?:\.\d+)?)\s*(?:ft|feet|foot)\s*\.?\s*(?:,|and)?\s*(\d+(?:\.\d+)?)\s*(?:in|inches|inch)\b/gi)) totals.push(12 * Number(m[1]) + Number(m[2]));
  for (const m of plain.matchAll(/(\d+(?:\.\d+)?)\s*(?:yd|yards?)\.?\s*(?:,|and)?\s*(\d+(?:\.\d+)?)\s*(?:ft|feet|foot)\b/gi)) totals.push(3 * Number(m[1]) + Number(m[2]));
  for (const m of plain.matchAll(/(\d+(?:\.\d+)?)\s*(?:gal|gallons?)\s*\.?\s*(?:,|and)?\s*(\d+(?:\.\d+)?)\s*(?:qt|quarts?)\b/gi)) totals.push(4 * Number(m[1]) + Number(m[2]));
  for (const m of plain.matchAll(/(\d+(?:\.\d+)?)\s*(?:hours?|hr|h)\.?\s*(?:,|and)?\s*(\d+(?:\.\d+)?)\s*(?:minutes?|min)\b/gi)) totals.push(60 * Number(m[1]) + Number(m[2]));
  return totals;
}

/** A mixed-unit time's span in the LARGER unit, half a smaller unit either
 * way: "8 years 11 months" is 8.875 to 8.9583 years, "2 hours 15 minutes" is
 * 2.2417 to 2.2583 hours. A page that keys the time as one number in the
 * larger unit (Calculus, ruling 79: 8.94 years where the model gives 8.9357)
 * agrees with a source that prints it to the smaller unit when its key lies
 * in the span. */
export function unitSpans(text) {
  const spans = [];
  const plain = String(text).replace(/[\u2212\u2013]/g, '-');
  const push = (whole, part, per) => { if (part < per) spans.push([whole + (part - 0.5) / per, whole + (part + 0.5) / per]); };
  for (const m of plain.matchAll(/(\d+)\s*(?:years?|yr)\.?\s*(?:,|and)?\s*(\d+)\s*(?:months?|mo)\b/gi)) push(Number(m[1]), Number(m[2]), 12);
  for (const m of plain.matchAll(/(\d+)\s*(?:hours?|hr|h)\.?\s*(?:,|and)?\s*(\d+)\s*(?:minutes?|min)\b/gi)) push(Number(m[1]), Number(m[2]), 60);
  return spans;
}

/** Numbers and number words in the order the text prints them — order is
 * what tells a Try It from the Example it shadows. */
export function proseValues(text) {
  const values = [];
  const plain = String(text).replace(/[\u2212\u2013]/g, '-').replace(/\$/g, '');
  const token = new RegExp(`${NUMBER_RE.source}|[a-zA-Z]+(?:-[a-zA-Z]+)*`, 'g');
  for (const m of plain.matchAll(token)) {
    if (/\d/.test(m[0])) values.push(...textNumbers(m[0]));
    else values.push(...numberWords(m[0]));
  }
  return values;
}

const isElement = (node, name) => typeof node !== 'string' && localName(node) === name;
const fracValue = (mfrac) => {
  const [num, den] = elementChildren(mfrac).map((part) => mathmlValues(part));
  return num && den && num.length === 1 && den.length === 1 && den[0] !== 0 ? num[0] / den[0] : null;
};

/**
 * The numeric values a CNXML subtree prints, MathML read structurally: an
 * `<m:mfrac>` is its quotient (its numerator and denominator are listed too,
 * so a twin guard on "3 125" still sees the digits), a `<m:mn>` after a minus
 * `<m:mo>` is negative, and an `<m:mn>` followed by an `<m:mfrac>` is a mixed
 * number. Prose numbers come through `textNumbers`.
 */
export function mathmlValues(node) {
  const values = [];
  const visit = (candidate) => {
    if (typeof candidate === 'string') { values.push(...proseValues(candidate)); return; }
    const kids = (candidate.children || []).filter((kid) => typeof kid !== 'string' || kid.trim());
    for (let i = 0; i < kids.length; i += 1) {
      const kid = kids[i];
      if (typeof kid === 'string') { values.push(...proseValues(kid)); continue; }
      const prev = kids[i - 1];
      const negated = prev !== undefined && isElement(prev, 'mo') && /^[\u2212\u2013-]$/.test(textContent(prev).trim());
      // A quotient the source writes with a slash, mn 70 · mtext "/" · mn 3
      // (Calculus Volume 1, Checkpoint 6.23): the value is printed, as an
      // mfrac's is. Only a bare number on each side is read so.
      if ((isElement(kid, 'mtext') || isElement(kid, 'mo')) && textContent(kid).trim() === '/' && prev !== undefined && kids[i + 1] !== undefined
        && typeof prev !== 'string' && typeof kids[i + 1] !== 'string') {
        const bare = (node) => (/^\s*\d+(?:\.\d+)?\s*$/.test(textContent(node)) ? Number(textContent(node)) : null);
        const top = bare(prev);
        const bottom = bare(kids[i + 1]);
        if (top !== null && bottom) values.push(top / bottom);
      }
      if (isElement(kid, 'mfrac')) {
        const quotient = fracValue(kid);
        if (quotient !== null) {
          values.push(negated ? -quotient : quotient);
          if (prev !== undefined && isElement(prev, 'mn')) {
            const whole = textNumbers(textContent(prev));
            if (whole.length === 1) values.push(whole[0] + quotient);
          }
        }
        visit(kid);
        continue;
      }
      if (isElement(kid, 'mn')) {
        // "$3,333.33" is marked up as mn 3 · mo , · mn 333.33 — one number;
        // "7, −21, 63, −189, 567" is marked up the same way and is five.
        // Both readings are kept: a value is confirmed by being printed,
        // and a spurious grouped reading never hides a printed one.
        // A group that starts with 0 ("84,000") is only ever a thousands
        // group, so that reading is the only one kept and the parts are not.
        const text = textContent(kid).trim();
        let own = textNumbers(text);
        if (/^\d{1,3}$/.test(text)) {
          let grouped = text;
          for (let j = i; kids[j + 1] !== undefined && isElement(kids[j + 1], 'mo') && textContent(kids[j + 1]).trim() === ','
            && kids[j + 2] !== undefined && isElement(kids[j + 2], 'mn') && /^\d{3}(?:\.\d+)?$/.test(textContent(kids[j + 2]).trim()); j += 2) {
            const group = textContent(kids[j + 2]).trim();
            grouped = `${grouped},${group}`;
            if (group.startsWith('0')) { own = textNumbers(grouped); i = j + 2; grouped = ''; if (true) break; }
            values.push(...textNumbers(grouped).map((value) => (negated ? -value : value)));
            if (grouped.includes('.')) break;
          }
        }
        values.push(...(negated ? own.map((value) => -value) : own));
        continue;
      }
      visit(kid);
    }
  };
  visit(node);
  return values;
}

/** The shape of the math in a question — how many powers, fractions, roots,
 * and factorials it writes — so that $a_n = 3^n + 4$ is told from
 * $a_n = 3n - 4$, which prints the same numbers in the same order. */
export function latexShape(latex) {
  const text = String(latex).replace(/\^\\circ/g, '');
  return [
    (text.match(/\^/g) || []).length,
    (text.match(/\\[td]?frac\b/g) || []).length,
    (text.match(/\\sqrt\b/g) || []).length,
    (text.match(/!/g) || []).length,
  ];
}
export function mathmlShape(node) {
  const count = (name) => descendants(node, (candidate) => localName(candidate) === name).length;
  return [count('msup') + count('msubsup'), count('mfrac'), count('msqrt') + count('mroot'), (textContent(node).match(/!/g) || []).length];
}

/** The numbers a page question prints, LaTeX and prose alike: a `\frac{a}{b}`
 * contributes a, b, and a/b; number words count; commands and braces do not. */
export function latexNumbers(latex) {
  // A KaTeX digit group (`1{,}000`) is one number; stripping its braces read
  // it as 1 and 000, so a grouped stem lost its source match (Precalculus 4.6,
  // October 4, 2026).
  const withFractions = String(latex).replace(/(\d)\{,\}(?=\d{3}(?!\d))/g, '$1,').replace(
    /\\[td]?frac\{(-?[\d.]+)\}\{(-?[\d.]+)\}/g,
    (m, a, b) => ` ${a} ${b} ${Number(b) ? Number(a) / Number(b) : ''} `,
  );
  const plain = withFractions.replace(/\\[a-zA-Z]+/g, ' ').replace(/[{}^_$]/g, ' ');
  return proseValues(plain);
}

/**
 * The values a fill-in key holds, or null when the key is symbolic (a letter
 * outside a fraction, an interval, a radical). A list or tuple key is its
 * members; a mixed number and a signed fraction are their values.
 */
export function answerValues(answer) {
  let text = String(answer)
    .replace(/\\[,;!]|\\left|\\right|\\%|\\\$|\^\\circ|\u00b0/g, ' ')
    .replace(/\u2212/g, '-');
  text = text.replace(
    /(?<![\d.])(-?)(\d+)\s*\\[td]?frac\{(\d+)\}\{(\d+)\}/g,
    (m, sign, whole, a, b) => ` ${sign}${Number(whole) + Number(a) / Number(b)} `,
  );
  text = text.replace(
    /(-?)\\[td]?frac\{(-?[\d.]+)\}\{(-?[\d.]+)\}/g,
    (m, sign, a, b) => ` ${sign}${Number(a) / Number(b)} `,
  );
  if (/[a-zA-Z\\]/.test(text)) return null;
  const parts = text.split(/[,;()[\]\s]+/).filter(Boolean);
  const values = parts.map((part) => Number(part.replace(/^\+/, '')));
  if (!values.length || values.some((value) => !Number.isFinite(value))) return null;
  return values;
}

const decimalsOf = (value) => {
  const text = String(value);
  const dot = text.indexOf('.');
  return dot === -1 ? 0 : text.length - dot - 1;
};

/** Two printed values agree when they are equal, or when the one printed to
 * fewer decimal places is the other rounded to that many: a page that keys
 * $\frac{165}{74}$ hours agrees with a source that prints 2.2, and a page
 * that keys 5.4 does NOT agree with a source that prints 5.5. */
export function valuesAgree(pageValue, sourceValue) {
  if (Math.abs(pageValue - sourceValue) < 1e-9) return true;
  const places = Math.min(decimalsOf(pageValue), decimalsOf(sourceValue));
  return Math.abs(pageValue - sourceValue) <= 0.5 * 10 ** -places + 1e-9;
}

/** The prose of a page question with its inline math lifted out, for the
 * same token comparison the other judgments use against a source stem. */
const questionProse = (question) => normalizeText(String(question).replace(/\$[^$]*\$/g, ' ').replace(/\\\$/g, '$'));

/**
 * One fillin against its source exercise. Returns
 *   { status: 'confirmed' }
 *   { status: 'unmatched' }              no source exercise reads like it with
 *                                        the same numbers in its stem
 *   { status: 'figure', exercise }       the source problem shows a figure the
 *                                        page may draw differently — not judged
 *   { status: 'unkeyed', exercise }      the source solution prints no value
 *                                        beyond the problem's own
 *   { status: 'symbolic', exercise }     the key is not a number or a list of
 *                                        numbers — not judged here
 *   { status: 'key-differs', detail }    a keyed value the solution does not print
 */
export function judgeFillin(item, source) {
  const prose = questionProse(item.question);
  const wanted = latexNumbers(item.question).map(Math.abs);
  // The page may append an answer instruction that restates a number
  // ("Enter the 49-cent count, then the 35-cent count."); the source's
  // numbers must equal the page's either with or without such sentences.
  const wantedWithoutInstructions = latexNumbers(
    String(item.question).replace(/(?:^|(?<=[.?!]\s))(?:Enter|Give|Express|Write|Report|Type|Answer|List|State)\b[^.?!]*[.?!]?/g, ' '),
  ).map(Math.abs);
  const shape = latexShape(item.question);
  // A page question that reads a figure of its own ("the map above", "the
  // graph shown") is answered from what the page draws, which the source
  // solution cannot vouch for.
  if (/\b(?:figure|graph|table|map|diagram|chart|picture|data|measurements?|number line|plot)\b[^.]{0,30}\b(?:above|below|shown)\b|\b(?:shown|pictured)\b|\b(?:in|from|on|using) the (?:figure|graph|table|diagram|chart|map|plot)\b/i.test(item.question)) return { status: 'figure' };
  let best = null;
  for (const exercise of source.exercises) {
    const score = tokenSimilarity(prose, exercise.problem);
    if (score < MATCH_FLOOR) continue;
    // The numbers must agree in ORDER: a Try It shares every word of its
    // Example but the values, a page variant of "$a_n = 4n - 3$" reads
    // "$a_n = 3n - 4$" with the same numbers swapped, and a page item with no
    // number in its stem would otherwise match any exercise that reads like it.
    const have = exercise.problemValues.map(Math.abs);
    const sameList = (list) => list.length === have.length && list.every((n, i) => Math.abs(n - have[i]) < 1e-9);
    if (!sameList(wanted) && !sameList(wantedWithoutInstructions)) continue;
    if (shape.some((n, i) => n !== exercise.problemShape[i])) continue;
    if (!best || score > best.score) best = { score, exercise };
  }
  if (!best) return { status: 'unmatched' };
  const { exercise } = best;
  if (exercise.figure) return { status: 'figure', exercise };
  const values = answerValues(item.answer);
  if (!values) return { status: 'symbolic', exercise };
  // A solution that only restates the problem's own numbers (a "translate to
  // a system" Try It whose printed answer is the system) keys nothing.
  const fresh = exercise.solutionValues.filter((value) => !exercise.problemValues.some((given) => Math.abs(Math.abs(given) - Math.abs(value)) < 1e-9));
  if (!fresh.length) return { status: 'unkeyed', exercise };
  // "Answer as a fraction with denominator 8": the page fixes the form, and
  // the source's count of eighths (2) is the page's numerator (2/8).
  const denominator = String(item.question).match(/\bdenominator\s+(\d+)\b/i);
  const numerator = denominator ? String(item.answer).match(/^\s*-?\\[td]?frac\{(-?\d+)\}\{(\d+)\}\s*$/) : null;
  const candidates = numerator && numerator[2] === denominator[1] ? [Number(numerator[1])] : values;
  // A signed-rate pin (Calculus Volume 1, Section 4.1): the source words the
  // direction ("shrinks at a rate of 1320/13 mph") and the page keys the
  // signed rate under "negative if the quantity is decreasing", so the key is
  // held to the SIZE the source prints. Only a negative key is read so; a
  // positive key against a printed negative still differs.
  const signedRate = /\bnegative if the quantity is decreasing\b/.test(String(item.question));
  const sizeAgrees = (value, printed) => signedRate && value < 0 && printed > 0 && valuesAgree(-value, printed);
  const inSpan = (value) => (exercise.solutionSpans || []).some(([low, high]) => value >= low - 1e-9 && value <= high + 1e-9);
  const missing = candidates.filter((value) => !inSpan(value) && !exercise.solutionValues.some((printed) => valuesAgree(value, printed) || sizeAgrees(value, printed)));
  // A fill-in that keeps the source's print as an `accept` member grades the
  // source's own answer correct: the key beside it is the unrounded value of
  // a figure the source prints "approximately" (Calculus Volume 1, Checkpoint
  // 6.28), not a correction. Every value of that member must be printed.
  const printedMember = () => String(item.accept || '').split(';;').map((member) => member.trim()).filter(Boolean).some((member) => {
    const memberValues = answerValues(member);
    return Boolean(memberValues) && memberValues.length > 0
      && memberValues.every((value) => exercise.solutionValues.some((printed) => valuesAgree(value, printed)));
  });
  if (missing.length && printedMember()) return { status: 'confirmed', exercise, through: 'accept' };
  if (missing.length) {
    return {
      status: 'key-differs',
      exercise,
      detail: `fillin keys ${JSON.stringify(item.answer)} (value${missing.length > 1 ? 's' : ''} ${missing.join(', ')} not printed) `
        + `but source ${exercise.id} solves it as ${JSON.stringify(exercise.solution.slice(0, 140))}`,
    };
  }
  return { status: 'confirmed', exercise };
}

/* ---- keyed units: a book that renders only what its source keys ------------- */

/** A fill-in key as significant-figures.mjs reads it, or null when it is not one numeral. */
export function keyNumeral(answer) {
  const written = String(answer ?? '')
    .replace(/\\left|\\right/g, '')
    .replace(/\\[,;:! ]/g, '')
    .replace(/\{,\}/g, '')
    .replace(/[\u2212\u2013]/g, '-')
    .replace(/\s*\\%\s*$/, '')
    .trim();
  const numeral = readNumeral(written);
  return numeral && numeral.rest.trim() === '' ? numeral : null;
}

/**
 * The numbers of a source's answer that a model answer does not print, each
 * paired, in order, with a number the model prints in its place:
 * [[source, model], …]. Read are numerals of two or more digits or with a
 * decimal point — a formula's subscript ("Hg Cl 2") and a small count are
 * the word judge's — on the model read as it prints (`texAsText`). A number
 * the model drops with none in its place is the coverage judge's; a number
 * it adds beside the source's (a step worked out) is no change.
 *
 * A sum of unit vectors ("4.0 i ^ − 3.0 j ^") is read with each component's
 * sign on its number, however either side spaces it: the source's space made
 * the minus an operator, the page's `4.0\hat{i}-3.0\hat{j}` a negative
 * number, and a faithful answer read as a change (University Physics Volume
 * 1's Chapter 2, printed 85; December 24, 2026). A minus that follows a
 * relation has nothing to be taken from, so it is its number's sign too,
 * however it is spaced ("a = − 9.8", the source's minus set as text: 3.5's
 * printed 69(a)).
 */
export function changedNumbers(model, answer) {
  const component = /((?:\\hat\s*\{\s*(?:\\mathbf\s*\{\s*)?(?:\\[ij]math|[ijk])\s*\}?\s*\}|(?<![a-zA-Z])[ijk]\s*\^)\s*)[−–-]\s*(?=\d)/g;
  const signed = (text) => String(text ?? '').replace(component, '$1 −').replace(/([=≈<>≤≥]\s*)[−–-]\s+(?=\d)/g, '$1−');
  const read = (text) => printedNumerals(text).filter((numeral) => /\./.test(numeral.printed) || numeral.mantissa.toString().length + Math.max(0, numeral.exponent) >= 2);
  const source = read(signed(answer));
  const page = read(texAsText(signed(model)));
  const free = [...page];
  const missing = [];
  for (const numeral of source) {
    const at = free.findIndex((other) => sameNumeral(other, numeral));
    if (at >= 0) free.splice(at, 1); else missing.push(numeral);
  }
  // A model number in place of a missing one: the first unmatched one after
  // the model's match of the number before it in the source.
  const unmatched = page.filter((numeral) => free.includes(numeral));
  const pairs = [];
  for (const numeral of missing) {
    const other = unmatched.shift();
    if (!other) break;
    pairs.push([numeral.printed, other.printed]);
  }
  return pairs;
}

/** Two numerals of the same exact value (sign included). */
export function sameNumeral(a, b) {
  if (a.negative !== b.negative && a.mantissa !== 0n) return false;
  const to = Math.min(a.exponent, b.exponent);
  return a.mantissa * 10n ** BigInt(a.exponent - to) === b.mantissa * 10n ** BigInt(b.exponent - to);
}

/** A numeral rounded half up to `figures` significant figures. */
function roundedTo(numeral, figures) {
  const digits = numeral.mantissa.toString().length;
  if (digits <= figures) return numeral;
  const drop = BigInt(digits - figures);
  const divisor = 10n ** drop;
  const rounded = numeral.mantissa / divisor + (2n * (numeral.mantissa % divisor) >= divisor ? 1n : 0n);
  return { ...numeral, mantissa: rounded, exponent: numeral.exponent + Number(drop) };
}

/** A numeral rounded half up to the place 10^`place`. */
function roundedToPlace(numeral, place) {
  if (numeral.exponent >= place) return numeral;
  const divisor = 10n ** BigInt(place - numeral.exponent);
  return { ...numeral, mantissa: numeral.mantissa / divisor + (2n * (numeral.mantissa % divisor) >= divisor ? 1n : 0n), exponent: place };
}

/**
 * A key that is the source's printed number to OTHER figures — the print
 * rounded to the key's fewer figures (1.81 × 10⁸ keyed 1.8 × 10⁸, 5.75 × 10⁴
 * keyed 5.8 × 10⁴), or the key rounded to the print's fewer (110 kJ keyed
 * 113): both read at the fewer count are one number. A figure-count
 * correction (`figures-differ`), which a `key` deviation discloses; any
 * other number is another key (`key-differs`). `figures` is the key's
 * declared `sig-figs:<n>`: only a measured key has figures to correct.
 */
export function sameToFewerFigures(printed, key, figures) {
  if (!Number.isInteger(figures)) return false;
  const count = Math.min(figures, printed.sigMin);
  return count >= 1 && !sameNumeral(printed, key) && sameNumeral(roundedTo(printed, count), roundedTo(key, count));
}

/**
 * Whether a key is the source's printed number at OTHER figures (Physics 1
 * pilot, December 23, 2026): both read at the coarser of their two last
 * places, the finer one lies within half a unit of the coarser — "28" for
 * "28.2", "211.0" for "211", "4.47" for 2√5, and "63" for "63.5", itself
 * rounded from 63.4…. The place of a key is its declared `sig-figs:<n>`'s
 * ("130" at two figures stands to the ten); the source's is its last printed
 * digit's, so "82" is not "80". A sign, or a zero for anything but zero, is
 * another number.
 *
 * A print that ends in zeros with no decimal point does not say where it
 * stops, so it is read both ways: to its last digit, and at the fewest figures
 * it can have, never under two (docs/subjects/physics.md, "The figures of a
 * measured key", (e)). "150" for 154 is then what "1.5 × 10³" for 1510 always
 * was, the key at other figures and no correction (5.4's printed 41; the
 * parent's ruling, December 27, 2026). "80" is two figures as it stands, and
 * "1.50 × 10²" is three: neither has a second reading.
 */
export function atOtherFigures(printed, key, figures = null) {
  if (key.mantissa === 0n || printed.mantissa === 0n) return key.mantissa === printed.mantissa;
  if (key.negative !== printed.negative) return false;
  const place = Math.max(key.exponent, Number.isInteger(figures) ? key.exponent + key.mantissa.toString().length - figures : key.exponent);
  const low = Math.min(key.exponent, printed.exponent);
  const scaled = (numeral) => numeral.mantissa * 10n ** BigInt(numeral.exponent - low);
  const apart = scaled(printed) - scaled(key);
  const stands = (printedPlace) => {
    const coarse = Math.max(place, printedPlace);
    const unit = 10n ** BigInt(coarse - low);
    // The coarser one must stand on its own last place: 113 at two figures is no key.
    if (place === coarse && scaled(key) % unit !== 0n) return false;
    return 2n * (apart < 0n ? -apart : apart) <= unit && !(apart !== 0n && place === printedPlace);
  };
  if (stands(printed.exponent)) return true;
  const fewest = Math.max(2, printed.sigMin);
  const spare = printed.mantissa.toString().length - fewest;
  // (The key is the finer of the two in that reading: 150 is not 200 to one figure.)
  return printed.sigMin < printed.sigMax && spare > 0 && place < printed.exponent + spare && stands(printed.exponent + spare);
}

/**
 * What is wrong with the `accept` of a Chemistry or Physics key that corrects
 * the source (docs/subjects/chemistry.md, "Numeric keys";
 * docs/subjects/physics.md, "The figures of a measured key"), or null. The
 * source's print, rounded to the key's figures, is still right where it stands
 * ONE unit of the key's last figure away, so it is a member of `accept`; two
 * units away or more it is a wrong answer, and no member. Before this the
 * checker computed each by hand.
 *
 * `prints` are the source's numbers for what the closing asks, each a list of
 * components (one, for a number). Where the source prints several and one of
 * them stands one unit away, that one is the print. A vector is measured by
 * its component farthest away, and its member is the whole vector. A logarithm's
 * key (`decimal-places:<n>`: a pH, a pOH, a pK) is measured at its places. Not
 * read: a key with neither count; a key with a `last-digit` allowance, for what
 * it lacks; a print of the other sign, except under a closing that asks a
 * size (`unsigned`), where the size printed is what is compared; and a key that
 * is the print at other figures (`figures-differ`, no `prints`), since that
 * print typed is `form`, never `incorrect` (350 typed for 349).
 */
export function correctedAcceptFault(item, prints, { unsigned = false } = {}) {
  const figures = declaredFigures(item.form);
  const places = figures ? null : declaredPlaces(item.form);
  const members = (answer) => keyMembers(answer)?.members.map(keyNumeral) ?? [keyNumeral(answer)];
  const key = members(item.answer);
  if (!(figures || places) || !prints?.length || !key.every(Boolean)) return null;
  const place = (numeral) => (places ? -places : numeral.exponent + numeral.mantissa.toString().length - figures);
  const atCount = (numeral) => (places ? roundedToPlace(numeral, -places) : roundedTo(numeral, figures));
  const exact = (numeral, exponent) => (numeral.negative ? -1n : 1n) * numeral.mantissa * 10n ** BigInt(numeral.exponent - exponent);
  /** How far a print stands from the key's component, in thousandths of a unit of its last figure; null where the signs differ. */
  const apart = (printed, own) => {
    if (own.mantissa === 0n || printed.mantissa === 0n) return own.mantissa === printed.mantissa ? 0n : null;
    if (own.negative !== printed.negative) return null;
    const low = Math.min(own.exponent, printed.exponent, place(own));
    const gap = exact(printed, low) - exact(own, low);
    return (1000n * (gap < 0n ? -gap : gap)) / 10n ** BigInt(place(own) - low);
  };
  const measured = prints.filter((print) => print.length === key.length && print.every(Boolean)).map((print) => {
    const sized = unsigned && key.length === 1 && !key[0].negative ? [{ ...print[0], negative: false }] : print;
    const rounded = sized.map(atCount);
    const gaps = rounded.map((numeral, at) => apart(numeral, key[at]));
    return gaps.some((gap) => gap === null) ? null : { rounded, gap: gaps.reduce((a, b) => (a > b ? a : b)) };
  }).filter(Boolean);
  if (!measured.length) return null;
  const accepted = String(item.accept ?? '').split(';;').map((member) => member.trim()).filter(Boolean).map((written) => ({ written, numerals: members(written) }))
    .filter(({ numerals }) => numerals.length === key.length && numerals.every(Boolean));
  const holds = (numerals) => accepted.find((member) => member.numerals.every((numeral, at) => sameNumeral(numeral, numerals[at])));
  const said = (numerals) => (places ? numerals.map((numeral) => Number(`${numeral.negative ? '-' : ''}${numeral.mantissa}e${numeral.exponent}`).toFixed(places)).join(',')
    : numerals.length === 1 ? numeralTex(numerals[0], figures) : `\\langle ${numerals.map((numeral) => numeralTex(numeral, figures)).join(',')}\\rangle`);
  const beside = measured.find(({ gap }) => gap === 1000n);
  if (beside) {
    if (holds(beside.rounded) || /(?:^|\s)last-digit:[1-9]/.test(String(item.form))) return null;
    return `the key ${JSON.stringify(item.answer)} corrects the source, whose print rounded to ${places ? `${places} decimal place(s)` : `${figures} significant figure(s)`} is one unit of the last figure away, and its \`accept\` lacks that print, so the source's own answer is marked wrong — add \`accept="${said(beside.rounded)}"\` under \`last-digit:0\``;
  }
  const far = measured.filter(({ gap }) => gap > 1000n).map(({ rounded }) => holds(rounded)).find(Boolean);
  return far ? `the key ${JSON.stringify(item.answer)} corrects the source, and its \`accept\` holds the source's print, ${JSON.stringify(far.written)}, which stands two units of the last figure away or more: that is a wrong answer — take it out of \`accept\`` : null;
}

/** A numeral as a key writes it at a count of figures: 0.0807, `-7800`, `7.8\times10^{-8}`. */
function numeralTex(numeral, figures) {
  const value = Number(`${numeral.negative ? '-' : ''}${numeral.mantissa}e${numeral.exponent}`);
  const size = Math.abs(value);
  if (size !== 0 && (size < 1e-3 || size >= 1e4)) return value.toExponential(figures - 1).replace(/e\+?(-?\d+)$/, '\\times10^{$1}');
  return value.toFixed(Math.max(0, figures - 1 - (size === 0 ? 0 : Math.floor(Math.log10(size)))));
}

/** A label in words set after a formula: " (empirical formula)". A state symbol ("(aq)", "(s)") is no label. */
const LABEL_AFTER = /\s*\(([A-Za-z][a-z]{2,}(?:\s+[a-z]{2,})*)\)\s*$/;
/** An answer's pieces: between its commas and semicolons, and its sentences ("… is BH _3 . The …"). */
const ANSWER_PIECES_SENTENCES = /[,;]|\s*\.\s+(?=[A-Z])/;

/**
 * The formulas of an answer that labels each in words, before or after it —
 * "molecular C₂H₂, empirical CH" (2.4); "Mg₃Si₂H₃O₈ (empirical formula),
 * Mg₆Si₄H₆O₁₆ (molecular formula)" (3.2) — as `{ label, words, canon,
 * printed }`, `words` the label's words no other label shares (so
 * "formula", common to both, names neither). Empty unless the answer has
 * at least two such pieces under two labels.
 */
export function labelledFormulas(answer, form) {
  const entries = [];
  // …or in sentences: "The empirical formula is BH₃. The molecular formula is B₂H₆." (4.5).
  // …or each label followed by a comma: "Empirical formula, CH; Molecular
  // formula, C₂H₂" (9.3's Check Your Learning) — the comma joins the label
  // to its formula, and does not part them.
  for (const raw of String(answer ?? '').replace(/\b(formulas?),\s+(?=[A-Z])/g, '$1 ').split(ANSWER_PIECES_SENTENCES)) {
    const piece = raw.trim().replace(/[.:]$/, '');
    const after = LABEL_AFTER.exec(piece);
    const before = after ? null : /^((?:[A-Za-z][a-z]{2,}\s+)+)(?:(?:is|are)\s+)?(?=\S)/.exec(piece);
    const label = (after ? after[1] : before ? before[1] : '').trim().toLowerCase().replace(/^(?:the|an?) /, '');
    if (!label) continue;
    const formula = after ? piece.slice(0, after.index) : piece.slice(before[0].length);
    const canon = chemCanon(formula, form);
    if (canon) entries.push({ label, canon, printed: formula.trim() });
  }
  const labels = [...new Set(entries.map((entry) => entry.label))];
  if (entries.length < 2 || labels.length < 2) return [];
  const wordsOf = (label) => foldedPlain(label).split(' ').filter(Boolean);
  return entries.map((entry) => ({
    ...entry,
    words: wordsOf(entry.label).filter((word) => labels.filter((other) => wordsOf(other).includes(word)).length === 1),
  }));
}

const withoutArticle = (value) => foldedPlain(value).replace(/^(?:an?|the) /, '');

/** Every element symbol of `ELEMENT_BY_NAME`, for reading a symbol a closing sentence prints. */
const ALL_SYMBOLS = { has: (symbol) => [...ELEMENT_BY_NAME.values()].includes(symbol) };

/** Each element's English name and symbol, for a closing sentence that names an element ("Enter the equation for the reaction of magnesium."). */
export const ELEMENT_BY_NAME = new Map(('hydrogen H helium He lithium Li beryllium Be boron B carbon C nitrogen N oxygen O fluorine F neon Ne '
  + 'sodium Na magnesium Mg aluminum Al silicon Si phosphorus P sulfur S chlorine Cl argon Ar potassium K calcium Ca '
  + 'scandium Sc titanium Ti vanadium V chromium Cr manganese Mn iron Fe cobalt Co nickel Ni copper Cu zinc Zn '
  + 'gallium Ga germanium Ge arsenic As selenium Se bromine Br krypton Kr rubidium Rb strontium Sr yttrium Y zirconium Zr '
  + 'niobium Nb molybdenum Mo technetium Tc ruthenium Ru rhodium Rh palladium Pd silver Ag cadmium Cd indium In tin Sn '
  + 'antimony Sb tellurium Te iodine I xenon Xe cesium Cs barium Ba lanthanum La cerium Ce hafnium Hf tantalum Ta '
  + 'tungsten W rhenium Re osmium Os iridium Ir platinum Pt gold Au mercury Hg thallium Tl lead Pb bismuth Bi '
  + 'polonium Po astatine At radon Rn francium Fr radium Ra actinium Ac thorium Th uranium U plutonium Pu')
  .split(' ').reduce((pairs, word, index, words) => (index % 2 ? pairs : [...pairs, [word, words[index + 1]]]), []));

/** A list member as its characters: "As^{−}", "As –", and "As⁻" are "as-". */
const tightMember = (value) => String(value ?? '').normalize('NFKC').replace(/[\s${}^_.]/g, '').replace(/[−–]/g, '-').toLowerCase();

/**
 * An answer that speaks of two or more elements in turn, each sentence
 * opening with the element's symbol — "Co has 27 protons, 27 electrons, and
 * 33 neutrons: 1s²…3d⁷. I has 53 protons, …" (6.4) — narrowed to the
 * sentence of the ONE element an item's closing sentence names by name
 * ("Enter the number of neutrons in an atom of iodine-131."), or the whole
 * answer when it is not that shape.
 */
export function elementSegment(answer, closing) {
  const text = String(answer ?? '');
  const sentences = text.split(/(?<=\.)\s+(?=[A-Z][a-z]?\s+(?:has|is|are)\b)/);
  if (sentences.length < 2) return text;
  const opening = sentences.map((sentence) => /^([A-Z][a-z]?)\s+(?:has|is|are)\b/.exec(sentence)?.[1] ?? null);
  if (opening.some((symbol) => !symbol) || new Set(opening).size !== opening.length) return text;
  const folded = ` ${foldedPlain(closing)} `;
  const named = [...ELEMENT_BY_NAME].filter(([name, symbol]) => folded.includes(` ${name} `) && opening.includes(symbol));
  return named.length === 1 ? sentences[opening.indexOf(named[0][1])] : text;
}

/**
 * The configurations an answer prints for an atom and its ion, or for two
 * ions, each after an optional label (Chemistry 2e 7.1): "1s²…3p¹; Al³⁺:
 * 1s²2s²2p⁶", "…4p⁵; …4p⁶" (Br and its ion, unlabelled), "P: [Ne]3s²3p³;
 * P³⁻: [Ne]3s²3p⁶", "K⁺: [Ar], Mg²⁺: [Ne]" — as `{ symbol, charged, canon,
 * printed }`, `symbol` null and `charged` null where no label stands before
 * it. [] unless two or more pieces read as configurations.
 */
export function labelledConfigurations(answer) {
  const entries = [];
  for (const raw of String(answer ?? '').split(/[;,]/)) {
    const piece = raw.trim().replace(/\.\s*$/, '');
    const label = /^([A-Z][a-z]?)\s*(?:\^\s*\{?\s*(\d*\s*[+−–-])\s*\}?)?\s*:\s*/.exec(piece);
    const printed = label ? piece.slice(label[0].length) : piece;
    const canon = printed ? chemCanon(printed, 'configuration') : null;
    if (canon) entries.push({ symbol: label ? label[1] : null, charged: label ? Boolean(label[2]) : null, canon, printed });
  }
  return entries.length >= 2 ? entries : [];
}

/**
 * Of an answer's labelled configurations, the one an item's closing sentence
 * asks for: by the element it names ("…of the potassium ion." → the K⁺
 * entry), then by "atom" or "ion" ("…of the atom." → the entry labelled with
 * a neutral symbol, or unlabelled beside an ion's; "…of the ion." → the
 * entry labelled with a charge, or unlabelled beside an atom's). Two
 * unlabelled configurations under a stem that asks for "each … atom and
 * … the … ion" are the atom's, then the ion's: the source answers in the
 * stem's order (7.1's bromine and arsenic). Returns the entries it could
 * be — one when the closing says which.
 */
export function askedConfigurations(entries, question, stem) {
  const closing = ` ${foldedPlain(askedClosing(question))} `;
  const named = [...ELEMENT_BY_NAME].filter(([name]) => closing.includes(` ${name} `)).map(([, symbol]) => symbol);
  let candidates = named.length === 1 && entries.some((entry) => entry.symbol === named[0])
    ? entries.filter((entry) => entry.symbol === named[0]) : entries;
  const role = / ion /.test(closing) ? 'ion' : / atom /.test(closing) ? 'atom' : null;
  if (!role || candidates.length < 2) return candidates;
  const roles = candidates.map((entry, index) => {
    if (entry.charged !== null) return entry.charged ? 'ion' : 'atom';
    const labelled = candidates.filter((other) => other.charged !== null);
    if (labelled.length) return labelled.every((other) => other.charged) ? 'atom' : labelled.every((other) => !other.charged) ? 'ion' : null;
    return candidates.length === 2 && /\batoms?\b/i.test(stem) && /\bions?\b/i.test(stem) ? (index === 0 ? 'atom' : 'ion') : null;
  });
  candidates = candidates.filter((entry, index) => roles[index] === role);
  return candidates;
}

/** An angle printed after a shape's name — "bent (109°)", "bent (<120°)" (7.6) — which is no part of the name. */
const ANGLE_AFTER = /\s*\(\s*[<>≈~]?\s*\d+(?:\.\d+)?\s*°\s*\)/g;

/**
 * The values an answer gives under names it prints (7.6's geometries), as
 * `{ label, value }` folded, `value` with any angle after it dropped:
 *   "electron-pair geometry: octahedral, molecular structure: square
 *   pyramidal" (a name, a colon, the value; commas or semicolons between);
 *   "The electron-pair geometry is trigonal bipyramidal. The molecular
 *   structure is linear." (and "… is X and the … is Y");
 *   "Both the electron geometry and the molecular structure are
 *   octahedral." (one value for both names).
 * A name is two or three words; [] unless two different names are read.
 */
export function labelledValues(answer) {
  const text = String(answer ?? '').replace(ANGLE_AFTER, '');
  const entries = [];
  const NAME = '([a-z]+(?:[\\s-]+[a-z]+){1,2})';
  for (const match of text.matchAll(new RegExp(`(?:^|[,;.]\\s*)${NAME}\\s*:\\s*([a-z][a-z\\s-]*?)\\s*(?=[,;.]|$)`, 'gi'))) {
    entries.push({ label: foldedPlain(match[1]), value: foldedPlain(match[2]) });
  }
  // …"is" or, of several atoms, "are": "the end carbons are tetrahedral and
  // the central carbon is trigonal planar" (20.3's printed 47(b)).
  for (const match of text.matchAll(new RegExp(`\\bthe\\s+${NAME}\\s+(?:is|are)\\s+([a-z][a-z\\s-]*?)\\s*(?=[,;.]|\\sand\\s|$)`, 'gi'))) {
    entries.push({ label: foldedPlain(match[1]), value: foldedPlain(match[2]) });
  }
  // "all are tetrahedral except the right-most two carbons, which are
  // trigonal planar" (20.3's printed 47(e)): the excepted atoms, and the
  // OTHER atoms, which a closing names by that word.
  const except = new RegExp(`\\ball\\s+(?:[a-z]+\\s+)?are\\s+([a-z][a-z\\s-]*?)\\s+except\\s+the\\s+([a-z]+(?:[\\s-]+[a-z]+){0,4}),?\\s+which\\s+(?:is|are)\\s+([a-z][a-z\\s-]*?)\\s*(?=[,;.]|$)`, 'i').exec(text);
  if (except) entries.push({ label: foldedPlain(except[2]), value: foldedPlain(except[3]) }, { label: `other ${foldedPlain(except[2]).split(' ').pop()}`, value: foldedPlain(except[1]) });
  const both = new RegExp(`\\bboth\\s+the\\s+${NAME}\\s+and\\s+the\\s+${NAME}\\s+are\\s+([a-z][a-z\\s-]*?)\\s*(?=[,;.]|$)`, 'i').exec(text);
  if (both) entries.push({ label: foldedPlain(both[1]), value: foldedPlain(both[3]) }, { label: foldedPlain(both[2]), value: foldedPlain(both[3]) });
  return new Set(entries.map((entry) => entry.label)).size >= 2 ? entries : [];
}

/** Of `labelledValues`, the name an item's closing sentence asks ("Enter the molecular structure.") by a word no other name has, with its values; null when it names none, or more than one. */
function askedLabel(entries, question) {
  const closing = ` ${foldedPlain(askedClosing(question))} `;
  const labels = [...new Set(entries.map((entry) => entry.label))];
  // A word is read in the singular, so "the end carbons" and "the central
  // carbon" share "carbon" and are told apart by "end" and "central", and
  // "the end carbon atoms" names the first (20.3's printed 47(b)).
  const singular = (word) => (word.length > 3 && /[^s]s$/.test(word) ? word.slice(0, -1) : word);
  const words = (label) => label.split(' ').filter(Boolean).map(singular);
  const closingWords = ` ${closing.trim().split(' ').map(singular).join(' ')} `;
  const own = (label) => words(label).filter((word) => labels.filter((other) => words(other).includes(word)).length === 1);
  const asked = labels.filter((label) => own(label).some((word) => closingWords.includes(` ${word} `)));
  return asked.length === 1 ? { label: asked[0], values: entries.filter((entry) => entry.label === asked[0]).map((entry) => entry.value) } : null;
}

/**
 * A yes-or-no item on a lettered part whose formula the answer lists, or
 * not, in a sentence (`judgeKeyedUnit`): `{ wanted, sentence }`, or null
 * when the item is not yes or no, the part is no formula, or no sentence of
 * the answer lists two or more formulas. A part's own aside ("PCl₃ (P is
 * the central atom)") is no part of its formula.
 */
export function listedPart(unit, item) {
  const options = (item.options || []).map((option) => foldedPlain(option));
  if (options.length !== 2 || !options.includes('yes') || !options.includes('no')) return null;
  if (unit.partText === null || unit.partText === undefined) return null;
  // The part as the question prints it, after its question mark ("…a dipole
  // moment? ClO₂⁻"), where the source's MathML part ("ClO 2 −") reads two ways.
  const asFormula = (text) => chemCanon(String(text ?? '').replace(/\([^)]*\)/g, ' ').replace(/[.\s]+$/, '').trim(), 'formula');
  const part = asFormula(String(item.question).split('?').pop()) ?? asFormula(unit.partText);
  if (!part) return null;
  const formulaOf = (piece) => chemCanon(piece.replace(/^\s*(?:(?:only|and|also|both)\s+)+/i, '').replace(/(?:\s+[a-z]+)+\s*\.?\s*$/, '').trim(), 'formula');
  const lists = String(unit.answer).split(/(?<=\.)\s+(?=[A-Z])/).map((sentence) => ({
    sentence, formulas: sentence.split(/,|\s+and\s+/).map(formulaOf).filter(Boolean),
  })).filter((entry) => entry.formulas.length >= 2);
  if (!lists.length) return null;
  const asked = new Set(foldedPlain(item.question).split(' ').filter((word) => word.length > 3));
  const shared = (sentence) => foldedPlain(sentence).split(' ').filter((word) => asked.has(word) || asked.has(word.replace(/s$/, ''))).length;
  const [best] = [...lists].sort((a, b) => shared(b.sentence) - shared(a.sentence));
  return { wanted: best.formulas.includes(part) ? 'yes' : 'no', sentence: best.sentence };
}

/**
 * The sentence of an unlettered unit's answer that lists the ONE member of
 * the stem's list an item asks about — the text after the question's last
 * colon ("…in binary ionic compounds: Mg?") — where the answer sorts the
 * list in sentences, each opening with its members ("Mg, In, Cs, Pb, and Co
 * would form cations …"); null otherwise.
 */
function sortedSentence(unit, question) {
  if (unit.partText !== null && unit.partText !== undefined) return null;
  const members = listMembers(unit.stem);
  const at = String(question).lastIndexOf(':');
  if (members.length < 2 || at === -1) return null;
  const asked = tightMember(String(question).slice(at + 1).replace(/[?.]\s*$/, ''));
  if (!members.some((member) => tightMember(member) === asked)) return null;
  const sentences = String(unit.answer).split(/(?<=\.)\s+(?=[A-Z])/);
  const opening = (sentence) => sentence.split(/,|\s+and\s+/).map((piece) => tightMember(piece.trim().split(/\s+/)[0] ?? ''));
  const holding = sentences.filter((sentence) => opening(sentence).includes(asked));
  return sentences.length >= 2 && holding.length === 1 ? holding[0] : null;
}

/** A label set before an equation with a colon ("complete ionic equation: …") or after it in parentheses ("… (net)", "… ( molecular )"); a state symbol, of one or two letters, is never one, nor a condition "(in base)". */
/**
 * A condition the source sets over an answer's arrow (MathML `<m:mover>`,
 * read as the text right after the arrow): words ("→ countercurrent
 * fractionating tower 2Cs ( g ) …", 18.2's printed 1) or Δ ("→ Δ XeF 6 ( s )",
 * 18.12). No species: the equation is compared without it, so the page's key
 * without the words is the source's equation (the stem names the condition).
 */
// …or water, the solvent, set over the arrow with no state of its own and
// a product right after it: "→ H 2 O Fe ( OH ) 3 ( s ) + …" (19.1's printed
// 21(b)). Water as a product carries its state or a "+" ("2H 2 O ( l )").
export const CONDITION_OVER_ARROW = /([⟶→⇌])\s*(?:Δ\s*|(?:[a-z]{4,}\s+)+|H\s*_?\s*2\s*O\s+(?=\d*\s*[A-Z[]))(?=\d*\s*[A-Z([])/g;
export const withoutArrowCondition = (text) => String(text ?? '').replace(CONDITION_OVER_ARROW, '$1 ');

// A label BEFORE its equation may open with a capital and carry a word in
// parentheses — "Cathode (reduction): … ; Anode (oxidation): … ; Overall
// reaction: …" (18.2's printed 3) — read as "cathode reduction", "anode
// oxidation", "overall reaction"; its third group is that parenthesis.
// A clause of time before its equation — "As CN^{−} is added, Ag^{+} … As
// more CN^{−} is added, …" (19.1's printed 23), the fifth group — ends the
// equation before it and labels none: "as CN⁻ is added" and "as more CN⁻ is
// added" share every word but one, and the second introduces two equations,
// so no closing could name one of the three by it. An item is held to its
// equation by the formulas its closing names (`byNamedSpecies`).
const EQUATION_LABEL = /\b([A-Za-z][a-z]{2,}(?:\s+[a-z]{3,})*)\s*\(\s*([a-z]{3,})\s*\)\s*:|\(\s*([a-z]{3,}(?:\s+[a-z]{3,})*)\s*\)|\b([A-Za-z][a-z]{2,}(?:\s+[a-z]{3,})*)\s*:|\b(As\s(?:more\s)?[^,;:]{1,30}?\sis\s(?:added|heated|removed|cooled)),/g;

/**
 * The equations an answer prints, in order, as `{ label, canon, printed }` —
 * one per equation the grader's parser reads, `label` the words the answer
 * names it by or ''. Chapter 4 prints several equations to one part in three
 * ways: separated by semicolons (4.1's "2Mg + O₂ ⟶ 2MgO; 4Al + 3O₂ ⟶ …; 4Fe
 * + …", one per metal), labelled before ("complete ionic equation: …, net
 * ionic equation: …"), and labelled after with nothing between them ("…
 * (complete) … (net)", one math element; "… ( molecular ) … ( complete ionic
 * ) … (net ionic)"). A condition the answer repeats after an equation ("(in
 * base)") is the stem's, not a species.
 */
/**
 * A model answer in the book's print whose equations stand on lines of their
 * own, which the page reader runs together ("… ⟶ Na₂O₂ Sr + I₂ ⟶ SrI₂, …",
 * 18.1's printed 3: three lines of three): split where one equation ends and
 * the next begins — a space between two species with no "+", arrow, or
 * comma between them. Only where two or more arrows stand; the book's print
 * puts no space inside a species but a state's comma ("(s, graphite)").
 */
export function equationRuns(model) {
  const text = String(model ?? '');
  if ((text.match(/[⟶→⇌]/g) || []).length < 2) return text;
  return text.replace(/(?<=[^\s+⟶→⇌,;:])\s+(?=[^\s+⟶→⇌,;:])/g, (gap, at) => (/\(\s*[a-z]+,\s*$/.test(text.slice(0, at)) ? gap : ' ; '));
}

/**
 * Whether an answer is its equations and nothing else (a trailing colon or
 * semicolon aside): "CH ≡ CCH 2 CH 3 + 2 I 2 ⟶ CHI 2 CI 2 CH 2 CH 3" (20.1),
 * "… + H 2 O:" (20.3). Words beside an equation make it no such answer.
 */
export function equationsOnly(answer) {
  const equations = answerEquations(answer);
  if (!equations.length) return false;
  let rest = withoutArrowCondition(String(answer ?? ''));
  for (const { printed } of equations) rest = rest.replace(printed, ' ');
  return /^[\s.,;:]*$/.test(rest);
}

export function answerEquations(answer) {
  const text = withoutArrowCondition(answer);
  const entries = [];
  let at = 0;
  let before = '';
  const push = (segment, after) => {
    for (const piece of segment.split(';')) {
      // The Brønsted-Lowry roles printed under the species and read after
      // the equation — "… ⟶ Mg²⁺(aq) + 2Cl⁻(aq) + 2H₂O(l) BB BA CB CA"
      // (14.3's printed 8) — are no part of it.
      // …nor is the constant's expression printed after the equation, and
      // what follows it — "LaF 3 ( s ) ⇌ La^{3+} ( a q ) + 3F^{−} ( a q ) K sp
      // = [ La^{3+} ] [ F^{−} ]^{3}" (15.1's printed 9), "… K sp = [ Mg^{2+} ]
      // [ OH^{−} ]^{2} 1.23 × 10^{−3} g Mg(OH) _2" (its printed 57): the
      // expression is read by `sourceMassActions`.
      // …nor is a half-reaction's standard potential printed after it, "…
      // + 2e^{−} E anode ° = 0.34 V" (17.5's printed 33 (a)), and a
      // half-reaction written as a multiple, "2 × ( Ag^{+} ( a q ) + e^{−} ⟶
      // Ag ( s ) )", is that half-reaction: the multiple only matches the
      // electrons of the cell, and a key is in lowest terms.
      // (…and the colon an equation is printed with before its drawing, "… +
      // H 2 O:", 20.3's printed 25.)
      const printed = piece.trim().replace(/^[,.]\s*|[,.:]\s*$/g, '').replace(/\s*\(in [a-z ]+\)\s*$/, '')
        .replace(/(?:\s+(?:BA|BB|CA|CB)){2,}\s*$/, '')
        .replace(/([⇌⟶].*?)\s+[KQ]\s*_?\s*\{?\s*(?:sp|c|p|P|eq|a|b|w|f|d)?\s*\}?\s*=\s*\[.*$/, '$1')
        .replace(/([⇌⟶].*?)\s+E\s+(?:[a-z]+\s+)?°\s*(?:[a-z]+\s+)?=\s*[-−+]?\d[\d.]*\s*V\s*$/, '$1')
        .replace(/^\d+\s*×\s*\(\s*(.*[⇌⟶].*?)\s*\)$/, '$1').trim();
      const canon = printed ? chemCanon(printed, 'equation') : null;
      if (canon) { entries.push({ label: (after || before).toLowerCase(), canon, printed }); continue; }
      // A sentence printed after the equation on a line of its own — "C 6 H
      // 6 ( l ) + 7.5 O 2 ( g ) ⟶ 3H 2 O( g ) + 6CO 2 ( g ) There are 7.5
      // moles of gas initially, …" (16.2's printed 19; the CNXML's
      // <newline/> is flattened to a space) — is no part of it: the
      // equation is read up to the first word of three letters or more (no
      // element's symbol) that opens a run of words. Only in an answer of ONE
      // equation: where a sentence introduces a second ("… + H 2 O ( l )
      // Excess base is removed by the reaction: OH^{−} …", 14.3's
      // fs-idm81726160), the sentence is that equation's label, and the
      // pair stays unread as before.
      const arrow = (text.match(/[⟶⇌→]|->|<=>/g) || []).length === 1 ? printed.search(/[⟶⇌→]|->|<=>/) : -1;
      const opens = arrow === -1 ? -1 : printed.slice(arrow).search(/\s[A-Z][a-z]{2,}\s+[a-z]{2,}\b/);
      const head = opens === -1 ? '' : printed.slice(0, arrow + opens).trim();
      const cut = head ? chemCanon(head, 'equation') : null;
      if (cut) { entries.push({ label: (after || before).toLowerCase(), canon: cut, printed: head }); continue; }
      // Two equations to one part separated by a comma (14.1's 13(a): "NH₃ +
      // H₃O⁺ ⟶ …, NH₃ + OCH₃⁻ ⟶ …"): each comma piece read, where every
      // one is an equation (a state's comma, "(s, graphite)", splits none).
      const commaPieces = printed.split(/,(?![^()]*\))/).map((part) => part.trim()).filter(Boolean);
      const read = commaPieces.length >= 2 ? commaPieces.map((part) => ({ part, canon: chemCanon(part, 'equation') })) : [];
      if (read.length && read.every((entry) => entry.canon)) {
        for (const entry of read) { entries.push({ label: (after || before).toLowerCase(), canon: entry.canon, printed: entry.part }); }
        continue;
      }
      // Two equations or more run together in one math element with nothing
      // between them — "Xe ( g ) + 3F 2 ( g ) → Δ XeF 6 ( s ) XeF 6 ( s ) +
      // 3H 2 ( g ) ⟶ 6HF ( g ) + Xe ( g )" (18.12's printed 115, the Δ read
      // off by `withoutArrowCondition`): split after a state where every
      // piece then reads as one equation, and only where exactly one such
      // split does. A sentence before them ("the balanced reactions are:")
      // introduces them all and is the label of neither.
      const run = runTogetherEquations(printed);
      if (run) for (const entry of run) entries.push({ label: '', canon: entry.canon, printed: entry.printed });
    }
    before = '';
  };
  for (const match of text.matchAll(EQUATION_LABEL)) {
    const segment = text.slice(at, match.index);
    if (match[3]) push(segment, match[3]);
    else { push(segment, ''); before = match[1] ? `${match[1]} ${match[2]}` : match[4] ?? ''; }
    at = match.index + match[0].length;
  }
  push(text.slice(at), '');
  return entries;
}

/**
 * Equations printed one after another with only a space between them (one
 * math element, 18.12's printed 115), as `[{ printed, canon }]`, or null:
 * the text is cut after a state's ")" before a coefficient or a formula,
 * every piece holding one arrow and reading as an equation that balances
 * (`equationBalance`), and the reading
 * is taken only where exactly one way of cutting gives it.
 */
function runTogetherEquations(text) {
  const arrows = (part) => (part.match(/[⟶→⇌]/g) || []).length;
  const ways = (rest) => {
    if (arrows(rest) === 1) {
      const canon = chemCanon(rest, 'equation');
      return canon && equationBalance(rest).balanced ? [[{ printed: rest, canon }]] : [];
    }
    const found = [];
    for (const cut of rest.matchAll(/\)\s+(?=\d*\s*[A-Z[(])/g)) {
      const head = rest.slice(0, cut.index + 1).trim();
      if (arrows(head) !== 1) continue;
      const canon = chemCanon(head, 'equation');
      if (!canon || !equationBalance(head).balanced) continue;
      for (const tail of ways(rest.slice(cut.index + cut[0].length).trim())) found.push([{ printed: head, canon }, ...tail]);
    }
    return found;
  };
  if (arrows(text) < 2) return null;
  const found = ways(String(text).trim());
  return found.length === 1 ? found[0] : null;
}

/** An equation's canonical reading ("15O2 + 2C6H6 -> 12CO2 + 6H2O") as its two sides, each species → coefficient; null if unread. */
function equationSides(canon) {
  const sides = String(canon ?? '').split(/\s+(?:->|<=>)\s+/);
  if (sides.length !== 2) return null;
  return sides.map((side) => new Map(side.split(/\s+\+\s+/).map((term) => {
    const match = /^(\d+(?:\.\d+)?)(.+)$/.exec(term.trim());
    return match ? [match[2], Number(match[1])] : [term.trim(), 1];
  })));
}

/**
 * Whether one equation's canonical reading is another's with every
 * coefficient multiplied by one factor other than 1 (`2C6H6 + 15O2 ->
 * 12CO2 + 6H2O` of `1C6H6 + 7.5O2 -> 3H2O + 6CO2`): the same species on the
 * same sides, under the same arrow.
 */
export function scaledEquation(a, b) {
  if (!a || !b || a === b || /<=>/.test(a) !== /<=>/.test(b)) return false;
  const [x, y] = [equationSides(a), equationSides(b)];
  if (!x || !y) return false;
  let factor = null;
  for (const at of [0, 1]) {
    if (x[at].size !== y[at].size) return false;
    for (const [species, coef] of x[at]) {
      if (!y[at].has(species)) return false;
      const ratio = coef / y[at].get(species);
      if (factor === null) factor = ratio;
      else if (Math.abs(ratio - factor) > 1e-9) return false;
    }
  }
  return factor !== null && Math.abs(factor - 1) > 1e-9;
}

/**
 * Whether `key` (a canonical reading) is the equation `source` with every
 * coefficient multiplied by the one factor that makes them the smallest
 * whole numbers, where `source` prints a coefficient that is not whole or
 * whole coefficients with a common factor.
 */
export function lowestWholeOf(key, source) {
  const [k, s] = [equationSides(key), equationSides(source)];
  if (!k || !s || !scaledEquation(key, source)) return false;
  const sourceCoefficients = s.flatMap((side) => [...side.values()]);
  const coefficients = k.flatMap((side) => [...side.values()]);
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  // A source in fractions (16.2's printed 19), or in whole numbers with a
  // common factor — "2Li⁺ + 2e⁻ ⟶ 2Li(l)" (18.2's printed 3), a
  // half-reaction doubled to match the other electrode's electrons.
  const fractional = sourceCoefficients.some((coef) => !Number.isInteger(coef));
  const multiple = !fractional && sourceCoefficients.reduce(gcd) > 1;
  return (fractional || multiple)
    && coefficients.every(Number.isInteger) && coefficients.reduce(gcd) === 1;
}

/** Each side's species with its printed state, coefficients dropped: "2C₆H₆(l) + 15O₂(g) ⟶ …" and "C₆H₆(l) + 15⁄2O₂(g) ⟶ …" agree. */
export function sameSpeciesStates(a, b) {
  // A charge is written alike in both — "Li⁺" and the source's "Li^{+}" —
  // and the terms are split at a spaced plus, so a charge's own "+" splits
  // nothing (18.2's printed 3: "2Li^{+} + 2e^{−} ⟶ 2Li ( l )").
  const read = (text) => String(text).normalize('NFKC').replace(/[\^{}*]/g, '').replace(/[−–]/g, '-').split(/⟶|⇌|→|->|<=>/)
    .map((side) => side.split(/\s\+\s/).map((term) => term.replace(/\s+/g, '')).filter(Boolean).map((term) => term.replace(/^[\d.]+(?:[⁄/]\d+)?/, '')).sort().join(' + '));
  const [x, y] = [read(a), read(b)];
  return x.length === 2 && x.length === y.length && x.every((side, at) => side === y[at]);
}

/**
 * Of an answer's several equations, the one an item's closing sentence asks
 * for, or null when it names none: by a word only one equation's label holds
 * ("Enter the net ionic equation." → the equation labelled "net ionic" or
 * "net"), or, the equations unlabelled, by the one element it names whose
 * symbol stands in exactly one of them ("Enter the equation for the reaction
 * of magnesium." → the equation with Mg). Returns the equations it could be.
 */
function askedEquations(equations, question) {
  // A sentence may close inside a parenthesis: "(Assume the iron oxide contains Fe³⁺ ions.) Enter …".
  // A typing sentence after the closing ("Type an electron as e-.", which a
  // half-reaction item ends with) is no part of the ask (17.5's printed 33).
  // "half-reaction" is one word: folded to "half reaction" its "reaction"
  // named an "overall reaction" label too (18.2's printed 3).
  const closing = ` ${foldedPlain((String(question).split(/(?<=[.?!:][)”’"]?)\s+/).filter((sentence) => !/^Type\b/.test(sentence.trim())).pop() ?? '').replace(/\bhalf-reactions?\b/gi, 'halfreaction'))} `;
  const labels = [...new Set(equations.map((entry) => entry.label).filter(Boolean))];
  const wordsOf = (label) => foldedPlain(label).split(' ').filter(Boolean);
  const unique = (label) => wordsOf(label).filter((word) => labels.filter((other) => wordsOf(other).includes(word)).length === 1);
  const byLabel = equations.filter((entry) => entry.label && unique(entry.label).some((word) => closing.includes(` ${word} `)));
  if (byLabel.length && new Set(byLabel.map((entry) => entry.label)).size === 1) return byLabel;
  const named = byNamedSpecies(equations, question);
  if (named) return named;
  if (labels.length) return null;
  return byElement(equations, closing) ?? byReactant(equations, question);
}

/**
 * Of several equations, labelled or not, the ONE that holds every formula the
 * closing sentence names, on either side, where it names two or more:
 * "Enter the equation for the reaction of Ag⁺ that forms AgCN." → of 19.1's
 * printed 23 ("Ag⁺ + CN⁻ ⟶ AgCN", "Ag⁺ + 2CN⁻ ⟶ [Ag(CN)₂]⁻", "AgCN + CN⁻ ⟶
 * [Ag(CN)₂]⁻") the first. Null otherwise.
 */
function byNamedSpecies(equations, question) {
  const closing = String(question).split(/(?<=[.?!:][)”’"]?)\s+/).filter((sentence) => !/^Type\b/.test(sentence.trim())).pop() ?? '';
  const speciesOf = (entry) => entry.canon.split(/\s*(?:->|<=>)\s*|\s+\+\s+/).map((species) => species.trim().replace(/^\d+(?:\.\d+)?/, ''));
  const named = [...new Set(closing.split(/\s+/).map((word) => chemCanon(word.replace(/[.,;:?]+$/, ''), 'formula')).filter(Boolean))];
  if (named.length < 2) return null;
  const holding = equations.filter((entry) => named.every((formula) => speciesOf(entry).includes(formula)));
  return holding.length === 1 ? holding : null;
}

/**
 * Of several unlabelled equations, the one whose reactants hold the ONE
 * formula the closing sentence names that stands among the reactants of
 * exactly one of them: "Enter the equation for the reaction of NH₃ with
 * H₃O⁺." → of 14.1's 13(a) "NH₃ + H₃O⁺ ⟶ …, NH₃ + OCH₃⁻ ⟶ …" the first
 * (NH₃ is in both and decides nothing). Null otherwise.
 */
function byReactant(equations, question) {
  const closing = String(question).split(/(?<=[.?!:][)”’"]?)\s+/).pop();
  const reactantsOf = (entry) => entry.canon.split(/\s*(?:->|<=>|⟶|⇌)\s*/)[0].split(/\s+\+\s+/).map((species) => species.replace(/^\d+/, '').replace(/\([a-z]+\)$/, ''));
  const named = String(closing).split(/\s+/).map((word) => chemCanon(word.replace(/[.,;:?]+$/, ''), 'formula')).filter(Boolean);
  const telling = [...new Set(named)].filter((formula) => equations.filter((entry) => reactantsOf(entry).includes(formula)).length === 1);
  if (telling.length === 1) return equations.filter((entry) => reactantsOf(entry).includes(telling[0]));
  if (telling.length) return null;
  // Elements named in words, as the elements themselves ("Enter the equation
  // for the reaction of xenon with fluorine.", 18.12's printed 115, over
  // "Xe + 3F₂ ⟶ XeF₆" and "XeF₆ + 3H₂ ⟶ 6HF + Xe"): each named element read
  // as its free form among the reactants (Xe, F₂), and the one equation
  // that holds every such form a named element finds — where the elements
  // that find one all find the same one, and none finds two.
  const folded = ` ${foldedPlain(closing)} `;
  const free = (symbol) => (entry) => reactantsOf(entry).some((species) => new RegExp(`^${symbol}\\d*$`).test(species));
  const found = [...ELEMENT_BY_NAME].filter(([name]) => folded.includes(` ${name} `))
    .map(([, symbol]) => equations.filter(free(symbol))).filter((hits) => hits.length);
  if (!found.length || found.some((hits) => hits.length !== 1) || new Set(found.map((hits) => hits[0])).size !== 1) return null;
  return found[0];
}

/**
 * Of several printed formulas or equations (`{ printed }`), the one that
 * holds the ONE element a closing sentence names, when exactly one does:
 * "Enter the formula of barium nitrate." → of "Ba(NO₃)₂, KClO₃" the one with
 * Ba (4.1). Null when the sentence names no element, or several, or the
 * element stands in more than one.
 */
/** A formula as its characters, sub- and superscripts folded and spaces gone: "Cl _2" and "Cl₂" are "Cl2". */
const formulaChars = (value) => String(value ?? '').normalize('NFKC').replace(/[\s_{}^$]/g, '').replace(/[−–]/g, '-');

/**
 * A fill-in key held to the ONE number of several that its closing sentence
 * asks for, where the answer says which is which in a way the "3 protons, 4
 * neutrons" reading above does not. Returns what was asked ("the number for
 * P") when the key is not that number — `{ what, numerals }`, the numbers
 * the answer does give for it — else null.
 *
 *   An element's symbol before each signed number — "H +1, P +5, O −2" (4.2,
 *   oxidation states): the item that closes "Enter the oxidation state of P
 *   …" is keyed with P's number, sign and all.
 *   A unit and a formula after each number — "0.435 mol Na, 0.217 mol Cl₂,
 *   15.4 g Cl₂" (4.3): "Enter the number of moles of Cl₂." is keyed with the
 *   amount in mol OF Cl₂, "Enter the mass of Cl₂ in grams." with the mass. A
 *   formula the answer prints no amount of in that unit is read by the unit
 *   alone: 4.3's "18.86 mol CuO, 2.330 kg CuCO₃" answers the moles of
 *   CuCO₃ asked with the moles of CuO, which equal them (1:1).
 */
/** The pressure unit a text opens with ("atm", "atmospheres", "kilopascals", "mm Hg"), or null. */
const PRESSURE_FAMILIES = [
  ['atm', /^(?:atm\b|atmospheres?\b)/i],
  ['torr', /^torr\b/i],
  ['kPa', /^(?:kPa\b|kilopascals?\b)/i],
  ['mm Hg', /^(?:mm\s*Hg\b|millimeters?\s+of\s+mercury\b)/i],
  ['bar', /^bars?\b/i],
  ['psi', /^(?:psi\b|lb\s*in\b|pounds\s+per\s+square\s+inch\b)/i],
  ['Pa', /^(?:Pa\b|pascals?\b)/],
];
function pressureFamily(text) {
  const opening = String(text ?? '').trim();
  return PRESSURE_FAMILIES.find(([, pattern]) => pattern.test(opening))?.[0] ?? null;
}
/** Each number of an answer with the pressure unit printed after it: [{ numeral, unit }]. */
function measuredUnits(answer) {
  const out = [];
  for (const piece of String(answer ?? '').split(/[;]|,(?!\d{3})|\s(?:or|and)\s/)) {
    const [numeral] = printedNumerals(piece);
    if (!numeral) continue;
    const unit = pressureFamily(piece.slice(piece.indexOf(numeral.printed) + numeral.printed.length));
    if (unit) out.push({ numeral, unit });
  }
  return out;
}

/**
 * A value per species, each after its concentration in square brackets or
 * its pressure P — "[NO _2 ] = 1.17 × 10^{−3} M ; [N _2 O _4 ] = 0.128 M",
 * "[H _2 S] = 0.810 atm, [H _2 ] = 0.014 atm, …", "P N 2 O 3 = 1.90 atm and
 * P NO = P NO 2 = 1.90 atm", "[ OH^{−} ] = [ NH 4^{+} ] = 0.0021 M ; …"
 * (13.4: one fill-in per species) — as `[{ formula, numeral }]`, every label
 * of a chain given the chain's one number.
 */
export function speciesValues(answer) {
  // A check's arithmetic after the values — "… [Cl^{−} ] = 0.025 M . Check:
  // ( 6.4 × 10^{−9} M )/( 0.025 M ) × 100% = 2.6 × 10^{−5} % …" (15.1's
  // printed 15) — is no species' value.
  answer = String(answer ?? '').replace(/\s*\.?\s*\bCheck:[\s\S]*$/, '');
  const direct = speciesRun(answer);
  if (direct.length) return direct;
  // A judgment, then the species one after another with no separator — "The
  // change in initial concentration of common ion may be neglected. [Ba^{2+}
  // ] = 2.4 × 10^{–4} M [F^{–} ] = 0.313 M" (15.1's printed 17).
  const judged = /^[^[]*?[.)]\s*(\[[^\]]+\]\s*=[\s\S]+)$/.exec(answer);
  if (judged) {
    const run = speciesRun(judged[1].replace(/(\d|\bM)\s+(?=\[)/g, '$1; '));
    if (run.length) return run;
  }
  // A worked answer that ends with the species one after another and no
  // separator between them — "… Thus, the concentrations of solute species
  // at equilibrium are: [H 3 O^{+} ] = [ClO^{–} ] = 1.6 × 10^{−5} M
  // [HClO^{–} ] = 0.0092 M [OH^{−} ] = 6.1 × 10^{−10} M" (14.3's printed 35,
  // one line each in the source): the run after "are:", read one bracket at
  // a time.
  const tail = /\bat equilibrium are:\s*([\s\S]+)$/.exec(String(answer ?? ''));
  return tail ? speciesRun(tail[1].replace(/(\d|\bM)\s+(?=\[)/g, '$1; ')) : [];
}

function speciesRun(answer) {
  // Each species once: an answer that gives two sets ("[A] = 0.1 M, …; and
  // [A] = 0.01, …", 13.4's [1]) is no value per species.
  // A value printed right after its bracket with no "=" — "[C _6 H _4 (CO
  // _2 H) _2 ] 7.2 × 10^{−3} M , … = [H _3 O^{+} ] 2.8 × 10^{−3} M" (14.5's
  // printed 49) — is that species' value all the same.
  const entries = String(answer ?? '').split(/[,;]|\s+and\s+/).flatMap((piece) => {
    let links = piece.replace(/\]\s+(?=[−–-]?\d)/g, '] = ').split('=');
    if (links.length < 2) return [];
    // The value first: "6.4 × 10^{−9} M = [Ag^{+} ]", "7.8 × 10^{–3} M = [
    // SO 4^{2−} ] = [Ca^{2+} ]" (15.1's printed 15 and 23).
    if (!printedNumerals(links.at(-1))[0] && /^\s*\[[^\]]+\]\s*$/.test(links.at(-1)) && /^\s*[−–-]?\d[^[\]]*$/.test(links[0])) links = [...links.slice(1), links[0]];
    const numeral = printedNumerals(links.at(-1))[0];
    const labels = links.slice(0, -1).map((link) => /^\s*\[\s*(.+?)\s*\]\s*$/.exec(link)?.[1] ?? /^\s*P\s*_?\s*([A-Z][A-Za-z0-9 _()^{}+−–-]*?)\s*$/.exec(link)?.[1]);
    if (!numeral || !labels.every(Boolean)) return [];
    return labels.map((label) => ({ formula: formulaChars(label), numeral }));
  });
  return new Set(entries.map((entry) => entry.formula)).size === entries.length ? entries : [];
}

/**
 * The logarithms an answer prints by label — "pH = 3.587; pOH = 10.413",
 * "pOH = 11.6, pH = 2.4", "pOH = pH = 6.5156" — as `{ label, numeral }`,
 * the numeral the last of the piece's links; each label once, else none.
 */
export function labelledLogarithms(answer) {
  const entries = String(answer ?? '').split(/[;,]/).flatMap((piece) => {
    const links = piece.split('=');
    if (links.length < 2 || !/^\s*p(?:OH|H|K[ab]?)\s*$/.test(links[0])) return [];
    const numeral = printedNumerals(links.at(-1))[0];
    if (!numeral) return [];
    return links.slice(0, -1).map((link) => link.trim()).filter((link) => /^p(?:OH|H|K[ab]?)$/.test(link)).map((label) => ({ label, numeral }));
  });
  return new Set(entries.map((entry) => entry.label)).size === entries.length ? entries : [];
}

/**
 * The ions a closing sentence names in words, as `formulaChars` writes their
 * formulas: 14.2's "Enter the hydronium ion concentration in mol/L." over
 * "[H₃O⁺] = 3.0 × 10⁻⁷ M; [OH⁻] = 3.3 × 10⁻⁸ M" names H3O+. Read by this
 * gate and the coverage gate alike.
 */
export function ionsNamedInWords(closing) {
  const named = [];
  if (/\bhydronium ion\b/i.test(closing)) named.push('H3O+');
  if (/\bhydroxide ion\b/i.test(closing)) named.push('OH-');
  // (15.1: "Find the concentration of iodate ions …", "the concentration of sulfate ion".)
  if (/\biodate ions?\b/i.test(closing)) named.push('IO3-');
  if (/\bsulfate ions?\b/i.test(closing)) named.push('SO42-');
  return named;
}

/** The labels of a Brønsted-Lowry role answer, and the closing words that ask each. */
const PROTON_ROLES = [['CB', /\bconjugate base\b/i], ['CA', /\bconjugate acid\b/i], ['BA', /\bbr(?:ø|o)nsted[- ]lowry acid\b/i], ['BB', /\bbr(?:ø|o)nsted[- ]lowry base\b/i]];

/**
 * The options of a choice that carry the role its closing asks, by the
 * answer's labels — "HNO _3 (BA), H _2 O(BB), H _3 O^{+} (CA), NO 3^{−} ( CB )"
 * — or null when the answer labels no two species or the closing asks no
 * one role. An option is read as a formula (`chemCanon`).
 */
export function roleLabelOption(answer, item) {
  const labelled = [...String(answer ?? '').matchAll(/([^,;:]+?)\s*\(\s*((?:BA|BB|CA|CB)(?:\s+and\s+(?:BA|BB|CA|CB))*)\s*\)/g)]
    .map((match) => ({ canon: chemCanon(match[1].trim(), 'formula'), roles: match[2].split(/\s+and\s+/) }))
    .filter((entry) => entry.canon);
  if (labelled.length < 2) return null;
  const closing = String(item.question).split(/(?<=[.?!:])\s+/).pop();
  const asked = PROTON_ROLES.filter(([, words]) => words.test(closing));
  if (asked.length !== 1) return null;
  const role = asked[0][0];
  return item.options.filter((option) => labelled.some((entry) => entry.roles.includes(role) && entry.canon === chemCanon(option, 'formula')));
}

/*
 * One value printed twice under a stem that asks it once — "41,360 J/mol or
 * 41.4 kJ/mol" (10.3), "1.235 × 10^{6} g (1235 kg)" (3.1), "0.353 m = 35.3
 * cm" (6.1), "0.973 or 97.3%" (21.3) — is one fill-in keyed with either
 * (playbook `two-units`). Each print with the unit written after it:
 * [{ numeral, unit }], the unit folded by `foldUnit`, or [] where the answer
 * is no such pair.
 */
const TWICE_VALUE = String.raw`[−–-]?\d[\d.,]*(?:\s*[×x]\s*10\s*\^\{[−–-]?\d+\})?`;
const TWICE_ABOUT = String.raw`(?:(?:about|approximately|roughly)\s+|[~≈]\s*)?`;
const TWICE_UNIT = String.raw`(?:\s*%|\s+[^;,()=]{1,30}?)?`;
const TWICE_FORMS = [
  // …after a label ("ΔH ="), or after the arithmetic that gives it ("( ( 1 )/( 2 ) )^{0.04} = 0.973 or 97.3%", 21.3's printed 15); the first print may open with "about" ("about 3350 years ago, or approximately 1340 BC", 21.3's second Check Your Learning).
  new RegExp(String.raw`^\s*(?:[^;,()=\d]{0,20}=\s*|[^;,=]{1,40}?=\s*)?${TWICE_ABOUT}(${TWICE_VALUE})(${TWICE_UNIT}),?\s+or\s+${TWICE_ABOUT}(${TWICE_VALUE})(\s*%|\s+[^;,()=]{1,30}?)?\s*(?:[;.]|$)`),
  new RegExp(String.raw`^\s*(${TWICE_VALUE})(\s+[^;,()=]{1,30}?)\s*\(\s*${TWICE_ABOUT}(${TWICE_VALUE})(\s*%|\s+[^;,()=]{1,30}?)\s*\)\s*\.?\s*$`),
  new RegExp(String.raw`^\s*(${TWICE_VALUE})(\s+[^;,()=]{1,24}?)\s*=\s*${TWICE_ABOUT}(${TWICE_VALUE})(\s*%|\s+[^;,()=]{1,30}?)\s*\.?\s*$`),
];
const UNIT_NAMES = [
  [/\bkilojoules?\b/gi, 'kJ'], [/\bjoules?\b/gi, 'J'], [/\bkilocalories?\b/gi, 'kcal'], [/\bcalories?\b/g, 'cal'],
  [/\bkilograms?\b/gi, 'kg'], [/\bmilligrams?\b/gi, 'mg'], [/\bgrams?\b/gi, 'g'], [/\bmoles?\b/gi, 'mol'],
  [/\bkilometers?\b/gi, 'km'], [/\bcentimeters?\b/gi, 'cm'], [/\bmillimeters?\b/gi, 'mm'], [/\bnanometers?\b/gi, 'nm'], [/\bpicometers?\b/gi, 'pm'], [/\bmeters?\b/gi, 'm'],
  [/\bmilliliters?\b/gi, 'mL'], [/\bliters?\b/gi, 'L'], [/\bpercent(?:age)?\b/gi, '%'], [/\byears?(?:\s+ago)?\b/gi, 'y'], [/\bseconds?\b/gi, 's'], [/\bminutes?\b/gi, 'min'], [/\bhours?\b/gi, 'h'], [/\bdays\b/gi, 'day'],
  [/\batmospheres?\b/gi, 'atm'], [/\bkilopascals?\b/gi, 'kPa'], [/\bpascals?\b/gi, 'Pa'], [/\bkelvins?\b/gi, 'K'],
];
/** A unit as one token: "kJ mol^{−1}", "kJ/mol", and "kilojoules per mole" are all "kJ/mol". */
export function foldUnit(text) {
  let unit = String(text ?? '').replace(/\*/g, '').trim().replace(/[.?]+$/, '');
  for (const [pattern, symbol] of UNIT_NAMES) unit = unit.replace(pattern, symbol);
  return unit
    .replace(/\s+per\s+/g, '/')
    .replace(/\s*([A-Za-zµμ°]+)\s*\^\s*\{?\s*[−–-]\s*1\s*\}?/g, '/$1')
    .replace(/\^\s*\{?\s*([23])\s*\}?/g, '$1').replace(/²/g, '2').replace(/³/g, '3')
    .replace(/\s+/g, '');
}
/** Which of `units` (folded) a sentence asks its number in: "Enter the mass in grams." → ["g"]. */
export function unitsAsked(sentence, units) {
  let text = String(sentence ?? '').replace(/\*/g, '');
  for (const [pattern, symbol] of UNIT_NAMES) text = text.replace(pattern, symbol);
  text = text.replace(/\s+per\s+/g, '/').replace(/\s*([A-Za-zµμ°]+)\s*\^\s*\{?\s*[−–-]\s*1\s*\}?/g, '/$1')
    .replace(/([A-Za-z])⁻¹/g, '$1^-1').replace(/\s*([A-Za-zµμ°]+)\^-1/g, '/$1');
  const escaped = (unit) => unit.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
  // The print with no unit ("0.973" of "0.973 or 97.3%") is the one a closing asks "as a decimal" or "as a fraction".
  const bare = /\bas an?\s+(?:decimal|fraction)\b/i.test(text) ? [''] : [];
  return [...new Set(units)].filter((unit) => (unit ? new RegExp(`\\b(?:in|as an?)\\s+${escaped(unit)}(?![A-Za-z/0-9^])`).test(text) : bare.length > 0));
}
export function printedTwice(answer) {
  const text = String(answer ?? '').replace(/\s+/g, ' ').trim();
  for (const form of TWICE_FORMS) {
    const match = form.exec(text);
    if (!match) continue;
    const entries = [[match[1], match[2]], [match[3], match[4]]]
      .map(([value, unit]) => ({ numeral: printedNumerals(value)[0], unit: foldUnit(unit) }));
    if (entries.every((entry) => entry.numeral) && entries[0].unit !== entries[1].unit) return entries;
  }
  return [];
}

/*
 * The product a closing asks by its electrode — "CaCl₂. Enter the mass, in
 * grams, of the product formed at the cathode." (17.7's printed 46, a trial
 * form that names no product, so the closing does not hand over what each
 * molten salt gives): the salt is the sentence before the closing, a binary
 * formula alone; its first element is the cation, reduced to the metal at the
 * cathode, and its second the anion, oxidized at the anode to the element
 * (written bare and diatomic, "Cl" and "Cl2", so either label is matched).
 * Read only for a binary salt; anything else names no product.
 */
export function electrodeProducts(question, closing) {
  const electrode = /\bat the (cathode|anode)\b/i.exec(String(closing));
  if (!electrode) return [];
  const sentences = String(question).trim().split(/(?<=[.?!][)”’"]?)\s+/);
  const salt = formulaChars(String(sentences.at(-2) ?? '').replace(/\.$/, ''));
  const parts = /^([A-Z][a-z]?)\d*([A-Z][a-z]?)\d*$/.exec(salt);
  if (!parts || parts[1] === parts[2]) return [];
  const element = electrode[1].toLowerCase() === 'cathode' ? parts[1] : parts[2];
  return [element, `${element}2`];
}

/**
 * The values of an answer that gives each element's number with its sign
 * AFTER it, as a charge prints — "H = 1+, C = 2+, and N = 3−" (18.4's
 * printed 47, oxidation numbers): `[{ symbol, numeral }]`, each numeral
 * signed (N's −3), or [] unless two or more symbols are read so.
 */
export function chargeStylePairs(answer) {
  const pairs = [...String(answer ?? '').matchAll(/(?<![A-Za-z])([A-Z][a-z]?)\s*=\s*(\d+)\s*([+−–-])(?![\d])/g)]
    .map((match) => ({ symbol: match[1], numeral: printedNumerals(`${match[3] === '+' ? '' : '−'}${match[2]}`)[0] }))
    .filter((entry) => entry.numeral && ALL_SYMBOLS.has(entry.symbol));
  return new Set(pairs.map((entry) => entry.symbol)).size >= 2 ? pairs : [];
}

/**
 * An answer that is ONE "Sym = n±" and nothing else — "P = 3−" (18.8's
 * printed (e), the source's oxidation states one part each) — under a
 * question that asks an oxidation state or number: `{ symbol, numeral }`,
 * the numeral signed (−3), else null. Elsewhere a lone "n−" is not read as
 * a sign (a charge, a range's dash).
 */
export function loneChargeStylePair(answer, question) {
  if (!/\boxidation (?:states?|numbers?)\b/i.test(String(question ?? ''))) return null;
  const match = /^\s*([A-Z][a-z]?)\s*=\s*(\d+)\s*([+−–-])\s*[.;]?\s*$/.exec(String(answer ?? ''));
  if (!match || !ALL_SYMBOLS.has(match[1])) return null;
  const numeral = printedNumerals(`${match[3] === '+' ? '' : '−'}${match[2]}`)[0];
  return numeral ? { symbol: match[1], numeral } : null;
}

/**
 * An oxidation state the answer prints as the metal's ION and nothing else —
 * "Sc^{3+}", "Cu^{+}", "Fe^{2+} and Fe^{3+}" (19.1's printed 25, "Give the
 * oxidation state of the metal for each of the following oxides") — under a
 * question that asks an oxidation state or number of that element:
 * `{ symbol, charges }`, the charges signed, else null. The element is the
 * one the closing names ("Enter the oxidation state of Fe …"); an ion of
 * another element is no answer to it.
 */
export function ionOxidationStates(answer, question) {
  if (!/\boxidation (?:states?|numbers?)\b/i.test(String(question ?? ''))) return null;
  const pieces = String(answer ?? '').trim().replace(/[.;]\s*$/, '').split(/\s*,\s*(?:and\s+)?|\s+and\s+/).filter(Boolean);
  const ions = pieces.map((piece) => /^([A-Z][a-z]?)\s*\^\s*\{?\s*(\d*)\s*([+−–-])\s*\}?$/.exec(piece.trim()));
  if (!ions.length || !ions.every(Boolean) || !ions.every((ion) => ALL_SYMBOLS.has(ion[1]))) return null;
  const symbols = new Set(ions.map((ion) => ion[1]));
  if (symbols.size !== 1) return null;
  const symbol = [...symbols][0];
  const asked = /\boxidation (?:state|number)s? of\s+([A-Z][a-z]?)\b/.exec(askedClosing(question))?.[1];
  if (asked && asked !== symbol) return null;
  const charges = [...new Set(ions.map((ion) => Number(ion[2] || 1) * (ion[3] === '+' ? 1 : -1)))].sort((a, b) => a - b);
  return { symbol, charges };
}

/**
 * A count the answer states as none of its noun — "The complex does not have
 * any unpaired electrons." (19.3's printed 45), "no unpaired electrons" —
 * under a closing that asks "the number of" that noun: true, else false.
 * Only the noun the closing asks; a clause that negates another ("does not
 * have any geometric isomers") says nothing of it.
 */
export function statedNone(answer, closing) {
  const asked = /\bnumber of\s+((?:[a-z]+\s+)?[a-z]+?)s?\b\s*\.?\s*$/i.exec(String(closing ?? '').trim().replace(/\s+(?:in|as)\s+.*$/, ''));
  if (!asked) return false;
  const noun = asked[1].toLowerCase();
  return new RegExp(`\\b(?:(?:does|do|did|will|would)\\s+not\\s+have\\s+any|has\\s+no|have\\s+no|there\\s+are\\s+no|no)\\s+${noun.replace(/\s+/g, '\\s+')}s?\\b`, 'i').test(String(answer ?? ''));
}

/**
 * An answer that lists several compounds, each opening its own
 * semicolon-separated segment with its formula and a colon or comma —
 * "SF _6 : S = 6+; SO _2 F _2 : S = 6+; KHS: S = 2−" (18.10's printed
 * oxidation states), "SO _2 , sp^{2} 4+; SO _3 , sp^{2} , 6+; H _2 SO _4 ,
 * sp^{3} , 6+" (18.10's printed 91, hybridization and oxidation state):
 * `[{ formula, rest }]`, the formula as `formulaChars` writes it. [] unless
 * every segment opens so and two or more distinct formulas are read.
 */
export function compoundSegments(answer) {
  const pieces = String(answer ?? '').trim().replace(/[\s.]+$/, '').split(';');
  const entries = pieces.map((piece) => /^\s*((?:[A-Z][a-z]?|[()])(?:[A-Za-z0-9()]|\s*_\s*\d+|\s+(?=[A-Z]))*)\s*[:,]\s*(.+?)\s*$/.exec(piece))
    .map((match) => match && { formula: formulaChars(match[1]), rest: match[2] });
  if (entries.length < 2 || !entries.every((entry) => entry && /^(?:[A-Z][a-z]?\d*|[()]\d*)+$/.test(entry.formula)
    && [...entry.formula.matchAll(/[A-Z][a-z]?/g)].every((symbol) => ALL_SYMBOLS.has(symbol[0])))) return [];
  return new Set(entries.map((entry) => entry.formula)).size === entries.length ? entries : [];
}

/** The one segment of `compoundSegments` whose formula the question names as a word, else null. */
export function askedCompoundSegment(answer, question) {
  const segments = compoundSegments(answer);
  if (!segments.length) return null;
  const words = new Set(String(question ?? '').split(/\s+/).map((word) => formulaChars(word.replace(/[.,;:?)]+$/, '').replace(/^\(/, ''))));
  const asked = segments.filter((segment) => words.has(segment.formula));
  return asked.length === 1 ? asked[0] : null;
}

/**
 * The oxidation state a compound-by-compound answer (`compoundSegments`)
 * gives the compound the item's question names, its segment ending in a
 * number with its sign AFTER it ("KHS: S = 2−" is −2; "SO _2 , sp^{2} 4+"
 * is +4), under a question or unit stem that asks an oxidation state or
 * number: `{ formula, numeral }`, else null. No other compound's number is
 * the item's key.
 */
export function compoundOxidationState(answer, question, stem = '') {
  if (!/\boxidation (?:states?|numbers?)\b/i.test(`${question ?? ''} ${stem ?? ''}`)) return null;
  const segment = askedCompoundSegment(answer, question);
  const value = segment && /(?:^|[\s,=])(\d+)\s*([+−–-])$/.exec(segment.rest);
  const numeral = value && printedNumerals(`${value[2] === '+' ? '' : '−'}${value[1]}`)[0];
  return numeral ? { formula: segment.formula, numeral } : null;
}

function heldNumber(answer, question, key) {
  // One value printed twice ("41,360 J/mol or 41.4 kJ/mol", 10.3) under a
  // closing that names the unit of one print ("Enter … in kJ/mol."): the
  // number printed with the OTHER unit is refused — 41,360 there is a
  // thousand times the answer the item asks. A closing that names neither
  // unit is read, as before.
  const twice = printedTwice(answer);
  if (twice.length) {
    const last = String(question).split(/(?<=[.?!][)”’"]?)\s+/).pop();
    const asks = unitsAsked(last, twice.map((entry) => entry.unit));
    if (asks.length === 1) {
      const under = twice.filter((entry) => entry.unit === asks[0]).map((entry) => entry.numeral);
      const other = twice.filter((entry) => entry.unit !== asks[0]).map((entry) => entry.numeral);
      if (!under.some((numeral) => sameNumeral(numeral, key)) && other.some((numeral) => sameNumeral(numeral, key))) {
        return { what: `the value ${asks[0] ? `in ${asks[0]}` : 'with no unit, as a decimal'} (the key is the number the source prints in ${twice.find((entry) => entry.unit !== asks[0]).unit || 'the other form'})`, numerals: under };
      }
    }
  }
  const closing = String(question).split(/(?<=[.?!][)”’"]?)\s+/).pop();
  // An oxidation number stated in words beside another quantity — "59.95%;
  // The oxidation number of titanium is +4." (10.6's rutile, one fill-in
  // each): an item whose closing asks the oxidation state or number is held
  // to the number the sentence gives, and one whose closing asks a percent
  // to the number printed with "%" — the percent under the oxidation-state
  // closing, or the 4 under the percent's, is refused.
  const stated = [...String(answer).matchAll(/\boxidation (?:numbers?|states?) of (?:the\s+)?[a-z]+(?:\s+[a-z]+)?\s+(?:is|are)\s+([+−–-]?)\s?(\d+)\b/gi)]
    .map((match) => printedNumerals(`${match[1].replace('+', '')}${match[2]}`)[0]).filter(Boolean);
  // A worked answer that prints its steps — "No. If Ni was simple cubic, its
  // density would be given by: … = 9.746 × 10^{−23} g … = 4.376 × 10^{−23}
  // cm^{3} … = 2.23 g/cm^{3} …" (10.6's Check Your Learning) — under a
  // closing that names a quotient unit ("…, in g/cm³."): the item is held to
  // the numbers printed with THAT unit, so a step's mass or volume is no key
  // of the density.
  const quotient = /\bin\s+([A-Za-zµ°]+\/[A-Za-z]+(?:\^?\{?[23²³]\}?)?)\s*\.?\s*$/.exec(closing);
  if (quotient) {
    const unitOf = (text) => String(text).replace(/\s+/g, '').replace(/\^\{?([23])\}?/g, '$1').replace(/²/g, '2').replace(/³/g, '3');
    const wanted = unitOf(quotient[1]);
    const numerals = printedNumerals(answer);
    const under = numerals.filter((numeral) => {
      const after = String(answer).slice(String(answer).indexOf(numeral.printed) + numeral.printed.length);
      const unitText = unitOf(after.slice(0, 16));
      return unitText.startsWith(wanted) && !/^[0-9]/.test(unitText.slice(wanted.length));
    });
    if (numerals.length >= 2 && under.length) {
      // A chain that closes the answer on its result — "Δ S = k ln ( W f
      // )/( W i ) = 1.38 × 10^{−23} J/K × ln ( 4 )/( 4 ) = 0" (16.2's
      // printed 7), "… = 1.91 × 10^{−23} J/K" (its printed 11): the key is
      // the value after the last "=", printed in the asked unit or bare (the
      // chain's own unit, which it prints before) — never a constant the
      // chain multiplies by, though that is printed in the unit too.
      // The chain is the one sentence that prints a value in the asked unit,
      // where the answer runs on past it: 16.4's printed 45, "… Δ G^{°} = − R
      // T ln K = 4.84 kJ/mol . When reactants … Q = 1. … At equilibrium, Q =
      // K , and Δ G = 0." closes its chain on 4.84, not on the later "= 0".
      const sentences = String(answer).trim().split(/(?<=[.!?])\s+(?=[A-Z])|\s+\.\s+(?=[A-Z])/);
      const holding = sentences.filter((sentence) => under.some((numeral) => sentence.includes(numeral.printed)));
      const chain = holding.length === 1 ? holding[0] : String(answer);
      const last = /=([^=]*)$/.exec(chain.trim().replace(/\s*\.\s*$/, ''));
      const result = last ? printedNumerals(last[1]) : [];
      if (result.length === 1) {
        const rest = last[1].slice(last[1].indexOf(result[0].printed) + result[0].printed.length);
        if (!/[^\s]/.test(last[1].slice(0, last[1].indexOf(result[0].printed))) && (!rest.trim() || unitOf(rest) === wanted)) {
          return sameNumeral(result[0], key) ? null : { what: `the result in ${quotient[1]} the chain closes on`, numerals: result };
        }
      }
      return under.some((numeral) => sameNumeral(numeral, key)) ? null : { what: `the value in ${quotient[1]}`, numerals: under };
    }
  }
  // A concentration beside a percent — "7.56 × 10^{−4} M , 2.33%" (14.3's
  // Example 7 Check Your Learning, one fill-in each): the item whose closing
  // asks a percent is held to the number printed with "%", and the one whose
  // closing asks mol/L to the number printed with M.
  // Only an answer made of such pieces and nothing else: a worked answer
  // that prints "less than 5%" beside its concentrations is no such pair.
  const besidePieces = String(answer).trim().replace(/\.$/, '').split(/\s*[,;]\s*/).filter(Boolean)
    .map((piece) => /^([−–-]?\d[\d.]*(?:\s*×\s*10\s*\^\{[−–-]?\d+\})?)\s*(\*?M\*?|%)$/.exec(piece.trim()));
  const molarPairs = besidePieces.length >= 2 && besidePieces.every(Boolean) ? besidePieces : [];
  const percentsBeside = molarPairs.filter((match) => match[2] === '%').map((match) => printedNumerals(match[1])[0]).filter(Boolean);
  const molars = molarPairs.filter((match) => match[2] !== '%').map((match) => printedNumerals(match[1])[0]).filter(Boolean);
  // The closing is the page's added "Enter …" sentence: the source's own
  // question asks both.
  if (percentsBeside.length && molars.length && /^Enter\b/.test(closing)) {
    if (/\bpercent\b/i.test(closing)) return percentsBeside.some((numeral) => sameNumeral(numeral, key)) ? null : { what: 'the percent', numerals: percentsBeside };
    if (/\bin mol\/L\b/.test(closing)) return molars.some((numeral) => sameNumeral(numeral, key)) ? null : { what: 'the concentration (the value printed with M)', numerals: molars };
  }
  // A reaction quotient beside the solubility product it is compared with —
  // "No precipitation of CaHPO _4 ; Q = 1 × 10^{–7} , which is less than K
  // _sp (7 × 10^{–7} )" (15.1's Example 7 Check Your Learning; Example 8's
  // "… K _sp = 1.05 × 10^{–2}"): a closing that asks Q is held to Q's
  // number, one that asks the solubility product to K_sp's.
  const QUANTITY_NUMERAL = '([−–-]?\\d[\\d.]*(?:\\s*×\\s*10\\s*\\^\\{[−–-]?\\d+\\})?)';
  const quotients = [...String(answer).matchAll(new RegExp(`(?<![A-Za-z])\\*?Q\\*?\\s*=\\s*${QUANTITY_NUMERAL}`, 'g'))].map((match) => printedNumerals(match[1])[0]).filter(Boolean);
  const products = [...String(answer).matchAll(new RegExp(`(?<![A-Za-z])\\*?K\\*?\\s*_?\\s*\\{?sp\\}?\\s*(?:=|\\()\\s*${QUANTITY_NUMERAL}`, 'g'))].map((match) => printedNumerals(match[1])[0]).filter(Boolean);
  if (quotients.length && products.length) {
    if (/\breaction quotient\b|(?<![A-Za-z])Q(?![A-Za-z])/.test(closing)) return quotients.some((numeral) => sameNumeral(numeral, key)) ? null : { what: 'the reaction quotient Q', numerals: quotients };
    if (/\bsolubility product\b|(?<![A-Za-z])K\s*_?\s*\{?sp\b/.test(closing)) return products.some((numeral) => sameNumeral(numeral, key)) ? null : { what: 'the solubility product', numerals: products };
  }
  if (stated.length) {
    if (/\boxidation (?:states?|numbers?)\b/i.test(closing)) {
      return stated.some((numeral) => sameNumeral(numeral, key)) ? null : { what: 'the oxidation number the answer states', numerals: stated };
    }
    const percents = [...String(answer).matchAll(/(\d[\d.,]*)\s*%/g)].map((match) => printedNumerals(match[1])[0]).filter(Boolean);
    if (percents.length && /\bpercent\b/i.test(closing)) {
      return percents.some((numeral) => sameNumeral(numeral, key)) ? null : { what: 'the percent', numerals: percents };
    }
  }
  // A value per substance, each after its formula and a colon — "CH _4 :
  // 276 kPa; C _2 H _6 : 27 kPa; C _3 H _8 : 3.4 kPa" (9.3, partial
  // pressures): "Enter the partial pressure of C₂H₆ in kilopascals." is
  // keyed with C₂H₆'s number, so a swapped pair is refused.
  // A heading before the first pair is no formula: "Vapor pressures are:
  // CH _3 OH: 55 torr; C _2 H _5 OH: 18 torr" (11.4) pairs CH₃OH with 55.
  const perFormula = String(answer).split(';').map((piece) => /(?:^\s*|:\s*)([A-Z][A-Za-z0-9 _()]*?)\s*:\s*([^:]+)$/.exec(piece))
    .filter(Boolean).map((match) => ({ formula: formulaChars(match[1]), numeral: printedNumerals(match[2])[0] }))
    .filter((entry) => entry.numeral && /\d/.test(entry.formula));
  // A mole fraction per substance (11.4): the source's MathML X with the
  // formula as its subscript, "X Na 2 CO 3 = 0.0119 ; X H 2 O = 0.988", or a
  // sentence each, "The mole fraction of HNO _3 is 0.378. The mole fraction
  // of H _2 O is 0.622." — "Enter the mole fraction of H₂O." is keyed with
  // water's number.
  const fractions = [...String(answer).matchAll(/(?:(?<![A-Za-z])X\s+|\bmole fraction of\s+)([A-Z][A-Za-z0-9 _()]*?)\s*(?:=|\bis\b)\s*([−–-]?\d[\d.]*(?:\s*×\s*10\s*\^\{[−–-]?\d+\})?)/g)]
    .map((match) => ({ formula: formulaChars(match[1]), numeral: printedNumerals(match[2])[0] }))
    // A subscript with no digit is still a formula where it is two symbols
    // or more ("X NaCl = 0.052" beside "X H 2 O = 0.95", 11.4's worked example).
    .filter((entry) => entry.numeral && (/\d/.test(entry.formula) || /^(?:[A-Z][a-z]?){2,}$/.test(entry.formula)));
  // A pH and a pOH printed side by side — "pH = 3.587; pOH = 10.413"
  // (14.2): "Enter the pH." is keyed with the pH's number and "Enter the
  // pOH." with the pOH's, so a swapped pair is refused.
  const logarithms = labelledLogarithms(answer);
  const askedLogarithm = /\bp(?:OH|H|K[ab]?)\b/.exec(closing);
  if (logarithms.length >= 2 && askedLogarithm) {
    const held = logarithms.filter((entry) => entry.label === askedLogarithm[0]).map((entry) => entry.numeral);
    if (held.length) return held.some((numeral) => sameNumeral(numeral, key)) ? null : { what: `the ${askedLogarithm[0]}`, numerals: held };
  }
  const perSpecies = speciesValues(answer);
  // A mass per product, each after "mass" and its formula — "mass Ca = 69.1
  // g mass Cl 2 = 122 g" (17.7's printed 46, the `amounts-per-part` row):
  // "Enter the mass of Cl₂ in grams." is keyed with chlorine's number.
  const massLabels = [...String(answer).matchAll(/\bmass\s+([A-Z][A-Za-z0-9 _()]*?)\s*=\s*([−–-]?\d[\d.]*(?:\s*×\s*10\s*\^\{[−–-]?\d+\})?)/g)]
    .map((match) => ({ formula: formulaChars(match[1]), numeral: printedNumerals(match[2])[0] })).filter((entry) => entry.numeral);
  for (const entries of [perFormula, fractions, perSpecies, massLabels]) {
    if (entries.length < 2) continue;
    const words = new Set(String(closing).split(/\s+/).map((word) => formulaChars(word.replace(/[.,;:?]+$/, ''))));
    for (const formula of ionsNamedInWords(closing)) words.add(formula);
    for (const formula of electrodeProducts(question, closing)) words.add(formula);
    let asked = entries.filter((entry) => words.has(entry.formula));
    // A label the source misprints with a capital I for the l of Cl — "X CH
    // 2 CI 2" for dichloromethane (11.4's (c)) — is read so only when no
    // label matches as printed.
    if (!asked.length) {
      const folded = new Set([...words].map((word) => word.replace(/I/g, 'l')));
      asked = entries.filter((entry) => folded.has(entry.formula.replace(/I/g, 'l')));
    }
    if (asked.length === 1) {
      return sameNumeral(asked[0].numeral, key) ? null : { what: `the value for ${asked[0].formula}`, numerals: [asked[0].numeral] };
    }
    // A value per species whose closing asks the concentration of a species
    // the answer prints NO value for — 14.3's printed 35(a) prints
    // "[HClO⁻] = 0.0092 M", a typo, and "Enter the equilibrium concentration
    // of HClO in mol/L." is held by nothing else: refused, and a corrected
    // label is a filed `key` deviation (erratum 3703), not a pass on any
    // number the answer happens to print.
    const named = /\bconcentration of (\S+?) in\b/.exec(closing);
    if (entries === perSpecies && !asked.length && named && chemCanon(named[1].replace(/[.,;:]+$/, ''), 'formula')) {
      return { what: `the concentration of ${named[1]}, a species the answer prints no value for (it labels ${entries.map((entry) => entry.formula).join(', ')})`, numerals: [] };
    }
  }
  // A mole fraction and a molality with no labels — "7.14 × 10^{−3} ; 0.399
  // m" (11.4's ammonia Check Your Learning): the molality is the number
  // printed with m, the mole fraction the number printed with no unit, so
  // "Enter the molality in mol/kg." keyed with 7.14 × 10⁻³ is refused.
  const plainPieces = String(answer).split(';').map((piece) => piece.trim()).filter(Boolean)
    .map((piece) => ({ piece, numeral: printedNumerals(piece)[0] })).filter((entry) => entry.numeral)
    .map((entry) => ({ ...entry, after: entry.piece.slice(entry.piece.indexOf(entry.numeral.printed) + entry.numeral.printed.length).replace(/[*\s.]/g, '') }));
  const molal = plainPieces.filter((entry) => entry.after === 'm').map((entry) => entry.numeral);
  const bare = plainPieces.filter((entry) => entry.after === '').map((entry) => entry.numeral);
  if (molal.length && bare.length && plainPieces.length === molal.length + bare.length) {
    const held = /\bmolal(?:ity)?\b|\bmol\/kg\b/i.test(closing) ? ['the molality', molal] : /\bmole fraction\b/i.test(closing) ? ['the mole fraction', bare] : null;
    if (held) return held[1].some((numeral) => sameNumeral(numeral, key)) ? null : { what: held[0], numerals: held[1] };
  }
  // One quantity printed in several units — "141 atm, 107,000 torr, 14,300
  // kPa" (9.3) — under a question that asks it in one ("…what is the
  // pressure in the cylinder in atmospheres?", or an added "Enter the
  // pressure in atmospheres."): the item is held to the number under THAT
  // unit, so the torr value under the atmospheres stem is refused.
  const measured = measuredUnits(answer);
  if (new Set(measured.map((entry) => entry.unit)).size >= 2) {
    const unitsIn = (text) => [...new Set([...String(text).matchAll(/\bin\s+(?:the\s+)?([^\s.,;?]+(?:\s+of\s+mercury)?)/gi)]
      .map((match) => pressureFamily(match[1])).filter((unit) => unit && measured.some((entry) => entry.unit === unit)))];
    // The added closing names the one asked where the stem names several
    // ("…in atmospheres, in millimeters of mercury, in kilopascals, and in
    // bar?", 9.1); otherwise the question as a whole must name one.
    const closed = /^Enter\b/.test(closing.trim()) ? unitsIn(closing) : [];
    const asked = closed.length === 1 ? closed : unitsIn(question);
    if (asked.length === 1) {
      const under = measured.filter((entry) => entry.unit === asked[0]).map((entry) => entry.numeral);
      return under.some((numeral) => sameNumeral(numeral, key)) ? null : { what: `the value in ${asked[0]}`, numerals: under };
    }
  }
  // An answer that gives oxidation states AND formal charges, each list
  // after its own heading — "Oxidation states P +1, S −1⅓, Cl +5, O –2.
  // Formal charges: P 0; S 0; Cl +2: O –1" (8.2): an item that closes
  // "Enter the oxidation state of O …" is held to the number after O in the
  // first list, and "Enter the formal charge of P …" to the second — O's
  // formal charge −1 is no key of its oxidation state. A symbol its list
  // does not give (S's mixed number) is refused.
  const headed = [['oxidation state', /\boxidation (?:states?|numbers?)\b/i], ['formal charge', /\bformal charges?\b/i]]
    .map(([what, pattern]) => ({ what, pattern, at: pattern.exec(String(answer))?.index ?? -1 }));
  const askedHead = headed.filter((entry) => entry.pattern.test(closing));
  if (headed.every((entry) => entry.at >= 0) && askedHead.length === 1) {
    const from = askedHead[0].at;
    const to = Math.min(...headed.map((entry) => entry.at).filter((at) => at > from), String(answer).length);
    const list = [...String(answer).slice(from, to).replace(askedHead[0].pattern, ' ')
      .matchAll(/(?:^|[\s,;:])([A-Z][a-z]?)\s*:?\s*([+−–-]?\s?\d+)(?=\s*(?:[,;:.]|$))/g)]
      .map((match) => ({ symbol: match[1], numeral: printedNumerals(match[2].replace(/\s/g, ''))[0] })).filter((entry) => entry.numeral);
    const symbol = [...new Set([...String(answer).matchAll(/(?<![A-Za-z])([A-Z][a-z]?)(?![a-z])/g)].map((match) => match[1]))]
      .filter((candidate) => ALL_SYMBOLS.has(candidate) && new RegExp(`(?<![A-Za-z])${candidate}(?![A-Za-z])`).test(closing));
    if (symbol.length === 1) {
      const held = list.filter((entry) => entry.symbol === symbol[0]);
      return held.some((entry) => sameNumeral(entry.numeral, key)) ? null
        : { what: `the ${askedHead[0].what} of ${symbol[0]}`, numerals: held.map((entry) => entry.numeral) };
    }
  }
  // …or a worked Solution that sets each atom's value out as its own
  // calculation, the number after the equals sign the atom's — "I: 7 – 8 =
  // –1 Cl: 7 – 7 = 0" (7.4's ICl₄⁻ example, re-asked on a Knowledge Check):
  // "Enter the formal charge of I …" keyed with Cl's 0 is refused.
  const workedPairs = [...String(answer).matchAll(/(?<![\w])([A-Z][a-z]?)\s*:\s*\d+(?:\s*[+−–-]\s*\d+)+\s*=\s*([+−–-]?\s?\d+)(?![\d.])/g)]
    .map((match) => ({ symbol: match[1], numeral: printedNumerals(match[2].replace(/\s/g, ''))[0] })).filter((entry) => entry.numeral);
  if (new Set(workedPairs.map((entry) => entry.symbol)).size >= 2) {
    const asked = [...new Set(workedPairs.map((entry) => entry.symbol))]
      .filter((symbol) => new RegExp(`(?<![A-Za-z])${symbol}(?![A-Za-z])`).test(closing));
    if (asked.length === 1) {
      const held = workedPairs.filter((entry) => entry.symbol === asked[0]);
      return held.some((entry) => sameNumeral(entry.numeral, key)) ? null : { what: `the number for ${asked[0]}`, numerals: held.map((entry) => entry.numeral) };
    }
  }
  // …or "Sym = n±", the sign after the number (`chargeStylePairs`): the
  // item that closes "Enter the oxidation number of N …" is held to N's −3.
  const charged = chargeStylePairs(answer);
  if (charged.length) {
    const asked = [...new Set(charged.map((entry) => entry.symbol))]
      .filter((symbol) => new RegExp(`(?<![A-Za-z])${symbol}(?![A-Za-z])`).test(closing));
    if (asked.length === 1) {
      const held = charged.filter((entry) => entry.symbol === asked[0]);
      return held.some((entry) => sameNumeral(entry.numeral, key)) ? null : { what: `the number for ${asked[0]}`, numerals: held.map((entry) => entry.numeral) };
    }
  }
  // …or an answer that is nothing but such pairs, a zero unsigned and a
  // colon or none between: "H: 0, Cl: 0", "P: 0, Cl 0", "N: 0; all three Cl
  // atoms: 0" (7.4, formal charges) — "three" is no charge.
  const PAIR = /^\s*(?:all\s+[a-z]+\s+)?([A-Z][a-z]?)(?:\s+atoms?)?\s*:?\s*([+−–-]?\s?\d+)\s*$/;
  const pairs = String(answer).replace(/\.\s*$/, '').split(/[,;]/).map((piece) => PAIR.exec(piece));
  const bySymbol = (pairs.length >= 2 && pairs.every(Boolean) ? pairs : [...String(answer).matchAll(/(?:^|[\s,;])([A-Z][a-z]?)\s*,?\s+([+−–-]\s?\d+)(?=\s*(?:[,;.]|$))/g)])
    .map((match) => ({ symbol: match[1], numeral: printedNumerals(match[2].replace(/\s/g, ''))[0] })).filter((entry) => entry.numeral);
  if (new Set(bySymbol.map((entry) => entry.symbol)).size >= 2) {
    const asked = [...new Set(bySymbol.map((entry) => entry.symbol))]
      .filter((symbol) => new RegExp(`(?<![A-Za-z])${symbol}(?![A-Za-z])`).test(closing));
    if (asked.length === 1) {
      const held = bySymbol.filter((entry) => entry.symbol === asked[0]);
      return held.some((entry) => sameNumeral(entry.numeral, key)) ? null : { what: `the number for ${asked[0]}`, numerals: held.map((entry) => entry.numeral) };
    }
  }
  // Several quantities, each NAMED in the answer (12.1, `labelledQuantities`):
  // an interval in its heading ("average rate, 0 − 10 s = 0.0375 …; average
  // rate, 10 − 20 s = 0.0265 …"), a heading word ("average rate for B
  // formation = …; instantaneous rate for B formation = …"), or a formula
  // after the number ("1.05 × 10⁻⁶ mol/L/s, N₂ and 3.15 × 10⁻⁶ mol/L/s,
  // H₂"). The item is held to the one its closing sentence names, and an
  // item whose closing names none of them is refused.
  const quantities = labelledQuantities(answer);
  if (quantities.length) {
    const asked = askedQuantity(quantities, closing);
    if (!asked) {
      return { what: `one of ${quantities.length} named quantities (${quantities.map((entry) => JSON.stringify(entry.printed.slice(0, 48))).join(', ')}), and the closing sentence names none of them — close with the one it keys ("Enter the average rate between 0.0 s and 10.0 s in mol/L/s.", "Enter the rate of production of N₂ in mol/L/s.")`, numerals: [] };
    }
    return sameNumeral(asked.numeral, key) ? null : { what: `the quantity its closing sentence names (${JSON.stringify(asked.printed.slice(0, 60))})`, numerals: [asked.numeral] };
  }
  const KINDS = { mol: 'moles', g: 'mass', kg: 'mass', mg: 'mass', hours: 'time', hour: 'time', hr: 'time', h: 'time' };
  const amounts = [];
  // …also an answer that is one amount and the same amount in parentheses in
  // the other kind, "37 g (0.27 mol)" (14.6's printed 62), and nothing else:
  // "Enter the mass in grams." is held to the 37. (Only so: a worked
  // Solution's "(…)" is no second amount.)
  // An amount set equal to the other kind, "0.0777 mol Al = 2.10 g Al"
  // (17.7's first Check Your Learning), is two amounts; so is a mass and the
  // time it takes in one sentence, "11.8 kg Zn requires 379 hours" (its
  // second): each number of a piece is read with the unit after it, and a
  // formula ends where a word opens.
  const pair = /^\s*([^()]*\d[^()]*?\s(?:mol|g))\s*\(\s*([^()]*\d[^()]*?\s(?:mol|g))\s*\)\s*\.?\s*$/.exec(String(answer));
  // Only an answer that prints no working: a worked Solution's "125 g × (1
  // oz/28.349 g) = 4.41 oz" (Knowledge Check 1–3) holds two masses that are
  // steps, not answers, and is read as before — a piece per comma, its first
  // number.
  const working = /×\s*(?!10\s*\^)|\//.test(String(answer));
  for (const piece of pair ? [pair[1], pair[2]] : String(answer).split(working ? /[,;]/ : /[,;=]/)) {
    let from = 0;
    for (const numeral of working ? printedNumerals(piece).slice(0, 1) : printedNumerals(piece)) {
      const at = piece.indexOf(numeral.printed, from);
      if (at === -1) break;
      from = at + numeral.printed.length;
      const rest = /^\s*(mol|kg|mg|g|hours?|hr|h)\b\s*(.*)$/.exec(piece.slice(from));
      if (rest) amounts.push({ numeral, kind: KINDS[rest[1]], formula: formulaChars(rest[2].split(/\s+(?=[a-z]{2,})/)[0].replace(/[.;]\s*$/, '')) });
    }
  }
  if (amounts.length < 2) return null;
  // "Enter the mole fraction of …" asks no molar amount (11.4's 3.0 m NaCl,
  // re-asked on Knowledge Check 4): the 55 mol of its working is no key of it.
  const kind = /\bmoles?\b(?!\s+fractions?\b)/i.test(closing) ? 'moles' : /\bmass\b/i.test(closing) ? 'mass' : /\btime\b|\bin hours\b/i.test(closing) ? 'time' : null;
  if (!kind) return null;
  const ofWhat = /.*\bof\s+(.+?)(?:\s+in\s+[a-z]+)?\.?$/i.exec(closing);
  const formula = ofWhat ? formulaChars(ofWhat[1]) : '';
  const ofKind = amounts.filter((entry) => entry.kind === kind);
  if (!ofKind.length) return null;
  const exact = ofKind.filter((entry) => formula && entry.formula === formula);
  const candidates = exact.length ? exact : ofKind;
  return candidates.some((entry) => sameNumeral(entry.numeral, key)) ? null
    : { what: `the ${kind}${exact.length ? ` of ${ofWhat[1]}` : ''}`, numerals: candidates.map((entry) => entry.numeral) };
}

/**
 * An answer with the labels that are not numbers taken out, for a fill-in's
 * reading: a subshell's shell number before its letter and "orbital",
 * "subshell", or a count ("3 d orbitals", "4 s^{2}" — the five degenerate 3d
 * orbitals answer five, not three), and an old group label in parentheses
 * ("15 (5A)").
 */
export function numbersOnly(answer) {
  return String(answer ?? '')
    .replace(/(?<![\w.])[1-7]\s?[spdf](?=\s*(?:orbitals?|subshells?)\b|\s*\^\{?\d)/g, ' ')
    .replace(/\(\s*\d+\s*[AB]\s*\)/g, ' ');
}

const CARRIED_STOP = new Set(['the', 'a', 'an', 'of', 'is', 'are', 'it', 'its', 'this', 'that', 'and']);

/**
 * The word(s) a selfcheck's model answer carries of a multi-quantity answer
 * (see `judgeKeyedUnit`), or null: the part's answer must print at least
 * one number and one word piece, and every word the model answer adds to
 * the question must be one of the part's own word pieces.
 */
export function carriedWord(unit, units, item) {
  const label = unit.label;
  const siblings = units.filter((other) => other.group === unit.group && other !== unit).map((other) => other.answer).join('; ');
  let said = String(unit.answer ?? '');
  if (label) {
    // A sibling's clause leaves this part's answer; this part's clause, wherever printed, joins it.
    said = said.replace(new RegExp(`\\((?!${label}\\))[a-z]\\)\\s+is\\s+[^;.]+`, 'g'), ' ');
    said += ` ${[...`${unit.answer}; ${siblings}`.matchAll(new RegExp(`\\(${label}\\)\\s+is\\s+([^;.]+)`, 'g'))].map((match) => match[1]).join(' ')}`;
  }
  if (!printedNumerals(said).length) return null;
  const words = (text) => foldedPlain(text).split(' ').filter((word) => word && !/^\d+$/.test(word) && !CARRIED_STOP.has(word));
  const asked = new Set(words(item.question));
  const added = words(item.model).filter((word) => !asked.has(word));
  // The word pieces: the answer with each number and the unit after it taken out.
  // A formula after a count is no unit ("6, [Co(en)2Br2]NO3", 19.2's printed
  // 27(g), the count a fill-in and the formula a self-check): a token that
  // opens on a bracket stays a piece, and a subscript ("Br _2") is no number.
  const pieces = new Set(words(said.replace(/(?<![_^{]\s?)[−–-]?\d[\d.,]*(?:\s*[×x]\s*10\s*\^\{[^}]*\})?(?:\s+(?![[(])[^\s;]+)?/g, ' ')));
  return added.length && added.every((word) => pieces.has(word)) ? added.join(' ') : null;
}

/** The closing sentence of a question, a typing sentence set aside ("Type each subshell …"): the one that says which. */
/**
 * The units a graph is read in, by symbol or name, for `readingInAskedUnit`.
 * Longest names first: "millimeters of mercury" before "meters".
 */
const READING_UNITS = [
  ['mmHg', /\bmillimeters? of mercury\b|\bmm\s?Hg\b/i],
  ['kPa', /\bkilopascals?\b|\bkPa\b/],
  ['atm', /\batmospheres?\b|\batm\b/],
  ['torr', /\btorr\b/i],
  ['°C', /\bdegrees? Celsius\b|°\s?C\b/],
  ['K', /\bkelvin\b|(?<=\d\s?)K\b/],
  ['mL', /\bmilliliters?\b|\bmL\b/],
  ['L', /\bliters?\b|(?<=\d\s?)L\b/],
];
const readingUnit = (text) => {
  let best = null;
  for (const [name, pattern] of READING_UNITS) {
    const match = pattern.exec(text);
    if (match && (!best || match.index < best.index)) best = { name, index: match.index };
  }
  return best?.name ?? null;
};

/**
 * A graph reading's printed answer, with any value it restates in ANOTHER
 * unit dropped — "Approximately 40 kPa (0.4 atm)" (10.3's Check Your
 * Learning) under a closing that asks kilopascals is "Approximately 40 kPa":
 * the 0.4 is the same reading, in atmospheres, and would fall outside the
 * interval of a key in kilopascals. Only a parenthesis is dropped, and only
 * when the rest prints the unit the closing names.
 */
export function readingInAskedUnit(answer, question) {
  const text = String(answer ?? '');
  const asked = readingUnit(askedClosing(question));
  if (!asked) return text;
  const pieces = text.split(/(\([^()]*\))/);
  const kept = pieces.filter((piece) => !piece.startsWith('(') || [asked, null].includes(readingUnit(piece)));
  return kept.some((piece) => !piece.startsWith('(') && readingUnit(piece) === asked) ? kept.join(' ') : text;
}

/**
 * The words a model answer puts in place of the source's inside a run it
 * otherwise carries word for word: [[source words, model words]]. Both are
 * read folded (`plain` of `texAsText`), aligned word by word (a longest
 * common subsequence), and a hunk counts only where one or two words stand
 * for one or two, with at least three carried words on each side — the same
 * sentence, one word of it changed ("less viscous" → "more viscous", 10.2).
 * A word added or dropped, or a sentence rewritten, is not such a hunk.
 */
const FUNCTION_WORDS = new Set('a an the of and or to in on at by for with as is are was were be been it its this that these those which so also then than there their'.split(' '));

/** How many letters it takes to turn `a` into `b`. */
export function editDistance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, at) => at);
  for (let i = 1; i <= a.length; i += 1) {
    const next = [i];
    for (let j = 1; j <= b.length; j += 1) next.push(Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)));
    row = next;
  }
  return row[b.length];
}

/**
 * The sentences of a self-check's model answer that are the page's own, not
 * the source's: fewer than half of a sentence's content words (two letters
 * or more, `FUNCTION_WORDS` aside) stand anywhere in the source solution.
 * The coverage floor lets up to 30% of the answer's words be new, so an
 * added sentence that contradicts the source can pass ("Viscosity increases
 * as temperature increases." beside 10.2's 27(b)); `checkCorpus --verbose`
 * lists each one for the checker to read against the source.
 */
export function addedSentences(model, solution, question = '') {
  const prose = String(model ?? '').replace(/\{\{<\s*mediafigure\b[\s\S]*?\{\{<\s*\/mediafigure\s*>\}\}/g, ' ').replace(/\{\{<[^>]*>\}\}/g, ' ');
  // Math symbols read as words: `$m_l$` is "m l", `$l = 0$` holds "l" — a
  // one-letter word counts here (6.3's "For an orbital of type (x): $l = 0$, $m_l = 0$.").
  const words = (text) => foldedPlain(texAsText(text)).split(' ').filter((word) => word && !FUNCTION_WORDS.has(word));
  const source = new Set(words(solution));
  // …but only where the source has it too: a stray "c" of °C is no word.
  const content = (text) => words(text).filter((word) => word.length >= 2 || source.has(word));
  const asked = new Set(words(question));
  // A source answer that sends the reader to a figure — "See <link
  // target-id=…/>." (9.6), its link text dropped, so only "See" is read —
  // is carried by the page's "See the graph of … above.": a cross-reference.
  const seeFigure = /\bSee\s*(?:[.;)]|$)/.test(String(solution ?? ''));
  // A label the source ends with a colon ("Eight electrons:", 7.3) is a
  // sentence of its own, never joined to the describing sentence after it.
  // Only a short label (three words at most) stands alone; a clause that
  // ends at a colon ("…has a formal charge of zero: N 5 − 2 − 3 = 0") is
  // joined to what follows.
  const pieces = [];
  for (const piece of prose.split(/(?<=[.?!])\s+(?=\S)|(?<=:)\s+(?=[A-Z])/).map((sentence) => sentence.trim()).filter(Boolean)) {
    const last = pieces[pieces.length - 1];
    if (last && /:$/.test(last) && last.split(/\s+/).length > 3) pieces[pieces.length - 1] = `${last} ${piece}`;
    else pieces.push(piece);
  }
  return pieces.filter((sentence) => {
    // A label the page sets before a sample ("Sample answer:") claims nothing.
    if (/:$/.test(sentence) && sentence.split(/\s+/).length <= 3) return false;
    const read = content(sentence);
    if (!read.length || read.filter((word) => source.has(word)).length / read.length >= 0.5) return false;
    // The source's bare answer set in a sentence in the question's own
    // words ("The density of the foam sample is 0.230 g/mL.", 1.4): every
    // word outside the solution is the question's.
    if (read.every((word) => source.has(word) || asked.has(word))) return false;
    if (seeFigure && /^See\b/.test(sentence)) return false;
    return true;
  });
}

/** A model answer with its numbered list's markers ("1. A nuclear fuel. … 2. A moderator. …") dropped; otherwise as given. */
export function listMarkersDropped(model) {
  const text = String(model ?? '');
  const marker = /(^|[.:!?][ \t\n]+|\n[ \t]*)(\d{1,2})[.)][ \t]+(?=[A-Z])/g;
  const found = [...text.matchAll(marker)];
  if (found.length < 2 || !found.every((match, at) => Number(match[2]) === at + 1)) return text;
  return text.replace(marker, '$1');
}

export function swappedWords(model, solution, { all = false } = {}) {
  // A term in one variable keeps its sign as a word, so "−4x" for the
  // source's "4x" is a change (13.4's Check Your Learning (c)); `plain` would
  // drop it. The sign must stand before a coefficient and one lowercase
  // letter alone, never inside a word ("dipole-dipole") or a unit ("−65.9 kJ").
  // Each such term is one word, its sign and coefficient in it ("neg4x",
  // "pos2over3x"), so a sign or a coefficient changed is one word changed.
  // Read alike on both sides: the source's "−4 x" and the page's `$-4x$`
  // or "−4*x*". Only a term in x with a sign or a coefficient: the source's
  // "y" of an orbital label (6.3) or "( 1 )/( 2 ) m" (9.4) is read as before.
  const signed = (text) => text.replace(/(^|[\s,;(])([+−–-]?)\s*(?:\(\s*(\d+)\s*\)\s*\/\s*\(\s*(\d+)\s*\)|(\d+(?:\.\d+)?))?\s*\*?(x)\*?(?![A-Za-z0-9.])/g,
    (match, lead, sign, top, bottom, whole, variable) => ((sign || top || whole)
      ? `${lead} ${/[−–-]/.test(sign) ? 'neg' : 'pos'}${top ? `${top}over${bottom}` : whole ?? ''}${variable} ` : match));
  // A function's name the page sets as a TeX operator prints as its word:
  // `$-RT \ln K$` reads "rt ln k", as the source's MathML "− R T ln K"
  // (16.4's printed 45) — `texAsText` drops every control word, which
  // would leave the source's "ln" a word the page changed. The product's
  // "rt" for the source's two identifiers "r t" is then the same letters
  // spaced otherwise (`joined` below); "rs" or `\log` is still a change.
  const operators = (text) => String(text ?? '').replace(/\\(ln|log|exp|sin|cos|tan)(?![A-Za-z])/g, ' \\text{$1} ');
  // A signed subscript one — a lepton's atomic number in a nuclear equation,
  // the source's "^{0}_{+1} e" against the page's `\ce{^{0}_{-1}e}` or
  // "⁰₋₁e" (21.3's printed 3(a): a positron printed where the β particle
  // belongs) — keeps its sign as a word ("pos1", "neg1"): `plain` drops the
  // sign, and a corrected sign read as no change at all. Read in the TeX,
  // before `\ce` is printed (which drops the underscore), as a word with no
  // digit in it, which the print leaves alone — one word with the symbol
  // after it ("subminusonee"), so a lepton at the answer's end is a word
  // changed at its edge.
  const subscriptSign = (text) => String(text ?? '').replace(/(?:_\s*\{\s*([+−–-])\s*1\s*\}|_\s*([+−–-])\s*1(?!\d)|([₊₋])₁(?![₀-₉]))\s*([A-Za-zβ]?)/g,
    (match, braced, bare, unicode, symbol) => ` ${/[−–₋-]/.test(braced ?? bare ?? unicode) ? 'subminusone' : 'subplusone'}${symbol} `);
  const words = (text) => foldedPlain(signed(texAsText(operators(subscriptSign(text))))).split(' ').filter(Boolean);
  const a = words(solution);
  // A Markdown numbered list's markers ("1. A nuclear fuel. …", 21.4's
  // printed 51, whose source solution is a paragraph and an `enumerated`
  // list) are the list's print, not words: the source's own list text
  // carries no numbers, so a marker read as a word is a number "added".
  // The model's white space is folded when the page is read, so a marker is
  // one at the answer's start or after a sentence's end or a colon, with a
  // capital after it; only a run from 1 counting up by one is markers.
  const b = words(listMarkersDropped(model));

  if (!a.length || !b.length || a.length * b.length > 4e6) return [];
  const lcs = Array.from({ length: a.length + 1 }, () => new Uint16Array(b.length + 1));
  for (let i = a.length - 1; i >= 0; i -= 1) {
    for (let j = b.length - 1; j >= 0; j -= 1) {
      lcs[i][j] = a[i] === b[j] ? lcs[i + 1][j + 1] + 1 : Math.max(lcs[i + 1][j], lcs[i][j + 1]);
    }
  }
  // Walk the alignment: runs of matched words, and the hunks between them.
  const steps = [];
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) { steps.push({ match: true }); i += 1; j += 1; } else if (j < b.length && (i === a.length || lcs[i][j + 1] >= lcs[i + 1][j])) {
      steps.push({ model: b[j] }); j += 1;
    } else { steps.push({ source: a[i] }); i += 1; }
  }
  const swaps = [];
  // An insertion is held back until the trades below are read: a cell moved
  // past another aligns as a word dropped and the same word added (11.5's
  // pearl row), and the added half is no insertion of its own.
  const insertions = [];
  const traded = new Set();
  for (let at = 0; at < steps.length;) {
    if (steps[at].match) { at += 1; continue; }
    let end = at;
    while (end < steps.length && !steps[end].match) end += 1;
    const hunk = steps.slice(at, end);
    const from = hunk.filter((step) => step.source).map((step) => step.source);
    const to = hunk.filter((step) => step.model).map((step) => step.model);
    let before = 0;
    for (let k = at - 1; k >= 0 && steps[k].match; k -= 1) before += 1;
    let after = 0;
    for (let k = end; k < steps.length && steps[k].match; k += 1) after += 1;
    // Not a change of substance: the same letters spaced otherwise ("c h"
    // for "ch", a formula the source spaces), a part named by its position
    // for its letter ("(b)" → "the second", "Stems"), or one letter of a
    // word that is no number ("weighted" → "weighed", "be" → "by": a typo
    // set right). A number changed by one digit is a change.
    const joined = from.join('') === to.join('');
    // …with the word "part" before the letter too ("…than the age calculated
    // in part (a)" → "…in the previous item", 21.3's printed 39(b)).
    const position = (from.length === 1 || (from.length === 2 && from[0] === 'part')) && /^[a-h]$/.test(from[from.length - 1]) && to[0] === 'the';
    // One letter for another is a label changed, never a typo: "(z) best
    // represents the solution" printed "(y) …" (11.2) changes the answer.
    const typo = from.length === 1 && to.length === 1 && !/\d/.test(from[0] + to[0]) && Math.max(from[0].length, to[0].length) > 1
      && editDistance(from[0], to[0]) <= 1;
    const small = from.length <= 2 && to.length <= 2;
    // …or a LIST of part letters named by a phrase that counts them — "In
    // (b), (c), (d), and (e), the mass of carbon will change …" printed "In
    // the four changes above, …" (13.3's [12]: one self-check after the
    // parts' unlettered items, which the playbook has rename the parts): the
    // count word must be the number of letters.
    const letters = from.filter((word) => /^[a-h]$/.test(word));
    const COUNTS = { two: 2, both: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8 };
    const counts = to.map((word) => COUNTS[word] ?? (/^\d$/.test(word) ? Number(word) : null)).filter((count) => count !== null);
    const renamed = letters.length >= 2 && from.every((word) => /^[a-h]$/.test(word) || ['and', 'or'].includes(word))
      && !to.some((word) => /^[a-h]$/.test(word)) && counts.length === 1 && counts[0] === letters.length;
    const benign = joined || (!all && (position || typo || renamed));
    // A word changed at the very start or end of the answer has no carried
    // words on that side: "Yes, an ideal solution is formed …" for the
    // source's "No, …" (11.1) is a change, the other side carried.
    const edge = (at === 0 && after >= 3) || (end === steps.length && before >= 3);
    if (from.length && to.length && small && ((before >= 3 && after >= 3) || edge) && !benign) swaps.push([from.join(' '), to.join(' ')]);
    // …or a longer run of the source sentence's CONTENT words dropped or
    // replaced inside a sentence the model answer otherwise carries — "Only
    // rather small dipole-dipole interactions from C-H bonds are available
    // to hold n-butane …" printed "Only dispersion forces are available to
    // hold n-butane …" (10.1, erratum 3302): carried words on both sides,
    // three or more on one.
    else if (!small && !benign && before >= 1 && after >= 1 && before + after >= 4
      && from.some((word) => !FUNCTION_WORDS.has(word))) swaps.push([from.join(' '), to.join(' ')]);
    // …or a content word ADDED inside a sentence the model answer carries,
    // nothing of the source's dropped — "A ketone contains a group bonded to
    // two additional carbon atoms" printed "… contains a carbonyl group
    // bonded …" (20.3's printed 43, the group the source never names):
    // three carried words on each side. Reported with an empty source side.
    else if (!from.length && to.length && to.length <= 2 && before >= 3 && after >= 3
      && to.some((word) => !FUNCTION_WORDS.has(word))) insertions.push({ at, pair: ['', to.join(' ')] });
    at = end;
  }
  // …or two runs of the source's words traded places: a table's row with
  // its two cells reversed — "milk | water | butterfat" for the source's
  // "milk | butterfat | water" (11.5's colloid table: the dispersed phase
  // printed as the medium) — aligns as a word dropped on one side of a
  // carried word and the same word added on the other, two hunks that
  // change nothing alone. The moved run is one to six words, the carried
  // run between the hunks one to six ("pearl | calcium carbonate (CaCO₃) | water"), and three carried words stand
  // outside on each side (or the answer's edge).
  const hunks = [];
  for (let at = 0; at < steps.length;) {
    if (steps[at].match) { at += 1; continue; }
    let end = at;
    while (end < steps.length && !steps[end].match) end += 1;
    const hunk = steps.slice(at, end);
    hunks.push({ at, end, from: hunk.filter((step) => step.source).map((step) => step.source), to: hunk.filter((step) => step.model).map((step) => step.model) });
    at = end;
  }
  const carried = (from, to) => steps.slice(from, to).every((step) => step.match);
  for (let k = 0; k + 1 < hunks.length; k += 1) {
    const [first, second] = [hunks[k], hunks[k + 1]];
    const between = second.at - first.end;
    const moved = (first.from.length && !first.to.length && second.to.join(' ') === first.from.join(' ') && !second.from.length)
      || (first.to.length && !first.from.length && second.from.join(' ') === first.to.join(' ') && !second.to.length);
    if (!moved || Math.max(first.from.length, first.to.length) > 6 || between < 1 || between > 6) continue;
    const outsideBefore = first.at >= 3 ? carried(first.at - 3, first.at) : first.at === 0 || carried(0, first.at);
    const outsideAfter = steps.length - second.end >= 3 ? carried(second.end, second.end + 3) : carried(second.end, steps.length);
    if (!outsideBefore || !outsideAfter) continue;
    traded.add(first.at).add(second.at);
    // Reported as the two orders of the words involved, the carried run included.
    const sourceIndex = steps.slice(0, first.at).filter((step) => step.match || step.source).length;
    const modelIndex = steps.slice(0, first.at).filter((step) => step.match || step.model).length;
    const span = steps.slice(first.at, second.end);
    const sourceLength = span.filter((step) => step.match || step.source).length;
    const modelLength = span.filter((step) => step.match || step.model).length;
    swaps.push([a.slice(sourceIndex, sourceIndex + sourceLength).join(' '), b.slice(modelIndex, modelIndex + modelLength).join(' ')]);
  }
  for (const insertion of insertions) if (!traded.has(insertion.at)) swaps.push(insertion.pair);
  return swaps;
}

/**
 * The changed words of a model answer that omits the expression its
 * exercise's `mass-action` text-in keys — an unlettered answer split over
 * lettered parts, "K c = ( [ C ]^{2} )/( … ) . [A] = 0.1 M , … ; and [A] =
 * 0.01, …" (13.4's [1]): part (a)'s text-in carries the expression, part
 * (b)'s self-check the two sets. Read with each expression the answer prints
 * put back in front; [] where one of them accounts for every change. Only the
 * expression: a set dropped is still a change.
 */
/** The parts (unit ids) a page's confirmed `equation` text-ins key (`besideEquation`'s condition). */
export function equatedParts(markdown, units, options = {}) {
  return new Set(pageItems(markdown)
    .filter((item) => item.type === 'textin' && item.form === 'equation')
    .map((item) => judgeKeyedUnit(item, units, options))
    .filter((verdict) => verdict?.status === 'confirmed').map((verdict) => verdict.exercise.id));
}

/** The exercise groups a page's confirmed `mass-action` text-ins key (`swapsBesideExpression`'s condition). */
export function expressedGroups(markdown, units, options = {}) {
  return new Set(pageItems(markdown)
    .filter((item) => item.type === 'textin' && item.form === 'mass-action')
    .map((item) => judgeKeyedUnit(item, units, options))
    .filter((verdict) => verdict?.status === 'confirmed').map((verdict) => verdict.exercise.group));
}

export function swapsBesideExpression(model, answer) {
  for (const entry of sourceMassActions(answer)) {
    if (!swappedWords(`${entry.printed} ${model}`, answer).length) return [];
  }
  return swappedWords(model, answer);
}

export function askedClosing(question) {
  const sentences = String(question ?? '').split(/(?<=[.?!][)”’"]?)\s+/).filter((sentence) => !/^Type\b/.test(sentence.trim()));
  return sentences.pop() ?? '';
}

/**
 * The two names of one organic compound an answer prints, IUPAC and common
 * (chapter 20), as `{ iupac, common }` (printed), or null. Three shapes:
 *   labelled — "IUPAC: 2-methoxypropane; common: isopropylmethyl ether"
 *     (20.2's Example 20.5 Check Your Learning);
 *   "<common name>, <IUPAC name>: <condensed formula>" — "methyl alcohol,
 *     methanol: CH _3 OH" (20.2's printed 3): the common name is the one the
 *     item's stem prints ("… the following compound: methyl alcohol …");
 *   two names bare — "1-ethoxybutane, butyl ethyl ether" (20.2's printed 4)
 *     — in the order the stem asks them ("Give the complete IUPAC name and
 *     the common name …").
 * A name may hold locant commas ("l,2,3-trihydroxypropane"): the names are
 * split at a comma followed by a space.
 */
export function namedPair(answer, question) {
  const text = String(answer ?? '').trim();
  const labelled = {};
  for (const segment of text.split(';')) {
    const said = /^\s*(IUPAC|common)(?:\s+name)?\s*:\s*(.+?)\s*\.?\s*$/i.exec(segment);
    if (said) labelled[said[1].toLowerCase()] = said[2];
  }
  if (labelled.iupac && labelled.common) return { iupac: labelled.iupac, common: labelled.common };
  if (Object.keys(labelled).length) return null;
  const colon = text.indexOf(':');
  const head = colon >= 0 ? text.slice(0, colon) : text;
  const tail = colon >= 0 ? text.slice(colon + 1).trim() : '';
  if (colon >= 0 && !chemCanon(tail, 'condensed')) return null;
  const names = head.split(/,\s+/).map((name) => name.trim()).filter(Boolean);
  if (names.length !== 2 || !names.every((name) => /^[\p{L}\d,′'()\- ]+$/u.test(name) && /\p{L}{3,}/u.test(name) && name.split(/\s+/).length <= 4)) return null;
  const closing = askedClosing(question);
  const stem = String(question ?? '').slice(0, String(question ?? '').length - closing.length);
  if (colon >= 0) {
    const folded = ` ${foldedPlain(stem)} `;
    const printed = names.filter((name) => folded.includes(` ${foldedPlain(name)} `));
    return printed.length === 1 ? { common: printed[0], iupac: names.find((name) => name !== printed[0]) } : null;
  }
  const iupacAt = stem.search(/\bIUPAC\b/);
  const commonAt = stem.search(/\bcommon\b/i);
  if (iupacAt < 0 || commonAt < 0) return null;
  return iupacAt < commonAt ? { iupac: names[0], common: names[1] } : { common: names[0], iupac: names[1] };
}

/**
 * An answer that is wholly one-word labels each followed by its value —
 * "reactant: cis-3-hexene product: 3,4-dichlorohexane" (20.1's Example
 * 20.4 Check Your Learning) — as `[{ label, printed }]`, or [] unless it
 * opens with a label and holds two different ones. A value may hold locant
 * commas; the labels are what split it.
 */
export function wordLabelledValues(answer) {
  const text = String(answer ?? '').trim();
  const LABEL = /(?:^|[;,.]?\s+)([A-Za-z]+)\s*:\s+/g;
  const marks = [...text.matchAll(LABEL)];
  if (marks.length < 2 || marks[0].index !== 0) return [];
  const entries = marks.map((mark, index) => ({
    label: mark[1].toLowerCase(),
    printed: text.slice(mark.index + mark[0].length, marks[index + 1]?.index ?? text.length).replace(/[;,.\s]+$/, '').trim(),
  }));
  return new Set(entries.map((entry) => entry.label)).size === entries.length && entries.every((entry) => entry.printed) ? entries : [];
}

/**
 * The counts an answer states after their names — "the number of neutrons is
 * 74 (127 − 53 = 74)", "the number of electrons is 54" (2.3) — as
 * `[{ numeral, name }]`, the name in the singular. A comparison ("the number of
 * electrons is 2 less than …") is no count, and a name with a word before it
 * ("the number of valence electrons is 8") is another count.
 */
export function countsAfterName(answer) {
  return [...String(answer ?? '').matchAll(/\bnumber of ([a-z]{4,}) (?:is|are|was|equals|=) (\d[\d.,]*)(?![\d.,]*\s*(?:%|(?:less|fewer|more|greater|times)\b))/gi)]
    .map((match) => ({ numeral: printedNumerals(match[2].replace(/[.,]+$/, ''))[0], name: match[1].toLowerCase().replace(/s$/, '') }))
    .filter((entry) => entry.numeral);
}

/** The name a closing sentence asks — "Enter the IUPAC name." → 'iupac', "Enter the common name." → 'common' — or null. */
export function askedNameKind(question) {
  const closing = askedClosing(question);
  const iupac = /\bIUPAC name\b/i.test(closing);
  const common = /\bcommon name\b/i.test(closing);
  return iupac === common ? null : iupac ? 'iupac' : 'common';
}

/**
 * Of several printed formulas, the one with the charge a closing sentence
 * names — "Enter the symbol of the ion with a +1 charge." → of "Rb⁺, Se²⁻"
 * the one with charge +1 (6.4) — when exactly one has it.
 */
function byCharge(entries, closing) {
  const said = /([+−–-])\s?(\d+)\s+charge\b/.exec(String(closing));
  if (!said) return null;
  const charge = Number(said[2]) * (said[1] === '+' ? 1 : -1);
  const holding = entries.filter((entry) => {
    const tail = /\^(\d*)([+-])$/.exec(entry.canon);
    return tail && Number(tail[1] || 1) * (tail[2] === '+' ? 1 : -1) === charge;
  });
  return holding.length === 1 ? holding : null;
}

function byElement(entries, closing) {
  const symbols = [...ELEMENT_BY_NAME].filter(([name]) => closing.includes(` ${name} `)).map(([, symbol]) => symbol);
  if (symbols.length !== 1) return null;
  const holding = entries.filter((entry) => new RegExp(`${symbols[0]}(?![a-z])`).test(entry.printed));
  return holding.length === 1 ? holding : null;
}


/* ---- keys worked from this book's own atomic masses ----------------------- */

/**
 * Books whose numeric keys are worked from a periodic table of their own.
 *
 * Chemistry's table is `data/chemistry/elements.json` — IUPAC's abridged
 * standard atomic weights — where the source's figure prints four-figure
 * masses and the source's answer key was worked from yet other values
 * (1990s atomic weights: H 1.00794, Cl 35.4527, Zn 65.39). A key is what the
 * book's table gives (Derek, November 12, 2026), so some keys stand a unit or
 * two of their last place from the number the source prints. That is not a
 * correction of the source and takes no `DISCLOSED_DEVIATIONS` entry; it is
 * read here as its own status, `data-differs`, under three holds:
 *
 *   1. the item's form carries `last-digit:1` or `last-digit:2`, the
 *      grammar's own mark that a factor is fetched from a table — an item
 *      graded to the digit can never be one;
 *   2. the source's print is within DATA_DISTANCE_UNITS of the key at the
 *      coarser of the two last places, and within DATA_DISTANCE_PERCENT of
 *      it (plus one such unit) — so a key that is simply wrong still fails;
 *   3. every such item is a row of the register below, which this tool
 *      writes and a person reviews: a new row, a changed row, and a row the
 *      page no longer has all fail until the file is rewritten on purpose.
 *
 * A formula, molecular, or molar mass asked for itself is held tighter: the
 * key must be exactly what `molar-mass.mjs` computes from the table
 * (`table-differs` otherwise — no entry excuses it).
 */
export const ELEMENT_DATA_BOOKS = Object.freeze(['chemistry']);
export const DATA_DISTANCE_UNITS = 2n;
export const DATA_DISTANCE_PERCENT = '0.1';
export const DATA_REGISTER = 'data/verification/source-print-differences.json';
/** The opening of the one paragraph a page with register rows carries under `## Practice`. */
export const DATA_SOURCE_NOTE = '*Source note:* the source’s answer key for some exercises of this section was worked from atomic masses other than the ones in this book’s periodic table, or from a value rounded partway through.';

/** A numeral's magnitude rounded half up to the power of ten `place` (unchanged when it is no finer). */
function magnitudeAt(numeral, place) {
  if (numeral.exponent >= place) return numeral.mantissa * 10n ** BigInt(numeral.exponent - place);
  const divisor = 10n ** BigInt(place - numeral.exponent);
  const quotient = numeral.mantissa / divisor;
  return (numeral.mantissa % divisor) * 2n >= divisor ? quotient + 1n : quotient;
}

/**
 * The source print a key stands beside when only the atomic masses behind
 * the two differ: `{ numeral, units }`, units counted at the coarser of the
 * two last places, or null when no printed number is that near.
 */
export function dataDifference(key, printed) {
  // A worked Solution is a paragraph, and it prints small counts beside its
  // result ("1 mole of nitrogen … = 0.3776 mol glycine"). Read at the units
  // place a key of 0.3777 is 0, one unit from that "1": a number the key has
  // no figure of at its last place is no print of the key, and of the
  // prints that are, the one read at the finest place is the result.
  let best = null;
  for (const numeral of printed) {
    if (numeral.negative !== key.negative || numeral.mantissa === 0n) continue;
    const place = Math.max(key.exponent, numeral.exponent);
    if (magnitudeAt(key, place) === 0n) continue;
    const difference = magnitudeAt(key, place) - magnitudeAt(numeral, place);
    const units = difference < 0n ? -difference : difference;
    if (units > DATA_DISTANCE_UNITS) continue;
    if (!withinPercent(key, numeral, readNumeral(DATA_DISTANCE_PERCENT), { units: 1, unitExponent: place })) continue;
    if (!best || place < best.place) best = { numeral, units: Number(units), place };
  }
  return best && { numeral: best.numeral, units: best.units };
}

const registerKey = (row) => [row.page, row.exercise, row.key, row.sourcePrint, row.units].join('\u0001');
const sortRegister = (rows) => [...rows].sort((a, b) => registerKey(a).localeCompare(registerKey(b)));

/** The register's rows, or [] when the file does not exist yet. */
export function readDataRegister(repositoryRoot) {
  const file = path.join(repositoryRoot, DATA_REGISTER);
  return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')).differences : [];
}

/** Write the register: the rows a run computed, beside the kept rows of pages it could not read. */
export function writeDataRegister(repositoryRoot, differences, pagesRead) {
  const kept = readDataRegister(repositoryRoot).filter((row) => !pagesRead.includes(row.page));
  const body = {
    schemaVersion: 1,
    note: 'Fill-in keys, on items that fetch an atomic mass, that stand a unit or two of the last place from the number the pinned source prints: this book’s periodic table (data/chemistry/elements.json) carries other atomic masses than the source’s answer key was worked from, and a key here is carried unrounded where the source sometimes rounded a step on the way. Written by `node tools/verify/verify-source-keys.mjs --write-register`; verify-source-keys fails when a run computes other rows. Review the diff of this file like a key change: `units` is the distance at the coarser of the two last places.',
    differences: sortRegister([...kept, ...differences]),
  };
  const lines = body.differences.map((row) => `    ${JSON.stringify(row)}`).join(',\n');
  writeFileSync(path.join(repositoryRoot, DATA_REGISTER),
    `{\n  "schemaVersion": 1,\n  "note": ${JSON.stringify(body.note)},\n  "differences": [${lines ? `\n${lines}\n  ` : ''}]\n}\n`);
  return body.differences.length;
}

/*
 * The options an answer names. An option is named when the answer (folded,
 * space-padded) prints it — as a run of words, or, for an option of several
 * words, each of its words ("symbolic, microscopic" names the option
 * "symbolic, microscopic" and, word for word, the option "microscopic" too).
 * Of the options named, one whose words are all inside another named option
 * is the less specific reading and gives way to it: the answer that says
 * "symbolic, microscopic" keys the compound option, not the bare domain;
 * "metal, inner transition metal" names "inner transition metal", not
 * "transition metal".
 *
 * Two ways the answer's word and the option's differ and are still one:
 *   an option that prints its own second name in parentheses — the stem's
 *   "main-group (representative) element", answered "representative
 *   element" (2.5) — is named by either name;
 *   an answer in the word the module's glossary gives as the option's alias
 *   — "molecular" to a stem that asks "ionic or covalent", where the
 *   glossary has "covalent compound — (also, molecular compound)" (2.6) —
 *   is read through that pair (`optionsNamedThrough`), and only when the
 *   answer names no option as printed.
 * Shared by a keyed multiple choice and a keyed sortbins, whose options are
 * its bins.
 */
const optionWords = (option) => withoutArticle(option).split(' ').filter(Boolean);
// An enthalpy written as its symbol — the option `$\Delta H_\text{vaporization}$`
// (10.3's titanium tetrachloride: "which will likely have the larger
// magnitude: ΔH fusion or ΔH vaporization?") — is named in the answer's words
// as "the heat of vaporization" or "the enthalpy of vaporization"; folded, the
// symbol is only "h vaporization".
const ENTHALPY_SYMBOL = /^\s*\$?\s*(?:\\Delta|Δ)\s*H\s*(?:\^\s*\{?\\circ\}?\s*)?_?\s*(?:\\(?:text|mathrm)\s*)?\{?\s*([a-z]+)\s*\}?\s*\$?\s*$/;
const ENTHALPY_WORD = { vap: 'vaporization', fus: 'fusion', sub: 'sublimation' };
const optionReadings = (option) => {
  const aside = /^(.*?)\s*\(([^)]+)\)\s*(.*)$/.exec(option);
  const enthalpy = ENTHALPY_SYMBOL.exec(option);
  const change = enthalpy ? ENTHALPY_WORD[enthalpy[1]] ?? enthalpy[1] : null;
  return [option, ...(aside ? [`${aside[1]} ${aside[3]}`, `${aside[2]} ${aside[3]}`] : []),
    ...(change ? [`heat of ${change}`, `enthalpy of ${change}`] : [])].map(optionWords);
};
/*
 * A chain of rate expressions (Chemistry 2e 12.1): "rate = +½ Δ[ClF₃]/Δt =
 * −Δ[Cl₂]/Δt = −⅓ Δ[F₂]/Δt". The page sets each multiple-choice option as
 * one math span — `$\text{rate} = +\frac{1}{2}\frac{\Delta[\ce{ClF3}]}{\Delta
 * t} = …$` — and the source's MathML reads "rate = + ( 1 )/( 2 ) ( Δ [ CIF
 * 3 ] )/( Δ t ) = …". Both are read to one list of terms, `{ species, sign,
 * num, den }`, the species through the formula grader; a leading "rate ="
 * is no term. Anything else in the text, and the reading is null.
 */
const TEX_RATE_TERM = /^([+\-−]?)\s*(?:\\frac\s*\{\s*(\d+)\s*\}\s*\{\s*(\d+)\s*\}|(\d+))?\s*\\frac\s*\{\s*\\Delta\s*\[\s*\\ce\s*\{([^{}]*)\}\s*\]\s*\}\s*\{\s*\\Delta\s*t\s*\}$/;
const PRINTED_RATE_TERM = /^([+\-−]?)\s*(?:\(\s*(\d+)\s*\)\s*\/\s*\(\s*(\d+)\s*\)|(\d+))?\s*\(\s*Δ\s*\[\s*(.+?)\s*\]\s*\)\s*\/\s*\(\s*Δ\s*t\s*\)$/;
export function rateChain(text, { foldCapitalI = false } = {}) {
  const written = String(text ?? '').trim();
  const tex = /\\(?:frac|Delta)\b/.test(written);
  const body = (tex ? written.replace(/^\$\s*|\s*\$$/g, '') : written)
    .replace(/^(?:\\text\s*\{\s*rate\s*\}|rate)\s*=\s*/i, '');
  const terms = body.split('=').map((term) => term.trim());
  if (terms.length < 2) return null;
  const chain = [];
  for (const term of terms) {
    const match = (tex ? TEX_RATE_TERM : PRINTED_RATE_TERM).exec(term);
    if (!match) return null;
    const printed = tex ? ceAsPrint(match[5]) : match[5];
    const species = (foldCapitalI && /I/.test(printed) ? chemCanon(printed.replace(/I/g, 'l'), 'formula') : null) ?? chemCanon(printed, 'formula');
    if (!species) return null;
    chain.push({ species, sign: /[-−]/.test(match[1]) ? -1 : 1, num: Number(match[4] ?? match[2] ?? 1), den: Number(match[3] ?? 1) });
  }
  return chain;
}
/** Two rate chains term for term: species, sign, and coefficient (as a ratio). */
export function sameChain(a, b) {
  return a.length === b.length && a.every((term, at) => term.species === b[at].species && term.sign === b[at].sign
    && term.num * b[at].den === b[at].num * term.den);
}
const chainText = (chain) => chain.map((term) => `${term.sign < 0 ? '−' : '+'}${term.den === 1 && term.num === 1 ? '' : term.den === 1 ? term.num : `${term.num}/${term.den}`} Δ[${term.species}]/Δt`).join(' = ');

/*
 * A unit written as base units and powers (12.1's "What are the units of
 * this rate?"): "mol/L/s", "mol/(L s)", "mol L^{−1} s^{−1}", and "mol L⁻¹ s⁻¹"
 * are one unit, read "L^-1 mol^1 s^-1"; "L s/mol", "mol L s", and "mol/L"
 * are others. Only the symbols below are read; a word that is none of them
 * (a unit spelled out, any other text) makes the reading null.
 */
const UNIT_SYMBOLS = new Set(['mol', 'L', 'mL', 's', 'min', 'h', 'd', 'g', 'kg', 'mg', 'm', 'cm', 'nm', 'K', 'atm', 'torr', 'Pa', 'kPa', 'J', 'kJ', 'M']);
const SUPERSCRIPT_DIGITS = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9 };
export function unitPowers(text) {
  const written = String(text ?? '').trim().replace(/^\$|\$$/g, '').replace(/\\text\s*\{([^{}]*)\}/g, '$1')
    .replace(/[·×*]/g, ' ').replace(/\\(?:,|;|\s)/g, ' ');
  if (!written || /[^A-Za-z0-9/()^{}\s⁰¹²³⁴-⁹⁻−–-]/.test(written)) return null;
  const powers = new Map();
  const groups = written.split('/');
  for (const [at, group] of groups.entries()) {
    const sign = at === 0 ? 1 : -1;
    const inner = group.trim().replace(/^\((.*)\)$/, '$1');
    if (!inner && at > 0) return null;
    for (const token of inner.match(/[A-Za-z]+(?:\s*\^\s*\{?\s*[−–-]?\s*\d+\s*\}?|[⁻]?[⁰¹²³⁴-⁹]+)?/g) ?? []) {
      const [, symbol, power] = /^([A-Za-z]+)(.*)$/.exec(token);
      if (!UNIT_SYMBOLS.has(symbol)) return null;
      const digits = power.replace(/[\s^{}]/g, '');
      const value = !digits ? 1 : /[⁰¹²³⁴-⁹]/.test(digits)
        ? (digits.startsWith('⁻') ? -1 : 1) * Number([...digits.replace('⁻', '')].map((char) => SUPERSCRIPT_DIGITS[char]).join(''))
        : Number(digits.replace(/[−–]/, '-'));
      powers.set(symbol, (powers.get(symbol) ?? 0) + sign * value);
    }
    if (inner.replace(/[A-Za-z]+(?:\s*\^\s*\{?\s*[−–-]?\s*\d+\s*\}?|[⁻]?[⁰¹²³⁴-⁹]+)?/g, '').trim()) return null;
  }
  const read = [...powers].filter(([, power]) => power !== 0).sort(([a], [b]) => a.localeCompare(b)).map(([symbol, power]) => `${symbol}^${power}`);
  return read.length ? read.join(' ') : null;
}

export function optionsNamedIn(answer, options) {
  // Word by word only for words: a formula's pieces are no words — "K₂O"
  // folds to "k 2 o", which "Na₂O; Na⁺ has a smaller radius than K⁺" prints
  // one by one (7.5).
  // A word the option repeats is printed as often in the answer: "ion-dipole
  // forces" (11.1) holds "dipole" once, and is no reading of the option
  // "dipole-dipole forces".
  const times = (text, word) => text.split(' ').filter((token) => token === word).length;
  const printed = (option) => optionReadings(option).some((words) => words.length > 0 && (answer.includes(` ${words.join(' ')} `)
    || (words.length > 1 && words.every((word) => /^[a-z]{2,}$/.test(word))
      && words.every((word) => times(answer, word) >= words.filter((other) => other === word).length))));
  const mentioned = options.filter(printed);
  return mentioned.filter((option) => !mentioned.some((other) => other !== option
    && optionWords(other).length > optionWords(option).length
    && optionWords(option).every((word) => optionWords(other).includes(word))));
}
/**
 * The one option an answer makes the subject of the stem's own predicate:
 * the stem asks "Which is the stronger acid, H₂SO₄ or H₂SeO₄?" and the answer
 * prints "… H₂SO₄ is the stronger acid." (18.9). The predicate is the stem's
 * words after "Which is/are" up to its comma or question mark; the option's
 * words must run straight into "is <predicate>" ("is not the stronger acid"
 * is no statement of it). A comparative predicate is also stated of one
 * option against another, "HClO₃ is stronger than HBrO₃" (18.11). Null
 * unless exactly one option is so stated.
 */
export function optionAsPredicateSubject(stem, answer, options) {
  const asked = /\bWhich\s+(is|are)\s+([^,?;:]{3,60}?)\s*[,?]/i.exec(String(stem ?? ''));
  if (!asked) return null;
  const predicate = `${asked[1].toLowerCase()} ${foldedPlain(asked[2]).trim()}`;
  const text = ` ${foldedPlain(answer)} `;
  // A predicate that is a comparative ("is the stronger acid") is also
  // stated of one option against another: "HClO₃ is stronger than HBrO₃"
  // (18.11's printed 103) — the comparative word, "than", and an option.
  const comparative = /^(is|are) the ([a-z]+er|more [a-z]+|less [a-z]+)\b/.exec(predicate);
  const against = (option) => (words) => comparative && options.some((other) => other !== option
    && optionReadings(other).some((others) => others.length > 0 && text.includes(` ${words.join(' ')} ${comparative[1]} ${comparative[2]} than ${others.join(' ')} `)));
  const stated = options.filter((option) => optionReadings(option)
    .some((words) => words.length > 0 && (text.includes(` ${words.join(' ')} ${predicate} `) || against(option)(words))));
  // A shorter option whose words close a longer one's ("SO₄" in "H₂SO₄") is
  // the longer one's tail, not a subject of its own.
  const subjects = stated.filter((option) => !stated.some((other) => other !== option
    && optionWords(other).join(' ').endsWith(` ${optionWords(option).join(' ')}`)));
  return subjects.length === 1 ? subjects[0] : null;
}

/** The options an answer names through ONE glossary alias pair (`optionsNamedIn`), or none. */
export function optionsNamedThrough(aliases, answer, options) {
  const through = aliases.flatMap(([a, b]) => [[a, b], [b, a]])
    .filter(([from]) => answer.includes(` ${from} `))
    .map(([from, to]) => optionsNamedIn(answer.split(` ${from} `).join(` ${to} `), options))
    .filter((named) => named.length > 0);
  return through.length === 1 ? through[0] : [];
}

/**
 * A sortbins of a keyed-only book that sorts the parts of ONE lettered
 * exercise into the stem's own categories (docs/subjects/chemistry.md
 * "Exercises": 2.5 classifies ten elements as metal or nonmetal, and then
 * as main-group element, transition metal, or inner transition metal — one
 * sortbins per classification, the labels the parts). Returns null when no
 * exercise's part is one of its labels (`sortedExercise`: an author-written
 * or table-built sortbins, which `judgeSortbins` reads), else
 *
 *   'confirmed'     every label is a part, every part a label, and each
 *                   label's bin is the one category the part's answer
 *                   segment names (`optionsNamedIn` over the bins, then the
 *                   glossary's alias pairs)
 *   'key-differs'   a part is not a label, a label is not a part, or a
 *                   label sits in a bin its part's answer does not name —
 *                   or the segment names no bin, or more than one
 *   'unkeyed-unit'  the exercise prints no answer
 */
export function judgeKeyedSortbins(item, units, { aliases = [] } = {}) {
  const labels = item.items.map((entry) => entry.label);
  const sorted = sortedExercise(item.question, units, { type: 'sortbins', labels });
  if (!sorted) return judgeSortedLetters(item, units, labels);
  const exercise = { id: sorted.group, group: sorted.group };
  if (!sorted.parts.some((unit) => unit.keyed)) {
    return { status: 'unkeyed-unit', exercise, detail: `source ${sorted.group} prints no answer, and this book renders only keyed exercises — remove the item` };
  }
  const problems = [];
  const missing = sorted.parts.filter((unit) => !labels.some((label) => isPartLabel(label, unit)));
  if (missing.length) problems.push(`part${missing.length > 1 ? 's' : ''} ${missing.map((unit) => `(${unit.label}) ${JSON.stringify(unit.partText)}`).join(', ')} of source ${sorted.group} ${missing.length > 1 ? 'are' : 'is'} not a label`);
  for (const entry of item.items) {
    const unit = sorted.parts.find((candidate) => isPartLabel(entry.label, candidate));
    if (!unit) {
      problems.push(`label ${JSON.stringify(entry.label)} is no part of source ${sorted.group}`);
      continue;
    }
    const said = ` ${foldedPlain(unit.answer)} `;
    let named = optionsNamedIn(said, item.bins);
    if (named.length === 0) named = optionsNamedThrough(aliases, said, item.bins);
    const keyed = item.bins[entry.bin];
    if (named.length === 1 && compact(named[0]) === compact(keyed)) continue;
    problems.push(named.length === 0
      ? `label ${JSON.stringify(entry.label)}: source ${unit.id} answers ${JSON.stringify(unit.answer)}, which names none of the bins`
      : named.length > 1
        ? `label ${JSON.stringify(entry.label)}: source ${unit.id} answers ${JSON.stringify(unit.answer)}, which names more than one bin (${named.join(', ')})`
        : `label ${JSON.stringify(entry.label)} is in bin ${JSON.stringify(keyed)}, but source ${unit.id} answers ${JSON.stringify(unit.answer)} (${JSON.stringify(named[0])})`);
  }
  return problems.length
    ? { status: 'key-differs', exercise, detail: `sortbins sorts source ${sorted.group}: ${problems.join('; ')}` }
    : { status: 'confirmed', exercise };
}

/**
 * A sortbins of the letters a Physics exercise's parts list (keyed-units.mjs
 * `sortedLetters`; Physics 1's printed 3.47: "(c) At which times is it zero?
 * (d) At which times is it negative?", answered "zero at t_e and t_h" and
 * "negative at t_i, t_j, t_k, t_l"), or null. Each printed list is held whole:
 * every letter it names is a label in the bin of its word, and that bin holds
 * no other. A bin no list names is the page's own reading, told to the checker
 * by name (`several`) and held only to what another part says in passing ("has
 * the greatest positive value at t_a": a is positive). A letter in no list may
 * be left out.
 */
function judgeSortedLetters(item, units, labels) {
  const found = units.filter((unit) => unit.measured !== undefined).map((unit) => ({ unit, read: sortedLetters(unit, item.question, { labels, bins: item.bins }) })).filter(({ read }) => read);
  if (!found.length) return null;
  const group = found[0].unit.group;
  const parts = found.filter(({ unit }) => unit.group === group);
  const exercise = { id: group, group };
  const binOf = (letter) => item.items.find((entry) => entry.label === letter)?.bin;
  const inBin = (index) => item.items.filter((entry) => entry.bin === index).map((entry) => entry.label);
  const problems = parts.flatMap(({ unit, read }) => {
    const said = `source ${unit.id} answers ${JSON.stringify(unit.answer)}`;
    const extra = inBin(read.bin).filter((label) => !read.letters.includes(label));
    return [
      ...read.letters.filter((letter) => binOf(letter) !== read.bin).map((letter) => (binOf(letter) === undefined ? `${said}, and ${letter} is not a label` : `label ${JSON.stringify(letter)} is in bin ${JSON.stringify(item.bins[binOf(letter)])}, but ${said}`)),
      ...(extra.length ? [`bin ${JSON.stringify(item.bins[read.bin])} holds ${extra.join(', ')}, and ${said}`] : []),
    ];
  });
  for (const unit of units.filter((other) => other.group === group)) {
    const read = listedLetters(unit);
    if (!read || read.word) continue;
    const named = item.bins.findIndex((bin) => ` ${foldedPlain(read.says)} `.includes(` ${foldedPlain(bin)} `));
    if (named === -1) continue;
    for (const letter of read.letters) if (binOf(letter) !== undefined && binOf(letter) !== named) problems.push(`label ${JSON.stringify(letter)} is in bin ${JSON.stringify(item.bins[binOf(letter)])}, but source ${unit.id} answers ${JSON.stringify(unit.answer)}`);
  }
  if (problems.length) return { status: 'key-differs', exercise, detail: `sortbins sorts the letters source ${group} lists: ${problems.join('; ')}` };
  const own = item.bins.map((bin, index) => ({ bin, index })).filter(({ index }) => !parts.some(({ read }) => read.bin === index));
  return { status: 'confirmed', exercise, ...(own.length ? { several: `sortbins keys ${own.map(({ bin, index }) => `${JSON.stringify(bin)} for ${inBin(index).join(', ')}`).join(' and ')}, which source ${group} prints in no list` } : {}) };
}

/** The sets of quantum numbers an answer prints after letter labels ("x. 4 0 0 ½, y. …"), as `{ label, canon }`; [] when it labels none. */
export function letteredSets(answer) {
  const pieces = String(answer ?? '').trim().replace(/[\s,;.]+$/, '').split(/\s*[,;]\s*(?=[a-z]\.\s)/);
  const sets = pieces.map((piece) => /^([a-z])\.\s+(.+)$/.exec(piece.trim())).filter(Boolean)
    .map(([, label, set]) => ({ label, canon: chemCanon(set, 'quantum-numbers') }));
  return sets.length === pieces.length && sets.every((entry) => entry.canon) ? sets : [];
}

/**
 * The hybridization labels an answer prints, by clause, as `{ label, words }`
 * — `label` in print order with digits ("sp3d"), `words` the clause's other
 * words. A clause ends at a comma, a semicolon, a sentence, or "while" /
 * "whereas" ("The terminal carbon atom uses sp³ hybrid orbitals, while the
 * central carbon atom is sp hybridized.", 8.3).
 */
const HYBRID_IN_TEXT = /(?<![a-z0-9])sp(?: ([23]))?(?: (d)(?: (2))?)?(?![a-z0-9])/g;
const HYBRID_VOCABULARY = new Set(['hybrid', 'hybrids', 'hybridized', 'hybridization', 'orbital', 'orbitals', 'enter', 'type', 'the', 'a', 'an', 'of', 'is', 'are', 'by', 'and', 'in', 'to', 'atom', 'atoms']);
export function hybridClauses(answer) {
  const clauses = [];
  for (const raw of String(answer ?? '').split(/[;,]|\.\s+|\s+(?:while|whereas)\s+/)) {
    const folded = foldedPlain(raw);
    const labels = [...folded.matchAll(HYBRID_IN_TEXT)].map((match) => `sp${match[1] ?? ''}${match[2] ?? ''}${match[3] ?? ''}`);
    const words = folded.replace(HYBRID_IN_TEXT, ' ').split(' ').filter((word) => word && !HYBRID_VOCABULARY.has(word));
    for (const label of labels) clauses.push({ label, words });
  }
  return clauses;
}

/**
 * A change of hybridization over a reaction, asked as two fields whose
 * closings say "before the reaction" and "after the reaction" (20.4's
 * printed 61 and 63), as `{ side, labels, text }`, or null. Two answers:
 *   annotated equations — "CH _3 C H = C HCH _3 (sp^{2}) + Cl ⟶ CH _3 C
 *     H(Cl)H(Cl)CH _3 (sp^{3}); 2 C _6 H _6 (sp^{2}) + 15O _2 ⟶ 12 C O _2
 *     (sp) + 6H _2 O": the labels on that side of the arrow, of the one
 *     reaction the item restates — one per part of the exercise the stem
 *     points at (`refersStem`), in its order;
 *   one sentence — "The carbon in CO _3^{2−} , initially at sp^{2} , changes
 *     hybridization to sp in CO _2 .": "initially at" is before, "changes …
 *     to" after.
 */
export function sidedHybridization(unit, question, closing) {
  const side = /\bbefore\b/i.test(closing) ? 'before' : /\bafter\b/i.test(closing) ? 'after' : null;
  if (!side) return null;
  const answer = String(unit.answer ?? '');
  const labelsOf = (text) => [...new Set(hybridClauses(text).map((clause) => clause.label))];
  const changed = /\binitially\s+(?:at\s+)?(.+?),?\s+changes\s+hybridization\s+to\s+(.+?)(?:\s+in\b|[.;]|$)/i.exec(answer);
  if (changed) {
    const text = side === 'before' ? changed[1] : changed[2];
    return { side, labels: labelsOf(text), text: answer };
  }
  const reactions = answer.split(';').map((segment) => segment.trim()).filter(Boolean);
  if (!reactions.length || !reactions.every((reaction) => /[⟶→]/.test(reaction) && labelsOf(reaction).length)) return null;
  let at = 0;
  if (reactions.length > 1) {
    const parts = unit.refersStem ? sequentialParts(unit.refersStem)?.parts ?? [] : [];
    if (parts.length !== reactions.length) return null;
    const scores = parts.map((part) => phraseCoverage(part.text, question));
    const best = Math.max(...scores);
    if (best < 0.8 || scores.filter((score) => score === best).length !== 1) return null;
    at = scores.indexOf(best);
  }
  const [left, right = ''] = reactions[at].split(/[⟶→]/);
  return { side, labels: labelsOf(side === 'before' ? left : right), text: reactions[at] };
}

/** A hybridization-label textin against its unit (judgeKeyedUnit). */
const HYBRID_ASK = /\bhybrid/i;
function judgeHybridization(item, unit, exercise, differs) {
  const key = hybridLabel(item.answer);
  // A label keyed under a closing that asks for a shape ("Enter the molecular
  // geometry.") is the sibling's key, however whole the answer prints it.
  const closing = askedClosing(item.question);
  if (!HYBRID_ASK.test(closing) && /\b(?:geometry|shape|structure)\b/i.test(closing)) {
    return { ...differs, detail: `textin keys the hybridization label ${JSON.stringify(item.answer)} where its closing sentence asks for a shape (${JSON.stringify(closing)})` };
  }
  // A hybridization per compound, each segment opening with its formula
  // ("SO _2 , sp^{2} 4+; SO _3 , sp^{2} , 6+; H _2 SO _4 , sp^{3} , 6+",
  // 18.10's printed 91): the item whose question names SO₂ is held to SO₂'s
  // label, and H₂SO₄'s sp³ is no key of it.
  const segment = askedCompoundSegment(unit.answer, item.question);
  const segmentLabels = segment ? [...new Set(hybridClauses(segment.rest).map((clause) => clause.label))] : [];
  if (segmentLabels.length) {
    return segmentLabels.includes(key) ? { status: 'confirmed', exercise }
      : { ...differs, detail: `textin keys ${JSON.stringify(item.answer)} for ${segment.formula}, whose hybridization source ${unit.id} prints as ${segmentLabels.join(', ')} (${JSON.stringify(unit.answer.slice(0, 120))})` };
  }
  const sided = sidedHybridization(unit, item.question, closing);
  if (sided) {
    return sided.labels.includes(key) ? { status: 'confirmed', exercise }
      : { ...differs, detail: `textin keys ${JSON.stringify(item.answer)} for the carbon atoms ${sided.side} the reaction, whose hybridization source ${unit.id} prints as ${sided.labels.join(', ') || 'none'} (${JSON.stringify(sided.text.slice(0, 120))})` };
  }
  const clauses = hybridClauses(unit.answer);
  if (!clauses.some((clause) => clause.label === key)) {
    return { ...differs, detail: `textin keys ${JSON.stringify(item.answer)}, a hybridization label source ${unit.id} does not print whole (it prints ${clauses.map((clause) => clause.label).join(', ') || 'none'}: ${JSON.stringify(unit.answer.slice(0, 120))})` };
  }
  const labels = [...new Set(clauses.map((clause) => clause.label))];
  if (labels.length < 2) return { status: 'confirmed', exercise };
  // Two or more labels: the one whose clauses alone hold a word the closing
  // prints. A closing that names none (the acetic-acid carbons, told apart
  // by an underline the answer cannot hold, 8.2) is the parent's to check.
  const words = ` ${foldedPlain(closing)} `;
  const own = (label) => clauses.filter((clause) => clause.label === label).flatMap((clause) => clause.words)
    .filter((word) => !clauses.some((clause) => clause.label !== label && clause.words.includes(word)));
  const asked = labels.filter((label) => own(label).some((word) => words.includes(` ${word} `)));
  if (asked.length !== 1 || asked[0] === key) return { status: 'confirmed', exercise };
  return { ...differs, detail: `textin keys ${JSON.stringify(item.answer)} for the atom its closing sentence names, whose hybridization source ${unit.id} prints as ${asked[0]} (${JSON.stringify(unit.answer.slice(0, 120))})` };
}

/** Segments of a word answer each opening with an atom's symbol ("P atoms, trigonal pyramidal; S atoms, bent, …", 8.2), as `{ symbol, said, printed }`; [] unless two or more atoms. */
export function atomSegments(answer) {
  const entries = String(answer ?? '').split(';').map((piece) => /^\s*([A-Z][a-z]?)\s+atoms?\s*,\s*(.+?)\s*\.?\s*$/.exec(piece)).filter(Boolean)
    .map(([, symbol, value]) => ({ symbol, said: foldedPlain(value.replace(ANGLE_AFTER, '')), printed: value }));
  return new Set(entries.map((entry) => entry.symbol)).size >= 2 ? entries : [];
}

/**
 * The bond orders an answer prints, each after its species — "H _2 bond
 * order = 1, H 2^{+} bond order = 0.5, …" (8.4's printed 41); "N _2 has a
 * bond order of 3 and is diamagnetic." — as `{ printed, canon, numeral }`,
 * `canon` the species as the formula grader reads it.
 */
export function bondOrders(answer) {
  const SPECIES = '([A-Z][a-z]?(?:\\s*_?\\s*\\d+)?(?:\\s*\\^\\s*\\{[^}]*\\})?)';
  const text = String(answer ?? '');
  const read = (match) => ({ printed: match[1].trim(), canon: chemCanon(match[1], 'formula'), numeral: printedNumerals(match[2])[0] });
  return [
    ...[...text.matchAll(new RegExp(`${SPECIES}\\s+(?:bond order\\s*=|has a bond order of)\\s*(\\d+(?:\\.\\d+)?)`, 'g'))].map(read),
    // A worked Solution sets the order out as a calculation — "We calculate
    // the bond order as O 2 = ( ( 8 − 4 ) )/( 2 ) = 2" (8.4's O₂ example):
    // the order is the number after the LAST equals sign, never a count of
    // electrons inside the fraction.
    ...[...text.matchAll(new RegExp(`\\bbond order (?:as|for|of)\\s+${SPECIES}\\s*=\\s*(?:[^=.]*?=\\s*)?(\\d+(?:\\.\\d+)?)(?![\\d.]*\\s*[)/])`, 'g'))].map(read),
  ].filter((entry) => entry.canon && entry.numeral);
}

const GREEK = Object.freeze({ alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', lambda: 'λ', mu: 'μ', nu: 'ν', pi: 'π', sigma: 'σ', psi: 'ψ', phi: 'φ', omega: 'ω', chi: 'χ' });

/*
 * Rate laws (Chemistry 2e 12.3, `answerForm="rate-law"`). The source prints a
 * rate law in its answers as text or as MathML — "rate = *k*[NO]^{2}[Cl_{2}]",
 * "rate = k [ CH 3 CHO ]^{2} with k = …", "rate = k [ OCl^{−} ]^{2} [ I^{−}
 * ]^{1} 0.00184 = …" inside a derivation, "Rate _1 = k [O _3 ]" (12.6) — each
 * a run from "rate =" through its bracketed factors and their orders, read
 * by the grader's own reader (`chemCanon(…, 'rate-law')`).
 */
const RATE_LAW_RUN = /\brate\s*(?:_?\s*\{?\s*\d+\s*\}?|[₀-₉]+)?\s*=\s*\*?k\*?(?:\s*\[[^\][]*\](?:\s*\^\s*\{[^}]*\}|\s*\^\s*\d+|\s*[⁰¹²³⁴⁵⁶⁷⁸⁹]+|\s+\d+(?![\d.])|\d+(?![\d.]))?)*/gi;
export function sourceRateLaws(answer) {
  return [...String(answer ?? '').matchAll(RATE_LAW_RUN)]
    .map((match) => ({ printed: match[0].trim(), canon: chemCanon(match[0], 'rate-law') }))
    .filter((entry) => entry.canon);
}

/*
 * Mass-action expressions (Chemistry 2e 12.6, `answerForm="mass-action"`).
 * The source prints one as MathML, flattened with a space before every
 * subscript and inside every bracket — "[ F ] = ( ( k 1 [ F 2 ] )/( k −1 )
 * )^{1/2}" — alone or as the last line of a derivation. Each clause of the
 * answer that has a left side is read by the grader's own reader
 * (`chemCanon(…, 'mass-action')`) once the flattening is undone: a rate
 * constant's subscript joined to its k, a bracket's contents closed up.
 *
 * Chapter 13 prints them as checked against `sourceMassActions` before any
 * was keyed (docs/subjects/chemistry.md "Mass-action expressions"):
 *   the gas constant and the temperature, read as the grader reads them —
 *   "K _P = K _c ( RT )^{−1}" (13.2's Example 4);
 *   a partial pressure set as P with its formula for a subscript — "K P =
 *   P H 2 O = 0.042" (13.2's [22]) is K_P = P(H₂O), and the value it is
 *   then given is no part of the expression;
 *   a comparison after the expression — "K _c = [Ag^{+} ][Cl^{−} ] < 1.",
 *   "… ) > 1 because PbCl _2 is insoluble …" (13.2's [4]) — is not its;
 *   nor the words a sentence opens with — "Since K c = …, a value of K _c ≈
 *   10 means …" (13.2's [6]).
 * A quantity's value is not an expression: "[H₃O⁺] = 1.0 × 10⁻⁷ M", "K _c =
 * 4.3", "P O 2 = 49 torr", and a chain of values, "P NO = P NO 2 = 1.90 atm".
 */
const EXPRESSION_LEFT = '(?:[KQ][A-Za-z]{0,3}|\\[[^\\][]*\\]|k-?\\d*)\\s*=';
export function sourceMassActions(answer) {
  // (A charge set as two superscripts, "SO 4^{2}^{−}", is one: 15.1's Example 1.)
  const joined = String(answer ?? '').replace(/[−–]/g, '-').replace(/\^\{(\d+)\}\^\{([+-])\}/g, '^{$1$2}')
    .replace(/\[\s*([^\][]*?)\s*\]/g, (match, inner) => `[${inner.replace(/\s+/g, '')}]`)
    .replace(/\bk\s+(?:_\s*)?\{?\s*(-?\d+)\s*\}?(?![\d.])/g, 'k$1')
    .replace(/\b([KQ])\s+(?:_\s*)?\{?\s*(c|p|P|eq|sp|a|b|w|f)\s*\}?(?=\s*=)/g, '$1$2')
    .replace(/\bP\s+((?:[A-Z][a-z]?\s*\d*\s*)+?)(?=\s*(?:=|$|[;,)]))/g, (match, formula) => `P(${formula.replace(/\s+/g, '')})`);
  return joined.split(/;|,\s|\.\s|\n/).map((piece) => piece.trim().replace(/[.]$/, '')
    .replace(/\s*[<>≈≤≥]\s*\d.*$/, '')
    // An expression printed after its dissolution equation, and a quantity
    // printed after it ("Mg(OH) 2 ( s ) ⇌ Mg^{2+} + 2OH^{-} Ksp = [Mg^{2+}]
    // [OH^{-}]^{2} 1.23 × 10^{-3} g Mg(OH) _2", 15.1's printed 57): the
    // expression alone.
    .replace(new RegExp(`^[^=]*[⇌⟶][^=]*?\\s(?=${EXPRESSION_LEFT})`), '')
    .replace(/(\]\s*(?:\^\s*\{?\s*-?\d+\s*\}?)?)\s+-?\d[\d.]*(?:\s*[×x]\s*10\s*\^\s*\{?-?\d+\}?)?\s+[A-Za-z].*$/, '$1')
    .replace(new RegExp(`^(?:[A-Z]?[a-z]+,?\\s+)+(?=${EXPRESSION_LEFT})`), '')
    // An expression followed by its arithmetic in one chain — "K _sp =
    // [Mg^{2+} ][F^{–} ]^{2} = (1.21 × 10^{–3} )(2 × 1.21 × 10^{–3} )^{2} =
    // 7.09 × 10^{–9}" (15.3's printed 101(a)): the expression alone, cut at
    // the first "= (" of numbers after its last bracket.
    .replace(/^([KQ][A-Za-z]{0,3}\s*=\s*[^=]*\](?:\s*\^\s*\{?\s*-?\d+\s*\}?)?)\s*=\s*\(\s*-?\d.*$/, '$1')
    .replace(/^([KQ][A-Za-z]{0,3}\s*=[^=]+?)\s*=\s*-?[\d.]+(?:\s*[×x]\s*10\s*\^\s*\{?-?\d+\}?)?\s*[A-Za-z]*\s*$/, '$1')
    .trim())
    .filter((piece) => piece.includes('='))
    .map((piece) => ({ printed: piece, canon: chemCanon(piece, 'mass-action'), read: readMassAction(piece) }))
    .filter((entry) => entry.canon && !entry.canon.startsWith('label') && !/ = -?[\d.]/.test(entry.canon) && entry.read.symbols.every((symbol) => symbol.bracket === 'square'))
    .map(({ printed, canon }) => ({ printed, canon }));
}

/*
 * The orders an answer states (12.3, 12.4), each `{ species, value }`, the
 * species a formula's canonical spelling or a capital letter ("A"), or null
 * for the reaction's overall order: "order in NO = 2; order in H _2 = 1;
 * overall order = 3"; "second order in NO; first order in Cl _2"; "second
 * order"; "The reaction is zero order."; "this is a first-order reaction";
 * "The rate law is second order in A …".
 */
const ORDER_WORDS = { zero: 0, first: 1, second: 2, third: 3 };
const speciesKey = (text) => {
  const bare = String(text ?? '').replace(/[*\s]/g, '').replace(/^\[|\]$/g, '');
  if (/^[A-Z]$/.test(bare)) return bare;
  return chemCanon(bare, 'formula');
};
export function answerOrders(answer) {
  const text = String(answer ?? '').replace(/\*/g, '');
  const out = [];
  for (const match of text.matchAll(/\b(overall\s+)?order\s+(?:in|with respect to)\s+([^=;,]+?)\s*=\s*(\d+)/gi)) {
    out.push({ species: match[1] ? null : speciesKey(match[2]), printed: match[2].trim(), value: Number(match[3]) });
  }
  for (const match of text.matchAll(/\boverall\s+order\s*=\s*(\d+)/gi)) out.push({ species: null, printed: null, value: Number(match[1]) });
  for (const match of text.matchAll(/\b(zero|first|second|third)[\s-]order\b(?:\s+(?:reaction\b)?)?(?:\s*in\s+(\[?\s*[A-Z][A-Za-z0-9 _]*?\s*\]?)(?=\s*(?:[;,.]|and\b|$)))?/gi)) {
    out.push({ species: match[2] ? speciesKey(match[2]) : null, printed: match[2] ? match[2].replace(/[[\]]/g, '').trim() : null, value: ORDER_WORDS[match[1].toLowerCase()] });
  }
  // A concentration said to enter the law to a power (12.6's AP question):
  // "[H _2 ] must enter the rate law to the first power."
  for (const match of text.matchAll(/\[\s*([A-Z][A-Za-z0-9 _]*?)\s*\]\s+(?:must\s+)?enters?\s+the rate law to the (zero|first|second|third) power\b/gi)) {
    out.push({ species: speciesKey(match[1]), printed: match[1].trim(), value: ORDER_WORDS[match[2].toLowerCase()] });
  }
  return out.filter((entry) => entry.species !== undefined && !(entry.species === null && Number.isNaN(entry.value)));
}

const ROMAN_STEPS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

/**
 * A stem of two or more questions answered one by one, each reply a
 * sentence opening "Yes." or "No." (12.6: "In general, can we predict …? Can
 * we predict … ?" → "No. In general, … Yes. If the reaction …"): `{
 * questions, replies }`, the replies `yes`/`no` in order — or null where the
 * counts differ or there are fewer than two.
 */
export function questionReplies(answer, stem) {
  const replies = [...String(answer ?? '').matchAll(/(?:^|(?<=[.!?])\s+)(Yes|No)\b\s*[.,;]/g)].map((match) => match[1].toLowerCase());
  const questions = String(stem ?? '').split(/(?<=\?)\s+/).filter((question) => /\?\s*$/.test(question));
  return replies.length >= 2 && replies.length === questions.length ? { questions, replies } : null;
}

/**
 * Which of a stem's questions a closing asks (12.6's two yes/no
 * questions): the one question some content word of which — a word no other
 * question has — the closing prints, while it prints no other question's
 * own word. -1 for none or more than one.
 */
export function askedQuestionOf(questions, closing) {
  const words = (text) => new Set(foldedPlain(text).split(' ').filter((word) => word && !FUNCTION_WORDS.has(word)));
  const asked = questions.map(words);
  const said = words(closing);
  const own = asked.map((set, index) => [...set].filter((word) => !asked.some((other, at) => at !== index && other.has(word))));
  const hits = own.map((list) => list.filter((word) => said.has(word)).length);
  const found = hits.flatMap((hit, index) => (hit > 0 ? [index] : []));
  return found.length === 1 ? found[0] : -1;
}

/** The species of a rate law's canonical reading ("k [?A]^1 [B]^2" → A, B), sorted. */
export function lawSpecies(canon) {
  return [...String(canon ?? '').matchAll(/\[([^\]]+)\]/g)].map((match) => speciesKey(match[1].replace(/^\?/, ''))).sort();
}

/**
 * The reactants of the ONE reaction a question prints ("…the elementary
 * termolecular reaction A + 2B ⟶ products?" → A, B), each without its
 * coefficient and state, sorted — or null where the question prints no
 * arrow, or more than one.
 */
export function reactionReactants(question) {
  const text = String(question ?? '').replace(/\$\\ce\{([^}]*)\}\$/g, (match, ce) => ce.replace(/->|<=>/g, '⟶'));
  const arrows = [...text.matchAll(/⟶|→|⇌|->/g)];
  if (arrows.length !== 1) return null;
  const run = /((?:\d*\s*[A-Z][A-Za-z0-9₀-₉⁺⁻]*(?:\s*\((?:g|l|s|aq)\))?\s*\+\s*)*\d*\s*[A-Z][A-Za-z0-9₀-₉⁺⁻]*(?:\s*\((?:g|l|s|aq)\))?)\s*$/.exec(text.slice(0, arrows[0].index));
  if (!run) return null;
  const species = run[1].split('+').map((term) => speciesKey(term.trim().replace(/^\d+\s*/, '').replace(/\s*\((?:g|l|s|aq)\)$/, '')));
  return species.every(Boolean) ? species.sort() : null;
}

/**
 * Of an answer that prints SEVERAL rate laws — one per reaction its stem
 * asks ("What is the rate law for the elementary termolecular reaction A + 2
 * B ⟶ products? For 3 A ⟶ products?" → "Rate = k [ A ][ B ]^{2} ; Rate = k
 * [ A ]^{3}", 12.6) — the law of the one reaction a question prints: the law
 * whose species are that reaction's reactants. Null where the answer prints
 * fewer than two laws; [] where the question prints no one reaction or no
 * law is its.
 */
export function lawsForReaction(answer, question) {
  const laws = sourceRateLaws(answer);
  if (new Set(laws.map((law) => law.canon)).size < 2) return null;
  const reactants = reactionReactants(question);
  if (!reactants) return [];
  return laws.filter((law) => lawSpecies(law.canon).join() === [...new Set(reactants)].join());
}

/** The species an order item's closing names ("Enter the order with respect to NO."), null for the overall order, undefined for none. */
function askedOrderSpecies(closing) {
  const text = String(closing ?? '').replace(/\*/g, '');
  if (!/\border\b/i.test(text)) return undefined;
  if (/\boverall\b/i.test(text)) return null;
  const named = /\b(?:with respect to|in)\s+(.+?)\s*\.?\s*$/i.exec(text);
  if (!named) return null;
  return speciesKey(named[1]) ?? `word:${named[1].toLowerCase()}`;
}

/** The rate constants an answer prints after "k =" (12.3, 12.4): each numeral. */
export function rateConstants(answer) {
  return [...String(answer ?? '').replace(/\*/g, '').matchAll(/(?<![A-Za-z])k\s*=\s*([−–-]?\d[\d.,]*(?:\s*[×x]\s*10\s*\^\{[^}]*\})?)/g)]
    .map((match) => printedNumerals(match[1])[0]).filter(Boolean);
}

/** A quantum-number textin against its unit (judgeKeyedUnit). */
function judgeQuantumSet(item, unit, key, exercise, differs) {
  if (!key) return differs;
  const lettered = letteredSets(unit.answer);
  if (new Set(lettered.map((entry) => entry.label)).size >= 2) {
    const asked = [...new Set([...askedClosing(item.question).matchAll(/\(([a-z])\)/g)].map((match) => match[1]))]
      .filter((label) => lettered.some((entry) => entry.label === label));
    if (asked.length !== 1) {
      return { ...differs, detail: `source ${unit.id} answers one set per label (${JSON.stringify(unit.answer.slice(0, 80))}); the item's closing sentence must name the one it keys ("Enter the set for the orbital of type (x) shown in the figure above.")` };
    }
    const held = lettered.find((entry) => entry.label === asked[0]);
    return held.canon === key ? { status: 'confirmed', exercise }
      : { ...differs, detail: `textin keys ${JSON.stringify(item.answer)} for (${asked[0]}), whose set source ${unit.id} prints as ${JSON.stringify(held.canon)} — the key is the source's set, not another possible one` };
  }
  const sets = String(unit.answer).split(/[,;]/).map((piece) => chemCanon(piece.replace(/^\s*[a-z]\.\s+/, ''), 'quantum-numbers')).filter(Boolean);
  return sets.includes(key) || chemCanon(unit.answer, 'quantum-numbers') === key ? { status: 'confirmed', exercise } : differs;
}

/**
 * One multiplechoice, fillin, or selfcheck of a keyed-only book
 * (tools/lib/keyed-units.mjs; docs/subjects/chemistry.md "Exercises")
 * against the UNIT it transcribes — an exercise, a lettered part of one, or
 * a Check Your Learning — and that unit's own segment of the printed answer.
 * Returns null when the question transcribes no unit (an author-written
 * filler: the ordinary judges read it), else
 *
 *   multiplechoice  'confirmed'      the answer segment names the keyed
 *                                    option and no other option of the item
 *                   'key-differs'    it names another option, or more than
 *                                    one (a two-category answer cannot be
 *                                    one multiple choice)
 *                   'prose-key'      it names none of the options
 *   fillin          'confirmed'      the segment prints the keyed number, and
 *                                    a declared `sig-figs:<n>` is a count the
 *                                    printed numeral shows
 *                   'key-differs'    the segment prints numbers, none of them
 *                                    the key
 *                   'figures-differ' the number is printed, to other figures
 *                                    than the item declares — or the key is
 *                                    the printed number to other figures
 *                                    (`sameToFewerFigures`: 1.81 × 10⁸ keyed
 *                                    1.8 × 10⁸, 110 keyed 113)
 *                   'symbolic'       the key is not one numeral
 *                   'unkeyed'        the segment prints no number at all
 *   selfcheck       judgeSelfcheck's verdict against the segment
 *   any             'unkeyed-unit'   the unit has NO printed answer — the
 *                                    book does not render it
 */
/** The verbs a yes-or-no judgment is read in where the answer states it with no yes or no (15.1's printed 17, 23, 31; 15.2's printed 84(c), "is consistent"): the stem each form shares. */
export const JUDGED_VERBS = Object.freeze(['precipitat', 'neglect', 'meet', 'consistent']);

/** A stem that asks a yes or no: "whether", a question opening with its verb, or one joined to another ("…, and is it consistent with …?", 15.2's printed 84(c)). */
export const ASKS_YES_NO = /\bwhether\b|(?:^|[.?!]\s+)(?:Does|Do|Will|Is|Are|Can)\b|(?:,|\band)\s+(?:is|are|does|do|will|can)\s+(?:it|they|this|that|the)\b/;

/**
 * The yes or no an answer states in a judged verb (`JUDGED_VERBS`) that a
 * question holds, with no "yes" or "no" of its own — `{ verb, verdict,
 * clause }`: "no" where not/no/cannot/never stands before the verb in each
 * clause of the answer that holds it, "yes" where none does. Null where the
 * question holds no such verb, the answer opens with a yes or a no, or its
 * clauses disagree ("If this value is larger than K _sp , precipitation will
 * occur. … so no precipitation will occur.", 15.3).
 */
export function judgedVerdict(question, answer, verbs = JUDGED_VERBS) {
  const verb = verbs.find((candidate) => new RegExp(`\\b${candidate}`, 'i').test(String(question ?? '')));
  if (!verb || /^\s*(?:yes|no)\s*[.,;:!]/i.test(String(answer ?? ''))) return null;
  // "nonX" is "not X" (16.3: "At +10.00 °C nonspontaneous").
  const clauses = String(answer ?? '').split(/[;.](?:\s|$)|,\s+(?=[“"]?[A-Za-z])/).filter((clause) => new RegExp(`\\b(?:non-?)?${verb}`, 'i').test(clause));
  const verdicts = [...new Set(clauses.map((clause) => (new RegExp(`\\b(?:not|no|cannot|never)\\b[^,;]*?\\b${verb}|\\bnon-?${verb}`, 'i').test(clause) ? 'no' : 'yes')))];
  return verdicts.length === 1 ? { verb, verdict: verdicts[0], clause: clauses[0] } : null;
}

/**
 * Judgments a yes-or-no multiple choice is read in by the keys gate alone
 * (`judgedVerdict` with these): "Is the melting spontaneous at 500 °C?" →
 * "melting is not spontaneous at either of them" (16.3's printed 27) is a
 * no. Not in `JUDGED_VERBS`, which the coverage gate reads to REQUIRE a
 * yes/no item: the chapter's ruled form for spontaneity is the pair
 * spontaneous / nonspontaneous.
 */
export const JUDGED_STATES = Object.freeze(['spontaneous']);

/**
 * The clause of an answer said at the one temperature a closing names —
 * "At −10.00 °C spontaneous, +0.7 J/K; at +10.00 °C nonspontaneous, −0.9
 * J/K." under "Enter ΔS_univ for the freezing at −10.00 °C in J/K." is
 * "spontaneous, +0.7 J/K" (16.3's Example 16.4 Check Your
 * Learning, one fill-in and one choice per temperature), read without its
 * "At −10.00 °C" — a temperature is no value the item keys. Each clause runs
 * from its "at <T> °C" (or K) to the next; the sign is read, so −10.00 °C
 * and +10.00 °C are two temperatures. Null unless the answer says two or
 * more temperatures so and the closing names exactly one of them.
 */
/**
 * The sentence of an answer said of the one state function a closing names —
 * "Δ G is negative as the process is spontaneous. Δ H is positive as … Δ S
 * must be positive as …" under "Is $\\Delta H$ positive or negative?" is
 * the sentence that opens "Δ H" (16.4's printed 64, one choice per quantity).
 * Null unless two or more sentences each open with a different ΔG, ΔH, or
 * ΔS and the closing names exactly one of them.
 */
const QUANTITY_OPENING = /^\s*Δ\s*([GHS])\b/;
const QUANTITY_NAMED = /(?:Δ|\\Delta)\s*\{?\s*([GHS])\b/g;
export function quantityClause(answer, closing) {
  const sentences = String(answer ?? '').split(/(?<=[.!?])\s+/);
  const opened = sentences.map((sentence) => QUANTITY_OPENING.exec(sentence)?.[1] ?? null);
  const symbols = opened.filter(Boolean);
  if (symbols.length < 2 || new Set(symbols).size !== symbols.length) return null;
  const named = [...new Set([...String(closing ?? '').matchAll(QUANTITY_NAMED)].map((match) => match[1]))];
  if (named.length !== 1 || !symbols.includes(named[0])) return null;
  return sentences[opened.indexOf(named[0])].trim();
}

const AT_TEMPERATURE = /\bat\s+([+−–-]?)\s*(\d+(?:\.\d+)?)\s*(°\s*C|K)\b/gi;
const temperatureOf = (match) => `${/[−–-]/.test(match[1]) ? '-' : ''}${Number(match[2])} ${match[3].replace(/\s/g, '')}`;
export function temperatureClause(answer, closing) {
  const text = String(answer ?? '');
  const marks = [...text.matchAll(AT_TEMPERATURE)];
  const temperatures = marks.map(temperatureOf);
  if (new Set(temperatures).size < 2) return null;
  const named = [...new Set([...String(closing ?? '').matchAll(AT_TEMPERATURE)].map(temperatureOf))];
  if (named.length !== 1 || temperatures.filter((temperature) => temperature === named[0]).length !== 1) return null;
  const at = temperatures.indexOf(named[0]);
  return text.slice(marks[at].index + marks[at][0].length, marks[at + 1]?.index ?? text.length).replace(/^[\s,]+|[\s;,.]+$/g, '');
}

/**
 * The segment of an answer said of the one reaction a closing names — 17.3's
 * Example 2 Check Your Learning asks of "the oxidation of bromide ion by
 * molecular iodine" and then "Repeat for the oxidation of iodide ion by
 * molecular bromine", and answers "I₂ + 2Br⁻ ⟶ … E° = –0.5518 V
 * (nonspontaneous) Br₂ + 2I⁻ ⟶ … E° = +0.5518 V (spontaneous)": one
 * potential fill-in and one verdict choice per reaction, each closing naming
 * its reaction ("Enter the standard cell potential of the oxidation of
 * bromide ion by molecular iodine in volts."). Each segment runs to its
 * verdict word; the stem's reactions are matched to them in order, and the
 * segment must hold the oxidant the phrase names on its left side. Null
 * unless the stem names two or more reactions so, the answer has as many
 * segments, and the closing names exactly one of them.
 */
const REACTION_NAMED = /\bthe (oxidation|reduction) of ((?:[a-z]+ )?[a-z]+(?: ions?)?) by ((?:molecular |aqueous )?[a-z]+)\b/gi;
const reactionsNamed = (text) => [...String(text ?? '').matchAll(REACTION_NAMED)]
  .map((match) => ({ key: `${match[1]}|${match[2]}|${match[3]}`.toLowerCase().replace(/\s+/g, ' '), by: match[3].toLowerCase().split(' ').pop() }));
export function reactionClause(answer, stem, closing) {
  const named = [...new Map(reactionsNamed(stem).map((entry) => [entry.key, entry])).values()];
  if (named.length < 2) return null;
  const segments = String(answer ?? '').split(/(?<=\((?:non-?)?spontaneous\))\s*;?\s*/).map((segment) => segment.trim()).filter(Boolean);
  if (segments.length !== named.length) return null;
  const asked = [...new Set(reactionsNamed(closing).map((entry) => entry.key))].filter((key) => named.some((entry) => entry.key === key));
  if (asked.length !== 1) return null;
  const at = named.findIndex((entry) => entry.key === asked[0]);
  const symbol = ELEMENT_BY_NAME.get(named[at].by);
  const left = segments[at].split('⟶')[0];
  if (symbol && !new RegExp(`(?<![A-Za-z])${symbol}(?![a-z])`).test(left)) return null;
  return segments[at];
}

/**
 * The clause of an answer said of the one complex ion a closing names — 19.1's
 * printed 15 asks "whether the complex ions, [Co(H₂O)₆]²⁺ and/or
 * [Co(NH₃)₆]²⁺, can be oxidized …" and answers "E ° = −0.6 V, E ° is negative
 * so this reduction is not spontaneous. E ° = +1.1 V": one potential fill-in
 * and one verdict choice per complex, each closing naming its complex. The
 * answer is cut before each "E ° =" that opens a value; the complexes of the
 * stem's last sentence are matched to the pieces in order. Null unless the
 * counts agree and the closing names exactly one of them.
 */
/**
 * The segment of a lettered answer under an UNLETTERED stem, the letters
 * being a figure's — "Indicate whether the marked carbon atoms in the three
 * molecules here are oxidized or reduced …" answered "(a) reduced (…); (b)
 * oxidized (…); (c) oxidized (…)" (20.3's Example 1 Check Your Learning, the
 * letters printed in the image; one choice per molecule, each naming its
 * molecule by the figure's letter, "molecule (b) of the figure … above").
 * Null for a unit that is itself a part, an answer that does not read as
 * lettered parts, or a question that names no one of its letters.
 */
export function figureLetterClause(unit, question) {
  if (unit.label) return null;
  const read = sequentialParts(unit.answer, { answer: true });
  if (!read || read.parts.length < 2) return null;
  const named = read.parts.filter((part) => new RegExp(`\\(${part.label}\\)`).test(String(question ?? '')));
  return named.length === 1 && named[0].text.trim() ? named[0].text.trim().replace(/[;,.]\s*$/, '') : null;
}

const COMPLEX_ION = /\[[^\]]+\]\d*[+-]?/g;
export function complexClause(answer, stem, closing) {
  const last = String(stem ?? '').split(/(?<=[.?!])\s+(?=[A-Z])/).pop();
  const complexes = [...new Set(formulaChars(last).match(COMPLEX_ION) || [])];
  if (complexes.length < 2) return null;
  const pieces = String(answer ?? '').split(/(?=\bE\s*°\s*=)/).map((piece) => piece.trim()).filter((piece) => /^E\s*°\s*=/.test(piece));
  if (pieces.length !== complexes.length) return null;
  const named = [...new Set(formulaChars(closing).match(COMPLEX_ION) || [])].filter((complex) => complexes.includes(complex));
  if (named.length !== 1) return null;
  return pieces[complexes.indexOf(named[0])];
}

/** The yes or no a potential's sign states where its clause has no verdict word: "E ° = +1.1 V" is spontaneous, a negative E° is not. */
export function potentialVerdict(clause) {
  const match = /^E\s*°\s*=\s*([+−–-]?)\s*\d/.exec(String(clause ?? '').trim());
  return match ? { verb: 'spontaneous', verdict: /[−–-]/.test(match[1]) ? 'no' : 'yes', clause: String(clause) } : null;
}

/** A mass a data-difference reading needs to enter the item (`judgeKeyedUnit`'s `massEnters`). */
const MASS_ENTERS = /\d\s*(?:mg|kg|g)\b(?!\s*\/\s*(?:L|mL)\b)|\d\s*g\s*\/\s*100\s*mL|\bgrams?\b|\bmilligrams?\b|\bkilograms?\b|\bmolar mass\b|\bg\/mol\b|\bmass(?:es)?\b|\bppm\b|\bparts per million\b|\bpercent by mass\b|\bamu\b|\bdensity\b|\bg\/(?:cm|mL|L)\b/i;

/**
 * A stem that prints every mass its key uses, so that no atomic mass of this
 * book's periodic table enters the item (Chemistry chapter 21, December 11,
 * 2026: 21.1's Check Your Learning on ¹⁹₉F, "(atomic mass, 18.9984 amu)",
 * keyed 7.808 where the source prints 7.810). Read: the stem names a nuclide
 * — a mass number on a symbol (`\ce{^{19}_{9}F}`, ¹⁹₉F) or "fluorine-19" —
 * and prints a mass in amu, and it names no mass of a compound (grams, moles,
 * a molar mass, a density). A nuclide's mass is no entry of the periodic
 * table, which prints average atomic weights; the masses of the proton,
 * neutron, and electron are the page's constants. A key a unit or two from
 * the source's print on such an item is a CORRECTION, never a register row
 * (playbook "A row is not an attribution, and a correction is something
 * else": "A difference no atomic mass causes … is a correction, never a row").
 */
const NUCLIDE_NAMED = /\\ce\{\s*\^\{?\d+\}?|[⁰¹²³⁴-⁹]+[₀-₉]*[A-Z]|\^\{?\d+\}?\s*_\s*\{?\d+\}?\s*[A-Z]|\b[A-Z][a-z]?-\d{1,3}\b|\b[a-z]{3,}-\d{1,3}\b/;
const NUCLIDE_MASS_PRINTED = /\d\s*amu\b/;
const COMPOUND_MASS = /\d\s*(?:mg|kg|g)\b|\bgrams?\b|\bmilligrams?\b|\bkilograms?\b|\bmolar mass\b|\bg\/mol\b|\bmoles?\b|\bmol\b|\bdensity\b|\bppm\b|\bpercent by mass\b/i;
export function stemPrintsEveryMass(question) {
  const text = String(question ?? '');
  return NUCLIDE_NAMED.test(text) && NUCLIDE_MASS_PRINTED.test(text) && !COMPOUND_MASS.test(text);
}

/** A reagent after the ions it separates ("… and … : Add SO 4^{2−} .", 15.1's printed 45): the added species. */
export const REAGENT_ADDED = /:\s*Add\s+(.+?)(?:\s+until\b.*)?\s*\.?\s*$/;

/**
 * A stem without the parenthesis a page adds to send the learner to an
 * appendix (page-skeleton rule 9): "(Standard entropies are in [Appendix
 * G](…).)", "(Planck's constant … are in [Appendix D](…), the electron volt
 * is in [Appendix C](…).)" — one parenthesis, of plain words and links, that
 * says a thing "is in" or "are in" a linked appendix. A source's own words
 * around its own link ("Using the data in [Appendix G](…)") are kept.
 * …and the same parenthesis sending the learner to a datum another
 * section prints, "is given in" as well as "is in" (21.3's printed 35:
 * "(The standard molar volume of a gas at STP is given in [Section 9.2
 * Relating Pressure, Volume, Amount, and Temperature: The Ideal Gas
 * Law](…).)"): its fourteen words beside a stem whose nuclides the page
 * sets as `\ce{^{226}_{88}Ra}` (one word, the source's "226 88 Ra" three)
 * took the item under the whole-stem floor, and its key went unjudged.
 */
const APPENDIX_PARENTHESIS = /\s*\((?:[^()[\]]|\[[^\]]*\]\([^)]*\))*\)/g;
export const withoutAppendixParenthesis = (question) => String(question ?? '')
  .replace(APPENDIX_PARENTHESIS, (match) => (/\b(?:is|are)(?: given)? in \[(?:Appendix [A-Z]|Section \d+\.\d+\b[^\]]*)\]\(/.test(match) ? '' : match));

/* ---- cell schematics ------------------------------------------------------ */

const SCHEMATIC_SUBSCRIPTS = '₀₁₂₃₄₅₆₇₈₉';

/**
 * A text with every writing of a cell schematic's bars made one: math read
 * as it prints (`\ce{…}` unwrapped, `\parallel` and `||` the double bar,
 * `\mid` and `|` the single), ∥ and ‖ read as ║, ∣ and | as │; then folded
 * so the source's "Mg^{2+} ( a q )" and the page's "Mg²⁺(*aq*)" and
 * `Mg^2+(aq)` are one string — no spaces, markup, or carets, sub- and
 * superscript digits and signs as plain characters.
 */
export function foldedSchematicText(text) {
  return String(text ?? '')
    .replace(/\$+([^$]*)\$+/g, (match, tex) => ` ${tex
      .replace(/\\ce\{((?:[^{}]|\{[^{}]*\})*)\}/g, ' $1 ')
      .replace(/\\parallel|\\Vert|\|\|/g, ' ║ ')
      .replace(/\\mid|\\vert|\|/g, ' │ ')} `)
    .replace(/[∥‖]/g, '║').replace(/[∣|]/g, '│')
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (digit) => String(SUPERSCRIPT_DIGITS[digit]))
    .replace(/[₀₁₂₃₄₅₆₇₈₉]/g, (digit) => String(SCHEMATIC_SUBSCRIPTS.indexOf(digit)))
    .replace(/⁺/g, '+').replace(/[⁻−–—]/g, '-')
    .replace(/\\text\b|[\s*_^{}\\]/g, '');
}

/**
 * The cell schematics a source answer prints, each folded
 * (`foldedSchematicText`): every sentence or clause — split at ".", ";", or
 * ":" — that holds a │ or ║, its closing punctuation dropped.
 */
export function cellSchematics(text) {
  return String(text ?? '').split(/[;:]|\.(?=\s|$)/)
    .filter((clause) => /[│║]/.test(clause))
    .map((clause) => foldedSchematicText(clause).replace(/[.,;]+$/, ''))
    .filter(Boolean);
}

/**
 * Whether a folded model answer carries `schematic` whole: present, and not
 * the inside of a longer schematic (no bar or comma directly before or after
 * it, so "…│Ni(s)│Pt(s)" does not carry "…│Ni(s)").
 */
export function schematicCarried(carried, schematic) {
  for (let at = carried.indexOf(schematic); at !== -1; at = carried.indexOf(schematic, at + 1)) {
    const before = carried[at - 1] ?? '';
    const after = carried[at + schematic.length] ?? '';
    if (!/[│║,]/.test(before) && !/[│║,]/.test(after)) return true;
  }
  return false;
}

/** Units of mass a fill-in's closing may name ("Enter the mass in kilograms."), by their writings. */
const MASS_UNITS = [['kg', /^(?:kg|kilograms?)\b/i], ['mg', /^(?:mg|milligrams?)\b/i], ['g', /^(?:g|grams?)\b/], ['lb', /^(?:lbs?|pounds?)\b/i], ['oz', /^(?:oz|ounces?)\b/i], ['t', /^(?:metric tons?|tonnes?)\b/i]];
const MASS_UNIT_NAMES = { kg: 'kilograms', mg: 'milligrams', g: 'grams', lb: 'pounds', oz: 'ounces', t: 'metric tons' };
const massUnitOf = (text) => MASS_UNITS.find(([, pattern]) => pattern.test(String(text ?? '').trim()))?.[0] ?? null;
/** The unit of mass an added "Enter … in <unit>." closing names, or null. */
export function massUnitClosing(question) {
  const closing = String(question ?? '').trim().split(/(?<=[.?!][)”’"]?)\s+/).pop();
  const named = /^Enter\b.*\bin\s+(\S.*?)\.?$/.exec(closing);
  return named ? massUnitOf(named[1]) : null;
}
/** Each number of an answer with a unit of mass printed directly after it: [{ numeral, unit }]. */
export function massPrints(answer) {
  return printedNumerals(String(answer ?? '')).map((numeral) => {
    const text = String(answer);
    const at = text.indexOf(numeral.printed);
    return { numeral, unit: at === -1 ? null : massUnitOf(text.slice(at + numeral.printed.length)) };
  }).filter((entry) => entry.unit);
}

/** `IMAGE_LABELS` (tools/lib/image-labels.mjs): the labels an answer image prints that its alt does not quote. */
export { IMAGE_LABELS };

/** The kind of label a closing sentence asks: an electron-pair geometry first (it says "geometry" too), then a hybridization, then a molecular one. */
function askedLabelKind(closing) {
  if (/\belectron[\s-](?:domain|pair|group|region)s?\s+geometry\b/i.test(closing)) return 'electron domain geometry';
  if (HYBRID_ASK.test(closing)) return 'hybridization';
  if (/\b(?:molecular\s+(?:geometry|structure|shape)|shape)\b/i.test(closing)) return 'molecular geometry';
  return null;
}

/**
 * A text-in on a unit whose answer is only an image (`IMAGE_LABELS`): the
 * species its closing names (the longest name it prints whole) and the kind
 * it asks; confirmed when the key and every accept member is one of that
 * label's names, folded as a word key is (`foldedForms`), or the same
 * hybridization (`hybridLabel`). Null where the unit has no entry.
 */
export function judgeImageLabel(item, unit, exercise, differs) {
  const entry = IMAGE_LABELS[unit.id];
  if (!entry || item.form || String(unit.answer ?? '').trim()) return null;
  if (!(unit.answerMedia || []).some((file) => String(file).includes(entry.image))) return null;
  const closing = askedClosing(item.question);
  const kind = askedLabelKind(closing);
  const padded = ` ${foldedPlain(closing)} `;
  const species = entry.species.filter((candidate) => padded.includes(` ${foldedPlain(candidate.name)} `))
    .sort((a, b) => b.name.length - a.name.length)[0];
  if (!kind || !species) {
    return { ...differs, detail: `textin on ${unit.id}, whose answer is an image read in IMAGE_LABELS, but its closing ${JSON.stringify(closing)} names ${species ? 'no kind of label' : 'none of its species'} (${entry.species.map((candidate) => candidate.name).join(', ')})` };
  }
  const names = species.labels[kind] || [];
  const same = (member) => {
    if (kind === 'hybridization') return Boolean(hybridLabel(member)) && names.some((name) => hybridLabel(name) === hybridLabel(member));
    const folded = foldedPlain(member);
    return names.some((name) => [folded, ...foldedForms(folded)].includes(foldedPlain(name)));
  };
  const members = [item.answer, ...String(item.accept || '').split('|')].map((member) => member.trim()).filter(Boolean);
  // An accept member of a geometry label is right, too, where the lint's
  // table (`SHAPES`, tools/lib/shape-names.mjs) names it for the same shape
  // as the key — `angular` beside a printed `bent` — once the key itself is
  // a printed name; another shape's name stays refused.
  const keyPrinted = same(members[0] ?? '');
  const stray = members.filter((member, index) => !same(member)
    && !(index > 0 && keyPrinted && kind !== 'hybridization' && sameShape(members[0], member)));
  if (!stray.length) return { status: 'confirmed', exercise, labelled: { member: item.answer, label: names.join(' or '), species: species.name, kind, record: 'IMAGE_LABELS' } };
  return { ...differs, detail: `textin keys ${JSON.stringify(item.answer)}${item.accept ? ` (accept ${JSON.stringify(item.accept)})` : ''} for the ${kind} of ${species.name}, which source ${unit.id}'s answer image labels ${names.map((name) => `“${name}”`).join(' or ')} (IMAGE_LABELS)` };
}

/* ---- Physics: a measured answer ------------------------------------------ */

/** `\langle a,b\rangle` or `(a,b)` as `{ kind: 'vector' | 'point', members }`, or null for any other key. */
export function keyMembers(answer) {
  const text = String(answer ?? '').replace(/\\left|\\right/g, '').trim();
  const match = /^(?:\\langle(?![a-z])\s*(.+?)\s*\\rangle|\(\s*(.+)\s*\))$/.exec(text);
  if (!match) return null;
  const members = [''];
  let depth = 0;
  for (const char of (match[1] ?? match[2]).replace(/\{,\}/g, '')) {
    if ('([{'.includes(char)) depth += 1;
    if (')]}'.includes(char)) depth -= 1;
    if (depth < 0) return null;
    if (char === ',' && depth === 0) members.push('');
    else members[members.length - 1] += char;
  }
  return members.length >= 2 ? { kind: match[1] === undefined ? 'point' : 'vector', members: members.map((member) => member.trim()) } : null;
}

/** A logarithm key's declared `decimal-places:<n>`, or null. */
const declaredPlaces = (form) => Number(/(?:^|\s)decimal-places:(\d)(?:\s|$)/.exec(String(form || ''))?.[1]) || null;

/** The figures a form declares (`sig-figs:3`), or null. */
export const declaredFigures = (form) => Number(/(?:^|\s)sig-figs:(\d)(?:\s|$)/.exec(String(form || ''))?.[1]) || null;

/**
 * Whether two expressions are one by the page's own grader: `equal`,
 * `differs`, or `unread` where the grader cannot read the source's — it does
 * not grade that expression correct against itself.
 */
function gradedAlike(source, key, options) {
  const verdict = (response, answer) => { try { return checkAnswer(response, answer, options); } catch { return 'invalid'; } };
  if (verdict(source, key) === 'correct') return 'equal';
  return verdict(source, source) === 'correct' && verdict(key, key) === 'correct' ? 'differs' : 'unread';
}

/** An expression's TeX without the unit printed after it, where that is the unit its closing asks (`closingMeasure`). */
function withoutUnit(tex, asked) {
  const match = asked ? /^(.*\S)\s+((?:\\text\s*\{[^{}]*\}|[A-Za-zµ]+(?:\s*\/\s*[A-Za-z]+)?)(?:\s*\^\s*(?:\{[^{}]*\}|\d))?)$/.exec(String(tex).trim()) : null;
  const unit = match ? leadingUnit(match[2]) : null;
  return unit && !String(unit.rest ?? '').trim() && unit.unit === asked ? match[1] : tex;
}

/** The closing of the `dimension` row: "Enter the dimension of $v$ as a product of powers of L, M, and T." */
const DIMENSION_ASK = /\bdimensions? of\b.*\bproduct of powers of L, M, and T\b/i;
/** The members of a text-in's `|` list (a fill-in's `;;` list is `acceptedKeys`). */
const listMembersOf = (list) => String(list ?? '').split('|').map((member) => member.trim()).filter(Boolean);

/** A dimension key (1.4's printed 53 and 55), and every `accept` beside it, held to the dimension the source prints (keyed-units.mjs `dimensionOf`). */
function judgeDimension(item, unit, exercise) {
  const answers = `source ${unit.id} answers ${JSON.stringify(unit.answer.slice(0, 140))}`;
  const printed = answerDimensions(unit.measured);
  if (printed.length !== 1) return { status: 'symbolic', exercise, uncompared: true, detail: `fillin keys ${JSON.stringify(item.answer)}, not compared with the source: it prints ${printed.length ? 'more than one dimension' : 'no dimension'} the gate can read (${answers})` };
  const wrong = [item.answer, ...acceptedKeys(item.accept)].find((member) => dimensionOf(member) !== printed[0]);
  return wrong === undefined ? { status: 'confirmed', exercise }
    : { status: 'key-differs', exercise, detail: `fillin ${wrong === item.answer ? 'keys' : 'accepts'} the dimension ${JSON.stringify(wrong)}, and ${answers}` };
}

/** The closing of the `prefixed-quantity` row's first item. */
const PREFIX_ASK = /\bthe name of the prefix\b/i;
/**
 * A text-in keyed with the name of a metric prefix (1.2: `kilo`, where the
 * source prints "957 ks"), held to the prefixes of the units the source
 * prints: the key is one of them, every `accept` another, and none is left
 * out ("4.5 cs or 45 ms" is `centi` accepting `milli`). Case tells Mm from
 * mm. Null for any other item.
 */
function judgePrefixName(item, unit, exercise) {
  if (unit.measured === undefined || !PREFIX_ASK.test(askedClosing(item.question))) return null;
  const units = measuredQuantities(unit.measured).filter((entry) => entry.kind === 'number' && entry.unit).map((entry) => entry.unit);
  const printed = [...new Set(units.map((name) => prefixOf(name) ?? 'none'))];
  const named = [item.answer, ...listMembersOf(item.accept)].map((member) => member.trim().toLowerCase());
  if (printed.length && named.every((name) => printed.includes(name)) && printed.every((name) => named.includes(name))) return { status: 'confirmed', exercise };
  return { status: 'key-differs', exercise, detail: `textin keys ${named.map((name) => JSON.stringify(name)).join(' and accepts ')}, and source ${unit.id} answers ${JSON.stringify(unit.answer.slice(0, 140))}, whose prefix is ${printed.join(' or ') || 'one the gate cannot read'}` };
}

/**
 * The one of several values of one symbol that belongs to the time a closing
 * names: "Determine the object's velocities at $t$ = 1.0 s and $t$ = 6.0 s."
 * is answered "v = −7.0 cm/s, v = −1.0 cm/s", the nth time taking the nth
 * value (Chapter 3's review, December 24, 2026). The times are those of the
 * sentence before the closing; the values, those under one symbol, a starting
 * value (v₀) and the working's steps aside. Otherwise the list as it came.
 */
function byMoment(list, question, closing) {
  const [moment, ...more] = timesNamed(closing);
  if (moment === undefined || more.length || list.length < 2) return list;
  const before = String(question).slice(0, String(question).lastIndexOf(closing));
  const times = timesNamed(before.split(/(?<=[.?!])\s+(?=[A-Z])/).filter((sentence) => sentence.trim()).at(-1));
  const results = list.filter((entry) => !entry.step && entry.label && !/_\{?0/.test(entry.label));
  if (times.length < 2 || !times.includes(moment) || results.length !== times.length || new Set(results.map((entry) => entry.label)).size !== 1) return list;
  return [results[times.indexOf(moment)]];
}

/** The letter this book heads the equation of a quantity with, where a closing names the quantity and no symbol. */
const QUANTITY_LETTERS = { acceleration: 'a', tension: 'T' };

/** What a closing asks that has a size and no sign: "Enter the height in meters." (A position, a displacement, and a velocity have one.) */
const UNSIGNED_ASK = /\bEnter the (?:(?!and\b)[a-z]+ ){0,3}?(?:height|distance|depth|length|speed|magnitude|duration|time)\b/i;

/**
 * A Physics answer that is an expression with the choice of axis after it, "10x
 * with x-axis pointed away from the wall and origin at the wall" (8.4's printed
 * 45), without those words: they made it no expression, and `10x` and `-10x`
 * were both "not compared".
 */
const expressionBeforeWith = (measured) => String(measured ?? '').replace(/^(\s*[$\d][^;:=]*?)\s+with\s+(?:the\s+)?\$?[a-z]\$?\s*-\s*axis\b[^;]*$/i, (match, own) => (own.includes('$') ? own : `$${own.trim()}$`));

/**
 * The expressions an answer prints with a "±" before them — "x(t) = ±√(2E/k)
 * sin(…) and v₀ = ±√(2E/m)" (8.4's Check Your Understanding 8.11) — on the plus
 * branch, where the item's stem says which way the particle moves: "Take the
 * particle to move in the positive direction at $t = 0$." Without that sentence
 * the source answers with two, and one of them is no key.
 */
const onPositiveBranch = (quantities, question) => (/\bTake the [a-z]+ to (?:be moving|move|start) in the positive (?:\$?[a-z]\$?-)?direction\b/.test(String(question))
  ? quantities.map((entry) => (/^\s*\\pm(?![a-z])/.test(entry.tex ?? '') ? { ...entry, tex: entry.tex.replace(/^\s*\\pm\s*/, '') } : entry)) : quantities);

/**
 * Whether a key varies as the power of one letter the source prints after a
 * "∼" ("∼ x^{6}"): with the letter doubled, the key is 2⁶ times itself. Null
 * where the source prints no such answer, or the grader cannot read the key.
 */
function variesAs(tex, answer, options) {
  const said = /^\s*(?:[∼~∝]|\\sim\b|\\propto\b)\s*([A-Za-z])\s*\^\s*(?:\{\s*([-−]?\d+)\s*\}|(\d))\s*$/.exec(String(tex));
  if (!said) return null;
  // (Letter by letter, "4ax^{6}" too; a command's name, `\exp`, holds no letter.)
  const doubled = String(answer).replace(/\\[A-Za-z]+|[A-Za-z]/g, (token) => (token === said[1] ? `\\left(2${token}\\right)` : token));
  if (doubled === String(answer)) return false;
  const verdict = gradedAlike(`2^{${(said[2] ?? said[3]).replace('−', '-')}}\\cdot\\left(${answer}\\right)`, doubled, options);
  return verdict === 'unread' ? null : verdict === 'equal';
}

/**
 * A fill-in on a Physics unit (`unit.measured`; Physics 1 gate rulings,
 * December 23, 2026), held to the quantity its closing sentence asks
 * (keyed-units.mjs `measuredQuantities`, `askedMeasures`):
 *
 *   - a vector or a point of numbers, member by member — order, sign, and
 *     value to the figures the key declares. Before this a key that was not
 *     one numeral was counted "symbolic" and never compared, and
 *     `9.66i+5.00j` passed as `8.66i+5.00j` does;
 *   - one number, by the unit, the symbol, the component, or the direction
 *     the closing names: 65 under "Enter the distance, in kilometers." is
 *     refused where the source answers "14.3 km, 65°";
 *   - an expression in letters, through the grader itself.
 *
 * What could not be compared comes back `uncompared: true` with a `detail`
 * that says why, and what was confirmed against one of several numbers the
 * closing does not tell apart carries `several`: the gate prints both by
 * name on every run.
 */
export function judgeMeasuredFillin(item, whole, exercise, file = '') {
  if (DIMENSION_ASK.test(askedClosing(item.question))) return judgeDimension(item, whole, exercise);
  const closing = askedClosing(item.question);
  // One value to each of several things ("ball 1: …, ball 2: …"): the closing's thing has its own (`replyOfThing`).
  const reply = replyOfThing(whole.measured, closing);
  const unit = reply ? { ...whole, measured: reply } : whole;
  const answers = `source ${unit.id} answers ${JSON.stringify(unit.answer.slice(0, 140))}`;
  const keys = `fillin keys ${JSON.stringify(item.answer)}`;
  // (`prints`: the source's own numbers for what the closing asks, a vector's as its components, for `correctedAcceptFault`.)
  const differs = (detail, prints = null) => ({ status: 'key-differs', exercise, detail, ...(prints ? { prints } : {}) });
  // A ratio the source states of two things, in letters or in words, is the
  // one number a closing that asks that ratio is held to (`ratioStated`).
  const ratio = keyNumeral(item.answer) ? ratioStated(unit.measured, closing, unit.stem) : null;
  if (ratio?.reversed) return differs(`${keys} for a ratio the source states the other way round: ${answers} — name the two things in the order the source compares them`);
  // ("2:5" is exact: the key is its value at the key's own figures.)
  if (ratio?.numeral.exact) {
    const held = declaredFigures(item.form);
    const key = keyNumeral(item.answer);
    return sameNumeral(ratio.numeral, key) || (held !== null && sameNumeral(roundedTo(ratio.numeral, held), key)) ? { status: 'confirmed', exercise } : differs(`${keys}, and ${answers}`);
  }
  const lone = (numeral) => ({ kind: 'number', numeral, unit: null, direction: null, label: null, step: false, aside: false, clean: true });
  // …as is the multiple it states of the thing the closing names, …
  const multiple = keyNumeral(item.answer) ? multipleStated(unit.answer, closing) : null;
  // …the far end of the range it states, …
  const end = keyNumeral(item.answer) ? rangeEndAsked(unit.measured, closing) : null;
  // …and, of the two values a difference is of, the one at the place the closing names.
  const difference = keyNumeral(item.answer) ? differenceStated(unit.measured, unit.stem) : null;
  const listedPlaces = difference ? placesNamed(String(item.question).slice(0, String(item.question).lastIndexOf(closing)).split(/(?<=\?)\s/)[0]) : [];
  const [atPlace, ...morePlaces] = difference ? placesNamed(closing) : [];
  const sideAt = !morePlaces.length ? listedPlaces.slice(0, 2).indexOf(atPlace) : -1;
  const ofDifference = difference && (sideAt === -1 ? difference.values : [difference.values[sideAt]]);
  const quantities = ratio ? [lone(ratio.numeral)] : multiple ? [lone(multiple)] : end ? [end] : ofDifference || onPositiveBranch(measuredQuantities(expressionBeforeWith(unit.measured)), item.question);
  const uncompared = (why) => ({ status: 'symbolic', exercise, uncompared: true, detail: `${keys}, not compared with the source: ${why} (${answers})` });
  const figures = declaredFigures(item.form);
  // A key at other figures than the source's print is this book's own rule,
  // said once in the footer (`figureDifferences: 'footer'`, tools/lib/
  // books.mjs), or a correction that needs its deviation.
  const footer = bookProfileOf(file)?.figureDifferences === 'footer';
  const otherFigures = (printed) => ({ status: 'figures', exercise, detail: `${keys}, the source's ${printed} at the figures its data support (${answers})` });
  const tooMany = (numeral) => figures !== null && figures > numeral.sigMax;
  const asked = closingMeasure(item.question);
  /** The one of several named quantities the closing, or else the whole question, names; null when it is not one. */
  const byName = (list) => {
    const labels = new Set(list.map((entry) => entry.label));
    if (list.length <= 1 || labels.size === 1) return list;
    for (const text of [closing, item.question]) {
      const named = list.filter((entry) => namesSymbol(text, entry.label));
      if (named.length && new Set(named.map((entry) => entry.label)).size === 1) return named;
    }
    return null;
  };

  /** The whole of numbered parts ("Δr⃗₁ = …, Δr⃗₂ = …, Δr⃗ = …", 4.1's printed 25), where the closing names none of them. */
  const bareName = (list) => {
    const bare = list.filter((entry) => entry.label && list.every((other) => other === entry || (String(other.label ?? '').startsWith(`${entry.label}_`) && /^\d+$/.test(other.label.slice(entry.label.length + 1)))));
    return bare.length === 1 && !list.some((entry) => namesSymbol(closing, entry.label)) ? bare : null;
  };

  const listed = keyMembers(item.answer);
  const members = listed?.members.map((member) => keyNumeral(member));
  if (listed && members.every(Boolean)) {
    // ("v⃗(0) = 0, v⃗(1.0) = 8.0 î + 6.0 k̂": the zero beside a vector of one
    // name is the zero vector, 4.1's printed 23(a).)
    const functions = new Set(quantities.filter((entry) => entry.kind === 'vector' && /\(/.test(entry.label ?? '')).map((entry) => entry.label.split('(')[0]));
    const zeroes = (entry) => (listed.kind === 'vector' && entry.kind === 'number' && !entry.unit && entry.numeral.mantissa === 0n && /\(/.test(entry.label ?? '') && functions.has(entry.label.split('(')[0])
      ? { ...entry, kind: 'vector', components: new Map(), basis: [] } : entry);
    const all = quantities.map(zeroes).filter((entry) => (listed.kind === 'vector'
      ? entry.kind === 'vector' && entry.basis.every((name) => ['i', 'j', 'k'].includes(name))
      : entry.kind === 'point' && entry.members.every((member) => member.numeral)));
    const final = all.some((entry) => !entry.step) ? all.filter((entry) => !entry.step) : all;
    if (!final.length) {
      // A vector the source answers with a bare "0" ("B̂ × B", 2.4's printed
      // 67(h)) is the zero vector, and no other.
      if (listed.kind === 'vector' && quantities.length === 1 && quantities[0].kind === 'number' && !quantities[0].unit && quantities[0].numeral.mantissa === 0n) {
        return members.every((member) => member.mantissa === 0n) ? { status: 'confirmed', exercise } : differs(`${keys}, and ${answers}: the zero vector`);
      }
      if (!quantities.some((entry) => entry.kind === 'expression')) return uncompared(`it prints no ${listed.kind === 'vector' ? 'vector in unit vectors' : 'point'} the gate can read`);
    } else {
      // Vectors the source names and the stem does not ("What are the car's
      // position vectors at these two times?", answered x⃗₁, x⃗₂: 3.1's printed
      // 25(a)): the closing names one of the stem's times, and the nth time
      // takes the nth vector.
      const times = listed.kind === 'vector' ? timesNamed(item.question.slice(0, item.question.lastIndexOf(closing))) : [];
      const moment = timesNamed(closing);
      const byTime = final.length > 1 && times.length === final.length && moment.length === 1 && times.includes(moment[0]) && !final.some((entry) => namesSymbol(item.question, entry.label))
        ? [final[times.indexOf(moment[0])]] : null;
      const atTime = atMoment(final, quantities, closing);
      const own = byTime ?? byName(atTime) ?? bareName(atTime);
      const parts = (entry) => (entry.kind === 'point' ? entry.members.map((member) => member.numeral)
        : members.map((_, at) => vectorComponent(entry, at)));
      const alike = (printed, member) => sameNumeral(printed, member) || (footer ? atOtherFigures(printed, member, figures) : figures !== null && sameNumeral(roundedTo(printed, figures), member));
      if (!own) {
        // The closing names one the source does not, and the key is one of
        // the source's under another name (2.2's "f. F" is the figure's E).
        const asks = [...closing.matchAll(/\$([^$]+)\$/g)].map((match) => symbolName(match[1])).filter((name) => /^[A-Za-z](?:_\w+)?$/.test(name) && !final.some((entry) => entry.label === name));
        const theirs = final.filter((entry) => entry.label && parts(entry).length === members.length && members.every((member, at) => {
          const printed = parts(entry)[at];
          return printed ? alike(printed, member) : member.mantissa === 0n;
        }));
        if (asks.length === 1 && theirs.length === 1) {
          return { ...differs(`the closing asks ${listed.kind} ${asks[0]}, and source ${unit.id} prints no ${asks[0]}: it gives the keyed value ${JSON.stringify(item.answer)} to one it names ${theirs[0].label}, so the source's answer misnames the ${listed.kind} (a deviation for it carries \`sourceName: ${JSON.stringify(theirs[0].label)}\`)`), named: theirs[0].label };
        }
      }
      if (!own) return differs(`${answers}, ${final.length} ${listed.kind}s; the item's closing sentence must name the one it keys (${final.map((entry) => entry.label ?? 'unnamed').join(', ')})`);
      const mismatch = (entry) => {
        const theirs = parts(entry);
        if (entry.kind === 'point' && theirs.length !== members.length) return `${theirs.length} coordinates`;
        if (entry.kind === 'vector' && members.length === 2 && (vectorComponent(entry, 2)?.mantissa ?? 0n) !== 0n) return 'three components';
        for (const [at, member] of members.entries()) {
          const printed = theirs[at];
          const same = printed ? alike(printed, member) : member.mantissa === 0n;
          if (!same) return `${printed ? printed.printed : 'none'} for its ${'xyz'[at] ?? `${at + 1}th`}-${entry.kind === 'point' ? 'coordinate' : 'component'}, where the key has ${listed.members[at]}`;
        }
        return null;
      };
      const right = own.filter((entry) => !mismatch(entry));
      if (!right.length) return differs(`${keys}, and source ${unit.id} prints ${mismatch(own[0])}${own[0].label ? ` in ${own[0].label}` : ''} (${JSON.stringify(unit.answer.slice(0, 140))})`, own.map(parts));
      const unitOf = (entry) => (entry.kind === 'point' ? entry.members.find((member) => member.unit)?.unit : entry.unit) ?? null;
      if (asked && right.every((entry) => unitOf(entry) && unitOf(entry) !== asked)) {
        return differs(`${keys} under a closing that asks ${unitPrint(asked)}, and source ${unit.id} prints that ${listed.kind} in ${unitPrint(unitOf(right[0]))}`);
      }
      const other = footer && parts(right[0]).some((printed, at) => printed && !(printed.exact && sameNumeral(printed, members[at])) && printed.mantissa !== 0n
        && (!sameNumeral(printed, members[at]) || (figures !== null && !(printed.sigMin <= figures && figures <= printed.sigMax))));
      if (other) return otherFigures(parts(right[0]).map((printed) => printed?.printed ?? '0').join(', '));
      const over = parts(right[0]).find((printed) => printed && !printed.exact && printed.mantissa !== 0n && tooMany(printed));
      if (over) return { status: 'figures-differ', exercise, detail: `fillin declares sig-figs:${figures}, but source ${unit.id} prints ${over.printed}` };
      return { status: 'confirmed', exercise };
    }
  }

  const key = keyNumeral(item.answer);
  // The size the Solution prints beside its vector ("= 2.0 î + 0 ĵ + 9.0 k̂
  // μm … = 9.2 μm", 4.1's Brownian motion) is no vector.
  if (key && key.mantissa !== 0n && /\bas a vector\b/i.test(closing)) return differs(`${keys}, a number, under a closing that asks a vector, and ${answers}`);
  // The one value a source leaves as a multiple of π or a radical ("5 π m",
  // Chapter 2's printed 79(b)), keyed as a measured number: its value at the
  // figures the key declares, in the unit the closing names.
  const exact = key && figures !== null && !quantities.some((entry) => ['number', 'vector', 'point'].includes(entry.kind)) ? exactValues(unit.measured) : [];
  if (exact.length === 1) {
    const [{ numeral, unit: theirs }] = exact;
    if (asked && theirs && theirs !== asked) return differs(`${keys} under a closing that asks ${unitPrint(asked)}, and ${answers}, in ${unitPrint(theirs)}`);
    if (!atOtherFigures(numeral, key, figures)) return differs(`${keys}, and ${answers}, which is ${Number(`${numeral.negative ? '-' : ''}${numeral.mantissa}e${numeral.exponent}`).toPrecision(figures + 2)}`, [[numeral]]);
    return footer ? otherFigures(numeral.printed) : { status: 'confirmed', exercise };
  }
  if (!key || (!quantities.some((entry) => ['number', 'vector', 'point'].includes(entry.kind)) && quantities.length)) {
    // "How many times higher …?", answered "y′ = −6y": the size of the multiple.
    const multiple = key ? timesAsked(quantities.filter((entry) => !entry.step).at(-1) ?? {}, closing) : null;
    if (multiple) return sameNumeral(multiple, key) ? { status: 'confirmed', exercise } : differs(`${keys}, and ${answers}: ${quantities.at(-1).tex}`);
    // (The colon of "… in terms of the masses m₁ and m₂, and g:", set inside the math, is no part of it: 6.1.)
    // (An expression given piece by piece is the piece of the interval the closing names: 9.6's printed 65.)
    const pieced = (entry) => { const piece = entry.tex && pieceAsked(piecesOfExpression(entry.tex) ?? [], closing); return piece ? { ...entry, tex: piece.tex } : entry; };
    const expressions = quantities.map(pieced).map((entry) => (entry.tex ? { ...entry, tex: trigNames(entry.tex).replace(/\s*:\s*$/, '') } : entry)).filter((entry) => entry.tex && /[A-Za-z\\\d]/.test(entry.tex) && !/(?<![\\A-Za-z{_])[A-Za-z]{3,}/.test(entry.tex));
    if (!expressions.length) return uncompared('it prints no expression the gate can read');
    // A closing that names one symbol holds the item to that symbol's equation.
    // …and so does one that names the quantity whose letter the source heads an equation with ("Enter the tension …", T = …).
    const letter = QUANTITY_LETTERS[/\bEnter the (?:magnitude of the )?(acceleration|tension)\b/i.exec(closing)?.[1].toLowerCase()];
    const bySymbol = expressions.filter((entry) => namesSymbol(closing, entry.label));
    const named = bySymbol.length || !letter ? bySymbol : expressions.filter((entry) => entry.label === letter);
    // (An exact magnitude is none of the components printed with it: C_z = 7/3 beside C = √(23/3), 2.3.)
    const sized = !named.length && WHOLE_SIZE_ASK.test(closing) ? expressions.filter((entry) => !COMPONENT_LABEL.test(entry.label ?? '')) : [];
    // ("Enter the final velocity of the first object" asks v_1,f of "v_1,f = …, v_2,f = …": the Chapter 9 review's 98.)
    const nth = ['first', 'second', 'third'].indexOf(/\bof the (first|second|third)\b/i.exec(closing)?.[1].toLowerCase()) + 1;
    const ofNth = !named.length && nth && expressions.length > 1 && expressions.every((entry) => /^[A-Za-z]_\d(?:,\w+)?$/.test(entry.label ?? '')) && new Set(expressions.map((entry) => entry.label.replace(/_\d/, '_'))).size === 1
      ? expressions.filter((entry) => entry.label.includes(`_${nth}`)) : [];
    const own = named.length ? named : ofNth.length ? ofNth : sized.length ? sized : expressions;
    const options = { mode: item.mode, ...graderOptionsFor(file) };
    // (The unit printed after a function, "−6t m/s", is the closing's, not a factor: 3.2.)
    // (Unit vectors with functions for coefficients are read as the brackets the key is in: `bracketedVector`.)
    // (A subscript set whole as words, `v_{\text{1,i}}`, is the page's `v_{1,i}`.)
    const read = (printed) => {
      const tex = printed.replace(/_\s*\{\s*\\text\s*\{\s*(\w)\s*,\s*(\w)\s*\}\s*\}/g, '_{$1,$2}');
      const verdict = gradedAlike(tex, item.answer, options);
      const brackets = verdict !== 'equal' && listed?.kind === 'vector' ? bracketedVector(tex, listed.members.length) : null;
      return brackets ? gradedAlike(brackets, item.answer, options) : verdict;
    };
    // ("How does the force vary with the separation distance?", answered
    // "∼ x⁶": 8.2's printed 27(c). The key is that power of the letter times
    // anything the letter is not in, or it is not what the source says.)
    const varies = own.length === 1 && !key ? variesAs(own[0].tex, item.answer, options) : null;
    if (varies === true) return { status: 'confirmed', exercise };
    if (varies === false) return differs(`${keys}, which does not vary as source ${unit.id} says (${JSON.stringify(own[0].tex)})`);
    const readings = own.map((entry) => ({ entry, verdict: read(withoutUnit(entry.tex, asked)) }));
    const equal = readings.filter(({ verdict }) => verdict === 'equal');
    if (equal.length) {
      const labels = [...new Set(own.map((entry) => entry.label))];
      return { status: 'confirmed', exercise, ...(labels.length > 1 ? { several: `${keys}, the expression source ${unit.id} gives ${equal[0].entry.label ?? 'one quantity'}, under a closing that does not name it; the source gives one to each of ${labels.map((label) => label ?? 'an unnamed quantity').join(', ')}` } : {}) };
    }
    const unread = readings.filter(({ verdict }) => verdict === 'unread');
    // (A bare number under a closing that asks an expression is none.)
    if (!unread.length && key && /\bas an? (?:expression|function)\b/i.test(closing)) return differs(`${keys} under a closing that asks an expression, and ${answers}`);
    // A number the source leaves as an expression ("2/3 m/s²") is its value rounded: not the grader's to equate.
    if (unread.length || key) return uncompared(unread.length ? `the grader cannot read ${JSON.stringify(unread[0].entry.tex)} against it` : `the source leaves the value as ${JSON.stringify(own.at(-1).tex)}`);
    return differs(`${keys}, which the grader does not equate with source ${unit.id}'s ${own.map((entry) => JSON.stringify(entry.tex)).join(' or ')}`);
  }

  const { left: narrowed, units: printedUnits } = askedMeasures(quantities, item.question);
  const left = byMoment(atMoment(narrowed, quantities, closing), item.question, closing);
  if (printedUnits) {
    return differs(`${keys} under a closing that asks a value in ${unitPrint(asked)}, and ${answers}, with none in it${printedUnits.length ? ` (it prints ${printedUnits.map(unitPrint).join(', ')})` : ''}`);
  }
  if (!left.length) {
    const value = Number(`${key.negative ? '-' : ''}${key.mantissa}e${key.exponent}`);
    const none = saysNone(unit.answer, closing);
    if (numberWords(unit.answer).includes(value) || (none && value === 0)) return { status: 'confirmed', exercise };
    if (none) return differs(`${keys}, and ${answers}: there is none`);
    return uncompared('it prints no number');
  }
  // (A point's coordinates carry its name: "point $A$".)
  if (left.some((entry) => entry.point) && new Set(left.map((entry) => entry.label)).size > 1) {
    return differs(`${answers}, one pair of coordinates per point; the item's closing sentence must name the point it keys (${left.map((entry) => entry.label).join(', ')})`);
  }
  // The source prints the size and the coordinate both ("y = −18.4 m … 18.4 m",
  // 3.69(b)), and a key with the coordinate's sign confirmed against the second.
  if (key.negative && key.mantissa !== 0n && UNSIGNED_ASK.test(closing)) return differs(`${keys}, a negative number, for what has a size and no sign (${JSON.stringify(closing)}); ${answers}`);
  const equal = left.filter((entry) => sameNumeral(entry.numeral, key));
  const same = equal.length || !footer ? equal : left.filter((entry) => atOtherFigures(entry.numeral, key, figures));
  const said = [...new Set(left.map((entry) => `${entry.label ? `${entry.label} = ` : ''}${entry.numeral.printed}${entry.unit ? ` ${unitPrint(entry.unit)}` : ''}${entry.direction ? ` ${entry.direction}` : ''}`))].join(', ');
  if (!same.length) {
    const rounded = left.find((entry) => sameToFewerFigures(entry.numeral, key, figures));
    if (rounded) return { status: 'figures-differ', exercise, detail: `${keys} (sig-figs:${figures}), and source ${unit.id} prints ${JSON.stringify(rounded.numeral.printed)} — the same number to other figures, a figure-count correction` };
    return differs(`${keys} for what its closing asks, which source ${unit.id} gives as ${said} (${JSON.stringify(unit.answer.slice(0, 140))})`, left.map((entry) => [entry.numeral]));
  }
  // "35.2 m/s = 126.7 km/h", "30.8 m, 35.7°": the closing must name the unit.
  const others = left.filter((entry) => entry.unit && same[0].unit && entry.unit !== same[0].unit);
  if (!asked && same.every((entry) => entry.unit) && others.length && !namesSymbol(closing, same[0].label)) {
    return differs(`${answers}, in more than one unit; the item's closing sentence must name the one it keys ("Enter the speed in meters per second.")`);
  }
  // Compass components: the closing names which ("the displacement to the east").
  if (same.every((entry) => entry.direction) && left.some((entry) => entry.direction !== same[0].direction)) {
    return differs(`${answers}, one value per direction; the item's closing sentence must name the direction it keys ("Enter the displacement to the ${same[0].direction}, in kilometers.")`);
  }
  const rivals = left.filter((entry) => !same.includes(entry) && !sameMeasure(entry, same[0]));
  const several = rivals.length ? { several: `${keys}, one of several numbers source ${unit.id} prints that its closing does not tell apart (${said})`,
    // (The last of them, where the key is another: a check's gate says so, tools/source/knowledge-check.mjs.)
    ...(rivals.includes(left.at(-1)) ? { endsOn: `${left.at(-1).numeral.printed}${left.at(-1).unit ? ` ${unitPrint(left.at(-1).unit)}` : ''}` } : {}) } : {};
  if (footer && (!equal.length || (figures !== null && !same.some((entry) => entry.numeral.sigMin <= figures && figures <= entry.numeral.sigMax)))) {
    return { ...otherFigures(same[0].numeral.printed), ...several };
  }
  if (figures !== null && !same.some((entry) => entry.numeral.sigMin <= figures && figures <= entry.numeral.sigMax)) {
    return { status: 'figures-differ', exercise, detail: `fillin declares sig-figs:${figures}, but source ${unit.id} prints ${JSON.stringify(same[0].numeral.printed)}` };
  }
  const places = /(?:^|\s)decimal-places:(\d)(?:\s|$)/.exec(String(item.form || ''));
  if (places && !same.some((entry) => -entry.numeral.exponent === Number(places[1]))) {
    if (footer) return { ...otherFigures(same[0].numeral.printed), ...several };
    return { status: 'figures-differ', exercise, detail: `fillin declares decimal-places:${places[1]}, but source ${unit.id} prints ${JSON.stringify(same[0].numeral.printed)}` };
  }
  return { status: 'confirmed', exercise, ...several };
}

/**
 * What a listed reply in words says of two magnitudes, as the expression a
 * fill-in keys — "sum of magnitudes" is `A+B` and "zero" is `0`, in the
 * letters of the two vectors the stem names — or null (2.1's four replies,
 * decided December 23, 2026).
 */
function wordedMagnitude(reply, stem) {
  if (/^zero$/i.test(reply)) return '0';
  const names = [...new Set([...String(stem).matchAll(/(?<![A-Za-z])([A-Z])\s*→/g)].map((match) => match[1]))];
  const kind = /^(?:the )?(sum|difference) of (?:the |their )?magnitudes$/i.exec(reply)?.[1].toLowerCase();
  if (!kind || names.length !== 2) return null;
  return kind === 'sum' ? names.join('+') : `\\left|${names.join('-')}\\right|`;
}

/** A multiple choice of the unit of one letter (keyed-units.mjs `letterUnits`; 3.79(a), one item per letter), held to the unit the source gives that letter, or null. */
function judgeLetterUnit(item, unit, exercise) {
  const letter = unitOfAsked(askedClosing(item.question));
  const printed = letter ? letterUnits(unit.measured).get(letter) : undefined;
  if (printed === undefined) return null;
  const offered = item.options.filter((option) => symbolName(option) === printed).length;
  if (offered === 1 && symbolName(item.answer) === printed) return { status: 'confirmed', exercise };
  return { status: 'key-differs', exercise, detail: `source ${unit.id} answers ${JSON.stringify(unit.answer.slice(0, 140))}, which gives ${letter} the unit ${printed}${offered === 1 ? '' : ` — ${offered ? 'more than one' : 'none'} of the options`}; page keys ${JSON.stringify(item.answer)}` };
}

/** An item that asks one question of a stem answered by a list (keyed-units.mjs `listedReply`), held to that question's reply. */
function judgeListedReply(item, unit, reply, exercise, file) {
  const answers = `source ${unit.id} answers that question ${JSON.stringify(reply)} (${JSON.stringify(unit.answer.slice(0, 140))})`;
  if (item.type === 'multiplechoice') {
    const named = item.options.filter((option) => foldedPlain(option) === foldedPlain(reply));
    if (named.length === 1 && foldedPlain(item.answer) === foldedPlain(reply)) return { status: 'confirmed', exercise };
    return { status: 'key-differs', exercise, detail: `${answers}${named.length === 1 ? '' : ', which is not one of the options'}; page keys ${JSON.stringify(item.answer)}` };
  }
  const expression = wordedMagnitude(reply, unit.stem);
  if (expression === null) return { status: 'symbolic', exercise, uncompared: true, detail: `fillin keys ${JSON.stringify(item.answer)}, not compared with the source: its reply is in words the gate does not read (${answers})` };
  const alike = gradedAlike(expression, item.answer, { mode: item.mode, ...graderOptionsFor(file) });
  if (alike === 'equal') return { status: 'confirmed', exercise };
  return { status: 'key-differs', exercise, detail: `fillin keys ${JSON.stringify(item.answer)}, and ${answers}` };
}

/**
 * A self-check over a WHOLE lettered Physics exercise — its stem prints
 * every part and its model answer letters its replies (2.1's Check Your
 * Understanding 2.1: five multiple choices, then the five reasons in one
 * self-check; decided December 23, 2026) — or null. Each lettered reply is
 * held to its own part's answer, a part with none fails, and the verdict is
 * the exercise's (`whole`), so `conditionalUnwrapped` asks no `followup` of
 * it.
 */
function judgeWholeSelfcheck(item, unit, units, options) {
  if (unit.measured === undefined || !unit.label) return null;
  const parts = units.filter((other) => other.group === unit.group && other.cls === unit.cls);
  const asked = ` ${foldedPlain(texAsText(item.question))} `;
  if (parts.length < 2 || !parts.every((part) => part.partText && (asked.includes(` ${foldedPlain(texAsText(part.partText))} `) || printsExpression(part, item.question)))) return null;
  const replies = letteredAnswer(item.model, parts.map((part) => part.label))?.parts;
  if (!replies) return null;
  const exercise = { id: unit.group, group: unit.group };
  const swaps = [];
  let status = 'verbatim';
  for (const part of parts.filter((candidate) => candidate.answered !== false)) {
    const reply = replies.find((candidate) => candidate.label === part.label);
    const verdict = reply ? judgeKeyedUnit({ ...item, question: part.stem, model: reply.text }, [part], options) : null;
    if (!verdict || !['confirmed', 'verbatim', 'reworded'].includes(verdict.status)) {
      return { status: 'diverges', exercise, whole: true, coverage: verdict?.coverage ?? 0, detail: `the self-check asks every part of source ${unit.group}, and its model answer ${reply ? `gives (${part.label}) as ${JSON.stringify(reply.text.slice(0, 100))}` : `leaves out (${part.label})`}, which the source answers ${JSON.stringify(part.answer.slice(0, 100))}` };
    }
    if (verdict.status === 'reworded') status = 'reworded';
    swaps.push(...(verdict.swaps ?? []));
  }
  return { status, exercise, whole: true, ...(swaps.length ? { swaps } : {}) };
}

/** The share of a part's words a question prints before it is said to ask it ("shown below" is "shown in the figure above" on the page). */
const JOINT_ASK = 0.75;
/**
 * A self-check that asks every part of a lettered Physics exercise in one
 * stem and answers them in running prose, no letters — 6.3's Conceptual
 * Question 13, "Which path … will the lunch box take …? … What is the shape of
 * the dust trail? Explain your answers.", whose "your answers" are both
 * parts': read as (b) alone, 38 percent of its model answer was (b)'s. It is
 * read against the parts' answers together, and only to confirm it: every
 * word of every part's answer stands in it, and nothing it says is not one of
 * them. Otherwise null, and the item is read as the part it is nearest to.
 */
function judgeJointSelfcheck(item, unit, units) {
  if (unit.measured === undefined || !unit.label) return null;
  const parts = units.filter((other) => other.group === unit.group && other.cls === unit.cls);
  if (parts.length < 2 || !parts.every((part) => part.partText && part.answer && phraseCoverage(part.partText, item.question) >= JOINT_ASK && everyWordOf(part.answer, item.model))) return null;
  const answer = parts.map((part) => part.answer.trim()).join(' ');
  return phraseCoverage(item.model, answer) >= 0.95 ? { status: 'verbatim', exercise: { id: unit.group, group: unit.group }, whole: true } : null;
}

/** The symbols a model answer gives a number in a Physics list the source opens "Knowns:", and the source does not list ("v_0 = 0"). */
function addedKnowns(model, unit) {
  if (unit?.measured === undefined || !/^\s*Knowns\b/i.test(unit.answer ?? '')) return [];
  const symbol = (tex) => tex.replace(/\\(?:text|mathrm)\s*|[{}\s$]/g, '');
  const given = (text) => [...String(text ?? '').replace(/\$/g, ' ').matchAll(/((?:\\[A-Za-z]+\s*)?[A-Za-z](?:\s*_\s*(?:\{[^{}]*\}|\\text\s*\{[^{}]*\}|\w))?)\s*=\s*([−–-]?\s*\d[\d.,]*\d|[−–-]?\s*\d)/g)].map(([, tex, value]) => [symbol(tex), value]);
  const listed = new Set(given(unit.measured).map(([name]) => name));
  return given(model).filter(([name]) => !listed.has(name)).map(([name, value]) => `${name} = ${value}`);
}

/** Whether a text prints every word of another, in its order (`foldedPlain`). */
function everyWordOf(answer, text) {
  // (A differential is one word or two: the source's "d t", the page's "dt", Check Your Understanding 4.2.)
  // (…and a number closed up to a letter is the source's two words: "2m" its "2 m", Check Your Understanding 9.2.)
  const words = (folded) => folded.replace(/(?<= )d ([tvxy])(?= )/g, 'd$1').replace(/(\d)(?=\p{L})/gu, '$1 ').split(' ').filter(Boolean);
  // (`texAsText` drops every command: "\\sin(2\\theta)" is the source's "sin ( 2 θ )", 4.3's printed 59(b).)
  const LETTERS = { theta: 'θ', phi: 'φ', omega: 'ω', alpha: 'α', lambda: 'λ', pi: 'π', Delta: 'Δ' };
  const named = String(text).replace(/\\(sin|cos|tan|ln|log)(?![A-Za-z])/g, ' $1 ').replace(/\\(theta|phi|omega|alpha|lambda|pi|Delta)(?![A-Za-z])/g, (match, name) => ` ${LETTERS[name]} `);
  const said = words(foldedPlain(texAsText(named)));
  let at = 0;
  return words(foldedPlain(answer)).every((word) => {
    const found = said.indexOf(word, at);
    at = found + 1;
    return found !== -1;
  });
}

export function judgeKeyedUnit(linkedItem, units, { aliases = [], elements = null, abbreviations = [], file = '', place = null } = {}) {
  if (!['multiplechoice', 'fillin', 'selfcheck', 'textin'].includes(linkedItem.type)) return null;
  // A link is not a word of the stem: the item is read without its targets.
  // A Greek letter set as math — "$\\pi$ bond", which the lint asks for
  // (8.1, 8.4) — is the letter the source prints ("π bond"): the folds below
  // drop every TeX command, and "$\\sigma$ bond" and "$\\pi$ bond" would
  // both read as "bond".
  // …and a sign set on it as a superscript, "$\\beta^{+}$" (21.3's printed
  // 25, the positron the lint has set as math), is the source's "β +": the
  // letter and its sign, never a stray "^{+}" that unpairs the stem.
  const greek = (text) => String(text ?? '').replace(/\$\s*\\(alpha|beta|gamma|delta|epsilon|lambda|mu|nu|pi|sigma|psi|phi|omega|chi)\s*(?:\^\s*\{?\s*([+\-−])\s*\}?\s*)?\$/g, (match, name, sign) => `${GREEK[name]}${sign ? (sign === '+' ? '+' : '−') : ''}`);
  const item = {
    ...linkedItem,
    question: greek(unlinked(linkedItem.question)),
    ...(linkedItem.type === 'multiplechoice' ? { answer: greek(linkedItem.answer), options: (linkedItem.options || []).map(greek) } : {}),
  };
  // …nor is the parenthesis the page adds around one (page-skeleton rule 9,
  // the form `appendixLinkImperative` passes: "(Standard entropies are in
  // [Appendix G](…).)"): the item is bound to its unit without it. Its
  // "standard" tied 16.3's printed 21(d) and (e) to Example 16.6's Check
  // Your Learning, "Calculate the standard entropy change …".
  const whole = unitFor(greek(unlinked(withoutAppendixParenthesis(linkedItem.question))), units, item);
  if (!whole) return null;
  const exercise = { id: whole.id, group: whole.group };
  // An answer in cases ("If crate goes up: … If crate goes down: …", Chapter
  // 7's printed Additional Problem 99): a key is held to the case its item names.
  const inCase = whole.cases && item.type !== 'selfcheck' ? caseAsked(whole.cases, item.question) : null;
  if (whole.cases && item.type === 'fillin' && !inCase) {
    return { status: 'key-differs', exercise, detail: `source ${whole.id} answers ${JSON.stringify(whole.answer.slice(0, 140))}, one answer per case; the item's closing sentence must name the case it keys (${whole.cases.map((entry) => entry.when).join(', ')})` };
  }
  const unit = inCase ? { ...whole, answer: inCase.answer, measured: inCase.measured } : whole;
  // A `*Source note:*` in a Physics model answer is the page's, not the
  // source's: the answer is read without it, and is then the source's whole
  // (`everyWordOf`), since the note is no longer there to excuse a shortfall.
  if (unit.keyed && unit.measured !== undefined && item.type === 'selfcheck' && item.unnoted !== undefined) {
    const { unnoted, ...rest } = linkedItem;
    const verdict = judgeKeyedUnit({ ...rest, model: unnoted }, units, { aliases, elements, abbreviations, file, place });
    // A note that says the answer beside it is not all the source's ("the
    // sentence on Newton's third law is added here", 5.5's printed 51(b)) is
    // the page's own word that it corrects the source: `judgeSectionPage` asks
    // the `solution` entry. The words alone cannot tell it: that sentence is
    // made of the source's own words, and read `verbatim`.
    if (verdict && ANSWER_CHANGED_NOTE.test(item.model)) verdict.noted = true;
    if (!verdict || !['confirmed', 'verbatim', 'reworded'].includes(verdict.status) || verdict.swaps?.length || everyWordOf(unit.answer, unnoted)) return verdict;
    return { status: 'diverges', exercise, coverage: verdict.coverage ?? 0, detail: `the model answer, read without its Source note, does not carry every word of source ${unit.id} (${JSON.stringify(unit.answer.slice(0, 140))})` };
  }
  if (!unit.keyed) {
    return { status: 'unkeyed-unit', exercise, detail: `source ${unit.id} prints no answer, and this book renders only keyed exercises — remove the item` };
  }
  if (unit.measured !== undefined && item.type === 'multiplechoice') {
    const unitOf = judgeLetterUnit(item, unit, exercise);
    if (unitOf) return unitOf;
  }
  if (unit.measured !== undefined && ['multiplechoice', 'fillin'].includes(item.type)) {
    const reply = listedReply(unit, item.question);
    if (reply !== null) return judgeListedReply(item, unit, reply, exercise, file);
    // Every question printed on each item: the nth of them asks the nth ("What
    // is the sign …? Of a positive velocity?", answered "Plus, minus", 3.3).
    const replies = place && item.type === 'multiplechoice' && printsEveryQuestion(unit, item.question) ? listedReplies(unit).replies : null;
    if (replies && replies.length === place.of) return judgeListedReply(item, unit, replies[place.at], exercise, file);
  }
  if (item.type === 'selfcheck') {
    const whole = judgeWholeSelfcheck(item, unit, units, { aliases, elements, abbreviations, file }) ?? judgeJointSelfcheck(item, unit, units);
    if (whole) return whole;
  }
  if (item.type === 'textin') {
    const differs = {
      status: 'key-differs',
      exercise,
      detail: `textin keys ${JSON.stringify(item.answer)} but source ${unit.id} answers ${JSON.stringify(unit.answer.slice(0, 140))}`,
    };
    // An answer that is ONLY an image whose CNXML alt quotes the word printed
    // under it — "The label, “Tetrahedral,” is written under the structure."
    // (18.8's printed 8, one geometry per part): a word item is confirmed
    // when its key or an accept member IS that label, folded as a word key
    // is below ("trigonal bipyramid" keyed, "trigonal bipyramidal" accepted
    // and quoted). The verdict names the member that matched (`labelled`).
    const prefix = judgePrefixName(item, unit, exercise);
    if (prefix) return prefix;
    const imageLabel = judgeImageLabel(item, unit, exercise, differs);
    if (imageLabel) return imageLabel;
    if (!item.form && !unit.answer.trim() && (unit.answerAlts || []).length) {
      // 18.11's printed 105 says it "The image is labeled, “Square
      // pyramidal.”" (one part "labeled “Seesaw.”", no comma): the label
      // without the period the quotation closes on.
      const labels = unit.answerAlts.flatMap((alt) => [...String(alt).matchAll(/\bThe label, [“"]([^”"]+?),?[”"],? is written under the structure\b|\bThe image is labeled,? [“"]([^”"]+?)[.,]?[”"]/g)].map((match) => (match[1] ?? match[2]).trim()));
      if (labels.length) {
        const members = [item.answer, ...String(item.accept || '').split('|')].map((member) => member.trim()).filter(Boolean);
        for (const member of members) {
          const folded = foldedPlain(member);
          const label = labels.find((candidate) => [folded, ...foldedForms(folded)].includes(foldedPlain(candidate)));
          if (label) return { status: 'confirmed', exercise, labelled: { member, label } };
        }
        return { ...differs, detail: `textin keys ${JSON.stringify(item.answer)}${item.accept ? ` (accept ${JSON.stringify(item.accept)})` : ''}, but source ${unit.id} answers with an image whose alt quotes the label ${labels.map((label) => `“${label}”`).join(' or ')}` };
      }
    }
    if (item.form) {
      // A formula or an equation: the key and the source's answer are read
      // by the grader's own parser, so "Mn _3 (PO _4 ) _2" and "Mn₃(PO₄)₂"
      // are one formula. An answer that lists several things ("ionic,
      // Ba²⁺, O²⁻"; an equation followed by a mass) is read piece by piece,
      // and a piece the answer labels in words ("molecular C₂H₂, empirical
      // CH") is read without them: a word of three letters or more is never
      // an element's symbol.
      const key = chemCanon(item.answer, item.form);
      // A set of quantum numbers (6.3): the key is the source's set, read by
      // the grader's own reader — "4 0 0 ( 1 )/( 2 )", the positive spin
      // unsigned, and the page's "4 0 0 +1/2" are one set; another possible
      // set of the same n and l is another key. Several sets to one part,
      // each after a letter label ("x. 4 0 0 ½, y. 2 1 0 ½, z. 3 2 0 ½"): the
      // item whose closing sentence names one label ("Enter the set for the
      // orbital of type (y) shown in the figure above.") is held to that
      // label's set, as the sibling fill-ins are held to their numbers.
      if (item.form === 'quantum-numbers') return judgeQuantumSet(item, unit, key, exercise, differs);
      // A rate law (12.3): the key is a rate law the answer prints, factor for
      // factor and order for order, wherever it stands in the answer — alone,
      // before "; k = …" or "with k = …", in a sentence, in a derivation.
      if (item.form === 'rate-law') {
        const laws = sourceRateLaws(unit.answer);
        if (!laws.length) return { ...differs, detail: `textin keys the rate law ${JSON.stringify(item.answer)}, but source ${unit.id} prints no rate law (${JSON.stringify(unit.answer.slice(0, 120))})` };
        // Two laws to one unit, one per reaction its stem asks (12.6's
        // termolecular reactions): one text-in per reaction, each stem
        // printing its reaction alone, and each held to THAT reaction's law.
        const own = lawsForReaction(unit.answer, item.question);
        if (own) {
          if (new Set(own.map((law) => law.canon)).size !== 1) {
            return { ...differs, detail: `source ${unit.id} prints ${laws.length} rate laws (${laws.map((law) => JSON.stringify(law.printed)).join(', ')}), one per reaction; the item's stem must print the one reaction whose law it keys, alone` };
          }
          return own[0].canon === key ? { status: 'confirmed', exercise }
            : { ...differs, detail: `textin keys the rate law ${JSON.stringify(item.answer)} for the reaction its stem prints, whose law source ${unit.id} prints as ${JSON.stringify(own[0].printed)}` };
        }
        return key && laws.some((law) => law.canon === key) ? { status: 'confirmed', exercise }
          : { ...differs, detail: `textin keys the rate law ${JSON.stringify(item.answer)}, which source ${unit.id} prints as ${laws.map((law) => JSON.stringify(law.printed)).join(' or ')}` };
      }
      // A cell schematic (17.2, `answerForm="cell"`): the key is a schematic
      // the answer prints, half-cell for half-cell, phase for phase, species
      // for species, charge for charge, and bar for bar — read by the
      // grader's own reader, so the source's "Mg^{2+} ( a q ) ║" and the
      // key's "Mg²⁺(aq) ‖" are one. The order of two species in one phase is
      // free (Derek, December 3, 2026), as the field grades it; the two
      // half-cells exchanged are another key.
      if (item.form === 'cell') {
        const printed = String(unit.answer).split(/[;:]|\.(?=\s|$)/).filter((clause) => /[│║|‖∥]/.test(clause))
          .map((clause) => ({ printed: clause.trim(), canon: chemCanon(clause.replace(/[.,;]+\s*$/, ''), 'cell') })).filter((entry) => entry.canon);
        if (!printed.length) return { ...differs, detail: `textin keys the cell schematic ${JSON.stringify(item.answer)}, but source ${unit.id} prints no schematic (${JSON.stringify(unit.answer.slice(0, 120))})` };
        return key && printed.some((entry) => entry.canon === key) ? { status: 'confirmed', exercise }
          : { ...differs, detail: `textin keys the cell schematic ${JSON.stringify(item.answer)}, which source ${unit.id} prints as ${printed.map((entry) => JSON.stringify(entry.printed)).join(' or ')}, half-cell for half-cell and bar for bar` };
      }
      // A mass-action expression (12.6): the key is an expression the answer
      // prints with its left side, symbol for symbol and power for power.
      if (item.form === 'mass-action') {
        const printed = sourceMassActions(unit.answer);
        if (!printed.length) return { ...differs, detail: `textin keys the expression ${JSON.stringify(item.answer)}, but source ${unit.id} prints no expression with a left side (${JSON.stringify(unit.answer.slice(0, 120))})` };
        return key && printed.some((entry) => entry.canon === key) ? { status: 'confirmed', exercise }
          : { ...differs, detail: `textin keys the expression ${JSON.stringify(item.answer)}, which source ${unit.id} prints as ${printed.map((entry) => JSON.stringify(entry.printed)).join(' or ')}` };
      }
      // Several configurations to one part, each in the sentence of its
      // element ("Co has …: 1s²…3d⁷. I has …: …5p⁵", 6.4): the item whose
      // closing sentence names one element by name ("Enter the electron
      // configuration of cobalt-60.") is held to THAT one's.
      if (item.form === 'configuration') {
        const segment = elementSegment(unit.answer, askedClosing(item.question));
        if (segment !== unit.answer) {
          const held = segment.split(/:\s*/).map((piece) => chemCanon(piece.replace(/\.\s*$/, ''), 'configuration')).filter(Boolean);
          if (!held.includes(key)) {
            return { ...differs, detail: `textin keys ${JSON.stringify(item.answer)} for the element its closing sentence names, whose configuration source ${unit.id} gives in ${JSON.stringify(segment.slice(0, 120))}` };
          }
          return { status: 'confirmed', exercise };
        }
        // An atom's configuration and its ion's, or two ions', in one answer
        // ("…3p¹; Al³⁺: 1s²2s²2p⁶"; "K⁺: [Ar], Mg²⁺: [Ne]", 7.1): one item
        // each, and the item is held to the one its closing sentence names —
        // "Enter the electron configuration of the ion." keyed with the
        // atom's is refused, and so is a closing that names neither.
        const configurations = labelledConfigurations(unit.answer);
        if (configurations.length) {
          const asked = askedConfigurations(configurations, item.question, unit.stem);
          if (asked.length !== 1) {
            return { ...differs, detail: `source ${unit.id} answers ${configurations.length} configurations (${JSON.stringify(unit.answer.slice(0, 120))}); the item's closing sentence must name the one it keys ("Enter the electron configuration of the atom.", "… of the ion.", "… of the potassium ion.")` };
          }
          return asked[0].canon === key ? { status: 'confirmed', exercise }
            : { ...differs, detail: `textin keys ${JSON.stringify(item.answer)} for the configuration its closing sentence names, which source ${unit.id} prints as ${JSON.stringify(asked[0].printed)}` };
        }
      }
      // A piece the answer introduces with a colon ("Al will form a cation
      // with a charge of 3+: Al³⁺", 2.6) is also read after it.
      // A piece labelled AFTER its formula ("Mg₃Si₂H₃O₈ (empirical formula),
      // Mg₆Si₄H₆O₁₆ (molecular formula)", 3.2) is read without its label too.
      // A condition the answer repeats after its equation ("… + MnO₂(s) (in
      // base)", 4.2) is the stem's, not a species: read without it.
      // A reagent printed after the ions it separates — "Hg 2^{2+} and Cu^{2+}
      // : Add SO 4^{2−} .", "Zn^{2+} and Sr^{2+} : Add OH^{–} until [OH^{–} ]
      // = 0.050 M ." (15.1's printed 45) — is the key, and only it: the pair
      // before the colon is the stem's own part.
      const added = item.form === 'formula' ? REAGENT_ADDED.exec(unit.answer) : null;
      if (added) {
        return chemCanon(added[1], 'formula') === key ? { status: 'confirmed', exercise }
          : { ...differs, detail: `textin keys ${JSON.stringify(item.answer)} for the reagent, which source ${unit.id} gives as ${JSON.stringify(added[1])} after the ions it separates` };
      }
      const answered = item.form === 'equation' ? withoutArrowCondition(unit.answer) : unit.answer;
      const pieces = [answered, ...answered.split(/[,;]|\s(?:and|or)\s|\s*\.\s+(?=[A-Z])/)]
        .map((piece) => piece.trim().replace(/[.:]$/, ''))
        .flatMap((piece) => [piece, piece.replace(LABEL_AFTER, '').replace(/\s*\(in [a-z ]+\)\s*$/, '')])
        .flatMap((piece) => (piece.includes(':') ? [piece, piece.slice(piece.lastIndexOf(':') + 1).trim()] : [piece]))
        // …and a condensed formula before the words that describe it, "CH _3
        // COOH: the methyl carbon is tetrahedral …" (20.3's printed 23).
        .flatMap((piece) => (item.form === 'condensed' && piece.includes(':') ? [piece, piece.slice(0, piece.indexOf(':')).trim()] : [piece]))
        .flatMap((piece) => [piece, piece.replace(/^(?:[A-Za-z][a-z]{2,}\s+)+(?:(?:is|are)\s+)?/, '')])
        // …and one a sentence opens with ("AgBr precipitates first", 15.1's
        // Example 11 Check Your Learning): read without the words after it.
        .flatMap((piece) => [piece, piece.replace(/(?:\s+[a-z]{2,})+\s*$/, '')])
        // A formula printed after a number and its unit ("124 g/mol P _4",
        // 9.3's Check Your Learning: the molar mass and the formula it
        // gives) is read without them.
        .flatMap((piece) => [piece, piece.replace(/^[-−]?\d[\d.,]*(?:\s*×\s*10\^\{[^}]*\})?\s+[A-Za-z]+(?:\/[A-Za-z]+)?\s+(?=[A-Z])/, '')])
        .map((piece) => chemCanon(piece, item.form)).filter(Boolean);
      // Several equations to one part (4.1): read one by one, and the item
      // whose closing sentence asks for one is held to THAT one — the net
      // ionic key under "Enter the complete ionic equation." is refused.
      const equations = item.form === 'equation' ? answerEquations(unit.answer) : [];
      pieces.push(...equations.map((entry) => entry.canon));
      // A nuclear equation (chapter 21, `answerForm="nuclear"`): the answer's
      // equations read one by one by the grader's own reader, the MathML
      // prescripts (`mmultiscripts`/`msubsup` on an empty base) as ^{A}_{Z};
      // a decay series set equation after equation with nothing between
      // them (21.3's printed 30) is split where a symbol meets a prescript.
      if (item.form === 'nuclear') pieces.push(...nuclearEquations(unit.answer).map((entry) => entry.canon).filter(Boolean));
      // A series item whose closing names its step ("Enter the equation for
      // the fifth step.") is held to THAT equation of the series: a key of
      // another step is refused.
      if (item.form === 'nuclear') {
        const series = nuclearEquations(unit.answer);
        const ordinal = /\b(first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth)\s+step\b/i.exec(askedClosing(item.question));
        const at = ordinal ? ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth'].indexOf(ordinal[1].toLowerCase()) : -1;
        if (series.length >= 2 && at >= 0) {
          return series[at]?.canon && series[at].canon === key ? { status: 'confirmed', exercise }
            : { ...differs, detail: `textin keys ${JSON.stringify(item.answer)} for the ${ordinal[1]} step, which source ${unit.id} prints as ${JSON.stringify(series[at]?.printed ?? '(no such step)')}` };
        }
      }
      // An ordering the source prints with commas ("H, C, N, O, F" for "…in
      // order of increasing electronegativity: C, F, H, N, O", 7.2): the
      // page keys it with <, first to last as printed, so the comma list is
      // read as that ordering — when its members are the stem's own, each
      // once. The reverse, or any other order, is another key.
      if (item.form === 'ordering' && !/[<>]/.test(unit.answer)) {
        const listed = unit.answer.replace(/\s*\.\s*$/, '').split(/,|\s+and\s+/).map((member) => member.replace(/^\s*and\s+/, '').trim()).filter(Boolean);
        const asked = (unit.partText ? String(unit.partText).split(/,|\s+and\s+/) : listMembers(unit.stem)).map((member) => chemCanon(member.replace(/^\s*and\s+/, '').trim(), 'formula'));
        const read = listed.length >= 2 ? chemCanon(listed.join(' < '), 'ordering') : null;
        if (read && asked.length === listed.length && [...asked].sort().join() === read.split(' < ').sort().join()) pieces.push(read);
      }
      // An ordering that marks one step "much less" ("HTe⁻ < HS⁻ << PH₂⁻ <
      // NH₂⁻", 14.3's printed 18(e)): still that order, the page's key
      // written with < throughout (the field reads one sign).
      if (item.form === 'ordering' && /<<|≪|>>|≫/.test(unit.answer)) {
        for (const piece of unit.answer.split(';')) {
          const read = chemCanon(piece.replace(/<<|≪/g, '<').replace(/>>|≫/g, '>'), 'ordering');
          if (read) pieces.push(read);
        }
      }
      // An equation the source prints with a fractional or decimal
      // coefficient that is no formation equation, keyed in lowest whole
      // numbers (16.2's printed 19: the source's "C 6 H 6 ( l ) + 7.5 O 2 ( g
      // ) ⟶ 3H 2 O( g ) + 6CO 2 ( g )", a combustion, keyed "2C₆H₆(l) +
      // 15O₂(g) ⟶ 6H₂O(g) + 12CO₂(g)" — playbook "Formulas and equations":
      // an equation key balances in lowest terms): the same reaction, held
      // as the source's own equation is (states, the one the closing asks).
      // Only that one scale: a key at any other multiple, or of a source
      // equation already in lowest whole numbers, is refused as before. A
      // source in whole numbers with a common factor (18.2's printed 3, "2Li⁺
      // + 2e⁻ ⟶ 2Li(l)") is read the same way.
      if (item.form === 'equation' && key && !pieces.includes(key) && !linkedItem.scaledFrom) {
        const source = equations.find((entry) => lowestWholeOf(key, entry.canon) && sameSpeciesStates(item.answer, entry.printed));
        if (source) {
          const verdict = judgeKeyedUnit({ ...linkedItem, answer: source.printed, accept: '', scaledFrom: item.answer }, units, { aliases, elements, abbreviations });
          return verdict?.detail ? { ...verdict, detail: `textin keys ${JSON.stringify(item.answer)}, the source's ${JSON.stringify(source.printed)} in lowest whole numbers: ${verdict.detail}` } : verdict;
        }
      }
      // A "complete the equation by adding the missing species" part (21.2's
      // printed 7) is a formula item keyed with the one species its stem's
      // equation leaves out: the source answers with the whole equation, and
      // the key is the species of it the stem does not print.
      if (item.form === 'formula' && /\?/.test(item.question)) {
        const missing = missingSpecies(unit.answer, item.question).filter((list) => list.length === 1).map(([one]) => one);
        if (missing.length) {
          return key && missing.includes(key) ? { status: 'confirmed', exercise }
            : { ...differs, detail: `textin keys ${JSON.stringify(item.answer)} for the species its stem's equation leaves out, which source ${unit.id} prints as ${missing.map((one) => JSON.stringify(one)).join(' or ')} (${JSON.stringify(unit.answer.slice(0, 120))})` };
        }
      }
      if (!key || !pieces.includes(key)) return differs;
      // The canonical reading drops state symbols, and the grader compares
      // every one a learner types: a key whose state is not the one the
      // source prints for that species ("3NO₃⁻(s)" for 11.2's "3NO₃⁻(aq)")
      // marks the source's own equation "a state symbol differs". Held by
      // the grader itself, the source's equation typed against the key.
      if (item.form === 'equation') {
        const same = [unit.answer, ...equations.map((entry) => entry.printed)].filter((text) => chemCanon(text, 'equation') === key);
        if (same.length && same.every((text) => checkEquation(text, item.answer).message === STATE_DIFFERS)) {
          return { ...differs, detail: `textin keys ${JSON.stringify(item.answer)}, a state symbol of which differs from the one source ${unit.id} prints (${JSON.stringify(same[0].slice(0, 120))})` };
        }
      }
      if (equations.length >= 2) {
        const asked = askedEquations(equations, item.question);
        if (asked && !asked.some((entry) => entry.canon === key)) {
          return { ...differs, detail: `textin keys ${JSON.stringify(item.answer)} for the equation its closing sentence asks, which source ${unit.id} gives as ${JSON.stringify(asked[0].printed)}` };
        }
      }
      // An answer whose formulas are each labelled — before ("molecular C₂H₂,
      // empirical CH", 2.4) or after ("… (empirical formula), … (molecular
      // formula)", 3.2) — is carried as one item per formula, and the item
      // whose closing sentence names one label ("Enter the molecular
      // formula.") is keyed with THAT formula: a swapped pair is a wrong key
      // the piece-by-piece test passes.
      const labelled = labelledFormulas(unit.answer, item.form);
      const closing = ` ${foldedPlain(item.question.split(/(?<=[.?!:])\s+/).pop())} `;
      const asked = labelled.filter((entry) => entry.words.some((word) => closing.includes(` ${word} `)));
      if (asked.length && new Set(asked.map((entry) => entry.label)).size === 1 && !asked.some((entry) => entry.canon === key)) {
        return { ...differs, detail: `textin keys ${JSON.stringify(item.answer)} for the ${asked[0].label}, which source ${unit.id} gives as ${JSON.stringify(asked[0].printed)} (${JSON.stringify(unit.answer.slice(0, 120))})` };
      }
      // Condensed formulas each followed by the words that tell them apart
      // ("HOCH _2 CH _2 OH, two alcohol groups; CH _3 OCH _2 OH, ether and
      // alcohol groups", 20.2's isomers of C₂H₆O₂): one item each, and the
      // item whose closing sentence holds one entry's words ("… the isomer
      // with two alcohol groups.") is held to that entry's formula — a
      // swapped pair is refused.
      if (item.form === 'condensed') {
        const words = (text) => foldedPlain(text).split(/\s+/).filter((word) => word.length > 2 && !['and', 'the', 'with', 'group', 'groups'].includes(word)).map((word) => word.replace(/s$/, ''));
        const said = new Set(words(closing));
        const entries = String(unit.answer).split(';').map((segment) => {
          const [formula, ...rest] = segment.split(',');
          return { printed: formula.trim(), canon: chemCanon(formula.trim(), 'condensed'), words: words(rest.join(' ')) };
        }).filter((entry) => entry.canon && entry.words.length);
        const held = entries.length >= 2 ? entries.filter((entry) => entry.words.every((word) => said.has(word))) : [];
        if (held.length === 1 && held[0].canon !== key) {
          return { ...differs, detail: `textin keys ${JSON.stringify(item.answer)} for the structure its closing sentence describes, which source ${unit.id} gives as ${JSON.stringify(held[0].printed)}` };
        }
      }
      // Two formulas listed bare ("Ba(NO₃)₂, KClO₃", 4.1), carried one item
      // per formula: the item whose closing sentence names one compound
      // ("Enter the formula of barium nitrate.") is held to the formula that
      // holds the element it names — a swapped pair is refused.
      if (item.form === 'formula' && !labelled.length) {
        const listed = [];
        for (const piece of unit.answer.split(/[,;]|\s(?:and|or)\s/)) {
          const printed = piece.trim().replace(/[.:]$/, '');
          const canon = chemCanon(printed, 'formula');
          if (canon && !listed.some((entry) => entry.canon === canon)) listed.push({ canon, printed });
        }
        const held = listed.length >= 2 ? byElement(listed, closing) ?? byCharge(listed, askedClosing(item.question)) : null;
        if (held && held[0].canon !== key) {
          return { ...differs, detail: `textin keys ${JSON.stringify(item.answer)} for the formula its closing sentence names, which source ${unit.id} gives as ${JSON.stringify(held[0].printed)}` };
        }
      }
      return { status: 'confirmed', exercise };
    }
    // A name or a word: the answer prints it, plural fold included — or
    // prints the abbreviation the module itself gives the name in
    // parentheses ("first ionization energy (IE₁)", 6.5's "O, IE₁"), read
    // through `printedAbbreviations`.
    // A hybridization label (chapter 8): the key is one whole label the
    // answer prints — `sp³` is no reading of "sp³d hybridized" — and, where
    // the answer prints two labels, the one its closing sentence asks for
    // ("Enter the hybrid orbitals used by the terminal carbon atom.").
    if (isHybridKey(item.answer)) return judgeHybridization(item, unit, exercise, differs);
    // …and an item whose closing asks for the hybridization, over an answer
    // that prints one, is keyed with a label: "bent" is a word of "Each S
    // has a bent (109°) geometry, sp³" and not its hybridization (8.2).
    if (HYBRID_ASK.test(askedClosing(item.question)) && hybridClauses(unit.answer).length) {
      return { ...differs, detail: `textin keys ${JSON.stringify(item.answer)} where its closing sentence asks for a hybridization, which source ${unit.id} prints as a label (${JSON.stringify(unit.answer.slice(0, 120))})` };
    }
    // Values sorted by atom, each segment opening with the atom's symbol —
    // "P atoms, trigonal pyramidal; S atoms, bent, with two lone pairs; Cl
    // atoms, trigonal pyramidal" (8.2) — carried one text-in per atom, each
    // closing with the atom it asks ("Enter the geometry about the S
    // atoms."): the item is held to that atom's segment.
    const byAtom = atomSegments(unit.answer);
    if (byAtom.length) {
      const asked = byAtom.filter((entry) => new RegExp(`(?<![A-Za-z])${entry.symbol}(?![a-z])`).test(askedClosing(item.question)));
      if (asked.length === 1) {
        const key = foldedPlain(item.answer);
        return [key, ...foldedForms(key)].some((form) => ` ${asked[0].said} `.includes(` ${form} `)) ? { status: 'confirmed', exercise }
          : { ...differs, detail: `textin keys ${JSON.stringify(item.answer)} for the ${asked[0].symbol} atoms, which source ${unit.id} answers ${JSON.stringify(asked[0].printed)}` };
      }
    }
    const short = abbreviations.filter(([long]) => foldedPlain(long) === foldedPlain(item.answer)).map(([, abbreviation]) => foldedPlain(abbreviation).replace(/\s+/g, ''));
    const answer = ` ${foldedPlain(unit.answer)} `;
    if (short.length && unit.answer.split(/[,;]/).some((piece) => short.includes(foldedPlain(piece).replace(/\s+/g, '')))) return { status: 'confirmed', exercise };
    const key = foldedPlain(item.answer);
    const forms = [key, ...foldedForms(key)].filter(Boolean);
    // An organic compound's two names, IUPAC and common (`namedPair`),
    // carried one text-in per name, each closing with the one it asks
    // ("Enter the IUPAC name."): the item is held to THAT name — the common
    // name keyed under an IUPAC closing, or a swapped pair, is refused.
    const pair = namedPair(unit.answer, item.question);
    const nameAsked = pair && askedNameKind(item.question);
    if (nameAsked) {
      const printed = foldedPlain(pair[nameAsked]);
      return [printed, ...foldedForms(printed)].some((form) => forms.includes(form)) ? { status: 'confirmed', exercise }
        : { ...differs, detail: `textin keys ${JSON.stringify(item.answer)} for the ${nameAsked === 'iupac' ? 'IUPAC' : 'common'} name, which source ${unit.id} gives as ${JSON.stringify(pair[nameAsked])} (${JSON.stringify(unit.answer.slice(0, 120))})` };
    }
    // One-word labels, each with its value (`wordLabelledValues`), carried
    // one text-in per label, each closing with the one it asks ("Enter the
    // name of the product."): the item is held to that label's value.
    const byWord = wordLabelledValues(unit.answer);
    if (byWord.length) {
      const closing = ` ${foldedPlain(askedClosing(item.question))} `;
      const asked = byWord.filter((entry) => closing.includes(` ${entry.label} `));
      if (asked.length === 1) {
        const printed = foldedPlain(asked[0].printed);
        return [printed, ...foldedForms(printed)].some((form) => forms.includes(form)) ? { status: 'confirmed', exercise }
          : { ...differs, detail: `textin keys ${JSON.stringify(item.answer)} for the ${asked[0].label}, which source ${unit.id} gives as ${JSON.stringify(asked[0].printed)} (${JSON.stringify(unit.answer.slice(0, 120))})` };
      }
    }
    if (!forms.some((form) => answer.includes(` ${form} `))) return differs;
    // Two named values in one answer — "electron-pair geometry: octahedral,
    // molecular structure: square pyramidal"; "The electron-pair geometry is
    // trigonal bipyramidal. The molecular structure is linear."; "Both the
    // electron geometry and the molecular structure are octahedral." (7.6)
    // — carried one text-in per value, each closing with the name it asks
    // ("Enter the molecular structure."): the item is held to THAT value, so
    // a swapped pair is refused. An angle printed after a shape ("bent
    // (109°)") is no part of its name.
    const named = labelledValues(unit.answer);
    if (named.length >= 2) {
      const asked = askedLabel(named, item.question);
      if (asked) {
        return asked.values.some((value) => [value, ...foldedForms(value)].includes(key)) ? { status: 'confirmed', exercise }
          : { ...differs, detail: `textin keys ${JSON.stringify(item.answer)} for the ${asked.label}, which source ${unit.id} answers ${JSON.stringify(asked.values.join(' or '))} (${JSON.stringify(unit.answer.slice(0, 120))})` };
      }
    }
    // A name cut short is another compound's name: "cobalt(II) chloride"
    // is printed in "cobalt(II) chloride hexahydrate" and is not its answer
    // (2.7). Where the answer is a list of names and symbols — every piece
    // between its commas and semicolons a few words, none a sentence — the
    // key is one whole piece, the article and the word "ion" aside ("Se²⁻,
    // the selenide ion" keys "selenide"). An answer in sentences is read as
    // before: there the key is a word the sentence prints.
    // A comma between two digits is a locant comma of an organic name
    // ("3,3-dibromo-2-iodopentane", 20.1), not a list's.
    // An organic name counts its words by its spaces ("3,3-dibromo-2-
    // iodopentane" is one word, though it folds to five).
    const printedPieces = unit.answer.split(/;|(?<!\d),|,(?!\d)/).map((piece) => piece.replace(ANGLE_AFTER, '')).filter((piece) => withoutArticle(piece));
    const pieces = printedPieces.map(withoutArticle);
    const wordCount = (piece, index) => (isOrganicName(printedPieces[index].trim()) ? printedPieces[index].trim().split(/\s+/).length : piece.split(' ').length);
    const listed = pieces.length > 0 && pieces.every((piece, index) => wordCount(piece, index) <= 4);
    if (listed) {
      const whole = pieces.flatMap((piece) => [piece, piece.replace(/ ions?$/, '')]);
      if (!forms.some((form) => whole.includes(form))) {
        return { ...differs, detail: `${differs.detail} — the key is part of a longer name the answer prints` };
      }
    }
    return { status: 'confirmed', exercise };
  }
  if (item.type === 'multiplechoice' && unit.choices) {
    // One of a closed set (keyed-units.mjs `closedSet`, 3.1): the options are
    // the exercise's parts, and the key is the option that IS the part the
    // answer names — read through the part, so an option the page corrects
    // (a molar mass, with a Source note) is still its part.
    const labels = choiceLabels(unit.choices, item.options);
    const keyed = labels ? labels[item.options.findIndex((option) => compact(option) === compact(item.answer))] : undefined;
    // Two questions over the one set (`closedSet`'s `asked`, 15.1's printed
    // 59: "Which … will precipitate first? Which will precipitate last?"):
    // the closing names the one it asks, and is held to that one's part.
    if (unit.asked) {
      const closing = ` ${foldedPlain(askedClosing(item.question))} `;
      const named = unit.asked.filter((entry) => closing.includes(` ${entry.word} `));
      if (named.length !== 1) return { status: 'key-differs', exercise, detail: `source ${unit.id} asks two questions over its parts (${unit.asked.map((entry) => entry.word).join(', ')}); the item's closing must name the one it asks ("Which will precipitate ${unit.asked[0].word}?")` };
      if (keyed === named[0].label) return { status: 'confirmed', exercise };
      const right = unit.choices.find((choice) => choice.label === named[0].label);
      return { status: 'key-differs', exercise, detail: `source ${unit.id} answers ${JSON.stringify(unit.answer.slice(0, 140))}, naming part (${named[0].label}) ${JSON.stringify(right.text)} ${named[0].word}; page keys ${JSON.stringify(item.answer)}${keyed ? `, part (${keyed})` : ''}` };
    }
    if (keyed === unit.chosen) return { status: 'confirmed', exercise };
    const chosen = unit.choices.find((choice) => choice.label === unit.chosen);
    return {
      status: 'key-differs',
      exercise,
      detail: `source ${unit.id} answers ${JSON.stringify(unit.answer.slice(0, 140))}, naming part (${unit.chosen}) ${JSON.stringify(chosen.text)}; page keys ${JSON.stringify(item.answer)}${keyed ? `, part (${keyed})` : ''}`,
    };
  }
  // A reagent after the ions it separates ("Hg 2^{2+} and Cu^{2+} : Add SO
  // 4^{2−} .", 15.1's printed 45), carried as a multiple choice over ions
  // (the question is open — several ions separate a pair — so the field is a
  // choice, ruled December 1, 2026): the keyed option is the reagent, read
  // as a formula; the stem's own ions among the options are distractors.
  const reagent = item.type === 'multiplechoice' ? REAGENT_ADDED.exec(unit.answer) : null;
  if (reagent && chemCanon(reagent[1], 'formula')) {
    const wanted = chemCanon(reagent[1], 'formula');
    const named = item.options.filter((option) => chemCanon(option, 'formula') === wanted);
    if (named.length === 1 && compact(named[0]) === compact(item.answer)) return { status: 'confirmed', exercise };
    return { status: 'key-differs', exercise, detail: named.length === 1
      ? `source ${unit.id} adds ${JSON.stringify(reagent[1])} to separate the ions; page keys ${JSON.stringify(item.answer)}`
      : `source ${unit.id} adds ${JSON.stringify(reagent[1])}, which ${named.length ? 'more than one option' : 'no option'} of the multiple choice is` };
  }
  // One member of an unlettered list asked yes or no (6.5, isoelectronic
  // with Br⁺): yes when the answer lists the member, no when it does not.
  const member = item.type === 'multiplechoice' ? memberAsked(unit, item.question, item) : null;
  if (member) {
    // A bracketed concentration ends at its bracket: "[H _3 O^{+} ] and [
    // HCO 3^{−} ] are practically equal" (14.5's printed 72) lists [HCO₃⁻].
    // The list ends at a semicolon before its reason: "BaF _2 , Ca _3 (PO _4 )
    // _2 , ZnS; each is a salt of a weak acid" (15.3's printed 103) lists ZnS.
    const listed = unit.answer.split(/[,;]|\s(?:and|or)\s/).map((piece) => tightMember(piece.replace(/^(\s*\[[^\]]*\]).*$/s, '$1'))).filter(Boolean);
    const wanted = listed.includes(tightMember(member)) ? 'yes' : 'no';
    if (foldedPlain(item.answer) === wanted) return { status: 'confirmed', exercise };
    return { status: 'key-differs', exercise, detail: `source ${unit.id} answers ${JSON.stringify(unit.answer.slice(0, 100))}, which ${wanted === 'yes' ? 'lists' : 'does not list'} ${JSON.stringify(member)}; page keys ${JSON.stringify(item.answer)}` };
  }
  // One labelled panel of the stem's image asked yes or no (9.6: six graphs,
  // "Gases C, E, and F"): yes when the answer lists the item's label.
  const panel = item.type === 'multiplechoice' ? panelAsked(unit, item.question, item) : null;
  if (panel) {
    if (foldedPlain(item.answer) === panel.wanted) return { status: 'confirmed', exercise };
    return { status: 'key-differs', exercise, detail: `source ${unit.id} answers ${JSON.stringify(unit.answer.slice(0, 100))}, which ${panel.wanted === 'yes' ? 'lists' : 'does not list'} ${JSON.stringify(panel.label)}; page keys ${JSON.stringify(item.answer)}` };
  }
  // A lettered part asked yes or no where the answer lists the parts that
  // are, by formula, in a sentence — "Only ClF₅, ClO₂⁻, PCl₃, SeF₄, and
  // PH₂⁻ have dipole moments." (7.6): yes when the list holds the part's
  // formula, no when it does not. Of several sentences, the list is the one
  // that shares the most words with the question ("…have a dipole moment?").
  const listed = item.type === 'multiplechoice' ? listedPart(unit, item) : null;
  if (listed) {
    if (foldedPlain(item.answer) === listed.wanted) return { status: 'confirmed', exercise };
    return { status: 'key-differs', exercise, detail: `source ${unit.id} answers ${JSON.stringify(listed.sentence.slice(0, 120))}, which ${listed.wanted === 'yes' ? 'lists' : 'does not list'} the part ${JSON.stringify(unit.partText)}; page keys ${JSON.stringify(item.answer)}` };
  }
  if (item.type === 'multiplechoice') {
    // A part sorted under a category head that still answers the part
    // ("amphiprotic: (a) …; (b) …; not amphiprotic: (c) Br⁻; …", 14.1's
    // [13]; keyed-units `categoryHeadParts`): a choice among the categories
    // is held to the head its letter stands under.
    if (unit.category) {
      const heads = item.options.filter((option) => foldedPlain(option) === foldedPlain(unit.category));
      if (heads.length === 1) {
        return compact(heads[0]) === compact(item.answer) ? { status: 'confirmed', exercise }
          : { status: 'key-differs', exercise, detail: `source ${unit.id} sorts this part under "${unit.category}"; page keys ${JSON.stringify(item.answer)}` };
      }
    }
    // A label per species for its role in a proton transfer — "HNO₃(BA),
    // H₂O(BB), H₃O⁺(CA), NO₃⁻(CB)" (14.1's [9]): a choice whose closing asks
    // a role ("Which reactant is the Brønsted-Lowry acid?", "Which product
    // is its conjugate base?") is held to the one option carrying that
    // role's label; "OH⁻(CB and CA)" carries both.
    const roleHeld = roleLabelOption(unit.answer, item);
    if (roleHeld) {
      return roleHeld.length === 1 && compact(roleHeld[0]) === compact(item.answer) ? { status: 'confirmed', exercise }
        : { status: 'key-differs', exercise, detail: `source ${unit.id} labels ${roleHeld.length === 1 ? JSON.stringify(roleHeld[0]) : `${roleHeld.length} of the options`} with the role the closing asks (${JSON.stringify(unit.answer.slice(0, 120))}); page keys ${JSON.stringify(item.answer)}` };
    }
    // Two answers that hold several choices at once, each narrowed to the
    // one THIS item asks for before the options are read against it:
    //   "Ionic: KCl, MgCl₂; Covalent: NCl₃, ICl, …" — a list sorted into the
    //   options; the item's is the option whose list holds the one member
    //   its question prints (2.6, one multiple choice per compound);
    //   "Oxidized: Sn²⁺; reduced: H₂O₂; oxidizing agent: H₂O₂; …" — one value
    //   per role; the item's is the role its closing sentence names (17.1).
    //   "X = ionic; Y = metallic; Z = covalent network" — one value per
    //   substance of the stem's table, "=" for the colon (10.5): the item's is
    //   the one its question closes with ("…covalent network solid: X.").
    const segments = unit.answer.split(';').map((segment) => /^\s*([^:]+):\s*(.+)$/s.exec(segment)
      ?? /^\s*([A-Z][A-Za-z0-9]{0,3})\s*=\s*([a-z].*)$/s.exec(segment)).filter(Boolean)
      // A head that names two roles with "=" ("Oxidized = reducing agent",
      // 17.1's printed 7; "Species oxidized = reducing agent", 17.2's printed
      // 5) is split BEFORE folding, which drops the "=": each side is a role,
      // "Species oxidized" read as "oxidized".
      .map((match) => ({ head: foldedPlain(match[1]), roles: match[1].split(/\s*=\s*/).map((role) => foldedPlain(role).replace(/^species /, '')).filter(Boolean), body: match[2].trim() }));
    let said = unit.answer;
    // …and a list sorted into the options by SENTENCES, each listing its
    // members and then their category: "P, I, Cl, and O would form anions
    // because they are nonmetals. Mg, In, Cs, Pb, and Co would form cations
    // because they are metals." (7.1, one multiple choice per member of the
    // stem's list, the member after the question's last colon): the item's
    // is the one sentence that lists its member. Its category word may be
    // another name of an option ("anions" for "negative ion"), read through
    // the module's own pairs (`moduleAliases`).
    const sorted = sortedSentence(unit, item.question);
    if (sorted) said = sorted;
    // A choice the answer names after a superlative its question asks —
    // "…, strongest bond is O₂²⁺" (8.4's printed 41, after the bond orders
    // the fill-ins key): the item's is the species after "is".
    const superlative = /\b(strongest|weakest|highest|lowest|largest|smallest|longest|shortest)\s+[a-z ]*?\bis\s+([^,;]+?)\s*\.?\s*$/i.exec(unit.answer);
    if (superlative && new RegExp(`\\b${superlative[1]}\\b`, 'i').test(item.question)) said = superlative[2];
    // One stress of several — "T increase = shift right, V decrease = shift
    // left" (13.3's [8], one choice per stress per part): the clause of the
    // stress the item's question names. "no effect" is the row's "no shift".
    // One species of several — "[H _2 ] increases, [CO] decreases, …"
    // (13.3's [10], [12], one choice per species per part): the words after
    // the species the closing asks the concentration of.
    const extreme = extremeClause(unit, askedClosing(item.question), item);
    if (extreme) said = extreme;
    const stressed = stressClause(unit.answer, item.question);
    if (stressed) said = /^\s*no effect\s*$/i.test(stressed) && item.options.some((option) => foldedPlain(option) === 'no shift') ? 'no shift' : stressed;
    const species = speciesClause(unit.answer, askedClosing(item.question));
    if (species) said = species;
    // One temperature of several — "At −10.00 °C spontaneous, +0.7 J/K; at
    // +10.00 °C nonspontaneous, −0.9 J/K." (16.3's Example 16.4 Check Your
    // Learning, one choice per temperature): the clause of the temperature
    // the closing names (`temperatureClause`).
    const atTemperature = temperatureClause(unit.answer, askedClosing(item.question));
    if (atTemperature) said = atTemperature;
    // One state function of several, each its own sentence (16.4's printed
    // 64): the sentence of the one the closing names (`quantityClause`).
    const ofQuantity = quantityClause(unit.answer, askedClosing(item.question));
    if (ofQuantity) said = ofQuantity;
    // One reaction of several, each segment closed by its verdict (17.3's
    // Example 2 Check Your Learning): the segment of the reaction the
    // closing names (`reactionClause`).
    const ofReaction = reactionClause(unit.answer, unit.stem, askedClosing(item.question));
    if (ofReaction) said = ofReaction;
    // One complex ion of several, each with its own potential (19.1's printed
    // 15): the clause of the complex the closing names (`complexClause`).
    const ofComplex = complexClause(unit.answer, unit.stem, askedClosing(item.question));
    if (ofComplex) said = ofComplex;
    // One molecule of a figure the unlettered stem shows, named by the
    // figure's printed letter (20.3's Example 1 Check Your Learning).
    const ofFigureLetter = figureLetterClause(unit, item.question);
    if (ofFigureLetter) said = ofFigureLetter;
    // One word per column of the answer's lead — "Effect on amount of solid
    // CaHPO _4 , [Ca^{2+} ], …: (e) increase, no effect, no effect" (15.3's
    // printed 105, keyed-units `effectColumns`): the word under the column the
    // closing asks, said as the option that is it or its plural.
    const column = unit.columns ? askedSpecies(unit.columns, askedClosing(item.question)) : null;
    if (column) said = item.options.find((option) => foldedPlain(option) === foldedPlain(`${column.said}s`)) ?? column.said;
    // "no effect except to increase the amount of solid NiCO _3" (15.1's
    // Example 12 Check Your Learning, part (c)): the solid's amount
    // increases, and every concentration the part asks has no effect.
    const except = /^\s*no (?:appreciable )?effect except to (increase|decrease) the (?:amount|mass) of (?:solid\s+)?(.+?)\s*\.?\s*$/i.exec(unit.answer);
    if (except && !species) {
      const solid = /\b(?:amount|mass) of (?:solid\s+)?(\S+?)[?.]?\s*$/i.exec(askedClosing(item.question));
      said = solid ? (formulaChars(solid[1]) === formulaChars(except[2]) ? `${except[1]}s` : 'the amount of another solid') : 'no effect';
    }
    // The direction of one part answered in a sentence of concentration
    // changes — "… The equilibrium will shift to the right, increasing …";
    // "Adding NaCl has no effect on the concentrations of the ions." (14.3's
    // printed 25, the `direction` row under "In which direction will the
    // system proceed to reach equilibrium?"): the one direction the answer
    // shifts to, or "no shift" for an answer that shifts nowhere and says
    // "no effect".
    if (!stressed && !species && /\bin which direction\b/i.test(item.question)
      && item.options.some((option) => /^(?:left|right)$/.test(foldedPlain(option)))) {
      const shifts = [...new Set([...unit.answer.matchAll(/\bshift(?:s|ed)?\b[^.;]*?\bto(?:ward)?\s+the\s+(left|right)\b/gi)].map((match) => match[1].toLowerCase()))];
      if (shifts.length === 1) said = shifts[0];
      else if (!shifts.length && /\bno effect\b/i.test(unit.answer) && item.options.some((option) => foldedPlain(option) === 'no shift')) said = 'no shift';
    }
    // Options that are chains of rate expressions (12.1: "rate = +½ Δ[ClF₃]/Δt
    // = −Δ[Cl₂]/Δt = −⅓ Δ[F₂]/Δt", each a whole chain set in math): the key
    // is the option that IS the source's chain, term for term in its order —
    // the species, the sign, and the coefficient of each. A chain with the
    // coefficients as multipliers, the signs exchanged, or no coefficients
    // is another option, never the key.
    const chains = item.options.map((option) => rateChain(option));
    const saidChain = rateChain(unit.answer);
    if (saidChain && chains.length >= 2 && chains.every(Boolean)) {
      const keyAt = item.options.findIndex((option) => option.trim() === String(item.answer).trim());
      // Two options that are one chain, or an option that is the key with
      // EVERY sign exchanged — the key times −1, a true equation when no
      // "rate =" leads it (12.1's checker) — make two right answers: refused
      // whatever the key.
      const twin = chains.findIndex((chain, index) => chains.findIndex((other) => sameChain(other, chain)) !== index);
      const negated = keyAt === -1 ? -1 : chains.findIndex((chain) => sameChain(chain, chains[keyAt].map((entry) => ({ ...entry, sign: -entry.sign }))));
      if (twin !== -1 || negated !== -1) {
        return { status: 'wrong-option', exercise, detail: twin !== -1
          ? `option ${twin + 1} is the same chain as an earlier option (${JSON.stringify(chainText(chains[twin]))}) — two options, one answer`
          : `option ${negated + 1} is the key with every sign exchanged (${JSON.stringify(chainText(chains[negated]))}), the same equation times −1 — a second right answer; use another confusion` };
      }
      const at = chains.findIndex((chain) => sameChain(chain, saidChain));
      if (at !== -1 && at === keyAt) return { status: 'confirmed', exercise };
      // A species the source misprints with a capital I for the l of Cl
      // ("Δ[CIF 3]" for ClF₃, erratum 3548) is read so only when no option
      // is the chain as printed: the option that is the corrected chain is
      // a correction (a `key` deviation discloses it). Any other option keyed
      // — a distractor, or text that is none of them — is a wrong key no
      // deviation excuses (`wrong-option`).
      const foldedChain = rateChain(unit.answer, { foldCapitalI: true });
      const corrected = at === -1 && foldedChain ? chains.findIndex((chain) => sameChain(chain, foldedChain)) : -1;
      const describe = (index) => (index === -1 ? 'none of the options' : `option ${index + 1}, ${JSON.stringify(chainText(chains[index]))}`);
      if (corrected !== -1 && corrected === keyAt) {
        return { status: 'key-differs', exercise, detail: `source ${unit.id} prints the chain ${JSON.stringify(chainText(saidChain))}; the page keys ${describe(keyAt)}, which reads a capital I in a formula as the l of Cl — a correction` };
      }
      return {
        status: 'wrong-option',
        exercise,
        detail: `source ${unit.id} answers the chain ${JSON.stringify(chainText(saidChain))}, ${at !== -1 ? describe(at) : corrected !== -1 ? `corrected for its capital I ${describe(corrected)}` : describe(-1)}; page keys ${keyAt === -1 ? `${JSON.stringify(String(item.answer).slice(0, 80))}, which is none of the options` : describe(keyAt)} — a distractor keyed, which no DISCLOSED_DEVIATIONS line excuses`,
      };
    }
    // Options that are units, under a question that asks the units ("What
    // are the units of this rate?", 12.1): the key is the option that is the
    // unit printed after the answer's number, read as base units and powers —
    // "mol/L/s" is the source's "mol L⁻¹ s⁻¹"; "L s/mol", "mol L s", and
    // "mol/L" are not.
    const unitOptions = item.options.map((option) => unitPowers(option));
    if (/\bunits?\b/i.test(askedClosing(item.question)) && unitOptions.length >= 2 && unitOptions.every(Boolean)
      && new Set(unitOptions).size === unitOptions.length) {
      const last = printedNumerals(said).at(-1);
      const printedUnit = last ? unitPowers(said.slice(said.lastIndexOf(last.printed) + last.printed.length).trim().replace(/[.;,]\s*$/, '')) : null;
      if (printedUnit) {
        const at = unitOptions.indexOf(printedUnit);
        const keyAt = item.options.findIndex((option) => option.trim() === String(item.answer).trim());
        if (at !== -1 && at === keyAt) return { status: 'confirmed', exercise };
        return { status: 'key-differs', exercise, detail: `source ${unit.id} answers ${JSON.stringify(said.trim())}, whose unit is ${at === -1 ? 'none of the options' : `option ${JSON.stringify(item.options[at])}`}; page keys ${JSON.stringify(item.answer)}` };
      }
    }
    // Options that are formulas — "H₂", "H₂⁺", "H₂⁻", which fold to one
    // word run — are read by the formula grader: the option that IS the one
    // formula the answer says (8.4's printed 41 and 43: "H _2", "O").
    const formulas = item.options.map((option) => chemCanon(option, 'formula'));
    const saidFormula = chemCanon(said.trim().replace(/\.$/, ''), 'formula');
    if (formulas.every(Boolean) && new Set(formulas).size === formulas.length && saidFormula) {
      const at = formulas.indexOf(saidFormula);
      if (at !== -1 && chemCanon(item.answer, 'formula') === formulas[at]) return { status: 'confirmed', exercise };
      return { status: 'key-differs', exercise, detail: `source ${unit.id} answers ${JSON.stringify(said.trim())}${at === -1 ? ', which is none of the options' : `, option ${JSON.stringify(item.options[at])}`}; page keys ${JSON.stringify(item.answer)}` };
    }
    if (segments.length >= 2) {
      const asked = ` ${foldedPlain(item.question)} `;
      const sorted = segments.filter((segment) => item.options.some((option) => foldedPlain(option) === segment.head));
      const holding = sorted.filter((segment) => segment.body.split(/,|\sand\s/).map((member) => foldedPlain(member)).filter(Boolean)
        .some((member) => asked.includes(` ${member} `)));
      const closing = ` ${foldedPlain(item.question.split(/(?<=[.?!:])\s+/).pop())} `;
      const roles = segments.filter((segment) => segment.head.split(/\s*=\s*|\s{2,}/).concat(segment.head, segment.roles)
        .some((role) => role && closing.includes(` ${role} `)));
      if (sorted.length === segments.length && holding.length === 1) said = holding[0].head;
      else if (!sorted.length && roles.length === 1) said = roles[0].body;
    }
    // …and roles said in sentences: "Mg is oxidized, Cl₂ is reduced" (4.2,
    // under its classification); "Sn(s) is the reductant, HCl(g) is the
    // oxidant." (4.2's Check Your Learning). The item's is the one whose
    // role its closing sentence asks ("Which reactant is oxidized?").
    // The limiting reactant is said either way round: "Cr is the limiting
    // reactant." and "The limiting reactant is Cl2." (4.4).
    const ROLE = '(?:the\\s+)?(?:oxidized|reduced|oxidant|reductant|oxidizing agent|reducing agent|limiting reactant)';
    const roleClauses = [
      ...[...said.matchAll(new RegExp(`(?:^|[,;:.]\\s*)([^,;:.]+?)\\s+is\\s+(${ROLE})\\b`, 'gi'))].map((match) => ({ who: match[1], role: match[2] })),
      ...[...said.matchAll(/(?:^|[,;:.]\s*)the\s+(limiting reactant)\s+is\s+([^,;:]+?)\s*(?:[,;:]|\.(?:\s|$)|$)/gi)].map((match) => ({ who: match[2], role: match[1] })),
    ].map((clause) => ({ who: clause.who.trim(), role: foldedPlain(clause.role).replace(/^the /, '') }));
    if (roleClauses.length) {
      const closing = ` ${foldedPlain(item.question.split(/(?<=[.?!:])\s+/).pop())} `;
      const askedRoles = roleClauses.filter((clause) => closing.includes(` ${clause.role} `));
      if (askedRoles.length === 1) said = askedRoles[0].who;
    }
    // A yes-or-no question whether something HAS a thing — "Does the complex
    // have isomers?" over 19.2's printed 33 ("Specify whether the following
    // complexes have isomers.") — answered "none" (a no), "no isomers" or
    // "does not have any isomers" (a no), or with a sentence that names one
    // ("…there will also be an optical isomer", a yes).
    {
      const options = item.options.map((option) => foldedPlain(option));
      const hasAsked = /\b(?:Does|Do|Will|Would)\b[^?]*?\bhave\s+(?:any\s+)?([a-z]+?)(?:es|s)?\?\s*$/.exec(askedClosing(item.question));
      if (hasAsked && options.length === 2 && options.includes('yes') && options.includes('no') && !/^\s*(?:yes|no)\b/i.test(said)) {
        const noun = hasAsked[1];
        const none = new RegExp(`^\\s*none\\b|\\bno\\s+${noun}|\\bnot\\s+have\\s+any\\s+${noun}|\\bhas\\s+no\\s+${noun}`, 'i').test(said);
        const named = new RegExp(`\\b${noun}`, 'i').test(said);
        const wanted = none ? 'no' : named ? 'yes' : null;
        if (wanted) {
          return foldedPlain(item.answer) === wanted ? { status: 'confirmed', exercise }
            : { status: 'key-differs', exercise, detail: `source ${unit.id} answers ${JSON.stringify(said.slice(0, 120))}, a ${wanted} to whether it has ${noun}s; page keys ${JSON.stringify(item.answer)}` };
        }
      }
    }
    // A yes-or-no question its stem asks with "whether … is X", answered
    // with no "yes" or "no" — "Graph the following data to determine whether
    // the reaction A ⟶ B + C is first order." → "The plot of ln[A]_t vs. t is
    // not linear, indicating the reaction is not first order" (12.4's Check
    // Your Learning): no when the answer says "not X", yes when it says X.
    const yesNo = item.options.map((option) => foldedPlain(option));
    const whether = /\bwhether\b.*?\bis\s+([a-z][a-z -]*?)\s*[.?]?\s*$/i.exec(String(unit.stem ?? '').trim());
    if (whether && yesNo.length === 2 && yesNo.includes('yes') && yesNo.includes('no') && !/^\s*(?:yes|no)\b/i.test(unit.answer)) {
      const phrase = foldedPlain(whether[1]);
      const text = ` ${foldedPlain(unit.answer)} `;
      const wanted = text.includes(` not ${phrase} `) ? 'no' : text.includes(` ${phrase} `) ? 'yes' : null;
      if (wanted) {
        return foldedPlain(item.answer) === wanted ? { status: 'confirmed', exercise }
          : { status: 'key-differs', exercise, detail: `source ${unit.id} answers ${JSON.stringify(unit.answer.slice(0, 120))}, which says the reaction is ${wanted === 'no' ? 'not ' : ''}${phrase}; page keys ${JSON.stringify(item.answer)}` };
      }
    }
    // A yes-or-no question the page asks of a judgment the answer states
    // with no yes or no, in the question's own verb — "Does the following
    // compound precipitate? CaCO₃: …" → "CaCO _3 does precipitate.", "The
    // compound does not precipitate." (15.1's printed 31); "Is it
    // appropriate to neglect the change …?" → "… may not be neglected (must
    // solve quadratic equation) …" (its printed 17); "Does … meet these
    // standards?" → "… “gyp” water does not meet the standards." (its
    // printed 23): no where a "not" or "no" stands before the verb in the
    // answer's clause that holds it, yes where none does. Every clause that
    // holds the verb must agree.
    // (A decimal point is no sentence's end: "Will Mg(OH)₂ precipitate when
    // … a [OH⁻] of 0.0010 M?", 15.1's Precipitation of Mg(OH)₂ on a check.)
    const askedSentence = (String(item.question).match(/(?:[^.?!]|\.(?=\d))*\?/g) || []).pop() ?? '';
    // …and a judgment of state ("Is the melting spontaneous at 500 °C?",
    // `JUDGED_STATES`), read in the clause the item asks (`said`: one
    // temperature's, where the answer says several).
    const judged = yesNo.length === 2 && yesNo.includes('yes') && yesNo.includes('no')
      ? (ofComplex ? null : judgedVerdict(askedSentence, unit.answer)) ?? judgedVerdict(askedSentence, said, JUDGED_STATES)
        // …and a complex's clause with no verdict word, read by its sign.
        ?? (ofComplex && /\bspontaneous\b/i.test(askedSentence) ? potentialVerdict(ofComplex) : null) : null;
    if (judged) {
      return foldedPlain(item.answer) === judged.verdict ? { status: 'confirmed', exercise }
        : { status: 'key-differs', exercise, detail: `source ${unit.id} answers ${JSON.stringify(judged.clause.trim().slice(0, 120))}, a ${judged.verdict} to the question the item asks in its verb "${judged.verb}"; page keys ${JSON.stringify(item.answer)}` };
    }
    // The same complex's clause under the options "spontaneous" and
    // "nonspontaneous" (or "not spontaneous"), the page's writing of 19.1's
    // printed 15: the clause's sign is the verdict, the option words the yes
    // and the no (December 10, 2026).
    {
      const negative = yesNo.find((option) => /^(?:non-?\s*|not\s+)spontaneous$/.test(option));
      if (ofComplex && yesNo.length === 2 && yesNo.includes('spontaneous') && negative && /\bspontaneous\b/i.test(askedSentence)) {
        const bySign = potentialVerdict(ofComplex);
        if (bySign) {
          const wanted = bySign.verdict === 'yes' ? 'spontaneous' : negative;
          return foldedPlain(item.answer) === wanted ? { status: 'confirmed', exercise }
            : { status: 'key-differs', exercise, detail: `source ${unit.id} answers ${JSON.stringify(bySign.clause.trim().slice(0, 120))}, ${wanted} by the sign of its potential; page keys ${JSON.stringify(item.answer)}` };
        }
      }
    }
    // Two questions in one stem, each answered by a yes or a no that opens
    // its sentence — "In general, can we predict …? Can we predict … if the
    // reaction is known to be an elementary reaction?" → "No. In general, …
    // Yes. If the reaction is …" (12.6): one yes/no item per question, each
    // closing with the question it asks, and held to THAT question's reply.
    if (yesNo.length === 2 && yesNo.includes('yes') && yesNo.includes('no')) {
      const { questions, replies } = questionReplies(unit.answer, unit.partText ?? unit.stem) ?? {};
      if (questions) {
        const asked = askedQuestionOf(questions, askedClosing(item.question));
        if (asked === -1) {
          return { status: 'key-differs', exercise, detail: `source ${unit.id} answers ${questions.length} questions, each with a yes or a no (${JSON.stringify(unit.answer.slice(0, 100))}); the item's closing must ask one of them in its own words ("Can the effect be predicted if the reaction is known to be an elementary reaction?")` };
        }
        return foldedPlain(item.answer) === replies[asked] ? { status: 'confirmed', exercise }
          : { status: 'key-differs', exercise, detail: `source ${unit.id} answers its question ${JSON.stringify(questions[asked].slice(0, 80))} "${replies[asked]}"; page keys ${JSON.stringify(item.answer)}` };
      }
    }
    // A step the answer names by a Roman numeral where the stem numbers its
    // steps in figures — "Step 1: … Step 2: … Step 3: …" → "Step II is the
    // rate-determining step." (12.6's AP question), options "Step 1",
    // "Step 2", "Step 3": the numeral names the stem's step of that number.
    // Read in the answer's opening sentence only, and only for a step.
    const steps = item.options.map((option) => /^\s*step\s+(\d+)\s*$/i.exec(option)?.[1]);
    if (steps.length >= 2 && steps.every(Boolean)) {
      const opening = unit.answer.split(/(?<=[.!?])\s+/)[0];
      const roman = /\b[Ss]tep\s+(VIII|VII|VI|IV|IX|V|III|II|I|X)\b/.exec(opening);
      const value = roman ? ROMAN_STEPS.indexOf(roman[1]) + 1 : 0;
      if (value && steps.includes(String(value)) && new RegExp(`\\bStep\\s+${value}\\b`).test(unit.stem) && !/\bsteps?\s+\d/i.test(opening)) {
        const wanted = item.options[steps.indexOf(String(value))];
        return compact(wanted) === compact(item.answer) ? { status: 'confirmed', exercise }
          : { status: 'key-differs', exercise, detail: `source ${unit.id} answers ${JSON.stringify(opening)}, step ${roman[1]} — the stem's ${JSON.stringify(wanted)}; page keys ${JSON.stringify(item.answer)}` };
      }
    }
    // Options that are each a comparison with a number — "> 1", "< 1", "≈ 1"
    // under "Is K_c > 1, < 1, or ≈ 1?", or "$K_c$ ≈ 0.01", "$K_c$ ≈ 10"
    // (13.2) — read as a sign and a value, which fold to one bare numeral as
    // words: the key is the option that is the FIRST comparison the answer
    // prints. "K _c = [Ag⁺][Cl⁻] < 1. …" is "< 1"; "… ) > 1 because PbCl₂ is
    // insoluble and … (<1 M)" is "> 1" — the later one is the reason's.
    const comparisonOf = (text) => {
      const match = /([<>≈≤≥])\s*(\d+(?:\.\d+)?)/.exec(String(text ?? '').replace(/\$[^$]*\$/g, ' '));
      return match ? `${match[1]}${Number(match[2])}` : null;
    };
    const compared = item.options.map((option) => (/^\s*(?:\$[^$]*\$|[KQ]\s*_?\s*\{?[A-Za-z]{0,3}\}?)?\s*[<>≈≤≥]\s*\d+(?:\.\d+)?\s*$/.test(option) ? comparisonOf(option) : null));
    if (compared.length >= 2 && compared.every(Boolean) && new Set(compared).size === compared.length) {
      const first = comparisonOf(said);
      const at = first ? compared.indexOf(first) : -1;
      const keyAt = item.options.findIndex((option) => option.trim() === String(item.answer).trim());
      if (at !== -1 && at === keyAt) return { status: 'confirmed', exercise };
      return { status: 'key-differs', exercise, detail: `source ${unit.id} answers ${JSON.stringify(said.slice(0, 120))}, whose first comparison is ${at === -1 ? 'none of the options' : `the option ${JSON.stringify(item.options[at])}`}; page keys ${JSON.stringify(item.answer)}` };
    }
    // A yes-or-no question "Is X a Y …?" answered by a sentence that says so
    // with no yes or no — "Is NO a catalyst for the decomposition? Explain
    // your answer." → "NO is a catalyst for the same reason as in part (a)."
    // (12.7): yes where the answer says "X is a Y", no where "X is not a Y".
    const isAsked = /\bIs\s+([^?.]{1,40}?)\s+(an?|the)\s+([a-z]+)\b[^?]*\?/.exec(String(unit.stem ?? ''));
    if (isAsked && yesNo.length === 2 && yesNo.includes('yes') && yesNo.includes('no') && !/^\s*(?:yes|no)\s*[.,;:!]/i.test(said)) {
      // (A reply opens "No." or "No,": "NO is a catalyst" names nitric oxide.)
      const [, subject, article, noun] = isAsked.map((part) => foldedPlain(part ?? ''));
      const text = ` ${foldedPlain(said)} `;
      const wanted = text.includes(` ${subject} is not ${article} ${noun} `) ? 'no' : text.includes(` ${subject} is ${article} ${noun} `) ? 'yes' : null;
      if (wanted) {
        return foldedPlain(item.answer) === wanted ? { status: 'confirmed', exercise }
          : { status: 'key-differs', exercise, detail: `source ${unit.id} answers ${JSON.stringify(said.slice(0, 120))}, which says ${subject} is ${wanted === 'no' ? 'not ' : ''}${article} ${noun}; page keys ${JSON.stringify(item.answer)}` };
      }
    }
    // Options that are the figure's panel letters, "(a)", "(b)", under an
    // answer that names both — "E _a = 80 kJ for (a) and 70 kJ for (b), so
    // diagram (b) depicts the catalyzed reaction." (12.7's Check Your
    // Learning, "Which diagram corresponds to the catalyzed reaction?"): the
    // key is the letter of the one clause that names one letter and shares
    // the most words with the item's closing.
    const panelLetters = item.options.map((option) => /^\s*\(([a-z])\)\s*$/i.exec(option)?.[1].toLowerCase());
    if (panelLetters.length >= 2 && panelLetters.every(Boolean)) {
      const closingWords = new Set(foldedPlain(askedClosing(item.question)).split(' ').filter((word) => word.length >= 4));
      const clauses = said.split(/[,;.]\s+|\s+so\s+/)
        .map((clause) => ({ clause, letters: [...new Set([...clause.matchAll(/\(([a-z])\)/gi)].map((match) => match[1].toLowerCase()))].filter((letter) => panelLetters.includes(letter)) }))
        .filter((entry) => entry.letters.length === 1)
        .map((entry) => ({ letter: entry.letters[0], shared: foldedPlain(entry.clause).split(' ').filter((word) => closingWords.has(word)).length }));
      const top = Math.max(0, ...clauses.map((entry) => entry.shared));
      const best = new Set(clauses.filter((entry) => entry.shared === top && top > 0).map((entry) => entry.letter));
      if (best.size === 1) {
        const wanted = item.options[panelLetters.indexOf([...best][0])];
        return compact(wanted) === compact(item.answer) ? { status: 'confirmed', exercise }
          : { status: 'key-differs', exercise, detail: `source ${unit.id} answers ${JSON.stringify(said.slice(0, 140))}, whose clause on what the closing asks names ${wanted}; page keys ${JSON.stringify(item.answer)}` };
      }
    }
    // An option "nonX" beside the option "X" — spontaneous / nonspontaneous
    // (16.1, 16.3's printed 27) — is named by the answer's "not X" ("melting
    // is not spontaneous at either of them"), which then names no "X".
    let said1 = ` ${foldedPlain(said)} `;
    for (const option of item.options) {
      const negated = /^non-?\s?([a-z]{4,})$/.exec(foldedPlain(option).trim());
      if (negated && item.options.some((other) => foldedPlain(other).trim() === negated[1])) {
        said1 = said1.split(` not ${negated[1]} `).join(` ${foldedPlain(option).trim()} `);
      }
    }
    let named = optionsNamedIn(said1, item.options);
    // An element the answer prints as its formula and the options name in
    // words: "The limiting reactant is Cl2." to the stem's "sodium" or
    // "diatomic chlorine" (4.4) — the option that holds the element's name.
    if (named.length === 0) {
      const symbols = [...said.matchAll(/(?<![A-Za-z])([A-Z][a-z]?)(?:\s*_?\s*\d+)?(?![A-Za-z])/g)].map((match) => match[1]);
      const names = [...ELEMENT_BY_NAME].filter(([, symbol]) => symbols.includes(symbol)).map(([name]) => name);
      const holding = item.options.filter((option) => names.some((name) => ` ${foldedPlain(option)} `.includes(` ${name} `)));
      if (names.length === 1 && holding.length === 1) named = holding;
    }
    if (named.length === 0) named = optionsNamedThrough(aliases, said1, item.options);
    // An option the answer prints in the plural ("(b) and (c) are σ bonds",
    // 8.1, against the option "σ bond"): the option's last word plus s.
    const pluralNamed = (text) => {
      const plurals = item.options.map((option) => `${option}s`);
      const hit = optionsNamedIn(text, plurals);
      return hit.map((plural) => item.options[plurals.indexOf(plural)]);
    };
    if (named.length === 0) named = pluralNamed(said1);
    // One word the source misspells by a letter — "homogenous" for the
    // stem's "homogeneous" (13.2's [16], an erratum, no deviation): the one
    // option of six letters or more a single edit away.
    if (named.length === 0 && /^[a-z]{6,}$/.test(foldedPlain(said).trim())) {
      const word = foldedPlain(said).trim();
      const near = item.options.filter((option) => /^[a-z]{6,}$/.test(foldedPlain(option)) && editDistance(word, foldedPlain(option)) === 1);
      if (near.length === 1) named = near;
    }
    // An option the stem prints with the word that joins it to what it is
    // compared with — "greater than, less than, or equal to that of the
    // atmosphere outside the balloon" — answered by the comparison alone
    // ("equal", 9.5's hot-air balloon): the one option that is that word and
    // its joining word.
    if (named.length === 0) {
      const bare = item.options.map((option) => option.replace(/\s+(?:to|than|as|with)\s*$/i, ''));
      const hit = optionsNamedIn(said1, bare).filter((option) => bare.indexOf(option) === bare.lastIndexOf(option));
      if (hit.length === 1 && bare[bare.indexOf(hit[0])] !== item.options[bare.indexOf(hit[0])]) named = [item.options[bare.indexOf(hit[0])]];
    }
    // One sentence over several letters — "(a) is a π bond … while (b) and
    // (c) are σ bonds that overlap along the axis." (8.1): a part whose own
    // segment is only a joining word ("and") says what the next part's says.
    if (named.length === 0 && unit.label && /^(?:and|or|both|as well as)$/.test(foldedPlain(unit.answer))) {
      const siblings = units.filter((other) => other.group === unit.group && other.label > unit.label).sort((a, b) => a.label.localeCompare(b.label));
      for (const sibling of siblings) {
        const text = ` ${foldedPlain(sibling.answer)} `;
        const next = optionsNamedIn(text, item.options).length ? optionsNamedIn(text, item.options) : pluralNamed(text);
        if (next.length) { named = next; break; }
        if (!/^(?:and|or|both|as well as)$/.test(foldedPlain(sibling.answer))) break;
      }
    }
    // A choice the answer says FIRST, as a sentence of its own, before the
    // reason — "ICl. ICl and Br₂ have similar masses …" (10.1's Check Your
    // Learning; the row "a choice from the stem's set with a reason"): the
    // reason names the other options too, so the choice is the one the
    // opening sentence names, and nothing else. The choice may close with a
    // semicolon instead ("H _2 O; NH _3 is a base and water is neutral, …",
    // 14.3's printed 16(b)): the clause before it is the opening.
    if (named.length > 1 && said === unit.answer) {
      const opening = unit.answer.split(/(?<=[.!?])\s+(?=[A-Z0-9−–-])|\s*;\s+/)[0].replace(/[.!?]\s*$/, '').trim();
      const openingFormula = chemCanon(opening, 'formula');
      const hit = formulas.every(Boolean) && openingFormula
        ? item.options.filter((option, at) => formulas[at] === openingFormula)
        : optionsNamedIn(` ${foldedPlain(opening)} `, item.options);
      if (opening !== unit.answer.trim() && hit.length === 1) named = hit;
    }
    // …or a formula the answer OPENS with, the reason running on in the same
    // sentence — "C _3 H _7 OH( l ) as it is a larger molecule …", "C _2 H
    // _5 OH( g ) as it is in the gaseous state." (16.2's printed 15(a),
    // (b)): options that differ only by a subscript or a state symbol fold
    // to one word run, so the choice is the one option whose characters —
    // subscripts and state included — are a whole leading run of the
    // answer's words.
    if (named.length > 1 && said === unit.answer && item.options.every((option) => chemCanon(option.replace(/\*/g, ''), 'formula'))) {
      const chars = (text) => formulaChars(String(text).replace(/\*/g, ''));
      const words = unit.answer.trim().split(/\s+/);
      // The run must close on the word that opens the reason ("as",
      // "since", "because"): "CO and N₂ are both diatomic …" (10.1's
      // Example 3) opens with a formula too, and is no choice.
      const leading = new Set(words.map((_, at) => (/^(?:as|since|because)$/i.test(words[at + 1] ?? '') ? chars(words.slice(0, at + 1).join(' ')) : null)).filter(Boolean));
      const hit = item.options.filter((option) => leading.has(chars(option)));
      if (hit.length === 1) named = hit;
    }
    // A choice among values the stem offers, answered by weighing each —
    // "Would you expect … to be 28 kJ/mol, 9.8 kJ/mol, or −8.4 kJ/mol?
    // Discuss the plausibility of each …" → "… A value of 28 kJ/mol would
    // seem reasonable. A value of −8.4 kJ/mol would indicate …, which is
    // clearly implausible." (10.3): the choice is the one option named by
    // the one sentence that calls it reasonable or plausible.
    if (named.length > 1 && said === unit.answer) {
      const judged = unit.answer.split(/(?<=[.!?])\s+/)
        .filter((sentence) => /\b(?:reasonable|plausible)\b/i.test(sentence) && !/\b(?:implausible|unreasonable|not)\b/i.test(sentence))
        .map((sentence) => optionsNamedIn(` ${foldedPlain(sentence)} `, item.options))
        .filter((hit) => hit.length === 1);
      if (judged.length === 1) named = judged[0];
    }
    // A choice the answer states as the subject of the stem's own predicate —
    // "Which is the stronger acid, H₂SO₄ or H₂SeO₄? Why?" → "As H₂SO₄ and
    // H₂SeO₄ are both oxyacids … As sulfur is more electronegative than
    // selenium, H₂SO₄ is the stronger acid." (18.9; the row
    // `choice-with-reason`): the reason names both, so the choice is the one
    // option printed directly before "is the stronger acid". Stated of two
    // options, or of none, the answer stays no one choice.
    if (named.length > 1 && said === unit.answer) {
      const choice = optionAsPredicateSubject(unit.stem, unit.answer, item.options);
      if (choice) named = [choice];
    }
    if (named.length === 1 && compact(named[0]) === compact(item.answer)) return { status: 'confirmed', exercise };
    if (named.length === 0) return { status: 'prose-key', exercise };
    return {
      status: 'key-differs',
      exercise,
      // (A worked Solution's prose names several options as it reasons: the
      // check's gate reads this verdict as no reading at all.)
      ...(named.length > 1 ? { severalNamed: true } : {}),
      detail: named.length > 1
        ? `source ${unit.id} answers ${JSON.stringify(unit.answer.slice(0, 140))}, which names more than one of the options (${named.join(', ')}) — the answer is not one choice; page keys ${JSON.stringify(item.answer)}`
        : `source ${unit.id} answers ${JSON.stringify(unit.answer.slice(0, 140))}; page keys ${JSON.stringify(item.answer)}`,
    };
  }
  if (item.type === 'fillin') {
    // A change in an ICE table, an expression in x (13.4's [11] and Example
    // 1's Check Your Learning): one plain fill-in per blank, its closing
    // naming the species ("Enter the change for SO₃ in terms of x."), held to
    // THAT blank's change — never to a sibling blank's, and never to an
    // entry the stem gives.
    const ice = iceRow(unit.partText ?? unit.stem, unit.answer);
    if (ice) {
      const asked = askedChange(ice, askedClosing(item.question));
      const typed = changeInX(item.answer);
      const differs = { status: 'key-differs', exercise };
      if (!asked) return { ...differs, detail: `source ${unit.id} is a row of changes in an ICE table (${JSON.stringify(unit.answer.slice(0, 80))}); the item's closing must name the one species whose blank it asks ("Enter the change for SO₃ in terms of x.")` };
      if (asked.given) return { ...differs, detail: `the change the closing asks is given in source ${unit.id}'s own row — no blank; the item asks nothing` };
      // The given entry the stem states in words ("The change for O₂ is
      // $+x$.", the row a table above the items) must be the row's own: its
      // species a given column, its change the one printed there.
      const stated = statedChange(item.question);
      const givenColumns = ice.filter((column) => column.given);
      if (givenColumns.length && !stated) return { ...differs, detail: `the stem must state the given entry of source ${unit.id}'s row in words ("The change for O₂ is $+x$.")` };
      if (stated && !givenColumns.some((column) => column.species === stated.species && stated.change !== null && Math.abs(column.change - stated.change) < 1e-9)) {
        return { ...differs, detail: `the stem states a given entry source ${unit.id}'s row does not print (${givenColumns.map((column) => `${column.species} ${column.change}x`).join(', ')})` };
      }
      if (typed === null || Math.abs(typed - asked.change) > 1e-9) return { ...differs, detail: `fill-in keys ${JSON.stringify(item.answer)} for the blank its closing names, whose change source ${unit.id} prints as ${asked.change}x` };
      return { status: 'confirmed', exercise };
    }
    // A University Physics unit: its own reading of the quantity asked, a
    // value read off a graph (`reading:`, below) aside.
    if (unit.measured !== undefined && !/(?:^|\s)reading:/.test(String(item.form || ''))) return judgeMeasuredFillin(item, unit, exercise, file);
    const key = keyNumeral(item.answer);
    if (!key) return { status: 'symbolic', exercise };
    // (`prints`: the source's own numbers for what the closing asks, for `correctedAcceptFault`.)
    const singly = (numerals) => numerals.map((numeral) => [numeral]);
    // A value read off a graph (`reading:<division>`, 9.2's syringe): the
    // key is what the figure's plotted data give, not the source's print —
    // "about 17–18 mL" is a reading, and so is every response within two
    // tenths of the axis's division. The source's answer is held to the
    // same interval the learner is: every number it prints is a response
    // the item grades correct. One that falls outside is a source defect
    // (an erratum and a disclosed deviation), never a wider interval.
    const reading = /(?:^|\s)reading:(\d+(?:\.\d+)?|\.\d+)(?:\s|$)/.exec(String(item.form || ''));
    if (reading) {
      const division = readNumeral(reading[1]);
      // One reading per lettered diagram — "E _a = 80 kJ for (a) and 70 kJ
      // for (b)" (12.7's Check Your Learning) — under a closing that names
      // one ("Enter the activation energy of the first step of diagram (a)
      // in kJ."): held to that diagram's reading alone.
      const perDiagram = [...unit.answer.matchAll(/(\d+(?:\.\d+)?)\s*[A-Za-z]*\s+for\s+\(([a-z])\)/g)];
      if (perDiagram.length >= 2 && new Set(perDiagram.map((match) => match[2])).size === perDiagram.length) {
        const asked = /\(([a-z])\)/.exec(askedClosing(item.question))?.[1];
        const own = perDiagram.find((match) => match[2] === asked);
        if (!own) {
          return { status: 'key-differs', exercise, detail: `source ${unit.id} answers one reading per diagram (${perDiagram.map((match) => `${match[1]} for (${match[2]})`).join(', ')}); the item's closing must name the diagram it asks ("… of diagram (a) in kJ.")` };
        }
        return withinReading(readNumeral(own[1]), key, division) ? { status: 'confirmed', exercise }
          : { status: 'key-differs', exercise, detail: `fillin keys the reading ${JSON.stringify(item.answer)} (${reading[0].trim()}) for diagram (${asked}), which source ${unit.id} answers ${own[1]}` };
      }
      const printed = (readingInAskedUnit(unit.answer, item.question).replace(/(\d)\s*[\u2013\u2212-]\s*(?=\d)/g, '$1 ').match(/\d+(?:\.\d+)?/g) || []).map((text) => readNumeral(text));
      if (!printed.length) {
        return { status: 'key-differs', exercise, detail: `fillin declares ${reading[0].trim()}, but source ${unit.id} answers ${JSON.stringify(unit.answer.slice(0, 140))}, which prints no number to hold the reading to` };
      }
      const outside = printed.filter((numeral) => !withinReading(numeral, key, division));
      return outside.length === 0 ? { status: 'confirmed', exercise }
        : { status: 'key-differs', exercise, detail: `fillin keys the reading ${JSON.stringify(item.answer)} (${reading[0].trim()}: two tenths of the division either side), but source ${unit.id} answers ${JSON.stringify(unit.answer.slice(0, 140))}, outside it` };
    }
    // An order (12.3, 12.4), under a closing that asks one ("Enter the order
    // with respect to NO.", "Enter the overall order of the reaction as a
    // number."): held to the order the answer states for THAT species, or
    // the overall order — said in words ("second order in NO"), or as
    // "order in NO = 2". An answer that states one order with no species
    // ("The reaction is first order.") answers any order its item asks;
    // the overall order is also the sum of the orders of a rate law the
    // answer prints.
    // The added "Enter …" sentence where the source's own last sentence runs into it ("… from the following data: Enter …").
    const enterSentence = /\bEnter\b[^.?!]*[.?!]?\s*$/.exec(askedClosing(item.question))?.[0] ?? askedClosing(item.question);
    const orderAsked = askedOrderSpecies(enterSentence);
    const orders = orderAsked === undefined ? [] : answerOrders(unit.answer);
    if (orders.length) {
      const value = Number(`${key.negative ? '-' : ''}${key.mantissa}e${key.exponent}`);
      const law = sourceRateLaws(unit.answer)[0];
      const sum = law ? law.canon.split(' ').slice(1).reduce((total, factor) => total + Number(factor.split('^')[1]), 0) : null;
      const bySpecies = orders.filter((entry) => entry.species !== null);
      const overall = orders.filter((entry) => entry.species === null);
      let held;
      if (orderAsked === null) held = overall.length ? overall.map((entry) => entry.value) : sum !== null ? [sum] : bySpecies.length === 1 ? [bySpecies[0].value] : [];
      else {
        held = bySpecies.filter((entry) => entry.species === orderAsked).map((entry) => entry.value);
        if (!held.length && !bySpecies.length && overall.length === 1) held = [overall[0].value];
      }
      if (!held.length) {
        return { status: 'key-differs', exercise, detail: `source ${unit.id} states the orders ${JSON.stringify(unit.answer.slice(0, 120))}; the item's closing sentence must name the one it keys ("Enter the order with respect to NO.", "Enter the overall order of the reaction as a number.")` };
      }
      return held.includes(value) ? { status: 'confirmed', exercise }
        : { status: 'key-differs', exercise, detail: `fillin keys the order ${JSON.stringify(item.answer)}, which source ${unit.id} states as ${held.join(' or ')} (${JSON.stringify(unit.answer.slice(0, 120))})` };
    }
    // A rate constant (12.3, 12.4), under a closing that asks for it: held to
    // the number the answer prints after "k =", never an order or a datum
    // beside it ("rate = k [NOCl]^{2} ; k = 8.0 × 10^{−8} L/mol/h; second order").
    const constants = /\brate constant\b/i.test(enterSentence) ? rateConstants(unit.answer) : [];
    if (constants.length) {
      const same = constants.filter((numeral) => sameNumeral(numeral, key));
      const figures = String(item.form || '').match(/(?:^|\s)sig-figs:(\d)(?:\s|$)/);
      const rounded = same.length ? null : constants.find((numeral) => sameToFewerFigures(numeral, key, figures ? Number(figures[1]) : null));
      if (rounded) return { status: 'figures-differ', exercise, detail: `fillin keys the rate constant ${JSON.stringify(item.answer)}, which source ${unit.id} prints as ${JSON.stringify(rounded.printed)} — the same number to other figures` };
      if (!same.length) return { status: 'key-differs', exercise, prints: singly(constants), detail: `fillin keys the rate constant ${JSON.stringify(item.answer)}, which source ${unit.id} prints as ${constants.map((numeral) => numeral.printed).join(' or ')}` };
      if (figures && !same.some((numeral) => numeral.sigMin <= Number(figures[1]) && Number(figures[1]) <= numeral.sigMax)) {
        return { status: 'figures-differ', exercise, detail: `fillin declares sig-figs:${figures[1]}, but source ${unit.id} prints ${JSON.stringify(same[0].printed)}` };
      }
      return { status: 'confirmed', exercise };
    }
    // A table as the answer (12.4's nitroglycerine: an initial concentration
    // and its rate constant per row, the constant printed "k × 10³"): the
    // item whose closing names a row's first value ("… with an initial
    // concentration of 4.88 mol/L, in s⁻¹.") is held to that row's quantity.
    const rows = labelledQuantities(unit.answer).filter((entry) => entry.row !== undefined);
    if (rows.length) {
      const asked = askedQuantity(rows, askedClosing(item.question));
      if (!asked) return { status: 'key-differs', exercise, detail: `source ${unit.id} answers with a table of ${rows.length} rows (${JSON.stringify(unit.answer.slice(0, 100))}); the item's closing sentence must name the row it keys by its first column's value` };
      if (!sameNumeral(asked.numeral, key)) return { status: 'key-differs', exercise, prints: singly([asked.numeral]), detail: `fillin keys ${JSON.stringify(item.answer)} for the row ${JSON.stringify(asked.printed)}, whose quantity is ${asked.numeral.printed}` };
      // A pH per listed point (14.7): its count is its decimal places, as
      // any logarithm's below — 7.00 under decimal-places:2 is refused where
      // the source prints 7.
      const rowPlaces = String(item.form || '').match(/(?:^|\s)decimal-places:(\d)(?:\s|$)/);
      if (rowPlaces && -asked.numeral.exponent !== Number(rowPlaces[1])) {
        return { status: 'figures-differ', exercise, detail: `fillin declares decimal-places:${rowPlaces[1]}, but source ${unit.id} prints ${JSON.stringify(asked.printed)}, which shows ${Math.max(0, -asked.numeral.exponent)} decimal place(s)` };
      }
      const figures = String(item.form || '').match(/(?:^|\s)sig-figs:(\d)(?:\s|$)/);
      if (figures && !(asked.numeral.sigMin <= Number(figures[1]) && Number(figures[1]) <= asked.numeral.sigMax)) {
        return { status: 'figures-differ', exercise, detail: `fillin declares sig-figs:${figures[1]}, but source ${unit.id} prints ${JSON.stringify(asked.printed)}` };
      }
      return { status: 'confirmed', exercise };
    }
    // A bond order (8.4): held to the number the answer prints after "bond
    // order" — never a subscript of the species ("H₂ bond order = 1" keys 1,
    // not 2) — and, where the answer gives several species' orders, to the
    // species its closing sentence names ("Enter the bond order of H₂⁺.").
    if (/\bbond order\b/i.test(askedClosing(item.question))) {
      const orders = bondOrders(unit.answer);
      if (orders.length) {
        const species = /\bbond order of\s+(.+?)\s*\.?\s*$/i.exec(askedClosing(item.question));
        const canon = species ? chemCanon(species[1], 'formula') : null;
        const held = orders.length === 1 && !canon ? orders : orders.filter((entry) => entry.canon === canon);
        if (!held.length) {
          return { status: 'key-differs', exercise, detail: `source ${unit.id} gives ${orders.length} bond orders (${JSON.stringify(unit.answer.slice(0, 100))}); the item's closing sentence must name the species it keys ("Enter the bond order of H₂⁺.")${canon ? `, and source ${unit.id} gives none for ${species[1]}` : ''}` };
        }
        return held.some((entry) => sameNumeral(entry.numeral, key)) ? { status: 'confirmed', exercise }
          : { status: 'key-differs', exercise, detail: `fillin keys ${JSON.stringify(item.answer)} for the bond order of ${held[0].printed}, which source ${unit.id} gives as ${held[0].numeral.printed}` };
      }
    }
    // What the fill-in is held to: the sentence of the element its closing
    // sentence names, where the answer speaks of two in turn (6.4's cobalt
    // and iodine), with the labels that are no numbers taken out — a
    // subshell's shell number ("The five degenerate 3d orbitals", 6.3) and
    // an old group label ("15 (5A)", 6.5).
    // …and the clause of the one temperature it names, where the answer
    // speaks of several (`temperatureClause`, 16.3's Example 16.4 Check
    // Your Learning).
    // …or of the one reaction it names (`reactionClause`, 17.3's Example 2
    // Check Your Learning).
    const said = numbersOnly(elementSegment(temperatureClause(unit.answer, askedClosing(item.question))
      ?? reactionClause(unit.answer, unit.stem, askedClosing(item.question))
      ?? complexClause(unit.answer, unit.stem, askedClosing(item.question)) ?? unit.answer, askedClosing(item.question)));
    // Several counts to one part, each after a letter label ("x. 2, y. 2,
    // z. 2", 6.3's three orbitals): the item whose closing sentence names
    // one label ("Enter the number for the orbital of type (x).") is held to
    // that label's number.
    const lettered = [...said.matchAll(/(?:^|[,;]\s*)([a-z])\.\s+([−–-]?\d+(?:\.\d+)?)(?=\s*(?:[,;]|$))/g)].map((match) => ({ label: match[1], numeral: printedNumerals(match[2])[0] }));
    if (new Set(lettered.map((entry) => entry.label)).size >= 2) {
      const asked = [...new Set([...askedClosing(item.question).matchAll(/\(([a-z])\)/g)].map((match) => match[1]))].filter((label) => lettered.some((entry) => entry.label === label));
      if (asked.length !== 1) {
        return { status: 'key-differs', exercise, detail: `source ${unit.id} answers one number per label (${JSON.stringify(said.slice(0, 80))}); the item's closing sentence must name the one it keys ("Enter the number for the orbital of type (x).")` };
      }
      const held = lettered.find((entry) => entry.label === asked[0]);
      return sameNumeral(held.numeral, key) ? { status: 'confirmed', exercise }
        : { status: 'key-differs', exercise, prints: singly([held.numeral]), detail: `fillin keys ${JSON.stringify(item.answer)} for (${asked[0]}), which source ${unit.id} gives as ${held.numeral.printed} (${JSON.stringify(said.slice(0, 80))})` };
    }
    // A charge asked as a signed number ("Enter the charge as a signed
    // number, …") where the answer prints it only on an ion's symbol — "P:
    // [Ne]3s²3p³; P³⁻: [Ne]3s²3p⁶" under "Give the charge on the anion"
    // (7.1): the key is that superscript, sign and all, read sign-last as
    // the source prints it. Of several ions, the stem's "anion" or
    // "cation" names the sign. The digits of the configurations around it
    // are no charge.
    if (/\bcharge\b/i.test(askedClosing(item.question))) {
      const ions = [...String(unit.answer).matchAll(/(?<![A-Za-z])[A-Z][a-z]?(?:\s*_?\s*\d+)?\s*\^\s*\{?\s*(\d*)\s*([+−–-])\s*\}?/g)]
        .map((match) => Number(match[1] || 1) * (match[2] === '+' ? 1 : -1));
      const sign = /\banion\b/i.test(unit.stem) ? -1 : /\bcation\b/i.test(unit.stem) ? 1 : 0;
      const charges = [...new Set(ions.filter((charge) => !sign || Math.sign(charge) === sign))];
      if (charges.length) {
        const value = Number(`${key.negative ? '-' : ''}${key.mantissa}e${key.exponent}`);
        if (charges.length === 1 && charges[0] === value) return { status: 'confirmed', exercise };
        return { status: 'key-differs', exercise, detail: `fillin keys ${JSON.stringify(item.answer)} for the charge, which source ${unit.id} prints on its ion${charges.length > 1 ? 's' : ''} as ${charges.map((charge) => (charge > 0 ? `+${charge}` : `${charge}`)).join(' or ')} (${JSON.stringify(unit.answer.slice(0, 100))})${charges.length > 1 ? ' — the stem must say which ion' : ''}` };
      }
    }
    const printed = printedNumerals(said);
    // A formula mass asked for itself is the table's sum, exactly: the one
    // key of the book a tool can compute, so it is computed.
    const formula = elements ? massAsk(item.question, elements) : null;
    const table = formula ? molarMass(formula, elements) : null;
    if (table) {
      const sum = readNumeral(table.sum);
      if (!sameNumeral(sum, key) || sum.exponent !== key.exponent) {
        return {
          status: 'table-differs',
          exercise,
          detail: `fillin keys ${JSON.stringify(item.answer)} for the mass of ${formula}, which this book’s periodic table gives as ${table.sum} (node tools/verify/molar-mass.mjs ${JSON.stringify(formula)})`,
        };
      }
    }
    // A part answered with several NAMED numbers — "3 protons, 3 electrons,
    // 4 neutrons" — is carried as one item per number, and every one of
    // them is printed in the segment. The item whose closing sentence asks
    // for one by name ("Enter the number of neutrons.") is keyed with THAT
    // number: a swapped pair is a wrong key the printed-number test passes.
    // A count said after its name is the answer's own statement of it, and is
    // read before a number that only stands in front of the name: 2.3's iodine
    // anion, "a neutral iodine atom contains … 53 electrons … the number of
    // electrons is 54", confirmed the atom's 53 and refused the ion's 54
    // (`countsAfterName`; Derek, December 29, 2026).
    const after = countsAfterName(said);
    const named = [...said.matchAll(/([−–-]?\d[\d.,]*)\s+([a-z]{4,})/gi)]
      .map((match) => ({ numeral: printedNumerals(match[1])[0], name: match[2].toLowerCase().replace(/s$/, '') }))
      .filter((entry) => entry.numeral && !after.some(({ name }) => name === entry.name))
      .concat(after);
    const names = [...new Set(named.map((entry) => entry.name))];
    // …and ONE named count beside another quantity — "3.34 tanks (2.34 × 10⁴
    // L)" (9.3) — under a closing that asks for "the number of" it: the
    // item is held to the count, and the volume beside it is no key.
    // The sentence that asks: the question's last, unless that is a closing
    // the source shares among all its parts ("Note you are only looking at
    // the orbitals …", 6.3), which names no count of its own.
    const sentences = item.question.split(/(?<=[.?!:])\s+/);
    const sharedLast = unit.sharedClosing && sentences.length >= 2 && tightMember(sentences.at(-1)) === tightMember(unit.sharedClosing);
    const askSentence = (sharedLast ? sentences.at(-2) : sentences.at(-1)).toLowerCase();
    const countAsked = names.length === 1 && printed.length >= 2
      && new RegExp(`\\bnumber of ${names[0]}s?\\b`).test(askSentence);
    if (names.length >= 2 || countAsked) {
      const ask = askSentence;
      const asked = names.filter((name) => new RegExp(`\\b${name}s?\\b`).test(ask));
      if (asked.length === 1 && !named.some((entry) => entry.name === asked[0] && sameNumeral(entry.numeral, key))) {
        const given = named.filter((entry) => entry.name === asked[0]).map((entry) => entry.numeral.printed).join(' or ');
        return {
          status: 'key-differs',
          exercise,
          prints: singly(named.filter((entry) => entry.name === asked[0]).map((entry) => entry.numeral)),
          detail: `fillin keys ${JSON.stringify(item.answer)} for the ${asked[0]}s, which source ${unit.id} gives as ${given} (${JSON.stringify(unit.answer.slice(0, 100))})`,
        };
      }
    }
    // The same answer from other atomic masses (see ELEMENT_DATA_BOOKS).
    const allowance = /(?:^|\s)last-digit:[12](?:\s|$)/.test(String(item.form || ''));
    const declared = String(item.form || '').match(/(?:^|\s)sig-figs:(\d)(?:\s|$)/);
    // A calculation's count of figures is still the source's, set by the
    // data its stem gives. Where the stem gives no number at all, every
    // digit of the answer is the table's, and so is the count: a formula
    // mass (199.99 where the source prints 199.9976), a formula that is a
    // drawing, the mass of carbon in C₅H₁₂ (60.055 where the source, from
    // 12.01, prints 60.05). The blind solve is such a key's reader.
    // A logarithm (`decimal-places`) holds no atomic mass: a pH a unit or
    // two from the source's print is a wrong key or a misrounding, never a
    // register row (14.2's 6.5155 against the source's 6.5156).
    const logarithmKey = /(?:^|\s)decimal-places:/.test(String(item.form || ''));
    // …and an item no atomic mass enters is no row either: "A difference no
    // atomic mass causes is a correction, never a row" (playbook "A row is not
    // an attribution"; 15.1's printed 15(b) [Ca²⁺] in 0.00133 M KF, 27(b)'s
    // concentrations from a K_sp). A mass enters where the stem or the item
    // prints one (grams, a g/100 mL solubility, a molar mass, ppm by mass),
    // asks one, or prints no number at all (a formula mass).
    // (A stem with no number whose data are a constant fetched from an
    // appendix other than the periodic table — 27(b)'s K_sp from Appendix J
    // — is no formula mass.)
    // (`item.question` is unlinked: the link's path is read on the linked
    // stem, its text "Appendix G" on either.) Nor is a change of a state
    // function worked from tabulated standard values — 16.3's printed 21
    // ("Calculate ΔS° for the following changes: SnCl₄(l) ⟶ SnCl₄(g)") and
    // Example 16.5's Check Your Learning (the standard entropy change of
    // H₂ + C₂H₄ ⟶ C₂H₆), whose digits are Appendix G's, not a formula mass.
    // Nor is a potential fetched from a table of potentials — the page's own
    // ("Standard reduction potentials are in the table of selected standard
    // reduction potentials above.", 17.3) or Appendix L's — nor any value a
    // stem fetches from "the table of … above" that is not the periodic table.
    const thermoChange = /\b(?:entropy|enthalpy|free energy)\b|(?:Δ|\\Delta)\s*\{?\s*[SHG]\b/i;
    const potentialFetched = /\b(?:cell|electrode|reduction|oxidation|half-cell) potentials?\b|\bE\s*(?:°|\^\s*\{?\s*(?:°|\\circ))/i;
    const pageTable = /\bthe table of (?![^.]*\bperiodic\b)[^.]*\babove\b/i;
    const fetchesConstant = /\/appendices\/[c-m]-/.test(String(linkedItem.question))
      || /\bAppendix [C-M]\b/.test(`${item.question} ${unit.stem ?? ''}`)
      || thermoChange.test(`${item.question} ${unit.stem ?? ''}`)
      || potentialFetched.test(`${item.question} ${unit.stem ?? ''}`)
      || pageTable.test(item.question);
    // …and a stem that prints every mass its key uses (a nuclide's mass in
    // amu: 21.1's ¹⁹₉F) fetches none from the table either (`stemPrintsEveryMass`).
    const everyMassGiven = stemPrintsEveryMass(item.question);
    const massEnters = !everyMassGiven && (MASS_ENTERS.test(`${item.question} ${unit.stem ?? ''}`) || (statesNoNumber(item.question) && !fetchesConstant));
    // A key near the print on an item no atomic mass enters is refused with
    // what clears it (playbook "A row is not an attribution").
    const nearUnmassed = (numerals) => {
      const near = elements && allowance && !logarithmKey && !massEnters ? dataDifference(key, numerals) : null;
      return near && {
        status: 'key-differs',
        exercise,
        prints: singly(numerals),
        detail: everyMassGiven
          ? `fillin keys ${JSON.stringify(item.answer)}, ${near.units} unit(s) from the ${JSON.stringify(near.numeral.printed)} source ${unit.id} prints, on an item whose stem prints every mass the key uses (a nuclide's mass in amu, and the page's constants): no atomic mass of this book's table enters, so this is a CORRECTION, never a row of ${DATA_REGISTER} and never the atomic-masses paragraph. List the key in DISCLOSED_DEVIATIONS (kind "key") with its erratum and give the item its Source note, or key the source's print`
          : `fillin keys ${JSON.stringify(item.answer)}, ${near.units} unit(s) from the ${JSON.stringify(near.numeral.printed)} source ${unit.id} prints, on an item no atomic mass enters: a key fetched from another table is no row of ${DATA_REGISTER}. Key the source's print, or — where the page's table or a corrected appendix value gives another — list the key in DISCLOSED_DEVIATIONS with its erratum and give the item its Source note`,
      };
    };
    const dataDiffers = (numerals) => {
      const near = elements && allowance && !logarithmKey && massEnters ? dataDifference(key, numerals) : null;
      if (near && (table || statesNoNumber(item.question) || !declared || (near.numeral.sigMin <= Number(declared[1]) && Number(declared[1]) <= near.numeral.sigMax))) {
        return { status: 'data-differs', exercise, sourcePrint: near.numeral.printed, units: near.units, prints: singly(numerals) };
      }
      return null;
    };
    // One part answered in two units ("1310 J; 313 cal", 5.1): the page
    // carries one fill-in per unit, and each is held to the number printed
    // under the unit its closing sentence names — 313 under "Enter the heat
    // in joules." is refused, and so is an item whose closing names neither.
    const units = twoUnitAnswer(unit.answer, unit.stem);
    if (units.length) {
      const asked = closingUnit(item.question);
      if (!asked || !units.includes(asked)) {
        return { status: 'key-differs', exercise, detail: `source ${unit.id} answers in ${units.join(' and ')} (${JSON.stringify(unit.answer.slice(0, 100))}); the item's closing sentence must name the one it keys ("Enter the heat in joules.")${asked ? `, and it names ${asked}` : ''}` };
      }
      const under = answerUnits(unit.answer).filter((entry) => entry.unit === asked).map((entry) => entry.numeral);
      if (!under.some((numeral) => sameNumeral(numeral, key))) {
        return dataDiffers(under) ?? nearUnmassed(under)
          ?? { status: 'key-differs', exercise, prints: singly(under), detail: `fillin keys ${JSON.stringify(item.answer)} for the value in ${asked}, which source ${unit.id} gives as ${under.map((numeral) => numeral.printed).join(' or ')} (${JSON.stringify(unit.answer.slice(0, 100))})` };
      }
      const figures = String(item.form || '').match(/(?:^|\s)sig-figs:(\d)(?:\s|$)/);
      const same = under.filter((numeral) => sameNumeral(numeral, key));
      if (figures && !same.some((numeral) => numeral.sigMin <= Number(figures[1]) && Number(figures[1]) <= numeral.sigMax)) {
        return { status: 'figures-differ', exercise, detail: `fillin declares sig-figs:${figures[1]}, but source ${unit.id} prints ${JSON.stringify(same[0].printed)} in ${asked}` };
      }
      return { status: 'confirmed', exercise };
    }
    // A closing that names one unit of mass under an answer that prints the
    // value in another ("…How many pounds of fish is this? Enter the mass in
    // kilograms." over the source's "11 lb", 18.1's printed 9): the number
    // printed in pounds is no key for the kilograms (playbook `two-units`: a
    // closing names the one print's unit it keys).
    const askedMass = massUnitClosing(item.question);
    if (askedMass) {
      const other = massPrints(unit.answer).filter((entry) => entry.unit !== askedMass && sameNumeral(entry.numeral, key));
      if (other.length && !massPrints(unit.answer).some((entry) => entry.unit === askedMass && sameNumeral(entry.numeral, key))) {
        return { status: 'key-differs', exercise, detail: `fillin keys ${JSON.stringify(item.answer)} under a closing that asks the value in ${MASS_UNIT_NAMES[askedMass]}, but source ${unit.id} prints ${other[0].numeral.printed} in ${MASS_UNIT_NAMES[other[0].unit]} (${JSON.stringify(unit.answer.slice(0, 100))})` };
      }
    }
    // An oxidation state printed as the metal's ion ("Sc^{3+}"; "Fe^{2+} and
    // Fe^{3+}", 19.1's printed 25): the key is the ion's charge, signed;
    // of two, the closing must say which — "the lower" or "the higher".
    const keyValue = Number(`${key.negative ? '-' : ''}${key.mantissa}e${key.exponent}`);
    const ionStates = ionOxidationStates(said, item.question);
    if (ionStates) {
      const printedIons = JSON.stringify(unit.answer.slice(0, 100));
      if (ionStates.charges.length === 1) {
        return ionStates.charges[0] === keyValue ? { status: 'confirmed', exercise }
          : { status: 'key-differs', exercise, detail: `fillin keys ${JSON.stringify(item.answer)} for the oxidation state of ${ionStates.symbol}, which source ${unit.id} prints as its ion (${printedIons})` };
      }
      const which = /\b(lower|lowest)\b/i.test(item.question) ? 'lower' : /\b(higher|highest)\b/i.test(item.question) ? 'higher' : null;
      if (!which) {
        return { status: 'key-differs', exercise, detail: `source ${unit.id} prints ${ionStates.symbol} in ${ionStates.charges.length} oxidation states (${printedIons}); the item's question must say whether it asks the lower or the higher` };
      }
      const asked = which === 'lower' ? ionStates.charges[0] : ionStates.charges.at(-1);
      return asked === keyValue ? { status: 'confirmed', exercise }
        : { status: 'key-differs', exercise, detail: `fillin keys ${JSON.stringify(item.answer)} for the ${which} oxidation state of ${ionStates.symbol}, which source ${unit.id} prints as ${asked > 0 ? '+' : ''}${asked} (${printedIons})` };
    }
    // A count the answer states as none ("does not have any unpaired
    // electrons", 19.3's printed 45) under a closing asking the number of it.
    if (statedNone(said, askedClosing(item.question))) {
      return keyValue === 0 ? { status: 'confirmed', exercise }
        : { status: 'key-differs', exercise, detail: `fillin keys ${JSON.stringify(item.answer)} for a count source ${unit.id} states as none (${JSON.stringify(unit.answer.slice(0, 100))})` };
    }
    // An oxidation state per compound, each segment opening with its formula
    // ("SF _6 : S = 6+; …; KHS: S = 2−", 18.10): the item whose question
    // names KHS is held to KHS's −2 and to no other compound's number.
    const ownCompound =compoundOxidationState(unit.answer, item.question, unit.stem);
    if (ownCompound && !sameNumeral(ownCompound.numeral, key)) {
      return { status: 'key-differs', exercise, detail: `fillin keys ${JSON.stringify(item.answer)} for the oxidation state in ${ownCompound.formula}, which source ${unit.id} gives as ${ownCompound.numeral.printed} (${JSON.stringify(unit.answer.slice(0, 120))})` };
    }
    const held = ownCompound ? null : heldNumber(said, item.question, key);
    // A named amount is held to ITS number: "16.31 mol BaO₂, 2762 g BaO₂"
    // answers the moles asked with 16.31, and a key of 16.30 from this
    // book's masses is a data difference from that number and no other.
    if (held) {
      return dataDiffers(held.numerals) ?? nearUnmassed(held.numerals)
        ?? { status: 'key-differs', exercise, prints: singly(held.numerals), detail: `fillin keys ${JSON.stringify(item.answer)} for ${held.what}, which source ${unit.id} answers ${JSON.stringify(unit.answer.slice(0, 100))}` };
    }
    // A number printed with its sign after it ("N = 3−") is the signed number.
    // One such pair alone ("P = 3−", 18.8's printed (e), one part each) is
    // read so only where the item or its unit asks an oxidation state or
    // number — and there it is the only reading: the bare 3 of "3−" is no key.
    const lone = loneChargeStylePair(said, `${item.question} ${unit.stem ?? ''}`);
    const same = (ownCompound ? [ownCompound.numeral] : lone ? [lone.numeral] : [...printed, ...chargeStylePairs(said).map((entry) => entry.numeral)]).filter((numeral) => sameNumeral(numeral, key));
    if (!same.length) {
      // A count the source spells out: "(a) two; (b) three".
      const value = Number(`${key.negative ? '-' : ''}${key.mantissa}e${key.exponent}`);
      const spelled = numberWords(said);
      if (spelled.includes(value)) return { status: 'confirmed', exercise };
      // A fraction the source prints — "( 1 )/( 32 )" (16.2's printed 9, a
      // probability counted from microstates) — under a `decimal-or-fraction`
      // key written as the decimal that equals it EXACTLY (0.03125): the
      // fraction is the key. One the stem prints too (the "1/8" it compares
      // with) is a datum, never the answer.
      if (/(?:^|\s)decimal-or-fraction(?:\s|$)/.test(String(item.form || '')) && key.mantissa !== 0n) {
        const fractions = [...String(said).matchAll(/\(\s*(\d+)\s*\)\s*\/\s*\(\s*(\d+)\s*\)/g)]
          .map((match) => [BigInt(match[1]), BigInt(match[2])])
          .filter(([num, den]) => den > 0n && !new RegExp(`(?<![\\d.])\\(?\\s*${num}\\s*\\)?\\s*/?\\s*\\(?\\s*${den}(?![\\d.])`).test(String(unit.stem ?? '')));
        const scale = 10n ** BigInt(Math.max(0, -key.exponent));
        const keyed = key.mantissa * (key.exponent > 0 ? 10n ** BigInt(key.exponent) : 1n);
        if (!key.negative && fractions.some(([num, den]) => num * scale === keyed * den)) return { status: 'confirmed', exercise };
      }
      if (!printed.length && !spelled.length) return { status: 'unkeyed', exercise };
      const differs = dataDiffers(printed);
      if (differs) return differs;
      // An operand of a fraction the answer works through — the 1 and 2 of
      // "( ( 1 )/( 2 ) )^{0.04} = 0.973" (21.3's printed 15) — is no print of
      // the answer to other figures: 0.9715 is not "1" rounded.
      const operands = new Set([...String(said).matchAll(/\(\s*(\d+)\s*\)\s*\/\s*\(\s*(\d+)\s*\)/g)].flatMap((match) => [match[1], match[2]]));
      const rounded = printed.find((numeral) => !operands.has(String(numeral.printed).trim()) && sameToFewerFigures(numeral, key, declared ? Number(declared[1]) : null));
      if (rounded) {
        return { status: 'figures-differ', exercise, detail: `fillin keys ${JSON.stringify(item.answer)} (sig-figs:${declared[1]}), and source ${unit.id} prints ${JSON.stringify(rounded.printed)} — the same number to other figures, a figure-count correction` };
      }
      const unmassed = nearUnmassed(printed);
      if (unmassed) return unmassed;
      return {
        status: 'key-differs',
        exercise,
        prints: singly(printed),
        detail: `fillin keys ${JSON.stringify(item.answer)} but source ${unit.id} answers ${JSON.stringify(unit.answer.slice(0, 140))}`,
      };
    }
    // A logarithm's count is its decimal places: `14.40` under
    // decimal-places:2 is refused where the source prints 14.4.
    const places = String(item.form || '').match(/(?:^|\s)decimal-places:(\d)(?:\s|$)/);
    if (places && !same.some((numeral) => -numeral.exponent === Number(places[1]))) {
      return { status: 'figures-differ', exercise, detail: `fillin declares decimal-places:${places[1]}, but source ${unit.id} prints ${JSON.stringify(same[0].printed)}, which shows ${Math.max(0, -same[0].exponent)} decimal place(s)` };
    }
    const figures = String(item.form || '').match(/(?:^|\s)sig-figs:(\d)(?:\s|$)/);
    if (figures && !same.some((numeral) => numeral.sigMin <= Number(figures[1]) && Number(figures[1]) <= numeral.sigMax)) {
      const shown = same[0].sigMin === same[0].sigMax ? `${same[0].sigMin}` : `${same[0].sigMin}–${same[0].sigMax}`;
      return {
        status: 'figures-differ',
        exercise,
        detail: `fillin declares sig-figs:${figures[1]}, but source ${unit.id} prints ${JSON.stringify(same[0].printed)}, which shows ${shown} significant figure(s)`,
      };
    }
    return { status: 'confirmed', exercise };
  }
  // A drawing under the source's hedge ("There are several sets of answers;
  // one is:", 20.1's printed 1) takes the Sample-answer form — behind its
  // switch (`HEDGED_DRAWING_SAMPLE_FORM_ON`).
  if (HEDGED_DRAWING_SAMPLE_FORM_ON) {
    const hedged = hedgedDrawingWithoutSample(item, unit, units);
    if (hedged) return { status: 'key-differs', exercise, detail: hedged };
  }
  // An answer that is ONLY a drawing (a Lewis structure, an orbital
  // diagram): there are no words to hold the model answer to, so it is held
  // to the picture — the selfcheck shows the source's own image
  // (docs/subjects/chemistry.md "Figures"). Words beside an image are
  // judged as words; an image table is transcribed, not shown.
  // A part's own formula printed as the drawing's label ("SeF₆: [structure]";
  // "Cl₂BBCl₂: [structure]" for the part "Cl₂BBCl₂ (contains a B–B bond)",
  // 7.3) is no word of the answer: the drawing is.
  // Only a parenthesis after a space is a remark on the part; a formula's
  // own ("B(OH)₃", "B(CH₃)₃", 18.3's printed 29) is the formula's.
  const labelOnly = unit.partText && /:\s*$/.test(unit.answer) && tightMember(unit.answer.replace(/:\s*$/, '')) === tightMember(unit.partText.replace(/\s+\([^)]*\)/g, ''));
  if ((!unit.answer.trim() || labelOnly) && (unit.answerMedia || []).length) {
    const missing = answerDrawings(unit).filter((file) => !(item.figures || []).includes(file));
    // Words beside the source's image (a describing sentence, or 10.4's
    // second triple point the image does not circle, erratum 3292) are the
    // page's: `added` lets a `solution` deviation for the exercise count as
    // in use; a describing sentence needs none.
    const words = String(item.model ?? '').replace(/\{\{<\s*mediafigure\b[\s\S]*?\{\{<\s*\/mediafigure\s*>\}\}/g, ' ').replace(/\{\{<[^>]*>\}\}/g, ' ');
    return missing.length
      ? { status: 'key-differs', exercise, detail: `source ${unit.id} answers with a drawing (${missing.join(', ')}) that the selfcheck's model answer does not show` }
      : { status: 'confirmed', exercise, ...(/\p{L}{2,}/u.test(words) ? { added: true, describing: addedSentences(item.model, unit.answer, item.question) } : {}) };
  }
  // An answer that is an equation AND a drawing (20.1's printed 15: the
  // condensed equation, then its Lewis structures): the equation is the
  // `equation` text-in's key beside the drawing, so the self-check is held to
  // the source's image, as a drawing-only answer is, and its sentences
  // describe the drawing (playbook "Figures"). The verdict carries
  // `besideEquation`: `judgeSectionPage` refuses it where no `equation`
  // text-in of the page carries that part's equation. A model answer that
  // prints the equation itself is judged by its words, below.
  if (item.type === 'selfcheck' && (unit.answerMedia || []).length && equationsOnly(unit.answer)) {
    const words = String(item.model ?? '').replace(/\{\{<\s*mediafigure\b[\s\S]*?\{\{<\s*\/mediafigure\s*>\}\}/g, ' ').replace(/\{\{<[^>]*>\}\}/g, ' ');
    // (Any equation in the words — the source's, or another (15.2's printed
    // 78: a wrong one beside the drawing diverges) — is judged by its words.)
    if (!/⟶|→|⇌|->|<=>|\\(?:longrightarrow|rightarrow|rightleftharpoons)\b/.test(words)) {
      const missing = unit.answerMedia.filter((file) => !(item.figures || []).includes(file));
      return missing.length
        ? { status: 'key-differs', exercise, detail: `source ${unit.id} answers with a drawing (${missing.join(', ')}) beside its equation, which the selfcheck's model answer does not show` }
        : { status: 'confirmed', exercise, besideEquation: true, ...(/\p{L}{2,}/u.test(words) ? { added: true, describing: addedSentences(item.model, unit.answer, item.question) } : {}) };
    }
  }
  // A difference of two values, "( 4.63 J ) − ( −2.38 J ) = 7.00 J" (8.1's
  // Check Your Understanding 8.1), printed again at the figures the page keys
  // the two at: value for value, and right as it is printed.
  const difference = item.type === 'selfcheck' && unit.measured !== undefined && differenceStated(unit.measured, unit.stem);
  if (difference) {
    const ours = differenceSides(item.model);
    if (ours) {
      const pairs = [[difference.values[0], ours.values[0]], [difference.values[1], ours.values[1]], [difference.total, ours.total]];
      const amount = ({ numeral }) => Number(`${numeral.negative ? '-' : ''}${numeral.mantissa}e${numeral.exponent}`);
      const last = Math.min(...[...ours.values, ours.total].map(({ numeral }) => numeral.exponent));
      const wrong = pairs.find(([theirs, own]) => theirs.unit !== own.unit || !atOtherFigures(theirs.numeral, own.numeral, own.numeral.sigMax));
      const adds = Math.abs(amount(ours.values[1]) - amount(ours.values[0]) - amount(ours.total)) < 10 ** last / 2;
      return wrong || !adds
        ? { status: 'diverges', exercise, coverage: 0, detail: `the model answer's ${wrong ? wrong[1].numeral.printed : 'difference'} is not source ${unit.id}'s ${JSON.stringify(unit.answer.slice(0, 140))}${wrong ? '' : ' as it is printed'}` }
        : { status: 'reworded', exercise, coverage: 1, detail: 'the source’s difference, at the figures the page keys its two values at' };
    }
  }
  // ("same equilibrium points and types as in example", 8.4's Check Your
  // Understanding 8.10(b): the model answer says that and then which they are,
  // with no number the example's Solution does not print. Its sentences are the
  // page's, listed to be read against the example.)
  if (item.type === 'selfcheck' && unit.exampleAnswer && /\bsame\b.*\bas in (?:the )?example\b/i.test(unit.answer)
    && phraseCoverage(unit.answer.replace(/\s*\bas in (?:the )?example\b.*$/i, ''), item.model) >= 0.95) {
    const theirs = printedNumerals(texAsText(unit.exampleAnswer)).map((numeral) => ({ ...numeral, negative: false }));
    const foreign = printedNumerals(texAsText(item.model)).find((numeral) => !theirs.some((other) => sameNumeral(other, { ...numeral, negative: false })));
    if (foreign) return { status: 'diverges', exercise, coverage: 0, detail: `the model answer prints ${foreign.printed}, and source ${unit.id} answers ${JSON.stringify(unit.answer)}, whose Solution prints no such number` };
    return { status: 'reworded', exercise, coverage: 1, detail: 'the source’s "same … as in example", with the example’s own results', addedSentences: addedSentences(item.model, unit.answer, item.question) };
  }
  let judged = judgeSelfcheck(item, {
    checkQuestions: null,
    exercises: [{ id: unit.id, problem: item.question, solution: unit.answer, options: [] }],
  });
  // A model answer that carries the source's sentence with a WORD of it
  // changed — "…and so the less viscous the liquid" printed "…the more
  // viscous the liquid" (10.2, erratum 3288); "about 75 torr" printed "about
  // 55 torr" (10.4, 3293) — shares every word with the source, so its
  // coverage reads verbatim. The changed words ride on the verdict
  // (`swaps`): `checkCorpus` counts a `solution` deviation for the exercise
  // as in use, and reports a change no deviation discloses.
  if (judged.status === 'verbatim' || judged.status === 'reworded') {
    // …and a typo set right ("be" → "by", "weighted" → "weighed") or a part
    // named by its position, which needs no disclosure, still puts a filed
    // `solution` deviation in use (`edits`): 10.6's TlI answer, erratum 3300.
    // A sample-form model answer is read on its sample: the opening
    // sentence is the page's own, and beside it a changed state symbol in
    // the source's equation (14.1's [11]) is no hunk swappedWords reports.
    const { swaps = [], edits = [] } = /\bSample answer:/.test(String(item.model ?? '')) ? sampleChanges(unit.answer, item.model)
      : { swaps: swappedWords(item.model, unit.answer), edits: swappedWords(item.model, unit.answer, { all: true }) };
    if (swaps.length) judged = { ...judged, swaps };
    if (edits.length) judged = { ...judged, edits };
    // Beside a figure the source answers with as well as words (2.4's
    // "(a) ethanol" and its drawing; 7.3's "Eight electrons:" and its
    // symbol), the page's sentences describe the drawing: their own label.
    const added = addedSentences(item.model, unit.answer, item.question);
    const drawn = (unit.answerMedia || []).length > 0 && /\{\{<\s*mediafigure\b/.test(String(item.model ?? ''));
    // The FIRST added sentence describes the drawing; one after it is an
    // addition of its own (7.4's NF₃: the formal charges worked from it).
    if (added.length) {
      judged = drawn
        ? { ...judged, describing: added.slice(0, 1), ...(added.length > 1 ? { addedSentences: added.slice(1) } : {}) }
        : { ...judged, addedSentences: added };
    }
  }
  // A model answer that prints the source's equations in the book's print
  // ("Mg(OH)₂(s) + 2HClO₄(aq) ⟶ …" for the source's "Mg (OH) 2 ( s ) + 2
  // HClO 4 ( a q ) ⟶ …", 4.2) is read with both sides folded as the part
  // matcher folds them (`plain`): formulas, charges, and states then read alike.
  if (judged.status === 'diverges') {
    // …and its display math read as what it prints (`texAsText`): a source's
    // derivation set as `$$\begin{array}…\ce{…}…$$` (7.5's H–Cl cycle).
    const folded = judgeSelfcheck({ ...item, model: foldedPlain(texAsText(item.model)) }, {
      checkQuestions: null,
      exercises: [{ id: unit.id, problem: item.question, solution: foldedPlain(unit.answer), options: [] }],
    });
    // A sample read so keeps what it changes in the source's words (14.1's
    // [11], H₂O(aq) printed H₂O(l)): `sampleChanges`, as above.
    // A model read so that is not a sample keeps what it changes too: 17.3's
    // Example 2 Check Your Learning, its equations in `\ce{…}` with Br₂(aq)
    // for the source's Br₂(l) and Br₂(s) (a disclosed correction), read
    // verbatim with no change before (December 3, 2026). Only where the
    // source answers with a reaction (⟶); a derivation's numbers are read
    // below (`changedNumbers`).
    if (folded.status === 'verbatim' || folded.status === 'reworded') {
      judged = /\bSample answer:/.test(String(item.model ?? '')) || /[⟶→⇌]/.test(unit.answer) ? { ...folded, ...sampleChanges(unit.answer, item.model) } : folded;
    }
  }
  // A NUMBER of the source's answer the model answer does not carry is a
  // change like a word (`changedNumbers`): the word folds read "1.27" as
  // the words "1" and "27", so a result, a datum, or a molar mass changed in
  // a derivation (11.4's HgCl₂, 271.49 for the source's 271.496) read
  // verbatim, or as a swap of digit fragments.
  if (item.type === 'selfcheck' && (judged.status === 'verbatim' || judged.status === 'reworded')) {
    const numbers = changedNumbers(item.model, unit.answer);
    if (numbers.length) {
      const fragment = (side) => /^[\d\s]+$/.test(side);
      const kept = (judged.swaps ?? []).filter(([from, to]) => !(fragment(from) && fragment(to)));
      judged = { ...judged, swaps: [...kept, ...numbers], edits: [...(judged.edits ?? []).filter(([from, to]) => !(fragment(from) && fragment(to))), ...numbers] };
    }
  }
  // A cell schematic ("Mg ( s ) │ Mg^{2+} ( a q ) ║ Ni^{2+} ( a q ) │ Ni ( s )",
  // 17.2): no answer form reads one, so it is a selfcheck whose model answer
  // is the source's schematic. Its words are a handful of symbols the
  // reversed cell shares, so the word judge reads the half-cells swapped,
  // the two bars exchanged, or a charge changed as the source's answer. Held
  // to the schematic itself instead: every schematic the source prints is
  // carried, species for species, bar for bar, in any of its writings —
  // `$\ce{… \mid … \parallel …}$`, `|` and `||` inside \ce, or Unicode
  // text with │ and ║ (`cellSchematics`).
  if (item.type === 'selfcheck' && (judged.status === 'verbatim' || judged.status === 'reworded')) {
    const printed = cellSchematics(unit.answer);
    const carried = foldedSchematicText(item.model);
    const missing = printed.filter((schematic) => !schematicCarried(carried, schematic));
    if (missing.length) {
      return { status: 'key-differs', exercise, detail: `the model answer does not carry the cell schematic source ${unit.id} prints (${JSON.stringify(unit.answer.slice(0, 120))}), half-cell for half-cell and bar for bar` };
    }
  }
  // The WORD of an answer whose other pieces are quantities the fill-ins
  // above it key ("ν = …; λ = 656.3 nm; …; red", 6.1's surgical laser; the
  // cesium lines' "The color of (a) is red; (b) is blue."): a selfcheck that
  // carries only the word ("The color of the emitted light is red.") is the
  // source's answer for the piece it asks. Held to that piece: every word of
  // the model answer that the question does not print must be one the
  // part's own answer prints — a sibling's "(a) is red" set aside, its own
  // "(b) is blue" fetched from the sibling segment that holds it.
  if (item.type === 'selfcheck') {
    const own = carriedWord(unit, units, item);
    if (own && judged.status === 'diverges') return { status: 'reworded', exercise, coverage: judged.coverage, detail: `the word "${own}" of a multi-quantity answer, the quantities keyed by the fill-ins` };
    // A part's segment that also answers a sibling ("(b) … The color of (a)
    // is red; (b) is blue."): a model answer carrying the sibling's word and
    // not its own is the sibling's answer, however many words it shares.
    const theirs = unit.label ? [...String(unit.answer).matchAll(new RegExp(`\\((?!${unit.label}\\))[a-z]\\)\\s+is\\s+([^;.]+)`, 'g'))].map((match) => foldedPlain(match[1])) : [];
    if (!own && theirs.some((word) => ` ${foldedPlain(item.model)} `.includes(` ${word} `))) {
      return { status: 'key-differs', exercise, detail: `the model answer gives a sibling part's answer (${theirs.join(', ')}); source ${unit.id} answers ${JSON.stringify(unit.answer.slice(0, 120))}` };
    }
  }
  // A model answer that prints an equation the source does not — 4.2's
  // corrected "Na₂CO₃ + H₂S ⟶ NaHS + NaHCO₃" for the source's "… ⟶ Na₂S +
  // CO₂ + H₂O" — is a correction however many of its words the source shares
  // (the reactants alone carried it past the floor): it needs its disclosure.
  // A model answer set as `$\ce{…}$` math (18.1's nine equations, several
  // spans to a line) is read in the book's Unicode print first, so an
  // equation typeset is held exactly as the same equation typed.
  // The source's side is read also with every sentence that opens on a
  // capitalized word set apart from the equation before it ("… + 3H 2 O ( g )
  // Dissolve in Na _3 AlF _6 ( l ) and electrolyze: …", 18.2's printed 3;
  // "… + H 2 O ( l ) Excess base is removed by …", 14.6's printed 3), and
  // every sentence's period ("… OH^{−} ( a q ) . As a base: …", 14.1's
  // [11]), so an equation the source prints before such a sentence is one
  // it prints.
  if ((judged.status === 'verbatim' || judged.status === 'reworded') && item.type === 'selfcheck') {
    const theirs = [...answerEquations(unit.answer), ...answerEquations(String(unit.answer).replace(/\s*\.\s+(?=[A-Z][a-z])/g, ' ; ').replace(/\s(?=[A-Z][a-z]{2,}\s+[a-z]{2,}\b)/g, ' ; '))].map((entry) => entry.canon);
    const foreign = theirs.length ? answerEquations(equationRuns(cePrinted(item.model))).filter((entry) => !theirs.includes(entry.canon)) : [];
    if (foreign.length) {
      return { status: 'diverges', exercise, coverage: judged.coverage, detail: `the model answer prints ${JSON.stringify(foreign[0].printed)}, an equation source ${unit.id} does not print (${JSON.stringify(unit.answer.slice(0, 120))})` };
    }
  }
  // A name AND a drawing ("ethanol [structure]", 2.4): the model answer is
  // the source's words, the source's image, and the one or two sentences the
  // playbook has the author write about the drawing ("Figures") — sentences
  // no source solution prints, which read as a model answer that diverges.
  // Held to both halves instead: the part's own image shown (never a
  // sibling's), and the source's words carried whole.
  if (answerDrawings(unit).length && item.type === 'selfcheck') {
    const missing = answerDrawings(unit).filter((file) => !(item.figures || []).includes(file));
    if (missing.length) return { status: 'key-differs', exercise, detail: `source ${unit.id} answers with a drawing (${missing.join(', ')}) that the selfcheck's model answer does not show` };
    // The part's own formula printed as the drawing's label and then words
    // ("NO₂: [structure] Nitrogen is sp² hybridized. …", 18.7's printed 63)
    // is no word of the answer, as above: the words after it are carried whole.
    const label = unit.partText ? unit.answer.match(/^([^:]{1,40}):\s+/) : null;
    const words = label && tightMember(label[1]) === tightMember(unit.partText.replace(/\s+\([^)]*\)/g, '')) ? unit.answer.slice(label[0].length) : unit.answer;
    if (judged.status === 'diverges' && phraseCoverage(words, item.model) >= 0.95) {
      // The page's sentences about the drawing are listed like any other (18.7's checker read 63's three by hand).
      const described = addedSentences(item.model, words, item.question);
      return { status: 'reworded', exercise, coverage: judged.coverage, detail: 'source words carried whole beside the source\'s drawing',
        ...(described.length ? { added: true, describing: described } : {}) };
    }
  }
  // …and in Physics, where the equations are in symbols and not of a
  // reaction: every one carried and no other, then the page's own words
  // ("In words, the position measured in S is …", 4.5's printed 69(b)). A
  // self-check that asks for the drawing alone, beside the fill-in that asks
  // the rest ("Draw the x- and y-axes and sketch the trajectory …", 4.2's
  // 27(b)), shows the drawing and prints no equation the source does not;
  // `judgeSectionPage` wants that fill-in on the page (`besideFillin`).
  if (judged.status === 'diverges' && item.type === 'selfcheck' && unit.measured !== undefined
    && !/(?<![\\A-Za-z{])[A-Za-z]{3,}/.test(unit.measured.replace(/\$[^$]*\$/g, ' '))) {
    const theirs = equationsSet(unit.measured);
    const ours = equationsSet(item.model);
    const words = String(item.model ?? '').replace(/\{\{<\s*mediafigure\b[\s\S]*?\{\{<\s*\/mediafigure\s*>\}\}/g, ' ').replace(/\{\{<[^>]*>\}\}/g, ' ');
    const drawn = answerDrawings(unit).length > 0 && unit.partText && !foldedPlain(item.question).includes(foldedPlain(unit.partText)) && /\b(?:draw|sketch|plot)\b/i.test(item.question);
    if (theirs.length && ours.every((own) => theirs.includes(own)) && (drawn || theirs.every((own) => ours.includes(own)))) {
      const sentences = addedSentences(words, unit.answer, item.question);
      return { status: 'reworded', exercise, coverage: judged.coverage, detail: 'the source\'s equations carried whole', ...(drawn ? { besideFillin: true } : {}),
        ...(sentences.length ? { added: true, [drawn ? 'describing' : 'addedSentences']: sentences } : {}) };
    }
  }
  // An answer that is only equations (15.2's printed 78(b)–(d), beside a
  // drawing; printed 84(a), a selfcheck by ruling): the model answer carries
  // them set as `$\\ce{…}$` — every equation the source prints, read as an
  // equation, and no other — then sentences the page adds: the one or two
  // "Figures" has the author write about a drawing, the 9.2 drawing-flaw
  // sentence, a disclosed sentence on other writings of a species. Those are
  // added sentences, never a divergence, and a filed `solution` deviation is
  // in use (`added`).
  {
    const sourceEquations = answerEquations(unit.answer);
    const rest = sourceEquations.reduce((text, entry) => text.replace(entry.printed, ' '), String(unit.answer)).replace(/[\s.,;:]+/g, '');
    if (judged.status === 'diverges' && item.type === 'selfcheck' && sourceEquations.length && !rest) {
      const canons = sourceEquations.map((entry) => entry.canon);
      const modelEquations = [...String(item.model ?? '').matchAll(/\\ce\{((?:[^{}]|\{[^{}]*\})*)\}/g)]
        .map((match) => chemCanon(ceAsPrint(match[1]), 'equation')).filter(Boolean);
      if (canons.every((canon) => modelEquations.includes(canon)) && modelEquations.every((canon) => canons.includes(canon))) {
        const words = String(item.model ?? '').replace(/\{\{<\s*mediafigure\b[\s\S]*?\{\{<\s*\/mediafigure\s*>\}\}/g, ' ').replace(/\$[^$]*\$/g, ' ').replace(/\{\{<[^>]*>\}\}/g, ' ');
        const sentences = words.split(/(?<=[.!?])\s+/).map((sentence) => sentence.replace(/\s+/g, ' ').trim()).filter((sentence) => /\p{L}{2,}/u.test(sentence));
        return { status: 'reworded', exercise, coverage: judged.coverage, detail: 'the source\'s equations carried whole',
          ...(sentences.length ? (unit.answerMedia || []).length ? { added: true, describing: sentences } : { added: true, addedSentences: sentences } : {}) };
      }
    }
  }
  // A simulation exercise answered part by part for ONE choice the learner
  // could have made otherwise (2.3's Build an Atom: "(a) Carbon-12, ¹²C; (b)
  // This atom contains six protons … (e) … Other answers for this exercise
  // are possible if a different element or isotope is chosen."). "Answers
  // vary" is said once, for the exercise; each part's model answer takes the
  // varying-answer form — what any good answer contains, then "Sample
  // answer:" and the part's own segment carried whole.
  if (judged.status === 'diverges' && item.type === 'selfcheck' && /\bSample answer:/.test(item.model)
    && (VARYING_EXERCISE_RE.test(units.filter((other) => other.group === unit.group).map((other) => other.answer).join(' ')) || oneCaseOfSeveral(unit.answer, item.question))
    // The sentence that says so belongs to the exercise, not to the part it
    // happens to close: the part's sample is its segment without it.
    && sampleCarried(unit.answer, item.model)) {
    return { status: 'reworded', exercise, coverage: judged.coverage, ...sampleChanges(unit.answer, item.model), detail: 'varying-answer exercise: the part\'s sample carried whole in the model answer' };
  }
  // "Write a set of quantum numbers for …" (6.3): the QUESTION asks for a
  // set, one of many, and the source answers with one and says nothing of the
  // others. The same form — what every correct set has, then "Sample
  // answer:" and the source's set whole — so the rubric is the criteria and
  // not the source's own rows, which only the source's set can meet.
  // …and an answer of ALTERNATIVES, either one right — "4 x , 7 x , −4 x ,
  // −6 x or −4 x , −7 x , 4 x , 6 x" (13.4's Example 1 Check Your Learning
  // (c)): what a right answer has, then "Sample answer:" and the source's
  // answer whole, both alternatives, so the rubric demands neither.
  if (judged.status === 'diverges' && item.type === 'selfcheck' && /\bSample answer:/.test(item.model)
    && (ASKS_FOR_A_SET_RE.test(item.question) || alternativeLists(unit.answer))) {
    // An unlettered answer split over lettered parts prints the expression
    // part (a)'s `mass-action` text-in keys before the sets (13.4's [1]):
    // the sample is the sets, and `checkCorpus` holds an expression left out
    // to that text-in on the page (`omits`, `expressedGroups`).
    const expressions = sourceMassActions(unit.answer);
    const bare = expressions.reduce((text, entry) => text.replace(entry.printed, ' '), unit.answer).replace(/^\s*\.\s*/, '').trim();
    if (sampleCarried(unit.answer, item.model) || (expressions.length && sampleCarried(bare, item.model))) {
      const omits = expressions.filter((entry) => !swappedWords(`${entry.printed} ${item.model.replace(/^.*?\bSample answer:\s*/s, '')}`, unit.answer).length
        && swappedWords(item.model.replace(/^.*?\bSample answer:\s*/s, ''), unit.answer).length).map((entry) => entry.printed);
      return { status: 'reworded', exercise, coverage: judged.coverage, ...sampleChanges(unit.answer, item.model), ...(omits.length ? { omits } : {}), detail: `a "write a set of" exercise: the source's set carried whole as the sample in the model answer${omits.length ? ', the expression another item keys left out' : ''}` };
    }
  }
  if (unit.measured !== undefined && item.type === 'selfcheck') {
    const physics = physicsSelfcheck(item, unit, judged);
    if (physics) return { ...physics, exercise };
  }
  return { ...judged, exercise };
}

/**
 * A source solution that is the one word "proof", or the one word "see" before
 * a link and nothing more (5.6's printed 51(a), "a. see [the tightrope
 * example]"): either says that an argument exists and prints none.
 */
const PROOF_ANSWER_RE = /^\W*(proof|see)\W*$/i;
/** … or only says that answers vary. */
const VARIES_ONLY_RE = /^\W*(?:the )?answers? (?:may|will) vary\W*$/i;
/** A stem that asks for one example of many: "Give a specific example of …", "Give an example in which …" (3.3). */
const ASKS_FOR_AN_EXAMPLE_RE = /\bgive an? (?:[a-z]+ )?example (?:of|in which|where|that)\b/i;

/** A stem that asks for an estimate the source answers with one of many: "A reasonable estimate might be …". */
const ASKS_FOR_AN_ESTIMATE_RE = /\bestimate\b/i;
const ONE_ESTIMATE_RE = /^\W*(?:a|one) reasonable (?:estimate|guess)\b/i;

/** A derivation as the characters it prints, in order: no space, brace, or stop. */
const symbolPrint = (text) => String(text ?? '')
  .replace(/\\(?:left|right|displaystyle|[dt]?frac(?![A-Za-z])|text|mathrm|[,;:! ])/g, '').replace(/\^\s*\{?\s*(?:'|\\prime|′)\s*\}?/g, "'")
  .replace(/′/g, "'").replace(/[−–]/g, '-').replace(/[\s${}^_*;,.]/g, '');
/** The least share of a derivation's characters its model answer keeps, both ways. */
const DERIVATION_FLOOR = 0.95;
/**
 * What a model answer changes in a derivation the source prints in symbols
 * (Conceptual Question 3.21: "v = v₀ − gt = −gt; …"), as `[[source, page], …]`
 * — each the whole side of its equation — or null where the two are not one
 * derivation. The word measure reads "gt" and "g t" as different words, and
 * reads no sign.
 */
function symbolChanges(model, measured) {
  const [a, b] = [symbolPrint(measured), symbolPrint(model)];
  if ((a.match(/=/g) ?? []).length < 3 || !b || a.length * b.length > 4e6) return null;
  const lcs = Array.from({ length: a.length + 1 }, () => new Uint16Array(b.length + 1));
  for (let i = a.length - 1; i >= 0; i -= 1) for (let j = b.length - 1; j >= 0; j -= 1) lcs[i][j] = a[i] === b[j] ? lcs[i + 1][j + 1] + 1 : Math.max(lcs[i + 1][j], lcs[i][j + 1]);
  if ((2 * lcs[0][0]) / (a.length + b.length) < DERIVATION_FLOOR) return null;
  const sideAt = (text, at) => text.slice(text.lastIndexOf('=', at - 1) + 1, text.indexOf('=', at) === -1 ? undefined : text.indexOf('=', at)).replace(/-/g, '−');
  const changes = new Map();
  for (let i = 0, j = 0; i < a.length || j < b.length;) {
    if (i < a.length && j < b.length && a[i] === b[j]) { i += 1; j += 1; continue; }
    const pair = [sideAt(a, i), sideAt(b, j)];
    changes.set(pair.join('→'), pair);
    if (j >= b.length || (i < a.length && lcs[i + 1][j] >= lcs[i][j + 1])) i += 1; else j += 1;
  }
  return [...changes.values()];
}

/**
 * Three Physics self-checks the word measure cannot read (the pilot,
 * December 23, 2026), or null: a source answer that is the word "proof",
 * or "see" and a link (`proof`: the model answer is the page's own argument, an argument of some
 * length, listed for the checker); one that only says answers vary
 * (`unkeyed`, as `OPEN_ANSWER_RE`'s); and a stem that asks for an example, or
 * an estimate the source calls "a reasonable estimate" (1.5's printed 65(a)),
 * whose Sample-answer form must carry the source's own whole.
 */
function physicsSelfcheck(item, unit, judged) {
  const pointer = PROOF_ANSWER_RE.exec(unit.answer)?.[1].toLowerCase();
  if (pointer) {
    const words = texAsText(String(item.model ?? '')).match(/\p{L}{2,}/gu) ?? [];
    return words.length >= 15 ? { status: 'proof', pointer }
      : { status: 'diverges', coverage: 0, detail: `source ${unit.id} answers only "${pointer}", and the model answer is no argument (${words.length} words) — write the argument the stem asks for` };
  }
  if (judged.status !== 'diverges') return null;
  const derivation = symbolChanges(item.model, unit.measured);
  if (derivation) return { status: 'reworded', coverage: judged.coverage, ...(derivation.length ? { swaps: derivation } : {}), detail: 'a derivation in symbols, read by the characters it prints' };
  if (VARIES_ONLY_RE.test(unit.answer)) return { status: 'unkeyed' };
  const estimate = ASKS_FOR_AN_ESTIMATE_RE.test(item.question) && ONE_ESTIMATE_RE.test(unit.answer);
  if (!(ASKS_FOR_AN_EXAMPLE_RE.test(item.question) || estimate) || !/\bSample answer:/.test(item.model)) return null;
  const sample = String(item.model).replace(/^.*?\bSample answer:\s*/s, '');
  // (The word measure reads no letter standing alone: the $y$-axis is not the source's x-axis.)
  const symbols = (text) => [...new Set(texAsText(text).match(/(?<!\p{L})[B-Zb-z](?!\p{L})/gu) ?? [])].sort().join(' ');
  // (What the page adds to the source's own example is said for the checker, or by its deviation: 3.1's three quantities.)
  const added = estimate ? [] : addedSentences(sample, unit.answer, item.question);
  return sampleCarried(unit.answer, sample) && (estimate || symbols(sample) === symbols(unit.answer))
    ? { status: 'reworded', coverage: judged.coverage, ...sampleChanges(unit.answer, item.model), ...(added.length ? { addedSentences: added } : {}), detail: `a ${estimate ? 'reasonable estimate' : '"give an example of" exercise'}: the source's ${estimate ? 'estimate' : 'example'} carried whole as the sample in the model answer` }
    : { status: 'diverges', coverage: judged.coverage, detail: `the sample after "Sample answer:" does not carry the ${estimate ? 'estimate' : 'example'} source ${unit.id} gives (${JSON.stringify(unit.answer.slice(0, 140))})` };
}

/* ---- corpus walk ---------------------------------------------------------- */

/** Biology and Microbiology only — every math book's content lives outside
 * this prefix, and the body-print gate below is a life-sciences rule
 * (docs/subjects/life-sciences.md's textin provenance rules, not the math
 * fillin rules). */
/**
 * Items whose mere presence answers another item, and are not held back.
 *
 * "State whether the compound is ionic or covalent. If it is ionic, write the
 * symbols for the ions involved" (Chemistry 2.6): every lettered part gets the
 * same multiple choice, and only the parts the source answers one way get
 * further items — there is nothing further to key on the others ("grade only
 * what the source keys"). Left in the open, the further items stand under
 * those parts alone and give the multiple choice away before it is asked.
 * They belong in a `followup` directly after their part's multiple choice,
 * which shows them once it is answered.
 *
 * `records` are one page's items that transcribe a keyed unit:
 * `{ group, unit, type, line, options, followup }`. The shape is read
 * narrowly, so that an exercise whose parts simply ask different things is
 * left alone: two or more parts, each with exactly one multiple choice, all
 * with the same options, and further items under some parts but not all.
 * Returns the further items that are not inside a followup.
 *
 * A self-check over the whole exercise (`whole`, `judgeWholeSelfcheck`)
 * stands under no one part and is asked for no followup; but its model
 * answer holds every key, so it is an offender anywhere before the
 * exercise's last other item.
 */
export function conditionalUnwrapped(records) {
  const groups = new Map();
  const early = records.filter((record) => record.whole && records.some((other) => !other.whole && other.group === record.group && other.line > record.line));
  const offenders = early.map((record) => ({
    line: record.line,
    detail: `this selfcheck answers every part of source ${record.group} and stands before another item of it, so its model answer gives that item's key away — put it after the exercise's last item`,
  }));
  // In page order: `pageItems` lists the items type by type, so a part's
  // fill-in comes after every multiple choice of the page.
  for (const record of records.filter((entry) => !entry.whole).sort((a, b) => (a.line ?? 0) - (b.line ?? 0))) {
    if (!groups.has(record.group)) groups.set(record.group, new Map());
    const parts = groups.get(record.group);
    if (!parts.has(record.unit)) parts.set(record.unit, { choices: [], further: [] });
    // The part's FIRST multiple choice is the one every part is asked; any
    // item after it is further — a followup may hold a multiple choice of its
    // own ("Which reactant is oxidized?" under 4.2's redox parts).
    const part = parts.get(record.unit);
    // A fill-in BEFORE the part's choice is the number the part itself asks
    // for, the judgment then read from it (the `judgment-with-number` row:
    // 16.4's printed 62(b) "Calculate ΔG … discuss the spontaneity", beside
    // (a)'s choice alone): it stands whatever the choice's answer, so its
    // presence gives nothing away. Only a fill-in, and only before the choice.
    // It still counts as the part's own item when every part has one (13.2's
    // printed 29: a Q fill-in before each part's choice, (c)'s self-check
    // "Q undefined" after it), as it did before it was read so.
    const asked = record.type === 'fillin' && !part.choices.length;
    (record.type === 'multiplechoice' && !part.choices.length ? part.choices : part.further).push(asked ? { ...record, asked } : record);
  }
  for (const [group, byPart] of groups) {
    const parts = [...byPart.values()];
    if (parts.length < 2 || !parts.every((part) => part.choices.length === 1)) continue;
    const optionSets = new Set(parts.map((part) => JSON.stringify([...(part.choices[0].options || [])].sort())));
    if (optionSets.size !== 1) continue;
    const withFurther = parts.filter((part) => part.further.length > 0);
    if (withFurther.length === 0 || withFurther.length === parts.length) continue;
    for (const part of withFurther) {
      for (const item of part.further) {
        if (item.followup || item.asked) continue;
        offenders.push({
          line: item.line,
          detail: `this ${item.type} stands under only ${withFurther.length} of the ${parts.length} parts of source ${group} that the page asks the same multiple choice of, so its presence gives that multiple choice away`
            + '\n    wrap it, with the part\'s other further items, in {{< followup >}} … {{< /followup >}} directly after the part\'s multiplechoice (docs/subjects/chemistry.md, "Exercises")',
        });
      }
    }
  }
  return offenders.sort((a, b) => a.line - b.line);
}

export const isLifeSciencesPage = (localPath) => localPath.startsWith('content/life-health-sciences/');

/**
 * The tallies one run of the gate keeps across pages (`checkCorpus`, or one
 * trial page in ruling-try.mjs): counts, failures, notes, verdicts, the
 * deviations in use, and `deviationFor` over the register read.
 */
export function gateState(repositoryRoot, deviations = DISCLOSED_DEVIATIONS) {
  const counts = {
    multiplechoice: { confirmed: 0, disclosed: 0, unmatched: 0, 'prose-key': 0, unkeyed: 0 },
    textin: { glossary: 0, 'glossary-completed': 0, term: 0, summary: 0, body: 0 },
    selfcheck: { verbatim: 0, reworded: 0, disclosed: 0, unmatched: 0, unkeyed: 0 },
    sortbins: { confirmed: 0, disclosed: 0, unmatched: 0 },
    fillin: { confirmed: 0, disclosed: 0, unmatched: 0, figure: 0, unkeyed: 0, symbolic: 0, figures: 0 },
  };
  const failures = [];
  const notes = [];
  const verdicts = [];
  const used = new Set();
  // The distinct keys each `key` entry excused (keylessDeviations).
  const excused = new Map();
  // Keys that part from the source's print by the atomic masses behind them
  // (ELEMENT_DATA_BOOKS): the rows of the register.
  const differences = [];
  let elementData = null;
  // Model answers that change a word of the source's answer with no
  // `solution` deviation to disclose it (`swappedWords`): each is a failure.
  // `deviations` is the register read (a test reads the corpus with one
  // entry withheld).
  const undisclosed = [];
  const addedCount = { added: 0, describing: 0 };
  // The Physics fill-ins a reader still has to hold to the source, by name
  // (`judgeMeasuredFillin`): what the gate could not compare, and what it
  // confirmed against one of several numbers.
  const uncompared = [];
  // …and the lists of a Physics page (source-readings.mjs): `{ page, line, kind, detail }`.
  const readings = [];
  // The life-sciences items keyed against the source under a `key` entry (corrected-key-notes.mjs).
  const corrected = [];
  // The entry of the KIND the item needs: one exercise may carry a `key`
  // entry for its fill-in and a `solution` entry for the self-check under it
  // (10.6's nickel Check Your Learning, both erratum 3304), and each is in
  // use by its own item. Without a kind, the first entry for the exercise.
  // An entry that names an `itemType` discloses only that item of its unit:
  // 12.6's corrected unit of k is a multiple choice, and the k fill-in under
  // the same part must still be held to the source's 5.0 × 10³.
  // An entry that names a `key` discloses only the item keyed with it: one
  // pH of 14.7's four titration points corrected (7 keyed 7.00) must leave
  // its three siblings held to their own values, a wrong pairing refused.
  const deviationFor = (page, exercise, kind, itemType = null, itemAnswer = null) => deviations.find(
    (entry) => entry.page === page && entry.exercise === exercise && (!kind || entry.kind === kind)
      && (!entry.itemType || !itemType || entry.itemType === itemType)
      && (entry.key === undefined || itemAnswer === null || entry.key === itemAnswer),
  );
  return {
    counts, failures, notes, verdicts, used, excused, differences, undisclosed, addedCount, uncompared, readings, corrected, deviationFor,
    elements: () => (elementData ??= loadElements(repositoryRoot)),
  };
}

/**
 * Judge one mapped section's page (`pageMarkdown`) against its module
 * (`moduleXml`), adding to `state` (`gateState`) what `checkCorpus`
 * adds for it.
 */
export { linkedModule };

/**
 * Books whose section pages are refused an unmatched item that is plainly a
 * source exercise's (`driftedFrom`). In every other book such an item is
 * counted as the author's own and listed.
 */
export const DRIFT_BOOKS = Object.freeze(['physics-1']);

/** A given clause is a sentence, or a lead-in, of at least this many words. */
const GIVEN_WORDS = 8;
/** An item's opening sentence is an exercise's when its stem prints this share of the words. */
const OPENING_SHARE = 0.9;
/** An item is under an exercise's lead-in when it prints this share of it. */
const LEAD_SHARE = 0.75;
/** …and is a drifted stem when it reads this much like one: under the 0.5 at which it would be the exercise's, over any author's own item (0.27 at most on the first eleven Physics pages). */
const DRIFT_FLOOR = 0.35;
/** …in a question of at least this many words: a short one ("What are the main parts of a nerve cell?") reads like any stem on its subject. */
const DRIFT_WORDS = 16;

/**
 * Of an item that reads as no exercise, the exercise it is plainly a drifted
 * part of, as `{ id, sign }`, or null for an author's own item — Section
 * 1.7 of Physics 1 is practiced on such items alone. Section 1.4's Problem 51
 * was the case: four choices whose equations no part was read in were counted
 * as the author's own, and nothing compared their keys (Physics 1, December
 * 24, 2026). One of four signs is enough:
 *
 *   - it stands between two items of one exercise, no other's between;
 *   - it opens with the sentence an item of an exercise opens with, or with a
 *     sentence of an exercise's stem;
 *   - it prints an exercise's lead-in;
 *   - it reads like an exercise's stem, short of the floor, at a length where that says something.
 *
 * `rows` are the page's items in order, `{ item, exercise }`, `exercise` the
 * one each was read as or null; `sources` the module's exercises or parts,
 * `{ id, group, lead, stem }`.
 */
export function driftedFrom(row, rows, sources) {
  const words = (text) => foldedPlain(text).split(' ').filter(Boolean).length;
  const read = (entry) => withoutClosing(unlinked(entry.item.question));
  const sentences = (text) => text.split(/(?<=[.?!])\s+(?=[A-Z$“(])/).filter(Boolean);
  const question = read(row);
  const at = rows.indexOf(row);
  const before = rows.slice(0, at).reverse().find((other) => other.exercise);
  const after = rows.slice(at + 1).find((other) => other.exercise);
  if (before && before.exercise === after?.exercise) return { id: before.exercise, sign: `stands between two items of ${before.exercise}` };
  const [opening, ...rest] = sentences(question);
  if (rest.length && words(opening) >= GIVEN_WORDS) {
    const sibling = rows.find((other) => other !== row && other.exercise && foldedPlain(sentences(read(other))[0] ?? '') === foldedPlain(opening));
    if (sibling) return { id: sibling.exercise, sign: `opens with the sentence that the item of ${sibling.exercise} at line ${sibling.item.line} opens with` };
    const source = sources.find((unit) => phraseCoverage(foldedPlain(opening), foldedPlain(unit.stem)) >= OPENING_SHARE);
    if (source) return { id: source.group ?? source.id, sign: `opens with a sentence of the stem of ${source.id}` };
  }
  const under = sources.find((unit) => unit.lead && words(unit.lead) >= GIVEN_WORDS && phraseCoverage(foldedPlain(unit.lead), foldedPlain(question)) >= LEAD_SHARE);
  if (under) return { id: under.group ?? under.id, sign: `prints the lead-in of ${under.group ?? under.id}` };
  const like = sources.map((unit) => ({ unit, score: tokenSimilarity(foldedPlain(question), foldedPlain(unit.stem)) })).sort((a, b) => b.score - a.score)[0];
  return like?.score >= DRIFT_FLOOR && words(question) >= DRIFT_WORDS ? { id: like.unit.group ?? like.unit.id, sign: `reads like the stem of ${like.unit.id} (${like.score.toFixed(2)})` } : null;
}

export function judgeSectionPage(state, section, pageMarkdown, moduleXml) {
  const { counts, failures, notes, verdicts, used, excused, differences, undisclosed, addedCount, uncompared, readings, corrected, deviationFor } = state;
  // A section page is read against its module's own classes, a Chapter
  // Review page against the chapter-level ones, neither against the other's.
  const scope = pageScope(section);
  const source = readModule(scopedModuleXml(moduleXml, scope));
  // A keyed-only book's items are read against the unit each transcribes
  // first (an exercise part and its own answer segment); only an item that
  // transcribes no unit falls through to the ordinary judges below.
  const units = KEYED_ONLY_BOOKS.includes(section.book) ? keyedUnits(moduleXml, { linked: linkedModule, scope }) : null;
  const aliases = units ? moduleAliases(moduleXml) : [];
  const abbreviations = units ? printedAbbreviations(moduleXml) : [];
  const elements = ELEMENT_DATA_BOOKS.includes(section.book) ? state.elements() : null;
  const differencesBefore = differences.length;
  const figuresBefore = counts.fillin.figures;
  // Of those, the keys measured on the learner's own drawing (`drawn`).
  let drawnFigures = 0;
  // This page's items by the unit each transcribes, for `conditionalUnwrapped`.
  const shape = [];
  // The exercises whose expression a `mass-action` text-in on this page
  // keys: a self-check of the same exercise may leave it out
  // (`swapsBesideExpression`, 13.4's [1]).
  const expressed = !units ? new Set() : expressedGroups(pageMarkdown, units, { aliases, elements, abbreviations });
  // …and the parts whose equation a confirmed `equation` text-in keys: a
  // drawing self-check beside it is held to the image (`besideEquation`).
  const equated = !units ? new Set() : equatedParts(pageMarkdown, units, { aliases, elements, abbreviations });
  // Every item with the exercise it was read as, for `driftedFrom`.
  const rows = [];
  // (An item the ordinary judges tie to an exercise of the units without
  // comparing its key — a multiple choice they call `prose-key` — was read as
  // no part of it. One they tie to a worked example is that example's.)
  const readAs = ({ exercise, status }) => (exercise && (!['prose-key', 'unkeyed', 'figure', 'symbolic'].includes(status) || !units?.some((unit) => (unit.group ?? unit.id) === exercise.id)) ? exercise.id : null);
  const onPage = pageItems(pageMarkdown);
  const disclosedKey = (deviation, item, exercise) => {
    if (isLifeSciencesPage(section.localPath)) corrected.push({ deviation, item, exercise, under: lineUnder(pageMarkdown, item) });
  };
  const physics = subjectOf(section.localPath) === 'physics';
  // The subjects whose corrected key accepts the source's rounded print (`correctedAcceptFault`).
  const acceptsPrint = ['chemistry', 'physics'].includes(subjectOf(section.localPath));
  const listing = (units ?? []).filter((unit) => listedReplies(unit));
  /** An item's place among the page's multiple choices that print every question of one stem answered by a list, `{ at, of }`, or null. */
  const placeOf = (item) => {
    const unit = item.type === 'multiplechoice' ? listing.find((own) => printsEveryQuestion(own, item.question)) : null;
    if (!unit) return null;
    const alike = onPage.filter((other) => other.type === 'multiplechoice' && printsEveryQuestion(unit, other.question));
    return { at: alike.indexOf(item), of: alike.length };
  };
  for (const item of onPage) {
    const where = `${section.localPath}:${item.line}`;
    const row = { item, exercise: null };
    rows.push(row);
    // A sortbins that sorts a lettered exercise's parts is read against
    // that exercise (`judgeKeyedSortbins`); any other falls through to
    // `judgeSortbins`'s table reading below.
    let keyedVerdict = !units ? null
      : item.type === 'sortbins' ? judgeKeyedSortbins(item, units, { aliases })
        : judgeKeyedUnit(item, units, { aliases, elements, abbreviations, file: section.localPath, place: placeOf(item) });
    // A known the page adds to the source's list is the page's own, as an added
    // sentence is: listed for the checker, or disclosed (3.4's printed 55(b)).
    const knowns = keyedVerdict && item.type === 'selfcheck' ? addedKnowns(item.unnoted ?? item.model, (units ?? []).find((unit) => unit.id === keyedVerdict.exercise?.id)) : [];
    if (knowns.length) keyedVerdict.addedSentences = [...(keyedVerdict.addedSentences ?? []), `Knowns: ${knowns.join(', ')}`];
    if (keyedVerdict?.besideEquation && !equated.has(keyedVerdict.exercise.id)) {
      keyedVerdict = { status: 'diverges', exercise: keyedVerdict.exercise, detail: `the self-check shows the drawing of ${keyedVerdict.exercise.id} without its equation, and no equation text-in on this page keys that part's equation` };
    }
    if (keyedVerdict?.besideFillin && !onPage.some((other) => {
      const own = other.type === 'fillin' ? judgeKeyedUnit(other, units, { aliases, elements, abbreviations, file: section.localPath }) : null;
      return own?.exercise.id === keyedVerdict.exercise.id && ['confirmed', 'figures'].includes(own.status);
    })) {
      keyedVerdict = { status: 'diverges', exercise: keyedVerdict.exercise, detail: `the self-check shows the drawing of ${keyedVerdict.exercise.id} alone, and no fill-in on this page keys the rest of that part's answer` };
    }
    // A sample that leaves out the expression (`omits`) stands only beside
    // the text-in that keys it; with none on the page, it diverges.
    if (keyedVerdict?.omits && !expressed.has(keyedVerdict.exercise.group)) {
      keyedVerdict = { status: 'diverges', exercise: keyedVerdict.exercise, coverage: keyedVerdict.coverage, detail: `the sample leaves out the expression ${keyedVerdict.omits.join(', ')}, and no mass-action text-in of the exercise on this page keys it` };
    }
    if (keyedVerdict?.swaps && item.type === 'selfcheck' && expressed.has(keyedVerdict.exercise.group)) {
      const own = units.find((unit) => unit.id === keyedVerdict.exercise.id);
      if (own && !swapsBesideExpression(item.model, own.answer).length) {
        const { swaps, edits, ...rest } = keyedVerdict;
        keyedVerdict = rest;
      }
    }
    // The lists a reader clears, never a failure (source-readings.mjs).
    if (physics) {
      const own = keyedVerdict ? units.find((unit) => unit.id === keyedVerdict.exercise.id) : null;
      const exercise = own ? units.filter((unit) => (unit.group ?? unit.id) === (own.group ?? own.id)) : [];
      for (const reading of itemReadings(item, own, exercise, source.text)) readings.push({ page: section.localPath, line: item.line, ...reading });
    }
    if (keyedVerdict) {
      row.exercise = keyedVerdict.exercise.group ?? keyedVerdict.exercise.id;
      // A key the book corrects on purpose stays a disclosed correction,
      // with its erratum, however near the source's print it lands.
      // A deviation filed on a lettered exercise (or a Check Your
      // Learning with parts) covers its parts: 10.6's silver radius,
      // part (a) of fs-idp79703472#check, is filed on the #check (3297).
      // A `key` deviation wins over the data-differs reading — a
      // misrounded key is a correction, never a register row.
      // An entry that carries `sourceName` binds the item only while the
      // value it keys is the one the source gives under that name (2.2's E,
      // which the source's answer calls F).
      const unitDeviation = (kind) => [keyedVerdict.exercise.id, keyedVerdict.exercise.group]
        .map((id) => deviationFor(section.localPath, id, kind, item.type, item.answer ?? null))
        .find((entry) => entry && (entry.sourceName === undefined || entry.sourceName === keyedVerdict.named));
      const status = ['data-differs', 'figures'].includes(keyedVerdict.status) && unitDeviation('key')?.kind === 'key'
        ? 'key-differs' : keyedVerdict.status;
      shape.push({
        group: keyedVerdict.exercise.group, unit: keyedVerdict.exercise.id,
        type: item.type, line: item.line, options: item.options, followup: Boolean(item.followup), whole: Boolean(keyedVerdict.whole),
      });
      verdicts.push({ page: section.localPath, line: item.line, type: item.type, status });
      // The page's own sentences in a model answer, listed for the checker
      // (never a failure): added ones, and a drawing's describing ones.
      // An added sentence under a filed `solution` entry is that entry's
      // correction (it is in use, below), and says so.
      const filedSolution = unitDeviation('solution');
      for (const sentence of keyedVerdict.addedSentences ?? []) {
        addedCount.added += 1;
        notes.push(`${where} added sentence (${filedSolution ? `disclosed, erratum ${filedSolution.erratum}` : 'read it against the source'}): ${sentence}`);
      }
      for (const sentence of keyedVerdict.describing ?? []) {
        addedCount.describing += 1;
        notes.push(`${where} drawing's describing sentence (beside the source's image): ${sentence}`);
      }
      // A model answer that changes the source's words, or adds words
      // beside its image (`judgeKeyedUnit`'s `swaps`, `added`): a `solution`
      // deviation for the exercise (or its whole lettered exercise) is the
      // disclosure, and is in use; a word changed with none is reported.
      if ((keyedVerdict.swaps || keyedVerdict.edits || keyedVerdict.added || keyedVerdict.addedSentences || keyedVerdict.noted) && ['confirmed', 'verbatim', 'reworded'].includes(status)) {
        const deviation = unitDeviation('solution');
        const solution = deviation?.kind === 'solution' ? deviation : null;
        if (solution) {
          used.add(solution);
          counts.selfcheck.disclosed += 1;
          notes.push(`${where} model answer corrects the source solution on purpose (erratum ${solution.erratum})`);
          continue;
        }
        if (keyedVerdict.noted && !keyedVerdict.swaps) {
          failures.push({
            page: section.localPath,
            line: item.line,
            detail: `${keyedVerdict.exercise.id}: the Source note inside the model answer says the page added to the source's answer or changed it, with no DISCLOSED_DEVIATIONS line (kind "solution")\n    a correction needs an errata entry and that line; a note that only comments on the source's answer says nothing is added`,
          });
        }
        if (keyedVerdict.swaps) {
          const swapped = keyedVerdict.swaps.map(([from, to]) => (from ? `"${from}" → "${to}"` : `"${to}" added`)).join(', ');
          undisclosed.push({ page: section.localPath, line: item.line, exercise: keyedVerdict.exercise.id, swaps: keyedVerdict.swaps });
          failures.push({
            page: section.localPath,
            line: item.line,
            detail: `${keyedVerdict.exercise.id}: the selfcheck's model answer changes a word of the source's answer (${swapped}) with no DISCLOSED_DEVIATIONS line (kind "solution")\n    a correction needs an errata entry and that line; otherwise restore the source's words`,
          });
        }
      }
      if (status === 'table-differs' || status === 'wrong-option') {
        failures.push({ page: section.localPath, line: item.line, detail: keyedVerdict.detail });
      } else if (status === 'data-differs') {
        counts.fillin.dataDiffers = (counts.fillin.dataDiffers ?? 0) + 1;
        differences.push({
          page: section.localPath, exercise: keyedVerdict.exercise.id, key: item.answer,
          sourcePrint: keyedVerdict.sourcePrint, units: keyedVerdict.units,
        });
        notes.push(`${where} fillin keys ${item.answer} from this book’s atomic masses; the source prints ${keyedVerdict.sourcePrint}`);
      } else if (['key-differs', 'figures-differ', 'diverges', 'unkeyed-unit'].includes(status)) {
        const wanted = status === 'diverges' ? 'solution' : 'key';
        const deviation = status === 'unkeyed-unit' ? null : unitDeviation(wanted);
        if (deviation && deviation.kind === wanted) {
          used.add(deviation);
          if (wanted === 'key' && item.answer != null) excused.set(deviation, (excused.get(deviation) ?? new Set()).add(item.answer));
          // A text-in's tally is summed whole into the confirmed count, so
          // its disclosed corrections are counted beside it, not in it.
          if (item.type === 'textin') counts.textinDisclosed = (counts.textinDisclosed ?? 0) + 1;
          else counts[item.type].disclosed += 1;
          notes.push(`${where} keys against the source on purpose (erratum ${deviation.erratum})`);
          const fault = acceptsPrint && item.type === 'fillin' ? correctedAcceptFault(item, keyedVerdict.prints, { unsigned: UNSIGNED_ASK.test(askedClosing(item.question)) }) : null;
          if (fault) failures.push({ page: section.localPath, line: item.line, detail: `${keyedVerdict.exercise.id}: ${fault}` });
        } else {
          failures.push({
            page: section.localPath,
            line: item.line,
            detail: status === 'unkeyed-unit' ? keyedVerdict.detail
              : `${keyedVerdict.detail}\n    an intended correction needs an errata entry and a DISCLOSED_DEVIATIONS line (kind ${JSON.stringify(wanted)})`,
          });
        }
      } else {
        counts[item.type][status] = (counts[item.type][status] || 0) + 1;
        if (status === 'figures' && isDrawn(item.form)) drawnFigures += 1;
        if (status === 'figures') notes.push(`${where} ${keyedVerdict.detail}`);
        else if (!['confirmed', 'verbatim', 'reworded'].includes(status)) notes.push(`${where} ${item.type} ${status}: ${item.question.slice(0, 80)}`);
        if (status === 'proof') uncompared.push({ page: section.localPath, line: item.line, exercise: keyedVerdict.exercise.id, proof: true, detail: `source ${keyedVerdict.exercise.id} answers only "${keyedVerdict.pointer ?? 'proof'}": ${item.question.slice(0, 80)}` });
        // A Physics key the gate did not compare, or could not pin to one number.
        const open = keyedVerdict.uncompared ? keyedVerdict.detail : keyedVerdict.several;
        if (open) {
          uncompared.push({ page: section.localPath, line: item.line, exercise: keyedVerdict.exercise.id, compared: !keyedVerdict.uncompared, detail: open });
          notes.push(`${where} ${keyedVerdict.uncompared ? 'not compared' : 'read it'}: ${open}`);
        }
        // Confirmed by the label an image-only answer's alt quotes, or — where
        // the alt quotes none — the label the IMAGE_LABELS record
        // (tools/lib/image-labels.mjs) reads off the image: which member
        // matched, and which of the two the label came from (20.4's checker,
        // L5: the alt quoted no "nonlinear or bent").
        if (keyedVerdict.labelled) notes.push(`${where} ${item.type} confirmed by ${keyedVerdict.labelled.record === 'IMAGE_LABELS' ? `the label its source image prints, as the IMAGE_LABELS record of tools/lib/image-labels.mjs reads it` : `the label its source image's alt quotes`}, “${keyedVerdict.labelled.label}”, through ${keyedVerdict.labelled.member === item.answer ? 'its key' : 'its accept member'} ${JSON.stringify(keyedVerdict.labelled.member)}`);
      }
      continue;
    }
    // Nothing is added to a Chapter Review page, so an item that reads as no
    // chapter-level exercise does not belong there; one that reads as a
    // section's is named.
    if (scope === 'chapter') {
      const theirs = unitFor(item.question, keyedUnits(moduleXml, { linked: linkedModule, scope: 'section' }), item);
      failures.push({
        page: section.localPath,
        line: item.line,
        detail: `${item.type} reads as no Additional or Challenge Problem of ${section.moduleId}${theirs ? `, but as ${theirs.id} (${theirs.cls}), which belongs on its section's page` : ''}: a Chapter Review page carries the chapter's keyed problems and nothing added. If the item is one of them, print the source's words in its stem — ${JSON.stringify(item.question.slice(0, 80))}`,
      });
      continue;
    }
    if (item.type === 'multiplechoice') {
      const verdict = judgeMultipleChoice(item, source, { partsNotOptions: section.localPath.startsWith('content/math/') });
      row.exercise = readAs(verdict);
      if (verdict.status === 'key-differs' || verdict.status === 'options-differ') {
        const wanted = verdict.status === 'key-differs' ? 'key' : 'options';
        const deviation = deviationFor(section.localPath, verdict.exercise.id, wanted);
        if (deviation && deviation.kind === wanted) {
          used.add(deviation);
          if (wanted === 'key') disclosedKey(deviation, item, verdict.exercise);
          // A text-in's tally is summed whole into the confirmed count, so
          // its disclosed corrections are counted beside it, not in it.
          if (item.type === 'textin') counts.textinDisclosed = (counts.textinDisclosed ?? 0) + 1;
          else counts[item.type].disclosed += 1;
          notes.push(`${where} keys against the source on purpose (erratum ${deviation.erratum})`);
        } else {
          failures.push({
            page: section.localPath,
            line: item.line,
            detail: `${verdict.detail}\n    an intended correction needs an errata entry and a DISCLOSED_DEVIATIONS line (kind ${JSON.stringify(wanted)})`,
          });
        }
      } else {
        counts[item.type][verdict.status] += 1;
        if (verdict.status !== 'confirmed') notes.push(`${where} ${item.type} ${verdict.status}: ${item.question.slice(0, 80)}`);
      }
    } else if (item.type === 'fillin') {
      const verdict = judgeFillin(item, source);
      row.exercise = readAs(verdict);
      verdicts.push({ page: section.localPath, line: item.line, type: 'fillin', status: verdict.status });
      if (verdict.status === 'key-differs') {
        const deviation = deviationFor(section.localPath, verdict.exercise.id, 'key');
        if (deviation && deviation.kind === 'key') {
          used.add(deviation);
          disclosedKey(deviation, item, verdict.exercise);
          counts.fillin.disclosed += 1;
          notes.push(`${where} keys against the source solution on purpose (erratum ${deviation.erratum})`);
        } else {
          failures.push({
            page: section.localPath,
            line: item.line,
            detail: `${verdict.detail}\n    an intended correction needs an errata entry and a DISCLOSED_DEVIATIONS line (kind "key")`,
          });
        }
      } else {
        counts.fillin[verdict.status] += 1;
        if (verdict.status !== 'confirmed') notes.push(`${where} fillin ${verdict.status}: ${item.question.slice(0, 80)}`);
      }
    } else if (item.type === 'textin') {
      const verdict = judgeTextin(item, source);
      if (verdict.status === 'unsourced') failures.push({ page: section.localPath, line: item.line, detail: verdict.detail });
      else counts.textin[verdict.status] += 1;
      // Life-sciences only (content/life-health-sciences/…): a textin keyed
      // to a source Fill in the Blank whose word the module BODY never
      // prints — only the exercise's own <solution> does — leaves a
      // body-reading learner with no way to recover it. See
      // docs/subjects/life-sciences.md, "Text recall" ("A `textin` key is
      // printed in the module's BODY") and tools/verify/measure-body-keys.mjs,
      // whose corpus measurement this promotes.
      if (isLifeSciencesPage(section.localPath)) {
        const badExercise = unprintableFillInTheBlank(item, source);
        if (badExercise) {
          failures.push({
            page: section.localPath,
            line: item.line,
            detail: `textin keys ${JSON.stringify(item.answer)} to Fill in the Blank ${badExercise.id}, whose word the module body never prints (only its own <solution> does)`
              + '\n    render as multiplechoice, see the playbook (docs/subjects/life-sciences.md, "Text recall")',
          });
        }
      }
    } else if (item.type === 'sortbins') {
      const verdict = judgeSortbins(item, source);
      if (verdict.status === 'assignment-differs') {
        const deviation = deviationFor(section.localPath, verdict.table.id, 'assignment');
        if (deviation && deviation.kind === 'assignment') {
          used.add(deviation);
          counts.sortbins.disclosed += 1;
          notes.push(`${where} bins against the source table on purpose (erratum ${deviation.erratum})`);
        } else {
          failures.push({
            page: section.localPath,
            line: item.line,
            detail: `${verdict.detail}\n    an intended correction needs an errata entry and a DISCLOSED_DEVIATIONS line (kind "assignment")`,
          });
        }
      } else {
        counts.sortbins[verdict.status] += 1;
        if (verdict.status !== 'confirmed') notes.push(`${where} sortbins ${verdict.status}: ${item.question.slice(0, 80)}`);
      }
    } else {
      const verdict = judgeSelfcheck(item, source, { leadIn: Boolean(units) });
      row.exercise = readAs(verdict);
      // A keyed-only book's self-check read against a WHOLE exercise (a
      // lettered exercise's answer carried whole under its lead-in, 11.2)
      // is held to the source's words as a unit's is (`judgeKeyedUnit`'s
      // `swaps`): "high conductivity" printed for (d)'s "low
      // conductivity" shares every word with the source.
      if (units && ['verbatim', 'reworded'].includes(verdict.status)) {
        const swaps = swappedWords(item.model, verdict.exercise.solution);
        if (swaps.length && deviationFor(section.localPath, verdict.exercise.id, 'solution')?.kind !== 'solution') {
          const swapped = swaps.map(([from, to]) => (from ? `"${from}" → "${to}"` : `"${to}" added`)).join(', ');
          undisclosed.push({ page: section.localPath, line: item.line, exercise: verdict.exercise.id, swaps });
          failures.push({
            page: section.localPath,
            line: item.line,
            detail: `${verdict.exercise.id}: the selfcheck's model answer changes a word of the source's answer (${swapped}) with no DISCLOSED_DEVIATIONS line (kind "solution")\n    a correction needs an errata entry and that line; otherwise restore the source's words`,
          });
          continue;
        }
      }
      if (verdict.status === 'diverges') {
        const deviation = deviationFor(section.localPath, verdict.exercise.id, 'solution');
        if (deviation && deviation.kind === 'solution') {
          used.add(deviation);
          counts.selfcheck.disclosed += 1;
          notes.push(`${where} model answer corrects the source solution on purpose (erratum ${deviation.erratum})`);
        } else {
          failures.push({
            page: section.localPath,
            line: item.line,
            detail: `${verdict.detail}\n    an intended correction needs an errata entry and a DISCLOSED_DEVIATIONS line (kind "solution")`,
          });
        }
      } else {
        counts.selfcheck[verdict.status] += 1;
        if (verdict.status !== 'verbatim') notes.push(`${where} selfcheck ${verdict.status}${verdict.coverage != null ? ` (coverage ${verdict.coverage.toFixed(2)})` : ''}: ${item.question.slice(0, 80)}`);
      }
    }
  }
  // An item no judge read as an exercise, and plainly one's (`driftedFrom`).
  if (scope === 'section' && DRIFT_BOOKS.includes(section.book)) {
    rows.sort((a, b) => a.item.line - b.item.line);
    for (const row of rows.filter((entry) => !entry.exercise)) {
      const drift = driftedFrom(row, rows, units);
      if (drift) {
        failures.push({
          page: section.localPath,
          line: row.item.line,
          detail: `${row.item.type} reads as no exercise of ${section.moduleId}, so its key is compared with nothing, but it ${drift.sign}: print the source's words of the part it asks, in the source's order. An item of the author's own takes its own givens and stands outside an exercise's items — ${JSON.stringify(row.item.question.slice(0, 80))}`,
        });
      }
    }
  }
  for (const offender of conditionalUnwrapped(shape)) {
    failures.push({ page: section.localPath, line: offender.line, detail: offender.detail });
  }
  // A page with keys at other figures than the source's print says so in its
  // footer, once, and a page that says so has such keys. A key measured on a
  // drawing (`drawn`) differs for its own reason and has its own clause.
  if (bookProfileOf(section.localPath)?.figureDifferences === 'footer') {
    const rows = counts.fillin.figures - figuresBefore - drawnFigures;
    const footer = [...pageMarkdown.matchAll(/<small>([\s\S]*?)<\/small>/g)].at(-1)?.[1] ?? '';
    const says = footer.replace(/\s+/g, ' ').includes(FIGURES_CLAUSE);
    const drawn = pageItems(pageMarkdown).filter((item) => item.type === 'fillin' && isDrawn(item.form)).length;
    const saysDrawn = footer.replace(/\s+/g, ' ').includes(DRAWN_CLAUSE);
    if (drawn && !saysDrawn) {
      failures.push({ page: section.localPath, line: 0, detail: `${drawn} item(s) are measured on the learner's own drawing (\`drawn\`), and the page's footer lacks the clause that says so, word for word: ${JSON.stringify(DRAWN_CLAUSE)}` });
    } else if (!drawn && saysDrawn) {
      failures.push({ page: section.localPath, line: 0, detail: `the page's footer carries the clause ${JSON.stringify(DRAWN_CLAUSE)}, but no item of the page declares \`drawn\` — add the token to the items a learner measures on a drawing, or drop the clause` });
    }
    if (rows && !says) {
      failures.push({ page: section.localPath, line: 0, detail: `${rows} key(s) stand at other figures than the source’s print, and the page's footer lacks the clause that says so, word for word: ${JSON.stringify(FIGURES_CLAUSE)}` });
    } else if (!rows && says) {
      failures.push({ page: section.localPath, line: 0, detail: `the page's footer carries the clause ${JSON.stringify(FIGURES_CLAUSE)}, but no key of the page${drawn ? ' that is not `drawn`' : ''} stands at other figures than the source’s print — drop the clause` });
    }
  }
  // A page whose keys part from the source's print by the data says so,
  // once, and a page that says so has such keys.
  if (elements) {
    const rows = differences.length - differencesBefore;
    const says = pageMarkdown.includes(DATA_SOURCE_NOTE);
    if (rows && !says) {
      failures.push({ page: section.localPath, line: 0, detail: `${rows} key(s) differ from the source’s print by the atomic masses behind them, and the page does not say so — under \`## Practice\`, a paragraph opening ${JSON.stringify(DATA_SOURCE_NOTE)}` });
    } else if (!rows && says) {
      failures.push({ page: section.localPath, line: 0, detail: 'the page carries the Source note on atomic masses under `## Practice`, but no key of the page differs from the source’s print that way — drop the paragraph' });
    }
  }
}

/** Is the value measured on the learner's own drawing? */
const isDrawn = (form) => /(?:^|\s)drawn(?:\s|$)/.test(String(form || ''));

/** The footer clause of a page with `drawn` items (`figureDifferences: 'footer'`). */
export const DRAWN_CLAUSE = 'the answers to the exercises that call for a graphical method are given to the place that a careful drawing supports, which each question names, so some differ in their last digits from the source’s printed answers';

/** The footer clause of a page with `figures` keys (`figureDifferences: 'footer'`, tools/lib/books.mjs). */
export const FIGURES_CLAUSE = 'answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers';

/** The register's failures for the pages read (`pagesRead`, local paths). */
export function registerFailures(repositoryRoot, differences, pages) {
  const failures = [];
  // The register: every data difference a run computes is a reviewed row,
  // and every row on a page that was read is one the run computed.
  const pagesRead = new Set(pages);
  const recorded = new Map(readDataRegister(repositoryRoot).filter((row) => pagesRead.has(row.page)).map((row) => [registerKey(row), row]));
  const computed = new Map(differences.map((row) => [registerKey(row), row]));
  for (const [key, row] of computed) {
    if (!recorded.has(key)) {
      failures.push({ page: row.page, line: 0, detail: `${row.exercise}: the key ${row.key} stands ${row.units} unit(s) of the last place from the source’s ${JSON.stringify(row.sourcePrint)}, and ${DATA_REGISTER} does not list it — check the key against this book’s periodic table, then run verify-source-keys with --write-register` });
    }
  }
  for (const [key, row] of recorded) {
    if (!computed.has(key)) {
      failures.push({ page: row.page, line: 0, detail: `${DATA_REGISTER} lists ${row.exercise} (key ${row.key}, source ${JSON.stringify(row.sourcePrint)}) but the page no longer differs from the source that way — rewrite the register with --write-register` });
    }
  }
  return failures;
}

/**
 * A `key` entry that names no `key` and excused two or more differently
 * keyed items of its unit (December 1, 2026): one entry must not excuse
 * every quantity of a unit, so each corrected quantity takes its own entry
 * with its `key`.
 */
export function keylessDeviations(excused) {
  const failures = [];
  for (const [deviation, keys] of excused) {
    if (deviation.key !== undefined || keys.size < 2) continue;
    failures.push({
      page: deviation.page,
      line: 0,
      detail: `DISCLOSED_DEVIATIONS entry for ${deviation.exercise} (erratum ${deviation.erratum}) names no key and excuses ${keys.size} items keyed ${[...keys].map((key) => JSON.stringify(key)).join(', ')} — file one entry per corrected quantity, each with its key`,
    });
  }
  return failures;
}

/** A deviation of a page that was read and that no item used: stale. */
export function staleDeviations(deviations, used, pagesRead) {
  const failures = [];
  // Only a page that was actually read against its module can prove an entry
  // stale; a deviation on a skipped bundle's page is neither used nor stale.
  for (const deviation of deviations) {
    if (!used.has(deviation) && pagesRead.includes(deviation.page)) {
      failures.push({
        page: deviation.page,
        line: 0,
        detail: `DISCLOSED_DEVIATIONS lists ${deviation.exercise} (erratum ${deviation.erratum}) but the page now agrees with the source there — drop the stale entry`,
      });
    }
  }
  return failures;
}

export function checkCorpus(repositoryRoot, { contentRoot = 'content', verbose = false, register = 'check', deviations = DISCLOSED_DEVIATIONS } = {}) {
  const lock = loadSourceLock(repositoryRoot);
  const map = JSON.parse(readFileSync(path.join(repositoryRoot, 'data/openstax/source-map.json'), 'utf8'));
  const prefix = contentRoot.replace(/\/+$/, '') + '/';
  const sections = itemPages(map).filter((section) => (section.localPath + '/').startsWith(prefix) || contentRoot === 'content');

  const state = gateState(repositoryRoot, deviations);
  const { counts, failures, notes, verdicts, used, differences, undisclosed, addedCount } = state;

  // A bundle with no checkout directory at all is skipped wholesale (see the
  // header); its sections are tallied here, keyed by bundle, so the caller can
  // say exactly what went unread. A present checkout is read in full. Every
  // absent bundle is named, even one with no mapped section yet (a
  // scaffolded book): the skip line is how a CI run says the bundle was not
  // there, and silence would read as "read and clean".
  const skipped = {};
  for (const bundleKey of lock.bundleKeys) {
    if (!existsSync(bundleSourceDirectory(repositoryRoot, lock, bundleKey))) skipped[bundleKey] = 0;
  }
  const checked = [];
  for (const section of sections) {
    if (section.bundle in skipped) skipped[section.bundle] += 1;
    else checked.push(section);
  }

  for (const section of checked) {
    const pagePath = path.join(repositoryRoot, section.localPath);
    const modulePath = path.join(
      bundleSourceDirectory(repositoryRoot, lock, section.bundle),
      'modules', section.moduleId, 'index.cnxml',
    );
    if (!existsSync(pagePath)) {
      failures.push({ page: section.localPath, line: 0, detail: 'mapped page is missing' });
      continue;
    }
    if (!existsSync(modulePath)) {
      failures.push({ page: section.localPath, line: 0, detail: `pinned module ${section.moduleId} is not checked out at ${path.relative(repositoryRoot, modulePath)}` });
      continue;
    }
    const moduleXml = readFileSync(modulePath, 'utf8');
    const pageMarkdown = readFileSync(pagePath, 'utf8');
    judgeSectionPage(state, section, pageMarkdown, moduleXml);
  }

  const pagesRead = checked.map((section) => section.localPath);
  if (register === 'check') failures.push(...registerFailures(repositoryRoot, differences, pagesRead));
  failures.push(...staleDeviations(deviations, used, pagesRead));
  failures.push(...keylessDeviations(state.excused));
  // A life-sciences corrected key has its note and its decision (corrected-key-notes.mjs).
  const correctedKeys = correctedKeyFaults(state.corrected, state.corrected.length
    ? JSON.parse(readFileSync(path.join(repositoryRoot, DECISIONS), 'utf8')).sourceDefectDecisions : []);
  failures.push(...correctedKeys.failures);

  const confirmed = counts.multiplechoice.confirmed
    + Object.values(counts.textin).reduce((a, b) => a + b, 0)
    + counts.selfcheck.verbatim + counts.selfcheck.reworded + (counts.selfcheck.proof ?? 0)
    + counts.sortbins.confirmed
    + counts.fillin.confirmed + counts.fillin.figures;
  return {
    counts, confirmed, failures, notes: verbose ? notes : [],
    // Every fill-in's judgment, for solve-check's residual: the items neither
    // verify-answers nor this gate could read are the ones a solver answers.
    verdicts,
    // How many listed deviations an item exercised. One deviation may cover
    // several items — the three aluminum masses of Chemistry 3.25 are one
    // unlettered exercise and one erratum — so the item count in
    // `counts.*.disclosed` can exceed it.
    deviationsExercised: used.size,
    differences,
    undisclosed,
    addedCount,
    uncompared: state.uncompared,
    readings: state.readings,
    correctedKeys,
    pagesRead: checked.map((section) => section.localPath),
    sections: checked.length,
    // How many of them are Chapter Review pages.
    reviews: checked.filter((section) => pageScope(section) === 'chapter').length,
    skipped,
    sectionsSkipped: Object.values(skipped).reduce((a, b) => a + b, 0),
  };
}

/** The lines a run prints about the bundles it could not read: one per
 * absent checkout, naming the sections it covers and the command that fetches
 * it. Empty when every bundle was present. */
export function skipLines(repositoryRoot, lock, skipped) {
  return Object.entries(skipped).map(([bundle, count]) => {
    const dir = path.relative(repositoryRoot, bundleSourceDirectory(repositoryRoot, lock, bundle));
    return `⊘ ${count} mapped section(s) skipped: bundle ${bundle} is not checked out at ${dir}/ `
      + `(run npm run source:fetch -- --bundle ${bundle})`;
  });
}

/** The Physics items left to a reader — fill-ins, and arguments under a source's bare "proof" or "see" — each by name, under a count of each kind (`judgeMeasuredFillin`); empty when none is. */
export function uncomparedLines(uncompared) {
  const kinds = [[false, 'Physics fill-in key(s) NOT compared with the source'], [true, 'Physics fill-in key(s) confirmed against one of several numbers — read each'], ['proof', 'self-check(s) whose source answer is only "proof", or "see" and a link — read each argument']];
  return kinds.flatMap(([compared, what]) => {
    const rows = uncompared.filter((row) => (row.proof ? 'proof' : row.compared) === compared);
    return rows.length ? [`  · ${rows.length} ${what}:`, ...rows.map((row) => `      ${row.page}:${row.line} ${row.detail}`)] : [];
  });
}

/** The one-line summary. A complete run prints the count in the shape
 * `tools/verify/baselines.mjs` reads (`source-key cross-check: N keyed
 * answers confirmed against the pinned CNXML`); a run that skipped a bundle
 * deliberately breaks that shape with a "(partial…)" marker so
 * `npm run baseline:update` refuses to read a partial count as the baseline. */
export function summaryLine({ counts, confirmed, failures, sections, sectionsSkipped, reviews = 0 }) {
  const mc = counts.multiplechoice;
  const textin = Object.values(counts.textin).reduce((a, b) => a + b, 0);
  const selfcheck = counts.selfcheck.verbatim + counts.selfcheck.reworded + (counts.selfcheck.proof ?? 0);
  const sortbins = counts.sortbins ?? { confirmed: 0, disclosed: 0, unmatched: 0 };
  const fillin = counts.fillin ?? { confirmed: 0, disclosed: 0, unmatched: 0, figure: 0, unkeyed: 0, symbolic: 0 };
  const unkeyed = (counts.selfcheck.unkeyed ?? 0) + (mc.unkeyed ?? 0);
  const scope = sectionsSkipped
    ? ` (partial: ${sectionsSkipped} of ${sections + sectionsSkipped} mapped sections skipped, no checkout)`
    : '';
  return `${failures.length ? '✖' : sectionsSkipped ? '⊘' : '✓'} source-key cross-check${scope}: `
    + `${confirmed} keyed answers confirmed against the pinned CNXML across ${sections - reviews} mapped sections${reviews ? ` and ${reviews} Chapter Review page(s)` : ''} `
    + `(multiplechoice ${mc.confirmed}, textin ${textin}, selfcheck ${selfcheck}, sortbins ${sortbins.confirmed}, fillin ${fillin.confirmed + (fillin.figures ?? 0)}${fillin.figures ? `, ${fillin.figures} of them at other figures than the source's print` : ''}${counts.selfcheck.proof ? `; ${counts.selfcheck.proof} proof self-check(s)` : ''}); `
    + `${mc.disclosed + (counts.textinDisclosed ?? 0) + counts.selfcheck.disclosed + sortbins.disclosed + fillin.disclosed} disclosed correction(s); ${mc.unmatched + counts.selfcheck.unmatched + sortbins.unmatched + fillin.unmatched} unmatched to any source exercise; `
    + `${mc['prose-key']} prose-keyed; ${unkeyed} matched to an unkeyed source question; `
    + `fillin ${fillin.figure ?? 0} figure-only, ${fillin.unkeyed} unkeyed, ${fillin.symbolic} symbolic; ${failures.length} failure(s)`;
}

/* ---- CLI ------------------------------------------------------------------ */

// Set by CI (after it fetches the pinned checkouts) to turn an absent-bundle
// skip into a failure — see the header comment.
const REQUIRE_SOURCES = Boolean(process.env.ATHENAEUM_REQUIRE_SOURCES);

if (process.argv[1] && path.resolve(process.argv[1]) === new URL(import.meta.url).pathname) {
  let contentRoot;
  let verbose;
  let minConfirmed;
  let writeRegister;
  try {
    const cli = parseCliArgs(process.argv.slice(2), {
      valueFlags: ['min-confirmed'],
      boolFlags: ['verbose', 'write-register'],
      positional: { max: 1, name: 'content root' },
    });
    contentRoot = cli.positional[0] ?? 'content';
    verbose = cli.bool('verbose');
    writeRegister = cli.bool('write-register');
    minConfirmed = integerFlag(cli, 'min-confirmed');
  } catch (error) {
    console.error(`verify-source-keys: ${error.message}`);
    console.error('usage: node tools/verify/verify-source-keys.mjs [content-root] [--min-confirmed N] [--verbose] [--write-register]');
    process.exit(2);
  }

  const repositoryRoot = process.cwd();
  const result = checkCorpus(repositoryRoot, { contentRoot, verbose, register: writeRegister ? 'ignore' : 'check' });
  const { confirmed, failures, notes, skipped, sectionsSkipped } = result;
  // A run that matched nothing has checked nothing: it is no pass, and prints no tick.
  if (!sectionsSkipped && !Object.keys(skipped).length && !result.pagesRead.length && !failures.length) {
    console.error(`✖ source-key cross-check: ${contentRoot} holds no mapped page this gate reads, so nothing was checked — give a content directory or a mapped page's path`);
    process.exit(2);
  }
  if (writeRegister) {
    const rows = writeDataRegister(repositoryRoot, result.differences, result.pagesRead);
    console.log(`✓ wrote ${DATA_REGISTER}: ${rows} key(s) that differ from the source’s print by the atomic masses behind them`);
  }

  for (const { page, line, detail } of failures) console.error(`✗ ${page}${line ? `:${line}` : ''}\n    ${detail}`);
  for (const note of notes) console.log(`    · ${note}`);
  for (const line of skipLines(repositoryRoot, loadSourceLock(repositoryRoot), skipped)) console.error(line);

  console.log(summaryLine(result));
  if (result.addedCount.added || result.addedCount.describing) {
    console.log(`  · ${result.addedCount.added} added sentence(s) in self-check model answers, ${result.addedCount.describing} drawing describing sentence(s)${verbose ? '' : ' (--verbose lists them)'}`);
  }
  if (correctedKeyLine(result.correctedKeys)) console.log(correctedKeyLine(result.correctedKeys));
  for (const line of uncomparedLines(result.uncompared)) console.log(line);
  for (const line of readingLines(result.readings, { verbose })) console.log(line);
  if (result.differences.length) {
    console.log(`  · ${result.differences.length} fill-in key(s) stand a unit or two from the source’s print by the atomic masses behind them (${DATA_REGISTER})`);
  }

  if (sectionsSkipped) {
    if (REQUIRE_SOURCES) {
      console.error(`✖ source-key cross-check: ${Object.keys(skipped).length} bundle(s) not checked out `
        + `(${Object.keys(skipped).join(', ')}) and ATHENAEUM_REQUIRE_SOURCES is set — run npm run source:fetch`);
      process.exit(1);
    }
    if (minConfirmed !== null) {
      console.error(`  · --min-confirmed ${minConfirmed} not applied: the count above is partial; `
        + 'fetch every bundle before recording or checking a baseline');
    }
    process.exit(failures.length ? 1 : 0);
  }

  if (minConfirmed !== null && confirmed < minConfirmed) {
    console.error(`✖ source-key cross-check confirmed ${confirmed} answers, below the --min-confirmed floor of ${minConfirmed}`);
    console.error('  · coverage shrank: a page or module this tool used to read is no longer matched');
    console.error('  · a deliberate drop? `npm run baseline:update -- --allow-decrease` moves the floor');
    process.exit(1);
  }
  if (minConfirmed !== null && confirmed > minConfirmed) {
    console.error(`✖ source-key cross-check confirmed ${confirmed} answers, above the recorded baseline of ${minConfirmed}`);
    console.error('  · coverage grew: record it with `npm run baseline:update` and commit the rewrite');
    process.exit(1);
  }
  process.exit(failures.length ? 1 : 0);
}
