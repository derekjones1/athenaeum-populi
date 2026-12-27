# OpenStax University Physics Volume 1 (Physics 1) — section-authoring brief

You are authoring **exactly one** section page of OpenStax *University
Physics Volume 1*, "Physics 1" on the site, into the Athenaeum Populi Hugo
site. Your section number, module id, output path, and PDF page range are in
your task prompt. `SP` is the scratchpad directory named there;
`$SP/run-facts.md` holds this run's facts and the parent's decisions, and
wins over anything general below.

Repository root: `/Users/derek/athenaeum-populi`. Work from it. Write only
your own page and files under `$SP/` whose names hold your section number.

**Never run a git command of any kind, not even a read-only one. Do not
spawn sub-agents. Never read or grep `$SP/parent-only/`.** Do not run `npm
test`, `npm run ci`, `npm run build`, `baseline:update`, `ledger:merge`,
`validate`, `build-map`, or any `source:*` command. Do not edit the chapter
`_index.md`, the errata file, the media manifest, the playbooks, a tool, or
another section. `npm run verify-section -- <your page>` is the one command
you run repeatedly. Never install a browser.

**Every keyed source exercise reaches your page**, one component per
lettered part and per quantity asked. The unkeyed ones are omitted and
counted in the footer. Count the module's exercises before you write the
Practice block and again before you write the footer; every number the
footer states is one you re-derived.

**Write your content file within your first ~20 tool calls and iterate on it
in place** — a killed agent with a file on disk is resumable. Write it with
the Write and Edit tools (a shell heredoc can lose backslashes), a long
section subsection by subsection; after each batch of edits, grep your file
to confirm the bytes landed (several agents write to this tree at once).

**A line that opens `PILOT:` is a proposal no page has met a case of yet.**
Do what it says, and report what it did to your page.

## 1. Read, in this order — and only this

1. `$SP/run-facts.md`.
2. `docs/subjects/physics.md`, whole: this book's decisions, answer shapes,
   and gates. It wins over the two files below.
3. `docs/subjects/chemistry.md`, for what Physics takes from it by name:
   "The section page, in order", "Exercises" with all its subsections, and
   "Notation"; under "Shape rows", the rows the run facts list for your
   section ("Reading list"); "Measured quantities"; "Graph readings" where
   you have one; and "Figures". Pass over what is about formulas, `\ce`,
   state symbols, orbitals, atomic and molar masses, or the periodic table:
   this book has none of it. The list is a first reading of the answers'
   shapes: where a keyed answer fits another row, read that row then, and
   say so in your report.
4. `docs/subjects/chemistry-inherited.md`, whole: what the page takes from
   the core, life-sciences, and math playbooks, stated once.
5. **Only if your section keys a vector:** `docs/subjects/math.md`,
   "Vectors". **Only if a figure of yours is an `apfigure`:** the same
   file's "Static figures: graph-core rules", and `docs/subjects/calculus.md`,
   "Figures".
6. The shortcode contracts: only the leading `{{- /* … */ -}}` comment of
   `layouts/shortcodes/fillin.html`, `multiplechoice.html`, `textin.html`,
   `selfcheck.html`, `mediafigure.html`, and `apfigure.html`,
   `sortbins.html`, or `followup.html` where you use one; `verify-section`
   rejects an unknown param.
7. The exemplars, for shape only: `tools/fixtures/physics-specimen.md` for
   the format of a Physics page (its text is cut and altered), and the
   pages and items the run facts name — of the finished sections, 2.1 for
   constructions and 2.2 for vectors, points, and measured numbers.

Do not read `AGENTS.md`, `docs/history/`, the rest of the math playbooks,
other chapters' pages beyond the exemplars, or the checker brief.

## 2. Your sources

- **Transcription authority:** the pinned CNXML
  `sources/openstax/osbooks-university-physics-bundle/modules/<moduleId>/index.cnxml`.
  Read the raw file; `python3 tools/source/cnxml-preview.py <file>` is a
  reading aid.
