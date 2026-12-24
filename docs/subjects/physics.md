# Physics — subject playbook

Pre-pilot file. University Physics Volume 1 was pinned on December 23,
2026, and the same day Derek made the six decisions below and asked for the
engine and gate work to begin. No section is authored yet. This file records
the source, what the scan found, what is **Decided**, the forms the grader
was ruled on for the book's new answer shapes, and the state of the gates.
The authoring rules proper — stems, closings, hints, the footer — are
written by the pilot, Sections 2.1 and 2.2; a line that says **Recommended**
is a proposal waiting for Derek.

`docs/authoring-playbook.md` is the shared core. Physics is the second
physical-sciences book: its page, feature boxes, key terms, exercises, and
measured answers are Chemistry 2e's (`docs/subjects/chemistry.md`, which
calls itself the template for the next physical-sciences book), and its
symbolic answers, vectors, and graphs are the Calculus volumes'
(`docs/subjects/calculus.md` on `docs/subjects/math.md`).

## The name on the site

**Decided December 23, 2026 (Derek): the three volumes are labelled
Physics 1, Physics 2, and Physics 3 on the site.** The page title, the
shelf card, the sidebar, the breadcrumb, and the composed search title say
"Physics 1". The source keeps its own name wherever the license needs it:
the cover's `source:` and "About this edition", and every section footer,
say "OpenStax University Physics Volume 1", and a link to the original goes
to `openstax.org/books/university-physics-volume-1/…`.

The book key and the content path follow the site name, as Chemistry 2e's
do: book `physics-1`, `content/physical-sciences/physics-1`, published at
`/physical-sciences/physics-1/`. The lock's `sourceSlug` is
`university-physics-volume-1`.

## Source and authority

- **Pinned source:** `openstax/osbooks-university-physics-bundle` at the
  commit in `data/openstax/source-lock.json` (bundle
  `university-physics-bundle`, book `physics-1`, collection
  `university-physics-volume-1`, `col12031`). The repository also ships
  Volumes 2 and 3, so the checkout is scoped to the Volume 1 collection
  (`moduleScope: "mapped-collections"`, 124 modules);
  `npm run source:fetch -- --bundle university-physics-bundle` materializes
  it. The pin is `12ebc76d` (December 8, 2026), the upstream head on the day
  of pinning.
- **Visual authority:**
  `sources/Physical Science/university-physics-volume-1_-_WEB.pdf` (built
  April 27, 2026, 959 pages). The PDFs of Volumes 2 and 3 are beside it.
- **The baseline is `4e253dc3`** (April 27, 2026, 20:46 UTC), the last
  upstream commit of the PDF's build day. It was checked, not assumed: that
  commit puts a space into "the force *F*" in Section 10.8, and the PDF
  prints the space (page 507), so the PDF holds it.
- **The pin postdates the PDF.** 36 upstream commits separate the baseline
  from the pin, nearly all errata. They touch 32 of this book's modules —
  30 sections, Appendix B, and the preface — by a few lines each.
  Where the PDF and the CNXML disagree in one of those modules, run
  `git diff 4e253dc3 HEAD -- modules/<id>` in the checkout before logging an
  erratum: the difference may be a correction the PDF predates.
- **Structure:** two units, 17 chapters, 99 numbered sections. Unit 1,
  Mechanics, is Chapters 1–14 (79 sections); Unit 2, Waves and Acoustics,
  is Chapters 15–17 (20 sections). Each chapter's first module is its
  introduction — one to three paragraphs and one figure — and becomes the
  chapter `_index.md`. The map records the two units, as it does for
  Biology 2e and Anatomy and Physiology 2e.
- **Shared modules:** the preface (`m62204`) and the seven appendices
  (`m58777`, `m58615`–`m58620`: Units, Conversion Factors, Fundamental
  Constants, Astronomical Data, Mathematical Formulas, Chemistry, The Greek
  Alphabet) are the same modules in all three volumes. No chapter is shared.
