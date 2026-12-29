# Authoring playbook — history

Dated records moved out of the operative core playbook, kept for
provenance. Cut (mostly verbatim; cross-references updated where the
referenced section itself moved here) from `docs/authoring-playbook.md`.

## The pre-July-22 grandfathering (from "2. Source fidelity")

Existing sections authored before July 22, 2026 whose attribution footer
explicitly discloses light condensation are grandfathered. Do not rewrite them
solely to remove that disclosed condensation. New sections and substantive
revisions follow the source-fidelity rule above; never use the grandfathering
exception to justify new omissions.

## The September 2026 option-figure conversion (from the GraphPlot section)

A prerendered `<svg>` option block fails both the lint and the build (the
last twelve were converted in September 2026).

## §5 Working rules: how the lint got to zero warnings

The last warning-level rules (missing hints, multipart-looking questions, an
empty worked Solution, all-same graph answer positions) were promoted to
errors on August 10, 2026, when the corpus carried zero of each, and the
warning channel was deleted with them.

The Practice retrofit that used to live here is finished: every mapped
section carries the block, the rule is an error, and the backlog count and
the `--check-docs` tooling that maintained it are gone. A future book's
sections each need theirs as they land — as an error on the page being
written, not as a worklist.

Everything else that used to live here has been fixed rather than documented:
numerically coded categorical answers are `multiplechoice`, four-digit numbers
are grouped, and figure curves come from analytic primitives. Two rules that
were over-firing were narrowed at the same time — an incidental value collision
is not a defect (the mode of a data set *is* one of the printed numbers), and
`\phantom{0000}` long-division spacing is not a number. The trivially
satisfiable fill-ins are closed class by class — the record moved to
`docs/history/math.md`.

## Grader hyphen fold, re-key notes, and glossary bullets (October 27, 2026)

Three rules landed the day Derek closed the standing "open for Derek"
list. **The text grader reads a hyphen as nothing as well as a space**
(`assets/js/lib/text/check-text.mjs`, `closedForm`): `fore-gut` grades
for `foregut` and `semi-conservative` for `semiconservative`, both ways and
under the plural folds, while a spaced respelling (`fore gut`) folds under
neither. The hyphenated or closed respelling of the answer or of a kept
member is now a redundant accept member (lint), and 127 such members were
stripped from 91 pages, all but two in Microbiology; their ledger records
carried once `ledger-carry` was fixed to test the raw old spelling instead
of its normalized form, which had left 88 sound records "accept-narrowed".
**A Source note under a multiple choice never prints the key**
(`docs/subjects/life-sciences.md`, "Multiple choice"; lint). **A Key terms
glossary is one entry per bullet** (`docs/authoring-playbook.md`; lint;
`docs/history/math.md` for the split). Two items on the list needed no
change: Microbiology 14.6's Kirby-Bauer Short Answer stays folded into its
self-check, as `docs/subjects/microbiology.md` already records (September
26, 2026), and the figure-bound choice component has no planned
replacement, which `life-sciences.md` now says.

## Grader Greek-letter fold (November 26, 2026)

Derek, asked how Chemistry should write a Greek letter in an item before
chapter 21 meets α, β, and γ: "let's try to solve the greek letters now."
**The text grader reads a Greek letter as its English name**
(`assets/js/lib/text/check-text.mjs`, `GREEK_NAMES`): `α particle` grades
for `alpha particle` and `beta-oxidation` for `β-oxidation`, both ways, the
capital with the small letter and the symbol variants (ϕ, ϑ, ϵ) with their
letters. A mu directly before a Latin letter is left alone: it is a unit's
micro prefix, which NFKD reads from the micro sign. Until now each spelling
needed the other as an `accept` member. A survey of every `textin` in the
library found twelve items that had the pair and five that lacked it
(`alpha cells`, `beta cells`, `delta cell`, `omega fat`,
`rho-dependent termination` each marked the letter wrong).

The duplicate-member lint reads through the grader, so it named what the
fold made redundant: 14 members on 11 items in 9 files, removed, the
spelled-out member kept where two members were the pair. One member was
replaced and not removed: Microbiology 18.2's `beta-2 microglobulin`
beside the key `β₂ microglobulin` became `beta 2 microglobulin`, since
the key reads `beta2` and the hyphen fold does not reach the spaced
form. All 11 records carried (`ledger:carry`), none re-solved; no floor
moved. `life-sciences.md` "Greek nomenclature prefixes are prose" said to
list the spelled-out forms in `accept`; it now says the grader reads them.
The per-book lists are in each book's history.

## AGENTS.md and the core playbook consolidated (December 4, 2026)

With the Chemistry 16–17 block (`docs/history/chemistry.md`, same date): `AGENTS.md` 5,245 → 5,215 words (9 cuts) and `docs/authoring-playbook.md` 7,620 → 7,575 (8 cuts), all dates and who ruled; a second reader found nothing lost. One correction beside the cuts: `baseline:update` runs five counting gates, with `--min-covered`, where the playbook said four. The text removed, verbatim:

### Text removed from AGENTS.md, verbatim

Diff base: the document as it stood at commit a7e57e21. Each entry: the ledger row, the old line, the text taken out (between the fences, exactly, leading whitespace and line breaks included) and, where the cut left a seam, what stands in its place.

#### The answer ledger

**1. line 296 — The three readings prove keys; nothing mechanical reads what …** (history)

````
 *(September 22,
2026)*
````

**2. line 323 — (start of paragraph)** (history)

````
**Re-solving after a sweep** *(September 23, 2026)*:
````

In its place:

````
**Re-solving after a sweep**:
````

**3. line 328 — **Re-solving after a sweep**** (history)

````
or since October 27, 2026 a hyphenated or closed
````

In its place:

````
or a hyphenated or closed
````

**4. line 331 — **Re-solving after a sweep**** (history)

````
stem (November 14, 2026);
````

In its place:

````
stem;
````

**5. line 333 — **Re-solving after a sweep**** (history)

````
judges a solver on value, not form (October 4, 2026);
````

In its place:

````
judges a solver on value, not form;
````

**6. line 335 — **Re-solving after a sweep**** (history)

````
no grader reads it (December 3, 2026);
````

In its place:

````
no grader reads it;
````

**7. line 346 — A hint that points by position is not in …** (history)

````
considered and deferred (October 2026) until
````

In its place:

````
considered and deferred until
````

#### Which model runs which agent

**8. line 422 — The parent (orchestrator) session runs on Fable. Every subagent …** (history)

````
never left to default. Set October 15, 2026 (Derek);
every run recipe
````

In its place:

````
never left to default.
Every run recipe
````

#### Commits

**9. line 538 — **A run commits its own files at a green close-out, without asking**** (history)

````

*(Derek, October 24, 2026)*.
````

In its place:

````
.
````

### Text removed from docs/authoring-playbook.md, verbatim

Diff base: `the document as it stood at commit a7e57e21`. Each entry: the ledger row, the old line, the text taken out (between the fences, exactly, leading whitespace and line breaks included) and, where the cut left a seam, what stands in its place.

#### 0. Source-first workflow (required for AI agents)

**1. line 91 — **A corrected claim, value, answer, or figure label**** (history)

````
nested `*` closes the italics *(September 23, 2026)*.
````

In its place:

````
nested `*` closes the italics.
````

#### 3. Exercises and components (shortcodes)

**2. line 447 — Three neighbour and hint rules …** (history)

````
are lint errors since September 22, 2026
(`tools/lint/lints-leaks.mjs`)
````

In its place:

````
are lint errors
(`tools/lint/lints-leaks.mjs`)
````

**3. line 464 — Three neighbour and hint rules are lint errors since …** (history)

````
 *(October 16, 2026; 12 shipped
pages reordered)*
````

**4. line 555 — **Follow-up (`followup`)**** (history)

````
answers the first *(Chemistry chapter 4)*.
````

In its place:

````
answers the first.
````

**5. line 610 — A shortcode param never holds an HTML character reference …** (history)

````
Lint error since September 22, 2026.
````

In its place:

````
Lint error.
````

**6. line 614 — **Never a straight `"` inside a double-quoted param**** (history)

````
not once at the end *(September 23, 2026)*.
````

In its place:

````
not once at the end.
````

#### The section-final `## Practice` block

**7. line 632 — **term**** (history)

````
 (the math books' glossaries
were one run-on paragraph each until October 27, 2026, when 181 pages were
split)
````

#### 5. Working rules

**8. line 870 — **A decision left to Derek is shown, not only described**** (history)

````
 *(Derek,
  November 15, 2026)*
````

## The corpus review (December 29, 2026)

Derek asked, before Chapter 10 of Physics 1, for a review of every playbook,
lint, and authoring document: trim what is not needed, reduce what is said
twice, clear whatever an agent could misread in a run, and find what would
improve the process. It was done on the branch `corpus-review`, cut from
`main` at `25cbf9c7`, in a second worktree; nothing was merged or pushed. He
asked too whether the loop itself (write the playbooks, author, add what a run
teaches, consolidate, repeat) should give way to something else, and gave
leave to build a restructure if it proved far better. It did not: the loop
stays, and what the measurements supported was built inside it. Each
subject's history has an entry of this date for its own documents; this one
holds the method, the measurements, the gates, and the whole list of what is
Derek's to decide.

### What was measured first

**What the documents are made of.** The documents an agent or the parent
reads (332,159 words, in 5,713 units: a list item, a table row, a paragraph)
were classified by one Author-kind reader, and 1,354 of the units by a
second. The two agreed on the kind of 93.4% of units, on when a unit applies
of 93.8%, on whether a program could produce what it asks of 83.1%, and on
what holds it of 78.4% (88.1% on gate-held or not).

| Of all words | Share |
|---|---|
| a rule about what a page, an item, or a figure must be | 50.8% |
| a rule about how the work is done | 22.5% |
| reference text looked up while writing (a shape row, a grammar, a specimen) | 16.9% |
| a fact about a book or the tooling at some time | 4.8% |
| a ruling on one item no later page meets, or provenance | 2.2% |
| routing, and explanation with no instruction | 2.8% |

| Of the words of rules | Share |
|---|---|
| a gate refuses every breach | 10.0% |
| a gate holds part, and a reader judges the rest | 41.8% |
| no gate holds it, but a script could tell a breach | 12.7% |
| only a reader's judgment can tell | 35.4% |
| it applies only where a page has a named form, item kind, or figure | 82.2% |
| a program could produce exactly what it asks | 16.9% |
| a program could produce a default a writer reviews | 31.7% |

**What a run costs.** Chapter 9 of Physics 1, the last run, was profiled from
its 41 transcripts: 56.4 million tokens in input-equivalents (a cached token
read counts a tenth, one written 1.25, one output five). The eight section
authors were 26.0%, the parent 14.5%, the gate agent 12.3%, the eight section
checkers 10.7%, the rendered-page readers 6.9%, the decisions drafters 5.8%,
the drafter of the second round of rulings 4.9%, the values readings 4.2%,
the claim pass 2.5%, the errata verifier 2.5%, the fix check 2.0%, the errata
drafter 1.8%, the consistency reader 1.7%, the placing of lessons 1.7%, the
blind solvers 1.4%, and the history and the landing page 1.0%. A fifth of the
cache writes (21%) were the contexts of resumed agents loaded again.

**What reached the agents.** Six of Chapter 9's fourteen section authors and
checkers were short of up to 502 lines of the rules they were sent to. A long
file read through the shell comes back as a two-kilobyte preview with the
rest dropped and nothing said; the Read tool delivers it whole.

**What the checkers found.** Chapter 9's checkers reported 80 findings: 20
defects, none of them a fault of transcription, and 15 of the 80 a lint could
have caught.

### What the measurements said

- **Trim.** Seven words in a hundred are state or one item's ruling, and
  three more are routing. The consolidations at the ends of blocks had
  already taken most of what could go. The fixers moved 13,283 words to
  history and added more than they cut: the documents went from 335,001 to
  340,298 words (1.6% more), because most findings were a rule that lacked
  its deciding sentence, a pointer to nothing, two rules that disagreed, or a
  reader never sent to a rule it needs.
- **Route.** Four fifths of the rules bind only a page with a named form. So
  a reader is best served by being handed the rules its page meets, whole,
  and no others. Built for Physics as reading files (below).
- **Gate.** An eighth of the rules had no gate and could have one. The ones
  the review met in scope were written (below); the others are on the list.
- **Generate.** A program could draft a sixth of what a page must be, and a
  default for a third more. But no checker finding of Chapter 9 was a
  transcription fault, so a drafted scaffold would save an author's output
  and no defect. Not built. A generator exists for appendix tables, a
  Review's key equations, and Calculus's derived pages, and none for a
  section's exposition.

### What was done

**The documents.** Nineteen fixers, Author kind, each took a cluster of
documents with the readers' findings on it and a ledger of one row per
finding: what was changed, where, and the evidence the fixer saw itself.
About 390 findings were applied, about 95 were left as questions with
options, and the rest were sent to another cluster's file or refused with a
reason. A second reader for each cluster, who had not seen the fixer's
notes, then read the old text against the new: 60 findings in all (a rule
lost, a rule weakened, a tag that claimed more than its gate holds, a
contradiction left or made), every one applied.

| Cluster | Documents | Applied | Questions | Second reader |
|---|---|---|---|---|
| P1a, P1b | `physics.md` | 34 | 11 | 6 |
| P2 | `physics-inherited.md`, `chemistry-inherited.md` | 23 | 4 | 4 |
| P3 | the Physics briefs | 20 | 1 | 5 |
| P4 | the Physics recipes, its check prompts, the Chemistry check playbook as Physics reads it, `consolidate.md` | 35 | 7 | 7 |
| P5 | the twenty Physics questions decided in scope, and the reading files' wiring | 27 | — | 6 |
| C1a, C1b | `chemistry.md` | 45 | 5 | 4 |
| C2 | the Chemistry briefs | 27 | 6 | 3 |
| C3 | the Chemistry check kit | 17 | 6 | 1 |
| K1 | `AGENTS.md`, `CLAUDE.md`, the core playbook, `architecture.md` | 19 | 4 | 5 |
| K2 | the re-review kit, the source workflow | 20 | 7 | 2 |
| L1 | `life-sciences.md`, `biology.md`, `microbiology.md` | 21 | 2 | 5 |
| L2 | `anatomy-physiology.md`, its briefs, the life-sciences check playbook | 21 | 6 | 4 |
| L3 | the Anatomy and Physiology recipes and check prompts | 8 | 12 | 1 |
| M1a, M1b | `calculus.md` | 40 | 11 | 2 |
| M2a, M2b | `math.md` | 40 | 5 | 4 |
| M3 | the Calculus kit, the math check playbook | 19 | 8 | 1 |

