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
