# Calculus — how a chapter is run (the parent's recipe)

**Calculus Volumes 1 to 3 are finished**; an edit follows
`docs/re-review/README.md`. This kit is the model for the next mathematics
book, which replaces the parts marked [Calculus]. A mark covers only what
directly follows it: a path, a command, a placeholder, or a parenthesis; at
the head of a sentence, that sentence; before a bold opening, the text it
heads, as far as the next bold opening.

[Calculus] "Author chapter N of Calculus Volume V." The parent
keeps its own context small, and hands the agents the briefs beside this
file: `author.md`, `checker.md`, and `docs/re-review/solve-math.md` for the
blind solve. The book's rules are `docs/subjects/calculus.md`; do not paste
them, or the playbooks, into an agent prompt — each brief names what its
agent reads. Notes go to `$SP/PARENT-NOTES.md`, long outputs to files.

Commit each run at green as `AGENTS.md`, "Commits", says: on `main`, with no
branch for the volume. Push only when Derek has approved the chapter.

[Calculus] **A chapter another volume already holds is not run.** Volume 2's
Chapters 1 and 2 are Volume 1's 5 and 6, and Volume 3's Chapter 1 is
Volume 2's 7: `node tools/source/calculus-shared.mjs list` shows them, and
`write <N.M>…` derives each page from the finished one (`calculus.md`,
"Source"). The parent writes the chapter landing from the origin's, runs
`build-map`, the page gates, and `baseline:update`; no author, checker, or
solver reads a derived page.

**Two sessions in one worktree.** Each stays in its chapter folder; errata
and ruling numbers are reserved in blocks before the wave; `build-map` is run
freely; `ledger:merge`, `baseline:update`, a decisions insert, and a kit
change are each announced by message first. The first to close out verifies
and commits from a clean worktree of HEAD plus its own files (the other's
pages left out), so its baselines count only what it commits.

A kit change (grader, figure engine, lint, gate) is built and tested by its
agent in an isolated worktree and applied to the shared tree as a patch,
after the message and on top of whatever the other session has uncommitted in
the same file; its tests are run again there. A command that reads or
rewrites the whole tree waits until the other session says its files are
committed.

## 1. Prep (parent, with a Clerk for the checklist parts)

1. `SP` = a fresh scratchpad directory. Copy `run-facts-template.md` to
   `$SP/run-facts.md`.
2. [Calculus] **Scan the chapter's modules** with the prep tool, into files —
   the parent reads the tallies and the WATCH lists, not the exercise sets:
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
     `answerForm` the grader does not know is graded as no form, so every
     case passes: under `interval`, no such token, `(1-2,1)` was taken. The
     probe tool now answers `unknown answerForm`; read `math.md`'s table for
     the token all the same. A legend a ruling puts on every item of a kind
     ("Enter a number or $\infty$.") is added to the replay's legends in the
     same step, or the replay refuses every key the legend prints. A probe of
     a list whose pin names its members passes the item's question, the
     case's seventh member (`calculus.md`, ruling 268). A gap is reproduced
     with the question before it goes to the kit agent.
   - **3b. Type.** **Then every new shape is TYPED, before the wave.** A
     probe feeds the grader LaTeX the keyboard never produces: the field
     turns `dx` into `\differentialD x` and `min` into `\min`, so typed
     differentials and a typed `in^2/min` failed behind 1,300 clean probes.
     Add the keystrokes, the key, and the verdict to
     `assets/js/lib/math/keyboard-writings.json` and regenerate (build, then
     `node tools/build/keyboard-writings.mjs --write`), or type them in the
     chapter's browser spec (`math.md`, "The field does not emit what was
     typed"). **"Typed" includes the on-screen keyboard**: `e^5x` is $e^5x$
     (an exponent takes one digit), and the caret stays in a subscript. Have
     a new notation entered on that keyboard alone before the wave.
   - **3c. Typing sentences.** **The typing sentences are ruled once, by
     class, from that typing table, before the wave** (`calculus.md`, ruling
     308): which sentences, their one wording, and which items carry them.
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
     `npm run verify:replay` on the whole tree, before an author is told of it. The
     drafter's probe file carries the verdict expected of each case, so every
     grader round is re-proved by one command. A new comparison is tested in
     both directions and at its boundary (the finite sum of exactly as many
     terms as are compared).
     **A chapter whose curves no primitive draws gets its primitive BEFORE
     the wave.**
   - **3f. A new lint.** **A lint that a kit agent builds on a pin is read
     against the draft rulings' pins before the wave.** Run the new lint over
     the pins in `$SP/rulings-draft.md` the day it lands.
4. [Calculus] **PDF pages and the section table.**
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
   books it reads is silent on a new one. Search `tools/lint/` and
   `tools/verify/` for lists of the earlier volumes' paths, and add the new
   book before its first wave.
