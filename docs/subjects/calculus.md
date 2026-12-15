# OpenStax Calculus — book playbook

The book file for **Calculus Volume 1** (and, when they are pinned, Volumes
2 and 3). `docs/authoring-playbook.md` is the core and
[`math.md`](math.md) is the subject playbook: its notation, `answerForm`
vocabulary, `graphplot` and graph-core rules all hold here. This file
records the book's source, how its CNXML maps to a page, and the rulings
Chapters 2, 1, 3, and 4 made (December 13 and 14, 2026; the narrative is in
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
   answers the same question. A page's true/false items are not all one
   verdict, nor its yes/no items: where the source's are, one author item
   (rulings 10 and 21) supplies the other.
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
    rubric — and so is an ask whose options all nest, any option that
    implies the key being right too (4.9's exercise 437). A full-proof `selfcheck` may follow the fill-in that asks its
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
    (`$M$` for an infinite limit); a limit at infinity's $N$ is pinned
    `Enter the smallest $N$ that works, in terms of $\varepsilon$.` (or
    `$M$`). `verify:replay` exempts these four exact sentences,
    `VARIABLE_PINS`, since the pin names the variable on every item and
    one key is the bare $\varepsilon$. Before keying, the author and the checker
    each confirm by calculation that the keyed bound IS the largest (the
    smallest $N$); where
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
    finite set of numbers is an unordered list. A domain "of
    consideration" the source keys closed, where the open interval is as
    defensible (4.7's $[0,10]$), is pinned `Enter the domain as a closed
    interval.` An interval of increase or
    decrease read off a graph is asked the same way; a part keyed "none" or
    "not increasing" is not a fill-in.
23. **A closed class is ONE `multiplechoice` over the class, in one order
    on the page**: `yes`/`no`; `inverses`/`not inverses`;
    `one-to-one`/`not one-to-one`; `even`, `odd`, `neither`; `increasing`,
    `decreasing`, `horizontal`, `vertical`; `algebraic`/`transcendental`; a
    symmetry ask over the instruction's own list; an end behaviour over the
    four a polynomial has. An item is never placed directly under the item
    that settles it (even/odd under the same graph's symmetry). A class
    asked several times on a page does not key one option nearly every
    time.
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
    `solved:x`, several of them an unordered list. An exercise's own
    answer graph is never drawn beside it. Of a curve-sketching set keyed
    only its graphs (4.6), at most two are asked on the page.
26. **"Match the equation to the graph"**: the lettered things (graphs, or
    in 1.5 the equations) stand once in the source's order, and each keyed
    item is ONE `multiplechoice` over the letters or the equations in that
    order. No `ariaLabel` or caption names what a stem asks.
27. **Words for a transformation, a piecewise formula, a phase shift**:
    ONE `multiplechoice` among complete descriptions (or complete piecewise
    definitions) that differ in a direction, a factor, an order, a value,
    or which end is closed — never in wording alone, never one that
    contradicts what the stem prints or is impossible on its face (a local
    minimum below the absolute minimum), never a key that is the only
    option of its shape, and under ruling 19 never one that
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
31. **Practice size.** A section's Practice holds roughly 25 to 45 graded
    components, and that total governs: there is no per-group cap, and a
    group may hold twenty where a section has few objectives (3.7 has one
    of 21). Where a set is long and repetitive, a group takes each distinct
    kind once or twice and never drops a distinct kind for size; multipart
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
    restate what part a asks. A sentence to interpret in terms of $f,$
    $f',$ and $f''$ (4.5) is ONE `multiplechoice` among four sign triples,
    a balanced set.
41. **Intervals on which a motion or a function behaves one way**
    (speeding up, velocity positive, increasing) are one `fillin` per asked
    set, pinned `Enter the open interval(s) in interval notation. If there
    is more than one interval, join them with $\cup.$` on every interval
    item — the closed end a stated domain allows is otherwise as
    defensible as the open key. "Velocity is zero" on an interval says
    "zero throughout". Exact endpoints ($e,$ $\pi$) add ", with exact
    endpoints" after "notation". A key that joins two intervals across an
    interior point where $f'$ (or $f''$) is zero or undefined without a
    sign change is not asked (4.5's exercise 203): the section's own
    strategy yields the split answer, the grader takes one, and the footer
    says so. A two- or three-way verdict at one instant is ruling 23.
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
    asked, and the footer says so; one that graphs on a calculator and
    then computes is asked for what it computes; a table of estimates the learner can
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
    hint, label, cross-reference, or formula has its footer clause, and a
    corrected claim, value, or label also a visible `*Source note:*` line
    at the place; a punctuation-only correction takes the footer clause
    alone. A
    multiple choice's hint fits more than one option. Ruling 19 concerns a
    neighbouring FILL-IN's key: a value a real mistake reaches stays an
    option where a neighbouring multiple choice keys it. A numbered
    equation is written out or named ("the limit in the definition
    above"), its number dropped. A class-less note with any title ("Rule:
    …") is the table's titled-note row.

47. **A rate with a direction** (4.1) is asked in the source's wording.
    Where the ask is neutral ("at what rate is … changing", "how fast is
    … changing", "find the rate of change"), the key is the SIGNED rate
    and every such item of the page, whatever its sign, ends `Enter the
    rate of change in <unit in words>, negative if the quantity is
    decreasing.`; where the ask names the direction ("how fast is the
    water level falling", "how fast is water leaking out"), the key is
    the positive size, pinned `Enter the rate in <unit in words>.` Where
    the source leaves the sign open — an angle's rate (exercise 41, the
    angle between you and the bus), or a motion the stem does not say is
    toward or away (the bird) — the item asks the size, `Enter the size of
    the rate in <unit in words>, as a positive number.`, even where the
    source's answer names a direction. A direction is never a second
    item.
48. **A key the source rounds without saying so** (62.50 ft/sec,
    $-0.61,$ a Newton iterate): where the source also prints the exact
    value, the exact value is the key; where it prints only the decimal,
    the key is that decimal under `decimal`, pinned `Round to <n> decimal
    places.` with the key's own places, once the author's script
    reproduces it from the unrounded value — a decimal the script does not
    reproduce is a finding for the parent, not a key. The footer has one
    clause for the added rounding instructions. Every key with no
    terminating decimal has "Enter the exact value." in its stem (ruling
    51 for a list); an exact key holding $\pi$ takes `no-like-terms` (with
    no form a half-worked line grades `correct`), a pure radical
    `simplified-radical`. An exact key that every token refuses in some
    right writing (4.4's exercise 185,
    $\pm\tfrac1\pi\cos^{-1}(\tfrac{\sqrt\pi}{2})$) carries no token: a
    half-worked writing graded `correct` is the lesser fault.
49. **A linear approximation** (4.2) is a `fillin` keyed the right-hand
    side of $L(x)$ as the source prints it, with no `answerForm` (the
    stem's $f$ retyped is `incorrect` by value); one asked with exact
    coefficients is pinned "Enter $L(x)$ with exact coefficients." —
    never "Enter the exact value.", which asks for a number. A constant
    $L$ is keyed as a function of $x$ (`1+0x`, `0x`), with no form and an
    `answerDisplay` of the source's $L(x)=1$: against a number key the
    grader answers `form` to any response holding a letter, which would
    tell the learner $L$ is constant. "Compute the value … by evaluating
    $L(x)$": the key is the value $L$ gives, the stem ending `Enter the
    value the linear approximation gives.` with ruling 48's pin where the
    source rounds, an exact terminating value under
    `decimal-or-fraction`. "Calculate the numerical error": the error is a
    second fill-in only where the author's script reproduces the source's
    figure, pinned to its significant figures (`decimal`, or
    `scientific-notation`); otherwise it is not asked. **A differential**
    takes `differential` alone (`math.md`, the `answerForm` table); one
    asked beside a given value of $x$ is pinned "Enter $dy$ in terms of
    $x$ and $dx.$"
50. **Extrema** (4.3). Of a continuous function on a closed bounded
    interval: four fill-ins at most, in the source's wording — the absolute
    maximum value, where it occurs (a list, ruling 51), the absolute
    minimum value, where it occurs. Anything else — an open or unbounded
    domain, "local and absolute extrema over $(-\infty,\infty)$", a
    piecewise or generic function, an extremum attained on a whole
    interval — is ONE `multiplechoice` among complete descriptions under
    ruling 27, four options, a balanced set (ruling 40), differing in which
    extrema exist, a value, a location, or local against absolute: the
    mistakes are an endpoint value forgotten, a critical point that is no
    extremum counted as one, maximum and minimum swapped, a local extremum
    called absolute. Critical points, and the extrema of each kind read
    off a graph ("Enter the $x$-value(s) where …"), are list fill-ins of
    $x$-values, under ruling 52 where one exercise of the set has none.
51. **A list whose length the stem does not give** (critical points,
    inflection points, where an extremum occurs, every $c$) is pinned so
    the wording does not give the count away — "Enter the exact value(s).",
    "Enter the $x$-value(s) of every local maximum." A key of two or more
    members is `answerMode="unordered"`; a one-member key takes no mode
    (`math.md`, the solution-set notes; lint). A `\pm` key is its two
    members as an unordered list, never `\pm` in the `answer` (the
    learner's `\pm2` grades `correct`).
52. **A part that one exercise of a set keys "none"** — no critical
    points, no local extrema, no inflection points, nowhere decreasing, no
    horizontal or no vertical asymptote: within ONE source set (one
    instruction line), that part is ONE `multiplechoice` on EVERY exercise
    the page takes from the set, among complete descriptions a real
    mistake reaches with `none` (or `nowhere`) last, so the empty case is
    not marked by its component (rulings 24 and 38); the set's other parts
    stay fill-ins. Take exercises so that each group keeps fill-ins for
    most parts.
53. **The Mean Value Theorem** (4.4). "Determine whether the theorem
    applies … justify" is ONE `multiplechoice` over one class in one order
    on every item of the page — `applies`; `does not apply: not continuous
    on the closed interval`; `does not apply: continuous but not
    differentiable on the open interval` — the justification unasked
    (footer); "show there is no $c$ … explain why the theorem does not
    apply" is ruling 13 over the same class without `applies`. "Over what
    intervals does it apply" is ONE `multiplechoice` among complete
    descriptions; "find all $c$" a list `fillin`; "estimate the number of
    points $c$" an integer `fillin`, asked only where the checker counts
    the solutions of $f'(c)=$ the secant slope by script. A calculator
    estimate of $c$ is ruling 48; a "prove" or "show that" with no single
    choice is ruling 13's `selfcheck`, at most one on the page.
54. **A model to write** (4.7: "$V(x)=x(20-2x)(30-2x)$", "write an
    equation that models … do not solve") is a `fillin` keyed the
    right-hand side with no `answerForm`, the stem naming the variable and
    what it measures in the source's words; its domain is a second
    `fillin` under ruling 22. Two dimensions ("100 ft by 100 ft") are two
    fill-ins where the stem names which is which, else a list.
55. **Newton's method** (4.9). An iterate is a `fillin`, $x_1$ and $x_2$
    two of them: an exact fraction under `lowest-terms` where the source
    keeps fractions, else ruling 48 with the source's places. "Solve to
    four decimal places" keyed "3.1623 or −3.1623": the stem names a
    starting value the page chooses so that one root is right (an author
    item, disclosed under ruling 10), or, where the roots are few, asks
    them all as a list. An iteration count depends on the stopping rule
    and the software and is not asked. "If it does not work, explain why"
    is ONE `multiplechoice` over what happens — `converges to a root`,
    `enters a cycle`, `the iterates are undefined`, `there is no solution
    to find` — on every exercise taken from the set.
56. **An antiderivative** (4.10) is a `fillin` keyed the source's
    right-hand side with its `+C` under `plus-constant` alone (`math.md`,
    the `answerForm` table), `\ln|x|+C` as the book writes it. "Show that
    $F$ is an antiderivative of $f$": the graded step is $F'(x),$ ruling
    32. "Find two possible functions" is not asked.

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
- No dot, label, or leader the art has is dropped, and none it lacks is
  added; a curve whose behaviour runs to the window's edge reaches it; a
  tick digit does not read as a mixed number. A four-digit number in a
  label or an `ariaLabel` is grouped as in prose, and every number in an
  `ariaLabel` (zeros, extrema, intercepts) is read back against its own
  spec.
- A diagram of people, vehicles, or scenery is drawn as dots and segments
  with word labels ("man", "airplane"), the scenery dropped, and the
  footer says so. A solid with stated dimensions is drawn to scale.
- A graph whose key the source art contradicts (2.3's exercise 123: the key
  and the alt text read $g(1)=-5,$ the curve passes through $-6$) is drawn
  from the art, and the exercise — or only the part the art contradicts
  (4.3's exercise 103) — is left unasked under ruling 11: never keyed
  from the drawing, never redrawn to fit the key.
- Where two readings of a source graph disagree (an author's and a
  checker's), or an author calls the art wrong, the author measures the
  art's pixels against its own ticks and records the measurement in the
  ledger before anything is drawn or changed (4.6's Figure 4.42).

## Gates

- `verify:source-keys` pairs few of this book's items with a source
  solution (folded stems, lettered parts): the third reading of its keys is
  the independent checker's solve and the blind solve, both required for
  every graded item of a chapter. A multiple choice that asks one lettered
  part of a source exercise is read as a prose key on math pages
  (`partsNotOptions`).
- A negative key pinned "negative if the quantity is decreasing" (ruling
  47) is held to the size the source prints (gate: `verify:source-keys`;
  a positive key against a printed negative still differs).
- A root asked "to four decimal places" is a rounding ask, as "round" is
  (gate: `verify:answers`, any "to <n> decimal places").
- A stem number that equals the key by the source's own arithmetic (4.2's
  exercise 55: $a=0$ and $L(x)=0$) is the parent's `SOUND_COINCIDENCES`
  entry in `tools/verify/verify-replay.mjs`, with its reason; any other
  key the stem prints is a page fix (gate: `verify:replay`).
