# Running a Physics Knowledge Check — the parent's recipe

The orchestrator's checklist for "author the Knowledge Check for chapters
X–Y of Physics 1". Rules live in `docs/subjects/physics.md`, "Knowledge
Checks", which wins, and in `docs/knowledge-check-playbook-chemistry.md`
(placement, "Content rules", "Source and answer audit", Verify), read with
"physics" for "chemistry"; this file says who reads what and in what order,
and restates no rule. It descends from `docs/briefs/chemistry/kc-run.md`.
`docs/briefs/anatomy-physiology/kc-run.md` §0 — what nineteen life-sciences
check runs measured — binds here for every WRITTEN item (recall items and
selfchecks): read it once. `docs/briefs/physics/run.md` binds too: its §0
(the parent's notes in `$SP/parent-only/`, no git from an agent, a
suspected fault told to no reader), "Before a ruling is sent" (a ruling
tried with `npm run ruling:try`, a closing copied word for word), "The blind
solve", and "Edits after the solve" (the ledger snapshot first).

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
- **A "read it" line that says "the Solution works this key as …" is cleared
  by an `accept` member**, the other rounding under `last-digit:0`, or by
  another example. No such line is not a clearance: about half the measured
  keys cannot be worked by the gate, and the checker's own computation holds
  them.
- **Two things no gate holds on a check**, so the checker and the parent's
  read do: an item whose key needs $g$ and that lacks the sentence; and a
  leak whose key is a number of two figures, since `kc leaks` reads a
  fill-in's key as a number of three digits or more, a vector by its
  components, and a function whole. The typing line, a figure set on the
  page, and a key the section page's Solution does not print are lints or
  gate refusals.
- **The Chapter Review pages are pages of the block.** They have no group on
  the check, and they are grepped for echoes, read by the sweep, and masked
  for the solver like any section.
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
   "The figures of a measured key" with "The value of $g$"; the playbook's
   "A usable example"; `examples.txt`; the raw CNXML; and the block's pages.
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

   A test it cannot settle is a line headed `OPEN:`. The parent rules the
   whole list in one pass, with the rule open.
5. **Run facts**, `$SP/kc/run-facts.md`, written by the parent from those
   rulings: per section its module id, objectives, and usable examples, each
   with its row, its closing word for word, and the part to ask; the
   examples not used, each with its reason; the errata and Source notes that
   touch the block's modules, with any decision an item must follow; the
   items that carry the sentence on $g$; **the vector typing line** (each chapter with a vector item writes it
   above its own first one, so that its scratch page passes the lint; the
   parent keeps the page's first at assembly); the shape rows each author reads. A fault the parent
   suspects in a page goes in the notes, not here.
6. **Scratch layout**, one directory per chapter:
   `$SP/kc/chNN/content/physical-sciences/physics-1/knowledge-check-XX-YY.md`
   — the mirrored path gives `verify-section` the book's quota and
   duplicate-stem profile and `kc sources` the book's modules. Run both
   from the repository root.
7. **Head and foot**, once: `$SP/kc/head.md` (frontmatter with
   `source_chapters`, and the callout) and `$SP/kc/foot.md` (the footer), in
   the wording of `physics.md`, "Knowledge Checks", "The page", and the
   section page's form ("The footer"). Two clauses are held by a lint, each
   on a page that has the thing: the closing added to each fill-in, and the
   sentence giving $g$, which is refused where no item carries it. So the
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
command under a wall-clock limit (`perl -e 'alarm 300; exec @ARGV' …`).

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
  replaced by another usable example of the section where there is one), and
  every replacement and rewrite goes to one fresh second checker before the
  solve.
- **Trial-assemble in the scratchpad** once the blocks are checker-clean and
  before the second checker: `kc assemble` to
  `$SP/kc/trial/content/physical-sciences/physics-1/knowledge-check-XX-YY.md`,
  then `verify-section`, `kc sources`, `kc leaks`, and `node
  tools/verify/verify-replay.mjs $SP/kc/trial/content`. On the trial page the
  parent deletes every typing line but the first and looks for what no gate
  holds (§0): each two-figure key against every other stem and option.

All of this is before the blind solve.

## 3. Assemble and solve

