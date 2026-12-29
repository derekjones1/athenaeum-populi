# Biology 2e — history

Dated records moved out of the operative playbook, kept for provenance.
Both sections below were cut verbatim from `docs/subjects/biology.md`.

## Completion audit record (September 5, 2026)

After the last Knowledge Check landed, the book was declared complete on
the strength of one more pass that the per-section gates do not perform:
a cold random sample read by fresh checkers, the way the Knowledge Check
audit had already sampled its own items. The draw (seeded, stratified by
unit) was 174 Practice items and 62 figures over 8 Sonnet checkers, one
per unit, briefed to answer each item before opening the page, then to
check page against CNXML, and to read every sampled image before judging
its alt and longdesc. Results, after the parent verified every flag on
the image or the module:

- **Items:** 0 wrong keys, 0 unprinted or also-defensible distractors,
  0 rubric defects in 174. Two real item defects: a hint that restated
  the glossary definition of its key (19.3 diversifying selection) and an
  accept list missing the noun phrase its stem invites (20.1 "rooted" →
  "rooted tree"). One checker "defect" was a disclosed adjudication
  (8.3's double-keyed option, erratum 116) and was not a defect.
- **Figures:** 5 alt/longdesc defects in 62 — a scan path described in
  the wrong direction with the wrong colours (10.2), an inset whose
  colour-to-bone mapping omitted the shape the caption names (29.6), a
  "numbered carbons" claim with no numbers drawn (3.2), "pink buds"
  inherited from a source alt the photo contradicts (26.2, erratum 319),
  and "embryo" for a nine-week fetus (43.5). One source defect the sample
  surfaced without a page fix: a micrograph's printed scale bar reads
  150 μm where the source alt says 150 nm (16.3, erratum 318).
- **A class no gate saw:** a shortcode parameter written twice. Hugo's
  `.Get` keeps the last value and drops the rest silently, so a textin
  with `accept="greenhouse gasses"` on one line and `accept="greenhouse
  gas"` on the next graded only the second. A corpus scan found two such
  textins and one mediafigure with a repeated `kind`; the lint now refuses
  a repeated parameter on any shortcode.

The rates this audit measured are the baseline's planning numbers for the
next book's sample.

## Re-verification passes (September 20–26, 2026) — archived

The figure-alt pass, the practice sweep and long-description pass, the
re-review rows to the A&P standard, the whole-page leak read, and the
alt-only figure pass are archived verbatim in
`docs/archive/reverification-biology.md`; they are closed records, not
reading for a run.

## Build budgets: the completion measurement record

The book is complete, so these are no longer projections — they are what
the finished corpus measured, and the caps it sits under. The caps live in
`tools/build/audit-build.mjs`; if one trips, re-measure and raise it
deliberately with the new numbers, never by rounding up in advance.

- **HTML total** (`maxTotalHtmlBytes`, 350 MiB). Measured at completion
  (September 3, 2026, 47 chapters, 600 HTML documents): **254.3 MiB** of
  HTML, 27% under the cap. The audit's summary line prints the all-files
  size, which also counts the vendored WebP — read the gate's own line, not
  the summary, when judging headroom. The driver is the sidebar, not the
  prose: every biology page's `<aside>` lists the whole book. Until
  2026-09-01 that tree was rendered twice per page (phone drawer + desktop
  list); `layouts/_partials/sidebar.html` now renders one list for every
  width (drawer-only rows `hx:md:hidden`, the two wrapper rows flattened by
  `.ap-sidebar-shell` in `custom.css` from md up), which is what brought the
  corpus under the cap.
- **Chrome per page** (`maxMeanChromeBytes`, 300 KiB) is the cap that guards
  the single-list sidebar: the book tree is rendered once per page at about
  1.1 KiB per link, so a tree emitted twice again would put the mean well
  over the cap. The browser suite pins the shape too (`the biology sidebar
  nests chapters under their unit`: the unit nesting, the first chapter as
  the first visible link).
- **Sidebar share** (`maxSidebarShare`, 0.55) is per page; the biology
  sidebar lists every chapter of the book.
- **Browser suite time.** `tests/figures.spec.mjs` walks every route; its
  timeout scales with the route count.
- **Source audit.** `npm run source:check -- --bundle biology-bundle`
  (report-only) audits the finished book clean — 208/208 sections, every
  objective and heading located, 0 unresolved review items — and a heading
  the audit cannot locate is the signal that a page renamed or dropped a
  source section.

## Dated notes moved from the life-sciences playbook (October 13, 2026)

The rule each note came from stays in `docs/subjects/life-sciences.md` or `docs/knowledge-check-playbook-life-sciences.md`, undated.

- **Transparent figures get the plate.** 39 photo-kind figures with transparent pixels were found on September 26, 2026; panel letters and labels were black ink on transparency and vanished on the dark page.
- **Source alt with wrong data.** Derek, September 24, 2026: the Ebola map. Its source alt got the data wrong; the totals went in the alt and the full values in a `longdesc`, never dropped.
- **Figure-bound choice component.** Built and reverted on August 31, 2026, because the sticky figure hid the options.
- **No rubric sweep.** Derek, September 21, 2026: the 0.8 bar stays and a checkpoint that compresses one answer sentence is acceptable.
- **Fold into body self-check.** Derek, September 26, 2026: seven of the thirteen folds on the shelf were into self-checks.
- **Sortbins item-building rules** were tagged Microbiology ch. 5–24; the **sharpened chapter rules** were tagged Microbiology ch. 3–26. Both lists are the rules themselves.
- **Defect classes the checkers find.** The block was first written as "What the first retrofit's checkers caught" (September 6, 2026).
- **Checkers run on Opus (September 22, 2026).** Sonnet checkers passed pages with 7–10 confirmed defects each; keys held everywhere, so the gap was the leak, hint, accept, and figure reading, which is model-bound.
- **Completion-audit rates.** No audit found a wrong source key. Opus samples found 7–10 confirmed defects per page, two-thirds of them hints, where a Sonnet sample had found about 1 in 90 items. After a Sonnet image-first pass, Opus still found about one alt-only figure in four wrong.
- **`longdesc` by inventory (September 22, 2026).** After both passes, most `longdesc` figures were still wrong: arrows joined to the wrong box or pointing the wrong way, a panel row dropped, bracket endpoints off, a structure the art does not draw, printed labels left out.
- **Figure, alt, and `longdesc` work on Opus (September 23, 2026).** An Opus second read found most Sonnet "clean" verdicts wrong and most Sonnet fixes regressions, and Sonnet plus an Opus check cost more than Opus alone.
- **Prose claim pass** began with chapter 4 of Microbiology on September 6, 2026.
- **Knowledge-check playbook dates.** Microbiology's five blocks were decided September 15, 2026; the duplicate-stem lint began September 5, 2026; the reverse-recall re-open rule dates from September 22, 2026; the spelled-out-before-the-blank and above-item key lints from September 22, 2026; all 61 leak candidates on thirteen finished checks read as shared vocabulary (September 26, 2026); about 390 check records lost their provenance tie to a solve placeholder before September 26, 2026 and were restored with `npm run ledger:provenance`; "the carrier derived from riboflavin" keyed FAD, but Biology 7.4 derives FMN from vitamin B₂ too (September 23, 2026); the Opus checker rule dates from September 22, 2026.
- **Tags removed from the life-sciences playbook, October 13, 2026.** The rules stay undated. September 23, 2026: the source-only correction and "reported as a source defect" bans, the accept-list notes (MHC class I; CAP), the title-prints-key preference, the lint errors for two hint forms and for a `textin` answer shape, and the restored-question `selfcheck` rule. September 22, 2026: the ASCII formula lint, the literal-form leak lint, the `verify-source-keys` confirmation, and the multiple-choice hint-prints-key lint error. August 31, 2026: the hint lint began checking both forms. September 6, 2026: the sortbins and unkeyed-question conversion rules from the first retrofit. September 4, 2026: `BOOK_RULES` opted every life-sciences book in. September 23, 2026: the fill-in half of the second-fact rule.

## Forward-leak lint (October 16, 2026)

- The new `lints-leaks.mjs` rule (a `selfcheck` model answer or rubric clause printing the key of the graded item directly below it) fired on eight Biology pages, all reordered within their objective groups, no key, stem, or model answer edited: 4.5 (cell-wall self-check to its group's end), 5.2 (potassium-channel self-check to its group's end), 6.3 (ant-farm self-check below the "more ordered" cloze), 6.5 (vitamins self-check below the coenzyme cloze), 10.2 (centrosome multiple choice one place down its group), 12.3 (independent-assortment "genes" cloze below the multiple choice), 41.4 (antioxidant cloze to the top of its group), and 41.5 (vasodilator cloze to the top of its group).

## Practice headings lose their period (November 12, 2026)

Two objective headings under `## Practice` ended with the source's period, where every other heading of the book drops it: 11.2's “Describe the three different life-cycle types among sexually reproducing multicellular organisms” and 23.3's “Identify defining features of protists in each of the six supergroups of eukaryotes”. Both were found by the lint Chemistry chapter 4 added for its own book, run over the library; the period is removed from both. No item, key, or anchor changed: Hugo's heading ids already dropped the
period, so every `#…` link is what it was, and the ledger is untouched. The
rule (`practicePeriodHeadings` in `tools/lint/lints-leaks.mjs`) left the
Chemistry block the same day and is an error in every book.

## Greek letters and their names fold in the grader (November 26, 2026)

The text grader now reads a Greek letter as its name
(`docs/history/authoring-playbook.md`, "Grader Greek-letter fold"). One
accept member became a duplicate and was removed: `β-HCG` on 43.5, beside
`beta-HCG`. The record carried. 3.3's `omega fat` and 15.2's
`rho-dependent termination` now grade the letter typed for the name.

## Rubric clauses that only restate the stem — the `stem-premise-checkpoint` lint switched on (December 9, 2026)

Done inside the Chemistry Section 18.10 run (`docs/history/chemistry.md`,
that entry, recommendation 3), by `docs/re-review/README.md`. The lint
(`tools/lint/chemistry-ch13b.mjs`) reports a self-check rubric clause
whose content words all come from the stem's own premise. One Opus agent
fixed this book's hits — the clause cut, or cut and the remaining clause
split to keep two, or replaced by a run of the model answer — on
4 page(s): `16-gene-expression/03-eukaryotic-epigenetic-gene-regulation.md`, `20-phylogenies-and-the-history-of-life/01-organizing-life-on-earth.md`, `knowledge-check-04-10.md`, `knowledge-check-21-29.md`. No stem, hint, or
model answer changed; each item's ledger record was carried by a script
that asserts the question, the hint, and the model answer byte for byte.
The lint is now on for this book (`CH13B_LINTS_LIFE_SCIENCES`).
Section 15.2's clause “they could never be identical in base sequence” was a false positive (it answers the stem's “Could they ever be?”): the lint no longer reads “never” as “not”, and the clause stands. `npm test` green at that run's close-out.

