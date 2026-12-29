# Anatomy and Physiology 2e — history

Dated narrative cut from `docs/subjects/anatomy-physiology.md`; the playbook
keeps only what is still operative.

## Scan and wiring (September 22, 2026)

The pinned source was scanned element by element against Biology 2e and
Microbiology (the scan's findings are the playbook's "What is the same" and
"What is different" sections). Two decisions were left open by the scan and
closed the same day by Derek: Interactive Link Questions are graded only
when the module text fixes the answer (otherwise prompts in their callouts),
and a source `section.references` becomes a `## References` list after
`## Summary`. The brief kit `docs/briefs/anatomy-physiology/` was derived
from the Microbiology kit (process unchanged, content rules swapped) with a
new prep tool, `tools/source/anatomy-physiology-prep.py` (per-module
glossary mode).

## Chapter 1 pilot (September 22, 2026)

Seven sections, one wave of seven Sonnet authors and seven Sonnet checkers,
one claim pass, the blind solve in a fresh Fable subagent. Authors reported
9–15 Practice items per page (73 in all, 57 graded); every one of the 42
source exercises reached its page; of the five Interactive Link Questions
one (1.7's CT) was graded, four stand as prompts. Checkers found 12
defects on lint-clean pages: three "directly above" key leaks (1.2, 1.5,
1.7), a hint leak (1.6), a longdesc inherited from a wrong source alt
(1.2), a longdesc leader-line miscount (1.6), a missing British/synonym
accept (1.1, 1.5), three footer miscounts, and two undisclosed one-word
changes; two authors' fixes replaced items outright. The claim pass found
three in-book contradictions (errata 857–859: adult body water, the
alpha-/beta-cell insulin mechanism, the centuries of da Vinci's and
Vesalius's drawings), all corrected on the page with Source notes. The
blind solve agreed 57/57 on the first pass. Errata 857–866 (seven
source/alt defects on top of the three claims). External links 5/5 live.
Close-out flipped the book to `in-progress`; the map reads 1/28 chapters,
7/169 sections.

Lessons folded into the playbook: the "directly above" leak as the top
defect class, headline glossary terms excluded from recall with the
mechanism disclosed, source alts never reused as `longdesc` without an
image reading, note/exercise pairs checked rather than assumed, and the
alt-length sentence qualified. Into the recipe: agents run no git command
at all, and landing-page Sections bullets are plain text.

## Chapter 2 (September 22, 2026)

Five sections, one wave of five Sonnet authors and five Sonnet checkers,
one claim pass, the blind solve in a fresh Fable subagent, run from the
versioned kit as written the same day as the pilot. Authors reported 12–20
Practice items per page (79 in all, 63 graded by the solver); every one of
the 44 source exercises reached its page; of the three Interactive Link
Questions two were graded and one (2.2's) stands as a prompt because its
printed key answers a different question than the one printed (erratum
867). Checkers found nine defects on lint-clean pages, plus one finding
rejected (curly quotes transcribed from the CNXML are the corpus norm):
four hints that state their own item's key or an option's distinguishing
fact (2.4's "one factor of ten", 2.5's uracil, phospholipid, and
specificity hints), two "directly above" leaks (2.1's isotopes hint, 2.2's
"Hydrogen bonds" stem), a plural key rejecting its singular (2.2
"anions"), and three footer miscounts. The claim pass found two items: the
electron "close to the speed of light" sentence (a physics error for the
light elements the section teaches, corrected with a Source note, erratum
877) and the hedged "as much as 70 percent" body-water figure, which
erratum 857 had already adjudicated as an upper bound and which is not
filed. The blind solve agreed 63/63 on the first pass and its one
observation was a real source defect: 2.5's prose promises five functional
groups "shown in the table below" and the table has four rows. Errata
867–878. External links clean. The map reads 2/28 chapters, 12/169
sections.

Lessons: a body-placed graded Interactive Link selfcheck is not counted
by the Practice-floor or per-objective lints (they scan `## Practice`
only) — the playbook sentence that said it counted toward the floor is
corrected. The keys extractor drops an inline `<sup>` inside an option
list (2.2's `²H` came out as "2 H"); the raw CNXML remains the authority
and the extractor is a convenience. A hint-prints-key lint was measured
(20 corpus hits, mostly hints that legitimately name a concept such as
"perpendicular" or "no solution") and decided against: the run's real
hint defects stated an option's *fact*, not its text, which no regex
reads. `mediafigure` emits no `id`, so a cross-page figure reference links
the sibling page, not the figure.

## Second review of chapters 1–2 (September 22, 2026)

Four Opus reviewers re-read the committed chapters 1–2, the kit, and the
corpus's lint gaps. No key was wrong and no source exercise was missing,
but chapter 1 carried 37 findings and chapter 2 about 45 that the Sonnet
checkers, the claim pass, and the blind solve had passed: hints that
state the key, a root of it, or the correct option's fact (the largest
class, 32 items; 2.3's checker had reported none); a stem directly above
a textin printing its key; headline terms kept as recall items; accept
gaps; alts that misdescribe the drawing (1.6's arm arrow is on the
woman's left arm; 2.2's δ⁻ electron pairs are unshared); footers quoting
the floor as 12 or 15. Two Opus fixers applied them (ch1–2 hints now say
where to look), four more claim corrections landed (errata 882–884, 886),
and the chapter-2 Interactive Link items graded from two sentences became
prompts. Sample audits of Biology and Microbiology found the same hint
class at similar rates — their briefs had asked only for a "strategy
hint", so their checkers passed fact-stating hints by design.

Supersedes the chapter-2 lesson above: the hint-prints-key lint landed in
a tighter form, with five other rules, in `tools/lint/lints-leaks.mjs`
(HTML entities in shortcode params, ASCII chemistry, an item directly
above a textin printing its key, a textin key's root in its own hint, an
acronym spelled before its blank, an MC hint printing its keyed option);
the hint rule ("say where to look") is now in the life-sciences baseline
and both kits; the textin plural fold is two-way; the per-section checker
runs on Opus. Errata 879–896.

## Sweep close-out (September 23, 2026)

The second review's findings led to a sweep of Biology and Microbiology
to the same standard (`docs/history/biology.md` and
`docs/history/microbiology.md`, "Practice sweep and long-description
pass"). What it changed for this book:

- **Coverage gate:** `verify-source-coverage` counts 85/85 of chapters
  1–2's exercise units rendered (77 as items, the Interactive Link
  Questions as one graded CT and seven prompts). With `--verbose` it
  prints the per-page Interactive Link tally the footer must state.
- **Grader and lints**, landed for the corpus and clean here: accept
  members up to seven words (the key stays four), an "X (Y)" answer
  grading when both halves are correct, and three lints (numeric textin,
  a selfcheck hint restating its rubric, a hint saying "not X" where X is
  accepted). The heading/title-leak lint was measured (about 10 raw hits
  on these pages) and decided against: the rule became an authoring
  preference, not a defect, and the hits stay.
- **Kit (`docs/briefs/anatomy-physiology/run.md`):** figure, alt, and
  `longdesc` work runs on Opus, never Sonnet, including the alt-errata
  verifier, and the parent spot-checks one "clean" verdict after any
  delegated model's first unit; agents sharing the scratchpad name their
  helper scripts by unit; the parent counts from the packet list, not an
  agent's totals; and after a sweep only what the ledger carry rule does
  not carry is re-solved.

## Chapter 3 (October 13, 2026)

Six sections, one wave of six Sonnet authors and six Opus checkers (the
first chapter run with Opus checkers), one Sonnet claim pass, the blind
solve in a fresh Fable subagent, Sonnet prep, pins, and errata agents, an
Opus alt-errata verifier, and a Sonnet tool-fix agent. Authors reported
Practice items per page of 15 (3.1), 14 (3.2), 13 (3.3), 14 (3.4), 16
(3.5), and 8 (3.6); every one of the 42 source exercises reached its page.
Of the five Interactive Link Questions two were graded and three stand as
prompts (3.6 has none). The book's first `## References` list (3.2) was
accepted by the lints unchanged. Checkers found about 39 defects on
lint-clean pages: accept gaps, hints that state the key's dimension or
fact, author items built on headline terms or re-asking a source item,
"directly above" leaks (one of them across a group heading, 3.3's
histone), footer miscounts and false exclusion clauses, and about fifteen
alt/`longdesc` image errors that the checkers applied themselves.

The claim pass found six in-book or cited contradictions, each corrected
on the page with a Source note: a dopamine receptor described as an ion
channel, "coding strand" used for the transcribed strand, germ cells
excluded from mitosis, mesenchymal stem cells producing muscle, "each
cell" and "all cells" given a nucleus, and iPSCs derived from adult stem
cells. It also flagged 3.4's Review stem "not entirely or mostly made out
of RNA" and 3.2's double-keyed swimming-pool analogy, whose option was
replaced. The blind solve agreed 65/67 on the first pass; the one
disagreement was the double-keyed analogy (the solver chose the source's
second correct option), and the one flag was adjudicated for the source
key. The rewritten item re-solved 1/1, and the solver's side notes added
two accepts. Errata 1807–1841 (35: 8 claim, key, or option; 1 misspelled
key; 16 typos and inconsistencies; 10 alt, caption, or artwork). The map
now carries chapter 3.

Lessons folded in: Source notes and footers never cite erratum numbers
(now a lint); the directly-above lint reads across group headings (three
Biology hits cleared: two reorders and one headline-term item replaced);
a `kind: 'solution'` deviation is usually stale; the author brief's PDF
instruction was not followed by two authors (figures checked against the
WebPs only), and the checker's PDF read covered it; and the first-wave
author on 3.6 wrote exactly the floor.

## Chapter 4 (October 13, 2026)

Six sections, one wave, on Opus throughout at Derek's request: six Opus
authors (the first chapter run with Opus authors), six Opus checkers, an
Opus claim pass, Opus prep and close-out agents (run facts, landing page,
pins, alt-errata verifier, errata drafter), and the blind solve in a fresh
Fable subagent as always. Authors reported Practice items per page of 19
(4.1), 15 (4.2), 12 (4.3), 9 (4.4), 8 (4.5), and 18 (4.6); every one of the
44 source exercises reached its page. Of the six Interactive Link Questions
two were graded (4.4, 4.5) and four stand as prompts (4.3 has none); 4.6's
tumor question, whose source key "cancer cells" contradicts the module's
benign tumors, stayed a prompt with a Source note. Checkers found 16
defects on lint-clean pages (4.1: 2, 4.2: 3, 4.3: 2, 4.4: 4, 4.5: 0, 4.6:
5) plus concerns: mostly alt/`longdesc` image reads, accept gaps, one
two-sentence filler MC (replaced), and one false hint claim. Each page's
author applied its own checker's fixes, so every page kept one writer.

The claim pass found eleven real problems, all accepted and each corrected
on the page with a Source note: the germ-layer table image putting the
adrenal cortex under endoderm (a sortbins member moved with it) and
excluding the rectum and anal canal (the image wrong, its alt right);
serous membranes "lined by endothelium"; the bladder under simple columnar
in the epithelium table image; the proximal urethra left out of
transitional epithelium's sites; mesothelium called a "serous gland"; "All
connective tissues" derived from mesoderm, against neural-crest bone and
cartilage; the ear lobe offered as the elastic-cartilage demonstration;
microglia "not nervous tissue"; a reference given as Stern in *Science*
that is Adler, *Science Signaling* eg11; and a "later section" pointer to
an earlier section. 4.4's mitochondria Review Question option "nuclei" and
4.5's "neuroglia" option were judged arguable second answers and left
keyed under a solve watch. The blind solve agreed 67/67 with no flags,
choosing the source key on both watched items. Errata 1842–1895 (54: 11
claim; 2 key or option; 22 typos, grammar, and inconsistencies; 19 alt,
caption, or artwork). The map now carries chapter 4.

Lessons folded in: Part C named a `mediafigure` title parameter that does
not exist, so run.md now has a line on it and the playbook a clause (a
table image gets a bold title line and a Markdown table from the image
above the figure, and no caption line when the CNXML caption is empty);
the parent's "germ layers" accept ruling on the cell-lineages cloze was
wrong (the module says each lineage *forms* a germ layer) and was
withdrawn after the author and checker pushed back, a ruling built on a
heading the parent misread; `baseline:update` still does not manage
`--min-covered` (hand-edited 2855 → 2899); the run-facts PDF range for 4.5
stopped one page short of its last figure; and the keys gate needs the
`DISCLOSED_DEVIATIONS` entry and its erratum number reserved before
`npm test` (1842 was reserved for 4.6's "meylin" option at the first gate
run).

## Chapter 5 (October 14, 2026)

Four sections, one wave, on Opus throughout at Derek's request (authors,
checkers, claim pass, prep and close-out agents), the blind solve in a
fresh Fable subagent as always. The Unit 1 Knowledge Check was still
pending when Derek asked for the next chapter, so it follows this run.
Authors reported Practice items per page of 18 (5.1, plus two graded
Interactive Link selfchecks in the body), 13 (5.2), 12 (5.3), and 11
(5.4); every one of the 28 source exercises reached its page. Of the four
Interactive Link Questions (all 5.1's) two were graded and two stand as
prompts; the three-layer-functions question stayed a prompt because the
module never calls the epidermis protective, and the stratum spinosum
question was graded on the pooled exercise's question after the parent
found that the note's own printed question is a copy of the previous
note's (the PDF prints the same) — rule 1's differing-pair form, a Source
note, and an erratum. The run-facts drafter (Opus) corrected the parent's
first PDF ranges twice (each one page short of a section's last figure)
and drew up 35 Part B items; the parent read five flagged figures off the
vendored images for Part C (the burn chart prints head and neck 9 percent
where its source alt says 19; the pigmentation drawing puts dark skin on
the left with a melanocyte drawn with pale granules, not empty; the
electron micrograph's labels read "Stratum basale or germinativum" and
"Remnants of cross-sectioned shed hair and its follicle").

Checkers found ten defects on lint-clean pages (5.1: 4, 5.2: 3, 5.3: 1,
5.4: 2) plus concerns: a self-answering cloze whose stem defined the blank
in apposition and printed the key's root ("Adipose … adipocytes"), a
footer claim that nothing sits "directly above" a recall item that was
false across group headings, two accept gaps, a hint that named the
section whose title sat in the keyed option, a false footer reason for a
Key-terms exclusion, and three alt or `longdesc` image errors the parent
zoom-confirmed (the hair figure's outer-root-sheath leader ends in the
peach follicle wall, not the blue-gray band; the eccrine-gland surface
shows three pores and an S-curved duct; the basal keratinocytes between
the melanocyte's processes hold few or no granules). Each page's author
applied its own checker's fixes.

The claim pass found nine evidenced problems; eight were corrected with
Source notes and one disclosed: the 5.1 summary's reticular layer as
"loose" connective tissue (dense irregular in the body); the desmosome
glossary entry as an "impermeable junction" (anchoring, per 4.2);
keratohyalin accumulating "as lamellar granules" (the next sentence
distinguishes the two); the sympathetic nervous system "monitoring" body
temperature (the hypothalamus does, per 1.5 and 24.6); tetanus listed as
blood-borne (a wound infection, CDC); "Typically, a melanoma develops
from a mole" (most arise de novo, Pampena 2017); third-degree burns that
"will heal slowly without" care against the same paragraph's "cannot be
repaired by the body"; and the rule of nines as "a factor of nine" (a
one-word correction, footer only). The 5.2 claim that all sweat glands
are merocrine, against 4.2's apocrine sweat-gland example, was kept as
printed with a Source note naming the disagreement, since current
histology sides with 5.2. The blind solve agreed 46/46 with one flag
adjudicated: the 5.3 protection item whose "Merkel cells" option the
parent had put under a solve watch — the solver chose the source key and
the option set stands. Errata 1896–1929 (34: 7 claim; 1 option, kept as printed; 9 typos, grammar, and inconsistencies, the merocrine disclosure among them; 17 alt or caption). The map now
carries chapter 5; the axe suite gained its first Anatomy and Physiology
route (5.1).

Lessons folded in: the "committed provenance maps all N local sections"
test hard-codes the corpus total and the book's count (run.md step 3
names both literals); the step-6 drafter verifies the PDF ranges and Part
C names figures by full stem (two chapter 5 stems began `506_`); a `dead`
verdict from `check:external-links` is confirmed with curl before a link
is removed (a cancer.org PDF answered 406, a bot wall, and stayed
linked); the author brief now says the "directly above" rule crosses
group headings and that an appositive cloze self-answers; and the parent
adds an accept list to any author cloze whose key is a two-word phrase a
learner would shorten ("genetic factors": genetics, genes, heredity).

## Chapter 6 (October 15, 2026)

Seven sections, one wave, the first run on the model roster that
AGENTS.md "Which model runs which agent" now tabulates (Author = Opus,
Blind solver = Fable, Clerk = Sonnet): seven Opus authors launched
together, an Opus checker for each page as its author reported, one Opus
claim pass, an Opus alt-errata verifier, and the blind solve in a fresh
Fable subagent with masked pages. Sonnet clerks did the checklist work
the parent used to hold: the landing page, the run facts, the pins, the
errata draft, and this history. Authors reported Practice items per page
of 8 (6.1), 8 (6.2), 25 (6.3), 17 (6.4), 10 (6.5), 12 (6.6), and 8 (6.7),
88 in all; every source exercise reached its page, and the chapter has no
Interactive Link Questions (6.5's quiz link is a callout). The run-facts
clerk corrected the parent's first PDF ranges: the introduction is one
page, not two, and 6.7 ends a page earlier than the first read; the
parent verified both against the rendered pages. It also drew up the Part
B items, and the parent read the flagged figures off the vendored images
for Part C.

Two Part C lines were the parent's own errors, both caught by an author
and confirmed on the image. The first read of 612 repeated the drafter's
inference that a healthy bone is drawn beside the fractures; the image
shows eight fractured legs and no healthy bone, so the caption's "Compare
healthy bone with…" dangles (a source defect, kept as printed and
disclosed). The Bone Markings table was described as printing no class
rows; it prints three (Articulations, Projections, Holes), and the body
and figure 602 carry the same three. Part C's eye-read of 615 was also
off at the steep drop (1069 g at 52, 823 at 60, 750 at 65 by pixel
measurement), and the checker's trace, not the brief, went into the
erratum.

Checkers found 14 defects on lint-clean pages (6.1: 3, 6.2: 1, 6.3: 6,
6.4: 1, 6.5: 1, 6.6: 1, 6.7: 1) plus concerns. The top classes: stem and
cloze leaks (a compound key whose stem printed its parts, "muscular …
skeletal"; a young-adulthood cloze leaked by a Critical Thinking stem),
hints that state the key (6.3 twice, 6.6's foods hint, 6.5's "adult"
qualifier), accept gaps ("bone remodeling" rejected by the remodeling
cloze; the hypo-/hyper- hyphenation fold), Source notes that name the
key they re-key, and a sortbins whose plural bin held the only
base-form verbs (a verb-number tell no lint catches). Footers stating
alt claims the verifier later rejected were the other recurring class.
Each page's author applied its own checker's fixes.

Five source-key departures were approved by the parent, each with a
Source note, a footer clause, a `DISCLOSED_DEVIATIONS` entry, and an
erratum: 6.3's compact-bone option replaced by "articular cartilage"
(1930), the mitosis item re-keyed to osteogenic cells (1931), the
osteoclast item re-keyed to osteoclasts (1932), the lamellae item
re-keyed to perforating canals because figure 606 draws lamellae in
spongy bone (1933), and the "bone remodeling" option replaced (1941).
One more disclosure was a `solution` deviation (1939): rewording 6.4's
second Critical Thinking model answer for the claim correction left the
selfcheck at 48 percent of the source's words, and the keys gate asked
for the entry.

The claim pass found seven problems, all accepted: the 618 caption's
"non-traumatic injury"; fingers and toes where the bones are of the hands
and feet; tendon "sheaths"; the summary calling hydroxyapatite organic;
the fetal-skeleton cartilage sentence; the Critical Thinking model answer's
"two of them" (typically one center in each epiphysis; a phalanx has one, the femur several); and "lack of poor air exchange"
(a one-word class, no Source note). The growth-stop ages (16–18 against
18–21), the vitamin D and PTH summary line, and a clavicle wording that
tensions with a later chapter were reviewed and left as printed; the
clavicle is flagged for that chapter's claim pass. Three true distractors
were ruled after the solve. "Calcitonin and calcitriol" (6.6) and "spongy
bone" in the diaphysis (6.3, figure 624 labels it) were kept as printed
with the solve as tie-breaker, recorded as reviewed, not errata. "Bone
remodeling" as an option on the epiphysis item was replaced after the
checker, the claim pass, and the verifier agreed, though the solver had
picked the key. The first replacement, "fat storage," was withdrawn by
the author, who saw it would sit directly above an item keyed "fat
stores"; "osteon formation," false of spongy bone by the summary, took
its place.

The alt-errata verifier gave 65 verdicts: 17 held, 9 typos, 35 rejected,
4 already filed. It rejected three of the parent's 618 readings (the
parent spot-checked the image: a frontal view with a translucent
braincase) and corrected three footers that stated rejected claims (6.1's
brain-drawing and femur clauses, 6.3's 607 sides and 604 panel order, 6.4's
623 clause, reworded by panel). The blind solve agreed 74/74 with no
flags and no disagreements; the option swap on the epiphysis item was
carried by a one-item remap (1 agree). The harness refused three
subagents' report-file writes ("Subagents should return findings as
text" — the 6.5 and 6.6 authors and the pins clerk), so the parent saved
those reports from the agents' final messages. Errata 1930–1957 (28: 7 claim; 5 key or option; 2 typos; 1
caption; 13 alt or artwork). The map now carries chapter 6; the axe suite
gained its 6.3 route. Baselines moved to 7,276 replayed, 15,045
exercises, and 5,157 confirmed (5,158 before the last option swap moved
one answer to the disclosed list — a deliberate `--allow-decrease`),
`--min-covered` hand-edited 2931 → 2983;
the build audit reports 5,150 files.

Lessons folded in: the brief names the exemplar page (all seven authors
used 5.1 because Part C named none); a Source note after a graded item
never names the page's key or eliminates an option, and the double-key
hunt reads the module's figures as a source of a second key; the
checker's page-wide grep covers selfcheck model answers and CHECKS, not
only stems and hints; a sortbins plural-bin verb-number tell and the
hyphenated-prefix accept fold are hand checks until a lint exists; a
two-word key whose half is printed is a root leak only when the printed
half is the distinguishing word; the parent restates no drafter inference
about a figure without viewing the image; `rebuild-ledger-results.py` on
a second run answered "6.1: expected one page, found []" and wrote
nothing, so the author's raw 6.3 record was merged instead; and
verify-section's facts line reads "model answers author-written" for a
selfcheck whose answer is the source solution verbatim, so the label now
reads "selfchecks total N (each model answer read against its source
solution or, where author-written, the module)".

## Chapter 7 (October 16, 2026)

Five sections, one wave, on the roster AGENTS.md tabulates (Author = Opus,
Blind solver = Fable, Clerk = Sonnet). Chapter 6 was committed first, at
Derek's request, so the wave started on a clean tree. Five Opus authors
launched together, an Opus checker for each page as its author reported,
one Opus claim pass launched when the last page landed, an Opus alt-errata
verifier, and the blind solve in a fresh Fable subagent with masked pages.
Sonnet clerks did the checklist work: the landing page, the run facts, the
pins, the errata draft, and this history. The parent ran the map build
early, once four pages were on disk, so the source-keys and coverage gates
read chapter 7 while the checkers worked. Authors reported Practice items
per page of 13 (7.1), 25 (7.2), 22 (7.3), 12 (7.4), and 10 (7.5), 82 in
all; every source exercise reached its page. The run-facts clerk corrected
five of the parent's first PDF ranges, each verified by viewing the
boundary page: the introduction runs two pages, not one; 7.3 begins at the
foot of the page before the one the parent named; 7.4 ends a page earlier
and 7.5 starts a page earlier; and the Key Terms run one page longer.

Part C settled six Interactive Link Questions. Four are graded
`selfcheck`s after their callouts, because the module text fixes the
answer (the sphenoid, the basilar fracture, kyphosis, the herniated disc);
the ligament-thickness item (7.3) and the two-mechanisms item (7.5) are
prompts only, the second by the 1.7 precedent: its answer needs two
sentences stitched together and the solution's "bones of the limbs" is off
the module. The kyphosis model answer was corrected before the wave
(anterior to posterior, as the module defines the term twice), with a
Source note and an erratum. The chapter has no tables. 7.2 is the one row
of the September-8 table (the skull-base image 707 was replaced upstream),
so the vendored image is the new one, the PDF shows the old, and the entry
is not a defect. One Part C line was the parent's own error: it named the
sphenoid item's "fixing sentence" as a Chapter Review sentence, but that
sentence ("joins with most other bones of the skull") is the item's own
solution. The 7.2 author caught it and cited the body sentence "joins with
almost every other bone of the skull", which fixes the answer without
being the key.

Checkers found 15 defects on lint-clean pages (7.1: 2, 7.2: 3, 7.3: 3,
7.4: 4, 7.5: 3) plus concerns. The top classes: alt and longdesc errors
that misread the drawing (7.5 called the lateral view the skull's left
side when it is the right; 7.3's 732 leader lines ended on the wrong
vertebra and its 723 alt said "upper neck vertebrae" for all seven; 7.4's
longdesc put ribs 11 and 12 at the wrong end; 7.1's 701 alt never named the
divisions the colours stand for), accept gaps where the module's own
phrase was graded wrong ("vertical portion" for the ramus, "small
muscles", "disc herniation" and "slipped disc", "palpating"), a backward
leak (7.5's sclerotome stem printed the key of the somite item just above
it, and reordering could not fix it, so the author item was rebuilt from a
sentence without "somite"), a headline-term multiple choice (7.4's sternum
item, the H2 of the objective that follows it), rubric clauses outside the
question (7.1's girdles selfcheck, whose third checkpoint remarked on the
figure's shading; 7.4's CT4, whose "these ribs" widened to 8–12 once an
intervening sentence was dropped), and a leftover prep-tool HTML comment in
7.2's Key terms that no lint catches. Concerns included a hint that steered
to its key (7.2's third Review Question: "including the list of openings")
and a footer that gave a false reason for the notochord exclusion. The
author's flag on 7.1 (the count item keyed "126" against a Review
distractor "consists of 126 bones") was ruled a shared number, not a leak:
the distractor does not state the fact the count item tests. Each page's
author applied its own checker's fixes.

The claim pass examined 344 claims and made 11 findings, all accepted. F1
was the largest: 7.5 says the facial bones form by endochondral
ossification, while §6.4 says they are membrane bones, so a Review
distractor ("intramembranous ossification, which forms the facial bones")
was true on the book's own terms. The body, the Summary, and the Critical
Thinking model answer were corrected in four places and the distractor
replaced; because a Review option changed, the entry is a `DISCLOSED_DEVIATIONS`
option deviation and an erratum (1958). The seven 7.2 corrections were the
superior orbital fissure's "artery that supplies the eyeball" (that artery
runs in the optic canal), the palatine bone's "medial wall" of the orbit
(the floor), the maxilla caption's "lateral floor" (medial), the lambdoid
suture's "parietal and temporal bones" (parietal only), the jugular
foramen as the exit for "all" venous return, the sphenoid sinus as a
"single" midline sinus, and the CDC 2010 attribution of a "majority" of
head injuries to falls (about a third). The others were the lumbar
"short transverse processes" (7.3), the rib angle that "forms the largest
portion" (7.4, where the module says most posterior), and craniosynostosis
terminology (7.5, where primary and complex are not paired terms). The
roof-of-orbit item lost its sphenoid distractor (the lesser wing forms the
posterior roof, a borderline second key) and took the palatine bone instead. The clavicle flag carried from chapter
6 resolved as no defect: 6.1 has no such sentence, and 7.1 agrees with
§8.1. Further readings were recorded as reviewed, not errata,
among them the fontanelle "first year" against "by age 2", the hard
palate's three-quarters and one quarter, the CDC's 30 percent, the
glabella "depression", the internal acoustic meatus, the nasolacrimal
"behind", sagittal synostosis growth direction, "vertebrochondral" for
ribs 8–12, and the foramen lacerum's "nothing passes".

The alt-errata verifier gave 38 verdicts: 10 held, 18 typos, 10 rejected,
none already filed. The parent corrected three footer clauses that stated
claims the verifier rejected (7.2's hyoid grey, 7.3's lumbar inferior
articular process, 7.3's sacrum pink). The blind solve agreed 63/63 with
no disagreements and no flags after two one-item remaps, both for items
the claim pass had re-hashed (7.5's Review option A and 7.2's roof-of-orbit
item); the solver's notes proposed accept candidates the pages already
covered and a trailing-period remark that stayed as printed. 7.2's
References link to the CDC statistics page answers 404. The checker
had read the printed address, but the CNXML's link text and href differ,
and the author's own GET showed the linked target is the dead one; the
page keeps the citation as printed and drops the link (1970). The landing
page's splash alt was re-written twice by the parent: first on the clerk's
reading of the colours, then on the claim pass's, which found the drawing
is tinted bone by bone, not by cranial and facial, and the parent checked
that against the image (sphenoid and maxilla yellow-green, zygomatic
white, temporal and mandible mauve). Its source alt says "The major parts
of the cell are labeled" (1971). The harness refused three authors'
report-file writes (7.1, 7.2, and 7.5), so the parent saved those reports
from the agents' final messages.

Graded Interactive Link selfchecks read as "unmatched" in the keys gate
across the whole book (1.7, 3.2, 3.3, 4.5, and 6.4 are the precedents) and
the coverage gate counts them as graded-il, so the corrected kyphosis
model answer owes no `solution` deviation entry; one checker's note that
it did was moot. Errata 1958–1997 (40: 11 claim, 1 kyphosis solution, 1
dead link, 9 alt, artwork, or duplication, 18 typos), the duplicated
7.1 sentence among them (1972). The map now carries chapter 7; the axe
suite gained its 7.3 route. Baselines moved to 7,310 replayed, 15,131
exercises, and 5,229 confirmed, with `--min-covered` hand-edited 2983 → 3027 (`baseline:update` does not touch it); the build audit reports 5,221 files. The
one test failure before the errata were filed was the expected one (the
option deviation cited 1958 before the errata file carried it).

Lessons folded in: a Part C line that names a "fixing sentence" is checked
against the block it came from (a solution is not the Chapter Review)
before it reaches the authors; a backward leak is fixed by rebuilding the
author item, not by reordering; a checker's dead-link verdict is checked
against the href, not the printed address; a source defect that makes a
Review distractor true is an option deviation, so the replacement, the
Source note, the footer clause, and the erratum travel together and the
solve takes a one-item remap; the `terms` extractor's scaffold comment
(`<!-- glossary term never bolded… -->`) is now a lint error, since one
passed verify-section; a colour claim in an alt is read per bone, not per group,
before it is written; the report-file refusal means agents return their
reports as text for the parent to save; and the graded Interactive Link
selfchecks never owe a solution deviation.

## Chapter 8 (October 16, 2026)

One wave on the roster AGENTS.md tabulates (Author = Opus, Blind solver =
Fable, Clerk = Sonnet), started on a clean tree after chapter 7 was
committed. Five Opus authors launched together, an Opus checker for each
page as its author reported, one Opus claim pass once the last page was on
disk, an Opus alt-errata verifier, and the blind solve in a fresh Fable
subagent with masked pages. Sonnet clerks did the checklist work: the
landing page, the run facts, the pins, the errata draft, and this history.
Authors reported Practice items per page of 10 (8.1), 12 (8.2), 12 (8.3),
11 (8.4), and 8 (8.5), 53 in all, of which 43 are auto-graded. The coverage
gate counts two more source rows than the run facts did, because the one
Interactive Link Question in 8.5 carries lettered sub-asks and the gate
splits each into its own row; the footer's count of one was right.

Part C settled all nine Interactive Link Questions as prompts inside their
callouts, none as a graded `selfcheck`. The parent grepped each key against
the raw CNXML outside the solution, and no body sentence fixes any of them:
the arthritis and surgery questions are answered only in the linked videos,
the three arches of the hand are never named in the module, and the 3-D
pelvis question needs the superior and inferior pubic rami, which the body
does not say bound the obturator foramen. The chapter's one table, Table
8.1 on the female and male pelvis, became a `sortbins`, but with the
subpubic angle row left out: Review Question 5 already keys that fact, and
a row keyed by a source Review Question is not asked a second time.
Figures sit inside two callouts (the Runner's Knee imbalance and the
Clubfoot disorder), where the CNXML puts them, and the 8.5 pointer to "the
chapter on bone tissue" links to 6.4. The Part C line that justified that
link was wrong in detail. It said 7.5 had linked the same pointer, but 7.5's
link to 6.4 sits inside a Source note. The decision stood on the External
links rule (a page that exists is linked, not left as plain text), and the
precedent claim was corrected in the parent's notes.

Checkers found 8 defects on lint-clean pages (8.1: 1, 8.2: 3, 8.3: 0, 8.4:
2, 8.5: 2), plus concerns the parent ruled on. The classes: a hint that
named one of the two answers its stem asked for (8.1's second Critical
Thinking item, whose hint pointed to the clavicle fracture paragraph);
accept gaps where the module's own compound form graded wrong ("triquetrum
bone" and "deltoid tuberosity of the humerus" in 8.2, "fibular notch of the
tibia" and "sustentaculum tali of the calcaneus" in 8.4, "apoptosis" and
"programmed cell death" in 8.5); a longdesc that misplaced a leader (8.2's
humerus drawing, where the lesser tubercle sits beside the head, not below
it); a forward leak (8.4's first Critical Thinking model answer printed the
keys of two Review Questions that follow it, fixed by moving the item
after them); a footer that misquoted its own correction (8.5); and a footer
overclaim (8.2). The parent ruled English glosses are not accepted, dropped
the subpubic pair from 8.3's sortbins, corrected the 8.3 pelvis alt (the
female brim dips too, which the parent confirmed against the image), and
kept the pubic-tubercle stem by the 6.3 ruling. Each page's author applied
its own checker's fixes.

The claim pass raised five findings and the parent accepted all five: the
lesser trochanter's fusion ages (8.5), the clavicle forming largely by
intramembranous ossification with a sternal-end secondary center (8.5, which
contradicts 6.4 and settles the chapter 6 clavicle flag), "nine tendons"
against the caption's own "nine muscle tendons" (8.2), "the most commonly
fractured bone" softened to "one of the most" (8.1), and the cuneiforms'
plantar surface (8.4). The parent added a sixth of his own, from the 8.5
checker's concern about the embryo caption: the photograph shows simple
limb buds with no paddles or digit rays, the module's fifth week, and the
photographer's record gives seven weeks of gestational age, so the caption
now reads about five weeks of development, with the gestational age beside
it. The Review distractor "medial condyle" for the femur's muscle
attachment site is true of the gastrocnemius in the book's own 11.6, but on
8.4's definition of a condyle the key stands, so it was ruled not errata and
recorded for the 11.6 run. Nine further suspicions had no evidence and were
not acted on. The verifier gave 17 source verdicts (and four checks of the pages' own alts): 7 held, 5 typos, and 5
rejected (the foot figure's "phalange" labels and group label, and three thin
source alts on the pelvis, ligament, and Q-angle figures). The parent fixed
two 8.2 footer clauses the verifier caught: the Colles figure shows one
fracture in a side view and a palm view, each beside a normal wrist, not
four views of fractures, and the carpal tunnel figure's alt misdescribes a
section of nine tendons and one nerve as "the nerves", which the footer had
omitted.

Three Interactive Link targets are unreachable and stay linked, per the
External links rule: the fractures video and the bunion page redirect to
bones.emedtv.com, whose host does not resolve, and the foot-bones link
fails TLS with a certificate for another name. None is a confirmed 404, so
none was un-linked; each gets a dead-link erratum recording the redirect
and the failure. The blind solve agreed 43/43 with no flags and no
unrecognized or missing answers. It ran before the claim fixes, which touched
only prose, captions, and model answers, and a second emit confirmed no
packet hash had moved. The solver's two notes (the ischium "posteroinferior"
in the body against "posterolateral" in the Chapter Review, and the
glossary's "fourth or fifth week") are recorded as reviewed, not errata.
Errata 1998–2016 (19: 6 claim, 3 unreachable links, 5 alt or artwork, 5
typos).

Lessons folded in: the life-sciences External links rule now says a host
that does not resolve, or fails TLS, is treated like a chain that never
lands, so it stays linked and noted; a `sortbins` row keyed by a source
Review Question is left out; run.md now has the parent grep a Part C
precedent before citing it; and lettered sub-asks count as several coverage
rows, so the baseline floors are read from the gate, not from the run
facts. Two tool gaps were reported. `verify-section` passes a page whose
footer is still the placeholder, which both the 8.2 and 8.4 authors hit.
And a selfcheck model answer can print the key of a later graded item, the
8.4 forward leak. A separate agent measured a lint for that second gap.

## Chapter 9 (October 16–17, 2026)

One wave on the AGENTS.md roster, started on a clean tree after chapter 8
was committed first (4ee3c2c). Seven Opus authors launched together, an
Opus checker per page as its author reported, one Opus claim pass over the
seven pages and the Clerk-written landing page, an Opus alt-errata
verifier, and the blind solve in a fresh Fable subagent with masked pages.
Sonnet clerks did the landing page, the run facts, the pins, the errata
draft, and this history. Authors reported Practice items per page of 10
(9.1), 10 (9.2), 9 (9.3), 12 (9.4), 11 (9.5), 14 (9.6), and 8 (9.7), 74 in
all, 60 of them auto-graded, plus four graded Interactive Link
self-checks in the bodies of 9.4 and 9.6. The chapter's 66 source
exercises (33 Review, 14 Critical Thinking, 19 Interactive Link) all
reached their pages.

Part C settled the nineteen Interactive Link Questions as four graded
`selfcheck`s and fifteen prompts. The four graded ones are fixed by one
artifact each: the rheumatoid-arthritis question by 9.4's Aging box, the
shoulder-movements and lateral-ankle-ligaments questions by 9.6's Chapter
Review sentences, and the femoral-neck-fracture question by a 9.6 body
sentence. The synovial-joint range-of-motion question is fixed by a 9.4
body sentence too, but a source Review Question on the same page grades
the identical question, so it stands as a prompt under each-thing-once.
The chapter's one table, Movements of the Joints in 9.5, became a
four-bin `sortbins` over Pivot, Hinge, Plane, and Ball-and-socket: the
Condyloid and Saddle rows share one Movement cell word for word, so no
item from that cell could be true of exactly one bin, and dropping those
two groups fit the four-bin cap. 9.1's author built a second `sortbins`
from prose alone (structural versus functional classes); its checker
judged it honest and found the same form on seven earlier pages, and the
life-sciences playbook now admits it. The three feature boxes titled only
"Joints" print as "Aging and the Joints" and "Disorders of the Joints"
with no invented topic.

Checkers found 25 defects on lint-clean pages (9.1: 3, 9.2: 4, 9.3: 4,
9.4: 1, 9.5: 5, 9.6: 4, 9.7: 1) and the parent verified each image
finding against the vendored WebP before relaying it. The classes: alt or
`longdesc` clauses that misread the drawing (9.1's femoral head drawn out
of its socket, 9.2's single tooth in panel c, 9.3's epiphysis wider than
the shaft, 9.4's exploded hinge model and arrow counts, 9.5's solid-versus-
faint convention, abduction arrow, and two head-rotation arrows); accept
gaps for the module's own forms ("pivot joint", "facet joints",
"opposition of the thumb", "small movements", "planes of motion",
"embryonic limb bud"); a hint naming the subsection whose title was the
item's key (9.2); a cloze that re-asked a Critical Thinking clause (9.1);
a two-sentence cloze (9.2); and footer clauses that overstated (9.3,
9.5) or gave one false blanket reason for ten Interactive Link prompts
(9.6). Each page's author applied its own checker's fixes. The verifier
later found two page alt defects the checkers had passed (9.2's locator
box sits on the front teeth of both jaws; 9.6's elbow panel c is the left
elbow, not "the same joint"), which the parent applied, and two 9.2
source typos the author had transcribed verbatim.

The claim pass raised six findings and the parent accepted all six: 9.1
gives the manubriosternal joint as a synarthrosis while 9.3 classes it a
symphysis and every symphysis an amphiarthrosis, which touched a source
Review key, so the first sternocostal joint (a synchondrosis) stands in
for it in the body, Summary, model answer, and option, disclosed as a key
deviation in the 7.5 shape; 9.2 assigns the maxillae's adolescent fusion
ages to the frontal bone too, against 7.5's early childhood; 9.4 puts the
ischial bursa under the skin when it lies deep to the gluteus maximus; 9.5
says medial and lateral rotation occur "only" at the shoulder and hip
while 9.6 rotates the femur at the knee; 9.6 says most shoulder
dislocations are inferior when about 95 percent are anterior; and 9.6's
Summary turns the thoracic region's "greatly limited" flexion into
"only rotation". The 9.7 checker added a seventh, the facial bones formed
by endochondral ossification, the same defect as erratum 1958 on 7.5,
corrected the same way. The landing page's objectives lead-in had been
normalized to "After studying this chapter"; the intro module alone
prints "After this chapter", and the parent restored it. Nine suspicions
had no evidence and were not acted on; a Review distractor the module
half-supports ("a narrow fibrous joint" for a syndesmosis) was ruled not
errata.

The blind solve agreed 59 of 60 with one flag, adjudicated for the key:
9.7's "Synovial joints ________" is keyed to the interzone, and the
distractor "are produced by endochondral ossification" rests on a loose
topic sentence the paragraph then narrows. The solver also noticed that
9.5's "panels a–d" pointer for limb flexion covers two neck panels, which
the source's own "a-d" prints; reviewed, not errata. The verifier was
killed by an Opus weekly limit after 9.5 and resumed from its transcript
the next day. Three Interactive Link targets answered badly on the link
check: the childhand radiograph's host returns 500 and stays linked with
a footer clause and an erratum; the gout and hip-replacement pages are
403 bot walls and need nothing. Errata 2017–2053 (37: 7 claim, 1 link, 10 alt or artwork, 19 typo).

Lessons folded in: the life-sciences "Sort into bins" paragraph admits a
prose-built classification sortbins; the author brief wants the reason
per Interactive Link prompt, not a blanket clause; run.md builds the
source map right after the wave so the checkers' coverage and keys gates
read the new pages, tells the pins Clerk the source test is `node:test`,
and has Part C check headline exclusions before it counts a glossary
term toward a thin section's floor. A CNXML element id can repeat across
modules (`fs-id2309987` is a paragraph in m46381 and an exercise in
m46377); the gates key per module, so nothing broke.

## Chapter 10 (October 18, 2026)

One wave on the AGENTS.md roster, started on a clean tree after chapter 9
was committed first (08f6f1d). Nine Opus authors launched together, an Opus
checker per page as its author reported, one Opus claim pass over the nine
pages and the Clerk-written landing page, an Opus alt-errata verifier, and
the blind solve in a fresh Fable subagent with masked pages. Sonnet clerks
did the landing page, the run facts, the pins, the errata draft, and this
history. Authors reported Practice items per page of 8 (10.1), 14 (10.2), 12
(10.3), 16 (10.4), 9 (10.5), 13 (10.6), 9 (10.7), 14 (10.8), and 10 (10.9),
105 in all, 83 of them auto-graded. The chapter's 49 source exercises (3
Interactive Link, 26 Review, 20 Critical Thinking) all reached their pages,
split 4, 8, 10, 3, 6, 6, 4, 4, and 4 across the nine sections. The source map
was built right after the wave so the checkers' gates read the new pages.

