# Running a Calculus Knowledge Check — the parent's recipe

The orchestrator's checklist for "author the Knowledge Check for chapters
X–Y of Calculus Volume V". Rules live in
`docs/knowledge-check-playbook-math.md`, `docs/authoring-playbook.md` §3
"Knowledge Checks (every edition)", and `docs/subjects/calculus.md`; the
standing rules of a calculus check are in `kc-prompts/author.md` beside
this file ("The rules of a calculus check"). This file says who reads what
and in what order. `run.md` binds too: notes to `$SP/PARENT-NOTES.md` with
each agent's token figure as it reports, no git from an agent, a rule that
fired on sound content narrowed with a test and never worked around.

A volume takes one check per half of the book (Volume 1: chapters 1–3 and
4–6; Volume 2: chapters 1–4 and 5–7; Volume 3: chapters 1–4 and 5–7),
authored after the last chapter of the half.

**A chapter another volume already holds is not authored again**
(`calculus.md`, "Source"): its block is derived from the origin volume's
check with `calculus-shared.mjs check-block <chapter> --out
$SP/$KC/chNN/content/…/knowledge-check-XX-YY.md` and assembled beside the
authored chapters. It takes no author, checker, or solver, and no
provenance file: its items keep the origin's ledger records, which `kc
notes` passes over and counts. The parent carries
the origin footer's clauses for that block into this page's footer, under
this volume's section numbers, and the head counts its exception.

## 0. What is different from a section, and from a Chemistry check

- **The pool is small and mixed.** A chapter's Chapter Review Exercises are
  one list of 25 to 28 at the end of its LAST section module
  (`<section class="review-exercises">`), about half of them keyed, and
  NOT grouped by section. The parent's first job is to read the keyed pool
  and say which section each one tests; nearly the whole keyed pool is
  used.
- **A section can have no keyed review exercise** (Volume 1: 3.8). Rule 3
  of `kc-prompts/author.md` says what stands there. Count the pool against
  the sections BEFORE the wave and rule each empty section in the run
  facts.
- **Of the `npm run kc` tools, three serve a math book**: `assemble`,
  `weights`, and `notes`. `examples` and `sources` read a keyed-only book
  and pass a calculus check over; `verify:source-keys` does not read a
  check page either. **No gate pairs a calculus check's keys with the
  source's print: the checker's three-way comparison (its own answer, the
  page key, the printed key) is that gate.** `leaks` runs, and on a page
  with true/false items or a repeated option ("does not exist") prints
  every pair of them: read it with those keys filtered out
  (`grep -v 'key "false"\|key "true"'`).
- **No sweep and no second checker by default.** A check of computed
  answers has no reverse-recall leak to sweep for; the checker reads the
  section pages for duplicates. A fresh second reader is launched only for
  an item written or replaced after the checkers reported.
- **The blind solve needs no section pages**: `solve:emit` on the check
  page alone, with `--pages-out` for the masked check page (its figures
  and tables).

## 1. Before the wave

`SP` is the session's scratchpad; `KC` a directory in it (`kc46`).

1. **Baseline.** `npm test > $SP/test-baseline.log 2>&1`; HEAD and the last
   erratum heading into `$SP/PARENT-NOTES.md`.
2. **The pool.** For each chapter's last module:
   `python3 tools/source/cnxml-preview.py <bundle>/modules/<id>/index.cnxml > $SP/src/<id>.preview.txt`
   and read from the line `### Chapter Review Exercises` to the end — the
   parent reads this whole; it is three screens a chapter.
   `python3 tools/source/calculus-prep.py inventory <V> <N>` gives the
   keyed count and the printed numbers; `… pages <V> <N> --out
   $SP/pdf/ch<NN>` renders the chapter review as `r-NNN.png` and the
   answer key with the page after it as `ak-NNN.png`. (The section ranges
   it prints do not hold the review set.)
