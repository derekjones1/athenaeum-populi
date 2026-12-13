# Running a Chemistry chapter — the parent's recipe

This is the orchestrator's checklist for "author chapter N of Chemistry".
It is the one document the parent reads; the agents read the briefs beside
it. Rules live in the playbooks (`docs/subjects/chemistry.md`, and
`docs/subjects/chemistry-inherited.md` for what it takes from the core,
life-sciences, and math playbooks); this file says who
reads what, in what order, and restates no rule. The author and checker
briefs repeat the hint and leak rules on purpose, so a change to one of
those rules is made in the playbook AND in both briefs.

The kit descends from the Anatomy and Physiology kit
(`docs/briefs/anatomy-physiology/`), with two readings added: the
cross-page consistency reading, every chapter, and the rendered-page
reading, when a chapter renders a shape no earlier chapter did.

## 0. Shape, and why

**`docs/briefs/anatomy-physiology/run.md` §0 binds here unchanged** — read
it once: which model runs which agent is fixed in `AGENTS.md`; the parent's
context stays small (notes to `$SP/PARENT-NOTES.md`, long output to a file
and its tail read, ten-line agent reports); prompts are files; agents name
their helper files by unit; a rolling window of ten to twelve live agents;
a killed agent is resumed by `SendMessage` to its raw id, and a NEW session
cannot resume the old session's ids. Every other rule stands under the step
that triggers it.

- **The parent's notes live in `$SP/parent-only/PARENT-NOTES.md`**, with
  its list of suspected claims, and every reader's brief forbids the
  directory.
- **When other sessions are finishing fixes in the same tree, the run's
  prep is read-only until they are idle and their work is committed**
  (PDF pages, inventory, shapes, the keys run by the one method, the run
  facts in the scratchpad), and ONE session lands the combined tree: one
  prune, one full `npm test`, build, `check:build`, the browser suite,
  then the commits.
- **A chapter of shapes the book has not met may be authored in more
  than one run** — a few sections through the solve and the commit, then
  the rest with the earlier run's lessons in the briefs. Prep (media, PDF
  pages, inventory, shapes, probe) is done once for the whole chapter. The
  landing lists the sections on the site and says in one paragraph which
  are being written; it carries NO `authoring_status` (`build-map` refuses
  the key on a landing whose chapter has section pages), and the cover's
  entry says the same. The last run removes the paragraph. **The cut is at
  a section boundary: the first run is the smaller and holds the sections
  the rest lean on.** The paragraph, as chapter 15's read: "The chapter’s
  remaining section, Coupled Equilibria, is being written and will appear
  here when it is finished and verified."
- **A small run drops agents, not care**; the parent does the dropped
  work and still makes each ruling with its rule open.

  | The run | Drops |
  |---|---|
  | one section | the Clerks for facts, landing line, and pins |
  | two sections, six or so numeric keys | the values agent, the run-facts Clerk, the landing Clerk |
  | two sections of prose, no new shape | the rendered-page reader (the parent reads three tiles); the Clerks left are the errata drafter and the pins |
  | two or three sections with new shapes | nothing |
- **An agent that reports in seconds, in one word, or a rulings round in
  under a minute is read on disk** before its output is used or the next
  reader is launched.
- **A run paused at a usage limit resumes its agents by `SendMessage`
  after the reset**; an agent that had written nothing is resumed the same
  way, not replaced. An author killed by a 429 mid-round resumes from its
  own transcript: the message re-sends nothing — not the brief, not the
  rulings — and asks for the report (chapter 19). Tell every reader "append after each page" in the
  launch prompt as well as the brief.
- **macOS has no `timeout` command**: "every command gets a wall-clock
  limit" in a prompt says how (`perl -e 'alarm N; exec @ARGV' …`, or the
  tool's own limit).
- **Port 1315 may be held by a server this session did not start**: serve
  on another (`PORT=1325 npm run serve:public`, `SHOT_BASE=http://localhost:1325`)
  and leave the other alone.
- **The parent adds the exercise counts on a calculator, not in its
  head**, and a count that disagrees with a tool's (the Clerk's element
  count against `chemistry-prep.py`, the shapes tool, or a gate) is the
  tool's defect until shown otherwise.

## 1. Before the wave

`SP` is this session's scratchpad. Never a git command from an agent — say
"not even a read-only one" in every prompt; the parent runs them.

1. **Baseline.** `npm test > $SP/test-baseline.log 2>&1; tail -3 …` on the
   tree as it stands. Note HEAD and the last erratum number in
   PARENT-NOTES (`grep -n '^### [0-9]' docs/openstax-errata.md | sort -t' ' -k2 -n | tail -1`;
   the file is gitignored and never shows in `git status`).
2. **Media.** `npm run source:media -- --book chemistry --chapter N
   --dry-run`, then without `--dry-run`. Every upstream image is a JPEG, so
   the manifest's `kind` reads `photo` for all of them and the author sets
   it from the picture. The manifest records the source's `scaled-down`
   class; nothing is written on the page for it. A table printed as an
   image that carries the class takes `"unscaled": "<why>"` in its manifest
   entry instead (playbook, "Figures"); the gate agent or the rendered-page
   reader names such a table, and the parent sets the field.
