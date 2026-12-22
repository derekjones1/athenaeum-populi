# OpenStax Mathematics — subject playbook

The subject-specific rules for the four OpenStax math books: **Prealgebra
2e, Elementary Algebra 2e, Intermediate Algebra 2e, and Precalculus 2e.**
`docs/authoring-playbook.md` is the shared core and governs every book; this
document adds KaTeX notation, the `answerForm` grading vocabulary, and the
`graphplot` and graph-core figure rules. Read both before authoring a math
section. The Calculus volumes add a book file,
[`calculus.md`](calculus.md), which wins where it differs.

Prealgebra 2e re-reviewed to the A&P standard, completed September 27, 2026.
Elementary Algebra 2e re-reviewed to the A&P standard, completed September 28, 2026.
Intermediate Algebra 2e re-reviewed to the A&P standard, completed October 4, 2026.
Precalculus 2e re-reviewed to the A&P standard, completed October 12, 2026.

## Writing patterns

- **Math:** KaTeX — `$...$` inline, `$$...$$` display (multi-line `$$` fenced on
  their own lines). Group digits with `{,}` in **every number of four or more
  digits**: `$1{,}000$`, `$37{,}519{,}248$`. Four-digit calendar years are the
  one exception and stay bare (`$2012-2009$`), as figure axes take
  `xTickGrouping: false`. Group four-digit numbers in prose and Markdown
  tables too, with an ordinary comma (`2,160`). An ungrouped run of
  four or more digits inside math is a lint error, but the lint skips values in
  the 1000–2099 band (it cannot tell a year from a quantity), so that case is
  on the author — except that a band value an exercise or a paragraph prints
  grouped once is grouped everywhere that exercise or paragraph prints it in
  math (lint: unless its closing asks a year or its prose prints the value as
  a year).
  Plain prose numbers need no `$`. A literal dollar sign (money) is `\$`, and
  it only works in prose or inside a `$$…$$` block — inside inline `$…$`
  Hugo's passthrough ends the run at the escaped dollar. Write money amounts
  outside the inline math (`\$10{,}000`), or name the unit in the sentence.
- **Fractions: `\tfrac` everywhere** — inline, in **Check:** sentences, and
  inside `$$` arrays. `\dfrac` is banned and plain `\frac` inside an array
  renders too tall; the lint enforces both. Nested fractions use `\cfrac` in a
  display block.
- **Absolute value in a table row: `\lvert`/`\rvert`, never `|`** — Goldmark
  splits a table row into cells on `|` before it parses inline math, so a
  body row grows phantom columns and a header row degrades the whole table to
  raw pipes. Write `$f(x)=\lvert x\rvert$` and
  `$6\left\lvert xy\right\rvert$`. The lint enforces this on any line that
  begins a table row.
- **A sign after an opening bar or `\ldots`: `\lvert -5\rvert`, `\ldots {-3}`**
  — KaTeX's `|` is an ordinary symbol, so `$|-5|$` renders "| − 5|" with the
  sign spaced as subtraction (`$|a|-|b|$`, a minus after a CLOSING bar, is
  correct and stays). The lint rejects both shapes in every math span.
- **Worked-example step tables:** align relations with `\begin{array}{lrcl}`,
  rows `explanation & LHS &=& RHS \\[4pt]`. Separate steps with `\\[4pt]` (the
  lint rejects bare `\\` in `{lrcl}` arrays).
- **Carries and borrows sit on their digit:** `\overset{1}{3}\overset{1}{2}4`
  in a `{r}` array. A separate row of `{}^{1}` marks is right-aligned against
  the row below and lands over the wrong columns without an error (the lint
  rejects it).
- **Prose inside math needs TeX spacing:** ordinary spaces outside
  `\text{...}` disappear. Write `\text{If }n^2=m` or
  `\text{If}\ n^2=m`, and use `\ ` between adjacent text commands. Never rely
  on source whitespace in `\text{If} n`, `m \text{is}`, or
  `\text{square}\text{root}`. The lint catches high-confidence joins; the
  rendered page is the final check.
- **A bare command word in math (`checkmark`, `cdot`, `frac`) is a lint
  error.**
- **`\sqrt` followed by two or more unbraced digits is a lint error** —
  `\sqrt17` renders and grades as $\sqrt1\,7$; write `\sqrt{17}`. `\sqrt3x`
  stays legal (it is $\sqrt3\,x$).
- A literal `{` in prose is harmless in Hugo — only `{{` starts a shortcode.
  Set notation like `{3, 6, 9}` is fine in prose (math sets read best as
  `$\{3,6,9\}$`).

## Fill-in answer shapes and re-expression (`answerForm`)

These rules extend the core's `fillin` usage block.

When a prompt asks for an unordered collection of roots or solutions, add
`answerMode="unordered"`:

```
{{</* fillin
  question="Solve $x^2=9$. Enter both solutions, separated by a comma."
  answer="-3,3"
  answerMode="unordered"
  answerDisplay="$x=-3$ or $x=3$"
  hint="Use the Square Root Property and include both signs."
*/>}}
```

Use this mode only when order has no mathematical meaning. Ordered pairs,
ordered triples, coordinate lists, sequences, and prompts that explicitly ask
for larger-first/smaller-first order keep the default ordered grading.

The lint enforces that the ordered/unordered choice is deliberate for every
comma-separated answer:

