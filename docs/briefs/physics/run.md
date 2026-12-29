# Running a Physics chapter — the parent's recipe

This is the orchestrator's checklist for "author chapter N of Physics 1". It
is the parent's document; the agents read the briefs beside it. **The parent
reads it whole, then once each passage it sends to, which binds and is not
repeated here**: in `docs/briefs/anatomy-physiology/run.md` §0, the remaps of
§3, and §4 step 5; in `docs/briefs/chemistry/run.md` §0, "Before a ruling is sent", and
"Edits after the solve".
Rules live in the playbooks (`docs/subjects/physics.md`, and
`docs/subjects/physics-inherited.md` with
`docs/subjects/chemistry-inherited.md` for what it takes from Chemistry and the
older playbooks, `docs/subjects/chemistry.md` being opened for a shape row or a
graph reading); this file says who reads what, in what order, and
restates no rule. The author and checker briefs repeat the hint and leak
rules on purpose, so a change to one of those is made in the playbook AND in
both briefs.

A Knowledge Check has its own recipe, `kc-run.md`.

## 0. Shape, and why

**`docs/briefs/anatomy-physiology/run.md` §0 and `docs/briefs/chemistry/run.md`
§0 bind here** — read each once: which model runs which agent (`AGENTS.md`
fixes it), prompts as files, every document read with the Read tool, helper
files named by unit, the rolling window,
resuming a killed agent by `SendMessage` (its first instruction: re-read what
it had half-written), two sessions in one tree, a chapter
split over two runs, a small run dropping agents and not care. What a run
here adds or changes:

- **The parent's notes live in `$SP/parent-only/PARENT-NOTES.md`**, with its
  list of suspected faults; every reader's brief forbids the directory. Each
  agent's token figure goes there on one line as it reports.
- **No agent runs a git command**, "not even a read-only one": say so in every
  prompt. The parent runs them.
- **The values agent is not one of the agents a small run drops.**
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
   from the picture. A correction or a crop that an author reports is the
   parent's: an `edit` or a `crop` in the figure's manifest entry
   (`physics-inherited.md`, "Figures"; the header of
   `tools/source/vendor-media.mjs` gives both forms), then `npm run
   source:media -- --book physics-1 --edits`, or `--crops`.