**The gates.** A gate agent took two lists of requests, with a test for each
change and each new test sabotaged once to see it fail.

- `{,}` outside math prints its braces: a lint on every book
  (`digitGroupsOutsideMath`), which finds 44 places on `main`, all on four
  Precalculus pages, and none in the 3,521 figure specs, whose labels it
  reads too.
- Physics: the sentence on $g$ may be followed only by "Give the reason for
  your answer." on a self-check and by one question on a multiple choice
  (`gravitySentence`); an estimate's question says "order of magnitude"
  (`orderOfMagnitudeHits`, two closings of Section 1.5 reworded); a
  self-check sets a Greek letter as math in its question, hint, and model
  answer (`selfcheckGreekHits`, no hit in 204).
- `verify-section` prints the count of graded items as `solve:emit` writes
  them. A Knowledge Check's assembly keeps one vector typing line. Two lint
  messages that gave Physics the Chemistry advice were corrected. Four tool
  headers no longer put the build in the background. A test holds `AGENTS.md`,
  `CLAUDE.md`, the core playbook, and `architecture.md` free of provenance.
- `npm run reader:measure -- <subagents folder> --reading <folder>` says,
  from the transcripts, whether each reading file reached its agent whole.

**Physics.** The reading files, the run facts by page, the brief of the
values reading, and the decisions taken in scope are in
`docs/history/physics.md`.

**Pages.** Four Precalculus pages lost 46 `{,}` set outside math (nine items
solved again, all agreed), and Section 1.5 of Physics 1 had two closings
reworded (two items solved again). Errata 6902 and 6903 (Precalculus 4.6)
were found by the blind solver on the way and logged.

**The recipes every book binds.** `docs/briefs/anatomy-physiology/run.md` §0
now tells every prompt to send its agent to its brief, and to every document
the brief names, with the Read tool and never through the shell.

### The experiment

Section 9.7 of Physics 1 was authored again in a copy of the tree, from the
Chapter 9 run's own facts with its later amendments taken out, by an author
and then a checker who were handed reading files in place of lists of
sections. Both were measured against the first pass of the agents that did
the same work in the Chapter 9 run.

| | Chapter 9 run | With reading files | |
|---|---|---|---|
| Author, input-equivalent to its first hand-back | 1,000,075 | 806,682 | 19% less |
| Author, context before its first write | 258,414 | 226,756 | 12% less |
| Author, calls to the model | 21 | 15 | |
| Checker, input-equivalent | 697,619 | 762,938 | 9% more |
| Checker, largest context | 285,185 | 265,158 | 7% less |
| Checker, calls to the model | 15 | 18 | |
| Both | 1,697,694 | 1,569,620 | 8% less |

Every reading file reached its agent whole, in one call each (six for the
author, five for the checker); in the Chapter 9 run the same two agents read
`chemistry.md` in two and in four ranges. The new page's four numeric keys
and their forms are those of the committed page. Its checker, on a first
draft with no ruling yet made, found six defects and seven concerns, among
them five faults of the source that the Chapter 9 run's errata record (6872
and 6876 to 6879), and every key right.

So the saving is real and small: 8% on these two agents, which is inside what
the count of calls alone moves, on agents that are 37% of a run. The gain
that holds is delivery: the rules arrive whole, and one command says so. It
is one section, once. Not controlled: the lints are stricter than they were
at Chapter 9, the pilot's copy of the documents was taken before the last
second reader's repairs, and one rubric file of the old run was not kept.

Two things the pilot showed were made rules the same day. Its author's first
act was to `cat` its brief through the shell, and it got a preview (the rule
on the Read tool above). Its checker could open the errata log and the
decisions file, which held the parent's rulings on the very page:
`docs/briefs/physics/checker.md` now closes both until the checker's defects
are written.

### What was not built, and why

No restructure proved far better than the loop. A packet of rules per unit
of a page, an index of rules by trigger, and a drafted scaffold were each
weighed against the numbers above and left: the first two are the reading
files with more machinery, and the third saves no defect. What is left to
save lies elsewhere, and was not tested here: the parent's own context
(14.5% of a run), the gate agent (12.3%), and resumed agents (a fifth of the
cache writes).

### For Derek

Nothing below is applied unless it says so. Each has a recommendation, and
the fixer's is mine unless a note says otherwise. "Work" is S (one or two
sentences), M (a fixer and a second reader), or L (a run).

#### Before Chapter 10

1. **Six vector items of Physics 1 accept a sum left undone** (M2a-1): 2.3
   (three), 2.4, 6.1, and the Chapter 9 Review. Probed on Section 2.3:
   against `\langle -4,-6\rangle` with no form, `\langle -3-1,-2-4\rangle` and
   `\langle -\frac{8}{2},-6\rangle` are `correct`; under `decimal` both are
   `form`, while `-4\hat{i}-6\hat{j}` and `\langle -4.0,-6.0\rangle` stay
   `correct`; `whole-number` refuses `-4.0` too. `physics.md`'s
   `whole-number-vector` row rules "NO `answerForm`", and the history calls an
   unworked product on a vector "a known limit". **Recommended:** `decimal` on
   the three keys with no unit, the `vector` row's `sig-figs` on the three
   with one after each is read, the row changed, and the lint taught to ask a
   form of a vector key. Chapters 10 and 11 key torques and angular momenta as
   whole-number vectors, so the row decides many new items. Work M.
2. **One more reader on the Chapter Review page** (P4-1, option B): a reader
   for claims and consistency on the Review and the landing. The Review's
   physics is judged by its checker alone today (Chapter 9's had 35 items and
   15 key equations); the chapter's consistency reading cost 104 thousand
   tokens. **Recommended: B.** Work S.
3. **A parent session that is not on Fable** (K1-16). **Recommended:** it
   goes on, and launches every subagent by the table, the Fable solver
   included. Work S.

#### Before Knowledge Check 3 of Physics 1

4. **What binds from Chemistry's check rules, written into `physics.md`**
   (P4-7), and the four check prompts cut to "run every test of "A usable
   example"" (P4-6). Both are a row of `physics.md`, "Owed, and when".
   **Recommended:** both, together. Work M.
5. **The second checker of a check reads the self-check and graded-item
   rules, and the parent's rulings after it has answered** (C3-4, both kits).
   **Recommended:** both. Work S.
6. **The check source gate confirms a wrong electron count for an ion**
   (C3-7): Physics checks run the same gate. **Recommended:** fix it with a
   test, and move the four gap notes to `chemistry.md`. Work M.

#### Physics, later

7. **Rules on `physics-inherited.md` that no Physics 1 page can meet** (P2-1:
   heat signs, equilibrium, cell potentials, pH, entropy, the colour of
   light; no pinned Volume 1 module has a case). The fixer recommends cutting
   them. **Recommended:** leave them until Physics 2 is pinned, since
   thermodynamics and light then need most of them back.
8. **One list of the Chemistry shape rows Physics uses** (P2-2, option A),
   after the 17-chapter inventory is run against the 26 unnamed rows. Until
   then a row `physics.md` does not name is used only after the parent rules
   (applied).
9. **The two entries of "Open, for Derek" in `physics.md`** (P1b-8, option
   B): both are stated as rules marked Recommended in "The figures of a
   measured key", and the finished pages follow both. **Recommended:** rule
   them, and the list is empty.
10. **Section 1.3's speed of light, keyed `3\times10^{8}` under `sig-figs:1`**
    (P1a-5), and Section 1.2's 8 exagrams with it. **Recommended:** leave
    both as exceptions on their pages; `3.0\times10^{8}` would refuse what
    the source prints.
11. **Section 3.3's numeric filler** stands in a group that already has a
    cloze, so "no sentence serves the objective" does not fit it. It is
    sound. **Recommended:** the clause becomes "and the objective is still
    short of the floor after its keyed exercises and its sentences". Work S.
12. **"Static figures" of `math.md`** (M2b-2): a Physics author with one
    plane graph is sent to 14,157 words, and a section of their own for the
    3-D rules leaves about 7,800. **Recommended: A.** Work M.

#### The kits every book reads

13. **A procedure for one page or one defect** (K2-1): `docs/re-review/README.md`
    has only a chapter's loop. The proposed section has the parent edit, one
    fresh second reader for a changed key, stem, option, or figure, the
    ledger carried, and the gates. **Recommended: A.** It says what a small
    correction is checked by, so it is yours. Work S.
14. **A standing fixer brief for Chemistry and Physics** (K2-2, C2-C4-31).
    **Recommended:** one file for both, written when the next pass over
    several pages is asked for. Work M.
15. **The core playbook's §5 is mostly the parent's rules** (K1-18), three of
    them also in `AGENTS.md`. **Recommended:** move it there when a kit that
    sends its author to §5 is next used; no Physics agent reads §5. Work M.
16. **The re-review kit** (K2-3 to K2-7): the campaign's budget table to the
    archive; the footer-rewording loop cut, its reader's brief kept; "apply
    new forms only after your page's checker has finished" said of a
    figure-spec feature; the missing-footer procedure for math checks cut
    (the lint refuses such a page); the parent's duties moved out of three
    agents' briefs. **Recommended:** all five, in one pass. Work M.
17. **One table for the pinned books** in `openstax-source-workflow.md`
    (K2-8). **Recommended:** at the next book's pinning.
18. **The errata log's opening sentence** (gitignored, so not edited here)
    says the dismissed suspicions sit "at the very end"; 41 headings open
    "Reviewed and *not* errata" and a Confirmed block follows the last.

#### Pages of finished books

19. **Microbiology 21.3 (roseola, "a macular or papular rash") and 22.3
    (rubella, "from mother to fetus")** follow the Disease Profile image
    where the pinned alt differs, and their footers do not disclose it; 21.4
    does. **Recommended:** two footer clauses. Work S.
20. **Two Calculus items that ask for a smallest whole number declare
    `decimal`** (Volume 1, Section 5.6, and Volume 2, Section 1.6, each at
    line 443), where the new `whole-number` row of `math.md` would have
    `whole-number`. All they lose is that a typed `2.0` is `correct`.
    **Recommended:** leave them.
21. **A multiple-choice option wider than a phone's window** in a math book:
    no document says what the author does, and the second reader refused a
    new order to leave the item out. **Recommended:** rule it when a page
    next meets it.
22. **The Calculus reader's recorded load is stale**: `data/corpus-words.json`
    records 17,712 words for a section author who reads 80,902, the largest
    load of any reader, and the same on `main`. **Recommended:** record it,
    and build reading files for the next math book before it starts.

#### The fixers' questions on the finished books

**What is graded right, and what a gate refuses.**

23. **C1a-C1/2.** May a learner who rounds at every step, and lands one unit off, ever be graded right? Options: A. No: cut the rule's exception and set the two items that use it to `last-digit:0`. B. Yes: keep the exception, naming those two items as its only uses. **Fixer recommends:** A; the rules then agree, and the grader already tells a step-rounder what happened. Changes: `chemistry.md`; 2 graded items on 2 pages (4.5's 35.0 mL, 21.2's 148.4 MeV). History once recommended leaving both. Reaches Physics 1 or the next book: Next book, through `chemistry.md`. Physics has its own exception in `physics.md`. Work: S. Check: `sed -n 20786,20796p docs/history/chemistry.md`. Run: both items named, "leave both".
24. **C1a-C2/2.** What example does a stem print when the page's own key is a charge of 1+ or 1−? Options: A. Another pair that is no key of the page; the lint accepts any pair. B. Keep 1+ and 1−, and drop the "no key" rule for charges. **Fixer recommends:** A; the oxidation-state and formal-charge closings already work so. Changes: `chemistry.md`, `lints-leaks.mjs`, a test. No page: the three items key 4, −3, and 2. Reaches Physics 1 or the next book: Next book, through `chemistry.md` "Shape rows". Work: S. Check: `grep -rn -A2 'as 1+ or 1−' $CH | grep answer=`. Run: −3, 2, 4.
25. **C1b-C3/6.** Is the lint that refuses a stem printing an earlier part's key turned on for Chemistry? Options: A. Yes, with one exemption for 15.1's reagent item. B. Yes, with 15.1's parts (a) and (b) exchanged and no exemption. C. No. **Fixer recommends:** A; the ion is one of two in the source's own mixture, and later edits are then checked. Changes: `chemistry-ch20.mjs` and its tests; `chemistry.md` "What is still open". B also reorders 1 page. Reaches Physics 1 or the next book: Next book, through the lint. It is already on for Physics. Work: S. Check: `node compile-count.mjs`. Run: 1 hit, 15.1 line 1566.
26. **C1b-C3/7.** Is the check that recomputes printed arithmetic turned on for Chemistry? Options: A. No; adapt it when the next physical-sciences book starts. B. Adapt it now and turn it on. **Fixer recommends:** A; the fixer read all 15 hits and found each a misreading by the tool. Changes: A: nothing. B: the tool and its tests; no page. Reaches Physics 1 or the next book: Next book, through the tool. It is already on for Physics. Work: A none; B L. Check: `node compile-count.mjs`. Run: 15 hits on 8 pages, as the fixer says.
27. **C3-1.** On a KC, should the blind solver answer formula and equation items, as well as numbers, before it opens a page that prints them solved? Options: A. Yes, both. B. Equations only. C. No; the parent adds it by hand when needed. **Fixer recommends:** A; today these are answered after their Solutions are read. Changes: Chemistry `kc-prompts/solver.md`, `kc-run.md` §0, the Chemistry KC playbook's Verify step 5. No page. Reaches Physics 1 or the next book: Next book (kit). Physics reads the same playbook, but its solver prompt names fill-ins only. Work: S. Check: ``grep -c 'answer every `fillin` packet' $B/chemistry/kc-prompts/solver.md``. Run: fill-ins only.
28. **C3-7.** Where do the known gaps of the KC source gate live, and is the one that confirms a wrong electron count for an ion fixed? Options: A. Leave them in `kc-run.md` §5. B. Move four gap notes to `chemistry.md` "What is still open". C. B, and fix the ion's count, with a test. **Fixer recommends:** C; an editor of a check looks there, and this gap passes a wrong key. Changes: `kc-run.md`, `chemistry.md`, `tools/source/knowledge-check.mjs`, a test. No page rests on the gap (fixer's grep). Reaches Physics 1 or the next book: Yes; Physics checks run the same gate. Work: M. Check: `sed -n 204,211p $B/chemistry/kc-run.md`. Run: the note says 54 is refused and 53 confirmed. The gate itself: not run. **Note.** Item 6 above.
29. **M1a-3.** Should the lint refuse the "Enter a number, ∞, or −∞" line in a group where no answer is infinite? Options: A. Yes. B. No; leave it to the reader. **Fixer recommends:** A; the lint already holds the data, and no finished page fails. Changes: `lints.mjs`, a test, ruling 2's "(lint)". No page. Reaches Physics 1 or the next book: Next math book, through the lint. Work: S. Check: `node compile-legend.mjs`. Run: 12 sets carry the line, all 12 hold an infinite key.
30. **M2a-1.** Should six Physics 1 vector items refuse a sum typed undone, such as ⟨−3−1, −2−4⟩ for ⟨−4, −6⟩? Options: A. Yes: add `answerForm="decimal"` to the six, and teach the lint to test vectors. B. Add the form to the six only. C. Leave them. **Fixer recommends:** A; every other number key already declares a form. Changes: 6 graded items on 4 pages (2.3 three, 2.4, 6.1, Chapter 9 Review); A also `lints.mjs` and a test. `physics.md`'s `whole-number-vector` row must change too: see the last section. Reaches Physics 1 or the next book: Yes, now: Physics pages and `physics.md` "Answer shapes". Work: M. Check: `node compile-probe.mjs`. Run: three of the six tried, each `correct` with no form; the first is `form` under `decimal`. **Note.** Item 1 above. The fixer passed over the `whole-number-vector` row of `physics.md`, which rules the three items with no unit; the other three carry units and may be the `vector` row's.

