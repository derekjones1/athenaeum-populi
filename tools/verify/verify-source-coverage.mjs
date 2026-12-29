/**
 * Every source end-of-section exercise is rendered — the life-sciences
 * coverage gate.
 *
 * WHY. The life-sciences playbook's oldest content rule is "No source exercise
 * is ever dropped" (docs/subjects/life-sciences.md): the choice is between
 * graded and `selfcheck`, never between rendered and absent. Until this tool
 * nothing mechanical enforced it. `verify-source-keys` walks the PAGE's items
 * and asks which source exercise each one transcribes; an exercise no item
 * transcribes is simply never visited, so a dropped Short Answer or Critical
 * Thinking question leaves every gate green. That is exactly how the chapters
 * 13–14 wave shipped five pages with exercises "folded away" behind
 * reasonable-sounding footer sentences, and how the September 22, 2026 sweep
 * still found silently dropped exercises on pages that had passed their
 * checkers (Microbiology 4.2, 6.1, 7.2, 9.4, 10.4; Biology 21.2). This tool
 * walks the other direction: for every `<exercise>` in the module a page
 * transcribes, is there a rendered counterpart on the page?
 *
 * An earlier measurement (Microbiology chapters 13–14) rejected such a gate on
 * precision: 50 hits against 13 real drops, because it compared raw text. This
 * matcher reads a page the way the playbooks let an author render an
 * exercise, and it reads the evidence as a SCORE for a one-to-one assignment
 * of exercises to items, strongest first, never as a bare yes/no:
 *
 *   run         the share of the stem transcribed verbatim in runs of ≥ RUN
 *               words (`runCoverage`), after folding the markup the page and
 *               the source spell differently (Unicode sub/superscripts vs
 *               `<sub>`/`<sup>`, inline HTML, TeX, curly quotes — the
 *               `normalizeText` fold). A stem whose ASK sentence is all there
 *               passes even when the page dropped its context sentence or
 *               moved it into a figure caption.
 *   similar     `tokenSimilarity` ≥ MATCH_FLOOR, the reading
 *               `verify-source-keys`' `bestExercise` uses to decide an item
 *               transcribes an exercise (catches "a is" → "is a" edits).
 *   options     the item prints ≥ OPTION_FLOOR of the source's option list —
 *               a reworded stem over the source's own options, or a
 *               select-all rendered as a sortbins whose labels are the options.
 *   stem-lists-options  a figure-part question ("Which type of bacteria is
 *               growing in tube (a)?") whose every option the stem itself
 *               lists.
 *
 * One-to-one matters: "Which of the following has the highest energy?"
 * shares six words with "…has the lowest energy?", and a bare window test
 * let one item stand for both. The parts of one exercise may share an item.
 *
 * What counts as "a page item" is deliberately narrow: every graded or
 * self-check shortcode's question, plus a multiplechoice's options and a
 * sortbins' labels. Body prose is NOT a counterpart (a Fill in the Blank
 * stem IS a body sentence with a blank, so matching the body would pass
 * every dropped one), and neither is the footer (a footer that quotes a
 * stem is disclosing it, not rendering it).
 *
 * The units a page must render: each exercise; each lettered part of a
 * multi-part stem ("(a) … (b) …") — a page that renders (a) and silently
 * drops (b) has dropped (b); each entry of a Matching set's asked column
 * (the two columns are independent pools, the page's multiplechoice stems
 * are one column and its options the other, whichever way round the page
 * chose).
 *
 * The legitimate cases the playbooks allow, and how each is read:
 *
 *   Interactive Link Questions  (A&P `section.interactive-exercise`;
 *               docs/subjects/anatomy-physiology.md §1) — graded only when
 *               the module fixes the answer, otherwise the question stands as
 *               a prompt in its callout. A callout is a counterpart for this
 *               class only; the run reports N in source / M graded per page
 *               (the footer's disclosure) under --verbose.
 *   Check Your Understanding fold  (docs/subjects/life-sciences.md, "No
 *               source exercise is ever dropped, and 'duplicate' is a claim
 *               to prove") — an end-matter exercise folded into a body CYU
 *               item, graded or selfcheck, when the two stems are the same
 *               question reworded. When
 *               the matcher itself pairs the exercise with a CYU item the
 *               verdict is `folded` (counted, named under --verbose); when the
 *               rewording defeats it, the fold is a LISTED_EXERCISES entry.
 *   Reworded conversions — a figure-labeling question rendered as one item
 *               per label, a two-blank Fill in the Blank as a multiplechoice,
 *               a drawing task as a description: LISTED_EXERCISES entries.
 *   Omission   — the playbooks forbid it outright, with ONE exception:
 *               docs/subjects/life-sciences.md's options-that-differ-only-in-
 *               typography rule (Multiple choice; the footer says why). That
 *               single case is a LISTED_EXERCISES entry. A footer that names
 *               an omission for any other reason ("the module gives nothing
 *               to answer it with", "duplicates the Art Connection") does not
 *               excuse it: that is precisely the drop this gate exists for.
 *
 * On a Physics section page the worked examples' part titles and the titled
 * boxes are held to the module's too (source-boxes.mjs).
 *
 * Every LISTED_EXERCISES entry is a reviewed decision and is itself checked:
 * the exercise must still be unrendered by any item of its own, and every
 * page question the entry names must still be on the page.
 *
 * Usage: node tools/verify/verify-source-coverage.mjs [content-root | page.md] [--min-covered N] [--verbose] [--json]
 *
 *   content-root   default content/life-health-sciences
 *   --min-covered  fail unless the covered count is EXACTLY N (the ratchet
 *                  shape every other count gate here uses)
 *   --verbose      list every exercise that passed by anything weaker than a
 *                  ≥ 0.9 verbatim run (similar, options, folded, listed, a
 *                  Matching entry), and the Interactive Link tally, for a
 *                  hand audit; and, on a Physics page, each sentence of a
 *                  lettered exercise's lead-in or closing that an item of
 *                  one of its parts does not print, to read
 *   --json         print the full result as JSON (for measurements)
 *
 * A bundle whose pinned checkout is absent (`/sources/` is gitignored) is
 * skipped and named on stderr, exactly as `verify-source-keys` does;
 * ATHENAEUM_REQUIRE_SOURCES=1 turns that skip into a failure.
 *
 * Exit codes: 0 every exercise rendered (or the bundle skipped), 1 at least
 * one exercise has no rendered counterpart / the floor does not hold / a
 * required bundle is absent, 2 usage error.
 */

import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import {
  parseXml, parseModuleXml, descendants, elementChildren, firstElement, localName,
  normalizeText, normalizeWhitespace, tokenSimilarity, loadSourceLock, bundleSourceDirectory, linkedModule, parseCollectionXml,
  itemPages, pageScope, scopedModuleXml,
} from '../lib/openstax-source.mjs';
import { BOOK_PROFILES, bookProfileOf } from '../lib/books.mjs';
import { integerFlag, parseCliArgs } from '../lib/cli.mjs';
import { condensedPieces } from '../source/chemistry-shapes.mjs';
import { acceptedKeys } from '../../assets/js/lib/math/check-answer.mjs';
import { nuclearEquations } from '../../assets/js/lib/text/check-nuclear.mjs';
import { mathSpans, shortcodes } from '../lib/content.mjs';
import { mediaBindings } from '../lib/exercise-context.mjs';
import {
  CHAPTER_LEVEL_CLASSES, CHECK_UNDERSTANDING_CLASS, KEYED_ONLY_BOOKS, KEYED_SECTION_CLASSES, alignmentsApart, alternativeVectors, askedMeasures, atMoment, closingMeasure, componentAsked, measuredQuantities, namesSymbol, owedMeasures, sameMeasure, exactCoordinate, letterUnits, listedReplies, listedReplyAt, prefixOf, timesAsked, ofOtherPoint, replyOfThing, vectorsOfThings, ratioStated, partAsked, repeatedQuestions, caseAsked, unitOfAsked, symbolName, partBySigns, twoMeasures, unitPrint, vectorComponent, answerText, askedChange, answerDimensions, dimensionOf, keyedUnits, listMembers, memberAsked, askedQuantity, askedSpecies, askedStress, checkYourLearning, iceRow, listedSpeciesClauses, closedSet, closingStem, closingUnit, labelledQuantities, letteredAnswer, plain, printedNumerals, quotientAndDirection, readingRank, sequentialParts, sharedEnding, speciesClauses, splittingStem, stressClauses, texAsText, twoUnitAnswer, unitScore, firstLettered, unletteredFirstPart, unlinked,
} from '../lib/keyed-units.mjs';
import { ASKS_YES_NO, DISCLOSED_DEVIATIONS, JUDGED_VERBS, MATCH_FLOOR, REAGENT_ADDED, answerEquations, judgedVerdict, askedClosing, askedQuestionOf, atOtherFigures, declaredFigures, ionsNamedInWords, keyMembers, keyNumeral, lawsForReaction, questionReplies, sameNumeral, sourceMassActions, sourceRateLaws, speciesValues } from './verify-source-keys.mjs';

import { structureFailures } from './source-boxes.mjs';
import { unprintedLead } from './source-readings.mjs';

export { KEYED_ONLY_BOOKS, plain, sequentialParts };

/** The shortest verbatim run `runCoverage` credits. */
export const RUN = 4;

/** The evidence score an item needs to render an exercise: a verbatim run
 * covering this share of the stem, or `tokenSimilarity` ≥ MATCH_FLOOR. A
 * 0.5 run floor passed "Discuss the difference between generalized and
 * specialized transduction" on an unrelated item sharing four words. */
export const PASS_FLOOR = 0.6;

/** How much more nearly another exercise must read an item, as a whole, for
 * a part of this one to lose it (`coverage`, the exercise first). */
export const NEAR_MARGIN = 0.1;

/** The share of a source option list an item must print to render it by
 * its options alone. */
export const OPTION_FLOOR = 0.75;

/** The stem evidence an options match still needs (Biology 24.2's reworded
 * "Members of which phylum are all involved in close associations…" scores
 * 0.38 against its source stem; a different question over a shared option
 * list scores near 0). */
export const OPTION_STEM_FLOOR = 0.25;

/** Below this share of the source options, a multiplechoice is not the
 * exercise however its stem reads (a disclosed option correction replaces
 * one or two of four, never more). */
export const OPTION_CONFLICT_FLOOR = 0.5;

/** How much of an ask sentence must be transcribed verbatim for it to stand
 * for its whole stem (the context sentences dropped or moved). */
export const ASK_FLOOR = 0.8;

/** How surely an item must transcribe an UNKEYED exercise before a
 * keyed-only book is told it rendered one: an odd exercise and the even one
 * after it are often the same sentence with other numbers, so only a
 * near-verbatim stem, on an item no keyed exercise claimed, counts. */
export const UNKEYED_RENDERED_FLOOR = 0.9;

/** Source section classes that hold end-of-section exercises. */
export const EXERCISE_CLASSES = Object.freeze([
  'multiple-choice', 'fill-in-the-blank', 'true-false', 'matching',
  'short-answer', 'critical-thinking', 'free-response', 'visual-exercise',
  'interactive-exercise',
  // Chemistry 2e's one end-of-section class (November 9, 2026), and
  // University Physics's two (Physics 1 gate rulings, December 23, 2026):
  // before them every Physics page passed as "0 of 0". Its two
  // chapter-level classes are not here (`chapterLevelExercises`).
  ...KEYED_SECTION_CLASSES,
]);

/** The shelves whose books this gate reads: the prose books, and Chemistry,
 * whose graded items are numbers but whose rule is the same — an exercise
 * the book says it renders is on the page. */
export const COVERAGE_SHELVES = Object.freeze(['content/life-health-sciences/', 'content/physical-sciences/']);

// Books that render only the exercises the source KEYS are read through
// tools/lib/keyed-units.mjs (`KEYED_ONLY_BOOKS`; docs/subjects/chemistry.md
// "Exercises"): a keyed exercise, each lettered part of one, and each Check
// Your Learning must be rendered; an UNKEYED exercise must not be — it
// reports `omitted` when no item transcribes it and fails as
// `unkeyed-rendered` when one does.
const PART_CLASSES = new Set([...KEYED_SECTION_CLASSES, ...CHAPTER_LEVEL_CLASSES, CHECK_UNDERSTANDING_CLASS, 'check-your-learning']);

/**
 * Source exercises a page lawfully carries WITHOUT an item of its own, each
 * a reviewed decision. `kind`:
 *   'fold'        graded or self-checked inside the body Check Your
 *                 Understanding item named in `questions` — the two stems are
 *                 the same question reworded (docs/subjects/life-sciences.md,
 *                 "No source exercise is ever dropped…"), quoted in the
 *                 ledger note and named in the footer
 *   'conversion'  rendered by the items named in `questions` under a stem the
 *                 conversion had to reword (a figure-labeling question as one
 *                 item per label; a two-blank Fill in the Blank as a
 *                 multiplechoice)
 *   'omitted'     the one omission a playbook allows (docs/subjects/
 *                 life-sciences.md: options that differ only in typography),
 *                 its reason in the footer — or, in a book that renders only
 *                 what the source keys, the lettered part (`parts`) that a
 *                 keyed exercise's own answer letters no reply for. Such an
 *                 entry is refused where that answer does letter the part: a
 *                 part the page forgot is no omission
 * Every entry must still be needed (the exercise otherwise unrendered) and
 * every question it names must still be on the page, or the run fails.
 */