- **License:** the pinned `LICENSE`, the collection metadata, the preface,
  and the PDF's copyright page all say **CC BY-NC-SA 4.0**. Senior
  contributing authors for the footer, in the PDF's order: William Moebs,
  Samuel J. Ling, Jeff Sanny.

## Where the files go

`content/physical-sciences/physics-1/NN-chapter-slug/NN-section-slug.md`,
with `NN` the upstream chapter and section numbers. The cover lists the
chapters under `### Unit 1: Mechanics` and `### Unit 2: Waves and
Acoustics`. The lock's `authoringStatus` is `scaffolded` and the cover's
`authoring_status` copies it; both move to `in-progress` with the first
authored chapter.

## What the scan found

| | Count |
|---|---|
| Words of module text | about 436,000 |
| Learning objectives (`md:abstract` items) | 330 (1 to 8 per section, median 3) |
| Worked `<example>`s | 217 |
| Check Your Understanding exercises, keyed / unkeyed | 152 / 1 |
| Conceptual Questions, keyed / unkeyed | 189 / 187 |
| Problems, keyed / unkeyed | 518 / 518 |
| Additional Problems (per chapter), keyed / unkeyed | 162 / 164 |
| Challenge Problems (per chapter), keyed / unkeyed | 58 / 52 |
| `m:math` expressions / display `<equation>`s | 9,187 / 1,591 |
| Vector arrows / unit-vector hats in the MathML | 2,918 / 1,471 |
| Struck-through terms (`m:menclose`, unit cancellation) | 14 |
| `<figure>`s / image references (all JPEG, every one with an alt, median 285 characters) | 502 / 788 |
| Tables | 45 |
| Modules with a `<glossary>` / definitions | 89 / 321 |
| Embedded simulations (`<iframe>`, all `openstax.org/l/…`) | 9 |

- **Objectives** are in `md:abstract`, the math, Biology, and Chemistry
  shape.
- **Only the odd-numbered exercises are keyed**, as in the printed book's
  Answer Key, and none is multiple choice.
- **Worked examples** have three titled parts: Strategy, Solution, and
  Significance (209, 214, and 201 of the 217).
- **Feature boxes** (`<note class>`), with the names the PDF prints:
  `check-understanding` — "Check Your Understanding" (153);
  `media-2` — "Interactive" (48, a link or an embedded simulation);
  `problem-solving` — "Problem-Solving Strategy" (23, each titled);
  `equation-callout` (213, a boxed equation);
  and 52 notes with no class and a title of their own, each a boxed law or
  definition ("Newton’s Second Law of Motion", "Work-Energy Theorem").
- **What each module ends with.** Every section module has its own Summary
  (`key-concepts`, 99) and, where it has any, its own Conceptual Questions
  (`review-conceptual-questions`, 92 of 99) and Problems (`review-problems`,
  98 of 99); 89 have a glossary. The PDF pools all of these at the
  chapter's end under "Chapter Review".
- **What only the chapter has.** Key Equations (`key-equations`),
  Additional Problems (`review-additional-problems`), and Challenge
  Problems (`review-challenge`) exist once per chapter, and the CNXML keeps
  them in the chapter's last module (Chapter 1's Key Equations are in 1.6;
  Chapter 8 has no Challenge Problems). They belong to no one section.
- **The keyed answers.** Of the 927 keyed chapter-review exercises: the
  problems' answers are short (a median of four words) and nearly all hold
  a number; 277 ask two or more lettered parts; 27 are a drawing; 130
  stems hold or point at a figure, a table, or another exercise. The Conceptual Questions' answers are prose (a
  median of 27 words; 158 hold no number). Of the Check Your Understanding
  answers, 109 hold a number, 37 are prose, and 4 are a drawing.
- **The keyed pool per section is thin.** Counting a section's own keyed
  Check Your Understanding, Conceptual Questions, and Problems, the median
  section has 8, sixteen sections have 4 or fewer, and two have 1 (1.7
  and 12.4).
