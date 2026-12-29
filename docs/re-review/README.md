# Re-reviewing or editing a finished page

Every finished book has been read to the standard below (the
campaign that did it, row by row with costs and errata, is archived at
`docs/archive/re-review.md`; Anatomy and Physiology met the standard as it
was authored). Any later change to a finished
page — a reported defect, a grader or engine change that re-opens keys, a
figure or hint sweep — follows this document: the standard says what the
page must satisfy afterwards, and the loop says who reads what. One request
per chapter (or chapter group); a request too big for one session is split
by section and the next request resumes where the last stopped. Record the
run under the subject's history file, not in a tracker.

**The prompt** (a fresh session): "Re-review <Book> chapter N — follow
`docs/re-review/README.md`."

## The standard, per section

An Opus read at full scope, fixing in place:

- **Keys:** right against the source; no second defensible option (double
  key); no key made true by a reworded stem (dishonest key).
- **Accept lists:** every correct phrasing a learner would type, within the
  seven-word cap; nothing the grader already folds (plurals, "X (Y)").
  **A third kind, added on re-review**: a correct standard name or phrasing
  a learner would type that the module does not print, when a reference the
  fixer opened prints it for the same thing (IUPAC's "oxoacid" beside
  `oxyacid`) or the page or a sibling page prints it ("angular" beside
  `bent`). (The first two are an author's: `docs/subjects/chemistry.md`,
  "Exercises", "An `accept` member is one of two things".)
- **Hints** say where to look, never the fact; never "not X" of an
  accepted form. A math hint may name the method, never the value.
- **Leaks:** no option, stem, hint, body item, figure alt, or `longdesc`
  on the page prints another item's key (directly above is the worst
  case); no item re-asks a source item in reverse. A key printed by the
  item's own objective heading is a preference only — not flagged.
- **Each thing once:** no duplicate asks on the page.
- **Footers** counted from a tally, never from memory.
- **Source fidelity:** every source exercise the book's playbook puts on
  the page is rendered (life sciences: every one; Chemistry and Physics:
  every keyed one; math: a selection, each objective group at the book's
  floor); keys match the pinned CNXML or carry a disclosed deviation.
- **Figures,** image-first by inventory (arrow ends, counts, every printed
  label): alt and `longdesc` for life sciences (all three figure passes
  have run — re-read only figures an item depends on); for math, every
  figure's `ariaLabel`/alt against the rendered geometry. A math page is
  spec-first or `data-pictorial` throughout (`npm run figures:status --
  <dir>`; a hand `<svg>` with no spec is a regression — `docs/subjects/math.md`
  "Static figures").
- Ordering, rounding, and notation findings are hypotheses: check the
  siblings, the worked example, and the CNXML before editing.

Figure and alt work runs on Opus, never Sonnet. Fixers run on Opus;
checklist-shaped work (an errata tally, a footer drafter, a media sweep)
runs on Sonnet; the blind solver is a fresh Fable agent. The roster and
its border rules: `AGENTS.md` "Which model runs which agent".

## The briefs

| Agent | Reads |
|---|---|
| Math fixer | `brief-math.md` (parent extracts the module images first, step 0) |
| Math figure checker | `brief-figure-check-math.md`, after the page's fixer |
| Math knowledge-check fixer | `brief-math.md` + `brief-knowledge-check-math.md` |
| Math blind solver (fresh Fable) | `solve-math.md` |
| Calculus fixer | `brief-math.md` + `docs/subjects/calculus.md`, which wins over `math.md`: the sections and rulings that `docs/briefs/calculus/checker.md`, "Read first", lists; for a Knowledge Check also `brief-knowledge-check-math.md` and, of `docs/briefs/calculus/kc-prompts/author.md`, the section "The rules of a calculus check" alone, which wins over `brief-knowledge-check-math.md` |
| Calculus figure checker | `brief-figure-check-math.md` + `docs/subjects/calculus.md` "Figures" |
| Calculus blind solver (fresh Fable) | `solve-math.md`, with what `docs/briefs/calculus/run.md` §4 has its solver told about figures, infinite limits, and rounded table values |
| Life-sciences fixer | `brief-life-sciences.md` |
| Life-sciences knowledge-check fixer | `brief-life-sciences.md` + `brief-knowledge-check.md` |
| Life-sciences blind solver (fresh Fable) | `docs/briefs/anatomy-physiology/solve.md` |
| Anyone who words a footer clause | `brief-footer-keys.md` |
| Footer reader: the footers of a block read whole before its Knowledge Check (`docs/briefs/physics/run.md` §5, step 11), or footers another agent has reworded | `brief-footer-keys-reader.md` |
| Chemistry fixer | `docs/briefs/chemistry/author.md` and `checker.md` for the rules, with a task brief the parent writes (a fix pass has no standing fixer brief; the model is `docs/history/chemistry.md`, "Seven decisions and a consistency pass (November 14, 2026)") |
| Chemistry consistency reader (read-only, Opus) | `docs/briefs/chemistry/pass-reader.md` |
| Chemistry blind solver (fresh Fable) | `docs/briefs/chemistry/solve.md` |
| Physics fixer | `docs/briefs/physics/author.md` and `checker.md` for the rules, with a task brief the parent writes, as for Chemistry |
| Physics blind solver (fresh Fable) | `docs/briefs/physics/solve.md` |

