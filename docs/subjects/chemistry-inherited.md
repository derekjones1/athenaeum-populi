# Chemistry — rules inherited from the other playbooks

This page states, once, every rule Chemistry 2e takes from
`docs/authoring-playbook.md`, `docs/subjects/life-sciences.md`, and
`docs/subjects/math.md`. A Chemistry author or checker reads it instead of
those playbooks; where it and `docs/subjects/chemistry.md` differ,
`chemistry.md` wins.

A Physics author or checker reads it too. There `docs/subjects/physics.md`
wins, then `docs/subjects/physics-inherited.md`, then this page; a section or
a rule of `chemistry.md` named below is read in `physics-inherited.md` under
the same name; and the book, the authors, and the addresses of the footer are
Physics 1's (`tools/fixtures/physics-specimen.md`, its last paragraph).

## The page

- **The objectives callout opens with the house lead-in
  `**By the end of this section, you will be able to:**`**, then one list
  item per objective in source order and wording; the source's lead-in is
  not carried.
- **A nested `<section>` is a `###`; organism names and gene symbols are
  italic as printed**, genus and species only.
- **A `<link target-id>` inside the module becomes a describing phrase; a
  link to another page is an absolute site-root path, never a Hugo
  `relref`** (gate: `check:build`).
- **Whitespace the source loses around a cross-reference is restored
  without disclosure; a garbled sentence repaired, or an author list pasted
  with affiliation superscripts, is disclosed like a one-word correction.**
- **A Link to Learning keeps its external URL and the source's sentence
  boundaries**: the link text describes the destination, never "click
  here", and the anchor is `chemistry.md`'s, "The section page, in order", 1.
- **A feature box keeps a closing reference list as a parenthetical after
  the sentence it supports, a figure it references mid-box at its document
  position inside the callout, and closing discussion questions as plain,
  unanswered prose.**
- **A CNXML `<table>` is transcribed from its cells, never its `summary`
  attribute; an empty CNXML caption means no caption line.**
- **Every Check Your Learning and keyed exercise is an interactive
  component**, never a prompt followed by `<details>` or answer prose, and
  no learner-facing field carries an exercise number.

Originals: life-sciences.md "The section page, in order"; core §3 "Fill-in".

## Source fidelity and the footer

- **A source reading that is questionable but defensible on its own terms
  ships as printed** and is reported as a dismissed suspicion.
- **A Source note on a graded item goes directly after it — after the
  whole block for a `selfcheck` — never in the stem**: a noted stem no
  longer matches its source exercise, and `verify-source-keys` stops
  checking it. In Physics a note about a `selfcheck`'s model answer stands
  inside that answer (`physics.md`, "Worked examples and body claims").
- **Inside an italic Source note a species name is plain**: a nested `*`
  closes the italics.
- **Text with no source counterpart — a hint, an aria label, an added
  item — is corrected freely**, with no Source note.