- **Answer shapes Chemistry and Calculus have not met**, from Sections 2.1
  and 2.2 alone: a vector in unit-vector form with a unit
  ("D = (−5.0 î − 3.0 ĵ) cm"), a magnitude with a direction ("30.8 m,
  35.7° west of north", which the source also prints two other ways),
  compass components ("3.8 km east, 3.2 km north"), one value in two units
  ("35.2 m/s = 126.7 km/h"), points with units, "proof", and "answers may
  vary".
- The parser's `EXCLUDED_CORE_SECTION_CLASSES` gained the four `review-…`
  classes for this book.

## Decided

**Decided December 23, 2026 (Derek)**, each as it was recommended, with the
page's style in his words: "following a similar style to math and all the
other content we've authored. Questions in line, favoring fill in but using
multiple choice when needed."

1. **The page is Chemistry's section page** (`chemistry.md`, "The section
   page, in order"): objectives callout; the body with one `##` per CNXML
   `<section>`; feature boxes as callouts; `mediafigure`s; `## Summary`;
   `## Key terms`; `## Practice`; the attribution footer. **Questions are in
   line**: a worked `<example>` is prose at its source position —
   `**Example.** *Its title.*`, then its Strategy, Solution, and
   Significance as the book titles them — and a Check Your Understanding is
   the interactive item or items its answer's shape calls for, at its source
   position, with no "Check Your Understanding" label and its printed
   answer as the key, never as prose. The end-of-section exercises are the
   `## Practice` block, grouped under the objective each one tests.
2. **The component follows the shape of the keyed answer, a fill-in first.**
   A number, a vector, a point, an angle, or an expression in the stem's
   letters is a `fillin`, one per quantity asked. A `multiplechoice` is used
   where it is needed: the answer is a choice among things the stem itself
   prints (yes or no, scalar or vector, which of its lettered parts, one of
   the directions it names) or a word a math field cannot take. Its options
   are the stem's own set in the stem's order, never an invented distractor
   (`chemistry.md`, "Multiple choice stays open"). A `selfcheck` is for what
   no grader reads: an explanation, a proof, a drawing, "answers may vary".
   Chemistry's "Exercises" section and its shape rows are taken by name; the
   rows this book adds are under "Answer shapes" below.
   **The page's typesetting is Chemistry's, not Calculus's**: a sentence's
   comma or period is outside the math span, a display equation ends with
   no period, and a symbol given a value in running text is math with its
   value and unit in prose — "$a$ = −9.8 m/s²", "$\theta$ = 30°" — while an
   equation or a condition is all math: `$\sum F_x = 0$`, `$t = 0$`,
   `$mg = 98\ \text{N}$` (lints, on for this book).
3. **Keyed only: a graded item needs a source key.** The graded pool is the
   152 Check Your Understanding items and the 927 keyed chapter-review
   exercises; the 921 unkeyed exercises are omitted, and each footer says
   how many. A section too thin for the practice floor is filled as
   Chemistry's are, from the module's glossary and summary and never from an
   answer the author derived (`chemistry.md`, "Added items"). The floor
   stays on the `default` profile of `BOOK_RULES` until the pilot measures
   what the pool supports.
4. **The chapter-level material is a Chapter Review page, the last page of
   each chapter**, where the book prints it: Key Equations, the keyed
   Additional Problems, and the keyed Challenge Problems (220 keyed
   problems in all). A section page carries its own module's Check Your
   Understanding items, Conceptual Questions, and Problems, and is never
   held to the chapter-level sets its module happens to keep. The page is a
   new page type, built once, when the first chapter closes ("The Chapter
   Review page" below says what it needs); until then `verify:source-coverage`
   prints how many chapter-level keyed exercises await it.
5. **Figures are the source's rasters through `mediafigure`**, the alt and
   the extended description written from the artwork, as in Chemistry —
   with one exception: **a graph that a graded item reads a value from is
   drawn spec-first** (`apfigure`, as the math books' are), so the value a
   learner reads is the value the key holds. The pilot counts how many
   figures the exception takes.
6. **The seven appendices are reference pages**, authored before the first
   chapter that needs one, as Chemistry's are (`chemistry.md`,
   "Appendices"). All three volumes share the modules, so Physics 2's and
   Physics 3's are derived from Physics 1's, as the Calculus volumes derive
   their shared sections.
7. **Five Knowledge Checks, one per block of chapters.**

   | Block | Chapters | Sections | Content |
   |---|---|---|---|
   | 1 | 1–4 | 22 | measurement, vectors, and motion in one, two, and three dimensions |
   | 2 | 5–8 | 20 | Newton’s laws and their applications, work, and energy |
   | 3 | 9–11 | 19 | momentum, fixed-axis rotation, and angular momentum |
   | 4 | 12–14 | 18 | static equilibrium, gravitation, and fluids |
   | 5 | 15–17 | 20 | oscillations, waves, and sound |

   The quota in `BOOK_RULES` is Chemistry's (two or three items per
   section, one auto-graded, fill-ins allowed) until block 1 is authored,
   when the per-section quota, and whether the Additional and Challenge
   Problems feed the checks, are set.
8. **The pilot is Sections 2.1 and 2.2** (Scalars and Vectors; Coordinate
   Systems and Components of a Vector): the first sections with what is new
   in this book — vector notation in the prose, 22 figures of vectors, the
   answer shapes below — with 7 worked examples, 7 Check Your Understanding
   items, 10 keyed Conceptual Questions, and 11 keyed Problems between
   them. Chapter 1's forms are the ones Chemistry's Chapter 1 settled, so it
   is authored next, with the rules written.
## Answer shapes: the forms ruled on the grader

Chemistry's shape rows (`chemistry.md`, "Shape rows") are taken by name:
`number`, `count`, `closed-set`, `yes-or-no`, `two-units`,
`several-quantities`, `quantities-in-one-sentence`, `explanation`,
`drawing`, `graph-reading`. The rows below are the shapes Sections 2.1 and
2.2 add. Each was probed on the real grader on December 23, 2026
(`tools/verify/probe-answer.mjs`; the cases are tests in
`assets/js/lib/math/check-answer.test.mjs`). They are **starting forms**:
the pilot confirms each on its pages and writes its closing sentence into
the brief.

| Row | The keyed answer is | Built as |
|---|---|---|
| `vector` | a vector with unit vectors and a unit ("D = (−5.0 î − 3.0 ĵ) cm", "D = (−20 m) î") | ONE `fillin` keyed in angle brackets with the components at the data's figures and a zero component a bare `0` — `\langle -5.0,-3.0\rangle`, `\langle -20,0\rangle` — under `sig-figs:<n> last-digit:<k>`; the closing names the unit ("Enter the displacement as a vector, in centimeters."); the `answerDisplay` is the book's writing, `$(-5.0\hat{\mathbf{i}} - 3.0\hat{\mathbf{j}})\ \text{cm}$` |
| `magnitude-and-direction` | a magnitude and an angle ("30.8 m, 35.7° west of north"; "5.83 cm, 211°") | one `fillin` per quantity, the magnitude first; the angle's closing pins the reference the source's first print uses ("Enter the angle in degrees, measured west of north."), and where the source prints a bare angle, the section's convention ("Enter the direction angle in degrees, measured counterclockwise from the positive $x$-axis.") |
| `compass-components` | components named by compass direction ("3.8 km east, 3.2 km north") | one `fillin` each, the closing naming which ("Enter the displacement to the east, in kilometers.") |
| `symbolic` | an expression in the stem's own letters | a `fillin` with no `answerForm` unless the stem asks a form; the closing names the letters ("Enter the distance in terms of $v_0$, $a$, and $t$.") |
| `point` | a point with measured coordinates ("$P_1$(2.165 m, 1.250 m)") | one `fillin` per coordinate: a pair is not measured coordinate by coordinate (lint: `sig-figs` on a pair key is refused). Polar coordinates with π ("$A(2\sqrt{5}$ m, $1.647\pi)$") are the pilot's to rule |
| `proof` | "proof" | a `selfcheck` whose model answer is the argument (`calculus.md`, the proof rulings) |

What the grader does with a `vector` item, against `\langle -5.0,-3.0\rangle`
under `sig-figs:2 last-digit:0`:

| Typed | Verdict |
|---|---|
| `<-5.0,-3.0>`, `-5.0i-3.0j`, the same with hats, `-3.0j-5.0i` | correct |
| `<-5,-3>`, `-5i-3j` | form: each component to two significant figures |
| `(-5.0i-3.0j) cm`, `<-5.0,-3.0> cm`, and any SI unit after the vector (`m`, `N`, `m/s^2`, `kg m/s`, `km`) | unit: "enter it without the unit" |
| `(-5.0,-3.0)` | form: parentheses name a point |
| `<-5.0,-3.1>` | incorrect; correct under `last-digit:1`, in either writing |

A zero component is exact: against `\langle -20,0\rangle`, `-20i`, `<-20,0>`,
and `<-20,0.0>` are each correct, and the key is written with a bare `0`
(lint). A measured vector's key is always in angle brackets — a key in
i, j, k cannot declare `sig-figs` (lint) — and `unit-vector-form` beside
the pair holds the response to the unit vectors where the stem asks for
them. **Recommended:** how a vector is typed is said once on a page,
directly above its first vector item, as Calculus Volume 3 does (ruling
178), in this book's writing:
`*To enter a vector, type it with the unit vectors, as in 3i-4j, or list its components between < and >, as in <3,-4>. No hats are needed.*`

**The book's variables run over every real** (`data/grader.json`,
`realVariables`), as the Calculus volumes' do: a velocity or a component
under a radical may be negative.

