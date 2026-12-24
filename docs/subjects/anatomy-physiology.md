# Anatomy and Physiology 2e — subject playbook

The book-specific half of the authoring rules for OpenStax **Anatomy and
Physiology 2e**. `docs/authoring-playbook.md` is the shared core;
`docs/subjects/life-sciences.md` is the life-sciences baseline — media
pipeline, image-accessibility policy, notation, `textin`/`selfcheck`/
`sortbins` rules, answer-form rules, reading-pass verdicts, the
three-reading answer discipline — and applies unchanged unless a rule below
says otherwise. `docs/subjects/biology.md` and
`docs/subjects/microbiology.md` are not required reading; this book is
Biology-shaped and the Biology mappings that apply are repeated below. Read
all three before authoring a section (chapter-run authors: the sections
`docs/briefs/anatomy-physiology/author.md` names).

Written from the **September 22, 2026 scan** of the pinned source; chapter
1 was authored September 22, 2026 as the pilot, chapter 2 the same day, chapters 3 and 4 on October 13, 2026, chapter 5 on October 14, 2026, chapter 6 on October 15, 2026, chapters 7, 8, and 9 on October 16, 2026, chapters 10 and 11 on October 18, 2026, chapter 12 on October 20, 2026, chapters 13, 14, and 15 on October 21, 2026, and chapters 16 and 17 on October 24, 2026, chapter 18 on October 25, 2026, and chapter 19 the same day, and chapters 20 and 21 on October 26, 2026, and chapter 22 (Unit 5's first) on October 27, 2026, and chapter 23 on October 28, 2026, and chapters 24 and 25 on October 31, 2026, and chapter 26 (Unit 5's last) on November 1, 2026, and chapter 27 (Unit 6's first) on November 2, 2026, and chapter 28 (the book's last) on November 2, 2026.
The book is complete — all 28 chapters, the six Knowledge Checks, and the
completion audit (November 2, 2026; its record is in
`docs/history/anatomy-physiology.md`, and the book-wide figure-alt pass
was waived the same day for a book authored under the triple check,
life-sciences "Completion audit") — so these rules govern edits and
re-runs.
A rule tagged *(pilot)* or *(chapter N)* came from authoring that chapter;
the per-chapter record is `docs/history/anatomy-physiology.md`. A
correction that is not folded back into a rule will be made again.

## Source and authority

- **Pinned source:** `openstax/osbooks-anatomy-physiology` at the commit in
  `data/openstax/source-lock.json` (bundle `anatomy-physiology`, book
  `anatomy-physiology`, collection `anatomy-and-physiology-2e`, `col11496`).
  A single-book upstream — one entry in `META-INF/books.xml`, no `-bundle`
  suffix — so the whole `modules/` tree is checked out (`moduleScope:
  "bundle"`, 198 modules); `npm run source:fetch -- --bundle
  anatomy-physiology` materializes it. The pin is `5ae32b3f` ("errata
  29985", September 8, 2026).
- **The pin is newer than the PDF, and the difference is substantive.**
  `sources/Life & Health Science/anatomy-and-physiology-2e_-_WEB.pdf` (1,347 pages) was generated
  September 2, 2026; upstream errata of September 8, 2026 then changed 16
  modules. The lock's `authoredBaselineCommit` is the last commit before
  the PDF, `716383a4` (June 12, 2026), confidence
  `inferred-from-local-pdf-date`. The PDF still prints these wrong; the
  table below is the whole set — no agent diffs the checkout. **Author from
  the CNXML.**

**The September 8, 2026 set: 16 modules (12 text or file-name changes, 4
images replaced in place), plus one PDF/CNXML difference the chapter 23 run
found that no upstream erratum explains (23.1, m46506) — the table is not
exhaustive, and a module outside it whose pinned CNXML disagrees with the
PDF gets a row here and a disclosed correction on the page, not silence.** Section numbers are the collection's; a CNXML
figure id (`fig-ch23_01_08`) carries an older edition's chapter number, not
the section.

| Section | Module | Change (the PDF prints the old form) |
|---|---|---|
| 4.2 | m46048 | "mucous-secreting" → "mucus-secreting" (body and caption) |
| 6.4 | m46301 | periosteum sentence rewritten ("mesenchymal cells form the periosteum and differentiate into osteoblasts…"); the epiphyseal-plate Review stem gains "moving toward the epiphysis" |
| 7.2 | m46355 | skull-base image replaced (new file `707_Superior-Inferior_View_of_Skull_Base.jpg`) |
| 11.5 | m46495 | table typo "rotests" → "rotates" |
| 14.3 | m46574 | "Walter" → "Wilder" Penfield |
| 22.1 | m46548 | trachea figure now two-panel (`2308_The_Trachea-ab.jpg`) with a new alt |
| 23.1 | m46506 | submucosa body sentence reads "A broad layer of loose connective tissue" in the pinned CNXML; the PDF (p. 1026, index 1042) and the module's own glossary print "dense"; the page prints "dense" as a disclosed claim correction (chapter 23 run, October 28, 2026) |
| 23.3 | m46511 | the sentence on the tongue's glands secreting lingual lipase cut |
| 23.5 | m46512 | glossary "mucous-" → "mucus-secreting" |
| 24.2 | m46451 | fermentation: *pyruvate*, not lactic acid, is the final electron acceptor |
| 26.3 | m46414 | aldosterone feedback-loop image replaced |
| 27.2 | m46392 | "diploid" → "haploid" at two sites: the "haploid secondary oocyte" question and "between the haploid oocyte and diploid zygote" (second site found by the chapter 27 run, November 2, 2026) |
| 28.7 | m46311 | allele glossary: a locus on a specific *chromosome*, not gene |
| 11.2 | m46498 | image replaced in place (`1105_Anterior_and_Posterior_Views_of_Muscles.jpg`); CNXML unchanged |
| 21.3 | m46560 | image replaced in place (`2217_Differentiation_of_T_Cells_Within_the_Thymus.jpg`); CNXML unchanged |
| 21.1 | m46563 | `fs-id2363485` "this function is taken over by the spleen and liver" — the PDF prints "spleen, lymph nodes, and liver"; the pinned CNXML wins (found October 26, 2026; not in the upstream history audit) |
| 25.3 | m46429 | image replaced in place (`2611_Blood_Flow_in_the_Nephron.jpg`); CNXML unchanged |
| 28.1 | m46308 | image replaced in place (`2902_IVF-02.jpg`); CNXML unchanged |

When the PDF and the CNXML disagree in a module in this table, the table
row is the explanation — upstream's fix, not a defect, not logged. For an
image row the PDF shows the old picture and the vendored WebP is the
reference. A disagreement the table does not explain is an erratum
candidate.

- **Visual authority:** the PDF, for what a figure shows and how a table
  lays out (`pdftoppm -f N -l N -r 110 -png` as in the baseline). For the
  seven image rows above, read the pinned media file (vendor it, then look
  at the WebP) instead.
- **Reading aid:** `python3 tools/source/cnxml-preview.py
  sources/openstax/osbooks-anatomy-physiology/modules/<id>/index.cnxml`,
  with the baseline's caveats (it folds figure cross-references to `()`;
  check the raw CNXML).
