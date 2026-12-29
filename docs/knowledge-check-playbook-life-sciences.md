# Knowledge Check Playbook — Life Sciences

A Knowledge Check is a cumulative, unit-level self-test — not a section. It is
the one deliberate departure from section-page exercise patterns: **quizzes
have no hints.**

Read and follow `docs/authoring-playbook.md` and
`docs/subjects/life-sciences.md` first, then the book's own delta file
(`docs/subjects/biology.md`, `docs/subjects/microbiology.md`,
`docs/subjects/anatomy-physiology.md`). The core's
source-fidelity, component, verification, and handoff rules all apply
here, and so do the life-sciences playbook's component rules
(`textin` shape and accept lists, multiple-choice distractor discipline,
`selfcheck` rubrics, `sortbins` construction, `mediafigure` manifest rule).

This edition governs every life-sciences book; the mathematics edition is
`docs/knowledge-check-playbook-math.md`, and Chemistry 2e has its own,
`docs/knowledge-check-playbook-chemistry.md`, which takes this edition's
rules for a written item and adds worked-example items (Physics 1 states what
binds it from both in `docs/subjects/physics.md`, "Knowledge Checks": a rule for
a written item changed here is changed there too). All are
cumulative, grouped by the chapter and section each item comes from,
hint-free, and ledgered and independently solved. They differ where the
source differs: a life-sciences book has no chapter Practice Test, Review
Exercises, or Answer Key pool — every source exercise is already spent on
the section pages — so its check is **author-written from the module text at
a fixed count per section**.

## Placement

The placement and identity rules every edition shares — file name and
location, frontmatter, non-overlapping ranges, the numeric-prefix exemption,
`aliases` on rename, no hints, the waived 2–3 cap, real components only —
live in `docs/authoring-playbook.md` §3 "Knowledge Checks (every edition)".
What is specific to a unit-level check:

- **One page per unit.** Biology 2e's units are the machine-readable
  `books.biology.units` list in `data/openstax/source-map.json`; the sidebar
  nests chapters under them and keeps a page without `source_chapter` inside
  whichever unit is open, so a Knowledge Check weighted immediately after its
  unit's last chapter renders as the unit's final entry with no template
  work.
- File: `content/<subject>/<book>/knowledge-check-XX-YY.md` (book level, next
  to the chapter folders), where `XX-YY` is the unit's zero-padded chapter
  range.
- Frontmatter: `title`, `description`, `source_chapters: "1-3"`, and a
  `weight` one past the unit's last chapter. The title names the unit and
  carries the chapter range the validator reads
  (`Knowledge Check: Unit 1 — Chapters 1–3`).
- **Weights shift.** Chapters and Knowledge Checks share one sequential
  weight order (authoring playbook, "1. Where the file goes"), so landing a unit's
  check moves every later chapter's `weight` up by one. Biology 2e's table:

  | Unit | Chapters | Chapter weights | File | KC weight |
  |---|---|---|---|---|
  | 1 | 1–3 | 1–3 | `knowledge-check-01-03.md` | 4 |
  | 2 | 4–10 | 5–11 | `knowledge-check-04-10.md` | 12 |
  | 3 | 11–17 | 13–19 | `knowledge-check-11-17.md` | 20 |
  | 4 | 18–20 | 21–23 | `knowledge-check-18-20.md` | 24 |
  | 5 | 21–29 | 25–33 | `knowledge-check-21-29.md` | 34 |
  | 6 | 30–32 | 35–37 | `knowledge-check-30-32.md` | 38 |
  | 7 | 33–43 | 39–49 | `knowledge-check-33-43.md` | 50 |
  | 8 | 44–47 | 51–54 | `knowledge-check-44-47.md` | 55 |

  Chapter weight = chapter number + the number of units that end before it.
  Land a unit's check and the shift of every chapter after its last
  chapter in the same commit (the unit's own last chapter keeps its
  weight): `npm run validate` requires strictly
  sequential weights at the root of a finished book, so a check without the
  shift, or a shift without the check, is red. While the cover carries
  `authoring_status` it requires only strictly increasing weights: a gap
  passes, and a check that takes a later chapter's weight is still red.

  **A flat book (no `units` list) uses blocks instead of units.** OpenStax
  Microbiology has no units, so its checks are one page per block of
  chapters — five pages — weighted after the
  block's last chapter and rendered flat in the sidebar like a math book's.
  The block table lives in `docs/subjects/microbiology.md` §Knowledge
  checks; every other rule in this edition applies to it unchanged.
  Anatomy and Physiology 2e's six-unit table is in its playbook, and its
  checks run from `docs/briefs/anatomy-physiology/kc-run.md`.

  The weight table in the book's playbook records the decision; live
  section counts come from the map (`npm run source:verify`).