- **The footer is one `<small>` paragraph**: "This section is adapted from
  [Chemistry 2e, Section N.M: Title](https://openstax.org/books/chemistry-2e/pages/N-M-slug)
  by <the senior contributing authors `chemistry.md` names> and OpenStax,
  © OpenStax, licensed under
  [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
  Access the original for free at
  [openstax.org](https://openstax.org/details/books/chemistry-2e).
  Changes: …" (lint: the two links, at least 200 characters).
- **The footer is written last and re-read against the page with the tally
  in front of you**: every sentence is a claim a reader can check, and no
  reason stands in for a rendered exercise.
- **`Changes:` names departures from the source, and only those**: a
  correction of the page's own earlier alt, hint, or item is not narrated.
- **The footer and Source notes state a correction and why, never its
  bookkeeping** — no "reported as a source defect", "(erratum N)", "this
  book's errata" (lint). A defect the page keeps is "a source defect, kept
  as printed".

Originals: core §0 rule 4; life-sciences.md "The section page, in order",
item 9.

## Notation and shortcode params

- **Never use `<sup>` or `<sub>` to make a Unicode charge or count
  legible**: the site's font draws Unicode super- and subscripts full size.
  Inline HTML is for a name with no Unicode glyph, in prose, options,
  hints, headings, and table cells; a digit that has a glyph takes it.
- **`alt`, `longdesc`, and `===CHECKS===` take no HTML tag** (lint): a
  no-glyph name is written in plain letters there, and an `alt` or `longdesc`
  may write a Unicode exponent (`10⁻¹⁸ m`). An `alt` renders raw; a
  `longdesc` and a `===CHECKS===` clause render inline Markdown.
- **`question`, `hint`, `answerDisplay`, and option lines render inline
  Markdown and raw HTML**: `*italic*`, `**not**`, `<sub>` work there.
- **A Greek letter used as a hyphenated nomenclature prefix keeps its
  glyph everywhere, item strings included** (the unicode-math lint exempts
  it). Every other Greek letter in an item follows `chemistry.md`
  "Notation".
- **The prime is U+2032 (′); magnification is `40×`, no space.**
- **A param holds no HTML character reference** (`&quot;`, `&amp;`)
  (lint) **and never a straight `"` inside double quotes**: it ends the
  attribute and the parser misreads the rest of the page. Use single or
  curly quotes, or `\"`.

Originals: life-sciences.md "Notation"; core §3 "Media figure".

## Figures

- **Every claim in an alt or a `longdesc` comes off the artwork, never
  the source alt or the caption**: direction words, counts, colours,
  orientation, units, scale values. A label the source alt gives and the
  image lacks is a suspected defect, never authority.
- **`mediafigure` is the only file-backed image**; `![]()`, `<img>`,
  `{{< figure >}}`, and CSS images never ship (gates: the shortcode fails on
  a stem the manifest lacks, the lint and the build audit hold `src` to it).
- **Select a figure by the manifest's `module` field, never by guessing
  its stem from the figure number**: two files sharing a stem are keyed
  `<stem>-jpg` and `<stem>-png`, and whitespace in a file name is `_`.
- **The caption keeps its links (a license, a citation) as links.**
- **A file with transparent pixels gets the white plate whatever its
  `kind`**, so `kind` says what the image is, never a dark-mode fix.
- **A sub-figure that is its own image file is its own `mediafigure`**, the
  next one captioned in one line naming its panel; one image with lettered
  panels stays one figure, its alt naming each panel.
- **The alt does not repeat the caption, and `alt` and `longdesc` hold no
  HTML tag** (lint); a Unicode glyph where one exists, words where none
  does.
- **A `longdesc` walks the figure in reading order** — a flow chart's
  nodes and arrows, a diagram's labels top to bottom, a graph's axes and
  trend. Its inventory records each arrow as source → target with both ends
  zoomed, and says whose left and right is meant.
- **A multi-panel mechanism's `longdesc` is drafted before its alt**; a
  static panel gets no before-and-after narrative, and a shared panel is
  not dropped.
- **No content is carried by an image alone**: a label list that matters
  is also in the prose, the caption, or the `longdesc`.
- **A label the artwork misprints is transcribed as printed with the
  correct name beside it, and reported; data a source alt gets wrong are
  read off the image and carried** — totals in the alt, full values in the
  `longdesc`.
- **No alt, caption, or `longdesc` gives an item's answer away, however far
  the item stands from the figure** (lint: directly above only): an
  author-written caption says what the picture shows, never what it lacks
  when that is graded, and the three fields are grepped for every key and
  rubric clause of the figure's items.

Originals: life-sciences.md "Media: vendored figures"; core §3 "Media
figure".

## Fill-ins and multiple choice

- **LaTeX in `answer` takes a single backslash**, and every `answer`
  self-grades `correct` (gate: `verify-section`).
- **A categorical answer is a `multiplechoice`, never a number standing
  for a choice** (lint).
- **`answerForm` is a space-separated set of tokens, all of which must
  hold**: `scientific-notation` requires $a \times 10^{n}$ with
  $1 \le \lvert a\rvert < 10$, `decimal` a plain decimal numeral; `sig-figs`
  and `last-digit` are `chemistry.md` "Measured quantities".
- **On a bare-number key the grader drops a leading `\$` or `\approx`, and
  answers a right number followed by unit words or a degree mark `unit`,
  never `correct`**; the stem still names the unit.
- **A multiple choice's options are one per line in the body, and `answer`
  matches one option exactly.**
- **The options of an added `multiplechoice` are parallel in grammar and
  length, and never "all of the above" or "none of the above".**
- **A `followup` wraps only items that stand under some parts of an
  exercise and not others**; an item every part carries stays in the open,
  and a `followup` never paces a page or hides a later step.

Originals: core §3 "Fill-in", "Multiple choice (text mode)", and
"Follow-up"; math.md
"Fill-in answer shapes", its token table, and "Money and units on a
bare-number key".

## Text recall and self-checks

- **A glossary recall makes the Key-terms meaning the prompt and the term
  the answer.**
- **`textin` is unpaired**: no closing tag, and never the self-closing
  `/>}}` (lint).
- **The answer is one to four words, an `accept` member at most seven**
  (lint), so the full form of a correct answer is credited.
- **`accept` members are `|`-separated** (lint). The grader reads a term
  typed with its abbreviation or expansion in parentheses when each half
  grades correct, so no combined member is listed; it has no typo
  tolerance, and a member it already folds is refused (gate:
  `verify-section`).
- **An irregular plural or singular is listed**: a Greek or Latin
  `-um`/`-on`/`-us`/`-is` singular, an `-oes` key's `-o`, an `-ex`/`-ix`
  key's `-ices`. The grader folds no regular plural ending `-ss`, `-us`,
  `-is`, `-ics`, `-ies`, or digit + `s`.
- **Neither question nor hint prints the answer, an `accept` member, or a
  form the grader folds onto either** (lint).
- **A hint says where to look, never the key, a root or derivative of it,
  the fact the correct option asserts, or a fact the module never states.**
  The forms that recur: translating the key's Greek or Latin root,
  restating the definition that is the key, a paraphrase that eliminates
  every distractor by name, a `selfcheck` hint that lists its own rubric
  clauses, a hint that steers away from a correct answer. Cover the
  options, read stem and hint alone, and if they answer the item, cut the
  hint to the location. Lint holds three forms: a `textin` hint with a word
  built on a one-word key of five letters or more, a `textin` hint saying
  "not X" of the key or a member, and a `selfcheck` hint covering two of its
  own clauses.
- **A multiple-choice hint does not print the keyed option** unless it
  names a distractor the same way or the stem prints the key (lint).
- **An acronym's expansion is not spelled out right before its blank**
  (lint); ask for "the four-letter abbreviation".
- **A `textin` answer is never a number** (lint). Where a cloze's blank
  would fall on a count, blank another phrase or choose another sentence;
  a count is asked as a `multiplechoice` only when one module sentence or
  list prints every option.
- **An added `textin`'s key is printed in the module's body**, not only in
  the glossary or a solution. A key only a solution prints, one that
  carries `<sup>`/`<sub>`, or one longer than four words is a
  `multiplechoice` instead.
- **Cloze shapes.** A blank before a parenthetical gloss keys the glossed
  term, the modifier in the stem and the full phrase in `accept`; a key
  printed "A or B", B the module's synonym, is keyed A with B in `accept`;
  a why-question keyed to one abstract noun becomes a `multiplechoice` or
  gets a longer accept list; and a cloze is never cut from the sentence an
  adjacent `selfcheck` uses as its model answer.
- **A `selfcheck` rubric clause states what the learner's answer should
  contain**; a remark about the source goes in the model answer or a Source
  note.

Originals: core §3 "Text recall", "Self-check"; life-sciences.md
"Exercises", "Text recall", "Self-check".

## The Practice block

- **`## Practice` is the last heading, after the end matter; end matter is
  headings, never a bold `**Key terms.**` paragraph; each Key-terms entry
  is its own bullet; one `###` group per objective, in callout order**
  (lint).
- **Each keyed exercise goes in the group of the objective it tests**, in
  source order there.
- **Consecutive `<exercise>` elements under one "In the following
  exercises…" instruction are separate exercises**, never merged into one
  component with a tuple answer; only markers inside one `<exercise>` are
  parts.

Originals: core §3 "The section-final `## Practice` block";
life-sciences.md "Exercises".

## Leaks and each thing once

- **The item directly above a `textin` never prints its key, an `accept`
  member, or a form the grader folds onto either** (lint); a `###` heading
  between them does not break the pair. Move the added item above the
  keyed item that prints its key, as `chemistry.md` "Order inside a group"
  allows, and never edit a source stem or option to pass.
- **A `selfcheck`'s reveal never prints the key of the graded item after
  it**; one that prints a distractor beside the key is a contrast and
  stands (lint).
- **Grep every hint, stem, option list, rubric, alt, caption, and
  `longdesc` for every `textin` and `multiplechoice` key, across groups,
  both ways**: added items leak into each other as readily as source items.
  A checker reads every hint against every new key.
- **Fix a leak by reordering, then by rewording the added item, then the
  leaking `textin`'s own stem — never by changing an item's type or
  dropping it.** Two source items that print each other's key are reordered
  and disclosed; an unmovable pair keeps a footer clause.
- **A Key-terms bullet leaks its recall `textin` by design**, and stands.
- **After a correction changes a value, grep the page — and the chapter
  block's Knowledge Check and the sibling pages, where they exist — for the
  old value**: an item, hint, or added item built on it is now wrong.
- **Every item asks a different thing**: no two share a normalized stem
  (multiple choices with different options included: each closes with the
  question it keys; two stems that name a figure may, where each has its
  own), and no two clozes rebuild
  one sentence (lint `repeated-stem`: two items of one kind with the same
  stem word for word; lint `cloze-leak-both-ways`: an added cloze that prints
  another's key; one thing asked in other words is read). A thin group takes
  another sentence or term, never a second blank in one already asked.
- **No glossary recall re-asks a term a source item on the page keys or
  asks about**; the term stays a Key-terms bullet. Grep the chapter block's
  Knowledge Check, where one exists, for every new key.

Originals: life-sciences.md "Leaks across the page", "Each thing once";
core §3 "Text recall".

## Working rules

- **A defect is repaired item by item from its source exercise, never by a
  bulk regex.**

Original: core §5.
