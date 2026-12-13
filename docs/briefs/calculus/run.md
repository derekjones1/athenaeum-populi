# Calculus — how a chapter is run (the parent's recipe)

"Author chapter N of Calculus Volume V." The parent runs on Fable, keeps
its own context small, and hands the agents the briefs beside this file:
`author.md`, `checker.md`, and `docs/re-review/solve-math.md` for the blind
solve. The book's rules are `docs/subjects/calculus.md`; do not paste them,
or the playbooks, into an agent prompt — each brief names what its agent
reads. Notes go to `$SP/PARENT-NOTES.md`, long outputs to files.

Work on the `calculus-volume-<V>` branch and merge it into `main` at each
chapter Derek approves.

## 1. Prep (parent, with a Clerk for the checklist parts)

1. `SP` = a fresh scratchpad directory. Copy `run-facts-template.md` to
   `$SP/run-facts.md`.
2. **Scan the chapter's modules** for what `calculus.md` does not cover:
   note classes, section classes, exercise instructions ("…if possible",
   "set up but do not evaluate", "find the general antiderivative"), and the
   shapes of the printed solutions. Count sections, examples, checkpoints,
   figures, tables, exercises with a `<solution>`.
3. **Rule every new answer shape before the wave, on the grader**:
   `node tools/verify/probe-answer.mjs '[[response,key,form],…]'` with the
   key as typed, a second ordinary writing of it, the stem's expression
   retyped, and a wrong answer. A shape the grader cannot take is a grader
   change with its tests, or a ruling for a multiple choice — decided here,
   never left to an author. Write the rulings into `$SP/run-facts.md`.
4. **PDF pages.** Find the chapter's index range with `pdftotext` on the
   running heads, then
   `pdftoppm -f A -l B -r 110 -png sources/Math/calculus-volume-<V>_-_WEB.pdf $SP/pdf/chNN/p`,
   and the chapter's answer-key pages as `ak`. A section's range runs to the
   next section's first page; open the last page of each range before the
   wave.
5. **Previews.** `python3 tools/source/cnxml-preview.py <module>/index.cnxml
   > $SP/src/<module>.preview.txt` per section.
6. **The chapter landing**: its introduction from the chapter's
   introduction module, `authoring_status: scaffolded` until the first
   section page exists.
7. A chapter of more than five sections is run as two waves: the first
   through the solve, then the rest with its lessons in the run facts.

## 2. The wave

One Author per section, launched together, each prompt five lines: section
number, module id, output path, PDF page files, "read
`docs/briefs/calculus/author.md` first". An agent's closing account comes
back in its final message (a subagent cannot write a report file); its
ledger is `$SP/ledger-<N.M>.md`.

When the pages exist: list the sections on the chapter landing, remove its
`authoring_status`, and run `node tools/source/openstax-source.mjs
build-map` — `source:diff` skips a page that is not in the map.

The parent reads each account, rules on every "decision the parent should
rule on", writes the rulings into `$SP/run-facts.md`, and sends each author
ONE fix message through `SendMessage` (the author's context is intact). A
rule that fired on sound content is narrowed by the parent, with a test,
before the fix round — never worked around on the page.

## 3. The independent check

One Checker per section (`checker.md`), fresh, after the author's fix
round. Its findings come back as `$SP/check-<N.M>.md`. The parent rules on
each — a "rule" finding changes `calculus.md` or the brief, not only the
page — and sends the author a second fix message. A finding of severity
**wrong** on a key or a figure's mathematics sends the page back to a
checker after the fix; the others do not.

## 4. The blind solve

After the last fix round:

```sh
npm run solve:emit -- content/math/calculus-volume-<V>/<chapter folder> \
  --out $SP/solve/packets --pages-out $SP/solve/pages
```

One fresh Blind solver for the chapter (`docs/re-review/solve-math.md`),
told that a figure is an `apfigure` JSON spec to be read from its objects,
that an infinite limit is answered `\infty` or `-\infty`, and that a
rounded table value is computed by script and rounded once. Then
`npm run solve:compare -- $SP/solve/answers.json content --out
$SP/solve/results`: the parent settles every disagreement and every
"also defensible" flag against the CNXML, writes `adjudicated` on the
answer, and re-runs until it writes the records. A disagreement the CNXML
settles against the page is a page fix and a re-solve of that item.

## 5. Close-out

1. `npm run ledger:merge -- $SP/solve/results`; each `selfcheck` gets a
   record with a note naming its source solution or, for an author item,
   the section text it rests on (`npm run ledger:list -- --unverified`
   must print none).
2. Errata (a Clerk, from the checkers' confirmed lists and the ledgers):
   `docs/openstax-errata.md`, confirmed defects and the "reviewed and not
   errata" list. A corrected claim, value, or key also needs its
   `reconciliation-decisions.json` entry and the page's source note.
3. `npm run baseline:update`, then `npm test`; `npm run build`,
   `npm run check:build`, and `PLAYWRIGHT_SKIP_BUILD=1 npm run test:browser`.
4. Regenerate `docs/source/openstax-upstream-history-audit.md` and update
   the section count in `tools/source/openstax-source.test.mjs`.
5. Lessons: a ruling that survived moves from the run facts to
   `calculus.md`; a brief that was wrong is corrected; the narrative goes
   to `docs/history/math.md`. The book's cover lists the chapter.
6. Serve the build (`PORT=1315 npm run serve:public`), open each page for
   Derek, and show every decision left to him with the heading and item to
   look at. Commit the run's own files on the branch at green.

## What the pilot cost

Sections 2.1 and 2.2 (December 13, 2026), subagent tokens: authors 350k and
208k across three rounds each, checkers 183k and 330k, blind solver 143k,
errata Clerk 67k — about 1.3 million for two sections, before the parent.