- **Structure:** **six units**, 28 chapters, 169 numbered sections, one
  introduction module per chapter, one preface (`m46844`), and **no
  appendices** (no book-wide glossary; the answer key is inline).
  Unit 1 *Levels of Organization* holds chapters 1–4, Unit 2 *Support and
  Movement* 5–11, Unit 3 *Regulation, Integration, and Control* 12–17,
  Unit 4 *Fluids and Transport* 18–21, Unit 5 *Energy, Maintenance, and
  Environmental Exchange* 22–26, and Unit 6 *Human Development and the
  Continuity of Life* 27–28. Chapters are uneven (chapter 14 has three
  sections, chapter 17 eleven) — size a wave by sections, never by
  chapters. Every section's objectives are in `<md:abstract>` (the Biology
  2e shape), and every intro module carries a `<note
  class="chapter-objectives">`.
- **License:** the pinned repository's `LICENSE` says **CC BY-NC-SA 4.0**;
  openstax.org's catalog says CC BY 4.0, and the pinned source is the
  authority. Senior contributing authors for the footer: J. Gordon Betts,
  Peter Desaix, Eddie Johnson, Jody E. Johnson, Oksana Korol, Dean Kruse,
  Brandon Poe, James A. Wise, Mark Womble, Kelly A. Young. The footer
  deep-links to
  `https://openstax.org/books/anatomy-and-physiology-2e/pages/C-S-slug`
  and points at
  `https://openstax.org/details/books/anatomy-and-physiology-2e`.

## Where the files go

The paths are life-sciences "Where the files go" with `anatomy-physiology`
as the book. `NN` is the upstream chapter number (01–28) and, inside a
chapter, the upstream section number. **The book's structure is the
source's structure, for all six units**, as for Biology 2e: the cover lists
each authored chapter under a `### Unit N: <title>` heading inside
`## Chapters`, in source order with the source's titles; the grouping is the
book's `units` list in `data/openstax/source-map.json`; URLs do not carry the
unit. A chapter moves from the cover's "Planned contents" list to its unit
heading when its first section lands, never earlier. The lock's
`authoringStatus` flipped to `complete` when the last section landed, on November 2, 2026, as
life-sciences "Where the files go" describes. The chapter landing carries the
intro module's paragraph and splash photo plus the chapter-objectives note as
a list.

## What is the same as Biology 2e

The baseline applies as written. The A&P-specific counts and facts:

- **Every exercise carries a `<solution>`** — 1,226 of 1,226 (714 Review
  Questions keyed by letter, 370 Critical Thinking model answers, 142
  Interactive Link answers); `verify-source-keys` reports `unmatched` only
  for a question an author writes from a feature box.
