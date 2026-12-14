# OpenStax Calculus — book playbook

The book file for **Calculus Volume 1** (and, when they are pinned, Volumes
2 and 3). `docs/authoring-playbook.md` is the core and
[`math.md`](math.md) is the subject playbook: its notation, `answerForm`
vocabulary, `graphplot` and graph-core rules all hold here. This file
records the book's source, how its CNXML maps to a page, and the rulings
Chapters 2, 1, and 3 made (December 13 and 14, 2026; the narrative is in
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
| a class-less `<note>` with another title ("Continuity from the Right and from the Left"; "Rule: Vertical Line Test") | a `callout type="info"` opening with the title in bold |
| a `<section>` nested in a section | a `## ` heading too: every section, at any depth, is `## ` with its source title, and its examples are `### Example:`; a section titled "Proof" is a bold **Proof** lead-in |
| `note class="problem-solving"` | a bold lead-in and a numbered list |
| `note class="media-2"` | one sentence with the link, kept in place |
| `note class="project"` (Student Project) | transcribed in place, whole, under `### Student Project: <source title>`: its paragraphs, its figure as a `kind="figure"` drawing, its numbered steps; nothing in it is graded (it has no key) |
| a sentence that names a colour of the source art ("shown in blue", "marked in brown") | reworded to name the thing or where it is — figures are drawn in one colour — and the footer says so |
| a solution's answer graph (a checkpoint or exercise that says "graph … and evaluate") | not drawn; the footer says so |
| `<table>` of functional values | a Markdown table, every cell as printed, checked against the PDF |
| `<figure>` | an `apfigure` from analytic primitives on the source window; its caption an italic line under it; a photograph is omitted and the footer says so |
| the `[T]` technology marker | dropped; the footer says so |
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
   with the legend, exactly: `Enter a number, $\infty$, or $-\infty$.` The
   legend marks a set and never an answer, and the set a learner sees is the
   Practice group: in a group that holds an infinite key, every fill-in that
   asks a limit carries the legend, and a group with no infinite key carries
   none (lint). A table-cell item ("Enter entry b, the value at …") does
   not; a checkpoint in the body carries it only when its own key is
   infinite. `verify:replay` and the retype lint exempt this one sentence
   and no other (`OUTCOME_LEGEND`).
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
   `false`, the statement in the stem, nothing further asked. A yes/no
   question with "Briefly explain" takes `yes` and `no` the same way, and
   the footer says the explanation is not asked. The hint names what to
   test, never the verdict, a counterexample, or the worked example that
   answers the same question.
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
13. **An ask whose printed answer is an explanation or a proof** ("Explain
    why…", "Show that…", "Prove…"). Where the argument turns on ONE choice
    the learner must make, that choice is the graded item, in the source's
    wording followed by a pin naming what to enter: the $\delta$ a proof
    chooses (a `fillin`), the condition of continuity that fails or the
    interval the Intermediate Value Theorem guarantees a solution in (a
    `multiplechoice` over the section's own closed class). Otherwise it is a
    `selfcheck` whose model answer is the source solution verbatim, with its
    rubric. A full-proof `selfcheck` may follow the fill-in that asks its
    $\delta$ — never precede it, and its question never prints the
    $\delta$ — on at most one exercise per Practice group. A "complete the
    proof by filling in the blanks" checkpoint prints the source's outline
    with its blanks as page text, asks the $\delta$ blank, and gives the
    completed proof as the `selfcheck` after it.
14. **A bound has one right answer.** The source asks for "a value of
    $\delta$" and keys a bound ($\delta\le2$), and every smaller positive
    number satisfies it, so an item that took them all would take `0.001`
    everywhere. Ask in the source's wording and add the pin, exactly:
    `Enter the largest such $\delta$.` (a number) or
    `Enter the largest $\delta$ that works, in terms of $\varepsilon$.`
    (`$M$` for an infinite limit; `verify:replay` exempts these two exact
    sentences, `VARIABLE_PINS`, since the pin names the variable on every
    item and one key is the bare $\varepsilon$). Before keying, the author and the checker
    each confirm by calculation that the keyed bound IS the largest; where
    the source's bound is not (2.5's exercise 181, a graph estimate), the
    exercise is left unasked under ruling 11. A tolerance that must not be
    exceeded rounds down, and the pin says so (`math.md`, "A most you can
    spend key rounds down"). A $\delta$ keyed a minimum of two expressions
    is ONE `multiplechoice`: the source's minimum, the same pair under a
    maximum, and a bound that never works — never the smaller member alone
    (it IS the minimum) nor the larger alone (it IS the maximum).
15. **Epsilon** is written `\varepsilon` on the page and in every key (the
    book's glyph), and `\delta`. The grader reads `\epsilon`, `ε`, and `ϵ`
    as `\varepsilon` (MathLive's "epsilon" shortcut types `\epsilon`), so
    a key in terms of $\varepsilon$ or $M$ carries no `answerForm`.
16. **Continuity and discontinuities.** "Decide whether $f$ is continuous
    at the point; if not, what type of discontinuity": ONE `multiplechoice`
    with `continuous`, `removable discontinuity`, `jump discontinuity`,
    `infinite discontinuity`, in that order every time. "Indicate the
    condition that fails": ONE `multiplechoice` over the definition's three
    conditions plus `continuous`, written with the item's own numbers.
    "Determine the point(s) … classify": where the key names one point, a
    `fillin` for the point and then a `multiplechoice` for the type over the
    instruction's own classes, the type stem not naming the point; where it
    names two points or a family, ONE `multiplechoice` among complete
    descriptions that differ only in the points or types a real mistake
    reaches. A continuity interval is a `fillin` in interval notation.
17. **A sketch exercise keyed "Answers may vary"**, and a graph to draw as
    one lettered part, is not asked; the footer says so.
18. **A multiple choice whose options have no natural order** varies the
    position of its key across the page (options are shown in the order
    written; lint). A closed class asked in one order, numbers ascending,
    and a theorem's own list keep their order. An option list in a ruling
    or a brief names the options, not their order.
19. **A multiple choice never prints a neighbouring fill-in's key in its
    options**: where an assignment would ("$\delta=0.328$" under the fill-in
    that asks it), the option names the quantity ("the tolerance on the
    side") instead.
20. **Practice instruction lines.** A free-standing instruction line stands
    only above stems that need it (shared given data, a shared figure), and
    every item down to the next line or heading is governed by it. A stem
    complete on its own takes no line; an item that leaves its source set
    for another group carries the set's instruction and given data in its
    own stem, in the source's words.
21. **An author item under ruling 10** applies the section's result to
    numbers the page prints nowhere, or asks which hypothesis of a theorem a
    concrete case needs; it never asks for a statement or a value the Key
    concepts, Key equations, or a worked example prints.

22. **A domain or a range** is a `fillin` keyed in interval notation,
    whatever the source solution prints (set-builder, an inequality, "all
    real numbers", $x\ne4$), the stem in the source's wording followed by
    the pin, exactly: `Enter the domain in interval notation.` / `Enter the
    range in interval notation.` — one item each, never both in one field,
    each finite endpoint under the value form. The grader reads an
    inequality, `x\ne4`, `x\ne0,-4`, and `x\ne\pm3` as the set and answers
    `form`; `\mathbb{R}` is not read and is never keyed. The body keeps the
    source's notation, and the footer says Practice asks for intervals. A
    finite set of numbers is an unordered list. An interval of increase or
    decrease read off a graph is asked the same way; a part keyed "none" or
    "not increasing" is not a fill-in.
23. **A closed class is ONE `multiplechoice` over the class, in one order
    on the page**: `yes`/`no`; `inverses`/`not inverses`;
    `one-to-one`/`not one-to-one`; `even`, `odd`, `neither`; `increasing`,
    `decreasing`, `horizontal`, `vertical`; `algebraic`/`transcendental`; a
    symmetry ask over the instruction's own list; an end behaviour over the
    four a polynomial has. An item is never placed directly under the item
    that settles it (even/odd under the same graph's symmetry).
24. **"Find the values, if they exist"**: the part that can fail to exist
    ($f(0)$ in Chapter 1's exercises 7–13) is a `multiplechoice` — the
    values a real mistake reaches, ascending, then `undefined` — on EVERY
    exercise asked from the set, so the one undefined case is not marked by
    its component.
25. **A graph the learner draws.** A whole exercise keyed only a graph: a
    `graphplot` where the curve is a line or a parabola; otherwise ONE
    `multiplechoice mode="graph"` among the source's answer graph and the
    graphs a real mistake reaches (a shift the wrong way, a reflection in
    the wrong axis), on one window, every option drawn the same way (tick
    digits, labels) so the key does not look different, at most two in a
    Practice group. A given graph the stem reads is an `apfigure` above the
    item. A graph that is one lettered part beside asked parts is ruling
    17. An asymptote is a `fillin` keyed the equation under `solved:y` or
    `solved:x`. An exercise's own answer graph is never drawn beside it.
26. **"Match the equation to the graph"**: the lettered things (graphs, or
    in 1.5 the equations) stand once in the source's order, and each keyed
    item is ONE `multiplechoice` over the letters or the equations in that
    order. No `ariaLabel` or caption names what a stem asks.
27. **Words for a transformation, a piecewise formula, a phase shift**:
    ONE `multiplechoice` among complete descriptions (or complete piecewise
    definitions) that differ in a direction, a factor, an order, a value,
    or which end is closed — never in wording alone, never one that
    contradicts what the stem prints, and under ruling 19 never one that
    prints a neighbouring key (a phase shift's missed-factor option that
    would be the period just asked gives way to the inverted quotient).
    Amplitude and period are fill-ins.
28. **A general solution with $n$** is an unordered `fillin` list keyed as
    the source prints it under `no-like-terms`, the stem pinning "Enter
    every solution in the form $\theta=a+2n\pi$ with $0\le a<2\pi,$
    separated by commas."
29. **Change of base, "in exact form and in approximate form"**: the exact
    form with the pin `Enter the exact form as a quotient of natural
    logarithms.` under `natural-log single-fraction exact` (`exact-log`
    passes the retyped `\log_7 82`), disclosed in the footer; then the
    approximation under `decimal`. Where an argument is a decimal no exact
    token takes the key and only the approximation is asked.
30. **A Practice item never re-asks the body**: an exercise on a worked
    example's own function (1.4's exercise 205 and Example 1.31), or a
    checkpoint run backwards (1.3's exercise 119), is swapped for another
    keyed exercise of the set or dropped.
31. **Practice size.** Where a set is long and repetitive, a group takes
    each distinct kind once or twice; a section's Practice holds roughly 25
    to 45 graded components, and a group may run to ten where multipart
    exercises stay whole. Ruling 10's author items are two, or three where
    the objective needs both verdicts of a yes/no and an application.

32. **A derivative keyed an expression** ("find $f'(x)$", "find
    $\tfrac{dy}{dx}$", a higher derivative, a velocity or acceleration
    function) is a `fillin` keyed the source's final expression, the
    right-hand side only, with NO `answerForm`: any equivalent writing is
    right, and the grader itself refuses an unevaluated `\frac{d}{dx}(…)`,
    `(…)'`, or `\lim` (`math.md`, "Standing notes"). The stem prints the
    function as `f(x)=…` or `y=…`; `\frac{d}{dx}(…)` never stands in an
    `answer`. A key holding $f(x),$ $f'(x),$ $g(x)$ writes the prime as
    `'`. A constant key ($-3,$ $0$) carries its value form. Probe every
    key as typed, in the source's own writing, in one other ordinary
    writing, and with the stem retyped.
33. **A key equal to the stem's own function** (the fourth derivative of
    $\cos x$) is ONE `multiplechoice` over the derivatives in the cycle, in
    the cycle's order.
34. **A simplified difference quotient or average velocity in $h$** takes
    `polynomial` where the key is one (it refuses the substituted
    quotient); the source's own "simplified" is not said twice.
35. **A number** — a slope, $f'(a),$ a rate — follows ruling 9:
    `decimal-or-fraction` for an exact terminating decimal or short
    fraction (`17/2` grades `correct` against `8.5`), `decimal` only for a
    value the stem asks rounded, with the rounding pinned in the source's
    words (an exact value typed there is answered `form`). The unit is
    named in the pin in the source's spelling ("in feet per second") and
    never typed. A mixed number in a source key is keyed as its fraction.
    A radical key the source writes `\frac18(25+\sqrt{965})` takes
    `simplified-radical` alone.
36. **A tangent or normal line** is a `fillin` keyed `y=mx+b` under
    `slope-intercept-form`, the stem ending "Enter the equation in the form
    $y=mx+b.$"; where a trigonometric value could be left unevaluated it
    adds `evaluated-trig`; where the slope or intercept holds $\pi,$ $e,$
    or a logarithm it is `solved:y` alone and the pin adds "with exact
    coefficients". A slope and its line are two fill-ins, slope first. A
    "graph the function and the tangent line" part is ruling 17.
37. **"Show that the derivative does not exist at $x=a$"**: under ruling
    13 the graded choice is the one-sided limit of the difference quotient
    the source's solution computes — one `fillin` per side it computes,
    asked in words (ruling 4), with ruling 2's legend where a key in the
    group is infinite. Never "does the derivative exist".
38. **"Find the indicated derivatives, if they exist"** and a set with one
    key "Undefined" follow rulings 3 and 24: every item ONE
    `multiplechoice`, and every item of the set carries the same hint — a
    hint that only the failing case carries marks it.
39. **"The given limit represents the derivative of $f$ at $x=a$; find $f$
    and $a$"** is ONE `multiplechoice` among complete pairs ($f$ is not
    unique as typed). **A decomposition $y=f(u),$ $u=g(x)$** is ONE
    `multiplechoice` among complete decompositions, followed by the
    `fillin` for $\tfrac{dy}{dx}$ pinned "Enter the answer in terms of
    $x.$" — and that fill-in's hint names no inner or outer function.
40. **An interpretation in words** ("describe what the expression
    represents; include units", "what does $N'(0)$ mean") is ONE
    `multiplechoice` among complete descriptions under ruling 27's
    discipline, every option with its unit, the options a balanced set (a
    2×2 of the two features a confusion changes) so the key is never the
    majority pattern; where the source's sentence carries a computed
    number, the number is its own fill-in first. A part b's options never
    restate what part a asks.
41. **Intervals on which a motion or a function behaves one way**
    (speeding up, velocity positive, increasing) are one `fillin` per asked
    set, pinned "Enter the open interval(s) in interval notation." — the
    closed end a stated domain allows is otherwise as defensible as the
    open key. "Velocity is zero" on an interval says "zero throughout".
    Exact endpoints ($e$) add "with exact endpoints". A two- or
    three-way verdict at one instant is ruling 23.
42. **An implicit derivative** is a `fillin` under ruling 32 in $x$ and
    $y,$ every stem of the set ending "Differentiate both sides as
    written.": the grader cannot use the curve's equation, so an answer
    equal only on the curve (the equation reduced or solved first) is
    refused, and the pin makes one answer right. The checker differentiates
    by a second route.
43. **A general solution with $n$** is pinned "Enter the solutions in the
    form $x=a+nb$ with $b>0$ and $0\le a<b,$ where $n$ is an integer." —
    ruling 28's pin for a family the source does not write as
    $a+2n\pi,$ and never a pin that prints the period. A finite list is an
    unordered `fillin`, and stays a list where its members are equal (the
    slopes $-2,-2$ at two intercepts), so the stem does not say they are.
44. **An exercise that needs regression or curve-fitting software** is not
    asked, and the footer says so; a table of estimates the learner can
    compute by hand from a printed table is ruling 5. A model whose
    coefficient the source rounds ($24395\cdot(1.05)^t$) is not keyed: the
    value the source goes on to compute is asked, its rounding pinned. An
    exponential model from "increasing at a rate of 5% per year" is pinned
    "Enter the function in the form $P(t)=ab^t.$"
45. **A graph-read estimate** ("use the graph to estimate
    $(f^{-1})'(1)$") is ONE `multiplechoice` over the readings a real slip
    reaches, numbers ascending.
46. **Hints and corrections.** A source hint is kept word for word unless
    it gives a result or names the wrong example; a rewritten or corrected
    hint, label, cross-reference, or formula has its footer clause. A
    multiple choice's hint fits more than one option. Ruling 19 concerns a
    neighbouring FILL-IN's key: a value a real mistake reaches stays an
    option where a neighbouring multiple choice keys it. A numbered
    equation is written out or named ("the limit in the definition
    above"), its number dropped. A class-less note with any title ("Rule:
    …") is the table's titled-note row.

## Figures

- A shaded area — under a curve, a Riemann rectangle, between two curves —
  is the engine's `areas` primitive (`math.md`, "Static figures"), with the
  bounding curve and verticals stroked by the author. Shade exactly what the
  source shades.
- A named position on an axis — $a,$ $L,$ $f(a),$ $L+\varepsilon$ — is an
  `xMarks`/`yMarks` entry (`math.md`, "Static figures", tick rule 5): the
  engine draws the tick and sets the letter in the digit row, so the letter is
  never a `texts` entry beside a bare axis. Where the source also numbers that
  axis, a mark may not stand on a numbered digit.
- A three-dimensional figure is a `kind="figure"` drawing under an oblique
  projection, its edges sampled from formulas recorded in the ledger and
  fitted to the source art from measured corner and edge points: silhouette,
  corner heights, edge curvature, and which edges the source draws solid
  must agree, set side by side, before it is accepted.
- A "generic" curve is fitted to a formula (`math.md`); a fitted piece may
  not show a plateau, kink, or crossing the source art lacks, at its tips
  included — check the slope at both ends of the drawn interval.
- An angle arc is a solid circular arc of the radius the source draws; two
  marked intervals the source draws unequal are drawn unequal.
- A mapping diagram (sets as boxes or rounded boxes, arrows between
  elements) is a `kind="figure"` drawing with the source's shapes: a
  rounded corner or an oval is a closed polyline sampled from its equation
  (120 points or more), a curved arrow a sampled circular arc.
- A source axis title is kept (flat text beside the axis where the engine
  cannot rotate it), and the source's unnumbered tick marks are bare
  `xMarks`/`yMarks`.
- A path of motion along a coordinate axis is the number line's `path`
  key (`math.md`, after the sign chart): every leg is drawn.
- A fitted curve's slope is checked against the art at both tips; a label
  the art joins to its curve by an arrow is joined on the page; no label
  runs into a tick digit and no tick digit's box cuts a curve
  (`xTickOffset`/`yTickOffset`), except where a curve spans the whole
  window and must cross the digit row. Stacked panels are not "left" and
  "right". An axis break has no primitive: the axis is drawn unbroken and
  the footer says so.
- A graph whose key the source art contradicts (2.3's exercise 123: the key
  and the alt text read $g(1)=-5,$ the curve passes through $-6$) is drawn
  from the art, and the exercise is left unasked under ruling 11 — never
  keyed from the drawing, never redrawn to fit the key.

## Gates

- `verify:source-keys` pairs few of this book's items with a source
  solution (folded stems, lettered parts): the third reading of its keys is
  the independent checker's solve and the blind solve, both required for
  every graded item of a chapter. A multiple choice that asks one lettered
  part of a source exercise is read as a prose key on math pages
  (`partsNotOptions`).
