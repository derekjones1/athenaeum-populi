# Re-review campaign (September 22 – October 13, 2026)

The campaign brought every finished book (Biology 2e, Microbiology, Prealgebra 2e, Elementary Algebra 2e, Intermediate Algebra 2e, Precalculus 2e, their knowledge checks, and the math figure-conversion rows) to the standard set by Anatomy and Physiology 2e chapters 1–2. The operative procedure for any later edit is `docs/re-review/README.md`. Biology and Microbiology rows are in `docs/history/biology.md` and `docs/history/microbiology.md`.

## Open at close

Recorded on October 13, 2026, and worked the same day:

- **Grader** (`assets/js/lib/math/check-answer.mjs`, closed): `2(-x-2)`,
  `(-x-2)\cdot2` and `(x+2)(-2)` now grade `form` against `-2(x+2)` under
  `factored-completely` (beside a numeral or a bare variable factor the sign
  goes in front, read against the key: `x(-x-2)` is `form` against
  `-x(x+2)` while a source key `x(1-2x)` grades itself); `expanded-logarithms` reads a
  negated atom or parenthesized sum as a reflection, so `\log_2(-(x-1))`
  passes itself; `no-like-terms` refuses a fraction with a minus opening both
  halves (`\frac{-1}{-1+\cos\theta}`) and an exponent of 1 (`z^1`, also under
  `expanded`, `distributed`, `single-term`). Precalculus 3.7's
  `\frac{8+2t}{300+20t}` stays `single-fraction`: the ask is "find the
  function", the source prints it unreduced, and `reduced-fraction` would
  fail the key against itself. Precalculus 4.4's reflected-log key stays
  formless (a write-the-equation ask, not a re-expression).