export const LISTED_EXERCISES = Object.freeze([
  {
    page: 'content/life-health-sciences/microbiology/01-an-invisible-world/02-a-systematic-approach.md',
    exercise: 'fs-id1171360530144',
    kind: 'omitted',
    questions: [
    ],
    reason: "Multiple Choice \"Which of the following is a correct usage of binomial nomenclature?\": all four options differ only in capitalization/italics, so a screen reader speaks one name four times (docs/subjects/microbiology.md); footer names the omission",
  },
  {
    page: 'content/life-health-sciences/microbiology/02-how-we-see-the-invisible-world/01-the-properties-of-light.md',
    exercise: 'fs-id1167793856869',
    kind: 'fold',
    questions: [
      "Explain why dispersion occurs when white light passes through a prism.",
    ],
    reason: "Short Answer \"Explain how a prism separates white light into different colors\" folded into the body CYU on dispersion; footer discloses",
  },
  {
    page: 'content/life-health-sciences/microbiology/03-the-cell/04-unique-characteristics-of-eukaryotic-cells.md',
    exercise: 'fs-id1172098265860',
    kind: 'fold',
    questions: [
      "Explain the difference between eukaryotic and prokaryotic flagella.",
    ],
    reason: "Short Answer on flagella differences folded into the Flagella and Cilia CYU (a sortbins); the playbook's own chapter-3 example; footer discloses",
  },
  {
    page: 'content/life-health-sciences/microbiology/06-acellular-pathogens/02-the-viral-life-cycle.md',
    exercise: 'fs-id1168329046696',
    kind: 'conversion',
    questions: [
      "Sort each description under the type of virus that enters a cell this way.",
    ],
    reason: "Short Answer on T-even phage vs animal virus entry graded as a sortbins from the penetration paragraphs; footer discloses",
  },
  {
    page: 'content/life-health-sciences/microbiology/06-acellular-pathogens/02-the-viral-life-cycle.md',
    exercise: 'fs-id1168329417902',
    kind: 'conversion',
    questions: [
      "Sort each description under the type of transduction it describes.",
    ],
    reason: "Short Answer on generalized vs specialized transduction graded as a sortbins; footer discloses",
  },
  {
    page: 'content/life-health-sciences/microbiology/06-acellular-pathogens/02-the-viral-life-cycle.md',
    exercise: 'fs-id1168329158934',
    kind: 'conversion',
    questions: [
      "Sort each description under the phage life cycle it describes.",
    ],
    reason: "Short Answer \"Differentiate between lytic and lysogenic cycles\" graded as a sortbins; footer discloses",
  },
  {
    page: 'content/life-health-sciences/microbiology/06-acellular-pathogens/03-isolation-culture-and-identification-of-viruses.md',
    exercise: 'fs-id1168327938027',
    kind: 'conversion',
    questions: [
      "In the figure above, what does the arrow labeled (A) point to?",
      "In the figure above, what does the arrow labeled (B) point to?",
    ],
    reason: "Critical Thinking \"Label the components indicated by arrows.\" rendered as one figure-keyed multiplechoice per arrow; footer discloses",
  },
  {
    page: 'content/life-health-sciences/microbiology/07-microbial-biochemistry/02-carbohydrates.md',
    exercise: 'fs-id1167663656759',
    kind: 'conversion',
    parts: ['(a)'],
    questions: [
      "Based on the position of its carbonyl group, is glucose an aldose or a ketose?",
      "Based on the position of its carbonyl group, is galactose an aldose or a ketose?",
      "Based on the position of its carbonyl group, is fructose an aldose or a ketose?",
    ],
    reason: "Critical Thinking part (a) (circle the functional groups; aldose or ketose) rendered as one multiplechoice per sugar. Part (b) (\"What are such compounds called?\") is NOT covered by this entry",
  },
  {
    page: 'content/life-health-sciences/microbiology/07-microbial-biochemistry/02-carbohydrates.md',
    exercise: 'fs-id1167663733917',
    kind: 'conversion',
    questions: [
      "Counting the carbon, hydrogen, and oxygen atoms in the linear structure shown, what is this monosaccharide's molecular formula?",
      "In the linear structure shown, which hydroxyl group reacts with the carbonyl carbon to close the ring drawn beside it?",
    ],
    reason: "Critical Thinking parts (a) and (b) rendered as two figure-keyed multiplechoice items; footer discloses",
  },
  {
    page: 'content/life-health-sciences/microbiology/07-microbial-biochemistry/03-lipids.md',
    exercise: 'fs-id1167662747221',
    kind: 'conversion',
    questions: [
      "Which of the following, together with saturated fatty acids, forms the esters found in waxes?",
    ],
    reason: "two-blank Fill in the Blank (waxes) rendered as a multiplechoice with \"fatty acids\" given in the stem, because the body never prints \"alcohols\"; footer discloses",
  },
  {
    page: 'content/life-health-sciences/microbiology/08-microbial-metabolism/01-energy-matter-and-enzymes.md',
    exercise: 'fs-id1167660226632',
    kind: 'fold',
    questions: [
      "What is the function of an electron carrier?",
    ],
    reason: "Short Answer on the function of NAD⁺/NADH and FAD/FADH₂ folded into the body CYU \"What is the function of an electron carrier?\"; footer discloses",
  },
  {
    page: 'content/life-health-sciences/microbiology/09-microbial-growth/01-how-microbes-grow.md',
    exercise: 'fs-id1172101780005',
    kind: 'conversion',
    questions: [
      "Which pair of tools is used to perform a direct count of total cells?",
    ],
    reason: "two-blank Fill in the Blank whose key exceeds four words, rendered as a multiplechoice keyed by the source's own list (docs/subjects/microbiology.md); footer discloses",
  },
  {
    page: 'content/life-health-sciences/microbiology/09-microbial-growth/04-temperature-and-microbial-growth.md',
    exercise: 'fs-id1172099381104',
    kind: 'conversion',
    parts: ['#1'],
    questions: [
      "Match the type of bacterium with its environment: which environment matches a psychrotroph?",
    ],
    reason: "Matching row \"psychotroph\" (a source misspelling) rendered as \"psychrotroph\"; footer discloses",
  },
  {
    page: 'content/life-health-sciences/microbiology/09-microbial-growth/06-media-used-for-bacterial-growth.md',
    exercise: 'fs-id1172097207889',
    kind: 'fold',
    questions: [
      "Distinguish selective and enrichment media: sort each phrase below by the type of medium it describes.",
    ],
    reason: "Short Answer on enrichment vs selective culture folded into the body CYU (a sortbins); footer discloses",
  },
  {
    page: 'content/life-health-sciences/microbiology/10-biochemistry-of-the-genome/03-structure-and-function-of-rna.md',
    exercise: 'fs-id1172100743582',
    kind: 'conversion',
    questions: [
      "Which labeled part of the figure marks the tRNA?",
      "Which labeled part of the figure marks the mRNA?",
      "Which labeled part of the figure marks the rRNA?",
    ],
    reason: "figure-labeling Critical Thinking rendered as three figure-keyed multiplechoice items; footer discloses",
  },
  {
    page: 'content/life-health-sciences/microbiology/11-mechanisms-of-microbial-genetics/01-the-functions-of-genetic-material.md',
    exercise: 'fs-id1167660181471',
    kind: 'fold',
    questions: [
      "How can cells have the same genotype but differ in their phenotype?",
    ],
    reason: "Short Answer \"Can two observably different cells have the same genotype? Explain.\" folded into the body CYU; footer discloses",
  },
  {
    page: 'content/life-health-sciences/microbiology/11-mechanisms-of-microbial-genetics/04-protein-synthesis-translation.md',
    exercise: 'fs-id1167663643475',
    kind: 'fold',
    questions: [
      "What happens when a stop codon is reached?",
      "What causes termination of translation?",
    ],
    reason: "Short Answer on translation termination folded into two body CYU bullets; footer discloses",
  },
  {
    page: 'content/life-health-sciences/microbiology/11-mechanisms-of-microbial-genetics/04-protein-synthesis-translation.md',
    exercise: 'fs-id1167663652892',
    kind: 'conversion',
    questions: [
      "Sort each property below under whether it describes translation in bacteria or in eukaryotes, using the comparison table above.",
    ],
    reason: "Short Answer on prokaryotic vs eukaryotic translation graded as a sortbins fed by the comparison table; footer discloses",
  },
  {
    page: 'content/life-health-sciences/microbiology/11-mechanisms-of-microbial-genetics/04-protein-synthesis-translation.md',
    exercise: 'fs-id1167661366134',
    kind: 'conversion',
    questions: [
      "Using the figure above, match each lettered leader line to the part of translation it points to.",
    ],
    reason: "figure-labeling Critical Thinking kept as a self-check over the lettered figure; footer discloses",
  },
  {
    page: 'content/life-health-sciences/microbiology/12-modern-applications-of-microbial-genetics/02-visualizing-and-characterizing-dna-rna-and-protein.md',
    exercise: 'fs-id1167742465559',
    kind: 'fold',
    questions: [
      "Compare RT-PCR and qPCR in terms of their respective purposes.",
    ],
    reason: "Critical Thinking on RT-PCR vs qPCR folded into the body CYU; footer discloses",
  },
  {
    page: 'content/life-health-sciences/microbiology/13-control-of-microbial-growth/01-controlling-microbial-growth.md',
    exercise: 'fs-id1167585899749',
    kind: 'fold',
    questions: [
      "Name at least two factors that can compromise the effectiveness of a disinfecting agent.",
    ],
    reason: "Short Answer on disinfectant effectiveness folded into the body CYU; the life-sciences playbook's own example of a lawful fold; footer discloses",
  },
  {
    page: 'content/life-health-sciences/microbiology/14-antimicrobial-drugs/06-testing-the-effectiveness-of-antimicrobials.md',
    exercise: 'fs-id1167661257086',
    kind: 'fold',
    questions: [
      "How does one use the information from a Kirby-Bauer assay to predict the therapeutic effectiveness of an antimicrobial drug in a patient?",
    ],
    reason: "Short Answer on Kirby-Bauer interpretation folded into the body CYU; footer discloses",
  },
  {
    page: 'content/life-health-sciences/microbiology/14-antimicrobial-drugs/06-testing-the-effectiveness-of-antimicrobials.md',
    exercise: 'fs-id1167661429692',
    kind: 'fold',
    questions: [
      "Compare and contrast MIC and MBC.",
    ],
    reason: "Short Answer \"What is the difference between MIC and MBC?\" folded into the body CYU; footer discloses",
  },
  {
    page: 'content/life-health-sciences/microbiology/17-innate-nonspecific-host-defenses/03-cellular-defenses.md',
    exercise: 'fs-id1172100981472',
    kind: 'fold',
    questions: [
      "Name three antimicrobial mechanisms of neutrophils.",
    ],
    reason: "Short Answer on three ways a neutrophil destroys bacteria folded into the body CYU; footer discloses",
  },
  {
    page: 'content/life-health-sciences/microbiology/20-laboratory-analysis-of-the-immune-response/02-detecting-antigen-antibody-complexes.md',
    exercise: 'fs-id1167661533088',
    kind: 'fold',
    questions: [
      "In a complement fixation test, if the serum turns pink, does the patient have antibodies to the antigen or not? Explain.",
    ],
    reason: "Short Answer on hemolysis in complement fixation folded into the body CYU (graded multiplechoice); footer discloses",
  },
  {
    page: 'content/life-health-sciences/anatomy-physiology/03-the-cellular-level-of-organization/06-cellular-differentiation.md',
    exercise: 'fs-id1183443',
    kind: 'conversion',
    questions: [
      "Arrange the following terms in order of increasing specialization: oligopotency, pluripotency, unipotency, multipotency.",
    ],
    reason: "Review Question rendered as the same multiplechoice with the source's \"pleuripotency\" corrected to \"pluripotency\" in the stem and every option (erratum 1807; DISCLOSED_DEVIATIONS kind key); footer discloses",
  },
  {
    page: 'content/physical-sciences/physics-1/09-linear-momentum-and-collisions/chapter-review.md',
    exercise: 'fs-id1167132278372',
    kind: 'omitted',
    parts: ['(d)'],
    questions: [
    ],
    reason: 'Challenge Problem 114(d), a comparison of the results of (b) and (c): the source’s answer letters a to c and prints nothing for d; footer names the omission',
  },
]);

/**
 * Values a Physics answer prints on the way to the one its part asks, which no
 * item carries: `owedMeasures` tells most of the working from the result, and
 * these it cannot, because they are of the kind the question asks or stand
 * under its symbol (Physics 1, Chapter 3, the parent's decisions of December
 * 24, 2026). Never a place for a value the stem asks: a stem that asks for the
 * working itself ("show your steps") takes a self-check that prints it.
 *
 *   exercise  the CNXML id
 *   part      its letter, or null for an exercise with no parts
 *   printed   the value, word for word as this gate's own message prints it
 *             ("a = −40.0 m/s²")
 *   reason    why no item asks for it
 *
 * An entry is a reviewed decision and is checked on every page of its module
 * (`staleWorking`, `coverage`): it fails when the source does not print the
 * value in that part, and when an item of the page carries it.
 */
export const WORKING_VALUES = Object.freeze([
  {
    module: 'm58282', exercise: 'fs-id1168329063635', part: 'b', printed: '2',
    reason: 'printed 3.29(b) compares the blast wave with the speed of sound as "263% … or about Mach 2": one comparison said twice, and the data give Mach 2.6, so the item keys the percent',
  },
  {
    module: 'm58285', exercise: 'fs-id1168326972751', part: 'c', printed: 'a = −40.0 m/s²',
    reason: 'printed 3.61(c) asks the acceleration in multiples of g alone; the source works it out in meters per second squared first',
  },
  {
    module: 'm58286', exercise: 'fs-id1168325780878', part: 'b', printed: '0.75 s',
    reason: 'printed 3.77(b) asks how long the tourist has; the time at which the sound is heard is subtracted on the way there',
  },
  {
    module: 'm58286', exercise: 'fs-id1168327942440', part: 'b', printed: '0.82 s',
    reason: 'printed 3.71(b) asks how long the diver is in the air; 0.82 s is the time up and back down to the board, which the source works through on the way to 1.14 s',
  },
  {
    module: 'm58287', exercise: 'fs-id1168055190126', part: 'c', printed: 'x = 1.16 m',
    reason: 'Challenge Problem (c) asks the time at which the position is a maximum; the source compares the positions at its two times to choose one, and part (e) asks for the maximum position',
  },
  {
    module: 'm58289', exercise: 'fs-id1165038192575', part: 'b', printed: 'v_avg = ⟨i: 84⟩ m/s',
    reason: 'Check Your Understanding 4.1(b) asks whether the average velocity equals the instantaneous one; the source works the average out to compare them, and the item asks the comparison',
  },
  {
    module: 'm58289', exercise: 'fs-id1165038192575', part: 'b', printed: 'v(3.0s) = ⟨i: 81.0⟩ m/s',
    reason: 'Check Your Understanding 4.1(b) prints part (a)’s velocity again to compare with it, and part (a)’s item asks it',
  },
  {
    module: 'm58290', exercise: 'fs-id1165038303902', part: 'd', printed: 'v(1.0s) = ⟨i: 6.0, j: −21.0, k: 10.0⟩ m/s',
    reason: 'printed 4.29(d) asks the speeds; the source prints the velocity at each time first',
  },
  {
    module: 'm58290', exercise: 'fs-id1165038303902', part: 'd', printed: 'v(3.0s) = ⟨i: 18.0, j: −189.0, k: 0.37⟩ m/s',
    reason: 'printed 4.29(d) asks the speeds; the source prints the velocity at each time first',
  },
  {
    module: 'm58291', exercise: 'fs-id1165166622226', part: 'a', printed: 't = 12.8 s',
    reason: 'printed 4.37(a) asks the horizontal distance; the time of flight, printed 4.36’s, is worked out on the way there',
  },
  {
    module: 'm58291', exercise: 'fs-id1165166622226', part: 'b', printed: 'v_y = 125.0 m/s',
    reason: 'printed 4.37(b) asks the size of the velocity at impact; the source finds its components first',
  },
  {
    module: 'm58291', exercise: 'fs-id1165166622226', part: 'b', printed: 'v_x = 439.0 m/s',
    reason: 'printed 4.37(b) asks the size of the velocity at impact; the source finds its components first',
  },
  {
    module: 'm58291', exercise: 'fs-id1165166625989', part: null, printed: 't = 4.3 s',
    reason: 'printed 4.41 asks where the ball lands; the time it falls is worked out on the way there',
  },
  {
    module: 'm58291', exercise: 'fs-id1165166481497', part: 'a', printed: '1.1 s',
    reason: 'printed 4.59(a) asks the launch angle; the time the receiver takes is worked out on the way there',
  },
  {
    module: 'm58291', exercise: 'fs-id1165166481497', part: 'a', printed: '10 m',
    reason: 'printed 4.59(a) asks the launch angle; 10 m is what the receiver still has to run, 20.0 m less the 10 m the stem gives',
  },
  {
    module: 'm58292', exercise: 'fs-id1165169065802', part: null, printed: 'T = 1.94 × 10^{7} s',
    reason: 'printed 4.65 asks the centripetal acceleration; the source turns the period into seconds first',
  },
  {
    module: 'm58292', exercise: 'fs-id1165169065802', part: null, printed: 'v = 3.5 × 10^{4} m/s',
    reason: 'printed 4.65 asks the centripetal acceleration; the source finds the orbital speed first',
  },
  {
    module: 'm58293', exercise: 'fs-id1165039265574', part: 'b', printed: 'v_SG = −13.0 m/s',
    reason: 'printed 4.73(b) asks how long the return takes; the source finds the bird’s velocity over the ground first',
  },
  {
    module: 'm58293', exercise: 'fs-id1165039340114', part: 'a', printed: 'v_BS = 11 km/h',
    reason: 'printed 4.75(a) asks the time; the source finds the boat’s velocity relative to the shore first',
  },
  {
    module: 'm58293', exercise: 'fs-id1165039340114', part: 'b', printed: 'v_BS = −5 km/h',
    reason: 'printed 4.75(b) asks the time; the source finds the boat’s velocity relative to the shore first',
  },
  {
    module: 'm58293', exercise: 'fs-id1165039340114', part: 'e', printed: 'v_BS = 8.54 km/h',
    reason: 'printed 4.75(e) asks the time and the distance downstream; the source prints the boat’s speed relative to the shore and does not use it',
  },
  {
    module: 'm58293', exercise: 'fs-id1165039323750', part: null, printed: '25.0 m/s',
    reason: 'printed 4.81 asks accelerations; the source turns the stem’s three speeds into meters per second first',
  },
  {
    module: 'm58293', exercise: 'fs-id1165039323750', part: null, printed: '2.5 m/s',
    reason: 'printed 4.81 asks accelerations; the source turns the stem’s three speeds into meters per second first',
  },
  {
    module: 'm58293', exercise: 'fs-id1165039323750', part: null, printed: '16.7 m/s',
    reason: 'printed 4.81 asks accelerations; the source turns the stem’s three speeds into meters per second first',
  },
  {
    module: 'm58293', exercise: 'fs-id1165039309472', part: null, printed: '\\omega^2\\omega = 0.89 rad/s',
    reason: 'printed 4.87 asks the velocity; the source finds the angular speed first, and prints it straight after “5.0 m ω²”, so the gate reads the two symbols as one',
  },
  {
    module: 'm58293', exercise: 'fs-id1165039244714', part: null, printed: 'v = 3072.5 m/s',
    reason: 'printed 4.97 asks the acceleration; the source finds the satellite’s speed first',
  },
  {
    module: 'm58293', exercise: 'fs-id1165039247940', part: 'a', printed: 'v_0x^2 = 30.0 m/s',
    reason: 'printed 4.99(a) asks the initial speed; the source finds its horizontal component first (its label is the square the working ends on)',
  },
  {
    module: 'm58293', exercise: 'fs-id1165039247940', part: 'a', printed: 'v_0y = 25.2 m/s',
    reason: 'printed 4.99(a) asks the initial speed; the source finds its vertical component first',
  },
  {
    module: 'm58297', exercise: 'fs-id1165039507155', part: null, printed: 't_2 = 6.173 s',
    reason: 'printed 5.25 asks the time of the whole race; the source finds the time of its second stage first',
  },
  {
    module: 'm58297', exercise: 'fs-id1165039466306', part: null, printed: 'a = −7.80 m/s²',
    reason: 'printed 5.35 asks the net force; the source finds the acceleration first',
  },
]);

/**
 * Drawings of a Physics answer that no item shows: a vector diagram the source
 * sets beside the working of an exercise whose stem asks for no drawing and
 * whose answer its fill-ins carry (Physics 1, Chapter 4, the parent's decision
 * 8 of December 24, 2026). The page's footer says once that they are not
 * shown. Never a place for a drawing the stem asks for ("sketch the
 * trajectory"): that takes a self-check that shows it.
 *
 *   exercise  the CNXML id
 *   media     the image's file name without its extension, as the source has it
 *   reason    why no item shows it
 *
 * An entry is a reviewed decision and is checked on its page
 * (`staleDrawings`): it fails when that answer prints no such image, when the
 * page shows it, and when the page nowhere says "not shown".
 */
