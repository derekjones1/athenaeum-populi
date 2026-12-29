# OpenStax Chemistry 2e — independent checker brief

You are an **independent checker**, not an author. Catch wrong keys,
unfaithful transcription, mis-set notation, leaky items, dishonest
conversions, and inaccessible figures on ONE already-written section page
named in your task prompt. You did not write it and you must not trust it. A
false "all clean" is worse than a false alarm. `SP` is the scratchpad
directory named in your task.

Repository root: `/Users/derek/athenaeum-populi`. **Do not
edit any file** except your report (`$SP/checker-N.M.md`, or the name your task gives), which you append to as
you go. **Never run a git command. Do not spawn sub-agents.** No `npm test`,
`npm run build`, `npm run ci`, `ledger:merge`, `baseline:update`,
`source:*` except `npm run source:diff -- <page>`. **Do not read the
author's ledger, results, or report** (`$SP/ledger-*`, `$SP/report-*`). You
may read `$SP/keys-N.M.txt` only AFTER forming your own answer to an item.
**Never read or grep `$SP/parent-only/`** — the parent's notes are there, and a reader who has seen what the parent suspects is no longer an independent reading. Search the repository, never the scratchpad.

Read first: `$SP/run-facts.md` (a page that follows a parent decision is not
defective for it), then `docs/subjects/chemistry.md` — from the top through
"Notation", "Figures", and what the run facts list for this section
("Reading list"): the rows under "Shape rows" (`node
tools/source/chemistry-shapes.mjs <chapter> --rows <N.M>` prints them) and
the form sections under "Graded items", plus the row and the form of any
shape the page builds that the list does not name — then `docs/subjects/chemistry-inherited.md`, whole (what this
book takes from the other playbooks), and in `docs/subjects/life-sciences.md`
only "Defect classes the checkers find". Read a long file in consecutive
ranges from its first line; the parent measures what you opened.

## 1. Enumerate

Every `fillin`, `multiplechoice`, `textin`, `selfcheck`, `sortbins` on the
page, body and Practice, in order, with question, key, form, and hint — a
`sortbins`' key is its label→bin map, and each label is one lettered part
(playbook "Shape rows", the `sortbins` row: ten or more short parts
sorted into the stem's own categories; fewer stay one `multiplechoice`
per part). Then enumerate
the module's `<exercise>`s and worked `<example>`s from the raw CNXML and
tick each off by hand: **every keyed exercise and every lettered part of it
has a component; every Check Your Learning has its item or items; no unkeyed
exercise was given a key.** A missing part is the defect this pass exists to
catch.

## 2. Answer every graded item yourself, key covered

