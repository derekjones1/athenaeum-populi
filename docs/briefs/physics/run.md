# Running a Physics chapter — the parent's recipe

This is the orchestrator's checklist for "author chapter N of Physics 1". It
is the one document the parent reads; the agents read the briefs beside it.
Rules live in the playbooks (`docs/subjects/physics.md`, and
`docs/subjects/chemistry.md` with `docs/subjects/chemistry-inherited.md` for
what it takes from them); this file says who reads what, in what order, and
restates no rule. The author and checker briefs repeat the hint and leak
rules on purpose, so a change to one of those is made in the playbook AND in
both briefs.

The kit descends from Chemistry's (`docs/briefs/chemistry/`), with two
readings moved: the VALUES reading comes before the run facts, and the
checker solves from a masked page the parent hands it. Chapters 1 to 6,
each with its Chapter Review page, have been run from it; a Knowledge Check
has its own recipe, `kc-run.md`.

## 0. Shape, and why

**`docs/briefs/anatomy-physiology/run.md` §0 and `docs/briefs/chemistry/run.md`
§0 bind here** — read each once: which model runs which agent (`AGENTS.md`
fixes it), prompts as files, helper files named by unit, the rolling window,
resuming a killed agent by `SendMessage` (its first instruction: re-read what
it had half-written), two sessions in one tree, a chapter
split over two runs, a small run dropping agents and not care. What a run
here adds or changes:

- **The parent's notes live in `$SP/parent-only/PARENT-NOTES.md`**, with its
  list of suspected faults; every reader's brief forbids the directory. Each
  agent's token figure goes there on one line as it reports.
- **No agent runs a git command**, "not even a read-only one": say so in every
  prompt. The parent runs them.
- **The values agent is not one of the agents a small run drops.** Almost
  every ruling of the pilot's wave came from its report, and its two authors
  asked the parent nothing about figure counts.
- **An agent that reports what it was not given** (a reader that opened a
  rulings file) is weighed on the matters that file touched, not discarded.

## 1. Before the wave

`SP` is this session's scratchpad.

1. **Baseline.** `npm test > $SP/test-baseline.log 2>&1; tail -3 …` on the
   tree as it stands. Note HEAD and the last erratum number in PARENT-NOTES
   (`grep -n '^### [0-9]' docs/openstax-errata.md | sort -t' ' -k2 -n | tail -1`;
   the file is gitignored). Check for a second session in the tree.
2. **Upstream changes.** In the checkout
   `sources/openstax/osbooks-university-physics-bundle`, `git diff 4e253dc3
   HEAD -- modules/<id>` for each module of the chapter: a change there is a
   correction the PDF predates, and the run facts name the module.
3. **Media.** `npm run source:media -- --book physics-1 --chapter N
   --dry-run`, then without `--dry-run`. The manifest is
   `data/media/physics-1.json`; its `kind` is a guess, and the author sets it
   from the picture.
4. **PDF pages.** The PDF is
   `sources/Physical Science/university-physics-volume-1_-_WEB.pdf`; printed
   folio = index − 12 (held for Chapter 2; re-check). Find the chapter's index
   range with `pdftotext`, then `pdftoppm -f A -l B -r 110 -png "<pdf>"
   $SP/pdf/chNN/p`, and the answer-key pages as `key`. The chapter's end
   matter is pooled as "Chapter Review" (Key Terms, Key Equations, Summary,
   Conceptual Questions, Problems, Additional Problems, Challenge Problems).
   A section's range runs to the page where the next one begins, and both
   authors get that page. Open the LAST page of each range before the wave.
5. **Extraction** (`tools/source/physics-prep.py`):
   `python3 tools/source/physics-prep.py inventory N > $SP/chN-inventory.txt`,
   and per module `python3 tools/source/physics-prep.py keys <moduleId> >
   $SP/keys-N.M.txt`. Both print the PRINTED exercise numbers. **The tool, not
   the parity of the number, says what is keyed**: 3.23, 12.21, and 12.67
   break the odd pattern, and Chapter 9's keys turn even from printed 83.
6. **Landing page** `content/physical-sciences/physics-1/NN-<slug>/_index.md`
   from the introduction module, in final form, with Chapter 2's as the
   exemplar. The parent views the splash image and writes its alt. Sections
   not yet written are said to be in one paragraph. Then `npm run kc --
   weights content/physical-sciences/physics-1 --write`.