- **A per-module `<glossary>`** in 168 of the 169 sections; the one without
  is 17.11 *Development and Aging of the Endocrine System* (`m46658`): no
  `## Key terms` block, no recall items, and the footer says so. Body
  `<term>` tags outnumber the definitions two to one, so a bolded term is not
  evidence of a key term.
- **Review Questions are four-option `multiplechoice`** (706 of 714); six
  items in chapter 25 have two options, one has three, one has five: keep the
  source's option count.
- 2.5's functional-groups table has structure *images* in its cells, which
  must be vendored or the table restructured.
- The practice floor is **3 exercises per objective group and 8 per section**,
  with `distinctItems` on (`BOOK_RULES`).
- `npm run source:media -- --book anatomy-physiology --chapter N` vendors a
  chapter's images; the checkout is blobless and excludes `media/`.
- **Math** is minor: 59 `<m:math>` elements in 13 modules (2.3, 20.2, 22.5,
  26.3, 26.4, the renal sections).

## What is different from Biology 2e

### 1. Interactive Link Questions — decided September 22, 2026

The Link to Learning equivalent is `<note class="anatomy interactive">`
(167) and `<note class="anatomy interactive um">` (20; the University of
Michigan histology Webscope; one sits in an intro module, m46430, and the
chapter 25 landing page renders it as the same callout). Most notes end in a question, and 82 sections
end with a `section.interactive-exercise` set of *Interactive Link
Questions* (142 keyed items), which usually repeat the note's question — but
a pair is checked, never assumed: in 1.3 the note asks two questions and
the exercise set a third *(pilot)*. When they differ, the callout carries
the note verbatim and then the exercise's question as one more plain
sentence, so nothing keyed is dropped. The answer usually depends on the
linked video or slide, not the module text, and the `openstax.org/l/…`
redirect can rot.

**The rule (decided September 22, 2026):** the callout keeps the question
as a prompt (source content, it stays), and the item becomes a graded
`selfcheck` **only when the module text also fixes the answer** — placed
after the callout, the source solution as the model answer. It is counted
in the footer's Interactive Link disclosure but NOT toward the Practice
floor: the floor and per-objective lints count only items inside
`## Practice`, so the Practice block must meet the floor on its own
*(chapter 2)*. An item whose answer is only in the linked media is not
graded and not counted — a learner without the video would be graded on
something the page never taught. The `interactive-exercise` items are
never silently dropped: the footer names how many the section has, how
many became `selfcheck`s, and that the rest stand as prompts in their
callouts. The checker reads each converted item's model answer against the
module text, as for any unkeyed-to-keyed conversion in the baseline. An
Interactive Link Question whose printed key answers a different question
stays a prompt, with a Source note and an erratum; no key is written for
it *(chapter 2)*. A graded one whose source solution is a single word or
phrase ("Cortisol.") has a model answer of one sentence that carries the
key and restates the question — the selfcheck rubric needs two
checkpoints, which one word cannot give — and the footer says so; the
keys gate accepts a solution of four words or fewer carried whole in the
model answer *(chapter 17)*. A pooled Interactive Link Question whose module prints
NO `anatomy interactive` note (12.2's two) gets an **Interactive Link**
callout built from the pooled item's own text, placed where the source's
`interactive-exercise` set sits (after the last body subsection, before
`## Summary`), its URL kept when it has one; the footer says the source
prints no in-module note *(ruled October 20, 2026, chapter 12)*. An
Interactive Link Question whose printed solution is the non-answer "Answers
may vary." (every one in chapter 23, the only chapter so printed) is the
same case as a key that answers a different question: it stands as a prompt
even when the module text would fix the answer, with a one-line Source note
under its callout, a footer clause, and one erratum per module *(ruled
October 28, 2026, chapter 23; errata 2625–2630)*. A chapter whose modules print NO
`interactive-exercise` set at all (chapter 24, the first): a note that ends
in no question is still an **Interactive Link** callout, its footer says what
4.3's does (no note ends in a question and the section has no Interactive
Link Questions, so 0 are graded and 0 stand as prompts), and a module with
no note says so in its footer too *(chapter 24)*. An `anatomy interactive`
note that ends in a question but has NO pooled exercise and no key (28.2's
embryogenesis note, the first in the book) is an **Interactive Link**
callout that keeps its question as a prompt; it is not an Interactive Link
Question, is not counted as one, and the footer says the note's question
is one the source never keys *(chapter 28)*.

### 2. Feature boxes

The `<note class>` → callout mapping, with the printed box names:

