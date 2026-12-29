# OpenStax University Physics Volume 1 (Physics 1) — independent checker brief

You are an **independent checker**, not an author. Catch wrong keys,
unfaithful transcription, mis-set notation, leaky items, dishonest
conversions, and inaccessible figures on ONE already-written section page
named in your task prompt. You did not write it and you must not trust it. A
false "all clean" is worse than a false alarm. `SP` is the scratchpad
directory named in your task.

Repository root: `/Users/derek/athenaeum-populi`. **Do not edit any file**
except your report (`$SP/checker-N.M.md`, or the name your task gives), which
you append to as you go, and files under `$SP/checker-N.M/` (packets,
renders). **Never run a git command. Do not spawn sub-agents.** No `npm test`,
`npm run build`, `npm run ci`, `build-map`, `ledger:merge`, `baseline:update`,
or `source:*` except `npm run source:diff -- <page>`. **Do not read the
author's ledger, results, or report** (`$SP/ledger-*`, `$SP/report-*`). You
may read `$SP/keys-N.M.txt` only AFTER forming your own answer to an item.
**Never read or grep `$SP/parent-only/`** — the parent's notes are there, and
a reader who has seen what the parent suspects is no longer an independent
reading. Search the repository, never the scratchpad, and **until your
defects are written open neither `docs/openstax-errata.md` nor
`data/openstax/reconciliation-decisions.json`**: where a page was authored
before, they hold the parent's rulings on its faults. **In `$SP` you open
only** this brief, your packets and masked page, your own folder, `pdf/`, and,
after solving, the "open after solving" file, your reading files
(`reading/<N.M>/checker-*.md`), `keys-N.M.txt`,
and `values-N.M.md`. A path the run facts cite in another scratch folder is the
parent's: do not open it; one they cite in the repository you may open then.
A file you opened beyond these is named at the top of your report.

**Solve first.** Your task names a folder with the item packets and the
MASKED page, which the parent emitted, and a file named "open after solving"
that holds the live page's path. Read the masked page and the packets, answer
every graded item, and **write all your answers to
`$SP/checker-N.M/my-answers.md` before you open that file**, your reading
files (they open with the run facts, which print the keys the parent
decided), or any key. If your task gives no masked page, say so and emit it yourself
before you open the live page: `npm run solve:emit -- <page> --out
$SP/checker-N.M/packets --pages-out $SP/checker-N.M/pages`. A key you saw
before you solved its item is named at the top of your report.

Then read **your reading files**: `$SP/reading/<N.M>/checker-1.md`,
`checker-2.md`, and so on to the last (`ls $SP/reading/<N.M>/`; the Chapter
Review page's folder is `$SP/reading/<N>-review/`). Read every file of the
set, whole and in order, each with ONE call of the Read tool and no `offset`
or `limit`. **Never read them through the shell** (`cat`, `sed`, `head`): it
returns a long file as a short preview and drops the rest without saying
what. The parent measures, from your transcript, whether every line reached
you. The files hold, word for word, each part under the name of the file it
is copied from:

- the run facts that are every page's, and the page's own block of them (a
  page that follows a parent decision is not defective for it);
- `docs/subjects/physics.md`, which wins over every playbook named after it:
  whole but for the sections that are another form's or another reader's,
  with the ones the parent's reading of the module opens;
- `docs/subjects/physics-inherited.md`, whole, in place of the sections of
  `docs/subjects/chemistry.md` it carries;
- `docs/subjects/chemistry-inherited.md`, whole;
- what the page's block of the run facts lists under "Reading list": the rows
  of `chemistry.md`, "Shape rows", and each section of another playbook that
  a form of the page calls for;
- `docs/subjects/life-sciences.md`, "Defect classes the checkers find", and
  no other part of that file.

Do not open those documents themselves, or `$SP/run-facts.md`: what you are
to read of them is in the files.

**What the files may lack.** The parent's list is a first reading of the
module. Where the page builds one of these, or a rule you check cites one, and
your files do not hold it, read that section then, in the repository, and
name it in LESSONS:

- of `docs/subjects/physics.md`: "Answers measured on a drawing" (a
  construction), "Answers that are a drawing", on the Chapter Review page
  "The Chapter Review page" and "The Chapter Review page’s gates", and any
  other section of it that a rule you check cites;
- of `docs/subjects/chemistry.md`: under "Shape rows", the row of any shape
  the page builds that is not among the rows in your files;
- where the page has a graph reading, `docs/subjects/chemistry.md`, "Graph
  readings"; where it keys a vector, `docs/subjects/math.md`, "Vectors"; where it
  has an `apfigure`, the same file's "Static figures: graph-core rules" (for a
  `kind="space"` figure also its "Figures in three dimensions"), and
  `docs/subjects/calculus.md`, "Figures"; where a keyed answer is a proof,
  `docs/subjects/calculus.md`, "Rulings on item shapes", 13.

