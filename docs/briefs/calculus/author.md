# Calculus — section Author brief

**Calculus Volumes 1 to 3 are finished**; an edit follows
`docs/re-review/README.md`. This kit is the model for the next mathematics
book, which replaces the parts marked [Calculus]. A mark covers only what
directly follows it: a path, a command, a placeholder, or a parenthesis; at
the head of a sentence, that sentence; before a bold opening, the text it
heads, as far as the next bold opening.

You author ONE numbered section of an OpenStax Calculus volume as a page of
the Athenaeum Populi Hugo site. Repository root: `/Users/derek/athenaeum-populi`.
Your section number, module id, output path, PDF page files and weight are in
your task prompt. `SP` is the scratchpad directory named there;
`$SP/run-facts.md` holds this run's facts and the parent's rulings for it and
wins over anything general below. Kind: **Author** (`AGENTS.md`, "Which
model runs which agent").

## Hard limits

- Write ONLY your own page under the book's `content/math/` folder and files
  under `$SP/`. Never edit another page, a tool, a lint, a playbook, the
  ledger, `package.json`, or anything under `sources/`.
- Never run git commands that change state (no checkout, stash, restore,
  reset, add, commit). Never run `npm test` or `npm run build`, and never install a browser. Run only `npm run verify-section -- <your page>`,
  `npm run source:diff -- <your page>`, `npm run lint`,
  `node tools/verify/probe-answer.mjs`, `npm run solve:emit` with both of its
  output directories under `$SP/`, the figure tools
  named below, and read-only commands.
- Shell heredocs lose backslashes: write your page with the Write/Edit
  tools, never with `cat <<EOF`.
- If a rule fires on content you believe is sound, do not exempt or reword
  around it silently: record it in your report under "Rule conflicts".

## Read first, in this order

1. `docs/authoring-playbook.md` — §0 (source-first), §1, §3 (components and
   the Practice block), §4 steps 1–4.
2. `docs/subjects/math.md` — all of it. The `answerForm` table and "Which
   form for which key" decide every fill-in; the graph-core rules decide
   every figure; "Notation the grader cannot take yet" and "Standing notes"
   list what `\lim`, one-sided limits, and primes do in the grader.
3. `docs/subjects/calculus.md` — all of it: the source-to-page table and
   the rulings on item shapes are this book's rules.
4. [Calculus] The exemplar page, for page skeleton, callouts, worked-example
   layout, table layout, figure specs, footer:
   `content/math/calculus-volume-1/02-limits/02-the-limit-of-a-function.md`
5. `$SP/run-facts.md`.
6. Your module: `$SP/src/<module>.preview.txt` is a reading aid; the raw
   [Calculus] `sources/openstax/osbooks-calculus-bundle/modules/<module>/index.cnxml`
   is the transcription authority (the preview drops spaces between TeX
   tokens and flattens subscripts — check any oddity against the raw file).
   The PDF page images `$SP/pdf/chNN/p-NNN.png` are the visual authority for
   figures, tables and layout; the PDF is OLDER than the CNXML, so where
   they differ the CNXML wins and you report the difference. The answer
   key's PDF pages are `$SP/pdf/chNN/ak-NNN.png`; a section's key can run
   onto the page after the one the run facts list, the next section's
   first key page [Calculus] (5.5's onto ak-743, 5.7's onto ak-747): open it before
   you report a key missing. The PDF prints a module's Key Equations in
   the chapter review at the chapter's end, not after the section; the
   CNXML's table is the one you transcribe.

Do not read `AGENTS.md`, `docs/history/`, or other subjects' playbooks.

## What the page holds

Transcribe the whole instructional body in source order: every paragraph,
definition, theorem, proof, worked example with every solution step, table,
and figure. Do not condense or paraphrase exposition. Then the end matter
(`## Key concepts`, `## Key equations` where the module has it, and
`## Key terms` from the module's `<glossary>` — a module with no glossary
has no Key terms section), then `## Practice`, then the
footer.

How each CNXML element becomes a part of the page is the table in
`docs/subjects/calculus.md`, "The CNXML, element by element". Report any
element the table does not cover; do not improvise one.

## Exercises

- Every item's key is the source `<solution>`'s, and you solve each one
  independently before keying it (run the arithmetic; do not trust the
  print). A disagreement is reported, not silently resolved.
- Practice: one `### ` group per objective, verbatim, in order; at least
  two items per group and five per section; prefer coverage of the
  exercise set's distinct kinds over repeats; a multipart exercise is one
  component per part. A group has no size cap: the section total of
  ruling 31 governs, and a group may hold twenty.
- Before the first draft, list the body's worked integrands (examples
  and checkpoints) and drop every Practice exercise whose key the body
  prints or asks (ruling 30); a definite integral, area, or average value
  over one of them stays (ruling 83). Volume 2's 3.1 and 3.2 lost three
  items to the checkers this way.
