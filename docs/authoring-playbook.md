# Section Authoring Playbook (Hugo edition)

How to author a section in the Hugo build. Content is
plain Markdown with Hugo shortcodes; React, JSX, MDX, and Nextra metadata
are not valid authoring syntax. The tooling (`npm test`, `npm run verify-section`) enforces the
mechanical rules — author, run the verifier, fix what it reports.

## Scope

This playbook is the subject-neutral core that governs every book. Each
subject has its own playbook under `docs/subjects/`:
[`math.md`](subjects/math.md) for the OpenStax math books — with
[`calculus.md`](subjects/calculus.md), the book file for the Calculus
volumes, on top of it — and
[`life-sciences.md`](subjects/life-sciences.md) for the
life-health-sciences shelf, under which each book has a short delta file —
[`biology.md`](subjects/biology.md),
[`microbiology.md`](subjects/microbiology.md), and
[`anatomy-physiology.md`](subjects/anatomy-physiology.md) — recording its
source, its CNXML-to-page mappings, and where it differs from the baseline.
[`chemistry.md`](subjects/chemistry.md) is the file for Chemistry 2e, the
first physical-sciences book: its notation, measured-quantity grading, and
figure rules are decided there, and its page-level rules are written by its
pilot.
[`physics.md`](subjects/physics.md) is the file for University Physics
Volume 1 (Physics 1 on the site): the decisions, the answer shapes, and the
gate rulings are there, and its authoring rules were written by its pilot
(Sections 2.1 and 2.2).
A subject playbook adds notation, media, and exercise-type rules on top of
this core, and wins where it differs; a book file wins over its subject
playbook. Read this core first, then the subject playbook.

## 0. Source-first workflow (required for AI agents)

Automated checks prove that syntax renders and an authored answer grades
against itself. `npm run verify:answers` re-derives roughly half the math
corpus numerically from the printed question; `npm run verify:source-keys`
compares a prose book's multiple-choice keys, textin answers, and self-check
model answers to the pinned module's solutions and glossary, and a math
fill-in's key to the printed solution of the source exercise it transcribes.
Neither proves the transcription faithful, and a fill-in that transcribes no
keyed source exercise (an author variant, a figure read, a knowledge-check
item) is read by neither, so `npm run verify:fillin-residual` refuses one
whose ledger record carries neither a derivation note nor a blind solve
(`solve:emit -- content/math --residual-fillins`): independent solving
remains required, and its record is what the gate checks.

Before writing:

1. Read `AGENTS.md`, this playbook, and—when applicable—the subject's
   Knowledge Check playbook (`docs/knowledge-check-playbook-math.md`,
   `docs/knowledge-check-playbook-life-sciences.md`, or
   `docs/knowledge-check-playbook-chemistry.md`). Inspect `git status` and preserve unrelated work.
2. For an OpenStax math book listed in
   `data/openstax/source-lock.json`, follow
   `docs/source/openstax-source-workflow.md`: use the pinned CNXML as the
   semantic/transcription authority and render the corresponding local PDF as
   edition evidence and the visual authority. Numbered sections resolve to
   modules through `data/openstax/source-map.json`; current upstream
   `main` is only an update candidate. For a source not covered by the lock,
   use the local source PDF as the content authority.
3. Keep a source ledger in working notes. For locked OpenStax material, record
   the module ID; IDs for retained or adapted exercises, problems, and
   solutions; and IDs for any disputed source elements. Also record the PDF
   page range, source section and exercise number, official answer location,
   component used, and any response-mode adaptation.
