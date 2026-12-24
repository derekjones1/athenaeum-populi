# Physics — subject playbook

Scan-stage file, written December 23, 2026, when University Physics
Volume 1 was pinned. No section is authored yet. It records the source, the
one decision already made, what the scan found, and the questions that have
to be answered before the pilot. The authoring rules themselves are not
written: the pilot writes them, and nothing below is a rule unless it says
**Decided**. A line that says **Recommended** is a proposal waiting for
Derek.

`docs/authoring-playbook.md` is the shared core. Physics is the second
physical-sciences book. Its prose, feature boxes, key terms, and measured
answers are shaped like Chemistry 2e's (`docs/subjects/chemistry.md`, which
calls itself the template for the next physical-sciences book), and its
symbolic answers, vectors, and graphs are shaped like the Calculus
volumes' (`docs/subjects/calculus.md` on `docs/subjects/math.md`). Which
rules it takes from each is the pilot's first question.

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

## Open decisions

Each is Derek's to make before or during the pilot. Each carries a
recommendation.

1. **Which exercises reach the page.** **Recommended: Chemistry's rule — a
   graded item needs a source key.** The graded pool is then the 152 Check
   Your Understanding items and the 927 keyed chapter-review exercises; the
   921 unkeyed exercises are omitted, and each footer says how many. A
   section too thin to meet the practice floor is filled as Chemistry's
   are, from the module's glossary and summary and never from an answer the
   author derived (`chemistry.md`, "Added items"); the floor itself stays
   on the `default` profile of `BOOK_RULES` until the pilot measures what
   the pool supports.
2. **Where the chapter-level material goes** — Key Equations, Additional
   Problems, and Challenge Problems (220 keyed problems). **Recommended: a
   Chapter Review page as the last page of each chapter**, which is where
   the book prints them. Putting them on the last section's page, where the
   CNXML happens to keep them, would file a whole chapter's problems under
   one section's objectives. The page is a new page type: the map, the
   validator, and the source gates each learn it, once, when the first
   chapter closes. The alternative that costs nothing is to omit the two
   problem sets, as Calculus omits its chapter reviews; it loses the
   book's hardest keyed problems.
3. **Figures.** **Recommended: Chemistry's rule — every image ships as the
   source's raster through `mediafigure`, with the alt and the extended
   description written from the artwork — and one exception: a graph that a
   graded item reads a value from is drawn spec-first, as the math books'
   are**, so the value a learner reads is the value the key holds. The
   pilot counts how many figures the exception takes.
4. **The appendices.** Exercises send the learner to them for constants,
   conversion factors, and astronomical data. **Recommended: author the
   seven as reference pages before the first chapter that needs one**, as
   Chemistry's are (`chemistry.md`, "Appendices"), and, since all three
   volumes share the modules, derive Physics 2's and Physics 3's from
   Physics 1's as the Calculus volumes derive their shared sections.
5. **Knowledge Checks.** **Recommended: five, one per block of chapters.**
   Unit 1 is too large for one check (79 sections), so its blocks follow
   the content; Unit 2 is one block.

   | Block | Chapters | Sections | Content |
   |---|---|---|---|
   | 1 | 1–4 | 22 | measurement, vectors, and motion in one, two, and three dimensions |
   | 2 | 5–8 | 20 | Newton’s laws and their applications, work, and energy |
   | 3 | 9–11 | 19 | momentum, fixed-axis rotation, and angular momentum |
   | 4 | 12–14 | 18 | static equilibrium, gravitation, and fluids |
   | 5 | 15–17 | 20 | oscillations, waves, and sound |

   The per-section quota, and whether the Additional and Challenge Problems
   feed the checks, are set when block 1 is authored.
6. **The pilot.** **Recommended: Sections 2.1 and 2.2** (Scalars and
   Vectors; Coordinate Systems and Components of a Vector), as Calculus
   Volume 1 piloted its 2.1 and 2.2. They are the first sections with what
   is new in this book — vector notation in the prose, 22 figures of
   vectors, and the answer shapes listed above — and between them they have 7 worked
   examples, 7 Check Your Understanding items, 10 keyed Conceptual
   Questions, and 11 keyed Problems. Chapter 1's forms (unit conversion,
   significant figures, estimates) are the ones Chemistry's Chapter 1
   settled, so it teaches the pilot less and is authored next, with the
   rules written.

## Engine and gate work before the pilot

None of this is done. The pilot cannot hand back a green page without the
first three.

1. **Rule on every gate that is scoped to a book by its path.** 23 tools,
   lints, and browser tests name `physical-sciences/chemistry`, and 45 name
   it or a math path (`grep -rl "physical-sciences/chemistry" tools assets
   layouts tests package.json`, test files aside). Each is
   turned on for Physics, adapted, or recorded as not applying, before the
   pilot's pages are checked; a check is never parked behind the finished
   books.
2. **Vectors in prose and in answers.** The page writes
   $\vec{\mathbf{A}}$ and $\hat{\mathbf{i}}$ as the book prints them; the
   grader reads a vector typed in components or in unit vectors (Calculus
   Volume 3, rulings 178 and after) but has not met one with a unit, or a
   magnitude with a compass direction.
3. **Measured answers.** Chemistry's `sig-figs:<n> last-digit:<k>` fill-in
   is the starting form. Physics keys are looser about significant figures
   than Chemistry's (the source prints "667.0 km/h" for a 3000-km trip timed
   to two figures), so the pilot rules on what the key is when the source's digits
   and the data's digits differ.
4. **Symbolic answers in the stem's own letters** (5.7's "an expression
   for the total distance the body travels in terms of the variables
   indicated"): the math grader reads them; the pilot rules on the stem's
   closing sentence and the letters allowed.
5. **Answers that are a drawing** (27 in the chapter reviews, 4 in Check
   Your Understanding: sketched graphs, free-body diagrams): Chemistry's
   `drawing` rows are the starting form.
6. **The nine embedded simulations and the 39 other Interactive boxes**:
   every one points at an `openstax.org` redirect, to be followed and
   registered as Chemistry's Link to Learning targets are.
7. **The kit**: `docs/briefs/physics/` (run recipe, author, checker, and
   solver briefs) and a prep tool, written by the pilot from Chemistry's
   and Calculus's.