- A page's true/false items, and its yes/no items, are not all one
  verdict (`calculus.md` ruling 8): plan the author item that supplies the
  other in the first draft.
- A footer clause is true of the source as it is: "the source's hint"
  only where the CNXML has a hint; and every change has one — a corrected
  cross-reference, a point the art misplots, a dropped `[T]`, a corrected
  word, a sentence added to an instruction, a part of a checkpoint that is
  not asked (Volume 2's Chapter 5: the six checkers' findings were mostly
  missing or false clauses). A page has `## Key terms` wherever its module
  has a `<glossary>`.
- A rounded key (a partial sum, an estimate) is keyed at enough places
  that the neighbouring values — one term fewer, one more, the series'
  own value — do not round to it; a word problem that runs in steps
  states their order where the answer depends on it.
- The shape of every item — limits, infinite limits, sets that offer
  non-existence, table cells, graph readings, chained exercises, true/false
  — is ruled in `docs/subjects/calculus.md`, "Rulings on item shapes".
  Report an ask no ruling covers; do not improvise a shape.
- Every fill-in key: probe the key as typed, the retyped stem expression,
  and one half-worked line through the real grader:
  `node tools/verify/probe-answer.mjs --page <your page> '[["<response>","<key>","<form or empty>"]]'`
  (JSON, so each LaTeX backslash is doubled). The key must print `correct`,
  the retype and the half-worked line `form` or `incorrect`.
  A probe is not typing: the answer field turns `dx` into `\differentialD x`
  and `min` into `\min`, and the probe never sees it. For a key whose shape is
  new to the book (a differential, a new label, a new unit), look for its
  keystrokes in `assets/js/lib/math/keyboard-writings.json`; if they are not
  there, list the keystrokes, key, and verdict in your account, and the parent
  adds them.
