# Calculus — how a chapter is run (the parent's recipe)

"Author chapter N of Calculus Volume V." The parent runs on Fable, keeps
its own context small, and hands the agents the briefs beside this file:
`author.md`, `checker.md`, and `docs/re-review/solve-math.md` for the blind
solve. The book's rules are `docs/subjects/calculus.md`; do not paste them,
or the playbooks, into an agent prompt — each brief names what its agent
reads. Notes go to `$SP/PARENT-NOTES.md`, long outputs to files.

Commit each run at green as `AGENTS.md`, "Commits", says: on `main`, with no
branch for the volume. Push only when Derek has approved the chapter.

**A chapter another volume already holds is not run.** Volume 2's
Chapters 1 and 2 are Volume 1's 5 and 6, and Volume 3's Chapter 1 is
Volume 2's 7: `node tools/source/calculus-shared.mjs list` shows them, and
`write <N.M>…` derives each page from the finished one (`calculus.md`,
"Source"). The parent writes the chapter landing from the origin's, runs
`build-map`, the page gates, and `baseline:update`; no author, checker, or
solver reads a derived page.

**Two sessions in one worktree** (Volume 2's Chapters 3 and 4, December
21–22, 2026). Each stays in its chapter folder; errata and ruling numbers
are reserved in blocks before the wave; `build-map` is run freely;
`ledger:merge`, `baseline:update`, a decisions insert, and a kit change
are each announced by message first. The first to close out verifies and
commits from a clean worktree of HEAD plus its own files (the other's
pages left out), so its baselines count only what it commits.

From Chapter 4's side of that run: a kit change (grader, figure engine,
lint, gate) is built and tested by its agent in an isolated worktree and
applied to the shared tree as a patch, after the message and on top of
whatever the other session has uncommitted in the same file; its tests are
run again there. A command that reads or rewrites the whole tree waits
until the other session says its files are committed.

## 1. Prep (parent, with a Clerk for the checklist parts)

1. `SP` = a fresh scratchpad directory. Copy `run-facts-template.md` to
   `$SP/run-facts.md`.
2. **Scan the chapter's modules** with the prep tool, into files — the
   parent reads the tallies and the WATCH lists, not the exercise sets:
   ```sh
   python3 tools/source/calculus-prep.py inventory <V> <N>
   for m in <section modules>; do
     python3 tools/source/calculus-prep.py shapes $m > $SP/src/$m.shapes.txt
   done
   ```
   `inventory` counts each section's examples, checkpoints, notes, figures,
   tables, and keyed exercises with their printed numbers, and flags
   `UNMAPPED` whatever `calculus.md`'s table does not name. `shapes` lists
   every keyed checkpoint and exercise under its instruction with the shape
   of its printed solution, then a tally, a WATCH list (asks that offer
   non-existence, proofs, explanations, sketches, "answers may vary",
   technology), and the keyed exercises that build on an unkeyed one. The
   shape classes are a reading aid: open the CNXML for any class the rulings
   do not cover.