## Content rules

- **Cumulative:** questions cover every chapter in the unit, grouped by the
  section they come from. Use one `## Chapter N: Title` heading per chapter
  and one `### N.M Title` heading per authored section, titles verbatim from
  the section pages; do not silently omit a section. A one-paragraph
  `callout` before the first chapter says what the check covers, that the
  questions are written from the chapters' own text, and that there are no
  hints.
- **Exactly three items per section**, and **at least one auto-graded item**
  (`multiplechoice`, `textin`, or `sortbins`) among them. The lint (the
  `knowledgeCheck` profile in `BOOK_RULES`, `tools/lint/lints.mjs`, keyed
  per book like the practice floors) reports any other count, a section of
  only selfchecks, an item above the first `### N.M` heading, and any
  `fillin` or `graphplot` as an **error**. The count is per section because
  objectives and body subsections vary too much to equalise. A large unit
  (Biology's Unit 7, fifty sections, about 150 items) makes a page roughly
  twice the largest math check — say so in the handoff and let `npm run
  check:build` measure it, but do not thin the quota for one unit.
- **Author-written from the module.** Every item is built from the pinned
  CNXML module of the section it sits under, with **no new claim**:
  - a **summary** sentence, as a cloze `textin` or a select-the-term
    `multiplechoice`, exactly as `docs/subjects/life-sciences.md` "Summary items"
    prescribes;
  - a **glossary** definition, as a `textin` recall item (meaning as the
    prompt, term as the answer, one to four words, accept list of the
    ordinary variants);
  - a **body** passage, as a `multiplechoice` whose stem and every option
    are things the module prints (distractors of the same category from
    the same module — no "all of the above", no option that is also
    correct: read every distractor as a possible second key);
  - a **comparison table** with categorical columns, as a `sortbins`
    (columns become bins, rows become items — the life-sciences playbook's
    construction rule);
  - an explanation the module gives, as a `selfcheck` whose model answer is
    made of the module's own sentences and whose `===CHECKS===` rubric
    lists 2–6 clauses of that answer (one for a one-point answer). The rubric is required on this book's
    Knowledge Checks (lint error without it): with no hint and no key, it
    is the only thing that makes the item self-gradable. Each rubric clause
    keeps the model answer's content words and states no claim the answer
    does not; a verbatim substring is preferred, and a compression of one
    answer sentence (a dropped connector, a joined clause) is acceptable.
    `verify-section`'s phrase-coverage check enforces the word overlap; the
    author reads each clause against the answer for drift.
- **A Knowledge Check stem may not duplicate a section Practice item.**
  Re-asking a section item verbatim tests recall of the page, not the
  biology. A fact may be asked again with a different stem and, for a
  multiple choice, a different keyed emphasis or option set; a
  term a section item already keys is not a recall key here. Check the
  section's `## Practice` block before writing. The lint enforces this as an error — the
  `knowledgeCheck` profile's **duplicate-stem rule**, with the section side
  indexed by `tools/lib/practice-index.mjs` — and the rule is exact, not a
  similarity score: a check item is a duplicate when its normalized stem
  (case, punctuation, blanks, Markdown emphasis, and math delimiters
  ignored) equals the stem of any item on any section page of the book,
  body self-checks included, or on any of the book's other Knowledge
  Checks (the check under lint is dropped by file
  name, so a scratch copy is never compared with the committed page of its
  own range), unless both are multiple choices with different option
  sets; or when a cloze's stem with its answer written back into the blank
  equals a section cloze's, so moving the blank along one summary sentence
  is still the same item. Near-paraphrase
  is deliberately not measured: the sections' own contrast twins ("before"
  and "after zygote formation") share nine words in ten, so no threshold
  separates a lazy rewording from a legitimate twin — that judgement stays
  with the independent checker.
- **Spread across the section.** Where the section has three or more body
  `##` subsections, draw the three items from three different ones; with
  fewer, take the balance from the summary and glossary. Do not let a
  section's three items all test one paragraph.