Every brief but `brief-footer-keys.md`, which is rules only, forbids every
git command, read-only ones included (one shared worktree), and has its
agent append its report as it goes.

### For the parent: running the Chemistry consistency pass

1. **Snapshot HEAD** so the readers are not reading pages in flight:
   `git archive HEAD content/physical-sciences docs AGENTS.md CLAUDE.md package.json | tar -x -C $SP/headtree`,
   then copy the git-ignored `docs/openstax-errata.md` in beside the docs.
2. **One scope file per reader** (`scope-<name>.md`, twenty lines), and a
   three-line launch prompt naming the brief
   (`docs/briefs/chemistry/pass-reader.md`) and the scope. Readers are
   Author-kind agents, read-only, with no git command.
   - *one per chapter*: its pages, every lens, and the one thing that
     chapter is most likely to have wrong (the pilot never swept; a chapter
     authored in three runs has seams; a chapter recomputed from the
     periodic table retraces every example from its PRINTED numbers);
   - *across the book*: the same thing compared across chapters, mostly by
     script — closing sentences, `answerForm` tokens by kind of ask, hints
     shared by a family, cross-reference titles, one datum printed two
     ways, Key terms defined twice, Source-note and footer wordings, the
     cover and landings against the pages;
   - *the kit*: documents against each other and against the code — a rule
     stated two ways, a command or count the code contradicts, a "(lint)"
     nothing holds, a retired mechanism still described, the history's
     open items against the playbook's "What is still open".
3. **Triage against the reports, not the hand-backs.** A finding that is a
   plain defect against a rule already written (a stale footer clause, a
   token the rule gives otherwise, a note the playbook requires) is fixed;
   a finding that is a choice (a new grader message, a hint family
   rewritten, a corrected appendix cell) is put to Derek with a
   recommendation. Verify each against the page before acting: the
   arithmetic by a run, a "ruled" claim against the errata log.
4. A stem edit re-solves, a hint or token edit carries ("The loop, for a
   chapter or a whole book", step 5, below); the parent takes the ledger
   snapshot BEFORE the first edit of the session.

## One page or one defect

For a correction to named items, figures, or sentences of a few pages. The
parent edits; no page is re-read whole. Steps are those of "The loop, for a
chapter or a whole book".

1. `npm test` green, HEAD noted, the ledger snapshot taken (step 1). On a
   Calculus page, whether it is derived (step 0).
2. Read the book's rule for the thing you change, the item and its
   neighbours, and the raw CNXML. Correct it in place.
3. A changed key, stem, option, or figure gets one fresh Author-kind second
   reader, who is given the page and the source and not your reasoning. A
   changed hint, accept list, or footer clause you read again yourself,
   against the items above and below it.
4. The ledger (step 5): carry, then a blind solve of the resolve list only.
   An empty resolve list needs no solver.
5. If the source was wrong: the erratum, the footer clause, and the
   `DISCLOSED_DEVIATIONS` entry (step 4), written by the parent.
6. The gates (step 6), a line in `docs/history/<subject>.md`, and the commit
   (step 7).

## The loop, for a chapter or a whole book

0. **Prepare.** `npm test` green on the clean tree; note HEAD and the last
   erratum number in `$SP/parent-only/PARENT-NOTES.md`. Math: extract each
   module's source images to `$SP/media/<mid>/` (the checkout is sparse and
   fixers run no git): for every `media/` path the module's CNXML references,
   `git -C sources/openstax/<checkout> show <commit>:media/<file>`, driven
   by `xargs -P 8 -0` over a NUL-separated list with every path quoted
   (names carry spaces), output and errors to `$SP/extract.log`; fixers
   launch only after the log shows every module done.
   **Probe the grader** on the chapter's typical key shapes before writing
   prompts — the key against itself, the retyped prompt, the unreduced or
   half-worked line — so a gap is known before ten fixers each find it.
   Prompts are files (`$SP/prompt-<unit>.md`, generated with
   `str.replace`, never `.format` or an unquoted heredoc, which eat `$`
   and braces); the launch prompt is three lines naming the file. The
   prompt file gives the values — `SP`, the unit, the pages with their
   module ids — and names the brief by its path; the agent reads the brief
   itself, and no brief is copied into a prompt.
   **A derived Calculus page is never edited by hand**
   (`docs/subjects/calculus.md`, "Source"; test).
   `node tools/source/calculus-shared.mjs list` names the derived sections:
   edit the origin page, in the lower volume, then run
   `node tools/source/calculus-shared.mjs write <N.M> --volume <V>` with the
   derived section's number and volume. A shared chapter's block of a
   Knowledge Check is derived too: edit the origin's block, then derive the
   other with `check-block` and assemble that check again.