3. **Rule every answer shape on the grader**, before any author starts: a
   cases file of
   `[response, key, form, mode, accept, expected verdict, question]` rows (the
   question for a list whose pin names its members: without it exchanged names
   print `correct`) for every keyed answer of the pool that is not a plain
   number, run
   `node tools/verify/probe-answer.mjs --page <the check's page> --runs 25 --file <cases.json>`
   (`--page` makes the probe grade by the book's rule, a variable under a
   radical any real; without it `|x|` for `x` beside a radical passes). One
   verdict a case over the runs is required (`math.md`, "The engine's
   `isEqual()` guesses on hyperbolic functions"). For each key in a variable
   include: a second ordinary writing; the stem retyped; a sign error; **an
   answer wrong only for negative values** (`\left|x\right|` for one `x`; in
   an equation key, for each variable in turn); and **one that differs only
   past a point** (`+\left|x-9\right|-(9-x)`, and for a `plus-constant` key
   the same before `+C`; with the kink at 1 or 2, not at 9, where the key
   grows fast or is real only near zero, because past 9 such a key has
   outgrown the tolerance and the case says nothing). A wrong answer taken or
   a right one refused is a grader change with its test, or a ruling, made
   here.
4. **Run facts**, `$SP/$KC/run-facts.md`, the parent's: the pool table
   (chapter, module, preview line, printed numbers, keyed count, `r-` and
   `ak-` page files); the sections with module ids and page files; the
   first reading of the pool by section; each section with no keyed
   review exercise and what stands there; the probed forms, one line a
   shape; how many parts are asked of each multipart exercise whose parts
   are one skill; what is not asked and why; suspected source defects for the
   authors to settle. Standing rules are NOT repeated there.
5. **Scratch layout**, one directory per chapter:
   `$SP/$KC/chNN/content/math/calculus-volume-<V>/knowledge-check-XX-YY.md`
   — the mirrored path gives `verify-section` the book's duplicate-stem
   profile.
6. **Head**, `$SP/$KC/head.md`: frontmatter (`title`, `description`,
   `source_chapters`, `weight` — `kc weights` corrects it) and the callout.
   The callout says the questions "come from the source textbook's Chapter
   Review Exercises and are graded against the book's official Answer
   Key"; where rule 3 put an end-of-section exercise on the page it adds
   "the one exception, in Section N.M, is described at the foot of the
   page".
   Under the callout stands ONE typing line in italics, word for word as
   `calculus.md`, ruling 328, prints it (the ruling also says where a
   vector's line and a subscripted or Greek letter's line stand), where
   any fill-in of the page is keyed an expression with an exponent, a
   root, a fraction, or a subscript: a check has no hint to carry it.

## 2. The wave

Fill the prompt files (`kc-prompts/README.md` names the placeholders).

- **Authors**: one Author-kind agent per chapter, launched together. Each
  writes its `## Chapter N: Title` block, `ledger.md` (the playbook's
  source ledger, every keyed exercise used or not), and `provenance.json`.
- **The parent rules** on each report's "Decisions for the parent", writes
  the rulings into the run facts (a later agent reads them there), and
  reads the block itself.
- **Checkers**: one fresh Author-kind agent per chapter, launched as its
  author reports and after the rulings are in the run facts; report only,
  `$SP/$KC/check-chNN.md`. Never name the author's report in the prompt.
- **Fixes.** The parent applies a move, a note, or a one-line fix itself
  and re-runs `verify-section` on the block; a rewritten or replaced item
  goes back to its author by `SendMessage` and then to one fresh second
  reader before the solve.
- **Footer**, `$SP/$KC/foot.md`, written by the parent from the authors'
  footer clauses and the checkers' lists: every split, every part not
  asked, every form added, every figure recreated, every correction, every
  exercise left out, the exception under rule 3. **It names no key and no
  fact that decides an option** (the pilot's footer first said "the
  source's printed inverses of $1/x$", which answers the question whether
  $1/x$ has one).
  A split is described by the KIND of exercise ("the exercises that
  classify a differential equation"), never by the one exercise, where
  naming it would say which option is right (which equation has a
  characteristic equation, which field has a potential).
- **Trial-assemble in the scratchpad**:
  `node tools/source/knowledge-check.mjs assemble <mirrored scratch page> --head … --foot … $SP/$KC/ch*/content/…/knowledge-check-XX-YY.md`,
  then `verify-section`, which replays the page too, and `kc leaks`
  (filtered). A key the stem prints by the mathematics is the parent's entry
  in `SOUND_COINCIDENCES` with its reason.

## 3. Assemble and solve

1. `assemble` to `content/math/calculus-volume-<V>/knowledge-check-XX-YY.md`,
   then `node tools/source/knowledge-check.mjs weights content/math/calculus-volume-<V> --write`
   (the later chapters' landings move with it).
2. `verify-section`, which replays the page too, on the landed page;
   `grep -c 'hint=' <page>` is 0.
3. `npm run solve:emit -- <page> --out $SP/$KC/solve/packets --pages-out $SP/$KC/solve/pages`;
   confirm the masked page prints no key (the footer is masked whole). ONE
   fresh Blind solver with `kc-prompts/solver.md`.
   `npm run solve:compare -- $SP/$KC/solve/answers.json content --out $SP/$KC/solve-results`;
   every disagreement and every `alsoDefensible` is settled against the
   CNXML, and every `note` is read.

## 4. Close-out, in this order

1. **Ledger**: `npm run ledger:merge -- $SP/$KC/solve-results`;
   `node tools/source/knowledge-check.mjs notes <page> $SP/$KC/ch*/provenance.json --out $SP/$KC/notes`
   and merge that.
2. **Errata** (a Clerk, from the authors' and checkers' confirmed lists):
   `docs/openstax-errata.md`, confirmed defects and "reviewed and not
   errata"; a print-only difference (the PDF's, not the CNXML's) goes to
   the second list.
3. `npm run baseline:update`, `npm test`, `npm run build`,
   `npm run check:build`, the check's route in
   `tests/accessibility.spec.mjs`, `PLAYWRIGHT_SKIP_BUILD=1 npm run
   test:browser`, and the browser pass of the playbook's Verify step 6.
4. **Records**: the narrative and each agent's token figure in
   `docs/history/math.md`; a lesson goes to a lint or test, to one rule in
   `kc-prompts/author.md`, or to §5 below. A corrected key takes its
   `data/openstax/reconciliation-decisions.json` entry, with the erratum's
   number.
5. Apply in-scope recommendations, then report (`run.md` §5 step 6);
   serve the build, open the page for Derek; commit the run's own files at
   green.

## 5. What the runs measured

**Volume 1, chapters 1–3 (December 21, 2026; the pilot, run from the math
playbook with Chemistry's recipe as its shape).**

- **The keys were right; the findings were placement and disclosure.**
  Three checkers and the blind solver agreed with all 46 keys. What the
  checkers changed: two domain-and-range items on $\ln(x-5)$ moved from
  1.1 to 1.5 and the tangent line to $x+e^x-1/x$ from 3.1 to 3.9 (rule 2
  now says how to place such an item); the head's "every question comes
  from the review exercises", untrue once 3.8 took its exception; a table
  printed without its title.
- **Three keyed pools of 13, 12, and 13 gave 18, 12, and 16 items** over
  19 sections; one keyed exercise was left out (answers that are calendar
  dates). Every section but 3.8 had a keyed review exercise.
- **3.8 broke three rules at once**: no keyed review exercise, every keyed
  section exercise already on the page, and a lint against repeats. The
  item is the printed $\tfrac{dy}{dx}$ of a keyed section exercise at a
  point of its curve.
- **All six keyed true/false statements of the three chapters are false.**
  Kept as keyed.
- **The grader, probed before the wave, took three kinds of wrong answer**
  and was changed (`check-answer.mjs`, `agreesBeyondABar`, with tests): an
  answer equal to the key only up to $x=9$ against a key with a radical or
  under `plus-constant` (the sampler stopped at its first three or four
  points, all below 9); `|x|\sec^2x` for `x\sec^2x`; and `|x|` for `x`
  beside a radical and a trigonometric or inverse trigonometric function.
  The one limit that stood then — `|x|` for `x` against a purely algebraic
  key with a radical, by the algebra books' nonnegative convention — was
  closed the same day: the book is listed in `data/grader.json`
  (`realVariables`), and a probe given `--page` grades by that rule.
- **`calculus-prep.py pages` did not render the review set** and the first
  run facts named the wrong pages for all three chapters; it now writes
  `r-NNN.png` and the key's overflow page.
- **Costs**: three authors 191k, 215k, and 218k tokens in one round each;
  three checkers 144k, 140k, and 187k; the blind solver 62k (46 items) —
  about 1.16 million, before the parent, about 25 minutes of agent wall
  time.

**Volume 1, chapters 4–6 (December 21, 2026; the first run by this recipe).**

- **The recipe held; three lines of it were wrong and are corrected**: a
  table's title and source line are printed only where the source prints
  them; the checker brief named sympy, which is not installed; and the
  close-out said the cover lists the check, which no book's cover does.
- **A printed key was wrong**: the 1980 cost of RAM omits the \$12 the
  exercise gives. Author, checker, and solver each reached 6,328,125 from
  the stem.
- **A pool of one skill overfills its section.** Chapter 4's two interval
  exercises have four keyed parts each and the author asked all eight under
  4.5; the parent kept two of each. A multipart key is selected for
  coverage, and the run facts say how many parts before the wave.
- **An option list can print a neighbour's whole key**: the zeros choice
  for $1/(x(x+1)^2)$ offered $x=-1$ and $x=0$ above the fill-in keyed
  `x=-1,x=0`. And where "none" is offered only when it is the key, it is a
  tell: one item gets it as a distractor.
- **An exact key can need an antiderivative the volume never teaches**
  (6.4's arc length and surface area). With no hint to carry it, the stem
  gives it as a fact.
- **The solver's one flag was a stem the source words ambiguously** (walls
  that "move toward each other at 0.25 m/sec"). The printed key settles the
  reading; the stem states it; a second fresh solver takes the reworded
  item.
- **Section 6.7 had no keyed review exercise**, as 3.8 had none: one
  exception a page is the pattern, not the accident.
- **Costs**: three authors 256k, 181k, and 203k tokens in one round each;
  three checkers 166k, 137k, and 182k; the blind solver 69k (61 items) and
  a second on one item 42k; the errata Clerk for both checks 103k — about
  1.34 million, before the parent.

**Volume 2, chapters 1–4 (December 22, 2026; the first check with derived
chapters).**

- **Two of four chapters were derived**, not authored: 39 of 68 items came
  from Volume 1's check by `check-block`, at no agent cost.
- **Six of 25 printed answers were wrong** (one in Chapter 3, five in
  Chapter 4). The parent's own computation of every keyed answer while it
  read the pool flagged all six before the wave; the run facts named them
  as suspected, without the parent's values, and each author recomputed.
- **A true/false the blind solver answers the other way is withdrawn**
  when its verdict turns on how strictly the statement is read (Chapter
  4's 265). The checker's "true, in the section's sense" was the earlier
  sign; a checker now reports such a verdict as a finding.
- **A "differs only past a point" probe needs its kink inside the key's
  real domain and before the key outgrows the tolerance**: at 1 or 2, not
  at 9, for a logarithm keyed without bars or a key in $e^{3x}.$
- **A stem that groups a four-digit number** the learner types inside an
  exponent says to type it without a comma (ruling 125); the author's
  probe had no comma case.
- **Costs**: two authors 224k and 258k tokens; two checkers 149k and 163k;
  the blind solver 54k (30 items); the errata Clerk 121k — about 970k,
  before the parent.

**Volume 2, chapters 5–7 (December 22, 2026; three authored chapters).**

- **The prep can be done before the tree is ready.** The pool, the page
  renders, the probe, the run facts, and the filled prompts touch only the
  scratchpad; the probe is repeated once the grader it read is committed.
- **Every section had a keyed review exercise**, the first check with no
  exception under rule 3. One keyed exercise fits two sections (a series
  that telescopes and also yields to limit comparison): the run facts
  place it where a section would otherwise be empty, and say so.
- **Six source defects, all seen by the parent's own computation on the
  first reading** and confirmed by author and checker: two sequences
  keyed in two senses of "monotone", a sequence that is not real, a
  factorial without its parentheses, an area for a region the stem never
  names, and an orbit whose printed numbers do not follow from its stem.
- **A form the parent prints in a ruling can give an answer away**: a
  coefficient list that stops at the polynomial's degree, a parabola pin
  that names one orientation. An author's "Decisions for the parent" is
  where both were caught.
- **A probe of an equation key includes a bar on one variable**
  (`|y|` for `y`): the grader compared two equations at positive points
  only and took it; changed, with a test.
- **An `accept` list for a both-branch key is probed with the writings a
  learner solves to**, not only the ones the author thought of: the
  checker found six right writings refused.
- **Costs**: three authors 236k, 196k, and 253k tokens, one round each;
  three checkers 191k, 153k, and 224k; the blind solver 58k (47 items);
  the errata Clerk 77k — about 1.39 million, before the parent.

**Volume 3, chapters 1–4 and 5–7 (December 23, 2026; both checks in one
session, six authors launched together).**

- **Two checks run as one wave.** One pool reading, one probe file, two
  run-facts files, six authors at once, each checker launched as its
  author reported; Chapter 1's block was derived. The parent ruled each
  report into the run facts before that chapter's checker started.
- **The keys were right: 104 of 104 at the blind solve** (59 and 45), no
  item solved twice, after six checkers agreed with every key. Checkers
  changed four things: an `accept` for a region typed with its lower bound,
  "exact coordinates" on two points, and two Source-note wordings.
- **Three sections had no usable keyed review exercise** (4.1, 5.1, 7.4):
  one took unasked section exercises, two the evaluated form of rule 3 (a
  formula at one $n$; one coefficient of a printed series).
- **Eleven printed answers or stems were unsound, every one seen by the
  parent's own computation on the first reading** and withheld from the
  run facts as a value. Two exercises were left out because the stem's
  object does not exist (a cone and a plane that do not meet; a "solid"
  whose planes cross inside it).
- **A probe case written against a ruling is the probe's fault.** The
  parent's pre-wave file keyed three vectors in i, j, k with no token,
  which ruling 178 forbids, and spent an hour on the `|y|` such a key
  takes. Write the probe's keys as the rulings key them.
- **Two grader gaps were real**, both found on the pendulum's key by its
  author and its checker: `\theta(t)=\theta_0\cos(…)` refused (the label's
  letter was counted in $\theta_0$), and `|\theta_0|` taken for
  $\theta_0$ (a fourth variable was never sampled below zero). Each is
  closed with tests, the probe files run again, and the tree replayed.
- **A footer can decide an option by naming the exercise it splits.** The
  first draft said which equation has a characteristic equation and which
  field has a potential; a footer names the kind of exercise, not the one.
- **A check carries one typing line under its head** (ruling 308's pair):
  with no hints, nothing else on the page says how to leave an exponent.
- **The exact-value pin on a point** was missing on two items and the lint
  skipped any key with a comma; it now reads a point or bracket vector by
  its members, and one finished item (3.2) took the pin and a fresh solve.
- **Costs**: six authors 366k, 223k, 351k, 348k, 366k, and 358k tokens, one
  round each; six checkers 170k, 167k, 177k, 138k, 184k, and 187k; two
  blind solvers 68k and 65k and a third on one item 63k; the status Clerk
  78k; the errata Clerk as the history entry records — about 3.3 million
  before the parent and the errata.
