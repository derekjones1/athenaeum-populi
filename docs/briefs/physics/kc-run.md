# Running a Physics Knowledge Check — the parent's recipe

The orchestrator's checklist for "author the Knowledge Check for chapters
X–Y of Physics 1". Rules live in `docs/subjects/physics.md`, "Knowledge
Checks", which wins, and, for the parent alone, in
`docs/knowledge-check-playbook-chemistry.md` ("Placement" and "Verify"), read
with "physics" for "chemistry"; this file says who reads what and in what order,
and restates no rule. `docs/briefs/anatomy-physiology/kc-run.md` §0 binds
here for every WRITTEN item (recall items and selfchecks): read it once.
`docs/briefs/physics/run.md` binds too: its §0
(the parent's notes in `$SP/parent-only/`, no git from an agent, a
suspected fault told to no reader), "Before a ruling is sent" (a ruling
tried with `npm run ruling:try`, a closing copied word for word), "The blind
solve", and "Edits after the solve" (the ledger snapshot first; on a check
the merges before it are the `kc notes` file and the solve results of §4 step
2, with no rebuild).

## 0. What is different on this book

- **The data decide which examples are used, not a table.** On Chemistry
  the question was whether an example needs a constant. Here most examples
  fall on one of four others: a datum only the drawing gives, a value of
  $g$, a printed answer whose figures its data do not give, and an echo on
  another page. Each is a test of `physics.md`, "A usable example", and each
  is worked out per example before the wave (§1 step 4).
- **The key is the printed answer, or the example is not used.** `kc
  sources` refuses a key at other figures than the Solution prints, so no
  author re-keys one, and the page's footer carries neither figures clause.
- **`kc sources` reads the CNXML and then the section page.** A key the
  page's own Solution does not print — an example the page corrected, keyed
  at the source's print — is refused. The run facts still rule those out
  first.
- **Its two printed lists are the parent's to clear**, as on a chapter:
  every line it marks "NOT compared" and every line it marks "read it" (it
  prints one for a function even where the closing names it). Neither fails
  the run.