4. Preserve the source's objectives, exposition, definitions, procedures,
   examples, and mathematics. Omit only material explicitly allowed by the
   request/playbook. Never silently invent, condense, or “repair” source
   content. **“The source” means the pinned OpenStax CNXML/PDF, never this
   repo's pages.** The pinned files are never edited under any circumstance;
   “repairing the source” means making this repo's transcription deviate from
   what the source printed without a recorded decision. When the source looks
   wrong, exactly one of three cases applies:
   - **Defensible as printed → ship as printed.** A printed answer or sentence
     that is questionable but defensible on the source's own terms (a valid
     alternate form, the source's own rounding or ordering convention)
     transcribes as printed. Do not improve it; record the dismissed suspicion
     in the errata file's "Reviewed and *not* errata" list (rule 5).
   - **Confirmed source defect → correct the local page, without asking.**
     When the printed content fails on its own terms — the CNXML, PDF,
     official answer, and independent calculation disagree, confirmed against
     the raw CNXML plus one independent check — record the discrepancy with
     the evidence, then correct the local page to the module's own
     mathematics and log the defect (rule 5). This is the reviewed
     resolution; it does not require a human's approval. The upstream files
     still do not change. How loudly the correction is disclosed scales with
     what was corrected:
     - **A corrected claim, value, answer, or figure label** carries a
       visible source note beside it on the page AND an entry in
       `data/openstax/reconciliation-decisions.json`, so a later audit
       cannot silently reverse it. On a graded item the note goes after
       the item (or inside a `selfcheck`'s model answer), never inside the
       stem: a noted stem no longer matches the source exercise, so
       `verify-source-keys` reports the item `unmatched` and stops checking
       its key. Inside an italic note, write a species name plain — a
       nested `*` closes the italics.
     - **Neither the note nor the footer prints a key of the page.** A
       note says what the source printed and that the page differs; a
       footer `Changes:` clause names an item by where it is or what it
       asks, never by its answer. The content lint refuses a Source note
       that prints the adjacent item's key and a footer that prints a
       fill-in's key or a multiple-choice key written as mathematics, on
       every book (December 20, 2026: 59 such clauses
       in six finished books were reworded). It refuses a footer that
       prints a text item's answer on every book too
       (`tools/lint/footer-text-key.mjs`; December 24, 2026, when the three
       life-sciences books, which had listed their added items by answer,
       were reworded and the lint's owed list emptied). A clause names an
       added item by count, kind, and place, the place counted by
       `tools/lint/footer-text-key-report.mjs`; the rules a rewording
       follows are `docs/re-review/brief-footer-keys.md`.
     - **A note on its own line is written `*Source note:* The …`**: the
       label alone in italics, colon inside, then the sentence in roman.
       Any other form that starts a line (`*Source note: the …*`,
       `**Source note.**`, `*(Source note: …)*`, a bare label) is an error
       (`tools/lint/source-note-form.mjs`, December 23, 2026) on every page
       of every book: the math shelf and the three life-sciences books
       (587 notes) were swept that day. A note never starts inside a line of
       prose, and the same lint refuses one that does. It is a paragraph of
       its own **after the paragraph that holds what it corrects**, so the
       source's paragraph stays whole (indented to the item's text inside a
       list); after the figure or table, when that paragraph points at one
       below it or the note is about a caption or a row; and after the item,
       when it is about a stem or an option, never inside a `question`. A
       note that moves is re-read for its position words ("the figure
       below", "this paragraph", "the next sentence"). An organism's name in
       a note is marked italic like any other. The key-print lint reads a
       note in any form.
     - **A one-word typo** — a misspelling, a malformed binomial, a wrong
       journal volume — is corrected in place with no inline note and no
       decisions entry (a mid-sentence note costs the reader more than it
       tells). The footer's `Changes:` clause names it and the errata entry
       records it, and those two are not optional: a silent one-word
       departure is a defect of its own, and a checker's last pass diffs
       the page against the module for exactly that.
   - **Locally authored fields → just fix them.** Content with no source
     counterpart — `hint` text, distractor bodies, aria labels, and other
     scaffolding this playbook requires you to write — is not source content
     and is outside this rule entirely. Correct defects in it freely, with no
     source note, decision entry, or approval; an errata entry is needed only
     if the underlying mistake traces back to the source itself.
5. **Log confirmed upstream defects in `docs/openstax-errata.md` without
   asking.** Verify against the raw CNXML plus one independent check (the PDF,
   an answer key, or a parallel module), then write the entry — module id,
   element id, current text, why it is wrong, suggested correction — before
   handing the work back. Dismissed suspicions go in that file's "Reviewed and
   *not* errata" list with the reason. The file is gitignored, so this never
   affects the site or a commit. A subagent scoped to one content file reports
   its defects to the parent, which owns the errata file.
6. For chapter-sized work, divide by section. Each worker must read the same
   playbook, inspect its own source module and PDF pages, run its section
   verifier, and return its source ledger plus any upstream defects it found.
   The parent reconciles every section, logs the defects, and runs the
   book-wide gates. Which model each worker runs on is fixed by its kind —
   Author, Blind solver, or Clerk — in `AGENTS.md` "Which model runs which
   agent"; a brief or recipe names the kind.

The pre-July-22-2026 grandfathering record is in
`docs/history/authoring-playbook.md`. New sections and substantive revisions
follow the source-fidelity rule above; never use the grandfathering
exception to justify new omissions.

## 1. Where the file goes

```
content/<subject>/<book>/<NN>-<chapter-slug>/<NN>-<section-slug>.md
```

- Section landings (book cover, chapter overview) are `_index.md`, not
  `index.md`.
- Ordering is by frontmatter **`weight`**.
  Give each section the weight matching its `NN` prefix. At book level,
  chapters and Knowledge Checks share one sequential weight order: insert a
  Knowledge Check immediately after its ending chapter, then continue with the
  next unused weight. A chapter's weight therefore may differ from its chapter
  number after an earlier Knowledge Check.
- Sidebar label defaults to the frontmatter `title`. Set `linkTitle:` only if
  the sidebar label should differ.
- Numeric prefixes are zero-padded, start at `01`, sequential, no gaps. The
  validator enforces this.

Frontmatter for a numbered section:

```yaml
---
title: Add and Subtract Fractions with Common Denominators
description: >-
  One to two sentences summarizing the section.
source_section: "4.4"   # the section number in the SOURCE textbook
weight: 4
---
```

Book root `_index.md` also needs `license:` and `source:` (and carries
`cascade: {type: docs}` so the whole book gets the docs sidebar). Chapter
`_index.md` needs `source_chapter:`. Knowledge-check pages need
`source_chapters:` (e.g. `"1-6"`). `npm run validate` checks all of this.

This front matter is also the page's entire search-listing surface, composed
by the templates:

- The `<title>` tag (the search-result headline, NOT the on-page H1) is
  composed by `layouts/_partials/utils/seo-title.html` from `title` plus the
  book and `source_section`/`source_chapter` context — e.g. *"Solve Equations
  with Decimals – Prealgebra Practice, Section 5.4 | Athenaeum Populi"*. The
  section number is load-bearing: OpenStax reuses section titles within one
  book, and composed titles must be corpus-unique. A page may override the
  whole composition with `seo_title:` in front matter; do that only for a
  genuine collision the standard forms cannot break.
- `layouts/_partials/seo-jsonld.html` emits JSON-LD from the same fields: a
  `BreadcrumbList` on every page, `Book` on book roots (from `license:` and
  `source:`), `LearningResource` on chapters and sections, `Quiz` on
  knowledge checks. `description` becomes the node's description, so it must
  stay a real summary, not a placeholder.
- `npm run check:seo` (part of `npm run check:build`) verifies every built
  page: one non-empty suffixed title, unique across the corpus, a matching
  canonical, a parseable breadcrumb trail ending at the page, and the
  book-entity node. A failure usually means missing or duplicated front
  matter.

Every numbered section opens with its objectives callout, stating **one
objective per Markdown list item**:

```md
{{</* callout type="info" */>}}
**By the end of this section, you will be able to:**

- Identify counting numbers and whole numbers
- Model whole numbers
- Round whole numbers
{{</* /callout */>}}
```

**A section whose source prints no objectives** (Chemistry 2e 19.1: an
empty `<md:abstract/>` and no "By the end of this section" in the print)
invents none: its frontmatter says `source_objectives: none`, the page has
no callout, and its Practice groups are the page's own `## ` headings, each
group one of them, in the order they stand (content lint; the per-group and
per-section floors hold as for objectives). `npm run validate` refuses the
declaration beside a callout, and `verify:source-coverage` refuses it over a
module that prints objectives.

The list anchors the section-final `## Practice` block, which gives every
objective its own group, so `npm run validate` rejects a prose sentence here
(an objective may itself contain a comma). Enumerate the source's
objectives one for one: merging two into a single phrase ("use place value to
name and write whole numbers") hides one from the coverage rule, and
`source:check` flags the count divergence. Keep the wording of an objective
whose source text is flattened MathML in KaTeX (`$a^{m/n}$`). Where the local
page deliberately omits an objective, record the decision in
`data/openstax/reconciliation-decisions.json` with
`covers: ["objective-needs-review"]`.

Every chapter `_index.md` contains a reader-facing overview in this exact
shape:

```md
## Sections

- **Section title** — concise description derived from the section objectives.
```

List every authored section once. Do not copy visible print prefixes such as
`10.1`, and do not fall back to a bare linked outline or title-only bullets.
The content lint enforces the descriptive bullet shape.

## 2. Writing patterns

Notation, math, and table conventions are per subject: `docs/subjects/math.md`
"Writing patterns" for the math books, `docs/subjects/life-sciences.md` "Notation" for the life sciences.

**A sign the library has no name for does not build.** Every character
outside ASCII that a page prints is a Greek letter, a sign named in
`data/math-symbols.json`, or of a kind that file declares `unnamed`; a
sign new to the library is added to its `symbols` — name, how it is read,
TeX command, and `box: true` when it has one reading a learner must be
told — and the page itself adds nothing: the box above the page and the
name under the pointer come from the file (gate: `audit:build`, which
names the character to type in place of a twin such as ∆ for Δ;
`tools/build/symbol-names.test.mjs` holds the entry to KaTeX).

**Footnotes.** A source `<footnote>` that is a citation becomes an inline
parenthetical citation after the sentence it supports — author, title,
publication, year, pages — with a bare access URL dropped and a DOI kept.
Hugo has no footnote apparatus in this template and a citation is source
content, so it neither moves to the end nor disappears. Author names,
initials, title, and journal are copied verbatim ("E.O. List, D.E.
Berryman", never "List, Berryman").

## 3. Exercises and components (shortcodes)

**Fill-in (free-response math, graded in the browser):**

```
{{</* fillin
  question="Find the sum: $\tfrac{3}{6} + \tfrac{2}{6}$"
  answer="\frac{5}{6}"
  answerDisplay="$\tfrac{5}{6}$"
  hint="Add the numerators and keep the same denominator."
*/>}}
```

LaTeX in `answer` uses a **single** backslash (Hugo passes shortcode params
verbatim — no MDX doubling). `question`/`hint`/`answerDisplay` support inline
`$...$`. The verifier runs every `answer` through the real grader: it must
self-grade `correct`.

Every regular-section exercise needs a concise, strategy-oriented `hint`.
Strategy means the step to take or the place to look, never the result or
the fact that decides the item: in a math item the method, in a
vocabulary item the subsection, figure, or table
(`docs/subjects/life-sciences.md` "Text recall"). Knowledge Checks
deliberately omit hints.

Re-expression prompts (asking the learner to restate a printed value in
another form) need an `answerForm` so the grader checks the shape, not just
the value. The full `answerForm` token table, the re-expression discussion,
and the fillin answer-shape rules (unordered-list answers, digit-grouping
commas, braced exponents, `\\` outside environments) are documented per
subject; for math, see `docs/subjects/math.md`. A measured quantity in a
science book — a number keyed to its significant figures — declares
`sig-figs:<n> last-digit:<k>`, which compares the value at the key's own
precision, and a value read off a graph declares `reading:<division>`,
which takes any number within two tenths of the axis's smallest marked
division of the key; see `docs/subjects/chemistry.md`.

**A categorical answer is never a number.** "Is $7{,}248$ divisible by $5$?
Answer $1$ for yes or $0$ for no" grades a legend rather than the choice and
lets a coin-flip pass. Use `multiplechoice` with the alternatives themselves as
options (`yes`/`no`, `rational`/`irrational`, `Quadrant I`–`Quadrant IV`). The
lint rejects a fill-in whose question maps digits to named alternatives.

Every retained source “Try It” or check must become a real interactive
component — `fillin`, `multiplechoice`, `graphplot`, `textin`, `selfcheck`,
or `sortbins`, whichever matches the response. Never ship a static prompt followed
by `<details><summary>Check answer</summary>` or plain answer prose. Choose the
component that matches the learner's response; if the source interaction cannot
be represented faithfully, choose another source item or record the smallest
response-mode adaptation in the source ledger.

Learner-facing fields contain the exercise itself, not print UI:

- Remove prefixes such as `Try It 10.17.` from `question`, `hint`, and
  `answerDisplay`; retain the source number in the ledger.
- A standalone prompt does not keep a source part marker: write
  `Simplify $x^2$`, not `Simplify: (a) $x^2$`.
- Split a genuine multipart task into separate components unless one combined
  response is pedagogically necessary and supported by the grader.
- An `answerDisplay` shows its own item's answer only. One source question
  asked as consecutive fill-ins (the minimum value, then the point where it
  occurs) shows `$-1$` for the value, never `$f(1,0)=-1$`: that prints the
  next item's key. The lint refuses a display that prints a later fill-in's
  `answer` or `accept` member in the same run, unless the later question or
  the earlier item's own `answer` prints it too. It does not read a key of
  one or two characters, so check those by eye (`$f(2)=5$` before "Enter the
  $x$-value").

Keep each consecutive interactive practice set to **2–3 questions maximum**,
counting fill-ins, multiple-choice questions, and graphing questions together.
Choose prompts that cover the example's distinct skills instead of repeating
near-identical arithmetic. Dedicated `knowledge-check-XX-YY.md` pages are exempt
because they are cumulative assessments, and so is the section-final
`## Practice` block defined below.

**Multiple choice (text mode)** — options are one per line in the body; `answer`
must match an option string exactly:

```
{{</* multiplechoice
  question="Which symbol goes at the endpoint of $x > 2$?"
  answer="parenthesis"
  hint="Is $2 > 2$ true?"
*/>}}
parenthesis
bracket
{{</* /multiplechoice */>}}
```

Text-mode distractor rules: options parallel in grammar and length band, no
"all/none of the above" added locally, no option that is also correct (a
source distractor that is also true is an erratum — log it and replace the
option, disclosing the change).

**Multiple choice (graph mode)** — "which graph is correct?". Options are
separated by a line `===OPT===`, with `answerIndex` (0-based). Author each
option as its graph-core spec JSON — the same spec language as `apfigure`,
with the kind riding INSIDE the JSON when it is not a plain graph
(`"kind": "graph" | "numberline" | "figure" | "space"`, default `graph`) — and the
`<ap-figure>` component renders it in the option button with the full
measured-metrics/auto-fit treatment:

```
{{</* multiplechoice
  question="Which graph shows the point $(5, 2)$ plotted correctly?"
  mode="graph"
  answerIndex="1"
  hint="Go right to $x = 5$ first, then up to $y = 2$."
*/>}}
{"ariaLabel":"A point plotted at 2 on the x-axis and 5 on the y-axis, with the coordinates reversed.","xMin":0,"xMax":7,"yMin":0,"yMax":7,"tickLabels":true,"points":[{"at":[2,5]}]}
===OPT===
{"ariaLabel":"A point plotted at 5 on the x-axis and 2 on the y-axis.","xMin":0,"xMax":7,"yMin":0,"yMax":7,"tickLabels":true,"points":[{"at":[5,2]}]}
{{</* /multiplechoice */>}}
```

Every option spec needs an `ariaLabel` — it is the option button's
accessible name, and it must describe the graph without giving the answer
away: **describe, never evaluate**. Naming coordinates is the house
convention ("A line falling from left to right, crossing the x-axis at −4
and the y-axis at −2") — the learner still has to do the mathematics. What
leaks is a label that judges its own option ("…with the coordinates
reversed"), which lets a screen-reader user answer by elimination. Write
what is drawn and let the reader judge it.

**Every distractor must differ from the correct option in the drawn objects,
never only in a marked point.** An option carrying the identical curves with
the dot moved off the intersection cannot be labelled honestly at all — any
truthful description of it names the answer. Vary the
slope sign, the intercept sign, the steepness, the opening direction, or make
the pair parallel; then mark each option's own true crossing or vertex, and pin
every shared feature identically across options so exactly one thing varies.
Watch for a system whose two lines share a $y$-intercept: every
intercept-preserving distractor then crosses at the same point, so the
intercepts are what you have to vary. The lint validates every spec option exactly like an `apfigure` body
(it must parse, carry the `ariaLabel`, and build through the real engine),
and the figure layout gate covers option figures automatically. Every option
is a spec: a prerendered `<svg>` option block fails both the lint and the
build.

**Graph it yourself (GraphPlot):** config (answer + grid) is JSON in the body.

```
{{</* graphplot
  question="Graph the line $y = -4x$ by placing three points on it."
  answerDisplay="$y = -4x$"
  ariaLabel="A blank grid from −7 to 7 on both axes."
  hint="The line passes through the origin."
*/>}}
{"answer": {"slope": -4, "intercept": 0, "plotPoints": 3}, "grid": {"xMin": -7, "xMax": 7, "yMin": -7, "yMax": 7}}
{{</* /graphplot */>}}
```

Every supported `answer` shape, the grading contract each one carries, and
the graph-recognition companion rule (a section that asks the learner to
draw a graph also asks them to recognize one) are documented per subject;
for math, see `docs/subjects/math.md`.

**Callouts / cards** (Hextra shortcodes):

```
{{</* callout type="info" */>}}
**Note.** Body markdown, including $math$.
{{</* /callout */>}}
```

**Static figures (Graph / NumberLine / Figure):** author the figure as its
graph-core spec inside the `apfigure` shortcode — never as hand-written or
pasted SVG:

```
{{</* apfigure kind="graph" */>}}
{"ariaLabel":"The line y = 2x + 1.","lines":[{"slope":2,"intercept":1,"label":"y = 2x + 1"}]}
{{</* /apfigure */>}}
```

`kind` is `graph`, `numberline`, `figure`, or `space` (a figure in three
dimensions); the body is one JSON object
whose properties map to the matching `buildGraph`, `buildNumberLine`,
`buildFigure`, or `buildSpace` builder in `assets/js/lib/math/graph-core.mjs`
(`buildSpace` in `space-figure.mjs` beside it). Every figure MUST
carry an `ariaLabel` — it is the accessible name and the no-JS fallback
description. The `<ap-figure>` Web Component lays the spec out from
measured text metrics and fits the viewBox around everything it drew, so a
label cannot be cut off. Author the mathematical objects and let the engine
place them; `labelSide` is honored exactly as written wherever you state it.

The placement engine's behavior, the full set of figure primitives, and the
legacy-figure conversion workflow are documented per subject; for math, see
`docs/subjects/math.md`.

**Text recall (`textin`)** — a short TEXT answer (a term, a name, a short
phrase) graded in the browser by normalized exact match. It is the word
counterpart of `fillin`, whose math input cannot take words at all:

```
{{</* textin
  question="A suggested and testable explanation for an event is called a ________."
  answer="hypothesis"
  accept="hypotheses"
  hint="It is proposed before the experiment, and an experiment can disprove it."
*/>}}
```

`textin` is **unpaired**, exactly like `fillin`: no closing tag. `question`
must not contain `$…$` math — a text field has no spoken-math name; use
`multiplechoice` for a prompt that needs math. `accept` lists alternate
spellings graded as correct too, **`|`-separated** (`accept="a|b|c"` — a
comma joins the items into one member the grader can never match, and the
lint rejects it); grading already ignores case, diacritics, punctuation,
hyphen-versus-space, a Greek letter for its name (`α` ≡ `alpha`), and a
leading article, and it folds the **regular
plural both ways** on every listed form: a typed `cells` for `cell` and
`gases` for `gas` (a trailing `s` or `es`), and a typed `receptor` for
`receptors` and `gas` for `gases` (the `s`, or an `es` after s/x/z/ch/sh,
stripped from a last word shaped like a regular plural; never from one
ending `-ss`, `-us`, `-is`, `-ics`, `-ies`, or a digit + `s`, so `genus`,
`mitosis`, `species`, `genetics`, `70S` do not fold), with no stemming. So
list only an irregular plural or singular (`hypotheses` above, `septa`,
`bacteria`/`bacterium`, `mosquito` for `mosquitoes`); a regular plural or
singular in `accept` is a lint error. A prompt or hint that prints a
member's regular plural or singular is the same retype hazard as one that
prints the member.

Three neighbour and hint rules are lint errors
(`tools/lint/lints-leaks.mjs`). In a Practice group or a Knowledge Check
section, the item directly above a `textin` — its stem, its options, or its
hint — may not print the textin's key, an accept member, or a plural or
singular the grader folds onto either; order the group so the recall item
comes first, never edit a source stem or option to pass. A `textin` hint may
not print a word built on a one-word key of five letters or more — a word
containing it (*micronutrients* for `nutrient`) or sharing its first
max(4, length − 2) letters (*pronation* for `prone`, *lignified* for
`lignin`). And an acronym `textin` may not have its expansion spelled out
right before the blank ("…fluorescence-activated cell sorter, or
________" keyed `FACS`); ask "…known by the four-letter abbreviation
________" instead. The leak also runs FORWARD out of a `selfcheck`: its
model answer or a rubric clause may not print the key of the graded item
that follows it (a Critical Thinking answer naming the condyles and the
talus above the Review items keyed to them, *Anatomy and Physiology 8.4*);
`selfcheckForwardLeak` rejects it, and a reveal that prints a distractor
beside the key is a contrast and exempt. A section page's closing `<small>` footer must be the
real attribution — the OpenStax link, the licence link, at least 200
characters — a `FOOTER` placeholder once passed `verify-section`. A hint says where to look — a subsection, figure, or
table — and a subsection whose title IS the key is named by position ("the
last of the Heavy Metals subsections"), not by title; it never states the
fact the correct option asserts. One leak no lint sees yet: a glossary
`textin` that re-asks a source item on the same page in reverse — pick
another term. (A `textin` keyed to a term its own `###` objective heading
prints is avoided when the objective offers another term, but it is a
preference, not a defect.)
Fix a leak by reordering or rewording, never by changing the item's type
(`docs/subjects/life-sciences.md` Exercises). One leak neither fixes: items
that stand under only SOME parts of an exercise and so answer the question
asked of every part ("ionic or covalent? If ionic, write the ions") — those
go in a `followup` (below).

**Self-check (`selfcheck`)** — a free-response prompt with a model answer to
compare against. Nothing is graded or stored: the learner writes, reveals
the model answer, and marks the item correct or for review:

```
{{</* selfcheck question="Why do scientists publish their results?" hint="Think about verification." */>}}
Publishing lets other scientists verify, challenge, and reproduce the work.
{{</* /selfcheck */>}}
```

`question` and an optional `hint` are the only params; `answer`, `accept`,
and `answerDisplay` are rejected — a self-check has no key. The inner content
is the model answer, in Markdown. On a numbered section or a Knowledge Check
the inner content must end with a `===CHECKS===` line followed by 2–6 rubric
checkpoints, or one where the model answer makes one point (the lint requires the rubric wherever a learner meets the item, and takes one clause only under a one-sentence model answer; a one-point answer is never split in two, nor padded with a clause that repeats the stem) — one clause of the
model answer per line, rendered as check-off boxes ("Did your answer
mention:") under the revealed model answer, so self-marking is against a
checklist instead of a wall of prose:

```
{{</* selfcheck question="Why do scientists publish their results?" hint="Think about verification." */>}}
Publishing lets other scientists verify, challenge, and reproduce the work.
===CHECKS===
other scientists verify the work
challenge and reproduce the work
{{</* /selfcheck */>}}
```

Checkpoints come from the model answer, never extend it — the lint holds
each clause to the model answer's own words (in Chemistry, to a run of
them: `docs/subjects/chemistry.md`, "Selfchecks") — and contain no `$` math
(they are checkbox labels), one case apart: a clause may hold inline math
copied exactly from the model answer when Unicode has no letter for its
subscript (a capital R under a vector, December 27, 2026).
**A checkpoint is not cut off before the object of its last word ("an
acceleration of at most"), and does not open, in mid-sentence, on "which",
"who", "whom", or "whose"**, with or without a preposition before it, **nor on
"to" and a verb** ("to produce hydrogen gas" says what a thing is for and not
what does it: the clause starts at the words before it, or at its verb where
the stem asks what a thing does) (lint, on
every book: the governing words its code lists; an ending on "to", "of", "the",
or "than" is read on Chemistry and Physics only).

**Sort into bins (`sortbins`)** — categorize 4–12 items into 2–4 labelled
bins, graded in the browser as the label→bin mapping. Built from a source
comparison table (the bins are the table's data columns); the config is JSON
in the body, like `graphplot`:

```
{{</* sortbins question="Assign each replication property to the cell type it describes." hint="Think about chromosome shape and chromosome ends." */>}}
{"bins": ["Prokaryotes", "Eukaryotes"],
 "items": [
  {"label": "Single origin of replication", "bin": 0},
  {"label": "Telomerase present", "bin": 1},
  {"label": "DNA polymerase III elongates strands", "bin": 0},
  {"label": "PCNA sliding clamp", "bin": 1}]}
{{</* /sortbins */>}}
```

`bins` is 2–4 unique labels; `items` is 4–12 `{label, bin}` entries with
`bin` a 0-based index into `bins`. Every bin owns at least one item and none
owns more than two-thirds of them (all-in-one-bin is not an exercise).
Author the items INTERLEAVED, never grouped by bin — the no-JS shell prints
authored order, so grouped order leaks the key, and the lint rejects it
(there is no runtime shuffle by design; the JS-free shell stays honest). No
`$` math anywhere — item and bin labels become button names, and a button
has no spoken-math name — and no bin-label content word may appear in an
item label (the giveaway rule, textin's answer-in-question hazard in bin
form). Grading is partial-credit, with no drag. Which source tables qualify (the categories may run along
either axis), when an unkeyed prose question converts into one, and how the
source cross-check reads them are subject-specific; see
`docs/subjects/life-sciences.md`.

**Follow-up (`followup`)** — a paired wrapper with no params, written
directly after a `multiplechoice`, `textin` or `fillin`; the items inside it
stay hidden until that item is answered correctly, and the item's verdict
then says how many more questions follow. Use it for one shape only: an
exercise that asks the same first question of every part and a further
question of only the parts answered one way, where the further items left in
the open would give the first answer away by being there (*Chemistry 2.6*:
six compounds classed ionic or covalent, the ion symbols asked of the four
ionic ones), or a yes/no question whose source asks a further question
only "if so" (*Chemistry 4.2*: "Is this a redox reaction? If so, …
identify the oxidant"), where the further item standing in the open
answers the first. The items inside are ordinary items — every gate, the lint and
the practice counts read them as if the wrapper were not there — and each
still carries its whole stem. It holds items and nothing else: prose inside
would vanish with them. The lint refuses a followup that is unclosed,
nested, empty, holding text, or not directly after a graded item; for a
book that grades only source-keyed items, `verify:source-keys` refuses the
shape left unwrapped. Do not use it to pace a page or to hide a later step
of a worked sequence — an item every part carries leaks nothing and stays
in the open.

    {{</* multiplechoice question="…ionic or covalent… BaO." answer="ionic" hint="…" */>}}
    ionic
    covalent
    {{</* /multiplechoice */>}}

    {{</* followup */>}}
    {{</* textin question="…BaO. Enter the symbol of the cation." answer="Ba²⁺" answerForm="formula" hint="…" */>}}

    {{</* textin question="…BaO. Enter the symbol of the anion." answer="O²⁻" answerForm="formula" hint="…" */>}}
    {{</* /followup */>}}

**Equation box (`equationbox`)** — a paired wrapper with no params for an
equation the source prints in a box (*Physics 1*: `<note
class="equation-callout">`). It holds the `$$…$$` display, or the few the
source boxes together, and nothing else, and renders as a tinted box with no
icon. A boxed law or definition with a title is a `titledbox`. The lint
refuses a box holding anything but displays, and a callout holding only
displays.

    {{</* equationbox */>}}
    $$\vec{\mathbf{B}} = \alpha\vec{\mathbf{A}}$$
    {{</* /equationbox */>}}

**Titled box (`titledbox`)** — a paired wrapper for a law or definition the
source boxes under a title (*Physics 1*: a `<note>` with no class). `title`
(required) is the source's title and may hold inline math; the body holds the
note's paragraphs and displays. It renders as the equation box with the title
in bold on its first line, which is not a heading. The lint refuses a box with
no title or no body.

    {{</* titledbox title="Newton’s First Law of Motion" */>}}
    A body at rest remains at rest …
    {{</* /titledbox */>}}

**Media figure (`mediafigure`)** — a vendored raster figure (photo,
micrograph, diagram) with its alt text, caption, and optional extended
description. It is the only sanctioned path for a file-backed image: `src`
must name an entry in a media manifest (`data/media/<book>.json`), which is
also the build audit's allowlist, so an image that was never vendored cannot
ship:

```
{{</* mediafigure src="biology/Figure_01_01_01-3978" alt="…" */>}}
Formerly called blue-green algae, these (a) cyanobacteria … (credit a: modification of work by NASA; credit b: …)
{{</* /mediafigure */>}}
```

`src` is `<book>/<stem>`, the manifest key; `alt` is required (≤ 600
characters) and the inner content is the caption, credit line included. An
optional `id` (lower-case words joined by hyphens, one of a kind on its page)
is an anchor for an item lower on the page that reads the figure: the stem
links it, `[the table of orders of magnitude above](#orders-of-magnitude)`
(lint; `ledger-carry` reads the link as its words). The
math books' prohibition on every other file-backed image form (`![]()`,
`<img>`, `{{< figure >}}`, CSS images) is unchanged; the vendoring pipeline,
the image-accessibility policy, and every other detail of this component are
subject-specific — for the life sciences, see `docs/subjects/life-sciences.md`.

A figure whose file is wider than the text column (704 px), or that the
source prints scaled down, is shown smaller than its pixels, and the
template puts an **Enlarge figure** link under its caption on its own:
without JavaScript it opens the full-size file; with it, the link and the
image open a viewer in place (fit to the window, the file's own pixels, up
to three times that; `assets/js/figure-enlarge.js`). A diagram wider than a
phone's column (342 px) and no wider than 704 px has the link on a phone
only (`data-narrow`; a photo has none), and on a desk where the page draws
it below nine tenths of its width, as inside an indented block.
There is nothing to author and no param. So a hint or a stem may send the learner to "the
periodic table above" even where its smallest print cannot be read in the
column — and a table of the same facts in an appendix is still worth the
link (`docs/subjects/chemistry.md`, appendix links).

A shortcode param never holds an HTML character reference (`&quot;`,
`&amp;`, `&#39;`): the template escapes attribute text, so it ships
double-escaped and a screen reader reads the entity's letters. Quote inside a
param with '…' or "…". Lint error. **Never a
straight `"` inside a double-quoted param**: it ends the attribute, and the
shortcode parser then misreads everything after it on the page. Use single or
curly quotes, or Hugo's `\"` escape, and run `npm run lint` after every page
you edit, not once at the end.

### The section-final `## Practice` block

Every numbered section closes with a `## Practice` heading. It is the **last
heading before the attribution footer**, sitting *after* the section's end
matter (`## Key equations`, `## Key concepts`, `## Key terms`, …): a reader
reviews the key terms and concepts first, then attempts the practice. In a
section with no end matter, `## Practice` still closes the section.

End matter is written as headings, never prose. A bold paragraph such as
`**Key terms.** …` on its own line is a lint error: convert it to a
`## Key terms` heading followed by the same content with the bold prefix
dropped, keep the wording verbatim, and place it with the rest of the end
matter — before `## Practice`.

A `## Key terms` glossary is a bullet list, one `- **term** — meaning` per
bullet, so a reader can scan it. Two or more such entries run together in
one paragraph or one bullet is a lint error. A block written as prose sentences ("A **linear inequality** is
…") is not a glossary paragraph and is left as prose.

Inside it, **one `### ` group per section objective, in the order the
objectives callout lists them, each holding at least two interactive
exercises** (`fillin`, `multiplechoice`, `graphplot`, `textin`, `selfcheck`,
and `sortbins` in any mix — see the auto-graded rule below). Each
group heading repeats its objective verbatim; the lint compares them ignoring
case, spacing, and trailing punctuation. A section needs at least five
exercises overall, so a one- or two-objective section carries more than the
per-objective minimum:

Floors are per book. The defaults above — at least two interactive
exercises per objective group, at least five per section — hold everywhere,
and a book may publish a HIGHER floor in the lint's per-book table once its
corpus already meets it (the retrofit lands first, then the rule, never a
grandfathered warning). The life-sciences floor is three exercises per
objective group and eight per section; see `docs/subjects/life-sciences.md`.

```md
## Practice

### Identify the place value of a digit

{{</* fillin question="…" answer="…" hint="…" */>}}

{{</* fillin question="…" answer="…" hint="…" */>}}

### Round whole numbers
…
```

The size scales with the section rather than being a flat count: a
six-objective section cannot cover its objectives in five questions, and a
multipart source item expands into one exercise per part.

- **Source.** Select from the source textbook's end-of-section exercise sets
  ("Practice Makes Perfect" / Section Exercises), using only items whose
  answers are visibly present in the official Answer Key. OpenStax often
  prints only odd-numbered answers, but parity can change by chapter —
  inspect the actual key pages rather than assuming. Record every item in the
  source ledger with the same evidence required for any retained exercise,
  and independently solve each one against the key.
- **Coverage.** Every objective gets its own group. Where an objective's own
  exercise group is thin, draw a covering item from the section's Mixed
  Practice or Everyday Math group rather than repeating one skill.
- **Auto-graded coverage.** Every objective group also needs at least one
  auto-graded item (`fillin`, `multiplechoice`, `graphplot`, `textin`, or
  `sortbins`) (lint-enforced). A group holding only `selfcheck`s does not
  cover its objective, since nothing in it is graded.
- **Multipart items.** Expand a multipart source exercise (ⓐ–ⓔ) into one
  component per part, kept adjacent inside its objective's group; every part
  counts toward that group's minimum. Do not reduce a multipart item to a
  single part. Where one multipart item would satisfy a group on its own and
  its parts are near-identical drill, prefer two distinct source exercises.
- **Never merge separate source exercises into one component.** The rule above
  runs both ways: one component per source exercise, or per part of one. Do
  not fold two or three independent items into a single question with a tuple
  answer (`answer="(11,125,2)"`), and do not build a multiple choice whose
  options each bundle several unrelated conversions. Merging hides items from
  the coverage rule and produces answers no learner would enter. A combined
  response is allowed only where the source item itself asks for one ("give
  the center and the radius"), and then the question must name the order of
  the entries. Check the CNXML before assuming: consecutive `<exercise>`
  elements under one "In the following exercises…" instruction are separate
  items, not ⓐⓑⓒ parts — only markers inside a single `<exercise>` are parts.
- **Hints.** These are regular-section exercises: every one needs a concise,
  strategy-oriented `hint`.
- **Cap exemption.** Practice-block questions are exempt from the 2–3
  consecutive-question limit. The limit still governs the in-page practice
  sets that follow worked examples.
- **Attribution.** Update the section's footer "Changes:" note to disclose
  that selected end-of-section exercises were adapted into interactive
  practice; a footer claiming the end-of-section exercises were omitted is
  stale once the block exists.

Every numbered section carries the block, and the content lint reports a
missing one as an **error** naming that section's minimum. A present-but-
malformed block — an under-filled group, a group that is not an objective,
groups out of order, an exercise outside any group, too few exercises
overall, wrong placement, or a duplicate heading — is a lint error too.

The grading engine's own notational limits, and the closed-class record of
fill-ins that were passable by retyping their own prompt, are documented per
subject; for math, see `docs/subjects/math.md`.

### Knowledge Checks (every edition)

A Knowledge Check is a cumulative self-test at book level (math: a chapter
range), unit level (life sciences: one page per unit), or block level
(Chemistry: one page per block of chapters) — not a section. The rules
every edition shares live here; each subject's edition
(`docs/knowledge-check-playbook-math.md`,
`docs/knowledge-check-playbook-life-sciences.md`,
`docs/knowledge-check-playbook-chemistry.md`) adds how its items are
sourced and counted.

- **Placement.** `content/<subject>/<book>/knowledge-check-XX-YY.md`, at
  book level beside the chapter folders, `XX-YY` the zero-padded chapter
  range. Frontmatter: `title`, `description`, `source_chapters: "1-6"`, and
  a `weight` one past its last chapter (chapters and checks share one weight
  sequence — §1). Knowledge checks are exempt from the numeric-prefix rule;
  the validator knows this.
- **One range, stated once.** A book's Knowledge Check ranges must not overlap.
  The filename, title, `source_chapters`, chapter headings, and sidebar
  placement must describe the same range. If a published range is renamed,
  add a Hugo `aliases` entry for the old URL.
- **Cumulative and grouped.** Items cover every chapter in the range, under
  one `## Chapter N` heading per chapter and one `### N.M` heading per
  authored section, so a miss points the reader at exactly one section.
- **No hints.** Quizzes never have them; the lint reads the whole file and
  rejects any `hint=`.
- **The 2–3 consecutive-question limit is waived** on a cumulative check —
  still select for coverage, never repetition.
- **Real components only.** No print-only labels, no static "Check answer"
  disclosures, no file-backed textbook images (a life-sciences check may use
  `mediafigure` for a figure-reading item).

## 4. Verify (the workflow)

From the repository root:

1. Reconcile the finished page against the pinned CNXML, source ledger, and PDF
   images: objectives, examples, math, figures, retained exercises, and
   official answers must all match or have an explicit reviewed decision.
2. Independently solve every touched interactive question and compare both the
   prompt and answer with the source Answer Key. Do not infer correctness from
   self-grading.
3. Record those derivations in the **answer ledger** — authoring or editing an
   exercise is what creates the obligation, and `npm test` fails at
   `verify:ledger` until the record exists. Editing a figure or table an
   exercise names is editing the exercise: its record is stranded and must
   be re-read.
   `npm run ledger:list -- --unverified` prints every unrecorded exercise
   with its hash; write one or more result files in the shape AGENTS.md
   §The answer ledger documents, from the step-2 derivations — never from
   the authored key — and fold them in with `npm run ledger:merge <dir>`. After editing
   existing exercises, `node tools/verify/answer-ledger.mjs prune content` drops the
   records stranded by their old text.
4. `npm run verify-section -- content/<subject>/<book>/<ch>/<sec>.md`
   — lints, renders every math run, and confirms that each fill-in answer is
   parseable by the real grader. Fix every ✗: every finding fails the run,
   and there is no warning tier to leave for later (§5). For a section page (one
   with a `## Practice` heading), it also prints an informational `facts:`
   panel — figure counts by `kind` and which stems carry a `longdesc`, body vs.
   Practice selfcheck counts, Practice item counts by type, the Key terms
   bullet count, and the internal (`/…`) link count. It never fails the run;
   compare its counts against the footer's `Changes:` clause before reporting
   a discrepancy — a mismatch usually means the footer's count is stale.
   Then run `npm run source:diff -- content/<subject>/<book>/<ch>/<sec>.md`
   (needs the pinned CNXML checked out — `npm run source:fetch`; it skips
   loudly, exit 0, when the checkout is absent). It diffs the page's prose
   against its pinned module: ADDED lists page sentences with no source
   coverage (a legitimate cross-reference rewrite is fine; a claim the source
   never makes is not), NEAR-MISS WORDS lists page spellings close to an
   unused source word (a silently "corrected" or miscopied term — inflections
   and the page's own cross-reference words are already excluded) — a hit
   disclosed in the footer's `Changes:` clause is suppressed automatically —
   and MODEL-ANSWER SENTENCES lists selfcheck model-answer sentences whose
   vocabulary the whole module (end matter and solutions included) does not
   cover. That last check is weak by construction (a paraphrase in the
   module's own words scores as covered), so the checker still reads each
   self-check answer beside the module. An independent checker
   runs the tool and must explain every ADDED sentence, every undisclosed
   NEAR-MISS word, and every MODEL-ANSWER sentence.
5. Run `npm test`. It includes whole-repository structure validation,
   per-page real-grader verification, the corpus-wide answer cross-checks
   (`npm run verify:answers` — every mechanically checkable answer is
   re-derived numerically from its own question; `npm run verify:source-keys`
   — every prose-book key and every transcribed math fill-in is compared to
   the pinned source's own solution; `npm run verify:fillin-residual` — no
   math fill-in ships with neither of those nor a recorded derivation or
   blind solve), the answer-ledger gate (which, for a prose shelf, also
   requires the orchestrator's own solve of every graded item — see the
   subject playbook), unit tests, repo-wide authoring lints, documentation
   consistency checks, and KaTeX parsing.
   `npm run validate` remains available as a focused structure-only command.
   A cross-check failure means the answer disagrees with the printed
   question: solve it independently before touching either side, and if the
   checker is wrong about sound content, narrow the checker (§5 rules).
6. For chapter/bulk work, run `npm run build` and `npm run check:build` (or
   `npm run ci`). The production audit checks, among other things, that math
   pages load the pinned KaTeX CSS and that its hidden accessibility layer
   cannot appear as duplicate visible math.
7. Open every changed page with `npm run serve`. Confirm real components
   render and grade, prose/math spacing is visible, formulas appear once, and
   figures match the PDF. Also open a changed chapter landing page.
   For screenshots, build and serve the shipped bytes instead —
   `npm run build && npm run serve:public` (port 1315) — never the dev
   server, which injects a livereload script and serves unfingerprinted CSS.
   `node tools/build/screenshot-page.mjs <route>` captures light/dark full-page
   shots plus a high-zoom crop of every figure and fails on duplicate KaTeX
   or unlabelled SVGs — use the crops for the figure-vs-PDF comparison, and
   inspect curve tips and corners at zoom, where spline and stroke defects
   hide.
   `node tools/build/screenshot-components.mjs <route>` crops every component
   on the page in both themes, each driven into its reviewable state (a wrong
   answer graded, a model answer revealed, an extended description opened) —
   read those PNGs for every new exercise and figure; a full-page capture of a
   long section is unreadable and never shows a component's graded state.
8. Run `git diff --check` and report the changed/untracked files plus the
   source ledger and pages visually checked. Commit as `AGENTS.md`
   "Commits" says: a run's own files at its green close-out, nothing
   outside a run unless asked.

## 5. Working rules

`npm run lint` reports **zero errors, and errors are all there is** — the
lint has no warning level and no category of known-defective content to
grandfather. The working rules:

- **Never add a warning level back.** Every new rule lands as an error with
  the corpus already clean, or it does not land. A non-blocking tier in a
  diff is a review failure, not backlog.
- **No bulk regex fixes.** Where a rule names a pedagogical defect, its repair
  depends on the source exercise. Retrofit by section, verify by section.
- **A rule that fires on sound content is a bug in the rule.** Narrow it, with
  a test for the case it was wrong about — do not add an exemption for the
  page.
- **End the session with `npm run baseline:update`.** It runs the five
  counting gates, recounts `--min-verified`, `--min-confirmed`,
  `--min-replayed`, `--min-exercises`, and `--min-covered`, rewrites each in place in
  `package.json`, and refuses to lower any of them without
  `--allow-decrease`. Commit its rewrite with the content. The baselines
  ratchet differently: `--min-verified` and `--min-confirmed` are exact (a
  move either way is news about what the cross-check can read);
  `--min-replayed` and `--min-exercises` are floors (both counts rise with
  ordinary authoring; only a drop means a gate went quiet). A deliberate
  drop — a replaced duplicate, a disclosed deviation, a mirror-rule
  conversion — is traced to its item and named in the commit.
- **A lesson is placed at every close-out, and at a block's end the text
  added to each changed document is read for drift**
  (`docs/briefs/consolidate.md`); a document is consolidated whole only
  when Derek asks. A lesson becomes a
  gate, one rule merged into its place, or history only.
  `npm run corpus:words`, part of `npm test`, prints the words of every
  document and reader beside those at its last consolidation; no count is
  a limit, and a consolidation takes only the cuts that cannot lose a rule.
- **A decision left to Derek is shown, not only described**. Whenever a handoff says something is "up to Derek",
  "for Derek", "needs review", or a ruling he may want to overrule, the
  same message shows him an example of it:
  - **On the page**: build, serve the build (`PORT=1315 npm run
    serve:public`), and open the page in his browser (`open <url>`), saying
    which heading and which item to look at. Where the spot is hard to
    find, open a scratch copy or a small comparison page with the spot
    highlighted instead; a scratch page is never committed.
  - **In the chat**: the item as the learner sees it — stem, options, key —
    and, for a ruling, what the page would carry if he decided the other
    way, with the difference marked.
  - Either or both, by what the decision needs: a rendering question needs
    the page; a wording or rule question can be settled from the chat
    alone. A bare description ("5.2 has no calculation item") is not
    enough for him to decide on.
  - Stop the server when he says he is done.

## Done checklist

- [ ] Pinned CNXML and PDF/Answer Key pages inspected; source ledger complete.
- [ ] Source fidelity reconciled; any discrepancy/adaptation explicitly recorded.
- [ ] Frontmatter complete (`title`, `description`, `source_section`, `weight`).
- [ ] Chapter landing uses descriptive `**Title** — summary` section bullets.
- [ ] Every retained practice item is a real component with no print-only label.
- [ ] Objectives callout lists one objective per Markdown list item, matching
      the source one for one.
- [ ] `## Practice` block after the end matter, last heading before the
      footer: a `### ` group per objective, at least two sourced, hinted
      exercises in each and five in the block, multipart items expanded part
      by part; the footer discloses the adaptation.
- [ ] Every touched answer independently solved and checked against the source key.
- [ ] Every new or edited exercise's independently derived verdict recorded in
      the answer ledger (`npm run verify:ledger` green).
- [ ] Confirmed upstream defects logged in `docs/openstax-errata.md`; dismissed
      suspicions recorded in its "Reviewed and *not* errata" list.
- [ ] `verify-section` clean (✗ = 0).
- [ ] `npm test` green.
- [ ] Production build/audit green for chapter or bulk work.
- [ ] Browser check confirms math appears once, spacing is correct, components
      work, and figures match the source.
- [ ] Handoff lists source evidence, visual pages, and all uncommitted files.
- [ ] Every decision left to Derek is shown with an example — the page opened
      at the spot, the item quoted in the chat, or both (§5).