- A bare list graded in order must **tell the learner the order** in the
  question — an explicit direction ("least to greatest", "the y-intercept
  first") or an instruction that names the quantities ("Enter the length and
  width, separated by a comma"). If the question gives no order, add
  `answerMode="unordered"` or rephrase.
- A list of variable equations (`answer="x = 2, x = 3"`) is a solution set —
  it always needs `answerMode="unordered"`. The grader unwraps `x = 2` per
  member (a learner may type `2, 3` or `x=3, x=2`) and rejects a wrong
  variable.
- A solution set of ONE member takes no mode: the lint refuses
  `answerMode="unordered"` on a key with no top-level comma. The grader
  grades such a key as the same key with no mode (it answered `incorrect`
  to the key itself until December 14, 2026), so a set whose size the
  question does not give away is keyed as its one member.
- An answer whose commas all read as digit grouping (`answer="40,100"`) is
  graded as the single scalar 40100 — write the scalar without commas and put
  the grouped form in `answerDisplay`.
- Inside any list answer, write members without digit-grouping commas
  (`1536`, not `1,536`); learners may still type either form.
- **A letter against a number key is `form`**. When the key is one finite
  number and writes no letter (digits, π, $e$, $i$, radicals, logarithms and
  trigonometric functions of numbers; a `f(6)=` label aside) and the
  response, after its label, holds a free variable, the verdict is `form`
  whatever the response's value — "That still has a letter in it — the
  answer is a number." So `x^{1/\ln(x)}` against the key `e`, an identity
  typed against its constant (`\sin^2x+\cos^2x` against `1`), and a
  formula not yet evaluated (`\frac{1}{2\pi r^2}` against
  `\frac{1}{72\pi}`) are none of them `correct`. Left as they were: a
  numeral with a unit (`5\text{ cm}`, `5m`, `\frac{4800}{s}`), a numeral
  times one letter (`5x`), a list, an equation other than a label
  (`2x=10`), a key that is a sum in $\Sigma$ notation or `\infty`, and every
  measured quantity, graph reading, and charge *(December 14, 2026)*.
- **A ± response is the set of its two branches**. Each comma-separated member
  holding exactly one `\pm` (or `\mp`, `±`) is read as its minus and plus
  branches — `\pm4`, `x=\pm4` (the label stripped as usual),
  `-4\pm3\sqrt{3}`, `\frac{-3\pm\sqrt{201}}{8}`, `(\pm4,0)`, `\pm2,\pm3` —
  and graded against a list key with that many members AS A SET, whatever
  the `answerMode`: the ± states no order. The key's `answerForm` applies to
  each branch as to a typed member (`-4\pm\sqrt{27}` and `\pm\sqrt{50}` are
  `form` under `simplified-radical`). A ± response against any other key (one
  value, a list of another size, an interval) is `incorrect`; a member with
  two ± is not expanded, except a point with at most one `\pm` in each of two
  or three coordinates: `(\pm3,\pm4)` is its four sign combinations, and a
  key listing only correlated points (`(2,3),(-2,-3)`) still refuses it. A
  `\mp` beside a `\pm` pairs the signs: `(\pm a,\mp b)` is two points. Key
  the pair as the two members (`-4,4`), never with `\pm`. MathLive types ± as `\pm` (inline `+-`, shifted minus key).

**Re-expression prompts need `answerForm`.** Value grading accepts any input
mathematically equal to `answer`, so a prompt that asks the learner to restate
a printed value in another form — simplify a fraction, convert a percent to a
decimal, write a prime factorization — is passable by retyping the printed
subject: `86` passes "Find the prime factorization of $86$". No choice of
numbers avoids this; only grading the shape does:

```
{{</* fillin
  question="Simplify: $-\tfrac{40}{88}$."
  answer="-\tfrac{5}{11}"
  answerForm="lowest-terms"
  hint="Divide out the common factor of $8$."
*/>}}
```

`answerForm` is a space-separated set of requirements, all of which must hold
("convert to an improper fraction in lowest terms" composes the two tokens it
names):

| Token | Requires |
|---|---|
| `fraction` | written as $\tfrac{a}{b}$, not a decimal |
| `whole-number` | a COUNT: digits only, with no decimal point — for "how many significant figures", "how many protons", where the key is an integer and the stem prints the same value as a decimal (`2.0` retyped against the key `2` is `form`, "as a whole number, with no decimal point"). Refuses unworked arithmetic as `decimal` does; a list of counts is held to it member by member |
| `decimal` | a plain decimal numeral; a three-sided estimate key (`6<\sqrt{38}<7`) exempts its given middle, and `\sqrt{36}<\sqrt{38}<\sqrt{49}` is `form`. Against a rounded key (`-0.5926`), an exact writing with no decimal point that rounds to it at the key's places (`-\frac{16}{27}`) is `form`, told to round; one that does not round to it stays `incorrect` |
| `percent` | ends with the $\%$ sign — for "enter the percent, including the % sign" asks, where $0.62$ and $62\%$ are the same value; a bare `4.5` against `4.5\%` is `form`, and a fraction or mixed-number percent (`33\frac{1}{3}\%`, `\frac{100}{3}\%`) is a readable value that passes |
| `rational-exponent` | the WHOLE response is `coefficient? base^rational`, one term and one factor, the exponent a non-integer *by value* ($^{2/2}$ is the integer 1) and the base a variable or a group holding one — the radical→exponent conversions are value-identical by design. The exponent fraction is in lowest terms ($x^{\frac{2}{4}}$ fails against $x^{\frac12}$); a retyped group power (`(32x^{\frac13})^{\frac35}`) and a decimal exponent fail |
| `radical` | the WHOLE response is `coefficient? \sqrt[n]{radicand}`, one term and one factor, no exponent on the radical, an integer index $\ge 2$, and a variable in the radicand — the mirror conversion. The radicand's numeric work is finished (no common integer content across a fraction bar, no bar over 1, no fraction inside a fraction's half, no two numerals in one term, no decimal, no zero term: $\sqrt{\tfrac{3V}{12\pi}}$, $\sqrt{\tfrac{V}{\frac13\pi\cdot12}}$ fail), but a perfect power stays legal — so a source key such as $\sqrt{\tfrac{V}{4\pi}}$, which `simplified-radical` refuses for its 4, declares `radical` |
| `exact-log` | the WHOLE response is `integer? logarithm` or `\frac{logarithm}{logarithm or integer}`, optionally plus or minus one integer (in either order: `2+\ln9`), each logarithm taking a single variable, a numeral whose logarithm is irrational (`\log 100` fails), or a finished numeral fraction — integer halves in lowest terms, or a simplified numeral root over an integer or the reverse (`\ln\frac{1}{\sqrt2}`, `\tfrac12\ln\tfrac12`) — **and no decimal point anywhere**; the minus may sit on the numerator's logarithm (`\frac{-\ln 2}{2}`) but not twice or in the denominator, and the integer company is never 0 — for "enter the exact answer" asks whose key is a logarithm |
| `exact-radical` | the WHOLE response is `coefficient? \sqrt[n]{radicand}` with no decimal point anywhere, and `simplified-radical` besides — for "enter the exact form" asks whose key is a radical. `simplified-radical` alone cannot serve them: it passes any response holding no radical, including a rational approximation $\tfrac{1140175425099138}{100000000000000}$ |
| `exact` | no decimal point anywhere in the response, and nothing else — for an "in exact form" ask whose answer is a CONTAINER with no single shape: "Enter both solutions in exact form" keyed $(-\sqrt3,0),(\sqrt3,0)$, where demanding a radical would reject the $0$ member. The weakest of this family — compose it with a shape token whenever the response has a shape worth naming |
| `summation` | the WHOLE response is `coefficient? \sum_{lower}^{upper} body`, one term and one factor, both bounds written, the coefficient any nonzero constant (`0.4`, `\frac{e-1}{100}`, `\frac{\pi}{12}`; never the index or another variable) — for "write the sum using summation notation". An infinite series (`^{\infty}`) may also carry a factor in another variable, never its own index (`x\sum_{n=0}^{\infty}(-x)^n`), and a summand that opens with a bare minus is read (`\sum_{n=1}^{\infty}-(-x)^n`). Two infinite series are equal when their first twelve NONZERO terms agree — a renamed or shifted index passes, and so does a zero term written in (`\sum_{n=0}^{\infty}n(n+1)x^n` from $n=1$); a finite sum of the same terms does not (Calculus Volume 2 §5.2, December 21, 2026; §6.2, December 22, 2026). A written label before the sigma (`f(x)=`, `y=`, `p_n(x)=`, `\cos x=`) is read. Against a key that is one infinite sigma, anything that is not one sigma — a closed form, two sigmas added — is `form` at once, unevaluated |
| `single-logarithm` | exactly one logarithm in one term, and the term IS the logarithm (no outside coefficient — $2\log_2\sqrt{5x/y}$ is the Power Property left unapplied) — for "condense to one logarithm"; the argument's numeral work is finished — no numeral power or product (`\log_3(4^2)`, `\log_3(4\cdot4)`), no exponent arithmetic, every fraction reduced (`\ln\frac{6x^9}{3x^2}`, `\log_b\frac{28}{7}`, `\log\frac{15}{24}` fail); a `\cdot` inside the argument passes unless it multiplies two numerals (`\log_8(5x\cdot13y)` fails against `\log_8(65xy)`) |
| `mixed-number` | a whole number and a proper fraction |
| `improper-fraction` | $\tfrac{a}{b}$ with $\lvert a\rvert \ge \lvert b\rvert$ |
| `fraction-or-mixed-number` | either shape — for a source ask that offers the choice |
| `decimal-or-fraction` | one number written plainly — a decimal, a fraction, a slash quotient of two integers, or a mixed number (`0.5`, `.5`, `1/2`, `\frac12`, `2\frac12`) — never arithmetic left undone; for an EXACT number that may be a half and asks for no figures (Chemistry 2e's bond orders, chapter 8) *(November 16, 2026)* |
| `charge` | only beside `whole-number` (`answerForm="whole-number charge"`): a charge typed as Chemistry 2e Section 4.2 writes it, number first and then sign (`2+`, `3-`) — the key stays the signed number (`2`, `-3`); sign first (`+2`) and the bare size (`2`) are `form` with their own sentences, the other sign incorrect *(November 16, 2026, Derek)* |
| `lowest-terms` | numerator and denominator share no factor, and the sign is reduced: at most one minus, never in the denominator ($\tfrac{-23}{-4}$, $\tfrac{23}{-4}$, $-\tfrac{-23}{4}$ fail; $\tfrac{-23}{4}$ and $-\tfrac{23}{4}$ pass); a fraction over 1 fails, and a slash quotient (`15/17`) and a rationalized radical fraction (`\frac{6\sqrt5}{5}`, which takes `simplified-radical` instead) grade `form` against themselves |
| `scientific-notation` | $a \times 10^{n}$ with $1 \le \lvert a\rvert < 10$; a whole-number coefficient, `e`, then a sign (`110e+360d`, `3e-2`) is algebra, so a variable `e` keeps its letter |
| `prime-product` | a product of prime powers |
| `single-power` | one $a^{n}$, not a product or nested power — for "Simplify $(3^8)^2$, write the answer as a power of 3"; refuses the reciprocal of a negative power (`\frac{1}{x^{-9}}`) |
| `expanded` | a sum of terms, not a product/power/quotient — for "Multiply: $(w+5)(w+7)$"; still allows a remainder term. No term may still write a product of factors (`5x\cdot x`, `(5x)(x)`, `5x(x)`; a numeral fraction counts as a numeral: `\frac14\cdot3q+\frac14\cdot12`) or a power of a parenthesized group (`(6x)^2`, `(x+5)^2`); uncombined like terms and an unreduced coefficient still pass (`no-like-terms` owns the former). A plain numeral (`2`, `-3`, `2.5`) passes as a+0i, as a lone `i` does — so a complex-zero list mixing a real member (`2,3+2i,3-2i`) passes its own key, and so does a finished monomial (`z`, `-2z`, `\frac12x^3y`); `3\cdot5`, `(2)(3)`, `2^3`, `(2)(z)`, `x^2x^3`, `x(x+1)` and a written power of `i` (`20i-12i^2`, `i^{35}`) still fail. No sign stands stacked on a parenthesized single term (`1+(-9i)`, `-(9i)+1`, `x^2-(3x)` fail; `x^2-(x+1)` is `distributed`'s) |
| `single-term` | one monomial: one coefficient, each variable once, no written $\cdot$, no top-level $+$, no $\,^0$ factor, no exponent fraction left unreduced or whole ($x^{2/4}$, $x^{6/3}$), no coefficient fraction left unreduced or over 1 ($\frac{20}{4}x^2$, $\frac{20x^2}{4}$, $\frac{5}{1}x^2$; $\frac34x^2$ passes), a plain numeral passes ($0$, $-3$; not $-0$), on an interval or inequality key each finite endpoint is read on its own ($[0,\pi]$ passes, $[1-1,\pi]$ and $[0,\frac{2\pi}{2}]$ fail), no bar over 1 even on a non-numeral ($\frac{2\pi}{1}$), no numeral product written by juxtaposition ($\frac{\pi}{2(3)}$), no compound fraction — a bar inside a fraction's half, or a `/` or `\div` beside a second bar ($\frac{2\pi}{\frac13}$, $2\pi/(1/3)$, $2\pi\div\frac13$, $\frac{\pi}{3}/2$; also refused under `simplified-radical`); no exponent arithmetic left written (`x^{\frac34\cdot\frac23}`), no numeral perfect root (`\sqrt{25}`), no numeral arithmetic in the coefficient (`(-14)^2x^2`), no two numeral coefficients in one product (`5xy13` for `65xy`), no parenthesized term raised to a whole power (`1716x^{14}(-\frac12)^6`, `\frac{429}{16}(x^2)^7`); a written power of `i` fails (`i^{35}`) while `i` and `-i` pass; under `radians single-term` a π-valued key refuses `\frac{6\pi}{4}`, the retyped conversion `270\cdot\frac{\pi}{180}`, and the coterminal step `2\pi-\frac{\pi}{3}` |
| `single-fraction` | one quotient, no $\div$ and no top-level $+$; reduced when both halves are monomials; no numeral power (`\frac{1}{2^3y^3}`) and no parenthesized monomial with a numeral raised to a power (`(2x^4)^5`, `(3y)^2` — `reduced-fraction` refuses these too); no exponent fraction left unreduced or whole (`\frac{1}{z^{6/3}}`); each half is one product or a sum of plain terms — never a sum still holding a grouped product (`\frac{2(x-5)}{3(x+5)+1}`); each variable written once per term of each half (`\tfrac{1}{q^4q^5}` fails against `\tfrac{1}{q^9}`); refuses uncombined like terms in a half (`\frac{3p+6p}{8}`), exponent arithmetic left written (`\frac{1}{y^{7-2}}`, `x^{\frac34\cdot\frac23}`), a numeral perfect root (`\sqrt{25}`), and a negative exponent (`\frac18y^{-3}`); steps over a function's argument (`\frac{1-\cos(4x)}{8}`). Alone it passes an unreduced fraction with a sum in either half (`\frac{6y+28}{36}` for `\frac{3y+14}{18}`), so a Simplify key like that declares `reduced-fraction` too |
| `positive-exponents` | no exponent written with a minus sign — composes with a shape token; for "with a positive exponent" on a numeral power (`\frac{1}{12^{15}}` under `single-power positive-exponents` refuses `12^{-15}`, which `single-power` alone passes, while `single-fraction` refuses the key's numeral power) |
| `reduced-fraction` | exactly one $\tfrac{a}{b}$ with no common polynomial or integer factor across the bar — for "Simplify $\frac{x^2-x-2}{x^2-3x+2}$"; a half the checker cannot read as an integer-coefficient polynomial passes on its value alone; refuses a numeral common factor beside a radical (`\frac{6x^2}{2\sqrt{x-5}}`), reads a trigonometric application as one variable (`\frac{12}{2+4\cos\theta}` is `form` against `\frac{6}{1+2\cos\theta}`), and accepts a rational exponent's bar (`\frac{5n}{m^{1/4}}`) |
| `no-like-terms` | a sum in which no two terms share a like-term signature — the variable monomial AND the radical part as written (same index and radicand), so `3`, `2\sqrt2`, `5\sqrt3` and `x\sqrt2` are pairwise unlike and `3+2\sqrt2` passes — and at most one written constant term per radical part (`16x+9+8`, `1+2\sqrt2+2`, `\sqrt2+\sqrt2` are not combined). Each term's numeral fraction over monomial halves is reduced with integer halves (`\frac{9}{6c}`, `\frac{1.5}{c}` fail), and a remainder over a polynomial divisor shares no integer content across its bar and writes no decimal and no fraction in either half (`\frac{156}{8x+10}`, `\frac{39}{2x+2.5}`, `\frac{78}{4(x+\frac54)}` fail). Two written constants (or rational multiples of i) inside any `(…)`/`{…}` group are uncombined too (`(3-2)+(-4-5)i`, `\frac{3-2}{1}`), and i below a fraction bar or after `\div`/`/` is a division not carried out (`4+\frac{6}{i}`); and no numeral exponent left to work out (`e^{\frac{10}{2}}-1`, `e^{10-5}-1` fail against `e^5-1`). No numeral product (`2\cdot2\tan(2x)`, `\frac{\pi}{2\cdot4}`, `2(3)`; a numeral times a numeral power, `5\cdot2^x`, stays legal), no written zero term (`4\tan(2x)+0`), no coefficient of 1 (`1\sin x`, `1x`), no sign on a parenthesized single term (`3\cos x+(-4)`), no number left undistributed over a variable-free sum (`\frac14(\frac{\pi}{2}-2)`; `\frac{\pi}{5}(x-1)` is a factor and passes), no fraction over 1; and every trigonometric function's argument is held to the whole rule (`4\sin(\frac{2\pi}{10}x-\frac{\pi}{5})+4`, `4\tan(\frac{\pi}{\frac{\pi}{2}}x)` fail; the factored phase `4\sin(\frac{\pi}{5}(x-1))+4` passes). Every summed group is read at any depth (`\tan(\frac{15x-14x}{10})`, `\frac{-\sqrt3+1}{1-(-\sqrt3)}` fail), a trigonometric argument with its degree marks off (`3\cdot45^\circ`, `\frac{240^\circ}{3}`), and $\pi$ as a numeral in a product (`2\pi\cdot3t`); a numeral times a fraction (`2\cdot\frac{\sqrt2}{2}`), a numeral power other than base 10 (`5^3`), a compound fraction and a squared numeral sum (`(1-\sqrt3)^2`) fail. A trigonometric term is never a numeral like term or a zero term, so the polar key `\frac34(\cos180^\circ+i\sin180^\circ)` passes, and a powered group is a base, so the damped key `10(0.85)^t\cos(36\pi t)` passes. a sum holding an improper polynomial quotient fails (`x^3-3x^2+2x+\frac{x+6}{x+3}`, so a long-division key with a remainder takes `expanded no-like-terms`), and so do a written power of `i` (`20i-12i^2`) and `5i+3i`, while `\frac{16i}{17}` is one term. Two fractions over the same variable denominator are like terms (`\frac{x}{x^2-2}-\frac{4}{x^2-2}` for `\frac{x-4}{x^2-2}`; numeral denominators, `\frac{x}{2}+\frac12`, are left alone), and each term's fraction over a polynomial has its polynomial factors cancelled (`\frac{6x-6}{(x-1)^2}-\frac{5}{(x-1)^2}` and the half-done `\frac{3}{x+2}+\frac{x^2+3x+2}{(x+2)(x^2+x+3)}` fail; `expanded` alone passes `\frac{8-7}{x+1}`). A dependent-system tuple key (`(x,\frac{x+3}{2})`, `(2z-6,z+1,z)`) takes it, and it refuses a numeral denominator sharing a factor with its numerator's content (`\frac{2x+6}{4}`, `\frac{4z-12}{2}`), `1z`, `z+0`, `z\cdot1`, a minus left against another on a fraction (`\frac{-x-3}{-2}`, `-\frac{-x-3}{2}`), and a coefficient with a factor still to cancel against the sum it multiplies (`\frac13(6x+15)`, `6(\frac73x-2)`; `\frac12(x+3)` passes); no fraction with a minus opening both halves (`\frac{-1}{-1+\cos\theta}`), and no exponent of 1 (`z^1`, also refused under `expanded`, `distributed` and `single-term`) |
| `polynomial` | no fraction bar at all — for a difference of fractions answering to a polynomial |
| `distributed` | no parentheses left to multiply out. Each term's numeral fraction over monomial halves is reduced with integer halves, and a remainder over a polynomial divisor shares no integer content, as under `no-like-terms`; steps over a function's argument (`\cos(80^\circ)`) |
| `simplified-radical` | power-free radicands (perfect $n$th-power factors extracted, sign included: $\sqrt[3]{-108}$ fails on its 27), like radicals combined, nothing radical under a fraction bar, no unevaluated numeral arithmetic or fraction under a radical ($\sqrt{64+225}$, $\sqrt{\tfrac{25}{16}}$), no same-index product of radicals in one top-level term, explicit ($\sqrt{3}\cdot\sqrt{6}$) or juxtaposed ($\sqrt[4]{12y^3}\sqrt[4]{8y^3}$ — rationalized-fraction numerators keep theirs), and no fractional/decimal exponents or decimal literals (radical notation is the form). No numeric work is left written at ANY level (top, each fraction half, each sum group): a fraction's numeric content is reduced — the gcd of the numerator terms' integer contents and the denominator's is 1, sign ignored ($\tfrac{6\sqrt2}{4}$, $\tfrac{4+2\sqrt5}{2}$ fail; $\tfrac32\sqrt2$ and $\tfrac{-\sqrt3}{3}$ pass) — no fraction stands over 1, no term multiplies two same-index radicals ($\tfrac{\sqrt3\sqrt5}{5}$, $\tfrac{\sqrt{10}\sqrt y+\sqrt{30}}{y-3}$) or two numerals ($2\sqrt2\cdot3$, $3\cdot5$, $4\cdot2x$), writes a variable twice ($z^3z^3$) or powers a single-term group ($(z^3)^2$), and no two variable-free like terms stand side by side ($3+4$, $1+2\sqrt2+2$). A radicand fraction over a variable ($\sqrt[6]{\tfrac{2u}{v^3}}$) and a bare numeral power ($3^2$) still pass, but each half of such a radicand is read like a whole radicand ($\sqrt[6]{\tfrac{128u}{v^3}}$ fails on its $2^6$; a half that is a sum, $\sqrt{\tfrac{4+x}{3}}$, is not read for powers), and the radicand's numeric work is finished as under `radical` ($\sqrt{\tfrac{2x-10}{6}}$, $\sqrt[3]{\tfrac{V}{\frac43\pi}}$ fail). No written zero term stands beside the rest ($\sqrt[3]{\tfrac{3V}{4\pi}}+0$ fails), except the zero real part of a+bi written first ($0+2\sqrt6 i$, the source's standard form). No compound fraction stands anywhere ($\tfrac{2\sqrt3}{\frac12}$ fails; the `single-term` rule). Value grading: a radical over a variable is decided by sampling, never by the engine's `isEqual` (`9x` against `9\sqrt{x}` is `incorrect`); positive points only (the square-root sections assume variables nonnegative, so $\sqrt{x^2}$ is $x$), plus negative points where both sides are real when the KEY writes an absolute value or an odd root over a variable (9.7's even-root keys use $\lvert y\rvert$: `2y\sqrt[4]{3y^2}` against `2|y|\sqrt[4]{3y^2}` is `incorrect`). Sampling stays inside the key's own domain where the radicand is negative at the small points (`\frac{3x^2}{\sqrt{x-5}}`): the rationalized `\frac{3x^2\sqrt{x-5}}{x-5}` is `correct`, and `\sqrt{x-50}` against `\sqrt{x-5}` is `incorrect` (a point where the key is real and the response is not is a disagreement). A radical sum key still declares `no-like-terms` with it, which reads variable terms too. A nested radical passes (`\frac{\sqrt{2-\sqrt2}}{2}`), a perfect power common to a sum radicand fails (`\sqrt{4x+8}`), and on a pair key a coordinate the key rounds to a decimal is exempt (`(2\sqrt5,0.464)`); a letter outside the radical in both one-term halves (`\frac{2x\sqrt{5x}}{x^2}`), a minus in a one-term denominator, uncombined terms in a radicand (`\sqrt{x^2+1+2}`), and an unevaluated numeral root (`\frac{\sqrt[3]{x}}{\sqrt[3]{8}}`) fail; a factored radicand whose factor is not a perfect square passes (`\sqrt{2(2+\sqrt2)}` for `\sqrt{4+2\sqrt2}`; `\sqrt{4(1+\sqrt2)}` is still `form`) |
| `factored` | a product of at least two factors, at least one multi-term — for "Factor: $x^2+6x+8$". Every numeral fraction written inside it, at any depth, is reduced with a denominator other than 1 (`(p-\tfrac{2}{12})^2` fails against `(p-\tfrac16)^2`); every parenthesized sum inside it is finished — expanded, like terms combined — so a pattern applied but not simplified fails (`(x-5+2)(x-5+4)`, `(x+3)(x^2-3x+3^2)`, `(2x-3y)((2x)^2+2x\cdot3y+(3y)^2)`); a compound numeral fraction or an added signed term in a factor fails (`(p+\frac{\frac14}{2})^2`, `(a+(-10))^2`) |
| `factored-completely` | `factored`, and complete: every polynomial factor primitive over the integers (coefficient gcd 1, no variable common to all its terms, no fraction or decimal coefficient) and at least as many non-constant factors, with multiplicity, as the key (`x^3` counts 3, `(x+2)^2` counts 2) — for "Factor completely: $2x^2+8x+8$", where `(2x+4)(x+2)`, `2(x^2+4x+4)` and `4(\tfrac12x+1)(x+2)` fail against `2(x+2)^2`. Order and how the constant is split are free, and so is the sign when no numeral other than ±1 and no bare variable factor is written (`-(2-x)` for `x-2`, `(1-2x)(x+3)`); beside a numeral or a variable factor the sign goes in front, so a factor leading negative or a later signed factor fails (`2(-x-2)`, `(-x-2)\cdot2`, `(x+2)(-2)` against `-2(x+2)`; `x(-x-2)` against `-x(x+2)`) — read against the key, so a source key written `x(1-2x)` grades itself. A key the checker cannot read as an integer-coefficient product passes on value and `factored` alone; a response factor it cannot read (`\frac1x`, `|x|`) fails |
| `gcf-factored` | `factored`, with the whole greatest common factor taken out with the key's sign: every polynomial factor primitive (no integer, no variable common to its terms) and the monomial outside negative exactly when the key's is — for "Factor … by taking out the greatest common factor" and "Factor the greatest common factor from …", where `2(4a^3b+a^2b^2-3ab^3)` fails against `2ab(4a^2+ab-3b^2)` and `4b(-b^2+4b-2)` against `-4b(b^2-4b+2)`. Composes: `factored gcf-factored` for a key that is not complete, `factored-completely gcf-factored` for one that is. Factoring further is allowed |
| `point-slope-form` | one equation, one side the bare output variable plus at most a constant, the other a single $m(x-x_1)$ term (either orientation) — for "Write the point-slope form…", where the engine grades the distributed and scaled restatements equal; the collapsed origin case $y=mx$ passes. Every number is finished, as under `slope-intercept-form`, except that the substituted point keeps its written sign (`y-(-3)=2(x-(-2))` passes): the slope formula left unworked, an unreduced or denominator-signed slope, a numeral product or power, and a point written as arithmetic fail (`y+3=\tfrac{1-(-3)}{2}(x-2)`, `\tfrac{4}{2}(x-2)`, `\tfrac{2}{-1}(x-2)`, `y-(1-4)=…`, `2(x-3+1)`); `y=-3x` fails unless the key's own point is the origin |
| `slope-intercept-form` | after an optional written `y=`/`f(x)=` label, at most one $mx$ monomial plus at most a constant — for "Write the equation in slope-intercept form", whether the answer is authored as the equation or as the bare expression following $y=$. A one-letter label other than `y` (or the key's own label letter) fails: `x=-\tfrac23y-\tfrac23` is the line solved for $x$. The writing is finished too: at most one written constant term, no numeral product or power left, every fraction reduced (`y=\tfrac12x+1-5`, `y=\tfrac{2}{4}x-4`, `y=\tfrac{2x}{4}-4` fail), and every number finished as `lowest-terms` means it: a numerals-only fraction half is one integer with the sign reduced, a numerals-only group is one number, and no sign is stacked on a signed group (`y=\tfrac{-3-1}{1-(-2)}x`, `y=(2+1)x-4`, `y=\tfrac{4}{-3}x`, `y=-\tfrac{-4}{3}x`, `y=2x-(-3)` fail; `y=\tfrac{-4}{3}x`, `y=\tfrac13x-3\tfrac13`, `y=(-3)x+2` pass); a one-letter label that is not a variable of the expression (`d=100-10t`) is stripped, a written zero term and a point-slope shape fail (`2x+0`, `2(x-0)`), and either term order passes (`0.5x+12.5`, `12025-205t`) |
| `line-standard-form` | an equation or ONE order relation with every variable term on one side — each a letter with at most a numeral coefficient, each letter once, no constant — and one numeral on the other, either orientation, fractions reduced with the sign reduced (`x+y\ge\tfrac{6}{-2}` fails) — for "keep $x+y$ on the left side, as the boundary line is written" inequality asks and $Ax+By=C$ standard-form asks, where every half-plane or line restatement ($y\ge3-x$) grades equal in value |
| `vertex-form` | one $a(x-h)^2+k$ term shape (either orientation, optional written `y=`/`x=`/`f(x)=` label): exactly one squared-binomial term plus at most a constant — for "Write $y=2x^2+4x+5$ in standard form"; a constant left uncombined or written zero fails (`-4(x+1)^2+1+4`, `+0`) |
| `conic-standard-form` | an equation with one side exactly $1$ and the other a sum/difference of $\ge 2$ fractions, each a coefficient-1 squared term ($x^2$, $(y-k)^2$) over a positive integer (a bare squared term counts as over the unwritten $1$, so $(y-1)^2-\tfrac{x^2}{4}=1$ passes) — for ellipse/hyperbola "write in standard form". Primed variables ($x'$, $y'$) are folded onto one symbol first, so $\tfrac{x'^2}{4}+\tfrac{y'^2}{9}=1$ is keyable; a primed letter alone in parentheses is the primed letter (`(x')^2`, `\left(x^{\prime}\right)^2` pass against `x'^2`) |
| `parabola-standard-form` | an equation with one side a single coefficient-1 squared unit ($x^2$, $y^2$, $(x-h)^2$, $(y-k)^2$) and the other ONE term in the other variable — an optional numeric coefficient (the $4p$: integer, decimal, or written fraction) on the bare variable or its shifted binomial, or that variable/binomial over an integer — for "write the parabola in standard form" $(x-h)^2=4p(y-k)$ asks, which `vertex-form` cannot serve (it wants $y=a(x-h)^2+k$) and which the general form, $x=\tfrac{y^2}{8}$, and the distributed $(x-2)^2=-8y-8$ otherwise pass on value; the token alone passes an unworked $4p$ (`x^2=-\frac{2500}{20}(y-20)`), so a parabola key composes `no-like-terms` |
| `circle-standard-form` | two coefficient-1 squared terms against a positive integer — $(x-h)^2+(y-k)^2=r^2$ for the circle asks; every shift is a nonzero integer, so a written-in zero ($(x-0)^2$) is `form` here and in `conic-standard-form` and `parabola-standard-form`, as $(y-(-4))^2$ already was |
| `exponential-form` | against a conversion key ($b^y=x$), one power $b^y$ — an atom base, a braced or one-character exponent — equal to a log-free number, either orientation, with the key's base, exponent, and number, each compared by value — for "convert from logarithmic to exponential form". The value path compares an equation's sides by value, so `64=64`, `64=2^6`, and `64=8^2` matched `64=4^3`; a response that keeps the key's three numbers also settles the value, so the identity key `1=x^0` accepts `x^0=1`. The number side must not write the power again — no power in it with the same base and exponent by value — so `e^{-3}=e^{-3}` and `e^{-3}=e^{-3}+0` against `e^{-3}=\frac{1}{e^3}` are `form`; a power of another base or exponent there (`\frac{1}{e^3}`, `2^6`) is still the number. Against a key that is no conversion equation (`100`), only no logarithm left |
| `logarithmic-form` | the mirror: one logarithm ($\log_b x$, $\log x$ as base 10, $\ln x$ as base $e$) equal to a log-free exponent, with the key's base, argument, and value — for "convert to logarithmic form", where `2=2` and `\log_2 4=2` matched `\log_3 9=2` in value. Without a conversion key, the one-logarithm shape alone |
| `base-e` | no base other than $e$ raised to a variable exponent — for "change $y=3(0.5)^x$ to one having $e$ as the base". A numeric exponent ($x^2$) is a power function and is left alone |
| `exponential-model` | one exponential term $ab^x$ or $ae^{kx}$ — coefficient optional and on either side, `\cdot`/`\times`/juxtaposition/parentheses all multiply, an optional written label (`f(x)=`, `N(t)=`, `P_n=`) — plus at most one constant term (the shift of `90e^{-0.008377t}+75`, `-10^x+7`). Coefficient, base and constant are finished numerals: a nonzero decimal or integer, a lowest-terms integer fraction over a denominator other than 1, or a simplified integer root (`\sqrt{2}(\sqrt{2})^x`); a written coefficient of 1 is `form` (`-1\cdot10^x+7`), and an initial-value symbol (`A_0`, `P_{0}`) may stand for the coefficient. The exponent is the variable times an optional finished rate — a decimal, scientific notation (`-8.7\times10^{-9}t`), a lowest-terms fraction (`\tfrac13x`, `\tfrac{t}{20}`) or, over $e$ only, an exact rate $\tfrac{\ln m}{n}$, $\tfrac1n\ln m$, $(\ln m)$ in any order with the variable ("keep $k$ exact": `A_0e^{\frac{\ln2}{3}t}`, `3e^{(\ln0.5)x}`, `3e^{-x\ln2}`, `A_0e^{\frac{t\ln2}{3}}`), never with $m$ a perfect $n$th power (`e^{\frac{\ln125}{3}x}` is `\ln5` unworked); over a numeral base any multiple but $\pm1$ must leave an irrational power (`2^{t/3}` passes, `6\cdot125^{x/3}`, `4^{x/2}` fail). No shift inside the exponent (`e^{x+0}`, `5^{x-1}`). For "find the exponential function through these points" / "write the model" / the transformation asks, where the half-worked `6(\sqrt[3]{125})^x`, `\tfrac{750}{125}(5)^x`, `6\cdot5^x\cdot1`, `(e^{0.5})^x` grade equal in value. Outside it: logistic quotients, $3^{n-1}$-style sequence terms. The value check compares at $10^{-9}$, so a rounded key admits only its own digits (`2.449(0.639)^x` is `incorrect` against `2.4492(0.6389)^x`); a response that is the key's model with every decimal written to MORE places that round to the key's is `form` ("round each number … to the places the question asks for"), never `correct` — only for a key written with a decimal |
| `expanded-logarithms` | every written $\log$ takes a single number or variable, or a sum that does not factor over the integers (`\ln(x+3)` passes; `\ln(x^2-9)`, `\ln(2x+4)` fail) — for "write $\log_5 25ab$ as a sum of logarithms". A numeral argument with a rational logarithm fails (`\log 10000`); a composite whole-number argument fails when every whole-number argument of the key is prime (`\log_b 14` for `\log_b 2+\log_b 7`); written numeral arithmetic on a coefficient fails (`\tfrac13\cdot2\ln x`), and so does a coefficient on a parenthesized group of logarithms (`\tfrac12(3\log x-4\log y)`) unless the key is written factored out that way; a power inside an argument fails (`\log_2 x^4`); a negated atom or parenthesized sum is a reflection, read without its sign (`\log_2(-(x-1))`, `\log_2(-x)` pass; `\log_2(-(x^2-1))` fails on its factor) |
| `natural-log` | at least one logarithm, every one natural ($\ln$, or $\log_e$) — for "rewrite as a quotient of natural logarithms", where the common-log quotient is the same number; compose with `single-fraction` |
| `evaluated-trig` | no trigonometric function left ($\sin$, $\cos$, $\tan$, $\csc$, $\sec$, $\cot$, and their $\arcsin$/$\sin^{-1}$ inverses) — for "find the exact value of $\cos\tfrac{\pi}{4}$". The name is read up to the next non-letter, so the unspaced `\cos45^\circ` counts as a function left; `evaluated-logarithm` likewise reads `\ln1`; the trig tokens alone pass written arithmetic, so a key composes a value or shape form: an evaluated radical takes `evaluated-trig simplified-radical` (refuses `\frac{2\sqrt2}{4}` and the unrationalized `\frac{1}{\sqrt2}`), a rational or integer takes `evaluated-trig lowest-terms` (refuses `\frac{30}{34}`, `1-2(\frac45)^2`) |
| `single-trig-function` | exactly one trigonometric application written — for "simplify $(\tan t)(\cos t)$", whose answer $\sin t$ is value-equal to the printed product (`evaluated-trig` cannot serve: the answer IS a trig function). A coefficient is allowed ($2\sin t$). The application is not under a fraction bar (a `\frac` denominator, after `/` or `\div`, or a group to a negative power) unless the key writes its own there: $\tfrac{1}{\cot t}$ against $\tan t$ and $\tfrac{1}{\cos t}$ against $\sec t$ fail, the key $\tfrac{1}{\sin x}$ ("in terms of $\sin x$") passes. Value grading samples any pair holding $\sec$, $\csc$ or $\cot$ over a variable, so $\tfrac{1}{\csc t}$ equals $\sin t$ and the retyped $\tfrac{\sec t}{\csc t}$ is `form`. With a key, the one application is the KEY's: the same function on an argument of the same value ($\tan(0.1x)$ and $\cos2\theta$ meet $\tan(x/10)$ and $\cos(2\theta)$), the argument written finished, the rest finished numeral work (no bar over 1, no $\cdot1$, no coefficient 1, no zero term) — so the cofunction retype $\cos(\tfrac{\pi}{2}-t)$, $\sin(-t)$ against $-\sin t$, $\sin(t+2\pi)$, $\csc x$ against the "in terms of $\sin x$" key $\tfrac{1}{\sin x}$ and $1-\cos^2\theta$ against $\sin^2\theta$ are `form`; engine limit: `\sin t\cdot\frac{1}{\cos t}` parses as $\sin(t\sec t)$ and grades `incorrect`, not `form` |
| `no-trig-products` | a sum of single trigonometric applications, no product or power of them left — for product-to-sum ("write as a sum"), power reduction ("no exponent higher than 1") and a sum/difference formula's expansion, whose printed product or power is value-equal to the answer. Read off the parse: no product of two factors that write a trigonometric function (`\sin x\cos x`, `\cos x\cos\frac{2\pi}{3}`), no power of a writing that holds one (`\cos^2(2x)`, `(1-\cos(6x))^2`), no function under a bar. Compose `no-like-terms` for finished numerals. alone it passes the retyped prompt `\cos(x+\frac{2\pi}{3})`, which is one application, not a product, so a "rewrite in terms of $\sin x$ and $\cos x$" key adds `expanded`; a stem that says "distribute any constant factor" adds `distributed`, which refuses `\frac12(\cos2x+\cos6x)` and `\frac{\cos2x+\cos6x}{2}` |
| `trig-product` | one product of trigonometric applications — for sum-to-product ("write as a product"), whose printed sum is value-equal to the answer. An optional finished numeral coefficient, nothing added, every argument finished (`no-like-terms`, degree marks off); with a key, the key's own applications on arguments of the same value, in any order — so `\sin(3\theta)+\sin\theta`, `2\sin(\frac{3\theta+\theta}{2})\cos(\frac{3\theta-\theta}{2})` and `2\sin(2\theta)\cos(-\theta)` are `form` against `2\sin(2\theta)\cos\theta` |
| `evaluated-logarithm` | no logarithm left — for "evaluate $\log_2 8$". The predicate `exponential-form` falls back to without a conversion key, kept apart because its feedback names evaluating rather than converting |
| `translation` | the key's own writing — same operands, same order, either side of the `=` — for "translate into an equation/proportion", where any true equation (`13=13`, `y=12`) grades equal in value. `exponential-form` and `logarithmic-form` read the key too |
| `degrees` | one term, ending in $^\circ$, on a plain numeric head — for "convert $\tfrac{5\pi}{4}$ radians to degrees", where the engine grades the two spellings equal. The head is a finished count: a decimal, or a fraction or mixed number held to `lowest-terms`'s rule ($\tfrac{45}{2}^\circ$ and $22\tfrac12^\circ$ pass; $\tfrac{720}{3}^\circ$, $(600-360)^\circ$ fail); a labelled bare count (`A=27.7`) is `form` |
| `radians` | no degree symbol anywhere — the mirror ask |
| `differential` | alone, on a key `<expression> d<variable>` (`2xe^{x^{2}}dx`, `4\pi r^{2}dr`, `(\cos x-x\sin x)dx`; the variable is the letter after the key's last `d`, a Greek letter included) — for "find the differential $dy$", where the engine reads `dx` as the product $d\cdot x$. It changes how the value is compared: a leading `d<letter>=` label (`dy=`, `dV=`) is dropped, every `d<variable>` of the response is read as one symbol, and the response is compared with the key's coefficient times it — so `(…)dx`, `…\,dx`, `…\cdot dx`, a sum with `dx` on every term (`\cos x\,dx-x\sin x\,dx`), `dx` in a numerator (`-\frac{dx}{(x+1)^2}`) and `dx` written first are all `correct` when the coefficient is an equivalent writing. The coefficient with no `dx` is `form` ("multiply it by $dx$"), and so is one whose `dx` does not multiply all of it (`\cos x-x\sin x\,dx`: "put it in parentheses before $dx$"); an unevaluated `\frac{d}{dx}(…)` or `(…)'` is `form` as on any key; a wrong coefficient, or the differential of another letter (`dt` for `dx`), is `incorrect`. Not read: another token beside it, a list, a key with two `d<variable>` (key the sum as `(…)dx`) — the lint refuses each (`differentialKeyProblem`) *(December 14, 2026)* |
| `plus-constant` | alone, on a key `<expression>+C` (`-\cos x+C`) — for a general antiderivative or an indefinite integral, where the engine reads `C` as one more variable. It changes how the value is compared: a label is dropped (`y=`, `F(x)=`, `\int\sin x\,dx=`); the response's top-level terms holding a letter and none of the key's variables are its constants; with those and the key's `+C` set aside, response minus key must be CONSTANT — one number at every sample point where the key is real, the response real wherever the key is — so `C-\cos x`, `-\cos x+5+C` and `\frac{x^2}{2}-x+4\sin^2x+C` against `\frac{x^{2}}{2}-x-2\cos(2x)+C` are `correct`. One constant written `+C` or `+c` is `correct`; none is `form` ("a general antiderivative ends in $+C$"); any other writing of it (`+K`, `+2C`, `-C`, `+C_1`, two constants) is `form` ("write its arbitrary constant as $+C$, once"); an `\int` left standing in the answer is `form`; a wrong antiderivative is `incorrect`. Against `\ln|x|+C` the response `\ln x+C` is `incorrect` (not real where the key is) and `\ln(-x)+C` too; against a key `\ln x+C`, `\ln|x|+C` is `correct` — key the book's `\ln|x|`. Not read: another token beside it, a list, a key with `C` inside its expression or with no `+C` term (`constantKeyProblem`, a lint error) *(December 14, 2026)* A second writing the book prints (the answer key's barless `\frac13\sec^{-1}(\frac{x}{3})+C` beside the rule's `|x|` key) goes in the fill-in's `accept="…"`, further keys separated by `;;`, each graded as the key is and held to the same key rules; an `\int` left standing in a response against a key holding none is `form` before anything is evaluated. |
| `general-solution` | alone, on a key that is one expression holding the arbitrary constant `C` anywhere in it (`Ce^{3x}-\frac{2}{3}`, `\frac{1}{C-x^{2}}`, `\sin(\ln t+C)`, `Ce^{x}-a(x+1)`) — for the general solution of a differential equation, where the constant is not an added term and `plus-constant` refuses the key. It changes how the value is compared: a label is dropped (`y=`, `y(x)=`, `P(t)=`), and the response's symbols that the key does not hold beside its `C` are its constants — a parameter the key writes (`a`, `k`) is not one, and with the independent variable known (the one the key's label names, `P(t)=`, else `x`, else `t`) each parameter is held at a value while the families are compared, so the constant may take one in (`Cae^{x}-a(x+1)` for `Ce^{x}-a(x+1)`). With one constant, the two one-parameter FAMILIES are compared: for each sampled value of the key's `C` (both signs, several sizes, passing over a value where the key is real at fewer than four sample points) some real value of the response's constant must give the key's function at every sample point where the key is real — solved at one point, verified at the others, each value computed over the reals — and the converse for sampled values of the response's constant, read where the key's family is real. Both hold and the constant is `C` or `c`: `correct` — `-\frac{1}{x^{2}+C}` for `\frac{1}{C-x^{2}}`, `\sin(\ln(Ct))` for `\sin(\ln t+C)`, `(3Ce^{3x}-2)/3`, `2Ce^{3x}-\frac23`; an added constant is a special case (`x^{2}+5+C` for `x^{2}+C`). No constant is `form` ("a general solution holds one arbitrary constant, $C$") whatever the rest; the right family under another name (`K`, `C_1`) is `form`, and so are two constants; a proper part of the family is `form` ("this gives only some of the solutions") — `e^{x+C}` for `Ce^{x}`, `C^{2}e^{3x}-\frac23`. A wrong family, a constant that cancels (`Ce^{x}/C`), a single other letter on a wrong family, and a response whose family holds every function of the key's and others besides (`e^{Ce^{x}}` against `e^{e^{C+x}}`, `\ln|C-\cos x|` against `\ln(C-\cos x)`) are `incorrect`: key the widest family the book means, and put a second writing the book prints in `accept`. A bar the key does not write passes where it adds no function (`-\frac{2}{C+\ln|x|}` for `-\frac{2}{C+\ln x}`). Not read: another token beside it, a list, an equation (`y^{2}=Cx`), a key with no `C`, with a numbered `C_1` or a `c` beside its `C`, with no variable, that does not change with its `C`, that holds an operation the family reading does not compute (a sum, an integral, a function it does not know), or whose family the grader cannot match against itself (`solutionKeyProblem`, a lint error, read by the page's own rule in `data/grader.json`) *(December 21, 2026)* |
| `denominator:<n>` | that exact denominator — for equivalent-fraction asks, which are deliberately **not** reduced |
| `solved:<variable>` | one written equation with that variable alone on one side and absent from the other — for "Solve the formula $7x+y=11$ for $y$", where equation-equivalence grading accepts the printed formula retyped; the variable is named because a formula can arrive solved for the *other* side ($x=5y-10$). An inequality counts the same way (`y\ge-2x+3` is solved for $y$; `2x+y\ge3` is not). Composed with other tokens, those tokens read the side the variable equals (equation forms such as `slope-intercept-form` still read the whole): `solved:a single-fraction reduced-fraction` refuses `a=\frac{2b}{2bc-2}`, and `solved:w expanded distributed no-like-terms` refuses `w=2(v+3)+1` — `solved:` alone passes an unfinished right side, so a formula or variation key that is a fraction or a combined sum declares its value form too; the cleared variable denominator `xy=16` grades equal to `y=\frac{16}{x}`, which is why a solve-for key keeps its `solved:` form |

| `sig-figs:<n>` | a MEASURED quantity written to n significant figures (1–9) — the Chemistry book's token, which also changes how the VALUE is compared: the response, rounded to n figures, is compared with the key at the key's own nth digit, so the unrounded readout `0.67442` is `form` against `0.674` ("now round it to 3 significant figures"), `0.67` is `form` ("now give it to 3 significant figures"), an unfinished calculation of the right value is `form`, and a unit typed after the right number — one letter included (`0.674M`), and a compound unit typed with `/` — is `unit`. The key is ONE nonzero numeral, a decimal or `a\times10^{n}`; a plain decimal, scientific notation, and a calculator's `6.74e-1` are read, and `scientific-notation` or `decimal` beside it narrows that. A whole number ending in zeros shows a range of counts (`350` is two or three figures). A key written as a BARE power of ten (`10^{-2}`, an SI prefix's factor) is exact: every writing of that number is `correct` (`0.010`, `1.0\times10^{-2}`) and a value that only rounds to it is `incorrect`. Always declared with `last-digit:<k>` (rules: `docs/subjects/chemistry.md` "Measured quantities") |
| `decimal-places:<n>` | in place of `sig-figs:<n>` for a logarithm (a pH, a pOH, a pK): the same comparison counted in decimal places (1–6), with `last-digit:<k>` (`docs/subjects/chemistry.md` "Measured quantities") |
| `last-digit:<k>` | the allowance beside `sig-figs:<n>`: how many units of the nth digit (0–2) the rounded response may differ from the key by. `last-digit:0` for a rounding drill or arithmetic on printed numbers, whose last digit is determined (`31.5` and `31.7` are `incorrect` against `31.6`); `last-digit:1` for a result computed from measured data, whose last digit is the uncertain one (`0.675` is `correct` against `0.674`, `0.676` is not). Never widened for a response written to fewer figures (`0.6` is `incorrect` against `0.674`), and `sig-figs:1` takes `last-digit:0` |
| `stem-value` | beside `sig-figs:<n> last-digit:<k>` where the stem prints the value to be rounded: `docs/subjects/chemistry.md` "Measured quantities" |
| `reading:<division>` | a value READ OFF A GRAPH — the Chemistry book's token, declared alone on a key that is one number: the division is the smallest marked division of the axis the answer is read from, in the answer's unit, and a response is `correct` within two tenths of it either side of the key (`reading:5` on `17.7`: `17`, `18`, `16.7`, and `18.7` are `correct`, `19` is `incorrect`). No count of figures is asked; a unit after the right number is `unit`, and a calculation left unworked (`\frac{195}{11}`) is `form`. `docs/subjects/chemistry.md`, "Graph readings" |

A right value in the wrong shape reports back as "That value is right — now
write it in lowest terms"; a wrong value is still just wrong.

**Shape tokens read each side of an equation key.** `expanded`,
`distributed`, `no-like-terms` and `polynomial` read each side, and under
`no-like-terms` an equation may not write like terms on both sides. A
general-form conic key (`7x'^2+9y'^2-4=0`) takes
`expanded distributed no-like-terms` (a rearranged or scaled equation passes;
the typed rotation substitution and `8x'^2-x'^2+…` are `form`), and a
polar-to-rectangular key (`3x^2+4y^2-2x-1=0`) takes `expanded no-like-terms`,
which refuses `4x^2+4y^2=(1+x)^2` and `4x^2+4y^2=1+2x+x^2`.

**An equation written with a secant, cosecant, cotangent, or tangent is the
equation cleared of it** (December 22, 2026). Two equations are the same
answer when their moved-to-one-side forms are constant multiples, after a
side's own variable denominators are multiplied through; a reciprocal
trigonometric function now counts as such a denominator (the cosine or sine
of its argument, to the power one product divides by). So
`r^2=16\sec(2\theta)` is `correct` against `r^2\cos(2\theta)=16`,
`r\cos\theta=8` against `r=8\sec\theta`, and `r\sin^2\theta=\cos\theta`
against `r=\cot\theta\csc\theta`; each was `incorrect` before (Calculus
Volume 2, Section 7.3). A `\pm` equation is still not read as its two
equations against a squared key: `r=\pm\frac{4}{\sqrt{\cos(2\theta)}}`
goes in `accept`. In an ordered pair under `decimal`, an exact or unrounded
coordinate is `incorrect`, not `form`.

**A form applies to every member of a list answer.** An `answer` holding a
top-level comma (`"\frac{\sqrt3}{2},\frac12"`, or any `answerMode="unordered"`
key) is graded member by member, and the declared form is required of each
member in turn.

**A value form applies to every number an inequality, interval, or ordered
pair writes.** The one-number tokens (`decimal`, `fraction`, `lowest-terms`,
`mixed-number`, `improper-fraction`, `fraction-or-mixed-number`, `percent`,
`scientific-notation`, `denominator:<n>`) are required of each numeric side
of an inequality (`x<5`, `-2\le x<7`; the variable side is not checked), each
finite endpoint of an interval or `\cup` of intervals (`\pm\infty` always
passes), and each coordinate of a pair or triple — so `p\ge\frac34+\frac16`
grades `form` under `fraction lowest-terms`, `(-\infty,62+45]` under
`decimal`, and `(2,1+\frac12)` under `lowest-terms`. A coordinate meets a
form exactly as a bare number would: `2` fails `fraction`, so a pair mixing
an integer and a fraction declares `lowest-terms`.
A `\cup` of intervals is compared interval by interval in any order, so an
unworked endpoint in a union (`(-\infty,-1]\cup[\frac42,\infty)` under
`decimal`) is `form` exactly as in one interval, beside a bracket or a
parenthesis. On an ordered pair or triple key the shape tokens apply per
coordinate as value forms do (a polynomial tuple takes
`expanded distributed no-like-terms`).
The endpoint shape tokens (`simplified-radical`, `no-like-terms`,
`exact-radical`, `exact`, and `single-term`) are read the same way, endpoint by endpoint:
the range key `[0,\pi]` passes `single-term`, `[0,\frac{2\pi}{2}]` does not.

**A solution set is read in both notations.** An inequality in ONE variable
standing alone on its side, every other side a number — simple (`x\le-0.5`,
`-0.5\ge x`), chained in one direction (`-1\le x<4`, `4>x\ge-1`), joined by
`\lor`/`\text{or}` into a union or `\land`/`\text{and}` into an intersection
(MathLive's inline "or"/"and") — and an interval or `\cup` of intervals are
both read as the set they describe. Against an interval key, an inequality
naming the same set grades `form` with "That solution set is right — now
write it in interval notation."; against an inequality key, an interval
naming the same set grades `form` with "… — now write it as an inequality.";
a different set is `incorrect`. A domain typed by what it leaves out —
`x\ne4`, `x\ne0,-4`, `x\ne\pm3`: one variable, one not-equal sign, one or more numbers —
is read the same way against an interval key (`form`); the key itself is
always the interval notation, never the not-equal sign. `|x-c|<a` and `|c-x|<a` about a centre (Calculus Volume 2 §6.1; against an INEQUALITY key written without bars such a response is `form`, the stem of "solve $|x+2|\le6$" retyped), `|x|<a` and `|x|\le a`
(either order: `a>|x|`) are read as the interval, `|x|>a` as its two rays,
and `|x|<\infty` as every real (one letter between the bars, a positive
number on the other side; December 21, 2026). An inequality typed against an inequality key
is decided by its set (and its variable letter): the engine drops the variable
from a chain's first link, so `-2\le x<4` would otherwise grade `correct`
against `-1\le x<4`. Two-variable inequalities (`y\ge-2x+3`), numeric statements
(`6<\sqrt{38}<7`) and `\mathbb{R}` are not read this way and grade as before;
a key `(a,b)` with $a<b$ reads as an interval here, so `2<x<5` against `(2,5)`
is `form`.

**An inequality in two or more variables is its half-plane.** Each side pair
is read as $D>0$ or $D\ge0$ (a $<$/$\le$ relation negates the difference), and
a response is the key's half-plane when it has the same strictness and its
$D$ is a POSITIVE constant multiple of the key's — so `x\ge2y+6` and
`-x+2y\le-6` are `x-2y\ge6`, `3y\ge2x-9` is `y\ge\tfrac23x-3`, while
`x-2y>6`, `x-2y\le6` and a different boundary are `incorrect`. Only a key
naming two or more letters is read this way; a one-variable key stays a
solution set (`2q>-8` is not `q>-4`). An ask that pins the writing ("enter it
solved for $y$", "keep $x+y$ on the left side, as the boundary line is
written") declares `solved:y` or `line-standard-form`; a word-problem
"write an inequality that models …" ask declares nothing.

Which evidence the requirement is checked against depends on what it separates.
A **numeral** form is checked against the LaTeX, because the Compute Engine
erases exactly that distinction: `\frac{40}{88}` parses to `["Rational",5,11]`
and `2^4\cdot5` to `80`. A **symbolic** form is checked against the parse —
`(x+2)(x+4)` stays a product while `x^2+6x+8` stays a sum.

`factored` is a shape check, not a completeness check: `2(2x^2+8x+8)` satisfies
it, deliberately — a GCF-only exercise correctly answers `-7a(a^2-3a+2)`, and
demanding full factorization would fire on sound content (core §5). Ruling
out the printed polynomial is the whole job. Which to declare: a GCF-only ask
("Factor … by taking out the greatest common factor", "Factor the greatest
common factor from …") takes `gcf-factored` — with `factored` when its key is
not complete, with `factored-completely` when it is; a "Factor" / "Factor completely" ask
whose key is a complete factorization takes `factored-completely`, which also
refuses a half-finished product (`(2x+4)(x+2)` for `2(x+2)^2`).

The lint rejects a re-expression prompt with no `answerForm`, and
`verify-section` rejects an answer that does not satisfy the form it declares.
Where the response is not a re-expression at all, use `multiplechoice`: the
learner picks among forms.

**A word problem is a re-expression ask too.** "Translate and simplify: 29
increased by 76" and "Mark rode 18, 15, 26, 49, and 32 miles — how many in
all?" accept the typed unevaluated `29+76` or `18+15+26+49+32`, and the
retype rule cannot see it because the numbers are in words or prose. So
every fill-in whose key is a number declares a value form that refuses it
unworked — `decimal` for an integer or decimal, `lowest-terms` for a
fraction, `fraction-or-mixed-number` for a mixed number — and so does every
inequality bound, interval endpoint, and pair coordinate. The lint restates
the key unworked (`\left(105+1-1\right)`) and grades it under the declared
form; `correct` is an error. It asks for a form even where
the number is read rather than worked out (rounding, a point read off a
graph): a form costs those nothing, and guessing hazards from the wording
would miss the next word problem. Exempt by shape only: a comparison of
printed numbers (`0.42>0.4`), and keys no value form can be declared on — a
list or tuple mixing numbers with expressions, and a roster set
(`\{-2,3,7,12\}`), whose members the grader applies no form to. Every numeric
fill-in declares a form; the lint reports one that does not as an error.

Retyping a printed *expression* ("Add: $3+5$", "Simplify: $b^9\cdot b^8$")
grades correct too, and is flagged the same way: the lint grades every printed
subject of a re-expression verb as a submission under the declared form. The
class-by-class record is in `docs/history/math.md`.

**Brace every multi-character exponent in `answer`.** TeX reads `y^10` as
`y^1` followed by a literal `0`, so the learner who types $y^{10}$ is marked
wrong — and `verify-section` compares the answer against itself, so nothing
else catches it. Write `y^{10}`, `7^{14}`, `10^{-3}`. The lint rejects both an
unbraced multi-digit exponent and an unbraced negative one.

**Never write `\\` in a math span outside a `\begin{…}` environment.** KaTeX
reads it as a row break and sets what follows as literal letters
(`$x=-\\tfrac{b}{2a}$` renders the word "tfrac") without throwing, so
`verify-section` calls the page clean. A heredoc that ate one backslash leaves
this behind. Inside `\begin{array}`, `{aligned}`, `{cases}` or `{matrix}` a
`\\` is the row separator; the lint fires only on spans that open no
environment.

### Which form for which key

The sweep's map, key shape to the form that refuses the retyped prompt and
the half-worked line (probe each: the key `correct`, the retyped subject
`form`, an unworked bound or a factor left inside `form`):

| Key shape | `answerForm` |
|---|---|
| a computed number (money, rate, average, count, a rounded value, a point read off a graph) | `decimal`; `fraction` / `lowest-terms` when the key is one |
| an inequality, interval, union, ordered pair, tuple, or list of numbers | the value form, applied to each bound, endpoint, coordinate, or member (`lowest-terms` for a mixed integer/fraction pair; `simplified-radical` for a radical list) |
| a labelled key whose stem prints its bare value (`x=3` after "shifted right 3 units") | `solved:x` with the value form |
| "translate into an equation" | `translation` |
| a Simplify keyed one fraction with a sum or difference in either half | `single-fraction reduced-fraction` |
| a Multiply or Simplify keyed a combined polynomial; a binomial expansion; a general-form conic; a polynomial tuple | `expanded distributed no-like-terms` |
| a long-division key with a remainder; a partial-fraction sum; a polar-to-rectangular equation; a complex key $a+bi$ (and a list mixing real and complex zeros) | `expanded no-like-terms` |
| a radical sum (`3+2\sqrt2`) | `simplified-radical no-like-terms` (`expanded simplified-radical no-like-terms` for a Multiply); a rationalized radical fraction takes `simplified-radical` alone |
| "Factor" / "Factor completely" with a complete key | `factored-completely`; a GCF-only ask adds `gcf-factored` (with `factored` when its key is not complete) |
| a solve-for or variation key that is a fraction; a combined sum | `solved:<v> single-fraction reduced-fraction`; `solved:<v> no-like-terms` |
| a dependent-system general solution the source prints as a tuple | `no-like-terms` (not `expanded distributed`, which refuses the source's own `\frac{x+3}{2}`) |
| a linear model or line | `slope-intercept-form` / `point-slope-form` / `line-standard-form` (each requires every number finished) |
| an exponential model; "change to base $e$" | `exponential-model`; `base-e exponential-model` (a logistic key has no token) |
| a parabola in standard form | `parabola-standard-form no-like-terms` |
| a polar conic in the source's fraction-cleared form | `solved:r no-like-terms`, stem pinning whole-number coefficients |
| an evaluated trig value: radical / rational / π-valued / inverse-trig angle | `evaluated-trig simplified-radical` / `evaluated-trig lowest-terms` / `radians single-term` / `evaluated-trig radians single-term` |
| a sinusoid or transformed-trig formula; a damped model | `no-like-terms` (reads inside the argument) |
| product-to-sum, power reduction, a sum formula expanded; sum-to-product | `no-trig-products no-like-terms` (add `distributed` when the stem says so; `expanded no-trig-products no-like-terms` for "in terms of $\sin x$ and $\cos x$"); `trig-product` |
| a single trig function of the key's argument | `single-trig-function` |
| a vector; polar-form products and roots; rectangular-to-polar pairs | `expanded no-like-terms`; `simplified-radical no-like-terms`; `evaluated-trig radians simplified-radical no-like-terms` |
| a condensed or expanded logarithm; an exact log value; a quotient of natural logs; "with a positive exponent" on a numeral power | `single-logarithm` / `expanded-logarithms` / `exact-log` / `natural-log single-fraction` / `single-power positive-exponents` |
| a binomial-expansion term | `single-term` alone |
| an "evaluate" ask the engine evaluates (factorial, finite sum, limit, derivative) | `decimal` or `fraction`; `polynomial` on a polynomial derivative |
| a three-sided estimate (`6<\sqrt{38}<7`) | `decimal` (the given middle is exempt) |
| a measured or computed quantity keyed to its significant figures (Chemistry) | `sig-figs:<n> last-digit:<k>`, with `scientific-notation` when the stem asks for it. The key is one value, what the book's own data give (`docs/subjects/chemistry.md`, "Numeric keys"); the percent band `tolerance:<p>%` and the second value `worked:<value>` are retired and do not build |
| a differential (`2xe^{x^{2}}dx`, `4\pi r^{2}dr`; Calculus) | `differential`, alone — probe the key, the labelled `dy=…`, the sum with `dx` on each term, the coefficient alone (`form`), a wrong coefficient |
| a general antiderivative or indefinite integral (`-\cos x+C`; Calculus) | `plus-constant`, alone — probe the key, a writing that differs by a constant, the key without `+C` (`form`), `+K` (`form`), a wrong antiderivative |
| the general solution of a differential equation, its constant not an added term (`Ce^{3x}-\frac{2}{3}`, `\frac{1}{C-x^{2}}`; Calculus) | `general-solution`, alone — probe the key, a rewriting with the constant renamed (`2C`, `-C`), a proper part of the family (`e^{x+C}` for `Ce^{x}`: `form`), the key without its constant (`form`), `K` for `C` (`form`), a wrong family *(December 21, 2026)* |
| a value read off a graph (Chemistry) | `reading:<division>`, alone, on the value the figure's plotted data give (`docs/subjects/chemistry.md`, "Graph readings") |
| a reflected log (`\log_2(-(x-1))`), a polar-form key | no form (the token grades the key `form` against itself) |

## GraphPlot: answer shapes and graph recognition

This continues the core's `graphplot` usage block.

`answer` shapes: `{slope,intercept}`, `{x}`, `{y}`, `{system:[…]}`,
`{asymptotes:[…]}`, `{quadratic:{a,b,c}}`, `{points:[[x,y],…]}`. A `points`
answer lists 1–12 distinct targets (5 is the typical precalculus table size);
the learner must place every one, in any order, and each target must sit
inside the grid bounds and on the snap lattice or validation rejects the
config. Only the placed points are graded, never the curve through them.
Partial credit feedback reports how many are placed correctly.

An `asymptotes` answer lists one to three distinct member lines — each
`{x}`, `{y}`, or `{slope,intercept}`, so vertical, horizontal, and slant
asymptotes all grade — e.g.
`{"asymptotes": [{"x": 2}, {"x": -3}, {"y": 4}]}`. The learner draws each
member with two points; the set is graded order-agnostic with partial-credit
feedback. Every member must have at least two snap-lattice points inside the
grid or validation rejects the config, so keep asymptote equations
lattice-friendly ($x=-\tfrac{2}{5}$ needs a fillin unless the snap is that
fine). Use this form for "find the vertical/horizontal asymptotes" prompts
whenever the equations are lattice-reachable; it has no `plotPoints` and is
exempt from the three-point rule below.

A line or quadratic answer may add `plotPoints: N` (2–12), e.g.
`{"slope": 2, "intercept": -1, "plotPoints": 3}`: the learner places N
distinct points of their own choosing, all on the line. Use this when the
question leaves the choice of points to the learner; use `points` when the
question names the x-values. `plotPoints` never exists on system members.

**A quadratic with `plotPoints: 3` or more is graded ORDER-AGNOSTICALLY,
and the vertex need not be among the placed points.** The grader fits the
curve through the learner's whole set and compares its `a` and vertex with
the answer ("Graph $y = x^2 + 10x + 24$ using its intercepts, its vertex, and
its axis of symmetry" is answered by $(-6,0)$, $(-4,0)$, $(0,24)$). Do not
write a question that depends on which point is placed first, and do not
promise a "vertex" handle label: it appears only on the two-point form, which
corpus policy forbids. `notOnParabola` means two points share an x-value, the
points are collinear, or a point lies off the curve the others determine.

**Author `plotPoints: 3` (or more) on every line and quadratic answer** —
the lint rejects a line or quadratic graphplot that asks for only two
placed points, because two points can be reproduced from the answer display.
Pick the grid so at least N snap-lattice points sit on the answer object;
validation rejects an unwinnable ask, and a quadratic's vertex must itself be
on the snap lattice inside the grid.

**Leave slack above `plotPoints` — validation requires it.** A line or
quadratic whose reachable lattice points merely *equal* `plotPoints` fails
`npm run lint`: the learner would have no choice of points. Fractional slopes
bite: on −7..7, $y = \tfrac14 x + 2$ reaches only $(-4,1)$, $(0,2)$, $(4,3)$;
doubling the grid (−14..14 reaches seven) is the usual fix. Widen rather than
lower `plotPoints` where you can — and do not widen past the section's
established convention without saying you did.

Reachability is measured against what the component can produce: snapping
rounds to the lattice and *then* clamps to the bounds, so each bound is
reachable whether or not it sits on the lattice. `snapToGrid`,
`reachableValues`, and the validator share that one model — do not
reintroduce a second one.

GraphPlot configuration is validated during `npm test`: grid bounds and steps
must be finite, minimums must be below maximums, snap/grid/tick steps must be
positive, and the answer shape must match one of the supported forms.

**Graph production and recognition.** Any regular section carrying two or
more `graphplot` exercises also carries at least one `mode="graph"` multiplechoice —
recognizing a correct graph among plausible wrong ones is a distinct skill
from producing one. A lone graphplot needs no companion. The lint reports a
section with two or more graphplots and no recognition MC as an error;
Knowledge Checks are exempt (the math edition's playbook governs their mix).
There is no upper bound (distractors that encode boundary style and shading,
which no answer form grades, justify several). What CAN be a graphplot is
bounded by the answer forms — line, points, system, quadratic, asymptotes;
every graph ask those forms cover is already a graphplot, so only a new
answer form reopens the question — then re-read the sections whose graph
asks it covers. Curve families with no form — exponential,
logarithmic, sinusoid, radical, absolute value, piecewise, conic, polar,
inequality regions — stay static figures with a `fillin` or
`multiplechoice` about them.

Hazards a conversion or a new graphplot must clear:

- **The exercise's own answer graph, pre-rendered above it.** A prompt
  ("Graph $f(x)=\ldots$ by using its properties."), then a static figure of
  the solved graph with the vertex in its `aria-label`, then a fill-in asking
  for that vertex hands a screen-reader user the answer. One blank-grid
  `graphplot` replaces the triad. Check the pinned CNXML first: if the source
  has no figure there, the answer graph is a local artifact.
  `grep -n 'aria-label="The graph of' <file>` finds the shape.
- **A rendered figure can leak the answer to a NEIGHBOURING item.** A
  recognition MC's option figures print the object's vertex, intercepts and
  asymptotes, and its `ariaLabel` names them — so a nearby property fill-in
  about the same object becomes readable. Read the items on both sides before
  settling the option specs, and put the recognition question *after* the
  property questions about the same object.
- **A graphplot under the worked example of the same equation is
  transcription.** Check the CNXML for the Try It that actually follows the
  example — a page that substituted the example's own equation has a fidelity
  defect, and restoring the source equation fixes both.
- **Fractional slopes are JSON numbers.** `parseGraphPlotConfig` requires
  `typeof value === 'number'`, so $\tfrac13$ is `0.3333333333333333`; the
  grader's `1e-9` tolerance absorbs the float error. Follow the section's
  existing grid convention (`grep -n '"answer"'` the file) rather than a
  default window that leaves `plotPoints: 3` exactly three lattice points.
- **Do not restate what the component already prints.** `<graph-plot>`
  emits its own instruction line ("Place two points on each line — the
  first two make one line, the next two the other"), so a question ending in
  the same sentence renders it twice.
- **A rewritten exercise is a re-read exercise, and so is a rewritten
  apfigure that an exercise reads from.** `node
  tools/verify/answer-ledger.mjs prune content` drops the stranded record;
  then record the new verdict per the core playbook's §4. If the replaced
  fillin is named in `SOUND_COINCIDENCES` (`tools/verify/verify-replay.mjs`),
  delete that entry (the allowlist test fails with "matched 0"). Converting a
  fillin moves the replay floor, so end the session with
  `npm run baseline:update`.
- **Run `npm run ci`, not just `npm test`,** when a graphplot lands above an
  existing one: the page renumbers, and a Playwright spec that reached its
  card by position silently retargets. Select a `graph-plot` in a test by
  its authored config — ``graph-plot[data-config*='"slope":3,"intercept":-1']``
  — never by `.nth(n)`.

## Static figures: graph-core rules

This continues the core's `apfigure` usage block.

The placement pass treats tick digits, the axis letters, `texts`
annotations, and every already-placed label as obstacles, and scores a
stroke passing *through* a candidate box far below one merely nearby.
Dashed guide lines (asymptotes, boundaries) are emitted gapped behind any
label ink or tick digit they cross, and the two digits sharing the corner
cell by the origin de-collide on their own. SOLID strokes are never gapped
in the geometry — a solid curve with chunks missing reads as dashing, which is
a mathematical statement — so a solid stroke meets a tick digit by paint
alone, in three ways:

1. **Every stroke passes behind the tick digits.** The renderer cuts a 1.5px
   glyph-shaped halo around each digit (an SVG mask, so it works on any
   background). A box-shaped gap reads as a hole in the curve; a halo the shape
   of the glyph reads as the curve running under the number, which is why the
   geometry stays whole and the digit stays legible. `tickKnockout: false`
   opts a spec out.
2. **A digit a solid stroke crosses moves to the clear side of its axis** — a
   y digit to the right of the y-axis, an x digit above the x-axis — when that
   spot is free of strokes, plotted dots, and text; otherwise it stays and the
   knockout handles it. A branch that rides along a digit row needs the move;
   the halo alone would leave the whole row struck through.
3. **`xTickOffset` / `yTickOffset` (px) push the digit row or column away from
   its axis**, the tick marks staying on it; relocation is skipped on that
   axis, because the author has placed the digits. Use them where a curve
   crosses the digit row on both sides (the sound wave of 7.4: digits below
   the trough). Never hand-draw ticks as `segments` or digits as `texts`.
4. **`xTickFormat` / `yTickFormat`** (`'pi'` or `'fraction'`) print an axis in the units the mathematics uses, so a trigonometric
   graph never fakes its π ticks with `texts`. On a `'pi'` axis that axis's
   `xTickStep` and `xGridStep` (and the `tickStep` / `gridStep` they default
   from) are in units of π — `xTickStep: 0.5` ticks every π/2,
   `xGridStep: 0.25` draws gridlines every π/4 — and each digit prints as a
   reduced fraction of π (`π/4`, `π`, `3π/2`, `−2π`); `'fraction'` keeps
   plain units and prints reduced fractions (`1/40`, `3/40`, `−1/2`;
   integers stay plain). The step is snapped once to the nearest n/d with
   d ≤ 64, so `0.166667` is π/6 exactly. These are ordinary tick digits —
   tick size, knockout, relocation, offsets — and the `figure-hand-ticks`
   lint refuses a row or column of `texts` that spell tick values at their
   positions, or three short `segments` straddling an axis.
5. **`xMarks` / `yMarks` name a position on an axis** — $x=a,$ $y=L,$
   $L+\varepsilon,$ $a-\delta,$ $f(a)$ — as one tick mark (the numbered ticks'
   length, stroke, and colour) with its label where that axis's digit
   stands: `"xMarks":[{"at":2,"label":"a"}],
   "yMarks":[{"at":3,"label":"L + ε"}]`. The label prints at the digit size
   and in italic like the axis letters (`"italic": false` sets it upright), an
   ASCII `-` prints as `−`, and Greek letters and subscripts are written as the
   characters themselves (`"a - δ"`, `"x₀"`). It is a tick digit in
   everything above — knockout, relocation, the offsets, the fit pass, the
   readability gate — and is drawn whether or not `tickLabels` is on; omit
   `label` for a bare tick. `side` (`'above'` on x, `'right'` on y) moves it
   across its axis and pins it there, out of relocation. A mark where a
   numbered digit is drawn, two marks at one `at`, an `at` outside the window,
   and an unknown key are errors. A named axis position is never a `texts`
   entry beside a bare axis: the letter needs its tick. The
   `figure-axis-letter` lint refuses one — a `texts` entry that is a name
   ($a,$ $x_0,$ $f(b),$ $a-\delta$), stands in the digit row or column, and
   has something of the figure standing at its coordinate (a point, a
   segment that touches the axis, a guide, a line, the end of a curve or an
   area). A length between two feet (the $\delta$ under an interval, the
   $c$ under an ellipse's leg) stays a `texts` entry, and so does an
   increment ($\Delta x$ under a thin rectangle, whose midpoint is within
   8px of both feet: the lint does not read a Δ label). Where the label would
   touch a stroke at its tick (5.3's 12/13 against the unit circle's rim), a
   mark with no `label` draws the tick and the label stays a `texts` entry
   clear of it.
6. **`xBareTicks` / `yBareTicks` draw regular ticks without their digit** —
   the source's unnumbered ticks, or a digit a window edge brings in that the
   art lacks: `"xBareTicks":[-3,3,8],"yBareTicks":[-9,9]` (π units on a
   `'pi'` axis). Never trim the window to suppress a digit; a value that is not
   a numbered tick of that axis is an error.
7. **`xAxis: false` / `yAxis: false` leave out an axis the window does not
   contain** — the one the engine would otherwise draw along the grid edge
   (a window $y\in[0.43,1.93]$ whose art shows only the y-axis:
   `"xAxis":false,"tickLabels":"y"`). It is an error where the axis's zero
   line is inside the window, or where that axis is numbered or carries marks.
8. **`xAxisDashed` / `yAxisDashed` dash an axis line along the spans the art
   dashes** — an axis hidden inside a solid: `"xAxisDashed":[[1,4]]`,
   `"yAxisDashed":[[0,4]]` (`[from, to]` in axis units, the `6 5` dash of a
   `dashed` stroke; ticks, digits, letter and arrowheads unchanged). A span is
   clipped to the window; one reaching the window's end dashes on to the
   arrowhead's base and the head stays solid. A span that is not two numbers
   with from < to, spans that overlap or touch, a span wholly outside the
   window, or a left-out axis is an error.

**Write line labels with no `labelSide`/`labelAt` pins first** and let the
engine choose — a pin is honored even into a collision, so state one only to
express meaning the engine cannot know. For a point label that must sit a few pixels off its chosen side,
`labelNudge: [dx, dy]` (px) shifts it without giving up placement scoring; a
`texts` entry remains the full escape hatch and is never moved.

**A word hyphen in a drawn label is the Unicode hyphen U+2010 (‐).** The
engine prints every ASCII `-` in a label, caption, title, or `texts` entry as
the minus sign U+2212, so "x-axis" would render as "x−axis"; type `-` or
U+2212 (−) only for a minus ("R-h", "b-a"), and the `figure-hyphen` lint
(`tools/lint/figure-hyphen.mjs`, every math page) refuses an ASCII hyphen
between a letter and two or more letters (`ariaLabel` is not drawn and is
exempt).

**The grid bounds are not a clip.** The fit pass sizes the viewBox around
everything drawn, so an object bigger than the window enlarges the figure: a
`circles` entry with `ry: 49` on a −12..12 grid renders a 388×1376 SVG. On a
`mode="graph"` option set, where every option shares one window, an oversized
distractor shrinks the correct option to a few pixels. Size the window to the
largest object any option draws, and if that makes the correct one
unreadable, say so rather than shipping four unreadable figures.
(`quadratics`, `curves` and `hyperbolas` do clip; the closed families —
`circles` above all — do not.)

**Only `lines`, `segments`, `points`, and `regions` can carry a label** in a
`graph` spec — a region's label rides on the boundary line the engine draws
for it. A curve family — `quadratics`, `cubics`, `polynomials`, `rationals`,
`curves`, `circles`, `polylines` — draws its stroke and nothing else, so a
`label` on one is text the engine never draws; the lint rejects it. Name a
curve with a `texts` entry. (A `slopeField` solution labels only its
`point`.) (`kind="figure"` is out of scope: `buildFigure`
labels its own families — a figure circle's `label` is a sub-object drawn
outside the rim with a leader line — and the lint knows the difference.)
An angle mark in a `kind="figure"` drawing is a figure circle with `from`/`to`
(degrees counter-clockwise from $+x$), an exact SVG arc — never chords sampled
into `segments`.

**Write exponents in a figure as superscript characters, never as TeX.** The
SVG label layer has no typesetter: `f^{-1}(x)` prints those nine characters.
Write `x²`, `x⁶`, `f⁻¹(x)`. The prose rule against `⁻` applies to *math
spans* only, not inside a figure body (an `apfigure` body or a
`multiplechoice mode="graph"` option spec), where the superscript IS the
exponent; `text-metrics.mjs` measures superscripts accurately.

**Leave a blank line on both sides of the shortcode.** `<ap-figure>` is a
custom element, so Goldmark does not treat it as an HTML block: welded to
the text around it, the figure is parsed as inline HTML inside that
paragraph, every shortcode up to the next blank line is pulled in, and the
re-parented `<fill-in>` / `<multiple-choice>` hosts throw and never render.
The lint enforces the blank lines; `tests/figures.spec.mjs` catches the
console errors if it ever does not.

Layout is machine-checked, three ways: the lint builds every authored spec
through the real engine (a spec that cannot build fails `npm test`);
`tests/figures.spec.mjs` renders every page carrying an `<ap-figure>` in both
colour schemes and fails on any text outside the fitted viewBox or any
console error; and the readability gate

```
npm run check:figures            # or: node tools/figures/check-figure-overlaps.mjs <page.md>
```

builds every spec-first figure and fails on any label printed across other
ink deeper than a 3px graze (it runs inside `npm test`). A solid stroke
crossing a tick digit is reported as tolerated and never gated (the engine
knocks the digit out and relocates it); faint strokes of every tag are
skipped; a dashed stroke crossing one IS gated, because the engine gaps
dashes behind digits.
Hand-written inline `<svg>` figures are read from the markup itself (lines,
polylines, polygons, rects, circles, ellipses, paths with their curves and
arcs flattened, `<g>` styles and transforms, `<text>` with `<tspan>`) and
checked the same way — label over label, label over ink, label past the
viewBox — each finding named `page:line`, the same `L<line>` that
`tools/figures/render-page-figures.mjs` names its render. Grid hairlines and
translucent shading are background; the only exemptions are a `(` `)` `[` `]`
endpoint glyph drawn on its number-line axis and tick, and a tick label on
its own tick. Inline-SVG overlaps fail `npm test` (`INLINE_SVG_GATES` in the tool) and
ride in `--json` under `inline`. Fix a finding by moving the label, never the
mathematics, and never gap a curve at a vertex, intercept, or plotted point;
a figure no placement can clear is redrawn spec-first.
What the machines cannot check is FIDELITY, so the visual comparison against
the PDF remains part of authoring (below).

To eyeball a spec while authoring without a Hugo server, print it as
standalone SVG:

```
node tools/figures/render-figure.mjs graph '{"ariaLabel":"The line y = 2x + 1.","lines":[{"slope":2,"intercept":1,"label":"y = 2x + 1"}]}'
```

Every math page is spec-first or `data-pictorial`:
`npm run figures:status -- <dir>` must list nothing to convert, and a hand
`<svg>` with no spec is a regression, fixed by authoring the spec (recover the
grid, objects, and labels from the geometry and fit analytic primitives, never
`smoothCurves`). A figure the engine has no primitive for — counters, base-10 blocks, geoboards, factor
trees, fraction circles, percent grids, bar charts, function machines, mapping
ovals, balance scales — is pictorial and carries `data-pictorial` on its
`<svg>` open tag; the queue lists it as `pictorial SVG (kept)` and the layout
gate keeps reading it. Never use `data-pictorial` to skip a graph, and never
hand-assemble a picture out of `polygons` and `texts`; extending `graph-core`
with a new primitive is Derek's call. `npm run figures:convert` and
`npm run figures:numberlines` remain for a legacy or hand figure that
reappears. The conversion campaign's procedure and the decision of October 7,
2026 are in `docs/archive/re-review.md` and `docs/history/math.md`.

Gate the page before moving on: `npm run verify-section -- <page>`,
`node tools/figures/check-figure-overlaps.mjs <page>` (it also reports the
page's remaining hand-written inline SVG), `npm test`, and the
visual comparison of each figure against the PDF, which no gate
replaces.

**Draw known shapes with their analytic primitive, never a spline
approximation.** `buildGraph` has exact primitives: `lines`, `quadratics`
(including `sideways`), `cubics`, `polynomials` (a `coeffs` array
$[a_0,a_1,\dots]$ for any degree), `rationals` (a `num`/`den` coefficient
pair, whose branches split at each pole on their own), `circles` (a real SVG
ellipse), `hyperbolas` (`{ at:[h,k], a, b }` draws
$\frac{(x-h)^2}{a^2}-\frac{(y-k)^2}{b^2}=1$ opening left/right from vertices
$(h\pm a,k)$, and `vertical: true` draws
$\frac{(y-k)^2}{a^2}-\frac{(x-h)^2}{b^2}=1$ opening up/down from $(h,k\pm a)$;
author the dashed asymptotes and central rectangle as dashed `lines` and
`segments`), `polylines` (straight joins — required for corners such as
$y=\lvert x\rvert$), and `curves` with kinds `sqrt`, `cbrt`, `reciprocal`,
`reciprocal-squared`, `sine`, `cosine`, `tangent`, `secant`, `cosecant`,
`cotangent`, `arcsine`, `arccosine`, `arctangent`, `exp`, `log`, and
`logistic` (each accepts `a`, `h`, `k` for $a\,f(x-h)+k$; the trigonometric
kinds add `b` and draw $k+a\,f\bigl(b(x-h)\bigr)$). The asymptotic four
(`tangent`, `secant`, `cosecant`, `cotangent`) split into branches on their
own wherever the curve leaves the grid; their dashed vertical asymptotes are
NOT drawn for you — author them as dashed `lines`. `arcsine` and `arccosine`
draw only their closed domain $\lvert b(x-h)\rvert\le 1$. `exp` and `log`
take `b` as the base and draw $k+a\,b^{x-h}$ and $k+a\log_b(x-h)$. `log` also
takes `reflect: true` to draw $k+a\log_b(h-x)$ on $x<h$. `logistic` draws
$k+\tfrac{c}{1+a e^{-b(x-h)}}$ using the TEXTBOOK's parameter names, so `c`
is the carrying capacity and `a` is the shape parameter, **not** the vertical
scale `a` names on every other kind. Quadratics, cubics, polynomials, and
curves accept `from`/`to` to trim the drawn domain, e.g. to end a curve with
an arrow mid-grid the way source art does. Match the source's arrow
conventions: no arrowhead where a domain actually ends (the origin of
$\sqrt{x}$), and helper/test lines (`lines` entries used as guides) usually
render plain in the PDF — pass `arrows: false` on them. `segments` take
`arrows` too, for the labelled "Domain"/"Range" extent rays drawn beside a
graph.

**Shade an area bounded by curves with `areas`.** Each entry
`{ top, bottom, from, to }` fills, in the `regions` shading, between two
functions on the x-interval from `from` to `to` — the area under a
curve, a Riemann rectangle, the region between two curves (where they
cross, both lobes fill). A function is a bare number (a constant;
`bottom` defaults to `0`) or one entry of an analytic family tagged by
its singular name: `line`
(non-vertical), `quadratic` (not `sideways`), `cubic`, `polynomial`,
`rational`, `curve`, `circle`, `hyperbola`, or `polyline`, written exactly as in that
family's list. A `circle` adds `arc: "upper"` or `"lower"` and refuses an
interval outside $h\pm r$ — `{"circle":{"at":[3,0],"r":3,"arc":"upper"}}`
on $[3,6]$ is the quarter of $(x-3)^2+y^2=9$; a `hyperbola` must be
`vertical: true` and adds `branch: "upper"` or `"lower"` —
`{"hyperbola":{"at":[0,0],"a":1,"b":1,"vertical":true,"branch":"upper"}}`
is $y=\sqrt{1+x^2}$; a `polyline` fills along its own `through` vertices,
interpolated at `from` and `to`, and refuses x-values that do not strictly
increase over the interval or an interval outside its x-extent —
`{"polyline":{"through":[[0,0],[2,2],[4,0]]}}`. The edge
runs through the vertices of the same entry's stroke, and the fill is
clipped to the grid; a function undefined anywhere on the interval (a pole,
a square root of a negative) is an error. An area has no stroke and no
label: draw the bounding curve, the verticals, and any rectangle outline
yourself, and name it with a `texts` entry —
`"areas":[{"top":{"quadratic":{"a":1,"c":1}},"from":0,"to":2}]` beside
`"quadratics":[{"a":1,"c":1}]` and `"segments":[{"from":[2,0],"to":[2,5]}]`.

**A direction field is `slopeField`, and a solution curve on it is the
field's own `solutions`** (December 21, 2026). One entry per graph,
`{ f, xStep, yStep }`, draws the direction field of $y'=f(x,y)$: at each
lattice point a short stroke centred on the point along the solution's
tangent there, every stroke the same length on screen, so steep and shallow
slopes read alike and the tangent stays true under unequal `xUnit`/`yUnit`.
`f` is the right-hand side as plain text — `"3x+2y-4"`, `"(x-3)(y^2-4)"`,
`"y^2-2y"`, `"x/y"`, `"sin(x)cos(y)"`, `"e^(-x)"`, `"0.2y(1-y/10)"` — read
by the engine's own small parser (`assets/js/lib/math/slope-field.mjs`;
never evaluated as code): numbers, the two variables, `e` and `pi`,
`+ - * / ^`, juxtaposition for a product, `( )` or `{ }`, and `sin cos tan
cot sec csc arcsin arccos arctan sinh cosh tanh sqrt cbrt abs ln exp`, each
with its parentheses. Two spellings that read two ways are errors, not
guesses: `1/2x` (write `(1/2)x` or `1/(2x)`) and `e^2x` or `x^2y` (write
`e^(2x)`, `x^2*y`); so are `log`, a TeX control word, and any other name.
`vars` renames the variables, independent first: `"f":"-0.4(T-72)",
"vars":["t","T"]`. The lattice is `xFrom`…`xTo` by `xStep` and `yFrom`…`yTo`
by `yStep`; the ends default to the multiples of the step inside the
window, must lie in the window, and must be a whole number of steps apart —
set them where the art's field stops short of the frame, since a stroke on
the window's edge runs half its length past it. `length` is the stroke's
length in px (default 0.6 of the smaller lattice spacing); a field of more
than 2,500 points is an error. A stroke is vertical where $f$ is infinite
(`x/y` on $y=0$) and left out where $f$ is undefined (`sqrt(y)` below the
axis, `x/y` at the origin). `"arrows": true` adds a small head at the end
of increasing $x$, for source art that draws arrows (OpenStax's direction
fields do); a vertical stroke takes none. The strokes are thin (1px), paint
over the axes and under every line, curve, and point; a stroke that a
label, a `texts` entry, or an axis letter would print across is left out
whole, and a tick digit knocks out of one like any solid stroke.

`solutions` — `[{ through: [x0, y0] }]` inside the same entry — draws the
solution through each point by integrating that same `f` in the engine
(fourth-order Runge–Kutta in screen arc length, half a pixel a step, each
step checked against its two halves), both ways from the point, in the
ordinary curve stroke. The curve is by construction a solution of the field
it lies on: never fit one, sample one into a `polyline`, or draw one with a
`curves` kind beside a field. It ends at the window's edge (a blow-up
leaves through the top or bottom), at `from`/`to` (math $x$) where the art
trims it, and where the solution as a function of $x$ ends — $f$ undefined,
or a pole of $f$ met (the circle $y'=-x/y$ stops on the axis). `arrows`
defaults to `false` (`true`, `'start'`, `'end'`); `dashed` dashes it.
`"point": true` plots the initial condition as a point, and
`"point": {"label":"(0, 1)"}` (with `labelSide`, `labelNudge`, `open`)
labels it as a `points` entry is labelled. A solution carries no label of
its own — name it with a `texts` entry. An equilibrium solution is an
ordinary horizontal `lines` entry. The field of $y'=3x+2y-4$ with its
solution through $(0,1)$ (Calculus Volume 2, 4.2):

```
{"ariaLabel":"…","xMin":-5,"xMax":5,"yMin":-5,"yMax":5,"unit":44,"gridStep":0.5,"slopeField":{"f":"3x+2y-4","xStep":0.5,"yStep":0.5,"xFrom":-4.5,"xTo":4.5,"yFrom":-4.5,"yTo":4.5,"arrows":true,"solutions":[{"through":[0,1]}]}}
```

**A curve $y=f(x)$ that no family draws is a `functions` entry, never a
sampled polyline** (December 21, 2026). `{ f }` takes the formula as plain
text in the `slopeField` expression form, with one variable — `x`, or the
letter `var` names — and draws it in the ordinary curve stroke with the
families' options: `from`/`to` trim the domain, `dashed`, and `arrows`
(both ends of every branch by default, as the families draw them; `false`,
`'start'`, `'end'`). The engine samples it on the families' quarter-pixel
lattice and bisects until no chord is longer than half a pixel on screen,
so a steep stretch is as smooth as a flat one; a branch is cut exactly on
the window's edge where it leaves, and the curve breaks at a pole, where
$f$ is undefined, and at a jump. Its asymptotes are not drawn for you
(dashed `lines`), a formula that draws nothing in the window is an error,
and it carries no label (a `texts` entry names it). `areas` takes
`{"function":{"f":"…"}}` as a top or bottom, refused where the function is
undefined or unbounded on the interval. Use a family where one fits — its
entry says what the curve is; reach for `functions` when none does: a
quotient of exponentials, a logistic solution whose shape parameter is
negative (which `logistic` refuses), a product such as $xe^{-x}.$ Write the
formula so that it does not overflow where it is drawn (`e^(40x)` over
itself is ∞/∞, undefined, and the curve stops there). Calculus Volume 2's
Figure 4.15 and Figure 4.22:

```
"functions":[{"f":"(2-6e^(4x^2+12x))/(1+3e^(4x^2+12x))","from":-5,"to":3,"arrows":false}]
"functions":[{"f":"10117551e^(0.2311x)/(9.43129e^(0.2311x)-1)","from":-3.421,"to":25,"arrows":false}]
```

**A parametric or polar curve is a `parametric` entry, never a sampled
polyline** (December 22, 2026). `{ x, y, from, to }` takes two formulas in
the `functions` form with the variable `t`; `{ r, from, to }` is the polar
curve $x=r\cos\theta,$ $y=r\sin\theta$ with the variable `theta` (or `θ`), a
negative $r$ drawn on the opposite ray. `var` names another single letter,
or `"theta"`. `from` and `to` are required, `from` < `to`: numbers, or text
such as `"2pi"`, `"-pi/2"`, `"5pi/6"`. The engine steps the parameter
uniformly and bisects until no chord is longer than half a pixel, so cusps
and fast stretches are exact; it cuts the curve on the window's edge and
breaks it at a pole, a jump, and where a coordinate is undefined. The
asymptotes are not drawn for you (dashed `lines`). Options:

- `dashed`.
- `arrows` — `false` by default, because a parametric curve has real ends;
  `true`, `'start'`, `'end'` put the ordinary OUTWARD head where the drawn
  curve begins and ends (one pair for the whole entry, not one per branch).
  A curve traced from a starting point takes `'end'`, not `true`.
- `orientation` — the source's direction marks: a list of parameter values
  (`[1, "3pi/2"]`), each a head centred on the curve there and pointing the
  way the parameter increases; `true` is one at the middle of the range. A
  value where the curve is out of the window, or at a cusp, is refused. To
  trace a curve the other way, rewrite the formulas (`-t` for `t`).

`areas` takes `{"parametric":<entry>}` in place of `top`/`bottom`/`from`/`to`
and fills what the curve encloses over the entry's own `from`/`to`, closed by
joining its ends (a cardioid, one petal). `"toPole": true` closes it through
the origin instead (a polar sector), and `"inner":<entry>` closes it back
along a second curve traced in the same direction: between two polar curves,
or down to the axis with `{"x":<the same x>,"y":"0",…}`. A region common to
two curves is two or more sectors, one per stretch where a single curve is
the nearer. A curve that breaks inside its range is refused as a boundary.
The entry is not a `top` or `bottom`.

Also refused: `r` together with `x` or `y`, a missing `from` or `to`, a
`label` (a `texts` entry names it), an unknown key, a curve or a fill with
nothing in the window. A cycloid with its orientation, and a rose on a faint
polar grid with one petal shaded:

```
{"ariaLabel":"…","xMin":-1,"xMax":14,"yMin":-1,"yMax":4,"unit":30,"xTickFormat":"pi","xTickStep":1,"xGridStep":1,"tickLabels":true,"parametric":[{"x":"t-sin(t)","y":"1-cos(t)","from":0,"to":"4pi","orientation":["pi","3pi"]}]}
{"ariaLabel":"…","xMin":-4,"xMax":4,"yMin":-4,"yMax":4,"unit":40,"grid":false,"circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true}],"lines":[{"slope":1,"faint":true},{"slope":-1,"faint":true}],"parametric":[{"r":"3sin(2theta)","from":0,"to":"2pi","orientation":["pi/8"]}],"areas":[{"parametric":{"r":"3sin(2theta)","from":0,"to":"pi/2"}}]}
```

**Curves with no primitive are sampled from their exact equation into
`polylines`, and `polylines` are NOT clipped to the grid.** That is now for
a curve with neither form above: a $y=f(x)$ is a `functions` entry, and a
parametric or polar curve — a polar conic, a rose — is a `parametric` entry,
as a rotated conic may be too (its rotated $x(t),$ $y(t)$). Finished pages
whose rotated conics, polar conics, damped waves, and roses are sampled
`polylines` stand; the sampling is analytic, not a spline. Drop
every sample outside the window (splitting a branch into separate runs where
it leaves) or the curve runs off the figure. In `figure` mode, which has no
ellipse primitive, sample ≥120 points for a closed ellipse — a 24-point
polygon shows its corners at zoom. Double-cone conic-section schematics (a
cone cut by a plane, hidden portions dashed) come from
`node tools/figures/cone-schematic.mjs` — an exact construction under the
§9.2 oblique projection — never from an hourglass wireframe; keep such a
composite to two panels, because a `figure` wider than ~340 px scales its
label font up until adjacent titles collide. A `figure`-mode dimension
diagram draws the object it dimensions (a cooling tower's sides are sampled
from its own hyperbola, not left as bare dimension lines). Regenerate a cone schematic from the tool and never hand-edit its segments; a large panel passes `rimSamples` / `traceSamples` (10.3 uses 60/40).

**A polar grid is `faint`**. Draw the rings as `circles`
and the spokes as `lines` — or as `segments` from the pole to the rim, for a
half grid whose spokes must stop at the axis — each with `faint: true`: the gridline style
(hairline, 20% opacity, flush with the grid edge), never dashed, no
arrowheads, no label (each throws), and no placement obstacle — a label may
sit on a ring as it sits on a gridline. A ring is never dashed and never
split into arcs to dodge a label; the tick-digit knockout handles whatever
passes under a digit. Name a ring or spoke with a `texts` entry. The
readability gate skips faint strokes.

When a graph's window never reaches the origin — a year axis, a dollar axis —
`tickLabels` still labels both axes along the drawn edges. Turn digit
grouping off per axis with `xTickGrouping: false` so a year reads 1975 rather
than 1,975. Where the source numbers only one axis, `tickLabels` also takes
`'x'` or `'y'` to label that axis alone. The tick options `xTickOffset` /
`yTickOffset`, `tickKnockout`, `xTickFormat` / `yTickFormat`, the
lettered marks `xMarks` / `yMarks`, `xBareTicks` / `yBareTicks`,
`xAxis` / `yAxis`, and `xAxisDashed` / `yAxisDashed` are described under the graph-core rules
above.
Every arrowhead the engine draws — axis, line, curve, `figure` arrow mark,
number-line annotation — is one shape, 10 px long and 7 wide (apex 39°; a
10 × 10 head read as a ▼ glyph on a line at 26.57°). Write absolute value in a
label with the ASCII `|`, which the engine draws as a paren-height bar (Helvetica's `|` glyph reads as `l`); never substitute `∣`
or `｜`.

Gridlines sit on multiples of the grid step, as tick labels sit on multiples
of the tick step — never at `xMin`, `xMin + step`, …. So
a window edge may be whatever the curve needs (`xMin: -3.5`, `yMin: -30`
under a step of 50) without moving the lattice off its ticks. Where a step is
too dense to draw, the engine thins it to a spacing that divides the tick
step, so every tick still has a gridline. What the engine cannot supply is a
step that suits the window: a zoomed window (`xMin: 2.4, xMax: 3.1`, ticks
every 0.2) under the default `gridStep` of 1 draws one vertical gridline, at
3, or none at all — set `xGridStep`/`yGridStep` to the tick step when the
grid is meant to show.

`buildNumberLine` draws a single boundary with `marker` + `shade`, and any
compound set — $(-\infty,2)\cup(2,\infty)$, $[1,3]\cup(5,\infty)$ — with
`intervals`: one entry per heavy stretch, each `{ from?, to?, fromType?,
toType? }`. Omit `from` or `to` to run that end to the arrow, and mark
excluded endpoints `'open'` so they render hollow (a hollow circle, like
an open point of a graph — `"open": true` — is knocked out of every stroke
under it: no baseline, axis, gridline, curve, or shading shows through the
hole, and no spec fills it or stops a curve short of it by hand). `fromType`/`toType` also
take `'paren'` or `'bracket'`, which draw the interval-notation glyph on
the axis instead of a circle — `(` or `[` at a `from`, `)` or `]` at a
`to` — with the stretch running from the glyph and, under a paren, no tick. The layout checker exempts a lone `(` `)` `[` `]`
glyph crossed by the solid axis, its tick, or the shaded ray, as the inline
pass always did. Two more props: `step` — tick spacing
(default 1); with it, `min` and `max` may be any finite numbers so long as
(max − min) / step is a whole number, and labels print with as many
decimals as the longest of min, max, and step carries — 0..1 by 0.1 reads
0.0 … 1.0, −1..0 by 0.01 reads −1.00 … 0.00, an integer step on integer
ends prints plain; and `labelEvery` — label every k-th tick counting from
min (default 1, a positive integer); the unlabelled ticks between are minor
ticks, drawn shorter (±4 px against ±6 px).

Four more props: `width` — px length of the line (default 264; the hand drawings
run 528, and eleven two-decimal labels or hundredth ticks collide at 264,
so a tenths-or-finer line takes 528); `labelDecimals` — the decimals every
tick label prints, refused unless every labelled value is exact at that
precision (step 0.01 labelled every 10 may print 0.0 … 1.0); on `points`,
`labelSide: 'below'`, `labelNudge: [dx, dy]` px, and `leader: true` (a
hairline from the dot to a nudged label — 3/4 beside 6/5 part this way);
and `annotations` — `[{ kind, side?, label?, from?, to?, at?, arrows? }]`
with kinds `arrow` (from → to, head at `to`, or `arrows: 'start' | 'both'`),
`arc` (from < to, label at the apex: a distance "3", a jump "0.2"),
`pointer` (a short arrow at `at`, label beyond it: "zero"), and `text` (a
caption centred at `at`: "Negative numbers", "← smaller"). Positions are
values on the line, never px; `side` is `'above'` (default, which drops
the line 34 px to make room) or `'below'`. One colour: a source's red and
blue arrow pair becomes an above/below pair told apart by its labels. The
lint reads three numeric `text` annotations sitting on their own values as
a hand tick row, like three `texts` on a graph.

A sign chart is a number line
with `rows` — `[{ side?, label?, signs: [{ at, text }] }]`, each row a line
of `+` / `−` signs centred on the VALUES `at` (one per interval), 20 px per
row above (default) or `side: 'below'` the line, listed in reading order top
to bottom, with `label` ("x − 1", "(x − 1)/(x + 3)" — flat, no fraction bar)
right-aligned left of the left chevron — and `dividers` —
`[{ at, dashed? }]`, dashed verticals at the zero partition numbers spanning
the rows and skipping the tick-digit band. The solution set is the usual
`intervals` with `paren` / `bracket` ends. A side carries rows or
annotations, never both; the lint reads a numeric row sign like a numeric
caption.

A particle's path along a coordinate axis is a number line with `path` —
`{ stops: [{ at, label? }, …], beyond? }`, the start and every turning
position in order of travel. The engine draws a dot at the first stop, each
leg in its own lane higher than the last (16 px over the line, then 18 px
apart; the line drops to fit), and joins consecutive legs with a turn-around
— two exact quarter-circle corners and a short vertical whose outer edge
sits on the stop's value, with a dot at its middle. Every leg but the last
carries an arrowhead mid-leg in its direction of travel; the last carries
one at its tip only — `beyond: true` sends it on past the axis's end, and
without it the path ends in its head on the last stop. A stop's `label` sits above the
start dot (beside it if a higher leg would strike it), beside a turn on the
side it bulges toward, and past a closed path's tip. Every interior stop
must reverse the direction, and the above side then carries no
annotations, rows, or point labels (put them `side: 'below'`).
Example 3.36's path, $s(0)=4,$ $s(2)=24,$ $s(4)=20,$ then right:

```
{"ariaLabel":"…","min":-8,"max":24,"step":4,"path":{"stops":[{"at":4,"label":"t = 0"},{"at":24,"label":"t = 2"},{"at":20,"label":"t = 4"}],"beyond":true}}
```

**A "generic" source curve is still a function: fit a formula, then render
the formula.** When the source shows a freeform-looking curve (a wavy
vertical-line-test graph, a smooth curve through labeled points), fit a
cubic through the labeled points and stated extrema, or use a `sine` curve
for a wave, and record the fitted formula in the source ledger. Do not trace
it with `smoothCurves`: its spline pins a zero tangent at every extremum and
is only $C^1$ at the knots, rendering flat plateaus and curvature kinks.
`smoothCurves` is a last resort for source art that truly has no formula; it
requires `freeform: true` in each entry; a spline's rendered output that
fails the content lint is a lint error, and so is an unacknowledged
`smoothCurves` in a figure spec. `tools/figures/graph-core.test.mjs` guards this geometry.

**An engine change is checked by a snapshot before and a compare after;
every existing figure must render byte for byte.** Before touching
`assets/js/lib/math/graph-core.mjs`, run `npm run figures:snapshot --
<before.json>` (every `apfigure` body, `mode="graph"` option, and legacy
`data-spec` under `content/`, serialized through `toSvgString`); after it,
`npm run figures:compare -- <before.json>` lists every figure whose SVG
changed and exits 1 on any. Pass `--exclude <path>` to both for a page being
edited during the change. A difference is a regression unless the change
was meant to move that figure, and each intended one is named in the run's
report (`tools/figures/figure-regression.mjs`; 2,062 figures, December 20,
2026).

The lint validates every `apfigure` body (JSON that parses, a non-empty
`ariaLabel`, a spec the engine accepts; any `smoothCurves` entry must carry
`freeform: true`).

Do not paste or download textbook equation images into content. Write
equations as KaTeX, recreate tabular relationships as Markdown tables, and
use `apfigure` for diagrams and graphs. File-backed Markdown/HTML images,
raster formats (`.png`, `.jpg`, `.webp`, and similar), and inaccessible
inline SVGs are rejected by the content lint.

Recreated graphs and diagrams still require visual comparison with the PDF.
Check geometry, labels, axes, endpoints, direction, and dark-mode contrast; a
valid accessible SVG can still be mathematically wrong.

### Notation the grader cannot take yet

The Compute Engine's LaTeX reader sets these limits; each was confirmed
through the real grader. `verify-section` reports an invalid parse as
ungradeable, so such a page cannot ship. Do not fight them: write the exercise another way,
or extend `preprocess()` first and add the test with it.

| Notation | Where it would arise | What happens |
| --- | --- | --- |
| `\langle a,b\rangle` | vector component form | parses invalid |
| `\binom{n}{k}` | binomial theorem | parses invalid |
| `\lim_{x\to0^+}` | one-sided limits | parses invalid |
| `{}_nP_r`, `{}_nC_r` | permutations, combinations | parses as a nonsense product; caught by the nonsense-parse guard in `verify-section` |
| `2(4i-3j)-(2i-j)` (an unsimplified vector combination) | vectors (Precalculus §8.8) | `i` is the engine's imaginary unit and its complex arithmetic is wrong (see `tools/verify/verify-answers.mjs` `hasComplexDivision`), so a parenthesized combination grades `incorrect` against its keyed result. The distributed spelling (`8i-6j-2i+j`) and the simplified result grade correct — key vector results as bare $ai+bj$. Folding `i`/`j` into basis symbols would make every "compute $2\mathbf{u}-\mathbf{v}$" item passable by retyping its prompt, so it would need a form token on each of those keys |
| `D`, `N` as variables | `D` for distance, `N` for a count | reserved by the engine as the derivative and numeric-evaluation operators; any answer using them is ungradeable. Rename the variable (`d`, `n`). |
| `x'`, `x^{\prime}` (a primed variable) | rotated axes (Precalculus §10.4) | **taken**, by folding: `preprocess()` rewrites every spelling of a primed letter — `x'`, MathLive's `x^{\prime}` / `x^{\doubleprime}` / `x^{\prime2}`, `\theta'` — onto one subscripted symbol (`x_{p}`, `x_{pp}`) on both sides, so a primed answer grades on value and shape. A genuine `f'(x)` derivative is folded too (the symbol $f_p$ applied to $x$), so derivative answers key the resulting expression. A learner's written label is stripped before grading the way `f(x)=` is: `f'(x)=2x+3`, `f^{\prime}\left(x\right)=2x+3`, `f'(3)=6`, `f(2)=5` (a numeral argument is a label, never the output $y$), and `\frac{dy}{dx}=2x+3` all grade on the value that follows |
| `\ln^5(2)`, `\ln^2x`, `\ln^2\left|x\right|`, `\log_b^2x` (a power of a logarithm) | integrals and derivatives of logarithms (Calculus) | **taken**: `preprocess()` reads a logarithm to a positive whole power as the power of the logarithm (`\left(\ln(2)\right)^{5}`) in a response, a key, and an `accept` member. `\ln(x)^2` was already $(\ln x)^2$. `\ln^{-1}(x)` stays invalid, never a silent reciprocal |
| `\sinh`, `\cosh`, `\tanh`, `\coth`, `\operatorname{sech}`, `\operatorname{csch}` and their inverses | hyperbolic functions (Calculus §6.9) | **taken** in every spelling: `\operatorname{…}`, `\text{…}`, `\mathrm{…}`, the field's own `\operatorname{\mathrm{csch}}`, and `\coth^{-1}`. The answer field types all six by name (browser test). Still refused: a name alone in braces (`{\operatorname{sinh}}x`) |
| a polar-form key `r(\cos\theta+i\sin\theta)` (products, quotients, roots; Precalculus §8.5) | complex numbers in polar form | **no `polar-form` token**: the key grades by value, so the rectangular $a+bi$ entry and a coterminal argument outside $[0,2\pi)$ both grade `correct`; the 8.5 page and the chapter 7–12 knowledge check accept that and say so in their footers |

`^\circ` is exact: the engine converts it, so `30^\circ` and `\frac{\pi}{6}`
are the same value and each is accepted for the other. A prompt that must
have degrees (or radians) says so in the question and declares `degrees` or
`radians`. `checkAnswer` spells `^\circ` out as
`\cdot\frac{\pi}{180}`, so `1400^\circ` does not equal `320^\circ`. **A
coterminal answer is therefore compared strictly** — only the keyed
representative grades correct, so say which the question wants ("the
coterminal angle between $0^\circ$ and $360^\circ$"). The right
degree count typed without its mark (`240` against `240^\circ`, with or
without `degrees`) is `form` — "That number is right — now write it in
degrees, with the degree symbol" — the mirror of the `unit` verdict below,
per list member and pair coordinate too (`(22,68)` against
`(22^\circ,68^\circ)`). A wrong count and the key's radian value
(`4.18879` against `240^\circ`) stay `incorrect`.

The closed-class programme behind `answerForm` and its lint rules is in
`docs/history/math.md`.

## Standing notes from the closures

Each explains a lint error or a grader behavior an author will still meet:

- **Write quotients as explicit `\frac` in `answer`.** A slash quotient with a
  juxtaposed factor (`-1/20(x-20)^2+20`, `y=1/2x-5/2`) parses as
  $\tfrac{-1}{20(x-20)^2}+20$ and $y=\tfrac{1}{2x}-\tfrac52$: both sides of the
  self-check mis-parse identically, so no gate fires, and a learner typing the
  intended answer (MathLive turns `/` into a real `\frac`) is marked wrong.
  The lint rejects any answer matching a slash quotient followed by a
  juxtaposed letter, parenthesis, or macro.
- **A bare trig or log argument is the monomial run after it.** `\sin 2x`,
  `\sin xy`, `\tan\pi x`, and `\sin x^2` (sin of $x^2$) read as written; the
  run ends at the next `\ln`, `\log`, `\exp`, `\sqrt`, `\frac`, `e^{…}`,
  `\cdot`, `\times`, a trig function after a logarithm, or a bracket after a
  letter. So `\csc^2x\ln x` is $\csc^2(x)\ln x$, `\ln x\sin x` is
  $\ln(x)\sin x$, and `\cos x(x+1)` is $\cos(x)(x+1)$, while `\sin 2(x+1)`
  keeps the bracket in the argument.
- **An interval-notation ask needs an interval-shaped answer.** The grader
  reads the right set in the other notation as `form` and names the KEY's
  notation, so `u>10` behind "write the solution in interval notation" tells
  the learner who types `(10,\infty)` to write it as an inequality. The lint requires an interval-shaped answer (every `\cup`-joined
  part opens with `[` or `(`) behind any interval-notation ask.
- **Money and units on a bare-number key**. When
  `answer` is one bare number, `checkAnswer` drops a leading `\$` (the
  learner typing the price the page prints grades `correct`) and reports a
  right number followed by unit words (`140 miles`, `74\text{ ft}`,
  `36ft^2`) as `unit` — the fill-in says "Right number — enter it without
  the unit" — never `correct`, since a rule that took "140 miles" would take
  "140 feet". One trailing letter stays a variable (`140x` is `incorrect`),
  and percent is untouched. The question still names the unit. The same
  rules hold per member of a list of bare numbers (`\$8,000, \$17,000` is
  `correct` against `8000,17000`; `75 mph, 60 mph` is `unit` against `75,60`)
  and per coordinate of a pair of bare numbers (`(22^\circ,68^\circ)` is
  `unit`), and a `\$` before a number in an inequality or interval is dropped
  (`s\geq\$4,000,000`). A braced comma (`5{,}250`) is digit grouping even
  inside a pair or interval. A pair key also accepts its coordinates typed
  as labelled equations (`x=6, y=1` for `(6,1)`): distinct one-letter labels,
  read in the order typed except that `x`, `y`, `z` always go in that order. A key that is one numeral fraction or mixed number
  takes the unit rule too: `\frac{1}{6}\text{ hours}` and
  `2\frac{1}{2}\text{ hours}` are `unit` against `\frac{1}{6}` and
  `2\frac{1}{2}`; a wrong value with a unit stays `incorrect`. A degree mark
  (`-6^\circ`, `96^\circ F`) is a unit the same way; a list of bare numbers or
  numeral fractions takes the unit rule per member (`3,2,\frac12 Hz`); and a
  fraction typed with a unit against a decimal key reports `unit`. A leading
  `\approx` (or a label, `x\approx`) is dropped on a bare-number key, on a
  degree-marked key, and on each member of a list of bare numbers
  (`\alpha\approx27.7^\circ,\beta\approx40.5^\circ`). A Greek letter is a
  coordinate label too: `r=9.85,\theta=204^\circ` grades against
  `(9.85,204^\circ)` in either order.
- **A written function label is stripped before grading.** `f(x)` boxes as
  `Multiply(f, x)`, so `checkAnswer` strips a written
  one-letter-applied-to-one-letter label — only when no further `=` remains —
  and the variable-name guard does not apply to it: $f(x)$ and $y$ both mean
  the output. Against a key that writes no `=`, a label whose argument is an
  expression (`g(m^2)=4m^2-7`, `f(x+2)=…`, `h(f(-2))=5`) or which is itself
  applications joined by `+`, `-`, `\cdot` (`f(x)+f(2)=x^2+4`,
  `h(x)+h(1)=2x+4`, `-f(x)=…`) is stripped too: it names the quantity the ask
  asked for. Not stripped: a name inside its own argument (`x(x+2)=15` is a
  product), a response with a second `=`, a quotient of applications (the
  difference quotient), a coefficient (`2f(x)=…`), and anything against an
  equation key. A one-letter label is stripped before a value form is checked
  (`x=13` passes `decimal`, `x=7+6` does not), a lowercase Greek letter is one
  (`\alpha=27.7^\circ` passes `degrees`; never `\pi`), a chained label
  (`y=f(x)=\frac{\sqrt[3]{x}}{2}`) is read as one, and a combined-function
  label is stripped against a value key (`(f+g)(x)=`, `(f-g)(-2)=`,
  `(f\cdot g)(2)=`, `(fg)(x)=`, `\left(\frac{f}{g}\right)(x)=`,
  `(f/g)(-5)=`).
- **The re-expression lint checks the declared form BEFORE grading a
  candidate span through the engine**, because grading is value-then-form and
  the engine's `simplify()` effectively never returns on a conjugate radical
  quotient.
- **The engine can hang, and the grader routes around it.**
  Measured against the pinned 0.58.0 the engine has two distinct hang sites,
  and `ce.timeLimit` interrupts neither: `isEqual()` never returns once either
  operand keeps a radical-denominator quotient
  ($\tfrac{\sqrt{2}}{\sqrt{x}-\sqrt{3}}$ — against *any* comparand), and
  `simplify()` never returns on some differences of variable-radical
  expressions. `equivalent()` in `assets/js/lib/math/check-answer.mjs` routes both classes
  to bounded numeric sampling (see the guard banner there). A third
  `isEqual()` hang: a negative power over a symbol times a rational with no
  terminating decimal — `(6u)^{-3}`, `(3u)^{-2}`, `\tfrac13u^{-1}`, against
  any comparand; every negative power over a symbol is sampled too.
- **The engine's `isEqual()` guesses on a variable exponent too.**
  `\frac{9^n-8^n}{9^n}` against `1-(\frac{8}{9})^n` gave `correct` and
  `incorrect` from call to call (Calculus Volume 2 §5.2, December 21, 2026).
  A pair in which BOTH sides hold a variable in an exponent is decided by
  sampling — unless a base is a negative constant (`(-1)^{n+1}`), which is
  real only at integers and keeps the engine's comparison: sampled, it
  refused `(-1)^{n-1}` for `(-1)^{n+1}`. `-\cos(n\pi)` for `(-1)^{n+1}` is
  `incorrect`; a hint never suggests it.
- **A sum left standing.** An infinite series typed against a key that
  holds no `\sum` is `form` ("That still asks for the sum of the series…")
  under every form and none, before the engine tries to evaluate it; a
  finite `\sum` against a closed form in letters ($S_k$) is `form` the same
  way, and against a number key keeps the value reading that `decimal` and
  `fraction` refuse. A key written in `f(1)`, `f(2)` is read as products
  (`f(2)-f(3)` graded `correct` against `f(1)-f(2)`): such a key is a
  multiple choice.
- **The engine's `isEqual()` is wrong on a factorial over a letter.** It
  called `\frac{n}{n!}` equal to `n` and `\frac{(-1)^kx^k}{k!}` equal to
  `(-1)^kx^k`, and it floors a fraction under a factorial, so the usual
  sample points cannot read one either. A pair that writes `!` (or a
  binomial coefficient) over a letter is compared at whole-number values
  of those letters, every other letter at the usual points
  (`agreesAtWholeNumbers`; Calculus Volume 2 §6.3, December 22, 2026). A
  key with `n!` needs no multiple choice for that reason any more.
- **The engine's `isEqual()` guesses on hyperbolic functions.** It samples at
  random points, large ones included, and gave a true identity
  ($\tfrac{e^x-e^{-x}}{2}=\sinh x$) either verdict from call to call, so one
  passing probe proved nothing. A comparison over a variable that holds a
  hyperbolic function is read at fixed small points on both sides of zero
  (`hyperbolicEquivalent()`). For a new function family, run each probe many
  times and require one verdict, and include an answer that is wrong only for
  negative $x$ ($|\sinh x|$ against $\sinh x$). Those points lie in
  $[-0.61,2.47]$: a pair that writes bars or a root is also read further out
  for a gross difference ($|x-3|\sinh x$ against $(3-x)\sinh x$), and a
  radical or a negative power beside a hyperbolic function is read below zero
  as well, where the radicals chapters' nonnegative convention does not hold
  ($\sqrt{\cosh^2x-1}$ is $|\sinh x|,$ not $\sinh x$). Probe a kink outside
  the sampled interval too.
- **A bar written on one side only is read past its kink and below zero.**
  The sampler stops at its first three agreeing points (four under
  `plus-constant`), all below 9, so `\frac{1}{2\sqrt{x+4}}+|x-9|-(9-x)`
  graded `correct` against its key, and `|x|\sec^2x` against `x\sec^2x`
  (Calculus Volume 1 Knowledge Checks, December 21, 2026). Where exactly
  one side writes an absolute value, every fixed point and shift is read,
  and the mirrored points too (`agreesBeyondABar()`) — except, in the
  algebra books, in a purely algebraic pair with a radical over a variable,
  where the square-root sections' nonnegative convention holds: there `|x|`
  for `x` is taken. Probe both for every key in a variable:
  `node tools/verify/probe-answer.mjs --page <the page> --runs 25 --file <cases.json>`.
- **A variable under a radical is nonnegative in the algebra books and any
  real in Precalculus and Calculus.** The square-root sections of
  Prealgebra, Elementary Algebra, and Intermediate Algebra assume it
  ($\sqrt{x^2}$ is $x$ there, and "Simplify $\sqrt{98a^7b^5}$" is keyed
  $7a^3b^2\sqrt{2ab}$), so the grader compares a radical at positive points
  alone. That took `\frac{1}{2\sqrt{|x|+4}}` for the calculus key
  `\frac{1}{2\sqrt{x+4}}`. `data/grader.json` lists, under
  `realVariables`, the books graded over every real: there a pair must
  also agree at the mirrored points, wherever both sides are real
  (`checkAnswer(…, { variables: 'real' })`), so $x$ for $\sqrt{x^2}$ and
  `|x|` for `x` beside a radical are refused. The `fillin` shortcode reads
  the list for the page (`data-variables="real"`) and every tool that
  grades an item reads it through `graderOptionsFor(file)`
  (`tools/lib/grader-options.mjs`); a tool that grades without it grades
  by the algebra rule. **A new calculus volume is added to the list when
  it is scaffolded** — a test fails until it is — and a probe of a calculus
  or precalculus key is always given `--page`. The replay that set the list
  (December 21, 2026) is in `docs/history/math.md`.
- **Complex arithmetic: author the answer in $a+bi$ form.** The pinned engine
  has two silent defects: it divides by the denominator's modulus rather than
  its square, so $\tfrac{2+5i}{4-i}$ evaluates wrong; and a coefficient times
  a complex value whose imaginary part is exactly $+1$ loses the real part —
  `3(2+i)` evaluates to $3i$ — while `3(2-i)`, `3(2+5i)` and `(2+i)3` are
  correct. A key with a complex denominator or an unsimplified $(a+i)$ factor
  is not the value it looks like; written $a+bi$ sidesteps both, and a
  learner who types $\tfrac{3+22i}{17}$ still grades correct against
  $\tfrac{3}{17}+\tfrac{22}{17}i$. `verify-answers` skips both shapes. Complex
  values compare with a tolerance, and a numeral fraction whose numerator
  holds a radical times `i` is read (`\frac{-4\pm2\sqrt2 i}{3}` grades
  `correct`), so a complex solution list needs no "in $a+bi$ form" pin;
  `2\sqrt{-3}` still grades `incorrect` against `2\sqrt3 i`, deliberately. A
  complex key $a+bi$ takes `expanded no-like-terms`, never `decimal` or
  `lowest-terms`, which refuse the complex key itself.
- **Value comparison details.** A nonzero constant below 1 compares
  relatively, so a tiny scientific-notation key does not accept every value
  under $10^{-9}$. A logarithm of a negative argument is non-real: `\ln x`
  against `\ln(-x)` and `\ln|x|` against `\ln x` grade `incorrect`. A general
  solution keyed with $k$ beside π or a degree mark accepts `\pm k\pi` and
  `-k\pi` ($k$ ranges over every integer; `2k\pi` for `k\pi` stays
  `incorrect`), and a degree family key declares no `degrees`.
- **`\mathbf{i}`, `\mathbf{j}` (also `\boldsymbol`, `\bm`) around one letter read
  as the plain letter**, so a bold basis vector grades like `i` and `j`.
- **Epsilon is one letter in every spelling.** `\epsilon` (what MathLive's
  "epsilon" shortcut types), `ε`, and `ϵ` are read as `\varepsilon`, and a
  typed `δ` and `∞` as `\delta` and `\infty`, so a key written
  `\frac{\varepsilon}{3}` grades every spelling on its value. Write
  `\varepsilon` in keys and on the page (`docs/subjects/calculus.md`,
  ruling 15).
- **Do not "fix" deliberate conversions back.** An item authored as a
  `multiplechoice` because no token's feedback names its ask (the
  standard-form class, a quotient-to-a-power among fraction forms) is sound
  content converted deliberately.
- **The engine evaluates factorials and finite sigma sums, and it cannot
  read a `!` inside a form predicate**. Retyping `5!`,
  `\frac{12!}{6!6!}`, or `\sum_{k=1}^{5}k^2` grades `correct` against the
  keyed integer, so every "evaluate" ask declares `decimal` (integer result)
  or `fraction` (fraction result). A symbolic factorial quotient that
  simplifies to a polynomial ($\tfrac{(n+2)!}{n!}$) takes `polynomial`; one
  that simplifies to a fraction ($\tfrac{n!}{(n+1)!}$) is passable under
  every token (`single-fraction` and `reduced-fraction` fail open on `!`) —
  pose it as a `multiplechoice`. `\binom{n}{r}` is invalid and `C(n,r)`,
  `P(n,r)`, `{}_nC_r` grade `incorrect` against their values, so a count keys
  as the bare number and the printed $C(10,3)$ is not a retype hazard.
  Recursive formulas grade well on subscripts (`a_n=a_{n-1}+3`, reordered
  spellings accepted, a shifted index refused), so the question pins the
  shape ("in the form $a_n=\ldots$ in terms of $a_{n-1}$, for $n\ge2$") and
  keys $a_1$ as its own fill-in. A subscripted label (`a_n=`, `a_{27}=`,
  `S_{30}=`, `a_1=`) is stripped before every form token reads the value, as
  `x=` is, and two finite sigma sums compare term by term — a renamed or
  shifted index passes, a same-total sum with other terms does not. Key a
  sum-shaped summand in parentheses and say so in the question ("Put the
  general term in parentheses"): `\sum_{n=1}^{7}2n+12` reads as
  $(\sum 2n)+12$.

- **The grader refuses an unevaluated limit or derivative by itself**. When
  the key writes no such operator, `\lim_{x\to2}(x^2+1)` against a keyed $5$,
  and `\frac{d}{dx}(x^2+3x)` or `(x^2+3x)'` against $2x+3$, grade `form` with
  any answerForm or none; a label (`f'(x)=`, `\frac{dy}{dx}=`) and a primed
  function letter (`3f'(x)-2g'(x)`) are not refused. Every "evaluate the
  limit" fill-in still declares the shape of its number: `decimal` (integer or terminating decimal), `fraction`
  (with "as a fraction" in the question — a rounded decimal is `incorrect`,
  not `form`), or `exact-radical` (a bare radical); a radical inside a
  fraction or a sum has no refusing token and is posed as a multiple choice,
  as is every limit that does not exist. One-sided limits are asked in words
  and keyed as numbers. A derivative ask prints the function as `f(x)=…` and
  asks for `f'(x)` — `\frac{d}{dx}` never appears in a question — with
  `polynomial` on an integer-coefficient polynomial derivative (it refuses a
  fraction coefficient, and `expanded` refuses a one-term key) and
  `reduced-fraction` on a rational one. The substituted difference quotient
  `\frac{(x+h)^2-x^2}{h}` grades equal to its simplification: `polynomial`
  refuses it for polynomial $f$ and `reduced-fraction` for $f(x)=\tfrac1x$,
  but for $f(x)=\sqrt{x}$ every token fails open, so that item is a multiple
  choice.
- **A rational function grades equal to its reduced form, hole and all.**
  `x+2` — and even `\frac{x^2-x-6}{x-2}` — grade `correct` against a keyed
  `\frac{x^2+5x+6}{x+3}`, so "find an equation represented by this graph with
  a hole" and "construct a function with removable discontinuities at…" are
  posed as multiple choice among candidate quotients.
- **A "most you can spend" key rounds down.** An at-most budget, ration, or
  capacity answer is the largest value that still satisfies the constraint,
  not the nearest one: \$1,000 for 18 costumes is \$55.55, because
  $18 \times 55.56$ is over budget. Say "without going over" in the stem, never
  "to the nearest cent", which asks for the round-half-up value.

### Rulings on item shapes

Decisions made on the re-review rows that an author or fixer will meet
again (the row that made each is in `docs/history/math.md`):

- **A source Try It or exercise keeps its numbers and wording.** A converted
  Try It carrying author numbers the footer does not disclose is restored
  to the source numbers; disclose instead only when the source version
  cannot be rendered. Before "restoring" a number, read the footer, the
  `DISCLOSED_DEVIATIONS` entry, and the errata file: undoing a recorded
  correction is the defect.
- **Pins go after the source wording** and print no number and no unit
  word of their own: "Round to the nearest year." keeps the source-key
  match; a pin that names a year, or "in ft/s" written with "sec", drops it
  (the matcher reads a word as a number). Confirm with `verify-section`.
- **The drawing and the pinned prompt outrank a printed solution** that
  matches neither: fit the drawing before choosing a key.
- **A rounded application whose second quantity the source computes from
  the first rounded value** rounds each quantity from its exact value, and
  the stem pins "Compute each length from the exact solution, then round".
- **A "most you can spend" key rounds down** (above); say "without going
  over", never "to the nearest cent".
- **A chain of operations on one matrix or quantity asked as separate
  items** prints each item's starting state in its own stem; "starting from
  the result above" prints the previous key. Likewise a follow-up stem
  restates the given data ("For the same parabola $y^2+12x-6y+21=0$, give
  …"), never the previous item's key ("rewritten in standard form as …").
- **A reference chart or table directly above the Try It it answers** is a
  leak even when the source placed it there: move it below the Try It and
  disclose. A summary table far above the Practice block stays.
- **A Try It that is a scalar multiple of the worked example above it, or
  a printed expansion with its letters renamed,** prints its key: swap it
  for a keyed exercise of the same objective, as for an exact repeat.
- **A multiple choice that exists only because the grader once could not
  take the answer** (interval notation, a union, a domain or range, a
  number, a function formula) is a fill-in again with the form on every
  endpoint; categorical multiple choice (yes/no, which graph, describe the
  transformation, a graph-read estimate, a pair that cannot be one entry)
  stays. An MC whose correct option prints the next item's key becomes a
  fill-in under the shape's token.
- **A "graph the inequality" exercise split into a fill-in and a
  recognition MC** must not ask a feature the MC's graphs draw: pose the
  fill-in on a sibling exercise whose boundary is not drawn.
- **A dependent-system word problem whose source prints only "infinitely
  many solutions"** stays a how-many multiple choice; the general-solution
  fill-in applies only where the source prints the tuple.
- **"That same sequence / function" after a yes/no multiple choice** assumes
  the MC's answer: re-pose in the source's own wording or on another keyed
  exercise.
- **A translation MC's reversed-order option** ("two plus five" for $5+2$)
  is a sound distractor, not a double key.
- **"Rationalize the denominator." after "Find $\sin A$"** makes
  `verify-answers` read $\sin A$ as a subject to re-express; pin "Enter the
  exact value, with a rational denominator."
- **Gate traps:** the source-key matcher compares magnitudes, so an item
  printing $-10$ in the wording of a $+10$ source item pairs with it and
  fails — keep the source's sign and wording; "Convert $-10$ … to …" trips
  the re-expression rule, ask "What is $-10$ … in …?". A one-letter unit
  (`62 m`) reads as a variable (`incorrect`, not `unit`); square brackets
  typed as grouping grade like parentheses; a right value typed as the
  unworked calculation is told to finish it. Report a case; never widen a
  matcher or checker to pass a page.
- **A page whose footer says it omitted the source's figures** restores
  each worked example's graph and the concept figures the prose explains
  as `apfigure`s on the source window — never a Try It's or exercise's
  answer graph.

The corpus-wide replay audit (`npm run verify:replay` and its manual bare-RHS
companion) is documented in `docs/history/math.md`.

## Done checklist (in addition to the core checklist)

- [ ] Every re-expression prompt and every number-keyed fill-in carries an
      `answerForm`; categorical answers are `multiplechoice`, never digit codes.
- [ ] No file-backed instructional images; recreated figures compared visually.