1. **Snapshot** before any edit: `npm run ledger:carry --silent -- snapshot
   content > $SP/ledger-before.json` (without `--silent` npm's script header
   lands in the JSON), in the foreground, never chained after a background
   job (a late job once overwrote it with a post-edit snapshot). One
   snapshot serves every carry plan in the session. If it is lost, rebuild
   it from HEAD: `git archive HEAD content | tar -x -C $SP/headtree`, then
   snapshot inside `$SP/headtree`. A footer brief, and step 6's replay
   comparison, read that tree: where the run uses either, make it here,
   before any edit (`mkdir -p $SP/headtree` first).
2. **Fan out.** One Opus fixer per section (life sciences: per two or three
   sections), fixing in place, ten-line reports, the report file appended
   as it goes. A leak whose fix lies in another fixer's pages is relayed by
   the parent.
   - **The window.** Launch in a rolling window of about ten to twelve live
     agents (fourteen at once hit the session limit, which any concurrent
     session shares); tick each section off a launch list as its agent
     starts and check the list is empty before closing the window (a run
     once skipped a section until the errata step).
   - **After a session limit (429):** check what each killed agent left on
     disk, do the parent's own work until the reset, then resume each by
     `SendMessage` to its raw id ("resume; re-read your regions before
     editing"); respawn only on "No transcript found". A new session cannot
     resume the old session's ids: relaunch with "a prior run died; treat
     the page as it stands", point the agent at its predecessor's appended
     report, and copy into its prompt whatever it needs from the parent's
     notes: no agent opens `$SP/parent-only/`.
   - **Math, the grader.** Math rows run **one standing grader agent** for
     the whole run: it alone edits `assets/js/lib/math/check-answer.mjs`,
     takes the parent's probes and every fixer's relayed gap, and the parent
     broadcasts each closure to the live fixers (who then strip the pins and
     conversions the gap had forced).
   - **Math, the figures.** Math rows then launch an Opus figure checker per
     15–25 figures (a page with 22 figures is one checker) as the pages'
     fixers finish (checkers edit only spec and `aria` lines, so the parent
     reads item diffs meanwhile); a fixer resumed after its checker is told
     which lines the checker touched, so its Edit does not restore the old
     spec.
   - **A Knowledge Check.** Split a large check by `## Chapter` blocks, one
     fixer per block (math: split each check, one fixer per one or two
     chapters, about 25–35 items). A leak whose fix lies in another fixer's
     chapters is relayed by the parent (SendMessage) to the fixer that owns
     them. Replacement items get one fresh Opus **second checker** over the
     whole set (the fixers' reports list them) before the blind solve. It
     looks for accept gaps and for a stem that prints a neighbour's key
     ("uniporters, symporters, and antiporters" in the stem above an MC
     keyed "antiporter"). Life sciences: the blind solver reads a check
     item's source from its section page (the masked check carries no
     prose), never the live check page. Math: the blind solver reads masked
     check pages; a check item needs no prose.
3. **Parent read.** Open every key, claim, and figure change a fixer
   reports against the CNXML or the image before accepting it; reverse what
   does not hold.
   Read every changed `question=` line and replaced option in the diff —
   the gates do not read prose, and fixers have shipped garbled stems and
   stems that print a neighbour's key above or below — and give the
   parent's own rewrites the same read. A hint that points by position
   ("the second figure") is not in its item's hash: after a reorder or a
   prose or figure edit, re-read the page's positional hints. Verify a
   relayed finding ("the label is wrong") against the image before passing
   it on; some are wrong. Of a figure checker's geometry changes, spot-check
   some image-first (the s–t points moved from 55 to 54; the step graph; a
   refit cubic) before accepting them, as for a fixer's key change. Apply the
   "needs parent" prose: footer `Changes:` clauses for a figure now drawn
   from the text, erratum amendments, a stale sampling sentence.
4. **Errata.** One Opus errata compiler-verifier per run: it reads every
   fixer and checker report, drafts each confirmed source defect in the
   format of the latest entries, and verifies each against the CNXML and
   the image before the parent numbers and inserts the block directly above
   the heading of `docs/openstax-errata.md` that reads `## Confirmed` and
   nothing more (never at the end of the file). The latest entries are the
   ones that stand there. Grep the drafts for odd `$` counts first — a
   heredoc has eaten `$4x` before. A claim correction also gets a footer
   sentence and, where the tool lists it, a `DISCLOSED_DEVIATIONS` entry.
5. **Ledger**, in this order:
   - **Carry.** `npm run ledger:carry -- plan $SP/ledger-before.json content
     --out $SP/carry`, then `npm run ledger:merge -- $SP/carry/results`.
   - **Solve.** Blind-solve only the resolve list's graded items in a fresh
     Fable subagent on masked pages (`npm run solve:emit -- <chapter> --out
     $SP/solve --pages-out $SP/solve/pages --only $SP/solve-hashes.json`, the
     hashes pulled from `resolve-list.json`; the solver reads the brief "The
     briefs" gives its book). `solve:emit` emits no `graphplot`: the parent
     re-derives those and merges a results file by hand. Self-checks on the
     resolve list are re-read by the parent.
   - **Compare.** `npm run solve:compare -- $SP/solve/answers.json content
     --out $SP/solve/results`. A compare that hits one unresolved
     disagreement writes nothing: adjudicate every disagreement and flag
     against the source — a flag on an item with a `DISCLOSED_DEVIATIONS`
     entry or a "Reviewed and *not* errata" ruling re-raises a recorded
     decision — and re-run. Read every answer's `note`, not only the
     disagreements: solvers report source defects and leaks outside their
     own item.
   - **Merge**: `npm run ledger:merge -- $SP/solve/results`.
   - **Provenance** (gate: `verify:ledger`, `--require-provenance`, on the
     life-sciences and physical-sciences shelves). Life sciences, Chemistry,
     and Physics: after merging, `npm run ledger:provenance -- <book dir>
     --out $SP/prov`, merge it, read its `low-confidence.json`. **Math rows
     skip `ledger:provenance`** (its sentence matcher cannot read MathML
     exercises and labels them "author-built"); instead carry each re-solved
     item's derivation `note` by hand — match by normalized question,
     compare keys with the grader minus the form, check `ledger:carry` has
     not already carried it, and drop a note that is stale — and merge.
   - **Prune**: `node tools/verify/answer-ledger.mjs prune content`.

   A page edited after its emit re-hashes its items: where the stem, the
   options, and the key are unchanged (`AGENTS.md`, "Re-solving after a
   sweep"), remap the solver's
   answer to the new hash with a parent note, or, for a form-only edit,
   write a one-item answers file. Adjacent answers shifted by one (a hash
   slip) are realigned from the solver's derivation notes, not re-solved.
6. **Gates.** `npm run verify-section -- <page>` for each page, then
   `npm test`, `npm run build`, and `npm run check:build`. An `answerForm`
   change can break a browser spec: grep `tests/*.spec.mjs` for the page
   (`npm test` runs no Playwright). A
   re-review lowers floors on purpose — a replaced duplicate
   (`--min-exercises`), a mirror-rule conversion (`--min-replayed`,
   `--min-confirmed`), a new deviation (`--min-confirmed`): first confirm
   `npm test` is green at HEAD, trace each drop to its item (replay drops:
   `node tools/verify/verify-replay.mjs --file <page>` on a headtree and on
   the tree) in PARENT-NOTES, run `npm run baseline:update --
   --allow-decrease`, and name the drops in the commit. If the permission
   layer refuses the flag, Derek runs it.
7. **Close.** Record the run (pages, fixes by class, errata numbers,
   commit, cost, what the next run should know) in `docs/history/<subject>.md`;
   commit the run's own files at the green close-out (`AGENTS.md`
   "Commits"; "Re-review <Book> chapter N to the A&P standard").
   A new defect class becomes a lint, test, or playbook rule; a new grader
   behaviour goes in the `docs/subjects/math.md` token table, a new item
   ruling in its "Rulings on item shapes" — for Chemistry, in the verdict
   tables, the "Exercises" table, and "Shape rows" of `docs/subjects/chemistry.md`. Each
   is written and placed as `docs/briefs/consolidate.md` says.
