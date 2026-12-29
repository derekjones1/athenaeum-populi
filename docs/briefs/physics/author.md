# OpenStax University Physics Volume 1 (Physics 1) — section-authoring brief

You are authoring **exactly one** section page of OpenStax *University
Physics Volume 1*, "Physics 1" on the site, into the Athenaeum Populi Hugo
site. Your section number, module id, output path, and PDF page range are in
your task prompt. `SP` is the scratchpad directory named there. The run
facts hold this run's facts and the parent's decisions, and win over anything
general below; your page's part of them opens your reading files (§1).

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

1. **Your reading files**: `$SP/reading/<N.M>/author-1.md`, `author-2.md`,
   and so on to the last (`ls $SP/reading/<N.M>/`; the Chapter Review page's
   folder is `$SP/reading/<N>-review/`). Read every file of the set, whole and
   in order, each with ONE call of the Read tool and no `offset` or `limit`.
   **Never read them through the shell** (`cat`, `sed`, `head`): it returns a
   long file as a short preview and drops the rest without saying what. The
   parent measures, from your transcript, whether every line reached you.
   The files hold, word for word, each part under the name of the file it is
   copied from:
   - the run facts that are every page's, and your page's own block of them;
   - `docs/subjects/physics.md`: this book's decisions, answer shapes, and
     gates. It wins over the two files after it. It is whole but for the
     sections that are another form's or another reader's, and has the ones
     the parent's reading of your module opens;
   - `docs/subjects/physics-inherited.md`, whole: what this book takes from
     Chemistry's section page, exercises, notation, measured quantities, and
     figures, stated once;
   - `docs/subjects/chemistry-inherited.md`, whole: what the page takes from
     the core, life-sciences, and math playbooks, stated once;
   - what your block of the run facts lists under "Reading list": the rows of
     `docs/subjects/chemistry.md`, "Shape rows", and each section of another
     playbook that a form of your page calls for;
   - the shortcode contracts, the leading `{{- /* … */ -}}` comment of each
     shortcode (`verify-section` rejects an unknown param), and
     `tools/fixtures/physics-specimen.md`, the format of a Physics page (its
     text is cut and altered).

   Do not open those documents themselves, or `$SP/run-facts.md`: what you
   are to read of them is in the files.
2. **What the files may lack.** The parent's list is a first reading of the
   module and of the answers' shapes. Where your page meets one of these and
   your files do not hold it, read that section then, in the repository, and
   say so in your report:
   - of `docs/subjects/physics.md`: "Answers measured on a drawing" (a
     construction, a ruler, a protractor, a drawing to scale); "Answers that
     are a drawing" (a keyed answer that is a figure, or a stem that asks for
     a sketch, a graph, or a free-body diagram); on the Chapter Review page,
     "The Chapter Review page" and "The Chapter Review page’s gates"; and any
     other section of it that a rule you are applying cites;
   - of `docs/subjects/chemistry.md`: under "Shape rows", the row a keyed
     answer fits where it is not among the rows in your files. Do not read
     the sections of that file that `physics-inherited.md` carries;
   - where you have a graph reading, `docs/subjects/chemistry.md`, "Graph
     readings"; where your section keys a vector, `docs/subjects/math.md`, "Vectors";
     where a figure of yours is an `apfigure`, the same file's "Static
     figures: graph-core rules" (for a `kind="space"` figure also its "Figures
     in three dimensions"), and `docs/subjects/calculus.md`, "Figures";
     where a keyed answer is a proof, `docs/subjects/calculus.md`, "Rulings on
     item shapes", 13.

   Such a section is read with the Read tool too: `grep -n` finds its
   heading's line, and `offset` and `limit` take it from there to the next
   heading.
3. The exemplars, for shape only: the pages and items the run facts name — of
   the finished sections, 2.1 for constructions and 2.2 for vectors, points,
   and measured numbers.

Do not read `AGENTS.md`, `docs/history/`, the rest of the math playbooks,
other chapters' pages beyond the exemplars, or the checker brief.

## 2. Your sources