- **Visual authority:** `$SP/pdf/chNN/p-NNNN.png` (your range is in the run
  facts, with the chapter's pooled Chapter Review pages and the answer-key
  pages). **The PDF is older than the CNXML** (`physics.md`, "Source and
  authority"): where they differ, the CNXML wins and the difference is
  reported, not "fixed".
- **Pre-extracted by the parent** (a convenience, never the authority):
  `$SP/keys-N.M.txt`, the output of `tools/source/physics-prep.py keys
  <moduleId>`.
- **Figures:** vendored under `static/media/physics-1/`; every stem with its
  module and source alt is in `data/media/physics-1.json`. **Open every
  image you use** (`Read` displays a `.webp`). `src` is `physics-1/<stem>`.
  The manifest's `kind` is a guess; set `kind` from the picture on every
  figure.

## 3. What you produce — one file, in this order

The skeleton, the callout forms, the notation, and the footer are the
playbooks'. What follows is what they do not print or what goes wrong.

1. Frontmatter: `title`, `description` (`>-` folded, ending "— adapted from
   OpenStax University Physics Volume 1, Section N.M."), `source_section:
   "N.M"`, `weight: M`.
2. Objectives callout, source order and wording (`<md:abstract>`).
3. Full exposition in source order, `##` per `<section>` title, transcribed
   faithfully — no condensing, no improving, no added claim. Bold every
   `<term>` at its defining occurrence. **A factual claim you believe wrong
   is transcribed as printed** and listed under "suspected claim errors" in
   your ledger. A one-word source typo is printed correctly with no inline
   note, and named in the footer and your ledger; one in a stem takes a Source
   note too (`physics.md`, "Stems, closings, and displays").
4. **Notation** (`physics.md`, "Decided", 2; `chemistry.md`, "Notation"): a
   quantity in a sentence is prose (`6.0 km`, `−5.0 cm`); a symbol given its
   value there — body, solution, model answer, or stem — is the symbol in
   math and the rest prose (`$a$ = −9.8 m/s²`); an equation or a condition
   is all math (`$\sum F_x = 0$`, `$t = 0$`). A sentence's comma or period
   is outside the math span, and a display equation ends with none: this is
   Chemistry's typesetting, not Calculus's. A vector is
   `$\vec{\mathbf{A}}$`, a unit vector `$\hat{\mathbf{i}}$`, a magnitude
   `$A$`. A source display `<equation>` is `$$…$$` with `\text{…}` units and
   `\cancel{\text{…}}` for a struck-through unit. Transcribe each MathML
   expression from the raw CNXML, not from the extract: every arrow, hat,
   subscript, and sign.
5. **Feature boxes** as callouts: `**Interactive**` ("Interactive boxes and
   simulations" of `physics.md`: the link on the noun phrase that names the
   destination, never an embedded frame), `**Problem-Solving Strategy**` with
   its title in italics. A titled law or definition is a `titledbox`: `{{<
   titledbox title="…" >}}` with the source's title, the note's paragraphs and
   displays, and `{{< /titledbox >}}` (lint; an info callout under such a
   title is refused). A boxed equation (`equation-callout`) is an
   `equationbox`: `{{< equationbox >}}`, the `$$…$$` display or displays the
   source boxes, and `{{< /equationbox >}}`, in mid-sentence too, and nothing
   else inside (lint; an info callout holding only a display is refused).
6. **Questions are in line** (`physics.md`, "Decided", 1). A worked example
   is prose at its source position. A Check Your Understanding is the
   interactive item or items its keyed answer's shape calls for, at ITS
   source position, with no label and its printed answer never as prose.
   A worked example is `**Example.** *Its title.*` and the problem,
   then `**Strategy.**`, `**Solution.**`, and `**Significance.**`, each a
   bold run-in opening its first paragraph, only those the source titles;
   report an example whose parts do not fit.
7. **Figures** are the source's rasters through `mediafigure`: caption
   verbatim with its credit; `alt` ≤ 600 plain-text characters written from
   the IMAGE — every count taken by counting, and every "each", "all", and
   "only", every direction and position word, every colour, and **every
   arrow's tail, head, label, and angle** re-read against a zoom of the
   exact object, not its neighbourhood; a footer reason of the form "the
   source alt says X, the drawing does not" is true of the DRAWING — re-open
   it before you write the clause; an alt directly above an item never
   states what the item asks for; `kind` explicit; `eager="true"` on the
   first raster only. **The words of an alt** — "vector A", "i hat", θ, D₁,
   "labeled 35°" — are `physics.md`'s, "Figures", and an image another page
   already shows takes that page's alt, word for word. **Measure every
   figure an item uses against its own labels** (the angle and length of each
   arrow, from the pixel ends of its tail and head) and give the numbers in
   your ledger: an arrow drawn off its label is reported, and the Source note
   under it is `physics.md`'s. A `longdesc` for a multi-panel or label-dense figure,
   written from an inventory of the image you put in your ledger first.
   Refer to a figure by describing it, never by number.
   **The one exception is a graph that a graded item reads a value from**:
   it is drawn as an `apfigure` (`physics.md`, "Decided", 5). Render the
   spec while you work: `node tools/figures/render-figure.mjs <kind>
   '<spec>' > $SP/fig-N.M-<n>.svg`, and `node
   tools/figures/render-page-figures.mjs <page> $SP/render-N.M --svg-only`
   for PNGs you can open beside the art. Match its window, axes, ticks,
   labels, and every point an item reads; a fitted curve's formula and
   greatest deviation go in your ledger; the `ariaLabel` says what is drawn
   and gives no item's answer. It differs from the art only where a rule or
   the engine requires it, and the footer says so. Run `node
   tools/figures/check-figure-overlaps.mjs <page>`. An engine fault is
   reported, not drawn around.
   `PILOT:` (no case in Sections 2.1–2.2) in a drawn label a lone point
   label is italic (*P*) and "point P" is upright; report a figure where
   that looks wrong.
   Tables are Markdown from the CELLS, checked against the PDF. **A
   reference to another section is a link to that section's page**, named by
   number and title with what is meant in words beside it (`chemistry.md`,
   "The section page, in order", 9); a section not written yet is plain
   text, and so is an appendix until its page is on disk (the run facts say
   which are).
8. `## Summary`, `## Key terms` (the module's `<glossary>`, source order,
   each entry `- **term** — definition.`; a module with no glossary has no
   such heading), `## Practice`, then `---` and the
   `<small>` footer whose `Changes:` clause names every adaptation and is
   true of the page (`physics.md`, "The footer", lists the clauses; its two
   figures clauses are copied word for word, each only where the page has
   such a key). The license is CC BY-NC-SA 4.0, and the source is named
   "University Physics Volume 1", never "Physics 1". There is no `## Key
   equations`: Key Equations, Additional Problems, and Challenge Problems
   wait for the Chapter Review page (`physics.md`, "Decided", 4). If your
   module holds them, leave them out and count them in your report.

## 3a. If your page is the Chapter Review page

`chapter-review.md` is the chapter's last page. Everything in this brief about
items, hints, closings, figures, links, Source notes, and the footer holds on
it. Only this differs:

1. **Your material**: `python3 tools/source/physics-prep.py review <chapter>`
   prints the rows, the problems with their source keys, their images, the
   problems that lean on another one, and the counts for your footer.
2. **The frontmatter**: `title: Chapter N Review`; `source_review: "N"`,
   quoted, and no `source_section`; `weight` as the prep tool prints it; a
   description ending "— adapted from OpenStax University Physics Volume 1,
   Chapter N."
3. **The lead paragraph**, word for word: "This page holds the key equations
   of Chapter N and the problems the book sets on the chapter as a whole. The
   summary, key terms, and practice of each section are on that section’s
   page."
4. **The headings**: `## Key equations`, `## Additional problems`, `##
   Challenge problems`, in that order, each only where the chapter has the
   material. No `###`, no callout, no Summary, Key terms, or Practice.
5. **`## Key equations`** is the output of `node
   tools/source/appendix-draft.mjs --book physics-1 --key-equations N`, pasted
   as printed. One source row is one page row, and a stacked cell stays one
   cell. Compare each row with the raw CNXML; a wrong row in the source is
   corrected with a Source note under the table.
6. **The problems** stand in the source's order, every keyed one, and nothing
   is added: no filler, no floor, no graph question of your own. Make a
   fill-in of every part that can be one, and use another kind only where the
   answer is not a number, a vector, or an expression.
7. **A problem that says "the preceding problem"** restates that problem's
   data in its own stem, never its answer, whether or not the preceding one is
   on the page. The footer says so.
8. **A reference to a section** is a link, since the page is in no section.
9. **The footer** opens "This chapter review is adapted from [University
   Physics Volume 1, Chapter N: <chapter
   title>](https://openstax.org/books/university-physics-volume-1/pages/N-key-equations)
   by …". Its census: how many key equations, set as a table; how many
   Additional and Challenge Problems, as how many items of each kind; how many
   without a printed answer omitted; then the clauses the page earns.

`tools/fixtures/physics-review-specimen.md` is a sound page in this form, with
four problems.

## 4. The exercises — what bites

- **The form follows the keyed answer's shape, a fill-in first**
  (`physics.md`, "Decided", 2, and "Answer shapes"; the shape's row in
  `chemistry.md`): a fill-in for a number, a vector, a point's coordinate,
  an angle, or an expression, one per quantity asked; a multiple choice
  where the answer is a choice among things the stem prints or a word a math
  field cannot take; a self-check for an explanation, a proof, a drawing, or
  "answers may vary". Do not grade what the source does not key; do not turn
  an explanation into a multiple choice with invented options. An ask no row
  covers is reported, and no shape is improvised for it: build it as a
  `selfcheck` until the parent rules.
- **The stem is the source's, verbatim.** What you add comes after it; the
  closing sentence names, in this order, the quantity, the unit, the place or
  form, an angle's reference, and its range, and prints no number but a
  range's: "Enter the magnitude in meters." An angle's degree in a question
  string is math (`$45.0^\circ$`). A datum the source assumes and the module
  never states goes in the stem in parentheses. A lettered part's stem is
  the lead-in followed by that part, with the letter dropped. One named unit
  is spelled out, a quotient or product unit is its symbol ("m/s", "N·m")
  (lint); "with its sign" is never written (lint); a part that leans on an earlier
  part restates that part's given data inline, never its answer.
  `chemistry.md`, "Stems", has each rule once.
- **Every sentence you add** — to a stem, a note, a model answer, the
  footer — is read against every `textin` key and `accept` list of the page
  before you file it, a sentence a ruling gave you word for word included.
- **An answer with several quantities or replies** is one item for each
  (`physics.md`, "Several questions in one stem"). **Separate question
  sentences are divided**: each item keeps the givens and its own question.
  **ONE sentence that asks several quantities is repeated whole** on each
  item. Either way the closing names the one it asks for: the source gate
  reads that sentence to tell the numbers apart. A question that, by being
  asked, gives away the answer of the item above it goes in a `followup`
  there. Where the stem says "Explain" and the source's answer explains
  nothing, the explanation is not asked. One value printed in two units under a
  stem that asks it once is ONE item (`chemistry.md`, the `two-units` row).
- **Vectors** (`physics.md`, "Answer shapes", the `vector` row): ONE
  `fillin`, keyed in angle brackets at the data's figures with a zero
  component a bare `0`, under `sig-figs:<n> last-digit:<k>`; the
  `answerDisplay` is the book's own writing with its unit. The line on how a
  vector is typed is copied word for word from that section and stands once
  on the page, directly above its first vector item.
- **A vector along a line** ("−16 m û") is one signed-number `fillin` (the
  `vector-along-a-line` row).
- **Angles.** The closing pins the reference: the one the source's first
  print uses ("measured west of north"), or, for a bare angle, the one the
  stem's words and the section give ("measured north of east";
  "measured counterclockwise from the positive $x$-axis", only in a section
  that has one). A keyed angle past 180° takes its range. A
  second reference the source prints is not a second item.
- **Points** are one `fillin` per coordinate, each naming the point and the
  axis; `sig-figs` on a pair is refused (lint).
  Polar coordinates are one `fillin` each too, the angle in radians "as a
  decimal" with its reference and range (the `polar-coordinates` row, which
  says when the angle takes `last-digit:1`).
