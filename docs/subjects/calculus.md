# OpenStax Calculus — book playbook

The book file for **Calculus Volume 1** (and Volumes
2 and 3). `docs/authoring-playbook.md` is the core and
[`math.md`](math.md) is the subject playbook: its notation, `answerForm`
vocabulary, `graphplot` and graph-core rules all hold here. This file
records the book's source, how its CNXML maps to a page, and the rulings
Chapters 2, 1, 3, 4, 5, and 6 of Volume 1 and Chapters 3, 4, and 5 of
Volume 2 made (December 13, 14, 20, and 21, 2026; the
narrative is in `docs/history/math.md`). Volume 1 is complete (December
21, 2026: six chapters, 45 sections, two Knowledge Checks), so these rules
govern edits and re-reviews of its pages (`docs/re-review/README.md`) and
are the template for Volumes 2 and 3. Volume 3 is complete (December 23,
2026: seven chapters, 43 sections, two Knowledge Checks). The three were
audited together and closed the same day (`docs/history/math.md`, "Calculus
Volumes 1 to 3: completion audit"). Where this file and
`math.md` differ, this file wins. A chapter is run from `docs/briefs/calculus/run.md`, and a
volume's Knowledge Checks from `docs/briefs/calculus/kc-run.md`, whose
`kc-prompts/author.md` holds the rules a calculus check adds to these.

## Source

- Bundle `calculus-bundle` (`openstax/osbooks-calculus-bundle`), pinned in
  `data/openstax/source-lock.json`; the checkout is scoped to the three
  volumes' collections (133 modules; Volume 1's are a preface, 6
  chapter introductions, 45 numbered sections, three appendices). Authors: Gilbert Strang and Edwin “Jed”
  Herman.
- PDFs: `sources/Math/calculus-volume-<n>_-_WEB.pdf`. The Volume 1 PDF index
  is the printed folio plus 8. The PDF is older than the pin, so where they
  differ the CNXML is the text and the difference is reported.
- The answer key prints odd-numbered exercises only; the CNXML `<solution>`
  is the same key and is the authority.
- Volume 1's Chapters 5 and 6 are also Volume 2's Chapters 1 and 2 (16
  section modules and two introductions), and Volume 2's last chapter is
  Volume 3's first (five sections).
- **A section two volumes share is authored once.** The page in the lower
  volume is the origin; the higher volume's page is derived from it by
  `node tools/source/calculus-shared.mjs write <N.M> [--volume V]`, which
  changes the volume and section number in the description, the
  `source_section`, and the footer and nothing else, and twins the
  origin's reconciliation decisions. Every exercise keeps its hash, so the
  ledger verifies it once and no checker or solver reads the derived page.
  A derived page is never edited by hand: edit the origin (by
  `docs/re-review/README.md`) and run `write` again. `calculus-shared.mjs
  check` (in `node --test`) fails on a derived page that differs from its
  derivation, and `write` stops on a reference it cannot renumber — a
  "Section 2.4", an "Example 6.51" — which is then a rule for `derivePage`,
  with a test, not a hand edit. A link to another page of the site is
  renumbered when it points into a chapter both volumes hold (Volume 1's
  `05-integration/…` becomes Volume 2's `01-integration/…`) and stays when
  it points into a chapter only the origin's volume holds (Volume 1's
  Chapters 1 to 4, from Volume 2: the cross-book link the source prints).
  A footer clause must be true in both volumes: it names what the page
  does, never the origin's number for it (6.9's cable example, whose
  "Section 2.4" is wrong in Volume 1 and right in Volume 2, is "a link to
  that section by its title" on both pages). A decision about a defect of
  the origin's numbering alone has no twin (`ORIGIN_ONLY_ERRATA`: erratum
  4441). `list` shows what is shared and what is derived. A shared chapter's landing is
  written by hand from the origin's (chapter number, weight, footer). The
  source map holds one page per module in each book.
- **A shared chapter's block of a Knowledge Check is derived too.** The
  chapter's review set is the same module, so the higher volume's check
  takes the origin check's `## Chapter N` block under its own chapter and
  section numbers: `node tools/source/calculus-shared.mjs check-block
  <chapter> [--volume V] --out <scratch page>`, handed to `assemble` beside
  the authored chapters. Every item keeps its hash and its ledger record;
  no author, checker, or solver reads the block, and `calculus-shared.mjs
  check` fails when it differs from the derivation. The head and the footer
  are the page's own, written by the parent: the footer repeats, under this
  volume's section numbers, each clause of the origin's footer that
  concerns the block. A block edited at the origin is derived and
  assembled again.
- Volume 2 (`content/math/calculus-volume-2/`, pinned December 21, 2026,
  seven chapters, 43 sections, two Knowledge Checks) is `complete`
  (December 22, 2026), so its pages are edited and re-reviewed under
  `docs/re-review/README.md`; its PDF index is the printed folio plus 8.
- Volume 3 (`content/math/calculus-volume-3/`, pinned December 22, 2026,
  seven chapters, 43 sections, two Knowledge Checks) is `complete`
  (December 23, 2026), so its pages are edited and re-reviewed under
  `docs/re-review/README.md`; its PDF index is the printed folio plus 8.

## The CNXML, element by element