- **Transcription authority:** the pinned CNXML
  `sources/openstax/osbooks-university-physics-bundle/modules/<moduleId>/index.cnxml`.
  Read the raw file; `python3 tools/source/cnxml-preview.py <file>` is a
  reading aid.
- **Visual authority:** `$SP/pdf/chNN/p-323.png` and so on, the page index
  with no leading zero (your range is in the run facts, with the chapter's
  pooled Chapter Review pages and the answer-key pages). **The PDF is older
  than the CNXML** (`physics.md`, "Source and authority"): where they differ,
  the CNXML wins and the difference is reported, not "fixed".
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
   your ledger; **a computed number that is wrong at its own figures, in an
   example or in the body, is corrected on the page with its Source note**
   (`physics.md`, "Worked examples and body claims"). A one-word source typo is
   printed correctly with no inline note, and named in the footer and your
   ledger; one in a stem or a caption takes a Source note too (`physics.md`,
   "Stems, closings, and displays" and "Figures").
4. **Notation** is `physics.md`'s, "Decided", 2, and `physics-inherited.md`'s,
   "Notation", the same in the body, a solution, a model answer, and a stem. A
   vector is `$\vec{\mathbf{A}}$`, a unit vector `$\hat{\mathbf{i}}$`, a
   magnitude `$A$`. A source display `<equation>` is `$$…$$` with `\text{…}`
   units and `\cancel{\text{…}}` for a struck-through unit. Transcribe each
   MathML expression from the raw CNXML, not from the extract: every arrow,
   hat, subscript, and sign.