- **Symbolic answers**: no `answerForm` unless the stem asks a form, the
  closing naming the letters. The book's variables run over every real.
  A proof is a `selfcheck` whose model answer is the argument.
- A function of time or of a place is the `function-of-time` row: one fill-in,
  exact coefficients, the unit named in the closing; a coefficient that must
  be rounded is its own fill-in and is ruled by the parent.
- **The closing sentences** in `physics.md`'s rows are used word for word,
  the noun and unit the item's. Report each item where one is false,
  awkward, or silent, with the sentence you would write.
- **A direction choice** offers the directions the stem names, in the stem's
  order, "neither" or "no change" only last (lint `direction-options`).
  Where the source's stem names no directions, close it with a question that
  does ("Are the two vectors parallel or antiparallel?").
- **A "use a graphical method" exercise** whose answer is a number is the
  `graphical-method` row (`physics.md`, "Answers measured on a drawing"): the
  key computed from the data and rounded to the place a careful construction
  gives, the closing naming that place, the form `sig-figs:<n>
  last-digit:<k> drawn`. **Simulate the drawing before you key it** — a few
  thousand constructions, every length off by up to 0.5 mm at a scale that
  fits a page and every angle by up to 0.5°, the final reading included — and
  put in your ledger the exact value, the range, and the share of drawings
  the item would refuse. More than about 1 percent refused is reported to
  the parent, who widens `last-digit` or the place (ruled in the pilot).