- **Engine** (closed): graphed-object arrowheads are 10 × 7 (the 10 × 10 head's
  53° apex lay flat on 10.4's 26.57° line and read as ▼); the axis heads,
  the `figure` arrow marks and the number-line annotation heads took the
  same 10 : 7 proportion the same day (Derek), so every arrow is one shape. A `|` in a label is drawn as a paren-height
  bar (`drawLabelBars`); Helvetica's glyph read as `l`. The cone schematic's
  dashing dropped the last hidden segment on an even count (not an endpoint
  gap); `cone-schematic.mjs` ends every hidden run on a dash, takes
  `rimSamples` / `traceSamples`, and the seven chapter-10 cone specs were
  regenerated.
- **Content** (closed): Precalculus 11.2 (one pair) and 11.3 (two pairs)
  re-posed the "common difference / ratio of that same sequence" fill-ins
  on keyed source exercises (15.8, 18.5, 21.2 → 2.7; −1, ½, −¼ → −½; 0.8,
  4, 20 → 5), blind-solved 3/3. Prealgebra 11.4's landing-point item had
  been re-keyed (8, 6) in 51546f3.

## How the campaign was run

### The README as it stood

Bring every finished book to the standard Anatomy and Physiology 2e
chapters 1–2 set *(September 22, 2026)*, one chapter per request, ticked
off in [tracker.md](tracker.md). Biology 2e and Microbiology are done
(September 24, 2026; their rows are in `docs/history/`), and the four math
books' chapter and knowledge-check rows closed on October 12, 2026 with the
Precalculus checks, and the seven figure conversion rows closed on October
13, 2026 with the Intermediate Algebra rows. The bar is "ideal": a learner can genuinely learn the topic
from the page. When every row of a book is `[x]`, add one line under the
book's subject playbook heading: "Re-reviewed to the A&P standard,
completed <date>."

### Figure conversion rows (the README section)

Decided October 7, 2026: the hand-written inline `<svg>` figures that the
engine CAN draw — coordinate graphs (lines, parabolas, plotted points,
shaded inequality regions, slope triangles) and plain geometry (triangles,
rectangles, trapezoids, circles with radius and diameter, right-angle
marks) — are converted to spec-first `apfigure` figures in their own
tracker rows, run LAST, after the Precalculus rows and the two Precalculus
checks (all seven rows closed October 13, 2026; `figures:status` reports
every math page converted). The queue is the content itself:

The number lines the `numberline` builder could express were converted by
`tools/figures/convert-inline-numberlines.mjs` the same day; what that tool
skipped (decimal tick ranges, annotation arrows, sign charts) is listed in
its `--dry-run` output and stays in these rows.

only when the CNXML image is the one that is wrong. Expect about 6–10k
Opus tokens a figure, so about 1.2–1.8M for the whole backlog.

### Figure conversion rows (procedure as run)

**The row.** One tracker row per book chapter group, each page's figure
count from `figures:status`. One Opus fixer per 15–25 figures (a page with
18 parabolas is one agent), briefed with
`docs/re-review/brief-figure-conversion-math.md` (written on the Prealgebra
chapter 11 row, October 12, 2026; the parent renders every hand svg to
`$SP/figconv/render/<unit>/` first, with `--svg-only`, so the fixer and
the parent compare against the same pre-edit PNGs). Figure work never runs
on Sonnet. The converted figures print numbered axes even where the hand
drawing's grid was unnumbered — the engine convention wins, and the
`ariaLabel` says so.

**Per figure, the fixer:**

1. Renders the page's hand SVGs to PNG:
   `node tools/figures/render-page-figures.mjs <page> $SP/render/<stem> --svg-only`
   and READS each `L<line>.png` beside its `aria-label`. The drawing is the
   authority for what is plotted; the page's prose and exercise tell it which
   equation the drawing is of — check the two agree, and report a drawing
   that contradicts its page rather than "fixing" either silently.
2. Recovers the spec from the SVG geometry: the axis range and tick spacing
   give `xMin`/`xMax`/`yMin`/`yMax` and `unit`; every plotted object becomes
   its analytic primitive (`lines` through the drawn points or by
   slope/intercept, `quadratics` from the vertex and a second point,
   `points`, `regions` for shading, `slopeTriangles`, `segments`,
   `guides`; `figure` kind `polygons` with `edgeLabels`/`vertexLabels`/
   `rightAngles`/`dashedEdges`, `circles` with `radius`/`diameter`). Never
   `smoothCurves`, never a polygon faked from segments, never hand `texts`
   for tick labels (`tickLabels` with `xTickStep`/`xTickFormat`; the lint
   refuses a hand tick row). `ariaLabel` is the old `aria-label`, re-read
   against the new render.
3. Replaces the `<svg>…</svg>` — and its `<div class="ap-figure">` wrapper
   when the wrapper holds only that svg — with the shortcode, one blank
   line on each side:
   ```
   {{< apfigure kind="graph" >}}
   {…}
   {{< /apfigure >}}
   ```
4. Renders the spec (`node tools/figures/render-figure.mjs graph '<json>'`
   prints SVG; to see it, paste the SVGs into a scratch `.md` and run
   `render-page-figures.mjs` on that page, which is how the parent
   eyeballed the legacy conversion gallery) and compares old PNG and new
   PNG image-first: every point, intercept, curve, arrow end, shaded side,
   and label text present and in the same place mathematically. Label
   placement may differ; geometry may not.
5. Gates the page: `node tools/figures/check-figure-overlaps.mjs <page>`
   (clean, and the page's remaining inline count is what the row expects),
   `npm run verify-section -- <page>`, `npm run lint`.

**The parent:** reads every converted figure's spec against its old PNG
(image-first, as in the figure passes — fixers have shipped the wrong
parabola before), runs `figures:status` to confirm each page in the row is
`converted`, runs `npm test`, and runs the browser suite
(`tests/figures.spec.mjs`) once per row, since the spec-first figures
render client-side. Keys and exercises are untouched by these rows, so the
ledger, solve, and errata steps of the loop above do not apply; a drawing
that contradicts its source page is logged in `docs/openstax-errata.md`

## The tracker at close

### Reference: Anatomy and Physiology 2e

Chapters 1–2 are the standard (authored with the full kit and re-reviewed by
Opus on September 22, 2026). New A&P chapters meet it by being authored with
`docs/briefs/anatomy-physiology/run.md`, so they are not tracked here.

### Prealgebra 2e

`content/math/prealgebra` · 11 chapters, 60 section pages, 2 knowledge checks

Never read against the September 22 bar: needs the full checker read AND
the image-first figure pass. Every math row also adds `answerForm` to its
numeric fill-ins that lack one (`brief-math.md` step 3, Derek's decision
September 26, 2026: 2,151 items, chapter by chapter). The check became a
lint error on October 4, 2026, after the last Intermediate Algebra row; the
101 items the rows had left formless (rounding, graph reads, coefficients,
domain lists) took a form then.

| | Chapter | Sections | Fixed | Errata | Commit | Notes |
|---|---|---|---|---|---|---|
| [x] | 1. Whole Numbers | 5 | 134 | 1103–1113 | 923a086 | Math pilot: wrote `brief-math.md` (v2 after a 1.2 trial) and `tools/figures/render-page-figures.mjs`. One Opus fixer per section, 138–158k tokens each (731k total, about double a life-sciences section); Fable solve 108k for 55 items, 55/55 after one adjudication (Jenna 27, source key). Fixes: hint leaks ~55, word-problem/translate retype 47 (`answerForm="decimal"`), figure geometry 5 (1.2 blocks drew 3 rods + 7 ones for 17 + 26; 1.3 circles cut blocks), carry rows over the wrong column 3 (now a lint), model-count alts stating the key 2 (1.5), Try Its restored to source numbers. `ledger:provenance` skipped for math (mislabels MathML source items). Chapter 1 swept; the other 2,151 numeric fill-ins without `answerForm` are fixed row by row (Derek, September 26). |
| [x] | 2. The Language of Algebra | 5 | 141 | 1114–1121 | a4587b3 | Run with chapters 3–11 (one Opus fixer per section, about 130–300k tokens each, about 8.8M for the 55; Fable solve about 1.4M for 1,137 items, 1,137/1,137 agree). 2.1's Honda Fit MPG was invented (33; source 27) and drove a wrong key. Nine in-body items re-asked the example above them and were swapped for source Try Its. New `translation` form on the 7 translate-into-an-equation items (the grader accepted `13=13`); grader fixes in 06e6a70. Follow-up (Derek, September 27, 2026): 2.3's omitted "Model the Subtraction Property of Equality" objective restored — body, nine envelope-and-counter SVGs, both Try Its, a Practice group of two. |
| [x] | 3. Integers | 5 | 246 | 1122–1135 | a4587b3 | 3.3 Practice counter labels stated the count above "what remains?" (parent fix). Number-line arrowheads and label leaks fixed in 3.1. The `x=` label strip in the grader came from 3.5. |
| [x] | 4. Fractions | 7 | 221 | 1136–1146 | a4587b3 | The `\frac{2}{5}\cdot\frac{9}{y}` grader hang came from 4.2 (fixed). Complex-fraction stems printed as slashes (4.3). 4.5 rebuilt Try It fs-id2430566, which prints its answers where its problems belong (disclosed). |
| [x] | 5. Decimals | 7 | 337 | 1147–1163 | a4587b3 | All money, rate and average keys now declare `decimal`. 5.7 corrects √5 ≈ 2.236067977 (the source prints …978). |
| [x] | 6. Percents | 5 | 360 | 1164–1179 | a4587b3 | Percent asks say "including the % sign"; the grader now reports `form` for a bare 4.5 against 4.5%. 6.5 adds `translation` to 9 proportion asks. |
| [x] | 7. The Properties of Real Numbers | 5 | 191 | 1180–1190 | a4587b3 | 7.4 count fill-ins became one multiple choice per source part. 7.5 names the conversion factor on the soda and Kilimanjaro items (the solver found both factors defensible). 7.1's 12 counting items ("how many of these are integers?") became one multiple choice per source part over candidate sets (Derek, September 27, 2026; follow-up commit). |
| [x] | 8. Solving Linear Equations | 4 | 186 | 1191–1197 | a4587b3 | Retype (answerForm) is the top class. The balance-scale figure in 8.1 tipped the wrong way and was redrawn. |
| [x] | 9. Math Models and Geometry | 7 | 571 | 1198–1222 | a4587b3 | Hint leaks printing the translated equation were the top class. 9.1's "find the numbers" Try Its restored as list keys. 9.4's linear/square/cubic Try It is now three multiple choice. 9.6 keys the party hat 128.22 (source 128.2, erratum). |
| [x] | 10. Polynomials | 6 | 173 | 1223–1236 | a4587b3 | The grader's written-arithmetic refusals (`expanded`, `single-term`, `single-fraction`) and `single-power` keys come from this chapter. m81334's media came late, and 10.1 was re-checked against the images. |
| [x] | 11. Graphs | 4 | 205 | 1237–1250 | a4587b3 | 11.1's graph was drawn with invented points (B re-keyed to (−2,4)); `decimal` now takes ordered pairs. 11.3's method-choice fill-ins and 11.4's x = −4 slope item became multiple choice. The 11.4 geoboards were redrawn to match their slopes. |
| [x] | KC `knowledge-check-01-06` | — | 62 | — | 5c15279 | Run with KC 07-11 (September 27, 2026): new `brief-knowledge-check-math.md`; three Opus fixers here (118–156k each), one Opus second checker for both checks (143k), Fable solve 86k for both (122/122 agree). Keys all right; `answerForm` retype was the top class. 6.1's "1/3 to a percent" was keyed 33.333% under an invented rounding ask and duplicated a worked example; replaced by the CDC 2/5 item. Parent kept 4.6's 5 8/11 + 2 4/11 (the only regrouping item) although its stem prints 4.1's key below it (Biology precedent). Fraction and mixed-number percents now grade (c15ba80). |
| [x] | KC `knowledge-check-07-11` | — | 92 | 1251 | 5c15279 | Three Opus fixers (142–215k each). 11.4's slope figure was invented (rise −12/run 6) and 11.3's item had no key; both now redraw Practice Test figures. Five keyed Review Exercises added for chapter 9 coverage; split pairs merged into lists. Footer and callout disclose Janice 9.32 (erratum 1190) and the cone in cm³ (1222). `single-power`/`single-fraction` gaps closed (c15ba80). Floors: min-verified −1, min-replayed −46 (named in the commit). Prealgebra 2e COMPLETE. |

### Elementary Algebra 2e

`content/math/elementary-algebra` · 10 chapters, 71 section pages, 2 knowledge checks

Never read against the September 22 bar: needs the full checker read AND
the image-first figure pass. Every math row also adds `answerForm` to its
numeric fill-ins that lack one (`brief-math.md` step 3, Derek's decision
September 26, 2026: 2,151 items, chapter by chapter). The check became a
lint error on October 4, 2026, after the last Intermediate Algebra row; the
101 items the rows had left formless (rounding, graph reads, coefficients,
domain lists) took a form then. The same sweep adds
`reduced-fraction` to every Simplify fill-in keyed `single-fraction` whose
key has a sum or difference in its numerator or denominator: without it
the grader accepts the unreduced fraction, including the printed prompt
(`brief-math.md`, grader paragraph; Derek, September 27, 2026). Exposed
here on September 27: both knowledge checks (1 and 4); chapter 8 swept.
Factoring asks take `factored-completely` (chapter 7 and knowledge check
6–10 swept).

| | Chapter | Sections | Fixed | Errata | Commit | Notes |
|---|---|---|---|---|---|---|
| [x] | 1. Foundations | 10 | 399 | 1252–1267 | 183e726 | One Opus fixer per section (134–242k tokens each, ~1.72M total); Fable solve ~300k for 195 items, 195/195 after two adjudications on source keys (1.4 Bears 105, ATM fee 16). Retype ~138 and hint leaks ~115 (the parent rewrote 12 hints in 1.4 and 1.7 that stated the sign of the product or quotient). Keys: 0 wrong. 1.6 keys two Try Its right where the source prints −1 and −17/8 (errata 1261–1262, disclosed in the footer). Invented numbers came back in 1.2, 1.3, 1.6 and 1.8; the 1.3 counter and number-line figures were redrawn to the source. 1.10 mixed-unit asks now take one-unit totals (the Prealgebra 7.5 shape), and `unitTotals` learned "8 lbs . 15 oz" and gal/qt. Grader: a numeral fraction now counts as a numeral in a written product under `expanded`. Open: `single-fraction` without `reduced-fraction` accepts unreduced fractions with a sum in the numerator or denominator (72 keys, mostly chapter 8), now in brief-math. Floors: replayed −83, confirmed −1. |
| [x] | 2. Solving Linear Equations and Inequalities | 7 | 330 | 1268–1275 | 6eb6e75 | Run with chapters 3–6 (September 27, 2026): one Opus fixer per section, 33 at once in a rolling window of about 12 (138–247k tokens each, ~6.1M for the 33); one Opus grader agent (~600k) closed nine grader gaps (23de78c); two Opus figure checkers (~350k); 8 Fable solvers (~835k) for 636 items, 636/636 agree after realigning one solver's six-item hash slip. Hint leaks and retype are the top classes. 2.7's z Try It keyed a contradiction for an identity (source, erratum 1275; the page had silently flipped a sign to fit it). 2.6 solve-for items now `v=…` with `solved:v`. 2.1's and 2.4's categorical Try Its became multiple choice. New grader reach: trailing labels (`-7=p`), value forms on inequality/interval bounds (21 keys here). |
| [x] | 3. Math Models | 6 | 417 | 1276–1294 | 6eb6e75 | Translation hints (printing the equation or the second quantity as an expression) were the top class; 3.3's were rewritten twice to the chapter line (method only). 3.2 percent keys now carry `%` with `percent`. 3.1's "find the numbers" Try Its restored as list keys (Prealgebra 9.1). 3.6 Christian keyed `s>1200000` (source says "at least", erratum 1293). |
| [x] | 4. Graphs | 7 | 205 | 1295–1320 | 6eb6e75 | 4.4's omitted geoboard objective restored (16 geoboards, 4 graded items; parent decision on the Prealgebra 2.3 precedent). Hand SVGs without axis numbers redrawn spec-first (4.1, 4.5, 4.7); source Try It graphs restored (4.3, 4.4, 4.6); 4.1's source figure plots (0, −1) for (−2, 3) (erratum 1295, disclosed). The 4.4 figure checker wrongly called source Try It 049 invented and swapped in 051; both are source, parent kept 050/051 in source order. |
| [x] | 5. Systems of Linear Equations | 6 | 193 | 1321–1342 | 6eb6e75 | Ordered-pair keys now take pairs and forms (`(6,9)`, `x=6, y=1` both grade). 5.1's (1, −3) and (0, 0) checks are yes/no multiple choice (source asks yes/no). 5.6 Christy restored to the source's own parts (erratum 1340). 5.5 Rosie's source answer swaps the principals (erratum 1337). |
| [x] | 6. Polynomials | 7 | 433 | 1343–1364 | 6eb6e75 | Polynomial products moved from plain `expanded` to `expanded distributed no-like-terms` (6.3, 6.4, 6.6); `expanded` itself now refuses written products and powers of groups, `single-fraction` refuses `(2x^4)^5`, and reduced monomial terms are required under `distributed` (6.6 remainders). 286 plain-`expanded` items remain across the math books — swept row by row (brief-math step 3). 6.4 replaced three renamed duplicate Practice items with source exercises. Floors: replayed −319, exercises −4 (named in 6eb6e75). |
| [x] | 7. Factoring | 6 | 394 | 1365–1377 | 4b90cb3 | One Opus fixer per section (132–178k tokens each, ~933k); one Opus grader agent (145k) added `factored-completely`: `factored` is shape-only, so "Factor completely" accepted `(2x+4)(x+2)` and `2(x^2+4x+4)` for `2(x+2)^2` (parent find). All 142 of the chapter's factoring asks now take it (101 swapped by the parent, 41 by the 7.4 fixer). Three Fable solvers (~250k) for 180 items, 180/180 agree. Hint leaks (the GCF, the factor pair, the sign conclusion, the trinomial left inside) and retype are the top classes. 7.4 keyed a Try It `(12p-3q)(12p+3q)`, which is not factored completely (source `9(4p-q)(4p+q)`). The source's 9x²+50x+25 non-example with its two Try Its (7.4, parent) and 10x²−34x−24 example (7.5) were restored. 7.3 prints the source's 15y² GCF step as 5y² (erratum 1367). Open: `2(-x-2)` grades correct against `-2(x+2)` (sign convention, not completeness). Floors: replayed −19 (answerForm sweep). |
| [x] | 8. Rational Expressions and Equations | 9 | 241 | 1378–1390 | bfebd95 | Run with chapter 9 (September 27, 2026): one Opus fixer per section, all 17 in a rolling window of about 12 (112–225k tokens each, ~2.6M for the 17); one Opus grader agent (~277k) took the parent's pre-launch probes and six fixer relays (35483b2); three Fable solvers (~330k) for 166 items, 166/166 agree. Hint leaks (printing the factorization, the LCD, the cleared equation) and the `reduced-fraction` sweep are the top classes; no wrong keys. 8.8's six body fill-ins re-asked the worked example above them and are now its source Try Its; 8.7's similar triangles are redrawn to scale with the source's labels and its "Solve similar figure applications" objective is restored; 8.9's Try Its ask for the equation again (`xy=16` now grades equal to `y=\frac{16}{x}`); 8.6's no-solution MCs no longer print the cleared equation. Floors: replayed −82 across both chapters (answerForm sweep). |
| [x] | 9. Roots and Radicals | 8 | 263 | 1391–1404 | bfebd95 | Run with chapter 8. Parent probe before launch: `simplified-radical` passed unreduced fractions (the printed `\frac{4+2\sqrt5}{2}` for `2+\sqrt5`) and `no-like-terms` failed the key `3+2\sqrt2` against itself. The 9.3 fixer found a pre-existing false positive across all four math books: the engine's N() drops a square root over a variable, so `9x` graded correct for `9\sqrt{x}`; the 9.7 fixer found dropped absolute values passing. All fixed in 35483b2; the parent then added `no-like-terms` to the 17 radical-sum keys. Hint leaks (the perfect-square factor, the conjugate product) were 151 of the fixes. 9.6's source Try It √x+3=√(x+5) is restored as a multiple choice (answer "no solution"). Source keys wrong: ∛(162/6) keyed 3∛6 (1399), 6p√102/q² for 6p/q² (1397), four conjugate quotients squared as a whole fraction (1396). |
| [x] | 10. Quadratic Equations | 5 | 133 | 1405–1415 | a424eab | Run with both knowledge checks and Intermediate Algebra chapters 1–2 (September 28, 2026): one Opus fixer per section (158–238k tokens each), one Opus grader agent (~540k over two rounds) fed by parent probes and fixer relays (bed8a48), two Opus figure checkers (~390k), six Fable solvers (~515k) for 471 items, 471/471 agree after realigning a two-item hash swap. Grader: `\pm` answers grade as their branches, unions reach the value forms, the other solution-set notation is `form`, and a `(6u)^{-3}` input that froze the engine is fixed. Solution lists with a radical take `simplified-radical` (alone on a radical-fraction key; `lowest-terms` fails it against itself). 10.4 rounds each length from its exact solution where the source rounds first (20.6, 18.9; erratum 1411, stems pinned). 10.3's 14m²+3m=11 keeps the source's Quadratic Formula key (the worked example above argues it). 10.5's Practice parabola, drawn three times in the body, became source y=−x²−4x+2. |
| [x] | KC `knowledge-check-01-05` | — | 94 | 1416–1420 | a424eab | Four Opus fixers by chapter block (122–189k), one Opus second checker for both checks (141k). Retype was the top class; keys all right. Chapter 2's replacement x−2y=5 exposed a wrong source key ((5−x)/2; erratum 1416): keyed (x−5)/2 and disclosed in footer and callout. 4.2's "which pair is not on the line" re-asked the pairs above it and was removed; the 4.7 boundary-line asks take `solved:y` / the new `line-standard-form`. Footer and callout now say Review Exercises are used where a section's Practice Test is thin or repeats the section page. |
| [x] | KC `knowledge-check-06-10` | — | 63 | 1421 | a424eab | Three Opus fixers (138–173k). All 11 remaining factoring asks now `factored-completely`, and the two GCF asks too (their keys are complete; `2(7y-21)` used to pass). Duplicates of section items replaced by keyed Review Exercises ((2q³)⁴(3q)², (−5)⁻³, √57 ≈ 7.55). 10.5's rendered-graph MC printed the vertex the fill-ins above ask for and became up/down. The fixer's `(6u)^{-3}` probe found the engine hang. Floor: min-verified −1 (√57 rounding ask). Elementary Algebra 2e COMPLETE. |

### Intermediate Algebra 2e

`content/math/intermediate-algebra` · 12 chapters, 70 section pages, 2 knowledge checks

Never read against the September 22 bar: needs the full checker read AND
the image-first figure pass. Every math row also adds `answerForm` to its
numeric fill-ins that lack one (`brief-math.md` step 3, Derek's decision
September 26, 2026: 2,151 items, chapter by chapter). The check became a
lint error on October 4, 2026, after the last Intermediate Algebra row; the
101 items the rows had left formless (rounding, graph reads, coefficients,
domain lists) took a form then. The same sweep adds
`reduced-fraction` to every Simplify fill-in keyed `single-fraction` whose
key has a sum or difference in its numerator or denominator: without it
the grader accepts the unreduced fraction, including the printed prompt
(`brief-math.md`, grader paragraph; Derek, September 27, 2026). Exposed
here on September 27: chapter 7 (38, swept October 3, 2026); chapter 1's 2 were swept on September 28.
The sweep also swaps `factored` for `factored-completely` on every factoring
ask whose key is complete (Elementary Algebra chapter 7, September 27,
2026): chapter 6 was swept October 3, 2026 (its GCF-only asks take
`gcf-factored`), and knowledge check 1–6's seven on October 4, 2026.

| | Chapter | Sections | Fixed | Errata | Commit | Notes |
|---|---|---|---|---|---|---|
| [x] | 1. Foundations | 5 | 227 | 1422–1426 | a424eab | Run with Elementary Algebra chapter 10 and its checks. One Opus fixer per section (171–214k). Hint leaks (122: signs, LCDs, intermediate values) and retype are the top classes; no wrong keys. 1.1's factor tree printed 48 = 2·2·2·3 (fixed to five primes, redrawn). 1.2's absolute values rendered their minus as subtraction (KaTeX spacing), as on 9 other math pages: new lint (error), 52 spans fixed. 1.3 restores the source 3ab² Try It (b = −1/2 = key; replay allowlisted, reconciliation records reworded for EA 1.6, IA 1.3 and Prealgebra 4.5). 1.5 takes `fraction-or-mixed-number` on the mixed-number Try Its (the EA 1.9 shape). |
| [x] | 2. Solving Linear Equations | 7 | 468 | 1427–1449 | a424eab | One Opus fixer per section (165–215k). Retype (170) and hint leaks (137: translated equations, case equations, the reversal) top. 2.2 restored six omitted Try-It parts and the full "find the numbers" lists; 2.3's solve-for items are `v=…` with `solved:v`; 2.4 disclosed three silent source corrections; 2.5's digit-coded "no solution" fill-ins became multiple choice; 2.6 and 2.7 gained ten number lines the prose describes (figure-checked against the source images). Floors: min-exercises −2 (nine items now match their EA twins word for word), min-confirmed −7 (pinned stems unpair the matcher). |
| [x] | 3. Graphs and Functions | 6 | ~315 | 1450–1477 | 366a69d | One Opus fixer per section (183–320k), one Opus grader agent (150k, f2720a8), four Opus figure checkers (~910k), one Opus errata compiler-verifier (184k), two Fable solvers (~135k): 104/104 agree, 16 graphplots and one swapped item re-derived by the parent. No fill-in in the chapter declared an `answerForm`; all now do. Every hand-drawn coordinate graph had unnumbered axes and is now an `apfigure` numbered on the source range. Grader: the line forms refuse unworked numerals (`y=\frac{-3-1}{1-(-2)}x`), and expression function labels (`g(m^2)=`) are stripped. Engine: arrowless lines stop at the grid edge (first-quadrant boundaries crossed the axes; 405 specs re-render). Graphing Try Its are graphplots, as in Elementary Algebra 4.2–4.3. 3.3 gives the vertical-possible line items one neutral pin ("or as $x=a$ if the line is vertical"), because pinning only the `y=` keys told the learner which lines were vertical. Its parallel-line exercise 2x−y=6 through (3,0) passes through its own line (erratum 1462) and is swapped for the y=5 sibling. 3.5's Neal/Krystal MC was mis-keyed Yes (source: No). 3.4 discloses Laura's source answer graph drawing 10x+15y=500 (1468). Floors: min-verified −4 (3.2 slope Try Its restored to source graphs; 3.6 x², −x², −x³ converted), min-replayed −123 (sweep forms reject 97 printed spans in this chapter). |
| [x] | 4. Systems of Linear Equations | 7 | ~285 | 1478–1502 | d994ede | One Opus fixer per section (163–285k), two Opus figure checkers (~310k), one Opus errata compiler-verifier (140k), two Fable solvers (~130k): 121/121 agree, four graphplots re-derived by the parent. No wrong keys. Hint leaks (writing out the system to solve) and retype top; every fill-in now has an `answerForm` except the two dependent-system general solutions (no form fits) and three write-an-inequality asks. Grader (9748449): `110e+360d` parsed as scientific notation, so the source's energy-drink variable `e` graded wrong against itself; a whole-number coefficient, `e`, and a sign now read as algebra. 4.1 and 4.7's 14 hand-drawn graphs are `apfigure`s on the source windows; 4.1's intersecting-lines panel runs to 10 on the y-axis so its line clears the tick numbers. 4.4's dependent-system Try Its ask the source's general solution, pinned "writing $x$ and $y$ in terms of $z$" (the pin tells the learner the case; the how-many MCs it replaced did not). 4.5's row-operation Try It is keyed to the source's sequential part ⓑ, and chained Practice stems stopped printing the item above's key. 4.6's D_y expansion had the source's wrong minor (1491); a note added that four zero determinants do not decide a three-equation system (1492); a collinear fill-in that duplicated the MC below was removed. 4.7 corrects Christy's (55,0) and Omar's (3,2) (1496–1497). Floor: min-replayed −63 (sweep forms). |
| [x] | 5. Polynomials and Polynomial Functions | 4 | ~240 | 1503–1517 | 7636bf8 | One Opus fixer per section (182–263k), one Opus errata compiler-verifier (96k), two Fable solvers (~180k): 119/119 agree, one adjudicated flag. No wrong keys; no figures on the pages. Hint leaks (exponent arithmetic, FOIL lines, synthetic bottom rows) and retype top; every fill-in now has an `answerForm`, the 51 plain `expanded` keys take `expanded distributed no-like-terms`. Grader (9c43d3d): combined-function labels `(f+g)(x)=`, `(f\cdot g)(2)=`, `(\frac{f}{g})(x)=` are stripped (the books print every function-arithmetic answer that way; fixers had pinned "Enter just the polynomial", removed); `no-like-terms` refuses an improper remainder term (unfinished long division); new token `positive-exponents` for "with a positive exponent" on a numeral power. 5.2 restores two half-asked scientific-notation Try Its and replaces two Practice exercises that repeated worked examples. 5.3 rebuilds the Vertical Method layouts one column per power. 5.4 restores the source (f/g)(−3) Try It (an August repair had moved it to −4) as a multiple choice keyed undefined, since g(−3)=0 (source −11, erratum 1514), and corrects (f/g)(−5) to −14 (source "undefined", 1515). Floor: min-replayed −68 (sweep forms). |
| [x] | 6. Factoring | 5 | ~300 | 1518–1531 | 6009d1c | One Opus fixer per section (157–194k), one Opus errata compiler-verifier (104k, 14/14 confirmed), two Fable solvers (~165k): 198/198 agree on the first pass. No wrong keys; the only figures are 6.5's rectangle and triangle, now drawn to scale. Every factoring ask in 6.1–6.4 takes `factored-completely`; 6.5's 44 fill-ins had no `answerForm` and take `decimal` or `lowest-terms`, with units and point-vs-number pins. Hint leaks (the GCF, the factor pair, a and b, the grouped line) and retype top. Grader (96597af): `factored` refuses a sum left unsimplified inside parentheses (`(x-5+2)(x-5+4)`, `(x+3)(x^2-3x+3^2)`; three fixers hit it), and new `gcf-factored` refuses a GCF taken out in part or with the wrong sign (`2(4a^3b+…)`, `4b(-b^2+4b-2)`); swept onto every GCF ask, including Prealgebra 10.6 (28, whose complete keys under plain `factored` passed `2(3a+12)`), Prealgebra knowledge check 7–11 (3) and Elementary Algebra knowledge check 6–10 (2). New lint: a bare command word in math (`checkmark`, three on 6.3). 6.1 keys the 3p³−6p²q+9pq³ Try It 3p(p²−2pq+3q³), where the source's answer ends in 3q² (1518). 6.3's 9y²+24y+16 Try It, whose factorization the source introduction prints, became exercise 36s²+84s+49. Floor: min-replayed −36 (6.5's new forms). |
| [x] | 7. Rational Expressions and Functions | 6 | ~305 | 1532–1540 | df8046c | One Opus fixer per section (161–206k), one Opus errata compiler-verifier (96k, 9/9 confirmed), two Fable solvers (~205k): 167/167 agree on the first pass. No wrong keys. Every fill-in now has an `answerForm` (7.4–7.6 declared none) and the 38 owed `reduced-fraction` additions are in; 7.3's plain `reduced-fraction` passed the LCD-cleared line and is now `single-fraction reduced-fraction`. Hint leaks (LCDs, factored halves, cleared equations, partition numbers) and retype top. Grader (f97b1aa): `solved:<v>` composes — the other tokens read the side $v$ equals — so 7.4's formula keys and 7.5's variation keys (now written `v=…`) refuse an unfinished right side; two fixers hit it. 7.1's R(x)=2 Try It is a fill-in again (nothing required the multiple choice). 7.2's LCD asks pin factored form, and the Practice "new numerator" pair, which printed the LCD key above it, is source exercise fs-id1167829740447. 7.6's Example 1 is one sign chart matching the source figure. Floor: min-replayed −97 (ch7 spans the new forms reject); 7.5's mass item (16 L from 16 kg) allowlisted as a sound coincidence. |
| [x] | 8. Roots and Radicals | 8 | ~375 | 1541–1558 | 5929614 | Run with chapters 9 and 10 (October 3, 2026): one Opus fixer per section (156–208k, ~1.45M for the chapter), one Opus grader agent for the whole run (~250k over seven rounds, 9cdc503), one Opus errata compiler-verifier per batch (115k here, 18/18 confirmed), Fable solvers (~245k): 155/155 agree after one parent-swapped item. No wrong keys. Hint-factual (boilerplate hints naming the wrong method: "multiply coefficients" on add/subtract items, divide-each-exponent hints that dropped the absolute value) is the new top class beside hint leaks; 8.6 and 8.7 declared no `answerForm` and now all fill-ins do. Grader: even roots of a negative radicand drop out of the sample (`x\sqrt[4]{x}`), complex values compare with a tolerance and `\frac{1+\sqrt2 i}{3}` parses, written powers of `i` are refused, estimate chains `6<\sqrt{38}<7` take `decimal`, a leading `\approx` is dropped, exponent arithmetic and `\sqrt{25}` are refused. 8.1's ⁵√−32 Try It was printed by the definition display above it (swapped for the source's ∛−216). |
| [x] | 9. Quadratic Equations and Functions | 8 | ~310 | 1559–1591, 1608–1612 | 5929614 | One Opus fixer per section (167–272k, ~1.73M); 9.8 was skipped by the launch window and run last (README now says to keep a launch list). Fable solvers 153/153 agree on the first pass. No wrong keys; almost no fill-in declared an `answerForm`, now all do. 9.2's completing-the-square asks take `factored-completely` (and EA 10.2's three, the same day); 9.5 rounds each length from its exact solution (20.7 for the source's 20.6, the EA 10.4 ruling; erratum 1577); 9.6's vertex/intercept asks are ordered pairs; 9.7's `vertex-form` now refuses uncombined constants (grader, so the 24 corpus keys gain it). 9.8 had no figures: four graphs, two sign tables and two graph-it items added and checked by an Opus figure checker. Grader: `simplified-radical` checks interval endpoints one by one; `factored` refuses `(p+\frac{\frac14}{2})^2` and `(a+(-10))^2`. Solver notes found two repeats the fixers missed (9.6 min of x²−8x+12, printed by a graph-MC above; 9.7 vertex of x²+2, Example 9.53's table): swapped for unused source exercises. |
| [x] | 10. Exponential and Logarithmic Functions | 5 | ~265 | 1592–1607 | 5929614 | One Opus fixer per section (148–287k, ~1.16M), one Opus figure checker (~275k, 26 figures + 9.8's 7), Fable solver (~142k): 115/115 agree after one remapped stem. No wrong keys. 10.1–10.3 had bundled ⓐⓑⓒ triple answers: split into one item per part (some Try It parts dropped for the three-in-a-row cap); 10.1 and 10.2 restored the worked examples' missing graphs and point tables; the 14 convert-form items in 10.3 stayed multiple choice, then became fill-ins on October 3 after the grader learned to read a conversion's base, exponent, and number (`exponential-form` had passed `64=64` and `64=2^6` against `64=4^3`; new `logarithmic-form`). Figures: curve arrowheads sat on the axis arrowheads and on each other (trimmed with `from`/`to`); graph-core's base-below-1 log now trims. Grader: shape tokens apply per tuple coordinate, `exact-log` takes either order, `expanded-logarithms` refuses `\log_2 x^4` and `\log 10000`. 10.3's "watts per square inch" (also in 10.5's source and the IA KC 7–12 item, fixed) is erratum 1600. 10.2–10.5 got Key terms on October 3 (10.2–10.3 from the module glossary, 10.4–10.5, which have none, from the section's `<term>` markup). |
| [x] | 11. Conics | 5 | ~265 | 1613–1628 | b42d5f1 | Run with chapter 12 (October 4, 2026): one Opus fixer per section (233–279k, ~1.3M), one Opus grader agent for both chapters (224k), two Opus figure checkers (~570k), one Opus errata compiler-verifier (142k, 27 drafts → 25 entries, 0 rejected), Fable solvers (~335k for both chapters): 205/205 agree, then 7 re-hashed items answered by the parent. No wrong keys. The pages had no figures (footer: "omitted … complex source figures"): 77 `apfigure`s restored — every worked example's graph and the concept figures, never an answer graph; 11.5 also graphs Examples 11.35–11.38, which the source solves only algebraically (disclosed). The figure checkers made 35 legibility fixes and found no math errors. Retype (no fill-in in 11.2–11.5 declared a form) and hint leaks top; intercept and solution lists became `unordered` (a reversed pair graded wrong). Grader: a written-in zero shift `(x-0)^2` is `form` in the three conic tokens; `y=3(y+1)^2+4` no longer passes against the bare sideways key (a label never occurs on its own value side); `(\pm3,\pm4)` expands to its four points. 11.4's Example 11.31 printed b=4 (its steps and equation give 2; erratum 1624). Leaks the blind solve found and the fixers missed: three "write in standard form" MCs whose correct option printed the vertex asked next (now fill-ins under `vertex-form`/`conic-standard-form`); 11.2's graphplot stem printed a later item's key and 11.3's Try It printed a Practice item's (both items dropped). |
| [x] | 12. Sequences, Series and Binomial Theorem | 4 | ~240 | 1629–1637 | b42d5f1 | Run with chapter 11: one Opus fixer per section (162–223k, ~0.8M). No wrong keys; all 17 binomial expansions take `expanded distributed no-like-terms` (plain `expanded` passed `…+8+8`). Retype and hint leaks top (hints printed a₁, r, d, coefficient rows); is-it-arithmetic MC hints were worded by key. Grader: subscripted labels (`a_n=`, `a_{27}=`, `S_{30}=`) are stripped before every form token (the keys' own answerDisplay spelling graded `form`); a labelled value is judged on its value alone, closing 95 corpus prompts that passed behind a `y=` label; `summation` compares finite sums term by term (it compared totals, so `\sum_{n=1}^{5}n` passed for $1-4+9-16+25$), so 12.1's three Practice summation MCs are fill-ins again; an engine leak where one `a_{n-1}` grading left `n` bound for the rest of the page is closed. 12.4: the source repeats its (x+y)^5 Try It (one dropped), and three Try Its were printed with renamed letters by the pattern table and Example 12.31 (swapped for source exercises (x+5)^3, (3x+4y)^5, the 7th term of (x−y)^11); (2x−3)^4 kept (every unused Pascal exercise has the same leak). Floors: min-replayed −166 (both chapters' new forms reject printed spans, traced per page), min-exercises −2 (11.3 and 12.4 drops). |
| [x] | KC `knowledge-check-01-06` | — | ~75 | 1638–1640, 1646 | 462d000 | Run with KC 7–12 (October 4, 2026): three Opus fixers by chapter pair (169–191k, ~550k), one Opus second checker for both checks' 28 replaced or parent-changed items (182k, 0 defects), one Opus errata compiler-verifier (104k, 9 drafts → 8 entries), Fable solvers (~140k for both): 55/55 after one adjudication. Keys all right but one: the blind solve answered Sara's costume budget 55.55 where the source keys "at most \$55.56" (18 × 55.56 is over the \$1,000 budget; erratum 1646): re-keyed, asked "without going over", disclosed in callout and footer, and a round-down rule in math.md. Retype was the top class (every fill-in now declares a form; the seven `factored` asks are `factored-completely`). Six items repeated a section-page item and are keyed Review Exercises (2.6, 2.7, 4.5 — now the augmented matrix's first row — 4.6 ×2, 6.3). 3.2's graphplot answer display printed 3.3's key; 3.5's domain MC offered the range key directly above the range MC (parent). Smaller/larger solution pairs (2.7, 6.5) are one unordered item. Two items are now hash twins of Elementary Algebra knowledge check 6–10 (9s²−12s+4, 3x²−75y²). |
| [x] | KC `knowledge-check-07-12` | — | ~95 | 1641–1645 | 462d000 | Five Opus fixers, one per chapter but 7–8 together (157–217k, ~940k); 64/64 agree on the first pass. No wrong keys. Retype and duplicates top: 7.2 ×2, 8.7's domain/graph/range set, 11.1's circle pair, 12.2, 12.4 ×2 replaced by keyed Review Exercises; 12.3's MC sat directly above "find the common ratio" of the same sequence. 9.6's "which graph" MC labelled its options with the vertex and maximum the fill-ins above ask: now a graphplot (the source asks to graph it). 11.3's two ellipse MCs drew the correct ellipse a few pixels wide on a ±50/±90 window forced by a forgot-the-square-root distractor; redrawn on ±10 with distractors that fit (parent, rendered). 9.1–9.4's four smaller/larger pairs and 11.5's elimination pair are one unordered item each; shared "For the next N questions" lead-ins are folded into every stem (both checks). Footer discloses the "watts per square meter" correction (erratum 1600). Three fixers rewrote the whole file with Python splices while others edited (nothing lost; the addendum now says Edit tool only). Floors: min-exercises −9 (seven merged pairs across both checks, two cross-book hash twins), min-replayed −56 (KC 1–6 −33, KC 7–12 −23: the new forms reject printed spans). Intermediate Algebra 2e COMPLETE. |

### Precalculus 2e

`content/math/precalculus` · 12 chapters, 73 section pages, 2 knowledge checks

Never read against the September 22 bar: needs the full checker read AND
the image-first figure pass. Every math row also adds `answerForm` to its
numeric fill-ins that lack one (`brief-math.md` step 3, Derek's decision
September 26, 2026: 2,151 items, chapter by chapter). Since October 4,
2026 it is a lint error everywhere but the open rows below: each row deletes
its chapter from `VALUE_FORM_SWEEP_PENDING` in `tools/lint/lints.mjs` and
clears what `npm run lint` then reports. The same sweep adds
`reduced-fraction` to every Simplify fill-in keyed `single-fraction` whose
key has a sum or difference in its numerator or denominator: without it
the grader accepts the unreduced fraction, including the printed prompt
(`brief-math.md`, grader paragraph; Derek, September 27, 2026). Exposed
here on September 27: chapter 1 (2 items) and chapter 3 (1).

| | Chapter | Sections | Fixed | Errata | Commit | Notes |
|---|---|---|---|---|---|---|
| [x] | 1. Functions | 7 | ~310 | 1647–1664 | 78a623f | Run with chapter 2 (October 4, 2026): one Opus fixer per section (210–314k, ~1.84M), one Opus grader agent for both chapters (206k over two rounds, 638010d), three Opus figure checkers (~800k for both), one Opus errata compiler-verifier (140k, 27/27 confirmed), two Fable solvers (~170k): 68/68 after one hash-slip remap, two graphplots and one re-made item answered by the parent. One wrong key: 1.2's World Population domain is $[1950,2000]$, the years the source graph draws (source $[1950,2002]$, erratum 1648). Hint leaks and retype top (every fill-in now has a form; chapters 1–2 left `VALUE_FORM_SWEEP_PENDING`). 31 multiple choice items that existed only because the grader once could not take interval notation became fill-ins (1.1 3, 1.2 13, 1.3 3, 1.4 4, 1.6 6, 1.7 2 → 4); graph-read estimates (1.2's population range, reverted after the solver read 46–48 million as defensible) and categorical asks stay multiple choice — now a brief-math rule. Figures: 1.3's $g(t)$ example was the wrong parabola and its closed-domain quartic dipped to −0.64 where the source touches 0 (refit); 1.5's exponential dipped below the axis; the checkers moved ~40 arrowheads off tick digits and axis arrows (1.4's $f$ still meets the "−5" digit as in the print — no clean spec without an engine tick-label option). 1.3 hints used calculus ($f'(x)$, "critical point"). Grader: radicals over $x-5$ sampled inside the key's domain (the rationalized 1.4 key graded wrong, and $\sqrt{x-50}$ passed against $\sqrt{x-5}$ — a parent attack), `reduced-fraction` beside a radical, radicand like terms, chained `y=f(x)=` labels, $\sqrt[3]{8}$ left unevaluated is `form`. 1.7's domain-of-the-inverse Try It prints its answer by design (replay allowlisted); 1.6's Try It 5 stems print Try It 3's key 170 lines below it (source sequence, kept). Floors: min-verified −3 (1.6 intercepts as ordered pairs, 2.2 restored source stem), min-replayed −207 (−111 these pages' new forms; −96 already at HEAD from b3007af's forms), min-exercises +2. Closed October 6, 2026: engine knockout, digit relocation, `xTickOffset`, and `faint` polar strokes; 7.4's and 8.8's hand-drawn ticks and 8.3/8.4's grids re-authored. |
| [x] | 2. Linear Functions | 4 | ~145 | 1665–1673 | 78a623f | Run with chapter 1: one Opus fixer per section (196–328k, ~0.97M). No wrong keys; 2.4's regressions recomputed by least squares, all right. Every linear-model key takes `slope-intercept-form` (refuses an unworked slope); grader: `point-slope-form` refuses $y=-3x$ unless the key's point is the origin, and `slope-intercept-form` strips a bare function letter (`d=100-10t`) and refuses `2(x-0)`, `2x+0`. 2.2's Practice graphplot repeated the body Try It $4+2x$ (now source exercise fs-id1165135191668), and its perpendicular-line answerDisplay named the new line $p(t)$, the given line's name (parent). 2.3's common-cold year is pinned "Round to the nearest year." (erratum 13's second remedy; the fixer's pin naming 2005 broke the source-key match). 2.4's correlation question printed $r=-0.998$ in its stem. Eight 2.2 errata, among them a solution alt giving $k(x)=\tfrac23x-3$'s intercept as $(4,0)$ and figure 023 drawing $3x+6$ for an example on $3x+3$. Figure checker C (303k) fixed ~30 arrowhead, window, and label defects. |
| [x] | 3. Polynomial and Rational Functions | 9 | ~480 | 1674–1684 | e82890b | October 4, 2026: one Opus fixer per section (175–346k, ~2.32M), one Opus grader agent over two rounds (~390k), four Opus figure checkers (~975k), one Opus errata compiler-verifier (129k, 12/12 confirmed → 11 entries), one Fable solver (89k): 53/54 agree plus one adjudication, one item answered by the parent. One wrong key: 3.4's Try It graph is the source's "function of degree 9" (the pinned prompt) and its drawing agrees — the zero at 3 is flat over 2.5–3.5 and $0.001(x+5)^3(x+1)^2(x-3)^4$ fits both peaks (42, 15), while multiplicity 2 forces the second to ~103 — so the source solution's multiplicity 2 at $x=3$ is the defect: re-keyed 4, figure refit to the drawing, erratum 33 amended (it had sided with 7). Retype top (every fill-in now has a form; 89 lint exposures cleared), then figures (3.3's Example 8 was the wrong cubic, four 3.3 curves and 3.4's panels refit to the source, holes drawn on reduced rational curves, arrowheads off digits), then hint leaks. Five workaround MCs → fill-ins (3.2 x-intercept count; 3.4 domain, multiplicity, two turning-point counts); 3.1's two "count real/nonreal solutions" graph exercises restored; 3.7 Try It 7's repeated asymptote asks → its source intercept asks. Grader: `no-like-terms` reads numeral groups at any depth and refuses $i$ in a denominator; `expanded` passes a bare numeral and refuses a sign stacked on a one-term group; reduced remainders under `expanded`/`distributed`; `single-term` reduces fraction coefficients; `simplified-radical` reads radicand fractions (nested, unreduced, zero terms) and refuses a top-level `+0`; `radical` serves $\sqrt{\frac{V}{4\pi}}$; interval unions of 3+ pieces match in any order (correct entries had graded wrong); `f(x)\ge k` for an interval key gets the interval nudge. verify-answers no longer reads "how many $x$-intercepts" as an intercept ask or "standard form, $a+bi$" as a rewrite. Floors: min-verified −1 (3.8 cone stem restored to source wording), min-replayed −128 (ch3 pages 240→98 as new forms reject printed spans; grader +14 elsewhere), min-exercises +3. |
| [x] | 4. Exponential and Logarithmic Functions | 8 | ~440 | 1685–1700 | b0a5e8e | October 4, 2026: one Opus fixer per section (185–318k, ~1.95M), one Opus grader agent over two rounds (352k), three Opus figure checkers (~865k), one Opus errata compiler-verifier (144k, 17/17 drafts → 14 entries; the parent added 1699–1700), one Fable solver (127k): 78/79 agree plus one adjudication (the solver mis-rounded its own seal fit). No wrong keys. Not one of the 174 fill-ins declared a form: every one now does (53 lint exposures cleared). Hint leaks and retype top, then figures (arrowheads on axis arrows and tick digits, labels beside the wrong curve, 4.2's swapped $2^x$/$2^{-x}$ labels, 4.7's $k<0$ panel labels copied from a wrong source figure, erratum 1700). Workaround MCs → fill-ins: 4.2's asymptote, 4.3's three convert-to-log-form, 4.5's six expansions. Leaks: 4.3's two Try Its worked by examples above swapped for keyed exercises; 4.2's $h(x)=2^x+3$ trio, worked by the body, swapped for the $3(4)^{-x}+2$ end-behaviour pair; 4.4's shift panel drew the graphplot's function (redrawn $d=3$). 4.8's 2004 cellular value is 62.85 (the source prints 62.852; a parent refit reproduces the published logistic constants only from 62.85, erratum 1694); regression keys rounded to the places the stem now pins. 4.1 restores the source's $N$ for the wolf model. Grader: new `exponential-model` (22 corpus keys) and `natural-log`; `expanded-logarithms` refuses reducible and composite arguments and coefficient arithmetic; `single-logarithm` refuses unfinished argument arithmetic; `exact-log` takes the source's $\ln\frac{1}{\sqrt2}$; tiny constants compare relatively (a $3.77\times10^{-26}$ key accepted $10^{-30}$); a log of a negative is non-real ($\ln x$ had graded correct against $\ln(-x)$). Tools: source-keys reads `1{,}000` as one number (+9 corpus-wide); verify-answers samples log identities on the real domain only. Open: `expanded-logarithms` grades $\log_2(-(x-1))$ `form` against itself; graph-core gridlines start at `xMin`, not at step multiples (closed October 4, 2026 in the engine: gridlines anchor at step multiples and a thinned step divides the tick step — 62 Precalculus graphs redrawn; one spec edited, 3.4's zoomed box-volume window, which needed `xGridStep: 0.2`). Floors: min-exercises −1 (4.2 trio → MC pair), min-replayed −101 (ch4 pages 195→94 as new forms reject printed spans; grader 0). |
| [x] | 5. Trigonometric Functions | 4 | ~230 | 1701–1703, 44 amended | dae6c53 | Run with chapter 6 (October 4, 2026): one Opus fixer per section (252–323k, ~1.17M), one Opus grader agent over two rounds (~250k), four Opus figure checkers for both chapters (~965k), one Opus errata compiler-verifier (127k, 14 drafts → 13 entries, 0 rejected), one Fable solver for both chapters (101k): 73/73 agree on the first pass. No wrong keys. Unlike chapters 1–4 most fill-ins declared a form, but the trig tokens alone passed written arithmetic, so retype (compositions: `evaluated-trig simplified-radical`/`lowest-terms`, `radians single-term`; every slash key rewritten with `\frac`) and hint leaks (reference-angle values, quadrant signs) top, then figures: no rotation arc on 5.1–5.3 had an arrowhead (direction unreadable), 5.2's α, β and t were drawn on the reference wedges, 5.2's reference-angle panels lacked the source's dashed quadrant-I ray. Grader (G1–G10): a bare `240` against `240^\circ` is `form`; `degrees` refuses `\frac{720}{3}^\circ`; `single-term` refuses compound fractions and fractions over 1, reads interval endpoints and passes `0`; `evaluated-trig` refused nothing typed as `\cos45^\circ` (word-boundary bug, which also let `\ln1` pass `evaluated-logarithm`); sec/csc/cot compare by sampling; `single-trig-function` requires the key's function and argument (the cofunction prompt passed). Engine: figure-mode circles take `from`/`to` arcs (5.4's elevation/depression marks and 5.1's rotation arc had been faked from chords). 5.2's special-angles unit circle and its table sat directly above the $\tfrac{5\pi}{3}$ Try It they answer (source placement): moved below it, disclosed. 5.3's (tan t)(cos t) MC is a fill-in; 5.4's Exercise 29 reused Example 5's triangle (now Exercise 15). Floors: min-exercises −1 (5.3 duplicate pair → one item), min-replayed −44 for both chapters (+5 grader; −49 on these pages as new forms reject printed spans: 5.2 13→7, 5.3 4→1, 5.4 18→16, 6.1 21→6, 6.2 26→8, 6.3 5→0), min-verified +1. |
| [x] | 6. Periodic Functions | 3 | ~185 | 1704–1713 | dae6c53 | Run with chapter 5: one Opus fixer per section (285–353k, ~0.98M). No wrong keys. 6.1 and 6.2 declared a form on fewer than half their fill-ins; sinusoid formula keys take `no-like-terms` (now read inside the trig argument). 6.3's Try It keyed the equation `\cos^{-1}(0.8776)=0.5`, so the learner's `0.5` graded wrong (now asks for $b$). Figures: 6.2's graphs rendered as strips up to 2,900 px tall, secant branches ended mid-air; 6.1's 101 π labels had no anchor (printed half a label right of their points); 6.3's sine/arcsine and cosine/arccosine overlays drew the full waves while saying "mirror images" (now on the restricted domains), and y = x and curve labels sat beside the wrong curves. Leaks: 6.2's \|cot x\| answer graph and two cot-MC option descriptions printed the asymptote key π; 6.3's arccos Practice graph sat above its domain/range asks. 6.2 corrects six source statements (tangent domain for odd $k$, secant a quarter period from cosecant, shifted sec/csc parity, Example 4's secant, Example 7's missing domain/range, cotangent decreasing on its domain; errata 1706–1711). 6.2's "rewrite so every argument is positive" stays multiple choice (no token refuses the retyped prompt; one item, no new token). Open: curves still cross a tick digit on 6.1 (L75, 308, 342, 369, 427, 529, 633 — the 1.4 "−5" case; needs an engine tick-label option). Closed October 6, 2026: engine knockout, digit relocation, `xTickOffset`, and `faint` polar strokes; 7.4's and 8.8's hand-drawn ticks and 8.3/8.4's grids re-authored. |
| [x] | 7. Trigonometric Identities and Equations | 6 | ~225 | 1714–1726 | 0bb611a | Run with chapter 8 (October 5, 2026): one Opus fixer per section (235–414k, ~1.70M), one standing Opus grader agent for both chapters (263k, G1–G17), eight Opus figure checkers for both chapters (~1.67M; two here, ~455k), one Opus errata compiler-verifier (177k, 22 drafts + 4 parent items → 22 entries, one amendment), one Fable solver for both chapters (164k): 91/91 agree, plus one parent-solved swap. No wrong keys. Hint leaks and retype top (identity simplifications passed the retyped prompt under `evaluated-trig` or `expanded` alone). Two new tokens: `no-trig-products` (product-to-sum, power reduction, sum formulas expanded) and `trig-product` (sum-to-product), so 7.3's two power-reduction and 7.4's two sum-to-product workaround MCs are fill-ins, as are 7.2's four cofunction/reduction MCs under `single-trig-function`; a "rewrite in terms of $\sin x$ and $\cos x$" key takes `expanded no-trig-products no-like-terms`. Leaks: 7.6's $a=10$, $c=0.5$, $p=2$ Try It printed in the body (swapped for the keyed spring exercise, key 15.5 where the source prints 15.4, erratum 1726); 7.3's $10\cos^4x$ Try It, ten times the $\cos^4x$ example above it, swapped for $\cos^4x\sin^2x$ (found by the solver); 7.2's true/false tan$(u-v)$ item printed by the Key Equations table; 7.5's $4\sin^2x-2=0$ doubled Example 4. 7.2–7.4's multiple choices printed raw TeX (options with no `$…$`; now a lint error). 7.6's 27 figures redrawn (six were 1,100–3,000 px tall; the source's $\tfrac{3\pi}{2}$ tick, erratum 1722). 7.5's Ferris value 1.2512 (source 1.2522, erratum 1720). Grader (both chapters): a Greek-letter label strips; `no-like-terms` reads every group, degree-marked arguments, $\pi$ products, numeral powers; `simplified-radical` takes nested radicals; a general solution in $\pm k\pi$ grades equal. Open: curves through tick digits (checkers hand-drew ticks on 7.4's sound wave and 8.8; an engine tick-label gap would retire that). Floors: min-confirmed −1 (7.6 swap), min-replayed −92 (ch7 105→73, ch8 246→184 as new forms reject printed spans; grader +2), min-verified +1. Closed October 6, 2026: engine knockout, digit relocation, `xTickOffset`, and `faint` polar strokes; 7.4's and 8.8's hand-drawn ticks and 8.3/8.4's grids re-authored. |
| [x] | 8. Further Applications of Trigonometry | 8 | ~280 | 1727–1735, Figure 9 note amended | 0bb611a | Run with chapter 7: one Opus fixer per section (217–282k, ~2.03M), six figure checkers (~1.22M). No wrong keys. Figures top: 8.1's triangles printed measures where vertex names belong and drew no marked parts (22 redrawn, exact arcs), 8.4's polar grids drew as heavy as the curves (dashed, broken around labels; 32 source point labels restored), 8.6–8.7's orientation arrows off the curve or on axis arrowheads, 8.8's $u-v$ parallelogram drew the $u+v$ diagonal — the old "faithful reproduction" not-erratum note had read the page's drawing as the book's (amended). Retype: every vector key now `expanded no-like-terms`; polar-form products and roots `simplified-radical no-like-terms`; rectangular-to-polar pairs `evaluated-trig radians simplified-radical no-like-terms`. 8.4's max-$\lvert r\rvert$ double key (θ = 0 and π) now asks for the maximum of $r$; 8.3's two identify-the-conic MCs printed the fill-in above. 8.6's Analysis "restricted to $t>0$" is $x>0$ (erratum 1731); 8.7's home-run figure lands at 570 ft against the computed 615 (erratum 1733). Open: polar grid rings have no faint style (8.3 checker), so tick digits under rings stay struck through. Closed October 6, 2026: engine knockout, digit relocation, `xTickOffset`, and `faint` polar strokes; 7.4's and 8.8's hand-drawn ticks and 8.3/8.4's grids re-authored. |
| [x] | 9. Systems of Equations and Inequalities | 8 | ~260 | 1736–1753 | 16a4383 | Run with chapter 10 (October 6–7, 2026; a session limit killed the last checker and the parent mid-run, resumed the next day): one Opus fixer per section (219–335k, ~2.15M), one standing Opus grader agent for both chapters (335k, G1–G11, 0be8cc0), eight Opus figure checkers for both chapters (three here), one Opus errata compiler-verifier plus a follow-up verifier (91k), one Fable solver for both chapters (119k): 54/60 agree, 6 alternate spellings adjudicated (each grades correct under its form). One unreduced key (9.7's $-\tfrac{57}{209}$ → $-\tfrac{3}{11}$, value right). Retype and hint leaks top (every slash key → `\frac`; 114 lint exposures cleared across both chapters); a dependent-system general solution keys `no-like-terms` (grader: `expanded` passes a finished monomial). Ruling: a dependent-system word problem whose source prints only "infinitely many solutions" stays a how-many multiple choice (9.2's salary problem reverted from a general-solution fill-in; 9.8's kept). 9.3's split $x^2+y<9$ vertex fill-in was read off its recognition MC's graphs: re-posed as the boundary radius of the unkeyed sibling $x^2+y^2<4$ (floor 2; brief rule). Figures: 9.1's independent panel labels the true crossing $(\tfrac73,-\tfrac13)$ (erratum 1736), 9.2's Example 2 plane is $y=-1$ (1737), 9.3's "four solutions" panel showed three, 9.8's Sarrus figure lacked the separator bar and its dependent-planes line ran past both planes. 9.6 discloses four silently corrected source slips (1749–1752). Grader residuals open: `\frac{-1}{-1+\cos\theta}`, `z^1`, `\frac{2x}{x^2+1}-\frac{4}{x^2+1}` pass `no-like-terms`. Floors: `--min-replayed` 7454 → 7276 across both chapters (printed spans now refused by form), `--min-exercises` +1 (9.8). |
| [x] | 10. Analytic Geometry | 5 | ~300 | 1754–1766 | 16a4383 | Run with chapter 9: one Opus fixer per section (344–460k, ~1.95M), five figure checkers (rot 157k, polar 176k, hyperbola re-run 156k after a session limit). No wrong keys. Retype top: general-form conic keys take `expanded distributed no-like-terms`, polar-to-rectangular keys `expanded no-like-terms`, parabola keys `parabola-standard-form no-like-terms` (the token alone passed an unworked $4p$). Leaks: 10.3's eight follow-up stems printed the previous key ("rewritten in standard form as …"; now "For the same parabola …"), 10.2's three likewise; 10.2's 27 hint leaks. Swaps: 10.1 P2, 10.4 Try It 2 ($6x^2+2\sqrt3xy+4y^2-21=0$), 10.5 #33 → #41. 10.2's hedge items pinned "vertices on the x-axis" (source orientation unstated, erratum 1758). Figures: 10.1's focus panels and Examples 5–6 lacked the source's centre, named and dashed axes (7 figures); 10.3's eight latus rectums restored and its derivation point moved off the latus rectum; 10.4's x′/y′ labels floated mid-figure; 10.5's schematic gained PF = PD tick marks and the right angle. Errata include two comet keys whose hyperbolas are not focused at the sun (1765–1766). Engine notes open: near-equilateral arrowheads read as ▲/▶ on a 26.57° line (10.4); Helvetica draws "|" like "l", so 10.3's $|2p|$ labels read "l2pl"; the cone schematic's hidden parabola branch stops ~7 px short of the rim. |
| [x] | 11. Sequences, Probability and Counting Theory | 7 | ~175 | 1767–1785 | 16559e8 | Run with chapter 12 (October 12, 2026): one Opus fixer per section (172–219k, ~1.37M), one standing Opus grader agent for both chapters (155k, two rounds, G1–G3, 7edbe53), two Opus figure checkers here (~227k of ~818k for both), one Opus errata compiler-verifier for both (168k, 26 drafts → 25 entries, one dismissed and recorded), one Fable solver for both (121k): 72/77 agree, 5 flags adjudicated for the key. No wrong keys. Retype top (every fill-in now has a form: counts `decimal`, fraction lists `lowest-terms` with `\frac` keys — a slash key grades `form` against itself — evaluate asks a value form because the engine evaluates factorials and finite sums), then hint leaks (counting hints printed $5!$, $P(15,9)$, the full $C\cdot C\cdot C$ setup). Five "find its initial term $a_1$" fill-ins (11.1, 11.2 ×2, 11.3 ×2) removed: the key is the first listed term (a parent find, `--min-exercises` −5). 11.3's hits formula keyed bare under `exponential-model` (the `P_n=` key graded a learner's $a_n=$ entry incorrect); 11.5's Diane example reads "which sweater to wear" (the source counts 2 sweaters, erratum 1780); 11.6's Try It 2a $(x-y)^5$, the sign twin of the $(x+y)^5$ example above it, → source $(4x-3y)^5$; 11.7's spinners redrawn (labels ran into the rim) and "1 other toy" → 4 (erratum 1784). Grader: `slope-intercept-form` strips a subscripted label (`T_n=`); `solved:a_n` is not a token (keep `no-like-terms`). Floors: `--min-replayed` 170 → 116 on these pages (new forms reject printed spans). |
| [x] | 12. Introduction to Calculus | 4 | ~175 | 1786–1791, 80–83 and 85 amended | 16559e8 | Run with chapter 11: one Opus fixer per section (199–284k, ~0.92M), three Opus figure checkers (~591k). No wrong keys. 12.2's two "identify $a$ / $f(x)$ / $L$" triples printed their own keys and repeated Examples 1 and 4 → five keyed source limits (one, $\lim_{x\to2^+}(2x-[x])=2$, trips the printed-key check because the approach point is the key, so $\tfrac{-5x}{x^2-1}$ stands in); its Q&A's $x^2+6x+8$ is $x^2-6x+8$ (erratum 1787, disclosed); one-sided limits asked in words. 12.3: the slips of errata 80–83 corrected and disclosed; the parking-garage graph follows the text's rule (erratum 85 amended); the three "which condition fails" MCs offer one option per condition; a limit fill-in split from its verdict MC. 12.4: Example 5 printed $-h^2$ for $-16h^2$ (erratum 1790); the $s$–$t$ graph marked (1,55), (3,55) where $s=54$ (erratum 1791); the car's average-velocity fill-in restored; the ball Try It pins "in ft/s" — any "second"/"sec" wording in a pin drops its source-key match (the matcher reads the word as a number). Figures: 12.1's sine windows resampled through the exact peaks ±3 (the fixer's even-x sampling undershot them), 12.3's nine condition figures relabelled and its Practice cubic refit, 12.4's vertical tangent, zoom close-up (now a framed `figure`), interval bars, and twelve `yUnit` windows redrawn. Grader: a numeral power right after `\pi` is read (`4\pi(3)^2` is `form` against `36\pi`). Floors: `--min-replayed` 41 → 35 here; `--min-exercises` 12.2 −2, 12.3 +1, 12.4 +1. Tooling note: `render-page-figures.mjs` renders inline SVG and display math only; checkers render `apfigure` specs with a helper over `render-figure.mjs`. |
| [x] | KC `knowledge-check-01-06` | — | ~67 | 1792–1795 | 2a3fa1c | Run with KC 7–12 (October 12, 2026): four Opus fixers by chapter block (165–191k, ~0.70M), one Opus second checker for both checks' 17 replaced or converted items (145k, 0 defects), one Opus figure checker for both (132k), one Opus errata compiler-verifier for both (134k, 14/14 confirmed → 1792–1805; the parent added 1806), one standing Opus grader + lint agent for both (196k, G1–G9 + the `\sqrt17` lint), one Fable solver for both (101k): 56/56 agree plus 10 flags adjudicated for the key. No wrong keys here. Retype top (every fill-in now has a form; 25 lint exposures cleared; `VALUE_FORM_SWEEP_PENDING` is now empty and its test fixture asserts the check fires), then leaks: 1.3's increasing/decreasing MC pair offered each other's keys and 1.2's domain and 1.6's absolute-value MCs existed only for the old grader → four fill-ins; 3.4's multiplicity stem printed a member of the zeros key above (→ Chapter Test fs-id1165135453256); 1.5's two even/odd items repeated the section Practice (→ Practice Test items); 5.2's sin π/3 repeated the section Try It and 5.3's tan π/4 stem printed 5.2's reference-angle key (→ sin 5π/4, tan(−t)); 4.8 gained its only other keyed exercise (fs-id1761662) after the table MC moved to 4.7. Figures: the 1.3 parabola refit to the source image (a = 7/8, y-intercept 1.5). Neither check carried a `<small>` provenance footer: both now do (addendum rule). Floors: min-verified −2 (the 5.2/5.3 swaps), min-replayed −82 (retyped spans form-rejected). |
| [x] | KC `knowledge-check-07-12` | — | ~97 | 1796–1806 | 2a3fa1c | Six Opus fixers, one per chapter (177–224k, ~1.17M). One wrong key: 9.3's four-point intersection list wrote `\sqrt17`, which the grader read as √1·7 (braced, `simplified-radical`; new lint error for an unbraced two-digit radicand, digit-then-letter stays legal). Retype top (32 lint exposures cleared; partial fractions `expanded no-like-terms`, dependent tuple `no-like-terms`, conic keys per the chapter 10 row, binomial term `single-term`), then leaks: 10.3's focus item was the next item's parabola shifted with its key in the stem (→ fs-id2613227); 11.2/11.3's "common difference/ratio of that same sequence" fill-ins assumed the yes/no MC above (re-posed in source wording, fs-id1663060/1646955/1639009; the 11.2 and 11.3 section pages use the same pattern — not in scope, flagged); 12.2's DNE distractor was the fill-in key directly above; 8.1's repeated section MC and 8.4's r=3−3cosθ graph (same equation as the 8.4 page) swapped for Practice Test items; 7.4's sum-to-product MC → fill-in under `trig-product`; 9.7's inverse MC offered matrices for a yes/no ask. 7.3's half-angle stem dropped the leg the source leaves unknown; 10.4's rotated equation restored to the source's `x'^2+3y'^2-12=0`; 8.7's ellipse keyed from the Answer Key's graph (disclosed). Grader: `single-logarithm`/`single-term` refuse written numeral products and powered groups, `no-like-terms` reads same-denominator fractions as like terms, list keys report units, `simplified-radical` takes `\sqrt{2(2+\sqrt2)}`, Greek coordinate labels and `\mathbf{i}`/`\mathbf{j}` read; polar form stays a documented limit (math.md table). Errata 1805: the chapter 12 Practice Test solutions 9–28 are each shifted one exercise, in the print PDF too. Precalculus 2e COMPLETE; next: the figure conversion rows. |

### Figure conversion rows (tracker table)

Hand-written inline SVG graphs and geometry become spec-first figures, one
row per group, following "Figure conversion rows" in [README.md](README.md).
Counts are the `hand-written SVG (no spec)` totals of `npm run figures:status
-- content/math/<book>` on October 7, 2026 (166 in all); pictorial figures
carry `data-pictorial` and are not counted. Re-run the status before a row
and treat its output, not this table, as the list. The number lines the
converter skipped (decimal labels over hundredth ticks, annotation arrows
and braces, sign charts, posed-question points) are in these counts.

| | Group | Pages (figures) | Fixed | Errata | Commit | Notes |
|---|---|---|---|---|---|---|
| [x] | Prealgebra ch1, 5, 9 | 1.1 (2), 5.1 (6), 5.2 (1), 5.3 (1), 9.3 (6), 9.4 (1) — 17 | 17 | — | 51546f3 (builder be33bda) | October 13, 2026 (run with the Elementary Algebra ch1, 3 row): three Opus fixers (1.1+5.x ~109k, 9.3+9.4 ~91k, a second number-line pass ~75k after the builder extension), parent read every old-vs-new pair. Geometry identical on all 17: the 9.3 angle figures drew as `segments` + an exact `circles` arc + a `texts` degree label; the trapezoid and the 5.3 circle (radius, dashed diameter, circumference label) had primitives. The two number lines the first pass could not express — 1.1's "← smaller" / "larger →" end captions (the fixer had folded them into a centred `title`, reversed) and 5.2's four jump arcs of 0.2 — drove the `buildNumberLine` extension (`width`, `labelDecimals`, point `labelSide`/`labelNudge`/`leader`, `annotations`: arrow / arc / pointer / text, above or below; see math.md) and converted on the second pass. Parent decisions: 5.1's "(a)"/"(b)" captions moved from under the line to `title`; every 5.1 line is 528 wide (the hand width — eleven tenth labels touch at the default 264), including the one converted October 7. Gates: `npm test` green, browser figure suite green. |
| [x] | Prealgebra ch11 | 11.1 (3), 11.2 (6), 11.3 (10), 11.4 (7) — 26 | 26 | — | f6083be | October 12, 2026: first conversion row, run with the new `brief-figure-conversion-math.md`. Three Opus fixers (11.1+11.2, 11.3, 11.4; 113–128k each, ~355k), no figure checker (the parent read all 26 old-vs-new render pairs itself). Geometry identical on all 26; no primitive gap — the two off-grid sketches on 11.4 (rise/run corner, positive/negative arrow pair) drew with `kind="figure"` `segments`. Parent decisions: the hand grids were unnumbered, the converted figures print numbered axes like every other spec figure (`tickStep` 1 on ±7, 2 on ±10); 11.2 keeps the default unit 20 beside two older unit-16 specs (unit 16 with 1-unit ticks collides at the origin); 11.3's two flex panel rows hold shortcodes with blank lines around them; the wider panels wrapped three-and-one, so the wrappers got `max-width: 30rem` and wrap two by two (screenshot-checked on the built page). Engine relocations of an x digit above the axis where a line crosses the digit row (11.4 A241 "3", A583 "2") accepted as drawn. Flagged, not fixed (exercise scope): 11.4's fill-in after the (1, −1) example keys (5, 2), the point the example's figure prints directly above it — the source Try It's own design; counting twice ((8, 6)) would fix it. Gates: `npm test` green, browser figure suite green. |
| [x] | Elementary Algebra ch1, 3 | 1.1 (1), 1.3 (4), 1.8 (4), 3.4 (6) — 15 | 15 | — | 51546f3 (builder be33bda) | October 13, 2026 (run with the Prealgebra ch1, 5, 9 row): three Opus fixers (3.4 ~82k, a first ch1 pass ~92k that converted one line and listed eight under needs-parent, a second ch1 pass ~107k after the extension). 3.4's six geometry figures identical. The nine ch1 number lines were the builder's gap: labelled "smaller"/"larger" arrows (1.1, 1.3), a "zero" pointer with "Negative/Positive numbers" captions (1.3), distance arcs "3" and "5 units" (1.3), colliding fraction labels 3/4–6/5 and −3/4–−2/3 (1.8, now nudged with leaders), and hundredth ticks whose eleven two-decimal labels collided on the fixed 264px line (1.8; now `width` 528, and 0.0 … 1.0 under `labelDecimals` 1 where the hand drawing printed one decimal). The source's red/blue arrow pairs became above/below pairs (one engine colour). Deviations: 1.3's "larger"/"smaller" arrows end at ±4 (the hand arrows overran the ends; annotations stay inside min..max); 1.1's line gained a left chevron. The three older specs on these pages were widened to 528 to match (and 1.8's first spec's ASCII minus signs became U+2212). No fill-in re-hashed. Gates: `npm test` green, browser figure suite green. |
| [x] | Elementary Algebra ch4–5 | 4.2 (9), 4.3 (10), 4.4 (4), 5.1 (3), 5.4 (1), 5.6 (3) — 30 | 30 | — | e63980c | October 13, 2026 (run with the Elementary Algebra ch7–10 row, four Opus fixers in one wave, ~537k in all): 4.2+4.4 (~134k), 4.3+5.1 (~129k), and 5.4/5.6/7.6/8.7/10.4 (~126k, shared with the next row); the parent read every old-vs-new render pair. Geometry identical on all 30: lines `through` the printed intercepts or by slope, `slopeTriangles` with the printed rise/run labels (4.4), shaded systems as `regions` with solid or dashed boundaries (5.6, the no-solution pair on one spec), the fenced yard as a `figure` with a dashed house-wall edge (5.4). No primitive gap. Parent decisions: numbered axes on every converted graph (4.2 and 4.3 at unit 22 and 20 to match their pages' specs, tickStep 1); 5.6's 0..55 Christy window at unit 6 with ticks every 10 (unit 20 made it 1100px wide; IA 4.7 draws the same example at 6); 4.3's two flex rows got `max-width: 30rem` and 5.1's three-panel row wraps two-and-one with each caption under its panel (screenshot-checked on the built page); 4.3's panel captions print "a)", "b)", "c)" as the drawings did; the engine's relocated axis digits beside 4.4's leg numbers (A438 "3"/"1"/"2"/"4") accepted as on the Prealgebra 11.4 row. No fill-in re-hashed (ledger carry plan: 0 carried, 0 to re-read). Gates: `npm test` green, browser figure suite green. |
| [x] | Elementary Algebra ch7–10 | 7.6 (1), 8.7 (2), 10.4 (6), 10.5 (18) — 27 | 27 | — | e63980c | October 13, 2026 (run with the Elementary Algebra ch4–5 row): one Opus fixer for 10.5's 18 parabolas (~148k) and the shared small-page fixer for 7.6/8.7/10.4. Every parabola is `quadratics` from the page's a, b, c; the parent checked vertex, axis of symmetry, y-intercept and marked x-intercepts against the old PNG and the equation on all 18 — all agree (912's 2±√7 intercept dots kept, 1688's none). Dashed axes of symmetry are `lines` `{"x":c,"dashed":true,"arrows":false}`; captions inside the old svgs ("a > 0; opens upward", "b² − 4ac > 0: two x‑intercepts", with a U+2011 hyphen so the engine does not print a minus) are `texts` above the grid, not `title`. Geometry (7.6's x−7/x/17 triangle, 8.7's two similar-triangle pairs at the chapter-8 scale, 10.4's six height/leg/rectangle sketches) identical; the one loss is 8.7's italic a and y, now upright (edge labels have no style). Parent decisions: the five generic discriminant and min/max sketches on 10.5 (old 1100/1116/1132/1800/1818) stay unnumbered and gridless as the Precalculus 3.2 sketches do — numbering a curve fitted to pixels would invent values; the ±10 windows stay at unit 14 (unit 22 would print 440px) and are numbered every 2, the rest every 1; 10.5's three-panel flex rows need no max-width. No fill-in re-hashed. Gates: `npm test` green, browser figure suite green. |
| [x] | Intermediate Algebra ch1–7 | 1.2 (3), 1.4 (3), 2.3 (4), 2.7 (1), 3.4 (1), 4.2 (2), 4.3 (1), 6.5 (2), 7.6 (1) — 18 | 18 | — | c0a05c8 (sign chart + builder ad02154) | October 13, 2026 (run with the Intermediate Algebra ch9–10 row, four Opus fixers in one wave, ~526k in all): 1.2/1.4/2.7/3.4 (~105k, eight number lines), 2.3/4.2/4.3/6.5 (~95k, eight geometry figures + the 4.3 break-even graph); the parent read every old-vs-new render pair. Geometry identical on 17: `kind="figure"` polygons with edge labels, a dashed height with its own `rightAngles` mark, "Perimeter = 360 feet" as `texts`, the 4.2 angle letters as `texts` inside the triangle; 4.3's unequal window (x 0..100, y 0..15,000) at `xUnit` 3 / `yUnit` 0.02 with per-axis tick steps, slope/intercept lines, a guided labelled point and `texts` captions. The number lines: 1.2's braces became `arc` annotations and "Negative/Positive numbers" `text` captions with a "Zero" `pointer` (the bracket strokes are not drawn); 1.4's fraction labels print flat with nudges + leaders, the hundredths line at width 528, and the page's older 0..1 spec widened to 528 to match; 2.7's "2/5" prints as a caption under the digit row; 3.4's two arrows run 2.9→0 and 3.1→5 at width 528 (the old divider stroke above 3 is not drawn). Parent decisions: 1.4's labels on on-tick points (−5, 3, −3, 4) are dropped per the house rule (the tick digits show them); 1.2's −5..5 line keeps ticks only at −5, 0, 5 (`step` 5) as drawn. The 7.6 sign chart was the row's primitive gap: `buildNumberLine` gained `rows` (stacked sign rows with a label left of the chevron, reading order) and `dividers` (dashed verticals at the partition numbers that skip the line band and the digits); test, lint (numeric row signs count as hand ticks), math.md and the brief updated; `render-page-figures` now scales a spec wider than the column instead of clipping it. No fill-in re-hashed (carry plan 0/0). Gates: `npm test` green, browser figure suite green. |
| [x] | Intermediate Algebra ch9–10 | 9.6 (18), 9.7 (14), 10.1 (1) — 33 | 33 | — | c0a05c8 | October 13, 2026 (run with the Intermediate Algebra ch1–7 row): one Opus fixer for 9.6 (~146k) and one for 9.7 + 10.1 (~180k); the parent checked vertex, axis of symmetry, y-intercept, marked points and captions against the old PNG and the page's equation on all 33 — all agree. Every parabola is `quadratics` from its equation, one entry per family member (9.7 draws up to four shifted or stretched curves on one spec); dashed axes of symmetry are `lines` `{"x":c,"dashed":true,"arrows":false}`; captions inside the old svgs are `texts` above the grid (U+2011 in "x‑intercept"). Parent decisions: 9.6's ±10 windows at unit 14 numbered every 2, its ±6 and uneven windows at the default unit every 1; the five generic sketches (three discriminant panels, minimum/maximum) stay gridless and unnumbered as on EA 10.5; 9.7 keeps the page's unit 24 except the −2..20 window at 20 (height), and labels on L182/L1028/L619 are pinned below the digit row or outside the outer curve where the engine put them on ink; 10.1 at unit 34 to match its sibling mirror spec, and the y = x line gains the engine's arrows. Engine digit relocations (9.6 A632 "2"/"4", knocked-out −4/2 on A841, 9.7 A54 "1") accepted as drawn. No fill-in re-hashed (carry plan 0/0). Gates: `npm test` green, browser figure suite green. |

### Completed (the tracker's closing note)

Biology 2e (47 chapters, 8 unit checks) and Microbiology (26 chapters, 5
block checks) were re-reviewed to this standard September 22–24, 2026, and
every alt-only figure in both books was re-read image-first by Opus
September 24–26, 2026. Their rows — fixes, errata, commits, costs, and
each row's notes — are in `docs/history/biology.md` and
`docs/history/microbiology.md` ("Re-review to the A&P standard" and
"Alt-only figure pass"); the lessons are in the playbooks and the README.

## Figure conversion brief (retired October 13, 2026)

### Figure conversion brief — math

Converts a page's hand-written inline `<svg>` graphs and geometry to
spec-first `apfigure` figures. Run on Opus, one fixer per 15–25 figures,
for the "Figure conversion" rows of `docs/re-review/tracker.md`; the
parent's recipe is "Figure conversion rows" in `docs/re-review/README.md`.
Written for the Prealgebra chapter 11 row (October 12, 2026). The parent
fills `SP` (its scratchpad) and the page list.

You convert figures only. Working rules:

1. **No git commands at all**, not even read-only (the tree holds other
   agents' uncommitted work).
2. Edit ONLY the hand-written `<svg>` blocks on your pages (and the bare
   `<div class="ap-figure">` wrapper when it holds nothing but that svg) —
   never a question, key, hint, option, prose line, or an existing
   `apfigure`. An `<svg` carrying `data-pictorial` is kept as drawn; an
   `<svg` carrying `data-spec` is not yours (the converter tool handles
   those). A finding outside your scope (prose that contradicts its
   figure, a hand figure that duplicates a spec-first figure already on
   the page, a shape the engine has no primitive for) goes under "needs
   parent" in your report, with the line numbers.
3. Re-read a region right before editing it; after your last edit re-read
   the page's figure blocks once more.
4. Do not run `ledger:*`, `baseline:update`, `npm run build`, `npm test`,
   Playwright, or `git`; do not spawn sub-agents. `npm run lint` and the
   two per-page gates below are yours.

Read first: the "Static figures" block in `docs/authoring-playbook.md`
(the shortcode and `ariaLabel` rule) and "Static figures: graph-core
rules" in `docs/subjects/math.md` (placement, ticks, what can carry a
label, superscripts, blank lines). The builders are in
`assets/js/lib/math/graph-core.mjs` (`buildGraph` for `kind="graph"`,
`buildFigure` for `kind="figure"`, `buildNumberLine` for
`kind="numberline"`); the header comment of each lists its keys.

### Per figure

1. **Read the drawing.** The parent rendered every hand svg of your pages
   to `SP/figconv/render/<unit>/L<line>.png`. Read the PNG at full size
   beside the svg's `aria-label` and the prose, example, or exercise
   around it. The drawing is the authority for what is plotted; the page
   tells you which equation it is a drawing of. Check the two agree. A
   drawing that contradicts its page is reported, never silently "fixed"
   either way.
2. **Recover the spec from the geometry.** Count grid cells for the window
   (`xMin`/`xMax`/`yMin`/`yMax`) and read the svg's own coordinates for
   anything the label does not state. Every plotted object becomes its
   analytic primitive:
   - a line: `{"slope":m,"intercept":b}`, `{"through":[[x1,y1],[x2,y2]]}`,
     or `{"x":c}` for a vertical line; the engine draws the arrows;
   - plotted points: `points` with `at` and the printed `label`
     (`open: true` for a hollow dot); `labelSide` only where the drawing's
     side carries meaning;
   - a rise/run sketch: `slopeTriangles` with `from`, `to`, `order`
     (`vh` = vertical leg first, the default; `hv` = horizontal first),
     `riseLabel`, `runLabel`; the legs draw dashed;
   - dashed drop lines to the axes: `guides: [[x,y]]`;
   - a shaded side: `regions`; a plain segment: `segments` with `from`,
     `to`, optional `dashed`, `arrows` (`true`, `'start'`, `'end'`),
     `label`;
   - free text (a quadrant name, an equation beside its line): `texts`
     with `at` (graph units), `text`, optional `anchor`;
   - geometry on no grid (`kind="figure"`): `polygons` with `points`,
     `edgeLabels`, `vertexLabels`, `rightAngles`, `dashedEdges`;
     `circles` with `radius` / `diameter`.
   - a number line (`kind="numberline"`): `min`/`max`/`step`/`labelEvery`
     from the ticks; `width: 528` whenever the drawing is that wide or the
     labels are tenths or finer (eleven labels collide at the default 264);
     `labelDecimals` when the drawing prints fewer decimals than the step
     carries; a point's `labelNudge` + `leader` where two labels collide;
     `annotations` for arrows, arcs, pointers, and captions above or below
     the line, positioned by value. A source's red/blue pair becomes an
     above/below pair. Never `title` for an end caption. A sign chart is
     `rows` (one `{label, signs:[{at,text}]}` per factor row, reading
     order, `side:"below"` for the quotient row) plus `dividers` at the
     partition numbers and `intervals` for the shaded solution.
   Never `smoothCurves`, never a polygon faked from `segments`, never
   hand `texts` or `segments` for tick marks or tick digits (the lint
   refuses them, and three numeric `text` annotations on their values). Exponents are superscript characters (`x²`), never TeX.
   Minus signs in labels are `−` (U+2212) as the drawing prints them.
3. **Ticks.** The hand drawings in these rows mostly print an unnumbered
   grid. The engine convention on every converted page is numbered axes:
   use `"tickLabels":true` with the `tickStep` the page's existing
   `apfigure` specs use (1 on a ±6 or ±7 window, 2 on ±8 or ±10), and say
   "numbered every N units" in the `ariaLabel`. This is the one place the
   new figure may print more than the old one.
4. **Write the label.** `ariaLabel` is the old `aria-label`, re-read
   against the new render: every point, line, arrow, leg, and text it
   names must be in the new figure, and nothing it names may be missing.
   It never states a key an item below the figure asks for.
5. **Replace the markup.** The `<svg>…</svg>` — and its
   `<div class="ap-figure">` wrapper when the wrapper holds only that svg
   — becomes, with one blank line on each side:
   ```
   {{< apfigure kind="graph" >}}
   {"ariaLabel":"…","xMin":-6,"xMax":6,"yMin":-6,"yMax":6,"tickLabels":true,"tickStep":1,"lines":[…],"points":[…]}
   {{< /apfigure >}}
   ```
   Keep the spec on ONE line. Keep `unit` only when a sibling spec on the
   page sets it, matching that value, so the page's figures stay one size
   (if that unit makes 1-unit tick digits collide at the origin, use the
   default and say so in the report).
   A hand svg inside a `<div style="display: flex …">` panel row stays in
   that wrapper: the shortcodes become its direct children, each with a
   blank line on both sides. The spec-first panels are wider than the
   hand ones, so give the wrapper `max-width: 30rem; margin: 0 auto` and
   four panels wrap two by two instead of three and one (Prealgebra
   11.3). The parent screenshots the built page to confirm.
6. **Compare old and new, image-first.** Render your converted page:
   `node tools/figures/render-page-figures.mjs <page> SP/figconv/after/<unit> --svg-only`
   writes each spec as `A<line>.png` (the line is the `{{< apfigure` line
   now). Read the new PNG beside the old `L<line>.png` and check every
   point, intercept, arrow end, leg, shaded side, and label text is
   present and in the same place mathematically. Label placement may
   differ; geometry may not. A label the engine puts on ink or off the
   grid is moved with `labelSide`, `labelNudge`, or a `texts` entry, never
   by changing the mathematics.

### Per page, when its figures are done

- `node tools/figures/check-figure-overlaps.mjs <page>` — clean, and the
  page's inline count is only its `data-pictorial` figures.
- `npm run verify-section -- <page>` and `npm run lint` — clean.
- `grep -c '<svg' <page>` equals the page's pictorial count.

### Report (ten lines)

Pages and figure counts converted; each `needs parent` item with its line
and the reason (duplicate of a spec-first figure, a shape with no
primitive, prose that contradicts its drawing); any geometry you could not
reproduce exactly and what you did instead; the gate results. Append the
report to `SP/figconv/reports/<unit>.md` as you go, not only at the end.

## Alt-only figure pass

**Revised September 22, 2026: inventory, Opus, `longdesc` first.** Earlier
image-first passes missed detail — an arrow's far end, a panel row, a
bracket endpoint, a printed label — because the checker described the
image in a few lines and never traced an edge; a later read of every
`longdesc` figure found most of them wrong (errata 898–982). The checker
brief therefore requires a full inventory (every label, every count, every
arrow as `source → target` with both ends zoomed) before the words are
read, and a claim-by-claim check against it.

**Opus only, never Sonnet** *(September 23, 2026)*: about 70% of Sonnet
fixers' "clean" verdicts were wrong and most of their fixes regressed;
Sonnet plus an Opus check cost more than Opus alone. Whatever model runs
the first unit of a new task, the parent opens the image for one of its
"clean" verdicts before launching the rest.

   figures (`--longdesc without`). Alt-only is not low-risk: after a
   Sonnet image-first pass, Opus still fixed 282 of 1,027 alt-only figures
   in Biology 2e and Microbiology (September 24–26, 2026), photographs as
   often as diagrams — body sites, counts, colours, and scale claims.

## Budget (Opus tokens unless noted, measured on the campaign)

| Agent | Per unit |
|---|---|
| Math fixer | 130–300k a section (Precalculus 175–414k); about 25 fixes a section |
| Life-sciences fixer | 60–80k a section |
| Math figure checker | 110–230k per 15–25 figures |
| Standing grader agent | 150–600k a run |
| Errata compiler-verifier | 95–180k a run |
| Knowledge-check fixer | 120–290k per chapter block; second checker 140–180k |
| Blind solve (Fable) | 1–1.7k an item; 50–150k a batch of rows |
| A two-chapter math row, all in | 2–6M |

## Footer-rewording brief: its opening, hard rules, loop, and report

*(Cut from `docs/re-review/brief-footer-keys.md`; item 1 of the loop and its closing paragraph stand there under "How to reword".)*

You are an **Author** agent (`AGENTS.md`, "Which model runs which agent").
Your pages are finished and verified. Their footers print the answers of
their own text items, and a learner can read a footer first. You reword the
`Changes:` clause of each footer so that it prints none, and you change
nothing else on any page.

The parent's prompt gives you `SP` (the scratchpad), `UNIT` (your name), and
your pages or directories.

## Hard rules

1. Edit only the text after `Changes:` inside the last `<small>…</small>` of
   each of your pages. Not the head of the footer, not an item, a hint, a
   figure, a note, or the frontmatter.
2. Run no git command, read-only ones included: other agents share this
   worktree. Do not spawn sub-agents. Do not run `npm test`, `ledger:*`, or
   `baseline:update`.
3. Read `docs/authoring-playbook.md`, "Neither the note nor the footer
   prints a key of the page", and `docs/subjects/life-sciences.md`, item 9 of
   "The section page, in order" (the attribution footer). Read no other
   playbook.

## The loop, per page

2. Read the whole footer, then reword each clause that holds a hit (below).
3. Run the report again until it lists nothing for the page, then
   `node tools/lint/footer-text-key-report.mjs --against $SP/headtree <page>`
   (it fails a page that differs anywhere but its `Changes:` clause), then
   `npm run verify-section -- <page>`. When the unit is done, `npm run lint`
   and read only the lines that name your pages.

## Report

Append to `$SP/reports/$UNIT.md` with Bash (`cat >> … <<'EOF' … EOF`), page
by page as you finish each, so that a killed agent keeps its work:

- per page: path, places before, places after (0), and one line on anything
  unusual;
- at the end: totals, "needs parent" with file and the words, and the last
  lines of the `--against` run over your pages.

Your final message is ten lines at most.