## The stray-dollar lint switched on for every book (December 20, 2026)

17.3's "for about \$1000" is escaped — the one unescaped `$` outside
Calculus Volume 1 — and the lint that refuses a paragraph with an odd count
of unescaped `$` is an error on every book. The key-print lint is on for
this book too, with no hit. Recorded in `docs/history/math.md`.

## Source notes put in the documented form (December 23, 2026)

Every Source note of this book reads `*Source note:* The …` and is a paragraph
of its own, after its paragraph, its figure or table, or its item. The lint
that holds the form is an error on this book. The run, with the other two
life-sciences books, is recorded in `docs/history/anatomy-physiology.md` under
the same date: 98 notes on 77 pages here, among them the note taken out of 34.2's vitamin D row and 3.2's hard-wrapped note; 15 self-check records carried.

## The footers reworded so that none prints a text item's answer (December 24, 2026)

The second book of the run recorded in `docs/history/anatomy-physiology.md`
under the same heading and date, by the same two briefs
(`docs/re-review/brief-footer-keys.md`, `brief-footer-keys-reader.md`) as
they stood after that book.

- **1,776 places on 205 pages** where a footer printed the answer or an
  accept member of one of the page's 1,118 text items are reworded by count,
  kind, and place; a 206th page (46.3) changed only for a multiple-choice
  key its footer stated. Only `Changes:` clauses changed
  (`footer-text-key-report.mjs --against`, 264 pages), so no ledger identity
  moved and nothing was re-solved.