- **Numeric keys** (`chemistry.md`, "Numeric keys", "Measured quantities").
  The key is a bare number, to the figures the stem's data give — a
  whole-number datum counts every printed digit, trailing zeros included.
  Declare `sig-figs:<n> last-digit:<k>`, k by where the numbers come from; a
  count takes `whole-number`; a value read off a graph takes
  `reading:<division>` alone, the division the smallest marked one of the
  answer's axis in the figure as rendered. A power of ten is
  `a\times10^{n}`, braced. Only the final result is rounded.
  An angle, a magnitude from components, an arctangent, and a vector's
  components are counted by `physics.md`, "The figures of a measured key",
  (a) to (e), which also gives the form of a one-digit whole-number key, the
  `accept` of a tie and of a corrected key, and the `last-digit` of a value read
  from the page's own table.
  **A key that differs from the source's print only in its count of
  figures** is keyed at the data's count, with no Source note; the footer
  carries the one clause that section gives. List every one in your ledger
  under "Figures only" (item, stem's data, your key, source's print) and give
  the count in your report.
- **A key that needs $g$** (`physics.md`, "The value of $g$"): where the stem,
  its figure, and what the item repeats print no value, add
  `Use $g$ = 9.80 m/s².` before "Enter …" and compute with 9.80, three
  figures. A stem that prints a value keeps it. An item whose key is 9.8 or
  9.80 takes no sentence and is reported. List every item that carries the
  sentence, with the value the source's working used.