7. **The values reading: ONE Author-kind agent, before the run facts are
   written.** Its prompt: the chapter's modules, `$SP/keys-*.txt`, `$SP/pdf/`,
   `physics.md` "Answer shapes" and "The figures of a measured key", and
   `chemistry.md` "Numeric keys"; report `$SP/values-N.M.md`, one per section.
   **It lists EVERY number of a worked example, saying of each whether it
   reproduces from the example's data and from the intermediate values the
   example prints**, each line evaluated with the numbers printed in it; none is
   passed over in silence. For every keyed answer and every such number it gives,
   from the stem's data and by a script it keeps: the data with their figure
   counts, the unrounded value, the key the data give, the source's print,
   and a class — the same, figures only, value, exact, read from a drawing —
   and for each vector its components and its angle from +x. It names each
   answer's shape row, each datum only a figure gives, each angle printed
   bare, each example step worked from a rounded value, and each figure whose
   drawn angles or lengths leave their labels. It runs every derivation in
   letters once with numbers, converts every quantity a stem or a table prints
   in two units, gives each value to one more figure than its key (a tie, a
   double rounding), and lists each key that equals a number of its own stem
   **at the key's figures**, powers of ten included (a mass of 2.50 × 10³ kg
   beside a key of 2500 m).
   What the rules do not settle it
   writes as a PROPOSAL; the run facts say which stand, and **each proposal
   and each fault it lists gets a line: a decision, or the notes' held list**.
   **Stem data that do not agree always get the decision line**, in the run
   facts, before the wave.
   **A fault of the body or of a worked example goes in a file of its own**,
   `$SP/values-faults.md`, which the parent moves into `$SP/parent-only/`
   before the wave: the authors read `values-N.M.md`, and one of Chapter 3's
   corrected a held fault it had read there. It also lists every
   item whose key needs $g$ and whether its stem prints a value
   (`physics.md`, "The value of $g$"), and every answer that is a function,
   with each coefficient's class (`physics.md`, the `function-of-time` row).
8. **Appendices and constants.** The seven appendices are on disk
   (`content/physical-sciences/physics-1/appendices/`; `physics.md`,
   "Decided", 6); a reference to one is a link to its page. The facts list
   every appendix the modules link (`m58777`, `m58615` to `m58620`), every
   place the content needs one without linking it, and every constant a key
   uses, with the value the site's page prints.
9. **Run facts** — copy `run-facts-template.md` to `$SP/run-facts.md`. A Clerk
   fills the facts from the inventory and the raw CNXML; the parent writes the
   decisions from the values reading, each with the playbook rule open. The
   template's list names the decision every chapter needs a line for. **No two
   decisions give one key two forms**: a later decision strikes the earlier line
   in the same edit, in the first assembly as in an amendment.
   - **Each decision is probed on the grader before the wave**
     (`node tools/verify/probe-answer.mjs --page <a page of the book>
     '[["<response>","<key>","<form>"]]'`): the key, a second ordinary
     writing, the source's print, the neighbours one and two units away, **the
     stem's own numbers at the KEY's figures, and the likely blunder** (a leg
     left out). **The far side of every allowance is compared with the answer
     each likely wrong method gives, and a `zero-vector` key is probed with a
     wrong nonzero vector.** An `answerForm` the grader does not know is
     answered as such.
   - **A closing is copied from `author.md` §4 or from its row in
     `physics.md`, word for word**, never written from memory: the parent's
     "meters per second" went onto five pages of Chapter 3 and came off each.
   - **A sentence a decision adds to a stem is tried with `npm run ruling:try`
     before the wave**: ten added words on a short stem unpaired the item. **So
     is every closing a decision dictates**, since a lint can refuse it: three
     of Chapter 4's were refused after the authors had used them.
   - **An answer measured on a drawing is simulated before it is keyed**, not
     given an allowance by rule of thumb.
   - **A shape no row covers is ruled here, never by an author.** It goes
     through both source gates as one hand-built item with the page's real
     stem (`npm run ruling:try -- --module <id> --book
     physical-sciences/physics-1 --fragment <file>`), right key and wrong key.
     A gate that cannot read it is a job for the gate agent, with a test,
     before the wave where it can be.
   - **Every image inside an exercise, and every answer image, is opened by
     the parent.**
   - **The errata log is searched for the run's module ids**
     (`grep -n 'mNNNNN' docs/openstax-errata.md`).
   - **A body or example fault the parent suspects does not go in the run
     facts.** It goes in the notes, and waits for the claim pass (§2).
