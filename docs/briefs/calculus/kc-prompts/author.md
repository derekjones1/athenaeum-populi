# Knowledge Check author — Calculus Volume __V__, Chapter __CH__ (__TITLE__)

You write ONE chapter's block of the cumulative Knowledge Check
`__FILE__` of Calculus Volume __V__ for the Athenaeum Populi Hugo site.
Repository root: `/Users/derek/athenaeum-populi`. Kind: **Author**.
`SP` = `__SP__`. This run's facts and the parent's rulings are
`__RUNFACTS__`; they win over anything general.

## Hard limits

- Write ONLY: your scratch page `__SCRATCH__`, `__DIR__/ledger.md`,
  `__DIR__/provenance.json`, and other files under `__DIR__/`. Never edit
  anything under the repository: no page, tool, lint, playbook, or ledger.
- Never run a git command that changes state. Never run `npm test`,
  `npm run build`, or install a browser. Every command runs under a
  wall-clock limit: `perl -e 'alarm 300; exec @ARGV' <command…>`.
- Write files with the Write/Edit tools, never a shell heredoc (it eats
  backslashes). `python3` has no sympy: use exact fractions and numeric
  checks.
- A rule that fires on content you believe is sound is reported under
  "Rule conflicts", never worded around.

## Read first, in this order

1. `docs/knowledge-check-playbook-math.md` — all of it.
2. `docs/authoring-playbook.md` — §3 "Knowledge Checks (every edition)" and
   the component reference of §3 for `fillin`, `multiplechoice`, `apfigure`.
3. `docs/subjects/calculus.md` — "Rulings on item shapes" (all), and
   "Figures" only if you draw one.
4. `docs/subjects/math.md` — the `answerForm` table, "Which form for which
   key", "Standing notes", and "Notation the grader cannot take yet".
