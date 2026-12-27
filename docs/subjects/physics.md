# Physics — subject playbook

University Physics Volume 1 was pinned on December 23, 2026. This file records
the source, what the scan found, what is **Decided** (Derek's), the authoring
rules, and the state of the gates. The authoring rules were ruled in the
pilot, Sections 2.1 and 2.2, by the parent of that run: a rule here that
carries no mark is one of those, and Derek may change it. A line that says
**Recommended** is a proposal waiting for him, listed under "Open, for Derek";
the pages follow it meanwhile. The pilot's five were decided on December 23,
2026, and the readiness scan's two, the ten of Chapters 2 and 1, and the
thirteen of Chapter 3 on December 24, 2026, and Chapter 4's three on
December 26, 2026; the six of the Chapter 5 run and the six of the Chapter 6
run are open. A chapter is run from `docs/briefs/physics/run.md`.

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
Acoustics`. The lock's `authoringStatus` is `in-progress` since Chapter 2 was
finished (December 24, 2026), and the cover's `authoring_status` copies it.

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
| Embedded simulations (`<iframe>`, all `openstax.org/l/…`, each in an Interactive box) | 9 |

- **Objectives** are in `md:abstract`, the math, Biology, and Chemistry
  shape.
- **Only the odd-numbered exercises are keyed**, as in the printed book's
  Answer Key, and none is multiple choice.
- **Worked examples** have three titled parts: Strategy, Solution, and
  Significance (209, 214, and 201 of the 217).
- **Feature boxes** (`<note class>`), with the names the PDF prints:
  `check-understanding` — "Check Your Understanding" (153);
  `media-2` — "Interactive" (48, 9 of them with an embedded simulation, the
  rest links);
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
   rows this book adds are under "Answer shapes" below, and how a stem
   closes is under "Stems, closings, and displays".
   **The page's typesetting is Chemistry's, not Calculus's**: a sentence's
   comma or period is outside the math span, a display equation ends with
   no period, and a symbol given a value in running text is math with its
   value and unit in prose — "$a$ = −9.8 m/s²", "$\theta$ = 30°" — while an
   equation or a condition is all math: `$\sum F_x = 0$`, `$t = 0$`,
   `$mg = 98\ \text{N}$` (lints, on for this book). **A symbol in a
   text-in stem, which takes no math, is italic — *F*, *v*₀ — as the body
   prints it.**
3. **Keyed only: a graded item needs a source key.** The graded pool is the
   152 Check Your Understanding items and the 927 keyed chapter-review
   exercises; the 921 unkeyed exercises are omitted, and each footer says
   how many. A section too thin for the practice floor is filled as
   Chemistry's are, from the module's glossary and summary and never from an
   answer the author derived (`chemistry.md`, "Added items", and "The
   practice floor and fillers" below).
4. **The chapter-level material is a Chapter Review page, the last page of
   each chapter**, where the book prints it: Key Equations, the keyed
   Additional Problems, and the keyed Challenge Problems (220 keyed problems
   in all). A section page carries its own module's Check Your Understanding
   items, Conceptual Questions, and Problems, and is never held to the
   chapter-level sets its module happens to keep. `verify:source-coverage`
   prints how many chapter-level keyed exercises still await their page.
5. **Figures are the source's rasters through `mediafigure`**, the alt and
   the extended description written from the artwork, as in Chemistry —
   with one exception: **a graph that a graded item reads a value from is
   drawn spec-first** (`apfigure`, as the math books' are), so the value a
   learner reads is the value the key holds. **A figure that gives its data
   as printed labels** — a magnitude beside an arrow, an angle beside its
   arc — **is not such a graph**: nothing is read off a scale, so it stays a
   `mediafigure`. Neither pilot section has an `apfigure`.
6. **The seven appendices are reference pages**, as Chemistry's are
   (`chemistry.md`, "Appendices"), authored on December 24, 2026 under
   `appendices/`, `<letter>-<slug>.md`. Their `_index.md` takes the weight
   `npm run kc -- weights` gives it, one after the last chapter landing on
   disk. All three volumes share the modules, so
   Physics 2's and Physics 3's are derived from Physics 1's, as the Calculus
   volumes derive their shared sections. **Appendix C's constants are CODATA
   2022's**, as Chemistry's Appendix D took them (`chemistry.md`,
   "Appendices"): one rule for both books, since a key computed from a
   constant must use the value the page prints.

   - **No page is typed.** `node tools/source/appendix-draft.mjs --book
     physics-1 --appendix B --groups rows` writes the tables from the CNXML
     and reads the module's `TABLE_NOTES` entry; `npm run
     verify:source-tables` holds every cell and Appendix E's listed formulas
     to the CNXML.
   - **What `TABLE_NOTES` can ask for** (read by `referenceTables` in
     `tools/lib/source-tables.mjs`): `splitHeads` (a bold row inside the body
     opens a second table), `headRow` (the header row is data), `lineTables`
     (lines printed under a bold title are a table), `summaryRows` (rows the
     source gives only in the table's `summary`), `lists` (numbered formulas
     compared one by one).
   - **A correction needs four things:** the `deviations` entry, a `*Source
     note:*` under the table, an erratum with its entry in
     `reconciliation-decisions.json`, and a footer clause.
   - **Row filter** (`lookup: true`, and `lookupLetters` in
     `tools/lib/books.mjs`): A, B, C, D, G. Appendix E is formulas; Appendix F
     is the periodic table.
   - **What applies across disciplines is reused** (decided December 24, 2026,
     Derek). One store holds the CODATA values,
     `data/chemistry/constants.json`; `data/physics/constants.json` holds only
     the rows and the figure counts Physics's source prints, and a row file
     with values of its own is refused. A constant a later book needs is added
     to that store from `tools/fixtures/codata/`. Appendix F shows the site's
     own periodic table and the element table of
     `data/chemistry/elements.json`. After a change to either store: `node
     tools/source/constants-table.mjs --write` (add `--book physics-1`) and
     `node tools/source/elements-table.mjs --write`.
   - **The source's own tables stay the source's:** units, conversion factors,
     astronomical data. No other page of the site holds them.
   - **Appendix D's table stops at Uranus in the print and in the CNXML's
     rows; the page restores the rows for Neptune and Earth's Moon from the
     table's own `summary` text**, with a Source note (erratum 5448). The
     restored numbers agree with the rest of the table.
   - **A cell of Appendix B that does not follow from the table's own entries
     at the printed figures is corrected** (eleven cells; errata 5438 to 5443
     and 5455), each named in the Source note under its table.
7. **Five Knowledge Checks, one per block of chapters.**

   | Block | Chapters | Sections | Content |
   |---|---|---|---|
   | 1 | 1–4 | 22 | measurement, vectors, and motion in one, two, and three dimensions |
   | 2 | 5–8 | 20 | Newton’s laws and their applications, work, and energy |
   | 3 | 9–11 | 19 | momentum, fixed-axis rotation, and angular momentum |
   | 4 | 12–14 | 18 | static equilibrium, gravitation, and fluids |
   | 5 | 15–17 | 20 | oscillations, waves, and sound |

   The quota is Chemistry's — two or three items per section, one
   auto-graded, fill-ins allowed — and the Additional and Challenge
   Problems do not feed the checks (decided December 26, 2026, Derek;
   "Knowledge Checks").
8. **The pilot is Sections 2.1 and 2.2** (Scalars and Vectors; Coordinate
   Systems and Components of a Vector): the first sections with what is new
   in this book — vector notation in the prose, 22 figures of vectors, the
   answer shapes below — with 7 worked examples, 7 Check Your Understanding
   items, 10 keyed Conceptual Questions, and 11 keyed Problems between
   them. Both are authored. Chapter 1 was authored next, with the rules
   written; its forms were not all Chemistry's (five rows of "Answer
   shapes" are its own).

## Answer shapes: the forms ruled on the grader

Chemistry's shape rows (`chemistry.md`, "Shape rows") are taken by name:
`number`, `count`, `closed-set`, `yes-or-no`, `choice-with-reason`,
`name-or-level-per-part`, `two-units`, `several-quantities`,
`quantities-in-one-sentence`, `explanation`, `drawing`, `graph-reading`. The
rows below are this book's own. Each was probed on the real grader
(`tools/verify/probe-answer.mjs`) and stands on a page of Chapter 2 — seven
rows were ruled in the run that finished the chapter, December 24, 2026 — or,
the last seven, of Chapter 1 (five) and Chapter 3 (two), but `function-of-time`, which was ruled from a survey of the book's keyed answers
and stands on Sections 3.2 and 3.6 and the Chapter 3 Review, and `path`, which
stands on Section 4.2.

| Row | The keyed answer is | Built as |
|---|---|---|
| `vector` | a vector with unit vectors and a unit ("D = (−5.0 î − 3.0 ĵ) cm", "D = (−20 m) î") | ONE `fillin` keyed in angle brackets with the components at the data's figures and a zero component a bare `0` — `\langle -5.0,-3.0\rangle`, `\langle -20,0\rangle` — under `sig-figs:<n> last-digit:<k>`; the closing names the unit ("Enter the displacement as a vector, in centimeters."), or the form where the figure gives no unit ("Enter vector $\vec{\mathbf{E}}$ in component form."); the `answerDisplay` is the book's writing, `$(-5.0\hat{\mathbf{i}} - 3.0\hat{\mathbf{j}})\ \text{cm}$`. Components with different figure counts are one `fillin` each ("The figures of a measured key", (d)). **Components whose figure count a plain number cannot show are keyed in powers of ten**, `\langle 1.7\times10^{4},1.0\times10^{4}\rangle`, with a thin space after each power in the display, `$(1.7 \times 10^{4}\,\hat{\mathbf{i}} + 1.0 \times 10^{4}\,\hat{\mathbf{j}})\ \text{m}$`; `17000i+10000j` is `correct` too |
| `vector-along-a-line` | a number times the unit vector of a line ("D = −16 m û", "h = −49 m û") | ONE `fillin` keyed with the signed number; the closing is "Write the displacement as a number of meters times $\hat{\mathbf{u}}$, the unit vector in the positive direction, and enter that number.", the noun and unit the item's; the `answerDisplay` is `$-16\ \text{m}\ \hat{\mathbf{u}}$`. Where the stem also asks the distance, that is its own `fillin`, in the stem's order. Against `-16`, a typed `16` is incorrect, and `-16u` and `-16 m` are the `unit` verdict |
| `magnitude-and-direction` | a magnitude and an angle ("5.83 cm, 211°"; "30.8 m, 35.7° west of north") | one `fillin` per quantity, the magnitude first; the angle's closing pins the reference the source's first print uses, or, for a bare angle, the one the stem's words and the section give ("Stems, closings, and displays"). Under "use a graphical method" the keys are the next row's |
| `graphical-method` | numbers, under a stem that says to use a graphical method, or a ruler and a protractor | "Answers measured on a drawing", below |
| `compass-components` | components named by compass direction ("3.8 km east, 3.2 km north") | one `fillin` each, the closing naming which ("Enter the displacement to the east, in kilometers.") |
| `symbolic` | an expression in the stem's own letters | a `fillin` with no `answerForm` unless the stem asks a form; the closing names the letters and what they stand for where the stem does not ("Enter the distance in terms of $v_0$, $a$, and $t$."; "Enter the maximum magnitude of the resultant in terms of the magnitudes $A$ and $B$."). Where the closing names a unit, a unit typed after the right expression is `unit`; a letter of the key or of the question's math is never read as a unit, so `mg m` against `mg` is `incorrect`, and so is `mg N` where the stem calls a force $N$. **The closing names the unit wherever the stem fixes one** ("Enter the velocity at time $t_0$ in m/s, in terms of $A$, $B$, and $t_0$, with exact coefficients."): without it the right expression typed with its unit is `incorrect`. The display takes no unit where the letters carry their own (3.6's $A$ and $B$). **The item is worked by each method its hint names, each result is probed, and a right form the grader refuses goes in `accept`** (a root of a sum of squares, where the source's form holds an inverse tangent). **An answer the source gives at a named instant is keyed there**, in that instant's letter ($t_0$), though the stem asks for a function. |
| `function-of-time` | a function of time, or of a place | one `fillin` with no `answerForm`. Scalar closing: "Enter the velocity $v(t)$ in m/s, as an expression in $t$." Vector closing: "Enter the velocity $\vec{\mathbf{v}}(t)$ as a vector, in m/s, with its components as expressions in $t$." End the closing with ", with $t$ in seconds" only where the stem does not give the variable's unit ("…, with its components as expressions in $t$, with $t$ in seconds."), never with a sentence about time added to the stem, and add ", with exact coefficients" where a coefficient is a fraction that does not end. The key holds a printed coefficient as printed, an exact result at the datum's figures where its decimal ends and as a fraction where it does not, and a letter as printed. A coefficient that must be rounded is not keyed inside a function: the closing prints the form and each rounded coefficient is its own `fillin` under `sig-figs`. The `answerDisplay` is the function in parentheses with its unit, `$(10t - 12t^2)\ \text{m/s}$`; one term needs no parentheses. A function that stands only in the working of a printed answer is not asked. Where a sine or a cosine, a sign, or a phase is free, the closing prints the form (`$x(t) = A\cos(\omega t)$`), since the grader marks `2\sin(0.52t)` wrong against `2\cos(0.52t)`. An answer given in pieces with one value each (3.6's acceleration) is one number `fillin` per interval, each closing with its interval ("Enter the acceleration between $t$ = 5.0 s and $t$ = 11.0 s in m/s²."). |
| `path` | a path, one coordinate as a function of another ("y = ¾x") | ONE `fillin` with no `answerForm`, closing "Enter the particle's $y$-coordinate as an expression in $x$."; the key holds the exact coefficient, `\frac{3}{4}x`, and `0.75x` and `y=\frac{3}{4}x` are `correct` too; the `answerDisplay` is `$\frac{3}{4}x$`. A sketch of the path that the stem also asks for stands in a `followup`, since the source's drawing prints the equation |
| `point` | a point with measured coordinates ("$P_1$(2.165 m, 1.250 m)") | one `fillin` per coordinate, each naming the point and the axis: a pair is not measured coordinate by coordinate (lint: `sig-figs` on a pair key is refused) |
| `polar-coordinates` | a point's polar coordinates ("$A(2\sqrt{5}$ m, $1.647\pi)$") | one `fillin` per coordinate. The radial coordinate is a measured number in its unit, at the data's figures, whatever radical the source prints. The angle is entered in radians as a decimal, at the figures (c) below gives the angle in degrees, under `sig-figs:<n> last-digit:<k> decimal`: "Enter the angle coordinate of point $A$ in radians, as a decimal, measured counterclockwise from the positive $x$-axis, between 0 and $2\pi$." k is `0`, and `1` **only where the angle rounded in degrees at its own figures converts one unit away**: 296.6° gives 5.177 against the key 5.176, so `1`; 135.0° gives 2.356 exactly, so `0`. The display is the key with its unit, alone (`$5.176\ \text{rad}$`): "(or $1.648\pi$)" would join two unequal numbers. A multiple of π typed there is `form`, so the closing says "as a decimal" |
| `proof` | "proof" | a `selfcheck` whose model answer is the argument (`calculus.md`, the proof rulings), written for the page where the source prints only the word, with a footer clause |
| `vector-product` | a vector product of vectors in the $xy$-plane ("−40.1 k̂", "20,000 k̂") | ONE `fillin` keyed `\langle 0,0,z\rangle` at the data's figures, under the `vector` row's form; closing "Enter the vector product as a vector."; the display is the book's writing (`$-40\hat{\mathbf{k}}$`). The grader takes `-40k`, `<0,0,-40>`, and `-4.0\times10^{1}k` alike, and a grouping comma in a unit-vector component (`20,000k`); a comma inside angle brackets is `form`, with a sentence that says so. The stem carries no "without a comma" sentence |
| `zero-vector` | "0" for a vector (a vector crossed with itself or with a parallel vector) | a `fillin` keyed `\langle 0,0,0\rangle` with `accept="0"` and no `answerForm`: `0`, `0k`, and `<0,0,0>` are each correct. The closing is the `vector-product` row's, and for a velocity the `vector` row's, with the item's noun and unit ("Enter the velocity at $t$ = 0 s as a vector, in m/s.") |
| `unit-vector` | a unit vector ("0.8 î + 0.6 ĵ") | a `fillin` keyed in angle brackets with no `answerForm`, so 0.8, 0.80, and 4/5 all grade correct; closing "Enter the unit vector in component form." Where the stem speaks of a zero third component, the three-component twin is in `accept` |
| `whole-number-vector` | a vector whose data are whole numbers with no unit of measure, or exact by the stem ("−4 î − 6 ĵ") | a `fillin` keyed in angle brackets with NO `answerForm`. Its magnitude, where irrational, is keyed under `simplified-radical` with the closing "Enter the exact magnitude." where the source prints the radical, or at four figures with "…, to four significant figures." where the source prints a decimal; its angle "to the nearest degree" or "to the nearest tenth of a degree", as the source prints it |
| `unevaluated-arctangent` | an angle left as an inverse tangent ("−tan⁻¹(2)") | a `fillin` keyed `-\arctan(2)` with no form; closing "Enter the direction angle as an exact expression with an inverse tangent, measured from the positive $x$-axis, between $-90^\circ$ and $90^\circ$." `\tan^{-1}(-2)` and `-\tan^{-1}(2)` are correct; a decimal of three or more figures is `form` |
| `polar-pair-in-letters` | polar coordinates in the stem's letters ("(r, π − φ)") | ONE `fillin` per part keyed as the source's pair, no form, with the whole-turn twin in `accept` (`(2r,\varphi-\pi)` beside `(2r,\varphi+\pi)`); closing "Enter the polar coordinates as a pair, the radial coordinate first." `180^\circ-\varphi` is taken for `\pi-\varphi` |
| `either-of-two-vectors` | two vectors joined by "or" | a `fillin` keyed with the first under the `vector` row's form, the second in `accept`; closing "Enter one such vector in component form."; the display names both. A response in parentheses is told that parentheses name a point |
| `order-of-magnitude` | a power of ten alone ("10²", "10⁵¹ molecules", "10⁹ m") | ONE `fillin` keyed as the bare power, `10^{2}`, under `sig-figs:1 last-digit:0`, the display the power with the item's noun. A pure number closes "…, and enter the number as a power of ten."; a quantity, "Enter the distance in meters, as a power of ten." No one-figure value in `accept`. **Every datum is pinned** in the stem or its closing — a printed value in parentheses, or the row of the table of orders of magnitude named — **and so is the rounding route** where the two give different powers ("Round each quantity to its order of magnitude first, then…"; "round only the final number…"). `10^2`, `100`, `1\times10^2` are correct; an unrounded estimate that rounds to the key's power is `form`, told to round to its order of magnitude; a first factor of 3.16 rounds down and 3.17 up |
| `dimension` | a dimension ("LT⁻¹", "ML²T⁻²") | a `fillin` with no `answerForm`, keyed in bare capitals, `LT^{-1}`, display `$\text{LT}^{-1}$`; closing "Enter the dimension of $v$ as a product of powers of L, M, and T." — never "or as 1". Above the page's first such item, once: `*To enter a dimension, type capital letters with their powers, as in ML^-3 or M/L^3. A dimensionless quantity has dimension 1.*` — an example that is no item's key. A dimensionless answer is keyed `L^{0}` with `accept="1"`. `L/T` and `T^{-1}L` are correct; a lower-case answer is told to use capitals. "Is the equation dimensionally consistent?" is a `multiplechoice` of Yes and No per part, each stem printing its own equation |
| `prefixed-quantity` | a quantity restated with a metric prefix ("957 ks") | a `textin` closing "Enter the name of the prefix." keyed with the name (`kilo`), then in a `followup` a `fillin` closing "Enter the time in kiloseconds." **A prefix's or a unit's symbol is never a `textin` key or `accept`** (the text grader folds case: m and M, p and P). A symbol or a unit name typed for the prefix is told "Enter the name of the prefix alone." |
| `one-figure-percent` | a percent uncertainty, or an uncertainty, of one figure ("1%", "±2 mm Hg") | a `fillin` under `sig-figs:1 last-digit:0` closing "Enter the percent uncertainty as a number, without the percent sign, to one significant figure." — the figure count is said, the one place this book says it, because the section teaches that an uncertainty has one (decided December 24, 2026, Derek: without it 1.6 for 2 is refused with no reason a learner could find). A response that combines percents as a root of squares (5 for the keyed 7, Section 1.6) is `incorrect`, with the hint to the section's rule of adding them: the book never teaches the root of squares (decided December 24, 2026, Derek). A print of more figures for the same value ("1.00%") is figures only. Where a rounded intermediate gives another key, the closing says which to use |
| `dimension-and-unit` | a dimension and its SI unit, per part | the `dimension` fill-in, then a `multiplechoice` of the exercise's own units, the options in one order on every part, each asking once ("What is the SI unit of …?"). A question that asks only the units of letters is the choice alone, one per letter ("What is the unit of $A$?") |
| `multiple-of-g` | an acceleration as a multiple of $g$ ("11.1g") | ONE `fillin` keyed with the bare number under `sig-figs:<n> last-digit:0`, closing "Enter the average acceleration in multiples of $g$."; the display is `$11.1g$`. `11.1g` typed is `unit`; the value in m/s² is `incorrect`, with a sentence that says a multiple of g is asked. A stem that also names m/s² where the source answers only in $g$ is asked in $g$ alone, and the footer says so |
| `sorted-times` | lettered times of a graph listed by the sign of a quantity there ("e, h"; "i, j, k, l") | ONE `sortbins` for the parts together, the bins the signs, the labels the graph's bare letters in its order; the question ends "Sort each lettered time by the sign of the acceleration there." **A sort that leaves out a part says so in its question** ("The time labeled d is left out."), not in the footer alone |

What the grader does with a `vector` item, against `\langle -5.0,-3.0\rangle`
under `sig-figs:2 last-digit:0`:

| Typed | Verdict |
|---|---|
| `<-5.0,-3.0>`, `-5.0i-3.0j`, the same with hats, `-3.0j-5.0i` | correct |
| `<-5,-3>`, `-5i-3j` | form: each component to two significant figures |
| `<-5.04,-3.00>`, `-5.04i-3.00j` | form: round to two significant figures |
| `(-5.0i-3.0j) cm`, `<-5.0,-3.0> cm`, and any SI unit after the vector (`m`, `N`, `m/s^2`, `kg m/s`, `km`) | unit: "enter it without the unit" |
| `(-5.0,-3.0)` | form: parentheses name a point |
| `<-5.0,-3.1>` | incorrect; correct under `last-digit:1`, in either writing |

A zero component is exact: against `\langle -20,0\rangle`, `-20i`, `<-20,0>`,
and `<-20,0.0>` are each correct, and the key is written with a bare `0`
(lint). **A zero third component is part of the answer** (`math.md`, "The
dimension is part of the answer"): `<81,0,0>` is `incorrect` against
`\langle 81,0\rangle`, and where both lengths are right the other one is in
`accept` (the `unit-vector` row). A measured vector's key is always in angle
brackets — a key in
i, j, k cannot declare `sig-figs` (lint) — and `unit-vector-form` beside
the pair holds the response to the unit vectors where the stem asks for
them. **Decided December 23, 2026 (Derek):** how a vector is typed is
said once on a page, directly above its first vector item, as Calculus
Volume 3 does (ruling 178), in this book's writing:
`*To enter a vector, type it with the unit vectors, as in 3i-4j, or list its components between < and >, as in <3,-4>. No hats are needed.*`

**What the grader does with a `function-of-time` item:**

The closing must name the unit in its "Enter …" sentence. Without that the
grader gives no unit reading, and `(10-4t) m/s` is `incorrect`.

| Typed | Key | Verdict |
|---|---|---|
| `10-4t`, `10.0-4.00t`, `2(5-2t)`, `v(t)=10-4t` | `10-4t` | `correct` (a coefficient's figures are not marked) |
| `(10-4t) m/s`, `10-4t m/s`, `(10-4t) kg` | `10-4t` | `unit` (any SI unit, right or wrong, as after a number) |
| `(10-5t) m/s`, `10m/s-4tm/s^2` | `10-4t` | `incorrect` |
| `-6t m/s`, `(-6 m/s^2)t` | `-6t` | `unit` (a coefficient in parentheses may carry its own unit; not in a vector) |
| `1.67t^3` | `\frac{5}{3}t^{3}` | `incorrect` (so the closing says "with exact coefficients") |
| `8ti+6t^2k` | `\langle 8.0t,0,6.0t^{2}\rangle` | `correct` |
| `(8ti+6t^2k) m/s` | the same | `unit` |
| `8ti+6t^2k m/s`, typed without parentheses | the same | `incorrect` (the field sweeps the last term into the slash's fraction, and shows it) |
| `(4.0i+3.0j+5.0k)t` | `\langle 4.0t,3.0t,5.0t\rangle` | `form` |
| `(4.0i+3.0j+5.0k)t m` | the same | `incorrect` |

**The book's variables run over every real** (`data/grader.json`,
`realVariables`), as the Calculus volumes' do: a velocity or a component
under a radical may be negative.

### Answers measured on a drawing

The `graphical-method` row. **The key is computed from the data, never taken
from the source's print, and rounded to the place a careful construction
gives.** Two significant figures is no measure of that: it is 10 km on the
delivery driver's 134 km and 0.1 km on the castaway's 7.3 km.

- **A length is keyed to two significant figures, or to three where its
  first digit is 1; an angle to the whole degree.** The closing names the
  PLACE, never a count of figures: "Enter the distance in meters, to the
  nearest meter."; "…, to the nearest tenth of a kilometer."; "Enter the
  angle in degrees, to the nearest degree, measured west of north."
- **The form is `sig-figs:<n> last-digit:<k> drawn`**, n the key's own digits
  (36° is 2, 291° is 3). **k is `1`, and `2` on a three-figure length and on
  every item of a construction that chains more than four vectors.** This was
  set by simulating drawings, every length within 0.5 mm and every angle
  within 0.5°. Of the seven-leg construction's drawings 7 percent missed the
  distance and 4 percent the angle under `1`, and under `2` almost none; the
  angles and two-figure lengths of the shorter ones almost never missed `1`;
  the 134-km length ranged from 132 to 136. A construction unlike these is
  simulated again before it is keyed. **An item that refuses more than about
  1 percent of careful drawings, within those same limits, is reported to the
  parent, who widens `last-digit` or the place** (ruled in the pilot).
- **`drawn` is what tells the grader the number was measured.** A near miss
  is told to check the scale and each angle and to measure again, not to
  carry digits or look at a table; a response with fewer figures is graded by
  its value (40 typed for 36 is wrong, not "right as far as it goes"); one
  with more figures that rounds into the allowance is told to round to the
  place the question names. The token stands on no other kind of item.
- **A stem's own number retyped at the key's figures is probed**, not only as
  the stem prints it: under a two-figure key of 14 the stem's 13.0-km leg
  typed as `13` graded correct; that length is keyed 14.3.
- **The hint may name the construction** (tail to head, the parallelogram)
  and the right triangle to draw, never the components.
- **The figure is measured before the learner is sent to it.** An arrow that
  is not drawn to its labels takes the Source note under "Figures" below, and
  the hint says to draw from the printed values, not to trace.

### Several questions in one stem

- **Separate question sentences are divided**: one item per question, in the
  source's order, each keeping the givens and its own question (the trapper's
  east, north, and extra distance). A rounding instruction stays on the item
  it is about.
- **One sentence that asks several quantities is repeated whole on each
  item**, which closes with the one it asks ("How far are you from your
  starting point and what is the compass direction of …?").
- **A list answer pairs the nth question with the nth reply** ("parallel,
  sum of magnitudes, antiparallel, zero"), and each reply takes its own
  shape: yes or no is a `multiplechoice`; a choice between two things the
  stem names is a `multiplechoice` of those two, in its order; a word the
  stem does not offer is a `multiplechoice` whose options are the exercise's
  own replies of that kind, the same list on each such item, with a closing
  question that names them ("Are the two vectors parallel or antiparallel?");
  a magnitude in letters is `symbolic`; "what can you say about …" is one
  `selfcheck` with the stem whole.
- **Lettered parts that are each a choice with its reason** (the motorboats,
  equal or not equal) are one `multiplechoice` per part, then ONE
  `selfcheck` after the last, with the stem and the source's answer whole:
  last, so its reveal hands over no key.
- **A question that, by being asked, gives away the answer of the item above
  it stands in a `followup`** directly after that item: "Can this
  displacement be zero?" after the runner's net displacement; "Give an
  example of a nonzero vector that has a component of zero" after the yes or
  no it answers. A later item whose answer only repeats an earlier one (49
  after −49) is not that and stands in the open. The footer names nothing
  the follow-up hides.
- **A `selfcheck` that repeats the stem of the choice above it closes "Give
  the reason for your answer."**, its last sentence, word for word (lint: no
  other added sentence passes), and the footer names it. **A rubric grades only
  what its stem asks**, and without that sentence the stem asks no reason.
- **A part that points back ("at these times", "at this same time") keeps the
  source's words and has the values after them**: without the words the item
  pairs with its sibling part at the source gate.
- **A stem that asks for the working** ("show your steps", "discuss how you
  chose the equation") takes, after its fill-in, a `selfcheck` in a
  `followup` with the stem whole and the source's working completed. A
  working value no question asks has no item ("The gates", the register).
- **Where the stem says "Explain" and the source's answer explains nothing,
  the explanation is not asked** ("Decided", 3): "Explain." is left out, and
  the footer says so once. No `selfcheck` is written whose model answer
  would be a bare "No, yes."

### Stems, closings, and displays

- **A closing has one order: quantity, unit, place or form, reference,
  range.** "Enter the direction angle in degrees, measured counterclockwise
  from the positive $x$-axis, between $0^\circ$ and $360^\circ$."
- **A quotient or product unit in a closing is its symbol** — "in m/s", "in
  m/s²", "in km/h" — and one named unit is spelled out (lint: "<unit> per
  <unit>").
- **The positive direction of a signed answer is said one way: "with upward as
  the positive direction"** (lint: "as positive" in any other wording).
- **A downward velocity the source prints positive is asked as a size: "Enter
  the magnitude of the velocity in m/s."** No Source note; the footer says
  that the source's answer prints no direction (Derek, December 24, 2026).
- **A reading that makes an item solvable goes in its stem, not in a note
  after it**, as a sentence after the source's own: which kilometer took
  which time (Review Problem 91), which passing of the window the 1.30 s ends
  at (Problem 101). A Source note then says what is wrong and that the
  sentence was added. **A stem that places no point is one of these** ("12.5 cm
  from the center" of a circle of radius 25.0 cm): the added sentence states the
  reading the source's answer needs, and the hint says which length to use,
  without its number.
- **Data taken from a table or an example of the page stand in parentheses
  after the source's words**, the place named in words and not linked, since a
  Markdown table has no `id`. From a table, the row: "(Use the coefficient of
  static friction for rubber on dry concrete in the table of approximate
  coefficients above.)" From an example, the datum: "(The man’s mass in the
  example above is 75.0 kg.)"
- **An angle's reference is one the section has.** A compass problem says
  "measured north of east"; a section with an $x$-axis, "measured
  counterclockwise from the positive $x$-axis"; Section 2.1, which has no
  axes, "measured counterclockwise from the horizontal direction, as the
  angles in the figure are". A keyed angle past 180° also takes its range. **An
  item whose stem names no angle closes with what the angle is of** ("Enter
  the direction in which the boat is aimed as an angle in degrees, measured
  west of north.").
- **An angle's degree in a question string is math** (`$45.0^\circ$`)
  (lint); body prose keeps the plain sign (45.0°), and a temperature is prose
  in both (−5 °C). A compound unit the source prints closed up ("0°C") stays
  as printed (decided December 24, 2026, Derek).
- **An `answerDisplay` is the value with its unit, alone** — no "$D$ =", no
  second form after "or" — with the direction words a compass angle needs
  (`$36^\circ$ west of north`). **It never shows a later part's key**: where
  the source's expression holds one, the display is an equal form that does
  not, the key stays the source's, and the footer says that an equal form is
  displayed.
- **The unit of an inline vector equation is outside the math in a question
  stem (`$\vec{\mathbf{F}}_1 = 18\hat{\mathbf{i}}$ N`) and inside it in body
  text and a model answer (`18\hat{\mathbf{i}}\ \text{N}$`)**; in both, a sum
  of components is in parentheses before its unit.
- **A vector item with two axes names them in a sentence of its own before
  the closing**, where the source names one or none: "Take the positive
  $x$-axis to the east and the positive $y$-axis to the north." An item with
  one axis may name it in the closing.
- **A fraction the source prints both ways ("0.40 or 40%") closes "Enter the
  fraction as a decimal."**: `40%` typed there is `form`, told to write it as a
  decimal, and `40` is `incorrect` (open).
- **A datum only the figure gives is not added to the stem**: the item says
  "the figure above" and stands under it, and the alt states the label (the
  trapper's 40°). **A Practice or Chapter Review item directly under a stem
  figure names it**, whether or not it needs a datum from it ("shown in the
  figure above") (lint).
- **A misprint of the source corrected in a stem** (a stray word dropped, a
  missing one supplied) takes a Source note after the item, a footer clause,
  and an erratum: "*Source note:* the stem of the item above leaves out one
  word that the source prints by mistake."
- **"Answers may vary" with no sample**: the model answer is a sentence
  saying what a good answer contains, then the source's words; the rubric is
  that sentence's clauses.
- **An exact zero is a count**: `0` under `whole-number`, its display with
  the unit (`$0\ \text{m}$`).
- **The bar of an average is `\overline`**: `$\overline{v}$` (lint: `\bar`).
- **A function's value is whole in math**: `$x(1.0\ \text{s})$`, never
  `$x$(1.0 s)`.
- **A lettered time or point of a graph is upright, `$t_\text{a}$`**, all
  letters alike (lint: an italic `f` or `i` only).
- **A display that a phone (390 px) cuts so that the part in view reads as
  complete is broken into rows**, the result on its own row ("= −44." with
  the rest out of sight): a result without its unit, a denominator without its
  square, a vector without its last component. A row visibly cut in mid-symbol
  scrolls and stays. **The exception is a model answer's source equation that
  `verify:source-keys` no longer reads as the source's once it is broken**: it
  stays on one row (4.5's Problem 69 (b); decided December 26, 2026).
- **A hint that sends the learner to the direction-angle rule adds "and give
  the angle in the range the question names"**, since the body teaches a
  negative angle in the fourth quadrant.
- **An item that needs $g$ and prints no value of it gains one sentence before
  its closing** ("The value of $g$").

## The figures of a measured key

**The key is what the data give, to the figures the data give**, by
Chemistry's rules (`chemistry.md`, "Numeric keys"; "Measured quantities"), a
whole-number datum counting every printed digit (40 km is two figures).
Chemistry has no rule for an angle, a root of squares, or an arctangent, so
this book adds four:

- **(a) A stated angle counts its printed figures as a factor does**: 40° is
  two figures, 45.0° three. A compass word (north, northeast) and an angle
  written with π are exact. The angle is counted as the stem states it, never
  converted: 23° west of south is two figures, though 247° has three.
- **(b) A magnitude found from components keeps the last place of its least
  precise component**, as a sum does, since an error in a component never
  grows in the magnitude: legs of 6.0 km and 13.0 km give 14.3 km; components
  of 15.0, 31.7, and 2.5 m/s give 35.2 m/s.
- **(c) An angle from an arctangent**: the acute angle to the nearer axis
  takes the figures of the ratio; an added or subtracted 90°, 180°, or 360°
  is exact, so the last place carries (31.0° gives 211.0°).
- **(d) A vector's components are each counted from their own data.** Where
  the counts agree the vector is one item; where they differ it is one
  `fillin` per component, since `sig-figs:<n>` takes one n.
- **(c), the inverse cosine.** An angle found from a scalar product is read
  the same way: the acute angle to the nearer of 0°, 90°, or 180° takes the
  figures of the cosine, and a subtraction from 180° is exact. Three-figure
  components give 131.9°; two-figure components give 64°, 151°, 77°.
- **(e) Two figures at least (decided December 24, 2026, Derek).** Where strict counting of a subtraction that nearly
  cancels, or of a one-figure angle, would leave a key ONE significant
  figure, the key keeps two: −1.3 where the components' places give −1, −34
  km where a 5° climb gives −3 × 10¹. The one-figure answer typed is `form`,
  never `incorrect`. The blind solver counted each of these keys at one
  figure and flagged it; the footer's figures clause covers them. **So does a
  one-figure datum beside two-figure data** ($t$ = 5 s with 30 m/s gives 180
  m/s; a 0.3-m jump gives 0.49 s) (Derek, December 24, 2026).
- **(e), the exception: a measured key whose data give one figure and whose
  unrounded value is a whole number of one digit takes
  `answerForm="decimal"`** — −1 km from 3 km and 2 km, 2 m/s
  from $10 - 4t$ at 2 s — so that `-6` and `-6.0` are both correct, `-3-3` is
  `form`, and `-6 m/s` is `unit`. Its display is the bare digit with the unit
  (`$6\ \text{min}$`), never "6.0". `sig-figs:1` refuses the honest `-6.0`, and
  `whole-number` stays for counts (Derek, December 24, 2026).
- **A tie, and a value that rounds twice across a boundary, are keyed under
  `last-digit:0` with the other rounding in `accept`**: 525 is `530` with
  `accept="520"`, −8.225 is `-8.23` with `-8.22`, 0.4949 is `0.49` with `0.50`
  (0.495 on the way), 59.47 is `59` with `60`. Without the member the value at
  one more figure is `incorrect`: 0.495, and the source's own 59.5. Never
  `last-digit:1`: it takes 540 too.
- **A scalar whole-number key whose zeros hide its count is plain, `300` under
  `sig-figs:2`** (`chemistry.md`, "Numeric keys"); a vector's components of
  that kind are in powers of ten (the `vector` row).
- **A printed negative angle is keyed negative.** Where the source prints a
  direction as a negative angle (−63.5°), the key is that angle and the
  closing gives its range ("measured counterclockwise from the positive
  $x$-axis, between $-180^\circ$ and $180^\circ$"): the source gate holds a
  key to the print's sign.
- **`last-digit:1` is never set on a vector.** It would loosen every
  component, and a response wrong in one component by a unit in the last
  place would pass. Where one component needs an allowance or stands at a
  tie, the vector is one `fillin` per component and only that component takes
  its `last-digit:1` or its `accept`.

`last-digit` is `0` where every datum is in the stem or the figure, **and where
the stem's parenthesis names the row of the page's own table that holds it**, in
place of Chemistry's `1`: the row named is the one value to use. **A key that
corrects the source is `last-digit:0` too, and where the source's print,
rounded to the key's figures, is ONE unit of the last figure away, that
rounded print is its `accept`**, so that the source's print is still right,
once it is seen to grade so. Never `last-digit:1`, which also passes the
neighbour on the far side: 4.3's Problem 59 (a) is `15` with `accept="16"`,
and 14 is a wrong method's answer. A print two or more units away has no
`accept`. `polar-coordinates` and `graphical-method` have their own rules
above. Every corrected key of the book has this form (lint:
`corrected-key-last-digit`; Derek, December 26, 2026, when the five keys of
Chapters 2 and 3 that predated it were converted), and Chemistry's
corrected keys whose numbers are all in the stem have it too
(`chemistry.md`, "A key the source's own arithmetic misrounds").

**Before a key is ruled a correction, the print is compared with the key
rounded to the print's own figures**: 150 kg printed for 154 is a difference of
figures only.

**A key that differs from the print only in its figures is not a correction
(decided December 23, 2026, Derek):** it takes no Source note, no erratum, and
no `DISCLOSED_DEVIATIONS` entry, and the footer carries one clause for them
all. Chemistry's per-item note would have stood on about one key in three:
of the pilot's 43 measured keys, 13 differ from the print only in figures and
2 in value. There are two clauses, word for word:

| The page has | The clause |
|---|---|
| a key that differs from the print only in its figures and is not `drawn` | "answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers" |
| a `drawn` key | "the answers to the exercises that call for a graphical method are given to the place that a careful drawing supports, which each question names, so some differ in their last digits from the source’s printed answers" |

Each stands on a page with such a key and on no other: Section 2.1 carries
only the second, Section 2.2 only the first. A key that differs in VALUE is a
correction, with all three (`chemistry.md`, "Source defects and Source
notes").

**A corrected key whose fault is a wrong sign or direction takes the same
note as any other (decided December 23, 2026, Derek):** "*Source note:* the
answer graded here is not the one the source prints for the displacement; the
source’s value does not follow from the stem’s data." It names the quantity
and, after that name, never says "sign", "direction", "opposite", or
"reversed": any of them hands over the answer, the printed magnitude turned
around. The erratum holds what is wrong (lint, in
`corrected-key-note-template`; no case yet).

**A response at fewer figures than the key is `form`, also where the stem's
own wording invites it (decided December 24, 2026, Derek):** 360 for the key
361 yd, from a learner who reads "about a 100 yd" as one figure, is told to
round to three significant figures, by Chemistry's rulings of November 24–25,
2026. **The source's shorter print gets no `accept`**: an accepted 0.40 beside
the key 0.403 is still `form` under `sig-figs:3`, and 0.400 is then `correct`.

**A worked example keeps the source's figures**: its numbers are
transcription. So an example can show 43.3 m where a like item takes two
figures; the grader's `form` verdict tells the learner who copies it ("That
value is right — now round it to 2 significant figures."), and nothing is
marked wrong. **The page prints no sentence about this (decided December 23,
2026, Derek):** the closing of each item, the verdict, and the footer's clause
carry it.

### The value of $g$

**Decided December 24, 2026 (Derek).** The source prints 9.8, 9.80, and 9.81
m/s². A learner is told which to use, or gets another third digit and is told
only that the answer is wrong.

- **An item whose key needs $g$ and whose stem prints no value gains the
  sentence `Use $g$ = 9.80 m/s².`**, word for word (lint). The stem includes
  its figure and whatever the item repeats from an earlier part. The value
  counts three figures, and `last-digit` stays `0`.
- **It stands after the stem's last source sentence and before "Enter …"**,
  since a datum comes before the ask. On a `multiplechoice`, a `textin`, or a
  `selfcheck` it is the stem's last sentence. A `textin` takes no math, so
  there it is `Use *g* = 9.80 m/s².`
- **A stem that prints its own value keeps it, at its own figures**, and takes
  no sentence (lint). A stem that gives another world's value and also needs
  Earth's takes it (15.6's pendulum, taken from Earth to the Moon).
- **An item that asks for $g$, or whose key is 9.8 or 9.80 in any unit or
  sign, takes no sentence** (lint): the sentence would print the key. Such an
  item is reported to the parent.
- **The key is computed with 9.80**, whatever value the source's working used.
- Worked examples and body text keep the value the source prints, and Section
  3.5's sentence is transcribed as printed.
- **$g$ is a magnitude and stays positive**; the sign written in front of it
  gives the direction. A body sentence that calls $g$ negative is corrected,
  with a Source note (3.5's problem-solving strategy).
- **The Moon's $g$ is printed four ways in this book**: 1.67 m/s² in 3.5
  (m58286), 1.62 and 1.67 in 5.4 (m58298), 1.6 in the text and 1.62 in an
  answer of 13.2 (m58346), and 1.63 in 15.6 (m58366). NASA gives 1.62. An item
  keeps the value its stem prints; 1.67 in a body sentence or a caption stays
  as printed, with Section 3.5's note. The values readings of Chapters 5, 13,
  and 15 list each.
- **A print the source worked with 9.81 is not a correction**: a key that
  differs from it in the last digit for that reason alone takes no Source note
  and no erratum. No case is known: the keyed solutions that show their
  working use 9.8 or 9.80, which are one value. The values reading lists any
  it meets, and `verify:source-keys` is taught the case then, with a register
  as Chemistry's `data-differs` has.

## Worked examples and body claims

- **An example prints the parts the source titles and no others**: six of
  Chapter 2's first seven examples have no Significance, and none is
  supplied. An example's figure may stand between its
  problem and its Strategy, as in the source.
- **A boxed equation (`equation-callout`) is an `equationbox`** (decided
  December 23, 2026, Derek): `{{< equationbox >}}`, the `$$…$$` display, and
  `{{< /equationbox >}}`, also where the box stands in mid-sentence. It has
  the info callout's ground and no icon, and it holds displays and nothing
  else — one, or the few the source boxes together (2 of the book's 213 hold
  more than one: 4.2's two, 15.1's six). A boxed law or definition with a
  title is a `titledbox` (next). Both ways are a lint: a callout holding only displays
  is refused, and so is a box holding anything else.
- **A titled law or definition (a `<note>` with no class and a `<title>`) is a
  `titledbox`** (decided December 24, 2026, Derek):
  `{{< titledbox title="Newton’s Second Law of Motion" >}}`, the note's
  paragraphs and displays as the source orders them, and
  `{{< /titledbox >}}`. It is the equation box with the title in bold on its
  first line, and no icon. The title is the source's, word for word, with no
  bold marks and no added period; a letter that is a symbol is math
  ("Summary of Kinematic Equations (constant $a$)"). The body does not print
  the title again. The title is not a heading, so the table of contents does
  not list it. The book has 52: 42 hold a paragraph and a display, 9 are prose
  only, and one (3.4) is displays only; none holds a figure, a list, a table,
  or an exercise. **Interactive and Problem-Solving Strategy boxes and the
  objectives stay info callouts** (lint, both ways).
- **A computed number that is wrong at the source's own figure count is
  corrected, with a Source note after the example** that gives the arithmetic
  (the silver coin's 20.0 cos 20° = 18.8 m, printed 18.9). **An example
  carries its digits, in every section**: a result is printed rounded where it
  is found, a later step that uses it prints it there with the digits carried
  (`chemistry.md`, "Numeric keys"), and a result that moves when they are
  carried is corrected, never only reported. Carried digits take their Source
  note; **a printed intermediate that is right at its own figures (29 N for
  28.5 N) takes no erratum**.
- **A number the example READS from the source's own drawing stays**, in the
  text and in the alt, with a Source note giving what the data give: Section
  2.1's R = 5.8 cm at about 0° is read from a drawing that sets one vector
  steeper than its label, and the data give 5.9 cm at about −8°.
- **A table of typical values is computed row by row.** A cell that does not
  follow from its own row's physics is corrected, with a Source note under the
  table and a `SECTION_TABLE_NOTES` deviation
  (`tools/verify/verify-source-tables.mjs`): 4.4's geosynchronous satellite,
  0.224 m/s² for the printed 0.233. A cell that is a claim about the world
  keeps the source's value, and the note cites an authority.
- **A false rule in the body, a Significance or a Summary point included, is
  corrected in the fewest words, with a Source note after the paragraph** that
  says what the source prints and hands over
  no key. Section 2.1 gives the difference of two antiparallel vectors the
  magnitude $|A - B|$; that is the difference of parallel ones, and the note
  is silent on sums, since an item asks for the smallest resultant.
- **A loose sentence keeps the source's words and takes a Source note saying
  what is missing**, directly after its block ("a vector’s magnitude can also
  be zero"), under the same test against every key. Loose points of a Summary
  share ONE note, under the list.
- **A cross-reference that credits another section with a result ("we showed in
  Section X") is opened before it is made a link.** Where that section does not
  hold the result, the sentence names the place that does, with a Source note
  (4.4 credits Section 4.1 with a result of its own).
- **A Source note that corrects a paragraph stands after that paragraph, and
  where a figure comes between, it opens by naming what it corrects** ("The
  paragraph above the photograph says that…"): under a figure a bare note
  reads as a correction of the caption (three notes of Sections 1.1 and 1.2).
- **A Source note about a model answer stands inside it, after the source's
  words; a note about a stem stands outside, after the item** (lint: a note
  after a `selfcheck` or a `followup` that speaks of its answer). This
  replaces `chemistry.md`'s place for it: outside, it is read before the item
  is answered, or while its `followup` is still hidden. No note tells an
  unanswered item's answer or its knowns, a neighbouring item's included, nor
  prints ten times or a tenth of a key. **`verify:source-keys` reads a model
  answer without the note inside it, and the source's answer must then stand
  whole.** A note that only comments on that answer (what it leaves out, where
  it holds, what its drawing gets wrong) needs its erratum and no line. A note
  that says the page added to the answer or changed it ("… is added here")
  needs the erratum and a `solution` line in `DISCLOSED_DEVIATIONS` (gate).
- **A value in a `followup`'s model answer that the exercise's own fill-in
  keys is printed at the key's figures**, or followed by "(173 m to three
  significant figures)" (lint).
- **A stem that prints one speed in two units that do not agree keeps both**;
  the key is worked from the SI value, and a Source note says that the two are
  not the same speed and which one the graded answer uses (3.4's 26.8 m/s and
  100 km/h).
- **A worked order-of-magnitude estimate keeps the source's rounded steps
  (decided December 24, 2026, Derek)** (Example 1.6): rounding at each step is the method the section teaches, so
  `chemistry.md`'s rule against carrying a rounded value is not applied to it.
  An item on such an estimate pins which route it takes (the
  `order-of-magnitude` row).
- **A statement about the world that the claim pass finds false or dated is
  kept in the source's words with a Source note that gives the fact and links
  its authority** (the Whirlpool Galaxy's distance, the 2019 kilogram, the
  degree Celsius and the liter beside the SI), and the note prints no number
  an item asks for. **A note that corrects a constant also gives the number the
  text computes from it, as the corrected constant makes it** (5.4: the Moon's
  1.62 m/s², and the 8.1 N that the 5.0-kg object then weighs).

## The practice floor and fillers

The floor is the `default` profile of `BOOK_RULES`: two items per objective
group and five per section, each group with one that is auto-graded. The pilot
met it with keyed items and fillers under `chemistry.md`, "Added items". Three
of the two sections' eleven objectives had no keyed end-of-section exercise —
two in 2.1, one in 2.2 — and a third in 2.1 had one item; five fillers in 2.1
and two in 2.2 filled them.

- **The keyed items per objective group are counted before any filler is
  written**, and an objective a keyed exercise serves as well as its own is
  looked at first: Problem 39 stands under the direction angle, its first
  step.
- **An objective that contrasts two kinds is filled with a choice between the
  two that quotes or describes one case** (vector equation or scalar
  equation), never a cloze on one half of the pair.
- **A cloze's everyday synonyms are tried on the grader before it is kept**
  (Chapter 1, December 24, 2026): a sound one goes in `accept` ("way" for
  "direction"; "guesstimate" where another section prints it for the key), and
  where the stem itself prints the synonym, another sentence is chosen. A
  section with no keyed exercise (Section 1.7) is filled this way, one item
  per objective at least.
- **A numeric filler asks for a number the page prints nowhere**: a filler on
  the data of a worked example hands over its key (the floor's area in
  Section 1.6). New data are the author's, and the footer says so.
- **A hint to a text-recall item names the subsection, never the one sentence
  or the one bold term that is the key** ("look for the term set in bold"
  handed over three keys in Sections 1.6 and 1.7) (lint, on every hint: one
  that says to reread, look at, or go back to a sentence; "the sentence that
  follows…" and a bold term are read).
- **No hint of the page prints a text item's key or a member of its `accept`,
  whatever group the hint stands in**: "the equation for the net external
  force" gave away the key `external force` of another group (lint: the item's
  own hint only).

## Figures

`chemistry.md`, "Figures", with what vectors add.

- **In an alt, an arrowed letter is "vector A"; a hat is words ("i hat",
  "u hat")**, since a screen reader takes the accented glyph for another
  letter; **a Greek letter and a numeral subscript are glyphs (θ, φ, D₁)**;
  "sub" stands only where no glyph exists ("A sub x", "D sub AB").
- **An angle or a length is "labeled" or "marked", never measured by eye**:
  the labels are an item's givens, and an alt that says how steep an arrow
  stands contradicts them where the art is off.
- **A figure an item sends a ruler or a protractor to, or whose labels an
  item uses, is measured against its labels.** Where it is off and a learner
  could trace it, a Source note directly under it says that a construction
  uses the printed magnitudes and angles, not measurements of the drawing
  (Section 2.1's four vectors: one stands at 42° and is labeled 35°). Where
  the item uses only the marks, the alt's "marked" is enough (Section 2.2's
  five vectors).
- **A drawing that prints a result is measured against it**, whether or not an
  item uses it. Where a plotted point or an arrow departs from the value it
  labels, the figure stays, the alt says what is drawn, and a Source note
  directly under the figure says which is right (4.4's proton, whose last dot
  is nearer the $x$-axis than the position printed beside it).
- **An item that reads a figure higher on its own page links it (decided
  December 24, 2026, Derek).** The `mediafigure` takes an `id`, lower-case
  words joined by hyphens, and the stem's own words for the figure are the
  link: "Take the human lifetime from [the table of orders of magnitude
  above](#orders-of-magnitude)" (four items of Section 1.1). A figure
  directly above its item has no `id` and no link. The lint holds the id's
  form, that it is one of a kind on its page, and that a stem's link names a
  figure above the item; `ledger-carry` reads the link as its words and the
  `id` as no change to the figure. The shortcode is every book's.
- **A diagram wider than a phone's column has an "Enlarge figure" link on a
  phone (decided December 24, 2026, Derek).** The template writes it, in
  every book, for a `diagram` 343 to 704 px wide — at its own pixels in the
  desk's column, under them on a 390 px screen — marked `data-narrow`, which
  the stylesheet hides from 48rem up; a photo has none. Where the desk draws
  such a drawing below nine tenths of its width (one inside a self-check's
  model answer: 625 px at 487), the script marks the link `data-under` and it
  stays. Nothing is authored (`docs/authoring-playbook.md`, `mediafigure`;
  two browser tests). 52 drawings on 12 pages of Physics and 437 in the
  finished books (Biology 257, Chemistry 66, Anatomy and Physiology 57,
  Microbiology 57), every one read at both widths on December 24, 2026.
- **One image file has one alt**, wherever the book shows it: the second page
  copies the first's, word for word, after the first's last round.
- **An image inside a keyed answer that is the stem's own figure again is not
  shown and owes no `selfcheck`** (Problem 37, whose copy letters the fifth
  vector F where the stem's figure has E; the page follows the stem's figure
  and the footer says so).

## The footer

`chemistry.md`, "The footer", gives the census, the rule that it prints no
key, and one phrase per kind of item. A footer that prints a text item's
answer or a member of its `accept` is a lint error
(`tools/lint/footer-text-key.mjs`); the fix-check reader still reads for a
key said in other words. **A clause says what the page changed, never what an
answer is**, its sign included. **Counts are words below ten and digits
from 10** (lint). The clauses both pilot pages carry, each where the page has the
thing:

| The page has | The clause says |
|---|---|
| boxed equations | how many, kept in boxes ("its nine boxed equations kept in boxes"); for one, "its boxed equation kept in a box" (lint) |
| worked examples | how many, set as prose, with the parts the source titles |
| keyed exercises | how many of each set, carried as how many items of each kind; how many without a printed answer are omitted |
| Check Your Understanding items | how many, as how many items, at their source positions, without their label, "their printed answers serving as the keys rather than appearing as text" |
| added closings | a sentence added after each FILL-IN stem naming what to enter |
| a question or a sentence added to another kind of item | which items, and what it does: "a question added to each of the two multiple-choice items on units naming the constant it asks about"; "a sentence asking for the reason added to that self-check’s stem" |
| a sentence added to a stem to settle its reading | each, by its exercise and what it says, with no value that is a key |
| a size asked for a printed direction | "the magnitude alone asked for …, where the source’s answers print no direction" |
| a sort that leaves out a part | the parts joined, and the one left out |
| divided exercises | one item per question or per quantity, and what each stem keeps |
| "Explain" left out | the questions whose printed answers give no explanation |
| a `followup` | the further item appears once the one before it is answered correctly, and any change of source order, naming nothing it hides |
| figures | how many, re-encoded as WebP, alts written from the artwork, how many extended descriptions |
| keys at other figures | the clause or clauses of "The figures of a measured key" |
| corrected keys, body corrections, and added notes | each named, no value given |
| an exercise the source asks in two sections | on BOTH pages: "the source asks about the trapper’s walk in Section 2.1 as well, so two of this exercise’s answers repeat that section’s"; "the question about two equal vectors is also asked in Section 2.1" |
| fillers | how many, and where each one's sentence is |
| titled boxes | how many, kept as boxes with their titles ("its two titled boxes kept as boxes with their titles"; for one, "its titled box kept as a box with its title") (lint) |
| the sentence giving $g$ | "a sentence giving the value of $g$ added to each question whose answer needs it and whose stem gives none", once (lint) |
| a Chapter Review page | its own opening and census (`docs/briefs/physics/author.md` §3a) |
| the rest | numbered references described, the vector typing line, a simulation given as a link, long displays broken, punctuation left off displays, one typo corrected |

## Interactive boxes and simulations

The book's 48 Interactive boxes (`<note class="media-2">`; 9 of them hold an
embedded `<iframe>`) point at 49 different `openstax.org/l/…` addresses. Each
was followed on December 23,
2026: 46 land (26 on PhET simulations, 11 on YouTube, 5 on Wolfram
Demonstrations, the rest one each). Three do not answer a script, all in
Chapter 13:

| Section | Address | Result |
|---|---|---|
| 13.4 Satellite Orbits and Energy | `openstax.org/l/21sloandigskysu` | redirects to an `http:` page at `cas.sdss.org` that did not answer |
| 13.7 Einstein’s Theory of Gravity | `openstax.org/l/21galacenter01` | `galacticcenter.astro.ucla.edu/science.html`, 404 |
| 13.7 Einstein’s Theory of Gravity | `openstax.org/l/21galacenter02` | `eventhorizontelescope.org`, 403 (refuses a script; to be opened in a browser) |

Section 2.1's two (the vector toolkit at The Physics Classroom and PhET's
Vector Addition) both land. A box is Chemistry's `link-to-learning`
row (`chemistry.md`, feature boxes): `**Interactive**`, the link covering
the noun phrase that names the destination, the source's own address kept;
a simulation is linked, never embedded (the page loads no third-party
frame), and what a learner sees in a simulation is not graded
(`chemistry.md`, "A keyed exercise whose answer comes from a linked
simulation"). An address that no longer lands is disclosed in the footer
and logged as an erratum by Chemistry's rule, from the book's own register,
`data/verification/external-links-physics-1.json`, which
`node tools/build/check-external-links.mjs content/physical-sciences/physics-1 --register data/verification/external-links-physics-1.json`
writes. Each book has its own register: the
writer replaces the file whole, so a shared one would lose the other
book's rows.

## Answers that are a drawing

27 keyed chapter-review answers and 4 Check Your Understanding answers are
a figure: a sketched graph, a free-body diagram, a vector construction.
Chemistry's `drawing` row is the form (`chemistry.md`, "Shape rows": a
`selfcheck` whose model answer shows the source's answer figure with its
description, the rubric naming what the drawing must show). Six stand on
Sections 3.2, 3.3, and 3.4:

- **The model answer is the source's answer figure, its description, and a
  sentence or two that give what the drawing shows**: each level with its
  interval where the graph has a scale, the shape in relationships where it
  has none. No interval is graded on its own (Derek, December 24, 2026).
- **The answer figure is checked against the stem's graph before it is
  shown.** Where the two differ, a Source note inside the model answer gives
  what the stem's graph gives (3.3's level drawn at −0.1 for −0.13).
- **"The following graph" becomes "the … graph in the figure above"**, and the
  graph stands directly above the item.
- **A choice that asks about the learner's own drawing ("Did you include all
  forces … in your free-body diagram? Why or why not?") is the `selfcheck`
  alone**: no grader has seen the drawing.

An exercise that asks for a construction and is keyed with
numbers is the `graphical-method` row, not this one, and "Illustrate your
solution by graphing" is left out of a stem whose source answer shows no
graph, with a footer clause.

## The Chapter Review page

The last page of each chapter, `chapter-review.md`, titled "Chapter N Review"
(decided December 23, 2026, Derek; built December 24, 2026). It holds the chapter's Key Equations as one table and every keyed
Additional and Challenge Problem in the source's order, as fill-ins wherever
the answer can be typed (decided December 24, 2026, Derek).

- **Its form** is in `docs/briefs/physics/author.md` §3a, and
  `tools/lint/physics-review.mjs` holds it: title, `source_review`,
  description, weight, lead paragraph, headings, table, item placement, footer
  opening, and the vector typing line. The landing's bullet is held there too,
  and `layouts/_partials/landing-links.html` links it to the page.
- **What a section page has and this one does not**: objectives, Summary, Key
  terms, Practice, a floor, fillers, and objective groups. Nothing is added to
  the page.
- **The rules it shares with a section page** are ruled one by one in
  `tools/lint/physics-review-rulings.mjs`: every named lint, and every line of
  `tools/lint/` that asks what kind of page it reads. A test fails when a new
  one has no ruling.
- **The leak rules** read its two problem headings as they read a Practice
  block (`tools/lint/graded-block.mjs`).
- **`source_review: "N"`** is its frontmatter key. `npm run validate` refuses
  it on any other page, and refuses the page in a book whose profile has no
  `chapterReview` (`tools/lib/books.mjs`). Physics 2 and 3 set that field.
- **`tools/fixtures/physics-review-specimen.md`** is a sound page with Chapter
  2's whole table and four of its keyed problems. A rule found to misread a
  page gains its case in `physics-review-specimen.test.mjs`.
- **A key equation the source stacks.** One source row is one page row. A cell
  that stacks equations under a brace is one cell, `$\begin{cases} … \\ …
  \end{cases}$`. A cell that stacks them with no brace is `$\begin{aligned} …
  \end{aligned}$` (Chapter 9). Never split such a cell into rows: words before
  the brace ("A = B ⇔") belong to all of its lines. The gate folds the print's
  line breaks in a name, the comma or period that ends an equation, and the
  Greek capitals Τ and Β typed for T and B. A source column that is empty
  (Chapter 7) is dropped.
- **"Key equations" is the page type's name, in the plural (decided December
  24, 2026, Derek)**, on the landing's bullet and in the page's first line,
  also where a chapter has one (Chapter 1); that page's footer says "the one
  key equation".
- **A key equation stands as the source prints it, with no note (decided
  December 24, 2026, Derek)**, also where the section teaches a condition the
  row leaves out ($\theta_A = \tan^{-1}(A_y/A_x)$, Chapter 2, with no
  condition on the quadrant): the table is the source's summary, and no answer
  depends on a row.
- **Where a row prints an expression that an item of the page keys, the row and
  the item both stay and the footer says so, naming the items and not the
  expression**: "the table of key equations prints the two expressions that the
  first two questions on boxes A and B ask for, which remain as the source asks
  them".
- **A hint that names a key equation uses a name no other row of the table
  can be taken for**: "velocity from acceleration" stands in two rows of
  Chapter 3's.
- **A wide row scrolls sideways inside the table (decided December 24, 2026,
  Derek)**, the site's form for every wide table; nothing passes the page's
  edge on a phone.
- **The sidebar** lists the page last in its chapter, and the book's
  Appendices outside every unit (`layouts/_partials/sidebar-unit-of.html`; a
  browser test holds it).

## Knowledge Checks

**Decided December 26, 2026 (Derek)**, each as recommended: the checks are
Chemistry's. `docs/knowledge-check-playbook-chemistry.md` binds — placement,
"Content rules", "Source and answer audit", Verify — read with "physics" for
"chemistry" and with what follows; a run follows
`docs/briefs/physics/kc-run.md`.

- **The items.** A calculation item re-asks a worked example's own question
  and keys what its Solution prints on the section page; every other item is
  written from the module text. **The Additional and Challenge Problems do
  not feed a check**: each is an item of its Chapter Review page, and the
  duplicate-stem lint refuses it.
- **The quota** is two or three items per section, one of them auto-graded,
  fill-ins allowed (`BOOK_RULES`); a thin section stands at two.
- **The pages.** `knowledge-check-XX-YY.md` beside the chapter folders, titled
  `Knowledge Check: Chapters 1–4`, one `## Chapter N: Title` per chapter and
  one `### N.M Title` per section. **A Chapter Review page has no group**; it
  is read for echoes like any page of the block.

| Block | Chapters | Sections | Items | File |
|---|---|---|---|---|
| 1 | 1–4 | 22 | 44–66 (60, authored December 26, 2026) | `knowledge-check-01-04.md` |
| 2 | 5–8 | 20 | 40–60 | `knowledge-check-05-08.md` |
| 3 | 9–11 | 19 | 38–57 | `knowledge-check-09-11.md` |
| 4 | 12–14 | 18 | 36–54 | `knowledge-check-12-14.md` |
| 5 | 15–17 | 20 | 40–60 | `knowledge-check-15-17.md` |

**A usable example**, where this book differs from Chemistry's test:

- **Its data are in its question's words.** A check has no figure: an example
  that takes a length, an angle, or a direction from a drawing is not used. A
  pointer to a figure that gives the question nothing it lacks is dropped.
  **An answer the example measures on a drawing** with a ruler and a
  protractor (Section 2.1's construction of the resultant) is not used
  either: its key is a reading, not a result of its data.
- **It needs no table and no constant its question does not print**: a factor
  of Appendix B, a constant of Appendix C, a datum of Appendix D, a value the
  section's own table gives. A metric prefix and the definitions of the minute
  and the hour are known. No stem gains a number, **but for $g$**: an example
  whose answer needs $g$ and whose question prints no value takes `Use $g$ =
  9.80 m/s².` ("The value of $g$") and is used only where 9.80 gives the
  answer the section page prints.
- **Its printed answer has the figures its data give** ("The figures of a
  measured key", (a) to (e)), and the item keys it as printed under that
  count. An answer printed at other figures is not re-keyed on a check: the
  example is not used.
- **Its answer is one of the rows of "Answer shapes"**, with that row's
  closing, and a lettered example gives one part. An estimate whose inputs are
  the solver's own choices (Section 1.5's) is not a calculation item.
- **The page corrected nothing in the part asked**, and no item of the block
  — a Check Your Understanding, a Practice item, a Chapter Review problem —
  asks the same data for the same answer, or keys a number the stem prints.
- **A written item** follows `chemistry.md`, "Added items", and "The practice
  floor and fillers" above; a `selfcheck` carries its rubric.

**The page.** The head's callout says which chapters the check covers, that
its calculation questions re-ask worked examples of those chapters, that the
others are written from the chapters' text, and that there are no hints. The
line on how to type a vector stands once, directly above the first vector
item (lint), and the page has no figure (lint). The
footer is the section page's form and prints no key; it carries neither
clause on figures, since every key is the print. No check item needs an
appendix, so the page links none.

## The gates

Every tool, lint, and browser test that was scoped to a book by its path
was read and ruled for Physics on December 23, 2026, and each ruling is in
the code, with a test: nothing is parked behind the finished books.
`tools/lib/books.mjs` holds the two physical-sciences books' profiles
(paths, appendix letters, the significant-figures section, the description
ending, the link register) and the helpers a gate takes them from; Physics
2 and 3 are one row each.

**Lints.**

- **The 105 named Chemistry lints** (`tools/lint/chemistry-*.mjs`): 75 run
  on a Physics page and 30 do not — chemical notation and Chemistry's own
  data: reaction orders and arrows, state symbols, orbitals, σ and π,
  formulas, geometry names. `tools/lint/physics-rulings.mjs` holds each
  ruling with its reason, and a test fails when a lint is added to a
  Chemistry registry without one. 33 of the 75 were adapted first: they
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
  `npm run lint` runs, and nineteen defects planted in it. It is the test that a
  rule stays on and stays quiet on sound physics; a rule found to misread
  a page gains its case there.
- **The Chapter Review page** has its own twelve lints and its own rulings
  ("The Chapter Review page", above).
- **`tools/lint/physics-page-keys.mjs`** reads a page whole, on Physics only.
  A hint may not print the key, an `accept` member, or a regular plural of any
  OTHER text item of the page; a closed list of one-word working words (force,
  mass, weight, direction, line, unit…) is exempt, so **a hint that prints a
  one-word key such as "mass" is the checker's to find**. An `answerDisplay`
  may not contain the display, key, or `accept` of a later item of the same
  exercise (the same opening sentence, or the neighbours `exerciseFamilies`
  joins); a bare number, a plain product of letters, the same value under a
  minus sign, and two parts with one display are not counted, so **a later
  part keyed to a bare number is unread**. Tried on Chemistry, the hint rule
  finds six hints (6.5, 20.2, 21.1); both stay off for that book until those
  are read.
- **`tools/lint/physics-boxes.mjs`** holds the titled box, the count of each
  kind of box in the footer, and the sentence that gives $g$: its one form,
  its place, no second value beside it, no item whose key it prints, and its
  footer clause. The shape of a `titledbox` is held on every book; the rest on
  Physics. The rule that a titled callout is a `titledbox` reads numbered
  sections only, since a Knowledge Check opens with a titled callout of its
  own. **No lint knows that a key needs $g$**: an item that lacks the sentence
  is the checker's to find. No gate compares a page's boxes with the module's
  notes: that is the checker's too.
- **`tools/lint/physics-closing-unit.mjs`** refuses a spelled-out quotient unit
  in a closing, and **`tools/lint/physics-page-form.mjs`** holds eight forms:
  the bar of an average, the positive direction, a footer count from 10 up in
  digits, a Source note inside the model answer it speaks of, a
  `followup`'s value at its fill-in's figures, a stem figure named by the item
  directly under it, no hint that sends the learner to one sentence, and no
  rubric clause that is cut off before the object of its last word or opens on
  "which". The last three are on for this book alone; 41 clauses of other books
  open on "which" and are unlinted ("Open, for Derek").
- **A "List the knowns" rubric may hold a symbol and its value as a clause**
  ("a = 2.40 m/s²"), one known to a clause. Any clause may hold inline math
  copied exactly from the model answer where Unicode has no letter for its
  subscript (`docs/authoring-playbook.md`, `selfcheck`).
- **The vector typing line** is held on every numbered section and every
  Chapter Review page of the book: once, word for word, directly above the
  page's first vector item (`vector-typing-line`,
  `tools/lint/physics-review.mjs`).
- **Rules a lint asks for:** a direction choice's stem names its directions,
  in the order of its options (`direction-options`), by a closing question
  where the source's stem names none; a hint may name vector addition by its
  graphical method but not "add the components" (`hint-names-operation`;
  decided December 23, 2026, Derek, as it stands: the lint refuses a hint that
  names the arithmetic and both its operands, and lets "add the vectors head
  to tail" and "subtract the vectors" through unless the phrase prints a
  number or names magnitudes, lengths, or components; the bare "then add the
  components" passes the lint, and the checker holds it); a lone point label
  in a drawn figure is italic and "point P" is upright
  (`figure-upright-variable`; no case yet); a boxed equation is an
  `equationbox` and never an info callout, on every book; a titled law or
  definition is a `titledbox`; a corrected key's note on this book never says
  the sign or the direction is the fault.

**Source gates.**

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
  several numbers its closing does not tell apart; **the checker and the
  parent clear both lists.** A key at other figures than the print is
  counted, not refused, and the footer's significant-figures clause is
  required where there is one and refused where there is none
  (`figureDifferences` in `tools/lib/books.mjs`). Swept over the book's 564 single-number answers: every wrong key
  refused, 562 right keys confirmed, 2 refused for pairing with a
  neighbouring exercise.
- `verify:source-coverage` holds a section page to every keyed exercise of
  its own classes and prints, on every run, "Physics 1: 220 keyed
  Additional and Challenge Problem(s) awaiting the Chapter Review page".
  An answer that prints a figure owes a self-check showing it, by
  Chemistry's rule (31 section-level units).
- `verify:source-tables`, `verify:kc-sources`, `verify:ledger`,
  `source:diff`, and `ruling-try` read the book's classes.
- **Every printed quantity a part's question asks is owed its own item**
  (`owedMeasures`, `carriedMeasures`, `piecesLacking`): each number, vector,
  coordinate, and exact value; a metric prefix and its number; a dimension
  and its unit; one reply per question of a list. A fill-in carries one
  quantity; a self-check or a multiple choice carries every one it prints; a
  vector is asked whole or by component. Not owed: a value the stem gives, a
  component beside its whole, a value said again. With one quantity's item
  cut, coverage names the part and the quantity ("(a) in part: … no item
  carries: v_1 = −18.9 m/s").
- **Where the solution sets its working as a bare measure of the kind the
  question asks, coverage may ask for the working value.** A self-check that
  prints the working clears it, where the stem asks for the working (3.4's
  blood exercise). Any other is an entry of `WORKING_VALUES`
  (`tools/verify/verify-source-coverage.mjs`) with its reason, and has no item
  (3.5's 0.75 s, 3.1's "about Mach 2"); an entry fails when an item carries
  the value or the source prints none such (Derek, December 24, 2026).
- **Lettered parts are paired by their own words and by what the source
  prints after the last part** (`sharedEnding`): a closing all the parts
  share, and the noun that follows a pair of parts ("the (a) initial and (b)
  final sound intensities"). A part that extends another ("same as a.") is
  held to that part's value. An item that reads more nearly as an unkeyed
  twin is reported as the unkeyed exercise rendered and does not stand for
  the keyed one (3.5's Problems 66 and 67). The sentence that gives $g$ is set
  aside in pairing. A "Repeat the preceding problem for …" item is read with that
  problem's lead-in, and is the keyed one only where it prints its own exercise's
  words for the new condition.
- **A section item that reads as no exercise but came from one fails**
  (`driftedFrom`, this book only): it stands between two items of one
  exercise, or opens with a matched item's sentence of eight words or more,
  or prints three quarters of a lead-in, or is sixteen words or more and
  reads 0.35 or more like a stem. An author's own item is given givens of its
  own; one that reuses an exercise's givens fails.
- **Limits, for the checker to cover:** a reason in words that a self-check
  holds beside a number or a choice is read by no rule; with an item cut, a
  sibling part's item can be taken for its part too (1.6 line 204; the
  Chapter 2 review line 292); two components printed with no direction beside
  them could be swapped unseen (2.2's 1.94 km and 7.24 km); a symbolic key
  may be listed as unmatched, so nothing compares it; a radical or a multiple
  of π is read inside a point only; an Additional or Challenge Problem set on
  a section page is listed as unmatched, not failed.
- **More of the same, from Chapter 3:** against a print of one figure the keys
  gate cannot tell near values apart (0.45 passes the printed 0.5 s as 0.49
  does), and it lists the keys of two like cases without saying which is
  which; a `solution` entry in `DISCLOSED_DEVIATIONS` takes that model answer
  out of the gate altogether, so the parent reads it.
- A key written at other figures than its `sig-figs` declares (`22.20` under
  `sig-figs:3`) passes `npm run lint` and is refused by `verify-section`.

**The Chapter Review page.** Its problems stand in a module that a section
page also uses, so every source gate reads a page in one of two scopes
(`pageScope` in `tools/lib/openstax-source.mjs`). A page listed under
`reviews` in the source map carries the chapter-level classes,
`review-additional-problems` and `review-challenge`. Every other page carries
the rest of its module.

- `verify:source-coverage` holds the review page to every keyed Additional and
  Challenge Problem, part by part, with the section page's unit rules. The
  "awaiting the Chapter Review page" line counts only the chapters whose
  review page is not mapped.
- `verify:source-keys` holds each key to its source answer, as on a section
  page. An item that reads as no chapter-level problem is a failure here,
  because nothing is added to this page. If the item is one of the problems,
  its stem has dropped too many of the source's words: print them. A stem
  keeps the source's "Note …" sentence for the same reason.
- `verify:source-tables` holds `## Key equations` to the source table, row for
  row and in order, by the reference-page reading. Its cells count toward
  `--min-cells`. Chapter 2 has 62 cells and the whole book 514. A disclosed
  correction goes in `KEY_EQUATION_NOTES`.
- A part that is a pair of coordinates (Chapter 2, printed 73) is matched by
  its signs and coefficients. Its answer is a fill-in, `(2r,\pi+\varphi)`; as
  a self-check the same answer reads as different words.
- A self-check that prints a sum of unit vectors is compared component by
  component with the sign, however the sum is spaced.

**Tools.**

- `tools/source/cnxml-preview.py` prints a vector as `\vec{…}`, a unit
  vector as `\hat{…}`, a limit or a sum with its bounds, a struck term as
  `\cancel{…}`, and the address of every link and frame. Before, it printed
  every over-accent as an overline.
- `tools/source/appendix-draft.mjs` drafts a non-Chemistry appendix in
  plain TeX, and the table gate's reader takes the notation
  (`tools/lib/source-tables.mjs`).
  Subscripts keep the source's upright or italic, but "final" is always
  upright (`v_\text{f}`) and an index a sum runs over is italic (`\sum x_i`).
- `node tools/source/appendix-draft.mjs --book physics-1 --key-equations
  <chapter>` prints a chapter's `## Key equations` table from the pinned
  CNXML. All 17 chapters draft without a warning and pass the gate.
- `npm run ruling:try -- --module <id> --book physical-sciences/physics-1
  --fragment <file> --review` judges a fragment against the chapter-level
  problems before the review page exists. With `--page` the page is read as
  what it is.
- **One link register per book**, written only from that book's own root
  (`check-external-links.mjs` refuses any other pair).
- The browser suite's route lists walk every physical-sciences book.

**Owed, and when.**

| What | When |
|---|---|
| Units the source gates do not read: `d` for day, `mol`, the light-nanosecond, s/beat, mpg, "in.", "million km" | at the values reading of the chapter that prints each |
| No gate reads body text or key terms against the source, so a corrected body sentence rests on its Source note and its erratum alone | no date; the fix-check reader and the errata verifier read each one |
| A ruling on Section 9.6's example, which says "From Appendix D" and uses 3.82 × 10⁸ m for the Moon's distance; Appendix D gives 0.384 million km (erratum 5447) | at Chapter 9's values reading |
| The coefficients of a wave function; and an unfinished sum of two waves, which grades `correct` against the product key (16.5's Problem 101, 16.6's Problem 107, the chapter's Challenge Problem 147), with no form token that asks for the product | at Chapter 16's values reading |
| The axe list in `tests/accessibility.spec.mjs` | with each Knowledge Check, and Section 2.4's route for the titled boxes; a Chapter Review page joins it by itself |
| Appendices A to G for Physics 2 and Physics 3, derived from Physics 1's | when each volume is pinned |

### What the readiness scan found

Every keyed answer of the book (1,079: 152 Check Your Understanding, 189
Conceptual Questions, 518 Problems, 162 Additional and 58 Challenge Problems)
was sorted by form on December 24, 2026 — by pattern, from the prep tool's
inventory of the 17 chapters, so each count is a floor — and the forms the
pilot had not met were probed on the grader. What a later run needs from it:

- **A function of time** is in the answer of 19 keyed exercises, 14 of them in
  Chapters 3 and 4, and in 10 it is a vector ("v(t) = (10 − 4t) m/s"; "v(t) =
  8.0t î + 6.0t² k̂"); ten more hold a wave function of $x$ and $t$, eight of
  them in Chapter 16. The grader takes the functions of time as they stand: a
  scalar as a `symbolic` key, a vector in angle brackets with no `sig-figs`,
  typed in i, j, k or between < and >, with decimal or whole coefficients, a
  negative power as a fraction, and a letter coefficient (26 probes, each one
  verdict over five runs). The `function-of-time` row rules them (December 24,
  2026), and a unit typed after one is the `unit` verdict where the closing
  names the unit. A survey of the keyed answers that day found 32 exercises
  that ask for a function (20 of time, 5 of a place, 8 waves; one is in two
  groups); the earlier count took in functions that stand only in an answer's
  working. A wave function grades the same way, and there an exact coefficient
  typed against a rounded one — `2\pi x` for the key's `6.28x` — is
  `incorrect`: its coefficients are ruled at Chapter 16's values reading.
- **Sections 2.3 and 2.4 need no grader work.** A vector product as a number
  times $\hat{\mathbf{k}}$ grades against `\langle 0,0,-40.1\rangle`; an answer
  that is either of two vectors takes the second in `accept`; a unit vector,
  a direction angle left as an arctangent, and a polar coordinate in letters
  grade as keyed (24 probes). Each still gets its row at the values reading.
- **The source prints the acceleration due to gravity four ways**: 9.8 m/s²
  44 times, 9.80 m/s² 38 times, 9.81 m/s² 4 times, and a local value twice.
  Section 3.5 gives 9.81 as the average and then says the text uses "9.8
  m/s² rounded to two significant figures … unless specified otherwise";
  eight exercise stems print 9.80, two print 9.8. "The value of $g$".
- **A titled law or definition** (52 boxes, 43 holding a display equation)
  first stands in Section 2.4: "Scalar Product (Dot Product)" and "Vector
  Product (Cross Product)". "Worked examples and body claims".
- **23 keyed exercises say "the preceding problem"**, which is unkeyed and
  omitted; the stem restates it (`docs/briefs/physics/author.md`, "an
  exercise that leans on an omitted one"). Three more, in Sections 2.3 and
  2.4, use "the preceding figure", which stands in an earlier exercise.
- **A drawing is the answer of 31** (Chapters 3, 4, 5, and 16 hold 26 of
  them), and 124 keyed stems hold an image, most in Chapters 5, 6, 10, and
  12; eight of those stems speak of a graph, four of them in Chapter 3,
  which needed no `apfigure`: no graded item there reads a value off a scale.
- **One table stands in an exercise** (Chapter 12) and one in an example
  (Chapter 3); the other 43 are body tables.
- **Scientific notation** is in 116 keyed answers, a percent in 24, radians
  or revolutions in 61 (50 of them in Chapters 10 and 11): Chemistry's
  `sig-figs` forms and the closings adapted in the gates read them.
- No section links Appendix A, C, E, F, or G; all seven are on disk. A key
  computed from a constant uses the value Appendix C prints ("Decided", 6).
- **Six printed answers did not follow from their data in that survey**, none
  read against the PDF yet: 3.6 Problem 81 (a) (the sign of an acceleration),
  Chapter 5 Additional Problem 83 (a power), 9.6 Problem 65, Chapter 9
  Additional Problem 90 (a sign), Chapter 16 Additional Problem 127 (0.15 for
  0.015), and 17 Problem 127 (two last digits). Each chapter's values reading
  confirms its own and the run logs the erratum (3.6's is erratum 5532).

## Open, for Derek

Twelve questions are open, six of the Chapter 5 run and six of the Chapter 6 run
(December 27, 2026); the pages and the grader carry the recommended form until
Derek decides. Chapter 5's:

- **Section 5.4's Problem 41 carries an added sentence**, "Take the acceleration
  due to gravity on the Moon to be 1.62 m/s²." The stem prints no value and
  cannot be answered without one; the footer names the sentence, and the keys
  are no longer called corrections. **Recommended: keep it.**
- **A minus sign in front of one bracketed vector is read as distributed**:
  `-(5.0i+3.0j)` is `correct` against `\langle -5.0,-3.0\rangle`, where a test
  written in the pilot held it to `form`. **Recommended: keep it**, since the
  book itself writes a balancing force that way.
- **The hurricane photograph of Section 5.6 carries, in the source, the credit of
  Section 5.5's photograph of a runner.** The true credit was not established.
  **Recommended: keep the source's credit line as printed**, with the erratum
  logged (6435), until OpenStax answers.
- **The consolidation of the Physics documents owed at the end of block 1**
  (`docs/briefs/consolidate.md`) has not been run: two chapters were asked for,
  and it was passed over. **Recommended: run it before Chapter 7.**
- **`40%` typed where the closing asks for a fraction as a decimal** is told
  "That value is right — now write it as a decimal." One Chemistry item, Section
  21.3's with the key 0.97, moves with it. **Recommended: keep it.**
- **The new lint for a hint that prints another text item's key** finds six
  hints on Chemistry (Section 6.5, lines 139, 200, 212; Section 20.2, lines
  299, 313; Section 21.1, line 151), so it runs on Physics only (December 27,
  2026). Recommended: read the six in a re-review run, reword those that give
  a key away, and turn the lint on for Chemistry.

Chapter 6's:

- **The new lint for a rubric clause that is cut off or has no subject** runs on
  Physics only. 41 clauses of other books open on "which"; the Chapter 6 entry of
  `docs/history/physics.md` lists them. **Recommended: a re-review run rewords
  them, and the lint goes on everywhere.**
- **The Chapter 6 Review's Problem 119 takes the source's printed 0.21 in
  `accept`** beside the corrected key 0.22, so 0.213, the sine taken for the
  tangent, is told that its value is right. That is the standing rule for a
  corrected key whose print is one unit away; it is listed because the wrong
  method is a likely one. **Recommended: keep the rule.**
- **Section 6.4's Problem 79**, keyed `110` with `accept="120"` under
  `sig-figs:2`, tells every other value from 105 to 125 "That value is right" and
  asks for two figures. The rule works as written: each rounds to the key or to
  the `accept`. **Recommended: keep it.**
- **The knee X-ray of Section 6.2 shows a legible patient name** in the source's
  image; the alt does not repeat it. **Recommended: leave the image as the
  source's, log the erratum, and decide later whether to blur it.**
- **A key of five or more digits has two forms in Chapter 6**: Section 6.1 keys
  `1.87\times10^{4}` as its source prints, and the Review keys `11200` and
  `28000` plain. Either typing is taken under either key, so no learner is
  refused; only the revealed display differs. **Recommended: keep the plain rule
  through four digits, key five or more in powers of ten, and convert the
  Review's two keys in the next run that edits the page.**
- **A minus typed straight after a fraction stays in its denominator**: the
  Chapter 6 Review's Problem 125, typed `F/4-mu_k g` with no arrow key or
  space, is refused, now with the line "If the + or − comes after the
  fraction, press the right-arrow key (→) before typing it." Making `-` leave
  the fraction by itself would change typing in 170 items, 168 of them
  mathematics. **Recommended: keep the line.**

The three questions of the Chapter 4 run were decided on
December 26, 2026. The corrected keys that still used `last-digit:1` — both
books, now — were done that day (the table below). The other two were decided
as recommended ("if you think we should leave it then let's close it out"),
and both left the pages and the grader as they stood:

- **A wrong method's answer that rounds to the key at fewer figures** (90
  against 89) is told that it agrees as far as it goes. Of the 1,199 items
  keyed at two or more figures, 431 have a one-figure neighbour graded `form`.
  90 is 89 at one figure, so no rule that keeps "the key at fewer figures is
  `form`" can refuse it; and 153 against 150 is told "That value is right —
  now round it", which the grader cannot tell from a right value left
  unrounded. The narrowest change reaches 141 items and reverses a written
  Chemistry ruling. **Decided December 26, 2026 (Derek): the grader stays, and
  nothing is done where an item's neighbour is a known wrong method** (90° in
  the Chapter 4 Review's Problem 85), since a second attempt at two figures is
  then refused.
- **Section 4.5's Problem 69 (b)** scrolls on a phone, and its unit is out of
  view until it does ("Stems, closings, and displays"). **Decided December 26,
  2026 (Derek): it stays.** The alternative is to teach the keys gate to read
  a broken row, which is owed only if a second case appears.

Chapter 3's thirteen questions were decided on December 24,
2026, each as recommended ("apply your recommendations"); twelve left the
pages as they stood, and the thirteenth, the "Enlarge figure" link on a
phone, was built that day ("Figures").

The question on the three life-sciences books whose footers printed their
text items' answers was decided on December 24, 2026 — now, before the
block — and done that day:
5,286 places on 492 pages reworded, each clause naming its items by count,
kind, and place, and `FOOTER_TEXT_KEY_OWED` empty. The three runs, and what
each left for Derek with its recommendation (process bookkeeping in those
books' footers; corrections with no Source note; self-check answers and sort
items a footer names), are in `docs/history/anatomy-physiology.md`,
`docs/history/biology.md`, and `docs/history/microbiology.md`. The physics
part — the footer reading of Chapters 1 to 4 — was done on December 26, 2026
(`docs/history/physics.md`).

The ten questions of the runs that finished Chapter 2 and authored Chapter 1
were decided on December 24, 2026, each as recommended.

The questions decided so far, each recorded where its rule is:

| Question | Decided | Date | Where |
|---|---|---|---|
| A key that differs from the print only in its figures | one footer clause, no note and no erratum | December 23, 2026 | "The figures of a measured key" |
| A corrected key whose fault is a sign or a direction | the ordinary corrected-key note, which never says so | December 23, 2026 | "The figures of a measured key" |
| Corrected keys still under `last-digit:1`, here and in Chemistry | `last-digit:0` with the source's rounded print in `accept`, in both books at once: five Physics keys and ten Chemistry keys | December 26, 2026 | "The figures of a measured key"; `chemistry.md`, "A key the source's own arithmetic misrounds" |
| The icon on a boxed equation | an `equationbox`, with no icon | December 23, 2026 | "Worked examples and body claims" |
| An on-screen sentence about graded figures | none | December 23, 2026 | "The figures of a measured key" |
| A hint that says "add the components" | refused; the rule and the lint as they stand | December 23, 2026 | "The gates", Lints |
| Which value of $g$ a key uses | 9.80 m/s², three figures, said in the item, unless the stem prints its own | December 24, 2026 | "The value of $g$" |
| The icon on a titled law or definition | a `titledbox`, with no icon | December 24, 2026 | "Worked examples and body claims" |
| A key that strict counting leaves at one significant figure | two figures; the one-figure answer is `form` | December 24, 2026 | "The figures of a measured key", (e) |
| A key equation the source prints without the condition its section teaches | as printed, with no note | December 24, 2026 | "The Chapter Review page" |
| A wide key-equation row on a phone | the table scrolls sideways inside itself | December 24, 2026 | "The Chapter Review page" |
| A response of 360 to a key of 361 yd | `form`, as it stands | December 24, 2026 | "The figures of a measured key" |
| A worked order-of-magnitude estimate that rounds at every step | the source's rounded steps | December 24, 2026 | "Worked examples and body claims" |
| An item that reads a figure higher on its own page | the figure takes an `id` and the stem links it | December 24, 2026 | "Figures" |
| "Key equations" for a chapter with one | the plural | December 24, 2026 | "The Chapter Review page" |
| A percent uncertainty combined as a root of squares | `incorrect`, with the hint to the section's rule | December 24, 2026 | "Answer shapes", `one-figure-percent` |
| The count of figures said in the closing of an uncertainty | said, for an uncertainty only | December 24, 2026 | "Answer shapes", `one-figure-percent` |
| A compound unit the source prints closed up ("0°C") | as printed | December 24, 2026 | "Stems, closings, and displays" |
| When the life-sciences footers that print their text items' answers are reworded | now, one book at a time; the physics part when block 1 is done | December 24, 2026 | "Owed, and when"; `docs/re-review/brief-footer-keys.md` |
| A one-figure whole-number key of a measured quantity (−6 m/s, 1 km) | `decimal`, which takes `-6` and `-6.0` | December 24, 2026 | "The figures of a measured key", (e), the exception |
| A one-figure datum beside two-figure data (5 s with 30 m/s) | two figures keyed, as (e) decides for a strict one-figure key | December 24, 2026 | "The figures of a measured key", (e) |
| A "sketch the graph" answer | a self-check that shows the source's answer figure; no interval of it is graded | December 24, 2026 | "Answers that are a drawing" |
| Section 3.4's Problem 47 (c) and (d) | one sort, with the time d left out; if d is ever sorted, it is "positive" | December 24, 2026 | the page's footer |
| A working value the source's answer prints and no question asks (0.75 s, "about Mach 2") | an entry of the coverage gate's register, with no item | December 24, 2026 | "The gates", `WORKING_VALUES` |
| Section 3.6's Problem 79 | keyed at $t_0$, in terms of $A$, $B$, and $t_0$: the source's own key | December 24, 2026 | the page's footer |
| A downward velocity the source prints positive (Problems 71 (c), 103 (a), 107 (b)) | asked as a magnitude; no key corrected | December 24, 2026 | "Stems, closings, and displays" |
| Problem 101, impossible as the source tells it | kept, with the reading that gives the source's answer in its stem and a Source note | December 24, 2026 | "Stems, closings, and displays"; the page |
| Sentences added to stems (Problems 99 and 91, Conceptual Question 11, Check Your Understanding 3.8, "Give the reason for your answer.") | as they stand, each named in its footer | December 24, 2026 | the pages' footers |
| A world claim with no note (Tokyo to Kyoto, the Chelyabinsk numbers, the range of $g$, the Verrazzano spelling) | the four are left; no key rests on three, and the Chelyabinsk keys follow from the stem as printed | December 24, 2026 | "Worked examples and body claims" |
| The "Enlarge figure" link on a phone | built: a `diagram` 343 to 704 px wide has it on a phone, and on a desk where it is drawn under nine tenths of its width | December 24, 2026 | "Figures" |
| Problem 107 (b), which accepts 60 beside its key 59 | kept; without it the source's own 59.5 is marked wrong | December 24, 2026 | the page |
| The Chapter Review's lead sentence, where a section has no key terms (3.6, 1.7) | the template is left | December 24, 2026 | "The Chapter Review page" |

A run's new questions are listed here, each with its recommendation; the
pages carry the recommended form until Derek decides.
