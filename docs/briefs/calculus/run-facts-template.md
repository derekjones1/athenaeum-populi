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

## What this chapter holds that the rulings may not cover

<From the prep scan: note classes, exercise instructions, and answer shapes
in this chapter's modules that `calculus.md` has no ruling for, each with
the parent's ruling for this run, tried on the grader with
`tools/verify/probe-answer.mjs` before the wave.>

## Parent's rulings for this run

<Numbered. A ruling made here that survives the run moves to
`docs/subjects/calculus.md` at close-out.>