**Rules.**

31. **C1a-C2/6.** When a stem links a section that prints the item's answer, is the link removed, or kept and disclosed in the footer? Options: A. Kept and disclosed for a required section link; removed only for a chapter opening or an appendix. B. Kept only where the item's own page also prints the answer; unlink 18.11's five stems. **Fixer recommends:** A; it describes all four pages as they stand. Changes: A: `chemistry.md` and its copy in `physics-inherited.md`; no page. B: 5 items on 1 page. Reaches Physics 1 or the next book: Yes, through `physics-inherited.md`, which carries the same rule. Work: S. Check: `grep -n "itself prints the key" $S/chemistry.md $S/physics-inherited.md`. Run: the condition stands in both.
32. **C1b-C3/2.** Three rules about section pages (keep every table row, balance every reaction, count every Lewis structure's electrons) stand under "Appendices", which the author is told to skip. Where do they go? Options: A. Move them to "Source defects and Source notes" and "Figures". B. Leave them, and add them to the reading lists. C. Leave them. **Fixer recommends:** A; no gate and no reader holds the electron count. Changes: `chemistry.md`, about 200 words moved. No page. Reaches Physics 1 or the next book: Next book, through `chemistry.md`. Physics: no. Work: S. Check: `grep -n 'Not "Appendices"' $B/chemistry/author.md`. Run: line 41.
33. **C2-C4-4.** While the parent rules on a wrong source answer, what does the author put on the page? Options: A. The computed value, with a Source note, reported. B. The source's value, reported, a wrong figure count included. C. The source's value where the value is wrong; the data's count where only the figures are wrong. **Fixer recommends:** C, stated in the playbook; a wrong value needs three sources compared first. Changes: C: one sentence in `chemistry.md`; `author.md` already says it. A also changes `author.md` and `physics-inherited.md`. No page. Reaches Physics 1 or the next book: Yes; the Physics author brief and `physics-inherited.md` carry the wrong-value half. Work: S. Check: `sed -n 207,212p $B/chemistry/author.md`. Run: it states option C.
34. **C2-C4-33.** Is the list of hard-to-read inline fractions reviewed now, and the watch on the `\dfrac` ban closed? Options: A. Yes: decide the ban and cut the watch from three Chemistry briefs. B. Keep the watch until Physics is finished. **Fixer recommends:** B; one review then covers both books. Changes: B: nothing. A: `chemistry.md`, three briefs. Reaches Physics 1 or the next book: Yes; three Physics briefs and `physics-inherited.md` carry the watch. Work: B none; A M. Check: `grep -rln 'dfrac' $B/physics $B/chemistry`. Run: the author, checker, render-reader, and KC author briefs of both kits, and Chemistry's `run.md`.
35. **C2-C4-30.** All Chemistry pages exist. Is the allowance for a plain-text reference to an unwritten section removed? Options: A. Remove it from both briefs and the playbook. B. Leave it. **Fixer recommends:** A; it can now excuse only a missing link. Changes: `author.md`, `checker.md`, `chemistry.md`. No page. Physics must keep its copy: see the last section. Reaches Physics 1 or the next book: Yes; `physics-inherited.md` copies the sentence, and a new book needs it. Work: S. Check: `grep -n "not written yet" $S/chemistry.md $S/physics-inherited.md`. Run: one line in each. **Note.** If A is chosen, the same edit says that the copy in `physics-inherited.md` stays: Physics still has unwritten sections.
36. **C3-3.** Should three lessons only the parent reads go into the prompts of the KC author and checkers? Options: A. Yes: an `accept` entry that repeats the stem; two-option and list-what-to-say tells; no option from a corrected sentence. B. No. **Fixer recommends:** A; each was a defect the checker had passed. Changes: three files in Chemistry `kc-prompts/`. No page. Reaches Physics 1 or the next book: Next book (kit). Physics has the `accept` test only in its second checker's prompt. Work: S. Check: `grep -rln "restates the stem" $B/*/kc-prompts`. Run: the Physics second checker only.
37. **L1-9.** When an objective has too few items, which filler comes first? Options: A. Summary item, glossary term, body sentence. B. Glossary term, summary item, body sentence. C. Leave the general rules; Microbiology says its order differs. **Fixer recommends:** A; a glossary recall most often re-asks a source item backwards. Changes: `life-sciences.md`, `microbiology.md`. No page. Reaches Physics 1 or the next book: Next life-sciences book, through `life-sciences.md`. Work: S. Check: `grep -n "runs thin\|fill thin groups\|Prefer a glossary" $S/life-sciences.md $S/microbiology.md`. Run: all four passages stand.
38. **L2-6.** May a KC ask for a term that the section page already asks for, if the meaning is worded differently? Options: A. No. B. Yes; the reverse-recall rule then says so. **Fixer recommends:** A; the checks are already built that way. Changes: the life-sciences KC playbook. Under A, 2 graded items on 2 checks (Biology 17.2 `genetic marker`, Microbiology 8.3 `redox potential`) are replaced or recorded. Reaches Physics 1 or the next book: Next life-sciences book. B would also reach Physics, whose KC readers read the reverse-recall rule. Work: S; M if the two are replaced. Check: `node compile-count.mjs`. Run: 505 items, exactly those 2.
39. **L2-7, L3-9.** May a replaced KC item change its type, for example from typed text to multiple choice? Options: A. Yes, in two named cases the parent authorizes: no clean key of that type is left, or the page declined the table. B. No; cut both cases from the recipe and the prompt. **Fixer recommends:** A (both files); both cases happened, and B leaves the author no legal move. Changes: the life-sciences KC playbook, `brief-knowledge-check.md`, `second-checker.md`. No page: 11.5 and 27.3 stand. Reaches Physics 1 or the next book: Yes; Chemistry and Physics KC readers read that part of the playbook, and `kc-run.md` §0. Work: S. Check: `grep -n "keeps its item's type" docs/knowledge-check-playbook-life-sciences.md`. Run: line 210, no exception.
40. **L2-8.** What in the module may fix the answer of a graded Interactive Link Question? Options: A. One sentence, one caption, or one table; never a figure label alone. B. The parent's test, which also allows a paragraph. **Fixer recommends:** A; it is the test already set for every converted item. Changes: `anatomy-physiology.md`, `author.md`, `checker.md`, `run.md`. Finished pages stay; the fixer did not re-read them, and some may fail A. Reaches Physics 1 or the next book: Next life-sciences book (kit). Work: S. Check: `sed -n 176,179p $AP/run.md; sed -n 73,76p $AP/checker.md`. Run: "a paragraph" in one, "ONE module sentence, table, or figure" in the other.
41. **L2-19.** Thirty rules in the Anatomy and Physiology playbook would serve any life-sciences book. When do they move to the shared playbook? Options: A. When the next book is pinned. B. Now. C. Never. **Fixer recommends:** A; Biology and Microbiology pages were never measured against them. Changes: `anatomy-physiology.md`, `life-sciences.md`; four parent rules go to a recipe. No page. Reaches Physics 1 or the next book: Next life-sciences book, which would otherwise never see them. Work: M, at the next book. Check: `grep -c "Headline glossary terms are not" $S/life-sciences.md`. Run: absent there; stands at `anatomy-physiology.md:315`.
42. **L3-14.** About 18 item rules stand in the parent's KC recipe and again in the prompts. Do they move to the playbook? Options: A. Move them once and point to them. B. Leave them, and give the author the one rule it lacks: cut a rubric clause that repeats its stem. C. Leave everything. **Fixer recommends:** B; a move changes what Physics readers read mid-book. Changes: B: one sentence in `kc-prompts/author.md`. No page. Reaches Physics 1 or the next book: A yes, through `kc-run.md` §0. B no, though the Physics KC prompts lack the sentence too. Work: B S; A M. Check: `grep -rn "clause that restates" $B/*/kc-prompts`. Run: nothing.
43. **M1a-1.** Which answer form does an exact number holding π take, the short one or the longer one that also checks trigonometry? Options: A. The short forms everywhere. B. The longer forms for new or edited items; finished items stand. C. Leave the rulings. **Fixer recommends:** B; Volume 3 carries it and it refuses more half-worked answers. Changes: one ruling in `calculus.md`. No page. B's wording needs a correction: see the last section. Reaches Physics 1 or the next book: Next math book (`calculus.md`). Work: S. Check: `node compile-probe.mjs`. Run: the forms differ on a sum with π, not on `\pi(16-8)`. **Note.** If B is chosen, name ruling 252 for π beside a number: ruling 90's form refuses the key `\frac{1}{6}(8+3\pi)`, which ruling 252's takes.
44. **M1a-2.** When the source leaves out a needed fact, does the page supply it or leave the exercise out? Options: A. Supply it if it is one value or condition and the printed answer then follows exactly; otherwise leave it out. B. A region with an unnamed boundary is always left out; everything else is supplied. **Fixer recommends:** B; it states what the finished pages do. Changes: one sentence in ruling 116. No page. Reaches Physics 1 or the next book: Next math book (`calculus.md`). Work: S. Check: `grep -n '^73\. \|^80\. \|^116\. ' $S/calculus.md`. Run: all three stand, with no cross-reference.
45. **M1b-2.** Is an unreduced answer such as 14/(2π) accepted when the key is 7/π? Options: A. No, except where the source itself prints it unreduced. B. Yes from now on; finished items stand. C. Leave the two tables that disagree. **Fixer recommends:** A; most finished items carry it, and it refuses unreduced work. Changes: ruling 319's table. No page. Reaches Physics 1 or the next book: Next math book (`calculus.md`). Work: S. Check: `node compile-probe.mjs`. Run: `form` under `no-like-terms`, `correct` under `exact`.
46. **M3-D6.** In a math book other than Calculus, what stands under a section the review sets do not reach? Options: A. Nothing is said. B. The Calculus rule: a keyed end-of-section exercise its page does not ask, named in the footer. **Fixer recommends:** B; Calculus met the case five times and left no section empty. Changes: the math KC playbook. No page. It widens the permitted source. Reaches Physics 1 or the next book: Next math book, through the playbook. Work: S. Check: `sed -n 33,41p docs/knowledge-check-playbook-math.md`. Run: the exception is given for Calculus only.

**How a run goes.**

47. **C1b-C3/8.** Which recipe tells the parent to run a completion audit when a book ends? Options: A. One step at the end of Physics `run.md`, pointing to Chemistry's procedure. B. Move the procedure to `docs/re-review/README.md`; each recipe points there. C. Physics has no audit. **Fixer recommends:** A; it adds the missing step without moving a tested procedure. B if a third book is planned. Changes: `physics/run.md`. No page. Reaches Physics 1 or the next book: Yes; without it Physics 1 ends with no audit. Work: S. Check: `grep -il "completion audit" $B/physics/*.md $S/physics*.md docs/re-review/README.md`. Run: nothing. **Note.** **Applied, option A**: step 12 of `docs/briefs/physics/run.md` §5.
48. **C2-C4-31.** Does an agent fixing a finished Chemistry page get its own brief, in place of the author's and checker's? Options: A. A short `docs/re-review/brief-chemistry.md`. B. A paragraph in each old brief saying what to skip. C. Leave it to the parent's task brief. **Fixer recommends:** A; math and life sciences have one, and B leaves a 470-line file to sort. Changes: one new file, one README row. No page. Reaches Physics 1 or the next book: Yes; the README sends a Physics fixer the same way. Work: M. Check: `grep -n "Chemistry fixer\|Physics fixer" docs/re-review/README.md`. Run: lines 68 and 71, "no standing fixer brief". **Note.** Item 14 above.
49. **C3-2.** Chemistry's checkers read the parent's computed answers before solving. How is the next book kept from copying that? Options: A. One line at the head of both recipes: use the Physics hand-off (masked page, run facts opened after solving). B. Rewrite the Chemistry checker briefs. C. Leave it. **Fixer recommends:** A; it rewrites nothing that will not run again. Changes: Chemistry `run.md`, `kc-run.md`. No page. Reaches Physics 1 or the next book: Next book (kit). Physics already does it. Work: S. Check: `sed -n 19p $B/chemistry/checker.md`. Run: "Read first: `$SP/run-facts.md`".
50. **C3-4.** Should the KC second checker also read the self-check and graded-item rules, and the parent's rulings after it has answered? Options: A. Both. B. The rules only. C. Neither. **Fixer recommends:** A; opened after the answer, the rulings cost the reading nothing. Changes: Chemistry `second-checker.md`; the Physics one too, the fixer says. No page. Reaches Physics 1 or the next book: Yes; the Physics second checker lists none of the three. Work: S. Check: `grep -c "Selfchecks\|run-facts" $B/*/kc-prompts/second-checker.md`. Run: 0 in each kit. **Note.** Item 5 above.
51. **C3-5.** Who drafts the rulings on a KC's worked examples: the parent, or an agent the parent then rules on? Options: A. One agent drafts; the parent rules in one pass. B. The parent. **Fixer recommends:** A; five of the seven runs did it. Changes: Chemistry `kc-run.md` §1 step 4. No page. Reaches Physics 1 or the next book: Next book (kit). Physics already does it. Work: S. Check: `grep -n "run-facts drafter" $B/chemistry/kc-run.md`. Run: five cost lines; step 4 still says "written by the parent".
52. **L3-1.** May the command that writes the errata extract move ahead of the step that reads it? Options: A. Move it. B. Leave it until the kit is rewritten. **Fixer recommends:** A; the written order cannot be followed. Changes: `anatomy-physiology/run.md`. No page. Reaches Physics 1 or the next book: Next life-sciences book (kit). Work: S. Check: `grep -n "ap-errata" $AP/run.md`. Run: read at 171, written at 304.
53. **L3-2.** When is the source map built, given that two gates skip a chapter without it? Options: A. As each author reports, before that page's checker starts. B. After the last author, with all checkers held. C. Leave it. **Fixer recommends:** A; each checker then has working gates. Changes: `anatomy-physiology/run.md`. No page. Reaches Physics 1 or the next book: Next life-sciences book (kit). Work: S. Check: `sed -n '292p;318,322p' $AP/run.md`. Run: checkers go out first; the map comes after the last author.
54. **L3-3.** May the dead-link check move to the front of the close-out? Options: A. Yes, to step 0. B. No. **Fixer recommends:** A; its own sentence says it runs before step 0b. Changes: `anatomy-physiology/run.md`. No page. Reaches Physics 1 or the next book: Next life-sciences book (kit). Work: S. Check: `sed -n 567p $AP/run.md`. Run: step 6 opens "BEFORE the errata drafter (step 0b)".
55. **L3-4.** The close-out says four clerks start together, but one needs another's file and one job is code. How is it staffed? Options: A. The verifier and pins clerk together, then the errata clerk; the parent fixes tool bugs. B. The same, but an Author-kind agent fixes tool bugs. C. Leave it. **Fixer recommends:** A; the text already forces that order. Changes: `anatomy-physiology/run.md` §4 step 0. No page. Reaches Physics 1 or the next book: Next life-sciences book (kit). Work: S. Check: `sed -n '490,502p;513,514p' $AP/run.md`. Run: (b) reads the file (a) writes; (d) is "any tool bug".
56. **L3-6.** Does the claim pass run beside the section checkers or after them? Options: A. Beside them, as the recipe says. B. After them, as `life-sciences.md` says. **Fixer recommends:** A; the chapter runs did it, and it reads the module's claims, not the keys. Changes: one sentence in `life-sciences.md`. No page. Reaches Physics 1 or the next book: Next life-sciences book, through `life-sciences.md`. Work: S. Check: `grep -n "after the section checkers" $S/life-sciences.md`. Run: line 1109; `run.md` 298 says otherwise.
57. **M3-D3.** Does the Calculus recipe get a table of its agents, and the re-checker a brief? Options: A. Leave it. B. Both. C. The table only. **Fixer recommends:** B, when the kit is next used; a fresh parent cannot tell who drafts the rulings. Changes: `calculus/run.md`, a new `recheck.md`. No page. The kind of each agent is yours to rule. Reaches Physics 1 or the next book: Next math book (kit). Work: M. Check: `ls $B/calculus/recheck.md`. Run: no such file.

**Finished pages.**

58. **C1b-C3/3.** Does 4.3's added sentence "(Take the 500 miles as three significant figures.)" stay? Options: A. Delete it and its footer clause, if the source does not print it. B. Leave it. **Fixer recommends:** A; no other stem of its kind has one, and the rule says no stem is reworded for it. Changes: 1 stem and 1 footer clause on 1 page. The key stays; the ledger row is carried or solved again. Reaches Physics 1 or the next book: No. Work: S. Check: `grep -c "three significant" sources/openstax/osbooks-chemistry-bundle/modules/m68713/index.cnxml`. Run: 0, so the source does not print it, which the fixer had left unchecked. **Note.** The source does not print the sentence (0 matches in the CNXML).
59. **L1-8.** Twelve Biology pages correct a source answer but lack the visible note or the decisions entry the core rule asks for. Are they brought into line? Options: A. Yes, in one re-review run, and the rule names both. B. The rule names both for new work; the 12 pages stand, recorded in history. C. Leave everything. **Fixer recommends:** A; a learner checking the printed answer is told nothing beside the item. Changes: `life-sciences.md`; A also 12 pages (11 need note and entry; 29.1 only the entry). No key changes. Reaches Physics 1 or the next book: Next life-sciences book, through the bullet. Work: A L; B S. Check: `grep -L "Source note" content/life-health-sciences/biology/{10-*/01,10-*/05,17-*/04}-*.md`. All 12 read by script: 11 have no note; none of the 12 is in the decisions file.

**Where text stands.**

60. **C1b-C3/16.** Do the tables of what the grader says to a typed answer stay in the Chemistry playbook? Options: A. Keep them. B. Move them to a reference file. **Fixer recommends:** A; a test holds each form's table to the grader, and they are read only on demand. Changes: A: nothing. Reaches Physics 1 or the next book: Next book, through `chemistry.md` "Graded items". Work: A none; B M. Check: `grep -c "table is what the grader does" tools/build/documentation.test.mjs`. Run: 11 lines, all eight forms among them.
61. **C2-C4-18.** Does the parent's part leave the consistency reader's brief? Options: A. Move it to `docs/re-review/README.md`. B. Add "A reader stops here." **Fixer recommends:** A; it shows a git command to a reader forbidden git. Changes: `pass-reader.md`, the README. No page. Reaches Physics 1 or the next book: Next book, through the README. Work: S. Check: `grep -n "For the parent\|git archive" $B/chemistry/pass-reader.md`. Run: lines 137 and 140.
62. **C2-C4-24.** Are seven playbook rules repeated in the Chemistry author brief cut to pointers? Options: A. Now. B. When the kit is copied. **Fixer recommends:** B; they agree today and no run is planned. Changes: `author.md`, later. No page. Reaches Physics 1 or the next book: Next book (kit). Work: S. Check: `sed -n 253,266p $B/chemistry/author.md`. Run: three of the seven stand there in full.
63. **C2-C4-22.** Is the claim-pass list of about 45 kinds merged and sorted? Options: A. One rule with a table, the rest sorted by place on the page. B. Leave it. **Fixer recommends:** B; only an unplanned chapter run uses it, and a merge can lose a trap. Changes: B: nothing. Reaches Physics 1 or the next book: Next chemistry-like book. Physics has its own. Work: A M. Check: `grep -n '^## \|^- \*\*' $B/chemistry/claim-pass.md`. Run: one long list from line 103, in order found.
64. **C3-6.** Should the Chemistry recipes say at the top that the book is finished? Options: A. A status paragraph; steps kept; `CLAUDE.md` says the same. B. A, and cut the steps only an unfinished book needs. C. Leave it. **Fixer recommends:** A; a session asked for a Chemistry chapter learns there is none. Changes: Chemistry `run.md`, `kc-run.md`, `CLAUDE.md` (now a table row: see the last section). No page. Reaches Physics 1 or the next book: Next book (kit). M3-D2 asks the same for Calculus. Work: S. Check: `grep -n "author chapter N of Chemistry" CLAUDE.md`. Run: line 20. **Note.** The recommendation holds; its wording must be redone for the table row that `CLAUDE.md` now has.
65. **C3-8.** Is a `kc-run.md` lesson whose heading now says the opposite of the lint replaced? Options: A. Replace it with one true rule; its story goes to history. B. Keep §5 whole as a record. **Fixer recommends:** A; the heading misleads. Changes: Chemistry `kc-run.md`, history. No page. Reaches Physics 1 or the next book: Yes, lightly; Physics parents read §5, though they do not cite this one. Work: S. Check: `sed -n 410,418p $B/chemistry/kc-run.md`. Run: "refuses", then "now passes".
66. **L2-18, L3-18.** When are this book's own facts separated from the life-sciences kit? Options: A. When the next book is pinned. B. Now, as a list at the head of `run.md`. **Fixer recommends:** They differ. L2: the list now, the split later. L3: all later, since only the copier needs it. Changes: `anatomy-physiology/run.md`, about 120 words. No page. Reaches Physics 1 or the next book: Next life-sciences book (kit). Work: S. Check: `grep -n "index − 16\|m46430" $AP/run.md`. Run: this book's facts stand in the steps. **Note.** The two fixers differ. Mine: A, all of it when the next book is pinned.
67. **L2-22.** Are about 17 playbook rules repeated in the A&P briefs cut to pointers? Options: A. When the kit is next used. B. Now. C. Keep them. **Fixer recommends:** A; they agree today, and the same lines change with L2-18. Changes: `author.md`, `checker.md`, later. No page. Reaches Physics 1 or the next book: Next life-sciences book (kit). Work: M, at the next book. Check: `sed -n 183,190p $AP/author.md`. Run: the one-sentence test is told in full, as in `life-sciences.md`.
68. **L3-5.** May three bullets that only count findings leave the KC recipe's §0? Options: A. Move them, and one sentence of the head, to history. B. Leave them. **Fixer recommends:** A; the new first bullet already states the rule. Changes: `anatomy-physiology/kc-run.md`, history. No page. Reaches Physics 1 or the next book: Yes; Physics and Chemistry KC parents read §0. Work: S. Check: `grep -n "earned their wave\|hard yield\|out-yielded the checkers four" $AP/kc-run.md`. Run: lines 78, 102, 145.
69. **L3-10.** Six KC prompt files have Unit 5 typed into them. What is done? Options: A. One README sentence: change it by hand, and start a new book from Chemistry's prompts. B. Add placeholders to all six. C. Leave them. **Fixer recommends:** A; no run is planned, and Chemistry's have the placeholders. Changes: the README. No page. Reaches Physics 1 or the next book: Next life-sciences book (kit). Work: S. Check: `grep -c "Unit 5\|22–26\|22-26" $AP/kc-prompts/*.md`. Run: 1 to 5 in every file.
70. **L3-11 and 12.** Are two clerk files that are one finished run's orders deleted? Options: A. Delete both; keep two sentences in `kc-run.md` §4. B. Keep them, headed "do not run". C. Leave them. **Fixer recommends:** A; an agent given either would write a second erratum 2827. Changes: two files deleted; README, `kc-run.md`, `data/corpus-words.json`. No page. Reaches Physics 1 or the next book: Next life-sciences book (kit). Work: S. Check: `ls $AP/kc-prompts/*clerk.md`. Run: both are there.
71. **L3-15, 16 and 17.** Are the chapter stories in the A&P recipe's §1 and §2 rewritten as rules now? Options: A. At the next life-sciences book, as you decided. B. Now: 3,854 words to about 1,200. C. Now, §1 step 6 only. **Fixer recommends:** A; you decided it, and no document sends a reader there. Changes: A: one warning line. No page. Reaches Physics 1 or the next book: Next life-sciences book (kit). Work: A S; B M. Check: `sed -n 16450,16451p docs/history/chemistry.md`. Run: your decision is item 7.
72. **L3-20, second half.** Does the drafter's raw list move to the folder readers are forbidden? Options: A. Change its path in three files. B. Leave it. **Fixer recommends:** B for now; it waits for the rewrite. Changes: `run.md`, `checker.md`, `run-facts-template.md`. No page. Reaches Physics 1 or the next book: Next life-sciences book (kit). Work: S. Check: `grep -rn "run-facts-B" $AP`. Run: the old path in all three.
73. **M1a-4, M1b-4.** Many Calculus rulings give an item's shape only by citing other rulings. Is the file regrouped, or the shape printed beside each citation? Options: A. Leave it; order by item kind when the next math book starts. B. Print the form beside each citation, in about 26 rulings. C. Regroup now. **Fixer recommends:** A (both files); a second copy can drift, and tools cite the numbers. Changes: A: nothing now. Reaches Physics 1 or the next book: Next math book (`calculus.md`). Work: A none; B M; C L. Check: `grep -c "ruling [0-9]" $S/calculus.md`. Run: 416 lines cite a ruling by number.
74. **M1a-5.** Do the two rules on pages shared by two volumes move to the run recipes? Options: A. Move them; leave one sentence. B. Leave them. **Fixer recommends:** B; a fixer reads this file and must know a derived page is never edited by hand. Changes: B: nothing. Reaches Physics 1 or the next book: Only a book that shares modules. Work: A S. Check: `grep -n "derived too" $S/calculus.md docs/re-review/README.md`. Run: the README states the rule too (line 100), which weakens the reason for B. **Note.** The README states the rule too, which weakens the reason for B.
75. **M1b-3.** Do 168 rulings about one named exercise leave the Calculus playbook? Options: A. Leave them; the next book copies the general rulings only. B. Move them to a history file under their numbers. **Fixer recommends:** A; the one reader left, a page's corrector, needs them. Changes: A: nothing. B: about 4,600 words, 15 or so split tables, the checker's list, the README. Reaches Physics 1 or the next book: Next math book, through its prep. Work: B M. Check: `grep -n "^290\. " $S/calculus.md`. Run: the ruling is one exercise's key, 6.2's 81.
76. **M2b-1.** Do 14 notes on how the answer field and grader are built leave `math.md`? Options: A. Move them to `docs/architecture.md`; one bullet of author orders stays. B. Leave them. **Fixer recommends:** A; only someone changing the code acts on them, and three readers save about 2,000 words. Changes: `math.md`, `architecture.md`. No page. Reaches Physics 1 or the next book: Next math book. Physics: no. Work: M. Check: `grep -n "Leaving a fraction is\|The engine can hang" $S/math.md`. Run: lines 2014 and 2253.
77. **M2b-2.** Do the 3-D figure rules get their own section, and four unrelated subsections leave "Static figures"? Options: A. Both. B. The four headings only. C. Neither. **Fixer recommends:** A; a Physics author with one plane graph is sent to 14,000 words, and A leaves about 7,800. Changes: `math.md`, `calculus.md`, two briefs. No page. The Calculus checker's list must name the new sections. Reaches Physics 1 or the next book: Yes, now: the Physics author and checker are sent to "Static figures". Work: M. Check: `awk 'NR>=662 && NR<1970' $S/math.md | wc -w`. Run: 14,157. **Note.** Item 12 above.
78. **M2b-3.** Do three rules only a re-review can meet move to the re-review brief? Options: A. Move them to `brief-math.md`. B. Leave them. **Fixer recommends:** A; the fixer reads both files, and authors save 147 words. Changes: `math.md`, `brief-math.md`. No page. Reaches Physics 1 or the next book: Next math book. Physics: no. Work: S. Check: `grep -n "deliberate conversions back\|exists only because the grader\|omitted the source's figures" $S/math.md`. Run: lines 2398, 2490, 2520.
79. **M2b-4.** Is the section "Notation the grader cannot take yet" renamed, since half of it is notation the grader takes? Options: A. Rename it. B. Keep the title. **Fixer recommends:** B; its introduction now says so, and five documents cite the title. Changes: B: nothing. Reaches Physics 1 or the next book: Next math book, through `math.md`. Work: A S. Check: `grep -rln "Notation the grader cannot take yet" $B $S docs/re-review`. Run: the five files the fixer names, and `math.md`.
80. **M3-D1.** Do the two run logs leave the Calculus recipes? Options: A. Leave both. B. Move 20 live instructions to their steps and both logs to history. C. Move the instructions only. **Fixer recommends:** B; the logs are 4,301 words, and some figures stand nowhere else. Changes: `run.md`, `kc-run.md`, two KC prompts, `docs/history/math.md`. No page. Reaches Physics 1 or the next book: Next math book (kit). Work: M. Check: `awk 'NR>=434' $B/calculus/run.md | wc -w; awk 'NR>=186' $B/calculus/kc-run.md | wc -w`. Run: 2,583 and 1,718.
81. **M3-D2.** Are the parts only a Calculus volume needs marked, now that the volumes are closed? Options: A. Leave it. B. One status line in four files, and `[Calculus]` before each such part. C. Generalize the parts now. **Fixer recommends:** B; the next book's facts are unknown, so C is guesswork. Changes: four or more kit files. No page. Reaches Physics 1 or the next book: Next math book (kit). Work: S. Check: `grep -c "are finished\|\[Calculus\]" $B/calculus/run.md`. Run: no such line.
82. **M3-D4.** Are the single-chapter stories cut from `run.md` §1 to §5? Options: A. Leave them. B. Move them to history; keep every instruction. **Fixer recommends:** B, together with M3-D1. Changes: `calculus/run.md`, history. No page. Your leave for one chapter to skip the two-wave split goes; the rule stays. Reaches Physics 1 or the next book: Next math book (kit). Work: M, with D1. Check: `grep -n "Don't split" $B/calculus/run.md`. Run: it stands in step 8.
83. **M3-D5.** Does the rule that a 3-D figure takes no caption move from the parent's recipe to the author's brief? Options: A. Leave it. B. Move it. **Fixer recommends:** B; the author writes the figure and is not sent to the recipe. Changes: `run.md`, `author.md`. No page. Reaches Physics 1 or the next book: Next math book (kit). Work: S. Check: `grep -c caption $B/calculus/author.md`. Run: none.

**Settled since by another edit.**

84. **L3-20, first half.** Is a relaunched agent still pointed at the parent's private notes? Options: A. Change the sentence. B. Leave it. **Fixer recommends:** A; Chemistry and Physics parents read it. Changes: nothing more. Reaches Physics 1 or the next book: Yes, through §0, already in force. Work: none. `docs/re-review/README.md` line 125 still points a relaunched agent at PARENT-NOTES.. Check: `sed -n 66,69p $AP/run.md`. Run: as said. Settled: `anatomy-physiology/run.md` lines 66–69 now have the parent copy what the agent needs into its prompt.
85. **M1b-1.** Does a "how to type this" sentence go on every item of a class, or only where the key needs it? Options: A. By class for new work; Chapter 6 stands. B. The same, and sweep Chapter 6 (about 39 hints). C. Leave both rulings. **Fixer recommends:** A; the briefs already ask it, and a sweep re-keys every item touched. Changes: nothing more, except ruling 308's heading, which still says "of chapter 7". Reaches Physics 1 or the next book: Next math book (`calculus.md`). Work: none. Check: `grep -n "A new page carries ruling 308" $S/calculus.md`. Run: found. Settled: `calculus.md` ruling 289 (near line 3555) now says a new page carries 308's pair and Chapter 6 keeps its own. B stays open only if you want the sweep.

### Text moved from the operative documents

<details>
<summary>Every passage, verbatim, by the document it stood in (headings set lower)</summary>

#### K1 — provenance and superseded text cut, verbatim

For `docs/history/authoring-playbook.md`, which already holds the text cut from these two files in December.

##### `AGENTS.md` — the opening, under the title

Status of each book, its pin date, and the pointers to its playbook (findings 3 to 6). The operative facts still stand where the ledger says; kept whole here for the dates and the chapter counts.

````
For content work, follow
`docs/authoring-playbook.md` — the subject-neutral core — plus the subject
playbook under `docs/subjects/` for the book you are authoring; for
knowledge checks, also the subject's edition —
`docs/knowledge-check-playbook-math.md`,
`docs/knowledge-check-playbook-life-sciences.md`, or
`docs/knowledge-check-playbook-chemistry.md`. The five OpenStax math
books — the three algebra books, Precalculus 2e, and Calculus Volume 1 —
are `complete`; also
follow `docs/subjects/math.md` and `docs/source/openstax-source-workflow.md`.
Biology 2e is `complete` (47 chapters, 208 sections); its rules are
`docs/subjects/life-sciences.md` (the shelf's baseline) plus
`docs/subjects/biology.md` (the book's delta), on the same source workflow.
OpenStax Microbiology is `complete` (26 chapters, 127 sections); its rules
are in `docs/subjects/microbiology.md`, which records how it differs from
Biology 2e (unkeyed prose exercises, no per-module glossary, new box and
item types). Anatomy and Physiology 2e is `complete` (28 chapters in
six units, 169 sections); its rules are in
`docs/subjects/anatomy-physiology.md`, which records the scan, its two
book-specific rules (Interactive Link Questions, References), and that its
pin postdates its PDF; a chapter is run from
`docs/briefs/anatomy-physiology/run.md` (the parent's recipe) with the
agent briefs beside it — versioned there, not re-derived per session.
Chemistry 2e is `complete` (21 flat chapters, 114 sections, pinned
November 9, 2026; the first book under `content/physical-sciences/`):
its cover, `content/physical-sciences/chemistry/_index.md`, lists the
chapters under `## Chapters`, and its thirteen appendices are the
library's first
reference pages (`appendices/<letter>-<slug>.md`, generated from the
CNXML's tables and held to them cell by cell); `docs/subjects/chemistry.md`
holds the source, the page skeleton, the exercise rules (only source-keyed
exercises reach the page), the notation, measured-quantity grading
(`\ce{…}` formulas in math, `sig-figs:<n> last-digit:<k>` fill-ins,
`reading:<division>` fill-ins for a value read off a graph, and
one right answer per item: a key that depends on an atomic mass is what
the book's own periodic table, `data/chemistry/elements.json`, gives), typed
formulas, equations, electron configurations, orderings, sets of quantum
numbers, rate laws, mass-action expressions, and cell schematics (`textin` with `answerForm="formula"`, `"equation"`,
`"configuration"`, `"ordering"`, `"quantum-numbers"`, `"rate-law"`, `"mass-action"`, or `"cell"`), hybridization
labels (a plain `textin` keyed `sp³d`) and bond orders (a `fillin` with
`answerForm="decimal-or-fraction"`),
the appendix rules, and
the figure rules, and what the book inherits from the other playbooks is
`docs/subjects/chemistry-inherited.md`; a chapter is run from `docs/briefs/chemistry/run.md` with
the agent briefs beside it, and a Knowledge Check (one per block of
chapters, two to three items per section, its calculation items re-asking
worked examples) from `docs/briefs/chemistry/kc-run.md` under
`docs/knowledge-check-playbook-chemistry.md`. Calculus Volume 1 is
`complete` (six chapters, 45 sections, pinned December 13, 2026, under
`content/math/calculus-volume-1/`, with two Knowledge Checks), and so are
Calculus Volume 2 (seven chapters, 43 sections, pinned December 21, 2026,
under `content/math/calculus-volume-2/`, with two Knowledge Checks; its
first two chapters are derived from Volume 1's last two) and Calculus
Volume 3 (seven chapters, 43 sections, pinned December 22, 2026, under
`content/math/calculus-volume-3/`, with two Knowledge Checks; its first
chapter is derived from Volume 2's last); the three were audited together
and closed on December 23, 2026;
`docs/subjects/calculus.md` holds the volumes' source, how its CNXML maps
to a page, and its rulings on item shapes (limits, infinite limits, sets
that offer non-existence, table and graph readings, continuity classes,
proofs and the $\delta$ a proof chooses, domains and ranges in interval
notation, closed classes, graphs to draw or recognize) on top of
`docs/subjects/math.md`; a chapter is run from `docs/briefs/calculus/run.md`
with the briefs beside it, on `main`, and a Knowledge
Check from `docs/briefs/calculus/kc-run.md`. University Physics Volume 1
is `in-progress` (two units, 17 chapters, 99 sections, pinned December 23,
2026, under `content/physical-sciences/physics-1/`; the site calls the
three volumes Physics 1, 2, and 3); Chapters 1 to 9 (Chapter 2 the pilot's) are
authored, with the Knowledge Checks of the first two blocks (Chapters 1 to 4
and 5 to 8), its seven appendices are reference pages (Appendix C's constants
and Appendix F's periodic table are the site's own, shared with Chemistry
2e), and the Chapter Review page type (`chapter-review.md`, one per
chapter, mapped under `reviews`) is built, and
`docs/subjects/physics.md` records the scan, the decisions (made December
23, 2026), the answer shapes ruled on the grader, the authoring rules the
pilot wrote, and the state of the gates, and what the book takes from
Chemistry is `docs/subjects/physics-inherited.md`; a chapter is run from
`docs/briefs/physics/run.md` with the agent briefs beside it. A Knowledge
Check (one per block of chapters, five in all) is run from
`docs/briefs/physics/kc-run.md` under Chemistry's edition of the check
playbook, as `physics.md`, "Knowledge Checks", amends it. A lint
written for Chemistry is ruled for Physics in
`tools/lint/physics-rulings.mjs` (a test fails when one has no ruling), and
a gate takes a book's paths from `tools/lib/books.mjs`, never from a
literal. 
````

##### `AGENTS.md` — "Commands"

Two closed one-off converters (finding 11); `docs/subjects/math.md` still names both commands.

````
- `npm run figures:numberlines -- [--dry-run] [--gallery out.html] <path>` —
  the number-line converter (the conversion backlog closed October 2026;
  `docs/archive/re-review.md`)
- `npm run figures:convert -- [--dry-run] [--gallery out.html] <path>` —
  the legacy `data-spec` converter (the conversion backlog closed October
  2026; `docs/archive/re-review.md`)
````

##### `AGENTS.md` — "Commands", the `verify:source-coverage` entry

A past count (finding 12).

````
(Chemistry's moved 4,372 → 4,501 with chapter 4)
````

##### `AGENTS.md` — "The answer ledger", "Commands that drive a re-run"

The account of the migration (finding 11); the reason is in the comment on `rekeyLedger`, `tools/lib/ledger.mjs`.

````
- `npm run ledger:rekey` (`node tools/verify/answer-ledger.mjs rekey
  content`) is the one-off migration for a changed identity scheme,
  carrying every verdict forward. It cannot launder a later figure edit:
  the old key no longer exists, so the edit strands the record under its
  new key;
````

##### `AGENTS.md` — "Which model runs which agent", border rule 1

Two past defect counts (finding 23).

````
— a Sonnet checker passed about 80
   defects on Anatomy and Physiology chapters 1–2 that an Opus re-review
   found; about 70 percent of Sonnet "clean" `longdesc` verdicts were wrong.
````

##### `AGENTS.md` — "Which model runs which agent", last paragraph

The test of the table (finding 23).

````
The table was tested on December 21, 2026: Calculus Volume 1, Section 6.9
was authored three times from one commit — by this table, with a Sonnet 5.6
section author, and with an Opus 5.6 parent. The three pages agreed on every
key they share, and no arm wrote a wrong one. At list prices the Sonnet
author made its run about 15 percent cheaper ($14.77 against $17.34) and the
Opus parent none ($18.17); the parent session was about half of each run's
cost. The table stood: one section proves little, and 6.9 has no figure a
model must read, which is where a Sonnet reader failed before. A test that
could move the Author row is a figure-heavy section.
````

##### `docs/authoring-playbook.md` — "Scope"

The list of playbooks, now in `CLAUDE.md` (finding 5), with who wrote which rules.

````
subject has its own playbook under `docs/subjects/`:
[`math.md`](subjects/math.md) for the OpenStax math books — with
[`calculus.md`](subjects/calculus.md), the book file for the Calculus
volumes, on top of it — and
[`life-sciences.md`](subjects/life-sciences.md) for the
life-health-sciences shelf, under which each book has a short delta file —
[`biology.md`](subjects/biology.md),
[`microbiology.md`](subjects/microbiology.md), and
[`anatomy-physiology.md`](subjects/anatomy-physiology.md) — recording its
source, its CNXML-to-page mappings, and where it differs from the baseline.
[`chemistry.md`](subjects/chemistry.md) is the file for Chemistry 2e, the
first physical-sciences book: its notation, measured-quantity grading, and
figure rules are decided there, and its page-level rules are written by its
pilot.
[`physics.md`](subjects/physics.md) is the file for University Physics
Volume 1 (Physics 1 on the site): the decisions, the answer shapes, and the
gate rulings are there, and its authoring rules were written by its pilot
(Sections 2.1 and 2.2).
````

##### `docs/authoring-playbook.md` — §0, rule 4, "Neither the note nor the footer prints a key of the page"

Two sweeps (finding 23).

````
(December 20, 2026: 59 such clauses
       in six finished books were reworded)

; December 24, 2026, when the three
       life-sciences books, which had listed their added items by answer,
       were reworded and the lint's owed list emptied
````

##### `docs/authoring-playbook.md` — §0, rule 4, "A note on its own line is written"

A date and a sweep (finding 23).

````
, December 23, 2026

: the math shelf and the three life-sciences books
       (587 notes) were swept that day
````

##### `docs/authoring-playbook.md` — §3, "Text recall"

How the footer rule arose (finding 23).

````
— a `FOOTER` placeholder once passed `verify-section`
````

##### `docs/authoring-playbook.md` — §3, "Self-check"

A date (finding 23).

````
, December 27, 2026
````

#### K2 — provenance and superseded text cut, verbatim

##### `docs/source/openstax-source-workflow.md`, "University Physics Volume 1 (Physics 1)"

> its cover, `content/physical-sciences/physics-1/_index.md`, lists the four
> finished chapters, twenty-two sections, under Chapters (Chapter 2 was the first
> finished, its Sections 2.1 and 2.2 authored by the pilot on December 23, 2026;
> Chapter 1 followed, then Chapters 3 and 4) and the other 13 under Planned contents, and

##### `docs/re-review/brief-life-sciences.md`, opening

> The full-scope fixer brief of the September 22, 2026 sweep, which set the
> standard of Anatomy and Physiology chapters 1–2; updated for later rules.
> It ran every Biology 2e and Microbiology row (complete September 24,
> 2026) and is the shape `brief-math.md` copies.

##### `docs/re-review/brief-life-sciences.md`, "Per page", nearby leaks

> (September 23, 2026)

##### `docs/re-review/brief-figure-check-math.md`, opening

> Written from the
> Precalculus chapters 11–12 run (October 12, 2026), where five checkers over
> eleven pages made 48 fixes the fixers had not: three geometry refits (a
> Practice cubic peaking past its open circle, an asymptote branch that did
> not start where the source's does, a parking-garage step graph copied from
> a source figure that contradicts its own text), nine mis-set panel labels,
> and the rest legibility (digits under curves, arrowheads on axis arrows,
> labels on ink, under-sampled oscillations).

##### `docs/re-review/brief-figure-check-math.md`, "Parent duties"

> Chapters 11–12 cost about 110–230k Opus tokens a checker.

##### `docs/re-review/brief-knowledge-check-math.md`, opening

> First used on the Prealgebra 2e checks
> `knowledge-check-01-06` and `knowledge-check-07-11` (September 27, 2026).

##### `docs/re-review/brief-knowledge-check-math.md`, "Scope"

> and three of the eight fixers
> on the Intermediate Algebra checks (October 4, 2026) used one for MC
> option specs while five others were editing — nothing was lost, by luck.

##### `docs/re-review/brief-knowledge-check.md`, opening

> First used on Biology KC 1–3, 4–10, and
> 11–17 (September 24, 2026).

##### `docs/re-review/brief-knowledge-check.md`, "Parent duties on a knowledge-check row"

> On
> September 24 it found two accept gaps and one stem, above an MC keyed
> "antiporter", that listed "uniporters, symporters, and antiporters".

##### `docs/re-review/brief-footer-keys.md`, "How to reword"

> (Microbiology's readers, December 24, 2026)

</details>

## The corpus review: the decisions applied (December 29, 2026)

Derek's answer to the 85 questions of the entry above was one instruction:
"Continue, and apply your reccomendations for the decisions for me". Every
question was decided as recommended. Where the recommendation asked for a
change now, the change is on the branch `corpus-review`; where it said to
leave a thing, or to do it at the next book, the decision is recorded in the
table below and the work waits. `main` was not touched, and nothing was
pushed.

### How it was done

- **Six fixers** (Author-kind), one per cluster of documents, each with its
  decisions written out as a task, a ledger of what it changed and the check
  it ran, a file of the text it cut, and a file of requests for documents
  outside its cluster, which the parent applied by exact-once scripts: AP
  (Physics), AC (Chemistry), AL (life sciences), AM1 (`math.md`,
  `calculus.md`, `docs/architecture.md`), AM2 (the Calculus kit), AK
  (`AGENTS.md` and the re-review kit). Each ledger stands, verbatim, in its
  subject's history file under this date.
- **Eight second readers** (Author-kind), each given a cluster's diff and
  the old text and not the fixer's reasoning; the Physics and the Calculus
  clusters had two each. 18 findings: 2 lost, 4 changed, 4 weakened, 5
  contradiction, 3 broken. All 18 are applied. Every moved passage was found
  word for word, and every cut passage in a history file or still live.
- **Three page fixers** (Author-kind) for the decisions that reach finished
  pages, then **a second checker** of the three changed items, **an
  independent reader** of every changed Source note and footer, and **two
  fresh blind solvers** (Fable) for the three items the ledger put on the
  resolve list.
- **The gate agent** (Author-kind), rounds 3 and 4: each correction of a
  class became a check, and each check was seen to fail once in a scratch
  copy of `tools/`. The parent made rounds 5 and 6 the same way.

The words of `AGENTS.md`, `CLAUDE.md`, the core playbook, and the re-review
kit, before and after this phase: `AGENTS.md` 5,390 to 5,412; `CLAUDE.md` 610 to 636; `authoring-playbook.md` 8,642 to 8,730; `re-review/README.md` 2,278 to 2,951; `re-review/brief-figure-check-math.md` 853 to 754; `re-review/brief-footer-keys-reader.md` 628 to 769; `re-review/brief-footer-keys.md` 1,904 to 1,675; `re-review/brief-knowledge-check-math.md` 853 to 729; `re-review/brief-knowledge-check.md` 583 to 477; `re-review/brief-math.md` 2,814 to 2,807. Together 24,555 to 24,940 words. The other clusters' counts are
in their subjects' files.

### The core's cluster

The fixer AK took the decisions on `AGENTS.md` and the re-review kit; its
ledger is at the end of this entry. What changed: a parent session that is
not on Fable goes on and launches every subagent by the table, the solver
on Fable included (K1-16); `docs/re-review/README.md` opens with "One page
or one defect" (K2-1), lost its budget table to the archive (K2-3), and
took the extraction text, the figure duties, and one statement of the
Knowledge Check duties from three briefs (K2-7); `brief-footer-keys.md` is
rules only (K2-4); `brief-math.md` says which new forms it means (K2-5); and
the missing-footer procedure left `brief-knowledge-check-math.md` (K2-6).

The second reader's five findings, as applied:

1. The footer reader of a Physics page was sent to the life-sciences rule
   on the footer alone. It is sent to its own book's (`physics.md`, "The
   footer", with what that names in `physics-inherited.md`).
2. Step 3 of `README.md` had the parent open every figure change and, three
   sentences on, spot-check a figure checker's geometry changes. The two are
   scoped apart, with neither bar moved: every change a fixer reports; some
   of a figure checker's geometry changes. Whether "some" should be "every"
   is on the list for Derek.
3. The errata compiler-verifier had been given the parent's notes. "No
   agent opens `$SP/parent-only/`."
4. The table's row for the footer reader named an agent no kit has. It
   names the reader of a block's footers before its Knowledge Check
   (`docs/briefs/physics/run.md` §5, step 11) and of footers another agent
   has reworded.
5. Nobody was told to run the footer report a second time.
   `brief-footer-keys.md` says to run it again after a rewording, until it
   lists nothing for the page.

### The decisions that are recorded and wait

Numbers are those of the list above.

| | Question | Decided | Done when |
|---|---|---|---|
| 7 | Rules on `physics-inherited.md` that no Physics 1 page can meet (P2-1) | left | Physics 2 is pinned |
| 8 | One list of the Chemistry shape rows Physics uses (P2-2) | owed; the row is written in `physics.md`, "Owed, and when" | the book's end |
| 10 | Section 1.3's speed of light under `sig-figs:1`, and 1.2's 8 exagrams (P1a-5) | both stand as exceptions on their pages | — |
| 14, 48 | A standing fixer brief for Chemistry and Physics (K2-2, C2-C4-31) | written with the next pass over several of their pages | that pass |
| 15 | The core playbook's §5 moves to `AGENTS.md` (K1-18) | with the next kit that sends its author to §5 | that kit's use |
| 17 | One table for the pinned books (K2-8) | made then | the next book's pinning |
| 20 | Two Calculus items that ask for a smallest whole number declare `decimal` | left | — |
| 21 | A multiple-choice option wider than a phone's window | ruled when a page next meets it | — |
| 26 | The check that recomputes printed arithmetic, for Chemistry (C1b-C3/7) | off | the next physical-sciences book |
| 34 | The watch on the `\dfrac` ban (C2-C4-33) | kept | Physics is finished |
| 41, 66, 67 | The Anatomy and Physiology playbook's shelf rules, the book's own facts, and the rules its briefs repeat (L2-19, L2-18, L3-18, L2-22) | one pass | the next life-sciences book is pinned |
| 57 | A table of the Calculus recipe's agents, and a brief for its re-checker (M3-D3) | written then | the kit is next used |
| 60 | The tables of grader verdicts stay in `chemistry.md` (C1b-C3/16) | stay | — |
| 62, 63 | Seven rules the Chemistry author brief repeats; the claim-pass list (C2-C4-24, C2-C4-22) | left | the kit is copied |
| 71, 72 | The chapter stories of the Anatomy and Physiology recipe, and the drafter's raw list (L3-15 to 17, L3-20) | one warning line now | the rewrite at the next life-sciences book |
| 73, 75 | The order of the Calculus rulings, and its 168 one-exercise rulings (M1a-4, M1b-4, M1b-3) | stay | the next mathematics book |
| 74, 79 | The two derived-page rules stay in `calculus.md`; "Notation the grader cannot take yet" keeps its title (M1a-5, M2b-4) | stay | — |

Every other question changed a document, a tool, or a page: the ledgers say
where.

### Pages of finished books

No page changed but for a decision, a tightened check, or a defect found on
the way while applying one. 48 pages changed. Eleven items changed:
eight took a form or a tolerance, two Knowledge Check items were replaced,
and Chemistry 4.3's stem lost a sentence. No key of an item that stayed was
changed.

- **Physics 1, six vector fill-ins** take `answerForm="decimal"` (M2a-1):
  Section 2.3 (three), Section 2.4, Section 6.1, and the Chapter 9 Review.
  With no form, a sum left undone was graded correct.
- **Chemistry 4.5 and 21.2**: `last-digit:1` is `last-digit:0` on the two
  items that used the widened allowance (C1a-C1/2). **This reverses the
  ruling of December 27, 2026, which left both.** Under `last-digit:0`, 35.0
  and 148.4 are correct, 34.9 and 148.3 are incorrect, and 34.99 is `form`.
- **Chemistry 4.3**: the stem loses "(Take the 500 miles as three
  significant figures.)", which the source does not print, and the footer
  its clause (C1b-C3/3). Second-checked, and blind-solved again: 1.28 × 10⁵.
- **Microbiology 21.3 and 22.3**: each footer now says which cells of the
  Disease Profile table are printed as the image has them where the source's
  alt attribute differs (question 19). The independent reader found two more
  such cells on 22.3, and the clause names them.
- **Two Knowledge Check items replaced** (L2-6): Biology's check on Chapters
  11 to 17, Section 17.2, asked for `genetic marker`, and Microbiology's
  check on Chapters 7 to 12, Section 8.3, for `redox potential`; each term
  is keyed by a `textin` of its own section page. They now ask for
  `fingerprint` and `denitrifiers`. Second-checked and blind-solved; both
  agree.
- **Every corrected key of the life-sciences shelf has a Source note under
  its item and a decisions entry** (L1-8). The question counted 12 Biology
  pages. The list of `kind: 'key'` deviations has 41 entries on 39 section
  pages, and reading all 41 against the raw CNXML found 36 corrections and 5
  one-word misspellings, which the core exempts. 23 notes were written (11
  by the first fixer, 12 by the second), and 25 entries were added to
  `data/openstax/reconciliation-decisions.json` (2,458 to 2,483), each
  checked by script against the page, the CNXML's element id, the erratum,
  and every quotation.
- **Footers that stated what a corrected item is keyed to** were reworded on
  15 pages: the note under the item now sends the learner to the footer for
  the reasoning, and the footer said "is re-keyed … to "osteogenic cells""
  or "is keyed **B**".
- **The independent reader's 18 findings on 13 of those pages** (9 notes or
  clauses that still told the key, 4 that told a neighbouring item's key, 4
  untrue, 1 incomplete): 17 applied as written and one more strictly
  (22.4's note no longer says that the replaced option was the source's
  key); on Biology 27.1 one more clause was reworded, which described the
  source's option by what a text item of the page asks. Two of the 18 were
  in text older than this run, and two were old footer clauses that the new
  notes turned into tells.
- **Three source misspellings corrected** on Microbiology 8.2 (the
  glossary's doubled letter in the glycolysis pathway's name, and a hyphen a
  caption drops) and 8.4 (a species name), each with a footer clause and an
  erratum: the blind solver noted them on the pages beside its item.
- **Anatomy and Physiology 25.5**, a true-or-false item: the note said that
  the source keys the second option, which gives the page's key. It names
  neither option now. The page fixer and the independent reader had both
  called this unavoidable under two options; it is not, and the rule and a
  lint now say so.
- **Three footers of finished books that gave an answer**, found when the
  new footer check was run over every multiple choice of every book
  (6,211): Anatomy and Physiology 1.7 (a self-check's key, which is also a
  choice's), Calculus Volume 1, Section 4.5 ("keyed “False,”" of an item the
  page asks yes or no), and, by the gate agent's hand, Precalculus 7.2
  (both keys in a parenthesis). Each lost the words that told.

### What the page work taught, and where it went

- **The note and the footer are read as one text.** A note that names the
  source's option by position made two old footer clauses print a text
  item's key ("the stage the fourth item under the second heading asks
  for"). A reason that names a topic struck a second option, or answered the
  item above. A source key that is incomplete, not wrong, was said to be
  "not supported". A replaced key was named by its position. Each is now a
  rule of `docs/subjects/life-sciences.md`, "Exercises", "Multiple choice.",
  with a sentence in `docs/re-review/brief-footer-keys.md` and in the
  reader's brief, and with a fifth for an item of two options (25.5);
  three checks hold what a tool can read of it ("The gates", below).
- **The grader under `decimal`**: a decimal number in front of a whole vector
  is `correct` (`0.5(-14i+4j)` for ⟨−7, 2⟩), a whole number in front is
  `form`, and a negated bracket, `-(7i-2j)`, is `form`, though it is
  `correct` under `sig-figs` and with no form. `physics.md` states all three
  as they are.
- **A re-wrapped paragraph can break a command**: a `grep` whose quoted
  argument was split across two lines counts wrong without an error. A
  documentation test now refuses a command in a code span that breaks its
  line inside a quoted argument; it was red on one live command of the
  Chemistry recipe before that was mended.

### The gates

Round 3 (five items), round 4 (five items and one measurement), both by the
gate agent; a fifth round of two changes by the parent; and a sixth, one
change to the replay gate, at the close-out. Each check has a test, and each
was seen to fail in a scratch copy of `tools/`, never in the tree: 16
sabotages in round 3, 25 in round 4, 5 in round 5, 4 in round 6.

| What is held | Where | On for | On the tree |
|---|---|---|---|
| A vector of plain numbers carries a form (`vectorFormHits`) | `tools/lint/physics-forms.mjs` | Physics | 6 hits on `main`, 0 on the branch |
| The example pair of a charge closing is "1+ or 1−" unless the page keys 1 or −1 (`chargeClosing`) | `tools/lint/lints-leaks.mjs` | an item that declares `charge` | 3 items, 0 hits |
| `stem-prints-sibling-key`, an option read as a whole chemical token | `tools/lint/chemistry-ch20.mjs` | Chemistry, Physics | 15.1's parts (b) and (e), both ruled; 0 hits |
| An ion's electron count printed after its name is read | `tools/verify/verify-source-keys.mjs` | the Knowledge Check source gate and the section pages' key gate | 110 worked-example items confirmed, as before |
| The infinity legend stands only where a key is infinite | `tools/lint/lints.mjs` | mathematics | 12 sets, 0 hits |
| A corrected key has its Source note and its decisions entry; a one-word typo is flagged and proved | `tools/verify/corrected-key-notes.mjs`, in `verify:source-keys` | life sciences | 41 = 36 + 5; before, 23 with no note and 25 with no entry |
| A note under a multiple choice does not name the place of the item's own key | `tools/lint/choice-note.mjs` | every book | 109 notes, 47 name a place, 0 hits; 1 before (9.1) |
| Under an item of two options, a note that speaks of a key names no place | `tools/lint/choice-note.mjs` | every book | 21 notes under such items, 0 hits; 1 before (25.5) |
| A footer clause does not state a multiple choice's key as its key | `tools/lint/footer-choice-key.mjs` | every book | 6,211 items, 0 hits; before, 15 clauses under corrected items and 2 elsewhere |
| A command in a code span does not break its line inside a quoted argument | `tools/build/documentation.test.mjs` | every operative document | 0; 1 before (Chemistry's recipe) |
| A number a stem prints with thousands separators is replayed whole (`GROUPED_NUMBER`) | `tools/verify/verify-replay.mjs` | every book | 360 more spans read, none accepted |

**The footer check is on for every book, which is wider than the gate agent
advised.** It was written for the corrected items of the life-sciences
books, where the fifteen clauses were. Run over every multiple choice of
every book it found two more footers that gave an answer and nothing else,
and the agent found a third by hand; its advice was to reword the three and
leave the lint narrow ("2 hits in 6,211 items do not call for a wider
rule"). The rule is the core's for every book, the reading costs nothing at
no hits, and it found what three readers of those pages had not, so the
three footers were reworded and the lint was turned on for every book. To
narrow it again, `footerChoiceKey` reads `{ noted: false }`: without that
argument it reads only the items with a Source note under them.

What no check reads, as measured: a key given in other words (three of the
18 reworded clauses; the Precalculus parenthesis); which of two items a bare
letter in a footer belongs to; a misspelling that is itself another term,
under `typo: true` ("ileum" for "ilium"); and a Solution that prints two
counts of one particle before one name, a wording no module of Chemistry 2e
(149 modules, 2,037 examples and exercises) or University Physics Volume 1
(124 modules, 2,218) has.

### The replay floor, found at the close-out

`npm run ci` was run at this close-out, and `verify:replay` stopped: 18,569
spans replayed against a floor of 18,595. The first night's commit
(`52965004`) changed five pages and ran `npm test`, which does not replay;
`AGENTS.md`, "Commits", asks for `npm run ci` where a change reaches the
build, and a page does. That was the parent's miss, and it is closed here.
Traced as `docs/re-review/README.md`, step 6, prescribes (each changed page
replayed on `main`'s tree and on the branch's), the 26 spans are on seven
pages, and `main` stands exactly on its floor:

- **8 on Precalculus 4.1 (5), 4.6 (1) and 11.4 (2)**, from the first night.
  A dollar amount in a stem's prose was written `\$100{,}000`, where the
  braces print, and the replay read it as two numbers, 100 and 000. Written
  `\$100,000` it is read as one.
- **18 on Physics 1's Section 2.3 (9), 2.4 (2), 6.1 (2) and the Chapter 9
  Review (5)**: the six vector fill-ins that took `answerForm="decimal"`. A
  printed span the form refuses is counted as refused by a form, not as
  replayed, which is what the form is for.

No item became passable by retyping. But the trace showed what the gate had
been reading: of `\$100,000` only the leading group, 100, so an item keyed
100000 whose stem printed the number would have passed. Measured in a
scratch copy of `tools/` over every page, 360 more spans are read when such
a number is taken whole: 281 are replayed, 79 are refused by a form, and
none is accepted as its own item's answer. The gate now reads a number with
thousands separators whole and without its commas, besides what it read
before, so nothing it read is lost. `npm run baseline:update` moved
`--min-replayed` from 18,595 to 18,850; no decrease had to be allowed.

### The errata log, which Git does not carry

`docs/openstax-errata.md` is ignored by Git, so the branch cannot carry a
change to it. The copy in the branch's worktree
(`/Users/derek/athenaeum-corpus-review/docs/openstax-errata.md`) differs
from the copy in the main tree in two things, and **the main tree's copy
takes both at the merge**. Copy the file across if the main tree's copy has
not changed since (7,395,567 bytes, last written December 29, 2026, 00:12);
otherwise make the two edits by hand.

1. The opening sentence (question 18 of the entry above) ends: "…block per
   authoring pass, the newest directly above the plain `## Confirmed`; the
   dismissed suspicions sit in the `## Reviewed and *not* errata` sections."
2. Directly above the plain `## Confirmed`, the block below: four errata
   (6904 to 6907) and one section of reviewed suspicions.

````markdown
## Confirmed — Microbiology, Chapter 8, and Biology 2e, Section 17.3 (December 29, 2026)

Found by the blind solver of the December 29, 2026 review of the documents, in its notes on the pages beside its own two Knowledge Check items. The pinned CNXML is `openstax/osbooks-microbiology` at `63385025` and `openstax/osbooks-biology-bundle` at `63f8b6f8`; “Current text” below is quoted from it, and each was read in the raw CNXML.

### 6904. m58950 (Microbiology, Glossary) — glycolysis: “the Embden-Meyerhoff-Parnas pathway”

- **Current text.** “glycolysis first step in the breakdown of glucose, the most common example of which is the Embden-Meyerhoff-Parnas pathway, producing two pyruvates, two NADH molecules, and two (net yield) ATP per starting glucose molecule”.
- **Why it is wrong.** The second name is Meyerhof, with one f, as Section 8.2 (m58820) prints it throughout its text (“Embden-Meyerhof-Parnas (EMP) pathway”).
- **Suggested correction.** “the Embden-Meyerhof-Parnas pathway”.
- **Local handling.** Section 8.2’s Key terms entry prints the name as the module’s text spells it; a footer clause. No inline note and no decisions entry (a one-word typo). Found by the blind solver of the December 29, 2026 review of the documents, in its notes on the pages beside its own items; confirmed against the raw CNXML.
- **OpenStax check.** Not yet checked against the live edition or the public errata list.

### 6905. m58820 (§8.2 Catabolism of Carbohydrates) — a figure’s caption: “Embden Meyerhof-Parnas glycolysis” (figure `OSC_Microbio_08_02_SubPhos`)

- **Current text.** “One of the two enzymatic reactions in the energy payoff phase of Embden Meyerhof-Parnas glycolysis that produce ATP in this way is shown here.”
- **Why it is wrong.** The hyphen after “Embden” is missing; the module prints it the five other times it names the pathway (“Embden-Meyerhof-Parnas” twice, “Embden-Meyerhof” three times).
- **Suggested correction.** “Embden-Meyerhof-Parnas glycolysis”.
- **Local handling.** The caption prints the hyphen; a footer clause. No inline note and no decisions entry (a one-word typo). Found by the blind solver of the December 29, 2026 review of the documents, in its notes on the pages beside its own items; confirmed against the raw CNXML.
- **OpenStax check.** Not yet checked against the live edition or the public errata list.

### 6906. m58822 (§8.4 Fermentation) — “*S. thermophiles*” for a yogurt bacterium (paragraph `fs-id1167657963130`)

- **Current text.** “such is the case for *Lactobacillus delbrueckii* and *S. thermophiles* used in yogurt production.”
- **Why it is wrong.** The species is *Streptococcus thermophilus*; “thermophiles” is the common noun for heat-loving organisms, set here in italics as a species name.
- **Suggested correction.** “*S. thermophilus*”.
- **Local handling.** The page prints “*S. thermophilus*”; a footer clause. No inline note and no decisions entry (a one-word typo). Found by the blind solver of the December 29, 2026 review of the documents, in its notes on the pages beside its own items; confirmed against the raw CNXML.
- **OpenStax check.** Not yet checked against the live edition or the public errata list.

### 6907. m66513 (Biology 2e §17.3 Whole-Genome Sequencing) — “Under Web Blast,” click”: a closing quotation mark with no opening one (paragraph `fs-id2473912`)

- **Current text.** “Under Web Blast,” click “Nucleotide Blast.””
- **Why it is wrong.** The first quotation closes without having opened.
- **Suggested correction.** “Under “Web Blast,” click “Nucleotide Blast.””
- **Local handling.** Kept as printed; nothing shown. Found by the blind solver of the December 29, 2026 review of the documents, in its notes on the pages beside its own items; confirmed against the raw CNXML.
- **OpenStax check.** Not yet checked against the live edition or the public errata list.

## Reviewed and *not* errata (Microbiology chapter 8 and Biology 2e Section 17.3, December 29, 2026)

- **m66513 (Biology 2e §17.3), “In pairwise-end sequencing, scientists analyze each fragment’s end for overlap.”** The blind solver asked whether the sentence had lost “both ends”. The page prints the source’s sentence word for word; it is loose (the method reads both ends of each fragment) but not false. Transcribed as printed (December 29, 2026).

- **m58822 (§8.4), the Common Fermentation Pathways table, the propionic acid row: “*Cutibacterium, Bifidobacterium*” beside “Swiss cheese”.** The blind solver asked whether the organism belongs beside the cheese. It does not make it: the organism of Swiss-type cheese is *Propionibacterium freudenreichii*, which LPSN lists under that name as the correct one, and *Cutibacterium* (Scholz and Kilian, *Int. J. Syst. Evol. Microbiol.* 66, 4422 [2016]) holds the cutaneous species taken out of *Propionibacterium*; no module of the book prints “Propionibacterium”. But the table does not pair its two columns: its mixed acid row sets “*Escherichia, Shigella*” beside “Vinegar, cosmetics, pharmaceuticals”. The row says of *Cutibacterium* only that it carries out the pathway, and of Swiss cheese only that it is a product of the pathway, so it is loose but defensible on the module's own terms. Transcribed as printed (December 29, 2026).
````

The two errata of the first night (6902 and 6903, Precalculus 4.6) are in
both copies.

### `CLAUDE.md`

Three rows of `CLAUDE.md`'s table and two of its sentences changed on the
branch, each because a decision names the edit: the two Chemistry rows now
say that the book is finished,
that an edit follows `docs/re-review/README.md`, and that the kit is the
model for the next physical-sciences book (C3-6); the Physics Knowledge
Check row and the sentence on cumulative assessments send a Physics run to
`physics.md`, "Knowledge Checks" (P4-7); and the sentence on which chapter
closes a block names Physics 1 and Calculus apart. The Calculus and Anatomy
and Physiology rows still read as open work: see "For Derek".

### Measures

- **Agents**: six fixers, eight second readers, three page fixers, one
  second checker, one independent reader, two blind solvers, and the gate
  agent twice; all Author-kind on Opus but the two solvers, on Fable.
- **Documents**: the 56 operative documents this phase changed came to 310,190 words before it and 308,170 after (−0.7%), two deleted prompts included; 20 are shorter and 35 longer.
- **Pages**: 48 pages changed (Anatomy and Physiology 10, Biology 24,
  Microbiology 5, Calculus Volume 1 one, Precalculus one, Chemistry 3,
  Physics 1 four). Eleven items changed: eight in their form or tolerance
  only, two replaced, and one in its stem; no key of an item that stayed was
  changed. `verify-section` passes on all 48.
- **The answer ledger**: 8 records carried as form changes, 3 items on the
  resolve list, all 3 blind-solved and agreeing; 11 stranded records
  pruned; "26693 unique exercises, every one carries a verification record
  (26693 independently re-derived, 0 unverifiable from the exercise text
  alone)".
- **Decisions entries**: 2,458 to 2,483.
- **Baselines**: `--min-replayed` 18,595 to 18,850 (26 spans fewer on seven
  pages, 281 more from the reading of grouped numbers); no other baseline
  moved.
- **Errata**: 6904 to 6907, in the worktree's copy of the log.
- **Tests**: every stage of `npm run ci`, on the system's Chrome. `npm test`:
  17,797 unit tests (17,795 pass, 0 fail, 2 todo; 17,773 at the first
  night's commit) and every gate after them green, among them 10,740 keyed
  answers confirmed against the pinned CNXML, 7,160 of 7,160 source
  exercises rendered, 110 worked-example items confirmed on 9 checks,
  26,693 exercises in the ledger with none unverifiable, and the content
  lint at 1,361 files with 0 errors. `verify:replay`: 18,850 spans replayed,
  none accepted. `npm run build`: 1,364 pages. `npm run check:build`: 213 of
  213 legacy routes, the internal links of 1,366 HTML files, Pagefind's
  1,362 pages, 1,365 pages of SEO, and the build audit at 9,517 of 20,000
  files and 905.1 MiB. The browser suites: 381 passed and 2 skipped (the
  legacy-figure test, once in each colour scheme), in 26.1 minutes. The
  build, its checks, and the browser suites ran before this entry was
  appended, and nothing they read changed after; `npm test` was run again
  on the tree with this entry in it.

### For Derek

Each item is new since the list above and carries its recommendation. None
blocks Chapter 10.

1. **`CLAUDE.md` was edited on the branch**, and it is Derek's file: three
   rows of its table and two sentences, each because a decision names the
   edit (C3-6, P4-7). The rows for Calculus and for Anatomy and Physiology
   still send "author chapter N of …" to the book's recipe, though both
   books are finished.
   **Recommended:** give those two rows the Chemistry wording in the same
   merge (the book is finished, an edit follows `docs/re-review/README.md`,
   the kit is the model for the next book of its shelf). Not applied: no
   decision named them.
2. **The footer check is on for every book**, wider than the gate agent
   advised ("The gates", above), and three footers of finished books were
   reworded for it (Anatomy and Physiology 1.7, Calculus Volume 1, 4.5,
   Precalculus 7.2). **Recommended:** keep it; to narrow it, one argument.
3. **A figure checker's geometry changes in a re-review: every one, or a
   sample?** `docs/re-review/README.md`, step 3, has the parent open "every
   key, claim, and figure change a fixer reports" and "spot-check some" of a
   figure checker's geometry changes. Both rules are old and stood in two
   files until this review set them side by side; the second reader called
   them a contradiction, and they are now scoped apart with neither bar
   moved. **Recommended:** every one, as for a fixer's key change. Not
   applied: it raises a bar no decision named.
4. **The grader under `decimal`** answers `form` to a negated bracket,
   `-(7i-2j)`, which is `correct` with no form and under `sig-figs`; and
   `correct` to a decimal number times the whole vector, `0.5(-14i+4j)`,
   though `2(-3.5i+1j)` is `form`. `physics.md` states both.
   **Recommended:** leave the grader.
5. **Chemistry 15.1's part (e) is ruled as part (b) was** (the ion is given
   as one of two to be separated, the source's datum), once the lint was
   mended and fired on it. Part (f) prints part (d)'s key, OH⁻, in the same
   way, and the lint does not read a key under four characters, as
   `chemistry.md` says. The ions are the source's data, so no part can be
   restated without them; the other way is to ask the six parts in another
   order, or to drop one. **Recommended:** leave all six as the source has
   them.
6. **The errata log** is ignored by Git. The worktree's copy holds this
   phase's changes ("The errata log, which Git does not carry", above); the
   main tree's copy takes them at the merge. The "Local handling" lines of
   the 23 errata whose keys got a note and an entry today still name only
   the footer and the deviations list. **Recommended:** leave them: they are
   true, and the decisions file is the record.
7. **Microbiology 8.4's table sets "*Cutibacterium*" beside "Swiss cheese"**,
   and the cheese's organism is *Propionibacterium freudenreichii* (LPSN).
   By the claim rule the row is loose and defensible on the module's own
   terms, since the table does not pair those two columns, so the page is as
   printed and the suspicion is listed as reviewed with its evidence.
   **Recommended:** leave the page; send it to OpenStax with the next batch
   if you want it looked at.
8. **`data/corpus-words.json` is recorded for every document**, the Calculus
   reader's load with it (question 22): this review read every operative
   document whole, so the next reading for drift at a block's end starts
   from this commit.
9. **The first night's commit left `verify:replay` 8 spans under its
   floor**, because it changed five pages and was closed with `npm test`
   and not `npm run ci` ("The replay floor, found at the close-out", above).
   This commit is closed with every stage of `npm run ci`, and the floor is
   exact again. **Recommended:** nothing more; the rule is in `AGENTS.md`
   and was not followed.

### What each decision changed: the fixer's ledger

#### AK — ledger

`RR` = `docs/re-review/README.md`.

| decision | where (file:line after the edit) | what changed, in 25 words | the check you ran, and what it printed |
|---|---|---|---|
| K1-16, A | `AGENTS.md:449` | The "runs on Fable" sentence replaced by A's two sentences; the paragraph's next lines refilled, no other word changed. | `grep` found the sentence once; the documentation tests pass, 68 of 68 |
| K1-18 | none | Recorded only: core §5 moves to `AGENTS.md` when a kit that sends its author to §5 is next used. | `grep '§5'`: `docs/briefs/anatomy-physiology/author.md:59` still sends its author there |
| K2-1, A | `RR:84` | Section "One page or one defect" inserted before the loop, as written; the loop it cites is named by its new heading (K2-3). | Steps 0 to 7 it cites each hold what it says |
| K2-2 | none | Recorded only: `brief-physical-sciences.md` is written when the next pass over several Chemistry or Physics pages is asked for. | `ls docs/re-review`: no such file; both fixer rows still name a task brief |
| K2-3, A | `RR:10`, `RR:105`; `docs/archive/re-review.md:462` | Budget table moved to the archive; loop heading reworded; "too big for the budget" is "too big for one session". | Script: the archive opens with its old text and holds the table word for word |
| K2-4, A | `docs/re-review/brief-footer-keys.md:3`; `brief-footer-keys-reader.md:12`; `RR:72`; archive `:475` | New opening; item 1 and the closing paragraph moved under "How to reword"; the rest archived; the reader's three rules written out. | `footer-text-key-report.mjs content`: "0 place(s) on 0 page(s)". Script: moved, kept, and archived text match the original; only item 1's "1." and indent went |
| K2-5, A | `docs/re-review/brief-math.md:233` | "new forms" is now "a figure-spec feature added to the engine during the run"; the re-read clause added. | `grep`: the old clause stood once |
| K2-6, A | `docs/re-review/brief-knowledge-check-math.md:69` | The missing-footer procedure cut; the first sentence of the bullet stays. | The question's `find … grep -L '<small>'` printed nothing; the lint message is at `tools/lint/lints.mjs:4562` |
| K2-7, A | `RR:108` (step 0), `:164`, `:170` (step 2), `:191` (step 3); three briefs | Extraction text, figure duties, and Knowledge Check duties moved to `RR`; three "Parent duties" sections and the `RR` sentence pointing at them cut. | Script: the extraction text and figure duties 2 and 3 match word for word, but for `SP/extract.log`, now `$SP/extract.log` as `RR` writes it |
| K2-8 | none | Recorded only: the table of pinned books is made at the next book's pinning. | not run; nothing edited |
| Leftover (task item 7) | `RR:108`, `RR:158` | A relaunched agent gets its predecessor's report and what it needs from the notes, copied into its prompt; the notes' path is now `$SP/parent-only/`. | Compared with `docs/briefs/anatomy-physiology/run.md` §0. "errata drafter" there is "errata compiler-verifier" here, `RR`'s name for that agent |

##### K2-7: how the two sets of Knowledge Check duties were merged

Stated once, in the life-sciences wording: the split, the relayed leak, and
the second checker. Math's own numbers stand in a parenthesis ("split each
check, one fixer per one or two chapters, about 25–35 items"). "over the
whole set" and "It looks for accept gaps …" stood in the life-sciences brief
only and now read for math too. The two blind-solver sentences differ, so
both stand, each with its subject named.

##### For the parent to look at

`RR` step 3 says "Open every key, claim, and figure change" and now also,
as K2-7 asked, "Spot-check the checkers' geometry changes". Both rules
existed before, in two files. Side by side, the second reads as the weaker
one. Suggested: "Read the checkers' geometry changes image-first …". Not
applied: it changes a rule no decision named.

##### Edits no decision named

| edit | where | why |
|---|---|---|
| "as its header says" is now "step 0" in the Math fixer row | `RR:62` | the header lost the procedure (K2-7) |
| "Every brief forbids" is now "Every brief but `brief-footer-keys.md`, which is rules only, forbids" | `RR:80` | that brief lost its hard rules and report (K2-4) |
| A heading and a source line above the archived footer-brief text | `docs/archive/re-review.md:475` | the cut parts have no heading of their own there |

### Text moved from the operative documents

#### AK — text cut, verbatim

The text cut under `K2-derek.md` 3 (the budget table) and 4 (the footer-rewording loop) is in `docs/archive/re-review.md`, at its end, as those edits say.

##### From `AGENTS.md`, under "Which model runs which agent"

The parent (orchestrator) session runs on Fable.

##### From `docs/re-review/brief-math.md`, under "Per page, step 4"

apply new forms only
   after your page's checker has finished, and if you are resumed after
   it, the parent tells you which spec lines it touched.

##### From `docs/re-review/brief-knowledge-check-math.md`, under "Footer"

A check page without a
  `<small>` provenance footer at all (both Precalculus checks, October 12,
  2026) gets one at close, written by the parent: every fixer ends its
  report with a `## Footer facts` list (each conversion, substitution,
  split or merge, corrected key, or graph-read key, one line with the source
  exercise id), a Sonnet agent drafts the two footers from those lists in
  the style of the other books' checks, and the parent edits and appends
  them after the second checker and the figure checker have finished (the
  footer must stay the page's last block).

##### From `docs/re-review/brief-knowledge-check-math.md`, under "(section cut; its rules are in README.md step 2)"

##### Parent duties on a math knowledge-check row

- Split each check by `## Chapter` blocks, one fixer per one or two
  chapters (about 25–35 items). Cross-chapter leaks are relayed by the
  parent (SendMessage) to the fixer that owns them.
- Replacement items get one fresh Opus **second checker** before the blind
  solve.
- The blind solver reads masked check pages; a check item needs no prose.

##### From `docs/re-review/brief-knowledge-check.md`, under "(section cut; its rules are in README.md step 2)"

##### Parent duties on a knowledge-check row

- Split a large check by `## Chapter` blocks, one fixer per block. A leak
  whose fix lies in another fixer's chapters is relayed by the parent
  (SendMessage) to the fixer that owns them.
- Replacement items get one fresh Opus **second checker** over the whole
  set (the fixers' reports list them) before the blind solve. It looks for
  accept gaps and for a stem that prints a neighbour's key ("uniporters,
  symporters, and antiporters" in the stem above an MC keyed "antiporter").
- The blind solver reads a check item's source from its section page (the
  masked check carries no prose), never the live check page.

##### From `docs/re-review/brief-figure-check-math.md`, under "(section cut; its rules are in README.md steps 2 and 3)"

##### Parent duties

- Group pages by figure count, about 15–25 figures a checker (a page with
  22 figures is one checker); launch each group when its pages' fixers
  have reported.
- Spot-check the checkers' geometry changes image-first (the s–t points
  moved from 55 to 54; the step graph; a refit cubic) before accepting
  them, as for a fixer's key change.
- Apply the "needs parent" prose: footer `Changes:` clauses for a figure
  now drawn from the text, erratum amendments, a stale sampling sentence.
- A fixer resumed after its checker is told which spec lines the checker
  touched, so its Edit does not restore the old spec.

##### From `docs/re-review/brief-footer-keys-reader.md`, under "Hard rules"

The same three as the rewording brief: edit only the text after `Changes:`
in the last `<small>` of a page; no git command and no sub-agent; no
`npm test`, `ledger:*`, or `baseline:update`.

##### From `docs/re-review/README.md`, under "The briefs"

| Footer rewording (a footer that prints a text item's answer) | `brief-footer-keys.md`, with `tools/lint/footer-text-key-report.mjs` for each item's place |

##### From `docs/re-review/README.md`, under "The briefs"

 The figure
checker's brief and both knowledge-check briefs end in "Parent duties",
which the parent reads before it launches their agents.

##### From `docs/re-review/README.md`, under "The loop, step 0"

as the brief's header says (in
   parallel, NUL-separated, paths quoted; gate the fixers on the log).

##### From `docs/re-review/README.md`, under "The loop, step 2, "After a session limit (429)""

relaunch with "a prior run died; treat
     the page as it stands", pointing at PARENT-NOTES and the appended
     reports.

## The corpus review: the two open items decided, and the merge (December 29, 2026)

Derek read the nine items of the entry above and answered: "Yes, apply those
reccomendations as well, then merge everything to main and push." The two
recommendations that no decision had named are applied on the branch, and
the branch is merged into `main` and pushed after this commit.

- **`CLAUDE.md`** (item 1). The two Calculus rows and the Anatomy and
  Physiology row take the wording of the Chemistry rows: the book is
  finished, an edit to one of its pages or checks follows
  `docs/re-review/README.md`, and its kit is the model for the next
  mathematics book (Calculus) or the template for the next life-sciences
  book (Anatomy and Physiology). The sentence under the table lost "In
  Calculus, a volume's Knowledge Checks follow the last chapter of each half
  of the book", as it lost Chemistry when the Chemistry rows changed;
  `docs/briefs/calculus/kc-run.md` states that placement. What the three
  rows no longer list, each recipe states itself: the Calculus rules, the
  ruling of a new answer shape on `tools/verify/probe-answer.mjs`, the
  checker's brief and the blind solve in `docs/briefs/calculus/run.md`, and
  the prep tool in `docs/briefs/anatomy-physiology/run.md`. `CLAUDE.md` is
  636 words to 633. The Anatomy and Physiology recipes do not yet open with
  the book's status as the Chemistry and the Calculus recipes do; that waits
  with the recipe's rewrite at the next life-sciences book (questions 71 and
  72).
- **`docs/re-review/README.md`, step 3** (item 3). The parent opens every
  geometry change a figure checker reports, image-first, before accepting
  it, as it opens every change a fixer reports. "Spot-check some" is gone.
  This raises the bar for the next re-review that runs a figure checker; no
  finished run is read again for it.
- **The errata log** (item 6). The instruction covers it: once the branch is
  merged, the worktree's copy is copied over the main tree's, which has not
  changed since the review began (7,395,567 bytes, last written December 29,
  2026, 00:12). The "Local handling" lines of the 23 errata stay as they
  are, as recommended.
- **The other six items** stand as recommended: the footer check stays on
  for every book (2); the grader is left as it is under `decimal` (4); the
  six parts of Chemistry 15.1's exercise stay as the source has them (5);
  Microbiology 8.4's row stays as printed (7); items 8 and 9 asked for
  nothing.

Tests: the documentation tests (69 of 69), the word counts, and `npm test`
on the tree with these edits and this entry in it, with the result the entry
above reports (17,797 unit tests, 0 failures, every gate green). No page, no
tool, and no key changed, so the build, its checks, and the browser suites
of the entry above stand.

### Before Chapter 10 of Physics 1

Nothing is owed before the chapter is authored. No question of this review
is open. Of the 24 decisions that wait ("The decisions that are recorded and
wait", in the entry above), none is due before Chapter 10: each is left as
it is or waits for the event its row names, which is the book's end, another
book's pinning, a kit's next use, the next pass over several pages of a
book, or the first page that meets the case.

**Four items of the list of December 28, 2026 were not carried into this
review's questions and have no ruling** (`docs/history/physics.md`, "The
five open questions closed", "For Derek"; its first two items were decided
as question 9). Each recommends no change now:

1. "**4.3 of Chemistry** accepts 1.3 beside the key 1.2 (print 1.25).
   Recommended: keep, it is the tie rule as written."
2. "**Biology's Knowledge Check 4–10:** the stem at line 671 says cellular
   respiration releases CO₂ "as a byproduct", near the choice at line 290;
   listed and passed when the check was authored. Recommended: leave."
3. "**2.3's keys 10.2 and −1.3** carry `last-digit:1` though their data are
   printed (the writer of the page noticed; not re-read). Recommended: read
   both at Chapter 10's close-out against the rule Derek decides in the
   first item." That rule is decided ("The figures of a measured key"). So
   that the run cannot miss the reading, it is now a row of `physics.md`,
   "Owed, and when", which the parent reads at the start of every chapter
   (`docs/briefs/physics/run.md`, "Before the wave", step 7): one row, and
   no rule changed. `physics.md` keeps the count recorded at `655e49a9`, so
   the row shows as words added and falls inside the drift reading at the
   block's end, which diffs from that commit (item 8 of the entry above).
4. "**Two rules of the inherited page are held by no check on Physics.**
   Recommended: a source gate for a restated datum when a third case
   appears." The two rules: an omitted exercise's text is restated verbatim
   in the item that repeats it, and every given datum of a linked example is
   restated.