Part C settled the three Interactive Link Questions as prompts, none graded:
each is a multi-part question and no module sentence outside a solution
fixes the whole answer (10.2's micromacro question needs the video's own
"junction points" and "double strand of pearls"; its skelmuscfiber question
keys the motor-unit definition that lives in 10.4; 10.3's calciumrole
question asks what T-tubules are, which only 10.2 prints). The footers give
the reason per item, and the 10.2 pair, whose note and exercise differ in
lettering, discloses the difference without a second sentence. The chapter
has no table, so no sortbins is built from one; 10.8's author built a
prose-only one over single-unit and multiunit smooth muscle, and 10.5's
author built another over the three fiber types. The feature boxes titled
only "Muscular System" print as "Disorders of the Muscular System" with no
invented topic, 10.6's Everyday Connection keeps its figure inside the box,
and the two histology-slide boxes carry no question and no item. Two of
Part C's own lines were wrong and the authors caught them: it set the
inorganic phosphate as a Unicode subscript where the playbook keeps the
inline HTML subscript, and it printed a period in the Interactive Link label
the whole corpus prints without one. The parent corrected the first on 10.3
and 10.8 and the run facts for both.

Checkers found 15 defects on lint-clean pages (10.1: 1, 10.2: 2, 10.3: 0,
10.4: 4, 10.5: 1, 10.6: 0, 10.7: 1, 10.8: 2, 10.9: 4), and the parent
checked each image finding against the vendored WebP before relaying it. The
classes: accept gaps for a learner's own correct form ("crossbridge cycle",
"pull apart", "pace-setter", "mesodermal somites", "pump blood",
"bloodstream", the British "fibre"); items that answered or re-asked another
item on the page (10.2's sarcomere recall against the Interactive Link
prompt, 10.2's periosteum cloze above the tendons Critical Thinking item,
10.9's endurance stem above the question it restates, 10.1's cardiac-nuclei
multiple choice, double-keyed by 10.7); alt and `longdesc` clauses that
misread the drawing (10.4's isometric row, 10.4's tetanus plateau, which
spans about 40 to 82 percent rather than the middle third, and 10.8's
second cell behind the contracted one); and a hint naming the two headings
that were its rubric's checkpoints (10.4). A concern on 10.1's micrograph
alt proved right on the parent's crop, several nuclei lie in the white gaps
of panel c, so the clause was fixed on 10.1 and on the same figure's
chapter 4 page. Each page's author applied its own checker's fixes.

The claim pass raised eleven findings and the parent accepted all eleven:
10.1 says all three muscle tissues relax when the actin-binding sites are
re-shielded, which smooth muscle lacks; 10.2 puts the sartorius in the
upper leg; 10.3's cross-bridge caption releases the phosphate twice, calls
NAD⁺ an enzyme, compares aerobic respiration's 36 ATP with four from
glycolysis where the module's net yield is two, says the number of fibers
"does not change" though the book has them die, and a Critical Thinking
answer blames ATP depletion for writer's cramps in a live person; 10.4 holds
isotonic tension constant in a paragraph whose own examples raise and lower
it, and calls a myogram an instrument; 10.6 gives growth hormone's main role
as healing muscle; and 10.9 has the limb muscles develop from general
mesoderm rather than somites. The one true distractor was 10.6's Review
option "Fast fibers have many mitochondria", also true of fast oxidative
fibers, so it is narrowed to "Fast glycolytic fibers" and disclosed as an
options deviation. The landing alt the clerk wrote was wrong on three points
(the racket, the right leg, a sponsor's lettering); the parent had first
described the photo from an 800-pixel view without zooming, and rewrote it
from the 1144-pixel file. Thirteen suspicions had no evidence and were not
acted on, and four author flags (the "contractibility" objective, 10.5's
"anaerobic respiration (glycolysis)", 10.9's "somites fuse", 10.7's "large
percentage" of extracellular calcium) were ruled reviewed, not errata.

The blind solve agreed 83 of 83 with no flags and none unsure; it folded
"intermediate filaments" to the singular and settled 10.8's "lack
myofibrils" option by elimination, a source option and not actionable. The
verifier confirmed ten source alt misdescriptions (1007, 1022, 1003, 1023,
1010a, 1010b, 1006, 1008, 1021, 1029), declined the eleventh that the
author and 10.8's footer had claimed (1028), found two page alt defects the
checkers had passed (the 414 alt on 10.1 and chapter 4, and the end of the
length-tension curve in 1011), and counted twelve source typos, one of them
subsumed by the 10.9 claim correction, so eleven are filed. Both
histology-slide links, cardmuscleMG and smoothmuscMG, redirect to a host
whose certificate has expired, so they stay linked with a footer clause and
an erratum each; the other three external links answered. Errata 2054–2088
(35: 12 claim, 2 link, 10 alt or artwork, 11 typo).

Lessons folded in: `normalizeText` folds the source's "++" to "2+" so a keyed
option printing "calcium (Ca++)" matches the Ca²⁺ the page sets, with a
test beside the other normalizer tests, and run.md §2 says such a notation
fold is a tool change, never a `key` deviation; run.md step 6 now has Part
C quote the HOUSE notation rule (life-sciences "Cases later chapters
settled"), never a sibling book's precedent, and copy a callout heading's
bytes from the exemplar page, since two of its lines were wrong; the
anatomy-physiology playbook's lessons say the footer describes a source
glyph it may not print, because the micro-sign lint reads the footer too;
run.md step 5 has the parent zoom the largest vendored width before
writing the splash alt; and a longdesc written for one chapter's figure is
re-read against the image before a later chapter reuses it, since 4.4's
passed twice with the nuclei-in-gaps error. A CNXML paragraph in m46664 (19.2) contradicts itself
on the source of cardiac calcium; it is noted for that chapter's run.

## Chapter 11 (October 18, 2026)

One wave on the AGENTS.md roster, started on a clean tree after chapter 10
was committed first (4604857). Six Opus authors launched together, one per
section, an Opus checker per page as its author reported, one Opus claim pass
over the six pages, an Opus alt-errata verifier, and the blind solve in a
fresh Fable subagent with masked pages. Sonnet clerks did the landing page,
the run facts, the pins, the errata draft, and this history. Authors reported
Practice items per page of 14 (11.1), 9 (11.2), 14 (11.3), 10 (11.4), 12
(11.5), and 15 (11.6), 74 in all, 61 of them auto-graded. The chapter's 40
source exercises (27 Review, 13 Critical Thinking, 0 Interactive Link) all
reached their pages, split 10, 5, 8, 5, 6, and 6 across the six sections. The
chapter has no Interactive Link notes at all, so each footer says 0 and 0
rather than staying silent. Two modules carry a September 8 upstream row
(11.2's replaced image 1105, whose PDF page shows the old picture, and 11.5's
"rotests", already "rotates" in the CNXML); neither was logged again. The run
facts miscounted one table, giving tbl-ch11_08 four body rows where the CNXML
has six because the PDF splits it across two pages, and the 11.5 author
caught it.

Part C settled the tables before the wave. The six-column attribute tables
(Movement, Target, direction, Prime mover, Origin, Insertion) and the Latin-
roots tables were transcribed only; the grouped tables and the eleven muscle
tables the book prints as images (1125 to 1135) became sortbins whose bins
were the table's own group labels, with the image's full-width group rows
carried into the Markdown as a leading column, the chapter 4 image-table
form. Part C expected five sortbins on 11.5 and four on 11.6. The checkers
removed two of them: 11.5's forearm-movement sortbins, because four of its six
items carried their bin's word (Pronator under Pronation, Supinator under
Supination), and 11.6's gluteal-region sortbins, because Gluteus medius under
the Gluteal group and Psoas major under the Iliopsoas group share a root with
their bin and the bin-word lint, which is word-exact, passes them. Final
sortbins stand at 1, 1, 2, 1, 4, and 3 across the six pages. 11.2's is
prose-built because that module has no comparison table. Four of the five
Review options the run changed are the double-keyed or misspelled kind:
11.1's "a fixator" (the glossary defines a fixator as a synergist that assists
an agonist), 11.2's "muscle name" (the module says attachment appears in a
muscle's name), 11.3's "rotating of the vertebral column" (the erector spinae
"controls ... rotation"), and 11.4's "interior oblique" and "exterior oblique"
(misspellings of the internal and external obliques). Each became an options
deviation with a visible Source note, the key unchanged.

Checkers found 19 defects on lint-clean pages (11.1: 2, 11.2: 2, 11.3: 3,
11.4: 2, 11.5: 7, 11.6: 3). The classes: a Source note that answered the very
item it disclosed (11.1); accept gaps for a learner's own correct form (the
figure's own "Parallel-fusiform", and "opponens pollicis muscle" and "palmaris
longus muscle", on 11.1 and 11.5); footer claims that were untrue or
contradicted themselves (11.2's two, 11.4's floor-of-three claim); longdesc
misreads (11.3's side view is the subject's left, and "clockwise" was false
for the eye-muscle labels; 11.4 misquoted "Anoccoccygeal"); a recall item
double-keyed by the page's own table (11.6's tibialis posterior, replaced by
the calcaneal tendon); the two sortbins giveaways above; a hint that handed
over the next sortbins' bin and two that pointed at group rows the Markdown
tables do not have (11.5); a Critical Thinking model answer that kept the
source's "pelvic girdle" for the pectoral girdle with no disclosure (11.5); a
doubled period; and an image-table typo kept with no disclosure (11.6). The
parent ruled each finding before relaying it, and each author applied its own
checker's fixes.

The claim pass raised 37 findings and the parent accepted 36, each checked
against the cited module sentence. On 11.1: the Summary's fixator
"insertion" (origin), abduction in the "sagittal" plane (coronal), "rector"
(rectus), and the biceps tendons said to connect to the wrong bones. On 11.3:
the corrugator as "prime mover of the eyebrows", the depressor anguli oris
row, the pterygoid "posterior (protracts)", the medial pterygoid's insertion,
the head-mover rows of the tongue and swallowing table, the oblique arrows
in the eye-muscle figure, and "styloid bone". On 11.4: the caption's
"medial", "Supination" for the obliques, the quadratus lumborum origin, the
diaphragm's "ribs 6-12", and the external intercostals' "exhalation". On 11.5:
the pectoral girdle sentence, the latissimus "inserts into", caption (d), the
supraspinatus and infraspinatus cells, pronation "at the hinge of the elbow",
"the supinator is the only one", the anterior forearm origins, the missing
"carpi", the wrist table's directions, the glossary's palmar interossei
"abduct", and the pelvic-girdle Critical Thinking answer. On 11.6: the
gluteus minimus, gracilis, and pectineus rows and glossary entry, the
glossary's "muscle" for the iliotibial tract and plantar aponeurosis, the
sartorius under the quadriceps, the tibialis posterior filed superficial, the
abductor hallucis and plantar interossei cells, and "back of the knee" for the
hamstrings. The one true distractor was 11.6's "soleus" as an option for the
largest muscle in the lower leg, since by volume the soleus is larger; it
became "popliteus" and the source key, gastrocnemius, stands. Rejected as
conventions or not evidenced: the brachioradialis in the "anterior compartment
of the arm", and the claim pass's own suspicion lines.

The blind solve agreed 59 of 61 and flagged 2, both adjudicated with the
source key standing: 11.1's bipennate option D, whose "at the opposite angle"
the module never states, and 11.5's "axial" alone, where the module says both
axial and scapular muscles. None disagreed. The verifier confirmed 14 source
alt defects and declined the rest, confirmed 34 source typos, and found two
page alt defects the checkers had passed (1110's left column does include a
muscle, and 1120 omits the two retinacula), which the parent applied. The
landing page the clerk wrote was checked by the parent, alt verbatim. Chapter
11 has no external links. Errata 2089-2172 (84: 5 options deviations, 36 claim
corrections, 14 source alt defects and 11 artwork typos, 18 text typos of
which 7 are kept as printed).

Lessons folded in: a grouped muscle table is a sortbins only when its group
labels share no root with its member names (Gluteal/gluteus,
Iliopsoas/iliacus, Pronation/pronator), which the checkers caught twice and
the word-exact lint does not; a table image's group rows become a leading
Markdown column headed with the grouping word; a double-keyed or misspelled
source Review option is an options deviation whose erratum number the parent
assigns in the ruling, because the deviation entry cites it and the keys test
fails on a placeholder; verify-section takes page paths, not a directory; the
checker brief's ban on reading ledgers is defeated by a grep over the scratch
directory, so authors' files belong in a subdirectory next run; and the claim
pass found 36 evidenced errors in one chapter, most in the muscle tables'
Movement and direction cells and in the glossary's "muscle" for fascia.

## Chapter 12 (October 20, 2026)

One wave on the AGENTS.md roster, started on a clean tree at 6e49ebb (the
Unit 2 Knowledge Check committed). Five Opus authors launched together, one
per section, an Opus checker per page as its author reported, one Opus claim
pass over the five pages and the landing page, an Opus alt-errata verifier,
and the blind solve in a fresh Fable subagent with masked pages. Sonnet
clerks did the landing page, the run facts (Parts A and B), the pins, the
errata draft, and the footer one-liners. Authors reported Practice items per
page of 13 (12.1), 17 (12.2), 10 (12.3), 13 (12.4), and 10 (12.5), 63 in all,
53 of them auto-graded, plus five graded Interactive Link self-checks in the
bodies. The chapter's 43 source exercises (25 Review, 10 Critical Thinking, 8
Interactive Link) all reached their pages. No module is in the September 8
table. The chapter is the first of Unit 3; the next run is chapter 13.

Part C graded five of the eight Interactive Link Questions (12.1's two, 12.4's
driving-force question, 12.5's two) on module sentences named in the run
facts and left three as prompts (12.2's two, 12.4's leech lab). 12.2's two
pooled items have no in-module note at all, a shape the book had not shown
before: each got an Interactive Link callout built from the pooled item's own
text at the position of the source's exercise set, and the rule is now in the
playbook. Two tables became sortbins (12.1's CNS/PNS structures, 12.2's glial
cells by location); 12.5's neurotransmitter-systems table was transcribed
only because its "Cholinergic" column shares a root with "acetylcholine" and
its cells carry bare Greek letters. The 12.1 author left the tract/nerve row
out of its sortbins because a Review Question keys "nerve"; the 12.2 author
dropped only the two keyed cells and kept Schwann cell, and the parent
confirmed that reading (each cell is its own sorted member).

Part C was wrong three times and the authors said so: it told the authors
"no period after the bold heading", a note that applies to **Interactive
Link** only (titled boxes print `**Homeostatic Imbalances.** *Title.*` and a
Disorders box `**Disorders of the Joints.**`), so 12.2 and 12.5 had to be
sent back; it named 10.4 as the callout exemplar on the strength of a grep
that had matched a footer clause (10.4 has no callouts); and it allowed
"Na+" inside an alt, which the ASCII-ion lint rejects (the authors spelled
the ions out). It also said the PDF prints "Creutzfeldt-Jacob" where it
prints "Creutzfeld-Jacob" like the CNXML. A lint false positive surfaced on
12.5: the ASCII-chemistry rule read "IPSP1" as a formula (I, P, S are
elements) while passing "EPSP1"; the author subscripted all five labels to
get past it, the parent narrowed the lint and had the plain labels restored.

The checkers found 9 defects on lint-clean pages, every one applied by the
page's author: five accept-list gaps (neuro-transmitter, precentral gyri,
neuro-peptide, uni-/multi-polar, glia/neuroglia/cell process, excitable cell
membrane, nongated channel), two hint leaks (12.1's "the Sensation
paragraph" naming a later key; 12.2's first Review hint eliminating two
options), one stem giveaway (12.4's leakage channel "not gated"), one
longdesc side error (12.1's 1205 ganglia leader, confirmed by the parent on
a crop), and one false footer clause (12.5's "all seven keep source order").
The claim pass found six evidenced errors, all accepted: the optic nerve's
smooth-muscle reflex "processed through the hypothalamus" (midbrain
pretectum; §15.4 m46581 repeats it and is to be re-tested when chapter 15
is authored), neurons "in the trillions" (about 86 billion), ependymal
"intracellular" space (intercellular), a myelinated-axon micrograph captioned
"EM × 1,460,000" (a WebScope screenshot at "mag 20X"; the number cannot
belong to the image and is dropped), the thermoreceptor neuron's action
potential starting "from the axon hillock" (the initial segment beside the
endings, by the module's own caption), and "the G protein hydrolyzes ATP"
(GTP). The blind solve agreed on 53 of 53 with no flags. The verifier
confirmed 26 source defects (16 alts, 3 artwork, 7 text) and rejected 21
claims, and found one page fix the checker had passed (1204's occipital
leaders end beside the midline, not at the back). Errata 2173–2204; the six
claim corrections carry decisions entries. The one chapter 12 external-link
flag is a connect timeout on the 12.2 histology-slide redirect, not a 404,
so it stays linked.

Outside the chapter, the session fixed the large-push failure: Homebrew git
links the system libcurl, whose LibreSSL backend corrupts a pack over about
20 MB ("bad record mac"); `http.sslBackend secure-transport` in the repo's
local config pushed a 25 MB test branch in two seconds, and run.md step 8
now says so.

## Chapter 13 (October 21, 2026)

One wave on the AGENTS.md roster, started after chapter 12 was committed
(fbf60ae). Four Opus authors launched together, one per section, an Opus
checker per page as its author reported, one Opus claim pass over the four
pages and the landing page, an Opus alt-errata verifier, and the blind solve
in a fresh Fable subagent with masked pages. Sonnet clerks did the landing
page, the run facts (Parts A and B), the pins, and the errata draft. Authors
reported Practice items per page of 13 (13.1), 16 (13.2), 14 (13.3), and 15
(13.4), 58 in all, 50 of them auto-graded, plus four graded Interactive Link
self-checks in the bodies. The chapter's 40 source exercises (20 Review, 8
Critical Thinking, 12 Interactive Link) all reached their pages. No module
is in the September 8 table. The next run is chapter 14.

Part C graded four of the twelve Interactive Link Questions on module
sentences verified in the raw CNXML (13.2's two basal-nuclei questions,
13.3's circle of Willis and lumbar puncture) and left eight as prompts.
13.1's "whitematter" item is the book's first pooled Interactive Link
Question that asks no question at all and carries a key answering one
nobody asked; it stands as a prompt with a Source note (erratum 2205).
Two tables became sortbins: 13.1's vesicle stages (bins the three primary
vesicles, members the adult structures and ventricles, the posterior
neural-tube row left out) and 13.4's cranial nerves by Sensory, Motor, and
Mixed, with the oculomotor nerve left out because its name prints the bin
word; 13.3's two-row CSF table was transcribed only. 13.3 yielded no
glossary recall item at all — every one of its 34 meanings prints its term,
a root, or a translation — so its recall items are body and summary clozes,
and that is now a playbook rule.

A 2:30 am session reset killed all four checkers and the claim pass at
once; every one resumed from its transcript by `SendMessage` and lost
nothing. The checkers found seven defects on lint-clean pages (13.1 none):
an undisclosed Review-Question reorder and a false footer alt-reason on
13.4; a recall stem printing half its key ("posterior horns" for posterior
columns) and an alt calling a skull-stripped brain "the head" on 13.2; and
on 13.3 an author-written memory-loss MC whose "frontal" distractor 13.2
makes true (prefrontal lobe, short-term memory) — it became a cloze of the
module's own sentence — plus two accept-list gaps. The parent ruled 13.4's
fifth Review Question stem ("not under direct control of the peripheral
nervous system", where the module says the enteric system needs no CNS
input) printed as the source has it with a footer clause (erratum 2206);
the blind solver's one "unsure" was the same item.

The claim pass was the largest yet: 26 evidenced findings, all accepted,
nine of them on 13.4 (plexus levels contradicting the module's own figure,
the axillary nerve "branching" from the radial, the geniculate ganglion in
the glossopharyngeal row, the hypoglossal row's larynx and pharynx,
cranial ganglia "outside the skull", paravertebral ganglia as a set above
the chain, the fibular nerve in the posterior leg, the glossopharyngeal
moving tongue muscles, and "thoracic nerves in no plexus"), nine on 13.2
(the cerebellum caption's "from the cerebellum", the indirect pathway's
"pars compacta", a disinhibition parenthetical that describes reciprocal
inhibition, Area 22 labelled primary auditory cortex in the Brodmann
artwork, a cortex of "one square meter", pontine nuclei in the tegmentum,
tegmentum "from the Latin for floor", and two glossary entries), six on
13.3 (stroke as embolus only, baroreceptors at the base of the common
carotids, the dural infoldings, the basilar artery "dorsal", the
occipital sinus along the occipital lobes, and an inverted caption), and
13.1's myelomeningocele "life expectancy is not reduced". Each page's
author applied its own corrections with Source notes; one cloze (13.4's
paravertebral ganglia) was rebuilt on the corrected sentence and its solve
record remapped. The pass also caught the parent's own splash alt (the
left arm is held out to the side, not behind the back), which the verifier
confirmed; run.md now says to crop each limb before placing it. The
verifier confirmed 19 source defects (6 alts, 4 artwork, 2 captions, 7
text) and rejected 9, among them the "(see also )" empty link, which the
PDF prints as a figure number and is therefore a CNXML gap, not an
erratum; it found one page fix the checker had passed (1307's "seven
areas" over eight colored patches). The blind solve agreed on 50 of 50.
Errata 2205–2251: 25 claim, 6 alt, 4 artwork, 2 caption, 10 text; the
claim corrections carry decisions entries. The chapter's three flagged
external links are bot walls or a redirect loop, not 404s, and stay
linked. The parent also added the two Anatomy and Physiology Knowledge
Check routes to the axe suite, which run.md had asked for as each check
landed.

## Chapter 14 (October 21, 2026)

One wave on the AGENTS.md roster, started after chapter 13 was committed
(609d481). Three Opus authors launched together, one per section, an Opus
checker per page as its author reported, one Opus claim pass over the three
pages and the landing page, an Opus alt-errata verifier, and the blind solve
in a fresh Fable subagent with masked pages. Sonnet clerks did the landing
page, the run facts (Parts A and B), the pins, and the errata draft. Authors
reported Practice items per page of 23 (14.1), 16 (14.2), and 17 (14.3), 56
in all, 50 of them auto-graded, plus five graded Interactive Link
self-checks in the bodies. The chapter's 32 source exercises (15 Review, 6
Critical Thinking, 11 Interactive Link) all reached their pages. Module
m46574 (14.3) is in the September 8 table (the PDF prints "Walter"
Penfield; the pinned text prints Wilder and wins). The next run is chapter
15, the last of Unit 3, and then the Unit 3 Knowledge Check.

Part C graded five of the eleven Interactive Link Questions: 14.1's
cochlea, ossicles, and frequency-coding questions (the last two on figure
captions the page prints, named as such in the footers), 14.2's
prosopagnosia question on the Disorders box's own sentence with the rubric
built as alternatives, and 14.3's corneal reflex on the body sentence; six
stand as prompts. The mechanoreceptor table became a four-bin sortbins
(free nerve endings, tactile, lamellated, and bulbous corpuscles) over the
location and stimulus cells only, since every eponym prints the bin word
"corpuscle" and the hair, muscle, and tendon rows print theirs; the author
dropped one member Part C had listed because it sat inside another row's
cell. The two-image Phineas Gage figure was split into two media figures on
the 4.2 precedent.

Part C was wrong three times, and the authors said so: 1427 is one
micrograph, not the "four panels" Part C inferred from four `LM ×`
credits; "Retinal Disparity" was the in-box figure's `<title>`, which this
book never prints, not a sub-title; and the sortbins member "Dermis, joint
capsules" sorted under two bins. All three are now in run.md.

The checkers found fourteen defects (three on 14.3, four on 14.2, seven on
14.1) — two cross-item leaks, one of them a stem BELOW an item printing its
key, which settled that the forwards-and-backwards rule does not license a
later stem to print an earlier key; a trigeminal sortbins dropped for a
spin-/spino- root giveaway and because a table-less module carries one
prose-built sortbins, not two; five longdesc miscounts and leader
mis-targets on 14.1's figures; and accept gaps (the `-ices` plural, the
hyphenated prefix). The parent's read of a replacement cloze caught a leak
the author's key grep had passed: its clue was answered by a printed label
in the ascending-pathways longdesc. The ASCII-chemistry lint read the
Bookshelf id NBK555891 as a formula; the lint now exempts NBK and PMC ids.

The claim pass found sixteen evidenced errors and the parent accepted all
sixteen, thirteen of them on 14.1 (both oblique muscles rotating the eye
laterally, the inferior rectus paired with the inferior oblique, the
olfactory tract where the nerve is meant, tannins and aspirin as alkaloids,
the capsaicin channel's threshold at body temperature, synapses in the
dorsal root ganglion, and six glossary entries contradicting the body);
the blind solver added a seventeenth (the aqueous humor entry's "anterior
chamber"). The authors applied their own with Source notes; no graded item
re-hashed. The solve agreed on 50 of 50 items with no flags. Errata
2252–2284.

## Chapter 15 (October 21, 2026)

*The Autonomic Nervous System*: four sections (m46582, m46579, m46581,
m46587; intro m46590), run from `docs/briefs/anatomy-physiology/run.md` on
the AGENTS.md roster, straight after chapter 14 in the same day. No module
is in the September 8 table. The chapter has 34 pooled source exercises
(20 Review, 8 Critical Thinking, 6 Interactive Link); the pages carry 56
Practice items, 48 of them auto-graded, and the blind Fable solver agreed
on 47 of 48, with its one flag (15.1's "longest fiber", where the module
calls two fibers long without ranking them) adjudicated for the source key.
Errata 2285–2313: ten claim corrections, one double-keyed Review Question,
four source alts, seven artwork defects, seven text defects. The next run
is chapter 16, then the Unit 3 Knowledge Check after chapter 17.

Part C graded two of the six Interactive Link Questions, both on 15.2: the
orthostatic question on one box sentence, and the pupil-dilation question
on a three-sentence paragraph plus the figure caption — the first time a
paragraph rather than a single sentence fixed an answer, and the rule's
"module text fixes the answer" covers it. The other four stand as prompts
(the liver-glucose half, the hypothalamus–pituitary half, the urethral
sphincter, and the 3-D screen are all in the linked media only). Table
15.1's two-by-two signaling grid was transcribed only; Table 15.2 became a
sortbins on the example DRUGS by overall result, never the drug-type names,
three of which share a root with the bin labels. 15.2's fifth objective
("drugs that affect autonomic function") is not delivered by the module's
body; its group was filled from the Orthostatic Hypotension box's
medication sentences and the gap filed as a text erratum.

Part C was wrong twice and the gates and authors said so: the misspelled
keyed option "intermural" (2285) needed `DISCLOSED_DEVIATIONS` kind `key`,
not `options`, because the keyed option's own text changed (the playbook
sentence now says so); and an earlier erratum's "re-test when chapter 15
is authored" note had to be found by the parent — Part B now greps the
book's errata for the chapter's module ids. The checkers found nine
defects on lint-clean pages: a double-keyed asthma item on 15.4 (the
module's own table makes anticholinergics bronchodilators too; distractor
replaced, 2286), a 1512 longdesc with the left chain's direction wrong, a
hint that printed "Hypotension" above a blank keyed hypertension, a hint
clause that left only the one parasympathetic ganglion among the options,
an author MC that re-asked the Review Question directly below it, a 1511
longdesc with the lilac arc in the wrong ring, a missed second solid line
in 1502 row (c), and two false footer sentences.