- **The book is off `FOOTER_TEXT_KEY_OWED`.**
- **Eleven rewording agents, eleven second readers.** The brief now had the
  rewording agent also remove a multiple-choice key stated as the key, a
  list of every distractor, and a term list that names every term but the
  keyed one, so the readers changed 68 clauses where Anatomy and
  Physiology's had changed about 410: 15 keys said in other words, 16 facts
  the rewording had lost (restored by the item's place), 7 places, the rest
  prose. 64 multiple-choice keys in words remain in footers, each in a
  clause about something else.
- **Three footers reworded by the parent around a word the footer's fixed
  wording uses**: 30.5 keys "source" (the footer says "the original's",
  "the printed solution", "visible notes"); 27.4 accepts "question" (the
  footer says "Review exercises"); 45.4 keys "change", and the lint no
  longer reads the label `Changes:` that every footer carries.
- **Clauses false before the run, corrected:** 4.4 ("no new Practice items"
  beside two added ones), 4.5 ("every objective group" for the first
  three), 8.2 ("two items corrected with visible Source notes" for one),
  16.7 (a sentence's place, and which group two recall items are in), 26.1
  ("same sentence" for the next), 27.4 (an objective said to have no
  end-of-section exercise), 34.1 ("the three recall items are placed
  first"), 39.2 (two terms called keys of Review Questions that print them
  in stems), 40.1 ("only"), 43.2 ("or glossary term"), 43.3 ("each
  accessory gland's share" for two of three), 45.1 (a sentence's
  paragraph), 45.3 and 47.1 (terms said to appear only in Key terms and
  prose), 45.2 (a misspelled distractor said to be corrected, which the
  page keeps as printed).
- **Bookkeeping removed from footers:** 17.3 said a source defect was kept
  "pending the parent's adjudication" (it is erratum 165: now "a source
  defect, kept as printed"); 42.3, 43.4, and 44.2 narrated items the page
  once had.

### Left as they are, for Derek

1. **About fifteen corrections have no Source note, and the footer was
   their only record on the page**: corrected multiple-choice keys in 8.2
   (two), 10.1, 10.5, 26.1, 27.1, 33.1, 33.2, 43.3, 45.5, 46.2, and
   corrected words in 16.2, 16.5, 32.1, 40.2, 40.3. Each footer now says
   that the thing was corrected, where, and why, without the key; 16.6,
   17.1, 17.4, 45.4, 45.5, and 46.2 still name the new key. Recommended: a
   pass that gives each a Source note in the documented form
   (`docs/authoring-playbook.md`, "Source defects") and then takes the last
   six keys out of their footers.
2. **45.1's hint** (line 223) says "opening paragraph" for a sentence in the
   section's second paragraph. A hint is in its item's identity, so the fix
   re-hashes the item. Recommended: fix it in the next run that carries the
   ledger for this book.
3. **27.4's cloze** keys "many questions" and accepts "question"; its own
   objective heading and the stem of the item after it print "unresolved
   questions". Recommended: replace the cloze with one on another word of
   the same Summary sentence, in the same run as item 2.
4. **Erratum 123** still says the photon key of 8.2 is "left at 2"; erratum
   393 supersedes it. Recommended: mark 123 superseded.
5. Self-check answers and sort items in footers: as item 1 of the Anatomy
   and Physiology entry.

### Cost and close-out

About 3.6 million subagent tokens (Opus): 2.0 million in the eleven
rewording agents, 1.6 million in the eleven readers. `npm test` green on
the final tree.

## Rubric clauses that open on “which” reworded (December 27, 2026)

In a Physics 1 run the rubric-clause lint (`cutClauseHits`), which refuses a
clause cut from its subject, was turned on for every book, and the clauses it
refused were reworded.

10 clauses on 6 pages: Sections 4.4, 17.1, and 40.4 (two clauses), and the
Knowledge Checks for Chapters 11–17 (two), 18–20, and 21–29 (three).

Each clause is now a run of its model answer that says what it speaks of. Two
model answers, on the Hardy-Weinberg principle (18–20) and on zygomycetes
(21–29), have one sentence split in two, with no claim added; the others are
untouched. No key changed, and the items’ ledger records were carried.

## Rubric clauses that open on a purpose reworded (December 27, 2026)

Derek took the recommendation of Physics 1’s Chapter 7 run: the lint that
refuses a rubric clause opening, in mid-sentence, on “to” and a verb
(`purposeClauseHits`) was turned on for every book, and the clauses it refused
were reworded.

6 clauses on 6 items: Sections 16.5 and 21.2, and the Knowledge Checks for
Chapters 11–17, 30–32, and 33–43 (two items).

Four clauses are joined to the clause before them; 21.2’s and the 30–32 check’s
one-sentence answers now have one clause each. In the 33–43 check the two
rubrics are cut again at their verbs so that no clause is long. No model
answer, stem, hint, or key changed; each clause was re-read against its model
answer, and the items’ ledger records were carried.

## The corpus review (December 29, 2026)

Done on the branch `corpus-review`, at Derek's request for a review of
every playbook, lint, and authoring document before authoring goes on. The
method, the measurements, the gates, and the whole list for Derek are in
`docs/history/authoring-playbook.md`, "The corpus review (December 29,
2026)". This entry is what changed here.

One fixer took `life-sciences.md`, `biology.md`, and `microbiology.md`
together, with a ledger of one row per finding, and a second reader read the
old text against the new: 21 findings applied across the three, 5 more from
the second reader, and 2 questions left for Derek. No Biology page was
touched. The words, before and after: `life-sciences.md` 12,450 to 12,270;
`biology.md` 1,245 to 1,194. The text moved from both is below; what was
moved from `microbiology.md` is in `docs/history/microbiology.md`.

**For Derek**: among the fixers' questions in the core's entry, L1-8 (twelve
Biology pages correct a source answer without the visible note or the
decisions entry the core rule asks for) and L1-9 (which filler comes first).

### Text moved from the operative documents

<details>
<summary>Every passage, verbatim, by the document it stood in (headings set lower)</summary>

#### Text cut from the life-sciences playbooks, verbatim (cluster L1)

**`docs/subjects/life-sciences.md`, under "# Life sciences — subject playbook"**

- From the text beginning "A marker such as *(unit 2)* or *(Sep 6":

  > A marker such as *(unit 2)* or *(Sep 6 2026)* names where a rule came
  > from. Fold every correction back into a rule here, or the next book
  > repeats it.


**`docs/subjects/life-sciences.md`, under "## Notation"**

- From the text beginning "Three cases Biology 2e's chemistry chapters settled (unit 1):":

  > Three cases Biology 2e's chemistry chapters settled (unit 1):

- From the text beginning "and a label is never carried from one module's":

  >   and a label is never carried from one module's equation into another's
  >   *(Microbiology ch. 7)*.

- From the text beginning "- **Partial pressures (unit 7, ch. 39).** In prose,":

  > - **Partial pressures (unit 7, ch. 39).** In prose,

- From the text beginning "in prose is `$4^3$`, even inside a Source note":

  >   in prose is `$4^3$`, even inside a Source note *(Microbiology ch.
  >   10–11)*.


**`docs/subjects/life-sciences.md`, under "## Exercises"**

- From the text beginning "shared. A figure question is always a `mediafigure` followed":

  > shared. A figure question is always a `mediafigure` followed by its item:
  > a figure-bound choice component was built and reverted (the sticky figure
  > hid the options), and no replacement is planned (October 27, 2026).

- From the text beginning "the first option"), says the page keys or prints":

  > the first option"), says the page keys or prints a different option, and
  > leaves the naming clause and the reasoning to the footer; the lint rejects
  > a note under a multiple choice that prints the item's key (October 27,
  > 2026).

