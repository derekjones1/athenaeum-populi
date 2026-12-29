# Running a Chemistry Knowledge Check — the parent's recipe

The orchestrator's checklist for "author the Knowledge Check for chapters
X–Y of Chemistry". Rules live in `docs/knowledge-check-playbook-chemistry.md`
(placement, "Content rules", "Source and answer audit", Verify) and in
`docs/subjects/chemistry.md`; this file says who reads what and in what
order, and restates no rule. It descends from
`docs/briefs/anatomy-physiology/kc-run.md`, whose §0 — what nineteen
life-sciences check runs measured — binds here for every WRITTEN item
(recall items and selfchecks): read it once. `docs/briefs/chemistry/run.md`
binds too: its §0 (the parent's notes in `$SP/parent-only/`), "Before a
ruling is sent" (a ruling tried with `npm run ruling:try`), "Edits after
the solve" (the ledger snapshot first), and no git from an agent.

## 0. What is different on this book

- **Two kinds of item, two kinds of reading.** A worked-example item is
  read against its example — the question, the Solution's printed value,
  the arithmetic run again — and a written item against the module's
  sentence and the section pages, as on a life-sciences check. A checker
  does both; the sweep reads the written items page-side and the
  worked-example items for the chain leak.
- **The parent rules on the examples before the wave.** `npm run kc --
  examples` lists every worked example of the block. The run facts say, per
  section, which examples are NOT usable and why (playbook, "A usable
  example"), so three authors do not each rediscover that 3.1's first two
  Solutions end in an image or that 3.3's examples chain.
- **A gate holds the item source.** `npm run kc -- sources <page>` refuses a
  fill-in, a formula, or an equation that is not a worked example's
  question keyed with what its Solution prints. Where the answer depends
  on an atomic mass, that Solution is the SECTION PAGE's, recomputed from
  this book's periodic table: a key a unit or two from the source's print
  (`data-differs`) is confirmed only when the section page's body prints
  it. Authors run it on their scratch page; the parent on the trial
  assembly and the landed page.
- **The solve is blind only if the solver computes first.** The masked
  section pages print each worked example solved. `kc-prompts/solver.md`
  has the solver work every fill-in from the stem and Appendix A before it
  opens a page.
- **A defect found in a worked example is a defect of a section page.**
  The check does not key around it: the parent rules, the section page is
  corrected under `docs/re-review/README.md`, and the check uses another
  example.

## 1. Before the wave

`SP` is this session's scratchpad.

1. **Baseline.** `npm test > $SP/test-baseline.log 2>&1` on the tree as it
   stands; note HEAD and the last erratum number in
   `$SP/parent-only/PARENT-NOTES.md`.
2. **Scope.** The block's chapters from the playbook's table; count the
   authored sections per chapter from `content/` (items = two to three per
   section).
3. **Example inventory.** `npm run kc -- examples
   content/physical-sciences/chemistry X-Y > $SP/kc/examples.txt`.
4. **Run facts**, `$SP/kc/run-facts.md`, written by the parent: per section
   its module id, objectives, and worked examples; the examples ruled
   unusable, each with its reason; the block's rows of
   `data/verification/source-print-differences.json` (each a section key
   that stands a unit or two from the source's print), and each usable
   example whose section page recomputed its numbers from the table, since
   a check item re-asking it keys what the section page prints; the errata that touch the
   block's modules (`grep -n 'm<id>' docs/openstax-errata.md`), with any
   decision a check item must follow; every Source note on the block's
   section pages (`grep -n '\*Source note' <chapter dirs>`), since an
   example a page corrected is not used (a note that the examples were
   recomputed from the table is not a correction); **every usable example's
   substance, data, equation, and formulas grepped across the book's
   section pages, not only in its own section's `## Practice` block**, since
   the source's own exercises sometimes ask a worked example again (block
   1: 2.3's iodine anion, 2.4's glucose) and such an example is not used;
   and every example that needs a conversion factor or constant its stem
   does not print.
5. **Scratch layout**, one directory per chapter:
   `$SP/kc/chNN/content/physical-sciences/chemistry/knowledge-check-XX-YY.md`
   — the mirrored path gives `verify-section` the book's quota and
   duplicate-stem profile and `kc sources` the book's modules. Run both
   from the repository root.
6. **Head and foot**, once: `$SP/kc/head.md` (frontmatter with
   `source_chapters`, and the callout) and `$SP/kc/foot.md` (the footer),
   in the playbook's wording ("Content rules", first bullet; "The page").
7. **Gate probe, when the block carries a shape no earlier check did** (a
   first equation, a first nuclide, a first figure-bound item): one hand-built
   item of the shape on a scratch page through `verify-section`, `kc sources`,
   `kc leaks`, `solve:emit`, and `verify-replay`, before any author starts. It
   is launched after the rulings on the examples, on the shapes they leave in
   use, and it probes a wrong key for every shape beside the right one — for
   an equation, the Solution's own earlier lines — and one LETTERED example
   (§5, blocks 3 and 6). A gate that cannot read the shape is taught it, with
   a test.

## 2. The wave

The prompt files live in `kc-prompts/` beside this file (its README names
the placeholders): copy them to `$SP/kc/prompt-*.md` and substitute with
`str.replace`. Every launch note says that each command runs under a
wall-clock limit, and how (§5, "Every agent command runs under a wall-clock
limit").

- **Authors:** one Author-kind agent per chapter, launched together (a chapter of twelve sections is split between two, each with its own scratch directory and both under the one `## Chapter` heading; the parent joins the halves before the trial assembly). Each
  writes its `## Chapter N: Title` block on its scratch page, plus
  `$SP/kc/chNN/ledger.md` (the source audit) and
  `$SP/kc/chNN/provenance.json` (`{"<item stem, verbatim>": "KC <block>
  <N.M> § …, m<module>"}`).
- **Checkers:** one Author-kind agent per chapter, launched as its author
  reports; report only, to `$SP/kc/check-chNN.md`. Never name the author's
  report in the prompt.
- **Parent read:** each chapter block as its checker reports. Fix requests
  go back to the chapter's author by `SendMessage`; the parent applies
  one-line fixes itself and reads every changed stem and option against
  every key on the block.
- **Sweep:** one Author-kind agent per two or three chapters, on the
  finished chapter blocks: every written item beside its section page and
  the block's other pages, every worked-example item for the chain leak
  and for a page correction.
- **Replacements** keep the item's kind of source (a worked-example item is
  replaced by another example of the section where one is usable), and
  every replacement and rewrite goes to one fresh second checker before
  the solve.
- **Trial-assemble in the scratchpad** once the blocks are checker-clean
  and before the second checker: `kc assemble` to a mirrored scratch path,
  then `verify-section`, `kc sources`, `kc leaks`, and
  `node tools/verify/verify-replay.mjs <the scratch content dir>`.

All of this is before the blind solve.

## 3. Assemble and solve

1. `npm run kc -- assemble
   content/physical-sciences/chemistry/knowledge-check-XX-YY.md --head
   $SP/kc/head.md --foot $SP/kc/foot.md $SP/kc/ch*/content/…/knowledge-check-XX-YY.md`,
   then `npm run kc -- weights content/physical-sciences/chemistry --write`
   (the appendices move with it).
2. `npm run verify-section -- <the page>`, `npm run kc -- sources <the
   page>`, `npm run kc -- leaks <the page>` until clean; every leak
   candidate is the parent's read.
3. Blind solve: `npm run solve:emit -- <the check page> --out $SP/kc/solve`,
   plus `npm run solve:emit -- <chapter dir> --out $SP/kc/discard
   --pages-out $SP/kc/solve/pages` for each chapter of the block. ONE
   fresh Blind-solver agent with `kc-prompts/solver.md`.
   `npm run solve:compare -- $SP/kc/solve/answers.json content --out
   $SP/kc/solve-results`; adjudicate every disagreement against the
   module, read every `≈` row against the table, and read every `note` —
   above all a note that says the section page's printed value differs
   from the solver's.

## 4. Close-out, in this order

1. **Errata** and claim findings as in `run.md` §4.
2. **Ledger**: `npm run kc -- notes <the page> $SP/kc/ch*/provenance.json
   --out $SP/kc/notes`; merge it and the solve results; `npm run
   ledger:provenance -- content/physical-sciences/chemistry --out
   $SP/kc/prov` and merge that; `node tools/verify/answer-ledger.mjs prune
   content`. An item edited after this step is carried from a snapshot taken
   after the merge (`run.md`, "Edits after the solve").
3. `npm run baseline:update`, `npm test`, `npm run verify:replay`,
   `npm run build && npm run check:build` (report the page's size), the
   check's route in `tests/accessibility.spec.mjs`, then the browser suite
   and the browser pass of the playbook's Verify step 7.
4. **Records**: the landed check and its narrative in `docs/history/chemistry.md`
   ("Knowledge Check N"); each lesson placed as `docs/briefs/consolidate.md`
   "At every close-out" says — a lint or test, one rule in the playbook
   edition, a measured lesson in §5 below, or history only. No memory file
   for the run.
5. **Commit** the run's own files at a green close-out, the check and the
   weight changes together.
6. **The next session is the block's end**
   (`docs/briefs/consolidate.md`, "At a block's end"), for each document
   the block's runs changed: name it under the history entry's "Next",
   before the next chapter.

## 5. What the runs measured

**Block 1, chapters 1–3 (`docs/history/chemistry.md`, "Knowledge Check 1").**

- **The keys were never the problem; the page was.** No reader disagreed
  with a key or a Solution. Every hard finding was a section page already
  printing a written item's fact: an objective heading (2.4, 3.1), a
  Practice self-check STEM (1.3, 2.2), a page rubric (2.1), a hint (2.7).
  Authors grepped Practice stems and options and missed the rest, as the
  life-sciences runs found; on this book the pages are denser still, since
  every objective is filled to the floor with recalls.
- **The source repeats its worked examples in its exercises.** 2.3's iodine
  anion and 2.4's glucose are each asked again by a keyed exercise, same
  substance and same answer. The run facts missed both; the parent's read
  and the chapter 2 checker found them. Before the wave, the parent greps
  each usable example's substance and data across the book's section pages
  and rules the echoes out in the run facts.
- **Replacements repeat the tells, here too**: 5 of 14 failed the second
  checker — two distractors from one module clause (twice), a rubric clause
  a sibling page's hint prints, option prefixes that answer the stem
  (protium, deuterium, tritium for hydrogen-2). Three were dropped, and a
  drop was the right fix: **a thin module's section stands at two items
  rather than take a third that leaks.**
- **Two distractors from one module clause leave the key as the odd one
  out** (Democritus and Leucippus; potassium and sodium; density and
  color). Each option comes from a different clause.
- **An item that needs a table the check page lacks is not asked**: 1.6's
  fuel-economy example needs the section's conversion factors. Found by
  the chapter 1 checker; now a test of "A usable example".
- **A corrected example is judged by the part the item asks.** The sweep
  read "the page corrected its working" at the level of the whole example
  and flagged 1.6's body-temperature item, whose kelvin line the page
  rewrote and whose Fahrenheit part is untouched. The playbook now says
  which.
- **A gate limit**: `kc sources` refuses a count the Solution writes as "the
  number of electrons is 54" when an earlier sentence prints "53 electrons"
  (the judge reads a number before its name). It refuses the ion's right
  count, 54, and confirms the neutral atom's, 53, so a count item on an ion is
  the checker's to hold; the author keyed another count. Teach the judge the
  reversed order when a block needs it.
- **Costs**: three authors about 240–300 thousand tokens each over three
  rounds of fixes, three checkers 140–170, the sweep 195 (22 minutes — the
  slowest single agent), the second checker 150.

**Block 5, chapters 12–15 (`docs/history/chemistry.md`, "Knowledge Check 5").**

- **No data table on a check.** 12.3's initial-rates examples read a table
  of nine and fifteen values and are not used; 13.4's change-in-x row is
  asked in words with no table, which the gates accept.
- **Three gate limits left standing**: 15.1's "effect on" choice is not
  judged (the Solution names its ions in words); an intermediate under a
  closing that names no symbol ("Enter [PCl₃] in mol/L.") is confirmed;
  and an example that leans on an earlier one ("the reaction described in
  …", 12.4's half-life) cannot be held when its data are restated — that
  example was not used. Teach it when a block needs such an example.
- **A coin flip becomes a three-way comparison.** Three two-option choices
  (13.1, 14.6, 14.7) passed their checkers; the parent's count per chapter
  found them, and each took a third option the module's sentence makes
  wrong. `kc-prompts/author.md` now says so.
- **The lint that reads a key in another item's stem fires only on the
  assembled page**: 14.6's "the negative of the ________" printed 12.3's
  key `negative`, and each chapter's scratch page was clean. The trial
  assembly is where it shows; the item was dropped.
- **A replacement can leave the subject**: 12.7's nickel text-in was
  replaced, for the section spread, by one keyed `Montreal Protocol`. The
  second checker failed it — a treaty is not catalysis — and 12.7 stands
  at two.
- **Costs**: run-facts drafter 82 thousand tokens (13 minutes), probe and
  gate fixes 277 (15 minutes), four authors 270–345 each with one round of
  fixes, four checkers 165–210, two sweeps 210–240, the second checker
  203, the solver 93.

**Block 3, chapters 6–8 (`docs/history/chemistry.md`, "Knowledge Check 3").**

- **The gate probe (§1 step 7) is not optional on a block of new shapes.**
  On hand-built items `kc sources` CONFIRMED wrong keys for three of the
  block's shapes and refused a right one. Probe a wrong key for every
  shape, not only the right one — and probe one LETTERED example, whose
  parts have no lead-in of their own: both parser limits of this run were
  there, and the probe's unlettered items could not show them.
- **A chapter of drawings is a chapter of written items.** 13 of 38
  examples were usable; seven sections of fifteen carry none. The run
  facts' proposed rulings, with each echo's file and line, are Author-kind
  work the parent rules on in one pass (one agent, about nine minutes).
- **An echo is usually on another section's page**, as block 2 found: five
  of this block's seven echo rulings were.
- **An author bends a stem to pass a gate.** The 6.3 author joined the
  question's closing sentence with ", and note" because the parser read
  the source's full stop as the start of part (c). A stem changed to
  satisfy a tool is a tool defect: the brief's "report it" covers it, and
  the parent asks for the source's punctuation back.
- **A term three readers type is a term a learner types.** "Nodal plane"
  was raised by the author, the checker, and the solver before it was
  accepted; it is printed by another section of the block. An accept
  member a sibling section of the same block prints for the same thing is
  allowed on a check.
- **Every agent command runs under a wall-clock limit.** A test run with a
  synchronous endless loop held the parent for three hours.
  `--test-timeout` does not stop it; `perl -e 'alarm 120; exec @ARGV' …`
  does. Say so in every launch note, and when an agent "waits on its own
  background work" for more than ten minutes, look at `ps`.
- **Costs**: run-facts drafter 274 thousand tokens, probe and gate fixes
  about 310, three authors 275–335 each over two or three rounds, three
  checkers 180–200, the sweep 213, the second checker 156, the solver 92;
  about 25 minutes of agent wall time to the solve once the gates read the
  block's shapes.

**Block 2, chapters 4–5 (`docs/history/chemistry.md`, "Knowledge Check 2").**

- **Ruling the examples before the wave is what kept the block clean.**
  The run facts ruled 11 of 31 examples out — six for a constant no stem
  prints (the specific heat of water, Avogadro's number), which the
  inventory tool cannot see — and gave each usable example's value
  computed by the one method. No author keyed an example a reader
  rejected. The authors still found three echoes the parent's Practice
  grep missed, because the echo was in ANOTHER section's page (4.3's
  Mg(OH)₂ equation is a 4.1 Practice key; 4.5's gravimetric stem prints a
  formula of a 4.2 key): grep each usable example's equation and formulas
  across the book's section pages, not only its own section's Practice block.
- **A calculation section can end with no calculation item.** 5.2
  Calorimetry is written items only, because "no table, no item" covers
  the section's own specific-heat table too. The playbook now says so.
- **An `accept` member that is a symbol is typed on a real keyboard
  before it is trusted.** `accept="Δ"` was right and still marked a Mac's
  Option-J character (U+2206, the increment sign) as an empty answer; the
  second checker typed it. The text grader now reads U+2206 as Δ
  (`check-text.mjs`, with a test).
- **`kc leaks` reads a LaTeX command as a word**: the key "delta" matched
  `\Delta H` in two 5.3 stems. Shared notation, read and accepted.
- **A browser test of a check names each status outright.**
  `tools/build/browser-fixtures.test.mjs` reads the spec as text: a
  `.not.toBe('correct')` is read as expecting correct, and a `\u2206`
  escape is typed as six characters. Write `.toBe('incorrect')` and the
  literal character.
- **Costs**: two authors about 240 and 260 thousand tokens, two checkers
  about 150 each, the sweep 175, the second checker 80, the solver 82;
  about 25 minutes of agent wall time to the solve.

**Block 4, chapters 9–11 (`docs/history/chemistry.md`, "Knowledge Check 4").**

- **A chapter of constants is a chapter of written items.** 18 of 56
  examples were usable: the gas constant, a $K_\text{f}$ or
  $K_\text{b}$, a vapor pressure, or a table of unit factors rules out
  most of 9.2, 9.3, and 11.4, and a graph reading most of 10.3 and 10.4.
  The kelvin offset and a metric prefix do not (the playbook now says so);
  that one ruling decided four examples.
- **The probe found a wrong refusal this time, not a wrong confirmation.**
  `kc sources` read the closing "Enter the mole fraction of …" as an ask
  for moles and refused 11.4's right key; and it could not hold a mole
  fraction to its formula where one subscript has no digit ("X NaCl").
  Both fixed before the wave, with a test. A mole-fraction item closes
  with the FORMULA it asks ("…of the solvent, H₂O.").
- **Two gate limits left standing**: the gate confirms any number a
  Solution prints, an intermediate included (11.3's Henry's-law constant
  under the solubility stem), so the final value is the checker's to hold;
  and it cannot split a question whose letters sit inside one sentence
  ("What are the (a) mole fraction and (b) molality of …", 11.4), so that
  example's part (a) is refused — the author took another example. Teach
  it when a block needs such an example.
- **Two-option multiple choices pile up on a written-items chapter.** The
  chapter 11 author wrote four among eight multiple choices; each was
  defensible alone ("the module's sentence prints exactly two"). The
  parent's read counts them per chapter: two went, and so did chapter 10's
  adhesive-or-cohesive choice, which sat under a self-check printing both
  words.
- **A self-check's rubric is a neighbour too.** 10.3's model answer said
  that weak attractive forces give low melting points, two sections above
  10.5's "low melting points" multiple choice keyed "molecular"; only the
  sweep, reading the block whole, saw it. And a trimmed self-check must
  still ask for what its remaining clauses grade: the second checker
  failed 9.6's and 10.3's stems after their trims.
- **A checker reading a section page finds the page's own defects.** The
  chapter 10 checker found 10.6's silver Check Your Learning at
  `last-digit:1` with every number in its stem; fixed in the same run
  (one record carried).
- **Costs**: run-facts drafter 395 thousand tokens (12 minutes), three
  authors 335–350 each over two or three rounds, three checkers 200–235,
  the sweep 266, the second checker 157, the solver 103.

**Block 6, chapters 16–17 (`docs/history/chemistry.md`, "Knowledge Check 6").**

- **A block of appendix data is a check with no calculation.** 4 of 23
  examples were usable, none of them numeric: nine need Appendix G or L or
  the section's own table, seven a constant no question prints (R, F,
  0.0592 V, Boltzmann's k). The check carries no fill-in; its head and
  footer say so, and the solver's pass one is empty — the launch note
  then has it balance each equation before it opens a page.
- **The probe found the gate confirming every equation a Solution
  prints**: step 8's first line, step 7's acid line, and each
  half-reaction under an overall-reaction closing. `kc sources` now
  refuses an equation key that another printed equation follows
  (`lastEquationPrinted`, with a test). Probe an equation item with the
  Solution's own earlier lines as the wrong keys.
- **Rule the examples, then tell the probe.** The probe was launched on
  seven shapes while the run facts were being drafted and narrowed to
  three by message once the parent had ruled; four of its shapes were
  never needed. Launch it after the rulings.
- **Every hard finding of the chapter 17 checker was a Practice hint, a
  Practice closing sentence, or a Source note**: two hints that print a
  rubric or tie a key to its fact (17.2, 17.4), ten closings that print
  "in volts", two clozes that leave a key by elimination (17.6), a
  distractor from a row a Source note qualifies (17.4). The author had
  grepped stems, options, and rubrics. The author brief now names the
  closings; the playbook edition now bars a noted sentence.
- **A self-check's stem that lists what to say prints its rubric's
  outline, and a term in the stem can hand over a clause** ("concentration
  cell" → "varying only in the concentration"): found by the second
  checker and the sweep both. The stem asks the one question; a clause
  the stem's own words give is cut.
- **An accept member can restate the stem**: 17.5's `single-use battery`
  under "a nonrechargeable battery". Read each accept member against the
  stem as if it were the key.
- **A gate limit left standing**: the 17.2 stem names the chloride salts,
  the grader marks a salt-form equation wrong with no message, and no lint
  asks for the closing "omitting spectator ions" that the item carries.
  Four more limits met by the probe on examples the parent ruled out (the
  ice example's choice and fill-ins, 16.4's corrected 9.7 kJ/mol, 17.7's
  numbers split by the source's MathML) are in the history entry.
- **Costs**: run-facts drafter 280 thousand tokens (6 minutes), probe and
  gate fix 189 (8 minutes), two authors 235 and 326 each with one round of
  fixes, two checkers 181 and 209, the sweep 191, the second checker 143,
  the solver 177; about 40 minutes of agent wall time from the first
  author to the solve.

**Block 7, chapters 18–21 (`docs/history/chemistry.md`, "Knowledge Check 7").**

- **A descriptive block is a check of written items.** 6 of 27 examples
  gave an item: twelve ask about a drawing (all of 20.1 and 20.2), seven
  need a half-life, a nuclear mass, a constant, or an appendix their
  question does not print, and chapter 18 has none at all. Four of the 69
  items are held by `kc sources`.
- **The probe found one wrong refusal and two wrong confirmations.** The
  source's MathML glues a nuclide to the word before it ("is²⁸₁₃Al"), so
  the right key was refused; and under an example that answers for a
  series of molecules in one sentence, the gate confirmed the neighbours'
  oxidation numbers. Both fixed before the wave, with tests. An item on
  one member of such a series carries the sentence that names it ("Answer
  for the aldehyde, CH₂O."), which is what the gate binds.
- **The check's referent lint refuses a worked example's own lead-in.**
  19.1's configuration example opens "covered in the chapter on …"; the
  lint read "the chapter" as a referent with nothing to point at. The
  stem was not bent and the lint not changed in the run: the item was
  left out. On Derek's decision the lint now passes "the chapter on
  <topic>" followed by a link to the section meant, and nothing else
  (test); the item went in afterwards with a one-packet blind solve, and
  a written item came out to hold the section's quota of three.
- **Self-check stems that list what to say came from three authors**
  (20.1, 20.2, 21.3, and 19.2, which the second checker found after the
  parent had trimmed the other three). `kc-prompts/author.md` now says so.
- **A neighbour on the check rules an option out**: 21.5's americium-241
  option sat above a self-check on americium-241 in smoke detectors. Its
  replacements then failed twice — one from a sentence a Source note
  rewrote, one sharing a clause with another option — and the choice
  stands at three options. Read each replacement option against the
  section's Source notes before it is sent.
- **Costs**: run-facts drafter 267 thousand tokens (11 minutes), probe and
  gate fixes 187 (11 minutes), five authors 242–353 each with one to
  three rounds of fixes, five checkers 132–192, two sweeps 210 and 237,
  the second checker 180, the solver 89; about 75 minutes of agent wall
  time from the first author to the solve.
