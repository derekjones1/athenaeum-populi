# Run facts — Calculus Volume <V>, Chapter <N> (<date>)

Copy this file to `$SP/run-facts.md` and fill every `<…>`. It holds what
is true of THIS run only; the book's standing rules are
`docs/subjects/calculus.md`.

- Book: `content/math/calculus-volume-<V>/`, chapter folder `<NN-slug>/`.
- Source bundle: `sources/openstax/osbooks-calculus-bundle`, pinned
  `<commit, date>`. The PDF was built <date>, so expect the CNXML to carry
  later corrections.
- PDF index = printed folio + <offset; 8 for Volume 1 — re-check>. Page
  images: `$SP/pdf/ch<NN>/p-NNN.png` (NNN = PDF index). Answer key for the
  chapter: `$SP/pdf/ch<NN>/ak-NNN.png` (odd exercises only; the CNXML
  `<solution>` is the same key and is the authority).
- Footer, exactly this shape (fill the section and slug):
  `<small>This section is adapted from [Calculus Volume <V>, Section N.M: Title](https://openstax.org/books/calculus-volume-<V>/pages/N-M-slug) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-<V>). Changes: ….</small>`
- Frontmatter: `title`, `description`, `source_section: "N.M"`, `weight: M`.

| Section | Module | Page file | PDF pages |
|---|---|---|---|
| <N.M Title> | <m…> | `<NN-slug>/<MM-slug>.md` | <first–last; the last page is the next section's first> |

Source art: `$SP/art/` (the chapter's image files at the pinned commit,
`run.md` §1 step 4; the PDF is older and its art can differ).

## Another session is authoring in this worktree

<Delete this section when no other session is running (`run.md`, "Two
sessions in one worktree").> A second session is authoring `<folder>` and
holds uncommitted files under `<folders>`. Every agent of this run writes
only its own page and files under `$SP`; reports a needed change to any
other file to the parent instead of making it; runs no git command that
changes state and no whole-tree regenerating command (`baseline:update`,
`ledger:merge`, `build-map`, `calculus-shared.mjs write`, the upstream
audit); and reports a gate that fails on a path outside its chapter folder
in one line without fixing it. Errata numbers for this run start at
`<number>`, ruling numbers at `<number>`.

## What this chapter holds that the rulings may not cover

<From the prep scan: note classes, exercise instructions, and answer shapes
in this chapter's modules that `calculus.md` has no ruling for, each with
the parent's ruling for this run, tried on the grader with
`tools/verify/probe-answer.mjs` before the wave.>

## Typing sentences

<The sentences, word for word, and the class of items that carries them
(`run.md` §1 step 3c); "none" where no key of the chapter needs one.>

## Lessons of the first wave (they bind the second wave)

<Delete for a chapter run in one wave (`run.md` §1 step 8).>

## Parent's rulings for this run

<Numbered. A ruling made here that survives the run moves to
`docs/subjects/calculus.md` at close-out.>