- From the text beginning "a hyphen as a space AND as nothing (since":

  >   a hyphen as a space AND as nothing (since October 27, 2026; before that
  >   day the closed respelling had to be listed, and 127 such members were
  >   stripped when the fold landed), and `verify-section` rejects either

- From the text beginning "(Anatomy and Physiology 9.1's structural versus functional joint classes;":

  > (Anatomy and Physiology 9.1's structural versus functional joint classes;
  > earlier pages from 3.1 to 7.3 use the same form). It counts as an
  > author-written item: the footer names the sentences it is built from, and
  > it adds no claim the module does not make *(ruled October 17, 2026)*. One
  > is the cap, not a floor: a second prose-built sortbins on the same page was
  > removed (Anatomy and Physiology 14.2, whose second also hid a root
  > giveaway) *(chapter 14)*.

- From the text beginning "the source item cannot move, and the row would":

  > the source item cannot move, and the row would ask the same fact twice
  > *(Anatomy and Physiology 8.3, October 16, 2026)*. An older

- From the text beginning "**No source exercise is ever dropped, and "duplicate" is":

  > **No source exercise is ever dropped, and "duplicate" is a claim to prove**
  > *(chapters 13–14)*. The choice


**`docs/subjects/life-sciences.md`, under "## Verification"**