10. **The gate agent, round 1** (Author kind), from what the parent found in
    steps 5 to 9: a written list, each item with the change, its test, and a
    sabotage that shows the test fire. It edits `tools/` and `assets/` only,
    and re-runs its change on the whole corpus: another book's output moves
    only where an item says so.
11. Copy the briefs unchanged to `$SP/`: `author.md`, `checker.md`,
    `claim-pass.md`, `consistency.md`, `render-reader.md`, `fix-check.md`. A
    correction to a brief is an edit to the repository's copy, then the
    scratchpad's.

## 2. The wave

One Author per section, launched together, each prompt a few lines: section
number, module id, output path, PDF page range, "read `$SP/author.md` first".

- **As each page lands, and again after every rulings round, the parent runs
  the source gates**: `node tools/source/openstax-source.mjs build-map`, `npm
  run verify:source-keys`, `npm run verify:source-coverage`, `npm run
  verify:source-tables`. The gates skip a page with no map row, so the map
  comes first. An author does not run them, and `verify-section`'s "verified"
  does not speak for them (its last line says so).
  Failures that are wrong keys go to the author; **failures that are a form
  the gate cannot read go into the gate agent's next prompt**.
- **When the wave's last page has landed, every page of the run is verified
  again** (`npm run verify-section -- <page>`): a sibling section an author
  named in plain text is on disk now, and becomes a link.
- **The gate agent runs in rounds while the pages are read**, each round one
  written list. **After its second round a fresh agent takes over** from the
  list of what is open. A message or a verdict of the grader's is always its
  work, never an author's. Its report names the drafted
  `DISCLOSED_DEVIATIONS` lines for the corrected keys.
- **The checker gets a masked page from the parent.** For each page:

  ```sh
  npm run solve:emit -- <page> --out $SP/checker-N.M/packets --pages-out $SP/checker-N.M/pages
  ```

  The prompt gives that folder, "read `$SP/checker.md`", the report path, and
  the path of a file named "open after solving" that holds the live page's
  path — nothing else about the page. A prompt that names the live page
  invites opening it first: the pilot's first checker of Section 2.2 did, and
  its reading was not blind.
  **The prompt names `$SP/run-facts.md` only in the "open after solving"
  file**: the run facts print the keys the parent decided. The checker of the
  Chapter 2 Review page was handed the run facts in its prompt, opened them
  before solving, and its match of all twenty keys was not a blind one; the
  blind solve was that page's one cold reading.
- **Rulings round 1**: the checker's findings, ruled by the parent into
  `$SP/rulings-N.M.md` and sent to the page's author. **Two findings are HELD
  out of it: a false statement in the body, and a worked example that does
  not come out.** The parent notes them, tells the author to leave the
  passages as they are, and lets the claim pass find them on its own. The
  copy of the claim-pass brief it is given names no fault of the chapter it is
  reading (its two examples are Section 2.1's: cut them from the scratchpad
  copy if a run reads that section again).
- **Before the readers**: `npm run build && npm run serve:public &`, then
  `node tools/build/screenshot-tiles.mjs $SP/render <route> …` and
  `node tools/build/screenshot-tiles.mjs --width 390 $SP/render-phone <route>
  …`. Each exits non-zero on a KaTeX or page error; the second prints whether
  a page runs past the phone's right edge, and that output goes to the reader.
  A `<route>` is a path (`/physical-sciences/physics-1/…/`), never a full
  address, which fails; the port is `PORT`'s. Routes kept in a variable are a
  zsh ARRAY, `routes=(/…/ /…/)` and then `$routes`: zsh hands a string over as
  one route.
- **Then the readers at once**: the claim pass (one for the chapter, the pages
  and the landing with their module ids, `$SP/claims-chNN.md`; **two for a
  chapter of seven sections**, 5.1–5.4 and 5.5–5.7, each with its own report,
  `-a` and `-b`); the
  consistency reader (one, with the inventory and the earlier pages to match,
  `$SP/consistency-chNN.md`); and a rendered-page reader for each section or
  two (`$SP/render-N.M.md`), for a chapter with a new shape, a new kind of
  figure, or a new shortcode. The pilot's four were the chapter's two plus one
  per section. Each prompt lists its reader's inputs in full, the answer
  shapes new to the chapter among them. None is told what the parent suspects
  or what another reader found.
