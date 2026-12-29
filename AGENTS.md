# Athenaeum Populi — Hugo agent notes

This repository is the production Hugo architecture; `docs/architecture.md`
has the build and deployment design. For content work, follow
`docs/authoring-playbook.md` — the subject-neutral core — plus the subject
playbook under `docs/subjects/` for the book you are authoring; for
knowledge checks, also the subject's edition —
`docs/knowledge-check-playbook-math.md`,
`docs/knowledge-check-playbook-life-sciences.md`, or
`docs/knowledge-check-playbook-chemistry.md`. The five OpenStax math
books — the three algebra books, Precalculus 2e, and Calculus Volume 1 —
are `complete`; also
follow `docs/subjects/math.md` and `docs/source/openstax-source-workflow.md`.
Biology 2e is `complete` (47 chapters, 208 sections); its rules are
`docs/subjects/life-sciences.md` (the shelf's baseline) plus
`docs/subjects/biology.md` (the book's delta), on the same source workflow.
OpenStax Microbiology is `complete` (26 chapters, 127 sections); its rules
are in `docs/subjects/microbiology.md`, which records how it differs from
Biology 2e (unkeyed prose exercises, no per-module glossary, new box and
item types). Anatomy and Physiology 2e is `complete` (28 chapters in
six units, 169 sections); its rules are in
`docs/subjects/anatomy-physiology.md`, which records the scan, its two
book-specific rules (Interactive Link Questions, References), and that its
pin postdates its PDF; a chapter is run from
`docs/briefs/anatomy-physiology/run.md` (the parent's recipe) with the
agent briefs beside it — versioned there, not re-derived per session.
Chemistry 2e is `complete` (21 flat chapters, 114 sections, pinned
November 9, 2026; the first book under `content/physical-sciences/`):
its cover, `content/physical-sciences/chemistry/_index.md`, lists the
chapters under `## Chapters`, and its thirteen appendices are the
library's first
reference pages (`appendices/<letter>-<slug>.md`, generated from the
CNXML's tables and held to them cell by cell); `docs/subjects/chemistry.md`
holds the source, the page skeleton, the exercise rules (only source-keyed
exercises reach the page), the notation, measured-quantity grading
(`\ce{…}` formulas in math, `sig-figs:<n> last-digit:<k>` fill-ins,
`reading:<division>` fill-ins for a value read off a graph, and
one right answer per item: a key that depends on an atomic mass is what
the book's own periodic table, `data/chemistry/elements.json`, gives), typed
formulas, equations, electron configurations, orderings, sets of quantum
numbers, rate laws, mass-action expressions, and cell schematics (`textin` with `answerForm="formula"`, `"equation"`,
`"configuration"`, `"ordering"`, `"quantum-numbers"`, `"rate-law"`, `"mass-action"`, or `"cell"`), hybridization
labels (a plain `textin` keyed `sp³d`) and bond orders (a `fillin` with
`answerForm="decimal-or-fraction"`),
the appendix rules, and
the figure rules, and what the book inherits from the other playbooks is
`docs/subjects/chemistry-inherited.md`; a chapter is run from `docs/briefs/chemistry/run.md` with
the agent briefs beside it, and a Knowledge Check (one per block of
chapters, two to three items per section, its calculation items re-asking
worked examples) from `docs/briefs/chemistry/kc-run.md` under
`docs/knowledge-check-playbook-chemistry.md`. Calculus Volume 1 is
`complete` (six chapters, 45 sections, pinned December 13, 2026, under
`content/math/calculus-volume-1/`, with two Knowledge Checks), and so are
Calculus Volume 2 (seven chapters, 43 sections, pinned December 21, 2026,
under `content/math/calculus-volume-2/`, with two Knowledge Checks; its
first two chapters are derived from Volume 1's last two) and Calculus
Volume 3 (seven chapters, 43 sections, pinned December 22, 2026, under
`content/math/calculus-volume-3/`, with two Knowledge Checks; its first
chapter is derived from Volume 2's last); the three were audited together
and closed on December 23, 2026;
`docs/subjects/calculus.md` holds the volumes' source, how its CNXML maps
to a page, and its rulings on item shapes (limits, infinite limits, sets
that offer non-existence, table and graph readings, continuity classes,
proofs and the $\delta$ a proof chooses, domains and ranges in interval
notation, closed classes, graphs to draw or recognize) on top of
`docs/subjects/math.md`; a chapter is run from `docs/briefs/calculus/run.md`
with the briefs beside it, on `main`, and a Knowledge
Check from `docs/briefs/calculus/kc-run.md`. University Physics Volume 1
is `in-progress` (two units, 17 chapters, 99 sections, pinned December 23,
2026, under `content/physical-sciences/physics-1/`; the site calls the
three volumes Physics 1, 2, and 3); Chapters 1 to 9 (Chapter 2 the pilot's) are
authored, with the Knowledge Checks of the first two blocks (Chapters 1 to 4
and 5 to 8), its seven appendices are reference pages (Appendix C's constants
and Appendix F's periodic table are the site's own, shared with Chemistry
2e), and the Chapter Review page type (`chapter-review.md`, one per
chapter, mapped under `reviews`) is built, and
`docs/subjects/physics.md` records the scan, the decisions (made December
23, 2026), the answer shapes ruled on the grader, the authoring rules the
pilot wrote, and the state of the gates, and what the book takes from
Chemistry is `docs/subjects/physics-inherited.md`; a chapter is run from
`docs/briefs/physics/run.md` with the agent briefs beside it. A Knowledge
Check (one per block of chapters, five in all) is run from
`docs/briefs/physics/kc-run.md` under Chemistry's edition of the check
playbook, as `physics.md`, "Knowledge Checks", amends it. A lint
written for Chemistry is ruled for Physics in
`tools/lint/physics-rulings.mjs` (a test fails when one has no ruling), and
a gate takes a book's paths from `tools/lib/books.mjs`, never from a
literal. Dated
narrative — retrospectives, per-chapter logs, closed programmes — lives in
`docs/history/`, one file per playbook; the playbooks keep only what is
operative. Closed programmes that no run reads any more — the re-review
campaign, the figure-alt passes, and their kit — are archived under
`docs/archive/` (its README says what is there and why).

## Stack and constraints

- Hugo extended 0.164.0 and vendored Hextra 0.12.3 are pinned. Do not upgrade
  them casually: Hugo's embedded KaTeX is version-coupled to the vendored
  KaTeX 0.16.22 CSS.
- Interactive exercises are vanilla Web Components under `assets/js/`.
  MathLive and the compute engine are lazy-loaded. Keep heavy dependencies out
  of the shared bundle.
- Pagefind is one global site-wide index. Do not scope search by book.
- `wrangler.jsonc` deploys static assets to the production
  `athenaeum-populi` Cloudflare Worker. `.github/workflows/ci.yml` must verify
  every gate before its production deploy job. Do not create staging Workers.
- Preserve accessibility, open-license attribution, stable published URLs,
  and the 20,000-file artifact ceiling.
- For books covered by the OpenStax source lock, treat pinned CNXML as the
  semantic/transcription source, the local PDF as edition and visual evidence,
  and current upstream `main` as a review candidate. Never synchronize upstream
  changes into `content/` automatically.
- The lock pins one commit per upstream bundle: `prealgebra-bundle` for the
  three algebra books, `college-algebra-bundle` for Precalculus 2e,
  `biology-bundle` for Biology 2e, `microbiology` for OpenStax
  Microbiology, `anatomy-physiology` for Anatomy and Physiology 2e (those
  two are single-book repositories, e.g. `osbooks-microbiology`, so
  their keys have no `-bundle` suffix), `chemistry-bundle` for
  Chemistry 2e, `calculus-bundle` for Calculus Volumes 1, 2, and 3, and
  `university-physics-bundle` for University Physics Volume 1 (book key
  `physics-1`). Each lock entry carries a
  `contentPath`, so a book need not live under `content/math` (Biology 2e:
  `content/life-health-sciences/biology`). A book with
  `authoringStatus: complete` — today every pinned book but Physics 1,
  which is `in-progress` (the sections two
  Calculus volumes share are derived pages in the higher one:
  `node tools/source/calculus-shared.mjs`, `docs/subjects/calculus.md`
  "Source") —
  has a local page for every upstream numbered section, chapter parity
  enforced book-wide, and full coverage in `build-map`/`verify-map`. A book
  still being written follows the scaffolded-chapter procedure in
  `docs/source/openstax-source-workflow.md`.

## Commands

- `npm run serve` — local Hugo server (port 1313)
- `npm run serve:public` — serve the built `public/` with no livereload
  (port 1315; what the screenshot tools read, and where a page is left open
  for review — the browser suite starts its own on port 1319, so a server
  left running on 1315 never blocks it)
- `npm test` — unit tests, content validation, per-page verification, the
  answer cross-check, the source-key and answer-ledger gates, math lint,
  figure label readability, the documents' word count; stays offline and never fetches upstream — in
  CI, the source gates (`verify:source-keys`, `verify:fillin-residual`) run
  strict against the fetched checkouts instead of skipping
- `npm run claims:signs -- <page or directory>` — list each sentence of a
  Physics page that says a quantity is "always positive" or "never negative",
  for the claim pass to read; a list, not a gate
- `node tools/build/wide-displays.mjs [--width <px>] <page.md | /route/> …` —
  list each display wider than its box at 390 px: a `.md` page needs no build,
  a route is read from the running server; a list, not a gate
- `npm run corpus:words` — the words of every document an agent reads,
  and of what one agent of each kind reads before it writes, beside the
  words each had at its last consolidation (`data/corpus-words.json`;
  part of `npm test`). A meter, not a gate: no count is a limit, and it
  fails only on a document with no entry or a reader's section that is
  gone. At a block's end each changed document's added text is read for
  drift, and `-- --record <document>` then records its words; a document
  is consolidated whole only when Derek asks, by the cuts that cannot lose
  a rule: `docs/briefs/consolidate.md`
- `npm run check:figures` — build every spec-first figure and fail on any
  label printed across other ink (part of `npm test`)
- `npm run figures:status -- <dir>` — the figure-engine conversion check:
  every math page is spec-first or carries `data-pictorial`; a hand `<svg>`
  with no spec is a regression, fixed by authoring the spec (workflow in
  `docs/subjects/math.md`)
- `npm run figures:snapshot -- <out.json>` / `npm run figures:compare --
  <before.json>` — the figure regression check for an engine change: every
  figure renders byte for byte or is listed (`--exclude <path>` skips a page
  being edited; `docs/subjects/math.md`, "Static figures")
- `npm run figures:numberlines -- [--dry-run] [--gallery out.html] <path>` —
  the number-line converter (the conversion backlog closed October 2026;
  `docs/archive/re-review.md`)
- `npm run figures:convert -- [--dry-run] [--gallery out.html] <path>` —
  the legacy `data-spec` converter (the conversion backlog closed October
  2026; `docs/archive/re-review.md`)
- `npm run verify:replay` — replay every printed question span (source and
  MathLive-normalized spellings) through the grader so no exercise is passable
  by retyping its own prompt; holds a `--min-replayed` FLOOR (parallel,
  minutes — part of `npm run ci`, not `npm test`)
- `npm run verify:source-keys` — compare every `multiplechoice` key, `textin`
  answer, `selfcheck` model answer, and math `fillin` key on a mapped page
  against the pinned CNXML's own `<solution>` and glossary — the agent-free
  third reading of a prose book's keys and of the math fill-ins
  `verify:answers` cannot parse: a fill-in is matched to its source exercise
  by prose, by the stem's numbers in order, and by the shape of its math,
  and every value it keys must be one the source solution prints (rounding
  to the printed places allowed); a key that departs from the source on
  purpose must be listed in the tool's `DISCLOSED_DEVIATIONS` with its
  erratum number. On Chemistry, a key a unit or two from the source's
  print on an item that fetches an atomic mass is `data-differs`: it must
  be a row of `data/verification/source-print-differences.json`, which
  `node tools/verify/verify-source-keys.mjs content --write-register`
  writes and every run checks both ways (review its diff like a key
  change); a formula or molar mass asked for itself must equal the book's
  table exactly (`table-differs`). Holds an EXACT `--min-confirmed`
  baseline (part of `npm test`). Needs the pinned bundles (`npm run source:fetch`): an absent
  bundle is skipped by name on stderr with no floor applied, so run it
  locally, with every bundle fetched, before pushing
- `npm run verify:source-coverage` — refuse a life-sciences page that drops
  a source end-of-section exercise: every exercise, lettered part, and
  Matching entry in the pinned CNXML must have a rendered counterpart on its
  page (scored stem/option match, one-to-one), a Check Your Understanding
  fold the matcher can see, or a reviewed entry in the tool's
  `LISTED_EXERCISES` (disclosed folds and reworded conversions; an entry
  whose exercise becomes rendered, or whose named item disappears, fails as
  stale). `--min-covered` is the count of covered source units; for a
  finished book that is the source's own unit total, so covered = total
  means nothing is missing, and it moves only when the source pin moves.
  It also rises with every chapter of a book still being written
  (Chemistry's moved 4,372 → 4,501 with chapter 4), and
  `npm run baseline:update` rewrites it. Skips absent
  bundles like `verify:source-keys` (part of `npm test`)
- `npm run verify:source-tables` — hold every table cell of a reference page
  (a book's `appendices/`, mapped by `build-map`) to the pinned CNXML: each
  source row is a page row, in order, cell for cell, compared with the
  typesetting taken away (`10<sup>−27</sup>` is `$10^{-27}$`) and, in a text
  cell, with sub- and superscripts told apart. A cell written differently on
  purpose — a corrected source defect, with its erratum — is listed in the
  tool's `TABLE_NOTES`, and a listed difference the page no longer has fails
  as stale. A section page's table (Chemistry) is held to less: each
  source data row is a page row, in any order, and every numeric cell of
  it prints the source's numbers; a number the page changes on purpose is
  listed in `SECTION_TABLE_NOTES` and needs a Source note directly under
  the table (`--min-section-cells` is that reading's floor). `--min-cells` is a FLOOR (package.json owns the number; raise it
  when reference pages are added). Skips an absent bundle like
  `verify:source-keys` (part of `npm test`). The pages' tables are written
  by `node tools/source/appendix-draft.mjs`, never typed
  (`--key-equations <chapter>` prints a Chapter Review page's table). A
  Chapter Review page's `## Key equations` table is held to the module's
  `key-equations` table by the reference-page reading and counts under
  `--min-cells`
- `npm run verify:fillin-residual` — refuse a math `fillin` that has NO third
  reading: `verify:answers` cannot parse its ask, no source solution confirms
  it (unmatched, figure-only, symbolic, unkeyed, or a knowledge-check page
  with no module), and its ledger record carries neither a derivation note nor a solve.
  Clear one by recording a derivation note, or by the blind solve below
  (`solve:emit -- content/math --residual-fillins`). With a bundle absent it
  prints the count it could not judge and applies no rule (part of
  `npm test`)
- `npm run verify:ledger` — assert every exercise carries a current
  answer-verification record ("The answer ledger" below); holds a
  `--min-exercises` FLOOR and a `--max-unverifiable` CEILING, and
  `--require-solved <prefix>` refuses a `multiplechoice`, `textin`,
  `sortbins`, or `fillin` under a prose shelf whose record carries no
  orchestrator solve; `--require-provenance <prefix>` refuses a record
  there whose note is only the solve placeholder, or a Knowledge Check
  record whose note does not open with its `KC <n> <N.M> §` tie (the fix
  is `ledger:provenance`)
- `npm run solve:emit -- <root> --out <dir>` / `npm run solve:compare -- <answers.json> content --out <dir>`
  — the orchestrator's pass over a prose book's graded questions, and the
  blind solve of the math fill-ins no mechanical reading reaches: `emit`
  writes every multiplechoice, textin, sortbins, and fillin with the key,
  accept list, and hint stripped (`--residual-fillins` keeps only the
  fill-ins `verify:fillin-residual` would refuse; `--pages-out <dir>` also
  writes each page whole with every key masked — what a fresh solver
  subagent reads instead of the live page — prefixing a basename that
  collides across books with its chapter folder); the orchestrator — or,
  for a chapter run, a fresh Fable subagent briefed by
  `docs/briefs/<book>/solve.md` (math: `docs/re-review/solve-math.md`) —
  answers them in writing; `emit` writes no `graphplot`, which the parent
  re-derives and records by hand; `compare` grades
  the answers against the live keys (the real text grader for textin),
  prints every disagreement and "also defensible" flag, refuses to record
  one until it carries an `adjudicated` note settled against the CNXML, and
  writes the ledger records (`solved: { by, result }`) for `ledger:merge`
- `npm run ledger:provenance -- [root] --out <dir>` — give every
  life-sciences ledger record whose note is only the solve placeholder a
  provenance note derived again from the source (the exercise, glossary
  term, or sentence an item came from; a Knowledge Check's `KC <n> <N.M> §`
  tie), never touching a verdict or a solve; weak matches are marked "low
  confidence" and listed. Run at the close-out of any run or sweep, then
  `ledger:merge` its output
- `npm run kc -- weights|assemble|notes|leaks|examples|sources …` — the
  parent's Knowledge Check kit (`docs/briefs/anatomy-physiology/kc-run.md`,
  `docs/briefs/chemistry/kc-run.md`): derive every chapter and check weight
  from what exists (`--write` applies), assemble the chapter scratch blocks
  into the page, turn the authors' provenance files into ledger notes, and
  report every key another item on the page prints (a fill-in's as a
  number). For a keyed-only book (Chemistry): `examples` lists a block's
  worked examples from the pinned CNXML, and `sources` is the gate below
- `npm run verify:kc-sources` — `kc sources content`: on a keyed-only
  book's Knowledge Check, every `fillin` and every `textin` declaring
  `answerForm="formula"` or `"equation"` must re-ask a worked example of
  its `### N.M` section's module and key what that example's Solution
  prints — where the answer depends on an atomic mass, what the section
  page's example, recomputed from the book's periodic table, prints (a
  `data-differs` key is confirmed only when the section page's body
  prints it) — to the figures a declared `sig-figs:<n>` names and never a number
  the question itself gives (part of `npm test`; needs the pinned bundle)
- `npm run ledger:stats` — verified/total per shortcode kind
- `npm run ledger:list` — emit exercises as JSON for a verification pass
  (`--shard i/n`, `--kind`, `--unverified`, `--verdict`, `--context N`)
- `npm run ledger:merge <dir>` — fold pass result files into the ledger;
  result files that disagree about a hash fail the merge with nothing written
- `npm run verify:typed -- [routeFilter] [--variants] [--book <path>]` —
  with the build served on port 1315, type every graded key of a book
  (default Chemistry) into the real fields as a learner would and fail on
  one the page does not grade correct; `--variants` types a second ordinary
  writing of each and lists what is refused. A chapter's close-out step
  (`docs/briefs/chemistry/run.md` §4), not part of `test` or `ci`
- `npm run ruling:try -- --page <page> --fragment <file> [--replace <line>]`
  — a ruling tried before it is sent: the items as ruled, on their page in
  memory, through `verify-section` and both source gates, printing what
  the ruling adds or breaks and the page's items of the same form
  (`docs/briefs/chemistry/run.md`, "Before a ruling is sent"); writes
  nothing. It also lists each key and `accept` of the page that the added
  words print, and with `--replace` a word diff of the replaced lines. For a
  Chapter Review page that does not exist yet, `--review` with `--module`
- `npm run build` — clean production build plus global Pagefind
- `npm run check:build` — route, link, search, SEO (composed titles,
  breadcrumb/entity JSON-LD), and file-count gates
- `npm run check:external-links` — report-only: follow every external URL in
  the content tree (`--only-openstax` for the Link to Learning redirects)
  and list the dead, blocked, and unreachable ones; needs the network, so it
  is not in `test` or `ci`. `node tools/build/check-external-links.mjs
  <book root> --register <its register>` rewrites the register the footer
  lint of a physical-sciences book reads offline — one register per book
  (`externalLinksRegister`, `tools/lib/books.mjs`), written only from that
  book's own content root; any other pair, the npm script's `content`
  included, is refused
- `npm run ci` — complete local equivalent of CI
- `npm run baseline:update` — recount the five published baselines and
  rewrite package.json's `--min-verified`, `--min-confirmed`,
  `--min-replayed`, `--min-exercises`, and `--min-covered` in place (`-- --allow-decrease`
  for a deliberate drop, named in the commit)
- `npm run source:fetch` — fetch the ignored, sparse OpenStax source checkout
- `npm run source:verify` — verify the committed section map offline
- `node tools/source/openstax-source.mjs build-map` — rewrite the map; run
  it after adding a Chapter Review page, as after a section or an appendix
- `npm run source:check` — report-only comparison against pinned CNXML
- `npm run source:history` — review changes since the inferred PDF-era commits
- `npm run source:media -- --book KEY --chapter N` — vendor a chapter's raster
  figures from the pinned checkout into `static/media/<book>/` as WebP

Every `source:*` command takes `--bundle KEY` to work on one bundle at a time.

Every authoring rule in the content lint is an error — the lint has no
warning level (working rules: `docs/authoring-playbook.md` §5). If a rule
fires on sound content, narrow the rule and add a test for the case it got
wrong — do not exempt the page. When authoring moves any published
baseline (`--min-verified`, `--min-confirmed`, `--min-replayed`,
`--min-exercises`, `--min-covered`), end the session with `npm run baseline:update` and
commit the rewrite together with the content.

## The answer ledger

`verify:answers` re-derives an answer only where it can mechanically
recognize what the prompt asks, and never reads `multiplechoice` or
`graphplot`. `verify:source-keys` compares the prose books'
`multiplechoice`, `textin`, and `selfcheck` items to the pinned module's own
key — but only where the item transcribes a source exercise. Neither tool
can tell whether the SOURCE key is right, so a prose book's graded items get
one more reading: the orchestrator (in a chapter run, a fresh Fable subagent
reading masked pages) answers every multiplechoice and textin with the keys
hidden (`solve:emit` / `solve:compare`), the parent settles each
disagreement against the module's text, and the ledger record carries the
result; `verify:ledger --require-solved` makes that reading a condition of
green for the life-sciences shelf. A math fill-in gets its third reading
from `verify:answers` where the ask is parseable, from `verify:source-keys`
where it transcribes a printed solution, and otherwise from a blind solve
with keys hidden, graded by the live math grader, every disagreement
adjudicated against the CNXML, and recorded as `solved`;
`verify:fillin-residual` refuses any fill-in that arrives without one of the
three. `data/verification/answer-ledger.json` makes the result durable.

The three readings prove keys; nothing mechanical reads what surrounds
them. So a life-sciences per-section checker runs on Opus, and the hint, leak, footer, and figure-inventory rules live in
`docs/subjects/life-sciences.md` ("Text recall", "Each thing once",
"Independent checker", "Completion audit") and in each book's
`docs/briefs/<book>/` kit.

An exercise's identity is the sha256 of its own source with whitespace runs
collapsed, plus — when the stem, hint, or options name a figure, graph, or
table on the page ("the graph above", "the table below", "according to the
table", "shown above") — the source of the nearest such block in that
direction (an `apfigure`, `mediafigure`, inline `<svg>`, Markdown table, or
image). "The table" is the nearest Markdown table (or a picture whose
description opens by calling it a table), never a nearer photograph, and a
table or picture named by what it shows — "the table of bond energies
above", "the figure of the pH and pOH scales above" — is the one whose
title, header row, or description says so (a picture no name singles out
binds as if unnamed); on a page with several, name the one meant
*(`tools/lib/exercise-context.mjs`)*.
Reflowing a shortcode keeps its verdict; changing any semantic
character — question, answer, option, hint, config, or the figure/table it
depends on — drops it out of the ledger and fails `npm run verify:ledger`
until it is read again. **Editing a figure or table an answer was read
against strands the record exactly as editing the answer does.** A reference
that resolves to no block on the page is a lint error. The key is the hash
alone, so an exercise duplicated across books is verified once and moving
one between files costs nothing.

**Re-solving after a sweep**: an edit re-hashes the
item, but not every re-hash needs a new solve. A record carries to the new
hash when the stem, options, and key are unchanged and every previously
graded form still grades correct (so `accept` ADDITIONS carry, and a
removal carries only when the grader still reads the removed spelling —
a regular plural, or a hyphenated or closed
respelling — while a new key does not); a link to a page of this site put
around a stem's unchanged words, or taken off them, is not a change to the
stem; a fill-in's `answerForm` change carries
while the key still grades correct under the new form, since `solve:compare`
judges a solver on value, not form; an `answerDisplay`
edit alone carries, since a solve packet masks the display with the key and
no grader reads it; an item whose `dependency` block — the
figure or table it names — changed is re-solved, since the solver read
that block, unless a figure's labels changed only in slant or weight, or a `mediafigure` only gained the `id` a stem's same-page link lands on. The rule is `tools/verify/ledger-carry.mjs`: take
`npm run ledger:carry --silent -- snapshot content > $SP/ledger-before.json` BEFORE
the sweep edits anything, then `npm run ledger:carry -- plan
$SP/ledger-before.json content --out $SP/carry` writes a merge-ready
`results/` directory and a `resolve-list.json` of what must be re-solved or
re-read. (Its snapshot holds each dependency block's hash; `ledger:list`
output does not, so it cannot stand in for one.)

A hint that points by position is not in its item's hash; hashing the page
body around an item was considered and deferred until pages
are revised routinely — re-read positional hints by hand after a reorder.

Three verdicts: `ok`, `defect` (fails the gate — a known-wrong answer must not
ship), and `unverifiable` (read, but undeterminable from the exercise text
alone — a figure or table read). The `--max-unverifiable` ceiling keeps the
third from quietly swallowing the corpus, as `--min-exercises` keeps
extraction from going dark. The ledger is validated on every read — `check`,
`stats`, `list`, `prune`, `merge`, and `solve-check`'s `compare`/`residual` all
refuse a malformed one: `verdict` must be `ok`, `defect`, or `unverifiable`;
a `defect` or `unverifiable` verdict must carry a `note`; `solved` must be
`{ by, result: agrees|adjudicated, note? }`, with a note required when
`result` is `adjudicated`; and an unknown field on any record fails the
read. A malformed run exits 1 naming the offending record(s).

**Authoring a new exercise therefore means verifying it.** Derive the answer
independently, never from the key, and do the arithmetic by running it rather
than in your head; then record the verdict and re-run the gate (the recording
step is §4 of the authoring playbook).

**Every unique exercise carries an `ok` record, and `verify:ledger` runs
inside `npm test`** with the current count as its `--min-exercises` floor
(package.json owns the number; `baseline:update` moves it) and
`--max-unverifiable 0`: re-read a figure-dependent item with `--context 80`,
and repair an exercise whose figure was never transcribed rather than excuse
it. Both `npm run ledger:list -- --context N` and
`npm run solve:emit -- --context N` key-mask the *whole page* before cutting
the N-line window, and an item bound to a figure or table carries that block
as `dependency: { kind, line }` in `list` output — with the block's own
masked text as `dependency.text` in a solve packet — regardless of
`--context`: a "the table below" ask reaches a block a backward-looking
window could never see.

Commands that drive a re-run:

- `npm run ledger:list -- --unverified --shard i/n` for anything unrecorded;
- `npm run ledger:list -- --verdict unverifiable --context 80` for the
  figure-dependent follow-up queue;
- `npm run ledger:rekey` (`node tools/verify/answer-ledger.mjs rekey
  content`) is the one-off migration for a changed identity scheme,
  carrying every verdict forward. It cannot launder a later figure edit:
  the old key no longer exists, so the edit strands the record under its
  new key;
- `npm run ledger:carry -- snapshot|plan` carries records across a
  sweep's hint, accept-addition, answerForm, and answerDisplay edits ("Re-solving after a sweep"
  above) and lists what it would not carry.
- `npm run ledger:carry -- rebind $SP/ledger-before.json content` is for a
  change to the binding rule itself, which re-hashes every item it moves
  with no page edited: it lists each item now bound to a different block,
  with the block, and with `--out` writes merge-ready records for those
  whose text is unchanged and whose new block was on the page when the
  snapshot was taken. Read every move against its page before writing.

A pass writes result files, each shaped
`{"results": [{"hash": "…", "verdict": "…", "note": "…"?}]}`, and
`npm run ledger:merge <dir>` folds every `*.json` in the directory into the
ledger. Result files that disagree about a hash fail the merge with nothing
written — re-read the exercise rather than let file order pick a winner. A
merge that changes an already-recorded verdict prints the change; that is
the legitimate re-read flow. A record with the SAME verdict as the one it
meets keeps that record's note when its own is only the solve placeholder,
and keeps a `solved` it lacks (`combineRecords`), so an author's
provenance and the orchestrator's solve survive in either merge order; a
changed verdict replaces the record whole. An item re-hashed by a sweep
still gets its record from the re-solve alone — `npm run
ledger:provenance` restores its note. `node tools/verify/answer-ledger.mjs
prune content` drops records stranded by an edit.

Re-run the pass's calibration — provably-wrong answers seeded into a blind
sample, every one caught with no false alarm on the rest — whenever the
method changes.

## Which model runs which agent

The parent (orchestrator) session runs on Fable. Every subagent it launches
is one of three kinds, and the kind fixes the model — the `model` argument
of the Agent tool, never left to default.
Every run recipe and brief names the kind, not a model, so a change is made
here once.

| Kind | Model | `model:` | What it covers |
|---|---|---|---|
| **Author** — writes or judges content: a section author, a per-section checker, a claim-pass reader, a Knowledge Check author or checker, a reverse-recall sweep, a re-review fixer, any agent that reads a figure, alt, or `longdesc` against its image (the alt-errata verifier, the alt-pass checkers, the errata compiler-verifier) | Opus 5.6 | `opus` | anything whose output is a page, a key, an accept list, a hint, a figure description, or a verdict on one |
| **Blind solver** — the orchestrator's own third reading, in a fresh subagent with only the masked packets in its context | Fable 5.2 | `fable` | `solve.md` / `solve-math.md` only; one per chapter or batch, never reused |
| **Clerk** — checklist-shaped text work from material already verified: the landing page, the run-facts drafter (Parts A and B), the errata drafter from verdicts, the pins and cover updater, the history writer, a media sweep, a footer tally, any fixer applying exact old→new sentences the parent has already accepted | Sonnet 5.6 | `sonnet` | reads and rearranges text; makes no judgment about content, keys, or images |

Three rules decide the border cases:

1. **Judgment is Author work; transcription is Clerk work.** A task that
   can be wrong without any text being mis-copied (a key, an accept
   member, whether an alt matches the drawing, whether a claim is one the
   module makes) runs on Opus. A task that can only be wrong by mis-copying
   runs on Sonnet. When in doubt, Opus — a Sonnet checker passed about 80
   defects on Anatomy and Physiology chapters 1–2 that an Opus re-review
   found; about 70 percent of Sonnet "clean" `longdesc` verdicts were wrong.
2. **Images are never Clerk work** (`docs/subjects/life-sciences.md`
   "Figure, alt, and `longdesc` reading and fixing run on Opus"). The one
   exception is viewing a PDF page to confirm a section boundary, which the
   run-facts Clerk does.
3. **The solver is always fresh and always Fable.** Its reading replaces
   the parent's; a Sonnet or Opus solve, or a solver that has seen the live
   page, is not the third reading.

After the first unit of any agent on a task new to its model, the parent
spot-checks one of its "clean" verdicts itself.

The table was tested on December 21, 2026: Calculus Volume 1, Section 6.9
was authored three times from one commit — by this table, with a Sonnet 5.6
section author, and with an Opus 5.6 parent. The three pages agreed on every
key they share, and no arm wrote a wrong one. At list prices the Sonnet
author made its run about 15 percent cheaper ($14.77 against $17.34) and the
Opus parent none ($18.17); the parent session was about half of each run's
cost. The table stood: one section proves little, and 6.9 has no figure a
model must read, which is where a Sonnet reader failed before. A test that
could move the Author row is a figure-heavy section.

## Reviews and verification protocol

A periodic review is only worth running on what the machines cannot assert.
`npm run ci` already proves the code builds, the content lints, the answers
cross-check, and the pages pass axe; a review that re-reports any of that is
noise. Look instead for:

- **Drifted duplication.** Two copies of the same idea that are consistent by
  luck rather than by construction — one shortcode grammar per tool, one
  directory walker per script. `tools/lib/content.mjs` and `tools/lib/html.mjs`
  are where a shared primitive belongs.
- **Gates gone vacuous.** A check that still passes because it stopped
  checking. Watch `verify:answers`' per-class out-of-scope counts: zero
  failures also describes a checker that can no longer read the corpus
  (`--min-verified N` is the ratchet against it). Watch for a lint whose rule
  no longer matches how content is written.
- **Docs that are true but no longer load-bearing** — a runbook for a process
  that has been automated, a count nothing derives from.
- **The error-to-warning ratio.** Every authoring rule here is an error. A
  warning list growing back from zero is a growing backlog of known-defective
  content.

Three rules for a finding:

1. **Every finding ships with the command that reproduces it.** A file:line
   anchor from a search is a hypothesis; a command output is evidence.
2. **A negative claim ("X doesn't exist", "nothing tests Y") and any count
   require a run, not a search.** Most wrong review findings are absence claims
   made from grep.
3. **When you add a gate, sabotage it once to prove it fires**, then revert the
   sabotage. A gate that has never been seen to fail has not been tested.

## Two sessions on one tree

Derek sometimes runs two sessions on this working tree. Before touching
shared files, look for a peer (a sibling scratchpad modified in the last
minutes; `ListAgents`) and message it. Agree errata number blocks up front;
read chapter weights from the tree at landing; `ledger:carry plan` diffs
all of `content/`, so filter its results and resolve list to your own
paths and emit with `--only`; hold `/tmp/athenaeum-build.lock` (holder's
name inside) for build, `check:build`, `serve:public`, and screenshots.
The first committer commits the ledger and the package.json baselines
whole and names the other session's deltas. Re-run `git status` before
listing uncommitted files — the session-start snapshot is stale. To commit
only your own hunks of a shared file, stage them with `git hash-object -w`
and `git update-index --cacheinfo` rather than `git add -p`.

## Browsers (never run `npx playwright install`)

Use the browser that is already installed. `npx playwright install` hangs here,
and running it undoes the local fix. The cached
`~/Library/Caches/ms-playwright/chromium-1208` is incomplete, so that binary
aborts on launch and Playwright then asks for a `chrome-headless-shell`
build that is also absent. That prompt is the trap; do not take it.

Both entry points drive the installed Chrome through
`tools/build/chrome-stdio-shim.sh`, so no environment variable is needed:

- `tools/build/screenshot-page.mjs` launches with `executablePath` pointing at the
  shim.
- `tools/build/screenshot-components.mjs </route/> [outDir] [--only
  kind,kind]` crops every fill-in, text-in, multiple-choice, self-check,
  sort-bins, graph-plot, spec-first figure, mediafigure, callout, equation
  box, and titled box on a built page in both themes, each driven into its
  reviewable state first (a wrong answer graded, a model answer revealed, an
  extended description opened), one PNG per component per theme.
- `playwright.config.mjs` sets the same `executablePath` in its shared
  `launchOptions`.

The shim exists because launching Google Chrome directly hangs the run
*after* every test passes: Chrome's crashpad and (on macOS) GoogleUpdater
daemons inherit its stdout/stderr and can outlive it, and Playwright only
finishes closing a browser once both streams hit EOF. The shim points both
streams at `/dev/null` before exec; the CDP transport rides fds 3/4 and is
unaffected.

`PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` stays available as an override when a
specific binary is required — the shim execs it first when set.
`PLAYWRIGHT_SKIP_BUILD=1 npm run test:browser` is the fast path whenever
`public/` is already current from a just-run `npm run build` (`test:browser`
runs every Playwright suite in one server startup; `test:a11y` / `test:e2e`
target a single spec). If the suite ever fails at launch again, the fix is
the shim's candidate list or an executable path — never an install.

## Commits

**A run commits its own files at a green close-out, without asking**. A run is anything a recipe here closes out — a chapter, a
Knowledge Check, a re-review row, a fix pass over finished pages — and green
means that recipe's own gates (`npm test` at least; `npm run ci` where the
change reaches the build or the browser). Stage the files the run changed
and nothing else, by name, never `git add -A`; say in the commit what
moved a baseline. Do not push unless asked.

Outside a run — an exploratory edit, a change left half done, a red gate —
do not commit unless the user asks. Preserve unrelated worktree changes:
another session's uncommitted work stays uncommitted and is named in the
close-out.