export const DRAWINGS_NOT_SHOWN = Object.freeze([
  {
    module: 'm58293', exercise: 'fs-id1165039273506', media: 'CNX_UPhysics_04_05_Boatriv_img',
    reason: 'Check Your Understanding 4.6 asks the boat’s velocity with respect to Earth and no drawing; two fill-ins carry its speed and its direction',
  },
  {
    module: 'm58293', exercise: 'fs-id1165039340114', media: 'CNX_UPhysics_04_05_Ex12c_img',
    reason: 'printed 4.75(c) asks a direction and no drawing; a fill-in carries it',
  },
  {
    module: 'm58293', exercise: 'fs-id1165039340114', media: 'CNX_UPhysics_04_05_Ex12e_img',
    reason: 'printed 4.75(e) asks a time and a distance and no drawing; two fill-ins carry them',
  },
  {
    module: 'm58293', exercise: 'fs-id1165039333594', media: 'CNX_UPhysics_04_05_Ex16_img',
    reason: 'printed 4.77 asks the speed and the direction of the wind and no drawing; two fill-ins carry them',
  },
]);

/** What is wrong with a module's `DRAWINGS_NOT_SHOWN` entries on its page (`markdown`). */
export function staleDrawings(section, source, markdown, unshown = DRAWINGS_NOT_SHOWN) {
  return unshown.filter((entry) => entry.module === section.moduleId && source.exercises.some((exercise) => exercise.id === entry.exercise)).flatMap((entry) => {
    const printed = [...source.answerMedia].some(([unit, files]) => unit.replace(/\([a-z]\)$/, '') === entry.exercise && files.includes(entry.media));
    if (!printed) return [`DRAWINGS_NOT_SHOWN files ${entry.media} for ${entry.exercise}, whose answer prints no such image — drop the stale entry`];
    if (markdown.includes(entry.media)) return [`DRAWINGS_NOT_SHOWN files ${entry.media} as a drawing the page does not show, and the page shows it — drop the entry`];
    return /\bnot shown\b/.test(markdown) ? [] : [`DRAWINGS_NOT_SHOWN files ${entry.media} for ${entry.exercise}, and the page does not say that the drawing is not shown — name it in the footer`];
  });
}

/** The id of the unit a `WORKING_VALUES` entry is of. */
const workingUnit = ({ exercise, part }) => (part ? `${exercise}(${part})` : exercise);

/**
 * The entries of `working` for a module that name no part of it: an exercise
 * the module does not print, or a part the exercise does not have. An
 * exercise of the module's other page (its section, or its Chapter Review) is
 * that page's to judge.
 */
export function staleWorking(section, source, moduleXml, working = WORKING_VALUES) {
  return working.filter((entry) => entry.module === section.moduleId).flatMap((entry) => {
    if (!new RegExp(`\\bid="${entry.exercise}"`).test(moduleXml)) return [`WORKING_VALUES names ${entry.exercise}, which ${section.moduleId} does not print — drop the stale entry`];
    const own = source.exercises.find((exercise) => exercise.id === entry.exercise);
    if (!own || unitsOf(own).some((unit) => unit.id === workingUnit(entry))) return [];
    return [`WORKING_VALUES names ${workingUnit(entry)}, which is no part of ${entry.exercise} — drop the stale entry`];
  });
}

/* ---- source side ---------------------------------------------------------- */

/** Prose of a node with its option lists left out (the stem). */
function stemOf(node) {
  const parts = [];
  const visit = (candidate) => {
    if (typeof candidate === 'string') { parts.push(candidate); return; }
    if (['list', 'table', 'media', 'figure'].includes(localName(candidate))) return;
    for (const child of candidate.children || []) visit(child);
  };
  visit(node);
  return normalizeWhitespace(parts.join(' '));
}

/** The text of a node, every element boundary a space (so `CO<sub>2</sub>`
 * reads "CO 2", the way normalizeText splits a page's `CO₂`). */
const spacedText = (node) => {
  const parts = [];
  const visit = (candidate) => {
    if (typeof candidate === 'string') { parts.push(candidate); return; }
    for (const child of candidate.children || []) visit(child);
  };
  visit(node);
  return normalizeWhitespace(parts.join(' '));
};

/**
 * Every end-of-section exercise of a module:
 *   { id, cls, stem, options, pools }
 * `pools` is set for a Matching exercise: its two columns' entries, the
 * blanks and letter prefixes stripped.
 */
/** The stem of the exercise of another module a problem links to, as `{ refersStem, refersModule }`, or null (`linkedModule`). */
function crossModuleStem(problem) {
  for (const link of descendants(problem, (child) => localName(child) === 'link' && child.attributes['target-id'] && child.attributes.document)) {
    const other = linkedModule(link.attributes.document);
    if (!other) continue;
    const target = descendants(parseXml(other), (child) => localName(child) === 'exercise' && child.attributes.id === link.attributes['target-id'])[0];
    const theirs = target ? firstElement(target, 'problem') : null;
    if (theirs) return { refersStem: stemOf(theirs), refersModule: link.attributes.document };
  }
  return null;
}

/**
 * `scope` (`pageScope`) says whose exercises they are: a section page's, the
 * module's own classes, or a Chapter Review page's, the chapter-level ones.
 */
export function sourceExercises(xml, { scope = 'section' } = {}) {
  const document = parseXml(xml);
  const classes = scope === 'chapter' ? CHAPTER_LEVEL_CLASSES : EXERCISE_CLASSES;
  const found = [];
  const walk = (node, cls) => {
    if (typeof node === 'string') return;
    const name = localName(node);
    const nodeClass = node.attributes?.class || '';
    const here = (name === 'section' && classes.includes(nodeClass)) || (scope === 'section' && name === 'note' && nodeClass === CHECK_UNDERSTANDING_CLASS) ? nodeClass : cls;
    if (name === 'exercise') {
      if (!here) return; // a body exercise (none in these books) is not end matter
      const problem = firstElement(node, 'problem');
      if (!problem) return;
      const list = descendants(problem, (child) => localName(child) === 'list')[0];
      const options = list ? elementChildren(list, 'item').map((item) => spacedText(item)) : [];
      const exercise = {
        id: node.attributes.id || '', cls: here, stem: stemOf(problem), options, pools: null,
        keyed: Boolean(firstElement(node, 'solution')),
        // A keyed-only book's stem with its images marked, so a lettered
        // part that is only an image is still a part (keyed-units.mjs).
        ...(PART_CLASSES.has(here) ? { marked: splittingStem(node, document) } : {}),
        // …and its answer, which says whether its parts are a closed set the
        // learner chooses one of (keyed-units.mjs `closedSet`).
        ...(PART_CLASSES.has(here) && firstElement(node, 'solution') ? { answer: answerText(firstElement(node, 'solution')) } : {}),
      };
      // A keyed stem that points at an exercise of ANOTHER module (20.4's
      // printed 61 and 63, one text but for the link): that exercise's stem,
      // which `scoreItem` reads to order two such stems' equal scores.
      if (exercise.keyed) {
        const cross = crossModuleStem(problem);
        if (cross) Object.assign(exercise, cross);
      }
      if (here === 'matching') {
        // A Matching table's left cells are blanks ("___chitin") and its
        // right cells lettered entries ("A. energy storage polymer…"); the
        // two columns are independent POOLS, not pairs (row 1's left cell
        // is not row 1's answer), and CNXML sometimes crams a whole column
        // into one cell ("tRNA ___rRNA ___mRNA"), so each column is split
        // on its own markers.
        const left = [];
        const right = [];
        for (const row of descendants(problem, (child) => localName(child) === 'row')) {
          const entries = elementChildren(row, 'entry').map((entry) => spacedText(entry));
          left.push(...(entries[0] || '').split(/_{2,}/));
          right.push(...(entries[1] || '').split(/(?:^|\s)[A-Za-z]\s*[.)]\s+/));
        }
        const clean = (pool) => pool.map((entry) => normalizeWhitespace(entry)).filter(Boolean);
        if (left.length) exercise.pools = [clean(left), clean(right)];
      }
      found.push(exercise);
      return;
    }
    for (const child of node.children || []) walk(child, here);
  };
  walk(document, null);
  // A keyed-only book's Check Your Learning questions (keyed-units.mjs).
  for (const check of scope === 'chapter' ? [] : checkYourLearning(document)) {
    found.push({ id: check.id, cls: check.cls, stem: check.stem, marked: check.marked, answer: check.answer, options: [], pools: null, keyed: check.keyed });
  }
  const checkQuestions = descendants(document, (node) => localName(node) === 'note'
    && /check-your-understanding/.test(node.attributes.class || ''))
    .flatMap((note) => descendants(note, (node) => localName(node) === 'item'))
    .map((item) => spacedText(item))
    .filter(Boolean);
  // The drawings each keyed unit's answer is (keyed-units `answerMedia`), by
  // unit id: a part answered by a drawing alone owes a self-check that shows
  // it (`piecesLacking`).
  const keyed = keyedUnits(document);
  // (A University Physics answer that prints the stem's own figure again owes no drawing.)
  const stemAlts = new Map(descendants(document, (node) => localName(node) === 'exercise').map((exercise) => [exercise.attributes?.id,
    descendants(exercise, (node) => localName(node) === 'problem').flatMap((problem) => descendants(problem, (node) => localName(node) === 'media')).map((media) => media.attributes?.alt ?? '')]));
  const drawn = (unit) => (unit.measured === undefined ? unit.answerMedia ?? []
    : (unit.answerMedia ?? []).filter((_, at) => !(stemAlts.get(unit.group ?? unit.id) ?? []).some((alt) => sameFigureAlt(alt, unit.answerAlts?.[at]))));
  const answerMedia = new Map(keyed.filter((unit) => drawn(unit).length).map((unit) => [unit.id, drawn(unit)]));
  // A University Physics unit's measured answer, by unit id (`quantitiesLacking`).
  const measured = new Map(keyed.filter((unit) => unit.measured !== undefined).map((unit) => [unit.id, unit.measured]));
  // A Physics stem that lost its "(a)" is divided as the keys gate divides it.
  // …and by the words its parts share (`sharedEnding`, `unitsOf`).
  if (measured.size) for (const exercise of found) exercise.physics = true;
  // …and the words of a problem that repeats another's, beside the parts and the lead-in it borrows (`unitScore`).
  for (const exercise of found) {
    const theirs = keyed.find((unit) => (unit.group ?? unit.id) === exercise.id);
    if (theirs?.referring) exercise.referring = theirs.referring;
    if (theirs?.fromExample) exercise.fromExample = true;
    if (theirs?.ownWords) Object.assign(exercise, { ownWords: theirs.ownWords, refersTo: theirs.refersTo, refersStem: theirs.refersStem });
  }
  if (measured.size) for (const exercise of found) if (unletteredFirstPart({ answer: exercise.answer, measured: '' }, exercise.marked ?? exercise.stem)) exercise.marked = firstLettered(exercise.marked ?? exercise.stem);
  // …and an answer in cases, "If crate goes up: … If crate goes down: …" (keyed-units `answerCases`).
  const cases = new Map(keyed.filter((unit) => unit.cases).map((unit) => [unit.id, unit.cases]));
  return { exercises: found, checkQuestions, answerMedia, ...(measured.size ? { measured, cases } : {}) };
}

/**
 * A module's chapter-level exercises — University Physics's Additional and
 * Challenge Problems, which the last module of a chapter holds — as
 * `{ keyed, unkeyed }` counts (Physics 1 gate rulings, December 23, 2026).
 * They go on the Chapter Review page, never on that module's section page:
 * `sourceExercises` leaves them out of a section page's, so the last section
 * of a chapter is not failed for exercises it rightly does not hold, and
 * `awaitingReview` counts those of every chapter whose review page is not on
 * disk, so they are not forgotten either.
 */
export function chapterLevelExercises(xml) {
  const counts = { keyed: 0, unkeyed: 0 };
  if (!CHAPTER_LEVEL_CLASSES.some((cls) => String(xml).includes(`class="${cls}"`))) return counts;
  const sections = descendants(parseXml(xml), (node) => localName(node) === 'section' && CHAPTER_LEVEL_CLASSES.includes(node.attributes.class));
  for (const exercise of sections.flatMap((section) => descendants(section, (node) => localName(node) === 'exercise'))) {
    counts[firstElement(exercise, 'solution') ? 'keyed' : 'unkeyed'] += 1;
  }
  return counts;
}

/* ---- page side ------------------------------------------------------------ */

// `plain` — the fold both sides are compared under — is keyed-units.mjs's,
// re-exported above.

/** The footer: the `<small>This section is adapted…` paragraph (the page's
 * attribution and `Changes:` clause). Empty when the page has none. */
export function footerOf(markdown) {
  const index = markdown.search(/^<small>[^\n]*adapted from/im);
  return index === -1 ? '' : markdown.slice(index);
}

/**
 * The texts on a page that can stand for a source exercise:
 *   items     one entry per graded/self-check shortcode — its question, plus
 *             a multiplechoice's options or a sortbins' item labels
 *   callouts  each callout's inner text (a counterpart for an Interactive
 *             Link Question only)
 * The footer is excluded from both: a footer that quotes a stem is a
 * disclosure, not a rendering.
 */
export function pageTexts(markdown) {
  const footer = footerOf(markdown);
  const body = footer ? markdown.slice(0, markdown.length - footer.length) : markdown;
  const items = [];
  const figures = mediaBindings(body);
  for (const name of ['multiplechoice', 'textin', 'selfcheck', 'sortbins', 'fillin']) {
    for (const sc of shortcodes(body, name)) {
      // A link is not a word of the stem: its target is not read (keyed-units.mjs `unlinked`).
      const question = unlinked(sc.params.question || '');
      let options = [];
      if (name === 'multiplechoice') options = sc.inner.split('\n').map((line) => line.trim()).filter(Boolean);
      if (name === 'sortbins') {
        options = [...sc.inner.matchAll(/"label"\s*:\s*"((?:[^"\\]|\\.)*)"/g)].map((match) => match[1]);
      }
      items.push({
        type: name,
        question,
        options,
        text: [question, ...options].join(' \n '),
        // A sortbins' bins, for a part that lists its letters (keyed-units.mjs `sortedLetters`).
        ...(name === 'sortbins' ? { bins: sortedBins(sc.inner) } : {}),
        line: body.slice(0, sc.index).split('\n').length,
        // The source image the item is bound to ("the figure above").
        figure: figures.get(`${name}:${sc.index}`) || '',
        // A self-check's model answer (before its rubric), for a part
        // answered with several named quantities (`quantitiesLacking`).
        ...(name === 'selfcheck' ? { model: String(sc.inner || '').split('===CHECKS===')[0] } : {}),
        // A fill-in's key, for a species whose label the source misprints
        // (`clausesLacking`), and its further keys, for an answer that is
        // either of two vectors (`acceptsAlternative`).
        ...(name === 'fillin' ? { answer: sc.params.answer ?? '', accept: sc.params.accept ?? '', form: sc.params.answerForm ?? '' } : {}),
        // A choice's keyed option, for a reply the page corrects (`quantitiesLacking`).
        ...(name === 'multiplechoice' ? { chosen: String(sc.params.answer ?? '').trim() } : {}),
        // A text-in's form and key, for an answer in pieces (`piecesLacking`).
        ...(name === 'textin' ? { form: sc.params.answerForm ?? '', answer: sc.params.answer ?? '' } : {}),
      });
    }
  }
  const callouts = [...shortcodes(body, 'callout')].map((sc) => sc.inner);
  return { items, callouts, footer };
}

/** A sortbins' bin names, or [] where its config does not parse (the lint's to name). */
function sortedBins(inner) {
  try { return JSON.parse(String(inner).trim()).bins ?? []; } catch { return []; }
}

/* ---- matching ------------------------------------------------------------- */

const padded = (value) => ` ${value} `;

/**
 * The share of a stem's words that sit in a verbatim run of at least
 * `minRun` words the haystack also prints (both `plain`). A verbatim stem
 * scores 1; a stem whose lead-in moved into a figure caption, or that the
 * page split across two items, scores its transcribed share; a stem that
 * only shares "which of the following is a" with an item scores that
 * phrase's share of its length, which is why the gate reads this as a SCORE
 * for a one-to-one assignment and never as a bare yes/no.
 */
export function runCoverage(stem, haystack, minRun = RUN) {
  const words = stem.split(' ').filter(Boolean);
  if (!words.length) return 0;
  const hay = padded(haystack);
  if (words.length < minRun) return hay.includes(padded(words.join(' '))) ? 1 : 0;
  const covered = new Array(words.length).fill(false);
  for (let start = 0; start + minRun <= words.length; start++) {
    let end = start;
    while (end < words.length && hay.includes(padded(words.slice(start, end + 1).join(' ')))) end++;
    if (end - start >= minRun) for (let index = start; index < end; index++) covered[index] = true;
  }
  return covered.filter(Boolean).length / words.length;
}

/** The share of a source option list the item prints among its own options
 * or labels (order-free). A reworded stem over the source's own options is
 * the same exercise; so is a select-all turned into a sortbins whose labels
 * are the source options (docs/subjects/life-sciences.md, Multiple choice). */
export function optionCoverage(sourceOptions, item) {
  if (sourceOptions.length < 2 || !item.options.length) return 0;
  const page = new Set(item.options.map(tight));
  return sourceOptions.filter((option) => page.has(tight(option))).length / sourceOptions.length;
}

/** An option compared with every space removed: the source's
 * `G<sub>1</sub> checkpoint` reads "G 1 checkpoint" where the page writes
 * "G1 checkpoint" (verify-source-keys' `compact` for the same reason). */
