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
  the parent ruled 34 usable (`kc-run.md` §5 has the reasons for the rest).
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