**Measured answers. Recommended, for the pilot to measure:** the key is what
the data give, to the figures the data give, by Chemistry's rules
(`chemistry.md`, "Numeric keys"; `sig-figs:<n> last-digit:<k>`, "Measured
quantities"). This book's printed answers are looser than Chemistry's — it
prints "667.0 km/h" for a 3000-km trip timed to two figures, and a
component "−10.39" from a 12.0-unit vector — so the count of keys that
differ from the print only in their figures will be large. Chemistry makes
each such key a correction, with a Source note, an erratum, and a
disclosed deviation. Whether Physics does the same, or states the rule once
in the footer and logs an erratum only where the VALUE differs, is Derek's
to decide when the pilot has counted them on 2.1 and 2.2.

## Interactive boxes and simulations

The book's 55 Interactive boxes (13 of them an embedded `<iframe>`) point
at 49 `openstax.org/l/…` addresses. Each was followed on December 23,
2026: 46 land (26 on PhET simulations, 11 on YouTube, 5 on Wolfram
Demonstrations, the rest one each). Three do not answer a script, all in
Chapter 13:

| Section | Address | Result |
|---|---|---|
| 13.4 Satellite Orbits and Energy | `openstax.org/l/21sloandigskysu` | redirects to an `http:` page at `cas.sdss.org` that did not answer |
| 13.7 Einstein’s Theory of Gravity | `openstax.org/l/21galacenter01` | `galacticcenter.astro.ucla.edu/science.html`, 404 |
| 13.7 Einstein’s Theory of Gravity | `openstax.org/l/21galacenter02` | `eventhorizontelescope.org`, 403 (refuses a script; to be opened in a browser) |

The pilot's two (2.1: the vector toolkit at The Physics Classroom and
PhET's Vector Addition) both land. A box is Chemistry's `link-to-learning`
row (`chemistry.md`, feature boxes): `**Interactive**`, the link covering
the noun phrase that names the destination, the source's own address kept;
a simulation is linked, never embedded (the page loads no third-party
frame), and what a learner sees in a simulation is not graded
(`chemistry.md`, "A keyed exercise whose answer comes from a linked
simulation"). An address that no longer lands is disclosed in the footer
and logged as an erratum by Chemistry's rule, from the book's own register,
`data/verification/external-links-physics-1.json`, which
`node tools/build/check-external-links.mjs content/physical-sciences/physics-1 --register data/verification/external-links-physics-1.json`
writes once the first page exists. Each book has its own register: the
writer replaces the file whole, so a shared one would lose the other
book's rows.

## Answers that are a drawing

27 keyed chapter-review answers and 4 Check Your Understanding answers are
a figure: a sketched graph, a free-body diagram, a vector construction.
Chemistry's `drawing` row is the form (`chemistry.md`, "Shape rows": a
`selfcheck` whose model answer shows the source's answer figure with its
description, the rubric naming what the drawing must show). Section 2.1's
Check Your Understanding 2.4 and its Problems 27–31 are the pilot's cases.

## The Chapter Review page

Decided (4, above); built when Chapter 2 closes. What the gate survey of
December 23, 2026 found it needs, so the work is not rediscovered:

- **The map allows one page per module**, and the chapter-level sets share
  a module with the chapter's last section. The source map gets a second
  list — the chapter's review page and the module whose
  `review-additional-problems`, `review-challenge`, and `key-equations` it
  carries — rather than a second page under `sections`
  (`tools/lib/openstax-source.mjs`, `buildSourceMap`; `validate`).
- **A page named `NN-….md` in a chapter folder is a numbered section** to
  the lints (`sectionOfPage`, the description ending, the section links).
  The page takes a name the section pattern does not read
  (**Recommended:** `chapter-review.md`, title "Chapter N Review"), and
  each gate that lists a book's pages is told the type once.
- **The source gates** bind the page's items to the chapter-level classes
  and hold it to every keyed exercise in them
  (`tools/lib/keyed-units.mjs`, `verify-source-keys.mjs`,
  `verify-source-coverage.mjs`, `tools/verify/type-keys.mjs`); until then a
  section page is held to its own classes and the coverage gate counts the
  chapter-level keyed exercises as awaiting the page.
- **Key Equations** is a table of the chapter's numbered equations; the
  per-section `## Key equations` of Chemistry is not used, since this book
  prints them once per chapter.
- **The browser suite** gets the page in its route lists and one axe run.

## The gates

Every tool, lint, and browser test that was scoped to a book by its path
was read and ruled for Physics on December 23, 2026, and each ruling is in
the code, with a test: nothing is parked behind the finished books.
`tools/lib/books.mjs` holds the two physical-sciences books' profiles
(paths, appendix letters, the significant-figures section, the description
ending, the link register) and the helpers a gate takes them from; Physics
2 and 3 are one row each.

**Lints.**

- **The 104 named Chemistry lints** (`tools/lint/chemistry-*.mjs`): 74 run
  on a Physics page and 30 do not — chemical notation and Chemistry's own
  data: reaction orders and arrows, state symbols, orbitals, σ and π,
  formulas, geometry names. `tools/lint/physics-rulings.mjs` holds each
  ruling with its reason, and a test fails when a lint is added to a
  Chemistry registry without one. 33 of the 74 were adapted first: they
  named Chemistry's paths, or refused sound physics.
- **The 88 rules written inline** in `lints-leaks.mjs` and `lints.mjs`: 60
  run on Physics and 28 stay Chemistry's (the formula, equation,
  configuration, cell, and charge text-ins and their closings).
