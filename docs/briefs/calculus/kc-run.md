# Running a Calculus Knowledge Check — the parent's recipe

**Calculus Volumes 1 to 3 are finished**; an edit follows
`docs/re-review/README.md`. This kit is the model for the next mathematics
book, which replaces the parts marked [Calculus]. A mark covers only what
directly follows it: a path, a command, a placeholder, or a parenthesis; at
the head of a sentence, that sentence; before a bold opening, the text it
heads, as far as the next bold opening.

The orchestrator's checklist for "author the Knowledge Check for chapters
X–Y of Calculus Volume V". Rules live in
`docs/knowledge-check-playbook-math.md`, `docs/authoring-playbook.md` §3
"Knowledge Checks (every edition)", and `docs/subjects/calculus.md`; the
standing rules of a calculus check are in `kc-prompts/author.md` beside
this file ("The rules of a calculus check"). This file says who reads what
and in what order. `run.md` binds too: notes to `$SP/PARENT-NOTES.md` with
each agent's token figure as it reports, no git from an agent, a rule that
fired on sound content narrowed with a test and never worked around.

[Calculus] A volume takes one check per half of the book (Volume 1: chapters
1–3 and 4–6; Volume 2: chapters 1–4 and 5–7; Volume 3: chapters 1–4 and
5–7), authored after the last chapter of the half.

[Calculus] **A chapter another volume already holds is not authored again**
(`calculus.md`, "Source"): its block is derived from the origin volume's
check with `calculus-shared.mjs check-block <chapter> --out
$SP/$KC/chNN/content/…/knowledge-check-XX-YY.md` and assembled beside the
authored chapters. It takes no author, checker, or solver, and no provenance
file: its items keep the origin's ledger records, which `kc notes` passes
over and counts. The parent carries the origin footer's clauses for that
block into this page's footer, under this volume's section numbers, and the
head counts its exception.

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
**The prep can be done before the tree is ready.** The pool, the page
renders, the probe, the run facts, and the filled prompts touch only the
scratchpad; the probe is repeated once the grader it read is committed.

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
   it prints do not hold the review set.) The parent computes every keyed
   answer itself on the first reading of the pool, and names a suspect to the
   author without its own value.
3. **Rule every answer shape on the grader**, before any author starts: a
   cases file of
   `[response, key, form, mode, accept, expected verdict, question]` rows (the
   question for a list whose pin names its members: without it exchanged names
   print `correct`) for every keyed answer of the pool that is not a plain
   number, run
   `node tools/verify/probe-answer.mjs --page <the check's page> --runs 25 --file <cases.json>`
   (`--page` makes the probe grade by the book's rule, a variable under a
   radical any real; without it `|x|` for `x` beside a radical passes). Write the
   probe's keys as the rulings key them. One verdict a case over the runs is
   required (`math.md`, "The engine's `isEqual()` guesses on hyperbolic
   functions"). For each key in a variable include: a second ordinary writing; the stem retyped; a sign error; **an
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
   `ak-` page files); the sections with module ids and page files; the first
   reading of the pool by section; each section with no keyed review
   exercise and what stands there; the probed forms, one line a shape; how
   many parts are asked of each multipart exercise whose parts are one
   skill; what is not asked and why; suspected source defects for the
   authors to settle. An exercise that fits two sections is placed where a
   section would otherwise be empty, and the run facts say so. Standing
   rules are NOT repeated there.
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
**Two checks of a volume can run as one wave**: one pool reading, one probe
file, two run-facts files.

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
   `docs/history/math.md`; a lesson goes to a lint or test, or to one rule
   in `kc-prompts/author.md`. A corrected key takes its
   `data/openstax/reconciliation-decisions.json` entry, with the erratum's
   number.
5. Apply in-scope recommendations, then report (`run.md` §5 step 6);
   serve the build, open the page for Derek; commit the run's own files at
   green.

## 5. What the runs measured

What each run measured, and what it cost, is in `docs/history/math.md`.
