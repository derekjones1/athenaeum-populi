# OpenStax Chemistry 2e — section-authoring brief

You are authoring **exactly one** section page of OpenStax *Chemistry 2e*
into the Athenaeum Populi Hugo site. Your section number, module id, output
path, and PDF page range are in your task prompt. `SP` is the scratchpad
directory named in your task; `$SP/run-facts.md` holds this run's facts and
the parent's decisions, and wins over anything general below.

Repository root: `/Users/derek/athenaeum-populi`. Work from
it. Write only your own page and files under `$SP/` whose names start with
your section number.

**Never run a git command of any kind, not even a read-only one. Do not
spawn sub-agents.** Do not run `npm test`, `npm run ci`, `npm run build`,
`baseline:update`, `ledger:merge`, `validate`, or any `source:*` command. Do
not edit the chapter `_index.md`, the errata file, the media manifest, the
playbooks, a tool, or another section. `npm run verify-section -- <your
page>` is the one command you run repeatedly.

**Every keyed source exercise reaches your page**, one component per
lettered part. The unkeyed ones are omitted and counted in the footer. Count
the module's exercises before you write the Practice block and again before
you write the footer; every number the footer states is one you re-derived.

**Write your content file within your first ~20 tool calls and iterate on it
in place** — a killed agent with a file on disk is resumable. Write a long
section subsection by subsection; after each batch of edits, grep your file
to confirm the bytes landed (several agents write to this tree at once).

## 1. Read, in this order — and only this

1. `$SP/run-facts.md`.
2. `docs/subjects/chemistry.md` — from the top through "Notation", and
   "Figures": the rules you write to. Two parts are read on demand, **only
   what the run facts list for your section** ("Reading list"): the rows
   under "Shape rows", which `node tools/source/chemistry-shapes.mjs
   <chapter> --rows <N.M>` prints whole, and under "Graded items" its
   opening lines and the form sections listed, each one whole. The list is
   a first reading of the answers' shapes: where a keyed answer fits
   another shape of the table in "Exercises", read that row and the form it
   names then, and say so in your report. Not "Appendices", "Knowledge
   checks", or "What is still open".
3. `docs/subjects/chemistry-inherited.md`, whole: what this book takes
   from the core, life-sciences, and math playbooks, stated once. You do
   not open those playbooks.
4. The shortcode contracts: only the leading `{{- /* … */ -}}` comment of
   `layouts/shortcodes/fillin.html`, `multiplechoice.html`, `textin.html`,
   `selfcheck.html`, `mediafigure.html`, and `sortbins.html` or
   `followup.html` where you use one; `verify-section` rejects an unknown
   param.
5. The exemplars named in the run facts, for shape only: the chapter 1
   pages it names, and — where your module keys the shape — the chapter 2
   ITEMS it names, found by their stems. Of a chapter 2 page read only the
   named item and the few lines around it (its figure, its `followup`).

Do not read `AGENTS.md`, `docs/history/`, the other subject playbooks, other
chapters' pages beyond the exemplars, or the checker brief.

## 2. Your sources

- **Transcription authority:** the pinned CNXML
  `sources/openstax/osbooks-chemistry-bundle/modules/<moduleId>/index.cnxml`.
  Read the raw file; `tools/source/cnxml-preview.py` drops cross-references
  and TeX spaces.
- **Visual authority:** `$SP/pdf/chNN/p-00NN.png` (your range is in the run
  facts; the chapter's pooled Key Terms, Key Equations, Summary, and
  Exercises pages and the answer-key pages are listed there too). **The PDF
  is older than the CNXML** (playbook "Source and authority"): where they
  differ, the CNXML is the corrected text: follow it and do not report the
  difference as a defect.
- **Pre-extracted by the parent** (a convenience, never the authority):
  `$SP/keys-N.M.txt` — objectives, section titles, feature boxes, figures
  with stem, alt, and caption, images outside figures, tables, worked
  examples with each Check Your Learning and its source answer, the summary,
  key equations, the glossary in source order, and every exercise with its
  source key or "unkeyed".