- From the text beginning "- **Where the retroactive sweep stands.** `docs/source/claim-pass-ledger.md` lists every":

  >   - **Where the retroactive sweep stands.** `docs/source/claim-pass-ledger.md`
  >     lists every Microbiology and Anatomy and Physiology chapter with its
  >     pass status (Biology's record is its errata headings),
  >     date, and errata; update it when a chapter lands.

- From the text beginning "linked *(Anatomy and Physiology chapter 5)*. A confirmed":

  >   linked *(Anatomy and Physiology chapter 5)*. A confirmed

- From the text beginning "names the target, the failure, and the date, and":

  >   names the target, the failure, and the date, and the erratum records the
  >   same *(Anatomy and Physiology 8.2 and 8.4, October 16, 2026)*.


**`docs/subjects/life-sciences.md`, under "## Completion audit"**

- From the text beginning "**Image-first alt pass (archived; not run for a triple-checked":

  > **Image-first alt pass (archived; not run for a triple-checked book).**
  > Biology 2e and Microbiology were authored before the three-reading
  > discipline and the per-section Opus figure inventory, so at completion
  > each got a book-wide image-first re-read of every `mediafigure` (packets
  > of 30–45 figures; the image inventoried BEFORE the alt, caption,
  > `longdesc`, or source alt is read, because an alt read first anchors the
  > reader to its plausible count, colour, or label). Those passes found about
  > one alt defect in ten figures; their records and kit are archived under
  > `docs/archive/` (`reverification-biology.md`,
  > `reverification-microbiology.md`, `alt-pass/`). **A book authored under
  > the triple check does not run the pass** (Derek, November 2, 2026):
  > Anatomy and Physiology's section checkers read every figure by inventory
  > as the chapters were written, and its completion audit's cold figure
  > sample found one `longdesc` detail defect in 32 figures and no alt
  > defect, so the completion audit's figure sample is the completion measure
  > for such a book. The pass can be re-run from the archived kit
  > (`tools/source/alt-pass-packets.py <book> <out-dir>` still builds its
  > packets) if a later measurement calls for it. The inventory method below
  > remains the rule for writing and checking every figure.


**`docs/subjects/biology.md`, under "# Biology 2e — subject playbook"**

- From the text beginning "completion-audit method, and the shared Done checklist). Read all":

  > completion-audit method, and the shared Done checklist). Read all three
  > before authoring a biology section. This file records only what is
  > Biology 2e's own: the pinned source, the unit structure, the feature-box
  > and exercise-set mappings, the Knowledge Check record, and the build
  > budgets. The baseline's unit markers (*unit 1*, *unit 2*, *unit 7*) name
  > the Biology chapters that settled each rule.