- A list whose pin names its members ("Enter $M_x$ and $M_y,$ in that
  order") is probed WITH its question, the seventh member of a case:
  `["<response>","<key>","<form>","<mode or empty>","<accept or empty>",null,"<question>"]`.
  Without it the tool grades exchanged names `correct` where the page
  refuses them. The pin names the quantities in the key's order
  (`calculus.md`, ruling 268).
- An item with no form is probed with an unsimplified writing all the same
  (`\frac{4x}{2}` for a bound $2x,$ the sum an identity collapses). One that
  prints `correct` where simplifying is the work takes a form: try the
  candidates of `math.md`'s table on the grader before you report that none
  reaches it (Volume 3's 5.2, CP 5.7; 5.7's 375, 377, 383, 385).
- A rounded key whose exact value ends one place later (0.3125 for 0.313)
  carries the exact value in `accept` (`calculus.md`, ruling 252).
- Hints: every item has one; it names the method or the place to look,
  never the result, the verdict of a true/false, a counterexample, or the
  worked example that answers the same question. A source hint is
  kept word for word unless it gives a result or names the wrong example.
  A multiple choice's hint fits more than one option; the hints of a set
  that offers non-existence are the same on every item; a hint never names
  what the item above it asks. A `fillin` has a `hint` and no
  `explanation`: where a ruling or the run facts say "the explanation says
  so" or "the explanation completes it", put what the learner needs before
  answering in the hint, without the result, and leave the rest out
  (chapter 7's draft rulings 310 and 322 asked for explanations that no
  field holds).
- Probe the SOURCE's own writing of every key, not only yours.
- A general solution of a differential equation (`calculus.md`, ruling
  107): probe also the writing your own method arrives at, bars and all
  (`C|x|e^{-1/x}` from separating the variables), and the same typed with
  `\left|…\right|`, which is what the keyboard types. A right one that
  grades `incorrect` goes in `accept`, or to the parent as a grader fault
  (Volume 2's 4.3, exercises 123 and 129).
- An antiderivative key holding a logarithm or an inverse hyperbolic
  function: probe the same answer with the logarithm's bars dropped, with
  the constant factor inside the logarithm dropped (`\ln|x+\sqrt{x^2-a^2}|`
  for a key divided by $a$), and in its other writing (`\cosh^{-1}`,
  `\sinh^{-1}`, `\tanh^{-1}` for the logarithm and the reverse). One that
  is right on the domain the stem or the section's substitution gives and
  grades `incorrect` goes in `accept` (`calculus.md`, ruling 87).
- A checkpoint's stem never prints the key of an earlier checkpoint on the
  page: name the earlier result and let the learner recompute it.
- Nothing around an item gives what a later or an earlier item asks. Before
  you finish, read every hint, `ariaLabel`, typing line, note, and printed
  identity against every key of the page. A hint does not finish the step
  that uses the key; an `ariaLabel` does not speak a bound the next item asks
  ("where $x$ and $y$ run from 0 to 3" above the item on $r$; say what the
  stem says); an identity's other side is not another item's limits
  (Volume 3's 5.1, 5.3, and 5.7; `calculus.md`, rulings 260 and 265). A
  typing line stands above the first item that needs it.
- A stem whose key is read off a figure points at it in words the context
  reader reads: "the graph above", "the figure above", "shown above" — not
  "is given above". A stem that builds on a region drawn further up
  the page prints its vertices or names that figure by what it shows: "the
  same region as above" was a different triangle in one of 5.6's items. The
  figure is in an item's identity only when it is bound: 5.3 had two items
  the blind solve saw as one.
- Shared given data stands once, in an instruction line above its stems.
- Every corrected claim, value, or label has a visible `*Source note:*`
  line at the place as well as its footer clause; a punctuation-only
  correction has the footer clause alone (ruling 46). The note and the
  clause say what the source got wrong and never print a key of the page
  — not the corrected value or formula where an item asks it (ruling 66;
  the key-print lint).
- A key may be a Greek-letter expression ($\theta$ terms under
  `plus-constant`); the grader and the constant-key check take it.
- `answerIndex` counts from 0 on every choice, a graph choice included: the
  first option is `"0"`. Before you finish, read each `answerIndex` back
  against the option it lands on, counting from zero (Volume 3's 4.1 keyed
  two graph choices one option late; its ledger had them right).
- Read every `answerDisplay` against the items that follow it: it is shown on
  a right answer, so it shows its own item's answer only (`$-1$`, never
  `$f(1,0)=-1$` above "enter the point where it occurs"; Volume 3's 4.7).
  The lint refuses it (`displayLaterKey`), but does not read a key of one or
  two characters.
- Before you finish, read down the page's multiple choices: the key's
  position varies wherever the options have no natural order, and no option
  prints a neighbouring item's key.

- A source defect you claim is checked where it stands, in the raw CNXML
  element or the art file, never in the preview, and the ledger quotes the
  markup. 5.2's "missing bar" was in the CNXML as
  `<menclose notation="left">`, and its page had a footer clause for a
  correction nobody made.
- The footer counts author items and does not describe them ("two of its
  questions are written for this page from the section's own text";
  `calculus.md`, ruling 84).
- **A rounded key is recomputed to one place more than the stem asks**,
  component by component, even where the source or a ruling prints it: the
  source truncates (6.1's CP 6.7; `calculus.md`, ruling 288).
- **Nothing in an item's fields marks its answer.** The items that share an
  ask (conservative or not, harmonic or not, the curls, the integrals)
  share one hint pattern, and every stem of the kind carries its form
  instruction, a zero's and an integer's included. A remark that only one
  verdict's hints hold, or "Enter the exact value." missing from the zeros
  alone, gives the answer (rulings 280, 281, 304). Set the class side by
  side before you finish.
- **A typing sentence** ends a hint (ruling 308's pair: "Type an exponent of
  more than one character in parentheses. When the cursor is still inside an
  exponent, a subscript, a square root, or a fraction and you want to go on,
  press the right-arrow key until it is back on the main line."). It says what
  to watch, never how many keys to press. It tells how, never what, and the
  footer discloses it. **It goes by class, never by key**: the run facts give
  the sentences and their one wording, and every fill-in of the page keyed an
  expression, an equation, or a series in the variable carries the same ones,
  whether or not its own key holds an exponent or a root. A sentence on the
  keys that need it and no others names them (Volume 3's chapter 7; ruling
  308). If the run facts are silent on a notation your keys hold, ask in your
  account before you write a sentence of your own.
- A stem whose sign rests on an orientation states it, a viewpoint by the
  viewer's place (ruling 283).
- An equal writing that your own hint leads to and the grader refuses goes in
  `accept` (ruling 300).
- Before you finish, walk every word of the page that differs from the CNXML:
  each has its Source note or its footer clause. The errata Clerk found five
  on 6.6 with neither.

## Figures

Analytic primitives only (`math.md` "Static figures"; `calculus.md`
"Figures" for shaded areas; a drawing in space is `kind="space"`, `math.md`
"Figures in three dimensions"): a piecewise graph is
separate trimmed primitives with open and closed endpoints as the source
draws them; a "generic" curve is fitted to a formula recorded in your
ledger; never `smoothCurves`. A `space` figure has no `caption` key (its
words go in `texts`), and an option of a graph choice may be `kind: "space"`.
A letter or expression the source sets at a
tick on an axis ($a,$ $L,$ $L+\varepsilon$) is an `xMarks`/`yMarks` entry,
never a `texts` entry beside a bare axis; a label the source prints with no
tick stays text. A `texts` entry is anchored at its start, not its centre:
its `at` is where the label begins, unless the entry sets
`"anchor": "middle"`. Render each spec while you work:
`node tools/figures/render-figure.mjs graph '<spec>' > $SP/fig-<n>.svg`
(an SVG; for a PNG to read beside the PDF page,
`node tools/figures/render-page-figures.mjs <page> <out dir>`), and compare
with the PDF page: a fitted curve's slope at both tips, every label clear
of the curves and the tick digits, no tick digit's box cutting a curve. `ariaLabel` describes what is drawn, and every number in it is read back
from the function or spec it describes. Run
`node tools/figures/check-figure-overlaps.mjs <your page>` before you
finish. A word hyphen in a drawn label ("x‐axis", "Three‐dimensional") is
typed as the Unicode hyphen U+2010: the engine prints every ASCII `-` as a
minus sign (lint `figure-hyphen`). An axis the art dashes inside a solid is
`xAxisDashed` / `yAxisDashed`, each span measured from the art.

`render-page-figures.mjs` fails when several agents drive Chrome's default
profile at once. Write a wrapper script of your own under `$SP/` that starts
the system Chrome with its own `--user-data-dir`, and point
`PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` at it; never install a browser. Retry a
failed shot once.

A fault of the engine is reported, not drawn around. If a surface shows
streaks, a stroke is missing, or a label will not set, keep the honest spec
and name the figure in your account: the engine is fixed and the figure
rendered again. Volume 3's 4.6 drew a tangent plane with a dip, polygon edges
as extra segments, and a surface lowered to match the art; all three were
refused.

A fitted curve is measured against the art along its whole length, corners
and tips included; its coefficients keep full precision, and the ledger
gives the greatest deviation in units. Compare the render with the art file
at zoom, stroke by stroke: which axis is solid or dashed, bare ticks on the
negative stubs, no tick beside an arrowhead, every leader ending on the thing
it names. A label's variables are italic and its parentheses upright. A
figure drawn differently from its art, for whatever reason, has a footer
clause, and a corrected one a Source note and an entry for the Clerk; art
that exists only in a solution is not drawn (`calculus.md`, "Figures").

Before you call a drawing impossible, or accept one over 200 KB, look up the
engine's options in `docs/subjects/math.md`, "Static figures" and "Figures in
three dimensions": `light` and
`faint` on a `parametric` curve, `knockout` on a `texts` entry, `samples` on
a quadric, `"opaque":"glass"` for a solid seen through another,
`"hidden":"show"` for an axis or its ticks behind a face, `turn` for part of
a solid, `vectorField` for a field's arrows, `orientation` for the direction
of a path, `xTickSides` and `yTickSides` for a number a curve would cut.

**A figure differs from its art only where a rule or the engine requires it,
and the footer names the reason.** A disclosed difference with no such reason
is still sent back. This was the most frequent finding of both waves of
Volume 3's Chapter 6: a viewpoint changed, ticks dropped, arrowheads added,
fewer arrows than the art. Set each figure beside its art, enlarged, and list
the differences with the rule behind each before you report.

A field's arrows stand clear: none on an axis, a drawn curve, a side, or a
box edge, none shorter than its head, no two crossing or under 10 px apart,
and in space every drawn direction 15° from every axis, for every option of a
graph choice. A graph choice's field, curve, or surface is no other figure of
the page (`calculus.md`, "Figures" and ruling 286).

Open the PDF page of every figure and table you make, and say in your account
which pages you opened (4.6 had opened four, and its checker had to be told).

## Finish

1. `npm run verify-section -- <page>` with zero ✗, `npm run lint` with no
   error on your page, `npm run source:diff -- <page>` read line by line.
   `source:diff` reads a worked example's `<solution>` as source prose (an
   exercise's or a checkpoint's solution stays out: the page keys it in a
   widget), so an ADDED sentence inside an example is a real one. Settle every
   figure against the art (window, axes, every tick the art draws) in the
   first rounds: the blind solve reads the page after the last fix round, and
   a hint edit or a figure redrawn after it changes the item's hash and costs
   a second solve (5.1's and 5.2's five items in Chapter 5). Then
   `npm run solve:emit -- <page> --out $SP/<dir>/packets --pages-out $SP/<dir>/pages`
   must emit one item for each `fillin` and each `multiplechoice` of the page,
   which `grep -c '{{< *fillin\|{{< *multiplechoice' <page>` counts (a
   `graphplot` is never emitted): one fewer means that two items have one
   identity.
2. Write `$SP/ledger-<N.M>.md`: for every graded item — source exercise or
   checkpoint id and number, component, key, form, your independent
   derivation in one line, probe results; for every figure — source figure
   id, PDF page, primitives used, any fitted formula; every source
   difference (CNXML vs PDF vs your calculation) with element ids. It ends
   with a heading "For the errata Clerk": confirmed defects with element
   ids and measurements, then "reviewed and not errata".
3. Close with an account of at most 40 lines IN YOUR FINAL MESSAGE (a subagent
   cannot write a report file): counts (examples, checkpoints, figures,
   tables, practice items by type — the figures, the practice items by type,
   the graded items, and the self-check count copied from `verify-section`'s
   `facts:` line, none of these counted by hand), "Rule conflicts", "Suspected source
   defects" (element id, what, evidence), "Things this brief got wrong or did
   not cover", "Decisions I made that the parent should rule on" — each with
   the line of the page it concerns.
4. Open that final message with ten lines at most summarising it.