- **Rulings round 2 gathers all of them**, in `$SP/rulings-N.M-r2.md`, one
  file per author, with what binds every page once in
  `$SP/rulings-r2-common.md`. **An author gets rounds, never one reader at a time**, and
  edits only its own page. The held body faults are ruled here, from two or
  more independent readings.
- **After rulings round 2, and after a later round that changes a display, every
  display is measured at 390 px on the built page**, by a script
  that lists each `.katex-display` wider than its box with its TeX, and the
  parent rules the list (`physics.md`, "Stems, closings, and displays"); it
  does not wait for a reader to see a cut.
- **An amendment to a decision is written into the run facts in the same
  hour**, naming the decision it replaces, **which is struck from the list in
  the same edit**, and the consistency reader reads the amendments against the
  playbooks: the pilot's rule on follow-ups was
  first written backwards, and only that reader saw it.
- **An image two pages use** is described once: the second page's author
  copies the first's alt after the first's last round.
- **Rewritten hints, stems, Source notes, and footers are read once more** by
  a checker who wrote none of them (`$SP/fix-check.md`, report
  `$SP/fix-check-chNN.md`), before the solve.
  Chapter 2's found the word "torque", a text item's key, in Section 2.4's
  footer; the lint now refuses that (`tools/lint/footer-text-key.mjs`), and
  the reader still reads a footer for a key said in other words.
- **A Source note the parent adds goes after a figure the paragraph points
  at, never between them, and links a section whose page exists** (both are
  lints; a note added at close-out met both).
- **A bracketed product in a stem is braced** —
  `${(\vec{\mathbf{A}} \times \vec{\mathbf{F}})} \cdot \vec{\mathbf{D}}$` —
  so that KaTeX cannot break the line inside the bracket (the render reader
  of Section 2.4 saw three such breaks on a phone). Braces change the item's
  hash and nothing a gate reads.
- **A fix-check's proposals come as OLD and NEW text, each OLD found once**,
  so the parent applies them by script and re-verifies; two readers' clauses
  for one footer are read together afterward (two footers of Chapter 1 took
  the same clause twice).
- **A page that fails `verify-section` on a form no other book has is not
  reworded to pass**: the author names the tool and the line, and the gate
  agent rules it (the unit of "10⁹ m"; the unit choices of a review problem
  that ask once).
- **`npm run verify:replay` before the solve.** A sound coincidence — a stem's
  7.2-km leg inside a drawing's allowance around 7.3 — is the parent's entry
  in `SOUND_COINCIDENCES`, with its reason, once the stem is final.

### Before a ruling is sent

`docs/briefs/chemistry/run.md`, "Before a ruling is sent", binds, its chemical
cases aside: a decision that names a rule is written with the rule open; a
form, a stem, or a wording is tried with `npm run ruling:try`; one rule for
one cause, set against the page's other items; a cause is computed before it
is stated; a quotation is opened. Here also:

- **A note the parent words is read against the stem, the figure, and the keys
  of the items around it before it is sent**: "leaves the rim" was false of a box
  that starts halfway out, and ten times a number one note printed was the next
  item's key. **A Source note on a sum or a difference of vectors is read against
  every item on the greatest or smallest resultant.**
- **An example in a typing line, and a replacement item, are read against
  every key of the chapter before they are sent** (Chapter 1): the parent's
  typing line "LT^-2 or L/T^2" was the key of two items; its closing "or as 1"
  gave away a dimensionless part; and the fill-in it ruled in place of a
  choice asked for a number the body prints. **So is every sentence a ruling
  adds, against every `textin` key and `accept` of its page**: a sentence the
  parent ruled into a model answer printed "length", the key of the page's one
  cloze.
- **A ruling's reason that names another page is opened on that page**: "the
  word Section 1.4 uses" was not on that page. A note that links an example is
  read against the whole example: the one Section 3.2's note cited for the
  meaning of a negative time calls its own negative root "not physically
  meaningful".
