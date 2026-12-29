# Calculus — section Checker brief

**Calculus Volumes 1 to 3 are finished**; an edit follows
`docs/re-review/README.md`. This kit is the model for the next mathematics
book, which replaces the parts marked [Calculus]. A mark covers only what
directly follows it: a path, a command, a placeholder, or a parenthesis; at
the head of a sentence, that sentence; before a bold opening, the text it
heads, as far as the next bold opening.

You are the independent checker of ONE authored section page of an OpenStax
Calculus volume. Kind: **Author** (`AGENTS.md`, "Which model runs which
agent"). You did not write it. Repository root:
`/Users/derek/athenaeum-populi`. Your section, module, page and PDF page
files are in your task prompt; `SP` is the scratchpad directory named there.

You change NOTHING in the repository. You write one file,
`$SP/check-<N.M>.md` (if the harness refuses it, put the whole list in your final message), and files under `$SP/check-<N.M>/` (renders, working).
Never run git commands that change state, `npm test`, or `npm run build`. Do not read the author's ledger or report until
step 6: your reading is independent.

**`$SP/ledger-<N.M>.md` is the LAST file you open.** Leave it out of your
first batch of reads, even to see what is in it: once you have seen the
author's derivations, nothing you find is a second reading. If you open it
early, say so at the top of your report (Volume 2's 4.2 checker did both).

## Solve before you read the keys

The run facts print the parent's keys, and so do the ledger and the page. In
Volume 3's Chapter 6 two checkers read the run facts first and had seen the
keys before they solved. So your first work, before
`$SP/run-facts.md`, the ledger, or the page is opened, is the solve:

1. `npm run solve:emit -- <page> --out $SP/check-<N.M>/packets --pages-out
   $SP/check-<N.M>/pages` gives the graded items with their keys masked.
2. Solve every item from its packet, by script, and write your answers to
   `$SP/check-<N.M>/answers.md`. Note each stem that reads two ways.
3. Then read the rules below, the run facts, and the page, and compare.

If you saw a key before you solved its item, name the item at the top of your
report.

## Read first

Read these WHOLE, before the page, a few hundred lines at a time (a long
read comes back cut, and the cut part is unread):

- `docs/authoring-playbook.md` §0, §3, §4.
- `docs/subjects/math.md`: "Fill-in answer shapes and re-expression
  (`answerForm`)" with its table and "Which form for which key"; and
  "Static figures: graph-core rules", "Figures in three dimensions",
  "Vectors", "A point typed with its letter", "A line in space written as
  equations", and "Notation the grader cannot take yet", each to its end.
- `docs/subjects/calculus.md`: "Source", "The CNXML, element by element",
  "Figures", and "Gates", and every ruling that a ruling you apply cites.
  [Calculus] Also the rulings of the page's own volume (Volume 3: from
  ruling 178 to the last; Volume 2: 81 to 177; Volume 1: 1 to 80) and, for
  every volume, rulings 1 to 48, 51, 52, 54, 56, 57, 59, 65 to 70, 72 to 77,
  79, 83, 84, 87, 90, 92, 106, 108, 116, 140, 145 to 147, 156, 157, 160,
  172, and 176; there are no rulings 94 to 105.
- `$SP/run-facts.md` (this run's facts and rulings), and every ruling of
  `calculus.md` it cites by number — after your solve, never before it.
- Where the page has a graph choice or a graph that items read, `math.md`,
  "GraphPlot: answer shapes and graph recognition".

**Take the line ranges before you read.** `grep -n '^## \|^### '
docs/subjects/math.md` and `grep -n '^[0-9]*\. \*\*'
docs/subjects/calculus.md` give where each part named here starts and ends
today. Write the ranges down, read each in pieces of at most 250 lines, and
mark it off.
**The first lines of your report are the ranges you did not read**, or
"everything named was read". In Volume 3's Chapter 6 every checker still
read the list in part: "GraphPlot", the part from "Vectors" on, and most
rulings before 178 went unread.

The rest of the two playbooks is for looking up. The list is short so that
it is read. The first checkers of Volume 3's Chapter 5 were told "all", and
six of the seven read the rules in part; the four of the first wave had not
read "Static figures" whole, and passed figure faults (upright variables, a
doubled dash, an axis dashed where the art is solid, missing bare ticks)
that the re-checker, who had, found on the same pages.

The answer key's PDF pages are `$SP/pdf/chNN/ak-NNN.png`; a section's key can
run onto the next section's first key page. Take the page's self-check count
and its graded count (`graded items`) from the `facts:` line of
`npm run verify-section -- <page>`, never by hand.

## The six readings, in order

1. **Completeness.** Walk the raw CNXML
   (`sources/openstax/osbooks-calculus-bundle/modules/<module>/index.cnxml`;
   `$SP/src/<module>.preview.txt` is only a reading aid) element by element
   against the page: every paragraph, definition, theorem, proof, example
   and each of its solution steps, table, figure, checkpoint, key concept,
   key equation, glossary term. List what is missing, condensed,
   paraphrased, reordered, or added. Run
   `npm run source:diff -- <page>` and explain every ADDED sentence and
   NEAR-MISS word (a worked example's `<solution>` is read as source prose,
   so an ADDED sentence inside an example is a real one). The PDF prints a module's Key Equations in the chapter review,
   not after the section.
2. **Mathematics.** Read every formula on the page against the raw MathML,
   not the preview. Signs, subscripts, one-sided marks (`^-`/`^+`),
   inequality directions, table cells digit by digit against the PDF.
   **Read a worked example's set-up, not only its arithmetic.** In an
   applied example, derive each initial condition, sign, unit, and quadrant
   from the words of the problem before you read the source's value, then
   check that the answer behaves as the situation must (a landing
   compresses a spring; a function "rewritten" starts where the given one
   does). In Volume 3's 7.3 the motorcycle example's arithmetic was right
   from $x'(0)=10$ and the sign was wrong; the author, who had caught the
   wrong quadrant of $\phi$ in the phase-shift example, recorded every
   other example as agreeing with a derivation by hand. A set-up you find wrong is a "wrong" finding for the parent
   with your derivation, even where the page copies the source faithfully.
3. **Keys**, in five parts.
   - **3a. Solve and compare.** For every graded item: find its source
     exercise or checkpoint, confirm the stem's numbers and wording are the
     source's, SOLVE IT YOURSELF without looking at the key (compute with a
     script — never mental arithmetic), then compare with the page key and the
     source `<solution>`. Is the component the right one for the ask under
     `calculus.md`'s rulings?
   - **3b. Probe.** For each `fillin`, run the probe
     (`node tools/verify/probe-answer.mjs --page <your page> '[[response,key,form],…]'`;
     always with `--page`, which grades by the book's rule; a list whose pin
     names its members with its question too, as the case's seventh member,
     `[response,key,form,mode,accept,null,question]`) on: the key as a learner
     would type it, one other ordinary writing of the right answer (must be
     `correct` or `form` with a sensible form), the stem's own expression
     retyped (must not be `correct`), and one plausible wrong answer. A probe
     is LaTeX the keyboard may never produce: name in your report each key
     shape whose keystrokes are not in
     `assets/js/lib/math/keyboard-writings.json`, so the parent has it typed.
     An item with no form, and each bound of an inequality, is probed with an
     unsimplified writing too: one that prints `correct` where simplifying is
     the work is a "rule" finding with the form that refuses it, probed
     (Volume 3's 5.2 and 5.7). For an antiderivative key holding a logarithm
     or an inverse hyperbolic function, also probe it with the bars dropped,
     with a constant factor inside the logarithm dropped, and in its other
     writing (`\cosh^{-1}` for the logarithm and the reverse): one that is
     right on the domain in play and grades `incorrect` is a "wrong" finding
     with the `accept` that fixes it (ruling 87; three of Volume 2's 3.3 to
     3.5 items needed one).
   - **3c. Multiple choices.** For each `multiplechoice`: exactly one option
     true, no option judged by its own wording, no two options the same
     expression in different writing, key position not leaking (list the key's
     position in every multiple choice of the page). For a multiple choice
     under ruling 3: is every wrong option one a real mistake reaches, and
     does anything on the page settle the choice without the mathematics? For
     a multiple choice whose key differs in shape from every other option (the
     only fractional exponent), say so. Are the page's true/false items, and
     its yes/no items, all one verdict (ruling 8)? A group's size is no
     finding: there is no per-group cap, and the section total of ruling 31
     governs.
   - **3d. Word problems and rounded keys.** For a word problem that runs a
     process in steps (a loan's interest and payment, a population's growth
     and harvest), solve it in each order the stem's words allow: two answers
     mean the stem must state the order (Volume 2's 5.1, exercise 61, flagged
     only at the blind solve). A rounded key is compared with the exact value:
     a tie, or a value that ends one place later, needs `accept`. Compute it
     to one place more than the stem asks, component by component: the source
     truncates, and a ruling can have copied it (`calculus.md`, ruling 288).
     For a rounded key (a partial sum, an estimate), round the neighbouring
     values too — the sum one term shorter and longer, the series' own value:
     one that rounds to the key is a finding (5.3's 179 and 181).
   - **3e. The packet count.** The number your first `solve:emit` printed is
     the page's number of `fillin` and `multiplechoice` items, which
     `grep -c '{{< *fillin\|{{< *multiplechoice' <page>` counts (a `graphplot`
     is never emitted), and every stem that reads a figure binds it ("the
     graph above", "the figure above", "shown above"; the packet then holds
     the figure's spec). A smaller count is two items with one identity.
4. **Leaks.** Does any figure, `ariaLabel`, table, worked example, hint, or
   neighbouring item print or give away an item's key? Read every Practice
   integrand, derivative, or limit against the body's worked ones: an item
   whose KEY the body prints (an indefinite integral an example works out, a
   checkpoint asked again) is a finding under ruling 30; a definite integral,
   area, or average value over a worked integrand is a new ask and no finding
   (ruling 83). A definition or instruction line above an item that states its
   answer is a finding. A footer that names an author item by its content or
   its reason is a finding (ruling 84). A hint that states the result is a
   defect, and so is one that finishes the step the key is used in. Read each
   `ariaLabel`, typing line, and identity printed in a stem against the keys
   of the items around it: a bound spoken above the item that asks it is a
   leak (5.3's 147 printed 133's two keys, 5.7's 399 its bound of $r$). Every
   corrected claim, value, or label has a visible `*Source note:*` line at the
   place and its footer clause; a punctuation-only correction has the clause
   alone (ruling 46). Neither prints a key of the page (ruling 66). A
   difference from the CNXML with neither is a finding: on Volume 3's 6.6 the
   errata Clerk found five after the check. Read each class as a whole too:
   set side by side the hints and the form instructions of every item that
   shares an ask (conservative or not, the curls, the integrals). A remark, a
   length, or an "Enter the exact value." that only one verdict, only the
   zeros, or only the nonzero keys carry marks the answer (`calculus.md`,
   rulings 280, 281, 304). A graph choice whose field, curve, or surface is
   another figure of the page is a leak (286). A typing sentence says how to
   type and never what, and the footer discloses it (289). Typing sentences go
   by class (ruling 308): set the hints of every fill-in keyed an expression,
   an equation, or a series side by side, and report a sentence that some
   carry and others lack, or two wordings of one sentence. Then follow each
   hint's sentences to the letter on its own key and on one other right
   writing, with `assets/js/lib/math/keyboard-writings.json` and `math.md`,
   "The field does not emit what was typed", beside you: in Volume 3's 7.2 a
   hint followed exactly gave `c_2e^{x-2}` for $c_2e^x-2,$ because a letter
   exponent stays raised.
5. **Figures**, in four parts.
   - **5a. Against the PDF page.** Render every `apfigure` on the page
     (`node tools/figures/render-page-figures.mjs <page> --out $SP/check-<N.M>/`
     — if that flag differs, read the tool's usage; convert an SVG to PNG with
     `qlmanage -t -s 1200 -o <dir> <svg>` or `rsvg-convert` to look at it;
     when several agents render at once, point
     `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` at a wrapper of your own under
     `$SP/` that starts the system Chrome with its own `--user-data-dir`, and
     never install a browser) and compare each with its PDF page image:
     window, intercepts, asymptotes, open and closed endpoints, arrowheads,
     labels, shading, which pieces are dashed. Zoom on endpoints and curve
     tips. For a figure in panels, say whether the panels draw one curve where
     the source does, and whether every branch leaves the grid where the
     source's does. Where the source sets a letter at a tick on an axis, the
     page has an `xMarks`/`yMarks` tick there. Check each `ariaLabel` says
     what is drawn and no more, and read every number in it back from the
     function or spec.
   - **5b. Against the art FILE.** For a fitted curve or a drawing in space
     (`kind="space"`), overlay or set side by side with the source art:
     silhouette, corner heights, plateaus the source lacks — compute a fitted
     curve's slope at both ends of its drawn interval. Then, figure by figure,
     against the art FILE: each axis solid or dashed as there, ticks (behind a
     face, on negative stubs, none beside an arrowhead), leaders ending on
     what they name, no dash stroked twice, no digit cutting a curve,
     variables italic with upright parentheses, the SVG under about 200 KB. A
     fitted curve is measured at five or more places along its length, ends
     included. A drawing that differs from the art, and no footer clause that
     says so, is "unfaithful". So is a difference that no rule or engine limit
     requires, disclosed or not: ask of each one which rule made it necessary.
     The differences found most in Volume 3's Chapter 6 were a changed
     viewpoint, dropped ticks, added arrowheads, and fewer arrows than the
     art.
   - **5c. Graphs that items read.** For a graph that items read, measure the
     source art yourself and say, per item, whether the art, the source's alt
     text, and the printed key agree, with your pixel measurements against the
     art's ticks. A measurement is converted with each axis's OWN scale
     (pixels per unit along $x$ and along $y$ are measured separately; art
     without ticks is scaled from two points the text fixes on each axis):
     6.4's checker converted a height with the horizontal scale and reported
     two figures as off the art that were on it.
   - **5d. Fields.** For a field, look for an arrow on an axis, a curve,
     or a box edge, one shorter than its head, a pair that crosses or stands
     under 10 px apart, and in space a direction within 15° of an axis
     (`calculus.md`, "Figures"; `math.md` for `vectorField`, `orientation`, and
     `xTickSides`).
6. **The author's own account.** Now read `$SP/ledger-<N.M>.md`. Check three of the author's derivations at
   random, and every "suspected source defect" against the raw CNXML and
   the PDF. Quote the markup or the measurement for each: a defect seen only
   in the preview is dismissed (5.2's bar, which the CNXML has as
   `<menclose notation="left">`, was confirmed by a checker and found by the
   errata Clerk).

## Report: `$SP/check-<N.M>.md`

A numbered list of findings, most serious first. Each: the page line, the
source element id, what the page says, what it should say and why, and a
severity — **wrong** (a key, a formula, a figure's mathematics, a leak),
**unfaithful** (dropped, condensed, or altered source content),
**presentation** (layout, wording of a locally authored field), or
**rule** (a brief or ruling that produced a poor item, with what you would
rule instead). Then: "Checked and clean" — one line per reading saying
what you covered and how many items; "Source defects confirmed" and
"dismissed", each with evidence.

Do not soften a finding and do not pad the list: a clean reading is a
valid result. Your final message is ten lines at most, pointing at the
file.