The claim pass found eight, all accepted: "mesenteric plexus" for the
myenteric plexus (the book's own 15.2 and 23.1), the lesser splanchnic
nerve routed to the inferior mesenteric ganglion against the module's own
figure, "Adrenalin is no longer sold" (the FDA label is current),
proprioceptors as the orthostatic trigger (13.3 names the carotid
baroreceptors), the Latin root "effere", cardiac accelerator and vasomotor
nerves called preganglionic (19.4 and 15.1's own ACh rule), β-receptors
"associated with vasoconstriction" (20.4), and phenylephrine dilating
bronchioles. Two consequences worth remembering: a corrected sentence can
orphan a hint — the asthma item's hint pointed at the phenylephrine
sentence and was re-pointed at its Source note — and **a corrected term
cannot be an author item's key**: the re-keyed "myenteric plexus" recall
item failed `verify:source-keys` (not a phrase the module prints) and was
replaced by a body cloze, re-solved alone in a fresh Fable agent. The
alt-errata verifier confirmed 11 of 19 claims (1508's "cervical vertebra"
and "ciliary ganglion of prevertebral ganglia", 1507's two "dorsal root
ganglion" labels on the autonomic ganglion, 1510's "Oculomotor cortex
(includes Eddinger–Westphal nucleus)", 1503's "Super salivatory nucleus",
1502's gray-ramus leader and "spinal ganglion", 1513's one-eye alt). No
429 this run; authors ran 204–254k tokens over three rounds, checkers
142–165k, the claim pass 181k, the verifier 142k, the solver 114k plus 63k
for the one-item re-solve, the Clerks 49–219k.

## Chapter 16 (October 24, 2026)

*The Neurological Exam*: five sections (m46594, m46650, m46607, m46640,
m46604; intro m46593), run from `docs/briefs/anatomy-physiology/run.md` on
the AGENTS.md roster, three days after chapter 15. No module is in the
September 8 table, and the chapter has no tables, footnotes, subfigures,
or References sections. It has 43 pooled source exercises (25 Review, 10
Critical Thinking, 8 Interactive Link); the pages carry 76 Practice items
(16, 15, 15, 15, 15), 66 of them auto-graded, and the blind Fable solver
agreed on all 66 with none flagged and none unsure, the first clean solve
of the book. Errata 2314–2342: three Review Question rulings (2314–2316),
eight claim corrections, six source alts, four artwork defects, six
one-word typos, one terminology slip, one sentence fragment, and twelve
"Reviewed and not errata" lines. The next run is chapter 17, then the
Unit 3 Knowledge Check.

Part C graded two of the eight Interactive Link Questions, both on 16.2:
the three-word-recall question, fixed by two episodic-memory sentences,
and the right-handedness question, fixed by the Everyday Connection box's
paragraph. The other six stand as prompts, among them a half-fixed one
(two-point discrimination) and one the dermatome figure's T10 label
almost fixes; Part C ruled that a figure label alone is not module text.
There are no table sortbins, and one prose-built sortbins on 16.4, upper
versus lower motor neuron signs, from which the checker removed one
two-way item. Two source Review stems on 16.4 were defective: the
jaw-jerk reflex asked "for the vestibulocochlear nerve", and "somatic and
visceral senses" keyed to the ventral root. Both were corrected in place
with Source notes, a new handling class: no `DISCLOSED_DEVIATIONS` kind
exists for a stem, so the ruling reserves the erratum (2314, 2315) and
the decisions entry carries the change.

Part C was overruled once, by the claim pass. 16.5's Review key
"processing visual information" (cannot be attributed to the cerebellum)
was ruled sound in Part C and again after the checker contested it; but
the module's own sentence says visual-cortex information "is part of the
processing that occurs in the cerebrocerebellum", so the keyed option
became "primary visual perception" (kind `key`, erratum 2316). A parent
ruling on a key is provisional until the claim pass has read the module.
Two process slips were caught and fixed in the kit: the run.md
`grep 'Anatomy'` errata extract was too narrow, and the parent's splash
alt ran 817 characters against the 600 cap.

The checkers found 15 defects on lint-clean pages: a hint printing a word
of a multi-word key ("trigeminal"), a hint pointing at the wrong sentence
ordinal, three missing synonym, British, plural, or hyphen accept sets, a
module-equated synonym ("procedural memory is motor memory"), a movable
"language" leak that had been left disclosed instead of reordered, an
example-blank cloze (stroke, tumor, trauma), a recall stem translating
its key's prefix (hyperflexia), a two-way sortbins item, and four
figure-reading errors (1613's orange lobe position, 1605's four lines
rather than five, 1604's one auditory leader rather than two crossing
Wernicke's oval, and a 1613 hint steer). The author accept list now gains
British spelling and the module-equated synonym.

The claim pass raised 10 findings and the parent accepted 9: Brodmann's
century; areas 41 and 42, not 22, for primary auditory cortex (twice);
lobotomy, not lobectomy; the abducens nucleus in the pons; internuclear
ophthalmoplegia defined backwards (body, glossary, and the author's
recall item all rewritten); the submandibular, not pterygopalatine,
ganglion for the salivary glands; the head of the ulna at the wrist; and
pronator drift positive, not negative. The tenth, antibiotics as "not a
cause" of ataxia, is a module-scope item with a metronidazole aside, and
went to "Reviewed and not errata".

The alt-errata verifier confirmed 18 of 31 claims, ruled 10 not errata,
and left 3 to the rulings: 6 source alts (including the splash alt's
"dentist" for the caption's air force nurse), 4 artwork defects (1603's
"cytotechtonic" and "Area 22 Primary auditory cortex", the latter
repeating 2223 and 2224 in a new module; 1613's "Midsaggital"; 1614's
"Optic nerve" leader on the chiasm), and 8 text defects. Authors ran
198–217k tokens in the first round plus two or three fix rounds (final
203–232k), checkers 141–186k, the claim pass 191k, the verifier 149k, the
solver 125k, and the Clerks 46–236k (run-facts 236k, landing 50k, pins
46k); the errata drafter ran 197k.

## Chapter 17 (October 24, 2026)

*The Endocrine System*: eleven sections (m46656, m46667, m46699, m46700,
m46687, m46684, m46693, m46670, m46685, m46680, m46658; intro m46682),
run from `docs/briefs/anatomy-physiology/run.md` on the AGENTS.md roster
the same day chapter 16 closed, with eleven Opus authors launched
together, the largest wave of the book. No module is in the September 8
table; there are no References sections and no cross-module links, and
17.11 is the one module with no glossary. It has 60 pooled source
exercises (32 Review, 23 Critical Thinking, 5 Interactive Link), 19
vendored images (1800–1823, five numbers absent from the module set), and
8 tables; the pages carry 117 Practice items (9, 16, 14, 15, 10, 12, 8,
8, 8, 9, 8), 94 of them auto-graded, and the blind Fable solver agreed on
93 with one flagged, none disagreeing, and none unsure. Errata 2343–2379:
two ruled exercises (2343, 2344), seven claim corrections, one internal
inconsistency with a Source note only, three artwork defects, thirteen
source alts, and eleven one-word text defects. The next run is the Unit 3
Knowledge Check (chapters 12–17), then chapter 18.

Part C graded two of the five Interactive Link Questions, 17.3's
roleofhypo (on the TSH sentence) and 17.6's adrenalglands (on the
cortisol-catabolism paragraph), and made two prompts: 17.1's cAMP, whose
answer is in 17.2 and not in its own module, and 17.7's "turning on the
lights". 17.9's pancreas1 is a prompt with a Source note and erratum
2343, because the printed key "Insulin is overproduced." names the
compensatory response where the module says the cells become resistant.
Table sortbins were ruled for 17.1 (endocrine against nervous, two rows
out as substrings), 17.3 (lobes), 17.6 (cortex and medulla, the cort-
row out), 17.8 (gland bins), and 17.10 (four organ bins of sixteen
rows); 17.2's recap table is transcribe-only with an optional prose-built
hormone-class sortbins; 17.9 was the author's call; and 17.11 has a
prose-built germ-layer sortbins with the anterior pituitary out because a
Review Question keys it. The notation is T₃/T₄, IP₃, Ca²⁺, I⁻ for the
source's en-dash iodide, vitamin D₃, and the 17.2 MathML amine group set
as the text –NH₃⁺ beside –COOH. The chapter has a Career Connection
(Endocrinologist), a Disorders of the Endocrine System heading with an
italic topic, and three University of Michigan histology-slide boxes set
as Interactive Link callouts.

Part C got several things wrong, and the authors caught them. It listed
17.8's "athletes.Commonly" and "mass.The" as missing spaces, but those
were paragraph breaks in the drafter's stripped dump; the author found
the real one, "FSH.During". It called 1811 "two-part" from Part B, and
the author read the image and found three panels. It told 17.3 to drop
every hormone a Review Question keys; the author kept ADH, whose question
keys its role and not its lobe, and the parent accepted the narrower
reading. It decided a 17.8 gland sortbins that the author showed could
not be built, since every row overlaps another row or the body, and a
17.9 sortbins the author declined for the same reason. A 17.10 checker
also read run-facts-B.md, which is not its input; checker.md now forbids
it.

The eleven checkers accepted 13 defects and raised about 20 concerns.
They added accept lists (British spellings and module-equated synonyms:
"parathyroid hormone deficiency", "neuroendocrine tissue", "osseous
tissue", "epithalamus", "responsiveness", "FSH and LH"); fixed hints that
described a paragraph's content or pointed by position at the subsection
titled with the key (17.7, 17.3, 17.11, and 17.6's paragraph count); and
removed a root giveaway in a sortbins (17.10, Gastrin under
Gastrointestinal tract). They moved self-answering and leaking neighbours
(17.11's epinephrine item; 17.4's "all of the above" Review Question,
moved to lead its group; 17.3's Review Question, moved ahead of the
sortbins that steered it; 17.5's self-check, moved across a group
heading), replaced an example-blank cloze (17.8, estrone to LH), and
rebuilt an ambiguous summary cloze as a body cloze (17.2, cholesterol).
They also caught longdesc errors against the image (17.5's 1817 cycle
direction, 17.2's 1804 arrows, 17.9's 1820 duct arrows, 17.4's artery
forks) and a 17.1 footer that misstated which labels a source alt omits.
One finding was wrong: 17.3's "head faces right" on 1808, where the head
faces left, as the parent confirmed from the image. Two source Review
Questions were ruled. 17.8's "The gonads produce what class of hormones?"
is double-keyed by the module's own "peptide hormone inhibin", so the
options deviate, with the distractor replaced by "glycoprotein hormones"
(erratum 2344). 17.8's FSH–inhibin question and 17.3's ADH question have
distractors true only through other chapters or indirectly; the keys
stand, filed as Reviewed and not errata.

The claim pass read about 302 claims and raised 9 findings and 13
suspicions. The parent accepted F1 (17.2's table-image cell "carboxyl
group is replaced with a benzene ring", where the module's own amine
paragraph says removed), F3 (prolactin Peptide to Protein in the 17.2 and
17.3 tables), F5 (17.6's "three major functions" above a five-item list),
F6 (17.6's Cushing's pituitary tumor "secretes cortisol or ACTH" to
ACTH, per 26.5), F7 (17.9's liver and brain cells "do not have insulin
receptors", dropped on 17.2's target-cell definition and the module's own
liver sentences), F8 (17.9 somatostatin Protein to Peptide), and F9
(17.10's model answer "because the immune system is already developed",
dropped per 21.1). F2, oxytocin's Asp and Glu for Asn and Gln on 1802, is
an artwork erratum with longdesc marks, and F4, 17.3's "seven hormones"
against the module's own six, is a Source note with the text kept, filed
as an internal inconsistency. The pass also caught the parent's landing
alt: "both arms" became one visible arm, and "pond" became "still water".
The fix wave was killed mid-task by the weekly Opus limit; all five
authors resumed by SendMessage after the reset and lost nothing, because
no edit had landed.

The keys gate failed the two graded Interactive Link self-checks as
"diverges": a one-word source solution padded into a sentence has few
solution words. It was folded into the tool (SHORT_SOLUTION_WORDS = 4,
with the status reworded when the solution is carried whole) and a test,
and it is not a deviation. The one flagged solver item was 17.4's "all of
the above", where the solver agreed with the key and noted that option a
is true; adjudicated, the key stands. Author results merged 119 items (1
rebuilt), the solve merged 94, prune found 0, and provenance found 0
low-confidence.

The alt-errata verifier checked 59 distinct claims (36 confirmed, 10
rejected, 13 not errata) and found that 1807's PINNED image prints the
nucleus labels reversed where the printed book has them right, an
artwork erratum of the pinned media. The errata block is 37 entries with
nine decisions entries: 2 ruled exercises (2343, 2344), 7 claim
corrections (2348, 2349, 2367, 2368, 2373, 2374, 2378), 1 internal
inconsistency with a Source note only (2354), 3 artwork (2351, 2356,
2369), 13 source alts, and 11 one-word text defects. The claim-pass
ledger row carries 2348–2349, 2354, 2367–2368, 2373–2374, and 2378.
`check:external-links` finds no dead link on a chapter 17 page. Authors
ran 134–257k tokens (first round 134–247k, plus two or three fix
rounds), checkers 108–178k, the claim pass 210k, the verifier 175k, the
errata drafter 225k, the solver 144k, and the Clerks 47–190k (run facts
190k).

## Chapter 18 (October 25, 2026)

*The Cardiovascular System: Blood*, the first chapter of Unit 4, *Fluids
and Transport*: six sections (m46710, m46691, m46707, m46701, m46705,
m46708; intro m46703), prepped the evening of October 24 and run the next
day from `docs/briefs/anatomy-physiology/run.md`, with six Opus authors
launched together, six Opus checkers, one Opus claim pass, one Opus
alt-errata verifier, a fresh Fable blind solver, and Sonnet Clerks for the
landing page, run facts, pins, errata draft, and this entry. It has 39
source exercises (22 Review, 13 Critical Thinking, 4 Interactive Link),
every Review Question four-option, and 17 vendored images (1900–1916),
three of them table images (1915, 1914, 1913) and one (1916) inside an
Interactive Link callout; 18.6 carries the chapter's only References
list. The pages carry 72 Practice items (13, 10, 10, 16, 10, 13), 59 of
them auto-graded and 13 self-checks, and the blind solver agreed on all
59, flagging and contradicting none. Errata 2380–2423 (44 entries): four
parent rulings, twelve claim corrections, five source alts, three
artwork defects, two captions, and eighteen one-word or typographic text
defects. Derek asked this session to commit after every run, and this run
is committed. The next run is the Unit 3 Knowledge Check (chapters
12–17), then chapter 19.

Part C graded none of the four Interactive Link Questions, and each
prompts only. 18.1's key lists blood-gas measurements for a glucose
question (a Source note, erratum 2380), and its `openstax.org/l/normallevels`
link redirects to an NBME PDF that returns 404, so the link is un-linked
in the life-sciences form (2381). 18.2's key names stroke and embolism,
which the module never mentions; 18.4's is a cell count on the linked
slides; and 18.5's pooled item is a statement with no question, whose key
answers an unasked one (a Source note, 2382). An 18.3 Review Question
distractor, "myeoblasts", became "myeloblasts" as an `options` deviation
(2383). The three table images take the rule-4 form (bold title, a
Markdown table from the image, and a `mediafigure` whose longdesc
transcribes the rows), while 18.5's clotting-factors table and 18.6's
ABO and Rh percentage table are transcribed only. Sortbins were ruled
for 18.3 from the 1914 table (erythrocytes, leukocytes, platelets) and
18.6 from the 1913 chart (A, B, AB, O); 18.4 has a prose-built granular
and agranular one, 18.5 a prose-built extrinsic, intrinsic, and common
pathway one, and 18.1 a prose-built one over the three Functions of Blood
subsections, the author's choice. The notation is Unicode blood types and
Rh (A⁺ through O⁻, Rh⁺, Rh⁻, the first corpus use of the superscript
forms), Fe²⁺ and Fe³⁺, Ca²⁺, O₂ and CO₂, B₁₂, the upright micro sign for
the source's italic mu in µL, and mm Hg with the space. One key ruling
came before the wave: 18.4's allergy item keyed basophils stands, since
the module ties basophils to histamine and allergies and eosinophils are
not an option, and the solver agreed.

Part C got four things wrong. Its 18.6 sortbins members printed their own
bin letter ("Erythrocyte antigens: A only" under A); the author declined
the item with evidence, the parent re-ruled a letter-free member set,
only three of six survived the key check, and the author replaced the
sortbins with one multiple choice built from the chart's antibody row.
The bin-word lint had skipped tokens of three characters or fewer, so it
now reads a one-token bin label whole (`tools/lint/lints.mjs`, with a
test). Part C also suggested the member "lifespan of approximately 120
days" for 18.3, which falsified Review Question 1's "4 days" distractor;
the checker caught it and it was removed. It called 1907 "micrographs"
from its stem, and the author set `kind="diagram"` from the image, since
it is a drawing. And its PO₂ ruling would have printed "PO₂ or PO₂" where
the source contrasts two notations in one sentence, so the 18.3 author
kept P<sub>O₂</sub> beside PO₂.

The checkers' defects were few and small: accept lists (thymus gland,
granulocyte CSFs, carbamino-haemoglobin, blood typing, and body, B cells,
and plasma cells for the anti-Rh cloze); a coagulation cloze passable by
retyping its stem, rebuilt as a body cloze; a hint that named a rubric
checkpoint and one that named a paragraph by the key's word; the 18.4
Interactive Link text "normal blood smears", which answered its own
prompt; and a prothrombinase sortbins member that asked Review Question
2's fact. They also found two alt readings (1909's bound-platelets leader
ends on an arrow, and 1905's globin arrow returns to the marrow only) and
the 1914 alt's "under" wording, all confirmed by the authors on crops.
18.1 and 18.3 had no defects.

The claim pass raised eleven findings, all accepted and applied with
Source notes, footer clauses, and decisions entries. 18.1's globulins
"1.0–1.5 g/dL" became 2.0–3.5, the module's own albumin figures. 18.3
took six: erythrocytes as "25 percent of the body's cells" became more
than 80 percent (Sender, Fuchs, and Milo 2016); the kidneys "filter 180
liters of blood ... 20 percent of the total resting volume" became 180
liters of plasma and one-fifth of resting cardiac output (section 25.3);
hephaestin became a membrane ferroxidase for iron egress and not a plasma
protein for uptake (Vulpe 1999); "iron-containing paints" became
lead-containing; aplastic anemia became usually acquired and
immune-mediated, a failure of hematopoietic stem cells (Young 2018); and
the biliverdin glossary lost "in the liver". 18.4's platelet count
"150,000–160,000 per µL" became the 18.3 table's 150,000–500,000, and
the thrombocytopenia glossary lost "(hemophilia)". 18.5's "antihemolytic"
became "antihemophilic" factors A, B, and C in the table and the
paragraph, and vitamin K left the list of clotting factors. A twelfth
followed the verifier: 18.2's glossary "pluripotent" hematopoietic stem
cell became multipotent, matching the module's own hierarchy and figure
label. The landing page's objective 7, "AB and Rh blood groups", was
corrected to "ABO" by the parent with a footer clause. Two internal
inconsistencies stand as printed with footer clauses and errata: 18.1
Review Question 1's keyed "slightly more viscous" against the module's
"five times", and 18.5's lost-word "has both circular layers" sentence.
18.6's placeholder "(Seek more content for additional information on
immunity.)" became a plain reference to the lymphatic and immune system
chapter. Nineteen suspicions were not acted on; the drafter lists the
solver's and claim pass's reviewed-not-errata points (ABO hemolytic
disease as a distractor, the eosinophil "antihistamine molecules", the
1800-cell cutoff that the 18.3 table does print, and table row XII
"activates plasmin").

The verifier read 55 claims: 29 confirmed, 4 ruled, 21 not errata, and 1
rejected. The confirmed source alts, all already rewritten on the pages,
are the splash 1900, which omits the platelet; 1902 "hemotopoietic";
1905 "hemopoeisis"; 1910 "Rh+ antibodies" for Rh⁺ fetal cells; and 1912
"three red blood cells" for a typing card. The confirmed artwork and
caption defects are in print: 1915 prints "Platelets <1 percent" twice,
1905's step 6 says heme is recycled where the body calls it waste,
1913's "O is the universal donor" has no Rh sign, 1904's caption (b)
describes cell counts where panel (b) draws heme, and 1912's
"anti-seras". The solver agreed on all 59 items and noted the viscosity
option, the undefined "MT", and row XII's "activates plasmin" in its
notes.

The ledger merged 72 author records and 59 solve records, pruned none,
and found 0 low-confidence provenance. The claim-pass ledger row carries
2386, 2390, 2394–2399, 2408–2409, 2411–2412. The build is green at
5860 of 20000 files and 551.1 MiB; the keys gate baseline rose from 5906
to 5972 and the coverage floor from 3484 to 3523 (`baseline:update`).
Authors ran 181–229k tokens over up to four rounds, checkers 147–168k,
the claim pass 192k, the verifier 201k, the solver 135k, and the Clerks
47–198k.

## Chapter 19 (October 25, 2026)

*The Cardiovascular System: The Heart*, the second chapter of Unit 4,
*Fluids and Transport*: five sections (m46676, m46664, m46661, m46672,
m46673; intro m46679), run the same day as chapter 18 from
`docs/briefs/anatomy-physiology/run.md`, with five Opus authors launched
together, five Opus checkers, one Opus claim pass, one Opus alt-errata
verifier, a fresh Fable blind solver, and Sonnet Clerks for the landing
page, run facts, pins, errata draft, and this entry. It has 37 source
exercises (25 Review, 11 Critical Thinking, 1 Interactive Link), every
Review Question four-option, and 36 vendored images (2000–2037, with no
2015 and no 2034), one of them a table image (2035) and two of them
flowcharts (2031, 2036); 19.4 carries the chapter's only References list
and four source tables. The pages carry 85 Practice items (21, 18, 13,
23, 10), 74 of them auto-graded and 11 self-checks, and the blind solver
agreed on 73 and flagged 1. Errata 2424–2477 (54 entries): 19 claim
corrections, 2 internal inconsistencies kept as printed, 3 parent
rulings, 11 alt and artwork defects, and 19 one-word or typographic text
defects. The run is committed (Derek: commit after every run). The
Unit 3 Knowledge Check (chapters 12–17) is still pending, because Derek
asked for the next chapter first.

Part C graded none of the chapter's Interactive Link Questions. 19.1's
one question, the heartvalve note's why the chordae tendineae matter more
for the atrioventricular valves, prompts only: its printed key rests on a
pressure-gradient comparison that the module states only inside the
solutions. The six other interactive notes ask nothing and became plain
Interactive Link callouts; the parent curled every redirect, and the
cardiotech link to the Bureau of Labor Statistics answered 403, a bot
wall and not a dead link, so it stays linked. Three source keys were
ruled before the wave, with their errata numbers reserved: 19.5's Review
Question keyed "cardiogenic tubes", a name the module never uses, became
"endocardial tubes", the module's own sentence and glossary term (kind
`key`, 2424); 19.3's third Review Question was double-keyed, since the
first heart sound is made during ventricular systole as well, and the
distractor was replaced (an `options` deviation, 2425, found by the 19.3
checker); and 19.2's first Review Question, keyed "only cardiac muscle
has gap junctions", contradicted section 10.8's single-unit smooth
muscle, so it was re-keyed to the module's autorhythmicity sentence (kind
`key`, 2426, found by the 19.2 checker). The two heart-rate tables
(factors increasing and decreasing heart rate and force of contraction)
yield one sortbins, Raises and Lowers, with the calcium rows left out
because a Review Question keys Ca²⁺; the two cardiac-response tables are
transcribed only, since their last two rows repeat across both columns;
and 2035, a table image, takes the rule-4 form, transcribed only and not
a sortbins, since hypoxia and calcium sit in more than one cell. The
notation is Unicode throughout (Ca²⁺, T₃ and T₄, S₁ and S₂, an en dash
for the minus sign in millivolt values normalized to the paragraph's
other values), "Disorders of the Heart" headings copied from the
exemplar pages, and a plain "Diseases of the Heart" heading for the
myocardial infarction box.

Part C left four things for the wave to settle. It called 2008 one panel
where the source alt describes three, which the verifier confirmed
(2436). Its sortbins sketch for 19.3 was cut by the checker, who showed
that Figure 19.28 puts the T wave wholly inside the ventricular systole
bar, so the T wave member (and the QRS member with it) was dropped. A
reblank of the 19.3 action-potential cloze to "ventricles" was rejected by
the parent, since six stems print that word, and the author replaced the
item with a tricuspid cloze. And the run facts welcomed a numeric
cardiac-output fill-in that the brief and the life-sciences playbook
forbid, so the 19.4 author wrote the calculation as multiple choice.

The checkers found 17 defects and 22 concerns, the five reports
together. 19.1 had four defects: Figure 19.3's longdesc said the lung
capillaries shade red to blue where the drawing runs blue on the
pulmonary-artery side and red on the vein side, the reverse and the
section's teaching point; the fossa ovalis leader and the forked arrow
of panel (d) of the congenital-defects figure were misdescribed (the
verifier later ruled the artwork itself correct and the longdesc the only
fault); and "marginal artery" was graded wrong though Figure 19.6 prints
it. 19.2 had six: the first Review Question's key (2426), the third's
double key (the glossary says the QRS complex includes the atria's
repolarization, so "QRS complex" is supportable; the parent kept key D,
"none of the above", as the source's intended trap), two accept lists
(pacemaker for the SA node, skeleton of the heart), a hint printing
"junction", and a footer count of Critical Thinking placements that was
false. 19.3 had two: the double-keyed third Review Question and the T
wave sortbins member. 19.4 had three: the baroreceptor multiple choice
named no baroreceptor, so the atrial reflex answered it equally; the
glucagon cloze's stem settled four sortbins members, and the sortbins was
re-cut; and "ventricular filling time" was graded wrong. 19.5 had two:
the author's first two multiple choices re-asked one sentence, and the
second's options answered the first, and the third Review Question's hint
restated its key's glossary definition. All were accepted and fixed in a
round. The author of 19.5 declined the five-region sortbins with
evidence, since five bins exceed the form's cap of four.

The claim pass raised 21 findings and 28 suspicions, and 19 findings were
applied with Source notes, footer clauses, and decisions entries. 19.1
took seven: the yearly volume of blood (10,000,000 liters, against the
paragraph's own 14,000 liters a day) became about 2.75 million liters,
the moderator band's "inferior papillary muscle" became the anterior one,
the great cardiac vein no longer receives the small cardiac vein, the
epicardial arteries stay on the surface of the heart, aspirin prevents
and does not break up clots, rheumatic fever and scarlet fever are no
longer one disease, and the papillary muscles no longer "control" the
valves. 19.2 took four (the calcium stores, the bradycardia threshold, the
first-degree block wording, and the total conduction time), 19.3 one (the dicrotic notch and the isovolumic
relaxation wording), 19.4 six (the adrenal cortex named where the module
elsewhere says medulla, the carotid bodies, the ligand-gated channel
wording, "contractility impacts EDV", the 19.5 L/min multiple, and
digitalis), and 19.5 one (the heart bulge's surface). F7 and F18 stand as
printed with footer clauses and errata (2442, 2463). F7 found that
19.2's "Neither smooth nor skeletal muscle can do this" is contradicted by
section 10.8's pacesetter cells, but it could not be applied: the
corrected sentence would have falsified the only true option of 19.2's
first Review Question, whose key the parent had just moved to that very
sentence, leaving the item with no answer. F18 found that the factor
tables' one-directional sodium rows contradict the text's "both
hyponatremia and hypernatremia", and the tables are kept as printed
because the sortbins members and the transcription both read them. The
parent also reworded the landing alt (dropping "seen from the front", the
colour peach, no vessel names) and rejected nothing from the claim pass.

The solver (Fable, 160k tokens) agreed on 73 of the 74 graded items and
flagged one: 19.2's third Review Question, where "QRS complex" is also
defensible. The parent adjudicated against m46664: the body says atrial
repolarization "occurs during the QRS complex" and is masked by it, which
is what the keyed option states, so the source key stands and B is the
source's intended trap; the glossary's looser wording is recorded as
Reviewed-not-errata. The solver also noted that the Source notes under
19.2's and 19.5's re-keyed items name the corrected key (the chapter 16
precedent, kept), and that 19.1's Summary generalizes the cardiac veins
as parallel to the small cardiac arteries.

The verifier read 58 claims: 31 confirmed, 3 rejected, and 24 not errata.
The rejections are the Bayes Business School (renamed in 2021, current and
correct), a 19.2 papillary-muscle reading (a right-ventricle name, not a
conflict), and 19.3's semilunar openings "in the atrioventricular septum"
(the book's own definition puts all four valve openings there). The
confirmed items became the chapter's alt, artwork, and text errata, among
them the splash figure's "photo" for an artist's conception (2427), the
CPR and internal-structures alts that describe panels the drawings lack
(2435, 2436), "arteriosus" and lower-case "fallot" (2437), view-from-above
alts called "anterior view" (2438), the electrocardiogram caption's QRS
and ST intervals (2448), and "Bachman's bundle" in the artwork (2447).
After the verifier the parent amended 19.4: the stale cross-reference
that sent the reader to the heart-rate tables for preload, contractility,
and afterload now points at the stroke-volume and cardiac-output figures
(2474, 2475), and the footer gained clauses for what stands as printed:
the stroke-volume table image's factor list under lowered preload (2468),
the atria in both cardiac-response tables (2476), and the Broken Heart
Syndrome box's "critical circulation" (2472). 19.1's footer also gained
the fallot capitalization (2437), and the 2032 label was recorded (2467).

Lessons written to the playbook and `run.md`: a claim correction that
would falsify a source item's only true option is not applied, and the
sentence stands with a footer clause and an internal-inconsistency
erratum (the 18.1 viscosity shape), with Part C grepping the sibling
chapter a Part B note names before ruling a key "stands"; a Source note
under a re-keyed multiple choice names the corrected key, and a run that
wants it hidden moves the naming clause to the footer; and a checker fix
that re-blanks a cloze is read like a new item (19.3).

The ledger merged 85 author records and 74 solve records and found 0
low-confidence provenance. The claim-pass ledger row for the chapter is
filled, 22 decisions entries were appended, and `baseline:update` raised
the keys gate baseline and the coverage floor. Authors ran 184–300k
tokens, checkers 111–221k, the claim pass 219k, the verifier 257k, the
solver 160k, and the Clerks 46–289k.

## Chapter 22 (October 27, 2026)

*The Respiratory System*, the first chapter of Unit 5, *Energy, Maintenance,
and Environmental Exchange*: seven sections (m46548, m46551, m46549, m46521,
m46545, m46524, m46518; intro m46523), run the day after chapters 20 and 21
from `docs/briefs/anatomy-physiology/run.md`, with seven Opus authors
launched together, seven Opus checkers, one Opus claim pass, one Opus
alt-errata verifier, a fresh Fable blind solver, and Sonnet Clerks for the
landing page, run facts, pins, errata draft, and this entry. It has 31
vendored images (2300–2330). The pages carry 86 graded items solved blind. Errata 2579–2624. The run is
committed at close-out (Derek: commit after every run).

Six keys and options were ruled across the run, their numbers reserved as
each arose. 22.2's pulmonary-circuit item was keyed "pulmonary" against the
source's "respiratory" (2579; the solver flagged it, and the key stands).
22.5's chloride-shift item was re-keyed (2580) and its option B replaced
(2581), one deviation entry naming both. 22.4's ventilation-perfusion item was
re-keyed to "The pulmonary arterioles constrict." (2582) with option D
replaced (2583), again one entry. The blind solve overturned a parent key
ruling: 22.1's bronchial-tree item, which the parent's Part C ruling had
left keyed "alveoli", was re-keyed "respiratory bronchioles" on the module's
own glossary and body (2584); the solver's answer then agreed with the new
key. Part C was wrong in four small places that the authors caught: the
epiglottis is among 2307's labels, 2311 is a drawing, an alt cannot spell
P1V1 in ASCII (the lint wants P₁V₁), and the catalyst label CA sits over the
reaction arrow, not under it.

The solve answered 86 graded items, 85 agreed, one flag was adjudicated (the
22.2 key stands), and one disagreement overturned the 22.1 ruling above. The
claim pass found 10 findings over about 320 claims, 9 applied and 1 kept as
printed: the alveolar duct leads from the respiratory bronchiole, and the
respiratory zone begins beyond the terminal bronchioles (22.1 F1, F2); the
vomer is one bone (F3); the palatine tonsils lie in the lateral oropharynx
(F4); the glottis excludes the vestibular folds (F5); a 22.3 passage that
called negative feedback positive (F6); the 22.4 summary and critical-thinking
answer put the constriction in the pulmonary arterioles (F7); 22.5's
"20-fold" affinity, against a figure showing P50 19 and 26.8 (F8); and the
respiratory distress syndrome box's pH, which is low (22.7 F9). F10, the
respiratory bronchioles at week 16 against week 19 in 22.7, stands as printed
with a footer clause. The week-36 and week-28 sentences were ruled different
claims and go to Reviewed-not-errata.

Lessons. The grader folds a hyphen to a space only, so a hyphenated respelling
of a closed compound ("fore-gut") must be listed in accept; the life-sciences
playbook's semi-conservative example was corrected. Figure-label claims in
Part C are the author's to confirm. An alt spells a formula with Unicode
subscripts. A catalyst label's position is read from the MathML. A blind
solver reading a masked page sees the Source note under a re-keyed multiple
choice print the key, as the 19.2 and 21.2 precedents do (open for Derek:
move re-key disclosures to the footer). A parent key ruling can be overturned
by the blind solve and not only by the claim pass. Two-ruling items are now
routine. A table-recall distractor copied from another row can be a second
true option when the body states the same function for both components.

## Chapter 23 (October 28, 2026)

*The Digestive System*, the second chapter of Unit 5, *Energy, Maintenance,
and Environmental Exchange*: seven sections (m46506, m46502, m46511, m46517,
m46512, m46496, m46501; intro m46505), run the day after chapter 22 from
`docs/briefs/anatomy-physiology/run.md`, with seven Opus authors launched
together, seven Opus checkers, one Opus claim pass, one Opus alt-errata
verifier, a fresh Fable blind solver, and Sonnet Clerks for the landing page,
run facts, pins, errata draft, and this entry. It has 33 vendored images
(2400–2433, no 2432). The source carries 50 exercises (25 Review, 18 Critical
Thinking, 7 Interactive Link). The pages carry 80 graded items solved blind.
Errata 2625–2671. The run is committed at close-out (Derek: commit after
every run).

Two kinds of ruling shaped the run. Every Interactive Link solution in this
chapter is "Answers may vary." (the only chapter of the book where that is
true), so all seven Interactive Link items are prompt-only with a Source note
under the callout, and one erratum was reserved per module (2625–2630; 2629
names both of 23.5's items). The 23.1 accessory-organ sentence pointed at the
layers figure, which draws no accessory organ; the checker and the author both
doubted the parent's first ruling to keep the pointer, the parent reversed it,
and the sentence now points at the components figure (2631), as the 20.5
precedent does; the verifier confirmed it. The claim pass found one true
distractor, 23.3's hiatus Review Question, whose option "lower esophageal
sphincter" is defensible on the module's own words; its options were replaced
and the deviation recorded (2632). The key "chloride ions" for salivary amylase
stands on the standard account and is a Reviewed-not-errata line, not an
erratum.

The solve answered 80 graded items: 79 agreed on the first read, none
disagreed, and one was flagged, the 23.6 cloze keyed "hepatopancreatic
ampulla", which a claim correction then made a corrected term that cannot key
an item. It was replaced with an endocrine cloze, and a two-item re-solve of
that cloze and of the re-optioned hiatus item agreed, so 80 of 80. The claim
pass found 17 findings, all accepted after the parent read the evidence (about
250k tokens); the parent ruled three more from the verifier's claim-type items
(F18 to F20), so the run corrected 20 claims, numbered in page order
(2633–2652). Among them: the submucosa is "loose" in the pinned CNXML body and
"dense" in the module's glossary and the printed PDF, and the page prints
"dense" (F2, 2633; 23.1 was not in the September 8 table, so the run added a
new row for m46506); the skeletal muscle of the esophagus is in its upper
part, not its "anterior part" (F1); the adventitia (F3); the fungiform papillae
(F4); the mumps count (F5); a pharynx caption that runs it "from the
nostrils" (F6); a caption that calls hydrochloric acid an enzyme (F7); the
cardia glossary (F8); ghrelin (F9); "five times longer" against "one-half as
long" for the small intestine (F10); the ileum against the jejunum (F11); a
fiber and calcium sentence restated to the current WCRF/AICR evidence (F12);
the falciform ligament (F13); the green color of bile attributed to bilirubin (F14); the closing
hepatopancreatic ampulla (F15); water-soluble vitamin absorption (F16); and
pancreatic amylase "completes" carbohydrate digestion, which the brush border
enzymes do (F17). The verifier's three: "These two plexuses" as the enteric
nervous system, when 23.1 makes the enteric system the intrinsic plexuses only
(F18); the esophagus table's lower esophageal sphincter outcome (F19); and a
colon that "runs from the appendix", which is the cecum (F20). The kept
sentence is 23.5's "four main regions … anus" against three, which stays as
printed and goes to Reviewed-not-errata with the lingual-lipase sentence
(upstream cut one sentence and kept the table row and 23.4), the screening
age, and the epithelial lifespans. Ten alt and artwork defects were confirmed
(2653–2662: "chime" three times in 2419, "Taenia Coli" in 2433, 2413's "right
panel's shows", 2418, 2412's "from the mouth", the stomach flow chart's
"Overides" and "acidic.", the interlobular vein label of 2423 at medium-low
confidence, 2429's "This diagrams shows", and 2427's artwork naming amylase
where sucrase and lactase belong, medium confidence), and nine typographic
ones in the text (2663–2671). Rejected: the 2428 alt (the author's withdrawal
stands), 2414, 2415, and the 2427 pointer; "cross-section" for a lengthwise
cut in 2409, 2411, and 2414 is not a defect by the chapter 13 precedent.

Lessons. A chapter whose every Interactive Link solution is a non-answer
needs its own reserved block of errata. A figure pointer two authors doubt
deserves a re-rule, not a defence. Part C miscounted 23.5's figures from the
PDF page count (6, not 11). A cloze or recall whose own stem prints the key's
root passes the keys gate; the checker found two (the right colic flexure and
pancreatic lipase), and a lint fold is a candidate. A corrected term cannot key
an author item (23.6's ampulla), as in chapter 15. The "falsify a sibling
distractor" rule, written for sortbins members, was applied to every author
stem by 23.6's author and reads soundly; a playbook line is owed. The
possessive "s" is not folded, so "Kupffer's cell" is rejected when the module
prints "Kupffer cells". 23.5 is the first A&P page to use `####` headings; the
build renders eleven h4s. Checkers found four defects in 23.1, three in 23.2,
none in 23.4 and 23.7, one in 23.3 and 23.6, and five in 23.5, and no hash
moved after the claim fixes except the two items above. The checkers and
solver each read keys once before answering (a process slip, re-derived).

## Chapter 24 (October 31, 2026)

*Metabolism and Nutrition*, the third chapter of Unit 5, *Energy,
Maintenance, and Environmental Exchange*: seven sections (m46489, m46451,
m46462, m46493, m46466, m46456, m46467; intro m46458), run three days after
chapter 23 from `docs/briefs/anatomy-physiology/run.md`, with seven Opus
authors launched together, seven Opus checkers, one Opus claim pass, one Opus
alt-errata verifier, a fresh Fable blind solver, and Sonnet Clerks for the
landing page, run facts, pins, errata draft, and this entry. It has 24
vendored images (2500–2524, no 2506). The source carries 43 exercises (29
Review, 14 Critical Thinking, 0 Interactive Link Questions), the first
chapter with none: 24.2 prints three Interactive Link notes and none ends in
a question, so each is a callout and nothing is graded. The pages carry 75
graded items solved blind. Errata 2672–2729 (58 entries, 27
Reviewed-not-errata bullets besides). The run is committed at close-out.

Seven rulings were reserved before the claim pass (2672–2678). The 24.5
Starvation paragraph's "(see Figure 24.2)" points at the structure of ATP,
which draws no ketone; the page points at its own postabsorptive figure (2672).
The 24.3 Critical Thinking stem "a person with diabetes that has breath smells
like alcohol" was corrected in place with a Source note (2673). Two Review
Questions had a distractor the module's own words make true, so their options
were replaced and the deviations recorded: 24.4 "converted to acetyl CoA"
(2674) and, from the claim pass, 24.4 "supply energy for the cell" (2675) and
24.7 vitamin A "improper bone development" (2676). Two stems were corrected
from claims: the 24.5 type II diabetes stem, "insulin is produced but is
nonfunctional" (2677), and the 24.6 fever stem, "chills to help cool" (2678).
The 24.6 stem was done twice: the first correction named shivering and asked
for "other" mechanisms, which clashed with the item's own options, and the
parent reworded it to "chills help raise it … What mechanisms…". The 24.3
checker's third defect, to remove the stem Source note, was overruled by the
chapter 16 stem rule. The splash photograph (2500) is a pole vaulter, not the
"woman working out at a gym" of its source alt; the page's alt is written from
the image (2681). Section 24.2 is in the September 8 table (fermentation, with
pyruvate as the final electron acceptor); the table row stands and no erratum
was filed.

The solve read 75 graded items: 71 agreed on the first read, 1 disagreed and 3
were flagged, all four on items the parent's watch list already named. After
the claim fixes six items re-hashed and were re-solved fresh (the 24.3 HMG CoA
item, 24.4 RQ2, the 24.6 fever stem, 24.7 RQ1, the BMI recall, and the
place-setting cloze), then the fever stem once more after the parent reworded it. The final compare was 72 agree, 1
disagreed (24.7 "lean meats", adjudicated: the key stands on "the processing
of proteins demands the most energy"; the solver's "vegetables" rests on a
guideline the module does not tie to weight loss) and 2 flags adjudicated
(24.6 crowded room, keyed "radiation" on the module's radiator sentence, with
"convection" defensible only by analogy; and the 24.6 item keyed "all of the
above", whose "erection of the hairs" the page never teaches), 0 unresolved.
Both are Reviewed-not-errata lines.

The claim pass found 23 findings (about 227k tokens), all accepted after the
parent read the evidence (2683–2696 and the landing and stem items above).
Among them: Addison's disease is primary adrenal insufficiency (F2, 2683); the
glossary's "high-energy molecule needed for glycolysis" for NADH and FADH₂
(F1, 2684); phosphofructokinase named for the glucose-6-phosphate to
fructose-6-phosphate step (F3, 2685); the glycolysis equation, which gains
"+ 2ADP" on its right side (F7, 2686); GDP listed as an electron receptor
(F5, 2687); "succinyl CoA dehydrogenase" for succinyl CoA synthetase (F4,
2688); the brain "can use only glucose" (F6, 2689); carbon dioxide named as
the cause of diabetic ketoacidosis (F8, 2695); the glossary's HMG CoA "first
step" against the ketogenesis figure, which draws acetoacetyl CoA first (F9,
2696); the glossary's sodium bicarbonate as an "anion" (F10, 2704); the
Summary's ketones fuelling the heart "so that the brain can still use glucose"
(F11, 2717); the metabolic rate definition (F14, 2721); the remaining 10
percent of daily expenditure, which is the thermic effect of food (F15,
2722); fat, not carbohydrate, as the nutrient that needs the least energy to
process (F17, 2723); the discontinued SuperTracker, whose cloze was replaced
(F21, 2724); the 1990s obesity sentence (F19, 2725); BMI 18.5 (F18, 2726);
"Vitamins are not stored" (F20, 2727); and, on the landing, "5 percent per
year" for the metabolic rate of aging, restated as about 2 percent per decade
after 30 (F22, 2679), and the splash caption's "energy-requiring and
energy-consuming" (F23, 2680). 2522's muscle-panel glucagon text and 24.1's
RQ2 "weight gain" (the net-energy paragraph muddles its accounting; the key
rests on anabolism as building) go to Reviewed-not-errata.

The alt-errata verifier gave 42 verdicts: 39 confirmed, 1 rejected (the 2517
longdesc nit), 2 uncertain and not filed (2505's NADH/NAD⁺ arrow and 2523's
blue-to-red flow). Confirmed source alt defects: the pyruvic acid cycle of
2503 (2690), the "flow of proteins" of 2508 (2691), 2513's "fatty acids into
carnitine" (2697), 2519's reversed arrows (2709), and 2522's "its effects of
liver cells" (2718). Artwork: FAD⁺ in 2508 (2692) and twice in 2513 (2698),
the glucose CH₂OH numbered 4 in 2510 (2693), 2513's second dehydrogenation
drawn with FAD, its carbon lettered "O", and its acetyl CoA ending in CH₂
(2699–2701), "CO2⁻" in 2514 (2702), the urea cycle's "transcarbamolase",
"Arginosuccinate", "Argininosuccinase lyase", and uncharged NH₃ (2705–2708),
"Ketose oxidation" (2710), the "(in bold)" caption of 2519 (2711),
"Glyconeogenesis" and the swapped arrow colors and ketogenic-to-pyruvate join
of 2520 (2712–2714), and 2522's two "3b" steps and step 3a text (2719, 2720).
The text typos are the unclosed parenthesis in 24.2 (2694), the lowercase
"beta (β)-hydroxybutyrate" (2703), "acetoacyl CoA" (2715), the Summary's "urea
acid cycle" (2716), the intro's "tend have … then" (2682), "regular part"
(2728), and the comma after "K" (2729). The 2501 "hexagon" adenine and the
2523 alt that lacked the loops' meaning were the page's own errors, caught by
checkers, and are Reviewed-not-errata.

Lessons. A chapter with no Interactive Link Questions still needs its footers
to say so in each of the seven modules. A first correction to a stem has to be
read against the item's own options (the fever stem), and the re-solve is
where that surfaces. Dated tools in a source (SuperTracker) are claim
candidates and any item keyed on them has to be replaced. A key that appears
in a body sentence the claim pass later corrects needs its stem re-read; the
HMG CoA item was re-stemmed as a cloze on the cholesterol-precursor sentence
because the parent's suggested sentence printed RQ5's key. The build tripped the
350 MiB total-HTML budget (353.5 MiB, 940 documents) as the playbook predicted,
and the cap went to 450 MiB with the measurement in `tools/build/audit-build.mjs`.

## Chapter 25 (October 31, 2026)

*The Urinary System*, the fourth chapter of Unit 5, *Energy, Maintenance, and
Environmental Exchange*: ten sections (m46432, m46427, m46429, m46431, m46433,
m46443, m46435, m46424, m46434, m46446; intro m46430), run the same day as
chapter 24 from `docs/briefs/anatomy-physiology/run.md`, with ten Opus authors
launched together, ten Opus checkers, one Opus claim pass, one Opus alt-errata
verifier, a fresh Fable blind solver, and Sonnet Clerks for the landing page,
run facts, pins, errata draft, and this entry. It has 23 vendored images
(2600–2629, not contiguous). The source carries 51 exercises (30 Review, 21
Critical Thinking, 0 Interactive Link Questions), the second chapter with
none; it is also the first whose intro module carries an Interactive Link
note, which renders as a callout on the landing page. The pages carry 111
graded items solved blind. Errata 2730–2782 (53 entries, 44
Reviewed-not-errata bullets besides). The run is committed at close-out.

Eight rulings were reserved before the claim pass (2730–2737). 25.5's Review
Question "Systemic blood pressure must stay above 60 so that the proper amount
of filtration occurs" was keyed "false" though the module's text makes it true,
so the key became true with a key deviation (2730). 25.4's first Critical
Thinking model answer listed the PCT among the structures of the renal
corpuscle (2731), and the Renin–Angiotensin–Aldosterone caption said renin
"converts the pro-enzyme angiotensin I" (2732). 25.3's Review Question option
"it is displace by the heart" was replaced in place and recorded as an options
deviation (2733). 25.6's Summary "juxtaglomerular nephrons" became
juxtamedullary (2734) and "cuboidal endothelial cells" became epithelial
(2735); 25.8's "PO₃⁻" became PO₄³⁻ (2736). The Figure 25.13 caption described a
"(b)" micrograph that neither the image nor the printed PDF contains, so the
caption was cut to its (a) sentence with a Source note and a footer clause
(2737). The 25.3 module is the only one in the September 8 table (its image
2611 was replaced in place; the CNXML is unchanged); no wording difference
from the PDF was found in any of the ten modules.

The solve read 111 graded items on ten pages: 111 agreed, 0 disagreed, 0
flagged, 0 unresolved, after one parent remap (25.5 item 13, where an option
swap changed the hash). The solver noted that the 25.5 Review Question 3
Source note reveals the key by elimination on a two-option item; it was kept,
being the chapter 22 house form placed after the block. The parent added an
accept for edema|oedema to a 25.5 recall, and the carry rule re-hashed it. The
keys gate confirmed 6530 (baseline 6420), coverage 3847 of 3847, and the pins
moved 753 to 763 and 144 to 154.

The checkers found no defects on 25.1, 25.7, and 25.9; 25.2 had one defect and
four concerns, 25.3 three defects, 25.4 six, 25.6 five, 25.10 two; the rest
were small. The claim pass found 17 findings, all accepted after the parent
read each cited sentence or source (2738–2754): 200 liters given as "189
quarts" (211, F1, 2738); the 25.2 Summary's 250 mL against the body's 300 to
400 mL (F2, 2739); the empty bladder's "columnar" epithelium, cuboidal (F3,
2740); the hilum order, vein, artery, pelvis (F4, 2741); renin's 304 amino
acids, 340 (F5, 2742); autoregulation in "afferent capillaries", arterioles
(F6, 2743); in 25.6, the collecting duct's 20 percent (10) and the 20–25
liters of urine (F7, 2744), the Summary's 90 percent before the DCT (80, F8,
2745), the urea "pumps" (F9, 2746), "transcellular" for paracellular (F10,
2747), the Na⁺/Cl⁻ symporter, Na⁺/K⁺/2Cl⁻ (F11, 2748), "renal pyramid" for
cortex (F12, 2749), and "Chlorine" in the table, chloride (F13, 2750); the
calcitriol name "1,25-hydroxy" (F14, 2751); K⁺ secretion and Cl⁻
reabsorption under aldosterone (F15, 2752); H₂PO₄⁻ for HPO₄²⁻ (F16, 2753); and
EPO's 193 amino acids, 166 mature (F17, 2754). Twenty further suspicions went
to Reviewed-not-errata.

The alt-errata verifier gave 46 verdicts: 38 confirmed and 8 rejected, none
uncertain. Confirmed source alt defects: the splash alt's "water treatment
plant" (2755), the "top panel" of 2602 and of two single-drawing 25.4 figures (2757, 2763, 2764),
2604's "identifies the nerves" (2760), "proximal collecting tubule" in the 2619
and 2620 alts (2770, 2771), and the cut-off title and alt of the
Renin–Angiotensin figure (2777). Artwork: "Labium minora" and "Labium majora"
in 2602 and again in 2604 (2758, 2759). The text typos are "albumen" (2756),
"principle" twice in 25.4 and once in 25.3 (2761, 2765, 2766), "sack" (2762),
"though" and a stray "of" (2767, 2768), "consists" (2769), "hypoosomotic"
(2772), a stray "by" (2773), "CT = 300" in a model answer (2774),
"vasoconstricton" (2775), the 25.8 table title "RFB" for the image's "RBF"
(2776), "dieresis" (2778), a lowercase sentence start (2779), "under produced"
(2780), a space before a full stop (2781), and a doubled verb in a model answer
(2782). The page's own first alts of 2602 and 2617 and 2629 and the 2621 "1200"
drawing quirk are Reviewed-not-errata.

Lessons. Run facts Part C read three figures from Part B's quoted source
alts, calling 2614 and 2615 two-panel drawings and 2613 a micrograph; the
verifier settled what each is (2614 and 2615 single drawings, 2613 two drawn
panels with an accurate source alt, no micrograph among them) and found one
more brief error (the 2629 image prints RBF where the title and PDF say RFB),
so panel counts in Part C must come from the image, never from Part B's
inference. A source caption that describes a panel the figure lacks is a
defect, cut with a Source note. A module of five source items and one glossary
term still forces author items to meet the per-objective floor (25.10 needed
three author selfchecks). The first intro module with an Interactive Link note
needs the callout on the landing page, and the run.md step 5 lesson line
records it.

## Chapter 26 (November 1, 2026)

*Fluid, Electrolyte, and Acid-Base Balance*, the last chapter of Unit 5,
*Energy, Maintenance, and Environmental Exchange*, which this run completes:
five sections (m46411, m46416, m46414, m46409, m46413; intro m46415), run
October 31 and November 1 from `docs/briefs/anatomy-physiology/run.md`, with
five Opus authors launched together, five Opus checkers, one Opus claim pass,
one Opus alt-errata verifier, a fresh Fable blind solver, and Sonnet Clerks
for the landing page, run facts, pins, errata draft, and this entry. It has 18
vendored images: the `Venus_at_us_open_2009` splash, 2701–2716, and
`2108_Capillary_Exchange`, reused in 26.1 as the first printing of that
unsuffixed stem (20.3 prints a different `2108_Capillary_ExchangeN` file). The
source carries 40 exercises (26 Review, 10 Critical Thinking, 4 Interactive
Link Questions), of which one (26.1's second) is graded and three stand as
prompts. The graded items were solved blind, 50 of 50 agreeing, 0 flagged,
after one parent remap of the 26.5 sortbins hash. Errata 2783–2826 (44
entries, 27 Reviewed-not-errata bullets besides). The run is committed at
close-out.

The parent read the modules and wrote the rulings before the wave (Part C of
the run facts). Interactive Link Questions were decided one by one. 26.1's
first ("from what source is water taken in by the blood?") is a prompt only,
because no sentence names the interstitial fluid. Its second is a graded
`selfcheck`, fixed by the body sentence that says fluid enters the capillaries
at the venule end where hydrostatic pressure is less than osmotic pressure;
the callout carries the note verbatim, the `question=` carries the pooled
exercise's one-word variant, and the footer names the difference. 26.3's
seawater question and 26.5's high-altitude question are prompts, since no
sentence gives the mechanism the key states ("altitude" occurs nowhere in
26.5 outside the note and exercise). 26.2 and 26.4 print no interactive note,
so their footers use 24.2's "0 graded and 0 stand as prompts" sentence. The
two feature boxes are headed `**Disorders of the Fluid Balance.** *Edema.*`
(26.1, with the allergic-reaction photograph kept inside the box) and
`**Disorders of the Acid-Base Balance.** *Ketoacidosis.*` (26.4). The chapter's
modules print "acid-base" with a hyphen, kept everywhere, as chapter 25's
pages keep their en dash. Of the three tables, the 26.3 Electrolyte and Ion
Reference Values table is transcribed only (its four dashed placeholder cells
printed as an em dash, `Ca⁺⁺` set as Ca²⁺); the 26.5 Common Causes of
Metabolic Acidosis table is transcribed in full (nine rows, the five
asterisks and the caption kept) and yields the chapter's one `sortbins`,
Medical condition against Ingested substance; the 26.5 Types of Acidosis and
Alkalosis table is transcribed only, its cells being arrows. Notation follows
the playbook: Unicode ions, chemical equations as Unicode text with the
reversible arrow set as ⇌, partial pressure as P<sub>CO₂</sub> in prose and
"carbon dioxide partial pressure (PCO₂)" inside an alt, and every number and
unit exactly as each sentence prints it. 26.3 is the one module in the
September 8 table (the aldosterone feedback-loop image replaced in place); the
author wrote its alt from the vendored WebP, not the PDF's old drawing. Ten
source defects were ruled before the wave and numbered 2783–2792: "narrows
ranges" in the intro (2783); "eight causes" where the table lists nine, a
Source note and a decisions entry (2784); "NaHPO₄" for NaH₂PO₄ (2785);
"Acid-balance balance" (2786); copper listed twice (2787); H₂PO₄ with no
charge (2788); a stray comma after NaHCO₃ (2789); "His … his" against "Their"
in a model answer (2790); "N, then↑" missing a space (2791); and "(see
equations above)", repointed to the bicarbonate reaction in 26.3 (2792).

The checkers' findings were verified before being relayed. 26.2's checker
(three defects, three concerns) proposed three accept members, "body weight",
"water channels", and "aquaporin channels"; the parent relayed them and the
author pushed back under the printed-synonym rule, since the module never
prints them, so the parent ruled them removed and kept mass, water channel
proteins, collecting ducts|collecting tubules, and mucous. 26.1's checker (three
defects and three concerns) proposed an accept of "pitting edema"; the author
skipped it because the module prints only "pitting", and the parent accepted
the skip. 26.3's checker (four defects) proposed "aerobic respiration" and
"cellular respiration" for a recall; the parent rejected them because the
module prints neither, and accepted "buffering systems|buffers", which it
does. 26.4's checker found three defects (hints that printed "respiratory"
above a Review Question keyed respiratory system, a footer recall-order claim,
and undisclosed source leaks), and 26.5's found one (a respiratory alkalosis
recall under-determined against hypocapnia) plus a rubric missing its
P<sub>CO₂</sub> evidence. The authors applied every accepted fix; no page
stood unstable after the second round.

The solve read the 50 graded items on five pages: 50 agreed, 0 disagreed, 0
flagged, 0 unresolved. After the claim pass removed Isopropanol from the
sortbins, the parent remapped the 26.5 sortbins answer (hash be2fff1ef44b3abb
to 38b122fe573368b1) with a note and dropped that assignment. The solver's
notes were matters already ruled (the 60 percent and one-third split, the
mmol/day unit, the figure caption's "reduce") and accept hints already
decided. The keys gate confirmed 6584 (baseline 6530), coverage 3887 of 3887
(the floor was 3847), and the pins moved 763 to 768 and 154 to 159.

The claim pass found 11 findings, all accepted after the parent read each
(2794–2804): the 26.2 model answer's aquaporins "from the sides of the cells",
the body saying interior (F1, 2794); the 26.3 table's plasma calcium and
phosphate in "mmol/day", now mM (F2, 2795); "over 90 percent" of CO₂ as
bicarbonate, about 70 as 22.5 says (F3, 2796); hyperkalemia making the heart
"seize", weak and flaccid as 19.4 says (F4, 2797); calcium "a little more
than one-half" bound, a little less (F5, 2798); the Respiratory Regulation
caption's "reduce blood pH", raise (F6, 2799); the ketoacidosis box's sugar
treatment for diabetic coma, now fluids, electrolytes, and insulin (F7,
2800); the filtrate-buffer paragraph, rewritten per 25.9 (F8, 2801);
osmolality per "volume" of solvent, now mass, in the body and the glossary
(F10, 2803); and "four nodules of the parathyroid gland", four parathyroid
glands in the posterior surface (F11, 2804). F9 (2802) kept the isopropanol
row as printed with a Source note, because the "nine causes" correction
(2784) counts it, and removed the member only from the sortbins. The
true-distractor "prolonged use of diuretics" stands, on the claim pass's own
recommendation.

The alt-errata verifier gave 50 verdicts: 44 confirmed, 4 rejected, 2
uncertain. The confirmed source alt defects are in errata 2805–2826: the
2701 alt's "a single lung" and its omission of the Blood (50%) label (2805,
2806), the 2702 alt naming extracellular fluid and never plasma (2808), the
2703 percentages the image does not print (2809), the 2704 ions spelled out
and its bars left without values (2810, 2811), the 2108 alt repeating its
caption (2812), the 2706 glucose placed only outside the cell (2813), the
2708 "dry mouth sensed by osmoreceptors" and "top-to bottom" (2815, 2816), the
2710 alt's "three block-shaped cells" (2817), the 2711 alt's ions spelled out
(2818), the 2712 "that that" (2819), the 2713 omission of "gastric acid" and
"saline lake water" for Great Salt Lake (2821, 2822), the 2715 alt's cell
count and "urine" (2823, 2824), and the 2716 alt's "silhouette" and "face,
hands, and feet" (2825, 2826). Three figure references are filed: the
infancy-to-adulthood sentence citing 2701 (2807), the Edema box citing the
allergic-reaction photograph for chronic liver disease (2814), and the
aldosterone pump sentence citing the 2712 cascade, which draws no pump
(2820). The Venus splash alt was rejected as a defect and appears under
Reviewed-not-errata.

Lessons. A prompt that states a section's PDF page range must come from the
step-6 drafter's verified ranges, not the parent's first read: the 26.3
author found its section ran one page past the range it was given. A
checker's proposed `accept` member is grepped in the module before it is
relayed; 26.2's three unprinted synonyms cost a round. A claim-pass finding
that would drop a table row which a counted correction already relies on
keeps the row as printed with a Source note, and the member leaves only the
`sortbins` (isopropanol, 2802). The axe suite reads only the routes in
`REPRESENTATIVE_PAGES`, so a route is added only for a shape no listed page
has. In the playbook, a selfcheck rubric checkpoint is plain text and the lint
rejects a raw HTML tag there, so a partial pressure in a checkpoint is the
attribute form `PCO₂`, never `P<sub>CO₂</sub>`; and a compound's hyphen or en
dash follows its own module, so chapter 26's "acid-base" and chapter 25's
"acid–base" are never harmonised, and a Knowledge Check item quotes the glyph
of the page it tests.

## Chapter 27 (November 2, 2026)

*The Reproductive System*, the first chapter of Unit 6, *Human Development and
the Continuity of Life*: three sections (m46400, m46392, m46408; intro m46385),
run November 2 from `docs/briefs/anatomy-physiology/run.md`, with three Opus
authors launched together, three Opus checkers, one Opus claim pass, one Opus
alt-errata verifier, a fresh Fable blind solver, and Sonnet Clerks for the
landing page, run facts, pins, errata draft, and this entry. It has 18
vendored images, whose stems are `Figure_28_*` (the legacy numbering), the
`Figure_28_00_01` splash among them. The source carries 31 exercises (14
Review, 12 Critical Thinking, 5 Interactive Link Questions), of which two
(both in 27.1) are graded and three stand as prompts. The graded items were
solved blind, 33 of 33 agreeing, 0 flagged. Errata 2828–2842 (15 entries, the
Reviewed-not-errata bullets besides).

The parent read the modules and wrote the rulings before the wave (Part C of
the run facts). The intro module has no `anatomy interactive` note. Interactive
Link Questions were decided one by one. 27.1's two are graded `selfcheck`s: the
vasectomy question is fixed by the sentence that places maturation and storage
in the epididymis, and the sperm-path question by the sentence naming the
prostate gland as the next structure, with a four-word key that became a
one-sentence model answer restating the question. 27.2's two and 27.3's one
are prompts, since no sentence of their modules gives the animation's answer.
Table 27.1, the secondary sexual characteristics, is transcribed only and
yields no `sortbins`, its cells being descriptions rather than assignments.
27.2 is the one module in the September 8 table ("diploid" to "haploid" for the
secondary oocyte); the row was extended to its second "haploid" site, and the
playbook edited to say so. The parent wrote the landing's splash alt from the
1600 image and two crops before reading the Clerk's draft, and swapped it in.
The source defects ruled before and during the wave are one-word corrections
kept in footers and ledgers: "muscular sack" to "sac" in 27.1 (2828), "raphae"
to "raphe" (2829, the figure prints "Raphe"), "throughout a the" in 27.2
(2830), and the glossary's "though" for "through" (2831).

The checkers' findings were verified before being relayed. 27.1's checker found
two defects: the 2801 alt, which said the arrow led to both panels when it
leads to panel (a) only, and a spermatogonia recall whose stem fitted primary
spermatocytes as well; both were applied, and the footer now states the full
order of the Review and Critical Thinking items. Two more were rejected: that
Critical Thinking 1's checkpoint stands in the source solution, and that the
prostate checkpoint conflicts with the module's introduction. 27.2's checker
found a recall that rejected "first polar body"; the parent accepted that
member because the module prints the phrase across a `<term>` tag, which a
plain grep misses, and rejected "flagellum" as unprinted. It also found a
longdesc bracket on the wrong label (verified on the image), the Figure 27.15
FSH "peaks sharply" where the image shows a modest rise, and an atresia stem
reworded beyond a referent that the footer then disclosed. 27.3's checker found
one defect and longdesc nits: the Wolffian cloze's stem answered the multiple
choice above it, and the parent had already re-blanked the bipotential cloze
once. The checker's accept members "interstitial cells", "vocal cords" and
"flagellum" were rejected as unprinted.

The solve read the 33 graded items on masked pages: 33 agreed, 0 disagreed, 0
flagged, 0 unrecognized, 0 unresolved. The solver's synonyms (prepuce and
foreskin, polar body and first polar body, Wolffian duct) were already accept
members. The keys gate confirmed 6628 (baseline 6584), coverage 3918 of 3918
(the floor was 3887), and the pins moved 768 to 771 and 159 to 162.

The claim pass found four findings, all accepted after the parent read each
(2832–2835): the landing's splash caption, which said the oocyte is released
"into the uterine tube" when it is expelled into the peritoneal cavity and
picked up (F1, 2832); the stratum functionalis lined by "endothelial" tissue,
now epithelial (F2, 2833); the uterine tube's cilia lining "the outside and
lumen", now the lumen along the length (F3, 2834); and the Women's Health
Initiative, begun in the 1990s, its estrogen-plus-progestin arm stopped in
2002 for breast cancer (F4, 2835). The Leydig review question's option
"support spermatogenesis" is a true distractor on the module's own terms, so
the option was replaced by "produce inhibins" and disclosed as an `options`
deviation (2836). The prostate "sperm maturation" solution and the other
suspicions are kept as printed under Reviewed-not-errata.

The alt-errata verifier gave 12 verdicts: 6 confirmed, 4 rejected, 2 uncertain.
The confirmed defects are in errata 2837–2842, in figure order: the
`Figure_28_01_03` alt's "cross section" for a sagittal view (2837); the
`Figure_28_01_07` alt's lower-case "sertoli" and its "micrographs" for drawings
(2838, 2839); the "Labium minora" and "Labium majora" labels on Figure 27.9
(2840); the vulva alt with its left and right panels swapped (2841); and
"aveoli" in the Figure 27.17 artwork (2842). The 2801 "top panel / bottom
panel" alt, the Figure 27.13 panel text, and the splash and one more source alt
were rejected; the light-micrograph magnifications and the "Degrading corpus"
order are uncertain and unfiled.

Lessons. The 27.3 cloze was re-blanked twice: first by the parent, because its
key stood in an earlier group's heading and tested the wrong objective, then on
the checker's finding that its lead clause eliminated the neighbouring multiple
choice's distractors; a cloze stem starts at the clause that carries the
blank. No lint covers a key printed in an earlier group's `###` heading, so the
author discloses it in the footer. A checker's proposed `accept` member is
grepped in the module before it is relayed, and the grep must cross `<term>`
tags, or "first polar body" looks unprinted. A true distractor is replaced
rather than kept, as the Leydig option was.

## Chapter 28 (November 2, 2026)

*Development and Inheritance*, the second and last chapter of Unit 6, *Human
Development and the Continuity of Life*, and so the last chapter of the book:
all 28 chapters are authored, and the book's status was flipped to complete at
this close-out. Seven sections (m46308, m46319, m46316, m46353, m46335, m46325,
m46311; intro m46339), run November 2 from `docs/briefs/anatomy-physiology/run.md`,
with seven Opus authors launched together in one wave, seven Opus checkers, one
Opus claim pass, one Opus alt-errata verifier, a fresh Fable blind solver, and
Sonnet Clerks for the landing page, run facts, pins and the status flip, errata
draft, and this entry. It has 29 vendored images, stems 2900–2928, the
`2900_Photo_of_Neonate-02` splash among them. The source carries 44 exercises
(28 Review, 14 Critical Thinking, 2 Interactive Link Questions); both
Interactive Link Questions, in 28.2 and 28.3, stand as prompts, none graded.
The graded items were solved blind: 90 graded items on seven pages, 89
agreeing and one remapped by the parent (the 28.3 cloaca cloze, re-cut by claim
correction 2853), then one more form-only remap after the solve, the 28.2
placenta `sortbins` whose first member followed erratum 2862; 0 disagreed, 0
flagged. Errata 2843–2877 (35 entries, the Reviewed-not-errata bullets
besides). The session hit Derek's usage limit mid-close-out and was finished in
a second session the same day, and the run is committed at close-out.

The parent read the modules and wrote the rulings before the wave (Part C of
the run facts). Interactive Link Questions were decided one by one. 28.2's
conceptus question is a prompt because its second part, when the blastocoel
first appears in the movie, is answerable only from the linked movie; 28.3's
heartbeat question is a prompt because its key, "approximately 8 weeks",
appears nowhere in the module. 28.2's embryogenesis note ends in a question but
has no pooled exercise and no key: it is a plain Interactive Link callout that
keeps the question as a prompt, is not counted as an Interactive Link Question,
and its footer says the source never keys it (the first such note in the book,
now in the playbook). The other interactive notes end in statements, and 28.4,
28.5 and 28.6 print none. Of the four tables, 28.2's Functions of the Placenta,
whose columns are categories, is transcribed and also yields the chapter's one
`sortbins` (its six bullets in three bins); the weight-gain table (28.4), the
milk compositions (28.6) and the blood types (28.7) are quantities or give the
bin's own letter, and are transcribed only. The September 8 table has two rows
here: m46308, where the IVF image was replaced in place and the CNXML is
unchanged, so the alt and longdesc were written from the vendored WebP with no
erratum for the old alt; and m46311, whose allele glossary reads "locus on a
specific chromosome" in the CNXML where the PDF Key Terms still prints
"gene". The source defects ruled before the wave were 2843 ("Sherrise's
concern" in a solution to a question that names no one), 2844 ("spina bidifa"),
2845 (pitocin, a claim-level correction at two sites, each with a Source note),
2846 (the 28.5 Review 1 distractor "ductus arteriosis", an `options` deviation)
and 2847 (the 28.2 and 28.3 embryo size, kept as printed with a note on the
28.3 Summary and no decisions entry); 2848, the Hormones Initiating Labor
graph's "26" tick where 28 belongs, was confirmed from a 1578 px crop during the
wave. The 28.4 weight table's Total row was first ruled "transcribe, no note".

The checkers' findings were verified before being relayed. 28.1's checker
proposed accepting "leucocytes", "white blood cells" and "WBCs" on a cloze; the
module prints none of them, so the page was unchanged; its remaining concerns
were the openness of a "phagocytic uterine" cloze (kept, the hint names the
paragraph), the 4 days against 3–5 days (to the claim pass) and the IVF
Endometrium leader (to the verifier). 28.2's checker found six defects, all
confirmed, among them a blastocyst cavity printed once and the 2910 umbilical
arteries spiralling around a straight vein; four items were re-hashed and a
decidual-cells cloze replaced a two-sentence multiple choice. 28.3's checker
had "cheese-like" rejected (a glossary definition verbatim, so not a root
leak), the ductus venosus stem tightened, and the 2916 longdesc missing its
purple arrows confirmed and fixed; the 30-weeks multiple choice was rebuilt.
28.4's checker found the Stage 2 layout (two rows of two) and a legs distractor
that became lungs, both confirmed. 28.5's checker found the sterile cloze
answering the intestinal-flora self-check beneath it, confirmed and fixed with
the arrow start re-read; its "both a and b" objection was kept on the Biology
41.3 precedent. 28.6's checker found nothing hard; the parent applied a footer
clause and a "early milk" accept member the module prints, and rejected
"Montgomery's glands" as unprinted. 28.7's checker found no defect, and its
three concerns (a Summary cloze above the genotype and phenotype self-check, two
hints that named their answers) were relayed as fixes; the "genes" accept member
was kept. All seven pages were stable after the checkers.

The solve read the 90 graded items on masked pages: 89 agreed at once, and the
one remapped item was the 28.3 cloaca cloze, whose text claim correction 2853
had re-cut; after the remap, 90 agreed, 0 disagreed, 0 flagged, 0 unrecognized,
0 unresolved. The second session then re-hashed the 28.2 placenta `sortbins`
after erratum 2862 changed its first member (the bin unchanged, the change
form-only) and compared that one item: 1 agreed, 0 disagreed, 0 flagged.

The claim pass found 13 findings and the parent accepted 12 as 2849–2860. The
28.2 findings were the primitive node placed at the caudal end of the streak
(2849), the inner cell mass called totipotent where it is pluripotent (2850),
the Germ Layers caption's "first 2 weeks" against the third week (2851), and
the placenta previa glossary bullet (2852). In 28.3 the epididymis was given to
the Wolffian ducts, which re-cut the cloaca cloze (2853), and the opening
sentence and the flow chart's caption, which put the start of sexual
differentiation in the fetal period, were corrected (2854). In 28.4 the due
date's 284 and 270 days became 280 and 266 (2855), the bloody show became a
sign that labor will "begin shortly" (2856), the weight table's Fat row went
from 0.9 to 1.4 kg, which superseded Part C's "no note" while the Total row
stayed as the pound totals converted (2857), and parathyroid was replaced by
calcitriol (2858). In 28.6 phototherapy's "UV light" became blue light (2859)
and the "lobules" became lobes (2860). F5, the fast block to polyspermy in
mammals, was ruled a teaching simplification and not an erratum; it is filed
under Reviewed-not-errata with the multiple choice keyed slow block standing.
After the verifier's report the parent ruled two more: 2861 (the 28.7 sentence
that places Mendel's 3:1 ratio in "second-generation offspring" where the module
counts the third) and 2862 (amino acids dropped from the placenta table's
diffusion cell, since the module moves them by active transport). The pitocin
ruling was confirmed against the DailyMed label. The 28.5 neonatal period's
"thirtieth day" against 28 days was a suspicion not acted on.

The alt-errata verifier confirmed 18 defects; three of them overlapped claim
entries already filed (2851, 2861, 2862), and the other 15 are errata
2863–2877, in page order: the pre-embryonic figure's two callouts numbered 5
(2863), "call" for "called" (2864), the week-3 figure's "Lungs (epithelial
layers)" under the mesoderm (2865), the "Yolk sack" label (2866), the 2919
source alt missing "of" (2867), the ">10 cm" label (2868), the Let-Down Reflex
figure's prolactin "from the hypothalamus and posterior pituitary" (2869), and
eight 28.7 one-word and alt defects (2870–2877, among them "femalse" in the
X-linked artwork and the autosomal recessive alt's miscount). It also gave four
28.2 page-wording verdicts that went back to the page's author: "surface view"
for a cut-open blastocyst in the 2903 and 2904 longdescs, the 2906 alt's
"upper and right wall", the 2913 longdesc's unlabelled purple tube (no longer
named a neural tube) and its omitted white tube, and the 2914 alt's "left side"
(now "left of the picture"). Three items stayed undecided and unfiled: the IVF
Endometrium leader, the purple tube's colour, and the 2922 lobule panel headed
"Alveolus". The landing's splash alt was written by the parent from the 1291 px
image; after the claim pass and the verifier its two nits were applied
("sparse" hair became "fine", the crop "at the waist" became "at the belly").
The errata drafter's footer audit (`errata-footer-audit.md`) found five entries
(2865, 2867–2870) whose footers did not name the defect, and the parent added a
clause to each footer at close-out.