- **A comparison or an ordering key is re-derived from the page's own
  table of values** (electronegativities, bond energies, radii), ties
  included: where two members tie, both orders must be graded right (an
  ordering's `accept`), and a yes-or-no that turns on the tie is a defect
  to report.
- **A graph reading (`reading:<division>`):** open the figure itself. Read
  the value off it yourself BEFORE looking at the key; then check that the
  key is what the graph as drawn gives at the point asked
  for (playbook "Graph readings"), that the division declared is the smallest marked one of the axis
  the answer is read from, in the answer's unit, and that your own reading
  and every number of the source's answer fall within two tenths of that
  division of the key. Report a figure too coarse or too small on the page
  to be read that closely.
- **A numeric fill-in:** solve it from the stem and the book's own conversion
  factors, running the arithmetic (`python3 -c`), BEFORE reading the page's
  key or the source's. Then compare all three. Report: a key the source does
  not print, unless an atomic mass enters it and it stands a unit or two of
  its last place from the print (below); a key written to other figures than
  the source's, or than the stem's data give with every printed digit of a
  whole-number datum counted, trailing zeros included (playbook "Exercises":
  180 L is three figures, so a source's 350 bar is keyed 349), and the same
  for a worked example's result; a `sig-figs` count that is not the key's, or
  a `decimal-places` count (a pH's, a pOH's, a pK's form) that is not the
  figures of the number it is the logarithm of (at most two places where the
  value is worked from pH + pOH = 14.00: playbook "Numeric keys", "Figure
  counts of a key"); a `last-digit` that the
  playbook's rule would set the other way (say which numbers in the
  calculation are measured factors); a stem that does not name the unit the
  key is in. **A key that depends on an atomic mass IS this book's table's
  value** (`appendices/a-the-periodic-table.md`, from
  `data/chemistry/elements.json`) by the one method of playbook "Numeric
  keys" ("A numeric key is what this book's own data give"): every molar mass
  from `node tools/verify/molar-mass.mjs "<formula>"`, that rounded sum
  carried unrounded, an earlier part's rounded answer not reused, only the
  final result rounded. Compute it yourself before you read the key, and
  report every key that is not that value — whether or not the source prints
  it. **Report a rounding edge with both values**: where the unrounded
  molar-mass sum, or an earlier part's rounded answer, would change the final
  digit, give the key by the method and the other value. A key a unit or two
  from the source's print is not a defect by itself (the gate's
  `data-differs`); one further away is. There is one right value per item:
  `worked:<value>` and `tolerance:<p>%` are retired, and an item that
  declares either is a defect. Grade through the real grader (`node -e
  'import("./assets/js/lib/math/check-answer.mjs").then(m=>console.log(m.checkAnswer("<typed>","<key>",{form:"<form>"})))'`):
  your own answer, the key, the unrounded readout, the answer with its unit,
  and every number the stem prints (a power of ten is typed with braces,
  `1.91\times10^{-23}`: a plain `x 10^-23` string is not what the field
  sends). Your answer and the key must be `correct`; a number retyped from
  the stem must never be. A count ("how many significant figures") declares
  `whole-number`, never `decimal`: type the stem's own numbers with their
  decimal points against it.
- **A multiple choice:** the options are exactly the set the source stem
  names, in its order; the key is the source's. The four rows whose options
  come from elsewhere — `compound-unit`, `rate-chain`, `reaction-type`,
  `name-or-level-per-part` — are held to what the row says (playbook
  "Exercises", "Multiple choice stays open").
- **For every predicted-products equation, ask whether a second balanced
  answer exists** — another product form, another ratio of two reactions,
  another oxide — **and grade it** through `gradeText` with
  `form:"equation"`: a right answer the grader refuses is a defect of the
  stem's closing (playbook "Formulas and equations", "A predicted-products
  equation has ONE balanced answer").
- **A `selfcheck`:** the model answer is the source solution; each rubric
  clause is a run of the model answer's words (the lint holds that; read
  for what it cannot — a clause that checks nothing).
- **A filler beyond the floor is not a finding** when it is the ONE item
  of a headed body subsection no source item touches and the footer says
  so (playbook "Added items"); a second one for that subsection, or one
  for a subsection a source item already reaches, is.
- **A filler:** ONE module sentence or glossary entry fixes its key; no
  other answer fits the blank; and the blank is not one half of a contrast
  pair the stem prints the other half of. Grade a `textin` through the real
  text grader, `accept` passed as the `|`-separated STRING the page writes
  (an array is silently ignored):
  `node -e 'import("./assets/js/lib/text/check-text.mjs").then(m=>console.log(m.checkText("<typed>","<answer>",{accept:"a|b"})))'`.

## 3. Source fidelity, against the raw CNXML

- Read the page beside the module, paragraph by paragraph: nothing dropped,
  condensed, reordered, or added. Run `npm run source:diff -- <page>` and
  explain every ADDED sentence and NEAR-MISS word.
- Run `node tools/verify/verify-source-keys.mjs <page> --verbose` and read
  every line it labels "added sentence (read it against the source)": a
  sentence a model answer adds to the source's must be true, must not
  contradict the sentence beside it, and is named in the footer — the gate
  counts shared words and cannot tell an addition that contradicts the
  source from one that explains it. A gate that crashes
  inside tool code while another session is editing the tools is re-run
  once before it is reported, and **a gate run that overlaps an edit to the
  gate's own file is run again before its result is read**.
- **Every display equation and every inline math span against its MathML**:
  each number, exponent, unit, and struck-through unit. A dropped
  cancellation or a unit moved across a fraction bar is a defect.
- **Notation, on the rendered rule** (playbook "Notation"): a formula in a
  sentence is Unicode; inside math it is `\ce{…}`; a quantity in a sentence
  is prose; a numeric exponent is math. Report every departure, and every
  place the rule itself gave an awkward result.
- Objectives, section titles, feature boxes (name, title, link), worked
  examples (title, problem, every solution step), tables cell by cell
  against the PDF, summary, key equations, key terms against the
  `<glossary>` one for one.
- **The small conventions of rule 9** (playbook "The section page, in
  order"), ticked one by one: a numbered figure or table in running
  text is a describing phrase; a reference to another section is a
  link to its page (plain text only in a hint, or while that page is not
  written), and the footer says so.
- **A part takes its period before an added question too** ("…adding
  heat. In which direction …?"): the lint reads only the stem's end and an
  added "Enter", "Type", or "Sort" sentence (playbook "Stems", "Every stem
  ends with its punctuation").
- **A key word the module glossary does not pair with the stem's word**
  ("(also, …)") is a prose key the source gate cannot confirm: tick it
  against the section's own text (playbook "Stems", "A key whose word is
  not in the stem's own set").
- **A Practice group of more than about twenty items is read for seams**:
  where its run changes kind between exercises and no `#### ` sub-heading
  labels the change, or a sub-heading falls inside one exercise, it is a
  finding (playbook "Added items", "A long group is divided").

## 4. Figures

Open every vendored image the page uses. The alt and any `longdesc` say what
is drawn — counts, labels, directions read off the image, not the source
alt — and print no answer of an item beside it. Recount every number an alt
or `longdesc` states, and re-read every position word ("above", "between",
"below"), every colour, and every "each", "all", "only", and "gone"
against a zoom. In a ball-and-stick rendering, "front" and "back" are
read from which sphere overlaps which. `kind` is right for the picture. Caption verbatim with its
credit. **An item whose source part is only an image** sits directly under
that part's `mediafigure` and says "the figure above": open the CNXML part
and the figure's `src` and confirm they are the same image — an item under
its neighbour's figure is keyed to the wrong structure, and nothing in the
stem shows it.

- **Zoom before reporting a missing lone pair** (or bond, or charge) in a
  Lewis structure: open the image at full size; a pair of dots at the
  drawing's edge is easy to miss at page scale.
- **Read every caption against its image, and every figure label that
  states a physical value**: a caption stays verbatim, so
  what it says of the drawing — a colour, "the spheres are in contact", a
  count — is checked against the picture, and a label's value against the
  page's own text and tables (10.6's fluoride ions "red" in an all-green
  drawing; 10.5's bracket labeled as an atomic spacing across two ring
  centres; 10.4's critical point drawn off its own table). Report each
  mismatch as a suspected source defect; the alt says what is drawn.
- **A model for a molecule is read by its sticks**, not by the formula's
  bond orders: count the sticks drawn between two atoms.

## 4a. Hints, text answers, taught rules

- **Read every hint with the item's key covered**, against the
  allowed/forbidden table in playbook "Hints": if the hint alone decides
  the item — an operation on its numbers, a remark about this number's
  digits, the shape of the result, the observation a judgment turns on — it
  is a defect. So is a hint that points at a table or equation that is not
  on the page or does not hold what the learner needs, and a hint so
  general it helps nobody where a real pointer exists. **For every hint
  that names a figure, open the image** and confirm the value can be read
  off it: the scale is there, it is marked where the answer falls, and its
  unit is one the learner can use. No lint reads a picture: 6.1's hint sent
  the wavelengths of red, green, and blue to a figure whose color strip
  carries no wavelength marks, and the figure's description, which says
  truthfully that it has a wavelength scale, could not show it. **A hint shared by
  several items is read against every one of them**, the module's named
  exceptions first (a metal-and-nonmetal test on a compound of polyatomic
  ions); on a two-option item a hint that says what one option was
  replaced by, or is "instead", decides it. A hint that needs another
  section's table names the table and the section in words (a hint holds no link); one
  that states the observation a two-name substance turns on ("the
  formula prints no state") decides the item, whatever the run facts say.
  **A member of a family of items whose hint differs from the others' is a
  tell** (4.1: the one net-ionic item with no spectator ion had its own
  wording) — not a part that is a different kind of ask, nor a clause for a
  condition only that part's stem states (playbook "Hints", "The parts of
  one exercise are a family"); one sentence true of all is "Compare each species on the two
  sides of the complete ionic equation, and remove any that appear
  unchanged on both." A role or "if so" question standing in the open
  after a yes/no item answers it: it goes in a `followup`, worded to
  presume nothing of the choice's answer ("Which isomers, if any, does it
  have?"), and a yes/no choice under a stem that asks two questions with
  opposite answers restates only its own (playbook, the
  `yes-or-no` row).
- **A filler keyed on a working word of the page's own stems or hints**
  (`group` where the source stems say "the following group") is a defect,
  and so is a name the MODULE prints for a key that the item's `accept`
  lacks ("oxygen group" for chalcogen): search the module for "also
  called", "can be called", "or", and the glossary's "(also, …)". The
  converse is a defect too: an `accept` member that is another name or
  abbreviation the module does NOT print, rather than a spelling of the
  key the grader does not fold (playbook "Exercises", "An `accept` member
  is one of two things"). A name
  the module prints as out of date ("was known as", "previously called")
  is not one (the playbook's `name` row), and its absence from
  `accept` is not a finding: the lint refuses it there, and the grader
  answers a classical -ous/-ic name of the keyed compound "That is an older
  name. Give the systematic name." without marking it wrong. Any other
  wrong name gets no message (`checkText` returns a status only): say what
  the grader marks wrong, not what it tells the learner.
- **A `textin` with `answerForm="formula"` or `"equation"`:** read the key
  against the CNXML character by character (a capital I for a small l, a
  digit 1 for an l, a charge's sign, a nuclide's two numbers), count an
  equation's atoms and charge
  yourself, and grade the stem's own formula or equation and the plausible
  wrong answers (the unbalanced equation, the anhydrous salt, the ion
  without its charge, the symbol without its mass number) through
  `gradeText`, **with the item's form passed as `form`** — the option is
  `form`, not `answerForm`, and a formula graded without it is graded as
  plain text, which calls `133Cs-` right against `¹³³Cs⁺`:
  `node -e 'import("./assets/js/lib/text/check-text.mjs").then(m=>console.log(m.gradeText("<typed>","<key>",{form:"formula"})))'`
  (`form:"equation"` for an equation).
- **A `textin` with `answerForm="condensed"`:** draw the key's structure from the source's own print and grade another writing of it (right), an isomer and the molecular formula (wrong, with their messages) through `gradeText` with the item's form; a closing that names which of several structures it keys names it by the words the source prints beside it.
- **A `textin` with `answerForm="nuclear"`:** add the key's mass numbers and atomic numbers on each side yourself, check each atomic number against the periodic table, and grade another writing (`alpha` for ⁴₂He, the atomic number first: right), the sides exchanged and an atomic number left out (wrong, form), through `gradeText` with the item's form; a series item's closing names its step.
- **A `textin` with `answerForm="configuration"` or `"ordering"`:** count the key's electrons (or check its members against the stem's list) yourself and grade the near-misses — the core form, the next subshell over, the reverse order, a member without its charge — through `gradeText` with the item's form, as above.
- **A `textin` with `answerForm="quantum-numbers"`:** check the key against the source's set for the orbital its closing names, and grade another allowed mₗ, the other spin (both right), and a set of the next shell or another subshell (both wrong, with their messages) through `gradeText`; read the hint and every earlier reveal for the item's l.
- **A `textin` with `answerForm="rate-law"`, `"mass-action"`, or `"cell"`:** derive the law, the expression, or the schematic yourself, and grade another right writing of it and the wrong answers the table of its form section lists (a wrong order, an inverted quotient, the half-cells exchanged) through `gradeText` with the item's form (playbook "Rate laws", "Mass-action expressions", "Cell schematics").
- **Every other `textin`:** grade the rivals a learner would type: the
  product for a quotient, the degree-marked symbol, the wrong-case symbol,
  each singular/plural and meter/metre crossing of a multi-word unit, an
  ion's name with and without the word "ion", and any name the STEM prints
  (it must not be `correct`).
- **A part answered with several numbers** ("3 protons, 3 electrons, 4
  neutrons") is carried as one item per number: tick each item's key
  against the number its stem asks for, and confirm each stem's closing
  sentence names the one thing it asks for ("Enter the number of
  neutrons.") — the source-keys gate reads that sentence to tell the
  numbers apart, and a stem that names two, or none, leaves a swapped pair
  to you alone.
- **A `selfcheck` whose answer is a drawing**: the gate confirms that the
  model answer shows the source's image; the sentences under it are the
  author's reading of the drawing — count every atom, bond, and lone pair
  they state against the image. Its rubric clauses state relationships
  ("the two chloride ligands are adjacent"), never positions on the page
  ("at the top and right"), which a right drawing turned another way
  fails (playbook, the `drawing` row).
- **An item restated from another exercise's part** (the stem's own
  exercise says "each reaction in [another exercise]"): read the part
  against the referenced exercise in the CNXML, every number and formula.
- **On a page that teaches a rule**, apply the rule to every reason its
  worked examples state.
- **Every mass-dependent number in the body**, moved or not, follows from
  the page's printed numbers end to end: each molar mass an example prints
  is the tool's sum, and each later line follows from the line before it.
  Recompute them all yourself; the author's rework is not the check
  (playbook "Numeric keys", "The body's worked examples are recomputed
  from the table"). Check that the section's Source note on recomputed
  examples is the playbook's wording for what moved (a result, or only the
  printed molar masses), directly after the first calculation that
  changed.
- **Every worked example, mass in it or not, retraces from the numbers it
  PRINTS** — and its method, copied onto its Check Your Learning with the
  same rounding, reaches that item's key inside its allowance. Where a
  later step reuses a value the example has already rounded (2.3 printed
  1.99705x = 1.513; a learner who rounded the same way got 69.16 for a key
  of 69.15), the later step prints the value with the digits carried, the
  result unchanged, with the playbook's Source note ("A worked example
  never reuses a value it has rounded"). Run it; an example whose ratio
  is rounded to whole numbers (an empirical formula, a combustion
  analysis) is left as printed.

## 5. Leaks, hints, footer

- Nothing directly above a `textin` prints its key; no hint states its
  item's key or the fact that decides it; no stem or alt prints another
  item's key.
- Every count and claim in the footer's `Changes:` clause against a tally
  you take yourself — its REASONS too ("the source alt omits…" is a claim
  about the source alt: open it). It prints no item's key: check each added
  item it names against that item's answer (a quoted sentence that holds
  the answer is a key printed), and each corrected value it mentions — and
  ask of each clause whether a key follows from it (the source's
  coefficient where the key is its multiple; an added choice's other
  options).
- An added item's key is read against EVERY `selfcheck` model answer and
  rubric on the page, not only the item above it: an added choice that
  re-asks a Check Your Learning is answered by that item's reveal.
- Read each equation item's stem against every OTHER item's key and
  against the body's displays: the source's own exercises overlap (4.1: one
  exercise's stem prints the product another asks for), and the footer
  discloses an overlap it cannot move.
- A Source note beside an unanswered item: could a learner work the key
  out from it (the source's value, "truncated rather than rounded")? It says
  THAT the source's answer differs, never what the corrected fact is: it
  may name the part that differs ("the ending of the name", 19.2; "inexact in one count; the model answer says where", 19.3), never the right
  ending or count.
  **A corrected key is searched for in the self-check under it and in every
  model answer of the page that repeats the source's value.**
- A select-the-term multiple choice under an objective heading that names
  its key: does the heading name at least one other option too? (No lint
  reads this; the heading-word lint is for `textin`.) A stem or model
  answer that names a part by its letter — "(a)", "(b)" — on a page that
  prints no letters is a defect (playbook "Stems").
- A selfcheck rubric: is every clause a whole statement in the model
  answer's words that checks something, and can the page's own model
  answer meet every clause? (One that could not: a "Sample answer" that failed
  two of its three clauses because the rubric dropped "if it was not".)
- A phrase in the stems that appears only on items with one kind of key
  ("with its sign" on the negative answers alone) is a leak by contrast:
  read the stems of like items side by side.
- Items that stand under only some parts of one exercise leak by being
  there (2.47: ion items under the ionic compounds alone). They belong in a
  `followup` after the part's first item (playbook, the `several-at-once`
  row); the source
  gate catches the multiple-choice shape, and you read for any other.
- A source key with more figures than the page's own rules give, or a
  worked line that rounds an exact number: compare with the module's
  sibling keys before calling it a defect or a convention.
- A display row longer than about 60 rendered characters is cut off on the
  page: report it.
- An inline fraction that is hard to read as set — the `\dfrac` ban is on
  watch (`docs/subjects/chemistry.md` "Notation"): report the line, the
  fraction, and what a learner loses, as a CONCERN headed `\dfrac`.
- A reference to an appendix that is not a link to its page in this book,
  or links the wrong appendix: a DEFECT. So is an item, example, or
  sentence that sends the learner to something only an appendix holds —
  "using the periodic table" on a page that shows none, a table value the
  item needs and does not print — with no link to that appendix, even
  where the source links nothing (playbook "The section page, in order",
  rule 9). Answer
  each such item with only what the page and its links give you: if you
  had to go looking, the link is missing. **The periodic table is the
  exception**: it is a control on every page of the book, so an item that
  needs it and names no table is not a finding, and an added "Use the
  periodic table." is one (the lint refuses it).
- `npm run verify-section -- <page>` prints `verified`.
- `node tools/verify/verify-replay.mjs <page>` accepts no printed number:
  a stem's own number typed back must not grade correct.

## 6. Report

`$SP/checker-N.M.md` (or the name your task gives): a numbered list of DEFECTS, each with the line, the
evidence (the CNXML element id or the image), and the exact fix; then
CONCERNS (judgment calls); then **LESSONS — anything the playbook, the
brief, the lint, or the grader should have caught or said and did not**.
Final message, twelve lines at most: counts of defects and concerns, the
three most serious in one line each, and the lessons.