3. **Rule every new answer shape before the wave, on the grader**, in the
   six parts below. Write the rulings into `$SP/run-facts.md`.
   - **3a. Probe**, with
     `node tools/verify/probe-answer.mjs --page <a page of the chapter> '[[response,key,form],…]'`
     (`--page` makes the probe grade by the book's rule in `data/grader.json`,
     a variable under a radical any real; the first line printed names the
     rule in force), the key as typed, a second ordinary writing of it, the
     stem's expression retyped, and a wrong answer. A shape the grader cannot
     take is a grader change with its tests, or a ruling for a multiple choice
     — decided here, never left to an author.
     `probe-answer.mjs --file <cases>` needs `--runs <n>` beside it.
     **A form a ruling names is looked up before it is probed.** An
     `answerForm` the grader does not know is graded as no form, so every case
     passes: Volume 2's Chapter 6 ruled intervals under `interval`, no such
     token, and 6.1's author found `(1-2,1)` taken. The probe tool now answers
     `unknown answerForm`; read `math.md`'s table for the token all the same.
     A legend a ruling puts on every item of a kind ("Enter a number or
     $\infty$.") is added to the replay's legends in the same step, or the
     replay refuses every key the legend prints. A probe of a list whose pin
     names its members passes the item's question, the case's seventh member
     (`calculus.md`, ruling 268): in Volume 3's Chapter 5 a "grader gap" on
     exchanged names was the probe's own, run without the question. A gap is
     reproduced with the question before it goes to the kit agent.
   - **3b. Type.** **Then every new shape is TYPED, before the wave.** A probe
     feeds the grader LaTeX the keyboard never produces: the field turns `dx`
     into `\differentialD x` and `min` into `\min`, so in Volume 3's Chapter 4
     typed differentials and a typed `in^2/min` failed behind 1,300 clean
     probes, on finished books too. Add the keystrokes, the key, and the
     verdict to `assets/js/lib/math/keyboard-writings.json` and regenerate
     (build, then `node tools/build/keyboard-writings.mjs --write`), or type
     them in the chapter's browser spec (`math.md`, "The field does not emit
     what was typed"). **"Typed" includes the on-screen keyboard**: for Volume
     3's Chapter 7 a field agent typed the chapter's shapes before the wave
     and found that `e^5x` is $e^5x$ (an exponent takes one digit) and that
     the caret stays in a subscript, and then that a touch device had no
     subscript key at all and an `e` key on which the exponent key raised
     nothing. Have a new notation entered on that keyboard alone before the
     wave.
   - **3c. Typing sentences.** **The typing sentences are ruled once, by
     class, from that typing table, before the wave** (`calculus.md`, ruling
     308): which sentences, their one wording, and which items carry them. In
     Chapter 7 they were ruled in pieces — by key, then by class, then with
     letter exponents, then with roots — and that cost three rounds of hint
     edits on four pages.
   - **3d. Lines, pins, and what is not asked.** A line in space keyed as
     symmetric equations, or as $x,y,z$ equations with no parameter, carries
     no `answerMode` and no `answerForm` (the grader compares it as a line,
     `isLineKey`, and the lints know it); one keyed as parametric equations in
     $t$ carries `answerMode="unordered"` (the lint asks for it), is pinned by
     its stem to one parameterization, and its members typed with `x=`, `y=`,
     `z=` match in any order while members typed bare are read in the key's
     order. A key with many right answers (a bound, "a value of") is given one
     right answer by a pin, never accepted wholesale. Where a ruling leaves an
     exercise unasked, compute its key first and say why in the run facts. A
     group in the `shapes` list whose key shapes do not fit its instruction
     (Volume 2's 5.1: formulas under "find the first six terms") is opened in
     the preview before it is ruled on: an exercise can carry its own ask
     inside its problem.
   - **3e. A grader change.** **A grader change made by the parent is probed
     twice and replayed.** After the patch and its tests, run again every
     probe file of the run (each shape ruled so far), then
     `npm run verify:replay` on the whole tree, before an author is told of
     it. In Volume 2's Chapter 5 the parent's patch for a variable exponent
     refused `(-1)^{n-1}` for `(-1)^{n+1}` — a shape its own first probe file
     held — and its comparison of infinite series took a finite sum of the
     same twelve terms; a checker and a re-checker found them. A new
     comparison is tested in both directions and at its boundary (the finite
     sum of exactly as many terms as are compared).
   - **3f. A new lint.** **A lint that a kit agent builds on a pin is read
     against the draft rulings' pins before the wave.** Chapter 7's
     `solutionPin` asked every `general-solution` stem to open "Enter the
     general solution", and the draft's own rulings 312, 324, and 325 pinned
     "Enter the solutions", "… in closed form", and "Enter every power series
     solution"; the parent narrowed it, with tests, to the two clauses the
     grader holds a response to. Run the new lint over the pins in
     `$SP/rulings-draft.md` the day it lands.
4. **PDF pages and the section table.**
   `python3 tools/source/calculus-prep.py pages <V> <N> --out $SP/pdf/ch<NN>`
   finds each section's index range from the running heads and the
   chapter's answer-key pages and renders them (`p-NNN.png`, `ak-NNN.png`);
   `… run-facts <V> <N>` prints the table rows for the run facts. A
   section's range runs to the next section's first page.
   **Fetch the chapter's art too**: the scoped checkout holds no media, and
   the PDF is older than the CNXML (Volume 2's Figure 4.3 is a different
   family there). Download every image the modules name from the public
   OpenStax repository at the pinned commit into `$SP/art/`, and name that
   folder in every author and checker prompt.
   **Check each gate's scope when a book starts.** A lint that names the
   books it reads is silent on a new one: the exact-pin lint covered Volume
   1 only until Volume 3's Chapter 6, where 6.2 had three stems without
   "Enter the exact value." that a checker found by eye. Search
   `tools/lint/` and `tools/verify/` for lists of the earlier volumes'
   paths, and add the new book before its first wave.
5. **Previews.** `python3 tools/source/cnxml-preview.py <module>/index.cnxml
   > $SP/src/<module>.preview.txt` per section. An image outside a
   `<figure>` — an exercise's own drawing — is printed `[MEDIA …]`: a
   ruling that "the source prints no figure" is made from the raw CNXML
   (`grep -c '<media' …`), not from the preview's silence.
6. **The chapter landing**: its introduction from the chapter's
   introduction module, `authoring_status: scaffolded` until the first
   section page exists.
7. **Stubs and the map.** Write each section's page as a stub (frontmatter
   with `title`, `source_section`, `weight`, and one line of body) and run
   `node tools/source/openstax-source.mjs build-map`, so an author's
   `source:diff` reads the page from its first draft. List the sections on
   the chapter landing and remove its `authoring_status`; each bullet is
   `- **Title** — description` (lint).
8. A chapter of more than five sections is run as two waves: the first
   through its last fix round, then the rest with its lessons in the run facts.
   Chapter 4 ran ten authors in one wave and met the usage limit twice
   mid-run; the split is not the parent's to waive. The second wave is
   launched when the first wave's pages are final — the re-checker's fixes in,
   the packets emitted — and not when its solve ends: the solvers read frozen
   pages, and the lessons are the checkers' (Volume 3's Chapter 5: 5.5 to 5.7
   went out while 5.1 to 5.3 were being solved). Those lessons go into the run
   facts first, under a heading that says they bind the second wave. Derek
   may: for Volume
   3's Chapter 2, seven sections (December 22, 2026), he said "Don't split
   in waves either and you can use more agents at one time". That was his
   instruction for that run, not a change of this rule.