Lessons. Part C's "rounding, no note" on a table with two unit columns is
checked row by row first: the weight table had one mis-converted row and a
Total that was the pound totals, and the claim pass overturned the ruling
with a corrected row and a Source note. A verifier's page-wording verdict
goes back to the page's author like a checker defect: four such on this
chapter after two Opus readers had passed them, which is why the verifier
stays. An interactive note that ends in a question but has no pooled exercise
and no key is a plain Interactive Link callout, uncounted, with the footer
saying the source never keys it. When the book's last section lands, the
status flips to complete in every place the life-sciences playbook lists, the
pins Clerk re-runs `build-map` before `source:verify` (which otherwise fails
with "map records in-progress, lock says complete"), and the test file's "still
in progress" chapter-count assertion becomes an equality.

## Chapter 21 (October 26, 2026)

*The Lymphatic and Immune System*, the fourth and last chapter of Unit 4,
*Fluids and Transport*: seven sections (m46563, m46571, m46560, m46558,
m46569, m46566, m46583; intro m46573), run the same day as chapter 20 from
`docs/briefs/anatomy-physiology/run.md`, with seven Opus authors launched
together, seven Opus checkers, one Opus claim pass, one Opus alt-errata
verifier, a fresh Fable blind solver, and Sonnet Clerks for the landing page,
run facts, pins, errata draft, and this entry. It has 31 vendored images
(2200–2231, no 2227): two flowcharts (2204, 2212) and one numbered-step
drawing with a location column (2217, longdesc), two table images (2221, the
five immunoglobulin classes, and 2228, the four hypersensitivity types),
and two graphs (2223, 2225). Section 21.3 carries the one September 8 row,
the replaced 2217 image, so the vendored drawing is the authority and the
printed PDF shows the old one. The pages carry 85 author records, 70 of them
graded and solved. Errata 2528–2576 (49 entries): 3 Part C rulings, 10 claim
corrections, 1 internal inconsistency kept as printed, 19 alt, artwork,
caption, and title defects, and 16 text defects. The run is committed at close-out
(Derek: commit after every run).

