# Physics — history

Dated narrative for `docs/subjects/physics.md`, which keeps only what is
operative. One section per run.

## Pinned and scaffolded (December 23, 2026)

Derek chose University Physics as the next book the day the Calculus
volumes closed, and asked that the site call the volumes Physics 1, 2, and
3. This run did the first steps only — the pin, the scan, and the
scaffold — and stopped for his review before the pilot.

### What was done

- **The pin.** `university-physics-bundle` in the lock, at upstream
  `12ebc76d` (December 8, 2026), scoped to the Volume 1 collection (124
  modules). Only Volume 1 is in the lock; Volumes 2 and 3 are added when
  each begins, as the Calculus volumes were.
- **The baseline.** The PDF's creation stamp (20:44 UTC, April 27, 2026)
  is three minutes earlier than the day's last upstream commit, `4e253dc3`
  (20:46 UTC), which would have made `ffa5d69b` the baseline by the clock.
  The commit's one change — a space before the *F* in "the force *F*",
  Section 10.8 — is in the PDF (page 507, word boxes two points apart, the
  page's ordinary word gap), so the baseline is `4e253dc3`.
- **The scan**, recorded in `physics.md`, "What the scan found".
- **The scaffold.** The cover `content/physical-sciences/physics-1/_index.md`
  titled "Physics 1", with the 17 chapters of the two units under Planned
  contents; the card on the physical-sciences shelf; the map's entry
  (`physics-1: scaffolded — 0/17 chapters, 0/99 sections mapped`); the
  decisions file's target commit; the parser's four `review-…` section
  classes; the lock and map tests.
- **The documents.** `docs/subjects/physics.md` (scan-stage), and the
  pointers in `AGENTS.md`, `CLAUDE.md`, `README.md`, the playbook's Scope,
  and the source workflow.

### What the scan turned up that the earlier books did not have

- Three kinds of material belong to a chapter and to no section: Key
  Equations, Additional Problems, and Challenge Problems. The CNXML keeps
  them in the chapter's last module.
- The keyed pool per section is thinner than Chemistry's: a median of 8
  keyed items, sixteen sections with 4 or fewer.
- The preface and all seven appendices are shared by the three volumes; no
  chapter is.

### For Derek

The six open decisions, each with its recommendation, are in `physics.md`,
"Open decisions": which exercises reach the page (keyed only), where the
chapter-level material goes (a Chapter Review page), figures (the source's
raster, with graphs an item reads drawn spec-first), the appendices
(reference pages, shared by the three volumes), Knowledge Checks (five
blocks), and the pilot (Sections 2.1 and 2.2).

One thing outside this book: the PDFs were moved into `sources/Math/`,
`sources/Physical Science/`, and `sources/Life & Health Science/` on
December 23, 2026, and the Chemistry, Biology, Microbiology, and Anatomy
and Physiology documents still give the old paths (`grep -rn "_-_WEB.pdf"
docs`). Recommended: correct the paths in those documents in one pass.

### Next

The pilot, after Derek's review of the decisions above.

## The decisions, and the engine and gate work (December 23, 2026)

Derek made the six decisions as recommended the same day, in one message:
"apply your recommendations here, following a similar style to math and all
the other content we've authored. Questions in line, favoring fill in but
using multiple choice when needed," and then "let's start the engine work
and linting prep work before we do the pilot authoring." He also asked for
the PDFs' paths to be corrected. This run did those three things and
stopped before the pilot.

### What was done

- **The PDF paths.** Eight documents gave `sources/<name>_-_WEB.pdf`; each
  now gives the folder the file is in (`sources/Life & Health Science/`,
  `sources/Physical Science/`), quoted where it is a shell command. No tool
  depended on the old paths.
- **The decisions**, in `physics.md`, "Decided": the page is Chemistry's
  with its questions in line; a fill-in first, multiple choice where the
  answer is a choice the stem prints or a word, a self-check for what no
  grader reads; keyed only; a Chapter Review page; the source's figures,
  with a graph an item reads drawn spec-first; seven shared appendices;
  five Knowledge Checks; the pilot on Sections 2.1 and 2.2.
- **The grader**, for the shapes 2.1 and 2.2 key: a measured vector's key
  in angle brackets may declare `sig-figs` and `last-digit`, component by
  component; a zero component is exact; the `last-digit` allowance holds
  for a response typed in i, j, k; an SI unit typed after a vector is the
  `unit` verdict. That last fixed a fault older than this book: a unit
  opening with `k` — km, kg, kN — was read as the unit vector k. Physics 1
  joined `realVariables`.
- **Every gate scoped to a book by its path was ruled**, by four surveys
  (104 named lints, 88 inline rules, 84 sites in the source gates, tools,
  and browser tests) and then five adapting agents on disjoint files. The
  outcome is in `physics.md`, "The gates". `tools/lib/books.mjs` (the book
  profiles) and `tools/lint/physics-rulings.mjs` (each named lint's ruling,
  with a test that fails when one is missing) are new.
- **The source gates read the book.** Before, they saw none of its 2,001
  exercises and would have passed any page; adding the book's key to the
  keyed-only list alone still read none, because the exercise classes and
  the Check Your Understanding note are this book's own.
- **The Interactive links were followed**: 49 addresses, 46 landing, three
  in Chapter 13 not answering (`physics.md`, "Interactive boxes and
  simulations").
- **A specimen page** cut from Section 2.1 is a lint fixture
  (`tools/fixtures/physics-specimen.md`): sound, it passes; ten planted
  defects are each reported.

### What the work turned up

- The first specimen was written with Calculus's punctuation inside the
  math, and the gates refused it line by line: the physical-sciences page
  takes Chemistry's typesetting. `physics.md` now says so in "Decided".
- `npm run check:external-links -- <root> --register <file>`, the form
  `AGENTS.md` gave, passed `content` as the root: a register written that
  way would have held every book's rows. The writer now refuses any pair
  but a book's own root and its own register, and the documents give the
  `node` form.
- The table gate's reader dropped `^` and `_` in a math cell, so `10^{24}`
  and `1024` read alike. Physics's appendices are tables of powers of ten;
  the reader was changed before any is authored.
- Source defects seen in passing, to be read against the PDF and logged
  when their pages are authored: 4.1 (m58291) sets the letter "r" where a
  vector arrow belongs; Appendix A (m58777) gives the magnetic dipole
  moment's unit as N·J/T and abbreviates the pascal "P"; Appendix G
  (m58620) prints "lota" for Iota and a lowercase capital Psi; 2.2's
  five-vector exercise (fs-id1167132612418) letters its vectors a, b, c,
  d, f, and its two figures' descriptions disagree on E and F.

### For Derek

The six open questions, each with its recommendation, are in `physics.md`,
"Open, for Derek": the figures of a measured key, the vector typing line,
Appendix C's constants (CODATA 2022 recommended), the Source-note sentence
for a wrong sign, a symbol in a text-in stem, and the Chapter Review page's
name. None blocks the pilot.

### Next

The pilot: Sections 2.1 and 2.2, which write `docs/briefs/physics/`, the
prep tool, and the authoring rules.

## The pilot: Sections 2.1 and 2.2 (December 23, 2026)

Scalars and Vectors (m58277) and Coordinate Systems and Components of a
Vector (m58278), the book's first two pages, with the Chapter 2 landing and
a scaffolded Chapter 1 landing. The book stays `scaffolded` (2 of 99
sections) until a chapter is finished.

### Decided before the wave

Derek took four of the six open questions as recommended: the vector typing
line, CODATA 2022 for Appendix C, an italic symbol in a text-in stem, and
`chapter-review.md` titled "Chapter N Review". The figures question and the
sign-or-direction Source note were left for the pilot.

### What was written

- **Section 2.1**: 15 figures, 20 key terms, 40 items (20 fill-ins, 16
  multiple choice, 3 self-checks, 1 text-in); 16 keyed exercises carried,
  13 unkeyed omitted, 5 fillers. **Section 2.2**: 10 figures, 8 key terms,
  32 items. No `apfigure`: every datum is a printed label.
- **The kit**: `docs/briefs/physics/` (author, checker, solve, claim-pass,
  consistency, render-reader, fix-check, run-facts template, and `run.md`),
  `tools/source/physics-prep.py`, and the authoring rules in
  `docs/subjects/physics.md`, which the pilot's rulings now fill.
- **Answer shapes ruled**: `graphical-method` (a ruler-and-protractor answer
  keyed from the data, to a named place, with the new form token `drawn`),
  `vector-along-a-line`, `polar-coordinates` (radians as a decimal), and the
  rule for several questions in one stem.
- **Figures of a measured key**: rules (a) to (d) and one footer clause in
  place of a note and an erratum per key. Of 43 measured keys, 13 differ
  from the print only in figures (5 of them graphical) and 2 in value.
- **Errata 5420–5434**, the book's first block: four corrected keys or
  answers (Problem 37's lettering, Problem 43, Problem 45, the minimum
  resultant printed "zero"), a false rule for the difference of two
  antiparallel vectors, a construction example 8° off its own data because
  its figure is not drawn to its labels, misroundings, loose sentences,
  wrong alts, and typos.

### What the gates learned

Four gate rounds (two agents, two rounds each): the footer-licence lint for
every pinned book; Key terms form; lettered `<list>` parts; a figures-only
key under a footer clause as a book-profile switch; vectors along û,
radicals and π multiples inside points; list answers split one item per
question; a self-check that covers a whole lettered exercise; the `drawn`
token with its own feedback (a near miss no longer speaks of atomic masses,
and a wrong measurement ending in zero is wrong, not "short of figures");
the grader's table sentence set per book; the replay typing each stem
number at the key's figures (three Chemistry coincidences recorded); six
lints from the consistency reading; phone-width tiles
(`screenshot-tiles.mjs --width 390`); and a resize fault that blended the
edge rows of an image variant.

### What the work turned up

- The values reading before authoring settled almost every ruling of the
  wave; it stays in the recipe.
- The first checker opened the page before solving. The second was handed
  the masked page by the parent, solved 37 of 37 before seeing a key, and
  simulated careful drawings: "two significant figures" was 10 km on one
  graphical item and 0.1 km on another, so the row now names the place.
- The parent held two body faults out of the first rulings; the claim pass
  and a rendered-page reader each found both without being told.
- The blind solve agreed on all 66 graded items; three "also defensible"
  notes were adjudicated with the key standing.
- **Found, not this run's**: the resize fault left gray first and last
  pixel rows on 219 image variants of four other books (list in the gate
  report; none re-encoded). A re-encode run is recommended.
- Line breaks can fall between inline math and a hyphenated word attached
  to it ("$xy$" / "-plane"), on every book; cosmetic, not fixed.

### Verified at close-out

`npm test` green; both source gates with no failure on either page
(`--min-confirmed` 9,680 → 9,744, `--min-covered` 6,232 → 6,265,
`--min-exercises` 25,324 → 25,396, `--min-replayed` 16,561 → 16,614);
`verify:replay`, `source:verify`, the build and its audit; the browser suite
(328 passed, the two Physics pages added to the axe list, light and dark);
`verify:typed` on the chapter, 66 of 66 keys typed into the real fields
correct and 75 variant typings each with the verdict the playbook promises
(the tool learned symbolic and vector keys, and to press Shift for `|`);
`type-keys.mjs`, 46 of 46 fill-ins. Phone width (390 px): no overflow on
either page.

### What it cost (subagent tokens)

About 4.8 million in 21 agent runs. Authors 343k (2.1) and 352k (2.2), each
with two ruling rounds; checkers 299k and 234k; the values reading 163k;
claim pass 180k; consistency 245k; rendered-page readers 218k and 193k;
blind solve 124k. The gate took 1,144k in four rounds (243k, 249k, 337k,
315k) and the kit 946k (prep tool 152k, briefs 225k and 143k, the playbook
and `run.md` 426k), neither of which a later chapter repeats at this size.
Clerks: pins 94k, errata draft 168k, its verifier 96k.

### For Derek

`physics.md`, "Open, for Derek", five questions, each with a
recommendation: one footer clause for figures-only keys; the existing
corrected-key note for a sign or direction (no case met); an icon-less box
for the book's 213 boxed equations before Chapter 3; no on-screen sentence
about figures; `hint-names-operation`.

### Next

Sections 2.3 and 2.4 and Chapter 2's Chapter Review page (the page type is
built before that chapter closes), then Chapter 1. Before Knowledge Check
1: worked examples whose questions are a lettered list (m58284).

## The pilot's decisions, the equation box, and the readiness scan (December 24, 2026)

Derek read the pilot's five open questions and said: "Okay, apply your
recommendations now. Then, do another pass through the pilot content to
check for anything else we need/need to know before authoring the rest of
the book." No page was authored. The work was the parent's own, with no
subagent.

### Decided

All five as recommended, each now recorded in `physics.md` where its rule
is: one footer clause for a key that differs from the print only in its
figures; the ordinary corrected-key note for a wrong sign or direction; an
equation box with no icon; no on-screen sentence about graded figures; and
`hint-names-operation` as it stands.

### What was done

- **The equation box.** `layouts/shortcodes/equationbox.html` and
  `.ap-equation-box`: the info callout's ground, edge, and ink, with no icon
  and no icon column, so the equation sits on the center of the text column.
  The pilot's fifteen boxed equations were converted (six in 2.1, nine in
  2.2), and the two footers now say "kept in boxes". No item's hash moved.
- **Two lint rules hold the form**, on every book: a callout holding only
  display equations is refused, and so is an equation box holding anything
  else. No other book had such a callout. The source's 213 boxes were read
  first: 211 hold one equation, 4.2's holds two, 15.1's six, and none holds
  text.
- **The corrected-key note on Physics** is refused the words "sign",
  "direction", "opposite", and "reversed" after the quantity it names
  (`corrected-key-note-template`). No page has such a key.
- **The specimen** gained a boxed equation and two planted defects (fourteen
  in all).
- **The readiness scan**: every keyed answer of the book sorted by form from
  the prep tool's inventory, the source read for how it prints *g*, which
  appendices its sections link, where its tables and feature boxes stand,
  and 57 probes of the grader with the forms the pilot had not met. The
  findings are in `physics.md`, "What the readiness scan found", and what
  they owe is in "Owed, and when".

### What the work turned up

- The specimen test planted its defects with `String.replace(sound,
  defect)`, and `$$` in a replacement string is one `$`: a planted display
  arrived as inline math, and the new rule looked dead when it was the test
  that was wrong. The test now replaces through a function.
- **The grader already takes a function of time**, scalar or vector, and
  every form Sections 2.3 and 2.4 key. Two rough edges: a unit typed after an
  expression is `incorrect`, not the `unit` verdict; and against a wave
  function keyed with a rounded coefficient, the exact one is `incorrect`.
- **The source does not hold one value of *g*.** A key's third digit turns
  on it from Chapter 3 to Chapter 16.
- **The first titled law boxes are in Section 2.4**, the next run, and the
  reason the equation lost its icon applies to them.
- The earlier entry above places the stray "r" in "4.1 (m58291)"; m58291 is
  Section 4.3, Projectile Motion.
- The pilot's two pages cost about 0.8 million subagent tokens a section in
  authors, checkers, and rendered-page readers, and about 1.1 million a
  chapter in the readings that run once. Chemistry's late chapters ran at 2
  to 3.6 million each. At either rate the remaining 97 sections, 17 Chapter
  Review pages, and five Knowledge Checks are several tens of millions.

### Verified at close-out

`npm run ci` green: `npm test`, `verify:replay` (16,614 spans, none
accepted), the build and its audit, and the browser suite (328 passed, 2
skipped). No baseline moved. Both pilot pages pass `verify-section`. The
fifteen boxes were measured in the built pages at 1,100 and 390 px: every
equation on its box's center, no page scrolling sideways, and one display of
2.2 scrolling inside its box on a phone, as a wide display does anywhere.
Each new rule was sabotaged once on the live page, in memory, and fired.

### For Derek

`physics.md`, "Open, for Derek", two questions, each with a recommendation
and the run it is decided before: which value of *g* a key uses and how many
figures it counts (before Chapter 3; recommended, "Use $g$ = 9.80 m/s²." in
the closing of an item that needs it, three figures); and whether a titled
law or definition keeps the info callout's icon (before Section 2.4;
recommended, the same tinted box with no icon).

### Next

The Chapter Review page type, then Sections 2.3 and 2.4 and Chapter 2's
review page, as the entry above says. Before Chapter 1: Appendix B. Before
Chapter 3: the *g* decision, the `unit` verdict after an expression, and
the `function-of-time` row.

## The two decisions, the Chapter Review page type, the appendices, and the function row (December 24, 2026)

Derek read the readiness scan's two questions and what was owed, and said:
"Let's apply your recommendations for the decisions. Anything open for me
for physics so far, apply your recommendations. For the chapter review page
type, let's keep this similar to math, matching as many to fill ins as we
can and then utilizing the other types when necessary. Let's also author
all the appendices needed for physics, and then create a ruling for the
function of time answers." No section was authored. A second session waited
for this one's commit before authoring the rest of Chapter 2 and Chapter 1.

### Decided

- **The value of *g*** and **the titled box**, each as recommended
  (`physics.md`, "The value of $g$"; "Worked examples and body claims").
- **What applies across disciplines is reused.** The parent proposed that
  Appendix F show the site's own periodic table, Chemistry's, in place of
  the source's raster. Derek: "I think that's a great idea to reuse the
  periodic table. We should do that for anything that's applicable across
  disciplines." Appendix C's constants were then put on the one CODATA
  store Chemistry's Appendix D reads.

### What was done

- **The Chapter Review page type.** `chapter-review.md`, `source_review`, a
  fixed lead paragraph, `## Key equations` as one drafted table, then
  `## Additional problems` and `## Challenge problems`, keyed only, a
  fill-in wherever the answer can be typed. Built by two agents from one
  written contract: the map's `reviews` list and every source gate and tool
  in two scopes (a review page carries the chapter-level classes, a section
  page the rest of its module); twelve lints for the page's form, a ruling
  for every section-page rule with a test that fails on an unruled one, the
  validator, the JSON-LD, the axe list, `physics-prep.py review <chapter>`,
  the key-equations mode of `appendix-draft.mjs`, and a specimen with
  Chapter 2's whole table and four of its problems (25 planted defects).
  The brief sections (`author.md` §3a, `checker.md` §5a) and `run.md` §3
  are written. No page is authored: Chapter 2's comes with that chapter.
- **The seven appendices**, A to G, with their landing and the cover's
  list: 4,978 table cells on 20 reference pages now held to the CNXML
  (3,418 on 13 before). Five have the row filter. An independent checker
  solved before it looked, recomputed every conversion factor from exact
  definitions, and read the pages against the PDF.
- **Errata 5435 to 5455**, the appendices' block (5456 to 5464 unused): a
  unit N·J/T, the pascal as "P", a Greek nu for *v*; eleven conversion
  factors that do not follow from the table's own entries; constants the
  2006 print calls exact; the Moon's distance, 0.386 for the 0.384 that
  Section 13.4 cites this appendix for; a table that stops at Uranus where
  its own description lists Neptune and the Moon; a triangle's "90" with a
  raised zero; "lota" and a lowercase capital psi; the source image's
  temporary element names.
- **`titledbox`**: the shortcode, the shared styles, `physics-boxes.mjs`
  (the box's form on every book; on Physics a titled callout refused, the
  footer's count of each kind of box, and the sentence that gives *g*: its
  one form, its place, no second value, no key it prints, its footer
  clause), five planted defects in the specimen (nineteen in all), and the
  screenshot kind.
- **The grader.** A unit typed after a right expression is the `unit`
  verdict where the closing names the answer's unit. A verdict that changed
  from run to run is fixed: the engine compared sines and cosines at random
  points up to ±1000, where roundoff reaches its tolerance, so a true
  identity in several letters was refused on about one call in four; such a
  pair is now decided at the grader's fixed points. Of 10,226 pairs built
  from the corpus's trigonometric keys, no verdict moved.
- **The `function-of-time` row**, ruled from a survey of every keyed answer
  of the book that is a function (32 exercises) and 284 probes: one
  fill-in, exact coefficients, the unit named in the closing; a coefficient
  that must be rounded is its own fill-in under `sig-figs`, with the form
  printed (five exercises, all in Chapters 15 to 17).
- **The 219 image variants** of four other books that the pilot found with
  blended first and last rows were encoded again from their pinned sources
  (Anatomy and Physiology 73, Biology 46, Chemistry 34, Microbiology 66).
  Each kept its size; the manifests did not change.

### What the work turned up

- **Physics 1 is the first book with units and appendices**, and the
  sidebar listed the Appendices as the last entry of "Unit 1: Mechanics": a
  page with no `source_chapter` stays in the open unit. The folder now
  leaves the units, with a browser test.
- **`npm run kc -- weights` derives the appendices' weight from the chapter
  landings on disk**, so it stands at 3 today and climbs with each chapter.
- **The vector typing line had no lint on a section page.** The review
  page's lint was turned on for every numbered Physics section; both pilot
  pages passed as they stood.
- **`verify:source-keys` is stricter on a review page than on a section**:
  an item it cannot match to an Additional or Challenge Problem fails,
  since nothing is added to that page. A stem keeps the source's words.
- **No gate was built for a print worked with 9.81.** The keyed solutions
  that show their working use 9.8 or 9.80, which are one value, so no case
  is known; the rule is written, and the gate waits for a case.
- **The survey's count replaced the scan's**: 32 exercises ask for a
  function, not 29; the scan had counted functions that stand only in an
  answer's working. Six printed answers of the survey do not follow from
  their data (`physics.md`, "What the readiness scan found").
- **The unit verdict after an expression is every book's**, where a closing
  names a unit: a response moves from `incorrect` to `unit`, and none to
  `correct`. Applied without that condition it broke two rows the math
  books pin.
- The appendix author's first reading of the PDF came before its pages; the
  checker's came after, and found one cell the author had kept (1 calorie =
  3.088 ft·lb, corrected to 3.087) and three errata sentences that said
  more than the source shows.

### Verified at close-out

`npm test` green (17,131 unit tests, none failing); `verify:replay`, run on
the final grader, 16,614 spans and none accepted; `source:verify`; the build
and its audit (8,961 of 20,000 files); the browser suite, 333 passed and 2
skipped, with two Physics appendix pages on the axe list in light and dark
and the sidebar test. One baseline moved: `verify:source-tables --min-cells`
3,418 → 4,978. `--min-confirmed`, `--min-covered`, `--min-exercises`, and
`--min-replayed` did not: nothing graded was authored.

A scratch Chapter Review page — the specimen with real frontmatter, and two
titled boxes — was built once in Chapter 2, looked at 1,100 and 390 px, and
removed: its title ("Chapter 2 Review – Physics 1"), its breadcrumb, its
place as the chapter's last sidebar entry, the stacked cells of the table,
and the boxes were as designed, and no page ran past a phone's edge. In a
temp copy of the tree with that page mapped, the source gates passed a
fixture with all eleven keyed problems and refused the specimen for the
seven it leaves out. Five appendix pages were looked at in the build.

Not run: `verify:typed` (no page gained a graded item), and the new `unit`
variant of `typed-keys.mjs` in a browser. Not built: a real Chapter Review
page, so the `seo-jsonld.html` branch was seen only on the scratch page.

### What it cost (subagent tokens)

About 1.55 million in seven agents: the two review-page agents 295k
(map and gates) and 246k (lints and site); the appendix author 215k with
its rulings round, and its checker 205k; the titled box and *g* 253k; the
grader 146k; the Clerk that placed the document text 190k. No values reading, author, or blind solve
ran: nothing graded was authored.

### For Derek

Nothing is open. Rulings of the parent's that he may change, each in
`physics.md`: the Chapter Review page's lead paragraph and its landing
bullet; Appendix D's rows for Neptune and the Moon restored from the
source's own description of its table; a rounded coefficient of a function
asked as its own fill-in; no sentence about *g* on an item whose key is 9.8
or 9.80.

### Next

Sections 2.3 and 2.4 and Chapter 2's Chapter Review page, then Chapter 1,
in the session that waited for this commit. Before Knowledge Check 1: the
worked examples whose questions are a lettered list (m58284), and the
quota. At Chapter 9: Section 9.6's distance to the Moon. At Chapter 16: the
wave functions' coefficients, and an unfinished sum of two waves, which
grades correct against the product.

## Chapter 2 finished: Sections 2.3 and 2.4 and the Chapter Review (December 24, 2026)

Chapter 2, Vectors, is the book's first finished chapter: Section 2.3
Algebra of Vectors, Section 2.4 Products of Vectors, and the first real
Chapter Review page joined the pilot's two sections, and the book's status
moved from `scaffolded` to `in-progress`. The run followed
`docs/briefs/physics/run.md` from the commit of the appendices.

### Decided before the wave

Twelve decisions in the run facts, each probed on the grader, and twelve
amendments after the wave. Seven are new answer-shape rows of `physics.md`
(`vector-product`, `zero-vector`, `unit-vector`, `whole-number-vector`,
`unevaluated-arctangent`, `polar-pair-in-letters`,
`either-of-two-vectors`); four are figure rules ("The figures of a measured
key": the inverse-cosine clause of rule (c); rule (e), two figures at
least; a printed negative angle keyed negative; `last-digit:1` never on a
vector).

### What was written

| Page | Graded items | Self-checks |
|---|---|---|
| Section 2.3 Algebra of Vectors | 39 fill-ins | 1 |
| Section 2.4 Products of Vectors | 32 (31 fill-ins, 1 text item) | 2 |
| Chapter 2 Review | 20 fill-ins, under 31 key equations | 5 (three proofs) |

Each section had one author and two rulings rounds, a checker who solved
from a masked page (all 33 and all 32 keys matched), the claim pass (8
findings, no key changed), the consistency reading (24 findings, no wrong
key value), and a render reader at 1,100 and 390 px. The review page had
its own author, checker, render reader, and claim pass. A fix-check reader
then read every rewritten hint, stem, note, and footer.

### What the gates learned

Three rounds of a gate agent, in `tools/`, `assets/`, and `layouts/` only:

- The grader takes a grouping comma in a unit-vector component
  (`20,000k`); inside angle brackets it is `form`, with a sentence. A
  response equal to a number of the stem but short of the key's figures (4
  for 4.00) is `form`, and digits in a name (DC-3) are not stem numbers. A
  decimal typed for an unevaluated arctangent is `form`. A response in
  parentheses to a vector key with an `accept` is told that parentheses
  name a point. Feedback prints unit vectors as text. 32 probes in
  Chemistry and Physics moved from `incorrect` to `form`; none moved the
  other way, and the replay tallies are unchanged on frozen content.
- Both source gates pair an answer's parts with the stem's by sign,
  product, and case; `verify:source-coverage` honors `accept` for an "or"
  vector and takes a filed vector correction.
- The consecutive-questions lint exempts adjacent items that share an
  opening clause with the stem's data.
- A hyphen after inline math stays on its line ("+x-axis"), in every book;
  a display in a `titledbox` has equal space above and below; the
  key-equation draft writes a tall fraction or sum in `\displaystyle`.
- Three pinned tests learned that a mapped Chapter Review page is read as
  a section is, and that the history report prints `in-progress`.

### What the work turned up

- **Twenty-eight errata, 5465–5492** (5456–5464 were reserved and not
  used), each recomputed by a verifier against the CNXML and the images:
  one wrong sign in a printed answer (Problem 61 (a), the only key that
  differs from the print in value); a stem whose check values its own data
  do not give (Check Your Understanding 2.8); misrounded numbers in six
  worked examples; Additional Problem 87, whose triple product is the
  negative of the volume as the figure is drawn; five alt texts; two
  figures not drawn to their labels; two typos; four misrounded printed
  answers; three minor claims. Twelve have decisions entries.
- **The blind solve**: 91 graded items, no disagreement with a key, 25
  answers flagged as also defensible and each adjudicated. Six flags were
  the solver counting one figure where rule (e) keeps two. One stem
  changed — Problem 55's vector item now names the *y*-axis — and was
  solved again cold.
- **The fix-check** found the word "torque", the key of Section 2.4's text
  item, in that page's footer; `verify-section` passes it. Corrected; the
  reading is now in the recipe. A lint that reads a footer for the page's
  `textin` keys is owed.
- **The review page's checker was not blind**: its prompt named the run
  facts, which print the keys. The recipe now says where that path may
  stand; the blind solve was the page's cold reading.
- **A ruling of the parent's was reversed twice by independent readings**:
  Example 2.17's "≈ −1.0 J" (now −0.99 J), and Conceptual Question 21's
  stem (restored whole when the coverage gate lost five parts).
- Three triple-product stems broke inside a bracket on a phone; a
  bracketed product in a stem is now braced.

### Verified at close-out

`npm test`: 17,147 tests, 0 failing after three pins were taught the
review page and the status (17,141 passed and 3 failed before that; 3 are
todo). `verify:source-keys`, `verify:source-coverage`, and
`verify:source-tables` (5,040 cells, 62 of key equations) with no failure;
`lint` 1,299 files, 0 errors; `verify:replay` 16,694 spans, none accepted;
`source:verify`; the build and its audit (8,967 of 20,000 files).
Baselines moved: `--min-confirmed` 9,744 → 9,840, `--min-covered` 6,265 →
6,333, `--min-cells` 4,978 → 5,040. The browser suite and the typed-key
runs are recorded in the commit message.

### What it cost (subagent tokens)

About 5.5 million for Chapter 2, in some thirty agents: the values reading
295k; the facts Clerk 133k; the authors 496k (2.3), 653k (2.4), and 296k
(review), rulings rounds included; the three checkers 819k; the claim
passes 324k; the consistency reading 289k; the render readers 715k; the
gate agent 515k in three rounds; the fix-check 260k; the blind solve 214k;
the errata drafter and verifier 375k; the pins Clerk 107k. Chapter 1's
values reading (308k) and facts (106k) ran in the same session.

### For Derek

Four questions are open in `physics.md`, "Open, for Derek", each with its
recommendation and the pages carrying it: the two-figure floor on six keys
of Section 2.3; the direction-angle key equation printed without its
quadrant condition; a wide key-equation row on a phone; 360 typed for 361
yd graded `form`.

### Next

Chapter 1, Units and Measurement: seven sections and a Chapter Review
whose key equations and problems are in two modules. Its values reading
and run facts are drafted; three new answer shapes (an order of magnitude,
a dimension, a prefixed quantity) are to be ruled on the grader first.
Owed before Chapter 3: the part pairing of Section 3.5's Problem 67
against its twin, and a lint that reads a footer for its page's `textin`
keys.

## Chapter 1: Units and Measurement (December 24, 2026)

Chapter 1 is the book's second finished chapter: seven sections and its
Chapter Review, authored in one wave in the session that finished Chapter 2,
by `docs/briefs/physics/run.md`. The block of Chapters 1–4 is not closed, so
no Knowledge Check follows yet.

### Decided before the wave

Eleven decisions in the run facts, each probed on the grader, and four
amendments after the wave. Five are new answer-shape rows of `physics.md`:
`order-of-magnitude`, `dimension`, `prefixed-quantity`,
`one-figure-percent`, and `dimension-and-unit`. Three of the parent's own
rulings were wrong and were amended: a typing-line example that was the key
of two items, a closing ("or as 1") that gave away a dimensionless part,
and a replacement fill-in whose key the body prints.

### What was written

| Page | Graded items | Self-checks |
|---|---|---|
| Section 1.1 The Scope and Scale of Physics | 12 (10 fill-ins, 1 choice, 1 text item) | 3 |
| Section 1.2 Units and Standards | 31 (14 fill-ins, 1 choice, 16 text items) | 4 |
| Section 1.3 Unit Conversion | 14 (13 fill-ins, 1 choice) | 2 |
| Section 1.4 Dimensional Analysis | 14 (8 fill-ins, 6 choices) | 1 |
| Section 1.5 Estimates and Fermi Calculations | 8 (7 fill-ins, 1 choice) | 2 |
| Section 1.6 Significant Figures | 17 (13 fill-ins, 3 choices, 1 text item) | 3 |
| Section 1.7 Solving Problems in Physics | 5 (2 choices, 3 text items) | 1 |
| Chapter 1 Review | 20 (14 fill-ins, 6 choices), under 1 key equation | 1 |

