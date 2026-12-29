# Knowledge Check Playbook — Mathematics

A Knowledge Check is a cumulative, book-level self-test — not a section. It is
the one deliberate departure from section-page exercise patterns: **quizzes have
no hints.**

Read and follow `docs/authoring-playbook.md` and `docs/subjects/math.md`
first; all their rules apply here. This edition governs the OpenStax
mathematics books; the life-sciences books use
`docs/knowledge-check-playbook-life-sciences.md` and Chemistry 2e uses
`docs/knowledge-check-playbook-chemistry.md`.

A Calculus volume's check is run from `docs/briefs/calculus/kc-run.md`: its
review sets are one mixed list a chapter, not grouped by section, and
`kc-prompts/author.md` beside the recipe says how an exercise is placed and
what stands under a section the keyed pool does not reach.

## Placement

The placement and identity rules every edition shares — file name and
location, frontmatter, non-overlapping ranges, the numeric-prefix exemption,
`aliases` on rename, no hints, the waived 2–3 cap, real components only —
live in `docs/authoring-playbook.md` §3 "Knowledge Checks (every edition)".
For a math book, `XX-YY` is the chapter range the check covers (e.g.
`knowledge-check-01-06.md`, weight one past chapter 6): one check per half
of the book, or whatever split the chapter count makes even.

## Content rules

- **Cumulative, grouped by section** (the core's rule): one `## Chapter N`
  heading per chapter and one `### N.M` heading per authored section; do
  not silently omit a section.
- Every question comes from the chapter's Practice Test or Review Exercises,
  or, for a section they do not reach, from a keyed end-of-section exercise
  its page does not ask, named in the footer as the exception. It is graded
  against the book's official Answer Key. Use only an item whose answer is
  visibly present in the key. OpenStax often prints only odd-numbered answers,
  but parity can change by chapter—inspect the actual key pages rather than
  assuming. (In a Calculus check,
  `docs/briefs/calculus/kc-prompts/author.md`, rule 3, also says what stands
  where the page asks every one of them.)
- Same shortcodes as sections (`{{</* fillin */>}}`,
  `{{</* multiplechoice */>}}`, `{{</* graphplot */>}}`), just without hints —
  the no-hint lint reads the whole file, so it covers `graphplot`'s `hint=`
  too, and the regular-section graphplot-requires-hint rule does not apply
  here. `answer` LaTeX is single-backslash; the grader must self-grade each
  answer `correct` (run `npm run verify-section`). `answerMode` and
  `answerForm` follow `docs/subjects/math.md`.
- **Graphing coverage follows the source.** Where a section's Review
  Exercises / Practice Test pool leans on "graph the function" / "sketch"
  asks and the object family has a graphplot answer form (line, points,
  quadratic, asymptotes, system — `docs/subjects/math.md` "GraphPlot: answer
  shapes and graph recognition" is the grammar), represent that section with at least one `graphplot`
  item, keyed from a source item whose printed Answer Key shows the answer
  graph. Inspect that key graph visually and re-derive the object from the
  printed function — "visibly present in the key" means the graph. All graphplot validation applies unchanged
  (lattice reachability, `plotPoints` slack, the three-point rule). Where
  the family has no answer form (exponential, logarithmic, and trigonometric
  curves stay static figures), use property fill-ins and recognition MCs —
  do not force a conversion. A multipart source item
  ("standard form, vertex, intercepts, and graph") may contribute its graph
  part as the graphplot; record the split in the ledger like any other
  part-selection. (Not in a Calculus check:
  `docs/briefs/calculus/kc-prompts/author.md`, rule 5.)
- **Distribution.** Every section in the range is represented; beyond that
  the count per section follows the source pool — usually two or three
  items, chosen for coverage of the section's skills, never a fixed quota.
  A section whose Review Exercises are all one skill gets one or two items;
  one whose pool spans several gets more. No count is linted. (A Calculus
  check uses its whole keyed pool:
  `docs/briefs/calculus/kc-prompts/author.md`, rule 1.)
- Remove print-only labels such as `Try It 7.31` and standalone `(a)` markers
  from learner-facing component fields. Preserve every source item number in
  the source ledger. Required figures are recreated semantically (spec-first)
  and checked against the PDF.

## Source and answer audit

Build a ledger before authoring. For every selected item record:

- source module ID plus exercise, problem, and solution element IDs;
- chapter and section, plus the printed Practice Test or Review Exercise
  number;
- visually inspected question page and Answer Key page;
- exact CNXML and printed prompts, plus the official answer (for a
  `graphplot`, the Answer Key's printed graph is the official answer — record
  the key page and what the graph shows: intercepts, vertex, asymptotes);
- independently computed answer;
- chosen component and any unavoidable response-mode adaptation.

For a mapped OpenStax book, inspect the pinned CNXML module as the semantic
source, then render the question and Answer Key pages from the PDF and inspect
them visually (the PDF is the visual evidence for notation, graphs, part
boundaries, and answer context). Solve the item independently. If
the CNXML, printed prompt, official key, and calculation disagree, stop and
document the discrepancy; do not silently change one to fit another.

## Verify

1. Reconcile the chapter/section headings against the authored book and the
   ledger. Every section in the range must be represented.
2. Re-read each selected question and answer on the rendered PDF pages, then
   independently solve it. Self-grading proves parseability, not correctness.
3. Record each independently derived verdict in the **answer ledger** (not the
   source ledger above — see AGENTS.md §The answer ledger): every new question
   needs a record, and `npm test` fails at `verify:ledger` until it exists.
   The mechanics are step 3 of the authoring playbook's §4.
4. Run
   `npm run verify-section -- content/.../knowledge-check-XX-YY.md`; it
   additionally fails on any `hint=`.
5. Run `npm test`; it validates the complete `content/` tree, every Knowledge
   Check range and heading, real-grader parseability, and all authoring lints.
   For a new cumulative page, also run `npm run build && npm run check:build`.
6. In the browser, confirm sidebar placement, chapter/section grouping, no hint
   controls, no print-source labels, correctly rendered math, and working right
   and wrong submissions from every chapter.
7. Include the full source ledger, discrepancies, visual pages checked, and
   uncommitted files in the handoff.