**`docs/subjects/life-sciences.md`, under "## The section page, in order", item 9**

- From the sentence "It names an added item by count, kind, and place, never by its answer":

  > (December 24, 2026, when the three finished books' footers were
  > reworded: 5,286 places on 492 pages)

- Superseded wording of the clause list's last item:

  > every
  > filler item with the sentence it was built from

</details>

## The corpus review: the decisions applied (December 29, 2026)

The whole account is in `docs/history/authoring-playbook.md`, "The corpus
review: the decisions applied (December 29, 2026)", and the documents' half
in `docs/history/anatomy-physiology.md` under the same heading. This entry
is what changed on Biology's pages: 23 section pages, in a Source note or
the footer only, and one item of a Knowledge Check.

### Every corrected key has its Source note and its decisions entry

Decision L1-8 counted 12 pages. Read against the raw CNXML, the list of
`kind: 'key'` deviations has 24 entries on 23 of this book's section pages:
23 re-keys and one edited keyed option, none a typo. Before this phase 23
of the 24 items had no Source note directly under them and 23 had no entry
in `data/openstax/reconciliation-decisions.json` (Section 45.4's, erratum
948, had both). Two fixers wrote the notes (11 and 12) and drafted the
entries (12 and 11); each entry was checked by script against the page, the
CNXML's element id, the erratum, and every quotation, and one figure label
("Frontal plane", erratum 1008) was read on the image. The entries are
errata 115, 120, 121, 154, 166, 172, 185, 194, 205, 207, 223, 239, 244, 250,
256, 267, 268, 276, 290, 298, 393, 995, and 1008 (with 1931 and 1932 of
Anatomy and Physiology, 25 in all). `verify:source-keys` now holds the note
and the entry for every such line.