Each page had one author and up to three rulings rounds, and a checker who
solved from a masked page without the run facts: every key of the eight
pages matched. Two claim passes (twelve sourced findings on Sections
1.1–1.4; three wrong source statements on the rest), the consistency
reading (twelve findings), four render readers at 1,100 and 390 px (nothing
wrong, some thirty things that would mislead), and two fix-check readers
(28 exact changes and six judgment calls, all but one applied) found no
wrong key. Section 1.7 has no keyed exercise and is practiced on fillers
from its own text.

### What the gates learned

Two rounds of one gate agent, in `tools/`, `assets/`, and `layouts/` only.
All 36 first failures of the source gates were the gates not reading a new
form; none was a page fault.

- **A pasted exponent without braces lost its factor**: `LT^-1` pasted as
  text graded correct against the key `L`, in every book. Fixed, with a
  browser test that pastes.
- A dimension field keeps lower-case letters (`lt` was MathLive's shortcut
  for <) and answers them "Use capital letters: L, M, and T."; a wrong
  letter on a dimensionless key is plain `incorrect`, and `L^0=1` is
  correct there.
- A bare power of ten: `10^{28}` is no longer read as 10; an unrounded
  estimate that rounds to the key's power is `form`, told to round to its
  order of magnitude; no message speaks of a unit unless the closing names
  one; an unfinished quotient is asked for "a single power of ten".
- A prefix name is held to the printed unit's prefix, and a symbol or a
  unit typed for it is told "Enter the name of the prefix alone."
- The source gates read a unit choice that stands beside its dimension
  fill-in, an uncertainty printed as a measure and as a percent, and the
  word "(b) no" in every book; the closing-unit lint reads "10⁹ m".
- In a formula over sixty characters a number stays with its power and
  unit (`layouts/_partials/math-breaks.html`): eleven pages of the corpus
  split one on a phone before.

Left: coverage does not notice a dimension fill-in of review Problem 81
dropped while its unit choice stands; in a section an item that matches no
exercise is listed, not failed.

### What the work turned up

- 38 errata, 5493 to 5530, and 18 decisions entries: among them the
  Whirlpool Galaxy's distance, two entries of the table of orders of
  magnitude off the section's own rounding rule, log 250, the degree
  Celsius and the liter beside the SI, the 2019 kilogram, Everest's height,
  "atoms" for molecules in Problem 57, 1 lbm = 0.4539 kg, and the rule in
  italics on significant figures that is false for sums.
- A Source note under a figure reads as a correction of its caption; a hint
  that names the one bold term hands over a recall key; two fix-check
  readers gave one footer the same clause twice. Each is a rule now
  (`physics.md`; `run.md`).

### Verified at close-out

The blind solve answered 121 items: 104 agree, 0 disagree, 17 "also
defensible", every one an equivalent form the grader takes or the source's
own keyed answer. `verify:source-keys` and `verify:source-coverage` 0
failures; source tables ✓ 5,042 cells; lint 1,307 files, 0 errors; replay
16,905 spans, none accepted; `npm test` 17,173 tests, 0 failures, 3 todo;
build audit 9,001 of 20,000 files. Baselines: `--min-exercises` 25,495 →
25,633, `--min-confirmed` 9,840 → 9,972, `--min-covered` 6,333 → 6,432.
The browser suite and the typed-key runs are recorded in the commit
message.

### What it cost (subagent tokens)

