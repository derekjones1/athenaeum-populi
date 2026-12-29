# Physics — subject playbook

This file records the source, what the scan found, what is **Decided**
(Derek's), the authoring rules, and the state of the gates. A line that says
**Recommended** is a proposal waiting for him, listed under "Open, for Derek";
the pages follow it meanwhile. A chapter is run from
`docs/briefs/physics/run.md`.

`docs/authoring-playbook.md` is the shared core. Physics is the second
physical-sciences book: its page, feature boxes, key terms, exercises, and
measured answers are Chemistry 2e's (`docs/subjects/chemistry.md`, which
calls itself the template for the next physical-sciences book), and its
symbolic answers, vectors, and graphs are the Calculus volumes'
(`docs/subjects/calculus.md` on `docs/subjects/math.md`). What it takes from
Chemistry's section page, exercises, notation, measured quantities, and
figures is stated once in `docs/subjects/physics-inherited.md`, which is read
in place of those sections; `chemistry.md` itself is opened for a row under
"Shape rows", for "Graph readings", and for a section named here.

## The name on the site

**The three volumes are labelled Physics 1, Physics 2, and Physics 3 on the
site.** The page title, the shelf card, the sidebar, the breadcrumb, and the
composed search title say "Physics 1". The source keeps its own name wherever
the license needs it: the cover's `source:` and "About this edition", and
every section footer, say "OpenStax University Physics Volume 1", and a link
to the original goes to `openstax.org/books/university-physics-volume-1/…`.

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
  upstream commit of the PDF's build day.