- **A stem stands alone.** On a cumulative page the only referent a stem
  has is its `### N.M` heading, so "according to this section" points at
  nothing the learner can see. Write the fact into the stem instead
  ("Which pair of disciplines builds on both the life and the physical
  sciences?"). The lint rejects `this/the/that section|chapter|module|page`
  inside a Knowledge Check question; "the table" and "the figure" point at
  nothing on a cumulative page either ("According to the table of…").
- **A cloze blanks a term, not a phrase.** The blank in a summary or body
  cloze is a word or name the module bolds, defines, or uses as a name
  (`branch point`, `lateral line`), never a verb phrase, a list tail, or a
  plain adjective: "scientists must ________ that allows them…" keyed
  `collect accurate information` marks a correct learner wrong for `gather
  accurate data`, and "also found in ________" keyed `snow` for `hosts`.
  A cloze whose blank is the only word that can complete it ("four
  extraembryonic ________") tests nothing and is replaced too. Neither does
  a list left open at the tail — "including oxazolidinones and the
  ________" keyed `linezolid` — since any other member of the module's list
  also completes the sentence; blank a named term, not the last item of an
  open list.
- **The stem may not repeat the key's own word.** "Two leaves connecting
  *opposite* each other" keyed `opposite`, "which named *bacteriophage*"
  over three options that are not phages: a learner matches the word
  without the biology. Cover the key and ask whether the stem names it —
  or an accept member, or a clause that paraphrases one ("lower supplies
  of sperm" beside an accepted `sperm-depleted`). Nor may a stem name,
  list, or rule out its own options ("…uniporters, symporters, and
  antiporters" above an MC keyed antiporter), or carry an etymology or a
  "despite its name" clause that spells out the key. The mechanical
  version hits mostly ordinary shared vocabulary, so it is a checker and
  parent duty, not a lint.
- **Reverse recall is the same item, and a hint counts.** The four cases:
  (1) the fact backwards — a section page that asks "Frogs belong to which
  order?" → `Anura` has already tested the fact; a check textin "A tail-less
  amphibian of the clade Anura is called a ________" → `frog` is the same
  fact backwards; (2) the sentence a page item already uses, with the blank
  moved; (3) a check item whose key and defining fact a section item's
  `hint=`, distractor, rubric clause, or body self-check already prints ("in
  exactly the same location, or locus"); (4) a synonym key for the same fact
  asked in the same direction — an "Actinobacteria" textin is the page's own
  "actinomycetes" item under a different name. Not a case: a `selfcheck`'s
  hidden model answer that prints a key is not a reverse recall unless its
  rubric or hint prints it too; in a thin module that has run out of unasked
  sentences, accept the overlap and record it in the ledger note. The
  duplicate-stem lint cannot see any of this, and per-chapter checkers miss
  it, so run a **reverse-recall sweep** as its own wave, after the
  module-fidelity checkers and before the blind solve: one checker per two
  or three chapters reads every check item beside its section page's
  Practice block and body self-checks — and greps the unit's other section
  pages for each key, since a check item can re-ask a sibling section's item
  — and the parent adjudicates the flags. It can run on the finished chapter
  blocks before assembly. Its bar is the four cases above, not a term merely
  appearing on the page, and not a fact re-asked from a different sentence,
  nor, where no page item uses the sentence (case 2), with a different keyed
  emphasis. Each replacement is built from a
  different sentence of the module, keeps its item's type (a `textin` is
  replaced by a `textin`) unless the parent authorizes a change (no clean
  key of that type is left on the section page, or the page's footer
  declined the `sortbins`; the section keeps an auto-graded item either
  way), is checked by a second checker against the CNXML
  and the section page (body self-checks included), and is blind-solved
  before it is ledgered like any other item. A section-page edit re-opens
  the reverse-recall read for that section's check items, and a section-page
  claim correction re-opens them for the corrected value too: a check item
  built on the old sentence is now wrong.
- **Format tells.** The key must sit in the distractors' case, length band,
  and grammatical form: not the only capitalised option (`Kuru` beside
  lowercase diseases), not the only one without a parenthetical, not the
  only plain-text name among italic genus names, not the only option
  missing an article. Options must all belong to the stem's category (a
  "which type of spore" stem does not offer "sporangium"), and one kind (a
  drug class does not sit among drugs, a region among countries). Also a
  tell: options whose printed numbers answer the stem by inspection ("the
  lowest expenditure" over four values), and a key that is the only one of
  its chemical kind (the one anion among cations). Three options are
  allowed, so drop an odd option rather than keep it.
- **A distractor is the module's answer to a different question.** "Every
  option printed in the module" is easy to satisfy with a fact that is ALSO
  a correct completion of the stem — atomic mass for "protons and neutrons
  determine its…". Take each distractor from a sentence that answers a
  neighbouring question (the micronutrients' roles beside a macronutrient
  stem) and check it against the stem as if it were the key. An option
  naming the category the key belongs to, or a subset of another option,
  is a second key (life-sciences "Multiple choice").
- Multiple-choice options are three or four, parallel in grammar and length
  band. The corpus-wide answer-position gate measures the book across all
  its pages, so ~200 new items on one page can move it: spread keyed
  positions as you write, and if the gate fails, reorder with a
  deterministic seeded shuffle and say so in `Changes:` — never hand-pick.
- **Notation inside a stem, key, or option** follows `docs/subjects/life-sciences.md`
  §Notation, plus: a bare Greek letter outside math (α, β, γ) fails the
  lint's unicode-math rule unless it is a hyphenated nomenclature prefix
  (β-adrenergic, α-helix), so a subunit or a factor is spelled out —
  "alpha subunit", "beta-gamma subunit" — in a shortcode param. Molecule
  and proton counts are multiple choices, never textins; ratios and
  probabilities likewise.
- `mediafigure` is allowed when an item genuinely needs the figure (a
  Visual-Connection-style ask); the stem must already be vendored in the
  media manifest. A figure whose caption or alt names the answer leaks it —
  to that item and to its neighbours — so read the items on both sides and
  put the figure-reading item after the property questions about the same
  object.
- **No item may print another item's key on the same check.** A cumulative
  page puts dozens of sections' facts on one page, so a stem, an option, or
  a rubric can hand over a sibling item's answer even when the two sections
  are unrelated — one item's stem naming the organism that is another
  item's key, or an option that is the accepted abbreviation of a different
  item's answer. This is a read, not a lint: the mechanical check is
  swamped by vocabulary reuse across unrelated sections. The same rule
  bars a cloze from blanking the abbreviation of a name the stem itself
  already prints ("...Act of 2008, abbreviated ________" when the stem has
  already spelled out the initials it wants back); ask for the full name
  instead, or blank a different fact. The spelled-out-before-the-blank
  shape is a lint error, and so is a `textin`
  whose key the item directly above it in its `### N.M` section prints.
  Grep the whole assembled page for every key and accept after every
  replacement round, not just the one section's page and not just once —
  by root and by the grader's plural fold, not whole words only
  (`dermatophytes` leaks `dermatophyte`); `npm run kc -- leaks <page>`
  lists the candidates by key and plural fold, and where each sits. A
  candidate is a leak when the other item's text states the fact the item
  tests or singles out its key — a stem asserting it, an abbreviation
  option beside the spelled-out ask ("OTC"). A term
  the other item uses in another context, a distractor, or a hidden rubric
  clause that does not state the fact is shared vocabulary, not a leak:
  all candidates on the shelf's finished checks read that way. In a unit organised by body
  system, avoid keying a name every chapter's stems print (Microbiology's
  major pathogens; an organ or hormone in Anatomy and Physiology).
- The attribution footer follows the section-page form (licence, deep link
  to the source book, and a `Changes:` clause stating that every item is
  locally written from the named chapters' modules).

## Source and answer audit

Build a **source ledger** before authoring; it is the handoff artefact, not a
committed file. For every item record:

- module ID of the section it sits under, and the **subsection** it is built
  from — the CNXML `<section>` id and title for a body passage, or
  `summary`, `glossary` (with the `<definition>` id), or the table id;
- the exact sentence, definition, or table cells the item is built from;
- the chosen component, and the independently derived answer with a
  one-line justification from the module;
- for a multiple choice, where in the module each distractor appears, and
  why none is also correct.

That subsection tie is the provenance: the learner page groups by
`### N.M` only, and the ledgers carry the rest. When the item's answer-ledger
record is written (Verify, step 3), its `note` starts with
`KC <unit> <N.M> § <subsection>` so the tie survives in the committed data.
`npm run kc -- notes` writes those notes from the authors' provenance
files, and `npm run ledger:provenance` derives the tie for any check
record still without one.

Inspect the pinned CNXML module as the semantic source; the PDF is the
edition and visual evidence for figures and tables. If the module's summary,
body, and glossary disagree with each other, do not silently pick one: build
no item on the disputed sentence and report the discrepancy to the parent,
which logs it in `docs/openstax-errata.md`. Before reporting it, grep the
errata file for the module id: a defect a section page already disclosed may
carry an editorial decision the check must follow (erratum 150's "guanine
diphosphate" page deliberately builds no recall on the term). A term whose
only source is a known defect is not an anchor. Read every distractor
against the book's OTHER chapters too: chapter 16 frames p53 as a
transcription factor, chapter 10 as a G1-checkpoint regulator, so "a
cell-cycle checkpoint protein" is a second key by the book's own framing.
The same holds for a `textin` descriptor: grep the whole unit for a second
thing it describes, and pin the stem to the one referent ("the carrier
derived from riboflavin" keyed FAD, but FMN is derived from vitamin B₂ too).

## Verify

The biology triple check applies unchanged: author, then an independent
checker (on Opus — the life-sciences
"Independent checker" rule), then a fresh blind solver (`AGENTS.md`, "Which
model runs which agent") answers every graded item with the keys hidden. The checker answers each item with its key
covered before comparing, and runs every natural variant of each `textin`
key through the grader — double keys and accept gaps survive a Sonnet
checker and the blind solve. The parent's own read for tells and giveaways
is not optional either.

1. Reconcile the chapter/section headings against the authored book and the
   source ledger. Every section in the unit must be represented, at the
   quota.
2. Independent checker: re-read every item against the raw CNXML module
   (not the page) — stem and every option printed there, no second correct
   option, textin answer a term the module defines or prints, rubric
   clauses drawn from the model answer, no stem duplicating the section's
   Practice block — and report defects to the parent.
3. Blind solve, by the fresh solver: `npm run solve:emit` on the page, then
   `npm run solve:compare`; settle every disagreement against the module's
   text (source outranks general knowledge). Give the packets and masked
   section pages to a fresh Fable subagent, which leaves the parent free to
   read first; a parent fix re-hashes the item, and so does editing the
   figure or table the item names, so re-emit and re-answer that one — its
   solve packet carries the named block as `dependency` regardless of
   `--context`. Record each verdict and its `solved` block in the **answer
   ledger** (AGENTS.md §The answer ledger, `npm run ledger:merge` last,
   after every other edit — hashes depend on the final text; a merge keeps a
   provenance note and a solve whichever lands first): every item needs a
   record, and `npm test` fails at `verify:ledger` until it exists, since
   `--require-solved` covers this book's Knowledge Checks like its sections.
4. Run `npm run verify-section -- content/.../knowledge-check-XX-YY.md`; it
   runs the lints (quota, auto-graded floor, rubric, no-hint, duplicate
   stem), self-grades every `textin`, and checks every `mediafigure`
   resolves. Run it from the repository root, and give a scratch copy of
   the page a path that ends in
   `content/life-health-sciences/<book>/knowledge-check-XX-YY.md`: the
   book's rule profile is keyed by that path, and the duplicate-stem index
   is read from `content/` under the working directory. A Knowledge Check
   at a path with no `content/<shelf>/<book>/` segment is a lint error
   ("no book key") rather than a page with no quota and no comparison.
5. Run `npm test`; it validates the complete `content/` tree, every
   Knowledge Check range, heading, and weight, real-grader parseability, the
   answer-position gate, and all authoring lints. Move the baselines with
   `npm run baseline:update` (it moves `--min-exercises`, `--min-verified`,
   and `--min-replayed`; `--min-confirmed` stays put — Knowledge Check items
   are unmatched by `verify:source-keys` by design, which never visits a
   page outside `map.sections`). Then `npm run build && npm run
   check:build`.
6. Add the check's route to `REPRESENTATIVE_PAGES` in
   `tests/accessibility.spec.mjs` (the axe suite reads only those routes).
   In the browser, confirm the check sits last inside its unit in the
   sidebar, chapter/section grouping, no hint controls, correctly rendered
   figures, and working right and wrong submissions from every chapter.
7. Include the full source ledger, discrepancies and errata numbers, the
   chapter-weight shift, the page-size measurement, and uncommitted files in
   the handoff.