- **A Source note that says "does not follow from the stem's data" is tested
  from rounded intermediate results first**; where one gives the source's
  number, the note says that instead.
- **A Source note or a stem that gives a stem's time a new reading names the
  direction of each passing**, and the velocity is computed at both ends of
  the interval: a thrown object passes every height below its top twice.
- **A checker's "open after solving" file is the only place that names the
  run facts**; a checker handed them with the prompt is not blind (Chapter
  2's review checker was).
- **An allowance is ruled by a simulation or a computed route, and its reason
  is probed.** "So that the source's print still grades correct" was false for
  1.647π against 5.176.
- **A ruling on one item is set beside the like items of every page of the
  run**: two stems for one exercise's questions stood on the pilot's two pages
  until the consistency reader.

## 3. The Chapter Review page

The last page of a chapter: `chapter-review.md`, titled "Chapter N Review"
(`physics.md`, "The Chapter Review page"). It is authored after the sections'
second rulings round, since its problems lean on every section, and goes
through the same steps as a section: its values reading (made with the
chapter's, step 7), one author, a checker with a masked page, the readers, and
the chapter's blind solve.

- **The run facts** take the output of `python3 tools/source/physics-prep.py
  review <chapter>`. Its weight is one more than the source's numbered
  sections, whatever is written yet.
- **The author** gets `author.md` with §3a, the checker `checker.md` with §5a.
- **The landing** gains its last bullet of `## Sections` in the same change as
  the page, word for word: `- **Chapter Review** — the chapter’s key equations
  and its Additional and Challenge Problems.` `npm run validate` refuses the
  page without the bullet and the bullet without the page.
- **The map** gains the page's row under `reviews`, not `sections`.
- Chapter 1's Key Equations and problems are in two modules (m58274, m58275).
  Chapter 8 has no Challenge Problems, so its page has no such heading.
- **On the built site**, look at the page once: last in the chapter's sidebar
  list, "next" going to the next chapter or the Knowledge Check, and the
  equations table on a phone's width.

## 4. The blind solve

After the last page edit of the readings:

```sh
npm run solve:emit -- content/physical-sciences/physics-1/NN-<slug> --out $SP/solve/chNN --pages-out $SP/solve/chNN/pages
```

`solve:emit` takes one path; a run that adds sections to a solved chapter
keeps only the new pages' packets. ONE fresh Blind-solver agent (`model:
"fable"`), prompt = "read `docs/briefs/physics/solve.md`; packets in
`$SP/solve/chNN`, masked pages in `$SP/solve/chNN/pages`; write
`$SP/solve/chNN/answers.json`", with the appendix pages it may open, if any.
Then

```sh
npm run solve:compare -- $SP/solve/chNN/answers.json content --out $SP/solve-results/chNN > $SP/solve/chNN/compare.log 2>&1
```

Every disagreement gets an `adjudicated` note. **Read every answer's `note`
and every `≈` row**, whatever the tally says: a figure-count disagreement is
reported as agreement, and here the solver's count of an angle or a magnitude
is the third reading of rules (a) to (d) in `physics.md`, "The figures of a
measured key". A stem it flags is reworded and solved again by a fresh solver.
A `selfcheck` has no packet: its model answer rests on the gate and the
checker. The mechanics of remaps are in
`docs/briefs/anatomy-physiology/run.md` §3.

**Edits after the solve** re-hash every item they touch, a hint included:
`node tools/verify/ledger-carry.mjs snapshot content >
$SP/ledger-before.json` before the first one, `plan` after the last
(`docs/briefs/chemistry/run.md`, "Edits after the solve"). Merge the run's
author and solve results before the snapshot, or `plan` has nothing to carry.
The lints the readings asked for are written while the solve runs, measured on
the whole book, and turned on with their hits fixed.

## 5. Close-out, in this order

Checklist steps go to Clerks, launched together once the pages are stable: the
errata drafter, the pins, the history narrative. The parent reads back what a
Clerk wrote, and an Author-kind verifier recomputes every number of the errata
draft.

1. **Errata**, after the last block of `docs/openstax-errata.md`, from the
   numbers reserved in the notes. The drafter works from the authors' lists of
   source faults, `$SP/errataN/N.M.txt`. A corrected KEY has a `DISCLOSED_DEVIATIONS`
   line (`tools/verify/verify-source-keys.mjs`), a decisions entry
   (`data/openstax/reconciliation-decisions.json`, appended by a script that
   keeps the file's last byte), and an erratum; a corrected body claim, a
   decisions entry and an erratum; an alt, a typo, a figure off its labels, or
   a misrounding no item keys, an erratum only. **A key, or an example's rounded
   step, that differs only in figures has none of the three** (`physics.md`,
   "The figures of a measured key", has the test). The drafter starts after the solve's edits
   are in, and reports every footer that does not disclose what its erratum
   says.
2. `node tools/source/openstax-source.mjs build-map` again.
3. **Pins.** The corpus total and the book's count in "committed provenance
   maps all N local sections" (`tools/source/openstax-source.test.mjs`). The
   cover, `content/physical-sciences/physics-1/_index.md`: the chapter moves
   from "Planned contents" to `## Chapters`, under its unit. **With the first
   finished chapter the book's status moves from `scaffolded` to
   `in-progress`** in the lock, on the cover, in the test that pins it
   (`tools/source/openstax-source.test.mjs`), and wherever `AGENTS.md`,
   `README.md`, and `docs/source/openstax-source-workflow.md` say it.
   `docs/source/claim-pass-ledger.md` gains the chapter's row. The earlier
   pages' plain-text references to a section now on disk become links
   (`grep -rn 'Section N\.' content/physical-sciences/physics-1`), hints
   excepted.
4. **Links.** `node tools/build/check-external-links.mjs
   content/physical-sciences/physics-1 --register
   data/verification/external-links-physics-1.json` writes the book's own
   register (the first run creates it).
5. `npm run source:history -- --output
   docs/source/openstax-upstream-history-audit.md`.
6. **Ledger.** `docs/briefs/anatomy-physiology/run.md` §4 step 5, with
   `--book physical-sciences/physics-1` for the rebuild and
   `content/physical-sciences/physics-1` for `ledger:provenance`. The Chapter
   Review's results are `<N>.review.json` in the same folder as the
   sections' `<N.M>.json` (the rebuild reads both names; December 24, 2026);
   a finished page the run edited has its records carried.
7. `npm run baseline:update`; `npm test > $SP/test-final.log 2>&1`; `npm run
   verify:replay`; `npm run source:verify`; `npm run build && npm run
   check:build`; `PLAYWRIGHT_SKIP_BUILD=1 npm run test:browser`. With the
   build served, **type the chapter's keys into the real fields**:
   `npm run verify:typed -- <chapter folder> --book
   physical-sciences/physics-1`, then the same with `--variants`, and
   `node tools/build/type-keys.mjs physical-sciences/physics-1/<chapter
   folder>`. A vector, a radian, and a typed û are what a probe in Node does
   not show.
8. **Lessons** (`docs/briefs/consolidate.md`, "At every close-out"): each on
   its rung, a rule in `physics.md` once, and in both briefs when it is a hint
   or leak rule. A `PILOT:` line that met its first case is resolved. The
   narrative, with what each agent cost, goes to `docs/history/physics.md`; a
   new document gets its entry in `data/corpus-words.json`, or
   `npm run corpus:words` fails.
9. **What Derek is shown**: the page open in the browser, the places to look
   at, and "Open, for Derek" in `physics.md`, each question with its
   recommendation.
10. **Commit** the run's own files at a green close-out, leaving unrelated
    work and saying what was left.
11. **The next run.** Read the block table in `physics.md`, "Decided", 7: a
    chapter that closes a block is followed by that block's Knowledge Check
    (`docs/briefs/physics/kc-run.md`). **The footers of a block are read whole before its
    Knowledge Check**, as block 1's were on December 26, 2026: one
    Author-kind reader per chapter on
    `docs/re-review/brief-footer-keys-reader.md`, told that no footer was
    reworded first and that every stated count is counted on the page.

## What a run cost

The pilot's two sections, in thousands of subagent tokens: the prep tool 152;
the briefs 225 and 143 (not spent again); the values reading 163; gate rounds
243 and 249, and two more by a fresh agent; authors 328 and 352, each with two
rulings rounds; checkers 234 and 299; the claim pass 180; the consistency
reader 245; rendered-page readers 218 and 193. Later runs are recorded in
`docs/history/physics.md`.