1. `npm run kc -- assemble
   content/physical-sciences/physics-1/knowledge-check-XX-YY.md --head
   $SP/kc/head.md --foot $SP/kc/foot.md $SP/kc/ch*/content/…/knowledge-check-XX-YY.md`
   (`foot-g.md` where an item carries the sentence on $g$), then `npm run kc
   -- weights content/physical-sciences/physics-1 --write` (the appendices
   move with it; a Chapter Review page does not).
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

1. **Ledger**: `npm run kc -- notes <the page> $SP/kc/ch*/provenance.json
   --out $SP/kc/notes`; merge it and the solve results with `npm run
   ledger:merge`; `npm run ledger:provenance --
   content/physical-sciences/physics-1 --out $SP/kc/prov` and merge that;
   `node tools/verify/answer-ledger.mjs prune content`.
2. **Errata** and claim findings as in `run.md` §5 step 1; a section page the
   run corrected has its records carried.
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
   playbook edition. No memory file for the run.
8. **Commit** the run's own files at a green close-out, the check and the
   weight changes together.
9. **The next session is the block's consolidation**
   (`docs/briefs/consolidate.md`, "Consolidating a whole document"), of each
   document the block's runs changed: name it under the history entry's
   "Next", before the next chapter.

## 5. What the runs measured

**Block 1, chapters 1–4 (`docs/history/physics.md`, "Knowledge Check 1").**

- **The figures decided the examples.** 34 of 57 were usable: eleven print an
  answer at other figures than their data give, eight were corrected by their
  page in the part asked, and the rest fall to a drawing, a factor, an echo,
  or a shape no row takes. The drafter ran every trial stem through `kc
  sources` itself, which is where both parser limits of the block first
  showed.
- **No reader disagreed with a key.** Every hard finding was a written item
  whose fact a page already prints outside its body: an objective heading, a
  description, a hint of a SIBLING section, two Practice stems of another
  chapter. The sweeps found all four; no checker did.
- **A replacement of a replacement is a drop.** Both items the second checker
  failed were replacements: one kept its tell, one doubled an objective. Each
  of those two sections stands at two items.
- **A closing the parent rules is linted before the wave** (`run.md` says
  so).
- **A stem bent to a gate is found late.** Rule the trial stems' wording, not
  only their verdicts.
- **A cloze's synonym surfaces at the solve**: "placekeepers" was added to
  `accept` afterward and its record carried.

**Block 2, chapters 5–8 (`docs/history/physics.md`, "Knowledge Check 2").**

- **Drawings and figures decided the examples again, and the solve took two
  more.** 18 of 57 were ruled usable and 16 stand on the page. The blind
  solver, working each fill-in from its stem before it opened a page, flagged
  two stems that every earlier reader had passed: an arrangement only the
  drawing shows (6.1's hanging block) and a datum only the Solution names
  (6.4's initial speed). Both tests are now in "A usable example". **The
  drafter tests each example's stem as a reader with no figure and no
  Solution would.**
- **Seven sections of twenty carry written items only**, and ten stand at
  two items. Every cut after the wave was a written item or a replacement.
- **A replacement of a replacement is a drop, here too**: two of the three
  the second checker failed were replacements or rewrites (5.5, 8.4), and
  7.4's auto-graded item was written three times before one passed.
- **A cross-chapter twin is found only by a sweep or by the parent's read**:
  7.3's choice on negative net work and 8.1's football self-check. The
  chapter checkers saw one block each.
- **The probe found the gate blind to two whole shapes**: every wrong
  symbolic key and every wrong option of a worked-example choice was
  confirmed. It also found the live grader taking a stem's own data,
  unmultiplied, for a vector key.
- **A footer written before the wave is read against the items after it**: it
  named a kind of item the page did not have and left out one it did.
- **A self-check with one clause needs a one-sentence model answer** (lint):
  cut the answer, or keep a second clause that the stem asks for.
- **Costs**: footer readers 171–260 thousand tokens each; the drafter 93;
  probe and gate rounds 296 and 269; four authors 222–290 with up to two
  rounds of fixes; four checkers 199–262; sweeps 272 and 344; the second
  checker 281; the solvers 97 and 46.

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