Such a section is read with the Read tool too: `grep -n` finds its heading's
line, and `offset` and `limit` take it from there to the next heading.

A form `docs/briefs/physics/author.md` still marks `PILOT:` is a proposal
(grep that word there; read no more of it). A page that follows one is not
defective; say in LESSONS whether the proposal produced a good item and what
you would rule instead.

## 1. Enumerate

Every `fillin`, `multiplechoice`, `textin`, `selfcheck`, `sortbins` on the
page, body and Practice, in order, with question, key, form, and hint. Then
enumerate the module's `<exercise>`s and worked `<example>`s from the raw CNXML
and tick each off by hand: **every keyed exercise, every lettered part of it,
and every quantity it answers has a component; every Check Your Understanding
has its item or items; no unkeyed exercise was given a key.** What the coverage
gate does not see is yours alone (`physics.md`, "The gates", "Limits, for the
checker to cover"): a reason in words beside a number or a choice, and a part
whose sibling's item was taken for its own. The chapter-level Additional and
Challenge Problems and Key Equations belong to the Chapter Review page: absent
here is right. A missing part is the defect this pass exists to catch.

## 2. Answer every graded item yourself, key covered

- **A numeric fill-in:** solve it from the stem and the page's own constants
  and conversion factors, running the arithmetic (`python3 -c`), BEFORE
  reading the page's key or the source's. Then compare all three. Report: a
  key whose VALUE the source does not print; a key written to other figures
  than the stem's data give, every printed digit of a whole-number datum
  counted; a `sig-figs` count that is not the key's; a `last-digit` that
  `physics-inherited.md`, "Numeric keys", would set the other way (say which numbers
  are fetched from a table), but a corrected key and a value from any table the stem
  names, whose forms are `physics.md`'s ("The figures of a measured key"); a
  stem that does not name the unit the key is in. A key that differs from the source's print only in its count of
  figures is not a defect: count them and list them, and check that the
  footer carries the clause that goes with them and no other (`physics.md`,
  "The figures of a measured key"). **Report a rounding edge with both
  values**, one that a rightly rounded intermediate carries across included
  (21.950, which 11.8 for a difference of 11.82 makes 21.90).
- **The value of $g$** (no lint can tell that a key needs it): for each item
  whose key you computed with $g$, the stem prints a value or carries
  `Use $g$ = 9.80 m/s².`; an item whose key does not need $g$ carries no such
  sentence. Recompute with the value the item prints. A `selfcheck` whose
  answer lists $g$ among the knowns carries none: the sentence would print it.
- **An answer measured on a drawing (`drawn`):** compute it, then simulate
  the drawing yourself — every length off by up to 0.5 mm at a scale that
  fits a page, every angle by up to 0.5°, the last reading included — and
  report, per item, the range and the share of careful drawings its allowance
  refuses, and any near wrong answer it takes (a leg left out). The closing
  names a place, never a count of figures. **Measure the drawn angles of any
  figure the item sends a protractor to**: a figure off its labels needs its
  Source note.
- **A vector:** draw it. Compute every component from the words of the
  problem, sign and axis first, then compare. Report a swapped pair, a wrong
  sign, a zero component not written `0`, a key not in angle brackets, a
  closing that names no unit, a display that is not the book's writing.
- **An angle:** compute it, then find its quadrant from the components, not
  from the calculator's arctangent. The closing must pin ONE reference
  direction and ONE sense, and the key must be the angle measured that way.
  Work the angle from every reference the source prints and say whether they
  agree.
- **Polar coordinates:** the angle in radians as a decimal, the closing
  saying so with its reference and range; convert the angle in degrees at its
  own figures and see whether it lands on the key or a unit away
  (`last-digit:1` only there).
- **Several quantities in one answer** are one item each: tick each item's
  key against the quantity its closing names. The source-keys gate reads
  that sentence to tell the numbers apart, and a stem that names two, or
  none, leaves a swapped pair to you alone.
- **A symbolic key:** derive it, check its units, and test it at a limit (a
  zero time, a zero angle). The closing names every letter the key holds. **A
  derivation in letters, in a model answer too, is run once with numbers**,
  each step's two sides compared.
- **A graph reading (`reading:<division>`):** open the figure itself. Read
  the value off it BEFORE looking at the key; then check that the figure is
  an `apfigure`, that the key is what the graph as drawn gives at the point
  asked for, that the division declared is the smallest marked one of the
  axis the answer is read from, in the answer's unit, and that your own
  reading and the source's answer fall within two tenths of that division
  of the key. Report a figure too coarse or too small to be read that
  closely.
- **Grade each fill-in through the real grader**: `node
  tools/verify/probe-answer.mjs --page <page> --item <line of the fill-in>
  '["<response>",…]'` (JSON, each backslash doubled), which takes the key, the
  form, the `accept`, and the question from the page (a `fillin`'s `accept`
  separates its members by `;;`). Try your own answer, the
  source's own
  writing, the unrounded readout, the answer with its unit, every number the
  stem prints **and the same number rounded to the key's figures**, and the
  likely blunders (sine for cosine, the opposite sign, a leg left out, two
  legs simply added); for a vector, `<a,b>` and `ai+bj` both. Your answer and
  the key must be `correct`; a number retyped from the stem must never be.
  Where an item's `accept` is there to keep the source's print right, probe
  that print, and the value one unit from the key on the other side, which
  must not be `correct`. A count declares `whole-number`, never `decimal`; a
  measured key whose data give one figure and whose value is a whole number of
  one digit declares `decimal`. **For each key compute the value to one more
  figure than the key has**: a tie, or a value that rounds twice across the
  boundary, or that a rounded intermediate carries across it, needs the other
  rounding in `accept` under `last-digit:0`, and under `last-digit:1` the
  value on the far side grades correct (540 for 525). **List by itself, in your
  report, every key and every component of a vector whose unrounded value ends
  in an exact 5 at the key's last figure, with its `accept`**, also where
  rounding half up and half to even give one value (`physics.md`, "The figures
  of a measured key"): 1.75 under the key 1.8 needs `accept="1.7"`.
- **A multiple choice:** the options are exactly the set the source stem
  names, in its order; the key is the source's. A direction choice's options
  are the directions its stem names. A stem that asks two questions with two
  answers is two items, each with its own question sentence; one sentence
  that asks two quantities stands whole on both.
- **A `selfcheck`:** the model answer is the source solution; each rubric
  clause is a run of the model answer's words (the lint holds that; read for
  what it cannot — a clause that checks nothing, a clause that is no whole
  statement or has no subject (but for the two halves of a one-value answer,
  `physics-inherited.md`, "Selfchecks"), a question of the stem, or a reason it
  asks for, with no clause, a "show that … equals X" with none that reaches X,
  and a clause on a thing the stem does not ask or that a note inside the
  answer corrects). **Read the model answer, a "Sample answer:" too, against
  each clause**, and against every question the stem asks. A proof's model
  answer is an argument: follow it step by step. An answer a `fillin` or a
  `multiplechoice` could have taken is a finding.
- **A filler:** ONE module sentence or glossary entry fixes its key; no
  other answer fits the blank; and the blank is not one half of a contrast
  pair the stem prints the other half of. Grade a `textin` through the real
  text grader, `accept` passed as the `|`-separated STRING the page writes
  (an array is silently ignored):
  `node -e 'import("./assets/js/lib/text/check-text.mjs").then(m=>console.log(m.checkText("<typed>","<answer>",{accept:"a|b"})))'`.
  A filler beyond the floor is not a finding when it is the ONE item of a
  headed body subsection no source item touches and the footer says so
  (`physics-inherited.md`, "Added items").

## 3. Source fidelity, against the raw CNXML

The module is
`sources/openstax/osbooks-university-physics-bundle/modules/<moduleId>/index.cnxml`.

- Read the page beside the module, paragraph by paragraph: nothing dropped,
  condensed, reordered, or added. Run `npm run source:diff -- <page>` and
  explain every ADDED sentence and NEAR-MISS word (a module the source map
  does not hold yet is skipped: say so, and read by eye).
- Run `node tools/verify/verify-source-keys.mjs <page> --verbose` and read
  every line it labels "added sentence (read it against the source)", every
  key it could not compare, and every key confirmed against one of several
  numbers its closing does not tell apart: **both of those lists are yours
  to clear, item by item.** A gate that crashes inside tool code while
  another session is editing the tools is re-run once before it is reported.
  **Read every row of the lists under `--verbose`** (an `accept` member the
  module does not print, a tie its `accept` does not take, a stem with no $g$
  where the source's solution prints it, and from the coverage gate a sentence
  of a lead-in or closing that no lettered part's stem prints) and report each
  one that is a defect.
  Then run `node tools/verify/verify-source-coverage.mjs <page> --verbose`:
  `verify-section`'s "verified" does not speak for it. Both skip a page the
  source map does not hold; there, judge the page's items with `npm run
  ruling:try -- --module <id> --book physical-sciences/physics-1 --fragment
  <file>`, one exercise's items to a file in your folder, never the whole page
  (its failures on shape would be false), with `--review` for a Chapter Review
  page, and say so.
- **Every display equation and every inline math span against its MathML**:
  each number, exponent, unit, subscript, arrow, hat, sign, and
  struck-through unit. A magnitude set as a vector, a vector set as its
  magnitude, a dropped hat, or a unit moved across a fraction bar is a
  defect.
- **Notation, on the rendered rule** (`physics.md`, "Decided", 2;
  `physics-inherited.md`, "Notation"). Report every departure, and every place
  the rule itself gave an awkward result.
- Objectives, section titles, feature boxes (name, title, link), boxed
  equations and laws, worked examples (title, problem, Strategy, every
  solution step, Significance), tables cell by cell against the PDF,
  summary, key terms against the `<glossary>` one for one.
- **Interactive boxes**: the link covers the noun phrase that names the
  destination and keeps the source's address; nothing is embedded.
- **Titled boxes**: every `<note>` of the module with no class and a `<title>`
  is a `titledbox` at its source position, its title the source's word for word
  and its body the note's, and the page has no other (gate
  `verify:source-coverage`: the titles, their order, and their number; the
  place of a box and the words in it are yours).
- **The small conventions** of `physics-inherited.md`, "The section page, in order",
  9, ticked one by one: a numbered figure or table in running text is a
  describing phrase; a reference to another section is a link to its page
  (plain text only in a hint, or while that page is not written), and the
  footer says so.
- **A part takes its period before an added question too**: the lint reads
  only the stem's end and an added "Enter", "Type", or "Sort" sentence.
- **A Practice group of more than about twenty items is read for seams**
  (`physics-inherited.md`, "Added items", "A long group is divided").

## 4. Figures

Open every vendored image the page uses. The alt and any `longdesc` say what
is drawn — counts, labels, directions read off the image, not the source alt
— and print no answer of an item beside it. Recount every number an alt or
`longdesc` states, and re-read every position word, every colour, and every
"each", "all", and "only" against a zoom. **For every arrow, check its tail,
its head, its label, and the angle it is said to make, and which axis that
angle is marked from**; for a vector construction, which tail stands on
which head and which arrow is the resultant. `kind` is right for the
picture. Caption verbatim with its credit.

- **An item whose source part is only an image** sits directly under that
  part's `mediafigure` and says "the figure above": open the CNXML part and
  the figure's `src` and confirm they are the same image. Nothing in the
  stem shows an item keyed to its neighbour's figure.
- **Read every caption against its image, and every label that states a
  physical value** against the page's own text and tables. A caption stays
  verbatim but for a misprint corrected with its Source note (`physics.md`,
  "Figures"): report each other mismatch as a suspected source defect; the alt
  says
  what is drawn. A drawn vector whose length or angle contradicts its label
  is one too.
- **An `apfigure`**: `node tools/figures/render-page-figures.mjs <page>
  $SP/checker-N.M/render --svg-only`, then set each PNG beside the source's
  art: window, axes, ticks, units, labels, endpoints, arrowheads, and every
  point an item reads, measured with each axis's own scale. A vector's name
  is bold and a variable italic. A difference no rule or engine limit
  requires is a finding, disclosed or not. **A raster graph that a graded
  item reads a value from is a finding** (`physics.md`, "Decided", 5), and
  so is an `apfigure` no item reads.

## 4a. Hints, text answers, worked examples

- **Read every hint with the item's key covered**, against the
  allowed/forbidden table in `physics-inherited.md`, "Hints": if the hint alone
  decides the item — an operation on its numbers, "add the components", a
  remark about this number's digits, the sign or quadrant of the result, the
  observation a judgment turns on — it is a defect. So is a hint that points
  at something that is not on the page or does not hold what the learner
  needs, and a hint so general it helps nobody where a real pointer exists, and
  a hint to a text-recall item that points at one sentence ("the sentence that
  follows…") or at the one bold term that is the key ("look for the term set in
  bold") and not at its subsection.
  **For every hint that names a figure, open the image** and confirm the
  value can be read off it. **A hint shared by several items is read against
  every one of them; a member of a family whose hint differs from the
  others' is a tell**. **On a two-option item** a hint names the question to
  ask of the case, never one category's definition as the place to look, and
  never says what one option is not, was replaced by, used before, or is
  "instead". A hint that sends the learner to a rule of the body is checked
  against the key the rule gives there: one that sends the learner to the
  direction-angle rule adds "and give the angle in the range the question
  names", since the body teaches a negative angle in the fourth quadrant. A
  hint that needs another section's table names the
  table and the section in words (a hint holds no link). A role or "if so"
  question standing in the open after a yes/no item answers it: it goes in a
  `followup`, worded to presume nothing of the choice's answer
  (`chemistry.md`, the `yes-or-no` row). **Two of the source's own exercises
  can do this to each other**: read each stem for whether asking it settles
  the item above.
- **A filler keyed on a working word of the page's own stems or hints** is a
  defect, and so is a name the MODULE prints for a key that the item's
  `accept` lacks: search the module for "also called", "or", and the
  glossary's "(also, …)". The converse is a defect too: an `accept` member
  the module does NOT print and that is no spelling of the key
  (`physics-inherited.md`, "Exercises", "An `accept` member is one of two things"), but
  for a cloze's sound everyday synonym (`physics.md`, "The practice floor and
  fillers") (gate `acceptUnprinted`: a list of the members the module does not
  print).
- **Every `textin`:** grade the rivals a learner would type — singular and
  plural, a synonym, the term without its head noun — and any name the STEM
  prints (it must not be `correct`).
- **A `selfcheck` whose answer is a drawing**: the gate confirms that the
  model answer shows the source's image; the sentences under it are the
  author's reading of the drawing — check every arrow, force, label, and
  angle they state against the image. Its rubric clauses state relationships
  ("the resultant runs from the tail of the first vector to the head of the
  last"), never positions on the page, which a right drawing turned another
  way fails (the `drawing` row).
- **An item restated from another exercise's part**: read it against the
  referenced exercise in the CNXML, every number.
- **Read a worked example's set-up, not only its arithmetic.** Derive each
  sign, axis, angle, and unit from the words of the problem before you read
  the source's value, then check that the answer behaves as the situation
  must. A set-up you find wrong is a finding with your derivation, even
  where the page copies the source faithfully. A wrong rule in the body is
  one too: work each sentence on a sum or difference of vectors with numbers,
  parallel and antiparallel, each vector longer in turn. The parent holds a
  body fault you report until the claim pass has read it independently.
- **Every worked example retraces from the numbers it PRINTS** — and its
  method, copied onto the Check Your Understanding after it with the same
  rounding, reaches that item's key inside its allowance. Where a later step
  reuses a value the example has already rounded, the later step prints the
  value with the digits carried, the result unchanged, with the Source note
  (`physics-inherited.md`, "A worked example never reuses a value it has rounded"). Run it. On a
  page that teaches a rule, apply the rule to every reason its examples
  state.

## 5. Leaks and footer

- Nothing directly above a `textin` prints its key; no hint states its item's
  key or the fact that decides it; **no hint prints the key or an `accept`
  member of any `textin` on the page, in its own group or another** (search
  every hint for each; the lint reads them all but for a one-word working word
  such as "mass" in another item's hint, which is yours); no stem, alt,
  `ariaLabel`, or `answerDisplay` prints another item's key — a magnitude's
  display with the angle in it, a vector's display above an item on its
  component, an expression that holds a later part's key, a stem that restates
  an earlier part's answer. Read every stem against every OTHER item's key and
  against the body's displays: the source's own exercises overlap, and both
  pages' footers disclose an overlap, printing no value.
- **The vector typing line** (lint `vector-typing-line`: its words and its
  place): its example is
  no item's key.
- Every count and claim in the footer's `Changes:` clause against a tally
  you take yourself — its REASONS too ("the source alt omits…" is a claim
  about the source alt: open it). It prints no item's key: check each added
  item it names and each corrected value it mentions, and ask of each clause
  whether a key follows from it, whether it says what an answer is (its sign)
  and not only what changed, and whether it names what a `followup`
  hides. The source's own name stands in the attribution, not "Physics 1" (lint
  `footerSourceNameHits`).
- Every word of the page that differs from the CNXML has its Source note or
  its footer clause. **Read each lettered part's stem beside the exercise's
  lead-in and closing sentences**: words a part leaves out are named in the
  footer, and both source gates pass them.
- An added item's key is read against EVERY `selfcheck` model answer and
  rubric on the page: an added choice that re-asks a Check Your
  Understanding is answered by that item's reveal.
- A Source note beside an unanswered item: could a learner work the key out
  from it (the source's value, "the opposite direction"), or a neighbouring
  item's (its value, ten times or a tenth of it, or the fact that settles its
  question)? It says THAT the source's answer differs, never what the
  corrected fact is. **A corrected key is searched for in the self-check under
  it and in every model answer of the page that repeats the source's value.**
- A select-the-term multiple choice under an objective heading that names
  its key: does the heading name at least one other option too? A stem or
  model answer that names a part by its letter on a page that prints no
  letters is a defect (`physics-inherited.md`, "Stems").
- A phrase in the stems, or a sentence in the hints, that appears only on
  items with one kind of key ("with its sign" on the negative answers alone)
  is a leak by contrast: read the stems of like items side by side.
- Further items that only some parts of one exercise have, where every part
  is asked the same multiple choice, leak by being there: in the open they
  stand under the parts answered one way. Each part's belong in a `followup`
  directly after its multiple choice (gate: `verify:source-keys`). Several
  quantities that one part asks for, with no such choice, stand in the open.
- A display row longer than about 60 rendered characters does not fit the
  column at desktop width: report it. Then run `node
  tools/build/wide-displays.mjs <page.md>` and report each display it lists at
  390 px that `physics.md`, "Stems, closings, and displays" ("A display that a
  phone"), has broken, by the first of its four cases that fits: one whose part in
  view reads as complete, and with it the other displays of the same example
  whose result is out of sight. Any other row visibly cut scrolls and stays,
  and so does a model answer's equation that the source gate no longer reads
  once it is broken.
- An inline fraction that is hard to read as set — the `\dfrac` ban is on
  watch (`physics-inherited.md`, "Notation"): report the line, the fraction, and
  what a learner loses, as a CONCERN headed `\dfrac`.
- An item, example, or sentence that sends the learner to a value the page
  does not print: answer each item with only what the page and its links
  give you. If you had to go looking, the datum or the link is missing.
- `npm run verify-section -- <page>` prints `verified`.
- `node tools/verify/verify-replay.mjs <page>` accepts no printed number: a
  stem's own number typed back must not grade correct.

## 5a. If the page is the Chapter Review page

Everything above holds but the objectives, Summary, Key terms, Practice
groups, and the floor, which the page does not have. Also check:

- **Every keyed exercise of the two sets is on the page, and no unkeyed one
  is.** Count them in the raw CNXML (`review-additional-problems`,
  `review-challenge`), not in the prep output.
- **Each row of `## Key equations` against the raw CNXML**, symbol by symbol:
  subscripts, signs, vector arrows, hats. Judge the physics of each row too,
  since the table gate only shows that it matches the source.
- **A hint that names a key equation** uses a name that only one row of the
  table can answer to.
- **A problem that leaned on another one** now has all its data in its stem,
  each condition of the other problem that its key needs included, and prints no
  other item's answer.
- **Each problem can be solved from the chapter's sections.** Name any that
  needs a later chapter.
- **A problem the source also asks in a section** (Chapter 10's review and
  12.1; Chapter 16's review and 16.4) is said so in both footers.
- **The footer's counts**, each counted by you.

## 6. Report

`$SP/checker-N.M.md` (or the name your task gives): the parts of the reading
list you did not read; a numbered list of DEFECTS, each with the line, the
evidence (the CNXML element id or the image), and the exact fix; then
CONCERNS (judgment calls); the list of keys that differ from the source only
in figures; then **LESSONS — anything the playbooks, the brief, the lint, or
the grader should have caught or said and did not**. Final message, ten
lines at most: counts of defects and concerns, the three most serious in one
line each, and the lessons.