5. **Previews.** `python3 tools/source/cnxml-preview.py <module>/index.cnxml
   > $SP/src/<module>.preview.txt` per section. An image outside a
   `<figure>` — an exercise's own drawing — is printed `[MEDIA …]`: a
   ruling that "the source prints no figure" is made from the raw CNXML
   (`grep -c '<media' …`), not from the preview's silence.
6. **The chapter landing**: its introduction from the chapter's
   introduction module, `authoring_status: scaffolded` until the first
   section page exists.
7. [Calculus] **Stubs and the map.** Write each section's page as a stub
   (frontmatter with `title`, `source_section`, `weight`, and one line of
   body) and run `node tools/source/openstax-source.mjs build-map`, so an
   author's `source:diff` reads the page from its first draft. List the
   sections on the chapter landing and remove its `authoring_status`; each
   bullet is `- **Title** — description` (lint).
8. [Calculus] A chapter of more than five sections is run as two waves: the
   first through its last fix round, then the rest with its lessons in the run
   facts. The split is not the parent's to waive; Derek may. The second wave is
   launched when the first wave's pages are final — the re-checker's fixes in,
   the packets emitted — and not when its solve ends: the solvers read frozen
   pages, and the lessons are the checkers'. Those lessons go into the run
   facts first, under a heading that says they bind the second wave.

## 2. The wave

One Author per section, launched together, each prompt five lines: section
number, module id, output path, PDF page files, "read
`docs/briefs/calculus/author.md` first". An agent's closing account comes
back in its final message (a subagent cannot write a report file); its
ledger is `$SP/ledger-<N.M>.md`. As each agent of the run reports — author,
checker, solver, Clerk — the parent writes its token figure on one line of
`$SP/PARENT-NOTES.md`.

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
writes a run ruling beside it.

A drafted ruling is read the same way before the wave: against each
standing ruling on the shape it sits beside, not only the ones its drafter
cites.

An engine fix asked for during the wave can move figures on finished pages.
Before it is accepted, the engine agent renders every finished figure of
every book with the old engine and the new, lists the ones that differ
(`npm run figures:snapshot -- <before.json>` before the change,
`npm run figures:compare -- <before.json>` after it; `docs/architecture.md`,
"Change boundaries"), and puts the pairs on a
before/after sheet that the parent VIEWS; green tests are not the sweep. The
chapter's own figures that a round changes after their check are looked at
again, and a solved page is emitted again to see that no hash moved. The
history entry gives the count of finished figures that moved. Each round has
its own sweep over every book.

**A label the engine cannot draw (a letter subscript, bold, italic) is an
engine change with a lint**, asked for the moment an author reports the
workaround — and after it lands, grep the chapter's footers for a clause that
excuses the old limit.

After a usage limit kills agents, resume each by `SendMessage`; each first
re-reads its page to see what landed.

## 3. The independent check

**The checker solves before it can see a key.** The run facts print the ruled
keys. Either the copy a checker is given holds no key tables, or the checker
solves from the masked packets before it opens the run facts (`checker.md`,
"Solve before you read the keys"). Its prompt holds no key.

**A convention finding is adjudicated against the documented form before a
tool is built on it.** The parent first reads what the playbooks document and
counts the finished pages, then rules which form stands; the tool and the
sweep follow the ruling.

One Checker per section (`checker.md`), fresh, after the author's fix round.
A checker goes out the moment its author reports that round, not when the
wave does. Its findings come back as `$SP/check-<N.M>.md`. The parent rules
on each — a "rule" finding changes `calculus.md` or the brief, not only the
page, and becomes a lint where a lint can read it — and sends the author a
second fix message. The parent recomputes a "corrected key" and a "grader
gap" itself before it passes either on. A rule made in this round is applied
to the chapter's earlier pages in the same run, by a fixer who reports every
item it re-hashed. A sweep of finished pages compares self-check identities
as well as graded ones, because `solve:emit` does not emit self-checks and
only `baseline:update` refuses the difference. The parent reads the top of
each report for the rules nobody read the page against, and puts them in the
re-checker's brief by name. After the second fix round, ONE fresh re-checker
for the chapter reads exactly what that round changed — each redrawn figure
against the art, each replaced item, each rewritten hint — from a list the
parent writes. It finishes, and its fix round with it, BEFORE the blind solve
is emitted. The list also names every grader change made during the wave (a
form, a range, a new parameter), so the re-checker re-probes the keys those
changes reach. Its findings are a third fix message, which says that no
`question=`, option, or key line may change except the ones it names.
**A checker's finding that a worked example's physics is wrong gets a second,
independent derivation before the page is changed for good.** The re-checker
derives the example from the raw CNXML before it opens the page, the run
facts, or the check. The correction changes what a source example says, so it
also goes to Derek as a judgement item with the lines to look at. Every
figure round finishes before the solve: a figure redrawn or a hint edited
after it changes the item's hash and costs a second solver.

## 4. The blind solve