- **What `kc sources` holds on a check** (each with a test):
  a `symbolic` key against the expression the Solution ends on, a wrong
  letter, sign, or sibling expression refused; a worked example asked as a
  `multiplechoice`, each wrong option refused (which choices it reads: "What no
  gate holds on a check", below); and **a measured key worked
  from the arithmetic its Solution prints** (`= \sqrt{…} = 6.91`), with a
  "read it" line where the value rounds twice across a boundary, or stands at
  a tie, and `accept` lacks the other rounding. It works a step that is
  numbers alone and stands directly before the key's print, about half the
  measured keys of a check, and is silent on the rest: the checker still
  computes every key to one more figure. It still confirms a number the
  Solution prints beside the key under a closing that does not tell them
  apart (196 and 250 beside 147), with a "read it" line.
- **A "read it" line that says "the Solution works this key as …" is cleared
  by an `accept` member**, the other rounding under `last-digit:0`, or by
  another example. No such line is not a clearance: about half the measured
  keys cannot be worked by the gate, and the checker's own computation holds
  them.
- **What no gate holds on a check**, so the checker and the parent's read do:
  - an item whose key needs $g$ and that lacks the sentence;
  - the key of a multiple choice that re-asks a worked example, unless it is a
    choice of inequalities or among the lettered parts of the example. On any
    other, a yes or no among them, `kc sources` prints a "NOT compared" line and
    holds nothing;
  - an invented option, on any multiple choice;
  - a leak whose key is a number of one or two figures. `kc leaks` lists a
    two-figure key as a candidate only; it reads a fill-in's key as a number of
    three digits or more, a vector by its components, and a function whole.

  The typing line, a figure set on the page, and a key the section page's
  Solution does not print are lints or gate refusals.
- **The solve is blind only if the solver computes first.** The masked
  section pages print each worked example solved. `kc-prompts/solver.md` has
  the solver work every fill-in from its stem before it opens a page.
- **A defect found in a worked example is a defect of a section page.** The
  check does not key around it: the parent rules, the section page is
  corrected under `docs/re-review/README.md`, and the check uses another
  example.

## 1. Before the wave

`SP` is this session's scratchpad.

1. **Baseline.** `npm test > $SP/test-baseline.log 2>&1` on the tree as it
   stands; note HEAD and the last erratum number in
   `$SP/parent-only/PARENT-NOTES.md` (`run.md` §1 step 1 has the command).
   The block's footers have been read whole (`run.md` §5, "The next run");
   if not, that comes first.
2. **Scope.** The block's chapters from the table in `physics.md`,
   "Knowledge Checks"; count the authored sections per chapter from
   `content/`, the Chapter Review pages left out.
3. **Example inventory.** `npm run kc -- examples
   content/physical-sciences/physics-1 X-Y > $SP/kc/examples.txt`. It marks
   an image in the question and an example that leans on another; it marks
   neither a need for $g$ nor a page correction.
4. **The rulings on the examples.** ONE Author-kind agent, the run-facts
   drafter, reads `physics.md`, "Knowledge Checks", "Answer shapes", and
   "The figures of a measured key" with "The value of $g$"; `examples.txt`; the raw CNXML; and the block's pages.
   It writes `$SP/kc/example-rulings.md`: a proposal for every worked example
   of the block, and for each lettered part of one, "use" or "not used" with
   the test that decides it. Per example it gives:
   - **the data**, each with its figure count and where it stands: the
     question's words, the figure alone, a table, or nowhere;
   - **its own computation**, by a script it keeps, unrounded; the key the
     data give under rules (a) to (e); the print on the section page; and
     whether the two are the same, figures included;
   - **$g$**: whether the answer needs it, whether the question prints a
     value, and the answer worked with 9.80 beside the page's;
   - **every other constant or factor** the question does not print;
   - **what the page did to it**: each correction, each `*Source note:*`
     (`grep -n 'Source note' <chapter dirs>`), each erratum
     (`grep -n '<module id>' docs/openstax-errata.md`), judged for the part
     asked;
   - **the echoes**, each with its file and line: the example's data and its
     answer grepped across EVERY page of the block, the Chapter Review pages
     included — Practice, Check Your Understanding, the other examples;
   - **the row** of "Answer shapes" its answer takes, the closing copied from
     that row, and the part or quantity to ask;
   - **the chains**: an example whose answer another example's question
     prints.

   **The drafter tests each example's stem as a reader with no figure and no
   Solution would.** A test it cannot settle is a line headed `OPEN:`. The
   parent rules the whole list in one pass, with the rule open.
5. **Run facts**, `$SP/kc/run-facts.md`, written by the parent from those
   rulings: per section its module id, objectives, and usable examples, each
   with its row, its closing word for word, and the part to ask; the
   examples not used, each with its reason; the errata and Source notes that
   touch the block's modules, with any decision an item must follow; the
   items that carry the sentence on $g$; **the vector typing line** (each chapter with a vector item writes it
   above its own first one, so that its scratch page passes the lint; `kc
   assemble` keeps the page's first and drops the rest); the shape rows each author reads. **A
   closing the parent rules is linted before the wave** (`run.md` §1 step 9). A
   fault the parent suspects in a page goes in the notes, not here.
6. **Scratch layout**, one directory per chapter:
   `$SP/kc/chNN/content/physical-sciences/physics-1/knowledge-check-XX-YY.md`
   — the mirrored path gives `verify-section` the book's quota and
   duplicate-stem profile and `kc sources` the book's modules. Run both
   from the repository root.
7. **Head and foot**, once: `$SP/kc/head.md` (frontmatter with
   `source_chapters`, and the callout) and `$SP/kc/foot.md` (the footer), in
   the wording of `physics.md`, "Knowledge Checks", "The page", and the
   section page's form ("The footer" of `physics.md` and of
   `physics-inherited.md`). Three clauses are held by a lint, each
   on a page that has the thing: the closing added to each fill-in; the line on
   how to type a vector (`typingLineFooterHits`); and the
   sentence giving $g$, which is refused where no item carries it. Both files
   below carry the clause on the typing line where the block has a vector item:
   no lint refuses it on the scratch page of a chapter without one. So the
   footer is written twice, `foot.md` without the clause on $g$ and
   `foot-g.md` with it: a chapter's scratch page takes the one its block
   calls for, and the assembled page takes one of the two.
8. **The gate probe — mandatory** for any later block with a shape no earlier
   check carried. After the rulings, so that only shapes the block uses are
   probed; one Author-kind agent. On hand-built items on a scratch page, from
   the block's own usable examples:

   | Shape | Right key | Wrong keys |
   |---|---|---|
   | a measured number | the Solution's final value | a value the Solution prints on the way; a neighbour in the last place |
   | a vector | the Solution's, in angle brackets | the signs reversed; two components swapped; a vector the Solution prints on the way |
   | a function of time | the Solution's, exact coefficients | the sibling function (the position for the velocity); one coefficient wrong |
   | a symbolic expression | the Solution's | one letter's power or one sign wrong |
   | a choice | the option the Solution gives | each other option |
   | a part of a LETTERED example | that part's value | each sibling part's value |

   A shape no usable example has is left out, and the report says so. Each
   goes through `verify-section`, `kc sources`, `kc leaks`, `solve:emit`, and
   `verify-replay`, and each key through `node tools/verify/probe-answer.mjs
   --page <the scratch page>` as a learner types it. A gate that confirms a
   wrong key, refuses a right one, or cannot read the shape is taught it,
   with a test and a sabotage, before any author starts; what it is not
   worth teaching goes in the run facts as a thing the checker holds.

## 2. The wave

The prompt files live in `kc-prompts/` beside this file (its README names
the placeholders): copy them to `$SP/kc/prompt-*.md` and substitute with
`str.replace`. Every launch note says: no git, no sub-agent, and each
command under a wall-clock limit (`perl -e 'alarm 300; exec @ARGV' …`). The
steps below are in the order they are done.

- **Authors:** one Author-kind agent per chapter, launched together. Each
  writes its `## Chapter N: Title` block on its scratch page, plus
  `$SP/kc/chNN/ledger.md` (the source audit) and
  `$SP/kc/chNN/provenance.json` (`{"<item stem, verbatim>": "KC <block>
  <N.M> § …, m<module>"}`).
- **Checkers:** one Author-kind agent per chapter, launched as its author
  reports; report only, to `$SP/kc/check-chNN.md`. **The checker is handed a
  masked page**, as in a chapter run:

  ```sh
  npm run solve:emit -- <the chapter's scratch page> --out $SP/kc/chNN/check/packets --pages-out $SP/kc/chNN/check/pages
  ```

  and `$SP/kc/chNN/check/open-after-solving.md`, the one file that names the
  live scratch page, the author's audit, the sibling blocks, and the run
  facts, which print the keys. The prompt names none of them.
- **Parent read:** each chapter block as its checker reports, whole. Fix
  requests go back to the chapter's author by `SendMessage`; the parent
  applies one-line fixes itself and reads every changed stem, option, and
  closing against every key on the block. The parent counts the two-option
  choices and the key positions per chapter.
- **Sweep:** one Author-kind agent per two or three chapters, on the finished
  chapter blocks: every written item beside its section page, the Chapter
  Review page, and the block's other pages; every worked-example item for the
  chain leak, an echo, and a page correction.
- **Replacements** keep the item's kind of source (a worked-example item is
  replaced by another usable example of the section where there is one). The
  parent lists each replacement and each in-place rewrite in
  `$SP/kc/replacements.md` as it is made: section, kind, the stem's first words,
  why, and the example or subsection it claims.