export const tight = (value) => plain(value).replace(/ /g, '');

/** How well a short source phrase (a Matching entry) reads as an item's
 * question: verbatim inside it, or most of its vocabulary. */
const phraseScore = (phrase, question) => Math.max(
  runCoverage(plain(phrase), plain(question)),
  tokenSimilarity(phrase, question),
);

/** The sentences of a stem that ASK something — a question, a blank, or an
 * imperative — as opposed to the context a stem opens with ("The figure
 * depicts…", "Two types of toxins are…"). A page may drop that context or
 * move it into a figure caption, so an ask sentence transcribed in full
 * renders the stem on its own. */
const ASK_START = /^(?:identify|explain|describe|name|list|compare|contrast|label|draw|discuss|differentiate|distinguish|predict|suggest|propose|justify|give|state|define|why|how|what|which|where|when|who|is|are|does|do|can|would|should)\b/i;
export function askSentences(stem) {
  return stem.split(/(?<=[.?!])\s+(?=[A-Z(])/)
    .map((sentence) => sentence.trim())
    .filter((sentence) => /\?|_{2,}/.test(sentence) || ASK_START.test(sentence));
}

/** How much of a stem a text transcribes verbatim: the whole stem's
 * `runCoverage`, or an ask sentence's when that sentence is (nearly) all
 * there. */
export function transcribed(stem, text) {
  const haystack = plain(text);
  const asks = askSentences(stem)
    .filter((sentence) => sentence.split(' ').length >= RUN)
    .map((sentence) => runCoverage(plain(sentence), haystack));
  return Math.max(runCoverage(plain(stem), haystack), ...asks.map((value) => (value >= ASK_FLOOR ? value : 0)));
}

/** One exercise unit against one page item: the evidence that the item
 * renders it, as { score, how }. */
export function scoreItem(unit, item) {
  if (unit.poolEntry !== undefined) {
    // A Matching entry is one multiplechoice: the entry is the stem and the
    // OTHER column is the option list.
    const options = new Set(item.options.map(tight));
    const other = unit.otherPool.filter((entry) => options.has(tight(entry))).length / unit.otherPool.length;
    if (other < OPTION_FLOOR) return { score: 0, how: null };
    const score = phraseScore(unit.poolEntry, item.question);
    return { score, how: 'matching-row' };
  }
  if (unit.choices) {
    // One of a closed set (keyed-units.mjs `closedSet`): a multiple choice
    // that asks the lead-in and offers every part as an option.
    if (item.type !== 'multiplechoice') return { score: 0, how: null, tie: 0 };
    const reading = unitScore(unit, item.question, item);
    return reading.score > 0 ? { score: Math.max(reading.score, PASS_FLOOR), how: 'choices', tie: readingRank(reading) } : { score: 0, how: null, tie: 0 };
  }
  if (unit.partText !== undefined) {
    // A lettered part of a keyed-only book's exercise: the item's question
    // must print the part itself beside a lead-in that reads like the
    // exercise's (keyed-units.mjs `unitScore`). Sibling parts share every
    // word but their own, so nothing weaker tells them apart.
    const reading = unitScore(unit, item.question, item);
    const { score } = reading;
    return score > 0 ? { score, how: score === 1 ? 'part' : 'part-restated', tie: readingRank(reading), near: reading.near ?? 0 } : { score: 0, how: null, tie: 0 };
  }
  // "Answer the preceding problem using polar coordinates." is read as the keys gate reads it (keyed-units `referringWords`).
  if (unit.ownWords) {
    const reading = unitScore(unit, item.question, item);
    if (reading.score > 0) return { score: Math.max(reading.score, PASS_FLOOR), how: 'referring', tie: readingRank(reading), near: reading.near ?? 0 };
  }
  // One member of an unlettered list asked as a multiple choice (6.5's yes
  // or no; 7.1's categories, the member after the question's last colon):
  // the member printed under the exercise's lead-in is this exercise's,
  // whatever an unkeyed twin's lettered part of the same symbol reads.
  if (item.type === 'multiplechoice' && unit.partText === undefined) {
    const reading = unitScore(unit, item.question, item);
    if (reading.score === 1 && reading.exact > 0) return { score: 1, how: 'member', tie: readingRank(reading) };
  }
  const stem = plain(unit.stem);
  const run = transcribed(unit.stem, item.text);
  const similar = item.question ? tokenSimilarity(unit.stem, item.question) : 0;
  const options = optionCoverage(unit.options || [], item);
  // A figure-bound Matching or list question ("Match the culture tube with
  // … facultative anaerobe, obligate anaerobe, …") rendered as one
  // multiplechoice per figure part: every option the item offers is one
  // the stem itself lists.
  // Options that are words: "> 1", "< 1", "≈ 1" (13.2) read as the bare
  // numeral "1", which any stem prints.
  const listed = item.options.length >= 3 && item.options.every((option) => /[a-z]/.test(plain(option)) && padded(stem).includes(padded(plain(option)))) ? 1 : 0;
  // A similarity at the MATCH_FLOOR the key cross-check trusts counts as
  // passing evidence even below the run floor.
  const similarScore = similar >= MATCH_FLOOR ? Math.max(similar, PASS_FLOOR) : similar;
  // Options alone are not enough: a page's author-built filler or a body
  // item may reuse a source option list ("Who was the first to describe
  // cells…" and "Who invented the compound microscope?" share one list of
  // names), so the stem must also read like the exercise's.
  const optionScore = options >= OPTION_FLOOR && Math.max(run, similar) >= OPTION_STEM_FLOOR ? options : 0;
  // A multiplechoice over a DIFFERENT option list is a different question,
  // however much stem it shares ("Viruses_______." against any item that
  // says "viruses"; a filler built from the sentence an exercise quotes).
  if ((unit.options || []).length >= 2 && item.type === 'multiplechoice' && item.options.length >= 2
    && options < OPTION_CONFLICT_FLOOR) {
    return { score: 0, how: null, tie: 0 };
  }
  const best = Math.max(run, similarScore, optionScore, listed);
  const how = best === 0 ? null : best === run ? 'run' : best === similarScore ? 'similar' : best === listed ? 'stem-lists-options' : 'options';
  // `tie` orders equal scores: two exercises sharing one option list
  // (Biology 13.1's two recombination-frequency questions) go to the item
  // whose stem reads like theirs.
  // …and two stems that are one text but for the exercise of another module
  // each points at go to the item that restates more of that exercise.
  const restated = unit.refersModule && unit.refersStem && item.question ? tokenSimilarity(unit.refersStem, item.question) : 0;
  return { score: best, how, tie: run + similar + restated, near: similar };
}

/** Whether a page question transcribes one of the module's body Check Your
 * Understanding questions. */
export const isCheckQuestion = (question, checkQuestions) => checkQuestions.some((check) => (
  runCoverage(plain(check), plain(question)) >= PASS_FLOOR || tokenSimilarity(check, question) >= MATCH_FLOOR));

/** Split a multi-part stem ("… (a) How many…? (b) Identify…") into its
 * parts, the shared lead-in dropped; null when the stem has no parts. */
export function stemParts(stem) {
  const pieces = stem.split(/\s*\(([a-h])\)\s+/);
  if (pieces.length < 5) return null; // lead-in, "a", part, "b", part at least
  const parts = [];
  for (let index = 1; index + 1 < pieces.length; index += 2) parts.push({ label: pieces[index], text: pieces[index + 1] });
  return parts;
}

/** The units a page must render for one exercise: the exercise itself; one
 * unit per part of a multi-part stem; one unit per entry of the Matching
 * column the page asks about (chosen per page — see `coverage`). */
function unitsOf(exercise, orientation = 0) {
  if (exercise.pools) {
    const [asked, other] = orientation === 0 ? exercise.pools : [exercise.pools[1], exercise.pools[0]];
    return asked.map((entry, index) => ({
      ...exercise, id: `${exercise.id}#${index + 1}`, stem: entry, poolEntry: entry, otherPool: other, group: exercise.id,
    }));
  }
  if (PART_CLASSES.has(exercise.cls)) {
    // One of a closed set: ONE unit, rendered by one multiple choice whose
    // options are its parts — every part an option.
    const closed = exercise.keyed ? closedSet(exercise.marked ?? exercise.stem, exercise.answer) : null;
    if (closed) return [{ ...exercise, group: exercise.id, lead: closed.lead, choices: closed.choices, chosen: closed.chosen, ...(closed.asked ? { asked: closed.asked } : {}) }];
    const divided = sequentialParts(exercise.marked ?? exercise.stem);
    const lettered = exercise.physics ? sharedEnding(divided) : divided;
    if (!lettered) return [{ ...exercise, group: exercise.id }];
    const repeated = exercise.physics ? repeatedQuestions(lettered.parts) : [];
    return lettered.parts.map((part, at) => ({
      ...exercise,
      ...(repeated[at] ?? {}),
      id: `${exercise.id}(${part.label})`,
      stem: closingStem(lettered, part),
      lead: lettered.lead,
      partText: part.text,
      ...(exercise.physics && lettered.shared ? { sharedClosing: lettered.closing } : {}),
      ...(part.plural ? { partPlural: part.plural } : {}),
      media: part.media,
      group: exercise.id,
    }));
  }
  const parts = stemParts(exercise.stem);
  if (parts) {
    return parts.map((part) => ({ ...exercise, id: `${exercise.id}(${part.label})`, stem: part.text, group: exercise.id }));
  }
  return [{ ...exercise, group: exercise.id }];
}

/**
 * Judge every exercise of one module against one page. Returns one verdict
 * per unit (an exercise, a part of a multi-part stem, a Matching entry):
 *   { id, cls, stem, status, how, score, line }
 * status: 'rendered' | 'folded' (its item is a body Check Your Understanding
 * question) | 'graded-il' | 'prompt-il' | 'listed' | 'missing'
 *
 * Items are assigned ONE-TO-ONE, strongest evidence first: an item that
 * renders one exercise verbatim is not also evidence for a second exercise
 * that merely shares its opening words ("Which of the following has the
 * highest energy?" must not stand for "…has the lowest energy?"). The parts
 * of one exercise may share an item (a two-part Critical Thinking question
 * kept whole as one selfcheck). An Interactive Link Question may share its
 * callout or its selfcheck with the note's own question, so it is judged
 * outside the assignment.
 */
export function coverage(markdown, source, { listed = [], keyedOnly = false, corrected = [], working = WORKING_VALUES, unshown = DRAWINGS_NOT_SHOWN } = {}) {
  const { items, callouts } = pageTexts(markdown);
  const units = [];
  for (const exercise of source.exercises) {
    if (!exercise.pools) { units.push(...unitsOf(exercise)); continue; }
    // A Matching set is rendered with either column as the stems; read it
    // the way the page did.
    const rendered = (orientation) => unitsOf(exercise, orientation)
      .filter((unit) => items.some((item) => scoreItem(unit, item).score >= PASS_FLOOR)).length;
    units.push(...unitsOf(exercise, rendered(1) > rendered(0) ? 1 : 0));
  }
  // A University Physics unit carries its measured answer (keyed-units.mjs
  // `partBySigns` reads only such a unit).
  if (keyedOnly && source.measured) for (const unit of units) if (source.measured.has(unit.id)) unit.measured = source.measured.get(unit.id);
  const candidates = [];
  // In a keyed-only book an unkeyed exercise is not a candidate for any item:
  // it is judged afterwards, against the items no keyed exercise claimed.
  const omittable = (unit) => keyedOnly && unit.keyed === false;
  units.forEach((unit, unitIndex) => {
    if (unit.cls === 'interactive-exercise' || omittable(unit)) return;
    items.forEach((item, itemIndex) => {
      // (Two problems that are one text but for a point are told by it, as in the keys gate.)
      if (unit.measured !== undefined && item.question && ofOtherPoint(unit, units, item.question)) return;
      const scored = scoreItem(unit, item);
      if (scored.score >= PASS_FLOOR) candidates.push({ unitIndex, itemIndex, ...scored });
    });
  });
  // The exercise first, then the part (keyed-units.mjs `unitFor`): a part
  // that is only a reaction ("(a) CH₄(g) + Cl₂(g) ⇌ …") is printed word for
  // word by every item of another exercise on the same reaction — 13.2's
  // [16] and [18] restate [10]'s reactions, its Check Your Learning 2 and 4
  // print Check Your Learning 1's — so an item is a part's only when no
  // other exercise reads the item's question more nearly as a whole.
  const nearest = new Map();
  for (const candidate of candidates) {
    const group = units[candidate.unitIndex].group;
    const held = nearest.get(candidate.itemIndex);
    if (!held || (candidate.near ?? 0) > held.near) nearest.set(candidate.itemIndex, { group, near: candidate.near ?? 0 });
  }
  // …an UNKEYED one of a Physics book among them. 3.5's printed 66 and 67 ask
  // one lead-in at one list of times, of a ball and of a rock: an item of the
  // ball's stood for the rock's part, and was never reported.
  const nearestUnkeyed = new Map();
  for (const unit of units.filter((one) => omittable(one) && one.measured !== undefined && one.partText !== undefined)) {
    items.forEach((item, itemIndex) => {
      if (!nearest.has(itemIndex)) return;
      const scored = scoreItem(unit, item);
      if (scored.score >= UNKEYED_RENDERED_FLOOR) nearestUnkeyed.set(itemIndex, Math.max(nearestUnkeyed.get(itemIndex) ?? 0, scored.near ?? 0));
    });
  }
  for (let index = candidates.length - 1; index >= 0; index -= 1) {
    const { how, itemIndex, near = 0 } = candidates[index];
    if (how?.startsWith('part') && nearestUnkeyed.get(itemIndex) > near + NEAR_MARGIN) candidates.splice(index, 1);
  }
  for (let index = candidates.length - 1; index >= 0; index -= 1) {
    const candidate = candidates[index];
    const best = nearest.get(candidate.itemIndex);
    const partOf = candidate.how === 'part' || candidate.how === 'part-restated';
    if (partOf && best.group !== units[candidate.unitIndex].group && (candidate.near ?? 0) < best.near - NEAR_MARGIN) candidates.splice(index, 1);
  }
  // An item that prints one lettered part word for word is that part's, and
  // never a sibling part read by its restated words: 4.1's (d) is carried as
  // three items, one per metal, each printing (d) whole under a lead-in that
  // names barium nitrate and potassium chlorate — most of the words of parts
  // (a) and (c), which must be required by items of their own.
  const verbatim = new Set(candidates.filter((candidate) => candidate.how === 'part')
    .map((candidate) => `${candidate.itemIndex} ${units[candidate.unitIndex].group}`));
  for (let index = candidates.length - 1; index >= 0; index -= 1) {
    const candidate = candidates[index];
    if (candidate.how === 'part-restated' && verbatim.has(`${candidate.itemIndex} ${units[candidate.unitIndex].group}`)) candidates.splice(index, 1);
  }
  // …and of Physics parts that differ in a sign alone ("A + B", "A − B"), the
  // item is the one's it prints sign for sign, as the keys gate reads it
  // (keyed-units.mjs `partBySigns`): the items of the first were counted for
  // the second, and the first was missing.
  items.forEach((item, itemIndex) => {
    if (['selfcheck', 'sortbins'].includes(item.type)) return;
    const theirs = candidates.filter((candidate) => candidate.itemIndex === itemIndex && candidate.how?.startsWith('part') && units[candidate.unitIndex].measured !== undefined);
    for (const group of new Set(theirs.map((candidate) => units[candidate.unitIndex].group))) {
      const own = theirs.filter((candidate) => units[candidate.unitIndex].group === group)
        .sort((a, b) => b.score - a.score || (b.tie || 0) - (a.tie || 0));
      // (First, as there, the part whose question is the item's last one,
      // however whole the stem prints an earlier part's: 8.2's printed 27(b).)
      const printed = partAsked(item.question, own.map((candidate) => units[candidate.unitIndex]))
        ?? partBySigns(units[own[0].unitIndex], units, item.question);
      if (!printed || omittable(printed)) continue;
      for (const candidate of own) candidates.splice(candidates.indexOf(candidate), 1);
      candidates.push({ ...own[0], score: 1, how: 'part', unitIndex: units.indexOf(printed) });
    }
  });
  candidates.sort((a, b) => b.score - a.score || (b.tie || 0) - (a.tie || 0) || a.unitIndex - b.unitIndex || a.itemIndex - b.itemIndex);
  // The best a keyed lettered PART reads each item, owned or not (the omitted judge below).
  const keyedClaim = new Map();
  for (const candidate of candidates.filter((entry) => entry.how === 'part' || entry.how === 'part-restated')) {
    keyedClaim.set(candidate.itemIndex, Math.max(keyedClaim.get(candidate.itemIndex) ?? 0, candidate.score));
  }
  // …and the best ANY keyed unit reads it, which an unkeyed lettered part
  // must beat: a whole exercise or Check Your Learning carried as several
  // items owns one of them, and 7.6's hydronium Check Your Learning (two
  // text-ins, the electron-pair geometry and the molecular structure) left
  // the other unowned, printing the unkeyed twin's part "H₃O⁺" under a
  // lead-in like the twin's — read as that part rendered. An unkeyed WHOLE
  // exercise keeps the part-only claim: an even twin transcribed whole
  // shares its ask sentence with the odd one (1.6) and must still be caught.
  const anyKeyedClaim = new Map();
  for (const candidate of candidates) {
    anyKeyedClaim.set(candidate.itemIndex, Math.max(anyKeyedClaim.get(candidate.itemIndex) ?? 0, candidate.score));
  }
  const unitTaken = new Map();
  const itemOwner = new Map();
  // A lettered part of a keyed-only book's exercise owns its item outright
  // (one component per part), except a `selfcheck`, which may carry several
  // parts of one exercise whole as the life-sciences books' do, and a
  // `sortbins`, whose labels ARE the parts of one exercise (2.5's ten
  // elements, sorted by the stem's categories: keyed-units.mjs
  // `sortedPartScore`) — every part it labels is rendered by it.
  const partOwned = new Set();
  const SHARED_KINDS = ['selfcheck', 'sortbins'];
  for (const candidate of candidates) {
    if (unitTaken.has(candidate.unitIndex)) continue;
    const owner = itemOwner.get(candidate.itemIndex);
    if (owner !== undefined && owner !== units[candidate.unitIndex].group) continue;
    const exclusive = (candidate.how === 'part' || candidate.how === 'part-restated')
      && !SHARED_KINDS.includes(items[candidate.itemIndex].type);
    if (exclusive && partOwned.has(candidate.itemIndex)) continue;
    unitTaken.set(candidate.unitIndex, candidate);
    itemOwner.set(candidate.itemIndex, units[candidate.unitIndex].group);
    if (exclusive) partOwned.add(candidate.itemIndex);
  }
  // Each item's best-reading unit: an item stands for the unit it reads most like.
  const bestUnitOf = new Map();
  for (const candidate of candidates) {
    const held = bestUnitOf.get(candidate.itemIndex);
    if (!held || candidate.score > held.score) bestUnitOf.set(candidate.itemIndex, candidate);
  }
  // …and a Physics fill-in that prints two parts whole asks the one answered
  // with a number, as the keys gate reads it (keyed-units.mjs `unitFor`): 7.1's
  // Check Your Understanding 7.4, "Does the spring force do (a) positive or
  // negative work and (b) what is the magnitude?", whose fill-in read most like (a).
  for (const [itemIndex, held] of bestUnitOf) {
    const unit = units[held.unitIndex];
    if (items[itemIndex].type !== 'fillin' || unit.measured === undefined || !unit.partText || printedNumerals(unit.measured).length) continue;
    const top = padded(plain(unit.partText));
    const numeric = candidates.find((candidate) => {
      const other = units[candidate.unitIndex];
      return candidate.itemIndex === itemIndex && candidate.score === held.score && other.group === unit.group && other.partText
        && printedNumerals(other.measured ?? '').length > 0 && !top.includes(padded(plain(other.partText)));
    });
    if (numeric) bestUnitOf.set(itemIndex, numeric);
  }
  // A part answered in two units ("1310 J; 313 cal", Chemistry 2e 5.1) is
  // carried as one fill-in per unit, each closing with a sentence that names
  // its unit; the part is rendered only when every unit has its item.
  // A lettered part's own segment of the answer (keyed-units.mjs
  // `letteredAnswer`: also where the answer letters every part but the first).
  const labelsOf = (unit) => units.filter((other) => other.group === unit.group && other.partText !== undefined).map((other) => other.id.slice(other.group.length + 1, -1));
  const segmentOf = (unit) => (unit.partText !== undefined && unit.partText !== null && unit.answer
    ? (letteredAnswer(unit.answer, labelsOf(unit))?.parts.find((part) => `${unit.group}(${part.label})` === unit.id)?.text ?? unit.answer)
    : unit.answer);
  const unitsLacking = (unit, unitIndex) => {
    const segment = unit.partText !== undefined && unit.answer
      ? (letteredAnswer(unit.answer, labelsOf(unit))?.parts.find((part) => `${unit.group}(${part.label})` === unit.id)?.text ?? unit.answer)
      : unit.answer;
    // Physics: one value the stem asks in two units and the answer prints in
    // both ("35.2 m/s = 126.7 km/h", keyed-units `twoMeasures`).
    const measured = keyedOnly ? source.measured?.get(unit.id) : undefined;
    if (measured !== undefined) {
      const units = twoMeasures(measured, `${unit.lead ?? ''} ${unit.stem}`);
      const own = items.filter((item, itemIndex) => bestUnitOf.get(itemIndex)?.unitIndex === unitIndex);
      return { needed: units.map(unitPrint), lacking: units.filter((wanted) => !own.some((item) => closingMeasure(item.question) === wanted)).map(unitPrint) };
    }
    const needed = twoUnitAnswer(segment, unit.stem);
    return { needed, lacking: needed.filter((wanted) => !items.some((item, itemIndex) => bestUnitOf.get(itemIndex)?.unitIndex === unitIndex
      && closingUnit(item.question) === wanted)) };
  };
  // A part answered with several NAMED quantities (Chemistry 2e 12.1,
  // keyed-units.mjs `labelledQuantities`: "average rate for B formation =
  // 0.0188 …; instantaneous rate for B formation = 0.012 …") is rendered only
  // when each has its item: a fill-in whose closing sentence names it
  // (`askedQuantity`), or a self-check whose model answer prints its number —
  // the one a learner reads off a graph of their own drawing.
  // …and none for a value of the working filed in WORKING_VALUES.
  const workingOf = (unit) => working.filter((entry) => workingUnit(entry) === unit.id);
  /** What is wrong with a unit's WORKING_VALUES entries: a value the source does not print there, or one an item carries. */
  const workingWrong = (unit, unitIndex) => {
    const measured = source.measured?.get(unit.id) ?? '';
    const own = items.filter((item, itemIndex) => bestUnitOf.get(itemIndex)?.unitIndex === unitIndex);
    return workingOf(unit).flatMap((entry) => {
      const printed = [...owedMeasures(measured, unit.stem), ...measuredQuantities(measured)].find((other) => measurePrint(other) === entry.printed);
      if (!printed) return [`WORKING_VALUES files ${JSON.stringify(entry.printed)} for ${unit.id}, and the source prints no such value there — copy the value as this gate prints it, or drop the entry`];
      const carrier = own.find((item) => carriesWorking(printed, measured, item));
      return carrier ? [`WORKING_VALUES files ${JSON.stringify(entry.printed)} for ${unit.id} as working no item asks for, and the item at line ${carrier.line} carries it — drop the entry, or the item`] : [];
    });
  };
  const quantitiesLacking = (unit, unitIndex, inCase = null) => {
    if (!keyedOnly || !unit.answer) return [];
    // (An answer in cases owes each case its own items: a fill-in carries the
    // case it names and no other, 7's printed Additional Problem 99.)
    const cases = inCase ? null : source.cases?.get(unit.id);
    if (cases) return cases.flatMap((one) => quantitiesLacking(unit, unitIndex, { cases, one }).map((entry) => ({ ...entry, printed: `${entry.printed} (if ${one.when})` })));
    const measured = inCase?.one.measured ?? source.measured?.get(unit.id);
    if (measured !== undefined) {
      const own = items.filter((item, itemIndex) => bestUnitOf.get(itemIndex)?.unitIndex === unitIndex
        && (!inCase || item.type !== 'fillin' || caseAsked(inCase.cases, item.question) === inCase.one));
      const either = alternativeVectors(measured);
      // (A part that repeats earlier questions is asked in their words: `repeats`.)
      const owes = owedMeasures(measured, [unit.stem, ...(unit.repeats?.asks ?? [])].join(' ')).filter((entry) => !workingOf(unit).some((other) => other.printed === measurePrint(entry)));
      // A key the page corrects on purpose, filed with its erratum in the keys
      // gate's DISCLOSED_DEVIATIONS (2.3's printed 61(a), a component printed
      // with the wrong sign), is no quantity the source prints: its item
      // carries the one its closing names, or, where it names none, the one
      // left. An item that carries a printed quantity as it is carries no other.
      const filed = own.filter((item) => item.type === 'fillin' && corrected.some((entry) => entry.kind === 'key' && entry.key === item.answer && [unit.id, unit.group].includes(entry.exercise)));
      const { carried, held } = carriedMeasures(owes, measured, own, either, filed);
      // (What is printed as the reason of a "yes" the page corrects to "no" is
      // corrected with it, and no item can carry it: the radius of 9.6's
      // printed 67(c), "yes, R = …", of a path that is no circle.)
      const said = /^\s*(yes|no)\b/i.exec(measured)?.[1].toLowerCase();
      const refused = said !== undefined && own.some((item) => item.type === 'multiplechoice' && /^(?:yes|no)$/i.test(item.chosen) && item.chosen.toLowerCase() !== said
        && corrected.some((entry) => entry.kind === 'key' && (entry.key === undefined || entry.key === item.chosen) && [unit.id, unit.group].includes(entry.exercise)));
      // (Results of one kind under a question that asks one of it: any of them is it.)
      const owed = owes.filter((entry) => !carried.has(entry) && !(refused && entry.kind === 'expression') && !(entry.oneOf !== undefined && owes.some((other) => other.oneOf === entry.oneOf && carried.has(other))));
      const spare = filed.filter((item) => !held.has(item));
      // (A corrected component is one of its vector's, never the whole of it.)
      const mayCarry = (item, entry) => !(entry.kind === 'vector' && componentAsked(askedClosing(item.question)));
      const named = owed.filter((entry) => {
        const at = spare.findIndex((item) => namesSymbol(askedClosing(item.question), entry.label) && mayCarry(item, entry));
        return at !== -1 && spare.splice(at, 1).length > 0;
      });
      // (…or by the time it names: "the vertical position at $t$ = 4.0 s", 4.3's printed 45(e), two of whose six are corrected.)
      for (const entry of owed.filter((other) => other.kind === 'number' && !named.includes(other))) {
        const at = spare.findIndex((item) => {
          const all = measuredQuantities(measured);
          const own = atMoment(askedMeasures(all, item.question).left, all, askedClosing(item.question));
          return own.length === 1 && measurePrint(own[0]) === measurePrint(entry);
        });
        if (at !== -1) { spare.splice(at, 1); named.push(entry); }
      }
      // (An expression printed beside the one the part asks, which the self-check
      // of another part of the exercise prints whole: 5.6's Problem 55(b) asks
      // the tension, and the source sets "F = 2T cos θ = 2mg cos θ", the force
      // of (a)'s question, beside it; the page gives F where (a) asks for it.
      // Only once the part's own items carry a quantity, and never one the
      // part's question names.)
      const beside = (entry) => entry.kind === 'expression' && carried.size > 0 && !namesSymbol(unit.partText ?? unit.stem, entry.label)
        && items.some((item, itemIndex) => item.type === 'selfcheck' && unit.group && units[bestUnitOf.get(itemIndex)?.unitIndex]?.group === unit.group
          && symbolName(alignmentsApart(item.model)).includes(symbolName(entry.tex)));
      const rest = owed.filter((entry) => !named.includes(entry) && !beside(entry));
      const left = rest.length === 1 && spare.some((item) => mayCarry(item, rest[0])) ? [] : rest;
      // …and one vector to each of several things, "ball 1: …, ball 2: …" (the
      // Chapter 9 review's 106 and 108): each is carried by the item whose
      // closing names its thing, whole or one component an item, or by a
      // self-check that prints it. A page with ball 1's item alone was covered.
      const unnamed = vectorsOfThings(measured).filter(({ value, vector }) => {
        const theirs = own.filter((item) => item.type === 'fillin' && replyOfThing(measured, askedClosing(item.question)) === value);
        const asked = theirs.map((item) => componentAsked(askedClosing(item.question)));
        const whole = asked.includes(null) || [...vector.components.keys()].every((name) => asked.includes({ i: 'x', j: 'y', k: 'z' }[name]));
        return !(theirs.length && whole) && !own.some((item) => item.type === 'selfcheck' && [...vector.components.values()].every((numeral) => printedNumerals(texAsText(item.model)).some((other) => sameNumeral(other, numeral))));
      });
      return [...left.map((entry) => ({ printed: measurePrint(entry), either: either.length > 0 })), ...unnamed.map(({ name, value }) => ({ printed: `${name}: ${value.replace(/\$/g, '').trim()}`, either: false }))];
    }
    const segment = segmentOf(unit);
    const entries = labelledQuantities(segment);
    if (!entries.length) return [];
    const own = items.filter((item, itemIndex) => bestUnitOf.get(itemIndex)?.unitIndex === unitIndex);
    return entries.filter((entry) => !own.some((item) => (item.type === 'fillin'
      && askedQuantity(entries, String(item.question).trim().split(/(?<=[.?!][)”’"]?)\s+/).pop()) === entry)
      || (item.type === 'selfcheck' && printedNumerals(texAsText(item.model)).some((numeral) => sameNumeral(numeral, entry.numeral)))));
  };
  // An answer that prints several rate laws, one per reaction its stem asks
  // (Chemistry 2e 12.6's termolecular reactions, verify-source-keys
  // `lawsForReaction`) is rendered only when each law has its text-in: one
  // whose stem prints that law's reaction alone.
  const lawsLacking = (unit, unitIndex) => {
    if (!keyedOnly || !unit.answer) return [];
    const segment = segmentOf(unit);
    const laws = sourceRateLaws(segment).filter((law, at, all) => all.findIndex((other) => other.canon === law.canon) === at);
    if (laws.length < 2) return [];
    const own = items.filter((item, itemIndex) => item.type === 'textin' && bestUnitOf.get(itemIndex)?.unitIndex === unitIndex);
    return laws.filter((law) => !own.some((item) => (lawsForReaction(segment, item.question) ?? []).some((held) => held.canon === law.canon)));
  };
  // …and a stem of several questions answered yes or no one by one (12.6,
  // verify-source-keys `questionReplies`), only when each question has its
  // yes/no multiple choice, closing with the question it asks.
  const repliesLacking = (unit, unitIndex) => {
    if (!keyedOnly || !unit.answer) return [];
    const read = questionReplies(segmentOf(unit), unit.partText ?? unit.stem);
    if (!read) return [];
    const own = items.filter((item, itemIndex) => item.type === 'multiplechoice' && bestUnitOf.get(itemIndex)?.unitIndex === unitIndex
      && item.options.length === 2 && item.options.every((option) => ['yes', 'no'].includes(plain(option))));
    return read.questions.filter((question, at) => !own.some((item) => askedQuestionOf(read.questions, askedClosing(item.question)) === at));
  };
  // …and an unlettered list asked member by member, yes or no (the
  // `list-members` row: 6.5's isoelectronic species, 17.6's printed 38,
  // keyed-units `memberAsked`), only when every member has its item: four of
  // 17.6's five metals would leave the fifth unasked.
  const membersLacking = (unit, unitIndex) => {
    if (!keyedOnly || !unit.answer || (unit.partText !== null && unit.partText !== undefined)) return [];
    const own = items.filter((item, itemIndex) => item.type === 'multiplechoice' && bestUnitOf.get(itemIndex)?.unitIndex === unitIndex);
    const asked = own.map((item) => memberAsked(unit, item.question, item)).filter(Boolean);
    if (!asked.length) return [];
    return listMembers(unit.stem).filter((member) => !asked.includes(member));
  };
  // …and a reaction quotient answered with the direction the system
  // proceeds ("Q _c 25 proceeds left", 13.2; keyed-units
  // `quotientAndDirection`), only when both have their item: a multiple
  // choice offering the direction, and a fill-in or a self-check for the
  // quotient.
  const directionLacking = (unit, unitIndex) => {
    if (!keyedOnly || !unit.answer) return [];
    const read = quotientAndDirection(segmentOf(unit));
    if (!read) return [];
    const own = items.filter((item, itemIndex) => bestUnitOf.get(itemIndex)?.unitIndex === unitIndex);
    return [
      ...(own.some((item) => item.type === 'multiplechoice' && item.options.some((option) => plain(option) === read.direction)) ? [] : [`the direction ("${read.direction}") as a multiple choice`]),
      ...(own.some((item) => item.type === 'fillin' || item.type === 'selfcheck') ? [] : [`the quotient (${JSON.stringify(read.value)}) as a fill-in, or a self-check where it is no number`]),
    ];
  };
  // …and an answer in pieces of different kinds (15.1), only when each piece
  // has its item: a dissolution equation and its K_sp expression ("LaF 3 ( s
  // ) ⇌ … K sp = [ La^{3+} ] [ F^{−} ]^{3}", printed 9 and Example 1; printed
  // 57 adds a mass), an equation text-in and a mass-action text-in (and a
  // fill-in); a reagent after the ions it separates ("… : Add SO 4^{2−} .",
  // printed 45), a formula text-in; a judgment the stem asks yes or no and
  // the answer states in the stem's own verb ("State whether or not it is
  // appropriate to neglect …" → "… may not be neglected", printed 17; "Does
  // … meet these standards?", printed 23; "Will KClO 4 precipitate …?" →
  // "No, Q = 4.0 × 10^{–3} , …", Example 8), a yes/no multiple choice — and
  // the Q such an answer prints, a fill-in; a precipitate named first
  // ("[Ag^{+} ] = 1.0 × 10^{–11} M ; AgBr precipitates first", Example 11),
  // a formula text-in, beside a fill-in for the number.
  const piecesLacking = (unit, unitIndex) => {
    if (!keyedOnly || unit.choices || (!unit.answer && !source.answerMedia?.has(unit.id))) return [];
    const segment = segmentOf(unit) ?? '';
    const own = items.filter((item, itemIndex) => bestUnitOf.get(itemIndex)?.unitIndex === unitIndex);
    const has = (test) => own.some(test);
    const textin = (form) => (item) => item.type === 'textin' && item.form === form;
    const fillin = (item) => item.type === 'fillin';
    const yesNo = (item) => item.type === 'multiplechoice' && item.options.length === 2 && item.options.every((option) => ['yes', 'no'].includes(plain(option)));
    const lacking = [];
    // (Not one the page's footer says it does not show: `DRAWINGS_NOT_SHOWN`.)
    const drawings = (source.answerMedia?.get(unit.id) ?? []).filter((media) => !unshown.some((entry) => entry.exercise === unit.group && entry.media === media));
    // …and a dimension with its unit ("[ v 0 ] = LT −1 and units are meters
    // per second (m/s)", Physics 1's printed 81, the `dimension-and-unit`
    // row): the two items restate one part, and either alone rendered it.
    // A self-check that prints both answers both.
    const measured = source.measured?.get(unit.id);
    const theUnit = measured === undefined ? null : /\bunits?\s+(?:is|are)\s+(?=\S)/i.exec(measured);
    if (theUnit && answerDimensions(measured).length === 1) {
      const asks = (word) => (item) => item.type !== 'selfcheck' && new RegExp(`\\b${word}s?\\b`, 'i').test(askedClosing(item.question));
      const both = (item) => item.type === 'selfcheck' && /\bdimensions?\b|\\text\{[LMT]+\}/.test(item.model) && /\bunits?\b/i.test(item.model);
      if (!has(both) && !has((item) => fillin(item) && asks('dimension')(item))) lacking.push('the dimension as a dimension fill-in');
      if (!has(both) && !has((item) => asks('unit')(item) && !asks('dimension')(item))) lacking.push('the unit as a multiple choice of the exercise’s units');
    }
    // …and the unit of each letter of a formula ("A = m/s², B = m/s^{5/2}",
    // 3.79(a)): one multiple choice per letter, or a self-check that prints it.
    const lettersOwed = measured === undefined ? new Map() : letterUnits(measured);
    if (lettersOwed.size >= 2) {
      for (const [letter, printed] of lettersOwed) {
        if (!has((item) => (item.type === 'selfcheck' ? symbolName(item.model).includes(printed) : unitOfAsked(askedClosing(item.question)) === letter))) lacking.push(`the unit of ${letter} as a multiple choice of the exercise’s units`);
      }
    }
    // …and a dimension a yes or a no is explained with ("Yes, both terms have
    // dimension L²T⁻²", 1.4's printed 57): a self-check that prints it, or its fill-in.
    const explained = measured === undefined || theUnit ? [] : [...new Set([...measured.matchAll(/\bdimensions?\s+/gi)].map((match) => dimensionOf(measured.slice(match.index + match[0].length))).filter(Boolean))];
    const printsDimension = (text, wanted) => [...String(text).matchAll(/\$([^$]+)\$/g)].some((match) => dimensionOf(match[1]) === wanted);
    // (Any self-check of the page: one may answer every part of the exercise.)
    for (const wanted of explained) if (!items.some((item) => item.type === 'selfcheck' && printsDimension(item.model, wanted)) && !has((item) => fillin(item) && dimensionOf(item.answer) === wanted)) lacking.push('the dimension it explains its reply with, in a self-check');
    // …and a quantity restated with a metric prefix ("957 ks", 1.2's printed
    // 27, the `prefixed-quantity` row): the prefix by name and its number.
    // …and a list of replies, one per question of the stem ("zero, yes";
    // "parallel, sum of magnitudes, antiparallel, zero", 2.1): each its item.
    if (measured !== undefined) {
      const prefixes = /\bprefix(?:es)?\b/i.test(String(unit.stem)) ? [...new Set(measuredQuantities(measured).map((entry) => prefixOf(entry.unit)).filter(Boolean))] : [];
      const says = (item) => item.type === 'selfcheck' || (item.type === 'multiplechoice' && prefixes.some((name) => new RegExp(name, 'i').test(item.options.join(' '))));
      if (prefixes.length && !has((item) => item.type === 'textin' && prefixes.includes(String(item.answer).trim().toLowerCase())) && !has(says)) lacking.push(`the prefix (${prefixes.join(' or ')}) as a text-in`);
      if (prefixes.length && !has(fillin) && !has((item) => item.type === 'selfcheck')) lacking.push('the number under its prefix as a fill-in');
      const replies = listedReplies({ measured, answer: segment, stem: unit.stem, label: unit.partText ? 'part' : null, choices: unit.choices });
      if (replies && !has((item) => item.type === 'selfcheck' && replies.replies.every((reply) => plain(item.model).includes(plain(reply))))) {
        // (Two questions may have one reply: each item answers the question it prints.)
        const answered = own.map((item) => listedReplyAt({ measured, answer: segment, stem: unit.stem }, item.question));
        // (An item that words its question anew — "can the runner's net displacement be zero?" — answers one of the rest, by the kind of its reply.)
        const free = own.filter((item, index) => answered[index] === null);
        const takes = (item, reply) => (item.type === 'multiplechoice' ? item.options.some((option) => plain(option) === plain(reply)) : item.type !== 'selfcheck' && !/^(?:yes|no)$/i.test(reply));
        replies.questions.forEach((question, at) => {
          if (answered.includes(at)) return;
          const other = free.findIndex((item) => takes(item, replies.replies[at]));
          if (other !== -1) free.splice(other, 1);
          else lacking.push(`the reply "${replies.replies[at]}" to ${JSON.stringify(question.slice(0, 80))}`);
        });
      }
    }
    if (answerEquations(segment).length === 1 && sourceMassActions(segment).length === 1) {
      if (!has(textin('equation'))) lacking.push('the equation as an equation text-in');
      if (!has(textin('mass-action'))) lacking.push('the expression as a mass-action text-in');
      if (/\]\s*(?:\^\{\d+\})?\s+[−–-]?\d/.test(segment) && !has(fillin)) lacking.push('the quantity after the expression as a fill-in');
    }
    // (A multiple choice over ions carries it too: 15.1's printed 45, ruled December 1, 2026.)
    if (REAGENT_ADDED.test(segment) && !has(textin('formula')) && !has((item) => item.type === 'multiplechoice')) lacking.push('the reagent as a formula text-in or a multiple choice');
    const stem = String(unit.partText ? `${unit.lead ?? ''} ${unit.partText}` : unit.stem);
    const asksYesNo = ASKS_YES_NO.test(stem);
    const judged = asksYesNo ? judgedVerdict(stem, segment) : null;
    // (A yes or a no that opens the answer before its Q — "No, Q = 4.0 ×
    // 10^{–3} , …" under "Will KClO 4 precipitate …?" — is the same piece.)
    const quotient = /(?<![A-Za-z])\*?Q\*?\s*=\s*[−–-]?\d/.test(segment) && JUDGED_VERBS.some((candidate) => new RegExp(`\\b${candidate}`, 'i').test(stem));
    // (Not where the answer is also a drawing — "… is consistent with the
    // actual structure: [structure]" (7.4's hydroxylamine) is the
    // drawing-and-words row's self-check.)
    if ((judged || (quotient && /^\s*(?:yes|no)\b/i.test(segment))) && asksYesNo && !drawings.length && !has(yesNo)) lacking.push(`the judgment (${judged ? `"${judged.verb}…"` : 'its opening yes or no'}) as a yes/no multiple choice`);
    if (quotient && asksYesNo && !has(fillin)) lacking.push('Q as a fill-in');
    // A drawing the answer is or holds (15.2's printed 76: Lewis structures,
    // the acid and the base labelled in it; 78(b)–(d), an equation beside
    // its structures; 68, an ICE table): a self-check whose model answer
    // shows it, whatever choice or text-in stands beside it.
    // (Any self-check of the page: one drawing may answer every part, 9.2's four graphs.)
    if (drawings.length && !drawings.every((media) => items.some((item) => item.type === 'selfcheck' && String(item.model).includes(media)))) lacking.push('the drawing as a self-check whose model answer shows it');
    // Several equations to one part (15.2's printed 82): once one is a
    // text-in, every one is.
    const equations = answerEquations(segment);
    const equationItems = own.filter(textin('equation')).length;
    if (equations.length >= 2 && !sourceMassActions(segment).length && equationItems && equationItems < equations.length) lacking.push(`every equation as a text-in (${equations.length}, ${equationItems} carried)`);
    // …and a nuclear decay series (21.3's printed 30, seven equations in
    // one answer): once one is a nuclear text-in, every one is.
    const nuclear = nuclearEquations(segment).length;
    const nuclearItems = own.filter(textin('nuclear')).length;
    if (nuclear >= 2 && nuclearItems && nuclearItems < nuclear) lacking.push(`every nuclear equation as a nuclear text-in (${nuclear}, ${nuclearItems} carried)`);
    // A hybridization a part asks beside a judgment (15.2's printed 84(c):
    // "What is the hybridization on the boron, and is it consistent …?"):
    // its plain text-in, keyed with the label.
    // (One label only: an answer of a shape and a label per case, 8.2's AB₃, is a self-check.)
    const labels = segment.match(/\bsp\s*(?:\^\{?\d\}?|[²³])?(?:\s*d)?/g) ?? [];
    if (judged && /\bhybridi[sz]ation\b/i.test(stem) && labels.length === 1 && !has((item) => item.type === 'textin' && !item.form && /^sp/.test(String(item.answer).trim()))) lacking.push('the hybridization as a plain text-in');
    // Condensed structural formulas a part asks ("Write condensed formulas
    // and provide IUPAC names …", 20.2; "… one using condensed formulas",
    // 20.1): once one is carried, each is, a `condensed` text-in apiece (an
    // equation's, inside its equation text-in).
    if (/\bcondensed\b/i.test(stem) && !answerEquations(segment).length) {
      const structures = condensedPieces(segment);
      const carried = own.filter(textin('condensed')).length;
      if (structures.length && carried < structures.length && (carried || own.some((item) => item.type === 'textin' && item.form === 'formula'))) {
        lacking.push(`every condensed formula as a condensed text-in (${structures.length}, ${carried} carried)`);
      }
    }
    const first = /(\S+)\s+precipitates first\b/.exec(segment);
    if (first && !has(textin('formula'))) lacking.push(`the precipitate (${first[1]}) as a formula text-in`);
    if (first && printedNumerals(segment.replace(first[0], '')).length && !has(fillin)) lacking.push('the number beside it as a fill-in');
    return lacking;
  };
  // …and an answer of one response per stress ("T increase = shift right, V
  // decrease = shift left", 13.3's [8]) or per species ("[H _2 ] increases,
  // [CO] decreases, [CH _3 OH] increases", [10] and [12]; keyed-units
  // `stressClauses`, `speciesClauses`), only when each has its multiple
  // choice: one whose question names that stress, or whose closing asks the
  // concentration of that species.
  const clausesLacking = (unit, unitIndex) => {
    if (!keyedOnly || !unit.answer) return [];
    const segment = segmentOf(unit);
    const own = items.filter((item, itemIndex) => item.type === 'multiplechoice' && bestUnitOf.get(itemIndex)?.unitIndex === unitIndex);
    const stresses = stressClauses(segment);
    // ([10](f)'s "no changes." under a part that lists its species: one each.)
    const species = speciesClauses(segment).length ? speciesClauses(segment) : listedSpeciesClauses(unit.partText, segment);
    // …and a row of changes in an ICE table (13.4's [11]; keyed-units
    // `iceRow`): one fill-in per blank, its closing naming the species.
    const row = iceRow(unit.partText ?? unit.stem, segment) ?? [];
    // …and a value per species ("[PCl _5 ] = 1.80 M ; [Cl _2 ] = 0.195 M ;
    // …", 13.4; verify-source-keys `speciesValues`): one fill-in per species,
    // its closing naming it, or a self-check that prints its number.
    const values = speciesValues(segment);
    // An ion named in words counts as its formula ("Enter the hydronium ion
    // concentration in mol/L.", 14.2; `ionsNamedInWords`).
    const closingWords = (item) => new Set([...String(askedClosing(item.question)).split(/\s+/).map((word) => word.normalize('NFKC').replace(/[\s_{}^$]/g, '').replace(/[−–]/g, '-').replace(/[.,;:?]+$/, '')), ...ionsNamedInWords(askedClosing(item.question))]);
    // A species the stem itself GIVES and does not ask — "The concentration
    // of H₂S … is approximately 0.1 M. Calculate [H₃O⁺], [HS⁻], and [S²⁻] …"
    // (14.5's Check Your Learning), whose answer repeats "[H₂S] = 0.1 M" —
    // is no part the page owes: before the stem's first asking sentence the
    // stem prints that species and that value, and the asking part names no
    // bracket of it. (Ruled December 1, 2026: no field asks back a datum.)
    const stemSentences = String(unit.stem ?? '').split(/(?<=[.?!])\s+/);
    const askAt = stemSentences.findIndex((sentence) => /\b(?:Calculate|Determine|Find|What|Which|How)\b|\?/.test(sentence));
    const givenText = askAt > 0 ? stemSentences.slice(0, askAt).join(' ') : '';
    const askedBrackets = new Set([...stemSentences.slice(Math.max(askAt, 0)).join(' ').matchAll(/\[([^\]]+)\]/g)]
      .map((match) => match[1].normalize('NFKC').replace(/[\s_{}^$]/g, '').replace(/[−–]/g, '-')));
    const statedNotAsked = (entry) => Boolean(givenText) && !askedBrackets.has(entry.formula)
      && givenText.normalize('NFKC').replace(/[\s_{}^$]/g, '').includes(entry.formula)
      && printedNumerals(givenText).some((numeral) => sameNumeral(numeral, entry.numeral));
    // A species the asking part does not name, where it names another the
    // answer values — "What is the concentration of SO 4 2− in such water?"
    // over "7.8 × 10^{–3} M = [SO₄²⁻] = [Ca²⁺]" (15.1's printed 23); "Find the
    // concentration of iodate ions …" over "[Cu^{2+}] = …; [IO₃⁻] = …" (its
    // printed 53(b)) — is printed on the way, and not owed.
    const askText = stemSentences.slice(Math.max(askAt, 0)).join(' ');
    const askSquashed = askText.normalize('NFKC').replace(/[\s_{}^$]/g, '').replace(/[−–]/g, '-');
    const askNames = (entry) => askSquashed.includes(entry.formula) || ionsNamedInWords(askText).includes(entry.formula);
    const namesSome = values.some(askNames);
    // A fill-in whose closing names no species the answer values, keyed with
    // this entry's number, is this entry's: a label the source misprints
    // ("[Ti^{+} ] = 0.031 M" for Tl⁺, printed 17(a)) is carried under the
    // right one, its correction a filed deviation of the keys gate.
    const keyedFor = (item, entry) => item.type === 'fillin' && !values.some((other) => closingWords(item).has(other.formula))
      && keyNumeral(item.answer) && sameNumeral(keyNumeral(item.answer), entry.numeral);
    const valued = values.length >= 2 ? values.filter((entry) => !statedNotAsked(entry) && !(namesSome && !askNames(entry)) && !items.some((item, itemIndex) => bestUnitOf.get(itemIndex)?.unitIndex === unitIndex
      && ((item.type === 'fillin' && (closingWords(item).has(entry.formula) || keyedFor(item, entry)))
        || (item.type === 'selfcheck' && printedNumerals(texAsText(item.model)).some((numeral) => sameNumeral(numeral, entry.numeral)))))) : [];
    const filled = items.filter((item, itemIndex) => item.type === 'fillin' && bestUnitOf.get(itemIndex)?.unitIndex === unitIndex);
    // …and each of two questions over one closed set (keyed-units
    // `closedSet`'s `asked`, 15.1's printed 59: "Which … first? Which …
    // last?"): one multiple choice each, its closing naming the one it asks.
    const asked = (unit.asked ?? []).filter((entry) => !own.some((item) => ` ${plain(askedClosing(item.question))} `.includes(` ${entry.word} `)));
    return [
      ...asked.map((entry) => `the part chosen ${entry.word} as a multiple choice`),
      ...row.filter((column) => !column.given && !filled.some((item) => askedChange(row, askedClosing(item.question)) === column)).map((column) => `the blank under ${column.species} as a fill-in`),
      ...valued.map((entry) => `the value of ${entry.formula} as a fill-in`),
      ...stresses.filter((clause) => !own.some((item) => askedStress(stresses, item.question) === clause)).map((clause) => `the ${clause.stress} ("${clause.response}")`),
      ...species.filter((clause) => !own.some((item) => askedSpecies(species, askedClosing(item.question)) === clause)).map((clause) => `the species "${clause.species}" ("${clause.said}")`),
    ];
  };
  return units.map((unit, unitIndex) => {
    const verdict = { id: unit.id, group: unit.group, cls: unit.cls, stem: unit.stem };
    if (omittable(unit)) {
      // Read on the WHOLE stem, never on its ask sentence alone: an odd
      // exercise and the even one after it often close on the same question
      // ("How many significant figures can you justify…?") over different
      // data, and a keyed exercise split into two items leaves one of them
      // unowned — which is not the unkeyed twin rendered.
      const wholeStem = (item) => (unit.partText !== undefined
        ? scoreItem(unit, item).score
        : runCoverage(plain(unit.stem), plain(item.text)));
      // …and an item a KEYED lettered part reads as its own at least as well
      // is that part's: 4.3's (2) borrows the parts of the unkeyed (1) it refers to,
      // and carries each as two items (the moles, then the mass), the second
      // of which no unit owns — it is still (2)'s, not (1) rendered.
      // …and an item a keyed WHOLE exercise reads strictly better than this
      // unkeyed one's whole stem is that exercise's: 17.2's printed 19 ("…found
      // to lose mass…") carried as a choice and its self-check leaves the
      // second unowned, and its unkeyed twin ("…found to gain mass…", every
      // other word the same) reads it at 0.96 to the keyed one's 1. An even
      // twin transcribed whole (1.6) still reads 1 and is still caught.
      const claim = unit.partText !== undefined ? anyKeyedClaim : keyedClaim;
      const claimed = (item, itemIndex) => claim.get(itemIndex) >= wholeStem(item)
        || (unit.partText === undefined && anyKeyedClaim.get(itemIndex) > wholeStem(item));
      const rendered = items.findIndex((item, itemIndex) => !itemOwner.has(itemIndex) && wholeStem(item) >= UNKEYED_RENDERED_FLOOR
        && !claimed(item, itemIndex));
      return rendered === -1
        ? { ...verdict, status: 'omitted', how: 'unkeyed' }
        : { ...verdict, status: 'unkeyed-rendered', how: 'item', line: items[rendered].line };
    }
    if (unit.cls === 'interactive-exercise') {
      const graded = items.find((item) => transcribed(unit.stem, item.text) >= PASS_FLOOR
        || tokenSimilarity(unit.stem, item.question) >= MATCH_FLOOR);
      if (graded) return { ...verdict, status: 'graded-il', how: 'item', line: graded.line };
      if (callouts.some((callout) => transcribed(unit.stem, callout) >= PASS_FLOOR)) {
        return { ...verdict, status: 'prompt-il', how: 'callout' };
      }
      return { ...verdict, status: 'missing', how: null };
    }
    const taken = unitTaken.get(unitIndex);
    if (taken) {
      // An exercise whose counterpart is a body Check Your Understanding
      // item (not a verbatim transcription of the exercise) is a fold the
      // matcher could see; it counts as rendered and is named for audit.
      const item = items[taken.itemIndex];
      const { needed, lacking } = unitsLacking(unit, unitIndex);
      if (lacking.length) {
        return { ...verdict, status: 'missing', how: 'unit', detail: `the source answers it in ${needed.join(' and ')}, and no item for it closes naming ${lacking.join(' or ')} ("Enter the heat in calories.") — one fill-in per unit` };
      }
      const misfiled = workingWrong(unit, unitIndex);
      if (misfiled.length) return { ...verdict, status: 'missing', how: 'working', detail: misfiled.join('; ') };
      const unasked = quantitiesLacking(unit, unitIndex);
      if (unasked.length && unasked.every((entry) => entry.either)) {
        return { ...verdict, status: 'missing', how: 'quantity', detail: `the source's answer is either of two or more vectors, joined by "or", and no item takes ${unasked.map((entry) => JSON.stringify(entry.printed.slice(0, 60))).join(', ')} — one fill-in keyed with one of them, the others in its \`accept\`` };
      }
      if (unasked.length) {
        return { ...verdict, status: 'missing', how: 'quantity', detail: `the source answers it with ${unasked.length > 1 ? 'quantities' : 'a quantity'} no item carries: ${unasked.map((entry) => JSON.stringify(entry.printed.slice(0, 60))).join(', ')} — one fill-in per quantity, closing with the one it asks, or a self-check that prints it` };
      }
      const unwritten = lawsLacking(unit, unitIndex);
      if (unwritten.length) {
        return { ...verdict, status: 'missing', how: 'rate-law', detail: `the source prints a rate law per reaction, and no text-in carries ${unwritten.map((law) => JSON.stringify(law.printed)).join(', ')} — one text-in per reaction, its stem printing that reaction alone` };
      }
      const unanswered = repliesLacking(unit, unitIndex);
      if (unanswered.length) {
        return { ...verdict, status: 'missing', how: 'yes-or-no', detail: `the source answers each of its questions yes or no, and no yes/no item closes asking ${unanswered.map((question) => JSON.stringify(question.slice(0, 80))).join(', ')} — one per question` };
      }
      const unlisted = membersLacking(unit, unitIndex);
      if (unlisted.length) {
        return { ...verdict, status: 'missing', how: 'list-members', detail: `the source answers which members of the stem's list qualify, and no yes/no item asks ${unlisted.map((member) => JSON.stringify(member)).join(', ')} — one per member` };
      }
      const undirected = directionLacking(unit, unitIndex);
      if (undirected.length) {
        return { ...verdict, status: 'missing', how: 'direction', detail: `the source answers a reaction quotient and the direction the system proceeds, and no item carries ${undirected.join(' or ')} — one item each` };
      }
      const unpieced = piecesLacking(unit, unitIndex);
      if (unpieced.length) {
        return { ...verdict, status: 'missing', how: 'pieces', detail: `the source answers it in pieces of different kinds, and no item carries ${unpieced.join(', ')} — one item each` };
      }
      const unclaused = clausesLacking(unit, unitIndex);
      if (unclaused.length) {
        return { ...verdict, status: 'missing', how: 'per-clause', detail: `the source answers one response per stress, per species, or per blank of an ICE row, and no item asks ${unclaused.join(', ')} — one item each, its question naming the one it asks` };
      }
      const folded = taken.score < 0.9 && isCheckQuestion(item.question, source.checkQuestions);
      return {
        ...verdict, status: folded ? 'folded' : 'rendered', how: taken.how, score: Number(taken.score.toFixed(2)), line: item.line,
      };
    }
    const entry = listed.find((candidate) => candidate.exercise === unit.group
      && (!candidate.parts || candidate.parts.includes(unit.id.slice(unit.group.length))));
    if (entry) return { ...verdict, status: 'listed', how: entry.kind };
    return { ...verdict, status: 'missing', how: null };
  });
}

/* ---- Physics: one item per quantity --------------------------------------- */

/** One quantity of a measured answer as an error message names it: "35.7° west of north", "D = ⟨−5.0, −3.0⟩ cm". */
const measurePrint = (entry) => [
  entry.label ? `${entry.label} =` : '',
  entry.kind === 'expression' ? `$${entry.tex}$` : entry.kind === 'vector' ? `⟨${[...entry.components].map(([axis, numeral]) => `${axis}: ${numeral.printed}`).join(', ')}⟩` : entry.numeral.printed,
  entry.unit ? unitPrint(entry.unit) : '', entry.direction ?? '',
].filter(Boolean).join(' ');

/**
 * Whether the CNXML descriptions of two images are of one figure: word for
 * word the same, or but for one letter that names a quantity. 2.2's Problem
 * 37 prints its stem's five vectors again in the answer, the fifth named F
 * for the stem's E (Physics 1 pilot, December 23, 2026).
 */
export function sameFigureAlt(one, other) {
  const [a, b] = [one, other].map((alt) => String(alt ?? '').trim().split(/\s+/));
  if (a.length < 12 || a.length !== b.length) return false;
  const apart = a.map((word, at) => [word, b[at]]).filter(([x, y]) => x !== y);
  return apart.length <= 1 && apart.flat().every((word) => /^[A-Z]$/.test(word));
}

/** A key that is one printed number, at its figures or at others ("1.9" for "1.94 km"): what the figures should be is the keys gate's to say. */
const keysNumeral = (printed, key, item) => sameNumeral(printed, key) || atOtherFigures(printed, key, declaredFigures(item.form));

const unsigned = (numeral) => ({ ...numeral, negative: false });

/**
 * Whether an item carries one quantity of a measured answer (keyed-units.mjs
 * `owedMeasures`; Physics 1 gate rulings, December 23, 2026): a fill-in
 * whose closing asks it, a vector fill-in keyed with it, or a self-check or a
 * choice that prints it. "30.8 m, 35.7° west of north" carried by its length
 * alone leaves the direction unasked, and before this nothing said so. Two
 * numbers the closing does not tell apart ("1.94 km, 7.24 km") are told
 * apart by the key; whether a key is RIGHT is the keys gate's to say.
 */
function carriesMeasure(entry, measured, item) {
  const sameEntry = (other) => other.label === entry.label && other.unit === entry.unit && (other.direction ?? null) === (entry.direction ?? null)
    && (entry.kind === 'vector' ? Boolean(other.along) : sameNumeral(other.numeral, entry.numeral));
  if (entry.kind === 'expression') {
    // A function or a formula: the fill-in keyed with letters whose closing
    // names it, or names none; a self-check that prints it. Whether the key
    // is right is the keys gate's to say.
    // (An equation of a set of aligned ones stands after its line break: 4.5's printed 69(b).)
    if (item.type === 'selfcheck') return namesSymbol(alignmentsApart(item.model), entry.label) || symbolName(alignmentsApart(item.model)).includes(symbolName(entry.tex));
    if (item.type === 'fillin' && keyNumeral(item.answer) && timesAsked(entry, askedClosing(item.question))) return true;
    // ("W(bullet) = 20 × W(crate)" under "Enter the ratio of the work … to the work …": 7.3's printed 57.)
    const ratio = item.type === 'fillin' && keyNumeral(item.answer) ? ratioStated(measured, askedClosing(item.question)) : null;
    if (ratio?.numeral && ratio.label === entry.label) return true;
    if (item.type !== 'fillin' || keyNumeral(item.answer)) return false;
    const closing = askedClosing(item.question);
    const labels = measuredQuantities(measured).filter((other) => other.label && !other.step).map((other) => other.label);
    return namesSymbol(closing, entry.label) || !labels.some((label) => namesSymbol(closing, label));
  }
  if (item.type === 'fillin') {
    // (One of the two values a difference is of: the answer's own last number is neither, `differenceStated`.)
    if (entry.ofDifference) { const key = keyNumeral(item.answer); return key !== null && keysNumeral(entry.numeral, key, item); }
    // ("|A − B| = 2√2": a value left exact, keyed as it stands or as a decimal.)
    if (entry.numeral?.exact && entry.coordinate === undefined) {
      const key = keyNumeral(item.answer) ?? exactCoordinate(item.answer)?.numeral;
      // (A fraction keyed as the fraction, and a quotient turned into the unit the closing asks: "−0.1/2400.0 km/s²" keyed −0.042 m/s².)
      if (!key) return Boolean(entry.quotient) && symbolName(item.answer) === symbolName(entry.tex);
      const turned = askedMeasures(measuredQuantities(measured), item.question).left.filter((other) => other.turned === entry.numeral.printed && other.label === entry.label);
      return [entry, ...turned].some((other) => keysNumeral(other.numeral, key, item) || sameNumeral(other.numeral, key));
    }
    if (entry.kind === 'vector') {
      const members = keyMembers(item.answer)?.members.map((member) => keyNumeral(member));
      if (members?.every(Boolean)) return members.every((member, at) => {
        const theirs = vectorComponent(entry, at);
        return theirs ? keysNumeral(theirs, member, item) : member.mantissa === 0n;
      });
    }
    // (A bare "0" is a zero vector too: "B̂ × B", 2.4's printed 67(h).)
    const members = keyMembers(item.answer);
    if (members?.kind === 'vector') return !entry.unit && entry.numeral.mantissa === 0n && members.members.every((member) => keyNumeral(member)?.mantissa === 0n);
    const { left } = askedMeasures(measuredQuantities(measured), item.question);
    const key = keyNumeral(item.answer);
    // (…or the same value printed again in the unit the closing asks: "v₀ = 0.014167 km/s, which is 51.0 km/h", the Chapter 3 review's printed 91(b).)
    const asked = left.filter((other) => sameEntry(other) || (entry.kind === 'number' && entry.coordinate === undefined && other.kind === 'number' && sameMeasure(other, entry)));
    if (asked.length > 0 && (new Set(left.map(measurePrint)).size === 1 || (key !== null && asked.some((other) => keysNumeral(other.numeral, key, item))))) return true;
    // (…or its size, where the source prints both, the height after the
    // coordinate it is the size of: "y = … = −18.4 m and … 18.4 m above the
    // water", 3.5's printed 69(b), keyed 18. The key must be that print's.)
    return key !== null && entry.kind === 'number' && left.some((other) => other.kind === 'number' && !other.label && other.unit === entry.unit
      && sameNumeral(unsigned(other.numeral), unsigned(entry.numeral)) && keysNumeral(other.numeral, key, item));
  }
  const said = item.type === 'selfcheck' ? item.model : item.type === 'multiplechoice' ? item.options.join(' ; ') : '';
  if (entry.quotient && symbolName(said).includes(symbolName(entry.tex))) return true;
  const printed = printedNumerals(texAsText(said));
  const numbers = entry.kind === 'vector' ? [...entry.components.values()].filter((numeral) => numeral.mantissa !== 0n) : [entry.numeral];
  return numbers.every((numeral) => printed.some((other) => sameNumeral(unsigned(other), unsigned(numeral))));
}

/**
 * Whether an item carries a value WORKING_VALUES files as working: a
 * self-check or a choice that prints it, or a fill-in keyed with that value
 * and no other — `carriesMeasure` also takes the one fill-in a closing leaves
 * for a quantity, whatever its key.
 */
function carriesWorking(entry, measured, item) {
  if (item.type !== 'fillin') return carriesMeasure(entry, measured, item);
  if (entry.kind === 'expression') return symbolName(item.answer) === symbolName(entry.tex);
  const key = keyNumeral(item.answer);
  return Boolean(key && entry.numeral) && keysNumeral(unsigned(entry.numeral), unsigned(key), item) && carriesMeasure(entry, measured, item);
}

/**
 * Which of a measured answer's owed quantities its items carry (`carried`),
 * and the fill-ins that carry them (`held`). A self-check or a choice carries
 * every one it prints; a fill-in carries ONE, so two parts of one value
 * ("|v(2 s)| = 2 m/s, |v(3 s)| = 2 m/s", 3.2) want two of them.
 */
function carriedMeasures(owed, measured, own, either, filed) {
  const carried = new Set(owed.filter((entry) => own.some((item) => item.type !== 'fillin' && carriesMeasure(entry, measured, item))));
  const held = new Map();
  for (const entry of owed) {
    const components = componentItems(entry, own, filed, owed.filter((other) => other.kind === 'vector').length === 1);
    if (!components) continue;
    carried.add(entry);
    for (const item of components) held.set(item, entry);
  }
  const place = (entry, tried) => own.some((item) => {
    if (item.type !== 'fillin' || tried.has(item) || !(carriesMeasure(entry, measured, item) || acceptsAlternative(entry, either, measured, item))) return false;
    tried.add(item);
    // (Either of two vectors: one fill-in carries both.)
    if (!either.length && held.has(item) && (carried.has(held.get(item)) || !place(held.get(item), tried))) return false;
    held.set(item, entry);
    return true;
  });
  const placed = owed.filter((entry) => !carried.has(entry) && place(entry, new Set()));
  for (const entry of placed) carried.add(entry);
  return { carried, held };
}

/**
 * Whether a fill-in keyed with one of the vectors a source joins with "or"
 * (keyed-units.mjs `alternativeVectors`) takes this other one in its
 * `accept`. A key and an `accept` that are no two of them carry nothing.
 */
function acceptsAlternative(entry, either, measured, item) {
  if (item.type !== 'fillin' || !either.some((other) => measurePrint(other) === measurePrint(entry))) return false;
  return either.some((other) => measurePrint(other) !== measurePrint(entry) && carriesMeasure(other, measured, item))
    && acceptedKeys(item.accept).some((member) => carriesMeasure(entry, measured, { ...item, answer: member }));
}

/** The fill-ins that carry a vector one component each, every closing naming the one it asks, or null; a filed correction (`filed`) carries its component whatever its key, where its closing names the vector or the answer gives one vector alone (`lone`; Physics 1's printed Review 87, both components corrected). */
function componentItems(entry, items, filed = [], lone = false) {
  if (entry.kind !== 'vector') return null;
  const found = [...entry.components].map(([axis, numeral]) => items.find((item) => {
    if (item.type !== 'fillin' || componentAsked(askedClosing(item.question)) !== { i: 'x', j: 'y', k: 'z' }[axis]) return false;
    const key = keyNumeral(item.answer);
    return Boolean(key) && (keysNumeral(numeral, key, item) || (filed.includes(item) && (lone || namesSymbol(askedClosing(item.question), entry.label))));
  }));
  return found.every(Boolean) ? found : null;
}

/* ---- unit-cancel strokes ------------------------------------------------ */

/**
 * How many of a module's math blocks strike a term out — a display
 * `<equation>`, or a `<m:math>` outside one, holding `<m:menclose
 * notation="horizontalstrike">` (the book's unit cancellation) — leaving
 * out those inside an exercise the source keys nothing for (the page omits
 * it). 11.4's page first dropped all three of its source's strokes, and
 * only the rendered-page readers saw it (chapter 11).
 */
export function struckEquations(xml, { scope = 'section' } = {}) {
  const text = scope === 'chapter' ? scopedModuleXml(String(xml ?? ''), scope) : String(xml ?? '');
  const omitted = [];
  // University Physics strikes on a slant (`updiagonalstrike`,
  // `downdiagonalstrike`; December 23, 2026: 14 strokes, none of them
  // read before), and what goes on the Chapter Review page is not this page's.
  for (const match of text.matchAll(/<section\b[^>]*\bclass="([^"]*)"[^>]*>[\s\S]*?<\/section>/g)) {
    if (scope !== 'chapter' && CHAPTER_LEVEL_CLASSES.includes(match[1])) omitted.push([match.index, match.index + match[0].length]);
  }
  for (const match of text.matchAll(/<exercise\b[\s\S]*?<\/exercise>/g)) {
    if (!/<solution\b/.test(match[0])) omitted.push([match.index, match.index + match[0].length]);
  }
  let count = 0;
  for (const match of text.matchAll(/<equation\b[\s\S]*?<\/equation>|<m:math\b[\s\S]*?<\/m:math>/g)) {
    if (!/notation="[^"]*(?:horizontal|updiagonal|downdiagonal)strike/.test(match[0])) continue;
    if (omitted.some(([from, to]) => match.index >= from && match.index < to)) continue;
    count += 1;
  }
  return count;
}

/**
 * How many ROWS of a page's math set a term with `\cancel` (playbook
 * "Notation": "A cancelled unit is `\cancel{\text{…}}`"). Rows, not spans:
 * the steps of one calculation, which the source prints as separate
 * equations, stand in one aligned block with their equals signs in line
 * (the Chemistry review of December 24, 2026, #700: 9.1 and 9.2).
 */
export function cancelSpans(markdown) {
  return mathSpans(String(markdown ?? ''), { maskCode: true, allowNewlines: true })
    .flatMap((span) => span.tex.split(/\\\\(?:\[[^\]]*\])?/))
    .filter((row) => /\\cancel\b/.test(row)).length;
}