## 2. The wave

One Author per section, launched together, each prompt five lines: section
number, module id, output path, PDF page files, "read
`docs/briefs/calculus/author.md` first". An agent's closing account comes
back in its final message (a subagent cannot write a report file); its
ledger is `$SP/ledger-<N.M>.md`. As each agent of the run reports — author,
checker, solver, Clerk — the parent writes its token figure on one line of
`$SP/PARENT-NOTES.md`: Chapter 4's cost could not be totalled, because the
figures lived only in the parent's context and a summary dropped them.

The parent reads each account, rules on every "decision the parent should
rule on", writes the rulings into `$SP/run-facts.md`, and sends each author
ONE fix message through `SendMessage` (the author's context is intact).
Every fix message says "re-read the file before editing" and names any
edit the parent made to the page since the author's last round: an author
rebuilds its page from its own template, and an edit it was not told of is
lost. A rule that fired on sound content is narrowed by the parent, with a test,
before the fix round — never worked around on the page. The parent states
no per-group cap on Practice: the section total of `calculus.md` ruling 31
governs.

The parent opens and re-reads a numbered ruling before it cites one or
writes a run ruling beside it. In Volume 2's Chapter 4 three of the
parent's own rulings contradicted the book's: two set ruling 7 aside
(unkeyed exercises keyed to fill 4.4, and 4.5's 212 for a second verdict)
and one ruling 52 (the "never" exercise of 4.1's time set given its own
component). Checkers found the 4.1 and 4.4 ones after the pages were built
on them.

A drafted ruling is read the same way before the wave: against each
standing ruling on the shape it sits beside, not only the ones its drafter
cites. Chapter 7's draft gave 111's series choice three one-feature
distractors and cited ruling 135; ruling 145, the 2 by 2 for a series
choice, was not cited, the parent ruled "keep the draft's distractors",
and 7.4's checker found the key given away twice over.

A `space` figure has no `caption` key (its words go in `texts`), and an
option of a graph choice may be `kind: "space"`.

An engine fix asked for during the wave can move figures on finished pages.
Before it is accepted, the engine agent renders every finished figure of
every book with the old engine and the new, lists the ones that differ
(`npm run figures:snapshot -- <before.json>` before the change, `npm run
figures:compare -- <before.json>` after it; `math.md`, "An engine change is
checked by a snapshot before and a compare after"), and
puts the pairs on a before/after sheet that the parent VIEWS; green tests are
not the sweep. In Volume 3's Chapter 5 seven rounds changed 36 finished
figures of about 3,200 (tick digits set clear of their ticks, a hidden edge
shared by two faces drawn once), all accepted from the sheets. The chapter's
own figures that a round changes after their check are looked at again, and
a solved page is emitted again to see that no hash moved. The history entry
gives the count. Each round has its own sweep over every book: in Chapter 6
two rounds of one label rule re-set finished figures, 115 and then 198 of
3,260, and the parent viewed before/after sheets of both.

After a usage limit kills agents, resume each by `SendMessage`; each first
re-reads its page to see what landed.

## 3. The independent check

**The checker solves before it can see a key.** The run facts print the
ruled keys, and two checkers of Volume 3's Chapter 6 read them first. Either
the copy a checker is given holds no key tables, or the checker solves from
the masked packets before it opens the run facts (`checker.md`, "Solve
before you read the keys"). Its prompt holds no key.

**A convention finding is adjudicated against the documented form before a
tool is built on it.** In Chapter 6 the form of a Source note became a lint,
and 526 notes on finished pages stood in other forms. The parent first reads
what the playbooks document and counts the finished pages, then rules which
form stands; the tool and the sweep follow the ruling.

One Checker per section (`checker.md`), fresh, after the author's fix
round. Its findings come back as `$SP/check-<N.M>.md`. The parent rules on
each — a "rule" finding changes `calculus.md` or the brief, not only the
page, and becomes a lint where a lint can read it — and sends the author a
second fix message. A rule made in this round is applied to the chapter's
earlier pages in the same run, by a fixer who reports every item it
re-hashed. The parent reads the top of each report for the rules nobody read
the page against, and puts them in the re-checker's brief by name (Volume 3's
Chapter 5: "Static figures" and the cited rulings, whole). After the second
fix round, ONE fresh re-checker for the chapter
reads exactly what that round changed — each redrawn figure against the
art, each replaced item, each rewritten hint — from a list the parent
writes. It finishes, and its fix round with it, BEFORE the blind solve is
emitted: Chapter 6's first wave held the solve, the re-checker sent back
eight figure findings (one on a figure above a graded item), and no item
was solved twice. The list also names every grader change made during the
wave (a form, a range, a new parameter), so the re-checker re-probes the
keys those changes reach. Its findings are a third fix message, which says that no
`question=`, option, or key line may change except the ones it names.
**A checker's finding that a worked example's physics is wrong gets a
second, independent derivation before the page is changed for good.** In
Chapter 7 the checker of 7.3 found the sign of $x'(0)$ wrong in the
motorcycle example; the parent recomputed it and corrected the page, and
the re-checker was told to derive the example from the raw CNXML before it
opened the page, the run facts, or the check. It agreed. The correction
changes what a source example says, so it also goes to Derek as a
judgement item with the lines to look at.
Every figure round finishes before the solve: a figure redrawn or a hint
edited after it changes the item's hash and costs a second solver
(Chapter 5: five items of 5.1 and 5.2).

## 4. The blind solve

**Every key is typed in Chrome before the solve, by following its hint**, and
once with no hint, as printed. The first pass is the chapter's browser spec
(the model is `tests/second-order-equations.spec.mjs`). The second is
`node tools/build/type-keys.mjs math/calculus-volume-<n>/<chapter>` after a
build: it works out the keystrokes from the key and reads no hint. It is run
on the whole volume too, at the volume's end (the completion audit found every
`[a,b]` refused as typed, after three volumes of keys graded in LaTeX). In
Volume 3's Chapter 7 the browser agent ran beside the solve; it typed all 92
fill-in keys as the hints said and a dozen failed (a fraction in a
parenthesized exponent, a one-digit exponent in a denominator), so the typing
sentences changed after the solve, and a fill-in's hint is in its identity: 80
of 111 items were re-keyed and their answers carried by hand. The browser spec
is written when the pages' first fix round is in, it types each key the way
the page's own hint tells the learner to, and a hint it refutes is fixed
before a packet is emitted. A typing sentence says what to watch (the cursor
back on the main line), never how many keys to press.

A stem that leaves out the order of two steps the answer depends on (a
loan's interest and payment, Volume 2's 5.1) is a flag at the solve and two
items solved twice: the checker's brief asks for it, and the parent reads
every word problem's stem for it before the solve. A stem a solver finds
ambiguous is reworded even where the key is right, and only that item is
solved again, by a fresh solver (Volume 3's CP 6.62, the direction of a
curve; `calculus.md`, ruling 283).

After the last fix round, `npm run verify-section -- <page>` on each page: it
replays the page, so a key the stem prints is found here and not at close-out.
Where pages go to their solvers one at a time, each page has its replay before
its own solve, and again after a later fix to it. Run
`npm run verify:source-keys` here too: a key the gate cannot pair with the
source's print (6.5: a fraction the source writes with a slash, an exact key
beside the source's rounded figure in `accept`) is a gate reading to add or a
disclosed deviation, and either is cheaper before the solve than at close-out.
A time the source prints in two units ("8 years 11 months") is confirmed by
the gate's own span reading (`calculus.md`, ruling 115), not by a deviation
line. A sound coincidence — the key IS a number the stem prints, by the
mathematics (a limit of 1 at $x=1$; $s(0)=a$ with the position given) — is the
parent's entry in `SOUND_COINCIDENCES` with its reason; anything else is a
page fix. Then:

```sh
npm run solve:emit -- content/math/calculus-volume-<V>/<chapter folder> \
  --out $SP/solve/packets --pages-out $SP/solve/pages
```

`solve:emit` takes ONE path a call: for a wave that is part of a chapter,
emit each page in turn into the same `--out` and `--pages-out`. `--only`
takes a FILE of hashes, one a line.

**Count the packets before a solver starts.** `solve:emit` must emit one item
for each `fillin` and each `multiplechoice` of the page, which
`grep -c '{{< *fillin\|{{< *multiplechoice' <page>` counts (`verify-section`'s
`graded items` is the number of packets, two items of one identity counted
once, so it is not this count; a `graphplot` is never emitted). One
fewer is two items with one identity, and the solve would call both verified
having seen one: in Volume 3's Chapter 5, 5.3 emitted 41 of 42 because two
stems over two graphs were the same and neither bound its graph. The stems are
reworded to bind (`AGENTS.md`, the identity paragraph) before the packets go
out. The `sameIdentityItems` lint now refuses the pair; the count stays the
check for whatever else drops an item. An item that reads a figure without
binding it passes both, so the parent also looks for stems that say "above"
with no figure in their packet.

One fresh Blind solver for the chapter (`docs/re-review/solve-math.md`) —
or several fresh ones at once, each with its own packets and pages
directory and its answers compared one directory at a time (Volume 3's
Chapter 2: three, divided by pages) —
told that a figure is an `apfigure` JSON spec to be read from its objects,
that an infinite limit is answered `\infty` or `-\infty`, and that a
rounded table value is computed by script and rounded once. The solve can
start page by page: a page the re-checker found clean, or whose last fix has
landed, is emitted and sent to its solver at once, without waiting for the
wave (Volume 3's Chapter 4: 4.5 and 4.6 went before 4.7 and 4.8). Then
`npm run solve:compare -- $SP/solve/answers.json content --out
$SP/solve/results`: the parent settles every disagreement and every
"also defensible" flag against the CNXML, writes `adjudicated` on the
answer, and re-runs until it writes the records. A disagreement the CNXML
settles against the page is a page fix and a re-solve of that item. Where
the run changed items on pages already in the ledger (a new rule applied
to earlier sections, a finished book's page), follow
`docs/re-review/README.md`, steps 1 and 5: snapshot the ledger from HEAD
before the first edit, and emit `--only` the hashes of
`ledger:carry plan`'s resolve list for those pages. An item changed after
the solve goes to a second fresh solver; one whose hint alone changed (a
multiple choice's hint is in its hash) keeps its answer, remapped to the
new hash with a parent note. So does an item whose change after the solve
leaves the question asked and its key as they were: an `accept` added for a
tie (5.4's 0.3125), a given the solver had supplied unasked ("in cylindrical
coordinates", 5.6's 339). The page is emitted again, the answer is carried to
the new hash, and its note says what changed, that the key did not, and why
the solver's reading still answers the new wording; then `solve:compare` runs
again. A change that could alter the answer goes to a fresh solver.

The solver's prompt carries no value that could be a key: an example of an
answer's shape is written with letters (`\frac{a\pi}{b}`), never with
numbers — 6.3's prompt gave `\frac{15\pi}{2}` as its example, which was
Checkpoint 6.12's key, and that item went to a second fresh solver.

An item whose `question=` changed after the solve is found by emitting the
page again and listing the hashes the answers file lacks; the answers of
the two solvers are merged into one file (stale hashes dropped) before
`solve:compare`.

## 5. Close-out

1. After any fix round that follows the blind solve (a re-checker's, a
   flag's page fix), emit every page again and compare its hashes with the
   answers file before anything is merged; each hash the file lacks goes
   to a second fresh solver or keeps its answer, remapped to the new hash
   (§4, "An item changed after the solve"). Then
   `npm run ledger:merge -- $SP/solve/results`; each `selfcheck` gets a
   record with a note naming its source solution or, for an author item,
   the section text it rests on (`npm run ledger:list -- --unverified`
   must print none).
2. Errata (a Clerk, from the checkers' confirmed lists and the ledgers):
   `docs/openstax-errata.md`, confirmed defects and the "reviewed and not
   errata" list. A corrected claim, value, or key also needs its
   `reconciliation-decisions.json` entry and the page's source note.
   The Clerk opens the raw CNXML element (or the art file) for every claim
   before it is logged, whoever confirmed it. In Volume 3's Chapter 5 it
   dismissed one that an author had claimed and a checker confirmed: the bar
   in 5.2's description of $D_3$ is in the CNXML as
   `<menclose notation="left">`, and only the preview drops it; the page's
   footer clause came out. The Clerk also lists each corrected claim that has
   neither a Source note nor a footer clause; those go into the third fix
   round, so it runs beside the re-checker.
3. `npm run baseline:update`, then `npm test`; `npm run build`,
   `npm run check:build`, and `PLAYWRIGHT_SKIP_BUILD=1 npm run test:browser`.
4. Regenerate `docs/source/openstax-upstream-history-audit.md` and update
   the section count in `tools/source/openstax-source.test.mjs`.
5. Lessons: a ruling that survived moves from the run facts to
   `calculus.md`; a brief that was wrong is corrected; the narrative goes
   to `docs/history/math.md`. The book's cover lists the chapter.
6. **Apply the recommendations, then report** (Derek, December 20, 2026).
   Every open item is written with its recommendation. Where the
   recommendation is a change the parent can make and it lies inside the
   subject being authored — a calculus or math page, ruling, brief, lint,
   grader or figure-engine change with its tests — the parent makes it in
   this run, before the commit, and the history entry and the closing
   message say what was done ("Applied"), not what could be. What stays
   "For Derek" is only what is his: a recommendation to leave something as
   it is (stated once, with the item to look at), a change outside the
   subject (another shelf's pages, site work, another session's
   uncommitted files), a push or deploy, and a choice between two sound
   options.
7. Serve the build (`PORT=1315 npm run serve:public`), open each page for
   Derek, and show what was applied and every decision left to him with
   the heading and item to look at. Commit the run's own files on
   `main` at green; the push waits for his approval.

## What the pilot cost

Sections 2.1 and 2.2 (December 13, 2026), subagent tokens: authors 350k and
208k across three rounds each, checkers 183k and 330k, blind solver 143k,
errata Clerk 67k — about 1.3 million for two sections, before the parent.
Sections 2.3 to 2.5 the same day: authors about 430k, 319k, and 345k across
three rounds each, checkers 280k, 233k, 205k, the re-checker 216k, solvers
321k, errata Clerk 82k — about 2.4 million for three sections, before the
parent and the kit (the prep tool 174k, the axis-marks primitive 188k). A
section costs about 800k; a chapter of nine sections, about 7 million.
Chapter 3, nine sections (December 14, 2026), each agent's last reported
figure: authors about 350k, 120k, 315k, 325k, 300k, 305k, 310k, 290k, and
300k across two to four rounds; checkers 200k, 205k, 185k, 195k, 165k,
140k, 180k, 160k, and 165k; two re-checkers 230k and 125k; four solvers
180k, 135k, 110k, and 50k; the errata Clerk 185k — about 5.2 million,
before the parent and the kit (the grader agent 285k, the number-line path
primitive 115k).

Chapter 4, ten sections (December 14, 2026): about 6 million by Chapter 3's
rates; the figures the parent still held at close-out are in
`docs/history/math.md`.

Chapter 5, seven sections in two waves (December 20, 2026), each agent's
figure as written to `PARENT-NOTES.md` (an author's last round is missing
where it was not shown): authors about 505k, 200k, 160k, 315k, 315k,
325k, and 295k across two to four rounds; checkers 230k, 275k, 235k,
205k, 180k, 160k, and 195k; two re-checkers 260k and 125k; four blind
solvers 160k, 95k, 115k, and 55k (the fourth on five items changed after
the solve); the errata Clerk 115k and the prep Clerk 50k — about 4.6
million, before the parent and the kit (the engine agent 130k, the tools
agent more than 185k across its grader and lint rounds), about 4.9
million with it. A fifth solver, on 5.5's exercises 307 and 309 after
their options changed, cost 58k; the self-check record Clerk 60k; the
close-out documentation agent 190k.

Chapter 6, first wave, Sections 6.1 and 6.2 (December 20, 2026): authors
124k and 331k across three and four rounds (6.2 has 39 figures); checkers
241k and 337k; the re-checker 218k; the blind solver 134k (75 items); the
errata Clerk 70k — about 1.46 million, and 363k more for the kit (two
grader agents, the engine agent, two lint and tool agents).

Chapter 6, second wave, Section 6.3 alone (December 20, 2026): the author
229k across four rounds (30 figures); the checker 316k; the re-checker
188k; the blind solver 97k (30 items) and a second on one item 79k; the
errata Clerk 70k — about 980k. The parent made the kit's changes itself
(a lint narrowed, the engine's full-turn arc, the preview's bare media).

Chapter 6, third wave, Sections 6.4 and 6.5 (December 21, 2026): authors
158k and 227k across three rounds each (15 and 19 figures); checkers 262k
and 231k; the re-checker 171k; the blind solver 126k (53 items) and a
second on one reworded item 89k; the errata Clerk 66k — about 1.33
million. The parent made the kit's changes itself (two readings of the
source-key gate, three sound coincidences).

Chapter 6, fourth wave, Sections 6.6 to 6.8 (December 21, 2026): authors
158k, 308k, and 280k across three, two, and two rounds (15, 5, and 2
figures; 6.6's figure is its last shown, after a summary); checkers 271k,
227k, and 210k; the re-checker 134k; the blind solver 136k (90 items, none
solved twice); the errata Clerk 87k — about 1.81 million. No kit change
was needed: 26 rulings before the wave, every shape on the grader as it
stood.

Chapter 6, fifth wave, Section 6.9 alone (December 21, 2026; the Author
kind on Opus 5.6): the author 335k across three rounds (13 figures); the
checker 248k; the re-checker 105k; the blind solver 110k (29 items, none
solved twice); the errata Clerk 77k — about 875k. The parent made the
kit's change itself (the grader's reading of `\operatorname{csch}` and
`\coth^{-1}`).

Volume 2's pilot, Sections 3.1 and 3.2 (December 21, 2026): authors 294k
and 289k across four rounds each (2 figures and none); checkers 237k and
222k; the re-checker 114k; the blind solver 87k (72 items, none solved
twice); the errata Clerk 117k — about 1.36 million. Sections 1.1 and 1.2,
derived from Volume 1's 5.1 and 5.2, cost no agent. The parent made the
kit's changes itself (the shared-section tool, the map's per-book rule, two
heading lints, the prep tool's "Rule" title).

Volume 2, Chapter 3's second wave, Sections 3.3 to 3.7 (December 21–22,
2026): authors about 360k (and about 140k more after a summary), 343k,
272k, 339k, and 341k (and about 80k more) across four to six rounds (8, 1,
1, 6, and 9 figures); checkers 235k, 270k, 186k, 290k, and 196k; the
re-checker 228k; two blind solvers 126k and 110k (174 items, none solved
twice); the errata Clerk 139k — about 3.6 million. The fourteen derived
sections of Chapters 1 and 2 cost no agent. The parent made the kit's
changes itself (the shared-section tool's links, the replay's origin
lookup, the grader's unbraced function power).

Volume 2, Chapter 4, five sections in one wave (December 21–22, 2026),
each agent's figure as written to `PARENT-NOTES.md`:
authors 348k, 360k, 338k, 343k, and 359k across three to four rounds (4,
22, 3, 5, and 3 figures); checkers 217k, 242k, 225k, 261k, and 273k; the
re-checker 215k; the blind solver 186k (168 items) and a second on three
reworded items 91k; the errata Clerk 198k — about 3.65 million, and 564k
more for the kit (the grader agent 281k, the engine agent 283k), about 4.2
million with it. The parent made two small gate changes itself (the
source-key span reading, one sound coincidence). The close-out
documentation agent cost 214k.

Volume 2, Chapter 5, six sections in two waves of three (December 21,
2026): the prep Clerk 63k; authors 321k, 372k (and 214k more after
summaries), 340k, 307k, 316k, and 322k across two to three rounds (9, 3,
6, 2, 2, and 0 figures); checkers 313k, 295k, 203k, 218k, 219k, and 239k;
two re-checkers 167k each; two blind solvers 141k (143 items) and 115k
(131 items, two of them reworded); the errata Clerk 218k — about 4.55
million. The parent made the six grader changes and wrote the close-out
documentation itself. `probe-answer.mjs --file <cases>` needs `--runs <n>`
beside it.

Volume 2, Chapter 6, four sections in one wave (December 22, 2026), each
agent's figure as written to `PARENT-NOTES.md`: the prep Clerk 65k; authors
189k, 425k, 159k, and 225k across two to three rounds (4, 0, 5, and 3
figures); checkers 270k, 244k, 261k, and 310k; the re-checker 198k; the
blind solver 182k (171 items, none solved twice); the errata Clerk 191k —
about 2.7 million. The parent made the kit's changes itself (eight grader
changes found by the authors and checkers, three to the replay, the probe
tool's unknown-form answer) and wrote the close-out documentation. The
errata Clerk ran beside the blind solver, on other files.

Volume 2, Chapter 7, five sections in one wave (December 22, 2026), each
agent's figure as written to `PARENT-NOTES.md`: the prep Clerk 69k; authors
169k, 365k, 338k, 313k, and 206k across three to four rounds (19, 11, 21,
4, and 23 figures, and 16 graph options on each of 7.1, 7.3, and 7.5);
checkers 251k, 245k, 323k, 256k, and 146k; the re-checker 201k; the blind
solver 234k (185 items) and a second on two reworded items 59k; the errata
Clerk 160k — about 3.3 million, and 199k more for the kit (the engine
agent's `parametric` primitive 130k, the cone figures regenerated 69k).
The parent made the grader's change and two tool fixes itself and wrote
the close-out documentation. A chapter whose curves no primitive draws
gets its primitive BEFORE the wave: the engine agent ran beside the
rulings, and the authors drew every curve with it from their first draft.

Volume 3, Chapter 2, seven sections in one wave (December 22, 2026), each
agent's figure as written to `PARENT-NOTES.md`: the prep Clerk 50k and the
docs Clerk 73k; authors 193k, 265k, 219k, 239k, 308k, 187k, and 217k
(2.7's last round not shown); checkers 326k, 261k, 256k, 278k, 324k, 279k,
and 260k; the re-checker 328k; three blind solvers 139k, 149k, and 169k
(351 items); the errata Clerk 255k — about 4.65 million, and 862k more for
the rest (the rulings drafter 335k, the grader agent 305k across four
rounds, the engine agent's `space` primitive 99k as last shown, the two
Clerks above), about 5.5 million with them.

Volume 3, Chapter 3, four sections in one wave (December 22, 2026), each
agent's figure as written to `PARENT-NOTES.md`: the prep Clerk 80k; authors
164k, 149k, 298k, and about 470k (3.4, across two summaries; 3, 3, 10, and
16 figures) in two to six rounds; checkers 342k, 352k, 320k, and 160k; the
re-checker 345k; three blind solvers 107k, 86k, and 98k (148 items, none
solved twice); the errata Clerk 171k — about 3.06 million, and about 815k
more for the kit (the grader agent 230k across four rounds, the engine
agent more than 205k across three, the rulings drafter more than 96k, the
docs Clerk 99k, the browser agent 105k), about 3.9 million with it. What
kept it short: the drafter's probe file carried the verdict expected of
each case, so every grader round was re-proved by one command; a checker
went out the moment its author reported, not when the wave did; each page
went to its own solver as its last figure round closed; the errata Clerk
ran beside the re-checker. A label the engine cannot draw (a letter
subscript, bold, italic) is an engine change with a lint, asked for the
moment an author reports the workaround — and after it lands, grep the
chapter's footers for a clause that excuses the old limit. After a label
round that follows the solve, emit the page again and compare hashes
before the merge (3.4: unchanged).

Volume 3, Chapter 4, eight sections in two waves of four (December 22, 2026),
each agent's figure as written to `PARENT-NOTES.md`: authors 300k, 204k,
153k, 246k, 190k, 255k, 201k, and 153k across two to four rounds (16, 8, 7,
8, 6, 7, 14, and 3 figures); checkers 93k, 361k, 143k, 287k, 151k, 111k,
107k, and 365k; two re-checkers 300k and 262k; eight blind solvers, one a
page, 81k, 76k, 89k, 82k, 87k, 89k, 89k, and 75k (319 items), and a second on
one reworded item 68k; the errata Clerk 212k — about 4.83 million. The kit:
the rulings drafter 300k, the engine agent 358k across five rounds, the
grader agent about 457k across five, the lint agent 102k, a second tools
agent 159k, the browser agent 186k, the prep Clerk 89k — about 1.65 million.
With the close-out Clerk 72k and the documents agent 292k, about 6.85
million. What the run adds to the recipe: the drafter's probe file grew with
every grader round (1,135 cases to 1,609) and re-proved each one; a new
shape is typed as well as probed (§1 step 3); the parent recomputes a
"corrected key" and a "grader gap" itself before it passes either on (393's
3366 and 357's unworked value were both wrong, and both came back from
checkers); and a word problem's stem is read for a missing given before the
solve (4.4's 197, the one item solved twice).

Volume 3, Chapter 5, seven sections in two waves (December 23, 2026), each
agent's last figure as written to `PARENT-NOTES.md`: authors 358k, 341k,
342k, 324k, 325k, 214k, and 366k across four to seven rounds (14, 29, 22, 16,
21, 13, and 30 figures); checkers 269k, 367k, 344k, 253k, 146k, 169k, and
308k; two re-checkers 206k and 188k; seven blind solvers, one a page, 101k,
98k, 100k, 98k, 118k, 88k, and 101k (289 items); two errata Clerks 188k and
265k — about 5.68 million. The kit: the prep Clerk 84k, the rulings drafter
259k, the engine agent 358k across seven rounds, the grader agent 344k and
150k across two, the lint agent 103k, the browser agent 147k — about 1.45
million. With the close-out Clerk 97k and the documents agent 356k, about 7.6
million. What the run adds to the recipe: a figure-heavy chapter spends its
fix rounds on figures (145 figures, three rounds a page); the second wave's
authors were launched when the first wave's pages were final, and its three
first checks found nothing wrong and nothing unfaithful beyond two
undisclosed rewordings.

Volume 3, Chapter 6, eight sections in two waves of four (December 23, 2026),
each agent's figure as written to `PARENT-NOTES.md`: authors 267k, 570k, 421k,
274k, 290k, 314k, 242k, and 547k across three to four rounds (15, 14, 13, 21,
9, 37, 13, and 10 figures; 6.6's last trim not shown); checkers 158k, 225k,
132k, 152k, 184k, 216k, 169k, and 229k; two re-checkers 186k and 287k; eight
blind solvers, one a page, 86k, 100k, 102k, 101k, 82k, 132k, 104k, and 91k
(289 items), and a ninth on one reworded item 83k; two errata Clerks 261k and
310k — about 6.32 million. The kit: the prep Clerk 84k, the rulings drafter
281k, the engine agent 643k across five rounds, the grader agent 332k across
three, the lint agent 130k across two, the Source-note sweep 95k, the browser
agent 190k — about 1.76 million. With the close-out Clerk 130k and the
documents agent 179k, about 8.38 million. What the run adds to the recipe: a
sweep of finished pages compares self-check identities as well as graded ones,
because `solve:emit` does not emit self-checks and only `baseline:update`
refuses the difference; and a page with many figures is measured against the
build's page budget before its solve (6.6, 37 figures, was over it at
close-out).

Volume 3, Chapter 7, four sections in one wave (December 23, 2026), each
agent's last figure as written to `PARENT-NOTES.md`: authors 155k, 133k,
306k, and 184k across four to five rounds (2, 0, 13, and 1 figures); checkers
319k, 280k, 107k, and 287k; two re-checkers 141k and 178k; four blind
solvers, one a page, 77k, 76k, 85k, and 57k (111 items, none solved twice);
the errata Clerk 209k — about 2.59 million. The kit: the prep Clerk 94k, the
rulings drafter 219k, the grader agent 271k across two rounds, the field
agent 260k across three, the browser agent 236k across two — about 1.08
million; with the documents agent 239k, about 3.91 million. No close-out
Clerk ran. The parent narrowed two lints itself
(`solutionPin`, the end-matter lint). What kept it short: 21 rulings and
325 probe cases before the wave, a chapter of 16 figures, each page sent
to its own solver as its last fix landed, and the errata Clerk and the
browser agent beside the second re-checker (the browser agent too late, as
§4 now says). What the run adds to the
recipe: the typing sentences ruled once and by class (§1 step 3), a draft
ruling read against the standing ones (§2), a kit agent's lint read against
the draft's pins (§1 step 3), and a second derivation for a corrected
worked example (§3). A footer-only edit that lands during a page's solve is
still followed by an emit and a comparison of hashes before the merge
(7.1). And the keys are typed by their hints before the solve (§4): typed
beside it, they cost 80 re-keyed items and a third round for the field and
the grader agents.