4. **PDF pages.** The PDF is `sources/Physical
   Science/university-physics-volume-1_-_WEB.pdf`; printed folio = index − 12
   (re-check). Find the chapter's index range with `pdftotext`, then `pdftoppm
   -f A -l B -r 110 -png "<pdf>" $SP/pdf/chNN/p`, and the answer-key pages as
   `key`. The files are named by the index with no leading zero (`p-323.png`).
   The chapter's end matter is pooled as "Chapter Review" (Key Terms, Key
   Equations, Summary, Conceptual Questions, Problems, Additional Problems,
   Challenge Problems). A section's range runs to the page where the next one
   begins, and both authors get that page. Open the LAST page of each range
   before the wave.
5. **Extraction** (`tools/source/physics-prep.py`):
   `python3 tools/source/physics-prep.py inventory N > $SP/chN-inventory.txt`,
   and per module `python3 tools/source/physics-prep.py keys <moduleId> >
   $SP/keys-N.M.txt`. Both print the PRINTED exercise numbers. **The tool, not
   the parity of the number, says what is keyed**: 12.21 and 12.67
   break the odd pattern.
6. **Landing page** `content/physical-sciences/physics-1/NN-<slug>/_index.md`
   from the introduction module, in final form, with Chapter 2's as the
   exemplar. The parent views the splash image and writes its alt. Sections
   not yet written are said to be in one paragraph. Then `npm run kc --
   weights content/physical-sciences/physics-1 --write`.
7. **The values reading: one Author-kind agent for each two or three
   sections, before the run facts are written.** Its prompt: "read
   `docs/briefs/physics/values.md` first", its sections and its letter (`a`,
   `b`, …), their modules, `$SP/keys-*.txt`, and `$SP/pdf/`; the brief names the
   sections of the playbooks it reads. **The agent that has the chapter's last
   section also has the Chapter Review page**, the keyed Additional and
   Challenge Problems, and its prompt says so. Its reports: `$SP/values-N.M.md`,
   one per section, `$SP/values-N.review.md` for the Chapter Review page, and
   `$SP/values-faults-<letter>.md`.
   The parent copies into the prompt each line of `physics.md`, "Owed, and
   when" and "What the readiness scan found", that names this chapter or
   falls due at its values reading.
   - What the rules do not settle comes as a PROPOSAL; the run facts say
     which stand, and **each proposal and each fault it lists gets a line: a
     decision, or the notes' held list**. **Stem data that do not agree always
     get the decision line**, in the run facts, before the wave.
   - **Each `$SP/values-faults-<letter>.md`**, the faults of the body and of the
     worked examples, is moved by the parent into `$SP/parent-only/` before the
     wave: the authors read `values-N.M.md`.
8. **Appendices and constants.** The seven appendices are on disk
   (`content/physical-sciences/physics-1/appendices/`; `physics.md`,
   "Decided", 6); a reference to one is a link to its page. The facts list
   every appendix the modules link (`m58777`, `m58615` to `m58620`), every
   place the content needs one without linking it, and every constant a key
   uses, with the value the site's page prints.
9. **Run facts** — copy `run-facts-template.md` to `$SP/run-facts.md`. A Clerk
   fills the facts from the inventory and the raw CNXML; the parent writes the
   decisions from the values reading, each with the playbook rule open. For a
   chapter of more than four sections, one or two Author-kind drafters write
   them, sharing `$SP/decisions-common.md` for a ruling a like item elsewhere
   would share; the parent reads back every decision and owns it. The
   template's list names the decision every page needs a line for. **What is
   every page's stands above the first `# PAGE` heading, and each page has its
   own block.** A page's author and its checker are handed the common part and
   their page's block, and no other page's: a fact or a decision that binds two
   pages stands in the common part, or in both blocks. **Each block opens with
   `## Reading list`**: what the page's two readers are handed beside what
   both read whole, a bullet in one of three forms, or `- none`:

   ```
   - `docs/subjects/chemistry.md`, "Shape rows": `number`, `explanation`
   - `docs/subjects/math.md`, "Vectors"
   - `docs/subjects/calculus.md`, "Rulings on item shapes", 13
   ```

   The first names the rows of "Shape rows" the page's answers fit (every row
   they cite is taken with them); the second a section, whole (`chemistry.md`,
   "Graph readings", for a graph reading; for a vector `math.md`, "Vectors";
   for an `apfigure` the same file's "Static figures: graph-core rules", with
   its "Figures in three dimensions" for a `kind="space"` figure, and
   `calculus.md`, "Figures"); the third the numbered items of a section that is
   one numbered list (item 13, for a proof). The sections of `physics.md` a
   page opens on demand need no bullet: `node tools/source/physics-reading.mjs
   <chapter>` prints them from the module, and step 12 puts them in the page's
   files. One the tool does not name and a page needs (a construction in a
   figure's caption, a drawing only the body asks for) is a bullet of the
   second form in that page's list. **The run facts
   name no scratch file outside the folder the agents are given as `$SP`**: a stem
   that was tried is copied into it or not named, since a reader opens what
   the facts cite. **No two decisions give one key two forms**: a later
   decision strikes the earlier line in the same edit, in the first assembly
   as in an amendment.
   - **Each decision is probed on the grader before the wave**
     (`node tools/verify/probe-answer.mjs --page <a page of the book>
     '[["<response>","<key>","<form>","","<accept or empty>",null,"<the item's question>"]]'`,
     the question always given, an `accept`'s members separated by `;;`): the
     key, a second ordinary
     writing, the source's print, the neighbours one and two units away, **the
     stem's own numbers at the KEY's figures, and the likely blunder** (a leg
     left out). **The far side of every allowance is compared with the answer
     each likely wrong method gives, and a `zero-vector` key is probed with a
     wrong nonzero vector.** An `answerForm` the grader does not know is
     answered as such.
   - **A closing is copied from `author.md` §4 or from its row in
     `physics.md`, word for word**, never written from memory.
   - **A sentence a decision adds to a stem is tried with `npm run ruling:try`
     before the wave**. **So is every closing a decision dictates**, since a
     lint can refuse it.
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
11. Copy the briefs to `$SP/`, unchanged but for one cut: `author.md`,
    `checker.md`, `claim-pass.md`, `consistency.md`, `render-reader.md`,
    `fix-check.md`. The cut: an example of `claim-pass.md` that is from the
    chapter being read is taken out of the scratchpad copy (the difference of
    two antiparallel vectors and the arrow drawn at 42° are Chapter 2's; the
    salt crystal is Chapter 9's). A
    correction to a brief is an edit to the repository's copy, then the
    scratchpad's.
12. **The reading files.**

    ```sh
    node tools/source/physics-reading.mjs <chapter> --write $SP/reading --run-facts $SP/run-facts.md
    ```

    For each page that has a block in the run facts, this writes what the
    page's author and its checker read, word for word, in files that one call
    of the Read tool returns whole: `$SP/reading/<N.M>/author-1.md` and so on,
    `checker-1.md` and so on, and `$SP/reading/<N>-review/` for the Chapter
    Review page. It refuses a bullet of a reading list that it cannot read,
    and a block that rules a row keyed as a vector, a proof, or a graph reading
    and does not list the rules for it (a vector function of time and an
    `apfigure` are the parent's to list); it writes no file until every block
    passes, and names each page of the chapter that has no block. **It is run
    again after every change to the run facts, to a playbook, or to a
    shortcode's contract, before the next agent is launched or sent a round**:
    an author and a checker read the files and not the documents. **After each
    wave**, `npm run reader:measure -- <the session's subagents folder>
    --reading $SP/reading` says, from each agent's transcript, whether every
    line of its set reached it. An agent short of a file is told which, and
    reads it before its next round.

## 2. The wave

One Author per section, launched together, each prompt a few lines: section
number, module id, output path, PDF page range, the folder of its reading
files (`$SP/reading/<N.M>/`), "read `$SP/author.md` first".

- **As each page lands, and again after every rulings round, the parent runs
  the source gates**: `node tools/source/openstax-source.mjs build-map`, `npm
  run verify:source-keys`, `npm run verify:source-coverage`, `npm run
  verify:source-tables`. The gates skip a page with no map row, so the map
  comes first, **and before the page's checker starts**, who runs them too. An
  author does not run them, and `verify-section`'s "verified" does not speak
  for them (its last line says so). **The `npm run` forms read the whole of
  `content/` and refuse a page's path; one page is read by `node
  tools/verify/verify-source-keys.mjs <page> --verbose`, and by
  `verify-source-coverage.mjs` and `verify-replay.mjs` beside it in the same
  way.** Failures that are wrong keys go to the
  author; **failures that are a form the gate cannot read go into the gate
  agent's next prompt**.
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
  path and the folder of the checker's reading files — nothing else about the
  page. A prompt that names the live page invites opening it first.
  **The prompt names the reading files only in the "open after solving"
  file, and `$SP/run-facts.md` nowhere**: the files open with the run facts,
  which print the keys the parent decided.
- **Rulings round 1**: the checker's findings, ruled by the parent into
  `$SP/rulings-N.M.md` and sent to the page's author. Every rounding edge the
  checker names is ruled here, not after the solve. **Two findings are HELD
  out of it: a false statement in the body, and a worked example that does
  not come out.** The parent notes them, tells the author to leave the
  passages as they are, and lets the claim pass find them on its own. The
  copy of the claim-pass brief it is given names no fault of the chapter it is
  reading (§1 step 11).
- **Before the readers**: `npm run build`; when it has ended, `npm run
  serve:public &`; and when the server prints its address,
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
  figure, or a new shortcode. Each prompt lists its reader's inputs in full,
  the answer shapes new to the chapter among them. None is told what the
  parent suspects or what another reader found.
- **Rulings round 2 gathers all of them**, in `$SP/rulings-N.M-r2.md`, one
  file per author, with what binds every page once in
  `$SP/rulings-r2-common.md`. **An author gets rounds, never one reader at a time**, and
  edits only its own page. The held body faults are ruled here, from two or
  more independent readings.
- **After rulings round 2, and after a later round that changes a display, every
  display is measured at 390 px on the built page**, with `node
  tools/build/wide-displays.mjs <route> …`, and the
  parent rules the list (`physics.md`, "Stems, closings, and displays"); it
  does not wait for a reader to see a cut.
- **The parent opens every `apfigure` of the run on the built page**, beside the
  source's drawing, before the solve.
- **An amendment to a decision is written into the run facts in the same
  hour**, naming the decision it replaces, and the fix check reads each
  amendment against the playbook rule it names.
- **An image two pages use** is described once: the second page's author
  copies the first's alt after the first's last round.
- **Rewritten hints, stems, Source notes, and footers are read once more** by
  a checker who wrote none of them (`$SP/fix-check.md`, report
  `$SP/fix-check-chNN.md`), before the solve.
- **A Source note the parent adds goes after a figure the paragraph points
  at, never between them, and links a section whose page exists** (both are
  lints).
- **A fix-check's proposals come as OLD and NEW text, each OLD found once**, so
  the parent applies them by script and re-verifies; two readers' clauses for
  one footer are read together afterward.
- **A page that fails `verify-section` on a form no other book has is not
  reworded to pass**: the author names the tool and the line, and the gate
  agent rules it.
- **`npm run verify:replay` before the solve.** A sound coincidence — a stem's
  7.2-km leg inside a drawing's allowance around 7.3 — is the parent's entry
  in `SOUND_COINCIDENCES`, with its reason, once the stem is final.
- **As soon as the stems are final, the Chapter Review page's (§3) among
  them, the parent reserves one number for each exercise that needs a
  register line**, in `$SP/errata-reserved.md` (number,
  page, element id, item, the line owed), first in the block and in the order
  of the pages, so that the `DISCLOSED_DEVIATIONS` lines go in before the block
  is drafted; the chapter's other faults are numbered after them.

### Before a ruling is sent

`docs/briefs/chemistry/run.md`, "Before a ruling is sent", binds, its chemical
cases aside: a decision that names a rule is written with the rule open; a
form, a stem, or a wording is tried with `npm run ruling:try`; one rule for
one cause, set against the page's other items; a cause is computed before it
is stated; a quotation is opened. Here also:

- **A note the parent words is read against the stem, the figure, and the keys
  of the items around it before it is sent.** **A Source note on a sum or a
  difference of vectors is read against every item on the greatest or smallest
  resultant.**
- **An example in a typing line, and a replacement item, are read against
  every key of the chapter before they are sent.** **So is every sentence and
  every Source note a ruling adds, against every key and `accept` of its page,
  numbers and expressions included**; `npm run ruling:try` lists them; keys that are a bare 0 to 4,
  "yes", or "no" are read by eye.
- **A ruling that gives a whole line to put in place of another is compared by
  `npm run ruling:try -- … --replace` with the line it replaces before it is sent**: what differs is what the
  ruling says it changes, and nothing else.
- **Where a datum is replaced, the source's result is worked from the source's own
  datum as well**, so that the note and the erratum say truly whether it followed
  from it.
- **A ruling's reason that names another page is opened on that page.** A note
  that links an example is read against the whole example.
- **A Source note that says "does not follow from the stem's data" is tested
  first** (`physics.md`, "The figures of a measured key").
- **A Source note or a stem that gives a stem's time a new reading names the
  direction of each passing**, and the velocity is computed at both ends of
  the interval: a thrown object passes every height below its top twice.
- **An allowance is ruled by a simulation or a computed route, and its reason
  is probed.** "So that the source's print still grades correct" was false for
  1.647π against 5.176.
- **A ruling on one item is set beside the like items of every page of the
  run.**

## 3. The Chapter Review page

The last page of a chapter: `chapter-review.md`, titled "Chapter N Review"
(`physics.md`, "The Chapter Review page"). It is authored after the sections'
second rulings round, since its problems lean on every section, and goes
through the same steps as a section: its values reading (made with the
chapter's, step 7), one author, a checker with a masked page, a rendered-page
reader, one reader for claims and consistency, and the chapter's blind solve.
The chapter's claim pass, consistency reader, and fix check have run before the
Review is written and do not read it. **Once the Review's checker has reported,
one Author-kind agent does the first two of those readings on the Review and the
landing page together** (`$SP/claim-pass.md` and `$SP/consistency.md`, report
`$SP/claims-chNN-review.md`).

- **The run facts** take the output of `python3 tools/source/physics-prep.py
  review <chapter>`, in the page's block (`# PAGE Chapter N Review
  (<module>)`), and the reading files are written again (§1 step 12). Its
  weight is one more than the source's numbered sections, whatever is written
  yet.
- **The author** gets `author.md` with §3a, the checker `checker.md` with §5a.
- **The landing** gains its last bullet of `## Sections` in the same change as
  the page, word for word: `- **Chapter Review** — the chapter’s key equations
  and its Additional and Challenge Problems.`, naming only the sets the
  chapter keys (lint `review-landing-bullet`). `npm run validate` refuses the
  page without the bullet and the bullet without the page.
- **The map** gains the page's row under `reviews`, not `sections`.
- **On the built site**, look at the page once: last in the chapter's sidebar
  list, "next" going to the next chapter or the Knowledge Check, and the
  equations table on a phone's width.

## 4. The blind solve

After the last page edit of the readings:

```sh
npm run solve:emit -- content/physical-sciences/physics-1/NN-<slug> --out $SP/solve/chNN --pages-out $SP/solve/chNN/pages
```

`solve:emit` takes one path; a run that adds sections to a solved chapter
keeps only the new pages' packets. ONE fresh Blind-solver agent,
prompt = "read `docs/briefs/physics/solve.md`; packets in
`$SP/solve/chNN`, masked pages in `$SP/solve/chNN/pages`; write
`$SP/solve/chNN/answers.json`", with the appendix pages it may open, if any.
Then

```sh
npm run solve:compare -- $SP/solve/chNN/answers.json content --out $SP/solve-results/chNN > $SP/solve/chNN/compare.log 2>&1
```

Every disagreement gets an `adjudicated` note. **Read every answer's `note`
and every `≈` row**, whatever the tally says: a figure-count disagreement is
reported as agreement, and here the solver's count of an angle or a magnitude
is the third reading of rules (a) to (e) in `physics.md`, "The figures of a
measured key". A stem it flags is reworded and solved again by a fresh solver.
A `selfcheck` has no packet: its model answer rests on the gate and the
checker. The mechanics of remaps are in
`docs/briefs/anatomy-physiology/run.md` §3.

**Edits after the solve** re-hash every item they touch, a hint included:
`node tools/verify/ledger-carry.mjs snapshot content >
$SP/ledger-before.json` before the first one, `plan` after the last
(`docs/briefs/chemistry/run.md`, "Edits after the solve"). **Before the
snapshot, rebuild the author results, merge them, then merge the solve
results** (the first three commands of `docs/briefs/anatomy-physiology/run.md`
§4 step 5, with the arguments of §5 step 6 below), or `plan` has nothing to
carry. The lints the readings asked for are written while the solve runs, with
no content edit, and measured on the whole book; their hits are fixed after the
solve's records are merged, from the snapshot, and the lints are turned on with
them fixed.

## 5. Close-out, in this order

Checklist steps go to Clerks, launched together once the edits that follow the
blind solve are in and the pages are stable: the
errata drafter, the pins, the history narrative. The parent reads back what a
Clerk wrote, and an Author-kind verifier recomputes every number of the errata
draft.

1. **Errata**, directly above the heading of `docs/openstax-errata.md` that
   reads `## Confirmed` and nothing more, where the newest block stands. The
   drafter works from the reserved numbers, `$SP/errata-reserved.md` (§2, "As
   soon as the stems are final"), and from the authors' lists of
   source faults, `$SP/source-faults/N.M.txt`. A corrected KEY has a `DISCLOSED_DEVIATIONS` line
   (`tools/verify/verify-source-keys.mjs`), a decisions entry
   (`data/openstax/reconciliation-decisions.json`, appended by a script that
   keeps the file's last byte), and an erratum; a corrected body claim, a
   decisions entry and an erratum; an alt, a typo, a figure off its labels, or
   a misrounding no item keys, an erratum only. **A key, or an example's
   rounded step, that differs only in figures has none of the three**
   (`physics.md`, "The figures of a measured key", has the test). The drafter
   starts after the solve's edits are in, and reports every footer that does
   not disclose what its erratum says.
2. `node tools/source/openstax-source.mjs build-map` again.
3. **Pins.** The corpus total and the book's count in "committed provenance
   maps all N local sections" (`tools/source/openstax-source.test.mjs`). The
   cover, `content/physical-sciences/physics-1/_index.md`: the chapter moves
   from "Planned contents" to `## Chapters`, under its unit. When the book's
   last section lands, the status flips to `complete` in every place
   `docs/subjects/life-sciences.md`, "Where the files go", lists.
   `docs/source/claim-pass-ledger.md` gains the chapter's row. The earlier
   pages' plain-text references to a section now on disk become links
   (`grep -rn 'Section N\.' content/physical-sciences/physics-1`), hints
   excepted.
4. **Links.** `node tools/build/check-external-links.mjs
   content/physical-sciences/physics-1 --register
   data/verification/external-links-physics-1.json` writes the book's own
   register.
5. `npm run source:history -- --output
   docs/source/openstax-upstream-history-audit.md`.
6. **Ledger.** `docs/briefs/anatomy-physiology/run.md` §4 step 5, with
   `--book physical-sciences/physics-1` for the rebuild and
   `content/physical-sciences/physics-1` for `ledger:provenance`. The Chapter
   Review's results are `<N>.review.json` in the same folder as the
   sections' `<N.M>.json` (the rebuild reads both names);
   a finished page the run edited has its records carried. Where the results
   were rebuilt and merged before a snapshot (§4), this step merges what `plan`
   carried and the results of every item solved again, prunes, and runs the
   provenance: a rebuild after the merges stops
   with "expected one page, found []".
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
11. **The next run.** Read the block table in `physics.md`, "Knowledge Checks": a
    chapter that closes a block is followed by that block's Knowledge Check
    (`docs/briefs/physics/kc-run.md`). **The footers of a block are read whole before its
    Knowledge Check**: one
    Author-kind reader per chapter on
    `docs/re-review/brief-footer-keys-reader.md`, told that no footer was
    reworded first and that every stated count is counted on the page.
12. **When the book's last chapter and last Knowledge Check have landed, the
    completion audit is run**: `docs/subjects/chemistry.md`, "Completion
    audit", with this book's blocks (`physics.md`, "Knowledge Checks"),
    `docs/briefs/physics/solve.md` for the cold solve, `--bundle
    university-physics-bundle` for the source check, and
    `content/physical-sciences/physics-1` with its register,
    `data/verification/external-links-physics-1.json`, for the links.