Part C graded two of the chapter's Interactive Link Questions and left the
others prompt-only. 21.1's two ILQs prompt only (the
`lymphsystem` triad is not in the module, and HIV is never mentioned in it);
21.2's chemotaxis question is graded, from the lysosome sentence; 21.4's
immunity question is graded with a rubric that credits either the placenta
or breastfeeding. Three keys were ruled across the run, with their errata
numbers reserved as each arose. 21.2's second Review Question keyed
"microphages" for "macrophages", a one-word key fix recorded as kind `key`
(2528) with no Source note, since author.md never wants one under a typo and
the 2383 "myeoblasts" shape is the precedent. The checker then found that
its distractor "complement" is also a correct "not important" answer, since
the book's own 21.5 gives complement the bacteria and fungi and gives the
viruses to interferons and cytotoxic T cells; option C became "antiviral
proteins", with a Source note, and the item carries one folded
`DISCLOSED_DEVIATIONS` entry that names both numbers, because the keys gate
reads only the first entry per exercise (2530). 21.3's Review Question on
the elimination of self-reactive thymocytes had "tolerance." as a second true
option (the module calls the process T cell tolerance), so option C became
"clonal expansion." (kind `options`, 2529), and the Source note's gloss was
trimmed after it paraphrased the key of the next item. 21.7's natural-antibody
question stands on the standard account, because the module never explains
why we have them, and goes to the Reviewed-not-errata block with the lymphoma
distractor, which is also AIDS-associated outside the book. Part C was wrong
in three places that the authors caught: the powers of ten are `$10^{14}$`
math and not Unicode (and the CNXML's 10^14 wins over the PDF's 10^12, not
logged); 21.6's 2228 caption is not empty; and 21.2's antiviral account
does not name complement at all. The tables are none of them a sortbins;
2221 and 2228 are transcribed in the table-image form. The one-word fixes
were "return it the blood", "are site", "do undergo", "Mycobacteria", and
"appears to be no" from Part C, then the parent's own on reading the authors'
reports: "lay" for "lie", "empties" for "empty", "opening them up", and two
grammar fixes in 21.5's box ("is associated", "causes").

The checkers found 18 defects and 32 concerns, the seven reports together
(21.1: none and five concerns; 21.7: three and four; 21.5: four and four;
21.6: four and five; 21.4: one and three; 21.3: four and five; 21.2: two and
six); the parent counts every concern as a fix. The shapes were a stem that
prints the root of the recall key above it (21.5's IgA, 21.6's
co-receptor), an anemia cloze that a learner could answer with the
erythroblastosis fetalis recall directly over it (reblanked to the placenta
and IgG), a T cell-dependent and -independent cloze pair that mirror each
other (the dependent one replaced with an antigen-presenting-cell cloze), a
cortex multiple choice with two true distractors (rebuilt as a
"single positives" cloze), three hints that eliminate options (rewritten
location-only), missing accepts ("foetalis", "constitutively", "effector
cells", "immunoglobulin A", the hygiene hypothesis), and two figure slips
the parent verified on the image: 2216's longdesc counted three leaders where
the drawing has two, and 2228's said "edge-on" for a face-on view. All were
fixed in a round, with the parent reading every replacement stem.

The claim pass raised 11 findings and 27 suspicions, found three true
distractors, and left the landing page clean but for two splash-alt
concerns, both right on re-reading the image (West and Central Africa are
yellow-orange, and the virions sit on and around the cell), so the landing
alt was rewritten at 593 characters after a first draft of 626 failed the
600 cap. Ten findings were applied with Source notes, footer clauses, and
decisions entries: M cells are epithelial and not endothelial (F1, 2532);
positive selection acts on double-positive thymocytes, which the module's
own 2217 labels, and the double-positives cloze was rebuilt on the corrected
sentence (F2, 2546); the Th1 row's pathogen is intracellular (F3, 2547); IgM
is the main secreted form and not the only one (F4, 2552); the influenza
vaccine can be given intranasally to enhance IgA (F6, 2557); MRSA is "much
harder to treat" and not "essentially untreatable" (F7, 2558); the H1N1
outbreak was 2009 (F8, 2559); Hashimoto's autoantigens are thyroid
peroxidase and thyroglobulin (F9, 2567); the ADCC effector is a natural
killer cell, with the table corrected and the longdesc keeping the image's
words (F10, 2565); and the poison-ivy rash is itself the T cell-mediated
reaction to urushiol (F11, 2566). F5, 21.4's "dimeric IgA is the only
antibody to leave the interior", against 21.5's "IgA (and sometimes IgM)",
stands as printed with a footer clause (2553, no decisions entry), because
correcting it would make the IgM option of the mucus Review Question a
second key, the chapter 19 F7 shape. The three true distractors were the
cortex multiple choice (already replaced), that IgM option (key stands within
its module), and the lymphoma option.

The solver (Fable, 153k tokens) answered 70 items across the seven pages,
agreed on 67, disagreed on 1, and flagged 2; the parent adjudicated all three
with the key standing. 21.1's tonsils question is first contact, a Part C
reading; 21.6's recruitment-of-immune-cells question reads on the module's
sentence that cytokines recruit phagocytes, where "the time it takes for
this reaction" is the delay; and 21.7's environmental-bacteria key is the
standard account, where the solver's "not answerable from the page" is fair
and is noted for Derek. The solver's page note was 21.4's glossary "first
antibody made blood plasma", already a verifier candidate (2556).

The verifier read 56 entries: 37 confirmed, 5 rejected, and 14 not errata,
with Part C's figure readings all confirmed. Rejections included 2209's
"top panel, bottom panel" (panel (a) does sit above panel (b)), 2207's
afferent and efferent placement (the standard arrangement, rotated), 2212's
alternative-pathway arrow, 2213's alt, and 21.5's leprosy distractor. The
confirmed items became the chapter's alt, artwork, caption, title, and
text errata: the splash's "top panel / bottom panel" for two side-by-side
panels (2531), 2203's reversed insets (2534), 2201's "enlarged lymph node"
(2533), the "EM × 660" caption on a light micrograph (2535), the complement
chart's arrow leaving C5a and its "C3 convertase splits in two" (2542,
2543), 2214's "Antibody 1–3" labels on three T cells (2548), 2217's
"CD4⁻ CD8⁻" thymocyte (2549), 2223's caption of two antigens over one drawn
curve (2554), 2228's Type II heading and ADCC cell (2568), 2229's "one
hand" over an X-ray of two (2569), 2230's "thedisease" and 2231's
"Karposi's" (2572, 2574), and, new to every earlier agent, 2225's
"Anti-HIV antibodies" curve that starts at the top of the axis at time zero
(2561, which the parent confirmed on the crop). The errata drafter wrote the
block 2528–2575 and the parent added 2576 ("edema and (swelling)", found by
the 21.6 author), four footer clauses for the drafter's disclosure gaps
(21.1, 21.3, 21.6, 21.7), and the 21.5 clause for 2561. The Reviewed-not-errata
block carries the content-free source alts in one entry, the file-stem
spellings of 2209, 2223, and 2231, the 21.1 and 21.3 source/PDF differences,
the Aging box's 60 against the CDC's 65, and the chemotaxis link.

That link, `chemotaxis`, answers 301 and then 200, but at the index of the
Wisc-Online learning-objects collection and not at the object, so it stays
linked with link text that names the collection; `check:external-links`
reported no dead link, and `lymphsystem` (britannica) and `europepmc` answer
403 to a script, a bot wall, and stay linked. One source/PDF divergence is
new: 21.1's fs-id2363485 reads "taken over by the spleen and liver" in the
CNXML and "spleen, lymph nodes, and liver" in the PDF; the history audit does
not list m46563, so the parent added a row to the playbook's September 8
table, and the CNXML wins with nothing on the page.

Lessons written to the briefs and the playbook: the grader folds a hyphen
against a space (`check-text.mjs` line 56), so a hyphenated or spaced
respelling is never an accept member, which the life-sciences playbook said
two ways, with its line near 611 rewritten and the line dropped from both
copies of `author.md`; a Source note under a one-word key typo is not
written (the 2383 shape); a stem that prints the root of the recall key
above it is checked against the neighbours as well as the keys; and a Part C
reading that the author finds wrong is corrected in `run-facts.md` and sent
to the sibling authors as it arises (the powers of ten, 21.3 to 21.1).

The ledger merged 85 author and 70 solve records and pruned one stranded
entry (16,424 total, 0 low-confidence provenance), after three stale 21.1
author entries, whose hints had been rewritten, were remapped by hand. The
`baseline:update` run raised `min-replayed` from 7,771 to 7,806,
`min-exercises` from 16,340 to 16,424, `min-confirmed` from 6,107 to 6,186,
and `min-covered` from 3,601 to 3,651. The site build passed (6,127 of 20,000
files, 576.5 MiB). Authors ran 182–252k tokens counting their fix rounds
(21.7 the lightest, 21.1 the heaviest), checkers 144–185k, the claim pass
224k, the verifier 222k, the solver 153k, and the Clerks 47–251k (landing 52k,
run facts 251k, pins 47k, errata 219k).

## Chapter 20 (October 26, 2026)

*The Cardiovascular System: Blood Vessels and Circulation*, the third
chapter of Unit 4, *Fluids and Transport*: six sections (m46597, m46635,
m46586, m46603, m46646, m46610; intro m46600), run the day after chapters
18 and 19 from `docs/briefs/anatomy-physiology/run.md`, with six Opus
authors launched together, six Opus checkers, one Opus claim pass, one Opus
alt-errata verifier, a fresh Fable blind solver, and Sonnet Clerks for the
landing page, run facts, pins, errata draft, and this entry. It has 41
source exercises (25 Review, 14 Critical Thinking, 2 Interactive Link) and
44 vendored images (2100–2143), three of them table images (2141, 2142,
2143) and seven of them flowcharts (2125, 2126, 2128, 2130, 2135, 2137,
2140). Section 20.5, Circulatory Pathways, is the heaviest section of the
book: 22 figures, 136 glossary terms, and 13 vessel tables, where 19.1, the
previous record, had 15 figures and 63 terms. The pages carry 71 Practice
items (14, 15, 12, 12, 10, 8), 56 of them auto-graded and 15 self-checks,
and the blind solver agreed on 55 and flagged 1. Errata 2478–2527 (50
entries): 2 Part C rulings, 18 claim corrections, 1 internal inconsistency
kept as printed, 1 dead link, 7 alt and title defects, 10 artwork defects,
2 caption defects, and 9 text defects. The run is committed (Derek: commit
after every run).