/**
 * The failure for a page of a physical-sciences book that carries fewer
 * struck-out math blocks than its module, or null (`playbook` is the book's
 * own): every source block with a stroke is printed by
 * the page (worked examples, keyed solutions), and each keeps it as
 * `\cancel`. A count, not a binding: a page may split one source display in
 * two, never drop a stroke.
 */
export function cancelShortfall(xml, markdown, playbook = 'docs/subjects/chemistry.md', scope = 'section') {
  const source = struckEquations(xml, { scope });
  const page = cancelSpans(markdown);
  return source > page ? `the source strikes out units in ${source} math block(s) and the page sets ${page} with \\cancel — restore each stroke as \\cancel{\\text{…}} (${playbook} "Notation")` : null;
}

/* ---- corpus walk ---------------------------------------------------------- */

/**
 * Judge one mapped page (`markdown`), a section's or a Chapter Review,
 * against its module (`moduleXml`): the rows and failures `checkCoverage` adds for it.
 */
/** The labels, "(a)", that an exercise's own answer prints; null where it letters none. */
function answeredParts(source, group, ids) {
  const answer = source.exercises.find((exercise) => exercise.id === group)?.answer;
  const labels = ids.map((id) => id.slice(group.length + 1, -1));
  return (answer && letteredAnswer(answer, labels)?.parts.map((part) => `(${part.label})`)) || null;
}