- **Trial-assemble in the scratchpad** once the sweep's fixes and the
  replacements are on the chapters' scratch pages, and before the second
  checker, who reads the trial page: `kc assemble` to
  `$SP/kc/trial/content/physical-sciences/physics-1/knowledge-check-XX-YY.md`
  (it keeps the first typing line and drops the later ones); then
  `verify-section`, `kc
  sources`, `kc leaks`, and `node
  tools/verify/verify-replay.mjs $SP/kc/trial/content`. On the trial page the
  parent looks for what no gate
  holds (§0): each key of one or two figures against every other stem and option. **A fix
  is made on the chapter's scratch page**, not on the trial page alone: §3
  assembles from the scratch pages.
- **Second checker:** every replacement and rewrite goes to one fresh second
  checker before the solve.

All of this is before the blind solve.

## 3. Assemble and solve

1. `npm run kc -- assemble
   content/physical-sciences/physics-1/knowledge-check-XX-YY.md --head
   $SP/kc/head.md --foot $SP/kc/foot.md $SP/kc/ch*/content/…/knowledge-check-XX-YY.md`
   (`foot-g.md` where an item carries the sentence on $g$); of the vector
   typing lines the chapters' scratch pages brought, it keeps the first;
   then `npm run kc
   -- weights content/physical-sciences/physics-1 --write` (the appendices
   move with it; a Chapter Review page does not). **A footer written before the
   wave is read against the items after it**: each kind of item it names is on
   the page, and each kind on the page is named.
2. `npm run verify-section -- <the page>`, `npm run kc -- sources <the
   page>`, `npm run kc -- leaks <the page>` until clean; every leak
   candidate, and every "read it" and "NOT compared" line, is the parent's
   read.
3. Blind solve: `npm run solve:emit -- <the check page> --out $SP/kc/solve`,
   plus `npm run solve:emit -- <chapter dir> --out $SP/kc/discard
   --pages-out $SP/kc/solve/pages/<chapter dir>` for each chapter of the
   block — a folder per chapter, since every chapter has a
   `chapter-review.md` and one folder keeps only the last. ONE fresh
   Blind-solver agent with `kc-prompts/solver.md`. `npm run solve:compare --
   $SP/kc/solve/answers.json content --out $SP/kc/solve-results`; adjudicate
   every disagreement against the module, read every `≈` row, and read every
   `note` — above all one that says the section page's printed value differs
   from the solver's, one that counts other figures than the form, and one
   headed `STEM:`.

## 4. Close-out, in this order