- **The pin postdates the PDF.** 36 upstream commits separate the baseline
  from the pin, nearly all errata. They touch 32 of this book's modules —
  30 sections, Appendix B, and the preface — by a few lines each.
  Where the PDF and the CNXML disagree in one of those modules, the CNXML
  wins, an agent reports the difference, and the parent runs
  `git diff 4e253dc3 HEAD -- modules/<id>` in the checkout before logging an
  erratum (`run.md` §1, step 2): the difference may be a correction the PDF
  predates.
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
Acoustics`. The lock's `authoringStatus` is `in-progress`, and the cover's
`authoring_status` copies it.

## What the scan found

- **Objectives** are in `md:abstract`, the math, Biology, and Chemistry
  shape.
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
- **The keyed pool per section is thin.** Counting a section's own keyed
  Check Your Understanding, Conceptual Questions, and Problems, the median
  section has 8, sixteen sections have 4 or fewer, and two have 1 (1.7
  and 12.4).

## Decided

1. **The page is Chemistry's section page** (`physics-inherited.md`, "The section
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
   (`physics-inherited.md`, "Multiple choice stays open"). A `selfcheck` is for what
   no grader reads: an explanation, a proof, a drawing, "answers may vary".
   **A yes-or-no question whose source answer prints neither word is a
   `multiplechoice`, then a `selfcheck`, where that answer settles it, and a
   `selfcheck` alone where the answer is hedged** (7.3's jogger: "Unless the
   environment is nearly frictionless …"); `chemistry.md`'s `yes-or-no` row makes
   every such question a `selfcheck` alone, and this book does not.
   What the page takes from Chemistry's "Exercises" is in
   `physics-inherited.md`, "Exercises", and Chemistry's shape rows
   (`chemistry.md`, "Shape rows") are taken by name; the rows this book adds
   are under "Answer shapes" below, and how a stem closes is under "Stems, closings, and displays".
   **The page's typesetting is Chemistry's, not Calculus's**: a sentence's
   comma or period is outside the math span, a display equation ends with
   no period, and one symbol against a nonzero number is math with the
   relation, the number, and the unit in prose, also where it states a
   condition — "$a$ = −9.8 m/s²", "$\theta$ = 30°", "$x$ < 1". **A product of
   letters against a number and its unit is set as one symbol is**, "$mg$ =
   98 N" (lint `symbolValueUnit`: the body; `stemValueUnit`: a question). An
   equation, a bare zero, two symbols, an expression on the left with no unit
   after its number, and a range with two ends are all math: `$\sum F_x = 0$`,
   `$t = 0$`, `$E > 0$`, `$x = a$`, `$\sin\theta = 0.5$`,
   `$0 \le x \le 4.88$ m` (lint
   `symbol-given-number-in-math`: one symbol and its number in one span; with
   `punctuation-in-inline-math` and `punctuation-in-display-math`, a sentence's
   stop inside the math; an equation set partly in prose is not refused).
   In a question or a hint, ≤ and ≥ are a math span of their own, and so is
   an angle with its degree: `$x$ $\ge$ 4.88 m`, `$\theta$ = $30^\circ$`.
   **A symbol in a text-in stem, which takes no math, is italic — *F*, *v*₀ —
   as the body prints it.**
3. **Keyed only: a graded item needs a source key.** The graded pool is the
   152 Check Your Understanding items and the 927 keyed chapter-review
   exercises; the 921 unkeyed exercises are omitted, and each footer says
   how many. A section too thin for the practice floor is filled as
   Chemistry's are, from the module's glossary and summary and never from an
   answer the author derived, but for the numeric filler of "The practice floor
   and fillers" (`physics-inherited.md`, "Added items", and "The practice floor
   and fillers" below).
4. **The chapter-level material is a Chapter Review page, the last page of
   each chapter**, where the book prints it: Key Equations, the keyed
   Additional Problems, and the keyed Challenge Problems (220 keyed problems
   in all). A section page carries its own module's Check Your Understanding
   items, Conceptual Questions, and Problems, and is never held to the
   chapter-level sets its module happens to keep.
5. **Figures are the source's rasters through `mediafigure`**, the alt and
   the extended description written from the artwork, as in Chemistry —
   with one exception: **a graph that a graded item reads a value from is
   drawn spec-first** (`apfigure`, as the math books' are), so the value a
   learner reads is the value the key holds. **A figure that gives its data
   as printed labels** — a magnitude beside an arrow, an angle beside its
   arc — **is not such a graph**: nothing is read off a scale, so it stays a
   `mediafigure`.
6. **The seven appendices are reference pages**, as Chemistry's are
   (`chemistry.md`, "Appendices"), under `appendices/`, `<letter>-<slug>.md`.
   **Appendix C's constants are CODATA 2022's**, as Chemistry's Appendix D
   took them (`chemistry.md`, "Appendices"): one rule for both books, since a
   key computed from a constant must use the value the page prints. How they are
   built is "Appendices", under "The gates".

   - **Row filter** (`lookup: true`, and `lookupLetters` in
     `tools/lib/books.mjs`): A, B, C, D, G. Appendix E is formulas; Appendix F
     is the periodic table.
7. **Five Knowledge Checks, one per block of chapters.** The table of the
   blocks, the quota, and what feeds a check are under "Knowledge Checks".

## Answer shapes: the forms ruled on the grader

Chemistry's shape rows (`chemistry.md`, "Shape rows") are taken by name, each
one that the table in `physics-inherited.md`, "Exercises", lists; `yes-or-no`
is amended by "Decided", 2, for a question whose source answer prints neither
word. The rows below are this book's own. Each was probed on the real grader
(`tools/verify/probe-answer.mjs`).

| Row | The keyed answer is | Built as |
|---|---|---|
| `vector` | a vector with unit vectors and a unit ("D = (−5.0 î − 3.0 ĵ) cm", "D = (−20 m) î") | ONE `fillin` keyed in angle brackets with the components at the data's figures and a zero component a bare `0` — `\langle -5.0,-3.0\rangle`, `\langle -20,0\rangle` — under `sig-figs:<n> last-digit:0`; the closing names the unit ("Enter the displacement as a vector, in centimeters."), or the form where the figure gives no unit ("Enter vector $\vec{\mathbf{E}}$ in component form."); the `answerDisplay` is the book's writing, `$(-5.0\hat{\mathbf{i}} - 3.0\hat{\mathbf{j}})\ \text{cm}$`. Components with different figure counts, or of which one needs an allowance, are one `fillin` each ("The figures of a measured key", (d)). **Components whose figure count a plain number cannot show are keyed in powers of ten**, `\langle 1.7\times10^{4},1.0\times10^{4}\rangle`, with a thin space after each power in the display, `$(1.7 \times 10^{4}\,\hat{\mathbf{i}} + 1.0 \times 10^{4}\,\hat{\mathbf{j}})\ \text{m}$`; `17000i+10000j` is `correct` too |
| `vector-along-a-line` | a number times the unit vector of a line ("D = −16 m û", "h = −49 m û") | ONE `fillin` keyed with the signed number; the closing is "Write the displacement as a number of meters times $\hat{\mathbf{u}}$, the unit vector in the positive direction, and enter that number.", the noun and unit the item's; the `answerDisplay` is `$-16\ \text{m}\ \hat{\mathbf{u}}$`. Where the stem also asks the distance, that is its own `fillin`, in the stem's order. Against `-16`, a typed `16` is incorrect, and `-16u` and `-16 m` are the `unit` verdict |
| `magnitude-and-direction` | a magnitude and an angle ("5.83 cm, 211°"; "30.8 m, 35.7° west of north") | one `fillin` per quantity, the magnitude first; the angle's closing pins the reference the source's first print uses, or, for a bare angle, the one the stem's words and the section give ("Stems, closings, and displays"). A second reference the source prints is not a second item. Under "use a graphical method" the keys are the next row's |
| `graphical-method` | numbers, under a stem that says to use a graphical method, or a ruler and a protractor | "Answers measured on a drawing", below |
| `compass-components` | components named by compass direction ("3.8 km east, 3.2 km north") | one `fillin` each, the closing naming which ("Enter the displacement to the east, in kilometers.") |
| `symbolic` | an expression in the stem's own letters | a `fillin` with no `answerForm` unless the stem asks a form.<br>**Closing:** the closing names the letters and what they stand for where the stem does not ("Enter the distance in terms of $v_0$, $a$, and $t$."; "Enter the maximum magnitude of the resultant in terms of the magnitudes $A$ and $B$.").<br>**Unit:** Where the closing names a unit, a unit typed after the right expression is `unit`; a letter of the key or of the question's math is never read as a unit, so `mg m` against `mg` is `incorrect`, and so is `mg N` where the stem calls a force $N$. **The closing names the unit wherever the stem fixes one** ("Enter the velocity at time $t_0$ in m/s, in terms of $A$, $B$, and $t_0$, with exact coefficients."): without it the right expression typed with its unit is `incorrect`.<br>**Display:** The display takes no unit where the letters carry their own (3.6's $A$ and $B$).<br>**Other right forms:** **The item is worked by each method its hint names, each result is probed, and a right form the grader refuses goes in `accept`** (a root of a sum of squares, where the source's form holds an inverse tangent).<br>**An instant, or a function in a letter:** **An answer the source gives at a named instant is keyed there**, in that instant's letter ($t_0$), though the stem asks for a function. **Where the stem gives the function a letter stands for** ($x_1(t) = …$) and the closing asks for the answer in terms of that letter, the answer typed with the function put in is `form`, told to write it with the letter. |
| `function-of-time` | a function of time, or of a place | one `fillin` with no `answerForm`.<br>**Closing:** Scalar closing: "Enter the velocity $v(t)$ in m/s, as an expression in $t$." Vector closing: "Enter the velocity $\vec{\mathbf{v}}(t)$ as a vector, in m/s, with its components as expressions in $t$." End the closing with ", with $t$ in seconds" only where the stem does not give the variable's unit ("…, with its components as expressions in $t$, with $t$ in seconds."), never with a sentence about that unit added to the stem, and add ", with exact coefficients" where a coefficient is a fraction that does not end.<br>**Key:** The key holds a printed coefficient as printed, an exact result at the datum's figures where its decimal ends and as a fraction where it does not, and a letter as printed. A coefficient that must be rounded is not keyed inside a function: the closing prints the form and each rounded coefficient is its own `fillin` under `sig-figs`.<br>**Display:** The `answerDisplay` is the function in parentheses with its unit, `$(10t - 12t^2)\ \text{m/s}$`; one term needs no parentheses.<br>**Not asked:** A function that stands only in the working of a printed answer is not asked.<br>**Sine or cosine:** Where a sine and a cosine are both right, the closing prints the form (`$x(t) = A\cos(\omega t)$`), since the grader marks `2\sin(0.52t)` wrong against `2\cos(0.52t)`; a free sign is fixed in the stem ("Stems, closings, and displays").<br>**In pieces:** An answer given in pieces with one value each is one number `fillin` per interval, each closing with its interval ("Enter the acceleration between $t$ = 5.0 s and $t$ = 11.0 s in m/s²."). |
| `path` | a path, one coordinate as a function of another ("y = ¾x") | ONE `fillin` with no `answerForm`, closing "Enter the particle's $y$-coordinate as an expression in $x$."; the key holds the exact coefficient, `\frac{3}{4}x`, and `0.75x` and `y=\frac{3}{4}x` are `correct` too; the `answerDisplay` is `$\frac{3}{4}x$`. A sketch of the path that the stem also asks for stands in a `followup`, since the source's drawing prints the equation |
| `point` | a point with measured coordinates ("$P_1$(2.165 m, 1.250 m)") | one `fillin` per coordinate, each naming the point and the axis: a pair is not measured coordinate by coordinate (lint `measuredKeyProblem`: `sig-figs` on a pair key) |
| `point-in-letters` | a point whose coordinates are expressions in the stem's letters ("(2a/3, 2b/3)") | ONE `fillin` with no `answerForm`, keyed whole in parentheses, `\left(\frac{2a}{3},\frac{2b}{3}\right)`, a zero coordinate a bare `0`. The closing names the tuple, which says how many coordinates there are and in what order: "Enter the center of mass as a point $(x_\text{CM}, y_\text{CM})$, in terms of $a$ and $b$, with exact coefficients." (lint `pointClosingHits`: a closing with no tuple and no "first"). "with exact coefficients" stands only where a coefficient does not end as a decimal: against $\frac{h}{4}$, `0.25h` is `correct`. The right point typed with unit vectors or in angle brackets is `form`; a point with a coordinate too many, or with a rounded coefficient, is `incorrect`, with a sentence that says which |
| `polar-coordinates` | a point's polar coordinates ("$A(2\sqrt{5}$ m, $1.647\pi)$") | one `fillin` per coordinate. The radial coordinate is a measured number in its unit, at the data's figures, whatever radical the source prints. The angle is entered in radians as a decimal, at the figures (c) below gives the angle in degrees, under `sig-figs:<n> last-digit:<k> decimal`: "Enter the angle coordinate of point $A$ in radians, as a decimal, measured counterclockwise from the positive $x$-axis, between 0 and $2\pi$." k is `0`, and `1` **only where the angle rounded in degrees at its own figures converts one unit away**: 296.6° gives 5.177 against the key 5.176, so `1`; 135.0° gives 2.356 exactly, so `0`. The display is the key with its unit, alone (`$5.176\ \text{rad}$`): "(or $1.648\pi$)" would join two unequal numbers. A multiple of π typed there is `form`, so the closing says "as a decimal" |
| `proof` | "proof" | a `selfcheck` whose model answer is the argument (`calculus.md`, "Rulings on item shapes", 13, "An ask whose printed answer is an explanation or a proof"), written for the page where the source prints only the word, with a footer clause |
| `vector-product` | a vector product of vectors in the $xy$-plane ("−40.1 k̂", "20,000 k̂") | ONE `fillin` keyed `\langle 0,0,z\rangle` at the data's figures, under the `vector` row's form; closing "Enter the vector product as a vector."; the display is the book's writing (`$-40\hat{\mathbf{k}}$`). The grader takes `-40k`, `<0,0,-40>`, and `-4.0\times10^{1}k` alike, and a grouping comma in a unit-vector component (`20,000k`); a comma inside angle brackets is `form`, with a sentence that says so. The stem carries no "without a comma" sentence |
| `zero-vector` | "0" for a vector (a vector crossed with itself or with a parallel vector) | a `fillin` keyed `\langle 0,0,0\rangle` with `accept="0"` and no `answerForm`: `0`, `0k`, and `<0,0,0>` are each correct. The closing is the `vector-product` row's, and for a velocity the `vector` row's, with the item's noun and unit ("Enter the velocity at $t$ = 0 s as a vector, in m/s.") |
| `unit-vector` | a unit vector ("0.8 î + 0.6 ĵ") | a `fillin` keyed in angle brackets with no `answerForm`, so 0.8, 0.80, and 4/5 all grade correct; closing "Enter the unit vector in component form." Where the stem speaks of a zero third component, the three-component twin is in `accept` |
| `whole-number-vector` | a vector whose data are whole numbers with no unit of measure, or whose components the stem's own numbers give exactly but at no one count of two figures or more (data of one figure, or components whose counts differ, in place of (d)'s one `fillin` per component), with a unit of measure or none ("−4 î − 6 ĵ"; the Chapter 9 Review's −1.4 î − 0.4 ĵ). Components that all count the same two figures or more are the `vector` row's | a `fillin` keyed in angle brackets under `decimal`, which refuses a sum left undone, a fraction, and a product left undone but for a decimal number in front of the whole vector (below the tables), and takes `-4` and `-4.0` alike (lint `vectorFormHits`: a `fillin` keyed as a vector of plain numbers, other than a zero vector, a vector of magnitude 1, and an item that closes "Enter the unit vector …", with no `answerForm`). Its magnitude, where irrational, is keyed under `simplified-radical` with the closing "Enter the exact magnitude." where the source prints the radical, or at four figures with "…, to four significant figures." where the source prints a decimal; its angle "to the nearest degree" or "to the nearest tenth of a degree", as the source prints it |
| `unevaluated-arctangent` | an angle left as an inverse tangent ("−tan⁻¹(2)") | a `fillin` keyed `-\arctan(2)` with no form; closing "Enter the direction angle as an exact expression with an inverse tangent, measured from the positive $x$-axis, between $-90^\circ$ and $90^\circ$." `\tan^{-1}(-2)` and `-\tan^{-1}(2)` are correct; a decimal of three or more figures is `form` |
| `polar-pair-in-letters` | polar coordinates in the stem's letters ("(r, π − φ)") | ONE `fillin` per part keyed as the source's pair, no form, with the whole-turn twin in `accept` (`(2r,\varphi-\pi)` beside `(2r,\varphi+\pi)`); closing "Enter the polar coordinates as a pair, the radial coordinate first." `180^\circ-\varphi` is taken for `\pi-\varphi` |
| `either-of-two-vectors` | two vectors joined by "or" | a `fillin` keyed with the first under the `vector` row's form, the second in `accept`; closing "Enter one such vector in component form."; the display names both. A response in parentheses is told that parentheses name a point |
| `order-of-magnitude` | a power of ten alone ("10²", "10⁵¹ molecules", "10⁹ m") | ONE `fillin` keyed as the bare power, `10^{2}`, under `sig-figs:1 last-digit:0`, the display the power with the item's noun. A pure number closes "…, and enter the number as a power of ten."; a quantity, "Enter the distance in meters, as a power of ten.". **An estimate's question says "order of magnitude"**, in its stem or its closing: where the stem lacks the words, a quantity closes "Enter the order of magnitude of the diameter in meters, as a power of ten.", the noun and the unit the item's, and a pure number has the words in the sentence that pins its rounding route or names its table (below), as in "Round each quantity to its order of magnitude first, then enter the number as a power of ten."; an exact conversion needs neither (lint `orderOfMagnitudeHits`: the form, the closing's last words, and an estimate whose question lacks the words; the pinned datum and the rounding route are read). No one-figure value in `accept`. **Every datum is pinned** in the stem or its closing — a printed value in parentheses, or the row of the table of orders of magnitude named — **and so is the rounding route** where the two give different powers ("Round each quantity to its order of magnitude first, then…"; "round only the final number…"). `10^2`, `100`, `1\times10^2` are correct; an unrounded estimate that rounds to the key's power is `form`, told to round to its order of magnitude, only where the question says "order of magnitude" or "orders of magnitude", and `incorrect` where it does not; a first factor of 3.16 rounds down and 3.17 up |
| `dimension` | a dimension ("LT⁻¹", "ML²T⁻²") | a `fillin` with no `answerForm`, keyed in bare capitals, `LT^{-1}`, display `$\text{LT}^{-1}$`; closing "Enter the dimension of $v$ as a product of powers of L, M, and T." — never "or as 1" (lint `dimensionClosingHits`). Above the page's first such item, once: `*To enter a dimension, type capital letters with their powers, as in ML^-3 or M/L^3. A dimensionless quantity has dimension 1.*` — an example that is no item's key (lint `dimensionLineHits`: that the example is no item's key is read). A dimensionless answer is keyed `L^{0}` with `accept="1"`. `L/T` and `T^{-1}L` are correct; a lower-case answer is told to use capitals. "Is the equation dimensionally consistent?" is a `multiplechoice` of Yes and No per part, each stem printing its own equation |
| `prefixed-quantity` | a quantity restated with a metric prefix ("957 ks") | a `textin` closing "Enter the name of the prefix." keyed with the name (`kilo`), then in a `followup` a `fillin` closing "Enter the time in kiloseconds." **A prefix's or a unit's symbol is never a `textin` key or `accept`** (the text grader folds case: m and M, p and P). A symbol or a unit name typed for the prefix is told "Enter the name of the prefix alone." |
| `one-figure-percent` | a percent uncertainty, or an uncertainty, of one figure ("1%", "±2 mm Hg") | a `fillin` under `sig-figs:1 last-digit:0` closing "Enter the percent uncertainty as a number, without the percent sign, to one significant figure." — the figure count is said, because the section teaches that an uncertainty has one (lint `oneFigureHits`). A response that combines percents as a root of squares (5 for the keyed 7, Section 1.6) is `incorrect`, with the hint to the section's rule of adding them: the book never teaches the root of squares. A print of more figures for the same value ("1.00%") is figures only. Where a rounded intermediate gives another key, the closing says which to use |
| `dimension-and-unit` | a dimension and its SI unit, per part | the `dimension` fill-in, then a `multiplechoice` of the exercise's own units, the options in one order on every part, each asking once ("What is the SI unit of …?"). A question that asks only the units of letters is the choice alone, one per letter ("What is the unit of $A$?") |
| `multiple-of-g` | an acceleration as a multiple of $g$ ("11.1g") | ONE `fillin` keyed with the bare number under `sig-figs:<n> last-digit:0`, closing "Enter the average acceleration in multiples of $g$."; the display is `$11.1g$`. `11.1g` typed is `unit`; the value in m/s² is `incorrect`, with a sentence that says a multiple of g is asked. A stem that also names m/s² where the source answers only in $g$ is asked in $g$ alone, and the footer says so |
| `sorted-times` | lettered times of a graph listed by the sign of a quantity there ("e, h"; "i, j, k, l") | ONE `sortbins` for the parts together, whatever their number, from four up (the component takes 4 to 12), the bins the signs, the labels the graph's bare letters in its order; the question ends "Sort each lettered time by the sign of the acceleration there." **A sort that leaves out a part says so in its question** ("The time labeled d is left out."), not in the footer alone |
| `comparison` | two quantities compared by a factor ("twice the kinetic energy", "W(bullet) = 20 × W(crate)") | ONE `fillin` closing "Enter the ratio of the kinetic energy of the first particle to the kinetic energy of the second particle as a single number.", the quantities the item's, in the order the stem compares them; an exact factor is `whole-number`, one from measured data `sig-figs:<n>` (no lint tells a measured ratio given `whole-number`). The ratio the other way round is `incorrect`. A ratio the source prints as "2:5" is keyed as its decimal, `0.40`, in the order of the stem's "ratio of … to …" (gate `ratioStated`). A right ratio typed `20:1` is `form`, told to enter a single number, also under a closing without "as a single number" |
| `two-cases` | each quantity given twice, once for each case the stem allows (Chapter 7 Review's crate, moving up or down the incline) | one `fillin` per quantity and case, the closing ending with its case: "Enter the work done by the applied force in kilojoules, if the crate moves up the incline." A closing that names no case is refused (gate `caseAsked`). A quantity that is the same in both cases is asked once, with no case |
| `count-in-millions` | a count said in millions ("8 million people") | ONE `fillin` keyed with the number of millions, `8`, under `whole-number`, closing "Enter the number of people in millions."; the display is `$8\ \text{million}$`. `8000000` is `incorrect` |
| `money` | an amount in dollars ("$149") | ONE `fillin` keyed with the bare number at the data's figures, closing "Enter the cost in dollars."; a dollar sign in the stem and in the display is `\$` outside math (`\$149`) (lint `strayDollarHits`: an unescaped `$149` with no second `$` to pair with; with `lintHugo`, `\$` inside inline math). `\$149` typed is `correct` |
| `work-in-newton-meters` | a work or an energy printed in N·m ("15 N·m") | ONE `fillin` closing "Enter the work in joules.", its display in J, with a footer clause that the source's newton-meters are asked for in joules. `15 N·m` typed is `unit`. A torque keeps N·m |

What the grader does with a `vector` item, against `\langle -5.0,-3.0\rangle`
under `sig-figs:2 last-digit:0`:

| Typed | Verdict |
|---|---|
| `<-5.0,-3.0>`, `-5.0i-3.0j`, the same with hats, `-3.0j-5.0i` | correct |
| `<-5,-3>`, `-5i-3j` | form: each component to two significant figures |
| `<-5.04,-3.00>`, `-5.04i-3.00j` | form: round to two significant figures |
| `(-5.0i-3.0j) cm`, `<-5.0,-3.0> cm`, and any SI unit after the vector (`m`, `N`, `m/s^2`, `kg m/s`, `km`) | unit: "enter it without the unit" |
| `(-5.0,-3.0)` | form: parentheses name a point |
| `5.8`, `5.8 cm`, or any other number alone, right or wrong | form: the answer is a vector |
| `<-5.0,-3.1>` | incorrect |

A zero component is exact: against `\langle -20,0\rangle`, `-20i`, `<-20,0>`,
and `<-20,0.0>` are each correct, and the key is written with a bare `0`
(lint `measuredKeyProblem`: a key under `sig-figs`). **A zero third component
is part of the answer** (`math.md`, "The dimension is part of the answer"):
`<81,0,0>` is `incorrect` against `\langle 81,0\rangle`, and where both lengths
are right the other one is in `accept` (the `unit-vector` row). A measured
vector's key is always in angle brackets — a key in
i, j, k cannot declare `sig-figs` (lint `measuredKeyProblem`) — and
`unit-vector-form` beside the pair holds the response to the unit vectors where
the stem asks for them. **How a vector is typed is said once on a page,
directly above its first vector item**, in this book's writing (lint
`vector-typing-line`: it knows a vector by the angle brackets of its key):
`*To enter a vector, type it with the unit vectors, as in 3i-4j, or list its components between < and >, as in <3,-4>. No hats are needed.*`

- **A number times a vector is `form` under `sig-figs`**: `0.400(3.00i+7.00j)`,
  a stem's own data unmultiplied, against `\langle 1.20,2.80\rangle`. With no
  form it is `form` too where the question prints the number and every number
  inside (`5.0(2.0i+4.0tj)`), but `2.0(5.0)i+4.0(5.0)tj` is `correct`. Under
  `decimal` a number times a vector is `form` where the number is whole, and
  `correct` where it is a decimal (`0.5(-14i+4j)` against
  `\langle -7,2\rangle`).
- **A minus sign in front of one bracketed vector is read as distributed**:
  `-(5.0i+3.0j)` is `correct` against `\langle -5.0,-3.0\rangle`, since the
  book itself writes a balancing force that way. Under `decimal` it is `form`.
- **A subscripted letter typed without its subscript is `form`**: `m2g/(m1+m2)`
  against `\frac{m_2}{m_1+m_2}g`. The field leaves `m2` as typed. The sentence
  names the letters and says to type an underscore. It is never `correct`, and
  a wrong answer is told nothing. No typing line and no `accept` member is
  needed for it. **A subscript in two parts is one name, however it is
  written**: `v_{1,i}`, `v_{1,\text{i}}`, and `v_{1i}` are the same in a key
  and in a response, and `v_1` typed for it is `form`, or `incorrect` where the
  question prints a $v_1$ of its own.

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

- **A length is keyed to two significant figures, or to three where its first
  digit is 1; an angle to the whole degree.** The closing names the PLACE,
  never a count of figures (lint `drawn-names-place`: a closing with no place):
  "Enter the distance in meters, to the nearest meter."; "…, to the nearest
  tenth of a kilometer."; "Enter the angle in degrees, to the nearest degree,
  measured west of north."
- **The form is `sig-figs:<n> last-digit:<k> drawn`**, n the key's own digits
  (36° is 2, 291° is 3). **k is `1`, and `2` on a three-figure length and on
  every item of a construction that chains more than four vectors.** (lint
  `drawnLengthHits`: a three-figure length; the longer construction is read)
  Every construction is simulated before it is keyed (the author and checker
  briefs say how). **An item that refuses more than about 1 percent of careful
  drawings, every length within 0.5 mm and every angle within 0.5°, is reported
  to the parent, who widens `last-digit` or the place**.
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
- **Where the figure is off its labels ("Figures" below), the hint says to
  draw from the printed values, not to trace.**

### Several questions in one stem

- **Separate question sentences are divided**: one item per question, in the
  source's order, each keeping the givens and its own question (the trapper's
  east, north, and extra distance). A rounding instruction stays on the item
  it is about.
- **One sentence that asks several quantities is repeated whole on each
  item**, which closes with the one it asks ("How far are you from your
  starting point and what is the compass direction of …?").
- **Every printed quantity a part's question asks is owed its own item**
  (`owedMeasures`, `carriedMeasures`, `piecesLacking`): each number, vector,
  coordinate of a point, and exact value; a metric prefix and its number; a
  dimension and its unit; one reply per question of a list. A fill-in carries
  one quantity; a self-check or a multiple choice carries every one it prints;
  a vector is asked whole or by component. Not owed: a value the stem gives, a
  component beside its whole, a value said again, a zero coordinate beside one
  in letters, and an expression printed with a yes or no that a filed `key`
  deviation corrects.
- **An answer that gives a quantity for each of several named things** (two
  cars, three balls) is one item for each, its closing naming the thing as the
  stem does: "Enter the final velocity of ball 2 as a vector, in m/s." (gate
  `replyOfThing`: exchanged keys; with `vectorsOfThings`, a thing whose vector
  has no item that names it; a number under a closing that names no thing is
  listed, not refused).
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
- **Further items that only some parts of an exercise have, where every part
  is asked the same multiple choice, go in a `followup` directly after their
  part's multiple choice**: in the open they stand under the parts answered
  one way and give that choice away (gate `verify:source-keys`: parts with
  one multiple choice each, all with the same options). Several quantities
  that one part asks for, with no such choice, stand in the open.
- **A phrase in the stems, or a sentence in the hints, that appears only on
  items with one kind of key is a leak by contrast** ("with its sign" on the
  negative answers alone): like items are read side by side for it.
- **A `selfcheck` that repeats the stem of the item above it closes "Give the
  reason for your answer."**, its last sentence, word for word (lint
  `choiceSelfcheckStems`: after a choice, a demand for the reason that is not
  the last sentence), and the footer names it — **only where the source's
  stem has no such demand of its own**: a printed "Explain." is kept and
  nothing is added. **After a number the self-check stands in a `followup`**,
  since its model answer prints the number; after a choice it stands in the
  open. **A rubric grades only what its stem asks**,
  and without that sentence the stem asks no reason.
- **A part that points back ("at these times", "at this same time") keeps the
  source's words and has the values after them**: without the words the item
  pairs with its sibling part at the source gate.
- **A "Repeat the preceding problem for …" stem keeps its own words for the new
  condition and drops the clause of the restated text that contradicts it**
  (6.2: "only half the weight" under four-wheel drive).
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
  from the positive $x$-axis, between $0^\circ$ and $360^\circ$." "As a
  vector" stands with the quantity, before the unit, as the `vector` row prints
  it: "Enter the displacement as a vector, in centimeters."
- **A quantity that depends on an interval or an instant which its question
  leaves unsaid has it named in the closing**: "Enter the energy lost during
  the 0.100 s of the ejection, in joules." (9.7's Problem 77 (b), whose
  question asks only "how much energy is lost").
- **A quotient or product unit in a closing is its symbol** — "in m/s", "in
  m/s²", "in km/h" — and one named unit is spelled out (lint `closingUnitHits`:
  a quotient or product unit spelled out in a fill-in's closing).
- **The positive direction of a signed answer is said in one frame, "with … as
  the positive direction"**, the direction the item's: "with upward as the
  positive direction", "with the direction of the object’s motion as the
  positive direction" (lint `positiveDirection`: "as positive" in any other
  wording).
- **A sign the stem leaves free is fixed by a sentence in the stem**, never by a
  form in the closing, which would hand over the answer: "Take the particle to
  move in the positive direction at $t = 0$." A `±`
  typed there is `incorrect`, told that it gives two answers.
- **A downward velocity the source prints positive is asked as a size: "Enter
  the magnitude of the velocity in m/s."** No Source note; the footer says
  that the source's answer prints no direction.
- **A reading that makes an item solvable goes in its stem, not in a note
  after it**, as a plain sentence after the source's own, never in parentheses
  (those are for data, next), and the footer names it: which kilometer took
  which time. A Source note then says what is wrong and
  that the sentence was added. **A stem that places no point is one of these** ("12.5 cm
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
  west of north."). **Where the source answers an angle with ±, the closing
  asks for its size**: "Enter the size of the angle between the initial
  direction of the cue ball and the direction in which each of the other two
  balls moves, in degrees." **`\pm30` typed there is told to choose a sign, and
  that stands**: the sentence sends the learner to the closing, which asks one
  number.
- **An angle's degree in a question string is math** (`$45.0^\circ$`) (lint
  `UNICODE_MATH`: on a fill-in and a multiple choice); body prose keeps the
  plain sign (45.0°), and a temperature is prose in both (−5 °C). A compound
  unit the source prints closed up ("0°C") stays as printed.
- **An `answerDisplay` is the value with its unit, alone** — no "$D$ ="
  (lint `display-names-quantity`), no second form of the same value after
  "or" (two different right vectors are both shown: the
  `either-of-two-vectors` row) — with the direction words a compass
  angle needs (`$36^\circ$ west of north`). **It
  never shows a later part's key**: where the source's expression holds one,
  the display is an equal form that does not, the key stays the source's, and
  the footer says that an equal form is displayed.
- **The unit of an inline vector equation is outside the math in a question
  stem (`$\vec{\mathbf{F}}_1 = 18\hat{\mathbf{i}}$ N`) and inside it in body
  text and a model answer (`18\hat{\mathbf{i}}\ \text{N}$`)** (lint
  `vectorUnitHits`: a unit after a unit vector in a stem; body text and a model
  answer are read); in both, a sum
  of components is in parentheses before its unit.
- **A bracketed product in a stem is braced** —
  `${(\vec{\mathbf{A}} \times \vec{\mathbf{F}})} \cdot \vec{\mathbf{D}}$` —
  so that KaTeX cannot break the line inside the bracket (lint
  `bracketedProductHits`: round and square brackets; bars are not read). Braces change the
  item's hash and nothing a gate reads.
- **A vector item with two axes names them in a sentence of its own before
  the closing**, where the source names one or none: "Take the positive
  $x$-axis to the east and the positive $y$-axis to the north." An item with
  one axis may name it in the closing.
- **A fraction the source prints both ways ("0.40 or 40%") closes "Enter the
  fraction as a decimal."**: `40%` typed there is `form`, told to write it as a
  decimal, and `40` is `incorrect`. So it is under the `comparison` row's
  closing, "as a single number".
- **A datum only the figure gives is not added to the stem**: the item says
  "the figure above" and stands under it, and the alt states the label (the
  trapper's 40°). **A Practice or Chapter Review item directly under a stem
  figure names it**, whether or not it needs a datum from it ("shown in the
  figure above") (lint `stemFigureHits`).
- **A misprint of the source corrected in a stem** (a stray word dropped, a
  missing one supplied) takes a Source note after the item, a footer clause,
  and an erratum: "*Source note:* the stem of the item above leaves out one
  word that the source prints by mistake." **A count in a Source note ("in three
  places of this stem") is counted in the CNXML**, not on the page, where one
  stem may stand over several items.
- **"Answers may vary" with no sample**: the model answer is a sentence
  saying what a good answer contains, then the source's words; the rubric is
  that sentence's clauses.
- **An exact zero is a count**: `0` under `whole-number`, its display with
  the unit (`$0\ \text{m}$`) (lint `exactZeroHits`: the key and its form; the
  display's unit is read).
- **The bar of an average is `\overline`**: `$\overline{v}$` (lint
  `averageBarHits`: `\bar`).
- **Friction's subscript is upright and lower case on every page**,
  `\mu_\text{k}`, `f_\text{k}`, `\mu_\text{s}`, also where the source prints a
  capital, and the footer says so (lint `frictionSubscriptHits`: the subscript;
  the footer's clause is read).
- **A function's value is whole in math**: `$x(1.0\ \text{s})$`, never
  `$x$(1.0 s)` (lint `functionValueHits`: an argument that is one number).
- **A lettered time or point of a graph is upright, `$t_\text{a}$`**, all
  letters alike (lint `italicDescriptiveSubscripts`: an italic `f` only).
- **A display that a phone (390 px) cuts so that the part in view reads as
  complete is broken into rows**, the result on its own row
  (`tools/build/wide-displays.mjs` lists the displays to read; no gate rules
  them). The first of these that fits a display settles it:
  1. **A model answer's source equation that `verify:source-keys` no longer
     reads as the source's once it is broken stays on one row.**
  2. **A display whose part in view reads as complete is broken**: a result
     without its unit ("= −44." with the rest out of sight), a denominator
     without its square, a vector without its last component, a number cut
     between its digits outside an open bracket ("= 14" for 141.4 m), a product
     or sum in view whole with its result out of sight.
  3. **Where one display of a worked example is broken, every other display of
     that example whose result is out of sight is broken too, and displays of
     the same form are broken alike.**
  4. **A row visibly cut scrolls and stays**: cut in mid-symbol, or with its
     part in view ending on a relation or an operation sign, or inside a bracket
     still open.
- **A row of a display never ends inside the side of an equation that stands
  before its relation sign** (lint `brokenRowHits`: a row that opens on + or −
  and carries the relation, under a row that has none): read alone, the second
  row is another equation. A display whose rows are separate equations is
  aligned on "=", and is `gathered` where that is too wide for a phone.
- **A kinetic energy is $K$ and a potential energy $U$, with their subscripts**,
  also where the source prints KE (lint `twoLetterEnergyHits`: `KE` or `PE` in
  math, bare or in `\text{}` or `\mathrm{}`; one in a subscript or in the
  braces of another command is not read), and the footer says so. **A number
  put into an equation keeps its unit** where the result has one (lint
  `bareNumberHits`: a grouped number alone in parentheses, `(1{,}200)`).
- **What the source writes in two ways from page to page stays as each page's
  module has it, and is no finding**: a thin space before Δ in a product or
  none, "km/hr" in body text, a unit before a unit vector with or without
  parentheses, "sun" and "Sun", "canceled" and "cancelled", "the Earth", "$z$
  axis" without its hyphen.
- **A hint that names a conservation law has the article**: "Write the
  conservation of momentum for …", on every page (lint `lawArticleHits`).
- **A hint that sends the learner to the direction-angle rule adds "and give
  the angle in the range the question names"**, since the body teaches a
  negative angle in the fourth quadrant.

## The figures of a measured key

**The key is what the data give, to the figures the data give**, by
Chemistry's rules (`physics-inherited.md`, "Numeric keys"; "Measured quantities"), a
whole-number datum counting every printed digit (40 km is two figures).
Chemistry has no rule for an angle, a root of squares, or an arctangent, so
this book adds five, (a) to (e), and the rules after them:

- **(a) A stated angle counts its printed figures as a factor does**: 40° is
  two figures, 45.0° three. A compass word (north, northeast) and an angle
  written with π are exact. The angle is counted as the stem states it, never
  converted: 23° west of south is two figures, though 247° has three.
- **(b) A magnitude found from components keeps the last place of its least
  precise component**, as a sum does, since an error in a component never
  grows in the magnitude: legs of 6.0 km and 13.0 km give 14.3 km.
- **(c) An angle from an arctangent**: the acute angle to the nearer axis
  takes the figures of the ratio; an added or subtracted 90°, 180°, or 360°
  is exact, so the last place carries (31.0° gives 211.0°).
- **(c), the inverse cosine.** An angle found from a scalar product is read
  the same way: the acute angle to the nearer of 0°, 90°, or 180° takes the
  figures of the cosine, and a subtraction from 180° is exact. Three-figure
  components give 131.9°; two-figure components give 64°, 151°, 77°.
- **(d) A vector's components are each counted from their own data.** Where
  the counts agree the vector is one item; where they differ it is one
  `fillin` per component, since `sig-figs:<n>` takes one n (components the
  stem's own numbers give exactly stay one item, under `decimal`: the
  `whole-number-vector` row). Where one component
  needs an allowance, the vector is one `fillin` per component and only that
  component takes its `last-digit:1`.
- **(e) Two figures at least.** Where strict counting — of a subtraction that
  nearly cancels, of a one-figure angle, of data that all have one figure —
  would leave a key ONE significant figure, the key keeps two, but for the
  exception below, the `one-figure-percent` and `order-of-magnitude` rows, and
  a question that itself asks for one significant figure (1.5's height of the
  atmosphere):
  −1.3 where the components' places give −1, −34 km where a 5° climb gives
  −3 × 10¹. The one-figure answer typed is `form`,
  never `incorrect`. The footer's figures clause covers them. **So does a
  one-figure datum beside two-figure data** ($t$ = 5 s with 30 m/s gives 180
  m/s; a 0.3-m jump gives 0.49 s).
- **(e), the exception: a measured key whose data give one figure and whose
  unrounded value is a whole number of one digit takes
  `answerForm="decimal"`** — −1 km from 3 km and 2 km, 2 m/s
  from $10 - 4t$ at 2 s — so that `-6` and `-6.0` are both correct, `-3-3` is
  `form`, and `-6 m/s` is `unit`. Its display is the bare digit with the unit
  (`$6\ \text{min}$`), never "6.0". `sig-figs:1` refuses the honest `-6.0`, and
  `whole-number` stays for counts.
- **A tie, and a value that rounds twice across a boundary, are keyed under
  `last-digit:0` with the other rounding in `accept`**: 525 is `530` with
  `accept="520"`, −8.225 is `-8.23` with `-8.22`, 0.4949 is `0.49` with `0.50`
  (0.495 on the way), 59.47 is `59` with `60`. Without the member the value at
  one more figure is `incorrect`: 0.495, and the source's own 59.5. Never
  `last-digit:1`: it takes 540 too. **Every exact tie takes the member, also one
  that rounding half up and rounding half to even send the same way**: 1.75 is
  `1.8` with `accept="1.7"` (9.4's Problem 51) (gate `tieUntaken`: a list, where
  the source's solution prints the arithmetic). **So is a value beside a
  rounding edge that a rightly rounded intermediate carries across it**: 21.950 is `22.0` with
  `accept="21.9"`, since 16.7 − 4.88 taken as 11.8 gives 21.90 (7.1's Problem
  39 (b)).
- **A scalar whole-number key whose zeros hide its count is plain, `300` under
  `sig-figs:2`** (`physics-inherited.md`, "Numeric keys"); a vector's components of
  that kind are in powers of ten (the `vector` row).
- **A scalar key of five or more digits is keyed in powers of ten**,
  `1.87\times10^{4}` with the display `$1.87 \times 10^{4}\ \text{N}$`; a
  key of four digits or fewer is plain. Either typing is `correct` under
  either key (lint `plainLongKey`: on Physics and Chemistry, a plain key with
  five or more digits before its point; a key under `whole-number` and the
  display are not read).
- **A printed negative angle is keyed negative.** Where the source prints a
  direction as a negative angle (−63.5°), the key is that angle and the
  closing gives its range ("measured counterclockwise from the positive
  $x$-axis, between $-180^\circ$ and $180^\circ$"): the source gate holds a
  key to the print's sign.
- **`last-digit:1` is never set on a vector.** (lint `vectorLastDigitHits`) It would loosen every
  component, and a response wrong in one component by a unit in the last
  place would pass ((d) says what is done instead). **A tie in one component leaves the vector one item**: the other rounding is
  written in `accept` as the whole vector, `\langle -1.5,1.8\rangle` with
  `accept="\langle -1.5,1.7\rangle"` (9.5's Problem 59). **A vector key
  under `decimal`, or with no `answerForm` (a zero vector, a unit vector, a
  vector whose components are expressions in a letter), gets no sentence on a
  near miss or a sign slip, and that stands**.

**`last-digit` and `accept` are set by where the number comes from:**

| The number | `last-digit` | `accept` |
|---|---|---|
| every datum is in the stem or the figure | `0` | — |
| the stem's parenthesis names the table that holds a datum — a row of the page's own table, another section's table, or an appendix | `0`, in place of Chemistry's `1`: the value named is the one value to use | — |
| the learner fetches a measured value and the stem names no table for it (1.3: 100 km/h in miles per hour) | `1`, only here, since another table prints one more or one fewer digit | — |
| two routes end one unit apart | `0` | the other route's value, as for a tie |
| the key corrects the source, and the source's print, rounded to the key's figures, is ONE unit of the last figure away | `0` | that rounded print, so that the source's print is still right, once it is seen to grade so (gate `verify:source-keys`: a measured key whose print has the key's sign and unit) |
| the key corrects the source, and the print is two or more units away | `0` | not the print (gate `verify:source-keys`: a measured key whose print has the key's sign and unit) |

In every row a tie, a double rounding, or a rounding edge also takes the other
rounding in `accept` (above).

A corrected key never takes `last-digit:1`, which also passes the neighbour on
the far side: 4.3's Problem 59 (a) is `15` with `accept="16"`, and 14 is a wrong
method's answer. Every corrected key of the book has this form (lint
`corrected-key-last-digit`: no `last-digit:1` or `2` on one).
`polar-coordinates` and `graphical-method` have their own rules above.

**Before a key is ruled a correction, the print is compared with the key
rounded to the print's own figures**: 150 kg printed for 154 is a difference of
figures only.

**A key that differs from the print only in its figures is not a
correction:** it takes no Source note, no erratum, and no
`DISCLOSED_DEVIATIONS` entry, and the footer carries one clause for them
all. There are two clauses, word for word (gate `verify:source-keys`):

| The page has | The clause |
|---|---|
| a key that differs from the print only in its figures and is not `drawn` | "answers are given to the significant figures their data support, so some differ in their last digits from the source’s printed answers" |
| a `drawn` key | "the answers to the exercises that call for a graphical method are given to the place that a careful drawing supports, which each question names, so some differ in their last digits from the source’s printed answers" |

Each stands on a page with such a key and on no other. A key that differs in
VALUE is a correction, with all three (`physics-inherited.md`, "Source defects and
Source notes").

**A corrected key whose fault is a wrong sign or direction takes the same
note as any other:** "*Source note:* the
answer graded here is not the one the source prints for the displacement; the
source’s value does not follow from the stem’s data." It names the quantity
and, after that name, never says "sign", "direction", "opposite", or
"reversed": any of them hands over the answer, the printed magnitude turned
around. The erratum holds what is wrong (lint `corrected-key-note-template`:
the note's form and the four words; a note that names no quantity passes).

**"Does not follow from the stem's data" is a claim, printed only after the
source's value has been tried from rounded intermediate results, on every other
reading of the stem, and with the section's own formula.** Where one of them
gives the value, the note names that reading instead, with no number that is a
key: "The source takes the 1200 kg not to include the fuel." (9.7's Problem
81).

**A response at fewer figures than the key is `form`, also where the stem's
own wording invites it:** 360 for the key 361 yd, from a learner who reads
"about a 100 yd" as one figure, is told to round to three significant
figures. **The source's shorter print gets no `accept`**: an accepted 0.40 beside
the key 0.403 is still `form` under `sig-figs:3`, and 0.400 is then `correct`.

**A wrong method's answer that rounds to the key at fewer figures** (90 against
89) is told that it agrees as far as it goes, and one at more figures (153
against 150) is told "That value is right — now round it", which the grader
cannot tell from a right value left unrounded. **The grader stays, and nothing
is done where an item's neighbour is a known wrong method** (90° in the Chapter
4 Review's Problem 85), since a second attempt at two figures is then refused.

**A worked example's result keeps the source's count of figures.** The digits
a later step carries, and a result that is wrong, are "Worked examples and body
claims"'s. So an example can show 43.3 m where a like item takes two
figures; the grader's `form` verdict tells the learner who copies it ("That
value is right — now round it to 2 significant figures."), and nothing is
marked wrong. **The page prints no sentence about this:** the closing of each
item, the verdict, and the footer's clause carry it.

### The value of $g$

The source prints 9.8, 9.80, and 9.81 m/s². A learner is told which to use, or
gets another third digit and is told only that the answer is wrong.

- **An item whose key needs $g$ and whose stem prints no value gains the
  sentence `Use $g$ = 9.80 m/s².`**, word for word (lint `gravitySentence`: its
  words; an item that lacks it is not refused; with `gravityUnsaid`, a list, only
  where the source's solution prints 9.8, 9.80, or 9.81). The stem includes
  its figure and whatever the item repeats from an earlier part. The value
  counts three figures, and `last-digit` stays `0`.
- **It stands after the stem's last source sentence and before "Enter …"**; on
  a `multiplechoice`, a `textin`, or a `selfcheck` it is the stem's last
  sentence, but for "Give the reason for your answer." or the question a
  multiple choice closes with, which follows it, and in a `textin` it is
  `Use *g* = 9.80 m/s².` (lint `gravitySentence`: on a fill-in, all but a source
  sentence that stands between it and "Enter …"; on the others, any other
  sentence after it, and that closing set before it, which on a choice is
  known only where the stem asks something earlier and its last question
  prints every option).
- **A stem that prints its own value keeps it, at its own figures**, and takes
  no sentence (lint `gravitySentence`: the sentence beside a value of the
  stem's own). A stem that gives another world's value and also needs
  Earth's takes it (15.6's pendulum, taken from Earth to the Moon).
- **An item that asks for $g$, or whose key is 9.8 or 9.80 in any unit or
  sign, takes no sentence** (lint `gravitySentence`: a closing "Enter the
  acceleration due to gravity" or "Enter the value of $g$", a fill-in's key,
  and any other key or result with its m/s²): the sentence would print the key.
  Such an item is reported to the parent.
- **The key is computed with 9.80**, whatever value the source's working used.
- Worked examples and body text keep the value the source prints.
- **$g$ is a magnitude and stays positive**; the sign written in front of it
  gives the direction. A body sentence that calls $g$ negative is corrected,
  with a Source note.
- **The Moon's $g$ is printed four ways in this book**: 1.67 m/s² in 3.5
  (m58286), 1.62 and 1.67 in 5.4 (m58298), 1.6 in the text and 1.62 in an
  answer of 13.2 (m58346), and 1.63 in 15.6 (m58366). NASA gives 1.62. An item
  keeps the value its stem prints; 1.67 in a body sentence or a caption stays
  as printed, with Section 3.5's note. The values readings of Chapters 13 and
  15 list each. **Section 5.4's Problem 41, whose stem prints no value for the
  Moon and cannot be answered without one, carries the added sentence "Take the
  acceleration due to gravity on the Moon to be 1.62 m/s²."**; the footer names
  the sentence, and its keys are not corrections.
- **A print the source worked with 9.81 is not a correction**: a key that
  differs from it in the last digit for that reason alone takes no Source note
  and no erratum (Section 7.4's Problem 75 (c), 49.7 kN, where 9.80 gives
  49.6; both round to its two-figure key). The keyed solutions that show their working use 9.8 or
  9.80, which are one value. The values reading lists any other it meets.

## Worked examples and body claims

- **The author corrects a computed number, a table's cell among them, while
  drafting. A false rule, a loose sentence, and a false or dated statement
  about the world are transcribed as printed and listed in the ledger, and the
  page changes when the parent rules.** Every register entry named below
  (`SECTION_TABLE_NOTES`, `DISCLOSED_DEVIATIONS`) and every erratum is the
  parent's to file; the author reports the case.
- **An example prints the parts the source titles and no others**: a part it
  leaves out is not supplied (gate `verify:source-coverage`). An example's figure may stand between its problem
  and its Strategy, as in the source.
- **A boxed equation (`equation-callout`) is an `equationbox`**:
  `{{< equationbox >}}`, the `$$…$$` display, and `{{< /equationbox >}}`, also
  where the box stands in mid-sentence. It holds displays and nothing else —
  one, or the few the source boxes together (15.1's six) (lint `onlyDisplays`:
  a callout that holds only displays, and a box that holds anything else). A
  boxed law or definition with a title is a `titledbox` (next).
- **A titled law or definition (a `<note>` with no class and a `<title>`) is a
  `titledbox`**: `{{< titledbox title="Newton’s Second Law of Motion" >}}`, the
  note's paragraphs and displays as the source orders them, and
  `{{< /titledbox >}}`. It is the equation box with the title in bold on its
  first line, and no icon. The title is the source's, word for word (gate
  `verify:source-coverage`: the titles and their order; the words of a box are
  read), with no bold marks and no added period; a letter that is a symbol is math ("Summary
  of Kinematic Equations (constant $a$)"). The body does not print the title
  again. The title is not a heading, so the table of contents does not list it.
  **Interactive and Problem-Solving Strategy boxes and the objectives stay info
  callouts** (lint `titledCallout`: a law in a titled callout, on a numbered
  section only, since a Knowledge Check opens with one of its own; with
  `titledBoxShape`, one of these in a `titledbox`).
- **A computed number that is wrong at the source's own figure count is
  corrected, in an example and in the body, with a Source note** that gives the
  arithmetic (the silver coin's 20.0 cos 20° = 18.8 m, printed 18.9) (lint
  `printedArithmeticHits`: a chain of numbers and units in math is worked out
  and held to its result; a member with a letter in it, a number in prose, and
  a result in another sentence than its working are not read). **The note
  stands directly after the last part of the example that it corrects**: before
  the Significance where it speaks only of the Solution, after it where it
  speaks of a sentence there.
- **After a correction the example's conclusion and every later use of the
  number are read again** (9.6's depth below Earth's surface, in kilometers and
  in miles).
- **A number that a problem GIVES is never changed, also where the world
  contradicts it**: a note says so (9.6's length of a bond in salt). **Data
  given as "From Appendix D" are the values that appendix's page prints** (lint
  `appendixDataHits`: each datum with a unit after those words; it does not know
  the row).
- **An example carries its digits, in every section**: a result is printed
  rounded where it is found, a later step that uses it prints it there with the
  digits carried (`physics-inherited.md`, "Numeric keys"), and a result that
  moves when they are carried is corrected, never only reported. Carried digits
  take their Source note; **a printed intermediate that is right at its own
  figures (29 N for 28.5 N) takes no erratum**.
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
  be zero"), and the note is read against every key and `accept` of the page.
  Loose points of a Summary share ONE note, under the list.
- **A cross-reference that credits another section with a result ("we showed in
  Section X") is opened before it is made a link.** Where that section does not
  hold the result, the sentence names the place that does, with a Source note
  (4.4 credits Section 4.1 with a result of its own). **An example that the
  text credits with an equation is searched for that equation in the same way**
  (9.2: the source credits the *Enterprise* example with a relation that the
  iPhone example obtains). A sentence that speaks of "an earlier example" names it
  and links its section, or says "above" (lint `earlierExampleHits`: one with
  no link, no section, and no "above" in its sentence).
- **A symbol in a key term is the one the section uses for the quantity**
  (lint `keyTermSymbolHits`: a subscripted symbol that stands nowhere else on
  the page), with a
  Source note after the list and a footer clause where the source's entry has
  another (9.7's rocket equation, $m_0$ for the printed $m_\text{i}$). The
  Chapter Review's table of key equations keeps the source's.
- **A Source note that corrects a paragraph stands after that paragraph, and
  where a figure comes between, it opens by naming what it corrects** ("The
  paragraph above the photograph says that…"): under a figure a bare note
  reads as a correction of the caption.
- **A Source note about a model answer stands inside it, after the source's
  words; a note about a stem stands outside, after the item** (lint
  `answerNoteHits`: a note after a `selfcheck` or a `followup` that says "the
  model answer", "this answer", or "the answer above"). Outside, a note about a
  model answer is read before the item is answered, or while its `followup` is
  still hidden.
- **No note tells an unanswered item's answer or its knowns**, a neighbouring
  item's included, nor prints ten times or a tenth of a key.
- **`verify:source-keys` reads a model answer without the note inside it, and
  the source's answer must then stand whole.** A note that only comments on that
  answer (what it leaves out, where it holds, what its drawing gets wrong) needs
  its erratum and no `DISCLOSED_DEVIATIONS` line.
- **A false statement in a model answer is corrected in the answer, never left
  above a note that denies it** (`physics-inherited.md`, "Selfchecks"; 9.5's CYU
  9.9). A note that says the page added to the answer or changed it ("… is added
  here") needs the erratum and a `solution` line in `DISCLOSED_DEVIATIONS` (gate
  `ANSWER_CHANGED_NOTE`: the line; the erratum is not read).
- **A value in a `followup`'s model answer that the exercise's own fill-in
  keys is printed at the key's figures**, or followed by "(173 m to three
  significant figures)" (lint `followupValueHits`: a value with its unit).
- **A stem that prints one speed in two units that do not agree keeps both**;
  the key is worked from the SI value, and a Source note says that the two are
  not the same speed and which one the graded answer uses (3.4's 26.8 m/s and
  100 km/h).
- **A worked order-of-magnitude estimate keeps the source's rounded steps**
  (Example 1.6): rounding at each step is the method the section teaches, so
  `physics-inherited.md`'s rule against carrying a rounded value is not applied to it.
  An item on such an estimate pins which route it takes (the
  `order-of-magnitude` row).
- **A statement about the world that the claim pass finds false or dated is
  kept in the source's words with a Source note that gives the fact and links
  its authority**, and the note prints no number an item asks for. **A note
  that corrects a constant also gives the number the text computes from it, as
  the corrected constant makes it** (5.4: the Moon's 1.62 m/s², and the 8.1 N
  that the 5.0-kg object then weighs).

## The practice floor and fillers

The floor is the `default` profile of `BOOK_RULES`: two items per objective
group and five per section, each group with one that is auto-graded. It is
met with keyed items and fillers under `physics-inherited.md`, "Added items".

- **The keyed items per objective group are counted before any filler is
  written**, and an objective a keyed exercise serves as well as its own is
  looked at first: Section 2.2's Problem 39 stands under the direction angle,
  its first step.
- **An objective that contrasts two kinds is filled with a choice between the
  two that quotes or describes one case** (vector equation or scalar
  equation), never a cloze on one half of the pair.
- **A cloze's everyday synonyms are tried on the grader before it is
  kept**: a sound one goes in `accept`, whether or not the module prints it,
  in place of `physics-inherited.md`'s "An `accept` member is one of two things" ("way"
  for "direction"; "guesstimate" where another section prints it for the key), and
  where the stem itself prints the synonym, another sentence is chosen (gate
  `acceptUnprinted`: a list of the members the module does not print, a
  leading article folded as the grader folds it). **A term the book teaches
  as a different thing is no synonym, however near** ("dimensions" for
  "units"). The key
  and each synonym followed by the noun after the blank are members too
  ("average location") (lint `clozeNounHits`: the key with its noun). A
  section with one keyed exercise (1.7, 12.4) is filled this way, up to the
  floor.
- **A numeric filler asks for a number the page prints nowhere**: a filler on
  the data of a worked example hands over its key (the floor's area in
  Section 1.6). It stands only where a rule the module states settles it, and the
  objective is still short of the floor after its keyed exercises and its
  sentences. New data are the author's, and the footer says so.
- An author's own item is given givens of its own; one that reuses an exercise's
  givens fails (gate `driftedFrom`: an item that reads as a source exercise).
  It fails too where it stands between two items of one exercise, opens with a
  sentence of eight words or more of an exercise's item, or prints three
  quarters of a lead-in: one that must stand above a keyed `selfcheck`
  (`physics-inherited.md`, "Order inside a group") goes above that exercise's
  first item, and every added item is in words of its own.
- **A hint to a text-recall item names the subsection, never the one sentence
  or the one bold term that is the key** ("look for the term set in bold")
  (lint `rereadSentenceHits`: on every hint, one that says to reread, look at,
  or go back to a sentence; "the sentence that follows…" and a bold term are
  read).
- **No hint of the page prints a text item's key or a member of its `accept`,
  or a regular plural of either, whatever group the hint stands in**: "the
  equation for the net external force" gave away the key `external force` of
  another group (lint `hintPrintsPageKey`: all but a one-word key or `accept`
  member of the working vocabulary, a closed list (force, mass, weight,
  direction, line, unit…), in another item's hint, which the checker reads).

## Figures

`physics-inherited.md`, "Figures", with what vectors add.

- **In an alt, an arrowed letter is "vector A"; a hat is words ("i hat", "u
  hat")**, since a screen reader takes the accented glyph for another letter;
  **a Greek letter and a numeral subscript are glyphs (θ, φ, D₁)** (lint
  `greek-word-in-alt`: a Greek letter spelled out in a `mediafigure`; with
  `altGlyphHits`, an arrowed or a hatted glyph); "sub" stands only where no
  glyph exists ("A sub x", "D sub AB"). **A person in a picture takes no pronoun**:
  "a soccer player runs with the ball close in front", never "at his feet" (9.1)
  (lint `picturePronounHits`: he, she, and their forms; "they" is read).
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
  is nearer the $x$-axis than the position printed beside it). **Where an example
  works that result out below the figure, the note stands after the example's
  Significance**, since under the figure it would give the result before the
  solution (the blue puck of 9.3 and 9.4). **The arrows of a drawing that shows
  a sum are measured across its "=" sign**: where they do not add up, a note says
  so (9.2).
- **A caption that names its parts "(a)" and "(b)" has them named in the alt, or
  in a Source note under the figure that says which drawing is which** (lint
  `captionPanelHits`: no letter in either; the image is not read).
- **A misprint in a caption is corrected there, with a Source note directly under
  the figure**: "*Source note:* the source’s caption has “the bottom diagram show
  the pucks”; the verb here is “shows”." The footer says "one word of the caption
  of … corrected, with a Source note".
- **A chapter number printed inside an image that is not a chapter of this
  volume takes a Source note under the figure**: "the chapter numbers printed in
  the diagram are not chapters of this volume, which ends at Chapter 17" (8.5's
  forms of energy).
- **An item that reads a figure higher on its own page links it.** The
  `mediafigure` takes an `id`, lower-case words joined by hyphens, and the
  stem's own words for the figure are the link: "Take the human lifetime from
  [the table of orders of magnitude above](#orders-of-magnitude)". A figure
  directly above its item has no `id` and no link. The lint holds the id's
  form, that it is one of a kind on its page, and that a stem's link names a
  figure above the item.
- **A diagram wider than a phone's column has an "Enlarge figure" link on a
  phone.** The template writes it, and nothing is authored
  (`docs/authoring-playbook.md`, `mediafigure`; two browser tests).
- **One image file has one alt**, wherever the book shows it: the second page
  copies the first's, word for word, after the first's last round (lint
  `image-with-two-alts`).
- **An image inside a keyed answer that is the stem's own figure again is not
  shown and owes no `selfcheck`** (Section 2.2's Problem 37, whose copy letters
  the fifth vector F where the stem's figure has E; the page follows the stem's
  figure and the footer says so).

## The footer

`physics-inherited.md`, "The footer", gives the census, the rule that it prints no key,
and one phrase per kind of item. A footer that prints a text item's answer or a
member of its `accept` is a lint error (`tools/lint/footer-text-key.mjs`, where
the item has no `answerForm`), and so is one that prints a multiple choice's key
of three words or more, or with a word of six letters or more, written with no
comma, period, slash, or math, that its own
question does not print, in a quotation or in a clause that names one
multiple-choice item (lint `footer-prints-choice-key`); the fix-check reader
still reads for any other multiple choice's key and for a key said in other
words. **A clause says what the page changed, never what an answer is**, its sign
included. **Counts are words below ten and digits from 10** (lint
`footerCountHits`: a count from ten up; with `boxFooter`, the box counts). The
clauses, each where the page has the thing:

| The page has | The clause says |
|---|---|
| boxed equations | how many, kept in boxes ("its nine boxed equations kept in boxes"); for one, "its boxed equation kept in a box" (lint `boxFooter`) |
| worked examples | how many, set as prose, with the parts the source titles |
| keyed exercises | how many of each set, carried as how many items of each kind; how many without a printed answer are omitted |
| Check Your Understanding items | how many, as how many items, at their source positions, without their label, "their printed answers serving as the keys rather than appearing as text"; "as the model answers" (for one, "as the model answer") where every one of them is a self-check |
| a Problem-Solving Strategy box | "the Problem-Solving Strategy rendered as a callout" |
| added closings | a sentence added after each FILL-IN stem naming what to enter |
| a question or a sentence added to another kind of item | which items, and what it does: "a question added to each of the two multiple-choice items on units naming the constant it asks about"; "a sentence asking for the reason added to that self-check’s stem" |
| a sentence added to a stem to settle its reading | each, by its exercise and what it says, with no value that is a key |
| a size asked for a printed direction | "the magnitude alone asked for …, where the source’s answers print no direction" |
| a sort that leaves out a part | the parts joined, and the one left out |
| divided exercises | one item per question or per quantity, what each stem keeps, and **the words of the lead-in or of a closing sentence that a part leaves out** (a given or a condition; not the question of another part), since both source gates pass them (gate `unprintedLead`: a list under `verify-source-coverage --verbose`, less a bare "Explain." that a self-check of the exercise prints and a cut-off question that an earlier part prints): "the rider’s mass left out of the question on the momentum of the bug, which does not use it" (Chapter 9 Review's Problem 94) |
| the vector typing line | ", and a line on how to type a vector above the first item that asks for one" (lint `typingLineFooterHits`: "type a vector" in the footer) |
| "Explain" left out | the questions whose printed answers give no explanation |
| a `followup` | the further item appears once the one before it is answered correctly, and any change of source order, naming nothing it hides |
| figures | how many, re-encoded as WebP, alts written from the artwork, how many extended descriptions |
| a graph redrawn as an `apfigure` | that it is redrawn from its printed values, since a question reads values from it, and every difference from the source's drawing: "the graph of the force … redrawn from its printed values, since questions read values from it, with a tick mark at every meter, a label added at 10.0 m, … and the line in black" |
| keys at other figures | the clause or clauses of "The figures of a measured key" |
| corrected keys, body corrections, and added notes | each named, no value given |
| an exercise the source asks in two sections | on BOTH pages: "the source asks about the trapper’s walk in Section 2.1 as well, so two of this exercise’s answers repeat that section’s"; "the question about two equal vectors is also asked in Section 2.1" (lint `exercise-in-two-sections`: two exercises that open with the same sentence of eight words or more) |
| fillers | how many, and where each one's sentence is |
| titled boxes | how many, kept as boxes with their titles ("its two titled boxes kept as boxes with their titles"; for one, "its titled box kept as a box with its title") (lint `boxFooter`) |
| the sentence giving $g$ | "a sentence giving the value of $g$ added to each question whose answer needs it and whose stem gives none", once (lint `gravityFooter`: its words, where an item carries the sentence and only there) |
| a Chapter Review page | its own opening and census (`docs/briefs/physics/author.md` §3a) |
| the rest | numbered references described, a simulation given as a link, long displays broken, punctuation left off displays, one typo corrected |

## Interactive boxes and simulations

The book's 48 Interactive boxes (`<note class="media-2">`; 9 of them hold an
embedded `<iframe>`) point at 49 different `openstax.org/l/…` addresses. Each
was followed: 46 land. Three do not answer a script, all
in Chapter 13:

| Section | Address | Result |
|---|---|---|
| 13.4 Satellite Orbits and Energy | `openstax.org/l/21sloandigskysu` | redirects to an `http:` page at `cas.sdss.org` that did not answer |
| 13.7 Einstein’s Theory of Gravity | `openstax.org/l/21galacenter01` | `galacticcenter.astro.ucla.edu/science.html`, 404 |
| 13.7 Einstein’s Theory of Gravity | `openstax.org/l/21galacenter02` | `eventhorizontelescope.org`, 403 (refuses a script; to be opened in a browser) |

A box is Chemistry's `link-to-learning` row (`physics-inherited.md`, "The section page, in order", 1):
`**Interactive**`, the link covering the noun phrase that names the
destination, the source's own address kept; a simulation is linked, never
embedded (the page loads no third-party frame), and what a learner sees in a
simulation is not graded (`physics-inherited.md`, "A keyed exercise whose answer comes
from a linked simulation"). An address that no longer lands is disclosed in the
footer and logged as an erratum by Chemistry's rule, from the book's own
register, `data/verification/external-links-physics-1.json`, which `node
tools/build/check-external-links.mjs content/physical-sciences/physics-1
--register data/verification/external-links-physics-1.json` writes. Each book
has its own register (the tool refuses any other).

## Answers that are a drawing

27 keyed chapter-review answers and 4 Check Your Understanding answers are
a figure: a sketched graph, a free-body diagram, a vector construction.
Chemistry's `drawing` row is the form (`chemistry.md`, "Shape rows": a
`selfcheck` whose model answer shows the source's answer figure with its
description, the rubric naming what the drawing must show):

- **The model answer is the source's answer figure, its description, and a
  sentence or two that give what the drawing shows**: each level with its
  interval where the graph has a scale, the shape in relationships where it
  has none. No interval is graded on its own.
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

The last page of each chapter, `chapter-review.md`, titled "Chapter N
Review". It holds the chapter's Key Equations as one table and every keyed
Additional and Challenge Problem in the source's order, as fill-ins wherever
the answer can be typed.

- **Its form** is in `docs/briefs/physics/author.md` §3a, and
  `tools/lint/physics-review.mjs` holds it: title, `source_review`,
  description, weight, lead paragraph, headings, table, item placement, footer
  opening, and the vector typing line. The landing's bullet is held there too,
  naming the sets the source chapter keys (Chapter 8 has no Challenge Problems),
  and `layouts/_partials/landing-links.html` links it to the page.
- **What a section page has and this one does not**: objectives, Summary, Key
  terms, Practice, a floor, fillers, and objective groups. Nothing is added to
  the page.
- **A key equation the source stacks.** One source row is one page row. A cell
  that stacks equations under a brace is one cell, `$\begin{cases} … \\ …
  \end{cases}$`. A cell that stacks them with no brace is `$\begin{aligned} …
  \end{aligned}$`. Never split such a cell into rows: words before
  the brace ("A = B ⇔") belong to all of its lines. The gate folds the print's
  line breaks in a name, the comma or period that ends an equation, and the
  Greek capitals Τ and Β typed for T and B. A source column that is
  empty is dropped.
- **"Key equations" is the page type's name, in the plural**, on the landing's
  bullet and in the page's first line, also where a chapter has one (Chapter
  1); that page's footer says "the one key equation".
- **A key equation stands as the source prints it, with no note**, also where
  the section teaches a condition the row leaves out ($\theta_A =
  \tan^{-1}(A_y/A_x)$, Chapter 2, with no condition on the quadrant): the
  table is the source's summary, and no answer depends on a row. **The face
  of a subscript in a row is the page's and not the source's**
  (`f_\text{k} = \mu_\text{k}N`, `F_\text{D}`, where the source's table
  prints them italic), with a footer clause: the rule is about what an
  equation says. **A row that
  prints a wrong symbol is corrected in the row**, with a Source note under
  the table, a footer clause, a `KEY_EQUATION_NOTES` entry, and an erratum
  (Chapter 8's closed-path integral, ∮ for the printed ∫).
- **Where a row prints an expression that an item of the page keys, the row and
  the item both stay and the footer says so, naming the items and not the
  expression**: "the table of key equations prints the two expressions that the
  first two questions on boxes A and B ask for, which remain as the source asks
  them".
- **A principle that a problem needs and none of the chapter's sections teaches
  goes in the sentence added to its stem, not in its hint**, and the footer
  names it: "Assume that the collision is elastic and that the balls are smooth,
  so that they push on each other only along the line that joins their centers."
  (Chapter 9's Problems 104, 106, and 108).
- **A hint that names a key equation uses a name no other row of the table
  can be taken for**: "velocity from acceleration" stands in two rows of
  Chapter 3's.
- **A wide row scrolls sideways inside the table**, the site's form for every
  wide table; nothing passes the page's edge on a phone.
- **The sidebar** lists the page last in its chapter, and the book's
  Appendices outside every unit (`layouts/_partials/sidebar-unit-of.html`; a
  browser test holds it).

## Knowledge Checks

**A check's calculation items re-ask the block's worked examples, and the rest
are written from the module text.** This section and the sections it names hold
the rules an item, its page, and its audit follow, those the Chemistry and the
life-sciences checks share with this book among them; an instance from another
subject is from those checks. The parent also reads
`docs/knowledge-check-playbook-chemistry.md`, "Placement" and "Verify", with
"physics" for "chemistry" and with what follows; a run follows
`docs/briefs/physics/kc-run.md`.

- **The items.** A calculation item re-asks a worked example's own question and
  keys what its Solution prints on the section page; every other item is
  written from the module text. **The Additional and Challenge Problems do not
  feed a check**: each is an item of its Chapter Review page, and the
  duplicate-stem lint refuses it. **Every `fillin` is a worked-example item**
  (gate `verify:kc-sources`: any other, a key the example's Solution does not
  print, a `sig-figs` count the printed answer does not show, and a key the
  example's own question gives).
- **Never a source**: an unkeyed exercise; a keyed exercise or a Check Your
  Understanding (spent: the duplicate-stem lint refuses the stem of any item of
  any section page, body items included); a worked example with its numbers
  changed (an author-derived key).
- **The quota** is two or three items per section, at least one of them
  auto-graded — `fillin`, `multiplechoice`, `textin`, or `sortbins` — fill-ins
  allowed (`BOOK_RULES`); a thin section stands at two. Three where the
  section's content supports three; two is not a shortfall. No item stands
  above the first `### N.M` heading, and no `graphplot` is on the page (lint
  `lintHugo`: the range, the auto-graded item, and these two).