| Source | Page |
|---|---|
| `<md:abstract>` objectives (numbered 2.2.1 …) | the objectives callout, one per list item, without the numbers; a Practice heading repeats the objective without its final period |
| a `<section>` of the module | a `## ` heading with the source title |
| `<example>` | `### Example: <source title>`, the problem, then **Solution**; lettered parts keep the source's letters (a., b.) |
| `note class="checkpoint"` (the book's Try It) | a real graded component directly after the example it follows, source numbers and wording kept, the "Checkpoint 2.x" label dropped; the source's hint becomes the item's `hint`, rewritten where it would give a result |
| `note class="theorem"` | a `callout type="info"` opening with the theorem's bold title, the statement verbatim; a proof stays as prose under a bold **Proof** lead-in |
| a `<note>` titled "Definition" | a `callout type="info"` opening **Definition.** |
| a class-less `<note>` with another title ("Continuity from the Right and from the Left"; "Rule: Vertical Line Test"), a `<note>` titled "Rule" among them (Volume 2, 3.2: "Rule: Integrating Products of Sines and Cosines of Different Angles") | a `callout type="info"` opening with the title in bold |
| a `<section>` nested in a section | a `## ` heading too: every section, at any depth, is `## ` with its source title, and its examples are `### Example:`; a section titled "Proof" is a bold **Proof** lead-in |
| `note class="problem-solving"` | a `callout type="info"` opening **Problem-Solving Strategy: <source title>**, then the numbered list |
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

The box above the page where the book first prints a Greek letter or a sign
(Σ in 5.1, ∫ in 4.10) is made by the build from the page's own KaTeX; an
author writes nothing for it.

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
    one key is the bare $\varepsilon$. A count of subintervals that makes an
    error small enough (5.6's exercise 377, "the smallest $N$" whose Riemann
    sum is within the tolerance) is pinned `Enter the smallest whole number
    $N$ that works.` and computed by script at every $N$ up to the key.
    Before keying, the author and the checker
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
    `form`, and so is `\mathbb{R}` against $(-\infty,\infty)$; it is never keyed. The body keeps the
    source's notation, and the footer says Practice asks for intervals. A
    finite set of numbers is an unordered list. A domain "of
    consideration" the source keys closed, where the open interval is as
    defensible (4.7's $[0,10]$), is pinned `Enter the domain as a closed
    interval.` An interval of increase or
    decrease read off a graph is asked the same way; a part keyed "none" or
    "not increasing" is not a fill-in.
23. **A closed class is ONE `multiplechoice` over the class, in one order
    on the page**: `yes`/`no`; `inverses`/`not inverses`;
    `one-to-one`/`not one-to-one`; `equal`/`not equal` (5.1's "are they
    equal", the explanation unasked); `even`, `odd`, `neither`; `increasing`,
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
    writing, and with the stem retyped. A derivative by the Fundamental
    Theorem of Calculus, Part 1 (5.3) is this item: the grader answers
    `form` to a `\frac{d}{dx}\int` left standing and `incorrect` to the
    integral alone. An absolute value in a key (`|\sin x|\sin x`) is typed
    as the source prints it and probed in both orders written
    `\left|…\right|`, which is what the keyboard types; a bare
    `\sin x|\sin x|` misparses.
33. **A key equal to the stem's own function** (the fourth derivative of
    $\cos x$) is ONE `multiplechoice` over the derivatives in the cycle, in
    the cycle's order.
34. **A simplified difference quotient or average velocity in $h$** takes
    `polynomial` where the key is one (it refuses the substituted
    quotient); the source's own "simplified" is not said twice.
35. **A number** — a slope, $f'(a),$ a rate — follows ruling 9:
    `decimal-or-fraction` for an exact terminating decimal or short
    fraction (`17/2` grades `correct` against `8.5`), `decimal` for a
    value the stem asks rounded, with the rounding pinned in the source's
    words (an exact value typed there is answered `form`), and `decimal`
    for an integer key of a computed quantity — a total, a distance, a count
    the learner works out (5.1–5.4) — which refuses the unfinished `900/5`
    and needs no rounding pin. The unit is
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
    reproduce is a finding for the parent, not a key. A value that
    terminates where the source prints it rounded (5.1's 8.03125, printed
    8.0313) is keyed exact under `decimal-or-fraction`, the stem ending
    "Enter the exact value." A rounded key in scientific notation takes
    `sig-figs:<n> last-digit:0 scientific-notation` (5.3's exercise 199(b):
    under `scientific-notation` alone the unrounded $1.3452\times10^{11}$
    grades `incorrect`). The footer has one
    clause for the added rounding instructions. Every key with no
    terminating decimal has "Enter the exact value." in its stem (ruling
    51 for a list) (gate: the exact-pin lint, `tools/lint/exact-pin.mjs`,
    an error on this book since December 20, 2026: a
    `decimal-or-fraction` fill-in keyed with such a fraction and no
    "exact" in its stem; a stem that asks for an expression is exempt,
    3.1's average velocity keyed $\tfrac13$; a point or a bracket vector
    is read by its members since December 23, 2026, when a centre of mass
    keyed $(\tfrac{8}{15},\tfrac{8}{15})$ passed without the word); an exact key holding $\pi$ takes `no-like-terms` (with
    no form a half-worked line grades `correct`) where it is a sum or a
    quotient ($10-2\pi,$ $\tfrac{2}{3\pi}$), and `single-term` where it is
    a multiple of $\pi$ ($2\pi,$ $12\pi R^2$), since `no-like-terms` takes
    the half-worked $\tfrac12\pi\cdot2^2$ (5.2). A pure radical takes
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
    32. "Find two possible functions" is not asked. **An indefinite
    integral** (5.5 to 5.7) is the same item, keyed as the source prints
    it — with `\ln|x|` where the source writes the bars, without where it
    does not and the argument is positive wherever the integrand is defined
    (ruling 87 has the other case; `\ln(x\cos x)+C` takes `\ln|x\cos x|+C` too; the reverse does
    not hold, ruling 68). Probe the source's writing, one writing that
    differs by a constant (an expanded power, $\tfrac14\sin^2$ for
    $-\tfrac14\cos^2$), and the key without `+C` (`form`). A source key
    printed without its `+C` (5.6's checkpoints 5.32 and 5.33) is keyed
    with it: a corrected key, with its Source note, footer clause, and
    errata line. An answer whose method the stem names is pinned to it
    (5.7's exercise 435, "in terms of $\cot x$").
    - **An inverse-secant antiderivative** of an integrand with no bars on
      $u$ (5.7's exercise 417, $\tfrac{1}{x\sqrt{x^2-4}}$) is keyed in the
      form of the module's own rule, $\tfrac12\sec^{-1}\tfrac{|x|}{2}+C,$
      right on both sides of the domain; the source's barless writing,
      right only for $x>2,$ goes in the fill-in's `accept`. It is a
      corrected key, with its Source note (which prints no key, ruling
      66), footer clause, and errata line. Where the integrand itself
      carries $|u|$ (5.7's exercises 401 and 415), the source's barless
      key is right on both sides and stands as printed; the barred writing
      is rightly `incorrect` there.
    - **`accept`** holds further keys, separated by `;;`, each graded as
      the key is and held to the same key rules (`math.md`, the
      `plus-constant` row; lint). Chapter 5 used it for two things: the
      source's second writing beside a corrected key (417 above), and the
      unsimplified result of a substitution whose domain is smaller than
      the key's — 5.6's exercise 341, $\int\tfrac{e^{\ln(1-t)}}{1-t}\,dt$
      keyed `t+C` with `accept="-e^{\ln(1-t)}+C"`, the substitution's own
      result, which is otherwise `incorrect` because it is not defined
      where the key is (ruling 68). Like a pin, it never accepts a family
      of answers wholesale.
57. **A definite integral, an area, or an average value that is a number**
    (5.1 to 5.7) is a `fillin`. The retyped integral (`\int_0^2x\,dx`) is
    answered `form` under every value form, so the form is chosen by the
    key alone:
    - an integer, a terminating decimal, or a short fraction:
      `decimal-or-fraction` (rulings 9 and 35); an integer key of a
      computed quantity, ruling 35's `decimal`;
    - a key holding $e$ or a logarithm ($\tfrac12(e^4-1),$
      $\tfrac13\ln\tfrac{26}{7},$ $\ln(\sqrt3-1),$ $\tfrac{1}{\ln65536}$):
      `exact`, the stem ending "Enter the exact value." `exact-log` and
      `no-like-terms` each refuse some of these keys as typed; `exact`
      takes $\tfrac13(\ln26-\ln7)$ and $\tfrac{1}{16\ln2},$ refuses a
      decimal, and takes some half-worked writings ($(\tfrac12e^2-4)-
      (\tfrac12-0)$), the lesser fault of ruling 48. A key holds no
      digit-group comma (`\ln(65536)`, shown grouped through
      `answerDisplay`) and no decimal point: the source's
      $4\ln4-7.5+\tfrac{e^2}{2}$ is keyed with `\frac{15}{2}`;
    - a multiple of $\pi$ that an inverse trigonometric value gives (5.7):
      `evaluated-trig radians single-term`, "Enter the exact value." — it
      refuses `\sin^{-1}(\frac{\sqrt3}{2})` and
      `\frac{\pi}{4}-\frac{\pi}{3}`; a list of such values takes
      `evaluated-trig radians no-like-terms` (5.2's exercise 115;
      `verify-section` requires `radians` beside `evaluated-trig`);
    - another key holding $\pi$: ruling 48 (`single-term` for a multiple of
      $\pi,$ `no-like-terms` for a sum or quotient);
    - a radical: `simplified-radical`, except a key the source leaves
      unrationalized ($1-\tfrac{2}{\sqrt5}$), which takes `exact`.

    An average value and "a point $c$ where $f(c)=f_{\text{ave}}$" are two
    fill-ins: the value, then $c$ as a list under ruling 51 ("Enter the
    value(s) of $c$."). An unevaluated integral is never a fill-in key
    (ruling 59).
58. **A sum.** A sum to compute ("use the rules for sums of powers", a
    sigma to evaluate) is a `fillin` under `decimal`, which refuses the
    retyped `\sum_{i=1}^{10}i` and the unworked `385-30` (`integer` and no
    form take both); a grouped response (`40,375`) is `correct`, and the
    key is written without the comma. "Express the endpoint sum in sigma
    notation but do not evaluate" (5.1's 24 to 27) is a `fillin` under
    `summation`, the stem ending "Enter the sum in sigma notation." — a
    re-indexed sum and another index letter are `correct`, the other
    endpoint `incorrect`; the coefficient may be any nonzero constant
    (`0.4\sum…`, `\frac{e-1}{100}\sum…`; `math.md`, the `answerForm`
    table). 5.1's exercise 27, ruled before the form took a coefficient
    holding $e,$ stands as ONE `multiplechoice` among complete sums that
    differ in the endpoint or the width. A sum whose general form is a
    "show that" (exercise 135, $\tfrac{N(N+1)(2N+1)}{6}$) is not a fill-in.
59. **"Express the limit as an integral"** — a limit of $L_n$ or $R_n$ as a
    definite integral (5.2's 60 to 69), and a checkpoint keyed a sum of
    integrals (5.11) — is ONE `multiplechoice` among complete integrals that
    differ in a limit of integration or the integrand, as a real mistake
    reaches them (ruling 39's discipline; the key's position varies, ruling
    18).
60. **Riemann sums.** $L_n,$ $R_n,$ an upper or a lower sum is a `fillin`,
    exact where the value terminates (`decimal-or-fraction`, ruling 48 where
    the source prints it rounded), else ruling 48 with the source's places
    once the author's script reproduces the source's figure. A sum of 100
    terms "on a calculator or a computer program" is asked at most twice on
    a page (ruling 44), and only where the script reproduces it. "Is the
    sum an overestimate or an underestimate" is ONE `multiplechoice` over
    `overestimate`, `underestimate` (ruling 23), and where the instruction
    itself offers a third verdict ('if the two agree, say "neither"'), over
    the instruction's own three on every item of the set; the page's items
    are not all one verdict, and the explanation is not asked. A count of
    grid squares for a lower and an upper bound (5.1's exercise 57) is
    asked where the author's count by script reproduces the key; a graph
    whose count does not reproduce is left unasked under ruling 11. A
    "graph the function" part is ruling 17; a checkpoint's two
    approximations are two fill-ins.
61. **"Use a change of variables to show that the definite integral is
    equal to zero"** (5.5's 306 to 311): under ruling 13 the graded choice
    is the integral the substitution gives — ONE `multiplechoice` among
    four complete transformed integrals, no two the same integral, at most
    three such items on the page. At least two have equal limits (the
    source's and one a $du$ mistake reaches), so the key is never the only
    option whose value is zero; and the four form a 2×2 of two features
    (the coefficient right or wrong × the limits converted or left in the
    old variable), so the key is not the one option that shares a feature
    with every other (5.5's exercises 307 and 309; 315's choice is the
    model). The comparison-theorem "show that" exercises (5.2's 104 to
    109) are ruling 13 as it stands.
62. **"Use the evaluation theorem to express the integral as a function
    $F(x)$"** (5.3's 190 to 193) is a `fillin` keyed the right-hand side,
    no form, no `+C`; a constant key ($F(x)=0$) is ruling 49's `0x` with
    `answerDisplay`.
63. **"Evaluate $\int f$ with $C=0$ …, graph …, find a value of $C,$ if
    possible"** (5.5's 298 to 305; 5.7's 407 to 410 and 417 to 422): the
    antiderivative is a `fillin` under ruling 56, general, with `+C`,
    pinned "Enter the general antiderivative, ending in $+C.$"; the graph
    is ruling 17. Where the set's keys differ on whether a $C$ can be found
    (5.5), "can a value of $C$ be found" is ONE `multiplechoice` over
    `yes`, `no` on EVERY exercise taken from the set (ruling 38), and the
    value of $C$ is not asked (it depends on which antiderivative the
    learner wrote); where every key finds one (5.7), only the
    antiderivative is asked. The footer says what is not asked.
64. **Displacement and distance, a net change with a unit** are ruling 35:
    the unit named in the pin, never typed; net displacement and total
    distance are two fill-ins; a key the source rounds is ruling 48. A
    function of time ($v(t),$ $h(t),$ $Q(t)$) is a `fillin` with no form
    (ruling 54).
65. **"Write an integral that expresses the increase … and evaluate"**
    (5.4's 213 to 221): the value is the fill-in — a one-term expression in
    $s,$ $p,$ or $R$ ($36p,$ $18s^2,$ $12\pi R^2$) under `single-term`,
    which refuses the half-worked $6(4s^2-s^2)$; the integral is not a
    second item.
66. **A `*Source note:*` line and a footer clause say what the source got
    wrong and never print a key of the page** — not the corrected formula
    or value where that is what an item asks (5.4's exercise 225 and
    checkpoint 5.23; 5.1's footer printed 8.03125). The key-print lint
    (`tools/lint/lints-leaks.mjs`) reads both: a Source note that prints
    the adjacent item's key, and a footer that prints a fill-in's key or a
    multiple-choice key written as mathematics, are
    errors on every book since December 20, 2026, when the other books'
    59 hits were reworded (Chemistry keeps its own footer rule in place
    of this one).
67. **An unasked part of an asked exercise** keeps the source's sentence in
    the stem, and the footer names the parts not asked, by exercise. A
    keyed exercise of a kind the section has nowhere else is not dropped
    (ruling 31; 5.1's exercises 41 and 57); one left unasked for a reason
    (a key that does not reproduce, ruling 11) has its reason in the
    ledger.
68. **What the grader does with an integration answer** (December 20,
    2026; probe before relying on any of it):
    - A response holding an unevaluated `\int` against a key holding none
      is `form`, before anything is evaluated (a typed integral with
      symbolic limits took about 90 seconds before; 5.4's 219 and 221).
    - A response defined on less than the key's domain is `incorrect`:
      `\ln x+C` against `\ln|x|+C`, `-e^{\ln(1-t)}+C` against `t+C`. Where
      the integrand's own domain is the smaller one, `accept` carries the
      unsimplified writing (ruling 56).
    - `plus-constant` compares each side of the domain with its own
      constant, so a writing right only for $x>a$ ($\sec^{-1}\tfrac x3$
      against $\sec^{-1}\tfrac{|x|}{3}$) is `incorrect` in both directions.
      Nested bars (`\ln\left|\ln\left|x\right|\right|`) are read.
    - Inverse cotangent is evaluated on $(0,\pi)$ (it was never evaluated
      before) and inverse cosecant is read, on the book's ranges:
      $-\tfrac1{10}\cot^{-1}\tfrac{2x}{5}+C$ against
      $\tfrac1{10}\tan^{-1}\tfrac{2x}{5}+C$ is `correct`; so is
      $-\tfrac13\csc^{-1}\tfrac x3$ beside $\tfrac13\sec^{-1}\tfrac x3,$
      after a coefficient as well.
    - In a list, an exact member typed against a decimal key's member is
      `form` (5.7's exercise 437).
    - A Greek-letter key ($\theta$ terms under `plus-constant`) passes the
      constant-key check.
    - Not read (`invalid`): a key in $N$ followed by a bracket
      (`\frac{N(N+1)(2N+1)}{6}`) and `e^u|_0^4`; a hint never
      suggests them. A logarithm to a positive whole power is read as the
      power of the logarithm, in a response, a key, and an `accept` member:
      `\ln^5(2)`, `\ln^5 2`, `\ln^2x`, `\ln^2|x|`, `\log^2x`, `\log_3^2x`
      are $(\ln 2)^5$, $(\ln x)^2$, …; `\ln^{-1}` stays `invalid`. A key of `N` alone is reserved (5.4's exercise 215
      went unasked).
69. **An area between curves or a volume that is a number** (6.1, 6.2)
    is ruling 57's `fillin`; the source's "units²" and "units³" are
    neither typed nor pinned. A volume that is a multiple of $\pi$
    ($8\pi,$ $\tfrac{4096\pi}{5},$ $2\sqrt6\pi,$ $2\pi^2$) is
    `single-term` with "Enter the exact value." — it takes `819.2\pi` and
    `\pi\sqrt{24}`, refuses a decimal and a standing integral, answers
    `form` to `\pi\cdot8`, and takes the half-worked `\pi(16-8)`, the
    lesser fault. A key the source factors with a leading minus
    ($-2(\sqrt2-\pi)$) is `form` to its own writing under
    `no-like-terms`: it is keyed `2\pi-2\sqrt2` under
    `simplified-radical`, the source's writing in `answerDisplay`. A power
    of a logarithm in a key is typed `(\ln2)^5`, the source's
    $\ln^5(2)$ in `answerDisplay` (the grader reads both since December
    20, 2026). A four-digit number in a key is typed without its group
    comma and shown grouped through `answerDisplay`.
70. **"Find the exact area … if possible; if you are unable to determine
    the intersection points analytically, use a calculator"** (6.1's 38 to
    47): each item ends with its own pin — "Enter the exact value." for an
    exact key, "Round to three decimal places." under `decimal` for a
    calculator key once the author's script reproduces it (ruling 48) —
    and at most four calculator items of the set are asked. The pin tells
    the learner which case an item is; that is accepted.
71. **A number and what it represents** (6.1's 49 and 51): the number is
    its own `fillin` first, its unit in the pin; the meaning is ruling
    40's ONE `multiplechoice`, a 2×2 in which EVERY option carries the
    unit the fill-in's pin names (a unit feature is settled by the pin
    above it: 51's first draft varied miles against miles per hour) and no
    option prints the number or a limit of integration the fill-in needs.
    Where naming the meaning names the method (Volume 2, 3.3's exercise
    165: "evaluate without using calculus", keyed $\tfrac{9\pi}{2}$ and
    "area of a semicircle with radius 3"), the choice stands in a
    `followup` directly after the fill-in, hidden until the number is
    right (the blind solver's catch).
72. **A volume in letters** (6.2's 67, 103 to 113): the stem names the
    letters in the source's words and ends "Enter the volume in terms of
    $r$ and $h.$"; a one-term key is `single-term` (ruling 65), a factored
    key takes no form (ruling 54), a printed "V=" is not part of the key.
    The author and the checker each derive it by their own integral and
    test it at two parameter sets. **A "derive the formula" checkpoint
    with no printed solution** (6.6, the cone) is ruling 13's one choice:
    a `fillin` for the cross-section's area $A(x)$ under the set-up of the
    worked example it follows, an author item disclosed in the footer.
73. **A region the stated curves do not enclose** (6.1's exercise 41: the
    printed key needs the $y$-axis as a boundary the stem never names) is
    left unasked under ruling 11 — a stem is never settled by its hint —
    and, unlike ruling 11's unsettled values, it is a confirmed defect in
    the errata file; the footer names the exercise by its curves and
    prints no key.
74. **Volumes by shells** (6.3). A volume is ruling 69; a volume in
    letters, ruling 72; a calculator key (149) ruling 70's "Round to four
    decimal places." under `decimal`; a key with a fractional power
    ($\pi\left(\tfrac{6\cdot2^{2/3}}{5}-\tfrac{11}{10}\right)$) is `exact`
    in the source's first writing (`no-like-terms` answers `form` to the
    key's own factored writing). **"Select the best method … and set up
    the integral (do not evaluate)"** (Checkpoint 6.17) is ruling 59's ONE
    `multiplechoice`, a 2×2 of two methods and two pairs of limits, in
    which only the key equals the volume — each distractor's value is
    computed in the ledger — so the "best" method is never a matter of
    taste. "Use both methods", "graph with technology", "draw a typical
    slice", and "determine which method you think would be easiest" are
    not asked (rulings 17 and 67): the volume is the item. **Three curves
    that bound more than one region** (exercise 157) are ruling 73. Where
    a set's instruction names a boundary that an exercise of the set does
    not have (130 to 139's "$y=0$" on exercise 135), the stem keeps the
    source's words and a `*Source note:*` line under the item says which
    boundary the exercise itself names.
75. **Arc length and surface area** (6.4). A length or an area that is a
    number is ruling 57's `fillin`, its "units" neither typed nor pinned:
    a pure radical under `simplified-radical`; a radical with a logarithm
    ($\tfrac18(4\sqrt5+\ln(9+4\sqrt5))$) under `exact`; a one-term
    multiple of $\pi$ under `single-term`; $\pi$ times a bracket of
    radicals ($\tfrac{\pi}{6}(17\sqrt{17}-1)$) under `exact`, keyed as the
    source writes it — `no-like-terms` answers `form` to the key's own
    writing, and `simplified-radical` to the $17^{3/2}$ the section's own
    example prints. "If you cannot evaluate the integral exactly, use
    technology" is ruling 70, every calculator key of the section asked
    once the script reproduces it; a checkpoint that says "use a computer
    or calculator" is pinned to the source's own places. A length "to
    buy, measured in a whole number of feet" (211) rounds up, and its hint
    says the length bought cannot fall short. An exercise keyed only the
    number a family of lengths approaches (213) is ONE `fillin` pinned
    "Enter the number the arc length approaches as $n$ increases." A
    printed answer that is a reference ("look up Gabriel's Horn") is no
    model answer, and the exercise is not asked. "As seen here" is dropped
    from a stem whose picture is omitted, with a footer clause.
76. **Mass, work, and force** (6.5) are ruling 35: the unit in the pin in
    words ("Enter the work in foot-pounds.", "… in joules.", "Enter the
    force in newtons."), never typed; an integer of a computed quantity
    under `decimal`, typed without group commas and shown grouped through
    `answerDisplay`. A key the source prints "approximately" where the
    integral terminates (Checkpoint 6.28's 7,164,520,000 lb against the
    exact 7,164,518,400) is keyed exact with the source's rounded figure
    in `accept`. A key in millions ("$23.25\pi$ million ft-lb") is keyed
    written out (`23250000\pi`, `single-term`), the pin naming the unit so
    the learner does not enter millions. A fraction times a power of ten
    ($\tfrac43\times10^{12}$) is `exact`, pinned "Enter the exact work in
    foot-pounds." A printed key that the stem's own numbers do not give by
    any reading (245: $9.71\times10^8$ printed) is a corrected key under
    `sig-figs:3 last-digit:0 scientific-notation`, with its Source note,
    footer clause, reconciliation entry, and errata line. A folded stem
    (ruling 7) keeps the verb of the unkeyed exercise: 241's first stem
    dropped 240's "winding up", and the blind solver could then read "lift
    the cable 50 ft" as raising the whole cable.
77. **Centers of mass and the theorem of Pappus** (6.6). A center of mass
    or centroid that is a point is ONE `fillin` keyed the ordered pair as
    the source prints it, the value form applied per coordinate:
    `decimal-or-fraction` for fractions (it takes `(1.5,1.2)`, answers
    `form` to a pair typed without its parentheses), `decimal` for an
    integer pair, `no-like-terms` for a pair holding $\pi$ with "Enter the
    exact coordinates.", no form for a pair in letters ("Enter the center
    of mass in terms of $a$ and $b.$"). A moment is ruling 35, its unit in
    the pin. A center of mass on a line and a Pappus volume are rulings 57
    and 72 by key. **Curves that enclose two mirror-image regions** (277,
    285, 289, 291: $y=0$ and an ellipse; a quarter-circle's $y=0$ and
    $x=0$) are asked in the source's words, the key the source's centroid
    and the reflected centroid in `accept`: two answers are right and both
    are taken, the footer says which exercises accept the reflection, and
    each goes on the "reviewed and not errata" list. This is not ruling
    73: regions that are not one reflection apart (6.3's 157), and a
    region the named curves do not close (273, which needs an unnamed
    $x$-axis), stay unasked. "Find the area $M$ and the centroid", keyed
    only the centroid, keeps the source's sentence and asks the centroid
    (ruling 67). A hint never says which coordinate symmetry settles. A
    free-standing instruction line is removed, and its words carried in
    the stems, where the group goes on to exercises of another set
    (ruling 20; 281 and 283 above 291 and 293).
78. **Logarithms and exponentials** (6.7). Derivatives are ruling 32 — a
    checkpoint keeps the source's $\tfrac{d}{dx}(\ldots)$ in its stem (the
    retyped stem is `form`), a lettered checkpoint is one fill-in a
    letter, a constant derivative is keyed the number under `decimal`.
    Indefinite integrals are ruling 56, the bars as the source prints
    them; a key printed without `+C` (319) is corrected. "Simplify into a
    single logarithm" keyed $4\ln2$ is `exact-log`, which takes `\ln16`
    and answers `form` to the stem retyped. Definite integrals and areas
    with logarithms are ruling 57's `exact`. An author item that asks for
    a limit of integration $b$ from an area under $y=1/t$ pins the side
    ("the number $b>1$"): the area is the same at $b$ and at its
    reciprocal image, and the first draft keyed one of the two.
79. **Growth and decay** (6.8). A number with a unit is rulings 35 and 48;
    a two-question checkpoint is two fill-ins that each carry the whole
    stem and say which question to answer. A time the source prints in
    days, hours, and minutes (359, 367) is ONE `fillin` in the larger
    unit, rounded to two decimal places, the footer saying how the source
    prints it. A rate keyed a percent is `percent`, pinned "Enter the rate
    as a percent, including the % sign, rounded to three decimal places."
    A yes/no settled by a computed number (355's age of the relic) asks
    the number and not the verdict. A growth "at 1% a year" under "use
    $y=y_0e^{kt}$" (357) has two sound readings — annual factors, the
    source's 73, and $k=0.01,$ 72: the key is the source's and the other
    is in `accept`. A derivative whose coefficient the source rounds (371,
    375) asks the coefficient, the exponential printed in the stem
    ("Find the derivative $P'(t)=ce^{0.01604t}.$ Enter $c,$ rounded to
    …"). Against a whole-number key the grader answers `incorrect`, not
    "now round it", to the exact expression (`500e^{12}`): it cannot tell
    a rounded integer key from an exact one, and that is left as it is.
80. **Hyperbolic functions** (6.9). `\sinh`, `\cosh`, `\tanh`, `\coth` are
    TeX commands; `sech` and `csch` are `\operatorname{sech}`,
    `\operatorname{csch}` on the page and in every key, an inverse
    `\sinh^{-1}x`, `\operatorname{sech}^{-1}x`. The grader reads all of
    them since December 21, 2026 (before, `\operatorname{csch}x` was a
    product, a bare argument ran on through a following
    `\operatorname{sech}x`, and `\coth^{-1}` never evaluated). Derivatives
    are ruling 32 and integrals ruling 56; an exponential or logarithm
    writing of a right answer grades `correct`, an inverse on the wrong
    domain ($\tanh^{-1}$ for $\coth^{-1}$) `incorrect`. **An
    antiderivative of $\tfrac{1}{a^2-x^2}$ with no domain stated** (413)
    is keyed the source's $\tanh^{-1}$ with the $\coth^{-1}$ writing in
    `accept` (ruling 77's use: both are right by the stem), disclosed in
    the footer. **A key that is the stem's own function** — the sum
    $\cosh x+\sinh x$ asked as an expression (377), or as its own
    antiderivative plus $C$ (403) — is ruling 33's ONE `multiplechoice`,
    a 2×2 of the features a mistake changes, the two keys in different
    positions. A "show that" or "prove" keyed "Answers may vary" is not
    asked (ruling 75's last case). A printed estimate that rests on an
    unstated constant and method (421: 37.30 is a twelve-strip midpoint
    sum at $g=9.8$) is left unasked and logged as an erratum. An exercise
    on a worked example's own integrand (397) is ruling 30. A hint never
    sends the learner to the table row that prints the key.

81. **Integration by parts** (Volume 2, 3.1). "Use the guidelines in this
    section to choose $u$" is a `fillin` with no `answerForm`, keyed the
    expression alone, the stem ending "Enter the expression you choose for
    $u.$"; the hint may name the guideline, never the factor. "State
    whether you would use integration by parts… If not, describe the
    technique" is ONE `multiplechoice` over the techniques the keyed
    answers and the section name (`integration by parts`,
    `substitution`), the $u$ not asked; where the keyed answers are all one
    technique, ruling 8's author item supplies the other. "Integrate using
    two methods", both parts keyed one expression, is ONE `fillin` under
    ruling 56 ending "Enter the antiderivative both methods give." A
    reduction formula to derive, keyed "Answers vary", is not asked. An
    inverse-secant key the source prints in a form right on both sides of
    the domain ($\tfrac12x(-\sqrt{1-\tfrac{1}{x^2}}+x\sec^{-1}x)+C$)
    stands, with the ordinary writing right only for $x>1$ in `accept`.
82. **Trigonometric integrals** (Volume 2, 3.2). A reduction formula
    applied once, keyed with an integral left standing (Checkpoint 3.13),
    is ruling 59's ONE `multiplechoice` among complete right-hand sides
    that differ in a coefficient or the remaining power. "Fill in the
    blank to make a true statement" and "use an identity to reduce the
    power" are each ONE `multiplechoice` (ruling 33): as fill-ins the
    grader takes `1-\sin^2x` for `\cos^2x` and the stem's own `\sin^2x`
    for `\frac{1-\cos(2x)}{2}`. A key the source prints as two forms joined
    by "or" is ONE `fillin` under ruling 56 keyed a form the source prints
    whole — the two differ by a constant, and `plus-constant` takes either.
    A differential equation keyed "… $+C=f(x)$" is ruling 56: the general
    solution, keyed the expression with `+C` in the equation's own
    variable. "Show that $f$ and $g$ are orthogonal", where the group's
    definition prints that the inner product is 0, is ONE `multiplechoice`
    on the step the argument turns on (the sum the integrand becomes): a
    fill-in for the value would be answered by the definition above it.
    "Determine which one is more difficult to evaluate. Explain your
    reasoning." is ONE `multiplechoice` over `the first integral` and `the
    second integral`, the explanation not asked.
83. **Where ruling 30 stops.** It removes a Practice item whose KEY the
    body prints or asks: an indefinite integral a worked example works out,
    an exercise that repeats a checkpoint, an integral the section lists. A
    definite integral, an area, a volume, or an average value over an
    integrand the body integrates is a new ask and stays (3.1's 43 and 45;
    3.2's 97 and 115). The checker reads every Practice integrand against
    the body's worked integrands for the first kind.
84. **Small corrections and what a footer may say.** A `dx` the source
    drops from a worked line, and a wrong word in a step label, are
    corrected with a visible Source note and a footer clause; one inside a
    hint, and stray or missing punctuation, take the footer clause alone
    (ruling 46). A footer names an author item as "written for this page"
    and never by its integral or the reason it was written, which would
    mark it as the odd one out of its set (ruling 66). A rounding
    instruction that disagrees with the printed key ("two significant
    digits" beside 2.05) follows the key the script reproduces (ruling
    48), with its Source note.
85. **A Practice heading whose objective ends in math** drops the period
    inside the math: `…and $\cos x$` for the objective's `…and $\cos x.$`
    (lint, December 21, 2026).
86. **Trigonometric substitution** (Volume 2, 3.3). "Write using a single
    trigonometric function" is a `fillin` under `single-trig-function`
    (the retyped `9\sec^2\theta-9` is `form`); the form does not read
    hyperbolic functions, so a key such as $a^2\cosh^2\theta$ is ONE
    `multiplechoice` (ruling 82). "Complete the square" keyed a squared
    binomial plus a constant is `vertex-form`. A substitution that turns
    one integral into another, "do not evaluate", is ruling 59's ONE
    `multiplechoice` among complete integrals. In a choice of technique
    that offers `trigonometric substitution`, Section 1.5's substitution
    is the option `$u$-substitution`: "substitution" alone is true of both.
87. **A key with a parameter, and a key right on part of the domain.** The
    grader reads a letter such as $a$ as a variable, so
    `\ln|x+\sqrt{x^2-a^2}|+C` is `incorrect` against the source's
    $\ln\left|\frac{\sqrt{x^2-a^2}+x}{a}\right|+C$ though they differ by
    the constant $\ln|a|$: key the form without the division and put the
    source's in `accept`. An antiderivative a learner reaches by the
    section's own substitution and that is right on the part of the domain
    the substitution covers (a logarithm without bars where the stem
    assumes $x>2$; $\cosh^{-1}x$ where the stem names that substitution;
    the ordinary form of 3.3's exercise 145, whose printed key
    $\frac{(-1+x^2)(2+3x^2)\sqrt{x^6-x^8}}{15x^3}+C$ is the one right on
    both sides) goes in `accept`, and the footer names the exercises. The
    checker probes, for every logarithm key, the same answer without bars
    and its inverse-hyperbolic writing. A key whose FORM is undefined on
    part of the integrand's domain (3.5's 247, $\cosh^{-1}\frac{x+3}{3}$
    for $x<-6$) is ruling 56's inverse-secant case: a corrected key. A
    logarithm printed without bars whose argument is negative on part of
    the integrand's domain (3.2's $\sec^3$ item, 3.3's 155, 3.4's 243,
    3.5's 283) is a corrected key too: keyed with the bars, the printed
    form in `accept`. An
    initial-value problem's `accept` takes its logarithms without bars
    where they are right on the solution's interval.
88. **Partial fractions** (3.4). A decomposition is a `fillin` under
    `expanded no-like-terms`, the stem ending "Enter the partial fraction
    decomposition."; the retyped rational function is `form`, and a sum
    with two of its fractions left combined is `correct` (the form cannot
    count fractions; accepted). "Give the form of the decomposition; do
    not solve for the constants" is ruling 59's ONE `multiplechoice`: the
    key and the forms the two classic mistakes give. An instruction that
    says "two simpler rational expressions" above keys of three and four
    fractions drops "two" (ruling 84).
89. **The table of integrals and a CAS** (3.5). The site has no Appendix A:
    the body prints each numbered formula its examples cite, and Practice
    opens the table groups with ONE displayed list of the formulas the
    asked items need, in the table's letters, taken exactly from module
    `m54049`, without saying which item uses which. "Use a CAS" drops its
    `[T]`; an item keyed an antiderivative the chapter's techniques reach
    is asked as "Evaluate", with the hand computation's form in `accept`
    where the CAS form differs; a numeric CAS key is ruling 70.
90. **An exact number.** A single multiple of $\pi$ takes `evaluated-trig
    radians single-term` (it answers `form` to `\sin^{-1}(1)` and
    `\arctan(\infty)`, which `exact` takes); a multiple of $\pi$ beside a
    number takes `evaluated-trig radians no-like-terms` (`no-like-terms`
    alone takes the half-worked `2\tan(\frac{\pi}{4})-\frac{\pi}{2}`); a
    sum with a logarithm or a radical takes `exact`. A decimal the source
    prints for an exact number ("6.0", "1.5") is keyed the number, no
    rounding pin.
91. **Numerical integration** (3.6). An estimate is a `fillin` under
    `decimal` at the source's places, reproduced by the author's script
    and recomputed by the checker's own; a key printed with fewer places
    than the set asks ("1.0" under "three decimal places") is keyed at the
    set's places when the script reproduces it. Absolute and relative
    error are two `fillin`s, the second under `percent`. A checkpoint stem
    never prints an earlier checkpoint's key: it names the estimate and
    the learner recomputes it. **An error bound** has every larger number
    as a right answer, so it is pinned in one sentence: "Use the error
    bound, with $M$ the maximum value of $|f''(x)|$ over the interval, to
    find an upper bound for the error in … Enter the bound." ($f^{(4)}$
    for Simpson's rule). **"Find $n$ so that the error is less than …"**
    is ruling 57 under `whole-number`, pinned exactly "Enter the smallest
    whole number $n$ the error bound guarantees." ("smallest even whole
    number" for Simpson's rule), the script showing the bound fails at the
    admissible $n$ below the key. A one-word key naming a curve
    ("parabola") is ONE `multiplechoice` over what the section names.
92. **Improper integrals** (3.7). Where the instruction offers divergence
    ("if the integral is not convergent, answer 'divergent'"; "determine
    whether … converge or diverge. If possible, determine the value";
    "state whether the improper integral converges or diverges"), the
    item is ONE `multiplechoice` with exactly `converges` and `diverges`,
    the stem ending "Does the integral converge or diverge?", and — where
    the key is a value — a `followup` directly after it holding ONE
    `fillin` with the whole integral again, "… converges. Enter its
    value." ("exact value" where the key holds $\pi$, $e$, a logarithm or
    a radical). A divergent key, and a key that is only "converges", is
    the choice alone. Never a legend, never `\infty` as an integral's key.
    This is not ruling 3: a `followup` is hidden until the first answer is
    right, so the value item gives nothing away. A set whose instruction
    does not offer divergence is plain `fillin`s unless a keyed member
    diverges. A hint shared by a set's choices is one wording on every
    item of the set, so none is marked. "Use a comparison to show…" is
    ONE `multiplechoice` among complete statements (an inequality and the
    known integral's outcome), exactly one both true and sufficient, each
    distractor's failure computed in the ledger. A Laplace transform is a
    `fillin` in $s$ (`single-fraction`), its condition on $s$ given in the
    stem. Ruling 83 keeps an integral over a worked integrand when its
    interval differs.
93. **A source hint that names no method or prints the answer's
    coefficients** ("Answers may vary."; a finished division) is replaced
    by one that names the route (ruling 46); the footer says so.
106. **A particular solution** (Volume 2, chapter 4: the answer to an
    initial-value problem) is a `fillin` on ruling 32's terms: keyed the
    source's right-hand side, no `answerForm`, the stem ending "Enter the
    solution as an expression in $x.$" (or the equation's own variable). A
    typed `y=` is taken. "Verify the general solution and find the
    particular solution" (4.1's 19 to 27) asks the particular solution
    alone, the general one given in the stem.
107. **A general solution.** Where the constant is an added term (4.1's 29
    to 35, 4.2's 75 and 77) it is ruling 56: `plus-constant`, pinned "Enter
    the general solution, ending in $+C.$" Anywhere else ($Cx,$
    $2+Ce^{x^2+3x},$ $\tfrac{1}{C-x^2}$; 21 items of 4.1, 4.3, and 4.5) it
    is `general-solution`, declared alone (`math.md`, the `answerForm`
    table), pinned "Enter the general solution as an expression in $x$ with
    the arbitrary constant $C.$" A letter the equation holds (257 and 259's
    $a$) is named in the pin beside $x.$
    - **Two numbered constants** (Volume 3, chapter 7; ruling 307). The same
      token reads a key with two numbered constants of one letter
      (`c_{1}e^{5x}+c_{2}e^{-2x}`), affine in them, as the general solution
      of a second-order equation, pinned "… with the arbitrary constants
      $c_1$ and $c_2.$" in the key's own names. The grader's `form`
      sentences are worded from the key: "write its arbitrary constants as
      $c_1$ and $c_2$" for other names, "holds two arbitrary constants,
      $c_1$ and $c_2$ — this answer has none" (or one, or more), "this gives
      only some of the solutions" for a proper part, and, for a writing it
      can neither match nor refute, "Write it as a sum in which $c_1$ and
      $c_2$ each multiply one solution" (`math.md`, the `general-solution`
      row). ONE constant is still `C`: a key with a single numbered
      constant is refused by the lint (ruling 312).
    - **The lint holds the stem to the key** (`solutionPin`, an error;
      December 23, 2026). It reads two clauses and no more: "as an
      expression in $x$" in the key's variable, and "with the arbitrary
      constant $C.$" or "with the arbitrary constants $c_1$ and $c_2.$" in
      the key's names. The opening words are free ("Enter the solutions",
      "Enter the general solution in closed form,", "Enter every power
      series solution $\sum a_nx^n$"; rulings 312, 324, 325), and a
      parameter may be named beside the variable.
    - Key the widest family that is right. A response with bars passes
      against a barless key where the bars add no function (127, 131). A
      second right writing that is not the same family over the reals goes
      in `accept`: `C|x|e^{-\frac{1}{x}}` beside 123's
      `Cxe^{-\frac{1}{x}}`, and the same for 129, since the learner who
      separates the variables arrives at the bars.
    - A family that misses one isolated solution ($\tfrac{x}{C}$ for $Cx,$
      without $y=0$) grades `correct`: sampling cannot see one missing
      member, and that is left.
    - A general solution the source prints where its instruction gave an
      initial condition (4.3's 121) is a source inconsistency: key the
      particular solution (ruling 106), a corrected key with its Source
      note, footer clause, decision, and errata line.
108. **Order, and "verify that the function is a solution"** (4.1). The
    order of an equation is an integer `fillin`. A "verify" checkpoint (4.1
    and 4.4) asks the derivative the verification rests on: "Enter the
    derivative $y'$ that you substitute into the left-hand side." The
    unkeyed verify exercises (8 to 17) are not asked; the objective takes
    ruling 10's TWO author items, each a `multiplechoice` whose wrong
    options are checked by substitution in the ledger.
109. **Two initial conditions, and "at what time does $y$ increase to 100 or
    drop to 1"** (4.1). One equation with two conditions (39, 41) is two
    `fillin`s, each with the whole stem and its own condition; the graph is
    not asked. The time set (43, 45, 47) is ruling 52, because 47 is keyed
    "never": on EVERY exercise of the set the solution (ruling 106), then
    the same `multiplechoice` — `reaches 100`, `drops to 1`, `reaches
    neither`, one hint for all — and, where there is a time, a `followup`
    holding its `fillin`, exact. The run first gave the choice to 47 alone,
    which marked the empty case by its component.
110. **Direction fields** (4.2, 4.4). Drawing a field or sketching a
    solution on it is ruling 25, and is not asked. What is asked is what the
    printed answer states beside its picture: the equilibrium solutions and
    their stability (ruling 111), or the general solution (75, 77). An
    exercise keyed the picture alone is dropped (Checkpoints 4.7 and
    4.14(b)). Where an objective is the solution curve itself, ONE
    `multiplechoice mode="graph"` asks which curve passes through the stated
    point (71). "Match the field with the equation" (84 to 88, 89 to 93) is
    ruling 26: the five fields once above the group, the choice over their
    letters, the explanation not asked. The figure is `slopeField`
    ("Figures", below), with arrows where the art has them. The `ariaLabel`
    of a field a stem asks about describes its flat rows, signs, and
    steepness as rendered, and never names the equation.
111. **Equilibrium solutions and stability** (4.2's Checkpoint 4.8, 69, 73;
    4.4's 169, 181 to 185). The equilibria are a `fillin`, "Enter every
    equilibrium solution in the form $y=c,$ separated by commas", under
    `solved:y decimal` (`solved:P decimal` in 4.4), unordered where there
    are several. Then ONE
    `multiplechoice` per equilibrium over `stable`, `unstable`,
    `semi-stable`, in that order throughout (a scale, ruling 18).
    - The stability stem says "the lowest" or "the highest of the
      equilibria", or $P_1$ and $P_2,$ and never prints the value the
      `fillin` asks. That it gives away how many there are is accepted.
    - Where the classification depends on the side or the region, the stem
      states it. Checkpoint 4.8's factor $x+5$ changes sign, so its stems
      say "judging it where $x>-5$"; 185's equilibrium at $0$ is
      semi-stable only if negative $P$ counts, so its stem says "from the
      sign of $P'$ on both sides of it" (the blind solver's flag).
    - `semi-stable` is defined in the section, or restated above the group
      with a link (4.4), before an item offers it.
112. **Euler's method** (4.2). A table in the body is recomputed by script
    from unrounded values; a checkpoint's table is printed with its blanks
    and asks three entries. "Estimate with $n=5$ steps, compare with the
    exact solution" (95 to 103) is two `fillin`s: the estimate at the
    source's places (ruling 48) and the exact value at the right end of the
    interval (ruling 35), the exact solution given in the stem where the
    source gives it; "how accurate is the method" is not asked. A printed
    value that belongs to another step size leaves its exercise unasked
    (111, and 113's table of errors; 113 keeps the exact value). A power of
    $e$ printed from a calculator's E-notation (117, `4.0741e^{-10}`) is
    keyed in scientific notation (ruling 48's token), a corrected key. An
    estimate that equals the initial value because the first slope is zero
    (109) is a `SOUND_COINCIDENCES` entry.
113. **Standard form and integrating factors** (4.5). "Write in standard
    form" (Checkpoint 4.15, 213, 215) is two `fillin`s, "… in the standard
    form $y'+p(x)y=q(x).$ Enter $p(x).$" and "Enter $q(x).$": a whole
    equation typed would let the stem's own pass (ruling 33). A $q(x)$ that
    stands in the stem as printed (213's $\sin x$) is kept. An integrating
    factor (219, 221) is a `fillin` pinned "Enter the integrating factor
    $\mu(x)$ with constant of integration $0.$"; a printed key that is only
    the exponent (221) is a corrected key. "Is the equation linear?" (209,
    211) is ONE `multiplechoice` over `linear` and `not linear`; both keyed
    ones are linear, so ruling 8's author item supplies the other verdict
    with an equation written for the page, never the set's unkeyed 212.
114. **The logistic equation** (4.4). A model to write (Checkpoint 4.14(a))
    is ruling 54, the stem printing "$\tfrac{dP}{dt}=\ldots$"; a population
    formula is ruling 106 in the letter the source's key uses (171 in $x$).
    A calendar date computed from a model (199, "September 2008") asks the
    time in years after the stem's own starting year. A comparison question
    whose data would print the key (199: "world population reached 7 billion
    on October 31, 2011") is left out of the stem and named in the footer.
    The whooping-crane set (203 to 207) is ruling 44; the Student Project is
    transcribed and not graded.
115. **A time printed in two units** ("69 hours 5 minutes", "8 years 11
    months"; 4.4's 175 and 177) is ruling 79's one `fillin` in the larger
    unit. `verify:source-keys` reads such a print as a span, half a smaller
    unit either way (`unitSpans`), and a key inside it agrees with the
    source: 8.94 years needs no `DISCLOSED_DEVIATIONS` line and is no
    erratum. A key outside the span is a corrected key: 4.3's 157, 24.91
    hours from the exact constant against "24 hours 57 minutes" from a
    rounded one, and 4.1's 59, 2 hours against "2 hours 1 minute".
116. **A given the source omits, and a key that answers another question.**
    A value or condition the key needs and the source never states is
    supplied in the stem, with a visible Source note that prints no key and
    a footer clause: $g$ and the radius's unit (4.3's 155), the room's
    temperature (161), bare ground at time 0 (167), $y>0$ where the key
    holds only those solutions (145). An assumption that only keeps a
    formula defined ($k\ne1$ in 4.5's 261) takes the footer clause alone. A
    printed answer that gives the amount where the question asks the
    concentration (Checkpoint 4.12, 151) is two `fillin`s: the amount, the
    source's key, then the concentration, a corrected key. One letter used
    for two things in a stem (149's $d$) is reworded, with its footer
    clause and erratum.
117. **A thin section is not filled from unkeyed exercises.** Ruling 7 holds
    when a page falls short of ruling 31's range and when it lacks a
    verdict: an exercise the source leaves without an answer is never keyed
    from a derivation, whoever derives it. A missing verdict or an unserved
    objective is an author item (rulings 8 and 10); a short total stands
    where the section's remaining keyed exercises are answered by a picture
    alone, need software, or are defective. 4.4 has 22 graded items for that
    reason; three unkeyed exercises (168, 172, 176) added to reach 25 were
    taken out again.

118. **A formula for the general term** (Volume 2, chapter 5: "find an
    explicit formula for $a_n$", "find a function $f(n)$", the general term
    from a partial sum) is a `fillin` keyed the source's right-hand side
    with NO `answerForm`, the stem ending "Enter the formula as an
    expression in $n.$" A typed `a_n=` is taken, and `(-1)^{n-1}` for
    `(-1)^{n+1}`, `30\cdot10^{-n}` for `3\cdot10^{1-n}`. A partial sum $S_k$
    in closed form is the same item in $k;$ a finite `\sum` left standing is
    `form`. A key written in $f(1),$ $f(2)$ (5.2's 109) is ONE
    `multiplechoice` (ruling 33): the grader reads `f(1)` as a product. A
    key holding `N` is `invalid` (ruling 68): the letter is renamed in the
    stem, with a footer clause (5.2's 127 and 137).
119. **The first terms of a sequence, and the first partial sums** are ONE
    ordered `fillin` list (no `answerMode`), `decimal` for whole numbers,
    `decimal-or-fraction` for fractions, the stem ending "Enter the six
    terms in order, separated by commas." The key is the terms the stem's
    formula gives, by the author's script.
120. **"Determine whether the sequence (or series) converges or diverges; if
    it converges, find its limit (its sum)"** is ruling 92 exactly: ONE
    `multiplechoice` over `converges` and `diverges`, and — where the key is
    a value — a `followup` holding ONE `fillin` with the whole sequence or
    series again, "… converges. Enter its limit." ("its sum"; "exact" where
    the key holds $e,$ $\pi,$ a logarithm, or a radical). The stem ends
    "Does the sequence converge or diverge?" only where the source's own
    sentence does not already ask it: the question is asked once. Never a
    legend, never `\infty` as a key. A set whose instruction does not offer
    divergence is plain fill-ins under ruling 1 or 57. A page's verdicts
    are not one option nearly every time (ruling 23): exercises are chosen
    across sets so both appear, and where the keyed ones still run six to
    one, items written for the page supply the other (ruling 10; 5.1 has
    two, one that oscillates and one unbounded).
121. **"Evaluate the limit, or state that the limit does not exist"** (5.1's
    23 to 26) is ruling 3. **"Bounded? Eventually monotone, increasing, or
    decreasing?"** (5.1's 31 to 37) is two `multiplechoice`s per exercise,
    each a closed class in one order on the page: `bounded`, `not bounded`;
    then `eventually increasing`, `eventually decreasing`, `not eventually
    monotone`.
122. **A plot of terms, and Newton's method as a sequence** (5.1). "Plot the
    first $N$ terms … does the graphical evidence suggest the sequence
    converges or diverges": the plot is not asked and the verdict is ruling
    120's choice; a limit the printed answer names exactly is the
    `followup`. Newton's method (54 to 58): asked are the exact solution
    the sequence approaches and "the limit accurate to four decimal places"
    (`decimal`); the formula for $x_{n+1}$ is not a fill-in. The smallest
    $n$ is asked only where the author's script reproduces the source's
    $n$ both by rounding and by truncating; 55 and 57 print 5 where the
    script gives 3 both ways, so it is unasked there and an erratum.
123. **A series in sigma notation** ("write as an infinite series", "as a
    geometric series of the form $\sum_{n=1}^{\infty}ar^n$", "express the
    function as a geometric series") is a `fillin` under `summation`, keyed
    as the source prints it, the stem ending "Enter the series in sigma
    notation." Two series are equal when their first twelve terms agree
    (`math.md`, the `summation` row); probe the key, another index letter, a
    shifted index, the finite sum of the first twelve terms (`incorrect`),
    and one wrong series.
124. **The sum of a series that is a number** is ruling 57 by its key; the
    retyped series is `form` by the grader itself. "Evaluate the telescoping
    series or state whether the series diverges" is ruling 120. "State
    whether the series converges and explain why" is the choice alone.
    "Use the sequence of partial sums to determine whether the series
    converges or diverges": where the printed answer gives $S_k$ in closed
    form, $S_k$ is its own `fillin` BEFORE the choice, never after it.
125. **"Find the minimum $N$ …" and remainder estimates** (5.2, 5.3, 5.5)
    follow rulings 14 and 91. The $N$ a remainder estimate guarantees is a
    `fillin` under `whole-number` whose stem states the inequality that
    defines it — "the smallest whole number $N$ with
    $\int_N^{\infty}f<10^{-4}$" (5.3's 173 to 181), "$b_{N+1}<\ldots$" with
    the strict sign where the source writes it (5.5's 315) — because "the
    $N$ the estimate guarantees" left $N$ and $N-1$ both right where the
    estimate itself is strict. A key too large to type ($10^{600}$) is not
    asked. "The first $N$ whose partial sum agrees to the stated places"
    (5.2's 117, 119) is asked only where the script reproduces the source's
    $N$ under one stated reading; neither did, and both are errata. The
    partial sum $S_N$ is a second `fillin` under `decimal`, at ENOUGH
    places that neither a neighbouring partial sum nor the series' own
    value rounds to the key (5.3's 179 at six places, 181 at five, 5.5's
    285 at seven), once the script reproduces it; where an index could
    count terms or name the last term, the stem writes the sum out (5.5's
    307). An error bound is ruling 91's one sentence, exact where the
    integral or the term gives an exact value (5.5's 301: $\tfrac{1}{10!}$).
    A stem that prints a four-digit number the learner types inside a
    function says to type it without a comma (5.3's 171).
126. **The divergence test** (5.3's 138 to 151). Each exercise is two
    items: ONE `multiplechoice` for $\lim_{n\to\infty}a_n$ under ruling 3
    on EVERY exercise of the set — the values a real mistake reaches,
    ascending, then `$\infty$`, `does not exist`, with one line above the
    group saying which is chosen for an infinite limit — then ONE
    `multiplechoice` over `the series diverges` and `the divergence test
    does not apply`, whose stem does not print the limit.
127. **A convergence verdict by a named test** (5.3, 5.4, 5.6's "use an
    appropriate test") is ONE `multiplechoice` over `converges`, `diverges`,
    the reason not asked; every exercise of one set has the same options
    (5.6's 349, keyed "converges absolutely", is asked over the two). In
    5.4, three exercises ask instead "which series does the comparison
    test compare it with" as ONE `multiplechoice` among four named series
    with their outcome, exactly one both valid and sufficient, each
    distractor's failure computed in the ledger, the key never the only
    option of its shape (205 and 207 each have two fractional exponents);
    and where the printed answer names a $p$-series, the exercise is a
    `fillin` first — "The series is compared with $\sum\frac{1}{n^p},$ with
    $p$ chosen so that the limit of the ratio of the terms is finite and
    not zero. Enter $p.$" (`decimal-or-fraction`) — then the verdict. A key
    that is a range of a parameter ("converges for $p>1$") is ONE
    `multiplechoice` among complete descriptions (ruling 27).
128. **Absolute and conditional convergence** (5.5) is ONE `multiplechoice`
    over `converges absolutely`, `converges conditionally`, `diverges`, in
    that order every time. Where the printed answer says only "converges by
    alternating series test" (263), the author settles absolute convergence
    by calculation and the checker repeats it. "State which hypothesis is
    not satisfied. State whether the series converges absolutely." is two
    `multiplechoice`s: the hypothesis over the theorem's own list, then
    `converges absolutely`, `does not converge absolutely`. Every keyed
    true/false of 5.5 is `true`, so one item written for the page supplies
    `false` (ruling 8), its hint naming no counterexample or its family.
129. **The ratio and root tests** (5.6). Each exercise is two items: the
    limit the test computes — a `fillin`, "Enter
    $\rho=\lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}\right|.$" (or the
    root's limit), its value form by ruling 57 — then ONE `multiplechoice`
    over `converges`, `diverges`, `the test is inconclusive`, in that order
    on every exercise that uses either test; the choice is not a
    `followup`. No keyed ratio-test exercise diverges, so one written for
    the page does. "Which test … explain" (Checkpoint 5.23) is ONE
    `multiplechoice` among four test-and-reason pairs, exactly one valid
    and sufficient.
130. **"Find the range of $x$ for which the ratio test implies that the
    series converges"** (5.6's 364 to 367) is a `fillin` in interval
    notation keyed what the RATIO TEST gives, the open interval where
    $\rho<1,$ pinned "Enter the set of $x$ where the ratio test gives
    $\rho<1,$ in interval notation." The source's $|x|\le1$ for 365
    includes endpoints where the test is inconclusive: a corrected key. A
    typed `|x|<1` or `-1<x<1` is `form`.
131. **Word problems and the "advanced" sets of chapter 5**: a number or
    closed form the printed answer ends in is asked by its ruling, with the
    unit in the pin; an explanation or a proof is ruling 13 — a `selfcheck`,
    at most two on a page, or the one choice it turns on (5.4's 239), or
    not asked. An exercise that needs a random-number source or is a plot
    alone is not asked. A loan or population recurrence whose order of
    steps the source leaves out (5.1's 61: interest, then payment) states
    it in the stem, with a Source note (ruling 116; the blind solver's
    flag).
132. **A chapter of verdicts keeps typed answers.** Every keyed exercise
    that ends in a number, a formula, a list, or a series is taken before
    verdict-only items fill the page; 5.4, whose keys are nearly all
    verdicts, gained four `fillin`s for $p$ (ruling 127) and stands at 8
    typed answers of 32.
133. **Figures of chapter 5.** A plot of a sequence's terms is `points` at
    the integer points, never a curve through them unless the art draws
    one. Rectangles for the integral test are `areas` at the art's count,
    their outlines `polylines`. A point the art misplots against its own
    label (5.1's graph (d); 5.2's partial sums drawn one step late; 5.4's
    harmonic sum at $k=4$) is drawn at the value the text gives, with a
    footer clause and an erratum. The Sierpinski carpet of 5.2's exercise
    137 is omitted (585 holes, no solid fill) and the footer says so.
134. **A power series as an answer** ("find the power series", "find the
    Taylor/Maclaurin series", term-by-term derivative or integral) is
    ruling 123: a `fillin` under `summation`, keyed as the source prints
    it, the stem ending "Enter the series in sigma notation." The grader
    takes another index letter, a shifted index, a factor in $x$ or a
    constant ($e,$ $e^2$) outside the sigma, a leading minus, `(1-x)^n`
    for `(-1)^n(x-1)^n`; a written label (`f(x)=`, `\cos x=`), and a zero term (the same series
    from $n=0$ or $n=1$); a closed form or two sigmas added is `form` at
    once; the finite sum and `2n!` for `(2n)!` are `incorrect`. Probe each
    key as ruling 123 says. A key that is a SUM OF TWO sigmas is `form`
    against itself: combine it into one sigma where the two have the same
    powers (6.2's Checkpoint 6.5), ask two fill-ins where the source
    gives two series (63), otherwise ONE `multiplechoice` (ruling 33).
135. **A series with a binomial coefficient or an open product**
    ($\binom{1/2}{n},$ $1\cdot3\cdot5\cdots(2n-1)$: 6.4's 175 to 185, 213,
    Checkpoint 6.18) is ONE `multiplechoice` among four series in the same
    notation, the distractors differing where a real mistake does (the
    sign, the power of the constant, the exponent of $x,$ the upper entry):
    `\binom` is `invalid` on the grader and cannot be typed in the field.
    An exercise that prints `(\frac{1}{2}n)` for the coefficient (185) is
    read against the raw CNXML before it is called an erratum.
136. **Radius and interval of convergence.** "Find the radius of
    convergence $R$ and interval of convergence" is TWO fill-ins per
    exercise, the radius first: "Enter the radius of convergence $R.$ Enter
    a number or $\infty$." — that legend on EVERY radius item of the
    chapter, whatever its key — keyed by ruling 57's form for a number
    (`decimal-or-fraction`, `exact` for $e,$ $\tfrac{e}{\pi},$
    $\tfrac{1}{\pi}$) and `\infty` with NO `answerForm`; then "Enter the
    interval of convergence in interval notation." keyed in interval
    notation under the VALUE FORM of its endpoints (`math.md`, "Which form
    for which key": `decimal`, `decimal-or-fraction` for $\pm\tfrac12,$
    `exact` for $\pm\tfrac1\pi$), and `(-\infty,\infty)` with NO
    `answerForm` for all reals. There is no `interval` form: an unknown form is no form, and
    `(1-2,1)` was taken under it. Endpoints are the source's; the
    author's ledger shows each endpoint's test, and the checker repeats it.
    A typed `|x|<\frac12`, `|x-1|<1`, or `|1-x|<1` is `form`. Where the exercise asks only the
    radius, only the radius. "Find the power series … and its interval of
    convergence" is the series (ruling 134), then the interval. Never
    `\infty` as an interval's lone key, never a `multiplechoice` for a
    radius.
137. **A Taylor polynomial, or the Taylor series of a polynomial.** Where
    $f$ is not a polynomial, $p_n$ is a `fillin` with no `answerForm`,
    keyed as the source prints it, "Enter $p_2(x).$"; the expanded
    polynomial (`\pi-2x`) is taken and $f$ retyped is `incorrect`. Where
    $f$ IS a polynomial (117, 141, 151, 153, review-style), $f$ retyped
    equals the key, so the item is ONE ordered `fillin` list of the
    coefficients: "… $=c_0+c_1(x+1)+c_2(x+1)^2+c_3(x+1)^3.$ Enter
    $c_0,c_1,c_2,c_3$ in order, separated by commas." (`decimal`, or
    `decimal-or-fraction`). Several polynomials asked in one checkpoint
    ($p_0$ to $p_3$): the highest is the item, the others are in the
    Show Solution.
138. **"The first three nonzero terms"** (6.4's 194 to 201, 218 to 225) is a
    `fillin` with no `answerForm` keyed the terms WITHOUT the ellipsis
    (`+\cdots` is `invalid`), the stem ending "Enter the first three
    nonzero terms as a sum, without an ellipsis." — the count the source's
    key shows. A short or long sum is `incorrect`; say so in no hint.
139. **Sums, estimates, and remainders.** "Express the series as a rational
    function / in terms of elementary functions" is a `fillin` with no
    form (the series retyped is `form` by the grader); a radius asked
    beside it is ruling 136. A value of a series (91, 93), a limit (171,
    173), $f^{(99)}(0)$ (201), an estimate to stated places (6.13, 131,
    193, 247; binomial approximations 187 to 191), and a remainder bound
    (6.12, 6.21, 6.22) follow rulings 57, 91, and 125: every decimal is
    reproduced by the author's script before it is keyed, at places where
    no neighbouring partial sum rounds to the key, and "the smallest $n$"
    (133, 135) is a `whole-number` whose stem states the inequality that
    defines it, asked only where the script reproduces the source's $n.$ A
    value the script does not reproduce (check 161's $x$ and $S_{10},$
    163, 189, 191) is not asked and goes to the errata list.
140. **Verdict sets of 6.1.** 1 to 6 are the book's true/false ruling.
    5's lettered points ("must it converge at …") are ONE `multiplechoice`
    per point only if the source's instruction asks that; otherwise as the
    source asks. 52 to 62 ("converges on the full interval $(-1,1),$ or
    not enough information") is ONE `multiplechoice` over a closed class in
    one order on the page, both options keyed at least once (ruling 23; an
    author item supplies the missing one, ruling 10). A [T] plot of
    partial sums (57 to 62, 111, 137, 139, 165, 167, 233, 239, 245) is not
    asked; a number its printed answer ends in is asked by its ruling.
141. **Differential equations by series** (6.4's Checkpoints 6.19, 6.20,
    235 to 241). A closed-form solution ($y=5e^{2x}$) is a `fillin`,
    "Enter $y$ as a function of $x.$" A solution left as two series in
    arbitrary $a$ and $b$ with ellipses is ONE `multiplechoice` among four
    such solutions, or the recurrence's next coefficient as a `fillin`
    where the printed answer gives one. A proof is ruling 13.
142. **Annuities** (6.2's 73 to 78; the chapter opener's question). A
    dollar amount or a rate is ruling 131's: the unit in the pin (`\$` is
    not typed; "Enter the amount in dollars, to the nearest dollar"), the
    author's script reproducing the source's figure, and the timing of the
    first payment (end of year one) stated in the stem where the source's
    formula assumes it.
143. **Figures of chapter 6.** Partial sums or Taylor polynomials beside
    their function are `curves`, one per polynomial, at the art's window,
    each labelled as the art labels it; a curve the art clips at the
    window is clipped there. In m53769 the files `10_04_002` and
    `10_04_003` are attached to each other's figure ids: draw each figure
    from the file the CNXML names for it, check it against the caption,
    and report a mismatch as an erratum candidate.
144. **What chapter 6 taught the grader** (December 22, 2026; tests in
    `check-answer.test.mjs`). A series is compared by its first twelve
    nonzero terms. A factorial over a letter is compared at whole numbers,
    never by the engine, which called `\frac{n}{n!}` equal to `n`: a
    general term with a factorial is a safe `fillin`. A subscripted label
    with its argument (`p_3(x)=`, `p_4(\frac{\pi}{12})=`, `S_{10}(2\pi)=`)
    is read. A finite sigma whose upper bound is a letter (6.3's
    Checkpoint 6.11, $p_n$) is NOT compared by terms and is ONE
    `multiplechoice`. `C+\sum…` is refused under `plus-constant` and under
    no form: an indefinite integral as a series is asked with the constant
    taken as $0$ (6.2's Checkpoint 6.9) or without it (6.4's 6.21).
    `\ln^n(2)` is `invalid`; the key writes `(\ln 2)^n`. A series whose
    coefficients are the unknown $a_n$ of a differential equation, and a
    recurrence, are `multiplechoice` (ruling 141).
145. **Option sets for a series choice** (6.4's 177 to 183, 213). Four
    options that each change ONE feature of the key give the key away as
    the option of commonest features: the set is a 2 by 2 — two features,
    each at two values, the key one of the four — and each distractor's
    failure is computed in the ledger.

146. **A rectangular equation** (Volume 2, chapter 7) — a parameter eliminated (7.1's 5, 21–38,
     Checkpoint 7.2), a polar equation converted (7.3's 154–157, 163–166,
     Checkpoint 7.13) — is a `fillin` keyed the source's equation AS AN
     EQUATION with NO `answerForm`, the stem ending "Enter the rectangular
     equation." Any equivalent equation is right (`4y=x^2+4`,
     `9x^2+16y^2=144`, `x=1-2y^2`, `x^2+(y-2)^2=4`); the parametric or
     polar equation retyped is `incorrect`. A key the source prints as one
     branch with a radical (21's $y=\tfrac{\sqrt{x+1}}{2}$, 29's
     $y=\sqrt{x^2-1}$) is keyed as printed once you have confirmed the
     parameter's interval gives exactly that branch; the squared equation
     is a different set and is refused, which is accepted. Where the
     parameter's interval gives more or less than the printed equation,
     report it — do not key around it. "State the domain" is a second
     `fillin` under ruling 22, its key computed by you from the parameter's
     interval; where your domain differs from the print (look hard at 35)
     it is a corrected key under ruling 66, reported. "Describe the graph"
     beside a conversion (154–157) is not asked apart: the equation is the
     answer; the stem keeps the source's sentence.
147. **Sketches** (7.1's 1–20 and 51–61; 7.3's 125–131 and 158–187; 7.5's
     289–305). Ruling 25 governs: an exercise keyed only its graph is ONE
     `multiplechoice mode="graph"` among the answer graph and the graphs a
     real mistake reaches (an orientation reversed, a reflection, the wrong
     petal count, a cardioid turned, the conic on the other axis), at most
     two a Practice group and at most FOUR on the page; the rest of a
     graph-only set is not asked, and the footer says so. A keyed part
     beside the graph IS asked: the orientation (7.1's 1, 3) as ONE
     `multiplechoice` of exactly two options, the source's direction and
     its opposite (`left to right`, `right to left`, or `bottom to top`,
     `top to bottom`, in that order) — a line runs both left to right and
     bottom to top, so four options hold two right ones; the eliminated equation (5) under
     146; asymptotes (15) as an unordered `fillin` list under `solved:y`
     ("Enter the equations of the asymptotes."; `y=\pm x` is taken); a
     symmetry under 159; a curve's name (51) as ONE `multiplechoice` among
     names of curves the section itself names. An exercise's own answer
     graph is never drawn beside its item. "[T]" is dropped where the item
     asks nothing a calculator is needed for. 187 ("answers vary") is
     ruling 17.
148. **"Name the type of basic curve"** (7.1's 39–50) is ruling 23: ONE
     `multiplechoice` over `line`, `parabola`, `circle`, `ellipse`,
     `hyperbola`, in that order on every item. 7.5's "identify the conic"
     and "which of the conic sections is described" (279–284, 306–311,
     Checkpoints 7.22 and 7.23) are ONE `multiplechoice` over `parabola`,
     `ellipse`, `hyperbola`, in that order.
149. **A parameterization to find** (Checkpoint 7.3: "one possibility is…")
     has many right answers and is pinned to one: the source's ask, then
     "With $x(t)=t,$ enter $y(t).$" — a `fillin` keyed the expression, no
     form — and a second `fillin` "With $x(t)=2t-3,$ enter $y(t)$ in
     expanded form." under `expanded no-like-terms`, the source's two
     possibilities. No exercise is keyed "a set of parametric equations"
     otherwise (50 is unkeyed: not asked).
150. **7.1's 55** (the bullet) is two `fillin`s, the time first: "Round to
     the nearest second." and "Round to the nearest meter.", each `decimal`
     once your script reproduces the print from unrounded values (ruling
     48). 52's unkeyed neighbours are not asked.
151. **Derivatives of a parametric curve** (7.2). $\tfrac{dy}{dx}$ and
     $\tfrac{d^2y}{dx^2}$ as expressions are ruling 32 in the parameter (no
     form; the stem prints $x=…,$ $y=…$). A value at a parameter is ruling
     35, 57, or 90 by its key. "Slope and concavity" (83, 85): the slope, the
     second derivative's value, then ONE `multiplechoice` over `concave up`,
     `concave down`, `neither`.
152. **Slope, then tangent line** (7.2's 66–70). One exercise of the set
     keys an undefined slope and a vertical tangent, so on EVERY exercise
     taken from the set the slope is ONE `multiplechoice` (ruling 24: the
     values a real mistake reaches, ascending, then `undefined`) and the
     line is a `fillin` keyed the equation under `solved:y decimal`
     (`y=8`) or `solved:x decimal` (`x=2`) — with no form `y=8+1-1`
     passes — the stem ending "Enter an equation of the tangent line." — ruling 36's
     "$y=mx+b$" pin would mark the vertical one. Take 69 and at least one
     other. Elsewhere (75–83, Checkpoint 7.5) a tangent line is ruling 36
     as written (`solved:y` "with exact coefficients" for 75).
153. **"Find all points on the curve that have the given slope"** (71–74):
     73 keys "no points", so every exercise taken from the set is ONE
     `multiplechoice` under ruling 52 among complete lists of points a
     real mistake reaches, `none` last. 71's printed key repeats one point
     and prints "tant=−2": key what your own solution gives and report the
     print.
154. **Horizontal and vertical tangents** (7.2's 79, 87, 91; Checkpoint
     7.6). Values of $t$ are an unordered `fillin` list under ruling 51;
     points are an unordered list of ordered pairs (`(\pm2,-6)` is taken
     for its two points), one `fillin` for the horizontal and one for the
     vertical. 87 keys "no horizontal tangents": its horizontal part is ONE
     `multiplechoice` under ruling 52 (`none` last), its vertical part the
     list.
155. **Area, arc length, surface area of a parametric curve** (7.2) are
     rulings 57, 75, and 90 by the key. A key in letters (105's $6\pi a^2,$
     107's $2\pi ab,$ 113's $6a$) is ruling 72 under `single-term`, the stem
     naming the letters as positive constants. Calculator keys (111, 121)
     are ruling 70. Checkpoint 7.8 is keyed `2(10^{3/2}-2^{3/2})` under
     `exact` ("Enter the exact value."; `20\sqrt{10}-4\sqrt2` is taken),
     the source's decimal unasked.
156. **Polar coordinates of a point** have many right pairs, and a pin
     gives one. Rectangular to polar (Checkpoint 7.10(a), examples'
     kin): the stem ends "Enter polar coordinates $(r,\theta)$ with $r>0$
     and $0\le\theta<2\pi.$", an ordered-pair `fillin` under `evaluated-trig
     radians simplified-radical no-like-terms`. "Find two sets of polar
     coordinates for the point in $(0,2\pi]$" (136–141) is two `fillin`s,
     "Enter the pair with $r>0.$" then "Enter the pair with $r<0.$" — under
     `decimal` for a key rounded to three places (script-reproduced), and
     for 141, which the source prints exactly, exact under the form above
     with "Enter exact values." in place of the rounding. Points read off
     the polar graph (132–135, the source's figure as an `apfigure` above
     the group) are the same two `fillin`s pinned "with $r>0$ and
     $0\le\theta<2\pi$" and "with $r<0$ and $0\le\theta<2\pi$": where the
     print's pair lies outside the pin (133's $(3,-\tfrac{\pi}{3})$) the key
     is the pinned pair $(3,\tfrac{5\pi}{3})$ and the footer says the pin
     was added. A response with the other sign of $r$ or a coterminal angle
     is `incorrect`: the pin is why.
157. **Rectangular coordinates of a polar point** (142–148, Checkpoint
     7.10(b)) are an ordered-pair `fillin` under `evaluated-trig
     simplified-radical` (`(0,0)` for 147).
158. **"Plot the point"** (125–131), keyed only the plot: ruling 147's
     graph choice, each option one polar grid with one point (the angle's
     sign missed, a negative $r$ read as positive), at most two.
159. **Symmetry of a polar graph** (149–153, the symmetry part of
     167–187, Checkpoint 7.14) is ONE `multiplechoice` over, in this order:
     `the polar axis only`, `the line $\theta=\frac{\pi}{2}$ only`, `the
     pole only`, `all three`, `none of the three` — two of the three
     symmetries give the third, so the list is complete. The stem keeps the
     source's sentence; where it says "$x$-axis, $y$-axis, or origin"
     (149–153) the options are `the $x$-axis only`, `the $y$-axis only`,
     `the origin only`, `all three`, `none of the three`. Take exercises so
     that no option is the key nearly every time (ruling 23), and verify
     each key from the curve itself, not from the tests alone (a test can
     fail on a symmetric graph).
160. **A polar equation as an answer** (158–162; 7.5's 285–288, 319, 321).
     Rectangular to polar: a `fillin` keyed the source's equation with NO
     form, "Enter the polar equation."; `accept` holds another writing of
     the same curve that is not the key cleared of fractions (`r^2=16` for
     `r=4`); the rectangular equation retyped is `incorrect`. A polar
     conic from its eccentricity and directrix (285–288) is `solved:r
     no-like-terms`, the stem ending "Enter the equation in the form
     $r=…$ with whole-number coefficients." (the uncleared
     $\frac{4/5}{1+\frac15\cos\theta}$ is answered `form`). An orbit (319,
     321) is `solved:r` alone, pinned "Enter the equation in the form
     $r=\frac{p}{1+e\cos\theta},$ with $p$ rounded to three decimal
     places.", keyed once your script reproduces $p=a(1-e^2)$ (ruling 48):
     the parent's arithmetic gives 2.623 for 319 where the print has 2.616 —
     if yours agrees, 319 takes the corrected key with a `*Source note:*`
     (ruling 66) and is reported as an erratum; 321's 5.192 reproduces.
     165 ($r=\theta$) is not asked: its printed key
     $x\tan\sqrt{x^2+y^2}=y$ holds more than the spiral and the natural
     answer holds less; the footer says so.
161. **An integral that represents an area or an arc length** (7.4's
     188–200, 214–217) is ruling 59: ONE `multiplechoice` among complete
     integrals that differ in a limit, the integrand, or the factor
     $\tfrac12$. Before keying, integrate the printed key numerically and
     compare it with the region described; a key that is not the region's
     area is reported, not keyed.
162. **Areas and lengths in polar coordinates** (7.4) are rulings 57, 75,
     and 90: $\pi$ beside a radical (207, 209, 211, Checkpoint 7.16) under
     `exact`; a multiple of $\pi$ `evaluated-trig radians single-term`;
     $2\pi-4$ `evaluated-trig radians no-like-terms`; 219 `exact`; 221
     `decimal`. "Use the integration capabilities of a calculator" (223–227)
     is ruling 70, pinned to the key's own places once the script
     reproduces it. "Use the familiar formula from geometry … then confirm"
     (228–234) is ONE `fillin`, the number.
163. **The slope of a polar curve** (7.4's 235–249). 235 (derive the
     formula) is a `selfcheck`, the source solution its model answer. The
     set 236–245 keys an undefined slope (241), so the slope is ONE
     `multiplechoice` on every exercise taken from it (ruling 24: values
     ascending, then `undefined`); 241 is two such items, one a tip. 243's
     print, "the slope is undefined at $\frac{4+\pi}{4-\pi}$", reads as the
     slope's value: compute it; if the slope IS $\frac{4+\pi}{4-\pi}$ that
     is the key (an option, written so) with a `*Source note:*`, reported.
     246–249 are `fillin`s: an exact key under ruling 90 or `exact`
     ("Enter the exact value."), 249 `decimal` "Round to three decimal
     places."
164. **Horizontal and vertical tangents of a polar curve** (250–254). 253
     is two unordered `fillin` lists of angles, "Enter the value(s) of
     $\theta$ in $[0,2\pi)$ at which the tangent line is horizontal." and
     "…vertical.", `evaluated-trig radians single-term`; settle the pole
     ($\theta=\tfrac{3\pi}{2}$) by the limit of the slope and key what the
     mathematics gives, reporting any difference from the print. 251, keyed
     polar points with $\pm$, is ONE `multiplechoice` among complete lists
     for the horizontal tangents only (the print keys no vertical ones;
     report whether the curve has them). 254 is ruling 13.
165. **The equation of a conic** (7.5's 255–278, Checkpoints 7.18 to 7.20).
     A parabola: `parabola-standard-form no-like-terms`; an ellipse or a
     hyperbola: `conic-standard-form`; each stem ends "Enter the equation
     in standard form." Checkpoint 7.18, which the source keys
     $x=2(y+3)^2-2,$ takes `vertex-form` (the general form retyped is
     `form`). Asymptotes (Checkpoint 7.20) are ruling 147's list. An
     eccentricity is a `fillin`: `simplified-radical` for a radical,
     `decimal-or-fraction` otherwise, "Enter the exact value." where
     ruling 48 asks it.
166. **Eccentricity and conic from a polar equation** (279–284): the conic
     (ruling 148's choice) and then the eccentricity (a `fillin`), two
     items; the choice is not placed under the eccentricity that settles
     it. Checkpoint 7.23: the conic, then the angle as a `fillin` "in
     degrees" under `decimal-or-fraction`.
167. **7.5's word problems** (313–317) are ruling 35: the unit in the pin,
     a rounded key pinned to the print's places once reproduced (317's
     height), 317 two `fillin`s.
168. **Every parametric or polar curve is the engine's `parametric`
     primitive** (new for this chapter, December 22, 2026; `math.md`,
     "A parametric or polar curve is a `parametric` entry, never a sampled
     polyline" — read that paragraph): `{x,y,from,to}` in `t`, or
     `{r,from,to}` in `theta`, the formulas the text states, the range the
     art draws. No curve of this chapter is a hand-sampled `polylines`
     entry: a cycloid, a rose, a cardioid, a limaçon, a spiral, a
     lemniscate (two entries, $r=\pm\sqrt{\cdots}$ on the stretch where it
     is defined), a polar conic, a rotated conic (its rotated
     parameterization) all take it; a circle, an unrotated ellipse or
     hyperbola, a parabola, and a line keep their own families. The
     source's direction arrows are `orientation` values at the parameters
     where the art draws them; `arrows:'end'` only where the art ends in a
     head. A shaded polar region is `areas` with `{"parametric":…}`
     (`"toPole": true` for a sector, `"inner"` between two curves), shading
     exactly what the source shades. A polar grid is `faint` circles and
     lines (`math.md`, "A polar grid is `faint`"), its ring and spoke
     count the art's; angle labels are `texts`.
169. **A graph-choice option** (ruling 147) is an ordinary figure spec with
     the same window, grid, and tick style as its siblings, so the key does
     not look different; each wrong option is the curve a named mistake
     gives, drawn from that mistake's own formula.
170. Render every figure you write
     (`node tools/figures/render-page-figures.mjs`, as the brief says),
     open the render beside the art in `$SP/art/`, and compare: intercepts,
     cusps, petal count and direction, where the curve starts and ends,
     the arrow directions. If the primitive refuses a spec or draws
     something wrong, report it in one line under "Rule conflicts" and go
     on with the rest; do not fall back to a sampled polyline.
171. (7.4) $\pi$ beside a radical (207, 209, 211, Checkpoint 7.16) takes
     `evaluated-trig radians exact`: the key as the source writes it and
     the one-fraction writing are `correct`, an unevaluated sine is `form`.
     Exercises that match no objective (7.4's slopes and tangents, 235–253)
     stand in the last objective's group under their own instruction line,
     and the footer says so. An exercise with no `<solution>` is never a
     ruling-13 `selfcheck` (254).
172. (7.3) A horizontal or vertical line keyed `y=1` takes `solved:y
     decimal` (with no form `y=1+1-1` passes). A curve the source keys by a
     property true only of the part its art draws (177, $r=2\theta,$ "no
     symmetry") has the range added to the stem ("for $\theta\ge0$") with a
     `*Source note:*`. The plot exercises give way where the checkpoints'
     graph choices spend ruling 147's four.
173. (7.2) Ruling 152 amended: the tangent-line keys of 66–70 take
     `solved:y decimal` (`y=8`) and `solved:x decimal` (`x=2`), stems
     unchanged — with no form `y=8+1-1` passes. 103, whose curve alone
     encloses no region, is ruling 73: unasked, an erratum.
174. (7.1) Ruling 147 amended: an orientation item offers exactly two
     options, the source's direction and its opposite, in the order `left
     to right`, `right to left` or `bottom to top`, `top to bottom` — a
     line can run both left to right and bottom to top.
175. (7.5) Ruling 165 amended: the section calls $y=\frac{1}{4p}(x-h)^2+k$
     the standard form, so a parabola stem spells out the form the key
     takes, "Enter the equation in the form $(x-h)^2=4p(y-k)$" (or the
     $y$ form), and does not say "standard form". An orbit's numerator is
     written $k$ ($p$ is the focal parameter here), and the stem says the
     Sun is at the origin, with a footer clause. A parabola to sketch is a
     `graphplot` (ruling 25). `verify-section` does not count a `graphplot`.
176. **What chapter 7's checkers taught** (December 22, 2026). An equation
     key that holds both branches of a curve ($y^2=\tfrac{1-x}{2},$
     $x^2+y^2=4,$ $r^2\cos2\theta=16$) takes in `accept` the solved
     writings a learner types: the `\pm` form and the two roots as a pair
     in BOTH orders (`;;` between), and for a polar key
     `r=\pm\frac{4}{\sqrt{\cos(2\theta)}}` and its secant writings; one
     root alone stays `incorrect`. A key the source solves for $y$ takes
     the equation solved for $x$ where the parameter's interval makes it
     the same curve (`x=2\sqrt{y-1}`). Ruling 67 holds in a checkpoint's
     stem too: "and graph the resulting ellipse" stays before the pin. An
     option set for "an integral that represents the area" never holds
     two integrals equal to each other. A multiple choice among parametric
     equations is not settled by $t=0$ alone: every option passes through
     the starting point. A footer never says how many items of a set key
     `undefined`. The cone schematic's ellipse is checked in the render to
     lie inside the cone's outline (the tool's sign error, fixed this run,
     had put it outside on two finished Precalculus pages).
177. **What the check for chapters 5–7 taught** (December 22, 2026).
     Ruling 176's "one root alone stays `incorrect`" is a `y=` or `x=`
     root's rule: a POLAR root that traces the whole curve over a full
     turn ($r=\tfrac{2}{\sqrt{-\cos(2\theta)}}$ for
     $r^2=\tfrac{4}{\sin^2\theta-\cos^2\theta}$) is in `accept` with either
     sign. A polar key's `accept` also holds the minus written in front of
     the fraction and the double angle written out ($1-2\cos^2\theta,$
     $2\sin^2\theta-1$), under the root and around it; an ellipse or circle
     key holds the pair solved for $x$ as well as the pair solved for $y.$
     "The Taylor expansion of degree $n$" of a polynomial of lower degree
     (ruling 137) prints the form through $c_n$ and asks $c_0$ to $c_n$: a
     form that stops at the polynomial's own degree tells the learner the
     rest are zero. A parabola's pin offers both forms, as 7.5 does
     ("$(x-h)^2=4p(y-k)$ or $(y-k)^2=4p(x-h),$ where $p$ is negative if the
     parabola opens down or to the left"): one form alone says which way
     it opens. `conic-standard-form` answers `form` to a key whose
     denominators are squared decimals ($19.63^2$), even against itself:
     such an equation is ONE `multiplechoice`. "Is the sequence monotone"
     where the source keys two exercises in two senses of the word is not
     asked. The grader read two equations at positive points only, so an
     ellipse with `|y|` for `y` was `correct`; an equation with a bar on
     one side is now read below zero and at the shifts
     (`proportionalSides`, with its test).
178. **A vector as an answer** (Volume 3, chapter 2; December 22, 2026) is
     a `fillin` keyed ONE vector, ALWAYS written in angle brackets —
     `\langle a,b,c\rangle`, also where the source's answer uses
     $\mathbf{i},\mathbf{j},\mathbf{k}$ — and the grader takes either
     writing and a typed `<a,b,c>` for it. The one exception is an item
     graded `unit-vector-form` (ruling 179's second item), keyed in i, j,
     k; an i, j, k key with neither vector token is not read as a vector at
     all. A written label (`\mathbf{v}=`) is stripped; parentheses are a
     point and are answered `form`. No writing token stands on it except
     under ruling 179 (and `component-form` where the stem prints the key
     in the other writing, as 2.3 does for one
     $(\mathbf{a}\cdot\mathbf{b})\mathbf{c}$). The value form is the
     components' own, applied per component as on a tuple: whole numbers
     `decimal` (which refuses `\langle-1-5,-2+6,4-7\rangle`), fractions
     `decimal-or-fraction`, a component the stem asks rounded `decimal`
     with "Round each component to two decimal places." (ruling 48: the
     script reproduces it; an exact component such as `35` stays `35`),
     components in a letter ($t,$ $e^t,$ $\cos1,$ $w_3$) NO form. **A
     radical component takes `exact`** on every vector of the chapter, with
     "Enter exact components.": the book does not rationalize
     ($\tfrac{1}{\sqrt2},$ $\tfrac{70}{\sqrt{59}}$) except in one key
     (2.1's 27), so `simplified-radical` would answer `form` to the book's
     own writing; `exact` takes both. A vector from a magnitude and an
     angle (CP 2.7, 2.9, 29–33) takes `evaluated-trig exact`, which refuses
     the retyped $\langle2\cos30^\circ,2\sin30^\circ\rangle$. The grader
     reads no vector arithmetic, so a hint never suggests typing a sum of
     vectors or a scalar in front of a bracket, and a stem that gives
     vectors to combine is safe from its own retyping. How a vector is
     typed is said once on a page, directly above its first graded item
     with a vector key, and again as the first line under `## Practice` if
     that item was in the body:
     `*To enter a vector, type its components between < and >, as in <3,-4>, or use the standard unit vectors, as in 3i-4j.*`;
     a page that needs a Greek letter typed says so once, above the first
     item that needs one:
     `*To enter $\rho,$ $\theta,$ or $\varphi,$ type rho, theta, or phi.*`
     The footer says the line was added.
179. **"In component form and by using standard unit vectors"** (2.1's 1–9,
     15, CP 2.9; 2.2's 77, 79, CP 2.18) is TWO fill-ins on one stem, the
     first ending "Enter the vector in component form." under
     `component-form`, the second "Enter the vector using the standard unit
     vectors $\mathbf{i}$ and $\mathbf{j}$." (", $\mathbf{j},$ and
     $\mathbf{k}$" in space) under `unit-vector-form`, each beside its
     value form. Where the stem gives the vector in one writing (15, CP
     2.9), only the other writing is asked. A page takes at most three
     exercises of one set both ways (ruling 31); the others of the set ask
     one writing, alternating. A key with a zero component is written as
     the source does (`6j`); `0i+6j` is taken. An instruction that names a
     writing the printed answer does not use (2.2's 93, 95: "using standard
     unit vectors", answers in brackets) asks no writing: ruling 178, keyed
     in the instruction's writing.
180. **A vector with many right answers is pinned or both are taken.** A
     unit vector "in the direction of" and a vector of given magnitude and
     direction are unique and take no pin. Two right answers (CP 2.37, "a
     unit vector orthogonal to both"; 2.4's 229, magnitude 10 perpendicular
     to a plane): the source's vector is the key and its negative is in
     `accept` (ruling 77), the footer naming the exercises. A family is
     pinned to one: "a vector $\mathbf{w}$ orthogonal to $\mathbf{u}$ and
     $\mathbf{v}$" by determinant (199) ends "Enter
     $\mathbf{w}=\mathbf{u}\times\mathbf{v}.$"; a normal vector to a given
     plane (271, 273) "Enter the normal vector whose components are the
     coefficients of $x,$ $y,$ and $z.$"; a direction vector of a given
     line (251) "Enter the direction vector whose components are the
     coefficients of $t.$" A unit vector along a cross product (189, 191,
     241) is unique.
181. **A scalar of the chapter** — a magnitude, a distance, an area, a
     volume, a dot product, a triple scalar product, a determinant, a
     scalar the exercise solves for — is ruling 57's `fillin` by its key:
     `decimal` for a whole number (it answers `form` to the unworked
     `5\cdot(-1)+6\cdot4-2\cdot1`), `decimal-or-fraction` for a fraction,
     `simplified-radical` for a radical with none under a bar ($5\sqrt6,$
     $2\sqrt{29}$; `\sqrt{150}` is `form`), and `exact` with "Enter the
     exact value." for a key the source leaves unrationalized
     ($\tfrac{16}{\sqrt{14}},$ $\sqrt{\tfrac{10}{7}},$
     $\tfrac{5\sqrt6}{\sqrt{59}}$; the rationalized writing is taken, a
     decimal refused). "units²", "units³" are neither typed nor pinned
     (ruling 69). Two magnitudes in one exercise (87, 89) are two fill-ins;
     a triple scalar product and the parallelepiped's volume (213) are two.
182. **Angles.** The angle between two vectors or two planes is a `fillin`.
     Where the instruction says "in radians rounded to two decimal places,
     if it is not possible to express it exactly", each item carries its
     own pin (ruling 70): an exact key ($\tfrac{\pi}{2},$ $\tfrac{\pi}{3},$
     $\tfrac{\pi}{4}$) "Enter the exact value in radians." under
     `evaluated-trig radians single-term` (`\arccos\frac12` and `60^\circ`
     are `form`), a rounded key "Round to two decimal places." under
     `decimal`, keyed at the set's places (139's printed "2 rad" is `2.00`,
     151's "105.8°" is `105.80`; ruling 91). An angle in degrees is keyed
     the bare number under `decimal`, pinned "Enter the angle in degrees,
     rounded to the nearest integer." in the source's rounding; a typed
     `62^\circ` is answered `unit`. The angle a plane vector makes with the
     positive $x$-axis (2.1's 35) keeps the source's "$\theta\in[0,2\pi)$"
     and takes `evaluated-trig radians single-term`; a direction angle of a
     force (49, 51) is pinned "Enter the direction angle in degrees, from
     $0^\circ$ up to $360^\circ,$ rounded to two decimal places."
     **Direction cosines** are ONE ordered `fillin` list, "Enter
     $\cos\alpha,$ $\cos\beta,$ $\cos\gamma$ in order, separated by
     commas.", `decimal-or-fraction` or `exact`; **direction angles** a
     second ordered list under `decimal`, "in degrees, rounded to the
     nearest integer". "Is $\theta$ an acute angle?" (131, 133) is not
     asked: the item above it settles it (ruling 23).
183. **A point, and a list of points.** A point is ONE `fillin` keyed the
     triple (pair) in parentheses, its value form per coordinate (ruling
     77); a vector bracket typed for it is `form`. Several points (the
     box's vertices, 61; a plane's intercepts, 271; a line's meets with a
     cone, 347) are ONE `fillin` with `answerMode="unordered"`, pinned
     under ruling 51 so the count is not given away where an exercise of
     the set has one member (273: "Enter the point(s) where the plane meets
     the coordinate axes.").
184. **Verdicts about vectors** are ruling 23, one class in one order on
     the page: `orthogonal`, `not orthogonal` (141, 143); `equivalent`,
     `not equivalent` (2.2's 97, with ruling 8's author item for the other
     verdict); `yes`, `no` for "linearly dependent?" (225), with a
     `followup` holding "Enter $\alpha$ and $\beta$ in order" where the
     printed answer gives them. "Are the vectors coplanar?" (CP 2.41) is
     the triple scalar product as a `fillin` first, then `coplanar`,
     `not coplanar` (ruling 129's order, never a `followup`). "Which (if
     any) pairs are orthogonal" (155) is ONE `multiplechoice` among
     complete lists of pairs, `none` last (ruling 52). "Find ALL vectors
     orthogonal to" (145, 147) is ONE `multiplechoice` among four complete
     families (ruling 27, a 2×2). "Find all $\mathbf{w}$ with
     $\langle1,1,1\rangle\times\mathbf{w}=\ldots$" (233) is a `fillin`
     pinned "Enter $\mathbf{w}$ in terms of its third component $w_3.$"
185. **Projections, work, and the chapter's applied numbers.** A vector
     projection is ruling 178; a scalar projection ruling 181 (`exact` for
     $\tfrac{16}{\sqrt{29}}$). A decomposition
     $\mathbf{v}=\mathbf{w}+\mathbf{q}$ (171, CP 2.27) is TWO fill-ins, the
     projection and then "Enter $\mathbf{q},$ the component orthogonal to
     $\mathbf{u}.$" — never the sum typed. Work, torque, force, speed are
     rulings 35, 48, and 76: the unit in the pin in words ("Enter the work
     in joules.", "in foot-pounds", "in newtons"), the number reproduced by
     script before it is keyed. CP 2.26 is two fill-ins in dollars (ruling
     142); CP 2.28 and CP 2.20 carry the example's data in their own stem
     (ruling 7). Two components or two tensions in one exercise (47, 55–59)
     are two fill-ins that name which is which.
186. **The cross product** (2.4). $\mathbf{u}\times\mathbf{v}$ and a
     determinant with $\mathbf{i},\mathbf{j},\mathbf{k}$ are ruling 178,
     keyed as the source writes each. The sketch (183, 185) is ruling 17.
     "In which direction does $\mathbf{u}\times\mathbf{v}$ point" (CP 2.31)
     is ONE `multiplechoice` of exactly two options,
     `the positive $z$-direction` and `the negative $z$-direction` (ruling
     174's reasoning: any other direction contradicts the stem). "Find
     vectors $\mathbf{a},\mathbf{b},\mathbf{c}$ whose triple scalar product
     is the determinant" (217) asks the product alone (rows or columns both
     serve). 219 is two fill-ins ($\alpha,$ then $h$). 227's key is a
     vector. A force with a power of ten (239) is keyed
     `\langle0,0,4.8\times10^{-15}\rangle` under `no-like-terms`, pinned
     "Enter the force as a vector, in newtons."
187. **Parametric equations and the vector equation of a line** (2.5). A
     line has many parameterizations and a pin gives one: the source's ask,
     then "Use $P$ as the point at $t=0$ and $\overrightarrow{PQ}$ as the
     direction vector." (247, 249: "… and $\mathbf{v}$ as the direction
     vector."; 277: "… and the plane's normal vector $\langle2,-3,1\rangle$
     …" written with the item's own vector only where the stem prints it,
     else "the normal vector whose components are the plane's
     coefficients"; 281c: "Use
     $\overrightarrow{PQ}\times\overrightarrow{PR}$ as the direction vector
     and the origin at $t=0.$"; CP 2.49: "Enter the equations with
     $x=t.$"). **Parametric equations** are ONE `fillin` keyed
     `x=…,y=…,z=…` with `answerMode="unordered"` and no `answerForm`, "Enter
     the three equations, separated by commas."; the parameter is $t$ and
     the stem says so, pinning one parameterization. Members typed with
     `x=`, `y=`, `z=` match in any order; members typed bare are read in
     the key's order. **The vector equation** is ONE
     `fillin` keyed one vector, `\langle -3+7t,5-12t,9-7t\rangle`, "Enter
     $\mathbf{r}(t)$ as one vector $\langle x(t),y(t),z(t)\rangle.$", the
     source's $\mathbf{r}=\mathbf{r}_0+t\mathbf{v}$ in `answerDisplay`. The
     two are one answer in two writings, so an exercise that asks both
     (243, 245) asks ONE of them, alternating through the set, and the
     symmetric equations (ruling 188); the footer names the parts not asked
     (ruling 67). **A line segment** (CP 2.44; 243d, 245d) is the
     parametric item pinned "with $t=0$ at $P$ and $t=1$ at $Q$", the stem
     stating $0\le t\le1$; in 243 and 245, where it repeats part b's key,
     it is not asked.
188. **Symmetric equations of a line** are compared as the line (`math.md`,
     "A line in space written as equations"; `isLineKey`). Before that
     change a chain $A=B=C$ was compared as written:
     `\frac{x-1}{2}=3-y=\frac{z}{4}` is taken, but
     `\frac{x+3}{7}=-\frac{y-5}{12}=\ldots`, `\frac{5-y}{12}`, the links in
     another order, the direction scaled or negated, and another point of
     the same line are all `incorrect` — right answers no pin can exclude.
     So it is ONE `fillin` keyed as the source prints
     (`\frac{x+3}{7}=\frac{y-5}{-12}=\frac{z-9}{-7}`; a degenerate one
     `\frac{x+1}{5}=\frac{z-5}{-2},y=0`), no pin, "Enter symmetric
     equations of the line." A line in space keyed as symmetric
     equations, or as $x,y,z$ equations with no parameter, carries no
     `answerMode` and no `answerForm`: the grader compares it as a line
     (`isLineKey`) only without both.
189. **Points on lines, distances, and how two lines lie.** "Find point $P$
     that belongs to the line and direction vector $\mathbf{v}$" (251) is
     two fill-ins pinned "Enter the point of the line at $t=0.$" and ruling
     180's direction pin. A distance is ruling 181; "verify whether the
     lines are parallel; if so find the distance" (255) and "show that the
     lines are skew, and find the distance" (295) ask the distance, the
     stem keeping the source's sentence (ruling 67). "Equal, parallel but
     not equal, skew, or intersecting" (261–264, CP 2.46) is ONE
     `multiplechoice` over those four in that order; a point of
     intersection asked by itself (259) is ruling 183. "Find the
     intersection of the line with the $xy$-plane" (247c, 249c: one keyed
     "does not intersect") is ruling 52 on every exercise taken from the
     set: ONE `multiplechoice` among points a real mistake reaches,
     `the line does not meet the plane` last. "Determine whether the line
     intersects the plane; if it does, find the point" (287) is ruling 92's
     pair: `intersects`, `does not intersect`, then a `followup` holding
     the point.
190. **Planes** (2.5). An equation of a plane is a `fillin` keyed the
     source's equation with NO form, "Enter an equation of the plane.": the
     grader takes every nonzero multiple and rearrangement, so no pin is
     needed (CP 2.47, 285, 299, 301b; `x\cos1-y\sin1+2z=4` is taken for
     301's key). "Find the scalar equation … find the general form" (267,
     269) is ONE `fillin` for the general form under
     `expanded distributed no-like-terms`, "Enter the equation in the
     general form $ax+by+cz+d=0.$" — it answers `form` to the point-normal
     equation; the scalar equation is not a second item (the section itself
     calls both scalar equations). 281a is the same item. A normal vector
     is ruling 180's pin, under `unit-vector-form` where the instruction
     says "using standard unit vectors"; intercepts are ruling 183; the
     sketch ruling 17. The vector equation
     $\mathbf{n}\cdot\overrightarrow{PS}=0$ (281b) cannot be typed and is
     not asked. "Parallel, orthogonal, or neither; if neither, the angle"
     (291–294) is ONE `multiplechoice` over `parallel`, `orthogonal`,
     `neither` on every exercise of the set, and — where the key is
     `neither` — a `followup` holding the angle (ruling 182). The line of
     intersection of two planes (CP 2.49) is ruling 187 with its pin.
191. **Spheres, and "describe the set of points"** (2.2). A sphere's
     equation is a `fillin` under `circle-standard-form` (which takes a
     sphere), "Enter the equation in standard form." 73 is keyed as printed
     (`(y-3.5)^2`, `\frac{29}{4}`). "Find the center and radius" (75) is
     two fill-ins, the center a triple. A plane parallel to a coordinate
     plane is `solved:z decimal` (ruling 172; `z-1=0` is `form`). "Describe
     and graph the set of points" (63, 65, CP 2.16, 2.17) is ONE
     `multiplechoice` among four complete descriptions (ruling 27: two
     planes, their line of intersection, one plane, a point; a cylinder's
     radius × the line it is centered on); the graph is ruling 17.
192. **Quadric surfaces** (2.6).
     - **Name**: ONE `multiplechoice` over `ellipsoid`,
       `hyperboloid of one sheet`, `hyperboloid of two sheets`,
       `elliptic cone`, `elliptic paraboloid`, `hyperbolic paraboloid`,
       `cylinder`, in that order on every item of the page. **Axis** (309,
       311), and the direction of a cylinder's rulings (303–307, the
       description the printed answer gives): ONE `multiplechoice` over
       `the $x$-axis`, `the $y$-axis`, `the $z$-axis`. The name never
       stands directly under a standard form that settles it: it is asked
       first.
     - **Match** (313–317) is ruling 26, the six equations once in the
       source's order, a choice over their letters; 337b the same over its
       three equations.
     - **Standard form.** An ellipsoid or hyperboloid is a `fillin` under
       `conic-standard-form`, "Enter the equation in standard form." (325,
       337c, 341, 345; a cylinder's 339). Keys with a fraction for a
       denominator (319, 321) ask the standard form too: the token takes a
       reduced-fraction denominator. A paraboloid (323, 329) is `solved:y`
       or `solved:x`, "Enter the equation in the form $y=\ldots$" —
       `5y=x^2-z^2` is `form`. A cone's standard form is not unique (any
       multiple is one): 327 and 343 ask the name, and 343 the center.
     - **Completing the square** (339–343, CP 2.54): the standard form as
       above, then "Enter the center of the surface." as a triple (for 339,
       "the point $(x,z)$ the cylinder is centered on"), then the name.
     - **A trace** (331–335, 361b; 349 asks the surface's name only, 331's
       stem printing its equation): the equation as a `fillin` with no
       form, "Enter an equation of the trace." (ruling 146; the surface's
       own equation retyped is `incorrect`), then ONE `multiplechoice` over
       `parabola`, `ellipse`, `hyperbola` (ruling 148). 333 and 335 key the
       same trace: the page takes one. CP 2.53 is ONE `multiplechoice`
       among complete descriptions (ruling 27).
     - **Intersections.** Points (347) ruling 183; 355's curve is "Enter
       $x$ in terms of $z.$" and then $y$ as an unordered pair (ruling 51),
       `accept` holding the pair written $\pm\tfrac12\sqrt{4z^2-z^4}$; 357,
       359b–d, 361a need a CAS and are not asked (ruling 44); 359a
       (`3963^2` denominators) is a `fillin` under `conic-standard-form`,
       which takes a whole number squared as a denominator whichever way
       the key writes it.
193. **Cylindrical and spherical coordinates of a point** (2.7) are ONE
     `fillin` keyed the triple. The section fixes only $0\le\varphi\le\pi,$
     and its keys carry $\theta$ in $(-\pi,\pi]$ while its Example adds
     $2\pi$; a pin gives one triple (ruling 156). From rectangular
     coordinates: "Enter $(r,\theta,z)$ with $r>0$ and $0\le\theta<2\pi.$"
     / "Enter $(\rho,\theta,\varphi)$ with $0\le\theta<2\pi.$", under
     `evaluated-trig radians simplified-radical no-like-terms`; θ is pinned
     to $0\le\theta<2\pi$ throughout: 369 keys $\tfrac{7\pi}{4}$ where the
     source prints $-\tfrac{\pi}{4},$ the footer saying the pin was added.
     Where $\theta$ is given and only carried, the key keeps the given
     value, negative or not. Between cylindrical and spherical (403–409, CP
     2.58), where $\theta$ is given: "Keep $\theta$ as given." To
     rectangular: `evaluated-trig simplified-radical` (ruling 157). An
     angle in degrees is keyed as a bare number (389, 391, 417, CP 2.60):
     the triple of bare numbers under `decimal`, "Enter the angles in
     degrees, without the degree sign, with $0\le\theta<360$" (417, CP
     2.60: "with $\theta$ positive to the east of the prime meridian and
     negative to the west"). 403 keeps its mixed key
     `(\sqrt{10},\frac{\pi}{4},0.3218)`, "with $\varphi$ rounded to four
     decimal places".
194. **An equation in another coordinate system** (2.7). To rectangular
     (371–377, 393–397): ruling 146, "Enter the rectangular equation.", no
     form, a coordinate plane or a plane $x=2$ under `solved:x decimal`; a
     sphere or cylinder key takes ruling 176's `accept`. To cylindrical or
     spherical (381, 383, 401): ruling 160, "Enter the equation in
     cylindrical coordinates." / "… in spherical coordinates.", no form;
     383 is keyed `r=16\cos\theta` with `accept="r^2=16r\cos\theta"` (the
     source's "$r=0$" is on the key's surface). 399 is an unordered list,
     "Enter the equation(s) in the form $\varphi=c.$",
     `evaluated-trig radians single-term` (`\sin^2\varphi=3\cos^2\varphi`
     is not read as the pair). 379, whose key is its stem, is not asked
     (ruling 33). The page writes `\varphi` and `\rho`; the grader reads
     `\phi` as `\varphi`. **"Identify the surface"** (and CP 2.57, 2.59) is
     ONE `multiplechoice` over one list in one order on the page: `plane`,
     `half-plane`, `sphere`, `cylinder`, `cone`, `half-cone`,
     `hyperboloid of one sheet`, `hyperboloid of two sheets`; it stands
     above the equation item, never under it; the graph is ruling 17.
195. **Suitable systems, regions, and the globe** (2.7). "The most suitable
     system of coordinates" (411, 413, CP 2.61) is ONE `multiplechoice`
     over `rectangular`, `cylindrical`, `spherical`; the set description
     beside it is not asked. "Describe the region in cylindrical
     coordinates" (415) is ONE `multiplechoice` among four complete sets
     (ruling 27, a 2×2: the bounds on $z$ swapped × the bound on $r$).
     Latitude and longitude to spherical coordinates is ruling 193.
     Spherical coordinates to latitude and longitude (419): "Enter the
     latitude in degrees, as a positive number." under `decimal`, then ONE
     `multiplechoice` over `north and east`, `north and west`,
     `south and east`, `south and west`. 421 is not asked (its printed part
     a is no equation of the torus; part b has no solution; part c is a CAS
     plot).
196. **Figures in space, and what is drawn.** A figure the stem reads (the
     box of 61, the methane molecule, the quadrics of 309–311 and 337, the
     coordinate diagram above 363) is a `space` figure above its items
     (ruling 6), its `ariaLabel` naming no answer (ruling 12). A sketch
     that is one part beside asked parts is ruling 17. An exercise keyed
     only its picture (CP 2.1, 2.2, 2.11, 2.52) is ruling 147's ONE graph
     choice — every option the same projection, axes, and box, the wrong
     options a named mistake's own figure (a coordinate's sign, the rulings
     along another axis) — at most two `space` graph choices a page; the
     rest of such asks are not asked and the footer says so. Every `space`
     figure is rendered and set beside the art (ruling 170). The project of
     2.5 is transcribed and not graded.
197. **A vector-valued function as an answer** (Volume 3, chapter 3;
     December 22, 2026) is ruling 178's `fillin` with NO `answerForm`: the
     key ONE vector in angle brackets with its components in the
     parameter — `\langle 3t^2,6t,\frac{1}{2}t^2\rangle`, also where the
     source prints $\mathbf{i},\mathbf{j},\mathbf{k}$ — the stem printing
     $\mathbf{r}(t)=\ldots$ as the source does. It is ruling 32 per
     component: any equivalent writing of a component is right
     (`\langle -e^{2t}\cos t-2e^{2t}\sin t-\cos^2t+\sin^2t,\ldots\rangle`
     for CP 3.6's second key), the function retyped is `incorrect` by
     value, and a `\frac{d}{dt}` left standing is `form`. Both writings, a
     typed `<…>`, and a label (`\mathbf{v}(t)=`, `\mathbf{T}(t)=`,
     `\mathbf{r}(s)=`, `T(0)=`) are taken; a two-component response to a
     three-component key is `incorrect`, and a missing unit vector reads as
     a zero component (`-\cos ti-\sin tj` for
     `\langle -\cos t,-\sin t,0\rangle`). The key's dimension is the
     stem's: 3.4's 159 ($\mathbf{r}=2\cos t\,\mathbf{j}+3\sin t\,\mathbf{k}$)
     is keyed with three components. A constant vector — the derivative of
     $\mathbf{i}+\mathbf{j}+\mathbf{k}$ (3.2's 45), an acceleration
     $2\mathbf{i}$ (CP 3.14) — carries `decimal` (ruling 32's constant key);
     a bare `0` typed for `\langle 0,0,0\rangle` is `form`, and
     `\mathbf{0}` or `\vec{0}` is `correct` (ruling 221). **One
     scalar in front of, or under, ONE vector is now read** — with a
     letter in it too: `\frac{1}{\sqrt{4t^2+5}}\langle 2t,2,1\rangle`,
     `\frac{\langle 2t,2,1\rangle}{\sqrt{(2t)^2+2^2+1^2}}`,
     `\frac{1}{\sqrt{100t^2+13}}(3i+10tj+2k)`,
     `b\omega\langle -\sin(\omega t),\cos(\omega t)\rangle`,
     `e^{-5t}\langle 24\sin t-10\cos t,24\cos t+10\sin t,100\rangle` are
     `correct` — so ruling 178's "a hint never suggests typing … a scalar
     in front of a bracket" now reads "a sum of vectors". **Keys stay
     written with the scalar distributed inside the brackets**, the
     source's factored writing in `answerDisplay` where the source factors
     (3.2's 55, 99; 3.3's 119, 121, 123): a distributed key is read by
     every reader the tree has, the grader before this change included.
     One scalar times or over one vector is read as that vector in
     key and response (a letter scalar against a number component compares
     by value), 3.2's 55 included. Governs: 3.2's CP 3.4,
     CP 3.5, CP 3.6 (second answer), 41–49, 59, 69, 83, 85, 87, 95; 3.4's
     155, 157, 159, 161, 165, 169, 171, CP 3.14. Where one exercise asks
     several things, each stem ends by naming its own: "Enter the velocity
     $\mathbf{v}(t).$", "Enter the acceleration $\mathbf{a}(t).$", "Enter
     the speed as an expression in $t.$" (ruling 215). The typing line of
     ruling 178 stands above the first vector item of each page and again
     under `## Practice`.
198. **A vector at a value** — $\mathbf{r}(a),$ a limit that exists, a
     tangent vector, a velocity or an acceleration at a time, an integral
     of a vector function over an interval — is ruling 178 with the value
     form its components need, chosen so the stem's own expression with the
     value put in is refused:
     - whole numbers `decimal` (CP 3.1's three values, keyed
       `\langle 0,1\rangle`, `\langle -2,5\rangle`, `\langle 28,-15\rangle`,
       three fill-ins on one stem, each ending "Enter $\mathbf{r}(0).$" …;
       CP 3.3 `\langle 3,-5,-1\rangle`; 3.2's 51 `\langle 1,-1,0\rangle`,
       CP 3.8 `\langle 16,10\rangle`): `\langle(-4)^2-3(-4),4(-4)+1\rangle`,
       `\langle 1,2\cos\frac{2\pi}{3},-3\sin\pi\rangle`, and the integral
       typed per component are `form`;
     - fractions `decimal-or-fraction` (3.2's 53,
       `\langle 6,-\frac{3}{4},32\rangle`; `\langle 3e^{\ln2},\ldots\rangle`
       is `form`);
     - a trigonometric value `evaluated-trig exact`, "Enter exact
       components." (3.1's 5a, 5b `\langle\frac{1}{2},\frac{\sqrt{3}}{2}\rangle`;
       7a, 7b and 9, whose keys hold $e^{\pi/4},$ $\ln\frac{\pi}{4}$ beside
       the sine's value; 3.2's 89
       `\langle -\frac{\sqrt{2}}{2},-\sqrt{2},0\rangle`): under `exact`
       alone `\langle e^{\pi/4},\sin\frac{\pi}{4},\ln\frac{\pi}{4}\rangle`
       is `correct`, under `evaluated-trig exact` it is `form`, and
       `\frac{1}{\sqrt2}` for `\frac{\sqrt2}{2}` and
       `\ln\pi-\ln4` are taken;
     - a key whose stem holds a logarithm that evaluates (3.1's 11, at
       $t=e^2$: `\langle 2e^{2},\frac{2}{e^{4}},2\rangle`)
       `exact evaluated-logarithm` — `exact` alone takes
       `\langle e^2\ln(e^2),\frac{\ln(e^2)}{e^4},\sqrt{\ln(e^4)}\rangle`;
       this token only where the key itself holds no logarithm;
     - $e$ and a logarithm with nothing to evaluate `exact` (3.2's 101,
       `\langle\frac{3}{4},\ln2,1-\frac{1}{e}\rangle`; `\frac{e-1}{e}` is
       taken, decimals refused, the three integrals typed are `form`).
     Parts a and b of 3.1's 5 and 7 key one vector twice and both are
     asked (ruling 31: a multipart exercise stays whole); neither hint
     says the two agree. A decimal is never keyed for these.
199. **A limit of a vector-valued function that may not exist.** 3.1's
     set 8–14 keys two vectors (9, 11) and one "does not exist" (13), and
     its instruction offers nothing; a vector has no $\pm\infty$ to
     choose, so this is ruling 92's pair (as ruling 120 uses it for a
     sequence), on EVERY exercise taken from the set: ONE `multiplechoice`
     over `the limit exists`, `the limit does not exist`, the stem in the
     source's words and ending "Does the limit exist?", one hint for all
     three; and, where it exists, a `followup` holding ONE `fillin` with
     the whole limit again, "The limit exists. Enter it." (ruling 198's
     form). CP 3.3 and the limits inside 5 and 7 stand outside the set and
     are plain fill-ins. **3.2's 65b** ("find the velocity as $t$
     approaches but is not equal to $\pi/4$ (if it exists)", keyed
     "Undefined or infinite") is ruling 3's ONE `multiplechoice` of two
     options — the vector a learner gets by putting $\cos\frac{\pi}{2}=0$
     in the numerator, `$\langle 0,-8,\tfrac{7\pi}{2}\rangle$`, and
     `does not exist` — its part a (the graph) ruling 17.
200. **Continuity of a vector-valued function.** "Is $\mathbf{r}(t)$
     continuous at $t=a$?" (3.1's 5c, 7c) is ruling 23's `yes`, `no`, the
     source's reason not asked. Both keyed ones are `yes`, so one item
     written for the page supplies `no` (ruling 8): a function with a
     component undefined at the point asked, on numbers the page prints
     nowhere (ruling 21). "For what values of $t$ is $\mathbf{r}(t)$
     continuous?" (21, keyed "all $t$ such that $t\in(1,\infty)$") is
     ruling 16's `fillin` in interval notation, `(1,\infty)` under
     `decimal`, ending "Enter the set in interval notation." as Volume 1's
     2.4 does (`t>1` is `form`, `[1,\infty)` `incorrect`).
201. **The domain of a vector-valued function.** Where it is an interval or
     all reals it is ruling 22: CP 3.1's "Does this function have any
     domain restrictions?" keeps the source's sentence and ends "Enter the
     domain in interval notation.", keyed `(-\infty,\infty)` with no form
     — not a `yes`/`no`, which would be the page's third verdict about one
     function. Where the source's answer removes infinitely many points
     (15: $t>0,$ $t\ne(2k+1)\frac{\pi}{2}$; 17: $t>3,$ $t\ne n\pi$) no
     interval key exists, and it is ONE `multiplechoice` among four
     complete descriptions (ruling 27), a 2×2 of the two things a mistake
     changes: the end of the half-line ($t>0$ against $t\ge0$ in 15; $t>3$
     against $t>2,$ the logarithm's bound alone, in 17) × which multiples
     of $\pi$ are removed (odd multiples of $\frac{\pi}{2}$ against whole
     multiples of $\pi$), written as the source writes them with "where
     $k$ is an integer". The key's position differs between the two.
202. **"Give the component functions $x=f(t)$ and $y=g(t)$"** (3.1's 1):
     the key is the stem's own two expressions, so it is ruling 33's ONE
     `multiplechoice` among four complete pairs, a 2×2 — which component
     is $f$ × whether the coefficient belongs to the component function
     ($f(t)=3\sec t$ against $f(t)=\sec t$).
203. **"Eliminate the parameter $t,$ write the equation in Cartesian
     coordinates, then sketch"** (3.1's 22–26; 23 and 25 are keyed).
     The equation is ruling 146's `fillin`, no form, "Enter the
     rectangular equation."; the stem keeps the source's sentence and the
     sketch is not asked (ruling 67), the footer saying so. 25
     ($x^2+y^2=9$) takes ruling 176's `accept` — the `\pm` writing and the
     two roots as a pair in both orders, solved for $y$ and for $x$ — and,
     because its printed answer names the direction, ruling 147's ONE
     `multiplechoice` of two options, `clockwise`, `counterclockwise`. 23
     is keyed as printed, `y=2\sqrt[3]{x}`: `y^3=8x`, `x=\frac{y^3}{8}`,
     `y=2x^{1/3}` and `y=2\sqrt[3]{x}` are one answer (odd roots only). "A variation of the cube-root function" is
     not asked.
204. **Sketches and graphing-utility plots.** An exercise keyed only its
     picture is ruling 147's graph choice, at most FOUR on a page of which
     at most two are `space` choices (ruling 196); the rest are not asked.
     3.1: CP 3.2 (a parabola's arc with its direction: the wrong options
     the same arc traced the other way and the curve with $x$ and $y$
     exchanged) and 3 (the hyperbola $\frac{x^2}{9}-\frac{y^2}{4}=1$ with
     its asymptotes and orientation: the conic on the other axis, the
     orientation reversed) are the two plane choices; 19 (the helix about
     the $y$-axis, the source's "side view") may be one `space` choice, its
     wrong options the helix about the $z$-axis and about the $x$-axis in
     the same projection. The `[T]` plots — 27, 29, 35, 37 — are not asked
     (ruling 140: a plot alone), and neither is 5d or 3.2's 65a; the
     footer says so, and `[T]` is dropped. 29's art
     (`CNX_Calc_Figure_13_01_210`) is a space curve with a "view in the
     $yt$-plane" under a plane curve's exercise: reported, never drawn.
205. **"Find a vector-valued function that traces out the given curve in
     the indicated direction"** (3.1's 30–32) and "construct an equation of
     a path of a roller coaster" (39) have many right answers and ruling
     149 would pin one; here neither keyed one can be pinned, and neither
     is asked. 31 prints the vector function itself in its stem
     ($\mathbf{r}(t)=\langle t,t^2\rangle,$ "from left to right") and keys
     "$y=x^2,$ where $t$ increases": with $x(t)=t$ pinned the answer is
     the stem's own $t^2$ (ruling 33, and nothing a mistake reaches to
     choose among). 39 builds on the unkeyed 38 (ruling 7) and is keyed
     "One possibility is …": every $\sin(kt),$ $k\ge2,$ in the third
     component has more than two turning points, and so has 37's own curve
     ($0.3\sin(2t)$: two peaks and two valleys on $[0,2\pi)$), so the
     stem's condition excludes nothing. Both go on the "reviewed and not
     errata" list with these reasons; the footer names them.
206. **Unit tangent and unit normal vectors.** As functions of $t$ (3.2's
     CP 3.7, 55, 57, 97, 99; 3.3's 115, 119, 121, 123, 125) they are
     ruling 197: no form, the key distributed, no pin — a unit vector is
     unique (ruling 180). The unnormalized $\mathbf{r}'(t)$ is `incorrect`;
     the quotient $\frac{\mathbf{r}'(t)}{\|\mathbf{r}'(t)\|}$ typed with
     the derivative worked out is a right answer and is taken. A constant
     one (99, `\langle\frac{1}{3},\frac{2}{3},\frac{2}{3}\rangle`) is
     `decimal-or-fraction`, and `\frac{1}{3}\langle 1,2,2\rangle` is
     `correct` under it. At a value (3.3's CP 3.12, 113, 117): ruling 178
     — whole numbers `decimal` (113: two fill-ins, "Enter
     $\mathbf{T}(0).$" keyed `\langle 0,1\rangle`, "Enter $\mathbf{N}(0).$"
     keyed `\langle -1,0\rangle`, the stem saying $a,$ $b,$ and $\omega$
     are positive constants, ruling 116 with the footer clause alone:
     `\langle -a,0\rangle` is `form`), radicals `exact` with "Enter exact
     components." (117, `\langle 0,-\frac{\sqrt{2}}{2},\frac{\sqrt{2}}{2}\rangle`;
     `\frac{-j+k}{\sqrt2}` is taken). 3.2's 97 holds for $t\ne0$ as
     printed. The binormal vector is asked nowhere: 114 and 118 are
     unkeyed.
207. **Derivatives of products** (3.2's 59–66, 94–96, CP 3.6). A dot
     product's derivative is a scalar expression under ruling 32 (61;
     63, `900t^{7}+16t`; CP 3.6's `8e^{4t}`): the product itself typed is
     `incorrect`, a standing `\frac{d}{dt}` is `form`. A cross product's is
     ruling 197 (69, `\langle 0,2,4t\rangle`; 95; CP 3.6's second). CP 3.6
     is TWO fill-ins, each carrying the whole stem and ending "Enter
     $\frac{d}{dt}[\mathbf{r}(t)\cdot\mathbf{r}'(t)].$" and "Enter
     $\frac{d}{dt}[\mathbf{u}(t)\times\mathbf{r}(t)].$" (ruling 79's
     two-question checkpoint). The art above 59–66 is a perspective box
     plot and is omitted (ruling 221).
208. **The circular-motion set and the exercises after it** (3.2's 67–79).
     - 67, "find the velocity function and show that $\mathbf{v}(t)$ is
       always orthogonal to $\mathbf{r}(t)$": the velocity is the graded
       step (ruling 56's "show that $F$ is an antiderivative": the step is
       the derivative), keyed
       `\langle -b\omega\sin(\omega t),b\omega\cos(\omega t)\rangle`; the
       stem keeps the source's sentence and the orthogonality is not a
       second item — its dot product is the stem's own claim.
     - 73 is ruling 13's `selfcheck`, the source's chain its model answer;
       the only one on the page.
     - Letters: $b$ and $\omega$ are typed as they are. The page says
       once, above 67: `*To enter $\omega,$ type omega.*` — MathLive's
       `omega` shortcut (`INLINE_SHORTCUTS`); the grader reads `\omega` and
       the character `ω`, and a `w` typed for it is `incorrect`. 3.4 says
       the same above 165, its first item with $\omega.$
     - 69 and 71 are rulings 207 and 57 (`\frac{1}{3}(10^{3/2}-1)` under
       `exact`, "Enter the exact value.": the retyped integral is `form`,
       `\frac{10\sqrt{10}-1}{3}` taken).
     - 75, "find the velocity and the speed at any time", is two fill-ins:
       the velocity (ruling 197), then "Enter the speed as an expression
       in $t.$" keyed `\sqrt{3-2(\sin t+\cos t)}`, no form.
     - 77, the tangent line, is ruling 187's parametric item:
       `x=t+1,y=-t+1,z=0`, `answerMode="unordered"`, no `answerForm`, the stem
       ending "Use the point of tangency as the point at $t=0$ and
       $\mathbf{r}'(0)$ as the direction vector. Enter the three
       equations, separated by commas." `x=1+t,y=1-t,z=0` is `correct`;
       members typed with `x=`, `y=`, `z=` match in any order, members typed
       bare are read in the key's order; another parameterization of the
       same line (`x=2t+1,…`) and the curve's own equations are
       `incorrect`: the pin is why.
     - 79, "locate the highest point on the curve and give the value of
       the function at this point" (keyed
       "$\mathbf{r}(t)=\langle18,9\rangle$ at $t=3$"), is two fill-ins:
       "Enter the value of $t$ at the highest point." (`3`, `decimal`)
       and "Enter $\mathbf{r}(t)$ at the highest point."
       (`\langle 18,9\rangle`, `decimal`; `(18,9)` is `form`).
209. **Speed and other scalars of a motion.** A speed as a function is a
     `fillin` with no form, keyed the source's final radical
     (3.2's 91 `\sqrt{\sec^{4}t+\sec^{2}t\tan^{2}t}`, keyed the first of
     the source's two writings; 3.4's `\sqrt{9+4t^{2}}`,
     `\sqrt{4\sin^{2}t+9\cos^{2}t}`, `\sqrt{e^{2t}+e^{-2t}}`,
     `\sqrt{4t^{2}-12t+14}`); the sum of squares left under the root is
     `correct`, which ruling 32 accepts. 91 with the secant taken out of
     the root is right only with bars (`\left|\sec t\right|\sqrt{…}` is
     `correct`, `\sec t\sqrt{…}` `incorrect`), and no `accept` is added:
     the stem gives no interval. At a value: 81, `\sqrt{161}` under
     `simplified-radical` (`\sqrt{1+16+144}` is `form`). A minimum speed
     (93): `\sqrt{3-2\sqrt{2}}` under `evaluated-trig exact`, "Enter the
     exact value." — `\sqrt2-1` is taken, and the speed formula with
     $t=\frac{\pi}{4}$ left in it is `form` (under `exact` alone it is
     `correct`).
210. **Integrals of vector-valued functions.** A definite integral
     (3.2's CP 3.8, 101) is ruling 198. **An indefinite integral of a
     vector function has no key shape and is never a fill-in**:
     `\langle t^2,t^3\rangle+\mathbf{C}` is not read as a key, and a key
     with a constant in each component
     (`\langle\sin t+C_1,\cos t+C_2\rangle`) takes only its own two
     letters and answers `incorrect`, not `form`, to the answer without
     them. The chapter keys none (100 is unkeyed). Where a later page
     needs one it is asked with an initial condition, as a particular
     solution (ruling 217), or as ONE `multiplechoice` (ruling 33).
211. **Arc length** (3.3; 3.2's 71) is rulings 57, 75, and 90 by the key,
     "units" neither typed nor pinned: `8\sqrt{5}` `simplified-radical`
     (103); `2\pi`, `6\pi` `evaluated-trig radians single-term`, "Enter
     the exact value." (107, 109); a fractional power in a bracket,
     `\frac{1}{27}(113^{3/2}-32^{3/2})` (CP 3.9) and
     `\frac{1}{54}(37^{3/2}-1)` (105), `exact` as the source writes it
     (ruling 155's Checkpoint 7.8: `\frac{113\sqrt{113}-128\sqrt2}{27}` is
     taken, the integral typed is `form`, `37.785` `incorrect`);
     `e-\frac{1}{e}` (111) and
     `\frac{1}{4}\ln(\sqrt{17}+4)+\sqrt{17}` (149) `exact`. A key the
     source follows with "≈" (CP 3.9, 149; 3.3's CP 3.11) is keyed exact
     and the decimal is not asked. A graph beside the stem ("this portion
     of the graph is shown here") is a perspective box plot and is omitted
     (ruling 221).
212. **The arc-length function and an arc-length parameterization** (3.3's
     CP 3.10, 127, 129). Two asks are two fill-ins: "Enter the arc-length
     function $s(t).$" keyed `5t` with no form (`s=5t` and `s(t)=5t` are
     taken, a standing integral is `form`), then "Enter $\mathbf{r}(s)$ as
     a vector." under ruling 197 in $s$
     (`\langle 3\cos\frac{s}{5},3\sin\frac{s}{5},\frac{4s}{5}\rangle`,
     `\langle 3-\frac{3s}{5},\frac{4s}{5}\rangle`); the function of $t$
     retyped and the function with $s$ put for $t$ are `incorrect`. The
     second stem does not print $s(t).$ 127 states no starting point and
     its key measures from $t=0$: the stem says "measured from $t=0$"
     (ruling 116, with its Source note). 129 asks $\mathbf{r}(s)$ alone,
     keyed in brackets as the source writes each component
     (`(1+\frac{s}{\sqrt{2}})\sin(\ln(1+\frac{s}{\sqrt{2}}))`; the
     rationalized and the one-fraction writings are taken).
213. **Curvature** (3.3).
     - A number: ruling 57 — `\frac{1}{2}` `decimal-or-fraction` (133);
       `\frac{6}{101^{3/2}}` (CP 3.11) and `\frac{1}{2\sqrt{2}}` (137)
       `exact`, "Enter the exact value." (`\frac{6}{101\sqrt{101}}` and
       `\frac{\sqrt2}{4}` are taken, a decimal refused). A radius of
       curvature (147) is `\frac{10\sqrt{10}}{3}` under `exact`, not
       `simplified-radical`, which answers `form` to the
       `\frac{10^{3/2}}{3}` the formula itself gives.
     - A function: a `fillin` with no form, "Enter $\kappa$ as an
       expression in $t.$" (or $x$). 135's printed
       $\kappa\approx\frac{49.477}{(17+144t^2)^{3/2}}$ rounds an exact
       coefficient: the key is `\frac{12\sqrt{17}}{(17+144t^{2})^{3/2}}`
       with the source's writing in `accept` (ruling 76), which the grader
       otherwise calls `incorrect`. 153 is a corrected key (ruling 220).
     - In letters (145): no form, "Enter the curvature in terms of $a,$
       $b,$ $x,$ and $y.$" keyed
       `\frac{a^{4}b^{4}}{(b^{4}x^{2}+a^{4}y^{2})^{3/2}}`; the answer left
       in $t$ is `incorrect`, which the pin covers. The author and the
       checker each test it at two parameter sets (ruling 72).
     - The osculating circle (CP 3.13) is ONE `fillin` under
       `circle-standard-form`, "Enter the equation in standard form.",
       keyed `(x-1)^{2}+(y-\frac{13}{4})^{2}=\frac{1}{16}`; decimals for
       the fractions are taken, `=(\frac{1}{4})^2` and the expanded
       equation are `form`. The curvature and the radius are not second
       and third items.
     - "Find the $x$-coordinate at which the curvature … is a maximum"
       (131, $y=1/x,$ keyed $x=1$): the curvature is as large at $x=-1.$
       The stem adds "for $x>0$" (ruling 172's range added to a stem,
       with its Source note and an erratum); the source's key stands: `1`
       under `decimal`.
     - A description: "what happens to the curvature as $x\to\infty$"
       (139) is ONE `multiplechoice` over `it approaches $0$`,
       `it approaches a positive constant`, `it increases without bound`;
       "describe the curvature as $t$ increases" (151) is ruling 23 over
       `increasing`, `decreasing`, `constant`.
214. **Normal and osculating planes** (3.3's 141, 143) are ruling 190: an
     equation of the plane, no form. 141's printed "$y=6x+\pi$ and
     $x+6y=6\pi$" are two PLANES whose equations have no $z$ (the normal
     vectors $\langle -6,1,0\rangle$ and $\langle 1,6,0\rangle$ at
     $t=\pi$), in the order asked: two fill-ins, "Enter an equation of the
     normal plane." and "Enter an equation of the osculating plane." Every
     nonzero multiple and rearrangement is taken (`6x-y+\pi=0`,
     `18x+108y=108\pi`, `2x+4z=\pi` for 143's `x+2z=\frac{\pi}{2}`), each
     plane typed for the other is `incorrect`. No "exact" pin: the stem
     carries the $\pi.$
215. **Velocity, acceleration, and speed together** (3.4's 157–161, 165,
     CP 3.14) are THREE fill-ins per exercise — velocity, acceleration
     (ruling 197), speed (ruling 209) — on one stem, each ending with its
     own sentence. Ruling 31 keeps an exercise whole, so the page takes
     three of the four keyed triples and CP 3.14, about a dozen items:
     157, 161, and 165 (the one with $\omega$), with 159 only if room is
     left. 165's speed is keyed as printed,
     `\sqrt{2\omega^{2}(1-\cos(\omega t))}`, with
     `accept="\omega\sqrt{2(1-\cos(\omega t))}"` (ruling 87: right where
     the angular velocity is positive, which is how the stem uses it);
     `2\omega\left|\sin\frac{\omega t}{2}\right|` is then `correct` and
     the same without bars `incorrect`. 167 is 157's function and 157's
     speed: where 157 is taken, 167 is not (ruling 30). "At what time is
     the speed a minimum?" (163) is `4` under `decimal`, "Enter the value
     of $t.$" 169 and 171 are ruling 197; 171's key is the source's
     product-rule line collected,
     `\langle e^{-5t}(24\sin t-10\cos t),e^{-5t}(24\cos t+10\sin t),100e^{-5t}\rangle`,
     the source's own line in `answerDisplay` (both grade `correct`).
216. **Projectiles and orbits** (3.4's 173–181, 197, CP 3.16, CP 3.17) are
     rulings 35 and 48: the unit in the pin in words, never typed (a typed
     `44.185\text{ sec}` is answered `unit`), `decimal`, "Round to
     <the key's own places>." once the author's script reproduces the
     print from $g=9.8\ \text{m/sec}^2,$ which the stem states where the
     source does not (ruling 116, footer clause alone: the section's own
     value). The parent's script (`$SP/rulings-check.py`) reproduces
     44.185 (173, three places), 88.37 (175 and 177: ONE of the two is
     asked — they key the same number), 886.29 (179), 42.16 (181), and
     967.15 (CP 3.16). An exact writing that rounds to the key is `form`.
     **CP 3.17** (Titan) is keyed in the unit the calculation gives,
     `1.224\times10^{9}` under
     `sig-figs:4 last-digit:0 scientific-notation` (ruling 48), "Enter the
     distance in meters, in scientific notation, rounded to four
     significant figures."; the script gives $1.22413\times10^{9}.$ The
     unrounded value, `1224000000`, and three figures are `form`; the
     kilometre figure is not a second item. **197** (escape speed) gives
     no constants: it IS asked, the givens ($G,$ Earth's mass, "Earth's
     radius is about 6,370 km") in the stem with a Source note, keyed
     `10.93` under `decimal`, with an erratum. With the section's own $G$ and Earth mass
     ($6.67\times10^{-11},$ $5.97\times10^{24}\ \text{kg}$) and any
     radius from 6,370 to 6,378 km the script gives 10.92 to 10.93 km/sec,
     never the printed 10.94 (which needs $5.98\times10^{24}$).
217. **Position from acceleration and initial conditions** (3.4's 183,
     195) is ruling 106 as a vector: no form, "Enter $\mathbf{r}(t)$ as a
     vector." 183 is keyed
     `\langle 0,\frac{1}{6}t^{3}+\frac{9}{2}t-\frac{14}{3},\frac{t^{3}}{6}-\frac{1}{2}t+\frac{1}{3}\rangle`
     (the source's `4.5t` typed is `correct`; the answer without the
     constants is `incorrect`). 195 holds the letters $m,$ $c,$ and $v_0$:
     keyed
     `\langle -\frac{1}{m}\cos t+c+\frac{1}{m},-\frac{\sin t}{m}+(v_{0}+\frac{1}{m})t\rangle`,
     the stem ending "Enter $\mathbf{r}(t)$ in terms of $m,$ $c,$ $v_0,$
     and $t.$", and above it `*To enter $v_0,$ type v_0.*`; the subscript
     is read (`\langle c+\frac{1-\cos t}{m},v_0t+\frac{t-\sin t}{m}\rangle`
     is `correct`).
218. **Tangential and normal components of acceleration** (3.4's CP 3.15,
     185–193, 201) are TWO fill-ins on one stem, tangential first: "Enter
     the tangential component $a_{\mathbf{T}}.$" and "Enter the normal
     component $a_{\mathbf{N}}.$" — never one list. As functions of $t$:
     ruling 32, no form (`\sqrt{3}e^{t}`, `2t`,
     `\frac{6t+12t^{3}}{\sqrt{1+t^{4}+t^{2}}}`,
     `6\sqrt{\frac{1+4t^{2}+t^{4}}{1+t^{2}+t^{4}}}`,
     `\frac{2t}{\sqrt{t^{2}+4}}`); a constant one carries its value form
     (`2` and `0` under `decimal`, ruling 32 — `2t` typed for `2` is
     `incorrect`, not `form`). In letters (185): `a\omega^{2}`, no form,
     "in terms of $a$ and $\omega$", the stem saying they are positive
     constants. With $\pi$ (193): `12\pi^{2}` under `single-term`, "Enter
     the exact value." (`3(2\pi)^2` is `form`). At a value, exact (CP
     3.15b): `-\frac{6\sqrt{13}}{13}` and `\frac{4\sqrt{13}}{13}` under
     `simplified-radical`, "Enter the exact value." — the source
     rationalizes them, and `\frac{-6}{\sqrt{13}}` is answered `form`
     (`exact` would take the unevaluated quotient). Decimals (201): `0.43`
     and `2.46` under `decimal`, "Round to two decimal places." (the
     script gives 0.4286 and 2.4630); the source's "m/sec²" has no unit in
     the stem behind it and is neither typed nor pinned (footer). 185's
     tangential key `0` beside the stem's "$t=0$" is passable by retyping
     the stem (`t=0` grades `correct` against `0`): a `SOUND_COINCIDENCES`
     entry for the parent, as 4.2's exercise 55.
219. **What a hint and a stem of this chapter never do.** No hint names
     the formula that is the answer's whole work where the item asks only
     that formula's value ("use $\kappa=\ldots$" is the source's and is
     kept; "the radius is the reciprocal of the item above" is not
     written). A stem that follows another on the same curve does not
     print the earlier key (3.3's 115 and 117 share a curve, as do 3.2's
     87 and 89: the later stem restates $\mathbf{r}(t)$ and nothing
     derived from it). A footer or Source note about a corrected key
     prints no key (ruling 66).
220. **Corrected keys and source prints to confirm** — each is the
     author's to re-derive and the checker's to repeat before it is keyed,
     then a `*Source note:*`, a footer clause, a reconciliation entry, and
     an errata line (numbers from 4934):
     - **3.3's CP 3.12** prints
       $\mathbf{N}(2)=\frac{\sqrt2}{2}(\mathbf{i}-\mathbf{j})$ for
       $\mathbf{r}(t)=(t^2-3t)\mathbf{i}+(4t+1)\mathbf{j}.$
       $\mathbf{r}'(2)=\langle1,4\rangle,$ so the unit normal is
       `\langle\frac{4}{\sqrt{17}},-\frac{1}{\sqrt{17}}\rangle` (numeric
       derivative of $\mathbf{T}$: 0.9701, −0.2425); the print is
       $\mathbf{N}(3.5).$ Corrected key under `exact`, "Enter exact
       components."
     - **3.3's 153** prints $\kappa=\frac{6}{x^{2/5}(25+4x^{6/5})}$ for
       $y=0.25x^{1.6}$; the formula gives
       `\frac{30}{x^{2/5}(25+4x^{6/5})^{3/2}}` (at $x=1$: 0.1921 against
       the print's 0.2069). Corrected key, no form; the decimal-exponent
       writing `\frac{0.24x^{-0.4}}{(1+0.16x^{1.2})^{3/2}}` is `correct`.
     - **3.2's 85** prints "$+0\,\mathbf{j}$" for the third component, and
       **3.4's 191** prints "$a_{T}$" with no equals sign: punctuation of a
       printed answer the page does not show — errata lines only.
     - **3.3's 135**: ruling 213 (an exact key beside the source's
       decimal; no erratum).
     - `verify:source-keys` will need a `DISCLOSED_DEVIATIONS` line for
       the two corrected keys, and perhaps for 135 and 3.4's 171.
221. **What chapter 3's wave ruled** (December 22, 2026).
     - (a) **W1 (3.1's account).** A vector key under `evaluated-trig exact` that
       holds $\ln$ of a multiple of $\pi$ (3.1's 7, 9) declares
       `evaluated-trig radians exact`: `verify-section` asks for the angle unit
       wherever the key holds $\pi$, and the token changes no verdict (probed).
       `probe-answer.mjs --file` needs `--runs`.
     - (b) **W2.** An exercise whose printed answer holds an equation AND a
       direction or a name (3.1's 25) is two items, the equation first.
     - (c) **W3 (3.3's account).** A key in letters that is right only for positive
       constants (3.3's 145, $a,b$ of an ellipse) says so in the stem ("where
       $a$ and $b$ are positive constants") and takes the formula's direct
       writing in `accept` (ruling 87).
     - (d) **W4.** Art that draws a mathematically impossible thing (Figure 3.7's
       $\mathbf{N}$ on the convex side) is drawn right, with the footer clause
       and an erratum.
     - (e) **W5 (3.2's check).** A line keyed as parametric equations in $t$ carries
       `answerMode="unordered"` (the lint asks for it; the key is pinned to its
       one parameterization by the stem). Members typed with `x=`, `y=`, `z=`
       match in any order; members typed bare are read in the key's order, so a
       swapped bare list is `incorrect` (grader change, this run). Rulings 187
       and 208's "no `answerMode`" holds for symmetric and $x,y,z$ keys only.
     - A bare `0` against a vector key whose components are all zero is
       `form`, and `\mathbf{0}` or `\vec{0}` is `correct`.
     - A figure label writes a subscript `_{…}`, a superscript `^{…}`, and
       a bold vector name `\mathbf{…}` (`math.md`, "Subscripts,
       superscripts, and bold in a label"); a vector's name is bold and a
       scalar's italic in a label as in the page's math, and no footer
       excuses plain type.
     - The perspective box plots beside exercises (3.2's 43, 55, 59–66,
       83–86; 3.3's 104, 119, 135; 3.4's 161, 187) are omitted: no item
       reads one.
222. **The domain of a function of two or three variables** (Volume 3,
     chapter 4; December 22, 2026) is ONE `fillin` keyed the inequality,
     the stem ending "Enter the inequality that describes the domain.":
     4.1's CP 4.1 `x^{2}+y^{2}\le4`, CP 4.4 `y\ge4x^{2}-4`, 7 `x<y^{2}`,
     33 `\frac{x^{2}}{25}+\frac{y^{2}}{4}\le1`, 35
     `\frac{x^{2}}{9}+\frac{y^{2}}{4}+\frac{z^{2}}{36}<1`; 4.2's 105e
     `x^{2}+y^{2}\le9`. It carries `decimal` where `verify-section` asks
     for a form (CP 4.1, 33, 35, 105e) and no `answerForm` elsewhere (CP
     4.4, 7); under either, probe that a rearrangement is still `correct`.
     Every positive multiple and rearrangement is right
     (`36-9x^2-9y^2\ge0`); the wrong strictness, the wrong side, the
     boundary equation, and the function retyped are `incorrect`. A disk
     about the origin takes its radical writing in `accept`
     (`\sqrt{x^{2}+y^{2}}\le2` for CP 4.1, `\le3` for 105e), which the
     grader otherwise calls `incorrect`. Set-builder braces are not read
     (`invalid` or `incorrect`), which is why the pin says "inequality";
     the source's set notation goes in `answerDisplay`.
223. **A domain that is everything, and a region with a line removed**, is
     ONE `multiplechoice` among complete descriptions (ruling 27), because
     `\ne` in two variables is not compared by equivalence (`x+y\ne0`
     against `y\ne-x` is `incorrect`): 4.1's 5 and 9 (all of the plane; the
     wrong options restrictions of the $y\ge0$ kind the formula suggests),
     37 (all of space, a cube root; the wrong options inside the sphere, on
     and inside the sphere), and 4.2's 93, 95, 99, 101, 109. A page takes
     one of 5 and 9.
224. **A range** is ruling 22's interval, the stem ending "Enter the range
     in interval notation." on every one, because `0\le z\le6` is `form`:
     4.1's CP 4.1 `[0,6]`, 11 `[0,4]`, and 4.2's 105f `[0,3]` under
     `decimal`; 13 `(-\infty,\infty)` with no form (`\mathbb{R}` is
     `form`).
225. **Level curves** (4.1). The equation $f(x,y)=c$ is the stem's own
     expression (ruling 33), so what is asked is what the learner works
     out.
     - **Lines and curves that solve for $y$** (17, 19, 21, 23, 25, 27) are
       ONE `fillin` under `solved:y` with `answerMode="unordered"`, "Enter
       the equations of the level curves, each solved for $y,$ separated by
       commas.": 17 `y=4-x,y=-x`; 19 `y=2x,y=2x+2,y=2x-2`; 21
       `y=-2x,y=-\frac{x}{2}`; 23 `y=-\frac{\ln2}{x},y=\frac{\ln3}{x}`; 25
       `y=1-\frac{2}{x},y=1+\frac{2}{x}`; 27
       `y=e^{-2}x^{2},y=x^{2},y=e^{2}x^{2}`. The source's unsolved
       equations are `form`, behind a logarithm or an exponential too
       (`e^{xy}=\frac12,e^{xy}=3` for 23; grader change, this run).
     - 21's $c=0$ (the $y$-axis without the origin) and 25's $c=0$ (the two
       lines $x=0$ and $y=1$) cannot be solved for $y$: the stem names the
       other two values of $c$ only, and the footer says so. Every curve of
       21 omits the origin; the footer says that too.
     - 29 ("any constant") is `y=cx^{2}-2` under `solved:y`, "in terms of
       $c$" ($x\ne0$, in the footer).
     - **Named shapes** (15, 47) are ONE `multiplechoice` over `line`,
       `circle`, `ellipse`, `parabola`, `hyperbola`, in that order; 4.2's
       105b is the same class. A page takes at most four of 17–29 with 15
       and 47.
226. **Vertical traces** (4.1's CP 4.3, 31) are a `fillin` with no form,
     "Enter an equation in $x$ and $z.$" (or "in $y$ and $z.$"):
     `z=3-(x-1)^{2}`, `z=3+y^{3}`. The surface's own equation retyped is
     `incorrect`. The pin is needed: `g(x,3)=…` is `incorrect`. CP 4.3's
     "describe its graph" is a second item, ONE `multiplechoice` (a
     parabola opening down in the plane $y=3$; opening up; in the plane
     $x=3$).
227. **Level surfaces** (4.1's CP 4.5, 49, 51). The equation of 49 and 51
     is the stem's own expression set to its own $c,$ so ruling 33 wins and
     it is not asked: 51 is the name alone, in ruling 192's class and
     order, and 49 the description alone ("a sphere of radius $3$"). CP 4.5
     asks the equation in standard form, since its squares are completed.
     A name is asked only where the stem before it does not print it.
228. **The level curve through a point** (4.1's 53, 55): the constant is
     what is found, so the equation is asked, "Enter the equation in the
     form $f(x,y)=c.$" (55: $g(x,y)=c$): 53 `4x^{2}+y^{2}=1` (any
     multiple), 55 `e^{xy}(x^{2}+y^{2})=1`. Without the pin 55 refuses the
     right `x^2+y^2=e^{-xy}`. 59 is built on the unkeyed 58: 57's
     $T(x,y)=\frac{k}{x^2+y^2}$ is folded into its stem (ruling 7), and it
     is two fill-ins, `x^{2}+y^{2}=\frac{k}{40}` and
     `x^{2}+y^{2}=\frac{k}{100}`; the radii are not asked. 59 prints 57's
     key, so it stands in a different group from 57, or 57 is not taken.
229. **A two-variable limit that may not exist** (4.2). The set 63–77
     offers non-existence ("If the limit does not exist, state this"), so
     it is ruling 199's pair on EVERY exercise taken from it: ONE
     `multiplechoice` over `the limit exists`, `the limit does not exist`,
     one hint wording for the set, and — where it exists — a `followup`
     with ONE `fillin`, the whole limit again: 63 `\frac{2}{3}`, 65 `1`, 67
     `\frac{1}{2}`, 69 `-\frac{1}{2}`, 73 `11`, 75 `1`
     (`decimal-or-fraction` or `decimal`), 71 `e^{-32}` under
     `single-power` (`e^{-4^2-4^2}` is `form`). 77 and 85 are the choice
     alone. 77's function falls without bound; a finite limit is what
     "exists" means here, and no $-\infty$ option is offered beside it,
     since both would be right. Limits outside the set (CP 4.6, 4.8, 4.11,
     61, 81, 83, 107, 111) are plain fill-ins. A page takes three or four
     of 63–75, not all, so that the verdict is not one option nearly every
     time (with 77, 85, 87, 89). **An option may not contradict its own
     stem**: a wrong option is possible under the stem as worded, or it
     falls without mathematics (ruling 27).
     - **87 and 89** rest on the unkeyed 86 and 88 (ruling 7): the stem
       carries the paths. 87 is "Find the value the function approaches
       along the path $y=2x.$", keyed `\frac{2}{5}`, then the choice, whose
       stem names the $x$-axis and $y=2x$ but not the values; 89 is the
       same along $y=x^2,$ `\frac{1}{2}`. The path values are computed, not
       printed (Source note).
     - **CP 4.7** ("show that … does not exist") is ruling 13's one choice,
       the limit along $y=k(x-2)+1,$ "Enter it in terms of $k.$",
       `\frac{k}{1+k^{2}}`, no form.
     - **Why a limit fails or a function is discontinuous** (97, 103) is
       ONE `multiplechoice`. 97 is over `the values approach different
       numbers along different paths`, `the values grow without bound`,
       `the limit exists but differs from the function's value`, and keys
       the first ($1$ on $y=0,$ $-1$ on $x=0$). 103's stem says the limit
       does not exist, so its third option is `the values keep oscillating
       between two numbers near $(0,0)$`; it keys the second, and its plot
       stands above it, being what the exercise reads.
     - **79** ("complete the statement") is ONE `multiplechoice`, "every
       open disk centered at $(x_0,y_0)$ contains …" over
       `only points of $R$`, `no points of $R$`,
       `points inside $R$ and points outside $R$`; never below the
       definition in the same group, and its hint does not point at the
       definition (ruling 10).
     - **CP 4.9** is ONE `fillin`, $f(2,-3),$ `3` (its print has a slip:
       the radicand begins 26, not 16). **CP 4.10** is ruling 13's
       `selfcheck`.
     - **Continuity regions**: 91 is ruling 222, `y>-x`, "Enter the
       inequality that describes the region."; the rest are ruling 223. 105
       asks b, c, d, e, f: the circle's name, then
       `x^{2}+y^{2}=9-c^{2}` — a **corrected key**: the source prints
       radius $9-c$ and $x^2+y^2=9-c$ for a radius $\sqrt{9-c^2}$ — then
       `3`, the domain, and the range. 105a, a contour map, is ruling 17.
230. **Partial derivatives** (4.3). Each partial asked is its OWN `fillin`,
     in the source's order, no form (ruling 32), the stem printing the
     function whole and ending "Enter $\frac{\partial z}{\partial x}.$" in
     the source's notation: CP 4.12, 4.13, 4.15, 4.16, 113, 119, 121, 123,
     125, 133b, 133c, 153, 155. Every equivalent is right; the function
     retyped and the other partial are `incorrect`. A key that is one
     constant is `decimal`. **"Using the limit definition"** cannot be
     graded: the source's words stay, the derivative is asked, and the
     footer says the method is not checked. A labelled answer
     (`\frac{\partial z}{\partial x}=…`, `f_x(2,-2)=…`, `z_x=…`) is taken
     and its name is compared with nothing: the right value under another
     partial's name is `correct`, another derivative's value `incorrect`
     (`math.md`, "Notation the grader cannot take yet"). No stem tells the
     learner to leave a label out, and no `accept` is added for one; a
     label that fails is reported as a grader gap.
231. **Partials at a point** (4.3). Values asked together are ONE ordered
     list only where the source gives them in one line of numbers: 127
     `\frac{1}{4},\frac{1}{4}` (`decimal-or-fraction`), 131 `0,0,0`
     (`decimal`), "Enter the values in that order, separated by commas."
     Otherwise one fill-in each: 129 `-\cos(1)` under `exact` ("Enter the
     exact value."), 159 `6` and `4-3\sqrt{3}` (`evaluated-trig
     simplified-radical`), 161 `172.36` and `36.93` (`decimal`, "rounded to
     two decimal places").
232. **Higher partials** (4.3) are one fill-in each, no form. CP 4.17's
     four are THREE: the mixed two are equal, the stem asks
     $\frac{\partial^2f}{\partial x\,\partial y},$ and the footer says the
     fourth equals it. 135 and 143 are one each; 137 is `2` and `4`, two
     fill-ins. 139 asks $f_{xyy}$ alone, `0`: a stem saying the three are
     equal would print the theorem's conclusion.
233. **"Show that … satisfies the equation"** (4.3's 141, 149, 151, CP
     4.18; 4.5's 249) is ruling 108: the derivative the check turns on is
     the fill-in, the equation itself in the stem. 141 asks
     $\frac{\partial^2z}{\partial x^2},$
     `-\frac{1}{2}(e^{y}-e^{-y})\sin x`; 149 $\frac{\partial^2z}{\partial
     y^2},$ `-e^{x}\sin y`; 151 $\frac{\partial^2z}{\partial x^2},$
     `-\frac{1}{c^{2}}e^{-t}\cos(\frac{x}{c})` (a corrected key: the source
     drops the minus sign, and prints it times $c^2$). CP 4.18 has no
     printed solution, and a checkpoint may not stand empty: $u_t$
     `-\frac{25}{8}\sin(\frac{x}{3})\sin(\frac{y}{4})e^{-\frac{25t}{16}}`
     and $u_{xx},$ with coefficient $-\frac{2}{9}$ and the same factors,
     are author keys, each reproduced by script before it is written, then
     the completed check as page text. A page takes two of 141, 149, 151.
234. **Points where both partials vanish** (4.3's 145, 147) are ONE list,
     `answerMode="unordered"`, "Enter the points $(x,y),$ separated by
     commas.": `(\frac{1}{4},\frac{1}{2}),(1,1)` (`decimal-or-fraction`);
     `(0,0),(0,2),(\sqrt{3},-1),(-\sqrt{3},-1)` (`simplified-radical`;
     `(\pm\sqrt{3},-1)` is taken).
235. **The sign of a partial read from a surface** (4.3's 115, 117) is ONE
     `multiplechoice` over `positive`, `negative`, `zero`. The items need
     the figure above them (`CNX_Calc_Figure_14_03_201`, an upward bowl
     over $[-2,2]\times[-2,2]$). Neither keyed item supplies `positive`, so
     an author item does (ruling 10).
236. **A partial estimated from a contour map** (4.3's CP 4.14) is two
     fill-ins: the estimate `-3.146` (`decimal`, "Use the level curves
     $c=-2$ and $c=-3.$ Round to three decimal places.") and the exact
     `-2\sqrt{2}` (`simplified-radical`).
237. **Tangent planes** (4.4's CP 4.19, 171, 173, 175, 177, 179, 181; 4.6's
     303a, 305a) are ruling 190, no form. The surface's equation retyped is
     `incorrect`. A key `z=0` takes `solved:z decimal`. 213 is 173's
     surface, point, and key, and is not asked.
238. **Normal lines** (4.4's 183, 185, 187) are ruling 187's list,
     `answerMode="unordered"`, no form. The pin fixes the direction without
     printing it: "Enter the three equations, separated by commas, with the
     point $P$ at $t=0$ and the coefficient of $t$ in $z$ equal to $-1.$"
     (185 and 187: $1$). Without it the reversed line is right and is
     marked `incorrect`. 4.6's 303b and 305b ask symmetric equations, which
     is ruling 188 (`x-1=y-1=z-1`, `x-1=y=-z`).
239. **Normal and tangent vectors at a point** (4.4). 163's unit normal has
     two right answers: the key is the source's
     `\langle\frac{12}{\sqrt{145}},0,-\frac{1}{\sqrt{145}}\rangle`, its
     negative in `accept`, `exact`. For 165, 167, and 169 any nonzero
     multiple is right, and the section has not defined the gradient, so
     the normal is pinned "Let $F(x,y)$ be the left side. Enter the normal
     vector $\langle F_x(P),F_y(P)\rangle.$": 165 `\langle-3,-3\rangle`,
     167 `\langle-7,17\rangle`, 169 `\langle12,-12,1\rangle` (multiples of
     the source's; Source note). The tangent is pinned by one component:
     165 "whose first component is $1$" `\langle1,-1\rangle`; 167 "… is
     $17$" `\langle17,7\rangle`. 169's tangent vector lies in a whole
     plane, so it asks "The vector $\langle0,1,c\rangle$ is tangent to the
     surface at $P.$ Find $c.$", `12` — a **corrected key**: the source
     offers $\mathbf{j}+12\mathbf{k}$ or $\mathbf{j}-12\mathbf{k},$ and the
     second has dot product $-24$ with the normal.
240. **Differentials** (4.4). A total differential $dz=\ldots dx+\ldots dy$
     is a fill-in the grader reads: a key that is a sum of two
     differentials takes $dx$ and $dy$ as independent letters, so `3xydx`
     is `incorrect` against `2xydx+x^{2}dy`. Key the SUM, never a factored
     writing (`math.md`, the `differential` row). No keyed exercise of the
     section prints one to type, and CP 4.22, authored before the grader
     read one, asks its two numbers only; where a page wants one
     coefficient it asks "Enter the coefficient of $dx$", no form.
     - Numbers: CP 4.22 `0.18` and `0.180682`; 195 `1.185422` and `1.108`;
       199 `0.6449` and `0.65` — two fill-ins each, `decimal`, "Enter
       $\Delta z,$ rounded to …" where the key is rounded. 203 is `0.025`,
       "in ohms, rounded to three decimal places".
     - 197 folds the unkeyed 196's formula (ruling 7): `16`, "in cubic
       centimeters, rounded to the nearest whole number". **Its stem states
       every given the key depends on** — the thickness is "on the side,
       the top, and the bottom" — because one end left out gives 14, which
       the blind solver found as defensible (ruling 116, with its Source
       note).
     - 201 and 205 are `percent`: `13\%`, `0.3\%`, "Enter the answer as a
       percent." (`0.13` and `13` are `form`; `\frac{dV}{V}=13\%` is
       `correct`.)
241. **Differentiability shown** (4.4's CP 4.21, 191, 193). In CP 4.21
     ruling 13's one choice is the error term, "Enter $E(x,y).$",
     `-4(y-2)^{2}`, no form. 191 is "Find the linear approximation at
     $(1,0).$", `x+y`, no form: the print is a sketch, not a proof. 193 is
     a `selfcheck`; its model answer is the source's with one sentence
     added, under a Source note and a `DISCLOSED_DEVIATIONS` line.
242. **4.4's 189** (segment $BC$ in the figure) is ONE `multiplechoice`
     over $f(x_0,y_0),$ $f_x\,dx+f_y\,dy,$ $\Delta z,$ $\Delta z-dz$ — the
     lengths of $CD,$ $BC,$ $AC,$ $AB.$ The art prints $df(x_0,y_0)$
     against that very segment: the brace and its label are left out of the
     item's figure, and the footer says so. It is the only way the item is
     not answered by its picture.
243. **A chain-rule derivative** (4.5) is ruling 32, no form, and the stem
     pins the variables: "Express the answer in terms of $t.$" ("… $u$ and
     $v.$", "… $s$ and $t.$", "… $r$ and $\theta.$"). An answer left in $x$
     and $y$ is `incorrect` by value, so the pin is on every item. One
     fill-in per derivative: CP 4.23, CP 4.24 (`0` under `decimal`, and
     `\frac{-21}{(3\sin(3v)+\cos(3v))^{2}}`), CP 4.25, 215, 217, 219, 221,
     225, 227, 239, 241, 243. 223 `-1` and 225 `1` are `decimal` (the
     unworked chain rule is `form`). 221–225's "using the chain rule and
     direct substitution", and 227's two ways, are one answer asked once.
     239 takes no form: `24t^{13}+18t^{13}` is right under ruling 32.
     - At a point: 229 `\sqrt{2}(\pi-4)` (`evaluated-trig radians exact`,
       ruling 221), 245 `\sqrt{3}e^{\sqrt{3}}` and
       `(2-4\sqrt{3})e^{\sqrt{3}}` (`evaluated-trig exact`), "Enter the
       exact value."
     - 247 is a **corrected key**,
       `(12t^{2}-28t+4)e^{1-t}\cos(4t(1-3t)e^{1-t})`: the source prints two
       of its three terms with the wrong sign, and asks an ordinary
       derivative as a partial. The sign of the cosine's argument does not
       matter, the cosine being even, so the $-4t$ the source prints there
       is no error.
244. **Implicit differentiation by partials** (4.5's CP 4.27, 231, 233,
     235, 237) has no form, any equivalent quotient being right; the stem
     ends "Find $\frac{dy}{dx}.$" and needs ruling 42's "as written" only
     where dividing first changes the expression (231:
     `-\frac{x^3+3}{2x^2y}`, equal on the curve, is `incorrect`). 235 is
     graded at negative ratios too (`-\frac{y^{1/3}}{x^{1/3}}` is
     `correct`). CP 4.27 asks the derivative and the tangent line (ruling
     36); its slope alone, `-\frac{11}{4}`, may be skipped, and the footer
     says so.
245. **A formula in partials** (4.5's CP 4.26, 259) cannot be typed
     usefully: ONE `multiplechoice` among complete formulas — a factor
     missing, the partials of the wrong pair, the
     $\frac{\partial w}{\partial r}$ and $\frac{\partial t}{\partial r}$
     factors swapped. CP 4.26's tree diagram is given on the page after the
     item, not drawn by the learner.
246. **A homogeneous function, and related rates** (4.5). In 249 the degree
     is the choice, "Enter the degree $n.$", `1`, the stem taking $t>0$;
     the verification is not asked (footer). Related rates: 251 `4\pi`, 253
     `\frac{1066\pi}{3}` (`single-term`, "Enter the exact rate in …"), 255
     `12`, 257 `2` (`decimal`), the unit in the pin (ruling 48); 251 names
     no unit, so its pin does not. 255's stem says the dimensions are
     increasing (ruling 116): its key assumes it, and each other choice of
     signs gives another number.
247. **A directional derivative that is a number** (4.6) is
     `simplified-radical` where the key is radical-free below the bar — CP
     4.28 `-94-\frac{525\sqrt{3}}{2}`, 267 `\sqrt{3}`, 297
     `\frac{5\sqrt{2}}{99}`, 307c `2\sqrt{406}` — and `exact` where the
     source leaves a root below or a factored writing is as good: 261
     `-2\sqrt{6}-\sqrt{2}` (`evaluated-trig exact`: `simplified-radical`
     refuses `-\sqrt{2}(2\sqrt{3}+1)`), 265 `\frac{2}{\sqrt{6}}`, 285
     `\frac{3}{\sqrt{11}}`, 301 `\sqrt{\frac{13}{2}}`, 307a
     `\frac{32}{\sqrt{3}}`, each "Enter the exact value." Rationals are
     `decimal-or-fraction` (CP 4.33, 271, 273, 287). An expression in $x$
     and $y$ (CP 4.28, 275, 277, 279) has no form. 261's "limit definition
     only" is ruling 230's. A direction not of unit length says so nowhere
     in the stem — forgetting to divide is the mistake asked for; the hint
     may ask for the vector's length. 283 stands under "find the gradient"
     and keys the directional derivative $-320$: the stem asks what is
     keyed.
248. **A gradient** (4.6) is ruling 178's vector with no form (CP 4.29, CP
     4.32, 309), or its value form at a point (281, 291, 293, 289
     `\langle-4,0\rangle`), "Enter $\nabla f(x,y)$ as a vector." Both
     writings and the labels `\nabla f=`, `\nabla f(x,y)=` are taken; a
     point `(5,4,3)` is `form`. 309 is asked as $\langle u,v\rangle,$ and
     `\langle u,v\rangle=` before the vector is taken as a label.
249. **Directions** (4.6). "The direction of the maximum rate" is any
     positive multiple of the gradient, so one is pinned: CP 4.30, 299, and
     301 say "Enter the direction as a unit vector." —
     `\langle\frac{\sqrt{197}}{197},\frac{14\sqrt{197}}{197}\rangle`,
     `\langle\frac{\sqrt{2}}{2},-\frac{\sqrt{2}}{2}\rangle`,
     `\langle-\frac{3}{\sqrt{13}},-\frac{2}{\sqrt{13}}\rangle`, all
     `exact`. CP 4.30 asks for a unit vector itself; 299 and 301 print an
     unnormalized multiple, so they carry a Source note. 307b is "Enter the
     gradient vector, which gives the direction."
     `\langle38,6,12\rangle`. The rate comes first and the direction
     second, two fill-ins. **CP 4.31's tangent** is "Enter a tangent vector
     with the same length as $\nabla f(1,1).$" `\langle6,-3\rangle`,
     `\langle-6,3\rangle` in `accept`; the gradient is its own item before
     it. 295 is `1.6\times10^{19}` under
     `sig-figs:2 last-digit:0 scientific-notation`, "in scientific
     notation, rounded to two significant figures" (`\sqrt{85}e^{42}` and
     `1.6(10^{19})` are `form`).
250. **Critical points and what they are** (4.7). Where the source keys
     both: ONE `fillin` for the point(s) — "Enter the critical point
     $(x,y).$" or "Enter the critical points $(x,y),$ separated by commas."
     with `answerMode="unordered"` — then, in a `followup` directly after
     it, ONE `multiplechoice` per point, naming the point, over
     `local maximum`, `local minimum`, `saddle point`, `none of these` in
     that order (the set's own instruction offers the fourth). The
     `followup` is needed because a choice that names
     $(\frac{4}{3},\frac{1}{3})$ in the open answers the fill-in; the order
     is always point first, and the right point reveals the choice. **Neither
     the fill-in's stem nor anything above it prints the point.** The
     source's "relative" is written "local" in the options, as the
     section's definitions do.
     - Every point keyed: CP 4.35, 321, 323, 327, 329, 331 (three points),
       333, 335, 337, 339, 341. Point only (311, 313, CP 4.34): the fill-in
       alone. Point and value (315, 317): the point, the choice, then the
       value, `8` and `1`. 321's value $-6$ is not asked.
     - **319 and 325**: every point of both axes is critical and the test
       fails at each — the source calls $(0,0)$ the only critical point,
       and 325 also prints $f_{xx}f_{xy}-(f_{xy})^2$ (Source note). ONE
       `multiplechoice` with no list before it, "Classify the critical
       point $(0,0).$", over the same four options (319 `local minimum`,
       325 `local maximum`), the hint: the second derivative test gives
       $D=0,$ so compare values. `none of these` is wrong there although
       $D=0$: the point is an extremum by the definition. A page takes one
       of the two.
     - 343: three lists by kind would name the class, so it asks "Enter the
       point(s) where $f$ has a local maximum."
       `(\frac{\pi}{2},\frac{\pi}{2}),(\frac{3\pi}{2},\frac{3\pi}{2})` and
       "… a saddle point." `(\pi,\pi)`, `radians single-term`. `[T]` is
       dropped and the plot not asked.
     - Of 319–341 a page takes about six, with all three verdicts. 323 and
       335 are one kind; 145 (4.3) and 339 are one function, not both the
       opener of their page's group.
251. **Extrema on a region, applied problems, and Lagrange multipliers**
     (4.7, 4.8), and what chapter 4's wave ruled.
     - **Values and where they occur** (CP 4.36, 345, 347; CP 4.37, 359,
       361, 363, 365, 367) are ruling 50's fill-ins, the value and its
       point(s) apart, each in the source's words; only what is printed is
       asked. CP 4.36 is `-1`, `(1,0)`, `63`, `(0,3)`. **An `answerDisplay`
       never prints a later fill-in's key**: the value's is `$-1$`, not
       `$f(1,0)=-1$` (gate: the `displayLaterKey` lint, every shelf). The
       source writes 345, 347, and 361 as triples $(x,y,z)$: ask the pair
       $(x,y)$ and the value. Points with radicals are
       `simplified-radical` where so printed (365, unordered; both signs
       together, `(\pm\ldots,\pm\ldots)`, is `incorrect`), `exact` for 367
       `(\frac{2}{\sqrt{11}},\frac{6}{\sqrt{11}},-\frac{2}{\sqrt{11}})` and
       373 `(\frac{1}{\sqrt[3]{2}},-\frac{1}{\sqrt[3]{2}})`. 359's
       `\frac{2\sqrt{3}}{3}` is `exact`: `simplified-radical` refuses
       $\frac{2}{\sqrt{3}}.$
     - **A minimum on a constraint** (CP 4.39, 4.40, 375, 379) is the
       value, then the point where it is printed. CP 4.39 asks only the
       minimum, `-\sqrt{3}`. 377 is the worked example with three variables
       word for word and is not asked (ruling 30).
     - **A nearest point** (349, 353, 383, 389): 349
       `(\sqrt{5},0,0),(-\sqrt{5},0,0)` (unordered, `simplified-radical`),
       353 `(\frac{1}{2},1,\frac{45}{4})`. 353's "Identify the point on the
       plane" is unkeyed ($(\frac{47}{24},\frac{47}{12},\frac{235}{24})$)
       and not asked; the sentence stays and the stem says which point to
       enter.
     - **Dimensions**: 351 is "Enter the two dimensions of the
       cross-section, then the length, in inches" — ordered `18,18,36`; 381
       the volume `4`, then `1,2,2` unordered. A learner types such a list
       as a point too, and the grader reads it: against a key of three
       constants or more, a list in one pair of brackets is graded as the
       list, in the key's order unless `unordered` (against a key of two it
       is `form`, with a message). So no `accept` is needed; the tuples
       351 and 381 carry, `(18,18,36)` and
       `(1,2,2);;(2,1,2);;(2,2,1)`, were written before that change and
       stay, harmless. 355 is keyed `(3,6)`,
       "Enter the values as a point $(x,y).$": it takes `(3,6)`, `3,6`, and
       `x=3,y=6`, where the bare key `3,6` refuses the point.
     - **Rounded and exact**: 357 is `\frac{64000}{\pi}` under
       `single-fraction`, "Enter the exact volume" (`64,000` is taken; the
       unworked `\pi(\frac{40}{\pi})^{2}\cdot40` is `form`, and
       `no-like-terms` would call it `correct`); its decimal is not a
       second item. CP 4.38 is `13890`, "rounded to the nearest whole
       number", then `(5625,5500)`, the stem saying that capital is counted
       in units. **393 is keyed `3365`, the source's own**: the exact
       maximum is 3365.87, and the largest whole number of units a budget
       allows rounds down (`math.md`, "A 'most you can spend' key rounds
       down"); the stem ends "Enter the largest whole number of watches the
       budget allows." Then `(80,60)`. 391 is `\frac{1}{2}`. The contour
       plots of 391 and 393 are not asked (rulings 17, 140).
     - **A word problem's stem states every given its key depends on**
       (ruling 116 extended): the author, the checker, and the parent read
       each applied stem for a quantity or an order of steps the key
       assumes and the stem does not say, and state it in the source's
       terms with a Source note (197, 255, CP 4.38).
     - **Author items**: an author-written choice is dropped where source
       exercises already serve the objective (4.6's hillside item, ruling
       10), and an author-written tangent line follows ruling 36
       (`y=-2x+5`, `slope-intercept-form`).
     - The source's words stay in a stem where a part is not graded ("and
       graph", "and describe", "and plot": rulings 67, 176), and the footer
       says what is not asked.
     - **Surfaces to recognize**: of 4.1's 39, 41, 43, 45, keyed only their
       pictures, a page asks at most two as `space` graph choices (rulings
       196, 204).
252. **The value of a double or triple integral, an area, a volume, a mass,
     an average value, or a probability** (Volume 3, chapter 5; December
     23, 2026) is ONE `fillin` of a number, its form set by the key:

     | Key | Form | Examples |
     |---|---|---|
     | an integer, or a rounded value | `decimal` | 5.1's 1 `27`; 5.2's 83 `-63`; 5.4's 181 `192`, 205 `-0.21431` |
     | a fraction, or a decimal a learner may leave as one (5.1's average depth 1.75, 21.3, 56.5) | `decimal-or-fraction` | 5.1's CP 5.3 `-\frac{1340}{3}`; 5.2's 101 `\frac{464}{4095}`; 5.4's 203 `\frac{113}{450}` |
     | one multiple of $\pi$ or $\pi^2$ | `evaluated-trig radians single-term` | 5.3's 139 `\frac{3367\pi}{18}`, 141 `\frac{35\pi^{2}}{576}`; 5.5's 289 `\frac{243\pi}{32}` |
     | $\pi$ beside a number, a root, or a logarithm | `evaluated-trig radians exact` | 5.1's 27; 5.2's 67 `\frac{1}{6}(8+3\pi)`, 115c `\frac{6\pi-4}{3}`; 5.3's CP 5.21 `8\pi+9\sqrt{3}`, 157, 175; 5.5's 269, 271, 283 |
     | $\pi$ in a denominator | `no-like-terms` | 5.3's 159 `\frac{16}{3\pi}` |
     | $e$, a logarithm, a root, or a sine, cosine, or hyperbolic cosine of a number | `exact` | 5.1's CP 5.4, 15, 17, 19, 23, 25, 29, 31, 33, 37; 5.2's CP 5.12, 93; 5.3's 143, 145, 147, 151, 173; 5.4's 185, 187; 5.6's 299; 5.7's CP 5.47, CP 5.48, 393, 403 |
     | $\pi$ times a power of $e$ | `single-term` | 5.5's 245 `\frac{\pi e^{2}}{6}` |

     An irrational key's stem ends "Enter the exact value." A typed
     integral, whole or half worked, is `form` against every one of these,
     and so is the unworked product `2\pi\cdot4` for `8\pi`; `exact` takes
     an unmultiplied product (`\frac{2\pi}{3}\cdot90\sqrt{90}` for 269). A
     decimal for an exact key is `incorrect`.
     - 67 is `exact`, not ruling 90's `no-like-terms`, which refuses the
       source's own $\frac16(8+3\pi).$ 5.1's 33 is `exact` alone:
       `evaluated-trig` would refuse the $\arctan2$ its key keeps.
     - 5.4's 205 is asked rounded, "Round to five decimal places.": its
       exact value has three unlike terms over 5760 and tests typing.
     - **A rounded key whose exact value ends one place later carries that
       value in `accept`**: 5.4's 233 is `0.313` with `accept="0.3125"`.
       The midpoint sum is exactly $0.3125,$ a tie at the third place, and
       without the `accept` the exact sum is `incorrect`.
     - **An integral is never a key.** Against
       $\int_0^{2\pi}\int_0^2r^3\,dr\,d\theta$ the same integral in the
       other order gave no verdict in 45 seconds.
     - **Corrected keys of the chapter**, each asked with the right value, a
       Source note, and an erratum: 5.3's 143 (the source prints $e^2$ for
       $e$); 5.4's 199 (its bounds of $x$ are printed in the opposite
       order; put in order, the key is `\frac{64}{105}`) and 217 (the
       integrands $e^y$ and $e^z,$ not $e^x$ and $\ln z$); 5.5's CP 5.30
       ($z$ from $0,$ not from $r$) and 287 (the limits of $\varphi$ put in
       order; the key `7.255` stands); 5.6's CP 5.38, CP 5.39, and 323b
       (rulings 268, 269); 5.7's 385 (the source's first form only).
     - **Keyed exercises left unasked**: 5.2's 63 (keyed "Type I but not
       Type II") and 73 (keyed "neither") are wrong by the section's own
       definition, and 5.5's 261 keys $\frac\pi4$ where its words give
       $\frac\pi2$ (errata); 5.2's 65 repeats 75's region and area.
253. **An integral to set up, reorder, permute, or convert, with no value
     printed** (chapter 5) is ruling 59's ONE `multiplechoice` among
     complete integrals, a 2×2 of two mistakes (rulings 74, 145). Every
     option is evaluated by script before it is written, and only the key
     has its value. The two features, the key's first:

     | Exercise | First feature | Second feature |
     |---|---|---|
     | 5.2 CP 5.10 | left bound $-2+\sqrt y$ / $2+\sqrt y$ | lower piece from $x=-2$ / $x=0$ |
     | 5.4 CP 5.24, first ask | $z$ from $-\sqrt{9-x^2-y^2}$ / $0$ | $y$ from $-\sqrt{9-x^2}$ / $0$ |
     | 5.4 CP 5.25 ($dy\,dx\,dz$) | $x$ to $\sqrt{4-z}$ / $2$ | $y$ from $x^2$ / $0$ |
     | 5.4 215 ($dz\,dx\,dy$) | $y^2z^2+1$ / $x^2z^2+1$ | limits of $x$ and $z$ right / exchanged |
     | 5.4 217 ($dx\,dy\,dz$) | $e^y$ / $e^x$ | $y$ from $-z$ / $0$ |
     | 5.4 219 | $y$ from $\sqrt{x^2+z^2}$ / $0$ | $x$ from $-\sqrt{a^2-z^2}$ / $0$ |
     | 5.4 227a | $y$ from $0$ / $-\sqrt{r^2-x^2}$ | $z$ from $0$ / $-\sqrt{r^2-x^2-y^2}$ |
     | 5.5 CP 5.28 | top $4-r\sin\theta$ / $4-r\cos\theta$ | factor $r$ / none |
     | 5.5 CP 5.29 | $z$ from $r$ / $0$ | factor $r$ / none |
     | 5.5 CP 5.30 | $z$ from $0$ / $r$ | factor $r$ / none |
     | 5.5 CP 5.31 | $\varphi$ to $\pi/3$ / $\pi/6$ | $\rho^2\sin\varphi$ / $\rho\sin\varphi$ |
     | 5.5 CP 5.32, cylindrical | $r$ from $1$ / $0$ | factor $r$ / none |
     | 5.5 CP 5.32, spherical | $\rho$ from $\csc\varphi$ / $1$ | $\varphi$ in $[\frac\pi6,\frac{5\pi}6]$ / $[\frac\pi3,\frac{2\pi}3]$ |
     | 5.5 249b | $r$ to $4\sin\theta$ / $4$ | factor $r$ / none |
     | 5.5 285 | $\rho^6\sin\varphi$ / $\rho^4\sin\varphi$ | $\varphi$ to $\pi$ / $\frac\pi2$ |
     | 5.5 291, cylindrical | $r$ from $2$ / $0$ | factor $r$ / none |
     | 5.5 291, spherical | $\rho$ from $2\csc\varphi$ / $2$ | $\varphi$ in $[\frac\pi6,\frac{5\pi}6]$ / $[\frac\pi3,\frac{2\pi}3]$ |
     | 5.7 CP 5.45 | $r^3$ / $r^2$ | $\theta$ to $\frac\pi2$ / $\pi$ |
     | 5.7 CP 5.46 | factor $\frac12$ / $2$ | $v$ from $-u$ / $0$ |

     - **5.5's 267 is no 2×2.** Its value is $0,$ and so is that of any
       option with $\theta$ from $0$ to $\pi.$ The options: $\theta$ in
       $[0,\pi]$ with $r^2$ (key); $[-\frac\pi2,\frac\pi2]$ with $r^2$;
       $[0,\frac\pi2]$ with $r^2$; $[-\frac\pi2,\frac\pi2]$ with $r.$
     - **CP 5.46's wrong factor is $2,$ not $1$**: factor $1$ with $v$ from
       $0$ has the key's own value, $4\ln2.$ Its substitution, $u=x-y$ and
       $v=x+y,$ is the source's answer's and stands in the stem; without it
       no option is determined.
     - One order is asked where the source asks five or two (CP 5.25, 215,
       217, 227b), and CP 5.32's rectangular form is unasked; the footer
       says so, not a hint. CP 5.24 then asks the value, `36\pi`.
     - Ruling 57 bars the integral as a key, and limits typed one by one
       would show the order that is the question.
254. **Order reversal with a value** (5.2's 97 `\frac{1}{3}`, 99 `0`, 101
     `\frac{464}{4095}`; 5.4's 185, 187, 211 `90`) asks the value alone, in
     the form of 252. The stem keeps the order of integration in the
     source's words, and the new limits are the hint's subject; ruling
     253's checkpoints ask the limits themselves. 101's region is read from
     its figure, and its two boundary equations also stand in the stem
     (ruling 116).
255. **A region described by inequalities** — Type I and II, polar,
     cylindrical, spherical, a coordinate box — is ONE `fillin` for EACH
     chained inequality, never one list and never set-builder braces. The
     pin names the variable and, where the bounds are not numbers, their
     variable: "Enter the inequality for $y$ in terms of $x,$ in the form
     $a\le y\le b.$" Form by the bounds:

     | Bounds | Form | Examples |
     |---|---|---|
     | integers | `decimal` | `4\le r\le5`, `0\le x\le2`, `0\le r\le3` |
     | with $\pi$ | `evaluated-trig radians single-term` | `\frac{\pi}{2}\le\theta\le\pi`, `0\le\varphi\le\frac{\pi}{4}` |
     | with a root of a number | `simplified-radical` | 5.3's 125 `0\le r\le\sqrt{2}` |
     | with a variable | `no-like-terms` | `x^{2}\le y\le2x`, `0\le r\le4\sin\theta`, `0\le z\le r\cos\theta+3`, `0\le x\le9-r^{2}`, `0\le\rho\le2\cos\varphi` |

     The grader reads a chain both ways round and in any equal writing of a
     bound (`0\le r\le\frac{\sin\theta}{\cos^2\theta}` for 133's
     `0\le r\le\tan\theta\sec\theta`). `<` for `\le` and an uncombined pair
     (`r\ge4,r\le5`) are `incorrect`, which is why the form of the answer
     is pinned.
     - **A variable bound is never left without a form** (it was, before
       this chapter's checks): with none, `\frac{4x}{2}` and `e^{y+1-1}`
       were `correct`. `no-like-terms` reads each bound by itself and
       answers `form`. Probe an unsimplified bound on every such key.
     - 5.2's CP 5.9 carries `decimal no-like-terms` on
       `1\le x\le e^{y}` and `\ln(y)\le x\le2`, written before the grader
       read an integer bound under `no-like-terms`. It stays there and is
       not copied: beside `0\le\rho\le2\cos\varphi` the pair refuses the
       key itself.
     - 5.2's CP 5.7 is four fill-ins. CP 5.9's stem gives the three
       $y$-intervals and the whole middle piece (Source note) and asks $x$
       on the other two: the middle key, $1\le x\le2,$ is the stem's own
       interval (ruling 33).
     - 5.3's 123, 125, 127, 129, 131, and 133 are two each; 131's $\theta$
       adds "with $0\le\theta\le2\pi$".
     - 5.7's 399 asks the box's intervals of $r$ and $\theta,$
       `0\le r\le3` and `0\le\theta\le\frac{\pi}{2}`; the stem gives $T,$
       which the body prints (ruling 30).
     - **An exercise that asks a region and then its integral keeps one of
       the two where the options print the bounds.** 5.5's 249 asks the
       integral (253) and not the region; 251 asks the region, $\theta$ and
       $z,$ and not the integral, and its $r$ bound is the stem's own
       cylinder. 253a asks $z,$ 277a $\theta,$ 279a $\rho$ and $\varphi$;
       the footer says that only some of the bounds are asked.
     - **255's third coordinate is $x$**: the source writes $z=r\sin\theta$
       and $x=z$ together, one letter for two things. The stem gives the
       axes ("around the $x$-axis, with $y=r\cos\theta$ and
       $z=r\sin\theta$") and asks `0\le x\le9-r^{2}`, with a Source note.
     - **A region item above a figure says "the graph above"** or "the
       figure above", words the context reader reads. 5.3's 129 and 131
       said "the graph … is given above"; both had one stem and one key,
       `3\le r\le5`, so the solve and the ledger saw one item (gate: the
       `sameIdentityItems` lint).
256. **A Riemann sum** from a formula or a table (CP 5.1 `0`; 5.1's 1 `27`,
     3 `0`, 5 `21.3`, 7a `28`, 7b `1.75`, 53 `2.43`) is a `fillin` under
     `decimal`, the stem naming the sample points. An average after a sum
     (7b; 53b `0.61`) is a second `fillin`.
257. **A Riemann sum read from a contour map** is ruling 45's ONE
     `multiplechoice`, "Which value is closest to the estimate?", numbers
     ascending, spaced so that every fair reading gives one option. The
     source keys CP 5.6 "answers may vary", and a checkpoint may not stand
     empty.
     - CP 5.6a: `7`, `43`, `320` (key), `1,900` — the average, the sum
       without $\Delta A,$ the estimate, the sum times the whole area. The
       midpoint readings of the map as drawn are about $4,$ $10.4,$ $16.5,$
       $-2.8,$ $4.8,$ $9.9$: sum $42.8,$ times $\Delta A=7.5,$ $321.$ Any
       estimate from 182 to 1,110 lands on the key. Part b is unasked: its
       options would answer part a.
     - 9a: `0.11` (key), `0.18`, `0.45`, `0.70`. The printed readings give
       $0.112,$ the drawn curves $x^2-y^2=k$ $0.128.$ Part b is unasked for
       the same reason.
258. **The isotherm map** (5.1's 59): the stem prints the four midpoint
     temperatures $71,72,40,43$ and asks the average, `56.5` under
     `decimal`, "in degrees Fahrenheit". The map is omitted, with a Source
     note: a crowded weather map read by eye does not settle a key to a
     tenth.
259. **A function, volume, or limit in letters** (5.1): 49a
     `\frac{1}{2}xy(x^{2}+y^{2})` and 55a `\frac{2}{n+1}+\frac{1}{4}`, no
     form (ruling 32); 49b `\frac{1}{8}`; 55b `\frac{1}{4}`. 49c is 49b's
     number again, since the area is $1,$ and is unasked.
260. **"Show that $0\le\iint\le\frac1{32}$"** (CP 5.2b) is ruling 13's one
     choice, ONE `multiplechoice`, "Between which two numbers does
     $\sin\pi x\cos\pi y$ lie on $R?$": $0$ and $\frac{\sqrt2}2,$ $0$ and
     $\frac12$ (key), $0$ and $1,$ $-1$ and $1.$ The hint names the method
     and never the product that finishes the proof,
     $\frac12\cdot\frac1{16},$ which holds the key; the finishing step
     stands after the item as page text without either number ("Property v
     then finishes the proof: multiply each bound by the area of $R.$").
     CP 5.2a is `26`.
261. **Type I or Type II** (5.2's 71) is ONE `multiplechoice` over ruling
     23's class, `Type I only`, `Type II only`, `both Type I and Type II`,
     `neither`; 71 keys the third. 63 and 73 being unasked (252), an author
     item gives the class another verdict (rulings 8, 10): the region
     between $y=0$ and $y=2+\cos x$ for $0\le x\le2\pi$ is Type I only,
     since a horizontal line at $y=2.5$ meets it in two pieces.
262. **Parts resting on a shown decomposition** (5.2's 87, 89; 5.4's 225).
     The printed equation of part a goes in the stem, part a is unasked
     (ruling 13), and part b is the value: `\frac{2}{3}`, `\frac{7}{3}`,
     `\frac{128}{3}`.
263. **Probability** (5.2). CP 5.16 is `\frac{11}{39}` under
     `decimal-or-fraction`. 119 is `0.45`, "Round to two decimal places.",
     with the exact value in no hint: the source's exact value is wrong
     ($\frac{5}{e^{6/5}}$ for $\frac{5}{2e^{6/5}}$) while its $0.45$ is
     right, and the corrected one is long to type. The densities and the
     two means stay in the stem.
264. **Intersections and area by calculator** (5.2's 117):
     `0,0.865474` under `decimal` with `answerMode="unordered"`, then
     `0.621135`; "Round to six decimal places."
265. **"Verify the identity and choose the easiest way"** (5.3's 145, 147)
     asks the value: `\frac{5}{2}\ln(1+\sqrt{2})`,
     `\frac{1}{6}(2-\sqrt{2})`, both `exact`. The verification is unasked
     (ruling 13), and the footer says so.
     - 145's stem keeps the printed identity. **147's gives its rectangular
       integral only**: the converted side holds both of 133's keys,
       $0\le\theta\le\frac\pi4$ and $0\le r\le\tan\theta\sec\theta.$ An
       identity printed in a stem is read against every region item of the
       page before it stays.
     - **163b**: "inside the double cone and above $z=0$" is unbounded. The
       stem adds "below the vertex of the cone" (ruling 116, Source note),
       which gives the printed `\frac{\pi}{3}`.
266. **"Express $g$ in cylindrical (spherical) coordinates"** (5.5's 253,
     277, 279) is a `fillin` with no form, "Enter $f(r,\theta,z).$" or
     "Enter $f(\rho,\theta,\varphi).$": 253 `\frac{1}{r\cos\theta+3}`, 277
     `\rho\sin\varphi(\cos\theta+\sin\theta)`, 279 `\rho\cos\varphi`. 255's
     $f$ is the stem's choice of axes and is unasked. The typing line of
     ruling 178 stands once on the page.
     - **$\theta$ and $\varphi$ keep the section's meaning throughout.** The
       source's l'Hemisphèric and ellipsoid examples use $\theta$ for the
       angle from the positive $z$-axis; the page exchanges the letters
       back, with one Source note. Ranges, substitution, integrand, and
       order are read again together after such a change.
267. **A key in letters** (5.5's 293, 295): `\frac{64\pi P_{0}}{3}` ("in
     watts, in terms of $P_0$") and `k\pi r^{4}` ("in microcoulombs, in
     terms of $k$ and $r$"), `single-term`.
268. **Masses, moments, and moments of inertia** (5.6). A mass is 252's
     number. The moments of one lamina are ONE ordered list, "Enter $M_x$
     and $M_y,$ in that order, separated by a comma." ("Enter $I_x,$
     $I_y,$ and $I_0,$ in that order, separated by commas."), its form that
     of 252: 309a `\frac{81}{5},\frac{162}{5}`; 311a
     `\frac{216\sqrt{2}}{5},\frac{432\sqrt{2}}{5}` (`exact`); 315a
     `16\pi,8\pi`; 321a `\frac{243}{10},\frac{486}{5},\frac{243}{2}`; 325a
     `88,1560,1648`; 327a and 329a (`evaluated-trig radians single-term`);
     337b `\frac{3\pi}{4},\frac{9}{2},\frac{9}{2}` (`evaluated-trig radians
     exact`). Three fill-ins each would fill the section. CP 5.38 is
     `\frac{64}{35},\frac{64}{15},\frac{128}{21}`, a corrected key.
     - **The pin names the quantities after "Enter", in the KEY'S order.**
       The grader reads the order of the names there: a list typed with its
       names is `correct` in any order, and the right numbers under
       exchanged names, or bare in another order, are `incorrect`.
     - **A named list is probed with its question**, the seventh member of
       a `probe-answer.mjs` case. Without it the tool printed `correct` for
       exchanged names that the page refuses, and that was reported as a
       grader gap (`math.md`, "A list typed with its names").
269. **Radii of gyration** (5.6) are an ordered list under `exact`, never
     `simplified-radical`, "Enter the exact values of $R_x,$ $R_y,$ and
     $R_0,$ in that order, separated by commas.": 321b
     `\frac{3\sqrt{5}}{5},\frac{6\sqrt{5}}{5},3`, 323b, 325b, 327b, 329b,
     331b, CP 5.39. A radius is the root of a quotient, and
     $\sqrt{\frac{88}{76}}$ is right work, which `simplified-radical`
     refuses. CP 5.39's $R_y=\frac{2\sqrt{15}}5$ and
     $R_0=\frac{2\sqrt{42}}7$ are corrected keys, and 323b's $R_x$ and
     $R_y$ are printed under each other's names.
270. **A center of mass or centroid** (5.6) is ruling 77's ONE pair or
     triple, "Enter the center of mass as an ordered pair.": CP 5.35, CP
     5.36, CP 5.37, CP 5.41, 309b, 311b, 313b, 319b
     (`decimal-or-fraction` or `decimal`); 337c
     `(\frac{4}{\pi},\frac{4}{\pi},\frac{2}{3})` (`no-like-terms`). Typed
     labels (`\bar{x}=`, `x_c=`) are read, but the field has no key for a
     bar, so no pin asks for one. A pair typed bare (`\frac35,\frac12`) is
     `form`.
     - CP 5.36 asks the mass `\frac{1}{12}`, the moments
       `\frac{1}{24},\frac{1}{20}` ($M_x$ first), and the center
       `(\frac{3}{5},\frac{1}{2})`.
     - **339's stem states that the center lies in the $xy$-plane** — the
       source asks to show it — and asks the other two coordinates as
       268's list, `\frac{3\sqrt{2}}{2\pi},\frac{3(2-\sqrt{2})}{2\pi}`
       under `exact`. This replaced a triple whose last coordinate, $0,$
       answered the "show". The stem also says "in cylindrical
       coordinates", which the source leaves out.
271. **Moments of inertia in space are about AXES** (5.6's CP 5.42, 349b,
     355, and the body). $\iiint(y^2+z^2)\rho\,dV$ is about the $x$-axis;
     the source says "about the $yz$-plane". Stem and body say axes, with a
     Source note at the definition and at 349 and 355, and a footer clause;
     the keys stand: CP 5.42
     `\frac{99}{35},\frac{36}{7},\frac{243}{35}`, 349b `\frac{16\pi}{7}`,
     355 `0.84`. 355 asks the common value, and "show that they are the
     same" is unasked.
272. **Densities, letters, and an unknown exponent** (5.6). 349a is
     `x^{2}+y^{2}`, no form, "Enter $\rho(x,y,z).$" 343 is `-1` under
     `decimal`, "Enter $n.$" 333 places the cube, $[0,1]\times[0,1]\times[0,1]$
     (ruling 116, Source note), `\frac{1}{3}`.
     - **351 is ONE `multiplechoice`**, not the fill-in first ruled: its
       answer holds $f'(a),$ values of a function the stem leaves unnamed.
       The options are a 2×2 of the factor ($\pi$ / $2\pi$) and the signs
       of $f(0)$ and $f(a)$ (right / exchanged); the key is
       $\pi(f(0)-f(a)+af'(a)).$
273. **The image of the unit square** (5.7's 357, 359). The images of the
     vertices are ONE ordered list of points, "Enter $T(1,0),$ $T(0,1),$
     and $T(1,1),$ in that order, as points separated by commas.": 357
     `(\frac{1}{2},0),(0,\frac{1}{3}),(\frac{1}{2},\frac{1}{3})`
     (`decimal-or-fraction`), 359 `(2,1),(-1,2),(1,3)` (`decimal`). A page
     takes one or two of the set (361 is unasked). The $C^1$ justification
     and the graph are unasked, and so is the image of $G$ in CP 5.43,
     which is unkeyed.
274. **One-to-one or not** (5.7's 363, 365, 367) is ONE `multiplechoice`
     over `one-to-one`, `not one-to-one`, in that order (ruling 23), with
     one hint wording for the set. 365 keys the first, the other two the
     second.
275. **A transformation, its inverse, and an image region** (5.7).
     - $T$ as a formula is a point with no form: 389a `(2u+v,3v)`, 411a
       `(u+3v,2u+7v)`, "Enter $T(u,v)$ as an ordered pair in $u$ and
       $v.$" CP 5.43 asks $T^{-1}(x,y)$ the same way,
       `(\frac{3x-y}{3},\frac{y}{3})`; "show that $T$ is one-to-one" is
       unasked, since the inverse shows it.
     - An inverse the source writes as equations is a labelled list,
       `answerMode="unordered"`, no form, "in the form $u=\ldots,$
       $v=\ldots,$ separated by commas": 369, 371 `u=e^{x},v=e^{y-x}`, 373.
       The same expressions as an ordered pair or triple are in `accept`.
     - A region is the inequality. **375 `u^{2}+v^{2}\le1` and 377
       `u^{2}-v^{2}-w^{2}\le1` carry `no-like-terms`**: under `decimal` the
       substitution left unsimplified,
       `\frac{(au)^2}{a^2}+\frac{(bv)^2}{b^2}\le1`, was `correct`. 377's
       stem gives the condition $w>0.$ 409a
       `x^{2}+y^{2}-4x-2y+1\le0` is `decimal`, and its completed square
       `(x-2)^2+(y-1)^2\le4` is `correct`, being a true description.
     - 411b's vertices, a list in any order, are unasked; the area,
       `\frac{3}{2}`, is asked. 415 says how the curve is continued where
       $x$ or $y$ is negative (Source note); its key is `2177216`.
276. **A Jacobian** (5.7) is a `fillin` keyed with its sign, never the
     absolute value: CP 5.44 and 387 `2` and 381 `-1` under `decimal`, 379
     `\frac{3}{2}` under `decimal-or-fraction`. The stem names the
     determinant's order, "$J(u,v)=\frac{\partial(x,y)}{\partial(u,v)}$",
     and the pin is "Enter $J.$" The labels `J=`, `J(u,v)=`, and the
     $\partial$ quotient are taken; $|J|$ and the inverted quotient
     $\frac{\partial(u,v)}{\partial(x,y)}=$ are `incorrect`.
     - **A Jacobian that an identity simplifies takes a form**: with none,
       the unsimplified sum was `correct`. 383 `2uv` is
       `evaluated-trig no-like-terms`. 385 `\frac{2vw}{u^{2}}` is
       `reduced-fraction`, "Enter $J$ as a single fraction."
     - 403 adds "in the first quadrant" (ruling 116, Source note): the four
       curves also bound a congruent piece in the third.
277. **A vector field as the answer** (Volume 3, chapter 6; December 23,
     2026) is ruling 178's ONE `fillin`, keyed in angle brackets with
     components in the variables and no `answerForm`: "Enter
     $\mathbf{F}(x,y)$ as a vector." One key serves both of the source's
     writings: i, j, k typed bare or bold, a scalar in front, a
     denominator under the whole, and a label are taken. The scalar
     potential, one sign changed, and components exchanged are
     `incorrect`; parentheses are `form`; a unit after the right vector is
     `unit`.

     | Exercise | Key |
     |---|---|
     | 6.1's 15 | `\langle\sin(y),x\cos(y)-\sin(y)\rangle` |
     | 6.1's 17 | `\langle2xy+y,x^2+x+2yz,y^2\rangle` |
     | 6.1's 19 | `\langle\frac{2x}{1+x^2+2y^2},\frac{4y}{1+x^2+2y^2}\rangle` |
     | 6.1's 25 | `\langle y,-x\rangle` |
     | 6.1's 27 | `\langle\frac{-10x}{(x^2+y^2)^{3/2}},\frac{-10y}{(x^2+y^2)^{3/2}}\rangle` |
     | 6.3's 115 | `\langle10x+3y,3x+20y\rangle` |
     | 6.5's 261 | `\langle bz-cy,cx-az,ay-bx\rangle` |

     A value at a point is a number vector under `decimal`: CP 6.1
     `\langle12,-1\rangle`.
278. **A unit vector field** (6.1, 6.6) has roots in its denominators and
     takes no form: 6.1's 21
     `\langle\frac{1-x}{\sqrt{(1-x)^2+y^2}},\frac{-y}{\sqrt{(1-x)^2+y^2}}\rangle`
     and 23
     `\langle\frac{-x}{\sqrt{x^2+y^2}},\frac{-y}{\sqrt{x^2+y^2}}\rangle`;
     6.6's CP 6.57
     `\langle\frac{-y}{\sqrt{1+x^2+y^2}},\frac{-x}{\sqrt{1+x^2+y^2}},\frac{1}{\sqrt{1+x^2+y^2}}\rangle`,
     "Enter the unit normal vector $\mathbf{N}(x,y).$" 23 says only
     "constant length", which fits every positive multiple, so its stem
     adds "Take the constant length to be $1.$"
279. **A potential function** (6.3) is ONE `fillin`, no form, keyed without
     a constant: "Enter the potential function with no constant term."
     `accept` is the key with `+C`; the key plus a number is `incorrect`.

     | Exercise | Key |
     |---|---|
     | CP 6.28 | `e^{x}y^{3}+xy` |
     | CP 6.29 | `4x^{3}+\sin(y)\cos(z)+z` |
     | CP 6.30 | `\frac{G}{\sqrt{x^{2}+y^{2}+z^{2}}}` |
     | 109 | `3x^{2}+5xy+2y^{2}` |
     | 111 | `ye^{x}+x\sin(y)` |
     | 119 | `xye^{z}` |
     | 121 | `z^{2}-z-\frac{x}{y}` |
     | 123 | `x^{2}y+y^{2}z` |

     - A condition such as $f(0,0)=0$ does not pin the constant: CP 6.30
       and 121 are undefined there. `plus-constant` would call the source's
       own printed key `form`.
     - A stream function takes the same pin and `accept`, "Enter the stream
       function with no constant term.": 6.4's CP 6.37 `-x\cos(y)`. The
       body above it states $P=g_y$ and $Q=-g_x$; the opposite convention
       gives the negative.
280. **"Is the field conservative? If so, find a potential function"** is
     rulings 92 and 199's pair: ONE `multiplechoice` over `conservative` and
     `not conservative`, and for a conservative field a `followup` with
     279's fill-in. In 6.3, 109, 111, 119, 121, and 123 are conservative;
     107, 117, and 125 are not. CP 6.31 and 6.5's 257, both
     `conservative`, are the choice alone.
     - **One hint wording serves the class**: "Compare $P_y$ with $Q_x.$"
       in two variables, and the three pairs of partial derivatives in
       three. It names what to compare, never a value. A remark that only
       the fields that are not conservative carried had marked the verdict.
     - 257's domain has a hole, and its hint says that a zero curl does not
       settle it.
281. **Other yes/no and named verdicts** (chapter 6) are ruling 8.
     - Yes/no: 6.1's CP 6.5, CP 6.9, and CP 6.12 `no`; 6.3's CP 6.24 `yes`;
       6.5's CP 6.41 and CP 6.46 `yes`, CP 6.45 and 265 `no`; 6.6's CP 6.50
       `no` (ruling 301).
     - `harmonic` / `not harmonic`: 6.4's CP 6.38 is not, 6.5's 233 is.
     - Named: CP 6.3 over `radial`, `rotational`, `neither` is
       `rotational`; CP 6.33 over `positive`, `negative`, `zero` is
       `negative`; CP 6.17, over the integral along $C$ and the one along
       $-C$, is `$\int_C\mathbf{F}\cdot\mathbf{T}\,ds$`.
     - True/false: 6.1's 3 F; 6.2's 39 T, 41 F, 43 F; 6.3's 99 T, 101 T;
       6.5's 207 F, 209 T, 211 T; 6.6's 269 T, 271 T.
     - 265 is worded "necessarily", so its key is `no`: the source's
       sentence is too strong and is not copied.
     - The members of a class share a hint pattern (6.5's true/false:
       "Compare the statement with the definitions and theorems of this
       section."), so that no hint's length or remark marks a verdict.
282. **Author items of chapter 6** (rulings 8, 10), each checked by script
     and counted in the footer, not described (ruling 84).
     - For a missing verdict: 6.1, is $x^2y$ a potential function for
       $\langle2xy,x^2\rangle$ (`yes`), and "every gradient field has a
       potential function" (`true`); 6.3, "$\langle yz,xz,xy+x\rangle$ is
       conservative" (`false`); 6.4, is $f=xy$ harmonic (`harmonic`); 6.6,
       the part of the plane $z=y$ over the unit square has area 1
       (`false`).
     - For an objective with no keyed exercise: 6.3, one choice of four on
       the curve $\langle t^2-1,t^3-t\rangle,$ $-2\le t\le2$ (`neither
       simple nor closed`); 6.7, two on the curl,
       `\langle-2ty,-z,-3x\rangle` and `5`; 6.8, two on electrostatic
       fields, `20\pi` and `2.259\times10^{8}`.
283. **Orientation is always in the stem when a sign rests on it**, in the
     source's words and beside the ask, and the key carries its sign. The
     hint may say how to fix the normal, never the sign. 6.7's 327, 329, and
     331 say "oriented upward" for the source's "positive orientation".
     - **Where the source is silent, the stem supplies it with a Source
       note** (ruling 116): 6.2's 89, "from left to right" (`-20`); 6.4's
       151, "counterclockwise" (`\pi`); 6.7's 345, "when viewed from the
       origin" (`-\frac{\pi}{4}`), 349, 363, 367, "when viewed from above",
       369, "in the direction of increasing $t$", and CP 6.63 (ruling 301);
       6.8's 415, the normal with positive $x$-component (`72`; the other
       normal gives $-72$). 6.2's 87, from $(0,0)$ to $(1,2),$ is the
       source's own (`-\frac{1}{3}`).
     - **A viewpoint is stated by the viewer's place**, not only by a line
       of sight. The source's CP 6.62 says "clockwise when looking along the
       positive $y$-axis", and a blind solver read it the other way. The
       stem now says "as seen from a point on the negative $y$-axis looking
       in the direction of the positive $y$-axis", key `\pi`.
284. **Show, verify, prove** (chapter 6) is ruling 233: where the argument
     turns on one computation, that computation is a `fillin`.
     - 6.1: CP 6.11 asks $P_y$ (`x`) and $Q_x$ (`-2xy`) for the corrected
       field $xy\,\mathbf{i}-x^2y\,\mathbf{j}.$ 31 asks
       $\mathbf{c}'(t),$ `\langle\cos(t),-\sin(t),e^t\rangle`, a corrected
       key. 29 asks $\mathbf{E}=-\nabla V$ "in terms of $c,$ $x,$ and $y$",
       `\langle\frac{cx}{x^2+y^2},\frac{cy}{x^2+y^2}\rangle`.
     - CP 6.10's gradient is its stem's own field (ruling 33), so it is ONE
       `multiplechoice` over what must be shown, key
       `$\nabla f=\mathbf{v}$`.
     - 6.3's CP 6.27 has a key of words. Its two integrals are asked: the
       segment `\frac{136}{15}`, then the parabola `10`.
     - 6.5's CP 6.44 asks the curl (ruling 297).
     - 6.6's CP 6.52 asks $\lVert\mathbf{r}_u\times\mathbf{r}_v\rVert$ with
       $r>0$ in the stem: `r`, no form, `accept="|r|"`. $-r$ and $r^2$ are
       `incorrect`; $\sqrt{r^2}$ is taken. 325 asks the net outward flux,
       `0`.
285. **The stem never asks for a labelled integral** ("$\int_C\ldots=$") to
     be typed. An integral typed alone is `form`.
286. **Fields to draw** (6.1). An answer that is only a graph is ONE
     `multiplechoice mode="graph"` (147), at most four on the page and two
     in space: CP 6.2, CP 6.6 (in space), CP 6.8, and 11,
     $\langle y,\sin x\rangle.$ 5, 7, 9, and 13 are unasked.
     - **A graph choice's field, curve, or surface appears in no other
       figure on its page.** 7 was asked first; its field is the figure of
       33, and 11 replaced it.
     - The wrong graphs are real mistakes: for 11, the components
       exchanged, the second sign changed, and the first sign changed.
     - An `ariaLabel` describes arrows, never the formula (110). CP 6.2's
       source alt says that the arrows stretch away from the origin; they
       point toward it.
     - Every option in space has one projection, chosen so that every drawn
       direction of every option stands at least 15° from each axis: CP
       6.6's has its $x$-axis at 215° with length 0.4.
287. **Matching a field to its plot** (6.1's 33, 35, 37; ruling 26): the
     field's figure, then ONE `multiplechoice` over the source's list,
     "does the graph above show?" The keys are `$\mathbf{H}$`,
     `$-\mathbf{F}+\mathbf{G}$`, and `$\mathbf{F}+\mathbf{G}$`; the stem
     prints $\mathbf{F},$ $\mathbf{G},$ and $\mathbf{H}.$ They do not count
     against 286's four.
288. **Forces and speeds** (6.1). CP 6.7's units are $10^8$ meters, not
     kilometers (Source note); key
     `\langle-1.49063\times10^{-18},4.96876\times10^{-19},-9.93753\times10^{-19}\rangle`
     under `no-like-terms`, "Enter the vector in newtons, with each
     component rounded to six significant figures." CP 6.4 is `\sqrt{65}`
     under `exact`, "in meters per second". Exercise 1 is ONE
     `multiplechoice`, `vectors`.
     - **A rounded key the source prints is recomputed to one place more
       than it is asked to.** The source had truncated the third component
       ($-9.937527\times10^{-19}$), and the first ruling copied it.
289. **Line integrals, work, flux, circulation, and mass** (6.2) take
     ruling 252's forms.

     | Key | Form | Exercises |
     |---|---|---|
     | integer | `decimal` | CP 6.18 `-26`, CP 6.19 `0`, CP 6.23 `0`, 45 `10`, 49 `8`, 55 `4`, 57 `-1`, 65 `-66`, 69 `2`, 71a `11`, 89 `-20`, 91 `0`, 95 `0` |
     | fraction | `decimal-or-fraction` | CP 6.21 `\frac{3}{2}`, 47 `\frac{8192}{5}`, 59 `\frac{245}{6}`, 61 `\frac{190}{3}`, 71b `\frac{39}{4}`, 77 `6.15`, 87 `-\frac{1}{3}` |
     | one $\pi$ term | `evaluated-trig radians single-term` | CP 6.20 `18\sqrt{2}\pi^2`, CP 6.22 `2\pi`, 51 `\frac{3\pi}{4}`, 53 `\pi`, 67 `-10\pi^2`, 73 `2\pi` |
     | a $\pi$ sum | `evaluated-trig radians exact` | CP 6.14 `2\sqrt{10}\pi+2\sqrt{10}\pi^2` |
     | roots, logarithms | `exact` | CP 6.13 `\sqrt{2}`, CP 6.15 `-\frac{1000\sqrt{30}}{3}`, CP 6.16 `4\sqrt{17}`, 63 `\sqrt{2}\ln(5)`, 75 `\frac{25\sqrt{5}+1}{120}` |
     | rounded | `decimal` | 79 `7.157`, 81 `-1.538`, 83 `-1.133`, 85 `22.857` |
     | letters | `single-term` | 93 `4\pi\rho\sqrt{5}`, 97 `\frac{k}{2}` |

     - A fraction key with no terminating decimal ends its stem "Enter the
       exact value." (ruling 48; 59, 61, 87).
     - CP 6.15 is one item for its two parameterizations. 71c follows from
       a and b and is unasked. 83 and 85 follow 48: the source prints only
       decimals, and `-\frac{17}{15}` is `form`.
     - **A key with a root followed by a factor or a quotient carries a
       typing sentence**, the last of its hint: "After typing a square root,
       press the right-arrow key before typing what follows it." (CP 6.14,
       CP 6.15, CP 6.20, 63, 75). For an exponent it is "After typing an
       exponent, press the right-arrow key before typing what follows it."
       (6.8's 425). The sentence tells how to type, never what, and the
       footer discloses it once. No stem tells a learner to type an
       asterisk.
290. **6.2's 81 keeps the stem's $ds$**: `-1.538`, a corrected key with its
     Source note. The printed $-1.379$ is the integral in $dx.$
291. **Connected, simply connected, simple, closed** (6.3). CP 6.25 is two
     yes/no choices on one figure: connected `yes`, simply connected `no`.
     The figure's hole stands clear of the rim, because the circles that
     touch in the art would make the region simply connected; the footer
     says so. CP 6.24 is `yes`: by the section's definition a curve is
     simple and closed if some parameterization shows it, though
     $0\le t\le6\pi$ goes round three times.
292. **6.3's values.**

     | Form | Exercises |
     |---|---|
     | `decimal` | CP 6.26 `2`, 103 `24`, 113 `32`, 129 `-2`, 133 `7`, 135 `159`, 137 `-1`, 141 `2.9923`, 143 flux `0` |
     | `evaluated-trig radians single-term` | CP 6.32 `-10\pi`, 131 `-8\pi` |
     | `evaluated-trig radians exact` | 105 `e-\frac{3\pi}{2}` |
     | `exact` | 127 `e^{2}+1` |
     | `single-term` | 143 circulation `\pi a^{2}`, asked first |
     | `sig-figs:1 last-digit:0 scientific-notation` | 139 `4\times10^{29}` |

     139's distance is a tenth of the true one; the page keeps the source's
     number and a Source note says so. 137's "show that it is conservative"
     is unasked.
293. **6.3's 125 is `not conservative`**, a corrected verdict with its Source
     note and no `followup`: as printed, $P_y=e^{x^2}$ and
     $Q_x=2xe^{y^2}.$ The printed potential belongs to the unkeyed 118.
294. **6.4's values.**

     | Form | Exercises |
     |---|---|
     | `decimal` | 183 `-3`, 187 `2`, 195 `4`, 199 `4`, 203 `4.7124`, and the zeros 153, 173, 201 |
     | `decimal-or-fraction` | CP 6.34 `\frac{45}{2}`, CP 6.35 `\frac{2}{3}`, 147 `\frac{32}{3}`, 149 `\frac{1}{12}`, 171 `\frac{1}{2}`, 175 `\frac{225}{2}`, 181 `\frac{1}{3}`, 191 `\frac{22}{21}`, 205 `\frac{1}{3}` |
     | `evaluated-trig radians single-term` | CP 6.36 `\frac{3\pi}{2}`, CP 6.39 `105\pi`, 151 `\pi`, 155 `-20\pi`, 157 `8\pi`, 161 `19\pi`, 163 `\frac{3\pi}{8}`, 167 `\frac{9\pi}{8}`, 177 `12\pi`, 179 `2\pi`, 185 `36\pi`, 193 `\frac{15\pi}{4}`, 197 `\pi` |
     | `exact` | 169 `\frac{8\sqrt{3}}{5}` |

     - **Three of six zeros are asked, each for its own reason**: 153 by
       symmetry, 173 from a field undefined at the origin, 201 because
       $P_x+Q_y=0.$ 159, 165, and 189 are unasked.
     - 171 loses the source's "Use $ds=dx+dy$" (Source note): with it the
       signed sum is not $\frac12.$ 193's first component is
       $\cos(x^5)-\frac13y^3,$ its parenthesis moved (Source note).
     - 169's curve is traced clockwise and an area is positive; its hint
       says to check the direction.
295. **A divergence** (6.5) is ONE `fillin` of a scalar, no form; any
     equivalent expression is right, and the labels
     $\operatorname{div}\mathbf{F}=$ and $\nabla\cdot\mathbf{F}=$ are read.
     A vector typed for it is `incorrect`.

     | Exercise | Key |
     |---|---|
     | CP 6.40 | `y-z^2` |
     | 223 | `3yz^2+2y\sin(z)+2xe^{2z}` |
     | 225 | `2x+2y+2z` |
     | 227 | `\frac{1}{\sqrt{x^2+y^2}}` |
     | 229 | `a+b` |
     | 231 | `x+y+z` |
     | 235 | `2z+3x` |
     | 237 | `2x^2+2y^2+2z^2` |
     | 259 | `\cosh(x)+\sinh(y)-xy` |
     | 267 | `-200k(1+2x^2+2y^2+2z^2)e^{-x^2+y^2+z^2}` |

     At a point it takes a number's form: 245 `0` and 249 `0` (`decimal`),
     247 `2-2e^{-6}` (`exact`). 235 and 237 stand in the source under "is it
     harmonic?"; each carries its own ask. 255, the unknown constant, is
     `3` (`decimal`). 223's hint says to put an exponent such as $3x$ in
     parentheses, because a typed `e^2z` closes the exponent after the 2.
296. **A curl** (6.5) is 277's vector, always with THREE components, and
     every curl stem ends "Enter $\operatorname{curl}\mathbf{F}$ as a
     vector."

     | Form | Exercises |
     |---|---|
     | none | 213 `\langle1,x^2,y^2\rangle`, 215 `\langle xz^2-xy^2,x^2y-yz^2,y^2z-x^2z\rangle`, 219 `\langle-y,-z,-x\rangle`, 243 `\langle0,0,\frac{2x}{x^2+y^2}\rangle`, 263 `\langle2a,2b,2c\rangle` |
     | `decimal` | CP 6.43 `\langle-1,0,0\rangle`, 217 `\langle1,1,1\rangle`, 251 `\langle0,1,-3\rangle`, 253 `\langle0,2,-1\rangle` |

     263 says "in terms of $a,$ $b,$ and $c$": the source's $2\omega$ is
     `incorrect`.
297. **A zero curl** (6.5's CP 6.44, 221, 239) is `\langle0,0,0\rangle`
     under `decimal`; `\mathbf{0}` is right and a bare `0` is `form`. The
     stem carries 296's instruction as every curl does; CP 6.44's adds "with
     three components". 241 is unasked: the body's gravitational example
     works it out.
298. **A line keyed as an equation with its value** (6.5's CP 6.42) is `y=1`
     under `solved:y decimal`, "Enter the equation of the line on which
     these points lie." Under `solved:y` alone `y=1+1-1` was `correct`.
299. **A claim true only on some domains takes its domain** (6.5's 209).
     CP 6.44's own field has curl zero and circulation $2\pi.$ The stem adds
     "on a simply connected domain" (Source note); key `true`. 261 and 263
     leave out the source's axis, which contradicts
     $\boldsymbol\omega=\langle a,b,c\rangle$ (Source note).
300. **Surfaces and parameterizations** (6.6).
     - CP 6.47 and CP 6.48 are ONE `multiplechoice` each over complete
       descriptions, name with equation (27): `cylinder $x^2+y^2=4$` and
       `cone $x^2+y^2=z^2$`.
     - **A parameterization to find is pinned to one** (149), "Enter
       $\mathbf{r}(u,v)$ as a vector.": 273 `\langle u,v,2-3u+2v\rangle` and
       275 `\langle u,v,\frac{16-2u+4v}{3}\rangle` with $x=u$ and $y=v;$
       CP 6.49 `\langle u\cos(v),u\sin(v),u\rangle` with $u$ the distance
       from the $z$-axis and $v$ the polar angle; 277
       `\langle3\cos(u),3\sin(u),v\rangle` with $x=3\cos u$ and $z=v.$
     - **An equal writing that the hint leads to goes in `accept`**: 277's
       is `\langle3\cos(u),\sqrt{9-9\cos^2(u)},v\rangle`.
     - 277 then asks $u$'s interval, `0\le u\le\frac{\pi}{2}`
       (`evaluated-trig radians single-term`), "in the form $a\le u\le b.$"
       CP 6.49's is unasked: the source's half-open interval and the closed
       one describe the octant equally well.
301. **CP 6.50 of 6.6 is not smooth**: at $(\frac\pi2,0)$
     $\mathbf{r}_u\times\mathbf{r}_v=\mathbf{0}.$ Key `no`, corrected.
     **6.7's CP 6.63** is $\frac32$ one way round and $-\frac32$ the other:
     its stem says "counterclockwise when viewed from above", key
     `\frac{3}{2}`.
302. **Areas, masses, surface integrals, and fluxes** (6.6).

     | Form | Exercises |
     |---|---|
     | `decimal` | CP 6.54 `24`, CP 6.55 `0`, CP 6.58 `0`, CP 6.59 `400`; rounded: CP 6.51 `43.02`, CP 6.56 `120.640`, 287 `13.0639`, 289 `228.5313`, 293 `0.9617`, 299 `10.1`, 321 `4.57` |
     | `decimal-or-fraction` | 303 `\frac{13}{24}`, 305 `\frac{3}{4}` |
     | `evaluated-trig radians single-term` | CP 6.60 `-\frac{440\pi}{3}`, 279 `28\pi`, 281 `8\pi`, 283 `16\pi`, 285 `\frac{4\pi}{3}`, 295 `\frac{4\pi}{3}`, 297 `\frac{1023\sqrt{2}\pi}{5}`, 315 `\frac{\sqrt{2}\pi}{4}`, 317 `16\pi` |
     | `evaluated-trig radians exact` | CP 6.53 `2\pi(\sqrt{2}+\sinh^{-1}(1))`, whose logarithm writing is taken |
     | `exact` | 291 `3\sqrt{14}`, 313 `171\sqrt{14}` |
     | `single-term`, "in terms of $a$" | 301 `\pi a^3`, 311 `\frac{\pi a^5}{2}`, 319 `\frac{\pi a^7}{192}`, 323 `8\pi a` |

     - CP 6.60's stem supplies the conductivity $k=55$ from the worked
       example. CP 6.56's printed "$38.401\pi$" is itself rounded, so the
       key is the decimal.
     - **A claim of the body that the source has wrong is corrected where
       it stands, with a Source note**: the heat-flow example's total is
       $-1650\pi,$ printed $-110\pi.$ 6.8 has four: the theorem needs
       $\operatorname{div}\mathbf{F}$ continuous, not only $\mathbf{F};$
       $S$ encloses a solid, not a surface; a surface is closed where the
       source leaves the word out; and Gauss' law has its $\varepsilon_0.$
       A wrong power of ten in an example is corrected the same way.
     - "Piecewise smooth" is written without the source's comma ("piecewise,
       smooth"), with a footer clause.
303. **6.6's 307 and 309, an integral to set up** (253), are ONE
     `multiplechoice` each, a 2×2 with every option evaluated.

     | | First feature | Second feature | Values, key first |
     |---|---|---|---|
     | 307 | factor $\frac{\sqrt{17}}4$ / none | $0\le y\le8,$ $0\le z\le6$ / limits exchanged | $-181.42,$ $-176.00,$ $-12.37,$ $-12.00$ |
     | 309 | factor $\sqrt{17}$ / $\frac{\sqrt{17}}4$ | $x$ to $2$ / $8$ | $-181.42,$ $-45.35,$ $7982.33,$ $1995.58$ |
304. **6.7's values.** Exercises that ask "both" the flux of the curl and
     the circulation (327, 329, 331, CP 6.61) are ONE item: the two are
     equal.

     | Form | Exercises |
     |---|---|
     | `decimal` | 353 `-4`, 341 `2.6667`, 363 `84.8230`, and the zeros |
     | `decimal-or-fraction` | CP 6.63 `\frac{3}{2}`, 343 `-\frac{1}{6}` |
     | `evaluated-trig radians single-term` | CP 6.62 `\pi`, 329 `18\pi`, 331 `-8\pi`, 337 `-3\pi`, 345 `-\frac{\pi}{4}`, 347 `3\pi`, 357 `-36\pi`, 367 `2\pi`, 371 `16\sqrt{3}\pi` (corrected) |
     | `single-term` | 327 `\pi a^2`, 349 `2\pi c` |
     | none | 369 `\pi(\cos(\varphi)-\sin(\varphi))`; CP 6.64 `\langle-x,-y,2z\rangle` (corrected), "Enter $\operatorname{curl}\mathbf{E}$ as a vector." |

     - **Zeros.** Eleven keys are 0. Asked: CP 6.61 and 335 (a conservative
       field), 339 (the curl has no component along the normal of the disk
       with the same boundary), 359 (a closed surface), 361 (symmetry), and
       373 (the curl's $\mathbf{k}$-component is zero on $z=3$). A
       checkpoint may stand beside ONE Practice zero that rests on the same
       reason; every other zero kept has its own. 333, 351, 355, 365, and
       375 are unasked. The first ruling kept 375, whose reason is 335's.
     - **Every integral stem on the page carries a form instruction**
       ("Enter the exact value.", a rounding, or the letters), the zeros and
       353 included, so that a zero is not marked by its stem.
305. **6.8's values.**

     | Form | Exercises |
     |---|---|
     | `decimal` | CP 6.66 `30`, 387 `0`, 391 net flux `0`, 401 `20`, 403 `8`, 413 `21`, 415 `72` |
     | `decimal-or-fraction` | 405 `\frac{1}{8}` |
     | `evaluated-trig radians single-term` | CP 6.65 `6\pi`, 377 `24\pi`, 379 `\frac{243\pi}{2}`, 381 `12\pi`, 385 `\frac{4\pi}{3}`, 389 `\frac{384\pi}{5}`, 391 paraboloid `-\pi`, 393 `\frac{2\pi}{3}`, 395 `16\sqrt{6}\pi`, 397 `-\frac{128\pi}{3}`, 399 `-224\pi`, 409 `\frac{4\pi}{15}`, 417 `-\frac{32\pi}{3}`, 421 `\frac{5\pi}{2}`, 423 `\frac{21\pi}{2}` |
     | `exact` | CP 6.67 `9\ln(16)`, 411 `3e-2+\frac{1}{2}\sin(1)`, 425 `e^{-1}-1` |
     | `single-term`, letters named | 383 `\frac{9\pi a^{4}}{2}`, 407 `4\pi a^{4}`, 419 `\pi a^{4}b^{2}` |

     Where the source prints an exact value and a decimal, the exact one is
     the key (48). 391 is two fill-ins, the net flux first. A stem states
     "oriented outward" where the source leaves it to the theorem.
306. **6.8's CP 6.68** gives the four charges, $0.002$ coulomb each, and
     $\varepsilon_0=8.854\times10^{-12};$ key `6.777\times10^{8}` under
     `sig-figs:4 last-digit:0 scientific-notation`, "in volt-meters", "in
     scientific notation, rounded to four significant figures". It is a
     corrected key: the source prints $10^9.$
307. **A general solution with two arbitrary constants** (Volume 3,
     chapter 7: 7.1's CP 7.5 and CP 7.6, 13 to 29; 7.2's CP 7.10, 7.11,
     7.12, 7.14, 55 to 65, 73 to 79) keeps the book's $c_1$ and $c_2$: a
     `fillin` under `general-solution` alone (ruling 107), keyed the source's
     right-hand side with braced subscripts (`c_{1}e^{-2x}+c_{2}xe^{-2x}`,
     `e^{-x/2}(c_{1}\cos\frac{\sqrt{3}x}{2}+c_{2}\sin\frac{\sqrt{3}x}{2})`),
     the stem ending "Enter the general solution as an expression in $x$
     with the arbitrary constants $c_1$ and $c_2.$" — in the equation's own
     variable ($t$ in CP 7.11, 7.12(b), and 7.14(b)) and the key's own names
     ($c_0,$ $c_1$ in 7.4; ruling 325).
     - The two families are compared as sets. `correct`: the names
       exchanged, capitals ($C_1,$ $C_2$), another basis
       ($c_1\cosh 11x+c_2\sinh 11x$ for 19), a rescaled pair, the
       amplitude–phase writing ($c_1\cos(9x-c_2)$ for 21), a typed `y=`; no
       `accept` is needed for a second basis. `form`: other names ($A,$
       $B$), `c1` typed without the underscore (both constants so typed
       in an answer otherwise right is told how to type the subscripts, the
       sentence of every other key, December 28, 2026), one constant or none, a
       proper part ($(c_1+c_2)e^{5x}$), a third constant on a member of the
       family ($c_1+c_2x+c_3$ for 23), and one $x$ left in an answer in
       $t.$ `incorrect`: a wrong family, a third constant on anything else,
       and an answer wholly in $x$ where the equation is in $t.$
     - 11 is unasked (ruling 30): its equation is CP 7.7's, whose answer
       shows both exponentials. 31 keeps its place: CP 7.3 gives the two
       solutions of its equation, and the exercise asks the constants.
     - "What is the general solution" where the stem gives $y_1$ and $y_2$
       (CP 7.5) is the same item; $y_1$ retyped is `form`.
308. **Typing sentences of chapter 7 go by class, never by key.** ONE pair
     ends the hint of every `fillin` of a page that is keyed an expression,
     an equation, or a series in the variable — general solutions,
     initial-value and boundary-value solutions, particular solutions,
     equations of motion, charges, a derivative entered for a "verify", a
     sum of terms, whatever its own key holds (7.1's `4x` and
     `5y''+19y'-4y=0` included): "Type an exponent of more than one
     character in parentheses. When the cursor is still inside an exponent,
     a subscript, a square root, or a fraction and you want to go on, press
     the right-arrow key until it is back on the main line." It serves a
     subscripted constant too; no item carries a separate subscript
     sentence.
     - The pair says what to watch, never how many keys to press. Typed in
       Chrome on all 92 fill-in keys of the chapter
       (`tests/second-order-equations.spec.mjs`), a sentence that counted
       ("after typing any exponent, press the right-arrow key") failed on a
       dozen: a fraction inside a parenthesized exponent needed two arrows
       (`e^(5x/2)→→`; one since the completion audit), and an arrow after a one-digit exponent inside a
       parenthesized denominator leaves the parenthesis and loses what
       follows (`2/(e^6→-…`). The first wordings were ruled from probes and
       a short typing table; the pair was the wave's fourth, and each
       change re-keyed every fill-in of the page, because a fill-in's hint
       is in its identity.
     - A `fillin` keyed a number (a period, a frequency, a rounded value)
       does not carry the pair, except one whose key holds an exponential,
       and then all such on the page alike (7.3's 97,
       `\frac{7e^{-\pi/4}}{6}`, is its page's only one).
     - Why. The field's exponent takes ONE digit and leaves by itself
       (`e^5x` is $e^5x$ and `incorrect`; `e^(5x)` is right), but a LETTER
       exponent stays raised: `e^x-2` typed straight through is $e^{x-2}.$
       And a sentence by key marks the key: the first ruling put the long
       exponent's sentence only on keys with one, and ruling 289's root
       sentence only on keys with a root, so each named which Practice keys
       held an exponential or a root (rulings 280, 281), and a right answer
       in another writing needed the sentence its key lacked. No hint of
       the chapter carries a separate root, exponent, or subscript
       sentence.
     - The sentences tell how to type, never what; the footer discloses
       them once. No stem or hint tells a learner to type an asterisk or
       the underscore by name.
309. **"Classify as linear or nonlinear, and homogeneous or
     nonhomogeneous"** (7.1's CP 7.1, 1, 3, 5) is ONE `multiplechoice` per
     equation over one class in one order — `linear and homogeneous`,
     `linear and nonhomogeneous`, `nonlinear` — the reason unasked (footer).
     The five keys hold all three verdicts, so no author item is needed. The
     source's "homogenous" (1) is spelled right, with its erratum. One hint
     for the Practice class: what to test, never the verdict.
310. **Show, verify, prove, and linear independence** (7.1).
     - CP 7.2 and CP 7.3 ("show that … is a solution") are ruling 108: "Enter
       the derivative $y'$ that you substitute into the left-hand side.",
       `4x`; "Enter the second derivative $y''$ …", `12e^{-2x}+54e^{-3x}`.
     - 7 to 10 (verify, graph, "what do the solutions have in common") and
       the proofs 52 and 53 have no printed answer and are unasked (rulings
       7, 117). Verifying is no objective of 7.1, so ruling 108's two author
       items are not written.
     - CP 7.4 is ONE `multiplechoice` over `linearly independent` and
       `linearly dependent`. Its key is the page's only such verdict, so
       ruling 8's ONE author item supplies the other ($\sin2x$ and
       $\sin x\cos x$), counted in the footer.
311. **Initial-value problems of chapter 7** (7.1's CP 7.7 to 7.9, 31 to 37,
     49, 51; 7.2's 81, 83) are ruling 106 as it stands, "Enter the solution
     as an expression in $x.$" The graph asked beside one (CP 7.8, CP 7.9,
     49(b), 51(b)) is not asked and not drawn; the footer says so.
     - **49 is a corrected key**, `3\cos(8x)-3\sin(8x)`: the source's
       $3\cos(8x)$ has $y'(0)=0$ where the exercise gives $-24.$
     - 51 is keyed with parentheses for the source's square brackets.
     - CP 7.9 is four items: the solution, `te^{-7t}`; the position at
       $t=0.3,$ `0.0367` under `decimal`, "Enter the position in feet. Round
       to four decimal places."; the speed at $t=0.1,$ `0.1490`, "in feet
       per second"; and the direction, ONE `multiplechoice` over `downward`
       and `upward`. The source reads a positive $y$ as below equilibrium
       before 7.3 states that convention, so the stem adds "Take a positive
       position to be below the equilibrium position.", with a Source note
       (ruling 116).
312. **"Solve the boundary-value problem, if possible"** (7.1's 39 to 45) is
     ruling 52 on ruling 109's pattern, because 41 is keyed "No solutions
     exist" and 45 "infinitely many solutions". EVERY exercise of the set
     asks the same `multiplechoice` first — `exactly one solution`,
     `infinitely many solutions`, `no solution`, one hint for all four —
     and then, where there is something to enter, a `followup` with its
     `fillin`.
     - 39 and 43: the solution (ruling 106), keyed the source's right-hand
       side (`\frac{2}{e^{6}-e^{-7}}e^{6x}-\frac{2}{e^{6}-e^{-7}}e^{-7x}`),
       "Enter the solution as an expression in $x,$ with exact
       coefficients."
     - 45: the family, with $C$ — `4\cos(3x)+C\sin(3x)` under
       `general-solution`, "Enter the solutions as an expression in $x$
       with the arbitrary constant $C.$" **A family with one arbitrary
       constant is keyed $C$ whatever the source names it** ($c_2$ here;
       $a_0$ and $c_0$ in 7.4): the grader and the lint take one constant
       as `C` only, the source's name typed is `form` with the sentence
       that asks for $C,$ and the footer says the constant is renamed.
     - 41 has no follow-up.
313. **"Find a differential equation with a general solution that is …"**
     (7.1's 47) is a `fillin` with no form keyed the equation,
     `5y''+19y'-4y=0`, the stem ending "Enter a differential equation of the
     form $ay''+by'+cy=0,$ typing each prime with the apostrophe key." Any
     nonzero multiple and the terms moved across the equals sign are
     `correct`; an expression without `=0`, the characteristic equation, and
     the stem's solution retyped are `incorrect`. So is the Leibniz writing
     ($5\frac{d^2y}{dx^2}+\ldots$), which the grader does not read against a
     primed key: the pin names the primes for that reason. A characteristic
     equation, should an item ask one, is the same shape in $\lambda.$
314. **A general solution with a particular part** (7.2) is ruling 307. A
     particular part that differs from the key's by a solution of the
     complementary equation is `correct`; the complementary solution alone
     is `incorrect`; the stem's $y_p$ retyped (CP 7.10) is `form`.
     - CP 7.10's "verify that the general solution satisfies the equation"
       is unasked (footer).
     - **A logarithm.** CP 7.14 keeps the source's bars
       (`\cos x\ln|\cos x|`, `te^{t}\ln|t|`), and the barless writing goes
       in `accept`: without it a barless response is `incorrect`. 79 states
       $0<x<\pi/2$ and is keyed barless as printed; bars typed there are
       `correct` with no `accept`.
     - "Using either method" (73, 75) and "using variation of parameters"
       (77, 79) ask the general solution; the method is not graded.
315. **"Write the form for the particular solution" and "[T] find a
     particular solution"** (7.2's 67, 69, 71).
     - Part a is ONE `multiplechoice` among four forms in the source's
       letters. A typed form cannot be graded: the letters are arbitrary,
       and $D$ is the derivative's letter on the grader. The wrong forms are
       real mistakes: terms of the polynomial left out, an $x$ factor no
       root calls for, the sine without the cosine, one set of coefficients
       for both. The ledger records that no complementary root makes the
       $x$ factor right.

       | | Key |
       |---|---|
       | 67 | $Ax^2+Bx+C$ |
       | 69 | $(Ax^2+Bx+C)e^{-x}$ |
       | 71 | $(Ax^2+Bx+C)e^x\cos x+(Dx^2+Ex+F)e^x\sin x$ |

     - Part b is a `fillin` on ruling 106's terms, "Enter the particular
       solution of that form as an expression in $x.$" The form holds no
       solution of the complementary equation, so it fixes one function,
       and a response with a complementary solution added is `incorrect`
       by right. The `[T]` is dropped; the coefficients are exact
       fractions.
316. **Cramer's rule for two unknown functions** (7.2's CP 7.13) is ruling
     113: TWO `fillin`s with the whole system in each stem, "Enter $z_1$ as
     an expression in $x.$", `\frac{3x+3}{11x^{2}}`, and $z_2,$
     `\frac{2x+2}{11x}`. A named list would have the learner type a comma
     after a subscript, where the caret stays lowered.
317. **Given $y_p,$ or given $y_1$ and $y_2$** (7.2's 81 to 85). 81 and 83
     ("find the unique solution … where $y_p(x)$ is the particular
     solution") are ruling 311; $y_p$ retyped is `incorrect`.
     - **85, "find a particular solution", is pinned to one** (`run.md` §1
       step 3: a key with many right answers is given one by a pin): a
       `fillin` on ruling 106's terms keyed the source's
       `\frac{1}{2}+\frac{10}{3}x^{2}\ln x`, the stem ending "Enter the
       particular solution that holds no constant multiple of $y_1$ or
       $y_2,$ as an expression in $x.$" The method's own output, with its
       $-\tfrac{10}{9}x^2,$ is `incorrect` by the pin, and the hint says to
       drop any term that is a constant multiple of $y_1$ or $y_2.$
       "Constant" is needed: the key's own $x^2\ln x$ is $y_1$ times a
       function. `\ln|x|` goes in `accept`, the stem's $x>0$
       notwithstanding. The footer discloses the pin.
318. **An equation of motion** (7.3's CP 7.15, 7.17 to 7.20, 87 to 95, 99)
     is a `fillin` with no form on ruling 106's terms, keyed the source's
     right-hand side. Each stem ends with the unit and the direction, which
     the source leaves to the section's text: "Enter the displacement $x(t)$
     in feet, positive below the equilibrium position, as an expression in
     $t.$" (meters where the data are metric). A typed `x(t)=` is taken.
     - Every coefficient and argument is exact. A decimal the source prints
       (`0.1`, `0.6`, `-0.24`, `0.051`, `0.03825`) terminates, and its
       fraction is `correct` beside it; a rounded one typed (`0.038`) is
       `incorrect`. No tolerance and no rounding pin is needed.
     - The amplitude–phase writing of a right answer is `correct` by value.
       The differential equation the source prints before its answer (87,
       89) is unasked.
     - **95 is a corrected key**, both parts. A 1-kg mass that stretches the
       spring 61.25 cm gives $k=16,$ so $x''+8x'+16x=0$ has a repeated root:
       `5e^{-4t}+10te^{-4t}`, and (ruling 321) `critically damped`. The
       source's answer is for a stretch of 6.25 cm with up positive.
     - **99 is a corrected key**,
       `\frac{1}{12}\cos(8\sqrt{2}t)-\frac{2\sqrt{2}}{21}\sin(8\sqrt{2}t)+\frac{8}{21}\sin(4t)`.
       The source's starts at $\tfrac12$ ft where the stem says 1 inch,
       starts with a velocity, and has no term at the forcing frequency.
       The stem says "released from rest", which the source leaves out
       (Source note; rulings 116, 251).
319. **Period, frequency, a time, and a distance** (7.3's CP 7.15, 87, 89,
     91, 97) are `fillin`s with the unit in the pin in words and never
     typed (a typed unit is `unit`), each in the form the standing rulings
     give its key (48, 57, 90).

     | Key | Form | Items |
     |---|---|---|
     | a single multiple of $\pi$ | `evaluated-trig radians single-term` | the periods of 87 `\frac{\pi}{2}` and 91 `\pi`, 91's time `\frac{\pi}{2}` |
     | $\pi$ in the denominator | `exact` | the frequencies: CP 7.15 and 89 `\frac{7}{\pi}`, 87 `\frac{2}{\pi}`, 91 `\frac{1}{\pi}` |
     | an exponential of $\pi$ | `evaluated-trig radians exact` | 97's distance `\frac{7e^{-\pi/4}}{6}` |

     - The pins: "Enter the period in seconds, as an exact value."; "Enter
       the frequency in hertz, as an exact value."; "Enter the exact
       distance from the equilibrium position, in feet." The source's
       unreduced $\tfrac{14}{2\pi}$ is `correct` and its decimal
       `incorrect`. The first ruling put all of these under `exact`, where
       `\frac{2\pi}{4}` and 97's equation of motion with $\pi$ put in and
       nothing evaluated were `correct`; a checker found it.
     - 87 and 91 ask both, period first. 89 asks the frequency alone, as
       its stem does.
     - 91(c), "sketch a graph", is unasked. 91(d)'s block is released AT
       equilibrium, so the stem asks when it first passes through "after it
       is released".
     - 97 is ONE `multiplechoice` over `above` and `below`, then the
       distance.
320. **"Express in the form $A\sin(\omega t+\phi)$"** (7.3's CP 7.16) is
     THREE `fillin`s, not the expression: the source's phase is rounded,
     and a rounded constant inside the sine cannot be compared with the
     exact one. The amplitude, `\sqrt{17}` under `simplified-radical`
     (`\sqrt{1^2+4^2}` is `form`), "Enter the amplitude $A$ as an exact
     value."; the phase, `0.245` under `decimal`, "Enter $\phi$ in radians,
     with $0<\phi<\tfrac{\pi}{2}.$ Round to three decimal places."
     (`\arctan\frac14` is `form`); the frequency, `\frac{2}{\pi}` under
     `exact`, "in hertz, with $t$ in seconds".
321. **"Overdamped, critically damped, or underdamped"** (7.3's 93(b),
     95(b)) is ONE `multiplechoice` over that class in the source's order,
     one hint for both (the sign of $b^2-4mk$). The keys are `underdamped`
     (93) and, corrected, `critically damped` (95). 93(b)'s graph is
     unasked.
322. **Transient and steady-state solutions; charge and current** (7.3's
     CP 7.20, CP 7.21, 101, 103).
     - CP 7.20 is three `fillin`s on ruling 318's terms: the equation of
       motion; "Enter the transient solution — the part of $x(t)$ that
       tends to $0$ — as an expression in $t.$",
       `\frac{1}{2}e^{-2t}\cos(4t)-2e^{-2t}\sin(4t)`; and the steady-state
       solution, "the part of $x(t)$ that remains in the long term",
       `-\frac{1}{2}\cos(4t)+\frac{9}{4}\sin(4t)`. Each pin says which part
       is meant, because here — no damping, a forcing that dies out — the
       transient part is the particular solution and the steady state the
       complementary one, the reverse of the example before it. The two
       hints say to ask of each term whether it tends to $0.$
     - A charge is "Enter the charge $q(t)$ in coulombs as an expression in
       $t.$"; a current, "Enter the current $I(t)$ in amperes …". 103 is
       two `fillin`s, the charge first.
323. **7.3's two Student Projects and four media notes.** The projects
     follow the CNXML table: whole, in place, nothing graded. A `media-2`
     note INSIDE a project (three in the resonance project) is still one
     sentence with its link, where it stands in the project's text. The two
     photographs are omitted and the footer says so.
324. **A power series solution with one arbitrary constant** (7.4's CP
     7.22, 109) is TWO `fillin`s where the source prints a series and its
     closed form, one where it prints the closed form alone (CP 7.22(b)).
     - The series, with the constant set: "Take $a_0=1$ and enter the
       solution as a power series in summation notation.",
       `\sum_{n=0}^{\infty}\frac{(-1)^{n}}{n!}x^{2n}` under `summation`
       (ruling 123). `summation` takes a numeral before the sum, not
       $a_0,$ which is why the constant is set. Another index and the
       powers gathered are `correct`; the closed form is `form`.
     - The closed form is ruling 312's one constant, $C$: `Ce^{-x^{2}}`,
       `C(x+1)^{3}`, `Ce^{x^{2}}` under `general-solution`, "Enter the
       general solution in closed form, as an expression in $x$ with the
       arbitrary constant $C.$"
325. **A power series solution with two arbitrary constants** (7.4's 105 to
     113). 107 is unasked (ruling 30): it is the worked example's own
     equation.
     - 105 is two `fillin`s. "Take $a_0=0$ and $a_1=1$ and enter the
       solution as a power series in summation notation.",
       `-5\sum_{n=1}^{\infty}\frac{(-x/5)^{n}}{n!}` — a corrected key: the
       source prints $+5a_1\sum,$ whose first term is $-a_1x.$ Then the
       closed form, ruling 307 in the source's names:
       `c_{0}+c_{1}e^{-x/5}`, "… in closed form, as an expression in $x$
       with the arbitrary constants $c_0$ and $c_1.$" The source's
       $c_0+5c_1e^{-x/5}$ is the same family and `correct`.
     - 111 is two items, one per series, since a sum of two series cannot
       be typed as one (ruling 134). The even series is a `fillin`, "Take
       $a_0=1$ and $a_1=0$ …", `\sum_{n=0}^{\infty}\frac{x^{2n}}{2^{n}n!}`.
       The odd series, whose coefficient is the open product
       $1\cdot3\cdot5\cdots(2n+1),$ is ONE `multiplechoice` (ruling 135)
       and **its options are ruling 145's 2 by 2**: sign by denominator,
       all four with $x^{2n+1}$ and all meeting $a_0=0,$ $a_1=1.$ The
       equation needs $a_3=\tfrac13$; the wrong options give $-\tfrac13,$
       $\tfrac16,$ and $-\tfrac16$ (ledger). The first ruling's three
       one-feature distractors left the key the option with the commonest
       value of every feature, and one printed the $2^nn!$ of
       the fill-in above it.
     - 113: the power series method gives one constant only — the
       recurrence is $(n-3)(n+1)a_n=0$ — and the source's
       $c_0x^3+\tfrac{c_1}{x}$ is the general solution found another way,
       its second term no power series about $0.$ The key answers another
       question (ruling 116): the item is `Cx^{3}` under
       `general-solution`, "Enter every power series solution $\sum a_nx^n$
       as an expression in $x$ with the arbitrary constant $C.$", with a
       Source note, a footer clause, and an erratum.
326. **A series solution with initial conditions; the Bessel equation**
     (7.4's 115, CP 7.23).
     - 115 is ruling 138 with the source's count: a `fillin` with no form
       keyed the six terms without the ellipsis,
       `1-3x+\frac{2x^{3}}{3!}-\frac{12x^{4}}{4!}+\frac{16x^{6}}{6!}-\frac{120x^{7}}{7!}`,
       "Enter the first six nonzero terms as a sum, without an ellipsis."
       The reduced coefficients are `correct`; four terms or seven are
       `incorrect`.
     - CP 7.23 ("verify that the expression found in the example is a
       solution to the Bessel equation of order 0") is ruling 108: "Take
       $a_0=1.$ Enter the derivative $y'$ that you substitute, as a power
       series in summation notation.",
       `\sum_{k=1}^{\infty}\frac{(-1)^{k}2k}{2^{2k}(k!)^{2}}x^{2k-1}` under
       `summation`. The stem states the example's series; the series
       retyped is `incorrect`.
     - 116 (order 1) has no printed answer and is unasked.
327. **Chapter 7's body text** is corrected where the source has it wrong,
     each correction with a Source note at the place and a footer clause
     (rulings 84, 302), an erratum, and a decision.
     - 7.1: Example 7.1(f)'s standard form reads $8ty''$ (the source prints
       $8t^2y''$); the proof for two linearly dependent functions opens
       "Assume … are linearly dependent" (the source prints "independent",
       then takes constants not both zero); Example 7.6(d)'s characteristic
       equation gains its "$=0$"; Example 7.6's solutions in parts b, c,
       and f are functions of $x,$ as the example asks (the source writes
       $y(t)$); and the key term *linearly independent* gains "not all
       zero", without which no set of functions would qualify.
     - 7.2: in part a of the example on variation of parameters, the labels
       "step 4" and "step 5" follow the strategy, which has four steps.
     - 7.3: in the phase-shift example, part b's $\phi$ is in the second
       quadrant ($c_1=3>0,$ $c_2=-2<0$; the source's fourth-quadrant value
       gives a function that starts at $-3$ where the given one starts at
       $3$). **In the motorcycle example, part b, $x'(0)=-10$**: the wheel
       is measured against the frame, down positive, and at contact the
       frame still falls at 10 ft/sec, so the wheel moves up relative to
       it. Then $c_1=-\tfrac32,$ $c_2=\tfrac{11}{6},$ and
       $x(t)=-\tfrac32e^{-8t}+\tfrac{11}{6}e^{-12t}.$ The source takes
       $x'(0)=10$ and prints $\tfrac72e^{-8t}-\tfrac{19}{6}e^{-12t},$ which
       stretches a spring that a landing compresses; measuring the frame
       instead gives the negative of the corrected function, so neither
       reading saves the print. The graph is drawn from the corrected
       function, with the art's ticks; the source's curve fits neither
       equation. A checker found it, the parent recomputed it, and the
       re-checker derived it again from the CNXML before reading either.
     - 7.4: in the example's part b the formula for $a_{2k}$ holds for
       $k\ge1$ and the first sum begins there (the source's constant term
       is $a_0+1$); the source's "step 3" at $a_2$ is step 5 of the
       strategy, and its "step 5" after it reads "step 5 continued"; the
       analysis of part a names the constants $c_0$ and $c_1,$ as the
       solution does.
     - **A corrected step label takes a Source note and a footer clause**
       (ruling 84); moved or dropped punctuation takes the clause alone
       (ruling 46: a period moved to the end of a list, the period after
       the vertical dots that end a list).
     - The two tables (7.1's roots and general solutions; 7.2's "Key Forms
       for the Method of Undetermined Coefficients", ten rows) are Markdown
       tables, every cell as printed; 7.2's title is a bold line above its
       table, which the end-matter lint lets by ("Gates"). The class-less notes and the four
       `problem-solving` notes follow the CNXML table as it stands.

328. **A Knowledge Check's typing line** (Volume 3's two checks, December
     23, 2026). A check has no hints, so ruling 308's pair stands ONCE, in
     italics, under the page's callout: "*Typing an answer: type an
     exponent of more than one character in parentheses. When the cursor is
     still inside an exponent, a subscript, a square root, or a fraction
     and you want to go on, press the right-arrow key until it is back on
     the main line.*" All six calculus checks carry it. Ruling 178's vector
     line and a line for a subscripted or Greek letter stand once each,
     above the page's first item that needs them; a later block does not
     repeat one.
329. **A check's footer names the kind of exercise it splits, not the one**,
     where naming it would decide an option: "the exercises that classify
     a differential equation … its characteristic equation, where the
     source's instruction calls for one", never the equation that has one
     (`kc-run.md` §2).
330. **An exercise whose integral needs a method the volume has not taught**
     gives the antiderivative in its stem: "You may use the fact that an
     antiderivative of $xe^x$ is $xe^x-e^x.$" (Volume 1's 6.5 and 6.6, whose
     hints named integration by parts, a Volume 2 method; the completion
     audit, December 23, 2026). The hint then says what to integrate and
     divide. A footer clause says so, true in both volumes of a shared page.
331. **A distance or an amount that comes through a rounded time** says "Use
     the unrounded time" beside its rounding (3.4's archer and projectile,
     Volume 3): rounding the time first moves the second decimal.
332. **An interpretation is asked of the times that were computed**, not of
     the stretch between them (Volume 1's 3.4: $N''$ changes sign at 17.3
     hours, between the sampled 10 and 20).

## Figures

- A shaded area — under a curve, a Riemann rectangle, between two curves —
  is the engine's `areas` primitive (`math.md`, "Static figures"), with the
  bounding curve and verticals stroked by the author. Shade exactly what the
  source shades; Riemann rectangles are drawn at the source's count and
  endpoints.
- A shaded area's edge is never a fitted curve. `areas` takes a `circle`
  (with `arc`), a vertical `hyperbola` (with `branch`), and a `polyline`
  (the same `through` as the stroked entry) beside the function families
  (`math.md`, "Static figures", the `areas` paragraph; 5.2's Figures 5.16
  and 5.24(b), 5.3's Figure 5.29).
- A direction field (Volume 2, chapter 4) is the engine's `slopeField`
  primitive (`math.md`, "Static figures", the `slopeField` paragraphs), its
  `f` the right-hand side the text states, its lattice and stroke length
  the art's, with `"arrows": true` where the art draws arrows. A solution
  curve on a field is that entry's own `solutions` — `{"through":[x0,y0]}`,
  integrated by the engine from the same `f` — never a fitted curve, a
  `curves` kind, or a `polyline` sampled by script; an equilibrium solution
  is a horizontal `lines` entry. The art sets some exercise fields' arrows
  with their tails on the lattice points; the engine centres every stroke
  on its point, and that is left.
- A curve $y=f(x)$ no family draws — a solution that is a quotient of
  exponentials (Volume 2's Figure 4.15), a logistic curve with a negative
  shape (Figure 4.22) — is a `functions` entry, `{"f":"…"}` with the
  formula the text states (`math.md`, "Static figures", the `functions`
  paragraph), never a sampled polyline; `from`/`to` end it where the art
  ends it.
- A subscripted name in a figure — $a_{\mathbf N},$ $a_{\mathbf T},$ $v_y,$
  $V_{0x}$ — is one label with the mark `_{…}` (`"a_{N}"`, `"V_x = V_{0x}"`;
  a bold subscript `"a_{\\mathbf{T}}"`), never a second `texts` entry
  set down and right by pixels: the `figure-split-subscript` lint refuses
  the pair. A vector's name beside its arrow ($\mathbf T,$ $\mathbf N,$
  $\mathbf r$) is a `texts` entry with `"bold": true`, in a graph as in a
  `space` figure (`math.md`, "Subscripts, superscripts, and bold in a
  label"; Volume 3, 3.3 and 3.4).
- Axes and ticks as the art has them: `"xAxis":false` / `"yAxis":false`
  leaves out an axis whose zero line is outside the window (5.2's Figures
  5.23(b) and 5.24(b)), and `"xBareTicks"` / `"yBareTicks"` draw a regular
  tick without its digit (`math.md`, graph-core tick rules 6 and 7). An
  axis the art dashes inside a solid is `"xAxisDashed"` / `"yAxisDashed"`,
  a list of `[from, to]` spans (rule 8). A
  window is never trimmed to lose a digit, and a tick the art draws
  unnumbered is drawn unnumbered. The engine does not print the origin's
  "0" where an axis would strike it: a `yMarks` "0" the axis runs through
  is left out, or the window starts at the axis as the art's does.
- Schematic art that contradicts the function the text states (5.1's
  Figures 5.8 to 5.13, rectangles not drawn to $f(x)=(x-1)^3+4$) is drawn
  from the stated function where no key reads the figure, and the footer
  says so — unlike a graph an item reads, which is drawn from the art
  (below).
- A `texts` entry is anchored at its start, not its centre: its `at` is
  where the label begins.
- A named position on an axis — $a,$ $L,$ $f(a),$ $L+\varepsilon$ — is an
  `xMarks`/`yMarks` entry (`math.md`, "Static figures", tick rule 5): the
  engine draws the tick and sets the letter in the digit row, so the letter is
  never a `texts` entry beside a bare axis. Where the source also numbers that
  axis, a mark may not stand on a numbered digit.
- A solid of revolution that the source sets on numbered axes (6.2) may be
  a `kind="graph"` panel — the reflected curves, ellipse ends (`circles`
  with `rx`, `ry`, the back half dashed), `areas` bounded by ellipse
  halves — so the art's ticks are the engine's own; each end ellipse is
  fitted to the art's width and each dashed axis span is measured from the
  art to the ellipse it meets. A solid without axes is `kind="figure"`.
  Each end is fitted separately — the art draws a base fatter than a top
  rim (6.3: a base's front depth about half its radius, a top rim's a
  quarter or less) — and an axis seen through an open top is solid down
  to the FRONT edge of the rim and dashed only below it. A curve drawn in
  an opening starts clear of the inner front rim and ends where the art
  ends it. A full ellipse may be written `"from":0,"to":360`; the engine
  draws the whole turn.
- A figure in space — axes in three dimensions, a point with its drops, a
  vector, a box, a plane, a line, a sphere, a cylinder, a quadric surface, a
  cylindrical or spherical coordinate diagram — is a `kind="space"` figure
  (`math.md`, "Static figures", the `space` paragraphs), never edges sampled
  by script into a `kind="figure"` drawing (finished pages drawn that way
  stand as they are). Its `projection` is fitted to the art — each axis's
  screen direction and unit length measured from the image's origin and
  ticks, or `azimuth`/`elevation` where a sphere must be round — and every
  surface is written with the constants its equation states (`quadrics`), a
  surface with no quadric form as a `surfaces` entry on its formulas. The
  engine cuts hidden lines itself; say `dashed`, `hidden`, or `opaque` on an
  object only where the art differs. Silhouette, which strokes are solid,
  dashed or absent, tick digits, and every label must agree with the art,
  set side by side, before it is accepted; the art's colour gradients and
  perspective are not reproduced. What the primitive cannot draw (the list
  closing those paragraphs) is reported, not improvised from `polylines`.
- A hyperbolic or inverse hyperbolic curve (6.9; 1.5) has no engine kind:
  it is a `polylines` entry sampled by script from the exact formula at
  a step of 0.025 or finer, and along $y$ from the inverse relation where
  the curve is steep (a vertical tangent, an asymptote), every sample
  outside the window dropped; the script is in the ledger. A tick digit
  the art prints on such a curve is moved clear with `yTickOffset`.
- A "generic" curve is fitted to a formula (`math.md`); a fitted piece may
  not show a plateau, kink, or crossing the source art lacks, at its tips
  included — check the slope at both ends of the drawn interval.
- An angle arc is a solid circular arc of the radius the source draws; two
  marked intervals the source draws unequal are drawn unequal, unless one
  letter names both (2.5's $\varepsilon$ and $\delta$ bands): then they are
  drawn equal.
- A mapping diagram (sets as boxes or rounded boxes, arrows between
  elements) is a `kind="figure"` drawing with the source's shapes: a
  rounded corner or an oval is a closed polyline sampled from its equation
  (120 points or more), a curved arrow a sampled circular arc.
- A source axis title is kept (flat text beside the axis where the engine
  cannot rotate it), and the source's unnumbered tick marks are bare
  `xMarks`/`yMarks`, or `xBareTicks`/`yBareTicks` where they fall on the
  axis's regular step.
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
- Art with two bare axis lines and no numbers (6.6's Skywalk) is a
  `kind="figure"` drawing, its axes plain segments with arrowheads only
  where the art has them and broken where the art sets a label on them: a
  graph panel cannot leave out an axis that lies inside its window, and
  would add arrowheads and digits the art lacks. A panel on numbered axes
  draws arrowheads at both ends of each axis; that is the engine's, and
  is left.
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
- **Source art whose axes are wrong is redrawn right.** Art with the letters
  $x$ and $y$ interchanged, or on left-handed axes, is drawn on
  right-handed axes from the function the text states, with a Source note
  and an erratum (Volume 3's 4.6, `CNX_Calc_Figure_14_06_006`, relettered
  after its box corners were measured; 4.1's $\sin x\cos y$ and
  $x^2\sin y$, which have the footer clause and the erratum). Which of the two it is, is settled by measuring the art, not by
  eye: 4.1's first check took interchanged letters for a left-handed frame.
- **A surface is drawn from the function the text states, never fitted to
  art that contradicts it**, and a tangent plane carries its honest formula.
  A surface the source gives no formula for is fitted to the art's pixels,
  the measurements in the ledger, and the footer says so. A figure an item
  reads is fitted first and most carefully (4.4's 189: a segment ratio of
  0.38 against the art's 1.76 came back from the check). A picture fault is
  reported to the engine, never drawn around: no dip in a plane, no
  polygon edge drawn again as segments, no surface lowered to meet the art.
- **What a `surfaces` figure weighs.** It stays under about 200 KB of SVG:
  lower `samples` and `mesh` until the picture just holds beside the art
  (4.1: 593 KB to 159 KB; the final figure, reparametrized to lose its
  stray strokes, is 272 KB). A function undefined at a point takes odd
  `samples` and `mesh`, so that no grid line meets the point (4.2).
- The unnumbered minor ticks the art draws on a box frame are drawn bare, or
  the footer says they are left out. An exponent after an italic letter in a
  label is `^{2}` or `²`; both clear the letter. `space` ticks of 1,000 or
  more are grouped by the engine.
- A closed outline in a `kind="figure"` drawing is a `polygons` entry: a
  `polylines` key there is ignored without a message. In a `surfaces`
  formula a product directly after an exponent needs `*` (`u^2*cos(2v)`).
- **A contour map needs no primitive of its own where every level curve is a
  conic, a `functions` entry, or a `parametric`** (all of chapter 4's):
  circles and ellipses, `hyperbolas` for $x^2-y^2=c,$ a tilted ellipse as a
  `parametric` after completing squares, a Cobb-Douglas curve as
  `(c/x^0.4)^(1/0.6)`. Never sampled, never fitted by eye. A gradient or
  tangent vector on one is a `segments` entry with `"arrows":"end"`, its
  components computed.
- **A map that an item reads and no formula gives is fitted to the art's
  ink** (5.1's CP 5.6), each curve a `parametric` of its own, the greatest
  deviation in the ledger (0.05 unit there), and the key is read again off
  the page's own figure. Its curves take `"light": true` (330 KB to 15 KB),
  and a level's number that the art prints on its curve is a `texts` entry
  with `"knockout": true` (`math.md`, "Static figures").
- **A fit keeps its coefficients at full precision and is measured against
  the art along its whole length**, corners included. 5.2's first Type II
  panel had its coefficients cut to four decimals, and one corner stood
  0.43 unit from the art; refitted, the greatest error is 0.028. A fit of
  high degree is read for a turn the art lacks near each end.
- **A figure drawn differently from its art says so.** A corrected drawing
  has a footer clause and an erratum, and a Source note under it where its
  mathematics or a label changed (5.7's Figures 002, 005, 009, 012, and 013;
  5.3's Figure 008, whose curve of intersection has the footer clause).
- **Solution art is not page art**: a drawing that exists only in an
  exercise's solution is not put on the page (5.4's 213).
- **Axes and ticks of a `space` figure follow the art.** An axis the art
  draws solid through a solid takes `"hidden":"show"`, and so do ticks
  behind a face, which are dropped otherwise (5.5's Figure 011). No tick
  stands beside an arrowhead, and the art's bare tick on a negative stub is
  kept. An art that is an open wireframe is not tinted (5.3's cone).
- **A variable in a label is italic and its parentheses are upright**, as
  the text sets them, Greek included. `"italic": true` on the entry does
  this for the whole of `(x, y)`: since December 23, 2026 only the letters
  of such a label slant. A label that mixes words and variables stays
  upright, with `\mathit` on each variable and no digit or bracket inside
  the mark (`math.md`, "Static figures"). So does a label whose entry takes no
  `italic` key: a graph's point, line, or segment, an edge label, a caption. A
  vector's name is bold (gate: the `figure-upright-variable` lint, an error
  on the three volumes since December 23, 2026).
- **A figure differs from its art only where a rule or the engine requires
  it, and the footer names the reason** (chapter 6; the most frequent
  finding of both its waves). Not dropped: an origin dot, axis numbers,
  ticks, a drawn label, a pointer from a label. Not added: dots or
  arrowheads the art lacks. Not changed: the viewpoint and the number of
  arrows. A mirrored or relabelled figure has a Source note under it.
- **A field's arrows** (`vectorField`; `math.md`, "Static figures"): no
  arrow stands on a drawn curve, a side, an axis, or a box edge, where it
  reads as a second direction head; the lattice is shifted half a step.
  None is shorter than its head, no two cross, and none stand closer than
  about 10 px. In space every drawn direction is at least 15° from every
  axis.
- **A tick's number moved clear of a curve still reads at its own tick.**
  `yTickSides` sets a number below or above its tick, and where the ticks
  are close it then stands nearer the next one: on 7.1's first graph (Volume
  3) "−0.2" stood beside the −0.4 tick. Render it and measure; a taller
  `yUnit`, or `yMarks` with `"side"`, keeps each number level with its
  tick, and the footer says which numbers moved. A figure redrawn from a
  corrected equation keeps the art's tick steps on both axes (7.3's
  motorcycle graph).

## Gates

- Two graded items of one page with one ledger identity are an error on
  every shelf (gate: the `sameIdentityItems` lint; December 23, 2026): the
  blind solve and the ledger would see one of them. The stems differ, or
  each binds its own figure (ruling 255).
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
- A stem that declares a summation index over a range ("$4+3i$ for
  $i=1,2,\ldots,100$", "for $i=1$ to $n$", a `\sum_{i=…}`) is not read as
  a re-expression of its key: the engine would take that $i$ for the
  imaginary unit (gate: `verify:answers`, December 20, 2026).
- A Source note or a footer that prints a key is an error on every book
  (ruling 66; gate: the key-print lint, which reads a note in any form).
- A Source note is written `*Source note:* The …`, never whole in italics
  (6.3 had eight; gate: `tools/lint/source-note-form.mjs`, on for every page
  of every book).
- An `answerDisplay` that prints a later fill-in's key in the same run is an
  error on every shelf (gate: `displayLaterKey`; `authoring-playbook.md`
  §3). A key of one or two characters is not read: check those by eye.
- The consecutive-questions lint reads a shared stem that ends inside math
  ("on the domain defined by $0\le x\le2$ and $-1\le y\le3.$", 4.7's
  Checkpoint 4.36), so the source's words are not cut to satisfy it.
- A `general-solution` stem that does not name its key's variable and
  constants is an error (gate: `solutionPin`, in `lints.mjs` from the
  grader's reading of the key; ruling 107, December 23, 2026). The opening
  words are not read.
- The end-matter lint, which refuses a bold `**Key …**` paragraph in place
  of a `## Key …` heading, lets by a bold line that is a whole paragraph
  with a table directly under it: a table's own title (7.2's "Key Forms for
  the Method of Undetermined Coefficients"; December 23, 2026).