1. **Errata** and claim findings as in `run.md` §5 step 1; a section page the
   run corrected has its records carried.
2. **Ledger**: `npm run kc -- notes <the page> $SP/kc/ch*/provenance.json
   --out $SP/kc/notes`; merge it and the solve results with `npm run
   ledger:merge`; `npm run ledger:provenance --
   content/physical-sciences/physics-1 --out $SP/kc/prov` and merge that;
   `node tools/verify/answer-ledger.mjs prune content`. An item
   edited after this step is carried from a snapshot taken after the merge
   (`run.md` §4, "Edits after the solve").
3. **The axe list**: the check's route in `REPRESENTATIVE_PAGES`,
   `tests/accessibility.spec.mjs`, with a comment on what is new on it. It
   does not join by itself, as a Chapter Review page does.
4. `npm run kc -- weights content/physical-sciences/physics-1` prints no
   difference; then `npm run baseline:update`, `npm test`, `npm run
   verify:replay`, `npm run build && npm run check:build` (report the page's
   size), and `PLAYWRIGHT_SKIP_BUILD=1 npm run test:browser`.
5. **Type the keys into the real fields.** Both tools take a check. With the
   build served (`npm run serve:public &`):

   ```sh
   npm run verify:typed -- knowledge-check-XX-YY --book physical-sciences/physics-1
   npm run verify:typed -- knowledge-check-XX-YY --book physical-sciences/physics-1 --variants
   node tools/build/type-keys.mjs physical-sciences/physics-1/knowledge-check-XX-YY
   ```

   The first types every kind of item, the third fill-ins only, on a server
   of its own. `--book` is needed: the default is Chemistry.
6. **The browser pass** of the playbook's Verify step 7, with this book's
   fields: the check after its block's last chapter in the sidebar, no hint
   controls, the typing line above the first vector item, a right and a wrong
   answer in a number, a vector, and a function field, and a long stem at 390
   px.
7. **Records**: the landed check and its narrative in
   `docs/history/physics.md` ("Knowledge Check N"); each lesson placed as
   `docs/briefs/consolidate.md` "At every close-out" says — a lint or test,
   one rule in `physics.md`, "Knowledge Checks", a measured lesson in §5
   below, or history only. A rule that binds both books goes in the
   playbook edition and in `physics.md`, "Knowledge Checks", which this kit's
   agents read in its place.
8. **Commit** the run's own files at a green close-out, the check and the
   weight changes together.
9. **The next session is the block's end**
   (`docs/briefs/consolidate.md`, "At a block's end"): the checks the
   block's runs proposed, written, and the drift reading of each document
   they changed. Name it under the history entry's "Next", before the next
   chapter.

## 5. What the runs measured

The figures, and what each run cost, are in `docs/history/physics.md`,
"Knowledge Check 1" and "Knowledge Check 2".

- (Knowledge Check 1.) The drafter ran every trial stem through `kc sources`
  itself, which is where both parser limits of the block first showed.
- **A stem bent to a gate is found late.** Rule the trial stems' wording, not
  only their verdicts.
- **A written item's fact is looked for outside a page's body too**: in an
  objective heading, a description, a hint of a SIBLING section, a Practice
  stem of another chapter. The sweeps find these; the chapter checkers do not.
- **A replacement of a replacement is a drop.**
- **A cross-chapter twin is found only by a sweep or by the parent's read.**
- **A self-check with one clause needs a one-sentence model answer** (lint
  `isOneSentence`):
  cut the answer, or keep a second clause that the stem asks for.

`docs/briefs/chemistry/kc-run.md` §5 binds, read once, for what holds on any
check that re-asks worked examples. Its lessons by their bold opening words:

- **Before the wave:** "Ruling the examples before the wave is what kept the
  block clean"; "The source repeats its worked examples in its exercises";
  "An echo is usually on another section's page"; "The gate probe (§1 step
  7) is not optional on a block of new shapes"; "Rule the examples, then tell
  the probe".
- **Reading a block:** "The keys were never the problem; the page was"; "Two
  distractors from one module clause leave the key as the odd one out"; "A
  coin flip becomes a three-way comparison"; "Two-option multiple choices
  pile up on a written-items chapter"; "A self-check's rubric is a neighbour
  too"; "A self-check's stem that lists what to say prints its rubric's
  outline"; "A neighbour on the check rules an option out"; "An accept member
  can restate the stem"; "A corrected example is judged by the part the item
  asks".
- **Fixing it:** "Replacements repeat the tells, here too"; "A replacement
  can leave the subject"; "An author bends a stem to pass a gate"; "The lint
  that reads a key in another item's stem fires only on the assembled page".
- **Running it:** "Every agent command runs under a wall-clock limit"; "A
  browser test of a check names each status outright".