3. **PDF pages.** Find the chapter's PDF index range with `pdftotext`
   (printed folio = index − 14 held for chapter 1; re-check), then
   `pdftoppm -f A -l B -r 110 -png sources/chemistry-2e_-_WEB.pdf $SP/pdf/chNN/p`.
   The
   chapter's end matter is pooled after its last section (Key Terms,
   Key Equations, Summary, Exercises numbered through the chapter); the
   answer key is at the back of the book (open its LAST page: a chapter's
   answers end on the page where the next chapter's begin), rendered as `key-NNNN.png`
   (the run facts carry this chapter's indexes). **Every module was corrected upstream after
   the PDF was made**: where they differ, the CNXML is the text.
   - **The PDF range is checked as INDEXES, to the last exercise page; the
     answer-key range to its LAST page; a section's range to its body's LAST
     page, which is the next section's first**. `ls` the last page and open it before the wave, and give each
     author the shared page.
4. **Extraction** (`tools/source/chemistry-prep.py`):
   `inventory N > $SP/chN-inventory.txt` (per module: objectives, keyed and
   unkeyed exercises, Check Your Learning, figures, tables, feature boxes)
   and, per module, `keys <moduleId> > $SP/keys-N.M.txt`. Then
   `node tools/source/chemistry-shapes.mjs N > $SP/chN-shapes.txt` (add
   `--list` for every keyed unit and the rows it calls for): each section's keyed answers by shape, with the
   component the playbook's table gives it, and a FLAG on every keyed
   formula the grader cannot read and every keyed equation that does not
   balance. A flag is a source defect or a shape the forms do not take;
   the parent rules on each in the run facts before the wave. After the
   flags the tool prints NOTES — the units whose structure the page must
   shape for the source gates. Each note is
   copied into the run facts with what the author does about it. The printed
   exercise number is the module's own number plus the count of exercises
   in the modules before it; put the offsets in the run facts.
5. **Landing page** `content/physical-sciences/chemistry/NN-<slug>/_index.md`
   from the intro module, in final form — a Clerk drafts it from chapter
   1's landing as the exemplar; the parent views the splash image at its
   largest vendored width and writes the alt itself. Then
   `npm run kc -- weights content/physical-sciences/chemistry --write`:
   the appendices folder always takes the book's last weight, so a new
   chapter moves it.
6. **Run facts** — copy `run-facts-template.md` to `$SP/run-facts.md`. A
   Clerk fills the facts from the inventory and the raw CNXML (every count
   an element count); the parent writes the decisions, each naming the
   playbook rule it applies, checked as a ruling is (§2). A shape the
   playbook already fixes is not re-decided. Decisions the parent should
   expect to make: any keyed-answer
   shape the playbook's "Exercises" table lacks; a key whose word is not
   one of the stem's own set (2.6 asks "ionic or covalent" and answers
   "molecular"); a simulation exercise; a datum a stem assumes. **Every
   keyed-answer shape that is new to the book is probed through the source
   gates before the wave** (step 6a). Every numeric key's figures and
   sign come from `node tools/source/chemistry-shapes.mjs <chapter>
   --figures`; the Clerk pastes its section into the facts ("The run facts screen
   EVERY numeric key", below). The facts
   also list **every appendix the chapter's modules link**
   (`grep -oE 'document="m688(59|6[0-9]|7[01])"'` over the modules;
   `m68859` is Appendix A … `m68871` Appendix M — the bare `m688[5-7][0-9]`
   also matches seven chapter 21 modules) with the page's site path, since
   an appendix reference is a link (playbook, page skeleton rule 9) — and
   **every place the content NEEDS an appendix without linking it**: a stem
   or example whose own words send the learner to an appendix's table on a
   page that does not show it ("Using the periodic table, …" on a page with
   none), an exercise whose data are in an appendix table
   (`grep -n -i 'periodic table\|appendix'` over the keys files is the
   first pass; the parent reads the hits). Those are linked too, and the
   facts name the section, the phrase, and the appendix path for each.
   **Appendix A is the exception**: the periodic table is a
   control on every page (playbook, the paragraph that begins "The
   periodic table is on every page of the book"), so an item that needs
   only its data — an atomic mass, a molar mass, an element for an atomic
   number — and names no table is NOT listed and gets nothing added. The
   source's own words about the table are still listed and linked. For a
   link to a table appendix (C–M) the author adds nothing (playbook,
   "Appendices").
   The facts list **every reference to another section** too: the
   modules' links to other modules
   (`grep -oE 'document="m[0-9]+"'`, less the appendices) and to another
   module's figure, table, or example, with the site path of each target —
   every section page on disk, and the paths this chapter's pages will
   have, since a section links a sibling written in the same wave. A
   reference to a section is a link (playbook, page skeleton rule 9); a
   target the book has not reached is plain text, and the run that writes
   that page links what points to it (`grep -rn 'Section N\.' content/physical-sciences/chemistry`
   at close-out).
   - **A values agent runs before the run facts are written** (Author kind;
     a constants file and one per section; an author reads its own): every key, example number, and constant by the one method,
     each stem datum beside the appendix that prints it, every cell of a
     computed table worked unrounded, a proposed ruling for every flagged
     row of the figure screen, every route for each Appendix G key, and
     each equilibrium constant at both 298 and 298.15 K. Its proposals are
     not rulings: the run facts say which stand.
   - **The table's values are computed before the wave, by the one method,
     and the parent's own table is recomputed so before it is sent**: every mass-dependent key AND
     every body number downstream of an atomic mass, each molar mass by
     `node tools/verify/molar-mass.mjs "<formula>"` (playbook "Numeric keys",
     "A numeric key is what this book's own data give: one data set, one
     right answer"). The run facts list each value as this book's periodic
     table gives it, with the source's print beside it where the two differ,
     and the list goes to the authors with the run facts.
   - **Every numeric key is run, not read, before the run facts are
     written, and run-fact values are written with two digits beyond the
     key's**, so a double rounding shows ("269.5 → 270" hid 269.46 by one route
     and 269.64 by the other).
   - **A "moved" example result is re-run from the source's OWN printed
     numbers before the run facts say why it moved** (the source's own
     2.70 × 10⁵ m² s⁻² gives 9.5's 520 m/s). A key
     called unreachable is first tried with what stays in solution (15.1:
     3.99 kg).
   - **The run facts list every CONSTANT a key uses, not only the ones the
     page states** (6.1's Avogadro's number), and each stated constant is set
     against Appendix D before the wave. A decision "as on page X" is made
     with page X open for what X itself prints (17.7 prints Faraday's
     constant, so its items link no appendix; 18.2 does not).
   - **A stem that asks two things and a source that answers one** is
     ruled with "Keyed only" open: the unanswered ask is not graded.
   - **The run facts screen EVERY numeric key for its figure count and its
     sign against the question's verb before the wave**, not a list of
     candidates from a first read. The screen is `node
     tools/source/chemistry-shapes.mjs <chapter> --figures`, and the parent
     rules on every row it flags:
     - the screen reads Celsius digits: the parent converts every
       temperature to kelvin before ruling on its rows (−196 °C is 77 K, two
       figures);
     - a row whose key comes from a DIFFERENCE is ruled by the difference's
       last place, not by counting the digits of the result: subtract first,
       with the data's decimal places written beside each number (1.00 −
       0.625 is 0.38, two figures);
     - a stem with two data for one quantity is checked for whether they
       agree (9.1's 29.97 in. Hg beside 1013.9 mbar): the screen shows one.
   - **A key that depends on a table of values is re-derived from the
     page's own table before the wave** — comparisons, orderings, polarity —
     ties included; the run facts list each key the table decides against
     the source and each it ties. **A source key that does not follow from
     the module's table is recomputed from the table's `summary` attribute
     before it is called an arithmetic slip** (16.3: −120.6 from the
     summary's older values).
   - **A module whose keys split between two readings of one datum is a
     decision for Derek before the wave**, asked while the gate agent is
     still building forms (water's 0.0 and 100.0 °C: three keys at tenths,
     four exact). The values agent sets every key that shares the cause side
     by side; the parent does not rule a split by picking the larger group.
   - **An appendix whose value an example fetches is read for that value
     before the wave, and an appendix row a reader leans on is set beside its
     sister appendix** (ΔG°f against Appendix J's K_sp). A corrected appendix
     cell is a `deviations` entry in `tools/verify/verify-source-tables.mjs`,
     a Source note under the table that cites an authority, and an erratum;
     a row that fails is not cited in a Source note but listed for the
     appendix's own correction.
   - **The errata log is grepped for the run's module ids before the run
     facts are written** (`grep -n 'm688NN' docs/openstax-errata.md`): an
     earlier erratum can name this module as carrying the defect it fixed
     elsewhere (3496 corrected Appendix L and said 17.3's table printed
     the same +0.558).
   - **A figure the page calls "to scale" is read against the page's own
     table before a ruling leans on it**, and the ruling says which is the
     authority for what (10.4's carbon dioxide diagram for a reading off it;
     the module's table for its critical point).
   - **A source ANSWER IMAGE is opened by the parent before the wave**, with
     the images inside exercise stems.
   - **A lead-in that says "there may be more than one correct answer" is
     read part by part against the module's body before the facts split
     it**: a part whose reactants the body gives a second product is
     `open-equation`, whatever the source's one answer (18.8's P₄ + F₂).
   - **An exemplar the facts name by page and stem is found on that page
     before the facts go out** (18.8–18.9: an oxidation-state item placed
     on 18.7 that is 18.4's), and **a row the facts copy from the shapes
     tool is read against the "Exercises" table for a narrower row** ("Which
     is the stronger acid, A or B? Why?" is `choice-with-reason`, not
     `explanation`).
   - **The parent measures every graph-reading key on the largest image before
     ruling it** (pixels: the axis's ticks give the scale, the stroke's two
     edges the value) and works the same point from the figure's labeled
     points or table; playbook "Graph readings" says which of the two is the
     key.
6a. **Gate probe.** `node tools/source/chemistry-gate-probe.mjs N >
   $SP/chN-probe.txt`. The probe builds one item per keyed unit — the
   source's own stem, the source's own answer as its key — and puts it to
   both source gates. Every line it prints
   is ruled on in the run facts before the wave:
   - `key not confirmed` — a source defect (2.7's "AIF₃"), or an answer
     that is not the shape `chemistry-shapes` read (a label before a
     drawing, a cell diagram): say which, and the item's form;
   - `read as another` — two keyed exercises with one stem, word for
     word (the difference was a figure or a cross-reference): the
     page's two items must differ by the data each restates, and the
     facts say how;
   - `not seen`, `not covered`, `unkeyed read as rendered` — a gate to
     fix, with a test, before the wave.
   For every shape new to the book, and for a shape the playbook's table
   shapes in a way the probe does not build (two items for one answer, a
   signed charge, lettered parts that are only the units of one sentence —
   21.6's tritium items passed the probe and failed coverage on the page), add one hand-built item with the page's real stem — the
   link, the closing sentence: `judgeKeyedUnit(item, keyedUnits(xml))`,
   right key and wrong key. `verify-section` does not run the gates, so
   the parent first sees a gate failure after `build-map`.
   - **The automatic gate probe is not the probe.** An agent builds the
     hand-built items above before the wave. A part
     that is corrected is probed with its deviation filed, since "stale
     entry" is how a missed binding reads. **The probe's finding can be the
     probe's own defect**: the gate agent reads the CNXML before the parent
     rules.
   - **A shape no form reads is settled at the gate probe (step 6a) of the
     first chapter that meets it, before any such item is keyed** (chapter
     14's logarithms: `decimal-places:<n>`); a nuclear equation with both
     numbers on every nuclide has its form (chapter 21: `answerForm="nuclear"`,
     playbook "Nuclear equations"), as a condensed structural formula with
     its bonds drawn has (chapter 20). Until then such an item is
     a `selfcheck` (playbook "Formulas and equations", "Not read by these
     forms"). **An old row on a new source layout is probed too**: one real
     item per row the section's reading list names, through the real gate.
   - **A new answer form is built before the wave by one Author-kind agent
     from a written specification** (the forms, what is free, each message,
     the closing sentence, every caller), and the same agent is resumed for
     each gate finding as pages land. **After its second round a fresh agent takes over** from a
     written list of the open findings. **Its own change is re-run on the whole corpus each time**,
     and an edit to a shared file leaves it loadable while authors are live.
   - **A grader change is retested against every caller of the function it
     touches** (`chemCanon` is read by the Knowledge Check sources gate): run
     `tools/source`, `tools/verify`, `tools/lib`, and `tools/lint` tests, not
     only the grader's. **It is probed on the cases beside it, and the
     playbook's worked tables are its test** (`tools/build/documentation.test.mjs`
     reads every row).
   - **`verify:typed` types what a learner types, so a new answer shape is
     given its writings in `tools/build/typed-keys.mjs` before the close-out
     run is believed.** It takes a route filter ("06-electronic"), not a
     content path, and reads `BASE_URL`, not `PORT`.
   - **The gate agent's forms files go to the authors** (`engine-forms/`):
     each decided shape as ONE passing item, never the page whole; a
     count fill-in carries its `answerDisplay`, the bare digit (playbook
     "`answerDisplay`"), and a number field holds no second question of
     its stem (playbook "Hints", "a number field stops at its part's first
     question") — chapter 19's forms files did both, and a form the gates
     pass was not thereby right;
     an author who departs from one
     runs `engine-gate.mjs` read-only on the page. **A forms file that
     departs from a playbook rule says so and why**, and the parent reads
     each forms file against "Notation", "Stems", "Hints", and its shapes' rows before the
     authors get it: a form that passes the gates is not thereby right.
   - **Every distractor of a math choice is tested for being TRUE**: the
     parent works each distractor as an equation before the forms file goes
     to the author (a chain of rate expressions with every sign exchanged is
     the key times −1).
7. Copy the briefs unchanged to `$SP/` (`author.md`, `checker.md`,
   `claim-pass.md`, `consistency.md`, `render-reader.md`, `fix-check.md`). A run-specific
   correction to a brief is an edit to the repo copy, then the scratchpad
   copy — never a fork.

## 2. The wave

One Author per section, launched together, each prompt three lines: section
number, module id, output path, PDF page range, "read `$SP/author.md`
first". Chapter 1's finished pages are the exemplar: 1.6 for a numeric
page, 1.2 for a page of classification and added recall items; and where
the chapter keys the shape, one chapter 2 ITEM each, named in the run
facts by page and stem — a formula `textin` under an image-only part
(2.4), a name `textin` (2.7), items held in a `followup` (2.6). The
author reads only those items of a chapter 2 page (`author.md` §1).

- **As each author reports**, launch its checker (Author kind; prompt = the
  page path + "read `$SP/checker.md`"; never name the author's report).
  The checker recomputes every mass-dependent number on the page — keys
  and body alike, moved or not — without the author's notes: the author's
  rework is not the check. Checker defects go back to the page's author by
  `SendMessage`. **A returning checker is measured before its report is
  used** (`npm run reader:measure -- <subagents folder> --coverage
  docs/subjects/chemistry.md --through Notation --require Checker`) and
  resumed with the required ranges it left unread. **A returning author
  is measured the same way** (`--require Author`), before its checker's
  findings go back to it.
- **As soon as the first author reports — before its checker is
  launched** (an unmapped page passes `source:diff` and both gates
  vacuously, the checker then builds an overlay to read it, and the gate
  agent's reader script, `gate-reader`, which the checker runs for its own
  gate reading, cannot see the module: chapter 19) — and
  again after each,
  `node tools/source/openstax-source.mjs build-map`, then both source
  gates on the page: `verify:source-coverage`
  and `verify:source-keys` skip a chapter with no map rows, and a checker's
  `npm run source:diff` skips a page the map lacks.
  - **The parent runs both source gates on each page as it lands** —
    `build-map`, then `npm run verify:source-keys` and
    `verify:source-coverage` — not after the last author, so a gate that
    must be taught a form is taught it, with a test, while the authors are
    still working.
  - **The source-keys gate reads a correction in a model answer**, down
    to a single letter, a state symbol, or the words added beside a
    drawing: an undisclosed
    change FAILS, and a filed entry the page no longer needs is stale.
    **An addition to a self-check's model answer goes through the real gate
    before it is kept**: an addition is disclosed, not trimmed. The checker
    reads each added sentence `--verbose` lists (`checker.md` §3).
  - **A model answer in the Sample-answer form is put through the keys
    gate after every rewording of its opening sentence**: the gate reads
    the source's sample carried whole only where it knows the source's
    hedge ("Answers will vary.", "There are many possible answers
    including:"), and otherwise counts the opening sentence against the
    answer (18.10 printed 97).
  - **The keys gate is re-run after any round that rewrites a model
    answer in another notation** (Unicode to `\ce` math): a corrected
    equation the gate read as `diverges` passed unseen after the rewrite
    (18.1's nine compounds).
  - **An item that names a marked atom in words is read by the parent
    against the marked symbol**: `verify:source-keys`
    does not hold a value to its atom (the playbook's `marked-atoms` row).
  - **The browser tests that a kit note says "this chapter moves to a real
    item" are moved as soon as the pages verify, not at close-out.**
- **When the checker fixes are in**, launch together: the **claim pass**
  (one Author-kind agent for the chapter, the pages and the landing with
  their module ids, "read `$SP/claim-pass.md`", report
  `$SP/claims-chNN.md`); and the **consistency reader** (one Author-kind
  agent, "read `$SP/consistency.md`", the chapter directory, the inventory,
  and the previous chapter's pages for the forms to match, report
  `$SP/consistency-chNN.md` — never `$SP/consistency.md`, which is the
  brief). Do not tell the claim pass what the parent already
  suspects; compare afterwards.
  - **The site is built once before the first reading is launched**, not
    first for the tiles: `verify-section` passes a page the build refuses.
  - **An example a sentence gives for a MECHANISM is checked against the
    mechanism, not only against its class** (claim pass): calcium carbonate
    is insoluble, and not because its dissolution is endothermic. Where the
    claim is energetic, the reader computes it from Appendix G and opens an
    outside value.
- **The rendered-page reading** runs for a chapter that renders a shape no
  earlier chapter did — the first Lewis structures, the first table
  transcribed from an image, a new shortcode use.
  `npm run build && npm run serve:public &`, then
  `node tools/build/screenshot-tiles.mjs $SP/render <route> …` (it exits
  non-zero if a page raised a KaTeX or page error); one Author-kind reader
  per one or two sections, about sixteen tiles each (a section with more
  takes two readers), "read
  `$SP/render-reader.md`", with the section's PDF range, report
  `$SP/render-N.M.md` (the first section it reads). What it finds that
  a test can hold becomes a test.
  - **A finding the rendered-page readers share about a grader message
    or a typing guide goes to the gate agent, not the authors**: the
    message is the grader's, and an author cannot change it (chapter 19's
    readers on the bracket fields' guide).
  - **A question string is looked at rendered**: the tiles are the only
    reading of what `mathtext` makes of a string (`$P$-$V$` in a stem was an
    empty bullet). **A rendered-page reader's "clean" is spot-checked on one
    tile**, and the readers compare the page's displays with the print's
    cancel strokes.
- **The parent rules on the three reports in one round** — a rulings file
  (`$SP/rulings.md`: general rulings, then a list per page), each ruling
  checked as "Before a ruling is sent" says, sent to the page's author. A
  ruling that overturns an earlier one says so. A parent ruling that a
  source key stands is provisional until the claim pass, the consistency
  reader, and the solver have read the module. **A Source note prints no
  outside citation the parent has not seen quoted**: the claim pass
  quotes the words it read (its brief says so), and a citation that comes
  with no quotation is opened by the parent or left out of the note.
  A reason the parent gives from memory ("earlier editions print…") is
  checked the same way before it goes into a ruling or an erratum.
  **Every fact a ruling's Source note states outside its quotation marks
  — a year, a place, who sold what — is read in the saved file too**
  (18.4: the parent's "sold from 2018" stood beside a quotation of a page
  that gives only the year a collaboration began; the fix check caught it).
  - **A reader's finding "from memory" is not a correction, and "kept as
    printed" is not where it ends.** It goes to a second reader who greps
    the book's own later chapters first (one grep of the pinned checkout),
    then opens a public agency or a paper with a DOI; a PDF the fetch tool
    cannot read is read with `mdimport` from the saved file. The parent
    reads each saved page, and opens a source for every such finding before
    close-out. Only a claim no source could be found for goes to "Reviewed
    and not errata".
  - **A source page the parent cannot open is saved to `$SP/fetch/` by the
    reader that opened it, with its address**; the parent reads the file,
    then opens the address itself.
  - **An added recall item's key is read against the BODY headings and every
    hint on the page**, not only the objective headings the lint reads
    ("catalyst" under "The Presence of a Catalyst").
  - **A lettered part that needs an earlier part's GIVEN data is checked by
    reading each item alone**; no gate holds it (playbook: a part restates
    that part's given data).
  - **Where a caption contrasts two panels, the alt says what differs between
    them in the image** (the wave-addition figure draws its two cases
    alike). **A round that rewrites alts reopens the images, or a reader
    does**: one Author-kind verifier, every figure, appended in batches.
  - **A footer-audit question about an image is answered with the image
    open**: say "re-open the image and quote what you see" and read the tool
    count of the reply.
- **Rewritten hints and replaced items are read once more** by a checker
  that did not write them (one Author-kind agent for the chapter, "read
  `$SP/fix-check.md`", report `$SP/fix-check-chNN.md`; it proposes exact
  old→new text), before the solve.
  - **A ruling that adds an `accept` member is read against the answer
    form's row first** (18.11: the parent ruled "phosphorus(V) bromide" in,
    the `name` row takes a second name only where the module prints it for
    that compound, and the checker and the consistency reader both
    reported it; the ruling was withdrawn).
  - **The fix check's accepted old→new text is applied by the parent**, ledger
    snapshot first, **and a parent who edits an item files its record**:
    `rebuild-ledger-results.py` then stops ("N stale — map by hand"); drop
    the stale hashes from the authors' results and add a parent results file
    for the re-hashed items.
- **`npm run verify:replay` before the solve**: an item whose stem prints
  its key by the definition it tests (a proton count beside the atomic
  number; a formula that is its own empirical formula) is recorded in
  `SOUND_COINCIDENCES` with its reason once its stem is final.

All of this is before the blind solve, so the solve reads the pages that
ship.

### Before a ruling is sent

- **A checker finding that needs a ruling, not a fix, comes to the
  parent**, who rules it with the rule open and sends the author the
  ruling. **Where two readers disagree the parent rules from the source
  and the playbook**; neither reader's word is the tiebreak.
- **While a decision of Derek's is open the page carries the recommended
  form**, and the history's "For Derek" item says how to take the other
  side.
- **Each new page is measured at phone width before the readings**: at
  390 px the document's `scrollWidth` is no greater than its
  `clientWidth`.
- **A ruling that asks for a FORM, changes a stem, moves an item, or
  fixes a WORDING is tried with `npm run ruling:try` before it is sent, by
  the gate agent or a Clerk, and its output goes under the ruling in the
  rulings file** — never by the parent, whose context the trial would
  fill, and never from memory: the item as ruled through `verify-section`
  and both source gates on its real page, set beside the page's other
  items of its shape; `--wording` counts a form across the book and
  `--errata` greps the errata log (an `accept` member can be a word the
  book's own erratum calls a misprint). A new failure, a second form for
  one shape, or a wording the book writes otherwise is settled before the
  ruling goes. **`lintLeaks` alone is no trial**: `verify-section`'s
  other lints refuse what it passes (an equation `accept` at another
  scale; a closing that names a fraction). **A lint written during the run is run against the ruling
  it enforces before either is sent**: a new lint can require a sentence
  an older lint refuses.
- **A decision that names a playbook rule is written with the rule open**,
  and a source's markup or another page with that open too:
  - a decision that prints a stem: "Stems", "Notation", and the shape's row open (a lone
    formula in a stem is Unicode, not `$\ce{…}$`);
  - a decision that names the source's markup (bold or underline, a colon,
    a closing period): the CNXML open;
  - a ruling that gives an exercise "the form of page X": page X open;
  - a ruling that states a FORM for worked steps: "A worked example never
    reuses a value it has rounded" open, and it goes no further than the
    rule;
  - a decision that makes a source-keyed item a `multiplechoice`:
    "Multiple choice stays open" open. A new row — its shape in the "Exercises" table
    and its rules under "Shape rows" — is Derek's to approve, and so is a
    new form section; either is read on demand (`consolidate.md`,
    close-out step 3).
- **One rule for one cause**: a token ruling made for one item is checked
  against every item with the same cause, and a token is tested for what
  else it grades right before it is sent —
  - a `last-digit` exception is set beside the page's other items on the
    same table (decision 8's `0` beside exercise 16's `1`);
  - a token table is run through `verify:replay`: a `last-digit:1` on a
    key one unit from a datum of its own stem (1.08 beside a density of
    1.09) grades the stem's number right, and a `last-digit` can take the
    reading the closing sentence rules out.
- **A ruling that corrects a key waits for the consistency reader**, who
  sets the item beside the module's other exercises (3.59's "wrong" key
  was the next exercise's given datum). **A ruling that corrects a body
  claim waits for the claim pass**, even where the page's own numbers
  contradict the claim (15.3's "ten million times greater"). A ruling
  made earlier is sent marked provisional, and says what would overturn it.
- **A ruling that corrects a key or a model answer has its
  `DISCLOSED_DEVIATIONS` line drafted before it is sent**, in a scratch
  register (the tests refuse an entry whose page, note, or erratum is
  missing), and says the real gate reads "diverges" until close-out: an
  author whose gate refuses a ruling will, rightly, revert it. Pages are
  read through the gate agent's reader script; the lines go in after the
  errata.
- **The errata numbers a deviation entry cites are reserved in the
  parent's notes as they are filed**, and the drafter numbers the rest
  after them.
- **A link ruled into a stem is opened by the parent** (the landing's
  caption answered the balloon exercise's part (b)), **and a decision
  that adds one is tried with `ruling:try --module` before the wave**
  (21.2's printed 17 linked the section whose Check Your Learning keys
  the same answers; lint `stem-link-prints-key` refused it after the
  page was written).
- **A figure reading that corrects one part's key is made on every
  sibling part first**: a figure too coarse to give the other parts
  their keys cannot be the reason for one (21.1's band of stability:
  the blue trail read mark by mark makes calcium-40 "no"; ²⁰⁴Bi's key
  stood on the IAEA's half-life instead).
- **An arithmetic cause stated in a decision is computed before it is
  written** (21.1: "7.810 is 148.4 ÷ 19" — it is 7.811), and a Source
  note states no cause the parent has not computed.
- **A key raised to the figure count its data give is checked for a datum
  the stem leaves to the learner**: at the source's fewer figures every
  reasonable choice gave one answer, and at the data's count they part
  (21.1's hydrogen nucleus: one proton's 1.0073 amu against the worked
  example's mass number × amu, 5.96 against 5.92 × 10¹⁷; the blind solve
  found it, and the stem now names the mass).
- **The landing is a page of the chapter**: every general ruling of the
  rulings round is applied to it by the parent, who wrote it.
- **Stem data that are not the substance's real value are found by the
  claim pass, not the checker**: the parent expects them and rules by
  playbook "Source defects", "A stem datum that is physically off is not
  changed".
- **A ruling that writes or changes a hint is checked against the family
  rule before it is sent** (playbook "Hints", "The parts of one exercise
  are a family"): the new hint is set beside every other member's, and a
  member whose hint would differ is a tell (chapter 19).
- **A hint is read against what it points at, for THIS item**, by the
  checker, by the parent when it rules, and by the fix check:
  - a hint that names a body passage or a figure, against what that
    passage or figure says of this item's species — and a ruling that
    points a hint at a passage is checked first for whether the passage
    works the item's own question (18.6: the parent sent (a) to the
    passage that prints its key, and the author refused it by the rule);
  - a hint that points at a figure, with the figure as the learner has it
    at that item (10.4's carbon diagram is unlabeled until the drawing
    parts that follow);
  - a hint shared by the parts of an exercise, against the part whose
    answer the page does not teach (11.1's first force-name item is keyed
    to an attraction Section 11.2 defines).
- **The parent opens every quotation a Source note prints, and every
  outside page it cites**, whatever the claim pass says it opened; an attribution is
  copied from the saved file. No words seen, no
  quotation marks — paraphrase or leave it out; where a site refuses the
  parent's own request, the note quotes nothing. **Each clause a citation
  covers is read against the saved passage**: a clause the passage states
  otherwise (a symbol it draws another way) says so or loses the citation.
- **A Source note the parent words is read before it is sent**: as the
  learner meets it (playbook "Source defects": it says that the answer
  differs, never what the corrected fact is); against the page's own
  numbers; and, beside an unanswered self-check, for its answer like any
  other text.
- **A linked address with parentheses in it is percent-encoded** (`%28`,
  `%29`): `check:external-links` read 18.7's LibreTexts address as dead
  until it was.
- **A Source note copied from another item's is re-read against its own
  item**: "does not follow from the stem's data" was true where it was
  written and false where it was pasted.
- **A value no single source replaces is kept as printed with a Source
  note** that prints only a number the parent has opened.
- **A sentence about how a page looks is written after looking**
  (measure a line before writing that it fits at phone width).

## 3. The blind solve

```sh
npm run solve:emit -- content/physical-sciences/chemistry/NN-<slug> --out $SP/solve/chNN --pages-out $SP/solve/chNN/pages
```

`solve:emit` takes ONE path: for a run that adds sections to a chapter
already solved, emit the chapter folder and keep only the new pages'
packets and masked pages (21.5–21.6).

ONE fresh Blind-solver agent (`model: "fable"`), prompt = "read
`docs/briefs/chemistry/solve.md`; packets in `$SP/solve/chNN`, masked pages
in `$SP/solve/chNN/pages`; write `$SP/solve/chNN/answers.json`". The
masked pages print no atomic masses, so the brief lets the solver read
the appendix pages (`content/physical-sciences/chemistry/appendices/`,
which carry no items) and nothing else under `content/`. Then

```sh
npm run solve:compare -- $SP/solve/chNN/answers.json content --out $SP/solve-results/chNN > $SP/solve/chNN/compare.log 2>&1
```

Every disagreement gets an `adjudicated` note. **Read every `≈` row** of
the log too — an answer that agrees only inside the item's `last-digit`
allowance — against the table by the one method: the grader cannot tell a
route's rounding from a key left on other data (playbook "Numeric keys",
"The author's rework is not the check"). `solve:compare` reports a
figure-count disagreement as agreement (an answer one figure short
"agrees as far as it goes"), and on this book the solver's
most useful disagreements are about FORM: a `sig-figs:<n>` its own count of
the data does not reach, a stem that does not say what place to enter, a
unit item that does not say "no prefix added". So read every answer's
`note`, whatever the tally says. **The parent grades each answer the
solver calls also defensible by putting it through `solve:compare` in a
copy of the answers file.** **The solver's `unsure` items on
predicted-products equations are the test of the playbook's rule that such
an equation has ONE balanced answer the stem determines**: each is
adjudicated by writing a second balanced answer the stem allows and
grading it; one the stem does not rule out is a closing to fix, not a
solver's slip (chapter 19). A stem clarified after the solve is re-solved
(one-item packets) or carried (below). `docs/briefs/anatomy-physiology/run.md`
§3 has the mechanics of remaps and one-item answers files.

**What the solve does not read, and who does.** The solver answers the
auto-graded items; a `selfcheck` has no packet, and its model answer is
held to the source by `verify:source-keys` and read by the checker alone.
A figure-bound item is answered from the PICTURE (`solve.md`), not from
its alt. The source-keys gate confirms a
`fillin` when its answer segment prints the keyed number; where the
segment names several ("3 protons, 3 electrons, 4 neutrons") it holds the
item to the number its closing sentence asks for by name, so that sentence
names one ("Enter the number of neutrons."). A drawing answer is held to
its picture: the `selfcheck` must show the source's image, and the words
under it are the checker's.

### Edits after the solve

- **Every edit to an item re-hashes it — a hint-only edit included.**
  Before any round of edits that follows the blind solve, take
  `node tools/verify/ledger-carry.mjs snapshot content > $SP/ledger-before.json`;
  after it, `ledger-carry.mjs plan` carries what the solver's answer still
  covers and lists what must be re-solved. **Merge the
  run's author results and solve results first**: `plan` carries ledger
  records, and before the merge the run's items have none.
- **Fixers are told which edits change a hash honestly**: "list every item
  you touched, hint-only ones too".
- **A key the solve changes is carried to its new hash only when the stem
  is byte-for-byte unchanged**; say so in the record's note.
- **Re-hashed items `ledger-carry plan` refuses are carried by a script
  that asserts what did not change.** `plan` carries hint, accept, and form
  edits only. A lint sweep's items assert the question and the key byte for
  byte; an `answerDisplay` or a model answer's spacing is carried by hand
  from the snapshot. A sweep that restores a sentence to a choice's stem
  asserts the key and options byte for byte and the old question's
  sentences all present in the new. A self-check whose question changed takes a parent record that
  carries the old note.
- **A key ruled after the blind solve has its figure count read again
  against the solver's note**, not by the parent alone (playbook "Numeric
  keys", "Figure counts of a key").

### Lints the readings asked for

- **A new lint or test file's name is taken after `ls` of its directory**
  (18.10: the brief named `chemistry-ch18.mjs`, which existed).
- **The lints the readings ask for are written while the solve runs** (no
  content edits), **measured on the whole book, and turned on with their
  hits fixed in the same run** — swept after the solve's records are
  merged, from a snapshot — or, only for a hit that is Derek's to decide,
  left off with the count in the playbook's open list; never an exemption
  list. A stricter check found in a book
  goes on for that book.
- **A rule promoted mid-run is swept across every page on disk before
  close-out**, the earlier chapters by its lint's own list, the hint-only
  edits carried with `ledger-carry.mjs plan`.
- **After a sweep of stems, both source gates are run before the
  baselines move**: a gate that reads a stem's text can lose an item to the
  swept character.
- **A lint's fixes are read before they are kept.** After any sweep, diff
  the content with the swept character folded: what is left is what the
  sweep really changed.

## 4. Close-out, in this order

Checklist-shaped steps go to Clerks, launched together once the pages are
stable: the errata drafter (from the checkers' and claim pass's confirmed
findings; it reads the chapter 1 block for format and reports every footer
that does not disclose what its erratum says), the pins, the history
narrative. The parent reads back what a Clerk wrote — a script that checks
every quoted fragment of the errata block against the CNXML and the page
is the surest way.

1. **Errata** inserted after the previous Chemistry block. A corrected KEY
   gets a `DISCLOSED_DEVIATIONS` line (`tools/verify/verify-source-keys.mjs`;
   a Check Your Learning's exercise id is `<example id>#check`) and a
   decisions entry; a corrected body claim gets a decisions entry; an alt
   or typo erratum gets neither. Entries in
   `data/openstax/reconciliation-decisions.json` are appended with a script
   that keeps the file's final byte. **A key a unit or two from the
   source's print on an item that fetches a mass is not a correction** but
   a row of `data/verification/source-print-differences.json`: write the
   register with `node tools/verify/verify-source-keys.mjs content
   --write-register`, review its diff like a key change, and check that
   each page with a row carries the ONE Source note under `## Practice`
   (playbook "Numeric keys") and one erratum per module records the
   source's out-of-date masses. The `--min-confirmed` floor in
   `package.json`'s `verify:source-keys` drops by each key that leaves
   the source's print: trace each one to its row or its correction before
   lowering it.
   - **The errata drafter starts after the blind solve's edits are in**, or is
     told to re-read the pages.
   - **Every number a Clerk's errata draft prints is recomputed by an
     Author-kind verifier before the block is inserted** (21.5–21.6: two
     exponents and a mantissa mis-copied in one entry, a fourth figure in
     another), with each "Local handling" quotation read against the page.
2. `node tools/source/openstax-source.mjs build-map` (again, after the last
   page edit).
3. **Pins.** `tools/source/openstax-source.test.mjs` hard-codes the corpus
   total and the book's section count in "committed provenance maps all N
   local sections": raise both by the chapter's section count. The cover
   (`content/physical-sciences/chemistry/_index.md`): the chapter moves
   from "Planned contents" to `## Chapters`. `docs/source/claim-pass-ledger.md`
   gains the chapter's row. `AGENTS.md`'s Chemistry sentence names no
   chapter — it points at the cover — so it changes only when the book's
   status does; read it, and correct anything the chapter made false.
   **A landing whose Sections list grows has its front-matter
   `description` read for the same list** (18.10: the claim pass and the
   consistency reader both found it one section short).
   - **A run that lands a section re-reads the earlier pages' words for it**,
     across the whole book: the placeholders (`grep -rn "not yet on this
     site\|later section of this chapter" content/physical-sciences/chemistry`)
     and the chapter's topic (`grep -rn -i "chapter on <topic>"
     content/physical-sciences/chemistry`). The parent corrects those.
4. `npm run source:history -- --output docs/source/openstax-upstream-history-audit.md`.
5. **Ledger.** Merge the authors' results and the solve results, prune,
   then provenance (`docs/briefs/anatomy-physiology/run.md` §4 step 5, with
   `--book physical-sciences/chemistry` for the rebuild and
   `content/physical-sciences/chemistry` for `ledger:provenance`, which
   takes the root and no `--book`). **`ledger:provenance` names the unit the
   keys gate pairs an item with**, whatever its kind — a fill-in, a formula
   or equation field. Read its `low-confidence.json` for the items that
   transcribe no unit; an author's own note is never replaced.
6. `npm run check:external-links`; `npm run baseline:update`; `npm test >
   $SP/test-final.log 2>&1`; `npm run verify:replay`; `npm run source:verify`;
   `npm run build && npm run check:build`; then the browser suite
   (`PLAYWRIGHT_SKIP_BUILD=1 npm run test:browser`). The Chemistry browser
   tests walk every section page the build has: a display row wider than
   the column, a number in scientific notation split across lines, and a
   scaled-down figure at full width fail there and nowhere else. With the
   build served (`npm run serve:public`), **type the chapter's keys into
   the real fields**: `npm run verify:typed -- <chapter folder>` types
   every fill-in, formula, equation, name, and choice of the chapter as a
   learner would and fails on a key the page does not grade correct; then
   `-- <chapter folder> --variants` types a second ordinary writing of
   each (the letter x for the times sign, a signed oxidation state, a bare
   charge) and lists each one refused, with the page's feedback. Read that
   list: a reasonable writing answered with a bare "Not quite" is a
   finding (`7.04 x 10^2` refused on a scientific-notation item is one no
   Node gate types).
7. **Lessons and consolidation** (`docs/briefs/consolidate.md`, "At every
   close-out"): each lesson placed on its rung — a lint or test, one rule
   merged into the playbook section it belongs to (and both briefs when it
   is a hint or leak rule), a parent rule under the step that triggers it, or
   history only; the narrative into `docs/history/chemistry.md`, with the
   words of each document the run changed, before and after. Every
   fraction an author or checker reported under the `\dfrac` watch goes
   into "The `\dfrac` watch list" there, with its page and line — an empty
   report is written as "none this chapter". No close-out cuts a rule
   for room: `npm run corpus:words` only counts. No memory file for the
   run.
8. **Commit** the run's own files at a green close-out, leaving unrelated
   uncommitted work and saying what was left.
9. **The next run.** If the chapter just finished closes a Knowledge Check
   block (playbook "Knowledge checks", the table of blocks: chapters 1–3,
   4–5, 6–8, 9–11, 12–15, 16–17, 18–21), the next run is that block's
   check, not the next chapter: say so in the history entry. Read the
   table before writing "Next": the 18.10 entry promised a check after
   chapter 18, which closes no block. The check is
   run from `kc-run.md` beside this file,
   with the prompts in `kc-prompts/`, under
   `docs/knowledge-check-playbook-chemistry.md`. After the check comes the
   block's consolidation, in its own session (`consolidate.md`,
   "Consolidating a whole document"), and then the next chapter.

## What a chapter cost

The measured tokens and wall time of each run are in
`docs/history/chemistry.md` ("What the kit's runs cost"). `npm run reader:measure --
<subagents folder>` prints what each agent held at its first write and
peak; the entry records the authors'.