**Every key is typed in Chrome before the solve, by following its hint**, and
once with no hint, as printed. The first pass is the chapter's browser spec
(the model is `tests/second-order-equations.spec.mjs`). The second is
`node tools/build/type-keys.mjs math/calculus-volume-<n>/<chapter>` after a build:
it works out the keystrokes from the key and reads no hint. It is run on the
whole volume too, at the volume's end (every `[a,b]` was refused as typed,
after three volumes of keys graded in LaTeX). The browser spec is written
when the pages' first fix round is in, it types each key the way the page's
own hint tells the learner to, and a hint it refutes is fixed before a packet
is emitted. A typing sentence says what to watch (the cursor back on the main
line), never how many keys to press.

A stem that leaves out the order of two steps the answer depends on (a loan's
interest and payment, Volume 2's 5.1) is a flag at the solve and two items
solved twice: the checker's brief asks for it, and the parent reads every
word problem's stem for it before the solve. A word problem's stem is read
for a missing given before the solve. A stem a solver finds ambiguous is
reworded even where the key is right, and only that item is solved again, by
a fresh solver (Volume 3's CP 6.62, the direction of a curve; `calculus.md`,
ruling 283).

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

A page with many figures is measured against the build's page budget before
its solve.

**Count the packets before a solver starts.** `solve:emit` must emit one item
for each `fillin` and each `multiplechoice` of the page, which
`grep -c '{{< *fillin\|{{< *multiplechoice' <page>` counts (`verify-section`'s
`graded items` is the number of packets, two items of one identity counted once, so
it is not this count; a `graphplot` is never emitted). One fewer is two items
with one identity, and the solve would call both verified having seen one.
The stems are reworded so that each binds its graph (`AGENTS.md`, the
identity paragraph) before the packets go out. The `sameIdentityItems` lint
now refuses the pair; the count stays the check for whatever else drops an
item. An item that reads a figure without binding it passes both, so the
parent also looks for stems that say "above" with no figure in their packet.

One fresh Blind solver for the chapter (`docs/re-review/solve-math.md`) — or
several fresh ones at once, each with its own packets and pages directory and
its answers compared one directory at a time — told that a figure is an
`apfigure` JSON spec to be read from its objects, that an infinite limit is
answered `\infty` or `-\infty`, and that a rounded table value is computed by
script and rounded once. The solve can start page by page: a page the
re-checker found clean, or whose last fix has landed, is emitted and sent to
its solver at once, without waiting for the wave. Then
`npm run solve:compare -- $SP/solve/answers.json content --out $SP/solve/results`:
the parent
settles every disagreement and every "also defensible" flag against the
CNXML, writes `adjudicated` on the answer, and re-runs until it writes the
records. A disagreement the CNXML settles against the page is a page fix and
a re-solve of that item. Where the run changed items on pages already in the
ledger (a new rule applied to earlier sections, a finished book's page),
follow `docs/re-review/README.md`, steps 1 and 5: snapshot the ledger from
HEAD before the first edit, and emit `--only` the hashes of `ledger:carry
plan`'s resolve list for those pages. An item changed after the solve goes to
a second fresh solver; one whose hint alone changed (a multiple choice's hint
is in its hash) keeps its answer, remapped to the new hash with a parent
note. So does an item whose change after the solve leaves the question asked
and its key as they were: an `accept` added for a tie (5.4's 0.3125), a given
the solver had supplied unasked ("in cylindrical coordinates", 5.6's 339).
The page is emitted again, the answer is carried to the new hash, and its
note says what changed, that the key did not, and why the solver's reading
still answers the new wording; then `solve:compare` runs again. A change that
could alter the answer goes to a fresh solver.

The solver's prompt carries no value that could be a key: an example of an
answer's shape is written with letters (`\frac{a\pi}{b}`), never with
numbers.

An item whose `question=` changed after the solve is found by emitting the
page again and listing the hashes the answers file lacks; the answers of
the two solvers are merged into one file (stale hashes dropped) before
`solve:compare`. A footer-only edit, or a label round, that lands during or
after a page's solve is followed by an emit and a comparison of hashes before
the merge.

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
   `reconciliation-decisions.json` entry and the page's source note. The
   Clerk opens the raw CNXML element (or the art file) for every claim before
   it is logged, whoever confirmed it. The Clerk also lists each corrected
   claim that has neither a Source note nor a footer clause; those go into
   the third fix round, so it runs beside the re-checker. Once that list is
   given, the errata Clerk can run beside the blind solver, on other files.
3. `npm run baseline:update`, then `npm test`; `npm run build`,
   `npm run check:build`, and `PLAYWRIGHT_SKIP_BUILD=1 npm run test:browser`.
4. [Calculus] Regenerate `docs/source/openstax-upstream-history-audit.md` and
   update the section count in `tools/source/openstax-source.test.mjs`.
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

A section costs about 0.6 to 1 million subagent tokens before the kit; each
run's figures are in `docs/history/math.md`.
