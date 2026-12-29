# Math — history

Dated records moved out of the operative playbook, kept for provenance.
The first two sections below were cut verbatim from `docs/subjects/math.md`;
the "Standing notes from the closures" section stayed in place there (promoted
to its own `##` heading once its parent section moved here). The last section
is a dated engine record whose rules live in the playbook.

## 6. Trivially satisfiable prompts: the closed classes

A fill-in whose answer is value-equal to an expression printed in its own
question is passable by retyping the prompt. `answerForm` is the fix — it
grades the shape the value cannot distinguish — and a lint rule per prompt verb
is what stops new ones being authored. The two are inseparable: a rule may only
land once the content it governs is already clean, so each verb's rule ships
with that verb's retrofit.

Measured across the corpus, 1,761 fill-ins were passable this way — the sum of
the per-class counts below, measured one at a time as each class was separated
out. Every class is closed — token, retrofit, and lint rule each — and the
blow-by-blow record of how each closed is in this file's git history:

| Class | Count | Tokens |
|---|---|---|
| Factor | 274 | `factored` |
| Numeric arithmetic | 566 | `decimal` / `fraction` / `lowest-terms` / `single-power` |
| Multiply, Divide (algebraic) | 231 | `expanded`, `single-term`, `single-fraction` |
| Simplify, Add, Subtract (algebraic) | 401 | `no-like-terms`, `polynomial`, `distributed`, `single-fraction` |
| Radicals | 207 | `simplified-radical` |
| Reducing a rational expression | 47 | `reduced-fraction` |
| "Write it in standard form" | 26 | `vertex-form`, `conic-standard-form`, `circle-standard-form`, `parabola-standard-form` |
| Logarithm conversion / expansion | 3 | `exponential-form`, `expanded-logarithms` |
| Composition and page-context combinations | 6 | `distributed`, `no-like-terms`, `expanded` |

The rules the programme was built on. A new token, verb, or extractor has to
respect every one of them:

- **Choose the evidence by what the engine does to the distinction.** If the
  CAS can *evaluate* the difference away, the predicate must read the LaTeX;
  otherwise it should read the parse, which already knows about `\left(`,
  juxtaposition and unary signs. `(x+2)(x+4)` survives as a product, so
  `factored` reads the parse. `\frac{40}{88}` is evaluated to `\tfrac{5}{11}`,
  so `lowest-terms` reads the LaTeX. Several tokens need both: `single-term`
  takes the term structure from the parse and the written `\cdot` from the
  LaTeX, because `\tfrac{3}{7}\cdot 21n` canonicalizes to its own answer.
- **Gate each candidate path behind its own verb.** The rule in
  `tools/lint/lints.mjs` unions per-verb extractors deliberately. Widening a shared
  extractor instead would put a thousand sound-but-untagged exercises in scope
  at once, and a rule that fires on sound content cannot land in a lint whose
  every rule blocks.
- **The feedback has to name the step the exercise actually asks for.** A
  token that closes the hole is not automatically the right token:
  `lowest-terms` rejects a printed nested power, but would tell the learner to
  reduce a fraction that is not there — `single-power` exists for that reason
  alone. Check the sentence `describeAnswerForm` will produce before settling
  on a token.
- **A token whose shape the wrong answer already satisfies is not a check.**
  "Find and simplify $f(g(x))$" answers to a sum, and the unexpanded
  `2(3x+5)^2+1` already is one, so it passed the `expanded` it declared. The
  ask is "expand the square", which `distributed` names, and
  `expanded distributed` composes to exactly the requirement. Replay the built
  candidate through the declared form before trusting a token.
- **A form check FAILS OPEN.** A response half the predicate cannot read (a
  decimal, a radical, an absolute value where it expects polynomials) falls
  back to value grading — a form check must never reject a correct answer it
  cannot read.
- **An incidental value collision is not a defect.** A word problem whose
  answer happens to equal a printed quantity ("Jazmine ran 8 miles… find her
  running speed" → `8`) is sound content, and so is a built candidate that is
  *structurally* the authored answer (where the substitution IS the answer,
  writing it is the correct response). Structural, never value:
  `2(3x+5)^2+1` and `18x^2+60x+51` are equal in value and different in shape,
  which is the whole hazard.

### Shapes beyond a printed span

Most extractors ask one question — "is something printed here also the
answer?". Two closed classes need more than that, and theirs are the
extractors an author will meet most in function-heavy material:

**The operation written but not carried out.** "For $f(x)=2x^2-4x+1$ and
$g(x)=5x^2+8x+3$, find $(f+g)(x)$" prints neither $7x^2+4x+4$ nor anything
value-equal to it — and yet `(2x^2-4x+1)+(5x^2+8x+3)`, the operation written
but not performed, grades `correct`: the learner types back what the question
already told them and never combines a like term. The extractors in
`tools/lint/lints.mjs` **build** that candidate rather than finding it:

| Phrasing | Candidate built | Typical token |
|---|---|---|
| `find $(f\pm g)(x)$`, `$(f\cdot g)(x)$`, `$(fg)(x)$`, `$\left(\tfrac{f}{g}\right)(x)$` | the two definitions joined by that operation | `no-like-terms`, `expanded` |
| `find $f(g(x))$` or `$(f\circ g)(x)$` | the outer definition with the inner substituted for `x` | `expanded distributed`, `no-like-terms` |
| "Subtract $X$ from $Y$" | $(Y)-(X)$, in the order the wording fixes | `no-like-terms` |
| "…find the quotient when $A$ is divided by $B$" | $\tfrac{A}{B}$ | `expanded` |

Definitions printed in page prose ("For the next three questions, use
$f(x)=6x+1$…") reach the extractor as fallbacks — safe by construction, since
a wrongly paired definition builds a candidate that never grades `correct`.
The boundaries are load-bearing, and asserted in `tools/lint/lints.test.mjs`: an
ask evaluated at a *number* (`(f+g)(2)`, `f(g(2))`) builds nothing, because no
restatement of the definitions equals a number; "find the **remainder** when
$A$ is divided by $B$" names no quotient, so only the word "quotient" opens
that path; and a division leaving a nonzero remainder needs no exception —
$\tfrac{A}{B}$ simply is not equal to the quotient, so the grader rejects it
and the rule falls silent on its own arithmetic.

**The ask that NAMES a form.** "Write the point-slope form of an equation of a
line that passes through $(1,5)$ and $(4,11)$" prints nothing to retype — the
hazard is the learner's own correct *value* in the shape the ask exists to
rule out (the engine grades the distributed `y-5=2x-2` and the scaled
`2y-10=4(x-1)` equal to the authored `y-5=2(x-1)`). The lint verb is a table,
`NAMED_FORM_ASKS`, mapping each named-form phrase to the token(s) that grade
it — ANY of them, because one phrase can name different shapes: "exponential
form" is the log conversion (`exponential-form`), the repeated multiplication
(`single-power`), and the prime factorization (`prime-product`). The ask
patterns demand a producing verb (write/rewrite/enter/…) or an "equation … in
<name> form" clause, so a prompt that merely *mentions* the form is not
conscripted; list answers are out of scope because the grader's form check
never runs on them. A companion rule requires `lowest-terms` when a
"simplest/simplified form" ask has a numeral-fraction answer.

Two wording rules are the author's share of that class:

- A two-point point-slope ask accepts the *other* point's equally-correct
  equation by value, so the prompt must pin the point ("using $(1,5)$ as
  $(x_1,y_1)$") — a wording rule, not a token.
- Slope-intercept happens to grade unequal against a point-slope answer
  today; that is an engine accident the predicates do not depend on, which is
  why the mirror `slope-intercept-form` token exists at all.

## Re-running the audit

Replay every math span printed in a question back through `checkAnswer`
against that exercise's own answer, one file per process — the engine carries
state across calls and will otherwise report false positives — and for any
span of the shape `label = RHS`, replay the bare RHS too, because the
labelled span itself does not grade equal to anything (the engine reads
`f(x)` as an application). `npm run verify:replay` runs the whole-span half
of this continuously, in both source and MathLive-normalized spellings; the
bare-RHS variant of a printed definition span is still the manual audit's
job.

## Figure engine: tick digits and polar grids (October 6, 2026)

A measurement of the 1,327 spec-first figures found 284 with a solid stroke of
at least 3px through a tick digit, 694 crossings in all (Precalculus 8.3 alone
23 figures); the readability gate had tolerated them because a solid stroke
never gaps. Four pieces landed together in `graph-core.mjs`: a glyph-shaped
1.5px knockout of every stroke behind the tick digits (`tickKnockout: false`
opts out), relocation of a crossed digit to the clear side of its axis,
`xTickOffset` / `yTickOffset` for a curve that crosses the digit row on both
sides (7.4's sound wave), and `faint: true` on `circles`, `lines`, and
`segments` for polar grids (segments for a half grid's spokes, which stop at
the rim). The prototype showed that a box-shaped gap reads as a hole in the curve
while a glyph-shaped knockout does not, and that a branch riding along a digit
row needs relocation, since the halo alone leaves the row struck through
(3.7's $1/x$). The re-review tracker's four Open notes on this (Precalculus 1,
6, 7, 8) closed with it; 7.4's and 8.8's hand-drawn ticks and 8.3/8.4's grids
were re-authored.

## Figure engine: π ticks, the conversion queue, and number lines (October 7, 2026)

A census of the 326 inline `<svg>` figures the four math books still carried
(all authored July 21, 2026, before the engine existed) split them into 18
legacy `data-spec` divs, 171 hand SVGs inside bare `ap-figure` divs, and 137
bare SVGs in no wrapper that `figures:status` had never counted. By engine
fit: about a hundred were pictorial (counters, base-10 blocks, geoboards,
factor trees, fraction circles, percent grids, bar charts, function
machines, mapping ovals, balance scales), about seventy number lines, and the
rest coordinate graphs and plain geometry. Derek's decision: the legacy
figures go through the converter (18, one command, 0 investigations), the
number lines through a new converter, the pictorial figures stay hand SVG
and leave the queue, and the graphs and geometry become re-review rows after
the Precalculus rows (`docs/archive/re-review.md`).

The same day closed the π tick gap the October 6 entry left open. 61 graph
specs on 9 pages (6.1 alone 21) faked π ticks with hand `texts` below the
axis and `tickLabels:"y"` — at the 13 px label size, at author-chosen
offsets, outside the knockout, and read by the layout checker as full-size
labels, which is why authors had pushed them below the curve's trough —
and 13 of them hand-drew the tick marks as `segments`. `xTickFormat` /
`yTickFormat` (`'pi'`, `'fraction'`) landed in `graph-core.mjs`: on a π axis
the tick and grid steps are in units of π and the step is snapped once to
the nearest n/d with d ≤ 64 (so a decimal `0.166667` is exactly π/6 and the
400th tick still prints exactly); every tick is k·n/d. A `figure-hand-ticks`
lint error refuses a row or column of `texts` that spell tick values at
their positions (two for π, three for plain numbers; unit-circle angle
labels at (cos θ, sin θ) are not at their values and pass) and three short
`segments` straddling an axis. The 61 specs were re-authored by a parent
script (step = rational gcd of the hand labels), three IA 3.6 waves drawn on
a π/2-unit axis were rescaled to radians by hand, and 7.5's sixths figure
went to thirds because twelve π/6 labels collide at any width the page can
show. `figures:status` now counts every inline `<svg>`, wrapped or bare, and
reports `data-pictorial` ones as kept. The number-line converter
(`figures:numberlines`) recovers a `numberline` spec from the hand SVG's
geometry and writes it only when the rebuilt spec reproduces the drawing's
tick labels, marker glyph and position, shade, points, and title; its first
pass exposed that the spec checker had no 'bracket on axis' exemption (the
inline pass had one), closed with a test, and two builder extensions it
measured — paren/bracket interval ends and a decimal tick step with
unlabelled minor ticks — followed in the same session.

## Grader closures by re-review row (September 26 – October 12, 2026)

The running log the math fixer brief (`docs/re-review/brief-math.md`)
carried during the re-review campaign, one paragraph per row, moved here
verbatim when the brief was consolidated on October 13, 2026. The operative
statement of each token is the table in `docs/subjects/math.md`; the rulings
on item shapes are its "Rulings on item shapes" list. Dates are the row's
close.

Grader behaviour on a key that is one bare number (since September 26,
2026): a leading `\$` is dropped (`\$237,186` grades `correct`), and a
right number with a unit word typed after it (`140 miles`) reports `unit`
— "Right number — enter it without the unit" — never `correct`; a wrong
number with a unit is `incorrect`. A degree mark (`-6^\circ`, `96^\circ F`) is
a unit the same way, and under `percent` a bare `4.5` against `4.5\%` reports
`form` (the ask still says "including the % sign"). So a question with units still names
them ("in dollars", "in feet"), and neither is a page defect. Since the
Prealgebra chapters 2–11 run (September 26, 2026): a one-letter label is
stripped before a value form is checked (`x=13` passes `decimal`, `x=7+6`
does not), so every Solve item keyed with a bare number takes `decimal` like
any other computed key; and `no-like-terms` refuses two written constant
terms (`16x+9+8` against `16x+17` grades `form`). A "translate into an
equation (or proportion)" fill-in declares `answerForm="translation"`: any true
equation (`13=13` for `7+6=13`, `y=12` for `2(y-4)=16`) grades equal in value,
and the token requires the key's own writing (same operands and order, either
side of the `=`). Also since that run: `decimal` accepts an ordered pair
of numbers (each coordinate a decimal), so a computed-pair key takes it;
`expanded`, `single-term`, and `single-fraction` refuse written-out numeral
arithmetic (`6\cdot x+6\cdot8`, `(-14)^2x^2`, `\frac{1}{y^{7-2}}`), and
`single-fraction` refuses uncombined like terms in either half
(`\frac{3p+6p}{8}`). Since the Prealgebra knowledge-check re-review (September 27,
2026): a fraction or mixed-number percent (`33\frac{1}{3}\%`,
`\frac{100}{3}\%`) is a readable value and passes `percent`; it used to
parse invalid, so a percent key never needs rounding to dodge it. Same run:
`single-fraction` refuses a numeral power or a negative exponent
(`\frac{1}{2^3y^3}`, `\frac{1}{8}y^{-3}`), and `single-power` refuses the
reciprocal of a negative power (`\frac{1}{x^{-9}}`). Since the
Elementary Algebra chapter 1 re-review (September 27, 2026): a numeral
fraction counts as a numeral in a written product, so `expanded`
refuses `\frac{1}{4}\cdot3q+\frac{1}{4}\cdot12`. `single-fraction` alone
does NOT refuse an unreduced fraction with a sum in either half
(`\frac{6y+28}{36}` for `\frac{3y+14}{18}`, the printed
`\frac{x^2+3x+2}{x^2-x-6}` for `\frac{x+1}{x-3}`): a Simplify ask whose key
is such a fraction takes `single-fraction reduced-fraction` (72 keys across
the math books lacked it on September 27, 2026, most in the rational-expression
chapters; Prealgebra's 4 were fixed that day). Derek's decision (September 27,
2026): each row adds it to its own chapter's items in the step-3 sweep, and
the tracker's book headers list where they are. Square brackets a learner
types as grouping (`[9+(-16)]+4`) grade like parentheses, and a right value
typed as the unworked calculation is told "finish the calculation and enter
just the result" rather than the token's shape sentence. A one-letter unit
(`62 m`) still reads as a variable and grades `incorrect`, not `unit`.
Since the Elementary Algebra chapter 2–5 re-review (September 27, 2026): a
value form (`decimal`, `fraction`, `lowest-terms`, …) on an inequality,
interval, or ordered-pair key is required of each numeric side, finite
endpoint, or coordinate — the variable side is not checked, `\pm\infty`
passes — so these keys now take a form like any computed key
(`p\ge\frac34+\frac16` is `form` under `fraction lowest-terms`,
`(-\infty,62+45]` under `decimal`, `(2,1+\frac12)` under `lowest-terms`; `2`
fails `fraction`, so a mixed integer/fraction pair declares `lowest-terms`).
The `\$`/unit rules hold per list member and per pair coordinate
(`\$8,000, \$17,000` `correct`, `75 mph, 60 mph` and `(22^\circ,68^\circ)`
`unit`), a `\$` on an inequality bound is dropped, `5{,}250` is grouping
inside a pair, labelled coordinates `x=6, y=1` grade against `(6,1)`, and
`slope-intercept-form` refuses a response solved for another letter
(`x=-\frac23y-\frac23`). `expanded` refuses a term still written as a
product of factors, numeral or variable (`5x\cdot x+5x\cdot4y`,
`(5x)(x)+20xy`), and a power of a parenthesized group (`(6x)^2-25`,
`(x+5)^2-3`); it still passes uncombined like terms (declare `no-like-terms`)
and an unreduced coefficient (`\frac{2}{72}xy`, which `single-term` and
`no-like-terms` pass too). `single-fraction` and `reduced-fraction` refuse a
parenthesized monomial with a numeral raised to a power (`(2x^4)^5`,
`\frac{(3y)^2}{…}`), so a Simplify-a-quotient-of-powers key no longer needs
`distributed` added as a workaround; `(x^3)^5` with no numeral is still passed.
`distributed` and `no-like-terms` require each term's numeral fraction over
monomial halves to be reduced with integer halves: `3c+1-\frac{9}{6c}`,
`3c+1-\frac{1.5}{c}`, the split-but-undivided
`\frac{18c^2}{6c}+\frac{6c}{6c}-\frac{9}{6c}`, and `\frac{2}{72}xy+1` grade
`form` (`expanded` and `single-term` alone still pass an unreduced
coefficient).
Since the Elementary Algebra chapter 7 re-review (September 27, 2026):
`factored` is a shape check and passes an unfinished factorization
(`(2x+4)(x+2)`, `2(x^2+4x+4)`, `x(xy+y^2)`), so a "Factor" / "Factor
completely" ask whose key is complete takes `factored-completely` — every
polynomial factor primitive over the integers and the key's factor count
reached — and a GCF-only ask keeps `factored` only when its key is not itself
complete (a complete GCF key such as `14(y-3)` takes `factored-completely`,
which refuses `2(7y-21)`; Elementary Algebra knowledge check 6–10, September
28, 2026); every GCF-only ask also takes `gcf-factored` (below, October 3,
2026).
Since the Elementary Algebra chapters 8–9 re-review (September 27, 2026):
a response that drops a radical over a variable (`9x` for `9\sqrt{x}`) grades
`incorrect` — radicals over variables are decided by sampling at positive
points, never by the engine's `isEqual`, and also at negative points when
the key writes an absolute value or an odd root over a variable, so a
dropped or invented `|y|` in a 9.7-style key grades `incorrect` — a perfect
power left in a fraction radicand's half fails, `simplified-radical` refuses
numeric work left written at any level (`\frac{6\sqrt2}{4}`,
`\frac{4+2\sqrt5}{2}`, a fraction over 1, `\frac{\sqrt3\sqrt5}{5}`,
`2\sqrt2\cdot3`, `3\cdot5`, `3+4`, `z^3z^3`, `(z^3)^2`), `no-like-terms`
reads a constant and a radical term as unlike (`3+2\sqrt2` passes,
`1+2\sqrt2+2` fails), an exponent fraction left unreduced or whole
(`x^{2/4}`, `x^{6/3}`, `\frac{1}{z^{6/3}}`) fails `rational-exponent`,
`single-term` and `single-fraction`, a `single-fraction` half that is a sum
still holding a grouped product (`\frac{2(x-5)}{3(x+5)+1}`) fails, and an
equation with a variable denominator cleared (`xy=16` for `y=\frac{16}{x}`)
grades `correct` — so a "solve the formula" key keeps its `solved:` form.
Since the Elementary Algebra chapter 10 re-review (September 28, 2026): a
response with one `\pm` per member (`\pm4`, `x=-4\pm3\sqrt3`,
`\frac{-3\pm\sqrt{201}}{8}`) grades as the set of its branches against a list
key of that size, the key's form applied per branch, any other key
`incorrect`; a `\cup` compares interval by interval, so unworked endpoints in
a union reach the value forms; the right solution set in the other notation
(`x\le-0.5` for `(-\infty,-0.5]`, `(-4,\infty)` for `q>-4`) is `form`
("now write it in interval notation" / "as an inequality") and an inequality
key is compared by its set (`-2\le x<4` no longer passes `-1\le x<4`);
`lowest-terms` refuses unreduced signs (`\frac{-23}{-4}`, `\frac{23}{-4}`);
`factored` refuses an unreduced numeral fraction in a factor
(`(p-\frac{2}{12})^2`); and a fraction or mixed-number key reports a unit
word as `unit` (`\frac16\text{ hours}`). Same run: an inequality in two or
more variables grades as its half-plane (`x\ge2y+6` is `x-2y\ge6`), and an
ask that pins the writing declares `solved:y` (now read on inequalities) or
the new `line-standard-form` ("keep $x+y$ on the left side");
`slope-intercept-form` refuses uncombined constants and unreduced numerals
(`y=\frac12x+1-5`, `y=\frac{2}{4}x-4`); `single-fraction` refuses a variable
written twice in a term (`\frac{1}{q^4q^5}`); and `(6u)^{-3}`-shaped
negative powers, which froze the engine, are decided by sampling. Solution
lists with a radical take `simplified-radical` (`-\sqrt{50},\sqrt{50}` passes
without it); a rationalized radical-fraction key (`\frac{6\sqrt5}{5}`) takes
`simplified-radical` alone, because `lowest-terms` grades it `form` against
itself; `lowest-terms` stays for rational lists. A rounded application whose
second quantity the source computes from the first rounded value (Elementary
Algebra 10.4: 3(7.2)−1 = 20.6, 3(6.3) = 18.9) is a convention finding: the
page rounds each quantity from its exact value and pins "Compute each length
from the exact solution, then round it" in the stem (ruling, September 28,
2026). Since the Intermediate Algebra chapter 3 re-review (September 28,
2026): `slope-intercept-form`, `point-slope-form` and `line-standard-form`
require every number finished in the `lowest-terms` sense — the slope formula
typed unworked (`y=\frac{-3-1}{1-(-2)}x`), `y=(2+1)x-4`, `y=\frac{4}{-3}x`
and `y=2x-(-3)` are `form`; `y=\frac{-4}{3}x`, a mixed-number constant, and
point-slope's substituted `y-(-3)` still pass. A function label with an
expression argument or made of applications (`g(m^2)=4m^2-7`,
`f(x)+f(2)=x^2+4`) is stripped against a key with no `=`, so an "evaluate
$f(x+2)$" item graded that way needs no MC workaround. Since the Intermediate
Algebra chapter 4 re-review (October 3, 2026): a whole-number coefficient,
`e`, then a sign (`110e+360d`, `3e-2`) is algebra, not scientific notation,
so a source's variable `e` keeps its letter. A chain of operations on one
matrix (or one quantity) asked as separate items prints each item's
starting state in its own stem — "starting from the result above" stems
print the previous item's key. Since the Intermediate Algebra chapter 5 re-review
(October 3, 2026): a combined-function label (`(f+g)(x)=`, `(f-g)(-2)=`,
`(f\cdot g)(2)=`, `(fg)(x)=`, `\left(\frac{f}{g}\right)(x)=`, `(f/g)(-5)=`)
is stripped against a value key, so a function-arithmetic ask needs no
"enter just the polynomial" pin; `no-like-terms` refuses a sum holding an
improper polynomial quotient (`x^3-3x^2+2x+\frac{x+6}{x+3}`), so a
long-division key with a remainder takes `expanded no-like-terms`; and
"with a positive exponent" on a numeral power (`\frac{1}{12^{15}}`) takes
`single-power positive-exponents` (`single-power` alone passes `12^{-15}`). Since the Intermediate Algebra chapter 6 re-review
(October 3, 2026): `factored` (and so every factoring token) refuses a sum
left unsimplified inside parentheses — the substitution left in place
(`(x-5+2)(x-5+4)`), a cube pattern's factors unsquared
(`(x+3)(x^2-3x+3^2)`) — and tells the learner to simplify inside; a GCF-only
ask ("by taking out the greatest common factor") takes `gcf-factored`, which
refuses a GCF taken out in part (`2(4a^3b+…)` for `2ab(…)`) or with the wrong
sign (`4b(-b^2+4b-2)` for `-4b(b^2-4b+2)`), composed with `factored` on an
incomplete key and `factored-completely` on a complete one. A bare command
word in math (`checkmark`, `cdot`, `frac`) is a lint error.
Since the Intermediate Algebra chapter 7 re-review (October 3, 2026):
`solved:<v>` composes — the other tokens read the side $v$ equals — so a
solve-for or variation key that is a fraction takes `solved:<v>
single-fraction reduced-fraction` (refuses `a=\frac{2b}{2bc-2}`,
`h=\frac{2\cdot65}{t}`) and a combined sum takes `solved:<v> no-like-terms`
or `expanded distributed no-like-terms`; equation forms still read the whole.
Since the Intermediate Algebra chapters 8–10 re-review (October 3, 2026):
complex values compare with a tolerance and a numeral fraction whose
numerator holds a radical times `i` is read (`\frac{-4\pm2\sqrt2 i}{3}`
grades `correct`), so a complex solution list needs no "in $a+bi$ form"
pin; `no-like-terms` reads `\frac{16i}{17}` as one term and refuses `5i+3i`;
`expanded`, `single-term` and `no-like-terms` refuse a written power of `i`
(`20i-12i^2`, `i^{35}`), and `single-term` passes `i` and `-i`; `2\sqrt{-3}`
still grades `incorrect` against `2\sqrt3 i` (deliberate). Since the Precalculus chapter 3 re-review (October 4, 2026): a complex key
$a+bi$ takes `expanded no-like-terms` (it refuses `(3-2)+(-4-5)i`,
`1+(-9i)`, `-4\cdot2-4\cdot6i`, and $i$ in any denominator, `4+\frac{6}{i}`),
never `decimal`/`lowest-terms`, which refuse the complex key itself; a list
mixing a real zero with complex ones (`2,3+2i,3-2i`) takes the same form. A
labelled key whose stem prints its bare value (`x=3` after "shifted right 3
units") keeps `solved:x` with the value form (`solved:x decimal`): `decimal`
alone grades the bare `3` correct, and `verify:replay` fails it. When a
source's prompt, drawing, and printed answer disagree, fit the drawing
before choosing: the drawing and the pinned prompt outrank a solution that
matches neither (3.4's "degree 9" graph, erratum 33 as amended). `simplified-radical`
refuses a letter outside the radical in both one-term halves
(`\frac{2x\sqrt{5x}}{x^2}`) and a minus in a one-term denominator, and checks
each endpoint of an interval, union, or inequality. `single-term` and
`single-fraction` refuse exponent arithmetic left written
(`x^{\frac34\cdot\frac23}`) and a numeral perfect root (`\sqrt{25}`);
`rational-exponent` refuses the retyped `(32x^{\frac13})^{\frac35}` and a
decimal exponent; `reduced-fraction` accepts a rational exponent's bar
(`\frac{5n}{m^{1/4}}`). A three-sided estimate key (`6<\sqrt{38}<7`) takes
`decimal` — its given middle is exempt and `\sqrt{36}<\sqrt{38}<\sqrt{49}` is
`form`. A leading `\approx` (or a label, `x\approx`) is dropped on a bare-number
key, so a rounding ask needs no "without the ≈ sign" pin. `vertex-form`
refuses constants left uncombined (`-4(x+1)^2+1+4`, `+0`); `factored` refuses
a compound numeral fraction or an added signed term in a factor
(`(p+\frac{\frac14}{2})^2`, `(a+(-10))^2`); `lowest-terms` refuses a fraction
over 1; `exact-log` takes either term order (`2+\ln9`); `expanded-logarithms`
refuses a power inside a log's argument (`\log_2 x^4`) and a log with a
rational value left unevaluated (`\log 10000`); `single-logarithm` passes a
`\cdot` inside the argument. On an ordered pair or triple key, shape tokens
apply per coordinate as value forms do, so a polynomial tuple takes
`expanded distributed no-like-terms`. A `log` curve with base below 1 trims to
`from`/`to` (graph-core). A paraphrased source stem can drop a source-key
match: keep a source exercise's wording and add the pin after it — a pin
that prints a number of its own ("Round the number of years after 2005 …")
can drop it too; "Round to the nearest year." kept the match (Precalculus
2.3). Since the Precalculus chapters 1–2 re-review (October 4, 2026): a radical
over a variable whose radicand is negative at the small sample points
(`\frac{3x^2}{\sqrt{x-5}}`) is sampled inside the key's own domain, so the
rationalized entry `\frac{3x^2\sqrt{x-5}}{x-5}` grades `correct` and
`\sqrt{x-50}` against `\sqrt{x-5}` grades `incorrect` (a point where the key is
real and the response is not is a disagreement); `reduced-fraction` refuses a
numeral common factor beside a radical (`\frac{6x^2}{2\sqrt{x-5}}`);
`simplified-radical` refuses uncombined terms in a radicand
(`\sqrt{x^2+1+2}`); `point-slope-form` refuses `y=-3x` unless the key's own
point is the origin; `slope-intercept-form` strips a one-letter label that is
not a variable of the expression (`d=100-10t`) and refuses a written zero term
or a parenthesized point-slope shape (`2x+0`, `2(x-0)`); a chained label
(`y=f(x)=\frac{\sqrt[3]{x}}{2}`) is read as one label; and an unevaluated
numeral root (`\frac{\sqrt[3]{x}}{\sqrt[3]{8}}`) is `form` under
`simplified-radical`. A linear-model key (`0.5x+12.5`, `12025-205t`) takes
`slope-intercept-form`, which accepts a function label and either term order
and refuses an unworked slope.

Since the Precalculus chapter 4 re-review (October 4, 2026): an exponential
model or transformed-exponential key (`6(5)^x`, `-\frac13e^x-2`, `4^{-x}`,
`A_0e^{\frac{\ln2}{3}t}`, `90e^{-0.008377t}+75`) takes the new
`exponential-model` token — one exponential term plus at most one constant,
every number finished — which refuses `6\cdot125^{x/3}`, `\frac{750}{125}(5)^x`,
`e^{x+0}`, `-1\cdot10^x+7`, and a regression model typed with more decimals
than the stem asks (`form`, never `correct`); a "change to base $e$" key
composes `base-e exponential-model`, which refuses the printed $ab^x$. A
logistic key has no token yet. `expanded-logarithms` refuses a log of a
polynomial that factors over the integers (`\ln(x^2-9)`), a composite numeral
argument where the key's are prime (`\log_b 14` for `\log_b2+\log_b7`), and
written coefficient arithmetic (`\frac13\cdot2\ln x`); it also grades the
source key `\log_2(-(x-1))` `form` against itself, so a reflected-log key
declares no form. `single-logarithm` requires the argument's numeral work done
(`\ln\frac{6x^9}{3x^2}`, `\log_3(4^2)` are `form`), so a condense ask whose
source accepts an unreduced argument pins "in lowest terms" (4.5). `exact-log`
accepts `\frac{-\ln2}{2}` and a log of a numeral fraction (`\ln\frac{1}{\sqrt2}`,
a source's own printed answer) and refuses `\log 100` for `2`; the new
`natural-log` composes with `single-fraction` for "a quotient of natural
logarithms"; `no-like-terms` refuses numeral exponent arithmetic
(`e^{\frac{10}{2}}-1`). Grading: a nonzero constant below 1 compares relatively
(a tiny scientific-notation key no longer accepts every value under $10^{-9}$),
and a logarithm of a negative argument is non-real, so `\ln x` against
`\ln(-x)` and `\ln|x|` against `\ln x` grade `incorrect`. Gate trap: a
digit-grouped stem (`1{,}000`) now keeps its source-key match (the matcher had
read it as 1 and 000).

Since the Precalculus chapters 5–6 re-review (October 4, 2026): the trig tokens
alone pass written arithmetic, so they compose with a value or shape form —
an evaluated radical key takes `evaluated-trig simplified-radical` (refuses
`\frac{2\sqrt2}{4}` and the unrationalized `\frac{1}{\sqrt2}`), a rational or
integer key `evaluated-trig lowest-terms` (refuses `\frac{30}{34}`,
`1-2(\frac45)^2`), a π-valued key `radians single-term` (refuses
`\frac{6\pi}{4}`, the retyped conversion `270\cdot\frac{\pi}{180}`, the
coterminal step `2\pi-\frac{\pi}{3}`, the half-worked period
`\frac{2\pi}{\frac13}`, `\frac{\pi}{2(3)}`, `\frac{2\pi}{1}`), an inverse-trig
angle `evaluated-trig radians single-term`, and a sinusoid or transformed-trig
formula `no-like-terms`, which now reads inside each function's argument
(`4\sin(\frac{2\pi}{10}x-\frac{\pi}{5})+4`, `2\cdot2\tan(2x)`, `1\sin x`, `+0`
are `form`; the factored phase `4\sin(\frac{\pi}{5}(x-1))+4` passes). Write
every key with `\frac`, never a slash: `lowest-terms` grades `15/17` `form`
against itself. `single-term` now reads interval endpoints one by one and
passes a bare `0`, so `[0,\pi]` takes `evaluated-trig radians single-term`. A
bare number against a degree key (`240` for `240^\circ`) is `form` ("write it
in degrees, with the degree symbol"), and `degrees` refuses arithmetic under
the mark (`\frac{720}{3}^\circ`). `evaluated-trig` refuses an unspaced degree
argument (`\cos45^\circ`; the same word-boundary hole let `\ln1` pass
`evaluated-logarithm`). sec/csc/cot over a variable compare by sampling
(`\frac{1}{\csc t}` is `correct` for `\sin t`), and `single-trig-function`
requires the key's own function on the key's argument, finished: the
cofunction prompt `\cos(\frac{\pi}{2}-t)`, `\sin(-t)` for `-\sin t`,
`\frac{1}{\cot t}` for `\tan t`, `\frac{\sin t}{1}` are `form`. Engine limit:
`\sin t\cdot\frac{1}{\cos t}` parses as $\sin(t\sec t)$ (`incorrect`, not
`form`). Stem trap: "Rationalize the denominator." after "Find $\sin A$" makes
`verify-answers` read $\sin A$ as a printed subject to re-express; pin "Enter
the exact value, with a rational denominator." A `kind="figure"` angle mark is
a figure circle with `from`/`to` (exact arc). A source reference chart placed
directly above the Try It it answers (Precalculus 5.2's special-angles unit
circle and its table above the $\tfrac{5\pi}{3}$ Try It) moves below that Try
It, disclosed; a summary table far above the Practice block stays.

Since the Precalculus chapters 7–8 re-review (October 5, 2026): a lowercase
Greek letter is a one-letter label (`\alpha=27.7^\circ` passes `degrees`;
never `\pi`), a leading `\approx` is dropped on a degree-marked bare-number
key and on each member of a list of bare numbers
(`\alpha\approx27.7^\circ,\beta\approx40.5^\circ`), and a labelled bare count
against a degree key (`A=27.7`) is `form`. Two new trig tokens:
`no-trig-products` (product-to-sum, power reduction, a sum formula expanded in
$\sin x$ and $\cos x$ — refuses `\sin x\cos x`, `\cos x\cos\frac{2\pi}{3}`,
`\cos^2(2x)`, `(1-\cos 6x)^2`; compose `no-like-terms`) and `trig-product`
(sum-to-product — the key's own product, refuses the printed sum, the
half-worked averaged arguments and `\cos(-\theta)`), so those items are
fill-ins, not MC. `no-like-terms` now reads every summed group at any depth
(`\tan(\frac{15x-14x}{10})`, `\frac{-\sqrt3+1}{1-(-\sqrt3)}`), a trig argument
with its degree marks off (`3\cdot45^\circ`, `\frac{240^\circ}{3}`), π as a
numeral in a product (`2\pi\cdot3t`, `2\pi(3)t`), and refuses a numeral times
a fraction (`2\cdot\frac{\sqrt2}{2}`, `\frac14\cdot\frac{1-\cos 4x}{2}`), a
numeral power (`5^3`; base 10 exempt), a compound fraction and a squared
numeral sum (`(1-\sqrt3)^2`); a trig term is never a numeral like term or zero
term, so the polar key `\frac34(\cos180^\circ+i\sin180^\circ)` passes, and a
powered group is a base, so the damped key `10(0.85)^t\cos(36\pi t)` takes
`no-like-terms`. `distributed` and `single-fraction` step over a function's
argument (`\cos(80^\circ)`, `\frac{1-\cos(4x)}{8}`). `simplified-radical`
takes a nested radical (`\frac{\sqrt{2-\sqrt2}}{2}`) and refuses a perfect
power common to a sum radicand (`\sqrt{4x+8}`). On a pair key, a coordinate
the key rounds to a decimal takes a bare number under any shape token, so
`(2\sqrt5,0.464)` takes `radians simplified-radical`. A general solution keyed
with k beside π or a degree mark accepts `\pm k\pi` and `-k\pi` (k ranges over
every integer; `2k\pi` for `k\pi` stays `incorrect`); a degree family key
declares no `degrees`. A product-to-sum or power-reduction ask whose stem pins
"distribute any constant factor" composes `distributed` too (`no-trig-products
distributed no-like-terms` refuses `\frac12(\cos2x+\cos6x)` and
`\frac{\cos2x+\cos6x}{2}`). A "rewrite in terms of $\sin x$ and $\cos x$" key
(a sum formula expanded) takes `expanded no-trig-products no-like-terms`:
`no-trig-products` alone passes the retyped prompt `\cos(x+\frac{2\pi}{3})`,
which is one application, not a product. A Try It whose answer is a scalar
multiple of the worked example directly above it (Precalculus 7.3's
$10\cos^4x$ under the $\cos^4x$ example) prints its key; swap it for a keyed
exercise of the same objective, as for an exact repeat.

Since the Precalculus chapters 9–10 re-review (October 6, 2026): a finished
monomial passes `expanded` as a numeral does (`z`, `-2z`, `\frac12x^3y`;
`(2)(z)`, `x^2x^3`, `x(x+1)` still fail), so a dependent-system general
solution keys the source's writing (`(x,\frac{x+3}{2})`, `(x,2(7x-6))`,
`(2z-6,z+1,z)`) with `no-like-terms`, which refuses `\frac{2x+6}{4}`,
`\frac{4z-12}{2}`, `1z`, `z+0`, `z\cdot1`, a minus left against another on a
fraction (`\frac{-x-3}{-2}`, `-\frac{-x-3}{2}`) and a coefficient with a
factor still to cancel against the sum it multiplies (`\frac13(6x+15)`,
`6(\frac73x-2)`; `\frac12(x+3)` passes); `expanded distributed no-like-terms`
would refuse the source's own `\frac{x+3}{2}`. A dependent-system word problem
whose source prints only "infinitely many solutions" stays a how-many
multiple choice keyed to that answer; the general-solution fill-in (the
Intermediate Algebra 4.4 ruling) applies only where the source prints the
tuple (Precalculus 9.2's salary problem, 9.8's; ruling October 6, 2026). A
primed letter alone in parentheses is the primed letter (`(x')^2`,
`\left(x^{\prime}\right)^2` pass `conic-standard-form` against `x'^2`).
`reduced-fraction` reads a trigonometric application as one variable
(`\frac{12}{2+4\cos\theta}` is `form` against `\frac{6}{1+2\cos\theta}`), and
`no-like-terms`/`distributed` require each term's fraction over a polynomial
to have its polynomial factors cancelled, so a partial-fraction key under
`expanded no-like-terms` refuses `\frac{6x-6}{(x-1)^2}-\frac{5}{(x-1)^2}` and
the half-done `\frac{3}{x+2}+\frac{x^2+3x+2}{(x+2)(x^2+x+3)}` (`expanded`
alone passes `\frac{8-7}{x+1}`). `expanded`, `distributed`, `no-like-terms`
and `polynomial` read each side of an equation key, and under
`no-like-terms` an equation may not write like terms on both sides: a
general-form conic key (`7x'^2+9y'^2-4=0`) takes `expanded distributed
no-like-terms` (rearranged and scaled equations pass; the typed rotation
substitution and `8x'^2-x'^2+…` are `form`), and a polar-to-rectangular key
(`3x^2+4y^2-2x-1=0`) takes `expanded no-like-terms`, which refuses
`4x^2+4y^2=(1+x)^2` and `4x^2+4y^2=1+2x+x^2`. A parabola key takes
`parabola-standard-form no-like-terms`: the token alone passed an unworked
$4p$ (`x^2=-\frac{2500}{20}(y-20)`). A polar conic keyed in the source's
fraction-cleared form (`r=\frac{12}{2+3\sin\theta}`) takes `solved:r
no-like-terms` with the stem pinning whole-number coefficients — no token
enforces the constant-1 standard form, and no 10.5 item asks for it. A
`\mp` beside a `\pm` pairs the signs (`(\pm a,\mp b)` is two points), and a
fraction typed with a unit against a decimal key reports `unit`. Stem trap: a
follow-up item that prints the previous item's key in its own stem
("rewritten in standard form as …, give the directrix") leaks it; say "For
the same parabola $y^2+12x-6y+21=0$, give …" and restate the given data
(Precalculus 10.3, eight stems). A "graph the inequality" exercise split
into a computed fill-in and a recognition multiple choice must not ask a
feature the choice's graphs draw (a vertex, an intercept): every option
draws the same boundary, so the fill-in is read off them. Pose the fill-in
on a sibling exercise whose boundary is not drawn (Precalculus 9.3's
$x^2+y<9$ vertex → $x^2+y^2<4$ radius, October 7, 2026).

Since the Precalculus knowledge-check re-review (October 12, 2026):
`single-logarithm` and `single-term` refuse two numeral coefficients left in
one product (`\log_8(5x\cdot13y)`, `5xy13` for `65xy`); `no-like-terms`
reads two fractions over the same variable denominator as like terms
(`\frac{x}{x^2-2}-\frac{4}{x^2-2}` for `\frac{x-4}{x^2-2}`; numeral
denominators such as `\frac{x}{2}+\frac12` are left alone); `single-term`
refuses a parenthesized term raised to a whole power
(`1716x^{14}(-\frac12)^6`, `\frac{429}{16}(x^2)^7`), so a binomial-term key
takes `single-term` alone; a list of bare numbers or numeral fractions with
a unit word typed after it reports `unit` (`3,2,\frac12 Hz`);
`simplified-radical` takes a factored radicand whose factor is not a perfect
square (`\sqrt{2(2+\sqrt2)}` for `\sqrt{4+2\sqrt2}`; `\sqrt{4(1+\sqrt2)}` is
still `form`); a Greek letter is a coordinate label (`r=9.85,\theta=204^\circ`
grades against `(9.85,204^\circ)` in either order); and `\mathbf{i}`,
`\mathbf{j}` (`\boldsymbol`, `\bm`) around one letter read as the plain
letter. A polar-form key has no token (math.md's notation table). New lint:
`\sqrt` followed by two or more unbraced digits (`\sqrt17` renders and grades
as $\sqrt1\,7$) is an error; `\sqrt3x` stays legal (it is $\sqrt3\,x$).
Knowledge-check lesson: a check item whose stem says "that same sequence /
function" after a yes/no multiple choice assumes the MC's answer — re-pose
it in the source's own wording or on another keyed exercise (Precalculus
11.2, 11.3); and a `\sqrt` key typed without braces around a two-digit
radicand graded a wrong value correct (9.3) — the lint now refuses it.

Gate traps (Elementary Algebra chapter 1, September 27, 2026): the source-key
matcher in `verify-section` compares magnitudes, so an item whose stem prints
`$-10$` in the wording of a +10 source item pairs with it and fails
key-differs — keep a source item's own sign and wording. "Convert $-10$ …
to …" trips the answer check's re-expression rule; ask "What is $-10$ … in
…?". Do not widen a matcher or checker to pass your page; report the case.

### The answerForm sweep (September 26 – October 12, 2026)

What the fixer brief's step 3 said while the sweep ran, kept for the counts:

     the form its key needs). **Sweep every fill-in on your pages whose key
     is a computed number and which declares no `answerForm`** — body and
     Practice alike — and add the form after checking the grader refuses
     the retyped expression. Derek's decision (September 26, 2026): these
     items are fixed chapter by chapter by this re-review, not by a corpus
     pass. The lint has enforced it since October 4, 2026 on every page
     except the Precalculus chapters in `VALUE_FORM_SWEEP_PENDING`
     (`tools/lint/lints.mjs`): when your row closes, delete its chapter's
     entry and make `npm run lint` pass — that is the sweep's check.
     In the same sweep, add `reduced-fraction` to every Simplify fill-in
     keyed `single-fraction` whose key has a sum or difference in either
     half, and check the grader returns `form` on the unreduced fraction.
     The sweep also covers every inequality, interval, and ordered-pair key
     (a value form now applies to each bound, endpoint, and coordinate —
     grader paragraph above): 214 inequality or interval fill-ins had none on
     September 27, 2026. Run the grader on the bound left unworked
     (`x\ge\frac34+\frac16`, `(-\infty,62+45]`) and expect `form`.
     A Multiply or Simplify fill-in keyed a combined polynomial takes
     `expanded distributed no-like-terms` (the Prealgebra 10.3 form), not
     plain `expanded`, which accepts the FOIL line before combining
     (`x^2+9x+9x+81`); 286 items declared plain `expanded` on September 27,
     2026 (Elementary Algebra 6.3 and 6.4 swept theirs).
     Every factoring fill-in ("Factor", "Factor completely", factor by
     grouping or by a pattern) whose key is a complete factorization takes
     `factored-completely` in place of `factored`; run the grader on a
     half-finished product (the GCF left inside, `(x^2+4)(x^2-4)` for a
     nested difference of squares) and expect `form`. A GCF-only ask takes
     `gcf-factored`, with `factored` when its key is not complete and
     `factored-completely` when it is. On September 27, 2026, 292 factoring asks declared
     `factored`; on October 3, 2026, after Intermediate Algebra ch6 and the
     GCF sweep (Prealgebra 10.6, both knowledge checks with GCF asks), the
     remaining plain `factored` asks are Intermediate Algebra KC 1–6 (7),
     and Precalculus 3.4 (4) and 7.1 (1), all pending rows (the
     completing-the-square items of Elementary Algebra 10.2 and Intermediate
     Algebra 9.2 took `factored-completely` on October 3, 2026).
     A radical sum key (Multiply, Add, Subtract, or Simplify — `3+2\sqrt2`,
     `2\sqrt3-3\sqrt6`) takes `no-like-terms` with `simplified-radical`
     (`expanded simplified-radical no-like-terms` for a Multiply); run the
     grader on the uncombined line (`1+2\sqrt2+2`) and expect `form`.

## Figure conversion queue (procedure as it stood, October 2026)

Moved verbatim from the "Static figures" section of `docs/subjects/math.md`
on October 13, 2026, when the conversion backlog closed. The playbook now
states the standing rule only: every math page is spec-first or
`data-pictorial`.

Older sections still carry that helper's pasted `<div class="ap-figure">`
output with its `data-spec` attribute. The form remains valid and lint-
covered; convert a page's figures to `apfigure` shortcodes when you next do
substantive work on the page, and author NEW figures spec-first always.

**Converting a chapter to spec-first figures.** The conversion state is the
content itself — a page still carrying `<div class="ap-figure"
data-spec=…>` or a bare `<div class="ap-figure">` is unconverted; a page
whose figures are all `apfigure` shortcodes is done. No separate ledger
records this. Start from the queue:

```
npm run figures:status -- content/math/<book>/<chapter>
```

Pages listed `converted` are finished — do not touch them. Every inline
`<svg>` on a page counts, inside a `<div class="ap-figure">` or bare in the
markdown. Everything else carries one of two unconverted forms, each with
its own procedure — or a pictorial figure, which is not debt (below).

**Legacy `data-spec` divs — run the converter,** never hand-edit:

```
npm run figures:convert -- --dry-run --gallery /tmp/diff.html content/math/<book>/<chapter>
npm run figures:convert -- content/math/<book>/<chapter>
```

It drops the legacy `"type"` key into the shortcode's `kind` attribute,
keeps the blank lines around every shortcode, and replays each spec through
today's builders, diffing against the SVG it replaces: `=` identical, `~`
label drift (placement or font moved; expected), `~` a dashed guide now
gapped behind label ink, or `!!` geometry drift, which is a bug. It exits
non-zero on any `!!`, and `--gallery` writes the drifted pairs side by side
to eyeball. The converter also renders each pinned spec both ways:
`redundant` means the pin names the side the engine picks unaided — delete
it; `load-bearing` means dropping it re-places a label — keep the pin when it
is what the source figure shows, drop it when the engine reads better.

Delete the redundant ones with the converter, never by hand (by hand is how a
load-bearing pin goes with them):

```
npm run figures:convert -- --tidy-pins --dry-run content/math/<book>/<chapter>
npm run figures:convert -- --tidy-pins content/math/<book>/<chapter>
```

It works per pin, not per spec, and drops a pin only when re-rendering
without it is byte-identical, so a tidied page cannot have moved a label.

**A converted spec may surface a dead curve label.** A legacy `label` on a
curve family is rejected by the lint once the spec becomes an `apfigure`
body. Do not reflexively delete the key: check the printed figure. Where the
source art prints the equation or name beside the curve, restore it as a
`texts` entry; where the print shows a bare curve, the label goes (e.g. a
write-the-equation exercise, where printing the answer on the graph would
defeat it). Run the page back through `check:figures` after adding `texts`.

**Hand-written SVG** (in a bare `<div class="ap-figure">` or loose in the
markdown, no `data-spec`) has nothing to copy: recover the grid, objects,
and labels from the SVG geometry and fit analytic primitives (never
`smoothCurves`). Number lines go through the converter first —
`npm run figures:numberlines -- --dry-run <path>`, then without the flag —
which rewrites a hand number line as a `numberline` spec only when the
rebuilt spec reproduces the drawing's ticks, marker, shade, points, and
title, and prints a reason for each one it skips. The rest is
reconstruction by hand; the re-review campaign runs it as its own rows
(`docs/re-review/README.md`, "Figure conversion rows"). Never
hand-assemble a picture out of `polygons` and `texts`: where the engine has
no primitive for the shape, either extend `graph-core` (Derek's call) or,
for a figure that is genuinely a picture — counters, base-10 blocks,
geoboards, factor trees, fraction circles, percent grids, bar charts,
function machines, mapping ovals, balance scales — keep the SVG and put
`data-pictorial` on its `<svg>` open tag. The queue then lists it as
`pictorial SVG (kept)` and the page can still be `converted`; the layout
gate keeps reading it. (Decision of October 7, 2026: about a hundred such
figures stay hand SVG; they have no ticks or curves for the engine to
improve.)

## Dated notes moved from the playbook (October 13, 2026)

Each bullet names the rule in `docs/subjects/math.md` it came from; the rule
stays there, undated.

- **`factored` / `gcf-factored` ("Which to declare" paragraph).** Intermediate
  Algebra 6.1, October 3, 2026: plain `factored` passed a GCF taken out only in
  part, which is why a GCF-only ask takes `gcf-factored`.
- **GraphPlot: answer shapes and graph recognition.** The graphplot conversion
  queue was adjudicated to zero across every book in August 2026; only a new
  answer form reopens it.
- **Layout gate (`check:figures`).** Inline-SVG overlaps have failed `npm test`
  since September 28, 2026, when the 39 flagged figures were fixed.
- **`data-pictorial`.** Decision of October 7, 2026: about a hundred such
  figures stay hand SVG; they have no ticks or curves for the engine to
  improve.
- **`buildNumberLine` width, `labelDecimals`, `points` options, and
  `annotations`.** Added October 13, 2026 for the hand number lines the
  converter skipped. The sign-chart `rows` / `dividers` came the same day with
  Intermediate Algebra 7.6.
- **Tick options.** `tickKnockout`, relocation, and `xTickOffset` /
  `yTickOffset` landed October 6, 2026 (the 1,327-figure measurement is in
  "Figure engine: tick digits and polar grids" above); `xTickFormat` /
  `yTickFormat` and paren/bracket interval ends October 7, 2026; the grid
  lattice anchored on multiples of the step October 4, 2026; `faint` strokes
  October 6, 2026.
- **Notation table, `x'` row.** Primed variables were taken by folding from
  August 28, 2026; the written-label strip (`f'(x)=`, `f(2)=`,
  `\frac{dy}{dx}=`) from August 29, 2026.
- **Notation table, `polar-form` row.** The no-token ruling is October 12, 2026.
- **Degrees and coterminal angles.** `^\circ` spelled out as
  `\cdot\frac{\pi}{180}` August 16, 2026 (before it, `1400^\circ` equalled
  `320^\circ`); the bare-count `form` verdict came with the Precalculus
  chapters 5–6 re-review, October 4, 2026.
- **Solution sets in both notations.** Until the Elementary Algebra chapter 10
  re-review (September 27, 2026) the engine dropped the variable from a
  chain's first link, so `-2\le x<4` graded `correct` against `-1\le x<4`.
- **Standing notes, "Do not fix deliberate conversions back".** The anecdote
  was the four chapter 11 Practice prompts authored as `multiplechoice` for
  the standard-form class, plus the quotient-to-a-power item that became a
  multiple choice among fraction forms.
- **Standing notes, "A most you can spend key rounds down".** Sara's \$1,000
  for 18 costumes is \$55.55 because $18 \times 55.56$ is over budget; the
  source prints \$55.56 (erratum 1646), and the blind solve caught it.
- **Provenance tags deleted from the token table and prose.** Each tag named
  the re-review row and date that added a clause (Elementary Algebra
  chapters 7–10, September 27, 2026; Intermediate Algebra chapters 3 and
  11–12 and 10.3, September 28 – October 4; Precalculus chapters 5–8,
  October 4–5; the August 16, 28, and 29 grader notes). The full account is
  "Grader closures by re-review row" above.
- **Re-review status lines.** The four "re-reviewed to the A&P standard,
  completed <date>" lines at the top of the playbook stay as status.

## Key terms glossaries split into bullets (October 27, 2026)

Every `## Key terms` block in the four math books was one run-on paragraph
of bold terms (`**variable** — … **constant** — …`), left "open for Derek"
by the Precalculus chapter 3 re-review. Derek ruled that the parent
decides; the blocks were split by script into the life-sciences form, one
`- **term** — meaning` bullet per entry, on 181 pages. A bullet keeps a
definition's own bold (`**base** and **exponent** — …`, the FOIL letters)
and a continuation sentence without a dash joins the entry before it; the
26 blocks written as prose sentences (Intermediate Algebra chapters 2, 7,
and 9: "A **linear inequality** is …") stay prose. The lint now rejects
two glossary entries run together in one paragraph or bullet
(`docs/authoring-playbook.md`, "The section-final Practice block"). No
graded item changed, so the ledger is untouched. Two engine leftovers from
the Intermediate Algebra chapter 3 re-review stay as they are, by the same
ruling: the water-bill graph's per-axis snap at five pixels per dollar, and
the overlap checker's "graze" rating of an arrowhead on an axis letter.

## Practice headings lose their period (November 12, 2026)

Nine objective headings under `## Practice` in Precalculus ended with a period, where every other heading of the four math books has none: the five of 7.2 (“Use sum and difference formulas for cosine” through “… to verify identities”) and the four of 7.3 (“Use double-angle formulas to find exact values” through “Use half-angle formulas to find exact values”). All nine were found by the lint Chemistry chapter 4 added for its own book, run over the library; the period is removed from each. No item, key, or anchor changed: Hugo's heading ids already dropped the
period, so every `#…` link is what it was, and the ledger is untouched. The
rule (`practicePeriodHeadings` in `tools/lint/lints-leaks.mjs`) left the
Chemistry block the same day and is an error in every book.

## Precalculus 3.4: an item bound to the figure above it by its hint's "above" (December 3, 2026)

A re-review row of one item, from `docs/re-review/README.md`, raised by
the lints agent of Chemistry 17.1–17.2. `referencesContext`
(`tools/lib/exercise-context.mjs`) read the question and the hint as one
text, and "below" won only when nothing said "above": a stem's "The graph
below shows a degree-9 polynomial function" beside its hint's "Follow the
How To above" bound the item at line 384 to the degree-6 example's figure
above it (line 366), and the context lint passed. The direction now comes
from the question when the question says one, and from the hint and the
inner text only when it says none (one test, in
`exercise-context.test.mjs`). Measured on the corpus before and after:
one binding moves, this one, to the degree-9 figure at line 395.

No word of the page changed. The item's dependency changed, so it was
re-hashed (`ledger:carry`: carried 0, left to re-read 1) and solved blind
by a fresh Fable agent on the masked page: agreed with the key, no second
defensible option; the solver expanded 0.001(x+5)³(x+1)²(x−3)⁴ and got the
figure's ten coefficients. Its one page remark — the degree-6 example's
solution says "of degree n" under a stem that says degree 6 — is the
source's wording (m49347) and stays. No erratum, no baseline moved.
`verify-section` and `npm test` green. Cost: one solver, 68k tokens.

## Intermediate Algebra and Precalculus: seven answer displays grouped, and the display rule on for every book (December 4, 2026)

Two re-review rows, one per book, from `docs/re-review/README.md`, raised
by the Chemistry 17.4 run (its "For Derek" item 6) and approved by Derek.
The digit-grouping lint exempted every bare number from 1000 to 2099 in an
`answerDisplay` as a possible year; on Chemistry the exemption had been
narrowed the day before. Measured on the math books before any edit: 12
values on 9 displays — the seven below and two Precalculus displays that
are years (1.2's domain read off a year axis, 2.1's `2012-2009`), no other.

- **Intermediate Algebra**: 4.7 twice (`\geq1000` → `\geq1{,}000`;
  `\geq1500` → `\geq1{,}500`), 11.3 (`\tfrac{x^2}{1225}+\tfrac{y^2}{1000}`
  → grouped), Knowledge Check 7–12 (`\tfrac{x^2}{2025}+\tfrac{y^2}{1400}`
  → grouped).
- **Precalculus**: 4.1 (`2000(0.1)^x` → `2{,}000(0.1)^x`), 4.7
  (`1350e^{0.03466t}` → `1{,}350e^{0.03466t}`), 10.3 (`y^2=1280x` →
  `y^2=1{,}280x`).

Each was read against `docs/subjects/math.md` "Writing patterns" (every
number of four or more digits is grouped; a calendar year is the
exception) and its page's sibling displays, which already group. Only the
`answerDisplay` changed: `ledger:carry` carried all 7 records, none
re-solved, and the 7 stranded records were pruned (20,183 remain).

The rule (`DISPLAY_YEAR_BAND_ON` in `tools/lint/lints.mjs`, which retires
the Chemistry-only switch) now holds in every book, with no marker on any
item. A band value in a display is a year when the closing asks a year;
when the stem prints it in prose after "in", "from", "to", "between" and
the like ("by" is not one: "grew by 1400" is a quantity) — Precalculus
2.1; or when the item reads a figure whose axis is drawn ungrouped and
the value lies on that axis — Precalculus 1.2. One test, on the real
stems, each reading seen to fail first. 0 hits in every book.

Left as found, for the next rows: Precalculus 1.2's "Using the World
Population Increase graph above" binds no figure (the phrase is not one
`exercise-context.mjs` reads), so a blind solver is not handed the graph;
the lint's grouped-number skip runs across braces (`1{,}442}{2012` is read
as one number; a strict pattern uncovers one more value, a year);
Precalculus 4.1's stem prints `$(0,2000)$` ungrouped in math, which the
prose year exemption lets through — a stem edit re-hashes the item. No
erratum, no baseline moved. `verify-section` on the six pages and
`npm test` green. Cost: one Author-kind agent, 105k tokens.

## Three displays and four bindings from the Chemistry 17.5–17.7 run (December 4, 2026)

Found by lints written in that run (`docs/history/chemistry.md`), fixed
with no item touched: a rule drawn on a row that ends in a subscript, in
Intermediate Algebra 12.1 (two displays) and 12.2 (one), given the
`\\[6pt] \hline \rule{0pt}{3ex}` form (lint `array-subscript-before-hline`,
on for every book). `exercise-context.mjs` now reads "using the <name>
graph above" where the name picks out one block: Elementary Algebra 2.7
(two items) and 4.7 and Precalculus 1.2's World Population Increase item
are bound to their block, their ledger records carried by
`ledger:carry rebind`; the Precalculus item's key was not re-solved (its
hash and key are unchanged).

## Precalculus 4.1: a stem coordinate grouped, and an item that groups a value groups it everywhere (December 4, 2026)

A re-review row of one item, from `docs/re-review/README.md`, carried from
the entry two above and from item 7 of the Chemistry 17.5–17.7 run. The
stem "passes through the two points `$(0,2000)$` and `$(2,20)$`" printed a
quantity bare: 2000 is the $y$-coordinate of a point, the initial value
$a$ of the model, and the item's own display has read `2{,}000` since the
display sweep; nothing in the stem names a date. It now reads
`$(0,2{,}000)$`, as the page's sibling stems write a grouped number in
math (`$j(x)=1{,}095.6^{-2x}$`). The key, the hint, and the display hold
no other four-digit number. One body line of the same page had the same
defect and no item on it: the continuous-compounding example's
"\$1{,}000, so `$P=1000$`" is now `$P=1{,}000$`, as the page's other
example writes `$P=3{,}000$`.

A stem edit is not a carry: `ledger:carry plan` carried 0 and left 1 to
re-read, so the item (`a89e8f47950fd7f5` → `44d1a4afd4374a46`) was solved
blind by a fresh Fable agent on the masked page — agreed with the key, no
second defensible value ($b=-0.1$ is excluded by the page's $b>0$) — and
its derivation note was carried by hand. The stranded record was pruned
(20,217 remain).

The lint (`tools/lint/lints.mjs`, beside `DISPLAY_YEAR_BAND_ON`): a
1000–2099 value an exercise prints bare in math — stem, hint, or option —
while the same exercise prints that value grouped is an error, unless the
closing asks a year or the stem prints the value in prose as a year. The
same reading is taken by paragraph over body prose (exercises and figure
specs left out), which is what the `$P=1000$` line was. Two tests, on the
real stem and the real body line, each seen to fail first. 0 hits in
every book after this page's two fixes. `docs/subjects/math.md` "Writing
patterns" names the reading in the sentence on the 1000–2099 band.

The solver's page remark was read against the pinned CNXML (m49361): the
India example's "At the beginning of this section, we learned that the
population of India was about $1.25$ billion in the year 2013"
(`fs-id1165135541867`) stands beside an opening that gives $1.39$ billion
in 2021 (`fs-id1165137640062`, its footnote still "Accessed February 24,
2014"). The page prints both as the source has them, so it is the
source's stale back-reference: erratum 3923, the page left as printed
(the example is sound on its own data, $1.25(1.012)^{18}\approx1.549$,
and the China Try It is built on the same 2013 base; no key or item
depends on the phrase; the math playbook prescribes no note for it).

One erratum (3923), no baseline moved. `verify-section` on the page,
`tools/lint/lints.test.mjs` (152 pass), and `npm test` green before the
follow-ups; after them `verify-section`, the lint test file, and the
content lint (1,092 files, 0 errors). Cost: one solver, 57k tokens.

## Precalculus 7.1: an axis name written as math (December 10, 2026)

Section 7.1's "**y-**axis" (line 110) is "$y$-axis": the emphasis closed
after a hyphen, which the lint written in the Chemistry chapter 20 run
(`EMPHASIS_CLOSED_AFTER_HYPHEN`, an error in every book) refuses. No item,
key, or erratum; `verify-section` on the page green.

## Calculus Volume 1 begins: the pilot, Sections 2.1 and 2.2 (December 13, 2026)

Calculus Volume 1 (Strang and Herman; `openstax/osbooks-calculus-bundle`
pinned at `a1d4e43b`, 55 modules, six chapters, 45 sections) is `scaffolded`
on the branch `calculus-volume-1`. The pilot authored Chapter 2's first two
sections, "A Preview of Calculus" and "The Limit of a Function", to find
what the book needs before a chapter is run at scale. Chapter 1 has a
scaffolded landing only (the validator will not let a book begin at folder
`02`).

**How it ran.** One Opus author per section from a draft brief, two fix
rounds each on the parent's rulings, one independent Opus checker per
section (2.1: 22 of 22 items agree; 2.2: 40 of 40, one `ariaLabel` that
restated an item, one fitted curve with a plateau the source lacks), then a
fresh Fable solver on masked pages: 60 items, 57 agree, 0 disagree, 3
"also defensible" flags settled against the CNXML. A third round on 2.1
after Derek's review shaded its four area figures and refitted Figure 2.11;
the one item that reads a changed figure was solved again.

**What the pilot ruled** (now `docs/subjects/calculus.md`): a numeric limit
is a fill-in; an infinite limit is a fill-in keyed `\infty` or `-\infty`
under one fixed legend sentence; a set that offers non-existence is one
multiple choice per item whose options are the plausible values plus
`does not exist`; a keyed exercise that builds on an unkeyed one carries
that step in its own stem; examples are titled headings. The first shape
tried for the third ruling — an outcome question with a `followup` for the
value — told the learner the limit was finite and was withdrawn.

**What the tools learned**, each with a test:
- `openstax-source.mjs` reads `note class="checkpoint"` as a Try It.
- The exact-form lint accepts `decimal-or-fraction` on a terminating key.
- `verify-source-keys` no longer reads a math exercise's lettered parts as
  multiple-choice options (`partsNotOptions`).
- `verify-replay` exempts the infinity legend (`OUTCOME_LEGEND`).
- `documentation.test.mjs` allows a scaffolded book in the upstream report
  when the lock marks it unfinished.
- graph-core gained `areas` — a fill between two exact curves over an
  interval, evaluated by the same code that strokes them (`analyticCurve`);
  all 1,588 existing specs build byte-identically. The overlap gate now
  reads a faint unstroked fill as background in spec figures as it already
  did in inline SVG (grazes 482 → 443, real overlaps 0 before and after).
- `tools/verify/probe-answer.mjs` grades responses against a key from the
  command line, for ruling an answer shape before a wave.

**Source.** Errata 4269–4274 (2.1 Exercise 13's key; Exercise 7h's nine
figures; "aproximate" twice; "1.9999" twice in the Checkpoint 2.6 and 2.7
hints; Exercise 41's cell a and its limit variable; stray punctuation in
Example 2.11), and three suspicions reviewed and not errata.

**Baselines.** Replayed 10,918 → 10,953; exercises 20,882 → 20,944;
confirmed 9,500 → 9,501. Only one calculus item is confirmed mechanically:
the matcher pairs few of this book's items, so the checker's solve and the
blind solve are the readings its keys rest on.

**Open for the chapters ahead.** Three answer forms, each before the
chapter that first needs it: `antiderivative` (4.10; compare by
derivative, require the constant), evaluated definite integrals (5; the
existing value forms), and `integral-setup` (6; require the integral sign,
compare by numerical integration). MathLive already types `int`, `lim`,
`sum`, and `infty` into templates; the on-screen keyboard's reach to them
on a phone is unchecked. Section 2.5 must settle `\varepsilon` against
`\epsilon` on the grader.

**Cost.** Subagent tokens: authors 473k and 208k, checkers 183k and 330k,
solvers about 160k, the area primitive 171k, the errata Clerk 67k.

## Calculus Volume 1, Chapter 2 finished: Sections 2.3 to 2.5 (December 13, 2026)

The pilot went on through the chapter: "The Limit Laws", "Continuity", and
"The Precise Definition of a Limit" (modules m53492, m53489, m53493), run
from `docs/briefs/calculus/run.md` to find what the recipe lacked before a
chapter is run at scale. Chapter 2 is whole; the book stays `scaffolded`.

**How it ran.** Prep by a new tool; one Opus author per section, three fix
rounds each; one independent Opus checker per section (2.3: 34 of 34 keys
agree; 2.4: 24 of 24; 2.5: every key right and all twelve "largest
$\delta$" keys confirmed largest by calculation); one fresh re-checker for
the chapter after the second fix round, reading only what that round
changed (11 findings, two of substance: the Student Project's angle arcs
marked half the angle the steps use, and a refit had given the two panels
of the infinite-limit figure different curves); then a fresh Fable solver
on masked pages: 98 items — the three sections' 85, the pilot's 11 whose
`[T]` marker left the stem, and 10 on three finished pages — 95 agree, 0
disagree, 3 "also defensible" flags, all on 2.2 and all settled as the
pilot settled them. Two items changed in the third round were solved again
by a second fresh solver; four whose hints alone changed kept their answers
(a multiple choice's hint is in its hash). Eight `selfcheck` records, the
math shelf's first in a section's Practice, read by the parent.

**What the chapter ruled** (now `docs/subjects/calculus.md`, rulings 13 to
21, and its transcription table):
- A proof or an explanation is graded on the one choice it turns on — the
  $\delta$ a proof chooses, the condition of continuity that fails, the
  interval the Intermediate Value Theorem needs — and is otherwise a
  `selfcheck` whose model answer is the source solution.
- A bound has one right answer: the source keys "$\delta\le2$", and an item
  that took every smaller $\delta$ would take `0.001` everywhere, so the
  stem is pinned "Enter the largest such $\delta$." and author and checker
  each confirm the key is the largest. Exercise 181's printed bound is not
  (the drawn curve gives $\sqrt5-2\approx0.236,$ the key says 0.25); it is
  left unasked and logged.
- Continuity questions are one multiple choice over a fixed class
  (`continuous`, `removable`, `jump`, `infinite discontinuity`).
- The infinity legend marks a Practice group, not a source set: regrouping
  by objective had left it only on the infinite-keyed items of three
  groups, where it gave their answers away.
- A multiple choice with no natural option order varies its key's position.
  The parent's own rulings had listed the key first, and every such item on
  2.4 and 2.5 was keyed in position one.
- A hint never states a true/false verdict or asks a question whose answer
  is the key; an author item never asks for what the page prints.

**What the tools learned**, each with a test:
- `tools/source/calculus-prep.py` — `inventory`, `shapes`, `pages`,
  `run-facts`: the chapter's modules, checkpoint and exercise numbers,
  answer shapes, PDF renders, and a run-facts draft. It found that Section
  2.3's first checkpoint is 2.11, which the parent had assumed was 2.10.
- The grader reads `\epsilon`, `ε`, and `ϵ` as `\varepsilon` (MathLive's
  "epsilon" shortcut types `\epsilon`; before, a right answer in the other
  spelling was marked wrong), and a typed `δ` and `∞` as the commands.
- graph-core gained `xMarks` and `yMarks`: a tick with a letter or an
  expression at a named position on an axis ($a,$ $L+\varepsilon$), with
  errors for a mark outside the window, on a numbered tick, or repeated.
  All 1,588 existing specs build byte-identically. Sections 2.1 and 2.2
  were brought to it (Figures 2.4 to 2.6 and 2.20).
- Four lints: the infinity legend on every limit fill-in of a Practice
  group that holds an infinite key; the key's position across a page's
  free-order multiple choices; `$f(a)$` no longer read as a part label
  "(a)"; and the legend no longer read as a retyped subject.
- `verify-source-keys` reads a model answer that is one mathematical
  statement by the characters it prints (Checkpoint 2.29's verbatim line
  had been called a 50% departure), and `verify-replay` exempts the two
  exact $\delta$ pins as it exempts the legend (`VARIABLE_PINS`).

**Finished pages touched.** The key-position lint fired on three: Prealgebra
5.7 (two estimate items, keys both fourth), Precalculus 3.6 (four
Descartes' Rule items, keys all first), and Precalculus 4.2 (five end
behavior and asymptote items, keys all first). Their options were put in a
natural order (bounds ascending; the count of positive roots ascending;
one fixed order for the four end behaviors), no stem or key changed, and
the ten items were solved again with the chapter. On 2.2 the `[T]` marker
left eleven stems, as the transcription table already said.

**Source.** Errata 4275–4289: exercise 123's key against its drawn curve;
a figure link that points at its own figure; "making sure that." before
its condition; exercise 97's limit variable; "if the function continuous";
the rocket exercise 171, whose key needs the magnitude of a negative force
and a value of $g$ the book never gives; exercise 131's answer, which
classifies nothing; Checkpoint 2.27's missing parentheses; Figure 2.40,
which draws $y=3x$ under the label $2x+1$; exercise 181's bound; exercise
195's sign; exercise 205's solution, which is not a proof; Figure 2.28's
alt text and its misplaced tick labels; and a stray semicolon in
Archimedes' dates. Ten suspicions reviewed and not errata.

**Baselines.** Replayed 10,953 → 10,996; exercises 20,944 → 21,029;
confirmed 9,501 → 9,504.

**What the next chapter should know.**
- Authors build their page from a template of their own: a parent edit to
  a page between rounds is lost unless the fix message names it. Say
  "re-read the file before editing" in every fix message, and check the
  parent's edit survived.
- `verify:replay` is not part of `verify-section` or `npm test`; it runs
  inside `baseline:update`. Run it on each page before the blind solve.
- A fitted curve was sent back three times in this chapter (a plateau, two
  panels with different curves, a tip short of the grid). The checker's
  brief now asks for the slope at both ends and, for a figure in panels,
  whether the panels draw one curve.
- Hollow dots are drawn unfilled, so an axis or a curve shows through
  them, in every book; a knockout behind the dot is an engine change that
  touches every graph and was left for Derek to decide. (Decided and done
  the same day: the next entry.)

**Cost.** Subagent tokens, each agent's last reported figure: authors about
430k, 319k, and 345k across three rounds each; checkers 280k, 233k, 205k;
the re-checker 216k; solvers 259k and 62k; the prep tool 174k; the marks
primitive 188k; the pilot-page fixer 97k; the errata Clerk 82k — about 2.9
million for three sections and the kit, before the parent.

## Hollow dots knocked out, and a lint for a letter on an axis (December 13, 2026)

Derek's rulings on the chapter 2 close-out's three open items, applied by
the parent in one session with no subagent.

**Hollow dots.** A hollow dot was a ring with `fill: none`: the axis, a
gridline, and the curve drawn to its open end ran through the hole. The
engine cannot fill the ring with a page colour (tinted callouts, dark
mode), so the strokes are masked out of the hole by the mask the tick
digits already use: `knockout` is now `{ texts, dots }`, `dots` naming the
hollow `<circle>` elements, and `figure-svg.mjs` adds a black disc per dot,
out to the ring's centre line. It covers an open point of a graph and an
open marker or interval end of a number line (whose baseline and shaded
ray ran through the circle), and it is not an option: `tickKnockout: false`
is about the digits. A figure with no hollow dot and no tick digit still
serializes byte for byte as before (the capture's test now uses the
capture with its one hollow dot filled). The fifteen pages that draw one —
Calculus 2.2 to 2.5, Precalculus 1.2, 1.5, 2.4, 3.2, 3.4, 3.7, 12.1 to
12.4, and Knowledge Check 7–12 — change on the page with no spec edit.
The hand-authored inline `<svg>` circles of Prealgebra, Elementary
Algebra, and Intermediate Algebra chapter 1 are counters and fraction
circles, not dots, and are untouched.

**A letter on an axis.** `figure-axis-letter` (an error, every book)
refuses a `texts` entry that names an axis position — the rule is in
`docs/subjects/math.md`, "Static figures", tick rule 5. It fired on 19
figures of eight pages, all converted to `xMarks` / `yMarks`: Calculus
2.1 (two: $a,$ $b$), 2.2 (the shock-wave figure: $\rho_1,$ $\rho_2,$
$x_{SF}$), 2.4 (two: the asymptote's $a,$ which had stood 0.3 to the left
of its line, and the Intermediate Value Theorem's $c$); Precalculus 1.3
(one: $a,$ $b,$ $c,$ $f(b)$), 5.2 (one: the foot $x,$ and the hand-drawn
tick and "3/7" on the $y$-axis with it), 5.3 (one: $y$ and both hand-drawn
ticks; "12/13" keeps its `texts` entry beside a bare mark, because the
label centred on its tick touches the circle's rim), 12.1 (two), and 12.3
(nine). The first draft of the rule, without its third condition, fired
on 49 pages — every $\theta,$ $t,$ $r,$ and $\delta$ near an axis — which
is why the rule asks that something stand at the coordinate. Each of the
19 was rendered and read against its `ariaLabel`; no label, item, key, or
hint changed.

**The worktree.** `.claude/worktrees/agent-aa34769bdbaf30e77` and its
branch were removed after each of its five uncommitted files' added lines
was found in the committed tree.

**What the next chapter should know.**
- A named axis position is a mark from the first draft; the lint's message
  prints the entry to write.
- A hollow dot needs nothing from the author: draw the curve to the point
  and set `"open": true`.
- A number that names one axis position by hand (5.2's "3/7" with its
  drawn tick) is the same defect, and the lint cannot see it: one or two
  numbers on a row are also a unit circle's intercept labels.

## Calculus Volume 1, Chapter 1 — Functions and Graphs (December 13–14, 2026)

Sections 1.1 to 1.5 in one wave from `docs/briefs/calculus/run.md`, after
`main` was fast-forwarded to the branch (Chapter 2 and the hollow-dot
engine change). The chapter is the book's review of precalculus: 151 keyed
section exercises and 35 checkpoints, 41 worked examples, about 120 figure
specs. It ships 214 graded components and two self-checks.

**What the chapter needed that Chapter 2 had not ruled.** Nothing here is a
limit; nearly every shape is `math.md`'s. The run facts carried 25 rulings,
and ten survive as `calculus.md` rulings 22 to 31: domains and ranges in
interval notation whatever the source prints; closed classes as one
multiple choice in one order; "find the values, if they exist" (the part
that can fail is a multiple choice on every exercise of the set); a graph
the learner draws (a `graphplot` for a line or parabola, a graph choice
otherwise, never the lettered part); "match the equation to the graph";
complete descriptions for a transformation, a piecewise formula, a phase
shift; a general solution with $n$; change of base; a Practice item never
re-asks the body; Practice size.

**Grader.** A domain typed by what it leaves out — `x\ne4`, `x\ne0,-4`,
`x\ne\pm3` — graded `incorrect` against the interval key, and the source
prints its domains that way. `excludedPointsSet` reads it as the set
(`form`, "now write it in interval notation"); a ± response reaches the set
reader only when it is such a domain. `probe-answer.mjs` takes a fourth
member, the `answerMode`, since a reordered unordered list probed
`incorrect` without it.

**What the checkers and the solve found.** No wrong key in 214: five
independent checkers solved every item by script, and two blind solvers
agreed with every key but one — 1.5's pH of eggs, where "Round answers to
one digit" let 7.8 stand beside the key 8 (now pinned). The findings were
of other kinds:
- A Practice item that re-asked the body: 1.4's exercise 205 on Example
  1.31's own function; 1.3's exercise 119, Checkpoint 1.17 run backwards.
- An item settled by its neighbour: 1.1's even/odd items under each
  graph's symmetry item (a parent ruling, R19's size cap, had also left the
  increasing/decreasing definition ungraded; two interval items replaced
  two parity items, and the solver then showed the page's non-strict
  definition admits $(-\infty,\infty)$ — the pin says "strictly").
- A false hint (1.5: "a base between 0 and 1 has a negative logarithm")
  and two hints that gave the verdict.
- A value-or-point ask (1.2's $y$-intercept: `(0,-5)` is `incorrect`
  against `-5`; pinned "Enter its $y$-value.").
- Figures: labels on the wrong curve (1.5's Figure 1.44, 1.2's Figure
  1.18), dropped axis titles and unnumbered ticks, a ramp with five steps
  for seven, paired panels at two scales.

**Source.** Errata from 4290: "range of $f$" for $f\circ g$ (1.1); two
alt texts, the Checkpoint 1.14 answer graph's slope, exercise 79's tick
label, and "a,b are both not zero" (1.2); Checkpoint 1.21's solution with
every function name dropped, and a table summary's $\cos0=0$ (1.3);
exercise 221a's 92° for 91°, two alt texts, "We say a $f$" (1.4); "a=3 and
e=3", a missing $f$, an identity with no "= 1", and $1/2e^{-x}$ beside
$(1/2)e^x$ (1.5). The corrections printed on pages have their
`reconciliation-decisions.json` entries — the book's first: Chapter 2's
pages carry none, which is open below.

**What the next chapter should know.**
- The parent's instruction is checked against the art by the author: "draw
  ovals" was wrong (the source draws rounded rectangles), and "print the
  number ungrouped" met the lint. An author who says so is right.
- A re-ask of the body and an item under the item that settles it are the
  checker's to find; both are now rulings (23, 30).
- `source:diff` reports a list item's bare MathML as ADDED; a graph-choice
  option spec is not rendered by `render-page-figures` (render each with
  `render-figure.mjs`); a point's `labelSide` takes compass keys and fails
  opaquely on `right`.
- A lone figure fix after the last round is still a message to the author:
  the page is rebuilt from the author's template.

**For Derek.**
1. *Grader gaps left open.* `exponential-form` passes a trivially true
   $b^y=b^y$ (`e^{-3}=e^{-3}`) on every item of 1.5's set, and no token
   refuses $-\tfrac{2}{x}$ retyped as its unsimplified $f(-x)$ or
   $\sqrt{6(a+h)+5}$ for $\sqrt{6a+6h+5}$ (1.1 asks sibling parts
   instead). Recommendation: close the first with a "the other side is the
   key's number" test in the token; leave the second until a chapter needs
   it.
2. *Chapter 2 has no `reconciliation-decisions.json` entries* for the
   corrections its pages print. Recommendation: one Clerk pass from errata
   4275–4289.
3. *The rulings to look at on the pages*: interval notation for every
   domain and range (1.1's "Determine the domain and range" group); the
   graph choices (1.2's shifted-graph group, 1.4's inverse graphs); change
   of base asked as a quotient of natural logarithms (1.5); $f(0)$ as a
   multiple choice with `undefined` (1.1's first group).
4. *The uncommitted symbol-names work* in the tree (not this run's) met
   this chapter twice in `audit:build`. Its box named ∪ on Section 1.1,
   where only a fill-in's `answerDisplay` prints it: `symbol-first.html`
   counted a `<template>` and the audit does not. The parent added the one
   line that strips it — an edit to that work's own uncommitted file, left
   uncommitted with it. And 1.2's figure label printed ∛, a character the
   library has no name for; the page writes ³√ beside its ⁵√.
   Recommendation: keep the strip, and decide whether ∛ and the index
   forms get an entry in `data/math-symbols.json`.

**Cost.** Subagent tokens, each agent's last reported figure: authors about
190k, 165k, 365k, 350k, and 355k across four rounds; checkers 317k, 328k,
279k, 245k, 211k; the re-checker 227k; solvers 144k, 159k, and a third for
seven items; the errata Clerk about 100k — about 3.5 million for five
sections, before the parent.


## Calculus Volume 1, Chapter 3 — Derivatives, and four Chapter 1 recommendations (December 14, 2026)

Sections 3.1 to 3.9 from `docs/briefs/calculus/run.md`, in two waves (3.1
to 3.5, then 3.6 to 3.9), after the Chapter 1 entry's recommendations were
applied. The chapter ships 306 graded components and no self-check; it
asks 37 errata (4307 to 4343) and 20 reconciliation decisions of the
source.

**The Chapter 1 recommendations.** `exponential-form` now refuses a number
side that restates the power ($e^{-3}=e^{-3}$), on all 15 items that use
it. Chapter 2 has its eight `reconciliation-decisions.json` entries, from
errata 4276 to 4289; seven errata needed none. ∛ and ∜ are in
`data/math-symbols.json`, and the `<template>` strip stays — both in the
symbol-names work, which is still uncommitted. The second gap
($\sqrt{6(a+h)+5}$ retyped) was left, as recommended.

**The grader, before and during the wave.** A derivative chapter's keys
are expressions, and probing them before the wave found what no earlier
book had asked of the grader:
- An unevaluated `\frac{d}{dx}(…)`, `(…)'`, or `\lim` typed as the answer
  graded `correct` with no token. It is now `form` whenever the key writes
  none, so a derivative key needs no `answerForm`.
- Equivalent writings on a restricted domain graded `incorrect`
  (`-(1-x^2)^{-1/2}` against `\frac{-1}{\sqrt{1-x^2}}`): two fixed sample
  points fell inside $(-1,1)$ where three were required. The grader now
  searches for points where the key is real.
- `\sin x\ln x` was read as $\sin(x\ln x)$ and `\cos x(x+\cos x)` as a
  cosine of the product — the source's own keys for 3.5's exercises 181
  and 195. A bare trigonometric or logarithmic argument now closes before
  a following function, `\sqrt`, `\frac`, `e^{…}`, `\cdot`, or a bracket
  once the run holds a letter; a numeral run before a bracket
  (`\sin 2(x+1)`) is unchanged. None of 18,129 existing keys changes its
  reading.
- The parse added for the first fix left `f` and `g` declared in the
  engine, and later answers on the same page graded `incorrect` (3.3's
  checker found it). `checkAnswer` now clears every declaration a call
  adds; an older, harmless leak in the committed grader goes with it.
- From the authors and checkers: an interval with an infinite end under a
  value form; $e$ as a bound in an inequality; `\arcsin x` graded equal to
  `\arcsin y` by the engine; and an exact value under a rounding pin, now
  `form` ("round it as the question asks") where it was `incorrect`. The
  first three predate this run.

**Figure engine.** A number line takes a `path` key — stops, a lane a leg,
exact quarter-circle turn-arounds, an arrowhead a leg — for 3.4's
Figure 3.24, the path of a particle, which no primitive could draw; the
first draft had shipped it with one leg missing and a footer sentence.

**Tools.** `verify-answers` no longer reads a printed
$\tfrac{d\theta}{dx}$ as a quotient of letters. Five sound coincidences
entered `verify-replay`'s list (a one-sided limit of 1 at $x=1$; the
pendulum's $a=0$ and $b=3$).

**What the checkers and the solve found.** No wrong key in 306: nine
checkers solved every item, and the blind solvers disagreed with none. The
findings were of other kinds:
- A key from a source defect: 3.7's exercise 273 asks $(f^{-1})'(0)$ on
  $0<x<\tfrac{\pi}{2},$ where $f>0$; not asked.
- A parent ruling a checker overturned: 3.2's exercise 67 was left unasked
  as a key defect on the author's reading of the art; the checker measured
  the art as $\cos(\pi x/3)$ and the author's re-measurement at 600 dpi
  agreed. Only its alt text is wrong.
- Leaks through hints: a hint that only the failing case of an "if they
  exist" set carried (3.3); a $\tfrac{dy}{dx}$ hint printing the inner
  function the choice above asks (3.6); a hint whose words fit one option
  (3.1, 3.2).
- A second defensible answer, from the solvers: a closed end at $t=0$ on
  3.4's intervals; isolated zeros of a velocity beside its interval; the
  continuous reading of "5% per year" (3.9). Each is now a pin.
- A correct answer refused: an exact fraction under `decimal` (3.1, 3.2);
  a decimal where nothing said "exact" (3.9); five ordinary writings of a
  general solution, and a pin that printed its period (3.5).
- A multiple choice the majority pattern answers (3.9's $N'(0)$).
- Figures: a fitted curve that droops at a tip (3.1), a fit half a unit
  off the art (3.2), tick digits cutting curves, labels under curves.

**What the next chapter should know.**
- The second wave was launched before the first wave's solve, against
  run.md §1 step 8, with the checkers' lessons in the run facts. Its four
  drafts needed no first fix round and its re-check found two presentation
  items; the solve's lessons (pins) reached it by adjudication.
- An author's "the source is wrong" about art is a measurement to repeat:
  ask for pixel positions before ruling an exercise unasked.
- The grader is one file many agents probe: a change lands, then the
  pages are re-probed. Probe order matters to no verdict now.
- `source:diff` reports verbatim solution sentences that hold math as
  ADDED; `verify-section`'s facts panel counts `figures 0` on a page with
  `apfigure`s; a point's `labelSide` still fails opaquely on `right`.
- The last two fixes to 3.6 and 3.9 were the parent's by hand: those
  authors' templates are one edit behind their pages.

**For Derek.**
1. *Figure 3.33's $y$-axis break* (3.9) is not drawn: the engine has no
   break primitive, and the footer says so. Recommendation: leave it — the
   checker judged the drawing not misleading and no item reads it.
2. *`\log_3 7(…)`* reads the bracket as part of the logarithm's argument
   (a numeral run before a bracket is kept, as in `\sin 2(x+1)`), so one
   factored writing of 3.9's exercise 345 grades `incorrect`.
   Recommendation: leave it; the reading is the conventional one.
3. *The rulings to look at on the pages*: "Differentiate both sides as
   written." on every implicit derivative (3.8); the open-interval pin
   (3.4's exercise 151); the decomposition choices (3.6's exercises 221
   and 225); the graph choices for a derivative's sketch (3.2's exercises
   65 and 67); Figure 3.24 (3.4).
4. *Errata rulings the Clerk left to the parent*: 3.1's exercise 37b
   (inconsistent rounding) and 3.2's Checkpoint 3.9 hint (it prints
   Checkpoint 3.6's answer) are under "reviewed and not errata".
   Recommendation: leave both there — the first is a rounding convention,
   as Chapter 1 ruled, and the second is the source's own design (it
   builds on the earlier checkpoint), not a false statement.
5. *The symbol-names work* is still uncommitted and not this run's.

**Cost.** About 5.2 million subagent tokens for nine sections, before the
parent and the kit; the breakdown is at the foot of run.md.

## Calculus Volume 1, Chapter 4 — Applications of Derivatives (December 14, 2026)

Sections 4.1 to 4.10 from `docs/briefs/calculus/run.md`, in one wave of
ten authors. The chapter ships 343 graded components and four self-checks;
it asks 39 errata (4344 to 4382), 33 items reviewed and not errata, and 30
reconciliation decisions of the source.

**The grader, before the wave.** Probing the chapter's answer shapes found
five things:
- A differential ($dy=2x\,dx$) and a general antiderivative ($x^2+C$) had
  no form: the bare coefficient and the antiderivative without its
  constant graded `correct`. Two tokens, `differential` and
  `plus-constant`, are in `math.md`'s table.
- **A hang, live on every book.** The engine's `isEqual` never returns
  when an operand divides by a symbol and holds a non-integer constant
  (`\frac{1}{2\pi r^2}` against `\frac{1}{72\pi}` under `no-like-terms`):
  the page would freeze on such an answer. The grader now screens that
  shape before the engine sees it; a sweep of 37,728 gradings finds no
  hang.
- A one-member key under `answerMode="unordered"` graded itself
  `incorrect`; it now grades as it would with no mode (no existing item
  was affected, and the lint still refuses the mode on such a key).
- A letter typed against a number key, and an exact value under a rounded
  `decimal` key, are now `form` where they were `incorrect`. Three test
  expectations changed on purpose.
- Not fixed: `key+C` or `key dx` against 3.3's quotient-of-functions key
  grades `correct`; `2\pi\,r` is invalid without a token.

**Tools.** `verify-replay` knows the two $N$ pins of 4.6's precise
definitions and one sound coincidence (4.2's exercise 55, $a=0$ keyed 0).
`verify-answers` skips a root asked "to four decimal places" (4.9).
`verify-source-keys` holds a signed-rate key to the size the source prints
(4.1) and carries one disclosed deviation (4.4's two-cars proof, erratum
4351). ∛ falls through the body font as the source art's own sign.

**What the checkers and the solve found.** No wrong key in 343: ten
checkers solved every item, and three blind solvers disagreed with none.
The findings were of other kinds:
- A second defensible answer: the bird of 4.1's exercise, whose stem does
  not say which way it flies, now asks the size of the rate; three other
  flags were two writings of one value, each graded correct.
- A form that taught the answer: a constant $L(x)$ keyed 1 under
  `decimal` answered `form` to a wrong linear answer, telling the learner
  $L$ is constant. The key is `1+0x` with the source's $L(x)=1$ displayed
  (ruling 49).
- An item its own options answer: every option set for 4.9's exercise 437
  nested, so it is a self-check with the source's answer.
- Source slips the solvers read in the prose: $(1.01)^3=f(1.01)$ (4.2),
  $\tfrac{d}{dx}(kf(x))=\dots=kf'(x)$ and "$-\cos x+C=5$" (4.10). Each is
  corrected with a Source note.
- A checker's figure reading that was wrong: the first check of 4.6 read
  Figure 4.42's left branch as ending near $-0.1$; the fix made from it
  was undone when the re-checker and the author's pixel measurement both
  put it at $-0.5.$
- Two figure labels wrote a fractional exponent with a look-alike slash
  (U+141F), found only by the font-coverage test at close-out.

**A budget raised.** Section 4.6 is the book's longest (11,000 words, 36
figures, 1,325 math expressions): its page is 1.66 MiB and 45,359
elements, over the per-page budget of 1.5 MiB and 35,000. Derek chose to
raise the budget over trimming the page; it is 2.0 MiB and 55,000, with
the measurement beside it in `tools/build/audit-build.mjs`.

**Browser tests.** 223 pass; three fail, all in the uncommitted
symbol-names work: they expect the book to print θ first in 2.3, and
Chapter 1's Section 1.3 prints it earlier. They are not this run's.

**The parent's errors.**
- *A per-group cap that does not exist.* The parent told the wave "a
  Practice group holds at most ten", misreading ruling 31. Section 4.4 cut
  six exercises and 4.7 shipped ten Practice items before a checker's
  count exposed it; the items were restored in the fix rounds. Ruling 31
  and all three briefs now say there is no cap.
- *A prep scan read as structure.* The parent grouped 4.7's truck exercise
  under the lifeguard instruction from the flat exercise list; the
  re-checker caught it and the author settled it from the CNXML.
- *R3*, the constant $L(x)$ above.

**What the next chapter should know.**
- One wave of ten ran against the two-wave plan, with the usage limit
  reached twice mid-run; each killed agent resumed from its transcript.
- A count comes from `verify-section`, never from an agent's report: a
  checker counted 40 for 44 and an author reported two self-checks that
  did not exist.
- The bird item's stem changed after its solve; the solver's magnitude is
  the new key, and the item was not solved blind a second time.
- The last edits to 4.1, 4.2, 4.5, 4.6 and 4.10 (pins, source notes, the
  two labels) were the parent's by hand: those authors' templates are one
  edit behind their pages.

**For Derek.**
1. *The constant linear approximations* (4.2's exercises 53 and 55) are
   keyed `1+0x` and `0x`, shown as $L(x)=1$ and $L(x)=0.$ Recommendation:
   keep; typing `1` is correct and a wrong line is `incorrect`.
2. *4.4's exercise 185* carries no form token, so two half-worked writings
   grade correct. Recommendation: keep — every token refused a right
   writing of the arccosine answer.
3. *Figure 4.28* (4.4) drops the digit at the tick $t=1,$ which read with
   $\tfrac54$ as a mixed number; the footer says so. Recommendation: keep.
4. *4.9's figures* draw two-ended axis arrows and an origin 0 where the
   art has neither. Recommendation: leave; it is the engine's house style.
5. *Grazes the overlap check accepts*: 4.5's exercise 205 graph and
   Figure 4.32, 4.7's ellipse digits. Recommendation: look once at 100%.
6. *The hang* was in the committed grader for every book until this run.
   Recommendation: deploy this branch soon for that fix alone.
7. *The two grader gaps left* (above). Recommendation: leave until a page
   needs them.
8. *4.6's last asymptote choice* offers "$P(0)\ne0$ and $Q(0)=0$" for
   what $P$ and $Q$ "must" satisfy; it is the source's answer, and it is
   sufficient, not necessary. Recommendation: leave as the source asks it.
9. *The symbol-names work* is still uncommitted and not this run's.

**Cost.** Subagent tokens, each agent's last reported figure where the
parent still holds it: authors 4.2 to 4.9 about 355k, 125k, 105k, 170k,
235k, 120k, 335k, and 110k; the checker of 4.2 210k and the chapter
re-checker 300k; three solvers 155k, 175k, and 160k; the errata Clerk
195k; the rulings agent 150k. The other nine checkers, two authors, the
grader agent, and the prep Clerk were not carried through the parent's
context summaries; by Chapter 3's rates the chapter is about 6 million.

## Calculus Volume 1: a review of the week before Chapter 5 (December 20, 2026)

Derek asked for a look over Chapters 1 to 4 before authoring goes on, and
ruled that a close-out's recommendations are applied in the run when they
lie inside the subject being authored, and reported afterwards (run.md §5,
step 6). No page changed; `npm test` is green.

**Applied.** Four tool defects that two chapters' notes had carried forward
as "what the next chapter should know" instead of closing, each with a test:
- A graph label's `labelSide` outside the compass keys (`right`) failed as
  "undefined is not iterable"; the engine now names the label and the keys.
- `verify-section`'s facts panel read `figures 0` on a page of `apfigure`s;
  it prints `spec figures N` beside the media figures.
- `render-page-figures` skipped the option graphs of a
  `multiplechoice mode="graph"`; each renders to `A<line>.png` with its
  option number (1.4: 11 graphs of three choices).
- `source:diff` split every figure spec's JSON at its full stops and
  reported the pieces ADDED; a spec figure is dropped from page prose
  (3.3: 7 → 2; 1.3: 23 → 12; 4.10: 8 → 6, the rest being source notes and
  sentences to explain).

**The bird of 4.1**, whose stem changed after its solve, was solved by a
fresh solver from the stem alone: $\tfrac{400}{1681},$ the key, with no
second reading.

**The recipe.** run.md says the two-wave split is not the parent's to
waive, and that each agent's token figure goes to `PARENT-NOTES.md` as it
reports.

**For Derek.**
1. *Six commits are on local `main` and not on `origin/main`*, the grader
   hang fix among them. Recommendation: `git push`.
2. *The symbol-names work* — done the same day, at Derek's word: see the
   paragraph below.

**Greek letters and signs, named — committed.** The work begun December 13
(the box above the page where a book first prints a letter or a sign, the
name under the pointer, the build audit, `docs/architecture.md`) was whole
but for three browser tests written when Chapter 2 was the book's first:
they looked for θ's box on 2.3, and Chapter 1 moved it to 1.3 with no page
edited, as designed. The tests now read 1.3 (θ, α, β), 2.3 (ε alone, with θ
printed and not named again), 1.1 (a letter and signs in one box), and 1.5
(the end-of-proof mark in the body face). The three pass, with the suite's other
223 passing on the same build an hour before (two skipped). Calculus Volume 1's boxes today: 1.1 ℝ ∞ π ∈; 1.2
Δ; 1.3 θ α β; 1.4 μ; 1.5 □; 2.1 φ; 2.2 ρ; 2.3 ε; 2.4 ∪; 2.5 δ ⇒; 4.10 ∫.
A test that names a book's first page for a letter moves when an earlier
chapter is authored; Chapter 5 adds none before 1.1, so none moves.

### Next

Chapter 5, Integration (seven sections; two waves), from
`docs/briefs/calculus/run.md`. Before the wave, on the grader: an evaluated
definite integral under the value forms, `plus-constant` against 5.5 to
5.7's substitution and logarithm keys, and what 5.2's "express the limit as
an integral" asks of a learner — MathLive types `\int`, and the on-screen
keyboard's reach to it on a phone is still unchecked.

## Calculus Volume 1, Chapter 5 — Integration (December 20, 2026)

Sections 5.1 to 5.7 from `docs/briefs/calculus/run.md`, in two waves (5.1
to 5.4, then 5.5 to 5.7 with the first wave's rulings in the run facts).
The chapter ships 294 graded components, 12 self-checks, and 52 figures;
it asks 41 errata (4383 to 4423), 35 items reviewed and not errata, and 24
reconciliation decisions of the source. Counts from `verify-section`:

| Section | Graded (body + Practice) | Self-checks | Figures |
|---|---|---|---|
| 5.1 Approximating Areas | 49 (8 + 41: 31 fill-ins, 10 multiple choice) | 1 | 19 |
| 5.2 The Definite Integral | 45 (7 + 38: 28 fill-ins, 10 multiple choice) | 3 | 16 |
| 5.3 The Fundamental Theorem of Calculus | 52 (10 + 42: 36 fill-ins, 6 multiple choice) | 3 | 6 |
| 5.4 Integration Formulas and the Net Change Theorem | 36 (5 + 31, all fill-ins) | 0 | 7 |
| 5.5 Substitution | 41 (6 + 35: 25 fill-ins, 10 multiple choice) | 1 | 1 |
| 5.6 Integrals Involving Exponential and Logarithmic Functions | 44 (9 + 35: 33 fill-ins, 2 multiple choice) | 3 | 3 |
| 5.7 Integrals Resulting in Inverse Trigonometric Functions | 27 (5 + 22: 20 fill-ins, 2 multiple choice) | 1 | 0 |

Twenty-eight run rulings were made (R1 to R17 before the wave on the
grader, R18 to R27 in the first wave, R28 in the second; R8 amended twice,
R13 corrected, R28 amended). The survivors are `calculus.md` rulings 57 to
68, with additions to rulings 14, 23, 32, 35, 48, and 56, the "Figures"
list, and the "Gates" list.

**The grader, before the wave.** The probes found the shapes the chapter
needed and four it could not take, each ruled rather than worked around:
`summation` refused a coefficient holding $e$ (5.1's exercise 27, made a
multiple choice); a key in $N$ followed by a bracket is invalid
(`\frac{N(N+1)(2N+1)}{6}`); a bare `\sin x|\sin x|` misparses where
MathLive's `\left|…\right|` reads; `\ln^2x` is invalid. A retyped definite
integral is `form` under every value form, so an integral's form is chosen
by its key alone (ruling 57).

**Tools, during the run.**
- *Figure engine* (`assets/js/lib/math/graph-core.mjs`,
  `tools/figures/graph-core.test.mjs`, `docs/subjects/math.md`): `areas`
  takes a `circle` edge (with `arc`), a vertical `hyperbola` (with
  `branch`), and a `polyline` along the stroked entry's own vertices, so no
  shaded edge is a fitted curve (5.2's Figures 5.16 and 5.24(b), 5.3's
  Figure 5.29, which had been a degree-7 fit); `"xAxis":false` /
  `"yAxis":false` leave out an axis whose zero line is outside the window;
  `"xBareTicks"` / `"yBareTicks"` draw a regular tick without its digit
  (graph-core tick rules 6 and 7). 1,484 existing figures render byte for
  byte as before; 327 engine tests.
- *Grader* (`assets/js/lib/math/check-answer.mjs` and its tests):
  `summation` takes a decimal or constant coefficient (`0.4\sum…`,
  `\frac{e-1}{100}\sum…`); inverse cotangent is evaluated on $(0,\pi)$ —
  it had never been evaluated (NaN) — and inverse cosecant is read, after
  a coefficient as well; `plus-constant` keeps a separate constant on each
  side of the domain, so $\sec^{-1}\tfrac x3$ and $\sec^{-1}\tfrac{|x|}{3}$
  now differ, both directions `incorrect`; an exact member typed against a
  decimal list key's member is `form`; a Greek-letter key passes the
  constant-key check; nested `\left|…\right|` bars are read under
  `plus-constant`; and any response holding `\int` against a key holding
  none is `form` before evaluation — **a hang on every book**: a typed
  integral with symbolic limits (5.4's exercises 219 and 221) kept the
  engine's `isEqual` busy for 90 seconds to two minutes and then answered
  `incorrect`; it now answers in 0 to 2 ms.
- *A new fill-in parameter, `accept`*: further keys, separated by `;;`,
  each graded as the key is and held to the key rules (the shortcode
  `layouts/shortcodes/fillin.html`, `assets/js/components/math/fill-in.js`,
  `tools/lib/content.mjs`, `tools/lint/lints.mjs`, `check-answer.mjs`,
  `tools/verify/probe-answer.mjs`; `math.md`, the `plus-constant` row). It
  is opt-in and on two items: 5.7's exercise 417 and 5.6's exercise 341
  (ruling 56).
- *Lints and gates*: the rubric-coverage measure reads a superscript digit
  and a Greek letter as their own tokens, so "sin²θ" covers `\sin^2\theta`
  without the author spacing them apart (`tools/lint/lints.mjs`,
  `rubricCoverageText`); the key-print lint (`tools/lint/lints-leaks.mjs`)
  makes a Source note that prints the adjacent item's key, and a footer
  that prints a fill-in's key, errors on the books in `KEY_PRINT_SCOPES` —
  Calculus Volume 1 only, with no hit on it (ruling 66); `verify-answers`
  skips the re-expression check where the stem declares a summation index
  over a range, which it had read as the imaginary unit (5.1's checkpoint
  5.2, "$4+3i$ for $i=1,2,\ldots,100$"; `tools/verify/verify-answers.mjs`).
  Each with tests; 11,679 tests passed after the last grader round.

**What the checkers and the solve found.** No wrong key in 294: seven
checkers solved every item, two re-checkers read every change of the
second and third fix rounds, and five blind solvers disagreed with none —
294 graded items, 278 agree, 16 flagged and adjudicated, 0 disagree.
5.5's exercises 307 and 309 were solved again by a fifth, fresh solver
after the wave-2 re-checker's finding changed their options; both agree
with the keys, and the counts are those of the final `solve:compare`
over the seven pages. Twelve flags were two writings of
one value, each graded correct; two flags were the grader and are ruled
(below). The findings were of other kinds:
- *The grader*, three times. The hang above (the wave-1 re-checker).
  Exercises 417 and 401 of 5.7 graded right answers `incorrect` while the
  side-constant change was landing (the 5.7 checker); the cause in 417 was
  the source's key, $\tfrac12\sec^{-1}\tfrac x2+C,$ right only for $x>2$
  where the integrand is defined for $x<-2$ too, so it is keyed in the
  rule's own $|x|$ form with the barless writing in `accept` (R28, ruling
  56); 401 and 415, whose integrands carry $|x|$ and $|t|$, keep the
  source's barless keys. 5.3's exercise 199(b) graded the exact unrounded
  total `incorrect` under `scientific-notation`; it takes `sig-figs:3
  last-digit:0 scientific-notation` (ruling 48).
- *A response defined on less than the key's domain*, found by the solve:
  5.6's exercise 341, $\int\tfrac{e^{\ln(1-t)}}{1-t}\,dt$ keyed `t+C`,
  graded the substitution's own result `-e^{\ln(1-t)}+C` `incorrect`. The
  parent added it as the item's `accept` and remapped the solver's answer
  to the new hash with a note.
- *Leaks.* Source notes printed the corrected keys (5.4's exercise 225,
  checkpoint 5.23), and 5.1's footer printed 8.03125: ruling 66 and the
  key-print lint. 5.2's author item on the variable of integration keyed
  the stem's one number. 5.3's exercise 163 had a hint that ruled out
  every option but one, and two multiple choices that printed a
  neighbouring fill-in's key.
- *An item settled without the mathematics*, twice on the same two items.
  5.5's exercises 307 and 309 ("show that the integral is zero") first had
  the key as the only option with equal limits (the 5.5 checker); then,
  with two equal-limit options, the key was the one option sharing a
  feature with every other (the wave-2 re-checker). They are a 2×2 of two
  features now (ruling 61).
- *Kinds dropped.* 5.1's exercises 41 (a population table) and 57 (grid
  squares) were the section's only exercises of their kinds; both are
  asked (ruling 67), 57's third graph left unasked because the count does
  not reproduce.
- *Figures to the art.* 5.2's Figures 5.23(b) and 5.24(b) invented an
  $x$-axis the art lacks, and several windows had been trimmed to lose a
  digit the art draws unnumbered: the engine's axis and bare-tick opt-ins.
  5.2's Figure 5.16 label had drifted off the grid because a `texts`
  entry is anchored at its start, which the brief did not say.
- *Errata wording.* The 417 erratum first called the source's answer
  wrong; on the exercise's own interval $[2,6]$ it is right. Erratum 4421
  says it departs from the form of the module's own rule and fails for
  $x<-2.$

**The parent's errors.**
- *R8's first form* asked for "the source's transformed integral, the one
  with the limits left in the old variable, one with a factor missed",
  which left the key the only option with equal limits; the 5.5 checker
  caught it, and its amendment still left the key identifiable by shape.
- *R28's first scope* named exercises 401 and 415 beside 417; the 5.7
  author found that their integrands carry the bars and their keys are
  right as printed.
- *R13* first sent a one-term expression key in $s,$ $p,$ or $R$ to ruling
  32 (no form), and the parent's fix message then ruled `single-term`
  without amending the run facts; the 5.4 checker reported the mismatch,
  and R13 was corrected.
- *Five items changed after the solve*: 5.1's two Graph 1 fill-ins (a hint
  edit) and 5.2's exercises 71, 73, and 75 (figures redrawn for bare
  ticks). A hash check before `ledger:merge` found them, and a fourth
  solver solved them. run.md now has every figure round finish before the
  solve and the hash check before the merge.

**What the next chapter should know.**
- The two-wave split held, and the second wave began with the first
  wave's rulings in the run facts.
- A grader change made during a wave can flip a key's probe; the
  re-checker's list names the change and the keys it reaches.
- `source:diff` omitted `<solution>` text through this chapter, so every
  worked example's solution showed as ADDED. The tool was fixed at
  close-out (below, "Applied") and the briefs say what it now reads.

**Applied.**
- `source:diff` reads an example's `<solution>` as source prose
  (`tools/source/source-diff.mjs`, with a test); exercise and checkpoint
  solutions stay out, since a page keys them in a widget. On 5.5 the ADDED
  count fell from 5 to 0.
- The source-key word comparison (`tools/verify/verify-source-keys.mjs`)
  read two self-check answers that are the source's solutions verbatim as
  departures (5.6 exercise 379, all mathematics; 5.5 exercise 313, prose
  with mathematics): `\int` is now the integral glyph, the fraction
  commands are dropped, and letter runs inside mathematics are read one
  letter at a time, as MathML prints them. A chain with its limits swapped
  and a reworded answer are still reported (tests).
- A stray `$` in a footer passed `verify-section` and `npm run lint` and
  stopped only the build. A new lint (`tools/lint/stray-dollar.mjs`, an
  error under `content/math/calculus-volume-1/`, `STRAY_DOLLAR_SCOPES`)
  refuses a paragraph or a `question=`, `hint=`, or `answerDisplay=` value
  with an odd count of unescaped `$`.
- The key-print lint is on for Calculus Volume 1, with no hit; the
  other books' hits are below.
- The grader's hang on a typed integral, the side constants, the inverse
  cotangent and cosecant, nested bars, list-member exactness, and the
  Greek-letter key check are fixed with tests.
- The rubric-coverage tokenizer reads "sin²θ" whole, and the parent's
  spacing workaround on 5.3's exercise 203 was removed.
- 5.6's exercise 341 carries the substitution's own result in `accept`.
- `calculus.md`, `author.md`, `checker.md`, and `run.md` carry the run's
  rulings and corrections; the book's cover lists Chapter 5.

**For Derek.**
1. *The key-print lint finds 59 hits in other books*, where a footer or a
   Source note prints a key of its own page. It is scoped to Calculus
   Volume 1 until each book's hits are ruled (`KEY_PRINT_SCOPES` in
   `tools/lint/lints-leaks.mjs`). Recommendation: a re-review pass per
   book (`docs/re-review/README.md`) that rewords each clause to name the
   item by where it is or what it asks, then that book's path added to the
   scope. The hits, by book (page, line of the clause, key printed):
   - *Precalculus (39), every one a footer:* 2.2 L1195 $x=-3$; 3.2 L1111
     $x^2-4x+1$ and $-2x^2+8x-1$; 3.4 L1073
     $-\tfrac18(x-2)^3(x+1)^2(x-4)$; 4.1 L992 $\sqrt2(\sqrt2)^x$; 4.2 L784
     $(-\infty,\infty)$, $y=-2$, and $-2^x+3$; 4.7 L951 $-0.0666$ and
     $x\ln(b)$; 5.1 L1182 $150^\circ$; 5.2 L752
     $\left(-\tfrac{\sqrt2}{2},\tfrac{\sqrt2}{2}\right)$, $60^\circ$, and
     $45^\circ$; 6.1 L736 $\sin(x)+2$; 6.2 L796
     $\tfrac\pi8-\tfrac12$; 7.1 L518 $\cos\theta$; 7.2 L736 $-\tan\theta$;
     7.3 L651 $\cos(2\theta)$; 7.4 L403 $\sin^2\theta$ and
     $\tfrac{1+\sqrt3}{4}$; 7.6 L755 $8\sin(\tfrac{\pi}{12}t)+32$,
     $5\cos(6\pi t)$, and 15.5; 8.2 L447 14.9 and 177.56; 8.6 L539
     $5-\sqrt{\tfrac12x-3}$; 10.2 L776
     $\tfrac{x^2}{400}-\tfrac{y^2}{3600}=1$; 10.4 L705
     $\tfrac{x'^2}{3}+\tfrac{y'^2}{7}=1$ and
     $\tfrac{y'^2}{4}-\tfrac{x'^2}{6}=1$; 10.5 L464 $x=-2$ and
     $y=\tfrac52$; 11.1 L614 $a_n=a_{n-1}+n$; 11.2 L516 $a_n=a_{n-1}+9$;
     11.3 L442 $293\cdot1.026^n$ and $a_n=\tfrac12a_{n-1}$; 12.1 L558
     $2x^2+1$; 12.2 L519 $6+\sqrt5$; Knowledge Check 1–6 L629 3.43.
   - *Intermediate Algebra (9), footers:* 3.4 L757 $15x+10y\ge500$; 5.3
     L767 $y^3-8y^2+17y-6$ and $2x^3+5x^2-7x+20$; 6.1 L468
     $3p(p^2-2pq+3q^3)$; 8.5 L561
     $\tfrac{(\sqrt p+\sqrt2)^2}{p-2}$ and
     $\tfrac{(\sqrt q-\sqrt{10})^2}{q-10}$; 9.2 L749
     $(m-\tfrac52)^2$; 9.8 L608 $[1-\sqrt2,1+\sqrt2]$; Knowledge Check
     1–6 L686 55.55.
   - *Prealgebra (4), footers:* 4.5 L623 $\tfrac{11}{24}$ (two items);
     9.6 L576 128.22; Knowledge Check 7–11 L700 9.32.
   - *Elementary Algebra (3), footers:* 1.6 L616 $-\tfrac{13}{9}$ and
     $\tfrac{17}{8}$; 3.6 L333 $s>1200000$.
   - *Anatomy and Physiology (2), Source notes:* 9.1 L152 "the first
     sternocostal joint"; 17.8 L83 "inhibin".
   - *Chemistry (2), Source notes:* 6.4 L270 "Both Si and S"; 19.1 L563
     "Al".
2. *The `accept` parameter* is a change to the site's shared fill-in
   component made during a content run: opt-in, on two items, linted like
   a key. Recommendation: keep.
3. *5.1's Figures 5.8 to 5.13* are drawn from the stated
   $f(x)=(x-1)^3+4$ where the source's rectangles are not to scale
   (erratum 4384); no key reads them, and the footer says so.
   Recommendation: keep; look once at 5.1, "Forming Riemann Sums".
4. *Engine limits accepted.* The origin's "0" is not printed where an axis
   would strike it (5.1's exercises 43 and 45, 5.3's Figure 5.26, 5.5's
   exercise 319); 5.2's Figures 5.23(b) and 5.24(b) keep a $y$-axis
   arrowhead the art's plain line lacks; 5.5's 319 keeps a bottom
   arrowhead and sets its $\tfrac{7\pi}{4}$ digit above the axis; 5.1's
   $\Delta x$ braces are double-headed segments (there is no brace
   primitive) and its $x_0,\dots,x_6$ rows are text under numbered ticks;
   5.1's Figure 5.2 keeps its ticks and drops the art's stubs.
   Recommendation: leave; they are the engine's house style, and a brace
   primitive waits for a chapter that needs more than 5.1's.
5. *Grader strictness accepted as the lesser fault.* Under `single-term`,
   `36\cdot p`, `36\times p`, and `p\cdot36` are `form` (5.4); `\ln x+\ln(\cos x)+C`
   against `\ln(x\cos x)+C` is `incorrect` where `\ln|x|+\ln|\cos x|+C` is
   `correct` (5.6's exercise 333, by ruling 56's design); `exact` takes
   some half-worked writings (5.4's checkpoint 5.22, 5.6's checkpoint
   5.34). Recommendation: leave until a page needs otherwise.
6. *The stray-`$` lint has one hit outside this book:* Biology 17.3,
   `content/life-health-sciences/biology/17-biotechnology-and-genomics/03-whole-genome-sequencing.md`
   line 21, "for about $1000", money written without `\$` and the only
   `$` on the page (it renders, since nothing pairs with it). The lint is
   an error under Calculus Volume 1 only (`STRAY_DOLLAR_SCOPES` in
   `tools/lint/lints-leaks.mjs`). Recommendation: write it `\$1000` under
   the re-review recipe, then drop the scope so the lint is an error on
   every book.

**Cost.** Every agent's figure was written to `PARENT-NOTES.md` as it
reported, as run.md now asks: about 4.6 million subagent tokens for seven
sections before the parent and the kit, about 4.9 million with the engine
and tools agents — two waves, seven authors, seven checkers, two
re-checkers, four blind solvers, a tools agent, an engine agent, and two
Clerks. The per-agent figures are in run.md, "What the pilot cost".
The fifth solver (307 and 309) cost 58k, the self-check record Clerk 60k,
the close-out documentation agent 190k, and the agent that narrowed the
source-key word comparison is counted in run.md.

## The key-print and stray-dollar lints switched on for every book (December 20, 2026)

Chapter 5's close-out left two lints scoped to Calculus Volume 1 (its "For
Derek" items on the key-print lint and the stray `$`). Derek's call the
same day: reword the other books' hits in one sweep, not a re-review per
book, and make both rules errors everywhere.

- **59 clauses reworded on 42 pages**, each the flagged footer or Source
  note clause and nothing else — no item, key, hint, accept list, figure,
  or body sentence changed: Precalculus 39 on 26 pages, Intermediate
  Algebra 9 on 7, Prealgebra 4 on 3, Elementary Algebra 3 on 2, Anatomy
  and Physiology 2, Chemistry 2. A clause now names its item by where it
  is or what it asks; the source's own wrong printed value stays, and a
  derived value that gives the key away went with the key (Precalculus
  7.6's $t\approx15.51$, 10.4's vertices and angle).
- **Nine hits were coincidences** — a footer describing a figure
  or a stem by an expression some item on the page keys (Precalculus 2.2,
  4.7, 5.2, 6.1, 7.1, 10.5, 12.1). Each had an equally true wording that
  names the figure by its place or its function in words; none needed a
  ruling and the lint was not narrowed.
- **The parent read every before-and-after** and changed three: Intermediate
  Algebra's Knowledge Check 1–6 ("keys one cent less" beside the source's
  \$55.56), 3.4 (intercepts "on the opposite axes"), and Precalculus 7.4
  (the source's own correct form of the key).
- **Biology 17.3's "\$1000"** is escaped; it was the one stray `$` outside
  Calculus.
- **The scope switch is gone.** `KEY_PRINT_SCOPES`, `STRAY_DOLLAR_SCOPES`
  and their two tests are removed from `tools/lint/lints-leaks.mjs`; both
  rules are errors on every book (Chemistry keeps its own footer rule in
  place of the fill-in footer rule). The rule is in
  `docs/authoring-playbook.md` beside the source-note rule, and ruling 66
  in `docs/subjects/calculus.md` says "every book". `npm test` is green.
- **No re-solve and no figure check:** nothing an item grades or a figure
  draws changed, and `verify:ledger` passes unchanged.

**For Derek.**
1. *The rule is wider than the lint.* The footer rule reads fill-in keys
   of expression shape only, so footers still print multiple-choice keys
   and short numeric keys: Precalculus 7.6 ("its key, 8 AM"; $a=5$, $c=6$,
   $\tfrac{2}{\pi}$), 12.2 (a multiple-choice key and a keyed quotient),
   11.3 (two source keys and a five-term list), 11.2 ($d=2.7$), 10.2
   ($b^2=3{,}600$). Recommendation: teach the footer rule multiple-choice
   keys first (a keyed option printed whole is unambiguous), reword what
   it finds, and leave short numbers alone — a count or a year would hit
   on every page.

**Cost.** Four agents, about 290k subagent tokens: two Opus for Precalculus
(73k and 116k), two Sonnet for the algebra books (55k) and the four Source
notes (46k).

## The footer rule reads multiple-choice keys written as mathematics (December 20, 2026)

The follow-up to the entry above, on Derek's go-ahead for its
recommendation — which measurement then narrowed.

- **As recommended, it did not hold.** "A keyed option printed whole is
  unambiguous" was wrong: read on every book, the keyed option of two or
  more words printed in the footer came to 468 hits (Anatomy and
  Physiology 199, Biology 108, Microbiology 96, Chemistry 27, the math
  books 38), and three expression hits beside them. They are two kinds.
  About 60 are an answer every item of its kind offers — "no solution",
  "does not exist", "no change", "no effect". About 400 are the
  life-sciences footers' own disclosure, which quotes the module sentence
  each added item is keyed from and lists the key-term recall items; the
  quoted sentence stands in the page's body, so the footer prints nothing
  the page does not.
- **What is on:** `footerOptionKey` and `footerOptionKeyHits` in
  `tools/lint/lints-leaks.mjs` — a multiple-choice key written as
  mathematics that `footerExpressionKey` admits, an error on every book,
  Chemistry included, with a test. An option in words is not read, and the
  measurement is in the function's comment.
- **Two hits, both reworded by the parent:** Precalculus 1.1's footer (the
  keyed function notation, in a sentence on why the item is multiple
  choice) and 12.2's (the corrected difference quotient and its
  rationalized form; the source's wrong printed key stays).
- `npm test` is green.

**For Derek.**
1. *The life-sciences footers quote the sentence an added item is keyed
   from* — by design, in all three books, about 400 clauses. Under ruling
   66 read strictly that is a key in a footer; in practice the same
   sentence is in the body above. Recommendation: leave them, and do not
   widen the lint to options in words. If you want them gone, that is a
   re-review per book, not a sweep.
2. *Short numeric keys in footers are still unread* (Precalculus 7.6's
   $a=5$ and $c=6$, 11.2's $d=2.7$, 11.3's two source keys). Recommendation:
   leave — a count or a year would hit on every page.

## Calculus Volume 1, Chapter 6 begun — Sections 6.1 and 6.2 (December 20, 2026)

Derek asked for "the next 2 sections": Areas between Curves and Determining
Volumes by Slicing, run from `docs/briefs/calculus/run.md` as the chapter's
first wave. Sections 6.3 to 6.9 remain; the chapter landing lists the two
pages and the cover lists the chapter with the rest under "Planned
contents". Counts from `verify-section`:

| Section | Graded (body + Practice) | Self-checks | Figures |
|---|---|---|---|
| 6.1 Areas between Curves | 35 (5 + 30: 28 fill-ins, 2 multiple choice) | 0 | 17 |
| 6.2 Determining Volumes by Slicing | 32 (6 + 26, all fill-ins) | 0 | 39 |

Four errata (4424 to 4427), nine items reviewed and not errata, three
reconciliation decisions. Twenty-two run rulings (R1 to R15 before the
wave on the grader, R16 to R22 in it; R4 amended, R6 corrected, R15
amended); the survivors are `calculus.md` rulings 69 to 73 and a "Figures"
bullet on solids of revolution.

**Tools, during the run.**
- *Grader* (`assets/js/lib/math/check-answer.mjs` and its tests): a power
  of a logarithm in the textbook's notation, `\ln^5(2)`, `\ln^2x`,
  `\log^n`, is read as the power of the logarithm (it was `invalid`, and
  6.2's exercise 101 prints its key that way); `\frac1e-2` and its
  kin are read — the scientific-notation guard had rewritten them into a
  brace mix the engine refuses (the 6.1 checker's finding). Left `invalid`
  and not changed: `\ln^{-1}(x)`, `\ln^2\sqrt{x}`, `\ln^2e^x`,
  `\frac1{e}-2` typed directly, `\frac{x}2e-1`, `\cdot2e-3`.
- *Figure engine* (`assets/js/lib/math/graph-core.mjs`, graph-core tick
  rule 8): `"xAxisDashed"` / `"yAxisDashed"`, spans along which the
  engine's own axis is drawn dashed, for an axis the art dashes inside a
  solid. 2,006 existing figures rendered byte for byte as before.
- *A figure regression tool* (`tools/figures/figure-regression.mjs`,
  `npm run figures:snapshot` / `figures:compare`): the engine agent found
  the repository had no byte-for-byte check and wrote one in the
  scratchpad; it is kept, with a test (2,062 figures).
- *Lints*: `exact-pin` (`tools/lint/exact-pin.mjs`) — a
  `decimal-or-fraction` key with no terminating decimal needs "exact" in
  its stem, an error under Calculus Volume 1 (no other math book uses the
  form); `figure-hyphen` (`tools/lint/figure-hyphen.mjs`) — a word hyphen
  in a drawn figure label, which the engine prints as a minus sign, is an
  error on every math page.

**What the checkers and the solve found.** No wrong key in 67: two
checkers solved every item, the re-checker read every change of the second
round, and the blind solver agreed with all 67 (75 with the eight earlier
items below; 0 disagree, 0 flagged). The findings were of other kinds:
- *A region the curves do not enclose.* 6.1's exercise 41 keys 1.605, which
  needs the $y$-axis as a boundary and counts two pieces; the author's
  first draft settled it in the hint. It is unasked and an erratum
  (ruling 73).
- *A pin that settled half a choice.* 6.1's exercise 51 asked the area "in
  miles" and then offered miles against miles per hour (ruling 71).
- *The exact-value pin.* Seven fraction keys of 6.1 lacked "Enter the exact
  value." (ruling 48), so a rounded answer was `incorrect` untold. The
  parent measured the book: eight earlier items lacked it too.
- *Figures to the art.* 6.2's solids drew the axis solid where the art
  dashes it (eight figures; the engine option); end ellipses narrower than
  the art's and dashed spans that ran into an end face (the re-checker);
  ticks the art lacks on two of 6.1's figures; a label touching its curve;
  an `ariaLabel` that printed the corners its hint asks for.
- *Hyphens as minus signs.* Eight labels of 6.2 printed "x−axis"; so did
  two labels of the finished 2.5 page.

**The parent's errors.**
- *R6* warned that exercise 55's key looked wrong; the curves the parent
  had computed were exercise 54's, which has no key. The author caught it.
- *R4's cap* of four calculator items was written without seeing that 51
  is another kind; amended.

**Applied.**
- "Enter the exact value." added to eight earlier fill-ins — 3.1 (two),
  3.5, 3.7 (three), 5.2, 5.5 — under `docs/re-review/README.md`: ledger
  snapshot first, the eight solved blind with this wave (all agree). 3.1's
  "simplified expression for the average velocity", keyed $\tfrac13,$ is
  not pinned (the pin would say the expression is constant); the lint
  exempts an "expression" ask.
- 2.5's two figure labels carry the Unicode hyphen (no item's hash moved).
- The grader, engine, lint, and regression-tool changes above, each with
  tests; `calculus.md` rulings 69 to 73; `author.md` (the hyphen, the
  dashed axis, a module with no glossary); `run.md` (the re-checker and
  its fix round finish before the solve is emitted — holding the solve
  this time meant no item was solved twice).

**For Derek.**
1. *A rounded decimal against an exact fraction key* is `incorrect` under
   `decimal-or-fraction`; the pin and its lint now tell the learner
   beforehand. The grader could answer `form` instead, on every book.
   Two sound options; recommendation: keep the pin, and take the grader
   change only if a learner report asks for it.
2. *Exercise 65 of 6.2* ("a tetrahedron with a base side of 4 units") is
   keyed on the regular tetrahedron, as the source's answer is; the blind
   solver marked it unsure because the stem never says "regular".
   Recommendation: leave the source's wording; look once at the item.
3. *Exercise 39 of 6.1* is asked to three decimal places as the source
   keys it, though its intersection has a closed form. Recommendation:
   leave.
4. *Engine house style accepted*: the left arrowhead on Figures 6.8 and
   6.9's $x$-axis; the Bundt-cake figure's thin fork at the shoulder
   (true to the projected geometry).
5. *`AGENTS.md`* gained one bullet in its tools list (the figure
   regression commands), written by the tools agent.

**Cost.** Subagent tokens as written to `PARENT-NOTES.md`: authors 124k
and 331k across three and four rounds, checkers 241k and 337k, the
re-checker 218k, the blind solver 134k, the errata Clerk 70k — about 1.46
million for two sections; the kit (two grader agents 79k and 57k, the
engine agent 78k, two lint and tool agents 62k and 87k) 363k more.

## Calculus Volume 1, Chapter 6 — Section 6.3, Volumes of Revolution: Cylindrical Shells (December 20, 2026)

Derek asked for "the next section": 6.3, run from
`docs/briefs/calculus/run.md` as a wave of one. Sections 6.4 to 6.9
remain; the chapter landing and the cover list the section. Counts from
`verify-section`:

| Section | Graded (body + Practice) | Self-checks | Figures |
|---|---|---|---|
| 6.3 Volumes of Revolution: Cylindrical Shells | 30 (6 + 24: 29 fill-ins, 1 multiple choice) | 0 | 30 |

Five errata (4428 to 4432), nine items reviewed and not errata, two
reconciliation decisions. Twelve rulings before the wave, each shape tried
on the grader (no grader change was needed), six in it, and the rulings on
the checker's thirteen findings and the re-checker's seven; the survivors
are `calculus.md` ruling 74 and an addition to the "Figures" bullet on
solids of revolution.

**What the readings found.** No wrong key in 30: the parent computed the
25 printed exercise keys before the wave, the author and the checker each
solved every item, and the blind solver agreed with 29 and flagged one.
- *Three regions for one key.* Exercise 157's curves ($x=y^2,$
  $x=y^2-2y+1,$ $x=2$) bound three regions, each touching all three; the
  printed 15.9074 is one. Unasked, erratum 4428 (ruling 73).
- *The flag.* Exercise 137 ($x=y^3-2y^2,$ $x=0,$ $x=9$): the solver
  answered the key and marked it unsure, offering the strip for
  $2\le y\le3.$ Adjudicated for the key: "between the given curve and
  $y=0$" with the two verticals as sides is one region, and the strip's
  lower edge is no named boundary.
- *An instruction that misfits its set.* The solver also noticed that the
  130–139 instruction's "$y=0$" bounds nothing in exercise 135. The stem
  keeps the source's words; a Source note under the item, a footer
  clause, erratum 4432.
- *A multiple choice a count could answer.* Checkpoint 6.17's first draft
  (the parent's R7) had the key alone on the majority method and the
  majority limits; it is a 2×2 now (ruling 74).
- *Figures to the art* (twenty findings over two rounds): end ellipses
  fitted per end, dashed axis spans measured to the front of a rim, a
  curve run past or stopped at a rim as the art has it, a shell panel of
  Figure 6.34 that shaded less than the art, a disk curve that needed its
  own fit.
- *A primitive that drew nothing.* Figure 6.32(b)'s inner foot, written
  as an arc from 0 to 360, came out as an SVG arc with coincident ends;
  its `ariaLabel` said it was there (the re-checker).

**The parent's errors.**
- *R8* said the source prints no figure with exercises 158 to 162. It
  prints a drawing and a photograph with each; the preview dropped an
  image outside a `<figure>`. The author caught it.
- *The solver's prompt* gave `\frac{15\pi}{2}` as an example of an
  answer's shape — Checkpoint 6.12's key. That item went to a second
  fresh solver with no example (it answered the key), and its ledger
  record carries the second answer.

**Applied.**
- *Engine* (`graph-core.mjs`, with a test): a full-turn arc is the whole
  ellipse in a graph and two half arcs in a figure. One of 2,092 figures
  renders differently — 6.32(b), the intended one.
- *Lint* (`figure-axis-letter`, with a test): an increment label (Δx) is
  a length, not a named position; Figure 6.27's label went back under the
  axis instead of being moved to dodge the rule.
- *Preview tool* (`cnxml-preview.py`): an image outside a `<figure>` is
  printed `[MEDIA …]`.
- `calculus.md` ruling 74 and the "Figures" addition; `math.md` (the
  lint's exemption); `run.md` (no key-shaped example in a solver's
  prompt; a "no figure" ruling is made from the raw CNXML; the cost).

**For Derek.**
1. *Exercise 137* stands on the adjudication above, though the checker
   (low) and the solver (unsure) both paused on it. Recommendation:
   leave the source's wording; look once at the item and its hint.
2. *Figure 6.26(c)* shows seven rims for eight shells: on the page's
   geometry the innermost rim lies behind the next one's front edge, and
   the `ariaLabel` says so. The art shows every ring inside its dish.
   Recommendation: leave.
3. *Figure 6.34's washer panels*: $f$ and $g$ run 0.1 to 0.24 of a unit
   below the art's, the gap between them kept (generic curves, no item
   reads them). Recommendation: leave.
4. *One line weight.* Figure 6.31(b)'s lower reflection is thin in the
   art and the engine's graph strokes have one weight; the footer says
   so. A second weight is an engine option, on every book.
   Recommendation: leave until a second figure needs it.
5. *Tick digits the art itself sets on a curve or a rim* (6.29(b)'s 1,
   6.31(b)'s −1, 6.32(b)'s 1 and 2, 6.36's 4) are left where the art has
   them; the others were moved clear.

**Cost.** Subagent tokens as written to `PARENT-NOTES.md`: the author
229k across four rounds, the checker 316k, the re-checker 188k, the blind
solver 97k and the second solver 79k, the errata Clerk 70k — about 980k
for one section. The parent made the kit's three changes itself.

## Calculus Volume 1, Chapter 6 — Sections 6.4 and 6.5, Arc Length and Surface Area, and Physical Applications (December 21, 2026)

Derek asked for "the next 2 sections": 6.4 and 6.5, run from
`docs/briefs/calculus/run.md` as a wave of two. Sections 6.6 to 6.9
remain; the chapter landing and the cover list both sections. Counts from
`verify-section`:

| Section | Graded (body + Practice) | Self-checks | Figures |
|---|---|---|---|
| 6.4 Arc Length of a Curve and Surface Area | 29 (5 + 24, all fill-ins) | 0 | 15 |
| 6.5 Physical Applications | 24 (6 + 18, all fill-ins) | 0 | 19 |

One erratum (4433), ten items reviewed and not errata, one reconciliation
decision. Twenty-four rulings before the wave, every shape tried on the
grader (no grader change was needed); the survivors are `calculus.md`
rulings 75 and 76.

**What the readings found.** The parent computed the printed keys by
script before the wave; the authors, the checkers, and the blind solver
each solved every item.
- *One wrong printed key.* Exercise 245 (the rocket lifted from 6,400 to
  6,500 km) prints $9.71\times10^8$ N m; the stem's own $G,$ $M,$ and $m$
  give $9.62\times10^8$ J, and no reading the parent, the author, or the
  checker tried gives 9.71. Corrected key, Source note, erratum 4433.
- *A folded stem that lost its verb.* Exercise 241 builds on the unkeyed
  240 ("Find the work done by winding up a hanging cable"). The page's
  first stem carried the cable's data and not "winding up", and the blind
  solver, answering the key, offered 25,000 ft-lb for the whole cable
  raised 50 ft. The parent restored the source's words; a second fresh
  solver answered the key without a flag (ruling 76).
- *Two flags adjudicated for the key.* The rope of exercise 211 is
  23.0489 ft and is bought "in a whole number of feet": 24, not the
  nearest foot. Checkpoint 6.28's force is exactly 7,164,518,400 lb and
  the source prints "approximately 7,164,520,000": the page keys the exact
  value and accepts the source's.
- *A checker's measurements that did not hold.* The 6.4 checker reported
  Figures 6.38 and 6.45 off the art; the author's pixel measurements
  contradicted both, and the re-checker, measuring before it read either,
  agreed with the author. The checker had converted a height with the
  horizontal scale.
- *Figures to the art* (eight findings over two rounds, all on 6.5): the
  cone tank's axis solid to the front of its rim, the plate figure's two
  ellipses 10 to 18 percent too flat and its label moved out of the rim to
  dodge an overlap, extension lines and an arrow's end ticks on the dam
  drawings, labels on arrowheads.
- *Not asked:* 6.4's exercise 169 (it is Example 6.21), 215 and 6.5's 253
  ("Answers may vary"), and 217, whose printed answer is "look up
  Gabriel's Horn".

**The parent's error.** The source-key gate was first run at close-out,
after the solve. It refused two sound keys of 6.5 — a fraction the source
writes with a slash, and the exact key of Checkpoint 6.28 — which cost
nothing only because neither needed a page change.

**Applied.**
- *Source-key gate* (`verify-source-keys.mjs`, with tests): a quotient
  the source's MathML writes number, slash, number is a printed value; a
  fill-in whose `accept` member is the source's print is confirmed
  through it.
- *Replay gate*: three `SOUND_COINCIDENCES` on 6.5 (Checkpoint 6.25's 8,
  exercise 223's 1, exercise 237's 5), each with its arithmetic.
- `calculus.md` rulings 75 and 76; `checker.md` (each axis's own scale);
  `run.md` (the source-key gate before the solve; the cost).

**For Derek.**
1. *Exercise 193* ($y=7x$ from $-1$ to $1$ around the $x$-axis, key
   $70\pi\sqrt2$) needs the radius taken as $|y|,$ and the section's
   formula is stated for a nonnegative $f.$ The key stands as printed and
   the hint says a radius is a distance; the solver noted it without a
   second value. Recommendation: leave.
2. *Figure 6.56's plate* is drawn a shade darker than the water where
   the art has it white (the engine has no hole in a fill); the footer
   says so. Recommendation: leave until a second figure needs a knockout.
3. *Figures 6.38 and 6.39* draw the axis unbroken under the $\Delta x$
   and $\Delta y$ labels the art breaks it for (no axis-break primitive;
   footer). Recommendation: leave.
4. *6.5's Practice is 18 items*, under ruling 31's 25: it is every keyed
   exercise but one. Recommendation: leave; unkeyed exercises are not
   keyed from an author's derivation.

**Cost.** Subagent tokens as written to `PARENT-NOTES.md`: authors 158k
and 227k, checkers 262k and 231k, the re-checker 171k, the blind solver
126k and the second solver 89k, the errata Clerk 66k — about 1.33 million
for two sections.

## Calculus Volume 1, Chapter 6 — Sections 6.6 to 6.8, Moments and Centers of Mass, Integrals, Exponential Functions, and Logarithms, and Exponential Growth and Decay (December 21, 2026)

Derek asked for "the next 3 sections": 6.6, 6.7, and 6.8, run from
`docs/briefs/calculus/run.md` as a wave of three. Section 6.9 remains; the
chapter landing and the cover list all three. Counts from `verify-section`:

| Section | Graded (body + Practice) | Self-checks | Figures |
|---|---|---|---|
| 6.6 Moments and Centers of Mass | 27 (7 + 20, all fill-ins) | 0 | 15 |
| 6.7 Integrals, Exponential Functions, and Logarithms | 39 (10 + 29, all fill-ins) | 0 | 5 |
| 6.8 Exponential Growth and Decay | 24 (9 + 15: 12 fill-ins, 3 true/false) | 0 | 2 |

Seven errata (4434 to 4440), fourteen items reviewed and not errata, seven
reconciliation decisions. Twenty-six rulings before the wave, every shape
tried on the grader, and no grader, lint, or engine change was needed; the
survivors are `calculus.md` rulings 77, 78, and 79 and one "Figures"
bullet.

**What the readings found.** The parent computed the printed numeric keys
by script before the wave; the authors, the checkers, and the blind solver
each solved every item. No printed value is wrong.
- *A region the curves do not close.* Exercise 273 ($y=\cos(2x),$
  $x=\pm\tfrac{\pi}{4}$) meets the $x$-axis exactly at its two lines; its
  key needs the axis, which the stem never names. Unasked, erratum 4435
  (ruling 73).
- *Mirror-image regions.* Exercises 277, 285, 289, and 291 name curves
  that enclose two regions one reflection apart, and the source keys one.
  Each is asked in the source's words with the reflected centroid in
  `accept` (ruling 77). The blind solver answered the key on all four and
  offered the reflection on two; both grade correct.
- *A key printed without its constant.* Exercise 319's antiderivative
  lacks `+C`: corrected key, Source note, erratum 4437.
- *Two author items with two right answers.* 6.7's items on $e$ as a
  limit of integration ("the area under $y=1/t$ between $t=1$ and $t=b$
  is 3") were also true at $b=e^{-3}$; the checker found it, and each stem
  now pins its side (ruling 78).
- *Two readings of a growth rate.* Exercise 357 prints 73 years, from
  annual factors; the section's own $y=y_0e^{kt}$ with $k=0.01$ gives 72.
  The key is 73 and 72 is accepted; the blind solver answered 72.
- *Three flags adjudicated.* 281 ("rotating $y=mx$ around the $y$-axis
  between $x=0$ and $x=1$"): the solver answered the key and offered the
  cone's $\tfrac{\pi m}{3}$; adjudicated for the key, the chapter's
  standing reading of a curve over an interval. Checkpoint 6.37: $\ln16$
  and $4\ln2$ are one value and both grade correct.
- *Source words dropped.* 6.6's first draft cut "Find the area $M$ and"
  from the 285–289 instruction; restored (ruling 67).
- *Figures to the art.* The Student Project's Skywalk was first a graph
  panel, which added arrowheads and moved two labels off the axis; redrawn
  as a `kind="figure"` with the art's own axis lines, and the re-checker
  measured it within 2 ft at every landmark. Figure 6.74's tick digits no
  longer cut the circle, and panel (b) has the art's window.
- *Hints.* Three hints of 6.6 said which coordinate symmetry settles;
  rewritten, two of them twice.
- *Not asked:* 6.6's 273; 6.7's 343–347 (unkeyed "verify" exercises); in
  6.8, the yes/no of 355 (the age is asked), the explanations of 371, 373,
  and 375, and every graph.

**Applied.** `calculus.md` rulings 77 to 79 and the figure rule for art
with bare axes; `run.md` (the cost). Nothing in the kit changed.

**For Derek.**
1. *Mirror-image regions accept the reflection* (6.6, "Use symmetry to
   help locate the centroid of a thin plate": the ellipse, the
   quarter-circle, the half-ring; and the $y=a^2-x^2$ item under Pappus).
   This is a new use of `accept`, where 6.3's exercise 157 was left
   unasked. Recommendation: keep — both answers are right by the stem,
   and the alternative loses four of the section's twenty exercises.
2. *Exercise 357* (6.8, first Practice group) is keyed 73 and accepts 72.
   Recommendation: keep.
3. *Exercise 281* (6.6, Pappus group) stands as printed, keyed
   $\tfrac{2m\pi}{3}$; a learner who takes the cone gets
   $\tfrac{\pi m}{3}$ and is marked wrong. Recommendation: leave — the
   chapter reads "the curve between $x=a$ and $x=b$" as the region under
   it throughout.
4. *Checkpoint 6.40(b)* (6.7): `\frac{x}{\ln3(x^2+1)}` typed without
   parentheses around the logarithm is read as $\ln(3(x^2+1))$ and marked
   wrong. Recommendation: leave; the key writes $(\ln3)(x^2+1)$ as the
   source does.
5. *A whole-number key and "now round it".* `500e^{12}` against
   81,377,396 is `incorrect`, not a prompt to round. Recommendation:
   leave (ruling 79 says why).
6. *6.6 and 6.8's Practice are 20 and 15 items*, under ruling 31's 25:
   each is every keyed exercise the rulings allow. Recommendation: leave.
7. *Figure 6.74's panels* have arrowheads at both ends of each axis where
   the art has them at one. Recommendation: leave; it is the graph
   engine's on every numbered panel of the book.

**Cost.** Subagent tokens as written to `PARENT-NOTES.md`: authors 158k,
308k, and 280k, checkers 271k, 227k, and 210k, the re-checker 134k, the
blind solver 136k, the errata Clerk 87k — about 1.81 million for three
sections.

## Calculus Volume 1, Chapter 6 — Section 6.9, Calculus of the Hyperbolic Functions (December 21, 2026)

The chapter's last section, run from `docs/briefs/calculus/run.md` as a
wave of one (arm A of Derek's three-arm model test, on the branch
`model-test/6.9-opus-author`, the Author kind on Opus 5.6). With it every
numbered section of the book has a page: 45 of 45. Counts from
`verify-section`: 29 graded items (9 in the body from five checkpoints, 20
in Practice: 18 fill-ins and 2 multiple choices), no self-check, 13 spec
figures (two six-panel figures and the catenary), 1 key term.

Four errata (4441 to 4444), five items reviewed and not errata, three
reconciliation decisions. Eighteen rulings before the wave, five on the
author's account, four on the checker's; the survivors are `calculus.md`
ruling 80 and one "Figures" bullet.

**The kit.** The probes before the wave found three grader defects, fixed
in prep with a test: `\operatorname{csch}x` was boxed as the product
csch·x (the engine knows `\operatorname{sech}` alone), so a key holding
`csch` refused its own writing; a bare trig argument read on through a
following `\operatorname{sech}x` (`\tanh x\operatorname{sech}x` was
$\tanh(x\operatorname{sech}x)$); and `\coth^{-1}u` never evaluated. The
grader now spells `\operatorname{sinh|cosh|tanh|coth|sech|csch}` as the
engine's command before parsing and reads `\coth^{-1}` as `Arcoth`.
Nothing else in the kit changed.

**What the readings found.** The author, the checker, and the blind
solver each solved every item; no printed key is wrong.
- *A printed estimate that rests on what the stem does not say.* Exercise
  421 prints 37.30 for the distance fallen in 12 seconds under
  $dv/dt=g-v^2.$ The stem gives no $g$; the exact distance is 36.87 at
  $g=9.8,$ and 37.30 is a midpoint sum of twelve strips there (author and
  checker each reproduced it by script). Unasked, erratum 4443.
- *"Range restrictions."* The source says the hyperbolic functions have
  inverses "with appropriate range restrictions", three times; it is the
  domain that is restricted, as Section 1.5 and the section's own table
  say. Corrected with a Source note, erratum 4444.
- *Volume 2's section number.* Example 6.51 recalls the arc length
  formula "from Section 2.4" (the module is shared with Volume 2; the
  Volume 1 PDF prints it too). The page links to Section 6.4 by title;
  erratum 4441.
- *An alt text that contradicts its art* (Figure 6.82: $\cosh^{-1}$
  "beginning at 2", $\coth^{-1}$'s asymptote "at the y-axis"): the page
  draws the functions; erratum 4442.
- *Two right answers.* Exercise 413, $\int\tfrac{dx}{a^2-x^2},$ is keyed
  the source's $\tanh^{-1}$ and accepts $\coth^{-1}$: the stem names no
  domain. The blind solver answered the key and offered the other.
- *Keys that are the stem's own function.* 377 ($\cosh x+\sinh x$ and
  $\cosh x-\sinh x$ as exponentials) was ruled a multiple choice before
  the wave, since the stem retyped grades `correct`; the checker found the
  same of 403 (the antiderivative of $\cosh x+\sinh x$ is the stem plus
  $C$), now a multiple choice too.
- *A repeat of the body.* Exercise 397 is Example 6.48(a) itself; the
  parent's rulings had named it, the author caught it, dropped (ruling
  30).
- *A hint that pointed at the key.* 387's hint sent the learner to the
  table row that prints the derivative; rewritten.
- *Tick digits on a curve.* On the $\cosh x$ and
  $\operatorname{sech}x$ panels and the catenary figure the $y$ digit sat
  on the curve, as in the art; moved clear with `yTickOffset`.
- *The blind solve*: 29 items, 24 agreed outright, 5 "also defensible"
  flags (a logarithm writing of an inverse hyperbolic key, twice;
  $2\sinh(2x)$; an unsimplified $-\csc x$; 413's $\coth^{-1}$), each the
  key itself with an alternative that also grades `correct`. No
  disagreement, no page change, no item solved twice.
- *Not asked:* 379, 381, 383, and 419 ("show", "derive", "prove", keyed
  "Answers may vary"); 397; 421; every graph the exercises ask for as a
  check; "What do you notice?" on 427.

**Applied.** The grader change with its test; `calculus.md` ruling 80 and
the figure rule for hyperbolic curves; the chapter landing and the cover
list the section (the cover's "Planned contents" list, now empty, is
gone); `run.md` (the cost).

**For Derek.**
1. *The book is whole: 45 of 45 sections.* Its cover still says "This
   book is being written" and it is `scaffolded` in the cover, the source
   lock, and `AGENTS.md` (whose paragraph on the book still names only
   Chapters 1 and 2). Recommendation: mark it `complete` as its own step
   once Chapter 6 is approved and merged — `complete` turns on book-wide
   parity and the documentation test for a finished book's cover, and
   this run was held to one branch with no merge.
2. *Exercise 413* (second Practice group) accepts
   $\tfrac1a\coth^{-1}\tfrac xa+C$ beside the keyed $\tanh^{-1}.$
   Recommendation: keep — the section's own formula gives both, by
   domain, and the stem names none.
3. *Exercises 377 and 403* (first Practice group) are multiple choices
   over four sign-and-factor patterns, because each key is the stem's own
   function. Recommendation: keep (ruling 33).
4. *Practice is 20 items*, under ruling 31's 25: every keyed exercise the
   rulings allow. Recommendation: leave, as in 6.6 and 6.8.
5. *Exercise 425* is pinned to the source's six decimal places; a longer
   decimal (`-0.5210953`) is marked wrong, not "now round it".
   Recommendation: leave (ruling 79's last sentence).
6. *Three $y$ tick digits* stand clear of their curves where the art
   prints them on the curve (the $\cosh x$ and $\operatorname{sech}x$
   panels; the catenary). Recommendation: keep; in the two panels the
   moved "−1" sits just under the $x$-axis's "−1" without touching.

**Cost.** Subagent tokens as written to `PARENT-NOTES.md`: the author
335k across three rounds (13 figures), the checker 248k, the re-checker
105k, the blind solver 110k (29 items), the errata Clerk 77k — about 875k
for the section, before the parent, which made the grader change itself.

**The grader, after the run (December 21, 2026).** Section 6.9 was authored
three times the same day, as a test of models (this entry is the regular
process; the two other arms used a Sonnet 5.6 section author, and an Opus 5.6
parent). The three pages agreed on every key they share. The third arm's
checker found what this run's probes had not: the engine's `isEqual` gave a
true hyperbolic identity either verdict from call to call
(`\cosh x-\sinh x` against `e^{-x}` refused 6 calls in 40 on this run's
grader), because one passing probe had been taken as proof. That arm's
grader change replaces this run's narrower one here: every spelling of the
six names is read (`\operatorname`, `\text`, `\mathrm`, the answer field's
own `\operatorname{\mathrm{csch}}`), `\coth^{-1}` evaluates, the field
types `csch` (a typed `csch` had become `\csc h`; browser test), and a pair
that holds a hyperbolic function is decided at fixed small points on both
sides of zero (`hyperbolicEquivalent()`).

Reading that change before it was brought over found two more wrong answers
that passed, both fixed with tests. Its points lie in $[-0.61,2.47],$ so
`|x-3|\sinh x` graded `correct` against `(3-x)\sinh x`, which the engine
had refused: a pair that writes bars or a root is now read further out for a
gross difference. And a radical or a negative power beside a hyperbolic
function was decided at positive points alone, by the radicals chapters'
convention, so `4\cosh(x)\sqrt{\cosh^2x-1}` graded `correct` against
exercise 389's `4\cosh(x)\sinh(x)` — before any of the day's changes too:
such a pair is now read below zero as well. A pair with no hyperbolic
function is graded as before. The lesson is in `docs/subjects/math.md`
("The engine's `isEqual()` guesses on hyperbolic functions"). No key, stem,
or option on the page changed.

## Calculus Volume 1 — the two Knowledge Checks, Chapters 1–3 and Chapters 4–6, and the recipe for a calculus check (December 21, 2026)

The book's last pages: `knowledge-check-01-03.md` (46 items: Chapter 1 has
18, Chapter 2 has 12, Chapter 3 has 16) and `knowledge-check-04-06.md` (61
items: 22, 17, and 22). Every one of the 45 sections has at least one item
and no item has a hint. The first check was a pilot, run from
`docs/knowledge-check-playbook-math.md` with Chemistry's `kc-run.md` as its
shape; what it taught is `docs/briefs/calculus/kc-run.md` with the prompts in
`kc-prompts/` beside it, and the second check was run by that recipe.
`CLAUDE.md`, `docs/subjects/calculus.md`, and the math playbook point to it.

**The source.** A chapter's Chapter Review Exercises are one mixed list at
the end of its last section module, 25 to 28 exercises with 12 to 14 keyed,
not grouped by section. All 78 keyed exercises were read; 77 are asked
(Chapter 1's exercise on the population of Ocean City, keyed to calendar
dates, is not), several as more than one item. Each was placed under the
section a learner who missed it should re-read.

**Two sections have no keyed review exercise, 3.8 and 6.7**, and each
section's page already asks every keyed end-of-section exercise, which the
check's duplicate-stem lint refuses to repeat. Each takes one keyed
end-of-section exercise asked for its printed derivative at a point the page
does not print (3.8: exercise 305 at $(0,4)$; 6.7: exercise 323 at
$x=\tfrac12$). They are the two items of the 107 whose value the Answer Key
does not print outright; each page's callout and footer say so. **For
Derek**: the alternatives are a section heading with no item, or lifting the
duplicate lint for a sourced repeat. Recommendation: keep the two items —
the printed key still backs each, and three readers reached each value.

**All six keyed true/false statements of Chapters 1–3 are false** (Chapters
4–6: three true, three false). `calculus.md` ruling 8 would add an author
item for the other verdict; a check's pool is source-keyed only, so none was
written. **For Derek**: recommendation, leave it; the alternative is one
unkeyed true statement of the review set on the first check (review 370,
"If a function is differentiable, it is continuous", a theorem 3.2 states).

**The checkers** (one fresh reader a chapter) agreed with every key.
Settled findings, first check: the two domain-and-range items on
$\ln(x-5)$ moved from 1.1 to 1.5 and the tangent line to $x+e^x-1/x$ from
3.1 to 3.9, where the rule each needs is taught; the head's claim that every
question is a review exercise reworded; the hurricane table given its title
and source line; a footer clause that named the inverse of $1/x$ reworded,
since it answered a question. Second check: the zeros choice for
$1/(x(x+1)^2)$ printed the vertical-asymptote key in its options and was
dropped, an inflection option reworded, and the horizontal asymptote made a
choice so that "none" is not always the key; the $f'$ graph's last point
moved to the height its label states; the two exact values of 6.4 given the
antiderivative each needs, which the volume never supplies (**For Derek**:
a sentence in the stem, not a hint; the alternative is the source's bare
wording, under which a learner cannot reach the exact key by the book's
methods — recommendation, keep the sentence). The parent cut Section 4.5
from eleven items to seven: two of the four parts of each interval
exercise.

**The blind solves** (one fresh Fable solver a page): 46 of 46 and 60 of 61
agreed at once. The one flag was the car compactor: "walls move toward each
other at a rate of 0.25 m/sec" also reads as each wall moving at 0.25, which
gives $+\tfrac14$ where the source keys a decrease of 0.125. The printed key
settles the source's reading; the stem now says that the length and the
width each decrease at 0.25 m/sec, the footer says so, and a second fresh
solver answered the reworded item with the key and no flag.

**Corrected keys.** The 1980 cost of RAM is keyed \$6,328,125: the table's
changes sum to −6,328,113 and the 2010 cost is \$12, and the source prints
the size of the change alone (author, checker, and solver each reached it).
The inverses of $1/x$ and $x^2+3x+4$ are keyed in $x$ where the source
prints $y$; the cooling constant is asked per minute. Each has its
`reconciliation-decisions.json` entry.

**Errata**: entries 4445–4458 (fourteen), with six more reviewed and not
errata, among them two places where the PDF differs from the CNXML.

**The grader.** The probes before each wave ran every case 25 times; no
case gave two verdicts. They did find wrong answers taken, fixed in
`check-answer.mjs` with tests (`agreesBeyondABar`): the sampler stopped at
its first three points (four under `plus-constant`), all below 9, so an
answer that leaves the key only past $x=9$ graded `correct` against a key
with a radical or a `+C`; `|x|\sec^2x` passed for `x\sec^2x`; and `|x|`
passed for `x` beside a radical together with a trigonometric or inverse
trigonometric function. A bar written on one side only is now read at every
point and shift and, unless the pair is purely algebraic with a radical, at
the mirrored points. **One limit stands, for Derek**: against a purely
algebraic key with a radical, `|x|` for `x` is still taken
(`\frac{1}{2\sqrt{|x|+4}}` against `\frac{1}{2\sqrt{x+4}}`), because the
square-root sections of the algebra books assume nonnegative variables and
the grader cannot tell the books apart. Closing it needs a per-book or
per-item switch that turns the convention off for calculus; recommendation,
add the switch before Volume 2, as its own change with a replay of all three
algebra books' radical keys. (Closed the same day: the next entry.)

**The kit.** `tools/verify/probe-answer.mjs --runs <n> --file <cases>`
(many runs, one verdict, an expected verdict a case); `calculus-prep.py
pages` renders the chapter review as `r-NNN.png` and the key's overflow page
(the first run facts named the wrong pages for all three chapters);
`verify-answers.mjs` no longer reads the `^{-1}` of an inverse sine as an
inverse function to find; one sound coincidence (the break-even key 100 in
"\$1000 for 100 shirts"). Of `npm run kc`, `assemble`, `weights`, and
`notes` serve a math book; `sources` and `verify:source-keys` do not read a
calculus check, so the checker's three-way comparison is the source gate;
`leaks` is read with the true/false keys filtered out.

**Cost**, each agent's figure as reported: first check — authors 191k, 215k,
218k (one round each); checkers 144k, 140k, 187k; blind solver 62k. Second
check — authors 256k, 181k, 203k; checkers 166k, 137k, 182k; blind solver
69k and a second on one item 42k. Errata Clerk 103k. About 2.5 million
tokens, before the parent, which made the grader, tool, and recipe changes
itself.

## The grader reads a radical over every real in Precalculus and Calculus — a per-book rule, and the replay of every math key (December 21, 2026)

The limit the Knowledge Check run left standing is closed. The square-root
sections of the three algebra books assume a variable under a radical is
nonnegative, so the grader compared a radical at positive points alone, and
on a calculus page took `\frac{1}{2\sqrt{|x|+4}}` for `\frac{1}{2\sqrt{x+4}}`
and $x$ for $\sqrt{x^2}$.

**The rule.** `data/grader.json` lists, under `realVariables`, the books
whose variables run over every real: `math/precalculus` and
`math/calculus-volume-1`. The `fillin` shortcode reads it and writes
`data-variables="real"` on each fill-in of those books; the component passes
it to `checkAnswer(…, { variables: 'real' })`; and every tool that grades an
item (`lints.mjs`, `verify-section.mjs`, `verify-replay.mjs`,
`solve-check.mjs`, `ledger-carry.mjs`) reads the same list through
`graderOptionsFor(file)` in `tools/lib/grader-options.mjs`.
`probe-answer.mjs` takes `--page <page>` and prints the rule in force; the
calculus briefs' probe commands all carry it. Under the rule a pair that
reaches `numericallyEquivalent()` must also agree at the mirrored points
wherever both sides are real. The rule is held for one outermost
`checkAnswer()` call, so an accepted key and a list member are graded by it
too. A book not listed is graded exactly as before.

**One change reaches every book**: at a mirrored point a side that takes a
square root of a negative is now passed over. The engine multiplies two
imaginary roots into a real number, so `\sqrt{x}\sqrt{x+1}` "disagreed" with
`\sqrt{x^2+x}` at $x=-2.47$ where `\sqrt{x}\sqrt{x+5}` was skipped.

**The replay.** Every `fillin` of the five math books — 8,590 items, 14,104
gradings — was graded by the grader as committed, by the new grader with no
rule, and by the new grader with the rule: the key as typed and as written,
each `accept` member, the `answerDisplay`, and, for a key with a radical, a
fractional power, or a bar, the stem's own expressions, the key with each
radical written as a power, the key with bars put on its first variable, and
the key with its bars taken off.

- Old grader against new, no rule: **no verdict changed in any book**.
- Calculus Volume 1 under the rule (1,391 items, 2,952 gradings): 11
  changed, every one a key with bars added that is another function below
  zero and went from `correct` to `incorrect` (`4|x|\sqrt{1-x^2}`,
  `(2|t|+1)^{-1/2}`, `\frac{4|x|-12}{\sqrt{4x^2-24x+3}}`, the Knowledge
  Check's `\frac{1}{2\sqrt{|x|+4}}`, …). No key, accepted key, display, or
  power writing changed.
- Precalculus under the rule (1,390 items, 2,552 gradings): 2 changed, both
  the same kind (`\sqrt{|x|+3}-1` in 3.8, `\frac{4|x|}{\sqrt{16x^2+1}}` in
  6.3). Nothing right was refused, so the book is on the list. **For
  Derek**: this is a finished book graded more strictly; recommendation,
  keep it listed — its functions are over the reals and no key leans on the
  convention. Taking it off is one line of `data/grader.json`.
- The algebra books under the rule, to show why they are not listed: 12
  would change in Elementary and Intermediate Algebra, among them stems
  such as $\sqrt{98a^7b^5}$, which goes from `form` to `incorrect` against
  its own key $7a^3b^2\sqrt{2ab}$. The convention is theirs and stays.

**Tests.** The grader's (both rules on seventeen pairs, the rule ending
with its call, an accepted key, a list, a response that does not parse);
`tools/lib/grader-options.test.mjs` (paths, the list naming real books,
**every `content/math/calculus-volume-N` listed** — Volume 2 fails it until
it is added — and the algebra books kept off); the probe's.

**Not changed.** `verify-answers.mjs`, the stem-against-key verifier, still
samples a radical at positive points in every book: it has no page in hand
and its engine arithmetic below zero is the kind this grader guards against
one case at a time. It can pass a calculus key that is right only for
positive $x$; the checker and the blind solve are what stand against that.
Recommendation: give it the page and the mirrored points as its own change
when Volume 2's radical-heavy chapters (trigonometric substitution) begin.

### Next

Marking the book `complete` (the source lock's `authoringStatus` and the
cover's `authoring_status`), the merge into `main`, and the push are
Derek's. Then Calculus Volume 2, whose checks run from
`docs/briefs/calculus/kc-run.md`.

## Calculus Volume 1 is `complete` (December 21, 2026)

The status change, at Derek's request, from commit bdd75772. No section
page, key, or rule changed.

- `data/openstax/source-lock.json`: `authoringStatus` is `complete`; the map
  rebuilt, and `npm run source:verify` prints "calculus-volume-1: complete —
  6/6 chapters, 45/45 sections mapped".
- The cover lost its `authoring_status` line and its "This book is being
  written" callout, and gained the "About this edition" attribution
  Precalculus's cover has; the shelf card no longer says "Being written".
- The library's home page lost its two "Under Construction" lines, and with
  the second the heading "What makes it different", which had no other text.
  "Coming soon" stays on the three shelves that hold no book.
- `AGENTS.md`, `README.md`, the source workflow, and `calculus.md` say the
  same; `tools/source/openstax-source.test.mjs` asserts the lock and the map
  complete.

**A grader defect the close-out found.** The browser suite's typed `csch`
test failed on every run: 6.9's derivative of $\frac{1}{(\sinh x)^2}$
refused `-2\operatorname{csch}^2x\coth x` and every other right rewriting
of its key `-2(\sinh x)^{-3}\cosh x`. Commit bdd75772 had begun sampling a
calculus page below zero, and the engine rounds that key to 0 at x = −9.41,
where its value is 5.4e-8; the replay of the written keys does not type a
rewriting, so it stayed green. In `numericallyEquivalent()` a sample point
where the sides differ by more than 1e-9 and at most 1e-6 is now a near miss,
neither an agreement nor a disagreement, and three strict agreements are
still required. The same change takes
`-3\operatorname{sech}^3x\tanh x` against `-3(\cosh x)^{-4}\sinh x` and the
exponential twins, which the default rule refused too. Thirteen pairs, right
and wrong, are tested under both rules in `check-answer.test.mjs`. A grader
change is closed on the browser suite as well as the replay.

### Next

The merge into `main` and the push are Derek's. Then Calculus Volume 2.

## Calculus Volume 2 begins: the pilot (December 21, 2026)

Derek asked for a pilot of the volume's first two sections. Sections 1.1 and
1.2 are the modules of Volume 1's 5.1 and 5.2 (all of Volume 2's Chapters 1
and 2 are Volume 1's 5 and 6), so the pilot was put to him as a choice and he
took both halves: derive 1.1 and 1.2 from the finished pages, then run the
full recipe on the first two sections that are new, 3.1 and 3.2.

**The book.** `calculus-volume-2` is in the source lock (`scaffolded`, same
pin `a1d4e43b`, same PDF-era baseline; seven chapters, 43 sections), the
checkout is scoped to both volumes' collections (88 modules), and the book
is in `data/grader.json` (variables over every real). It has a cover, a shelf
card, and three chapter landings (Chapter 2's `scaffolded`). `source:verify`
prints "calculus-volume-2: scaffolded — 3/7 chapters, 4/43 sections mapped".

**A shared section is authored once.** `tools/source/calculus-shared.mjs`
(`list`, `write <N.M>`, `check`) writes the higher volume's page from the
lower's: the volume and section number change in the description, the
`source_section`, and the footer, and nothing else, so every exercise keeps
its hash and the ledger verifies it once — 1.1 and 1.2 added no ledger
record. `write` also twins the origin's reconciliation decisions (four
here) and stops on a reference it cannot renumber; `check`, in `node
--test`, fails on a derived page that differs from its derivation
(sabotaged once: one character added to 1.1, caught, restored). The source
map's rule became one page per module in each BOOK, not in the bundle
(`buildSourceMap`, `verifyCommittedSourceMap`, with a test). The other
sixteen shared sections are one command when Derek has seen these two; a
shared chapter's landing is written by hand from the origin's.

**Sections 3.1 and 3.2** (Integration by Parts, Trigonometric Integrals) by
`docs/briefs/calculus/run.md`. Thirteen rulings before the wave, every shape
probed on the grader as it stood (no grader change). One Opus author and
one independent Opus checker per section, a re-checker, a fresh Fable
solver: 72 items, 64 agree, 7 "also defensible" flags (each a second
writing the grader already takes, or the choice of $u$ the stem pins to
the section's guideline) and 1 disagreement (the solver's writing of
$\int x\sec^{-1}x\,dx$ is the item's own `accept` member), all settled for
the page's keys. 3.1 has 35 graded items, 3.2 has 37; neither checker
found a wrong key, formula, or figure.

**What the run ruled** (now `calculus.md` rulings 81 to 85): the shapes of
3.1 and 3.2; where ruling 30 stops — an item goes when the body prints its
KEY, and a definite integral over a worked integrand is a new ask (the
parent first dropped 3.2's exercise 97 on a checker's argument from
consistency, then restored it when the re-checker's same argument reached
three more items and showed where the line had to be); a footer never names
an author item by its integral or its reason; the orthogonality exercise,
first ruled a fill-in for the inner product, gave its answer away under the
group's own definition and became a multiple choice on the product-to-sum
step (the author's catch).

**What the tools learned**, each with a test: the map's one-page-per-book
rule; the Practice-heading lints read a period inside closing math
(`…and $\cos x.$` was required by one lint and invisible to the other);
`calculus-prep.py` maps a class-less note titled "Rule"; its "not checked
out" test moved to Volume 3. The briefs gained the ruling-30 reading
(author and checker).

**Source.** Errata 4459 to 4477 (19 entries; among them 3.2's exercise 77
and 123 keys, Checkpoint 3.13's missing $dx$, 3.1's exercise 63 instruction,
and exercise 59's answer graph, which draws $e^{x}\sin(\pi x)$), 14
reconciliation decisions, a seven-item "reviewed and not errata" list.

**Cost**, subagent tokens: authors 294k and 289k across four rounds each;
checkers 237k and 222k; the re-checker 114k; the blind solver 87k (72
items, none solved twice); the errata Clerk 117k — about 1.36 million for
the two authored sections. The two derived sections cost no agent.

**Baselines.** Replayed 12356 → 12401, exercises 22582 → 22654, confirmed
9571 → 9574; the map holds 941 sections.

**Noticed, not changed.** `verify:source-keys` confirms almost none of a
calculus integration page's fill-ins (0 of 72 on 3.1 and 3.2; 1 of 39 on
Volume 1's 5.5): its matcher does not pair an integral's stem with its
`<solution>`. Their third reading is the blind solve, which
`verify:fillin-residual` requires, so nothing is unread; the gate is simply
not one of this book's readings.

### Next (superseded by the entry below)

Derek approved the four pages on December 21 and asked for the rest.

## Calculus Volume 2: Chapters 1 and 2 derived, Chapter 3 finished (December 21–22, 2026)

Derek: "derive the remaining sections that are shared from calc 1 then
finish chapter 3 for calc 2." A second session authored Chapter 4 in the
same worktree at the same time; the two agreed by message who touches
which file, reserved errata and ruling numbers in blocks (this run: errata
4478 to 4539, rulings 86 to 105), and told each other before every kit
change.

**Chapters 1 and 2 are derived.** `calculus-shared.mjs write` wrote the
fourteen remaining pages (1.3 to 1.7, 2.1 to 2.9) from Volume 1's 5.3 to
5.7 and 6.1 to 6.9; the two landings list their sections from the
origins'. No agent read them and no ledger record was added. The tool
learned three things on the way, each with a test:

- A link to another page of the site. One into a chapter both volumes hold
  goes to Volume 2's own page (6.9's link to Arc Length); one into
  Volume 1's Chapters 1 to 4 stays, as the cross-book link the source
  prints (5.3's to Maxima and Minima, 5.7's to Derivatives).
- A description folded between any two words of "Calculus Volume V,
  Section N.M".
- A footer clause must be true in both volumes. Volume 1's 6.9 said the
  source's "Section 2.4" was "a number that does not belong to this
  volume" — false in Volume 2, where 2.4 is the arc length section. The
  clause on the origin now says only that the reference is a link by
  title (the one edit to a finished page in this run), and erratum 4441's
  decision has no twin (`ORIGIN_ONLY_ERRATA`).

`verify-replay` reads a derived page's `SOUND_COINCIDENCES` from its
origin (`originPath`): 2.5 had failed on Volume 1 6.5's three entries.

**Sections 3.3 to 3.7** (Trigonometric Substitution, Partial Fractions,
Other Strategies for Integration, Numerical Integration, Improper
Integrals) by `docs/briefs/calculus/run.md`, five sections in one wave.
Twenty-five rulings before the wave, every shape probed on the grader as
it stood. One Opus author and one independent Opus checker per section, a
re-checker on 27 items, two fresh Fable solvers: 174 items, 142 agree, 30
"also defensible" flags and 2 disagreements — every one a second writing
that grades `correct` against the page's key and accept list (probed), so
no key changed after the solve. No checker found a wrong key, formula, or
figure. Graded items: 3.3 has 33, 3.4 has 34, 3.5 has 28, 3.6 has 35, 3.7
has 44.

**What the run ruled** (now `calculus.md` rulings 86 to 93, and a clause in
ruling 71):

- An improper integral whose instruction offers divergence is a
  `converges`/`diverges` choice with the value in a `followup` — hidden
  until the first answer is right, which is why it is not ruling 3.
- An error bound and "find n so that the error is less than" are pinned
  to the one answer the theorem gives.
- The table of integrals: the site has no Appendix A, so 3.5 prints the
  formulas it needs.
- A key with a parameter, and an antiderivative right on the part of the
  domain the section's own substitution covers, go in `accept`: three
  checkers found a right answer refused (3.3's 135 and 149, 3.5's 263)
  before the solver could.
- The parent's first ruling on 3.3's exercise 145 was wrong (it called the
  source's key right only for x > 0; the integrand is |x|³√(1−x²) and the
  source's form is the one right on both sides). The author caught it.
- 3.3's exercise 165 ("evaluate without calculus", then which region):
  the choice named the method, so it stands in a `followup` — the blind
  solver's catch.

**Corrected keys**: 3.5's exercise 291 (1273.37 for the source's 1276.14,
a lower-limit term left out) and 247 (a form undefined for x < −6), 3.6's
exercise 333 (0.1554 for 0.1544). Errata 4478 to 4506 (29 entries), 24
reconciliation decisions, one `DISCLOSED_DEVIATIONS` line (291).

**What the tools learned**, each with a test: the grader read an unbraced
power on a function name before a parenthesized argument (`\sin^2(x)`,
`9\tan^2(\theta)`) as a numeral times a group and answered `form` to a
right answer under `single-trig-function` and `no-like-terms` (3.3's
author, exercise 127); the three shared-section rules above; the replay's
origin lookup. The Chapter 4 session's kit changes are in the same commit
because the files are shared: the `general-solution` form, a capital
letter before a bracket, a −0 radicand, a Greek function label, and the
figure engine's `slopeField` and `functions` primitives — its own history
entry describes them. `functions` arrived mid-wave and two Chapter 3
figures were redrawn with it (3.3's Figure 3.10, 3.5's Figure 3.12).

**Display width.** The re-checker measured two displays of 3.3 wider than
the 704 px column; the authors then broke every over-wide display on 3.3
to 3.7 (an author's scratch script renders each `$$` block with the repo's
KaTeX in system Chrome and sums the box widths). The site scrolls a wide
display in its own box, so this is finish, not a defect.

**Cost**, subagent tokens, each agent's last reported figure: authors
about 360k (and about 140k more after a summary), 343k, 272k, 339k, and
341k (and about 80k more) across four to six rounds; checkers 235k, 270k,
186k, 290k, and 196k; the re-checker 228k; two blind solvers 126k and
110k (174 items, none solved twice); the errata Clerk 139k — about 3.6
million for five sections. The fourteen derived sections cost no agent.

**Baselines** (without Chapter 4's pages, which are the other session's):
verified 3217 → 3218, replayed 12401 → 13007, exercises 22654 → 22828,
confirmed 9574 → 9618; the map holds 960 sections.

### For Derek

1. **A logarithm the source prints without bars** (3.4's exercise 243,
   3.3's 155, 3.5's 283). Ruling 56 keys it as printed and the grader takes
   the bars form too, so no learner is misgraded; but the answer shown is
   undefined on part of the integrand's domain, and 3.4's author and
   checker each recommended bars with a Source note and an erratum.
   Recommendation: leave ruling 56 as it is — it is the rule Volume 1's
   finished pages follow, and changing it is a book-wide re-key. Look at
   3.4, the last Practice item (exercise 243).
2. **Appendix A, the table of integrals.** Recommendation: author it as a
   page of Volume 2 when Chapter 7 is done (Chapters 5 to 7 cite it too);
   3.5 stands on its own until then.
3. **Display width on 3.1 and 3.2.** Nine displays there are wider than the
   column (720 to 827 px) and scroll in their own box. Recommendation:
   break them in the next run that touches those pages and promote the
   measuring script to `tools/`; not Volume 1 unless you want the sweep.
4. The push.

### Next

Chapter 4 is the other session's. Then Chapter 5 (Sequences and Series),
whose converge/diverge items can take ruling 92's shape.

## Calculus Volume 2: Chapter 4 (December 21–22, 2026)

Introduction to Differential Equations, Sections 4.1 to 4.5, by
`docs/briefs/calculus/run.md`, five sections in one wave, while the session
of the entry above finished Chapter 3 in the same worktree. One Opus author
and one Opus checker per section, a re-checker, two fresh Fable solvers.

| Section | Figures | Graded items |
|---|---|---|
| 4.1 Basics of Differential Equations | 4 | 43 |
| 4.2 Direction Fields and Numerical Methods | 22 | 33 |
| 4.3 Separable Equations | 3 | 34 |
| 4.4 The Logistic Equation | 5 | 22 |
| 4.5 First-Order Linear Equations | 3 | 36 |

168 graded items and 37 figures (4.2 also has four option graphs); no
self-checks.

**Two sessions, one tree.** Each kept to its chapter folder, and errata and
ruling numbers were split beforehand (this run: errata from 4540, rulings
from 106; 94 to 105 were left to the other session). Kit changes were built
by agents in isolated worktrees and applied to the shared tree as patches
after a message, on top of the other session's uncommitted line in
`check-answer.mjs`. Whole-tree commands waited for a message.

**What the kit gained**, each with tests:

- **`general-solution`**, an answer form for a general solution whose
  constant is not an added term ($Cx,$ $\tfrac{1}{C-x^2}$). It compares the
  two one-parameter families, not two expressions; 21 items use it.
- Four narrow grader fixes: a capital letter before a bracket is a product
  where the letter is a variable (`0.04P(1-\frac{P}{750})` was `invalid`);
  the same before `\left|` (`C\left|x\right|` lost its $C$); a radicand of
  −0; a Greek function label (`\mu(x)=…`) is dropped as a Latin one is. A
  before-and-after comparison of the `\left|` and Greek-label patch moved
  three verdicts, all from `incorrect` to `form` and all on stem
  expressions (`\rho(x)=…`) of Volume 1's 6.5.
- **`slopeField`** and **`functions`** in the figure engine: a direction
  field from its $f(x,y)$ with solutions integrated from the same $f,$ and
  a curve $y=f(x)$ no family draws, from its formula.
- `verify:source-keys` reads a time printed in two units as a span
  (`unitSpans`), and `SOUND_COINCIDENCES` has one entry (4.2's exercise
  109, a one-step Euler estimate that equals the initial value).

**The checks.** No checker found a wrong key or a wrong figure. What they
rated "wrong" was a false sentence in a Source note (4.1's exercise 57), a
right answer refused (4.3's 123 written with bars, now in `accept`), and
the two grader faults on `C\left|x\right|` and `\mu(x)=`. The re-checker
read the second round's changes and found two small things. The first
solver agreed on 167 of 168 items and flagged one: 4.4's fishing item at
$k=0.4,$ stable or semi-stable according to whether negative populations
count. Its stem now says which sides are read, and so do the two stability
stems of 4.2's Checkpoint 4.8, which had the same gap at $x=-5.$ A second
fresh solver took those three: 168 of 168 agree.

**What the run ruled** (now `calculus.md` rulings 106 to 117): particular
and general solutions; order and "verify"; the "at what time" set;
direction fields; equilibria and stability; Euler's method; standard form
and integrating factors; the logistic section; a time in two units; a given
the source omits; a thin section is not filled from unkeyed exercises.

**Corrected keys** (each with its Source note): 4.1's 57 and both answers
of 59; 4.2's 95, 103, and 117; 4.3's Checkpoint 4.12 and exercises 121,
151, and 157; 4.4's Checkpoint 4.14(a) and exercises 181, 187, and 199;
4.5's 221. Errata 4540 to 4600 (61 entries), 53 reconciliation decisions.

**Mistakes in the run.**

- The parent contradicted the book's own rulings three times. It had 4.4's
  author key three unkeyed exercises to reach 25 items, and planned 4.5's
  unkeyed 212 as the "not linear" item, both against ruling 7; and it gave
  the choice "reaches neither" to 4.1's exercise 47 alone, against ruling
  52. The 4.4 and 4.1 checkers caught the first and the last; all three
  were undone before the solve.
- The parent also reported a `C\left|x\right|` answer as still refused
  after the fix; its probe was mistyped, and the re-checker's was right.
- The 4.2 checker opened the author's ledger in its first batch of reads,
  against the brief, and said so. It still computed every key by its own
  script from the CNXML, but its reading was not independent of the
  author's.

**Cost**, subagent tokens: about 3.65 million for the five sections and
564k for the kit; each agent's figure is in `run.md`, "What the pilot
cost".

### Gates at close-out

After the other session's commit (3c375c48): `ledger:merge` wrote 168
records (22,996 in all, none unverified); the map holds 965 sections,
Volume 2 at 28 of 43; `baseline:update` moved the replayed floor from 13,007
to 13,403, the ledger's exercises from 22,828 to 22,996, and the confirmed
source keys from 9,618 to 9,621; the upstream-history audit was regenerated.
`npm test`, `verify:replay`, `npm run build`, `check:build`, and the browser
tests (231 passed, 2 skipped) were green on that tree. Committed on `main`,
not pushed.

### Applied

- The three grader faults the checkers and authors met were fixed in the
  grader, not worked around on the pages; the affected keys were probed
  again.
- Figures 4.3, 4.15, 4.22, and 4.26, first drawn as sampled polylines or
  fitted curves, were redrawn with `functions`.
- 4.1's time set asks the same three-way choice on all three exercises, and
  4.5 has an author item for "not linear".
- The briefs: the chapter's art is fetched at prep; the ledger is the last
  file a checker opens; the parent re-reads a ruling before citing it; an
  author probes a general solution in the writing the method gives; the run
  facts have a section for a second session.

### For Derek

1. **4.4 has 22 graded items**, under the 25 of ruling 31. The keyed
   exercises left over are answered by a picture alone, need curve-fitting
   software, or are misprinted (193). Recommendation: leave it. The
   alternative is to let unkeyed exercises in with keys we compute, which
   ruling 7 forbids. Look at 4.4, Practice.
2. **Volume 1's hyperbolic curves are sampled polylines** (6.9 and 1.5),
   and `calculus.md`, "Figures", still sends a hyperbolic curve there,
   while the new rule draws any formula with `functions`. Recommendation: a
   re-review pass that converts them and then drops that bullet; it changes
   finished pages, so it is your call. Look at Volume 1, 6.9, the graphs of
   the hyperbolic functions.
3. **4.1's Figure 4.2**: the lowest parabola runs through the axis digits
   −2 and 2, which the engine clears around the curve; the author's trial
   at moving the digits did not work. Recommendation: leave it. Look at 4.1,
   the first graph.
4. **`general-solution` accepts a family that misses one isolated
   solution** ($\tfrac{x}{C}$ for $Cx,$ which leaves out $y=0$).
   Recommendation: leave it; a learner who writes it has solved the
   equation. Look at 4.1, Practice, $y'=\tfrac{y}{x}.$
5. **The 4.2 checker's lapse.** The check was not run again, because the
   blind solve, which saw no key, followed and agreed on all of 4.2.
   Recommendation: accept it. Look at 4.2, Practice.
6. The push.

### Next (done in the entry below; its Knowledge Check question stands)

Chapter 5, Sequences and Series. `docs/briefs/calculus/kc-run.md` calls for
one Knowledge Check per half of a volume, after the last chapter of the
half, and gives only Volume 1's split (1–3 and 4–6); it does not say where
Volume 2's seven chapters divide. Recommendation: chapters 1–4 and 5–7,
which makes the check for 1–4 due now. Its Chapters 1 and 2 have the review
exercises Volume 1's check for 4–6 already drew on, so that overlap is
ruled before its wave.

## Calculus Volume 2: Chapter 5 (December 21, 2026)

Sequences and Series, Sections 5.1 to 5.6, by
`docs/briefs/calculus/run.md`, in two waves of three sections. One Opus
author and one Opus checker per section, a re-checker per wave, two fresh
Fable solvers.

| Section | Figures | Graded items |
|---|---|---|
| 5.1 Sequences | 9 | 51 |
| 5.2 Infinite Series | 3 | 51 (and 1 self-check) |
| 5.3 The Divergence and Integral Tests | 6 | 41 |
| 5.4 Comparison Tests | 2 | 34 (and 2 self-checks) |
| 5.5 Alternating Series | 2 | 45 (and 1 self-check) |
| 5.6 Ratio and Root Tests | 0 | 50 |

272 graded items. Rulings 118 to 133 are in `docs/subjects/calculus.md`:
the general term as a formula in $n,$ first terms as an ordered list,
"converges or diverges, and its limit" as ruling 92's choice and follow-up,
a series typed in sigma notation, the $N$ of a remainder estimate with its
defining inequality in the stem, the divergence test as two choices, a
verdict by a named test, absolute and conditional convergence, the ratio
and root tests as a limit and a three-way choice, and the range of $x$
keyed to what the ratio test itself gives.

### What the checks found

- **No wrong key on any page.** Each checker solved every item without the
  key; each author's source defects were confirmed against the CNXML.
- **The blind solve: 272 of 272.** 266 agreed outright; six were flagged
  for a second writing of the same number ($\tfrac{1}{10!}$ written out,
  $e^{-2}$ for $\tfrac{1}{e^2}$), each probed `correct` under `exact` and
  adjudicated. The first solver's one real flag was 5.1's loan (exercise
  61): the source does not say whether the payment follows the month's
  interest, and the two orders give 138 and 139 months. Both stems now
  state the order, with a Source note, and the second solver answered them
  again and agreed.
- **Six grader changes, two of them corrections of the parent's own.**
  (1) Two infinite series compare by their first twelve terms, so a renamed
  or shifted index is `correct`; (2) an infinite series typed against a
  key with no sum is `form`, before the engine tries to evaluate it (it
  timed out); (3) a variable exponent on both sides is decided by sampling,
  because the engine gave `\frac{9^n-8^n}{9^n}` against
  `1-(\frac{8}{9})^n` both verdicts; (4) a summand that opens with a bare
  minus is read; (5) `|x|<1`, `1>|x|`, and `|x|<\infty` are read as sets
  against an interval key. The parent's first patch for (3) refused
  `(-1)^{n-1}` for `(-1)^{n+1}` — 5.1's checker found it, and it would
  have reached finished books — and is now skipped for a negative constant
  base; the first patch for (1) took a finite sum of the same twelve terms
  — the first re-checker found it. Each has tests (12,162 in the grader's
  file), and the whole tree replays green.
- **Corrected against the source**: 75 errata (4674 to 4748) and 30
  "reviewed and not errata" lines; 53 entries in
  `reconciliation-decisions.json`. Among them: 5.6's exercise 365, keyed
  $|x|\le1$ where the ratio test gives only the open interval; 5.2's 137
  (the carpet's area and perimeter); 5.3's Checkpoint 5.15 and exercise
  181; 5.4's table value 2.0933 for 2.0833 and exercise 247 (b) and (c);
  5.1's 55 and 57 (the source's $n=5$ where a script gives 3 by rounding
  and by truncating — not asked) and 5.2's 117 and 119 (not asked).
- **Footers.** Most of the checkers' findings were footer clauses missing
  or untrue of the source; the author's brief now says so.

### Departures from the recipe

- The checkers of 5.1, 5.2, and 5.6 were launched beside a small fix
  round, not after it, each told to read Practice last.
- The second wave's authors were launched before the first wave's blind
  solve had finished; the first wave's lessons were in the run facts.
- 5.4's checker opened the author's ledger before its own numeric script
  had run, and said so. The blind solve, which saw no key, followed and
  agreed on all of 5.4.
- The solver noted that 5.6's group on the range of $x$ says the $k$th
  term "has a factor $x^k$" where one series has $x^{2k}$: the source's
  sentence, kept.

### Gates at close-out

`ledger:merge` wrote 276 records (272 solved, 4 self-checks; 23,272 in
all, none unverified); the map holds 971 sections, Volume 2 at 34 of 43;
`baseline:update` moved the replayed floor from 13,403 to 13,584, the
ledger's exercises from 22,996 to 23,272, and the confirmed source keys
from 9,621 to 9,627; the upstream-history audit was regenerated. `npm
test` (14,590 passed), `verify:replay` (13,584 spans), `npm run build`,
`check:build`, and the browser tests (231 passed, 2 skipped) were green. Committed on `main`, not pushed.

### Applied

- The six grader changes above, in the grader and its tests, with the
  behaviour written into `docs/subjects/math.md`.
- A new test, `tools/source/calculus-key-terms.test.mjs`: a calculus page
  lists at least as many key terms as its module's glossary defines. 5.4
  had passed `verify-section` without the section.
- `data/math-symbols.json` names the struck arrow of 5.3.
- 5.3's exercise 181 is keyed at five decimal places, and 179 at six: at
  four, neighbouring partial sums rounded to the key.
- 5.2's exercise 109, whose key is written in $f(1)$ and $f(2),$ is a
  multiple choice: the grader reads `f(1)` as a product.
- The briefs: a grader change by the parent is probed against every probe
  file of the run and replayed before an author hears of it; the checker
  solves a stepwise word problem in each order its words allow and rounds
  a key's neighbours; the author's footer rules; a misgrouped instruction
  in the prep's shapes is opened in the preview.

### For Derek

1. **The Sierpinski carpet of 5.2's exercise 137 is not drawn.** It has
   585 holes and the figure engine has no solid fill for them; the stem
   gives the construction in words and the footer says the picture is
   omitted. Recommendation: leave it. Look at 5.2, Practice, the last
   exercise.
2. **5.4 has 8 typed answers among 34 items.** The section's keys are
   nearly all "converges" or "diverges"; four fill-ins for the $p$ of the
   comparison series were added (ruling 127). Recommendation: leave it.
   Look at 5.4, Practice.
3. **The variable-exponent sampling reaches every math book**, not only
   this one. The whole tree replays green and the grader's tests pass.
   Recommendation: accept it; the engine's own comparison was not
   repeatable.
4. **The three departures above.** Recommendation: accept them; every
   item of the three sections was then solved blind and agreed.
5. **The Knowledge Check for Volume 2's chapters 1 to 4 is due**, if the
   volume divides 1–4 and 5–7 as the entry above recommends.
   Recommendation: author it next, before Chapter 6.
6. The push.

### Next

The Knowledge Check for chapters 1–4 if Derek takes recommendation 5;
otherwise Chapter 6, Power Series (Sections 6.1 to 6.4). Errata for the
next run begin at 4749; rulings at 134.

## Calculus Volume 2 — the Knowledge Check for Chapters 1–4 (December 22, 2026)

`knowledge-check-01-04.md`, by `docs/briefs/calculus/kc-run.md`: 68 items
over 28 sections, none with a hint. Volume 2 divides 1–4 and 5–7 (Derek
took the recommendation of the Chapter 5 entry by asking for this check).

| Chapter | Items | How |
|---|---|---|
| 1 Integration | 17 | derived from Volume 1's check, Chapter 5 |
| 2 Applications of Integration | 22 | derived from Volume 1's check, Chapter 6 |
| 3 Techniques of Integration | 13 | authored, checked, blind-solved |
| 4 Introduction to Differential Equations | 16 | authored, checked, blind-solved |

**Chapters 1 and 2 were not authored again.** Their review sets are the
modules Volume 1's Chapters 5 and 6 end with, and Volume 1's check for
Chapters 4–6 already asks them. `calculus-shared.mjs check-block <chapter>`
writes the origin check's block under this volume's chapter and section
numbers, `assemble` takes it beside the authored chapters, and
`calculus-shared.mjs check` (in `node --test`) fails when a derived block
differs from its derivation. Each of the 39 items keeps its hash and the
ledger record its origin earned; `kc notes` passes such an item over and
counts it. The footer repeats the origin footer's clauses for the two
blocks under this volume's numbers, and the origin check's two decisions
(errata 4454 and 4457) have twins on this page. The rule is in
`calculus.md`, "Source", and in `kc-run.md`.

**The pool of Chapters 3 and 4**: 11 and 14 keyed review exercises. 23 are
asked, several as two items. Not asked: Chapter 3's 431 (an answer that
"may vary", resting on a curve fitted by eye) and Chapter 4's 265 (below).
Section 3.2 has no keyed review exercise and takes end-of-section exercise
103, which its page does not ask — a plain case of rule 3, beside the
derived exception in 2.7; the head says "the two exceptions".

### What the checks found

- **Six printed answers of the 25 are wrong, five of them in Chapter 4**
  (errata 4749 to 4754): 417's last term ($-\tfrac{x}{2}$ for an inverse
  sine); 271's family, which leaves out $y=1$ and $0<y<1$; 277's
  coefficient of $x$; 281's Euler value (0.6939 for 0.9051); 283's time in
  the air (the time to the top); 285, which prints the height where the
  distance fallen is asked, with the exponent inverted. The parent's first
  reading of the pool flagged all six before the wave, each author
  recomputed without it, each checker confirmed against the CNXML and the
  PDF, and the blind solver reached each corrected key from the stem. Each
  has a Source note that prints no key, a footer clause, and a decision.
  Erratum 4755: 287 never says the tank is well mixed; the stem adds it.
- **The two checkers agreed with every key** and changed three things: a
  second accepted writing for 415 ($\ln(x-2)$ for the printed $\ln(2-x),$
  ruling 87); "well mixed" and "Type 1000 without a comma" on 287.
- **The blind solve: 29 of 29, after one item was withdrawn.** The solver
  answered "false" to 265, "You can determine the behavior of all
  first-order differential equations using directional fields or Euler’s
  method," which the source keys true; the checker had agreed only "in the
  section's sense". The item is not asked and the footer says so.
- **The probe before the wave** (120 cases, 25 runs each) gave one verdict
  a case. Two of the parent's "differs only past a point" cases were taken
  as `correct`, and both are rulings, not grader changes: 415's printed key
  is real only on $-1<x<2,$ so a kink at 9 lies outside its domain; and
  against a key that grows like $e^{3x}$ a bounded difference past about
  $x=5$ is inside the comparison's relative tolerance. A kink inside the
  domain, at 1 or 2, is refused in both.

### Applied

- `tools/source/calculus-shared.mjs`: `checkBlock`, `deriveCheckBlock`,
  `sharedCheckBlocks`, the `check-block` command, and the block comparison
  in `check`, with three tests.
- `tools/source/knowledge-check.mjs notes`: an item with no provenance
  keeps a solved `KC` record it already holds, with a test.
- `kc-run.md`: Volume 2's split, the derived blocks, and this run in §5;
  `kc-prompts/author.md` and `checker.md`: a four-digit number of the stem
  typed with its comma is probed, and a true/false whose verdict turns on
  how strictly it is read is reported, not keyed.
- The check's route in `tests/accessibility.spec.mjs`.

### Costs

Two authors 224k and 258k tokens, one round each; two checkers 149k and
163k; the blind solver 54k (30 items); the errata Clerk 121k — about
970k before the parent, and about 13 minutes of agent wall time. Deriving
Chapters 1 and 2 saved two authors and two checkers.

### For Derek

1. **265 is not asked.** Recommendation: leave it out; a learner who
   reads "determine the behavior of all" strictly answers "false" and
   would be marked wrong. The alternative is to key it true as the source
   does. Look at 4.2 on the check and the footer's clause.
2. **Chapters 1 and 2 repeat Volume 1's check item for item.**
   Recommendation: keep it; the two chapters are the same modules, and the
   section pages are derived the same way. Look at the page's first two
   chapters.
3. **285 is keyed to the distance fallen**, not the height the source
   prints. Recommendation: keep it; the stem asks for the distance. Look
   at 4.5, the last two items.
4. **The grader's relative tolerance on a fast-growing key** (above).
   Recommendation: leave it; no learner writes a bar that opens past
   $x=5.$
5. The push.

### Next

Chapter 6, Power Series (Sections 6.1 to 6.4). Errata begin at 4756;
rulings at 134. The check for Chapters 5–7 follows Chapter 7.

## Calculus Volume 2, Chapter 6 — Power Series, Sections 6.1 to 6.4 (December 22, 2026)

One wave of four sections by `docs/briefs/calculus/run.md`: prep and ten
rulings before the wave, an author and an independent checker per section,
one re-checker, one blind solver.

| Section | Graded items | Self-checks | Figures |
|---|---|---|---|
| 6.1 Power Series and Functions | 42 | 2 | 4 |
| 6.2 Properties of Power Series | 41 | 0 | 0 |
| 6.3 Taylor and Maclaurin Series | 39 | 1 | 5 |
| 6.4 Working with Taylor Series | 49 | 0 | 3 |

**The blind solve: 171 of 171.** 166 answers agreed outright and five were
flagged "also defensible", none a page change: three of 6.2 were the same
function unsimplified or factored, which the grader takes; two of 6.3 were
another value under a reading the stem rules out (the stem names $|R_4|$;
the instruction above 137 says where $\max|f''|$ occurs). No item was
solved twice. The three self-checks have ledger records naming their source
solutions.

**The checkers found no wrong key on any page.** Their findings were
presentation, disclosure, one unstated payment timing (6.2's 77, ruling
142), and the option sets of 6.4's binomial series, where each distractor
changed one feature of the key and the commonest features gave it away
(now ruling 145: a 2 by 2).

**Errata 4756 to 4824** (69: 11, 14, 19, and 25 by section), with 48
reconciliation entries and two disclosed deviations for 6.1's corrected
model answers. Those that change a graded answer: 6.1's 5 (lists $x=0$
against its own interval), 49, and 51; 6.2's 67 and 89; 6.3's Checkpoint
6.14 (a factor of 2); 6.4's Checkpoints 6.18 and 6.21 (0.514 printed for
0.7639), 187, 195, 213, 235, 241, and 251.

### What the run taught the grader

Every change is in `assets/js/lib/math/check-answer.mjs` with tests; the
whole tree was replayed after each.

- **A series is compared by its first twelve nonzero terms.**
  `\sum_{n=0}^{\infty}n(n+1)x^n` was `incorrect` against the same series
  from $n=1$ (6.2's author; seven `accept` values came off the page).
- **Against a key that is one infinite sigma, anything that is not one
  sigma is `form` at once.** A closed form took 4 to 40 seconds and came
  back `form` for one function and `incorrect` for another.
- **A factorial over a letter is compared at whole numbers.** The engine's
  `isEqual` called `\frac{n}{n!}` equal to `n`, so a general term with its
  factorial dropped was marked right (6.3's author). This reaches every
  math book; the tree replays green.
- **`|x-c|<a` and `|c-x|<a` are read as their interval** (`form` against
  an interval key). The first version of this accepted the stem of
  Precalculus 1.6's "solve $|x+2|\le6$" retyped; the replay caught it, and
  such a response against an inequality key written without bars is `form`.
- **Labels**: `p_3(x)=`, `p_4(\frac{\pi}{12})=`, `S_{10}(2\pi)=` before a
  right answer, and `f(x)=` or `\cos x=` before a right series, are read.
- The replay: "Enter a number or $\infty$." is a legend; a stem's series
  typed back unsummed is not a tell; one sound coincidence (6.4's
  $f^{(99)}(0)=0$).

### What the parent got wrong

**Ruling 136 named an `interval` answer form that does not exist.** The
probe passed all 65 cases because an unknown form is graded as no form;
6.1's author found `(1-2,1)` taken and keyed intervals by their endpoints'
value form. Applied: `probe-answer.mjs` now answers `unknown answerForm`
for a token the grader does not know, with a test, and the corrected
ruling is in `calculus.md`.

### Applied

- Rulings 134 to 145 in `docs/subjects/calculus.md`; the `summation` and
  inequality rows and a standing note on factorials in
  `docs/subjects/math.md`.
- `run.md`: the form check before a ruling, the legend added to the replay
  with the ruling that prints it, and this run's costs.
- The cover lists Power Series; the upstream audit and the section count
  (975) are regenerated.

### Costs

The prep Clerk 65k; authors 189k, 425k, 159k, and 225k across two to three
rounds (4, 0, 5, and 3 figures; 6.2's is its first round plus a second
after a summary); checkers 270k, 244k, 261k, and 310k; the re-checker 198k;
the blind solver 182k (171 items, none solved twice); the errata Clerk 191k
— about 2.7 million before the parent. The parent made the eight grader
changes, the replay's three, and the probe tool's itself, and wrote the
close-out documentation.

### For Derek

1. **The grader's factorial comparison and its series changes reach every
   math book.** Recommendation: accept them; 12,166 grader tests pass and
   the whole tree replays green.
2. **6.4 asks its binomial series as multiple choices** (ruling 135: 177 to
   183, 213, Checkpoint 6.18). `\binom` cannot be typed in the field.
   Recommendation: leave it. Look at 6.4, Practice, the first two groups.
3. **Known limits left in the grader**, each rare and none marking a wrong
   answer right: `|R_n|=` before a right bound is `incorrect`; a finite
   sigma with $e$ in front takes 4 seconds to be refused; `|x/2|<1` against
   its interval is `incorrect`, not `form`; `\ln^n(2)` is `invalid`.
   Recommendation: leave them until a page needs one.
4. The push.

### Next

Chapter 7, Parametric Equations and Polar Coordinates (Sections 7.1 to
7.5), which Volume 3's Chapter 1 will be derived from; then the Knowledge
Check for Chapters 5–7. Errata begin at 4825; rulings at 146.

## Calculus Volume 2, Chapter 7 — Parametric Equations and Polar Coordinates, Sections 7.1 to 7.5 (December 22, 2026)

One wave of five sections by `docs/briefs/calculus/run.md`: prep, 25
rulings and two kit changes before the wave, an author and an independent
checker per section, one re-checker, one blind solver. Volume 3's Chapter 1
is derived from these pages.

| Section | Graded items | Self-checks | Figures |
|---|---|---|---|
| 7.1 Parametric Equations | 33 | 0 | 19, and 16 graph options |
| 7.2 Calculus of Parametric Curves | 44 | 0 | 11 |
| 7.3 Polar Coordinates | 32 | 0 | 21, and 16 graph options |
| 7.4 Area and Arc Length in Polar Coordinates | 35 | 1 | 4 |
| 7.5 Conic Sections | 42 (one a `graphplot`) | 0 | 23, and 16 graph options |

**The blind solve: 185 of 185.** 182 answers agreed outright. Two were
flagged "also defensible" and are equivalent writings the grader takes
(Checkpoint 7.2's equation solved for the other variable; 7.3's 159 with a
secant). One disagreed: on 7.4's 253 the solver left the pole out of the
cardioid's vertical tangents, where both derivatives vanish and the source
keys it. The stem did not say how to treat such a point, so both tangent
stems now say the tangent there is the one the limit of the slope gives,
and a second fresh solver answered the two reworded items as keyed. The
self-check (235) and the `graphplot` (303) have ledger records.

**The checkers found no wrong key on any page.** They found right answers
refused in another writing (7.1's 5, 27, 31, 37 and 7.3's 159: `accept`
members, ruling 176), an option set with two equal integrals (7.4's 197), a
multiple choice settled by $t=0$ alone (7.1's wheel), stems that dropped
the unasked half of the source's sentence, and one wrong figure whose cause
was a tool (below).

**Errata 4825 to 4872** (48: 11, 8, 8, 4, and 17 by section), with 17
reconciliation entries. Those that change a graded answer or its stem:
7.1's 35 (the domain ignores $t\ge1$); 7.3's 177 ("no symmetry" holds only
for $\theta\ge0$); 7.4's 243 (the slope is printed as "undefined at" its
own value); 7.5's 319 (2.616 for 2.623). Unasked as defective: 7.1's 21,
7.2's 103 (ruling 73), 7.3's 165. The source's statement that the cycloid's
negative signs reverse the wheel's rotation is false and carries a Source
note.

### What the run taught the kit

- **The figure engine draws parametric and polar curves** (`parametric`:
  `{x,y,from,to}` or `{r,from,to}`, with `orientation` arrows and `areas`
  for a polar region; `math.md`). Built by an engine agent before the
  wave; all 2,485 existing figures render byte-identical. No curve of the
  chapter is a sampled polyline.
- **The grader reads a secant, cosecant, cotangent, or tangent in an
  equation as a division**, so `r^2=16\sec(2\theta)` is the key
  `r^2\cos(2\theta)=16` (24 tests; the whole tree replays green).
- **The cone schematic's ellipse was off its cone** (a sign in
  `tools/figures/cone-schematic.mjs`), found by 7.5's checker. Fixed with a
  test that every trace point satisfies the cone's equation, and the figure
  regenerated on Precalculus 10.1 and 10.4, where only the ellipse's 37
  trace segments changed.
- `render-page-figures.mjs` wrote HTML with no charset, so π and θ were
  garbled in an agent's preview renders (never on a page).

### What the parent got wrong

Three rulings written before the wave did not survive it. Ruling 147 gave
an orientation four options, and a line runs both left to right and bottom
to top (now two options). Ruling 152 keyed `y=8` and `x=2` with no form,
which the lint refuses (`y=8+1-1` passes; now `solved:y decimal`). Ruling
164 sent an exercise with no printed solution (254) to ruling 13. Each was
caught by its author in the first round, before a checker read the page.
7.2's author asked 103 under ruling 116 and the parent held it to ruling
73, re-read first.

### Applied

- Rulings 146 to 176 in `docs/subjects/calculus.md`; the `parametric`
  paragraph and the reciprocal-trig equation note in `docs/subjects/math.md`.
- `run.md`: this run's costs, and the curve primitive checked before the
  wave.
- The cover lists the chapter; the upstream audit and the section count
  (980) are regenerated.
- Precalculus 10.1 and 10.4: the cone figure regenerated from the fixed
  tool (a math page, no graded item touched).

### Costs

The prep Clerk 69k; authors 169k, 365k, 338k, 313k, and 206k across three
to four rounds (7.1's and 7.5's are their last shown, after a summary);
checkers 251k, 245k, 323k, 256k, and 146k (7.5's its last shown); the
re-checker 201k; the blind solver 234k (185 items) and a second on two
reworded items 59k; the errata Clerk 160k — about 3.3 million before the
parent, and 199k more for the kit (the engine agent 130k, the cone
regeneration 69k). The parent made the grader change, the cone tool's fix,
and the render tool's itself, and wrote the close-out documentation.

### For Derek

1. **The cone figure on Precalculus 10.1 and 10.4 changed.** The ellipse
   now lies inside its cone. Recommendation: accept; look at 10.4's first
   figure.
2. **7.5's cone views are plainer than the source's** (three outline
   figures from the cone tool; the source shades its cones and puts three
   sections on one). Recommendation: leave them; the tool is the book's
   rule for these. Look at 7.5's first three figures.
3. **7.4's slopes and tangents stand in the arc length group**, since no
   objective names them. Recommendation: leave it; the alternative is a
   heading the source does not have.
4. **A hyperbolic curve is still a sampled polyline on finished pages**
   (`calculus.md`, Figures). `functions` or `parametric` could draw them
   now. Recommendation: leave the finished pages; decide when a new page
   needs one.
5. The push.

### Next

The Knowledge Check for Chapters 5–7 of Volume 2; then Volume 3, whose
Chapter 1 is derived from this chapter
(`node tools/source/calculus-shared.mjs write 7.1 …`). Errata begin at
4873; rulings at 177.

## Calculus Volume 2 — the Knowledge Check for Chapters 5–7 (December 22, 2026)

`knowledge-check-05-07.md`, by `docs/briefs/calculus/kc-run.md`: 47 items
over 15 sections (26 fill-ins, 21 multiple choices), none with a hint. The
volume's second and last check; all three chapters were authored, none
derived. The session started it when Chapter 7's commit landed, with the
pool read, the page renders, the probe, and the run facts prepared in the
scratchpad while that commit was pending.

| Chapter | Items | Keyed review exercises used |
|---|---|---|
| 5 Sequences and Series | 17 | 11 of 13 |
| 6 Power Series | 16 | 12 of 13 |
| 7 Parametric Equations and Polar Coordinates | 14 | 11 of 13 |

Every section has a keyed review exercise, so the page has no exception
under rule 3 and the head names none. Not asked: 387 (below), 399 (the 5.2
page asks the same series), 275 (answers vary), 323 and 337 (below), and
the monotone parts of 383 and 385.

### What the checks found

- **The keys the page carries are right**: three checkers and the blind
  solver agreed with all 47 (47 of 47, none solved twice).
- **Six source defects, errata 4873 to 4878**, each flagged by the parent
  on its first reading of the pool and named in the run facts without the
  parent's values: 385 keyed "monotone" where the terms rise through
  $n=6$ and then fall, beside 383's "not monotone" for a sequence that
  decreases from $n=3$; 383 undefined at $n=1$; 387, $\ln(\cos n)/n,$ not
  a real sequence; 267's `2n!` for `(2n)!`; 337's area, a signed integral
  of a curve that crosses the axis, for a region the stem never names;
  and 347's semi-minor axis (19.03 for 19.035), eccentricity (0.2447 for
  0.2443), and "most eccentric orbit around the Sun".
- **323 is withdrawn** ("represent a hyperbola" for one branch), by the
  rule the check for Chapters 1–4 wrote.
- **The grader took a wrong equation.** Two equations were compared at
  positive points only, so `\frac{x^2}{16}+(|y|-1)^2=1` was `correct`
  against the ellipse (Chapter 7's checker). `proportionalSides` now reads
  a pair with a bar on one side below zero and at the shifts, with a test.
- **Right answers refused, fixed in `accept`**: the polar equation's
  solved writings (the minus in front of the fraction, the double angle
  written out, the negative root) and the ellipse solved for $x.$

### What the parent got wrong

Two rulings written before the wave were amended by their authors' first
reports: ruling 5 printed the Taylor form of the cubic through
$(x+3)^3,$ which tells the learner $c_4=0$ (now through $c_4$); ruling 10
pinned the parabola to one form, which says which way it opens (now both
forms, as 7.5 offers them). A chained command stopped at a probe that
wanted `--file`, and the Chapter 6 rulings were appended to the run facts
twice; the duplicate was removed before a checker reported.

### Applied

- `check-answer.mjs`, `proportionalSides`, with its test.
- Ruling 177 in `docs/subjects/calculus.md`; this run in `kc-run.md` §5.
- Reconciliation decisions for 267 and both of 347's items; the check's
  route in `tests/accessibility.spec.mjs`.

### Costs

Three authors 236k, 196k, and 253k tokens, one round each; three checkers
191k, 153k, and 224k; the blind solver 58k (47 items); the errata Clerk
77k — about 1.39 million before the parent, and about 15 minutes of agent
wall time. The parent applied every fix itself; no item went back to an
author.

### For Derek

1. **The monotone parts of 383 and 385 are not asked.** Recommendation:
   leave them out; either reading of "monotone" marks one printed answer
   wrong. Look at 5.1 on the check and the footer's clause.
2. **347 is keyed against the source twice** (the equation with 19.035,
   the eccentricity 0.244 to three places). Recommendation: keep both;
   author, checker, and solver reached them from the stem. Look at the
   last two items of 7.5.
3. **An ordered list typed in parentheses is `incorrect`, not `form`**
   (ruling 137's coefficient lists), and `|x/3|<1` for an interval is
   `incorrect` where `|x|<3` is `form`. Recommendation: leave both; the
   stems show the writing wanted and neither takes a wrong answer.
4. The push.

### Next

Volume 3, whose Chapter 1 is derived from Volume 2's Chapter 7
(`node tools/source/calculus-shared.mjs write 7.1 …`). Errata begin at
4879; rulings at 178.

## Calculus Volume 3 — the book set up, Chapter 1 derived, and Chapter 2, Vectors in Space (December 22, 2026)

Derek: "Let's derive the similar chapters from calc 2 into calc 3 and then
author the first unique chapter of calc 3", and during the run, "Don't
split in waves either and you can use more agents at one time". The seven
sections ran as one wave on that instruction; the rule in `run.md` stands
for a run that is not told otherwise.

**The book.** `calculus-volume-3` is pinned in `source-lock.json`
(col11966, seven chapters, 43 sections; the bundle's checkout holds 133
modules), is on the shelf, and runs with real variables in
`data/grader.json`. `npm run source:fetch` refused on another bundle's
`.DS_Store`; the fetch was run for `calculus-bundle` alone.

**Chapter 1, Parametric Equations and Polar Coordinates**, is Volume 2's
Chapter 7: `node tools/source/calculus-shared.mjs write 1.1 1.2 1.3 1.4 1.5
--volume 3` (the argument is the derived volume's section number). The
derivation stopped on 1.2, whose origin links into Volume 1: `derivePage`
now leaves a link into a third volume as it is, with a test. The five
pages verify and replay (129 items).

**Chapter 2, Vectors in Space**, by `docs/briefs/calculus/run.md`:

| Section | Fill-ins | Multiple choice | Figures |
|---|---|---|---|
| 2.1 Vectors in the Plane | 50 | 5 | 34 |
| 2.2 Vectors in Three Dimensions | 44 | 7 | 27 |
| 2.3 The Dot Product | 47 | 5 | 17 |
| 2.4 The Cross Product | 41 | 4 | 12 |
| 2.5 Equations of Lines and Planes in Space | 44 | 8 | 17 |
| 2.6 Quadric Surfaces | 24 | 27 | 28 |
| 2.7 Cylindrical and Spherical Coordinates | 28 | 17 | 24 |

351 graded items and one self-check (2.1's exercise 41, a proof). The
chapter's review exercises are not on a page; they are the Knowledge
Check's pool.

### The kit the chapter needed

- **Vectors on the grader.** `\langle a,b,c\rangle`, typed `<a,b,c>`, and
  the same vector in $\mathbf{i},\mathbf{j},\mathbf{k}$ are one answer;
  the tokens `component-form` and `unit-vector-form` hold a writing where
  the stem asks for it; a point for a vector is `form`. A sphere is read
  under `circle-standard-form`, a quadric's fractions under
  `conic-standard-form`, a line in space keyed as equations is compared
  as a line (another point, another direction vector, either order),
  `\phi` is `\varphi`, and a label (`\mathbf{v}=`, `a+b=`, `Q(0,2)`,
  each member of a list of points) is stripped. `docs/subjects/math.md`,
  "Vectors" and "A line in space written as equations".
- **Drawings in space.** `kind="space"` (`space-figure.mjs`): a parallel
  projection with axes, points, vectors, boxes, planes, quadrics,
  circles, angles, curves, and surfaces, a hidden-line rule, and flat
  grey tints. Most of the chapter's 159 figures from 2.2 on use it; every earlier
  figure renders byte-identical.
- **Rulings 178 to 196**, each probed on the grader before the wave, now
  in `docs/subjects/calculus.md`.

### What the checks found

- **No wrong key.** Seven independent checkers solved every item; the
  re-checker solved each replaced one; three fresh blind solvers answered
  351 of 351 as keyed. Their 29 flags were alternative writings, each
  graded on the live item: `correct`, or `unit` for a typed degree sign
  where the item asks for a number.
- **Three leaks**, all found by checkers: an author item in 2.4 reused
  exercise 213's vectors (replaced); 2.6's 331 printed 349's equation
  (349 is now named only); 2.5's 267 and 273 answered each other (267
  removed). 2.7's 381 and 393 were removed under rulings 30 and 83. The
  replay gate found one more: 2.3's $(\mathbf{a}\cdot\mathbf{b})\mathbf{c}$
  equals the printed $\mathbf{c},$ so the item now requires component
  form.
- **55 source defects, errata 4879 to 4933**, and 22 suspicions reviewed
  and dismissed; 43 reconciliation decisions. Among them: 2.7's exercise
  419 prints 102.91° for 112.91°; Example 2.64's arctangent lacks its
  $+\pi$; 2.6's last example moves a center from $(1,-2,0)$ to
  $(1,2,0)$; 2.3 calls the scalar projection a magnitude in three places;
  2.4's exercise 239 gives a velocity "by F".
- **Right answers the grader refused**, found by checkers and fixed there
  with tests: a point typed with its letter, a vector with a compound
  label, several scalars on one vector, a zero component under
  `scientific-notation`, and a standard form written over `10^2` — the
  learner was told to write what they had written.
  `conic-standard-form` now takes a whole number squared as a denominator
  whichever way the key writes it; one Precalculus 10.4 fixture row moved
  from `form` to `correct`, and the whole-tree replay (14,441 replayed,
  90 allowlisted, 14,010 refused on form) shows no finished item taking
  its own stem.

### What the parent got wrong

- A script that rewrote the run facts opened the file for writing before
  it failed, and emptied it; the facts were rebuilt from a generator
  (`mkfacts.py`) and are regenerated, never patched.
- The rule that a line's key carries no mode or form met two lints that
  demand them; the lints learned the line key (`isLineKey`) after an
  author reported the conflict.
- A `space` graph choice rendered as a blank grid in the page renderer
  until two authors reported it.
- The half-built squared-denominator rule was accepted at the grader
  agent's word; the re-checker showed it wrong on four items.
- The first full test run failed on three items the answer gate misread
  (a vector's name taken for a variable; `$y=\ldots$` taken for a
  subject) and on the new browser spec's computed paths. `verify-section`
  does not run that gate over a page's re-expression asks the way
  `baseline:update` does.

### Applied

- `check-answer.mjs` and its tests (four rounds), the `fillin` token
  list, `space-figure.mjs` with its engine, renderer, overlap-check, and
  lint support, `calculus-shared.mjs`, `verify-answers.mjs`, the lints
  for vector and line keys — each with a test.
- `tests/vectors-in-space.spec.mjs`: a bracket vector, an
  $\mathbf{i},\mathbf{j},\mathbf{k}$ vector, a $\rho,\varphi$ equation, a
  $\theta$ equation, and a $\pi$ triple typed by keyboard in Chrome.
- Rulings 178 to 196 and the run's lessons and cost in `calculus.md` and
  `run.md`; the source workflow, `AGENTS.md`, and `README.md` name the
  third volume; the upstream audit is regenerated (992 sections).

### Costs

Subagent tokens, each agent's last figure: authors 193k, 265k, 219k, 239k,
311k, 187k, and 223k across three rounds; checkers 326k, 261k, 256k, 278k,
324k, 279k, and 260k; the re-checker 328k; three blind solvers 139k, 149k,
and 169k; the errata Clerk 255k — about 4.66 million. The kit: the rulings
drafter 335k, the grader agent 305k, the engine agent 99k as last shown,
the prep and docs Clerks 50k and 73k; at close-out a docs Clerk 132k and
the browser agent 78k — about 5.7 million before the parent. A usage limit
stopped six agents in the third fix round; each was resumed by message.

### For Derek

1. **`space` figures are tinted in flat greys**, not the art's colours.
   Recommendation: keep; the site's figures are grey throughout. Look at
   2.6's first three surfaces.
2. **2.3, the first ship figure of the work examples**: "15°" sits
   just outside its arc. Recommendation: leave it; inside the arc it
   touches the vector at the source's radii.
3. **After a fraction the learner must press the right-arrow key** before
   a comma or `=` — `(2,pi/3,2)` typed straight through puts the rest in
   the denominator. This is every book's answer field. Recommendation:
   one line in the field's help, as site work, not a sentence on these
   pages.
4. **The chapter's introduction says "In this first chapter"** in
   Chapter 2 (erratum 4879). Recommendation: keep the source's sentence;
   it is the first chapter of the volume's new material.
5. **Volume 2 is still `scaffolded` in the source lock** with 43 of 43
   sections mapped. Recommendation: mark it complete as its own step.
6. **Left as they are on the grader**: a typed unit (`17J`) on a keyed
   number is `incorrect`, not `unit`; direction cosines typed in brackets
   are `invalid`. Neither takes a wrong answer.
7. The push.

### Next

Volume 3, Chapter 3, Vector-Valued Functions (four sections). Errata begin
at 4934; rulings at 197.

## Calculus Volume 2 is `complete`, and the answer field's right-arrow line (December 22, 2026)

Items 3 and 5 of the list above, applied at Derek's request, from commit
2cb5e00e. No section page, key, or rule of the grader changed. Items 4 and
6 stand as recommended: the source's sentence is kept, and the two grader
behaviours are left.

**Volume 2's status.**

- `data/openstax/source-lock.json`: `authoringStatus` is `complete`; the map
  rebuilt, and `npm run source:verify` prints "calculus-volume-2: complete —
  7/7 chapters, 43/43 sections mapped". The upstream audit is regenerated.
- The cover lost its `authoring_status` line and its "This book is being
  written" callout, and gained the "About this edition" attribution
  Volume 1's cover has; the shelf card no longer says "Being written".
  Volume 3's cover and card keep theirs.
- `AGENTS.md`, `README.md`, the source workflow, and `calculus.md` say the
  same; `tools/source/openstax-source.test.mjs` asserts the lock and the map
  complete.

**The field's line.** A math fill-in now shows one line under the field,
"Press the right-arrow key (→) to leave the fraction before typing a comma
or =.", while a fraction's denominator holds a loose comma or equals sign,
and removes it when the field no longer does. It appears as the learner
types, before any Check, in its own polite live region, and it changes no
verdict. The test is `fractionHoldsSeparator()` in
`assets/js/lib/math/fraction-caret.mjs`: a comma inside parentheses or
brackets, inside a braced group, or grouping a numeral's digits (`1,000`)
is not one. It is every book's field, so no page says it (`math.md`,
"Leaving a fraction is the field's line"). Tested on the function (three
tests) and typed key by key into 2.7's `(r,\theta,z)` field in
`tests/vectors-in-space.spec.mjs`. A square root and an exponent hold the
caret the same way and have no line; none was reported.

### Next

Volume 3, Chapter 3, Vector-Valued Functions (four sections). Errata begin
at 4934; rulings at 197.

## Calculus Volume 3, Chapter 3 — Vector-Valued Functions, Sections 3.1 to 3.4 (December 22, 2026)

Derek: "Author the next chapter of calculus, no need for seperate waves and
can run more agents at once if needed." Four sections, one wave, by
`docs/briefs/calculus/run.md`, from commit d9d210e3.

| Section | Fill-ins | Multiple choice | Self-checks | Figures |
|---|---|---|---|---|
| 3.1 Vector-Valued Functions and Space Curves | 18 | 14 | 0 | 3, and 7 graph-choice options |
| 3.2 Calculus of Vector-Valued Functions | 37 | 1 | 1 | 3 |
| 3.3 Arc Length and Curvature | 33 | 2 | 0 | 10 |
| 3.4 Motion in Space | 42 | 1 | 0 | 16 |

148 graded items and one self-check (3.2's exercise 73, a proof). The
chapter's review exercises (202–228) are not on a page; they are the
Knowledge Check's pool. 3.4's project (the banked turn) is on the page,
ungraded.

### The kit the chapter needed

- **One scalar times one vector on the grader.** The source prints its unit
  tangent and normal vectors as `\frac{1}{\sqrt{4t^2+5}}\langle2t,2,1\rangle`,
  and the grader answered `incorrect` to it. Scalars times or over ONE
  bracket vector or ONE parenthesized i, j, k sum are now that vector, in
  key and response; a letter scalar against a number component compares
  by value; under a number's form a bare integer or sign in front stays
  `form`. Sums of vectors stay unread.
- **Three more readings**, each found by the rulings drafter's probes
  before the wave: an odd root in an equation (`y^3=8x` for
  `y=2\sqrt[3]{x}`), the labels `\|\mathbf{v}(t)\|=`, `\text{speed}=`, and
  `a_{\text{N}}=`, and `\ln\frac{\pi}{4}\mathbf{k}` in an i, j, k answer.
- **Subscripts, superscripts, bold, and italic in a figure label**
  (`assets/js/lib/math/label-markup.mjs`). A label wrote a subscript as the
  Unicode character, and Unicode has no subscript N, T, or y: 3.4's author
  drew $a_{\mathbf N}$ as two `texts` entries a pixel offset apart, which
  holds at one font scale only. A label now reads `_{…}`, `^{…}`,
  `\mathbf{…}`, and `\mathit{…}` as `<tspan>`s that scale with the figure,
  with an italic correction before a superscript; `bold` works on graph and
  figure texts and `italic` on figure texts (both keys had been silently
  ignored); the measure, the fit pass, and the overlap check know the
  widths. A lint, `figure-split-subscript`, refuses the two-entry
  subscript. 2,957 finished figures render byte-identical; the one that
  changed on purpose is below.
- **Rulings 197 to 221** in `docs/subjects/calculus.md`: 197–220 drafted
  and probed before the wave (495 cases, kept in the run's scratchpad),
  221 the wave's own.

### What the checks found

- **No wrong key.** Four independent checkers solved all 148 items and
  agreed with every key; the re-checker found nothing wrong or unfaithful
  in what the fix rounds changed; three fresh blind solvers answered 148
  of 148 as keyed. Their ten "also defensible" writings were each graded
  on the live item: nine `correct`, and the zero vector by its name
  (`\mathbf{0}`) `incorrect` — now `correct` against an all-zero vector
  key, with a bare `0` answered `form`.
- **A wrong answer the grader took**, found by 3.2's checker: three
  parametric equations typed without `x=`, `y=`, `z=` were matched in any
  order, so a line with $x$ and $y$ exchanged graded `correct` on 3.2's
  exercise 77 and on nine items of finished Section 2.5. Under an
  unordered key of equations for different letters, a member typed bare is
  now read at its own place in the key's order; labelled members still
  match in any order. The same hole took `3,2` for `x=2,y=3` in every book;
  that is `incorrect` now. The finished books' replay is unchanged
  (14,443 replayed, 90 allowlisted, 14,008 refused on form); with this
  chapter it is 14,696, 90, and 14,136.
- **42 source defects, errata 4934 to 4975**, 18 suspicions reviewed and
  dismissed, 31 reconciliation decisions. Corrected keys: Checkpoint 3.12
  (the printed $\mathbf N(2)$ is $\mathbf N(3.5)$), 3.3's exercise 153 (the
  exponent $3/2$ missing and the numerator wrong), 3.2's exercise 95 (a
  third component with $t-\tfrac2t$ for $t-\tfrac1t$), and 3.4's exercise
  197 (10.94 km/sec printed; the section's constants give 10.93). Among the
  rest: 3.1's table gives $-4\mathbf j+\pi\mathbf k$ for
  $-4\mathbf i+\pi\mathbf k$; 3.2's proof for exercise 73 sets
  $\mathbf v\cdot\mathbf v=k$ for $k^2$; Figure 3.7 draws $\mathbf N$ on
  the convex side of the curve at two points; 3.4's project says the road's
  force is "perpendicular to the ground"; the cycloid above exercise 165 is
  drawn for a circle of radius 2.
- **Figures.** The checkers and the re-checker sent back their figure
  findings before the solve: orientation arrows hidden by tick digits
  on a graph choice, a helix that drew as a wave, a fitted curve that
  hooked at its tips, leaders that stopped short, and labels in the wrong
  type. No item was solved twice.

### A finished page changed

`content/math/calculus-volume-2/06-power-series/04-working-with-taylor-series.md`,
the pendulum figure of the worked example (above no graded item):
$\theta_{\max}$ had been set as "θ = −θ" with a second entry "max" at a
`fontSize` the engine ignored, so "max" printed full size. The two labels
are now `\mathit{θ} = −\mathit{θ}_{max}` and `\mathit{θ} = \mathit{θ}_{max}`,
and the figure's lone θ and $L$ are italic as the art has them. The page
verifies, no item's hash changed, and the widened lint finds no other such
pair in the tree.

### What the parent got wrong

- The first brief to the grader agent said a scalar times a point "stays
  `form`"; it was `incorrect` before and stayed so. The agent said so
  instead of building to the brief.
- 3.1's fix message asked for "one projection for all three options" of
  the helix choice. No one projection shows all three coils as coils; the
  author proved it and drew each on its own shortened axis, which the
  re-checker judged sound.
- `run.md` and rulings 187 and 208 said a line keyed as parametric
  equations carries no `answerMode`. The lint demands `unordered` and the
  pages carry it; the documents are corrected (ruling 221, W5).
- Two pages' footers excused vector names in plain type in figure labels
  after the engine had learned bold; the parent found them by grep, not
  by reading the accounts.
- The rulings drafter and two engine rounds reported a token figure after
  a summary, so the kit's cost below is a floor.

### Applied

- `check-answer.mjs` and its tests (four rounds: 12,930 to 13,279 tests),
  `label-markup.mjs`, `graph-core.mjs`, `figure-svg.mjs`,
  `space-figure.mjs`, `text-metrics.mjs`, the overlap check, and the lints
  — each with tests; `docs/subjects/math.md` says what is read.
- Rulings 197 to 221, the corrections to 187, 188, and 208, and the run's
  lessons and cost in `calculus.md` and `run.md`; the upstream audit is
  regenerated (996 sections); the baselines moved to 14,696 replayed,
  24,210 exercises, and 9,654 confirmed keys.
- The pendulum figure of Volume 2's 6.4, above.
- `tests/vector-valued-functions.spec.mjs`, eight tests in Chrome: a
  scalar typed in front of a bracket vector, a bare `0` for the zero
  vector, the tangent line typed bare in order, bare and swapped, and
  labelled out of order, the word `omega` typed into a vector, `y^3=8x`
  for a cube-root key, and every subscripted label of 3.4's trajectory and
  projectile figures and of the pendulum as one `<text>` with a lowered,
  smaller `<tspan>`, at the default width, at 390 px, and at a device
  scale of 2. The whole browser suite: 247 passed, 2 skipped.
- `solve:compare` now says, on a fill-in the key alone refuses, what the
  live item answers with its `accept` list (3.4's exercise 165 read as a
  disagreement until it was probed); it stays a disagreement to
  adjudicate. Tested.

### Costs

Subagent tokens, each agent's last figure: authors 164k, 149k, 298k, and
about 470k (3.4, across two summaries) in two to six rounds; checkers 342k,
352k, 320k, and 160k; the re-checker 345k; three blind solvers 107k, 86k,
and 98k; the errata Clerk 171k — about 3.06 million. The kit: the grader
agent 230k across four rounds, the engine agent more than 205k across
three, the rulings drafter more than 96k, the prep and docs Clerks 80k and
99k, the browser agent 105k — about 815k, and about 3.9 million before the
parent.

### For Derek

1. **A bare, swapped answer to a system is now `incorrect` in every book**
   (`3,2` for `x=2,y=3`). It passed through the same hole as the swapped
   line. Recommendation: keep; `2,3` and `y=3,x=2` are still taken.
2. **3.1, the helix graph choice (exercise 19)**: each option draws its own
   coil's axis at a shortened scale so that it reads as a coil; the footer
   says so. Recommendation: keep; look at the three options.
3. **Figure 3.7 (3.3)** is drawn with $\mathbf N$ on the concave side at
   all four points, against the art at the two right-hand ones (erratum,
   footer). Recommendation: keep.
4. **Safari.** Subscripts in figure labels are `<tspan>`s with a baseline
   shift, tested in Chrome only. Look at 3.4's trajectory figure
   ($\mathbf a_t,$ $\mathbf a_N$) and the projectile figure in Safari.
5. **Precalculus 3.2's fence figure** carries a `fontSize` the engine
   ignores on that figure kind. Recommendation: remove the dead key as its
   own small step (no rendering change); it is another book's page.
6. The push.

### Next

Volume 3, Chapter 4, Differentiation of Functions of Several Variables
(eight sections: more than five, so two waves unless Derek says
otherwise). Errata begin at 4976; rulings at 222. `kc-run.md` names the
halves of Volumes 1 and 2 only; Volume 3's split (seven chapters) is
Derek's to name before its first Knowledge Check — Chapters 1–4 and 5–7
would follow Volume 2.

## Calculus Volume 3, Chapter 4 — Differentiation of Functions of Several Variables, Sections 4.1 to 4.8 (December 22, 2026)

Derek: "Author the next 2 chapters of calc 3, one at a time." This is the
first of the two. Eight sections, so two waves by
`docs/briefs/calculus/run.md` (4.1–4.4 through the solve, then 4.5–4.8 with
its lessons), from commit 4fbdd6e0.

| Section | Fill-ins | Multiple choice | Self-checks | Figures |
|---|---|---|---|---|
| 4.1 Functions of Several Variables | 24 | 10 | 0 | 16, and 8 graph-choice options |
| 4.2 Limits and Continuity | 21 | 17 | 1 | 8 |
| 4.3 Partial Derivatives | 46 | 3 | 0 | 7 |
| 4.4 Tangent Planes and Linear Approximations | 35 | 1 | 1 | 8 |
| 4.5 The Chain Rule | 32 | 2 | 0 | 6 |
| 4.6 Directional Derivatives and the Gradient | 43 | 0 | 0 | 7 |
| 4.7 Maxima/Minima Problems | 33 | 13 | 0 | 14 |
| 4.8 Lagrange Multipliers | 39 | 0 | 0 | 3 |

319 graded items (34, 38, 49, 36, 34, 43, 46, 39), two self-checks (4.2's
Checkpoint 4.10 and 4.4's exercise 193), and 69 figures. The chapter's
review exercises (394–420) are not on a page; they are the Knowledge
Check's pool. 4.3's project (Lord Kelvin and the age of Earth) is on the
page, ungraded.

### The kit the chapter needed

- **Partial derivatives and differentials on the grader.** The rulings
  drafter's 1,135 probe cases found 37 wrong verdicts in seven kinds before
  the wave, and all seven were closed. The source's own way to write an
  answer was refused: `\frac{\partial f}{\partial x}=…`, `f_x(2,-2)=…`,
  `dz=…`, and `D_uf=…` are now labels, dropped before the value; a standing
  `\frac{\partial}{\partial x}(…)` is `form`; `\sin\frac{x}{3}e^y` is
  $\sin(\frac x3)e^y$; level curves left behind a logarithm or an exponent
  are `form`. One gap took wrong answers: against a key of two
  differentials, `2xydx+x^{2}dy`, the grader accepted `3xydx`. $dx$ and $dy$
  are independent now.
- **Three later grader rounds**, from the checkers, the re-checkers, and the
  authors: a relative error as a label (`\frac{dV}{V}=13\%`,
  `f(4.1,0.9)\approx`, a bare `\approx`); the ohm and compound rates
  (`12\text{ in}^2/\text{min}`) as `unit`; `\langle u,v\rangle=` before a
  vector; and in the fourth, the unit rule for a key that holds $\pi$ (a
  right `4\pi\text{ cm}^3` had been told to "evaluate it"), `dS/dt=` with a
  flat slash, and a list of three constants or more typed inside one pair of
  parentheses (a list of two is `form`, with a message).
- **A fifth grader round, for typed input.** `readKeyboard()` cleans what the
  answer field emits before anything is graded: `\differentialD` for a typed
  `d`, `f_{\times}` for `f_xx`, `\ge` after a bracket label, `\min`, `\sec`,
  and `\in` where they are units, `\operatorname{\mathrm{cm}}` and its kin,
  `inf` and `U` in intervals. `assets/js/lib/math/keyboard-writings.json`
  holds 286 keystroke strings with the LaTeX the field emits for each, and a
  test beside it grades them without a browser. The field itself gained nine
  shortcuts in `fill-in.js`: `sint`, `sintheta`, `arcsint`, and `arcsintheta`
  had come out with an integral sign, and `sinn`, `arcsinn`, `tann`,
  `arctann`, and `lnn` with an intersection sign.
- **Three leaks of state between gradings**, found because this chapter's
  pages made `baseline:update` refuse. (1) The verifier shares one engine
  across pages: 4.1's `V(x,y)=\pi x^2y` declared $V$ a function, and two
  "solve $V=LWH$" items in Elementary and Intermediate Algebra went from pass
  to skip (3,218 verified fell to 3,216). `verify-answers.mjs` now gives each
  item its own scope; graded forward and reversed over `content/math`, 14
  verdicts differed before and none after. (2) The grader recorded its "fresh
  page" state at the first grading, not at load. (3) One reached learners: see
  "Finished pages". Every library definition and inferred type is now restored
  around each grading; 60,734 printed writings graded forward and reversed
  give no difference.
- **The figure engine, five rounds.** The outline and mesh of a steep or
  folded surface broke into crumbs, because a stroke was hidden by the
  facets it lies on; a facet's hit is now confirmed on the formulas.
  `samples: [160, 160]`, the documented maximum, crashed. A label reads
  `\frac{a}{b}` as a stacked fraction (4.5's four tree diagrams). A false
  outline stroke at an undefined point, streaks where a tangent plane
  touches its surface, a polygon that hid its own edges, an exponent that
  touched an italic letter, and ungrouped `space` ticks of 1,000 or more are
  fixed. 310 figure tests.
- **Two lints.** The consecutive-questions rule reads a shared stem that
  ends inside math, so Checkpoint 4.36 keeps the source's words.
  `displayLaterKey`, new and an error on every shelf, refuses an
  `answerDisplay` that prints a later fill-in's key; it has no hit in 1,259
  files.
- **The body font.** Inter 4.1 has no `∇` (U+2207), which 4.6's figure labels
  print; it is on the coverage test's `FALLS_THROUGH` list with its reason.
- **Rulings 222 to 251** in `docs/subjects/calculus.md`, drafted and probed
  before the wave and written there as the two waves amended them.

### What the checks found

- **Eight independent checkers**, before the solve. 4.1: two graph choices
  (41 and 43) keyed one option late, because `answerIndex` counts from 0 and
  the author had counted from 1; the ledger had them right. 4.7: an
  `answerDisplay` that printed the next fill-in's key (Checkpoint 4.36). 4.8:
  exercise 393's key, below. 4.5: a step of the source's proof that is false
  for $t<t_0,$ kept as printed with a Source note. Every other key agreed.
- **Two re-checkers.** The first found every key right and one fault in the
  grader (`\frac{dV}{V}=13\%` refused on 4.4's 201 and 205), and that 4.1's
  art of $x^2\sin y$ has its letters $x$ and $y$ interchanged, where the
  footer had blamed left-handed axes. The second passed 4.5 and 4.6 clean and
  found that 4.8's 381 refused its three dimensions typed in parentheses.
- **The blind solve: 319 of 319 agree** (eight fresh solvers, one a page).
  The flags were the same value in another writing, each probed on the live
  item, but two. 4.4's exercise 197, the aluminum can, could be read as
  leaving out one end, which gives 14 against the keyed 16: the stem now says
  the aluminum is 0.04 cm thick "on the side, the top, and the bottom", and a
  second fresh solver answered 16. On 4.7's $9-x^4y^4$ at the origin the
  solver's other answer was `none of these`, because $D=0$; the point is a
  maximum by the definition, and the key stands.
- **The browser found what no probe could.** The chapter's browser spec,
  `tests/differentiation-of-several-variables.spec.mjs`, types its answers
  into the real field. It failed 2 of 14 tests on its first run: typed
  differentials, and a typed `in^2/min`. Every shape had been probed, but a
  probe feeds the grader LaTeX that the keyboard never produces. MathLive
  turns `dx` into `\differentialD x` and `min` into `\min`, and a plainly
  typed `12cm^3` came out `incorrect`, not `unit`. The fifth grader round
  closed them, and the spec passes 14 of 14. From now on every new answer
  shape is typed before the wave (`run.md` §1 step 3).
- **90 source defects, errata 4976 to 5065**: 9 in 4.1, 10 in 4.2, 14 in 4.3,
  13 in 4.4, 11 in 4.5, 13 in 4.6, 11 in 4.7, and 9 in 4.8. 80 reconciliation
  decisions and one `DISCLOSED_DEVIATIONS` line (4.4's exercise 193, whose
  model answer gains a sentence). Corrected keys: 4.2's 105b and c (radius
  $9-c$ for $\sqrt{9-c^2}$), 4.3's 151 (a minus sign), 4.4's 169 (a second
  tangent vector that is not tangent), and 4.5's 247 (two term signs). Among
  the rest: 4.7's 319 and 325 call $(0,0)$ the only critical point where
  every point of both axes is one; a critical value and an endpoint are
  blank in 4.7's worked examples; 4.7's rectangle figure labels as local minimums two points
  that are only the lowest of their edges; 4.8 says the golf-ball profit has
  no maximum without a constraint, and the example before it finds 648.

### Finished pages

- No finished page was edited. Six figures of Volume 3's 2.6, Quadric
  Surfaces (#4, #5, #23, #24, #28, #29, counted from 0), render differently
  after the engine's first round: strokes only, the same or cleaner. The
  parent viewed them before and after and accepted them. The other 2,953
  finished figures are identical, and no later round changed one outside this
  chapter.
- **Printed writings regraded, old grader against new.** Through the second
  round 19 changed verdict, every one from `incorrect`: 5 to `correct` (the
  labels `\Delta y=` and `dy=` in Volume 1's 4.2), 6 to `form`, 3 to `unit`,
  and 5 to `invalid`. Through the third and fourth together, 58,366 writings
  on 11,687 finished fill-ins were graded and 154 changed: `form` to `unit`
  117, `incorrect` to `unit` 27, `form` to `incorrect` 6 (five wrong values
  with a unit, and one flake, below), `form` to `correct` 2, `incorrect` to
  `correct` 1, and `incorrect` to `invalid` 1. The fifth round changed none.
  The replay outside this chapter is unchanged: 14,696 replayed, 90
  allowlisted, 14,136 refused on form.
- **Typed input.** On Volume 1's 4.2 the key typed as printed,
  `(cosx-xsinx)dx`, was `invalid`; it is `correct` now. The fix is in the
  grader, so every book has it.
- **A session a learner could spoil.** Grading `\sum m_iy_i,` against a point
  key (Volume 1's 6.6) corrupted the engine's own addition for the rest of
  the session; after it `28x-(-12x)` against `40x` graded `incorrect` about 60%
  of the time, which was the flake above. Typing `A^{-1}` left `A` typed as a
  number, so that `\det(A)=…` became `invalid` (Precalculus 9.8). Both are
  fixed with the third leak.

### What the parent got wrong

1. **4.8's exercise 393.** The rulings drafter "corrected" the source's 3365
   to 3366 and the parent accepted it into the run facts. The exact maximum
   on the budget is 3365.87, and the most a budget allows rounds down, a rule
   `math.md` already held. The checker showed that the source is right, and
   the page was fixed before the solve. The run facts kept the stale 3366
   until the errata Clerk found it.
2. **Ruling 227** as first written had 4.1's exercise 49 ask the stem's own
   expression, against ruling 33. The item was dropped and the ruling
   amended.
3. **Ruling 222** said a domain inequality carries no form;
   `verify-section` demands one on four of them. Amended before wave 2.
4. **4.7's exercise 357.** The parent passed on the author's claim of a
   grader gap without recomputing it. The "unworked" expression was a
   different value, so `incorrect` was right; the grader agent and the
   checker both caught it. The true unworked line graded `correct` under
   `no-like-terms`, so the item takes `single-fraction`.
5. **Probing is not typing.** The parent probed every new shape before the
   wave, as the recipe says, and none of the probes could see what the
   keyboard emits. The recipe was wrong with it, and is corrected.

### Applied

- `check-answer.mjs` (five rounds, and the state restored around each
  grading), the field's shortcuts in `fill-in.js`, `verify-answers.mjs`,
  `label-markup.mjs`, `figure-svg.mjs`, `graph-core.mjs`,
  `space-figure.mjs`, `text-metrics.mjs`, and the two lints, each with
  tests; `math.md` and `authoring-playbook.md` §3 say what is read.
- Rulings 222 to 251 and the figure rules in `calculus.md`. `math.md`'s
  paragraph on exponents in a figure no longer says that a label cannot set
  a fraction.
- The briefs: an author reads each `answerIndex` and `answerDisplay` back,
  reports an engine fault and never draws around it, says which PDF pages it
  opened, and renders under a Chrome profile of its own; a checker says what
  it did not read; both name each key shape whose keystrokes are not in the
  keyboard fixture, and `run.md` has the parent type them before the wave;
  `run.md` also lets the solve start page by page.
- The baselines: 15,197 replayed (90 allowlisted, 14,603 refused on form),
  24,531 exercises, 9,664 confirmed keys; 3,218 verified and 6,232 covered
  are unchanged. The run's probe file holds 1,609 cases, none failing. The
  upstream audit is regenerated (1,004 sections).
- `npm test`: 16,374 tests, 16,371 pass, 0 fail, 3 todo. The build is clean
  and its audit counts 8,831 of 20,000 files, 840.0 MiB.
- The whole browser suite: 263 tests, 261 passed, 0 failed, 2 skipped (legacy
  pasted figures). The chapter's 14 include its figures at the default width
  and at 390 px, at device scales 1 and 2: the 57 stacked fractions of the
  tree diagrams are whole, exponents clear their letters, ticks are grouped,
  and nothing leaves a viewBox.
- 4.8's sentence on the Cobb-Douglas function of three variables, which the
  source calls the one "in the previous example" and no example has: it is
  given as an example of its own, with a Source note (erratum 5061,
  rewritten; found by the blind solver's page note, no item touched).

### Costs

Subagent tokens, each agent's last figure: authors 300k, 204k, 153k, 246k,
190k, 255k, 201k, and 153k in two to four rounds; checkers 93k, 361k, 143k,
287k, 151k, 111k, 107k, and 365k; two re-checkers 300k and 262k; eight blind
solvers 81k, 76k, 89k, 82k, 87k, 89k, 89k, and 75k, and a second on one item
68k; the errata Clerk 212k — about 4.83 million. The kit: the rulings drafter
300k, the engine agent 358k, the grader agent about 457k across five rounds
(313k, then 144k after its context was reset), the lint agent 102k, the
second tools agent (the state leaks) 159k, the browser agent 186k, the prep
Clerk 89k — about 1.65 million. The close-out Clerk 72k and the documents
agent 292k (its last message not counted). About 6.85 million before the
parent.

### For Derek

1. **The push.** The chapter is committed on `main` and not pushed; a push
   deploys. Recommendation: look at the pages named below, then say push.
2. **4.1, "Example: Finding Vertical Traces", the surface
   $f(x,y)=\sin(e^x)\cos(\ln y)$**: its mesh lines are unevenly spaced where
   the art's are even. Recommendation: leave it. The surface and its outline
   are right, and an even mesh needs a parametrization that brought stray
   strokes.
3. **4.2, "Example: Limits That Fail to Exist", the surface figure**: the
   heavy fold lines that run into the undefined origin are kept; they are the
   surface's real folds. Recommendation: leave.
4. **Exponents in figure labels.** The finished calculus books write them as
   the character `²` (about 225 label lines), which prints a little smaller
   and lower than the label mark `^{2}`. Both clear their letters now.
   Compare 4.4's "Example: Finding a Tangent Plane" (`²`) with 4.5's
   "Implicit Differentiation" (`^{2}`). Recommendation: leave; converting
   book-wide is a small run of its own, if he wants one look.
5. **4.7, Practice, "Examine critical points and boundary points…", exercise
   353**: the stem keeps the source's sentence "Identify the point on the
   plane." though only the point on the surface is collected.
   Recommendation: leave. It is the source's wording, the stem says exactly
   what to enter, and the blind solver was not misled.
6. **Volume 3's Knowledge Check split** is his to name. Recommendation:
   Chapters 1–4 and 5–7, as the Chapter 3 entry says.
7. **Typed answers in the finished books.** The typed-input defects and the
   spoiled session (above, "Finished pages") reached live books. They are
   fixed in the grader and the field for every book at once, and the fixes
   ship with the next push. Recommendation: nothing to do but know it; to see
   it, type `(cosx-xsinx)dx` in Volume 1's 4.2.

### Next

Volume 3, Chapter 5, Multiple Integration (seven sections, two waves), the
second chapter of Derek's request. Errata begin at 5066; rulings at 252.
Chapter 4 closes the first half of the volume if Derek takes the split
above, and its Knowledge Check would follow (`kc-run.md`).

## Calculus Volume 3, Chapter 5 — Multiple Integration, Sections 5.1 to 5.7 (December 23, 2026)

Derek: "Author the next 2 chapters of calc 3, one at a time." This is the
second of the two. Seven sections, so two waves by
`docs/briefs/calculus/run.md` (5.1–5.4, then 5.5–5.7 with its lessons), from
commit ae7b7ac1.

| Section | Fill-ins | Multiple choice | Figures |
|---|---|---|---|
| 5.1 Double Integrals over Rectangular Regions | 31 | 5 | 14 |
| 5.2 Double Integrals over General Regions | 45 | 3 | 29 |
| 5.3 Double Integrals in Polar Coordinates | 42 | 0 | 22 |
| 5.4 Triple Integrals | 26 | 10 | 16 |
| 5.5 Triple Integrals in Cylindrical and Spherical Coordinates | 30 | 11 | 21 |
| 5.6 Calculating Centers of Mass and Moments of Inertia | 48 | 1 | 13 |
| 5.7 Change of Variables in Multiple Integrals | 32 | 5 | 30 |

289 graded items (36, 48, 42, 36, 41, 49, 37), no self-checks, and 145
figures. The chapter's review exercises (416–442) are not on a page; they are
the Knowledge Check's pool. Every graded item was blind-solved by a fresh
solver, one a page: 289 of 289, no disagreement with a key, five flags
adjudicated after a probe (below).

### The kit the chapter needed

Rulings 252 to 276 were drafted and probed before the first wave (1,398 probe
cases; 220 numerical checks of the corrected keys), and are in
`docs/subjects/calculus.md` as they ended. The shapes that are new: the value
of an integral is one fill-in and an integral is never a key (252); an
integral to set up, reorder, or convert is one multiple choice among complete
integrals, a two by two of two mistakes with only the key having the right
value (253); a region by inequalities is one fill-in a chained inequality
(255); moments, centers, and radii are ordered lists named by their pin
(266–271); Jacobians and transformations (272–276).

The grader (`assets/js/lib/math/check-answer.mjs`), in two rounds:

- An equal bound in any writing inside a chain; each bound of an inequality
  judged by itself under eleven forms. Before this, an inequality was split
  at its signs and read as one sum: `0\le x\le9-r^{2}` was refused under
  `no-like-terms` against itself, and `1\le x\le10-1-r^{2}` passed.
- $\varphi$ is a letter. The engine read it as the golden ratio, a number, so
  every spherical key failed. A bracket after $\theta,$ $\varphi,$ or $\rho$
  ends a function's bare argument.
- Names with their own values: `\bar{x}=`, `(\bar{x},\bar{y})=`, `x_c=`,
  subscripted, Greek, barred and hatted names, and a labelled key typed in
  another order. A list typed with names is put in the order its pin names
  them; the right numbers under swapped names are incorrect.
- `\ln2(2\ln2-1)` is read as the product when the key is that product; a
  right pair in parentheses against a list key is a form message, never
  incorrect (339's own value held parentheses, and the key was not read as a
  list); an inverted Jacobian label is incorrect when the question names the
  other quotient.
- The field's help line also shows for an inequality sign left in a
  denominator. The keyboard fixture went from 286 recorded writings to 488.
- `tools/verify/probe-answer.mjs` takes the item's question as a seventh
  member: a named list is ordered by its pin, and a probe without the
  question cannot see that order.

The figure engine, in seven rounds: crossing curved faces painted on their
formulas, `"opaque":"glass"`, `"turn"`, sectors and polar rectangles, stacked
`_{ij}^{*}` labels, `"samples"` on a sphere, `"light"` on a parametric curve
(5.1's contour map went from 330 KB to 15 KB with every curve within a
quarter of a pixel at scale 2), `"faint"` on a parametric curve,
`"knockout"` on a graph's text label (the map's twelve level numbers stand on
their curves, as the art has them), a hidden edge shared by two faces drawn
once, a box-edge digit set clear of its tick, and an axis digit cleared
sideways. 330 figure tests.

A new lint, `sameIdentityItems`, an error on every shelf: two graded items on
one page with one identity. It uses the ledger's own identity function; the
whole content tree (25,655 exercises) has no case.

### What the checks found

Seven independent checkers agreed with every key: 290 of 290 as the pages
then stood (one fill-in was later dropped). What they and the two re-checkers
found:

- Three answer leaks in the first wave, each of which a rule already forbade:
  a hint that printed the finishing product of Checkpoint 5.2 (b); exercise
  147's printed identity, whose other side was exercise 133's two keys; and
  Checkpoint 5.9's middle interval, which the stem printed and then asked.
  The fill-in was dropped; 147 gives its rectangular integral only.
- Unsimplified bounds graded correct (`\frac{4x}{2}` for $2x$). Ruling 255
  was amended three times and ends as one form, `no-like-terms`, on every
  chain with a variable bound.
- 5.3's two graphed polar rectangles had one stem and one key, and "is given
  above" is not read as pointing at a figure, so the two items had one
  identity: `solve:emit` emitted 41 items for 42. Found by the parent at
  emit, not by a gate; the lint above is the gate. Four more items read a
  picture or an earlier example without stating it: 5.1's map item now binds
  its map, and five of 5.6's items state their triangle's vertices (one of
  them uses a triangle that is never drawn, so binding the drawn one would
  have been wrong — the author caught this).
- 5.6's exercise 339 never said its integral was in cylindrical coordinates,
  and its key depends on it. The blind solver inferred it and said so; the
  stem now states it, with a footer clause and erratum 5177.
- 5.4's midpoint sum is exactly 0.3125 against the key 0.313; the exact value
  was graded incorrect. The item accepts it.
- Figures: a boundary curve 0.43 units out at its top (truncated
  coefficients), a curve with a spurious dip, label variables upright on 17
  figures of one page, axes dashed where the art has them solid, a contour
  label nearer its neighbour's curve than its own (the blind solver saw this
  in the spec; the re-checker had not), and ticks, leaders, and footers on
  every page. Each was fixed by its author and re-read.
- Six of the seven first checkers read the figure rules only in part. The
  re-checkers were told to read them whole and to read every figure of the
  wave, and found faults the first checks had missed. `checker.md` now names
  exactly what a checker reads whole.

Flags from the blind solve, each probed on the page's grader and adjudicated:
5.4's tie (above); 5.3's $r$ bound as $\frac{\sin\theta}{\cos^2\theta}$ and
5.7's disk as a completed square, both the same answer in another writing and
both graded correct; and answers carried to a new identity after a stem's
wording changed (5.1's map item, 5.6's 339 and five vertex statements).

Errata 5066 to 5177 (112), with 87 reconciliation entries. Among them:
exercises 63 and 73 of 5.2 are wrong by the section's own definition of the
two types; Checkpoints 5.29, 5.30, 5.38, and 5.39 and exercise 323 (b) have
wrong keys; two examples of 5.5 swap $\theta$ and $\varphi$ against the
section's convention; the spherical Jacobian of 5.7 has a missing minus sign
and a wrong entry; and more than a dozen pieces of art are drawn wrongly, each
confirmed by measurement. One claimed defect was dismissed against the raw
CNXML (a bar the preview had dropped).

### Finished pages

- 36 finished figures of Volume 3 changed, each by an engine rule and each
  viewed by the parent on a before-and-after sheet: 2.6 #27 (round 1); 2.2
  #7 and #17, 2.6 #5, 4.3 #3 (a hidden edge that two faces each stroked);
  29 box figures in 2.6, 4.1, 4.2, 4.3, 4.4, 4.6, and 4.7 (a tick mark stood
  just before its digit and read as a minus sign); 3.1 #2 and 3.3 #1 (the
  same on an axis: "−24" read as "-−24"). Every other figure of all books is
  identical (3,181 compared at each round).
- Recorded writings on finished pages, old grader against new: 60,734 on
  11,960 fill-ins; two changed, both `\overline{x}=\tfrac25 m` from
  incorrect to a form message (Volume 1 6.6, Volume 2 2.6).
- Replay: 15,703 replayed after the chapter. Outside Chapter 5 it went from
  15,197 / 90 / 14,603 to 15,201 / 90 / 14,599: four printed stem
  inequalities (three in Intermediate Algebra 9.8, one in Precalculus 6.3)
  now pass the form check and are graded; none is accepted.

### What the parent got wrong

- Ruling 260's hint for Checkpoint 5.2 (b) printed the finishing product,
  the key.
- The parent's message had the author of 5.4 draw exercise 213's solution
  art on the page.
- Ruling 265 kept 147's identity in the stem, which printed 133's keys.
- Ruling 255's forms let unsimplified bounds through; three amendments.
- The parent reported "swapped subscripted names grade correct" as a grader
  gap. The page refused them; the probe had not passed the question. Real
  faults beside it were fixed, and the probe tool now takes the question.
- Three lines the parent appended to the kit agent's key list through a
  shell heredoc lost their backslashes; a correction line followed.
- The parent's instruction to bind three of 5.6's items to the drawn
  triangle was wrong for one of them; the author did the right thing instead.

### Applied

- Every checker's and re-checker's finding, on the pages.
- The grader, field, probe-tool, engine, and lint changes above, each with
  tests; `math.md` documents each engine option and the starred-label
  example now shows italic letters with upright parentheses.
- Rulings 252–276 in `calculus.md`; `author.md`, `checker.md`, and `run.md`
  amended (the emit-count check before the solve; a stem that reads a figure
  binds it; a named list is probed with its question; a claimed defect is
  checked in the raw CNXML or the art file; wave 2 starts when wave 1's pages
  are final; an engine fix that reaches finished figures is swept across all
  books with a sheet the parent views).
- `tests/multiple-integration.spec.mjs`, 14 tests typing the chapter's
  shapes in the real field.
- U+2217 (the asterisk of a starred sample point in a figure label) added to
  the font fall-through list.

### Costs

Each agent's last reported figure, subagent tokens: authors about 358k,
341k, 342k, 324k, 325k, 214k, and 366k across four to seven rounds; checkers
269k, 367k, 344k, 253k, 146k, 169k, and 308k; two re-checkers 206k and 188k;
seven blind solvers 101k, 98k, 100k, 98k, 118k, 88k, and 101k; two errata
Clerks 188k and 265k — about 5.68 million. The kit: the prep Clerk 84k, the
rulings drafter 259k, the engine agent 358k across seven rounds, the grader
agent 344k and 150k across two, the lint agent 103k, the browser agent 147k —
about 1.45 million. With the close-out Clerk 97k and the documents agent
356k, about 7.6 million.

### For Derek

1. **The push.** Chapters 4 and 5 are committed on `main` and not pushed
   (with the earlier unpushed commits). Recommendation: look at the pages
   below, then push.
2. **36 finished figures re-set by engine rules.** Recommendation: leave as
   they are now; the sheets are
   `ba-finished.png`, `ticks-finished.png`, and `axis-ba.png` in the run's
   scratch folder, and the plainest example is Volume 3, 3.3's first helix
   (the $z$-axis labels).
3. **Typing traps the field shows but does not prevent**: `ln2/2` is
   $\ln\frac22$; `10e-49/4` puts all of it over the bar; `e^y>=` keeps the
   sign in the exponent and no help line shows. Recommendation: a help line
   for an inequality sign typed inside an exponent, as there is for a
   denominator — site work on the field, so it is yours to schedule.
4. **`ln2(x+1)` typed for $\ln(2(x+1))$ passes against $(x+1)\ln2$** because
   the writing is ambiguous and the grader tries both readings.
   Recommendation: leave it.
5. **5.1's contour map** is fitted to the art's ink, not to a formula (the
   source gives none). Recommendation: leave it; Checkpoint 5.6 on the page.
6. **The landing's cross-reference** for the chapter opener points at 5.5's
   spherical example though its sentence speaks of polar coordinates, as the
   source does. Recommendation: leave it.
7. **The Knowledge Checks.** Recommendation: Chapters 1–4 and 5–7, after
   Chapters 6 and 7 are authored.

### Next

Calculus Volume 3, Chapter 6, Vector Calculus (eight sections, two waves).

## Calculus Volume 3, Chapter 6 — Vector Calculus, Sections 6.1 to 6.8 (December 23, 2026)

Derek: "Monitor the other open session. It's working on chapter 4, then will
author chapter 5. … Once chapter 5 is done, then author chapter 6". Eight
sections, so two waves by `docs/briefs/calculus/run.md` (6.1–6.4, then
6.5–6.8 with fifteen lessons from the first), from commit cf2d694f.
Committed on `main` with this entry; not pushed.

| Section | Fill-ins | Multiple choice | Figures |
|---|---|---|---|
| 6.1 Vector Fields | 14 | 16 | 15 |
| 6.2 Line Integrals | 38 | 4 | 14 |
| 6.3 Conservative Vector Fields | 26 | 17 | 13 |
| 6.4 Green's Theorem | 32 | 2 | 21 |
| 6.5 Divergence and Curl | 28 | 9 | 9 |
| 6.6 Surface Integrals | 37 | 8 | 37 |
| 6.7 Stokes' Theorem | 26 | 0 | 13 |
| 6.8 The Divergence Theorem | 32 | 0 | 10 |

289 graded items (30, 42, 43, 34, 37, 45, 26, 32), no self-checks, and 132
figures, with 16 more drawings as the options of 6.1's four graph choices.
The chapter's review exercises (427–451) are not on a page; they are the
Knowledge Check's pool. Every graded item was blind-solved by a fresh solver,
one a page: 289 of 289, no disagreement with a key, five flags adjudicated,
and one stem reworded after the solve and solved again by another fresh
solver (below).

### The kit the chapter needed

Rulings 277 to 306 were drafted and probed before the first wave (1,328 probe
cases, 126 of them failing as six named grader gaps; 275 checks of the keys
by script), and are in `docs/subjects/calculus.md` as they ended. The shapes
that are new: a vector field is one fill-in in angle brackets with no form
(277, 278); a potential function is keyed with no constant, `+C` accepted
(279); "is it conservative?" is a choice with the potential as its follow-up
(280); the orientation is in the stem wherever a sign rests on it (283); a
field to draw is a graph choice (286); a divergence is a scalar and a curl
always a vector of three components (295–297); a parameterization is pinned to
one (300). Five were amended during the run: 283, 286, 288, 298, and 304.

The grader (`assets/js/lib/math/check-answer.mjs`), in three rounds:

- **A.** A combination of i, j, k over a denominator. `\frac{xi+yj}{3}` was
  incorrect, and so was the source's own answer to 6.1's exercise 23. The
  engine throws on a quotient of a sum whose every term is a letter times 0.
- **B.** A bracketed vector over a sum.
- **C.** The field made a typed `xi` into the Greek letter, so an i, j, k
  answer in $x$ was marked wrong. The field now shows `xi` as typed unless the
  item has a $\xi$, and the grader reads one that arrives anyway. The field's
  part is a new module, `field-settings.mjs`.
- **D.** The labels of a divergence, a curl, and a Laplacian are dropped
  before the key, also over an expression in parentheses
  (`\operatorname{div}(\mathbf{F}\times\mathbf{G})=`).
- **E.** A readable vector typed for a scalar key is `incorrect`; before, the
  learner was told the answer could not be read.
- **F.** `f(x,y,z)=…+C` is read under `plus-constant`.
- A unit after a right vector is `unit`, as after a number. The message now
  reads "That value is right — enter it without the unit."; it had said
  "Right number", which a vector is not.
- The keyboard fixture went from 488 recorded writings to 647.

The replay (`tools/verify/verify-replay.mjs`) no longer calls a message of the
form "That still asks for the …" (an integral, a series, a limit, a
derivative) a tell. It had refused two of 6.8's stems, whose printed integral
was rightly answered with the form message.

The figure engine, in five rounds:

1. `vectorField` in graphs and in space (a new module, `vector-field.mjs`);
   `orientation` heads on segments, polylines, and circles; `areas` with
   `holes` and a boundary in pieces; `"axes": false` on a graph; the seam of a
   Möbius strip no longer drawn as an edge.
2. An unknown key in a graph spec is an error, as it was in a space spec.
3. An italic label slants its variables and not its digits or capital Greek;
   `xTickSides` and `yTickSides` put a tick's number in a corner of its own
   tick, clear of a curve.
4. In an italic label only letters slant: brackets, bars, operators, commas,
   primes, and function names are upright too.
5. An unknown key is an error in `figure` and `numberline` as well, so in
   every kind of figure. The render tool retries a failed Chrome launch and
   reports it, where one failure had ended the run on 6.6.

901 figure and lint tests.

Two lints. The exact-pin lint ("Enter the exact value." on a fraction with no
terminating decimal) read Volume 1 only; it reads Volumes 1 to 3. A new one,
`tools/lint/source-note-form.mjs`, holds a Source note to the documented form,
`*Source note:*`, on a line of its own; it is an error on every shelf except
the three life-sciences books. The lint that refuses a note printing a key now
reads a note in any form, on every book.

### What the checks found

Eight independent checkers agreed with 289 of the 290 keys as the pages then
stood (one zero was later dropped). What they and the two re-checkers found:

- The one wrong key was 6.1's Checkpoint 6.7: the source truncated its third
  component to $-9.93752$ and ruling 288 copied it. It is $-9.93753$ (times
  $10^{-19}$).
- 6.1's exercise 7 was given away by the figure of exercise 33, which draws
  the same field. Exercise 11 replaced it.
- Hints that marked a verdict: in 6.3 the three fields that are not
  conservative carried a remark the others lacked; in 6.5 two hints leaned to
  their keys. A class of verdicts now has one hint pattern.
- Three of 6.2's stems (59, 61, 87) lacked "Enter the exact value."; the lint
  above was not reading the book.
- Right answers refused in 6.6: `|r|` for Checkpoint 6.52 and
  `\sqrt{9-9\cos^2(u)}` for the second component of exercise 277. Both are
  accepted.
- Three of 6.7's seven zeros rested on one reason; exercise 375 was dropped.
  Ruling 304 now lets a checkpoint stand beside one Practice zero of the same
  reason.
- Figures took most of the fixes: tick digits cut by a curve, field arrows
  lying on an axis or a drawn curve or crowding each other (31 pairs under
  10 px in one figure of 6.7), and differences from the art that the footer did
  not disclose. The re-checkers viewed every figure, 63 and 69.
- The errata Clerk listed five corrections in 6.6 with neither a Source note
  nor a footer clause; the footer now names them.

Neither re-checker asked for a change to a question, an option, or a key.

Flags from the blind solve, each adjudicated with no change to the page:

- 6.3, Checkpoint 6.24, "Is the curve simple and closed?": the key is yes. The
  printed range goes round the ellipse three times, so no can be defended; by
  the section's definition some parameterization going round once is enough.
- 6.6, Checkpoint 6.53: a logarithm for $\sinh^{-1}(1)$, graded correct.
- 6.6, Checkpoint 6.57: the unit normal as a scalar times a vector, graded
  correct.
- 6.6, exercise 321, the paper cup: the key 4.57 is the integral of the
  pressure over the cone, and 2.05 is the net vector force. The key is the
  source's and the section's reading.
- 6.8, Checkpoint 6.67: `36\ln(2)` for $9\ln(16)$, graded correct.

The stem that was reworded is 6.7's Checkpoint 6.62. The source's "clockwise
when looking along the positive $y$-axis" has two readings, $\pi$ and $-\pi$.
The stem now says where the viewer stands, a Source note gives the source's
words, and a fresh solver answered $\pi$ with no doubt left (erratum 5362).

Errata 5178 to 5362 (185), with 155 reconciliation entries. Corrected keys,
each recomputed by the parent:

- 6.1: exercise 31, the third component of $\mathbf{c}'(t)$; Checkpoint 6.7
  (above).
- 6.2: exercise 81, $-1.538$ for the stem's $ds$.
- 6.3: exercise 125, not conservative.
- 6.6: Checkpoint 6.50, not a smooth parameterization.
- 6.7: Checkpoint 6.64, the minus sign of Faraday's law; exercise 371,
  $16\sqrt{3}\pi$ for $48\pi$.
- 6.8: Checkpoint 6.68, $10^{8}$ for $10^{9}$.

Corrected in the body, each with a Source note: 6.6's heat flow is $-1650\pi$,
not $-110\pi$, because the source changes the limits of the side from 1 and 4
to 0 and 1 in the middle of the calculation. In 6.8, the divergence must be
continuous, and not only the field; $S$ encloses a solid, not a surface; Gauss'
law needs its division by $\varepsilon_0$; and "any smooth surface" is any
closed one. The errata Clerk dismissed one claimed defect against the raw CNXML
(a velocity field that the source does set in bold).

### Finished pages

- **262 Source notes on 81 math pages** put in the documented form: Calculus
  Volume 1 41, Volume 2 159, Volume 3 Chapters 1 to 4 50, Precalculus 11,
  Intermediate Algebra 1. The identities of the 2,929 graded items on those
  pages are the same before and after.
- Eight of those notes moved to stand after their figure's or table's caption:
  Volume 1 3.8 and 6.9; Volume 2 2.9; Volume 3 2.1, 2.3, 2.6, 3.1, and 3.4.
  Four had a position word reworded ("in this paragraph").
- Volume 1 4.6: the note beside a limit item printed its key, $\sqrt{3}$. It
  was reworded, and the parent read it before and after.
- Precalculus 8.8 and 9.7: a note inside a line of prose was made its own
  paragraph (23 and 12 identities unchanged).
- Three self-check records carried: Volume 1 1.3, and two in Volume 2 6.1. The
  sweep changed the emphasis marks of a note inside the model answer, which is
  in the identity. The parent read the three differences and carried the
  records with a re-read note.
- Precalculus 3.2: a `fontSize` key that the engine ignored was
  deleted (the drawing is identical to the byte, 28 identities unchanged).
- **216 finished figures re-set by the italic-label rule.** Round 3 changed
  115 of 3,260 figures (Volume 1 23, Volume 2 28, Volume 3 59, Precalculus 5)
  and round 4 changed 198 (38, 26, 51, 83). The two sets share 81, and 16 of
  the 232 in their union are this chapter's own, so the finished ones are
  Volume 1 45, Volume 2 34, Volume 3 54, and Precalculus 83. Nothing moved in
  round 3. Three figures moved in round 4, by at most 1.2 px: Volume 1 4.9 #5,
  Precalculus 1.3 #4, and Volume 3 4.2 #2. Rounds 1, 2, and 5 changed none.
- The before-and-after sheets are under
  `/private/tmp/claude-501/s/852084807194/scratchpad/v3ch06/engine/r3/` (10)
  and `/private/tmp/claude-501/s/852084807194/scratchpad/v3ch06/engine/r4/`
  (17), each folder with a `changed.md` that lists every figure by page, line,
  and sheet. The parent viewed round 3's sheets 1 and 4 and round 4's sheet 12.
- Recorded writings on finished pages, old grader against new: 63,326 on
  12,214 fill-ins; 56 changed, all from invalid to incorrect (48 in Volume 3
  Chapters 2 to 4, 8 in Precalculus 8.8). They are vectors typed for a scalar.
- Replay outside Chapter 6: 15,703 replayed, none accepted. With the chapter it
  is 16,064.

### What the parent got wrong

- Ruling 288 copied the source's truncated component. The parent recomputed
  the seven keys it was correcting, and not the one it was copying. A rounded
  key the source prints is now recomputed to one place more than it is asked
  to (`author.md`).
- The exact-pin lint's scope was not checked when the book started, so it was
  silent on Volume 3 for four chapters. `run.md` §1 now has each gate's scope
  checked at a book's start.
- A lint was built on the re-checker's finding about the form of a Source note
  before the convention was adjudicated, and 526 notes on finished pages stood
  in other forms. `run.md` §3 now puts the ruling before the tool.
- The run facts the checkers were told to read first print the ruled keys.
  `checker.md` has a new section, "Solve before you read the keys", and
  `run.md` §3 says the same to the parent.
- The brief of the note sweep asked for graded identities only, and
  `solve:emit` does not emit self-checks. "0 moved" was reported, and three
  self-check identities had moved. The answer-ledger gate caught it:
  `baseline:update` refused. `run.md`, in this chapter's cost paragraph, now
  says that a sweep compares self-checks too.
- Engine sheets were accepted after being viewed in part: 2 of round 3's 10,
  1 of round 4's 17, and `plane.png` and `space.png` of round 1's three. The
  run's notes record no viewing of the rest. `run.md` §2 asks for the sheets
  to be viewed; nothing enforces it.
- A wakeup loop was left firing after it had no more to wait for. No rule
  prevents it; stopping it is on this run's close-out list.

### Applied

- Every checker's and re-checker's finding, on the pages, or ruled on.
- The grader, field, replay, engine, render-tool, and lint changes above, each
  with tests; `math.md` documents the engine options and the unit rule.
- Rulings 277–306 in `calculus.md`, with its "Figures" and "Gates" sections
  brought up to date; `author.md`, `checker.md`, and `run.md` amended (six
  lessons for the parent); the authoring playbook's rule on a note's own line.
- `tests/vector-calculus.spec.mjs`, 19 tests typing the chapter's shapes in
  the real field.
- 6.6's page was over the build budget (2,121,165 bytes against 2.00 MiB, and
  55,073 elements against 55,000). The parent first had its body figures
  trimmed (`samples` lowered on four, 248,628 bytes off their drawings, no
  identity moved), which changed nothing: a figure is 52 KiB of the built
  page as its spec, and the page's 1,092 math expressions are 1.90 MiB of it.
  The budget was then raised in `tools/build/audit-build.mjs`, with the
  measurement, to 2.5 MiB and 66,000 elements, as the file's own rule and
  the December 14 raise for Volume 1's 4.6 have it. The parent measured after
  asking for the trim, and should have measured first.
- The gates: `npm test` 16,447 tests, none failing, before that trim and again after the budget change; `check:build` passes; the full
  browser suite 295 passed, 2 skipped, none failing. The baselines moved to 25,109 exercises and
  9,679 confirmed source keys; the source map has 1,019 sections.
- `corpus:words` reports the reading lists of a Calculus author and checker at
  about four times their recorded size (73,051 and 72,294 words). No count is
  a limit; the consolidation belongs to the block's end.

### Costs

Each agent's figure as written to the run's notes, subagent tokens: authors
267k, 570k, 421k, 274k, 290k, 314k, 242k, and 547k across three to four rounds;
checkers 158k, 225k, 132k, 152k, 184k, 216k, 169k, and 229k; two re-checkers
186k and 287k; eight blind solvers 86k, 100k, 102k, 101k, 82k, 132k, 104k, and
91k, and a ninth on the one reworded item 83k; two errata Clerks 261k and 310k
— about 6.32 million. The kit: the prep Clerk 84k, the rulings drafter 281k,
the engine agent 643k across five rounds, the grader agent 332k across three,
the lint agent 130k across two, the Source-note sweep 95k, the browser agent
190k — about 1.76 million. With the close-out Clerk 130k and the documents
agent 179k, about 8.38 million. Not in it: 6.6's trim, the writer of this
entry, and the parent, whose own tokens are not known.

### For Derek

1. **The push.** Chapters 4, 5, and 6 are committed on `main` and wait for
   him. Recommendation: look at the pages, then push the three together.
2. **Two Anatomy and Physiology notes print a key**: 22.4 (line 205) and 22.5
   (line 233), each under its item. They are another shelf's pages, so nothing
   was changed; the lint lets them by, by name. Recommendation: reword the two
   now.
3. **587 life-sciences notes are not in the documented form**: 264 that start
   a line and 323 inside a line of prose (Anatomy and Physiology, Biology,
   Microbiology). Recommendation: sweep the shelf in its own re-review, and
   end the lint's exemption there.
4. **The re-set figures** (115 and 198, above). Recommendation: leave them as
   they are now. Three sheets are worth opening, all in
   `/private/tmp/claude-501/s/852084807194/scratchpad/v3ch06/engine/r4/`:
   `sheet-12.png` (Precalculus axis labels), `sheet-3.png` (Volume 1), and
   `sheet-6.png` (Volume 3). Each holds one of the three figures that moved.
5. **Two adjudications that are judgement**: 6.3, Checkpoint 6.24 (yes), and
   6.6, exercise 321, the paper cup (4.57). Recommendation: leave both.
6. **6.4, exercise 173**: the stem keeps the source's "piecewise, smooth",
   which 6.6 and 6.8 write without the comma. Recommendation: leave it; the
   stem is the source's, and it is solved.
7. **A nonzero number typed where a vector is asked** gets a plain "Not
   quite". Recommendation: a grader message about the form, in the next
   chapter's kit.
8. **Content kept under a root.** `8sqrt3/5` typed straight through puts the 5
   under the root, and no help line shows. The hints of the items it reaches
   say to press the right-arrow key. Recommendation: a help line under the
   field, as there is for a denominator. It is site work on the field, so it
   is his to schedule.
9. **The Knowledge Checks.** `kc-run.md` says "A volume takes one check per
   half of the book (Volume 1: chapters 1–3 and 4–6; Volume 2: chapters 1–4
   and 5–7), authored after the last chapter of the half." It does not name
   Volume 3's halves. Recommendation: Chapters 1–4 and 5–7, as in Volume 2.
10. **The per-page build budget was raised** for 6.6 (2.02 MiB, 55,073
    elements; now 2.5 MiB and 66,000). On December 14 he chose a raise over
    trimming a page, and this page has nothing to trim but mathematics.
    Recommendation: keep the raise; if the page should be lighter, the lever
    is how the site renders mathematics, not this section.

### Next

Calculus Volume 3, Chapter 7, Second-Order Differential Equations, the last of
the book; then the two Knowledge Checks (`kc-run.md`). Errata begin at 5363;
rulings at 307.

## The answer field's line for an exponent (December 23, 2026)

Asked for by Derek. After `e^y` the field keeps the caret raised, so `e^y<=x`
typed straight through is `e^{y\le x}`, and no line said so. While an exponent
holds a loose comma, equals sign, or inequality sign the fill-in now shows
"Press the right-arrow key (→) to leave the exponent before typing a comma, =,
or an inequality sign." under the field, as it does for a denominator
(`assets/js/lib/math/fraction-caret.mjs`, `typingHelp`). The upper limit of an
integral or a sum is not read as an exponent, a one-digit exponent leaves by
itself, and a fraction's line comes first when both hold. No fill-in key or
accepted form has one of the three signs loose in an exponent. Typed in
Chrome in `tests/vectors-in-space.spec.mjs`.

Not done, and still open from the same list: `ln2/2` read as `ln(2/2)`,
`10e-49/4` set whole over the bar, and content kept under a root
(Chapter 6's item 8).

Items 2 and 3 of Chapter 6's "For Derek" list are closed: the two Anatomy and
Physiology notes are reworded and the life-sciences notes are swept
(`docs/history/anatomy-physiology.md`, the same date). The Source-note lint has
no exempt book, and the math shelf's two notes that say "part c." no longer
trip the run-machinery lint, which now reads the documented form.

## The answer field's line for a subscript, and a subscript key (December 23, 2026)

Asked for by the Chapter 7 run of Calculus Volume 3, whose answers hold `c_1`
and `c_2`. After `c_1` the field keeps the caret lowered, so
`c_1e^5x+c_2e^-2x` typed straight through is `c_{1e^5x+c_{2e^{-2x}}}` and
`c_1+c_2x` is `c_{1+c_{2x}}`, and no line said so. While a subscript holds
more than an index the fill-in now shows "Press the right-arrow key (→) to
leave the subscript before typing the rest of the term." under the field
(`assets/js/lib/math/fraction-caret.mjs`, `subscriptHoldsMore`). More than an
index is: an exponent or a subscript of its own; an equals sign or an
inequality sign; a function with anything beside it, a fraction, or a root; a
digit with a letter other than i, j, k, m, n, a Greek letter, or a parenthesis
after it; a parenthesis that closes one opened outside; a sign of arithmetic
after a number alone or among anything but digits and those five letters. So
`a_{n+1}`, `a_{n-1}`, `a_{2n}`, `a_{1,2}`, `f_{xy}`, `r_{\min}`, `m_{\tan}`,
and `K_{\text{sp}}` bring up nothing; the base of a logarithm is not read; the
limits of an integral, a sum, or a limit and the value under an evaluation bar
are no subscripts. Of 34,705 keys, accepted forms, and displayed answers on
1,281 pages, none brings the line up; finished keys do hold `n+1`, `n+2`,
`n-1`, a fraction as the base of a logarithm, and `\tan` as a label, which is
where the rule was drawn. The subscript's line comes before the fraction's and
the exponent's. Typed in Chrome in `tests/vectors-in-space.spec.mjs`. What the
field emits for the chapter's answers, keystroke by keystroke: an exponent
typed with `^` takes one digit and leaves, so `e^{5x}` is typed `e^(5x)`
(`c_1→e^(5x)→+c_2→e^(-2x)` is
`c_1e^{\left(5x\right)}+c_2e^{\left(-2x\right)}`), and a space leaves a
subscript as the arrow does.

The on-screen keyboard had no key for a subscript — MathLive keeps it behind
Shift on the exponent key and in the long press of x — so a touch device could
not enter those answers. The first layout is now the site's
(`assets/js/lib/math/keyboard-layout.mjs`): MathLive's numeric layout with a
subscript key under the exponent key, where ∀ was, named "subscript". Its e
key writes the letter `e`: on MathLive's `\exponentialE` the exponent key
raised nothing, and what was tapped next stood on the line. A unit test reads
the installed MathLive's layout and fails when the copy differs in anything
but those two keys. On the keyboard alone, at 390 pixels wide
(`tests/on-screen-keyboard.spec.mjs`): c, subscript, 1, the arrow is `c_1`;
`c_1e^{\left(5x\right)}+c_2e^{\left(-2x\right)}` with the parentheses and
`c_1e^{5x}+c_2e^{-2x}` without, since the box the exponent key opens keeps
every key until the arrow; the line for a subscript comes and goes there as
with hardware keys; the rows end where they did and no key is narrower.

Not done: the exponent key and the other keys MathLive names by their LaTeX
still have that for an accessible name, and the long-press variants were not
read.

### Added the same day: a parenthesis after a decimal, and the limits of a sum

Typing Chapter 7 in Chrome found two more faults of the field, mended the
same day in `assets/js/lib/math/field-mending.mjs`.

A parenthesis after a decimal. MathLive keeps `(` a bare character where it
sees digits and a decimal point before it — its writing of a repeating
decimal, `0.1(3)` — and looks one place too far left, so `0.5cos(`, `0.5x(`
and `2.5(` got the bare character; and it will not pair a `)` with a bare `(`
when digits and one more thing stand between them (`(8t)`). Together,
`(0.5cos(8t)+1)` was `\left(0.5\cos\left(8t)+1\right)\right)`, `invalid`,
and Section 7.3's exercise 101 could not be typed as its key is printed. The
cause is inside MathLive (`insertSmartFence`), which is not patched: the field
takes the bare `(` back as MathLive writes it and puts the pair in its place,
the caret inside, as after an integer. It acts at the first caret move after
MathLive announces the character, because MathLive's `input` event lags a
fast typist. Of the 804 recorded keyboard writings, 798 emit what they
recorded; the six that moved are the ones meant to: `0.1cos(14t)`,
`0.15cos(14t)`, and `0.051e^(-6t)→cos(8t)+0.03825e^(-6t)→sin(8t)-0.05cos(10t)`
(the parenthesis now a pair, each still `correct`);
`e^(-6t)→(0.051cos(8t)+0.03825sin(8t))-1/20→cos(10t)` (`invalid` to
`correct`); and the two below. The recorder mends its field as `fill-in.js`
does (`FillInElement.mendField`).

The limits of a sum. `sum` opens `\sum_{▢}^{▢}` with the caret in the upper
limit, and the arrow goes upper, lower, out, so a sum typed as it is read,
`sum_n=0→^infty→`, lowered a subscript inside the upper limit, and the line
for a subscript then told the learner to leave a subscript. Now: `_` in the
empty upper limit goes to the lower limit; `^` in the lower limit, or just
after the sign, goes to the upper limit while it is empty; the right arrow at
the end of the upper limit leaves the sign when the lower one is filled
(`int` and `prod` the same). `sum_n=0→^infty→(-1)^n→/n!→x^(2n)` went from
`form` to `correct` and `int_0→^2pi→4dtheta` now emits `\int_0^{2\pi}4d\theta`
(`form` as before: its key is the value). The field's own order,
`suminfty→n=0→`, is untouched. While a sum's lower limit is empty and the
caret is in its upper limit the fill-in shows "Type the sum’s upper limit,
then press the right-arrow key (→) to move to the lower limit." — the fourth
line of `typingHelp`, first in precedence — and the line for a subscript no
longer reads a subscript on nothing or under a capital sigma. These three keys
read MathLive's model, which is not public; every read is guarded and falls
back to MathLive's own handling. On the on-screen keyboard the sum with its
limits is the long press of `+`, filled with the keyboard's arrow, upper limit
first, and the line comes and goes there too; Shift and `+` is a bare `\sum`
that takes no limits, which was left as it is. Unit tests in
`field-mending.test.mjs` and `fraction-caret.test.mjs`; typed in Chrome in
`tests/field-typing.spec.mjs`.

Not done: an exponent typed with `^` still takes one digit.

## Calculus Volume 3, Chapter 7 — Second-Order Differential Equations, Sections 7.1 to 7.4 (December 23, 2026)

Derek: "Let's author the next chapter of calc 3". The last chapter of the
book: four sections, one wave by `docs/briefs/calculus/run.md`, from commit
c9e6678a. Committed on `main` with this entry; not pushed.

| Section | Fill-ins | Multiple choice | Figures |
|---|---|---|---|
| 7.1 Second-Order Linear Equations | 29 | 12 | 2 |
| 7.2 Nonhomogeneous Linear Equations | 24 | 3 | 0 |
| 7.3 Applications | 28 | 3 | 13 |
| 7.4 Series Solutions of Differential Equations | 11 | 1 | 1 |

111 graded items (41, 27, 31, 12), no self-checks, and 16 figures. Checkpoint
items 14, 8, 12, and 4; Practice 27, 19, 19, and 8, one of 7.1's an author
item (ruling 310). 7.3's two Student Projects are on the page as reading. The
chapter's review exercises are not on a page; they are the Knowledge Check's
pool. Every graded item was blind-solved by a fresh solver, one a page: 111
of 111, no disagreement with a key, no flag, and none solved twice.

### The kit the chapter needed

Rulings 307 to 327 were drafted and probed before the wave (325 probe cases,
each with its expected verdict, three runs each; the keys recomputed by
script), and are in `docs/subjects/calculus.md` as they ended. The shapes
that are new:

- A general solution with two arbitrary constants keeps the book's $c_1$ and
  $c_2$ under `general-solution` (307, 314); a family with one constant is
  keyed $C$ whatever the source calls it (312, 324, 325).
- A boundary-value problem asks first how many solutions there are, then for
  them (312).
- "Find a differential equation" is keyed the equation, primes typed (313).
- The form of a particular solution is a choice among four forms (315), and
  "a particular solution" is pinned to one (317).
- An equation of motion ends its stem with the unit and the positive
  direction (318); a period, a frequency, and a time take the forms of the
  standing rulings (319); "express in the form $A\sin(\omega t+\phi)$" is
  three numbers (320).
- A power series solution is entered with its first coefficients set, and its
  closed form apart (324, 325).

Six were amended during the wave: 308 (typing sentences, three times), 317
(85's pin says "constant multiple"), 319 and 320 (forms), 325 (111's
options), and 327 (corrections found by the checks).

The grader (`assets/js/lib/math/check-answer.mjs`), one agent:

- `general-solution` reads a key with two numbered constants of one letter,
  affine in them: the two families are compared as sets, so exchanged names,
  capitals, another basis, and an amplitude and a phase are `correct`; other
  names, too few constants, and a proper part are `form`, each with a
  sentence worded from the key's names (`math.md`, the `general-solution`
  row).
- A nonzero number typed where a vector is asked is `form`, with a sentence
  that asks for a vector. It was a bare "Not quite" (Chapter 6's item 7).
- The replay over the tree, 16,064 recorded spans, was clean after both.

Two lints. `solutionPin`, new and an error: a `general-solution` stem names
its key's variable and its constants. The grader agent wrote it to ask for
the whole sentence; the parent narrowed it to the two clauses, with four test
cases, because rulings 312, 324, and 325 open their pins in other words. The
end-matter lint now lets by a bold line that is a table's title, with two
test cases (7.2's "Key Forms for the Method of Undetermined Coefficients").

The answer field and the on-screen keyboard are in the entry before this one:
a help line while a subscript holds more than its index, a subscript key on
the keyboard's first layout, and that layout's `e` key writing the letter
`e`. The last was not asked for; the field agent found that the exponent key
raised nothing after MathLive's `e`.

**Every key typed in Chrome, after the solve, and what it changed.** The
browser agent typed all 92 fill-in keys of the chapter into the built pages
by following each hint (`tests/second-order-equations.spec.mjs`, 13 tests,
143 typed rows). Every key could be entered, but a dozen could not be entered
as the hints then said: a fraction inside a parenthesized exponent needs two
arrows (`e^(5x/2)→→`), and an arrow after a one-digit exponent inside a
parenthesized denominator leaves the parenthesis and loses what follows. The
typing sentences became the one pair of ruling 308, which says what to watch
and not how many keys to press: "Type an exponent of more than one character
in parentheses. When the cursor is still inside an exponent, a subscript, a
square root, or a fraction and you want to go on, press the right-arrow key
until it is back on the main line." The parent applied it by script to the 80
fill-in hints that carried the earlier sentences (27, 24, 18, and 11), and
the separate subscript sentence came out of 29. A fill-in's hint is in its
identity, so 80 of the 111 items were re-keyed after their solve; each
answer was carried to its new hash by its question, with a note, and
`solve:compare` ran again: 111 of 111. The same typing found the two field
faults of the section above this entry, and one in the grader: against a key
that is an infinite series, any answer that was not one Σ was told "That
value is right — now write it in summation notation", right or wrong. It now
reads "Write the answer in summation notation, as one sum with a Σ."; the
claim stays where a finite sum's value was compared. The message changes on
71 fill-ins of 9 pages and no verdict does; an empty Σ template is
`invalid`, as an empty template is elsewhere.

The keyboard fixture went from 647 recorded writings to 826; six earlier
writings were recorded again after the field's mending, none for the worse.

The gates: `npm test` 16,752 tests, 16,749 passing, none failing, 3 todo;
`verify:replay` 16,383 spans on 1,281 files, none accepted; `npm run build`
and `check:build` pass (8,877 of 20,000 files). The baselines moved to
25,220 exercises and 16,383 replayed answers; the source map has 1,023
sections; errata 5363 to 5393 and 31 reconciliation decisions.

The full browser suite: 319 passed, 2 skipped, none failing.

### What the checks found

Four independent checkers solved all 111 items from masked packets before
they read a key, and agreed with every one. What they and the two
re-checkers found:

- **One wrong statement, in a worked example the page had copied
  faithfully.** 7.3's motorcycle example, part b, takes $x'(0)=10.$ The
  wheel is measured against the frame, down positive, and at contact the
  frame is still falling at 10 ft/sec, so $x'(0)=-10$ and
  $x(t)=-\tfrac32e^{-8t}+\tfrac{11}{6}e^{-12t}.$ The checker found it, the
  parent recomputed it, and the second re-checker derived it from the raw
  CNXML before it had opened the page or the check. The page is corrected,
  with a Source note, and its graph is drawn from the corrected function.
- **A hint that, followed exactly, gave a wrong answer.** 7.2's hints said to
  put an exponent of more than one character in parentheses. A letter
  exponent stays raised, so `c_2e^x-2` typed as the hint allowed is
  $c_2e^{x-2}.$ The pair of sentences now on every expression fill-in of the
  chapter says to leave any exponent or root with the right-arrow key.
- **Typing sentences that marked their keys.** The exponent sentence stood
  only on keys with a long exponent, and the root sentence only on the three
  keys of 7.1 and the one of 7.3 that hold a root. Ruling 308 now has them
  by class.
- **Forms.** Checkpoint 7.16's amplitude took `\sqrt{1^2+4^2}` under `exact`,
  the periods took `\frac{2\pi}{4}`, and 97's distance took the equation of
  motion with $\pi$ put in. They are now under `simplified-radical`,
  `evaluated-trig radians single-term`, and `evaluated-trig radians exact`.
- **111's odd series.** The options ruling 325 first gave left the key the
  one with the commonest value of each feature, and one option printed the
  denominator of the fill-in above. They are now ruling 145's 2 by 2.
- 7.2's exercise 85: "no multiple of $y_1$ or $y_2$" could be read to rule
  out the key's own $x^2\ln x.$ It says "constant multiple".
- 7.3's exercise 99 says "released from rest", which the corrected key
  assumes and the source leaves out, with its Source note.
- Figures: two numbers on 7.1's graphs stood nearer a neighbouring tick than
  their own, and the motorcycle graph's ticks were not the art's. Both
  re-set. The lander diagram's label and its unfilled bars follow the art.
- Corrections without a note: 7.4's two step labels and its renamed
  constants each have a Source note now. The errata Clerk listed one gap
  (7.4's line 110), which the author closed.

Errata 5363 to 5393 (31: 7.1 twelve, 7.2 one, 7.3 ten, 7.4 eight), with 31
reconciliation entries. The Clerk dismissed one claim against the raw CNXML
(a comma in the answer to 7.1's exercise 51). Corrected keys, each recomputed
by the parent:

- 7.1: exercise 49, `3\cos(8x)-3\sin(8x)`; the source's $3\cos(8x)$ has
  $y'(0)=0.$
- 7.3: exercise 95, both parts: the spring constant is 16, so the motion is
  critically damped, `5e^{-4t}+10te^{-4t}`. Exercise 99: three slips in the
  source's answer.
- 7.4: exercise 105, the sign of the series; exercise 113, where the source
  prints the general solution and the exercise asks for power series
  solutions, so the key is `Cx^{3}`.

Corrected in the body, each with a Source note: 7.1's Example 7.1(f), the
proof for two linearly dependent functions, Example 7.6 (the "$=0$" of part
d; parts b, c, and f in $x$), and the key term *linearly independent*; 7.2's
two step labels; 7.3's phase-shift example (the quadrant of $\phi$) and the
motorcycle example; 7.4's Example part b (the formula holds for $k\ge1$) and
its step labels.

### What the parent got wrong

- It ruled "keep ruling 325's distractors" against ruling 145, which the
  drafter had not cited. `run.md` §2 now has a drafted ruling read against the
  standing ones beside it.
- It ruled the typing sentences in pieces: by key in the draft, by class
  after 7.4's check, with letter exponents after 7.2's, with roots after
  7.3's. Four pages had their hints edited three times. `run.md` §1 now has
  them ruled once, from the field agent's table, before the wave.
- The `solutionPin` lint was not read against the draft's own pins before the
  wave; it refused three of them. `run.md` §1 says to.
- Ruling 327's draft named Example 7.5(d) for 7.6(d).
- It let the browser agent type the keys beside the blind solve. The typing
  refuted the hints, and the fourth wording of the typing sentences re-keyed
  80 solved items. `run.md` §4 now has every key typed by its own hint
  before a packet is emitted, and a typing sentence that says what to watch.

### Applied

- Every checker's and re-checker's finding, on the pages, or ruled on.
- The grader, field, keyboard, and lint changes above, each with tests;
  `math.md` documents them, and its `general-solution` row now says what the
  narrowed lint reads.
- Rulings 307–327 in `calculus.md`; ruling 107 amended for two numbered
  constants and for what `solutionPin` reads; one line in "Figures" and two
  in "Gates".
- `author.md` (typing sentences by class; a fill-in has no explanation),
  `checker.md` (typing sentences read as a class and followed to the letter;
  a worked example's set-up derived, not only its arithmetic), and `run.md`
  (four lessons, and the cost paragraph).
- Chapter 6's item 7, the message for a number where a vector is asked.
- The book's cover lists Chapter 7 and has no "Planned contents"; the book
  stays `scaffolded` until its Knowledge Checks are authored.

### Costs

Each agent's last figure as written to the run's notes, subagent tokens:
authors 155k, 133k, 306k, and 184k across four to five rounds; checkers 319k,
280k, 107k, and 287k; two re-checkers 141k and 178k; four blind solvers 77k,
76k, 85k, and 57k; the errata Clerk 209k — about 2.59 million. The kit: the
prep Clerk 94k, the rulings drafter 219k, the grader agent 271k across two
rounds, the field agent 260k across three, the browser agent 236k across two
— about 1.08 million. With the documents agent 239k, about 3.91 million. Not
in it: the parent, whose own tokens are not known. No close-out Clerk ran;
the parent made the close-out's own steps.

### For Derek

1. **The motorcycle example is corrected on a physical argument.** The
   source's own worked example now reads differently on the page: 7.3,
   "Chapter Opener: Modeling a Motorcycle Suspension System", part b (line
   432, the paragraph on the initial conditions, and the equation under it),
   the graph (line 439), and the Source note (line 444). Two derivations made
   apart agree, and neither reading of "$x$" gives the printed function.
   Recommendation: keep the correction.
2. **The field now reads MathLive's private model in three places**, to
   send `_` and `^` to the limits of a sum, an integral, or a product
   (`assets/js/lib/math/field-mending.mjs`; the section above this entry).
   Every read is guarded and falls back to MathLive's own handling, and
   `tests/field-typing.spec.mjs` fails if an upgrade moves it. The mended
   parenthesis after a decimal uses no private part. Recommendation: keep
   both; read that spec first when MathLive is next upgraded. To see it: any
   series fill-in of 7.4, `sum_n=0`, right arrow, `^infty`.
2a. **The on-screen keyboard's `e` key writes a plain `e`.** It was not asked
   for. On MathLive's key the exponent key raised nothing, on every book; a
   unit test holds the site's layout to MathLive's in everything but this
   key and the subscript key. Recommendation: keep it. To see it: any
   fill-in at phone width, e, the exponent key, 5, x.
3. **Practice of 19, 19, and 8 graded items in 7.2, 7.3, and 7.4**, under
   ruling 117: every keyed exercise that can be asked is taken, and no
   author item is added for size. 7.4's 8 is the smallest Practice in the
   three volumes. Recommendation: leave them.
4. **The push.** Chapters 4, 5, 6, and 7 are committed on `main` and wait
   for him. Recommendation: look at the pages, then push the four together.
5. **Volume 3's Knowledge Checks.** `kc-run.md` names the halves of Volumes
   1 and 2 only. Recommendation: Chapters 1–4 and 5–7, as in Volume 2;
   Chapter 1's block is derived from Volume 2's second check.
6. **A Leibniz derivative typed against a primed key is `incorrect`**
   ($5\frac{d^2y}{dx^2}+\ldots$ for 7.1's exercise 47). The pin there names
   the primes. Recommendation: leave the grader until a chapter keys an
   equation in Leibniz form.
7. **Still open from Chapter 6's list**, none changed by this run: the
   re-set figures (item 4, leave); the two adjudications that are judgement
   (item 5, leave); "piecewise, smooth" in 6.4's exercise 173 (item 6,
   leave); the raised page budget (item 10, keep). Item 7 is closed, above;
   items 2 and 3 were closed on December 23.
8. **Site work on the field, his to schedule** (Chapter 6's item 8 and the
   two entries before this one): content kept under a root has no help line
   (this chapter's hints say to press the right-arrow key until the cursor
   is back on the main line); `ln2/2` is read
   as `ln(2/2)`; `10e-49/4` is set whole over the bar; the on-screen
   keyboard's exponent key and the others MathLive names by their LaTeX
   have that for an accessible name. Recommendation: one pass on the field
   after the Knowledge Checks, the root's help line first.

### Next

The two Knowledge Checks of Calculus Volume 3 (`kc-run.md`), once item 5 is
settled; then the book is complete. Errata begin at 5394; rulings at 328.

## Calculus Volume 3 — the two Knowledge Checks, and the volume is `complete` (December 23, 2026)

Derek: "Author the two knowledge checks for calc 3, split as you
recommended, 1-4 and 5-7, then process the full close out for calc 3."
Both checks in one session by `docs/briefs/calculus/kc-run.md`, from commit
5af7e649; then the status change, as Volume 2's was made.

| Page | Items | Fill-ins | Multiple choices | Exceptions under rule 3 |
|---|---|---|---|---|
| `knowledge-check-01-04.md` | 73 | 54 | 19 | 4.1 |
| `knowledge-check-05-07.md` | 45 | 32 | 13 | 5.1, 7.4 |

| Chapter | Items | Keyed review exercises used |
|---|---|---|
| 1 Parametric Equations and Polar Coordinates | 14 | derived from Volume 2's second check, Chapter 7 |
| 2 Vectors in Space | 23 | 14 of 14 |
| 3 Vector-Valued Functions | 16 | 11 of 13 |
| 4 Differentiation of Functions of Several Variables | 20 | 12 of 13, and two section exercises |
| 5 Multiple Integration | 12 | 11 of 13, and one section exercise |
| 6 Vector Calculus | 16 | 13 of 13 |
| 7 Second-Order Differential Equations | 17 | 12 of 12, and two section exercises |

No item has a hint. Not asked: Chapter 3's 209 (a printed picture of a
space curve) and 211 (below); Chapter 4's 399 ("Answers may vary");
Chapter 5's 431 (below) and 439 (a regression on data the exercise does
not fix).

### What the checks found

- **The keys the pages carry are right.** Six checkers agreed with every
  key, and the two blind solvers with 104 of 104 (59 and 45; none solved
  twice, none flagged). Chapter 1's 14 items keep the records Volume 2's
  check earned.
- **Source defects, errata 5394 to 5415** (22, each opened in the raw
  CNXML by the Clerk; 5409, a misnumbered axis in an answer picture, rests
  on the PDF because the image is not in the checkout). The parent's own
  computation on the first reading of the pool saw every wrong printed
  answer before the wave; the run facts named them as suspected, without
  values. Five keys are corrected on the pages, each with a Source note
  and a decision: the domain of a vector-valued function with $\sec t$
  (207), two derivatives of the products of $\mathbf u(t)$ (213), the
  cannonball's position (227), the region of continuity of
  $\ln(4-x^2-y^2)$ (403), and the pendulum's angle (137). The two
  decisions on Pluto's orbit are twinned onto Volume 3's first check, as
  Volume 2's first check twinned Volume 1's.
- **Two exercises are left out because what the stem names does not
  exist**: the cone $z=\sqrt{x^2+y^2}$ and the plane $z=y-4$ do not meet
  (the printed curve lies on the lower nappe), and the "solid" bounded by
  $x^2+y^2=16,$ $z=1,$ and $z+x=2$ has planes that cross inside the
  cylinder, so the printed $16\pi$ is a signed integral.
- **One printed answer is kept by describing its object**: the centre of
  mass $(0,0,\tfrac45)$ belongs to a cone standing on the $xy$-plane, and
  the source calls its cone "inverted" without placing it. The stem
  describes the cone the answer belongs to, with a Source note.
- **One printed value is right for a quantity the stem does not name**:
  2.3228 cm³ is the actual change in the cone's volume, not the
  differential (2.2619). The stem asks for the actual change.
- **What the checkers changed**: an `accept` for the region typed with its
  lower bound; "exact coordinates" on two points whose coordinates do not
  terminate; two Source-note wordings. Nothing else.

### The kit

- **Two grader gaps, both on the pendulum's key**, closed in
  `check-answer.mjs` with tests, every probe file of the run repeated, and
  the tree replayed (16,544 spans, none accepted):
  `\theta(t)=\theta_0\cos(…)` was `incorrect` because the label's letter
  was counted inside $\theta_0$ (`writesGreek` now passes over a
  subscripted letter), and `|\theta_0|\cos(…)` was `correct` because only
  the first three variables were ever sampled below zero
  (`agreesAtNegativePoints` now takes each later variable negative in
  turn).
- **The exact-pin lint reads a point or a bracket vector by its members**
  (`tools/lint/exact-pin.mjs`, with its test); it skipped every key with a
  comma. One finished item failed it — 3.2's unit tangent vector
  $\langle\tfrac13,\tfrac23,\tfrac23\rangle$ — and took "Enter exact
  components." and a fresh blind solve (1 of 1); its old record is pruned.
- **Rulings 328 and 329** (`calculus.md`): a check's one typing line under
  its callout, and a footer that names the kind of exercise it splits. The
  typing line is on all six calculus checks; the four finished ones gained
  it with no item changed.
- **`kc-run.md`** records the run in §5, the typing line in §1, the footer
  rule in §2, and Volume 3's halves; `kc-prompts/checker.md` says where to
  put the kink of a "differs past a point" case for a fast-growing key.

### Volume 3's status

- `data/openstax/source-lock.json`: `authoringStatus` is `complete`; the map
  rebuilt, and `npm run source:verify` prints "calculus-volume-3: complete
  — 7/7 chapters, 43/43 sections mapped". The upstream audit is
  regenerated.
- The cover lost its `authoring_status` line and its "This book is being
  written" callout and gained "About this edition"; the shelf card no
  longer says "Being written".
- `AGENTS.md`, `README.md`, the source workflow, and `calculus.md` say the
  same; `tools/source/openstax-source.test.mjs` asserts the lock and the
  map complete. All three volumes of Calculus are complete: 20 chapters,
  131 section pages (21 of them derived), six Knowledge Checks.

### What the parent got wrong

- **An hour on a probe case no ruling allows.** The pre-wave probe keyed
  three vectors in i, j, k with no vector token and found `|y|` taken for
  `y`; ruling 178 already says such a key is not read as a vector, and no
  page has one. Two trial edits to the grader were made and reversed
  before that was read. (One of them, the fourth-variable sampling, was
  the right fix for a different key and came back when a checker found
  that key.)
- **A `git stash` in the shared tree**, to compare the grader with and
  without a trial edit. It was restored at once and nothing was lost; the
  comparison should have been made on a copy of the file.
- **The first footer of the second check decided two options** (which
  equation has a characteristic equation; that the fields have
  potentials). Caught on the parent's own reading before assembly; ruling
  329.

### Costs

Six authors 366k, 223k, 351k, 348k, 366k, and 358k tokens, one round each;
six checkers 170k, 167k, 177k, 138k, 184k, and 187k; blind solvers 68k and
65k, and 63k for the one re-keyed item of 3.2; the errata Clerk 146k; the
status Clerk 78k — about 3.45 million, before the parent.

### For Derek

1. **The push.** Chapters 4 to 7, the two checks, and the status change
   are committed on `main` and wait for him. Recommendation: look at the
   two check pages and the cover, then push.
2. **The cone "inverted" (5.6 on the second check)** is asked as the cone
   the printed answer belongs to. The other sound choice was to keep the
   source's word, place the vertex at the origin, and correct the key to
   $\tfrac85.$ Recommendation: keep the page as it is — the source's stem
   places no cone, so either is an addition, and this one keeps the
   printed answer.
3. **3.1 has one item on the first check** (the domain question), because
   its two other keyed exercises cannot be asked. Recommendation: leave
   it; rule 3's substitution is for a section with none.
4. **A unit product typed with a dot** (`59.09\text{ N}\cdot\text{m}`)
   is `incorrect` after a right number, where `Nm` and `N·m` are `unit`;
   the field cannot produce the dotted form from the keyboard (letters
   typed there are `invalid`, which costs nothing). Recommendation: take
   it in the pass on the field already on his list.
5. **Still open, none changed by this run**: the motorcycle example's
   correction (keep), the field's reading of MathLive's model (keep), the
   small Practice sets of 7.2 to 7.4 (leave), the Leibniz derivative
   against a primed key (leave), and the site work on the field (one pass,
   the root's help line first).

### Next

Calculus is finished. No run is queued on the math shelf; errata begin at
5416 and rulings at 330.

## Calculus Volumes 1 to 3: completion audit and fix run (December 23, 2026)

Derek asked for a sweep of the three volumes before the next book, then
approved the fix run it recommended. The volumes are **closed**: no chapter
needs a re-review. Later edits follow `docs/re-review/README.md`.

### What was read

- **Cold sample** (seed 20261223), six independent checkers over the six
  half-volumes: 120 of 120 drawn keys agreed, 65 of 65 worked examples were
  right, 12 of 12 self-checks, 53 of 54 figures. No item of the second
  Knowledge Check of Volume 1 or of Volume 3 was drawn.
- **Every fill-in key typed in Chrome** on the pages that are not derived,
  3,566 items. About ninety were refused, almost all for a few causes in the
  grader or the answer field, and none a regression: four older versions of
  the grader did the same.
- **The source**: 131 sections mapped, 510 of 510 objectives; three headings
  flagged, each a run-in “Proof” the page sets as a bold label (adjudicated
  in `reconciliation-decisions.json`).

### The grader and the field (every math book)

- **Square brackets.** `[0,6]` typed is `\left\lbrack0,6\right\rbrack`, and
  123 of the 124 such interval keys of the math shelf were refused.
- **Parentheses round a whole exponent, numerator or denominator** are read
  as the field's: `sin^(-1)`, `(ln3)/2`, `750e^(0.04t)`.
- **A function restated** (`\cot A=\frac{13}{84}`) is a label.
- **Eight keys mended in the field**: the exponent of a function, the `_` of
  a logarithm, a space inside parentheses, a `)` or `]` typed from inside a
  fraction, a slash after `10e-49`, `log(`, a mixed number, and a power of a
  primed letter. The fourth and fifth came from typing again after the first
  fixes, the last three from typing the four books before Calculus: `1 2/3`
  was read $\frac{12}{3}$ on every mixed-number item of Prealgebra. Twelve cases of `keyboard-writings.json` that stood
  as known refusals (Chapter 7's general solutions among them) are now
  `correct`, and none went the other way.
- **Left as it is:** `log_40.125` needs an arrow after the base, because the
  digits run together; `A rho` is four letters, and `A*rho` is what to type.
- **Gates:** `typed-intervals.test.mjs`, new cases in the grader's, the
  field's and the browser's tests, and a tool, `tools/build/type-keys.mjs`,
  now a step of the chapter run and of a volume's end. After the fixes
  it typed all seven math books: 11,362 keys `correct` and none refused
  (Prealgebra 1,968, Elementary 1,777, Intermediate 2,025, Precalculus
  1,389, Calculus 1,390, 1,342, and 1,471). Forty-one keys it has no
  keystrokes for were not typed: nearly all are fourth and higher roots.

The rules are in `docs/subjects/math.md`, beside the field's other mends.

### The pages

- **Corrected against the source, with errata 5416 and 5417:** Volume 1's
  3.4 (a population said to decrease at a decreasing rate from 10 hours on;
  true from about 17.3) and Volume 2's 5.3 (graph (b) of the remainder
  estimate, its rectangles one unit too far left). An older note of the
  errata file had called that art right.
- **Given what the volume does not teach, with erratum 5418:** five items of
  Volume 1's 6.5 and 6.6, whose hints named integration by parts.
- **Added, with erratum 5419:** which sign goes with which directrix
  (Volume 2's 7.5).
- **Asked more exactly:** the dam (6.5), the circuit (Volume 2's 4.5), the
  falling ball (Volume 2's first check), the archer and the projectile
  (Volume 3's 3.4). The sphere's hint (4.1) says which sign is asked; a
  Source note in Volume 2's 4.2 says which solutions its argument covers;
  Volume 3's 6.2 names the right theorem in a hint.
- Volume 2's 2.5 and 2.6 and Volume 3's 1.5 were derived again.
- Eleven items were solved again, blind, by a fresh Fable agent: 11 of 11.
  Two whose hint alone changed were carried. Rulings 330 to 332.

### For Derek

1. **The push.** This commit waits on `main`. Recommendation: look at graph
   (b) in Volume 2's 5.3, type `[0,6]`, `sin^2x`, `(cos(x/2)+1)` and `1 2/3` in
   any answer field, then push: the fixes reach learners of every math book.
2. **Upright letters in figure labels.** `y = f(x)`, `x₀`, $\theta$ stand
   upright in about 480 figures of the three volumes (derived pages counted
   twice), against the rule of December 23 that a variable is italic. Nothing
   is wrong mathematically. Recommendation: one scripted pass with its own
   look at the rendered labels, when convenient; it does not hold a new book.
3. **A typed `*` under `single-term`.** `k*pi*r^4` for $k\pi r^4$ is `form`
   (“That value is right — now write it as a single term”), by the token's
   rule that no $\cdot$ is written. The rule is there for $2\pi\cdot3$ and
   $5x\cdot x.$ Recommendation: let the sign stand between two different
   letters, in the next pass on the grader; no learner is told a right
   answer is wrong.

### Next

Calculus is closed and no run is queued on the math shelf. Errata begin at
5420 and rulings at 333.

## Calculus figure labels in italic, and a typed `*` (December 23, 2026)

Derek approved the second and third "For Derek" items of the audit above,
and the push.

### The labels

- **1,688 labels in 718 figures** of the pages that are not derived were set
  as the text sets them: about 1,300 by `"italic": true`, 290 by `\mathit{…}`
  (labels with words, and points, lines, edge labels, and captions, whose
  entries take no `italic` key), and 94 that name a vector in bold (Volume
  3's 2.1, 2.3, 2.4, and 3.1, whose arrows were labelled in plain type). The
  audit's estimate, about 480 figures, had counted no captions, no point
  labels, and no variable among words. The 21 derived pages were written
  again from their origins.
- **Eighteen labels were moved** by 2 to 6 px: a slanted label is a little
  wider, and nine of them then ran into a curve or a number.
- **Read as drawn:** the 50 figures with bold names or many marks and one in
  five of the rest, on contact sheets. One fault, in two figures:
  `g = −9.8 m/sec²` had its metre slanted, because `sec` was read as the
  secant. Corrected in the rule and on the pages.
- **Gate:** the `figure-upright-variable` lint, an error on the three
  volumes; the pass wrote its marks with the lint's own reading.
- **The ledger:** 34 items name a figure whose labels changed. None was
  solved again: `ledger:carry plan` now reads a figure without its slant and
  weight, and refuses one whose label moved or changed.

### The sign

`single-term` lets a `\cdot` stand where it is only notation: after one
coefficient that comes first, and between different letters or one radical
(`k*pi*r^4`, `4*pi*r^2`, `18*sqrt(2)*pi^2`). `2\pi\cdot3`, `5x\cdot x`,
`270\cdot\frac{\pi}{180}`, and a fraction, a group, or a function after a
sign are refused as before. The coefficient goes past the recommendation,
which named letters only; `expanded` has taken `6\cdot x` since Prealgebra.
One recorded typing case, `4pi*rho*sqrt5`, had pinned the refusal and now
reads `correct`; three new ones were typed in Chrome.

### For Derek

1. **The four books before Calculus** have the same upright letters: about
   1,540 labels on 103 pages, three quarters of them in Precalculus.
   Recommendation: the same pass, as a run of its own, and the lint's scope
   widened to `content/math/` with it.
   **Deferred by Derek, December 23, 2026:** the slant is typographic, no
   label is wrong, and it holds neither Calculus nor the next book. The lint
   stays at the three Calculus volumes until the pass is run.

### Next

Calculus Volumes 1 to 3 are complete. No run is queued on the math shelf.
Errata begin at 5420 and rulings at 333.

## Calculus Volumes 1 to 3: the outside review's 734 corrections (December 24, 2026)

Derek asked for the corrections an outside reviewer (Duet) had found: 488 on
the text, keys, hints, and checker, and 246 on how the pages look. Each was
read as a claim to test, against the pinned CNXML, the arithmetic, and the
live grader. Section agents edited, the parent read every changed key,
stem, and claim, and the items whose question, key, or `accept` changed were
solved again blind. The 21 derived pages were written from their origins.

### Keys whose meaning changed

- **V1 3.2, the flu graph:** the rate rises to about $t=2$ weeks and then
  falls toward 0; the old key had it level off.
- **V1 4.4, the Mean Value Theorem:** the intervals take in $-2$ and $2.$
- **V2 3.2 to 3.5, four antiderivatives:** bars where the argument of the
  logarithm can be negative. The source's writing stays in `accept`; one with
  a sign wrong is refused (`calculus.md`, rulings 56 and 87).
- **V2 4.3:** $y=x$ for $y=-\ln(e^{-x}),$ the same function.
- Reworded, the same choice: two on concessions (V1 3.2), one on bacteria
  (V1 3.4). Reset with a space or a line break: two in V3 5.4.

### The grader

- A key in an unnamed function (`3x^{2}f(x)+x^{3}f'(x)`) took wrong answers;
  each `f(…)` and `f'(…)` is now one unknown number.
- A fast exponential is compared unchopped: right factored forms were
  refused, and `7e^{-100t}` was taken for `5e^{-100t}`.
- `4^{t^4}`, a numeral tower, or a long factorial no longer stops the page.
  This is a guard on that class, not a time limit.
- Several refusals now say what is left to do. `\mathbb{R}` against
  `(-\infty,\infty)` is `form`, where it was `incorrect`.
- 68,906 graded cases, old grader against new: only the intended verdicts
  moved. New file: `check-answer.calculus-review.test.mjs`.

### The layouts (every book)

- The Chapters and Sections lists link to their pages (`landing-links.html`);
  the three covers list their Knowledge Checks, and `validate-content` holds
  that a cover listing one lists them all, in place.
- A blank in a stem is a line, not a rule across the card. A short formula
  stays on one line. A mark after `\right)` stands beside it. The box that
  ends a proof is at the right edge. An empty table heading is not drawn.
- **Graph choices stand two to a row** where each gets 290 px, so a question
  and its graphs fit one screen; one to a row on a phone.
- No display of the three volumes is wider than its column at 760 px, and no
  page scrolls sideways at 390 px. `tests/calculus-corrections.spec.mjs`.

### Checks

- **Blind solve** (Fable, keys hidden): 206 items, then 8 changed after it.
  None disagreed with its key. Two stems were ambiguous and are pinned: the
  shell volume of $x=\sqrt[3]{27y}$ and $x=\tfrac{3y}{4}$ (V1 6.3) says the
  first quadrant, and the Sierpinski perimeter (V2 5.2) says the outer edge
  counts. Seven self-checks were read by the parent; 34 records carried.
- **Two floors lowered by hand:** source keys confirmed by 5 and printed
  spans replayed by 6. Each comes from a stem reworded here; those keys are
  unchanged and carry a solve or a source reading.
- **Errata 5600 to 5916** (317), and 105 older entries amended at their end:
  judgments of “not errata” that these corrections overturn. Not yet checked
  against the live edition, and not submitted.

### Not applied

- **#549** (V1 3.4): the label has no better place; every other one crosses
  the curve or the axis.
- **#492 at V3 3.3's second display**: it is 258 px wide and fits.
- **#421 and #441**: a decimal under “exact” stays `form`, by the rule; the
  message now says to write fractions.

### Next

No run is queued on the math shelf. Errata begin at 5917 and rulings at 333.

## Rubric clauses that open on “which” reworded (December 27, 2026)

In a Physics 1 run the rubric-clause lint (`cutClauseHits`), which refuses a
clause cut from its subject, was turned on for every book, and the clauses it
refused were reworded.

One clause on each of two pages: Calculus Volume I, Section 5.3, and Volume II,
Section 1.3. In each, two clauses became one, a run of the model answer, which is
untouched. No key changed, and the ledger records were carried.

## The corpus review (December 29, 2026)

Done on the branch `corpus-review`, at Derek's request for a review of
every playbook, lint, and authoring document before authoring goes on. The
method, the measurements, the gates, and the whole list for Derek are in
`docs/history/authoring-playbook.md`, "The corpus review (December 29,
2026)". This entry is what changed here.

Five fixers took `calculus.md` and `math.md`, each in two halves, and the
Calculus kit with the math Knowledge Check playbook, each with a ledger of
one row per finding; four second readers read the old text against the new:
99 findings applied, 7 more from the second readers, and 24 questions left
for Derek. 3,456 words of provenance and superseded text came here (below).

The words, before and after: `math.md` 32,854 to 33,062; `calculus.md`
44,550 to 44,432; the Calculus `run.md` 6,994 to 7,110; `author.md`
3,343 to 3,429; `checker.md` 2,653 to 2,723; `kc-run.md`
3,255 to 3,327; `run-facts-template.md` 391 to 443;
`kc-prompts/author.md` 1,434 to 1,491; `kc-prompts/checker.md`
879 to 896; the Knowledge Check playbook 928 to 966.

**A new lint, on for every book: `{,}` set outside math prints its braces**
(`digitGroupsOutsideMath`; it reads a figure spec's labels too, which are
plain text even between dollar signs). On `main` it finds 44 places, all in
Precalculus: Sections 4.1, 4.4, 4.6, and 11.4. Each number was set as math.
Nine graded items changed their text and no key; their ledger entries were
carried, a fresh Fable solver solved the nine again, and all agreed. The
solver met two faults of the source on Section 4.6, logged as errata 6902
("the logarithmic equation $2^x=1000$") and 6903 (the Key Equations'
"positive real numbers $b$ and $c$"); the page prints both as the source
has them.

`math.md` gained a row for `whole-number` (a count the learner works out)
and the sentence on `{,}` in a figure spec's label.

**For Derek**: the core's entry, "For Derek", items 12 and 20 to 22, and the
fixers' questions marked for math and Calculus (19).

### Text moved from the operative documents

<details>
<summary>Every passage, verbatim, by the document it stood in (headings set lower)</summary>

#### M1a — text cut to history, verbatim

From `docs/subjects/calculus.md`. Destination: `docs/history/math.md`.

##### `docs/subjects/calculus.md`, the introduction

The book file for **Calculus Volume 1** (and Volumes
2 and 3). `docs/authoring-playbook.md` is the core and
[`math.md`](math.md) is the subject playbook: its notation, `answerForm`
vocabulary, `graphplot` and graph-core rules all hold here. This file
records the book's source, how its CNXML maps to a page, and the rulings
Chapters 2, 1, 3, 4, 5, and 6 of Volume 1 and Chapters 3, 4, and 5 of
Volume 2 made (December 13, 14, 20, and 21, 2026; the
narrative is in `docs/history/math.md`). Volume 1 is complete (December
21, 2026: six chapters, 45 sections, two Knowledge Checks), so these rules
govern edits and re-reviews of its pages (`docs/re-review/README.md`) and
are the template for Volumes 2 and 3. Volume 3 is complete (December 23,
2026: seven chapters, 43 sections, two Knowledge Checks). The three were
audited together and closed the same day (`docs/history/math.md`, "Calculus
Volumes 1 to 3: completion audit").

##### `docs/subjects/calculus.md`, Source

- Volume 2 (`content/math/calculus-volume-2/`, pinned December 21, 2026,
  seven chapters, 43 sections, two Knowledge Checks) is `complete`
  (December 22, 2026), so its pages are edited and re-reviewed under
  `docs/re-review/README.md`; its PDF index is the printed folio plus 8.
- Volume 3 (`content/math/calculus-volume-3/`, pinned December 22, 2026,
  seven chapters, 43 sections, two Knowledge Checks) is `complete`
  (December 23, 2026), so its pages are edited and re-reviewed under
  `docs/re-review/README.md`; its PDF index is the printed folio plus 8.

##### `docs/subjects/calculus.md`, Rulings on item shapes, ruling 48

an error on this book since December 20, 2026

##### `docs/subjects/calculus.md`, Rulings on item shapes, ruling 48

since December 23, 2026, when a centre of mass
keyed $(\tfrac{8}{15},\tfrac{8}{15})$ passed without the word

##### `docs/subjects/calculus.md`, Rulings on item shapes, ruling 58

ruled before the form took a coefficient holding $e,$

##### `docs/subjects/calculus.md`, Rulings on item shapes, ruling 66

since December 20, 2026, when the other books'
59 hits were reworded

##### `docs/subjects/calculus.md`, Rulings on item shapes, ruling 68

December 20, 2026

##### `docs/subjects/calculus.md`, Rulings on item shapes, ruling 68

a typed integral with
symbolic limits took about 90 seconds before

##### `docs/subjects/calculus.md`, Rulings on item shapes, ruling 68

(it was never evaluated before)

##### `docs/subjects/calculus.md`, Rulings on item shapes, ruling 69

since December 20, 2026

##### `docs/subjects/calculus.md`, Rulings on item shapes, ruling 71

51's first draft varied miles against miles per hour

##### `docs/subjects/calculus.md`, Rulings on item shapes, ruling 71

(the blind solver's catch)

##### `docs/subjects/calculus.md`, Rulings on item shapes, ruling 76

241's first stem
dropped 240's "winding up", and the blind solver could then read "lift
the cable 50 ft" as raising the whole cable.

##### `docs/subjects/calculus.md`, Rulings on item shapes, ruling 78

and the first draft keyed one of the two.

##### `docs/subjects/calculus.md`, Rulings on item shapes, ruling 80

since December 21, 2026 (before, `\operatorname{csch}x` was a
product, a bare argument ran on through a following
`\operatorname{sech}x`, and `\coth^{-1}` never evaluated)

##### `docs/subjects/calculus.md`, Rulings on item shapes, ruling 109

The run first gave the choice to 47 alone,
which marked the empty case by its component.

##### `docs/subjects/calculus.md`, Rulings on item shapes, ruling 117

three unkeyed exercises (168, 172, 176) added to reach 25 were
taken out again.

##### `docs/subjects/calculus.md`, Rulings on item shapes, ruling 136

an unknown form is no form, and
`(1-2,1)` was taken under it.

##### `docs/subjects/calculus.md`, Rulings on item shapes, ruling 168

new for this chapter, December 22, 2026;

##### `docs/subjects/calculus.md`, Rulings on item shapes, ruling 176

(the tool's sign error, fixed this run,
had put it outside on two finished Precalculus pages)

##### `docs/subjects/calculus.md`, Rulings on item shapes, ruling 177

The grader read two equations at positive points only, so an
ellipse with `|y|` for `y` was `correct`; an equation with a bar on
one side is now read below zero and at the shifts
(`proportionalSides`, with its test).

##### `docs/subjects/calculus.md`, Rulings on item shapes, ruling 188

Before that
change a chain $A=B=C$ was compared as written:
`\frac{x-1}{2}=3-y=\frac{z}{4}` is taken, but
`\frac{x+3}{7}=-\frac{y-5}{12}=\ldots`, `\frac{5-y}{12}`, the links in
another order, the direction scaled or negated, and another point of
the same line are all `incorrect` — right answers no pin can exclude.

##### `docs/subjects/calculus.md`, Rulings on item shapes, ruling 221(e)

(grader change, this run). Rulings 187
and 208's "no `answerMode`" holds for symmetric and $x,y,z$ keys only.

##### `docs/subjects/calculus.md`, Rulings on item shapes, ruling 220

(numbers from 4934)

##### `docs/subjects/calculus.md`, Rulings on item shapes, ruling 220

`verify:source-keys` will need a `DISCLOSED_DEVIATIONS` line for
the two corrected keys, and perhaps for 135 and 3.4's 171.

##### `docs/subjects/calculus.md`, Rulings on item shapes, ruling 218

a `SOUND_COINCIDENCES`
entry for the parent, as 4.2's exercise 55.

##### `docs/subjects/calculus.md`, Rulings on item shapes, ruling 216

The parent's script (`$SP/rulings-check.py`) reproduces

##### `docs/subjects/calculus.md`, Rulings on item shapes, ruling 240

authored before the grader read one,

##### `docs/subjects/calculus.md`, Rulings on item shapes, ruling 197

so ruling 178's "a hint never suggests typing … a scalar
in front of a bracket" now reads "a sum of vectors".

##### `docs/subjects/calculus.md`, Rulings on item shapes, ruling 197

the grader before this change included

##### `docs/subjects/calculus.md`, Rulings on item shapes, ruling 139

(check 161's $x$ and $S_{10},$
163, 189, 191)

#### M1b — text cut from `docs/subjects/calculus.md`, verbatim

##### `docs/subjects/calculus.md`, "Rulings on item shapes", ruling 251, "Dimensions"

were written before that change and stay, harmless.

##### `docs/subjects/calculus.md`, ruling 255, "A variable bound is never left without a form"

(it was, before this chapter's checks)

##### `docs/subjects/calculus.md`, ruling 268

- **A named list is probed with its question**, the seventh member of a `probe-answer.mjs` case. Without it the tool printed `correct` for exchanged names that the page refuses, and that was reported as a grader gap (`math.md`, "A list typed with its names").

##### `docs/subjects/calculus.md`, ruling 304, "Zeros"

The first ruling kept 375, whose reason is 335's.

##### `docs/subjects/calculus.md`, ruling 307

, December 28, 2026

##### `docs/subjects/calculus.md`, ruling 319

The first ruling put all of these under `exact`, where `\frac{2\pi}{4}` and 97's equation of motion with $\pi$ put in and nothing evaluated were `correct`; a checker found it.

##### `docs/subjects/calculus.md`, "Figures"

- A hyperbolic or inverse hyperbolic curve (6.9; 1.5) has no engine kind: it is a `polylines` entry sampled by script from the exact formula at a step of 0.025 or finer, and along $y$ from the inverse relation where the curve is steep (a vertical tangent, an asymptote), every sample outside the window dropped; the script is in the ledger.

- (mapping diagram) a rounded corner or an oval is a closed polyline sampled from its equation (120 points or more)

- (art with two bare axis lines) a graph panel cannot leave out an axis that lies inside its window, and would add arrowheads and digits the art lacks.

- A closed outline in a `kind="figure"` drawing is a `polygons` entry: a `polylines` key there is ignored without a message.

- (a variable in a label) since December 23, 2026 only the letters of such a label slant … an error on the three volumes since December 23, 2026

##### `docs/subjects/calculus.md`, "Gates"

- (one ledger identity) ; December 23, 2026
- (`general-solution` stem) , December 23, 2026

#### Cut from docs/subjects/math.md, first half (cluster M2a), verbatim

The words in square brackets say which rule the text stood in.

##### docs/subjects/math.md — "Fill-in answer shapes and re-expression (`answerForm`)"

- *(December 22, 2026; `checkUnordered`. Before, a bare member matched any key member)*
- (it answered `incorrect` to the key itself until December 14, 2026)
- Left as they were:
- *(December 14, 2026)*  [A letter against a number key is `form`]

##### docs/subjects/math.md — "Fill-in answer shapes and re-expression (`answerForm`), the token table"

- (Calculus Volume 2 §5.2, December 21, 2026; §6.2, December 22, 2026)  [`summation`]
- it read "That value is right — now write it…" over `x^2=4`  [`summation`]
- *(December 23, 2026, Calculus Volume 3 §7.4)*  [`summation`]
- *(November 16, 2026)*  [`decimal-or-fraction`]
- *(November 16, 2026, Derek)*  [`charge`]
- since December 23, 2026  [`single-term`, the sign between letters]
- *(December 24, 2026)*  [`single-term`, a root and π either side of the bar]
- *(December 23, 2026; …)*  [`no-like-terms`, a bound read by itself]
- (Precalculus §10.4's `2^2`, `3^2` against `4`, `9` was `form` until this date)  [`conic-standard-form`]
- *(December 22, 2026)*  [`conic-standard-form`]
- *(December 22, 2026)*  [`circle-standard-form`, the sphere]
- engine limit: `\sin t\cdot\frac{1}{\cos t}` parses as $\sin(t\sec t)$ and grades `incorrect`, not `form`  [`single-trig-function`; superseded: it grades `form`]
- *(December 22, 2026)*  [`differential`, a total differential]
- *(December 14, 2026)*  [`differential`]
- *(December 14, 2026)*  [`plus-constant`]
- *(December 21, 2026)*  [`general-solution`]
- *(December 23, 2026, for Calculus Volume 3 chapter 7)*  [`general-solution`]
- *(December 22, 2026)*  [`component-form`]
- *(December 22, 2026)*  [`unit-vector-form`]
- *(December 22, 2026)*  [`solved:<variable>`]

##### docs/subjects/math.md — "Fill-in answer shapes and re-expression (`answerForm`)"

- (December 22, 2026)  [An equation written with a secant …]
- ; each was `incorrect` before (Calculus Volume 2, Section 7.3)  [An equation written with a secant …]
- `|x-c|<a` and `|c-x|<a` about a centre (Calculus Volume 2 §6.1; against an INEQUALITY key written without bars such a response is `form`, the stem of "solve $|x+2|\le6$" retyped), `|x|<a` and `|x|\le a`
  (either order: `a>|x|`) are read as the interval, `|x|>a` as its two rays,
  and `|x|<\infty` as every real (one letter between the bars, a positive
  number on the other side; December 21, 2026). An inequality typed against an inequality key
  is decided by its set (and its variable letter): the engine drops the variable
  from a chain's first link, so `-2\le x<4` would otherwise grade `correct`
  against `-1\le x<4`. Two-variable inequalities (`y\ge-2x+3`), numeric statements
  (`6<\sqrt{38}<7`) are not read this way and grade as before; `\mathbb{R}` against
  `(-\infty,\infty)` is `form`, and so is an interval typed for a chain whose
  ends hold $\pi$ or letters (`[0,9-r^2]` for `0\le z\le9-r^{2}`), its ends open
  or closed as the key's are;
  a key `(a,b)` with $a<b$ reads as an interval here, so `2<x<5` against `(2,5)`
  is `form`.
  [the whole old text of these sentences of "A solution set is read in both notations", as spliced]

##### docs/subjects/math.md — "Which form for which key"

- The sweep's map,
- ; the percent band `tolerance:<p>%` and the second value `worked:<value>` are retired and do not build
- *(December 21, 2026)*  [the general solution of a differential equation]
- *(December 23, 2026)*  [the general solution of a second-order equation]
- a polar-form key | no form (the token grades the key `form` against itself)  [superseded: polar-form keys take `simplified-radical no-like-terms`]

##### docs/subjects/math.md — "GraphPlot: answer shapes and graph recognition"

- `snapToGrid`, `reachableValues`, and the validator share that one model — do not reintroduce a second one.
- every graph ask those forms cover is already a graphplot, so only a new answer form reopens the question — then re-read the sections whose graph asks it covers.

##### docs/subjects/math.md — "Static figures: graph-core rules"

- (December 23, 2026)  [A key the kind does not know is an error]
- A `figure` or `numberline` spec is not checked this way yet.  [superseded: both are checked]
- December 23, 2026  [`xTickSides` / `yTickSides`]

#### M2b — text cut from `docs/subjects/math.md`, second half, verbatim

Each line: the opening of the paragraph, bullet, or row it stood in, then the text cut.

##### `docs/subjects/math.md`, "Static figures: graph-core rules"

- **Subscripts, superscripts, and bold in a label** … — cut: *(December 22, 2026, Calculus Volume 3, Chapter 3)*
- `_{…}` is a subscript … — cut: (3.4's first draft)
- `^{…}` is a superscript … — cut: (since December 22, 2026)
- `_{…}^{…}` … — cut: (since December 23, 2026; Chapter 5's sample points)
- `_{…}^{…}` … — cut: — Calculus Volume 3's 5.6 and 5.7 first drew the whole label slanted
- `\mathit{…}` is an italic run … — cut: (since December 23, 2026)
- A script is a `<tspan>` … — cut: , since December 23, 2026
- **`"bold": true` on a `texts` entry** … — cut: Until December 22, 2026 a graph or `figure` ignored the key (3.3's Frenet frames printed their vectors upright).
- **`"italic": true` on a `texts` entry** … — cut: , where the key was ignored until then (3.4's cliff)
- **`"italic": true` on a `texts` entry** … — cut: An unknown key is an error in every kind of figure (since December 23, 2026).
- **`"italic": true` on a `texts` entry** … — cut: , from December 22, 2026,
- builds every spec-first figure … — cut: What the machines cannot check is FIDELITY, so the visual comparison against the PDF remains part of authoring (below).
- Every math page is spec-first … — cut: The conversion campaign's procedure and the decision of October 7, 2026 are in
- **A direction field is `slopeField` … — cut: (December 21, 2026)
- **A vector field is `vectorField` … — cut: December 23, 2026; Volume 3, Chapter 6;
- **A curve $y=f(x)$ that no family draws … — cut: (December 21, 2026)
- **A parametric or polar curve is … — cut: (December 22, 2026)
- **A figure in three dimensions is … — cut: December 22, 2026;
- `surfaces` … — cut: since December 22, 2026
- *Glass — a solid seen through another* … — cut: (December 23, 2026; Volume 3, Chapter 5)
- **An engine change is checked by a snapshot … — cut: ; 2,062 figures, December 20, 2026

##### `docs/subjects/math.md`, "Vectors"

- A vector is graded per component … — cut: *(December 22, 2026, for Calculus Volume 3; `vectorVerdict` in `check-answer.mjs`)*
- **The zero vector by its name.** … — cut: *(December 22, 2026)*
- **A number where a vector is asked.** … — cut: It was a bare "Not quite".
- **A number where a vector is asked.** … — cut: A number with a unit or a letter, a list, and a typed `0` (the entry above) are read as before *(December 23, 2026)*.
- **No vector arithmetic but one … — cut: *(December 23, 2026)*
- **Scalars times or over ONE vector … — cut: *(letters in the scalar: December 22, 2026, for Chapter 3's unit tangent and normal vectors; `scaledParts`)*
- **Scalars times or over ONE vector … — cut: , *December 23, 2026*
- **A list typed with its names** … — cut: *(December 23, 2026; `namedMemberReadings`)*
- **One curve solved with an odd root** … — cut: *(December 22, 2026; `oddRootGraph`)*
- **A vector and a scalar are two … — cut: *(December 23, 2026)*
- **A unit after a right vector … — cut: *(December 23, 2026)*
- **A unit after a right vector … — cut: (`namesAnswerUnit()`, December 24, 2026)
- **A unit after a right vector … — cut: One bare letter is no unit (`<3,-4>N`), as after a number.

##### `docs/subjects/math.md`, "A point typed with its letter"

- Against a key that is a point … — cut: *(December 22, 2026; `letteredPoint`)*
- Against a key that is a point … — cut: Before, `Q(0,2)` was `incorrect` and `D(6,1)` was `form` with the derivative's sentence, wrong coordinates included.
- Against a key that is a point … — cut: *(December 23, 2026)*

##### `docs/subjects/math.md`, "A line in space written as equations"

- A key that is a chain or a list of equations … — cut: *(December 22, 2026; `lineVerdict`)*

##### `docs/subjects/math.md`, "Standing notes from the closures"

- **A bare trig or log argument … — cut: *(December 23, 2026)*
- **$\varphi$ is a letter.** … — cut: *(December 23, 2026)*
- **An inequality is compared bound … — cut: *(December 23, 2026)*
- **Leaving a fraction is the field's … — cut: ; inequality signs since December 23, 2026
- **Leaving a fraction is the field's … — cut: when both hold (December 23, 2026).
- **Leaving a fraction is the field's … — cut: (measured over 34,705)
- **Leaving a fraction is the field's … — cut: `subscriptHoldsTerm` first (December 23, 2026).
- **The on-screen keyboard has … — cut: (December 23, 2026)
- **A sum is typed in the order … — cut: (December 23, 2026)
- **A sum is typed in the order … — cut: (it lowered a subscript inside the upper one: `sum_n=0` was `\sum_{▢}^{_{n=0}}`)
- **A parenthesis after a decimal … — cut: (December 23, 2026)
- **Eight more keys are … — cut: , each found when every key of the seven math books was typed in Chrome (December 23, 2026)
- **Eight more keys are … — cut: ; it was $\frac{12}{3}$
- **Eight more keys are … — cut: , which it used to replace
- **Eight more keys are … — cut: where none is needed any more does no harm: `sin^2→x` and `log4→x` are typed as before.
- **What the field writes round … — cut: ; before December 23, 2026 the first was `form` on 123 of the 124 intervals of the shelf and the second `form` or `incorrect` under a dozen tokens
- **A function restated is … — cut: (December 23, 2026)
- **The field does not emit … — cut: *(December 23, 2026: `(cosx-xsinx)dx` was `invalid` against its own key)*
- **The field does not emit … — cut: *(December 23, 2026)*
- **Money and units on a bare … — cut: *(December 23, 2026; `namedTuple`)*
- **Money and units on a bare … — cut: *(December 22, 2026)*
- **A list typed inside one pair … — cut: *(December 22, 2026)*
- **A list typed inside one pair … — cut: *(December 23, 2026; `asksForPair`)*
- **The engine's `isEqual()` guesses on a variable … — cut: (Calculus Volume 2 §5.2, December 21, 2026)
- **The sampler's own limits** … — cut: *(December 24, 2026)*
- **The engine's `isEqual()` is wrong on … — cut: (`agreesAtWholeNumbers`; Calculus Volume 2 §6.3, December 22, 2026)
- **The engine's `isEqual()` guesses on hyper … — cut: (`withinRoundoff`, December 23, 2026)
- **It guesses on sines and cosines … — cut: ; Physics 1, December 24, 2026)
- **Its "equal" is refuted … — cut: (three Elementary Algebra items and one of Intermediate Algebra; December 24, 2026)
- **A bar written on one side only … — cut: (Calculus Volume 1 Knowledge Checks, December 21, 2026)
- **A variable under a radical is non … — cut: set the list (December 21, 2026) is in
- **Phi is one letter … — cut: *(Calculus Volume 3 Section 2.7, December 22, 2026)*

##### `docs/subjects/math.md`, "Notation the grader cannot take yet"

- | `\langle a,b\rangle` | vector componen … — cut:  *(December 22, 2026)*
- | `\sin\frac{x}{3}e^y` (a fraction, then … — cut:  *(December 22, 2026)*
- the partial-derivative row … — cut: *(December 22, 2026)*
- the partial-derivative row … — cut: *(December 23, 2026; chapter 6)*
- the partial-derivative row … — cut: December 23, 2026; `labelsInverseJacobian`

##### Cut as a duplicate, not as provenance (the ledger names where each stands)

- "Standing notes from the closures": **$\varphi$ is a letter.** The engine's `\varphi` is the golden ratio, a number; `\phi` and `\varphi` are both handed to it as one letter *(December 23, 2026)*. A golden-ratio key is `\frac{1+\sqrt{5}}{2}`. (Merged into "Phi is one letter in every spelling".)
- "Rulings on item shapes": **A "most you can spend" key rounds down** (above); say "without going over", never "to the nearest cent".
- "Static figures: graph-core rules", the gate paragraph: and the visual comparison of each figure against the PDF, which no gate replaces.
- The same section, before "Do not paste": The lint validates every `apfigure` body (JSON that parses, a non-empty `ariaLabel`, a spec the engine accepts; any `smoothCurves` entry must carry `freeform: true`).

#### M3 — text cut from the Calculus kit, verbatim

##### docs/briefs/calculus/run.md, "What the pilot cost" (Volume 2, Chapter 5) — superseded by `calculus-prep.py pages`, which renders the page after the key

The printed answer key of a chapter runs onto the next chapter's first key page: render one page more.

##### docs/briefs/calculus/run.md, "4. The blind solve" — superseded: `verify-section` now replays the page (its check 10)

After the last fix round, `node tools/verify/verify-replay.mjs --file <page>` on each page (it runs in `baseline:update`, not in `verify-section`: a key the stem prints is found at close-out otherwise).

##### docs/briefs/calculus/author.md, "Exercises" — superseded by ruling 308's pair

("After typing a square root, press the right-arrow key before typing what follows it."; ruling 289)

##### docs/briefs/calculus/checker.md, "Read first" — a duplicate of "The first lines of your report are the ranges you did not read", with its provenance

If you did not read a part named here, say which lines at the top of your report (Volume 3's 4.7 checker did: `math.md` 561–1003 and 1226 to the end), so the parent knows which rules nobody read the page against.

</details>

## The corpus review: the decisions applied (December 29, 2026)

Derek decided every question of the entry above as recommended ("Continue,
and apply your reccomendations for the decisions for me"). The whole account,
the decisions that wait, and the new list for Derek are in
`docs/history/authoring-playbook.md`, "The corpus review: the decisions
applied (December 29, 2026)". This entry is what changed for mathematics.
No item of a mathematics book changed; two footers did.

### The documents

Two fixers: AM1 took `math.md`, `calculus.md`, and `docs/architecture.md`;
AM2 took the Calculus kit and the mathematics Knowledge Check playbook.
Three second readers read the old text against the new: three findings, all
applied.

**`calculus.md`** (AM1):

- **Ruling 57, for an item written or edited now** (M1a-1): a multiple of π
  takes ruling 90's form; π beside a number or a radical, `evaluated-trig
  radians exact`; π in a denominator, `no-like-terms`, or `exact` where the
  source prints the quotient unreduced. Probed on Volume 3, Section 5.2, 30
  cases: `\frac{1}{6}(8+3\pi)` against itself is `form` under ruling 90's
  form and `correct` under ruling 252's.
- **Ruling 116** (M1a-2): a region boundary the stem does not name is ruling
  73's, a method it does not state is ruling 80's; both stay unasked.
- **Ruling 2** (M1a-3): the tag "(lint)" covers both halves of the sentence,
  and the body item keyed a number. The lint refuses the legend on every
  fill-in of a Practice group with no infinite key and on a body fill-in
  whose own key is finite: 38 items in 12 sets carry it, all in Volume 1,
  and all 12 hold an infinite key.
- **Ruling 308** is headed "Typing sentences go by class" (M1b-1), and
  **ruling 319's row** takes `exact` only where the source prints the
  quotient unreduced (M1b-2): `\frac{14}{2\pi}` for `\frac{7}{\pi}` is `form`
  under `no-like-terms` and `correct` under `exact`.

**`math.md` and `docs/architecture.md`** (AM1):

- **The fourteen notes on the answer field and the grader moved** to
  `docs/architecture.md`, "The answer field and the grader" (M2b-1): 1,956
  words, one difference ("below)" is "in docs/subjects/math.md)"). One bullet
  of author's orders stands where the first of them stood.
- **"Figures in three dimensions" is a section of its own** after "Static
  figures" (M2b-2), four `###` headings are `##`, and the paragraph on the
  figure engine's snapshot is in `docs/architecture.md`, "Change boundaries".
- **Three bullets of "Standing notes from the closures" are cut** (M2b-3):
  below.

**The Calculus kit** (AM2):

- **The two logs went whole to this file** (M3-D1): "What the pilot cost" of
  `run.md` (2,583 words) and §5 "What the runs measured" of `kc-run.md`
  (1,718 words), below. Twenty instructions that stood only in the logs now
  stand in their steps; the ledger names each and the step.
- **The stories of single chapters left §1 to §5 of `run.md`** (M3-D4): 31
  passages, below. Every imperative stayed, with the writings that failed
  (`(1-2,1)`, `in^2/min`, `e^5x`, `[a,b]`).
- **Each of four files opens with a status line**, and `[Calculus]` stands
  before each part that only a Calculus volume needs (M3-D2).
- **The `space` caption sentence** is in the author's "Figures" (M3-D5).
- **A section the sets do not reach takes a keyed end-of-section exercise
  its page does not ask**, in every mathematics book (M3-D6,
  `docs/knowledge-check-playbook-math.md`).

The second readers' three findings, as applied:

1. Ruling 57's new clause was flat ("whatever rulings 48, 69, 75, and 90
   give") and set aside two exceptions that stand. It now reads "π in a
   denominator is `no-like-terms` (ruling 252), or `exact` where the source
   prints the quotient unreduced (ruling 319). Ruling 48's key that every
   token refuses in some right writing still carries none".
2. **The re-wrap of `run.md` split three commands across lines**, and one
   then counted wrong without an error: `grep -c '{{< *fillin\|{{<
   *multiplechoice' <page>`, broken inside its quoted pattern, counts every
   shortcode line (56 for 26 on Volume 3, Section 6.7). The three are on one
   line again. A documentation test now refuses a command in a code span
   that breaks its line inside a quoted argument ("no command in a code span
   breaks its line inside a quoted argument"); it was red on one live
   command of `docs/briefs/chemistry/run.md` before that was mended too.
3. Three `[Calculus]` marks stood over rules every mathematics book needs
   (the raw CNXML as the transcription authority; "every ruling that a
   ruling you apply cites"; the CNXML solution as the key's authority). Each
   mark now stands before the book's own part only.

Recorded and not edited: the rulings keep their order and the 168
one-exercise rulings stay until the next mathematics book (M1a-4, M1b-3,
M1b-4); the two derived-page rules stay in "Source" (M1a-5); "Notation the
grader cannot take yet" keeps its title (M2b-4); the table of the recipe's
agents and a brief for its re-checker are written when the kit is next used
(M3-D3); two Calculus items that ask for a smallest whole number keep
`decimal`; a multiple-choice option wider than a phone's window is ruled when
a page next meets it.

Two tests changed with the moves: the test of the pinned compute-engine
version reads `docs/architecture.md`, and "the gates read a space spec"
reads the paragraphs where they now stand.

The words of each document, before and after this phase:
`architecture.md` 3,936 to 6,029; `calculus/author.md` 3,429 to 3,532; `calculus/checker.md` 2,723 to 2,796; `calculus/kc-prompts/author.md` 1,491 to 1,571; `calculus/kc-prompts/checker.md` 896 to 920; `calculus/kc-run.md` 3,327 to 1,805; `calculus/run-facts-template.md` 443 to 472; `calculus/run.md` 7,110 to 4,002; `knowledge-check-playbook-math.md` 966 to 991; `calculus.md` 44,432 to 44,563; `math.md` 33,062 to 30,945. Together 101,815 to 97,626 words.

### The pages

The footer check written for the corrected items of the life-sciences books
was run over every multiple choice of every book. It found one footer of
this shelf that gave an answer, and the gate agent found one more by hand.
Both are reworded, in the footer only, and the check is on for every book:

- **Calculus Volume 1, Section 4.5**: "(the exercise asking whether a
  concave-down function has to cross $y=0,$ keyed “False,” is asked yes or
  no)" told the answer of the yes-or-no item. It reads "whose printed answer
  is a true-or-false verdict".
- **Precalculus, Section 7.2**: "their keyed alternative is the source's own
  printed solution ("True" / "They are the same")" gave the keys of the two
  items it speaks of. The parenthesis is gone. The lint does not read this
  wording (the keys stand in a parenthesis after "solution").

**The replay floor.** The first night wrote the dollar amounts of
Precalculus 4.1, 4.6 and 11.4 without the braces that printed
(`\$100{,}000` to `\$100,000`) and did not replay the pages. The replay had
read each such amount in a stem as two numbers, so it reads 8 spans fewer on
the three pages (five, one, two), and it had read of `\$100,000` only the
100. It now reads the number whole as well (`GROUPED_NUMBER`,
`tools/verify/verify-replay.mjs`): 360 more spans over every book, none
accepted as its own item's answer. The account is in
`docs/history/authoring-playbook.md`, "The replay floor, found at the
close-out".

`verify-section` passes on both pages.

### The reader's load

`data/corpus-words.json` recorded 17,712 words for a Calculus section author
who reads 79,040 (question 22). The record is brought up to date
with this commit; the reading files for the next mathematics book are built
before it starts.

### What each decision changed: the fixers' ledgers

#### AM1 — ledger

`W` = `/Users/derek/athenaeum-corpus-review`. Line numbers are after the last edit.

| decision | where (file:line after the edit) | what changed, in 25 words | the check you ran, and what it printed |
|---|---|---|---|
| 1. `M1a` 1, B, corrected | `docs/subjects/calculus.md:634-639` (ruling 57) | A new or edited item: multiple of π, ruling 90's form; π beside a number or radical, `evaluated-trig radians exact`; π in a denominator, `no-like-terms`. | `probe-answer.mjs --page` (V3 5.2) `--runs 3`, 30 cases, one verdict each: `\frac{1}{6}(8+3\pi)` against itself `form` under 90's form, `correct` under 252's; `2\tan\frac{\pi}{4}-\frac{\pi}{2}` `correct` under `no-like-terms`, `form` under 252's; `\pi\cdot8` `form` under both multiple-of-π forms |
| 2. `M1a` 2, B | `docs/subjects/calculus.md:1241-1243` (ruling 116) | After the first sentence: an unnamed region boundary is ruling 73, an unstated method ruling 80's 421; both stay unasked. | read rulings 73, 80, 116: 73 and 80 say what the new sentence says |
| 3. `M1a` 3, A | `docs/subjects/calculus.md:116-117` (ruling 2) | "(lint)" moved to the end of the sentence, so it covers both halves. | `grep -n legend tools/lint/lints.mjs`: the reverse check is in the file (`legendWithoutInfinity`), for a Practice group and for the body |
| 4. `M1a` 4, A | — | nothing edited: the rulings keep their order; regrouping waits for the next mathematics book. | — |
| 4. `M1a` 5, B | — | nothing edited: the two derived-page rules stay in "Source". | — |
| 4. `M1b` 3, A | — | nothing edited: the one-item rulings stay. | — |
| 4. `M1b` 4 | — | nothing edited: goes with `M1a` 4, A. | — |
| 4. `M2b` 4, B | — | nothing edited: the title "Notation the grader cannot take yet" keeps its words. | — |
| 5. `M1b` 1 | `docs/subjects/calculus.md:3771` (ruling 308) | "Typing sentences of chapter 7 go by class" is "Typing sentences go by class". Ruling 289 already done: its last sentence names 308's pair. | `grep -rnE "Typing sentences of chapter"` over docs, tools, data, the agent files: only the heading itself |
| 6. `M1b` 2, A | `docs/subjects/calculus.md:3959` (ruling 319's table) | `exact` only where the source prints the quotient unreduced; otherwise ruling 252's `no-like-terms`. | probe: `\frac{14}{2\pi}` for `\frac{7}{\pi}` `form` under `no-like-terms`, `correct` under `exact`. Raw CNXML of m54044: 14/(2π) for CP 7.15; 87, 89, 91 printed reduced |
| 7. `M2b` 1, A | `docs/architecture.md:334` ("The answer field and the grader"); `docs/subjects/math.md:2006` | The 14 notes moved, in order; one bullet of author orders stands where the first of them stood. | word diff of the moved text (1,956 words): one difference, `below)` is `in docs/subjects/math.md)`, because the bullet it points to stays |
| 8. `M2b` 2, A | `docs/subjects/math.md:1391` ("Figures in three dimensions"), 1664, 1842, 1853, 1872; `docs/architecture.md:581`; `docs/subjects/calculus.md:4218` | Space text in its own section after "Static figures"; four `###` headings are `##`; the snapshot paragraph is in architecture, "Change boundaries". | word diff of 2,886 and 99 words: two differences, both `above`, now `"Static figures", "…"`. Every line of the old `math.md` is in `math.md` or `architecture.md` but those, the headings' marks, and item 9's bullets |
| 9. `M2b` 3, A | `docs/subjects/math.md` ("Standing notes from the closures") | Three bullets cut; verbatim in `AM1-to-history.md`. | `docs/re-review/brief-math.md` already states two of the three in full; the request adds only the first (`AM1-elsewhere.md`, 14 and 15) |

##### Edits no decision named

| where | what and why |
|---|---|
| `docs/subjects/calculus.md:3784` (ruling 308) | "all 92 fill-in keys of the chapter" is "of Chapter 7": the heading no longer says which chapter. |
| `docs/subjects/calculus.md:3959` (ruling 319) | "(87, 89, and 91, printed reduced, stand as finished items)": without it the row would say the source prints them unreduced. |
| `docs/subjects/calculus.md:4229-4230` ("Figures") | "the list closing those paragraphs" is "that section's "It cannot draw"": the pointer before it now names a section. |
| `docs/architecture.md:336-338` | A two-sentence head for the new section: who it is for, and where the author's half is. |
| `docs/subjects/math.md:2006-2011` | The last sentence of the kept bullet points to the new section. |

The snapshot paragraph went to "Change boundaries" and not into "The answer
field and the grader": it is about the figure engine, and that section already
says how a pinned part is changed.

##### Checks before finishing

- `node --test tools/build/documentation.test.mjs`: 67 pass, 1 fails — "the
  pinned compute-engine version is stated identically everywhere", which looks
  for the moved sentence in `math.md` (request 1).
- `node --test tools/figures/space-figure.test.mjs
  tools/source/physics-reading.test.mjs`: 41 pass, 1 fails — "the gates read a
  space spec", which looks for the moved paragraphs in their old order
  (request 2). Run by hand as request 2 has it: every example builds.
- `node tools/build/corpus-words.mjs`: every document counted, every reader's
  list resolves.

#### AM2 — ledger

Paths are under `W/docs/`. `C/` = `briefs/calculus/`. Line numbers are of the files after the edit.

| decision | where (file:line after the edit) | what changed, in 25 words | the check you ran, and what it printed |
|---|---|---|---|
| D1, B (logs out, twenty instructions moved) | `C/run.md` 391–394; `C/kc-run.md` §5 (last section); the twenty places below | Both logs went whole to history; the instructions stand in their steps. Each heading stays with one line that points at `history/math.md`, which cites both. | Script, `<n>k` figures of each log paragraph against `history/math.md`: 9, 8, 4, 7, 2 absent there, none absent for `kc-run.md`. Log words: 2,583 and 1,718. Evidence holds. |
| D4, B (stories out of §1–§5) | `C/run.md`, the opening section and §1 (steps 3a–3c, 3e, 3f, 4, 8) to §5 (step 2) | 31 passages of single chapters cut to history; every imperative and the failing writings (`(1-2,1)`, `in^2/min`, `e^5x`, `[a,b]`) kept. | Script: every old sentence of the eight files searched in new files plus history; each miss is a sentence split at a cut or a change named below. |
| D2, B | status line at lines 3–5 of `C/run.md`, `kc-run.md`, `author.md`, `checker.md`; marks listed below | Four status lines; `[Calculus]` before each part only a Calculus volume needs. Nothing cut. | `grep "volumes are \*\*closed" history/math.md`: line 5269. Two table rows marked otherwise, see below. |
| D3 | none | Recorded only: the agents table and `recheck.md` are written when the kit is next used. | — |
| D5, B | `C/author.md`:241–242; gone from `C/run.md` §2 | The `space` caption sentence moved from the parent's recipe to the author's "Figures", after its first sentence. No word differs. | `render-figure.mjs space '{"caption":"hi",…}'`: `unknown key "caption"`. `grep caption author.md` before: nothing. |
| D6, B | `knowledge-check-playbook-math.md`:33–42 | A section the sets do not reach takes a keyed end-of-section exercise its page does not ask, in every math book. | Items by section on the six Calculus checks: lowest 1, none 0. Request 1 for the re-review brief that forbids it. |

##### D1: each instruction and the step it now stands in

"Word for word" compares with the log, or with the question's table where the log tells it in the past tense.

| instruction | now in | words |
|---|---|---|
| Primitive before the wave | `run.md` §1 step 3e (117) | word for word (log's first clause) |
| The drafter's probe file carries the verdict expected | §1 step 3e (112) | the table's sentence |
| A label the engine cannot draw; grep the footers after | §2 (199) | word for word; only the bold is new |
| A checker goes out when its author reports | §3 (220) | "that round" added: the sentence before it says the check follows the author's fix round, and "the moment its author reports" alone would contradict it |
| The parent recomputes a "corrected key" and a "grader gap" | §3 (224) | word for word |
| A sweep compares self-check identities | §3 (227) | word for word |
| A stem read for a missing given | §4, the paragraph on the order of two steps | word for word |
| A many-figure page against the page budget | §4 (294), before "Count the packets" | word for word |
| Footer-only edit or label round: emit and compare hashes | §4, last paragraph (343) | the table's sentence (it joins two log sentences) |
| Errata Clerk beside the blind solver | §5 step 2 (365) | "Once that list is given" added: the step also has the Clerk run beside the re-checker, because its list goes into the third fix round, before the solve |
| The parent computes every keyed answer, names a suspect without its value | `kc-run.md` §1 step 2 (77) | the table's sentence |
| The prep before the tree is ready; probe repeated | `kc-run.md` §1, opening (63) | word for word |
| Probe's keys as the rulings key them | `kc-run.md` §1 step 3 (89) | word for word |
| An exercise that fits two sections | `kc-run.md` §1 step 4 (107) | the table's sentence |
| Two checks as one wave | `kc-run.md` §2 (130) | "can run"; "one pool reading, one probe file, two run-facts files" kept from the log |
| Stem's object does not exist: left out | `kc-prompts/author.md` rule 5, second departure (81) | joined to the bullet by "So is" |
| "none" only when it is the key is a tell | same, rule 5 (69) | word for word; stands before "Three departures", being none of the three |
| Four-digit number in an exponent, no comma | same, rule 5 (71) | word for word, with ruling 125 |
| No neighbour's whole key in an option list | same, rule 6 (93) | the table's sentence, with the log's one instance |
| Both-branch `accept` probed with a learner's writings | `kc-prompts/checker.md` item 3 (59) | word for word |

`kc-run.md` §4 step 4 ended "or to §5 below"; it now ends at the prompt file.

##### D4: the words that changed around a cut

| place in `run.md` | change |
|---|---|
| step 3a | "under `interval`, no such token, `(1-2,1)` was taken" for the chapter's story |
| step 3b | "so typed differentials and a typed `in^2/min` failed behind 1,300 clean probes"; "`e^5x` is … , and the caret stays in a subscript" |
| step 8 | "Derek may" is kept (who may waive the split); his leave for one chapter went |
| §2, engine fix | "the count" → "the count of finished figures that moved": its antecedent was in the cut sentence |
| §3, corrected example | the story's order became the rule: "The re-checker derives the example from the raw CNXML before it opens the page, the run facts, or the check." |
| §4, first paragraph | "(every `[a,b]` was refused as typed, after three volumes of keys graded in LaTeX)" |
| §4, "Count the packets" | "to bind" → "so that each binds its graph": the graphs were named in the cut sentence |

The rule "Two sessions in one worktree" and the kit-change paragraph after it lost their chapters and dates.

##### D2: the marks

- `run.md`: the opening (7), the shared chapters (17), §1 steps 2, 4, 7, 8, §5 step 4. `kc-run.md`: the halves (17), the derived chapters (21). `author.md`: "Read first" 4 and 6. `checker.md`: the ruling list (49). `run-facts-template.md`: Book, Source bundle, PDF index, Footer, and `calculus-shared.mjs write` in the second-session section.
- **Not marked, though the question's table lists them**: `run.md`, "Two sessions in one worktree" and the paragraph after it, and the second-session section of the template as a whole. The table says of them "the same rules … (general)"; with their chapters cut they are general, and a mark would tell the next book to replace rules it needs.
- In step 4 the paragraph "Check each gate's scope when a book starts" is general too; the mark stands on the step's first bold opening only.

##### Edits no decision named

| where | what | why |
|---|---|---|
| `knowledge-check-playbook-math.md`:40–42 | The Calculus parenthesis now points at rule 3 only for a section whose page asks every keyed exercise | its old text gave the general rule as Calculus's alone |
| paragraphs around each cut | re-wrapped at the file's width; checked by script that no word moved | — |

### Text moved from the operative documents

#### AM1 — text cut

From `docs/subjects/math.md`, "Standing notes from the closures":

- **Do not "fix" deliberate conversions back.** An item authored as a
  `multiplechoice` because no token's feedback names its ask (the
  standard-form class, a quotient-to-a-power among fraction forms) is sound
  content converted deliberately.

From `docs/subjects/math.md`, "Standing notes from the closures", "Rulings on item shapes":

- **A multiple choice that exists only because the grader once could not
  take the answer** (interval notation, a union, a domain or range, a
  number, a function formula) is a fill-in again with the form on every
  endpoint; categorical multiple choice (yes/no, which graph, describe the
  transformation, a graph-read estimate, a pair that cannot be one entry)
  stays. An MC whose correct option prints the next item's key becomes a
  fill-in under the shape's token.

From `docs/subjects/math.md`, "Standing notes from the closures", "Rulings on item shapes":

- **A page whose footer says it omitted the source's figures** restores
  each worked example's graph and the concept figures the prose explains
  as `apfigure`s on the source window — never a Try It's or exercise's
  answer graph.

#### AM2 — text cut from the Calculus kit, verbatim

Suggested place: `docs/history/math.md`, one entry. The two logs stand first,
whole; the stories of single chapters follow in the order of the recipe.

##### From `docs/briefs/calculus/run.md`, "What the pilot cost" (the whole section)

Sections 2.1 and 2.2 (December 13, 2026), subagent tokens: authors 350k and
208k across three rounds each, checkers 183k and 330k, blind solver 143k,
errata Clerk 67k — about 1.3 million for two sections, before the parent.
Sections 2.3 to 2.5 the same day: authors about 430k, 319k, and 345k across
three rounds each, checkers 280k, 233k, 205k, the re-checker 216k, solvers
321k, errata Clerk 82k — about 2.4 million for three sections, before the
parent and the kit (the prep tool 174k, the axis-marks primitive 188k). A
section costs about 800k; a chapter of nine sections, about 7 million.
Chapter 3, nine sections (December 14, 2026), each agent's last reported
figure: authors about 350k, 120k, 315k, 325k, 300k, 305k, 310k, 290k, and
300k across two to four rounds; checkers 200k, 205k, 185k, 195k, 165k,
140k, 180k, 160k, and 165k; two re-checkers 230k and 125k; four solvers
180k, 135k, 110k, and 50k; the errata Clerk 185k — about 5.2 million,
before the parent and the kit (the grader agent 285k, the number-line path
primitive 115k).

Chapter 4, ten sections (December 14, 2026): about 6 million by Chapter 3's
rates; the figures the parent still held at close-out are in
`docs/history/math.md`.

Chapter 5, seven sections in two waves (December 20, 2026), each agent's
figure as written to `PARENT-NOTES.md` (an author's last round is missing
where it was not shown): authors about 505k, 200k, 160k, 315k, 315k,
325k, and 295k across two to four rounds; checkers 230k, 275k, 235k,
205k, 180k, 160k, and 195k; two re-checkers 260k and 125k; four blind
solvers 160k, 95k, 115k, and 55k (the fourth on five items changed after
the solve); the errata Clerk 115k and the prep Clerk 50k — about 4.6
million, before the parent and the kit (the engine agent 130k, the tools
agent more than 185k across its grader and lint rounds), about 4.9
million with it. A fifth solver, on 5.5's exercises 307 and 309 after
their options changed, cost 58k; the self-check record Clerk 60k; the
close-out documentation agent 190k.

Chapter 6, first wave, Sections 6.1 and 6.2 (December 20, 2026): authors
124k and 331k across three and four rounds (6.2 has 39 figures); checkers
241k and 337k; the re-checker 218k; the blind solver 134k (75 items); the
errata Clerk 70k — about 1.46 million, and 363k more for the kit (two
grader agents, the engine agent, two lint and tool agents).

Chapter 6, second wave, Section 6.3 alone (December 20, 2026): the author
229k across four rounds (30 figures); the checker 316k; the re-checker
188k; the blind solver 97k (30 items) and a second on one item 79k; the
errata Clerk 70k — about 980k. The parent made the kit's changes itself
(a lint narrowed, the engine's full-turn arc, the preview's bare media).

Chapter 6, third wave, Sections 6.4 and 6.5 (December 21, 2026): authors
158k and 227k across three rounds each (15 and 19 figures); checkers 262k
and 231k; the re-checker 171k; the blind solver 126k (53 items) and a
second on one reworded item 89k; the errata Clerk 66k — about 1.33
million. The parent made the kit's changes itself (two readings of the
source-key gate, three sound coincidences).

Chapter 6, fourth wave, Sections 6.6 to 6.8 (December 21, 2026): authors
158k, 308k, and 280k across three, two, and two rounds (15, 5, and 2
figures; 6.6's figure is its last shown, after a summary); checkers 271k,
227k, and 210k; the re-checker 134k; the blind solver 136k (90 items, none
solved twice); the errata Clerk 87k — about 1.81 million. No kit change
was needed: 26 rulings before the wave, every shape on the grader as it
stood.

Chapter 6, fifth wave, Section 6.9 alone (December 21, 2026; the Author
kind on Opus 5.6): the author 335k across three rounds (13 figures); the
checker 248k; the re-checker 105k; the blind solver 110k (29 items, none
solved twice); the errata Clerk 77k — about 875k. The parent made the
kit's change itself (the grader's reading of `\operatorname{csch}` and
`\coth^{-1}`).

Volume 2's pilot, Sections 3.1 and 3.2 (December 21, 2026): authors 294k
and 289k across four rounds each (2 figures and none); checkers 237k and
222k; the re-checker 114k; the blind solver 87k (72 items, none solved
twice); the errata Clerk 117k — about 1.36 million. Sections 1.1 and 1.2,
derived from Volume 1's 5.1 and 5.2, cost no agent. The parent made the
kit's changes itself (the shared-section tool, the map's per-book rule, two
heading lints, the prep tool's "Rule" title).

Volume 2, Chapter 3's second wave, Sections 3.3 to 3.7 (December 21–22,
2026): authors about 360k (and about 140k more after a summary), 343k,
272k, 339k, and 341k (and about 80k more) across four to six rounds (8, 1,
1, 6, and 9 figures); checkers 235k, 270k, 186k, 290k, and 196k; the
re-checker 228k; two blind solvers 126k and 110k (174 items, none solved
twice); the errata Clerk 139k — about 3.6 million. The fourteen derived
sections of Chapters 1 and 2 cost no agent. The parent made the kit's
changes itself (the shared-section tool's links, the replay's origin
lookup, the grader's unbraced function power).

Volume 2, Chapter 4, five sections in one wave (December 21–22, 2026),
each agent's figure as written to `PARENT-NOTES.md`:
authors 348k, 360k, 338k, 343k, and 359k across three to four rounds (4,
22, 3, 5, and 3 figures); checkers 217k, 242k, 225k, 261k, and 273k; the
re-checker 215k; the blind solver 186k (168 items) and a second on three
reworded items 91k; the errata Clerk 198k — about 3.65 million, and 564k
more for the kit (the grader agent 281k, the engine agent 283k), about 4.2
million with it. The parent made two small gate changes itself (the
source-key span reading, one sound coincidence). The close-out
documentation agent cost 214k.

Volume 2, Chapter 5, six sections in two waves of three (December 21,
2026): the prep Clerk 63k; authors 321k, 372k (and 214k more after
summaries), 340k, 307k, 316k, and 322k across two to three rounds (9, 3,
6, 2, 2, and 0 figures); checkers 313k, 295k, 203k, 218k, 219k, and 239k;
two re-checkers 167k each; two blind solvers 141k (143 items) and 115k
(131 items, two of them reworded); the errata Clerk 218k — about 4.55
million. The parent made the six grader changes and wrote the close-out
documentation itself. `probe-answer.mjs --file <cases>` needs `--runs <n>`
beside it.

Volume 2, Chapter 6, four sections in one wave (December 22, 2026), each
agent's figure as written to `PARENT-NOTES.md`: the prep Clerk 65k; authors
189k, 425k, 159k, and 225k across two to three rounds (4, 0, 5, and 3
figures); checkers 270k, 244k, 261k, and 310k; the re-checker 198k; the
blind solver 182k (171 items, none solved twice); the errata Clerk 191k —
about 2.7 million. The parent made the kit's changes itself (eight grader
changes found by the authors and checkers, three to the replay, the probe
tool's unknown-form answer) and wrote the close-out documentation. The
errata Clerk ran beside the blind solver, on other files.

Volume 2, Chapter 7, five sections in one wave (December 22, 2026), each
agent's figure as written to `PARENT-NOTES.md`: the prep Clerk 69k; authors
169k, 365k, 338k, 313k, and 206k across three to four rounds (19, 11, 21,
4, and 23 figures, and 16 graph options on each of 7.1, 7.3, and 7.5);
checkers 251k, 245k, 323k, 256k, and 146k; the re-checker 201k; the blind
solver 234k (185 items) and a second on two reworded items 59k; the errata
Clerk 160k — about 3.3 million, and 199k more for the kit (the engine
agent's `parametric` primitive 130k, the cone figures regenerated 69k).
The parent made the grader's change and two tool fixes itself and wrote
the close-out documentation. A chapter whose curves no primitive draws
gets its primitive BEFORE the wave: the engine agent ran beside the
rulings, and the authors drew every curve with it from their first draft.

Volume 3, Chapter 2, seven sections in one wave (December 22, 2026), each
agent's figure as written to `PARENT-NOTES.md`: the prep Clerk 50k and the
docs Clerk 73k; authors 193k, 265k, 219k, 239k, 308k, 187k, and 217k
(2.7's last round not shown); checkers 326k, 261k, 256k, 278k, 324k, 279k,
and 260k; the re-checker 328k; three blind solvers 139k, 149k, and 169k
(351 items); the errata Clerk 255k — about 4.65 million, and 862k more for
the rest (the rulings drafter 335k, the grader agent 305k across four
rounds, the engine agent's `space` primitive 99k as last shown, the two
Clerks above), about 5.5 million with them.

Volume 3, Chapter 3, four sections in one wave (December 22, 2026), each
agent's figure as written to `PARENT-NOTES.md`: the prep Clerk 80k; authors
164k, 149k, 298k, and about 470k (3.4, across two summaries; 3, 3, 10, and
16 figures) in two to six rounds; checkers 342k, 352k, 320k, and 160k; the
re-checker 345k; three blind solvers 107k, 86k, and 98k (148 items, none
solved twice); the errata Clerk 171k — about 3.06 million, and about 815k
more for the kit (the grader agent 230k across four rounds, the engine
agent more than 205k across three, the rulings drafter more than 96k, the
docs Clerk 99k, the browser agent 105k), about 3.9 million with it. What
kept it short: the drafter's probe file carried the verdict expected of
each case, so every grader round was re-proved by one command; a checker
went out the moment its author reported, not when the wave did; each page
went to its own solver as its last figure round closed; the errata Clerk
ran beside the re-checker. A label the engine cannot draw (a letter
subscript, bold, italic) is an engine change with a lint, asked for the
moment an author reports the workaround — and after it lands, grep the
chapter's footers for a clause that excuses the old limit. After a label
round that follows the solve, emit the page again and compare hashes
before the merge (3.4: unchanged).

Volume 3, Chapter 4, eight sections in two waves of four (December 22, 2026),
each agent's figure as written to `PARENT-NOTES.md`: authors 300k, 204k,
153k, 246k, 190k, 255k, 201k, and 153k across two to four rounds (16, 8, 7,
8, 6, 7, 14, and 3 figures); checkers 93k, 361k, 143k, 287k, 151k, 111k,
107k, and 365k; two re-checkers 300k and 262k; eight blind solvers, one a
page, 81k, 76k, 89k, 82k, 87k, 89k, 89k, and 75k (319 items), and a second on
one reworded item 68k; the errata Clerk 212k — about 4.83 million. The kit:
the rulings drafter 300k, the engine agent 358k across five rounds, the
grader agent about 457k across five, the lint agent 102k, a second tools
agent 159k, the browser agent 186k, the prep Clerk 89k — about 1.65 million.
With the close-out Clerk 72k and the documents agent 292k, about 6.85
million. What the run adds to the recipe: the drafter's probe file grew with
every grader round (1,135 cases to 1,609) and re-proved each one; a new
shape is typed as well as probed (§1 step 3); the parent recomputes a
"corrected key" and a "grader gap" itself before it passes either on (393's
3366 and 357's unworked value were both wrong, and both came back from
checkers); and a word problem's stem is read for a missing given before the
solve (4.4's 197, the one item solved twice).

Volume 3, Chapter 5, seven sections in two waves (December 23, 2026), each
agent's last figure as written to `PARENT-NOTES.md`: authors 358k, 341k,
342k, 324k, 325k, 214k, and 366k across four to seven rounds (14, 29, 22, 16,
21, 13, and 30 figures); checkers 269k, 367k, 344k, 253k, 146k, 169k, and
308k; two re-checkers 206k and 188k; seven blind solvers, one a page, 101k,
98k, 100k, 98k, 118k, 88k, and 101k (289 items); two errata Clerks 188k and
265k — about 5.68 million. The kit: the prep Clerk 84k, the rulings drafter
259k, the engine agent 358k across seven rounds, the grader agent 344k and
150k across two, the lint agent 103k, the browser agent 147k — about 1.45
million. With the close-out Clerk 97k and the documents agent 356k, about 7.6
million. What the run adds to the recipe: a figure-heavy chapter spends its
fix rounds on figures (145 figures, three rounds a page); the second wave's
authors were launched when the first wave's pages were final, and its three
first checks found nothing wrong and nothing unfaithful beyond two
undisclosed rewordings.

Volume 3, Chapter 6, eight sections in two waves of four (December 23, 2026),
each agent's figure as written to `PARENT-NOTES.md`: authors 267k, 570k, 421k,
274k, 290k, 314k, 242k, and 547k across three to four rounds (15, 14, 13, 21,
9, 37, 13, and 10 figures; 6.6's last trim not shown); checkers 158k, 225k,
132k, 152k, 184k, 216k, 169k, and 229k; two re-checkers 186k and 287k; eight
blind solvers, one a page, 86k, 100k, 102k, 101k, 82k, 132k, 104k, and 91k
(289 items), and a ninth on one reworded item 83k; two errata Clerks 261k and
310k — about 6.32 million. The kit: the prep Clerk 84k, the rulings drafter
281k, the engine agent 643k across five rounds, the grader agent 332k across
three, the lint agent 130k across two, the Source-note sweep 95k, the browser
agent 190k — about 1.76 million. With the close-out Clerk 130k and the
documents agent 179k, about 8.38 million. What the run adds to the recipe: a
sweep of finished pages compares self-check identities as well as graded ones,
because `solve:emit` does not emit self-checks and only `baseline:update`
refuses the difference; and a page with many figures is measured against the
build's page budget before its solve (6.6, 37 figures, was over it at
close-out).

Volume 3, Chapter 7, four sections in one wave (December 23, 2026), each
agent's last figure as written to `PARENT-NOTES.md`: authors 155k, 133k,
306k, and 184k across four to five rounds (2, 0, 13, and 1 figures); checkers
319k, 280k, 107k, and 287k; two re-checkers 141k and 178k; four blind
solvers, one a page, 77k, 76k, 85k, and 57k (111 items, none solved twice);
the errata Clerk 209k — about 2.59 million. The kit: the prep Clerk 94k, the
rulings drafter 219k, the grader agent 271k across two rounds, the field
agent 260k across three, the browser agent 236k across two — about 1.08
million; with the documents agent 239k, about 3.91 million. No close-out
Clerk ran. The parent narrowed two lints itself
(`solutionPin`, the end-matter lint). What kept it short: 21 rulings and
325 probe cases before the wave, a chapter of 16 figures, each page sent
to its own solver as its last fix landed, and the errata Clerk and the
browser agent beside the second re-checker (the browser agent too late, as
§4 now says). What the run adds to the
recipe: the typing sentences ruled once and by class (§1 step 3), a draft
ruling read against the standing ones (§2), a kit agent's lint read against
the draft's pins (§1 step 3), and a second derivation for a corrected
worked example (§3). A footer-only edit that lands during a page's solve is
still followed by an emit and a comparison of hashes before the merge
(7.1). And the keys are typed by their hints before the solve (§4): typed
beside it, they cost 80 re-keyed items and a third round for the field and
the grader agents.

##### From `docs/briefs/calculus/kc-run.md`, §5 "What the runs measured" (the whole section)

**Volume 1, chapters 1–3 (December 21, 2026; the pilot, run from the math
playbook with Chemistry's recipe as its shape).**

- **The keys were right; the findings were placement and disclosure.**
  Three checkers and the blind solver agreed with all 46 keys. What the
  checkers changed: two domain-and-range items on $\ln(x-5)$ moved from
  1.1 to 1.5 and the tangent line to $x+e^x-1/x$ from 3.1 to 3.9 (rule 2
  now says how to place such an item); the head's "every question comes
  from the review exercises", untrue once 3.8 took its exception; a table
  printed without its title.
- **Three keyed pools of 13, 12, and 13 gave 18, 12, and 16 items** over
  19 sections; one keyed exercise was left out (answers that are calendar
  dates). Every section but 3.8 had a keyed review exercise.
- **3.8 broke three rules at once**: no keyed review exercise, every keyed
  section exercise already on the page, and a lint against repeats. The
  item is the printed $\tfrac{dy}{dx}$ of a keyed section exercise at a
  point of its curve.
- **All six keyed true/false statements of the three chapters are false.**
  Kept as keyed.
- **The grader, probed before the wave, took three kinds of wrong answer**
  and was changed (`check-answer.mjs`, `agreesBeyondABar`, with tests): an
  answer equal to the key only up to $x=9$ against a key with a radical or
  under `plus-constant` (the sampler stopped at its first three or four
  points, all below 9); `|x|\sec^2x` for `x\sec^2x`; and `|x|` for `x`
  beside a radical and a trigonometric or inverse trigonometric function.
  The one limit that stood then — `|x|` for `x` against a purely algebraic
  key with a radical, by the algebra books' nonnegative convention — was
  closed the same day: the book is listed in `data/grader.json`
  (`realVariables`), and a probe given `--page` grades by that rule.
- **`calculus-prep.py pages` did not render the review set** and the first
  run facts named the wrong pages for all three chapters; it now writes
  `r-NNN.png` and the key's overflow page.
- **Costs**: three authors 191k, 215k, and 218k tokens in one round each;
  three checkers 144k, 140k, and 187k; the blind solver 62k (46 items) —
  about 1.16 million, before the parent, about 25 minutes of agent wall
  time.

**Volume 1, chapters 4–6 (December 21, 2026; the first run by this recipe).**

- **The recipe held; three lines of it were wrong and are corrected**: a
  table's title and source line are printed only where the source prints
  them; the checker brief named sympy, which is not installed; and the
  close-out said the cover lists the check, which no book's cover does.
- **A printed key was wrong**: the 1980 cost of RAM omits the \$12 the
  exercise gives. Author, checker, and solver each reached 6,328,125 from
  the stem.
- **A pool of one skill overfills its section.** Chapter 4's two interval
  exercises have four keyed parts each and the author asked all eight under
  4.5; the parent kept two of each. A multipart key is selected for
  coverage, and the run facts say how many parts before the wave.
- **An option list can print a neighbour's whole key**: the zeros choice
  for $1/(x(x+1)^2)$ offered $x=-1$ and $x=0$ above the fill-in keyed
  `x=-1,x=0`. And where "none" is offered only when it is the key, it is a
  tell: one item gets it as a distractor.
- **An exact key can need an antiderivative the volume never teaches**
  (6.4's arc length and surface area). With no hint to carry it, the stem
  gives it as a fact.
- **The solver's one flag was a stem the source words ambiguously** (walls
  that "move toward each other at 0.25 m/sec"). The printed key settles the
  reading; the stem states it; a second fresh solver takes the reworded
  item.
- **Section 6.7 had no keyed review exercise**, as 3.8 had none: one
  exception a page is the pattern, not the accident.
- **Costs**: three authors 256k, 181k, and 203k tokens in one round each;
  three checkers 166k, 137k, and 182k; the blind solver 69k (61 items) and
  a second on one item 42k; the errata Clerk for both checks 103k — about
  1.34 million, before the parent.

**Volume 2, chapters 1–4 (December 22, 2026; the first check with derived
chapters).**

- **Two of four chapters were derived**, not authored: 39 of 68 items came
  from Volume 1's check by `check-block`, at no agent cost.
- **Six of 25 printed answers were wrong** (one in Chapter 3, five in
  Chapter 4). The parent's own computation of every keyed answer while it
  read the pool flagged all six before the wave; the run facts named them
  as suspected, without the parent's values, and each author recomputed.
- **A true/false the blind solver answers the other way is withdrawn**
  when its verdict turns on how strictly the statement is read (Chapter
  4's 265). The checker's "true, in the section's sense" was the earlier
  sign; a checker now reports such a verdict as a finding.
- **A "differs only past a point" probe needs its kink inside the key's
  real domain and before the key outgrows the tolerance**: at 1 or 2, not
  at 9, for a logarithm keyed without bars or a key in $e^{3x}.$
- **A stem that groups a four-digit number** the learner types inside an
  exponent says to type it without a comma (ruling 125); the author's
  probe had no comma case.
- **Costs**: two authors 224k and 258k tokens; two checkers 149k and 163k;
  the blind solver 54k (30 items); the errata Clerk 121k — about 970k,
  before the parent.

**Volume 2, chapters 5–7 (December 22, 2026; three authored chapters).**

- **The prep can be done before the tree is ready.** The pool, the page
  renders, the probe, the run facts, and the filled prompts touch only the
  scratchpad; the probe is repeated once the grader it read is committed.
- **Every section had a keyed review exercise**, the first check with no
  exception under rule 3. One keyed exercise fits two sections (a series
  that telescopes and also yields to limit comparison): the run facts
  place it where a section would otherwise be empty, and say so.
- **Six source defects, all seen by the parent's own computation on the
  first reading** and confirmed by author and checker: two sequences
  keyed in two senses of "monotone", a sequence that is not real, a
  factorial without its parentheses, an area for a region the stem never
  names, and an orbit whose printed numbers do not follow from its stem.
- **A form the parent prints in a ruling can give an answer away**: a
  coefficient list that stops at the polynomial's degree, a parabola pin
  that names one orientation. An author's "Decisions for the parent" is
  where both were caught.
- **A probe of an equation key includes a bar on one variable**
  (`|y|` for `y`): the grader compared two equations at positive points
  only and took it; changed, with a test.
- **An `accept` list for a both-branch key is probed with the writings a
  learner solves to**, not only the ones the author thought of: the
  checker found six right writings refused.
- **Costs**: three authors 236k, 196k, and 253k tokens, one round each;
  three checkers 191k, 153k, and 224k; the blind solver 58k (47 items);
  the errata Clerk 77k — about 1.39 million, before the parent.

**Volume 3, chapters 1–4 and 5–7 (December 23, 2026; both checks in one
session, six authors launched together).**

- **Two checks run as one wave.** One pool reading, one probe file, two
  run-facts files, six authors at once, each checker launched as its
  author reported; Chapter 1's block was derived. The parent ruled each
  report into the run facts before that chapter's checker started.
- **The keys were right: 104 of 104 at the blind solve** (59 and 45), no
  item solved twice, after six checkers agreed with every key. Checkers
  changed four things: an `accept` for a region typed with its lower bound,
  "exact coordinates" on two points, and two Source-note wordings.
- **Three sections had no usable keyed review exercise** (4.1, 5.1, 7.4):
  one took unasked section exercises, two the evaluated form of rule 3 (a
  formula at one $n$; one coefficient of a printed series).
- **Eleven printed answers or stems were unsound, every one seen by the
  parent's own computation on the first reading** and withheld from the
  run facts as a value. Two exercises were left out because the stem's
  object does not exist (a cone and a plane that do not meet; a "solid"
  whose planes cross inside it).
- **A probe case written against a ruling is the probe's fault.** The
  parent's pre-wave file keyed three vectors in i, j, k with no token,
  which ruling 178 forbids, and spent an hour on the `|y|` such a key
  takes. Write the probe's keys as the rulings key them.
- **Two grader gaps were real**, both found on the pendulum's key by its
  author and its checker: `\theta(t)=\theta_0\cos(…)` refused (the label's
  letter was counted in $\theta_0$), and `|\theta_0|` taken for
  $\theta_0$ (a fourth variable was never sampled below zero). Each is
  closed with tests, the probe files run again, and the tree replayed.
- **A footer can decide an option by naming the exercise it splits.** The
  first draft said which equation has a characteristic equation and which
  field has a potential; a footer names the kind of exercise, not the one.
- **A check carries one typing line under its head** (ruling 308's pair):
  with no hints, nothing else on the page says how to leave an exponent.
- **The exact-value pin on a point** was missing on two items and the lint
  skipped any key with a comma; it now reads a point or bracket vector by
  its members, and one finished item (3.2) took the pin and a fresh solve.
- **Costs**: six authors 366k, 223k, 351k, 348k, 366k, and 358k tokens, one
  round each; six checkers 170k, 167k, 177k, 138k, 184k, and 187k; two
  blind solvers 68k and 65k and a third on one item 63k; the status Clerk
  78k; the errata Clerk as the history entry records — about 3.3 million
  before the parent and the errata.

##### From `docs/briefs/calculus/run.md`, the stories inside the steps

###### opening section

> **Two sessions in one worktree** (Volume 2's Chapters 3 and 4, December
> 21–22, 2026).

> From Chapter 4's side of that run:

###### §1 Prep, step 3a

> Volume 2's Chapter 6 ruled intervals under `interval`, no such
> token, and 6.1's author found `(1-2,1)` taken.

> in Volume 3's Chapter 5 a "grader gap" on
> exchanged names was the probe's own, run without the question.

###### §1 Prep, step 3b

> so in Volume 3's Chapter 4
> typed differentials and a typed `in^2/min` failed behind 1,300 clean
> probes, on finished books too.

> for Volume
> 3's Chapter 7 a field agent typed the chapter's shapes before the wave
> and found that `e^5x` is $e^5x$ (an exponent takes one digit) and that
> the caret stays in a subscript, and then that a touch device had no
> subscript key at all and an `e` key on which the exponent key raised
> nothing.

###### §1 Prep, step 3c

> In
> Chapter 7 they were ruled in pieces — by key, then by class, then with
> letter exponents, then with roots — and that cost three rounds of hint
> edits on four pages.

###### §1 Prep, step 3e

> In Volume 2's Chapter 5 the parent's patch for a variable exponent
> refused `(-1)^{n-1}` for `(-1)^{n+1}` — a shape its own first probe file
> held — and its comparison of infinite series took a finite sum of the
> same twelve terms; a checker and a re-checker found them.

###### §1 Prep, step 3f

> Chapter 7's
> `solutionPin` asked every `general-solution` stem to open "Enter the
> general solution", and the draft's own rulings 312, 324, and 325 pinned
> "Enter the solutions", "… in closed form", and "Enter every power series
> solution"; the parent narrowed it, with tests, to the two clauses the
> grader holds a response to.

###### §1 Prep, step 4

> the exact-pin lint covered Volume
> 1 only until Volume 3's Chapter 6, where 6.2 had three stems without
> "Enter the exact value." that a checker found by eye.

###### §1 Prep, step 8

> Chapter 4 ran ten authors in one wave and met the usage limit twice
> mid-run;

> (Volume 3's Chapter 5: 5.5 to 5.7
> went out while 5.1 to 5.3 were being solved)

> Derek
> may: for Volume
> 3's Chapter 2, seven sections (December 22, 2026), he said "Don't split
> in waves either and you can use more agents at one time". That was his
> instruction for that run, not a change of this rule.

###### §2 The wave

> Chapter 4's cost could not be totalled, because the
> figures lived only in the parent's context and a summary dropped them.

> In Volume 2's Chapter 4 three of the
> parent's own rulings contradicted the book's: two set ruling 7 aside
> (unkeyed exercises keyed to fill 4.4, and 4.5's 212 for a second verdict)
> and one ruling 52 (the "never" exercise of 4.1's time set given its own
> component). Checkers found the 4.1 and 4.4 ones after the pages were built
> on them.

> Chapter 7's draft gave 111's series choice three one-feature
> distractors and cited ruling 135; ruling 145, the 2 by 2 for a series
> choice, was not cited, the parent ruled "keep the draft's distractors",
> and 7.4's checker found the key given away twice over.

> In Volume 3's Chapter 5 seven rounds changed 36 finished
> figures of about 3,200 (tick digits set clear of their ticks, a hidden edge
> shared by two faces drawn once), all accepted from the sheets.

> in Chapter 6
> two rounds of one label rule re-set finished figures, 115 and then 198 of
> 3,260, and the parent viewed before/after sheets of both.

###### §3 The independent check

> and two checkers of Volume 3's Chapter 6 read them first.

> In Chapter 6 the form of a Source note became a lint,
> and 526 notes on finished pages stood in other forms.

> (Volume 3's
> Chapter 5: "Static figures" and the cited rulings, whole)

> Chapter 6's first wave held the solve, the re-checker sent back
> eight figure findings (one on a figure above a graded item), and no item
> was solved twice.

> In
> Chapter 7 the checker of 7.3 found the sign of $x'(0)$ wrong in the
> motorcycle example; the parent recomputed it and corrected the page, and
> the re-checker was told to derive the example from the raw CNXML before it
> opened the page, the run facts, or the check. It agreed.

> (Chapter 5: five items of 5.1 and 5.2)

###### §4 The blind solve

> (the completion audit found every
> `[a,b]` refused as typed, after three volumes of keys graded in LaTeX)

> In
> Volume 3's Chapter 7 the browser agent ran beside the solve; it typed all 92
> fill-in keys as the hints said and a dozen failed (a fraction in a
> parenthesized exponent, a one-digit exponent in a denominator), so the typing
> sentences changed after the solve, and a fill-in's hint is in its identity: 80
> of 111 items were re-keyed and their answers carried by hand.

> in Volume 3's Chapter 5, 5.3 emitted 41 of 42 because two
> stems over two graphs were the same and neither bound its graph.

> (Volume 3's
> Chapter 2: three, divided by pages)

> (Volume 3's Chapter 4: 4.5 and 4.6 went before 4.7 and 4.8)

> 6.3's prompt gave `\frac{15\pi}{2}` as its example, which was
> Checkpoint 6.12's key, and that item went to a second fresh solver.

###### §5 Close-out, step 2

> In Volume 3's Chapter 5 it
> dismissed one that an author had claimed and a checker confirmed: the bar
> in 5.2's description of $D_3$ is in the CNXML as
> `<menclose notation="left">`, and only the preview drops it; the page's
> footer clause came out.

## The corpus review: the Calculus rows of `CLAUDE.md` (December 29, 2026)

Derek decided the last open item that reaches this shelf: the two Calculus
rows of `CLAUDE.md` say that Calculus is finished, that an edit to one of
its pages or checks follows `docs/re-review/README.md`, and that the kit is
the model for the next mathematics book, as `docs/briefs/calculus/run.md`
and `kc-run.md` already open. The account is in
`docs/history/authoring-playbook.md`, "The corpus review: the two open items
decided, and the merge (December 29, 2026)".