- **The pages.** `knowledge-check-XX-YY.md` beside the chapter folders, titled
  `Knowledge Check: Chapters 1–4`, one `## Chapter N: Title` per chapter and
  one `### N.M Title` per section, titles verbatim from the pages; no section
  is omitted. **A Chapter Review page has no group**; it is read for echoes
  like any page of the block.

| Block | Chapters | Sections | Content | Items | File |
|---|---|---|---|---|---|
| 1 | 1–4 | 22 | measurement, vectors, and motion in one, two, and three dimensions | 44–66 (60, authored) | `knowledge-check-01-04.md` |
| 2 | 5–8 | 20 | Newton’s laws and their applications, work, and energy | 40–60 (50, authored) | `knowledge-check-05-08.md` |
| 3 | 9–11 | 19 | momentum, fixed-axis rotation, and angular momentum | 38–57 | `knowledge-check-09-11.md` |
| 4 | 12–14 | 18 | static equilibrium, gravitation, and fluids | 36–54 | `knowledge-check-12-14.md` |
| 5 | 15–17 | 20 | oscillations, waves, and sound | 40–60 | `knowledge-check-15-17.md` |

**A worked-example item:**

- **The stem** is the example's question as the section page prints it, its
  title dropped, then the closing of its row of "Answer shapes". A lettered
  example gives one part, its lead-in restated for the one, and an example that
  answers with several quantities gives one of them, the stem closing with the
  sentence that says which, or its asks restated for the one (the ledger
  records the choice): two of a section's items are never two answers of one
  example. A pointer to a figure is dropped as "A usable example" says, and so
  is a parenthetical pointer to a table that gives the question nothing it
  lacks; nothing else of the question changes, and never a number, but for
  the sentence on $g$.