- **Figures:** vendored under `static/media/chemistry/`; every stem with its
  source alt and caption is in `data/media/chemistry.json`. **Open every
  image you use** (`Read` displays a `.webp`). `src` is `chemistry/<stem>`.
  The manifest's `kind` says `photo` for every image; set `kind` from the
  picture on every figure.

## 3. What you produce — one file, in this order

The skeleton, the callout forms, the example form, the notation, and the
footer are the playbooks'. What follows is what they do not print or what
goes wrong.

1. Frontmatter: `title`, `description` (`>-` folded, ending "— adapted from
   OpenStax Chemistry 2e, Section N.M."), `source_section: "N.M"`,
   `weight: M`.
2. Objectives callout, source order and wording (`<md:abstract>`).
3. Full exposition in source order, `##` per `<section>` title, transcribed
   faithfully — no condensing, no improving, no added claim. Bold every
   `<term>` at its defining occurrence. **A factual claim you believe wrong
   is transcribed as printed** and listed under "suspected claim errors" in
   your ledger. A one-word source typo in running text is printed correctly
   with no inline note, and named in the footer and your ledger; a misprint
   in a stem or a figure caption takes a Source note as well (playbook
   "Source defects and Source notes", "A misprint in a source stem or
   figure caption").
4. **Notation** (playbook "Notation") — the rule is one line: a formula in a
   sentence is Unicode text, a formula inside math is `\ce{…}`. A quantity
   in a sentence is prose (`15.00 g`, `−28.1 °F`, `1,000 mL`), and a symbol
   given its value there — body, solution, model answer, or stem — is the
   symbol in math and the rest prose (`$q$ = −2.9 kJ`, never
   `$q = -2.9\ \text{kJ}$`; the lint refuses it); a numeric
   exponent is math (`$1.2 \times 10^{-3}$`); a source display `<equation>`
   is `$$…$$` with `\text{…}` units and `\cancel{\text{…}}` for a
   struck-through unit. Transcribe each MathML expression from the raw
   CNXML, not from the extract.
5. Feature boxes and worked examples in the playbook's forms. A Check Your
   Learning becomes the interactive item or items its keyed answer's shape
   calls for, directly after the example's solution.
6. Figures as `mediafigure`: caption verbatim with its credit; `alt` ≤ 600
   plain-text characters written from the IMAGE — every count ("six boxes,
   seven arrows") taken by counting, and every "each", "all", "only", and
   "gone", every position word ("above", "between", "below"), and every
   colour re-read against a zoom of the exact object, not its
   neighbourhood ("dark-crusted" for a golden-brown pudding;
   "the dish glows orange" for the flame beside a dish that stays silver;
   a column described "above, between, and below" that ended at the
   bottom pair); a footer reason of the form "the source
   alt says X, the drawing does not" is true of the DRAWING — re-open it
   before you write the clause; an alt directly above an item never
   states what the item asks for; `kind` explicit;
   `eager="true"` on the first only. A `longdesc` for a multi-panel or
   label-dense figure, written from an inventory of the image you put in
   your ledger first. Refer to a figure by describing it, never by number.
7. Tables as Markdown from the CELLS, checked against the PDF.
   **A reference to an appendix is a link** to its page in this book
   (playbook "The section page, in order", rule 9; the run facts list the
   appendices your module links and their paths). **So is any place the content
   asks the learner to consult what an appendix holds, whether or not the
   source links it**: "Using the periodic table, …" on a page that shows
   no periodic table links those words to Appendix A; an item that needs
   a value from any OTHER appendix (a formation enthalpy, a constant the
   page lacks) links the phrase naming it to the appendix that has it
   (the site opens a table appendix over the page; add no sentence
   about that).
   The source's words stay as they are and the link is added to them; a
   stem with no words that name the thing takes the one linked
   parenthesis of rule 9 ("Where the stem has no words that name the
   thing"). Every item that needs the link carries it, and the footer
   says so. **An item that
   needs only atomic masses or other periodic-table data and names no
   table gets nothing** — a molar mass, a percent composition, an element
   for an atomic number: every page of the book carries the table as a
   control in the rail. Never add a sentence that points to it ("Use the
   periodic table."); the lint refuses it. **A reference to another
   section is a link to that section's page** (same playbook rule; the
   run facts list the path of every section page on disk and of your
   chapter's): the section by number and title, what is meant named in
   words beside it — "the table of specific heats of common substances in
   [Section 5.1 Energy Basics](/physical-sciences/chemistry/05-thermochemistry/01-energy-basics/)".
   A section not written yet is plain text, and the footer says the
   references are linked.
8. `## Summary`, `## Key equations` (only if the module has that section),
   `## Key terms` (the module's `<glossary>`, source order), `## Practice`,
   then `---` and the `<small>` footer whose `Changes:` clause names every
   adaptation and is true of the page.

## 4. The exercises — what bites

- **The form follows the keyed answer's shape** — the table in playbook
  "Exercises" and the shape's row under "Shape rows". Do not grade what the source does not key; do not turn an
  explanation into a multiple choice with invented options.
- **The stem is the source's, verbatim.** What you add comes after it;
  the closing sentence prints no number: "Enter the volume in liters." A
  datum the source assumes and the module never states goes in the stem in
  parentheses (playbook "Stems"). A lettered part's stem is
  the lead-in followed by that part, with the letter dropped. One named
  unit is spelled out, a quotient or product unit is its symbol ("g/mL");
  "with its sign" is never written (lint); a part that leans on an earlier
  part restates that part's given data inline, never in a parenthetical
  sentence and never its answer; an equation set inline ends its sentence
  with a period (lint). Playbook "Stems" has each rule once.
- **Run the arithmetic yourself** (`python3 -c`), from the stem's numbers
  and the book's own conversion factors, before you look at the source key;
  record both in your ledger.
- **Numeric keys.** The key is a bare number, to the figures the stem's data
  give — from chapter 2 on a whole-number datum counts every printed digit,
  trailing zeros included (180 L is three figures) — and a source answer
  printed to another count is reported to the parent as a correction, never
  copied (9.2's tank: 349 bar, where the source prints 350); the stem names
  the unit. Declare `sig-figs:<n> last-digit:<k>` (playbook "Measured
  quantities" and the `last-digit` rule in "Exercises"); a count takes
  `whole-number`; a logarithm (a pH, a pOH, a pK) takes `decimal-places:<n>`
  in place of `sig-figs:<n>` (lint; playbook "Measured quantities"); an ion's
  charge, a bond order, and a counted probability take the form their rows
  name (`charge`, `bond-order`, `probability`); a value the question has the
  learner read off a graph takes `reading:<division>` alone (playbook "Graph
  readings": the key is what the curve as drawn shows, the division is
  the answer axis's smallest marked one, read from the figure as rendered —
  report both numbers and where you read them). A key with a power of ten is
  `a\times10^{n}` with a braced exponent.
- **A key that depends on an atomic mass is what this book's periodic table
  gives** (`data/chemistry/elements.json`, printed in Appendix A), by the one
  method of playbook "Numeric keys" ("A numeric key is what this book's own
  data give: one data set, one right answer"): `node
  tools/verify/molar-mass.mjs "<formula>"` for every molar mass, never by
  hand; that rounded sum carried unrounded; an earlier part's rounded answer
  not reused; only the final result rounded. One key, no second value:
  `worked:<value>` and `tolerance:<p>%` are retired and do not build. Put the
  tool's output and the source's print in your ledger; a key a unit or two
  from the source's print on an item that fetches a mass is the gate's
  `data-differs` (the parent writes the register), and one further away, or
  on an item no mass enters, is a suspected source defect: transcribe the
  source key and report it, and the parent rules — a print that differs only
  in its count of figures is not transcribed: key it at the data's count, as
  above (playbook "Source defects
  and Source notes", "A source key the arithmetic does not reach").
- **Every worked example is recomputed from the table**, with the Source
  note playbook "Numeric keys" prints for what moved ("The body's worked
  examples are recomputed from the table").
- **A calculation table printed as an image** becomes a Markdown table from
  `node tools/verify/molar-mass.mjs --table "<formula>"`, its caption kept
  with its number recomputed; a drawing that shares the image (a molecular
  model) is kept as a crop, which the parent cuts — report the image
  (playbook "Figures", "Three exceptions").
- **A real-world number in a worked example's stem is a claim** (a liter of
  air's argon, a dietary requirement, which organism ferments grain), and so
  is every intermediate value: re-run each line from the line it comes from,
  and where the body states a defined constant, read the Summary and the Key
  terms entry of the same term for superseded wording. List what does not
  reproduce in your ledger's claim-error section.
- **Grade your own key and the natural wrong answers** through the real
  grader:
  `node -e 'import("./assets/js/lib/math/check-answer.mjs").then(m=>console.log(m.checkAnswer("<typed>","<key>",{form:"<answerForm>"})))'`
  — the key must be `correct`; the unrounded readout `form`; the number
  retyped from the stem never `correct`.
- **`answerDisplay`** shows the answer as the book prints it, unit included
  (`$8.844\ \text{L}$`); a count shows the bare digit; a bare power-of-ten
  factor shows `$10^{-2}$` with no leading ×. Inside math the house lint
  groups a number of four or more digits (`5{,}371`) and bans `\dfrac`: a
  rule in this brief or the run facts that a lint refuses is REPORTED, and
  the lint wins until the parent rules. **The `\dfrac` ban is on watch**:
  where an inline `\frac` makes a question worse or loses content — digits
  you cannot tell apart on the rendered page, a fraction of fractions, a
  stem a learner would misread — keep `\frac` and REPORT the item (line,
  the fraction, what is lost); the parent logs it for the ban's review.
- **Multiple choice** only over a set the stem itself names, options in the
  stem's order, the key the source's. Never an invented distractor; the four
  rows whose options come from elsewhere — `compound-unit`, `rate-chain`,
  `reaction-type`, `name-or-level-per-part` — say where (playbook
  "Exercises", "Multiple choice stays open"). Within that, prefer it: a keyed
  answer that is a choice among things the stem prints — its categories for
  each member of a list, yes or no for each part an answer names ("Only
  (b)"), the reactants of a printed reaction for the role asked — is a
  `multiplechoice`, not a `selfcheck` (playbook "Exercises" table; "Multiple
  choice stays open"). If you believe a source gate will not read the form,
  say so in your report; do not retreat to a `selfcheck`.
- **Sort into bins** (`sortbins`) where an exercise sorts TEN OR MORE short
  lettered parts into the stem's own categories: one per classification,
  bins the stem's categories, labels the parts, the lead-in verbatim
  (playbook "Shape rows", the `sortbins` row; 2.5). Fewer than ten, or
  parts that need a `followup`, stay one `multiplechoice` per part.
- **A group of more than about twenty items is read for seams** and
  divided by `#### ` labels where its run changes kind, the items left in
  source order (playbook "Added items", "A long group is divided"; 1.6,
  3.1, 4.2). A label names the kind in the page's own words, never the
  method.
- **A worked example never reuses a value it has rounded**: where a later
  step needs an earlier result, print it there with the digits carried
  (playbook "Numeric keys"; 2.3, 3.1, 4.4, 4.5), and report the page for
  its Source note and erratum.
- **`selfcheck`** carries the source solution as the model answer, its
  first letter capitalized and a closing period added and nothing else
  reworded but what other rules order (playbook "Selfchecks"), and 2–6 lowercase `===CHECKS===` clauses (one where the answer
  is one sentence making one point — never one point split in two), each COPIED from the
  model answer as a run of its words (a lint error: no rewording, no two
  runs joined over the words between them, a middle parenthesis copied
  too; playbook "Selfchecks"), each a whole statement that checks
  something (not "its net charge"; not the question again; not the clause
  above it reworded); the
  bare-value and "Answers will vary" forms are the playbook's
  ("Selfchecks") — the second also for a simulation or example answer that
  is one possible case, with the added label "Sample answer:".
- **Part letters do not reach the page.** A stem or model answer that
  names another part by letter names it by position ("the previous item",
  "the two previous items"); a keyed exercise that says "repeat [Exercise
  N]" restates the omitted exercise's text verbatim in its own question
  (playbook "Stems").
- **Fillers** (glossary-recall `textin`, summary or body cloze,
  select-the-term multiple choice) only where an objective group is short
  of the floor, each from ONE module sentence or glossary entry you name in
  your ledger. **One exception, beyond the floor:** a headed body
  subsection that no source item on the page touches gets ONE filler
  (2.7's "Binary Acids" and "Oxyacids"); name the subsection in the ledger
  note and the items and the reason in the footer (playbook "Added
  items"). Never a numeric `textin`. Every rule of the playbook's
  list binds ("Added items", "Every filler meets these"), those named here
  and the rest: one answer fits (grade the blank's likely rivals — a synonym, any
  other member of an open list — and drop the sentence if one is as right
  as the key); never a word its own objective heading prints; never one
  half of a contrast pair; a select-the-term multiple choice where no cloze
  is unique — written as a question, never opening with a blank, and under
  a heading that names its key only if the heading names another option
  too. Never key a filler on a working word of the page's own stems
  (`group`, `period` on the page whose source stems say "the following
  group"): before adding one, ask whether a keyed exercise placed under
  another objective serves this one at least as well. The leak rules are `chemistry-inherited.md` "Leaks and each thing once":
  nothing directly above a `textin` prints its key; a hint says where to
  look and never states the key or the fact that decides the item.
- **Hints**: every item needs a `hint` (lint), and it names the tool — the
  equation by its name, the table, the rule or definition to recall, the unit
  chain of a multi-step conversion — never the result, the arithmetic on the
  item's own numbers ("Divide the mass by the volume", "Add 273.15"), a
  remark about THIS number's digits ("Every digit here is significant"), the
  shape of its result, the observation that settles a judgment, or the
  construction of a unit. Read the allowed/forbidden table in playbook
  "Hints" before you write the first one. A hint points only at a table or
  equation that is on the page and holds what the learner needs — and never
  at the one row or sentence that prints the whole answer ("Find lithium in
  the table" under an item that asks for lithium-6's symbol and counts). **A
  hint shared by several items is read, key covered, against EVERY one of
  them**, the module's named exceptions first ("ask whether a metal is
  combined with nonmetals" gave covalent for (NH₄)₂CO₃); on a two-option item
  a hint never says what one option was replaced by or is "instead". A table
  the item needs that another section prints is named with its section, in
  words — a hint holds no link ("the table of common polyatomic ions in
  Section 2.6 Ionic and Molecular Compounds"); where the module names one
  substance two ways by its state, the hint names the subsection whose rule
  decides, never the observation that decides it.
- **A hint shared by a family of items is read against every member, and a
  member whose hint differs is a tell** (4.1: the one net-ionic item with no
  spectator ion had its own wording) — not a part that is a different kind of
  ask, nor a clause for a condition only that part's stem states (playbook
  "Hints", "The parts of one exercise are a family"). Write one sentence true
  of all: "Compare each species on the two sides of the complete ionic
  equation, and remove any that appear unchanged on both." A role or "if so"
  question standing in the open after a yes/no item answers it: it goes in a
  `followup`, worded to presume nothing of the choice's answer ("Which
  isomers, if any, does it have?"), and a yes/no choice under a stem that
  asks two questions with opposite answers restates only its own (playbook,
  the `yes-or-no` row).
- **Order inside a Practice group:** the source's keyed items first, in
  source order, then your added items (an added item goes above a keyed
  `selfcheck` whose model answer prints its key, and re-asks no
  `selfcheck` of the page, the body's Check Your Learning included).
- **Source notes and the footer never give a key away.** A Source note
  beside an unanswered item says THAT the source's answer differs, never
  what the corrected fact is, and prints no source value and
  no direction of the error; the footer names a corrected value without giving it and names an
  added item by where its sentence is, never "(blank: …)" (lint) and never
  a quoted sentence that holds the answer — nor anything a key follows
  from: the source's coefficient where the key is its multiple, an added
  choice's other options.
- **A display equation row fits the column** — about 60 rendered
  characters. Put a result and its "(round to …)" parenthetical on their
  own aligned row. A browser test measures every row; you cannot see it in
  the Markdown.
- **A name, a formula, an equation** (playbook "Exercises" table and
  "Formulas and equations"), by what is keyed:
  - a name is a plain `textin`;
  - a formula or an ion's symbol is a `textin` with `answerForm="formula"`;
  - a balanced equation is a `textin` with `answerForm="equation"`;
  - a condensed structural formula is `answerForm="condensed"` (playbook
    "Condensed structural formulas");
  - a nuclear equation is `answerForm="nuclear"`, and the species a "missing
    species" part asks is a `formula` nuclide item (playbook "Nuclear
    equations", Shape rows `nuclear` and `nuclide`);
  - an electron configuration is `answerForm="configuration"` and an ordering
    `answerForm="ordering"`, each stem closing with the sentence the lint
    names (playbook "Electron configurations and orderings");
  - a set of quantum numbers for one orbital or electron is
    `answerForm="quantum-numbers"`, keyed with the source's set
    (`4 0 0 +1/2`), its stem closing with the lint's sentence and its hint in
    words never giving the l (playbook "Sets of quantum numbers");
  - a rate law is `answerForm="rate-law"` (playbook "Rate laws"), an
    expression of concentrations, pressures, and constants
    `answerForm="mass-action"` (playbook "Mass-action expressions"), and a
    cell schematic `answerForm="cell"` (playbook "Cell schematics").
- Write the key of each of these in the book's Unicode print (`Mn₃(PO₄)₂`,
  `SO₄²⁻`), state symbols as the source prints them. Grade the key, the
  natural near-misses, and the stem's own formula or equation through the
  real grader before you file:
  `node -e 'import("./assets/js/lib/text/check-text.mjs").then(m=>console.log(m.gradeText("<typed>","<key>",{form:"formula"})))'`.
  A key the lint calls unbalanced or unreadable is a suspected source
  defect: report it, do not repair it silently.
- **An ion's NAME is keyed bare** (`selenide`) with the two-word form in
  `accept` (`selenide ion`); a name the stem itself prints ("ferric nitrate"
  in "give the IUPAC name of ferric nitrate") is never an `accept` member,
  and neither is a name the module prints as out of date ("was known as
  ferrous chloride": the lint refuses it, and the grader answers it "That is
  an older name" on its own — nothing is authored for that); the grader's
  message does not say what form the name takes, so the hint of such an item
  does.
- **A nuclide symbol is keyed in print** with every number the source prints
  (`²³₁₁Na`; the field then asks for both, and its stem ends "Type the mass
  number, then the atomic number after an underscore, before the symbol:
  ^14_6C." — with another nuclide where carbon-14 is the answer).
- **A predicted-products equation has ONE balanced answer, and the stem
  determines it** (playbook "Formulas and equations"): before you
  key it, ask whether a second balanced answer exists — another form of a
  product, another ratio of two reactions, another oxide — and close the
  stem so none does: a closing that fixes the form of one side fixes the
  other's too, a ratio is fixed by an amount of a reactant, products the
  section does not determine are taken from a statement the added
  sentence names, and no `accept` member holds another set of products.
- **A stem that needs an example, an exercise, or a figure the page does
  not print** (playbook "Exercises"), where it asks about each part of
  another exercise ("…for each
  reaction in [Exercise 4.40]", "…each cell in the previous exercise"):
  one item per answered part — the lead-in restated for one, then the
  referenced exercise's part verbatim, data and all. The run facts list
  these exercises and the exercise each one borrows from.
- **A part answered with several named numbers** ("3 protons, 3
  electrons, 4 neutrons") is one fill-in per number, and each stem CLOSES
  with a sentence that names the one it asks for, in the answer's own
  word: "Enter the number of neutrons." The source gate reads that
  sentence to hold each item to its own number.
- **A part that is only an image** ("(a) [structure] (b) [structure]"):
  the `mediafigure` directly above the part's item or items, and each
  stem says "shown in the figure above". Nothing else tells the parts
  apart — to the learner or to the source gates — so never put two
  parts' figures above one item, and never an item of one part under
  another part's figure.
- **An `accept` member** is another name or form the module itself
  prints for the answer, or the key's own words spelled another way the
  grader does not fold (`metres`; an irregular plural) — never a name you
  know from elsewhere (playbook "Exercises", "An `accept` member is one of
  two things").
- **A unit as the answer**: a one-word or counted unit name is a `textin`
  with the accept crossings the `unit-name` row lists; a quotient or
  product unit, or kelvin against "°K", is a `multiplechoice` (the text
  grader drops `/`, `·`, and `°`; the lint refuses them in a key).
- **A worked example's stated reasons** are checked against the rule the
  page teaches, and a body cross-reference to end-of-section exercises
  names only exercises the page renders.
- **A `textin` question takes no math; a power of ten is Unicode** (playbook
  "Notation").
- At most 2–3 interactive items in a row in the BODY; one source unit's
  items are not a run; the Practice block is exempt.

## 5. Verify, then report

- `npm run verify-section -- <your page>` until it prints `verified` with no
  ✗; run it again immediately before you report. **A rule that fires on
  sound content is REPORTED, not worked around** — every chapter of this
  book meets answer shapes no earlier chapter had, and a lint, gate, or
  grader that misreads chemistry is exactly what the parent needs to hear.
  `verify-section` does not run the source gates (they need the chapter's
  map and run in the parent's `npm test`), so the parent matches your
  items to the source's exercises by their STEMS after you report: keep
  each stem the source's words, and say in your report which items you
  could not shape as the playbook's table gives.
- **Source ledger** `$SP/ledger-N.M.md`: per interactive item, the CNXML
  exercise or example id and part, the component, your own computation and
  the source key side by side for a number, the `last-digit` you chose and
  why, any adaptation; per figure, stem, `kind`, whether the alt was
  rewritten; every suspected source defect (element id, text, why,
  correction) and, separately, every suspected claim error. End with a
  **tally**: keyed exercises and parts, Check Your Learning items, unkeyed
  exercises omitted, fillers by kind. The footer's numbers are copied from
  the tally.
- **Answer-ledger results** `$SP/ledger-results/N.M.json`, shaped
  `{"results":[{"hash":"…","verdict":"ok","note":"…"}]}`; hashes from
  `node tools/verify/answer-ledger.mjs list content --unverified` (a JSON
  array; filter to your page; copy the FULL hash). `ok` only after
  re-deriving the item against the CNXML; the note says where the key comes
  from (`source exercise <id> part (b)`, `Check Your Learning of example
  <id>`, `glossary recall: <term>`, `cloze from summary sentence "…"`).
- **Final message, fifteen lines at most:** counts (figures; items by kind;
  key terms; keyed exercises carried and unkeyed omitted), the
  `verify-section` tail line, suspected source defects and claim errors
  (count; details in the ledger), every departure from the source in one
  line each, every fraction the `\dfrac` ban made hard to read, and — most important — **every place the
  playbook, this brief, the run facts, the lint, or the grader was wrong,
  silent, or awkward for your module**, with the exact item. Do not paste
  the ledger.