| Erratum | Page | Item line | Class | Note under item | Entry | Footer |
|---|---|---|---|---|---|---|
| 393 | `08-photosynthesis/02-the-light-dependent-reactions-of-photosynthesis` | 225 | re-key | written, second fixer | written, second fixer | clean |
| 267 | `40-the-circulatory-system/03-mammalian-heart-and-blood-vessels` | 27 | re-key | written, first fixer | written, first fixer | clean |
| 268 | `41-osmotic-regulation-and-excretion/05-hormonal-control-of-osmoregulatory-functions` | 129 | re-key | written, first fixer | written, first fixer | clean |
| 256 | `38-the-musculoskeletal-system/04-muscle-contraction-and-locomotion` | 230 | re-key | written, first fixer | written, first fixer | clean |
| 250 | `36-sensory-systems/02-somatosensation` | 175 | re-key | written, second fixer | written, second fixer | clean |
| 239 | `33-the-animal-body-basic-form-and-function/02-animal-primary-tissues` | 230 | re-key | written, first fixer | written, first fixer | clean |
| 244 | `34-animal-nutrition-and-the-digestive-system/01-digestive-systems` | 267 | edited keyed option | written, second fixer | written, second fixer | clean |
| 205 | `26-seed-plants/01-evolution-of-seed-plants` | 123 | re-key | written, second fixer | written, second fixer | the option's words stand in another clause; left |
| 207 | `27-introduction-to-animal-diversity/01-features-of-the-animal-kingdom` | 182 | re-key | written, second fixer | written, second fixer | clean |
| 194 | `25-seedless-plants/04-seedless-vascular-plants` | 338 | re-key | written, first fixer | written, first fixer | clean |
| 185 | `21-viruses/02-virus-infections-and-hosts` | 254 | re-key | written, second fixer | written, second fixer | clean |
| 172 | `17-biotechnology-and-genomics/01-biotechnology` | 312 | re-key | written, second fixer | written, second fixer | stated the key; reworded |
| 166 | `17-biotechnology-and-genomics/04-applying-genomics` | 98 | re-key | written, first fixer | written, first fixer | stated the key; reworded |
| 154 | `16-gene-expression/06-eukaryotic-translational-and-post-translational-gene-regulation` | 119 | re-key | written, second fixer | written, second fixer | stated the key; reworded |
| 115 | `08-photosynthesis/02-the-light-dependent-reactions-of-photosynthesis` | 238 | re-key | written, second fixer | written, second fixer | clean |
| 120 | `10-cell-reproduction/01-cell-division` | 94 | re-key | written, first fixer | written, first fixer | clean |
| 121 | `10-cell-reproduction/05-prokaryotic-cell-division` | 88 | re-key | written, first fixer | written, first fixer | clean |
| 223 | `30-plant-form-and-physiology/02-stems` | 51 | re-key | written, first fixer | written, first fixer | stated the key; reworded |
| 276 | `43-animal-reproduction-and-development/03-human-reproductive-anatomy-and-gametogenesis` | 199 | re-key | written, second fixer | written, second fixer | clean |
| 290 | `45-population-and-community-ecology/05-human-population-growth` | 150 | re-key | written, first fixer | written, first fixer | stated the key; reworded |
| 298 | `46-ecosystems/02-energy-flow-through-ecosystems` | 142 | re-key | written, first fixer | written, first fixer | stated the key; reworded |
| 948 | `45-population-and-community-ecology/04-population-dynamics-and-regulation` | 119 | re-key | had one | had one | stated the key; reworded |
| 995 | `29-vertebrates/01-chordates` | 183 | re-key | written, second fixer | written, first fixer | clean |
| 1008 | `33-the-animal-body-basic-form-and-function/01-animal-form-and-function` | 190 | re-key | written, second fixer | written, second fixer | clean |