About 8 million, in some forty agents: the values reading 308k and the
facts 106k (in Chapter 2's session count); the eight authors about 2.4
million with their rounds; the eight checkers 1.79 million; the claim
passes 416k; the consistency reading 309k; the render readers 1.03 million;
the gate agent about 410k in two rounds; the fix-check 467k; the blind
solve 159k; the errata drafter and verifier 420k; the pins Clerk 79k.

### For Derek

Six questions are open in `physics.md`, "Open, for Derek", each with its
recommendation and the pages carrying it: worked estimates keep the
source's rounded steps; an anchor on a figure, so that four items of
Section 1.1 can link the table they read; "key equations" in the plural
for a chapter with one; a root-of-squares answer refused in Section 1.6;
"to one significant figure" said in the closing of an uncertainty; compound
units as the source prints them.

### Next

Chapter 3, Motion Along a Straight Line. Owed before it, from Chapter 2:
the part pairing of Section 3.5's Problem 67 against its twin, and a lint
that reads a footer for its page's `textin` keys. From this run: the two
coverage gaps above.

## The ten decisions of Chapters 2 and 1, and an anchor on a figure (December 24, 2026)

Derek read nothing new and said: "Let's process anything open for me for
physics, apply your recommendations for any and then let me know if any
remain open." Ten questions were open, four from the run that finished
Chapter 2 and six from Chapter 1. No section was authored.

### Decided

All ten as recommended, each recorded where its rule is and in the table of
`physics.md`, "Open, for Derek". Nine left the pages as they stood: two
figures at least on a key that strict counting leaves at one; a key equation
as the source prints it; a wide key-equation row scrolling inside its table;
360 for 361 yd graded `form`; a worked estimate's rounded steps; "Key
equations" in the plural; a root-of-squares percent graded `incorrect`; the
count of figures said in the closing of an uncertainty; compound units as
printed.

### What was done

The tenth was built. **A `mediafigure` takes an optional `id`**, in every
book, and the four items of Section 1.1 that read the table of orders of
magnitude link it: "[the table of orders of magnitude
above](#orders-of-magnitude)".

- The shortcode refuses an id that is not lower-case words joined by
  hyphens; the lint holds that form, that an id is one of a kind on its
  page, and that a stem's same-page link names a figure above its item.
- `ledger-carry` reads a same-page link as its words and a figure's `id` as
  no change to the figure, so the four records carried and nothing was
  re-solved; the four stranded records were pruned.
- A linked figure has `scroll-margin-top`, so the jump lands it under the
  sticky navbar: a browser test clicks the link and measures the gap
  (16 px at 1,100 px wide).
- The rule is in `physics.md`, "Figures", the author's brief, and the shared
  playbook's `mediafigure` entry.

### Verified at close-out

`npm test` green; `verify-section` on Section 1.1 ✓; the build and
`check:links` ✓ (1,312 HTML files); the new browser test ✓. The ledger
stands at 25,633 records.

### For Derek

Nothing is open.

### Next

Unchanged: Chapter 3, Motion Along a Straight Line, with what Chapters 2 and
1 owe before it (the part pairing of Section 3.5's Problem 67, the footer
lint for `textin` keys, and the two coverage gaps).

## The pipeline work owed before Chapter 3 (December 24, 2026)

Derek said: "Let's do this pipeline work now, and anything else left over
before we continue authoring physics." No section was authored. Two gate
agents worked in `tools/` only, one of them for two rounds, and a second
reader applied the footer rewordings the new lint asked of Chemistry.

### What was built

- **Part pairing.** Section 3.5's Problem 67 paired with its unkeyed twin,
  Problem 66, or gave every part to (e): the words the source prints after
  the last part are now read into every part. 9.1's Problem 19 (b) and
  Chapter 17's Additional Problem 135 pair with their own parts. Restated
  with their whole stems, none of the book's 805 keyed parts is mispaired
  (two were). Problem 66 is now reported when a page renders it; before, an
  item of it could stand for Problem 67. Problem 19 (b), answered "same as
  a.", passed any key uncompared and is now held to (a)'s value.
- **Every printed quantity is owed its item.** Cutting one item of a part
  whose answer prints several quantities was silent: of 309 items on the
  eleven pages, 131 could be cut unnoticed, and 46 can now (23 are the
  pages' own items; 14 fair, where a self-check prints the whole answer; 9
  named in `physics.md`, "Limits"). Review Problem 81's six dimension
  fill-ins and six unit choices each fail by name when cut. No live page
  failed under the rule.
- **A drifted item fails in a section** (`driftedFrom`, Physics 1 only). It
  fails none of the 23 author's own items of the eleven section pages, which
  is a small sample. In the other books it would fail from 2 items
  (Chemistry) to 1,072 (Calculus Volume 3), mostly fill-ins the matcher
  refuses on their numbers, and is not on there.
- **A footer prints no text item's answer** (`tools/lint/footer-text-key.mjs`),
  the lint owed since "torque" stood in Section 2.4's footer. On for Physics
  1, the seven math books, any new book, and Chemistry, after 42 rewordings
  on 24 of its pages (27 as the gate agent wrote them, 15 changed by the
  second reader: three of Section 18.9's had named sodium hydroxide, the
  product its equation item asks for). No common word is exempt.
- **The Knowledge Check tool** keeps each part of a worked example whose
  question is a lettered list (11 of the book's 217 examples have a list),
  lists the four examples that have no paragraph titled Solution (217 of
  217, from 213), and its `sources` gate takes the 9.0 m/s of Section 3.2's
  example, which it had refused.
- `μW/m²` is read as a unit (a fraction with a power inside it was lost).

### What the work turned up

- The owed list in this file named one part pairing; the gate agent's
  report of that day named three, and the other two were written nowhere in
  the repository. They were found in the earlier session's scratchpad.
- Chemistry's playbook recorded the footer rule as "measured and rejected".
  It is an error there now; the sentence was rewritten.
- The every-quantity rule, tried on Chemistry, flags 80 units, none of 12
  read a missing item: it is not usable there as it stands.

### Verified at close-out

`npm test` on the final tree: 17,203 tests, 0 failing, 3 todo;
`verify:source-keys` 9,972 confirmed and `verify:source-coverage` 6,432 of
6,432, both byte-identical in their verbose output to the runs saved before
the work; `verify:kc-sources` 70 confirmed; lint 1,307 files, 0 errors; the
build and its audit (9,001 of 20,000 files). Chemistry's `kc examples`
listing for its 21 chapters is byte-identical. Each new rule was switched
off once and failed a test (20, 24, and 6 sabotages). No baseline moved, and
the browser suite was not run: no layout, script, or style changed.

### What it cost (subagent tokens)

About 1.1 million in three agents: the pairing and coverage gate agent 365k
and 224k in its two rounds; the footer-lint and Knowledge Check gate agent
310k; Chemistry's second reader 189k.

### For Derek

One question, in `physics.md`, "Open, for Derek": the three life-sciences
books print their text items' answers in their footers on purpose, as the
list of what was added (Anatomy and Physiology 880 items, Biology 1,118,
Microbiology 465; 5,286 places on 492 pages). Recommended: reword them in a
run of their own, one book at a time, after Physics 1's first block; they
stand on the lint's owed list until then.

### Next

Chapter 3, Motion Along a Straight Line, with nothing owed before it. At its
values reading: "4.08 g", a multiple of gravity that the keys gate reads as
grams, and a ruling on a working value coverage may ask for (3.4's
`fs-id1168329462605` (c)). Before Knowledge Check 1: the quota.

## The life-sciences footers reworded, and a footer reading owed at block 1 (December 24, 2026)

Derek decided the one open question: the three life-sciences books' footers
reworded now, not after block 1, "and then we'll process the physics part
when the first block there is done". The run is recorded in
`docs/history/anatomy-physiology.md`, `biology.md`, and `microbiology.md`:
5,286 places on 492 pages, `FOOTER_TEXT_KEY_OWED` empty, every book held to
the lint.

**What this book owes from it.** The lint finds a text item's answer and
nothing else. The life-sciences second readers changed about 600 clauses the
lint passed: a key said in other words, a stated multiple-choice key or its
list of distractors, a key in a figure's file name, a false place, a wrong
count. Physics 1's footers have been under the lint from the first page and
have had no such reading. It is owed for Chapters 1 to 4 when Chapter 4
closes block 1, before Knowledge Check 1 (`physics.md`, "Owed, and when";
`run.md`, step 11): one reader per chapter on
`docs/re-review/brief-footer-keys-reader.md`. Whether the checker's brief
should carry that reading for every later chapter is decided from what the
block's reading finds.

### Next

Unchanged: Chapter 3, Motion Along a Straight Line. Before Knowledge Check 1:
the quota, and the footer reading of Chapters 1 to 4.

## Chapter 3: Motion Along a Straight Line (December 24, 2026)

Chapter 3 is the book's third finished chapter: six sections and its Chapter
Review, by `docs/briefs/physics/run.md`. Block 1 (Chapters 1–4) is not
closed, so no Knowledge Check follows yet.

### Decided before the wave

Ten numbered decisions in the run facts, each key probed on the grader, from
a values reading of all seven pages' keyed answers, and ten amendments after
the readers. New to the book: a multiple of $g$, lettered times sorted by the
sign of the acceleration, the unit of a letter, an acceleration given in
pieces, a tie keyed through `accept`, a working value with no item, and the
first functions of time, keyed by the row ruled for them before the run. No
graded item reads a value off a scale, so the chapter has no `apfigure`.

**The parent's own decisions that were wrong, and what caught each:**

| The decision | What was wrong | Caught by |
|---|---|---|
| Closings in "meters per second" | the author's brief says "m/s" | the first author, who followed the brief; five pages changed |
| A tie keyed `last-digit:1` | 540 graded correct for 525, −8.24 for −8.225 | Section 3.4's rendered-page reader, on the first of the two |
| One-figure whole-number keys under `sig-figs:1` | `-6.0`, honest from $t$ = 1.0 s, was refused | the consistency reader |
| A sentence ruled into Section 3.1's model answer | it printed "length", the key of the page's cloze | the page's author |
| A note on negative time linking Section 3.5's example | the example calls its own negative root "not physically meaningful" | the readers of Sections 3.1–3.2 and the consistency reader |
| Conceptual Question 11's added sentence, ten words long | the keys gate could no longer pair the item | the gate; shortened |
| Problems 79 (b), (c) with no unit in the closing | a right answer typed with its unit was `incorrect` | Section 3.6's checker |
| Problem 53 (c) without the self-check its twin 55 (c) has | its stem asks for the working too | Section 3.4's checker |
| Problem 101's reading in a note after the item | the stem could not be solved from its own words | the blind solver |

The other amendments: a Source note about a model answer stands inside it;
the bar of an average is `\overline`; "Give the reason for your answer.";
"with … as the positive direction". The replaced decisions were not struck
from the run facts, and the consistency reader listed them.

### What was written

| Page | Graded items | Self-checks |
|---|---|---|
| Section 3.1 Position, Displacement, and Average Velocity | 12 (10 fill-ins, 1 choice, 1 text item) | 2 |
| Section 3.2 Instantaneous Velocity and Speed | 10 (8 fill-ins, 2 choices) | 5 |
| Section 3.3 Average and Instantaneous Acceleration | 11 (4 fill-ins, 5 choices, 2 text items) | 4 |
| Section 3.4 Motion with Constant Acceleration | 27 (22 fill-ins, 3 choices, 1 text item, 1 sort) | 9 |
| Section 3.5 Free Fall | 24 (21 fill-ins, 3 choices) | 3 |
| Section 3.6 Finding Velocity and Displacement from Acceleration | 16 (11 fill-ins, 3 choices, 2 text items) | 0 |
| Chapter 3 Review | 35 fill-ins, under 18 key equations | 1 |

135 graded items and 24 self-checks. Eleven are fillers: one in 3.1, five in
3.3, two in 3.4, three in 3.6. Three upstream corrections postdate the PDF
(two keys of 3.5, the stem of Problem 99) and were followed.

**Finished pages changed:** Section 1.3 (a closing now "in km/My", and two
footer counts), the footers of Sections 2.2 and 2.4 and of Appendix B (counts
from 10 in digits), and the Chapter 2 Review (a Source note moved inside its
model answer). Two of their ledger records, the closing of 1.3 and the
self-check of the Review, were carried by hand.

### What each reading found

- **The seven checkers**, solving from masked pages: every key matched; 34
  defects (5, 6, 4, 11, 4, 2, and 2 by page), most in rubrics, hints, and
  closings.
- **The claim passes**: 29 findings on the landing and the sections, 4 on the
  Review, no key wrong. The heaviest were two converses (the zeros of the
  velocity "give the minimum and maximum"; the same of the acceleration),
  average velocity "under constant acceleration" in the key terms, negative
  acceleration "sometimes called deceleration" in the Summary, $g$ called
  negative in the problem-solving strategy, "stopping time" for stopping
  distance, and a proton's acceleration four powers of ten too small. Six
  findings were declined.
- **The consistency reading**: 16 findings, all taken; the first two were the
  two bars of an average and the one-figure keys.
- **Five rendered-page readers** at 1,100 and 390 px: 1 wrong, 17 misleading,
  29 cosmetic.
- **The fix check**: 9 exact changes and five judgment calls, four of them
  taken.
- **The blind solve**: of 135 items, 105 agreed, none disagreed, and 30 were
  flagged. Two stems it could not settle from their words, Problems 91 and
  101, were reworded and their 4 items solved again by a fresh solver, all in
  agreement: 109 agree, 0 disagree, 26 flagged and adjudicated, nearly all
  another writing of the key or its count of figures.

### What the gates learned

Three rounds, the third by a fresh agent, in `tools/` and `assets/` only,
with 20, 37, and 47 sabotages, each caught by its test.

- **Round 1**, before the pages settled: "in multiples of $g$"; a printed
  fraction and a printed quotient; an answer in pieces, one value per
  interval; the unit of a letter; the sort of lettered times; the register of
  working values; `ruling:try --module` reading the filed deviations.
- **Round 2**: vectors told apart by their time; a Source note inside a model
  answer left out of its share of the source's words; the unit after a
  function; a derivation in symbols compared by its characters; a minus set
  as text; a path that matches nothing now fails the coverage gate; the
  closing-unit lint.
- **Round 3**: the five page-form lints; "Give the reason for your answer."
  allowed; the Review's four misreadings; a negative key refused where a size
  is asked. In the grader, a one-letter unit, a unit on a coefficient, and an
  answer in m/s² for a multiple of $g$ each get their own verdict or message,
  and "If you looked up a value…" shows only where the item sends the learner
  to a table.
- **On every book's pages**: a display was cut by up to 7 px at its top and
  bottom (2,574 displays on 104 sampled pages, now none), the invisible
  permalink wrapped to a line of its own under 74 headings on a desktop and
  210 on a phone (now none), and long breadcrumb names were cut with no
  ellipsis (now none). All three are in `assets/css/custom.css`.
- **The build audit found two things**, both fixed by the parent: a
  `selfcheck` inside a `followup` printed the id of the page's first one
  (Section 3.4; `layouts/shortcodes/selfcheck.html`), and the sign ⅛ was in
  neither list of `data/math-symbols.json` (Section 3.6).

### What the work turned up

- 55 errata, 5531 to 5585, and 19 decisions entries (5531 to 5549). Eleven were numbered during the run for the
  gates' entries (5531 to 5539, 5541, 5542): five corrected keys (Problems 77
  (b), 81 (a), 89 (b), 103 (c), 109 (c)), five model answers, and the table of
  speeds. 5540 and 5543 to 5549 are a model answer's reason and the body's
  corrections.
- **A held fault is not held if the authors can read it.** The values files
  listed the body faults, and an author corrected one before the claim pass
  had read it. They go in a file of their own now (`run.md`, step 7).
- Two units printed for one speed disagree in three places of the chapter
  (24.6 m/s and 56 mi/h, 26.8 m/s and 100 km/h, 54 m/s and 123 mph). The
  values reading saw them, and the run facts decided none.
- The keyed answers on the Moon and the text give its $g$ four values
  (`physics.md`, "The value of $g$").
- Problem 115's record, 295.38 km/h, is Burt Munro's 183.58 mph converted by
  a rounded factor; Motorcycling New Zealand gives 295.453, corrected in 2014
  to 296.2593. The stem and its key stay, with a note.
- `tools/verify/rebuild-ledger-results.py` cannot read `3.review.json`; the
  Review's results were merged by themselves.

### Verified at close-out

After the third gate round and the edits it asked for: lint 0 errors,
`verify-section` on the chapter's eight files and the five finished pages it
touched, `verify:source-keys` 10,110 confirmed with no failure (from 9,972),
`verify:source-coverage` 6,552 of 6,552 (from 6,432), source tables 5,078
cells on reference and Review pages, `verify:replay` with four sound
coincidences recorded, 18 of 18 external links, 1,040 sections and 3 Chapter
Reviews mapped. The blind solve: 135 items, 109 agree, none disagree, 26
flagged and adjudicated. The answer ledger: 25,792 exercises, each with its
record. The baselines moved to 25,792, 10,110, and 6,552. `npm test`: 17,276
tests, 17,273 pass, 0 fail, 3 todo. The build audit passed after two fixes
the parent made: a self-check inside a follow-up takes its parent's ordinal
in its id (Section 3.4 had two with one id), and ⅛ joined the unnamed
fraction signs. Typed into the real fields, all 135 keys grade correct; of
141 variant writings, the three that do not are the ones the playbook says
should not (a vector at too many figures, twice; a unit after an
expression). The browser suite: 347 passed, 2 skipped, 0
failed.

### What it cost (subagent tokens)

In thousands, the largest figure each agent's notifications gave: the facts
92; the values reading 364; the authors, through all their rounds, 334 (3.1),
337 (3.2), 332 (3.3), 364 (3.4), 316 (3.5), 356 (3.6), and 308 (the Review);
the checkers 265, 281, 251, 335, 261, 269, and 282; the three gate rounds
198, 168, and 309; the claim passes 278 and 122; the consistency reading 200;
the rendered-page readers 271, 232, 292, 305, and 206; the fix check 365; the
blind solve 161 and the second solver, on four items, 51; the pins 62; the
errata drafter 204 and its verifier 233; this entry and the rules 342.
**About 8.7 million.**

### The rules

The words of each document, before and after: `physics.md` 13,544 → 15,886;
`author.md` 5,136 → 5,344; `checker.md` 3,793 → 3,990; `claim-pass.md` 1,650 → 1,930;
`render-reader.md` 1,101 → 1,190; `run-facts-template.md` 1,173 → 1,271; `run.md`
3,642 → 3,977. About 28 lessons became a lint, a gate, a grader rule, or a test;
about 30 a rule in `physics.md`, eight of them held by one of those; about 30
a check in a brief; and the rest, each on one item, are on their page or in
this entry only.

### For Derek

Thirteen questions are open in `physics.md`, "Open, for Derek", each with its
recommendation and the pages carrying it. The one that reaches past this book
is the "Enlarge figure" link on a phone (436 figures of finished books).

### The next run

Chapter 4, Motion in Two and Three Dimensions: five sections and its Chapter
Review, full of vector functions of time. **It closes block 1**, and is
followed, in this order, by the footer reading of Chapters 1 to 4 and the
block's Knowledge Check, whose quota and kit are still to be set
(`physics.md`, "Owed, and when"; `run.md`, step 11). The documents the block's
runs changed are consolidated after that Knowledge Check, in a session of its
own (`docs/briefs/consolidate.md`).

## Chapter 3's thirteen decisions, and what the playbook owed (December 24, 2026)

Derek read the close-out of Chapter 3 and said: "Let's apply your
recommendations and complete anything owed for the physics playbook."
Thirteen questions were open, and "Owed, and when" held three rows that no
later chapter has to print first. No section was authored.

### Decided

All thirteen as recommended, each in the table of `physics.md`, "Open, for
Derek", and at its rule. Twelve left the pages as they stood: `decimal` for a
one-figure whole-number key; two figures beside a one-figure datum; a
sketched graph as a self-check; Problem 47's one sort without the time d; a
working value in the coverage gate's register; Problem 79 keyed at $t_0$; a
downward velocity asked as a magnitude; Problem 101 kept with its reading;
the sentences added to stems; the four world claims left; 60 beside 59 on
Problem 107 (b); the Chapter Review's lead sentence.

### What was done

**The thirteenth was built: the "Enlarge figure" link on a phone**, in every
book. `mediafigure.html` writes the link for a `diagram` 343 to 704 px wide,
marked `data-narrow`; `custom.css` hides it from 48rem up, with the zoom
cursor; `figure-enlarge.js` leaves a click on an image alone where its link
is not drawn. 489 figures on 244 pages have it: Physics 52 on 12 pages,
Biology 257, Chemistry 66, Anatomy and Physiology 57, Microbiology 57 (the
playbook had counted 51 and 436).

- **Every one of the 489 was read at both widths**, not a sample: a script
  loaded each of the 244 pages at 1,280 and 390 px with every answer opened,
  and checked that the phone draws the link, 24 px tall or more, on a figure
  under its size with no sideways scroll, and that the desk draws none on a
  figure at its own size. Two figures of each book were opened in the viewer
  and their screenshots read.
- **The reading changed the design.** 38 of the 489 are under their size on
  the desk too — all in Chemistry, 37 of them drawings about 625 px wide set
  at 487 inside a self-check's model answer — and hiding their link by the
  width of the window alone would have been wrong. The script now marks a
  phone-only link `data-under` while its image is drawn below nine tenths of
  its width, and the stylesheet keeps such a link at every width. A 700 px
  drawing in the 672 px column of a 1,280 px window is not under nine
  tenths and has no link there.
- Two browser tests: the link's presence, mark, and visibility on every
  figure of a page at both widths, and a click on the image that opens
  nothing on the desk and the viewer where the drawing is marked.
- The rule is in `physics.md`, "Figures", and the shared playbook's
  `mediafigure` entry.

**`rebuild-ledger-results.py` reads `N.review.json`** as the chapter's
`chapter-review.md`, and any other name stops with a sentence. The test
found a second fault: the chapter was matched anywhere in the path, so
Section 1.1 would have been two pages once Chapter 13's first section
existed. It is matched on the page's own folder. `run.md` and the author's
brief send the Review's results to the sections' folder.

**The verdict that changed from run to run** was a false `correct`, and wider
than its row said. The engine's "equal" compares at random points in ±1000
to an absolute $10^{-10}$, and a quotient over a fifth power is under that at
every point: not only the key with `\text{m/s}` after it, but
`-\frac{9}{a^4b^2}` — the exponents wrong — was `correct` against
`-\frac{9}{a^5b}` on some calls. At the grader's last step an "equal" is now
refused where both sides have a finite, nonzero value at two fixed points and
stand apart there (`apartAtFixedPoint()`). The first form of it, one point
and zero allowed, refused two true equalities that the suite holds
($b^9\cdot b^8$ against $b^{17}$: the engine gives $0.23^{17}$ as 0), which is
why a side that comes out 0 says nothing. 24 probes at 100 to 150 calls each
give one verdict; the rule is in `math.md` beside the engine's other guesses.

### Found, and not in this book

- Microbiology 22.1 scrolls sideways on a phone (455 px in a 390 px window)
  once its self-check answers are opened: a three-column table inside a
  model answer does not scroll inside itself. No figure is involved.
  (Fixed December 24, 2026, and the cause was not the table: a rubric
  clause's italic names were laid out as columns — `microbiology.md`, "A
  rubric clause is one flex item".)

### Verified at close-out

`npm test` green (17,438 tests pass, none fail); `verify:replay` ✓ (17,170
spans, none accepted); the build and `check:build` ✓ (9,075 files); the whole
browser suite ✓ on the final build (353 passed, 2 skipped), the two new tests
among them. The render reading of the 489 figures has no finding on a figure.

### For Derek

Nothing is open in `physics.md`. One question from the finding above: the
table in Microbiology 22.1's model answer. Recommended: fix it in the
stylesheet for every book's model answers, with a browser test, in a run of
its own.

### The next run

Unchanged: Chapter 4, Motion in Two and Three Dimensions, which closes block
1, then the footer reading of Chapters 1 to 4 and the block's Knowledge
Check. Nothing is owed before it.

## Chapter 4, Motion in Two and Three Dimensions (December 24 and 26, 2026)

Five sections and the Chapter Review: 128 exercises on the pages, 115 of them
graded and solved blind with none in disagreement, and errata 5917 to 6005
(5963 and 5974 withdrawn and unused, 87 entries). The chapter closes block 1.
It was authored in the tree beside the Chemistry corrections run, whose commit
(5f7d40b9) was merged under it before the final checks, so every number below
is of the two together.

### What was written

- **4.1 Displacement and Velocity Vectors** 15 items, **4.2 Acceleration
  Vector** 19, **4.3 Projectile Motion** 45, **4.4 Uniform and Nonuniform
  Circular Motion** 10, **4.5 Relative Motion in One and Two Dimensions** 21,
  and the **Chapter 4 Review**: 22 key equations and 18 fill-ins from the 12
  keyed Additional and Challenge Problems.
- **Eleven keys differ in value from the source's print**, each with a Source
  note, a deviation line, a decisions entry, and an erratum (5917 to 5927):
  ten on 4.3 and 4.4 worked by the source from a rounded intermediate result,
  one whose answer the source does not print at all (the robot's height), and
  the two components of the Review's Problem 87. Problem 65 of 4.4 gained the
  Venus data its stem lacks.
- **The source's own false statements, found by the readers and corrected
  with a Source note**: a particle that "begins to accelerate" at its turning
  point under a constant acceleration (4.2); two shots with the same range "as
  long as the angles were less than 90°" (4.3); the tangential acceleration
  written as the magnitude of the whole acceleration, a total worked from a
  rounded 3.1, a proton's position from a rounded period, a figure whose last
  dot is not at the position it prints, and 0.233 m/s² for a geosynchronous
  satellite, which is 0.224 (4.4); a falling ball drawn with a velocity at the
  instant of its release (4.1). Thirty Source notes in the body in all.

### What the readings found

Every checker matched every graded key blind from a masked page (15, 17, 40,
10, 16, and 18). The claim pass had 35 findings on the sections (3 heavy, 11
medium, 21 light) and none that made a key wrong; the consistency reading 25;
the rendered-page readings two wrong verdicts of the grader and a dozen rows
a phone cut so that the part in view read as complete. The fix check proposed
four changes of text. The blind solve flagged 35 answers, each a second
writing or a figure count of the same value, and each is adjudicated.

### What the parent got wrong, and what it cost

- **"Report only" for a worked example** (decision 7) contradicted the
  author's brief. Section 4.4 followed it and was redone in the second round;
  the other four authors had followed the brief.
- **`last-digit:1` on a corrected key** (decision 6) also passes the
  neighbour on the far side, and on Problem 59 (a) that neighbour, 14°, is a
  wrong method's answer. The form is now `last-digit:0` with the source's
  rounded print in `accept` (amendment 4), and that is the book's rule.
- **Three closings the decisions dictated were refused by a lint** after the
  authors had used them, and a link the parent ruled onto "the opening
  picture" failed a lint that knew "figure", "photograph", and "image".
- **Four amendments left the forms they replaced unstruck** in the run facts;
  the consistency reader found them.
- **A break the parent ruled into a model answer's equation** (4.5, Problem
  69 (b)) made the keys gate read the answer as no longer the source's, and a
  Source note ruled into a sketch's reveal (4.2) did the same; both came out.
- The landing's alt gave nine jets smoke trails; five have them.

### The gates, lints, and grader

Three rounds, the third by a fresh agent.

- **Grader**: a wrong vector against a zero-vector key is `incorrect`, and
  `0 m/s` is `unit`; a vector typed with its unit inside it, the source's own
  writing, is `unit`; a component typed with its unit vector is `unit`, with
  a sentence that asks for the number alone; a factor that follows a bare
  Greek letter after a cosine is a factor (`\cos\lambda R_E`). Old against
  new: 61 verdicts moved of 8,444 responses in the second round and 9 of
  59,058 in the third, none of a wrong answer to `correct`. A trailing zero
  component was measured and left: the dimension is part of the answer.
- **Lints, on**: a rubric clause that is half of "A is B plus C" (every book:
  one true hit, Microbiology 16.1, joined); an item under a stem figure that
  does not name it, and a hint that says "Reread the sentence" (Physics: one
  hit, a hint of Section 1.5 printed twice, reworded and its two ledger
  records carried); "picture" for an opening figure.
- **Tools**: `verify-section` names the two source gates it did not run; a
  Key Equations correction and a section table's corrected cell each have a
  register that asks for the Source note; the coverage gate takes two
  corrected components of one vector; `solve:emit` no longer binds an item to
  the nearest figure because its stem says "on the table surface" (one item
  of 26,769 re-hashed); `type-keys.mjs` leaves a one-digit exponent before a
  comma.
- **Layouts**: the landing's "Chapter Review" bullet links to the page
  (Chapters 1 to 4); a μ before a unit in a formula is not a first use of the
  letter (four boxes change: gone from Physics 4.1 and Chemistry 3.4, new on
  Physics Appendix A and Chemistry 7.6).
- **Known hole, not closed**: a `key` deviation line is tied to its exercise
  and key, not to the quantity its closing asks, so the Review's Problem 87
  with its two keys exchanged would pass the keys gate. The checker and the
  blind solve are what catch it.

### Verified at close-out

On the combined tree: `npm test` green (17,499 tests, 17,496 pass, none fail,
3 todo); `verify:replay` ✓; `source:verify` ✓; the source gates ✓ (10,187
keys confirmed, 6,646 of 6,646 source exercises, the tables' 5,122 cells);
the ledger ✓ (25,921 exercises, each with a record); the build and
`check:build` ✓ (9,137 files); the whole browser suite ✓ (371 passed, 2
skipped); the chapter's keys typed into the real fields, 115 items and none
not graded correct, the nine variant verdicts each the playbook's, and
`type-keys.mjs` 95 of 95. All seven pages render with no KaTeX or page error
and nothing past the edge at 390 px.

### What it cost (subagent tokens, thousands, as each agent last reported)

The run facts' Clerk 111; the values reading 96; authors 362, 348, 362, 305,
and 328, and the Review's 263, each with its rulings rounds resumed in the
same agent; checkers 304, 276, 334, 265, 281, and 272; rendered-page readers
316, 279, and 285; the claim pass 275; the consistency reading 320; the
Review's reader 245; the fix check 348; gate rounds 345, 322, and 315; the
blind solver 155; the errata Clerk 319 and its verifier 345; the pins Clerk
104; the lessons 227. A weekly usage limit stopped three agents at close-out
on December 24; each resumed from its transcript after the reset on December
26.

### The rules

In `physics.md`: the corrected-key form; rule (e)'s exception; a worked
example carries its digits in every section; a drawing that prints a result
is measured against it; a table of typical values is computed row by row; a
display on a phone; a Source note inside a reveal; an item whose stem names
no angle; the `path` row and the rows completed; the two lints. In `run.md`:
the closings linted and the far side of an allowance probed before the wave,
an amendment striking what it replaces, the source gates after every rulings
round, and every display measured at 390 px after the second round. `math.md`
has the second reading of a bare trig argument, `architecture.md` the unit's
μ.

### For Derek

Three questions, each in `physics.md`, "Open, for Derek", with its
recommendation: the corrected keys of other chapters and of Chemistry that
still use `last-digit:1` (the five Physics keys at the footer reading,
Chemistry's at its next re-review); a wrong method's answer that rounds to
the key at fewer figures and is told it agrees as far as it goes (leave the
grader: 141 items and a written Chemistry ruling); Problem 69 (b) of 4.5,
whose unit is out of view on a phone until the row is scrolled (leave it).

### The next run

Block 1 is closed. Next, in this order: the footer reading of Chapters 1 to 4
(`docs/re-review/brief-footer-keys-reader.md`, one reader per chapter, with
the five keys above), then the block's Knowledge Check, whose kit is not
written for this book (`physics.md`, "Owed, and when").

## The five corrected keys converted (December 26, 2026)

Derek decided the first open question of the Chapter 4 run for both books
at once, ahead of the footer reading: every corrected key is `last-digit:0`
with the source's rounded print in `accept`.

- **Converted:** 2.2's $y$-coordinate of $P_2$ (3.291, accepting 3.290),
  3.5's boulder (6.10, 6.09), and the Chapter 3 Review's 7.9 × 10⁻⁸ s
  (7.8 × 10⁻⁸), 2880 m/s² (2870), and 33.4 m (33.3). 2.2's angle coordinate
  of point $A$ keeps `last-digit:1 decimal`, the `polar-coordinates` row's
  own rule.
- **Lint:** `corrected-key-last-digit`, on for Physics (5 hits before, 0
  after). Chemistry's ten keys of the same form are in
  `docs/history/chemistry.md`.
- **Checks:** grader probes of each form, the five items solved blind by a
  fresh Fable solver with none in disagreement, `verify-section` on the three
  pages, `npm test`.

The next run is unchanged, less the five keys: the footer reading of
Chapters 1 to 4, then the block's Knowledge Check.

## The footer reading of Chapters 1 to 4, and two decisions on the checks (December 26, 2026)

Block 1's footers were read whole, one Author-kind reader per chapter, on
`docs/re-review/brief-footer-keys-reader.md`; no footer had been reworded
first, since the lint was on while the pages were authored.

- **Read:** 26 pages, about 480 clauses, every stated count counted on the
  page or against the prep tool's inventory. No key said in other words, no
  stated multiple-choice key, no false place.
- **Changed, nine footers:** one wrong count (2.2 said all 10 figures had
  extended descriptions; three have); missing clauses on 1.1 (a question
  carried as two items), 1.2 (a `followup`), 2.2 ("without their label"),
  3.4 (a magnitude asked), 4.2 (the simulation kept as a link), 4.5 (a
  magnitude asked), and 4.3 (words left out of a second part); one sentence
  of 4.3 reworded.
- **Left, by ruling:** three clauses that say where a page prints an answer
  without its value (1.3, 2.2, 2.3), the form the rewording brief allows.
- **The two owed stem edits, made with it:** Section 2.1's three closings now
  say what the angle is of, and Section 4.2's Problems 29 (a) and (b) name
  the unit of time in the closing. The five items were solved blind again by
  a fresh solver, none in disagreement, and their records replaced. The
  solver noted that the castaway's seven-vector drawing can leave its
  `last-digit:2` allowance; the allowance was simulated in the pilot and
  stands.
- **Decided (Derek):** a check's calculation items re-ask worked examples
  and the rest are written from the modules, as Chemistry's are, and the
  Additional and Challenge Problems do not feed it; the quota is two or
  three items per section (`physics.md`, "Knowledge Checks").
- **Cost (subagent tokens, thousands):** readers 153, 232, 219, and 204; the
  solver 87.

## Knowledge Check 1, Chapters 1 to 4 (December 26, 2026)

The book's first check, `knowledge-check-01-04.md`, and the kit it was run
from: `docs/briefs/physics/kc-run.md` and `kc-prompts/` beside it, adapted
from Chemistry's, with the rules in `physics.md`, "Knowledge Checks".

### What was written

60 items under 22 section headings: 24 fill-ins that re-ask worked examples
(measured numbers, five vectors and functions of time, an exact radical, an
exact angle), a text question and a choice from two more examples, 20 written
recall items, and 14 self-checks with rubrics. Sixteen sections have three
items and six have two (1.3, 1.7, 2.3, 3.2, 3.6, 4.3). The sentence on $g$
stands on three items; the vector typing line stands once, in Section 2.2.

### Before the wave

- **The examples.** One Author-kind drafter proposed a ruling on each of the
  block's 57 worked examples, with its own computation, the figures the data
  give, the echoes by file and line, and the gate's verdict on a trial stem;
  the parent ruled 34 usable (the reasons for the rest are in “The Physics
  documents consolidated at the end of block 2”, “Text removed from
  docs/briefs/physics/kc-run.md, verbatim”).
- **The gates, three rounds.** The typing line and "no figure" became lints
  on a check; `kc leaks` learned vector keys, function keys, and a choice
  whose option set is a section item's; `kc sources` now holds a Physics key
  to the section page's own Solution, reads a braced system at the head of a
  Solution (2.3), a rectangular pair after a polar one (2.2), and a leg of a
  many-leg example by its data; three wrong keys the probe saw confirmed
  (5.9 for 6, a magnitude for a vector, 7/3 for the radical) are refused;
  the premise lint reads an equation as an equation; the documentation test
  holds the kit. 177 typed probes of 16 shapes: no wrong value graded
  correct.

### What the readings found

- **Checkers** (masked pages, 51 key-covered items answered blind): no
  disagreement with a key, no hard finding, 18 soft; a cloze with a second
  answer (1.6), a self-check premise false for parallel vectors (2.1), a
  model answer that left out the integral its stem asks for (3.6), accept
  members.
- **Sweeps**: three hard — 1.7's choice on the sign of an answer (two
  Practice stems of Section 3.3 state it), 4.2's self-check (the page's
  objective, description, and two hints print its rubric), 4.3's self-check
  (a hint of 4.2 prints its method). Each was replaced.
- **Second checker** (15 replacements and rewrites): 13 pass; the two that
  failed were dropped.
- **Blind solve**: 46 graded items, none in disagreement; all 24 fill-ins
  were answered from the stem before a page was opened and match the pages'
  prints and figure counts. Eleven second writings were adjudicated, ten as
  forms the grader already takes or refuses by rule, one ("placekeepers")
  added to `accept`.

### Ruled, and standing

4.2 has no item on its constant-acceleration objectives (its self-check on
them was the one the page prints); 4.5's heading item keeps its key though
two Source notes touch its part, both on wording and notation; 4.4's `polar`
stands though a Source note beside its sentence prints the word, since the
note corrects the next sentence. The solver noted that Section 4.5's
Solution writes 80.0 and 70.0 km/h for the stem's 80 and 70; the key rests
on rule (b) and is the source's.

### Verified at close-out

`npm test` green (17,518 tests, 17,515 pass, none fail, 3 todo);
`verify:replay` ✓; `source:verify` ✓; the ledger ✓ (25,981 exercises, each
with a record); the build and `check:build` ✓ (9,139 files; the check's page
is 329 kB); the whole browser suite ✓ (373 passed, 2 skipped), the check's
route on the axe list; the keys typed into the real fields, 46 items and none
not graded correct, the three variant verdicts each the playbook's, and
`type-keys.mjs` 24 of 24.

### What it cost (subagent tokens, thousands)

The kit 280; the example rulings 90; gate rounds 296, 156, and 219; authors
229, 310, 229, and 294; checkers 217, 200, 248, and 238; sweeps 303 and 350;
the second checker 264; the blind solver 123.

### For Derek

Nothing is open. The two questions of the Chapter 4 run that remained in
`physics.md`, "Open, for Derek", were decided later on December 26, 2026,
each as recommended: the grader stays for a wrong method's answer that rounds
to the key at fewer figures, and Section 4.5's Problem 69 (b) stays on one
row. Neither changed a page.

### The next run

The block's consolidation (`docs/briefs/consolidate.md`, "Consolidating a
whole document") of `physics.md`, `docs/briefs/physics/run.md`, and the
briefs beside it, then Chapter 5, Newton’s Laws of Motion.

## Chapter 5, Newton’s Laws of Motion (December 27, 2026)

Seven sections and the Chapter Review: 157 items on the pages, 126 of them
graded and 31 self-checks, and errata 6378 to 6450 (6426 withdrawn and
unused, 72 entries) with 53 entries in the decisions register.

### What was written

- **5.1 Forces** 16 graded items, **5.2 Newton’s First Law** 11, **5.3
  Newton’s Second Law** 17, **5.4 Mass and Weight** 13, **5.5 Newton’s Third
  Law** 12, **5.6 Common Forces** 23, **5.7 Drawing Free-Body Diagrams** 2
  (its exercises are mostly drawings), and the **Chapter 5 Review**: 14 key
  equations and 32 graded items.
- **Eleven keys differ from the source's print** and have a deviation line:
  Problems 25 and 35 of 5.3, Check Your Understanding 5.6 and Problem 49 of
  5.4, the two scrambled answers of Problem 57 of 5.6, and Problems 73, 77
  (a), 83, 95 (b), and 107 (d) of the Review.
- **Problem 41 of 5.4 was ruled a correction and withdrawn**: the source's
  150 kg and 1.5 × 10³ N are the keys 154 and 1510 at the print's own two
  figures, so its keys differ in figures only (amendment A1). The sentence
  added to its stem, the Moon's 1.62 m/s², stays.
- **The finished pages the run touched:** Section 1.5's choice lost
  “ Explain why.” (the self-check under it asks that; its record carried),
  Section 3.2 gained a link to Section 5.1, and the appendices landing moved
  from weight 6 to 7. `data/media/physics-1.json` gained the images of
  Chapters 5 and 6; Chapter 6's 67 were vendored in this run, ahead of its
  authoring.

### What the readings found

Every checker's blind answers, from a masked page, agreed with every graded
key. The claim pass, split in two readers, had 35 findings on the
introduction and 5.1 to 5.4 and 24 on 5.5 to 5.7, none of which moved a key;
the consistency reading 20; the four rendered-page readings 6 wrong, 18
misleading, and 12 cosmetic, among them source errors carried faithfully and
right answers the field took badly. The fix checks proposed 11 and 12
changes, with 2 and 3 judgment calls.

The blind solve answered 127 items: 115 agreed outright, 2 were equal forms
the live items accept, and 10 flags were adjudicated (ties, one-figure data,
two readings of a rope). One was a choice the solver could not answer, Review
93 (b), about the learner's own drawing; it became a self-check, and 126
records were filed. No key was wrong.

### The gates, lints, grader, and field

- **Gates:** a print that ends in zeros with no decimal point is also read at
  its fewest figures, never under two (154 against 150); unlettered answer
  images, one to each lettered part, go to their parts in order; a part that
  leaves out its sibling's later sentences, and a “see [figure]” answer, are
  read for what they are; an inner Source note that says it added to or
  changed an answer now asks for a `solution` line; an expression or a
  comparison in letters no longer owes an item of its own where a sibling or
  the letters carry it.
- **Lints:** in Physics, “Enter the ratio of …” needs no fraction form on a
  measured item, and a choice may drop “Explain your answer.”; the angle
  lint advises `$\theta$ = $5^\circ$`; an alt may name the keyed numbered
  label beside another; a rubric clause may hold math copied from the model
  answer whose subscript has no Unicode letter.
- **Grader:** a leading minus over one bracketed vector is distributed (one
  test line pinned at the pilot moved from `form` to `correct`); `40%` where
  a fraction is asked as a decimal is told the form.
- **Field:** a unit vector typed into a denominator or an exponent shows a
  line that says to press the right arrow; `mi` is not turned into the mile
  where the key holds the letter m. Three browser tests were added.

### What the parent got wrong, and what it cost

Two rulings took a difference of figures for a difference of value: Problem
41's correction (above), and erratum 6426 on Example 5.11's 29 N, which was
withdrawn; the page's carried-digits note stays.

### What it cost (subagent tokens, thousands)

The run facts' Clerks 123 and 117 and the values readings 297 and 317
(Chapters 5 and 6); seven section authors about 269 to 361 each; the
Review's author 187; checkers 241 to 320, the Review's 333; the claim pass
220 and 233; the consistency reading 96; rendered-page readers 292 to 354,
the Review's 265; fix checks 263 and 264; the gate agent 352 over four
rounds; the blind solver 176; the errata drafter 203 and its verifier 238;
the pins Clerk 68.

### For Derek

The open questions are in `physics.md`, “Open, for Derek”, each with its
recommendation: the added sentence on the Moon's gravity in Problem 41, the
grader's distributed minus, the credit the source prints under the hurricane
photograph, the block-1 consolidation still owed, and the percent message.

### The next run

Chapter 6, Applications of Newton’s Laws. No Knowledge Check is due until
block 2, Chapters 5 to 8, closes. The consolidation of the Physics documents
owed since block 1 was not done.

Close-out: `npm test` green (17,547 tests; the first run failed once, on three new browser tests written in a form the locator gate could not read, rewritten); `verify:replay` and `source:verify` pass; the build audit passes at 9,325 of 20,000 files; the browser suite passes 376 with 2 skipped; `verify:typed` grades all 126 keys correct as typed, and the 12 of 159 variants not graded correct are each the verdict the playbook asks for; `type-keys.mjs` types 94 of 94 fill-in keys. After the lessons, two lints were added for Physics (`tools/lint/physics-page-keys.mjs`): a hint that prints another text item's key, and an answer display that shows a later part's key; neither fires on the book. Tried on Chemistry, the first finds six hints, listed in `physics.md`, "Open, for Derek".

## Chapter 6, Applications of Newton’s Laws (December 27, 2026)

Four sections and the Chapter Review: 150 items on the pages, 133 of them
graded and 17 self-checks. Errata numbers from 6451 are reserved for the
chapter (logged: 6451–6552, 99 entries, with 6479, 6496, and 6511 withdrawn by the verifier as figures only or a choice of name; 57 source decisions). `DISCLOSED_DEVIATIONS` took eight key lines
(6451, 6452, two for 6453, 6458, and 6463 to 6465) and four solution lines
(6454 to 6456 and 6462).

### What was written

- **6.1 Solving Problems with Newton’s Laws** 38 graded items and 2
  self-checks, **6.2 Friction** 29 and 3, **6.3 Centripetal Force** 18 and 7,
  **6.4 Drag Force and Terminal Speed** 10 and 3, and the **Chapter 6 Review**
  38 and 2.
- **The finished pages the run touched:** Section 4.5’s self-check had the last
  sentence of its model answer split for the new rubric lint (its record
  carried); Sections 5.3, 5.5, 5.6, and 5.7 gained links to Sections 6.1 and
  6.2; and `appendices/_index.md` moved from weight 7 to 8.

### What the readings found

Every checker’s blind answers, from a masked page, agreed with every graded
key: 38, 29, 18, and 10 on the sections and 38 on the Review. The claim pass,
split in two readers, had 20 findings on the opener, 6.1, and 6.2 and 31 on 6.3
and 6.4; the consistency reading 28; the four rendered-page readings 5 wrong,
17 misleading, and 15 cosmetic; the two fix checks 3 and 4 proposed changes,
with judgment calls.

**The opener’s caption had the wrong race, track, and year.** It prints the
Grand National Divisional race at Iowa Speedway in May, 2015. The photograph is
the Navy’s own, of the Stater Bros. 300 at California Speedway in May, 2004,
taken before the Iowa track opened. The caption is corrected under a Source
note.

These faults in the source’s body were held until two or more readers (authors,
checkers, claim pass, consistency, rendered-page) had found them independently,
and were then ruled:

- 6.1: the baggage tractor’s coefficient 0.7809, then 0.7805, and 938 N for 937
  N; a tension vector called the same for both blocks; an acceleration “shown”
  in a figure that has no arrow for it.
- 6.2: friction “always opposite” to motion, beside the page’s own crate on a
  truck; the kinetic coefficient “always less” than the static one, against a
  row of the table; the crate’s condition for motion without “maximum”; a skier
  at “constant velocity” where the example says constant acceleration.
- 6.3: tan 31.0° = 0.6009 substituted as 0.609; high-pressure winds clockwise
  in the “Southern” Hemisphere; the “normal” component of lift where the
  vertical one is meant.
- 6.4: a velocity integral with the lower limit 0 for v₀; a skydiver head first
  in the text and feet first in the Significance; a squirrel said to reach
  terminal velocity in a fall too short for it.

### The blind solve

133 items: 109 agreed outright, none disagreed, and 24 flags were adjudicated,
among them ties, the figure count left after a subtraction, and two figures
kept where a one-figure table coefficient would leave one. Review 115 (c) is
the one where the source’s stem places no point: “12.5 cm from the center” of a
circle of radius 25.0 cm. The key is the source’s answer, the stem says where
the ball is, and a Source note now says what the 12.5 cm cannot mean. 133
records were filed.

### What the parent got wrong

- A ruled note was false: the dust on 6.3’s merry-go-round “leaves the rim”,
  where the box starts halfway out.
- A ruled note on 6.2’s Problem 47 (a) printed the value of a neighbouring
  item; the author’s wording was taken. The rule that a note is read against
  the keys around it already stood.
- Two decisions of the run facts gave one key two forms (6.1’s Problem 29).

### The gates, lints, grader, and field

- **Gates:** “Repeat the preceding problem” borrows that problem’s parts and
  lead-in (6.2, Problem 59); a whole stem is also read without the page’s
  sentence on $g$ (6.4’s first Check Your Understanding); a self-check that
  asks both parts of a question is confirmed against both answers (6.3,
  Conceptual Question 13); an empty superscript after “c.” and a stem that
  prints “(b)” with no “(a)” are read correctly (6.2, Problems 57 and 63); the
  mass that grades `correct` for the Review’s turn radius, Problem 121, is
  recorded as a sound coincidence.
- **Lints:** a vehicle’s model name (“Hummer H2”) and an account name in a
  photo credit are no longer ASCII chemistry; a value whose unit goes on (m/s²
  against m/s) does not show another key; a chapter landing may be linked as
  “shown at the beginning of this chapter”; the angle message names “measured
  from the horizontal”; new for Physics, the sentence on $g$ is refused in a
  self-check whose answer finds 9.8 or 9.80 m/s², and a rubric clause cut from
  its subject (opening on “which”, or ending before what its last word governs)
  is refused.
- **Grader:** no change in the two gate rounds; 6.4’s Problem 79 was probed
  and grades as the rule is written.
- **Field** (a fresh gate agent, for a coefficient and $g$ typed together,
  which put the unit kg in a subscript, and other typing faults): `kg` after a
  subscripted letter is read as the letter and $g$, `mu` typed after a letter is
  the Greek letter, and a + or − typed inside a fraction that the key has
  outside it now draws the line “If the + or − comes after the fraction, press
  the right-arrow key (→) before typing it.” The line can show on 170 items.
  Owed: `tools/build/keyboard-writings.mjs` must pass `{ names: settings.names }`
  to `mendField` before it can record a key of this kind.

### Rubric clauses in other books the new lint would refuse

The clause lint runs on Physics only. It would refuse 41 clauses elsewhere (the
run’s list, kept here; section pages as chapter/section:line).

<details>
<summary>The 41 clauses</summary>

- **Anatomy and Physiology** (19): 04/06:170 “which could slow the wound
  healing process”; 05/01:100 “which give the cells their spiny appearance”;
  06/07:133 “which causes the bone to release more calcium into the blood”;
  10/02:184 “which pulls on the bone to produce skeletal movement”; 14/01:167
  “which is located on the basilar membrane”; 14/02:268 “which would be above
  the injury and thus those fibers would be damaged”; 16/04:204 “which relates
  to the perception of that localization”; 17/02:244 “which may be in the
  cytosol or in the cell nucleus”; 17/03:233 “which allows regulating hormones
  from the hypothalamus to travel to the anterior pituitary”; 22/03:356 “which
  in turn helps to determine pressure and air movement”; 22/05:256 “which
  breaks down into bicarbonate and hydrogen ions”; 23/01:264 “which can result
  in a slowing of digestive activity”; 23/02:216 “which result in the secretion
  of digestive juices”; 28/02:437 “which occurs in the first few weeks
  following conception”; Knowledge Check 05-11:1103 “which are responsible for
  longer contractions and do not produce powerful movements”; Knowledge Check
  12-17:776 “which pushes the fetus toward the cervix, causing it to stretch”;
  Knowledge Check 12-17:829 “which triggers secretion of TSH from the anterior
  pituitary”; Knowledge Check 18-21:801 “which are a significant health problem
  in the elderly”; Knowledge Check 22-26:54 “which greatly increases the
  surface area available for gas exchange”.
- **Biology** (10): 04/04:154 “which is part of the endomembrane system”;
  17/01:275 “which can be used for further analysis”; 40/04:155 “which
  increases the hydrostatic pressure against the artery walls”; 40/04:157
  “which reduces peripheral resistance”; Knowledge Check 11-17:205 “on which
  the disorder's name is based”; Knowledge Check 11-17:575 “which in turn
  modifies gene expression”; Knowledge Check 18-20:122 “to which they can
  compare evolving populations and thereby infer what evolutionary forces might
  be at play”; Knowledge Check 21-29:125 “which aggregates”; Knowledge Check
  21-29:416 “which grow into a new organism”; Knowledge Check 21-29:1046 “which
  have primarily cartilaginous skeletons”.
- **Microbiology** (1): Knowledge Check 15-20:658 “which allows the detection
  of agglutinizing antibodies in the donor serum”.
- **Chemistry** (9): 07/06:172 “whose central atom has five regions of electron
  density and no lone pairs”; 10/04:149 “which is higher than room
  temperature”; 12/05:250 “from which Eₐ may be determined”; 14/03:542 “which
  causes the solution to be basic”; 18/10:127 “which is not the case for
  oxygen”; 19/01:246 “which is the reducing agent that gives up electrons”;
  19/02:585 “which differ in the ligand across the platinum from NH₃”;
  Knowledge Check 09-11:77 “which converts the liquid into gas that may escape
  through the hole”; Knowledge Check 18-21:259 “which oxidizes colored
  substances to colorless ones”.
- **Calculus Volume I** (1): 05/03:501 “which are attained over [a,b] by the
  extreme value theorem”.
- **Calculus Volume II** (1): 01/03:501 “which are attained over [a,b] by the
  extreme value theorem”.

</details>

### What it cost (subagent tokens, thousands)

The facts Clerk and values reading for this chapter are counted in Chapter 5’s
entry. Landing Clerk 46; section authors 216 (6.1), 243 (6.2), 215 (6.3), and
365 + 127 (6.4, resumed in a fresh context); the Review’s author 366 + 90;
checkers 311, 340, 309, and 273, the Review’s 278; the claim pass 204 and 224;
the consistency reading 236; rendered-page readers 325, 282, and 300, the
Review’s 213; fix checks 290 and 238; the gate agent 360 and 204 over two
rounds, and a fresh one for the field 164; the blind solver 196; the
errata drafter 185, its verifier 282, the pins 78, the lessons 220, and this
entry 134.

### For Derek

The open questions are in `physics.md`, “Open, for Derek”, each with its
recommendation.

### The next run

Chapter 7, Work and Kinetic Energy. No Knowledge Check is due until block 2,
Chapters 5 to 8, closes. The consolidation of the Physics documents owed since
block 1 is still owed.

Close-out results: the ledger holds a record for every item (150 section results and 133 blind-solve records merged, one stranded record pruned, none unverified); `npm test` 17,566 passing of 17,569 with none failing; `verify:replay` and `source:verify` pass; the build audit passes at 9,338 of 20,000 files, after the sign ≃ of Section 6.4 was named in `data/math-symbols.json`; the browser suite 377 passed and 2 skipped; `verify:typed` 133 items all correct, and with `--variants` one not correct, a unit typed after Problem 125's expression, as the playbook says; `type-keys.mjs` `{"correct":122}`; 44 of 44 external links answer.

## The Physics documents consolidated at the end of block 1 (December 27, 2026)

Done on December 27, 2026, after Chapters 5 and 6 and before Chapter 7, by
`docs/briefs/consolidate.md`, “Consolidating a whole document”: only the cuts
that cannot lose a rule. A rule a gate holds became one line that names the
gate, a sentence another row, section, or gate states was cut, a rule went to
the file of the reader who acts on it, and provenance and superseded text came
here. No sentence was reworded for length. Five rewriters took the subject
playbook in three parts, the parent’s recipes, and the agents’ briefs, each
with a ledger of one row per change.

The words of each document, before and after: `physics.md` 18,913 to 15,501;
`run.md` 4,308 to 3,764; `author.md` 5,652 to 4,983; `checker.md` 4,133 to
4,121; `claim-pass.md` 2,054 to 2,037; `consistency.md` 610 to 510;
`fix-check.md` 490 to 515; `kc-run.md` 3,002 to 2,815; `kc-prompts/checker.md`
1,739 to 1,736. Unchanged: `run-facts-template.md` (1,290), `render-reader.md`
(1,190), `solve.md` (1,323), `kc-prompts/README.md` (268),
`kc-prompts/author.md` (2,438), `kc-prompts/second-checker.md` (617),
`kc-prompts/solver.md` (404), `kc-prompts/sweep.md` (845). Together, 49,276 to
44,357.

Five second readers, who had not seen the rewriters’ notes, read the old text
against the new, with the gates’ code open. They found seven rules, reasons, or
facts to restore; thirteen tags that claimed more than their gate holds; two
sentences whose meaning a cut had changed; nine sentences out of date or
incomplete, most from before this session; one line owed to the recipe, for the
book’s status at its last section; and one passage missing from this record.
All was applied: twelve tags now name the part their gate holds, and for the
thirteenth, “no $D$ =” in an `answerDisplay`, the lint is extended instead. The
rubric-clause lint is turned on for every book the same day. Six of the
rewriters’ moves were made and three were left. A passage below that a second
reader had restored stands in both places.

### Text moved from the operative documents

<details>
<summary>Every passage, verbatim, by the document it stood in (headings set lower)</summary>

#### Moved to history from docs/subjects/physics.md, part A (first line to the end of "Stems, closings, and displays")

Each passage is verbatim, as it stood; where a clause was taken out of a sentence, the passage is the sentence or the run of words that held it.

##### The opening paragraph

University Physics Volume 1 was pinned on December 23, 2026. This file records
the source, what the scan found, what is **Decided** (Derek's), the authoring
rules, and the state of the gates. The authoring rules were ruled in the
pilot, Sections 2.1 and 2.2, by the parent of that run: a rule here that
carries no mark is one of those, and Derek may change it. A line that says
**Recommended** is a proposal waiting for him, listed under "Open, for Derek";
the pages follow it meanwhile. The pilot's five were decided on December 23,
2026, and the readiness scan's two, the ten of Chapters 2 and 1, and the
thirteen of Chapter 3 on December 24, 2026, and Chapter 4's three on
December 26, 2026; the six of the Chapter 5 run and the six of the Chapter 6
run are open. A chapter is run from `docs/briefs/physics/run.md`.

##### The name on the site, first paragraph

**Decided December 23, 2026 (Derek): the three volumes are labelled
Physics 1, Physics 2, and Physics 3 on the site.** The page title, the
shelf card,

##### Source and authority, "The baseline is `4e253dc3`"

 It was checked, not assumed: that
  commit puts a space into "the force *F*" in Section 10.8, and the PDF
  prints the space (page 507), so the PDF holds it.

##### Where the files go

The lock's `authoringStatus` is `in-progress` since Chapter 2 was
finished (December 24, 2026), and the cover's `authoring_status` copies it.

##### What the scan found, the table

| | Count |
|---|---|
| Words of module text | about 436,000 |
| Learning objectives (`md:abstract` items) | 330 (1 to 8 per section, median 3) |
| Worked `<example>`s | 217 |
| Check Your Understanding exercises, keyed / unkeyed | 152 / 1 |
| Conceptual Questions, keyed / unkeyed | 189 / 187 |
| Problems, keyed / unkeyed | 518 / 518 |
| Additional Problems (per chapter), keyed / unkeyed | 162 / 164 |
| Challenge Problems (per chapter), keyed / unkeyed | 58 / 52 |
| `m:math` expressions / display `<equation>`s | 9,187 / 1,591 |
| Vector arrows / unit-vector hats in the MathML | 2,918 / 1,471 |
| Struck-through terms (`m:menclose`, unit cancellation) | 14 |
| `<figure>`s / image references (all JPEG, every one with an alt, median 285 characters) | 502 / 788 |
| Tables | 45 |
| Modules with a `<glossary>` / definitions | 89 / 321 |
| Embedded simulations (`<iframe>`, all `openstax.org/l/…`, each in an Interactive box) | 9 |

##### What the scan found, "Only the odd-numbered exercises are keyed"

- **Only the odd-numbered exercises are keyed**, as in the printed book's
  Answer Key, and none is multiple choice.

##### What the scan found, "The keyed answers."

- **The keyed answers.** Of the 927 keyed chapter-review exercises: the
  problems' answers are short (a median of four words) and nearly all hold
  a number; 277 ask two or more lettered parts; 27 are a drawing; 130
  stems hold or point at a figure, a table, or another exercise. The Conceptual Questions' answers are prose (a
  median of 27 words; 158 hold no number). Of the Check Your Understanding
  answers, 109 hold a number, 37 are prose, and 4 are a drawing.

##### What the scan found, "Answer shapes Chemistry and Calculus have not met"

- **Answer shapes Chemistry and Calculus have not met**, from Sections 2.1
  and 2.2 alone: a vector in unit-vector form with a unit
  ("D = (−5.0 î − 3.0 ĵ) cm"), a magnitude with a direction ("30.8 m,
  35.7° west of north", which the source also prints two other ways),
  compass components ("3.8 km east, 3.2 km north"), one value in two units
  ("35.2 m/s = 126.7 km/h"), points with units, "proof", and "answers may
  vary".

##### What the scan found, the parser

- The parser's `EXCLUDED_CORE_SECTION_CLASSES` gained the four `review-…`
  classes for this book.

##### Decided, the opening paragraph

**Decided December 23, 2026 (Derek)**, each as it was recommended, with the
page's style in his words: "following a similar style to math and all the
other content we've authored. Questions in line, favoring fill in but using
multiple choice when needed."

##### Decided, 4

 `verify:source-coverage`
   prints how many chapter-level keyed exercises still await their page.

##### Decided, 5

 Neither pilot section has an `apfigure`.

##### Decided, 6

(`chemistry.md`, "Appendices"), authored on December 24, 2026 under
   `appendices/`,

##### Decided, 6, "What applies across disciplines is reused"

**What applies across disciplines is reused** (decided December 24, 2026,
     Derek). One store

##### Decided, 7

the Additional and Challenge
   Problems do not feed the checks (decided December 26, 2026, Derek;
   "Knowledge Checks").

##### Decided, 8

8. **The pilot is Sections 2.1 and 2.2** (Scalars and Vectors; Coordinate
   Systems and Components of a Vector): the first sections with what is new
   in this book — vector notation in the prose, 22 figures of vectors, the
   answer shapes below — with 7 worked examples, 7 Check Your Understanding
   items, 10 keyed Conceptual Questions, and 11 keyed Problems between
   them. Both are authored. Chapter 1 was authored next, with the rules
   written; its forms were not all Chemistry's (five rows of "Answer
   shapes" are its own).

##### Answer shapes, the opening paragraph

(`tools/verify/probe-answer.mjs`) and stands on a page of Chapter 2 — seven
rows were ruled in the run that finished the chapter, December 24, 2026 — or,
the last seven, of Chapter 1 (five) and Chapter 3 (two), but `function-of-time`, which was ruled from a survey of the book's keyed answers
and stands on Sections 3.2 and 3.6 and the Chapter 3 Review, and `path`, which
stands on Section 4.2.

##### Answer shapes, row `one-figure-percent`

 (decided December 24, 2026, Derek: without it 1.6 for 2 is refused with no reason a learner could find)

##### Answer shapes, row `one-figure-percent`

 the book never teaches the root of squares (decided December 24, 2026, Derek).

##### Answer shapes, after the vector verdicts

**Decided December 23, 2026 (Derek):** how a vector is typed is
said once on a page, directly above its first vector item, as Calculus
Volume 3 does (ruling 178), in this book's writing:

##### Answers measured on a drawing, "The form is"

who widens `last-digit` or the place** (ruled in the pilot).

##### Stems, closings, and displays, "A downward velocity"

that the source's answer prints no direction (Derek, December 24, 2026).

##### Stems, closings, and displays, "An angle's degree in a question string is math"

("0°C") stays
  as printed (decided December 24, 2026, Derek).

##### Stems, closings, and displays, "A display that a phone (390 px) cuts"

(4.5's Problem 69 (b); decided December 26, 2026).

#### Part B — text moved to history, verbatim

From `docs/subjects/physics.md`, "The figures of a measured key" to "Knowledge Checks". Each piece stands under the heading and the bold opening it came from; a blank line parts two pieces of one passage.

##### The figures of a measured key

**(b) A magnitude found from components**

> components of 15.0, 31.7, and 2.5 m/s give 35.2 m/s.

**(e) Two figures at least**

> (decided December 24, 2026, Derek)
>
> The blind solver counted each of these keys at one figure and flagged it;
>
> (Derek, December 24, 2026)

**(e), the exception**

> (Derek, December 24, 2026)

**`last-digit` is `0` where every datum is in the stem**

> above. Every corrected key of the book has this form (lint:
> `corrected-key-last-digit`; Derek, December 26, 2026, when the five keys of
> Chapters 2 and 3 that predated it were converted), and Chemistry's
> corrected keys whose numbers are all in the stem have it too
> (`chemistry.md`, "A key the source's own arithmetic misrounds").

**A key that differs from the print only in its figures is not a correction**

> (decided December 23, 2026, Derek)
>
> Chemistry's per-item note would have stood on about one key in three:
> of the pilot's 43 measured keys, 13 differ from the print only in figures and
> 2 in value.

**Each stands on a page with such a key and on no other**

> Section 2.1 carries
> only the second, Section 2.2 only the first.

**A corrected key whose fault is a wrong sign or direction**

> (decided December 23, 2026, Derek)

**A corrected key whose fault is a wrong sign or direction**

> ; no case yet

**A response at fewer figures than the key is `form`**

> (decided December 24, 2026, Derek)
>
> , by Chemistry's rulings of November 24–25, 2026

**A worked example keeps the source's figures**

> (decided December 23, 2026, Derek)

##### The value of $g$

**Opening paragraph**

> **Decided December 24, 2026 (Derek).**

**It stands after the stem's last source sentence**

> since a datum comes before the ask.
>
> A `textin` takes no math, so
> there it is `Use *g* = 9.80 m/s².`

**Worked examples and body text keep the value**

> and Section
> 3.5's sentence is transcribed as printed.

**$g$ is a magnitude and stays positive**

> (3.5's problem-solving strategy)

**The Moon's $g$ is printed four ways**

> The values readings of Chapters 5, 13,
> and 15 list each.

##### Worked examples and body claims

**An example prints the parts the source titles and no others**

> six of
> Chapter 2's first seven examples have no Significance, and none is
> supplied.

**A boxed equation (`equation-callout`) is an `equationbox`**

> (decided
> December 23, 2026, Derek)
>
> It has
> the info callout's ground and no icon
>
> (2 of the book's 213 hold
> more than one: 4.2's two, 15.1's six)
>
> Both ways are a lint: a callout holding only displays
> is refused, and so is a box holding anything else.

**A titled law or definition is a `titledbox`**

> (decided December 24, 2026, Derek)

**A titled law or definition is a `titledbox`**

> The book has 52: 42 hold a paragraph and a display, 9 are prose
> only, and one (3.4) is displays only; none holds a figure, a list, a table,
> or an exercise.

**A Source note that corrects a paragraph stands after that paragraph**

> (three notes of Sections 1.1 and 1.2)

**A worked order-of-magnitude estimate**

> (decided December 24, 2026, Derek)

**A statement about the world that the claim pass finds false or dated**

> (the Whirlpool Galaxy's distance, the 2019 kilogram, the
> degree Celsius and the liter beside the SI)

##### The practice floor and fillers

**Opening paragraph**

> The pilot
> met it with keyed items and fillers under `chemistry.md`, "Added items". Three
> of the two sections' eleven objectives had no keyed end-of-section exercise —
> two in 2.1, one in 2.2 — and a third in 2.1 had one item; five fillers in 2.1
> and two in 2.2 filled them.

**A cloze's everyday synonyms are tried on the grader**

> (Chapter 1, December 24, 2026)

**A hint to a text-recall item names the subsection**

> handed over three keys in Sections 1.6 and 1.7

**No hint of the page prints a text item's key**

> (lint: the item's
> own hint only)

##### Figures

**An item that reads a figure higher on its own page links it**

> (decided
> December 24, 2026, Derek)
>
> (four items of Section 1.1)
>
> ; `ledger-carry` reads the link as its words and the
> `id` as no change to the figure. The shortcode is every book's.

**A diagram wider than a phone's column has an "Enlarge figure" link**

> - **A diagram wider than a phone's column has an "Enlarge figure" link on a
> phone (decided December 24, 2026, Derek).** The template writes it, in
> every book, for a `diagram` 343 to 704 px wide — at its own pixels in the
> desk's column, under them on a 390 px screen — marked `data-narrow`, which
> the stylesheet hides from 48rem up; a photo has none. Where the desk draws
> such a drawing below nine tenths of its width (one inside a self-check's
> model answer: 625 px at 487), the script marks the link `data-under` and it
> stays. Nothing is authored (`docs/authoring-playbook.md`, `mediafigure`;
> two browser tests). 52 drawings on 12 pages of Physics and 437 in the
> finished books (Biology 257, Chemistry 66, Anatomy and Physiology 57,
> Microbiology 57), every one read at both widths on December 24, 2026.

##### The footer

**Opening paragraph**

> The clauses both pilot pages carry, each where the page has the
> thing:

##### Interactive boxes and simulations

**Opening paragraph**

> Each
> was followed on December 23,
> 2026: 46 land (26 on PhET simulations, 11 on YouTube, 5 on Wolfram
> Demonstrations, the rest one each).

**The paragraph under the table**

> Section 2.1's two (the vector toolkit at The Physics Classroom and PhET's
> Vector Addition) both land.

**The paragraph under the table**

> the
> writer replaces the file whole, so a shared one would lose the other
> book's rows.

##### Answers that are a drawing

**Opening paragraph**

> Six stand on
> Sections 3.2, 3.3, and 3.4:

**The model answer is the source's answer figure**

> (Derek, December 24, 2026)

##### The Chapter Review page

**Opening paragraph**

> (decided December 23, 2026, Derek; built December 24, 2026)
>
> (decided December 24, 2026, Derek)

**"Key equations" is the page type's name**

> (decided December
> 24, 2026, Derek)

**A key equation stands as the source prints it, with no note**

> (decided
> December 24, 2026, Derek)

**A wide row scrolls sideways inside the table**

> (decided December 24, 2026,
> Derek)

##### Knowledge Checks

**Opening paragraph**

> **Decided December 26, 2026 (Derek)**, each as recommended:

**Block table, row 1**

> December 26, 2026

#### Moved to history: `docs/subjects/physics.md`, part C (verbatim)


##### From: ## The gates

on December 23, 2026


##### From: The gates — **Lints.**

33 of the 75 were adapted first: they
  named Chemistry's paths, or refused sound physics.

- **The Chapter Review page** has its own twelve lints and its own rulings
  ("The Chapter Review page", above).

(the same opening sentence, or the neighbours `exerciseFamilies`
  joins)

Tried on Chemistry, the hint rule
  finds six hints (6.5, 20.2, 21.1); both stay off for that book until those
  are read.

The rule that a titled callout is a `titledbox` reads numbered
  sections only, since a Knowledge Check opens with a titled callout of its
  own.

- **`tools/lint/physics-closing-unit.mjs`** refuses a spelled-out quotient unit
  in a closing, and **`tools/lint/physics-page-form.mjs`** holds eight forms:
  the bar of an average, the positive direction, a footer count from 10 up in
  digits, a Source note inside the model answer it speaks of, a
  `followup`'s value at its fill-in's figures, a stem figure named by the item
  directly under it, no hint that sends the learner to one sentence, and no
  rubric clause that is cut off before the object of its last word or opens on
  "which". The last three are on for this book alone; 41 clauses of other books
  open on "which" and are unlinted ("Open, for Derek").

Any clause may hold inline math
  copied exactly from the model answer where Unicode has no letter for its
  subscript (`docs/authoring-playbook.md`, `selfcheck`).

decided December 23, 2026, Derek, as it stands:

; a boxed equation is an
  `equationbox` and never an info callout, on every book; a titled law or
  definition is a `titledbox`; a corrected key's note on this book never says
  the sign or the direction is the fault


##### From: The gates — **Source gates.**

- `tools/lib/keyed-units.mjs` reads this book: the section classes
  `review-conceptual-questions` and `review-problems`, the chapter-level
  `review-additional-problems` and `review-challenge`, a Check Your
  Understanding (`<note class="check-understanding">`), an answer lettered
  "a. …; b. …" as one unit per part, one value in two units, and a
  magnitude with its direction.

Swept over the book's 564 single-number answers: every wrong key
  refused, 562 right keys confirmed, 2 refused for pairing with a
  neighbouring exercise.

and prints, on every run, "Physics 1: 220 keyed
  Additional and Challenge Problem(s) awaiting the Chapter Review page"

With one quantity's item
  cut, coverage names the part and the quantity ("(a) in part: … no item
  carries: v_1 = −18.9 m/s").

(3.5's 0.75 s, 3.1's "about Mach 2")

(Derek, December 24, 2026)

(1.6 line 204; the
  Chapter 2 review line 292)

, from Chapter 3:**


##### From: The gates — **The Chapter Review page.**

Chapter 2 has 62 cells and the whole book 514.

(Chapter 2, printed 73)

Its answer is a fill-in, `(2r,\pi+\varphi)`; as
  a self-check the same answer reads as different words.


##### From: The gates — **Tools.**

Before, it printed
  every over-accent as an overline.

All 17 chapters draft without a warning and pass the gate.


##### From: The gates — **Owed, and when.**

, and Section 2.4's route for the titled boxes


##### From: ### What the readiness scan found

was sorted by form on December 24, 2026 — by pattern

— and the forms the
pilot had not met were probed on the grader. What a later run needs from it:

- **A function of time** is in the answer of 19 keyed exercises, 14 of them in
  Chapters 3 and 4, and in 10 it is a vector ("v(t) = (10 − 4t) m/s"; "v(t) =
  8.0t î + 6.0t² k̂"); ten more hold a wave function of $x$ and $t$, eight of
  them in Chapter 16. The grader

(26 probes, each one
  verdict over five runs)

(December 24,
  2026), and a unit typed after one is the `unit` verdict where the closing
  names the unit

A survey of the keyed answers that day found

; the earlier count took in functions that stand only in an answer's
  working

- **Sections 2.3 and 2.4 need no grader work.** A vector product as a number
  times $\hat{\mathbf{k}}$ grades against `\langle 0,0,-40.1\rangle`; an answer
  that is either of two vectors takes the second in `accept`; a unit vector,
  a direction angle left as an arctangent, and a polar coordinate in letters
  grade as keyed (24 probes). Each still gets its row at the values reading.

- **The source prints the acceleration due to gravity four ways**: 9.8 m/s²
  44 times, 9.80 m/s² 38 times, 9.81 m/s² 4 times, and a local value twice.
  Section 3.5 gives 9.81 as the average and then says the text uses "9.8
  m/s² rounded to two significant figures … unless specified otherwise";
  eight exercise stems print 9.80, two print 9.8. "The value of $g$".

- **A titled law or definition** (52 boxes, 43 holding a display equation)
  first stands in Section 2.4: "Scalar Product (Dot Product)" and "Vector
  Product (Cross Product)". "Worked examples and body claims".

Three more, in Sections 2.3 and
  2.4, use "the preceding figure", which stands in an earlier exercise.

,
  which needed no `apfigure`: no graded item there reads a value off a scale

A key
  computed from a constant uses the value Appendix C prints ("Decided", 6).

- **Six printed answers did not follow from their data in that survey**, none
  read against the PDF yet: 3.6 Problem 81 (a) (the sign of an acceleration),
  Chapter 5 Additional Problem 83 (a power), 9.6 Problem 65,

(3.6's is erratum 5532)


##### From: ## Open, for Derek

Six questions are open, five of the Chapter 5 run and one of the Chapter 6 run
(December 27, 2026); the pages and the grader carry the recommended form until
Derek decides. Chapter 5's:

(December 27, 2026)

Chapter 6's:

(Derek, December 27, 2026)

The other five questions of the Chapter 6 run were decided on December 27,
2026, each as recommended ("Apply your recommendations"), and the consolidation
owed since block 1 was run the same day:

- **The lint for a rubric clause that is cut off or has no subject runs on
  every book.** The 41 clauses of other books that opened on "which" were
  reworded in a re-review run that day ("The gates", Lints).
- **The Chapter 6 Review's Problem 119 keeps the source's printed 0.21 in
  `accept`** beside the corrected key 0.22: the standing rule for a corrected
  key whose print is one unit away.
- **Section 6.4's Problem 79** stays keyed `110` with `accept="120"` under
  `sig-figs:2`.
- **A scalar key of five or more digits is keyed in powers of ten** ("The
  figures of a measured key"); the Chapter 6 Review's two plain keys were
  converted that day.
- **A minus typed straight after a fraction stays in its denominator**, and the
  field's line tells the learner to press the right-arrow key first.

The three questions of the Chapter 4 run were decided on
December 26, 2026. The corrected keys that still used `last-digit:1` — both
books, now — were done that day (the table below). The other two were decided
as recommended ("if you think we should leave it then let's close it out"),
and both left the pages and the grader as they stood:

- **A wrong method's answer that rounds to the key at fewer figures** (90
  against 89) is told that it agrees as far as it goes. Of the 1,199 items
  keyed at two or more figures, 431 have a one-figure neighbour graded `form`.
  90 is 89 at one figure, so no rule that keeps "the key at fewer figures is
  `form`" can refuse it; and 153 against 150 is told "That value is right —
  now round it", which the grader cannot tell from a right value left
  unrounded. The narrowest change reaches 141 items and reverses a written
  Chemistry ruling. **Decided December 26, 2026 (Derek): the grader stays, and
  nothing is done where an item's neighbour is a known wrong method** (90° in
  the Chapter 4 Review's Problem 85), since a second attempt at two figures is
  then refused.
- **Section 4.5's Problem 69 (b)** scrolls on a phone, and its unit is out of
  view until it does ("Stems, closings, and displays"). **Decided December 26,
  2026 (Derek): it stays.** The alternative is to teach the keys gate to read
  a broken row, which is owed only if a second case appears.

Chapter 3's thirteen questions were decided on December 24,
2026, each as recommended ("apply your recommendations"); twelve left the
pages as they stood, and the thirteenth, the "Enlarge figure" link on a
phone, was built that day ("Figures").

The question on the three life-sciences books whose footers printed their
text items' answers was decided on December 24, 2026 — now, before the
block — and done that day:
5,286 places on 492 pages reworded, each clause naming its items by count,
kind, and place, and `FOOTER_TEXT_KEY_OWED` empty. The three runs, and what
each left for Derek with its recommendation (process bookkeeping in those
books' footers; corrections with no Source note; self-check answers and sort
items a footer names), are in `docs/history/anatomy-physiology.md`,
`docs/history/biology.md`, and `docs/history/microbiology.md`. The physics
part — the footer reading of Chapters 1 to 4 — was done on December 26, 2026
(`docs/history/physics.md`).

The ten questions of the runs that finished Chapter 2 and authored Chapter 1
were decided on December 24, 2026, each as recommended.

The questions decided so far, each recorded where its rule is:

| Question | Decided | Date | Where |
|---|---|---|---|
| A key that differs from the print only in its figures | one footer clause, no note and no erratum | December 23, 2026 | "The figures of a measured key" |
| A corrected key whose fault is a sign or a direction | the ordinary corrected-key note, which never says so | December 23, 2026 | "The figures of a measured key" |
| Corrected keys still under `last-digit:1`, here and in Chemistry | `last-digit:0` with the source's rounded print in `accept`, in both books at once: five Physics keys and ten Chemistry keys | December 26, 2026 | "The figures of a measured key"; `chemistry.md`, "A key the source's own arithmetic misrounds" |
| The icon on a boxed equation | an `equationbox`, with no icon | December 23, 2026 | "Worked examples and body claims" |
| An on-screen sentence about graded figures | none | December 23, 2026 | "The figures of a measured key" |
| A hint that says "add the components" | refused; the rule and the lint as they stand | December 23, 2026 | "The gates", Lints |
| Which value of $g$ a key uses | 9.80 m/s², three figures, said in the item, unless the stem prints its own | December 24, 2026 | "The value of $g$" |
| The icon on a titled law or definition | a `titledbox`, with no icon | December 24, 2026 | "Worked examples and body claims" |
| A key that strict counting leaves at one significant figure | two figures; the one-figure answer is `form` | December 24, 2026 | "The figures of a measured key", (e) |
| A key equation the source prints without the condition its section teaches | as printed, with no note | December 24, 2026 | "The Chapter Review page" |
| A wide key-equation row on a phone | the table scrolls sideways inside itself | December 24, 2026 | "The Chapter Review page" |
| A response of 360 to a key of 361 yd | `form`, as it stands | December 24, 2026 | "The figures of a measured key" |
| A worked order-of-magnitude estimate that rounds at every step | the source's rounded steps | December 24, 2026 | "Worked examples and body claims" |
| An item that reads a figure higher on its own page | the figure takes an `id` and the stem links it | December 24, 2026 | "Figures" |
| "Key equations" for a chapter with one | the plural | December 24, 2026 | "The Chapter Review page" |
| A percent uncertainty combined as a root of squares | `incorrect`, with the hint to the section's rule | December 24, 2026 | "Answer shapes", `one-figure-percent` |
| The count of figures said in the closing of an uncertainty | said, for an uncertainty only | December 24, 2026 | "Answer shapes", `one-figure-percent` |
| A compound unit the source prints closed up ("0°C") | as printed | December 24, 2026 | "Stems, closings, and displays" |
| When the life-sciences footers that print their text items' answers are reworded | now, one book at a time; the physics part when block 1 is done | December 24, 2026 | "Owed, and when"; `docs/re-review/brief-footer-keys.md` |
| A one-figure whole-number key of a measured quantity (−6 m/s, 1 km) | `decimal`, which takes `-6` and `-6.0` | December 24, 2026 | "The figures of a measured key", (e), the exception |
| A one-figure datum beside two-figure data (5 s with 30 m/s) | two figures keyed, as (e) decides for a strict one-figure key | December 24, 2026 | "The figures of a measured key", (e) |
| A "sketch the graph" answer | a self-check that shows the source's answer figure; no interval of it is graded | December 24, 2026 | "Answers that are a drawing" |
| Section 3.4's Problem 47 (c) and (d) | one sort, with the time d left out; if d is ever sorted, it is "positive" | December 24, 2026 | the page's footer |
| A working value the source's answer prints and no question asks (0.75 s, "about Mach 2") | an entry of the coverage gate's register, with no item | December 24, 2026 | "The gates", `WORKING_VALUES` |
| Section 3.6's Problem 79 | keyed at $t_0$, in terms of $A$, $B$, and $t_0$: the source's own key | December 24, 2026 | the page's footer |
| A downward velocity the source prints positive (Problems 71 (c), 103 (a), 107 (b)) | asked as a magnitude; no key corrected | December 24, 2026 | "Stems, closings, and displays" |
| Problem 101, impossible as the source tells it | kept, with the reading that gives the source's answer in its stem and a Source note | December 24, 2026 | "Stems, closings, and displays"; the page |
| Sentences added to stems (Problems 99 and 91, Conceptual Question 11, Check Your Understanding 3.8, "Give the reason for your answer.") | as they stand, each named in its footer | December 24, 2026 | the pages' footers |
| A world claim with no note (Tokyo to Kyoto, the Chelyabinsk numbers, the range of $g$, the Verrazzano spelling) | the four are left; no key rests on three, and the Chelyabinsk keys follow from the stem as printed | December 24, 2026 | "Worked examples and body claims" |
| The "Enlarge figure" link on a phone | built: a `diagram` 343 to 704 px wide has it on a phone, and on a desk where it is drawn under nine tenths of its width | December 24, 2026 | "Figures" |
| Problem 107 (b), which accepts 60 beside its key 59 | kept; without it the source's own 59.5 is marked wrong | December 24, 2026 | the page |
| The Chapter Review's lead sentence, where a section has no key terms (3.6, 1.7) | the template is left | December 24, 2026 | "The Chapter Review page" |

; the
pages carry the recommended form until Derek decides

#### Text removed from the parent's Physics recipes, verbatim (part D)

Line breaks are joined; every word is as it stood. `run-facts-template.md` lost nothing.

###### Text removed from docs/briefs/physics/run.md, verbatim

- From Introduction, second paragraph (after "the checker solves from a masked page the parent hands it."):

  ```
  Chapters 1 to 6, each with its Chapter Review page, have been run from it;
  ```

- From §0, "**The values agent is not one of the agents a small run drops.**":

  ```
  Almost every ruling of the pilot's wave came from its report, and its two authors asked the parent nothing about figure counts.
  ```

- From §1, 4. **PDF pages.** (inside "(held for Chapter 2; re-check)"):

  ```
  held for Chapter 2;
  ```

- From §1, 7. The values reading, "**A fault of the body or of a worked example goes in a file of its own**":

  ```
  , and one of Chapter 3's corrected a held fault it had read there
  ```

- From §1, 9. Run facts, "**A closing is copied from `author.md` §4 or from its row in `physics.md`, word for word**":

  ```
  : the parent's "meters per second" went onto five pages of Chapter 3 and came off each
  ```

- From §1, 9. Run facts, "**A sentence a decision adds to a stem is tried with `npm run ruling:try` before the wave**":

  ```
  : ten added words on a short stem unpaired the item
  ```

- From the same bullet, "**So is every closing a decision dictates**, since a lint can refuse it":

  ```
  : three of Chapter 4's were refused after the authors had used them
  ```

- From §2, "**The checker gets a masked page from the parent.**" (after "invites opening it first"):

  ```
  : the pilot's first checker of Section 2.2 did, and its reading was not blind
  ```

- From the same bullet, "**The prompt names `$SP/run-facts.md` only in the "open after solving" file**":

  ```
  The checker of the Chapter 2 Review page was handed the run facts in its prompt, opened them before solving, and its match of all twenty keys was not a blind one; the blind solve was that page's one cold reading.
  ```

- From §2, "**Then the readers at once**":

  ```
  The pilot's four were the chapter's two plus one per section.
  ```

- From §2, "**An amendment to a decision is written into the run facts in the same hour**":

  ```
  : the pilot's rule on follow-ups was first written backwards, and only that reader saw it
  ```

- From §2, "**Rewritten hints, stems, Source notes, and footers are read once more**":

  ```
  Chapter 2's found the word "torque", a text item's key, in Section 2.4's footer; the lint now refuses that (`tools/lint/footer-text-key.mjs`), and
  ```

- From §2, "**A Source note the parent adds goes after a figure the paragraph points at …**" (inside "(both are lints; …)"):

  ```
  ; a note added at close-out met both
  ```

- From §2, "**A bracketed product in a stem is braced**":

  ```
  (the render reader of Section 2.4 saw three such breaks on a phone)
  ```

- From §2, "**A fix-check's proposals come as OLD and NEW text, each OLD found once**":

  ```
  (two footers of Chapter 1 took the same clause twice)
  ```

- From §2, "**A page that fails `verify-section` on a form no other book has is not reworded to pass**":

  ```
  (the unit of "10⁹ m"; the unit choices of a review problem that ask once)
  ```

- From "Before a ruling is sent", "**A note the parent words is read against the stem, the figure, and the keys of the items around it before it is sent**":

  ```
  : "leaves the rim" was false of a box that starts halfway out, and ten times a number one note printed was the next item's key
  ```

- From "Before a ruling is sent", "**An example in a typing line, and a replacement item, are read against every key of the chapter before they are sent**":

  ```
  (Chapter 1): the parent's typing line "LT^-2 or L/T^2" was the key of two items; its closing "or as 1" gave away a dimensionless part; and the fill-in it ruled in place of a choice asked for a number the body prints.
  ```

- From the same bullet, "**So is every sentence a ruling adds, against every `textin` key and `accept` of its page**":

  ```
  : a sentence the parent ruled into a model answer printed "length", the key of the page's one cloze
  ```

- From "Before a ruling is sent", "**A ruling's reason that names another page is opened on that page**":

  ```
  : "the word Section 1.4 uses" was not on that page
  ```

- From the same bullet, after "A note that links an example is read against the whole example":

  ```
  : the one Section 3.2's note cited for the meaning of a negative time calls its own negative root "not physically meaningful"
  ```

- From "Before a ruling is sent", a bullet cut whole (its rule stands in §2, "The checker gets a masked page from the parent"):

  ```
  - **A checker's "open after solving" file is the only place that names the run facts**; a checker handed them with the prompt is not blind (Chapter 2's review checker was).
  ```

- From "Before a ruling is sent", "**An allowance is ruled by a simulation or a computed route, and its reason is probed.**":

  ```
  "So that the source's print still grades correct" was false for 1.647π against 5.176.
  ```

- From "Before a ruling is sent", "**A ruling on one item is set beside the like items of every page of the run**":

  ```
  : two stems for one exercise's questions stood on the pilot's two pages until the consistency reader
  ```

- From §3 The Chapter Review page (before "Chapter 8 has no Challenge Problems"):

  ```
  Chapter 1's Key Equations and problems are in two modules (m58274, m58275).
  ```

- From §5, 3. **Pins.** (after "under its unit."):

  ```
  **With the first finished chapter the book's status moves from `scaffolded` to `in-progress`** in the lock, on the cover, in the test that pins it (`tools/source/openstax-source.test.mjs`), and wherever `AGENTS.md`, `README.md`, and `docs/source/openstax-source-workflow.md` say it.
  ```

- From §5, 6. **Ledger.** (inside "(the rebuild reads both names; …)"):

  ```
  ; December 24, 2026
  ```

- From §5, 11. **The next run.**, "**The footers of a block are read whole before its Knowledge Check**":

  ```
  , as block 1's were on December 26, 2026
  ```

- From ## What a run cost:

  ```
  The pilot's two sections, in thousands of subagent tokens: the prep tool 152; the briefs 225 and 143 (not spent again); the values reading 163; gate rounds 243 and 249, and two more by a fresh agent; authors 328 and 352, each with two rulings rounds; checkers 234 and 299; the claim pass 180; the consistency reader 245; rendered-page readers 218 and 193. Later runs are recorded in `docs/history/physics.md`.
  ```

###### Text removed from docs/briefs/physics/kc-run.md, verbatim

- From §1, 8. **The gate probe** (the bold opening, "mandatory for block 1**, and for any later block with a shape no earlier check carried"):

  ```
  for block 1**, and
  ```

- From §4, 3. **The axe list** (after "with a comment on what is new on it"):

  ```
  (block 1: the first check with vector and function-of-time fill-ins)
  ```

- From §5, "**The figures decided the examples.**":

  ```
  Four sections (1.1, 1.5, 1.7, 4.4) are written items only.
  ```

- From §5, "**No reader disagreed with a key.**":

  ```
  Four checkers and the solver matched all 24 fill-ins.
  ```

- From the same bullet, after "a hint of a SIBLING section":

  ```
  (4.2's hint on eliminating $t$, under 4.3's self-check)
  ```

- From the same bullet, after "two Practice stems of another chapter":

  ```
  (3.3's on signs, under 1.7's choice)
  ```

- From §5, "**A replacement of a replacement is a drop.**" (after "one kept its tell"):

  ```
  (the null vector)
  ```

- From the same bullet, after "one doubled an objective":

  ```
  (4.3's range)
  ```

- From §5, "**A closing the parent rules is linted before the wave** (`run.md` says so)":

  ```
  : "Enter the angle $\varphi$ in degrees." was refused for naming no reference, after the author had used it
  ```

- From §5, "**A stem bent to a gate is found late.**":

  ```
  Trooper's closing named $\vec{\mathbf{L}}_1$ only because `kc sources` needed it; the sweep flagged the undefined name, and the gate was taught to bind a leg by its data.
  ```

- From §5, a bullet cut whole (stated by §1, steps 5 and 7, and §3, step 1):

  ```
  - **Each chapter's scratch page carries the typing line and its own footer** (`foot.md` or `foot-g.md`); the parent keeps the first line and assembles with `foot-g.md`.
  ```

- From §5, a bullet cut whole (stated by §3, step 3):

  ```
  - **The masked pages go in a folder per chapter**: four `chapter-review.md` files in one folder left one.
  ```

- From §5, a bullet cut whole:

  ```
  - **Costs** (thousands of subagent tokens): the kit 280 (not spent again); the example rulings 90; gate rounds 296, 156, and 219 (a fresh agent); four authors 229–310, one with two rounds of rulings; four checkers 200–248; two sweeps 303 and 350; the second checker 264; the solver 123.
  ```

#### Physics briefs — text moved to history (part E), verbatim

##### docs/briefs/physics/author.md

###### §3, item 7 (Figures), the `PILOT:` line on a lone point label
"(no case in Sections 2.1–2.2)"

###### §4, "A "use a graphical method" exercise"
"(ruled in the pilot)"

###### §4, "Run the arithmetic yourself", the `PILOT:` line on a wrong sign or direction
"`PILOT:` (no case in Sections 2.1–2.2)"

(Its first case is Section 3.6's Problem 81 (a), keyed −1.5 where the source prints 1.5, erratum 5532: the item takes the ordinary corrected-key note. The line is now a rule. This parenthesis is the rewriter's, not moved text.)

###### §5, "`npm run verify-section -- <your page>`"
"and adapted before any Physics page existed"

"(Chapter 6's Review)"

##### docs/briefs/physics/checker.md

###### §2, "A symbolic key"
": Conceptual Question 21's last "=" had lost its sign."

##### docs/briefs/physics/claim-pass.md

###### Claims that hide, "A caption is read against its image"
"(a race captioned with the wrong track and year; a "hurricane" that was a low near Iceland)"

##### docs/briefs/physics/fix-check.md

###### What to read, on every page, 4, "Every `*Source note:*`"
": a note true of a drawing's right-hand tube was false of its left-hand one."

##### docs/briefs/physics/consistency.md

###### Axes, "An exercise the source repeats in two sections"
"(two cases in 2.1 and 2.2: the trapper, and "If two vectors are equal…")"

##### docs/briefs/physics/kc-prompts/checker.md

###### The block as a whole
"(no gate refuses one)"

</details>

### Lints proposed, not written

- `order-of-magnitude`: a key `10^{n}` is under `sig-figs:1 last-digit:0`, and
  its closing ends “as a power of ten.”
- `dimension`: a key in powers of L, M, T closes “… as a product of powers of
  L, M, and T.”
- `dimension`: the line “*To enter a dimension, …*” stands once, word for word,
  directly above the page’s first `dimension` item.
- `one-figure-percent`: a `sig-figs:1` key whose question says “uncertainty”
  says “to one significant figure”.
- A `drawn` length at `sig-figs:3` has `last-digit:2`.
- A scalar key `0` declares `whole-number`.
- A question’s inline math that holds a unit-vector hat holds no unit in
  `\text{…}`.
- `last-digit:1` or `2` is refused on a `fillin` whose `answer` opens with
  `\langle`.
- The keys gate asks for the source’s rounded print in a corrected key’s
  `accept` where it is one unit away, and refuses it where it is two or more.
- A combining arrow or a hatted letter (î, ĵ, k̂) is refused in a `mediafigure`
  `alt`.
- An example’s **Strategy.**, **Solution.**, and **Significance.** are compared
  with the titles inside the CNXML `<example>`.
- A page’s `titledbox` titles are compared, in order and word for word, with
  the `<title>`s of the module’s `<note>`s that have no class.
- On a Knowledge Check, either figures clause in the footer and any link to an
  appendix is refused.
- A source gate lists each item whose matched source solution prints 9.8, 9.80,
  or 9.81 and whose stem prints neither a value nor the sentence on $g$ (it
  would hold only part).
- In a stem’s inline math, a bracket that holds `\times` or `\cdot` stands
  inside its own braces (one stem of the book does not:
  `02-vectors/chapter-review.md`, line 224).
- One shared tool lists each display wider than its box at 390 px, with its
  TeX, in place of a script per author.
- On a check, each two-figure key found as a number in another item’s stem,
  option, rubric, or display is printed as a candidate by `kc leaks`, never
  failing.
- An `accept` member the module does not print is listed, not refused.
- `verify-section` runs the replay check on its page.
- The test in `tools/build/documentation.test.mjs` that refuses dates, chapter
  tags, and the name of who ruled reads the other nine Physics briefs too (none
  has a hit).

## Chapter 7, Work and Kinetic Energy (December 27, 2026)

Four sections and the Chapter Review: 115 items on the pages, 98 of them graded
and 17 self-checks. Errata 6553–6556, 6562, and 6564–6623 (65 entries in the
chapter’s index, 39 of them marked for the decisions register).
`DISCLOSED_DEVIATIONS` took three key lines (6553 to 6555) and two solution
lines (6556 and 6562).

### Before the wave

The recommendations taken at the start of the run were applied first: the 41
rubric clauses of other books were reworded and their ledger records carried;
two keys of the Chapter 6 Review went to powers of ten, under a new Physics
lint that refuses a plain key with five or more digits before its point;
`tools/build/keyboard-writings.mjs` now passes `{ names }` to `mendField`, which
was owed from Chapter 6; `display-names-quantity` reads `$D$ = 16 m`; and the
grader reads a capital D that the key writes bare as a letter. Capital N has the
same fault as D had, and no key writes it.

### What was written

- **7.1 Work** 28 graded items and 8 self-checks, **7.2 Kinetic Energy** 12 and
  2, **7.3 Work-Energy Theorem** 12 and 3, **7.4 Power** 19 and 3, and the
  **Chapter 7 Review** 27 and 1.
- **Three keys differ from the source’s print**: Problem 39 (a) of 7.1, 2.31
  for 2.32 kN; Problem 61 of 7.3, 0.24 for 0.25; Problem 75 (a) of 7.4, 223 for
  224 s. Each source print stands in `accept`. Two model answers are completed
  where the source stops short: Conceptual Question 1 of 7.1 and the Review’s
  Problem 107 (d).
- **Problem 101’s graph is redrawn** as an `apfigure` with its peak at the 5.0 N
  that the stem’s data and the source’s key give; the source’s drawing sets it a
  little lower.
- **The finished page the run touched:** Section 1.1 had a rubric clause joined
  for the purpose-clause lint.

### What the readings found

Every checker’s blind answers, from a masked page, agreed with every graded key,
on the four sections and on the Review. The claim pass had 14 firm findings and
19 loose; the consistency reading 12 numbered findings; the five rendered-page
readings 3 wrong, 6 misleading, and 10 cosmetic; the fix check 4 proposed changes
and 3 judgment calls.

These faults in the source’s body were among those held until two or more
readers had found them:

- 7.1: a “maximum work” put at cos θ = ±1; a lawn-mower caption that calls a
  component of force the work; static friction said to do positive work on a
  driven car.
- 7.2: the mass of the neutron as 1.68 × 10⁻²⁷ kg; a kinetic energy of 1.80 kJ
  for 1.81, and a speed of 76.0 m/s for 76.1.
- 7.3: a lost minus sign between the height and the distance down the plane; 40
  grains given as 2.60 g; a bullet said to lose all its kinetic energy; a loop
  drawn with too low a starting point.
- 7.4: 529 W called “more than one horsepower”; the power against gravity
  written as m**g**·**v**, which is negative uphill.

### The blind solve

98 items: 85 agreed outright, none disagreed, and 13 flags were adjudicated:
typing (100 and 1.0 × 10², and its like), exact ties, figures, and one yes-or-no
question. One edit followed the solve: Section 7.1’s Problem 39 (b) takes 21.9 in
`accept` beside 22.0, since the unrounded 21.950 kJ sits on the edge and the
subtraction rule’s 11.8 m carries it across.

### What the parent got wrong

- The run facts named the path to the folder of decided stems, and the author of
  7.2 read its fragments. They held only stems already decided.

### The gates, lints, grader, and field

- **Gates:** N·m is read as J where the closing asks a work or an energy; a stem
  that uses polar coordinates is paired on its own words and points; a problem
  with cases owes each case, and a repeated question is read once; a ratio
  stated in words is confirmed, the right way round only; “twice” and “so no work
  is done” are read; units in a fraction or bracketed sum that holds a variable
  stay in the math; a chapter of another volume named with its title, and “this
  chapter on …”, pass `chapterWithoutSection`.
- **Lints:** `whole-number` passes on a Physics ratio; a `*Source note:*`
  paragraph is not counted among a model answer’s sentences; the purpose clause
  cut from its subject (opening on “to” and a verb) is an error on Physics.
- **Grader:** `probe-answer.mjs` grades against the fill-in at a page and line
  with `--page` and `--item`, and prints a note where a case has no question and
  the question could turn the verdict.

### What it cost (subagent tokens, thousands)

Landing Clerk 58; the facts Clerks 164 and 183 (both chapters); the values
reading 312 and its decisions 299; section authors 364 (7.1), 301 (7.2), 315
(7.3), and 291 (7.4); the Review’s author 354; checkers 295, 264, 227,
and 239, the Review’s 233; the claim pass 234; the consistency reading 151;
rendered-page readers 327 (7.1 and 7.2) and 231 (7.3 and 7.4), the Review’s
not recorded; the fix check 312; the gate agent 353 in the first round, its
second not recorded; the blind solver 131; the errata drafter 166 and
its verifier 208.

### For Derek

No question is added by this chapter alone. The three questions this run
added to `physics.md`, “Open, for Derek”, are about lints that run on Physics
only: plain keys of five or more digits (183 in the other books), rubric
clauses that open on a purpose (30), and a lint for a bare “it” or “they”
that was measured and left off. Each carries its recommendation there.

### The next run

Chapter 8, in the same run (below).

Close-out results are given once, under Chapter 8.

## Chapter 8, Potential Energy and Conservation of Energy (December 27, 2026)

Five sections and the Chapter Review (the source chapter has no Challenge
Problems): 110 items on the pages, 92 of them graded and 18 self-checks. Errata
6557–6561, 6563, and 6624–6720. `DISCLOSED_DEVIATIONS` took one key line
(6557) and four solution lines (6558 to 6561); 6563, the sign of a closed-path
integral in the key equations, is in the table gate’s `KEY_EQUATION_NOTES`.

### What was written

- **8.1 Potential Energy of a System** 20 graded items and 5 self-checks, **8.2
  Conservative and Non-Conservative Forces** 11 and 2, **8.3 Conservation of
  Energy** 11 and 5, **8.4 Potential Energy Diagrams and Stability** 14 and 3,
  **8.5 Sources of Energy** 20 and 1, and the **Chapter 8 Review** 16 and 2.
- **One key differs from the source’s print**: Problem 27 (c) of 8.2, the force
  12a/x¹³ − 6b/x⁷ where the source prints ∼ x⁶. Four model answers are corrected
  or completed: Check Your Understanding 8.4, Problem 51 (c), Conceptual
  Question 7 of 8.2, and 8.3’s answer on E = K + U.
- **Section 8.4’s Problem 49** has the book’s first `apfigure`.

### What the readings found

Every checker’s blind answers, from a masked page, agreed with every graded key,
on the five sections and on the Review. The claim pass had 22 firm findings and
28 loose; the consistency reading ruled on two questions of rule (a condition on
a symbol, and references to other chapters and sections) beside its other
findings; the rendered-page readings had 5 wrong, 6 misleading, and 10 cosmetic;
the fix check 4 proposed changes and 2 judgment calls. It also read all 59 Source
notes against the CNXML.

These faults in the source’s body were among those held until two or more
readers had found them:

- 8.1: an example’s Significance giving 1 J and 8 J where its own part (b) gives
  1.5 J and 8.5 J; a Significance saying every solution is the same for any
  choice of zero; a Strategy equating potential and kinetic energy at a point.
- 8.2: ±8 N for ∓8 N; the wrong equation named as the condition for an exact
  differential.
- 8.3: a time that comes out negative.
- 8.4: the restoring force written F = ±kx.
- 8.5: concentrating solar power and photovoltaics run together.

### The blind solve

92 items: 69 agreed outright, 22 were flagged for figures, ties, or typing, and
one expression was written another way (m taken out of the root), which the live
item marks correct. All were adjudicated, none was a disagreement, and no edit
followed. Some flagged values belong to a wrong method, which the grader marks
incorrect.

### What the parent got wrong

- The author of 8.2 opened a file of tried stems that stood outside the authors’
  folder, the same slip as 7.2’s. The lesson: the run facts name no file outside
  that folder; tried stems are copied into it or not named.

### The gates, lints, grader, and field

- **Gates:** 8.2’s Problem 27 (b) is found again (the item’s last question is
  read first); lettered questions, “Repeat part (d) if …”, the two values of a
  difference, and a plus branch are read; `render-page-figures.mjs` reads an
  `apfigure` with no `kind` and a spec on many lines, and fails on a bad one (it
  had skipped 27 figures on 6 finished math pages, all of which now build); the
  Chapter Review’s bullet is built from the sets the source chapter keys; a break
  before a relation sign in a key equation is typesetting.
- **Lints:** a coefficient with its unit may stand before a function name or a
  brace; `\pm` is read, on Chemistry too; `$x < 1$` stays refused and is written
  `$x$ < 1`.
- **Grader:** ± given for one value is told that ± gives two answers; a ratio
  typed as `a:b` is told to give a single number.
- **Layout:** a value is no longer parted at a line end before <, >, ≤, ≥, ≈, ≪,
  ≫, or ±; 14 parted values on the measured pages became none.
- **An `apfigure` axis title with a unit** goes in `texts` with `\mathit{…}` round
  the variable, and `xLabel` and `yLabel` stay empty, since the engine sets the
  whole label in italic.

### What it cost (subagent tokens, thousands)

The values reading 281 and its decisions 296; section authors 306 (8.1), 306
(8.2), 345 (8.3), 203 (8.4), and 291 (8.5); the Review’s author
not recorded; checkers 271, 264, 286, 318, and 289, the Review’s 269; the claim
pass 249; the consistency reading 167; rendered-page readers 211 (8.1), 257 (8.2
and 8.3), 8.4 and 8.5 not recorded, and the Review’s not recorded; the fix check
335; a fresh gate agent for both chapters’ last items 327; the blind solver 143;
one pins Clerk for both chapters 78; the errata drafter 197 and its
verifier 237; the lessons 274 and these entries 189.

### For Derek

The three questions named under Chapter 7. Two rulings made at this
chapter’s solve stand unless Derek says otherwise: Section 8.5’s pogo-stick
stem keeps the source’s “from the uncompressed spring” (the solver and the
checker both keyed 34 cm from it, and the hint names the level), and the
Source notes that state a true clarification where the errata verifier
withdrew the erratum stay on the pages.

### The next run

Knowledge Check 2, Chapters 5 to 8: block 2 has closed.

Close-out results, for both chapters together: `npm test` 17,617 passing and
none failing; the ledger 26,513 exercises, every one re-derived;
`verify:replay`, `source:verify`, the three source gates, and the lint clean;
the build audit 9,434 of 20,000 files; the browser suite 377 passed and 2
skipped; `verify:typed` 98 of 98 keys (Chapter 7) and 92 of 92 (Chapter 8)
graded correct as typed, the variants the same but for one unit verdict on a
typed “(10x)m”, which is the verdict meant; `type-keys.mjs` 87 and 74 correct;
61 of the book’s 62 outside links open, and the one refused is a publisher’s
page that answers 403 to a script. The errata verifiers confirmed 56 entries
of Chapter 7, corrected 5, and withdrew 8 (6566, 6570, 6589, 6612, 6614, 6615,
6619, 6621); of Chapter 8 they confirmed 77, corrected 11, and withdrew 15
(6625, 6632, 6649, 6659, 6664, 6665, 6668, 6684, 6686, 6697, 6699, 6708, 6711,
6712, 6714). Two page notes followed: Section 7.3’s note on the normal force
names a recoiling wedge in place of an elevator, and Section 8.4’s note on the
Summary’s second point is removed with its footer clause. Both chapters are
in one commit.

## Chapter 7’s three questions on the lints, decided (December 27, 2026)

Derek took the three recommendations as written, and they were applied the same
day, outside a chapter run.

- **A rubric clause that opens on a purpose** is an error on every book
  (`purposeClauseHits`, now run beside `cutClauseHits`): the 30 clauses of four
  finished books were reworded (Anatomy and Physiology 11, Biology 6,
  Microbiology 1, Chemistry 12; each book’s history has its entry), and the
  rule is in `docs/authoring-playbook.md`, “Self-check”.
- **A plain key of five or more digits** is an error on Chemistry as well
  (`plainLongKey`, now run on both physical-sciences books): Chemistry’s 4 keys
  were converted. **The mathematics books’ 179 were read and left**, and the
  lint does not read those books: they are exact numbers (sums, counts of
  arrangements, amounts of money), and 24 of their stems ask for the plain form
  (“Write the answer in decimal form”). This narrows what was recommended, so
  it stands as a question under “Open, for Derek”, with the recommendation to
  leave them.
- **No lint for a bare “it” or “they”:** decided, and stated beside the purpose
  rule in `physics.md`.

“Open, for Derek” holds seven questions. Results: the 20 re-hashed items’
records were carried or compared (Chemistry’s history), the ledger holds 26,513
records, and `npm test` is green.

### The next run

Knowledge Check 2, Chapters 5 to 8, as before (done December 27, 2026: the entry below).

## The footer reading of Chapters 5 to 8 (December 27, 2026)

Block 2's footers were read whole before its Knowledge Check, one Author-kind
reader per chapter, on `docs/re-review/brief-footer-keys-reader.md`; no footer
had been reworded first.

- **Read:** 24 pages, 571 clauses, every stated count counted on the page or
  against the prep tool's inventory.
- **Changed, twelve clauses on ten footers:** two wrong counts (8.2's long
  displays, five and not four; 8.4's note on the square root and the angle,
  one note and not two); six missing clauses (5.3, the positive direction on
  the braking car; 6.1, the strategy set as a callout; 6.2, the words that
  name the simulation; 6.4, the Interactive box set as a callout; 8.4, the
  sentence added to a model answer); one false place (8.5); and four clauses
  that said an answer in other words (7.1's note on friction, 7.4's three
  phrases on "negative power", the Chapter 6 Review's "down the plane").
- **Found outside a footer, and corrected:** Section 8.4 printed the glider's
  maximum speed as ±√(2E/m), as the source does. The page keeps the print,
  with a Source note beside the one on the free-fall speed, a footer clause,
  a decisions entry, and erratum 6721. No item changed, and no record moved.
- **A gap in the brief's tool:** `--choices` does not list a yes-or-no key, so
  "the question on negative power" passed it. The reader's own check 1 holds
  it; the tool was not changed.
- **Cost (subagent tokens, thousands):** readers 260, 227, 171, and 220.

## Knowledge Check 2, Chapters 5 to 8 (December 27, 2026)

The book's second check, `knowledge-check-05-08.md`, run from
`docs/briefs/physics/kc-run.md`.

### What was written

50 items under 20 section headings: 14 fill-ins that re-ask worked examples
(thirteen measured numbers, one of them a coefficient with no unit and one in
powers of ten, and one vector), two worked examples asked as choices (7.3's
loop-the-loop, with options written for the check, and 8.2's three forces),
one worked example asked as a self-check (5.2), 20 written recall items, and
13 written self-checks. Ten sections have three items and ten have two (5.4,
5.5, 5.6, 5.7, 6.4, 7.3, 7.4, 8.1, 8.4, 8.5). The sentence on $g$ stands on
four items; the vector typing line stands once, in Section 5.3. Seven
sections carry written items only (5.1, 5.4, 5.5, 5.6, 5.7, 7.4, 8.5), and
6.4 lost its one example at the solve.

### Before the wave

- **The examples.** One Author-kind drafter proposed a ruling on each of the
  block's 57 worked examples (21 use, 8 open, 28 not used) and ran a trial
  stem of each usable one through the gates. The parent ruled 18 usable.
  Against the drafter's recommendation, 7.4's uphill car was left out: what a
  15% grade means is said only in its Strategy, and a sine in place of the
  tangent gives 59 kW against the key's 58. Against the letter of "A usable
  example", 8.1's spring (a) was kept (see "For Derek").
- **The gate probe** (16 hand-built items, 108 wrong keys, 312 typed
  responses): no right key refused. `kc sources` had confirmed every wrong
  symbolic key and every wrong option of the two worked-example choices; it
  now refuses 105 of the 108, and names the other three (196 and 250 beside
  147; 0.38 beside 0.92) in a "read it" line. `kc leaks` reads a key in
  powers of ten. **The live grader changed**: a number times a vector under
  `sig-figs`, the soccer ball's own data unmultiplied, was `correct` and is
  now `form`.

### What the readings found

- **Checkers** (masked pages; 44 key-covered items answered blind): no
  disagreement with a worked-example key; 5 hard, 14 soft. Hard: two
  self-checks whose right answer met no clause (7.3, 7.4), a value that
  rounds twice with no second rounding accepted (6.1's 6.9147 N, which now
  accepts 6.92), a choice that reversed an item of its section page (8.4),
  and a choice whose fact a Source note of Section 5.4 prints (5.5).
- **The parent's read**: 7.4's choice on average and instantaneous power (the
  stem's "constant" and a "neither" option gave the key); 8.1's choice on the
  zero of potential energy (a rubric of the page prints the fact); 8.5's
  choice on the philosophy of energy conservation (no objective); and the
  twin of 7.3's choice on negative net work with 8.1's football self-check.
  The first was replaced and the other three cut.
- **Sweeps**: 3 hard, 22 soft. 5.6's text question on *normal* (a rubric of
  Section 5.7 prints it) was cut, a rubric clause of 5.2's self-check that is
  the fact of a Practice choice was cut, and the letter of the rule on 8.1's
  spring was noted and left. 7.4's replacement, a text question on what a
  road's grade is, had left the section's subject and was replaced again.
- **Second checker** (17 replacements and rewrites): 14 pass. Of the three
  that failed, two were cut (5.5's self-check on the professor's cart, 8.4's
  choice on the slope) and one was reworded and read again (8.5's geothermal
  self-check, which passed).
- **Blind solve**: 36 graded items, none in disagreement; all 15 fill-ins
  were answered from the stem before a page was opened and match the pages'
  prints. Three count one figure where rule (e) keeps two (7.1's couch, 8.1's
  spring, 8.3's panel); the one-figure answer typed is `form`. The solver
  flagged two stems: 6.1's two attached blocks never says that the second
  block hangs, which only the drawing shows, and 6.4's motorboat does not say
  that the 4.0 m/s is the initial speed, which only the Solution does. The
  first was replaced by the reserve example of 6.1, the soccer player's
  average force, solved blind by a fresh solver with no disagreement; the
  second was cut. Both tests went into "A usable example".
- **The gate agent, round 2**: `kc sources` works a measured key from the
  arithmetic its Solution prints and names a value that rounds twice or
  stands at a tie without its second rounding (317 printed values of the
  book's examples, 117 worked, two named, both real). And an answer typed
  without its subscripts (`m2g/(m1+m2)`), which the field leaves as typed and
  the grader marked wrong with no reason, is `form` with a sentence on typing
  the underscore: 20 fill-ins of five books (see "For Derek").

### Ruled, and standing

- 5.5's two items serve one objective, and so do 8.4's: each third item was a
  replacement that failed, and a replacement of a replacement is a drop.
- 5.4's choice on the quantity of matter and 5.7's choice on the sled keep
  distractors of one kind; no clean replacement was found by the checker or
  the sweep.
- The check has no symbolic item: its one candidate needs the drawing.
- Section 6.2's Solution prints the truck's acceleration once as 5.0 m/s²,
  as the source does; figures only, and nothing is owed.

### Verified at close-out

`npm test` green (17,628 tests, 17,626 pass, none fail, 2 todo);
`verify:replay` ✓ (18,367 spans); `source:verify` ✓; the ledger 26,563
records, every item of the check with its note and its solve; the build and
`check:build` ✓ (9,436 of 20,000 files; the check's page is 245 kB); the
whole browser suite ✓ (379 passed, 2 skipped), the check's route on the axe
list; the keys typed into the real fields, 36 items and none not graded
correct, the one variant verdict the playbook's (more figures typed on the
vector, `form`), and `type-keys.mjs` 14 of 14. The page was looked at built:
after Chapter 8 in the sidebar, the typing line above the vector item, no
hint control, nothing past the edge at 390 px.

### What it cost (subagent tokens, thousands)

The example rulings 93; gate rounds 296 and 269; authors 290, 246, 237, and
246; checkers 256, 262, 199, and 236; sweeps 344 and 272; the second checker
281; the blind solvers 97 and 46.

### For Derek

Two questions, in `physics.md`, "Open, for Derek", each with its
recommendation: 8.1's spring example is asked though an item of its page keys
a number its stem prints (keep it); and an answer typed without its
subscripts is now told how to type them, on five books (keep it, and give
Calculus's general-solution case the same sentence).

### The next run

The block's consolidation (`docs/briefs/consolidate.md`, "Consolidating a
whole document") of each document this block's runs changed — `physics.md`,
`docs/briefs/physics/kc-run.md`, `run.md`, and the briefs beside it — then
Chapter 9, Linear Momentum and Collisions.

## Chapter 9, Linear Momentum and Collisions (December 28, 2026)

Seven sections and the Chapter Review: 130 items on the pages, 105 of them
graded and 25 self-checks. Errata 6722–6901 (180 entries, 103 of them in the
decisions register). `DISCLOSED_DEVIATIONS` took eleven key lines (6734 to
6740) and thirteen solution lines (6722 to 6733, and 6741).

### Before the wave

The block's consolidation, which the last entry named as the next run, was not
done before this chapter and is still owed. It is a session of its own
(`docs/briefs/consolidate.md`), and Derek asked for the chapter.

The run started at `02569ecd` with `npm test` at 17,628 tests and none failing.
Four of the chapter's modules had been corrected upstream since the pin
(m58319, m58321, m58323, m58324). Three readers took the values, 111 keyed
units, and two agents made the decisions, one for 9.1 to 9.4 and one for 9.5 to
9.7 and the Review. The sections key 14 of 14 Check Your Understanding, 9 of 17
Conceptual Questions, and 32 of 65 Problems; the Review keys 15 of 31
Additional Problems and 3 of 5 Challenge Problems.

### What was written

- **9.1 Linear Momentum** 5 graded items and 1 self-check, **9.2 Impulse and
  Collisions** 11 and 3, **9.3 Conservation of Linear Momentum** 16 and 7,
  **9.4 Types of Collisions** 9 and 3, **9.5 Collisions in Multiple
  Dimensions** 10 and 3, **9.6 Center of Mass** 16 and 3, **9.7 Rocket
  Propulsion** 6 and 2, and the **Chapter 9 Review** 32 and 3 (35 items for 18
  keyed exercises, under 15 key equations).
- **Keys that differ from the source's print in value:** 9.6's Problem 65 (both
  intervals: the source takes equal masses) and 67 (c) ("no"); 9.7's Problem 77
  (a) 0.421 for 0.413 m/s, (b) 0.105 for about 0.2 J, and 81, 4.7 for 4.9 km/s;
  the Review's Problem 90 (a sign), 108 (three items), and 110 (π/8 for 1/8).
- **Model answers corrected or completed** on the section pages take twelve of
  the solution lines, among them Check Your Understanding 9.10 (moles for
  molecules, the molar mass) and 9.11 (455 km for 4.6 km).
- **Computed numbers of examples and of the body are corrected**, each with a
  Source note: the mass of an air molecule in 9.1, the examples of 9.2, 9.3,
  9.4, and 9.5, and in 9.6 the Moon's distance (Appendix D's 3.84 × 10⁸ m, which
  moves the center of mass to 4.68 × 10⁶ m) and two terms of the salt-crystal
  sum. A number that is given is not changed.
- **No figure of the chapter is an `apfigure`.**

### What the readings found

Every checker's blind answers, from a masked page, agreed with every graded key.
Defects and concerns: 9.1, 1 and 3; 9.2, 4 and 9; 9.3, 2 and 12; 9.4, 2 and 7;
9.5, 4 (all in Check Your Understanding 9.10) and 4; 9.6, 5 and 11; 9.7, 1 and
9; the Review, 1 and 5.

The claim pass, in two readers, had 25 findings on 9.1 to 9.4 and 26 on 9.5 to
9.7. The consistency reading had 28 numbered findings under five heads. The five
rendered-page readings had 4 wrong, 16 misleading, and 15 cosmetic. The fix
check proposed 7 changes and 3 judgment calls; the parent applied nine of these
wording fixes itself (the seven and two of the judgment calls), and the third
call asked no change. The second-round drafter made 65 rulings, 40 of them "no
change", and 10 amendments to the run facts.

These faults in the source's body are among those that two or more readers
found:

- 9.1: an air molecule of 6 × 10⁻²⁵ kg, about twelve times too heavy, beside a
  ratio that holds only with the right mass.
- 9.2: an iPhone 6 Plus given the length of the iPhone 6; air bags said to be
  required since 1991.
- 9.3: a Strategy that says both final velocities are asked for.
- 9.4: a drawing of the Thomson and Rutherford models against its caption and
  the text.
- 9.6: the Moon's distance not Appendix D's, and a result that does not follow
  from the printed numbers; a salt-crystal sum with a term in the wrong place.
- 9.7: a Key term with m_i where the body has m₀.

The rendered-page reading of the Review found that bτ typed as "btau", the usual
way, graded "Not quite" on Problem 90.

### Ruled, and standing

- A wrong computed number is corrected on every page. A statement about the
  world keeps the source's words and takes a note with a linked authority; a
  false rule of physics is corrected in the fewest words.
- A note that says a source value "does not follow from the stem's data" is
  printed only after the other readings of the stem have been tried.
- The source's own differences of writing stay: the thin space before Δ, "km/hr",
  "sun" and "Sun".
- Three displays are wider than a 390 px screen and scroll: two in 9.3 (427 and
  501 px) and a square root in 9.5 (585 px). They are visibly cut, so they stay.
- The arrow of Figure 114 is drawn at about 66° where its label says 71.6°; no
  item measures it, and it has no note.
- `2.0(5.0)i+4.0(5.0)tj` on a vector with no `answerForm` grades `correct`, a
  known limit.

### The blind solve

The solver agreed on all 105 graded items. In the first pass 60 agreed outright,
45 were flagged, and none disagreed. The flags were other writings of the same
value, one figure against the two the rules keep, two equal exact forms, and one
reading of a drawing (86 or 87). Three edits followed. Two exact ties gained
their other rounding: 9.4's sled takes 1.7 in `accept` beside 1.8, and 9.5's
deer takes ⟨−1.5, 1.7⟩ beside ⟨−1.5, 1.8⟩. One closing of 9.7, on the squid's
part (b), was reworded to name the interval, and the 6 graded items of Section
9.7 were solved again by a fresh solver.

### What the parent got wrong

- The run facts said that the tie at 1.75 had no other rounding to accept. The
  `accept` was added after the solve.
- Round 1's notes on 9.7's Problems 77 and 81 said that the source's values do
  not follow from the stem's data. 0.413 m/s and 4.9 km/s follow from another
  reading; the notes were reworded in round 2.
- A sentence that round 1 added to the model answer of Check Your Understanding
  9.3 had no `solution` line until round 2 named it.
- A replacement that the round-2 drafter gave as a whole line was not one, and
  9.7's author applied its two substitutions to the Key term bullet instead.

### The gates, lints, grader, and field

- **Gates:** an acceleration in g is not read as grams, and a day as a unit is
  read; "2 m" closed up as `2m` is read; a ratio a:b is read in the stem's
  order; several named things (two cars, two balls) each have their own reply,
  and a missing ball is now reported; a zero coordinate beside letters is not
  owed; an expression for one time interval is compared with its own piece; the
  expression printed beside a yes-or-no key filed against the print is not owed;
  `LISTED_EXERCISES` takes a lettered part the source does not answer (the
  Review's 114 (d)). `SOUND_COINCIDENCES` took three spans (9.2's Problem 33,
  9.4's Problem 47).
- **Lints**, as errors on Physics: printed arithmetic against its result; data
  "From Appendix X" against that page; a row broken into a false equation; a key
  term's subscripted symbol used nowhere else; "an earlier example" with no
  link; a caption with panel letters the alt does not name; a footer without the
  vector typing line; a literal underscore in a rubric clause; a bare
  parenthesised number and `KE_`; a point in letters whose closing names no
  tuple; a blank before a noun whose key with the noun is not `correct`. Digit
  grouping of a decimal number is read on Physics and Chemistry. The lint on the
  blank found two faults in Section 1.2, corrected. A width lint was not written:
  it needs a browser.
- **Grader:** a subscript in two parts (v_{1,i}) is one name; a capital written
  before a bracket is read as a variable; 40% for a ratio, `20 N` for a vector,
  and a number left before a vector take `form`; a point typed with unit vectors
  takes `form`, and a point with the wrong count or a rounded coefficient is
  told so; a stem's functions put in for their letters take `form`; a right
  vector unrounded with its unit takes `form`; a vector near miss and a wrong
  sign have sentences; a number typed with a unit vector for a number is told
  so.
- **Field:** a Greek letter of the key is made after a letter too, so "btau" is
  bτ; the `gt` shortcut is left out where the key has g and t and no inequality.
  Of 13,902 responses compared, old grader against new, 77 verdicts changed: 7
  to `correct` and 70 from `incorrect` to `form`.
- **Build audit:** the ratchet on total HTML tripped at 602.4 MiB against 600
  MiB and was raised to 900 MiB, with its measurement in
  `tools/build/audit-build.mjs`.
- **Lessons:** 68, placed as 21 held by a gate or a lint, 36 rules, 10 history
  only, and 1 that waited for the gate agent's last part. Words before and after:
  `physics.md` 17,106 to 18,794; `chemistry.md` 46,953 to 46,971; `author.md`
  5,196 to 5,355; `checker.md` 4,309 to 4,416; `claim-pass.md` 2,037 to 2,262;
  `fix-check.md` 578 to 641; `run.md` 3,949 to 4,219.

### What it cost (subagent tokens, thousands)

Landing Clerk 65; facts Clerk 137; the values readings 233, 256, and 204, and
their decisions 345 and 366; section authors 231 (9.1), 355 (9.2), 125 (9.3,
noted with a question mark), 352 (9.4), 302 (9.5), 334 (9.6), and 303 (9.7),
noted again after the second round of rulings as 247, 108, 175, 104, 345, 364,
and 351 (the notes do not say whether these are totals); the Review's author 350
and 80; checkers 228, 322, 331, 275, 292, 306, and 286, the Review's 274; the
claim pass 231 and 232; the consistency reading 104; rendered-page readers 307
(9.1 and 9.2), 325 (9.3 and 9.4), 346 (9.5 and 9.6), 153 (9.7), and 249 (the
Review); the second-round drafter 220; the fix check 179; the gate agent's four
rounds 198, 292 (noted as cumulative), 177, and 145; the blind solvers 203 and
55; the errata drafter 252 and its verifier 233; the lessons 294; this entry's
drafter 174. The pins were the parent's.

### After the suite's first run

The browser suite's first run had two failures. A row of numbers in the model
answer of Check Your Understanding 9.3 was 501 px in a 487 px column at
desktop width; it is set as two displays, and its record carried. And the
field change for "btau" wrote the key's own macro, so "rhocosphi" in Calculus
Volume 3 became `\varphi`: the field now keeps MathLive's macro and removes
only its condition on what stands before the name, with a test on all 19
Greek letters.

### Verified at close-out

`npm test` green (17,682 tests, 17,680 pass, none fail, 2 todo);
`verify:source-keys` 10,740 confirmed, `verify:source-coverage` 7,160 of
7,160, `verify:source-tables` ✓, `verify:replay` ✓ (18,595 spans);
`source:verify` ✓; lint 0 errors on 1,361 files; the ledger 26,693 records,
every item of the chapter with its author's note and its solve; the build and
`check:build` ✓ (9,517 of 20,000 files); the browser suite 377 passed, 2
failed, 2 skipped on its first run, and the two failed tests passed after
their fixes (`vectors-in-space.spec.mjs` 7 of 7; the display-row test 1 of
1); the keys typed into the real fields, 105 items and none not graded
correct, the 10 variant verdicts the playbook's, and `type-keys.mjs` 84 of
84. Every display was measured on the built pages at 390 px: no page scrolls
sideways and no KaTeX error. The external links: 78, of which 77 answer and
one (Section 7.3's, an older link) refuses the check.

### For Derek

Four questions, in `physics.md`, "Open, for Derek", each with its
recommendation: the build audit's ratchet on total HTML, raised from 600 MiB
to 900 MiB when the site reached 602.4 MiB (keep 900; it is a regression
ratchet, and the provider's limits are not near); Chapters 1 to 8 not
searched for an exact tie that lacks its other rounding (one re-review pass
by script); a vector key with no `answerForm` gets no sentence on a near
miss (leave it); and `\pm30` on the Review's Problem 104 is told to choose a
sign (keep it).

### The next run

The block's consolidation (`docs/briefs/consolidate.md`, "Consolidating a
whole document"), still owed from block 2: `physics.md`,
`docs/briefs/physics/kc-run.md`, `run.md`, and the briefs beside it. Then
Chapter 10, Fixed-Axis Rotation. Block 3 is Chapters 9 to 11, and its
Knowledge Check follows Chapter 11.

## Chapter 9's four questions decided, and the tie search of Chapters 1 to 8 (December 28, 2026)

Derek decided the four questions of Chapter 9's close-out as recommended.

- **The build audit's ratchet on total HTML stays at 900 MiB.** The comment
  in `tools/build/audit-build.mjs` records it.
- **A vector key with no `answerForm` keeps its bare "Not quite"** on a near
  miss (the Chapter 9 Review's Problem 106): `physics.md`, "The figures of a
  measured key".
- **`\pm30` on the Chapter 9 Review's Problem 104 is still told to choose a
  sign**: `physics.md`, beside the rule on an angle the source answers with ±.
- **Chapters 1 to 8 and Knowledge Checks 1 and 2 were searched for an exact
  tie that lacks its other rounding, and none was found.** Every measured
  fill-in keyed under `last-digit:0` was recomputed: 685 keys on 48 pages
  (62, 93, 89, 83, 81, 109, 76, and 60 by chapter, and 32 in the two checks).
  One Opus agent per chapter and one for the checks wrote each key's
  unrounded value as an expression over the stem's printed data, and a script
  evaluated it in exact fractions, held it to the key, and tested the figure
  after the key's last for an exact 5. Every expression rounds to its key or
  to an `accept` member, but for Section 1.1's count of generations, which is
  60 and is keyed by its order of magnitude, 10², as the stem asks. **18 exact
  ties, each with its member already**: two in Chapter 3 (525, −8.225), two
  in Chapter 4 (1.25, 3.75), three in Chapter 5 (1,257.5, 3,675, 21.15), two
  in Chapter 6 (3.675, 19.35), three in Chapter 7 (2.45, −2.45, 148.5), and
  six in Chapter 8 (0.0675 five times, −38.5); none in Chapters 1 and 2 or in
  the checks. No tie came through a square root or a trigonometric function.
  The 17 keys under `last-digit:1` or `2` take their neighbour by the form and
  were not read. No page changed, and no ledger record was re-hashed.

It cost about 760 thousand subagent tokens (nine agents, 59 to 104 thousand
each) and a minute and a half of their time.

### Verified

`npm test` green on the tree before the search (17,682 tests, 17,680 pass,
none fail, 2 todo) and after these documents changed.

### The next run

Unchanged: the block's consolidation, then Chapter 10, Fixed-Axis Rotation.

## The open list closed (December 28, 2026)

Derek decided the eight questions left under "Open, for Derek", each as
recommended; they stand under "Decided from the open list" in `physics.md`,
and no question is open. Seven keep what the pages and the grader already
did. The eighth was a run: the lint for a hint that prints another text
item's key went on for Chemistry with the `answerDisplay` lint beside it,
after its six hints (Sections 6.5, 20.2, and 21.1) were reworded
(`docs/history/chemistry.md`). `npm test` green.

## The Physics documents consolidated at the end of block 2 (December 28, 2026)

Done on December 28, 2026, after Knowledge Check 2 and Chapter 9 and before
Chapter 10, by `docs/briefs/consolidate.md`, “Consolidating a whole document”:
only the cuts that cannot lose a rule. Five rewriters took the subject
playbook in three parts, the parent’s recipes, and the agents’ briefs, each
with a ledger of one row per change. They were given the diff of every Physics
document since block 1’s consolidation, as a hint of where the new text is,
and the last second readers’ two commonest findings as warnings: a “(lint)” or
“(gate)” tag that claims more than its gate holds, and a rule cut as stated
elsewhere that is stated nowhere.

The words of each document, before and after: `physics.md` 18,909 to 18,254;
`run.md` 4,219 to 4,072; `author.md` 5,355 to 5,297; `checker.md` 4,416 to
4,400; `claim-pass.md` 2,262 to 2,226; `consistency.md` 510 to 513;
`fix-check.md` 641 to 614; `kc-run.md` 3,205 to 2,864; `run-facts-template.md`
1,307 to 1,267; `kc-prompts/author.md` 2,438 to 2,447; `kc-prompts/checker.md`
1,736 to 1,779. Unchanged: `render-reader.md` (1,190), `solve.md` (1,323),
`kc-prompts/README.md` (268), `kc-prompts/second-checker.md` (617),
`kc-prompts/solver.md` (404), `kc-prompts/sweep.md` (845). Together, 49,645 to
48,380 (48,155 before the second readers’ findings were applied).

Five second readers, who had not seen the rewriters’ notes, read the old text
against the new, with the gates’ code open. They found ten rules, reasons, or
facts to restore; six tags that claimed more than their gate holds; two
sentences whose rule a rewording had changed; three sentences a cut had left
false or damaged; four places where a brief was wrong or incomplete before
this session, among them the vector typing line in `kc-prompts/author.md`; two
rulings that stood twice; three provenance tags left in; and one stale
sentence in this record, which now points here. All was applied. (a) The
sentence on the Moon’s $g$ is again Section 5.4’s Problem 41’s alone, not a
rule for every stem: Section 13.2 has a problem on a 15-kg particle whose
print, 25.5 N, fits 1.70 m/s² and not 1.62, and another that keys 1.62 itself,
so its values reading rules them. (b) “Decided from the open list” keeps only
the X-ray of Section 6.2 and the restored photograph credit of Section 5.6,
both waiting on OpenStax. (c) The sentence on the drafter’s trial stems in
`kc-run.md` §5 is an account again and not an obligation, and the sweeps are
named as the ones who find a fact printed outside a page’s body.

Of the eight decisions that “The open list closed (December 28, 2026)” says
stand under “Decided from the open list”, the other six now stand where their
rule is: “Knowledge Checks”, “The value of $g$”, “Stems, closings, and
displays”, “The gates” (two), and the comment above `plainLongKey` in
`tools/lint/physics-page-keys.mjs`.

### Text moved from the operative documents

<details>
<summary>Every passage, verbatim, by the document it stood in (headings set lower)</summary>

#### Moved to history from docs/subjects/physics.md, part A (first line to the end of "Stems, closings, and displays")

Each passage is verbatim, as it stood; where a clause was taken out of a sentence, the passage is the run of words that held it.

##### What the scan found, "What only the chapter has."

(Chapter 1's Key Equations are in 1.6;
  Chapter 8 has no Challenge Problems)

*(Restored: it stands in both places.)*

##### Answer shapes, the `symbolic` row

told to write it with the letter (9.6's Problem 67 (b)).

##### Answer shapes, the `function-of-time` row

An answer given in pieces with one value each (3.6's acceleration) is one number `fillin` per interval

##### Answer shapes, the `comparison` row

in the order of the stem's "ratio of … to …" (gate; 9.3's Problem 39).

also under a closing without "as a single number", so a finished page needs no edit

##### Answer shapes, the `money` row

since `$\$149$` breaks the build

##### Answers measured on a drawing, "The form is `sig-figs:<n> last-digit:<k> drawn`"

Of the seven-leg construction's drawings 7 percent missed the
  distance and 4 percent the angle under `1`, and under `2` almost none; the
  angles and two-figure lengths of the shorter ones almost never missed `1`;
  the 134-km length ranged from 132 to 136.

*(Restored but for its last clause.)*

##### Several questions in one stem, "An answer that gives a quantity for each of several named things"

The gates
  pair key and thing by that name: exchanged keys are refused, and a thing
  whose vector has no item is reported missing (Chapter 9 Review's Problem
  106).

##### Several questions in one stem, "A `selfcheck` that repeats the stem of the item above it"

since its model answer prints the number (7.2's two particles)

##### Stems, closings, and displays, "A sign the stem leaves free"

"Take the particle to
  move in the positive direction at $t = 0$." (8.4's mass on a spring).

##### Stems, closings, and displays, "A reading that makes an item solvable"

, which passing of the window the 1.30 s ends
  at (Problem 101)

##### Stems, closings, and displays, "An angle's reference is one the section has."

(Chapter 9 Review's Problem 104)

**`\pm30` typed
  there is told to choose a sign, and that stands** (Derek, December 28,
  2026)

##### Stems, closings, and displays, "A fraction the source prints both ways"

`40` is `incorrect` (open)

##### Stems, closings, and displays, "Friction's subscript is upright and lower case"

(7.1's couch)

##### Stems, closings, and displays, "A display that a phone (390 px) cuts"

it
  stays on one row (4.5's Problem 69 (b)).

##### Stems, closings, and displays, "A row of a display never ends inside the side of an equation"

(9.4's deuteron)

##### Stems, closings, and displays, "An item that needs $g$"

- **An item that needs $g$ and prints no value of it gains one sentence before
  its closing** ("The value of $g$").

##### Stems, closings, and displays, "A reading that makes an item solvable", the instance kept

(Review Problem 91)

#### Part B — text moved to history, verbatim

From `docs/subjects/physics.md` as it stood before the block 2 consolidation.

##### The figures of a measured key

From "**A tie, and a value that rounds twice across a boundary …**":

> Chapters 1 to 8 and Knowledge Checks 1 and 2 were searched for one that lacks it (December 28, 2026): 685 keys recomputed, 18 exact ties, each with its member already.

From "**`last-digit:1` is never set on a vector.**", after "**A vector key with no `answerForm` gets no sentence on a near miss or a sign slip, and that stands**":

> (Derek, December 28, 2026)

###### The value of $g$

From "**A print the source worked with 9.81 is not a correction**":

> Three prints fit 9.81: Section 7.4's Problems 75 (c), 49.7 kN, and 77 (b), 6.28 kW, and the Chapter 7 Review's Problem 99 (b), −1.89 kJ (9.80 gives 49.6, 6.27, and −1.88). They are differences of figures and so no errata, and each rounds to its two-figure key, so the footer's figures clause covers it.

*(That each print rounds to its two-figure key stands again beside the one instance kept.)*

##### Interactive boxes and simulations

From the opening paragraph:

> Each was followed on December 23, 2026: 46 land.

##### Knowledge Checks

From "**A usable example**", "**Its data are in its question's words.**", "So is an arrangement":

> , and the blind solver said so

From the same bullet, "the meaning of a datum that only the Strategy or the Solution gives":

> ; Section 6.4's motorboat, whose 4.0 m/s is the initial speed only in its Solution.

##### The Chapter Review page

From "**A key equation the source stacks.**", after "`$\begin{aligned} … \end{aligned}$`":

> (Chapter 9)

From the same bullet, after "A source column that is empty":

> (Chapter 7)

#### Part C: text moved to history, verbatim


##### The gates, **Lints.**, "`tools/lint/physics-page-keys.mjs` reads a page whole …"

 A scalar key of five or more digits
  written plain is refused (`plainLongKey`).


##### The gates, **Lints.**, "No rubric clause opens, in mid-sentence, on "to" and a verb"

 (Derek, December 27, 2026: 24 in
  Physics and 280 elsewhere, most of them clear from the model answer beside
  them)


##### The gates, **Lints.**

- **The vector typing line** is held on every numbered section, Chapter Review
  page, and Knowledge Check of the book: once, word for word, directly above
  the page's first vector item (`vector-typing-line`,
  `tools/lint/physics-review.mjs`).


##### The gates, **Source gates.**, "`verify:source-keys` holds a Physics key to its source answer"

 A key at other figures than the print is counted, not refused, and
  the footer's significant-figures clause is required where there is one and
  refused where there is none (`figureDifferences` in `tools/lib/books.mjs`).


##### The gates, **Source gates.**, "`verify:source-coverage` holds a section page …"

 (31 section-level units)


##### The gates, **Source gates.**, "What `kc sources` holds on a check"

 since block 2


##### The gates, **Source gates.**, "A number times a vector is `form` under `sig-figs`"

 was `correct`


##### The gates, **Source gates.**, "A subscripted letter typed without its subscript is `form`"

 (20 fill-ins of five books when it was written)


##### The gates, **The Chapter Review page.**, "`verify:source-tables` holds ` Key equations` …"

 A disclosed correction goes in `KEY_EQUATION_NOTES`.


##### The gates, **Tools.**

- **One link register per book**, written only from that book's own root
  (`check-external-links.mjs` refuses any other pair).


##### What the readiness scan found, "A function of time."

 A survey of the keyed answers found 32
  exercises that ask for a function (20 of time, 5 of a place, 8 waves; one is
  in two groups).


##### What the readiness scan found

- **23 keyed exercises say "the preceding problem"**, which is unkeyed and
  omitted; the stem restates it (`docs/briefs/physics/author.md`, "an exercise
  that leans on an omitted one").


##### Decided from the open list

Derek decided these eight on December 28, 2026, each as it was recommended.


##### Decided from the open list, "Knowledge Check 2 asks Section 8.1's spring example, part (a) …"

; the sweep read
  it and agreed. **Decided: keep it**, and


##### Decided from the open list, "Section 5.4's Problem 41 carries an added sentence"

, and the keys
  are no longer called corrections. **Decided: keep it.**


##### Decided from the open list (the entry whole; its rule now stands in "The gates", **Source gates.**)

- **A minus sign in front of one bracketed vector is read as distributed**:
  `-(5.0i+3.0j)` is `correct` against `\langle -5.0,-3.0\rangle`, where a test
  written in the pilot held it to `form`. **Decided: keep it**, since the
  book itself writes a balancing force that way.


##### Decided from the open list (the entry whole)

- **The hurricane photograph of Section 5.6 carries, in the source, the credit of
  Section 5.5's photograph of a runner.** The true credit was not established.
  **Decided: keep the source's credit line as printed**, with the erratum
  logged (6435), until OpenStax answers.

*(Restored: the entry stands in both places, without its "Decided".)*

- **`40%` typed where the closing asks for a fraction as a decimal** is told
  "That value is right — now write it as a decimal." One Chemistry item, Section
  21.3's with the key 0.97, moves with it. **Decided: keep it.**

- **The lint for a hint that prints another text item's key runs on Chemistry
  too.** It found six hints there (Section 6.5, three; Section 20.2, two;
  Section 21.1, one); each was reworded, and the lint went on for Chemistry
  with the `answerDisplay` rule beside it, which found none
  (`docs/history/chemistry.md`).

- **The mathematics books' 179 plain keys of five or more digits stay plain,
  and `plainLongKey` does not read those books.** Derek asked for the keys of
  the other books to be converted (December 27, 2026); Chemistry's 4 were, and
  the lint is on there. The 179 were read first and are not measured values:
  a sum (`40375`), a count of arrangements (`1816214400`), an amount of money
  (`22332.96`), and 24 whose stem asks for the plain form ("Write the answer
  in decimal form", "Write as a whole number using digits", "Round 391,794 to
  the nearest hundred"), where a key in powers of ten shows the learner the
  form the stem asked them to leave. **Decided: leave them**; if Derek
  later wants the measured ones among them converted (about 15 in the Calculus
  volumes' physical applications), that is a re-review run of those sections.


##### Decided from the open list, "The knee X-ray of Section 6.2 shows a legible patient name"

Decided: leave


##### Decided from the open list (two entries whole; their rules now stand in "Knowledge Checks", "A usable example", and in "The value of $g$")

- **Knowledge Check 2 asks Section 8.1's spring example, part (a), though a
  Check Your Understanding of that page keys 23 cm and the stem prints
  "23 cm".** "A usable example" bars an example where an item of the block
  "keys a number the stem prints". That item starts from other data (22.0 cm
  and 0.0800 J), asks a length where this asks an energy, and reaches 23 only
  by rounding 22.83, so neither answer is read off the other; the sweep read
  it and agreed. **Decided: keep it**, and read the rule as barring a
  number that a learner could carry from one item to the other.
- **Section 5.4's Problem 41 carries an added sentence**, "Take the acceleration
  due to gravity on the Moon to be 1.62 m/s²." The stem prints no value and
  cannot be answered without one; the footer names the sentence, and the keys
  are no longer called corrections. **Decided: keep it.**

#### Text moved to history by the consolidation of part D (verbatim)


###### Text removed from docs/briefs/physics/run.md, verbatim

- From the opening, third paragraph:

  ```
  The kit descends from Chemistry's (`docs/briefs/chemistry/`), with two
  readings moved: the VALUES reading comes before the run facts, and the
  checker solves from a masked page the parent hands it.
  ```

- From §1, step 5, "**The tool, not the parity of the number, says what is keyed**":

  ```
  3.23, 12.21, and 12.67
     break the odd pattern, and Chapter 9's keys turn even from printed 83.
  ```

- From §1, step 7, after "whose unrounded value ends in an exact 5 at the key's last figure":

  ```
  each gets its
     `accept` in the run facts, also where both rules of rounding agree:
  ```

- From §2, "**Rulings round 1**", on the copy of the claim-pass brief:

  ```
  (its two examples are Section 2.1's: cut them from the scratchpad
    copy if a run reads that section again)
  ```

- From §2, "**An amendment to a decision is written into the run facts in the same hour**":

  ```
  , **which is struck from the list in
    the same edit**
  ```

- From §2, "**A fix-check's proposals come as OLD and NEW text, each OLD found once**":

  ```
  (two footers took the same clause
    twice)
  ```

- From "Before a ruling is sent", "**A ruling that gives a whole line to put in place of another is compared by script**":

  ```
  (9.7's Key term: the block given was a
    copy of another paragraph.)
  ```

- From "Before a ruling is sent", "**Where a datum is replaced, the source's result is worked from the source's own datum as well**":

  ```
  (9.6's 4.64 × 10⁶ m follows neither from the printed distance nor from
    Appendix D's)
  ```

- From "Before a ruling is sent", "**A Source note that says "does not follow from the stem's data" is tested…**":

  ```
  from rounded intermediate results, from the other readings of the stem, and
    with the section's own formula
  ```

- From §3, "**The landing**":

  ```
  Chapter 8, which has no Challenge
    Problems, ends "and its Additional Problems." (lint), and its page has no such
    heading.
  ```

- From §5, step 4, "**Links.**":

  ```
  (the first run creates it)
  ```

- From the last section, whole:

  ```
  ## What a run cost

  The runs are recorded in `docs/history/physics.md`.
  ```


###### Text removed from docs/briefs/physics/kc-run.md, verbatim

- From the opening:

  ```
  It descends from `docs/briefs/chemistry/kc-run.md`.
  ```

- From the opening, after "`docs/briefs/anatomy-physiology/kc-run.md` §0":

  ```
  — what nineteen life-sciences
  check runs measured —
  ```

- From §0:

  ```
  - **The Chapter Review pages are pages of the block.** They have no group on
    the check, and they are grepped for echoes, read by the sweep, and masked
    for the solver like any section.
  ```

- From §4, step 7:

  ```
  No memory file for the run.
  ```

- From §5, "What the runs measured", from its first line to "`docs/briefs/chemistry/kc-run.md` §5 binds" (the rules kept from it stand there without their figures; the sentence on the drafter's trial stems, the rule that a closing the parent rules is linted before the wave, and that the sweeps and not the checkers find a fact printed outside a page's body were restored, and stand in both places):

  ```
  **Block 1, chapters 1–4 (`docs/history/physics.md`, "Knowledge Check 1").**

  - **The figures decided the examples.** 34 of 57 were usable: eleven print an
    answer at other figures than their data give, eight were corrected by their
    page in the part asked, and the rest fall to a drawing, a factor, an echo,
    or a shape no row takes. The drafter ran every trial stem through `kc
    sources` itself, which is where both parser limits of the block first
    showed.
  - **No reader disagreed with a key.** Every hard finding was a written item
    whose fact a page already prints outside its body: an objective heading, a
    description, a hint of a SIBLING section, two Practice stems of another
    chapter. The sweeps found all four; no checker did.
  - **A replacement of a replacement is a drop.** Both items the second checker
    failed were replacements: one kept its tell, one doubled an objective. Each
    of those two sections stands at two items.
  - **A closing the parent rules is linted before the wave** (`run.md` says
    so).
  - **A stem bent to a gate is found late.** Rule the trial stems' wording, not
    only their verdicts.
  - **A cloze's synonym surfaces at the solve**: "placekeepers" was added to
    `accept` afterward and its record carried.

  **Block 2, chapters 5–8 (`docs/history/physics.md`, "Knowledge Check 2").**

  - **Drawings and figures decided the examples again, and the solve took two
    more.** 18 of 57 were ruled usable and 16 stand on the page. The blind
    solver, working each fill-in from its stem before it opened a page, flagged
    two stems that every earlier reader had passed: an arrangement only the
    drawing shows (6.1's hanging block) and a datum only the Solution names
    (6.4's initial speed). Both tests are now in "A usable example". **The
    drafter tests each example's stem as a reader with no figure and no
    Solution would.**
  - **Seven sections of twenty carry written items only**, and ten stand at
    two items. Every cut after the wave was a written item or a replacement.
  - **A replacement of a replacement is a drop, here too**: two of the three
    the second checker failed were replacements or rewrites (5.5, 8.4), and
    7.4's auto-graded item was written three times before one passed.
  - **A cross-chapter twin is found only by a sweep or by the parent's read**:
    7.3's choice on negative net work and 8.1's football self-check. The
    chapter checkers saw one block each.
  - **The probe found the gate blind to two whole shapes**: every wrong
    symbolic key and every wrong option of a worked-example choice was
    confirmed. It also found the live grader taking a stem's own data,
    unmultiplied, for a vector key.
  - **A footer written before the wave is read against the items after it**: it
    named a kind of item the page did not have and left out one it did.
  - **A self-check with one clause needs a one-sentence model answer** (lint):
    cut the answer, or keep a second clause that the stem asks for.
  - **Costs**: footer readers 171–260 thousand tokens each; the drafter 93;
    probe and gate rounds 296 and 269; four authors 222–290 with up to two
    rounds of fixes; four checkers 199–262; sweeps 272 and 344; the second
    checker 281; the solvers 97 and 46.
  ```


###### Text removed from docs/briefs/physics/run-facts-template.md, verbatim

- From "Facts":

  ```
  - Practice floor: at least 2 exercises per objective group and 5 per
    section, each group with at least one auto-graded item (`physics.md`, "The
    practice floor and fillers").
  ```

- From "Parent decisions", 3:

  ```
  ; a sentence
     added to a stem has been through `npm run ruling:try`
  ```

#### Part E — text moved to history, verbatim

Every passage below is copied from the file as it stood before this consolidation; "…" marks the words around it that stayed.

##### `docs/briefs/physics/author.md`

**§3a, 7, "A problem that says “the preceding problem”"**
> … a condition included (the skier's slope without friction, Chapter 8).

*(The sentence now ends "a condition included ("without friction")".)*

**§4, "`selfcheck`" (the split of a one-value answer)**
> (`chemistry.md`, "Selfchecks"; 9.6's CYU 9.11)

**§4, "`selfcheck`", "Before you write the rubric, read the source's answer against every question of the stem"**
> (the three of 9.3's CYU 9.3 to 9.5)

##### `docs/briefs/physics/checker.md`

**§5, first bullet (the source's own exercises overlap)**
> (Sections 2.1 and 2.2 both send a trapper to the lake)

##### `docs/briefs/physics/claim-pass.md`

**"Do the physics", "A statement that a rate, a momentum, or an energy is constant, conserved, or the same is given its frame and its system before it stands"**
> : 9.7's rocket has a constant force on it, but seen from Earth its momentum does not change at a constant rate.

**"Re-derive every worked example", "Each term of a printed sum is held against the list or the figure it comes from"**
> : 9.6's sum for a salt crystal gave one ion the coordinate of another.

**"Numbers of the real world", "All the data of one product come from that product's own page"**
> (9.2's phone)

##### `docs/briefs/physics/fix-check.md`

**4, "Read a note that speaks of an example, one inside a model answer too, beside every part of that example"**
> : 9.7's note on CYU 9.14 said what a symbol stands for "in the equations of this example", which held in part (a) and not in part (b).

##### Superseded (the gate has read the section page since these were written)

**`docs/briefs/physics/kc-prompts/author.md`, "Verify", `knowledge-check.mjs sources`**
> The gate reads the CNXML, so it does not know what the section page corrected.

**`docs/briefs/physics/kc-prompts/checker.md`, "Method — a worked-example item", 1**
> `kc sources` reads the CNXML alone and does not see this.

**`docs/briefs/physics/kc-prompts/checker.md`, "Method — a worked-example item", 5, "A choice"**
> (no gate reads its options)

*(Restored in a corrected form: the gate reads some choices and not others.)*


**`docs/briefs/physics/kc-prompts/author.md`, "The form of a worked-example item", the vector typing line (it said the run facts name one chapter; the lint wants the line on every scratch page with a vector item)**
> **The typing line** — `physics.md`, "Answer shapes", has its words — is copied word for word and stands once on the whole check, directly above its first vector item: the run facts say which chapter writes it, and a lint holds it on a scratch page: once, directly above the page's first vector item.

**The same file, "Read first", 5**
> ; whether you write the vector typing line.

</details>

### Lints proposed, not written

- A bare `KE` or `PE` in brackets, `(KE)`, in math is refused (the rest of
  this proposal, `\text{KE}` and `\mathrm{KE}` outside a subscript, was
  written the same day: below).
- In displayed math, `\mu_k`, `\mu_s`, `f_k`, `f_s`, and a capital K or S as a
  subscript of μ or f are refused; an `answer` or `accept` is not read.
- A `hint` with “conservation of” and no “the” before it is refused.
- A math span of one letter followed directly by a parenthesis of one number
  and its unit, `$x$(1.0 s)`, is refused; two or more numbers with a comma are
  a point and pass.
- “He”, “she”, “his”, “her”, “him”, and “hers” in a `mediafigure`’s `alt` or
  `longdesc` are refused.
- `verify:source-keys` works the arithmetic a source solution prints, as `kc
  sources` does on a check, and lists a key at an exact tie whose `accept`
  lacks the other rounding.
- `ruling:try` lists each key and `accept` of the page found in the fragment’s
  added sentences and Source notes, a bare 0 to 4, “yes”, and “no” left out.
- `ruling:try --replace` prints a word diff of the replaced span and the
  fragment.
- `verify-source-coverage --verbose` lists, for each item matched to a
  lettered part, every sentence of the exercise’s lead-in and closing that its
  stem does not print; a list to read, never a failure.
- “Physics 1” in the words of the footer’s attribution link, or before
  `Changes:`, is refused.
- A script prints each “always positive” and “never negative” of a page with
  its line.
- `kc sources` prints a line for a multiple choice whose question matches a
  worked example loosely, where it now passes over the item without a word (a
  second reader’s).

Of block 1’s twenty proposals, nineteen are still unwritten (grep of `tools/`,
December 28, 2026). One is written in part: `kc leaks` lists a two-figure key
found in another item, but only a key in powers of ten (`findLeaks`,
`tools/source/knowledge-check.mjs`), so the by-eye reading of the others
stays. None is written whole.

### Applied the same day: Section 9.4's kinetic energies are $K$

The second reader of part A found Section 9.4 printing the car crash's kinetic
energies as $\text{KE}_\text{i}$ and $\text{KE}_\text{f}$ in two displays of a
worked example, as the source does there and nowhere else, against
`physics.md`, “A kinetic energy is $K$”; the lint read only a bare `KE`. The
two displays are now $K_\text{i}$ and $K_\text{f}$, and the footer's clause
“and their symbol KE set upright” is “and those kinetic energies written $K$
where the source prints KE”. `twoLetterEnergyHits` (`tools/lint/physics-ch09.mjs`)
also refuses `\text{KE}`, `\text{PE}`, `\mathrm{KE}`, and `\mathrm{PE}` outside
a subscript, an error on Physics, with no other hit on the book's 78 pages; the
playbook's tag says what it holds. No graded item changed and no ledger record
was re-hashed (the `ledger:carry` snapshots before and after are identical).
`verify-section` passes on the page.

### For Derek

- **The Chapter 6 Review’s table of key equations prints $f_k = \mu_kN$ with
  italic subscripts, as the source does, under a row with upright ones
  ($f_\text{s} \leq \mu_\text{s}N$) and above problems that print
  $\mu_\text{k}$.** “Friction’s subscript is upright and lower case on every
  page” says to change it; “A key equation stands as the source prints it” can
  be read as saying to keep it. **Recommendation: set it upright, $f_\text{k}
  = \mu_\text{k}N$, with a footer clause, and add no exception to the friction
  rule: the second rule is about what an equation says, not the face of a
  subscript, and the table gate passes the upright form (tried). The drag
  force’s $F_D$ in the same table, upright on Section 6.4’s page, goes with
  it.**

### What the two consolidations cost and saved

Derek asked, with this run, whether the consolidation still earns its place.
Measured from the transcripts of both sessions (the `usage` of every assistant
turn, summed per agent) and from the seven section authors of Chapter 9.

| | Block 1 (December 27) | Block 2 (this run) |
|---|---|---|
| Words before and after, all 17 documents | 49,276 to 44,357 (−10.0%) | 49,645 to 48,380 (−2.5%) |
| `physics.md` | 18,913 to 15,501 | 18,909 to 18,254 |
| Ledger rows | about 250 | 93 |
| Agents (Opus) | 5 rewriters, 5 second readers, 2 to apply | 5 rewriters, 5 second readers, 1 to apply |
| Tokens read from cache / written / output | 23.9 M / 2.4 M / 0.31 M | 17.9 M / 2.0 M / 0.26 M |
| Rules, clauses, or reasons the second readers restored | 7, and 2 meanings changed | 6, and 1 ruling widened into a rule (the Moon's 1.62) |
| Gate tags that claimed more than the gate | 13 | 6 |
| Lints proposed / written since | 20 / none whole | 12 / — |

- **The playbook grew back in three chapters.** Block 1 took 3,412 words out
  of `physics.md`; Chapters 7, 8, and 9, Knowledge Check 2, and the decisions
  put 3,408 in. What came in was rules: this run found about 40 rows of
  provenance and second instances in all 17 documents, and part B of the
  playbook (7,026 words) gave up 10.
- **The saving in reading is small beside what an agent reads.** A Chapter 9
  section author loaded about 240 thousand tokens and peaked at 340 thousand.
  The fixed reading was about 108 thousand: `physics.md` 38.5, the run facts
  26.6, the sections of `chemistry.md` 19.9, the brief 16.9, and
  `chemistry-inherited.md` 5.6. This run's cuts take about 1.5 thousand tokens
  off that (1.4%); block 1's took about 8 thousand. Over a chapter's 600 or so
  Opus turns that carry the playbook, that is under 1 M tokens saved a chapter
  for 18 M spent now, and about 4.5 M a chapter for 24 M spent then, until the
  words came back.
- **The cuts are not safe without the second reader.** In both runs about one
  ledger row in fifteen lost or changed something an agent acts on.
- **What the run did find is drift, not length**: tags that overstate a gate,
  three prompt sentences the code had overtaken, a Knowledge Check prompt that
  contradicted its lint, two pages against a rule, and a lint that could not
  see `\text{KE}`.
- **Whether a shorter playbook is obeyed better cannot be read from the
  record**: the checkers' and claim passes' counts move more from chapter to
  chapter than across the consolidation.

### For Derek: what replaces it

**Recommendation: stop consolidating the whole set at each block's end for
Physics, and do these four things instead, in this order.** The rule in
`docs/briefs/consolidate.md` is Derek's and is unchanged until he says.

1. **Reading lists per reader, as Chemistry has
   (`tools/source/chemistry-shapes.mjs`).** A section author reads the whole
   of `physics.md`; about 5,600 of its 18,254 words are for another reader or
   another form ("The Chapter Review page", "Knowledge Checks", "The gates",
   the two sections on drawings, the source and scan facts), and the rows of
   "Answer shapes" a section does not key are more. Listed on demand by a
   tested tool, that is about 11 thousand tokens off every author and checker
   with no sentence cut, seven times this run's saving; a run-facts file cut
   per section would take a further share of its 26.6 thousand.
2. **A session that writes the proposed lints**: 31 stand unwritten (19 of
   block 1's and this run's 12). Each turns a rule into one line and holds it,
   which is the only cut that also raises the pages' correctness.
3. **Two tests in place of the readers' commonest findings**: every
   "(lint: …)" or "(gate: …)" tag names a check that exists (19 of the two
   runs' findings were tags), and the test that refuses dates, chapter tags,
   and names reads `physics.md`, `run.md`, and the other nine Physics briefs
   (proposed at block 1), so provenance does not enter.
4. **At a block's end, one reader per changed document reads only the text
   added since the last record against the gates' code**, for drift: a few
   hundred thousand tokens in place of 20 M.

### Verified

`npm test` green after every change of the run (17,683 tests, 17,681 pass,
none fail, 2 todo); `verify-section` passes on Section 9.4; every Physics
document is recorded in `data/corpus-words.json`, `physics.md` at 18,381 words
with the two open questions.

### The next run

Chapter 10, Fixed-Axis Rotation. Block 3 is Chapters 9 to 11, and its
Knowledge Check follows Chapter 11.

## The consolidation replaced: reading lists, the proposed checks written, two tests, and the drift reading (December 28, 2026)

Derek took the recommendation of the entry above ("For Derek: what replaces
it") and both open questions as recommended, the same day. Six Opus agents,
one Sonnet agent, and two Fable solvers worked under the parent.

### Decided

- **The Chapter 6 Review's table** prints $f_\text{k} = \mu_\text{k}N$ and
  $F_\text{D}$, upright, with a footer clause; `verify:source-tables` passes
  it. `physics.md`, "The Chapter Review page", says it in one sentence: the
  face of a subscript in a row is the page's.
- **A block no longer ends with a consolidation of the whole set.**
  `docs/briefs/consolidate.md` has a new section, "At a block's end", with the
  four steps, and "Consolidating a whole document" now opens "only when Derek
  asks". The Physics and Chemistry recipes, `AGENTS.md`, the core playbook,
  and the word count's notes point to it.

### 1. Reading lists

`tools/source/physics-reading.mjs` names who reads each section of
`physics.md`. With no argument it prints every section, its words, and its
reader; with a chapter it prints, per page, the sections that page opens on
demand, for the run facts. Five tests hold the map, the two new readers in
`data/corpus-words.json`, and the briefs together, and refuse a renamed
heading.

| | Sections | Words |
|---|---|---|
| Read whole | every other section | 14,861 |
| On demand | "Answers measured on a drawing", "Answers that are a drawing", "The Chapter Review page", "The Chapter Review page's gates" | 1,676 |
| Another reader's | "What the scan found", "Knowledge Checks", "Tools", "Owed, and when", "What the readiness scan found" | 1,747 |

- **The saving is 3,423 words for a section with neither form, about 7
  thousand tokens, not the 11 thousand estimated.** "Lints" and "Source gates"
  (1,826 words) were in the estimate and stay in every author's reading: they
  hold rulings an author writes against (a number times a vector, a
  subscripted letter typed without its subscript, the rubric clauses).
- The five bold labels of "The gates" became `###` headings so that a reader
  list can name them; the review's is "The Chapter Review page's gates". No
  sentence was cut or moved.
- The triggers read the keyed stems and answers and the worked examples of the
  pinned CNXML. On the finished chapters: 2.1 opens the construction section,
  3.3 and 4.5 the drawing section, 2.4 and 9.1 neither.
- **What the count showed**: a section author reads 45,725 words before the
  run facts, and 22,421 of them are the sections of `chemistry.md` the brief
  names. That is now the first open question.

### 2. The proposed checks, written

All 31 of the two lists above ("Lints proposed, not written") are written,
each with a test and each sabotaged once where it fails.

- **Eleven page lints of block 1** (`tools/lint/physics-forms.mjs`), errors on
  Physics. Ten had no hit. One had one: the Chapter 2 Review's self-check on
  the parallelepiped, whose bracket now stands in its own braces. The lint on
  a unit beside a unit vector is narrower than proposed: as worded it refused
  three sound stems with `(5 N/m)y î`. `last-digit:1` on a vector contradicts
  nothing: the playbook's table shows what the grader would do, and its rule
  says the allowance is never set.
- **Seven of block 2** (`tools/lint/physics-forms-b.mjs`; `(KE)` in
  `twoLetterEnergyHits`; the list `npm run claims:signs -- <page>`). Only the
  pronoun lint had hits: 21 alts and long descriptions of 18 figures on 11
  pages. The agent reworded them without opening the images, so a second Opus
  agent opened all 18: every replacement is true of its picture and names one
  person. The friction lint reads inline math too, and `$x$(0)` is refused
  without a unit.
- **Seven source gates** (`tools/verify/source-boxes.mjs`,
  `source-readings.mjs`, `correctedAcceptFault`). Three are errors with no hit:
  a corrected key's `accept`, an example's part titles (134 examples), and the
  titled boxes (33). Four are lists under `--verbose`: $g$ unsaid (1 row,
  right as it stands), `accept` members the module does not print (26 items),
  ties (1 row, the Chapter 3 Review's 103.7, left), and lead-in sentences no
  lettered item prints (13 rows).
- **Six tool checks**: `tools/build/wide-displays.mjs` (92 of 915 displays
  wider than their box at 390 px, from the Markdown page or a built route);
  `kc leaks` lists a two-figure key found in another item (12 candidates on
  Knowledge Check 1, none on 2); `verify-section` and `ruling:try` fail where
  the replay check fails; `ruling:try` lists the keys its added words print
  and, with `--replace`, a word diff; `kc sources` prints a "NOT compared"
  line for a choice matched loosely (4 lines, 3 of them Chemistry's).
- **For Chemistry**: the corrected-key rule is its playbook's too, and 8 of
  196 corrected keys lack the source's print in `accept`: `03-molarity.md`,
  line 489 (0.4999, printed 0.5000); the lattice-structures page, lines 197
  (145, 144) and 329 (1.32, 1.33); the measurement-results page, line 344 (69,
  68); `03-reaction-stoichiometry.md`, line 420 (1.2, printed 1.25, a tie);
  the ideal gas law page, line 291 (349, 350); `04-equilibrium-calculations.md`,
  line 312 (0.07, 0.06); the relative-strengths page, line 1292 (0.050,
  0.049). Counted by the agent's script, not by the gate. Open, for Derek.

### 3. Two tests

- **Provenance.** The test that refuses a date, a chapter tag, and the name of
  who ruled now reads `physics.md` below its first heading and less "Source
  and authority", `run.md`, and the eight other chapter briefs
  (`tools/build/documentation.test.mjs`). None had a hit; a tag planted in
  `solve.md` failed it.
- **A tag names a check that exists.** `consolidate.md`, rule 3, now says that
  in the Physics documents a tag opens with its check's name in backticks, and
  the test refuses a tag with no name and a name that is nowhere in the code.
  Of the 71 tags, 9 opened with a backticked word. An agent read the code
  behind each: 24 hold their whole sentence and 47 now name the part they
  hold; none was removed. **Fourteen had claimed more than their check**, the
  kind of finding the consolidations' second readers made. Among them: "no
  other added sentence passes" after "Give the reason for your answer." (any
  closing demand passes; the test called the function without the setting
  Physics runs with); an italic `f` or `i` (the lint reads `f` only);
  `direction-options` (no compass pair, no toward and away); the sentence on
  $g$, tagged bare four times (an item that lacks it passes). Three had
  claimed less and are corrected too.
- **Found by that reading, and open**: "Decided", 2 calls `$mg = 98\
  \text{N}$` all math, and `symbolValueUnit` and `stemValueUnit` refuse it. No
  page writes it.
- Four tags name a whole dispatcher (`lintHugo` three times, `lintLeaks`
  once): those rules are inline and have no function of their own.

### 4. The drift reading

Written into `consolidate.md` as the block's last session: one fresh agent per
changed document reads only the text added since the last block's end,
against the gates' code. Its first run is at the end of block 3, after
Knowledge Check 3. The commit to diff from is this entry's.

### The ledger

Nine records were re-read. The self-check of the Chapter 2 Review changed by
its braces alone and was re-read by the parent. Eight fill-ins (seven of 6.2,
one of 7.1) depend on a figure whose alt lost a pronoun: two Fable solvers
solved them blind on masked pages, seven agreeing and one flagged as before
(6.2's 0.17, two figures by rule (e), the earlier ruling kept). Each record
carries its source note forward. 26,693 exercises, as before.

### What it cost

| Agent | Model | Cache read / written / output |
|---|---|---|
| Eleven page lints | Opus | 3.40 M / 0.23 M / 0.037 M |
| Seven block-2 checks | Opus | 2.25 M / 0.19 M / 0.035 M |
| Seven source gates | Opus | 9.70 M / 0.36 M / 0.069 M |
| Six tool checks | Opus | 9.23 M / 0.30 M / 0.066 M |
| The 71 tags | Opus | 5.60 M / 0.33 M / 0.043 M |

About 30 M read from cache by those five, more than either consolidation,
once: it bought 31 checks and 71 named tags, where the consolidations bought
1,265 and 4,919 words. The agent that placed the new tags (Sonnet), the one
that opened the images (Opus), and the two solvers were small beside them and
were not summed.

### Documents

Words before and after: `physics.md` 18,381 to 19,006; `author.md` 5,297 to
5,404; `checker.md` 4,400 to 4,585; `run.md` 4,072 to 4,124;
`consolidate.md` 1,182 to 1,673. Nothing was cut for room. The readers
"Physics section author" and "Physics section checker" are new in
`data/corpus-words.json`.

### For Derek

The five questions are in `physics.md`, "Open, for Derek", each with its
recommendation: the `$mg = 98\ \text{N}$` example; a page of what Physics
takes from Chemistry; one reader for each of the four unruled lists; the
eight Chemistry keys; and Chemistry's tags.

Two wordings an image reader noticed and nobody changed, neither from this
run: 6.1's long description of the scale figure has the arrowheads "meet at
the waist" where they meet a little below the belt, and the Chapter 9
landing's alt has the ball "just beyond the end of the wooden bat" where it is
just above it. A solver noticed that 7.1's stem "An 85.0-kg man who pushes a
crate …" has no main verb.

### Verified

`npm test` green at the end (17,738 tests, 17,736 pass, none fail, 2 todo;
the ledger at 26,693 records, the lint with no error); `verify-section`
passes on the Chapter 6 Review and on each page an agent edited. The browser
suite and the build were not run: no layout, script, or style changed.

### The next run

Chapter 10, Fixed-Axis Rotation, with the reading list from
`node tools/source/physics-reading.mjs 10`. Block 3 is Chapters 9 to 11; its
Knowledge Check follows Chapter 11, and the block's end follows that
(`consolidate.md`, "At a block's end").

## The five open questions closed: the inherited page, the four lists ruled, and Chemistry's corrected keys (December 28, 2026)

Derek took all five recommendations of the entry above the same day and asked
for anything else needed before Chapter 10. Nine Opus agents and two Fable
solvers worked under the parent.

### Decided

- **The lint on `$mg = 98\ \text{N}$` is kept and the example was wrong.**
  `physics.md`, "Decided", 2 now says a product of letters against a number and
  its unit is set as one symbol is, "$mg$ = 98 N".
- **What Physics takes from Chemistry is one page**,
  `docs/subjects/physics-inherited.md`, read in place of five sections of
  `chemistry.md`.
- **All four unruled lists are ruled**, one reader to a list.
- **The corrected-key gate is on for Chemistry.**
- **Chemistry's tags are left as they are**, and the tags of the new page are
  named.

### 1. The `mg = 98 N` example

The rule's new sentence is tagged `symbolValueUnit` and `stemValueUnit`;
`$\sin\theta = 0.5$` stands in the list of all-math forms in its place. The
comment in `tools/lint/chemistry-ch13.mjs` says the same. Four assertions were
added in `tools/lint/lints-leaks.test.mjs`.

### 2. The inherited page

Five sections of `chemistry.md` (22,421 words) became a page of 16,365 words.

| Ledger rows, 240 | |
|---|---|
| Kept whole | 123 |
| Kept, less a clause | 70 |
| Cut, chemistry only | 28 |
| Cut, `physics.md` rules it | 15 |
| Cut for both reasons | 4 |

A second reader made 22 findings: 9 lost rules or conditions, 6 trims that
changed a meaning or were false, 2 conflicts with `physics.md`, and 5 on
pointers and readability. 20 were applied and 2 needed no change. The nine
lost:

- `last-digit` for a value fetched from an appendix or another section's table.
- The first line of the Problem-Solving Strategy box, period inside the bold.
- The run-ins of a worked example.
- What the erratum says where the factor is a table's.
- Where the note on a misprint in a stem stands.
- A statement the calendar has overtaken.
- The crop command.
- The `direction` shape row.
- The approximation that fails its 5% test.

Three of the findings were rulings the parent made:

- A yes-or-no stem about one word of a pair keeps `yes` and `no`
  (`physics.md` had already decided it).
- A value fetched from a table the stem names is `last-digit:0`, whichever
  table (Recommended, open).
- Two routes one unit apart are `last-digit:0`, with the other value in
  `accept` (Recommended, open).

**Pointers.** Every pointer in `physics.md`, the briefs, and the kc-prompts
that named one of the five sections now names the page. What stays in
`chemistry.md` is the Shape rows, "Graph readings", and "Appendices".

**Readers.**

| Reader | Words before | Words after |
|---|---|---|
| Physics section author | 45,725 | 39,864 |
| Physics section checker | 45,761 | 39,908 |

**The saving is 5,861 words for an author, not the 11,000 a page half the size
would have given.** Most rules are general and keep their one chemical
instance, and no sentence was reworded shorter.

**Tags.** 85 were read against the code as it runs on Physics: 36 hold whole,
37 now name the part they hold, 2 were removed, and 10 were already right. Two
rules are held by no check on Physics: an omitted exercise's text is restated
verbatim in the item that repeats it, and every given datum of a linked example
is restated.

**Tests.** The page is in the tag test and the provenance test. A new test
holds its `Originals:` lines, its 149 bold openings verbatim in
`chemistry.md`, and both briefs. The two "answer graded" Source-note tests now
read Physics (50 notes). That widening found two corrected keys told only in
the footer, 5.6 Problem 57(b) and 2.2 Problem 37; both now have their Source
note, and the test has no exemption.

### 3. The four lists

- **Wide displays.** Of 92, 41 were broken into rows on ten pages and 51 stay.
  The tool now lists 53: the 51, and 2.3 L102 and 2.4 L301, broken but still a
  little wide. Two of the 41 are in self-check model answers of 1.3. The rule
  in "Stems, closings, and displays" gained three sentences: a row ending on a
  relation or operation sign or inside an open bracket is visibly cut and
  stays; a number cut between its digits, and a product in view whole with its
  result out of sight, read as complete; where one display of a worked example
  is broken, the others whose result is out of sight are broken too.
- **`accept` members the module does not print.** 26 items were read and 24
  stand. "dimensions" was removed from "units" (6.1); "Kr atoms" and "Cs
  atoms" were added (1.2). `acceptUnprinted` now folds a leading article, and
  the list has 24 rows, each ruled. "The practice floor and fillers" gained a
  sentence: a term the book teaches as a different thing is no synonym.
  `clozeNounHits` for each synonym was measured and not written, since it has
  false hits.
- **Lead-in sentences.** 13 rows were read; no learner lacks anything and no
  item was edited. Three footers now name the words a part leaves out (6.3,
  8.4, the Chapter 2 Review). `unprintedLead` was narrowed by two kinds; 11
  rows remain, each ruled, and it stays a list.
- **Knowledge Check 1's candidates.** 21 were read: no leak, no edit.
  `kc leaks` now searches a self-check's model answer, drops a two-figure pair
  whose units differ in dimension (and counts the dropped), and no longer reads
  `\times` as the word "times". Physics Check 1 lists 15 rows and Check 2 35,
  all ruled.

The model-answer search listed 42 new rows on finished books (Chemistry 6,
life sciences 36). All were read; 8 were leaks, closed by 7 model-answer edits
on four pages:

| Page and line | Old | New |
|---|---|---|
| Chemistry, Check 16–17, line 80 | "may be described by a single microstate" | "may be arranged in only one way" |
| Anatomy and Physiology, Check 1–4, line 689 | "the transmission of the action potential." | "the transmission of the signal." |
| Anatomy and Physiology, Check 12–17, line 148 | "the speed of propagation would be slower." | "the speed would be slower." |
| Anatomy and Physiology, Check 12–17, line 961 | "Altered testosterone levels" | "Altered hormone levels" |
| Biology, Check 4–10, line 439 | "During an endergonic chemical reaction" | "During a chemical reaction that requires energy" |
| Biology, Check 4–10, line 672 | "Photosynthesis absorbs light energy to build carbohydrates in chloroplasts, and aerobic cellular respiration releases energy by using oxygen to metabolize carbohydrates in the cytoplasm and mitochondria." | "Photosynthesis takes place in chloroplasts, and cellular respiration in the cytoplasm and mitochondria." |
| Biology, Check 4–10, line 725 | "continuously remove it using ATP." | "continuously remove it." |

### 4. Chemistry's corrected keys

`correctedAcceptFault` is on for Chemistry. Turning the call on would have
checked nothing there, since the Chemistry judge returned no source numbers; it
now does, and the function also reads `decimal-places` keys. The gate refused
8: seven of the script's eight (not 349 against 350, which is `form` as typed)
and 14.6 Buffers (5.219, printed 5.220). All eight gained the print in
`accept`:

| Page | Line | Key | `accept` added |
|---|---|---|---|
| 1.6, measurement results | 347 | 69 | 68 |
| 3.3, molarity | 492 | 0.4999 | 0.5000 |
| 4.3, reaction stoichiometry | 423 | 1.2 | 1.3 |
| 10.6, lattice structures | 200 | 145 | 144 |
| 10.6, lattice structures | 333 | 1.32 | 1.33 |
| 13.4, equilibrium calculations | 315 | 0.07 | 0.06 |
| 14.3, relative strengths | 1295 | 0.050 | 0.049 |
| 14.6, buffers | 375 | 5.219 | 5.220 |

In 4.3 the source prints 1.25, and `accept="1.3"` follows Chemistry's tie rule.
179 corrected fill-ins reach the check, not the 196 the script counted.
`chemistry.md`, "Numeric keys", names the gate.

### 5. Left from the last run

6.1's long description now reads "meet a little below the belt", the Chapter 9
landing's alt "just above the end of the wooden bat", and 7.1's stem "An
85.0-kg man pushes a crate": the source's stray "who" is dropped with a Source
note, and erratum 6580 is updated.

### The ledger

19 records were re-read after a carry of 2. Ten graded items were solved blind
by two fresh Fable solvers (2 Physics, 8 Chemistry), all agreeing with their
keys. One flag was adjudicated: 13.4's [H₂], where the key 0.07 stands, since a
difference keeps two decimal places. Nine self-checks were re-read by the
parent against their diffs. Each record carries its source note forward. 26,693
exercises, as before.

### What it cost

Subagent tokens in thousands, as the harness reported them; totals only this
time.

| Work | Tokens |
|---|---|
| Wide displays | 196 |
| `accept` members | 154 |
| Lead-ins | 127 |
| Knowledge Check leaks and the finished books' rows | 218 |
| Chemistry's keys | 183 |
| The inherited page's writer | 222 |
| Its second reader | 100 |
| Tags and tests | 288 |
| Three wordings | 96 |
| The two solvers | 94 and 55 |

### Documents

Words before and after, as `corpus:words` records them: `physics.md` 19,006 to
19,206; `chemistry.md` 45,919 to 47,095; `physics-inherited.md` new, 16,365;
`AGENTS.md` 6,061 to 6,079; `physics/author.md` 5,404 to 5,399; `checker.md`
4,585 to 4,588; `run.md` 4,124 to 4,139; `kc-run.md` 2,888 to 2,893;
`kc-prompts/author.md` 2,464 to 2,468; `kc-prompts/checker.md` 1,793 to 1,795;
`consistency.md` 514 to 519. `AGENTS.md` now says Physics has Chapters 1 to 9
and the Knowledge Checks of the first two blocks.

### For Derek

The first two are also in `physics.md`, "Open, for Derek".

- **A value fetched from a table the stem names:** `last-digit:0` whichever
  table. Recommended as written.
- **Two routes one unit apart:** `last-digit:0`, the other route in `accept`.
  Recommended as written.
- **4.3 of Chemistry** accepts 1.3 beside the key 1.2 (print 1.25).
  Recommended: keep, it is the tie rule as written.
- **Biology's Knowledge Check 4–10:** the stem at line 671 says cellular
  respiration releases CO₂ "as a byproduct", near the choice at line 290;
  listed and passed when the check was authored. Recommended: leave.
- **2.3's keys 10.2 and −1.3** carry `last-digit:1` though their data are
  printed (the writer of the page noticed; not re-read). Recommended: read both
  at Chapter 10's close-out against the rule Derek decides in the first item.
- **Two rules of the inherited page are held by no check on Physics.**
  Recommended: a source gate for a restated datum when a third case appears.

### Verified

`npm test` green at the end (17,750 tests, 17,748 pass, none fail, 2 todo; the
ledger at 26,693 records, the lint with no error); `verify-section` passes on
each page an agent edited, and both source gates end with no failure on
Physics 1 and on Chemistry. The site was built, and `wide-displays` read the
built routes of 1.3, 2.3, and 2.4 at 390 px: 1.3 lists none, and the 19 it
lists on 2.3 and 2.4 are rows the reader ruled as staying. The browser suite
was not run: no layout, script, or style changed.

### The next run

Chapter 10, Fixed-Axis Rotation, with the reading list from
`node tools/source/physics-reading.mjs 10`; authors and checkers read
`physics-inherited.md` in place of the five sections of `chemistry.md`. Block 3
is Chapters 9 to 11. Its Knowledge Check follows Chapter 11 and the drift
reading follows that, diffing from this entry's commit, with
`physics-inherited.md` among the documents read.

## The corpus review: the documents repaired, the reading delivered as files, and the run facts by page (December 29, 2026)

Done before Chapter 10, on the branch `corpus-review`, at Derek's request for
a review of every playbook, lint, and authoring document. The method, the
measurements, the experiment on Section 9.7, the gates, and the whole list
for Derek are in `docs/history/authoring-playbook.md`, "The corpus review
(December 29, 2026)". This entry is what changed for Physics.

### The documents

Five fixers took `physics.md` in two halves, the two inherited pages, the
briefs, and the recipes with the check prompts, each with a ledger of one row
per finding; five second readers, who had not seen the fixers' notes, read
the old text against the new. 112 findings were applied and 22 more from the
second readers. What was found was mostly a rule without its deciding
sentence, a tag that claimed more than its gate holds, a brief that sent no
reader to a rule it needs, and two documents that disagreed; 1,114 words of
provenance and superseded text went to this file (below).

The words of each document, before and after: `physics.md` 19,206 to 19,687;
`physics-inherited.md` 16,365 to 16,809; `chemistry-inherited.md` 2,374 to
2,497; `run.md` 4,139 to 4,653; `author.md` 5,399 to 5,774; `checker.md` 4,588
to 5,050; `claim-pass.md` 2,230 to 2,215; `consistency.md` 519 to 524;
`fix-check.md` 615 to 720; `render-reader.md` 1,190 to 1,212; `solve.md`
1,323 to 1,400; `kc-run.md` 2,893 to 3,237; `run-facts-template.md` 1,301 to
1,472; `kc-prompts/author.md` 2,468 to 2,514; `kc-prompts/checker.md`
1,795 to 1,838; `kc-prompts/second-checker.md` 617 to 645;
`kc-prompts/sweep.md` 845 to 868; and a new brief, `values.md`, of
766 words. They grew: the review added more that was missing than it
found to cut.

### Decided in scope, and applied

The fixers left 23 questions. Those that could be settled without moving a
bar were decided and applied by a sixth fixer (twenty items, two of them the
core's), with a second reader after it (six findings, applied); the rest are
on the list for Derek. What was applied:

- **The sentence on $g$** may be followed by "Give the reason for your
  answer." on a self-check and by one question on a multiple choice, and by
  nothing else (lint `gravitySentence`).
- **The build rules of the appendices** have a section of their own,
  "Appendices", under "The gates", which no section reader is sent to.
- **`sorted-times`** is a `sortbins` from four lettered times up.
- **An estimate's question says "order of magnitude"**, in its stem or its
  closing (lint `orderOfMagnitudeHits`); Section 1.5's two closings were
  reworded and both items solved again.
- **A numeric filler** on data of the author's own stands where a rule the
  module states settles it and no keyed exercise and no sentence serves the
  objective.
- **Two rules moved out of "Source gates"** to the sections an author reads
  ("Several questions in one stem", "The practice floor and fillers"), three
  grader verdicts to "A zero component is exact", and four bullets on how the
  lints were ruled to "Tools". "What `kc sources` holds on a check" moved to
  `kc-run.md`.
- **The third kind of `accept` member** moved to `docs/re-review/README.md`,
  "Accept lists"; a Chemistry shape row that `physics.md` does not name is
  used only after the parent rules; a sound level in decibels is a row of
  "Owed, and when", due before Chapter 17.
- **On a Knowledge Check the errata come first and the ledger second**, in
  both check recipes and the Chemistry check playbook.
- **The Chapter Review page** gets a checker and a rendered-page reader, as
  Chapter 9's did. Whether it gets a reader for claims and consistency too
  is Derek's.
- **Round 2's amendments are read by the fix check.** The values reading is
  one Author-kind agent for each two or three sections, on a brief of its
  own, `docs/briefs/physics/values.md`; the agent with the last section also
  reads the Chapter Review page's problems.
- **Two sessions in one tree** each verify and commit from a clean worktree
  (`AGENTS.md`), and `CLAUDE.md` sends an edit of any page already on the
  site to `docs/re-review/README.md`, whether or not its book is finished.

Applied at the end of the review, from the questions on the finished books:
**the completion audit** is step 12 of `run.md` §5, pointing to Chemistry's
procedure, so that Physics 1 does not end without one.

### The reading delivered as files

`node tools/source/physics-reading.mjs <chapter> --write $SP/reading
--run-facts $SP/run-facts.md` writes, for each page and for the author and
the checker each, numbered files that hold everything that reader is sent
to: the run facts' common part and the page's own block, then each rule
section, word for word. An agent reads each file with one call of the Read
tool. The tool refuses a block that rules a row keyed as a vector, a proof,
or a graph reading and does not list the rules for it, and it writes no file
until every block passes. After each wave, `npm run reader:measure --
<subagents folder> --reading $SP/reading` says from the transcripts whether
every file reached its agent whole; an agent short of one is told which.

**The run facts are by page.** What every page of the run shares stands
above the first `# PAGE` heading; each page then has a block with its reading
list, its module, its shape rows, and its decisions. An agent is handed the
common part and its own block and no other page's: of Chapter 9's facts
(15,626 words, read whole by every agent then) Section 9.7's reader gets
4,543.

**The briefs name the files.** `author.md` §1 and `checker.md` send their
reader to the reading files, say what the files may lack and when to read it
(the four sections of `physics.md` read on demand; `chemistry.md`'s shape
rows; a graph reading; a vector; an `apfigure`; a proof), and forbid reading
them through the shell. The checker still writes its answers from the masked
page before it opens any of them, since they open with the keys the parent
decided, and it opens neither the errata log nor the decisions file until
its defects are written.

On Section 9.7, authored again from Chapter 9's facts, the author's first
pass cost 19% less and its checker's 9% more, 8% less together, with every
file delivered whole; the table is in the core's entry.

### The gates

`gravitySentence` reads the order of the closing sentences; new are
`orderOfMagnitudeHits` and `selfcheckGreekHits` (a Greek letter outside math
in a self-check's question, hint, or model answer: none in 204 self-checks),
and `{,}` set outside math, which is on for every book and reads figure
specs too. A Knowledge Check's assembly keeps one vector typing line.
`verify-section` prints the count of graded items. Each new test was
sabotaged once and failed.

### For Derek

The list is in the core's entry, "For Derek": items 1 and 2 before Chapter
10 (six vector items that accept a sum left undone, with the
`whole-number-vector` row; one more reader on the Chapter Review page),
items 4 to 6 before Knowledge Check 3, and items 7 to 12.

### Text moved from the operative documents

<details>
<summary>Every passage, verbatim, by the document it stood in (headings set lower)</summary>

#### P1a — text cut from `docs/subjects/physics.md`, verbatim

##### `docs/subjects/physics.md`, "Answers measured on a drawing" (after the lint tag of "The form is …")

> This was set by simulating drawings, every length within 0.5 mm and every angle within 0.5°. Of the seven-leg construction's drawings 7 percent missed the distance and 4 percent the angle under `1`, and under `2` almost none; the angles and two-figure lengths of the shorter ones almost never missed `1`. A construction unlike these is simulated again before it is keyed.

(The two limits stay in the next sentence of the page, in place of "within those same limits". The last sentence is superseded: every construction is simulated.)

##### `docs/subjects/physics.md`, "The figures of a measured key" (after "**A vector key with no `answerForm` gets no sentence on a near miss or a sign slip, and that stands**")

> : the Chapter 9 Review's Problem 106, ball 1, whose components count two figures and one, answers `-1.4i-0.5j` with a bare "Not quite". The cure would be one fill-in per component, which costs the learner more than the sentence gives.

##### `docs/subjects/physics.md`, "The figures of a measured key" ("A worked example keeps the source's figures")

> **A worked example keeps the source's figures**: its numbers are transcription.

(Superseded wording: the page corrects a wrong result and carries digits, under "Worked examples and body claims".)

##### `docs/subjects/physics.md`, "Answer shapes", the `one-figure-percent` row

> , the one place this book says it,

(False: Sections 1.3, 1.5, and 2.3 name a figure count too.)

##### `docs/subjects/physics.md`, "Answer shapes", the `vector` item table, row `<-5.0,-3.1>`

> ; correct under `last-digit:1`, in either writing

(True of the grader, but that form is refused on a vector by the lint `vectorLastDigitHits`.)

#### P1b — text cut from `docs/subjects/physics.md`, verbatim

##### `docs/subjects/physics.md`, "Worked examples and body claims" (the bullet on a Source note about a model answer)

> This replaces `chemistry.md`'s place for it:

(The rest of the sentence stays: "Outside, a note about a model answer is read before the item is answered, or while its `followup` is still hidden.")

##### `docs/subjects/physics.md`, "The practice floor and fillers" (the bullet on a cloze's synonyms)

> A section with no keyed exercise (Section 1.7) is filled this way, one item per objective at least.

(Superseded: Section 1.7 has one keyed exercise, and the lint asks for two items per objective.)

##### `docs/subjects/physics.md`, "The gates", "Lints" (the specimen)

> and nineteen defects planted in it

(A stale count: the test plants 25.)

##### `docs/subjects/physics.md`, "The gates", "Lints" (the bullet on rubric clauses)

> A clause cut short or opened on "which" is `docs/authoring-playbook.md`'s, "Self-check".

(Superseded by the rule itself, now a bullet of its own.)

#### Text cut from the P2 documents, verbatim

##### `docs/subjects/chemistry-inherited.md`, "Text recall and self-checks"

which no repository tool parses, so nothing catches it

##### `docs/subjects/chemistry-inherited.md`, "Leaks and each thing once"

No lint holds this for Chemistry.

##### `docs/subjects/chemistry-inherited.md`, "Notation and shortcode params"

**`alt`, `longdesc`, and `===CHECKS===` render raw**

##### `docs/subjects/physics-inherited.md`, "Notation"

The lint passes 1000–2099 except before a unit, so a number in that band that is not a year is grouped by hand.

#### P3 — provenance and superseded text cut from the Physics briefs, verbatim

##### docs/briefs/physics/author.md, "4. The exercises — what bites"

(7.1: a note naming the paths on which friction changes, above "Can kinetic friction ever be a constant force for all paths?")

##### docs/briefs/physics/author.md, "5. Verify, then report" (superseded folder name)

`$SP/errataN/N.M.txt` (`N.review.txt` for the Chapter Review page; the folder is named `errataN` as written, the N not replaced, unless the run facts name another)

##### docs/briefs/physics/author.md, "4. The exercises — what bites" (superseded command)

`node tools/verify/probe-answer.mjs --page <your page> '[["<response>","<key>","<form or empty>"]]'`

##### docs/briefs/physics/checker.md, "2. Answer every graded item yourself, key covered" (superseded command)

`node tools/verify/probe-answer.mjs --page <page> '[["<response>","<key>","<form or empty>","","<accept or empty>",null,"<the item's question>"]]'` (JSON, each backslash doubled), always with `--page`. **The seventh member is the item's whole question**: without it a right answer typed with its unit (`-6t m/s`, `1s`) prints `incorrect` where the page says `unit`. The fifth is its `accept`, members separated by `;;`.

##### docs/briefs/physics/checker.md, "3. Source fidelity, against the raw CNXML" (superseded)

**Titled boxes** (no gate reads this)

##### docs/briefs/physics/claim-pass.md, opening (superseded)

: the reading of values made before the pages covers the keys, not these.

##### docs/briefs/physics/claim-pass.md, "Do the physics"

Section 2.1 gives the difference of two antiparallel vectors the magnitude |A − B|, which is true of their sum: with +3 and −2 the difference is 5. The sentence reads well, and only the numbers show it.

##### docs/briefs/physics/claim-pass.md, "Re-derive every worked example"

Section 2.1 draws an arrow at about 42° and labels it 35°, and an example that reads its answer off that drawing then misses the answer its data give.

##### docs/briefs/physics/claim-pass.md, "Numbers of the real world"

9.6 gives a salt crystal the bond length of a free NaCl molecule.

##### docs/briefs/physics/render-reader.md, "What to look for" (superseded command)

`node tools/verify/probe-answer.mjs --page <page> '[["<response>","<key>","<form or empty>","","<accept or empty>",null,"<the item's question>"]]'`

#### P4 — text cut from the operative documents, verbatim

##### docs/knowledge-check-playbook-chemistry.md, "Where the items come from", "A usable example"

> , and the rule costs little — 18 of the book's 289 worked examples do (one in chapter 5, five in chapter 16), counted from the CNXML's links and its "Appendix X"

> That count is not in the 18.

> , as Knowledge Check 1's glycine item keys 3.1's 0.3777

> — Knowledge Check 1's chlorine-35 item on 2.3's example and Knowledge Check 2's ozone item on 5.3's

> — Knowledge Check 4's carbon dioxide item on 9.2's example

##### docs/knowledge-check-playbook-chemistry.md, "Where the items come from", "A recall item is written from the module"

> and which the author, the checker, and the blind solver each typed

##### docs/knowledge-check-playbook-chemistry.md, "Which items a section gets"

> (four of block 1's seventeen)

> (block 1: six sections of seventeen)

##### docs/briefs/consolidate.md, "At a block's end"

> Two consolidations of the Physics set cost about 20 M tokens each, the second saved 1.4% of what a section author reads, and what both found was drift

##### docs/briefs/physics/run.md, head

> It is the one document the parent reads; the agents read the briefs beside it.

##### docs/briefs/physics/run.md, "4. The blind solve"

> (`model: "fable"`)

##### docs/briefs/physics/run-facts-template.md, "Parent decisions", line 7

> **Worked examples**: each number that does not reproduce, marked computed (corrected) or read from a drawing (kept, with a note).

##### docs/briefs/physics/kc-prompts/author.md, "The form of a worked-example item"

> "the example above" and any other referent is dropped with its datum restated inline.

##### docs/briefs/physics/kc-prompts/checker.md, "Method — a worked-example item", 2

> and every datum it leans on restated inline

</details>

## The corpus review: the decisions applied (December 29, 2026)

Derek decided every question of the entry above as recommended ("Continue,
and apply your reccomendations for the decisions for me"). The whole account,
the decisions that wait, and the new list for Derek are in
`docs/history/authoring-playbook.md`, "The corpus review: the decisions
applied (December 29, 2026)". This entry is what changed for Physics.

### The documents

One fixer (AP) took the eight decisions that reach `physics.md`, the recipes
and the check prompts; its ledger is below. Two second readers read the old
text against the new: seven findings, all applied.

- **"Knowledge Checks" of `physics.md` now holds its own rules** (P4-7): the
  "Content rules" and "Source and answer audit" of the Chemistry edition and
  the range rule of the life-sciences edition are written in, in Physics's
  terms, and the four check prompts lost their restatements of them (P4-6)
  and the two playbooks from their reading lists. `CLAUDE.md`'s Physics
  Knowledge Check row and `kc-run.md` send a run to that section; the
  Chemistry edition stays the parent's for "Placement" and "Verify". What was
  written in word for word, what was reconciled, and what was left out as
  not binding on this book is in the ledger.
- **One reader for claims and consistency on the Review and the landing**
  (P4-1), after the Review's checker.
- **"Open, for Derek" is empty** (P1b-8), and the two **Recommended** marks
  are gone from the table of measured keys.
- **A check item may not duplicate a section item's term, and a replacement
  is built on the parent's authorization** (L2-6, L2-7), stated as decided.
- **The second checker reads "Selfchecks" and opens the run facts only after
  it has answered** (C3-4); the author and the checker take three lessons of
  the Chemistry blocks (C3-3, L3-14).
- **A row `whole-number-vector`** (M2a-1): a vector whose components the
  stem's own numbers give exactly, at no one count of two figures or more,
  is one fill-in under `answerForm="decimal"`.

The second readers' seven findings, as applied:

1. The ban on a `textin` keyed to a name every chapter's stems print was a
   flat "never" that a landed item broke; it is "Avoid keying …" again.
2. "No lint reads this." was false for a `textin`: the sentence now names
   what `lintHugo` reads (a `textin`'s key or `accept` member, whole, in its
   stem) and what it does not (a root, a paraphrase, every multiple choice).
3. The replacement rule had come to cover worked-example items; it opens "A
   written item's replacement", and a worked-example item is replaced by
   another usable example of the section where there is one.
4. The `whole-number-vector` row also covered keys the `vector` row rules:
   it is limited to data of one figure, or components whose counts differ;
   components that all count the same two figures or more are the `vector`
   row's, and rule (d) says so from its side.
5. "`decimal` refuses a sum or a product left undone and a fraction" was not
   true of every product: the row says "but for a decimal number in front of
   the whole vector".
6. "the twelve names in "Answer shapes"" pointed at nothing; the row of
   "Owed, and when" names the thirteen names above the table of the book's
   "Exercises" and the rows of that table no keyed answer takes.
7. The tag of `vectorFormHits` claimed more than the lint holds: it now
   names what the lint passes over (a zero vector, a vector of magnitude 1,
   an item that closes "Enter the unit vector …").

The words of each document, before and after this phase:
`physics/author.md` 5,774 to 5,784; `physics/checker.md` 5,050 to 5,060; `physics/kc-prompts/author.md` 2,514 to 2,344; `physics/kc-prompts/checker.md` 1,838 to 1,717; `physics/kc-prompts/second-checker.md` 645 to 634; `physics/kc-prompts/sweep.md` 868 to 737; `physics/kc-run.md` 3,237 to 3,244; `physics/run.md` 4,653 to 4,705; `physics-inherited.md` 16,809 to 16,842; `physics.md` 19,687 to 22,424. Together 61,075 to 63,491 words.

### The pages

Six vector fill-ins take `answerForm="decimal"`: Section 2.3 (three),
Section 2.4, Section 6.1, and the Chapter 9 Review. With no form, a sum left
undone was graded correct. Probed on Section 6.1's third force, key
$\langle -7,2\rangle$, under `decimal`: `-7i+2j` and `0.5(-14i+4j)` are
`correct`; `-(7i-2j)`, `2(-3.5i+1j)`, `(-3-4)i+(-5+7)j`, and
`-(3i+5j)-(4i-7j)` are `form`. The ledger carried the six records and two
Chemistry ones as form changes (8 carried), with no item on the resolve
list from this book. `verify-section` passes on the four pages.

The replay gate reads 18 spans fewer on those four pages (Section 2.3 nine,
2.4 two, 6.1 two, the Chapter 9 Review five): a printed span that the new
form refuses is counted as refused by a form, not as replayed. The floor
moved with the rest of the review's count (`docs/history/authoring-playbook.md`,
"The replay floor, found at the close-out").

### The gates

- **`vectorFormHits`** (`tools/lint/physics-forms.mjs`): a vector of plain
  numbers with no form is an error, but for a zero vector, a vector of
  magnitude 1, and an item that closes "Enter the unit vector …". On `main`
  it finds the six items above (2.3 lines 296, 319, 419; 2.4 line 363; 6.1
  line 598; the Chapter 9 Review, line 185); on the branch, none. Sabotaged
  four ways.
- **`stem-prints-sibling-key` was ruled on for this book and did not run**:
  Physics runs only what `CH20_LINTS_ON` lists, and the lint was not in it.
  It runs now (a planted page: 0 hits with the old tools, 1 with the new);
  the book's 78 pages have 0 hits. It reads an option as a whole chemical
  token (the K of $K_\text{sp}$ is not K⁺, and a K after a number is the
  kelvin).
- **The footer check and the two note checks** written for the life-sciences
  pages are on for this book (`tools/lint/footer-choice-key.mjs`,
  `tools/lint/choice-note.mjs`): 162 multiple choices, 0 hits.
- **The search for a Solution that prints two counts of one particle before
  one name** covered University Physics Volume 1 (124 modules, 2,218
  examples and exercises): none has the wording.

### For Derek

The grader under `decimal` answers `form` to a negated bracket,
`-(7i-2j)`, which is `correct` with no form and under `sig-figs`, and
`correct` to a decimal number times the whole vector, `0.5(-14i+4j)`,
though a whole number in front, `2(-3.5i+1j)`, is `form`. `physics.md`
states both as they are. **Recommended:** leave the grader; a learner who
enters a negated bracket is told the form and enters it again, and the
second is a decimal a learner will seldom type. (Item 4 of the
new list in `docs/history/authoring-playbook.md`.)

### What each decision changed: the fixer's ledger

#### AP — ledger

PH = `docs/subjects/physics.md`; RUN, KC = `docs/briefs/physics/run.md`, `kc-run.md`; KP = `docs/briefs/physics/kc-prompts/`.

| decision | where (after the edit) | what changed | the check I ran, and what it printed |
|---|---|---|---|
| 1. P4 1 B | RUN:357-364 (§3) | One reader for claims and consistency on the Review and the landing, after the Review's checker; the sentence on the chapter's three readings now says they have run before the Review is written | Read. `claim-pass.md` and `consistency.md` are among the briefs §1 step 11 copies to `$SP` |
| 2. P1b 8 B | PH:1753; PH:650, 653 | Two bullets under "Open, for Derek" cut; "None." put before the section's own closing sentence; both **Recommended** marks gone from the table | `grep -n "Recommended" PH`: only the introduction's definition is left |
| 3. the numeric filler | PH:926-928 | The clause, as given | Section 3.3, line 235: the cart stands second in its group, under a cloze. Holds |
| 4. P4 7 A | PH:1160-1470, "Knowledge Checks" | The Chemistry edition's "Content rules" and "Source and answer audit" and the life-sciences range written in, in Physics's terms; no heading added (bold openings), so no reading-list request | documentation test and `corpus:words` name nothing for it. The map of rules is below |
| 4. P4 6 A | KP `author.md` 25, `checker.md` 29, `second-checker.md` 13, `sweep.md` 18 | Each restatement cut to the option's sentence; two playbooks out of all four "Read first" lists; the row of "Owed, and when" taken out | Each compared with "A usable example" first; what the section lacked is listed below |
| 4. L2 6 A, 7 A | PH, "A check item may not duplicate …", "A replacement is built …" | Both stated as decided | Read against `L2-derek.md` |
| 5. C3 4 A | KP `second-checker.md` 6 and 12 | "Selfchecks" added ("Added items", the text-recall rules, was there); `$SP/kc/run-facts.md` opened after every listed item is answered | `grep "^#" physics-inherited.md`: both headings stand. The ban on `$SP/parent-only/` and earlier reports is untouched |
| 6. C3 3 A, L3 14 B | KP `author.md` 45, 51, 52; `checker.md` 34, 36, 37 | `accept` read against the stem, and no option from a corrected sentence: both in PH, so the prompts point there. The two-option and list-what-to-say tells: author had both, checker's method 4 gains them. Author gains the stem-repeating rubric clause | Read |
| 7. the row | PH:1709 | Added as given | Read |
| 8. M2a 1 A | PH:219 (row), 641-644, 266-269, 272 | Row under `decimal` with its tag; the near-miss ruling covers `decimal`; two grader verdicts gained what `decimal` does | Probed on 2.3: key, `-4i-6j`, `-4.0,-6.0` correct; undone sum and fraction `form`; near miss, sign slip `incorrect`. The six pages hold `answerForm="decimal"`. `vectorFormHits` is in `tools/lint/physics-forms.mjs` |

##### Edits no decision named

| where | what | why |
|---|---|---|
| KC:4-7; KC §1 step 4; KC §4 step 7 | The Chemistry edition is the parent's alone ("Placement", "Verify"); the drafter is no longer sent to it; a rule for both books goes in both places | Consequence of decision 4: the recipe sent readers to the text the prompts dropped |
| KP `sweep.md` 6 | The sweep opens each section a test of "A usable example" names | It read "Knowledge Checks" alone, and is now told to run every test |
| KP `author.md` 18, 27; `checker.md` list numbers; `sweep.md` method 5 is now 3 | Pointers and numbers | The lists lost items; nothing cites the old numbers |

##### Decision 4: where each rule went

**Added to "A usable example" before the prompts' restatements were cut:** the example's own question gives the answer; gives or takes another item's answer, on any chapter's block, with the exception for a datum that only equals another item's answer (`checker.md` 6); the page searched for `Source note` and its footer read; each datum searched for on every page; a correction to another part excludes nothing (`sweep.md` 3); not merely the same method (`sweep.md` 4). From the Chemistry edition: a constant in the section's text; rules are not a table; the kelvin offset; the answer in the Solution's text; the things that are no correction; the reverse process; another form.

**Word for word, but for the changes named:** the stem ("whatever "Stems" adds …" became "the closing of its row"; the pointer clause sends to "A usable example"); the key (Appendix A and the molar-mass tool out, the `accept` of "The figures of a measured key" in); a choice or a name (names the gate's part); a general statement in a Solution; Source notes and errata ("recall item" became "written item", instances out); title words; option clauses; `accept` from another section; `selfcheck`; "Never a source"; "Spread by objective"; "may not duplicate" ("every section page" became "every page"); two items; the example is on the page by design; the audit (molar-mass clause out). From life sciences: a stem stands alone; a cloze blanks a term; the key's own word; the four cases; format tells; distractors; no item prints another's key. Their second instances are cut, and the statistics and the account of how the sweep is run (`kc-run.md` §2 has it).

**Reconciled, not copied:** "three or four" options beside `physics-inherited.md`'s two-option rule; "accept the overlap" in a thin module is held to the section's two items, since a third that leaks is not taken; "one of them auto-graded" is now "at least one of them".

**Left out, as not binding:** atomic masses, the periodic table, formula and equation keys, typing sentences for nuclides and hydrates, `data-differs`; the life-sciences count of three, `mediafigure`, and notation.

##### For the parent to know

Under `decimal` the grader answers `form` to `-(7i-2j)` against `\langle -7,2\rangle` (6.1's third force), which was `correct` with no form and is `correct` under `sig-figs`; and it answers `correct` to `0.5(-14i+4j)`, a product left undone, though `2(-3.5i+1j)` is `form`. PH:266-272 states both. If either is not wanted it is the grader's to change.

### Text moved from the operative documents

#### AP — text cut, verbatim

##### `docs/subjects/physics.md`, "Open, for Derek"

- **A value fetched from a table the stem names is `last-digit:0`, whichever
  table it is.** `chemistry.md` gives `1` to a conversion factor or a constant
  "whether or not the stem names the table"; this book's six finished keys
  whose stems name Appendix B, C, or D are `0`. **Recommended: `0` wherever
  the stem names the table, as "The figures of a measured key" now says.**
- **Two routes one unit apart.** `chemistry.md` keys them `last-digit:1`;
  this book keys every other one-unit case (a tie, a double rounding, the
  source's print) `last-digit:0` with the other value in `accept`, and had no
  sentence for two routes. **Recommended: `last-digit:0` with the other
  route's value in `accept`, as "The figures of a measured key" now says.**


##### `docs/subjects/physics.md`, "The figures of a measured key", the table

(**Recommended** for another section's table and an appendix, as the finished pages key them: 1.3, 7.4, 9.1)

(**Recommended**)

##### `docs/subjects/physics.md`, "Owed, and when"

| A statement, in "Knowledge Checks", of what binds from the Chemistry edition's check rules, so that the four check prompts drop that edition from their reading and their restated tests of "A usable example" with it | before Knowledge Check 3 |

##### `docs/subjects/physics.md`, "Knowledge Checks" (the introduction and the opening of "A usable example")

The checks are Chemistry's. `docs/knowledge-check-playbook-chemistry.md`
binds — placement, "Content rules", "Source and answer audit", Verify — read
with "physics" for "chemistry" and with what follows; a run follows
`docs/briefs/physics/kc-run.md`.

**A usable example**, where this book differs from Chemistry's test:

: Chemistry's
  "restated inline" does not bind here

##### `docs/briefs/physics/kc-prompts/author.md` — each line changed, as it stood

2. `docs/knowledge-check-playbook-chemistry.md` — **"Content rules"** (all of it) and **"Source and answer audit"**, read with "physics" for "chemistry". Pass over what is about atomic masses, the periodic table, formulas, and equations: this book has none of it. "Placement" and "Verify" are the parent's.

3. `docs/subjects/physics-inherited.md` — in "Exercises": **"Stems"**, **"Numeric keys"**, **"Added items"**, **"Selfchecks"**; then "Notation". Not "Hints": a check has none. In `docs/subjects/chemistry.md` only the rows under "Shape rows" that the run facts list.

4. `docs/knowledge-check-playbook-life-sciences.md` — in "Content rules", from the bullet **"A stem stands alone"** to **"No item may print another item's key on the same check"**. These bind every item you WRITE (a recall item, a selfcheck). Its quota, its "Exactly three items", and its "Author-written from the module" bullets are that shelf's, not yours; so are two bullets inside the range, on notation (yours is `physics-inherited.md`, "Notation") and on `mediafigure` (a check has no figure).

5. `$SP/kc/run-facts.md` — the parent's facts and rulings for this block: your sections' objectives; the usable examples, each with its shape row, its closing, and the part to ask; the examples NOT used and why; the errata and Source notes that touch your modules; the vector typing line.

6. `$SP/kc/examples.txt` — every worked example of the block: title, CNXML id, question, the end of its Solution.

2. `$SP/kc/ch__CH2__/ledger.md` — the source audit, per item, exactly as "Source and answer audit" lists it. For a worked-example item that includes your own computation, run with `python3 -c` and shown unrounded; each datum with its figure count and the count they give the answer; the shape row; and each test of `physics.md`, "A usable example".

- **Test each example against "A usable example" yourself**, though the run facts have ruled on it. In particular: every datum is in the question's WORDS, none in a drawing or a table; no constant or factor is needed that the question does not print; the figures its data give are the figures printed; the page corrected nothing in the part you ask and no `*Source note:*` is about it; the answer is not a number its own question prints; no Check Your Understanding, Practice item, or Chapter Review problem of ANY page of the block asks the same data for the same answer (grep the data); and it neither gives nor takes another item's answer, yours or another chapter's. One that fails is reported, not used.

- **A written item** (a recall `textin`, a select-the-term `multiplechoice`, a `sortbins`, a rubric'd `selfcheck`) is built on ONE module sentence, definition, or table, under `physics-inherited.md`, "Added items", and the life-sciences rules you read. A `textin` takes no math: a symbol there is italic.

- **A sentence a Source note corrects or qualifies is not used at all** — as key, distractor, or rubric clause; one an erratum disputes is not either.

- **Rubric clauses are copied from the model answer**, which is the module's own sentences; the stem asks for every clause the rubric grades and nothing else. **A self-check's stem asks the one question and never lists what to say**: a listing prints the rubric's outline.

- **Accept lists:** only another name or form the block's modules print for the same thing, or the key's own words spelled a way the grader does not fold. Never a regular plural, never an ordinary word, never a word the stem prints.

##### `docs/briefs/physics/kc-prompts/checker.md` — each line changed, as it stood

2. `docs/knowledge-check-playbook-chemistry.md` — "Content rules" and "Source and answer audit", read with "physics" for "chemistry", what is about atomic masses, formulas, and equations passed over.

3. `docs/subjects/physics-inherited.md` — in "Exercises": "Stems", "Numeric keys", "Added items", "Selfchecks"; "Notation". In `docs/subjects/chemistry.md` only the "Shape rows" the items take.

4. `docs/knowledge-check-playbook-life-sciences.md` — "Content rules" from "A stem stands alone" to "No item may print another item's key on the same check" (the bar for every WRITTEN item), without its bullets on notation (`physics-inherited.md`, "Notation", is the bar) and on `mediafigure` (a check has no figure).

5. The run facts — the parent's rulings on the examples, the errata and Source notes of your modules. An item that follows a ruling is not defective for it; a ruling you find false is a finding.

6. **"A usable example"**, each test in `physics.md` and in the playbook, for the part asked: every datum in the question's words; no table, constant, or factor it does not print; the part not corrected and not Source-noted (grep the page for `Source note`, and read its footer); **no Check Your Understanding, Practice item, or Chapter Review problem of any page of the block with the same data and the same answer** (grep the data); the key not a number the question prints; the answer not another item's datum, and no datum another item's answer, on this block or a sibling's (a datum that only equals the answer of an item with other data passes: `physics.md`, "A usable example", the spring).

2. Against the raw CNXML: ONE module sentence, definition, or table fixes the key, and no Source note or erratum qualifies it; every option is a term the item's OWN module prints; no second correct option; rubric clauses copied from the model answer, the model answer from the module's sentences; the stem asks everything the rubric grades and nothing else, and does not list what to say.

4. Tells: two distractors from one module clause; option names whose prefixes answer the stem; a key that is a word of its section title or a working word of the book's stems; a stem printing a word or root of its key; a stem naming or excluding its own options; mixed categories or formats; a cloze blanking a contrast-pair half, an open list's tail, or a word with a common synonym (run the rivals through `check-text.mjs` `checkText`, `accept` passed as the `|`-separated string); the item re-asking or paraphrasing a section item; an adjacent item on the block that gives this one away.

5. Accept lists: every member printed by a module of the block for the same thing, or a spelling the grader does not fold; no regular plural, no ordinary word, no word the stem prints.

##### `docs/briefs/physics/kc-prompts/second-checker.md` — each line changed, as it stood

`docs/subjects/physics.md`: "Knowledge Checks", which wins; "Answer shapes" (the rows of the shapes the listed items take); "Stems, closings, and displays"; "The figures of a measured key" with "The value of $g$". `docs/knowledge-check-playbook-chemistry.md` "Content rules", read with "physics" for "chemistry". `docs/subjects/physics-inherited.md`, in "Exercises": "Stems", "Numeric keys", "Added items". `docs/knowledge-check-playbook-life-sciences.md` "Content rules" from "A stem stands alone" to "No item may print another item's key on the same check", without its bullets on notation and on `mediafigure` (a check has no figure).

1. Answer it with the key covered — a number, a vector, or a function by running the arithmetic from the stem — then compare.

2. A worked-example item: the stem is the example's question as the page prints it; the key is the Solution's value as the SECTION PAGE prints it, at the figures printed, which are the figures the data give; `last-digit` is `0`, but where its row says otherwise; the closing is its row's, word for word, with unit, reference, and range; `Use $g$ = 9.80 m/s².` stands where the key needs $g$ and the question prints none, and nowhere else; no figure is needed or named; one key, no second value but the `accept` that "The figures of a measured key" gives, and no Source note. Every test of "A usable example" holds, the echo read across every page of the block and the chain leak across the WHOLE trial page. Grade your answer, the key, the answer with its unit, the opposite sign, and every number the stem prints with `node tools/verify/probe-answer.mjs --page <the trial page> '[["<response>","<key>","<form or empty>","","<accept or empty>",null,"<the item's whole question>"]]'`.

##### `docs/briefs/physics/kc-prompts/sweep.md` — each line changed, as it stood

`docs/subjects/physics.md`, "Knowledge Checks"; `docs/knowledge-check-playbook-chemistry.md` "Content rules", read with "physics" for "chemistry"; and `docs/knowledge-check-playbook-life-sciences.md` "Content rules" from "The stem may not repeat the key's own word" to "No item may print another item's key on the same check", without its bullets on notation and on `mediafigure` (a check has no figure) — the four reverse-recall cases are your bar for a written item.

1. Find its example on the section page (`**Example.** *Its title.*`). The stem is that question with only a closing added, and `Use $g$ = 9.80 m/s².` where the key needs it. A changed number, a dropped datum, a datum only the example's figure gives, or a surviving referent ("the previous example", "the figure above") is hard.

2. **The chain leak**, across every block of the check: the item's key printed as a datum in another item's stem, or a datum of this stem that is another item's key. `node tools/source/knowledge-check.mjs leaks <block>` lists candidates within one block: a number of three digits or more, a vector by its components, a function whole, and a choice whose option set is a section item's; a two-figure number and every case across blocks are yours to read.

3. **A page correction**, judged for the PART the item asks: the section page corrected that part's question, its data, the working that leads to its answer, or the answer, or a `*Source note:*` is about it. Hard. A correction to another part of the example is not.

4. **An echo**: a Check Your Understanding, a Practice item, or a Chapter Review problem, on ANY page of the block, with the same data as this item and the same answer (not merely the same method). Grep each datum. Hard — that is the duplicate the lint reads only word for word.

5. The same example asked twice on the check, two of a section's items that are two answers of one example, or an example item and a written item asking one fact. Hard.

## The corpus review: merged, and the next run (December 29, 2026)

The review's two commits and this one are merged into `main` and pushed at
Derek's instruction; the account is in `docs/history/authoring-playbook.md`,
"The corpus review: the two open items decided, and the merge (December 29,
2026)". For this book one thing changed in this commit: `physics.md`, "Owed,
and when", gained the row that carries the reading of Section 2.3's two
keys, which until now stood only in the "For Derek" list of December 28,
2026.

### The next run

Chapter 10, Fixed-Axis Rotation, by `docs/briefs/physics/run.md`, which has
the parent write the reading of each author and checker as files
(`tools/source/physics-reading.mjs`). Block 3 is Chapters 9 to 11. Its
Knowledge Check follows Chapter 11, and the drift reading follows that
(`docs/briefs/consolidate.md`, "At a block's end"), diffing from `655e49a9`,
the commit of the entry above, where `data/corpus-words.json` was recorded
for every document. `physics.md` keeps the count of that commit, so the row
added here shows as words added and is inside that reading. At Chapter 10's
close-out the parent reads Section 2.3's keys 10.2 and −1.3 against "The
figures of a measured key".