| CNXML `<note class="…">` | Count | Callout | Notes |
|---|---|---|---|
| `anatomy interactive` | 167 | **Interactive Link** (`{{</* callout type="info" */>}}`) | The Link to Learning treatment: keep the external URL, describe the destination in the link text. The trailing question stays in the callout; it is also a graded `selfcheck` only when the module text fixes the answer (rule 1). |
| `anatomy interactive um` | 20 | **Interactive Link** | Same; the link is a University of Michigan histology slide. Say "histology slide" in the link text, not "Webscope". |
| `anatomy disorders` | 42 | **Disorders of the …** | The note's `<title>` names the system ("Cardiovascular System: Arteriosclerosis"); the callout heading is "Disorders of the <system>: <topic>". |
| `anatomy diseases` | 4 | **Diseases of the …** | Same form; keep the source's word. |
| `anatomy homeostatic` / `homeostatic anatomy` | 14 + 1 | **Homeostatic Imbalances** | Same box, classes in either order. |
| `anatomy everyday` | 29 | **Everyday Connection** | |
| `anatomy career` | 14 | **Career Connection** | |
| `anatomy aging` | 11 | **Aging and the …** | "Aging and the <system>" from the note's title. |
| `chapter-objectives` | 28 | *(not a callout)* | The intro module's objectives list; goes on the chapter landing. |

Feature-box prose is transcribed in full; a question inside a box that the
box itself answers is a `selfcheck` candidate under the baseline's
unkeyed-question rule, and one it does not answer is left as prose.

### 3. References sections — decided September 22, 2026

Fifteen sections end with a `section.references` citation list, which the
baseline's page skeleton has no slot for. **The rule:** the page carries a
`## References` list immediately after `## Summary`, one bullet per source
paragraph in source order, the citation text as printed and any URL kept
as a link (the dead-link rule applies). Never dropped or moved to the
footer. 3.2 (`m46023`) is the first; if the heading fails the structure
validator or the reading-pass tooling, the tool is extended, not the list
removed.

### 4. Figures are label diagrams, and the manifest's `kind` guess will be wrong

Almost every image is a JPEG (722 of 727), including the illustrations, so
`vendor-media`'s JPEG-means-photo guess is wrong for most figures: the
author sets `kind` on every figure from the image, never from the
manifest's default. Source alts are short (median 172 characters) and often
say what the figure *labels* rather than what it shows ("The major parts
including the larynx, trachea, bronchi, and lungs are labeled"); a
label-diagram chapter's alts run long (chapter 1's are 400–2,000
characters *(pilot)*). When a Practice item depends on a labeled structure,
the alt or a `longdesc` names the structures, per the baseline's
image-accessibility policy, written image-first and checked by inventory
from the first section (life-sciences "Media: vendored figures" and
"Completion audit"). The 1,600-pixel cap
absorbs the large source files; the ~220 source `media/` files no module
references are never vendored.

**A table the source prints as an image** (4.1's germ-layer table, 4.2's
epithelium summary) follows the baseline form (life-sciences "Tables"):
the figure's `<title>` as a bold line, the Markdown table transcribed from
the image under it, then the `mediafigure` (`kind="diagram"`, a `longdesc`
that transcribes the rows as printed, no caption line when the CNXML
caption is empty or missing). `mediafigure` has no title parameter — a
run-facts decision never names a shortcode parameter it has not checked
against `SHORTCODE_PARAMS` *(chapter 4)*. When the claim pass corrects a
value in such a table, the Markdown table carries the correction with a
Source note, and the `longdesc` keeps the image's text marked "as printed".
A table image's full-width group rows (compartments, layers, regions)
become a LEADING Markdown column headed with the grouping word, its value
repeated on each row — the source's own grouped CALS tables (11.5's
"Position in the thorax", "Muscle") use that shape — and the footer says
so; when the image prints no heading for the column, the author names it
from the body's word and discloses the choice *(chapter 11)*.

### 5. External links

346 links, 323 of them `openstax.org/l/<slug>` redirects. The baseline's
dead-link rule and `npm run check:external-links` apply; treat a redirect
that lands on a 404 as the baseline says.

## Exercises: the `## Practice` block

| Source set | CNXML | Component |
|---|---|---|
| Review Questions | `section.multiple-choice` | `multiplechoice`, text mode, source options in source order, source option count |
| Critical Thinking Questions | `section.free-response` | `selfcheck`, the source solution as the model answer |
| Interactive Link Questions | `section.interactive-exercise` | `selfcheck` only when the module fixes the answer; otherwise a prompt in its callout (rule 1 above) |
| Key terms | `<glossary>` | `textin` recall items |
| Comparison tables | `<table>` (CALS) | `sortbins` under the both-orientations rule |

The corpus-wide answer-position gate measures the book on its own; if it
fails, reorder with a deterministic seeded shuffle and say so in
`Changes:`.

Lessons — baseline rules this book's vocabulary makes easy to break:

- **The "directly above" leak** and **hints that print the key or its root**
  are the life-sciences rules, linted since September 22, 2026 (since
  October 13, 2026 the lint also reads across a `###` group heading: the last
  item of one group is "directly above" the first of the next); order a group
  so every recall item comes before the items that print its key, and word
  hints by role, not by term (e.g. X-rays/X-ray, prone/supine; *pronation*
  for prone).
- **The `terms` extractor's scaffold comment is not page content.** Its
  `<!-- glossary term never bolded… -->` flag on a Key-terms bullet is a
  prompt to the author; one shipped on 7.2 and only the checker saw it, so
  the lint rejects it (October 16, 2026).