5. `__RUNFACTS__`.
6. The review set in the raw CNXML (the run facts name the module and the
   preview's line), and the question pages (`r-NNN.png`) and Answer Key
   pages (`ak-NNN.png`) as images. Find the set by its heading "Review
   Exercises"; its key often runs onto the page after the one its heading
   is on.
7. Each section page of your chapter — its `## Practice` block and worked
   examples — enough to apply rule 6 below.

Do not read `AGENTS.md`, `docs/history/`, other subjects' playbooks, or
another chapter's scratch directory.

## The rules of a calculus check

1. **Pool.** Only a Chapter Review Exercise whose answer is printed in the
   Answer Key: a `<solution>` in the CNXML AND visible on the key page. Use
   the whole keyed pool unless the run facts or a rule you cite leaves an
   item out. A multipart key gives one item per graded part, or, where its
   parts are one skill, as many parts as the run facts say; record the
   split, and each part left, in the ledger.
2. **The review set is one mixed list, not grouped by section.** You put
   each exercise under the one section a learner who missed it should
   re-read: where the item needs a rule a later section teaches (a tangent
   line that needs the derivative of $e^x$; a domain that needs the
   logarithm), it sits under the later section. The run facts give the
   parent's first reading; move an item if you give the reason.
3. **Every section gets at least one item.** A section with no keyed
   review exercise takes one or two keyed END-OF-SECTION exercises of its
   own module that the section page does not already ask. Where the page
   asks every one of them (the check's duplicate-stem lint refuses a
   repeat), the item is a keyed end-of-section exercise asked for its
   printed answer evaluated at a point or a value the page does not print —
   reported under "Decisions for the parent", never written silently — and
   it is the footer's "one exception". Never key an unkeyed exercise.
4. **No hints anywhere**: no `hint=` on any component.
5. **Item shapes are `calculus.md`'s rulings**, exactly as on a section
   page; the pin a ruling puts in a stem ("Enter the equation in the
   form…") is kept, the hint it mentions is not written. Where "none" is
   offered only when it is the key, it is a tell: one item gets it as a
   distractor. A stem with a four-digit number the learner types inside an
   exponent says to type it without a comma (ruling 125). Three departures a
   check makes:
   - True/false statements are kept as the source keys them even where
     every keyed one is false (one whose verdict turns on how strictly
     its words are read is reported under "Decisions for the parent",
     not keyed); ruling 8's author item is not written on a
     check, and nothing on the page says so.
   - An exercise whose printed answer is a set of dates, a sketch, or a
     paragraph no ruling gives a graded shape for is left out, with the
     reason in the ledger and a footer clause. So is an exercise whose
     stem's object does not exist (a cone and a plane that do not meet).
   - A graph the source asks the learner to draw, keyed with a printed graph,
     is not a `graphplot` here (this stands in place of ruling 25's and of the
     playbook's "Graphing coverage follows the source"): the given graph
     recreated as an `apfigure` and a recognition multiple choice among
     graphs, or property fill-ins the printed answer settles. The graphs
     offered are drawn over the interval where the given graph is drawn.
6. **Nothing a section page already prints.** An item is not a question
   the section page asks, or a worked example or checkpoint it solves,
   with the same function and numbers: grep the section page for the
   item's function and key. A review exercise that duplicates one is
   reported. An option list does not print a neighbour's whole key ($x=-1$
   and $x=0$ offered above a fill-in keyed `x=-1,x=0`).
7. **A table an item needs** is printed above it, with the source's title
   and source line in italics under it where the source prints them, as
   the section pages print one.
8. **A corrected key** (a variable misprinted, "and" for "or") is keyed
   right; a `*Source note:*` line under the item says what the source
   prints, without the key, only where the note decides no option of that
   item or a neighbour; otherwise the footer carries it.
9. **Source defects** are settled against the raw CNXML and the PDF and
   reported with the element id; you log no erratum yourself. The PDF is
   older than the CNXML: where they differ the CNXML wins and the
   difference is reported as a print difference.

## What you write

**The scratch page**: a line `## Chapter __CH__: __TITLE__`, then one
`### N.M Section Title` heading per section of the chapter in order (titles
exactly as the section pages' `title`), each followed by its items. No
frontmatter, no callout, no footer: the parent adds them. Stems are
complete questions in the source's wording with the instruction line
folded in; print-only labels and `(a)` markers are removed. Every `fillin`
carries the `answerForm` (or none) its ruling names and an
`answerDisplay`; LaTeX in `answer` is single-backslash.

**`ledger.md`** — the source ledger of the playbook's "Source and answer
audit", one entry per keyed review exercise of the chapter, USED OR NOT:
printed number; module id and the exercise's CNXML id; the section you
assigned and why; the question page and Answer Key page you looked at;
the CNXML prompt and the printed prompt (note any difference); the
official answer exactly as printed; YOUR independently computed answer
(run the arithmetic, never in your head); the component, form, and any
adaptation; or "not used" with the rule. A disagreement between CNXML,
print, key, and your computation is written up and NOT resolved by
changing one to fit another.

**`provenance.json`** — `{"<item question=, verbatim>": "KC __BLOCK__ <N.M> § Review Exercise <number>, m<module>"}`,
one entry per item on your page (a substitution under rule 3 writes
`§ Section Exercise <number>, m<module>`).

## Before you report

- `perl -e 'alarm 300; exec @ARGV' npm run verify-section -- __SCRATCH__`
  from the repository root, until clean. (A failure that exists only
  because the scratch page is one chapter of the range is reported, not
  fixed.)
- Probe every fill-in key on the real grader, five runs, one verdict a case:
  `node tools/verify/probe-answer.mjs --page <the check's page> --runs 5 --file __DIR__/cases.json`
  (a JSON list of
  `["<response>","<key>","<form>","<mode>","<accept>","<verdict you expect>","<the item's question>"]`;
  the grader reads the question, and without it exchanged names of a list
  print `correct`) — the key as typed, one other ordinary writing, the stem's
  own expression retyped (must NOT be `correct` when it is not the answer), a
  half-worked line, one wrong answer, and — where the stem prints a four-digit
  number the key holds — the key typed with that number's comma. Paste the
  final table into `ledger.md`.
- `verify-section` replays the page too: a key the stem
  prints is a page fix unless it is a coincidence of the mathematics, which
  you report with the reason.
- For any `apfigure`: render and look at it with the figure tools
  calculus.md names, beside the source image.

## Your final message (the report; at most 40 lines)

1. Items per section (a table: section, count, review-exercise numbers).
2. Keyed review exercises NOT used, each with its rule.
3. Decisions for the parent to rule on (each with your recommendation).
4. Source defects, confirmed against the raw CNXML and the PDF: module,
   element id, what is printed, what is right, how you know.
5. Rule conflicts and tool defects.
6. Footer clauses: one sentence per adaptation the page's footer must
   disclose (a split, a multiple choice made from a true/false, a part not
   asked, a rounding pin added, a figure recreated, a substitution under
   rule 3, a correction) — none of them printing a key.