- **What the adapted rules now pass on Physics**, each with a test:
  `$\vec{\mathbf{A}}$` and `$\hat{\mathbf{i}}$` anywhere; an equation or a
  condition in math (`$\sum F_x = 0$`, `$t = 0$`); "to the left", "to the
  right", and the compass words as a closed set of directions; "head to
  tail" in a hint; a display with no plus sign on a positive component;
  the mass *M* and the symbol $a$; N, N·m, rad, km/h, and their spelled
  names in a closing; an `apfigure` where a rule asks for a figure.
- **`tools/lint/physics-specimen.test.mjs`** lints one sound page cut from
  Section 2.1 (`tools/fixtures/physics-specimen.md`) through everything
  `npm run lint` runs, and ten defects planted in it. It is the test that a
  rule stays on and stays quiet on sound physics; the pilot adds to it
  what it finds.
- **Rules the pilot must make, because a lint now asks for them:** a
  direction choice's stem names its directions, in the order of its
  options (`direction-options`); a hint may name vector addition by its
  graphical method but not "add the components" (`hint-names-operation` —
  Derek's to confirm); a lone point label in a figure is italic and "point
  P" is upright (`figure-upright-variable`).

**Source gates.** Until this work every one of them read zero Physics
exercises and would have passed any page.

- `tools/lib/keyed-units.mjs` reads this book: the section classes
  `review-conceptual-questions` and `review-problems`, the chapter-level
  `review-additional-problems` and `review-challenge`, a Check Your
  Understanding (`<note class="check-understanding">`), an answer lettered
  "a. …; b. …" as one unit per part, one value in two units, and a
  magnitude with its direction.
- `verify:source-keys` holds a Physics key to its source answer: a number
  to the figures the key declares, a measured vector component by
  component, and a symbolic key through the real grader. It prints, by
  name, each key it could not compare and each confirmed against one of
  several numbers its closing does not tell apart; **the pilot reads both
  lists.** Swept over the book's 564 single-number answers: every wrong key
  refused, 562 right keys confirmed, 2 refused for pairing with a
  neighbouring exercise.
- `verify:source-coverage` holds a section page to every keyed exercise of
  its own classes and prints, on every run, "Physics 1: 220 keyed
  Additional and Challenge Problem(s) awaiting the Chapter Review page".
  An answer that prints a figure owes a self-check showing it, by
  Chemistry's rule (31 section-level units).
- `verify:source-tables`, `verify:kc-sources`, `verify:ledger`,
  `source:diff`, and `ruling-try` read the book's classes.
- **Limits, for the pilot's checker to cover:** coverage does not ask one
  item per coordinate of a point; an answer with working in it owes one
  item, not one per quantity; vector and symbolic judging is tested on
  fixtures and one real 2.2 vector, not swept.

**Tools.**

- `tools/source/cnxml-preview.py` prints a vector as `\vec{…}`, a unit
  vector as `\hat{…}`, a limit or a sum with its bounds, a struck term as
  `\cancel{…}`, and the address of every link and frame. Before, it printed
  every over-accent as an overline.
- `tools/source/appendix-draft.mjs` drafts a non-Chemistry appendix in
  plain TeX, and the table gate's reader takes the notation
  (`tools/lib/source-tables.mjs`).
- **One link register per book**, written only from that book's own root
  (`check-external-links.mjs` refuses any other pair).
- The browser suite's route lists walk every physical-sciences book.

**Owed, and when.**

| What | When |
|---|---|
| `docs/briefs/physics/` (run recipe; author, checker, and solver briefs) and `tools/source/physics-prep.py`, from Chemistry's and Calculus's | written by the pilot |
| The practice floor in `BOOK_RULES` | after the pilot measures the keyed pool |
| The Chapter Review page type ("The Chapter Review page") | when Chapter 2 closes |
| The appendices' `lookupLetters` in `tools/lib/books.mjs`, and a `TABLE_NOTES` row for Appendix B's footnote mark | when the appendices are authored |
| The axe list in `tests/accessibility.spec.mjs` | with each first page of a type |

## Open, for Derek

Each carries a recommendation; none blocks the pilot.

1. **Figures in a measured key** ("Answer shapes", last paragraph):
   whether a key that differs from the print only in its figure count is a
   per-item correction, as in Chemistry, or one footer rule. **Recommended:
   decide on the pilot's count.**
2. **How a vector is typed**: the line above a page's first vector item
   ("Answer shapes"). **Recommended: as written there.**
3. **Appendix C's constants**: the source's values, or CODATA 2022 as
   Chemistry's Appendix D took (`chemistry.md`, "Appendices").
   **Recommended: CODATA 2022**, one rule for both books, since a key
   computed from a constant must use the value the page prints.
4. **A corrected key whose cause is a wrong sign or direction** has no
   Source-note template (`corrected-key-note-template`). **Recommended: the
   pilot proposes the sentence from its first case.**
5. **A symbol in a text-in stem**, which takes no math: italic *F* or plain
   F. **Recommended: italic, as the body prints it.**
6. **The Chapter Review page's name**: **Recommended: `chapter-review.md`,
   titled "Chapter N Review".**