- **Headline glossary terms are not recall items.** A term that sibling
  items necessarily print (1.1's *anatomy* and *physiology*; 1.5's
  *negative*/*positive feedback*) stays a Key-terms bullet only; the footer
  names the exclusion and the mechanism, not just the count. The same holds
  for a term a source Review Question on the page already keys
  (life-sciences "Each thing once"); a term the group's own objective
  heading or the page title prints is avoided when the objective offers
  another, as a preference, not a defect (life-sciences "Text recall").
- **Footer numbers come from a tally**, never from memory; the floor is 3
  per objective and 8 per section. A figure-reference edit is a disclosed
  departure (e.g. "see the figure below, panel a" for a `<link>`).
- **Figures are described from the drawing, never from the source alt**
  (life-sciences Media), e.g. 1.6's arm arrow is on the woman's LEFT arm.
- **A grouped muscle table is a `sortbins` only when its group labels share
  no root with its member names.** "Gluteal group" over three gluteus
  muscles, "Iliopsoas group" over iliacus and psoas major, and "Pronation"
  over two pronators are giveaways item by item; the checkers removed two
  such sortbins Part C had decided, and the bin-word lint matches equal
  words only, not roots. Check every bin label against every member name
  before deciding, and transcribe such a table only *(chapter 11)*.
- **A sortbins member must not print its own bin's label, however short,
  nor falsify a sibling item's distractor.** Bins named A / B / AB / O
  (18.6's ABO chart) cannot carry "antigens: A only"; the bin-word lint
  reads a one-token bin label whole since October 25, 2026 (its
  three-character filter is for stopwords inside multi-word labels). A
  member stating a fact a sibling Review Question offers as a distractor
  ("lifespan of approximately 120 days" beside "survive for an average of
  4 days") eliminates that option and is removed *(chapter 18)*.
- **A claim correction that would falsify a source item's only true
  option is NOT applied to the page.** 19.2's Review Question "unique to
  cardiac muscle" had its printed key ("only cardiac muscle has gap
  junctions") contradicted by 10.8, so the parent re-keyed it to the
  module's own "Neither smooth nor skeletal muscle can do this" (kind
  `key`, erratum 2426) — and the claim pass then showed 10.8's pacesetter
  cells contradict THAT sentence too. Correcting it would have left the
  item with no true option, so the sentence stands as printed with a
  footer clause and an internal-inconsistency erratum (the 18.1 viscosity
  shape), and the claim pass's finding is logged, not applied. Part C
  greps the SIBLING chapter a Part B note names before ruling a key
  "stands" *(chapter 19)*.
- **A Source note under a re-keyed multiple choice never prints the
  key**: it names the source's option by position ("the source keys the
  first option"), says the page keys a different option, and leaves the
  naming clause and the reasoning to the footer; the lint rejects a note
  under a multiple choice that prints the item's key. Decided October 27,
  2026, after 16.5, 19.2, 19.5, 22.1, and 22.2 had printed the house key
  beneath the item, where the blind solver and the learner read it; the
  seven such notes were rewritten that day *(chapters 19 and 22, solver
  notes)*.
- **A double-keyed or misspelled source Review option is an `options`
  deviation whose erratum number the parent assigns IN the ruling** — and
  when the misspelled option is the KEYED one, the kind is `key`, not
  `options`: `verify-source-keys` compares the keyed text first and rejects
  an `options` entry for it as stale (15.1's "intermural" → "intramural",
  *chapter 15*). The
  `DISCLOSED_DEVIATIONS` entry cites it and the keys test fails on a
  placeholder, so an author left `0` and another guessed the next number;
  chapter 11 had four such items (a true distractor on 11.1, 11.2, and
  11.3, misspelled muscle names on 11.4) and a fifth from the claim pass
  *(chapter 11)*.
- **A one-word typo is footer + ledger only**; a claim-level correction gets
  a Source note (core §0 rule 4).
- **The ASCII-ion lint reads `alt` and `longdesc` too.** Chapter 12's run
  facts allowed "Na+" inside an attribute; the lint rejected it, and the
  authors spelled the ions out in alts ("sodium ions") and used Unicode
  `Na⁺` in `longdesc` labels, both of which pass. A bare Greek letter in
  an option string still fails the unicode-math lint; the ASCII-chemistry
  lint's not-a-formula list carries `IPSP1`–`IPSP3` (I, P, S are all
  element symbols) since October 20, 2026 *(chapter 12)*.
- **The footer describes a source glyph it may not print.** The Greek-mu
  lint reads the whole page, footer included, so a `Changes:` clause that
  quotes the source's "μm" fails; write "the italic Greek letter mu of the
  source's micrometre unit is set as the upright micro sign (µm)" *(chapter
  10, two authors)*. The ASCII-ion rule does exempt the footer; this one
  does not, on purpose (Pagefind indexes the glyphs separately).
- **A module whose every glossary meaning prints its own term (or a root
  or translation of it) yields no glossary recall item**: 13.3's 34 terms
  ("foramen magnum — large opening…", "arachnoid granulations…") all leaked,
  so its recall items are body and summary clozes of sentences that print
  the term, and the footer names the mechanism for every excluded term.
  That is the rule, not a floor defect *(chapter 13)*.
- **An author-written distractor is grepped against the chapter's sibling
  modules, not only its own.** 13.3's "memory loss … which lobe" MC offered
  "frontal", and 13.2 gives the prefrontal lobe short-term memory; the
  checker caught it and the item became a cloze of the module's own
  sentence *(chapter 13)*.
- **A source Review stem that misnames a structure is corrected in place,
  not transcribed.** 16.4 asked which reflex the jaw-jerk reflex is "for
  the vestibulocochlear nerve" (16.3: trigeminal) and what "somatic and
  visceral senses" share, keyed to the ventral root (the module: sensory
  function is dorsal; the options describe reflex arcs). The page prints
  the corrected stem with a Source note and a footer clause; options and
  key are unchanged, so the keys gate needs no `DISCLOSED_DEVIATIONS` entry
  (it has no stem kind); the ruling reserves the erratum and the drafter
  writes the decisions entry *(chapter 16, errata 2314–2315)*.
- **A sentence the module equates with the key is an accept member.** "In
  fact, procedural memory is motor memory" makes "motor" a right answer to
  a cloze keyed `procedural`; the author brief's variant list names
  abbreviations and Latin pairs, not "X is Y" equations, and the checker
  found it *(chapter 16)*.
- **A hint that counts sentences ("the second sentence of the paragraph
  that…") is checked by counting them**: no lint resolves an ordinal, and
  16.5's pointed at the sentence before the one that prints the key. Prefer
  naming the paragraph or subsection *(chapter 16)*.
- **A cloze on an EXAMPLE ("Damage, such as a ________, …") is
  under-determined** — tumor, trauma, and lesion were all true for 16.3's
  "stroke" blank; blank the sentence on its determined phrase instead
  *(chapter 16)*.
- **An empty in-module `<link>` ("(see also )") is a CNXML rendering gap,
  not a source defect**: the PDF prints the figure number. It is reworded
  like any other figure reference and disclosed; the verifier rejects it
  as an erratum *(chapter 13)*.
- **Source section titles vary** ("Review Chapter", "Critical Thinking
  Question" in 1.6) — they are the same `multiple-choice` /
  `free-response` classes.
- **A source file name with parentheses** (`102_Organ_Systems_of_Body(Page1).jpg`)
  is folded to `…-Page1` by `vendor-media`, because Hugo percent-encodes the
  parentheses and the build audit then cannot match the variant file.
- **A Source note is read like a stem** (20.4): the note under the
  corrected 70/45 Critical Thinking item said the module "gives aldosterone
  only the reabsorption of sodium" — the key of the Review Question directly
  above it — and the checker caught it. A Source note's words are grepped
  against the keys above and below it exactly as a replacement stem's are
  *(chapter 20)*.
- **A source figure reference that points at the wrong figure is redirected
  and disclosed, never silently reworded** (20.5's two Aortic Arch Branches
  links to the pulmonary-circuit figure): the page points at the figure that
  shows the structure, the footer says the source's reference was redirected,
  the ledger lists it for the verifier, and it is filed as an erratum (the
  19.4 `fs-id1611279` shape, no decisions entry) *(chapter 20)*.
- **A pair of comparison tables with the same category columns is one
  two-way classification and yields ONE sortbins** (20.1's Arteries | Veins
  tunic and property tables), as 19.4's heart-rate pair did *(chapter 20)*.
- **A vessel-catalogue module's glossary mirrors its tables** (20.5: 130 of
  136 definitions restate a table row, 63 word for word): no glossary recall
  item is built from a definition that a transcribed table on the page
  prints beside its term; the floor is met from body sentences that do not
  print the key, and the Key terms block still lists every definition
  *(chapter 20)*.
- **A keyed option's misspelling is corrected, and then the item is read
  again for a SECOND true answer** (21.2's "microphages" → "macrophages",
  kind `key`; the checker then showed "complement" is also "not important
  in the antiviral innate response" by the book's own 21.5, kind
  `options`): one exercise can carry two rulings, and the keys gate reads
  ONE `DISCLOSED_DEVIATIONS` entry per exercise, so the entry names both
  erratum numbers in its reason *(chapter 21)*.
- **A claim correction that rewrites a sentence a cloze quotes re-builds
  the cloze** (21.3's double-positives cloze after the positive-selection
  correction): the stem must quote the page's corrected text, the key
  stays, the item re-hashes, and it is re-solved or remapped *(chapter
  21)*.
- **Powers of ten are `$10^{14}$` math, never Unicode superscripts**
  (life-sciences "Numeric exponents are math"): a Part B precedent found in
  an alt is not a prose precedent, and the lint rejects `10¹⁴` in prose;
  Part C sent an author the wrong form *(chapter 21)*.
- **A subject–verb slip, a wrong preposition, or a transposed pair ("lay"
  for "lie", "appears" for "appear", "opening up them") is a one-word
  fix** — footer + ledger, no Source note — ruled once per run, not per
  author (three authors asked on chapter 21) *(chapter 21)*.
- **A table image's CNXML caption is read before Part C calls it empty**
  (2228's was not), and a table image that prints no row labels gets
  author-supplied ones disclosed in the footer ("Name / Mechanism /
  Examples") *(chapter 21)*.
- **A mirrored cloze pair is one item too many** (21.4's T cell-dependent
  / T cell-independent clozes, each the other's answer with a dangling "on
  the other hand"): keep one, build the other on a different sentence; a
  pair whose stems each define their own blank (21.3's double-/single-
  positives) stands, and the blind solve confirms it *(chapter 21)*.
- **A source key the module never teaches stands on the standard account
  only when the claim pass does not dispute it** (21.7's "immunity to
  environmental bacteria"): the hint points at the nearest module sentence,
  the solver may flag it "not answerable from the page", and the errata
  file carries a Reviewed-not-errata line saying so *(chapter 21)*.
- **A Source note on a corrected `selfcheck` sits AFTER the closing tag**,
  never inside the model answer: the keys gate reads the model answer's
  words against the source solution, and a note inside it scored 22.4's
  answer "49% from the source" and failed the gate *(chapter 22)*.
- **A re-key Source note names the source's option by position** ("the
  source keys the first option"), never by its text: the note sits under
  the item, and 22.1's printed "alveoli", the key of the item two below
  it; see the re-key note rule above *(chapter 22)*.
- **The blind solve can overturn a parent key ruling as the claim pass
  can**: 22.1's "most distal component of the bronchial tree" stood on
  Part C and fell to the solver's reading of the module's own glossary
  (erratum 2584) *(chapter 22)*.
- **An equation inside `alt` or `longdesc` takes Unicode subscripts**
  (`P₁V₁ = P₂V₂`): the ASCII-formula lint rejects "P1V1" there, and math
  is never in an attribute *(chapter 22)*. A selfcheck rubric checkpoint
  takes no tag either (the lint rejects a raw HTML tag there; its Markdown
  italics do render), so a partial
  pressure in a checkpoint is the attribute form `PCO₂`, never
  `P<sub>CO₂</sub>` *(chapter 26)*.
- **A compound's hyphen or en dash follows its own module.** Chapter 26's
  modules print "acid-base" with a hyphen and chapter 25's "acid–base"
  with an en dash; each page keeps its source's glyph, and a Knowledge
  Check item quotes the glyph of the page it tests — never harmonise
  across modules *(chapter 26)*.
- **The distractor-falsifying rule binds every author stem, not only
  sortbins members**: 23.6's first objective had no source item, and any
  author stem stating the liver's role would have made Review Question 1's
  "synthesized in the gallbladder" plainly false, so the author used a
  `selfcheck` there *(chapter 23)*.
- **A recall or cloze stem that prints the key's own root hands the key
  over** ("colon" and "liver" in a stem keyed *right colic flexure* with
  "hepatic" accepted; "lipid digestion … the enzyme ___" keyed *pancreatic
  lipase*): the checker reads each stem against its key's roots, and the
  item is re-blanked or replaced — no lint catches a root yet *(chapter
  23)*.
- **A sortbins member that shares a root with a DIFFERENT bin's label is a
  decoy, not a giveaway, and stands** (23.4's Somatostatin member "Restricts
  all gastric secretions" beside the Gastrin bin) *(chapter 23)*.
- **Part C's sortbins candidates are read against the sibling Critical
  Thinking STEMS as well as the Review keys**: 23.2's first Critical Thinking
  stem placed segmentation and slow propulsion in the small intestine, and
  the author dropped those members *(chapter 23)*.
- **A corrected source STEM is re-read against its own options before it
  lands**: 24.6's fever stem, corrected to "chills (shivering) help raise it
  … What other mechanisms…", made option a ("shivering") and the key ("all
  of the above") clash with the stem; the fresh re-solver caught it and the
  parent dropped the parenthetical and the "other" *(chapter 24)*.
- **A source Review Question whose stem paraphrases a module paragraph's
  premise is screened against that paragraph before the wave**: 24.1's
  "anabolic reactions exceed catabolic" is keyed "weight gain" while the
  module's net-energy paragraph supports "weight loss" for the same case;
  the key stood on anabolism-as-building, but the hint had pointed at the
  distractor's paragraph *(chapter 24)*.
- **A true distractor confirmed by both the claim pass and the solver is an
  `options` deviation, two on one chapter (24.4 "supply energy for the
  cell", 24.7 "improper bone development" — the module's own table makes
  it true)** *(chapter 24)*.
- **A claim pass's "parent's call" direction on an internal contradiction is
  settled by the standard account plus the module's glossary and the
  printed edition together**: 23.1's submucosa "loose" (pinned body) vs
  "dense" (glossary, PDF, histology texts) went to "dense"; its adventitia
  "dense sheath" (23.1) vs "loose connective tissue" (23.3, histology texts)
  went to "loose" *(chapter 23)*.
- **A module with three nesting levels of `<section>` takes `####` for the
  third** (23.5's Circular folds / Villi / Microvilli under Histology), as
  the Biology and Microbiology pages already do; it builds and renders as
  `h4` *(chapter 23)*.

The three readings and the blind solve run as
`docs/briefs/anatomy-physiology/run.md` describes.

## Verification

The baseline's gates and readings apply unchanged. Book-specific: the
September-8 table in "Source and authority" before any erratum is logged;
the `kind` check on every figure; the footer disclosure for Interactive
Link Questions and for 17.11's missing glossary; the `## References` list
where the source has one.

## Knowledge checks

One page per unit, as for Biology 2e: the source has six units, the map
records them, and `docs/knowledge-check-playbook-life-sciences.md` governs
(three items per section, lint-enforced). A check is run from
`docs/briefs/anatomy-physiology/kc-run.md`. Unit sizes are 24, 43, 32, 24,
36, and 10 sections, so 30 to 129 items a page — recount the tree when a
check starts. The weights once every check has landed (chapter weight =
chapter number + the number of units that end before it):

| Unit | Chapters | Chapter weights | File | KC weight |
|---|---|---|---|---|
| 1 | 1–4 | 1–4 | `knowledge-check-01-04.md` | 5 |
| 2 | 5–11 | 6–12 | `knowledge-check-05-11.md` | 13 |
| 3 | 12–17 | 14–19 | `knowledge-check-12-17.md` | 20 |
| 4 | 18–21 | 21–24 | `knowledge-check-18-21.md` | 25 |
| 5 | 22–26 | 26–30 | `knowledge-check-22-26.md` | 31 |
| 6 | 27–28 | 32–33 | `knowledge-check-27-28.md` | 34 |

Unit 1 landed October 14, 2026: `knowledge-check-01-04.md`, 72 items over 24
sections, chapter 5 shifted to weight 6. The run is recorded in
`docs/history/anatomy-physiology.md`.

Unit 2 landed October 20, 2026: `knowledge-check-05-11.md`, 129 items over 43
sections, weight 13; no chapter shifted (chapter 12 is not yet authored). The
run is recorded in `docs/history/anatomy-physiology.md`.

Unit 3 landed October 25, 2026: `knowledge-check-12-17.md`, 96 items over 32
sections, weight 20; chapters 18 and 19 shifted 20→21 and 21→22. The run is
recorded in `docs/history/anatomy-physiology.md`.

Unit 4 landed October 27, 2026: `knowledge-check-18-21.md`, 72 items over 24
sections, weight 25; no chapter shifted (chapter 22, authored the same day, takes weight 26). The
run is recorded in `docs/history/anatomy-physiology.md`.

Unit 5 landed November 1, 2026: `knowledge-check-22-26.md`, 108 items over 36
sections, weight 31; no chapter shifted (chapter 27 is not yet authored). The
run is recorded in `docs/history/anatomy-physiology.md`.

Unit 6 landed November 2, 2026: `knowledge-check-27-28.md`, 30 items over 10
sections, weight 34; no chapter shifted (chapters 27 and 28 already carried
weights 32 and 33). The run is recorded in `docs/history/anatomy-physiology.md`.
This is the book's last check, so every unit now has one.

A chapter authored before the previous unit's check exists takes the next
sequential weight (`npm run validate` requires strictly sequential weights
at the book root) and shifts +1 when that check lands.

## Done checklist (in addition to the core and life-sciences checklists)

- [ ] the cover lists the chapter under its `### Unit N: <title>` heading, in source order
- [ ] key-term recall items built from the module `<glossary>` (none for 17.11, disclosed)
- [ ] every figure's `kind` set from the image, not the manifest default
- [ ] Interactive Link Questions converted only where the module fixes the answer, the rest disclosed as prompts; `## References` after `## Summary` where the source has one
- [ ] any PDF/CNXML disagreement checked against the September-8 table before it is logged

## Build budgets

The build-size caps live in `tools/build/audit-build.mjs`. Measured at the
September 22, 2026 scan, the site was ~306 MB against the 350 MiB total-HTML
cap and this book projects ~60 MB more, so **the cap will trip mid-book** —
raise it deliberately with a measurement when it does, never in advance. It tripped on the chapter 24 commit (October 31, 2026: 940 documents,
353.5 MiB; this book 51 MiB over 173 pages) and the cap went to 450 MiB,
~21% over the ~372 MiB projected at corpus completion — the measurement is
in the audit file's comment. Raised again to 600 MiB on the chapter 27
commit (November 2, 2026: 962 documents, 364.6 MiB of HTML, this book 60.9
MiB over 195 documents) at Derek's request, to leave room for one more book
of this size with the same margin after it. The
20,000-file Cloudflare ceiling is not at risk (~1,700 files for this book on
top of ~4,800, measured at the same scan).
