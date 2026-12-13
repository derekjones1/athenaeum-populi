# OpenStax Calculus — book playbook

The book file for **Calculus Volume 1** (and, when they are pinned, Volumes
2 and 3). `docs/authoring-playbook.md` is the core and
[`math.md`](math.md) is the subject playbook: its notation, `answerForm`
vocabulary, `graphplot` and graph-core rules all hold here. This file
records the book's source, how its CNXML maps to a page, and the rulings
its pilot made (Sections 2.1 and 2.2, December 13, 2026; the narrative is in
`docs/history/math.md`). Where this file and `math.md` differ, this file
wins. A chapter is run from `docs/briefs/calculus/run.md`.

## Source

- Bundle `calculus-bundle` (`openstax/osbooks-calculus-bundle`), pinned in
  `data/openstax/source-lock.json`; the checkout is scoped to the Volume 1
  collection (55 modules: a preface, 6 chapter introductions, 45 numbered
  sections, three appendices). Authors: Gilbert Strang and Edwin “Jed”
  Herman.
- PDFs: `sources/Math/calculus-volume-<n>_-_WEB.pdf`. The Volume 1 PDF index
  is the printed folio plus 8. The PDF is older than the pin, so where they
  differ the CNXML is the text and the difference is reported.
- The answer key prints odd-numbered exercises only; the CNXML `<solution>`
  is the same key and is the authority.
- Volume 1's Chapters 5 and 6 are also Volume 2's Chapters 1 and 2 (21
  shared modules), and Volume 2's last chapter is Volume 3's first.

## The CNXML, element by element

| Source | Page |
|---|---|
| `<md:abstract>` objectives (numbered 2.2.1 …) | the objectives callout, one per list item, without the numbers; a Practice heading repeats the objective without its final period |
| a `<section>` of the module | a `## ` heading with the source title |
| `<example>` | `### Example: <source title>`, the problem, then **Solution**; lettered parts keep the source's letters (a., b.) |
| `note class="checkpoint"` (the book's Try It) | a real graded component directly after the example it follows, source numbers and wording kept, the "Checkpoint 2.x" label dropped; the source's hint becomes the item's `hint`, rewritten where it would give a result |
| `note class="theorem"` | a `callout type="info"` opening with the theorem's bold title, the statement verbatim; a proof stays as prose under a bold **Proof** lead-in |
| a `<note>` titled "Definition" | a `callout type="info"` opening **Definition.** |
| `note class="problem-solving"` | a bold lead-in and a numbered list |
| `note class="media-2"` | one sentence with the link, kept in place |
| `note class="project"` (Student Project) | reported to the parent; authored only as the run facts say |
| `<table>` of functional values | a Markdown table, every cell as printed, checked against the PDF |
| `<figure>` | an `apfigure` from analytic primitives on the source window; its caption an italic line under it; a photograph is omitted and the footer says so |
| the `[T]` technology marker | dropped |
| `section class="section-exercises"` | the source for `## Practice`: only exercises that carry a `<solution>` |
| `section class="review-exercises"` (chapter review) | not used |

The page's end matter is `## Key concepts`, `## Key equations` where the
module has it, and `## Key terms` from the module's `<glossary>`.

## Rulings on item shapes

1. **A limit that is a number** is a `fillin` with the value form `math.md`
   gives. The engine evaluates `\lim` and differentiates `\frac{d}{dx}`, so
   the form must refuse the retyped stem (`math.md`, "Standing notes").
2. **A limit that is `\infty` or `-\infty`** is a `fillin` keyed `\infty` or
   `-\infty` with no `answerForm` (`decimal` refuses the key). Its stem ends
   with the legend, exactly: `Enter a number, $\infty$, or $-\infty$.` Every
   other limit fill-in of the same source set carries the legend too, so it
   marks the set and not the answer; a table-cell item of that set does not.
   `verify:replay` exempts this one sentence and no other
   (`OUTCOME_LEGEND`).
3. **A set whose source instruction offers non-existence** ("…if possible",
   "…or state that it does not exist"), **or whose keys mix numbers,
   infinities, and "does not exist"**: every item of the set is ONE
   `multiplechoice`. Its options are only the values the graph, table, or
   formula makes plausible (the two one-sided limits, the function's value
   at the point), as KaTeX numbers, plus `does not exist`; `$-\infty$` and
   `$\infty$` stand in where the function has a vertical asymptote there.
   Two, three, or four options as they come — never a filler number. The
   options stand in one order across the set: numbers ascending, then
   `$-\infty$`, `$\infty$`, `does not exist`. No `followup` for a limit: an
   outcome question followed by the value tells the learner the limit is
   finite.
4. **One-sided limits** are written in KaTeX in a stem (`x\to2^-`) and never
   in an `answer` (the engine cannot parse them).
5. **A table-of-values exercise**: print the table with its given
   $x$-values, ask at most three cells as `fillin`s keyed to the places the
   source prints, then the limit. Never ask a cell that only repeats a
   given value or whose value the printed cells make a pattern of.
6. **A graph-reading exercise**: the source graph as an `apfigure` above
   the items that read it; each item says "the graph above". A graph whose
   heights an item must read carries tick labels even where the source art
   has none, and the footer says so.
7. **A keyed exercise that builds on an unkeyed one** ("Use the preceding
   exercise…"): the keyed item's stem carries the unkeyed exercise's step
   in the source's own words, as one ask. The page never says an exercise
   has no printed answer and never points at "the preceding exercise"; the
   footer discloses the folding. Unkeyed exercises are not keyed from an
   author's derivation.
8. **True/false exercises**: a `multiplechoice` with options `true` and
   `false`, the statement in the stem, nothing further asked.
9. **A key the source prints as a terminating decimal under an "exact"
   ask**, and a slope or value that is exactly a short fraction, takes
   `decimal-or-fraction`.
10. **An objective no keyed exercise serves**: two items written from the
    section's own text, marked in the ledger as author items with their
    derivation, disclosed in the footer. No option may be picked by matching
    a word of the stem, and a hint never points at a sentence that is the
    model answer.
11. **A suspected source value the source gives no means to settle** (a
    count of squares with no grid drawn) is neither keyed nor corrected: the
    part is left unasked, the footer says so, and it goes in the errata
    file's "reviewed and not errata" list.
12. **An `ariaLabel` above a graded item** describes what is drawn and never
    restates the item's statement or its negation.

## Figures

- A shaded area — under a curve, a Riemann rectangle, between two curves —
  is the engine's `areas` primitive (`math.md`, "Static figures"), with the
  bounding curve and verticals stroked by the author. Shade exactly what the
  source shades.
- A three-dimensional figure is a `kind="figure"` drawing under an oblique
  projection, its edges sampled from formulas recorded in the ledger and
  fitted to the source art from measured corner and edge points: silhouette,
  corner heights, edge curvature, and which edges the source draws solid
  must agree, set side by side, before it is accepted.
- A "generic" curve is fitted to a formula (`math.md`); a fitted piece may
  not show a plateau, kink, or crossing the source art lacks.

## Gates

- `verify:source-keys` pairs few of this book's items with a source
  solution (folded stems, lettered parts): the third reading of its keys is
  the independent checker's solve and the blind solve, both required for
  every graded item of a chapter. A multiple choice that asks one lettered
  part of a source exercise is read as a prose key on math pages
  (`partsNotOptions`).