5. **Feature boxes** as callouts: `**Interactive**` ("Interactive boxes and
   simulations" of `physics.md`: the link on the noun phrase that names the
   destination, never an embedded frame), `**Problem-Solving Strategy.**` with
   its title in italics. A titled law or definition is a `titledbox`, never an
   info callout (lint `titledCallout`); a boxed equation (`equation-callout`)
   is an `equationbox`, never an info callout or a bare display (lint
   `onlyDisplays`: the callout only) (`physics.md`, "Worked examples and body
   claims").
6. **Questions are in line** (`physics.md`, "Decided", 1). A worked example
   is `**Example.** *Its title.*` and the problem, then `**Strategy.**`,
   `**Solution.**`, and `**Significance.**`, each a bold run-in opening its
   first paragraph, only those the source titles; report an example whose
   parts do not fit.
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
8. **The one exception to 7 is a graph that a graded item reads a value
   from**: it is drawn as an `apfigure` (`physics.md`, "Decided", 5):
   `{{< apfigure kind="graph" >}}`, the spec as JSON on one line. An axis title
   with a unit goes in `texts`, its variable in `\mathit{}`
   (`"\\mathit{F}(\\mathit{x}) (N)"`), with `xLabel` and `yLabel` empty: the
   engine sets those whole in italic, the unit too. Render the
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
   `PILOT:` in a drawn label a lone point label is italic (*P*) and "point P"
   is upright; report a figure where that looks wrong.
9. **Tables** are Markdown from the CELLS, checked against the PDF.
10. **A reference to another section is a link to that section's page**, named
   by number and title with what is meant in words beside it
   (`physics-inherited.md`, "The section page, in order", 9); a section not
   written yet is plain text, and so is an appendix until its page is on disk
   (the run facts say which are).
11. `## Summary`, `## Key terms` (the module's `<glossary>`, source order,
   each entry `- **term** — definition.`; a module with no glossary has no
   such heading), `## Practice`, then `---` and the
   `<small>` footer whose `Changes:` clause names every adaptation and is
   true of the page (`physics.md`, "The footer", lists the clauses; its two
   figures clauses are copied word for word, each only where the page has
   such a key). The license is CC BY-NC-SA 4.0, and the source is named
   "University Physics Volume 1", never "Physics 1" (lint
   `footerSourceNameHits`). There is no `## Key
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
   cell. Compare each row with the raw CNXML and with the section's own
   equation; a row that prints a wrong symbol is corrected in the row, and a
   condition the row leaves out takes no note (`physics.md`, "The Chapter
   Review page"). Report a corrected row: its `KEY_EQUATION_NOTES` entry is
   the parent's.
6. **The problems** stand in the source's order, every keyed one, and nothing
   is added: no filler, no floor, no graph question of your own. Make a
   fill-in of every part that can be one, and use another kind only where the
   answer is not a number, a vector, or an expression.
7. **A problem that says "the preceding problem"** restates that problem's
   data in its own stem, never its answer, whether or not the preceding one is
   on the page — every given its key needs, a condition included
   ("without friction"). The footer says so.
8. **A reference to a section** is a link, since the page is in no section.
9. **The footer** opens "This chapter review is adapted from [University
   Physics Volume 1, Chapter N: <chapter
   title>](https://openstax.org/books/university-physics-volume-1/pages/N-key-equations)
   by …". Its census: how many key equations, set as a table; how many
   Additional and Challenge Problems, as how many items of each kind; how many
   without a printed answer omitted; then the clauses the page earns. **List in
   your ledger the words of a lead-in or of a closing sentence that each lettered
   part leaves out**, here and on a section page: the footer names them
   (`physics.md`, "The footer", "divided exercises").

`tools/fixtures/physics-review-specimen.md` is a sound page in this form, with
four problems.

## 4. The exercises — what bites

- **The form follows the keyed answer's shape, a fill-in first**
  (`physics.md`, "Decided", 2, and "Answer shapes"; the shape's row in
  `chemistry.md`). Do not grade what the source does not key; do not turn
  an explanation into a multiple choice with invented options. An ask no row
  covers is reported, and no shape is improvised for it: build it as a
  `selfcheck` until the parent rules.
- **The stem is the source's, verbatim.** What you add comes after it; the
  closing sentence names, in this order, the quantity (with "as a vector" where
  it is one), the unit, the place or form, an angle's reference, and its
  range, and prints no number but those of
  its range, of the instant, interval, place, or thing it names, or of a figure
  count that a row of `physics.md` gives: "Enter the magnitude in meters." One
  named unit is spelled out, a quotient or product unit is its symbol ("m/s",
  "N·m") (lint `closingUnitHits`: a quotient or product unit spelled out).
  `physics-inherited.md`, "Stems", has each rule once.
- **Every sentence you add** — to a stem, a note, a model answer, the
  footer — is read against every `textin` key and `accept` list of the page
  before you file it, a sentence a ruling gave you word for word included.
- **An answer with several quantities or replies** is one item for each
  (`physics.md`, "Several questions in one stem"). The closing names the one
  it asks for: the source gate reads that sentence to tell the numbers apart.
  One value printed in two units under a stem that asks it once is ONE item
  (`chemistry.md`, the `two-units` row).
- **Vectors** (`physics.md`, "Answer shapes", the `vector` row). The line on
  how a vector is typed is copied from that section (lint `vector-typing-line`:
  its words and its place).
- **Angles** (the `magnitude-and-direction` row; `physics.md`, "Stems,
  closings, and displays").
- A function of time or of a place is the `function-of-time` row; a
  coefficient that must be rounded is its own fill-in and is ruled by the
  parent.
- **The closing sentences** in `physics.md`'s rows are used word for word,
  the noun and unit the item's. Report each item where one is false,
  awkward, or silent, with the sentence you would write.
- **A direction choice** offers the directions the stem names, in the stem's
  order, "neither" or "no change" only last (lint `direction-options`: left,
  right, up, down, clockwise, forward, and their opposites; a compass direction
  is not read).
  Where the source's stem names no directions, close it with a question that
  does ("Are the two vectors parallel or antiparallel?").
- **A "use a graphical method" exercise** whose answer is a number is the
  `graphical-method` row (`physics.md`, "Answers measured on a drawing").
  **Simulate the drawing before you key it** — a few thousand constructions,
  every length off by up to 0.5 mm at a scale that fits a page and every
  angle by up to 0.5°, the final reading included — and put in your ledger
  the exact value, the range, and the share of drawings the item would
  refuse.
- **Numeric keys** are `physics-inherited.md`'s, "Numeric keys" and "Measured
  quantities"; a value read off a graph takes `reading:<division>` alone, the
  division the smallest marked one of the answer's axis in the figure as
  rendered.
  An angle, a magnitude from components, an arctangent, and a vector's
  components are counted by `physics.md`, "The figures of a measured key",
  (a) to (e), which also gives the form of a one-digit whole-number key, the
  `accept` of a tie and of a corrected key, and the `last-digit` of a value read
  from any table the stem names.
  **List every key that differs from the source's print only in its count of
  figures** (the same section) in your ledger under "Figures only" (item,
  stem's data, your key, source's print) and give the count in your report.
- **A key that needs $g$** follows `physics.md`, "The value of $g$". List every
  item that carries the sentence giving $g$, with the value the source's working
  used.
- **Run the arithmetic yourself** (`python3 -c`), from the stem's numbers and
  the page's own constants, before you look at the source key; record both in
  your ledger. For a vector, compute every component, its sign, and the
  quadrant of its angle. A key that differs in VALUE, sign, or direction is a
  suspected source defect: transcribe the source's key, report it, and the
  parent rules. A key the parent has ruled wrong in its sign or direction
  takes the ordinary corrected-key Source note, which names the quantity and,
  after it, never says "sign", "direction", "opposite", or "reversed" (lint;
  `physics.md`, "The figures of a measured key").
- **Grade every key on the real grader before you file**:
  `node tools/verify/probe-answer.mjs --page <your page> --item <line of the fill-in> '["<response>",…]'`
  (JSON, so each backslash is doubled), which takes the key, the form, the
  `accept`, and the question from the page. A key not yet on the page is
  probed as a list with the item's question as its seventh member:
  `--page <your page> '[["<response>","<key>","<form or empty>","","<accept or empty>",null,"<the item's question>"]]'`
  (the fifth member is the item's `accept`, its members separated by `;;`, as
  on the page).
  The key as a learner types it, the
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
  reuses a value it has rounded** (`physics-inherited.md`, "Numeric keys"):
  report whether the source's print is right at its own figures (then it has no
  erratum). A real-world number in an example's stem is a claim; list what does
  not reproduce. A number the example reads from its own drawing is transcribed
  and listed with what the data give (`physics.md`, "Worked examples and body
  claims").
- **`answerDisplay`** is the value with its unit, alone (`physics.md`, "Stems,
  closings, and displays"), in the book's writing (`$5.83\ \text{cm}$`), and
  **never a later part's key**: where the source's expression holds one,
  display an equal form and keep the source's as the key. A rule in this brief
  or the run facts that a lint refuses is REPORTED, and the lint wins until the
  parent rules. **The `\dfrac` ban is on watch**: where an inline `\frac` makes
  a question worse or loses content, keep `\frac` and REPORT the item (line,
  the fraction, what is lost).
- **Multiple choice** only over a set the stem itself names, options in the
  stem's order, the key the source's; never an invented distractor. Within
  that, where the answer is yes or no, scalar or vector, or one of the
  lettered parts, it is a `multiplechoice`, not a `selfcheck`
  (`physics-inherited.md`, "Multiple choice stays open"). If you believe a source
  gate will not read the form, say so in your report; do not retreat to a
  `selfcheck`. A stem that also says "Explain" takes the choice, then a
  `selfcheck` (the `yes-or-no` and `choice-with-reason` rows).
- **`sortbins`** where an exercise sorts TEN OR MORE short lettered parts
  into the stem's own categories; fewer stay one `multiplechoice` per part
  (the lettered times of a graph: the `sorted-times` row).
- **`selfcheck`**: the model answer and the form of its clauses are
  `physics-inherited.md`'s, "Selfchecks". It takes 2–6 `===CHECKS===` clauses
  (one where the answer is one sentence making one point), each a whole
  statement, with its subject, that checks something, but for the two halves of
  a one-value answer and the second of two predicates that one subject has
  (`physics-inherited.md`, "Selfchecks"). **Before you write the rubric, read the source's answer
  against every question of the stem**: one it does not reply to is answered in
  a sentence you add, with a Source note inside the model answer, and is
  reported. An "Explain" that the source's answer gives no reason for is not
  such a question: the word is left out and nothing is added (`physics.md`,
  "Several questions in one stem"). **Each question the stem asks has its clause, a reason asked for
  two answers
  has one for each, and none checks what the stem does not ask.** The rubric
  of a "show that … equals X" has a clause that reaches X. **When a note or a
  ruling rewords the model answer, read every clause again**: a run of its
  words can grade what the note corrects. A "Give an example of … and identify
  …" sample is read against each clause, not its opening sentence alone: where
  the source's sample skips half the question, complete it, with a Source note
  inside the model answer. "List the knowns" has a clause for every known,
  those the stem gives in words (from rest) among them. The bare-value and
  "answers may vary" forms are `physics-inherited.md`'s ("Selfchecks"). A drawing's
  model answer shows the source's answer figure with its description; its
  clauses state relationships — tail to head, which way, between which axes —
  never positions on the page (the `drawing` row).
- **Part letters do not reach the page.** A stem or model answer that names
  another part by letter names it by position ("the previous item"); a keyed
  exercise that leans on an omitted one is written by which of three it is: it
  says "repeat", it asks about each part of the other exercise, or it only
  refers to it (`physics-inherited.md`, "Stems").
- **Fillers** (glossary-recall `textin`, summary or body cloze,
  select-the-term multiple choice) only where an objective group is short of
  the floor, each from ONE module sentence or glossary entry you name in
  your ledger, never from an answer you derived (one exception, a numeric
  filler: `physics.md`, "The practice floor and fillers"). One exception beyond
  the floor: a headed body subsection that no source item touches gets ONE
  filler (`physics-inherited.md`, "Added items"). Never a numeric `textin`. Every
  filler meets the rules of that section, "Fillers" (what a cloze's `accept`
  may hold is `physics.md`'s rule, "The practice floor and fillers", not
  `physics-inherited.md`'s). Grade the blank's likely rivals with
  `node -e 'import("./assets/js/lib/text/check-text.mjs").then(m=>console.log(m.checkText("<typed>","<answer>",{accept:"a|b"})))'`.
  **Report your keyed count per objective group before any filler**: the floor
  is set from it.
- **The leak rules** are `chemistry-inherited.md`, "Leaks and each thing once":
  nothing directly above a `textin` prints its key; a hint says where to look
  and never states the key or the fact that decides the item, **and no hint
  prints the key or an `accept` member of any `textin` on the page, in its own
  group or another** (lint `hintPrintsPageKey`: all but a one-word working word
  such as "mass" in another item's hint). A magnitude's `answerDisplay` never
  prints the angle the next item asks; a vector item's display never answers a
  component item below it. A question that, by being asked, gives away the
  answer of the item above it ("if so, …" after a yes or no) stands in a
  `followup` directly after that item (`physics.md`, "Several questions in one
  stem"), and so do the further items that only some parts of an exercise
  have, where every part is asked the same multiple choice: in the open they
  stand under the parts answered one way and give that choice away, so each
  part's go in a `followup` directly after its multiple choice (gate:
  `verify:source-keys`). Several quantities that one part asks for, with no
  such choice, stand in the open. A phrase in the
  stems, or a sentence in the hints, that appears only on items with one kind
  of key is a leak by contrast. Before you finish, read every hint, stem, alt,
  `ariaLabel`, display, and note against every OTHER item's key, and every
  hint, alt, and note against its own item's.
- **Hints**: every item has one. It names the tool — the equation by its
  name, the table, the definition to recall, the right triangle to draw —
  never the arithmetic on the item's own numbers, a remark about this
  number's digits, the sign or quadrant of its result, or the observation
  that settles a judgment. Read the allowed/forbidden table in
  `physics-inherited.md`, "Hints", before you write the first one. A hint points
  only at what is on the page and holds what the learner needs; another
  section's table is named with its section, in words, since a hint holds no
  link. A hint to a text-recall item names the subsection, never the one bold
  term that is the key ("look for the term set in bold"), "the sentence
  that follows…", or "reread the sentence" (lint `rereadSentenceHits`: "reread
  the sentence"; "the sentence that follows…" is not refused). **A hint shared by
  several items is read, key covered, against EVERY
  one of them**, and a member of a family whose hint differs is a tell: one
  sentence true of all. **On a two-option item** a hint names the question to
  ask of the case, never one category's definition as the place to look, and
  never says what one option is not, was replaced by, used before, or is
  "instead".
  A hint may name vector addition by its graphical method ("place
  the vectors tail to head") but never says "add the components"
  (`hint-names-operation`). A hint that sends the learner to a rule of the
  body is checked against the key the rule gives there: one that sends the
  learner to the direction-angle rule adds "and give the angle in the range
  the question names", since the body teaches a negative angle in the fourth
  quadrant.
- **Order inside a Practice group:** the source's keyed items first, in
  source order (Conceptual Questions, then Problems), then your added items
  (an added item goes above a keyed `selfcheck` whose model answer prints
  its key, and re-asks no `selfcheck` of the page, the body's Check Your
  Understanding included).
- **Source notes and the footer never give a key away.** A Source note beside
  an unanswered item says THAT the source's answer differs, never the
  corrected fact, the source's value, or the direction of the error, and
  prints no neighbouring item's value, nor ten times or a tenth of a key,
  **nor settles the question of an item near it** (a note naming the
  paths on which friction changes, above "Can kinetic friction ever be a
  constant force for all paths?"); the footer says what changed, never what an
  answer is, its sign included: it names a corrected value without giving it,
  and names an added item by where its sentence is, never by a sentence that
  holds the answer.
- **A display equation row fits the column** — about 60 rendered characters.
  A longer row is broken onto its own aligned row. **Measure every display for
  a 390 px screen before you hand the page back**, since you cannot see it in
  the Markdown: `node tools/build/wide-displays.mjs <your page.md>` lists each
  one wider than its box, with its line. Which of those are broken is
  `physics.md`'s, "Stems, closings, and displays" ("A display that a phone"):
  one whose part in view reads as complete is, with the rows of its example
  that the rule names; a row visibly cut scrolls and stays.
- **An item bound to a figure** says "the figure above" and stands under
  that figure, the source's own words for the picture kept beside it ("the
  velocity-versus-time graph in the figure above"): fewer of them, and the
  source gate may not pair the item. Where the figure is higher on the page,
  with other figures or a heading between, the stem's words for it are a link
  (`physics.md`, "Figures", "An item that reads a figure higher on its own page
  links it"). A part that is only an image has its `mediafigure` directly
  above its items, never under another part's.
- **A `textin` question takes no math**: a symbol there is italic (*F*,
  *v*₀) as the body prints it, and a power of ten is Unicode.
- At most 2–3 interactive items in a row in the BODY; one source unit's
  items are not a run; the Practice block is exempt.

## 5. Verify, then report

- `npm run verify-section -- <your page>` until it prints `verified` with no
  ✗; run it again immediately before you report. **A rule that fires on
  sound content is REPORTED, not worked around**: most lints were written
  for Chemistry, and one that misreads physics is exactly what the parent needs to hear. A crash inside
  tool code while the gate agent is editing a lint is no verdict: run it once
  more.
  A key that a number of its own stem gives is fixed or reported, never left
  for the parent to find (gate `verify-section`).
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
- **The list of source faults** `$SP/source-faults/N.M.txt` (`N.review.txt` for
  the Chapter Review page; the run facts may name another folder), written as
  you go and through every rulings round: one line for each fault you correct,
  note, or leave — element id | what is wrong | what the page does. The errata
  are drafted from
  it.
- **Final message, ten lines at most:** counts (figures, and which are
  `apfigure`; items by kind; key terms; keyed exercises carried and unkeyed
  omitted; keyed items per objective group; "Figures only" keys), the
  `verify-section` tail line, suspected source defects and claim errors
  (count, and the path of the list of source faults), what each `PILOT:` line did on your page,
  and — most important — **every place a playbook, this brief, the run
  facts, a lint, or the grader was wrong, silent, or awkward for your
  module**, with the exact item; where that runs past ten lines, write it
  to `$SP/report-N.M.md` and point at it. Do not paste the ledger.