Part C graded neither of the chapter's Interactive Link Questions. 20.3's
water question and 20.4's podcast question prompt only, and the four
"Visit this site" notes that ask nothing became plain Interactive Link
callouts. Two source items were ruled before the wave, with their errata
numbers reserved. 20.5's Review Question on the path of the axillary and
brachial arteries was double-keyed, because option B ("becomes the brachial
artery") is also true; the option was replaced with the module's own
bifurcation wording at the wrist, a Source note was added, and the
deviation is recorded as kind `options` (2478). 20.4's Critical Thinking
model answer said that "release of aldosterone would stimulate the thirst
mechanism", while the module says angiotensin II stimulates the thirst
center; the model answer was corrected in place with a Source note and a
footer clause (2479, the 2378 shape, no deviation entry). 20.2's five
MathML blocks hold six equations, so they became six KaTeX display lines
in the Biology 30.5 form. 2141, 2142, and 2143 are table images,
transcribed in the rule-4 form, and the seven flowcharts take longdescs
and not tables, since a flowchart has no rows; the verifier confirmed
every one of Part C's panel and kind readings. 20.1's two tunic and
property tables, which share their Arteries and Veins columns, yield one
sortbins, with the members that restate a Review Question's keyed option
left out. 20.4's blood-flow table is quantities and is transcribed only,
and 20.5's thirteen Vessel and Description tables are transcribed with no
sortbins, because a column of prose is not a category. 20.5 has no
glossary recall items at all: 130 of its 136 definitions restate a table
row, so the floor was met from body sentences that do not print the key,
and the Key terms block still lists every definition. The one-word fixes
were "embryo,the", "kidneys ,", "Pouseille" twice (Poiseuille's), "mmHg"
twice, and, after the first read, "flight-or-fight" in the body of 20.4
(the 2143 image keeps the artist's wording) and "intercranial" in a 20.5
caption.

The checkers found 14 defects and 29 concerns, the six reports together.
20.1 had three defects: the thoroughfare-channel recall was double-keyed,
since the glossary's "vascular shunt" fits the stem equally (the item was
replaced with a body cloze), "vascular tone" was graded wrong on the
vascular-tone cloze, and the 2101 alt counted four organ networks where the
drawing sends the aorta to five, the stomach and intestines network hanging
below the liver's. 20.2 had two: the footer counted five equations where
the page sets six, and the first Review Question's hint pointed at the
wrong paragraph. 20.3 had three: a cloze stem printed the very phrase of a
sortbins member two items above it ("the movement of fluid out of the
capillary"), the loss-of-fluid cloze rejected "filtration" and "water loss",
and the footer omitted one swapped source pair. 20.4 had one, verified by
the parent: the Source note under the corrected model answer restated the
key of the Review Question directly above it (aldosterone gives only the
reabsorption of sodium), which the footer-and-note rule now guards. 20.5
had five: the pulmonary semilunar valve cloze rejected the book's own
synonyms from 19.1, two source cross-references to the pulmonary-circuit
figure had been silently retargeted to "the figure above" (the CNXML and
the PDF both point at Figure 20.23, which draws no arch branches), the
circle-of-Willis alt miscounted the anterior communicating junction as two
vessels where the drawing has one (2123), and the longdescs gave Lumbar
two leader lines where 2131 draws three and left Mediastinal's two
uncounted on 2132. 20.6 had none, and its concerns were an angioblast
stem the hemangioblast could also answer, a longdesc that omits unlabeled
branches, and an alt that said "arms folded" where the drawing raises only
the fetus's right hand to its chest; the parent verified that last one on
the image and changed the alt. All were accepted and fixed in a round.

The claim pass raised 20 findings and about 22 suspicions, found no true
distractor, and left the landing page clean. Eighteen findings were applied
with Source notes, footer clauses, and decisions entries; one was kept as
printed and one was reviewed and is not an erratum. Most fell in 20.5's
vessel catalogue: the vertebral artery and vein pass through the transverse
foramina and not the vertebral or intervertebral foramen (F7, F8), the
anterior communicating artery joins the two anterior cerebral arteries (F9)
and the posterior communicating artery branches from the internal carotid
(F10), the villi that return cerebrospinal fluid are arachnoid and not
chorionic (F11), the superior sagittal sinus drains to the internal and
not the inferior jugular vein (F12), the hemiazygos vein crosses to the
azygos vein (F16), and the azygos vein joins the superior vena cava at
about T4 and not T2 (F17); F10, F16, and F17 rest on Gray's 1918, standard
anatomy that the module itself does not settle. The rest were 20.1's "21
percent of the venous blood", which is of the blood volume (F1); 20.4's
angiotensin I that is not yet active (F2), glossary hypertension of 140/90
against the body's 130/80 (F3), "blood poisoning" removed from the
septic-shock definition together with that textin's accept (F4), the liver
dropped from the vasodilation list (F5), and pressor and inotropic agents
told apart (F6); and 20.5's suspensory ligament of the ovary (F13), the
femoral region of the thigh (F14), the umbilical veins beside the bladder
(arteries, F15), and the pulmonary circuit's path (F18). F19, 20.5's
"approximately 20 percent of blood flow" to an organ against 20.4's table
(750 of 5,800 mL/min is about 13 percent), stands as printed with a footer
clause, because the proposed rewrite invents a figure (an
internal-inconsistency erratum, 2501, no decisions entry). F20, the 20.6
caption that the ductus venosus links the umbilical vein to the inferior
vena cava "largely through the liver", was reviewed and is not an erratum:
it describes the vessel's course, which the drawing shows, where the body
and the glossary describe its function, bypassing the hepatic sinusoids.

The solver (Fable, 178k tokens) answered 56 items across the six pages,
agreed on 55, and flagged one: 20.1's nervi vasorum multiple choice, keyed
"both vasoconstriction and vasodilation", where the glossary's "trigger
contraction" makes "vasoconstriction" also defensible. The parent
adjudicated against m46597: the body says both are regulated in part by the
nervi vasorum, and the glossary is the narrower statement, so the key
stands. One item moved hash after the solve, 20.4's septic-shock textin,
whose accept list changed when F4 dropped "blood poisoning"; a fresh
`solve:emit` diff showed that single move, the solver's answer was remapped
with a parent note, and the second compare (`ch20b`) read 1 agree. The
solver's page notes were the underlined "blood plasma" in 20.3's cloze
source (the source's own emphasis, kept) and defects the claim pass already
held.

The verifier read 63 entries: 29 confirmed, 2 rejected, 26 not errata, 5
claim-pass or ruled items listed without a second reading, and the parent's
panel readings, which all stood. The rejections were 2113ab's source alt
(its two lettered panels are the drawing and the micrograph, and the
drawing's insets are the cross-sections) and the alt that 2116 and 2117
share. Two confirmed findings were new to every earlier agent: 2142's
title and alt say "blood flow" for what are volume shares, and 2125's
Superior phrenic cell repeats the intercostal list. The confirmed items
became the chapter's alt, artwork, caption, and text errata, among them the
"gas excange" in 2101's artwork, "Antidiretic" in 2117, "andenosine" and
"hyperhtermia" in 2143, "Vetebrae" in 2125, "Decending genicular" and
"Median femoral circumflex" in the upper- and lower-limb drawings, the
posterior lower-limb panel that labels the same vessel both Peroneal and
Fibular (2129ab and 2130), the "angiotensin-renin-aldosterone" word-order
slip, the 2133 caption's "left lateral view" over labels reading Right
transverse sinus and Right subclavian, the "Society of Vascular Surgery" and
"Bureau of Labor" in 20.1's career box (corrected as one erratum, one-word
fixes on the page), and 20.2's sentence that lists "contraction, vessel
length, and viscosity" under cardiac output and blood volume, kept as
printed with a footer clause. The errata Clerk found two disclosure gaps, where
errata 2513, 2514, 2517, and 2524 (20.5's four source-alt slips, "This
diagrams shows" and its kin) and 2527 (20.6's "lining … arise") had no
footer clause, and the parent added them. The 22-line Reviewed-not-errata
block groups the content-free source alts in one line and the loosely worded
but true alts in another, and records the 35 mm option, the 2104
endothelial-layer label that prints a Review Question's key (a body figure,
kept), and the 2142 percentages against F1.

The one dead link is `vascsurgery`, the Society for Vascular Surgery page
on 20.1, whose target answers 404 while the site root answers 200; it is
un-linked, with a footer clause and erratum 2481. The links that answered 403 to a
script (`arts1` and `veinsum` at thefreedictionary, the CDC blood-pressure
page cited in 20.4's References) are bot walls, not dead links, and stay
linked; `check:external-links` printed 404 for the CDC page, and two parent
GETs said 403. The other 39 dead links in the corpus belong to earlier
books.

Lessons written to the playbook (`docs/subjects/anatomy-physiology.md`,
the Exercises list) and `run.md` (§2): a Source note is read like a stem, so
its words are grepped against the keys above and below it (20.4); a source
figure reference that points at the wrong figure is redirected and
disclosed, never silently reworded, and is filed as an erratum with no
decisions entry (20.5, the 19.4 `fs-id1611279` shape); a pair of comparison
tables with the same category columns is one two-way classification and
yields one sortbins (20.1, as 19.4 did); a vessel-catalogue module's
glossary mirrors its tables, so no recall item is built from a definition a
transcribed table prints beside its term (20.5); and a section the size of
20.5 is still one Opus author, launched first, told to write the page in
parts and to keep crops in files, at 276k tokens for the first round and
300k after the checker and claim rounds, with no resume needed.

The ledger merged 71 author records and 57 solve records (56 plus the one
remap) and found 0 low-confidence provenance. The claim-pass ledger row for
the chapter is filled, 20 decisions entries were appended, and
`baseline:update` raised the keys gate baseline from 6,042 to 6,107
confirmed, the coverage floor from 3,560 to 3,601, and the exercise floor
from 16,269 to 16,340. The site build passed (6,051 of 20,000 files, 569.3
MiB), and the final `npm test` ran 11,621 passing and 0 failing. Authors ran
173–300k tokens (20.6 the lightest, 20.5 the heaviest at 300k), checkers
135–252k, the claim pass 235k, the verifier 242k, the solver 178k, and the
Clerks 47–340k. The wall clock was about 3 hours from launch to close-out.

## Knowledge Check 1 — Unit 1, chapters 1–4 (October 14, 2026)

The first Anatomy and Physiology check, and the first run from
`docs/briefs/anatomy-physiology/kc-run.md`; the recipe ran as written
(assemble, weights, leaks and notes tools all worked first time).
`knowledge-check-01-04.md`, "Knowledge Check: Unit 1 — Chapters 1–4",
weight 5; chapter 5 shifted 5 → 6 by `npm run kc -- weights --write`. 24
sections, 72 items: 25 multiplechoice, 25 textin, 22 selfcheck (every one
with a rubric), 0 sortbins — no module in chapters 1–4 has a comparison
table the Practice blocks had not already used.

Run shape, all Opus except the solve: four authors (one per chapter,
~185–216k tokens, 9–11 min), four checkers launched as each author
reported (124–167k), two reverse-recall sweeps on the finished scratch
blocks (ch1–2, ch3–4; ~105k each), one second checker over the
replacements (two rounds), and a blind solve in a fresh Fable subagent
(286k) reading the 51 graded packets beside the 24 masked section pages.
The parent read every block before assembly.

- **Checker yield:** 13 findings (ch1 5, ch2 3, ch3 1 soft, ch4 4): 2
  reverse recalls, 1 double key (4.2 mucociliary escalator — "ciliated
  epithelium" fit the blank), 1 stem spelling its key (macronutrients), 1
  stem naming its options (childbirth loop), 3 accept gaps, 5 soft spread
  notes.
- **Sweeps:** 2 flags, both chapter 1 and both the same two reverse recalls
  the checkers found (1.2 "eleven organ systems" printed in the page's
  objective heading; 1.5 "control center" printed with its fact in a page
  rubric). The parent read found 0 beyond the checkers.
- **Replacements:** 2 of the 5 first-round replacements were rejected by
  the second checker (gangrene repeated a sibling distractor; positive
  feedback was given away by the neighbouring negative-feedback selfcheck);
  round 2 (amino acids, perfusion) passed. The amino-acids "given away by
  chapter 2" note was ruled cross-chapter reinforcement, not a leak.
  Whole-page `kc leaks`: 5 hits, all shared vocabulary.
- **Blind solve:** 51/51 agree, 0 alsoDefensible, 0 unsure. The solver's one
  cross-page note (2.4 "as much as 70 percent" body water vs 1.4's
  corrected 50–60) is erratum 857's already-adjudicated case. No errata
  filed by this run.
- **Lessons:**
  - Replacements repeat the tells (2 of 5 here), so the second checker
    stays on every replacement and a second round is normal.
  - An objective heading or page description printing the key with its fact
    is a reverse recall, not only stems and hints.
  - A re-aimed cloze must blank the thing the module sentence names, not
    its subject (the escalator fix).
  - A solver's "cross-page defect" note is grepped against the errata file
    before anything is filed.

## Knowledge Check 2 — Unit 2, chapters 5–11 (October 20, 2026)

The second Anatomy and Physiology check, run from
`docs/briefs/anatomy-physiology/kc-run.md`. `knowledge-check-05-11.md`,
"Knowledge Check: Unit 2 — Chapters 5–11", weight 13; no later chapter
shifted, since chapter 12 is unauthored. 43 sections, 129 items: 47
multiplechoice, 37 textin, 42 selfcheck (every one with a rubric), 3
sortbins.

Run shape: seven Opus authors (one per chapter), seven Opus checkers
launched as each author reported, three Opus reverse-recall sweeps on the
finished blocks (A ch5/8/11, B ch6/7, C ch9/10), one Opus second checker in
two rounds, and a blind Fable solve; the parent read every block.

- **Checker yield (hard/soft):** ch5 0/3, ch6 1/6, ch7 3/2, ch8 2/4, ch9
  1/7, ch10 2/8, ch11 3/7.
- **Sweep yield (hard/soft):** A 1/11 (45 items), B 2/14 (36 items), C 1/11
  (48 items). Sweep C's one hard flag (10.1 excitability) was kept as a
  distractor with no defining fact.
- **Second checker:** round 1, 40 read / 36 pass / 4 fail; round 2, 9 read /
  8 pass / 1 soft (11.5 spread, accepted and ledgered).
- **Replacements** (13 items stand, from 15 replacement events; 6.7 and 11.5
  were each replaced twice):
  - 6.2 selfcheck: bone-count selfcheck replaced by sesamoid bones.
  - 6.2 MC: long-bone shape-not-size MC replaced by short bones (stability and support).
  - 6.7 selfcheck: storage-site selfcheck, then the body-systems selfcheck, replaced by calcium abundance, roles and normal blood level.
  - 7.3 selfcheck: disc-thickness selfcheck replaced by the vertebral-column ligaments.
  - 7.4 MC: first-ribs-to-manubrium MC replaced by floating-rib costal cartilages.
  - 8.3 selfcheck: pelvis-immobility selfcheck replaced by the forensic anthropologist's steps.
  - 9.1 MC: pubic-symphysis MC replaced by the functional classification of fibrous joints.
  - 9.4 textin: "extrinsic" ligament textin replaced by gout.
  - 9.7 selfcheck: mesenchyme selfcheck replaced by the limb-bud and ossification timeline.
  - 10.2 MC: epimysium MC replaced by multiple nuclei and gene copies.
  - 10.5 MC: two-criteria MC replaced by why FO fibers produce high tension.
  - 10.7 textin: mitochondria textin replaced by the heart's conduction system.
  - 11.5: thenar-eminence textin replaced by median nerve, then by a nine-muscles MC (type changed textin to MC, parent-authorized).
- **Blind solve:** 87/87 agree, 0 disagree, 0 flagged, 0 unrecognized,
  0 missing, 0 unanswered, read against the 43 masked section pages. Errata:
  none filed; one "Reviewed and not errata" note in
  `docs/openstax-errata.md` (§9.7 "twelfth week of embryonic development"
  against §8.5 "twelfth fetal week", the book's loose generic usage).
- **Lessons** (the last five bullets of `kc-run.md` §0):
  - Grep the page description and objective headings first, in the order description, objective headings, Practice stems, options, hints, rubrics, sortbins, body self-checks.
  - Read each finished block against the other finished blocks; Unit 2 had three cross-chapter twins and one stem printing another block's key.
  - A replacement may change type when the section page leaves no clean key of that type (11.5), authorized by the parent and recorded in the ledger.
  - Trial-assemble in the scratchpad once the blocks are checker-clean and before the second checker, to see leak candidates and key-position spread cheaply.
  - The sweeps earned their wave here: 4 hard flags on 129 items, all missed by the per-chapter checkers.
- **Costs:** authors 177–325k tokens including fix rounds, checkers
  123–209k, sweeps 156–182k, second checker 268k over two rounds, solver
  127k, close-out clerk 74k; about 3 h wall.

## Knowledge Check 3 — Unit 3, chapters 12–17 (October 25, 2026)

The third Anatomy and Physiology check, run from
`docs/briefs/anatomy-physiology/kc-run.md`. `knowledge-check-12-17.md`,
"Knowledge Check: Unit 3 — Chapters 12–17", weight 20; chapters 18 and 19
shifted 20→21 and 21→22 (`npm run kc -- weights --write`). 32 sections
(ch12 5, ch13 4, ch14 3, ch15 4, ch16 5, ch17 11), 96 items: 32
multiplechoice, 31 textin, 31 selfcheck (every one with a rubric), 2
sortbins (12.5 neurotransmitter systems, 13.3 CSF spaces). MC key slots on
the finished page: 3-option items 3/7/5, 4-option items 4/3/4/6.

Run shape: six Opus authors (one per chapter, launched together), six Opus
checkers (each as its author reported), three Opus reverse-recall sweeps on
the finished blocks (A ch12/13, B ch14/15/16, C ch17), one Opus second
checker over the whole replacement set, and one blind Fable solve; the
parent read every block and applied every one-line fix itself.

- **Checker yield (hard/soft):** ch12 1/4, ch13 0/7, ch14 0/3, ch15 1/4,
  ch16 1/4, ch17 3/5.
- **Sweep yield (hard/soft):** A 2/14 (27 items), B 4/16 (35 items), C 4/13
  (33 items).
- **Second checker:** 24 read, 18 pass, 6 fail, all six applied by the
  parent. Trial assembly before it: clean, one `kc leaks` candidate (17.9
  "beta cell" in the 17.10 rubric, vocabulary, kept).
- **Replacements** (8 items replaced, from different module sentences, type
  kept, plus two in-place rewrites — the 12.5 sortbins labels and stem, and
  the 13.2 tegmentum distractor):
  - 12.2 BBB selfcheck replaced by astrocyte support.
  - 12.3 signal-order MC replaced by the first synapse in spinal gray matter.
  - 13.3 lateral-medulla-stroke selfcheck replaced by the meanings of the meninges' names.
  - 15.4 nicotine selfcheck replaced by area postrema and emesis.
  - 16.1 hypovolemia textin replaced by the fusiform gyrus.
  - 16.4 double-simultaneous-stimulation textin replaced by tactile movement.
  - 17.1 pancreatic-juice MC replaced by "up to 48 hours".
  - 17.7 jet-lag selfcheck replaced by the light→SCN→pineal path.
  - Edits beside them: 12.5 sortbins labels rewritten to the table cells verbatim and the stem widened to "means of elimination"; 13.2 tegmentum distractor "inferior olive" → "colliculi".
- **Parent one-line fixes (sixteen):** accept lists (12.1 chiasma, 14.2
  medial geniculate, 16.1 anterior fusiform, 16.5 tandem walking, 17.11 FSH
  and LH); stems de-causalised or trimmed (13.1, 14.1, 15.4 nicotine before
  its replacement, 17.1, 17.2, 17.5, 17.7, 17.10); rubric or model-answer
  cuts (15.2 "This hypovolemia…" sentence, 16.1 clause 1, 17.5 clause 1,
  17.7 clause 4); option formats (15.4 caffeine singular "receptor", 15.1
  distractor lengths by the author, 17.1 "within").
- **The one cross-block leak:** 15.2's orthostatic-hypotension selfcheck
  printed "blood volume is too low … This hypovolemia" above 16.1's
  "hypovolemia" cloze; the parent, both chapter checkers and sweep B found
  it independently; fixed from both sides.
- **Spread exceptions accepted and ledgered:** 15.4 (area postrema and
  glaucoma both under Parasympathetic Effects, Broad Autonomic Effects used
  up by the page) and 17.1 (both graded items under Neural and Endocrine
  Signaling).
- **Blind solve:** 65 graded items (32 multiplechoice, 31 textin, 2
  sortbins) answered cold from the 32 masked section pages by a fresh Fable
  solver: 65 agree, 0 disagree, 0 flagged, 0 unrecognized, 0 missing, 0
  unanswered, 0 alsoDefensible, 0 unsure; every note read by the parent,
  none reporting a page defect. Ledger: 96 provenance notes and 65 solve
  records merged; `--min-exercises` 16173 → 16269, `--min-replayed` 7714 →
  7745. Errata: no new source defect was found by any author, checker, sweep
  or the solver; none filed. Claim findings: none.
- **Lessons** (the last four bullets of `kc-run.md` §0):
  - The first checkers and the sweeps converge on the same hard flags (the hypovolemia leak was found four times; 17.5 and 17.10 by both the ch17 checker and sweep C), so the sweeps' marginal yield was the page-side sortbins bin and objective heading/description cases (15.4 nicotine bin, 17.4 parafollicular heading).
  - A replacement built from a feature box sits in the box's host subsection for the spread rule (15.4, 13.3); authors should check the CNXML nesting before claiming "three different subsections".
  - A descriptive key's stem must not paraphrase the name: "double simultaneous stimulation" was blanked in a stem printing "two stimuli … the same position on both sides", which the sweep reads as the key's own roots; blank a term the sentence names instead.
  - The second checker caught a stem-vs-rubric mismatch (17.10 asked a trigger no clause graded) and an adjacent-item giveaway (17.1's selfcheck printing "within seconds" above a time MC) that no first reader saw: it reads the neighbours of a replacement.
- **Costs:** authors 180k–240k tokens each including fix rounds (ch12 196k,
  ch13 210k, ch14 180k, ch15 190k, ch16 189k, ch17 240k), checkers
  101k–146k, sweeps 129k–140k, second checker 236k, solver 469k; about 2 h
  15 min wall.

## Knowledge Check 4 — Unit 4, chapters 18–21 (October 27, 2026)

The fourth Anatomy and Physiology check, run from
`docs/briefs/anatomy-physiology/kc-run.md`. `knowledge-check-18-21.md`,
"Knowledge Check: Unit 4 — Chapters 18–21", weight 25; no chapter shifted
(chapter 22 is not yet authored). 24 sections (ch18 6, ch19 5, ch20 6, ch21
7), 72 items: 25 multiplechoice, 23 textin, 24 selfcheck (every one with a
rubric), 0 sortbins. 19.3 has two multiplechoice and a selfcheck (every
Phases term already keyed or printed with its fact on the Practice block).
MC key slots on the finished page: 3-option items 3/3/1, 4-option items
4/4/5/5.

Run shape: four Opus authors (one per chapter, launched together), four Opus
checkers (each as its author reported), two Opus reverse-recall sweeps on the
finished blocks (A ch18/19, B ch20/21), one Opus second checker over the
whole replacement set (plus a re-read of the one second-round replacement),
one blind Fable solve, one Sonnet errata drafter, and one Sonnet close-out
clerk; the parent read every block and applied every one-line fix itself.

- **Checker yield (hard/soft):** ch18 0/7, ch19 0/4, ch20 0/3, ch21 0/5 (0
  hard in all four).
- **Sweep yield (hard/soft):** A 1/3 (33 items), B 1/5 (39 items).
- **Second checker:** 10 read, 9 pass, 1 fail (18.1 selfcheck, spread: its
  Career Connection box is hosted in Blood Plasma, already used by the
  globulins textin); the second replacement (Characteristics of Blood)
  re-read: pass (11 read, 10 pass, 1 fail overall). Trial assembly before the
  second checker: clean; `kc leaks` candidates: "venules" (20.1 key) in the
  20.2 selfcheck stem and rubric, vocabulary, kept; the first trial also
  showed eosinophils keyed twice (18.4 and 21.5), resolved by replacing 18.4.
- **Replacements** (7 items replaced from different module sentences, type
  kept, plus three in-place rewrites):
  - 18.1 temperature-regulation selfcheck replaced first by phlebotomy draws (failed spread), then by blood pH and volume (Characteristics of Blood): a cross-block twin of the 20.5 superficial-veins selfcheck (sweep A), and an 18.1 sortbins label printing a rubric clause.
  - 18.4 acidic-stain eosinophils MC replaced by monocytes by size (Agranular Leukocytes): the key was derivable from the option names (neutro-/baso-/eosin), and eosinophils were keyed again in 21.5 (checker ch18, both sweeps, `kc leaks`).
  - 20.2 hypervolemia textin replaced by adipose tissue (Vessel Length and Diameter): a mirror of the 20.2 page's own hypovolemia cloze with the prefix flipped, and "hyperaldosteronism" in the stem (sweep B, checker ch20).
  - 20.3 colloid textin replaced by oncotic (Bulk Flow › Osmotic Pressure): the page printed the key beside "plasma proteins" in a Practice rubric and model answer, an objective heading, and three MC options (sweep B).
  - 21.3 clone textin replaced by class I MHC (T Cell Development and Differentiation): the page's Practice rubric printed "antigen-specific clones … antigen receptor" (sweep B; checker ch21 soft).
  - 21.6 autoimmune-treatment/hygiene selfcheck replaced by localized vs diffuse autoimmune disease (Autoimmune Responses): the 21.5 page's Practice textin keys "hygiene theory" with the idea rubric clauses 3–4 graded (sweep B).
  - 21.7 erythroblastosis selfcheck replaced by tissue typing vs the cancer response (module introduction): the 21.7 page's Practice IgG cloze printed two rubric clauses verbatim, and the 18.6 sensitization stem stated the first-birth fact (sweep B; checker ch21 soft). Spread exception accepted and ledgered: The Rh Factor subsection has no other clean explanation.
  - In place: 19.5 selfcheck (S shape moved into the stem, clause 1 cut, since the page's Practice rubric printed it; checker ch19 and sweep A); 20.3 selfcheck (clause 2 cut, since a page sortbins bin pre-printed it; sweep B); 21.5 MC stem reworded from the module's "…and which cells evolved?" construction to a question (parent).
- **Parent one-line fixes (ten):** accept lists (18.1 plasma globulins;
  18.2 crest of the ilium; 18.4 thrombocytopaenia; 18.6 Rh
  sensitization/sensitisation; 21.4 Fc fragment, Fc domain; 21.3 class 1, MHC
  I molecules), the 21.5 accept "NO" dropped (a typed "no" would grade
  correct), and the three in-place rewrites above.
- **The cross-block leaks:** one twin (18.1 ↔ 20.5 temperature regulation,
  sweep A), one double key (eosinophils 18.4/21.5, found by checker ch18, both
  sweeps and `kc leaks`), one cross-block fact (18.6 sensitization stem vs
  21.7 selfcheck clause, parent). All resolved by replacing the chapter 18 and
  21.7 items.
- **Spread exceptions accepted and ledgered:** 19.5 and 20.6 (modules without
  subsections: three paragraphs), 20.3 (two subsections; Lymphatic
  Capillaries spent by Practice), 21.7 (introduction + two subsections; Rh
  unusable), 19.3 (two MC + selfcheck, no clean textin).
- **Blind solve:** 48 graded items (25 multiplechoice, 23 textin) answered
  cold from the 24 masked section pages by a fresh Fable solver: 48 agree, 0
  disagree, 0 flagged, 0 unrecognized, 0 missing, 0 unanswered, 0
  alsoDefensible, 0 unsure; every note read by the parent, none reporting a
  page defect. Ledger: 72 provenance notes and 48 solve records merged (16496
  records; `ledger:provenance` 0, prune 0); `--min-exercises` 16424 → 16496,
  `--min-replayed` 7806 → 7829. Build: 6129/20000 files, 577.0 MiB,
  check:build clean; the check page renders to 352,806 bytes of HTML (Unit 3:
  395,254). Errata: 2577 (m46664 §19.2, "an enlarged suppressed or inverted Q
  wave" self-contradictory; kept as printed, no item rests on it) and 2578
  (m46563 §21.1 glossary swaps the red and white pulp functions against body
  fs-id2396897; the 21.1 Key-terms bullet is corrected with a footer
  disclosure and a sourceDefectDecisions entry). Found by the ch19 and ch21
  authors, confirmed by their checkers and the parent against the CNXML.
  Claim findings: none beyond these.
- **Lessons** (the last four bullets of `kc-run.md` §0):
  - A replacement's spread is checked against the CNXML nesting of the HOST subsection, not the box's own title: an 18.1 Career Connection box read as "Other Plasma Solutes" sat inside Blood Plasma, the subsection the section's textin already used; the second checker caught it, the author and first reader did not.
  - A key reused for a second fact is a double key, not a twin: eosinophils keyed in 18.4 and 21.5 for different facts; `kc leaks` reports it as the option of each printing the other's key, and the page keys the term once after the fix.
  - The sweeps carried the hard yield: the four chapter checkers found 0 hard on 72 items; both hard findings (an 18.1↔20.5 cross-block twin, a 21.7 rubric printed by the page's cloze) and four of the seven replacements came from the two sweeps, each reading every item beside its section page and the other blocks.
  - Hidden-accept pitfall: an accept member that is an ordinary word ("NO" for nitric oxide) grades a guess correct; drop it.
- **Costs:** authors ch18 222k, ch19 225k, ch20 228k, ch21 236k (including
  fix rounds); checkers ch18 155k, ch19 139k, ch20 154k, ch21 142k; sweeps A
  125k, B 123k; second checker 141k + re-read 147k total; errata clerk 61k;
  solver 99k; about 45 minutes wall (authors launched to solve compared in
  34 minutes).

## Knowledge Check 5 — Unit 5, chapters 22–26 (November 1, 2026)

The fifth Anatomy and Physiology check, run from
`docs/briefs/anatomy-physiology/kc-run.md`. `knowledge-check-22-26.md`,
"Knowledge Check: Unit 5 — Chapters 22–26", weight 31; no chapter shifted
(chapter 27 is not yet authored; `kc weights --write` rewrote 0). 36 sections
(ch22 7, ch23 7, ch24 7, ch25 10, ch26 5), 108 items: 43 multiplechoice, 27
textin, 38 selfcheck (every one with a rubric), 0 sortbins. 23.3 has two
textins and a selfcheck (no MC); 22.6 and 26.2 have two selfchecks and one
MC; 24.5, 25.2 and 25.6 have two MC and a selfcheck. MC key slots on the
finished page: 3-option items (13) 5/4/4, 4-option items (30) 7/8/9/6.

Run shape: five Opus authors (one per chapter, launched together), five Opus
checkers (each as its author reported), two Opus reverse-recall sweeps on the
finished blocks (A ch22/23/26, B ch24/25), one Opus second checker over the
whole replacement set plus two re-reads of the 25.10 item, one blind Fable
solver, one Sonnet errata drafter, and one Sonnet close-out clerk; the parent
read every block and applied the one-line fixes itself.

- **Checker yield (hard/soft):** ch22 2/7, ch23 1/4, ch24 3/5, ch25 1/10,
  ch26 1/6 (8 hard total on 108 items).
- **Sweep yield (hard/soft):** A 6/31 (57 items), B 11/15 (51 items). Several
  hard flags were items the checkers or the parent had already found (the
  23.4↔24.4 denature twin by both checkers and both sweeps; 24.3 ketone by
  checker ch24 and sweep B; 26.3 PTH by checker ch26 soft and both sweeps
  hard; 25.8↔26.3 phosphate by checker ch25, sweep A and sweep B). The
  sweeps' own margin: 22.4 perfusion (page objective heading and hints), 22.7
  week 24 (page hints), 24.1 coenzyme distractors page-assigned, 24.6 BMR
  reverse of the page textin, 25.1 ketone twin (sibling pages' rubrics), 25.2
  page hint naming "the one-way valve", 25.7 myogenic mirror of a page MC,
  25.10 hypertonic prefix flip, 24.7 "urine" cloze.
- **Parent read:** the 22.3 obliques stem (singled out the only abdominal
  option) and the 22.6 altitude MC (premise deduced the key), both before
  the checkers reported and both confirmed by checker ch22. Nothing the
  checkers and sweeps missed.
- **Second checker:** round 1 read 26 (15 replacements, 11 rewrites), 24
  pass, 2 fail (25.10 EPO liver MC = the page's 85-percent MC with the blank
  moved; 24.3 ketone-oxidation SC clause 3 = the page's acetone textin).
  Round 2 read 3, 2 pass, 1 fail (25.10 RAAS longer-term MC: the ACE
  conversion option arguable as a second key, an upstream step among
  effects). Round 3: the 25.10 vitamin D "a hormone" MC passed. Overall 30
  reads, 27 pass, 3 fail; 25.10 took three items. Trial assembly before the
  second checker: clean; `kc leaks` 9 candidates, all vocabulary (liver ×5
  across ch24 vs the 25.10 EPO key, "about 20 percent" 22.5 distractor vs 26.1
  key, fatty acids, interstitial fluid, oblique); final page 8 candidates
  (hormone ×3, fatty acids, interstitial fluid, citrate as a 26.5 distractor
  vs the 24.3 key, oblique, about 20 percent), all vocabulary or a
  distractor, agreed by the second checker.
- **Replacements** (16 items replaced from different module sentences, type
  kept; 25.10 twice more):
  - 22.2 costal surface MC → interlobular septum (Gross Anatomy of the Lungs): etymology, costal = rib (checker ch22; parent soft).
  - 22.4 perfusion textin → nitrogen, accept N2 (Solubility of Gases in Liquids): page objective heading and hints print "ventilation and perfusion" (sweep A).
  - 22.6 hyperpnea SC → acute mountain sickness SC (High Altitude Effects): clauses 1–2 printed by the page's neural-factors rubric (checker ch22 soft, sweep A hard). Spread exception ledgered: two High Altitude Effects items, Hyperpnea exhausted by the page.
  - 22.7 week-24 MC → eighth-month surfactant MC (Weeks 24–Term): two page hints print "Weeks 24–Term" (sweep A).
  - 24.1 coenzyme MC → anabolic "fatty acids" MC (Anabolic Reactions): both distractors page-assigned to other things, elimination (sweep B).
  - 24.3 ketogenesis SC → ketone-oxidation SC, then trimmed to 2 clauses (Ketone Body Oxidation): clause 3 = page "starvation" cloze, clauses 1–2 on the 24.5 page and a key term (checker ch24, sweep B); the replacement's acetone clause was the page's acetone textin (second checker).
  - 24.4 "It denatures them" MC → sodium bicarbonate "protect the lining of the intestine" MC (opening paragraph): cross-block twin of the 23.4 selfcheck rubric clause (checkers ch23 and ch24, both sweeps).
  - 25.1 diabetes-ketones SC → urine pH SC (urine pH paragraph): 24.3/24.5 page rubrics pre-print it, twin of the ch24 ketone item (sweep B).
  - 25.7 myogenic SC → sympathetic stress vasoconstriction SC (Sympathetic Nerves): page MC states clause 1, clause 3 its mirror (sweep B). Spread exception ledgered (splanchnic textin shares the subsection; Paracrine is a table inside TGF and its NO fact is a page key).
  - 25.10 hypertonic MC → EPO liver MC (failed: the page's 85-percent MC with the blank moved) → RAAS longer-term MC (failed: ACE option arguable) → vitamin D "a hormone" MC (Vitamin D Synthesis): prefix flip of the page's hypo-osmolarity cloze with page-printed distractors (sweep B; checker ch25 soft).
  - 26.1 body-water MC → plasma's share of the ECF MC (Fluid Compartments › Extracellular Fluid): the stem's 75/45 bracketed the key (checker ch26).
  - 26.2 kidney-volume SC → diuretics SC (Role of ADH): stem gave away clauses; Role of ADH was not exhausted, so the 26.2 spread exception was removed (checker ch26).
  - 26.3 hyponatremia textin → cystic fibrosis textin (Chloride): hyper→hypo flip of the page's hypernatremia item (checker ch26, sweep A).
  - 26.3 PTH SC → insulin's redistribution of potassium SC (Potassium): phosphate clause stated by the 25.8 block stem (checker ch25, both sweeps), calcium effects printed by the 25.8 page rubric (sweep A). Angiotensin II rejected because 25.10 Practice keys both its effects; calcitonin because it would be a second key to a committed KC 05-11 item.
  - 26.4 Addison's disease textin → carbonic anhydrase textin (same paragraph): keyed on the committed knowledge-check-12-17.md (17.6), 24.1 Addison box, descriptor answered it (checker ch26 soft, parent).
  - In place (12): 22.3 obliques stem re-aimed at "push the diaphragm further into the thorax" (parent, checker ch22); 22.4 and 22.7 numeric options sorted ascending (checker ch22 soft); 22.6 altitude MC premise dropped, "only a quarter" → "the same proportion" (parent); 23.2 secretin options reordered off the page's CCK order (checker ch23 soft); 24.6 BMR SC lost the "what does BMR measure" ask and clause 1 (checker ch24 soft, sweep B hard); 24.7 vitamins SC trimmed to the fat-soluble half (checker ch24, sweep B); 25.2 oblique-ureter rubric clause 1 dropped, the page hint naming "the one-way valve" (sweep B, checker ch25); 25.4 PCT SC cut to the mitochondria half (checker ch25 hard, sweep B); 25.8 BNP stem reworded without "peptide" (checker ch25); 25.1 "listed" and 25.9 "named" referents dropped (checker ch25); 26.3 PTH phosphate trim (superseded by the replacement); 26.5 aspirin stem clause dropped (unfiled claim-pass suspicion) and distractors → antacids, laxatives, citrate, since aspirin is absent from the page sortbins and methanol was eliminable from the item above (checker ch26, sweep A, second checker).
- **Parent one-line fixes:** the in-place rewrites above, and accept lists:
  25.7 + bare "splanchnic"; 25.4 − "parietal surface" (printed in m46429, not
  the item's module); "renal lobes" (25.3), "nitrogen gas" (22.4), "duodenal
  papilla" (23.5), "Addison disease" kept out because not module-printed.
- **Cross-block leaks:** 23.4↔24.4 denature (fixed on the 24.4 side),
  25.8↔26.3 phosphate (fixed on 26.3), 24.3↔25.1 ketones twin (fixed on
  25.1), 26.4 Addison's vs KC 12–17 (fixed), 26.3 PTH vs the 25.8 page
  (fixed).
- **Spread exceptions ledgered:** 22.6 (two High Altitude Effects items),
  23.2/23.5/23.7 (two top-level body sections; nested subsections counted in
  their host), 24.4 (one body section + PKU box), 24.6 (two body sections),
  25.1 (no subsections), 25.5 (GFR, NFP, summary), 25.7 (Sympathetic Nerves
  ×2), 26.3 (two subsections of Roles of Electrolytes).
- **Blind solve:** 70 graded items (43 multiplechoice, 27 textin) answered
  cold from the 36 masked section pages by a fresh Fable solver: 70 agree, 0
  disagree, 0 flagged, 0 unrecognized, 0 missing, 0 unanswered, 0
  alsoDefensible, 0 unsure; every note read by the parent, none reporting a
  page defect (notes 47, 48 and 54 observe that "renal lobes", bare
  "parietal" and singular "splanchnic nerve" are plausible typings;
  "parietal" and the plural fold already grade correct, "renal lobes" stays
  out because m46429 never prints it). Ledger: 108 provenance notes (0 items
  without provenance, 0 unused) and 70 solve records merged (17110 records;
  `ledger:provenance` 0, prune 0); `--min-exercises` 17002 → 17110,
  `--min-replayed` 8011 → 8038 (`--min-verified` and `--min-confirmed`
  unchanged). Build: `npm test` green (953 files, 0 errors); `npm run build
  && npm run check:build` clean, 6458/20000 files, 611.4 MiB; the check page
  renders to 455,693 bytes of HTML (Unit 4: 352,806). The unit 5 route was
  added to `tests/accessibility.spec.mjs`.
- **Errata:** 2827 (m46414 §26.3 "This action increases the glomerular
  filtration rate" contradicts m46424 §25.8 "reduces both GFR and renal blood
  flow"; kept as printed, no item rests on it; found by the ch26 author,
  confirmed by the parent). Claim findings: none beyond this.
- **Lessons** (the last eight bullets of `kc-run.md` §0):
  - A replacement built on the sentence a page item already uses, with the blank moved, is the same reverse recall (25.10 EPO liver): grep the page for the SENTENCE, not only the key.
  - An upstream step is not a distractor for an effect (25.10 RAAS, ACE conversion beside two effects).
  - "Elimination by the page" is a tell the item-by-item checkers under-read (24.1, 25.10, 26.5); the sweeps and the second checker found it.
  - A sibling section page's rubric printing the fact is a reverse recall too (25.1, 26.3); keep a sweep's scope at two or three chapters.
  - Sort numeric options ascending, then recount key slots (22.4, 22.7).
  - Prefix-flip mirrors recur (26.3 hyponatremia, 25.10 hypertonic); add "no hypo-/hyper- flip of a page item" to the author's grep list.
  - Numbers stated in the stem must not bracket the key (26.1).
  - The sweeps out-yielded the checkers four to one on the margin (8 hard vs 17 hard on 108 items).
- **Costs** (tokens, including fix rounds): authors ch22 231k, ch23 226k, ch24
  232k, ch25 264k, ch26 266k; checkers ch22 152k, ch23 140k, ch24 159k, ch25
  166k, ch26 160k; sweeps A 196k, B 168k; second checker 190k (three
  rounds); errata clerk 51k; solver 444k; about 48 minutes wall (authors
  launched 18:49 to solve compared 19:37, the whole wave live at once: five
  authors, then five checkers and two sweeps, then one second checker).

## Knowledge Check 6 — Unit 6, chapters 27–28 (November 2, 2026)

The sixth and last Anatomy and Physiology check, run from
`docs/briefs/anatomy-physiology/kc-run.md`. `knowledge-check-27-28.md`,
"Knowledge Check: Unit 6 — Chapters 27–28", weight 34; no chapter shifted
(chapters 27 and 28 already carried weights 32 and 33; `kc weights --write`
rewrote 0). 10 sections (ch27 3, ch28 7), 30 items: 9 multiplechoice, 11
textin, 10 selfcheck (every one with a rubric), 0 sortbins. 27.1 has two
textins and a selfcheck, 27.2 a textin, an MC and a selfcheck, 27.3 a textin,
an MC and a selfcheck; every 28.x section has a textin, an MC and a selfcheck.
MC key slots on the finished page: 4-option items (7) 2/2/1/2, 3-option items
(2) slot 3 twice (28.2, 28.6).

Run shape: two Opus authors (ch27, ch28, launched together), two Opus checkers
(each as its author reported), one Opus reverse-recall sweep over both chapters
(30 items), one Opus second checker (two rounds), one blind Fable solver and
one Sonnet close-out clerk; no errata drafter (no new source defect found). The
parent read both blocks before the checkers reported and applied its own
one-line fixes. Prompt files came from the kit's `kc-prompts/` templates; the
author prompt gained four bullets (grep the SENTENCE and hypo-/hyper- flips;
sorted numeric options; options all effects/steps/structures and
elimination-by-page; sibling-page rubrics).

- **Checker yield (hard/soft):** ch27 0/4 (9 items), ch28 0/9 (21 items); 0
  hard and 13 soft on 30 items. ch27: 27.2 rubric clause 4 restating the stem;
  27.3 sortbins = the table the page footer rejected; 27.3 spread exception;
  BPH accept list. ch28: two cross-unit twins (28.2 Wharton's jelly and the
  4.3 cloze; 28.2 apoptosis and the 8.5 cloze); 28.3 "lower regions of the
  body" leaving the key the only lower-body option; 28.6 "non-lactating" vs the
  glandular distractors (kept); 28.6 rubric clauses 1-2 repeating the stem;
  28.7 "much more rare" without its comparator; 28.5 Apgar provenance label;
  28.3 primitive gut also keyed on the 28.2 page for a different fact (kept);
  "monosomy X" not accepted (not printed).
- **Sweep yield (hard/soft):** one sweep, 1/8 on 30 items. Hard: the 27.2
  rubric clause (already dropped by the parent). Soft: the 27.3 sortbins, 28.3
  primitive gut, 28.5 fossa ovalis stem reusing the page selfcheck's setup
  sentence (page never prints the key; kept), 28.1 page hint pointing at the
  survival sentence without the duration, brown fat / leptin vocabulary, BPH
  stem paraphrasing roots, three selfcheck stems repeating parts of their
  rubric clauses.
- **Parent read:** found the 27.2 rubric clause before the checker and sweep
  reported (all three agree); judged the 28.3 primitive-gut and 28.5
  fossa-ovalis notes soft (different fact; key not on the page). Nothing beyond
  the checkers and sweep.
- **Second checker:** round 1 read 7 (3 replacements, 4 in-place rewrites), 6
  pass, 1 fail (the 28.2 intestines-loop MC's distractor "the chorionic
  cavity" is not printed in m46319; it is 28.1's term). Round 2 (that item with
  three options) passed. Overall 8 reads, 7 pass, 1 fail. It also ruled the
  28.2 "active transport" textin a clean key (two words, printed, named
  process; the page's Source note under the placenta table is body prose, not a
  Practice passage). Trial assembly before the second checker: verify-section
  clean, `kc leaks` 0 candidates; final page 0 candidates.
- **Replacements** (3 items replaced from different module sentences):
  - 27.3 secondary-sex-characteristics sortbins → "first physical sign of puberty in males" MC, key "growth of the testes" (Puberty › Signs of Puberty): the 27.3 page footer had rejected a sortbins of this table because its members sort without the module (checker ch27 soft, sweep soft; parent ruled replace). Type change sortbins → multiplechoice, parent-authorised; the 27.3 spread exception stands.
  - 28.2 Wharton's jelly textin → "amino acids and iron … moved across the placenta by ________" = active transport (Development of the Placenta): cross-unit twin of the 4.3 page cloze (checker ch28). The parent barred "decidua basalis" because the 28.2 page keys "decidual cells".
  - 28.2 apoptosis MC → "into which structure do the intestines temporarily loop" = the umbilical cord (Organogenesis): cross-unit twin of the 8.5 page cloze (checker ch28). Round 2 dropped "the chorionic cavity" (not in m46319); three options.
  - In place (4): 27.2 birth-control SC rubric clause 4 dropped (parent; checker ch27, sweep); 28.3 internal-iliac MC stem lost "into the lower regions of the body" (checker ch28); 28.6 bilirubin SC clauses 1-2 cut to "has laxative properties" / "through the excretion of bile" (checker ch28); 28.7 dominant-lethal SC stem opens "Compared with recessive lethal inheritance patterns," (checker ch28).
- **Parent one-line fixes:** the 27.2 clause drop and the 28.2 "chorionic
  cavity" drop (both on the scratch pages); accept lists unchanged (BPH keeps
  only "BPH"; "prostatic hyperplasia", "benign prostatic hypertrophy" and
  "monosomy X" kept out because not module-printed; "dropping" accepted for
  lightening from the glossary).
- **Cross-block leaks:** none within the unit (`kc leaks` 0 on both blocks, the
  trial and the final page; no double key, no twin between ch27 and ch28). The
  ch27 author flagged that the 27.3 bipotential rubric would leak
  "bipotential" if ch28 keyed it; ch28 did not.
- **Spread exceptions ledgered:** 27.3 (m46408 has two top-level subsections;
  the leptin textin and the puberty MC both sit under Puberty, the MC in its
  nested Signs of Puberty). None in ch28.
- **Blind solve:** 20 graded items (9 multiplechoice, 11 textin) answered by
  one fresh Fable solver from the 10 masked section pages: 20 agree, 0
  disagree, 1 alsoDefensible (28.6 latent period vs "let-down"), adjudicated by
  the parent against m46325 (the parenthetical attaches "the latent period" to
  the interval and the glossary defines the let-down reflex as the release of
  milk, the interval's endpoint; key stands, no accept added), 0 unsure. The
  solver also reported, outside its items, the 28.5 Practice "both a and b"
  option form over unlettered options; already reviewed in
  `docs/openstax-errata.md` (m46335, "Not an erratum: kept as printed"), so no
  action. No re-solve was needed (no item edited after the solve).
- **Errata:** none new. Existing entries followed: 2828 ("sac" in the 27.1
  model answer); sentences behind 2833, 2834, 2845, 2848, 2849-2862 avoided.
  The 28.2 active-transport item rests on the body sentence erratum 2862 cites
  as the correct account (the table row is the defect). Claim findings: none.
- **Lessons** (the last four bullets of `kc-run.md` §0):
  - Cross-unit twins exist and the unit-scoped sweep cannot see them (28.2 Wharton's jelly and 4.3, apoptosis and 8.5): grep every key and accept member against every section page of the book.
  - A section page's footer can rule a sortbins out (27.3): read declined-item clauses before building a table item; the replacement may change type.
  - A distractor must be printed in the item's own module ("the chorionic cavity" was 28.1's term).
  - Three readers converge on a rubric clause that restates its stem (27.2, 28.6): cut to the verbatim substring that carries the new content.
- **Costs** (tokens, including fix rounds): authors ~186k (ch27) and ~199k
  (ch28); checkers ~119k and ~152k; sweep ~124k; second checker ~114k over two
  rounds; solver ~193k; close-out clerk ~62k. About 28 minutes wall from the
  authors' launch (14:47) to the solve compared (15:15), trial assembly clean
  at 15:12 (the shortest check run; 10 sections), plus the close-out.

## Examples moved from the playbook (October 13, 2026)

Cut verbatim from `docs/subjects/anatomy-physiology.md`.

```
content/life-health-sciences/anatomy-physiology/_index.md                      book cover
content/life-health-sciences/anatomy-physiology/NN-<chapter-slug>/_index.md    chapter landing (intro module)
content/life-health-sciences/anatomy-physiology/NN-<chapter-slug>/NN-<section-slug>.md
static/media/anatomy-physiology/<stem>-<width>.webp                            vendored figures
data/media/anatomy-physiology.json                                             media manifest
```

`NN` is the upstream chapter number (01–28) and, inside a chapter, the
upstream section number. **The book's structure is the source's structure,
for all six units**, as for Biology 2e: the cover lists each authored
chapter under a `### Unit N: <title>` heading inside `## Chapters`, in
source order with the source's titles; `build-map` records the grouping as
the book's `units` list in `data/openstax/source-map.json`; `verify-map`
checks it; the sidebar nests chapters under their unit; URLs do not carry
the unit. A chapter moves from the cover's "Planned contents" list to its
unit heading when its first section lands, never earlier. The lock's
`authoringStatus` is `in-progress` and becomes `complete` when the 169th
section lands. That flip is a close-out step of its own, pinned in: the
lock's `authoringStatus`, the cover's `authoring_status` frontmatter (`npm
run source:verify` requires it to equal the lock's word for word, and to be
absent once the lock says `complete`), the assertions in
`tools/source/openstax-source.test.mjs`, and the status prose in
`AGENTS.md`, `README.md`, and `docs/source/openstax-source-workflow.md`.
The chapter landing carries the intro module's paragraph and splash photo
plus the chapter-objectives note as a list.

## What is the same as Biology 2e

In every respect that shaped a Microbiology rule, this book is
Biology-shaped, so the baseline applies as written:

- **Every exercise carries a `<solution>`** — 1,226 of 1,226 (714 Review
  Questions keyed by letter, 370 Critical Thinking model answers, 142
  Interactive Link answers). `verify-source-keys` should report no
  `unkeyed` status, and `unmatched` only for a question an author writes
  from a feature box.
- **A per-module `<glossary>`** in 168 of the 169 sections; `## Key terms`
  is built from it, one bulleted item per definition in source order, and
  the `textin` recall items come from it. The one section without a
  glossary is 17.11 *Development and Aging of the Endocrine System*
  (`m46658`): no `## Key terms` block, no recall items, and the footer says
  so. Body `<term>` tags (all class-less) outnumber the definitions two to
  one, so a bolded term is not evidence of a key term — the glossary is.
- **Review Questions are four-option `multiplechoice`** (706 of 714). Six
  items in chapter 25 have two options, one has three, one has five: keep
  the source's option count.
- **Critical Thinking Questions → `selfcheck`** with the source solution as
  the model answer; **a `section.summary` per section**; comparison tables
  → `sortbins` under the baseline's both-orientations rule (expect
  merged-cell transcription work; 2.5's functional-groups table has
  structure *images* in its cells, which must be vendored or the table
  restructured).
- The practice floor is **3 exercises per objective group and 8 per section**,
  with `distinctItems` on, published in `BOOK_RULES` as the
  `life-health-sciences/anatomy-physiology` profile.
- **Figures** use `<figure>` + `<media alt>` + `<image>` with occasional
  `<subfigure>`s — the same `mediafigure` pipeline; `npm run
  source:media -- --book anatomy-physiology --chapter N` vendors a
  chapter's images. The checkout is blobless and excludes `media/`; the
  tool reads each blob from the pinned commit over the network.
- **Math** is minor: 59 `<m:math>` elements in 13 modules (2.3, 20.2, 22.5,
  26.3, 26.4, the renal sections), transcribed with the baseline's notation
  rules.

Lessons *(chapters 1–2 and their Opus re-review, September 22, 2026)* —
baseline rules this book's vocabulary makes easy to break:

- **The "directly above" leak is the top class, and stems are the gap.**
  Nothing in the item directly above a `textin` — its stem, its options,
  OR its hint — prints the `textin`'s key, or its root, singular, or plural
  (X-rays/X-ray, prone/supine, thoracic cavity). Source stems and options
  are never edited; order the group so every recall item comes before the
  items that print its key, and word hints by role, not by term. Grep the
  Practice block for every `textin` key before filing.
- **A hint says WHERE to look — the subsection, figure, or table — never
  the key, a root or derivative of it (*pronation* for prone, *nutrient*
  for micronutrients), the fact the correct option asserts, or a fact the
  module never states** (e.g. "uracil is a pyrimidine and appears in only
  one nucleic acid" above options B and C). Read every hint against its own
  key and options, and against the stem, options, and hint of the item
  above; the checker reads them again.
- **Headline glossary terms are not recall items.** A term that sibling
  items necessarily print (1.1's *anatomy* and *physiology*; 1.5's
  *negative*/*positive feedback*) stays a Key-terms bullet only; the footer
  names the exclusion and the mechanism, not just the count. The same holds
  for a term a source Review Question on the page already keys
  (life-sciences "Each thing once"); a term the group's own objective
  heading or the page title prints is avoided when the objective offers
  another, as a preference, not a defect (life-sciences "Text recall").
- **Footer numbers come from a tally, never from memory.** The floor is 3
  per objective and 8 per section — never quote 12 or 15. Every
  figure-reference edit ("see the figure below, panel a" for a `<link>`) is
  a disclosed departure; a dropped one is a defect.
- **Figures are described from the drawing, never from the source alt or
  from memory.** A source alt reused as a `longdesc` is read against the
  image first; left/right is the subject's (1.6's arm arrow is on the
  woman's LEFT arm); bands, views, and panels are counted in the image.
- **A one-word typo is footer + ledger only, never a Source note** (core §0
  rule 4); a claim-level correction gets one. A figure's file name is not
  reader-visible content and gets no note.
- **Lint-enforced since September 22, 2026:** HTML entities in shortcode
  params; ASCII chemistry (`H2O`, `Na+`) anywhere on a page, alts included —
  Unicode sub/superscripts only; an MC option above a `textin` that prints
  its key; an acronym spelled out before its blank; a hint that prints the
  key; a `textin` key in its own hint or in the preceding item; a `textin`
  hint word built on a five-letter-plus key's root (*pronation* for
  `prone`); an MC hint naming a subsection whose title is the key. The fact
  the correct option asserts, a fact the module never states, and other
  paraphrases remain the author's and checker's.
- **Source section titles vary** ("Review Chapter", "Critical Thinking
  Question" in 1.6) — they are the same `multiple-choice` /
  `free-response` classes.
- **A source file name with parentheses** (`102_Organ_Systems_of_Body(Page1).jpg`)
  is folded to `…-Page1` by `vendor-media`, because Hugo percent-encodes the
  parentheses and the build audit then cannot match the variant file
  *(pilot)*.

## Standing decisions closed (October 27, 2026)

Derek asked for every item the runs had left "open for Derek" and ruled
that the parent decides them. Two touch this book's pages. **Re-key Source
notes**: a Source note directly under a multiple choice never prints the
key; it names the source's option by position, says the page keys a
different option, and leaves the naming clause and the reasoning to the
footer, which every such footer already carried. The notes under 6.3 (two),
19.2, 19.5, 22.1, 22.2, and Biology 45.4 were rewritten to that form, the
replaced-option notes under 9.1 and 16.5 stopped naming the option the page
prints in the key's place, and the lint now rejects a note under a multiple
choice that prints the item's key (`docs/subjects/life-sciences.md`,
"Multiple choice"; the chapter 19 and 22 playbook bullets). **21.7's
natural-antibodies item** stays keyed to the source's "immunity to
environmental bacteria" with its Reviewed-not-errata line; the hint points
at the nearest module sentence and the key is the standard account. The
grader's new hyphen fold (`docs/history/authoring-playbook.md`, same date)
stripped the hyphenated accept members this book's pages had listed under
the old rule, their ledger records carried.

## Completion audit record (November 2, 2026)

After the sixth and last Knowledge Check landed (commit f13d403), the book
got the one pass the per-section gates do not perform (life-sciences
"Completion audit"): a cold random sample read by fresh Opus checkers,
one per unit, briefed to answer each graded item from the module or the
masked page and write the answer down BEFORE opening the live page, then
to compare key, options, accept list, and hint against the page and the
raw CNXML; to answer each sampled selfcheck before reading its model
answer and rubric; and to read every sampled image by inventory before
reading its alt, `longdesc`, or caption. The draw (seed 20261102,
stratified by unit, floors of 15 items, 4 selfchecks, and 7 figures per
unit) was 155 graded items (82 multiple choice, 71 `textin`, 2
`sortbins`), 32 selfchecks, and 64 figures of the book's 2,168 graded
items, 612 selfchecks, and 724 figures on 175 pages. The six answer files
were machine-graded with `solve-check compare` against the live keys and
every flag was verified by the parent on the module or the image.

- **Keys:** 155 of 155 cold answers agree with the live key; 0
  disagreements, 0 double keys, 0 unprinted distractors, 0 dishonest
  conversions. Four "also defensible" notes were all already settled:
  4.3's "Wharton's jelly" is an accept member of the mucous-connective-
  tissue cloze; 21.7's "lymphoma" and 22.6's "low partial pressure of
  oxygen" are Reviewed-not-errata rulings; 13.2's "medulla" for the
  cerebellum's major input is the inferior olive's minor contribution and
  the source's "major input" settles the pons.
- **Items fixed (page-introduced, no erratum):** 2.3's energy cloze
  printed "chemical bonds" over the key "chemical energy", so the stem was
  rewritten from the module's defining sentence ("stored in the bonds
  between atoms and molecules, invested when those bonds form and released
  when they break"); 25.4's charge cloze opened "these pores" with no
  referent, now "the pores of the filtration membrane"; both re-solved
  blind by a fresh solver. Two module-printed accept members were added
  (3.1 "water fearing", the module's own gloss for *hydrophobic*; 10.4
  "staircase" without its head noun). Two hints were corrected to say
  where the fact actually is: 11.4's diaphragm-and-scalene item pointed at
  a thorax table that lists no scalenes (the scalenes' "contribute to deep
  inhalation" is in 11.3), and 18.4's neutrophil-count selfcheck pointed at
  a paragraph that prints no 1,800-per-µL cutoff (it is the neutrophil row
  of 18.3's formed-elements table). The four accept and hint edits carried
  their ledger records (`ledger:carry`); the two stem edits re-hashed and
  were re-solved.
- **Not changed, by the module-printed-accept rule:** "ductus arteriosus
  shunt" (28.3), "hind milk" (28.6), "surface area:volume" (28.1), and
  "pitting edema" (26.1) are not printed by their modules; the learner's
  fuller forms are noted here as the class a future grader fold could take.
  A 6.4 Source note that names the source's dropped option "bone
  remodeling" three groups above a cloze accepting *remodeling* stays: the
  body prints the word throughout.
- **Selfchecks:** 32 read, 0 model-answer or rubric defects; every model
  answer is the source solution or a footer-disclosed edit of it.
- **Figures:** 64 read image-first, 2 `longdesc` defects, both
  page-introduced and both verified on the image: 27.2's cell-cycle and
  HPV figure described "a red p53 inhibitor" where the art draws the
  inhibitor green on a pink p53; 11.6's gluteal figure described the
  posterior view's Adductor group leader ending "on the medial side of the
  upper thigh" where it ends on the muscle against the exposed femur shaft,
  and the second Gluteus maximus (cut) leader ending on a cut edge where it
  ends on the tendon. One defect in 32 figures, against Biology's 1 in 12
  and Microbiology's 1 in 13 at their audits; no flag was inherited from a
  source alt, so no erratum. Five checkers reported one figure or
  selfcheck each that was not fully cold (a source solution or alt seen in
  a grep before the answer was written); those are recorded in the reports.
- **Other gates:** `source:check --bundle anatomy-physiology` 28/28
  chapters, 169/169 sections, 577/577 headings; `npm test`,
  `verify:replay`, `build` (6,569 files, 624.6 MiB), and `check:build`
  green; `source:verify` prints every book complete.
  `check:external-links` flagged 33 destinations on this book's pages:
  17 bot walls (403/406) kept as printed; the "dead" eight are either
  already un-linked and footer-disclosed by their chapter runs (7.2, 18.1,
  20.1) or answer 403/406 to a full GET with a browser user agent (the
  CDC and cancer.org citations) and are kept; six "unreachable" are
  redirect chains that never land (8.2's and 8.4's three, disclosed;
  13.2's Scientific American loop; 12.2's Michigan slide; 5.4's career
  site with an invalid certificate) and two HTTP 500s (9.3, disclosed) are
  kept, since only a confirmed 404 is un-linked.
- **Close-out gap:** the status word had been flipped in its six pinned
  places, but the reader-visible prose had not — the cover still carried
  the "This book is being written" callout and the shelf page said the
  book was being written, in its paragraph and on its card. Both fixed,
  and `tools/build/documentation.test.mjs` now fails a complete book's
  cover or an all-complete shelf that says so.
- **Figure-alt pass waived (Derek, November 2, 2026).** The baseline had
  required the book-wide image-first alt pass at completion even for this
  book. Derek ruled that a book authored under the triple check — per-
  section Opus checker reading every figure by inventory, blind solve,
  claim pass — does not run it; the pass was the repair for the two books
  written before that discipline, and this audit's figure sample (one
  `longdesc` detail defect in 32, no alt defect, nothing touching a graded
  answer) is the completion measure. The kit and the earlier books'
  pass records moved to `docs/archive/`, so a future run does not load
  them; the pass can be re-run from there if a later measurement calls
  for it. The book is closed.

## Greek letters and their names fold in the grader (November 26, 2026)

The text grader now reads a Greek letter as its name
(`docs/history/authoring-playbook.md`, "Grader Greek-letter fold"), so
three accept members became duplicates and were removed: `α-adrenergic`
(15.2, beside `alpha-adrenergic`), `beta-oxidation` (24.1, beside the key
`β-oxidation`), and `β-hydroxy-β-methylglutaryl CoA` (24.3, beside its
spelled-out form). The records carried. 17.9's `delta cell` and 24.5's
`alpha cells` and `beta cells` now grade the letter typed for the name.

## The run recipe and the Knowledge Check recipe consolidated (December 4, 2026)

With the Chemistry 16–17 block (`docs/history/chemistry.md`, same date): `docs/briefs/anatomy-physiology/run.md` 6,528 → 6,304 words (64 cuts: `*(chapter N)*` tags, dates, two stories) and `kc-run.md` 3,236 → 2,778 (24 cuts: the opening paragraph's per-run tallies for Units 2–6 and every "(Unit N, date)" tag). Only provenance moved; every rule and its instance stays, and a second reader that read every hunk found nothing lost. `kc-prompts/closeout-clerk.md` now asks for an untagged lesson bullet and sends a run's counts to this file only; "(Unit 4)" stays on "The sweeps carried the hard yield". The "rules, not their history" test reads `kc-run.md`. The text removed, verbatim:

### Text removed from docs/briefs/anatomy-physiology/run.md, verbatim

Diff base: `the document as it stood at commit a7e57e21`. Each entry: the ledger row, the old line, the text taken out (between the fences, exactly, leading whitespace and line breaks included) and, where the cut left a seam, what stands in its place.

#### Running an Anatomy and Physiology chapter — the parent's recipe

**1. line 9 — This is the orchestrator's checklist for "author chapter N …** (history)

````
 (Derek kept them, September 23, 2026)
````

**2. line 13 — This kit descends from the Microbiology kit ( …** (history)

````
retired September 26, 2026,
with that book complete
````

In its place:

````
retired
with that book complete
````

#### 0. Shape, and why

**3. line 41 — **Work from the packet list, not an agent's totals**** (history)

````
 *(September 23,
  2026)*
````

**4. line 46 — **Agents sharing `$SP` name their helper files by unit**** (history)

````
 *(September 23, 2026)*
````

**5. line 63 — **Launch in a rolling window, about ten to twelve agents live**** (history)

````
 (chapter 13: a 2:30 am reset killed four checkers and the
  claim pass at once; all five resumed by `SendMessage` and lost
  nothing)
````

**6. line 80 — **Scripts that edit a page or data file**** (history)

````
 *(chapter 24)*
````

#### 1. Before the wave

**7. line 124 — **Delegated:**** (history)

````
 *(chapter 13)*
````

**8. line 128 — **Delegated:**** (history)

````
 *(chapter 27)*
````

**9. line 131 — **Delegated:**** (history)

````
 *(chapter 16)*
````

**10. line 136 — **Interactive Link**** (history)

````
 *(chapter 25)*
````

**11. line 173 — **Disorders of the Joints.**** (history)

````
 *(chapter 15)*
````

**12. line 177 — **Disorders of the Joints.**** (history)

````
 *(chapter 16)*
````

**13. line 183 — **Disorders of the Joints.**** (history)

````
 *(chapter 16, two items)*
````

**14. line 191 — **Disorders of the Joints.**** (history)

````
, *chapter 4*)
````

In its place:

````
)
````

**15. line 205 — **and never Part B's inference about the image either**** (history)

````
 *(chapter 6)*
````

**16. line 212 — **and never Part B's inference about the image either**** (history)

````
 *(chapter 12)*
````

**17. line 217 — **and never Part B's inference about the image either**** (history)

````
 *(chapter 9)*
````

**18. line 226 — **and never Part B's inference about the image either**** (history)

````
 *(chapter 14)*
````

**19. line 234 — **and never Part B's inference about the image either**** (history)

````

   *(chapter 18)*
````

**20. line 240 — **and never Part B's inference about the image either**** (history)

````
 *(chapter 18)*
````

**21. line 247 — **and never Part B's inference about the image either**** (history)

````
 *(chapter 14)*
````

**22. line 253 — **and never Part B's inference about the image either**** (history)

````
 *(chapter 17)*
````

**23. line 256 — **and never Part B's inference about the image either**** (history)

````

   *(chapter 25)*
````

**24. line 262 — **and never Part B's inference about the image either**** (history)

````
 *(chapter 28)*
````

**25. line 267 — **and never Part B's inference about the image either**** (history)

````
 *(chapter 27)*
````

**26. line 277 — The parent's own prep work is then: the baseline, …** (history)

````
 *(September 12, 2026)*
````

#### 2. The wave

**27. line 295 — As each author reports: launch its checker (one Author-kind …** (history)

````
 *(chapter 7)*
````

**28. line 308 — **A prompt line naming one item for "specific attention" narrows a check**** (history)

````

*(chapter 16)*
````

**29. line 313 — **A prompt line naming one item for "specific attention" narrows a check**** (history)

````
 *(chapter 26)*
````

**30. line 317 — **A prompt line naming one item for "specific attention" narrows a check**** (history)

````
 *(chapter 16)*
````

**31. line 317 — **A prompt line naming one item for "specific attention" narrows a check**** (history)

````
 *(chapter 22)*
````

**32. line 317 — **A prompt line naming one item for "specific attention" narrows a check**** (history)

````
 *(chapter 23)*
````

**33. line 323 — After the last author reports, run `node tools/source/openstax-source.mjs build-map` …** (history)

````
 *(chapter 9)*
````

**34. line 334 — Checker defects go back to the page's author by …** (history)

````
 *(chapter
10)*
````

**35. line 344 — Checker defects go back to the page's author by …** (history)

````
 *(chapter 14)*
````

**36. line 348 — Checker defects go back to the page's author by …** (history)

````
 *(chapter 25)*
````

**37. line 350 — Checker defects go back to the page's author by …** (history)

````
 *(chapter 6; the author caught it)*
````

**38. line 354 — Checker defects go back to the page's author by …** (history)

````
 *(chapter 6,
three of seven authors)*
````

**39. line 359 — Checker defects go back to the page's author by …** (history)

````
 *(chapter
19)*
````

**40. line 364 — Checker defects go back to the page's author by …** (history)

````
 *(chapter 20)*
````

**41. line 369 — Checker defects go back to the page's author by …** (history)

````
 *(chapter 20)*
````

**42. line 371 — Checker defects go back to the page's author by …** (history)

````

*(chapter 23)*
````

**43. line 375 — Checker defects go back to the page's author by …** (history)

````
 *(chapter 26)*
````

**44. line 380 — Checker defects go back to the page's author by …** (history)

````

*(chapter 21)*
````

**45. line 383 — Checker defects go back to the page's author by …** (history)

````
 *(chapter 21)*
````

**46. line 400 — **Read every author's report for the words "dropped", "omitted", "duplic**** (history)

````
 *(chapter 26)*
````

**47. line 405 — A verifier "page wording" verdict (28.2's "surface view" for …** (history)

````
 *(chapter 28)*
````

**48. line 409 — A verifier "page wording" verdict (28.2's "surface view" for …** (history)

````
, *chapter 13*;
````

In its place:

````
;
````

**49. line 418 — A verifier "page wording" verdict (28.2's "surface view" for …** (history)

````
 *(chapter 3)*
````

**50. line 422 — A verifier "page wording" verdict (28.2's "surface view" for …** (history)

````

*(chapter 15)*
````

**51. line 424 — A verifier "page wording" verdict (28.2's "surface view" for …** (history)

````
resumable (chapter 4), else
````

In its place:

````
resumable, else
````

#### 3. The blind solve

**52. line 454 — Every disagreement or flag gets an `adjudicated` note settled …** (history)

````
 *(chapter 25)*
````

**53. line 476 — Every disagreement or flag gets an `adjudicated` note settled …** (history)

````
 *(chapter 7: two of 63)*
````

**54. line 485 — Every disagreement or flag gets an `adjudicated` note settled …** (history)

````

*(chapter 17)*
````

**55. line 489 — Every disagreement or flag gets an `adjudicated` note settled …** (history)

````
 *(chapter 8: 44 for 42)*
````

#### 4. Close-out, in this order

**56. line 502 — **on Opus**** (history)

````
 — Derek, September 23, 2026)
````

In its place:

````
)
````

**57. line 532 — Pins: chapter and section counts are NOT restated in …** (history)

````
 *(chapter 9)*
````

**58. line 535 — Pins: chapter and section counts are NOT restated in …** (history)

````
 *(chapter 5)*
````

**59. line 545 — Pins: chapter and section counts are NOT restated in …** (history)

````
 *(chapter 28, the book's last)*
````

**60. line 562 — `python3 tools/verify/rebuild-ledger-results.py --results $SP/ledger-results --out $SP/ledger-results-fixed --book life-health-sciences/anatomy-physiology` (rebuilds …** (history)

````
(Chapters 1–2 lost every graded item's author note to a compare merged
   last, before merges were order-independent; their notes were
   regenerated this way on September 26, 2026.) 
````

**61. line 575 — `python3 tools/verify/rebuild-ledger-results.py --results $SP/ledger-results --out $SP/ledger-results-fixed --book life-health-sciences/anatomy-physiology` (rebuilds …** (history)

````

   *(chapter 28, resumed after a pause)*
````

**62. line 582 — `npm run check:external-links` BEFORE the errata drafter (step 0b), …** (history)

````
 *(chapter 7: the printed URL
   answered 200; the References link was the dead one)*
````

**63. line 602 — Commit the run's own files at a green close-out …** (history)

````
; Derek, October 24, 2026)
````

In its place:

````
)
````

**64. line 607 — Commit the run's own files at a green close-out …** (history)

````
(set October 20, 2026; the one-off form
````

In its place:

````
(the one-off form
````

### Text removed from docs/briefs/anatomy-physiology/kc-run.md, verbatim

Diff base: `the document as it stood at commit a7e57e21`. Each entry: the ledger row, the old line, the text taken out (between the fences, exactly, leading whitespace and line breaks included) and, where the cut left a seam, what stands in its place.

#### Running an Anatomy and Physiology unit Knowledge Check — the parent's recipe

**1. line 13 — The orchestrator's checklist for "author the Unit N Knowledge …** (history)

````
(October 14, 2026,
`docs/history/anatomy-physiology.md` "Knowledge Check 1")
````

In its place:

````
(`docs/history/anatomy-physiology.md` "Knowledge Check 1")
````

**2. line 24 — It is distilled from the thirteen life-sciences check runs … (the opening paragraph)** (history)

````
 The second run, Unit 2 (October 20, 2026, 43 sections,
129 items, "Knowledge Check 2" in the history), measured: checkers 12 hard
and about 45 soft across seven chapters, sweeps 4 hard, the parent read 1
(a cross-chapter twin), second checker 4 of 40 then 1 of 9 soft, blind solve
87/87 with 0 alsoDefensible, no errata; the sweep and cross-block lessons
below come from it. The third run, Unit 3 (October 25, 2026, 32 sections,
96 items, "Knowledge Check 3" in the history), measured: checkers 6 hard and
about 27 soft across six chapters, sweeps 10 hard, eight items replaced and
two rewritten in place, second checker 6 of 24 failed (all applied by the parent), blind solve 65/65 with
0 alsoDefensible, no errata, about 2 h 15 min wall. The fourth run, Unit 4
(October 27, 2026, 24 sections, 72 items, "Knowledge Check 4" in the
history), measured: checkers 0 hard and 19 soft across four chapters, sweeps
2 hard and 8 soft, seven items replaced and three rewritten in place, second
checker 1 of 10 failed (then the re-read of its replacement passed), blind
solve 48/48 with 0 alsoDefensible, two errata (2577, 2578), about 45 minutes
wall. The fifth run, Unit 5 (November 1, 2026, 36 sections, 108 items,
"Knowledge Check 5" in the history), measured: checkers 8 hard and 32 soft
across five chapters, sweeps 17 hard and 46 soft, sixteen items replaced
(25.10 twice more) and twelve rewritten in place, second checker 3 of 30
failed (two on 25.10, one on 24.3, all applied), blind solve 70/70 with 0
alsoDefensible, one erratum (2827), about 48 minutes wall. The sixth run,
Unit 6 (November 2, 2026, 10 sections, 30 items, "Knowledge Check 6" in the
history), measured: checkers 0 hard and 13 soft across two chapters, sweep 1
hard and 8 soft, three items replaced and four rewritten in place, second
checker 1 of 8 reads failed (then the re-read passed), blind solve 20/20 with 1
alsoDefensible (kept), no new errata, about 28 minutes wall to the solve compared.
````

#### 0. What the runs measured

**3. line 78 — **Grep the page's frontmatter `description` and objective headings first**** (history)

````
 (Unit 2, October 20, 2026)
````

**4. line 104 — **Checkers and sweeps converge; the sweeps' margin is page-side**** (history)

````

  (Unit 3, October 25, 2026)
````

**5. line 109 — **A feature box sits in its host subsection for the spread rule**** (history)

````
 (Unit 3,
  October 25, 2026: 15.4, 13.3)
````

In its place:

````
 (15.4, 13.3)
````

**6. line 112 — **A descriptive key's stem must not paraphrase the name**** (history)

````
 (Unit 3,
  October 25, 2026)
````

**7. line 116 — **The second checker reads the neighbours of a replacement**** (history)

````
 (Unit 3,
  October 25, 2026)
````

**8. line 121 — **A replacement's spread is checked against the CNXML nesting of the hos**** (history)

````
 (Unit 4, October 27, 2026)
````

**9. line 125 — **A key reused for a second fact is a double key, not a twin**** (history)

````
 (Unit 4,
  October 27, 2026)
````

**10. line 129 — **The sweeps carried the hard yield**** (history)

````
 (Unit 4, October 27, 2026)
````

**11. line 134 — **An accept member that is an ordinary word grades a guess correct**** (history)

````
 (Unit
  4, October 27, 2026)
````

**12. line 138 — **A replacement built on the sentence a page item already uses, with the**** (history)

````
 (Unit 5, November 1, 2026)
````

**13. line 144 — **An upstream step is not a distractor for an effect**** (history)

````
 (Unit 5, November 1,
  2026)
````

**14. line 150 — **"Elimination by the page" is a tell the item-by-item checkers under-re**** (history)

````

  (Unit 5, November 1, 2026)
````

**15. line 158 — **A sibling section page's rubric printing the fact is a reverse recall **** (history)

````
 (Unit 5, November 1, 2026)
````

**16. line 163 — **Sort numeric options**** (history)

````
 (Unit 5, November 1, 2026)
````

**17. line 167 — **Prefix-flip mirrors recur**** (history)

````
 (Unit 5, November 1, 2026; Unit 4's
  hypervolemia lesson)
````

**18. line 172 — **Numbers stated in the stem must not bracket the key**** (history)

````
 (Unit 5, November
  1, 2026)
````

**19. line 177 — **The sweeps out-yielded the checkers four to one on the margin**** (history)

````
 (Unit 5,
  November 1, 2026)
````

**20. line 184 — **Cross-unit twins exist and the unit-scoped sweep cannot see them**** (history)

````
 (Unit 6,
  November 2, 2026)
````

**21. line 190 — **A section page's footer can rule a sortbins out**** (history)

````
 (Unit 6, November 2,
  2026)
````

**22. line 195 — **A distractor must be printed in the item's own module**** (history)

````
 (Unit 6, November
  2, 2026)
````

**23. line 200 — **Three readers converge on a rubric clause that restates its stem**** (history)

````
 (Unit 6,
  November 2, 2026)
````

#### 2. The wave

**24. line 232 — The prompt files below live in `kc-prompts/` beside this …** (history)

````
 (Unit 5, November 1, 2026)
````

## Rubric clauses that only restate the stem — the `stem-premise-checkpoint` lint switched on (December 9, 2026)

Done inside the Chemistry Section 18.10 run (`docs/history/chemistry.md`,
that entry, recommendation 3), by `docs/re-review/README.md`. The lint
(`tools/lint/chemistry-ch13b.mjs`) reports a self-check rubric clause
whose content words all come from the stem's own premise. One Opus agent
fixed this book's hits — the clause cut, or cut and the remaining clause
split to keep two, or replaced by a run of the model answer — on
8 page(s): `04-the-tissue-level-of-organization/04-muscle-tissue-and-motion.md`, `10-muscle-tissue/08-smooth-muscle.md`, `11-the-muscular-system/01-interactions-of-skeletal-muscles-their-fascicle-arrangement-and-their-lever-systems.md`, `20-the-cardiovascular-system-blood-vessels-and-circulation/01-structure-and-function-of-blood-vessels.md`, `24-metabolism-and-nutrition/04-protein-metabolism.md`, `25-the-urinary-system/02-gross-anatomy-of-urine-transport.md`, `26-fluid-electrolyte-and-acid-base-balance/02-water-balance.md`, `knowledge-check-05-11.md`. No stem, hint, or
model answer changed; each item's ledger record was carried by a script
that asserts the question, the hint, and the model answer byte for byte.
The lint is now on for this book (`CH13B_LINTS_LIFE_SCIENCES`).
Three one-point answers (10.8, 20.1, 25.2) were split to keep the two-clause minimum; whether such a rubric may carry one clause is open for Derek in the Chemistry entry. `npm test` green at that run's close-out.

## The key-print lint switched on for every book (December 20, 2026)

The lint that refuses a Source note or a footer printing a key is an error
on this book. Its two hits were reworded: 9.1's note no longer names the
joint that stands in the source's place, and 17.8's note no longer names
the hormone a later item keys. The run, with the other books' 57 clauses, is recorded in
`docs/history/math.md` under the same heading date.

## Source notes put in the documented form on the life-sciences shelf (December 23, 2026)

Asked for by Derek from the "For Derek" list of Calculus Volume 3, Chapter 6
(`docs/history/math.md`, items 2 and 3), and run by `docs/re-review/README.md`
as a form sweep: no key, option, hint, or figure changed.

- **587 notes on 264 pages** now read `*Source note:* The …`, each a paragraph
  of its own: Anatomy and Physiology 422 on 137 pages, Biology 98 on 77,
  Microbiology 67 on 50. Before: 121 + 4 whole in italics, 259 as
  `*(Source note: …)*` at the start of a line, 323 inside a line of prose,
  one `**Source note.**`.
- **Where a note went.** One that stood inside a paragraph stands after that
  paragraph, which is whole again (170, of which 33 had stood inside a
  sentence). One inside a Key terms or reference entry is indented under its
  entry (60). One inside a figure's caption stands after the figure (22).
  One whose paragraph points at the figure or table below stands after that
  figure or table (62), after a table's footnote where it has one
  (18.5). One in a table cell stands under the table (Biology 34.2), and one
  hard-wrapped over five lines was joined and set after its figure
  (Biology 3.2).
- **22.4 and 22.5** each printed the key of the item above the note. Both now
  say what the source keys and prints and that the page differs; the reasons
  were already in each footer.
- **Microbiology 10.1** carried a note inside a `question`, and it said what
  the experiment found, which is the key. It is under the item and says only
  why the stem names Avery, MacLeod, and McCarty. A fresh Fable solver
  answered the item from the masked page and agreed with the key.
- **Position words** were re-read in every note that moved: 22 were reworded
  ("the figure below" to "above", "this paragraph" to "the paragraph above",
  "the next sentence" to "the sentence after it").
- **Italics.** A note set whole in italics made every organism's name in it
  italic. 13 names in 9 notes are now marked, and Microbiology 21.2's two,
  written as roman-in-italic, were turned round.
- **Ledger.** 17 identities changed. 16 are self-checks whose model answer
  holds a note: a word-for-word comparison found only the note's marks, its
  capital, and its end stop changed, and the records were carried with a note
  saying so. The seventeenth is the Microbiology 10.1 item above. 25,109
  records, as before.

### Lints

- `tools/lint/source-note-form.mjs` is an error on every page of every book:
  the list of exempt books and the two pages let by for a printed key are
  gone.
- Three older lints read a note only as `*(Source note: …)*` and now read the
  documented form: the note under a re-keyed multiple choice, run machinery
  in a note, and the electron-configuration check's quoted notes. Reading the
  math shelf's notes, the second took an exercise's "part c." for the
  parent's "Part C"; it no longer does.
- The note-before-its-figure lint had read `*Source note:*` only, so it had
  never seen this shelf. It found 62. Its pointer must now be a paragraph of
  prose (a figure whose description says "the table below" had sent a caption
  note on past the next table), and two notes under one pointer are both
  hits (the second had hidden the first).

### For Derek

1. **A note now follows its paragraph, not its sentence.** The core playbook
   said "after the sentence it follows"; Chemistry's rule said "directly
   after the corrected paragraph". The sweep took Chemistry's, which keeps
   the source's paragraphs whole, and `docs/authoring-playbook.md` now says
   so for every book. Recommendation: keep it.
2. **A glossary with a note under one entry is a loose list**, so Markdown
   sets every entry of that list as a paragraph (60 lists). Chemistry puts
   such a note after the list. Recommendation: look at one (Microbiology
   26.2's Key terms, "neonatal meningitis"); if the spacing is unwelcome, the
   fix is one rule in the stylesheet, not moving 60 notes away from their
   entries.
3. **16 self-checks keep a note inside the model answer**, where Biology's
   rule puts it and where this book's chapter 22 rule forbids it (6.4 is the
   one here). Not changed. Recommendation: leave them; the keys gate passes.
4. **Microbiology 10.1**, the Hershey and Chase item above the re-solved one,
   reads "the molecule responsible for hereditary". The solver remarked on
   it. Recommendation: check the CNXML, and if the source prints it, leave it.

## The footers reworded so that none prints a text item's answer (December 24, 2026)

Asked for by Derek from the one question open in `docs/subjects/physics.md`
("Open, for Derek"), and run by `docs/re-review/README.md` with two new
briefs, `brief-footer-keys.md` and `brief-footer-keys-reader.md`. This book
went first; Biology and Microbiology follow, each recorded in its own file.

- **2,334 places on 167 pages** where a footer printed the answer or an
  accept member of one of the page's 880 text items are reworded. Each
  clause now names its item by count, kind, and place ("the second item
  under the first Practice heading"), and keeps what it said that was not a
  key: where the sentence came from, that a second wording is accepted, why
  a stem was reworded. Only the `Changes:` clause of each footer changed:
  `tools/lint/footer-text-key-report.mjs --against` compared all 204 pages
  with the tree before the run. No item, hint, note, or figure moved, so no
  ledger identity changed and nothing was re-solved.
- **The book is off `FOOTER_TEXT_KEY_OWED`**; the lint
  (`tools/lint/footer-text-key.mjs`) is an error on it.
- **Places are counted by a tool, not by the agent.**
  `footer-text-key-report.mjs` lists, for each item a footer prints, its
  line, its position under its heading, its question and key, and each run
  of the footer the grader takes for it.
- **Two readings.** Twenty Author agents reworded (one pilot chapter, then
  nineteen units); twenty second readers and one sweep then read every new
  footer whole against the page's items and made about 410 further changes.
  Most were a multiple-choice key the footer stated as the key ("X, which
  the third Review Question keys", a key in a parenthesis after its item, a
  quoted sentence an item is "built from", a list of every distractor),
  which the lint does not read and the readers reworded by a rule added
  during the run. The rest: a text item's key said in other words (a root, a
  synonym, a class word such as "the other potency terms"), an accepted
  wording described by its shape ("the British spelling", "a shorter form":
  now "a second wording"), about ten wrong places, and about fifteen facts
  the first rewording had lost, restored by pointing at the item's place.
- **The lint reads a figure's file name as words** (`225_Peptide_Bond`
  printed a key the lint had not seen); every other book still has no hit.
- **Clauses found false before the run and corrected:** 3.6 ("the opening
  sentence" for the paragraph's second), 5.2 (a recall item said to stand
  ahead of source items its group does not have), 16.1 (an accepted wording
  placed "three sentences later"), 18.5 ("each recall item comes first"),
  19.3 ("replaced below" for above), 19.4 (one accepted wording for two),
  21.2 ("complement" said to be an option of a question that no longer
  prints it). Three footers lacked a full stop or a comma (16.2, 16.3, 28.2).

### Left as they are, for Derek

1. **A footer still gives a self-check's answer or a sort item's bins** on
   some pages (among them 1.7, 3.1, 4.4, 4.5, 5.1, 10.5, 10.8, 14.1 to 14.3,
   15.2, 16.4, 19.3, 20.1, 24.2, 24.4, 24.7, 25.6, 26.5). Neither brief
   covers them. Recommended: leave a self-check, which is not graded and
   shows its model answer on request; reword a sort clause that lists its
   members by bin, in a pass of its own with a listing tool like the one for
   text items.
2. **Nine re-keyed or corrected Review Questions whose new key only the
   footer states** (6.3 twice, 16.5, 19.2, 22.1, 22.4, 22.5, 25.5), where
   the page's Source note sends the reader to the footer. Recommended: move
   the statement into the Source note's own words as "the key is corrected"
   without the key, and drop it from the footer.
3. **241 multiple-choice keys in words still stand in footers**, each in a
   clause about something else (a figure, a term list, a correction to the
   body), as `footerOptionKey` (lints-leaks.mjs) has ruled since the
   option is printed in the item itself. Recommended: leave them.
4. **A one-word correction whose corrected word is a key** (5.1, 7.2, 21.2)
   is now named by kind and place only; the word is in the ledger and the
   errata, and on no page. Recommended: leave it.

### Tools

`verify-section` reports a false "more than three consecutive interactive
questions" when a path holds a double slash (`09-joints//02-…`); the same
page passes with a clean path. Not fixed in this run.

Fixed December 24, 2026: `lintHugo`, `lintLeaks` and `verifySection` normalize
the path before reading its segments, so a doubled slash or a `..` segment
names the same page as the clean path; a test in `tools/lint/lints.test.mjs`
holds it on Section 9.2.

### Cost and close-out

About 5.5 million subagent tokens (Opus): 2.6 million in the 21 rewording
agents (84k to 150k each), 2.9 million in the 21 readers. `npm test` green
on the final tree.

## Rubric clauses that open on “which” reworded (December 27, 2026)

In a Physics 1 run the rubric-clause lint (`cutClauseHits`), which refuses a
clause cut from its subject, was turned on for every book, and the clauses it
refused were reworded.

19 clauses on 18 pages:

- Sections 4.6, 5.1, 6.7, 10.2, 14.1, 14.2, 16.4, 17.2, 17.3, 22.3, 22.5, 23.1,
  23.2, and 28.2;
- the Knowledge Checks for Chapters 5–11, 12–17 (two clauses), 18–21, and 22–26.

Each clause is now a run of its model answer that says what it speaks of. In 11
the run starts earlier and the model answer is untouched. In 8 (5.1, 10.2, 23.2,
and the five Knowledge Check clauses) a sentence of the model answer is split in
two and the subject repeated, with no claim added; the footers of 5.1, 10.2, and
23.2 gained a clause that says so. No key changed, and the items’ ledger records
were carried.

## Rubric clauses that open on a purpose reworded (December 27, 2026)

Derek took the recommendation of Physics 1’s Chapter 7 run: the lint that
refuses a rubric clause opening, in mid-sentence, on “to” and a verb
(`purposeClauseHits`) was turned on for every book, and the clauses it refused
were reworded.

11 clauses on 10 items: Sections 3.5, 10.2, 17.1, 23.6, 25.6, and 26.3, and the
Knowledge Checks for Chapters 1–4 (two items), 5–11, and 12–17.

Six clauses are joined to the clause before them, one (25.6) starts at its
sentence’s subject, and four start at their verb, where the stem asks what a
thing does (“push blood throughout your body”). No model answer, stem, hint, or
key changed; each clause was re-read against its model answer, and the items’
ledger records were carried.

## The corpus review (December 29, 2026)

Done on the branch `corpus-review`, at Derek's request for a review of
every playbook, lint, and authoring document before authoring goes on. The
method, the measurements, the gates, and the whole list for Derek are in
`docs/history/authoring-playbook.md`, "The corpus review (December 29,
2026)". This entry is what changed here.

Two fixers took `anatomy-physiology.md` with its briefs and the
life-sciences Knowledge Check playbook, and the recipes with the check
prompts, each with a ledger of one row per finding; two second readers read
the old text against the new: 29 findings applied, 5 more from the second
readers, and 18 questions left for Derek, most of them on steps of the
recipe that cannot be followed in the order written. 3,969 words of
provenance and superseded text came here (below), the scan's prediction of
the build's size among them, which `tools/build/audit-build.mjs` cites.

The words, before and after: `anatomy-physiology.md` 6,500 to 5,847;
`run.md` 6,307 to 6,420; `author.md` 2,920 to 2,974;
`checker.md` 2,354 to 2,369; `solve.md` 436 to 455;
`kc-run.md` 2,778 to 2,875; `kc-prompts/author.md`
1,242 to 1,261; `kc-prompts/checker.md`
642 to 662; the Knowledge Check playbook
3,772 to 3,810.

**`run.md` §0 binds every later book's recipe**, and gained one rule from
the review's measurements: every prompt tells its agent to read its brief,
and every document the brief sends it to, with the Read tool and never
through the shell, which returns a long file as a two-kilobyte preview.

The accessibility suite reads one more page of this book, the Knowledge
Check for Chapters 27 and 28. No content page was touched.

**For Derek**: the fixers' questions in the core's entry marked for the life
sciences (20), most of them for the next life-sciences book.

### Text moved from the operative documents

<details>
<summary>Every passage, verbatim, by the document it stood in (headings set lower)</summary>

#### L2 — text cut or superseded, verbatim

Each passage is quoted whole, as it stood before the edit; most of it still
stands in the document, without its tags, dates, and accounts.

##### docs/subjects/anatomy-physiology.md

###### What is different from Biology 2e, rule 1

and
the exercise set a third *(pilot)*. When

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

###### What is different from Biology 2e, rule 4

a
label-diagram chapter's alts run long (chapter 1's are 400–2,000
characters *(pilot)*). When

against `SHORTCODE_PARAMS` *(chapter 4)*.

from the body's word and discloses the choice *(chapter 11)*.

###### (introduction)

A rule tagged *(pilot)* or *(chapter N)* came from authoring that chapter;
the per-chapter record is `docs/history/anatomy-physiology.md`. A
correction

###### Source and authority

images replaced in place), plus one PDF/CNXML difference the chapter 23 run
found that no upstream erratum explains (23.1, m46506) — the table is not
exhaustive, and a module outside it whose pinned CNXML disagrees with the
PDF gets a row here and a disclosed correction on the page, not silence.**

###### Build budgets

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

###### Exercises: the `## Practice` block (the lessons)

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
  a Source note (core §0 rule 4). *(Cut from `anatomy-physiology.md` in the
  December 2026 corpus review as a duplicate of the core rule; found missing
  from this file by the second reader.)*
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

##### docs/briefs/anatomy-physiology/author.md

###### 3. What you produce — one file, in this order, item 3

is named in the footer — none dropped, none silent; a
   Practice HINT never says "the figure below" (`verify-section` rejects it
   there — the figure is above the Practice block): name the figure by its
   subject ("the blood calcium homeostasis figure") *(chapter 17)*; a cloze
   whose blank is one member of a printed list ("estradiol, estriol, and
   ________") is an example-blank cloze and is not written — any list
   member fits the slot and the stem prints the key's root *(chapters 16
   and 17)*; a hint that points "by position" at the subsection whose
   title is the key is the named-subsection leak by another route — point
   at a table column or a different paragraph instead *(chapter 17)*;
   **a factual claim

###### 4. The exercises — what bites, "Leaks — the top defect class"

it does not license a later stem to print an earlier
  key (chapter 14's interneuron cloze printed the foot-reflex key below
  it and was rebuilt).

###### 4. The exercises — what bites, "Hints say WHERE to look"

key, its root, or its plural *(chapter 5)*. A cloze

###### 4. The exercises — what bites, "`textin`"

"procedural memory is motor memory" makes
  `motor` right for a cloze keyed `procedural`, *chapter 16*).

##### docs/briefs/anatomy-physiology/checker.md

###### 3. Leaks, "Do not flag"

the page title prints — an authoring preference since September 23,
  2026, not a defect.

###### 5. Figures, "For every `longdesc`"

  label is in the alt, `longdesc`, caption, or an adjacent table
  *(September 22, 2026)*: image-first reading without an inventory missed
  wrong arrow ends, dropped panel rows, miscounts, and unlisted labels.

##### docs/knowledge-check-playbook-life-sciences.md

###### Content rules, "Reverse recall is the same item, and a hint counts"

- **Reverse recall is the same item, and a hint counts.** A section page
  that asks "Frogs belong to which order?" → `Anura` has already tested the
  fact; a check textin "A tail-less amphibian of the clade Anura is called a
  ________" → `frog` is the same fact backwards. So is a check item whose
  key and defining fact a section item's `hint=`, distractor, rubric clause,
  or body self-check already prints ("in exactly the same location, or
  locus"). So is a synonym key for the same fact asked in the same
  direction — an "Actinobacteria" textin is the page's own "actinomycetes"
  item under a different name (Microbiology block 3). A `selfcheck`'s
  hidden

###### Content rules, "A cloze blanks a term, not a phrase"

open list (Microbiology block 3).

###### Content rules, "No item may print another item's key on the same check"

option beside the spelled-out ask (Microbiology block 2's "OTC"). A term

###### Verify, step 3

text (source outranks general knowledge). Emit the packets from each
   chapter's scratch block and answer them BEFORE reading the block with
   its keys (the parent read for tells and giveaways comes after), so the
   solve is blind in fact and not only in tooling — or, as in a chapter
   run, give the packets and masked section pages to a fresh Fable
   subagent, which leaves the parent free to read first; a parent fix re-hashes

#### Text cut from cluster L3, verbatim

##### `docs/briefs/anatomy-physiology/run.md` — "## 4. Close-out, in this order", step 6

Stale: the list has six section pages of this book, and pages of every shelf. Cut after "`REPRESENTATIVE_PAGES` (`tests/accessibility.spec.mjs`)":

````
, which holds
   Biology and Microbiology pages and two Anatomy and Physiology section
   pages (5.1 and 6.3, every callout and figure shape)
````

</details>

## The corpus review: the decisions applied (December 29, 2026)

Derek decided every question of the entry above as recommended ("Continue,
and apply your reccomendations for the decisions for me"). The whole account,
the decisions that wait, and the new list for Derek are in
`docs/history/authoring-playbook.md`, "The corpus review: the decisions
applied (December 29, 2026)". This entry is what changed for the
life-sciences documents, which this book's kit carries, and for this book's
pages; Biology's and Microbiology's pages are in their own files.

### The documents

One fixer (AL) took the decisions that reach `life-sciences.md`, the
life-sciences Knowledge Check playbook, and this book's playbook and kit; its
ledger is below. A second reader read the old text against the new: two
findings, both applied (`$SP/kc/RUN-FACTS.md` was named with nothing that
said what it is, and the test for an Interactive Link Question was stated in
four places and denied in three; it is stated once, in rule 1 of
`anatomy-physiology.md`, and cited).

- **A corrected key** also takes a Source note under its item and an entry
  in `data/openstax/reconciliation-decisions.json` (L1-8), and
  `verify:source-keys` now holds both.
- **One order for a section's recall items**: summary item, glossary
  `textin`, body sentence (L1-9), here and in `microbiology.md`.
- **A term a section item already keys is not a recall key on a check**
  (L2-6). 505 `textin` keys of the checks were counted against their own
  section pages: two hits, both replaced (Biology 17.2, Microbiology 8.3).
- **The two exceptions to "a replacement is built by the author"** are in
  the playbook, on the parent's authorization (L2-7, L3-9), and the second
  checker is told an authorized change is no defect.
- **The recipe** (`run.md`): the `grep` that writes `$SP/ap-errata.txt` runs
  in §1 step 4 (L3-1); `build-map` runs as each author reports (L3-2); the
  link check opens step 0 of the close-out (L3-3); (a) and (c) of that step
  start together and a tool bug is the parent's to fix, with a test (L3-4);
  the claim pass runs once the last page is on disk (L3-6); one warning line
  opens §1 (L3-15 to 17).
- **The check recipe** (`kc-run.md`): three bullets of yields and the head's
  tally are below (L3-5); the README of the prompts says the files are Unit
  5's and that a new book starts from the Chemistry prompts (L3-10); the
  author's "Rubric clauses" takes the rule on a clause that restates its
  stem (L3-14).
- **Two clerk prompts are deleted** (L3-11, L3-12): `errata-clerk.md` and
  `closeout-clerk.md` of `kc-prompts/` were Unit 5's own, and their two
  lasting sentences stand in §4 steps 2 and 4 of `kc-run.md`. Both files are
  below, whole.

**Rules the page work added** to `life-sciences.md`, "Exercises", "Multiple
choice.", with a sentence in `docs/re-review/brief-footer-keys.md` and in
the reader's brief. The note under a corrected item and the footer's clause
on it are read as one text, against every option of the item and against the
items above and below it:

- the note's reason is a topic and no more, worded so that it fits no option
  and answers no neighbouring item;
- where the source's key is incomplete and not wrong, the note says that the
  text bears out the option the page keys;
- where the page replaces an option, the key's own included, the note says
  so and never which place it stands in;
- a footer that names the source's key as what another item asks for is
  rewritten to the option's position once a note gives that position;
- under an item of two options the note names neither option, by its place
  or in its words.

Recorded and not edited: this playbook's shelf rules, the book's own facts,
and the rules its briefs repeat move in one pass when the next life-sciences
book is pinned (L2-18, L2-19, L2-22, L3-18); Part B's path waits for the
recipe's rewrite (L3-20).

The words of each document, before and after this phase:
`anatomy-physiology/author.md` 2,974 to 2,996; `anatomy-physiology/checker.md` 2,369 to 2,394; `anatomy-physiology/kc-prompts/README.md` 210 to 207; `anatomy-physiology/kc-prompts/author.md` 1,261 to 1,277; `anatomy-physiology/kc-prompts/closeout-clerk.md` 321, deleted; `anatomy-physiology/kc-prompts/errata-clerk.md` 538, deleted; `anatomy-physiology/kc-prompts/second-checker.md` 332 to 345; `anatomy-physiology/kc-run.md` 2,875 to 2,751; `anatomy-physiology/run-facts-template.md` 644 to 645; `anatomy-physiology/run.md` 6,420 to 6,484; `knowledge-check-playbook-life-sciences.md` 3,810 to 3,851; `anatomy-physiology.md` 5,847 to 5,875; `life-sciences.md` 12,270 to 12,687; `microbiology.md` 4,630 to 4,630. Together 44,501 to 44,142 words.

### The pages

No item of this book changed. Ten pages changed, in a Source note or the
footer only:

- **Sections 6.3, 16.5, 19.2, 22.1, 22.4, 22.5, and 25.5**: each footer
  stated what a corrected item is keyed to ("is re-keyed from the source's
  "osteocytes" to "osteogenic cells""), under a note that sends the learner
  to the footer for the reasoning. Each clause now names the source's key,
  says that the page keys a different option, and gives the reason without
  the option's words. Section 6.3's two corrections (errata 1931 and 1932)
  also got their decisions entries.
- **Section 15.1** (erratum 2285, a one-word typo in the keyed option): the
  footer clause reworded; the entry carries `typo: true`, as Section 3.6's
  does (erratum 1807).
- **Section 9.1**: the note named "option b" under an item keyed at b. It
  names no place now.
- **Section 25.5**, a true-or-false item: the note said that the source keys
  the second option, which gives the page's. It says that the source's key
  is one the section contradicts and that the page keys the other option.
- **The independent reader's findings on this book** (8 of its 18), all
  applied: 9.1's note; 16.5's note, which quoted the source's wording of a
  replaced key beside a replacement that resembles it; 19.2's footer, twice;
  22.4's footer, twice, and its note; 22.5's footer. On 22.4 the note is
  stricter than the reader asked: it no longer says that a replaced option
  was the source's key.
- **Section 1.7**: the footer gave a self-check's key, "X-rays", which is
  also the key of the first multiple choice; the two words are gone. Found
  when the footer check was run over every book.

The corrected keys of this book, as the page fixer found each (14 of the
shelf's 41: eight re-keys, three edited keyed options, and three one-word
typos, two of which carry `typo: true`; erratum 2528's has an entry and a
note of its own and needs no flag):

| Erratum | Page | Item line | Class | Note under item | Entry | Footer |
|---|---|---|---|---|---|---|
| 2528 | `21-the-lymphatic-and-immune-system/02-barrier-defenses-and-the-innate-immune-response` | 219 | edited keyed option (one-word typo) | none: a typo (the note there is on option 3) | had one | the option's words stand in another clause; left |
| 2579 | `22-the-respiratory-system/02-the-lungs` | 120 | re-key | had one | had one | the option's words stand in another clause; left |
| 2580 | `22-the-respiratory-system/05-transport-of-gases` | 222 | re-key | had one | had one | stated the key; reworded |
| 2584 | `22-the-respiratory-system/01-organs-and-structures-of-the-respiratory-system` | 295 | re-key | had one | had one | stated the key; reworded |
| 2582 | `22-the-respiratory-system/04-gas-exchange` | 194 | edited keyed option | had one | had one | stated the key; reworded |
| 2426 | `19-the-cardiovascular-system-the-heart/02-cardiac-muscle-and-electrical-activity` | 222 | re-key | had one | had one | stated the key; reworded |
| 2424 | `19-the-cardiovascular-system-the-heart/05-development-of-the-heart` | 79 | re-key | had one | had one | clean |
| 2316 | `16-the-neurological-exam/05-the-coordination-and-gait-exams` | 124 | edited keyed option | had one | had one | stated the key; reworded |
| 2285 | `15-the-autonomic-nervous-system/01-divisions-of-the-autonomic-nervous-system` | 254 | edited keyed option (one-word typo) | none: a typo | none: a typo | stated the key; reworded |
| 1807 | `03-the-cellular-level-of-organization/06-cellular-differentiation` | 117 | edited keyed option (one-word typo) | none: a typo | none: a typo | clean |
| 1931 | `06-bone-tissue-and-the-skeletal-system/03-bone-structure` | 330 | re-key | had one | written, second fixer | stated the key; reworded |
| 1932 | `06-bone-tissue-and-the-skeletal-system/03-bone-structure` | 343 | re-key | had one | written, second fixer | stated the key; reworded |
| 2017 | `09-joints/01-classification-of-joints` | 131 | edited keyed option | had one | had one | clean |
| 2730 | `25-the-urinary-system/05-physiology-of-urine-formation` | 162 | re-key | had one | had one | stated the key; reworded |

`verify-section` passes on the ten pages.

### The gates

- **`tools/verify/corrected-key-notes.mjs`**, inside `verify:source-keys`:
  every `kind: 'key'` line of a life-sciences section page has a Source note
  directly under its item and a decisions entry, unless the line carries
  `typo: true`, and that flag is proved against the pinned CNXML (the page's
  keyed option stands where the source's does and differs in one word,
  respelled). "41 corrected key(s) on life-sciences section pages: 36 held
  to a Source note under the item and a decisions entry, 5 one-word
  typo(s)". On the pages as they stood: 23 items with no note, 25 with no
  entry. What the proof cannot see: a misspelling that is itself another
  term ("ileum" for "ilium").
- **`tools/lint/choice-note.mjs`**, every book: a note under a multiple
  choice does not name the place of the item's own key (109 notes, 47 name a
  place, 0 hits; 9.1's old note is the one it refuses), and under an item of
  two options a note that speaks of a key names no place (25.5's old note).
- **`tools/lint/footer-choice-key.mjs`**, every book: a footer clause does
  not state a multiple choice's key as its key, in the option's words or by
  its letter. On the old pages: 15 clauses on 13 pages of the shelf (this
  book's 6.3 twice, 16.5, 19.2, 22.1, 22.4, 22.5, 25.5). Not read: a key
  given in other words (three of the 18 reworded clauses), and which of two
  items a bare letter belongs to.

Each was seen to fail in a scratch copy of `tools/`: 20 sabotages for the
three checks, 5 more for the two-option rule and for turning the footer
check on for every book.

### What each decision changed: the fixer's ledger

#### AL — ledger

Paths are under `W/docs/`. `LS` = `subjects/life-sciences.md`, `KC` = `knowledge-check-playbook-life-sciences.md`, `AP/` = `briefs/anatomy-physiology/`.

| decision | where (file:line after the edit) | what changed, in 25 words | the check you ran, and what it printed |
|---|---|---|---|
| L1 finding 8, A | LS:1049–1056 | The corrected-key bullet also asks for the Source note under the item and the `reconciliation-decisions.json` entry. | Read `DISCLOSED_DEVIATIONS` (`kind: key`) against pages and decisions file: 39 pages; no note and no entry on the same 11 Biology pages plus 3 Microbiology misspellings; 29.1 has a note, no entry. Evidence holds. The 12 pages are the parent's. |
| L1 finding 9, A | LS:708, 976–977, 987–989; `subjects/microbiology.md`:374–376 | One order: summary item, glossary `textin`, body sentence. The two other statements of it are cut; Microbiology's list is reordered. | `grep` found the four passages as quoted. Microbiology: the two moved items each occur once before and once after, no word changed. |
| L2 finding 6, A | KC:132–134 | A term a section item already keys is not a recall key on a check. | Counted `textin` keys on every check against their own section page: 505, with 2 hits (Biology 17.2 `genetic marker`, Microbiology 8.3 `redox potential`). The two items are the parent's. |
| L2 finding 7 and L3 finding 9, A | KC:209–213; `AP/kc-prompts/second-checker.md`:9 | The playbook takes the two exceptions, on the parent's authorization; the second checker is told an authorized change is no defect. | History lines 2837 and 3200 record 11.5 and 27.3. L2's wording used, set in parentheses so the sentence still parses. **Other readers:** the Chemistry and Physics Knowledge Check authors, checkers, and sweeps are sent to this bullet; `kc-run.md` §0, which binds their parents, already had both exceptions. Request 1. |
| L2 finding 8, A | `subjects/anatomy-physiology.md`:172–174; `AP/author.md`:189–191; `AP/checker.md`:74–82; `AP/run.md`:193–195 | Rule 1 states the one test; the author and checker briefs and the recipe cite it; the recipe loses "a paragraph". | The four tests stood as the question's table quotes them. The checker's "figure" stays for feature-box questions, whose rule (LS, "Unkeyed source questions") admits a figure. |
| L2 finding 18 | none | Recorded only: done when the next life-sciences book is pinned. | — |
| L2 finding 19 | none | Recorded only: the 30 shelf rules move when the next book is pinned. | — |
| L2 finding 22 | none | Recorded only: the briefs' restated rules are cut in the same pass as finding 18. | — |
| L3 finding 1, A | `AP/run.md`:119–127, 322–323 | The `grep` that writes `$SP/ap-errata.txt` moved from §2 to the end of §1 step 4; §2 names the file. | It was the only command writing the file. The command with its parenthesis, and "A bare `grep 'Anatomy'` … sentences.", are word for word (string compare). The second was not in the question's edit: it explains the command, so it moved with it. |
| L3 finding 2, A | `AP/run.md`:309–313, 333–338 | `build-map` runs as each author reports, before that checker starts; the checker's prompt says an unlinked sibling is not a defect. | "silently skip a chapter with no `source-map.json` rows" and the hand-count sentence kept word for word. Left as it stood: "before the checkers repeat the finding page by page". |
| L3 finding 3, A | `AP/run.md`:505–510, 590 | The link check opens step 0 of the close-out; step 6 starts at `npm run baseline:update`. | String compare: the moved text differs in no word. "Then" before `npm run baseline:update` dropped. "(step 0b)" still names (b). |
| L3 finding 4, A | `AP/run.md`:511–513, 535–536 | (a) and (c) start together, (b) after (a); a tool bug is the parent's to fix, with a test. | `grep -rnF "Delegate the mechanical"` over docs, tools, data: only this line. The Clerk's model for (b) and (c) still stands in §0. |
| L3 finding 6, A | LS:1110–1112 | The claim pass runs once the last page is on disk, beside the section checkers, before the solve. | `AP/run.md` §2 launches it "When a chapter's last page is on disk". |
| L3 finding 5, A | `AP/kc-run.md`:14–15 and §0 | Three yield bullets and the head's tally left for history; "A second replacement round is normal, not a failure." stays. | History has the counts (lines 2848, 2993, 3107, and "Knowledge Check 1"). No live document cites the bullets. **Other readers:** the Chemistry and Physics Knowledge Check parents read §0; its first bullet still orders all four readings. |
| L3 finding 10, A | `AP/kc-prompts/README.md`:11–14 | The README says the files are Unit 5's, changed by hand, and a new book starts from the Chemistry prompts. | `grep -c` printed 1 to 5 for every prompt file. The option's "has a placeholder for each" became "take each of these from a placeholder or do not name it": the Chemistry prompts name no model page and no headline name. |
| L3 findings 11 and 12, A | `AP/kc-run.md`:174–175, 266–268, 280–282; `AP/kc-prompts/README.md` (last bullet gone) | The two lasting sentences are in §4 steps 2 and 4; the README and §2 no longer name the clerk files. | Erratum 2827 is filed and "Knowledge Check 5" is in history (line 3001). No test or tool names either file. Requests 2, 3, 4. |
| L3 finding 14, B | `AP/kc-prompts/author.md`:25 | The "Rubric clauses" bullet gains the rule on a clause that restates its stem. | The file had no such sentence; `kc-run.md` §0 has it for the parent. |
| L3 findings 15, 16, 17, A | `AP/run.md`:93–94 | One warning line at the top of §1. | — |
| L3 finding 18 | none | Recorded only: the table of this book's own values comes with the rewrite. | — |
| L3 finding 20, second half | none | Recorded only: Part B's path waits for the rewrite. The first half is not in this task; `run.md` §0 already reads as it asks (lines 65–69). | — |

Edits no decision named: none, beyond line breaks beside the edits.

Checks at the end: `documentation.test.mjs` 68 pass, 0 fail; `corpus-words.mjs` "every document is counted and every reader's list resolves".

### Text moved from the operative documents

#### AL — text cut, verbatim

##### docs/subjects/life-sciences.md — "Exercises", "Summary items" (L1 finding 9)

When an objective
group runs thin, reach for a summary item before inventing anything else.

##### docs/subjects/life-sciences.md — "The Practice block" (L1 finding 9)

, and fill thin groups with key-term
recall.

##### docs/subjects/life-sciences.md — "The Practice block", "An objective group left thin by the source may get an author-written item" (L1 finding 9)

Prefer a glossary `textin`
when a term fits the objective.

##### docs/subjects/life-sciences.md — "Verification", "Prose claim pass", "Who." (L3 finding 6)

after the section checkers and
    before the orchestrator's solve

##### docs/knowledge-check-playbook-life-sciences.md — "Content rules", "A Knowledge Check stem may not duplicate a section Practice item." (L2 finding 6)

a glossary
  term already recalled on the section page may be recalled here from a
  differently worded meaning.

##### docs/briefs/anatomy-physiology/run.md — §1 step 6 (L2 finding 8)

An Interactive Link answer is fixed by module TEXT (a sentence, a
   paragraph, a caption)

##### docs/briefs/anatomy-physiology/run.md — §2 (L3 finding 2)

After the last author reports, run `node tools/source/openstax-source.mjs
build-map` at once:

##### docs/briefs/anatomy-physiology/run.md — §4 step 0 (L3 finding 4)

**Delegate the mechanical close-out to Clerks (Sonnet), launched
   together once the pages are stable**.

##### docs/briefs/anatomy-physiology/run.md — §4 step 0 (d) (L3 finding 4)

(d)
   any tool bug a checker found.

##### docs/briefs/anatomy-physiology/kc-run.md — the head, before §0 (L3 finding 5)

What that run measured, on all-Opus authors:
checkers 13 findings on 72 items, sweeps 2 (both already among the
checker's), parent read 0 beyond them, second checker 2 of 5
replacements rejected — so with Opus authors the checker and the second
checker carry the yield, and a second replacement round is normal, not a
failure.

##### docs/briefs/anatomy-physiology/kc-run.md — §0 "What the runs measured" (L3 finding 5)

- **The sweeps earned their wave on Unit 2** where on Unit 1 they found
  nothing new: 4 hard flags on 129 items (a page sortbins bin naming the
  key's root, a page description, a Practice sortbins label plus rubric, a
  sibling section's item re-asked), all missed by the per-chapter checkers.

##### docs/briefs/anatomy-physiology/kc-run.md — §0 "What the runs measured" (L3 finding 5)

- **The sweeps carried the hard yield** (Unit 4): the four
  chapter checkers found 0 hard on 72 items; both hard findings (an
  18.1↔20.5 cross-block twin, a 21.7 rubric printed by the page's cloze) and
  four of the seven replacements came from the two sweeps, each reading every
  item beside its section page and the other blocks.

##### docs/briefs/anatomy-physiology/kc-run.md — §0 "What the runs measured" (L3 finding 5)

- **The sweeps out-yielded the checkers four to one on the margin**: checkers 8 hard on 108 items, sweeps 17 hard (about half
  overlapping the checkers and each other); the sweeps' own margin was page
  objective headings and hints (22.4, 22.7), sibling-page rubrics (25.1,
  26.3), page hints naming a rubric clause (25.2), and the elimination cases
  above.

##### docs/briefs/anatomy-physiology/kc-run.md — §2 "The wave" (L3 findings 11 and 12)

and the Unit 5 run's two clerk briefs
as worked examples

##### docs/briefs/anatomy-physiology/kc-prompts/README.md — the file list, last bullet (L3 findings 11 and 12)

- `errata-clerk.md`, `closeout-clerk.md` — the Unit 5 run's Sonnet clerk
  briefs, worked examples rather than templates: the errata one names its
  finding and entry number, the close-out one the three files and the
  `$SP/kc/RUN-FACTS.md` record it writes from (`run-facts-template.md` is the
  chapter run's shape; the KC record's headings are in `closeout-clerk.md`).

#### `docs/briefs/anatomy-physiology/kc-prompts/errata-clerk.md`, deleted, whole

#### Errata drafter — Anatomy and Physiology Unit 5 Knowledge Check (Sonnet clerk)

You draft one erratum entry in `docs/openstax-errata.md` for the Unit 5 Knowledge Check run of OpenStax Anatomy and Physiology 2e. Edit that file with the Edit tool only (insert; never rewrite the file; never touch any other file). Never run a git command. Repository root: /Users/derek/athenaeum-populi.

##### The finding (parent-confirmed from both CNXML modules)
- Module m46414 (§26.3 Electrolyte Balance), body paragraph under the "Angiotensin II" heading (find its `fs-id` in `sources/openstax/osbooks-anatomy-physiology/modules/m46414/index.cnxml`): "Angiotensin II causes vasoconstriction and an increase in systemic blood pressure. This action increases the glomerular filtration rate, resulting in more material filtered out of the glomerular capillaries and into Bowman's capsule."
- Module m46424 (§25.8 Endocrine Regulation of Kidney Function), the Angiotensin II paragraph (find its `fs-id`): "It acts systemically to cause vasoconstriction as well as constriction of both the afferent and efferent arterioles of the glomerulus. In instances of blood loss or dehydration, it reduces both GFR and renal blood flow, thereby limiting fluid loss and preserving blood volume." Also check the module's hormone summary table row for angiotensin II and quote its GFR column if it has one.
- The two modules contradict each other on angiotensin II's effect on GFR; the 25.8 account (constriction of both arterioles reduces GFR and renal blood flow) is the physiologically standard one, and 26.3's "this action increases the glomerular filtration rate" does not follow from systemic vasoconstriction in the book's own account.
- Local handling: the 26.3 section page (`content/life-health-sciences/anatomy-physiology/26-fluid-electrolyte-and-acid-base-balance/03-electrolyte-balance.md`, line 125) transcribes the sentence as printed. Confirm whether the page footer or `data/openstax/reconciliation-decisions.json` already mentions it (grep "glomerular filtration" in both); the parent found no errata entry for it (grep the errata file for "increases the glomerular filtration rate" yourself to confirm before writing). No Knowledge Check item and — check — no 26.3 or 25.8 Practice item rests on the sentence; name the greps you ran. Decision: kept as printed, no page edit, no reconciliation entry (the same handling as erratum 2577; read that entry for the shape).
- Found by the Chapter 26 Knowledge Check author, confirmed by the parent against both modules, November 1, 2026.

##### What to write
Entry number **2827** (the last entry is 2826; confirm with `grep -n '^### 282' docs/openstax-errata.md`), inserted directly after the 2826 entry and before the "## Reviewed and *not* errata (Anatomy and Physiology chapter 26, November 1, 2026)" block that follows it — read 30 lines around that boundary first so the insertion lands between the 2826 "Local handling" bullet and that heading. Follow the file's entry shape exactly (heading `### 2827. m46414 (§26.3 Electrolyte Balance) — <short title>`, then the four bold bullets Current text / Why it is wrong / Suggested correction / Local handling), quoting the CNXML with its `fs-id` and the print page from the PDF if other 26.3 entries cite one (copy their convention; if you cannot verify a PDF page, omit it rather than guess). Use the file's typographic quotes and dashes as its neighbours do.

Final message, five lines: the entry number, the fs-ids quoted, the line it was inserted at, the greps you ran and their results, and anything you could not verify.

#### `docs/briefs/anatomy-physiology/kc-prompts/closeout-clerk.md`, deleted, whole

#### Close-out clerk — Anatomy and Physiology Unit 5 Knowledge Check (Sonnet)

You record the landed Unit 5 Knowledge Check in the project's documentation. Edit with the Edit tool only (never rewrite a file whole), never run a git command, touch only the three files named. Repository root: /Users/derek/athenaeum-populi. Facts come from `$SP/kc/RUN-FACTS.md` (the parent's record) and `$SP/PARENT-NOTES.md`; do not invent numbers — anything not in those files is omitted or marked "not recorded".

1. `docs/subjects/anatomy-physiology.md`, section "Knowledge checks": after the "Unit 4 landed October 27, 2026 …" paragraph, add a "Unit 5 landed November 1, 2026: …" paragraph in the same shape (file, item count over section count, weight 31, which chapters shifted — none, chapter 27 is not yet authored — and the pointer to the history file).
2. `docs/history/anatomy-physiology.md`: add a section `## Knowledge Check 5 — Unit 5, chapters 22–26 (November 1, 2026)` immediately after the "Knowledge Check 4" section (before "## Examples moved from the playbook"), in the same shape as the Knowledge Check 4 section (read it whole first): opening paragraph (file, title, weight, section counts per chapter, item counts by type, MC key slots), run shape, then the bullets Checker yield, Sweep yield, Second checker, Replacements (one sub-bullet per replaced item with section, old → new, reason, who found it), parent one-line fixes, cross-block leaks, spread exceptions, blind solve, errata, lessons, costs — each only as far as RUN-FACTS supplies it.
3. `docs/briefs/anatomy-physiology/kc-run.md`: under "## 0. What the runs measured", append the lesson bullets RUN-FACTS lists under "Lessons", each as one bullet in the existing style ("**Bold claim**: evidence."), with no date and no run tag (test); the run's counts (sections, items, checker and sweep totals, replacements, second checker result, solve result, errata count, wall time) go to the history section of step 2 only.

Final message, five lines: the three files, the line ranges you inserted at, and anything RUN-FACTS did not supply.

## The corpus review: the Anatomy and Physiology row of `CLAUDE.md` (December 29, 2026)

Derek decided the last open item that reaches this book: its row of
`CLAUDE.md` says that Anatomy and Physiology is finished, that an edit to
one of its pages follows `docs/re-review/README.md`, and that the kit is the
template for the next life-sciences book. The recipes' own openings wait for
the rewrite at the next life-sciences book. The account is in
`docs/history/authoring-playbook.md`, "The corpus review: the two open items
decided, and the merge (December 29, 2026)".