export function checkCoveragePage(section, markdown, moduleXml, { deviations = DISCLOSED_DEVIATIONS, working = WORKING_VALUES, unshown = DRAWINGS_NOT_SHOWN, listings = LISTED_EXERCISES } = {}) {
  const results = [];
  const failures = [];
  const scope = pageScope(section);
  const source = sourceExercises(moduleXml, { scope });
  // Chemistry and Physics: every unit-cancel stroke the source prints is kept (`cancelShortfall`).
  const profile = bookProfileOf(section.localPath);
  const strokes = section.book === 'chemistry' || profile ? cancelShortfall(moduleXml, markdown, profile?.playbook, scope) : null;
  if (strokes) failures.push({ page: section.localPath, detail: `${section.sourceSection} ${section.moduleId}: ${strokes}` });
  // A page that says its source prints no objectives (`source_objectives:
  // none`, which lets it carry no callout) is held to its module: an
  // abstract or learning-objectives list there refuses it.
  const head = /^---\r?\n([\s\S]*?)\r?\n---/.exec(markdown)?.[1] ?? '';
  if (/^source_objectives:\s*["']?none["']?\s*$/m.test(head)) {
    const printed = parseModuleXml(moduleXml).objectives.length;
    if (printed) failures.push({ page: section.localPath, detail: `${section.sourceSection} ${section.moduleId}: the page says \`source_objectives: none\`, and the module prints ${printed} objectives — give the page its objectives callout` });
  }
  const listed = listings.filter((entry) => entry.page === section.localPath);
  const corrected = profile ? deviations.filter((entry) => entry.page === section.localPath) : [];
  const verdicts = coverage(markdown, source, { listed, keyedOnly: KEYED_ONLY_BOOKS.includes(section.book), corrected, working, unshown });
  failures.push(...staleDrawings(section, source, markdown, unshown).map((detail) => ({ page: section.localPath, detail })));
  failures.push(...staleWorking(section, source, moduleXml, working).map((detail) => ({ page: section.localPath, detail })));
  for (const verdict of verdicts) {
    const row = { page: section.localPath, section: section.sourceSection, module: section.moduleId, ...verdict };
    results.push(row);
    if (verdict.status === 'missing') {
      failures.push({
        page: section.localPath,
        detail: `${section.sourceSection} ${section.moduleId} ${verdict.id} (${verdict.cls}) has no rendered counterpart${verdict.detail ? ` for every unit: ${verdict.detail}` : ''}: ${JSON.stringify(verdict.stem.slice(0, 160))}`,
      });
    }
    if (verdict.status === 'unkeyed-rendered') {
      failures.push({
        page: section.localPath,
        detail: `${section.sourceSection} ${section.moduleId} ${verdict.id} is UNKEYED in the source, and line ${verdict.line} renders it: this book builds no item on an answer the source does not print — remove the item: ${JSON.stringify(verdict.stem.slice(0, 160))}`,
      });
    }
  }
  // A listed entry must still be needed and still true: the exercise must
  // exist and not be rendered by an item of its own (else the entry is
  // stale), and every page question the entry names must still be there.
  const { items } = pageTexts(markdown);
  for (const entry of listed) {
    const mine = verdicts.filter((candidate) => candidate.group === entry.exercise);
    if (!mine.length) {
      failures.push({ page: section.localPath, detail: `LISTED_EXERCISES names ${entry.exercise}, which ${section.moduleId} does not print — drop the stale entry` });
    } else if (!mine.some((candidate) => candidate.status === 'listed')) {
      failures.push({ page: section.localPath, detail: `LISTED_EXERCISES names ${entry.exercise}, but the page now renders it itself — drop the stale entry` });
    }
    // A keyed-only book omits a part only where the source prints nothing for it.
    if (profile && entry.kind === 'omitted') {
      for (const candidate of mine.filter((one) => (entry.parts ?? []).some((label) => one.id === `${entry.exercise}${label}`))) {
        const answered = answeredParts(source, entry.exercise, mine.map((one) => one.id));
        if (!answered || answered.includes(candidate.id.slice(entry.exercise.length))) failures.push({ page: section.localPath, detail: `LISTED_EXERCISES omits ${candidate.id}, ${answered ? 'which the source’s own answer letters' : 'of an answer that letters no parts'} — a keyed part is rendered, not omitted` });
      }
    }
    for (const question of entry.questions || []) {
      if (!items.some((item) => plain(item.question) === plain(question))) {
        failures.push({ page: section.localPath, detail: `LISTED_EXERCISES says ${entry.exercise} is carried by the item ${JSON.stringify(question)}, which the page no longer has` });
      }
    }
  }
  return { results, failures };
}

/**
 * The keyed chapter-level exercises of each Physics book, counted from its
 * whole pinned collection: `[{ book, keyed, mapped }]`, `mapped` those whose
 * module already has a section page. A chapter whose Chapter Review page is
 * mapped (`reviews`) is not counted: `checkCoveragePage` holds that page to
 * every one of them. A count, never a failure: the page is a chapter's last,
 * written after its sections.
 */
export function awaitingReview(repositoryRoot, lock, sections, prefix, reviews = []) {
  const reviewed = new Set(reviews.map((review) => review.moduleId));
  const mappedModules = new Set(sections.map((section) => section.moduleId));
  return Object.values(BOOK_PROFILES).flatMap((profile) => {
    const directory = profile.subject === 'physics' && lock.bundles[profile.bundle] ? bundleSourceDirectory(repositoryRoot, lock, profile.bundle) : null;
    const collection = lock.bundles[profile.bundle]?.books[profile.lockBook]?.collectionPath;
    if (!directory || !collection || !`content/${profile.key}/`.startsWith(prefix) || !existsSync(path.join(directory, collection))) return [];
    const row = { book: profile.title, keyed: 0, mapped: 0 };
    for (const moduleId of parseCollectionXml(readFileSync(path.join(directory, collection), 'utf8')).chapters.flatMap((chapter) => chapter.moduleIds)) {
      const file = path.join(directory, 'modules', moduleId, 'index.cnxml');
      const { keyed } = existsSync(file) && !reviewed.has(moduleId) ? chapterLevelExercises(readFileSync(file, 'utf8')) : { keyed: 0 };
      row.keyed += keyed;
      if (mappedModules.has(moduleId)) row.mapped += keyed;
    }
    return row.keyed ? [row] : [];
  });
}

/** The line `awaitingReview` prints for one book. */
export const awaitingLine = ({ book, keyed, mapped }) => `  · ${book}: ${keyed} keyed Additional and Challenge Problem(s) awaiting the Chapter Review page (${mapped} of them in modules whose section page is written) — a count, not a failure`;

export function checkCoverage(repositoryRoot, { contentRoot = 'content', lists = false } = {}) {
  const lock = loadSourceLock(repositoryRoot);
  const map = JSON.parse(readFileSync(path.join(repositoryRoot, 'data/openstax/source-map.json'), 'utf8'));
  // A directory, or one page by its path ("…/05-free-fall.md").
  const at = path.posix.normalize(contentRoot).replace(/\/+$/, '');
  const prefix = `${at}/`;
  const sections = itemPages(map).filter((section) => (section.localPath.startsWith(prefix) || section.localPath === at)
    && COVERAGE_SHELVES.some((shelf) => section.localPath.startsWith(shelf)));
  const skipped = {};
  const results = [];
  const failures = [];
  const unprinted = [];
  for (const section of sections) {
    const directory = bundleSourceDirectory(repositoryRoot, lock, section.bundle);
    if (!existsSync(directory)) { skipped[section.bundle] = (skipped[section.bundle] || 0) + 1; continue; }
    const pagePath = path.join(repositoryRoot, section.localPath);
    const modulePath = path.join(directory, 'modules', section.moduleId, 'index.cnxml');
    if (!existsSync(pagePath)) { failures.push({ page: section.localPath, detail: 'mapped page is missing' }); continue; }
    if (!existsSync(modulePath)) { failures.push({ page: section.localPath, detail: `pinned module ${section.moduleId} is not checked out` }); continue; }
    const markdown = readFileSync(pagePath, 'utf8');
    const moduleXml = readFileSync(modulePath, 'utf8');
    const page = checkCoveragePage(section, markdown, moduleXml);
    results.push(...page.results);
    failures.push(...page.failures);
    // A Physics page's worked examples and titled boxes are the module's (source-boxes.mjs).
    failures.push(...structureFailures(section, markdown, moduleXml).map((detail) => ({ page: section.localPath, detail: `${section.sourceSection} ${section.moduleId}: ${detail}` })));
    // …and, for a reader, what its lettered items leave out of the lead-in and the closing (source-readings.mjs).
    if (lists && bookProfileOf(section.localPath)?.subject === 'physics') {
      unprinted.push(...unprintedLead(pageTexts(markdown).items, sourceExercises(moduleXml, { scope: pageScope(section) }).exercises, moduleXml, section, runCoverage).map((row) => ({ page: section.localPath, ...row })));
    }
  }
  const tally = {};
  for (const row of results) tally[row.status] = (tally[row.status] || 0) + 1;
  // An exercise a keyed-only book omits is neither rendered nor owed: it is
  // tallied, and left out of both sides of "covered of total".
  const owed = results.filter((row) => row.status !== 'omitted');
  const covered = owed.filter((row) => row.status !== 'missing' && row.status !== 'unkeyed-rendered').length;
  return { results, failures, tally, covered, total: owed.length, skipped, ...(lists ? { unprinted } : {}), awaiting: awaitingReview(repositoryRoot, lock, sections.filter((section) => pageScope(section) === 'section'), prefix, map.reviews) };
}

/** The lines `--verbose` prints of the sentences a divided exercise's items leave out (`unprintedLead`), one per sentence. */
export function unprintedLines(unprinted = []) {
  if (!unprinted.length) return [];
  return [`  · to read: ${unprinted.length} sentence(s) of a lettered exercise's lead-in or closing that an item of it does not print — the footer names the words a part leaves out:`,
    ...unprinted.map((row) => `      ${row.page}:${row.items.map((item) => item.line).join(', ')} ${row.exercise} ${[...new Set(row.items.map((item) => item.part))].join(' ')}: ${JSON.stringify(row.sentence.slice(0, 220))}`)];
}

/** The per-page Interactive Link tally a footer must state: N in source, M
 * graded as selfcheck, the rest prompts. */
export function interactiveTally(results) {
  const byPage = new Map();
  for (const row of results.filter((entry) => entry.cls === 'interactive-exercise')) {
    const entry = byPage.get(row.page) || { page: row.page, section: row.section, source: 0, graded: 0, prompts: 0 };
    entry.source += 1;
    if (row.status === 'graded-il') entry.graded += 1;
    if (row.status === 'prompt-il') entry.prompts += 1;
    byPage.set(row.page, entry);
  }
  return [...byPage.values()];
}

export function summaryLine({ tally, covered, total, failures, skipped }) {
  const skippedCount = Object.values(skipped).reduce((a, b) => a + b, 0);
  const scope = skippedCount ? ` (partial: ${skippedCount} mapped section(s) skipped, no checkout)` : '';
  const parts = Object.entries(tally).sort().map(([status, count]) => `${status} ${count}`).join(', ');
  return `${failures.length ? '✖' : skippedCount ? '⊘' : '✓'} source-exercise coverage${scope}: `
    + `${covered} of ${total} source exercises rendered (${parts}); ${failures.length} failure(s)`;
}

/* ---- CLI ------------------------------------------------------------------ */

const REQUIRE_SOURCES = Boolean(process.env.ATHENAEUM_REQUIRE_SOURCES);

if (process.argv[1] && path.resolve(process.argv[1]) === new URL(import.meta.url).pathname) {
  let contentRoot;
  let verbose;
  let json;
  let minCovered;
  try {
    const cli = parseCliArgs(process.argv.slice(2), {
      valueFlags: ['min-covered'],
      boolFlags: ['verbose', 'json'],
      positional: { max: 1, name: 'content root' },
    });
    contentRoot = cli.positional[0] ?? 'content';
    verbose = cli.bool('verbose');
    json = cli.bool('json');
    minCovered = integerFlag(cli, 'min-covered');
  } catch (error) {
    console.error(`verify-source-coverage: ${error.message}`);
    console.error('usage: node tools/verify/verify-source-coverage.mjs [content-root | page.md] [--min-covered N] [--verbose] [--json]');
    process.exit(2);
  }
  const repositoryRoot = process.cwd();
  const result = checkCoverage(repositoryRoot, { contentRoot, lists: verbose });
  // A run that matched nothing has checked nothing: it is no pass, and prints no tick.
  if (!Object.keys(result.skipped).length && !result.results.length && !result.failures.length) {
    console.error(`✖ source-exercise coverage: ${contentRoot} holds no mapped page this gate reads, so nothing was checked — give a content directory or a mapped page's path`);
    process.exit(2);
  }
  if (json) {
    console.log(JSON.stringify({ ...result, interactive: interactiveTally(result.results) }, null, 1));
  } else {
    for (const { page, detail } of result.failures) console.error(`✗ ${page}\n    ${detail}`);
    if (verbose) {
      // Everything but a near-verbatim transcription, for a hand audit.
      const audit = (entry) => entry.status !== 'missing' && entry.status !== 'prompt-il'
        && !(entry.status === 'rendered' && entry.how === 'run' && entry.score >= 0.9);
      for (const row of result.results.filter(audit)) {
        console.log(`    · ${row.page}${row.line ? `:${row.line}` : ''} ${row.id} ${row.status} by ${row.how}${row.score != null ? ` (${row.score})` : ''}: ${row.stem.slice(0, 100)}`);
      }
      for (const entry of interactiveTally(result.results)) {
        console.log(`    · ${entry.section} Interactive Link Questions: ${entry.source} in source, ${entry.graded} graded, ${entry.prompts} prompt(s)`);
      }
      for (const line of unprintedLines(result.unprinted)) console.log(line);
    }
    for (const [bundle, count] of Object.entries(result.skipped)) {
      console.error(`⊘ ${count} mapped section(s) skipped: bundle ${bundle} is not checked out (run npm run source:fetch -- --bundle ${bundle})`);
    }
    console.log(summaryLine(result));
    for (const row of result.awaiting) console.log(awaitingLine(row));
  }
  const skippedCount = Object.keys(result.skipped).length;
  if (skippedCount && REQUIRE_SOURCES) {
    console.error(`✖ source-exercise coverage: bundle(s) not checked out (${Object.keys(result.skipped).join(', ')}) and ATHENAEUM_REQUIRE_SOURCES is set`);
    process.exit(1);
  }
  if (!skippedCount && minCovered !== null && result.covered !== minCovered) {
    console.error(`✖ source-exercise coverage: ${result.covered} rendered, but the recorded floor is exactly ${minCovered}`);
    process.exit(1);
  }
  process.exit(result.failures.length ? 1 : 0);
}