### Footers that stated the key

On Sections 16.6, 17.1, 17.4, 30.2, 45.4, 45.5, and 46.2 the footer said
what the corrected item is keyed to ("is keyed **B**, "a beaver damming a
river upstream,"", "so this page keys **A, autotrophs**"). Each clause now
names the source's key, says that the page keys a different option, and
gives the reason without the option's words or letter. The content lint
refuses such a clause on every book.

### The independent reader

A reader who had seen none of the work read the 34 changed pages of the
shelf against the items: no line changed outside a Source note or a footer.
Of its 18 findings 9 are on this book, all applied:

- **16.6** (note and footer) and **41.5** (note): the source's key is
  incomplete, not wrong, and the note said that the text "does not support"
  it. It says that the text bears out the option the page keys.
- **17.1** (note): the reason named a topic that struck a second option.
- **26.1** and **27.1** (footers): an old clause named the source's key as
  what another item of the page asks for; with the new note, which gives
  that key's position, the pair printed a text item's key. Each clause gives
  the position now. On 27.1 one more clause was reworded, which described
  the source's option by what a text item asks.
- **45.4** (note and footer): the reason answered the item above ("winter").
- **46.2** (footer): the clause still led to the key.

Read and passed, each needing several steps or the figure: 30.2's footer
("names three tissues"), 8.2's ("that count leaves out some of the light"),
and 33.1's ("a label that the section gives as another name").

### Knowledge Check, Chapters 11 to 17

The item on Section 17.2 keyed `genetic marker`, which a `textin` of the
section page keys (L2-6). It now asks for the name scientists give the
pattern of bands of an individual's DNA, keyed `fingerprint` (accept `DNA
fingerprint`, `finger print`, `DNA profile`, `profile`), from paragraph
`fs-id1446134` of m66512. Candidates refused: `linkage analysis`, `genetic
recombination`, `single nucleotide polymorphism`, `polymorphism`, VNTR.
Second-checked (cold answer "fingerprint"; no reverse recall, duplicate, or
leak) and blind-solved by a fresh solver: "fingerprint", agreeing. The old
record was pruned from the ledger.

### The blind solver's notes beside its item

- **17.3**, "Under Web Blast,” click": a closing quotation mark with no
  opening one, in the source (m66513, paragraph `fs-id2473912`). Kept as
  printed, as the unclosed parenthesis of 17.4 is (erratum 167); logged as
  erratum 6907.
- **17.3**, "In pairwise-end sequencing, scientists analyze each fragment's
  end for overlap": the source's sentence word for word; loose, not false.
  Listed under "Reviewed and *not* errata".
- **17.3**'s "*Caenorhabditis. elegans*" and **17.4**'s unclosed
  parenthesis were logged already and their footers disclose them.

`verify-section` passes on the 24 pages.