- **The key** is the Solution's final value as the section page prints it. The
  component and the `answerForm` follow the row, exactly as for a keyed
  exercise: `last-digit` by where the numbers come from, one key and no second
  value but the `accept` that "The figures of a measured key" gives. **Compute
  it yourself first**, from the stem, carrying every digit. A value the
  arithmetic does not reach is a suspected defect, reported to the parent — and
  it is a defect of the section page too, which prints the same example.
- **A worked example whose answer is a choice or a name** is a `multiplechoice`
  or a plain `textin` under the same rows, and its ledger note names the
  example. The checker reads its key against the Solution, since a gate holds
  only some choices (`docs/briefs/physics/kc-run.md` §0, "What no gate holds on
  a check").
- **The worked example is on the section page, solution and all, by design**:
  that is not a reverse recall. The item tests whether the learner can now work
  it unaided, and the callout says so.

**A usable example** passes every test of this list, in the part the item asks:

- **Its data are in its question's words.** A check has no figure: an example
  that takes a length, an angle, or a direction from a drawing is not used, and
  neither is one that takes a number from another example, which is not
  restated in the stem. A pointer to a figure that gives the question nothing
  it lacks is dropped. **So is an arrangement** (Section 6.1's two attached
  blocks: that the second block hangs is the drawing's), **and the meaning of a
  datum that only the Strategy or the Solution gives**: Section 7.4's 15%
  grade, a tangent by the Strategy, where a sine moves the key by a unit. **An
  answer the example measures on a drawing** with a ruler and a protractor
  (Section 2.1's construction of the resultant) is not used either: its key is
  a reading, not a result of its data.
- **It needs no table and no constant its question does not print**: a factor
  of Appendix B, a constant of Appendix C, a datum of Appendix D, a value the
  section's own text or table gives. A metric prefix, the definitions of the
  minute and the hour, and the kelvin offset ($T_\text{K} = T_{°\text{C}} +
  273.15$) are known. A set of RULES the section teaches (the rules for
  significant figures) is not such a table: the learner is asked to know them.
  No stem gains a number, **but for $g$**: an example whose answer needs $g$
  and whose question prints no value takes `Use $g$ = 9.80 m/s².` ("The value
  of $g$") and is used only where 9.80 gives the answer the section page
  prints.
- **Its printed answer has the figures its data give** ("The figures of a
  measured key", (a) to (e)), and the item keys it as printed under that count.
  An answer printed at other figures is not re-keyed on a check: the example is
  not used.
- **Its answer is one of the rows of "Answer shapes"**, with that row's
  closing, and a lettered example gives one part. The answer is printed in the
  Solution's text, not only in an image. An estimate whose inputs are the
  solver's own choices (Section 1.5's) is not a calculation item.
- **The page corrected nothing in the part asked** — that part's question, its
  data, the working that leads to its answer, or the answer — and no Source
  note is about it: the page is searched for `Source note`, and its footer is
  read. A correction to another part of the example excludes nothing, and four
  things are not such a correction:
  - a misspelling the page fixed;
  - a Source note about wording only;
  - a Source note saying that the example's working carries unrounded digits,
    where the answer the item keys is the value the section page prints;
  - the note that a section's examples convert to kelvin with 273.15 where the
    source adds 273, where the answer the item keys did not move.
- **No item of the block** — a Check Your Understanding, a Practice item, a
  Chapter Review problem, on any page of it — asks the same data for the same
  answer (not merely by the same method; each datum is searched for on every
  page of the block), asks the reverse process with the same data, keys the
  same answer in another form, or keys a number the stem prints that a learner
  could carry from one item to the other. (Section 8.1's spring example, part
  (a), is used: its stem prints 23 cm, and the Check Your Understanding keyed
  23 cm starts from other data, asks a length where this asks an energy, and
  reaches 23 only by rounding 22.83, so neither answer is read off the other.)
- **It does not answer with a number its own question gives.**
- **It does not give, or take, another check item's answer**, on any chapter's
  block of the check: its key is not a datum of another item's stem, and no
  datum of its stem is another item's key. A datum that only equals the answer
  of an item with other data passes (the spring, above).

**A written item** — a recall `textin`, a select-the-term `multiplechoice`, a
`sortbins`, a `selfcheck` — follows `physics-inherited.md`, "Added items", and
"The practice floor and fillers" above, and these:

- **It is written from the module**: a glossary definition, a summary sentence,
  a body sentence, or a clean categorical table. **A general statement in the
  Solution of an example that is not usable is a body sentence like any
  other**: what is ruled out is the example's numbers.
- **A Source note is never the source of a written item, and a module sentence
  a Source note corrects or qualifies is not used at all** — as key, as
  distractor, or as a rubric clause. **A sentence an erratum is about is judged
  the same way, note or no note, and by the part the erratum names**: a
  one-word repair or a defect in a parenthesis beside the fact excludes
  nothing, while a sentence whose fact the erratum disputes is not used, even
  where the page keeps it as printed with no Source note.
- **A stem stands alone.** On a cumulative page the only referent a stem has is
  its `### N.M` heading, so "according to this section" points at nothing the
  learner can see. Write the fact into the stem instead (lint `lintHugo`:
  `this/the/that section|chapter|module|page` in a question; "the table" and
  "the figure", which point at nothing either, are read).
- **A cloze blanks a term, not a phrase.** The blank in a summary or body cloze
  is a word or name the module bolds, defines, or uses as a name, never a verb
  phrase, a list tail, or a plain adjective: "scientists must ________ that
  allows them…" keyed `collect accurate information` marks a correct learner
  wrong for `gather accurate data`. A cloze whose blank is the only word that
  can complete it tests nothing and is replaced too. Neither does a list left
  open at the tail, since any other member of the module's list also completes
  the sentence; blank a named term, not the last item of an open list.
- **The stem may not repeat the key's own word.** Cover the key and ask whether
  the stem names it — or an accept member, or a clause that paraphrases one
  ("lower supplies of sperm" beside an accepted `sperm-depleted`): **each
  `accept` member is read against the stem as if it were the key, and one that
  restates the stem is a defect.** Nor may a stem name, list, or rule out its
  own options, or carry an etymology or a "despite its name" clause that spells
  out the key. (Lint `lintHugo`: a `textin`'s key or `accept` member, whole, in
  its stem; a root, a paraphrase, and every multiple choice are read.)
- **A `textin` key is never a word of its section's title**: on a check the
  heading above an item is `### N.M Title` (lint `lintLeaks`).
- **An `accept` member may be a name another section of the same block prints
  for the same thing.**
- **Each option of a multiple choice comes from a different module clause**:
  two distractors the module names in one breath ("such as density and color")
  leave the key as the odd one out; and option names must not answer the stem
  by their own prefixes (protium, deuterium, tritium under "hydrogen-2").
- **A distractor is the module's answer to a different question.** "Every
  option printed in the module" is easy to satisfy with a fact that is ALSO a
  correct completion of the stem. Take each distractor from a sentence that
  answers a neighbouring question and check it against the stem as if it were
  the key. An option naming the category the key belongs to, or a subset of
  another option, is a second key.
- **Format tells.** The key must sit in the distractors' case, length band, and
  grammatical form: not the only capitalised option, not the only one without a
  parenthetical, not the only option missing an article. Options must all
  belong to the stem's category, and be of one kind (a region does not sit
  among countries). Also a tell: options whose printed numbers answer the stem
  by inspection ("the lowest expenditure" over four values), and a key that is
  the only one of its kind. Three options are allowed, so drop an odd option
  rather than keep it.
- **Multiple-choice options are three or four**, two only where
  `physics-inherited.md`, "Added items", allows it, parallel in grammar and
  length band, and numeric options ascend. The answer-position gate measures
  the book across all its pages: spread keyed positions as you write, and if
  the gate fails, reorder with a deterministic seeded shuffle and say so in
  `Changes:` — never hand-pick.
- **A `selfcheck`** asks for an explanation the module gives. Its model answer
  is made of the module's own sentences and its `===CHECKS===` rubric lists two
  to six clauses of that answer, or one for a one-point answer (lint
  `lintHugo`: a rubric that is missing or has another number of clauses). A
  worked example whose answer is an explanation may be one, with the Solution's
  own sentences as the model answer.

**Which items a section gets:**

- **Spread by objective.** Each of a section's items serves a different
  learning objective of the section; a section with fewer objectives than items
  draws on different body subsections instead. An objective with a usable
  worked example takes a worked-example item, so a calculation section may
  carry worked-example items only; a section with no worked example is recall
  items and at most one `selfcheck`.
- **A check item may not duplicate a section item, in either direction** (lint
  `lintHugo`: an equal stem, or a cloze of the same sentence with the blank
  moved; two multiple choices with different option sets pass, and a paraphrase
  is read). Before settling a recall item, grep the section page —
  `description`, objective headings and the objectives callout, Practice stems
  (self-check stems included), options, hints and rubrics, body self-checks —
  and then every page of the book, for the key, its defining fact, and every
  distractor. **A term a section item already keys is not a recall key here**,
  however the meaning is worded.
- **Reverse recall is the same item, and a hint counts.** The four cases: (1)
  the fact backwards — a section page that asks "Frogs belong to which order?"
  → `Anura` has already tested the fact; a check textin "A tail-less amphibian
  of the clade Anura is called a ________" → `frog` is the same fact backwards;
  (2) the sentence a page item already uses, with the blank moved; (3) a check
  item whose key and defining fact a section item's `hint=`, distractor, rubric
  clause, or body self-check already prints; (4) a synonym key for the same
  fact asked in the same direction. Not a case: a `selfcheck`'s hidden model
  answer that prints a key, unless its rubric or hint prints it too; a term
  merely appearing on the page; a fact re-asked from a different sentence; and,
  where no page item uses the sentence (case 2), a fact re-asked with a
  different keyed emphasis. In a thin module that has run out of unasked
  sentences for its two items, accept the overlap and record it in the ledger
  note.
- **A section stands at two items rather than take a third that leaks.** When a
  module's unspent sentences run out, the section keeps two; where both then
  serve one objective because the other has nothing unspent, the parent rules
  so and the history records it.
- **A written item's replacement is built from a different sentence of the
  module and keeps its item's type** (a `textin` is replaced by a `textin`)
  unless the parent authorizes a change — no clean key of that type is left on
  the section page, or the page's footer declined the `sortbins` — and the
  section keeps an auto-graded item either way. A worked-example item is
  replaced by another usable example of the section where there is one
  (`kc-run.md` §2). Every replacement is checked by a second checker against
  the CNXML and the section page (body self-checks included), and is
  blind-solved before it is ledgered like any other item.
- **A section-page edit re-opens the reverse-recall read for that section's
  check items**, and a section-page claim correction re-opens them for the
  corrected value too: a check item built on the old sentence is now wrong.

**No item may print another item's key on the same check.** A cumulative page
puts dozens of sections' facts on one page, so a stem, an option, or a rubric
can hand over a sibling item's answer even when the two sections are unrelated.
This is a read, not a lint, but for the item directly above:

- **A `textin`'s key is not printed by the item directly above it** (lint
  `lintLeaks`), and a cloze does not blank the abbreviation of a name its stem
  prints: ask for the full name instead, or blank a different fact (lint
  `lintLeaks`: the name spelled out directly before the blank).
- **Grep the whole assembled page for every key and accept after every
  replacement round**, not just the one section's page and not just once — by
  root and by the grader's plural fold, not whole words only; `npm run kc --
  leaks <page>` lists the candidates by key and plural fold, and where each
  sits. A candidate is a leak when the other item's text states the fact the
  item tests or singles out its key. A term the other item uses in another
  context, a distractor, or a hidden rubric clause that does not state the fact
  is shared vocabulary, not a leak.
- **Avoid keying a `textin` to a name every chapter's stems print** (`force`,
  `friction`).

**The page.** The head's callout says which chapters the check covers, that its
calculation questions re-ask worked examples of those chapters, that the others
are written from the chapters' text, and that there are no hints. **A block
with no usable calculation says what it has**: its callout names the kinds of
question it carries, and its footer says why no question is a calculation. The
line on how to type a vector stands once, directly above the first vector item
(lint `vector-typing-line`), and the page has no figure (lint `lintHugo`). The
footer is the section page's form and prints no key; it carries neither clause
on figures, since every key is the print. Its `Changes:` clause says that the
calculation questions re-ask the chapters' worked examples with the answers the
section pages print, that the others are locally written from the named
chapters' modules, that no question carries a hint, and that every self-check
carries a rubric. No check item needs an appendix, so the page links none (lint
`checkPageHits`: both clauses and the link).

**The source audit.** Build a **source ledger** before authoring; it is the
handoff artefact, not a committed file. Before writing, grep
`docs/openstax-errata.md` for the module id: a defect a section page already
disclosed may carry a decision the check must follow. The pinned CNXML module
is the semantic source. For every item record:

- the module id of the section it sits under, and what it is built from — for a
  worked-example item the example's CNXML id and title; for a written item the
  `<section>` id and title, or `summary`, `glossary` (with the `<definition>`
  id), or the table id;
- for a worked-example item: the question as the CNXML prints it and as the
  item prints it, with every added sentence; the Solution's final value quoted;
  **your own computation, run and unrounded**; the `last-digit` with its
  reason; and why the example is usable (each test of "A usable example");
- for a written item: the exact sentence, definition, or cells, the
  independently derived answer, and for a multiple choice where the module
  prints each distractor and why none is also correct.

That tie is the provenance: the item's answer-ledger `note` opens `KC <block>
<N.M> § Example: <title>, m<module>` for a worked-example item and `KC <block>
<N.M> § <subsection>, m<module>` for a written one, and `npm run kc -- notes`
writes the notes from the authors' provenance files.

## The gates

Every tool, lint, and browser test that was scoped to a book by its path was
read and ruled for Physics, and each ruling is in the code, with a test:
nothing is parked behind the finished books. `tools/lib/books.mjs` holds the
two physical-sciences books' profiles (paths, appendix letters, the
significant-figures section, the description ending, the link register) and
the helpers a gate takes them from; Physics 2 and 3 are one row each.

### Lints

- **What the adapted rules pass on Physics**, each with a test:
  `$\vec{\mathbf{A}}$` and `$\hat{\mathbf{i}}$` anywhere; an equation or a
  bare zero in math (`$\sum F_x = 0$`, `$t = 0$`); "to the left", "to the
  right", and the compass words as a closed set of directions; "head to tail"
  in a hint; a display with no plus sign on a positive component; the mass *M*
  and the symbol $a$; N, N·m, rad, km/h, and their spelled names in a closing;
  an `apfigure` where a rule asks for a figure; a coefficient with its unit
  before `\sin`, `\cos`, `\tan`, `\exp`, `\ln`, or `\{`. A `*Source note:*`
  inside a model answer is set aside before the answer's sentences are counted
  for its rubric.
- **`tools/lint/physics-page-keys.mjs`** reads a page whole, on Physics and
  Chemistry: the hints ("The practice floor and fillers") and the displays. An
  `answerDisplay` may not contain the display, key, or `accept` of a later item
  of the same exercise (lint `displayPrintsLaterKey`); a bare number, a plain
  product of letters, the same value under a minus sign, and two parts with one
  display are not counted, so **a later part keyed to a bare number is unread**.
- **`tools/lint/printed-arithmetic.mjs` and `tools/lint/physics-ch09.mjs`** hold
  a page's worked numbers and eleven forms; each rule above that they enforce
  names its lint. For the checker to cover: a result with a wrong UNIT is
  compared by its number alone and passes, and so does a wrong formula rightly
  worked out. A result computed from unrounded values that the page does not
  print is reported, and so may a cloze be whose blank stands before a verb the
  lint does not know: such a hit goes to the gate agent.
- **No rubric clause opens, in mid-sentence, on "to" and a verb** ("to uncover
  the fundamental mechanisms …"): it says what a thing is for and not what does
  it (lint `purposeClauseHits`: on every book). **No lint reads a clause whose
  subject is a bare "it" or "they"**: the checker reads each rubric.
- **A rubric clause is not cut off before the object of its last word ("an
  acceleration of at most"), and does not open, in mid-sentence, on "which",
  "who", "whom", or "whose"**, with or without a preposition before it (lint
  `cutClauseHits`: the last words and the prepositions its code lists).
- **A "List the knowns" rubric may hold a symbol and its value as a clause**
  ("a = 2.40 m/s²"), one known to a clause. **A subscript in any rubric clause is
  written as math or as the model answer prints it (v₀)**, never with an
  underscore outside math (lint `rubricUnderscoreHits`).
- **Rules a lint asks for:** a direction choice's stem names its directions,
  in the order of its options (`direction-options`), by a closing question
  where the source's stem names none; a hint may name vector addition by its
  graphical method but not "add the components" (`hint-names-operation`; the
  lint refuses a hint that names the arithmetic and both its operands, and
  lets "add the vectors head to tail" and "subtract the vectors" through
  unless the phrase prints a number or names magnitudes, lengths, or
  components; the bare "then add the components" passes the lint, and the
  checker holds it); a lone point label in a drawn figure is italic and "point
  P" is upright (`figure-upright-variable`; no case yet).

### Source gates

- `verify:source-keys` holds a Physics key to its source answer: a number to
  the figures the key declares, a measured vector component by component, and
  a symbolic key through the real grader. It prints, by name, each key it
  could not compare and each confirmed against one of several numbers its
  closing does not tell apart; **the checker and the parent clear both
  lists.**
- `verify:source-coverage` holds a section page to every keyed exercise of its
  own classes. An answer that prints a figure owes a self-check showing it, by
  Chemistry's rule.
- **A factor is read from the answer's words** ("twice", "20 × W(crate)", with
  or without a reason after it) and held to the closing's order, first to second
  (`ratioStated`).
- **Where the solution sets its working as a bare measure of the kind the
  question asks, coverage may ask for the working value.** A self-check that
  prints the working clears it, where the stem asks for the working (3.4's
  blood exercise). Any other is an entry of `WORKING_VALUES`
  (`tools/verify/verify-source-coverage.mjs`) with its reason, and has no item
  (3.5's 0.75 s); an entry fails when an item carries the value or the source
  prints none such.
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
  reads 0.35 or more like a stem.
- **Limits, for the checker to cover:** a reason in words that a self-check
  holds beside a number or a choice is read by no rule; a yes or no that the
  source's answer never prints is not compared; with an item cut, a
  sibling part's item can be taken for its part too; two components printed
  with no direction beside them could be swapped unseen (2.2's 1.94 km and 7.24
  km); a symbolic key may be listed as unmatched, so nothing compares it; a
  radical or a multiple of π is read inside a point only; an Additional or
  Challenge Problem set on a section page is listed as unmatched, not failed.
  Against a print of one figure the keys gate cannot tell near values apart
  (0.45 passes the printed 0.5 s as 0.49 does), and it lists the keys of two
  like cases without saying which is which; a `solution` entry in
  `DISCLOSED_DEVIATIONS` takes that model answer out of the gate altogether, so
  the parent reads it.
- A key written at other figures than its `sig-figs` declares (`22.20` under
  `sig-figs:3`) passes `npm run lint` and is refused by `verify-section`.

### The Chapter Review page’s gates

Its problems stand in a module that a section
page also uses, so every source gate reads a page in one of two scopes
(`pageScope` in `tools/lib/openstax-source.mjs`). A page listed under
`reviews` in the source map carries the chapter-level classes,
`review-additional-problems` and `review-challenge`. Every other page carries
the rest of its module.

- `verify:source-coverage` holds the review page to every keyed Additional and
  Challenge Problem, part by part, with the section page's unit rules. It
  prints, on every run, how many keyed Additional and Challenge Problems still
  await their Chapter Review page, a count and not a failure; the count takes
  only the chapters whose review page is not mapped.
- **A lettered part to which a keyed answer prints no reply is left out, the
  footer says so, and the parent files it** in `LISTED_EXERCISES`
  (`tools/verify/verify-source-coverage.mjs`), `kind: 'omitted'`, with its
  letter (Chapter 9's Problem 114 (d)). Until then coverage reads the part as
  forgotten; it refuses the entry where the answer does letter the part.
- `verify:source-keys` holds each key to its source answer, as on a section
  page. An item that reads as no chapter-level problem is a failure here,
  because nothing is added to this page. If the item is one of the problems,
  its stem has dropped too many of the source's words: put them back in the
  stem. A stem keeps the source's "Note …" sentence for the same reason.
- `verify:source-tables` holds `## Key equations` to the source table, row for
  row and in order, by the reference-page reading; a row break before a relation
  sign is typesetting, and one anywhere else differs. Its cells count toward
  `--min-cells`.
- A part that is a pair of coordinates is matched by its signs and
  coefficients.
- A self-check that prints a sum of unit vectors is compared component by
  component with the sign, however the sum is spaced.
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

### Appendices

How the seven appendix pages are built; "Decided", 6, says what they are.
Their `_index.md` takes the weight `npm run kc -- weights` gives it, one
after the last chapter landing on disk. All three volumes share the
modules, so Physics 2's and Physics 3's are derived from Physics 1's, as
the Calculus volumes derive their shared sections.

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
- **What applies across disciplines is reused.** One store holds the CODATA
  values, `data/chemistry/constants.json`; `data/physics/constants.json`
  holds only the rows and the figure counts Physics's source prints, and a
  row file with values of its own is refused. A constant a later book needs
  is added to that store from `tools/fixtures/codata/`. Appendix F shows
  the site's own periodic table and the element table of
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

### Tools

- **The 105 named Chemistry lints** (`tools/lint/chemistry-*.mjs`): 75 run on
  a Physics page and 30 do not — chemical notation and Chemistry's own data:
  reaction orders and arrows, state symbols, orbitals, σ and π, formulas,
  geometry names. `tools/lint/physics-rulings.mjs` holds each ruling with its
  reason, and a test fails when a lint is added to a Chemistry registry
  without one.
- **The 88 rules written inline** in `lints-leaks.mjs` and `lints.mjs`: 60
  run on Physics and 28 stay Chemistry's (the formula, equation,
  configuration, cell, and charge text-ins and their closings).
- **`tools/lint/physics-specimen.test.mjs`** lints one sound page cut from
  Section 2.1 (`tools/fixtures/physics-specimen.md`) through everything `npm
  run lint` runs, and the defects planted in it. It is the test that a
  rule stays on and stays quiet on sound physics; a rule found to misread a
  page gains its case there.
- `verify:source-tables`, `verify:kc-sources`, `verify:ledger`,
  `source:diff`, and `ruling-try` read the book's classes.
- `tools/source/cnxml-preview.py` prints a vector as `\vec{…}`, a unit vector
  as `\hat{…}`, a limit or a sum with its bounds, a struck term as
  `\cancel{…}`, and the address of every link and frame.
- `tools/source/appendix-draft.mjs` drafts a non-Chemistry appendix in
  plain TeX, and the table gate's reader takes the notation
  (`tools/lib/source-tables.mjs`).
  Subscripts keep the source's upright or italic, but "final" is always
  upright (`v_\text{f}`) and an index a sum runs over is italic (`\sum x_i`).
- `node tools/source/appendix-draft.mjs --book physics-1 --key-equations
  <chapter>` prints a chapter's `## Key equations` table from the pinned
  CNXML.
- `npm run ruling:try -- --module <id> --book physical-sciences/physics-1
  --fragment <file> --review` judges a fragment against the chapter-level
  problems before the review page exists. With `--page` the page is read as
  what it is. **A fragment is an item or a few, never a whole page**: a whole
  page given as one fails on its shape (a second `## Practice`, its own title as
  an unlinked reference), and those failures are false.
- **A line never breaks inside "$x$ < 1" or "$x$ = ±6 cm"**: the build holds a
  symbol, its relation sign (<, >, ≤, ≥, ≈, ≪, ≫), ±, and the number together
  (`layouts/_partials/math-glue-patterns.html`). Two math spans in a row,
  `$x$ $\ge$ 4.88 m`, can still part.
- The browser suite's route lists walk every physical-sciences book.

### Owed, and when

| What | When |
|---|---|
| Units the source gates do not read: `mol`, the light-nanosecond, s/beat, mpg, "in.", "million km" | at the values reading of the chapter that prints each |
| No gate reads body text or key terms against the source, so a corrected body sentence rests on its Source note and its erratum alone | no date; the fix-check reader and the errata verifier read each one |
| The coefficients of a wave function; and an unfinished sum of two waves, which grades `correct` against the product key (16.5's Problem 101, 16.6's Problem 107, the chapter's Challenge Problem 147), with no form token that asks for the product | at Chapter 16's values reading |
| The axe list in `tests/accessibility.spec.mjs` | with each Knowledge Check; a Chapter Review page joins it by itself |
| Teaching the keys gate to read a broken row of a source equation (4.5's Problem 69 (b), kept on one row) | only if a second case appears |
| Appendices A to G for Physics 2 and Physics 3, derived from Physics 1's | when each volume is pinned |
| Teaching `verify:source-keys` to pass a print worked with 9.81 that differs from its key at the key's own figures; Chemistry's `data-differs` register reads only a key under `last-digit:1` or `2`, and this book's is `0` | when the first case appears |
| The form and the figure count of a sound level in decibels | at Chapter 17's values reading |
| One list, on `physics-inherited.md`, of the Chemistry shape rows a keyed answer of this book takes, in place of the thirteen names above the table of its "Exercises" and of the rows of that table no keyed answer takes | at the book's end, when every chapter is authored |
| Section 2.3's keys 10.2 and −1.3 carry `last-digit:1` though the stem or the figure prints their data: the parent reads both against "The figures of a measured key" | at Chapter 10's close-out |

### What the readiness scan found

Every keyed answer of the book (1,079: 152 Check Your Understanding, 189
Conceptual Questions, 518 Problems, 162 Additional and 58 Challenge Problems)
was sorted by form — by pattern, from the prep tool's inventory of the 17
chapters, so each count is a floor. What a later run needs from it:

- **A function of time.** The grader takes the functions of time as they stand:
  a scalar as a `symbolic` key, a vector in angle brackets with no `sig-figs`,
  typed in i, j, k or between < and >, with decimal or whole coefficients, a
  negative power as a fraction, and a letter coefficient. The
  `function-of-time` row rules them. A wave function grades the same way, and
  there an exact coefficient typed against a rounded one — `2\pi x` for the
  key's `6.28x` — is `incorrect`: its coefficients are ruled at Chapter 16's
  values reading.
- **A drawing is the answer of 31** (Chapters 3, 4, 5, and 16 hold 26 of
  them), and 124 keyed stems hold an image, most in Chapters 5, 6, 10, and 12;
  eight of those stems speak of a graph, four of them in Chapter 3.
- **One table stands in an exercise** (Chapter 12) and one in an example
  (Chapter 3); the other 43 are body tables.
- **Scientific notation** is in 116 keyed answers, a percent in 24, radians
  or revolutions in 61 (50 of them in Chapters 10 and 11): Chemistry's
  `sig-figs` forms and the closings adapted in the gates read them.
- The source's sections link only Appendices B and D; all seven are on disk.
- **Two printed answers that did not follow from their data in the readiness
  scan are still to be confirmed**, neither read against the PDF yet: Chapter 16
  Additional Problem 127 (0.15 for 0.015), and 17 Problem 127 (two last digits).
  Each chapter's values reading confirms its own and the run logs the erratum.

## Decided from the open list

- **The knee X-ray of Section 6.2 shows a legible patient name** in the
  source's image; the alt does not repeat it. The image stays the source's,
  with the erratum logged. **Leave it until OpenStax answers the erratum; blur
  the name only if Derek asks.**
- **The hurricane photograph of Section 5.6 carries, in the source, the credit of
  Section 5.5's photograph of a runner.** The true credit was not established.
  **Keep the source's credit line as printed**, with the erratum logged (6435),
  until OpenStax answers.

## Open, for Derek

None. A run's new questions are listed here, each with its recommendation.