- **Run the arithmetic yourself** (`python3 -c`), from the stem's numbers
  and the page's own constants, before you look at the source key; record
  both in your ledger. For a vector, compute every component, its sign, and
  the quadrant of its angle. A key that differs in VALUE, sign, or direction
  is a suspected source defect: transcribe the source's key, report it, and
  the parent rules.
  `PILOT:` (no case in Sections 2.1–2.2) a key the parent has ruled wrong in
  its sign or direction takes the ordinary corrected-key Source note, which
  names the quantity and, after it, never says "sign", "direction",
  "opposite", or "reversed" (lint; `physics.md`, "The figures of a measured
  key").
- **Grade every key on the real grader before you file**:
  `node tools/verify/probe-answer.mjs --page <your page> '[["<response>","<key>","<form or empty>"]]'`
  (JSON, so each backslash is doubled). The key as a learner types it, the
  source's own writing, and for a vector both writings must be `correct`;
  the unrounded readout and a component short of figures `form`; the answer
  with its unit `unit`; a number retyped from the stem, the stem's
  expression, the reversed sign, and the swapped components never `correct`.
  **Then run the likely blunder** — a leg left out, two legs simply added,
  sine for cosine — **and every number the stem prints, typed at the KEY's
  figures** (`13` for a stem's 13.0 under a two-figure key), and the
  neighbours one and two units of the last place away. Probe again whenever a
  key, a form, or a closing changes.
  A right answer the grader refuses is reported.
- **Worked examples**: re-run every line from the line it comes from, set-up
  included — each sign, axis, quadrant, and unit derived from the words of
  the problem before you read the source's value. **A worked example never
  reuses a value it has rounded**: where a later step needs an earlier
  result, print it there with the digits carried (`chemistry.md`, "Numeric
  keys"), and report it for its Source note, saying whether the source's print
  is right at its own figures (then it has no erratum). A real-world number
  in an example's stem is a claim; list what does not reproduce. A number
  the example reads from its own drawing is transcribed and listed with what
  the data give (`physics.md`, "Worked examples and body claims").
- **`answerDisplay`** is the value with its unit, alone, in the book's
  writing (`$5.83\ \text{cm}$`) — no "$D$ =", no second form after "or" —
  and **never a later part's key**: where the source's expression holds one,
  display an equal form and keep the source's as the key; a count shows the
  bare digit. Inside math the house lint groups a number of four or more
  digits (`5{,}371`) and bans `\dfrac`: a rule in this brief or the run
  facts that a lint refuses is REPORTED, and the lint wins until the parent
  rules. **The `\dfrac` ban is on watch**: where an inline `\frac` makes a
  question worse or loses content, keep `\frac` and REPORT the item (line,
  the fraction, what is lost).
- **Multiple choice** only over a set the stem itself names, options in the
  stem's order, the key the source's; never an invented distractor. Within
  that, where the answer is yes or no, scalar or vector, or one of the
  lettered parts, it is a `multiplechoice`, not a `selfcheck`
  (`chemistry.md`, "Multiple choice stays open"). If you believe a source
  gate will not read the form, say so in your report; do not retreat to a
  `selfcheck`. A stem that also says "Explain" takes the choice, then a
  `selfcheck` (the `yes-or-no` and `choice-with-reason` rows).
- **`sortbins`** where an exercise sorts TEN OR MORE short lettered parts
  into the stem's own categories; fewer stay one `multiplechoice` per part.
- **A group of more than about twenty items is read for seams** and divided
  by `#### ` labels where its run changes kind, the items left in source
  order ("Added items", "A long group is divided").
- **`selfcheck`** carries the source solution as the model answer, its first
  letter capitalized and a closing period added and nothing else reworded,
  and 2–6 lowercase `===CHECKS===` clauses (one where the answer is one
  sentence making one point), each COPIED from the model answer as a run of
  its words (lint), each a whole statement, with its subject, that checks
  something. **One clause checks the thing the question asks, and none checks
  what it does not ask**, and a "Give
  an example of … and identify …" sample is read against each clause, not its
  opening sentence alone: where the source's sample skips half the question,
  complete it, with a Source note inside the model answer. "List the knowns"
  has a clause for every known, those the stem gives in words (from rest)
  among them. The
  bare-value and "answers may vary" forms are `chemistry.md`'s
  ("Selfchecks"). A drawing's model answer shows the source's answer figure
  with its description; its clauses state relationships — tail to head,
  which way, between which axes — never positions on the page (the `drawing`
  row).
- **Part letters do not reach the page.** A stem or model answer that names
  another part by letter names it by position ("the previous item"); a keyed
  exercise that leans on an omitted one restates that exercise's text
  verbatim in its own question ("Stems"). **A "Repeat the preceding problem
  for …" stem keeps its own words for the new condition and drops the clause of
  the restated text that contradicts it** (6.2: "only half the weight" under
  four-wheel drive).
- **Fillers** (glossary-recall `textin`, summary or body cloze,
  select-the-term multiple choice) only where an objective group is short of
  the floor, each from ONE module sentence or glossary entry you name in
  your ledger, never from an answer you derived. One exception beyond the
  floor: a headed body subsection that no source item touches gets ONE
  filler ("Added items"). Never a numeric `textin`. The four filler rules
  bind: one answer fits (grade the blank's likely rivals with
  `node -e 'import("./assets/js/lib/text/check-text.mjs").then(m=>console.log(m.checkText("<typed>","<answer>",{accept:"a|b"})))'`);
  never a word its own objective heading prints; never one half of a
  contrast pair; a select-the-term multiple choice, written as a question,
  where no cloze is unique. Never key a filler on a working word of the
  page's own stems (`vector`, `magnitude`). **Report your keyed count per
  objective group before any filler**: the floor is set from it.
- **The leak rules** are `chemistry-inherited.md`, "Leaks and each thing
  once": nothing directly above a `textin` prints its key; a hint says where
  to look and never states the key or the fact that decides the item, **and no
  hint prints the key or an `accept` member of any `textin` on the page, in its
  own group or another** (lint: its own item only). A
  magnitude's `answerDisplay` never prints the angle the next item asks; a
  vector item's display never answers a component item below it. Before you
  finish, read every hint, alt, display, and note against every key of the
  page.
- **Hints**: every item has one. It names the tool — the equation by its
  name, the table, the definition to recall, the right triangle to draw —
  never the arithmetic on the item's own numbers, a remark about this
  number's digits, the sign or quadrant of its result, or the observation
  that settles a judgment. Read the allowed/forbidden table in
  `chemistry.md`, "Hints", before you write the first one. A hint points
  only at what is on the page and holds what the learner needs; another
  section's table is named with its section, in words, since a hint holds no
  link. A hint to a text-recall item names the subsection, never "the sentence
  that follows…" or "reread the sentence" (lint, in part). **A hint shared by
  several items is read, key covered, against EVERY
  one of them**, and a member of a family whose hint differs is a tell: one
  sentence true of all.
  A hint may name vector addition by its graphical method ("place
  the vectors tail to head") but never says "add the components"
  (`hint-names-operation`). A hint that sends the learner to a rule of the
  body is checked against the key the rule gives there: one that points to
  the fourth-quadrant rule, which gives a negative angle, adds "give the
  angle in the range the question names".
- **Order inside a Practice group:** the source's keyed items first, in
  source order (Conceptual Questions, then Problems), then your added items
  (an added item goes above a keyed `selfcheck` whose model answer prints
  its key, and re-asks no `selfcheck` of the page, the body's Check Your
  Understanding included).
- **Source notes and the footer never give a key away.** A Source note
  beside an unanswered item says THAT the source's answer differs, never the
  corrected fact, the source's value, or the direction of the error, and prints
  no neighbouring item's value, nor ten times or a tenth of a key; the
  footer says what changed, never what an answer is, its sign included: it
  names a corrected value without giving it, and names an added item by where
  its sentence is, never by a sentence that holds the answer.
- **A display equation row fits the column** — about 60 rendered characters.
  A longer row is broken onto its own aligned row. **Measure every display for
  a 390 px screen before you hand the page back**, since you cannot see it in
  the Markdown: a script of yours under `$SP/` renders each one with the
  repository's KaTeX in the installed Chrome (`channel: 'chrome'`) and lists
  those wider than 342 px at 16 px type, or 308 px in an equation box.
- **An item bound to a figure** says "the figure above" and stands under
  that figure, the source's own words for the picture kept beside it ("the
  velocity-versus-time graph in the figure above"): fewer of them, and the
  source gate may not pair the item. Where the figure is higher on the page, with other figures or
  a heading between, give its `mediafigure` an `id` and make the stem's words
  for it the link: `[the table of orders of magnitude
  above](#orders-of-magnitude)` (`physics.md`, "Figures"). A part that is only an image has its `mediafigure` directly
  above its items, never under another part's.
- **A `textin` question takes no math**: a symbol there is italic (*F*,
  *v*₀) as the body prints it, and a power of ten is Unicode. An `accept`
  member is another name the module itself prints, or the key's words
  spelled another way the grader does not fold ("Exercises").
- **A body cross-reference to end-of-section exercises** names only
  exercises the page renders. An exercise answered from a linked simulation
  is a `selfcheck`.
- At most 2–3 interactive items in a row in the BODY; one source unit's
  items are not a run; the Practice block is exempt.

## 5. Verify, then report

- `npm run verify-section -- <your page>` until it prints `verified` with no
  ✗; run it again immediately before you report. **A rule that fires on
  sound content is REPORTED, not worked around**: most lints were written
  for Chemistry and adapted before any Physics page existed, and one that
  misreads physics is exactly what the parent needs to hear. A crash inside
  tool code while the gate agent is editing a lint is no verdict: run it once
  more.
  Then `npm run verify:replay`: a line it prints for your page — a key that a
  number of its own stem gives — is fixed or reported, never left for the
  parent to find (Chapter 6's Review).
  `verify-section` does not run the source gates, so the parent matches your
  items to the source's exercises by their STEMS after you report: keep each
  stem the source's words, and say which items you could not shape as the
  rows give.
- **Rulings come back to you in rounds**, each gathering several readers'
  findings. Re-read the page first, touch only your own page, re-probe every
  item whose key, form, or closing you change, re-file the ledger results
  whole, and list every item you touched, hint-only and display-only edits
  too: each one changes the item's hash.
- **Source ledger** `$SP/ledger-N.M.md`: per interactive item, the CNXML
  exercise or note id and part, the component and its row, your own
  computation and the source key side by side, the `last-digit` you chose
  and why, the probe verdicts, any adaptation; per figure, stem, `kind`,
  raster or `apfigure` and why, whether the alt was rewritten; "Figures
  only"; every suspected source defect (element id, the markup quoted from
  the raw CNXML, why, correction) and, separately, every suspected claim
  error. End with a **tally**: keyed exercises and parts, Check Your
  Understanding items, unkeyed exercises omitted, fillers by kind. The
  footer's numbers are copied from the tally.
- **Answer-ledger results** `$SP/ledger-results/N.M.json` — for the Chapter
  Review page `N.review.json` in the same folder — shaped
  `{"results":[{"hash":"…","verdict":"ok","note":"…"}]}`; hashes from
  `node tools/verify/answer-ledger.mjs list content --unverified` (a JSON
  array; filter to your page; copy the FULL hash). `ok` only after
  re-deriving the item against the CNXML; the note says where the key comes
  from (`source exercise <id> part (b)`, `Check Your Understanding <id>`,
  `glossary recall: <term>`, `cloze from summary sentence "…"`).
- **The list of source faults** `$SP/errataN/N.M.txt` (`N.review.txt` for the
  Chapter Review page), written as you go and through every rulings round: one
  line for each fault you correct, note, or leave — element id | what is wrong |
  what the page does. The errata are drafted from it.
- **Final message, ten lines at most:** counts (figures, and which are
  `apfigure`; items by kind; key terms; keyed exercises carried and unkeyed
  omitted; keyed items per objective group; "Figures only" keys), the
  `verify-section` tail line, suspected source defects and claim errors
  (count, and the path of the list of source faults), what each `PILOT:` line did on your page,
  and — most important — **every place a playbook, this brief, the run
  facts, a lint, or the grader was wrong, silent, or awkward for your
  module**, with the exact item; where that runs past ten lines, write it
  to `$SP/report-N.M.md` and point at it. Do not paste the ledger.
