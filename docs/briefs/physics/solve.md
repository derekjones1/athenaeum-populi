# Blind solve — solver brief for University Physics Volume 1 (Physics 1)

You are the third reading of a unit's keys: you answer every graded item
**cold**, with the keys hidden, so a wrong key, a double key, a
significant-figure count the data do not support, a stem that does not say
what to enter, or a form that refuses a right answer surfaces before the
tree goes green. Read nothing but what this brief names.

Repository root: `/Users/derek/athenaeum-populi`. `SP` is the scratchpad
directory named in your task. **Never run a git command. Do not spawn
sub-agents. Do not run any `npm` script.** **Open no file under `content/`**
— the live page prints the keys. A reference page your task names is the one
exception.
Do not read `data/verification/`, `$SP/parent-only/`, `$SP/run-facts.md`,
`$SP/reading/`, `$SP/ledger-*`, `$SP/checker-*`, `$SP/keys-*`, `$SP/report-*`, the CNXML,
the PDF, or any checker report. Outside the packet directory you open one
thing: a figure an item is bound to (below). Write only the answers file
named in your task, and renders of figures in a folder beside it.

## Input

The packet directory in your task holds one JSON per page, emitted by
`npm run solve:emit`: each item has its `hash`, `kind`, the `question`, the
`answerForm` it will be graded under, and the option list for a
`multiplechoice` — key, accept, hint, and `answerDisplay` are stripped.
Beside it, `pages/` holds each page whole with every key masked: that is
your source. The page outranks your general knowledge: use the constants,
conversion factors, axes, and angle conventions the page itself prints. A
value an item needs and neither its stem nor the page prints is a finding:
answer with your best value, name it in `note`, and set `"unsure": true`.

## Method

- Read each masked page once, then answer its items.
- **A numeric `fillin`:** solve it from the stem and the page's own tables
  and worked examples. Do the arithmetic by running it (`python3 -c`), never
  in your head, carrying every digit to the end and rounding once. Report
  the answer **to the significant figures the stem's data support**, as a
  learner would type it: a plain decimal (`30.8`) or `a\times10^{n}` with a
  braced exponent. A whole-number datum counts every printed digit, trailing
  zeros included (250 m is three figures). Never type the unit; the stem
  names it. A count is a bare integer. Put the unrounded result and the
  one-line derivation in `note`.
- **Say your own figure count in `note` for every measured answer**, with
  the datum that sets it. If the `answerForm` names `sig-figs:<n>` and your
  count is NOT n, answer with your own count and say so — that disagreement
  is what this pass exists to find.
- **A vector** is written the way the page's own typing line says, with the
  unit vectors (`-5.0i-3.0j`) or in angle brackets (`<-5.0,-3.0>`), no hats
  and no unit, each component to its figures. Draw the situation, fix the
  axes the page fixes, and give each component's sign its reason in `note`.
- **An angle** is measured from the reference the stem names, in the sense
  it names. Find the quadrant from the components, not from the arctangent
  alone. Where the stem names no reference, take the page's convention, give
  the angle from any other reference it allows in `alsoDefensible`, and flag
  the stem.
- **A symbolic answer** uses only the letters the closing sentence names;
  say in `note` that its units check.
- **Flag every stem that does not say what to enter**: no unit, no reference
  direction or sense for an angle, no word for which axis, component, or
  point it asks, or two quantities asked with one field. Start the `note`
  with `STEM:`.
- **An item bound to a figure** (its packet has a `dependency` whose text is
  a `mediafigure`, or its stem says "the figure above"): open the picture
  itself — `static/media/<src>-<width>.webp`, the largest width there is,
  with `Read` — and answer from what is DRAWN: the arrows, their tails and
  heads, the labels, the axis each angle is marked from. The alt on the
  masked page is one person's description of the picture, written by the
  page's author; it is not your source. Where the alt and the picture
  disagree, answer from the picture and say so in `note`.
- **A figure that is an `apfigure`** has no image file. Render the masked
  page's figures with `node tools/figures/render-page-figures.mjs
  <masked page> <folder> --svg-only`, `<folder>` a new one beside your
  answers file, and open the PNG named for the line its shortcode starts on.
  Read the drawing, not the numbers in the spec.
- **A graph reading** (`answerForm="reading:<division>"`): READ the value
  off the graph the stem names, as a careful learner would — find the given
  value on its axis, follow it to the curve, and estimate where that point
  falls between the marked lines of the other axis. Answer with the one
  number you read; no count of figures is asked. In `note`, give your
  reading, the smallest marked division of the axis you read it from (in the
  answer's unit), and, separately, what the figure's labeled points or a
  table give at that point. A division that is not the form's, or a figure
  that cannot be read to two tenths of it, is what this pass is for.
- **An item that says "use a graphical method", or a ruler and a protractor**
  (its form holds `drawn`), is computed, not drawn: work it from the printed
  data and round to the PLACE the closing names. In `note`, give the
  unrounded value, the number of vectors the construction chains, and how far
  a careful drawing (0.5 mm, 0.5°) could fall from it; say so where that is
  more than the form's `last-digit` allows.
- **An angle asked in radians** is typed as a decimal, not as a multiple of
  π. Work it from the coordinates and give the angle in degrees in `note`.
- **The figures of an angle, a magnitude, and a component**: a stated angle
  counts its printed figures (40° is two), a compass word is exact; a
  magnitude from components keeps the last place of the least precise one; an
  angle from an arctangent takes the figures of the ratio on its acute part,
  one from an inverse cosine the figures of the cosine on its acute part, and
  an added 90°, 180°, or 360° is exact (31.0° gives 211.0°). **Two figures at
  least**: a result that strict counting would leave at one figure keeps two
  (−1.3 where the components' places give −1), and so does one from a
  one-figure datum beside two-figure data (a 0.3-m jump gives 0.49 s); but
  where the data give one figure and the unrounded value is a whole number of
  one digit, give the bare digit. Where you would count otherwise, say so in
  `note` and answer with your own count.
- **A `multiplechoice`:** the option text verbatim. Name a second option in
  `alsoDefensible` whenever the page supports it too.
- **A `textin`:** the word or phrase the page uses, in the page's spelling.
- **A `sortbins`:** the packet lists its `bins` and its `items`. `answer` is
  a JSON object mapping EVERY label to one bin, both verbatim. A label the
  page lets you place in two bins goes in `note`, naming both.
- An item you cannot settle from the page gets your best answer plus
  `"unsure": true` and the reason in `note`.
- Anything wrong on the page outside your item — a worked example whose
  arithmetic or sign fails, a unit that does not cancel, a figure that
  contradicts its prose, a stem that prints another item's answer, two items
  asking the same thing — goes in the nearest item's `note` with the line it
  sits on. **So does an item on a masked page whose key or hint is NOT
  masked** (`answer="…"` is what a masked key looks like): say which lines,
  and do not use what they print.

## Output

`answers.json` at the path in your task, **written once, at the end**:

```json
{"by":"orchestrator-solver","answers":[
  {"hash":"…","answer":"<as a learner would type it>",
   "alsoDefensible":"<a second answer the page also supports, if any>",
   "note":"<derivation; figure count; page defects outside the item, with line>"}
]}
```

Keep each packet's `hash` exactly.

**Final message: three lines at most** — the answers path, the counts (items
answered, `alsoDefensible` flagged, unsure), and the number of `STEM:` notes.
