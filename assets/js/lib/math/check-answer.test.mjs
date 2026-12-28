/**
 * Run with:  node --test assets/js/lib/math/check-answer.test.mjs   (needs Node 22+)
 *
 * Inputs are LaTeX — what a MathLive <math-field> emits.
 *
 * The case tables are the value here, so each table is a `test()` group and
 * each row a named subtest: a CI report names the exact pair that regressed,
 * and an engine error thrown on one row no longer takes the rest of the file
 * with it. The tables themselves are unchanged — do not reword a fixture to
 * make a failure go away.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import {
  ce, foldPrimes,
  acceptedKeys, ANSWER_FORM_TOKENS, bracketsAsParentheses, checkAnswer, checkFormAsGraded, describeAnswerForm,
  describeFormFeedback, describeIncorrectFeedback, READING_NEAR_MISS_FEEDBACK, multipleUnitFeedback, READING_UNWORKED_FEEDBACK, readingKeyProblem, NEAR_MISS_FEEDBACK, NEAR_MISS_TABLE_SENTENCE, WRONG_SIGN_FEEDBACK, THOUSAND_FEEDBACK, measuredKeyProblem, parseAnswerForm,
  preprocess, checkForm, EXACT_COEFFICIENT_FEEDBACK, VECTOR_FEEDBACK, UNEVALUATED_DERIVATIVE_FEEDBACK, UNEVALUATED_LIMIT_FEEDBACK, UNEVALUATED_SERIES_FEEDBACK, EXACT_VALUE_FEEDBACK,
  readKeyboard, describeUnitFeedback, COMPONENT_UNIT_FEEDBACK, NUMBER_NOT_VECTOR_FEEDBACK, VECTOR_SIGN_FEEDBACK, subscriptFeedback, PLUS_MINUS_FEEDBACK, RATIO_FEEDBACK, RATIO_FORM_FEEDBACK,
} from './check-answer.mjs';

const ANSWER = 'x^2 + 5x + 6';
const cases = [
  ['x^2+5x+6', 'correct'],
  ['x^{2}+5x+6', 'correct'], // MathLive brace-wraps exponents
  ['6+5x+x^2', 'correct'],
  ['x\\cdot x + 2x + 3x + 6', 'correct'],
  ['(x+3)(x+2)', 'correct'],
  ['\\left(x+3\\right)\\left(x+2\\right)', 'correct'], // smart fences
  ['x^2 + 5 x + 6', 'correct'],
  ['x^2+5x+5', 'incorrect'],
  ['x^2+6x+6', 'incorrect'],
  ['x^2-5x+6', 'incorrect'],
  ['y^2+5y+6', 'incorrect'],
  ['\\frac{\\placeholder{}}{2}', 'invalid'], // unfilled fraction box
  ['', 'empty'],
  ['   ', 'empty'],
];

test(`grading against ${ANSWER}`, async (t) => {
  for (const [input, expected] of cases) {
    await t.test(JSON.stringify(input), () => {
      assert.equal(checkAnswer(input, ANSWER), expected);
    });
  }
});

const extra = [
  // student, answer, expected
  ['\\frac{1}{2}', '0.5', 'correct'],
  ['0.5', '\\frac{1}{2}', 'correct'],
  // Sampled equality is decided on the expressions' common REAL domain. Two
  // of the sample points (0.61, 0.23) sit left of x = 1, where \sqrt{x-1} is
  // complex and the pinned engine's complex division is wrong, so the
  // rationalized spelling of a radical derivative "disagreed" with its key
  // there and graded incorrect (Precalculus 12.4 knowledge-check item). A
  // non-real sample point is now skipped like a singularity …
  ['\\frac{\\sqrt{x-1}}{2(x-1)}', '\\frac{1}{2\\sqrt{x-1}}', 'correct'],
  ['\\frac{\\sqrt{x-1}}{2x-2}', '\\frac{1}{2\\sqrt{x-1}}', 'correct'],
  // … while real-domain disagreements still fail, and a radical whose real
  // domain holds too few sample points fails SAFE rather than open.
  ['\\frac{-\\sqrt{x-1}}{2(x-1)}', '\\frac{1}{2\\sqrt{x-1}}', 'incorrect'],
  ['\\frac{\\sqrt{x-1}}{x-1}', '\\frac{1}{2\\sqrt{x-1}}', 'incorrect'],
  ['\\sqrt{1-x}', '\\sqrt{x-1}', 'incorrect'],
  ['\\frac{\\sqrt{x-500}}{2(x-500)}', '\\frac{1}{2\\sqrt{x-500}}', 'incorrect'],
  // A real domain that starts past most of the fixed points is sampled at
  // the same points shifted out, real points only (Precalculus chapters 1–2
  // re-review, October 4, 2026): the rationalized composition key of 1.4,
  // and the x − 8 radical this list once pinned as failing safe.
  ['\\frac{\\sqrt{x-8}}{2(x-8)}', '\\frac{1}{2\\sqrt{x-8}}', 'correct'],
  ['\\frac{3x^2\\sqrt{x-5}}{x-5}', '\\frac{3x^2}{\\sqrt{x-5}}', 'correct'],
  ['\\frac{\\sqrt{x-5}}{x-5}', '\\frac{1}{\\sqrt{x-5}}', 'correct'],
  ['\\frac{x\\sqrt{x-12}}{x-12}', '\\frac{x}{\\sqrt{x-12}}', 'correct'],
  // … and a dropped radical, a wrong coefficient, a wrong radicand, a
  // dropped radical behind bars, or a real-domain disagreement still fails.
  ['\\frac{3x^2}{x-5}', '\\frac{3x^2}{\\sqrt{x-5}}', 'incorrect'],
  ['3x^2\\sqrt{x-5}', '\\frac{3x^2}{\\sqrt{x-5}}', 'incorrect'],
  ['\\frac{3x\\sqrt{x-5}}{x-5}', '\\frac{3x^2}{\\sqrt{x-5}}', 'incorrect'],
  ['\\frac{3x^2\\sqrt{x+5}}{x-5}', '\\frac{3x^2}{\\sqrt{x-5}}', 'incorrect'],
  ['\\frac{3x^2}{|x-5|}', '\\frac{3x^2}{\\sqrt{x-5}}', 'incorrect'],
  ['\\frac{\\sqrt{x-8}}{x-8}', '\\frac{1}{2\\sqrt{x-8}}', 'incorrect'],
  ['\\frac{-\\sqrt{x-8}}{2(x-8)}', '\\frac{1}{2\\sqrt{x-8}}', 'incorrect'],
  // A list member's written function label is read the way a scalar's is:
  // "parameterize the line" is answered in the question's own x(t)/y(t)
  // notation, and the labelled pair graded incorrect while the `x=`/`y=`
  // spelling and a lone labelled scalar both graded correct. Order is still
  // the list's order, and a wrong value under a label is still wrong.
  ['x(t)=-2+6t, y(t)=3+4t', '-2+6t,3+4t', 'correct'],
  ['x(t)=-2+6t,y(t)=3+4t', '-2+6t,3+4t', 'correct'],
  ['x=-2+6t, y=3+4t', '-2+6t,3+4t', 'correct'],
  ['x(t)=3+4t, y(t)=-2+6t', '-2+6t,3+4t', 'incorrect'],
  ['x(t)=-2+6t, y(t)=3-4t', '-2+6t,3+4t', 'incorrect'],
  // Decimal implicit multiplication: the engine reads "0.32(400)" as
  // repeating-decimal notation (0.32400400…) unless preprocess() makes the
  // product explicit. "compute $0.32(400) + 15$" is the lessons' own
  // notation (slope-intercept cost models), so the exact hint expression
  // must grade correct.
  ['0.32(400)+15', '143', 'correct'],
  ['0.32\\left(400\\right)+15', '143', 'correct'],
  ['17.5(25)', '437.5', 'correct'],
  ['.5(4)', '2', 'correct'],
  ['0.32(400)+15', '144', 'incorrect'], // the rewrite must not loosen grading
  ['1.5(x+2)', '1.5x+3', 'correct'],
  ['0.\\overline{3}', '\\frac{1}{3}', 'correct'], // real repeating decimals use \overline, untouched
  ['\\sqrt{9}', '3', 'correct'],
  ['2\\times x', 'x + x', 'correct'],
  ['(x+1)^2', 'x^2 + 2x + 1', 'correct'],
  ['400,000', '400000', 'correct'], // digit-grouping commas stripped
  ['400{,}000', '400000', 'correct'],
  ['53,809,051', '53809051', 'correct'],
  ['(8,125,2)', '(8,125,2)', 'correct'], // tuple commas are not digit grouping
  ['(8,125, 2)', '(8,125,2)', 'correct'], // whitespace does not turn tuple coordinates into grouping
  ['(8125,2)', '(8,125,2)', 'incorrect'],
  ['(8125, 2)', '(8,125,2)', 'incorrect'],
  ['(8, 125, 2)', '(8,125,2)', 'correct'],
  ['(8,125)', '(8,125)', 'correct'], // ambiguous two-value tuple stays ordered
  ['(8125)', '(8,125)', 'incorrect'],
  ['100+70+6', '176', 'correct'],
  ['400,000 + 25', '400025', 'correct'], // grouping still works in scalar expressions
  // Doubled backslashes can arrive in copied or machine-generated answer data;
  // preprocess() collapses them so the fraction remains gradeable.
  ['\\frac{5}{6}', '\\\\frac{5}{6}', 'correct'],
  ['\\frac56', '\\\\frac{5}{6}', 'correct'],
  ['\\frac{4}{6}', '\\\\frac{5}{6}', 'incorrect'], // wrong answer stays wrong
  ['-\\frac{5}{96}', '-\\\\frac{5}{96}', 'correct'],
  ['\\frac{5x+14}{30}', '\\\\frac{5x+14}{30}', 'correct'],
  ['4\\frac{4}{11}', '4\\\\frac{4}{11}', 'correct'], // mixed number
  ['\\frac{48}{11}', '4\\\\frac{4}{11}', 'correct'], // improper form of same
  ['\\frac{16}{11}', '4\\\\frac{4}{11}', 'incorrect'], // 4×(4/11) misparse guard
  // Plain-text mixed numbers (pasted, not typed — the field turns a typed
  // "/" into \frac): "N n/d" reads as N + n/d, matching the Compute
  // Engine's own convention for 2\frac{6}{9}.
  ['2 6/9', '2\\\\frac{6}{9}', 'correct'],
  ['2 2/3', '2\\\\frac{6}{9}', 'correct'],
  ['24/9', '2\\\\frac{6}{9}', 'correct'],
  ['2 5/9', '2\\\\frac{6}{9}', 'incorrect'],
  ['2 + 6/9', '2\\\\frac{6}{9}', 'correct'], // explicit sum untouched & equal
  ['4/3', '2\\\\frac{6}{9}', 'incorrect'], // NOT 2×(6/9)
  // A mixed number that multiplies by JUXTAPOSITION lost its whole part in
  // CE 0.58.0: "2\frac{1}{2}(4)" evaluated to 2·(1/2)·4 = 4 rather than 10.
  // The defect reached real grading through point-slope answers, in both
  // directions — the learner's correct form was refused and a wrong line was
  // accepted against a mixed-number key.
  ['2\\frac{1}{2}(4)', '10', 'correct'],
  ['2\\frac{1}{2}\\left(4\\right)', '10', 'correct'],
  ['2\\frac{1}{2}(4)', '4', 'incorrect'], // the old misparse must not be reachable
  ['y-3=2\\frac{1}{2}(x-4)', 'y=2.5x-7', 'correct'],
  ['y=x-1', 'y-3=2\\frac{1}{2}(x-4)', 'incorrect'], // the false accept
  ['12\\frac{3}{4}(2)', '25.5', 'correct'],
  ['2\\frac{1}{2}x', '2.5x', 'correct'], // juxtaposed variable, not just "("
  ['2\\frac{1}{2}\\sqrt{4}', '5', 'correct'], // juxtaposed command
  ['2\\frac{1}{2}^2', '6.25', 'correct'], // superscript binds the whole number
  // Untouched: already-correct shapes, and forms that are NOT mixed numbers.
  ['2\\frac{1}{2}', '2.5', 'correct'],
  ['2\\frac{1}{2}+1', '3.5', 'correct'],
  ['2\\frac{1}{2}\\cdot3', '7.5', 'correct'],
  ['\\frac{1}{2}(4)', '2', 'correct'], // no whole part — a plain coefficient
  ['2\\frac{x}{2}(4)', '4x', 'correct'], // non-numeric numerator stays a product
  ['\\\\frac{5}{6}', '\\frac{5}{6}', 'correct'], // doubling on student side too
  // "x = value" is accepted for a bare-value answer (solve-for-x exercises),
  // and a bare value is accepted when the author wrote the answer as "x=…".
  ['x=-\\frac{3}{2}', '-\\\\frac{3}{2}', 'correct'],
  ['y=\\frac{1}{2}', '0.5', 'correct'],
  ['n=12', '12', 'correct'],
  ['-\\frac{3}{2}=x', '-\\\\frac{3}{2}', 'correct'], // variable on the right
  ['x=-\\frac{3}{2}', '\\\\frac{3}{2}', 'incorrect'], // wrong value still wrong
  ['x=5', 'x=5', 'correct'], // both equations: same variable, same value
  ['x=2+3', 'x=5', 'correct'], // both equations: equivalent values
  ['y=5', 'x=5', 'incorrect'], // both equations: variable must match
  ['5', 'x=5', 'correct'], // bare value vs authored equation
  ['x=-3', '-3>-7', 'incorrect'], // never unwrapped against an inequality
  // Two CLOSED equations compare side by side, not by truth value. Comparing
  // whether each statement merely holds made EVERY true equation equal to
  // every other, so any exercise keyed to a closed numeric equation — the
  // "write the equation/proportion" asks in four books — was passable by
  // typing unrelated arithmetic, and no answerForm could catch it.
  ['1+1=2', '5^2=25', 'incorrect'],
  ['0=0', '10^6=1{,}000{,}000', 'incorrect'],
  ['1+1=2', '343=7^3', 'incorrect'],
  ['1+1=2', '7 + 6 = 13', 'incorrect'],
  ['\\frac{1}{2}=\\frac{2}{4}', '\\frac{5}{9}=\\frac{20}{36}', 'incorrect'], // a different true proportion
  // The printed prompt of a conversion ask is now rejected on VALUE too, so
  // the equation path reinforces `exponential-form` instead of undoing it.
  ['\\log_5(25)=2', '5^2=25', 'incorrect'],
  // …while restating the SAME relation stays accepted, which is what the
  // equation path is for: either orientation, and sides compared by value.
  ['5^2=25', '5^2=25', 'correct'],
  ['25=5^2', '5^2=25', 'correct'], // reversed orientation
  ['0.01=10^{-2}', '10^{-2}=\\frac{1}{100}', 'correct'], // side written another way
  ['6 + 7 = 13', '7 + 6 = 13', 'correct'], // commuted
  ['\\frac{20}{36}=\\frac{5}{9}', '\\frac{5}{9}=\\frac{20}{36}', 'correct'],
  // A written `f(x)=` label cannot be unwrapped from the parse — `f(x)` boxes
  // as Multiply(f, x), so a learner answering a function-notation prompt with
  // `f(x)=-7x+3` was graded incorrect against the authored `y=-7x+3`. The
  // label is stripped textually, and the name guard does not apply to it:
  // the prompt said f(x), the author wrote y, and both mean the output.
  ['f(x)=-7x+3', 'y=-7x+3', 'correct'],
  ['f^{-1}(x)=\\frac{x^{4}+7}{6}', '\\frac{x^4+7}{6}', 'correct'],
  ['f^{-1}(x)=\\frac{x^{4}+8}{6}', '\\frac{x^4+7}{6}', 'incorrect'],
  ['f(x)=-7x+3', '-7x+3', 'correct'],
  ['f\\left(x\\right)=-7x+3', 'y=-7x+3', 'correct'], // MathLive smart fences around the argument
  ['f(x)=-7x+3', 'f(x)=-7x+3', 'correct'], // an author may write the label too — grading is reflexive
  ['C(n)=24+0.1n', '24+0.1n', 'correct'], // capital names box differently, same strip
  ['f(x)=-7x+4', 'y=-7x+3', 'incorrect'], // wrong value still wrong
  ['f(x)=', 'y=-7x+3', 'invalid'], // a label with nothing after it is no answer
  ['y-5=2(x-1)', 'y-5=2(x-1)', 'correct'], // a genuine equation is never half-eaten
  // A derivative-notation label is stripped the same way (Precalculus ch. 12,
  // August 29, 2026): the prime folds to `f_{p}(x)=` before the label is read,
  // a numeral argument is a label reading only, and Leibniz's `dy/dx=` is a label.
  ["f'(x)=2x+3", '2x+3', 'correct'],
  ["f^{\\prime}\\left(x\\right)=2x+3", '2x+3', 'correct'], // MathLive's spelling of a typed apostrophe
  ["f'(3)=6", '6', 'correct'],
  ['f(2)=5', '5', 'correct'],
  ['\\frac{dy}{dx}=2x+3', '2x+3', 'correct'],
  ["f'(x)=2x+4", '2x+3', 'incorrect'], // wrong value still wrong
  ['f(3)-4=2', 'y-4=2', 'incorrect'], // a numeral argument is never read as the output quantity
  // The application as an OUTPUT QUANTITY inside an equation — the point-slope
  // response a function-notation prompt invites — reads as `y`.
  ['f(x)-4=-\\frac{1}{2}(x+1)', 'y-4=-\\frac{1}{2}(x+1)', 'correct'],
  ['f(x)-4=-\\frac{1}{2}(x+2)', 'y-4=-\\frac{1}{2}(x+1)', 'incorrect'], // wrong point still wrong
  // A learner may name the function y itself — the y in the application being
  // replaced must not read as a collision against its own rewrite.
  ['y\\left(t\\right)-4=2\\left(t+1\\right)', 'y-4=2(t+1)', 'correct'],
  // The rewrite must verify the WHOLE equation: a differing function symbol
  // on the other side is a different equation, not a notation variant. The
  // engine's own isEqual accepts these (equationsEquivalent guards it).
  ['f(x)-4=g(x)+2', 'y-4=h(x)+2', 'incorrect'],
  ['f(x)-4=g(x)+2', 'y-4=g(x)+2', 'correct'],
  ['y-4=gx+2', 'y-4=hx+2', 'incorrect'], // the raw engine defect, no rewrite involved
  // A non-variable equation against a bare-variable-equation key compares as
  // two equations, not value-vs-condition: "Find an equation of the line…"
  // authored `y=3x-10` accepts the same line however it is stated, and still
  // rejects every other line. The retype hazard this opens (a printed
  // formula proportional to its key) is answerForm's job — `solved:<v>` and
  // the named line forms — enforced by the content lint.
  ['y-2=3(x-4)', 'y=3x-10', 'correct'], // point-slope statement of the key
  ['3x-y=10', 'y=3x-10', 'correct'], // general form
  ['2y=6x-20', 'y=3x-10', 'correct'], // scaled
  ['y=3x+1', 'y=3x-10', 'incorrect'], // a parallel line is a different line
  ['y=-2x-2', 'y-2=-2(x+2)', 'correct'], // and the mirror: bare-variable student, point-slope key
  ['x-4=0', 'x=4', 'correct'], // vertical line restated against a constant-value key
  // `y` written into an implicit product is a meaning of its own — the
  // rewrite that would read `f(x)` as `y` must refuse, or the function
  // output and the `y` of `xy` collapse into one symbol.
  ['f(x)-4=xy', 'y-4=xy', 'incorrect'],
  // A lone `d` numerator is Leibniz derivative notation to the Compute Engine,
  // so \frac{d}{t} boxed as D(missing, t) and graded *invalid* — and MathLive
  // turns a typed "/" into a \frac, so every distance/rate/time answer a
  // student entered was marked wrong. preprocess() rewrites it to {d}/{t}.
  ['\\frac{d}{t}', 'd/t', 'correct'],
  ['\\frac{d}{r}', '\\frac{d}{r}', 'correct'],
  ['r=\\frac{d}{t}', 'r=d/t', 'correct'],
  ['t=\\frac{d}{r}', '\\frac{d}{r}', 'correct'],
  ['\\tfrac{d}{r}', 'd/r', 'correct'],
  ['\\frac{d}{t}', 'd/r', 'incorrect'], // wrong denominator still wrong
  ['\\frac{r}{t}', 'd/t', 'incorrect'], // wrong numerator still wrong
  ['\\frac{d}{t+1}', 'd/(t+1)', 'correct'], // braces keep a compound denominator grouped
  ['x+\\frac{d}{t}+y', 'x+d/t+y', 'correct'], // and do not disturb precedence in a sum
  ['\\frac{d}{9}', 'd/9', 'correct'], // numeric denominator was already fine — stays fine
  // The rewritten quotient is brace-wrapped, so a postfix operator binds to
  // the whole fraction: \frac{d}{t}^2 is (d/t)^2, not d/(t^2).
  ['\\frac{d}{t}^2', '\\frac{d^2}{t^2}', 'correct'],
  // A numeral, `e`, then a signed numeral is scientific notation to the
  // engine (`110e+360d` was 1.1e363·d), so a letter-e variable written after
  // its coefficient graded wrong against itself (Intermediate Algebra §4.7).
  ['110e+360d\\ge1000', '360d+110e\\geq1000', 'correct'],
  ['2+3e', '3e+2', 'correct'],
  ['3e - 2', '-2+3e', 'correct'],
  ['3e+2', '302', 'incorrect'],
  ['\\frac{d}{t}^2', '\\frac{d}{t^2}', 'incorrect'],
  // The rewrite runs after the spacing strip, so spacing-polluted and variant
  // forms of the same defect (virtual keyboard, pasted content, \cfrac) are
  // still recognized rather than graded 'invalid'.
  ['\\frac{\\,d}{t}', 'd/t', 'correct'],
  ['\\frac{d\\,}{t}', 'd/t', 'correct'],
  ['\\frac~{d}{t}', 'd/t', 'correct'],
  ['\\frac{ d }{t}', 'd/t', 'correct'],
  ['\\cfrac{d}{t}', 'd/t', 'correct'],
  // Bare comma lists are split before preprocess(), so a grouping-shaped tail
  // ("-64,125") is no longer spliced into one number. Without this, five
  // sequence terms silently became four and a learner typing the natural
  // spacing was graded wrong.
  ['1,-8,27,-64,125', '1,-8,27,-64,125', 'correct'],
  ['1, -8, 27, -64, 125', '1,-8,27,-64,125', 'correct'],
  ['7, -21, 63, -189, 567', '7,-21,63,-189,567', 'correct'],
  ['1,-8,27,-64,126', '1,-8,27,-64,125', 'incorrect'],
  ['1,-8,27,125,-64', '1,-8,27,-64,125', 'incorrect'], // order still matters
  ['1,-8,27,-64', '1,-8,27,-64,125', 'incorrect'], // a missing term is not a pass
  // A student who drops a term is no longer accepted because the authored
  // answer happened to mangle into the same shape. This was the reachable
  // false accept: four terms graded correct against a five-term answer.
  ['1,-8,27,-64125', '1,-8,27,-64,125', 'incorrect'],
  // An answer that is ENTIRELY one grouped integer keeps the scalar reading —
  // "40,100" is genuinely indistinguishable from forty thousand one hundred,
  // so authors must not write a bare ambiguous list. Parenthesise the pair,
  // drop the commas for a scalar, or split the parts into separate exercises.
  ['40100', '40,100', 'correct'],
  ['(40, 100)', '(40,100)', 'correct'],
  // A student may group a member of a list, and the answerDisplay often shows
  // exactly that form ("$6,-24,96,-384,1{,}536$"), so a grouping comma inside
  // a list must not count as an extra member.
  ['6,-24,96,-384,1,536', '6,-24,96,-384,1536', 'correct'],
  ['6, -24, 96, -384, 1,536', '6,-24,96,-384,1536', 'correct'],
  ['6,-24,96,-384,1536', '6,-24,96,-384,1536', 'correct'],
  ['6,-24,96,-384,1,537', '6,-24,96,-384,1536', 'incorrect'], // regrouping is not a free pass
  // A member may carry SEVERAL grouping commas ("1,048,576") — the merge
  // delegates to stripGroupingCommas, so it rejoins as many commas as the
  // grouping rule collapses, not just one.
  ['262,144, 1,048,576', '262144,1048576', 'correct'],
  ['262144, 1,048,576', '262144,1048576', 'correct'],
  ['262,144, 1,048,577', '262144,1048576', 'incorrect'],
  // A decimal tail is never grouping: "1.5,300" is the list 1.5 , 300 — the
  // old reading spliced it into the scalar 1.5300.
  ['1.5, 300', '1.5,300', 'correct'],
  ['1.5300', '1.5,300', 'incorrect'],
  // List members written as same-variable equations must agree with the
  // authored variable (the ordered path shares the scalar path's equation
  // unwrap), and a bare-value list is accepted against an equation-form
  // answer just as it is for a single root.
  ['y=5, y=6', 'y = 5 , y = 6', 'correct'],
  ['x=5, x=6', 'y = 5 , y = 6', 'incorrect'], // wrong variable is not a pass
  ['5, 6', 'y = 5 , y = 6', 'correct'], // bare values vs authored equations
  ['x=2, x=3', '2,3', 'correct'], // authored bare values, student equations
  // The scalar reading must survive a sign, a decimal tail, or a currency
  // prefix — commasAreAllGrouping() asks the grouping rule rather than
  // pattern-matching a bare integer.
  ['-1000', '-1,000', 'correct'],
  ['1234.5', '1,234.5', 'correct'],
  ['1200.50', '1{,}200.50', 'correct'],
  ['1,\\frac{\\placeholder{}}{2}', '1,2', 'invalid'], // unfilled box inside a list
  // An unevaluated derivative or limit is `form` when the key writes none:
  // the engine carries the operator out, so the ask retyped graded `correct`.
  ['\\frac{d}{dx}(x^2+3x)', '2x+3', 'form'],
  ["(x^2+3x)'", '2x+3', 'form'],
  ["\\left(x^2+3x\\right)'", '2x+3', 'form'],
  ["[x^2]''", '2', 'form'],
  ['(x^3)^{\\prime}', '3x^2', 'form'],
  ['\\frac{d}{dx}\\sin x', '\\cos x', 'form'],
  ['\\frac{d}{dx}\\tan^{-1}x', '\\frac{1}{1+x^2}', 'form'],
  ['\\frac{d}{dx}(xe^{2x})', 'e^{2x}+2xe^{2x}', 'form'],
  ['\\frac{d}{dt}(t^3)', '3t^2', 'form'],
  ['\\frac{\\mathrm{d}}{\\mathrm{d}x}(x^2)', '2x', 'form'],
  ['\\frac{d^2}{dx^2}(x^3)', '6x', 'form'],
  ['\\frac{d^{2}}{dx^{2}}x^3', '6x', 'form'],
  ['D(x^2,x)', '2x', 'form'],
  ['\\frac{d}{dx}(x^2+3x)', '2x+4', 'form'],
  ['\\lim_{x\\to2}(x^2+1)', '5', 'form'],
  // … while a label is stripped, a primed function letter is a symbol, a
  // primed variable is untouched, and `\frac{d}{t}` is a quotient.
  ["f''(x)=6x", '6x', 'correct'],
  ['y\'=2x+3', '2x+3', 'correct'],
  ['\\frac{d^2y}{dx^2}=6x', '6x', 'correct'],
  ['\\frac{d^{2}y}{dx^{2}}=6x', '6x', 'correct'],
  ["3x^2f(x)+x^3f'(x)", "3x^2f(x)+x^3f'(x)", 'correct'],
  ['3x^2f(x)+x^3f^{\\prime}(x)', "3x^2f(x)+x^3f'(x)", 'correct'],
  ['3f^{\\prime}(x)-2g^{\\prime}(x)', "3f'(x)-2g'(x)", 'correct'],
  ["x'=x\\cos\\theta+y\\sin\\theta", "x'=x\\cos\\theta+y\\sin\\theta", 'correct'],
  ['\\frac{d}{t}', 'd/t', 'correct'],
  // A key real only on a short interval is compared where it is real: two of
  // the fixed points fell inside (−1, 1), one short of the floor.
  ['-(1-x^2)^{-1/2}', '\\frac{-1}{\\sqrt{1-x^{2}}}', 'correct'],
  ['\\frac{-1}{\\sqrt{1-x^{2}}}', '-(1-x^2)^{-1/2}', 'correct'],
  ['2x(1-x^4)^{-1/2}', '\\frac{2x}{\\sqrt{1-x^4}}', 'correct'],
  ['\\frac{2x}{\\sqrt{1-x^4}}', '2x(1-x^4)^{-1/2}', 'correct'],
  ['\\frac{-1}{\\sqrt{1-(3x-1)^2}}\\cdot3', '\\frac{-3}{\\sqrt{6x-9x^2}}', 'correct'],
  ['\\frac{-3}{\\sqrt{6x-9x^2}}', '\\frac{-1}{\\sqrt{1-(3x-1)^2}}\\cdot3', 'correct'],
  ['(1-x^2)^{-1/2}', '\\frac{-1}{\\sqrt{1-x^{2}}}', 'incorrect'],
  ['\\frac{-1}{\\sqrt{1-x^{2}}}', '(1-x^2)^{-1/2}', 'incorrect'],
  ['-(1+x^2)^{-1/2}', '\\frac{-1}{\\sqrt{1-x^{2}}}', 'incorrect'],
  ['\\frac{-1}{\\sqrt{1-x^{2}}}', '-(1+x^2)^{-1/2}', 'incorrect'],
  ['\\frac{-1}{\\sqrt{1-x}}', '\\frac{-1}{\\sqrt{1-x^{2}}}', 'incorrect'],
  ['\\frac{-1}{\\sqrt{1-x^{2}}}', '\\frac{-1}{\\sqrt{1-x}}', 'incorrect'],
  ['\\frac{3}{\\sqrt{6x-9x^2}}', '\\frac{-3}{\\sqrt{6x-9x^2}}', 'incorrect'],
  // A key's square brackets read as parentheses, as a response's do.
  ['x^{\\cot x}\\left(\\frac{\\cot x}{x}-\\csc^2x\\ln x\\right)', 'x^{\\cot x}\\cdot\\left[-\\csc^{2}x\\cdot\\ln x+\\frac{\\cot x}{x}\\right]', 'correct'],
  ['x^{\\cot x}\\cdot\\left[-\\csc^{2}x\\cdot\\ln x+\\frac{\\cot x}{x}\\right]', 'x^{\\cot x}\\left(\\frac{\\cot x}{x}-\\csc^2x\\ln x\\right)', 'correct'],
  ['x^{\\cot x}\\left(\\frac{\\cot x}{x}+\\csc^2x\\ln x\\right)', 'x^{\\cot x}\\cdot\\left[-\\csc^{2}x\\cdot\\ln x+\\frac{\\cot x}{x}\\right]', 'incorrect'],
  // A bare trig or log argument ends at the next function-like factor: the
  // engine read `\csc^2x\ln x` as csc²(x ln x) and `\ln x\sin x` as ln(x sin x).
  ['\\ln x\\sin x', '\\sin x\\ln x', 'correct'],
  ['\\sin x\\ln x', '\\ln x\\sin x', 'correct'],
  ['\\ln x\\csc^2x', '\\csc^2x\\ln x', 'correct'],
  ['\\ln x\\csc^2 x', '\\csc^{2}x\\cdot\\ln x', 'correct'],
  ['e^x\\sin x', '\\sin x\\cdot e^x', 'correct'],
  ['e^x\\sin x', '\\sin x e^x', 'correct'],
  ['\\sqrt{x}\\sin x', '\\sin x\\sqrt{x}', 'correct'],
  ['\\sin x\\sqrt{x}', '\\sqrt{x}\\sin x', 'correct'],
  ['x\\sin x', '\\sin x\\cdot x', 'correct'],
  ['\\frac{1}{2}\\sin x', '\\sin x\\frac{1}{2}', 'correct'],
  ['\\sin x\\log_2 x', '\\log_2 x\\sin x', 'correct'],
  ['\\sin^{-1}(x)\\ln x', '\\sin^{-1}x\\ln x', 'correct'],
  ['(\\ln x)^2', '\\ln x\\ln x', 'correct'],
  ['\\csc^2(x\\ln x)', '\\csc^2x\\ln x', 'incorrect'],
  ['\\sin(x\\ln x)', '\\sin x\\ln x', 'incorrect'],
  ['\\ln(x\\sin x)', '\\ln x\\sin x', 'incorrect'],
  // … while a monomial run stays the argument, and so does a function-like
  // argument right after the head.
  ['\\sin(x^2)', '\\sin x^2', 'correct'],
  ['\\sin(2x)', '\\sin 2x', 'correct'],
  ['\\sin(xy)', '\\sin xy', 'correct'],
  ['\\tan(\\pi x)', '\\tan\\pi x', 'correct'],
  ['\\ln(2x)', '\\ln 2x', 'correct'],
  ['\\sin(\\sqrt{x})', '\\sin\\sqrt{x}', 'correct'],
  ['\\sin(\\frac{x}{2})', '\\sin\\frac{x}{2}', 'correct'],
  ['\\cos(\\ln x)', '\\cos\\ln x', 'correct'],
  ['\\sin(e^x)', '\\sin e^x', 'correct'],
  ['\\sin x\\sqrt{x}', '\\sin(x\\sqrt{x})', 'incorrect'],
  ['-x^{2}\\csc^{2}x+2x\\cot x', '2x\\cot x-x^{2}\\csc^{2}x', 'correct'],
  ['x^{\\cot x}\\left(\\frac{\\cot x}{x}-\\ln x\\csc^2x\\right)', 'x^{\\cot x}\\cdot\\left[-\\csc^{2}x\\cdot\\ln x+\\frac{\\cot x}{x}\\right]', 'correct'],
  ['x^{\\cot x}\\left(\\frac{\\cot x}{x}-\\csc^2(x\\ln x)\\right)', 'x^{\\cot x}\\cdot\\left[-\\csc^{2}x\\cdot\\ln x+\\frac{\\cot x}{x}\\right]', 'incorrect'],
  ['(\\sin 2x)^{4x}\\left(8x\\cot 2x+4\\ln(\\sin 2x)\\right)', '(\\sin 2x)^{4x}\\left[4\\cdot\\ln(\\sin 2x)+8x\\cdot\\cot 2x\\right]', 'correct'],
  ['-7\\sin 7x\\cos(\\cos 7x)', '-7\\cos(\\cos 7x)\\cdot\\sin 7x', 'correct'],
  ['(\\ln x+1)\\cos x-x\\sin x\\ln x', '\\cos x\\cdot(\\ln x+1)-x\\ln(x)\\sin x', 'correct'],
  ['\\cos x\\cdot e^{\\sin x}', 'e^{\\sin x}\\cos x', 'correct'],
  // A bracketed group ends a run that holds a letter; after numerals alone
  // it is still the argument.
  ['(1-\\sin x)(1-\\sin x)-(x+\\cos x)\\cos x', '(1-\\sin x)(1-\\sin x)-\\cos x(x+\\cos x)', 'correct'],
  ['(1-\\sin x)(1-\\sin x)-\\cos x(x+\\cos x)', '(1-\\sin x)(1-\\sin x)-\\cos x(x+\\cos x)', 'correct'],
  ['2\\csc(x)(\\csc^2x+\\cot^2x)', '2\\csc x(\\csc^{2}x+\\cot^{2}x)', 'correct'],
  ['2\\csc x(\\csc^{2}x+\\cot^{2}x)', '2\\csc x(\\csc^{2}x+\\cot^{2}x)', 'correct'],
  ['(x+1)\\cos x', '\\cos x\\left(x+1\\right)', 'correct'],
  ['(x+1)\\cos x', '\\cos x\\cdot(x+1)', 'correct'],
  ['\\cos(x(x+1))', '\\cos x(x+1)', 'incorrect'],
  ['\\sin(2(x+1))', '\\sin 2(x+1)', 'correct'],
  ['\\sin(2\\pi(x-1))', '\\sin 2\\pi(x-1)', 'correct'],
  ['2(x+1)\\sin x', '\\sin 2(x+1)', 'incorrect'],
];
test('an interval with an infinite end holds each finite endpoint to the form', async (t) => {
  // `(2,\infty)` has a pair's shape; read as coordinates, `\infty` failed
  // `single-term` and the key failed itself (Calculus Volume 1 3.9).
  const forms = ['single-term', 'decimal', 'fraction', 'lowest-terms', 'simplified-radical', 'radians', 'exact'];
  for (const [interval, endpoint] of [['(e,\\infty)', 'e'], ['(2,\\infty)', '2'], ['(\\pi,\\infty)', '\\pi'],
    ['(-\\infty,\\frac{1}{2})', '\\frac{1}{2}'], ['(-\\infty,\\sqrt{8})', '\\sqrt{8}'], ['(0.5,\\infty)', '0.5'],
    ['(-\\infty,\\frac{\\pi}{2})', '\\frac{\\pi}{2}']]) {
    for (const form of forms) {
      await t.test(`${interval} [${form}]`, () => {
        assert.equal(checkAnswer(interval, interval, { form }), checkAnswer(endpoint, endpoint, { form }));
      });
    }
  }
  assert.equal(checkAnswer('(e,\\infty)', '(e,\\infty)', { form: 'single-term' }), 'correct');
  assert.equal(checkAnswer('(2+1,\\infty)', '(3,\\infty)', { form: 'single-term' }), 'form');
});
test('Euler\'s number is a bound in the set reader, as pi is', () => {
  assert.equal(checkAnswer('x>e', '(e,\\infty)'), 'form');
  assert.equal(checkAnswer('e<x', '(e,\\infty)'), 'form');
  assert.equal(checkAnswer('0<x<e', '(0,e)'), 'form');
  assert.equal(checkAnswer('e<x<5', '(e,5)'), 'form');
  assert.equal(checkAnswer('x>\\frac{1}{e}', '(\\frac{1}{e},\\infty)'), 'form');
  assert.equal(checkAnswer('x>\\pi', '(\\pi,\\infty)'), 'form');
  // … and a variable endpoint, or the wrong number, still does not pass.
  assert.equal(checkAnswer('x>a', '(e,\\infty)'), 'incorrect');
  assert.equal(checkAnswer('x>e', '(a,\\infty)'), 'incorrect');
  assert.equal(checkAnswer('(a,\\infty)', '(e,\\infty)'), 'incorrect');
  assert.equal(checkAnswer('x\\ge e', '(e,\\infty)'), 'incorrect');
  assert.equal(checkAnswer('x>2.718', '(e,\\infty)'), 'incorrect');
});
test('a response in another variable than the key is incorrect', async (t) => {
  // The engine's isEqual called `\arcsin x` equal to `\arcsin y`.
  for (const [response, key] of [['\\sin^{-1}x', '\\sin^{-1}y'], ['\\arcsin x', '\\arcsin y'], ['\\arccos x', '\\arccos y'],
    ['\\cos^{-1}x', '\\cos^{-1}y'], ['\\sqrt{1-x^2}', '\\sqrt{1-y^2}'], ['\\ln x', '\\ln y'], ['\\tan^{-1}x', '\\tan^{-1}y'],
    ['\\sec^{-1}x', '\\sec^{-1}y'], ['(\\frac{x+3}{2})^{1/3}', '(\\frac{y+3}{2})^{1/3}'], ['\\frac{1}{\\sqrt{1-x^2}}', '\\frac{1}{\\sqrt{1-y^2}}']]) {
    await t.test(`${response}  vs  ${key}`, () => {
      assert.equal(checkAnswer(response, key), 'incorrect');
      assert.equal(checkAnswer(key, response), 'incorrect');
    });
  }
  for (const [response, key] of [['\\arcsin x', '\\sin^{-1}x'], ['\\frac{\\pi}{2}-\\arccos x', '\\arcsin x'],
    ['\\sin^{-1}(\\frac{x}{3})', '\\arcsin\\frac{x}{3}']]) {
    await t.test(`${response}  vs  ${key}`, () => assert.equal(checkAnswer(response, key), 'correct'));
  }
});
test('under decimal, the exact value of a rounded key is told to round', async (t) => {
  for (const [response, key, expected] of [
    ['-\\frac{16}{27}', '-0.5926', 'form'], ['-\\frac{8}{3}', '-2.67', 'form'], ['\\frac{12}{121}', '0.0992', 'form'],
    ['\\frac{\\pi}{4}', '0.785', 'form'], ['\\sqrt{2}', '1.41', 'form'], ['\\ln 2', '0.693', 'form'],
    ['\\frac{2}{3}', '0.6667', 'form'],
    // exact but not rounding to the key, or the wrong sign: still incorrect
    ['\\frac{2}{3}', '0.6666', 'incorrect'], ['-\\frac{1}{2}', '-0.5926', 'incorrect'], ['\\frac{8}{3}', '-2.67', 'incorrect'],
    // a decimal rounded to another place keeps today's verdict
    ['-0.593', '-0.5926', 'incorrect'], ['-0.59259', '-0.5926', 'incorrect'], ['-0.5926', '-0.5926', 'correct'],
    ['x', '0.785', 'form'],
  ]) {
    await t.test(`${response}  vs  ${key}`, () => assert.equal(checkAnswer(response, key, { form: 'decimal' }), expected));
  }
  assert.equal(checkAnswer('-\\frac{16}{27}', '-0.5926'), 'incorrect'); // no token, no shape asked
  assert.equal(describeFormFeedback('-\\frac{16}{27}', 'decimal', '-0.5926'), EXACT_VALUE_FEEDBACK);
  assert.equal(describeFormFeedback('\\frac{1}{2}', 'decimal', '0.5'), describeAnswerForm('decimal'));
});
test('a verdict does not depend on what was graded before it', async (t) => {
  // The reproduction: after these two, the engine kept `f` and `g` declared
  // as functions and `x` as a finite real, and correct writings graded
  // `incorrect` (Calculus Volume 1 3.3 check, December 14, 2026).
  await t.test('after a primed-function key', () => {
    checkAnswer("3f'(x)-2g'(x)", "3f'(x)-2g'(x)");
    checkAnswer('3f(x)-2g(x)', "3f'(x)-2g'(x)");
    assert.equal(checkAnswer('270x^4+39(x+1)^{-2}', '270x^{4}+\\frac{39}{(x+1)^{2}}'), 'correct');
    checkAnswer("3f'(x)-2g'(x)", "3f'(x)-2g'(x)");
    checkAnswer('3f(x)-2g(x)', "3f'(x)-2g'(x)");
    assert.equal(checkAnswer("x^2(3f(x)+xf'(x))", "3x^2f(x)+x^3f'(x)"), 'correct');
    checkAnswer("3f'(x)-2g'(x)", "3f'(x)-2g'(x)");
    checkAnswer('3f(x)-2g(x)', "3f'(x)-2g'(x)");
    assert.equal(checkAnswer("\\frac{3f'(x)}{g(x)+2}-\\frac{3f(x)g'(x)}{(g(x)+2)^{2}}",
      "\\frac{3f'(x)(g(x)+2)-3f(x)g'(x)}{(g(x)+2)^{2}}"), 'correct');
  });
  // The engine's sampling fallback assigned a number to the operator Add
  // itself while it graded the sum, and every later sum on the page was read
  // with it: these two gave 'form' or 'incorrect' at random.
  await t.test('after a response that made the engine assign to Add', () => {
    const form = { form: 'single-term' };
    for (let i = 0; i < 20; i += 1) {
      checkAnswer('\\sum m_iy_i,', '(\\frac{2}{3},\\frac{2}{3})', { form: 'decimal-or-fraction' });
      assert.equal(checkAnswer('28x - (-12x)', '40x', form), 'form');
      assert.equal(checkAnswer('-27a + (-48a) + 27a', '-48a', form), 'form');
    }
  });
  // A letter the engine declares itself keeps the type inferred for it too.
  // In a process of its own: the first type inferred is the one that stays.
  await t.test('after a response that made A a number', () => {
    const verdict = execFileSync(process.execPath, ['--input-type=module', '-e', `
      import { checkAnswer } from ${JSON.stringify(new URL('./check-answer.mjs', import.meta.url).href)};
      checkAnswer('A^{-1}', ${JSON.stringify('\\frac1A')});
      console.log(checkAnswer(${JSON.stringify('\\det(A)=\\begin{vmatrix}1&-3&7\\\\1&1&1\\\\1&-2&3\\end{vmatrix}')}, '-10', { form: 'decimal' }));
    `], { encoding: 'utf8' }).trim();
    assert.equal(verdict, 'incorrect'); // the cold verdict; it was 'invalid'
  });
  // A shuffled mix of function-symbol and ordinary items, graded in two
  // orders: every verdict is the same both times.
  const mix = [
    ["3f'(x)-2g'(x)", "3f'(x)-2g'(x)"], ['3f(x)-2g(x)', "3f'(x)-2g'(x)"],
    ['270x^4+39(x+1)^{-2}', '270x^{4}+\\frac{39}{(x+1)^{2}}'], ["x^2(3f(x)+xf'(x))", "3x^2f(x)+x^3f'(x)"],
    ["\\frac{3f'(x)}{g(x)+2}-\\frac{3f(x)g'(x)}{(g(x)+2)^{2}}", "\\frac{3f'(x)(g(x)+2)-3f(x)g'(x)}{(g(x)+2)^{2}}"],
    ["f'(x)=2x+3", '2x+3'], ['\\frac{d}{dx}(x^2+3x)', '2x+3'], ['f(2)=5', '5'], ['g(m^2)=4m^2-7', '4m^2-7'],
    ['2x+3', '2x+3'], ['-(1-x^2)^{-1/2}', '\\frac{-1}{\\sqrt{1-x^{2}}}'], ['\\ln x\\sin x', '\\sin x\\ln x'],
    ['\\frac{6}{8}', '\\frac34', 'fraction lowest-terms'], ['(x+2)(x+3)', 'x^2+5x+6', 'factored'],
    ['y-2=3(x-4)', 'y=3x-10'], ['e^{-3}=e^{-3}', 'e^{-3}=\\frac{1}{e^{3}}', 'exponential-form'],
    ['a_{n-1}+2', 'a_{n-1}+2'], ['n=2n+1', 'n=2n+1'], ['\\sqrt{x}+1', 'x+1'], ['x^0=1', '1=x^0', 'exponential-form'],
  ];
  const grade = ([student, key, form]) => checkAnswer(student, key, form ? { form } : {});
  const forward = mix.map(grade);
  const order = mix.map((_, i) => (i * 7 + 3) % mix.length);
  const shuffled = [];
  for (const i of order) shuffled[i] = grade(mix[i]);
  const backward = [];
  for (let i = mix.length - 1; i >= 0; i -= 1) backward[i] = grade(mix[i]);
  for (const [i, item] of mix.entries()) {
    await t.test(`${item[0]}  vs  ${item[1]}`, () => {
      assert.equal(shuffled[i], forward[i]);
      assert.equal(backward[i], forward[i]);
    });
  }
});
test('what the engine read before the first grading does not change a verdict', async (t) => {
  // Each order runs in a process of its own: the leak needs an engine that
  // has graded nothing yet, and this one has.
  const verdictsAfter = (before) => JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', `
    import { ce, checkAnswer, checkFormAsGraded } from ${JSON.stringify(new URL('./check-answer.mjs', import.meta.url).href)};
    const V = ${JSON.stringify('V(x,y)=\\pi x^2y')};
    ${before};
    console.log(JSON.stringify(${JSON.stringify([
      ['L=\\frac{V}{HW}', 'L=\\frac{V}{WH}', { form: 'solved:L' }],
      ['\\frac{V}{HW}', '\\frac{V}{WH}', {}],
      ['V=HWL', 'V=LWH', {}],
    ])}.map((item) => checkAnswer(...item))));
  `], { encoding: 'utf8' }));
  const cold = verdictsAfter('');
  assert.deepEqual(cold, ['correct', 'correct', 'correct']);
  for (const before of ['checkAnswer(V, V)', "checkFormAsGraded(V, 'expanded', V)", 'ce.parse(V)']) {
    await t.test(before, () => assert.deepEqual(verdictsAfter(before), cold));
  }
});
test('an unevaluated derivative or limit is told to carry it out', () => {
  assert.equal(describeFormFeedback('\\frac{d}{dx}(x^2+3x)', undefined, '2x+3'), UNEVALUATED_DERIVATIVE_FEEDBACK);
  assert.equal(describeFormFeedback("(x^2+3x)'", 'polynomial', '2x+3'), UNEVALUATED_DERIVATIVE_FEEDBACK);
  assert.equal(describeFormFeedback('\\lim_{x\\to2}(x^2+1)', 'decimal', '5'), UNEVALUATED_LIMIT_FEEDBACK);
  assert.equal(checkAnswer('\\lim_{x\\to2}(x^2+1)', '5', { form: 'decimal' }), 'form');
});
test('student response vs authored answer', async (t) => {
  for (const [student, answer, expected] of extra) {
    await t.test(`${student}  vs  ${answer}`, () => {
      assert.equal(checkAnswer(student, answer), expected);
    });
  }
});

const unordered = [
  // Root/solution collections accept any order when the author opts in.
  ['-4\\sqrt{3},4\\sqrt{3}', '4\\sqrt{3},-4\\sqrt{3}', 'correct'],
  ['5,-3', '-3,5', 'correct'],
  ['1,1,2', '2,1,1', 'correct'], // multiset semantics preserve duplicates
  ['1,2', '1,3', 'incorrect'],
  ['1', '1,2', 'incorrect'],
  // The unordered path shares the ordered path's grouping-comma
  // reconciliation ("1,536" is one member, not two) …
  ['6, -24, 96, -384, 1,536', '6,-24,96,-384,1536', 'correct'],
  ['1,536, -24', '-24,1536', 'correct'],
  // … and its equation unwrap, with the same variable-name guard.
  ['x=3, x=-5', 'x = -5 , x = 3', 'correct'],
  ['y=3, y=-5', 'x = -5 , x = 3', 'incorrect'],
  ['3, -5', 'x = -5 , x = 3', 'correct'],
];
test('answerMode="unordered"', async (t) => {
  for (const [student, answer, expected] of unordered) {
    await t.test(`${student}  vs  ${answer}`, () => {
      assert.equal(checkAnswer(student, answer, { mode: 'unordered' }), expected);
    });
  }
});

// The default remains ordered, protecting coordinate tuples, application
// answers, and sequence terms from accidental permutation acceptance.
test('the default mode stays ordered', async (t) => {
  for (const [student, answer] of [
    ['2,1', '1,2'],
    ['1,4,9,16', '1,9,4,16'],
    ['(2,1)', '(1,2)'],
  ]) {
    await t.test(`${student}  vs  ${answer}`, () => {
      assert.equal(checkAnswer(student, answer), 'incorrect');
    });
  }
});

// A declared answerForm used to be dropped the moment an answer held a
// top-level comma: both list paths returned their verdict before the scalar
// path's form check, so "Find $\cos t$ and $\sin t$, separated by a comma"
// accepted its own printed prompt with `evaluated-trig` declared. The form
// describes how ONE value is written, so it distributes over the members.
const listFormCases = [
  // ordered — the trigonometry ask that found this
  ['\\frac{\\sqrt3}{2},\\frac{1}{2}', '\\frac{\\sqrt3}{2},\\frac{1}{2}', 'evaluated-trig', 'correct'],
  ['\\cos\\frac{\\pi}{6},\\sin\\frac{\\pi}{6}', '\\frac{\\sqrt3}{2},\\frac{1}{2}', 'evaluated-trig', 'form'],
  // one bad member is enough, in either position
  ['\\frac{\\sqrt3}{2},\\sin\\frac{\\pi}{6}', '\\frac{\\sqrt3}{2},\\frac{1}{2}', 'evaluated-trig', 'form'],
  ['\\cos\\frac{\\pi}{6},\\frac{1}{2}', '\\frac{\\sqrt3}{2},\\frac{1}{2}', 'evaluated-trig', 'form'],
  // the degree/radian pair, whose values are equal and whose writing is not
  ['\\frac{\\pi}{6},\\frac{\\pi}{3}', '\\frac{\\pi}{6},\\frac{\\pi}{3}', 'radians', 'correct'],
  ['30^\\circ,60^\\circ', '\\frac{\\pi}{6},\\frac{\\pi}{3}', 'radians', 'form'],
  // a wrong VALUE is still reported as wrong, never as a form complaint
  ['\\frac{1}{2},\\frac{1}{2}', '\\frac{\\sqrt3}{2},\\frac{1}{2}', 'evaluated-trig', 'incorrect'],
  ['\\cos\\frac{\\pi}{4},\\sin\\frac{\\pi}{6}', '\\frac{\\sqrt3}{2},\\frac{1}{2}', 'evaluated-trig', 'incorrect'],
  // a grouped integer keeps the scalar reading, so its form check is the
  // scalar one and the split must not manufacture two members from it
  ['400,000', '400,000', 'decimal', 'correct'],
];
test('answerForm applies to every member of a list answer', async (t) => {
  for (const [student, answer, form, expected] of listFormCases) {
    await t.test(`${student}  vs  ${answer}  [${form}]`, () => {
      assert.equal(checkAnswer(student, answer, { form }), expected);
    });
  }
});

// The engine reads `^\circ` as an angle and folds it onto one turn, so
// `1400^\circ` boxed to the same expression as `320^\circ` and every
// coterminal-angle exercise was passable by retyping its own prompt. The mark
// is spelled out as the conversion factor on the parse path, which keeps the
// degree/radian equality the playbook documents and drops the reduction.
test('a degree measure is a quantity, not an angle folded onto one turn', async (t) => {
  const cases = [
    // the defect: coterminal representatives are NOT equal measures
    ['1400^\\circ', '320^\\circ', 'incorrect'],
    ['870^\\circ', '150^\\circ', 'incorrect'],
    ['415^\\circ', '55^\\circ', 'incorrect'],
    ['720^\\circ', '0^\\circ', 'incorrect'],
    // …and the asymmetric negative case that made the old behaviour useless
    // even as a coterminal check
    ['-540^\\circ', '180^\\circ', 'incorrect'],
    // a measure past one turn still equals itself
    ['1080^\\circ', '1080^\\circ', 'correct'],
    ['1400^\\circ', '1400^\\circ', 'correct'],
    // the documented degree/radian equality is untouched, both directions
    ['30^\\circ', '\\frac{\\pi}{6}', 'correct'],
    ['\\frac{\\pi}{6}', '30^\\circ', 'correct'],
    ['225^\\circ', '\\frac{5\\pi}{4}', 'correct'],
    ['-135^\\circ', '-\\frac{3\\pi}{4}', 'correct'],
    // and degrees inside a trigonometric argument still evaluate, including
    // past one turn where folding is the CORRECT thing for sine to do
    ['\\cos(315^\\circ)', '\\frac{\\sqrt2}{2}', 'correct'],
    ['\\sin(390^\\circ)', '\\frac{1}{2}', 'correct'],
  ];
  for (const [student, answer, expected] of cases) {
    await t.test(`${student}  vs  ${answer}`, () => {
      assert.equal(checkAnswer(student, answer), expected);
    });
  }
});

// `\circ` without a superscript is function composition, and must not be
// mistaken for a degree mark.
test('function composition is not a degree mark', () => {
  assert.equal(checkAnswer('f\\circ g', 'f\\circ g'), 'correct');
});

test('answerForm applies to every member of an unordered answer', () => {
  const key = '\\frac{1}{2},\\frac{\\sqrt3}{2}';
  assert.equal(checkAnswer('\\frac{\\sqrt3}{2},\\frac{1}{2}', key, { mode: 'unordered', form: 'evaluated-trig' }), 'correct');
  assert.equal(checkAnswer('\\sin\\frac{\\pi}{3},\\cos\\frac{\\pi}{3}', key, { mode: 'unordered', form: 'evaluated-trig' }), 'form');
});

// The list FORM check and the list VALUE check must split members the same
// way. The value graders rejoin a digit-grouped member ("1,536"); the form
// check re-split on raw commas and saw an orphan "1" that is no degree
// measure, so declaring a form DEMOTED a fully correct answer — and only ever
// for members that reach 1,000.
test('the list form check splits members exactly as the value graders do', () => {
  const key = '90^\\circ,1536^\\circ';
  assert.equal(checkAnswer('90^\\circ,1,536^\\circ', key), 'correct');
  assert.equal(checkAnswer('90^\\circ,1,536^\\circ', key, { form: 'degrees' }), 'correct');
  assert.equal(checkAnswer('1,536^\\circ,90^\\circ', key, { mode: 'unordered', form: 'degrees' }), 'correct');
  // …and the token still catches a member genuinely written in the wrong form.
  assert.equal(checkAnswer('90^\\circ,\\frac{128\\pi}{15}', key, { form: 'degrees' }), 'form');
});

// An ordered pair is compared MEMBER BY MEMBER. Nothing else in equivalent()
// can decide one: `isEqual` on two tuples only reports what canonicalization
// already folded, and `Subtract` of two tuples is a type error, so the
// `simplify()` fallback is dead. That left the whole "Enter your answer as an
// ordered pair" convention grading on canonical identity alone.
test('ordered pairs compare member by member', async (t) => {
  const cases = [
    // the defect: MathLive's own spelling of the key, marked wrong because
    // Negate(Divide(√3,2)) is not the same tree as Divide(Negate(√3),2)
    ['\\left(\\frac{1}{2},-\\frac{\\sqrt3}{2}\\right)', '(1/2,-\\sqrt3/2)', 'correct'],
    ['\\left(\\tfrac12,-\\tfrac{\\sqrt3}{2}\\right)', '(1/2,-\\sqrt3/2)', 'correct'],
    ['(2,x+x)', '(2,2x)', 'correct'],
    // and the pairs that must still be told apart
    ['(1/2,\\sqrt3/2)', '(1/2,-\\sqrt3/2)', 'incorrect'],
    ['(-1/2,-\\sqrt3/2)', '(1/2,-\\sqrt3/2)', 'incorrect'],
    ['(0,-\\sqrt3/2)', '(1/2,-\\sqrt3/2)', 'incorrect'],
    // order is meaning: a pair is not a set
    ['(-\\sqrt3/2,1/2)', '(1/2,-\\sqrt3/2)', 'incorrect'],
    // arity is meaning too
    ['(1/2,-\\sqrt3/2,0)', '(1/2,-\\sqrt3/2)', 'incorrect'],
    // a container is never equivalent to a scalar
    ['1/2', '(1/2,-\\sqrt3/2)', 'incorrect'],
    // the same rule reaches the other ordered containers the corpus keys
    ['[-1,\\sqrt{4}]', '[-1,2]', 'correct'],
    ['[-1,3]', '[-1,2]', 'incorrect'],
    ['\\left(-\\infty,\\tfrac{1}{2}\\right)', '(-\\infty,0.5)', 'correct'],
  ];
  for (const [student, answer, expected] of cases) {
    await t.test(`${student}  vs  ${answer}`, () => {
      assert.equal(checkAnswer(student, answer), expected);
    });
  }
});

// ---- answerForm: the shape of a right value ------------------------------
// A re-expression prompt ("Simplify $-\tfrac{40}{88}$") has the printed
// subject as a correct value, so value grading alone accepts the prompt
// retyped back. These check that the shape is graded too — and that a wrong
// value is still reported as wrong rather than as a form complaint.
const formCases = [
  // lowest terms
  ['-\\tfrac{5}{11}', '-\\tfrac{5}{11}', 'lowest-terms', 'correct'],
  ['-\\tfrac{40}{88}', '-\\tfrac{5}{11}', 'lowest-terms', 'form'],
  ['-\\tfrac{20}{44}', '-\\tfrac{5}{11}', 'lowest-terms', 'form'],
  ['-\\tfrac{5}{12}', '-\\tfrac{5}{11}', 'lowest-terms', 'incorrect'],
  ['0', '\\frac{0}{6}', 'lowest-terms', 'correct'],
  // fraction / decimal, the two directions of a conversion prompt
  ['\\frac{3}{8}', '\\frac{3}{8}', 'fraction lowest-terms', 'correct'],
  ['0.375', '\\frac{3}{8}', 'fraction lowest-terms', 'form'],
  ['\\frac{6}{16}', '\\frac{3}{8}', 'fraction lowest-terms', 'form'],
  ['-0.875', '-0.875', 'decimal', 'correct'],
  ['-\\frac{7}{8}', '-0.875', 'decimal', 'form'],
  // mixed vs improper
  ['4\\frac{1}{2}', '4\\frac{1}{2}', 'mixed-number', 'correct'],
  ['\\frac{9}{2}', '4\\frac{1}{2}', 'mixed-number', 'form'],
  // "Write 6.07 as a fraction or mixed number" — the source offers the
  // choice, so both writings pass and only the printed decimal fails
  ['6\\frac{7}{100}', '6\\frac{7}{100}', 'fraction-or-mixed-number', 'correct'],
  ['\\frac{607}{100}', '6\\frac{7}{100}', 'fraction-or-mixed-number', 'correct'],
  ['6.07', '6\\frac{7}{100}', 'fraction-or-mixed-number', 'form'],
  // A bond order (Chemistry 2e 8.4): one number written plainly, never unworked.
  ['0.5+0', '0.5', 'decimal-or-fraction', 'form'],
  ['1+1-1', '1', 'decimal-or-fraction', 'form'],
  ['1/2', '0.5', 'decimal-or-fraction', 'correct'],
  // A charge (Chemistry 2e 4.2): number first; sign first is an oxidation number's writing.
  ['+4', '4', 'whole-number charge', 'form'],
  ['4+', '4', 'whole-number charge', 'correct'],
  ['\\frac{8}{3}', '\\frac{8}{3}', 'improper-fraction lowest-terms', 'correct'],
  ['2\\frac{2}{3}', '\\frac{8}{3}', 'improper-fraction lowest-terms', 'form'],
  ['\\frac{24}{9}', '\\frac{8}{3}', 'improper-fraction lowest-terms', 'form'],
  // scientific notation — the coefficient must be normalized
  ['9.6\\times10^4', '9.6\\times10^4', 'scientific-notation', 'correct'],
  ['96000', '9.6\\times10^4', 'scientific-notation', 'form'],
  ['96\\times10^3', '9.6\\times10^4', 'scientific-notation', 'form'],
  ['1.03\\times10^{-5}', '1.03\\times10^{-5}', 'scientific-notation', 'correct'],
  // percent notation — 0.62 and 62% are the same VALUE, so the sign is the
  // whole exercise ("Enter the percent, including the % sign")
  ['62\\%', '62\\%', 'percent', 'correct'],
  ['0.62', '62\\%', 'percent', 'form'],
  ['\\frac{62}{100}', '62\\%', 'percent', 'form'],
  // …and the sign has to be the response's own: a decimal with a zero percent
  // term stapled on ends in `\%` while saying 1.85, and `1.85\cdot100\%` is
  // the same decimal wearing the conversion the question asked for.
  ['185\\%', '185\\%', 'percent', 'correct'],
  ['1.85+0\\%', '185\\%', 'percent', 'form'],
  ['1.85\\cdot100\\%', '185\\%', 'percent', 'form'],
  ['9.3\\%', '9.3\\%', 'percent', 'correct'],
  ['-30\\%', '-30\\%', 'percent', 'correct'],
  // …and the sign may be spaced off the numeral. TeX's ignorable spacing is
  // not a shape: a response is not a different answer for carrying a control
  // space or a quad, which preprocess() drops the way it already drops
  // `\,`/`\;`/`\:`/`\!` and `~`.
  ['9.3\\ \\%', '9.3\\%', 'percent', 'correct'],
  ['9.3\\quad\\%', '9.3\\%', 'percent', 'correct'],
  // The other half of dropping them: a spacing macro is spelled like a
  // control sequence, so a check that reads `\[a-zA-Z]` as symbolic ink
  // counted `\quad` as the symbol — and the decimal the exact tokens exist to
  // refuse passed by holding a space. Dropped, the logarithm still reads as
  // one and the decimal still reads as a decimal.
  ['2.0794415416798357\\quad', '\\ln 8', 'exact-log', 'form'],
  ['\\ln 8\\quad', '\\ln 8', 'exact-log', 'correct'],
  // A response that is ALL zero terms keeps its own writing: `0\%` is the
  // percent answer to a no-change question, and stripping it would leave the
  // token nothing to read.
  ['0\\%', '0\\%', 'percent', 'correct'],
  ['0', '0\\%', 'percent', 'form'],
  // A fraction or mixed-number percent — the Answer Key's 33⅓% — is a value,
  // not unreadable: Compute Engine reads `\%` after a plain numeral only.
  ['33\\frac{1}{3}\\%', '33\\frac{1}{3}\\%', 'percent', 'correct'],
  ['\\frac{100}{3}\\%', '33\\frac{1}{3}\\%', 'percent', 'correct'],
  ['12\\frac{1}{2}\\%', '12.5\\%', 'percent', 'correct'],
  ['-12\\frac{1}{2}\\%', '-12.5\\%', '', 'correct'],
  ['33.333\\%', '33\\frac{1}{3}\\%', 'percent', 'incorrect'],
  ['\\frac{1}{3}', '33\\frac{1}{3}\\%', 'percent', 'form'],
  // ---- the closed-world notation grammars ---------------------------------
  // Each of these tokens names ONE way of writing an answer whose value the
  // prompt already prints, so each reads the WHOLE response as a grammar
  // (formShape) rather than asking whether some term contains a token. Every
  // authored corpus answer must self-grade, and the printed source notation
  // must not pass.
  //
  // radical ↔ rational-exponent conversions are value-identical by design;
  // each direction must reject the printed source notation
  ['p^{1/3}', 'p^{1/3}', 'rational-exponent', 'correct'],
  ['\\sqrt[3]{p}', 'p^{1/3}', 'rational-exponent', 'form'],
  // …with the coefficient and the compound bases the corpus authors
  ['3 \\left(6 y\\right)^{\\tfrac{1}{4}}', '3 \\left(6 y\\right)^{\\tfrac{1}{4}}', 'rational-exponent', 'correct'],
  ['\\left(\\tfrac{2 m}{3 n}\\right)^{\\tfrac{5}{2}}', '\\left(\\tfrac{2 m}{3 n}\\right)^{\\tfrac{5}{2}}', 'rational-exponent', 'correct'],
  ['\\sqrt{t}', '\\sqrt{t}', 'radical', 'correct'],
  ['\\sqrt[3]{m}', '\\sqrt[3]{m}', 'radical', 'correct'],
  ['t^{1/2}', '\\sqrt{t}', 'radical', 'form'],
  // …in every spelling of a zero coefficient, because a `+0\sqrt1` term is
  // the printed exponent notation with a radical stapled on: \cdot, \times,
  // juxtaposition, a spacing command, a subtracted zero and a decimal zero
  // all multiply out to nothing. A grammar that requires ONE term refuses
  // every one of them for the same reason — there are two.
  ['t^{1/2}+0\\sqrt1', '\\sqrt{t}', 'radical', 'form'],
  ['t^{1/2}+0\\cdot\\sqrt{t}', '\\sqrt{t}', 'radical', 'form'],
  ['t^{1/2}+0\\times\\sqrt{t}', '\\sqrt{t}', 'radical', 'form'],
  ['t^{1/2}+0\\,\\sqrt{t}', '\\sqrt{t}', 'radical', 'form'],
  ['t^{1/2}-0\\sqrt{t}', '\\sqrt{t}', 'radical', 'form'],
  ['t^{1/2}+0.0\\sqrt{t}', '\\sqrt{t}', 'radical', 'form'],
  // `1+\sqrt2` and `0.5\sqrt2` moved contracts. They say "the answer is an
  // exact radical expression", which is not the "write THIS as a radical"
  // conversion `radical` grades — no corpus field keys them there, and a
  // token that accepted both could not refuse `t^{1/2}\sqrt1`.
  // `simplified-radical` is where that concept lives, and its no-decimal rule
  // refuses the decimal coefficient outright.
  ['1+\\sqrt{2}', '1+\\sqrt{2}', 'simplified-radical', 'correct'],
  ['0.5\\sqrt{2}', '0.5\\sqrt{2}', 'simplified-radical', 'form'],
  // the mirror attack on the other direction: `8^{1/3}` is 2, and neither a
  // bare 2 nor 2 wearing an exponent that evaluates to an integer is
  // rational-exponent notation
  ['2+0\\cdot x^2', '8^{1/3}', 'rational-exponent', 'form'],
  ['2', '8^{1/3}', 'rational-exponent', 'form'],
  ['2^1', '8^{1/3}', 'rational-exponent', 'form'],
  ['2\\cdot1^{1/2}', '8^{1/3}', 'rational-exponent', 'form'],
  // exact form — a full-precision machine decimal is value-equal, so only
  // the shape can reject it
  ['\\sqrt{130}', '\\sqrt{130}', 'exact-radical', 'correct'],
  ['11.40175425099138', '\\sqrt{130}', 'exact-radical', 'form'],
  // …and so is the same approximation wearing a fraction bar. This fixture is
  // why `exact-radical` exists rather than plain `simplified-radical`: that
  // predicate PASSES this writing, because it holds no radical to inspect.
  ['\\frac{1140175425099138}{100000000000000}', '\\sqrt{130}', 'exact-radical', 'form'],
  // `130^{1/2}` is exact — and is not the simplest radical form the Distance
  // Formula exercise asks for. The narrowing is deliberate, and the prompt
  // now says so ("Enter the exact form, as a simplified radical").
  ['130^{\\frac{1}{2}}', '\\sqrt{130}', 'exact-radical', 'form'],
  // `exact` is the same ask where the response is a CONTAINER, so no shape
  // token can describe it: "Solve … Enter both solutions in exact form" keys
  // an unordered pair of points, and `exact-radical` would report `form` on
  // the exact answer itself (the second member of each pair is `0`). The
  // 16-digit approximation IS value-equal — the pair grades correct without a
  // form — so, as everywhere in this table, only the writing can reject it.
  ['(-\\sqrt3,0)', '(-\\sqrt3,0)', 'exact', 'correct'],
  ['(-\\sqrt3,0)', '(-\\sqrt3,0)', 'exact-radical', 'form'],
  ['(-1.732050807568877,0)', '(-\\sqrt3,0)', 'exact', 'form'],
  ['\\sqrt{130}', '\\sqrt{130}', 'exact', 'correct'],
  ['11.40175425099138', '\\sqrt{130}', 'exact', 'form'],
  ['\\ln 8+4', '\\ln 8+4', 'exact-log', 'correct'],
  ['\\ln 8', '\\ln 8', 'exact-log', 'correct'],
  ['\\ln 9+2', '\\ln 9+2', 'exact-log', 'correct'],
  ['\\frac{\\log 43}{\\log 7}', '\\frac{\\log 43}{\\log 7}', 'exact-log', 'correct'],
  ['\\frac{\\ln 5}{2}', '\\frac{\\ln 5}{2}', 'exact-log', 'correct'],
  // A calculator readout is refused however it is dressed — plain, retyped
  // WITH the machine's ×10⁰ exponent (which the Compute Engine reads as that
  // number, so the value ladder accepts it), or with a logarithm multiplied
  // by zero stapled on. One rule does all of it: the response writes a
  // decimal point, so the response is an approximation.
  ['2.0794415416798357', '\\ln 8', 'exact-log', 'form'],
  ['2.0794415416798357e0', '\\ln 8', 'exact-log', 'form'],
  ['2.0794415416798357E0', '\\ln 8', 'exact-log', 'form'],
  ['2.0794415416798357+0\\cdot\\log 7', '\\ln 8', 'exact-log', 'form'],
  // summation notation — the printed expanded sum is value-equal to sigma
  ['\\sum_{n=1}^{5}(-1)^{n+1}n^2', '\\sum_{n=1}^{5}(-1)^{n+1}n^2', 'summation', 'correct'],
  ['1-4+9-16+25', '\\sum_{n=1}^{5}(-1)^{n+1}n^2', 'summation', 'form'],
  // …and a sigma worth nothing does not make the expanded sum summation
  // notation, however the zero coefficient is spelled
  ['1-4+9-16+25+0\\cdot\\sum_{n=1}^{1}n', '\\sum_{n=1}^{5}(-1)^{n+1}n^2', 'summation', 'form'],
  ['1-4+9-16+25+0\\sum_{n=1}^{1}n', '\\sum_{n=1}^{5}(-1)^{n+1}n^2', 'summation', 'form'],
  ['\\sum_{n=1}^{5}\\frac{1}{2^n}', '\\sum_{n=1}^{5}\\frac{1}{2^n}', 'summation', 'correct'],
  ['\\sum_{n=1}^{5}(-1)^n2n', '\\sum_{n=1}^{5}(-1)^n2n', 'summation', 'correct'],
  // condense-to-one-logarithm — the printed multi-log sum is value-equal
  ['\\log_2\\frac{5x}{y}', '\\log_2\\frac{5x}{y}', 'single-logarithm', 'correct'],
  ['\\log_2 5+\\log_2 x-\\log_2 y', '\\log_2\\frac{5x}{y}', 'single-logarithm', 'form'],
  // a coefficient outside the logarithm is the Power Property left unapplied
  ['2\\log_2\\sqrt{5x/y}', '\\log_2\\frac{5x}{y}', 'single-logarithm', 'form'],
  ['\\frac{1}{2}\\log_2\\frac{25x^2}{y^2}', '\\log_2\\frac{5x}{y}', 'single-logarithm', 'form'],
  // simplified-radical rejects explicit same-index products, powered radical
  // groups, and negative numeric radicands — while conjugate-rationalized
  // fraction keys keep their authored factored shapes
  ['(\\sqrt[3]{9y^2})(\\sqrt[3]{6y})', '3y\\sqrt[3]{2}', 'simplified-radical', 'form'],
  ['\\left(6 - \\sqrt{5}\\right)^2', '41 - 12\\sqrt{5}', 'simplified-radical', 'form'],
  ['\\sqrt{6}\\left(1 + 3\\sqrt{6}\\right)', '\\sqrt{6}+18', 'simplified-radical', 'form'],
  ['\\sqrt{-11}', 'i\\sqrt{11}', 'simplified-radical', 'form'],
  // exponent notation spells the radical in the rational-exponent exercises'
  // notation, a decimal literal is an approximation, and a bare-juxtaposed
  // same-index pair is the Product Property left unapplied
  ['\\left(-11\\right)^{\\frac12}', 'i\\sqrt{11}', 'simplified-radical', 'form'],
  ['3.3166247903554i', 'i\\sqrt{11}', 'simplified-radical', 'form'],
  // A NEGATIVE fractional exponent is the same notation with the reciprocal
  // taken — and it is exactly how the rationalized keys can be retyped:
  // `3^{-\frac12}` IS `\frac{\sqrt3}{3}`. Every spelling MathLive emits for
  // the exponent has to be read, braced or not, `\frac` or `/` or a decimal.
  ['\\frac{\\sqrt{3}}{3}', '\\frac{\\sqrt{3}}{3}', 'simplified-radical', 'correct'],
  ['3^{-\\frac12}', '\\frac{\\sqrt{3}}{3}', 'simplified-radical', 'form'],
  ['3^{-\\frac{1}{2}}', '\\frac{\\sqrt{3}}{3}', 'simplified-radical', 'form'],
  ['3^{-\\tfrac12}', '\\frac{\\sqrt{3}}{3}', 'simplified-radical', 'form'],
  ['3^{-1/2}', '\\frac{\\sqrt{3}}{3}', 'simplified-radical', 'form'],
  ['3^{-0.5}', '\\frac{\\sqrt{3}}{3}', 'simplified-radical', 'form'],
  ['3^{-.5}', '\\frac{\\sqrt{3}}{3}', 'simplified-radical', 'form'],
  ['3^{+\\frac12}', '\\sqrt{3}', 'simplified-radical', 'form'],
  // …including with a coefficient in front, the shape a rationalized numerator
  // takes ($\frac{5\sqrt3}{3}$ is $5\cdot3^{-\frac12}$)
  ['\\frac{5\\sqrt{3}}{3}', '\\frac{5\\sqrt{3}}{3}', 'simplified-radical', 'correct'],
  ['5\\cdot3^{-\\frac12}', '\\frac{5\\sqrt{3}}{3}', 'simplified-radical', 'form'],
  ['4\\sqrt[4]{12y^3}\\sqrt[4]{8y^3}', '8y\\sqrt[4]{6y^2}', 'simplified-radical', 'form'],
  ['\\frac{\\sqrt{10}(\\sqrt{y} + \\sqrt{3})}{y - 3}', '\\frac{\\sqrt{10}(\\sqrt{y} + \\sqrt{3})}{y - 3}', 'simplified-radical', 'correct'],
  // prime factorization — every base must be prime
  ['2\\cdot43', '2\\cdot43', 'prime-product', 'correct'],
  ['86', '2\\cdot43', 'prime-product', 'form'],
  ['2^4\\cdot5', '2^4\\cdot5', 'prime-product', 'correct'],
  ['4\\cdot20', '2^4\\cdot5', 'prime-product', 'form'],
  // A zero exponent is worth 1, so padding a correct factorization with "k^0"
  // kept the value right while adding a base the form never checked. It was
  // accepted, and with k near 2^53 the primality loop froze the tab for ~2.5s.
  ['2^2\\times3\\times5\\times7^0', '2^2\\times3\\times5', 'prime-product', 'form'],
  ['2^2\\times3\\times5\\times9007199254740881^0', '2^2\\times3\\times5', 'prime-product', 'form'],
  ['2^2\\times3\\times5', '2^2\\times3\\times5', 'prime-product', 'correct'], // unpadded still passes
  // an equivalent fraction with a prescribed denominator is NOT reduced
  ['\\frac{75}{100}', '\\frac{75}{100}', 'denominator:100', 'correct'],
  ['\\frac{3}{4}', '\\frac{75}{100}', 'denominator:100', 'form'],
  // A MathLive field emits TeX's brace-less single-token argument for a
  // one-digit fraction, so `-7/9` typed by a learner arrives as `-\frac79`.
  // A braces-only predicate rejected every single-digit fraction.
  ['-\\frac79', '-\\frac{7}{9}', 'lowest-terms', 'correct'],
  // Other shapes a learner really produces: a leading-dot decimal, and the
  // whole response wrapped in parentheses.
  ['.375', '0.375', 'decimal', 'correct'],
  ['\\left(-\\frac{5}{11}\\right)', '-\\frac{5}{11}', 'lowest-terms', 'correct'],
  ['(-\\frac{5}{11})', '-\\frac{5}{11}', 'fraction lowest-terms', 'correct'],
  ['\\frac68', '\\frac{3}{4}', 'lowest-terms', 'form'],
  ['2\\frac23', '\\frac{8}{3}', 'improper-fraction lowest-terms', 'form'],
  ['\\frac83', '2\\frac{2}{3}', 'improper-fraction lowest-terms', 'correct'],
  // expanded / single-term / single-fraction — the Multiply and Divide asks.
  ['w^2+12w+35', 'w^2+12w+35', 'expanded', 'correct'],
  ['(w+5)(w+7)', 'w^2+12w+35', 'expanded', 'form'],
  ['(x+2)^2', 'x^2+4x+4', 'expanded', 'form'],
  ['x+2', 'x+2', 'expanded', 'correct'],
  ['\\frac{x^2-4}{x-2}', 'x+2', 'expanded', 'form'],
  ['12+20i', '12+20i', 'expanded', 'correct'],   // a complex literal is expanded
  ['4i(5-3i)', '12+20i', 'expanded', 'form'],
  // a monomial product: both sides are products, so the term structure decides
  ['-35y^{11}', '-35y^{11}', 'single-term', 'correct'],
  ['(5y^7)(-7y^4)', '-35y^{11}', 'single-term', 'form'],
  ['6a^5 b^6', '6a^5b^6', 'single-term', 'correct'],
  ['(\\tfrac{2}{5} a^4 b^3)(15ab^3)', '6a^5b^6', 'single-term', 'form'],
  // the engine folds the numbers here, so the written \cdot is what is left
  ['9n', '9n', 'single-term', 'correct'],
  ['\\tfrac{3}{7} \\cdot 21n', '9n', 'single-term', 'form'],
  // A unit-fraction exponent parses as Sqrt/Root, not Power — a monomial all
  // the same. `(a^{1/3}b^{2/3})^{3/2}` answers to `a^{1/2}b`, and the written
  // product still has to fail. Non-unit exponents stay Power and must keep
  // working; a numeric radicand is not a variable base and must keep failing.
  ['a^{\\tfrac{1}{2}}b', 'a^{\\tfrac{1}{2}}b', 'single-term', 'correct'],
  ['(a^{\\tfrac{1}{3}}b^{\\tfrac{2}{3}})^{\\tfrac{3}{2}}', 'a^{\\tfrac{1}{2}}b', 'single-term', 'form'],
  ['5m^{\\tfrac{1}{3}}', '5m^{\\tfrac{1}{3}}', 'single-term', 'correct'],
  ['x^{\\tfrac{2}{3}}y', 'x^{\\tfrac{2}{3}}y', 'single-term', 'correct'],
  ['3\\sqrt{2}', '3\\sqrt{2}', 'single-term', 'form'],
  // one quotient, and — when both halves are monomials — a reduced one
  ['\\frac{x+3}{3x}', '\\frac{x+3}{3x}', 'single-fraction', 'correct'],
  ['\\frac{4x}{x+2}\\cdot\\frac{x^2+5x+6}{12x^2}', '\\frac{x+3}{3x}', 'single-fraction', 'form'],
  ['-\\frac{1}{c-3}', '-\\frac{1}{c-3}', 'single-fraction', 'correct'],
  ['\\frac{c+3}{5-c} \\div \\frac{c^2-9}{c-5}', '-\\frac{1}{c-3}', 'single-fraction', 'form'],
  ['-\\frac{12y}{x^2}', '-\\frac{12y}{x^2}', 'single-fraction', 'correct'],
  ['\\tfrac{-84x^8 y^3}{7x^{10} y^2}', '-\\frac{12y}{x^2}', 'single-fraction', 'form'],
  // The engine folds a numeral fraction to one Rational literal (and
  // `\frac{40x}{88}` to a rational-coefficient product) before any structural
  // check can see the quotient, so reduced-ness is read off the WRITTEN
  // halves — an unreduced numeral fraction is a form miss, not a pass.
  ['\\frac{40x}{88}', '\\frac{5x}{11}', 'single-fraction', 'form'],
  // A numeral power or a negative exponent is not the simplified fraction
  // (Prealgebra knowledge check, $(2y)^{-3}$).
  ['\\frac{1}{8y^3}', '\\frac{1}{8y^3}', 'single-fraction distributed', 'correct'],
  ['\\frac{1}{2^3y^3}', '\\frac{1}{8y^3}', 'single-fraction distributed', 'form'],
  ['\\frac{1}{8}y^{-3}', '\\frac{1}{8y^3}', 'single-fraction distributed', 'form'],
  // …and the reciprocal of a negative power is a single power still unsimplified.
  ['\\frac{1}{x^{-9}}', 'x^9', 'single-power', 'form'],
  ['\\frac{1}{x^7}', '\\frac{1}{x^7}', 'single-power', 'correct'],
  // gcd is an integer notion: a reduced fraction with a decimal coefficient
  // has nothing to cancel and must not fail the form.
  ['\\frac{1.5}{x}', '\\frac{1.5}{x}', 'single-fraction', 'correct'],
  // reduced-fraction — the rational-expression reductions, where both sides
  // are one fraction and only a cancelled POLYNOMIAL factor separates them.
  // The reduced answers pass…
  ['\\frac{x+1}{x-1}', '\\frac{x+1}{x-1}', 'reduced-fraction', 'correct'],
  ['-\\frac{2}{y+5}', '-\\frac{2}{y+5}', 'reduced-fraction', 'correct'],
  ['\\frac{n}{2(n+1)}', '\\frac{n}{2(n+1)}', 'reduced-fraction', 'correct'],
  ['\\frac{(x+1)(x-3)}{2}', '\\frac{(x+1)(x-3)}{2}', 'reduced-fraction', 'correct'],
  ['\\tfrac{b(b+2)(b-5)}{3b-5}', 'b(b+2)(b-5)/(3b-5)', 'reduced-fraction', 'correct'],
  // …including the bivariate ones, whose common factor only a multivariate
  // gcd can rule out — and rule in for the factored-half answers.
  ['\\frac{2(x-3y)}{3(x+3y)}', '\\frac{2(x-3y)}{3(x+3y)}', 'reduced-fraction', 'correct'],
  ['\\tfrac{y+x}{y-x}', '\\frac{y+x}{y-x}', 'reduced-fraction', 'correct'],
  ['\\tfrac{b+a}{a^2+b^2}', '\\frac{b+a}{a^2+b^2}', 'reduced-fraction', 'correct'],
  // …while the printed prompts fail, each for the reason it teaches:
  ['\\frac{x^2-x-2}{x^2-3x+2}', '\\frac{x+1}{x-1}', 'reduced-fraction', 'form'],
  ['\\frac{x^3+8}{x^2-4}', '\\frac{x^2-2x+4}{x-2}', 'reduced-fraction', 'form'],
  ['\\frac{t^3-27}{t^2-9}', '\\frac{t^2+3t+9}{t+3}', 'reduced-fraction', 'form'],
  // an opposite-sign binomial is still a common factor: gcd(x−2, 2−x) has
  // degree 1, which the sign normalization in the PRS is responsible for
  ['\\frac{10-2y}{y^2-25}', '-\\frac{2}{y+5}', 'reduced-fraction', 'form'],
  ['\\frac{x^2-4x-5}{25-x^2}', '-\\frac{x+1}{x+5}', 'reduced-fraction', 'form'],
  // a common INTEGER factor is unreduced too, even with no polynomial one
  ['\\frac{2n^2-10n}{4n^2-16n-20}', '\\frac{n}{2(n+1)}', 'reduced-fraction', 'form'],
  ['\\frac{2x+2}{2x-2}', '\\frac{x+1}{x-1}', 'reduced-fraction', 'form'],
  ['\\tfrac{2x^2-12xy+18y^2}{3x^2-27y^2}', '\\frac{2(x-3y)}{3(x+3y)}', 'reduced-fraction', 'form'],
  // stricter shape gate than single-fraction: a complex fraction, a fraction
  // inside a bigger expression, and a sum of fractions are not ONE fraction
  ['\\cfrac{\\frac{2}{x^2 - 1}}{\\frac{3}{x + 1}}', '\\tfrac{2}{3(x - 1)}', 'reduced-fraction', 'form'],
  // a slash is a fraction bar too: a half holding one is a nested quotient
  ['\\tfrac{p/2}{q/5}', '\\frac{5p}{2q}', 'reduced-fraction', 'form'],
  ['\\tfrac{a}{b}^5', '\\frac{a^5}{b^5}', 'reduced-fraction', 'form'],
  ['\\frac{2}{x}+\\frac{3}{x}', '\\frac{5}{x}', 'reduced-fraction', 'form'],
  // numeral fractions take the same integer-gcd path as lowest-terms
  ['\\frac{40}{88}', '\\frac{5}{11}', 'reduced-fraction', 'form'],
  ['\\frac{5}{11}', '\\frac{5}{11}', 'reduced-fraction', 'correct'],
  // fail open: a half the polynomial reader cannot digest (a decimal, a
  // radical, an absolute value) must never reject a correct answer…
  ['\\frac{1.5}{x-1}', '\\frac{1.5}{x-1}', 'reduced-fraction', 'correct'],
  ['\\frac{7x^2\\sqrt{x}}{3\\left|y^3\\right|\\sqrt{y}}', '\\frac{7x^2\\sqrt{x}}{3\\left|y^3\\right|\\sqrt{y}}', 'reduced-fraction', 'correct'],
  // …and a non-fraction response composes the way lowest-terms does
  ['x+1', 'x+1', 'reduced-fraction', 'correct'],
  // value before form, pinned by an input that fails both checks
  ['\\frac{2x+2}{2x-4}', '\\frac{x+1}{x-1}', 'reduced-fraction', 'incorrect'],
  // grading is repeatable: the cached boxed halves are only read, never
  // mutated, so the same pair grades the same twice
  ['\\frac{x^2-x-2}{x^2-3x+2}', '\\frac{x+1}{x-1}', 'reduced-fraction', 'form'],
  // a single power — numeric bases take a negative exponent exactly as
  // variable bases do, and the source's reciprocal form counts too
  ['2^{-3}', '2^{-3}', 'single-power', 'correct'],
  ['\\tfrac{1}{2^3}', '2^{-3}', 'single-power', 'correct'],
  ['3^8 \\cdot 3^2', '3^{10}', 'single-power', 'form'],
  // Wrong values stay wrong — and stay 'incorrect' even when the response
  // ALSO violates the form. These inputs fail both checks, so they pin the
  // value-before-form order: a fast-path refactor that read the cheap shape
  // first would tell a learner with the wrong value "that value is right —
  // now write it in expanded form", the exact bug the form check was built
  // not to have. (The cases above all pair a wrong form with a RIGHT value,
  // so they cannot see the ordering.)
  ['w^2+12w+30', 'w^2+12w+35', 'expanded', 'incorrect'],
  ['-35y^{10}', '-35y^{11}', 'single-term', 'incorrect'],
  ['(w+5)(w+8)', 'w^2+12w+35', 'expanded', 'incorrect'],
  ['\\frac{6}{9}', '\\frac{3}{4}', 'lowest-terms', 'incorrect'],
  ['\\frac{34}{36}', '\\frac{17}{18}', 'single-fraction', 'form'],
  ['\\frac{34}{40}', '\\frac{17}{18}', 'single-fraction', 'incorrect'],
  ['\\sqrt{50}', '\\sqrt{2}', 'simplified-radical', 'incorrect'],
  // simplified-radical — read entirely off the LaTeX, because the engine
  // evaluates radical arithmetic and hands back the answer itself.
  ['\\sqrt{2}', '\\sqrt{2}', 'simplified-radical', 'correct'],
  ['\\sqrt{32}-\\sqrt{18}', '\\sqrt{2}', 'simplified-radical', 'form'],
  ['-\\sqrt{2}', '-\\sqrt{2}', 'simplified-radical', 'correct'],
  ['8\\sqrt{2}-9\\sqrt{2}', '-\\sqrt{2}', 'simplified-radical', 'form'],
  ['8x', '8x', 'simplified-radical', 'correct'],
  ['\\sqrt{64x^2}', '8x', 'simplified-radical', 'form'],
  // nested braces in the radicand must still be read — a radical that never
  // matches is a radical never checked
  // An odd root, deliberately: the engine will not equate `\sqrt[4]{u^{12}}`
  // with `u^3` at all (that is $\lvert u\rvert^3$ without a non-negativity
  // assumption), so an even root would be `incorrect` rather than `form` and
  // would test nothing about the shape.
  ['v^5', 'v^5', 'simplified-radical', 'correct'],
  ['\\sqrt[3]{v^{15}}', 'v^5', 'simplified-radical', 'form'],
  ['3p^2\\sqrt[3]{2p}', '3p^2\\sqrt[3]{2p}', 'simplified-radical', 'correct'],
  // rationalizing: a radical under the bar is not finished
  ['\\frac{\\sqrt{3}}{3}', '\\frac{\\sqrt{3}}{3}', 'simplified-radical', 'correct'],
  ['\\frac{1}{\\sqrt{3}}', '\\frac{\\sqrt{3}}{3}', 'simplified-radical', 'form'],
  // An irreducible SUM under the radical has no factor to pull out — the
  // perfect-power tests must not read its leading term and reject a correct
  // Pythagorean-style answer forever.
  ['\\sqrt{4+x}', '\\sqrt{4+x}', 'simplified-radical', 'correct'],
  ['\\sqrt{x^2+y^2}', '\\sqrt{x^2+y^2}', 'simplified-radical', 'correct'],
  // TeX's single-token argument again: hand-typed `\sqrt2` carries no braces,
  // and an unchecked radical must not become an unexamined one.
  ['\\sqrt2', '\\sqrt{2}', 'simplified-radical', 'correct'],
  ['8\\sqrt2-9\\sqrt2', '-\\sqrt{2}', 'simplified-radical', 'form'],
  // The non-termination guard (see equivalent()'s banner): the engine's
  // `isEqual` never returns on a quotient whose denominator mixes a variable
  // radicand with a numeric one — the shape every "rationalize a two-term
  // denominator" prompt prints, pasted by retyping the prompt. Before the
  // guard, each of the next five gradings froze the page; a run of this suite
  // that regresses the guard hangs here rather than failing politely.
  ['\\frac{\\sqrt{2}}{\\sqrt{x}-\\sqrt{3}}', '\\frac{\\sqrt{2}(\\sqrt{x}+\\sqrt{3})}{x-3}', 'simplified-radical', 'form'],
  ['\\frac{\\sqrt{5}}{\\sqrt{x}+\\sqrt{2}}', '\\frac{\\sqrt{5}(\\sqrt{x}-\\sqrt{2})}{x-2}', 'simplified-radical', 'form'],
  ['\\frac{\\sqrt{10}}{\\sqrt{y}-\\sqrt{3}}', '\\frac{\\sqrt{10}(\\sqrt{y}+\\sqrt{3})}{y-3}', 'simplified-radical', 'form'],
  // …and it hangs against ANY comparand once one side has the shape, so a
  // wrong answer must come back `incorrect`, not freeze.
  ['\\frac{\\sqrt{2}}{\\sqrt{x}-\\sqrt{3}}', 'x', 'simplified-radical', 'incorrect'],
  ['\\frac{\\sqrt{7}}{\\sqrt{x}-\\sqrt{3}}', '\\frac{\\sqrt{2}(\\sqrt{x}+\\sqrt{3})}{x-3}', 'simplified-radical', 'incorrect'],
  // The both-terms-radical prompts share the guarded shape without hanging;
  // numeric sampling upgrades their pasted prompt from a silent false
  // `incorrect` to the `form` message the answerForm was built to produce.
  ['\\frac{\\sqrt{p}+\\sqrt{2}}{\\sqrt{p}-\\sqrt{2}}', '\\frac{(\\sqrt{p}+\\sqrt{2})^2}{p-2}', 'simplified-radical', 'form'],
  ['\\frac{\\sqrt{12r^3}}{\\sqrt{6r}}', 'r\\sqrt{2}', 'simplified-radical', 'form'],
  // The guarded path must not touch what already worked: a correct answer
  // with its radicals in the NUMERATOR takes the unguarded ladder as before.
  // (Its value is still right; since the Elementary Algebra 8–9 re-review the
  // uncombined `\sqrt{10}\sqrt{y}` below the bar is `form` — the Product
  // Property left unapplied — and the combined `\sqrt{10y}` is the correct
  // writing.)
  ['\\frac{\\sqrt{10}\\sqrt{y}+\\sqrt{30}}{y-3}', '\\frac{\\sqrt{10}(\\sqrt{y}+\\sqrt{3})}{y-3}', 'simplified-radical', 'form'],
  ['\\frac{\\sqrt{10y}+\\sqrt{30}}{y-3}', '\\frac{\\sqrt{10}(\\sqrt{y}+\\sqrt{3})}{y-3}', 'simplified-radical', 'correct'],
  ['\\frac{\\sqrt{2}(\\sqrt{x}+3)}{x-3}', '\\frac{\\sqrt{2}(\\sqrt{x}+\\sqrt{3})}{x-3}', 'simplified-radical', 'incorrect'],
  // Sampling also decides where the engine merely false-negatived, so a
  // pasted higher-roots prompt is now recognized as value-equal — `form`,
  // not a silent (and wrong) `incorrect`. That recognition is what forces
  // the answerForm onto every radical re-expression exercise.
  ['\\sqrt[3]{32y^5} - \\sqrt[3]{-108y^8}', '2y\\sqrt[3]{4y^2} + 3y^2\\sqrt[3]{4y^2}', 'simplified-radical', 'form'],
  // …which in turn needs the like-radicals key to match the source's own
  // convention: same index and radicand stay SEPARATE terms when their
  // coefficients are unlike (`2y` vs `3y^2` — the worked answers keep them),
  // and still combine when the coefficients are like (`8` and `9`, tested
  // above). A different root index is never a repeat.
  ['2y\\sqrt[3]{4y^2} + 3y^2\\sqrt[3]{4y^2}', '2y\\sqrt[3]{4y^2} + 3y^2\\sqrt[3]{4y^2}', 'simplified-radical', 'correct'],
  ['3y^2\\sqrt[3]{4y^2} + 2y\\sqrt[3]{4y^2}', '2y\\sqrt[3]{4y^2} + 3y^2\\sqrt[3]{4y^2}', 'simplified-radical', 'correct'],
  ['2y\\sqrt[3]{4y^2} + 3y\\sqrt[3]{4y^2}', '2y\\sqrt[3]{4y^2} + 3y^2\\sqrt[3]{4y^2}', 'simplified-radical', 'incorrect'],
  ['\\sqrt{2}+\\sqrt[3]{2}', '\\sqrt{2}+\\sqrt[3]{2}', 'simplified-radical', 'correct'],
  // no-like-terms / polynomial / distributed — the Simplify and Combine asks.
  // Every one of these prompts canonicalizes to its own answer, so each
  // predicate has to read something the engine has already folded away.
  ['10x^2+16x+17', '10x^2+16x+17', 'no-like-terms', 'correct'],
  ['3x^2+7x+9+7x^2+9x+8', '10x^2+16x+17', 'no-like-terms', 'form'],
  ['-3a+5b', '-3a+5b', 'no-like-terms', 'correct'],
  ['5a+7b-8a-2b', '-3a+5b', 'no-like-terms', 'form'],
  // Written-out numeral arithmetic is an unfinished step under a shape token.
  ['(-14)^2x^2', '196x^2', 'single-term', 'form'],
  ['6\\cdot x+6\\cdot8', '6x+48', 'expanded', 'form'],
  ['6\\cdot x+48', '6x+48', 'expanded', 'correct'],
  // Square brackets typed as grouping grade like parentheses (they read as a
  // list before, so a retyped expression was 'incorrect' or 'invalid').
  ['[9+(-16)]+4', '-3', 'decimal', 'form'],
  ['9-2[3-8(-2)]', '-29', 'decimal', 'form'],
  ['[9+(-16)]+5', '-3', 'decimal', 'incorrect'],
  // A numeral fraction is a numeral on either side of the written product.
  ['\\frac{1}{4}\\cdot3q+\\frac{1}{4}\\cdot12', '\\frac{3}{4}q+3', 'expanded distributed', 'form'],
  ['\\frac{2}{5}\\cdot\\frac{5}{2}(20y+50)', '20y+50', 'expanded', 'form'],
  ['\\frac{3}{4}q+3', '\\frac{3}{4}q+3', 'expanded distributed', 'correct'],
  ['\\frac{1}{y^{7-2}}', '\\frac{1}{y^5}', 'single-fraction', 'form'],
  ['\\frac{3p+6p}{8}', '\\frac{9p}{8}', 'single-fraction', 'form'],
  ['\\frac{-7+8}{d}', '\\frac{1}{d}', 'single-fraction', 'form'],
  ['\\cos(80^\\circ)-\\cos(120^\\circ)', '\\cos(80^\\circ)-\\cos(120^\\circ)', 'expanded', 'correct'],
  // An ordered pair under `decimal` is a decimal in each coordinate.
  ['(-1,-6)', '(-1,-6)', 'decimal', 'correct'],
  ['(-1,2(-1)-4)', '(-1,-6)', 'decimal', 'form'],
  // A percent key under `percent`: the number without its sign is 'form'.
  ['4.5', '4.5\\%', 'percent', 'form'],
  ['4.5\\%', '4.5\\%', 'percent', 'correct'],
  ['45', '4.5\\%', 'percent', 'incorrect'],
  // Fourth isEqual hang class: a non-integer number times a symbolic quotient.
  ['\\frac{2}{5}\\cdot\\frac{9}{y}', '\\frac{18}{5y}', 'single-fraction', 'form'],
  ['0.4\\cdot\\frac{9}{y}', '\\frac{18}{5y}', 'single-fraction', 'form'],
  ['\\frac{2}{5}\\cdot\\frac{9}{y}', '\\frac{19}{5y}', 'single-fraction', 'incorrect'],
  // translation: the written equation, not any equation of equal truth.
  ['7+6=13', '7 + 6 = 13', 'translation', 'correct'],
  ['13=7+6', '7 + 6 = 13', 'translation', 'correct'],
  ['13=13', '7 + 6 = 13', 'translation', 'form'],
  ['10+3=13', '7 + 6 = 13', 'translation', 'form'],
  ['2\\cdot(y-4)=16', '2(y - 4) = 16', 'translation', 'correct'],
  ['y=12', '2(y - 4) = 16', 'translation', 'form'],
  ['\\frac{54}{6}=9', '54 \\div 6 = 9', 'translation', 'correct'],
  ['\\frac{60}{100}=\\frac{n}{105}', '\\frac{n}{105}=\\frac{60}{100}', 'translation', 'correct'],
  ['n=63', '\\frac{n}{105}=\\frac{60}{100}', 'translation', 'form'],
  ['\\frac{2.5}{8}=\\frac{n}{12}', '\\frac{2.50}{8}=\\frac{n}{12}', 'translation', 'correct'],
  ['\\frac{25}{8}=\\frac{n}{12}', '\\frac{2.50}{8}=\\frac{n}{12}', 'translation', 'incorrect'],
  // A one-letter label on a Solve answer is not part of the form: `x=13` is 13.
  ['x=13', '13', 'decimal', 'correct'],
  ['y = -4', '-4', 'decimal', 'correct'],
  ['x=7+6', '13', 'decimal', 'form'],
  ['x=\\frac{3}{4}', '\\frac{3}{4}', 'fraction', 'correct'],
  // …and a trailing one, the way the book's worked examples end ("−3 = y").
  ['-7=p', '-7', 'decimal', 'correct'],
  ['6+7=x', '13', 'decimal', 'form'],
  ['-\\frac{6}{8}=x', '-\\frac{3}{4}', 'fraction lowest-terms', 'form'],
  // Two written constants: the engine folds them to the key before parsing.
  ['16x+9+8', '16x+17', 'no-like-terms', 'form'],
  ['22a+7-2-4', '22a+1', 'no-like-terms', 'form'],
  ['16x+17', '16x+17', 'no-like-terms', 'correct'],
  ['\\frac{1}{2}x+\\frac{3}{4}', '\\frac{1}{2}x+\\frac{3}{4}', 'no-like-terms', 'correct'],
  // An imaginary term is not a like term of a plain number.
  ['2-5i', '2-5i', 'no-like-terms', 'correct'],
  // "with a positive exponent" on a numeral power (Intermediate Algebra 5.2,
  // October 3, 2026): `single-power` alone passes the negative exponent.
  ['\\frac{1}{12^{15}}', '\\frac{1}{12^{15}}', 'single-power positive-exponents', 'correct'],
  ['12^{-15}', '\\frac{1}{12^{15}}', 'single-power positive-exponents', 'form'],
  ['12^{-15}', '\\frac{1}{12^{15}}', 'single-power', 'correct'],
  // A remainder still improper is an unfinished long division (Intermediate
  // Algebra 5.4, October 3, 2026).
  ['x^3-3x^2+2x+1+\\frac{3}{x+3}', 'x^3-3x^2+2x+1+\\frac{3}{x+3}', 'expanded no-like-terms', 'correct'],
  ['x^3-3x^2+2x+\\frac{x+6}{x+3}', 'x^3-3x^2+2x+1+\\frac{3}{x+3}', 'expanded no-like-terms', 'form'],
  ['p+3-\\frac{8}{p+8}', 'p+3-\\frac{8}{p+8}', 'expanded no-like-terms', 'correct'],
  ['p+3+\\frac{-8}{p+8}', 'p+3-\\frac{8}{p+8}', 'expanded no-like-terms', 'correct'],
  ['p+\\frac{3p+16}{p+8}', 'p+3-\\frac{8}{p+8}', 'expanded no-like-terms', 'form'],
  ['n+3', 'n+3', 'polynomial', 'correct'],
  ['\\tfrac{n^2}{n-4} - \\tfrac{n+12}{n-4}', 'n+3', 'polynomial', 'form'],
  ['3-3x', '3-3x', 'distributed', 'correct'],
  ['9 - 3(x + 2)', '3-3x', 'distributed', 'form'],
  ['y+40', 'y+40', 'distributed', 'correct'],
  ['(y + 12) + 28', 'y+40', 'distributed', 'form'],   // engine folds it; parens remain
  ['31s', '31s', 'single-term', 'correct'],
  ['92 + 31s - 92', '31s', 'single-term', 'form'],    // a written sum is not one term
  ['7x^2', '7x^2', 'single-term', 'correct'],
  ['7x^2 y^0', '7x^2', 'single-term', 'form'],        // a ^0 factor is a written 1
  ['b^{35}', 'b^{35}', 'single-power', 'correct'],
  ['(b^7)^5', 'b^{35}', 'single-power', 'form'],      // variable base
  // `expanded` still permits a remainder term; `polynomial` and `distributed`
  // do not. Asserted so the three are not collapsed into one by a later edit.
  ['x+5+\\frac{3}{x-2}', 'x+5+\\frac{3}{x-2}', 'expanded', 'correct'],
  ['x+5+\\frac{3}{x-2}', 'x+5+\\frac{3}{x-2}', 'polynomial', 'form'],
  // single-power — "Simplify: $(3^8)^2$. Write the answer as a power of 3."
  // `lowest-terms` also rejects the printed nested power, but its feedback
  // would name a reduction step the exercise never asks for.
  ['3^{16}', '3^{16}', 'single-power', 'correct'],
  ['(3^8)^2', '3^{16}', 'single-power', 'form'],
  ['7^{14}', '7^{14}', 'single-power', 'correct'],
  ['7^6\\cdot7^8', '7^{14}', 'single-power', 'form'],
  ['6^9', '6^9', 'single-power', 'correct'],
  ['6^{14}/6^5', '6^9', 'single-power', 'form'],
  ['5^6', '5^6', 'single-power', 'correct'],
  ['5\\cdot5^5', '5^6', 'single-power', 'form'],
  // a wrong value stays wrong
  ['3^{15}', '3^{16}', 'single-power', 'incorrect'],
  // factored — the first SYMBOLIC form. `(x+2)(x+4)` and `x^2+6x+8` are the
  // same value, so only the shape can separate a factorization from the
  // polynomial the prompt printed.
  ['(x+2)(x+4)', '(x+2)(x+4)', 'factored', 'correct'],
  ['(x+4)(x+2)', '(x+2)(x+4)', 'factored', 'correct'],
  ['x^2+6x+8', '(x+2)(x+4)', 'factored', 'form'],
  ['6(a+4)', '6(a+4)', 'factored', 'correct'],
  ['6a+24', '6(a+4)', 'factored', 'form'],
  // a monomial GCF, a leading unary minus, and a trinomial second factor
  ['-6x(x+5)', '-6x(x+5)', 'factored', 'correct'],
  ['-6x^2-30x', '-6x(x+5)', 'factored', 'form'],
  ['3y^2(3x+2x^2+7y)', '3y^2(3x+2x^2+7y)', 'factored', 'correct'],
  ['(x+5)(x^2-5x+25)', '(x+5)(x^2-5x+25)', 'factored', 'correct'],
  ['x^3+125', '(x+5)(x^2-5x+25)', 'factored', 'form'],
  // a perfect square is two copies of one factor, so `^2` satisfies the
  // two-factor minimum
  ['(4y+3)^2', '(4y+3)^2', 'factored', 'correct'],
  ['16y^2+24y+9', '(4y+3)^2', 'factored', 'form'],
  ['(2z-1)(2z+1)(4z^2+1)', '(2z-1)(2z+1)(4z^2+1)', 'factored', 'correct'],
  // shapes a learner (or MathLive) really emits
  ['\\left(x+2\\right)\\left(x+4\\right)', '(x+2)(x+4)', 'factored', 'correct'],
  ['(x+2)\\cdot(x+4)', '(x+2)(x+4)', 'factored', 'correct'],
  ['3u{(5u - v)}^2', '3u(5u-v)^2', 'factored', 'correct'],
  // Multiplying by something equal to 1 is not factoring. Most of these never
  // reach the predicate — the engine folds them back to a plain sum — but a
  // literal unit factor does survive the parse, so it is skipped rather than
  // counted.
  ['1(x^2+6x+8)', '(x+2)(x+4)', 'factored', 'form'],
  ['(x^2+6x+8)\\cdot1', '(x+2)(x+4)', 'factored', 'form'],
  ['\\frac{x}{x}(x^2+6x+8)', '(x+2)(x+4)', 'factored', 'form'],
  ['-(x^2+6x+8)', '-(x+2)(x+4)', 'factored', 'form'],
  // a wrong value is wrong, not a form complaint
  ['(x+2)(x+5)', '(x+2)(x+4)', 'factored', 'incorrect'],
  ['(x+1)(x+8)', '(x+2)(x+4)', 'factored', 'incorrect'],
  // `factored` is a shape check, so a half-finished factorization of a
  // "Factor completely" ask passed it (Elementary Algebra 7, September 27,
  // 2026) — kept that way for the GCF-only asks …
  ['(2x+4)(x+2)', '2(x+2)^2', 'factored', 'correct'],
  ['2(x^2+4x+4)', '2(x+2)^2', 'factored', 'correct'],
  // … while factored-completely also demands every polynomial factor be
  // primitive and the key's factor count (with multiplicity) be reached.
  ['2(x+2)^2', '2(x+2)^2', 'factored-completely', 'correct'],
  ['2(x+2)(x+2)', '2(x+2)^2', 'factored-completely', 'correct'],
  ['(x+2)^2\\cdot2', '2(x+2)^2', 'factored-completely', 'correct'],
  // a numeral carries the sign in front, not a factor (grader residuals,
  // October 13, 2026: was `correct`)
  ['2(-x-2)^2', '2(x+2)^2', 'factored-completely', 'form'],
  ['(2x+4)(x+2)', '2(x+2)^2', 'factored-completely', 'form'],
  ['(x+2)(2x+4)', '2(x+2)^2', 'factored-completely', 'form'],
  ['2(x^2+4x+4)', '2(x+2)^2', 'factored-completely', 'form'],
  ['2x^2+8x+8', '2(x+2)^2', 'factored-completely', 'form'],
  ['2(x+3)^2', '2(x+2)^2', 'factored-completely', 'incorrect'],
  // a factor with a fraction (or decimal) coefficient hides integer content:
  // `4(\frac12x+1)` is `2x+4`, so the 2 in it was never factored out
  ['4(\\frac12x+1)(x+2)', '2(x+2)^2', 'factored-completely', 'form'],
  ['(0.5x+1)(4x+8)', '2(x+2)^2', 'factored-completely', 'form'],
  // constants inside a factor are evaluated, not waved through
  ['(2x+\\sqrt{16})(x+2)', '2(x+2)^2', 'factored-completely', 'form'],
  // constants are free: the content may be split or signed
  ['4(m+1)(m-2)', '4(m+1)(m-2)', 'factored-completely', 'correct'],
  ['2\\cdot2(m+1)(m-2)', '4(m+1)(m-2)', 'factored-completely', 'correct'],
  ['-4(-m-1)(m-2)', '4(m+1)(m-2)', 'factored-completely', 'form'], // sign in a factor beside a numeral (October 13, 2026)
  ['(2m+2)(2m-4)', '4(m+1)(m-2)', 'factored-completely', 'form'],
  ['2(m+1)(2m-4)', '4(m+1)(m-2)', 'factored-completely', 'form'],
  // sign-flipped factors, a leading −1, any order
  ['-(2-x)(x+3)', '(x-2)(x+3)', 'factored-completely', 'correct'],
  ['(2-x)(x+3)', '-(x-2)(x+3)', 'factored-completely', 'correct'],
  ['-1(x-2)(x+3)', '-(x-2)(x+3)', 'factored-completely', 'correct'],
  ['(x+3)(x-2)', '(x-2)(x+3)', 'factored-completely', 'correct'],
  ['-(x^2+x-6)', '-(x-2)(x+3)', 'factored-completely', 'form'],
  // a repeated variable counts like its power
  ['x\\cdot x(x+1)', 'x^2(x+1)', 'factored-completely', 'correct'],
  ['x^2(x+1)', 'x^2(x+1)', 'factored-completely', 'correct'],
  ['x(x^2+x)', 'x^2(x+1)', 'factored-completely', 'form'],
  // a sum or difference of cubes is complete at binomial × trinomial
  ['(x-2)(x^2+2x+4)', '(x-2)(x^2+2x+4)', 'factored-completely', 'correct'],
  ['(x^2+2x+4)(x-2)', '(x-2)(x^2+2x+4)', 'factored-completely', 'correct'],
  // a nested difference of squares must be split all the way
  ['(x^2+4)(x+2)(x-2)', '(x^2+4)(x+2)(x-2)', 'factored-completely', 'correct'],
  ['(x-2)(x+2)(x^2+4)', '(x^2+4)(x+2)(x-2)', 'factored-completely', 'correct'],
  ['(x^2+4)(x^2-4)', '(x^2+4)(x+2)(x-2)', 'factored-completely', 'form'],
  // a sum left unsimplified inside a factor is unfinished writing, under
  // `factored` and so every factoring token (Intermediate Algebra 6.2–6.4,
  // October 3, 2026): the substitution left in place, a cube pattern's
  // factors unsquared, a binomial's terms uncombined
  ['(x-5+2)(x-5+4)', '(x-3)(x-1)', 'factored-completely', 'form'],
  ['(3x+1-3)^2', '(3x-2)^2', 'factored-completely', 'form'],
  ['(x+3)(x^2-3x+3^2)', '(x+3)(x^2-3x+9)', 'factored-completely', 'form'],
  ['(2x-3y)((2x)^2+2x\\cdot3y+(3y)^2)', '(2x-3y)(4x^2+6xy+9y^2)', 'factored-completely', 'form'],
  ['(y+1-3y)((y+1)^2+3y(y+1)+9y^2)', '(1-2y)(13y^2+5y+1)', 'factored-completely', 'form'],
  ['(x-5+2)(x-5+4)', '(x-3)(x-1)', 'factored', 'form'],
  ['(1-2y)(13y^2+5y+1)', '(1-2y)(13y^2+5y+1)', 'factored-completely', 'correct'],
  ['(x+\\frac12)^2', '(x+\\frac12)^2', 'factored', 'correct'],
  ['(3y)^2(x+1)', '9y^2(x+1)', 'factored', 'correct'],
  // gcf-factored: the whole GCF out, with the key's sign (6.1)
  ['2ab(4a^2+ab-3b^2)', '2ab(4a^2+ab-3b^2)', 'factored gcf-factored', 'correct'],
  ['2ab(ab+4a^2-3b^2)', '2ab(4a^2+ab-3b^2)', 'factored gcf-factored', 'correct'],
  ['2(4a^3b+a^2b^2-3ab^3)', '2ab(4a^2+ab-3b^2)', 'factored', 'correct'],
  ['2(4a^3b+a^2b^2-3ab^3)', '2ab(4a^2+ab-3b^2)', 'factored gcf-factored', 'form'],
  ['ab(8a^2+2ab-6b^2)', '2ab(4a^2+ab-3b^2)', 'factored gcf-factored', 'form'],
  ['-7a(a^2-3a+2)', '-7a(a^2-3a+2)', 'factored gcf-factored', 'correct'],
  ['-7(a^3-3a^2+2a)', '-7a(a^2-3a+2)', 'factored gcf-factored', 'form'],
  ['7a(-a^2+3a-2)', '-7a(a^2-3a+2)', 'factored gcf-factored', 'form'],
  ['-7a(a-1)(a-2)', '-7a(a^2-3a+2)', 'factored gcf-factored', 'correct'],
  ['-4b(b^2-4b+2)', '-4b(b^2-4b+2)', 'factored-completely gcf-factored', 'correct'],
  ['4b(-b^2+4b-2)', '-4b(b^2-4b+2)', 'factored-completely', 'form'], // sign in a factor beside a numeral (October 13, 2026)
  ['4b(-b^2+4b-2)', '-4b(b^2-4b+2)', 'factored-completely gcf-factored', 'form'],
  ['-(4b)(b^2-4b+2)', '-4b(b^2-4b+2)', 'factored-completely gcf-factored', 'correct'],
  ['3(x+2)', '3(x+2)', 'factored gcf-factored', 'correct'],
  ['-3(-x-2)', '3(x+2)', 'factored gcf-factored', 'form'],
  // a cancelling pair cannot buy the missing factor count
  ['(x^2+4)(x^2-4)x\\cdot x^{-1}', '(x^2+4)(x+2)(x-2)', 'factored-completely', 'form'],
  ['(x^2+4)(x^2-4)(x+1)(x+1)^{-1}', '(x^2+4)(x+2)(x-2)', 'factored-completely', 'form'],
  ['(x^2+4)(x^2-4)|x|\\frac{1}{|x|}', '(x^2+4)(x+2)(x-2)', 'factored-completely', 'form'],
  ['(x^2+4)(x^2-4)x^0', '(x^2+4)(x+2)(x-2)', 'factored-completely', 'form'],
  // multivariate: a variable common to every term of a factor is unfinished
  ['(3a-2b)(a+5b)', '(3a-2b)(a+5b)', 'factored-completely', 'correct'],
  ['(a+5b)(3a-2b)', '(3a-2b)(a+5b)', 'factored-completely', 'correct'],
  ['xy(x+y)', 'xy(x+y)', 'factored-completely', 'correct'],
  ['x(xy+y^2)', 'xy(x+y)', 'factored-completely', 'form'],
  ['y(x^2+xy)', 'xy(x+y)', 'factored-completely', 'form'],
  ['3u{(5u - v)}^2', '3u(5u-v)^2', 'factored-completely', 'correct'],
  // the GCF step alone is not complete when the key goes further
  ['-7a(a^2-3a+2)', '-7a(a-1)(a-2)', 'factored-completely', 'form'],
  ['-7a(a-1)(a-2)', '-7a(a-1)(a-2)', 'factored-completely', 'correct'],
  // a key the reader cannot take as an integer-coefficient product grades
  // on value and shape alone
  ['(x-\\sqrt2)(x+\\sqrt2)', '(x-\\sqrt2)(x+\\sqrt2)', 'factored-completely', 'correct'],
  ['(x+\\sqrt2)(x-\\sqrt2)', '(x-\\sqrt2)(x+\\sqrt2)', 'factored-completely', 'correct'],
  ['\\frac12(x+2)(x+2)', '(\\frac12x+1)(x+2)', 'factored-completely', 'correct'],
  ['x^2-2', '(x-\\sqrt2)(x+\\sqrt2)', 'factored-completely', 'form'],
  // the printed polynomial still fails the shape half
  ['x^2+6x+8', '(x+2)(x+4)', 'factored-completely', 'form'],
  ['1(x^2+6x+8)', '(x+2)(x+4)', 'factored-completely', 'form'],
  // vertex-form — the §6 "standard form" class, parabola half. Completing the
  // square changes the shape, not the value, so the printed general form
  // grades equal to the answer and only the squared-binomial test separates
  // them. A written `y=`/`x=`/`f(x)=` label is stripped off the LaTeX.
  ['2(x+1)^2+3', '2(x+1)^2+3', 'vertex-form', 'correct'],
  ['y=2x^2+4x+5', '2(x+1)^2+3', 'vertex-form', 'form'],
  ['2x^2+4x+5', '2(x+1)^2+3', 'vertex-form', 'form'],
  ['y=2(x-1)^2-4', 'y=2(x-1)^2-4', 'vertex-form', 'correct'],
  ['y=2x^2-4x-2', 'y=2(x-1)^2-4', 'vertex-form', 'form'],
  // the horizontal orientation is the same shape in the other variable
  ['3(y+1)^2+4', '3(y+1)^2+4', 'vertex-form', 'correct'],
  ['x=3y^2+6y+7', '3(y+1)^2+4', 'vertex-form', 'form'],
  // k may be zero, and the coefficient may be a fraction
  ['-(x-4)^2', '-(x-4)^2', 'vertex-form', 'correct'],
  ['-x^2+8x-16', '-(x-4)^2', 'vertex-form', 'form'],
  // solved:<variable> — the solve-a-formula class. Equation-equivalence
  // grading accepts the printed formula retyped back (it is the same
  // condition), so the isolation is the form; the variable is named because
  // a formula can arrive already solved for the OTHER side ($x=5y-10$).
  ['y=11-7x', 'y=11-7x', 'solved:y', 'correct'],
  ['7x+y=11', 'y=11-7x', 'solved:y', 'form'], // the prompt retyped back
  ['11-7x=y', 'y=11-7x', 'solved:y', 'correct'], // isolated on the right is isolated
  ['y=\\frac{10-3x}{4}', 'y=(10-3x)/4', 'solved:y', 'correct'],
  ['3x+y=10', 'y=(10-3x)/4', 'solved:y', 'incorrect'], // wrong value stays wrong, not 'form'
  ['x=5y-10', 'y=\\frac{x+10}{5}', 'solved:y', 'form'], // solved for x is not solved for y
  ['t=\\frac{d}{r}', 't=\\frac{d}{r}', 'solved:t', 'correct'],
  // the same relation with the denominator cleared (Elementary Algebra 8.9) —
  // value-equal, so the retyped formula is refused by the shape, not the value
  ['d=rt', 't=\\frac{d}{r}', 'solved:t', 'form'],
  // solved:<v> composed with other tokens: they read the side v equals, so
  // the key passes and an unfinished right side does not (Intermediate
  // Algebra 7.4, October 3, 2026); an equation form still reads the whole.
  ['a=\\frac{b}{bc-1}', 'a=\\frac{b}{bc-1}', 'solved:a single-fraction reduced-fraction', 'correct'],
  ['\\frac{-b}{1-bc}=a', 'a=\\frac{b}{bc-1}', 'solved:a single-fraction reduced-fraction', 'correct'],
  ['a=\\frac{2b}{2bc-2}', 'a=\\frac{b}{bc-1}', 'solved:a single-fraction reduced-fraction', 'form'],
  ['a=\\frac{1}{c-\\frac{1}{b}}', 'a=\\frac{b}{bc-1}', 'solved:a single-fraction reduced-fraction', 'form'],
  ['\\frac{1}{a}+\\frac{1}{b}=c', 'a=\\frac{b}{bc-1}', 'solved:a single-fraction reduced-fraction', 'form'],
  ['w=2v+6+1', 'w=2v+7', 'solved:w expanded distributed no-like-terms', 'form'],
  ['w=2(v+3)+1', 'w=2v+7', 'solved:w expanded distributed no-like-terms', 'form'],
  ['w=7+2v', 'w=2v+7', 'solved:w expanded distributed no-like-terms', 'correct'],
  ['c=4.8t', 'c=4.8t', 'solved:c slope-intercept-form', 'correct'],
  ['c=\\frac{312}{65}t', 'c=4.8t', 'solved:c slope-intercept-form', 'form'],
  ['-\\frac{1}{20}(x-20)^2+20', '-\\frac{1}{20}(x-20)^2+20', 'vertex-form', 'correct'],
  // a half-completed square is not vertex form, and neither is the expansion
  // of a vertex-from-a-point answer
  ['2(x^2+2x)+5', '2(x+1)^2+3', 'vertex-form', 'form'],
  ['x^2-6x+5', '(x-3)^2-4', 'vertex-form', 'form'],
  ['3(x-1)^2+1', '3(x-1)^2+2', 'vertex-form', 'incorrect'],
  // conic-standard-form — the ellipse/hyperbola half: coefficient-1 squared
  // terms over integers, against exactly 1. The general-form retype fails on
  // its right side; a numerator keeping its coefficient fails because that
  // division was the ask; a slash-written fraction still counts as one.
  ['\\frac{x^2}{16}+\\frac{y^2}{9}=1', '\\frac{x^2}{16}+\\frac{y^2}{9}=1', 'conic-standard-form', 'correct'],
  ['9x^2+16y^2=144', '\\frac{x^2}{16}+\\frac{y^2}{9}=1', 'conic-standard-form', 'form'],
  ['\\frac{9x^2}{144}+\\frac{16y^2}{144}=1', '\\frac{x^2}{16}+\\frac{y^2}{9}=1', 'conic-standard-form', 'form'],
  ['x^2/16+y^2/9=1', '\\frac{x^2}{16}+\\frac{y^2}{9}=1', 'conic-standard-form', 'correct'],
  ['1=\\frac{x^2}{16}+\\frac{y^2}{9}', '\\frac{x^2}{16}+\\frac{y^2}{9}=1', 'conic-standard-form', 'correct'],
  ['\\frac{(x+1)^2}{6}+\\frac{(y-4)^2}{9}=1', '\\frac{(x+1)^2}{6}+\\frac{(y-4)^2}{9}=1', 'conic-standard-form', 'correct'],
  ['6x^2+4y^2+12x-32y+34=0', '\\frac{(x+1)^2}{6}+\\frac{(y-4)^2}{9}=1', 'conic-standard-form', 'form'],
  ['4y^2-25x^2=100', '\\frac{y^2}{25}-\\frac{x^2}{4}=1', 'conic-standard-form', 'form'],
  // circle-standard-form — two coefficient-1 squared terms against r^2; the
  // general form fails on its linear terms and its zero right side
  ['(x+5)^2+(y+3)^2=4', '(x+5)^2+(y+3)^2=4', 'circle-standard-form', 'correct'],
  ['x^2+y^2+10x+6y+30=0', '(x+5)^2+(y+3)^2=4', 'circle-standard-form', 'form'],
  ['x^2+y^2=121', 'x^2+y^2=121', 'circle-standard-form', 'correct'],
  // a bare squared term is the fraction over an unwritten 1 — the source's
  // own spelling of an a=1 hyperbola — while the general form still fails on
  // its coefficient or its right side
  ['(y-1)^2-\\frac{x^2}{4}=1', '(y-1)^2-\\frac{x^2}{4}=1', 'conic-standard-form', 'correct'],
  ['4(y-1)^2-x^2=4', '(y-1)^2-\\frac{x^2}{4}=1', 'conic-standard-form', 'form'],
  ['x^2+4y^2=1', 'x^2+4y^2=1', 'conic-standard-form', 'form'],
  // the negative term written first is the same standard form (a leading
  // sign stays attached to the first split term and must be ignored)
  ['-\\frac{x^2}{16}+\\frac{y^2}{4}=1', '\\frac{y^2}{4}-\\frac{x^2}{16}=1', 'conic-standard-form', 'correct'],
  ['-\\frac{x^2}{16}+\\frac{y^2}{9}=1', '\\frac{y^2}{4}-\\frac{x^2}{16}=1', 'conic-standard-form', 'incorrect'],
  // primed variables (Precalculus §10.4's rotated axes) fold onto one symbol
  // in every spelling MathLive or a key can write, and still grade the shape
  ["\\frac{x'^2}{4}+\\frac{y'^2}{9}=1", "\\frac{x'^2}{4}+\\frac{y'^2}{9}=1", 'conic-standard-form', 'correct'],
  ['\\frac{x^{\\prime2}}{4}+\\frac{y^{\\prime2}}{9}=1', "\\frac{x'^2}{4}+\\frac{y'^2}{9}=1", 'conic-standard-form', 'correct'],
  ['\\frac{x^{\\prime2}}{9}+\\frac{y^{\\prime2}}{4}=1', "\\frac{x'^2}{4}+\\frac{y'^2}{9}=1", 'conic-standard-form', 'incorrect'],
  ["9x'^2+4y'^2=36", "\\frac{x'^2}{4}+\\frac{y'^2}{9}=1", 'conic-standard-form', 'form'],
  ['x^2+2xy+y^2=4', "\\frac{x'^2}{4}+\\frac{y'^2}{9}=1", 'conic-standard-form', 'incorrect'],
  // parabola-standard-form — the conic chapter's (x-h)^2 = 4p(y-k): one side a
  // bare squared unit, the other one multiple of the other variable or its
  // shifted binomial. The general form, the function reading x = y^2/8, the
  // half-completed square, and the distributed right side all fail
  ['y^2=8x', 'y^2=8x', 'parabola-standard-form', 'correct'],
  ['x=\\frac{y^2}{8}', 'y^2=8x', 'parabola-standard-form', 'form'],
  ['x^2=-6y', 'x^2=-6y', 'parabola-standard-form', 'correct'],
  ['y^2=x', 'y^2=x', 'parabola-standard-form', 'correct'],
  ['(x-2)^2=-8(y+1)', '(x-2)^2=-8(y+1)', 'parabola-standard-form', 'correct'],
  ['-8(y+1)=(x-2)^2', '(x-2)^2=-8(y+1)', 'parabola-standard-form', 'correct'],
  ['\\left(x-2\\right)^2=-8\\left(y+1\\right)', '(x-2)^2=-8(y+1)', 'parabola-standard-form', 'correct'],
  ['{(x-2)}^2=-8(y+1)', '(x-2)^2=-8(y+1)', 'parabola-standard-form', 'correct'],
  ['x^2-4x+8y+12=0', '(x-2)^2=-8(y+1)', 'parabola-standard-form', 'form'],
  ['x^2=4x-8y-12', '(x-2)^2=-8(y+1)', 'parabola-standard-form', 'form'],
  // a fractional 4p written as a quotient over an integer, in either
  // spelling — `\frac{y-1}{2}` and the slash `(y-1)/2` are the same shape
  ['(x-2)^2=\\frac{y-1}{2}', '(x-2)^2=\\frac{1}{2}(y-1)', 'parabola-standard-form', 'correct'],
  ['(x-2)^2=(y-1)/2', '(x-2)^2=\\frac{1}{2}(y-1)', 'parabola-standard-form', 'correct'],
  ['(x-2)^2=y/2', '(x-2)^2=\\frac{1}{2}(y-1)', 'parabola-standard-form', 'incorrect'],
  ['(x-2)^2=(y-1)/(2)', '(x-2)^2=\\frac{1}{2}(y-1)', 'parabola-standard-form', 'form'],
  ['(x-2)^2=-8y-8', '(x-2)^2=-8(y+1)', 'parabola-standard-form', 'form'],
  ['(x-2)^2=\\frac{y+1}{2}', '(x-2)^2=\\frac{1}{2}(y+1)', 'parabola-standard-form', 'correct'],
  ['(x-2)^2=\\frac{1}{2}(y+1)', '(x-2)^2=\\frac{1}{2}(y+1)', 'parabola-standard-form', 'correct'],
  ['(y-3)^2=-12(x-1)', '(y-3)^2=-12(x-2)', 'parabola-standard-form', 'incorrect'],
  // an irrational 4p (focus at (√2, 0)) is still one coefficient
  ['y^2=4\\sqrt{2}x', 'y^2=4\\sqrt{2}x', 'parabola-standard-form', 'correct'],
  ['y^2=4\\sqrt2x', 'y^2=4\\sqrt{2}x', 'parabola-standard-form', 'correct'],
  ['(x+1)^2=-2\\sqrt{5}(y-3)', '(x+1)^2=-2\\sqrt{5}(y-3)', 'parabola-standard-form', 'correct'],
  ['x^2+2x-4\\sqrt{2}y+1=0', '(x+1)^2=4\\sqrt{2}y', 'parabola-standard-form', 'form'],
  // point-slope-form — the prompt prints nothing to retype, but the engine
  // grades the distributed and the scaled restatements equal to the authored
  // equation, so only the m(x-x_1) shape separates them
  ['y-5=2(x-1)', 'y-5=2(x-1)', 'point-slope-form', 'correct'],
  ['y-5=2x-2', 'y-5=2(x-1)', 'point-slope-form', 'form'],
  ['2y-10=4(x-1)', 'y-5=2(x-1)', 'point-slope-form', 'form'],
  ['2(x-1)=y-5', 'y-5=2(x-1)', 'point-slope-form', 'correct'],
  ['y-4=-\\frac{1}{2}(x+1)', 'y-4=-\\frac{1}{2}(x+1)', 'point-slope-form', 'correct'],
  ['y-4=-0.5(x+1)', 'y-4=-\\frac{1}{2}(x+1)', 'point-slope-form', 'correct'],
  ['y-4=-\\frac{x+1}{2}', 'y-4=-\\frac{1}{2}(x+1)', 'point-slope-form', 'correct'],
  // function notation reads as y before the form check sees it
  ['f(x)-4=-\\frac{1}{2}(x+1)', 'y-4=-\\frac{1}{2}(x+1)', 'point-slope-form', 'correct'],
  // a labelled equation keeps its equation reading for the form check: the
  // collapsed-origin point-slope answer written as f(x)=m(x-x_1) is correct,
  // not 'form' — the label reading (bare RHS) has no equation to show
  ['f\\left(x\\right)=5\\left(x-3\\right)', 'y=5(x-3)', 'point-slope-form', 'correct'],
  // the collapsed origin case is point-slope with both subtractions evaluated
  ['y=-3x', 'y-0=-3(x-0)', 'point-slope-form', 'correct'],
  ['y-0=-3(x-0)', 'y-0=-3(x-0)', 'point-slope-form', 'correct'],
  // a slope-intercept response is the same line, so equation-equivalence
  // grades its value correct and the ask's shape is what rejects it
  ['y=2x+3', 'y-5=2(x-1)', 'point-slope-form', 'form'],
  ['y-3=2(x-1)', 'y-5=2(x-1)', 'point-slope-form', 'incorrect'], // wrong point — a different line
  // slope-intercept-form — the undistributed and single-fraction restatements
  // grade equal to the authored answer, equation and bare-expression alike
  ['y=-2x-2', 'y=-2x-2', 'slope-intercept-form', 'correct'],
  ['y=-2(x+2)+2', 'y=-2x-2', 'slope-intercept-form', 'form'],
  // line-standard-form: the boundary kept as written (Elementary Algebra 4.7)
  ['y\\ge3-x', 'x+y\\geq3', 'line-standard-form', 'form'],
  ['x+y-3\\ge0', 'x+y\\geq3', 'line-standard-form', 'form'],
  ['x+y\\ge3', 'x+y\\geq3', 'line-standard-form', 'correct'],
  ['y=2x-3', '2x-y=3', 'line-standard-form', 'form'],
  ['y=\\frac{1}{2}x+1-5', 'y=\\frac{1}{2}x-4', 'slope-intercept-form', 'form'],
  ['-2x-2', 'y=-2x-2', 'slope-intercept-form', 'correct'],
  ['-\\frac{1}{3}(x-6)-4', '-\\frac{1}{3}x-2', 'slope-intercept-form', 'form'],
  ['\\frac{-x-6}{3}', '-\\frac{1}{3}x-2', 'slope-intercept-form', 'form'],
  ['\\frac{-x}{3}-2', '-\\frac{1}{3}x-2', 'slope-intercept-form', 'correct'],
  ['y=-\\frac{1}{3}x-2', '-\\frac{1}{3}x-2', 'slope-intercept-form', 'correct'],
  ['f(x)=-7x+3', 'y=-7x+3', 'slope-intercept-form', 'correct'],
  ["f'(x)=2x+3", '2x+3', 'polynomial', 'correct'], // a derivative label is stripped before the shape is read
  ['f\\left(x\\right)=-7x+3', 'y=-7x+3', 'slope-intercept-form', 'correct'],
  ['x', 'x', 'slope-intercept-form', 'correct'],
  // the stripped label reaches EVERY form predicate, not just the two that
  // strip their own — a labelled factored answer is factored
  ['f\\left(x\\right)=\\left(x+2\\right)\\left(x+4\\right)', '(x+2)(x+4)', 'factored', 'correct'],
  // exponential-form — two TRUE statements grade equal, so only the written
  // notation separates the conversion from the prompt retyped
  ['343=7^3', '343=7^3', 'exponential-form', 'correct'],
  // Once the closed-equation path compared sides instead of truth values, the
  // printed prompt stopped being the right VALUE in the wrong shape and became
  // simply a different statement — so it is refused before the form check.
  ['3=\\log_7 343', '343=7^3', 'exponential-form', 'incorrect'],
  // The token still separates a value-equal response that has NOT finished the
  // conversion — a logarithm left standing in an otherwise correct value.
  ['10^{\\log 100}', '100', 'exponential-form', 'form'],
  ['100', '100', 'exponential-form', 'correct'],
  // A conversion KEY is read for its base, exponent and number: the value
  // path compares sides by value, so a different true power, or the number
  // restated, matched `64=4^3` (Intermediate Algebra 10.3, October 3, 2026).
  ['4^3=64', '64=4^3', 'exponential-form', 'correct'],
  ['64=64', '64=4^3', 'exponential-form', 'form'],
  ['64=2^6', '64=4^3', 'exponential-form', 'form'],
  ['64=8^2', '64=4^3', 'exponential-form', 'form'],
  ['1000000=1000000', '10^6=1{,}000{,}000', 'exponential-form', 'form'],
  ['\\frac{1}{100}=100^{-1}', '\\frac{1}{100}=10^{-2}', 'exponential-form', 'form'],
  ['0.01=10^{-2}', '\\frac{1}{100}=10^{-2}', 'exponential-form', 'correct'],
  // An identity key: the equation path cannot compare `x^0=1` with `1=x^0`,
  // so a response that keeps the key's three numbers settles the value too.
  ['x^0=1', '1=x^0', 'exponential-form', 'correct'],
  ['1=y^0', '1=x^0', 'exponential-form', 'incorrect'],
  ['1=1', '1=x^0', 'exponential-form', 'incorrect'],
  ['b=a^c', 'a^c=b', 'exponential-form', 'correct'],
  // The other side must be the key's number, not the power written again:
  // `e^{-3}=e^{-3}` kept the key's base, exponent and value (Calculus
  // Volume 1 1.5). A second writing of the number still passes.
  ['e^{-3}=e^{-3}', 'e^{-3}=\\frac{1}{e^{3}}', 'exponential-form', 'form'],
  ['e^{-3}=\\left(e^{-3}\\right)', 'e^{-3}=\\frac{1}{e^{3}}', 'exponential-form', 'form'],
  ['e^{-3}=e^{-1-2}', 'e^{-3}=\\frac{1}{e^{3}}', 'exponential-form', 'form'],
  ['e^{-3}=\\frac{1}{e^{3}}', 'e^{-3}=\\frac{1}{e^{3}}', 'exponential-form', 'correct'],
  ['\\frac{1}{e^{3}}=e^{-3}', 'e^{-3}=\\frac{1}{e^{3}}', 'exponential-form', 'correct'],
  ['e^{-3}=1/e^3', 'e^{-3}=\\frac{1}{e^{3}}', 'exponential-form', 'correct'],
  ['e^{-3}=\\frac{1}{e^{2}}', 'e^{-3}=\\frac{1}{e^{3}}', 'exponential-form', 'incorrect'],
  ['10^{-2}=10^{-2}', '10^{-2}=\\frac{1}{100}', 'exponential-form', 'form'],
  ['7^0=7^0', '1=7^0', 'exponential-form', 'form'],
  ['x^0=x^0', '1=x^0', 'exponential-form', 'incorrect'],
  // A key whose number is the base itself: `e` is no power, so it is the number.
  ['e^1=e', 'e^1=e', 'exponential-form', 'correct'],
  ['e^1=e^1', 'e^1=e', 'exponential-form', 'form'],
  // logarithmic-form — the mirror: both sides of `\log_3 9=2` are the number
  // 2, so `2=2` and `\log_2 4=2` matched it in value.
  ['\\log_3 9=2', '\\log_3 9=2', 'logarithmic-form', 'correct'],
  ['2=\\log_3(9)', '\\log_3 9=2', 'logarithmic-form', 'correct'],
  ['2=2', '\\log_3 9=2', 'logarithmic-form', 'form'],
  ['\\log_2 4=2', '\\log_3 9=2', 'logarithmic-form', 'form'],
  ['\\log_9 81=2', '\\log_3 9=2', 'logarithmic-form', 'form'],
  ['3^2=9', '\\log_3 9=2', 'logarithmic-form', 'incorrect'],
  ['x=3', '\\log_{\\frac{1}{3}}\\frac{1}{27}=x', 'logarithmic-form', 'form'],
  ['x=\\log_{\\frac13}\\left(\\frac{1}{27}\\right)', '\\log_{\\frac{1}{3}}\\frac{1}{27}=x', 'logarithmic-form', 'correct'],
  ['\\log_{10}\\frac{1}{100}=-2', '\\log\\frac{1}{100}=-2', 'logarithmic-form', 'correct'], // base 10 written out
  ['\\log_e x=3', '\\ln x=3', 'logarithmic-form', 'correct'],
  ['\\ln 3=x', '\\ln x=3', 'logarithmic-form', 'incorrect'],
  ['x=\\frac{1}{5}', '\\log_{17}\\sqrt[5]{17}=x', 'logarithmic-form', 'form'],
  // base-e — "change this function to one having e as the base" answers the
  // SAME function, so the printed subject grades correct by construction and
  // only the written base can refuse it.
  ['3e^{(\\ln0.5)x}', '3e^{(\\ln0.5)x}', 'base-e', 'correct'],
  ['3(0.5)^x', '3e^{(\\ln0.5)x}', 'base-e', 'form'],
  ['x^2', 'x^2', 'base-e', 'correct'], // a numeric exponent is a power function, not an exponential
  // exponential-model — "find the exponential function through these points":
  // the half-worked base and coefficient are the key's value, so only the
  // writing refuses them (Precalculus chapter 4 re-review, October 4, 2026).
  ['6(5)^x', '6(5)^x', 'exponential-model', 'correct'],
  ['6\\cdot125^{x/3}', '6(5)^x', 'exponential-model', 'form'],
  ['200e^{-0.0231t}', '200e^{-0.0231t}', 'exponential-model', 'correct'],
  ['200(e^{-0.0231})^t', '200e^{-0.0231t}', 'exponential-model', 'form'],
  // natural-log — "a quotient of natural logarithms": the common-log
  // quotient is the same number (Precalculus 4.5, October 4, 2026)
  ['\\frac{\\ln(8)}{\\ln(0.5)}', '\\frac{\\ln(8)}{\\ln(0.5)}', 'natural-log', 'correct'],
  ['\\frac{\\log 8}{\\log 0.5}', '\\frac{\\ln(8)}{\\ln(0.5)}', 'natural-log', 'form'],
  // expanded-logarithms — every written log takes a single atom
  ['2+\\log_5 a+\\log_5 b', '2+\\log_5 a+\\log_5 b', 'expanded-logarithms', 'correct'],
  ['\\log_5 25ab', '2+\\log_5 a+\\log_5 b', 'expanded-logarithms', 'form'],
  ['\\frac{1}{4}(\\log_2 5+3\\log_2 x-4-2\\log_2 y-7\\log_2 z)',
    '\\frac{1}{4}(\\log_2 5+3\\log_2 x-4-2\\log_2 y-7\\log_2 z)', 'expanded-logarithms', 'correct'],
  ['\\log_2\\sqrt[4]{\\tfrac{5x^3}{16y^2z^7}}',
    '\\frac{1}{4}(\\log_2 5+3\\log_2 x-4-2\\log_2 y-7\\log_2 z)', 'expanded-logarithms', 'form'],
  // `\ln` is a logarithm. The opener matched only `\log`, so a natural-log
  // expression entered the scan zero times and the predicate passed EVERY
  // input — the form check failed open on precisely the §4.5 prompts, and a
  // learner could pass by retyping the printed expression.
  ['\\ln 3+2\\ln x+\\ln y', '\\ln 3+2\\ln x+\\ln y', 'expanded-logarithms', 'correct'],
  ['\\ln(3x^2y)', '\\ln 3+2\\ln x+\\ln y', 'expanded-logarithms', 'form'],
  ['\\ln a-\\ln b', '\\ln a-\\ln b', 'expanded-logarithms', 'correct'],
  ['\\ln\\frac{a}{b}', '\\ln a-\\ln b', 'expanded-logarithms', 'form'],
  // A top-level SUM inside the logarithm is already fully expanded — no log
  // rule splits a sum — so demanding a bare atom would reject the correct
  // answer. The nested sums of a PRODUCT of binomials are still expandable.
  ['\\ln(x+3)+\\ln(x-1)', '\\ln(x+3)+\\ln(x-1)', 'expanded-logarithms', 'correct'],
  ['\\ln((x+3)(x-1))', '\\ln(x+3)+\\ln(x-1)', 'expanded-logarithms', 'form'],
  ['\\log(x^2+1)', '\\log(x^2+1)', 'expanded-logarithms', 'correct'], // a power inside a sum is not a power rule
  ['\\log(x^2)', '2\\log x', 'expanded-logarithms', 'form'], // a bare power still is
  // evaluated-trig — the printed subject of an exact-value ask IS its answer
  ['\\frac{\\sqrt{2}}{2}', '\\frac{\\sqrt{2}}{2}', 'evaluated-trig', 'correct'],
  ['\\cos\\left(\\frac{\\pi}{4}\\right)', '\\frac{\\sqrt{2}}{2}', 'evaluated-trig', 'form'],
  ['\\sec\\left(\\frac{\\pi}{3}\\right)', '2', 'evaluated-trig', 'form'],
  // the two spellings of an inverse application are one unevaluated function
  ['\\frac{\\pi}{6}', '\\frac{\\pi}{6}', 'evaluated-trig', 'correct'],
  ['\\sin^{-1}\\left(\\frac{1}{2}\\right)', '\\frac{\\pi}{6}', 'evaluated-trig', 'form'],
  ['\\arcsin\\left(\\frac{1}{2}\\right)', '\\frac{\\pi}{6}', 'evaluated-trig', 'form'],
  // single-trig-function — "Simplify $(\tan t)(\cos t)$" answers $\sin t$,
  // value-equal to the printed product, so only the writing separates them.
  // The answer IS a trigonometric function, so the test counts applications
  // rather than forbidding them the way evaluated-trig does.
  ['\\sin t', '\\sin t', 'single-trig-function', 'correct'],
  ['(\\tan t)(\\cos t)', '\\sin t', 'single-trig-function', 'form'],
  ['\\frac{\\sin t}{\\cos t}', '\\tan t', 'single-trig-function', 'form'],
  // a coefficient is part of a simplified result, not an unapplied step
  ['2\\sin t', '2\\sin t', 'single-trig-function', 'correct'],
  // An unbraced power on the function name before a parenthesized argument
  // is the exponent, not a coefficient of the group (Calculus Volume 2 3.3).
  ['9\\tan^2(\\theta)', '9\\tan^2\\theta', 'single-trig-function', 'correct'],
  ['9\\tan^2\\left(\\theta\\right)', '9\\tan^2\\theta', 'single-trig-function', 'correct'],
  ['\\sin^3(2x)', '\\sin^3(2x)', 'single-trig-function', 'correct'],
  ['\\sin^2(x)+\\cos(x)', '\\sin^2x+\\cos x', 'no-like-terms', 'correct'],
  ['9(\\sec^2(\\theta)-1)', '9\\tan^2\\theta', 'single-trig-function', 'form'],
  ['2(\\frac{\\sqrt2}{2})\\cos^2(x)', '\\sqrt2\\cos^2x', 'no-like-terms', 'form'],
  // no-trig-products — product-to-sum and power reduction: the printed
  // product or power is value-equal to the sum the ask names
  ['\\frac{1}{2}\\sin(2x)+\\frac{1}{2}\\sin(2y)', '\\frac{1}{2}\\sin(2x)+\\frac{1}{2}\\sin(2y)', 'no-trig-products', 'correct'],
  ['\\sin(x)\\cos(x)+\\sin(y)\\cos(y)', '\\frac{1}{2}\\sin(2x)+\\frac{1}{2}\\sin(2y)', 'no-trig-products', 'form'],
  ['\\frac{(1-\\cos(6x))^2}{4}', '\\frac{3+\\cos(12x)-4\\cos(6x)}{8}', 'no-trig-products', 'form'],
  // trig-product — sum-to-product: the key's own product, the sum refused
  ['2\\sin(2\\theta)\\cos(\\theta)', '2\\sin(2\\theta)\\cos(\\theta)', 'trig-product', 'correct'],
  ['\\sin(3\\theta)+\\sin(\\theta)', '2\\sin(2\\theta)\\cos(\\theta)', 'trig-product', 'form'],
  // evaluated-logarithm — exponential-form's predicate, its own feedback
  ['3', '3', 'evaluated-logarithm', 'correct'],
  ['\\log_2 8', '3', 'evaluated-logarithm', 'form'],
  ['\\ln e^{3}', '3', 'evaluated-logarithm', 'form'],
  // degrees / radians — ^\circ is an exact operator, so the two spellings of
  // one angle grade equal and only the written unit separates them
  ['225^\\circ', '225^\\circ', 'degrees', 'correct'],
  ['\\frac{5\\pi}{4}', '225^\\circ', 'degrees', 'form'],
  // a degree symbol worn without being one: the value never moved
  ['\\frac{5\\pi}{4}+0^\\circ', '225^\\circ', 'degrees', 'form'],
  ['\\frac{5\\pi}{4}', '\\frac{5\\pi}{4}', 'radians', 'correct'],
  ['225^\\circ', '\\frac{5\\pi}{4}', 'radians', 'form'],
  ['2', '2', 'radians', 'correct'],
  // ALL THREE spellings of the degree mark, in both predicates. The parse path
  // folds `\degree` and a bare `°` into pi/180 exactly as it folds `^\circ`,
  // so a form token that read only the literal `^\circ` disagreed with the
  // grader about what a degree measure is: `225\degree` was told "now write it
  // in degrees" (advice already followed), and `320°` satisfied `radians` —
  // waving through the printed-subject retype that token exists to refuse.
  ['225^{\\circ}', '225^\\circ', 'degrees', 'correct'],
  ['225\\degree', '225^\\circ', 'degrees', 'correct'],
  ['225°', '225^\\circ', 'degrees', 'correct'],
  ['320\\degree', '\\frac{16\\pi}{9}', 'radians', 'form'],
  ['320°', '\\frac{16\\pi}{9}', 'radians', 'form'],
  // A bare `\circ` is function composition, not an angle, so it fails no form
  // it never violated — the narrowing from `\circ` to the degree mark.
  ['f\\circ g', 'f\\circ g', 'radians', 'correct'],
  // simplified-radical tightenings: unevaluated numeral arithmetic and
  // fractions under the root, signed perfect powers, written-out units, and
  // same-index numeral-radical products all reject now
  ['\\sqrt{64 + 225}', '17', 'simplified-radical', 'form'],
  ['\\sqrt{64 + 225}', '17', 'decimal', 'form'],
  ['\\sqrt{\\tfrac{25}{16}}', '\\tfrac{5}{4}', 'fraction lowest-terms', 'form'],
  ['\\sqrt{\\tfrac{19}{49}}', '\\tfrac{\\sqrt{19}}{7}', 'simplified-radical', 'form'],
  ['\\tfrac{\\sqrt{19}}{7}', '\\tfrac{\\sqrt{19}}{7}', 'simplified-radical', 'correct'],
  ['\\sqrt{3} \\cdot \\sqrt{6}', '3\\sqrt{2}', 'simplified-radical', 'form'],
  ['3\\sqrt{2}', '3\\sqrt{2}', 'simplified-radical', 'correct'],
  ['\\sqrt[3]{-108}', '-3\\sqrt[3]{4}', 'simplified-radical', 'form'],
  ['-3\\sqrt[3]{4}', '-3\\sqrt[3]{4}', 'simplified-radical', 'correct'],
  ['\\sqrt{-8} + \\sqrt{-32}', '6 \\sqrt{2} i', 'simplified-radical', 'form'],
  ['6 \\sqrt{2} i', '6 \\sqrt{2} i', 'simplified-radical', 'correct'],
  ['-\\sqrt{1}', '-1', 'decimal', 'form'],
  ['\\tfrac{\\sqrt[3]{90}}{6}', '\\tfrac{\\sqrt[3]{90}}{6}', 'simplified-radical', 'correct'],
  // …and a variable radicand counts toward the product pair too, below a
  // fraction bar as well as above it (Elementary Algebra 8–9 re-review): the
  // Product Property combines `\sqrt{10}\sqrt{y}` into `\sqrt{10y}`
  ['\\frac{\\sqrt{10}\\sqrt{y}+\\sqrt{30}}{y-3}', '\\frac{\\sqrt{10}(\\sqrt{y}+\\sqrt{3})}{y-3}', 'simplified-radical', 'form'],
  ['\\frac{\\sqrt{10y}+\\sqrt{30}}{y-3}', '\\frac{\\sqrt{10}(\\sqrt{y}+\\sqrt{3})}{y-3}', 'simplified-radical', 'correct'],
  // whole-number: a count takes no decimal point (Chemistry 2e 1.6)
  ['2.0', '2', 'whole-number', 'form'],
  ['2', '2', 'whole-number', 'correct'],
  // A differential without its dx, and a general antiderivative without its
  // constant (Calculus Volume 1 4.2 and 4.10, December 14, 2026).
  ['2xe^{x^2}', '2xe^{x^{2}}dx', 'differential', 'form'],
  ['\\cos x-x\\sin x', '(\\cos x-x\\sin x)dx', 'differential', 'form'],
  ['2xe^{x^2}dx', '2xe^{x^{2}}dx', 'differential', 'correct'],
  ['-\\cos x', '-\\cos x+C', 'plus-constant', 'form'],
  ['x+\\tan x', 'x+\\tan (x)+C', 'plus-constant', 'form'],
  ['C-\\cos x', '-\\cos x+C', 'plus-constant', 'correct'],
  // A general solution without its constant, and one that gives only part
  // of the family (Calculus Volume 2 chapter 4, December 21, 2026).
  ['e^{3x}-\\frac{2}{3}', 'Ce^{3x}-\\frac{2}{3}', 'general-solution', 'form'],
  ['e^{3x+C}-\\frac{2}{3}', 'Ce^{3x}-\\frac{2}{3}', 'general-solution', 'form'],
  ['\\frac{3Ce^{3x}-2}{3}', 'Ce^{3x}-\\frac{2}{3}', 'general-solution', 'correct'],
  // A vector's two writings (the table "vectors" at the end of the file has the rest).
  ['\\langle 3,-4,2\\rangle', '\\langle 3,-4,2\\rangle', 'component-form', 'correct'],
  ['3i-4j+2k', '\\langle 3,-4,2\\rangle', 'component-form', 'form'],
  ['3i-4j+2k', '3i-4j+2k', 'unit-vector-form', 'correct'],
  ['\\langle 3,-4,2\\rangle', '3i-4j+2k', 'unit-vector-form', 'form'],
  ['2(4i-3j)-(2i-j)', '6i-5j', 'unit-vector-form', 'form'],
  // no answerForm — grading is exactly what it was
  ['0.5', '\\frac{1}{2}', undefined, 'correct'],
  ['\\frac{2}{4}', '\\frac{1}{2}', undefined, 'correct'],
  ['\\frac{2}{4}', '\\frac{1}{2}', '', 'correct'],
];
test('answerForm grades the shape as well as the value', async (t) => {
  for (const [student, answer, form, expected] of formCases) {
    await t.test(`${student}  vs  ${answer}  [${form ?? 'none'}]`, () => {
      assert.equal(checkAnswer(student, answer, { form }), expected);
    });
  }
});

// ---- the decoration attack ------------------------------------------------
// Ink that changes no value is the universal attack on every predicate that
// reads a response for a notation TOKEN: the wrong shape keeps its value, the
// value ladder passes it, and the decoration shows the predicate the notation
// the response never used.
//
// This sweep used to carry only ONE family — a literal zero at the head of a
// top-level additive term — and that is exactly the family
// `loadBearingTerms`/`isZeroTerm` knows how to strip. A sweep whose whole
// contents are the one case the defence handles cannot find the next case, and
// it did not: 39 further bypasses of `rational-exponent`, `radical` and the old
// generic `exact` were reachable through the four families added below, the
// cheapest being two keystrokes (`2^1`).
//
// Every wrong-shape fixture in the table above is re-graded with each
// decoration. None may buy a `correct`. The sweep grows with the table, so a
// fixture added for a new predicate arrives already attacked.
const DECORATIONS = [
  // --- additive, worth a LITERAL zero (the original family) ---------------
  '+0',
  '+0\\cdot\\sqrt{2}',
  '+0\\sqrt{2}',
  '+0\\cdot\\log 7',
  '+0\\cdot\\sum_{n=1}^{1}n',
  '+0\\cdot x^{1/2}',
  '+0\\%',
  // …and the same zero wearing redundant grouping or a leading run of zeros.
  // The padding is chosen by whoever wants it to pass, so `+(0)\sqrt2` and
  // `+00\sqrt2` buy exactly what `+0\sqrt2` buys unless the detector reads
  // through the spelling — refusing one keystroke is not a defence.
  '+(0)\\sqrt{2}',
  '-(-0)\\sqrt{2}',
  '+{0}\\cdot\\log 7',
  '+00\\cdot\\sum_{n=1}^{1}n',
  // --- additive, worth zero but NOT literally zero ------------------------
  // A blocklist loses here by construction: `\sqrt4-2` is worth nothing and
  // is not syntactically trivial, and the next spelling is `\sqrt9-3`.
  '+\\log 1',
  '+\\sqrt0',
  '+\\sqrt4-2',
  '+\\sqrt9-3',
  '+\\sum_{n=1}^{1}\\log 1',
  // --- multiplicative identity, invisible to a top-level additive split ----
  '\\sqrt1',
  '\\cdot1^{1/2}',
  '\\cdot x^0',
  '\\cdot\\frac{\\log 7}{\\log 7}',
  '\\cdot(3^0)',
  '\\cdot\\sqrt[3]{1}',
  // --- nesting: the decoration below the top level ------------------------
  '\\cdot(1+\\frac{0}{7}\\sqrt{2})',
  '\\cdot(1+0\\cdot x^{1/2})',
  // --- exponent SPELLING, where the value is an integer -------------------
  // `^{2/2}` reads as a rational exponent to any detector that matches on
  // ink; by value it is 1.
  '^1',
  '^{1}',
  '^{2/2}',
  '^{\\frac{3}{3}}',
];
const wrongShapeCases = formCases.filter(([, , form, expected]) => form && expected === 'form');

test('no decoration ever buys the shape a fixture is missing', async (t) => {
  // A token with no wrong-shape fixture is a token this sweep cannot attack;
  // it has to be one whose predicate reads the WHOLE response (`solved:`,
  // `denominator:`), or the sweep has quietly stopped covering the map.
  await t.test('every predicate token in the map is swept', () => {
    const swept = new Set(wrongShapeCases.flatMap(([, , form]) => form.trim().split(/\s+/)));
    const unswept = ANSWER_FORM_TOKENS
      .filter((token) => !token.includes(':') && token !== 'stem-value' && token !== 'drawn' && !swept.has(token));
    assert.deepEqual(unswept, [], `no wrong-shape fixture exercises: ${unswept.join(', ')}`);
  });

  for (const [student, answer, form] of wrongShapeCases) {
    for (const decoration of DECORATIONS) {
      await t.test(`${student}${decoration}  vs  ${answer}  [${form}]`, () => {
        assert.notEqual(checkAnswer(`${student}${decoration}`, answer, { form }), 'correct');
      });
    }
  }
});

// ---- the measured bypasses, as regression cases ---------------------------
// Every writing below was verified to grade `correct` against the predicates
// this file replaced — the notation predicates as substring-existence tests
// over top-level additive terms. They are pinned individually rather than
// left to the sweep because the sweep only ever appends: several of these
// wrap, nest, or divide the response instead, and the shape of the attack is
// the part worth keeping.
const MEASURED_BYPASSES = [
  // `rational-exponent`, keyed 8^{1/3} = 2 — 14 writings worth 2
  ['2^1', '8^{1/3}', 'rational-exponent'],
  ['2^{1}', '8^{1/3}', 'rational-exponent'],
  ['2x^0', '8^{1/3}', 'rational-exponent'],
  ['2(x^{1/2})^0', '8^{1/3}', 'rational-exponent'],
  ['2(1+\\frac{0}{7}x^{1/2})', '8^{1/3}', 'rational-exponent'],
  ['2\\cdot1^{1/2}', '8^{1/3}', 'rational-exponent'],
  ['2\\cdot 1^{0.5}', '8^{1/3}', 'rational-exponent'],
  ['\\frac{2}{1^{1/2}}', '8^{1/3}', 'rational-exponent'],
  ['2\\cdot(1+0\\cdot x^{1/2})', '8^{1/3}', 'rational-exponent'],
  ['2+(0\\cdot x^{1/2})', '8^{1/3}', 'rational-exponent'],
  ['2\\frac{x^{1/2}}{x^{1/2}}', '8^{1/3}', 'rational-exponent'],
  ['2^{1}\\cdot1', '8^{1/3}', 'rational-exponent'],
  ['\\frac{4}{2^1}', '8^{1/3}', 'rational-exponent'],
  ['2(3^0)', '8^{1/3}', 'rational-exponent'],
  // `radical`, keyed \sqrt{t} — 10 writings worth \sqrt{t}
  ['t^{1/2}\\sqrt1', '\\sqrt{t}', 'radical'],
  ['t^{1/2}\\cdot\\sqrt1', '\\sqrt{t}', 'radical'],
  ['t^{1/2}\\cdot\\sqrt{1}', '\\sqrt{t}', 'radical'],
  ['t^{1/2}+\\sqrt1-1', '\\sqrt{t}', 'radical'],
  ['t^{1/2}+\\sqrt4-2', '\\sqrt{t}', 'radical'],
  ['t^{1/2}(1+0\\sqrt2)', '\\sqrt{t}', 'radical'],
  ['t^{1/2}\\cdot\\frac{\\sqrt2}{\\sqrt2}', '\\sqrt{t}', 'radical'],
  ['\\frac{t^{1/2}}{\\sqrt1}', '\\sqrt{t}', 'radical'],
  ['t^{1/2}\\sqrt1^0', '\\sqrt{t}', 'radical'],
  ['t^{1/2}+\\sqrt1^0-1', '\\sqrt{t}', 'radical'],
  // the old generic `exact`, keyed \ln 8 — every one of these defeated the
  // token while writing the very decimal it existed to refuse
  ['2.0794415416798357\\sqrt1', '\\ln 8', 'exact-log'],
  ['2.0794415416798357+\\log 1', '\\ln 8', 'exact-log'],
  ['2.0794415416798357+\\sqrt0', '\\ln 8', 'exact-log'],
  ['2.0794415416798357+\\sqrt4-2', '\\ln 8', 'exact-log'],
  ['2.0794415416798357^{2/2}', '\\ln 8', 'exact-log'],
  ['2.0794415416798357\\cdot x^0', '\\ln 8', 'exact-log'],
  ['2.0794415416798357\\cdot\\frac{\\log 7}{\\log 7}', '\\ln 8', 'exact-log'],
  // …and keyed \sqrt{130}, where the same decimal wears the same decorations
  ['11.40175425099138(1+0\\pi)', '\\sqrt{130}', 'exact-radical'],
  ['\\frac{11.40175425099138\\sqrt4}{2}', '\\sqrt{130}', 'exact-radical'],
  ['11.40175425099138\\sqrt1', '\\sqrt{130}', 'exact-radical'],
  ['11.40175425099138+\\log 1', '\\sqrt{130}', 'exact-radical'],
  ['11.40175425099138+\\sqrt0', '\\sqrt{130}', 'exact-radical'],
  ['11.40175425099138+\\sqrt9-3', '\\sqrt{130}', 'exact-radical'],
  ['11.40175425099138^{2/2}', '\\sqrt{130}', 'exact-radical'],
  ['11.40175425099138\\cdot 1^{1/2}', '\\sqrt{130}', 'exact-radical'],
];

test('every measured bypass of the old notation predicates is closed', async (t) => {
  for (const [student, answer, form] of MEASURED_BYPASSES) {
    await t.test(`${student}  vs  ${answer}  [${form}]`, () => {
      assert.notEqual(checkAnswer(student, answer, { form }), 'correct');
    });
  }
});

// The shape checks the tools call directly (tools/verify/verify-answers.mjs and
// tools/verify/verify-replay.mjs read `checkFormAsGraded`), pinned on the writings
// where a notation predicate has to draw its line exactly.
test('the notation predicates draw their lines where the evaluator does', async (t) => {
  await t.test('ignorable spacing is dropped to a space, and only spacing is', () => {
    // Every always-ignorable spacer reads as nothing a form check may see…
    for (const spacer of ['\\ ', '\\quad', '\\qquad', '\\space', '\\thinspace', '\\enspace', '~']) {
      assert.equal(checkFormAsGraded(`9.3${spacer}\\%`, 'percent'), true, spacer);
      assert.equal(checkFormAsGraded(`2.0794415416798357${spacer}`, 'exact-log'), false, spacer);
      assert.equal(checkFormAsGraded(`\\ln 8${spacer}`, 'exact-log'), true, spacer);
    }
    // …to a SPACE and never to nothing, or dropping one would fuse two
    // numerals into a third the response never wrote.
    assert.equal(preprocess('9.\\ 3\\%'), '9. 3\\%');
    assert.equal(checkFormAsGraded('9.\\ 3\\%', 'percent'), false);
    // A name that merely STARTS with a spacer's name keeps its head, and the
    // `\\` this corpus writes as an escaped backslash is never eaten halfway.
    for (const kept of ['\\spacer', '\\quadratic', 'x\\\\ y', '2\\\\ 3']) {
      assert.equal(preprocess(kept), kept, kept);
    }
  });

  await t.test('a calculator readout is refused however its exponent is written', () => {
    // The engine reads each of these as a NUMBER (`ce.parse("2e0").json === 2`),
    // spaces and capital E included, so a machine readout retyped with its
    // ×10ⁿ exponent is value-equal to the exact answer and only the writing
    // can refuse it. The exact tokens refuse it on the decimal point, which is
    // present in every one — no `e`-notation special case is needed, and the
    // one the generic `exact` token used to carry retired with it.
    for (const numeral of ['2.0794415416798357e0', '2.0794415416798357E0',
      '1.5e-3', '2 . 0794415416798357', '.5e3']) {
      assert.equal(checkFormAsGraded(numeral, 'exact-log'), false, numeral);
      assert.equal(checkFormAsGraded(numeral, 'exact-radical'), false, numeral);
    }
    // A decimal-free numeral carries no decimal point to refuse — the grammar
    // is what refuses it, because a bare numeral is not a logarithm and not a
    // radical.
    for (const numeral of ['2e0', '3e2', '2', '\\frac{4}{2}']) {
      assert.equal(checkFormAsGraded(numeral, 'exact-log'), false, numeral);
      assert.equal(checkFormAsGraded(numeral, 'exact-radical'), false, numeral);
    }
  });

  await t.test('a signed fractional exponent is exponent notation, not a radical', () => {
    // `simplified-radical` rejects the notation the rational-exponent
    // exercises own, in every spelling MathLive emits for the exponent.
    for (const written of ['3^{-\\frac12}', '3^{-\\frac{1}{2}}', '3^{-\\tfrac12}',
      '3^{-1/2}', '3^{-0.5}', '3^{-.5}', '3^{+\\frac12}', '3^{\\frac12}']) {
      assert.equal(checkFormAsGraded(written, 'simplified-radical'), false, written);
      assert.equal(checkFormAsGraded(written, 'exact-radical'), false, written);
    }
    // An INTEGER exponent is not this notation, negative or not: `12^{-15}`
    // is the authored answer of a quotient-of-powers exercise.
    for (const written of ['3^{-1}', '3^2', '12^{-15}', 'x^{-3}']) {
      assert.equal(checkFormAsGraded(written, 'simplified-radical'), true, written);
    }
    // …and `rational-exponent` reads the exponent by VALUE, so a fraction
    // that reduces to an integer is the integer it is worth. This is the
    // half NON_INTEGER_EXPONENT cannot see: it matches on the fraction bar.
    for (const written of ['x^{1/2}', 'x^{\\frac{3}{4}}', '(3n)^{1/3}']) {
      assert.equal(checkFormAsGraded(written, 'rational-exponent'), true, written);
    }
    for (const written of ['x^{2/2}', 'x^{\\frac{4}{2}}', 'x^{1}', 'x^0']) {
      assert.equal(checkFormAsGraded(written, 'rational-exponent'), false, written);
    }
    // A TeX argument is a braced group OR one token, and a COMMAND brings its
    // own arguments — so `x^\frac12` is x to the one-half. Reading only the
    // command name leaves the exponent as the unreadable string `\frac`, and
    // the grammar would reject a spelling a paste really produces.
    for (const [written, token, expected] of [
      ['x^\\frac12', 'rational-exponent', true],
      ['x^\\tfrac{3}{4}', 'rational-exponent', true],
      ['x^\\frac22', 'rational-exponent', false],
      ['2\\cdot1^\\frac12', 'rational-exponent', false],
      ['\\sqrt[3]m', 'radical', true],
      ['\\sqrt t', 'radical', true],
    ]) {
      assert.equal(checkFormAsGraded(written, token), expected, written);
    }
  });

  await t.test('a percent is a numeral wearing the sign, not any writing ending in one', () => {
    for (const written of ['185\\%', '9.3\\%', '-30\\%', '\\frac{1}{2}\\%', '12\\frac{1}{2}\\%']) {
      assert.equal(checkFormAsGraded(written, 'percent'), true, written);
    }
    for (const written of ['1.85+0\\%', '1.85\\cdot100\\%', '0.62', 'x\\%', '1.85']) {
      assert.equal(checkFormAsGraded(written, 'percent'), false, written);
    }
    // A response that is nothing BUT zero terms is read as written — `0\%` is
    // an answer, and a form check must never reject a correct one.
    assert.equal(checkFormAsGraded('0\\%', 'percent'), true);
  });

  await t.test('only a term that really is zero is stripped', () => {
    // `loadBearingTerms`/`isZeroTerm` are what let a response carry a term
    // worth nothing without that term answering for the response. The
    // notation grammars no longer use them — a grammar that requires ONE term
    // has nothing to strip — so `percent` is the probe: it needs exactly one
    // load-bearing term, and its own term has to BE the percent.
    //
    // Each of these carries a second term worth nothing, so `1.85\%` is still
    // the whole of what the response says.
    for (const padded of ['1.85\\%+0\\sqrt{2}', '1.85\\%+0\\cdot\\sqrt{2}',
      '1.85\\%+0\\times\\sqrt{2}', '1.85\\%+0\\,\\sqrt{2}', '1.85\\%-0\\sqrt{2}',
      '1.85\\%+0.0\\sqrt{2}', '1.85\\%+.00\\sqrt{2}', '1.85\\%+0^{2}\\sqrt{2}',
      '1.85\\%+(0)\\sqrt{2}', '1.85\\%+00\\cdot\\log 7']) {
      assert.equal(checkFormAsGraded(padded, 'percent'), true, padded);
    }
    // …and each of these carries a term that is NOT zero: a coefficient the
    // zero only starts (`0.5`), and the two writings whose value is 1 rather
    // than 0 (`0^0`, `0!`). Stripping one of those would drop real value from
    // the reading, so the second term stands and the response is not a
    // percent.
    for (const real of ['1.85\\%+0.5\\sqrt{2}', '1.85\\%+0.05\\sqrt{2}',
      '1.85\\%+0.0001\\sqrt{2}', '1.85\\%+0^0\\sqrt{2}', '1.85\\%+0!\\sqrt{2}',
      '1.85\\%+\\sqrt{2}']) {
      assert.equal(checkFormAsGraded(real, 'percent'), false, real);
    }
  });
});

test('checkFormAsGraded reads function notation the way the grader does', () => {
  // The lint's shape pre-filter runs this before checkAnswer(); it must never
  // reject a writing whose normalized reading the grader's form check accepts.
  assert.equal(checkFormAsGraded('f\\left(x\\right)-4=2\\left(x+1\\right)', 'point-slope-form'), true);
  assert.equal(checkFormAsGraded('f\\left(x\\right)=5\\left(x-3\\right)', 'point-slope-form'), true);
  assert.equal(checkFormAsGraded('f\\left(x\\right)=-7x+3', 'slope-intercept-form'), true);
  assert.equal(checkFormAsGraded('y-4=2x+2', 'point-slope-form'), false);
});

test('answerForm parsing and feedback wording', async (t) => {
  await t.test('a misspelled token is reported, not silently ignored', () => {
    const unknown = parseAnswerForm('lowest-terms lowset-terms');
    assert.equal(unknown.unknown.length, 1);
    assert.equal(unknown.valid, false);
  });

  await t.test('feedback names the shape asked for', () => {
    const message = describeAnswerForm('improper-fraction lowest-terms');
    assert.ok(message.includes('improper fraction'), message);
    assert.ok(message.includes('lowest terms'), message);
  });

  // Every predicate needs a phrase. A token added to FORM_PREDICATES but not to
  // FORM_PHRASES is still `valid`, so the learner is told to "write it
  // undefined" — a defect only a reader of the rendered page would ever catch.
  for (const token of ANSWER_FORM_TOKENS) {
    await t.test(`the ${token} token has feedback wording`, () => {
      // A graph reading asks no shape, so it has no "now write it …" phrase;
      // its one `form` is the value left as a calculation.
      if (token === 'reading:<division>') {
        assert.equal(describeFormFeedback('\\frac{195}{11}', 'reading:5', '17.7'), READING_UNWORKED_FEEDBACK);
        return;
      }
      // `last-digit:<k>` is the allowance beside `sig-figs:<n>` and has no
      // phrase of its own, so it is worded as the pair it is always declared in.
      const spec = token === 'denominator:<n>' ? 'denominator:7'
        : token === 'solved:<variable>' ? 'solved:y'
          : token === 'sig-figs:<n>' ? 'sig-figs:3'
          : token === 'decimal-places:<n>' ? 'decimal-places:2'
            : token === 'last-digit:<k>' ? 'sig-figs:3 last-digit:1'
              // `stem-value` is about the stem and has no phrase either.
              : token === 'stem-value' ? 'sig-figs:3 last-digit:0 stem-value'
              // `drawn` asks for the place the question names.
              : token === 'drawn' ? 'sig-figs:3 last-digit:1 drawn' : token;
      const phrased = describeAnswerForm(spec);
      assert.notEqual(phrased, '');
      assert.ok(!phrased.includes('undefined'), phrased);
    });
  }

  // A right value typed as the unworked calculation is told to finish it —
  // "write it as a decimal" read as if the number were already there in the
  // wrong notation (Elementary Algebra 1.4, September 2026). A single number
  // in the wrong notation, or a symbolic shape, keeps the token's sentence.
  await t.test('an unworked calculation is told to finish it', () => {
    const finish = 'finish the calculation and enter just the result';
    for (const [typed, spec] of [['[9+(-16)]+4', 'decimal'], ['(9+(-16))+4', 'decimal'], ['2.58\\cdot1000', 'decimal'], ['x=7+6', 'decimal']]) {
      assert.ok(describeFormFeedback(typed, spec).includes(finish), typed);
    }
    assert.ok(describeFormFeedback('\\frac{1}{2}+\\frac{1}{4}', 'fraction lowest-terms').endsWith(`${finish} as a fraction in lowest terms.`));
    assert.ok(describeFormFeedback('0.0825\\cdot100\\%', 'percent').includes('with the % sign'));
    assert.equal(describeFormFeedback('\\frac{3}{4}', 'decimal'), describeAnswerForm('decimal'));
    assert.equal(describeFormFeedback('\\frac{6}{8}', 'fraction lowest-terms'), describeAnswerForm('fraction lowest-terms'));
    assert.equal(describeFormFeedback('4.5', 'percent'), describeAnswerForm('percent'));
    assert.equal(describeFormFeedback('6\\cdot x+6\\cdot8', 'expanded'), describeAnswerForm('expanded'));
  });

  // factored-completely: a response already factored that stopped short is
  // told to keep factoring; the printed polynomial gets the token sentence.
  await t.test('an unfinished factorization is told to keep factoring', () => {
    const keepGoing = 'now keep factoring: one of its factors can still be factored further';
    for (const typed of ['(2x+4)(x+2)', '2(x^2+4x+4)', 'x(xy+y^2)', '(x^2+4)(x^2-4)']) {
      assert.ok(describeFormFeedback(typed, 'factored-completely').includes(keepGoing), typed);
    }
    assert.equal(describeFormFeedback('2x^2+8x+8', 'factored-completely'), describeAnswerForm('factored-completely'));
    const simplifyInside = 'now simplify inside each set of parentheses';
    for (const typed of ['(x-5+2)(x-5+4)', '(x+3)(x^2-3x+3^2)']) {
      assert.ok(describeFormFeedback(typed, 'factored-completely').includes(simplifyInside), typed);
    }
    assert.ok(describeAnswerForm('factored-completely').includes('factored completely'));
  });

  await t.test('grouping brackets read as parentheses; intervals, lists and root indices keep theirs', () => {
    assert.equal(bracketsAsParentheses('9-2[3-8(-2)]'), '9-2(3-8(-2))');
    assert.equal(bracketsAsParentheses('\\left[9+(-16)\\right]+4'), '\\left(9+(-16)\\right)+4');
    assert.equal(bracketsAsParentheses('[2,5)'), '[2,5)');
    assert.equal(bracketsAsParentheses('[-1,3]'), '[-1,3]');
    assert.equal(bracketsAsParentheses('\\sqrt[3]{8}'), '\\sqrt[3]{8}');
  });

  await t.test('factored feedback names factored form', () => {
    const phrase = describeAnswerForm('factored');
    assert.ok(phrase.includes('factored form'), phrase);
  });

  // The reduction feedback must name the missing STEP — cancelling — not just
  // a shape; "in lowest terms" would send the learner hunting for a numeral
  // fraction that is not there (§6: the message has to match the ask).
  await t.test('reduced-fraction feedback names the cancellation', () => {
    const phrase = describeAnswerForm('reduced-fraction');
    assert.ok(phrase.includes('common factors cancelled'), phrase);
  });

  // The standard-form tokens each name their own target shape — vertex form
  // names the completed square, the conic form names the `=1`, the circle
  // form names the squared radius — because "standard form" alone would tell
  // the learner nothing the prompt had not already said (§6: the message has
  // to match the ask).
  await t.test('the standard-form feedback names each target shape', () => {
    assert.ok(describeAnswerForm('vertex-form').includes('square completed'));
    assert.ok(describeAnswerForm('conic-standard-form').includes('equal to 1'));
    assert.ok(describeAnswerForm('circle-standard-form').includes('squared radius'));
    assert.ok(describeAnswerForm('exponential-form').includes('no logarithm'));
    assert.ok(describeAnswerForm('expanded-logarithms').includes('sum of logarithms'));
  });
});

// Diagnostic only — reported but never failed. These probe how far the Compute
// Engine's simplifier reaches; promote a row into `extra` once it is green.
const diagnostic = [
  ['\\sin^2(x)+\\cos^2(x)', '1', 'correct'],
  ['e^x', '\\exp(x)', 'correct'],
  ['1,23', '123', 'incorrect'], // not a grouping comma — not silently fixed
  // `N` is a reserved function symbol in the Compute Engine, so it is unusable
  // as a bare variable even in slash form. No authored answer uses it; recorded
  // here so the limitation is visible if one ever does. `D` is reserved too, and
  // is read as a letter where the key writes it (withDAsLetter).
  ['\\frac{D}{t}', 'D/t', 'correct'],
  ['\\frac{N}{t}', 'N/t', 'correct'],
];
test('diagnostic: how far the engine reaches (never fails the suite)', async (t) => {
  for (const [student, answer, expected] of diagnostic) {
    await t.test(`${student}  vs  ${answer}`, (subtest) => {
      const got = checkAnswer(student, answer);
      subtest.diagnostic(`-> ${got} (hoped ${expected})`);
      // Reported as todo rather than asserted: these record engine reach, and
      // a red suite would tell the next reader to "fix" something that is not
      // this repository's to fix.
      if (got !== expected) subtest.todo(`the engine grades this ${got}`);
    });
  }
});

// The greedy left-to-right merge collapsed a LIST of grouped amounts into one
// fully-grouped scalar — "750,000, 350,000" (whitespace is trimmed by the
// splitter) merged into a single "750,000,350,000" and the correct answer
// graded incorrect. Reconciliation now targets the ANSWER's member count and
// grades every reading that could mean what the learner typed; a wrong value
// still has to fail because every reading is compared member for member.
// Found authoring Precalculus ch. 9 (six-figure money lists, matrix rows).
test('a list of digit-grouped members is read at the answer member count', () => {
  const money = '750000,350000';
  assert.equal(checkAnswer('750,000, 350,000', money), 'correct');
  assert.equal(checkAnswer('750,000,350,000', money), 'correct'); // no disambiguating space survives the split either way
  assert.equal(checkAnswer('750,000, 350,001', money), 'incorrect');
  assert.equal(checkAnswer('750,000', money), 'incorrect'); // one member for two stays wrong
  const row = '800, 1400, 600';
  assert.equal(checkAnswer('800, 1,400, 600', row), 'correct');
  assert.equal(checkAnswer('800, 1,400, 601', row), 'incorrect');
  assert.equal(checkAnswer('1,400, 800, 600', '800, 1400, 600'), 'incorrect'); // order still matters
  assert.equal(checkAnswer('1,536, 90', '90, 1536', { mode: 'unordered' }), 'correct');
});

// Inside a delimiter pair a comma is a separator by default —
// stripGroupingCommas() deliberately keeps "(1,536)" a pair — so a tuple with
// too many members is reconciled the same way the lists are: readings at the
// key's own arity, graded against the key. "(x,x+4000,78,000-x)" is the
// Precalculus 9.2 salary problem's natural spelling of its 3-tuple.
test('a tuple with grouped members is reconciled to the answer arity', () => {
  const key = '(x,x+4000,78000-x)';
  assert.equal(checkAnswer('(x,x+4000,78,000-x)', key), 'correct');
  assert.equal(checkAnswer('\\left(x,x+4000,78,000-x\\right)', key), 'correct');
  assert.equal(checkAnswer('(x,x+4000,79,000-x)', key), 'incorrect');
  assert.equal(checkAnswer('(750,000, 350,000)', '(750000,350000)'), 'correct');
  assert.equal(checkAnswer('(750,000, 350,001)', '(750000,350000)'), 'incorrect');
  // arity already matching is never re-read: (1,536) stays the pair it types
  assert.equal(checkAnswer('(1,536)', '(1,536)'), 'correct');
  assert.equal(checkAnswer('(1536)', '(1,536)'), 'incorrect');
});

test('a primed variable folds onto one symbol in every spelling', () => {
  // MathLive writes a typed apostrophe as ^{\\prime}, two as ^{\\doubleprime},
  // and a following exponent inside the same group; keys write x'. All of
  // them must reach the engine as the same subscripted symbol.
  assert.equal(foldPrimes("x'"), 'x_{p}');
  assert.equal(foldPrimes("x'^2"), 'x_{p}^2');
  assert.equal(foldPrimes('x^{\\prime}'), 'x_{p}');
  assert.equal(foldPrimes('x^{\\prime2}'), 'x_{p}^{2}');
  assert.equal(foldPrimes('x^{\\prime 2}'), 'x_{p}^{2}');
  assert.equal(foldPrimes('x^\\prime'), 'x_{p}');
  assert.equal(foldPrimes("x''"), 'x_{pp}');
  assert.equal(foldPrimes('y^{\\doubleprime}'), 'y_{pp}');
  assert.equal(foldPrimes("\\theta'"), '\\theta_{p}');
  assert.equal(foldPrimes("(x',y')"), '(x_{p},y_{p})');
  // an apostrophe directly followed by a letter — the cross term x'y' — folds
  // both symbols (the letter guard applies to the \prime control word only)
  assert.equal(foldPrimes("2x'y'"), '2x_{p}y_{p}');
  assert.equal(checkAnswer("3x^{\\prime2}+2x^{\\prime}y^{\\prime}-5y^{\\prime2}+1=0", "3x'^2+2x'y'-5y'^2+1=0"), 'correct');
  // nothing to fold stays byte-identical
  assert.equal(foldPrimes('\\frac{x^2}{4}+\\frac{y^2}{9}=1'), '\\frac{x^2}{4}+\\frac{y^2}{9}=1');
  // and the folded spellings grade equal, wrong values still wrong
  assert.equal(checkAnswer("(x',y')", '(x^{\\prime},y^{\\prime})'), 'correct');
  assert.equal(checkAnswer("(2\\sqrt{3},-1)", "(2\\sqrt{3},-1)"), 'correct');
  assert.equal(checkAnswer("x'=2", "x'=3"), 'incorrect');
});

// A money or count answer: a leading dollar sign is the same number; a unit
// word is reported as 'unit' (right number, drop the unit) and never graded
// correct, and none of it reaches a key that is not one bare number.
const labelled = [
  ['\\$237{,}186', '237186', 'correct'],
  ['\\$237,186', '237186', 'correct'],
  ['-\\$5', '-5', 'correct'],
  ['\\$-5', '-5', 'correct'],
  ['\\$237{,}187', '237186', 'incorrect'],
  ['140\\text{ miles}', '140', 'unit'],
  ['140 miles', '140', 'unit'],
  ['-6^\\circ', '-6', 'unit'],
  ['96^\\circ F', '96', 'unit'],
  ['155\\degree', '155', 'unit'],
  ['95^\\circ', '96', 'incorrect'],
  ['140\\mathrm{mi}', '140', 'unit'],
  ['36ft^2', '36', 'unit'],
  ['141\\text{ miles}', '140', 'incorrect'], // a wrong number stays wrong
  ['140x', '140', 'incorrect'], // one letter is a variable, never a unit
  ['62\\%', '0.62', 'correct'], // percent is value grading, untouched
  ['x\\text{ miles}', 'x', 'incorrect'], // a symbolic key gets no unit reading
];
test('currency signs and unit words on a bare-number key', async (t) => {
  for (const [student, answer, expected] of labelled) {
    await t.test(`${student}  vs  ${answer}`, () => {
      assert.equal(checkAnswer(student, answer), expected);
    });
  }
  await t.test('a unit on a right number under a form still reports unit', () => {
    assert.equal(checkAnswer('140\\text{ miles}', '140', { form: 'decimal' }), 'unit');
  });
});

// A value form on an inequality or interval key is required of each number it
// bounds — the numeric side(s) of an inequality, the finite endpoints of an
// interval or union — so the unworked bound is refused the way an unworked
// bare number is (Elementary Algebra 2.7 and 3.6, September 27, 2026). The key
// passes its own form, a right bound in the wrong notation is 'form', a wrong
// value stays 'incorrect', and the variable side is never read as a number.
const boundForms = [
  // [typed, key, answerForm, verdict]
  ['p\\geq\\frac{11}{12}', 'p\\geq\\frac{11}{12}', 'fraction lowest-terms', 'correct'],
  ['\\frac{11}{12}\\le p', 'p\\geq\\frac{11}{12}', 'fraction lowest-terms', 'correct'],
  ['p\\ge\\frac34+\\frac16', 'p\\geq\\frac{11}{12}', 'fraction lowest-terms', 'form'],
  ['p\\ge\\frac{22}{24}', 'p\\geq\\frac{11}{12}', 'fraction lowest-terms', 'form'],
  ['p\\ge0.9', 'p\\geq\\frac{11}{12}', 'fraction lowest-terms', 'incorrect'],
  ['(-\\infty,107]', '(-\\infty,107]', 'decimal', 'correct'],
  ['\\left(-\\infty,107\\right]', '(-\\infty,107]', 'decimal', 'correct'],
  ['(-\\infty,62+45]', '(-\\infty,107]', 'decimal', 'form'],
  ['(-\\infty,-\\frac12]', '(-\\infty,-0.5]', 'decimal', 'form'],
  ['(-\\infty,108]', '(-\\infty,107]', 'decimal', 'incorrect'],
  ['(-\\infty,-1]\\cup[2,\\infty)', '(-\\infty,-1]\\cup[2,\\infty)', 'decimal', 'correct'],
  ['(-\\infty,\\frac{4}{6})\\cup(1,\\infty)', '(-\\infty,\\frac{2}{3})\\cup(1,\\infty)', 'lowest-terms', 'form'],
  ['(-\\infty,\\infty)', '(-\\infty,\\infty)', 'decimal', 'correct'],
  ['-2\\le x<7', '-2\\le x<7', 'decimal', 'correct'],
  ['7>x\\ge-2', '-2\\le x<7', 'decimal', 'correct'],
  ['-2\\le x<3+4', '-2\\le x<7', 'decimal', 'form'],
  ['5>x', 'x<5', 'decimal', 'correct'],
  ['s\\ge\\frac{80000}{0.02}', 's\\ge4000000', 'decimal', 'form'],
  ['y<-2x+3', 'y<-2x+3', 'decimal', 'correct'], // no numeric side: nothing to check
  ['(0,\\infty),(-\\infty,\\infty)', '(0,\\infty),(-\\infty,\\infty)', 'decimal', 'correct'],
  ['(-1,2(-1)-4)', '(-1,-6)', 'decimal', 'form'], // a pair reads as it always did
];
test('a value form distributes over the bounds of an inequality or interval', async (t) => {
  for (const [typed, key, form, expected] of boundForms) {
    await t.test(`${typed}  vs  ${key}  [${form}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
  await t.test('an unworked bound is told to finish the calculation', () => {
    const finish = 'finish the calculation and enter just the result';
    assert.ok(describeFormFeedback('(-\\infty,62+45]', 'decimal').includes(finish));
    assert.ok(describeFormFeedback('p\\ge\\frac34+\\frac16', 'fraction lowest-terms')
      .endsWith(`${finish} as a fraction in lowest terms.`));
    assert.ok(describeFormFeedback('s\\ge\\frac{80000}{0.02}', 'decimal').includes(finish));
    assert.equal(describeFormFeedback('(-\\infty,-\\frac12]', 'decimal'), describeAnswerForm('decimal'));
    assert.equal(describeFormFeedback('p\\ge\\frac{22}{24}', 'fraction lowest-terms'),
      describeAnswerForm('fraction lowest-terms'));
  });
});

// The bare-number key's money and unit rules, per member of a list of bare
// numbers and per bound of an inequality or interval (Elementary Algebra 3,
// September 27, 2026).
const labelledMembers = [
  // [typed, key, options, verdict]
  ['\\$8000, \\$17000', '8000,17000', {}, 'correct'],
  ['\\$8,000, \\$17,000', '8000,17000', {}, 'correct'], // grouping survives the sign
  ['\\$8{,}000, \\$17{,}000', '8000,17000', {}, 'correct'],
  ['-\\$5, \\$-7', '-5,-7', {}, 'correct'],
  ['\\$8000, \\$17000', '8000,17000', { form: 'decimal' }, 'correct'],
  ['\\$17,000, \\$8,000', '8000,17000', { mode: 'unordered' }, 'correct'],
  ['\\$17,000, \\$8,000', '8000,17000', {}, 'incorrect'], // ordered: still in order
  ['\\$8001, \\$17000', '8000,17000', {}, 'incorrect'],
  ['75 mph, 60 mph', '75,60', {}, 'unit'],
  ['75\\text{ mph}, 60', '75,60', {}, 'unit'],
  ['60 mph, 75 mph', '75,60', { mode: 'unordered' }, 'unit'],
  ['\\$8,000, 17,000\\text{ dollars}', '8000,17000', {}, 'unit'],
  ['75 mph, 61 mph', '75,60', {}, 'incorrect'], // a wrong member stays wrong
  ['60 mph, 74 mph', '75,60', { mode: 'unordered' }, 'incorrect'],
  ['75 mph, 60 mph', '75,x', {}, 'incorrect'], // a symbolic member: no unit reading
  ['s\\geq\\$4,000,000', 's\\ge4000000', {}, 'correct'],
  ['s\\geq\\$4,000,000', 's\\ge4000000', { form: 'decimal' }, 'correct'],
  ['(-\\infty,\\$107]', '(-\\infty,107]', { form: 'decimal' }, 'correct'],
  ['s\\geq\\$4,000,001', 's\\ge4000000', {}, 'incorrect'],
];
test('currency signs and unit words on list members and inequality bounds', async (t) => {
  for (const [typed, key, options, expected] of labelledMembers) {
    await t.test(`${typed}  vs  ${key}  ${JSON.stringify(options)}`, () => {
      assert.equal(checkAnswer(typed, key, options), expected);
    });
  }
});

// A system's solution keyed as an ordered pair (Elementary Algebra 5,
// September 27, 2026): a value form reads each coordinate as it would a bare
// number, labelled coordinates are the pair, a unit mark on a right
// coordinate is 'unit', and slope-intercept form means y alone on the left.
const pairKeys = [
  // [typed, key, options, verdict]
  ['(2,\\frac{3}{2})', '(2,\\frac{3}{2})', { form: 'lowest-terms' }, 'correct'],
  ['(2,1+\\frac12)', '(2,\\frac{3}{2})', { form: 'lowest-terms' }, 'form'],
  ['(2,\\frac{6}{4})', '(2,\\frac{3}{2})', { form: 'lowest-terms' }, 'form'],
  ['(2,\\frac{3}{2})', '(2,\\frac{3}{2})', { form: 'fraction lowest-terms' }, 'form'], // `2` fails `fraction`, as a bare 2 does
  ['2', '2', { form: 'fraction lowest-terms' }, 'form'],
  ['(1,2,1+2)', '(1,2,3)', { form: 'lowest-terms' }, 'form'],
  ['x=6, y=1', '(6,1)', {}, 'correct'],
  ['y=1, x=6', '(6,1)', {}, 'correct'], // x, y, z always in that order
  ['(x=6, y=1)', '(6,1)', {}, 'correct'],
  ['\\left(x=6,y=1\\right)', '(6,1)', {}, 'correct'],
  ['a=6, b=1', '(6,1)', {}, 'correct'], // other letters: the order typed
  ['x=6, y=1, z=2', '(6,1,2)', { form: 'decimal' }, 'correct'],
  ['x=1,500, y=2', '(1500,2)', { form: 'decimal' }, 'correct'],
  ['x=1, y=6', '(6,1)', {}, 'incorrect'],
  ['x=6, x=1', '(6,1)', {}, 'incorrect'], // a repeated letter is a set, not a pair
  ['x=2+4, y=1', '(6,1)', { form: 'decimal' }, 'form'],
  ['(22^\\circ,68^\\circ)', '(22,68)', {}, 'unit'],
  ['(22^\\circ,68)', '(22,68)', { form: 'decimal' }, 'unit'],
  ['x=22^\\circ, y=68^\\circ', '(22,68)', {}, 'unit'],
  ['(22^\\circ,67^\\circ)', '(22,68)', {}, 'incorrect'],
  ['(\\$5,\\$7)', '(5,7)', {}, 'correct'],
  ['(\\$5,250, \\$14,000)', '(5250,14000)', { form: 'decimal' }, 'correct'],
  ['(\\$5{,}250,\\$14{,}000)', '(5250,14000)', { form: 'decimal' }, 'correct'],
  ['(5{,}250,14{,}000)', '(5250,14000)', { form: 'decimal' }, 'correct'], // a braced comma is never a separator
  ['(5{,}250,14{,}001)', '(5250,14000)', {}, 'incorrect'],
  ['(-\\infty,1{,}000]', '(-\\infty,1000]', { form: 'decimal' }, 'correct'],
  ['x=-\\frac{2}{3}y-\\frac{2}{3}', 'y=-\\frac{3}{2}x-1', { form: 'slope-intercept-form' }, 'form'],
  ['y=-\\frac{3}{2}x-1', 'y=-\\frac{3}{2}x-1', { form: 'slope-intercept-form' }, 'correct'],
  ['f(x)=-\\frac{3}{2}x-1', 'y=-\\frac{3}{2}x-1', { form: 'slope-intercept-form' }, 'correct'],
  ['C=2m+5', 'C=2m+5', { form: 'slope-intercept-form' }, 'correct'], // the key's own label letter
];
test('ordered-pair keys: forms per coordinate, labelled coordinates, units', async (t) => {
  for (const [typed, key, options, expected] of pairKeys) {
    await t.test(`${typed}  vs  ${key}  ${JSON.stringify(options)}`, () => {
      assert.equal(checkAnswer(typed, key, options), expected);
    });
  }
  await t.test('an unworked labelled coordinate is told to finish the calculation', () => {
    assert.ok(describeFormFeedback('x=2+4, y=1', 'decimal').includes('finish the calculation'));
    assert.ok(describeFormFeedback('(2,1+\\frac12)', 'lowest-terms').includes('finish the calculation'));
  });
});

// `expanded` refuses a term still written as a product of factors, numeral or
// variable, and a power of a parenthesized group — the Distribute and
// special-products steps left unfinished (Elementary Algebra 6.3–6.4,
// September 27, 2026). Plain monomials, binomial factors in a sum, function
// arguments, and uncombined like terms keep passing.
const expandedShapes = [
  ['5x\\cdot x+5x\\cdot4y', '5x^2+20xy', 'expanded', 'form'],
  ['(5x)(x)+20xy', '5x^2+20xy', 'expanded', 'form'],
  ['5x(x)+20xy', '5x^2+20xy', 'expanded', 'form'],
  ['(5x)x+20xy', '5x^2+20xy', 'expanded', 'form'],
  ['5x\\times x+20xy', '5x^2+20xy', 'expanded distributed no-like-terms', 'form'],
  ['(6x)^2-25', '36x^2-25', 'expanded', 'form'],
  ['(3x^2)^2-(4y^3)^2', '9x^4-16y^6', 'expanded', 'form'],
  ['(x+5)^2-3', 'x^2+10x+22', 'expanded', 'form'],
  ['5x^2+20xy', '5x^2+20xy', 'expanded distributed no-like-terms', 'correct'],
  ['-\\frac{1}{2}x^3y+2', '-\\frac{1}{2}x^3y+2', 'expanded', 'correct'],
  ['x(x+5)+2(x+5)', 'x^2+7x+10', 'expanded', 'correct'], // `distributed` owns this
  ['x^2+9x+9x+81', 'x^2+18x+81', 'expanded', 'correct'], // `no-like-terms` owns this
  ['\\frac{1}{2}\\cos(6\\theta)+\\frac{1}{2}\\cos(2\\theta)', '\\frac{1}{2}\\cos(6\\theta)+\\frac{1}{2}\\cos(2\\theta)', 'expanded', 'correct'],
  ['5x\\cdot x', '5x^2', 'single-term', 'form'],
  ['(5x)(x)', '5x^2', 'single-term', 'form'],
];
test('expanded refuses written-out products and group powers', async (t) => {
  for (const [typed, key, form, expected] of expandedShapes) {
    await t.test(`${typed}  vs  ${key}  [${form}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
});

// A parenthesized monomial with a numeral coefficient raised to a power is
// the Power of a Product step undone — refused under `single-fraction` and
// `reduced-fraction` like `\frac{1}{2^3y^3}` (Elementary Algebra 6.5,
// September 27, 2026). A powered binomial factor is a simplified answer.
const groupPowers = [
  ['\\tfrac{\\left(2x^4\\right)^5}{\\left(4x^3\\right)^2 \\left(x^3\\right)^5}', '\\frac{2}{x}', 'single-fraction', 'form'],
  ['\\tfrac{\\left(2x^4\\right)^5}{\\left(4x^3\\right)^2 \\left(x^3\\right)^5}', '\\frac{2}{x}', 'reduced-fraction', 'form'],
  ['\\frac{(3y)^2}{3y}', '3y', 'single-fraction', 'form'],
  ['\\frac{2}{x}', '\\frac{2}{x}', 'single-fraction', 'correct'],
  ['\\frac{49x^6}{81y^2}', '\\frac{49x^6}{81y^2}', 'single-fraction distributed', 'correct'],
  ['\\frac{1}{(x+1)^2}', '\\frac{1}{(x+1)^2}', 'single-fraction reduced-fraction', 'correct'],
];
test('a powered numeral group is unfinished arithmetic under the fraction forms', async (t) => {
  for (const [typed, key, form, expected] of groupPowers) {
    await t.test(`${typed}  vs  ${key}  [${form}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
});

// Under `distributed` and `no-like-terms`, a term's numeral fraction with
// monomial halves is reduced and has integer halves — the quotient-with-
// remainder keys of Elementary Algebra 6.6 (September 27, 2026).
const remainderTerms = [
  ['3c + 1 - \\frac{3}{2c}', '3c + 1 - \\frac{3}{2c}', 'expanded distributed no-like-terms', 'correct'],
  ['3c+1-\\frac{9}{6c}', '3c + 1 - \\frac{3}{2c}', 'expanded distributed no-like-terms', 'form'],
  ['3c+1-\\frac{1.5}{c}', '3c + 1 - \\frac{3}{2c}', 'expanded distributed no-like-terms', 'form'],
  ['\\frac{18c^2}{6c}+\\frac{6c}{6c}-\\frac{9}{6c}', '3c + 1 - \\frac{3}{2c}', 'expanded distributed no-like-terms', 'form'],
  ['\\frac{2}{72}xy+1', '\\frac{1}{36}xy+1', 'no-like-terms', 'form'],
  ['\\frac{2}{72}xy+1', '\\frac{1}{36}xy+1', 'distributed', 'form'],
  ['\\frac{1}{36}xy+1', '\\frac{1}{36}xy+1', 'no-like-terms', 'correct'],
  ['x+5+\\frac{3}{x-2}', 'x+5+\\frac{3}{x-2}', 'no-like-terms', 'correct'], // a rational remainder is not read
];
test('term fractions are reduced under distributed and no-like-terms', async (t) => {
  for (const [typed, key, form, expected] of remainderTerms) {
    await t.test(`${typed}  vs  ${key}  [${form}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
});

// The Elementary Algebra 8–9 re-review (September 27, 2026). Each `form` row
// is value-equal to its key and was graded `correct` before; each `correct`
// row is the simplified writing that must keep passing.
const radicalWriting = [
  // `simplified-radical`: a fraction's numeric content is reduced
  ['\\frac{6\\sqrt{2}}{4}', '\\frac{3\\sqrt{2}}{2}', 'simplified-radical', 'form'],
  ['\\frac{3\\sqrt{2}}{2}', '\\frac{3\\sqrt{2}}{2}', 'simplified-radical', 'correct'],
  ['\\frac{2\\sqrt{3}}{6}', '\\frac{\\sqrt{3}}{3}', 'simplified-radical', 'form'],
  ['\\frac{4+2\\sqrt{5}}{2}', '2+\\sqrt{5}', 'simplified-radical', 'form'], // the printed prompt
  ['2+\\sqrt{5}', '2+\\sqrt{5}', 'simplified-radical', 'correct'],
  ['\\frac{4-2\\sqrt{3}}{8}', '\\frac{2-\\sqrt{3}}{4}', 'simplified-radical', 'form'],
  ['\\frac{2-\\sqrt{3}}{4}', '\\frac{2-\\sqrt{3}}{4}', 'simplified-radical', 'correct'],
  ['\\frac{6(5-\\sqrt{5})}{40}', '\\frac{3(5-\\sqrt{5})}{20}', 'simplified-radical', 'form'],
  ['\\frac{3(5-\\sqrt{5})}{20}', '\\frac{3(5-\\sqrt{5})}{20}', 'simplified-radical', 'correct'],
  ['\\frac{15-3\\sqrt{5}}{20}', '\\frac{3(5-\\sqrt{5})}{20}', 'simplified-radical', 'correct'],
  ['\\frac{6}{4}\\sqrt{2}', '\\frac{3\\sqrt{2}}{2}', 'simplified-radical', 'form'],
  ['\\frac{3}{2}\\sqrt{2}', '\\frac{3\\sqrt{2}}{2}', 'simplified-radical', 'correct'],
  ['\\frac{2\\sqrt[3]{4}}{4}', '\\frac{\\sqrt[3]{4}}{2}', 'simplified-radical', 'form'],
  ['\\frac{\\sqrt[3]{4}}{2}', '\\frac{\\sqrt[3]{4}}{2}', 'simplified-radical', 'correct'],
  // …a sign-only difference is not a defect
  ['-\\frac{\\sqrt{3}}{3}', '\\frac{-\\sqrt{3}}{3}', 'simplified-radical', 'correct'],
  ['\\frac{-\\sqrt{3}}{3}', '-\\frac{\\sqrt{3}}{3}', 'simplified-radical', 'correct'],
  // …and a fraction over 1 is the division by nothing left written
  ['\\frac{5(2+\\sqrt{3})}{1}', '10+5\\sqrt{3}', 'simplified-radical', 'form'],
  ['\\frac{10+5\\sqrt{3}}{1}', '10+5\\sqrt{3}', 'simplified-radical', 'form'],
  ['5(2+\\sqrt{3})', '10+5\\sqrt{3}', 'simplified-radical', 'correct'],
  ['10+5\\sqrt{3}', '10+5\\sqrt{3}', 'simplified-radical', 'correct'],
  // an uncombined radical product below the bar, and a numeral product
  ['\\frac{\\sqrt{3}\\sqrt{5}}{5}', '\\frac{\\sqrt{15}}{5}', 'simplified-radical', 'form'],
  ['\\frac{\\sqrt{15}}{5}', '\\frac{\\sqrt{15}}{5}', 'simplified-radical', 'correct'],
  ['2\\sqrt{2}\\cdot3', '6\\sqrt{2}', 'simplified-radical', 'form'],
  ['2(3\\sqrt{2})', '6\\sqrt{2}', 'simplified-radical', 'form'],
  ['6\\sqrt{2}', '6\\sqrt{2}', 'simplified-radical', 'correct'],
  // the monomial and bare-number keys of 9.1–9.8: written arithmetic, an
  // unmerged variable, a power of a power, like numbers left uncombined
  ['3\\cdot5', '15', 'simplified-radical', 'form'],
  ['3+4', '7', 'simplified-radical', 'form'],
  ['4\\cdot2x', '8x', 'simplified-radical', 'form'],
  ['z^3z^3', 'z^6', 'simplified-radical', 'form'],
  ['z^3\\cdot z^3', 'z^6', 'simplified-radical', 'form'],
  ['(z^3)^2', 'z^6', 'simplified-radical', 'form'],
  ['z^6', 'z^6', 'simplified-radical', 'correct'],
  ['15', '15', 'simplified-radical', 'correct'],
  ['1+2\\sqrt{2}+2', '3+2\\sqrt{2}', 'simplified-radical', 'form'],
  ['\\frac{2\\sqrt{3}+\\sqrt{3}}{4}', '\\frac{3\\sqrt{3}}{4}', 'simplified-radical', 'form'],
  ['2xy\\sqrt[3]{y^2}', '2xy\\sqrt[3]{y^2}', 'simplified-radical', 'correct'],
  ['x\\sqrt{x}', 'x\\sqrt{x}', 'simplified-radical', 'correct'],
  // higher roots and variables under the radical (probed, unchanged)
  ['\\sqrt[3]{16}', '2\\sqrt[3]{2}', 'simplified-radical', 'form'],
  ['2\\sqrt[3]{2}', '2\\sqrt[3]{2}', 'simplified-radical', 'correct'],
  ['\\sqrt{50x^2}', '5x\\sqrt{2}', 'simplified-radical', 'form'],
  ['5x\\sqrt{2}', '5x\\sqrt{2}', 'simplified-radical', 'correct'],
  ['\\sqrt{\\frac{3}{4}}', '\\frac{\\sqrt{3}}{2}', 'simplified-radical', 'form'],
  // `no-like-terms`: a constant and a radical term are unlike
  ['3+2\\sqrt{2}', '3+2\\sqrt{2}', 'no-like-terms', 'correct'],
  ['3+2\\sqrt{2}', '3+2\\sqrt{2}', 'simplified-radical no-like-terms', 'correct'],
  ['3+2\\sqrt{2}', '3+2\\sqrt{2}', 'simplified-radical distributed no-like-terms', 'correct'],
  ['3+2\\sqrt{2}', '3+2\\sqrt{2}', 'expanded simplified-radical no-like-terms', 'correct'],
  ['1+2\\sqrt{2}+2', '3+2\\sqrt{2}', 'no-like-terms', 'form'],
  ['1+2\\sqrt{2}+2', '3+2\\sqrt{2}', 'expanded simplified-radical no-like-terms', 'form'],
  ['3+\\sqrt{2}+\\sqrt{2}', '3+2\\sqrt{2}', 'no-like-terms', 'form'],
  ['2\\sqrt{3}+5\\sqrt{3}', '7\\sqrt{3}', 'no-like-terms', 'form'],
  ['2\\sqrt[3]{2}+5\\sqrt[3]{2}', '7\\sqrt[3]{2}', 'no-like-terms', 'form'],
  ['\\frac{\\sqrt{2}}{2}+\\frac{3\\sqrt{2}}{4}', '\\frac{5\\sqrt{2}}{4}', 'no-like-terms', 'form'],
  ['2x\\sqrt{3}+\\sqrt{3}x', '3x\\sqrt{3}', 'no-like-terms', 'form'],
  ['3+2\\sqrt{2}+5\\sqrt{3}+x\\sqrt{2}', '3+2\\sqrt{2}+5\\sqrt{3}+x\\sqrt{2}', 'no-like-terms', 'correct'],
  ['x\\sqrt{2}+3x', 'x\\sqrt{2}+3x', 'no-like-terms', 'correct'],
  ['\\sqrt{2}+\\sqrt[3]{2}', '\\sqrt{2}+\\sqrt[3]{2}', 'no-like-terms', 'correct'],
  ['2+3i', '2+3i', 'no-like-terms', 'correct'],
  // `distributed` never confused the two
  ['3+2\\sqrt{2}', '3+2\\sqrt{2}', 'distributed', 'correct'],
  // `rational-exponent`: the exponent fraction is in lowest terms
  ['x^{\\frac{2}{4}}', 'x^{\\frac12}', 'rational-exponent', 'form'],
  ['x^{2/4}', 'x^{\\frac12}', 'rational-exponent', 'form'],
  ['x^{-\\frac{2}{4}}', 'x^{-\\frac12}', 'rational-exponent', 'form'],
  ['x^{\\frac{6}{4}}', 'x^{\\frac32}', 'rational-exponent', 'form'],
  ['x^{\\frac{1}{2}}', 'x^{\\frac12}', 'rational-exponent', 'correct'],
  ['x^{\\frac{3}{2}}', 'x^{\\frac32}', 'rational-exponent', 'correct'],
];
test('radical writing: reduced fractions, combined products, unlike constants, reduced exponents', async (t) => {
  for (const [typed, key, form, expected] of radicalWriting) {
    await t.test(`${typed}  vs  ${key}  [${form}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
});

// The pinned engine's N() drops a square root over a symbol (`\sqrt{x}` →
// `x`), and isEqual numericizes first — so a response that dropped the
// radical graded `correct` (Elementary Algebra 9 re-review, September 27,
// 2026). Radicals over symbols are decided by sampling alone.
const droppedRadicals = [
  ['9x', '9\\sqrt{x}', 'simplified-radical', 'incorrect'],
  ['9x', '9\\sqrt{x}', undefined, 'incorrect'],
  ['x', '\\sqrt{x}', undefined, 'incorrect'],
  ['x', 'x^{\\frac12}', undefined, 'incorrect'],
  ['\\sqrt{x}+1', 'x+1', undefined, 'incorrect'],
  ['-p^2\\sqrt{3}', '-p\\sqrt{3p}', 'simplified-radical', 'incorrect'],
  ['x^2', 'x', undefined, 'incorrect'],
  ['2x', 'x', undefined, 'incorrect'],
  ['x^3', '\\sqrt{x}', undefined, 'incorrect'],
  ['x,1', '\\sqrt{x},1', undefined, 'incorrect'],
  ['(x,1)', '(\\sqrt{x},1)', undefined, 'incorrect'],
  ['y=x', 'y=\\sqrt{x}', undefined, 'incorrect'],
  // the chapter assumes variables are nonnegative, so these are the same value
  ['\\sqrt{x^2}', 'x', undefined, 'correct'],
  ['|x|', '\\sqrt{x^2}', undefined, 'correct'],
  ['-x', '\\sqrt{x^2}', undefined, 'incorrect'],
  // …and every true radical identity still grades
  ['-p\\sqrt{3p}', '-p\\sqrt{3p}', 'simplified-radical', 'correct'],
  ['\\sqrt{x}', 'x^{1/2}', undefined, 'correct'],
  ['\\sqrt{64x^2}', '8x', undefined, 'correct'],
  ['\\sqrt{12x}', '2\\sqrt{3x}', undefined, 'correct'],
  ['\\sqrt{x}\\sqrt{y}', '\\sqrt{xy}', undefined, 'correct'],
  ['x\\sqrt{x}', 'x^{3/2}', undefined, 'correct'],
  ['\\frac{\\sqrt{x}}{x}', '\\frac{1}{\\sqrt{x}}', undefined, 'correct'],
  ['5x\\sqrt{2}', '\\sqrt{50x^2}', undefined, 'correct'],
];
test('a response that drops a radical over a variable is not its value', async (t) => {
  for (const [typed, key, form, expected] of droppedRadicals) {
    await t.test(`${typed}  vs  ${key}  [${form ?? 'none'}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
});

// Clearing a variable denominator restates the same relation (Elementary
// Algebra 8.9's inverse-variation keys) — but only a CONSTANT multiple of the
// cleared form is the same relation: an extra variable factor admits new
// solutions.
const clearedDenominators = [
  ['xy=16', 'y=\\frac{16}{x}', 'correct'],
  ['vw=3', 'w=\\frac{3}{v}', 'correct'],
  ['y=\\frac{16}{x}', 'xy=16', 'correct'],
  ['2xy=32', 'y=\\frac{16}{x}', 'correct'],
  ['yx^2=4', 'y=\\frac{4}{x^2}', 'correct'],
  ['10y=3x', 'y=\\frac{3}{10}x', 'correct'],
  ['xy=17', 'y=\\frac{16}{x}', 'incorrect'],
  ['x^2y=16', 'y=\\frac{16}{x}', 'incorrect'],
  ['x^2y=16x', 'y=\\frac{16}{x}', 'incorrect'],
  ['xy=4', 'y=\\frac{4}{x^2}', 'incorrect'],
  ['x^2-3x=0', 'x-3=0', 'incorrect'],
  ['xy=x^2+x', 'y=x+1', 'incorrect'],
];
test('an equation with its variable denominator cleared is the same relation', async (t) => {
  for (const [typed, key, expected] of clearedDenominators) {
    await t.test(`${typed}  vs  ${key}`, () => {
      assert.equal(checkAnswer(typed, key), expected);
    });
  }
});

// Each half of a single fraction is finished: one product, or a sum of plain
// terms — never a sum still holding a grouped product (Elementary Algebra 8.5).
const finishedHalves = [
  ['\\frac{2(x-5)}{3(x+5)+1}', '\\frac{2(x-5)}{3x+16}', 'single-fraction reduced-fraction', 'form'],
  ['\\frac{2(x-5)}{3x+16}', '\\frac{2(x-5)}{3x+16}', 'single-fraction reduced-fraction', 'correct'],
  ['\\frac{2x-10}{3x+16}', '\\frac{2(x-5)}{3x+16}', 'single-fraction reduced-fraction', 'correct'],
  ['\\frac{(x+1)^2+3}{x}', '\\frac{x^2+2x+4}{x}', 'single-fraction', 'form'],
  ['\\frac{3x-6}{5x+10-3}', '\\frac{3x-6}{5x+7}', 'single-fraction', 'form'],
  ['\\frac{(x+1)(x+2)}{x-3}', '\\frac{(x+1)(x+2)}{x-3}', 'single-fraction', 'correct'],
];
test('each half of a single fraction is finished', async (t) => {
  for (const [typed, key, form, expected] of finishedHalves) {
    await t.test(`${typed}  vs  ${key}  [${form}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
});

// An exponent fraction is finished under every simplify-shape token: in lowest
// terms, and never a whole number wearing a fraction bar (Elementary Algebra
// 9.8, September 27, 2026).
const exponentFractions = [
  ['x^{6/3}', 'x^2', 'single-term', 'form'],
  ['x^{\\frac{6}{3}}', 'x^2', 'single-term', 'form'],
  ['x^{2/1}', 'x^2', 'single-term', 'form'],
  ['x^{2/4}', 'x^{1/2}', 'single-term', 'form'],
  ['x^2', 'x^2', 'single-term', 'correct'],
  ['8x^{\\frac{3}{2}}', '8x^{\\frac{3}{2}}', 'single-term', 'correct'],
  ['\\frac{1}{z^{6/3}}', '\\frac{1}{z^2}', 'single-fraction', 'form'],
  ['\\frac{1}{z^{\\frac{6}{3}}}', '\\frac{1}{z^2}', 'single-fraction', 'form'],
  ['\\frac{x^{2/4}}{y}', '\\frac{x^{1/2}}{y}', 'single-fraction', 'form'],
  ['\\frac{1}{z^2}', '\\frac{1}{z^2}', 'single-fraction', 'correct'],
  ['\\frac{x^{1/2}}{y^{3/4}}', '\\frac{x^{1/2}}{y^{3/4}}', 'single-fraction', 'correct'],
  ['\\frac{1}{z^{6/3}}', '\\frac{1}{z^2}', 'single-fraction reduced-fraction', 'form'],
  ['\\frac{1}{z^{6/3}}', '\\frac{1}{z^2}', 'reduced-fraction', 'form'],
  ['x^{6/3}', 'x^2', 'single-power', 'form'],
  ['x^{6/3}', 'x^2', 'rational-exponent', 'form'],
];
test('an exponent fraction is reduced under the simplify-shape tokens', async (t) => {
  for (const [typed, key, form, expected] of exponentFractions) {
    await t.test(`${typed}  vs  ${key}  [${form}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
});

// Higher roots (Elementary Algebra 9.7, September 27, 2026): a key with an
// absolute value or an odd root over a variable puts negative values in
// scope, so a dropped or invented absolute value is a wrong value — while the
// square-root sections keep their nonnegative convention. A perfect power
// left in either half of a fraction radicand still comes out.
const higherRoots = [
  ['2y\\sqrt[4]{3y^2}', '2|y|\\sqrt[4]{3y^2}', 'simplified-radical', 'incorrect'],
  ['2|y|\\sqrt[4]{3y^2}', '2|y|\\sqrt[4]{3y^2}', 'simplified-radical', 'correct'],
  ['\\sqrt[4]{48y^6}', '2|y|\\sqrt[4]{3y^2}', 'simplified-radical', 'form'],
  ['3|p^3|\\sqrt[3]{2p}', '3p^3\\sqrt[3]{2p}', 'simplified-radical', 'incorrect'],
  ['3p^3\\sqrt[3]{2p}', '3p^3\\sqrt[3]{2p}', 'simplified-radical', 'correct'],
  ['\\sqrt[3]{54p^{10}}', '3p^3\\sqrt[3]{2p}', 'simplified-radical', 'form'],
  ['|z|\\sqrt[3]{z^2}', 'z\\sqrt[3]{z^2}', 'simplified-radical', 'incorrect'],
  ['\\tfrac{3|c^3|\\sqrt[3]{4c}}{d^2}', '\\tfrac{3c^3\\sqrt[3]{4c}}{d^2}', 'simplified-radical', 'incorrect'],
  ['\\tfrac{3c^3\\sqrt[3]{4c}}{d^2}', '\\tfrac{3c^3\\sqrt[3]{4c}}{d^2}', 'simplified-radical', 'correct'],
  ['2u\\sqrt[6]{\\frac{2u}{v^3}}', '2|u|\\sqrt[6]{\\tfrac{2u}{v^3}}', 'simplified-radical', 'incorrect'],
  ['|u|\\sqrt[6]{\\frac{128u}{v^3}}', '2|u|\\sqrt[6]{\\tfrac{2u}{v^3}}', 'simplified-radical', 'form'],
  ['\\sqrt[6]{\\tfrac{128u^7}{v^3}}', '2|u|\\sqrt[6]{\\tfrac{2u}{v^3}}', 'simplified-radical', 'form'],
  ['2|u|\\sqrt[6]{\\tfrac{2u}{v^3}}', '2|u|\\sqrt[6]{\\tfrac{2u}{v^3}}', 'simplified-radical', 'correct'],
  // the square-root convention does not flip
  ['\\sqrt{x^2}', 'x', undefined, 'correct'],
  ['x', '\\sqrt{x^2}', undefined, 'correct'],
  ['5x\\sqrt{2}', '\\sqrt{50x^2}', undefined, 'correct'],
  ['x^{1/3}', '\\sqrt[3]{x}', undefined, 'correct'],
];
test('higher roots: negative values in scope, fraction radicands read per half', async (t) => {
  for (const [typed, key, form, expected] of higherRoots) {
    await t.test(`${typed}  vs  ${key}  [${form ?? 'none'}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
});

// A ± response is the set of its two branches (Elementary Algebra 10,
// September 27, 2026): graded against a list key of the same size as a set,
// the key's answerForm required of each branch; any other key is incorrect.
const plusMinus = [
  ['\\pm4', '-4,4', undefined, undefined, 'correct'],
  ['\\pm4', '-4,4', undefined, 'unordered', 'correct'],
  ['x=\\pm4', '-4,4', undefined, undefined, 'correct'],
  ['\\mp4', '-4,4', undefined, undefined, 'correct'],
  ['±4', '-4,4', undefined, undefined, 'correct'],
  ['\\pm{}4', '-4,4', undefined, undefined, 'correct'],
  ['4\\pm2', '2,6', undefined, undefined, 'correct'],
  ['\\pm5', '-4,4', undefined, undefined, 'incorrect'],
  ['4\\pm1', '2,6', undefined, undefined, 'incorrect'],
  ['-4\\pm3\\sqrt{3}', '-4-3\\sqrt{3}, -4+3\\sqrt{3}', undefined, undefined, 'correct'],
  ['-4\\pm3\\sqrt{3}', '-4-3\\sqrt{3}, -4+3\\sqrt{3}', 'simplified-radical', 'unordered', 'correct'],
  ['-4\\pm\\sqrt{27}', '-4-3\\sqrt{3}, -4+3\\sqrt{3}', 'simplified-radical', 'unordered', 'form'],
  ['-4\\pm\\sqrt{27}', '-4-3\\sqrt{3}, -4+3\\sqrt{3}', undefined, 'unordered', 'correct'],
  ['-4\\pm2\\sqrt{3}', '-4-3\\sqrt{3}, -4+3\\sqrt{3}', undefined, 'unordered', 'incorrect'],
  ['\\frac{-3\\pm\\sqrt{201}}{8}', '(-3-\\sqrt{201})/8, (-3+\\sqrt{201})/8', undefined, undefined, 'correct'],
  ['\\frac{-3\\pm\\sqrt{201}}{8}', '(-3-\\sqrt{201})/8, (-3+\\sqrt{201})/8', 'simplified-radical', 'unordered', 'correct'],
  ['\\frac{-6\\pm\\sqrt{804}}{16}', '\\frac{-3-\\sqrt{201}}{8}, \\frac{-3+\\sqrt{201}}{8}', 'simplified-radical', 'unordered', 'form'],
  ['\\frac{-3\\pm\\sqrt{201}}{8}', '\\frac{-3-\\sqrt{201}}{8}, \\frac{-3+\\sqrt{201}}{8}', 'simplified-radical', 'unordered', 'correct'],
  ['\\frac{-3\\pm\\sqrt{202}}{8}', '\\frac{-3-\\sqrt{201}}{8}, \\frac{-3+\\sqrt{201}}{8}', 'simplified-radical', 'unordered', 'incorrect'],
  ['x=\\pm 5\\sqrt{2}', '-5\\sqrt{2}, 5\\sqrt{2}', 'simplified-radical', 'unordered', 'correct'],
  ['\\pm\\sqrt{50}', '-5\\sqrt{2}, 5\\sqrt{2}', 'simplified-radical', 'unordered', 'form'],
  ['\\pm\\sqrt{50}', '-5\\sqrt{2}, 5\\sqrt{2}', undefined, 'unordered', 'correct'],
  ['\\pm\\frac{4}{6}', '-\\frac{2}{3}, \\frac{2}{3}', 'lowest-terms', 'unordered', 'form'],
  ['\\pm\\frac{2}{3}', '-\\frac{2}{3}, \\frac{2}{3}', 'lowest-terms', 'unordered', 'correct'],
  // labelled keys, several ± members, ± inside a pair
  ['\\pm4', 'x=-4, x=4', undefined, 'unordered', 'correct'],
  ['x=\\pm4', 'x=-4, x=4', undefined, 'unordered', 'correct'],
  ['y=\\pm4', 'x=-4, x=4', undefined, 'unordered', 'incorrect'],
  ['\\pm2, \\pm3', '-3,-2,2,3', undefined, 'unordered', 'correct'],
  ['0, \\pm4', '-4,0,4', undefined, 'unordered', 'correct'],
  ['(\\pm4,0)', '(-4,0),(4,0)', undefined, 'unordered', 'correct'],
  // not a list of the expanded size: incorrect as before
  ['\\pm4', '4', undefined, undefined, 'incorrect'],
  ['\\pm4', '-4,0,4', undefined, 'unordered', 'incorrect'],
  ['\\pm4', '[-4,4]', undefined, undefined, 'incorrect'],
  ['\\pm4', '(-4,4)', undefined, undefined, 'incorrect'],
  ['\\frac{-3\\pm\\sqrt{201}}{8}', '\\frac{-3-\\sqrt{201}}{8}', 'simplified-radical', undefined, 'incorrect'],
  ['\\pm\\pm4', '-4,4', undefined, undefined, 'incorrect'],
  // the typed lists these keys already graded
  ['\\frac{4}{6}, 1', '2/3, 1', 'lowest-terms', undefined, 'form'],
  ['\\frac{-3-\\sqrt{201}}{8}, \\frac{-3+\\sqrt{201}}{8}', '(-3-\\sqrt{201})/8, (-3+\\sqrt{201})/8', 'simplified-radical', undefined, 'correct'],
  ['x=-4, x=4', '-4,4', undefined, 'unordered', 'correct'],
];
test('a ± response grades as the set of its two branches', async (t) => {
  for (const [typed, key, form, mode, expected] of plusMinus) {
    await t.test(`${typed}  vs  ${key}  [${form ?? 'none'}${mode ? ` ${mode}` : ''}]`, () => {
      assert.equal(checkAnswer(typed, key, { form, mode }), expected);
    });
  }
});

// A `\cup` of intervals compares interval by interval, so the per-endpoint
// value forms reach a union exactly as they reach one interval, beside a
// bracket or a parenthesis (Intermediate Algebra 2.6, September 27, 2026).
const unionEndpoints = [
  ['(-\\infty,-\\frac{2}{2}]\\cup[2,\\infty)', '(-\\infty,-1]\\cup[2,\\infty)', 'decimal', 'form'],
  ['(-\\infty,-\\frac{2}{2}]\\cup[2,\\infty)', '(-\\infty,-1]\\cup[2,\\infty)', undefined, 'correct'],
  ['(-\\infty,-1]\\cup[\\frac42,\\infty)', '(-\\infty,-1]\\cup[2,\\infty)', 'decimal', 'form'],
  ['(-\\infty,-1]\\cup(\\frac42,\\infty)', '(-\\infty,-1]\\cup(2,\\infty)', 'decimal', 'form'],
  ['(-\\infty,-\\frac{2}{2}]\\cup[2,\\infty)', '(-\\infty,-1]\\cup[2,\\infty)', 'lowest-terms', 'form'],
  ['(-\\infty,-\\frac{1}{2}]\\cup[2,\\infty)', '(-\\infty,-0.5]\\cup[2,\\infty)', 'decimal', 'form'],
  ['[2,\\infty)\\cup(-\\infty,-1]', '(-\\infty,-1]\\cup[2,\\infty)', 'decimal', 'correct'],
  ['(-\\infty,-1]\\cup[2,\\infty)', '(-\\infty,-1]\\cup[2,\\infty)', 'decimal', 'correct'],
  ['(-\\infty,-1]\\cup[3,\\infty)', '(-\\infty,-1]\\cup[2,\\infty)', undefined, 'incorrect'],
  ['(-\\infty,-1)\\cup[2,\\infty)', '(-\\infty,-1]\\cup[2,\\infty)', undefined, 'incorrect'],
  ['(-\\infty,-1]', '(-\\infty,-1]\\cup[2,\\infty)', undefined, 'incorrect'],
  ['[\\frac{4}{2},\\infty)', '[2,\\infty)', 'decimal', 'form'],
  ['(-\\infty,\\frac{4}{2}]', '(-\\infty,2]', 'decimal', 'form'],
];
test('a union of intervals grades endpoint by endpoint', async (t) => {
  for (const [typed, key, form, expected] of unionEndpoints) {
    await t.test(`${typed}  vs  ${key}  [${form ?? 'none'}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
});

// The right solution set in the other notation is 'form'; a wrong set stays
// incorrect; an inequality key is compared by its set, so a chain's lower
// bound counts (Intermediate Algebra 2.5–2.7, September 27, 2026).
const solutionSets = [
  ['x\\le-0.5', '(-\\infty,-0.5]', undefined, 'form'],
  ['x\\le-0.5', '(-\\infty,-0.5]', 'decimal', 'form'],
  ['-0.5\\ge x', '(-\\infty,-0.5]', undefined, 'form'],
  ['y\\le-\\frac12', '(-\\infty,-0.5]', undefined, 'form'],
  ['x<-0.5', '(-\\infty,-0.5]', undefined, 'incorrect'],
  ['x\\le-0.4', '(-\\infty,-0.5]', undefined, 'incorrect'],
  ['x\\ge-0.5', '(-\\infty,-0.5]', undefined, 'incorrect'],
  ['-1\\le x<4', '[-1,4)', undefined, 'form'],
  ['4>x\\geq-1', '[-1,4)', undefined, 'form'],
  ['x\\ge-1\\land x<4', '[-1,4)', undefined, 'form'],
  ['x\\ge-1\\text{ and }x<4', '[-1,4)', undefined, 'form'],
  ['-1<x<4', '[-1,4)', undefined, 'incorrect'],
  ['-1\\le x>4', '[-1,4)', undefined, 'incorrect'],
  ['2<x<5', '(2,5)', undefined, 'form'],
  ['x\\le-1\\lor x\\ge2', '(-\\infty,-1]\\cup[2,\\infty)', undefined, 'form'],
  ['x\\ge2\\text{ or }x\\le-1', '(-\\infty,-1]\\cup[2,\\infty)', undefined, 'form'],
  ['x<-1\\text{ or }x\\ge2', '(-\\infty,-1]\\cup[2,\\infty)', undefined, 'incorrect'],
  ['x<4-\\sqrt{2}\\lor x>4+\\sqrt{2}', '(-\\infty,4-\\sqrt{2})\\cup(4+\\sqrt{2},\\infty)', undefined, 'form'],
  ['x<2.586\\lor x>5.414', '(-\\infty,4-\\sqrt{2})\\cup(4+\\sqrt{2},\\infty)', undefined, 'incorrect'],
  // the converse: an interval typed for an inequality key
  ['(-\\infty,-0.5]', 'x\\le-0.5', undefined, 'form'],
  ['[-1,4)', '-1\\le x<4', undefined, 'form'],
  ['(-\\infty,-0.5)', 'x\\le-0.5', undefined, 'incorrect'],
  // inequality keys decided by the set
  ['-2\\le x<4', '-1\\le x<4', undefined, 'incorrect'],
  ['-1\\le x<4', '-1\\le x<4', undefined, 'correct'],
  ['4>x\\ge-1', '-1\\le x<4', undefined, 'correct'],
  ['x\\ge-1\\land x<4', '-1\\le x<4', undefined, 'correct'],
  ['-4<q', 'q>-4', 'decimal', 'correct'],
  ['q>-\\frac{8}{2}', 'q>-4', 'decimal', 'form'],
  ['p>-4', 'q>-4', 'decimal', 'incorrect'],
  ['s\\geq\\$4,000,000', 's\\geq4000000', 'decimal', 'correct'],
  // outside the reading: graded as before
  ['y\\ge-2x+3', 'y\\geq-2x+3', undefined, 'correct'],
  ['6 < \\sqrt{38} < 7', '6 < \\sqrt{38} < 7', undefined, 'correct'],
  ['1<x<6', '(6,1)', undefined, 'incorrect'],
  ['x=6, y=1', '(6,1)', undefined, 'correct'],
  // the set of the reals, by its name (Calculus Volume 3 §4.1, December 24, 2026)
  ['\\mathbb{R}', '(-\\infty,\\infty)', undefined, 'form'],
];
test('a solution set is read in inequality and interval notation alike', async (t) => {
  for (const [typed, key, form, expected] of solutionSets) {
    await t.test(`${typed}  vs  ${key}  [${form ?? 'none'}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
});

// A domain written by its excluded points (Calculus Volume 1, Chapter 1,
// December 13, 2026). The key is the interval notation: a key written with
// the not-equal sign is not read as a set by the other notations.
const excludedPoints = [
  ['x\\ne4', '(-\\infty,4)\\cup(4,\\infty)', undefined, 'form'],
  ['x\\neq 4', '(-\\infty,4)\\cup(4,\\infty)', undefined, 'form'],
  ['x≠4', '(-\\infty,4)\\cup(4,\\infty)', undefined, 'form'],
  ['x\\ne\\frac{5}{2}', '(-\\infty,\\frac{5}{2})\\cup(\\frac{5}{2},\\infty)', 'lowest-terms', 'form'],
  ['x\\ne0,-4', '(-\\infty,-4)\\cup(-4,0)\\cup(0,\\infty)', undefined, 'form'],
  ['x\\ne-4,0', '(-\\infty,-4)\\cup(-4,0)\\cup(0,\\infty)', undefined, 'form'],
  ['x\\ne5', '(-\\infty,4)\\cup(4,\\infty)', undefined, 'incorrect'],
  ['x\\ne\\pm3', '(-\\infty,-3)\\cup(-3,3)\\cup(3,\\infty)', undefined, 'form'],
  ['x≠±3', '(-\\infty,-3)\\cup(-3,3)\\cup(3,\\infty)', undefined, 'form'],
  ['x\\ne\\pm\\frac{1}{2}', '(-\\infty,-\\frac{1}{2})\\cup(-\\frac{1}{2},\\frac{1}{2})\\cup(\\frac{1}{2},\\infty)', 'lowest-terms', 'form'],
  ['x\\ne\\pm3', '-3,3', undefined, 'incorrect'],
  ['x\\ne\\pm2', '(-\\infty,-3)\\cup(-3,3)\\cup(3,\\infty)', undefined, 'incorrect'],
  ['x\\ne\\pm3', '(-\\infty,3)\\cup(3,\\infty)', undefined, 'incorrect'],
  ['x\\ne0', '(-\\infty,-4)\\cup(-4,0)\\cup(0,\\infty)', undefined, 'incorrect'],
  ['x\\ne4', '(-\\infty,\\infty)', undefined, 'incorrect'],
  ['x\\ne4', '(-\\infty,4]', undefined, 'incorrect'],
  ['4\\ne x', '(-\\infty,4)\\cup(4,\\infty)', undefined, 'incorrect'],
  ['(-\\infty,4)\\cup(4,\\infty)', '(-\\infty,4)\\cup(4,\\infty)', undefined, 'correct'],
  ['x\\ne4', 'x\\ne4', undefined, 'correct'],
  ['x\\ne3', 'x\\ne4', undefined, 'incorrect'],
];
test('a domain written by its excluded points is read as its set', async (t) => {
  for (const [typed, key, form, expected] of excludedPoints) {
    await t.test(`${typed}  vs  ${key}  [${form ?? 'none'}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
  assert.equal(describeFormFeedback('x\\ne4', '', '(-\\infty,4)\\cup(4,\\infty)'), 'That solution set is right — now write it in interval notation.');
});

test('the notation miss is named in the feedback', () => {
  assert.equal(describeFormFeedback('x\\le-0.5', '', '(-\\infty,-0.5]'), 'That solution set is right — now write it in interval notation.');
  assert.equal(describeFormFeedback('x\\le-\\frac12', 'decimal', '(-\\infty,-0.5]'), 'That solution set is right — now write it in interval notation.');
  assert.equal(describeFormFeedback('[-1,4)', undefined, '-1\\le x<4'), 'That solution set is right — now write it as an inequality.');
  // a list's members and a ± response's branches are each one number
  assert.equal(describeFormFeedback('\\frac{4}{6}, 1', 'lowest-terms', '2/3, 1'), describeAnswerForm('lowest-terms'));
  assert.equal(describeFormFeedback('\\pm\\frac{4}{6}', 'lowest-terms', '-2/3, 2/3'), describeAnswerForm('lowest-terms'));
  assert.ok(describeFormFeedback('1+1, 3', 'decimal', '2,3').includes('finish the calculation'));
  assert.equal(describeFormFeedback('(p-\\frac{2}{12})^2', 'factored'), 'That value is right and it is factored — now reduce each fraction in it to lowest terms.');
});

// `factored` requires a numeral fraction inside a factor to be reduced
// (Elementary Algebra 10.2, September 27, 2026).
const factoredFractions = [
  ['(p-\\frac{2}{12})^2', '(p-\\frac{1}{6})^2', 'factored', 'form'],
  ['(p-\\frac{2}{12})^2', '(p-\\frac{1}{6})^2', 'factored-completely', 'form'],
  ['(p-\\frac{1}{6})^2', '(p-\\frac{1}{6})^2', 'factored', 'correct'],
  ['\\left(p-\\frac16\\right)^2', '(p-\\frac{1}{6})^2', 'factored', 'correct'],
  ['(p-\\frac{6}{1})^2', '(p-6)^2', 'factored', 'form'],
  ['\\frac{2}{4}(x+4)', '\\frac{1}{2}(x+4)', 'factored', 'form'],
  ['\\frac{1}{2}(x+4)', '\\frac{1}{2}(x+4)', 'factored', 'correct'],
  ['(x+\\frac{3}{2})^2', '(x+\\frac{3}{2})^2', 'factored', 'correct'],
  ['p^2-\\frac{1}{3}p+\\frac{1}{36}', '(p-\\frac{1}{6})^2', 'factored', 'form'],
];
test('a numeral fraction inside a factor is reduced', async (t) => {
  for (const [typed, key, form, expected] of factoredFractions) {
    await t.test(`${typed}  vs  ${key}  [${form}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
});

// `lowest-terms` reduces the sign too: at most one minus, never in the
// denominator — on a bare fraction, an inequality bound, an interval
// endpoint, a list member alike (Intermediate Algebra 2.5, September 27, 2026).
const reducedSigns = [
  ['\\frac{-23}{-4}', '\\frac{23}{4}', 'lowest-terms', 'form'],
  ['-\\frac{-23}{4}', '\\frac{23}{4}', 'lowest-terms', 'form'],
  ['\\frac{23}{-4}', '-\\frac{23}{4}', 'lowest-terms', 'form'],
  ['\\frac{23}{-4}', '-\\frac{23}{4}', 'fraction lowest-terms', 'form'],
  ['\\frac{-23}{4}', '-\\frac{23}{4}', 'lowest-terms', 'correct'],
  ['-\\frac{23}{4}', '-\\frac{23}{4}', 'lowest-terms', 'correct'],
  ['\\frac{23}{4}', '\\frac{23}{4}', 'lowest-terms', 'correct'],
  ['\\frac{-23}{-4}', '\\frac{23}{4}', 'fraction', 'correct'],
  ['q\\le\\frac{-23}{-4}', 'q\\leq\\frac{23}{4}', 'lowest-terms', 'form'],
  ['q\\le\\frac{-23}{-4}', 'q\\leq\\frac{23}{4}', 'fraction lowest-terms', 'form'],
  ['q\\le\\frac{23}{4}', 'q\\leq\\frac{23}{4}', 'fraction lowest-terms', 'correct'],
  ['(-\\infty,\\frac{-23}{-4}]', '(-\\infty,\\frac{23}{4}]', 'lowest-terms', 'form'],
  ['\\frac{-23}{-4}, 1', '\\frac{23}{4}, 1', 'lowest-terms', 'form'],
  // the converse notation miss on a value-form key
  ['(-4,\\infty)', 'q>-4', 'decimal', 'form'],
];
test('lowest terms reduces the sign as well as the halves', async (t) => {
  for (const [typed, key, form, expected] of reducedSigns) {
    await t.test(`${typed}  vs  ${key}  [${form}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
});

// A key that is one numeral fraction or mixed number takes the unit rule a
// bare-number key does (Elementary Algebra knowledge check 1–5, September 27,
// 2026): the right value with a unit word is 'unit', a wrong one 'incorrect'.
const fractionUnits = [
  ['\\frac{1}{6}\\text{ hours}', '\\frac{1}{6}', 'fraction lowest-terms', 'unit'],
  ['\\frac{1}{6}\\text{ hours}', '\\tfrac{1}{6}', undefined, 'unit'],
  ['\\frac{1}{6}hours', '\\frac{1}{6}', undefined, 'unit'],
  ['-\\frac{3}{4}\\text{ feet}', '-\\frac{3}{4}', undefined, 'unit'],
  ['2\\frac{1}{2}\\text{ hours}', '2\\frac{1}{2}', undefined, 'unit'],
  ['2\\frac{1}{2}\\text{ hours}', '2\\frac{1}{2}', 'mixed-number', 'unit'],
  ['\\frac{1}{5}\\text{ hours}', '\\frac{1}{6}', 'fraction lowest-terms', 'incorrect'],
  ['2\\frac{1}{3}\\text{ hours}', '2\\frac{1}{2}', undefined, 'incorrect'],
  ['\\frac{1}{6}x', '\\frac{1}{6}', undefined, 'incorrect'],
  ['\\frac{1}{6}', '\\frac{1}{6}', 'fraction lowest-terms', 'correct'],
  ['0.5\\text{ hours}', '0.5', 'decimal', 'unit'],
];
test('a fraction or mixed-number key reports a unit word as unit', async (t) => {
  for (const [typed, key, form, expected] of fractionUnits) {
    await t.test(`${typed}  vs  ${key}  [${form ?? 'none'}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
});

// `slope-intercept-form` is finished writing: one constant term, no numeral
// work, every fraction reduced (Elementary Algebra knowledge check 1–5,
// September 27, 2026).
const slopeInterceptFinished = [
  ['y=\\frac{1}{2}x+1-5', 'y=\\frac{1}{2}x-4', 'slope-intercept-form', 'form'],
  ['\\frac{1}{2}x+1-5', '\\frac{1}{2}x-4', 'slope-intercept-form no-like-terms', 'form'],
  ['y=\\frac{2}{4}x-4', 'y=\\frac{1}{2}x-4', 'slope-intercept-form', 'form'],
  ['y=\\frac{2x}{4}-4', 'y=\\frac{1}{2}x-4', 'slope-intercept-form', 'form'],
  ['y=2\\cdot3x-1', 'y=6x-1', 'slope-intercept-form', 'form'],
  ['y=\\frac{1}{2}x-\\frac{8}{2}', 'y=\\frac{1}{2}x-4', 'slope-intercept-form', 'form'],
  ['y=\\frac{1}{2}x-4', 'y=\\frac{1}{2}x-4', 'slope-intercept-form', 'correct'],
  ['y=-4+\\frac12x', 'y=\\frac{1}{2}x-4', 'slope-intercept-form', 'correct'],
  ['y=\\frac{x}{2}-4', 'y=\\frac{1}{2}x-4', 'slope-intercept-form', 'correct'],
  ['y=0.5x-4', 'y=\\frac{1}{2}x-4', 'slope-intercept-form', 'correct'],
  ['y=\\frac{5}{2}x-\\frac{13}{2}', 'y=\\frac{5}{2}x-\\frac{13}{2}', 'slope-intercept-form', 'correct'],
  ['y=x', 'y=x', 'slope-intercept-form', 'correct'],
  ['y=-3x', 'y=-3x', 'slope-intercept-form', 'correct'],
];
test('slope-intercept form is one constant term with reduced numerals', async (t) => {
  for (const [typed, key, form, expected] of slopeInterceptFinished) {
    await t.test(`${typed}  vs  ${key}  [${form}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
});

// Every number a line form writes is finished: the parse has already
// evaluated the slope formula, so `y=\frac{-3-1}{1-(-2)}x` graded `correct`
// under `slope-intercept-form` and `point-slope-form` (Intermediate Algebra
// 3.3, September 28, 2026). Numeral-only fraction halves are one integer, the
// denominator unsigned; a numeral-only group is one finished numeral; a sum
// writes one numeral term. The substituted point `y-(-3)` stays point-slope.
const lineNumeralsFinished = [
  // slope-intercept-form: refused
  ['y=\\frac{-3-1}{1-(-2)}x', 'y=-\\frac{4}{3}x', 'slope-intercept-form', 'form'],
  ['y=\\frac{1}{3}x-\\frac{1+9}{3}', 'y=\\frac13x-\\frac{10}{3}', 'slope-intercept-form', 'form'],
  ['y=(2+1)x-4', 'y=3x-4', 'slope-intercept-form', 'form'],
  ['y=\\frac{4}{-3}x', 'y=-\\frac43x', 'slope-intercept-form', 'form'],
  ['y=\\frac{-4}{-3}x', 'y=\\frac43x', 'slope-intercept-form', 'form'],
  ['y=\\frac{4x}{-3}', 'y=-\\frac43x', 'slope-intercept-form', 'form'],
  ['y=-\\frac{-4}{3}x', 'y=\\frac43x', 'slope-intercept-form', 'form'],
  ['y=2x-(-3)', 'y=2x+3', 'slope-intercept-form', 'form'],
  ['y=2x+(-3)', 'y=2x-3', 'slope-intercept-form', 'form'],
  ['\\frac{-3-1}{3}x+2', '-\\frac{4}{3}x+2', 'slope-intercept-form no-like-terms', 'form'],
  // slope-intercept-form: still correct
  ['y=\\frac{-4}{3}x', 'y=-\\frac43x', 'slope-intercept-form', 'correct'],
  ['y=-\\frac{4x}{3}', 'y=-\\frac43x', 'slope-intercept-form', 'correct'],
  ['y=\\frac{-4x}{3}', 'y=-\\frac43x', 'slope-intercept-form', 'correct'],
  ['y=\\frac13x-3\\frac13', 'y=\\frac13x-\\frac{10}{3}', 'slope-intercept-form', 'correct'],
  ['y=\\frac{1}{3}x-\\frac{10}{3}', 'y=\\frac13x-\\frac{10}{3}', 'slope-intercept-form', 'correct'],
  ['y=-\\frac{3}{2}x+\\frac{1}{2}', 'y=-\\frac{3}{2}x+\\frac{1}{2}', 'slope-intercept-form', 'correct'],
  ['y=0.5x+1.25', 'y=\\frac12x+\\frac54', 'slope-intercept-form', 'correct'],
  ['y=(-3)x+2', 'y=-3x+2', 'slope-intercept-form', 'correct'],
  ['y=-x', 'y=-x', 'slope-intercept-form', 'correct'],
  ['y=x', 'y=x', 'slope-intercept-form', 'correct'],
  ['y=5', 'y=5', 'slope-intercept-form', 'correct'],
  ['-\\frac{4}{3}x+2', '-\\frac{4}{3}x+2', 'slope-intercept-form no-like-terms', 'correct'],
  // point-slope-form: refused
  ['y=\\frac{-3-1}{1-(-2)}x', 'y=-\\frac{4}{3}x', 'point-slope-form', 'form'],
  ['y-(-3)=\\frac{1-(-3)}{2}(x-2)', 'y+3=2(x-2)', 'point-slope-form', 'form'],
  ['y+3=\\frac{4}{2}(x-2)', 'y+3=2(x-2)', 'point-slope-form', 'form'],
  ['y+3=(1+1)(x-2)', 'y+3=2(x-2)', 'point-slope-form', 'form'],
  ['y+3=2(x-(1+1))', 'y+3=2(x-2)', 'point-slope-form', 'form'],
  ['y-(1-4)=2(x-2)', 'y+3=2(x-2)', 'point-slope-form', 'form'],
  ['y+3=2(x-3+1)', 'y+3=2(x-2)', 'point-slope-form', 'form'],
  ['y+1+2=2(x-2)', 'y+3=2(x-2)', 'point-slope-form', 'form'],
  ['y+3=\\frac{2}{-1}(x-2)', 'y+3=-2(x-2)', 'point-slope-form', 'form'],
  ['y-4=\\frac{1}{-2}(x+1)', 'y-4=-\\frac{1}{2}(x+1)', 'point-slope-form', 'form'],
  ['y-4=\\frac{x+1}{-2}', 'y-4=-\\frac{1}{2}(x+1)', 'point-slope-form', 'form'],
  ['y-4=2\\cdot3(x+1)', 'y-4=6(x+1)', 'point-slope-form', 'form'],
  ['y-4=2^2(x+1)', 'y-4=4(x+1)', 'point-slope-form', 'form'],
  // point-slope-form: still correct — the substituted point is the shape
  ['y-(-3)=2(x-2)', 'y+3=2(x-2)', 'point-slope-form', 'correct'],
  ['y+3=2(x-2)', 'y+3=2(x-2)', 'point-slope-form', 'correct'],
  ['y-4=-\\frac{1}{2}(x-(-1))', 'y-4=-\\frac{1}{2}(x+1)', 'point-slope-form', 'correct'],
  ['y-4=\\frac{-1}{2}(x+1)', 'y-4=-\\frac{1}{2}(x+1)', 'point-slope-form', 'correct'],
  ['y-4=-\\frac{x+1}{2}', 'y-4=-\\frac{1}{2}(x+1)', 'point-slope-form', 'correct'],
  ['f(x)-4=-\\frac{1}{2}(x-(-1))', 'y-4=-\\frac{1}{2}(x+1)', 'point-slope-form', 'correct'],
  // line-standard-form: sign work left undone
  ['x+y\\ge\\frac{6}{-2}', 'x+y\\ge-3', 'line-standard-form', 'form'],
  ['x+y\\ge\\frac{-6}{-2}', 'x+y\\ge3', 'line-standard-form', 'form'],
  ['x+y=-\\frac{-6}{2}', 'x+y=3', 'line-standard-form', 'form'],
  ['x+y=\\frac{-3}{2}', 'x+y=-\\frac32', 'line-standard-form', 'correct'],
  ['x+y\\ge-3', 'x+y\\ge-3', 'line-standard-form', 'correct'],
];
test('a line form writes every number finished', async (t) => {
  for (const [typed, key, form, expected] of lineNumeralsFinished) {
    await t.test(`${typed}  vs  ${key}  [${form}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
});

// A function label whose argument is an expression, or which is itself an
// expression of applications, is the quantity the ask named and is stripped
// when the key writes no `=` (Intermediate Algebra 3.5, September 28, 2026).
const expressionLabels = [
  ['g(m^2)=4m^2-7', '4m^2-7', 'expanded distributed no-like-terms', 'correct'],
  ['g(m^2)=4m^2-8', '4m^2-7', 'expanded distributed no-like-terms', 'incorrect'],
  ['g\\left(m^2\\right)=4m^2-7', '4m^2-7', undefined, 'correct'],
  ['f(x+2)=x^2+4x+4', 'x^2+4x+4', 'expanded', 'correct'],
  ['f(x+2)=(x+2)^2', 'x^2+4x+4', 'expanded', 'form'],
  ['f(x)+f(2)=x^2+4', 'x^2+4', undefined, 'correct'],
  ['f(x)+f(2)=x^2+4', 'x^2+5', undefined, 'incorrect'],
  ['h(x)+h(1)=2x+4', '2x+4', undefined, 'correct'],
  ['-f(x)=-x^2+3', '-x^2+3', undefined, 'correct'],
  ['h(f(-2))=5', '5', undefined, 'correct'],
  ['f(x)\\cdot g(x)=x^2-1', 'x^2-1', undefined, 'correct'],
  // a name inside its own argument is a product, not an application
  ['x(x+2)=15', '15', undefined, 'incorrect'],
  // a key that is an equation is compared as the equation it is
  ['x(x+3)=15', 'x(x+2)=15', 'translation', 'incorrect'],
  ['x(x+2)=15', 'x(x+2)=15', 'translation', 'correct'],
  // a second `=` is not a label
  ['g(m^2)=4m^2-7=0', '4m^2-7', undefined, 'incorrect'],
  // a combined function's name, as the books print every function-arithmetic
  // answer (Intermediate Algebra 5.1 and 5.3, October 3, 2026)
  ['(f+g)(x)=3x^2-6x-3', '3x^2-6x-3', 'distributed no-like-terms', 'correct'],
  ['(f+g)(x)=3x^2-6x-2', '3x^2-6x-3', 'distributed no-like-terms', 'incorrect'],
  ['(f+g)(x)=(x^2-1)+(2x^2-6x-2)', '3x^2-6x-3', 'distributed no-like-terms', 'form'],
  ['(f-g)(-2)=17', '17', 'decimal', 'correct'],
  ['(f-g)(-2)=4+13', '17', 'decimal', 'form'],
  ['(f\\cdot g)(2)=-9', '-9', 'decimal', 'correct'],
  ['(fg)(x)=x^2-1', 'x^2-1', 'expanded distributed no-like-terms', 'correct'],
  ['\\left(\\frac{f}{g}\\right)(x)=x+1', 'x+1', undefined, 'correct'],
  // a product of binomials is not a combined name: its letters are in the argument
  ['(x+1)(x-1)=x^2-1', 'x^2-1', undefined, 'incorrect'],
];
test('an expression-valued function label is stripped against a value key', async (t) => {
  for (const [typed, key, form, expected] of expressionLabels) {
    await t.test(`${typed}  vs  ${key}  [${form ?? 'none'}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
});

// An inequality in two or more variables is its half-plane: the same when one
// difference is a positive multiple of the other with the same strictness
// (Elementary Algebra knowledge check 1–5, September 27, 2026). A pinned
// writing is the answerForm's: `solved:y`, `line-standard-form`.
const halfPlanes = [
  ['x\\ge2y+6', 'x-2y\\geq6', undefined, 'correct'],
  ['3y\\ge2x-9', 'y\\geq\\frac{2}{3}x-3', undefined, 'correct'],
  ['-2x+3\\le y', 'y\\geq-2x+3', undefined, 'correct'],
  ['2y\\ge-4x+6', 'y\\geq-2x+3', undefined, 'correct'],
  ['-y\\le2x-3', 'y\\geq-2x+3', undefined, 'correct'],
  ['13y+10x\\ge260', '10x+13y\\geq260', undefined, 'correct'],
  ['-10x-13y\\le-260', '10x+13y\\geq260', undefined, 'correct'],
  ['y\\ge20-\\frac{10}{13}x', '10x+13y\\geq260', undefined, 'correct'],
  ['y\\ge-2x+4', 'y\\geq-2x+3', undefined, 'incorrect'],
  ['y>-2x+3', 'y\\geq-2x+3', undefined, 'incorrect'],
  ['y\\le-2x+3', 'y\\geq-2x+3', undefined, 'incorrect'],
  ['-10x-13y\\ge-260', '10x+13y\\geq260', undefined, 'incorrect'],
  ['10a+13b\\ge260', '10x+13y\\geq260', undefined, 'incorrect'],
  ['x-2y\\ge\\frac{12}{2}', 'x-2y\\geq6', 'decimal', 'form'],
  // a one-variable key is a solution set, never a scaled half-line
  ['2q>-8', 'q>-4', undefined, 'incorrect'],
  // the pinned writings
  ['2x+y\\ge3', 'y\\geq-2x+3', 'solved:y', 'form'],
  ['y\\ge-2x+3', 'y\\geq-2x+3', 'solved:y', 'correct'],
  ['-2x+3\\le y', 'y\\geq-2x+3', 'solved:y', 'correct'],
  ['y\\ge3-x', 'x+y\\geq3', 'line-standard-form', 'form'],
  ['x+y\\ge3', 'x+y\\geq3', 'line-standard-form', 'correct'],
  ['3\\le y+x', 'x+y\\geq3', 'line-standard-form', 'correct'],
  ['x-2y\\geq6', 'x-2y\\geq6', 'line-standard-form decimal', 'correct'],
  ['10x+17.5y\\geq280', '10x+17.5y\\geq280', 'line-standard-form', 'correct'],
  ['2x-3=y', '2x-y=3', 'line-standard-form', 'form'],
  ['2x-y=3', '2x-y=3', 'line-standard-form', 'correct'],
];
test('a two-variable inequality grades as its half-plane', async (t) => {
  for (const [typed, key, form, expected] of halfPlanes) {
    await t.test(`${typed}  vs  ${key}  [${form ?? 'none'}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
});

// A negative power over a symbol times a non-terminating rational hung the
// engine's isEqual against ANY comparand (Elementary Algebra knowledge check
// 6–10, September 27, 2026); it is decided by sampling. Each row runs in a
// child process with a timeout, so a regression fails instead of freezing.
const negativePowerHangs = [
  ['(6u)^{-3}', '\\frac{1}{216u^3}', 'single-fraction', 'form'],
  ['(6u)^{-3}', '\\frac{1}{216u^3}', undefined, 'correct'],
  ['(6x)^{-3}', '\\frac{1}{216x^3}', undefined, 'correct'],
  ['(6u)^{-2}', '\\frac{1}{36u^2}', undefined, 'correct'],
  ['(3u)^{-2}', '\\frac{1}{9u^2}', 'single-fraction', 'form'],
  ['6^{-3}u^{-3}', '\\frac{1}{216u^3}', undefined, 'correct'],
  ['\\frac{1}{216u^3}', '(6u)^{-3}', undefined, 'correct'],
  ['(6u)^{-3}', '\\frac{1}{216u^4}', undefined, 'incorrect'],
  ['(6u)^{-3}', 'x', undefined, 'incorrect'],
];
test('a negative power over a symbol terminates with the right verdict', async (t) => {
  const { spawnSync } = await import('node:child_process');
  const module = new URL('./check-answer.mjs', import.meta.url).href;
  for (const [typed, key, form, expected] of negativePowerHangs) {
    await t.test(`${typed}  vs  ${key}  [${form ?? 'none'}]`, () => {
      const script = `import(${JSON.stringify(module)}).then((m) => process.stdout.write(m.checkAnswer(${JSON.stringify(typed)}, ${JSON.stringify(key)}, { form: ${JSON.stringify(form ?? '')} })))`;
      const run = spawnSync(process.execPath, ['-e', script], { encoding: 'utf8', timeout: 20000 });
      assert.equal(run.signal, null, 'grading did not finish within 20 s');
      assert.equal(run.stdout, expected);
    });
  }
});

// `single-fraction` writes each variable once per term of each half
// (Elementary Algebra knowledge check 6–10, September 27, 2026).
const repeatedBases = [
  ['\\frac{1}{q^4q^5}', '\\frac{1}{q^9}', 'single-fraction', 'form'],
  ['\\frac{q^2q}{3}', '\\frac{q^3}{3}', 'single-fraction', 'form'],
  ['\\frac{1}{q^9}', '\\frac{1}{q^9}', 'single-fraction', 'correct'],
  ['\\frac{x(x+2)}{x-3}', '\\frac{x(x+2)}{x-3}', 'single-fraction', 'correct'],
  ['\\frac{3xy^2}{5z}', '\\frac{3xy^2}{5z}', 'single-fraction', 'correct'],
];
test('a single fraction writes each variable once per term', async (t) => {
  for (const [typed, key, form, expected] of repeatedBases) {
    await t.test(`${typed}  vs  ${key}  [${form}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
});

// Intermediate Algebra chapters 8–10 re-review (October 3, 2026). Each row
// pairs the gap with the neighbours that must not move: the wrong value
// still `incorrect`, the half-worked line still `form`.
const intermediateAlgebra8to10 = [
  // 8.2 — an even root of a negative radicand is outside the domain at a
  // negative sample point; the engine read `\sqrt[4]{-2.47}` as real.
  ['x\\sqrt[4]{x}', '|x|\\sqrt[4]{x}', undefined, 'correct'],
  ['2xy^2\\sqrt[4]{2x}', '2|x|y^2\\sqrt[4]{2x}', undefined, 'correct'],
  ['x\\sqrt{x}', '|x|\\sqrt{x}', undefined, 'correct'],
  ['x', '|x|', undefined, 'incorrect'],
  ['x\\sqrt[4]{x^2}', '|x|\\sqrt[4]{x^2}', undefined, 'incorrect'],
  ['2y\\sqrt[4]{3y^2}', '2|y|\\sqrt[4]{3y^2}', undefined, 'incorrect'],
  ['x^2\\sqrt[4]{x}', '|x|\\sqrt[4]{x}', undefined, 'incorrect'],
  // 8.1 — an estimate chain's given middle is exempt from a value form.
  ['6<\\sqrt{38}<7', '6<\\sqrt{38}<7', 'decimal', 'correct'],
  ['7>\\sqrt{38}>6', '6<\\sqrt{38}<7', 'decimal', 'correct'],
  ['\\sqrt{36}<\\sqrt{38}<\\sqrt{49}', '6<\\sqrt{38}<7', 'decimal', 'form'],
  ['5+1<\\sqrt{38}<7', '6<\\sqrt{38}<7', 'decimal', 'form'],
  ['5<\\sqrt{38}<7', '6<\\sqrt{38}<7', 'decimal', 'incorrect'],
  ['4<\\sqrt[3]{71}<5', '4<\\sqrt[3]{71}<5', 'decimal', 'correct'],
  ['\\sqrt[3]{64}<\\sqrt[3]{71}<\\sqrt[3]{125}', '4<\\sqrt[3]{71}<5', 'decimal', 'form'],
  ['-2\\le x<3+4', '-2\\le x<7', 'decimal', 'form'],
  // 8.1 — a leading approximation sign on a bare-number key.
  ['\\approx3.32', '3.32', 'decimal', 'correct'],
  ['≈3.32', '3.32', 'decimal', 'correct'],
  ['x\\approx3.32', '3.32', 'decimal', 'correct'],
  ['\\approx3.31', '3.32', 'decimal', 'incorrect'],
  ['2\\approx3.32', '3.32', 'decimal', 'incorrect'],
  ['3.32\\approx', '3.32', 'decimal', 'invalid'],
  // 8.5 — a variable or a sign left across a radical fraction's bar.
  ['\\frac{2x\\sqrt{5x}}{x^2}', '\\frac{2\\sqrt{5x}}{x}', 'simplified-radical single-fraction', 'form'],
  ['\\frac{2x\\sqrt{5x}}{x^2}', '\\frac{2\\sqrt{5x}}{x}', 'simplified-radical single-fraction reduced-fraction', 'form'],
  ['\\frac{2\\sqrt{5x}}{x}', '\\frac{2\\sqrt{5x}}{x}', 'simplified-radical single-fraction reduced-fraction', 'correct'],
  ['\\frac{\\sqrt{5x}}{x}', '\\frac{\\sqrt{5x}}{x}', 'simplified-radical', 'correct'],
  ['\\frac{3(1+\\sqrt5)}{-4}', '-\\frac{3(1+\\sqrt5)}{4}', 'simplified-radical', 'form'],
  ['\\frac{\\sqrt5}{-4}', '-\\frac{\\sqrt5}{4}', 'simplified-radical', 'form'],
  ['-\\frac{3(1+\\sqrt5)}{4}', '-\\frac{3(1+\\sqrt5)}{4}', 'simplified-radical', 'correct'],
  ['\\frac{-3(1+\\sqrt5)}{4}', '-\\frac{3(1+\\sqrt5)}{4}', 'simplified-radical', 'correct'],
  ['\\frac{-\\sqrt3}{3}', '-\\frac{\\sqrt3}{3}', 'simplified-radical', 'correct'],
  ['\\frac{\\sqrt{x}+2}{4-x}', '\\frac{\\sqrt{x}+2}{4-x}', 'simplified-radical', 'correct'],
  // 9.1 — a radical-times-i numerator over a number boxed as NaN.
  ['\\frac{1+i\\sqrt{2}}{3}', '\\frac{1}{3}+\\frac{\\sqrt{2}}{3}i', undefined, 'correct'],
  ['\\frac{1+i\\sqrt{2}}{3}', '\\frac{1}{3}-\\frac{\\sqrt{2}}{3}i', undefined, 'incorrect'],
  ['\\frac{2+\\sqrt2 i}{3}', '\\frac{1}{3}+\\frac{\\sqrt{2}}{3}i', undefined, 'incorrect'],
  // 8.8 / 9.1 — constant complex values compare within tolerance.
  ['\\frac{3\\sqrt3 i}{5}', '\\frac{3\\sqrt3}{5}i', undefined, 'correct'],
  ['-\\frac15+\\frac{3i\\sqrt3}{5}', '-\\frac{1}{5}+\\frac{3\\sqrt{3}}{5}i', undefined, 'correct'],
  ['\\frac{3\\sqrt3 i}{5}', '\\frac{3\\sqrt2}{5}i', undefined, 'incorrect'],
  ['2\\sqrt2i+4\\sqrt2i', '6\\sqrt2 i', 'no-like-terms', 'form'],
  ['\\sqrt{8}i+\\sqrt{32}i', '6\\sqrt{2}i', 'simplified-radical', 'form'],
  ['3(2+i)', '6+3i', undefined, 'incorrect'],
  // 8.8 — `no-like-terms` on i over a number; written powers of i.
  ['\\frac{4}{17}+\\frac{16i}{17}', '\\tfrac{4}{17}+\\tfrac{16}{17}i', 'no-like-terms', 'correct'],
  ['\\frac{4}{3}-\\frac{i}{3}', '\\tfrac{4}{3}-\\tfrac{1}{3}i', 'no-like-terms', 'correct'],
  ['\\frac{16i}{17}', '\\frac{16}{17}i', 'no-like-terms', 'correct'],
  ['-\\frac43+\\frac{2\\sqrt2 i}{3}', '-\\frac43+\\frac{2\\sqrt2}{3}i', 'no-like-terms', 'correct'],
  ['\\frac{6}{4}-\\frac{6i}{4}', '\\frac32-\\frac32i', 'no-like-terms', 'form'],
  ['5i+3i', '8i', 'no-like-terms', 'form'],
  ['2+3+5i', '5+5i', 'no-like-terms', 'form'],
  ['i', 'i', 'single-term', 'correct'],
  ['-i', '-i', 'single-term', 'correct'],
  ['15i', '15i', 'single-term', 'correct'],
  ['i^{35}', '-i', 'single-term', 'form'],
  ['i^2i', '-i', 'single-term', 'form'],
  ['iii', '-i', 'single-term', 'form'],
  ['20i-12i^2', '12+20i', 'expanded no-like-terms', 'form'],
  ['18i+12i^2', '-12+18i', 'expanded no-like-terms', 'form'],
  ['12+20i', '12+20i', 'expanded no-like-terms', 'correct'],
  ['i^{75}', '-i', 'expanded', 'form'],
  ['x\\pi^2+3', 'x\\pi^2+3', 'expanded no-like-terms', 'correct'],
  // 9.2 — a compound numeral fraction or an added negative in a factor.
  ['(p+\\frac{\\frac{1}{4}}{2})^2', '(p+\\frac{1}{8})^2', 'factored-completely', 'form'],
  ['(a+(-10))^2', '(a-10)^2', 'factored-completely', 'form'],
  ['(a-(-10))^2', '(a+10)^2', 'factored-completely', 'form'],
  ['(p+\\frac18)^2', '(p+\\frac{1}{8})^2', 'factored-completely', 'correct'],
  ['(x+5)(x+5)', '(x+5)^2', 'factored-completely', 'correct'],
  ['(x-\\frac52)^2', '(x-\\frac52)^2', 'factored-completely', 'correct'],
  // 8.3 — exponent arithmetic, a numeral perfect root, a powered product.
  ['x^{\\frac34\\cdot\\frac23}y^{\\frac12\\cdot\\frac23}', 'x^{1/2}y^{1/3}', 'single-term', 'form'],
  ['x^{\\frac12}y^{\\frac13}', 'x^{1/2}y^{1/3}', 'single-term', 'correct'],
  ['x^{-2}y^{3}', 'x^{-2}y^3', 'single-term', 'correct'],
  ['\\sqrt[3]{8}x', '2x', 'single-term', 'form'],
  ['\\sqrt{2}x', '\\sqrt{2}x', 'single-term', 'correct'],
  ['\\frac{5n^{2\\cdot\\frac12}}{m^{\\frac12\\cdot\\frac12}}', '\\frac{5n}{m^{1/4}}', 'single-fraction', 'form'],
  ['\\frac{\\sqrt{25}n}{m^{1/4}}', '\\frac{5n}{m^{1/4}}', 'single-fraction', 'form'],
  ['\\frac{5n}{m^{1/4}}', '\\frac{5n}{m^{1/4}}', 'single-fraction', 'correct'],
  ['\\frac{5n}{m^{1/4}}', '\\frac{5n}{m^{1/4}}', 'reduced-fraction', 'correct'],
  ['\\frac{10n}{2m^{1/4}}', '\\frac{5n}{m^{1/4}}', 'reduced-fraction', 'form'],
  ['\\frac{5n^{5/4}}{n^{1/4}m^{1/4}}', '\\frac{5n}{m^{1/4}}', 'reduced-fraction', 'form'],
  ['\\frac{1}{z^{6/3}}', '\\frac{1}{z^2}', 'reduced-fraction', 'form'],
  ['(32x^{\\frac13})^{\\frac35}', '8x^{1/5}', 'rational-exponent', 'form'],
  ['8x^{\\frac15}', '8x^{1/5}', 'rational-exponent', 'correct'],
  ['(2x)^{\\frac13}', '(2x)^{\\frac13}', 'rational-exponent', 'correct'],
  ['(x^2+1)^{\\frac12}', '(x^2+1)^{\\frac12}', 'rational-exponent', 'correct'],
  ['x^{2.5}', 'x^{5/2}', 'rational-exponent', 'form'],
  ['x^{-\\frac52}', 'x^{-5/2}', 'rational-exponent', 'correct'],
  // 9.4 — a fraction over 1 is not lowest terms.
  ['\\frac{-2}{1}', '-2', 'lowest-terms', 'form'],
  ['\\frac{23}{4}', '\\frac{23}{4}', 'lowest-terms', 'correct'],
  // 10.5 — exact-log reads its integer company on either side.
  ['2+\\ln 9', '\\ln 9+2', 'exact-log', 'correct'],
  ['x=2+\\ln9', '\\ln 9+2', 'exact-log', 'correct'],
  ['-2+\\ln 9', '\\ln 9-2', 'exact-log', 'correct'],
  ['2+\\ln 3+\\ln 3', '\\ln 9+2', 'exact-log', 'form'],
  ['2+4.197', '\\ln 9+2', 'exact-log', 'incorrect'],
  ['\\frac{\\ln5}{2}', '\\frac12\\ln5', 'exact-log', 'correct'],
  ['\\frac12\\ln5', '\\frac{\\ln5}{2}', 'exact-log', 'correct'],
];
test('Intermediate Algebra 8–10 grader gaps', async (t) => {
  for (const [typed, key, form, expected] of intermediateAlgebra8to10) {
    await t.test(`${typed}  vs  ${key}  [${form ?? 'none'}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
});

// The same gaps on list and ± responses (unordered mode).
const intermediateAlgebra8to10Lists = [
  ['\\frac{-4\\pm2\\sqrt{2}i}{3}', '-\\frac{4}{3}+\\frac{2\\sqrt{2}}{3}i, -\\frac{4}{3}-\\frac{2\\sqrt{2}}{3}i', 'simplified-radical', 'correct'],
  ['\\frac{-4+2\\sqrt{2}i}{3},\\frac{-4-2\\sqrt{2}i}{3}', '-\\frac{4}{3}+\\frac{2\\sqrt{2}}{3}i, -\\frac{4}{3}-\\frac{2\\sqrt{2}}{3}i', 'simplified-radical', 'correct'],
  ['\\frac{-4\\pm2\\sqrt{2}i}{5}', '-\\frac{4}{3}+\\frac{2\\sqrt{2}}{3}i, -\\frac{4}{3}-\\frac{2\\sqrt{2}}{3}i', 'simplified-radical', 'incorrect'],
  ['\\frac{-1\\pm3\\sqrt{3}i}{5}', '-\\frac{1}{5}+\\frac{3\\sqrt{3}}{5}i, -\\frac{1}{5}-\\frac{3\\sqrt{3}}{5}i', 'simplified-radical', 'correct'],
  ['-\\frac15\\pm\\frac{3\\sqrt{3}i}{5}', '-\\frac{1}{5}+\\frac{3\\sqrt{3}}{5}i, -\\frac{1}{5}-\\frac{3\\sqrt{3}}{5}i', 'simplified-radical', 'correct'],
  ['-\\frac43\\pm\\frac{2\\sqrt2 i}{3}', '-\\frac43+\\frac{2\\sqrt2}{3}i,-\\frac43-\\frac{2\\sqrt2}{3}i', 'no-like-terms', 'correct'],
  ['\\frac{4}{3},\\frac{2}{1}', '\\frac{4}{3}, 2', 'lowest-terms', 'form'],
  ['\\frac{4}{3},2', '\\frac{4}{3}, 2', 'lowest-terms', 'correct'],
];
test('Intermediate Algebra 8–10 grader gaps on lists', async (t) => {
  for (const [typed, key, form, expected] of intermediateAlgebra8to10Lists) {
    await t.test(`${typed}  vs  ${key}  [${form}]`, () => {
      assert.equal(checkAnswer(typed, key, { form, mode: 'unordered' }), expected);
    });
  }
});

// `vertex-form` reads the finished writing: one constant, combined and
// nonzero, one coefficient (Intermediate Algebra 9.7, October 3, 2026).
const vertexFormWriting = [
  ['-4(x+1)^2+1+4', '-4(x+1)^2+5', 'form'],
  ['-(x-4)^2+0', '-(x-4)^2', 'form'],
  ['(x-3)^2+\\frac{2}{1}', '(x-3)^2+2', 'form'],
  ['(x-3)^2+\\frac{4}{2}', '(x-3)^2+2', 'form'],
  ['2\\cdot2(x+1)^2+3', '4(x+1)^2+3', 'form'],
  ['2^2(x+1)^2+3', '4(x+1)^2+3', 'form'],
  ['(x+2-1)^2+3', '(x+1)^2+3', 'form'],
  ['-4x^2-8x+1', '-4(x+1)^2+5', 'form'],
  ['-4(x+1)^2+6', '-4(x+1)^2+5', 'incorrect'],
  ['-4(x+1)^2+5', '-4(x+1)^2+5', 'correct'],
  ['f(x)=-4(x+1)^2+5', '-4(x+1)^2+5', 'correct'],
  ['5-4(x+1)^2', '-4(x+1)^2+5', 'correct'],
  ['(x-3)^2-1', '(x-3)^2-1', 'correct'],
  ['-(x-4)^2', '-(x-4)^2', 'correct'],
  ['\\left(x-3\\right)^2-4', '(x-3)^2-4', 'correct'],
  ['-\\frac{7}{16}(x+4)^2+7', '-\\frac{7}{16}(x+4)^2+7', 'correct'],
  ['3(x-5/6)^2-37/12', '3(x-5/6)^2-37/12', 'correct'],
  ['-4(y+2)^2+4', '-4(y+2)^2+4', 'correct'],
];
test('vertex-form requires its constants combined', async (t) => {
  for (const [typed, key, expected] of vertexFormWriting) {
    await t.test(`${typed}  vs  ${key}`, () => {
      assert.equal(checkAnswer(typed, key, { form: 'vertex-form' }), expected);
    });
  }
});

// Logarithm shape tokens (Intermediate Algebra 10.4, October 3, 2026): a
// power after an unbraced argument and a rational-valued log left written
// fail `expanded-logarithms`; a `\cdot` inside the condensed argument passes
// `single-logarithm`.
const logarithmWriting = [
  ['\\log_2 5+\\log_2 x^4+\\log_2 y^2', '\\log_2 5+4\\log_2 x+2\\log_2 y', 'expanded-logarithms', 'form'],
  ['\\log_2 5+\\log_2 x^{4}+\\log_2 y^2', '\\log_2 5+4\\log_2 x+2\\log_2 y', 'expanded-logarithms', 'form'],
  ['\\log_2 3^7', '7\\log_2 3', 'expanded-logarithms', 'form'],
  ['\\log(x^4)', '4\\log x', 'expanded-logarithms', 'form'],
  ['\\ln x^{2}', '2\\ln x', 'expanded-logarithms', 'form'],
  ['\\log 10000-\\log y', '4-\\log y', 'expanded-logarithms', 'form'],
  ['\\log_9 9+\\log_9 x', '1+\\log_9 x', 'expanded-logarithms', 'form'],
  ['\\log_4 3-\\log_4 4', '\\log_4 3-1', 'expanded-logarithms', 'form'],
  ['\\log_3 27+\\log_3 x', '3+\\log_3 x', 'expanded-logarithms', 'form'],
  ['\\ln e+\\ln x', '1+\\ln x', 'expanded-logarithms', 'form'],
  ['\\log 1+\\log x', '\\log x', 'expanded-logarithms', 'form'],
  ['\\log_8 4', '\\frac23', 'expanded-logarithms', 'form'],
  ['\\log_2 5+4\\log_2 x+2\\log_2 y', '\\log_2 5+4\\log_2 x+2\\log_2 y', 'expanded-logarithms', 'correct'],
  ['4-\\log y', '4-\\log y', 'expanded-logarithms', 'correct'],
  ['\\ln 3+\\ln x', '\\ln 3+\\ln x', 'expanded-logarithms', 'correct'],
  ['\\ln(x+3)+\\ln(x-1)', '\\ln(x+3)+\\ln(x-1)', 'expanded-logarithms', 'correct'],
  ['\\ln(x^2+1)', '\\ln(x^2+1)', 'expanded-logarithms', 'correct'],
  ['\\log_2(x^3\\cdot(x-1)^2)', '\\log_2(x^3(x-1)^2)', 'single-logarithm', 'correct'],
  ['\\log_2(x^3(x-1)^2)', '\\log_2(x^3(x-1)^2)', 'single-logarithm', 'correct'],
  ['3\\log_2 x+2\\log_2(x-1)', '\\log_2(x^3(x-1)^2)', 'single-logarithm', 'form'],
  ['2\\cdot\\log_2 x', '\\log_2 x^2', 'single-logarithm', 'form'],
];
test('logarithm shape tokens read powers, values and grouped products', async (t) => {
  for (const [typed, key, form, expected] of logarithmWriting) {
    await t.test(`${typed}  vs  ${key}  [${form}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
});

// A shape token on a tuple key reads each coordinate against the key's
// coordinate (Intermediate Algebra 10.1, October 3, 2026).
const tupleShapes = [
  ['(15x+1,15x-9,15x^2-7x-2)', '(15x+1,15x-9,15x^2-7x-2)', 'expanded distributed no-like-terms', 'correct'],
  ['(3(5x+1)-2,5(3x-2)+1,(3x-2)(5x+1))', '(15x+1,15x-9,15x^2-7x-2)', 'expanded distributed no-like-terms', 'form'],
  ['(x,x)', '(x,x)', 'polynomial distributed no-like-terms', 'correct'],
  ['(x,(x-6)+6)', '(x,x)', 'polynomial distributed no-like-terms', 'form'],
  ['(x,x-6+6)', '(x,x)', 'polynomial distributed no-like-terms', 'form'],
  ['(\\frac{4x}{4},x)', '(x,x)', 'polynomial distributed no-like-terms', 'form'],
  ['(7\\log_2 3,20\\log x)', '(7\\log_2 3,20\\log x)', 'expanded-logarithms', 'correct'],
  ['(\\log_2 3^7,\\log x^{20})', '(7\\log_2 3,20\\log x)', 'expanded-logarithms', 'form'],
  ['(\\log_2(xy),\\log(x^2y))', '(\\log_2(xy),\\log(x^2y))', 'single-logarithm', 'correct'],
  ['(\\log_2 x+\\log_2 y,\\log(x^2y))', '(\\log_2(xy),\\log(x^2y))', 'single-logarithm', 'form'],
  ['(2,1+\\frac12)', '(2,\\frac32)', 'lowest-terms', 'form'],
  ['(2,\\frac{3}{2})', '(2,\\frac32)', 'lowest-terms', 'correct'],
];
test('a shape token on a tuple key applies per coordinate', async (t) => {
  for (const [typed, key, form, expected] of tupleShapes) {
    await t.test(`${typed}  vs  ${key}  [${form}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
});

// Endpoint shape tokens distribute over a solution set's endpoints
// (Intermediate Algebra 9.8, October 3, 2026).
const endpointShapes = [
  ['[1-\\sqrt{2},1+\\sqrt{2}]', '[1-\\sqrt{2},1+\\sqrt{2}]', 'simplified-radical', 'correct'],
  ['[1-\\sqrt{2},1+\\sqrt{2}]', '[1-\\sqrt{2},1+\\sqrt{2}]', 'no-like-terms simplified-radical', 'correct'],
  ['(-\\infty,4-\\sqrt{2})\\cup(4+\\sqrt{2},\\infty)', '(-\\infty,4-\\sqrt{2})\\cup(4+\\sqrt{2},\\infty)', 'simplified-radical', 'correct'],
  ['(1-\\sqrt{2},1+\\sqrt{2})', '(1-\\sqrt{2},1+\\sqrt{2})', 'simplified-radical', 'correct'],
  ['1-\\sqrt2\\le x\\le1+\\sqrt2', '1-\\sqrt2\\le x\\le1+\\sqrt2', 'simplified-radical no-like-terms', 'correct'],
  ['[\\frac{4-\\sqrt{8}}{2},\\frac{4+\\sqrt{8}}{2}]', '[2-\\sqrt{2},2+\\sqrt{2}]', 'simplified-radical', 'form'],
  ['[1+1-\\sqrt{2},2+\\sqrt{2}]', '[2-\\sqrt{2},2+\\sqrt{2}]', 'no-like-terms simplified-radical', 'form'],
  ['\\frac{2-\\sqrt8}{2}\\le x\\le1+\\sqrt2', '1-\\sqrt2\\le x\\le1+\\sqrt2', 'simplified-radical', 'form'],
  ['[1-\\sqrt{2},1+\\sqrt{3}]', '[1-\\sqrt{2},1+\\sqrt{2}]', 'simplified-radical', 'incorrect'],
];
test('endpoint shape tokens read each endpoint of a solution set', async (t) => {
  for (const [typed, key, form, expected] of endpointShapes) {
    await t.test(`${typed}  vs  ${key}  [${form}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
});

// A subscripted sequence label, `a_n=`, is stripped before a value form reads
// the response, exactly as `x=` and `f(x)=` are (Intermediate Algebra chapters
// 11–12 re-review, October 4, 2026).
const sequenceLabels = [
  ['a_n=-3n+35', '-3n+35', undefined, 'correct'],
  ['a_n=-3n+35', '-3n+35', 'expanded', 'correct'],
  ['a_n=-3n+35', '-3n+35', 'distributed', 'correct'],
  ['a_n=-3n+35', '-3n+35', 'no-like-terms', 'correct'],
  ['a_n=-3n+35', '-3n+35', 'expanded distributed no-like-terms', 'correct'],
  ['a_{n}=-3n+35', '-3n+35', 'expanded distributed no-like-terms', 'correct'],
  ['b_n=-3n+35', '-3n+35', 'expanded distributed', 'correct'],
  ['S_n=-3n+35', '-3n+35', 'expanded', 'correct'],
  ['a_n=-3n+35', 'a_n=-3n+35', 'expanded distributed no-like-terms', 'correct'],
  ['-3n+35', 'a_n=-3n+35', 'expanded distributed no-like-terms', 'correct'],
  ['a_1=5', '5', 'integer', 'correct'],
  ['f(x)=2x+1', '2x+1', 'expanded distributed no-like-terms', 'correct'],
  // The unworked formula is still `form`, the wrong one still `incorrect`.
  ['a_n=-3(n-1)+32', '-3n+35', 'expanded distributed no-like-terms', 'form'],
  ['a_n=32-3(n-1)', '-3n+35', 'distributed', 'form'],
  ['-3(n-1)+32', '-3n+35', 'distributed', 'form'],
  ['a_n=-3n+36', '-3n+35', 'expanded distributed no-like-terms', 'incorrect'],
  // A recursive formula's `a_{n-1}` is not a label, and still grades.
  ['a_n=a_{n-1}+3', 'a_n=a_{n-1}+3', undefined, 'correct'],
  ['a_n=a_{n-1}+4', 'a_n=a_{n-1}+3', undefined, 'incorrect'],
  ['a_n=a_{n-1}+3', 'a_{n-1}+3', undefined, 'correct'],
  // Every value form, as for `x=`/`d=`: the labels the answerDisplays print.
  ['a_n=3n', '3n', 'single-term', 'correct'],
  ['a_n=2n+n', '3n', 'single-term', 'form'],
  ['a_{27}=241', '241', 'decimal', 'correct'],
  ['a_1=5', '5', 'decimal', 'correct'],
  ['a_1=5', '5', 'lowest-terms', 'correct'],
  ['S_{30}=1890', '1890', 'decimal', 'correct'],
  ['d=4', '4', 'decimal', 'correct'],
  ['a_1=\\frac{10}{2}', '5', 'lowest-terms', 'form'],
  ['a_{27}=242', '241', 'decimal', 'incorrect'],
  // An equation form still reads the equation, never a sequence label.
  ['a_n=3(y+1)^2+4', '3(y+1)^2+4', 'vertex-form', 'form'],
];
test('a subscripted sequence label is stripped before the form check', async (t) => {
  for (const [typed, key, form, expected] of sequenceLabels) {
    await t.test(`${typed}  vs  ${key}  [${form ?? 'none'}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
});

// A one-letter label is never written on its own other side: `y=3(y+1)^2+4`
// is an equation in y, not the bare key labelled (Intermediate Algebra
// chapters 11–12 re-review, October 4, 2026).
const selfReferentLabels = [
  ['y=3(y+1)^2+4', '3(y+1)^2+4', 'vertex-form', 'incorrect'],
  ['y=3(y+1)^2+4', '3(y+1)^2+4', undefined, 'incorrect'],
  ['x=2x+1', '2x+1', undefined, 'incorrect'],
  ['n=2n+1', '2n+1', undefined, 'incorrect'],
  ['3(y+1)^2+4', 'y=3(y+1)^2+4', undefined, 'incorrect'],
  ['y=3(y+1)^2+4', 'x=3(y+1)^2+4', 'vertex-form', 'incorrect'],
  // The neighbours: a label on the other variable, solved-for keys, lists.
  ['x=3(y+1)^2+4', '3(y+1)^2+4', 'vertex-form', 'correct'],
  ['x=3(y+1)^2+4', '3(y+1)^2+4', undefined, 'correct'],
  ['x=3(y+1)^2+4', 'x=3(y+1)^2+4', 'vertex-form', 'correct'],
  ['y=2x+1', '2x+1', undefined, 'correct'],
  ['f(n)=2n+1', '2n+1', undefined, 'correct'],
  ['x=5', '5', undefined, 'correct'],
  ['x=5', 'x=5', undefined, 'correct'],
  ['-\\frac32=x', '-\\frac32', undefined, 'correct'],
  ['x=2x-5', 'x=5', undefined, 'incorrect'],
  ['r=\\frac{d}{t}', '\\frac{d}{t}', 'solved:r', 'correct'],
  ['r=\\frac{d}{t}', 'r=\\frac{d}{t}', 'solved:r', 'correct'],
];
test('a label whose letter occurs on its other side is not a label', async (t) => {
  for (const [typed, key, form, expected] of selfReferentLabels) {
    await t.test(`${typed}  vs  ${key}  [${form ?? 'none'}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
  await t.test('x=4, x=x-2  vs  4,-2  [unordered]', () => {
    assert.equal(checkAnswer('x=4, x=-2', '4,-2', { mode: 'unordered' }), 'correct');
    assert.equal(checkAnswer('x=4, x=x-2', '4,-2', { mode: 'unordered' }), 'incorrect');
  });
});

// A labelled value is judged on its value alone: the printed prompt behind a
// label is still `form` (Intermediate Algebra chapters 11–12 re-review,
// October 4, 2026).
const labelledValueForms = [
  ['y=12q^2+9q^2', '21q^2', 'no-like-terms', 'form'],
  ['a_n=12q^2+9q^2', '21q^2', 'no-like-terms', 'form'],
  ['f(x)=12q^2+9q^2', '21q^2', 'no-like-terms', 'form'],
  ['12q^2+9q^2', '21q^2', 'no-like-terms', 'form'],
  ['y=8\\sqrt{2}-9\\sqrt{2}', '-\\sqrt{2}', 'simplified-radical', 'form'],
  ['f(x)=8\\sqrt{2}-9\\sqrt{2}', '-\\sqrt{2}', 'simplified-radical', 'form'],
  ['a_n=32-3n+3', '-3n+35', 'no-like-terms', 'form'],
  // The finished value behind the same labels, and the equation forms.
  ['y=21q^2', '21q^2', 'no-like-terms', 'correct'],
  ['f(x)=21q^2', '21q^2', 'no-like-terms', 'correct'],
  ['y=-\\sqrt{2}', '-\\sqrt{2}', 'simplified-radical', 'correct'],
  ['f(x)=i', 'i', 'expanded', 'correct'],
  ['f(x)=2x+1', '2x+1', 'expanded', 'correct'],
  ['y=-\\frac{4}{5}x-5', 'y=-\\frac{4}{5}x-5', 'slope-intercept-form no-like-terms', 'correct'],
  ['f(x)=-\\frac{4}{5}x-5', 'y=-\\frac{4}{5}x-5', 'slope-intercept-form no-like-terms', 'correct'],
  ['f(x)=5(x-3)', 'y=5(x-3)', 'point-slope-form', 'correct'],
  ['x=13', '13', 'decimal', 'correct'],
  ['-7=p', '-7', 'integer', 'correct'],
];
test('a labelled value is judged on the value', async (t) => {
  for (const [typed, key, form, expected] of labelledValueForms) {
    await t.test(`${typed}  vs  ${key}  [${form}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
});

// An indexed term never reaches the engine's isEqual, whose compile fallback
// left a sample point assigned to `a` or `n` for every later grading
// (Intermediate Algebra chapters 11–12 re-review, October 4, 2026).
test('grading a recursive formula leaves the engine symbols unvalued', () => {
  assert.equal(checkAnswer('a_n=a_{n-1}+4', 'a_n=a_{n-1}+3'), 'incorrect');
  assert.equal(checkAnswer('a_{n-1}+4', 'a_{n-1}+3'), 'incorrect');
  assert.equal(checkAnswer('a_n=\\frac{2a_{n-1}}{3}', 'a_n=\\tfrac{2}{3}a_{n-1}'), 'correct');
  assert.equal(checkAnswer('a_n=12+a_{n-1}', 'a_n=a_{n-1}+12'), 'correct');
  assert.equal(ce.box('n').value, undefined);
  assert.equal(ce.box('a').value, undefined);
  assert.equal(checkAnswer('n=2n+1', '2n+1'), 'incorrect');
});

// A conic's standard form writes a zero shift as the bare square: `(x-0)^2`
// is the centre substituted, not simplified (Intermediate Algebra chapters
// 11–12 re-review, October 4, 2026).
const zeroShifts = [
  ['(x-0)^2+(y-0)^2=36', 'x^2+y^2=36', 'circle-standard-form', 'form'],
  ['(x+0)^2+y^2=36', 'x^2+y^2=36', 'circle-standard-form', 'form'],
  ['(x-2)^2+(y-0)^2=4', '(x-2)^2+y^2=4', 'circle-standard-form', 'form'],
  ['(x-2)^2+(y-(-4))^2=4', '(x-2)^2+(y+4)^2=4', 'circle-standard-form', 'form'],
  ['\\frac{(x-0)^2}{9}+\\frac{y^2}{4}=1', '\\frac{x^2}{9}+\\frac{y^2}{4}=1', 'conic-standard-form', 'form'],
  ['\\frac{x^2}{9}-\\frac{(y+0)^2}{4}=1', '\\frac{x^2}{9}-\\frac{y^2}{4}=1', 'conic-standard-form', 'form'],
  ['y^2=8(x-0)', 'y^2=8x', 'parabola-standard-form', 'form'],
  ['(y-0)^2=8x', 'y^2=8x', 'parabola-standard-form', 'form'],
  ['(x-1)^2=\\frac{y-0}{2}', '(x-1)^2=\\frac{y}{2}', 'parabola-standard-form', 'form'],
  ['(x-0)^2+3', 'x^2+3', 'vertex-form', 'form'],
  ['(x-0)^2+(y-0)^2=35', 'x^2+y^2=36', 'circle-standard-form', 'incorrect'],
  ['x^2+y^2=36', 'x^2+y^2=36', 'circle-standard-form', 'correct'],
  ['(x-2)^2+y^2=4', '(x-2)^2+y^2=4', 'circle-standard-form', 'correct'],
  ['(x-2)^2+(y+10)^2=4', '(x-2)^2+(y+10)^2=4', 'circle-standard-form', 'correct'],
  ['\\frac{x^2}{9}+\\frac{y^2}{4}=1', '\\frac{x^2}{9}+\\frac{y^2}{4}=1', 'conic-standard-form', 'correct'],
  ['y^2=8x', 'y^2=8x', 'parabola-standard-form', 'correct'],
  ['(x-2)^2=-8(y+1)', '(x-2)^2=-8(y+1)', 'parabola-standard-form', 'correct'],
  ['(x-1)^2=\\frac{y}{2}', '(x-1)^2=\\frac{y}{2}', 'parabola-standard-form', 'correct'],
];
test('a written-in zero shift is not standard form', async (t) => {
  for (const [typed, key, form, expected] of zeroShifts) {
    await t.test(`${typed}  vs  ${key}  [${form}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
});

// Two finite sigma sums are equal when they list the same terms in order,
// not when their totals agree (Intermediate Algebra chapters 11–12
// re-review, October 4, 2026).
const sigmaSums = [
  ['\\sum_{n=1}^{5}n', '\\sum_{n=1}^{5}(-1)^{n+1}n^2', 'incorrect'],
  ['\\sum_{n=1}^{3}(-2)', '\\sum_{n=1}^{5}(-1)^n2n', 'incorrect'],
  ['\\sum_{n=1}^{5}(-1)^{n}n^2', '\\sum_{n=1}^{5}(-1)^{n+1}n^2', 'incorrect'],
  ['\\sum_{k=1}^{4}5', '\\sum_{k=1}^{5}4', 'incorrect'],
  ['\\sum_{k=1}^{20}(8k+3)', '\\sum_{k=1}^{20}(8k+2)', 'incorrect'],
  ['\\sum_{k=1}^{5}(-1)^{k+1}k^2', '\\sum_{n=1}^{5}(-1)^{n+1}n^2', 'correct'],
  ['\\sum_{n=0}^{4}(-1)^n(n+1)^2', '\\sum_{n=1}^{5}(-1)^{n+1}n^2', 'correct'],
  ['2\\sum_{n=1}^{5}(-1)^nn', '\\sum_{n=1}^{5}(-1)^n2n', 'correct'],
  ['\\sum_{i=1}^{5}4', '\\sum_{k=1}^{5}4', 'correct'],
  ['\\sum_{k=0}^{19}(8k+10)', '\\sum_{k=1}^{20}(8k+2)', 'correct'],
  ['\\sum_{n=1}^{5}\\left(\\frac{1}{2}\\right)^n', '\\sum_{n=1}^{5}\\frac{1}{2^n}', 'correct'],
  ['15', '\\sum_{n=1}^{5}(-1)^{n+1}n^2', 'form'],
  ['1-4+9-16+25', '\\sum_{n=1}^{5}(-1)^{n+1}n^2', 'form'],
];
test('two sigma sums compare term by term', async (t) => {
  for (const [typed, key, expected] of sigmaSums) {
    await t.test(`${typed}  vs  ${key}`, () => {
      assert.equal(checkAnswer(typed, key, { form: 'summation' }), expected);
    });
  }
});

// A sum's coefficient is any nonzero constant — a Riemann sum's Δx written as
// a decimal or holding e (Calculus Volume 1 §5.1, December 20, 2026).
const riemannLeft = '\\frac{4}{10}\\sum_{i=1}^{10}\\sqrt{4-(-2+4\\frac{(i-1)}{10})^2}';
const logLeft = '\\frac{e-1}{100}\\sum_{i=1}^{100}\\ln(1+(e-1)\\frac{i}{100})';
const sigmaCoefficients = [
  [riemannLeft, riemannLeft, 'correct'],
  ['0.4\\sum_{k=1}^{10}\\sqrt{4-(-2+0.4(k-1))^2}', riemannLeft, 'correct'],
  ['0.4\\sum_{k=1}^{10}\\sqrt{4-(-2+0.4k)^2}', riemannLeft, 'incorrect'], // right endpoints
  [logLeft, logLeft, 'correct'],
  ['\\frac{e-1}{100}\\sum_{i=1}^{100}\\ln(1+(e-1)\\frac{i-1}{100})', logLeft, 'incorrect'], // left endpoints
  ['\\frac{\\pi}{12}\\sum_{i=1}^{6}\\sin(\\frac{\\pi i}{12})', '\\frac{\\pi}{12}\\sum_{i=1}^{6}\\sin(\\frac{\\pi i}{12})', 'correct'],
  // still refused: a bare number, two sums, a coefficient holding a variable
  ['15', '\\sum_{n=1}^{5}n', 'form'],
  ['\\sum_{n=1}^{2}n+\\sum_{n=3}^{5}n', '\\sum_{n=1}^{5}n', 'form'],
  ['\\frac{x}{x}\\sum_{n=1}^{5}n', '\\sum_{n=1}^{5}n', 'form'],
  ['\\frac{n}{n}\\sum_{n=1}^{5}n', '\\sum_{n=1}^{5}n', 'form'],
];
test('a sigma sum takes any constant coefficient', async (t) => {
  for (const [typed, key, expected] of sigmaCoefficients) {
    await t.test(`${typed}  vs  ${key}`, () => {
      assert.equal(checkAnswer(typed, key, { form: 'summation' }), expected);
    });
  }
  // shapes the value check would call incorrect first: the form alone refuses them
  for (const typed of ['\\sum_{n=1}n', '\\sum^{5}n', 'i\\sum_{i=1}^{5}i', 'x\\sum_{i=1}^{5}i',
    '\\theta\\sum_{n=1}^{5}n', '0\\sum_{n=1}^{5}n', '0.0\\sum_{n=1}^{5}n', '\\frac{\\sum_{n=1}^{2}n}{3}\\sum_{n=1}^{5}n']) {
    assert.equal(checkFormAsGraded(typed, 'summation'), false, typed);
  }
  for (const typed of ['0.4\\sum_{k=1}^{10}k', '\\pi\\sum_{k=1}^{3}k', '2\\sqrt{3}\\sum_{k=1}^{3}k', '\\frac{e-1}{100}\\sum_{i=1}^{100}i']) {
    assert.equal(checkFormAsGraded(typed, 'summation'), true, typed);
  }
});

// An infinite series is compared by its first terms, as a finite sum is by
// all of them: before, a renamed index was `incorrect` (Calculus Volume 2
// §5.2, December 21, 2026). A factor in another variable may stand outside.
const harmonic = '\\sum_{n=1}^{\\infty}\\frac{1}{n}';
const alternating = '\\sum_{n=1}^{\\infty}\\frac{(-1)^{n-1}}{n}';
const geometricX = '\\sum_{n=1}^{\\infty}(-1)^{n-1}x^{n}';
const infiniteSigmas = [
  [harmonic, harmonic, 'correct'],
  ['\\sum_{k=1}^{\\infty}\\frac{1}{k}', harmonic, 'correct'],
  ['\\sum_{n=0}^{\\infty}\\frac{1}{n+1}', harmonic, 'correct'],
  ['\\sum_{n=1}^{\\infty}\\frac{1}{n^2}', harmonic, 'incorrect'],
  ['\\sum_{n=2}^{\\infty}\\frac{1}{n}', harmonic, 'incorrect'],
  ['\\sum_{n=1}^{1000}\\frac{1}{n}', harmonic, 'incorrect'],
  // a finite sum of exactly as many terms as are compared, in both directions
  ['\\sum_{n=1}^{12}\\frac{1}{n}', harmonic, 'incorrect'],
  ['\\sum_{n=0}^{11}\\frac{1}{n+1}', harmonic, 'incorrect'],
  [harmonic, '\\sum_{n=1}^{12}\\frac{1}{n}', 'incorrect'],
  ['\\sum_{n=1}^{\\infty}\\frac{(-1)^{n+1}}{n}', alternating, 'correct'],
  ['\\sum_{n=0}^{\\infty}\\frac{(-1)^{n}}{n+1}', alternating, 'correct'],
  ['\\sum_{n=1}^{\\infty}\\frac{(-1)^{n}}{n}', alternating, 'incorrect'],
  ['\\sum_{n=1}^{\\infty}\\frac{(-1)^n}{5^{n-1}}', '\\sum_{n=1}^{\\infty}5\\left(-\\frac{1}{5}\\right)^n', 'correct'],
  ['\\sum_{n=0}^{\\infty}(-\\sin^2x)^n', '\\sum_{n=0}^{\\infty}(-1)^{n}\\sin^{2n}(x)', 'correct'],
  ['x\\sum_{n=0}^{\\infty}(-x)^n', geometricX, 'correct'],
  ['\\sum_{n=1}^{\\infty}-(-x)^n', geometricX, 'correct'],
  ['-\\sum_{n=1}^{\\infty}(-x)^n', geometricX, 'correct'],
  ['\\sum_{n=1}^{\\infty}-\\left(-\\frac15\\right)^{n-1}', '\\sum_{n=1}^{\\infty}5\\left(-\\frac{1}{5}\\right)^n', 'correct'],
  ['\\sum_{n=1}^{\\infty}-x^n', geometricX, 'incorrect'],
  ['\\sum_{n=0}^{\\infty}(-x)^n', geometricX, 'incorrect'],
  // refused by value before the form is read: the closed form, the index outside
  ['\\frac{x}{1+x}', geometricX, 'form'],
  ['n\\sum_{n=1}^{\\infty}\\frac{1}{n^2}', harmonic, 'form'],
];
test('a series drops its zero terms, and only one sigma is compared with a series key', () => {
  const key = '\\sum_{n=1}^{\\infty}n(n+1)x^{n}';
  for (const options of [{ form: 'summation' }, { form: 'summation', variables: 'real' }]) {
    // a zero first term, and zero terms between the others
    assert.equal(checkAnswer('\\sum_{n=0}^{\\infty}n(n+1)x^n', key, options), 'correct');
    assert.equal(checkAnswer(key, '\\sum_{n=0}^{\\infty}n(n+1)x^{n}', options), 'correct');
    assert.equal(checkAnswer('\\sum_{n=0}^{\\infty}\\frac{1+(-1)^n}{2}x^n', '\\sum_{n=0}^{\\infty}x^{2n}', options), 'correct');
    assert.equal(checkAnswer('\\sum_{n=0}^{\\infty}x^{2n}', '\\sum_{n=0}^{\\infty}\\frac{1+(-1)^n}{2}x^n', options), 'correct');
    // the same nonzero coefficients on other powers is another series
    assert.equal(checkAnswer('\\sum_{n=0}^{\\infty}n(n+1)x^{n+1}', key, options), 'incorrect');
    assert.equal(checkAnswer('\\sum_{n=2}^{\\infty}n(n+1)x^n', key, options), 'incorrect');
    assert.equal(checkAnswer('\\sum_{n=0}^{\\infty}x^{n}', '\\sum_{n=0}^{\\infty}x^{2n}', options), 'incorrect');
    // the boundary: the finite sum of exactly the terms compared, with and without the zero term
    assert.equal(checkAnswer('\\sum_{n=1}^{12}n(n+1)x^n', key, options), 'incorrect');
    assert.equal(checkAnswer('\\sum_{n=0}^{12}n(n+1)x^n', key, options), 'incorrect');
    // anything that is not one sigma is form, at once
    const started = Date.now();
    assert.equal(checkAnswer('-\\frac{1}{(1+x)^2}', '-\\sum_{n=0}^{\\infty}(-1)^n(n+1)x^n', options), 'form');
    assert.equal(checkAnswer('\\cos x', '\\sum_{n=0}^{\\infty}\\frac{(-1)^nx^{2n}}{(2n)!}', options), 'form');
    assert.equal(checkAnswer('\\left(\\sum_{n=0}^{\\infty}x^n\\right)^2', '\\sum_{n=0}^{\\infty}(n+1)x^n', options), 'form');
    assert.equal(checkAnswer('\\sum_{n=0}^{\\infty}x^n+\\sum_{n=0}^{\\infty}x^n', '\\sum_{n=0}^{\\infty}2x^n', options), 'form');
    assert.ok(Date.now() - started < 2000, 'no engine evaluation of a closed form against a series');
  }
  // numeric series: a zero term is dropped there too
  assert.equal(checkAnswer('\\sum_{n=0}^{\\infty}\\frac{n}{2^n}', '\\sum_{n=1}^{\\infty}\\frac{n}{2^n}', { form: 'summation' }), 'correct');
  assert.equal(checkAnswer('\\sum_{n=2}^{\\infty}\\frac{1}{n}', '\\sum_{n=1}^{\\infty}\\frac{1}{n}', { form: 'summation' }), 'incorrect');
});

test('an absolute-value inequality about a centre is read as its interval', () => {
  for (const [typed, key, expected] of [
    ['|x-1|<1', '(0,2)', 'form'],
    ['1>|x-1|', '(0,2)', 'form'],
    ['|1-x|<1', '(0,2)', 'form'],
    ['|1-x|<2', '(0,2)', 'incorrect'],
    ['|\\frac{1}{2}-x|<\\frac{1}{2}', '(0,1)', 'form'],
    ['|x-1|\\le1', '[0,2]', 'form'],
    ['|x-1|\\le1', '(0,2)', 'incorrect'],
    ['|x-1|<2', '(0,2)', 'incorrect'],
    ['|x+1|<1', '(0,2)', 'incorrect'],
    ['|x+3|<\\frac{1}{2}', '\\left(-\\frac{7}{2},-\\frac{5}{2}\\right)', 'form'],
    ['|x|<2', '(-2,2)', 'form'],
    ['\\lvert x+2\\rvert\\le 6', '-8\\le x\\le4', 'form'],
    ['|x+2|\\le6', '-8\\le x\\le4', 'form'],
    ['-8\\le x\\le4', '-8\\le x\\le4', 'correct'],
    ['(0,2)', '(0,2)', 'correct'],
  ]) for (const options of [{}, { form: 'decimal-or-fraction', variables: 'real' }]) {
    assert.equal(checkAnswer(typed, key, options), expected, `${typed} vs ${key}`);
  }
});

test('a factorial over a letter is compared at whole numbers, never by the engine', () => {
  for (let run = 0; run < 4; run += 1) {
    for (const options of [{}, { variables: 'real' }]) {
      for (const [typed, key, expected] of [
        ['\\frac{n}{n!}', 'n', 'incorrect'],
        ['n', '\\frac{n}{n!}', 'incorrect'],
        ['\\frac{(-1)^kx^k}{k!}', '(-1)^kx^k', 'incorrect'],
        ['(-1)^kx^k', '\\frac{(-1)^kx^k}{k!}', 'incorrect'],
        ['\\frac{x^n}{n!}', '\\frac{x^n}{n!}', 'correct'],
        ['\\frac{1}{n!}x^n', '\\frac{x^n}{n!}', 'correct'],
        ['\\frac{x^n}{(n+1)!}', '\\frac{x^n}{n!}', 'incorrect'],
        ['\\frac{(n+1)!}{n!}', 'n+1', 'correct'],
        ['\\frac{1}{n(n-1)!}', '\\frac{1}{n!}', 'correct'],
        ['\\frac{(-1)^{n-1}x^{2n}}{(2n)!}', '\\frac{(-1)^{n+1}x^{2n}}{(2n)!}', 'correct'],
        ['\\frac{(-1)^{n}x^{2n}}{(2n)!}', '\\frac{(-1)^{n+1}x^{2n}}{(2n)!}', 'incorrect'],
        ['\\frac{x^{2n}}{2n!}', '\\frac{x^{2n}}{(2n)!}', 'incorrect'],
        ['\\frac{2^n}{n!}', '\\frac{2^n}{n!}', 'correct'],
        ['\\frac{e}{n!}', '\\frac{e}{n!}', 'correct'],
        ['\\frac{e}{n!}', '\\frac{1}{n!}', 'incorrect'],
      ]) assert.equal(checkAnswer(typed, key, options), expected, `${typed} vs ${key}`);
    }
  }
});

test('a subscripted label with its argument, and a label before a series, are read', () => {
  for (const options of [{}, { variables: 'real' }]) {
    assert.equal(checkAnswer('p_3(x)=1-x+x^2-x^3', '1-x+x^2-x^3', options), 'correct');
    assert.equal(checkAnswer('p_{3}(x)=1-x+x^2-x^3', '1-x+x^2-x^3', options), 'correct');
    assert.equal(checkAnswer('p_3(x)=1-x+x^2', '1-x+x^2-x^3', options), 'incorrect');
    assert.equal(checkAnswer('p_2(6)=2.4375', '2.4375', { ...options, form: 'decimal' }), 'correct');
    assert.equal(checkAnswer('p_2(6)=2.5', '2.4375', { ...options, form: 'decimal' }), 'incorrect');
    assert.equal(checkAnswer('p_4(\\frac{\\pi}{12})=0.9659263', '0.9659263', { ...options, form: 'decimal' }), 'correct');
    assert.equal(checkAnswer('p_4\\left(\\frac{\\pi}{12}\\right)=0.9659263', '0.9659263', { ...options, form: 'decimal' }), 'correct');
    assert.equal(checkAnswer('p_4(\\frac{\\pi}{12})=0.96', '0.9659263', { ...options, form: 'decimal' }), 'incorrect');
    assert.equal(checkAnswer('S_{10}(2\\pi)=8.27\\times10^{-5}', '8.27\\times10^{-5}', options), 'correct');
    const series = '\\sum_{n=0}^{\\infty}\\frac{(-1)^nx^{2n}}{(2n)!}';
    for (const label of ['f(x)=', 'y=', 'p_n(x)=', '\\cos x=', '\\cos(x)=']) {
      assert.equal(checkAnswer(label + series, series, { ...options, form: 'summation' }), 'correct', label);
      assert.equal(checkAnswer(label + series.replace('2n}}{', '2n+1}}{'), series, { ...options, form: 'summation' }), 'incorrect', label);
    }
  }
});

test('an infinite series left standing against a key with no sum is form', () => {
  for (const [typed, key, form] of [
    ['\\sum_{n=1}^{\\infty}\\frac{1}{n!}', 'e-1', 'exact'],
    ['\\sum_{n=1}^{\\infty}(\\frac{-2}{5})^{n-1}', '\\frac{5}{7}', 'decimal-or-fraction'],
    ['\\sum_{n=1}^\\infty\\frac{1}{2^n}', '1', undefined],
    ['S=\\sum^{\\infty}_{n=1}\\frac{1}{2^n}', '1', 'decimal'],
  ]) {
    assert.equal(checkAnswer(typed, key, form ? { form } : {}), 'form', typed);
    assert.equal(describeFormFeedback(typed, form ?? '', key), UNEVALUATED_SERIES_FEEDBACK, typed);
  }
  assert.equal(checkAnswer('e-1', 'e-1', { form: 'exact' }), 'correct');
  // a finite sum left standing against a closed form in letters
  assert.equal(checkAnswer('\\sum_{n=1}^{k}\\frac{1}{2^n}', '1-\\frac{1}{2^k}'), 'form');
  assert.equal(checkAnswer('1-2^{-k}', '1-\\frac{1}{2^k}'), 'correct');
});

test('a variable exponent on both sides is decided by sampling, the same every time', () => {
  for (let run = 0; run < 6; run += 1) {
    for (const options of [{}, { variables: 'real' }]) {
      assert.equal(checkAnswer('\\frac{9^n-8^n}{9^n}', '1-\\left(\\frac{8}{9}\\right)^n', options), 'correct');
      assert.equal(checkAnswer('1-\\frac{8^n}{9^n}', '1-\\left(\\frac{8}{9}\\right)^n', options), 'correct');
      assert.equal(checkAnswer('4+\\frac{4(8^n-3^n)}{5\\cdot3^n}', '4+\\frac{4}{5}\\left(\\left(\\frac{8}{3}\\right)^n-1\\right)', options), 'correct');
      assert.equal(checkAnswer('1-\\frac{8^n}{9^{n+1}}', '1-\\left(\\frac{8}{9}\\right)^n', options), 'incorrect');
      assert.equal(checkAnswer('2^{n-1}', '\\frac{2^n}{2}', options), 'correct');
      // a negative base is real only at integers: not sampled
      assert.equal(checkAnswer('\\frac{(-1)^{n-1}}{2n+3}', '\\frac{(-1)^{n+1}}{3+2n}', options), 'correct');
      assert.equal(checkAnswer('\\frac{(-1)^{n}}{2n+3}', '\\frac{(-1)^{n+1}}{3+2n}', options), 'incorrect');
      assert.equal(checkAnswer('(-1)^{n-1}2^{n}', '-(-2)^{n}', options), 'correct');
    }
  }
});

test('an absolute-value inequality is read as its set', () => {
  for (const [typed, key, expected] of [
    ['|x|<1', '(-1,1)', 'form'],
    ['\\left|x\\right|<1', '(-1,1)', 'form'],
    ['|x|\\le1', '(-1,1)', 'incorrect'],
    ['|x|\\le1', '[-1,1]', 'form'],
    ['|x|<2', '(-1,1)', 'incorrect'],
    ['|x|<\\frac{1}{2}', '\\left(-\\frac{1}{2},\\frac{1}{2}\\right)', 'form'],
    ['|x|>3', '(-\\infty,-3)\\cup(3,\\infty)', 'form'],
    ['|x|\\ge3', '(-\\infty,-3)\\cup(3,\\infty)', 'incorrect'],
    ['1>|x|', '(-1,1)', 'form'],
    ['1\\ge|x|', '(-1,1)', 'incorrect'],
    ['3<|x|', '(-\\infty,-3)\\cup(3,\\infty)', 'form'],
    ['|x|<\\infty', '(-\\infty,\\infty)', 'form'],
    ['|x|<\\infty', '(-1,1)', 'incorrect'],
    ['(-1,1)', '(-1,1)', 'correct'],
  ]) assert.equal(checkAnswer(typed, key), expected, `${typed} vs ${key}`);
});

test('two infinite series compare by their first terms', async (t) => {
  for (const [typed, key, expected] of infiniteSigmas) {
    await t.test(`${typed}  vs  ${key}`, () => {
      assert.equal(checkAnswer(typed, key, { form: 'summation' }), expected);
    });
  }
});

// A point with a ± in each coordinate names every sign combination
// (Intermediate Algebra chapters 11–12 re-review, October 4, 2026).
const independentSigns = [
  ['(\\pm3,\\pm4)', '(-3,-4),(-3,4),(3,-4),(3,4)', 'correct'],
  ['\\left(\\pm3,\\pm4\\right)', '(-3,-4),(-3,4),(3,-4),(3,4)', 'correct'],
  ['(\\pm\\sqrt{2},\\pm2)', '(-\\sqrt{2},-2),(-\\sqrt{2},2),(\\sqrt{2},-2),(\\sqrt{2},2)', 'correct'],
  ['(\\pm1,\\pm1,\\pm1)', '(1,1,1),(1,1,-1),(1,-1,1),(1,-1,-1),(-1,1,1),(-1,1,-1),(-1,-1,1),(-1,-1,-1)', 'correct'],
  ['(\\pm4,0),(0,\\pm3)', '(-4,0),(4,0),(0,-3),(0,3)', 'correct'],
  ['(\\pm3,\\pm5)', '(-3,-4),(-3,4),(3,-4),(3,4)', 'incorrect'],
  // Correlated keys name fewer points than the product.
  ['(\\pm2,\\pm3)', '(2,3),(-2,-3)', 'incorrect'],
  // `\mp` beside `\pm` pairs the signs: not read as a product.
  ['(\\pm2,\\mp3)', '(2,-3),(-2,3),(2,3),(-2,-3)', 'incorrect'],
  // Two ± in one coordinate, or in a scalar, are still not expanded.
  ['(1\\pm2\\pm3,0)', '(0,0),(-4,0),(6,0),(2,0)', 'incorrect'],
  ['1\\pm2\\pm3', '0,-4,6,2', 'incorrect'],
];
test('a ± in each coordinate of a point expands to every sign combination', async (t) => {
  for (const [typed, key, expected] of independentSigns) {
    await t.test(`${typed}  vs  ${key}`, () => {
      assert.equal(checkAnswer(typed, key, { mode: 'unordered' }), expected);
    });
  }
});

// Precalculus chapters 1–2 re-review, October 4, 2026. Each gap with the
// neighbours that must not move: the wrong answers stay `incorrect`, the
// unfinished or retyped writing stays `form`.
const precalculusChapters1To2 = [
  // 1.4 — a radical whose real domain starts at x = 5 is sampled there.
  ['\\frac{3x^2\\sqrt{x-5}}{x-5}', '\\frac{3x^2}{\\sqrt{x-5}}', 'single-fraction', 'correct'],
  ['\\frac{3x^2\\sqrt{x-5}}{x-5}', '\\frac{3x^2}{\\sqrt{x-5}}', 'reduced-fraction single-fraction', 'correct'],
  ['\\frac{3x^2}{\\sqrt{x-5}}', '\\frac{3x^2}{\\sqrt{x-5}}', 'reduced-fraction single-fraction', 'correct'],
  ['\\frac{3x^2}{x-5}', '\\frac{3x^2}{\\sqrt{x-5}}', 'single-fraction', 'incorrect'],
  // 1.4 — a numeral common to both halves beside a radical is unreduced.
  ['\\frac{6x^2}{2\\sqrt{x-5}}', '\\frac{3x^2}{\\sqrt{x-5}}', 'reduced-fraction single-fraction', 'form'],
  ['\\frac{6x^2}{2\\sqrt{x-5}}', '\\frac{3x^2}{\\sqrt{x-5}}', 'reduced-fraction', 'form'],
  ['\\frac{6x^2}{4\\sqrt{x-5}}', '\\frac{3x^2}{2\\sqrt{x-5}}', 'reduced-fraction', 'form'],
  ['\\frac{6x^2}{2x}', '3x', 'reduced-fraction single-fraction', 'form'],
  ['\\frac{6\\sqrt2}{4}', '\\frac{3\\sqrt2}{2}', 'reduced-fraction', 'form'],
  ['\\frac{3x^2}{2\\sqrt{x-5}}', '\\frac{3x^2}{2\\sqrt{x-5}}', 'reduced-fraction', 'correct'],
  ['\\frac{3\\sqrt2}{2}', '\\frac{3\\sqrt2}{2}', 'reduced-fraction', 'correct'],
  ['\\frac{\\sqrt6}{3}', '\\frac{\\sqrt6}{3}', 'reduced-fraction', 'correct'],
  ['\\frac{\\sqrt{x}}{x}', '\\frac{1}{\\sqrt{x}}', 'reduced-fraction', 'correct'],
  ['\\frac{x}{\\sqrt{x}}', '\\sqrt{x}', 'reduced-fraction', 'correct'],
  // 1.4 — like terms left inside a variable radicand.
  ['\\sqrt{x^2+1+2}+2', '\\sqrt{x^2+3}+2', 'simplified-radical no-like-terms', 'form'],
  ['\\sqrt{x^2+x+3x}', '\\sqrt{x^2+4x}', 'simplified-radical', 'form'],
  ['\\sqrt{x^2+3}+1+1', '\\sqrt{x^2+3}+2', 'simplified-radical no-like-terms', 'form'],
  ['\\sqrt{x^2+3}+2', '\\sqrt{x^2+3}+2', 'simplified-radical no-like-terms', 'correct'],
  ['\\sqrt{4+x}', '\\sqrt{x+4}', 'simplified-radical', 'correct'],
  ['\\sqrt{x^2+y^2}', '\\sqrt{x^2+y^2}', 'simplified-radical', 'correct'],
  ['\\sqrt{x^2+5}+2', '\\sqrt{x^2+3}+2', 'simplified-radical no-like-terms', 'incorrect'],
  // 2.1 — the collapsed origin case is point-slope only through the origin.
  ['y=-3x', 'y-3=-3(x+1)', 'point-slope-form', 'form'],
  ['y=-3(x)', 'y-3=-3(x+1)', 'point-slope-form', 'form'],
  ['y-0=-3x', 'y-3=-3(x+1)', 'point-slope-form', 'form'],
  ['-3x=y', 'y-3=-3(x+1)', 'point-slope-form', 'form'],
  ['y-3=-3x-3', 'y-3=-3(x+1)', 'point-slope-form', 'form'],
  ['y-3=-3(x+1)', 'y-3=-3(x+1)', 'point-slope-form', 'correct'],
  ['-3(x+1)=y-3', 'y-3=-3(x+1)', 'point-slope-form', 'correct'],
  ['y=-3x', 'y-0=-3(x-0)', 'point-slope-form', 'correct'],
  ['y-0=-3(x-0)', 'y-0=-3(x-0)', 'point-slope-form', 'correct'],
  ['y=-3x', 'y=-3x', 'point-slope-form', 'correct'],
  ['y=-2x-2', 'y-2=-2(x+2)', 'point-slope-form', 'form'],
  // 2.1 — a letter naming a bare key's quantity is a label.
  ['d=100-10t', '100-10t', 'slope-intercept-form', 'correct'],
  ['d=-10t+100', '100-10t', 'slope-intercept-form', 'correct'],
  ['d(t)=100-10t', '100-10t', 'slope-intercept-form', 'correct'],
  ['y=100-10t', '100-10t', 'slope-intercept-form', 'correct'],
  ['d=10(10-t)', '100-10t', 'slope-intercept-form', 'form'],
  ['t=100-10t', '100-10t', 'slope-intercept-form', 'incorrect'],
  ['d=100-10d', '100-10t', 'slope-intercept-form', 'incorrect'],
  ['x=-\\frac{2}{3}y-\\frac{2}{3}', 'y=-\\frac{3}{2}x-1', 'slope-intercept-form', 'form'],
  ['x=-\\frac{2}{3}y-\\frac{2}{3}', '-\\frac{3}{2}x-1', 'slope-intercept-form', 'incorrect'],
  ['d=100-10t', '100-10t', undefined, 'correct'],
];
test('Precalculus chapters 1–2 grader gaps', async (t) => {
  for (const [typed, key, form, expected] of precalculusChapters1To2) {
    await t.test(`${typed}  vs  ${key}  [${form ?? ''}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
});

// Precalculus chapters 1–2 re-review, October 4, 2026, second round: sampling
// counts only the key's real domain, unworked origin-point lines, and the
// cube-root Try It of 1.1.
const precalculusChapters1To2Second = [
  // A response undefined where the key is real disagrees; off-domain points
  // never count as agreement.
  ['\\frac{3x^2}{\\sqrt{x-50}}', '\\frac{3x^2}{\\sqrt{x-5}}', undefined, 'incorrect'],
  ['\\sqrt{x-50}', '\\sqrt{x-5}', undefined, 'incorrect'],
  ['\\frac{1}{\\sqrt{x-20}}', '\\frac{1}{\\sqrt{x-5}}', undefined, 'incorrect'],
  ['\\frac{1}{\\sqrt{5-x}}', '\\frac{1}{\\sqrt{x-5}}', undefined, 'incorrect'],
  ['\\frac{3x^2\\sqrt{x-5}}{x-5}', '\\frac{3x^2}{\\sqrt{x-5}}', undefined, 'correct'],
  ['\\frac{\\sqrt{x-1}}{2(x-1)}', '\\frac{1}{2\\sqrt{x-1}}', undefined, 'correct'],
  // 2.2 — a written zero term or a parenthesized sum is the unworked line.
  ['2(x-0)', '2x', 'slope-intercept-form', 'form'],
  ['2(x-0)+0', '2x', 'slope-intercept-form', 'form'],
  ['-\\frac12(x-0)', '-\\frac12x', 'slope-intercept-form', 'form'],
  ['\\frac{-1}{2}x+0', '-\\frac12x', 'slope-intercept-form', 'form'],
  ['y=2(x-0)', 'y=2x', 'slope-intercept-form', 'form'],
  ['y=2x+0', 'y=2x', 'slope-intercept-form', 'form'],
  ['y=0x+3', 'y=3', 'slope-intercept-form', 'form'],
  ['2x', '2x', 'slope-intercept-form', 'correct'],
  ['y=0', 'y=0', 'slope-intercept-form', 'correct'],
  ['y=(-2)x+3', 'y=-2x+3', 'slope-intercept-form', 'correct'],
  ['y=2x+0.5', 'y=2x+0.5', 'slope-intercept-form', 'correct'],
  ['y=2(x+1)', 'y=2x+2', 'slope-intercept-form', 'form'],
  // 1.1 — a chain of two labels, and an unevaluated numeral cube root.
  ['y=f(x)=\\frac{\\sqrt[3]{x}}{2}', '\\frac{\\sqrt[3]{x}}{2}', 'simplified-radical', 'correct'],
  ['f(x)=y=\\frac{\\sqrt[3]{x}}{2}', '\\frac{\\sqrt[3]{x}}{2}', 'simplified-radical', 'correct'],
  ['y=f(x)=\\frac{\\sqrt[3]{x}}{2}', '\\frac{\\sqrt[3]{x}}{2}', undefined, 'correct'],
  ['y=f(x)=\\sqrt[3]{\\frac{x}{8}}', '\\frac{\\sqrt[3]{x}}{2}', 'simplified-radical', 'form'],
  ['y=f(x)=\\frac{\\sqrt[3]{x}}{3}', '\\frac{\\sqrt[3]{x}}{2}', 'simplified-radical', 'incorrect'],
  ['y=f(x)=\\frac{y}{2}', '\\frac{x}{2}', undefined, 'incorrect'],
  ['x=f(x)=\\frac{x}{2}', '\\frac{x}{2}', undefined, 'incorrect'],
  ['y=x=3', '3', undefined, 'incorrect'],
  ['\\frac{\\sqrt[3]{x}}{\\sqrt[3]{8}}', '\\frac{\\sqrt[3]{x}}{2}', 'simplified-radical', 'form'],
  ['\\frac{\\sqrt[3]{x}}{\\sqrt[3]{8}}', '\\frac{\\sqrt[3]{x}}{2}', undefined, 'correct'],
  ['\\frac{\\sqrt[3]{x}}{\\sqrt[3]{27}}', '\\frac{\\sqrt[3]{x}}{2}', undefined, 'incorrect'],
  ['\\frac{\\sqrt[3]{-x}}{\\sqrt[3]{8}}', '\\frac{\\sqrt[3]{x}}{2}', undefined, 'incorrect'],
  ['\\frac{|x|}{\\sqrt[3]{8}}', '\\frac{x}{2}', undefined, 'incorrect'],
];
test('Precalculus chapters 1–2 grader gaps, second round', async (t) => {
  for (const [typed, key, form, expected] of precalculusChapters1To2Second) {
    await t.test(`${typed}  vs  ${key}  [${form ?? ''}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
});

// The Precalculus chapter 3 re-review (October 4, 2026). Each `form` row is
// value-equal to its key and was graded `correct` before; each `correct` row
// is a finished writing that must keep passing.
const precalculusChapter3 = [
  // 3.1 — numeral like terms left inside a group.
  ['(3-2)+(-4-5)i', '1-9i', 'expanded no-like-terms', 'form'],
  ['1+(-4-5)i', '1-9i', 'expanded no-like-terms', 'form'],
  ['(3-2)-9i', '1-9i', 'expanded no-like-terms', 'form'],
  ['\\left(3-2\\right)+\\left(-4-5\\right)i', '1-9i', 'expanded no-like-terms', 'form'],
  ['1+i(-4-5)', '1-9i', 'expanded no-like-terms', 'form'],
  ['\\frac{3-2}{1}-9i', '1-9i', 'expanded no-like-terms', 'form'],
  ['1-(5i+4i)', '1-9i', 'expanded no-like-terms', 'form'],
  ['3-2+(-4-5)i', '1-9i', 'expanded no-like-terms', 'form'],
  ['-4\\cdot2-4\\cdot6i', '-8-24i', 'expanded no-like-terms', 'form'],
  ['-8+(-24)i', '-8-24i', 'expanded no-like-terms', 'form'],
  ['i^{35}', '-i', 'expanded no-like-terms', 'form'],
  ['1-9i', '1-9i', 'expanded no-like-terms', 'correct'],
  ['-9i+1', '1-9i', 'expanded no-like-terms', 'correct'],
  ['\\frac{2}{5}+\\frac{11}{5}i', '\\frac{2}{5}+\\frac{11}{5}i', 'expanded no-like-terms', 'correct'],
  ['(3-2)+(-4-6)i', '1-9i', 'expanded no-like-terms', 'incorrect'],
  ['x(x+5)+2(x+5)', 'x^2+7x+10', 'no-like-terms', 'correct'], // `distributed` owns this
  ['(x+2)(x+3)', 'x^2+5x+6', 'no-like-terms', 'correct'],
  // 3.5 — a remainder over a binomial divisor shares no integer content.
  ['4x^2-8x+15-\\frac{156}{8x+10}', '4x^2-8x+15-\\frac{78}{4x+5}', 'expanded no-like-terms', 'form'],
  ['4x^2-8x+15-\\frac{156}{8x+10}', '4x^2-8x+15-\\frac{78}{4x+5}', 'expanded distributed no-like-terms', 'form'],
  ['4x^2-8x+15-\\frac{39}{2x+2.5}', '4x^2-8x+15-\\frac{78}{4x+5}', 'expanded no-like-terms', 'form'],
  ['x+1+\\frac{2x+4}{2x^2+6}', 'x+1+\\frac{x+2}{x^2+3}', 'no-like-terms', 'form'],
  ['4x^2-8x+15-\\frac{78}{4x+5}', '4x^2-8x+15-\\frac{78}{4x+5}', 'expanded no-like-terms', 'correct'],
  ['4x^2-8x+15+\\frac{-78}{4x+5}', '4x^2-8x+15-\\frac{78}{4x+5}', 'expanded no-like-terms', 'correct'],
  ['x+5+\\frac{3}{x-2}', 'x+5+\\frac{3}{x-2}', 'no-like-terms', 'correct'],
  ['4x^2-8x+15-\\frac{156}{8x+10}', '4x^2-8x+16-\\frac{78}{4x+5}', 'expanded no-like-terms', 'incorrect'],
  // 3.9 — a variation constant not yet divided out.
  ['y=\\frac{20}{4}x^2', 'y=5x^2', 'single-term', 'form'],
  ['\\frac{20}{4}x^2', '5x^2', 'single-term', 'form'],
  ['\\frac{20x^2}{4}', '5x^2', 'single-term', 'form'],
  ['\\frac{5}{1}x^2', '5x^2', 'single-term', 'form'],
  ['-\\frac{20}{4}x^2', '-5x^2', 'single-term', 'form'],
  ['y=5x^2', 'y=5x^2', 'single-term', 'correct'],
  ['\\frac{3}{4}x^2', '\\frac{3}{4}x^2', 'single-term', 'correct'],
  ['\\frac{3x^2}{4}', '\\frac{3}{4}x^2', 'single-term', 'correct'],
  ['\\frac{-3}{4}x^2', '-\\frac{3}{4}x^2', 'single-term', 'correct'],
  ['\\frac{20}{4}x^2', '6x^2', 'single-term', 'incorrect'],
  ['y=\\frac{80}{16}x^2', 'y=5x^2', 'single-term', 'form'],
  ['y=\\frac{80x^2}{16}', 'y=5x^2', 'single-term', 'form'],
  ['y=\\frac{100}{10}xzw', 'y=10xzw', 'single-term', 'form'],
  ['y=\\frac{100xzw}{10}', 'y=10xzw', 'single-term', 'form'],
  ['y=10xzw', 'y=10xzw', 'single-term', 'correct'],
  ['y=\\frac{3x^2}{4}', 'y=\\frac{3}{4}x^2', 'single-term', 'correct'],
  // 3.1 — i below a fraction bar is a division not yet carried out.
  ['\\frac{6}{i}+\\frac{4i}{i}', '4-6i', 'expanded no-like-terms', 'form'],
  ['4+\\frac{6}{i}', '4-6i', 'expanded no-like-terms', 'form'],
  ['4+\\frac{6}{i}', '4-6i', 'expanded distributed no-like-terms', 'form'],
  ['4-\\frac{6}{-i}', '4-6i', 'expanded no-like-terms', 'form'],
  ['4+6\\div i', '4-6i', 'expanded no-like-terms', 'form'],
  ['4+\\frac{6}{(i)}', '4-6i', 'expanded no-like-terms', 'form'],
  ['4+6i^{-1}', '4-6i', 'expanded no-like-terms', 'form'],
  ['\\frac{6+4i}{i}', '4-6i', 'expanded no-like-terms', 'form'],
  ['4-6i', '4-6i', 'expanded no-like-terms', 'correct'],
  ['\\tfrac{4}{17}+\\tfrac{16}{17}i', '\\tfrac{4}{17}+\\tfrac{16}{17}i', 'expanded no-like-terms', 'correct'],
  ['\\frac{4}{17}+\\frac{16i}{17}', '\\tfrac{4}{17}+\\tfrac{16}{17}i', 'no-like-terms', 'correct'],
  ['\\frac{\\pi}{2}+x', '\\frac{\\pi}{2}+x', 'no-like-terms', 'correct'],
  ['4+\\frac{6}{i}', '4+6i', 'expanded no-like-terms', 'incorrect'],
  // 3.8 — numeric work left inside a radicand.
  ['\\sqrt[3]{\\frac{V}{\\frac{4}{3}\\pi}}', '\\sqrt[3]{\\frac{3V}{4\\pi}}', 'simplified-radical', 'form'],
  ['\\sqrt[3]{\\frac{6V}{8\\pi}}', '\\sqrt[3]{\\frac{3V}{4\\pi}}', 'simplified-radical', 'form'],
  ['\\sqrt[3]{\\frac{3V}{4\\pi}}', '\\sqrt[3]{\\frac{3V}{4\\pi}}', 'simplified-radical', 'correct'],
  ['-\\sqrt{\\frac{2x-10}{6}}', '-\\sqrt{\\frac{x-5}{3}}', 'simplified-radical', 'form'],
  ['\\sqrt{2\\cdot3x}', '\\sqrt{6x}', 'simplified-radical', 'form'],
  ['-\\sqrt{\\frac{x-5}{3}}', '-\\sqrt{\\frac{x-5}{3}}', 'simplified-radical', 'correct'],
  ['\\sqrt{\\frac{4+x}{3}}', '\\sqrt{\\frac{4+x}{3}}', 'simplified-radical', 'correct'], // a sum half holds no square
  ['\\sqrt{\\frac{x}{9+x}}', '\\sqrt{\\frac{x}{9+x}}', 'simplified-radical', 'correct'],
  ['\\sqrt{\\frac{x}{4}}', '\\frac{\\sqrt{x}}{2}', 'simplified-radical', 'form'],
  ['\\sqrt{\\frac{V}{4\\pi}}', '\\sqrt{\\frac{V}{4\\pi}}', 'simplified-radical', 'form'], // keyed under `radical`
  ['\\sqrt{\\frac{V}{4\\pi}}', '\\sqrt{\\frac{V}{4\\pi}}', 'radical', 'correct'],
  ['\\frac12\\sqrt{\\frac{V}{\\pi}}', '\\sqrt{\\frac{V}{4\\pi}}', 'radical', 'correct'],
  ['\\sqrt{\\frac{3V}{12\\pi}}', '\\sqrt{\\frac{V}{4\\pi}}', 'radical', 'form'],
  ['\\sqrt{\\frac{V}{\\frac13\\pi\\cdot12}}', '\\sqrt{\\frac{V}{4\\pi}}', 'radical', 'form'],
  ['\\sqrt{\\frac{V}{\\frac{1}{3}\\pi(12)}}', '\\sqrt{\\frac{V}{4\\pi}}', 'radical', 'form'],
  ['\\sqrt{\\frac{3V}{\\pi\\cdot12}}', '\\sqrt{\\frac{V}{4\\pi}}', 'radical', 'form'],
  ['\\sqrt{\\frac{V}{2\\cdot2\\pi}}', '\\sqrt{\\frac{V}{4\\pi}}', 'radical', 'form'],
  ['\\sqrt{\\frac{V}{4\\pi\\cdot1}}', '\\sqrt{\\frac{V}{4\\pi}}', 'radical', 'form'],
  ['\\sqrt{\\frac{0.25V}{\\pi}}', '\\sqrt{\\frac{V}{4\\pi}}', 'radical', 'form'],
  ['\\sqrt{\\frac{V}{4\\pi}+0}', '\\sqrt{\\frac{V}{4\\pi}}', 'radical', 'form'],
  ['\\sqrt{\\frac{V}{4\\pi}}', '\\sqrt{\\frac{V}{3\\pi}}', 'radical', 'incorrect'],
  // 3.6 — a plain numeral is expanded, as a lone i is.
  ['2', '2', 'expanded', 'correct'],
  ['-3', '-3', 'expanded', 'correct'],
  ['2', '2', 'expanded no-like-terms', 'correct'],
  ['i', 'i', 'expanded', 'correct'],
  ['3\\cdot5', '15', 'expanded', 'form'],
  ['(2)(3)', '6', 'expanded', 'form'],
  ['2^3', '8', 'expanded', 'form'],
  // Was 'form' (only the numeral was exempt); since the chapters 9–10
  // re-review (October 6, 2026) a finished monomial is expanded too — the
  // dependent-system key `(2z-6,z+1,z)` refused itself for its `z`.
  ['x', 'x', 'expanded', 'correct'],
  ['2', '3', 'expanded', 'incorrect'],
  // Round 2 — a fraction inside a remainder's divisor.
  ['4x^2-8x+15-\\frac{78}{4(x+\\frac54)}', '4x^2-8x+15-\\frac{78}{4x+5}', 'expanded no-like-terms', 'form'],
  ['4x^2-8x+15-\\frac{39}{2(x+\\frac54)}', '4x^2-8x+15-\\frac{78}{4x+5}', 'expanded no-like-terms', 'form'],
  ['4x^2-8x+15-\\frac{78}{4x+\\frac{20}{4}}', '4x^2-8x+15-\\frac{78}{4x+5}', 'expanded no-like-terms', 'form'],
  ['4x^2-8x+15-\\frac{\\frac{78}{4}}{x+\\frac54}', '4x^2-8x+15-\\frac{78}{4x+5}', 'expanded no-like-terms', 'form'],
  ['4x^2-8x+15-\\frac{78}{(4x+5)}', '4x^2-8x+15-\\frac{78}{4x+5}', 'expanded no-like-terms', 'correct'],
  ['\\frac{5}{2(x+3)}+\\frac{5}{2(x-3)}', '\\frac{5}{2(x+3)}+\\frac{5}{2(x-3)}', 'expanded', 'correct'], // a partial-fraction key
  // Round 2 — a written zero term beside a radical.
  ['\\sqrt[3]{\\frac{3V}{4\\pi}}+0', '\\sqrt[3]{\\frac{3V}{4\\pi}}', 'simplified-radical', 'form'],
  ['0+\\sqrt[3]{\\frac{3V}{4\\pi}}', '\\sqrt[3]{\\frac{3V}{4\\pi}}', 'simplified-radical', 'form'],
  ['\\sqrt[3]{\\frac{3V}{4\\pi}}+\\sqrt{0}', '\\sqrt[3]{\\frac{3V}{4\\pi}}', 'simplified-radical', 'form'],
  ['2\\sqrt{6}i+0', '2\\sqrt{6}i', 'simplified-radical', 'form'],
  ['0+2\\sqrt{6}i+0', '0+2\\sqrt{6}i', 'simplified-radical', 'form'],
  ['0+2\\sqrt{6}i', '0+2\\sqrt{6}i', 'simplified-radical', 'correct'], // a+bi's zero real part
  ['2\\sqrt{6}i', '0+2\\sqrt{6}i', 'simplified-radical', 'correct'],
  ['0', '0', 'simplified-radical', 'correct'],
  // Round 2 — a sign stacked on a parenthesized single term.
  ['1+(-9i)', '1-9i', 'expanded no-like-terms', 'form'],
  ['-(9i)+1', '1-9i', 'expanded no-like-terms', 'form'],
  ['1-(9i)', '1-9i', 'expanded no-like-terms', 'form'],
  ['\\left(1\\right)+\\left(-9i\\right)', '1-9i', 'expanded no-like-terms', 'form'],
  ['-(9i)', '-9i', 'expanded', 'form'],
  ['x^2-(3x)', 'x^2-3x', 'expanded', 'form'],
  ['-i', '-i', 'expanded', 'correct'],
  ['-i', '-i', 'expanded no-like-terms', 'correct'],
  ['(-i)', '-i', 'expanded', 'correct'],
  ['-\\frac{3}{17}+\\frac{5}{17}i', '-\\frac{3}{17}+\\frac{5}{17}i', 'expanded no-like-terms', 'correct'],
  ['x^2-(x+1)', 'x^2-x-1', 'expanded', 'correct'], // a group holding a sum is `distributed`'s
  ['1+(-8i)', '1-9i', 'expanded no-like-terms', 'incorrect'],
];
test('Precalculus chapter 3 grader gaps', async (t) => {
  for (const [typed, key, form, expected] of precalculusChapter3) {
    await t.test(`${typed}  vs  ${key}  [${form ?? ''}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
});

// 3.6 / 3.7 / 3.2 — rows that need a mode or the feedback string: an
// unordered complex-zero list with a real member, a union of three or more
// intervals in any order (the engine nests it to the right), and a range
// written as an inequality on a function label.
const K3 = '(-\\infty,1)\\cup(1,5)\\cup(5,\\infty)';
const K5 = '(-\\infty,-2)\\cup(-2,-1)\\cup(-1,1)\\cup(1,2)\\cup(2,\\infty)';
const precalculusChapter3Modes = [
  ['2,3+2i,3-2i', '2,3+2i,3-2i', 'expanded no-like-terms', 'unordered', 'correct'],
  ['3-2i,3+2i,2', '2,3+2i,3-2i', 'expanded no-like-terms', 'unordered', 'correct'],
  ['3-2i,3+2i,1+1', '2,3+2i,3-2i', 'expanded no-like-terms', 'unordered', 'form'],
  ['3-2i,3+2i', '2,3+2i,3-2i', 'expanded no-like-terms', 'unordered', 'incorrect'],
  ['(1,5)\\cup(-\\infty,1)\\cup(5,\\infty)', K3, undefined, undefined, 'correct'],
  ['(5,\\infty)\\cup(1,5)\\cup(-\\infty,1)', K3, undefined, undefined, 'correct'],
  ['(1,3)\\cup(-\\infty,0)\\cup(5,\\infty)', '(-\\infty,0)\\cup(1,3)\\cup(5,\\infty)', undefined, undefined, 'correct'],
  ['(5,\\infty)\\cup(-\\infty,0)\\cup(1,3)', '(-\\infty,0)\\cup(1,3)\\cup(5,\\infty)', undefined, undefined, 'correct'],
  ['(-\\infty,0)\\cup(5,\\infty)\\cup(1,3)', '(-\\infty,0)\\cup(1,3)\\cup(5,\\infty)', undefined, undefined, 'correct'],
  ['(1,5)\\cup(-\\infty,1)', '(-\\infty,1)\\cup(1,5)', undefined, undefined, 'correct'],
  ['(1,5]\\cup(-\\infty,1)\\cup(5,\\infty)', K3, undefined, undefined, 'incorrect'],
  ['(1,5)\\cup(5,\\infty)', K3, undefined, undefined, 'incorrect'],
  ['(1,5)\\cup(-\\infty,1)\\cup(5,\\infty)\\cup(7,8)', K3, undefined, undefined, 'incorrect'],
  ['(1,5)\\cup(-\\infty,1)\\cup(5,\\infty)\\cup(1,5)', K3, undefined, undefined, 'incorrect'],
  ['(1,\\frac{10}{2})\\cup(-\\infty,1)\\cup(5,\\infty)', K3, 'lowest-terms', undefined, 'form'],
  ['(2,\\infty)\\cup(1,2)\\cup(-1,1)\\cup(-2,-1)\\cup(-\\infty,-2)', K5, undefined, undefined, 'correct'],
  ['(-1,1)\\cup(-\\infty,-2)\\cup(2,\\infty)\\cup(-2,-1)\\cup(1,2)', K5, undefined, undefined, 'correct'],
  ['(-1,1)\\cup(-\\infty,-2)\\cup(2,\\infty)\\cup(-2,-1)\\cup(1,3)', K5, undefined, undefined, 'incorrect'],
  ['f(x)\\ge\\frac{8}{11}', '[\\frac{8}{11},\\infty)', 'lowest-terms', undefined, 'form'],
  ['y\\ge\\frac{8}{11}', '[\\frac{8}{11},\\infty)', 'lowest-terms', undefined, 'form'],
  ['f(x)\\ge2', '[2,\\infty)', 'decimal', undefined, 'form'],
  ['2\\le f(x)', '[2,\\infty)', undefined, undefined, 'form'],
  ['-1\\le g(x)<3', '[-1,3)', undefined, undefined, 'form'],
  ['f(x)\\ge3', '[2,\\infty)', 'decimal', undefined, 'incorrect'],
  ['f(x)>2', '[2,\\infty)', 'decimal', undefined, 'incorrect'],
  ['f(2)\\ge2', '[2,\\infty)', undefined, undefined, 'incorrect'],
  ['[2,\\infty)', '[2,\\infty)', 'decimal', undefined, 'correct'],
  ['f(x)\\ge2', 'f(x)\\ge2', undefined, undefined, 'correct'],
  ['y\\ge2', 'f(x)\\ge2', undefined, undefined, 'incorrect'],
];
test('Precalculus chapter 3 grader gaps, with modes', async (t) => {
  for (const [typed, key, form, mode, expected] of precalculusChapter3Modes) {
    await t.test(`${typed}  vs  ${key}  [${form ?? ''}|${mode ?? ''}]`, () => {
      assert.equal(checkAnswer(typed, key, { form, mode }), expected);
    });
  }
  assert.equal(describeFormFeedback('f(x)\\ge\\frac{8}{11}', 'lowest-terms', '[\\frac{8}{11},\\infty)'),
    describeFormFeedback('y\\ge\\frac{8}{11}', 'lowest-terms', '[\\frac{8}{11},\\infty)'));
});

// Precalculus chapter 4 (October 4, 2026): `exponential-model`, the token for
// "find the exponential function through these two points" and "write the
// model" — one term $ab^x$ or $ae^{kx}$ (plus at most a constant shift), every
// number in it finished.
const precalculusChapter4 = [
  // the key and its finished restatements
  ['6(5)^x', '6(5)^x', 'exponential-model', 'correct'],
  ['f(x)=6(5)^x', '6(5)^x', 'exponential-model', 'correct'],
  ['y=6\\cdot5^x', '6(5)^x', 'exponential-model', 'correct'],
  ['6\\times5^x', '6(5)^x', 'exponential-model', 'correct'],
  ['5^x\\cdot6', '6(5)^x', 'exponential-model', 'correct'],
  ['6(5^x)', '6(5)^x', 'exponential-model', 'correct'],
  ['(6)(5)^x', '6(5)^x', 'exponential-model', 'correct'],
  ['6\\cdot0.2^{-x}', '6(5)^x', 'exponential-model', 'correct'],
  ['6\\cdot(\\frac{1}{5})^{-x}', '6(5)^x', 'exponential-model', 'correct'],
  // half-worked: a power, a root, a fraction or a factor still to work
  ['6\\cdot125^{x/3}', '6(5)^x', 'exponential-model', 'form'],
  ['6(\\sqrt[3]{125})^x', '6(5)^x', 'exponential-model', 'form'],
  ['6\\cdot\\sqrt{25}^x', '6(5)^x', 'exponential-model', 'form'],
  ['\\frac{750}{125}(5)^x', '6(5)^x', 'exponential-model', 'form'],
  ['\\frac{6}{1}5^x', '6(5)^x', 'exponential-model', 'form'],
  ['6\\cdot5^{x}\\cdot1', '6(5)^x', 'exponential-model', 'form'],
  ['6\\cdot5^{x}\\cdot5^0', '6(5)^x', 'exponential-model', 'form'],
  ['6\\cdot5^{x}+0', '6(5)^x', 'exponential-model', 'form'],
  ['6\\cdot5^x+\\sqrt{1}-1', '6(5)^x', 'exponential-model', 'form'],
  ['6\\cdot5^{1x}', '6(5)^x', 'exponential-model', 'form'],
  ['6\\cdot5^{-(-x)}', '6(5)^x', 'exponential-model', 'form'],
  ['6\\cdot(5^{1})^x', '6(5)^x', 'exponential-model', 'form'],
  ['30\\cdot5^{x-1}', '6(5)^x', 'exponential-model', 'form'],
  ['\\frac{6\\cdot5^x}{1}', '6(5)^x', 'exponential-model', 'form'],
  ['e^{\\ln6}5^x', '6(5)^x', 'exponential-model', 'form'],
  // an exact log rate is a finished continuous-form model ("keep k exact")
  ['6e^{(\\ln5)x}', '6(5)^x', 'exponential-model', 'correct'],
  ['6e^{(\\ln5)\\cdot1x}', '6(5)^x', 'exponential-model', 'form'],
  ['7(5)^x', '6(5)^x', 'exponential-model', 'incorrect'],
  // base e: the rate a finished numeral, never a logarithm or a power to take
  ['A(t)=200e^{-0.0231t}', '200e^{-0.0231t}', 'exponential-model', 'correct'],
  ['200(e^{-0.0231})^t', '200e^{-0.0231t}', 'exponential-model', 'form'],
  ['200e^{\\frac{\\ln 0.5}{30}t}', '200e^{\\frac{\\ln 0.5}{30}t}', 'exponential-model', 'correct'],
  ['200e^{\\frac{\\ln 0.5}{30}t}', '200e^{-0.0231t}', 'exponential-model', 'incorrect'],
  ['200e^{\\ln0.5/30t}', '200e^{\\frac{\\ln 0.5}{30}t}', 'exponential-model', 'incorrect'],
  ['e^{0.5x}', 'e^{0.5x}', 'exponential-model', 'correct'],
  ['e^{\\frac{x}{2}}', 'e^{0.5x}', 'exponential-model', 'correct'],
  ['e^{x/2}', 'e^{0.5x}', 'exponential-model', 'correct'],
  ['e^{\\frac{1}{2}x}', 'e^{0.5x}', 'exponential-model', 'correct'],
  ['2e^{(0.5)x}', '2e^{0.5x}', 'exponential-model', 'correct'],
  ['(e^{0.5})^x', 'e^{0.5x}', 'exponential-model', 'form'],
  ['e^{\\frac{2}{4}x}', 'e^{0.5x}', 'exponential-model', 'form'],
  ['e^{\\frac{2x}{4}}', 'e^{0.5x}', 'exponential-model', 'form'],
  ['2e^{0.25\\cdot2x}', '2e^{0.5x}', 'exponential-model', 'form'],
  ['2e^{-(-0.5)x}', '2e^{0.5x}', 'exponential-model', 'form'],
  ['2(\\sqrt{e})^x', '2e^{0.5x}', 'exponential-model', 'form'],
  ['\\sqrt{4}e^{0.5x}', '2e^{0.5x}', 'exponential-model', 'form'],
  // rounded keys: the value check admits only the key's own digits
  ['N(t)=80(1.1447)^t', '80(1.1447)^t', 'exponential-model', 'correct'],
  ['f(x)=2.4492(0.6389)^x', '2.4492(0.6389)^x', 'exponential-model', 'correct'],
  ['2.449(0.639)^x', '2.4492(0.6389)^x', 'exponential-model', 'incorrect'],
  ['(1.5)^x\\cdot100', '100(1.5)^x', 'exponential-model', 'correct'],
  ['(\\frac{6}{5})^x', '1.2^x', 'exponential-model', 'correct'],
  ['(\\frac{12}{10})^x', '1.2^x', 'exponential-model', 'form'],
  // a simplified root is a finished numeral
  ['\\sqrt{2}(\\sqrt{2})^x', '\\sqrt{2}(\\sqrt{2})^x', 'exponential-model', 'correct'],
  // one constant shift, finished, on either side
  ['-10^{x}+7', '-10^{x}+7', 'exponential-model', 'correct'],
  ['7-10^x', '-10^{x}+7', 'exponential-model', 'correct'],
  ['-10^x+\\frac{14}{2}', '-10^{x}+7', 'exponential-model', 'form'],
  ['-10^x+8-1', '-10^{x}+7', 'exponential-model', 'form'],
  ['90e^{-0.008377t}+75', '90e^{-0.008377t}+75', 'exponential-model', 'correct'],
  ['-\\frac{1}{3}e^{x}-2', '-\\frac{1}{3}e^{x}-2', 'exponential-model', 'correct'],
  ['4(\\frac{1}{3})^x', '4(3)^{-x}', 'exponential-model', 'correct'],
  ['\\frac{4}{3^x}', '4(3)^{-x}', 'exponential-model', 'form'],
  ['P_n=293\\cdot1.026^n', 'P_n=293\\cdot1.026^n', 'exponential-model', 'correct'],
  // a rounded model typed with more places than the key rounds to: `form`
  // (round as asked), never `correct`, and only when every part agrees (4.8)
  ['522.8858598(1.196452561)^x', '522.8859(1.1965)^x', 'exponential-model', 'form'],
  ['f(x)=522.8858598\\cdot1.196452561^x', '522.8859(1.1965)^x', 'exponential-model', 'form'],
  ['522.8858598(1.196452561)^x', '522.8859(1.1965)^x', undefined, 'incorrect'],
  ['522.88590(1.19650)^x', '522.8859(1.1965)^x', 'exponential-model', 'correct'],
  ['522.89(1.1965)^x', '522.8859(1.1965)^x', 'exponential-model', 'incorrect'],
  ['522.8858598(1.1966)^x', '522.8859(1.1965)^x', 'exponential-model', 'incorrect'],
  ['-522.8858598(1.196452561)^x', '522.8859(1.1965)^x', 'exponential-model', 'incorrect'],
  ['522.8858598(1.196452561)^{-x}', '522.8859(1.1965)^x', 'exponential-model', 'incorrect'],
  ['522.8858598(1.196452561)^x+1', '522.8859(1.1965)^x', 'exponential-model', 'incorrect'],
  ['18.3\\cdot1.025^x', '18\\cdot1.025^x', 'exponential-model', 'form'],
  ['731.92e^{-0.30381x}', '731.92e^{-0.3038x}', 'exponential-model base-e', 'form'],
  ['731.92e^{-0.30389x}', '731.92e^{-0.3038x}', 'exponential-model base-e', 'incorrect'],
  ['75+90e^{-0.0083771t}', '90e^{-0.008377t}+75', 'exponential-model', 'form'],
  ['90e^{-0.0083771t}-75', '90e^{-0.008377t}+75', 'exponential-model', 'incorrect'],
  ['6.0001(5)^x', '6(5)^x', 'exponential-model', 'incorrect'],
  ['-10.0001^x+7', '-10^{x}+7', 'exponential-model', 'incorrect'],
  // the transformed and general models (4.2, 4.7): a shift, an initial-value
  // symbol, an exact log rate; a written 1 or 0 is the step left in place
  ['-\\frac{1}{3}e^{x+0}-2', '-\\frac{1}{3}e^{x}-2', 'exponential-model', 'form'],
  ['1.25^{-1\\cdot x}', '1.25^{-x}', 'exponential-model', 'form'],
  ['-1\\cdot10^x+7', '-10^{x}+7', 'exponential-model', 'form'],
  ['1\\cdot1.2^x', '1.2^x', 'exponential-model', 'form'],
  ['4^x+1-4', '4^{x}-3', 'exponential-model', 'form'],
  ['-(10)^x+7', '-10^{x}+7', 'exponential-model', 'correct'],
  ['A_0e^{\\frac{\\ln2}{3}t}', 'A_0e^{\\frac{\\ln2}{3}t}', 'exponential-model', 'correct'],
  ['A_{0}e^{\\frac{\\ln(2)}{3}t}', 'A_0e^{\\frac{\\ln2}{3}t}', 'exponential-model', 'correct'],
  ['A_0\\cdot2^{t/3}', 'A_0e^{\\frac{\\ln2}{3}t}', 'exponential-model', 'correct'],
  ['A_0e^{\\frac{0.6931}{3}t}', 'A_0e^{\\frac{\\ln2}{3}t}', 'exponential-model', 'incorrect'],
  ['6e^{\\frac{\\ln2}{3}t}', 'A_0e^{\\frac{\\ln2}{3}t}', 'exponential-model', 'incorrect'],
  ['A_0e^{-8.7\\times10^{-9}t}', 'A_0e^{-8.7\\times10^{-9}t}', 'exponential-model', 'correct'],
  ['A_0e^{-87\\times10^{-10}t}', 'A_0e^{-8.7\\times10^{-9}t}', 'exponential-model', 'form'],
  ['3e^{(\\ln0.5)x}', '3e^{(\\ln0.5)x}', 'exponential-model base-e', 'correct'],
  ['3e^{-(\\ln2)x}', '3e^{(\\ln0.5)x}', 'exponential-model base-e', 'correct'],
  ['3(0.5)^x', '3e^{(\\ln0.5)x}', 'exponential-model base-e', 'form'],
  // a numeral base to a multiple of the variable: finished only when that
  // power of the base is irrational
  ['2^{2x}', '4^x', 'exponential-model', 'form'],
  ['1.5^{2x}', '2.25^x', 'exponential-model', 'form'],
  ['2^{0.5x}', '\\sqrt{2}^x', 'exponential-model', 'correct'],
  // an all-reals domain typed as an inequality is the notation miss (4.2)
  ['-\\infty<x<\\infty', '(-\\infty,\\infty)', undefined, 'form'],
  ['0<x<\\infty', '(0,\\infty)', undefined, 'form'],
  ['-\\infty<x\\le\\infty', '(-\\infty,\\infty)', undefined, 'incorrect'],
  ['-\\infty<x<\\infty', '(0,\\infty)', undefined, 'incorrect'],
  // a tiny constant key compares relatively: the engine's absolute 1e-10
  // made every value below it equal (4.1, the radon-222 key)
  ['3.77\\times10^{-26}', '3.77\\times10^{-26}', 'scientific-notation', 'correct'],
  ['9.99\\times10^{-12}', '3.77\\times10^{-26}', 'scientific-notation', 'incorrect'],
  ['1\\times10^{-30}', '3.77\\times10^{-26}', 'scientific-notation', 'incorrect'],
  ['3.77\\times10^{-25}', '3.77\\times10^{-26}', 'scientific-notation', 'incorrect'],
  ['5\\times10^{-26}', '3.77\\times10^{-26}', 'scientific-notation', 'incorrect'],
  ['0', '3.77\\times10^{-26}', 'scientific-notation', 'incorrect'],
  ['37.7\\times10^{-27}', '3.77\\times10^{-26}', 'scientific-notation', 'form'],
  // the letter x is a plain keyboard's times sign (November 14, 2026): read
  // as one under `scientific-notation` against a key that is one such number
  ['3.77x10^{-26}', '3.77\\times10^{-26}', 'scientific-notation', 'correct'],
  ['3.77 X 10^{-26}', '3.77\\times10^{-26}', 'scientific-notation', 'correct'],
  ['37.7x10^{-27}', '3.77\\times10^{-26}', 'scientific-notation', 'form'],
  ['3.78x10^{-26}', '3.77\\times10^{-26}', 'scientific-notation', 'incorrect'],
  ['9.6x10^4', '9.6\\times10^4', undefined, 'incorrect'],   // no token: x keeps its reading as a variable
  ['7.04x10^2', '7.04\\times10^{2}', 'sig-figs:3 last-digit:0 scientific-notation', 'correct'],
  ['7.04 x 10^2', '7.04\\times10^{2}', 'sig-figs:3 last-digit:0', 'correct'],
  ['70.4x10^1', '7.04\\times10^{2}', 'sig-figs:3 last-digit:0 scientific-notation', 'form'],
  ['7.05x10^2', '7.04\\times10^{2}', 'sig-figs:3 last-digit:0', 'incorrect'],
  ['x10^{-2}', '10^{-2}', 'sig-figs:1 last-digit:0', 'correct'],
  ['704x', '704', 'sig-figs:3 last-digit:0', 'unit'],          // an x after the whole number is still a label
  ['0.0000000000000000000000000377', '3.77\\times10^{-26}', undefined, 'correct'],
  ['(0,1\\times10^{-30})', '(0,3.77\\times10^{-26})', undefined, 'incorrect'],
  // …through the engine's chop, which numericizes these to 0
  ['\\frac{1}{3}\\times10^{-20}', '3.333333333333333\\times10^{-21}', undefined, 'correct'],
  ['e^{-50}', 'e^{-50}', undefined, 'correct'],
  ['\\frac{1}{e^{50}}', 'e^{-50}', undefined, 'correct'],
  ['e^{-49}', 'e^{-50}', undefined, 'incorrect'],
  ['2^{-80}', '8.27\\times10^{-25}', undefined, 'incorrect'],
  // an exact zero key, and ordinary keys, grade as before
  ['0', '\\tan(\\pi)', undefined, 'correct'],
  ['\\sin\\pi', '0', undefined, 'correct'],
  ['\\sin\\pi', '3.77\\times10^{-26}', undefined, 'incorrect'],
  ['0.001', '10^{-3}', undefined, 'correct'],
  ['0.00100000001', '0.001', undefined, 'incorrect'],
  ['\\cos(\\frac{\\pi}{3})', '\\frac{1}{2}', undefined, 'correct'],
  // a logarithm of a non-positive argument is not real (4.4): the engine
  // read `\\ln(-x)` as 0.904+πi and its isEqual called it `\\ln x`
  ['\\log_2(x-1)', '\\log_{2}(-(x-1))', undefined, 'incorrect'],
  ['-\\log_2(x-1)', '\\log_{2}(-(x-1))', undefined, 'incorrect'],
  ['\\log_2(x-1)+2', '\\log_2(1-x)', undefined, 'incorrect'],
  ['\\ln(x)', '\\ln(-x)', undefined, 'incorrect'],
  ['\\log(x)', '\\log(-x)', undefined, 'incorrect'],
  ['-\\log(x)', '\\log(-x)', undefined, 'incorrect'],
  ['\\ln(-x)', '\\ln(x)', undefined, 'incorrect'],
  ['\\log_2(x+1)', '\\log_{2}(-(x-1))', undefined, 'incorrect'],
  ['\\log_2(-x)+1', '\\log_{2}(-(x-1))', undefined, 'incorrect'],
  ['\\log(x-5)', '\\log(x-50)', undefined, 'incorrect'],
  ['\\log_2(1-x)', '\\log_{2}(-(x-1))', undefined, 'correct'],
  ['\\log_2(-x+1)', '\\log_{2}(-(x-1))', undefined, 'correct'],
  ['\\frac{\\ln(1-x)}{\\ln2}', '\\log_{2}(-(x-1))', undefined, 'correct'],
  ['\\ln(-x)', '\\ln(-x)', undefined, 'correct'],
  ['\\log(-x-50)', '\\log(-x-50)', undefined, 'correct'],
  // …while a log property that moves the domain still grades by value on the
  // common one, and a symbolic base is sampled like any variable
  ['\\ln(x^2)', '2\\ln x', undefined, 'correct'],
  ['\\log_2 5+\\log_2 x-\\log_2 y', '\\log_2\\frac{5x}{y}', undefined, 'correct'],
  ['3\\log_2 x+2\\log_2(x-1)', '\\log_2(x^3(x-1)^2)', 'single-logarithm', 'form'],
  ['\\log_b 8', '3\\log_b 2', undefined, 'correct'],
  ['\\log_x 8', '\\frac{3\\ln 2}{\\ln x}', undefined, 'correct'],
];
test('Precalculus chapter 4 grader gaps', async (t) => {
  for (const [typed, key, form, expected] of precalculusChapter4) {
    await t.test(`${typed}  vs  ${key}  [${form ?? ''}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
  assert.equal(describeFormFeedback('522.8858598(1.196452561)^x', 'exponential-model', '522.8859(1.1965)^x'),
    'That model is right — now round each number in it to the places the question asks for.');
  assert.equal(describeFormFeedback('6\\cdot125^{x/3}', 'exponential-model', '6(5)^x'),
    describeAnswerForm('exponential-model'));
});

// Precalculus chapter 4, round 2 (October 4, 2026): logarithm forms (4.5,
// 4.6), exact log rates in any order, and an absolute value in a log.
const precalculusChapter4Round2 = [
  // a reducible polynomial argument is a product still to split (4.5)
  ['\\frac12\\ln(x-1)+\\ln(2x+1)-\\ln(x^2-9)', '\\frac{1}{2}\\ln(x-1)+\\ln(2x+1)-\\ln(x+3)-\\ln(x-3)', 'expanded-logarithms no-like-terms', 'form'],
  ['\\frac12\\ln(x-1)+\\ln(2x+1)-\\ln(x+3)-\\ln(x-3)', '\\frac{1}{2}\\ln(x-1)+\\ln(2x+1)-\\ln(x+3)-\\ln(x-3)', 'expanded-logarithms no-like-terms', 'correct'],
  ['\\log_3(x+3)-\\log_3(x^2-3x+2)', '\\log_3(x+3)-\\log_3(x-1)-\\log_3(x-2)', 'expanded-logarithms no-like-terms', 'form'],
  ['\\ln(2x+4)', '\\ln 2+\\ln(x+2)', 'expanded-logarithms', 'form'],
  ['\\ln(x^2+1)', '\\ln(x^2+1)', 'expanded-logarithms', 'correct'],
  // a composite whole-number argument, when the key's are prime (4.5)
  ['\\log_b(14)+\\log_b(x)+\\log_b(y)', '\\log_b(2)+\\log_b(7)+\\log_b(x)+\\log_b(y)', 'expanded-logarithms no-like-terms', 'form'],
  ['\\log_b(2)+\\log_b(7)+\\log_b(x)+\\log_b(y)', '\\log_b(2)+\\log_b(7)+\\log_b(x)+\\log_b(y)', 'expanded-logarithms no-like-terms', 'correct'],
  ['\\log_b(8)+\\log_b(k)', '3\\log_b(2)+\\log_b(k)', 'expanded-logarithms no-like-terms', 'form'],
  ['\\log_b(2^3)+\\log_b(k)', '3\\log_b(2)+\\log_b(k)', 'expanded-logarithms no-like-terms', 'form'],
  ['\\log_b(4)', '2\\log_b 2', 'expanded-logarithms no-like-terms', 'form'],
  ['-k\\ln(4)', '-k\\ln(4)', 'expanded-logarithms no-like-terms', 'correct'],
  // numeral arithmetic on the coefficients, unless the key is factored out (4.5)
  ['\\frac13\\cdot2\\ln x', '\\frac{2}{3}\\ln(x)', 'expanded-logarithms no-like-terms', 'form'],
  ['\\frac{1}{3}(2\\ln x)', '\\frac{2}{3}\\ln(x)', 'expanded-logarithms no-like-terms', 'form'],
  ['\\frac{2\\ln x}{3}', '\\frac{2}{3}\\ln(x)', 'expanded-logarithms no-like-terms', 'correct'],
  ['\\frac12(3\\log x-4\\log y)', '\\frac{3}{2}\\log(x)-2\\log(y)', 'expanded-logarithms no-like-terms', 'form'],
  ['2\\log x+3\\log y+\\frac13(2\\log x+5\\log y)', '\\frac{8}{3}\\log x+\\frac{14}{3}\\log y', 'expanded-logarithms no-like-terms', 'form'],
  ['\\frac{1}{5}(4\\log_4 x-\\frac{1}{2}-3\\log_4 y-2\\log_4 z)', '\\frac{1}{5}(4\\log_4 x-\\frac{1}{2}-3\\log_4 y-2\\log_4 z)', 'expanded-logarithms', 'correct'],
  ['\\frac45\\log_4 x-\\frac{1}{10}-\\frac35\\log_4 y-\\frac25\\log_4 z', '\\frac{1}{5}(4\\log_4 x-\\frac{1}{2}-3\\log_4 y-2\\log_4 z)', 'expanded-logarithms', 'correct'],
  // single-logarithm: the condensed argument's numeral work finished (4.5)
  ['\\ln\\left(\\frac{6x^9}{3x^2}\\right)', '\\ln(2x^7)', 'single-logarithm', 'form'],
  ['\\ln(2x^7)', '\\ln(2x^7)', 'single-logarithm', 'correct'],
  ['\\log_b\\left(\\frac{28}{7}\\right)', '\\log_b(4)', 'single-logarithm', 'form'],
  ['\\log_3(4^2)', '\\log_3(16)', 'single-logarithm', 'form'],
  ['\\log_3(4\\cdot4)', '\\log_3(16)', 'single-logarithm', 'form'],
  ['\\log\\left(\\frac{5}{8}\\right)', '\\log\\left(\\frac{5}{8}\\right)', 'single-logarithm', 'correct'],
  ['\\log\\left(\\frac{15}{24}\\right)', '\\log\\left(\\frac{5}{8}\\right)', 'single-logarithm', 'form'],
  ['\\log_8(5\\cdot13xy)', '\\log_8(65xy)', 'single-logarithm', 'form'],
  ['\\log_2(x^3\\cdot(x-1)^2)', '\\log_2(x^3(x-1)^2)', 'single-logarithm', 'correct'],
  // natural-log composed with single-fraction
  ['\\frac{\\log_e 8}{\\ln 0.5}', '\\frac{\\ln(8)}{\\ln(0.5)}', 'single-fraction natural-log', 'correct'],
  ['-3', '\\frac{\\ln(8)}{\\ln(0.5)}', 'single-fraction natural-log', 'form'],
  // exact-log: a minus on the numerator's log, a finished fraction argument (4.6)
  ['\\frac{-\\ln 2}{2}', '-\\frac{1}{2}\\ln 2', 'exact-log', 'correct'],
  ['\\frac{-\\ln 38}{3}', '-\\frac{\\ln 38}{3}', 'exact-log', 'correct'],
  ['-\\frac{-\\ln 38}{3}', '\\frac{\\ln 38}{3}', 'exact-log', 'form'],
  ['\\frac{\\ln 38}{-3}', '-\\frac{\\ln 38}{3}', 'exact-log', 'form'],
  ['\\ln\\left(\\frac{1}{\\sqrt{2}}\\right)', '-\\frac{1}{2}\\ln 2', 'exact-log', 'correct'],
  ['\\frac{1}{2}\\ln\\frac{1}{2}', '-\\frac{1}{2}\\ln 2', 'exact-log', 'correct'],
  ['\\ln\\frac{\\sqrt{2}}{2}', '-\\frac{1}{2}\\ln 2', 'exact-log', 'correct'],
  ['\\frac{1}{2}\\ln\\frac{2}{4}', '-\\frac{1}{2}\\ln 2', 'exact-log', 'form'],
  ['\\ln\\frac{1}{1.4142135623730951}', '-\\frac{1}{2}\\ln 2', 'exact-log', 'form'],
  ['\\ln\\frac{1}{\\sqrt{2}}+0', '-\\frac{1}{2}\\ln 2', 'exact-log', 'form'],
  ['\\log 100', '2', 'exact-log', 'form'],
  ['\\ln 9+2', '\\ln 9+2', 'exact-log', 'correct'],
  // no-like-terms: a numeral exponent still to work (4.6)
  ['e^{\\frac{10}{2}}-1', 'e^{5}-1', 'no-like-terms', 'form'],
  ['e^{10-5}-1', 'e^{5}-1', 'expanded no-like-terms', 'form'],
  ['e^{5}-1', 'e^{5}-1', 'expanded no-like-terms', 'correct'],
  ['x^{\\frac12}+1', 'x^{\\frac12}+1', 'no-like-terms', 'correct'],
  // an exact log rate in any factor order (A1); a root left to take is not
  ['6e^{x\\ln5}', '6(5)^x', 'exponential-model', 'correct'],
  ['6e^{x\\ln(5)}', '6(5)^x', 'exponential-model', 'correct'],
  ['3e^{x\\ln0.5}', '3e^{(\\ln0.5)x}', 'base-e exponential-model', 'correct'],
  ['3e^{-x\\ln2}', '3e^{(\\ln0.5)x}', 'base-e exponential-model', 'correct'],
  ['3e^{\\ln(0.5)x}', '3e^{(\\ln0.5)x}', 'base-e exponential-model', 'correct'],
  ['3(0.5)^x', '3e^{(\\ln0.5)x}', 'base-e exponential-model', 'form'],
  ['A_0e^{\\frac{1}{3}\\ln(2)t}', 'A_0e^{\\frac{\\ln2}{3}t}', 'exponential-model', 'correct'],
  ['A_0e^{\\frac{t\\ln2}{3}}', 'A_0e^{\\frac{\\ln2}{3}t}', 'exponential-model', 'correct'],
  ['A_0e^{t\\frac{\\ln2}{3}}', 'A_0e^{\\frac{\\ln2}{3}t}', 'exponential-model', 'correct'],
  ['6e^{\\frac{x\\ln 125}{3}}', '6(5)^x', 'exponential-model', 'form'],
  ['6e^{\\frac{1}{3}\\ln(125)x}', '6(5)^x', 'exponential-model', 'form'],
  ['e^{\\frac{\\ln0.25}{2}x}', 'e^{-x\\ln2}', 'exponential-model', 'form'],
  ['6e^{x\\ln5\\cdot1}', '6(5)^x', 'exponential-model', 'form'],
  // an absolute value inside a log on one side only: the union domain (A3)
  ['\\ln|x|', '\\ln(x)', undefined, 'incorrect'],
  ['\\ln|x|', '\\ln(-x)', undefined, 'incorrect'],
  ['\\log_2|x-1|', '\\log_{2}(-(x-1))', undefined, 'incorrect'],
  ['2\\ln|x+3|-1', '2\\ln(x+3)-1', undefined, 'incorrect'],
  ['\\ln x', '\\ln|x|', undefined, 'incorrect'],
  ['\\ln|x|', '\\ln|x|', undefined, 'correct'],
  ['\\frac12\\ln(x^2)', '\\ln|x|', undefined, 'correct'],
  ['\\ln|2x|', '\\ln 2+\\ln|x|', undefined, 'correct'],
  ['\\frac{\\log_2(x^2-2x+1)}{2}', '\\log_{2}(-(x-1))', 'expanded-logarithms', 'form'],
  ['\\ln((x+3)^2)', '2\\ln(x+3)', 'expanded-logarithms', 'form'],
  ['3\\log_2x+2\\log_2(x-1)', '\\log_2(x^3(x-1)^2)', 'single-logarithm', 'form'],
];
test('Precalculus chapter 4 grader gaps, round 2', async (t) => {
  for (const [typed, key, form, expected] of precalculusChapter4Round2) {
    await t.test(`${typed}  vs  ${key}  [${form ?? ''}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
});

// Precalculus chapters 5–6 (October 4, 2026). G1: the right degree count
// typed without its mark is `form`, the mirror of a marked number against a
// bare key reporting `unit` — per list member and pair coordinate too; a
// wrong count, the key's radian value read as degrees, and written arithmetic
// stay `incorrect`. G2: `degrees` refuses numeral arithmetic under the mark,
// a fraction head held to lowest terms. G3: `single-term` and
// `simplified-radical` refuse a compound fraction, the period formula 2π/|B|
// half worked. G4: a reciprocal trigonometric function in a denominator is
// sampled (the engine cannot decide it), and `single-trig-function` refuses
// the reciprocal identity half applied unless the key writes its function
// in a denominator itself. G5: `no-like-terms` holds a trigonometric
// argument to its rules, and refuses the numeral work the engine folds (a
// numeral product, a zero term, a coefficient of 1, `+(-4)`, an undistributed
// number). G6: a bar over 1. G7: `\cos45^\circ` unspaced still writes a
// function. G8: `2(3)` is a numeral product. G9: `single-term` distributes
// over interval endpoints and takes a plain numeral.
const precalculusChapters5And6 = [
  // [typed, key, answerForm, answerMode, verdict]
  // G1 — a bare number against a degree key
  ['240', '240^\\circ', undefined, undefined, 'form'],
  ['240', '240^\\circ', 'degrees', undefined, 'form'],
  ['-135', '-135^\\circ', 'degrees', undefined, 'form'],
  ['-135', '-135^\\circ', undefined, undefined, 'form'],
  ['0', '0^\\circ', 'degrees', undefined, 'form'],
  ['1,536', '1536^\\circ', 'degrees', undefined, 'form'],
  ['250', '240^\\circ', 'degrees', undefined, 'incorrect'],
  ['135', '-135^\\circ', 'degrees', undefined, 'incorrect'],
  ['4.18879', '240^\\circ', undefined, undefined, 'incorrect'],
  ['4.18879', '240^\\circ', 'degrees', undefined, 'incorrect'],
  ['200+40', '240^\\circ', 'degrees', undefined, 'incorrect'],
  ['240x', '240^\\circ', undefined, undefined, 'incorrect'],
  ['\\frac{4\\pi}{3}', '240^\\circ', 'degrees', undefined, 'form'],
  ['\\frac{4\\pi}{3}', '240^\\circ', undefined, undefined, 'correct'],
  ['240^\\circ', '240^\\circ', 'degrees', undefined, 'correct'],
  ['-6^\\circ', '-6', undefined, undefined, 'unit'],
  // …per pair coordinate and list member
  ['(22,68)', '(22^\\circ,68^\\circ)', undefined, undefined, 'form'],
  ['(22^\\circ,68)', '(22^\\circ,68^\\circ)', undefined, undefined, 'form'],
  ['(23,68)', '(22^\\circ,68^\\circ)', undefined, undefined, 'incorrect'],
  ['(22^\\circ,68^\\circ)', '(22^\\circ,68^\\circ)', undefined, undefined, 'correct'],
  ['(22^\\circ,68^\\circ)', '(22,68)', undefined, undefined, 'unit'],
  ['(9.8489,203.96)', '(9.8489,203.96^\\circ)', undefined, undefined, 'form'],
  ['(9.8489,3.5598)', '(9.8489,203.96^\\circ)', undefined, undefined, 'incorrect'],
  ['(203.96,9.8489)', '(9.8489,203.96^\\circ)', undefined, undefined, 'incorrect'],
  ['27.7,40.5,111.8', '27.7^\\circ,40.5^\\circ,111.8^\\circ', 'degrees', undefined, 'form'],
  ['27.7^\\circ,40.5,111.8^\\circ', '27.7^\\circ,40.5^\\circ,111.8^\\circ', 'degrees', undefined, 'form'],
  ['27.7,40.6,111.8', '27.7^\\circ,40.5^\\circ,111.8^\\circ', 'degrees', undefined, 'incorrect'],
  ['68,22', '22^\\circ,68^\\circ', 'degrees', 'unordered', 'form'],
  ['68,22', '22^\\circ,68^\\circ', 'degrees', undefined, 'incorrect'],
  ['68,23', '22^\\circ,68^\\circ', 'degrees', 'unordered', 'incorrect'],
  // G2 — numeral arithmetic under the mark
  ['\\frac{720}{3}^\\circ', '240^\\circ', 'degrees', undefined, 'form'],
  ['\\frac{480}{2}^\\circ', '240^\\circ', 'degrees', undefined, 'form'],
  ['\\frac{240}{1}^\\circ', '240^\\circ', 'degrees', undefined, 'form'],
  ['\\frac{720}{3}\\degree', '240^\\circ', 'degrees', undefined, 'form'],
  ['\\frac{720}{3}°', '240^\\circ', 'degrees', undefined, 'form'],
  ['(\\frac{720}{3})^\\circ', '240^\\circ', 'degrees', undefined, 'form'],
  ['\\frac{720}{3}^\\circ,68^\\circ', '240^\\circ,68^\\circ', 'degrees', undefined, 'form'],
  ['(600-360)^\\circ', '240^\\circ', 'degrees', undefined, 'form'],
  ['{240+0}^\\circ', '240^\\circ', 'degrees', undefined, 'form'],
  ['\\frac{720^\\circ}{3}', '240^\\circ', 'degrees', undefined, 'form'],
  ['\\frac{90}{4}^\\circ', '22.5^\\circ', 'degrees', undefined, 'form'],
  ['21\\frac32^\\circ', '22.5^\\circ', 'degrees', undefined, 'form'],
  ['\\frac{-45}{-2}^\\circ', '22.5^\\circ', 'degrees', undefined, 'form'],
  ['\\frac{721}{3}^\\circ', '240^\\circ', 'degrees', undefined, 'incorrect'],
  ['\\frac{45}{2}^\\circ', '22.5^\\circ', 'degrees', undefined, 'correct'],
  ['22\\frac12^\\circ', '22.5^\\circ', 'degrees', undefined, 'correct'],
  ['-\\frac{45}{2}^\\circ', '-22.5^\\circ', 'degrees', undefined, 'correct'],
  ['48.3^\\circ', '48.3^\\circ', 'degrees', undefined, 'correct'],
  ['-135^\\circ', '-135^\\circ', 'degrees', undefined, 'correct'],
  ['\\frac{720}{3}^\\circ', '240^\\circ', undefined, undefined, 'correct'],
  // G3 — a compound fraction is not a single term
  ['\\frac{2\\pi}{\\frac13}', '6\\pi', 'radians single-term', undefined, 'form'],
  ['\\frac{2\\pi}{\\frac{1}{3}}', '6\\pi', 'radians single-term', undefined, 'form'],
  ['\\frac{2\\pi}{1/3}', '6\\pi', 'radians single-term', undefined, 'form'],
  ['2\\pi/\\frac13', '6\\pi', 'single-term', undefined, 'form'],
  ['2\\pi/(1/3)', '6\\pi', 'single-term', undefined, 'form'],
  ['2\\pi\\div\\frac13', '6\\pi', 'single-term', undefined, 'form'],
  ['\\frac{\\frac{\\pi}{3}}{2}', '\\frac{\\pi}{6}', 'single-term', undefined, 'form'],
  ['\\frac{\\pi/3}{2}', '\\frac{\\pi}{6}', 'single-term', undefined, 'form'],
  ['\\frac{\\pi}{3}/2', '\\frac{\\pi}{6}', 'single-term', undefined, 'form'],
  ['2\\pi\\cdot3', '6\\pi', 'radians single-term', undefined, 'form'],
  ['\\frac{2\\pi}{\\frac14}', '6\\pi', 'radians single-term', undefined, 'incorrect'],
  ['6\\pi', '6\\pi', 'radians single-term', undefined, 'correct'],
  ['\\frac{\\pi}{6}', '\\frac{\\pi}{6}', 'single-term', undefined, 'correct'],
  ['\\pi/6', '\\frac{\\pi}{6}', 'single-term', undefined, 'correct'],
  ['-\\frac{\\pi}{6}', '-\\frac{\\pi}{6}', 'single-term', undefined, 'correct'],
  ['\\frac{x^{1/2}}{3}', '\\frac{x^{1/2}}{3}', 'single-term', undefined, 'correct'],
  ['\\frac{3x}{4}', '\\frac34x', 'single-term', undefined, 'correct'],
  // …nor a simplified radical, and the numeral forms already refused it
  ['\\frac{2\\sqrt3}{\\frac12}', '4\\sqrt3', 'simplified-radical', undefined, 'form'],
  ['\\frac{2\\sqrt3}{1/2}', '4\\sqrt3', 'simplified-radical', undefined, 'form'],
  ['4\\sqrt3', '4\\sqrt3', 'simplified-radical', undefined, 'correct'],
  ['\\frac{\\sqrt3}{2}+\\frac{1}{2}i', '\\frac{\\sqrt3}{2}+\\frac12i', 'simplified-radical', undefined, 'correct'],
  ['\\frac{6}{\\frac12}', '12', 'lowest-terms', undefined, 'form'],
  ['6\\div\\frac12', '12', 'lowest-terms', undefined, 'form'],
  ['\\frac{6}{1/2}', '12', 'decimal', undefined, 'form'],
  ['\\frac{2\\pi}{\\frac{\\pi}{3}}', '6', 'decimal', undefined, 'form'],
  // G4 — a reciprocal trigonometric function in a denominator: the value is
  // sampled, and `single-trig-function` refuses the half-applied reciprocal
  ['\\frac{1}{\\csc t}', '\\sin t', undefined, undefined, 'correct'],
  ['\\frac{1}{\\sec t}', '\\cos t', undefined, undefined, 'correct'],
  ['\\frac{2}{\\csc t}', '2\\sin t', undefined, undefined, 'correct'],
  ['\\frac{\\cot x}{\\csc x}', '\\cos x', undefined, undefined, 'correct'],
  ['\\frac{\\sec t}{\\csc t}', '\\tan t', undefined, undefined, 'correct'],
  ['\\frac{1}{\\csc t}', '\\cos t', undefined, undefined, 'incorrect'],
  ['\\frac{1}{\\csc t}', '-\\sin t', undefined, undefined, 'incorrect'],
  ['\\frac{\\csc t}{\\sec t}', '\\tan t', undefined, undefined, 'incorrect'],
  ['\\sec(2t)', '\\frac{1}{\\cos t}', undefined, undefined, 'incorrect'],
  ['\\cot t', '\\tan t', undefined, undefined, 'incorrect'],
  ['\\frac{\\sec t}{\\csc t}', '\\tan t', 'single-trig-function', undefined, 'form'],
  ['\\frac{1}{\\csc t}', '\\sin t', 'single-trig-function', undefined, 'form'],
  ['\\frac{1}{\\cot t}', '\\tan t', 'single-trig-function', undefined, 'form'],
  ['\\frac{1}{\\cos t}', '\\sec t', 'single-trig-function', undefined, 'form'],
  ['1/\\cos t', '\\sec t', 'single-trig-function', undefined, 'form'],
  ['(\\cos t)^{-1}', '\\sec t', 'single-trig-function', undefined, 'form'],
  ['\\frac{\\sec x+\\csc x}{1+\\tan x}', '\\frac{1}{\\sin x}', 'single-trig-function', undefined, 'form'],
  ['\\frac{1}{\\sin x}', '\\frac{1}{\\sin x}', 'single-trig-function', undefined, 'correct'],
  ['\\tan t', '\\tan t', 'single-trig-function', undefined, 'correct'],
  ['2\\sin t', '2\\sin t', 'single-trig-function', undefined, 'correct'],
  ['\\frac{\\sin t}{2}', '\\frac12\\sin t', 'single-trig-function', undefined, 'correct'],
  ['\\tan(x/10)', '\\tan(x/10)', 'single-trig-function', undefined, 'correct'],
  ['\\frac{1-\\cos(4x)}{8}', '\\frac{1-\\cos(4x)}{8}', 'single-trig-function', undefined, 'correct'],
  ['\\sin^{-1}x', '\\arcsin x', 'single-trig-function', undefined, 'correct'],
  // G5 — `no-like-terms` reads a trigonometric argument, and the numeral
  // work the engine folds at the top level
  ['4\\sin(\\frac{2\\pi}{10}x-\\frac{\\pi}{5})+4', '4\\sin(\\frac{\\pi}{5}x-\\frac{\\pi}{5})+4', 'no-like-terms', undefined, 'form'],
  ['4\\sin(\\frac{2\\pi}{10}(x-1))+4', '4\\sin(\\frac{\\pi}{5}x-\\frac{\\pi}{5})+4', 'no-like-terms', undefined, 'form'],
  ['4\\sin(\\frac{\\pi}{5}x-\\frac{\\pi}{5}+2\\pi)+4', '4\\sin(\\frac{\\pi}{5}x-\\frac{\\pi}{5})+4', 'no-like-terms', undefined, 'form'],
  ['4\\sin(\\frac{\\pi}{5}(x-1))+4', '4\\sin(\\frac{\\pi}{5}x-\\frac{\\pi}{5})+4', 'no-like-terms', undefined, 'correct'],
  ['-4\\sin(-\\frac{\\pi}{5}x+\\frac{\\pi}{5})+4', '4\\sin(\\frac{\\pi}{5}x-\\frac{\\pi}{5})+4', 'no-like-terms', undefined, 'correct'],
  ['4\\cos(\\frac{\\pi}{5}x-\\frac{7\\pi}{10})+4', '4\\sin(\\frac{\\pi}{5}x-\\frac{\\pi}{5})+4', 'no-like-terms', undefined, 'correct'],
  ['4\\sin(\\frac{\\pi}{5}x-\\frac{\\pi}{5})+4', '4\\sin(\\frac{\\pi}{5}x-\\frac{\\pi}{5})+4', 'no-like-terms', undefined, 'correct'],
  ['4\\sin(\\frac{2\\pi}{10}x)+4', '4\\sin(\\frac{\\pi}{5}x-\\frac{\\pi}{5})+4', 'no-like-terms', undefined, 'incorrect'],
  ['2\\sin(\\frac{2\\pi}{4}x)-3', '2\\sin(\\frac{\\pi}{2}x)-3', 'no-like-terms', undefined, 'form'],
  ['\\sin^2(\\frac{2\\pi}{4}x)', '\\sin^2(\\frac{\\pi}{2}x)', 'no-like-terms', undefined, 'form'],
  ['2\\sin(\\frac{\\pi}{2}x)-3', '2\\sin(\\frac{\\pi}{2}x)-3', 'no-like-terms', undefined, 'correct'],
  ['4\\tan(\\frac{\\pi}{\\frac{\\pi}{2}}x)', '4\\tan(2x)', 'no-like-terms', undefined, 'form'],
  ['2\\cdot2\\tan(2x)', '4\\tan(2x)', 'no-like-terms', undefined, 'form'],
  ['4\\tan(2x)+0', '4\\tan(2x)', 'no-like-terms', undefined, 'form'],
  ['\\frac{8}{2}\\tan(2x)', '4\\tan(2x)', 'no-like-terms', undefined, 'form'],
  ['4\\tan(2x)', '4\\tan(2x)', 'no-like-terms', undefined, 'correct'],
  ['\\tan(\\frac{\\pi}{\\frac{\\pi}{3}}(x-\\frac{\\pi}{4}))+2', '\\tan(3(x-\\frac{\\pi}{4}))+2', 'no-like-terms', undefined, 'form'],
  ['1\\tan(3(x-\\frac{\\pi}{4}))+2', '\\tan(3(x-\\frac{\\pi}{4}))+2', 'no-like-terms', undefined, 'form'],
  ['\\tan(3(x-\\frac{\\pi}{4}))+2', '\\tan(3(x-\\frac{\\pi}{4}))+2', 'no-like-terms', undefined, 'correct'],
  ['\\tan(3x-\\frac{3\\pi}{4})+2', '\\tan(3(x-\\frac{\\pi}{4}))+2', 'no-like-terms', undefined, 'correct'],
  ['1\\sin(x)+2', '\\sin(x)+2', 'no-like-terms', undefined, 'form'],
  ['\\sin(1x-0)+2', '\\sin(x)+2', 'no-like-terms', undefined, 'form'],
  ['\\sin(x)+2', '\\sin(x)+2', 'no-like-terms', undefined, 'correct'],
  ['3\\cos(x)+(-4)', '3\\cos(x)-4', 'no-like-terms', undefined, 'form'],
  ['3\\cos(x)-4', '3\\cos(x)-4', 'no-like-terms', undefined, 'correct'],
  ['2x+0', '2x', 'no-like-terms', undefined, 'form'],
  ['5\\cdot2^x+1', '5\\cdot2^x+1', 'no-like-terms', undefined, 'correct'],
  ['x+10', 'x+10', 'no-like-terms', undefined, 'correct'],
  // G6 — a bar over 1 on a π multiple
  ['\\frac{2\\pi}{1}', '2\\pi', 'radians single-term', undefined, 'form'],
  ['\\frac{6\\pi}{1}', '6\\pi', 'radians single-term', undefined, 'form'],
  ['\\frac{2\\pi}{3}', '\\frac{2\\pi}{3}', 'radians single-term', undefined, 'correct'],
  // G7 — an unspaced degree argument is still a function left
  ['\\cos45^\\circ', '\\frac{\\sqrt2}{2}', 'evaluated-trig', undefined, 'form'],
  ['\\cos315^\\circ', '\\frac{\\sqrt2}{2}', 'evaluated-trig simplified-radical', undefined, 'form'],
  ['\\sin135^\\circ', '\\frac{\\sqrt2}{2}', 'evaluated-trig simplified-radical', undefined, 'form'],
  ['-\\cos45^\\circ', '-\\frac{\\sqrt2}{2}', 'evaluated-trig simplified-radical', undefined, 'form'],
  ['\\cos30^\\circ', '\\frac{\\sqrt2}{2}', 'evaluated-trig', undefined, 'incorrect'],
  ['\\cos45^\\circ', '\\frac{\\sqrt2}{2}', undefined, undefined, 'correct'],
  ['\\frac{\\sqrt2}{2}', '\\frac{\\sqrt2}{2}', 'evaluated-trig simplified-radical', undefined, 'correct'],
  ['\\ln1', '0', 'evaluated-logarithm', undefined, 'form'],
  ['0', '0', 'evaluated-logarithm', undefined, 'correct'],
  // G8 — a juxtaposed numeral product, and a number not yet distributed
  ['\\frac{\\pi}{2(3)}', '\\frac{\\pi}{6}', 'radians single-term', undefined, 'form'],
  ['\\frac{\\pi}{(2)(3)}', '\\frac{\\pi}{6}', 'radians single-term', undefined, 'form'],
  ['\\frac{1}{4}(\\frac{\\pi}{2}-2)', '\\frac{\\pi}{8}-\\frac{1}{2}', 'exact no-like-terms', undefined, 'form'],
  ['\\frac{\\pi}{2\\cdot4}-\\frac{1}{2}', '\\frac{\\pi}{8}-\\frac{1}{2}', 'exact no-like-terms', undefined, 'form'],
  ['\\frac{\\pi-4}{8}', '\\frac{\\pi}{8}-\\frac{1}{2}', 'exact no-like-terms', undefined, 'correct'],
  ['\\frac{\\pi}{8}-\\frac{1}{2}', '\\frac{\\pi}{8}-\\frac{1}{2}', 'exact no-like-terms', undefined, 'correct'],
  ['\\frac{\\pi}{8}-\\frac{1}{4}', '\\frac{\\pi}{8}-\\frac{1}{2}', 'exact no-like-terms', undefined, 'incorrect'],
  // G9 — `single-term` reads an interval endpoint by endpoint, and a plain
  // numeral is a finished term
  ['[0,\\pi]', '[0,\\pi]', 'evaluated-trig radians single-term', undefined, 'correct'],
  ['[-\\frac{\\pi}{2},\\frac{\\pi}{2}]', '[-\\frac{\\pi}{2},\\frac{\\pi}{2}]', 'evaluated-trig radians single-term', undefined, 'correct'],
  ['[0,1]', '[0,1]', 'single-term', undefined, 'correct'],
  ['(-\\infty,0]', '(-\\infty,0]', 'single-term', undefined, 'correct'],
  ['(0,\\pi)', '(0,\\pi)', 'single-term', undefined, 'correct'],
  ['0,\\pi', '0,\\pi', 'single-term', undefined, 'correct'],
  ['0', '0', 'single-term', undefined, 'correct'],
  ['-3', '-3', 'single-term', undefined, 'correct'],
  ['-0', '0', 'single-term', undefined, 'form'],
  ['[1-1,\\pi]', '[0,\\pi]', 'evaluated-trig radians single-term', undefined, 'form'],
  ['[0,\\pi+0]', '[0,\\pi]', 'evaluated-trig radians single-term', undefined, 'form'],
  ['[0,\\frac{2\\pi}{2}]', '[0,\\pi]', 'evaluated-trig radians single-term', undefined, 'form'],
  ['[0,2\\pi]', '[0,\\pi]', 'evaluated-trig radians single-term', undefined, 'incorrect'],
  ['2+3', '5', 'single-term', undefined, 'form'],
  ['\\frac{10}{2}', '5', 'single-term', undefined, 'form'],
];
test('Precalculus chapters 5–6 grader gaps', async (t) => {
  for (const [typed, key, form, mode, expected] of precalculusChapters5And6) {
    await t.test(`${typed}  vs  ${key}  [${form ?? ''}${mode ? ` ${mode}` : ''}]`, () => {
      assert.equal(checkAnswer(typed, key, { form, mode }), expected);
    });
  }
  await t.test('a dropped degree mark is told to add it, with or without `degrees`', () => {
    const sentence = 'That number is right — now write it in degrees, with the degree symbol.';
    assert.equal(describeFormFeedback('240', 'degrees', '240^\\circ'), sentence);
    assert.equal(describeFormFeedback('240', '', '240^\\circ'), sentence);
    assert.equal(describeFormFeedback('(22,68)', '', '(22^\\circ,68^\\circ)'), sentence);
    // the radian value keeps the token's own sentence
    assert.equal(describeFormFeedback('\\frac{4\\pi}{3}', 'degrees', '240^\\circ'), describeAnswerForm('degrees'));
  });
});

// Precalculus chapters 5–6, round 2 (October 4, 2026). G10: under
// `single-trig-function` the one application is the key's — the same
// function on an argument of the same value, written finished — and the
// rest is finished numeral work. A function's argument is no integer content
// of its term (`\\frac{\\cos(4x)}{8}` is reduced).
const precalculusChapters5And6Round2 = [
  // [typed, key, answerForm, answerMode, verdict]
  ['\\cos(\\frac{\\pi}{2}-t)', '\\sin t', 'single-trig-function', undefined, 'form'],
  ['\\frac{\\sin t}{1}', '\\sin t', 'single-trig-function', undefined, 'form'],
  ['\\sin t\\cdot1', '\\sin t', 'single-trig-function', undefined, 'form'],
  ['1\\sin t', '\\sin t', 'single-trig-function', undefined, 'form'],
  ['\\sin t+0', '\\sin t', 'single-trig-function', undefined, 'form'],
  ['\\sin(-t)', '-\\sin t', 'single-trig-function', undefined, 'form'],
  ['\\sin(t+2\\pi)', '\\sin t', 'single-trig-function', undefined, 'form'],
  ['\\sin(2t-t)', '\\sin t', 'single-trig-function', undefined, 'form'],
  ['\\cos t', '\\sin t', 'single-trig-function', undefined, 'incorrect'],
  ['-\\sin t', '-\\sin t', 'single-trig-function', undefined, 'correct'],
  ['\\sin(t)', '\\sin t', 'single-trig-function', undefined, 'correct'],
  ['2\\sin t', '2\\sin t', 'single-trig-function', undefined, 'correct'],
  ['\\tan(\\frac{x}{10})', '\\tan(x/10)', 'single-trig-function', undefined, 'correct'],
  ['\\tan(0.1x)', '\\tan(x/10)', 'single-trig-function', undefined, 'correct'],
  ['\\tan(\\frac{3x}{2}-\\frac{7x}{5})', '\\tan(x/10)', 'single-trig-function', undefined, 'form'],
  ['\\tan(\\frac{3}{30}x)', '\\tan(x/10)', 'single-trig-function', undefined, 'form'],
  ['\\cos2\\theta', '\\cos(2\\theta)', 'single-trig-function', undefined, 'correct'],
  ['1-2\\sin^2\\theta', '\\cos(2\\theta)', 'single-trig-function', undefined, 'form'],
  ['\\sin(90^\\circ)', '\\sin\\left(\\tfrac{\\pi}{2}\\right)', 'single-trig-function', undefined, 'correct'],
  ['\\frac{1}{8}-\\frac{\\cos(4x)}{8}', '\\frac{1-\\cos(4x)}{8}', 'single-trig-function', undefined, 'correct'],
  ['\\frac{2-2\\cos(4x)}{16}', '\\frac{1-\\cos(4x)}{8}', 'single-trig-function', undefined, 'form'],
  ['(\\sin\\theta)^2', '\\sin^2\\theta', 'single-trig-function', undefined, 'correct'],
  ['1-\\cos^2\\theta', '\\sin^2\\theta', 'single-trig-function', undefined, 'form'],
  ['2\\cos(-7x)', '2\\cos(7x)', 'single-trig-function', undefined, 'form'],
  ['2\\cos7x', '2\\cos(7x)', 'single-trig-function', undefined, 'correct'],
  ['\\sqrt2\\cos(-31^\\circ)', '\\sqrt{2}\\cos(31^\\circ)', 'single-trig-function', undefined, 'form'],
  ['\\sqrt2\\cos31^\\circ', '\\sqrt{2}\\cos(31^\\circ)', 'single-trig-function', undefined, 'correct'],
  ['\\csc x', '\\frac{1}{\\sin x}', 'single-trig-function', undefined, 'form'],
  ['\\tan(-x)', '-\\tan x', 'single-trig-function', undefined, 'form'],
  ['-\\tan(x)', '-\\tan x', 'single-trig-function', undefined, 'correct'],
  ['\\frac{1}{8}-\\frac{\\cos(4x)}{8}', '\\frac{1-\\cos(4x)}{8}', 'no-like-terms', undefined, 'correct'],
  ['\\frac{2\\cos(4x)}{8}', '\\frac{\\cos(4x)}{4}', 'no-like-terms', undefined, 'form'],
  ['\\frac{2\\sqrt2}{4}', '\\frac{\\sqrt2}{2}', 'simplified-radical', undefined, 'form'],
];
test('Precalculus chapters 5–6 grader gaps, round 2', async (t) => {
  for (const [typed, key, form, mode, expected] of precalculusChapters5And6Round2) {
    await t.test(`${typed}  vs  ${key}  [${form ?? ''}]`, () => {
      assert.equal(checkAnswer(typed, key, { form, mode }), expected);
    });
  }
});

// Precalculus chapters 7–8 re-review (October 5, 2026). Gaps G1–G15 are in
// the run's grader log; each block of rows names its rule. G1: a Greek-letter
// angle label is a one-letter label (law-of-sines stems name α, β, γ), a
// leading ≈ is dropped on a degree-marked bare-number key and on each member
// of a list of bare numbers, and a labelled bare count still hears that its
// degree mark is missing.
const precalculusChapters7And8 = [
  // [typed, key, answerForm, answerMode, verdict]
  // G1 — Greek labels, ≈ on degree keys and list members
  ['\\alpha=27.7^\\circ', '27.7^\\circ', 'degrees', undefined, 'correct'],
  ['\\gamma=111.8^\\circ', '111.8^\\circ', 'degrees', undefined, 'correct'],
  ['\\theta=27.7^\\circ', '27.7^\\circ', 'degrees', undefined, 'correct'],
  ['27.7^\\circ=\\alpha', '27.7^\\circ', 'degrees', undefined, 'correct'],
  ['C=95.5^\\circ', '95.5^\\circ', 'degrees', undefined, 'correct'],
  ['\\alpha=27.7^\\circ,\\beta=40.5^\\circ,\\gamma=111.8^\\circ', '27.7^\\circ,40.5^\\circ,111.8^\\circ', 'degrees', undefined, 'correct'],
  ['\\alpha=27.7^\\circ,\\beta=111.8^\\circ,\\gamma=40.5^\\circ', '27.7^\\circ,40.5^\\circ,111.8^\\circ', 'degrees', undefined, 'incorrect'],
  ['\\alpha=27.8^\\circ', '27.7^\\circ', 'degrees', undefined, 'incorrect'],
  // A subscripted Greek letter in the answer is not the label's letter.
  ['\\theta(t)=\\theta_{0}\\cos(\\sqrt{\\frac{g}{L}}t)', '\\theta_{0}\\cos(\\sqrt{\\frac{g}{L}}t)', undefined, undefined, 'correct'],
  ['\\theta(t)=\\theta_0\\cos(\\sqrt{\\frac{g}{L}}t)', '\\theta_{0}\\cos(\\sqrt{\\frac{g}{L}}t)', undefined, undefined, 'correct'],
  ['\\theta(t)=\\theta_{0}\\sin(\\sqrt{\\frac{g}{L}}t)', '\\theta_{0}\\cos(\\sqrt{\\frac{g}{L}}t)', undefined, undefined, 'incorrect'],
  ['\\theta(t)=\\theta\\cos(\\sqrt{\\frac{g}{L}}t)', '\\theta_{0}\\cos(\\sqrt{\\frac{g}{L}}t)', undefined, undefined, 'incorrect'],
  ['\\alpha=180^\\circ-152.3^\\circ', '27.7^\\circ', 'degrees', undefined, 'form'],
  ['\\alpha=\\frac{55.4}{2}^\\circ', '27.7^\\circ', 'degrees', undefined, 'form'],
  ['\\alpha=27.7', '27.7', 'decimal', undefined, 'correct'],
  ['\\alpha=7+6', '13', 'decimal', undefined, 'form'],
  ['\\pi=27.7^\\circ', '27.7^\\circ', 'degrees', undefined, 'form'],
  ['\\alpha\\approx27.7^\\circ', '27.7^\\circ', 'degrees', undefined, 'correct'],
  ['\\alpha \\approx 27.7^\\circ', '27.7^\\circ', 'degrees', undefined, 'correct'],
  ['\\approx27.7^\\circ', '27.7^\\circ', 'degrees', undefined, 'correct'],
  ['≈27.7°', '27.7^\\circ', 'degrees', undefined, 'correct'],
  ['\\alpha\\approx27.8^\\circ', '27.7^\\circ', 'degrees', undefined, 'incorrect'],
  ['2\\approx27.7^\\circ', '27.7^\\circ', 'degrees', undefined, 'incorrect'],
  ['27.7^\\circ\\approx', '27.7^\\circ', 'degrees', undefined, 'invalid'],
  ['\\alpha\\approx27.7', '27.7', undefined, undefined, 'correct'],
  ['\\alpha\\approx27.7^\\circ,\\beta\\approx40.5^\\circ,\\gamma\\approx111.8^\\circ', '27.7^\\circ,40.5^\\circ,111.8^\\circ', 'degrees', undefined, 'correct'],
  ['\\approx27.7^\\circ, \\approx40.5^\\circ, \\approx111.8^\\circ', '27.7^\\circ,40.5^\\circ,111.8^\\circ', 'degrees', undefined, 'correct'],
  ['\\approx1.2,\\approx3.4', '1.2,3.4', undefined, undefined, 'correct'],
  ['\\approx3.4,\\approx1.2', '1.2,3.4', undefined, 'unordered', 'correct'],
  ['\\approx1.3,\\approx3.4', '1.2,3.4', undefined, undefined, 'incorrect'],
  // …and a labelled bare count is told its mark is missing
  ['A=27.7', '27.7^\\circ', 'degrees', undefined, 'form'],
  ['\\alpha\\approx27.7', '27.7^\\circ', 'degrees', undefined, 'form'],
  ['\\alpha=27.7,\\beta=40.5,\\gamma=111.8', '27.7^\\circ,40.5^\\circ,111.8^\\circ', 'degrees', undefined, 'form'],
  ['\\alpha=27.8', '27.7^\\circ', 'degrees', undefined, 'incorrect'],
  ['\\alpha=0.4835', '27.7^\\circ', 'degrees', undefined, 'incorrect'],
  ['A=2+25.7', '27.7^\\circ', 'degrees', undefined, 'incorrect'],
  // no-like-terms reads trig arguments without degree marks, every summed group, a numeral times a fraction, a numeral power, a variable-free squared sum; a trig term is no numeral like term or zero term
  ['\\frac34(\\cos180^\\circ+i\\sin180^\\circ)', '\\frac34(\\cos180^\\circ+i\\sin180^\\circ)', 'no-like-terms', undefined, 'correct'],
  ['\\frac34(\\cos\\pi+i\\sin\\pi)', '\\frac34(\\cos\\pi+i\\sin\\pi)', 'no-like-terms', undefined, 'correct'],
  ['\\frac34(\\cos(120^\\circ+60^\\circ)+i\\sin(120^\\circ+60^\\circ))', '\\frac34(\\cos180^\\circ+i\\sin180^\\circ)', 'no-like-terms', undefined, 'form'],
  ['0.75(\\cos180^\\circ+i\\sin180^\\circ)', '\\frac34(\\cos180^\\circ+i\\sin180^\\circ)', 'no-like-terms', undefined, 'correct'],
  ['125(\\cos(3\\cdot45^\\circ)+i\\sin(3\\cdot45^\\circ))', '125(\\cos135^\\circ+i\\sin135^\\circ)', 'simplified-radical no-like-terms', undefined, 'form'],
  ['3(\\cos\\frac{240^\\circ}{3}+i\\sin\\frac{240^\\circ}{3})', '3(\\cos80^\\circ+i\\sin80^\\circ)', 'simplified-radical no-like-terms', undefined, 'form'],
  ['\\tan(\\frac{15x-14x}{10})', '\\tan\\left(\\frac{x}{10}\\right)', 'single-trig-function', undefined, 'form'],
  ['\\frac{-\\sqrt3+1}{1-(-\\sqrt3)}', '\\frac{1-\\sqrt3}{1+\\sqrt3}', 'evaluated-trig no-like-terms', undefined, 'form'],
  ['\\frac{-\\sqrt3+1}{1-(-\\sqrt3)(1)}', '\\frac{1-\\sqrt3}{1+\\sqrt3}', 'evaluated-trig no-like-terms', undefined, 'form'],
  ['\\frac{1-\\sqrt3}{1+\\sqrt3}', '\\frac{1-\\sqrt3}{1+\\sqrt3}', 'evaluated-trig no-like-terms', undefined, 'correct'],
  ['\\sqrt3-2', '\\frac{1-\\sqrt3}{1+\\sqrt3}', 'evaluated-trig no-like-terms', undefined, 'correct'],
  ['5^3(\\cos135^\\circ+i\\sin135^\\circ)', '125(\\cos135^\\circ+i\\sin135^\\circ)', 'simplified-radical no-like-terms', undefined, 'form'],
  ['125(\\cos135^\\circ+i\\sin135^\\circ)', '125(\\cos135^\\circ+i\\sin135^\\circ)', 'simplified-radical no-like-terms', undefined, 'correct'],
  ['3^2(\\cos(2\\cdot120^\\circ)+i\\sin(2\\cdot120^\\circ))', '9(\\cos240^\\circ+i\\sin240^\\circ)', 'simplified-radical no-like-terms', undefined, 'form'],
  ['9(\\cos240^\\circ+i\\sin240^\\circ)', '9(\\cos240^\\circ+i\\sin240^\\circ)', 'simplified-radical no-like-terms', undefined, 'correct'],
  ['2\\sqrt2(\\cos(2\\cdot\\frac{7\\pi}{16})+i\\sin(2\\cdot\\frac{7\\pi}{16}))', '2\\sqrt2\\left(\\cos\\frac{7\\pi}{8}+i\\sin\\frac{7\\pi}{8}\\right)', 'simplified-radical no-like-terms', undefined, 'form'],
  ['2\\sqrt2\\left(\\cos\\frac{7\\pi}{8}+i\\sin\\frac{7\\pi}{8}\\right)', '2\\sqrt2\\left(\\cos\\frac{7\\pi}{8}+i\\sin\\frac{7\\pi}{8}\\right)', 'simplified-radical no-like-terms', undefined, 'correct'],
  ['2\\cdot\\frac{\\sqrt2}{2}\\cos(31^\\circ)', '\\sqrt{2}\\cos(31^\\circ)', 'single-trig-function simplified-radical no-like-terms', undefined, 'form'],
  ['2(\\frac{\\sqrt2}{2})\\cos(31^\\circ)', '\\sqrt{2}\\cos(31^\\circ)', 'single-trig-function simplified-radical no-like-terms', undefined, 'form'],
  ['\\sqrt2\\cos31^\\circ', '\\sqrt{2}\\cos(31^\\circ)', 'single-trig-function simplified-radical no-like-terms', undefined, 'correct'],
  ['\\sin(2\\cdot\\frac{\\pi}{4})', '\\sin\\left(\\tfrac{\\pi}{2}\\right)', 'single-trig-function', undefined, 'form'],
  ['\\sin(\\frac{\\pi}{2})', '\\sin\\left(\\tfrac{\\pi}{2}\\right)', 'single-trig-function', undefined, 'correct'],
  ['\\frac14\\cdot\\frac{1-\\cos(4x)}{2}', '\\frac{1-\\cos(4x)}{8}', 'single-trig-function', undefined, 'form'],
  ['\\frac14(\\frac{1-\\cos(4x)}{2})', '\\frac{1-\\cos(4x)}{8}', 'single-trig-function no-like-terms', undefined, 'form'],
  ['\\frac{1-\\cos(4x)}{8}', '\\frac{1-\\cos(4x)}{8}', 'single-trig-function', undefined, 'correct'],
  ['\\frac{1}{8}-\\frac{\\cos(4x)}{8}', '\\frac{1-\\cos(4x)}{8}', 'single-trig-function', undefined, 'correct'],
  ['\\frac{(1-\\sqrt3)^2}{-2}', '\\frac{1-\\sqrt3}{1+\\sqrt3}', 'evaluated-trig no-like-terms', undefined, 'form'],
  ['3.2\\times10^{-3}', '3.2\\times10^{-3}', 'no-like-terms', undefined, 'correct'],
  ['\\frac{\\sqrt2}{2}\\cdot2', '\\sqrt2', 'no-like-terms', undefined, 'form'],
  ['5\\cdot2^x', '5\\cdot2^x', 'no-like-terms', undefined, 'correct'],
  // single-fraction steps over a function's argument
  ['\\frac{1-\\cos(4x)}{8}', '\\frac{1-\\cos(4x)}{8}', 'single-trig-function single-fraction reduced-fraction', undefined, 'correct'],
  ['\\frac{1-\\cos4x}{8}', '\\frac{1-\\cos(4x)}{8}', 'single-trig-function single-fraction reduced-fraction', undefined, 'correct'],
  ['\\frac{2-2\\cos(4x)}{16}', '\\frac{1-\\cos(4x)}{8}', 'single-trig-function single-fraction reduced-fraction', undefined, 'form'],
  ['\\frac14\\cdot\\frac{1-\\cos(4x)}{2}', '\\frac{1-\\cos(4x)}{8}', 'single-trig-function single-fraction reduced-fraction', undefined, 'form'],
  ['\\frac{1}{8}-\\frac{\\cos(4x)}{8}', '\\frac{1-\\cos(4x)}{8}', 'single-trig-function single-fraction reduced-fraction', undefined, 'form'],
  ['\\frac{3(x+5)+1}{2}', '\\frac{3x+16}{2}', 'single-fraction', undefined, 'form'],
  // no-trig-products and trig-product; distributed steps over trig arguments
  ['\\sin(x)\\cos(x)+\\sin(y)\\cos(y)', '\\frac{1}{2}\\sin(2x)+\\frac{1}{2}\\sin(2y)', 'no-trig-products no-like-terms', undefined, 'form'],
  ['\\frac{1}{2}\\sin(2x)+\\frac{1}{2}\\sin(2y)', '\\frac{1}{2}\\sin(2x)+\\frac{1}{2}\\sin(2y)', 'no-trig-products no-like-terms', undefined, 'correct'],
  ['\\frac{\\sin(2x)+\\sin(2y)}{2}', '\\frac{1}{2}\\sin(2x)+\\frac{1}{2}\\sin(2y)', 'no-trig-products no-like-terms', undefined, 'correct'],
  ['\\frac{1}{2}\\sin(2x)+\\frac{1}{2}\\sin(2y)', '\\frac{1}{2}\\sin(2x)+\\frac{1}{2}\\sin(2y)', 'expanded distributed no-like-terms', undefined, 'correct'],
  ['\\cos(80^\\circ)-\\cos(120^\\circ)', '\\cos(80^\\circ)-\\cos(120^\\circ)', 'expanded distributed no-like-terms', undefined, 'correct'],
  ['\\cos x\\cos\\frac{2\\pi}{3}-\\sin x\\sin\\frac{2\\pi}{3}', '-\\frac{1}{2}\\cos x-\\frac{\\sqrt3}{2}\\sin x', 'no-trig-products no-like-terms', undefined, 'form'],
  ['-\\frac12\\cos x-\\sin\\frac{2\\pi}{3}\\sin x', '-\\frac{1}{2}\\cos x-\\frac{\\sqrt3}{2}\\sin x', 'no-trig-products no-like-terms', undefined, 'form'],
  ['-\\frac{1}{2}\\cos x-\\frac{\\sqrt3}{2}\\sin x', '-\\frac{1}{2}\\cos x-\\frac{\\sqrt3}{2}\\sin x', 'no-trig-products no-like-terms', undefined, 'correct'],
  ['-\\frac{\\sqrt3}{2}\\sin x-\\frac{1}{2}\\cos x', '-\\frac{1}{2}\\cos x-\\frac{\\sqrt3}{2}\\sin x', 'no-trig-products no-like-terms', undefined, 'correct'],
  ['\\sin x\\cos\\frac{3\\pi}{4}-\\cos x\\sin\\frac{3\\pi}{4}', '-\\frac{\\sqrt2}{2}\\sin x-\\frac{\\sqrt2}{2}\\cos x', 'no-trig-products no-like-terms', undefined, 'form'],
  ['\\frac{(1-\\cos(6x))^2}{4}', '\\frac{3+\\cos(12x)-4\\cos(6x)}{8}', 'no-trig-products no-like-terms', undefined, 'form'],
  ['\\frac{3+\\cos(12x)-4\\cos(6x)}{8}', '\\frac{3+\\cos(12x)-4\\cos(6x)}{8}', 'no-trig-products no-like-terms', undefined, 'correct'],
  ['\\frac38+\\frac{\\cos(12x)}{8}-\\frac{\\cos(6x)}{2}', '\\frac{3+\\cos(12x)-4\\cos(6x)}{8}', 'no-trig-products no-like-terms', undefined, 'correct'],
  ['\\frac{5}{2}+5\\cos(2x)+\\frac{5}{2}\\cos^2(2x)', '\\frac{15}{4}+5\\cos(2x)+\\frac{5}{4}\\cos(4x)', 'no-trig-products no-like-terms', undefined, 'form'],
  ['\\frac{15}{4}+5\\cos(2x)+\\frac{5}{4}\\cos(4x)', '\\frac{15}{4}+5\\cos(2x)+\\frac{5}{4}\\cos(4x)', 'no-trig-products no-like-terms', undefined, 'correct'],
  ['\\frac{15}{4}+5\\cos(2x)+\\frac{5}{4}(2\\cos^2(2x)-1)', '\\frac{15}{4}+5\\cos(2x)+\\frac{5}{4}\\cos(4x)', 'no-trig-products no-like-terms', undefined, 'form'],
  ['\\frac{10}{4}+5\\cos(2x)+\\frac{5}{4}\\cos(4x)+\\frac54', '\\frac{15}{4}+5\\cos(2x)+\\frac{5}{4}\\cos(4x)', 'no-trig-products no-like-terms', undefined, 'form'],
  ['\\frac{\\sin(2x)}{2\\cos x}', '\\sin x', 'no-trig-products', undefined, 'form'],
  ['2\\sin(2\\theta)\\cos(\\theta)', '2\\sin(2\\theta)\\cos(\\theta)', 'trig-product', undefined, 'correct'],
  ['2\\cos\\theta\\sin2\\theta', '2\\sin(2\\theta)\\cos(\\theta)', 'trig-product', undefined, 'correct'],
  ['\\sin(3\\theta)+\\sin(\\theta)', '2\\sin(2\\theta)\\cos(\\theta)', 'trig-product', undefined, 'form'],
  ['2\\sin(\\frac{3\\theta+\\theta}{2})\\cos(\\frac{3\\theta-\\theta}{2})', '2\\sin(2\\theta)\\cos(\\theta)', 'trig-product', undefined, 'form'],
  ['2\\sin(\\frac{4\\theta}{2})\\cos(\\frac{2\\theta}{2})', '2\\sin(2\\theta)\\cos(\\theta)', 'trig-product', undefined, 'form'],
  ['2\\sin(2\\theta)\\cos(-\\theta)', '2\\sin(2\\theta)\\cos(\\theta)', 'trig-product', undefined, 'form'],
  ['2\\sin(2\\theta)\\cos\\theta+0', '2\\sin(2\\theta)\\cos(\\theta)', 'trig-product', undefined, 'form'],
  ['1\\cdot2\\sin(2\\theta)\\cos(\\theta)', '2\\sin(2\\theta)\\cos(\\theta)', 'trig-product', undefined, 'form'],
  ['4\\sin(\\theta)\\cos^2(\\theta)', '2\\sin(2\\theta)\\cos(\\theta)', 'trig-product', undefined, 'form'],
  ['2\\cos(5t)\\cos(t)', '2\\cos(5t)\\cos(t)', 'trig-product', undefined, 'correct'],
  ['\\cos(6t)+\\cos(4t)', '2\\cos(5t)\\cos(t)', 'trig-product', undefined, 'form'],
  ['-2\\sin(3x)\\sin(x)', '-2\\sin(3x)\\sin(x)', 'trig-product', undefined, 'correct'],
  ['2\\sin(-3x)\\sin(x)', '-2\\sin(3x)\\sin(x)', 'trig-product', undefined, 'form'],
  ['-2\\sin x\\sin3x', '-2\\sin(3x)\\sin(x)', 'trig-product', undefined, 'correct'],
  ['2\\sin(2\\theta)\\cos(\\theta)', '2\\sin(2\\theta)\\cos(\\theta)', undefined, undefined, 'correct'],
  ['2\\cdot\\sin(2\\theta)\\cos(\\theta)', '2\\sin(2\\theta)\\cos(\\theta)', 'trig-product', undefined, 'correct'],
  ['\\frac{2\\sin(2\\theta)}{\\sec\\theta}', '2\\sin(2\\theta)\\cos(\\theta)', 'trig-product', undefined, 'form'],
  ['-2\\sin(25^\\circ)\\sin(10^\\circ)', '-2\\sin(25^\\circ)\\sin(10^\\circ)', 'trig-product', undefined, 'correct'],
  ['-2\\sin(\\frac{60^\\circ-10^\\circ}{2})\\sin(10^\\circ)', '-2\\sin(25^\\circ)\\sin(10^\\circ)', 'trig-product', undefined, 'form'],
  // simplified-radical takes a nested radical
  ['\\frac{\\sqrt{2-\\sqrt2}}{2}', '\\frac{\\sqrt{2-\\sqrt2}}{2}', 'evaluated-trig simplified-radical', undefined, 'correct'],
  ['\\frac12\\sqrt{2-\\sqrt2}', '\\frac{\\sqrt{2-\\sqrt2}}{2}', 'evaluated-trig simplified-radical', undefined, 'correct'],
  ['\\frac{\\sqrt{2-\\sqrt{2}}}{2}', '\\frac{\\sqrt{2-\\sqrt2}}{2}', 'evaluated-trig simplified-radical', undefined, 'correct'],
  ['\\sqrt{\\frac{2-\\sqrt2}{4}}', '\\frac{\\sqrt{2-\\sqrt2}}{2}', 'evaluated-trig simplified-radical', undefined, 'form'],
  ['\\sqrt{\\frac{1-\\frac{\\sqrt2}{2}}{2}}', '\\frac{\\sqrt{2-\\sqrt2}}{2}', 'evaluated-trig simplified-radical', undefined, 'form'],
  ['\\frac{2\\sqrt{2-\\sqrt2}}{4}', '\\frac{\\sqrt{2-\\sqrt2}}{2}', 'evaluated-trig simplified-radical', undefined, 'form'],
  ['\\frac{\\sqrt{4-2\\sqrt2}}{\\sqrt8}', '\\frac{\\sqrt{2-\\sqrt2}}{2}', 'evaluated-trig simplified-radical', undefined, 'form'],
  ['\\frac{\\sqrt{4-2\\sqrt2}}{2\\sqrt2}', '\\frac{\\sqrt{2-\\sqrt2}}{2}', 'evaluated-trig simplified-radical', undefined, 'form'],
  ['\\frac{\\sqrt{2+\\sqrt2-2\\sqrt2}}{2}', '\\frac{\\sqrt{2-\\sqrt2}}{2}', 'evaluated-trig simplified-radical', undefined, 'form'],
  ['\\frac{\\sqrt{3-1-\\sqrt2}}{2}', '\\frac{\\sqrt{2-\\sqrt2}}{2}', 'evaluated-trig simplified-radical', undefined, 'form'],
  ['\\frac{\\sqrt{2-\\sqrt{4}}}{2}', '0', 'simplified-radical', undefined, 'form'],
  ['\\frac{\\sqrt{2-\\sqrt8}}{2}', '\\frac{\\sqrt{2-\\sqrt8}}{2}', 'simplified-radical', undefined, 'form'],
  ['\\frac{\\sqrt{4-2\\sqrt2}}{2}', '\\frac{\\sqrt{4-2\\sqrt2}}{2}', 'simplified-radical', undefined, 'correct'],
  ['\\sqrt{64+225}', '17', 'simplified-radical', undefined, 'form'],
  ['-\\frac{\\sqrt{2+\\sqrt3}}{2}', '-\\frac{\\sqrt{2+\\sqrt3}}{2}', 'evaluated-trig simplified-radical', undefined, 'correct'],
  // …and refuses a perfect power common to a sum radicand
  ['\\frac{\\sqrt{8-4\\sqrt2}}{4}', '\\frac{\\sqrt{2-\\sqrt2}}{2}', 'evaluated-trig simplified-radical', undefined, 'form'],
  ['\\sqrt{4x+8}', '2\\sqrt{x+2}', 'simplified-radical', undefined, 'form'],
  // a general solution's k may be written ±k or −k
  ['\\frac{\\pi}{3}\\pm k\\pi', '\\frac{\\pi}{3}+k\\pi', 'evaluated-trig radians no-like-terms', undefined, 'correct'],
  ['\\frac{\\pi}{3}-k\\pi', '\\frac{\\pi}{3}+k\\pi', 'evaluated-trig radians no-like-terms', undefined, 'correct'],
  ['\\frac{\\pi}{3}+k\\pi', '\\frac{\\pi}{3}+k\\pi', 'evaluated-trig radians no-like-terms', undefined, 'correct'],
  ['\\frac{\\pi}{3}+\\pi k', '\\frac{\\pi}{3}+k\\pi', 'evaluated-trig radians no-like-terms', undefined, 'correct'],
  ['1.7722\\pm2\\pi k,4.5110\\pm2\\pi k', '1.7722+2k\\pi,4.5110+2k\\pi', 'radians no-like-terms', 'unordered', 'correct'],
  ['4.5110-2\\pi k,1.7722+2\\pi k', '1.7722+2k\\pi,4.5110+2k\\pi', 'radians no-like-terms', 'unordered', 'correct'],
  ['-0.3277-k\\pi', 'k\\pi-0.3277', 'radians no-like-terms', undefined, 'correct'],
  ['-0.3277+k\\pi', 'k\\pi-0.3277', 'radians no-like-terms', undefined, 'correct'],
  ['\\frac{\\pi}{3}+2k\\pi', '\\frac{\\pi}{3}+k\\pi', 'evaluated-trig radians no-like-terms', undefined, 'incorrect'],
  ['\\frac{\\pi}{3}\\pm2k\\pi', '\\frac{\\pi}{3}+k\\pi', 'evaluated-trig radians no-like-terms', undefined, 'incorrect'],
  ['\\frac{\\pi}{3}+n\\pi', '\\frac{\\pi}{3}+k\\pi', 'evaluated-trig radians no-like-terms', undefined, 'incorrect'],
  ['-\\frac{\\pi}{3}-k\\pi', '\\frac{\\pi}{3}+k\\pi', 'evaluated-trig radians no-like-terms', undefined, 'incorrect'],
  ['\\frac{2\\pi}{6}-k\\pi', '\\frac{\\pi}{3}+k\\pi', 'evaluated-trig radians no-like-terms', undefined, 'form'],
  ['\\frac{\\pi}{3}-k\\pi+0', '\\frac{\\pi}{3}+k\\pi', 'evaluated-trig radians no-like-terms', undefined, 'form'],
  ['60^\\circ-180^\\circ k', '\\frac{\\pi}{3}+k\\pi', 'evaluated-trig radians no-like-terms', undefined, 'form'],
  ['\\pm\\frac{\\pi}{3}+2k\\pi', '\\frac{\\pi}{3}+2k\\pi,-\\frac{\\pi}{3}+2k\\pi', 'evaluated-trig radians no-like-terms', undefined, 'correct'],
  ['\\frac{\\pi}{3}+2k\\pi,\\frac{5\\pi}{3}-2k\\pi', '\\frac{\\pi}{3}+2k\\pi,\\frac{5\\pi}{3}+2k\\pi', 'evaluated-trig radians no-like-terms', 'unordered', 'correct'],
  ['\\frac{\\pi}{3}\\mp k\\pi', '\\frac{\\pi}{3}+k\\pi', 'evaluated-trig radians no-like-terms', undefined, 'correct'],
  ['\\frac{\\pi}{3}-k\\pi', '\\frac{\\pi}{3}+k\\pi', undefined, undefined, 'correct'],
  ['x=\\frac{\\pi}{3}-k\\pi', '\\frac{\\pi}{3}+k\\pi', undefined, undefined, 'correct'],
  ['\\frac{\\pi}{3}\\pm \\pi k', '\\frac{\\pi}{3}+k\\pi', 'evaluated-trig radians no-like-terms', undefined, 'correct'],
  ['k-3', 'k+3', undefined, undefined, 'incorrect'],
  ['-k+3', 'k+3', undefined, undefined, 'incorrect'],
  ['k\\ln(4)', '-k\\ln(4)', 'expanded-logarithms no-like-terms', undefined, 'incorrect'],
  ['-\\frac43\\pi k^3', '\\frac43\\pi k^3', undefined, undefined, 'incorrect'],
  ['30^\\circ-360^\\circ k', '30^\\circ+360^\\circ k', 'degrees', undefined, 'form'],
  // …(a degree family key declares no degrees)
  ['30^\\circ+360^\\circ k', '30^\\circ+360^\\circ k', 'degrees', undefined, 'form'],
  ['30^\\circ-360^\\circ k', '30^\\circ+360^\\circ k', undefined, undefined, 'correct'],
  // a coordinate the key rounds to a decimal is a number
  ['(2\\sqrt{5},0.464)', '(2\\sqrt{5},0.464)', 'radians simplified-radical', undefined, 'correct'],
  ['(\\sqrt{20},0.464)', '(2\\sqrt{5},0.464)', 'radians simplified-radical', undefined, 'form'],
  ['(2\\sqrt{5},0.4636)', '(2\\sqrt{5},0.464)', 'radians simplified-radical', undefined, 'incorrect'],
  ['(2\\sqrt{5},0.465)', '(2\\sqrt{5},0.464)', 'radians simplified-radical', undefined, 'incorrect'],
  ['(2\\sqrt{5},\\tan^{-1}(0.5))', '(2\\sqrt{5},0.464)', 'radians simplified-radical', undefined, 'incorrect'],
  ['(2\\sqrt{5},0.464)', '(2\\sqrt{5},0.464)', 'evaluated-trig radians simplified-radical', undefined, 'correct'],
  ['(\\sqrt{34},5.253)', '(\\sqrt{34},5.253)', 'evaluated-trig radians simplified-radical', undefined, 'correct'],
  ['(\\sqrt{34},5.253)', '(\\sqrt{34},5.253)', 'evaluated-trig radians simplified-radical no-like-terms', undefined, 'correct'],
  ['(\\sqrt{9+25},5.253)', '(\\sqrt{34},5.253)', 'evaluated-trig radians simplified-radical no-like-terms', undefined, 'form'],
  ['(4.472,0.464)', '(2\\sqrt{5},0.464)', 'radians simplified-radical', undefined, 'incorrect'],
  // no-like-terms reads π as a numeral in a product, refuses a compound fraction, and keeps a powered group as a base
  ['5\\cos(\\frac{2\\pi}{\\frac13}t)', '5\\cos(6\\pi t)', 'no-like-terms', undefined, 'form'],
  ['5\\cos(\\frac{2\\pi}{1/3}t)', '5\\cos(6\\pi t)', 'no-like-terms', undefined, 'form'],
  ['5\\cos(2\\pi\\cdot3t)', '5\\cos(6\\pi t)', 'no-like-terms', undefined, 'form'],
  ['5\\cos(2\\pi(3)t)', '5\\cos(6\\pi t)', 'no-like-terms', undefined, 'form'],
  ['5\\cos(3\\cdot2\\pi t)', '5\\cos(6\\pi t)', 'no-like-terms', undefined, 'form'],
  ['5\\cos(6\\pi t)', '5\\cos(6\\pi t)', 'no-like-terms', undefined, 'correct'],
  ['10e^{-0.5t}\\cos(2\\pi\\cdot\\frac12t)', '10e^{-0.5t}\\cos(\\pi t)', 'no-like-terms', undefined, 'form'],
  ['10e^{-0.5t}\\cos(2\\pi\\cdot0.5t)', '10e^{-0.5t}\\cos(\\pi t)', 'no-like-terms', undefined, 'form'],
  ['10e^{-0.5t}\\cos(\\pi t)', '10e^{-0.5t}\\cos(\\pi t)', 'no-like-terms', undefined, 'correct'],
  ['8\\sin(2\\pi\\cdot\\frac{1}{24}t)+32', '8\\sin(\\tfrac{\\pi}{12}t)+32', 'no-like-terms', undefined, 'form'],
  ['8\\sin(\\frac{\\pi}{12}t)+32', '8\\sin(\\tfrac{\\pi}{12}t)+32', 'no-like-terms', undefined, 'correct'],
  ['8\\sin(\\frac{2\\pi}{24}t)+32', '8\\sin(\\tfrac{\\pi}{12}t)+32', 'no-like-terms', undefined, 'form'],
  ['10(0.85)^{t}\\cos(36\\pi t)', '10(0.85)^{t}\\cos(36\\pi t)', 'no-like-terms', undefined, 'correct'],
  ['10(0.85)^t\\cos(36\\pi t)', '10(0.85)^{t}\\cos(36\\pi t)', 'no-like-terms', undefined, 'correct'],
  ['10\\cdot0.85^t\\cos(36\\pi t)', '10(0.85)^{t}\\cos(36\\pi t)', 'no-like-terms', undefined, 'correct'],
  ['10(1-0.15)^t\\cos(36\\pi t)', '10(0.85)^{t}\\cos(36\\pi t)', 'no-like-terms', undefined, 'form'],
  ['10(0.85)^t\\cos(2\\pi\\cdot18t)', '10(0.85)^{t}\\cos(36\\pi t)', 'no-like-terms', undefined, 'form'],
  ['17(0.9145)^t\\cos(2\\pi\\cdot14t)', '17(0.9145)^{t}\\cos(28\\pi t)', 'no-like-terms', undefined, 'form'],
  ['17(0.9145)^t\\cos(28\\pi t)', '17(0.9145)^{t}\\cos(28\\pi t)', 'no-like-terms', undefined, 'correct'],
  ['5(2)(0.85)^t\\cos(36\\pi t)', '10(0.85)^{t}\\cos(36\\pi t)', 'no-like-terms', undefined, 'form'],
  ['2\\cdot5(0.85)^t\\cos(36\\pi t)', '10(0.85)^{t}\\cos(36\\pi t)', 'no-like-terms', undefined, 'form'],
  ['6(5)^x', '6(5)^x', 'no-like-terms', undefined, 'correct'],
  ['\\frac{\\pi}{2}\\cdot x', '\\frac{\\pi}{2}x', 'no-like-terms', undefined, 'correct'],
  ['2\\pi', '2\\pi', 'no-like-terms', undefined, 'correct'],
  ['\\pi\\cdot2', '2\\pi', 'no-like-terms', undefined, 'form'],
];
test('Precalculus chapters 7–8 grader gaps', async (t) => {
  for (const [typed, key, form, mode, expected] of precalculusChapters7And8) {
    await t.test(`${typed}  vs  ${key}  [${form ?? ''}]`, () => {
      assert.equal(checkAnswer(typed, key, { form, mode }), expected);
    });
  }
});

// Precalculus chapters 9–10 re-review (October 6, 2026).
const precalculusChapters9And10 = [
  // G1: a finished monomial is already expanded, so a dependent-system tuple
  // with a bare free coordinate passes its own polynomial-tuple composition
  ['(2z-6,z+1,z)', '(2z-6,z+1,z)', 'expanded no-like-terms', undefined, 'correct'],
  ['(2z-6,z+1,z)', '(2z-6,z+1,z)', 'expanded distributed no-like-terms', undefined, 'correct'],
  ['(z,2z-6,z+1)', '(z,2z-6,z+1)', 'expanded distributed no-like-terms', undefined, 'correct'],
  ['(-6+2z,1+z,z)', '(2z-6,z+1,z)', 'expanded distributed no-like-terms', undefined, 'correct'],
  ['\\left(2z-6,z+1,z\\right)', '(2z-6,z+1,z)', 'expanded distributed no-like-terms', undefined, 'correct'],
  ['x=2z-6,y=z+1,z=z', '(2z-6,z+1,z)', 'expanded distributed no-like-terms', undefined, 'correct'],
  ['(\\frac{4z-12}{2},z+1,z)', '(2z-6,z+1,z)', 'expanded no-like-terms', undefined, 'form'],
  ['(2(z-3),z+1,z)', '(2z-6,z+1,z)', 'expanded distributed no-like-terms', undefined, 'form'],
  ['(2z-6,z+1,1z)', '(2z-6,z+1,z)', 'expanded distributed no-like-terms', undefined, 'form'],
  ['(2z-6,z+1,z+0)', '(2z-6,z+1,z)', 'expanded distributed no-like-terms', undefined, 'form'],
  ['(2z-6,z+1,\\frac{2z}{2})', '(2z-6,z+1,z)', 'expanded distributed no-like-terms', undefined, 'form'],
  ['(2z-3-3,z+1,z)', '(2z-6,z+1,z)', 'expanded distributed no-like-terms', undefined, 'form'],
  ['(2z-6,z+1,z\\cdot1)', '(2z-6,z+1,z)', 'expanded distributed no-like-terms', undefined, 'form'],
  // …the lone monomial still refuses every written product
  ['-35y^{11}', '-35y^{11}', 'expanded', undefined, 'correct'],
  ['(5y^7)(-7y^4)', '-35y^{11}', 'expanded', undefined, 'form'],
  ['5y^7\\cdot(-7y^4)', '-35y^{11}', 'expanded', undefined, 'form'],
  ['x^2x^3', 'x^5', 'expanded', undefined, 'form'],
  ['(2)(z)', '2z', 'expanded', undefined, 'form'],
  ['z\\cdot2', '2z', 'expanded', undefined, 'form'],
  ['\\frac{4z}{2}', '2z', 'expanded', undefined, 'form'],
  ['x(x+1)', 'x^2+x', 'expanded', undefined, 'form'],
  ['(x+1)^2', 'x^2+2x+1', 'expanded', undefined, 'form'],
  ['\\frac{8x+9}{x^2+3x+2}', '\\frac{1}{x+1}+\\frac{7}{x+2}', 'expanded', undefined, 'form'],
  // …a source-shaped general solution keeps its writing under no-like-terms
  ['(x,\\frac{x+3}{2})', '(x,\\frac{x+3}{2})', 'no-like-terms', undefined, 'correct'],
  ['(x,\\frac{1}{2}x+\\frac{3}{2})', '(x,\\frac{x+3}{2})', 'no-like-terms', undefined, 'correct'],
  ['(x,\\frac{2x+6}{4})', '(x,\\frac{x+3}{2})', 'no-like-terms', undefined, 'form'],
  ['(x,\\frac{x+1+2}{2})', '(x,\\frac{x+3}{2})', 'no-like-terms', undefined, 'form'],
  ['(x,2(7x-6))', '(x,2(7x-6))', 'no-like-terms', undefined, 'correct'],
  ['(x,14x-12)', '(x,2(7x-6))', 'no-like-terms', undefined, 'correct'],
  ['(x,14x-6\\cdot2)', '(x,2(7x-6))', 'no-like-terms', undefined, 'form'],
  ['(2z-6,z+1,z\\cdot1)', '(2z-6,z+1,z)', 'no-like-terms', undefined, 'form'],
  ['1\\times10^{5}', '1\\times10^{5}', 'no-like-terms', undefined, 'correct'],
  // G2: a primed letter alone in parentheses is the primed letter
  ["\\frac{(x')^2}{4}-\\frac{(y')^2}{9}=1", "\\frac{x'^2}{4}-\\frac{y'^2}{9}=1", 'conic-standard-form', undefined, 'correct'],
  ["\\frac{\\left(x^{\\prime}\\right)^2}{4}-\\frac{\\left(y^{\\prime}\\right)^2}{9}=1", "\\frac{x'^2}{4}-\\frac{y'^2}{9}=1", 'conic-standard-form', undefined, 'correct'],
  ["\\frac{{(x^{\\prime})}^2}{4}-\\frac{{(y^{\\prime})}^2}{9}=1", "\\frac{x'^2}{4}-\\frac{y'^2}{9}=1", 'conic-standard-form', undefined, 'correct'],
  ["(x')^2/4-(y')^2/9=1", "\\frac{x'^2}{4}-\\frac{y'^2}{9}=1", 'conic-standard-form', undefined, 'correct'],
  ["\\frac{(x')^2}{4}+(y')^2=1", "\\frac{x'^2}{4}+\\frac{y'^2}{1}=1", 'conic-standard-form', undefined, 'correct'],
  ["9(x')^2-4(y')^2=36", "\\frac{x'^2}{4}-\\frac{y'^2}{9}=1", 'conic-standard-form', undefined, 'form'],
  // Was `form` until December 22, 2026 (the parent's ruling for Calculus
  // Volume 3 Section 2.6): a standard form x²/a² + y²/b² = 1 written with a²
  // as `a^2` IS standard form, whichever way the key writes it.
  ["\\frac{(x')^2}{2^2}-\\frac{(y')^2}{3^2}=1", "\\frac{x'^2}{4}-\\frac{y'^2}{9}=1", 'conic-standard-form', undefined, 'correct'],
  ["\\frac{(x')^2}{4}-\\frac{(y')^2}{9}=\\frac{36}{36}", "\\frac{x'^2}{4}-\\frac{y'^2}{9}=1", 'conic-standard-form', undefined, 'form'],
  ["\\frac{x^2}{4}-\\frac{y^2}{9}=1", "\\frac{x'^2}{4}-\\frac{y'^2}{9}=1", 'conic-standard-form', undefined, 'incorrect'],
  ["(y')^2=4(x')", "y'^2=4x'", 'parabola-standard-form', undefined, 'correct'],
  ["3(x')^2+2(x')(y')-5(y')^2+1=0", "3x'^2+2x'y'-5y'^2+1=0", undefined, undefined, 'correct'],
  // G3: reduced-fraction reads a trigonometric application as one variable
  ['r=\\frac{12}{2+4\\cos\\theta}', 'r=\\frac{6}{1+2\\cos\\theta}', 'solved:r single-fraction reduced-fraction', undefined, 'form'],
  ['r=\\frac{18}{3+6\\cos\\theta}', 'r=\\frac{6}{1+2\\cos\\theta}', 'solved:r single-fraction reduced-fraction', undefined, 'form'],
  ['r=\\frac{6\\cos\\theta}{\\cos\\theta+2\\cos^2\\theta}', 'r=\\frac{6}{1+2\\cos\\theta}', 'solved:r single-fraction reduced-fraction', undefined, 'form'],
  ['r=\\frac{6}{1+2\\cos\\theta}', 'r=\\frac{6}{1+2\\cos\\theta}', 'solved:r single-fraction reduced-fraction', undefined, 'correct'],
  ['r=\\frac{6}{2\\cos(\\theta)+1}', 'r=\\frac{6}{1+2\\cos\\theta}', 'solved:r single-fraction reduced-fraction', undefined, 'correct'],
  ['r=\\frac{12}{2+3\\sin\\theta}', 'r=\\frac{12}{2+3\\sin\\theta}', 'solved:r single-fraction reduced-fraction', undefined, 'correct'],
  ['r=\\frac{24}{4+6\\sin\\theta}', 'r=\\frac{12}{2+3\\sin\\theta}', 'solved:r single-fraction reduced-fraction', undefined, 'form'],
  ['r=\\frac{6}{1+\\frac{3}{2}\\sin\\theta}', 'r=\\frac{12}{2+3\\sin\\theta}', undefined, undefined, 'correct'],
  ['\\frac{2-2\\cos(4x)}{16}', '\\frac{1-\\cos(4x)}{8}', 'single-fraction reduced-fraction', undefined, 'form'],
  ['\\frac{\\sin x\\cos x}{\\cos^2 x}', '\\frac{\\sin x}{\\cos x}', 'reduced-fraction', undefined, 'form'],
  ['\\frac{\\sin x}{\\cos x}', '\\frac{\\sin x}{\\cos x}', 'reduced-fraction', undefined, 'correct'],
  // G4: a term's fraction over a polynomial has its polynomial factors cancelled
  ['\\frac{6x-6}{(x-1)^2}-\\frac{5}{(x-1)^2}', '\\frac{6}{x-1}-\\frac{5}{(x-1)^2}', 'expanded no-like-terms', undefined, 'form'],
  ['\\frac{6(x-1)}{(x-1)^2}-\\frac{5}{(x-1)^2}', '\\frac{6}{x-1}-\\frac{5}{(x-1)^2}', 'expanded no-like-terms', undefined, 'form'],
  ['\\frac{x-2}{(x-2)^2}+\\frac{2}{(x-2)^2}', '\\frac{1}{x-2}+\\frac{2}{(x-2)^2}', 'expanded no-like-terms', undefined, 'form'],
  ['\\frac{3}{x+2}+\\frac{x^2+3x+2}{(x+2)(x^2+x+3)}', '\\frac{x+1}{x^2+x+3}+\\frac{3}{x+2}', 'expanded no-like-terms', undefined, 'form'],
  ['\\frac{4}{x-1}+\\frac{x-1}{x^3-1}', '\\frac{1}{x^2+x+1}+\\frac{4}{x-1}', 'expanded no-like-terms', undefined, 'form'],
  ['\\frac{3}{x-1}+\\frac{2x^2-6x+4}{(x-1)(x^2+1)}', '\\frac{3}{x-1}+\\frac{2x-4}{x^2+1}', 'expanded no-like-terms', undefined, 'form'],
  ['x+1+\\frac{x^2+4x+3}{(x+1)(x^2+x+3)}', 'x+1+\\frac{x+3}{x^2+x+3}', 'expanded no-like-terms', undefined, 'form'],
  ['\\frac{6}{x-1}-\\frac{5}{(x-1)^2}', '\\frac{6}{x-1}-\\frac{5}{(x-1)^2}', 'expanded no-like-terms', undefined, 'correct'],
  ['-\\frac{5}{(x-1)^2}+\\frac{6}{x-1}', '\\frac{6}{x-1}-\\frac{5}{(x-1)^2}', 'expanded no-like-terms', undefined, 'correct'],
  ['\\frac{6}{x-1}-\\frac{5}{x^2-2x+1}', '\\frac{6}{x-1}-\\frac{5}{(x-1)^2}', 'expanded no-like-terms', undefined, 'correct'],
  ['\\frac{3}{x-1}+\\frac{2(x-2)}{x^2+1}', '\\frac{3}{x-1}+\\frac{2x-4}{x^2+1}', 'expanded no-like-terms', undefined, 'correct'],
  ['\\frac{3}{x+2}+\\frac{1+x}{3+x+x^2}', '\\frac{x+1}{x^2+x+3}+\\frac{3}{x+2}', 'expanded no-like-terms', undefined, 'correct'],
  ['\\frac{5}{2(x+3)}+\\frac{5}{2(x-3)}', '\\frac{5}{2(x+3)}+\\frac{5}{2(x-3)}', 'expanded no-like-terms', undefined, 'correct'],
  ['x^3-3x^2+2x+1+\\frac{3}{x+3}', 'x^3-3x^2+2x+1+\\frac{3}{x+3}', 'expanded no-like-terms', undefined, 'correct'],
  // G5: the polynomial shape tokens read each side of an equation key
  ["7x'^2+9y'^2-4=0", "7x'^2+9y'^2-4=0", 'expanded no-like-terms', undefined, 'correct'],
  ["7x'^2+9y'^2=4", "7x'^2+9y'^2-4=0", 'expanded distributed no-like-terms', undefined, 'correct'],
  ["\\frac72x'^2+\\frac92y'^2-2=0", "7x'^2+9y'^2-4=0", 'expanded distributed no-like-terms', undefined, 'correct'],
  ["-7x'^2-9y'^2+4=0", "7x'^2+9y'^2-4=0", 'expanded distributed no-like-terms', undefined, 'correct'],
  ["7(x')^2+9(y')^2-4=0", "7x'^2+9y'^2-4=0", 'expanded distributed no-like-terms', undefined, 'correct'],
  ["4\\left(\\frac{x'-y'}{\\sqrt2}\\right)^2-\\frac{x'-y'}{\\sqrt2}\\cdot\\frac{x'+y'}{\\sqrt2}+4\\left(\\frac{x'+y'}{\\sqrt2}\\right)^2-2=0", "7x'^2+9y'^2-4=0", 'expanded distributed no-like-terms', undefined, 'form'],
  ["2(x'-y')^2-\\frac{(x'-y')(x'+y')}{2}+2(x'+y')^2-2=0", "7x'^2+9y'^2-4=0", 'expanded distributed no-like-terms', undefined, 'form'],
  ["8x'^2-x'^2+9y'^2-4=0", "7x'^2+9y'^2-4=0", 'expanded distributed no-like-terms', undefined, 'form'],
  ["7x'^2+9y'^2-6+2=0", "7x'^2+9y'^2-4=0", 'expanded distributed no-like-terms', undefined, 'form'],
  ["7x'^2+9y'^2=2\\cdot2", "7x'^2+9y'^2-4=0", 'expanded distributed no-like-terms', undefined, 'form'],
  ["-2\\left(\\frac{x'-y'}{\\sqrt2}\\right)^2+8\\cdot\\frac{x'-y'}{\\sqrt2}\\cdot\\frac{x'+y'}{\\sqrt2}+1=0", "3x'^2+2x'y'-5y'^2+1=0", 'expanded distributed no-like-terms', undefined, 'form'],
  ["3x'^2+2x'y'-5y'^2=-1", "3x'^2+2x'y'-5y'^2+1=0", 'expanded distributed no-like-terms', undefined, 'correct'],
  ["11x'^2-y'^2+\\sqrt{3}x'+y'=4", "11x'^2-y'^2+\\sqrt3x'+y'-4=0", 'expanded distributed no-like-terms', undefined, 'correct'],
  ['x^2=7\\cdot2y', 'x^2=14y', 'parabola-standard-form no-like-terms', undefined, 'form'],
  ['(y+1)^2=12(x+3)', '(y+1)^2=12(x+3)', 'parabola-standard-form no-like-terms', undefined, 'correct'],
  ['x(x+2)=y', 'y=x^2+2x', 'expanded', undefined, 'form'],
  ['x^2+2x=y', 'y=x^2+2x', 'expanded', undefined, 'correct'],
  // G6: no-like-terms on an equation refuses like terms written on both sides
  ['4-8x+3x^2-y^2=0', '4-8x+3x^2-y^2=0', 'expanded no-like-terms', undefined, 'correct'],
  ['3x^2-8x+4=y^2', '4-8x+3x^2-y^2=0', 'expanded no-like-terms', undefined, 'correct'],
  ['x^2+y^2=(2-2x)^2', '4-8x+3x^2-y^2=0', 'expanded no-like-terms', undefined, 'form'],
  ['x^2+y^2=4-8x+4x^2', '4-8x+3x^2-y^2=0', 'expanded no-like-terms', undefined, 'form'],
  ['3x^2+4y^2-2x-1=0', '3x^2+4y^2-2x-1=0', 'expanded no-like-terms', undefined, 'correct'],
  ['3x^2+4y^2=2x+1', '3x^2+4y^2-2x-1=0', 'expanded no-like-terms', undefined, 'correct'],
  ['4x^2+4y^2=(1+x)^2', '3x^2+4y^2-2x-1=0', 'expanded no-like-terms', undefined, 'form'],
  ['4x^2+4y^2=1+2x+x^2', '3x^2+4y^2-2x-1=0', 'expanded no-like-terms', undefined, 'form'],
  ['x^2+y^2=4x', 'x^2+y^2=4x', 'expanded no-like-terms', undefined, 'correct'],
  ["7x'^2+9y'^2+1=5", "7x'^2+9y'^2-4=0", 'expanded no-like-terms', undefined, 'form'],
  // G8: a minus left against another on a fraction, and a coefficient with a factor to cancel
  ['(x,\\frac{-x-3}{-2})', '(x,\\frac{x+3}{2})', 'no-like-terms', undefined, 'form'],
  ['(x,-\\frac{-x-3}{2})', '(x,\\frac{x+3}{2})', 'no-like-terms', undefined, 'form'],
  ['(x,\\frac{x}{2}-\\frac{-3}{2})', '(x,\\frac{x+3}{2})', 'no-like-terms', undefined, 'form'],
  ['(x,\\frac14(2x+6))', '(x,\\frac{x+3}{2})', 'no-like-terms', undefined, 'form'],
  ['(x,\\frac12x+\\frac32)', '(x,\\frac{x+3}{2})', 'no-like-terms', undefined, 'correct'],
  ['(x,0.5x+1.5)', '(x,\\frac{x+3}{2})', 'no-like-terms', undefined, 'correct'],
  ['(x,\\frac{1}{2}(x+3))', '(x,\\frac{x+3}{2})', 'no-like-terms', undefined, 'correct'],
  ['\\frac{-x-3}{2}', '-\\frac{x+3}{2}', 'no-like-terms', undefined, 'correct'],
  ['(x,\\frac13(6x+15))', '(x,2x+5)', 'no-like-terms', undefined, 'form'],
  ['(x,6(\\frac73x-2))', '(x,2(7x-6))', 'no-like-terms', undefined, 'form'],
  ['(x,-6(2-\\frac73x))', '(x,2(7x-6))', 'no-like-terms', undefined, 'form'],
  ['(x,4(\\frac72x-3))', '(x,2(7x-6))', 'no-like-terms', undefined, 'form'],
  ['3(\\frac12x+1)', '\\frac32x+3', 'no-like-terms', undefined, 'correct'],
  // G10: a \mp beside a \pm pairs the signs
  ['(\\pm\\frac{3\\sqrt2}{2},\\mp\\frac{3\\sqrt2}{2})', '\\left(\\frac{3\\sqrt{2}}{2},-\\frac{3\\sqrt{2}}{2}\\right),\\left(-\\frac{3\\sqrt{2}}{2},\\frac{3\\sqrt{2}}{2}\\right)', 'simplified-radical', 'unordered', 'correct'],
  ['(\\pm\\frac{3\\sqrt2}{2},\\pm\\frac{3\\sqrt2}{2})', '\\left(\\frac{3\\sqrt{2}}{2},-\\frac{3\\sqrt{2}}{2}\\right),\\left(-\\frac{3\\sqrt{2}}{2},\\frac{3\\sqrt{2}}{2}\\right)', 'simplified-radical', 'unordered', 'incorrect'],
  ['(\\pm\\frac{6\\sqrt2}{4},\\mp\\frac{3\\sqrt2}{2})', '\\left(\\frac{3\\sqrt{2}}{2},-\\frac{3\\sqrt{2}}{2}\\right),\\left(-\\frac{3\\sqrt{2}}{2},\\frac{3\\sqrt{2}}{2}\\right)', 'simplified-radical', 'unordered', 'form'],
  ['(\\pm3,\\mp4)', '(3,-4),(-3,4)', undefined, 'unordered', 'correct'],
  ['(\\pm3,\\mp4)', '(3,4),(-3,-4)', undefined, 'unordered', 'incorrect'],
  ['(\\pm3,\\pm4)', '(3,4),(3,-4),(-3,4),(-3,-4)', undefined, 'unordered', 'correct'],
  ['2\\pm3\\mp1', '4,0', undefined, 'unordered', 'correct'],
  // G11: a fraction with a unit word against a decimal key
  ['\\frac{9}{4}\\text{ feet}', '2.25', 'lowest-terms', undefined, 'unit'],
  ['2\\frac14\\text{ feet}', '2.25', undefined, undefined, 'unit'],
  ['\\frac{9}{5}\\text{ feet}', '2.25', undefined, undefined, 'incorrect'],
];
test('Precalculus chapters 9–10 grader gaps', async (t) => {
  for (const [typed, key, form, mode, expected] of precalculusChapters9And10) {
    await t.test(`${typed}  vs  ${key}  [${form ?? ''}]`, () => {
      assert.equal(checkAnswer(typed, key, { form, mode }), expected);
    });
  }
});

test('foldPrimes unwraps a primed letter alone in parentheses, never an application', () => {
  assert.equal(foldPrimes("(x')^2"), 'x_{p}^2');
  assert.equal(foldPrimes('\\left(x^{\\prime}\\right)^2'), 'x_{p}^2');
  assert.equal(foldPrimes('{(x^{\\prime})}^2'), 'x_{p}^2');
  assert.equal(foldPrimes("2\\cdot(x')^2"), '2\\cdot x_{p}^2');
  assert.equal(foldPrimes("\\cos\\left(\\theta'\\right)"), '\\cos \\theta_{p}');
  assert.equal(foldPrimes("f(x')"), 'f(x_{p})');
  assert.equal(foldPrimes("(x'+1)^2"), '(x_{p}+1)^2');
  assert.equal(foldPrimes("(x',y')"), '(x_{p},y_{p})');
});

test('form feedback names the unreduced fraction, and drops a solved: phrase the response meets', () => {
  const reduce = 'That value is right — now reduce each fraction in it, with no fraction written inside a fraction.';
  assert.equal(describeFormFeedback('r=\\frac{24}{4+6\\sin\\theta}', 'solved:r no-like-terms', 'r=\\frac{12}{2+3\\sin\\theta}'), reduce);
  assert.equal(describeFormFeedback('r=\\frac{6}{1+\\frac{3}{2}\\sin\\theta}', 'solved:r no-like-terms', 'r=\\frac{12}{2+3\\sin\\theta}'), reduce);
  assert.equal(describeFormFeedback('\\frac{6x-6}{(x-1)^2}-\\frac{5}{(x-1)^2}', 'expanded no-like-terms', '\\frac{6}{x-1}-\\frac{5}{(x-1)^2}'), reduce);
  assert.equal(describeFormFeedback('y=12q^2+9q^2', 'solved:y no-like-terms', 'y=21q^2'), describeAnswerForm('no-like-terms'));
  assert.equal(describeFormFeedback('r(2+3\\sin\\theta)=12', 'solved:r no-like-terms', 'r=\\frac{12}{2+3\\sin\\theta}'),
    describeAnswerForm('solved:r no-like-terms'));
});

// Precalculus chapters 11–12 re-review (October 12, 2026): grader gaps G1, …
const precalculusChapters11And12 = [
  // G1: a subscripted label strips under slope-intercept-form when its base
  // letter is a variable of neither side
  ['T_n=10+4n', '10+4n', 'slope-intercept-form', 'correct'],
  ['a_n=-3n+53', '53-3n', 'slope-intercept-form', 'correct'],
  ['a_{n}=-3n+53', '53-3n', 'slope-intercept-form', 'correct'],
  ['a_n=53-3n', 'a_n=53-3n', 'slope-intercept-form', 'correct'],
  ['T_n=2(5+2n)', '10+4n', 'slope-intercept-form', 'form'],
  ['T_n=6+4+4n', '10+4n', 'slope-intercept-form', 'form'],
  ['n_1=10+4n', '10+4n', 'slope-intercept-form', 'form'],
  ['x_1=2x+3', '2x+3', 'slope-intercept-form', 'form'],
  // G2: `solved:a_n` names no form (single-letter variables only), so the
  // page's `no-like-terms` alone is the form that reads the recursion
  ['a_n=\\frac46a_{n-1}', 'a_n=\\frac23a_{n-1}', 'no-like-terms', 'form'],
  ['a_n=\\frac23a_{n-1}', 'a_n=\\frac23a_{n-1}', 'no-like-terms', 'correct'],
  // G3: a numeral power or a second coefficient after `\pi` is unworked
  ['4\\pi(3)^2', '36\\pi', 'exact single-term', 'form'],
  ['4\\pi3^2', '36\\pi', 'exact single-term', 'form'],
  ['4\\pi(3)^2', '36\\pi', 'exact single-term no-like-terms', 'form'],
  ['4\\pi(9)', '36\\pi', 'exact single-term', 'form'],
  ['4\\pi 9', '36\\pi', 'exact single-term', 'form'],
  ['\\frac{4}{3}\\pi(3)^3', '36\\pi', 'exact single-term', 'form'],
  ['x(3)^2', '9x', 'single-term', 'form'],
  ['36\\pi', '36\\pi', 'exact single-term', 'correct'],
  ['36 \\pi', '36\\pi', 'exact single-term no-like-terms', 'correct'],
  ['\\pi(36)', '36\\pi', 'exact single-term', 'correct'],
  ['2\\pi^2', '2\\pi^2', 'single-term', 'correct'],
  ['10(0.85)^t', '10(0.85)^t', 'no-like-terms', 'correct'],
];
test('Precalculus chapters 11–12 grader gaps', async (t) => {
  for (const [typed, key, form, expected] of precalculusChapters11And12) {
    await t.test(`${typed}  vs  ${key}  [${form ?? ''}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
});

test('G2: solved: takes a single-letter variable, so solved:a_n is an unknown token', () => {
  assert.equal(parseAnswerForm('solved:a_n no-like-terms').valid, false);
  assert.deepEqual(parseAnswerForm('solved:a_n no-like-terms').unknown, ['solved:a_n']);
});

// Precalculus knowledge checks re-review (October 12, 2026): grader gaps G1, …
const precalculusKnowledgeChecks = [
  // G1: two numerals in one product of a logarithm's argument are unworked
  ['\\log_8(5x\\cdot13y)', '\\log_8(65xy)', 'single-logarithm', 'form'],
  ['\\log_8(x\\cdot5\\cdot y\\cdot13)', '\\log_8(65xy)', 'single-logarithm', 'form'],
  ['\\log_8(5xy13)', '\\log_8(65xy)', 'single-logarithm', 'form'],
  ['\\log_8(65xy)', '\\log_8(65xy)', 'single-logarithm', 'correct'],
  ['\\log_8(65yx)', '\\log_8(65xy)', 'single-logarithm', 'correct'],
  ['\\log_8 65xy', '\\log_8(65xy)', 'single-logarithm', 'correct'],
  ['\\log(2x+3)', '\\log(2x+3)', 'single-logarithm', 'correct'],
  ['\\log_2(x^3(x-1)^2)', '\\log_2(x^3(x-1)^2)', 'single-logarithm', 'correct'],
  // …and so does `single-term`
  ['5xy13', '65xy', 'single-term', 'form'],
  ['65xy', '65xy', 'single-term', 'correct'],
  ['2\\frac{1}{2}x', '\\frac52x', 'single-term', 'correct'],
  ['\\frac{x^{1/2}}{3}', '\\frac{x^{1/2}}{3}', 'single-term', 'correct'],
  // G2: two fractions over one symbolic denominator are like terms
  ['\\frac{x}{x^2-2}-\\frac{4}{x^2-2}+\\frac{5x+3}{(x^2-2)^2}', '\\frac{x-4}{x^2-2}+\\frac{5x+3}{(x^2-2)^2}', 'expanded no-like-terms', 'form'],
  ['\\frac{x-4}{x^2-2}+\\frac{5x+3}{(x^2-2)^2}', '\\frac{x-4}{x^2-2}+\\frac{5x+3}{(x^2-2)^2}', 'expanded no-like-terms', 'correct'],
  ['\\frac{5x+3}{(x^2-2)^2}+\\frac{x-4}{x^2-2}', '\\frac{x-4}{x^2-2}+\\frac{5x+3}{(x^2-2)^2}', 'expanded no-like-terms', 'correct'],
  ['\\frac{x}{2}+\\frac{1}{2}', '\\frac{x}{2}+\\frac{1}{2}', 'no-like-terms', 'correct'],
  // G3: a fraction list member with a unit word reports `unit`
  ['3,2,\\frac{1}{2} Hz', '3,2,\\frac{1}{2}', 'lowest-terms', 'unit'],
  ['3,2,0.5 Hz', '3,2,\\frac{1}{2}', 'lowest-terms', 'unit'],
  ['3,2,\\frac{1}{2}\\text{ Hz}', '3,2,\\frac{1}{2}', 'lowest-terms', 'unit'],
  ['3,2,\\frac{1}{3} Hz', '3,2,\\frac{1}{2}', 'lowest-terms', 'incorrect'],
  ['3,2,\\frac{1}{2}', '3,2,\\frac{1}{2}', 'lowest-terms', 'correct'],
  // G4: a radical nested in a factored radicand multiplies nothing
  ['\\sqrt{2(2+\\sqrt2)}', '\\sqrt{4+2\\sqrt2}', 'evaluated-trig simplified-radical', 'correct'],
  ['\\sqrt{4+2\\sqrt2}', '\\sqrt{4+2\\sqrt2}', 'evaluated-trig simplified-radical', 'correct'],
  ['\\sqrt{4(1+\\sqrt2)}', '2\\sqrt{1+\\sqrt2}', 'simplified-radical', 'form'],
  ['\\sqrt6(1+3\\sqrt6)', '\\sqrt6+18', 'simplified-radical', 'form'],
  // G5: a powered single-term group under `single-term`
  ['1716x^{14}\\left(-\\frac12\\right)^6', '\\frac{429x^{14}}{16}', 'single-term', 'form'],
  ['\\frac{429}{16}(x^2)^7', '\\frac{429x^{14}}{16}', 'single-term', 'form'],
  ['(3x)^2', '9x^2', 'single-term', 'form'],
  ['\\frac{429}{16}x^{14}', '\\frac{429x^{14}}{16}', 'single-term', 'correct'],
  ['\\frac{429x^{14}}{16}', '\\frac{429x^{14}}{16}', 'single-term', 'correct'],
  // G6: the polar pair's missing degree mark is `form` (already held)
  ['(9.8489,203.96)', '(9.8489,203.96^\\circ)', 'degrees', 'form'],
  ['(9.8489,203.96^\\circ)', '(9.8489,203.96^\\circ)', 'degrees', 'correct'],
  // G7: Greek coordinate labels, and a polar pair's (r,θ) order
  ['r=9.8489,\\theta=203.96^\\circ', '(9.8489,203.96^\\circ)', 'degrees', 'correct'],
  ['\\theta=203.96^\\circ,r=9.8489', '(9.8489,203.96^\\circ)', 'degrees', 'correct'],
  ['r=9.8489,\\theta=203.96', '(9.8489,203.96^\\circ)', 'degrees', 'form'],
  ['r=9.8489,\\theta=204^\\circ', '(9.8489,203.96^\\circ)', 'degrees', 'incorrect'],
  // G8: bold basis letters are the letters
  ['-\\frac{3\\sqrt{10}}{10}\\mathbf{i}-\\frac{\\sqrt{10}}{10}\\mathbf{j}', '-\\frac{3\\sqrt{10}}{10}i-\\frac{\\sqrt{10}}{10}j', 'expanded simplified-radical no-like-terms', 'correct'],
  ['-\\frac{3\\sqrt{10}}{10}\\mathbf i-\\frac{\\sqrt{10}}{10}\\mathbf j', '-\\frac{3\\sqrt{10}}{10}i-\\frac{\\sqrt{10}}{10}j', 'expanded simplified-radical no-like-terms', 'correct'],
  ['-\\frac{3}{\\sqrt{10}}\\mathbf{i}-\\frac{1}{\\sqrt{10}}\\mathbf{j}', '-\\frac{3\\sqrt{10}}{10}i-\\frac{\\sqrt{10}}{10}j', 'expanded simplified-radical no-like-terms', 'form'],
  ['\\sin\\mathbf{x}', '\\sin x', undefined, 'correct'],
  // G9: a polar-form key passes its rectangular value and an out-of-range
  // angle (documented limit — no polar-form token)
  ['-\\frac{5\\sqrt2}{2}+\\frac{5\\sqrt2}{2}i,\\frac{5\\sqrt2}{2}-\\frac{5\\sqrt2}{2}i', '5(\\cos\\frac{3\\pi}{4}+i\\sin\\frac{3\\pi}{4}),5(\\cos\\frac{7\\pi}{4}+i\\sin\\frac{7\\pi}{4})', 'simplified-radical no-like-terms', 'correct'],
];
test('Precalculus knowledge-check grader gaps', async (t) => {
  for (const [typed, key, form, expected] of precalculusKnowledgeChecks) {
    await t.test(`${typed}  vs  ${key}  [${form ?? ''}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
});

// Grader residuals (October 13, 2026): the sign a factorization leaves inside
// a factor, a reflected logarithm's negated argument, and a sign or an
// exponent of 1 left written.
const graderResiduals = [
  // R1: `factored-completely` — with a numeral factor to absorb it, the sign
  // is carried in front, never by a later factor
  ['2(-x-2)', '-2(x+2)', 'factored-completely', 'form'],
  ['(-x-2)\\cdot2', '-2(x+2)', 'factored-completely', 'form'],
  ['(x+2)(-2)', '-2(x+2)', 'factored-completely', 'form'],
  ['(x+2)\\cdot(-2)', '-2(x+2)', 'factored-completely', 'form'],
  ['2(-(x+2))', '-2(x+2)', 'factored-completely', 'form'],
  ['3(1-2x)(x+3)', '-3(2x-1)(x+3)', 'factored-completely', 'form'],
  ['-(x+2)\\cdot2', '-2(x+2)', 'factored-completely', 'correct'],
  ['-2(x+2)', '-2(x+2)', 'factored-completely', 'correct'],
  ['2(x+2)', '2(x+2)', 'factored-completely', 'correct'],
  ['(x-3)(x+2)', '(x-3)(x+2)', 'factored-completely', 'correct'],
  ['-x(x+2)', '-x(x+2)', 'factored-completely', 'correct'],
  // a bare variable factor absorbs the sign like a numeral does, read against
  // the key: `x(-x-2)` is the same miss as `2(-x-2)`, while a source key
  // that itself leads negative (`x(1-2x)`) keeps grading itself.
  ['x(-x-2)', '-x(x+2)', 'factored-completely', 'form'],
  ['(-x-2)x', '-x(x+2)', 'factored-completely', 'form'],
  ['x(x+2)(-1)', '-x(x+2)', 'factored-completely', 'form'],
  ['x(1-2x)', 'x(1-2x)', 'factored-completely', 'correct'],
  ['-x(2x-1)', 'x(1-2x)', 'factored-completely', 'correct'],
  ['x(1-2x)', '-x(2x-1)', 'factored-completely', 'form'],
  ['2x(x-3)(x+1)', '2x(x-3)(x+1)', 'factored-completely', 'correct'],
  ['2x(3-x)(x+1)', '-2x(x-3)(x+1)', 'factored-completely', 'form'],
  ['(1-2x)(x+3)', '(1-2x)(x+3)', 'factored-completely', 'correct'],
  ['-(2x-1)(x+3)', '-(2x-1)(x+3)', 'factored-completely', 'correct'],
  ['(1-2x)(x+3)', '-(2x-1)(x+3)', 'factored-completely', 'correct'],
  ['(-2x+1)(x+3)', '-(2x-1)(x+3)', 'factored-completely', 'correct'],
  ['9(4p-q)(4p+q)', '9(4p-q)(4p+q)', 'factored-completely', 'correct'],
  ['125(4m^2+2mn+n^2)(2m-n)', '125(4m^2+2mn+n^2)(2m-n)', 'factored-completely', 'correct'],
  ['-4b(b^2-4b+2)', '-4b(b^2-4b+2)', 'factored-completely gcf-factored', 'correct'],
  ['4b(-b^2+4b-2)', '-4b(b^2-4b+2)', 'factored-completely gcf-factored', 'form'],
  ['-7a(a-1)(a-2)', '-7a(a^2-3a+2)', 'factored gcf-factored', 'correct'],
  // R2: `expanded-logarithms` — a negated argument is the reflection, not a
  // product left to split
  ['\\log_{2}(-(x-1))', '\\log_{2}(-(x-1))', 'expanded-logarithms', 'correct'],
  ['\\log_2(-(x-1))', '\\log_{2}(-(x-1))', 'expanded-logarithms', 'correct'],
  ['\\log_2(1-x)', '\\log_{2}(-(x-1))', 'expanded-logarithms', 'correct'],
  ['\\log_2(-x+1)', '\\log_{2}(-(x-1))', 'expanded-logarithms', 'correct'],
  ['\\log_2(-x)', '\\log_2(-x)', 'expanded-logarithms', 'correct'],
  ['\\log_2(-(x^2-1))', '\\log_2(-(x^2-1))', 'expanded-logarithms', 'form'],
  ['\\log_2(-(2x-2))', '\\log_2(-(2x-2))', 'expanded-logarithms', 'form'],
  ['\\log_2(-(x))', '\\log_2(-x)', 'expanded-logarithms', 'form'],
  ['\\log_2(-2x)', '\\log_2(-2x)', 'expanded-logarithms', 'form'],
  // R3: a sign both halves of a fraction carry, and an exponent of 1
  ['\\frac{-1}{-1+\\cos\\theta}', '\\frac{1}{1-\\cos\\theta}', 'no-like-terms', 'form'],
  ['\\frac{-x+1}{-x-2}', '\\frac{x-1}{x+2}', 'no-like-terms', 'form'],
  ['\\frac{1}{1-\\cos\\theta}', '\\frac{1}{1-\\cos\\theta}', 'no-like-terms', 'correct'],
  ['\\frac{-1}{\\cos\\theta-1}', '\\frac{1}{1-\\cos\\theta}', 'no-like-terms', 'correct'],
  ['\\frac{-3}{x-2}', '\\frac{-3}{x-2}', 'no-like-terms', 'correct'],
  ['z^1', 'z', 'no-like-terms', 'form'],
  ['z^{1}', 'z', 'no-like-terms', 'form'],
  ['3x^1+2', '3x+2', 'no-like-terms', 'form'],
  ['z^1', 'z', 'expanded', 'form'],
  ['3x^1+2', '3x+2', 'expanded', 'form'],
  ['z^1', 'z', 'distributed', 'form'],
  ['3x^{1}+2', '3x+2', 'distributed', 'form'],
  ['z^1', 'z', 'single-term', 'form'],
  ['3x^{1}', '3x', 'single-term', 'form'],
  ['z', 'z', 'no-like-terms', 'correct'],
  ['8x^{1/5}', '8x^{1/5}', 'single-term', 'correct'],
  ['x^{12}+1', 'x^{12}+1', 'expanded distributed no-like-terms', 'correct'],
  ['5x^{10}', '5x^{10}', 'single-term', 'correct'],
];
test('Grader residuals (October 13, 2026)', async (t) => {
  for (const [typed, key, form, expected] of graderResiduals) {
    await t.test(`${typed}  vs  ${key}  [${form ?? ''}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
});
test('a factorization complete but for its sign is told where the sign goes', () => {
  const sign = 'now write the negative sign in front, with the number, so each factor keeps a positive leading coefficient';
  assert.ok(describeFormFeedback('2(-x-2)', 'factored-completely', '-2(x+2)').includes(sign));
  assert.ok(describeFormFeedback('(x+2)(-2)', 'factored-completely', '-2(x+2)').includes(sign));
  assert.ok(!describeFormFeedback('(2x+4)(x+2)', 'factored-completely', '2(x+2)^2').includes(sign));
});

// ---- Measured quantities: `sig-figs:<n> last-digit:<k>` (November 9, 2026) --
//
// Chemistry 2e keys a computed quantity with the digits its data support.
// These rows are the responses a learner really types against such a key —
// the rounded answer, the neighbouring last digit, the calculator readout,
// the answer with its unit — each graded through checkAnswer, the path the
// fill-in itself calls. The arithmetic is tested in
// significant-figures.test.mjs; this table is the reading around it.
const M = 'sig-figs:3 last-digit:1';
const measuredQuantities = [
  // the molarity key 0.674 (Chemistry 2e 3.3)
  ['0.674', '0.674', M, 'correct'],
  ['0.675', '0.674', M, 'correct'],                  // a molar mass from another table
  ['0.676', '0.674', M, 'incorrect'],
  ['0.675', '0.674', 'sig-figs:3 last-digit:0', 'incorrect'],
  ['0.67442', '0.674', M, 'form', 'now round it to 3 significant figures'],
  ['0.67', '0.674', M, 'form', 'now give it to 3 significant figures'],
  ['0.6', '0.674', M, 'incorrect'],
  ['0.774', '0.674', M, 'incorrect'],
  ['6.74\\times10^{-1}', '0.674', M, 'correct'],     // either notation, unless one is asked for
  ['6.74e-1', '0.674', M, 'correct'],                // a calculator readout
  // a unit after the right number — one letter included, which is a variable on any other key
  ['0.674M', '0.674', M, 'unit'],
  ['0.674\\text{ M}', '0.674', M, 'unit'],
  ['0.674\\,mol/L', '0.674', M, 'unit'],
  ['0.674\\mathrm{mol}\\cdot\\mathrm{L}^{-1}', '0.674', M, 'unit'],
  ['0.774M', '0.674', M, 'incorrect'],               // a wrong number with a unit is wrong
  // a compound unit typed with `/`: MathLive makes the whole response a fraction
  ['\\frac{0.674mol}{L}', '0.674', M, 'unit'],
  ['\\frac{0.674\\text{ mol}}{\\text{L}}', '0.674', M, 'unit'],
  ['-\\frac{802kJ}{mol}', '-802', M, 'unit'],
  ['\\frac{4.585\\times10^{22}atoms}{mol}', '4.585\\times10^{22}', 'sig-figs:4 last-digit:1', 'unit'],
  ['\\frac{0.774mol}{L}', '0.674', M, 'incorrect'],
  ['\\frac{0.67442mol}{L}', '0.674', M, 'form'],
  ['\\frac{0.674}{2}', '0.674', M, 'incorrect'],     // a numeral below the bar is a division
  ['0.67442M', '0.674', M, 'form'],                  // the digits first, then the unit
  // a label or an approximation sign in front
  ['M=0.674', '0.674', M, 'correct'],
  ['K_c=0.674', '0.674', M, 'correct'],
  ['\\approx0.674', '0.674', M, 'correct'],
  ['x\\approx0.675', '0.674', M, 'correct'],
  // the calculation left unfinished
  ['\\frac{6.52}{128.9\\cdot0.0750}', '0.674', M, 'form', 'finish the calculation and enter just the result, to 3 significant figures'],
  ['6.52/128.9/0.0750', '0.674', M, 'form', 'finish the calculation'],
  ['\\frac{337}{500}', '0.674', M, 'form', 'finish the calculation'],
  ['\\left(0.674+1-1\\right)', '0.674', M, 'form', 'finish the calculation'],   // the lint's unworked key
  ['\\frac{6.52}{128.9}', '0.674', M, 'incorrect'],
  ['0.335\\cdot2', '0.674', M, 'incorrect'],          // 0.67: an expression is a readout, not "right as far as it goes"
  ['\\frac{1}{2}', '0.50', 'sig-figs:2 last-digit:0', 'form', 'finish the calculation'],
  // what is not a number at all
  ['', '0.674', M, 'empty'],
  ['\\frac{\\placeholder{}}{2}', '0.674', M, 'invalid'],
  ['0.674+', '0.674', M, 'invalid'],
  ['x', '0.674', M, 'incorrect'],
  // scientific notation, asked for or not
  ['4.585\\times10^{22}', '4.585\\times10^{22}', 'sig-figs:4 last-digit:1 scientific-notation', 'correct'],
  ['4.586\\times10^{22}', '4.585\\times10^{22}', 'sig-figs:4 last-digit:1 scientific-notation', 'correct'],
  ['45.85\\times10^{21}', '4.585\\times10^{22}', 'sig-figs:4 last-digit:1 scientific-notation', 'form', 'in scientific notation to 4 significant figures'],
  ['4.585e22', '4.585\\times10^{22}', 'sig-figs:4 last-digit:1 scientific-notation', 'form', 'in scientific notation'],
  ['4.585e22', '4.585\\times10^{22}', 'sig-figs:4 last-digit:1', 'correct'],
  ['4.585\\times10^{22}\\text{ Au atoms}', '4.585\\times10^{22}', 'sig-figs:4 last-digit:1', 'unit'],
  ['4.5857\\times10^{22}', '4.585\\times10^{22}', 'sig-figs:4 last-digit:1', 'form', 'now round it to 4 significant figures'],
  ['4.585\\times10^{21}', '4.585\\times10^{22}', 'sig-figs:4 last-digit:1', 'incorrect'],
  ['2.957\\times10^{-2}', '2.957\\times10^{-2}', 'sig-figs:4 last-digit:0', 'correct'],
  ['0.02957', '2.957\\times10^{-2}', 'sig-figs:4 last-digit:0', 'correct'],
  ['0.02957', '2.957\\times10^{-2}', 'sig-figs:4 last-digit:0 scientific-notation', 'form'],
  // a key whose coefficient is 1: the bare power of ten is the same number to one figure
  ['10^{12}', '1\\times10^{12}', 'sig-figs:1 last-digit:0', 'correct'],
  ['10^{12}', '1\\times10^{12}', 'sig-figs:1 last-digit:0 scientific-notation', 'form', 'in scientific notation'],
  ['1\\times10^{12}', '1\\times10^{12}', 'sig-figs:1 last-digit:0 scientific-notation', 'correct'],
  // two figures short is not "right as far as it goes"
  ['0.7', '0.674', M, 'incorrect'],
  ['90', '89.4', M, 'incorrect'],   // 89.4 to one figure: the stem's own round number, two short (the 1.6 pilot's ruling, restored November 25, 2026)
  ['0.0296', '0.0296', 'sig-figs:3 last-digit:0 decimal', 'correct'],
  ['2.96\\times10^{-2}', '0.0296', 'sig-figs:3 last-digit:0 decimal', 'form', 'as a decimal to 3 significant figures'],
  // a rounding drill: the last digit is determined (Chemistry 2e 1.5)
  ['31.6', '31.6', 'sig-figs:3 last-digit:0', 'correct'],
  ['31.57', '31.6', 'sig-figs:3 last-digit:0', 'form', 'now round it to 3 significant figures'],   // the printed number retyped
  ['31.5', '31.6', 'sig-figs:3 last-digit:0', 'incorrect'],
  ['31.7', '31.6', 'sig-figs:3 last-digit:0', 'incorrect'],
  ['2.15\\times10^5', '2.15\\times10^{5}', 'sig-figs:3 last-digit:0', 'correct'],
  ['215000', '2.15\\times10^{5}', 'sig-figs:3 last-digit:0', 'correct'],
  ['214776', '2.15\\times10^{5}', 'sig-figs:3 last-digit:0', 'form'],
  ['214,776', '2.15\\times10^{5}', 'sig-figs:3 last-digit:0', 'form'],
  ['628\\times342', '2.15\\times10^{5}', 'sig-figs:3 last-digit:0', 'form', 'finish the calculation'],   // the printed product retyped
  ['2.14\\times10^5', '2.15\\times10^{5}', 'sig-figs:3 last-digit:0', 'incorrect'],                       // truncated, not rounded
  // a whole number ending in zeros shows two or three figures
  ['350', '350', 'sig-figs:2 last-digit:1', 'correct'],
  ['3.5\\times10^{2}', '350', 'sig-figs:2 last-digit:1', 'correct'],
  ['360', '350', 'sig-figs:2 last-digit:1', 'correct'],
  ['355', '350', 'sig-figs:2 last-digit:1', 'form'],
  ['370', '350', 'sig-figs:2 last-digit:1', 'incorrect'],
  ['27440', '27440', 'sig-figs:4 last-digit:0', 'correct'],
  ['27,440', '27440', 'sig-figs:4 last-digit:0', 'correct'],
  ['27{,}440', '27440', 'sig-figs:4 last-digit:0', 'correct'],
  ['27439.9593', '27440', 'sig-figs:4 last-digit:0', 'form'],
  // a negative quantity keeps its sign
  ['-494', '-494', M, 'correct'],
  ['−493', '-494', M, 'correct'],                     // the Unicode minus a phone keyboard types
  ['494', '-494', M, 'incorrect'],
  ['-494\\text{ kJ/mol}', '-494', M, 'unit'],
  // percent: a sign the key does not carry is a unit; one it carries is the form
  ['48.3', '48.3', M, 'correct'],
  ['48.3\\%', '48.3', M, 'unit'],
  ['48.3\\%', '48.3\\%', `${M} percent`, 'correct'],
  ['48.3', '48.3\\%', `${M} percent`, 'form', 'as a percent, with the % sign'],
  ['0.483', '48.3\\%', `${M} percent`, 'incorrect'],   // read as written, never as a hundredth
  // an authoring error surfaces as the key failing itself
  ['0.6744', '0.6744', M, 'form'],                     // four figures keyed under sig-figs:3
  ['35', '35', M, 'form'],                             // two figures keyed under sig-figs:3
];
test('Measured quantities: sig-figs with a last-digit allowance (November 9, 2026)', async (t) => {
  for (const [typed, key, form, expected, feedback] of measuredQuantities) {
    await t.test(`${typed}  vs  ${key}  [${form}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
      if (feedback) assert.ok(describeFormFeedback(typed, form, key).includes(feedback), describeFormFeedback(typed, form, key));
    });
  }
});
test('a measured quantity a unit outside its allowance is still incorrect, and is told why it is close', () => {
  // [typed, key, form, verdict, said]: `said` is the fill-in's own sentence
  // for the verdict — the near-miss sentence, a form sentence, or nothing
  // beyond "Not quite". Chemistry 2e chapter 4: rounding at each step is not
  // accommodated (Section 3.3 teaches carrying values unrounded), so these
  // stay wrong; the sentence is all that changed.
  // Where the form allows a unit for a looked-up factor, the sentence also
  // names the other cause: a value taken with fewer digits than its table prints.
  const NEAR_TABLE = NEAR_MISS_FEEDBACK + NEAR_MISS_TABLE_SENTENCE;
  const rows = [
    ['34.9', '35.0', 'sig-figs:3 last-digit:0', 'incorrect', NEAR_MISS_FEEDBACK],            // 4.5: 2.62 mmol carried
    ['34.93', '35.0', 'sig-figs:3 last-digit:0', 'incorrect', NEAR_MISS_FEEDBACK],
    ['86.53', '86.56', 'sig-figs:4 last-digit:1', 'incorrect', NEAR_TABLE],                  // 4.4: 0.003008 × 412.1
    // One figure short and a unit or two off at its own place: what four-figure
    // atomic masses give where the periodic table prints five (3.1).
    ['123.88', '123.896', 'sig-figs:6 last-digit:1', 'incorrect', NEAR_TABLE],               // 4 × 30.97
    ['164.10', '164.086', 'sig-figs:6 last-digit:1', 'incorrect', NEAR_TABLE],               // 40.08 + 2 × 14.01 + 6 × 16.00
    ['123.8', '123.896', 'sig-figs:6 last-digit:1', 'incorrect', ''],                        // two figures short
    ['123.86', '123.896', 'sig-figs:6 last-digit:1', 'incorrect', ''],                       // one short, four units off
    ['123.88', '123.896', 'sig-figs:6 last-digit:0', 'incorrect', ''],                       // nothing looked up
    ['18.02', '18.015', 'sig-figs:5 last-digit:1', 'form', 'now give it to 5 significant figures'], // what the key rounds to is right as far as it goes
    ['56.2', '56.48', 'sig-figs:4 last-digit:1', 'incorrect', ''],                           // three figures shown: a stem's round number is no near miss
    ['3.5\\times10^{-3}', '3.4\\times10^{-3}', 'sig-figs:2 last-digit:0', 'incorrect', NEAR_MISS_FEEDBACK],
    ['34.9\\ \\text{mL}', '35.0', 'sig-figs:3 last-digit:0', 'incorrect', NEAR_MISS_FEEDBACK],
    // 4.3, silver(I) oxide, keyed from this book's table: what four-figure masses give is a near miss
    ['0.0866', '0.08644', 'sig-figs:4 last-digit:1', 'incorrect', ''],                       // three figures: not the count asked
    ['0.08642', '0.08644', 'sig-figs:4 last-digit:1', 'incorrect', NEAR_TABLE],              // Ag 107.9 for 107.87
    ['0.08647', '0.08644', 'sig-figs:4 last-digit:1', 'incorrect', NEAR_TABLE],
    ['0.08634', '0.08644', 'sig-figs:4 last-digit:1', 'incorrect', ''],                      // a molar mass rounded to 232: graded correct under the 0.2% band once
    // far from the key, or written to another count of figures: nothing to add
    ['36.0', '35.0', 'sig-figs:3 last-digit:0', 'incorrect', ''],
    ['17.5', '35.0', 'sig-figs:3 last-digit:0', 'incorrect', ''],
    ['90', '89.4', 'sig-figs:3 last-digit:1', 'incorrect', ''],                  // 89.4 to one figure, two short: the stem's round number
    ['10', '7.5', 'sig-figs:2 last-digit:1', 'incorrect', ''],                    // a power of ten one place coarser is no rounding (D1)
    ['10^{11}', '1\\times10^{12}', 'sig-figs:1 last-digit:0', 'incorrect', ''],
    // the key's own number written short is told to write its figures, at any count
    ['8', '8.00', 'sig-figs:3 last-digit:1', 'form', 'now give it to 3 significant figures'],
    ['8.0', '8.00', 'sig-figs:3 last-digit:1', 'form', 'now give it to 3 significant figures'],
    ['9', '8.00', 'sig-figs:3 last-digit:1', 'incorrect', ''],
    // not a measured quantity: never a near miss
    ['0.675', '0.674', 'decimal', 'incorrect', ''],
    ['3', '4', '', 'incorrect', ''],
  ];
  for (const [typed, key, form, verdict, said] of rows) {
    assert.equal(checkAnswer(typed, key, { form }), verdict, `${typed} against ${key}`);
    if (verdict === 'incorrect') assert.equal(describeIncorrectFeedback(typed, form, key), said, `${typed} against ${key}`);
    else assert.ok(describeFormFeedback(typed, form, key).includes(said), describeFormFeedback(typed, form, key));
  }
  assert.equal(describeIncorrectFeedback('34.9', 'sig-figs:3 last-digit:0'), '', 'no key, nothing to say');
  assert.doesNotMatch(NEAR_MISS_FEEDBACK + NEAR_MISS_TABLE_SENTENCE, /\d|higher|lower|too (high|low|large|small)/, 'names no size and no direction');
});
test('a measured quantity right but for its sign, or a thousand times off, stays incorrect and is told which (Chemistry 2e chapter 5)', () => {
  // [typed, key, form, said]: every row is 'incorrect'; `said` is the
  // fill-in's sentence for it ('' = a bare "Not quite").
  const NEAR_TABLE = NEAR_MISS_FEEDBACK + NEAR_MISS_TABLE_SENTENCE;
  const rows = [
    // a wrong sign: an enthalpy change of the wrong direction (5.3)
    ['802', '-802', 'sig-figs:3 last-digit:1', WRONG_SIGN_FEEDBACK],
    ['803', '-802', 'sig-figs:3 last-digit:1', WRONG_SIGN_FEEDBACK],                    // inside the allowance, wrong sign
    ['802.4', '-802', 'sig-figs:3 last-digit:1', WRONG_SIGN_FEEDBACK],                  // the readout of a right value, wrong sign
    ['-265', '265', 'sig-figs:3 last-digit:0', WRONG_SIGN_FEEDBACK],
    ['-1.4\\times10^{2}', '1.4\\times10^{2}', 'sig-figs:2 last-digit:0', WRONG_SIGN_FEEDBACK],
    ['805', '-802', 'sig-figs:3 last-digit:1', ''],                                     // the size is not right either
    ['-805', '-802', 'sig-figs:3 last-digit:1', NEAR_TABLE],                            // the near miss is unchanged
    ['804', '-802', 'sig-figs:3 last-digit:1', ''],                                     // a near miss of the other sign is no sign message
    // a factor of a thousand: J where kJ is asked, and the reverse (5.1)
    ['1.31', '1310', 'sig-figs:3 last-digit:1', THOUSAND_FEEDBACK],
    ['1.31\\ \\text{kJ}', '1310', 'sig-figs:3 last-digit:1', THOUSAND_FEEDBACK],          // its unit typed too
    ['1310', '1.31', 'sig-figs:3 last-digit:1', THOUSAND_FEEDBACK],
    ['1.31\\times10^{6}', '1.31\\times10^{3}', 'sig-figs:3 last-digit:1', THOUSAND_FEEDBACK],
    ['0.0313', '31.3', 'sig-figs:3 last-digit:0', THOUSAND_FEEDBACK],
    ['1.312', '1310', 'sig-figs:3 last-digit:1', THOUSAND_FEEDBACK],                    // an unrounded readout, a thousand off
    ['131', '1310', 'sig-figs:3 last-digit:1', ''],                                     // 10¹ is no unit's step
    ['13.1', '1310', 'sig-figs:3 last-digit:1', ''],                                    // 10²
    ['1.31\\times10^{9}', '1310', 'sig-figs:3 last-digit:1', ''],                       // 10⁶
    ['1.35', '1310', 'sig-figs:3 last-digit:1', ''],                                    // merely near a thousandth
    ['1.3', '1310', 'sig-figs:3 last-digit:1', ''],                                     // digits short: not "the digits are right"
    // both at once: the thousand sentence, every word of which is true
    ['0.802', '-802', 'sig-figs:3 last-digit:1', THOUSAND_FEEDBACK],
    ['-1.31', '1310', 'sig-figs:3 last-digit:1', THOUSAND_FEEDBACK],
  ];
  for (const [typed, key, form, said] of rows) {
    assert.equal(checkAnswer(typed, key, { form }), 'incorrect', `${typed} against ${key}`);
    assert.equal(describeIncorrectFeedback(typed, form, key), said, `${typed} against ${key}`);
  }
  // Right answers are untouched.
  assert.equal(checkAnswer('-802', '-802', { form: 'sig-figs:3 last-digit:1' }), 'correct');
  assert.equal(checkAnswer('-801', '-802', { form: 'sig-figs:3 last-digit:1' }), 'correct');
  // Not a measured quantity: nothing said.
  assert.equal(describeIncorrectFeedback('802', 'decimal', '-802'), '');
  for (const sentence of [WRONG_SIGN_FEEDBACK, THOUSAND_FEEDBACK]) {
    assert.doesNotMatch(sentence, /\d|heat|enthalpy|joule|kJ|\bJ\b/, 'names no quantity, no unit, and no number');
  }
});
test('sig-figs changes nothing where it is not declared, or where the key is no single numeral', () => {
  // The same responses under `decimal`: the 1e-9 comparison, and the
  // one-letter unit read as a variable.
  assert.equal(checkAnswer('0.675', '0.674', { form: 'decimal' }), 'incorrect');
  assert.equal(checkAnswer('0.67442', '0.674', { form: 'decimal' }), 'incorrect');
  assert.equal(checkAnswer('0.674M', '0.674', { form: 'decimal' }), 'incorrect');
  // A list key is graded as every list is; the tokens then only describe the writing.
  assert.equal(checkAnswer('5371,3239', '5371,3239', { form: 'sig-figs:4 last-digit:0' }), 'correct');
  assert.equal(checkAnswer('5372,3239', '5371,3239', { form: 'sig-figs:4 last-digit:1' }), 'incorrect');
  // An expression key is not a measured quantity.
  assert.equal(checkAnswer('2x', '2x', { form: 'sig-figs:1 last-digit:0' }), 'form');
});
test('the measured-quantity tokens parse, describe themselves, and reject what the template rejects', () => {
  assert.ok(ANSWER_FORM_TOKENS.includes('sig-figs:<n>'));
  assert.ok(ANSWER_FORM_TOKENS.includes('last-digit:<k>'));
  assert.equal(parseAnswerForm('sig-figs:3 last-digit:1').valid, true);
  assert.deepEqual(parseAnswerForm('sig-figs:12 last-digit:5 sig-figs:x').unknown, ['sig-figs:12', 'last-digit:5', 'sig-figs:x']);
  assert.equal(describeAnswerForm('sig-figs:3 last-digit:1'), 'That value is right — now write it to 3 significant figures.');
  assert.equal(describeAnswerForm('sig-figs:1 last-digit:0'), 'That value is right — now write it to 1 significant figure.');
  assert.equal(describeAnswerForm('sig-figs:4 last-digit:1 scientific-notation'),
    'That value is right — now write it in scientific notation to 4 significant figures.');
  // Asked about the writing alone, sig-figs reads one numeral showing that many figures.
  assert.equal(checkFormAsGraded('0.674', 'sig-figs:3 last-digit:1', '0.674'), true);
  assert.equal(checkFormAsGraded('0.67', 'sig-figs:3 last-digit:1', '0.674'), false);
  assert.equal(checkFormAsGraded('350', 'sig-figs:2 last-digit:1', '350'), true);
  assert.equal(checkFormAsGraded('6.52/128.9', 'sig-figs:3 last-digit:1', '0.674'), false);
});

test('whole-number: a count refuses a decimal point, and so the stem\'s own 2.0 retyped', () => {
  // Chemistry 2e 1.6: "How many significant figures can you justify?" keyed 2,
  // under a stem that prints "2.0 L".
  assert.equal(checkAnswer('2', '2', { form: 'whole-number' }), 'correct');
  assert.equal(checkAnswer('2.0', '2', { form: 'whole-number' }), 'form');
  assert.equal(checkAnswer('2.0', '2', { form: 'decimal' }), 'correct', 'what decimal alone lets through');
  assert.equal(checkAnswer('3', '2', { form: 'whole-number' }), 'incorrect');
  assert.equal(checkAnswer('1+1', '2', { form: 'whole-number' }), 'form');
  assert.equal(checkAnswer('\\left(2+1-1\\right)', '2', { form: 'whole-number' }), 'form', 'the lint\'s unworked key');
  assert.equal(checkAnswer('27,440', '27440', { form: 'whole-number' }), 'correct', 'digit grouping is not a decimal point');
  assert.equal(checkAnswer('-3', '-3', { form: 'whole-number' }), 'correct');
  assert.equal(checkAnswer('2,5', '2,5', { form: 'whole-number' }), 'correct');
  assert.equal(checkAnswer('2.0,5', '2,5', { form: 'whole-number' }), 'form');
  assert.equal(describeFormFeedback('2.0', 'whole-number', '2'), 'That value is right — now write it as a whole number, with no decimal point.');
});

test('whole-number: a zero key takes a zero typed with decimals, as the page prints 0.000 V (Chemistry 17.4)', () => {
  // The concentration cell at equilibrium keyed 0 V, printed exercise 27 (a)
  // keyed 0 kJ/mol from "0.000 V": a zero has no tenths to round away, so its
  // decimal zeros are the same exact zero, not a count written as a decimal.
  for (const typed of ['0.0', '0.000', '-0.00', '+0.000', '−0.00', '0.', '.0']) {
    assert.equal(checkAnswer(typed, '0', { form: 'whole-number' }), 'correct', typed);
  }
  // A nonzero key keeps the count's refusal of a decimal point.
  assert.equal(checkAnswer('2.0', '2', { form: 'whole-number' }), 'form');
  assert.equal(checkAnswer('6.000', '6', { form: 'whole-number' }), 'form');
  // A zero key does not take a nonzero decimal, nor anything not a numeral.
  assert.equal(checkAnswer('0.001', '0', { form: 'whole-number' }), 'incorrect');
  assert.equal(checkAnswer('0.0\\times10^{3}', '0', { form: 'whole-number' }), 'form');
  assert.equal(checkAnswer('0-0', '0', { form: 'whole-number' }), 'form');
  // The replay's form pre-filter admits what the grader now grades, so a stem's
  // printed "0.000" reaches the grader (and is caught) against a zero key only.
  assert.equal(checkFormAsGraded('0.000', 'whole-number', '0'), true);
  assert.equal(checkFormAsGraded('2.0', 'whole-number', '2'), false);
  assert.equal(checkFormAsGraded('0.000', 'whole-number', '2'), false);
});

test('whole-number: the right number typed with a unit after it is read as a measured quantity reads it, \'unit\' (Chemistry 17.4)', () => {
  // "Enter the cell potential in volts." keyed 0; "Enter the value of n." keyed 6.
  for (const typed of ['0 V', '0V', '0\\text{ V}', '0\\,\\mathrm{V}', '0 kJ/mol', '\\frac{0kJ}{mol}', '0.000 V', '-0.0 V']) {
    assert.equal(checkAnswer(typed, '0', { form: 'whole-number' }), 'unit', typed);
  }
  for (const typed of ['6 V', '6V', '6\\text{ electrons}']) {
    assert.equal(checkAnswer(typed, '6', { form: 'whole-number' }), 'unit', typed);
  }
  assert.equal(checkAnswer('-3 V', '-3', { form: 'whole-number' }), 'unit');
  // A unit never rescues a wrong number, nor a nonzero key written as a decimal.
  assert.equal(checkAnswer('5 V', '6', { form: 'whole-number' }), 'incorrect');
  assert.equal(checkAnswer('1 V', '0', { form: 'whole-number' }), 'incorrect');
  assert.equal(checkAnswer('6.0 V', '6', { form: 'whole-number' }), 'form');
  // A single letter that is no unit ink stays as before: not a unit reading of a list or a pair.
  assert.equal(checkAnswer('2,5', '2,5', { form: 'whole-number' }), 'correct');
});

test('an SI prefix factor is keyed as the bare power of ten and typed any of the ways the book prints it', () => {
  // Chemistry 2e 1.4: "centi-, × 10⁻²". The key is `10^{-2}`; one significant
  // figure, the last digit determined.
  const form = 'sig-figs:1 last-digit:0';
  for (const typed of ['10^{-2}', '\\times10^{-2}', '1\\times10^{-2}', '0.01', '\\cdot10^{-2}']) {
    assert.equal(checkAnswer(typed, '10^{-2}', { form }), 'correct', typed);
  }
  assert.equal(checkAnswer('10^{12}', '10^{12}', { form }), 'correct');
  assert.equal(checkAnswer('\\times10^{12}', '10^{12}', { form }), 'correct');
  assert.equal(checkAnswer('10^{-3}', '10^{-2}', { form }), 'incorrect');
  assert.equal(checkAnswer('0.010', '10^{-2}', { form }), 'correct', 'the factor is exact: a written zero is not a rounding error');
  assert.equal(checkAnswer('10^{2}', '10^{-2}', { form }), 'incorrect');
});

test('a bare power-of-ten key is an exact factor: an equal value is right whatever figures it shows', () => {
  const prefix = (response, key = '10^{-2}') => checkAnswer(response, key, { form: 'sig-figs:1 last-digit:0' });
  for (const right of ['10^{-2}', '\\times10^{-2}', '1\\times10^{-2}', '0.01', '0.010', '1.0\\times10^{-2}', '1.000\\times10^{-2}']) {
    assert.equal(prefix(right), 'correct', right);
  }
  assert.equal(prefix('1000', '10^{3}'), 'correct');
  assert.equal(prefix('1000.', '10^{3}'), 'correct');
  assert.equal(prefix('1.000\\times10^{3}', '10^{3}'), 'correct');
  // a neighbouring power, a value that only ROUNDS to the factor, and the bare exponent are still wrong
  assert.equal(prefix('10^{-3}'), 'incorrect');
  assert.equal(prefix('0.011'), 'incorrect');
  assert.equal(prefix('0.0104'), 'incorrect');
  assert.equal(prefix('-2'), 'incorrect');
  assert.equal(prefix('10^{-2}\\text{ m}'), 'unit');
  // a key written WITH its coefficient is a measured one-figure number and keeps the count
  const measured = (response) => checkAnswer(response, '1\\times10^{3}', { form: 'sig-figs:1 last-digit:0' });
  assert.equal(measured('1\\times10^{3}'), 'correct');
  assert.equal(measured('1.0\\times10^{3}'), 'form');
});

test('a unit MathLive wraps as a nested operator name is still a unit after the right number', () => {
  // Typed "1016.0 kg" in the real field: `1016.0\operatorname{\mathrm{kg}}`.
  const form = 'sig-figs:5 last-digit:1';
  const key = '1.0160\\times10^{3}';
  assert.equal(checkAnswer('1016.0\\operatorname{\\mathrm{kg}}', key, { form }), 'unit');
  assert.equal(checkAnswer('1.0160\\cdot10^3\\operatorname{\\mathrm{kg}}', key, { form }), 'unit');
  assert.equal(checkAnswer('\\frac{1016.0\\operatorname{\\mathrm{kg}}}{\\operatorname{\\mathrm{mol}}}', key, { form }), 'unit');
  // minutes, torr, and the book's "in." as the field writes them
  assert.equal(checkAnswer('1016.0\\min', key, { form }), 'unit');
  assert.equal(checkAnswer('1016.0t\\lor r', key, { form }), 'unit');
  assert.equal(checkAnswer('1016.0in.', key, { form }), 'unit');
  // a stray period with no unit is not one, and a logical "or" between two numbers is not a unit
  assert.notEqual(checkAnswer('1016.0.', key, { form }), 'unit');
  assert.notEqual(checkAnswer('1016.0\\lor1016.0', key, { form }), 'unit');
  // the wrong number with a unit is still the wrong number
  assert.equal(checkAnswer('1020.0\\operatorname{\\mathrm{kg}}', key, { form }), 'incorrect');
});

test('a key has one value: worked:<value> and tolerance:<p>% are not forms', () => {
  // Both gave a key more than one right answer (Chemistry 2e chapters 3 and
  // 4) and both are retired — the band on November 12, 2026, the second
  // value a day later, when the book's periodic table became the data its
  // keys are worked from. Neither parses, so the shortcode stops the build
  // and the lint names the token.
  for (const spec of ['worked:0.08642', 'sig-figs:4 last-digit:1 worked:0.08642', 'worked:5.336\\times10^{22}', 'worked:abc', 'sig-figs:4 tolerance:0.2%']) {
    assert.equal(parseAnswerForm(spec).valid, false, spec);
  }
  assert.deepEqual(parseAnswerForm('sig-figs:4 last-digit:1 worked:0.08642').unknown, ['worked:0.08642']);
  assert.ok(!ANSWER_FORM_TOKENS.some((token) => /worked|tolerance/.test(token)));
  // The one value is graded with the one allowance: the silver(I) oxide key
  // and its neighbours, and nothing a second value used to add.
  const silver = (response) => checkAnswer(response, '0.08644', { form: 'sig-figs:4 last-digit:1' });
  for (const right of ['0.08643', '0.08644', '0.08645']) assert.equal(silver(right), 'correct', right);
  for (const wrong of ['0.08642', '0.08641', '0.08634', '0.08661']) assert.equal(silver(wrong), 'incorrect', wrong);
  // A formula mass is a measured quantity like any other, to the table's figures.
  const p4 = (response) => checkAnswer(response, '123.896', { form: 'sig-figs:6 last-digit:1' });
  assert.equal(p4('123.896'), 'correct');
  assert.equal(p4('123.88'), 'incorrect');
  assert.equal(p4('4\\cdot30.974'), 'form', 'an unfinished calculation of the right value');
  // The pairing rules the lint reads are the pair's alone.
  assert.equal(measuredKeyProblem('0.08644', 'sig-figs:4 last-digit:1'), null);
  assert.match(measuredKeyProblem('82.24', 'sig-figs:4'), /exactly one `sig-figs:<n>` and one `last-digit:<k>` together/);
  assert.doesNotMatch(measuredKeyProblem('82.24', 'sig-figs:4'), /worked/);
  assert.match(measuredKeyProblem('123.896,18.015', 'sig-figs:6 last-digit:1'), /grades ONE nonzero number/);
});

test('a whole-number key with a sign: the other sign is told so, and a sign typed after the number is a form to fix (Chemistry 7.1, 7.4)', async () => {
  const { SIGN_LAST_FEEDBACK } = await import('./check-answer.mjs');
  const grade = (typed, key) => {
    const status = checkAnswer(typed, key, { form: 'whole-number' });
    const message = status === 'incorrect' ? describeIncorrectFeedback(typed, 'whole-number', key) : status === 'form' ? describeFormFeedback(typed, 'whole-number', key) : '';
    return [status, message];
  };
  assert.deepEqual(grade('3', '-3'), ['incorrect', WRONG_SIGN_FEEDBACK]);
  assert.deepEqual(grade('-1', '1'), ['incorrect', WRONG_SIGN_FEEDBACK]);
  assert.deepEqual(grade('+1', '-1'), ['incorrect', WRONG_SIGN_FEEDBACK]);
  assert.deepEqual(grade('3-', '-3'), ['form', SIGN_LAST_FEEDBACK], 'the source\'s sign-last print, right value');
  assert.deepEqual(grade('4+', '4'), ['form', SIGN_LAST_FEEDBACK]);
  assert.deepEqual(grade('2-', '-3'), ['incorrect', ''], 'sign last and the wrong size: no sentence');
  assert.deepEqual(grade('3+', '-3'), ['incorrect', ''], 'sign last and the wrong sign');
  assert.deepEqual(grade('-4', '5'), ['incorrect', ''], 'another size: no sentence');
  assert.equal(checkAnswer('-3', '-3', { form: 'whole-number' }), 'correct');
  assert.equal(checkAnswer('-0', '0', { form: 'whole-number' }), 'correct', 'a key of 0 has no sign to flip');
  assert.equal(describeIncorrectFeedback('1', 'whole-number', '0'), '');
  assert.doesNotMatch(SIGN_LAST_FEEDBACK, /\d/, 'the sentence prints no number, so no key');
  // Without the whole-number form nothing changes.
  assert.equal(checkAnswer('3-', '-3', {}), 'invalid');
});

test('decimal-or-fraction: an exact number that may be a half, written plainly any way, never unworked (Chemistry 2e 8.4 bond orders)', () => {
  const form = 'decimal-or-fraction';
  for (const typed of ['0.5', '.5', '1/2', '\\frac{1}{2}', '\\frac12', '0.50', '\\frac{2}{4}']) assert.equal(checkAnswer(typed, '0.5', { form }), 'correct', typed);
  for (const typed of ['2.5', '5/2', '\\frac{5}{2}', '2\\frac{1}{2}']) assert.equal(checkAnswer(typed, '2.5', { form }), 'correct', typed);
  for (const typed of ['1', '1.0']) assert.equal(checkAnswer(typed, '1', { form }), 'correct', typed);
  assert.equal(checkAnswer('0', '0', { form }), 'correct');
  assert.equal(checkAnswer('1+1-1', '1', { form }), 'form', 'arithmetic left undone');
  assert.match(describeFormFeedback('1+1-1', form, '1'), /finish the calculation/);
  for (const [typed, key] of [['1.5', '0.5'], ['-0.5', '0.5'], ['1/2', '2.5'], ['0.5', '0'], ['3/2', '2.5']]) assert.equal(checkAnswer(typed, key, { form }), 'incorrect', `${typed} against ${key}`);
});

test('charge: a charge is typed number first, as Section 4.2 writes it (Derek, November 16, 2026)', async () => {
  const { CHARGE_SIGN_FIRST_FEEDBACK, CHARGE_NO_SIGN_FEEDBACK } = await import('./check-answer.mjs');
  const form = 'whole-number charge';
  const grade = (typed, key) => {
    const status = checkAnswer(typed, key, { form });
    const message = status === 'form' ? describeFormFeedback(typed, form, key) : status === 'incorrect' ? describeIncorrectFeedback(typed, form, key) : '';
    return [status, message];
  };
  // The table the playbook prints.
  const table = {
    2: { '2+': ['correct', ''], '+2': ['form', CHARGE_SIGN_FIRST_FEEDBACK], 2: ['form', CHARGE_NO_SIGN_FEEDBACK], '2-': ['incorrect', WRONG_SIGN_FEEDBACK], '3+': ['incorrect', ''] },
    '-3': { '2+': ['incorrect', ''], '+2': ['incorrect', ''], 2: ['incorrect', ''], '2-': ['incorrect', ''], '3+': ['incorrect', WRONG_SIGN_FEEDBACK], '3-': ['correct', ''], '3−': ['correct', ''], '-3': ['form', CHARGE_SIGN_FIRST_FEEDBACK], 3: ['form', CHARGE_NO_SIGN_FEEDBACK], '+3': ['incorrect', WRONG_SIGN_FEEDBACK] },
  };
  for (const [key, rows] of Object.entries(table)) for (const [typed, want] of Object.entries(rows)) assert.deepEqual(grade(String(typed), key), want, `${typed} against ${key}`);
  for (const message of [CHARGE_SIGN_FIRST_FEEDBACK, CHARGE_NO_SIGN_FEEDBACK]) assert.ok(!/\d/.test(message), 'no message prints a number');
  // A charge typed as the superscript the page prints is the same charge (audit G1, November 24, 2026).
  for (const [typed, want] of [['4^{+}', ['correct', '']], ['4^+', ['correct', '']], ['^{4+}', ['correct', '']], ['4^{-}', ['incorrect', WRONG_SIGN_FEEDBACK]], ['^{+}4', ['form', CHARGE_SIGN_FIRST_FEEDBACK]]]) assert.deepEqual(grade(typed, '4'), want, `${typed} against 4`);
  assert.deepEqual(grade('3^{-}', '-3'), ['correct', '']);
  // Without `charge` a whole-number key is graded as before (an oxidation state).
  assert.equal(checkAnswer('-3', '-3', { form: 'whole-number' }), 'correct');
  assert.equal(checkAnswer('3-', '-3', { form: 'whole-number' }), 'form');
  assert.ok(parseAnswerForm(form).valid);
});

test('keyAsTyped: a charge key is self-graded as typed, number first; every other key as written', async () => {
  const { keyAsTyped } = await import('./check-answer.mjs');
  assert.equal(keyAsTyped('-3', 'whole-number charge'), '3-');
  assert.equal(keyAsTyped('4', 'whole-number charge'), '4+');
  assert.equal(checkAnswer(keyAsTyped('-3', 'whole-number charge'), '-3', { form: 'whole-number charge' }), 'correct');
  assert.equal(keyAsTyped('-3', 'whole-number'), '-3');
  assert.equal(keyAsTyped('0.5', 'decimal-or-fraction'), '0.5');
});

test('reading:<division>: a value read off a graph is right within two tenths of the axis division (Chemistry 2e 9.2, November 17, 2026)', () => {
  // The syringe's P-V graph: the volume axis is marked every 5 mL, and the
  // plotted points (PV = 195) give 17.7 mL at 11.0 psi. The source prints
  // "about 17–18 mL" for one graph and "~18 mL" for the other.
  const syringe = (response) => checkAnswer(response, '17.7', { form: 'reading:5' });
  for (const right of ['17', '17.5', '17.7', '18', '18.0', '16.7', '18.7', '1.8\\times10^{1}']) assert.equal(syringe(right), 'correct', right);
  for (const wrong of ['16.6', '18.8', '19', '20', '12.7', '23', '-17.7', '177', 'x', '17.7\\%']) assert.equal(syringe(wrong), 'incorrect', wrong);
  assert.equal(syringe('18\\text{ mL}'), 'unit');
  assert.equal(syringe('18mL'), 'unit');
  assert.equal(syringe(''), 'empty');
  // A calculation is not a reading: right in value, and told to enter the number.
  assert.equal(syringe('\\frac{195}{11}'), 'form');
  assert.equal(describeFormFeedback('\\frac{195}{11}', 'reading:5', '17.7'), READING_UNWORKED_FEEDBACK);
  assert.equal(syringe('\\frac{195}{5}'), 'incorrect');
  // Within one whole division of the key, a miss is told to read again; farther, it is plain wrong.
  for (const near of ['16.6', '18.8', '20', '22.7', '12.7']) assert.equal(describeIncorrectFeedback(near, 'reading:5', '17.7'), READING_NEAR_MISS_FEEDBACK, near);
  for (const far of ['23', '12.6', '5', '177']) assert.equal(describeIncorrectFeedback(far, 'reading:5', '17.7'), '', far);
  assert.equal(describeIncorrectFeedback('18', 'reading:5', '17.7'), '');
  // The methane line: gridlines every 5 L, 12.3 L at 150 K; the source prints "About 12.5 L".
  const methane = (response) => checkAnswer(response, '12.3', { form: 'reading:5' });
  for (const right of ['12.5', '12', '13', '11.3', '13.3']) assert.equal(methane(right), 'correct', right);
  for (const wrong of ['11.2', '13.4', '22', '9']) assert.equal(methane(wrong), 'incorrect', wrong);
  // The division is the axis's, in the answer's units, and may be a decimal;
  // the edge of the interval is on it (exact arithmetic).
  const fine = (response) => checkAnswer(response, '0.05', { form: 'reading:0.02' });
  for (const right of ['0.05', '0.046', '0.054', '.054']) assert.equal(fine(right), 'correct', right);
  for (const wrong of ['0.0541', '0.0459', '0.06']) assert.equal(fine(wrong), 'incorrect', wrong);
  assert.equal(checkAnswer('0.1', '0', { form: 'reading:0.5' }), 'correct', 'a zero key is a reading too');
  // The token parses with a positive decimal only, and is declared alone on one numeral.
  for (const [spec, valid] of [['reading:5', true], ['reading:0.02', true], ['reading:.5', true], ['reading:', false], ['reading:-5', false], ['reading:5mL', false], ['reading:5%', false]]) {
    assert.equal(parseAnswerForm(spec).valid, valid, spec);
  }
  assert.ok(ANSWER_FORM_TOKENS.includes('reading:<division>'));
  assert.equal(readingKeyProblem('17.7', 'reading:5'), null);
  assert.equal(readingKeyProblem('17.7', 'sig-figs:3 last-digit:0'), null, 'no reading declared');
  assert.match(readingKeyProblem('17.7', 'reading:5 sig-figs:3 last-digit:1'), /declared alone/);
  assert.match(readingKeyProblem('17.7', 'reading:5 decimal'), /declared alone/);
  assert.match(readingKeyProblem('17.7', 'reading:0'), /not zero/);
  assert.match(readingKeyProblem('17,18', 'reading:5'), /grades ONE number/);
  assert.match(readingKeyProblem('17.7', 'reading:5', { mode: 'unordered' }), /unordered/);
  // Declared beside another token it grades nothing as a reading: the value is compared exactly.
  assert.equal(checkAnswer('18', '17.7', { form: 'reading:5 decimal' }), 'incorrect');
});

test('a measured quantity does not tell on its own stem: a printed number typed back is incorrect, never "that value is right" (Chemistry 2e 12.5, November 29, 2026)', async () => {
  const { stemNumerals, stemValueProblem } = await import('./check-answer.mjs');
  const ALP = 'The rate of the reaction increases 1.47 times if the temperature changes from 30 °C to 37 °C. Enter the activation energy in kJ/mol.';
  const one = 'sig-figs:1 last-digit:0';
  // Without the question the stem's 37 rounds to the key: the tell.
  assert.equal(checkAnswer('37', '40', { form: one }), 'form');
  assert.equal(describeFormFeedback('37', one, '40'), 'That value is right — now round it to 1 significant figure.');
  // With it, as the field grades: incorrect, and nothing is added to "Not quite".
  for (const typed of ['37', '37.0', '3.7\\times10^{1}']) {
    assert.equal(checkAnswer(typed, '40', { form: one, question: ALP }), 'incorrect', typed);
    assert.equal(describeIncorrectFeedback(typed, one, '40'), '', typed);
  }
  // A value the learner worked out keeps its sentence, and the key is the key.
  assert.equal(checkAnswer('41.6', '40', { form: one, question: ALP }), 'form');
  assert.equal(checkAnswer('40', '40', { form: one, question: ALP }), 'correct');
  // "Agrees as far as it goes" is the same tell (11.4: the stem's 20 °C against 18 torr; 5.3: 24.9 °C against 26 kJ/mol).
  const two = 'sig-figs:2 last-digit:1';
  assert.equal(checkAnswer('20', '18', { form: two }), 'form');
  assert.equal(checkAnswer('20', '18', { form: two, question: 'The vapor pressure of methanol is 94 torr at 20 °C.' }), 'incorrect');
  assert.equal(checkAnswer('24.9', '26', { form: two, question: 'in 50.0 g of water at 24.9 °C in a calorimeter' }), 'incorrect');
  // An unfinished calculation is no number of the stem.
  assert.equal(checkAnswer('628\\times342', '2.15\\times10^{5}', { form: 'sig-figs:3 last-digit:0', question: 'Perform the calculation: $628 \\times 342$' }), 'form');

  // `stem-value`: the stem prints the value to be rounded, and typing it back earns the sentence.
  const ROUND = 'Round the following to the indicated number of significant figures: 0.424 (to two significant figures)';
  assert.equal(checkAnswer('0.424', '0.42', { form: 'sig-figs:2 last-digit:0', question: ROUND }), 'incorrect');
  assert.equal(checkAnswer('0.424', '0.42', { form: 'sig-figs:2 last-digit:0 stem-value', question: ROUND }), 'form');
  assert.equal(checkAnswer('0.42', '0.42', { form: 'sig-figs:2 last-digit:0 stem-value', question: ROUND }), 'correct');
  assert.equal(describeFormFeedback('0.424', 'sig-figs:2 last-digit:0 stem-value', '0.42'), 'That value is right — now round it to 2 significant figures.');
  assert.equal(describeAnswerForm('sig-figs:2 last-digit:0 stem-value'), 'That value is right — now write it to 2 significant figures.');
  assert.ok(ANSWER_FORM_TOKENS.includes('stem-value'));
  assert.equal(parseAnswerForm('sig-figs:2 last-digit:0 stem-value').valid, true);
  assert.equal(checkAnswer('7.04\\times10^{2}', '7.04\\times10^{2}', { form: 'sig-figs:3 last-digit:0 scientific-notation stem-value', question: 'Express in exponential notation: 704' }), 'correct');
  // The token is refused where it says nothing.
  assert.equal(stemValueProblem(ROUND, '0.42', 'sig-figs:2 last-digit:0 stem-value'), null);
  assert.match(stemValueProblem(ALP, '52', 'sig-figs:2 last-digit:0 stem-value'), /no number of the stem/);
  assert.match(measuredKeyProblem('0.42', 'decimal stem-value'), /beside `sig-figs:<n> last-digit:<k>`/);

  // What the stem reading takes for a number, and what it leaves.
  const values = (question) => stemNumerals(question).map((n) => `${n.negative ? '-' : ''}${n.mantissa}e${n.exponent}`);
  assert.deepEqual(values('from 30 °C to 37 °C, 10,900 cubits, $8{,}119$, (1 Å = $1 \\times 10^{-8}$ cm), 6.02 × 10²³, −5.5 kJ, 20-25 mL.'),
    ['30e0', '37e0', '10900e0', '8119e0', '1e0', '1e-8', '602e21', '-55e-1', '20e0', '25e0']);
  assert.deepEqual(values('$\\ce{C4H8}$, H2O, $x_2$, the 1s subshell, CH₃OH'), [], 'a formula\'s, a subscript\'s, and a subshell\'s digits are not numbers');
});

// Chemistry 2e 13.4's ICE-table blanks (November 29, 2026): `4/3x` typed
// straight through keeps x under the bar, and was a bare "Not quite".
test('a variable typed under a fraction bar is told so, only where the fraction beside the variable is the key', async () => {
  const { variableInDenominatorFeedback } = await import('./check-answer.mjs');
  const said = variableInDenominatorFeedback('x');
  const grade = (typed, key, form) => [checkAnswer(typed, key, { form }), describeIncorrectFeedback(typed, form, key)];
  for (const [typed, key] of [
    ['\\frac{4}{3x}', '\\frac{4}{3}x'],
    ['\\frac{4}{3 x}', '\\frac{4}{3}x'],
    ['-\\frac{4}{3x}', '-\\frac{4}{3}x'],
    ['\\frac{1}{2x}', '\\frac{x}{2}'],
    ['\\frac{6}{4x}', '1.5x'],
  ]) assert.deepEqual(grade(typed, key), ['incorrect', said], `${typed} against ${key}`);
  assert.deepEqual(grade('\\frac{1}{2y}', '\\frac{1}{2}y'), ['incorrect', variableInDenominatorFeedback('y')], 'the sentence names the letter typed');
  // Wrong for another reason: nothing is said.
  for (const [typed, key] of [
    ['\\frac{4}{3x}', '-\\frac{4}{3}x'],
    ['\\frac{2}{3x}', '\\frac{4}{3}x'],
    ['\\frac{4}{3x}', '2x'],
    ['\\frac{1}{2x}', '2x'],
    ['\\frac{4}{3x^{2}}', '\\frac{4}{3}x'],
    ['\\frac{4}{3x}+1', '\\frac{4}{3}x'],
  ]) assert.deepEqual(grade(typed, key), ['incorrect', ''], `${typed} against ${key}`);
  // The right writings are right, and a key with the variable under the bar takes it there.
  for (const typed of ['\\frac{4}{3}x', '\\frac{4x}{3}', '(\\frac{4}{3})x']) assert.equal(checkAnswer(typed, '\\frac{4}{3}x'), 'correct', typed);
  assert.equal(checkAnswer('\\frac{4}{3x}', '\\frac{4}{3x}'), 'correct');
  assert.doesNotMatch(said, /\d/, 'the sentence prints no number, so no key');
});

// Chemistry 16.2 (December 2, 2026): against a key of exactly 0 (the
// entropy change of 0 J/K, `whole-number`), a tiny nonzero constant fell
// inside the engine's absolute tolerance and graded as the right value.
test('a nonzero constant is never the value of a zero key, however small; the writings of zero grade as before', () => {
  for (const form of ['whole-number', undefined]) {
    for (const typed of ['1.38\\times10^{-23}', '2.47\\times10^{-23}', '10^{-10}', '-10^{-12}', '0.00001']) {
      assert.equal(checkAnswer(typed, '0', { form }), 'incorrect', `${typed} under ${form}`);
    }
    assert.equal(checkAnswer('0', '0', { form }), 'correct');
    assert.equal(checkAnswer('-0', '0', { form }), 'correct');
  }
  // A zero with decimals is the same exact zero under whole-number too (17.4,
  // Derek's recommendation 4, December 3, 2026): it was 'form' before.
  assert.equal(checkAnswer('0.0', '0', { form: 'whole-number' }), 'correct');
  assert.equal(checkAnswer('0.0', '0', {}), 'correct');
  assert.equal(checkAnswer('\\tan\\pi', '0', {}), 'correct', 'an exact zero the engine numericizes as noise');
});

test('An en dash (U+2013) in sign position is a minus, as U+2212 is; between two numbers it stays a dash (December 3, 2026)', () => {
  const M = 'sig-figs:2 last-digit:1';
  // a leading sign
  assert.equal(checkAnswer('–0.46', '-0.46', { form: M }), 'correct');
  assert.equal(checkAnswer(' – 0.46', '-0.46', { form: M }), 'correct');
  assert.equal(checkAnswer('–0.46', '0.46', { form: M }), 'incorrect');
  assert.equal(checkAnswer('–1.259', '-1.259', { form: 'sig-figs:4 last-digit:1' }), 'correct');
  assert.equal(checkAnswer('–3', '-3', { form: 'whole-number' }), 'correct');
  assert.equal(checkAnswer('–3', '-3', {}), 'correct');
  // the sign of an exponent
  assert.equal(checkAnswer('2.3\\times10^{–9}', '2.3\\times10^{-9}', { form: M }), 'correct');
  // unbraced, TeX's superscript is the sign alone: read as U+2212 reads it
  assert.equal(checkAnswer('2.3\\times10^–9', '2.3\\times10^{-9}', { form: M }), checkAnswer('2.3\\times10^−9', '2.3\\times10^{-9}', { form: M }));
  assert.equal(checkAnswer('–2.3\\times10^{–9}', '-2.3\\times10^{-9}', { form: M }), 'correct');
  // the sign after a charge's number, as before
  assert.equal(checkAnswer('3–', '-3', { form: 'whole-number charge' }), 'correct');
  // a range is not a subtraction
  assert.equal(checkAnswer('3–5', '-2', {}), 'invalid');
  assert.equal(checkAnswer('0.1–0.2', '-0.1', { form: 'sig-figs:1' }), 'invalid');
});

test('epsilon is one letter in every spelling, and a typed delta or infinity is the command', () => {
  // Calculus Volume 1 Section 2.5 keys a delta in terms of epsilon. The page
  // prints \varepsilon; MathLive's "epsilon" shortcut types \epsilon.
  assert.equal(checkAnswer('\\frac{\\epsilon}{3}', '\\frac{\\varepsilon}{3}'), 'correct');
  assert.equal(checkAnswer('\\frac{\\varepsilon}{3}', '\\frac{\\epsilon}{3}'), 'correct');
  assert.equal(checkAnswer('\u03b5^2', '\\varepsilon^2'), 'correct');
  assert.equal(checkAnswer('\u03f5', '\\varepsilon'), 'correct');
  assert.equal(checkAnswer('\\sqrt[4]{\\epsilon}', '\\sqrt[4]{\\varepsilon}'), 'correct');
  assert.equal(checkAnswer('\\epsilon x', '\\varepsilon x'), 'correct');
  // The fold changes the spelling, never the value.
  assert.equal(checkAnswer('2\\epsilon', '\\varepsilon'), 'incorrect');
  assert.equal(checkAnswer('\\frac{\\epsilon}{5}', '\\frac{\\varepsilon}{3}'), 'incorrect');
  assert.equal(checkAnswer('\\sqrt{\\epsilon}', '\\varepsilon^2'), 'incorrect');
  assert.equal(checkAnswer('\u03b4', '\\delta'), 'correct');
  assert.equal(checkAnswer('\u221e', '\\infty'), 'correct');
  assert.equal(checkAnswer('-\u221e', '-\\infty'), 'correct');
  assert.equal(checkAnswer('\u221e', '-\\infty'), 'incorrect');
});


// ---- differentials and general antiderivatives (Calculus Volume 1 4.2, 4.10; December 14, 2026)
import {
  ce as gradingEngine, constantKeyProblem, CONSTANT_MISSING_FEEDBACK, CONSTANT_OTHER_FEEDBACK, differentialKeyProblem,
  differentialMisplacedFeedback, differentialMissingFeedback, NUMBER_KEY_FEEDBACK, UNEVALUATED_INTEGRAL_FEEDBACK,
} from './check-answer.mjs';

const R = String.raw;
const DIFFERENTIAL_CASES = [
  [R`2xe^{x^{2}}dx`, [
    [R`2xe^{x^{2}}dx`, 'correct'], [R`2xe^{x^2}\,dx`, 'correct'], [R`dy=2xe^{x^2}dx`, 'correct'],
    [R`e^{x^2}\cdot2x\cdot dx`, 'correct'], [R`\mathrm{d}y=2xe^{x^2}\,\mathrm{d}x`, 'correct'], [R`dx\cdot 2xe^{x^2}`, 'correct'],
    [R`2xe^{x^2}`, 'form'], [R`\frac{d}{dx}(e^{x^2})dx`, 'form'], [R`(e^{x^2})'dx`, 'form'],
    [R`xe^{x^2}dx`, 'incorrect'], [R`2xe^{x^2}dt`, 'incorrect'], [R`2xe^{x^2}dx^2`, 'incorrect'], ['', 'empty'],
  ]],
  [R`(\cos x-x\sin x)dx`, [
    [R`(\cos x-x\sin x)dx`, 'correct'], [R`\cos x\,dx-x\sin x\,dx`, 'correct'], [R`(-x\sin x+\cos x)dx`, 'correct'],
    [R`dy=(\cos x-x\sin x)\,dx`, 'correct'], [R`\cos x-x\sin x dx`, 'form'], [R`\cos x\,dx-x\sin x`, 'form'],
    [R`\cos x-x\sin x`, 'form'], [R`(\cos x+x\sin x)dx`, 'incorrect'],
  ]],
  [R`12x\,dx`, [[R`12x\,dx`, 'correct'], [R`12xdx`, 'correct'], [R`dy=12x\,dx`, 'correct'], [R`12\cdot x\cdot dx`, 'correct'],
    [R`12x`, 'form'], [R`6x\,dx`, 'incorrect'], [R`12dx`, 'incorrect'], [R`12x\,dy`, 'incorrect']]],
  [R`4\pi r^{2}dr`, [[R`4\pi r^{2}dr`, 'correct'], [R`4\pi r^2\,dr`, 'correct'], [R`dV=4\pi r^2dr`, 'correct'], [R`4r^2\pi\,dr`, 'correct'],
    [R`4\pi r^2`, 'form'], [R`dV=4\pi r^2`, 'form'], [R`4\pi r\,dr`, 'incorrect']]],
  [R`-\frac{1}{(x+1)^{2}}dx`, [[R`-\frac{1}{(x+1)^{2}}dx`, 'correct'], [R`\frac{-1}{(x+1)^2}\,dx`, 'correct'], [R`-\frac{dx}{(x+1)^2}`, 'correct'],
    [R`dy=-(x+1)^{-2}dx`, 'correct'], [R`-\frac{1}{(x+1)^2}`, 'form'], [R`\frac{1}{(x+1)^2}dx`, 'incorrect']]],
  [R`(3x^{2}+2-\frac{1}{x^{2}})dx`, [[R`(3x^{2}+2-\frac{1}{x^{2}})dx`, 'correct'], [R`\left(3x^2+2-x^{-2}\right)dx`, 'correct'],
    [R`3x^2dx+2dx-\frac{1}{x^2}dx`, 'correct'], [R`3x^2dx+2dx-\frac{dx}{x^2}`, 'correct'], [R`dy=(3x^2+2-\frac{1}{x^2})dx`, 'correct'],
    [R`3x^2+2-\frac{1}{x^2}`, 'form'], [R`3x^2+2-\frac{1}{x^2}dx`, 'form'], [R`(3x^2+2+\frac{1}{x^2})dx`, 'incorrect']]],
  [R`\frac{9x^{2}+12x-2}{2(x+1)^{3/2}}dx`, [[R`\frac{9x^{2}+12x-2}{2(x+1)^{3/2}}dx`, 'correct'], [R`\frac{(9x^2+12x-2)dx}{2(x+1)^{3/2}}`, 'correct'],
    [R`\frac{9x^2+12x-2}{2\sqrt{(x+1)^3}}\,dx`, 'correct'], [R`dy=\frac{9x^2+12x-2}{2(x+1)^{3/2}}dx`, 'correct'],
    [R`\frac{9x^2+12x-2}{2(x+1)^{3/2}}`, 'form'], [R`\frac{9x^2+12x+2}{2(x+1)^{3/2}}dx`, 'incorrect']]],
  [R`\frac{x^{2}-2x-2}{(x-1)^{2}}dx`, [[R`\frac{x^{2}-2x-2}{(x-1)^{2}}dx`, 'correct'], [R`\frac{x^2-2x-2}{x^2-2x+1}\,dx`, 'correct'],
    [R`dy=\frac{(x^2-2x-2)dx}{(x-1)^2}`, 'correct'], [R`\frac{x^2dx-2xdx-2dx}{(x-1)^2}`, 'correct'],
    [R`\frac{x^2-2x-2}{(x-1)^2}`, 'form'], [R`\frac{x^2-2x+2}{(x-1)^2}dx`, 'incorrect']]],
  [R`3\cos(3\theta)d\theta`, [[R`dy=3\cos 3\theta\,d\theta`, 'correct'], [R`3\cos(3\theta)`, 'form'], [R`\cos(3\theta)d\theta`, 'incorrect']]],
  [R`\frac{1}{2}dx`, [[R`0.5dx`, 'correct'], [R`\frac{dx}{2}`, 'correct'], [R`\frac{1}{2}`, 'form']]],
];

test('a differential is graded as its coefficient times the differential of the key\'s variable', async (t) => {
  for (const [key, cases] of DIFFERENTIAL_CASES) {
    assert.equal(differentialKeyProblem(key, 'differential'), null, `${key} is a differential key`);
    for (const [typed, expected] of cases) {
      await t.test(`${typed}  vs  ${key}`, () => assert.equal(checkAnswer(typed, key, { form: 'differential' }), expected));
    }
  }
});

test('a differential\'s form sentences name what the writing lacks', () => {
  const key = R`(\cos x-x\sin x)dx`;
  assert.equal(describeFormFeedback(R`\cos x-x\sin x`, 'differential', key), differentialMissingFeedback('x'));
  assert.equal(describeFormFeedback(R`\cos x-x\sin x dx`, 'differential', key), differentialMisplacedFeedback('x'));
  assert.equal(describeFormFeedback(R`4\pi r^2`, 'differential', R`4\pi r^{2}dr`), differentialMissingFeedback('r'));
  assert.match(differentialMissingFeedback('r'), /multiply it by dr\.$/);
  assert.match(differentialMissingFeedback('theta'), /multiply it by dθ\.$/);
  assert.match(differentialMisplacedFeedback(R`\theta`), /before dθ, or write dθ on every term/);
  assert.equal(describeFormFeedback(R`\frac{d}{dx}(x\cos x)dx`, 'differential', key), UNEVALUATED_DERIVATIVE_FEEDBACK);
  assert.match(describeAnswerForm('differential'), /as a differential/);
});

test('without the differential token a differential key grades as it did', () => {
  assert.equal(checkAnswer(R`2xe^{x^2}\,dx`, R`2xe^{x^{2}}dx`), 'correct');
  assert.equal(checkAnswer(R`2xe^{x^2}`, R`2xe^{x^{2}}dx`), 'incorrect');
  assert.equal(checkAnswer(R`dy=2xe^{x^2}dx`, R`2xe^{x^{2}}dx`), 'incorrect');
  assert.equal(checkAnswer(R`-\cos x`, R`-\cos x+C`), 'incorrect');
  assert.equal(checkAnswer(R`-\cos x+5+C`, R`-\cos x+C`), 'incorrect');
  // …except an integral left standing, `form` on every key that holds none
  // (December 20, 2026: it is answered before anything evaluates it).
  assert.equal(checkAnswer(R`\int\sin x\,dx`, R`-\cos x+C`), 'form');
});

test('a differential or plus-constant key that is not one is named', () => {
  assert.match(differentialKeyProblem('2x', 'differential'), /does not end in one/);
  assert.match(differentialKeyProblem(R`2x\,dx`, 'differential polynomial'), /beside it/);
  assert.match(differentialKeyProblem(R`\cos x\,dx-x\sin x\,dx`, 'differential'), /more than once/);
  assert.match(differentialKeyProblem(R`2x\,dx`, 'differential', { mode: 'unordered' }), /unordered/);
  assert.equal(differentialKeyProblem('2x', 'polynomial'), null);
  assert.match(constantKeyProblem(R`-\cos x`, 'plus-constant'), /no `\+C` term/);
  assert.match(constantKeyProblem(R`-\cos x+C+C`, 'plus-constant'), /no `\+C` term/);
  assert.match(constantKeyProblem(R`Cx+C`, 'plus-constant'), /inside its expression/);
  assert.match(constantKeyProblem(R`-\cos x+C`, 'plus-constant exact'), /beside it/);
  assert.match(constantKeyProblem(R`5+C`, 'plus-constant'), /no variable/);
  assert.equal(constantKeyProblem(R`-\cos x+C`, 'plus-constant'), null);
  assert.equal(constantKeyProblem(R`C-\cos x`, 'plus-constant'), null);
});

const CONSTANT_CASES = [
  [R`-\cos x+C`, [
    [R`-\cos x+C`, 'correct'], [R`C-\cos x`, 'correct'], [R`F(x)=-\cos x+C`, 'correct'], [R`y=-\cos x+C`, 'correct'],
    [R`\int\sin x\,dx=-\cos x+C`, 'correct'], [R`-\cos x+c`, 'correct'], [R`-\cos x+5+C`, 'correct'], [R`-\cos x+\pi+C`, 'correct'],
    [R`-\cos x`, 'form'], [R`-\cos x+K`, 'form'], [R`-\cos x+2C`, 'form'], [R`-\cos x-C`, 'form'], [R`-\cos x+C+C`, 'form'],
    [R`-\cos x+C_1`, 'form'], [R`\int\sin x\,dx`, 'form'], [R`\int\sin x\,dx+C`, 'form'],
    [R`\cos x+C`, 'incorrect'], [R`-\cos x+Cx`, 'incorrect'], [R`C`, 'incorrect'], [R`-\cos(x+C)`, 'incorrect'], [R`\sin x+C`, 'incorrect'],
    ['', 'empty'],
  ]],
  [R`\frac{x^{2}}{2}-x-2\cos (2x)+C`, [[R`\frac{x^2}{2}-x+4\sin^2x+C`, 'correct'], [R`\frac{x^2-2x}{2}-2\cos 2x+C`, 'correct'],
    [R`\frac{x^2}{2}-x+4\sin^2x`, 'form'], [R`\frac{x^2}{2}-x+2\cos(2x)+C`, 'incorrect']]],
  // The response must be real wherever the key is: `\ln x` is no antiderivative of 1/x below zero.
  [R`\ln|x|+C`, [[R`\ln|x|+C`, 'correct'], [R`\ln|2x|+C`, 'correct'], [R`\ln x+C`, 'incorrect'], [R`\ln(-x)+C`, 'incorrect']]],
  [R`\ln x+C`, [[R`\ln|x|+C`, 'correct'], [R`\ln(3x)+C`, 'correct'], [R`\ln(-x)+C`, 'incorrect']]],
  [R`\frac{2}{5}(\sqrt{x})^{5}+C`, [[R`\frac{2}{5}x^{5/2}+C`, 'correct'], [R`\frac{2}{5}x^2\sqrt{x}+C`, 'correct'], [R`\frac25x^{5/2}`, 'form'], [R`\frac{5}{2}x^{5/2}+C`, 'incorrect']]],
  [R`\frac{3}{2}x^{2/3}+C`, [[R`\frac{3\sqrt[3]{x^2}}{2}+C`, 'correct'], [R`1.5x^{2/3}+C`, 'correct'], [R`\frac32x^{2/3}`, 'form'], [R`\frac{2}{3}x^{2/3}+C`, 'incorrect']]],
  [R`-\frac{1}{2}\cot (x)-\frac{1}{x}+C`, [[R`-\frac{\cot x}{2}-\frac1x+C`, 'correct'], [R`C-\frac{1}{x}-\frac{\cos x}{2\sin x}`, 'correct'],
    [R`-\frac12\cot x-\frac1x`, 'form'], [R`\frac{1}{2}\cot x-\frac{1}{x}+C`, 'incorrect']]],
  [R`-\sec x-4\csc x+C`, [[R`-\frac{1}{\cos x}-\frac{4}{\sin x}+C`, 'correct'], [R`-4\csc x-\sec x+C`, 'correct'], [R`-\sec x-4\csc x`, 'form'], [R`\sec x-4\csc x+C`, 'incorrect']]],
  // The engine numericizes `-\frac{1}{8e^{4x}}` as NaN at x = -7.83: no verdict on the response there.
  [R`-\frac{1}{8}e^{-4x}-\cos x+C`, [[R`-\frac{e^{-4x}}{8}-\cos x+C`, 'correct'], [R`-\frac{1}{8e^{4x}}-\cos x+C`, 'correct'],
    [R`-\frac18e^{-4x}-\cos x`, 'form'], [R`-\frac{1}{4}e^{-4x}-\cos x+C`, 'incorrect']]],
  [R`\frac{1}{3}\sin ^{3}(x)+C`, [[R`\frac{\sin^3x}{3}+C`, 'correct'], [R`\frac13(\sin x)^3+c`, 'correct'], [R`\frac{1}{3}\sin^3(x)-\frac13+C`, 'correct'],
    [R`\frac13\sin^3x`, 'form'], [R`\sin^3x+C`, 'incorrect']]],
  [R`x+\tan (x)+C`, [[R`x+\tan x+C`, 'correct'], [R`\tan x+x+C`, 'correct'], [R`x+\frac{\sin x}{\cos x}+C`, 'correct'], [R`x+\tan x+1+C`, 'correct'],
    [R`x+\tan x`, 'form'], [R`x-\tan x+C`, 'incorrect']]],
];

test('a general antiderivative is graded up to its constant', async (t) => {
  for (const [key, cases] of CONSTANT_CASES) {
    assert.equal(constantKeyProblem(key, 'plus-constant'), null, `${key} is a plus-constant key`);
    for (const [typed, expected] of cases) {
      await t.test(`${typed}  vs  ${key}`, () => assert.equal(checkAnswer(typed, key, { form: 'plus-constant' }), expected));
    }
  }
});

test('a general antiderivative\'s form sentences name what the writing lacks', () => {
  const key = R`-\cos x+C`;
  assert.equal(describeFormFeedback(R`-\cos x`, 'plus-constant', key), CONSTANT_MISSING_FEEDBACK);
  assert.equal(describeFormFeedback(R`-\cos x+K`, 'plus-constant', key), CONSTANT_OTHER_FEEDBACK);
  assert.equal(describeFormFeedback(R`-\cos x+2C`, 'plus-constant', key), CONSTANT_OTHER_FEEDBACK);
  assert.equal(describeFormFeedback(R`\int\sin x\,dx`, 'plus-constant', key), UNEVALUATED_INTEGRAL_FEEDBACK);
  assert.match(describeAnswerForm('plus-constant'), /\+C/);
});

test('a differential or a general antiderivative leaves no symbol declared', () => {
  checkAnswer('1', '1');
  const declared = () => [...gradingEngine.context.lexicalScope.bindings.keys()].sort().join(' ');
  const before = declared();
  const later = () => [checkAnswer(R`270x^4+39(x+1)^{-2}`, R`270x^{4}+\frac{39}{(x+1)^{2}}`), checkAnswer('2Q+C', 'C+2Q'),
    checkAnswer('dx', 'xd'), checkAnswer('Qd', 'dQ'), checkAnswer('C^2', 'C\\cdot C')].join(' ');
  const fresh = later();
  for (const [key, cases] of [...DIFFERENTIAL_CASES.map((row) => [...row, 'differential']), ...CONSTANT_CASES.map((row) => [...row, 'plus-constant'])].map(([key, cases, form]) => [key, cases.map(([typed]) => [typed, form])])) {
    for (const [typed, form] of cases) {
      checkAnswer(typed, key, { form });
      assert.equal(declared(), before, `${typed} against ${key} leaves the engine as it found it`);
    }
  }
  assert.equal(later(), fresh);
});

test('the engine\'s unit letters hold no number after a grading (C, K, m, s)', () => {
  // The compile fallback of isEqual, reached by a key in f'(x) and g(x), left
  // its last sample point in C: `20000+C` then read as a number.
  const key = R`\frac{3f'(x)(g(x)+2)-3f(x)g'(x)}{(g(x)+2)^2}`;
  for (let i = 0; i < 6; i += 1) {
    checkAnswer(`${key}+C+m+s+K`, key);
    assert.deepEqual([...gradingEngine.parse('C+m+s+K').unknowns].sort(), ['C', 'K', 'm', 's']);
    assert.equal(checkAnswer('20000+C', '20000', { form: 'sig-figs:2 last-digit:0' }), 'incorrect');
    assert.equal(checkAnswer(R`C-\cos x`, R`-\cos x+C`), 'correct');
  }
});

test('a one-member key under unordered grades as the same key with no mode', () => {
  const unordered = (typed, key, form) => checkAnswer(typed, key, { mode: 'unordered', ...(form ? { form } : {}) });
  for (const [typed, key, form] of [['2', '2', 'decimal-or-fraction'], ['2', '2'], ['x=2', 'x=2', 'solved:x'], ['3', '2'], ['2,3', '2'],
    ['\\frac{4}{2}', '2', 'decimal-or-fraction'], ['(1,2)', '(1,2)'], ['(2,1)', '(1,2)'], ['\\pm2', '2'], ['', '2']]) {
    assert.equal(unordered(typed, key, form), checkAnswer(typed, key, form ? { form } : {}), `${typed} against ${key}`);
  }
  assert.equal(unordered('2', '2', 'decimal-or-fraction'), 'correct');
  assert.equal(unordered('x=2', 'x=2', 'solved:x'), 'correct');
  assert.equal(unordered('3', '2'), 'incorrect');
  assert.equal(checkAnswer('2', '2', { unordered: true }), 'correct');
  assert.equal(unordered('1,2', '2,1', 'decimal-or-fraction'), 'correct');
  assert.equal(unordered('2', '2,1'), 'incorrect');
});

// ---- a symbol under a bar beside a non-integer constant never reaches isEqual (Calculus Volume 1 4.1, December 14, 2026)
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('a response dividing by a letter beside pi or a root returns, in a bounded time', () => {
  // isEqual never returns on these, so each is graded in a child process the
  // test can kill: a hang fails here in seconds instead of stalling the suite.
  const cases = [
    [R`\frac{1}{2\pi r^2}`, R`\frac{1}{72\pi}`, 'no-like-terms', 'form'], [R`\frac{1}{2\pi r^2}`, R`\frac{1}{72\pi}`, '', 'form'],
    [R`\frac{\pi}{r}`, '5', '', 'form'], [R`\frac{\sqrt2}{r}`, '5', '', 'form'], [R`\frac{e}{r}`, 'x', '', 'incorrect'],
    [R`\frac{\sin 1}{r}`, '5', '', 'form'], [R`\frac{2\pi}{3r}`, R`\frac{2\pi}{3}`, '', 'form'], [R`\frac{1}{\pi}r^{-1}`, '5', '', 'form'],
    [R`\frac{3}{\pi r}`, R`\frac{1}{r}`, '', 'incorrect'], [R`\frac{\pi+1}{x}`, '5', '', 'form'], [R`(\frac{\pi}{r},2)`, '(5,2)', '', 'incorrect'],
    [R`\frac{1}{2\pi r^2}`, R`\frac{1}{2\pi x^2}`, '', 'incorrect'], [R`\frac{2}{4\pi r^2}`, R`\frac{1}{2\pi r^{2}}`, '', 'correct'],
    [R`\frac{1}{2\pi}r^{-2}`, R`\frac{1}{2\pi r^{2}}`, '', 'correct'], [R`\frac{1}{72\pi}`, R`\frac{1}{72\pi}`, 'no-like-terms', 'correct'],
    // A literal that is a whole number only as a float: a folded big decimal, an exact radical.
    [R`\frac{4.8\cdot10^3}{q}`, R`4.8\cdot10^3`, 'scientific-notation', 'incorrect'], [R`\frac{10^{18}}{\sqrt{2}q}`, R`10^{18}`, 'single-power', 'form'],
    [R`\frac{4800}{q}`, '4800', '', 'incorrect'],
    // Against a key in a letter the number-key rule is not reached, and the comparison itself returns.
    [R`\frac{\pi}{r}`, 'x+5', '', 'incorrect'], [R`\frac{1}{2\pi r^2}`, R`\frac{1}{72\pi}x`, '', 'incorrect'], [R`\frac{\sqrt2}{r}`, R`\frac{2}{x}`, '', 'incorrect'],
    [R`\frac{4.8\cdot10^3}{q}`, 'q', '', 'incorrect'], [R`\frac{10^{18}}{\sqrt{2}q}`, R`\frac{1}{q}`, '', 'incorrect'], [R`\frac{\sin 1}{r}`, 'r', '', 'incorrect'], [R`\frac{9.6\cdot10^3}{2q}`, R`\frac{4800}{q}`, '', 'correct'],
  ];
  const script = `import { checkAnswer } from ${JSON.stringify(new URL('./check-answer.mjs', import.meta.url).href)};
    const cases = JSON.parse(process.argv[1]);
    console.log(JSON.stringify(cases.map(([typed, key, form]) => { const t = Date.now(); const verdict = checkAnswer(typed, key, form ? { form } : {}); return [verdict, Date.now() - t]; })));`;
  const run = spawnSync(process.execPath, ['--input-type=module', '-e', script, JSON.stringify(cases)],
    { timeout: 30000, encoding: 'utf8', cwd: fileURLToPath(new URL('.', import.meta.url)) });
  assert.equal(run.signal, null, 'the grader hung on one of these responses');
  const graded = JSON.parse(run.stdout.trim().split('\n').pop());
  for (const [i, [typed, key, , expected]] of cases.entries()) {
    assert.equal(graded[i][0], expected, `${typed} against ${key}`);
    assert.ok(graded[i][1] < 2000, `${typed} against ${key} took ${graded[i][1]} ms`);
  }
});

test('an exact value written with a decimal beside a constant is told to round', () => {
  assert.equal(checkAnswer(R`-\frac{1.92}{\pi}`, '-0.61', { form: 'decimal' }), 'form');
  assert.equal(describeFormFeedback(R`-\frac{1.92}{\pi}`, 'decimal', '-0.61'), EXACT_VALUE_FEEDBACK);
  assert.equal(checkAnswer(R`\pi-3.14`, '0.001593', { form: 'decimal' }), 'form');
  assert.equal(checkAnswer('0.6112', '-0.61', { form: 'decimal' }), 'incorrect');
  assert.equal(checkAnswer('0.6112', '0.61', { form: 'decimal' }), 'incorrect');
  assert.equal(checkAnswer('0.61+0.001', '0.61', { form: 'decimal' }), 'incorrect');
  assert.equal(checkAnswer(R`-\frac{2.5}{\pi}`, '-0.61', { form: 'decimal' }), 'incorrect');
});

test('a response holding a letter against a number key is form, told the answer is a number', () => {
  for (const [typed, key, form] of [[R`x^{1/\ln(x)}`, 'e'], [R`\frac{1}{2\pi r^2}`, R`\frac{1}{72\pi}`, 'no-like-terms'], ['x', '5'], ['x+5-x', '5'],
    [R`\arccos(x)+\arcsin(x)`, R`\frac{\pi}{2}`], ['x', '0.785', 'decimal'], ['a', '2+3i'], [R`\sqrt{x}`, R`\sqrt{2}`, 'simplified-radical']]) {
    assert.equal(checkAnswer(typed, key, form ? { form } : {}), 'form', `${typed} against ${key}`);
    assert.equal(describeFormFeedback(typed, form, key), NUMBER_KEY_FEEDBACK, `${typed} against ${key}`);
  }
  // A label, a unit, a list, an equation, a key in a letter or with no finite value: as before.
  for (const [typed, key, expected, form] of [['e', 'e', 'correct'], ['x=5', '5', 'correct'], ['y=5', '5', 'correct'], ['f(2)=5', '5', 'correct'],
    [R`x\approx5`, '5', 'correct'], [R`\theta=\frac{\pi}{4}`, R`\frac{\pi}{4}`, 'correct'], [R`5\text{ cm}`, '5', 'unit'], [R`7\text{ cm}`, '5', 'incorrect'],
    ['5m', '5', 'incorrect'], ['5x', '5', 'incorrect'], [R`\frac{1}{6}x`, R`\frac{1}{6}`, 'incorrect'], ['2x=10', '5', 'incorrect'], ['x>5', '5', 'incorrect'],
    ['x', R`\infty`, 'incorrect'], ['x', 'x', 'correct'], ['y', 'x', 'incorrect'], ['2,x', '2,3', 'incorrect'], ['6', '5', 'incorrect'],
    ['0 V', '0', 'unit', 'whole-number'], [R`\frac{0kJ}{mol}`, '0', 'unit', 'whole-number']]) {
    assert.equal(checkAnswer(typed, key, form ? { form } : {}), expected, `${typed} against ${key}`);
  }
});

// Calculus Volume 1 §5.7 (December 20, 2026): the inverse cotangent on the
// book's range (0, π), and the inverse cosecant, read at all.
test('the inverse cotangent and cosecant evaluate on the book\'s ranges', () => {
  const plus = { form: 'plus-constant' };
  assert.equal(checkAnswer('-\\frac{1}{10}\\cot^{-1}(\\frac{2x}{5})+C', '\\frac{1}{10}\\tan^{-1}(\\frac{2x}{5})+C', plus), 'correct');
  assert.equal(checkAnswer('-\\cot^{-1}x+C', '\\tan^{-1}x+C', plus), 'correct');
  assert.equal(checkAnswer('\\cot^{-1}x+C', '\\tan^{-1}x+C', plus), 'incorrect');
  assert.equal(checkAnswer('\\cot^{-1}(-1)', '\\frac{3\\pi}{4}'), 'correct');
  assert.equal(checkAnswer('\\cot^{-1}(-1)', '-\\frac{\\pi}{4}'), 'incorrect');
  assert.equal(checkAnswer('\\csc^{-1}(-2)', '-\\frac{\\pi}{6}'), 'correct');
  assert.equal(checkAnswer('\\sec^{-1}(-2)', '\\frac{2\\pi}{3}'), 'correct');
});

// Calculus Volume 1 6.9 preparation (December 21, 2026): `\operatorname{csch}`
// boxed as the product csch·x, a bare trig argument read on through a
// following `\operatorname{sech}x`, and `\coth^{-1}` never evaluated.
test('a hyperbolic function written with \\operatorname, and the inverse hyperbolic cotangent, are read', () => {
  assert.equal(checkAnswer('\\operatorname{csch}x', '\\frac{1}{\\sinh x}'), 'correct');
  assert.equal(checkAnswer('\\operatorname{csch}(x)', '\\frac{1}{\\sinh x}'), 'correct');
  assert.equal(checkAnswer('\\operatorname{csch}^2x', '\\frac{1}{\\sinh^2x}'), 'correct');
  assert.equal(checkAnswer('\\operatorname{coth}x', '\\frac{\\cosh x}{\\sinh x}'), 'correct');
  assert.equal(checkAnswer('\\operatorname{sinh}x', '\\frac{e^x-e^{-x}}{2}'), 'correct');
  assert.equal(checkAnswer('-2\\coth x\\operatorname{csch}^2x', '-2(\\sinh x)^{-3}\\cosh x'), 'correct');
  assert.equal(checkAnswer('-\\tanh x\\operatorname{sech}x', '-\\tanh(x)\\operatorname{sech}(x)'), 'correct');
  assert.equal(checkAnswer('-\\tanh(x\\operatorname{sech}x)', '-\\tanh(x)\\operatorname{sech}(x)'), 'incorrect');
  assert.equal(checkAnswer('\\operatorname{csch}x', '\\operatorname{sech}x'), 'incorrect');
  assert.equal(checkAnswer('\\operatorname{csch}^{-1}x', '\\sinh^{-1}\\frac1x'), 'correct');
  assert.equal(checkAnswer('\\coth^{-1}x', '\\frac12\\ln\\frac{x+1}{x-1}'), 'correct');
  assert.equal(checkAnswer('-\\frac{3(\\coth^{-1}(x))^2}{x^2-1}', '\\frac{3(\\coth^{-1}x)^2}{1-x^2}'), 'correct');
  assert.equal(checkAnswer('\\frac{3(\\tanh^{-1}x)^2}{1-x^2}', '\\frac{3(\\coth^{-1}x)^2}{1-x^2}'), 'incorrect');
  assert.equal(checkAnswer('\\frac{1}{\\coth x}', '\\coth^{-1}x'), 'incorrect');
  const plus = { form: 'plus-constant' };
  assert.equal(checkAnswer('-\\operatorname{csch}x+C', '-\\operatorname{csch}(x)+C', plus), 'correct');
  assert.equal(checkAnswer('\\frac{1}{a}\\coth^{-1}(\\frac{x}{a})+C', '\\frac{1}{a}\\tanh^{-1}(\\frac{x}{a})+C', plus), 'incorrect');
  assert.equal(checkAnswer('\\frac{1}{a}\\coth^{-1}(\\frac{x}{a})+C', '\\frac{1}{a}\\tanh^{-1}(\\frac{x}{a})+C',
    { ...plus, accept: '\\frac{1}{a}\\coth^{-1}(\\frac{x}{a})+C' }), 'correct');
});

// …and a general antiderivative compared below zero as well: the offset
// there may differ from the positive side's, but must be one number.
test('plus-constant reads the difference below zero as one number too', () => {
  const plus = { form: 'plus-constant' };
  assert.equal(checkAnswer('\\frac{1}{3}\\sec^{-1}(\\frac{|x|}{3})+C', '\\frac{1}{3}\\sec^{-1}(\\frac{x}{3})+C', plus), 'incorrect');
  assert.equal(checkAnswer('\\frac{1}{3}\\sec^{-1}(\\frac{x}{3})+C', '\\frac{1}{3}\\sec^{-1}(\\frac{|x|}{3})+C', plus), 'incorrect');
  assert.equal(checkAnswer('\\frac{1}{3}\\sec^{-1}(\\frac{|x|}{3})+C', '\\frac{1}{3}\\sec^{-1}(\\frac{|x|}{3})+C', plus), 'correct');
  // a different constant on each side of a pole is still one antiderivative
  assert.equal(checkAnswer('-\\tan^{-1}(\\frac{1}{x})+C', '\\tan^{-1}x+C', plus), 'correct');
  assert.equal(checkAnswer('\\ln|2x|+C', '\\ln|x|+C', plus), 'correct');
});

// …and an exact list member against a rounded key is told to round.
test('an exact member of a list against a rounded decimal key is form', () => {
  const unordered = { form: 'decimal', mode: 'unordered' };
  assert.equal(checkAnswer('-\\sqrt3,\\sqrt3', '-1.7321,1.7321', unordered), 'form');
  assert.equal(checkAnswer('\\sqrt3,-\\sqrt3', '-1.7321,1.7321', unordered), 'form');
  assert.equal(checkAnswer('-1.7321,\\sqrt3', '-1.7321,1.7321', unordered), 'form');
  assert.equal(checkAnswer('-\\sqrt2,\\sqrt3', '-1.7321,1.7321', unordered), 'incorrect');
  assert.equal(checkAnswer('-1.7321,1.7321', '-1.7321,1.7321', unordered), 'correct');
  assert.equal(checkAnswer('-\\sqrt3,\\sqrt3', '-1.7321,1.7321', { form: 'decimal' }), 'form');
  assert.equal(checkAnswer('\\sqrt3,-\\sqrt3', '-1.7321,1.7321', { form: 'decimal' }), 'incorrect');
  assert.equal(describeFormFeedback('-\\sqrt3,\\sqrt3', 'decimal', '-1.7321,1.7321'), EXACT_VALUE_FEEDBACK);
});

// A plus-constant key in θ has a variable (Calculus Volume 1 §5.5, December 20, 2026).
test('a plus-constant key written in a Greek letter is a key', () => {
  const plus = { form: 'plus-constant' };
  for (const [key, bare, wrong] of [
    ['\\sin\\theta-\\frac{\\sin^3\\theta}{3}+C', '\\sin\\theta-\\frac{\\sin^3\\theta}{3}', '\\sin\\theta-\\frac{\\sin^3\\theta}{2}+C'],
    ['\\frac{1}{33}(1-\\cos^3\\theta)^{11}+C', '\\frac{1}{33}(1-\\cos^3\\theta)^{11}', '\\frac{1}{3}(1-\\cos^3\\theta)^{11}+C'],
  ]) {
    assert.equal(constantKeyProblem(key, 'plus-constant'), null, key);
    assert.equal(checkAnswer(key, key, plus), 'correct', key);
    assert.equal(checkAnswer(bare, key, plus), 'form', bare);
    assert.equal(checkAnswer(wrong, key, plus), 'incorrect', wrong);
  }
  assert.equal(constantKeyProblem('\\sin θ+C', 'plus-constant'), null);
  assert.match(constantKeyProblem('\\pi+C', 'plus-constant'), /has no variable/);
  assert.match(constantKeyProblem('π+C', 'plus-constant'), /has no variable/);
});

// Nested absolute-value bars as MathLive types them (Calculus Volume 1 §5.6, December 20, 2026).
test('nested \\left|…\\right| bars are read', () => {
  const plus = { form: 'plus-constant' };
  assert.equal(checkAnswer('\\ln\\left|\\ln\\left|\\ln x\\right|\\right|+C', '\\ln(\\ln(\\ln x))+C', plus), 'correct');
  assert.equal(checkAnswer('\\ln\\left|\\ln x\\right|+C', '\\ln(\\ln x)+C', plus), 'correct');
  assert.equal(checkAnswer('\\left|\\left|x\\right|-1\\right|', '||x|-1|'), 'correct');
  assert.equal(checkAnswer('\\left|\\left|x\\right|-1\\right|', '|x|-1'), 'incorrect');
  assert.equal(checkAnswer('\\ln\\left|\\ln x+C', '\\ln(\\ln x)+C', plus), 'invalid');
  assert.equal(checkAnswer('|x|-1|', '||x|-1|'), 'invalid');
});

// An integral left standing is `form` before anything evaluates it: the
// engine's isEqual on `6\int_s^{2s}2x\,dx` against `18s^2` ran ~90 s
// (Calculus Volume 1 §5.3, December 20, 2026).
test('a typed integral against a key with none is form at once', () => {
  for (const [typed, key, form] of [
    ['6\\int_s^{2s}2x\\,dx', '18s^2', 'single-term'],
    ['\\int_s^{2s}12x\\,dx', '18s^2', 'single-term'],
    ['6\\left(\\int_{s}^{2s}2x\\,dx\\right)', '18s^2', 'single-term'],
    ['\\int 2x\\,dx', 'x^2+C', 'plus-constant'],
  ]) {
    const started = Date.now();
    assert.equal(checkAnswer(typed, key, { form }), 'form', typed);
    assert(Date.now() - started < 2000, `${typed} took ${Date.now() - started} ms`);
    assert.equal(describeFormFeedback(typed, form, key), 'That still asks for the integral — carry out the integration and enter the result.');
  }
  // the numeric case keeps its verdict and its sentence
  assert.equal(checkAnswer('\\int_0^2x\\,dx', '2'), 'form');
  assert.match(describeFormFeedback('\\int_0^2x\\,dx', '', '2'), /the answer is a number/);
  // a key that holds the integral is graded as before
  assert.equal(checkAnswer('\\int_0^2x\\,dx', '\\int_0^2x\\,dx'), 'correct');
});

// A fill-in's `accept` keys grade as the key does (Calculus Volume 1 §5.7,
// December 20, 2026): the book's |x| rule keyed, the answer key's barless
// writing accepted.
test('an accept member is graded as the key is', () => {
  const key = '\\frac{1}{3}\\sec^{-1}(\\frac{|x|}{3})+C';
  const options = { form: 'plus-constant', accept: '\\frac{1}{3}\\sec^{-1}(\\frac{x}{3})+C' };
  for (const typed of ['\\frac13\\sec^{-1}(\\frac{|x|}{3})+C', '\\frac13\\sec^{-1}(\\frac{x}{3})+C', '-\\frac13\\csc^{-1}(\\frac{x}{3})+C',
    '-\\frac13\\csc^{-1}(\\frac{|x|}{3})+C', '\\frac13\\cos^{-1}(\\frac{3}{|x|})+C']) {
    assert.equal(checkAnswer(typed, key, options), 'correct', typed);
  }
  assert.equal(checkAnswer('\\frac13\\sec^{-1}(\\frac{x}{3})', key, options), 'form');
  assert.equal(checkAnswer('\\frac13\\sec^{-1}(3x)+C', key, options), 'incorrect');
  // without the accept the barless writing is wrong for x < -3
  assert.equal(checkAnswer('\\frac13\\sec^{-1}(\\frac{x}{3})+C', key, { form: 'plus-constant' }), 'incorrect');
  // the inverse cosecant differs from the barless key by π/6 on both sides
  assert.equal(checkAnswer('-\\frac13\\csc^{-1}(\\frac{x}{3})+C', '\\frac{1}{3}\\sec^{-1}(\\frac{x}{3})+C', { form: 'plus-constant' }), 'correct');
  assert.deepEqual(acceptedKeys(' a ;; b;;'), ['a', 'b']);
  assert.equal(constantKeyProblem(options.accept, 'plus-constant'), null);
});

// A power of a logarithm in the textbook's notation, `\ln^5(2)` for (ln 2)⁵,
// read `invalid` where `\sin^2x` was read (Calculus Volume 1 chapter 6
// preparation, December 20, 2026).
test('a logarithm raised to a whole power is the power of the logarithm', () => {
  const rows = [
    ['\\frac{\\pi}{20}(75-4\\ln^5(2))', '\\frac{\\pi}{20}(75-4(\\ln2)^5)', 'exact', 'correct'],
    ['\\ln^2(x)+C', '(\\ln x)^2+C', 'plus-constant', 'correct'],
    ['\\sin^2(x)+C', '\\sin^2x+C', 'plus-constant', 'correct'],
    ['\\ln^5(2)', '(\\ln2)^5', 'exact', 'correct'],
    ['\\ln^5 2', '(\\ln2)^5', 'exact', 'correct'],
    ['\\ln^{5}\\left(2\\right)', '(\\ln2)^5', 'exact', 'correct'],
    ['\\ln^4(2)', '(\\ln2)^5', 'exact', 'incorrect'],
    ['\\ln^2x+C', '(\\ln x)^2+C', 'plus-constant', 'correct'],
    ['2\\ln x+C', '\\ln^2x+C', 'plus-constant', 'incorrect'],
    ['(\\ln x)^2+C', '\\ln^2(x)+C', 'plus-constant', 'correct'],
    ['\\ln^2\\left|x\\right|+C', '(\\ln|x|)^2+C', 'plus-constant', 'correct'],
    ['\\ln^2|x|+C', '(\\ln|x|)^2+C', 'plus-constant', 'correct'],
    ['\\log^2x', '(\\log x)^2', undefined, 'correct'],
    ['\\log_3^2 x', '(\\log_3 x)^2', undefined, 'correct'],
    ['\\ln^2x\\sin x', '\\sin x(\\ln x)^2', undefined, 'correct'],
    // unchanged: `\ln(x)^2` was already (ln x)², and `\ln^{-1}` stays unread
    ['\\ln(x)^2', '(\\ln x)^2', undefined, 'correct'],
    ['\\ln(x)^2', '\\ln(x^2)', undefined, 'incorrect'],
    ['\\ln(x)^2+C', '2\\ln x+C', 'plus-constant', 'incorrect'],
    ['\\ln^{-1}(x)', '\\frac{1}{\\ln x}', undefined, 'invalid'],
  ];
  for (const [response, key, form, expected] of rows) {
    assert.equal(checkAnswer(response, key, form ? { form } : {}), expected, `${response} vs ${key}`);
  }
  assert.equal(checkAnswer('(\\ln2)^5', '\\ln 32', { form: 'exact', accept: '\\ln^5 2' }), 'correct');
  assert.equal(preprocess('\\ln^5(2)'), '\\left(\\ln(2)\\right)^{5}');
  assert.equal(preprocess('\\ln^{-1}(x)'), '\\ln^{-1}(x)');
});

test('an unbraced fraction over e followed by a signed numeral is the fraction', () => {
  // The scientific-notation guard braced the `e` of `\frac1e-2` into
  // `\frac1{e}-2`, which the engine refuses: every row below graded `invalid`
  // (Calculus Volume 1 chapter 6, December 20, 2026).
  const rows = [
    ['\\frac1e-2', '\\frac{1}{e}-2', 'correct'],
    ['\\frac1e+2', '\\frac{1}{e}+2', 'correct'],
    ['\\frac1e-1', '\\frac{1}{e}-1', 'correct'],
    ['e+\\frac1e-2', 'e+\\frac{1}{e}-2', 'correct'],
    ['2(e+\\frac1e-2)', '\\frac{2(e-1)^2}{e}', 'correct'],
    ['\\tfrac1e-2', '\\frac{1}{e}-2', 'correct'],
    ['\\dfrac1e-2', '\\frac{1}{e}-2', 'correct'],
    ['\\frac 1e-2', '\\frac{1}{e}-2', 'correct'],
    ['\\frac1e-3', '\\frac{1}{e}-2', 'incorrect'],
    // unchanged
    ['\\frac1x-2', '\\frac{1}{x}-2', 'correct'],
    ['\\frac12e-2', '\\frac{1}{2}e-2', 'correct'],
    ['\\frac1e^2', '\\frac{1}{e^2}', 'correct'],
    ['\\frac1x^2', '\\frac{1}{x^2}', 'correct'],
    // a numeral, `e`, a signed numeral outside a fraction is still the
    // coefficient times e (the guard), and a decimal mantissa or an unsigned
    // exponent is still a number
    ['1e-2', 'e-2', 'correct'],
    ['1e-2', '0.01', 'incorrect'],
    ['3e+2', '2+3e', 'correct'],
    ['3.2e5', '320000', 'form'],
    ['1.5e-3', '0.0015', 'form'],
  ];
  for (const [response, key, expected] of rows) {
    assert.equal(checkAnswer(response, key, { form: 'exact' }), expected, `${response} vs ${key}`);
  }
  assert.equal(preprocess('\\frac1e-2'), '\\frac1e-2');
  assert.equal(preprocess('1e-2'), '1{e}-2');
});

test('the hyperbolic functions are read by name, and the inverse hyperbolic cotangent evaluates', () => {
  // Calculus Volume 1 §6.9 (December 21, 2026): `\operatorname{csch}` and
  // `\operatorname{coth}` boxed as variables, and `\coth^{-1}` never evaluated.
  const R = String.raw;
  const derivative = R`-2(\sinh x)^{-3}\cosh x`;
  const cube = R`\frac{3(\coth^{-1}x)^2}{1-x^2}`;
  const rows = [
    [R`-2\coth x\operatorname{csch}^2x`, derivative, undefined, 'correct'],
    [R`-2\operatorname{coth}(x)\operatorname{csch}^2(x)`, derivative, undefined, 'correct'],
    [R`-2\coth x\text{csch}^2x`, derivative, undefined, 'correct'],
    [R`2\coth x\operatorname{csch}^2x`, derivative, undefined, 'incorrect'],
    [R`-2\cot x\operatorname{csch}^2x`, derivative, undefined, 'incorrect'],
    [R`-\operatorname{sech}x\tanh x`, R`-\frac{\sinh x}{\cosh^2x}`, undefined, 'correct'],
    [R`-\operatorname{sech}x\tanh x`, R`-\sec x\tan x`, undefined, 'incorrect'],
    [R`\operatorname{csch}x`, R`\operatorname{csch}(3x)`, undefined, 'incorrect'],
    [cube, cube, undefined, 'correct'],
    [R`\frac{3(\operatorname{coth}^{-1}x)^2}{1-x^2}`, cube, undefined, 'correct'],
    [R`-\frac{3(\coth^{-1}(x))^2}{x^2-1}`, cube, undefined, 'correct'],
    [R`\frac{3(\operatorname{arcoth}x)^2}{1-x^2}`, cube, undefined, 'correct'],
    [R`\frac{3(\tanh^{-1}(\frac1x))^2}{1-x^2}`, cube, undefined, 'correct'],
    [R`\frac{3(\tanh^{-1}x)^2}{1-x^2}`, cube, undefined, 'incorrect'],
    [R`3(\coth^{-1}x)^2`, cube, undefined, 'incorrect'],
    [R`(\coth^{-1}x)^3`, cube, undefined, 'incorrect'],
    [R`\coth^{-1}x+C`, R`\frac12\ln\frac{x+1}{x-1}+C`, 'plus-constant', 'correct'],
    [R`-\operatorname{csch}^{-1}x+C`, R`-\sinh^{-1}(\frac1x)+C`, 'plus-constant', 'correct'],
  ];
  for (const [response, key, form, expected] of rows) {
    assert.equal(checkAnswer(response, key, form ? { form } : {}), expected, `${response} vs ${key}`);
  }
});

test('a hyperbolic identity grades the same on every call', () => {
  // `isEqual` samples at random and refused these one call in seven to thirty
  // (Calculus Volume 1 §6.9, December 21, 2026).
  const R = String.raw;
  const rows = [
    [R`\cosh x-\sinh x`, 'e^{-x}', undefined, 'correct'],
    [R`\cosh x-\sinh x`, 'e^{-x}', 'exponential-model', 'form'],
    [R`\cosh x+\sinh x`, 'e^{x}', 'exponential-model', 'form'],
    [R`\frac{e^x-e^{-x}}{2}`, R`\sinh x`, undefined, 'correct'],
    [R`2\sinh(2x)`, R`4\cosh(x)\sinh(x)`, undefined, 'correct'],
    [R`1-\tanh^2x`, R`\operatorname{sech}^2x`, undefined, 'correct'],
    [R`\cosh x-\sinh x`, 'e^{x}', undefined, 'incorrect'],
    [R`\sinh x`, R`\cosh x`, undefined, 'incorrect'],
    [R`\sinh(cx)`, R`\frac1c\cosh(cx)`, undefined, 'incorrect'],
    // as the answer field serializes a typed csch or sech
    [R`-2\operatorname{\mathrm{csch}}\left(x\right)^2\coth\left(x\right)`, R`-2(\sinh x)^{-3}\cosh x`, undefined, 'correct'],
    [R`-\tanh\left(x\right)\operatorname{\mathrm{sech}}\left(x\right)`, R`-\tanh(x)\operatorname{sech}(x)`, undefined, 'correct'],
    // both sides of zero are read, and large coefficients
    [R`4\cosh(x)|\sinh(x)|`, R`4\cosh(x)\sinh(x)`, undefined, 'incorrect'],
    [R`3|\sinh(3x+1)|`, R`3\sinh(3x+1)`, undefined, 'incorrect'],
    [R`\tanh|x|`, R`\tanh x`, undefined, 'incorrect'],
    [R`\cosh|x|`, R`\cosh x`, undefined, 'correct'],
    [R`\sinh(18x)`, R`\cosh(18x)`, undefined, 'incorrect'],
    [R`2\operatorname{sech}^2(20x)`, R`\operatorname{sech}^2(20x)`, undefined, 'incorrect'],
    [R`\frac{e^{100x}+e^{-100x}}{2}`, R`\cosh(100x)`, undefined, 'correct'],
    [R`\frac{\cosh(100x)}{100}`, R`\frac{e^{100x}+e^{-100x}}{200}`, undefined, 'correct'],
    [R`-\frac{2\cosh x}{\sinh^3x}`, R`-2(\sinh x)^{-3}\cosh x`, undefined, 'correct'],
    [R`\frac{1}{1-\tanh^2(3x)}`, R`\cosh^2(3x)`, undefined, 'correct'],
    [R`\sinh(\cosh^{-1}x)`, R`\sqrt{x^2-1}`, undefined, 'correct'],
    [R`\frac{e^{cx}+e^{-cx}}{2c}`, R`\frac1c\cosh(cx)`, undefined, 'correct'],
  ];
  for (const [response, key, form, expected] of rows) {
    const verdicts = new Set(Array.from({ length: 60 }, () => checkAnswer(response, key, form ? { form } : {})));
    assert.deepEqual([...verdicts], [expected], `${response} vs ${key}`);
  }
});

test('a hyperbolic answer that parts from its key past a kink is refused', () => {
  // The branch's own points lie in [−0.61, 2.47]: bars or a root that turn
  // outside it agreed at every one, and graded `correct` (December 21, 2026).
  const R = String.raw;
  const rows = [
    [R`|x-3|\sinh x`, R`(3-x)\sinh x`, 'incorrect'],
    [R`|x+1|\sinh x`, R`(x+1)\sinh x`, 'incorrect'],
    [R`|x+2|\cosh(2x)`, R`(x+2)\cosh(2x)`, 'incorrect'],
    [R`\sqrt{(x-3)^2}\cosh x`, R`(3-x)\cosh x`, 'incorrect'],
    [R`\tanh|x-4|`, R`\tanh(4-x)`, 'incorrect'],
    // the same function written with bars or a root stays right
    [R`|x-3|\sinh x`, R`|3-x|\sinh x`, 'correct'],
    [R`\sqrt{(x-3)^2}\cosh x`, R`|x-3|\cosh x`, 'correct'],
    [R`\frac{\tanh x}{\sqrt{1+\operatorname{sech}^2x}}`, R`\frac{\sinh(x)}{\sqrt{\cosh^{2}(x)+1}}`, 'correct'],
    [R`\frac{x}{\sqrt{x^{2}+1}\cosh^{2}(\sqrt{x^{2}+1})}`, R`\frac{x\operatorname{sech}^{2}(\sqrt{x^{2}+1})}{\sqrt{x^{2}+1}}`, 'correct'],
    [R`\sqrt{x^2-1}`, R`\sinh(\cosh^{-1}x)`, 'correct'],
    [R`\sqrt{\cosh^2x-1}`, R`|\sinh x|`, 'correct'],
    [R`\sqrt{\cosh^2x-1}`, R`\sinh x`, 'incorrect'],
    // a radical or a negative power beside a hyperbolic function is read below zero too
    [R`4\cosh(x)\sqrt{\cosh^2x-1}`, R`4\cosh(x)\sinh(x)`, 'incorrect'],
    [R`\frac{\sqrt{\cosh^2x-1}}{\sqrt{\cosh^2x+1}}`, R`\frac{\sinh(x)}{\sqrt{\cosh^{2}(x)+1}}`, 'incorrect'],
    [R`-2|\sinh x|^{-3}\cosh x`, R`-2(\sinh x)^{-3}\cosh x`, 'incorrect'],
    [R`\frac{-2\cosh x}{\sinh^3x}`, R`-2(\sinh x)^{-3}\cosh x`, 'correct'],
    [R`-2\coth x\operatorname{csch}^2x`, R`-2(\sinh x)^{-3}\cosh x`, 'correct'],
    [R`\frac{\sinh x}{\sqrt{\sinh^2x+2}}`, R`\frac{\sinh(x)}{\sqrt{\cosh^{2}(x)+1}}`, 'correct'],
    // no hyperbolic function: the radicals chapters' nonnegative convention stands
    [R`\sqrt{x^2}`, 'x', 'correct'],
    // the engine's far values: a zero where the value is 5.4e-8, an infinite cosh
    [R`\sqrt{\frac{4\cosh^2x}{\sinh^6x}}`, R`|\frac{2\cosh x}{\sinh^{3}x}|`, 'correct'],
    [R`\sqrt{\cosh^2(100x)}`, R`\frac{e^{100x}+e^{-100x}}{2}`, 'correct'],
  ];
  for (const [response, key, expected] of rows) {
    const verdicts = new Set(Array.from({ length: 20 }, () => checkAnswer(response, key)));
    assert.deepEqual([...verdicts], [expected], `${response} vs ${key}`);
  }
});

test('an equation with a bar on one side only is read below zero and past its kink', () => {
  // proportionalSides() sampled positive points alone (Calculus Volume 2,
  // Knowledge Check for chapters 5–7, December 22, 2026).
  const R = String.raw;
  const ellipse = R`\frac{x^2}{16}+(y-1)^2=1`;
  const rows = [
    [R`\frac{x^2}{16}+(\left|y\right|-1)^2=1`, ellipse, 'incorrect'],
    [R`\frac{x\left|x\right|}{16}+(y-1)^2=1`, ellipse, 'incorrect'],
    [R`\frac{x^2}{16}+(y-1)^2=1+\left|y\right|-y`, ellipse, 'incorrect'],
    [R`\frac{x^2}{16}+(y-1)^2=1+\left|x-9\right|-(9-x)`, ellipse, 'incorrect'],
    [R`\frac{x^2}{16}+(y-1)^2=1+\left|x-60\right|-(60-x)`, ellipse, 'incorrect'],
    [R`x^2+16(y-1)^2=16`, ellipse, 'correct'],
    [R`\frac{\left|x\right|^2}{16}+(y-1)^2=1`, ellipse, 'correct'],
    [R`\frac{x^2}{16}+\left|y-1\right|^2=1`, ellipse, 'correct'],
    [R`y=\left|x\right|+1`, R`y=x+1`, 'incorrect'],
    // the square-root sections' nonnegative convention, the default
    [R`y=\left|x\right|`, R`y=\sqrt{x^2}`, 'correct'],
  ];
  for (const [response, key, expected] of rows) {
    const verdicts = new Set(Array.from({ length: 20 }, () => checkAnswer(response, key)));
    assert.deepEqual([...verdicts], [expected], `${response} vs ${key}`);
  }
  assert.equal(checkAnswer(R`y=\left|x\right|`, R`y=\sqrt{x^2}`, { variables: 'real' }), 'correct');
  assert.equal(checkAnswer(R`y^2=\left|x\right|`, R`y^2=x`, { variables: 'real' }), 'incorrect');
});

test('a bar written on one side only is read past its kink and below zero', () => {
  // Three agreeing positive points once decided these (Calculus Volume 1
  // Knowledge Check preparation, December 21, 2026).
  const R = String.raw;
  const trig = R`x\sec^2(x)+2x\cos(x)+\tan(x)-x^2\sin(x)`;
  const rows = [
    [R`\left|x\right|\sec^2(x)+2x\cos(x)+\tan(x)-x^2\sin(x)`, trig, 'incorrect'],
    [R`${trig}+\left|x-7\right|-(7-x)`, trig, 'incorrect'],
    [R`2x\cos x-x^2\sin x+\tan x+\frac{x}{\cos^2x}`, trig, 'correct'],
    [R`\frac{1}{2\sqrt{x+4}}+\left|x-9\right|-(9-x)`, R`\frac{1}{2\sqrt{x+4}}`, 'incorrect'],
    [R`\frac{1}{2\sqrt{x+4}}+\left|x-60\right|-(60-x)`, R`\frac{1}{2\sqrt{x+4}}`, 'incorrect'],
    [R`\frac{\sqrt{x+4}}{2x+8}`, R`\frac{1}{2\sqrt{x+4}}`, 'correct'],
    [R`\left|x\right|\csc x`, R`x\csc x`, 'incorrect'],
    [R`\cot\left|x\right|`, R`\cot x`, 'incorrect'],
    [R`\sec\left|x\right|`, R`\sec x`, 'correct'],
    // the square-root sections' nonnegative convention holds where a radical
    // over a variable is written — the default, and the algebra books' rule;
    // a calculus page turns it off (`variables: 'real'`, tested below)
    [R`\left|x\right|`, R`\sqrt{x^2}`, 'correct'],
    [R`\frac{1}{2\sqrt{\left|x\right|+4}}`, R`\frac{1}{2\sqrt{x+4}}`, 'correct'],
    // beside a trigonometric or inverse trigonometric function it does not
    [R`\frac{\left|x\right|}{4\sqrt{1-x^2}}+\frac{\arcsin x}{4}`, R`\frac{1}{4}\left(\frac{x}{\sqrt{1-x^2}}+\sin^{-1}(x)\right)`, 'incorrect'],
    [R`\frac{x}{4\sqrt{1-x^2}}+\frac{\arcsin x}{4}`, R`\frac{1}{4}\left(\frac{x}{\sqrt{1-x^2}}+\sin^{-1}(x)\right)`, 'correct'],
    [R`\frac{\sin\left|t\right|}{\sqrt{1+t^2}}`, R`\frac{\sin t}{\sqrt{1+t^2}}`, 'incorrect'],
    [R`\frac{\cos\left|t\right|}{\sqrt{1+t^2}}`, R`\frac{\cos t}{\sqrt{1+t^2}}`, 'correct'],
    // a logarithm's bar is read on the union of the two domains, as before
    [R`\ln\left|x\right|`, R`\ln x`, 'incorrect'],
  ];
  for (const [response, key, expected] of rows) {
    const verdicts = new Set(Array.from({ length: 20 }, () => checkAnswer(response, key)));
    assert.deepEqual([...verdicts], [expected], `${response} vs ${key}`);
  }
  const constants = [
    [R`-\frac{1}{2(x+4)^2}+\left|x-9\right|-(9-x)+C`, R`-\frac{1}{2(x+4)^2}+C`, 'incorrect'],
    [R`\frac{2x^{3/2}}{3}+\frac{1}{x}+\left|x-9\right|-(9-x)+C`, R`\frac{2x^{3/2}}{3}+\frac{1}{x}+C`, 'incorrect'],
    [R`-\frac12(x+4)^{-2}+C`, R`-\frac{1}{2(x+4)^2}+C`, 'correct'],
    [R`\ln\left|x\right|+C`, R`\ln\left|x\right|+C`, 'correct'],
    [R`\ln\left|2x\right|+C`, R`\ln\left|x\right|+C`, 'correct'],
  ];
  for (const [response, key, expected] of constants) {
    const verdicts = new Set(Array.from({ length: 10 }, () => checkAnswer(response, key, { form: 'plus-constant' })));
    assert.deepEqual([...verdicts], [expected], `${response} vs ${key}`);
  }
});

test("a book whose variables run over every real reads a radical below zero as well (variables: 'real')", () => {
  const R = String.raw;
  // [response, key, the algebra books' verdict, the calculus verdict]
  const rows = [
    // the limit that stood on a calculus key: |x| for x in a purely algebraic pair with a radical
    [R`\frac{1}{2\sqrt{\left|x\right|+4}}`, R`\frac{1}{2\sqrt{x+4}}`, 'correct', 'incorrect'],
    [R`\frac{4\left|x\right|-12}{\sqrt{4x^2-24x+3}}`, R`\frac{4x-12}{\sqrt{4x^2-24x+3}}`, 'correct', 'incorrect'],
    [R`(2\left|t\right|+1)^{-1/2}`, R`(2t+1)^{-1/2}`, 'correct', 'incorrect'],
    [R`4\left|x\right|\sqrt{1-x^2}`, R`4x\sqrt{1-x^2}`, 'correct', 'incorrect'],
    // with no bar at all: the square root of a square is the absolute value
    [R`x`, R`\sqrt{x^2}`, 'correct', 'incorrect'],
    [R`\left|x\right|`, R`\sqrt{x^2}`, 'correct', 'correct'],
    [R`x\sqrt{x^2+1}`, R`\sqrt{x^4+x^2}`, 'correct', 'incorrect'],
    [R`\left|x\right|\sqrt{x^2+1}`, R`\sqrt{x^4+x^2}`, 'correct', 'correct'],
    // the right rewritings of a radical key stay right
    [R`\frac{\sqrt{x+4}}{2(x+4)}`, R`\frac{1}{2\sqrt{x+4}}`, 'correct', 'correct'],
    [R`\frac12(x+4)^{-\frac12}`, R`\frac{1}{2\sqrt{x+4}}`, 'correct', 'correct'],
    [R`4x^3\sqrt{x}`, R`\sqrt{16x^7}`, 'correct', 'correct'],
    [R`x^{\frac23}`, R`\sqrt[3]{x^2}`, 'correct', 'correct'],
    [R`\frac{1}{3x^{\frac23}}`, R`\frac{1}{3\sqrt[3]{x^2}}`, 'correct', 'correct'],
    [R`\frac{\sqrt{x}}{x}`, R`\frac{1}{\sqrt{x}}`, 'correct', 'correct'],
    // bars that the radicand already makes redundant
    [R`\frac{\sqrt{x}}{\left|x\right|}`, R`\frac{1}{\sqrt{x}}`, 'correct', 'correct'],
    // a point where either side takes a square root of a negative is outside
    // the common domain, whatever real number the engine's product comes to
    [R`\sqrt{x}\sqrt{x+1}`, R`\sqrt{x^2+x}`, 'correct', 'correct'],
    [R`\sqrt{x}\sqrt{y}`, R`\sqrt{xy}`, 'correct', 'correct'],
  ];
  for (const [response, key, algebra, calculus] of rows) {
    assert.equal(checkAnswer(response, key), algebra, `${response} vs ${key}, the default`);
    assert.equal(checkAnswer(response, key, { variables: 'real' }), calculus, `${response} vs ${key}, variables: real`);
    assert.equal(checkAnswer(response, key), algebra, `${response} vs ${key}: the rule ends with its call`);
  }
});

test("variables: 'real' reaches an accepted key and a list member, and never outlives a call that throws", () => {
  const R = String.raw;
  const real = { variables: 'real' };
  // the accepted key is graded by the same rule as the key
  assert.equal(checkAnswer(R`\sqrt{\left|x\right|+4}`, R`(x+4)^{\frac12}`, { accept: R`\sqrt{x+4}` }), 'correct');
  assert.equal(checkAnswer(R`\sqrt{\left|x\right|+4}`, R`(x+4)^{\frac12}`, { accept: R`\sqrt{x+4}`, ...real }), 'incorrect');
  assert.equal(checkAnswer(R`\sqrt{x+4}`, R`(x+4)^{\frac12}`, { accept: R`\sqrt{x+4}`, ...real }), 'correct');
  // each member of a list
  assert.equal(checkAnswer(R`\sqrt{x+4},x`, R`x,\sqrt{x+4}`, { mode: 'unordered', ...real }), 'correct');
  assert.equal(checkAnswer(R`\sqrt{\left|x\right|+4},x`, R`x,\sqrt{x+4}`, { mode: 'unordered', ...real }), 'incorrect');
  assert.equal(checkAnswer(R`\sqrt{\left|x\right|+4},x`, R`x,\sqrt{x+4}`, { mode: 'unordered' }), 'correct');
  // a response that does not parse, then the default again
  assert.equal(checkAnswer(R`\frac{`, R`\sqrt{x^2}`, real), 'invalid');
  assert.equal(checkAnswer(R`x`, R`\sqrt{x^2}`), 'correct');
});

test('a factor the engine rounds away far from zero never refuses a right rewriting', () => {
  // `-2(\\sinh x)^{-3}\\cosh x` is 0 in the engine at x = ±9.41 and ∓5.4e-8 in
  // fact, so under `variables: 'real'` every right answer to Calculus Volume 1
  // §6.9's derivative of 1/(sinh x)^2 graded `incorrect` (December 21, 2026).
  const R = String.raw;
  const sinhKey = R`-2(\sinh x)^{-3}\cosh x`;
  const rows = [
    [R`-2\operatorname{\mathrm{csch}}\left(x\right)^2\coth\left(x\right)`, sinhKey, 'correct'],
    [R`-\frac{2\cosh x}{\sinh^3x}`, sinhKey, 'correct'],
    [R`2\operatorname{csch}^2x\coth x`, sinhKey, 'incorrect'],
    [R`-2\operatorname{csch}^2x`, sinhKey, 'incorrect'],
    [R`-2\operatorname{csch}^2x\left|\coth x\right|`, sinhKey, 'incorrect'],
    [R`-3\operatorname{sech}^3x\tanh x`, R`-3(\cosh x)^{-4}\sinh x`, 'correct'],
    [R`3\operatorname{sech}^3x\tanh x`, R`-3(\cosh x)^{-4}\sinh x`, 'incorrect'],
    [R`\frac{2e^{-x}}{(1+e^{-x})^3}`, R`2e^{-x}(1+e^{-x})^{-3}`, 'correct'],
    [R`\frac{-2e^{x}}{(1+e^{x})^3}`, R`-2e^{x}(1+e^{x})^{-3}`, 'correct'],
    [R`\frac{-2e^{x}}{(1+e^{x})^2}`, R`-2e^{x}(1+e^{x})^{-3}`, 'incorrect'],
    [R`2\csc^3x+2\csc x\cot^2x`, R`2\csc x(\csc^{2}x+\cot^{2}x)`, 'correct'],
    [R`2\csc^3x+2\csc x\cot x`, R`2\csc x(\csc^{2}x+\cot^{2}x)`, 'incorrect'],
    // a coefficient rounded in its seventh digit is no agreement at any point
    [R`0.3333333\sqrt{x}`, R`\frac{\sqrt{x}}{3}`, 'incorrect'],
  ];
  for (const [response, key, expected] of rows) {
    for (const options of [{}, { variables: 'real' }]) {
      assert.equal(checkAnswer(response, key, options), expected, `${response} vs ${key} ${JSON.stringify(options)}`);
    }
  }
});

/* ---------------------------------------------------------------------------
 * General solutions: `answerForm="general-solution"` (Calculus Volume 2
 * chapter 4, December 21, 2026). The key holds its one arbitrary constant C
 * anywhere, and the response is compared as a one-parameter family.
 * ------------------------------------------------------------------------ */
import {
  solutionKeyProblem, SOLUTION_MISSING_FEEDBACK, SOLUTION_OTHER_FEEDBACK, SOLUTION_SEVERAL_FEEDBACK, SOLUTION_PART_FEEDBACK,
  UNEVALUATED_INTEGRAL_FEEDBACK as SOLUTION_INTEGRAL_FEEDBACK,
} from './check-answer.mjs';

// [key, an honest rewriting, a near miss] — the chapter's keys.
const SOLUTION_KEYS = [
  [R`Ce^{3x}-\frac{2}{3}`, R`\frac{3Ce^{3x}-2}{3}`, R`Ce^{2x}-\frac{2}{3}`],
  [R`Cx`, R`\frac{x}{C}`, R`Cx^{2}`],
  [R`2+Ce^{x^{2}+3x}`, R`2+Ce^{x(x+3)}`, R`2+Ce^{x^{2}+2x}`],
  [R`\frac{1}{C-x^{2}}`, R`-\frac{1}{x^{2}+C}`, R`\frac{1}{C-x}`],
  [R`-\frac{2}{C+\ln x}`, R`\frac{2}{C-\ln x}`, R`-\frac{1}{C+\ln x}`],
  [R`Cxe^{-1/x}`, R`\frac{Cx}{e^{1/x}}`, R`Cxe^{1/x}`],
  [R`Ce^{x}(x+1)+1`, R`1+C(x+1)e^{x}`, R`Ce^{x}(x-1)+1`],
  [R`\sin(\ln t+C)`, R`\sin(\ln(Ct))`, R`\sin(\ln t)+C`],
  [R`\frac{1}{\sqrt{2}\sqrt{C-e^{x}}}`, R`\frac{1}{\sqrt{C-2e^{x}}}`, R`\frac{1}{\sqrt{2}\sqrt{C+e^{x}}}`],
  [R`Ce^{-x}x^{x}`, R`C\left(\frac{x}{e}\right)^{x}`, R`Ce^{x}x^{x}`],
  [R`\frac{x^{3}+x^{2}+C}{x-2}`, R`\frac{x^{2}(x+1)-C}{x-2}`, R`\frac{x^{3}+x^{2}+C}{x+2}`],
  [R`C\tan(\frac{x}{2})-2x+4\tan(\frac{x}{2})\ln(\sin(\frac{x}{2}))`, R`\tan(\frac{x}{2})(C+4\ln(\sin(\frac{x}{2})))-2x`,
    R`C\tan(\frac{x}{2})-2x+4\tan(\frac{x}{2})\ln(\cos(\frac{x}{2}))`],
  [R`C(x+2)^{2}+\frac{1}{2}`, R`\frac{2C(x+2)^{2}+1}{2}`, R`C(x+2)^{2}-\frac{1}{2}`],
  [R`Ce^{\sinh^{-1}x}-2`, R`C(x+\sqrt{x^{2}+1})-2`, R`Ce^{\sinh x}-2`],
  [R`Ce^{x}-a(x+1)`, R`Ce^{x}-ax-a`, R`Ce^{x}-a(x-1)`],
  [R`\ln(C-\cos x)`, R`\ln(2C-\cos x)`, R`\ln(C+\sin x)`],
  [R`e^{e^{C+x}}`, R`e^{e^{C}e^{x}}`, R`e^{e^{C-x}}`],
];

test('a general solution key grades its own writing, an honest rewriting, and a near miss, under both books\' rules', async (t) => {
  for (const variables of [undefined, 'real']) {
    for (const [key, rewriting, miss] of SOLUTION_KEYS) {
      await t.test(`${key} (${variables ?? 'default'})`, () => {
        const options = { form: 'general-solution', ...(variables ? { variables } : {}) };
        assert.equal(solutionKeyProblem(key, 'general-solution', { variables }), null, 'is a general-solution key');
        assert.equal(checkAnswer(key, key, options), 'correct', 'itself');
        assert.equal(checkAnswer(rewriting, key, options), 'correct', rewriting);
        assert.equal(checkAnswer(miss, key, options), 'incorrect', miss);
      });
    }
  }
});

const SOLUTION_CASES = [
  [R`Ce^{3x}-\frac{2}{3}`, [
    // a label is dropped; the constant is C or c, wherever it is written
    [R`y=Ce^{3x}-\frac23`, 'correct'], [R`y(x)=Ce^{3x}-\frac23`, 'correct'], [R`P(t)=Ce^{3x}-\frac23`, 'correct'], [R`ce^{3x}-\frac23`, 'correct'],
    // the same family, its constant renamed
    [R`(3Ce^{3x}-2)/3`, 'correct'], [R`2Ce^{3x}-\frac23`, 'correct'], [R`e^{3x}C-\frac{2}{3}`, 'correct'], [R`-Ce^{3x}-\frac23`, 'correct'],
    [R`C^{3}e^{3x}-\frac23`, 'correct'], [R`\frac{Ce^{3x}}{3}-\frac23`, 'correct'],
    // no constant; another writing of it
    [R`-\frac23`, 'form'], [R`e^{3x}-\frac23`, 'form'], [R`Ke^{3x}-\frac23`, 'form'], [R`C_1e^{3x}-\frac23`, 'form'],
    [R`C_1e^{3x}-C_2`, 'form'], [R`Ce^{3x}-\frac23+K`, 'form'], [R`\int 3y+2\,dx`, 'form'],
    // a proper part of the family
    [R`e^{3x+C}-\frac23`, 'form'], [R`C^{2}e^{3x}-\frac23`, 'form'], [R`-C^{2}e^{3x}-\frac23`, 'form'],
    // another family; a constant that cancels; another variable
    [R`Ce^{2x}-\frac23`, 'incorrect'], [R`Ce^{3x}+\frac23`, 'incorrect'], [R`C+e^{3x}-\frac23`, 'incorrect'], [R`\frac{Ce^{3x}}{C}-\frac23`, 'incorrect'],
    [R`Ke^{2x}-\frac23`, 'incorrect'], [R`Ce^{3t}-\frac23`, 'incorrect'], [R`Ce^{3x}-0.667`, 'incorrect'], [R`y^2=Ce^{3x}`, 'incorrect'], [R`x^2+C`, 'incorrect'],
    ['', 'empty'],
  ]],
  [R`Ce^{x}`, [[R`e^{x+C}`, 'form'], [R`Ce^{x}/C`, 'incorrect'], [R`\frac{C}{e^{-x}}`, 'correct'], [R`e^{x}`, 'form'], [R`Ce^{-x}`, 'incorrect']]],
  // an added constant is a special case
  [R`x^{2}+C`, [[R`x^2+C`, 'correct'], [R`x^2+5+C`, 'correct'], [R`C-x^2`, 'incorrect'], [R`x^2`, 'form'], [R`x^2+C^2`, 'form'], [R`Cx^2`, 'incorrect']]],
  [R`\frac{1}{C-x^{2}}`, [[R`-\frac{1}{x^2+C}`, 'correct'], [R`\frac{1}{C-x^2}`, 'correct'], [R`\frac{2}{C-2x^2}`, 'correct'],
    [R`\frac{1}{(C-x)(C+x)}`, 'form'], [R`\frac{1}{C+x^2}`, 'incorrect'], [R`\frac{C}{1-Cx^{2}}`, 'correct'], [R`\frac{1}{x^2}`, 'form'], [R`\frac{C}{1-x^2}`, 'incorrect']]],
  [R`\sin(\ln t+C)`, [[R`\sin(\ln(Ct))`, 'correct'], [R`\cos(\ln t+C)`, 'correct'], [R`-\sin(\ln t+C)`, 'correct'], [R`\sin(C+\ln|t|)`, 'correct'],
    [R`\sin(\ln t)`, 'form'], [R`C\sin(\ln t)`, 'incorrect'], [R`\sin(C\ln t)`, 'incorrect']]],
  // real where the key is: a bar the key does not write passes, and one that adds functions does not
  [R`-\frac{2}{C+\ln x}`, [[R`-\frac{2}{C+\ln|x|}`, 'correct'], [R`-\frac{2}{\ln(Cx)}`, 'correct'], [R`-\frac{2}{C^{2}+\ln x}`, 'form'], [R`-\frac{2}{C+\ln(-x)}`, 'incorrect']]],
  [R`\ln(C-\cos x)`, [[R`\ln|C-\cos x|`, 'incorrect'], [R`\ln(C)-\cos x`, 'incorrect'], [R`\ln(e^{C}-\cos x)`, 'form']]],
  // a second letter is the problem's parameter, not a constant — and the constant may take it in
  [R`Ce^{x}-a(x+1)`, [[R`-a(x+1)+Ce^{x}`, 'correct'], [R`Cae^{x}-a(x+1)`, 'correct'], [R`Ce^{x+a}-a(x+1)`, 'correct'], [R`Ce^{x}-a(x+1)+a`, 'incorrect'],
    [R`Ce^{x}-a^{2}(x+1)`, 'incorrect'], [R`C-a(x+1)`, 'incorrect'], [R`ae^{x}-a(x+1)`, 'form'], [R`Ce^{x}-C(x+1)`, 'incorrect']]],
  [R`P(t)=\frac{K}{1+Ce^{-rt}}`, [[R`\frac{Ke^{rt}}{e^{rt}+C}`, 'correct'], [R`P=\frac{K}{1+Ce^{-r(t-1)}}`, 'correct'], [R`\frac{K}{1+e^{C-rt}}`, 'form'],
    [R`\frac{K}{1+Ce^{rt}}`, 'incorrect'], [R`\frac{C}{1+Ke^{-rt}}`, 'incorrect']]],
  // a pole of the response in its constant beside the root; a tangent family; a decimal for the key's fraction
  [R`\tan(x+C)`, [[R`-\cot(x+C)`, 'correct'], [R`\frac{\tan x+C}{1-C\tan x}`, 'correct'], [R`\tan(x)+C`, 'incorrect']]],
  [R`\sqrt{x^{2}+C}`, [[R`\sqrt{x^2-C}`, 'correct'], [R`\sqrt{x^2+C^2}`, 'form'], [R`-\sqrt{x^2+C}`, 'incorrect'], [R`(x^2+C)^{1/2}`, 'correct']]],
  [R`C(x+2)^{2}+\frac{1}{2}`, [[R`K(x+2)^{2}+\frac12`, 'form'], [R`C(x^2+4x+4)+0.5`, 'correct'], [R`C(x+2)+\frac12`, 'incorrect']]],
  // the key's own family and no more: the response that also gives y = 1 and the functions below it is another family
  [R`e^{e^{C+x}}`, [[R`e^{Ce^{x}}`, 'incorrect'], [R`e^{e^{x+C}}`, 'correct']]],
];

test('a general solution is graded as a one-parameter family', async (t) => {
  for (const [key, cases] of SOLUTION_CASES) {
    assert.equal(solutionKeyProblem(key, 'general-solution'), null, `${key} is a general-solution key`);
    for (const [typed, expected] of cases) {
      await t.test(`${typed}  vs  ${key}`, () => assert.equal(checkAnswer(typed, key, { form: 'general-solution' }), expected));
    }
  }
});

test('a general solution\'s form sentences name what the writing lacks', () => {
  const key = R`Ce^{3x}-\frac{2}{3}`;
  const sentence = (typed) => describeFormFeedback(typed, 'general-solution', key);
  assert.equal(sentence(R`e^{3x}-\frac23`), SOLUTION_MISSING_FEEDBACK);
  assert.equal(sentence(R`Ke^{3x}-\frac23`), SOLUTION_OTHER_FEEDBACK);
  assert.equal(sentence(R`C_1e^{3x}-\frac23`), SOLUTION_OTHER_FEEDBACK);
  assert.equal(sentence(R`C_1e^{3x}+C_2`), SOLUTION_SEVERAL_FEEDBACK);
  assert.equal(sentence(R`e^{3x+C}-\frac23`), SOLUTION_PART_FEEDBACK);
  assert.equal(sentence(R`\int 3y+2\,dx`), SOLUTION_INTEGRAL_FEEDBACK);
  assert.match(SOLUTION_MISSING_FEEDBACK, /one arbitrary constant, C —/);
  assert.match(SOLUTION_PART_FEEDBACK, /only some of the solutions/);
  assert.match(describeAnswerForm('general-solution'), /arbitrary constant C\.$/);
  assert(ANSWER_FORM_TOKENS.includes('general-solution'));
});

test('a general-solution key that is not one is named', () => {
  const problem = (key, spec = 'general-solution', options) => solutionKeyProblem(key, spec, options);
  assert.equal(problem(R`Ce^{3x}-\frac{2}{3}`), null);
  assert.equal(problem(R`y=Ce^{3x}-\frac{2}{3}`), null);
  assert.equal(problem(R`C\theta`), null);
  assert.equal(problem(R`Ce^{x}`, 'polynomial'), null);
  assert.match(problem(R`Ce^{x}`, 'general-solution exact'), /declared alone.*`exact` beside it/);
  assert.match(problem(R`Ce^{x}`, 'general-solution', { mode: 'unordered' }), /unordered/);
  assert.match(problem(R`e^{x}`), /holds no `C`/);
  // Two numbered constants of one letter are a two-constant key (December 23, 2026); one numbered C, or three, is not.
  assert.equal(problem(R`C_1e^{x}+C_2`), null);
  assert.match(problem(R`C_1e^{x}-\frac{2}{3}`), /more than one constant/);
  assert.match(problem(R`C_1e^{x}+C_2+C_3x`), /more than one constant/);
  assert.match(problem(R`Ce^{x}+c`), /more than one constant/);
  assert.match(problem(R`Ce^{x},Cx`), /is a list/);
  assert.match(problem(R`y^2=Cx`), /is an equation/);
  assert.match(problem(R`C+5`), /no variable/);
  assert.match(problem(R`Ce^{x}/C`), /does not change with its C/);
  assert.match(problem(R`C\int x\,dx`), /integral/);
  assert.match(problem(R`C\Gamma(x)`), /does not compute/);
  assert.match(problem(R`\sqrt{-C^{2}-x^{2}}`), /too few sample points/);
  // plus-constant still refuses a C that is not an added term, and reads its own keys as before.
  assert.match(constantKeyProblem(R`Ce^{3x}-\frac{2}{3}`, 'plus-constant'), /no `\+C` term/);
  assert.equal(solutionKeyProblem(R`-\cos x+C`, 'plus-constant'), null);
  assert.equal(constantKeyProblem(R`Ce^{x}`, 'general-solution'), null);
});

test('a general solution is graded the same on every run, and leaves no symbol declared', () => {
  checkAnswer('1', '1');
  const declared = () => [...gradingEngine.context.lexicalScope.bindings.keys()].sort().join(' ');
  const before = declared();
  for (const [key, rewriting, miss] of SOLUTION_KEYS) {
    for (const [typed, expected] of [[key, 'correct'], [rewriting, 'correct'], [miss, 'incorrect']]) {
      const verdicts = new Set(Array.from({ length: 3 }, () => checkAnswer(typed, key, { form: 'general-solution' })));
      assert.deepEqual([...verdicts], [expected], `${typed} vs ${key}`);
      assert.equal(declared(), before, `${typed} against ${key} leaves the engine as it found it`);
    }
  }
  // Without the token the key is read as any expression, as before.
  assert.equal(checkAnswer(R`-\frac{1}{x^2+C}`, R`\frac{1}{C-x^{2}}`), 'incorrect');
  assert.equal(checkAnswer(R`\frac{1}{C-x^2}`, R`\frac{1}{C-x^{2}}`), 'correct');
});

// Findings from Calculus Volume 2 chapter 4's authors (December 21, 2026).
test('a general solution reads C before a bracket as a product, key and response', async (t) => {
  const rows = [
    [R`C(x^2+4x+4)+\frac12`, R`C(x+2)^{2}+\frac{1}{2}`, 'correct'], [R`Cx^2+4Cx+4C+\frac12`, R`C(x+2)^{2}+\frac{1}{2}`, 'correct'],
    [R`C\left(x+2\right)^{2}+\frac{1}{2}`, R`C(x+2)^{2}+\frac{1}{2}`, 'correct'], [R`C(x+2)+\frac12`, R`C(x+2)^{2}+\frac{1}{2}`, 'incorrect'],
    [R`C(x+1)^{3}-x^{2}-2x-1`, R`C(x+1)^{3}-x^{2}-2x-1`, 'correct'], [R`C(x+1)^3-(x+1)^2`, R`C(x+1)^{3}-x^{2}-2x-1`, 'correct'],
    [R`(x+1)^2(C(x+1)-1)`, R`C(x+1)^{3}-x^{2}-2x-1`, 'correct'], [R`C(x+1)^{3}-x^{2}-2x+1`, R`C(x+1)^{3}-x^{2}-2x-1`, 'incorrect'],
    [R`C(x+1)e^{x}+1`, R`Ce^{x}(x+1)+1`, 'correct'], [R`Ce^{x}(x+1)+1`, R`Ce^{x}(x+1)+1`, 'correct'],
    [R`\tan(\frac{x}{2})(C+4\ln(\sin(\frac{x}{2})))-2x`, R`C\tan(\frac{x}{2})-2x+4\tan(\frac{x}{2})\ln(\sin(\frac{x}{2}))`, 'correct'],
    // the accept of `Ce^{\sinh^{-1}x}-2`, as a response and as a key
    [R`C(x+\sqrt{x^{2}+1})-2`, R`Ce^{\sinh^{-1}x}-2`, 'correct'], [R`Ce^{\sinh^{-1}x}-2`, R`C(x+\sqrt{x^{2}+1})-2`, 'correct'],
    [R`C(x+\sqrt{x^{2}+1})-2`, R`C(x+\sqrt{x^{2}+1})-2`, 'correct'], [R`C(x-\sqrt{x^{2}+1})-2`, R`C(x+\sqrt{x^{2}+1})-2`, 'incorrect'],
    // bars against a barless key pass; a barless response against a key with bars is not real where the key is
    [R`-\frac{2}{C+\ln|x|}`, R`-\frac{2}{C+\ln x}`, 'correct'], [R`-\frac{2}{C+\ln x}`, R`-\frac{2}{C+\ln|x|}`, 'incorrect'],
    [R`C\tan(\frac{x}{2})-2x+4\tan(\frac{x}{2})\ln|\sin(\frac{x}{2})|`, R`C\tan(\frac{x}{2})-2x+4\tan(\frac{x}{2})\ln(\sin(\frac{x}{2}))`, 'correct'],
    [R`C\tan\left(\frac{x}{2}\right)-2x+4\tan\left(\frac{x}{2}\right)\ln\left|\sin\left(\frac{x}{2}\right)\right|`, R`C\tan(\frac{x}{2})-2x+4\tan(\frac{x}{2})\ln(\sin(\frac{x}{2}))`, 'correct'],
    [R`C\tan(\frac{x}{2})-2x+4\tan(\frac{x}{2})\ln(\sin(\frac{x}{2}))`, R`C\tan(\frac{x}{2})-2x+4\tan(\frac{x}{2})\ln|\sin(\frac{x}{2})|`, 'incorrect'],
  ];
  for (const variables of [undefined, 'real']) {
    for (const [typed, key, expected] of rows) {
      await t.test(`${typed}  vs  ${key} (${variables ?? 'default'})`, () => {
        assert.equal(solutionKeyProblem(key, 'general-solution', { variables }), null);
        assert.equal(checkAnswer(typed, key, { form: 'general-solution', ...(variables ? { variables } : {}) }), expected);
      });
    }
  }
  assert.equal(checkAnswer(R`Ce^{\sinh^{-1}x}-2`, R`\frac{C}{x}`, { form: 'general-solution', accept: R`C(x+\sqrt{x^{2}+1})-2` }), 'correct');
});

test('a capital letter that is a variable multiplies the bracket after it', async (t) => {
  const logistic = (l) => [
    [`0.04${l}(1-\\frac{${l}}{750})`, `0.04${l}\\cdot(1-\\frac{${l}}{750})`, 'correct'],
    [`0.04${l}\\left(1-\\frac{${l}}{750}\\right)`, `0.04${l}\\cdot(1-\\frac{${l}}{750})`, 'correct'],
    [`0.04${l}(1-\\frac{${l}}{750})`, `0.04${l}(1-\\frac{${l}}{750})`, 'correct'],
    [`0.04${l}-\\frac{0.04${l}^2}{750}`, `0.04${l}(1-\\frac{${l}}{750})`, 'correct'],
    // the key's variable, though the response writes it only before its bracket
    [`0.04${l}(1-\\frac{1}{750})`, `0.04${l}\\cdot\\frac{749}{750}`, 'correct'],
    [`0.04${l}(1+\\frac{${l}}{750})`, `0.04${l}\\cdot(1-\\frac{${l}}{750})`, 'incorrect'],
  ];
  const rows = [...'PQTKLAR'].flatMap(logistic).concat([
    [R`cL(1-e^{-rt/L})+Ie^{-rt/L}`, R`cL+(I-cL)e^{-rt/L}`, 'correct'], [R`cL+(I-cL)e^{-rt/L}`, R`cL+(I-cL)e^{-rt/L}`, 'correct'],
    [R`cL(1-e^{-rt/L})+Ie^{rt/L}`, R`cL+(I-cL)e^{-rt/L}`, 'incorrect'], [R`cL+(I-cL)e^{-rt/L}`, R`cL(1-e^{-rt/L})+Ie^{-rt/L}`, 'correct'],
    // a label, a letter that is only ever applied (before a sum it is a variable, as Physics 1 §9.6 ruled), a primed application, a lowercase letter
    [R`P(t)=P_0e^{kt}`, R`P_0e^{kt}`, 'correct'], [R`F(x)=x^2+C`, R`x^2+C`, 'correct'], [R`A(t)=500e^{0.05t}`, R`500e^{0.05t}`, 'correct'],
    [R`P(1+r)^{t}`, R`P(1+r)^{t}`, 'correct'], [R`P\cdot(1+r)^{t}`, R`P(1+r)^{t}`, 'correct'], [R`R(x)-C(x)`, R`R(x)-C(x)`, 'correct'],
    [R`F'(x)G(x)+F(x)G'(x)`, R`F'(x)G(x)+F(x)G'(x)`, 'correct'], [R`0.04y(1-\frac{y}{750})`, R`0.04y\cdot(1-\frac{y}{750})`, 'correct'],
    // N is the engine's own function: its readings are untouched
    [R`0.04N(1-\frac{N}{750})`, R`0.04N\cdot(1-\frac{N}{750})`, 'incorrect'],
  ]);
  const warn = console.warn;
  console.warn = () => {};
  try {
    for (const [typed, key, expected] of rows) {
      await t.test(`${typed}  vs  ${key}`, () => assert.equal(checkAnswer(typed, key), expected));
    }
  } finally {
    console.warn = warn;
  }
  // The key's letters are held for one grading only.
  assert.equal(checkAnswer(R`0.04P(1-\frac{1}{750})`, R`0.04P\cdot\frac{749}{750}`), 'correct');
  assert.equal(checkAnswer(R`P(1+r)^{t}`, R`P(1+r)^{t}`), 'correct');
});

test('a key real only on a short interval is not read where its radicand underflows to negative zero', async (t) => {
  const rows = [
    [R`(2-e^{x^2})^{-1/2}`, R`\frac{1}{\sqrt{2-e^{x^{2}}}}`, 'correct'], [R`\frac{\sqrt{2-e^{x^2}}}{2-e^{x^2}}`, R`\frac{1}{\sqrt{2-e^{x^{2}}}}`, 'correct'],
    [R`\frac{1}{\sqrt{2-e^{x^2}}}`, R`\frac{1}{\sqrt{2-e^{x^{2}}}}`, 'correct'], [R`\frac{1}{\sqrt{2-e^{x^{2}}}}`, R`(2-e^{x^2})^{-1/2}`, 'correct'],
    [R`(2-e^{x^2})^{1/2}`, R`\frac{1}{\sqrt{2-e^{x^{2}}}}`, 'incorrect'], [R`(3-e^{x^2})^{-1/2}`, R`\frac{1}{\sqrt{2-e^{x^{2}}}}`, 'incorrect'],
    [R`\frac{1}{\sqrt{2-e^{x}}}`, R`\frac{1}{\sqrt{2-e^{x^{2}}}}`, 'incorrect'], [R`-(2-e^{x^2})^{-1/2}`, R`\frac{1}{\sqrt{2-e^{x^{2}}}}`, 'incorrect'],
    // the shapes that passed already
    [R`(2-e^{x})^{-1/2}`, R`\frac{1}{\sqrt{2-e^{x}}}`, 'correct'], [R`(4-x)^{-1/2}`, R`\frac{1}{\sqrt{4-x}}`, 'correct'], [R`-(1-x^2)^{-1/2}`, R`\frac{-1}{\sqrt{1-x^2}}`, 'correct'],
  ];
  for (const variables of [undefined, 'real']) {
    for (const [typed, key, expected] of rows) {
      await t.test(`${typed}  vs  ${key} (${variables ?? 'default'})`, () => assert.equal(checkAnswer(typed, key, variables ? { variables } : {}), expected));
    }
  }
});

// Calculus Volume 2 §4.5 checker (December 21, 2026): the page's own label, a Greek letter applied to a variable.
test('a Greek letter applied to a variable is a label where a Latin one is', async (t) => {
  const rows = [
    [R`\mu(x)=e^{e^{x}}`, R`e^{e^{x}}`, 'correct'], [R`\mu(x)=\operatorname{sech}x`, R`\operatorname{sech}x`, 'correct'],
    [R`\mu (x) = \frac{1}{\cosh x}`, R`\operatorname{sech}x`, 'correct'], [R`\mu\left(x\right)=e^{e^{x}}`, R`e^{e^{x}}`, 'correct'],
    [R`\Phi(x)=e^{e^{x}}`, R`e^{e^{x}}`, 'correct'], [R`\mu(x)=e^{x}`, R`e^{e^{x}}`, 'incorrect'], [R`\mu(x)=\cosh x`, R`\operatorname{sech}x`, 'incorrect'],
    [R`\mu(x)=x^2+C`, R`x^2+C`, 'correct', 'plus-constant'], [R`\mu(x)=x^2`, R`x^2+C`, 'form', 'plus-constant'],
    [R`\mu(x)=Ce^{3x}`, R`Ce^{3x}`, 'correct', 'general-solution'], [R`\mu(x)=Ce^{2x}`, R`Ce^{3x}`, 'incorrect', 'general-solution'],
    // as before: the Latin labels, a Greek letter alone before `=`, and a key that carries the label itself
    [R`\mu=e^{e^{x}}`, R`e^{e^{x}}`, 'correct'], [R`p(x)=e^{e^{x}}`, R`e^{e^{x}}`, 'correct'], [R`\mu(x)=e^{e^{x}}`, R`\mu(x)=e^{e^{x}}`, 'correct'],
    [R`e^{e^{x}}`, R`\mu(x)=e^{e^{x}}`, 'correct'], [R`\theta=\frac{\pi}{4}`, R`\frac{\pi}{4}`, 'correct'], [R`\theta=\frac{\pi}{4}`, R`\theta=\frac{\pi}{4}`, 'correct'],
    [R`\alpha=0.0405`, R`0.0405`, 'correct'], [R`r=0.0405`, R`0.0405`, 'correct'],
    // a product, never a label: no `=`, π, a letter the key or the rest of the writing holds, an argument that is no variable
    [R`\pi(x+1)`, R`\pi x+\pi`, 'correct'], [R`\pi(x)`, R`\pi x`, 'correct'], [R`\pi(x)=3`, R`x=\frac{3}{\pi}`, 'correct'], [R`\theta(t)`, R`\theta t`, 'correct'],
    [R`\alpha(t+1)`, R`\alpha t+\alpha`, 'correct'], [R`\lambda(x+1)=2`, R`x=\frac{2}{\lambda}-1`, 'correct'], [R`\lambda(x)=2`, R`x=\frac{2}{\lambda}`, 'correct'],
    [R`\alpha(t)=2\alpha`, R`t=2`, 'incorrect'], [R`\alpha(t)=2t`, R`\alpha t`, 'incorrect'],
  ];
  for (const variables of [undefined, 'real']) {
    for (const [typed, key, expected, form] of rows) {
      await t.test(`${typed}  vs  ${key} (${variables ?? 'default'})`, () => assert.equal(checkAnswer(typed, key, { ...(form ? { form } : {}), ...(variables ? { variables } : {}) }), expected));
    }
  }
});

// Calculus Volume 2 §4.3 checker (December 21, 2026): the engine drops a bar group written `\left|…\right|` after a capital letter.
test('a capital letter before the keyboard\'s bars multiplies them', async (t) => {
  const solution = { form: 'general-solution' };
  const accepted = { ...solution, accept: R`C|x|e^{-\frac{1}{x}}` };
  const rows = [
    [R`C\left|x\right|e^{-\frac{1}{x}}`, R`Cxe^{-1/x}`, accepted, 'correct'], [R`C|x|e^{-\frac{1}{x}}`, R`Cxe^{-1/x}`, accepted, 'correct'],
    [R`\left|x\right|e^{-\frac{1}{x}}`, R`Cxe^{-1/x}`, accepted, 'form'], [R`C\left|x\right|e^{\frac{1}{x}}`, R`Cxe^{-1/x}`, accepted, 'incorrect'],
    [R`C\left|x\right|e^{-\frac{1}{x}}`, R`Cxe^{-1/x}`, solution, 'incorrect'],
    [R`C\left|x+1\right|e^{x}+1`, R`C|x+1|e^{x}+1`, solution, 'correct'], [R`C\left|x+1\right|e^{x}+1`, R`C\left|x+1\right|e^{x}+1`, solution, 'correct'],
    [R`C\left|x+1\right|e^{-x}+1`, R`C|x+1|e^{x}+1`, solution, 'incorrect'], [R`K\left|x+1\right|e^{x}+1`, R`C|x+1|e^{x}+1`, solution, 'form'],
    // with no form: a key variable before the bars
    [R`C\left|x\right|`, R`C|x|`, {}, 'correct'], [R`A\left|x\right|`, R`A|x|`, {}, 'correct'], [R`K\left|x\right|+C`, R`K|x|+C`, {}, 'correct'],
    [R`C\left|x\right|`, R`C\left|x\right|`, {}, 'correct'], [R`C\left|x\right|`, R`Cx`, {}, 'incorrect'], [R`C\left|x\right|`, R`C`, {}, 'incorrect'],
    // as before: a lowercase letter, a numeral, a function's bars
    [R`a\left|x\right|`, R`a|x|`, {}, 'correct'], [R`2\left|x\right|`, R`2|x|`, {}, 'correct'], [R`x\left|x\right|`, R`x|x|`, {}, 'correct'],
    [R`\ln\left|x\right|+C`, R`\ln|x|+C`, { form: 'plus-constant' }, 'correct'], [R`x\ln\left|x\right|-x+C`, R`x\ln|x|-x+C`, { form: 'plus-constant' }, 'correct'],
  ];
  for (const [typed, key, options, expected] of rows) {
    await t.test(`${typed}  vs  ${key} [${options.form ?? ''}]`, () => assert.equal(checkAnswer(typed, key, options), expected));
  }
  assert.equal(describeFormFeedback(R`\left|x\right|e^{-\frac{1}{x}}`, 'general-solution', R`Cxe^{-1/x}`), SOLUTION_MISSING_FEEDBACK);
});

// Calculus Volume 2 §7.3 (December 22, 2026): a secant, cosecant, cotangent, or tangent in an equation is a division by the cosine or sine.
test('an equation written with a reciprocal trigonometric function is the equation cleared of it', async (t) => {
  const rows = [
    [R`r^2=16\sec(2\theta)`, R`r^2\cos(2\theta)=16`, 'correct'],
    [R`r^2\cos(2\theta)=16`, R`r^2=16\sec(2\theta)`, 'correct'],
    [R`r^2=16\csc(2\theta)`, R`r^2\cos(2\theta)=16`, 'incorrect'],
    [R`r^2=8\sec(2\theta)`, R`r^2\cos(2\theta)=16`, 'incorrect'],
    [R`r\cos\theta=8`, R`r=8\sec\theta`, 'correct'],
    [R`r=8\sec\theta`, R`r\cos\theta=8`, 'correct'],
    [R`r\sin\theta=8`, R`r=8\sec\theta`, 'incorrect'],
    [R`r=8\csc\theta`, R`r=8\sec\theta`, 'incorrect'],
    [R`r\sin^2\theta=\cos\theta`, R`r=\cot\theta\csc\theta`, 'correct'],
    [R`r=\frac{\cos\theta}{\sin^2\theta}`, R`r=\cot\theta\csc\theta`, 'correct'],
    [R`r=\cot\theta\csc\theta`, R`r=\frac{\cos\theta}{\sin^2\theta}`, 'correct'],
    [R`r=\cot\theta\sec\theta`, R`r=\cot\theta\csc\theta`, 'incorrect'],
    [R`r=4\cot\theta\csc\theta`, R`r\sin^2\theta=4\cos\theta`, 'correct'],
    [R`r=\sec^2\theta`, R`r\cos^2\theta=1`, 'correct'],
    [R`r=\sec^2\theta`, R`r\cos\theta=1`, 'incorrect'],
    [R`r=\sec\theta\tan\theta`, R`r\cos^2\theta=\sin\theta`, 'correct'],
    [R`y=x\tan\theta`, R`y\cos\theta=x\sin\theta`, 'correct'],
    [R`r=\csc\theta`, R`r\sin\theta=1`, 'correct'],
    [R`r=\csc\theta`, R`r=\sec\theta`, 'incorrect'],
    [R`r=2\csc\theta`, R`r\sin\theta=1`, 'incorrect'],
    [R`r=\tan\theta`, R`r=\tan\theta`, 'correct'],
    [R`r=\sin\theta`, R`r=\tan\theta`, 'incorrect'],
    [R`r^2=\sec\theta\csc\theta`, R`r^2\sin\theta\cos\theta=1`, 'correct'],
    [R`r^2=2\csc(2\theta)`, R`r^2\sin\theta\cos\theta=1`, 'correct'],
  ];
  for (const variables of [undefined, 'real']) {
    for (const [typed, key, expected] of rows) {
      await t.test(`${typed}  vs  ${key} (${variables ?? 'default'})`, () => assert.equal(checkAnswer(typed, key, variables ? { variables } : {}), expected));
    }
  }
});

/* ---------------------------------------------------------------------------
 * Vectors (Calculus Volume 3, December 22, 2026). A vector is one bracketed
 * list or a combination of i, j, k, graded per component; `component-form`
 * and `unit-vector-form` hold a response to one writing. Each row is graded
 * under both variable conventions.
 * ------------------------------------------------------------------------ */
test('vectors', async (t) => {
  const V = String.raw;
  const TANGENT = V`\langle\frac{2t}{\sqrt{4t^2+5}},\frac{2}{\sqrt{4t^2+5}},\frac{1}{\sqrt{4t^2+5}}\rangle`;
  const TRIG = V`\langle -\frac{4}{\sqrt5}\sin t,-\frac{4}{\sqrt5}\cos t,-\frac{2}{\sqrt5}\rangle`;
  const rows = [
    // every spelling of the brackets, as a response and as a key
    [V`\langle 3,-4\rangle`, V`\langle 3,-4\rangle`, '', 'correct'],
    [V`\left\langle 3,-4\right\rangle`, V`\langle 3,-4\rangle`, '', 'correct'],
    [V`\left<3,-4\right>`, V`\langle 3,-4\rangle`, '', 'correct'],
    ['<3,-4>', V`\langle 3,-4\rangle`, '', 'correct'], // what MathLive emits for the typed keys
    [V`\lt3,-4\gt`, V`\langle 3,-4\rangle`, '', 'correct'],
    ['\u27E83,-4\u27E9', V`\langle 3,-4\rangle`, '', 'correct'],
    ['\u30083,-4\u3009', V`\langle 3,-4\rangle`, '', 'correct'],
    [V`\langle 3,-4\rangle`, '<3,-4>', '', 'correct'],
    [V`\langle 3,-4\rangle`, V`\left\langle 3,-4\right\rangle`, '', 'correct'],
    ['<3,-4,2>', V`\langle 3,-4,2\rangle`, '', 'correct'],
    // a wrong component, a swapped pair, a wrong dimension
    [V`\langle 3,4\rangle`, V`\langle 3,-4\rangle`, '', 'incorrect'],
    [V`\langle -4,3\rangle`, V`\langle 3,-4\rangle`, '', 'incorrect'],
    [V`\langle 3,-4,0\rangle`, V`\langle 3,-4\rangle`, '', 'incorrect'],
    [V`\langle 3,-4\rangle`, V`\langle 3,-4,2\rangle`, '', 'incorrect'],
    [V`\langle 3,-4\rangle`, V`\langle 3,-4,0\rangle`, '', 'incorrect'],
    // the same vector with i, j, k — every spelling, any order, a missing one zero
    ['3i-4j+2k', V`\langle 3,-4,2\rangle`, '', 'correct'],
    [V`3\mathbf{i}-4\mathbf{j}+2\mathbf{k}`, V`\langle 3,-4,2\rangle`, '', 'correct'],
    [V`3\hat{\imath}-4\hat{\jmath}+2\hat{k}`, V`\langle 3,-4,2\rangle`, '', 'correct'],
    [V`3\hat{i}-4\hat{j}+2\hat{k}`, V`\langle 3,-4,2\rangle`, '', 'correct'],
    [V`3\vec{i}-4\vec{j}+2\vec{k}`, V`\langle 3,-4,2\rangle`, '', 'correct'],
    [V`3\hat{\mathbf{i}}-4\hat{\mathbf{j}}+2\hat{\mathbf{k}}`, V`\langle 3,-4,2\rangle`, '', 'correct'],
    ['2k-4j+3i', V`\langle 3,-4,2\rangle`, '', 'correct'],
    ['3i+2k', V`\langle 3,0,2\rangle`, '', 'correct'],
    ['3i-4j', V`\langle 3,-4,0\rangle`, '', 'correct'],
    ['i-j', V`\langle 1,-1\rangle`, '', 'correct'],
    ['-j', V`\langle 0,-1\rangle`, '', 'correct'],
    [V`\frac{3i-4j}{5}`, V`\langle\frac35,-\frac45\rangle`, '', 'correct'],
    [V`\frac{i+j}{\sqrt2}`, V`\langle\frac{\sqrt2}{2},\frac{\sqrt2}{2}\rangle`, '', 'correct'],
    ['3i+4j', V`\langle 3,-4\rangle`, '', 'incorrect'],
    ['3i-4j+2k', V`\langle 3,-4\rangle`, '', 'incorrect'],
    ['3i-4j+0k', V`\langle 3,-4\rangle`, '', 'incorrect'], // the dimension is part of the answer
    ['3i^2-4j', V`\langle 3,-4\rangle`, '', 'incorrect'],
    ['3i-4j+7', V`\langle 3,-4\rangle`, '', 'incorrect'],
    ['3ij', V`\langle 3,-4\rangle`, '', 'incorrect'],
    // a nonzero number where a vector is asked: `form` (December 23, 2026; it was `incorrect`)
    ['5', V`\langle 3,-4\rangle`, '', 'form'],
    ['[3,-4]', V`\langle 3,-4\rangle`, '', 'incorrect'],
    ['', V`\langle 3,-4\rangle`, '', 'empty'],
    [V`\langle 3,\rangle`, V`\langle 3,-4\rangle`, '', 'invalid'],
    [V`\langle 3,\placeholder{}\rangle`, V`\langle 3,-4\rangle`, '', 'invalid'],
    // a point is not a vector, either way
    ['(3,-4)', V`\langle 3,-4\rangle`, '', 'form'],
    [V`\left(3,-4\right)`, V`\langle 3,-4\rangle`, '', 'form'],
    ['(3,4)', V`\langle 3,-4\rangle`, '', 'incorrect'],
    ['(3,-4,2)', V`\langle 3,-4\rangle`, '', 'incorrect'],
    [V`\langle 3,-4\rangle`, '(3,-4)', '', 'form'],
    ['<3,-4>', '(3,-4)', '', 'form'],
    [V`\langle 3,4\rangle`, '(3,-4)', '', 'incorrect'],
    [V`\langle 3,-4,1\rangle`, '(3,-4)', '', 'incorrect'],
    ['(3,-4)', '(3,-4)', '', 'correct'],
    // component-form: the response is the bracketed list, whichever way the key is written
    [V`\langle 3,-4,2\rangle`, V`\langle 3,-4,2\rangle`, 'component-form', 'correct'],
    [V`\langle 3,-4,2\rangle`, '3i-4j+2k', 'component-form', 'correct'],
    ['3i-4j+2k', V`\langle 3,-4,2\rangle`, 'component-form', 'form'],
    ['3i-4j+2k', '3i-4j+2k', 'component-form', 'form'],
    ['3i+4j+2k', V`\langle 3,-4,2\rangle`, 'component-form', 'incorrect'],
    ['(3,-4,2)', V`\langle 3,-4,2\rangle`, 'component-form', 'form'],
    // unit-vector-form: the response is the combination of i, j, k
    ['3i-4j+2k', '3i-4j+2k', 'unit-vector-form', 'correct'],
    ['3i-4j+2k', V`\langle 3,-4,2\rangle`, 'unit-vector-form', 'correct'],
    ['2k+3i-4j', '3i-4j+2k', 'unit-vector-form', 'correct'],
    [V`\langle 3,-4,2\rangle`, '3i-4j+2k', 'unit-vector-form', 'form'],
    [V`\langle 3,-4,2\rangle`, V`\langle 3,-4,2\rangle`, 'unit-vector-form', 'form'],
    [V`\langle 3,4,2\rangle`, '3i-4j+2k', 'unit-vector-form', 'incorrect'],
    [V`\langle 3,-4\rangle`, '3i-4j', 'unit-vector-form', 'form'],
    [V`\langle 3,-4,0\rangle`, '3i-4j', 'unit-vector-form', 'incorrect'],
    ['3i+2k', '3i+2k', 'unit-vector-form', 'correct'],
    [V`\langle 3,0,2\rangle`, '3i+2k', 'component-form', 'correct'],
    // … and the i, j, k key keeps the readings it had under its other tokens
    [V`\frac{3i-4j}{5}`, V`\frac35i-\frac45j`, 'unit-vector-form expanded no-like-terms', 'correct'],
    ['0.6i-0.8j', V`\frac35i-\frac45j`, 'unit-vector-form expanded no-like-terms', 'correct'],
    [V`-\frac45j+\frac35i`, V`\frac35i-\frac45j`, 'unit-vector-form expanded no-like-terms', 'correct'],
    ['8i-6j-2i+j', '6i-5j', 'unit-vector-form expanded no-like-terms', 'form'],
    ['8i-6j-2i+j', '6i-5j', 'unit-vector-form', 'form'], // a unit vector named twice is not finished
    [V`\langle\frac35,-\frac45\rangle`, V`\frac35i-\frac45j`, 'unit-vector-form expanded no-like-terms', 'form'],
    // no vector arithmetic
    [V`2\langle 4,-3\rangle-\langle 2,-1\rangle`, V`\langle 6,-5\rangle`, '', 'incorrect'],
    [V`\langle 8,-6\rangle-\langle 2,-1\rangle`, V`\langle 6,-5\rangle`, '', 'incorrect'],
    [V`\langle1,2\rangle+t\langle3,4\rangle`, V`\langle 1+3t,2+4t\rangle`, '', 'incorrect'],
    [V`2\langle 4,-3\rangle-\langle 2,-1\rangle`, '6i-5j', 'unit-vector-form', 'incorrect'],
    ['2<4,-3>-<2,-1>', V`\langle 6,-5\rangle`, '', 'invalid'],
    ['2(4i-3j)-(2i-j)', V`\langle 6,-5\rangle`, '', 'form'],
    ['2(4i-3j)-(2i-j)', '6i-5j', 'unit-vector-form', 'form'],
    [V`2\left(4i-3j\right)-\left(2i-j\right)`, '6i-5j', 'unit-vector-form expanded no-like-terms', 'form'],
    ['2(4i-3j)-(2i+j)', V`\langle 6,-5\rangle`, '', 'incorrect'],
    ['8i-6j-2i+j', V`\langle 6,-5\rangle`, '', 'form'],
    ['3i+i-4j', V`\langle 4,-4\rangle`, '', 'form'],
    ['3i+i-4j', V`\langle 3,-4\rangle`, '', 'incorrect'],
    // ONE scalar times or over ONE vector is that vector: right under no form and
    // under `exact`; under a number's form the scalar and the vector's own
    // components are each held to it, a bare integer scalar and a common factor
    // left to cancel being arithmetic not done
    [V`\frac{1}{\sqrt2}\langle 1,1\rangle`, V`\langle\frac{1}{\sqrt2},\frac{1}{\sqrt2}\rangle`, 'exact', 'correct'],
    [V`\frac{1}{\sqrt2}\cdot\langle 1,1\rangle`, V`\langle\frac{1}{\sqrt2},\frac{1}{\sqrt2}\rangle`, '', 'correct'],
    [V`\frac{1}{\sqrt2}(i+j)`, V`\langle\frac{1}{\sqrt2},\frac{1}{\sqrt2}\rangle`, 'exact', 'correct'],
    [V`\frac{i+j}{\sqrt2}`, V`\langle\frac{1}{\sqrt2},\frac{1}{\sqrt2}\rangle`, 'exact', 'correct'],
    [V`\frac{\langle 3,-4\rangle}{5}`, V`\langle\frac35,-\frac45\rangle`, '', 'correct'],
    [V`\frac15\langle 3,-4\rangle`, V`\langle\frac35,-\frac45\rangle`, '', 'correct'],
    [V`\frac15(3i-4j)`, V`\langle\frac35,-\frac45\rangle`, '', 'correct'],
    [V`\frac{3i-4j}{5}`, V`\langle\frac35,-\frac45\rangle`, 'exact', 'correct'],
    [V`-\langle 3,-4\rangle`, V`\langle -3,4\rangle`, '', 'correct'],
    [V`1\langle 6,-5\rangle`, V`\langle 6,-5\rangle`, '', 'correct'],
    [V`2\langle 3,-2.5\rangle`, V`\langle 6,-5\rangle`, 'decimal', 'form'],
    [V`\frac15\langle 3,4\rangle`, V`\langle\frac35,\frac45\rangle`, 'decimal-or-fraction', 'correct'],
    [V`\frac{\langle 3,4\rangle}{5}`, V`\langle\frac35,\frac45\rangle`, 'decimal-or-fraction', 'correct'],
    [V`\frac15(3i+4j)`, V`\langle\frac35,\frac45\rangle`, 'decimal-or-fraction', 'correct'],
    [V`\frac{3i+4j}{5}`, V`\langle\frac35,\frac45\rangle`, 'decimal-or-fraction', 'correct'],
    [V`\frac{1}{3}\langle 1,2,2\rangle`, V`\langle\frac13,\frac23,\frac23\rangle`, 'decimal-or-fraction', 'correct'],
    [V`\frac13<1,2,2>`, V`\langle\frac13,\frac23,\frac23\rangle`, 'decimal-or-fraction', 'correct'],
    [V`\frac13[i+2j+2k]`, V`\langle\frac13,\frac23,\frac23\rangle`, 'decimal-or-fraction', 'correct'],
    [V`-\frac13\langle 1,2,2\rangle`, V`\langle-\frac13,-\frac23,-\frac23\rangle`, 'decimal-or-fraction', 'correct'],
    [V`\frac13\langle 1,0,2\rangle`, V`\langle\frac13,0,\frac23\rangle`, 'lowest-terms', 'correct'],
    [V`\frac13(i+2j+2k)`, V`\frac13i+\frac23j+\frac23k`, 'unit-vector-form decimal-or-fraction', 'correct'],
    [V`\frac{\sqrt{2}}{2}(i-j)`, V`\langle\frac{\sqrt2}{2},-\frac{\sqrt2}{2}\rangle`, 'simplified-radical', 'correct'],
    [V`\frac{\sqrt{2}}{2}\langle 1,-1\rangle`, V`\langle\frac{\sqrt2}{2},-\frac{\sqrt2}{2}\rangle`, 'simplified-radical', 'correct'],
    [V`\frac{1}{\sqrt{2}}(i-j)`, V`\langle\frac{\sqrt2}{2},-\frac{\sqrt2}{2}\rangle`, 'simplified-radical', 'form'],
    [V`\frac{1}{\sqrt{2}}\langle 1,-1\rangle`, V`\langle\frac{\sqrt2}{2},-\frac{\sqrt2}{2}\rangle`, 'simplified-radical', 'form'],
    [V`\frac{i-j}{\sqrt2}`, V`\langle\frac{\sqrt2}{2},-\frac{\sqrt2}{2}\rangle`, 'exact', 'correct'],
    // … the form's refusals are not smuggled past it by a scalar in front
    [V`\langle-1-5,-2+6,4-7\rangle`, V`\langle -6,4,-3\rangle`, 'decimal', 'form'],
    [V`2\langle 1+1,3\rangle`, V`\langle 4,6\rangle`, 'decimal', 'form'],
    [V`\frac12\langle 1+1,3\rangle`, V`\langle 1,\frac32\rangle`, 'decimal-or-fraction', 'form'],
    [V`2\langle 2,3\rangle`, V`\langle 4,6\rangle`, 'decimal', 'form'],
    [V`-\langle 2,3\rangle`, V`\langle -2,-3\rangle`, 'decimal', 'form'],
    [V`3(i+2j)`, V`\langle 3,6\rangle`, 'decimal', 'form'],
    [V`\frac12\langle 2,4\rangle`, V`\langle 1,2\rangle`, 'decimal-or-fraction', 'form'],
    [V`\frac{\langle 6,-8\rangle}{10}`, V`\langle\frac35,-\frac45\rangle`, 'lowest-terms', 'form'],
    [V`\frac13\langle\frac32,1\rangle`, V`\langle\frac12,\frac13\rangle`, 'lowest-terms', 'form'],
    [V`\frac23\langle 1,2\rangle`, V`\langle\frac23,\frac43\rangle`, 'lowest-terms', 'correct'],
    [V`\frac23\langle 3,2\rangle`, V`\langle 2,\frac43\rangle`, 'lowest-terms', 'form'],
    [V`\frac35i+\frac45j`, V`\langle\frac35,\frac45\rangle`, 'decimal-or-fraction', 'correct'],
    [V`\frac15\langle 3,-4\rangle`, V`\langle\frac35,\frac45\rangle`, '', 'incorrect'],
    [V`\frac14\langle 3,4\rangle`, V`\langle\frac35,\frac45\rangle`, 'decimal-or-fraction', 'incorrect'],
    [V`\frac15\langle 3,4\rangle`, V`\langle\frac35,\frac45\rangle`, 'unit-vector-form', 'form'],
    [V`\frac15\langle 3,4\rangle`, V`\langle\frac35,\frac45\rangle`, 'component-form', 'correct'],
    // a scalar in the item's letters, in front of the vector or under it (Calculus
    // Volume 3 Chapter 3 prints every unit tangent and normal vector so), as response and as key
    [V`t\langle 3,4\rangle`, V`\langle 3t,4t\rangle`, '', 'correct'],
    [V`-t\langle 3,4\rangle`, V`\langle -3t,-4t\rangle`, '', 'correct'],
    [V`(t+1)\langle 3,4\rangle`, V`\langle 3t+3,4t+4\rangle`, '', 'correct'],
    [V`t+1\langle 3,4\rangle`, V`\langle 3t+3,4t+4\rangle`, '', 'incorrect'],
    [V`\sin t\langle 3,4\rangle`, V`\langle 3\sin t,4\sin t\rangle`, '', 'correct'],
    [V`0\langle 3,4\rangle`, V`\langle 0,0\rangle`, '', 'correct'],
    [V`\frac{1}{\sqrt{4t^2+5}}\langle 2t,2,1\rangle`, TANGENT, '', 'correct'],
    [V`\frac{1}{\sqrt{4t^2+5}}\cdot\left\langle 2t,2,1\right\rangle`, TANGENT, '', 'correct'],
    [V`\frac{1}{\sqrt{4t^2+5}}<2t,2,1>`, TANGENT, '', 'correct'],
    [V`\frac{\langle 2t,2,1\rangle}{\sqrt{4t^2+5}}`, TANGENT, '', 'correct'],
    [V`\frac{1}{\sqrt{4t^2+5}}(2ti+2j+k)`, TANGENT, '', 'correct'],
    [V`\frac{1}{\sqrt{4t^2+5}}\left(2t\mathbf{i}+2\mathbf{j}+\mathbf{k}\right)`, TANGENT, '', 'correct'],
    [V`\frac{2ti+2j+k}{\sqrt{4t^2+5}}`, TANGENT, '', 'correct'],
    [V`\mathbf{T}(t)=\frac{1}{\sqrt{4t^2+5}}\langle 2t,2,1\rangle`, TANGENT, '', 'correct'],
    [V`\frac{1}{\sqrt{4t^2+5}}\langle 2t,2,1\rangle`, TANGENT, 'component-form', 'correct'],
    [V`\frac{1}{\sqrt{4t^2+5}}(2ti+2j+k)`, TANGENT, 'component-form', 'form'],
    [V`\frac{1}{\sqrt{4t^2+5}}(2ti+2j+k)`, V`\frac{2t}{\sqrt{4t^2+5}}i+\frac{2}{\sqrt{4t^2+5}}j+\frac{1}{\sqrt{4t^2+5}}k`, 'unit-vector-form', 'correct'],
    [V`\frac{1}{\sqrt{4t^2+5}}\langle 2t,2,1\rangle`, V`\frac{2t}{\sqrt{4t^2+5}}i+\frac{2}{\sqrt{4t^2+5}}j+\frac{1}{\sqrt{4t^2+5}}k`, 'unit-vector-form', 'form'],
    [TANGENT, V`\frac{1}{\sqrt{4t^2+5}}\langle 2t,2,1\rangle`, '', 'correct'],
    [V`\frac{2ti+2j+k}{\sqrt{4t^2+5}}`, V`\frac{1}{\sqrt{4t^2+5}}\langle 2t,2,1\rangle`, '', 'correct'],
    [V`\frac{1}{\sqrt{4t^2+5}}\langle 2t,2,1\rangle`, V`\frac{1}{\sqrt{4t^2+5}}\langle 2t,2,1\rangle`, '', 'correct'],
    [V`\langle\frac13,\frac23,\frac23\rangle`, V`\frac{1}{3}\langle 1,2,2\rangle`, 'decimal-or-fraction', 'correct'],
    [V`\frac{1}{3}\langle 1,2,2\rangle`, V`\frac{1}{3}\langle 1,2,2\rangle`, 'decimal-or-fraction', 'correct'],
    [V`\langle\frac13,\frac23,\frac33\rangle`, V`\frac{1}{3}\langle 1,2,2\rangle`, 'decimal-or-fraction', 'incorrect'],
    [V`\frac{1}{\sqrt{9t^4+76t^2+16}}([3t^2-4]\mathbf{i}+10t\mathbf{j})`, V`\langle\frac{3t^2-4}{\sqrt{9t^4+76t^2+16}},\frac{10t}{\sqrt{9t^4+76t^2+16}}\rangle`, '', 'correct'],
    [V`\frac{1}{\sqrt{9t^4+76t^2+16}}\left(\left[3t^2-4\right]\mathbf{i}+10t\mathbf{j}\right)`, V`\frac{3t^2-4}{\sqrt{9t^4+76t^2+16}}i+\frac{10t}{\sqrt{9t^4+76t^2+16}}j`, 'unit-vector-form', 'correct'],
    [V`[3t^2-4]i+10tj`, V`\langle 3t^2-4,10t\rangle`, '', 'correct'],
    [V`e^{-5t}\langle 1,t\rangle`, V`\langle e^{-5t},te^{-5t}\rangle`, '', 'correct'],
    [V`e^{-5t}(i+tj)`, V`e^{-5t}i+te^{-5t}j`, 'unit-vector-form', 'correct'],
    [V`\frac{1}{\sqrt{2}}(\cos(t)i+\sin(t)j)`, V`\langle\frac{\cos t}{\sqrt2},\frac{\sin t}{\sqrt2}\rangle`, '', 'correct'],
    [V`-\frac{1}{\sqrt{1+t^2}}\langle t,1\rangle`, V`\langle -\frac{t}{\sqrt{1+t^2}},-\frac{1}{\sqrt{1+t^2}}\rangle`, '', 'correct'],
    [V`k\langle 1,1\rangle`, V`\langle k,k\rangle`, '', 'correct'],
    // a letter scalar over a component the key writes as a number is compared by value
    [V`e^{-5t}\langle 0,\cos t,1\rangle`, V`\langle 0,e^{-5t}\cos t,e^{-5t}\rangle`, '', 'correct'],
    [V`\langle 0,e^{-5t}\cos t,e^{-5t}\rangle`, V`e^{-5t}\langle 0,\cos t,1\rangle`, '', 'correct'],
    [V`e^{-5t}(\cos tj+k)`, V`\langle 0,e^{-5t}\cos t,e^{-5t}\rangle`, '', 'correct'],
    [V`\frac{1}{t}\langle t,2t,t^2\rangle`, V`\langle 1,2,t\rangle`, '', 'correct'],
    [V`\frac{\langle t,2t,t^2\rangle}{t}`, V`\langle 1,2,t\rangle`, '', 'correct'],
    [V`\frac{1}{e^t\sqrt6}\langle 2e^t,e^t(\cos t-\sin t),e^t(\sin t+\cos t)\rangle`, V`\langle\frac{2}{\sqrt{6}},\frac{\cos t-\sin t}{\sqrt{6}},\frac{\cos t+\sin t}{\sqrt{6}}\rangle`, '', 'correct'],
    [V`\frac{1}{\sqrt{9\sin^{2}(3t)+144\cos^{2}(4t)}}\langle 0,-3\sin(3t),12\cos(4t)\rangle`, V`\langle 0,\frac{-3\sin(3t)}{\sqrt{9\sin^{2}(3t)+144\cos^{2}(4t)}},\frac{12\cos(4t)}{\sqrt{9\sin^{2}(3t)+144\cos^{2}(4t)}}\rangle`, '', 'correct'],
    [V`\frac{1}{t}\langle t,3t,t^2\rangle`, V`\langle 1,2,t\rangle`, '', 'form'], // a letter where the key has a number, and not its value
    [V`e^{-5t}\langle 1,\cos t,1\rangle`, V`\langle 0,e^{-5t}\cos t,e^{-5t}\rangle`, '', 'form'],
    [V`\frac{1}{t}\langle t,2t,t^3\rangle`, V`\langle 1,2,t\rangle`, '', 'incorrect'],
    [V`\frac{1}{t}\langle t,2t,t^2\rangle`, V`\langle 1,2,t\rangle`, 'decimal', 'form'], // under a number's form the scalar is held to it
    [V`\langle\frac{t}{t},2,t\rangle`, V`\langle 1,2,t\rangle`, '', 'correct'],
    // a function's bare fraction argument ends at the fraction, not at the unit vector
    [V`\ln\frac{\pi}{4}k`, V`\langle 0,0,\ln\frac{\pi}{4}\rangle`, '', 'correct'],
    [V`e^{\frac{\pi}{4}}i+\frac{\sqrt2}{2}j+\ln\frac{\pi}{4}k`, V`\langle e^{\pi/4},\frac{\sqrt{2}}{2},\ln(\frac{\pi}{4})\rangle`, 'exact', 'correct'],
    [V`i+\sin\frac{\pi}{3}j`, V`\langle 1,\frac{\sqrt3}{2}\rangle`, '', 'correct'],
    [V`\ln\frac{\pi}{4}k`, V`\langle 0,0,\ln\frac{\pi}{3}\rangle`, '', 'incorrect'],
    [V`\ln\left(\frac{\pi}{4}\right)k`, V`\langle 0,0,\ln\frac{\pi}{4}\rangle`, '', 'correct'],
    // … wrong stays wrong, and a scalar times a point is not read
    [V`\langle 2t,2,1\rangle`, TANGENT, '', 'incorrect'],
    [V`\frac{1}{\sqrt{4t^2+4}}\langle 2t,2,1\rangle`, TANGENT, '', 'incorrect'],
    [V`\frac{1}{\sqrt{4t^2+5}}\langle 2t,2,-1\rangle`, TANGENT, '', 'incorrect'],
    [V`\frac{1}{\sqrt{4t^2+5}}(2ti+2j-k)`, TANGENT, '', 'incorrect'],
    [V`\frac{1}{\sqrt{4t^2+5}}\langle 2t,2\rangle`, TANGENT, '', 'incorrect'],
    [V`\frac{1}{\sqrt{4t^2+5}}(2t,2,1)`, TANGENT, '', 'incorrect'],
    [V`\frac13(1,2,2)`, V`\langle\frac13,\frac23,\frac23\rangle`, '', 'incorrect'],
    [V`\langle 1,2,2\rangle\frac13`, V`\langle\frac13,\frac23,\frac23\rangle`, '', 'incorrect'],
    // … and still no vector arithmetic: two scalars' worth of vectors, a sum, a scalar behind
    [V`\langle1,2\rangle+\langle3,4\rangle`, V`\langle 4,6\rangle`, '', 'incorrect'],
    [V`t\langle1,2\rangle+\langle3,4\rangle`, V`\langle t+3,2t+4\rangle`, '', 'incorrect'],
    [V`t(i+2j)+(3i+4j)`, V`\langle t+3,2t+4\rangle`, '', 'form'],
    [V`\frac15\langle 3,4\rangle+\langle 0,0\rangle`, V`\langle\frac35,\frac45\rangle`, '', 'incorrect'],
    [V`\frac15\langle 3,4\rangle\cdot2`, V`\langle\frac65,\frac85\rangle`, '', 'incorrect'],
    [V`\frac15(3i+4j)+0i`, V`\langle\frac35,\frac45\rangle`, '', 'form'],
    [V`\frac15(2(i+j)+i+2j)`, V`\langle\frac35,\frac45\rangle`, '', 'form'],
    [V`t(3i+4j)`, V`\langle 3t,4t\rangle`, '', 'correct'],
    [V`(-3+7t)i+(5-12t)j+(9-7t)k`, V`\langle -3+7t,5-12t,9-7t\rangle`, '', 'correct'],
    // an i, j, k key: a number's form reads each coefficient, every other token the whole writing
    ['2i+2j', '2i+2j', 'unit-vector-form decimal', 'correct'],
    ['2j+2i', '2i+2j', 'unit-vector-form decimal', 'correct'],
    ['0i+6j', '6j', 'unit-vector-form decimal', 'correct'],
    ['(1+1)i+2j', '2i+2j', 'unit-vector-form decimal', 'form'],
    ['-19.6k', '-19.6k', 'unit-vector-form decimal', 'correct'],
    [V`4.8\times10^{-15}j`, V`4.8\times10^{-15}k`, 'unit-vector-form', 'incorrect'],
    [V`\langle 0,0,4.8\times10^{-15}\rangle`, V`4.8\times10^{-15}k`, 'component-form', 'correct'],
    [V`\frac{3i-4j}{5}`, V`\frac35i-\frac45j`, 'unit-vector-form lowest-terms', 'correct'], // the divisor and each coefficient hold the form, and nothing cancels
    [V`\frac{6i-8j}{10}`, V`\frac35i-\frac45j`, 'unit-vector-form lowest-terms', 'form'],
    [V`\frac35i-\frac45j`, V`\frac35i-\frac45j`, 'unit-vector-form lowest-terms', 'correct'],
    // per-component forms: a bracketed response member by member, the coefficients of i, j, k
    [V`\langle\frac35,-\frac45\rangle`, V`\langle\frac35,-\frac45\rangle`, 'lowest-terms', 'correct'],
    [V`\langle\frac{6}{10},-\frac45\rangle`, V`\langle\frac35,-\frac45\rangle`, 'lowest-terms', 'form'],
    [V`\langle\frac{6}{10},\frac45\rangle`, V`\langle\frac35,-\frac45\rangle`, 'lowest-terms', 'incorrect'],
    [V`\frac35i-\frac45j`, V`\langle\frac35,-\frac45\rangle`, 'lowest-terms', 'correct'],
    [V`\frac{6}{10}i-\frac45j`, V`\langle\frac35,-\frac45\rangle`, 'lowest-terms', 'form'],
    [V`\frac{3i-4j}{5}`, V`\langle\frac35,-\frac45\rangle`, 'lowest-terms', 'correct'], // one scalar under the vector, nothing left to cancel
    [V`\frac{6i-8j}{10}`, V`\langle\frac35,-\frac45\rangle`, 'lowest-terms', 'form'],
    [V`\langle 2\sqrt2,1\rangle`, V`\langle 2\sqrt2,1\rangle`, 'simplified-radical', 'correct'],
    [V`\langle\sqrt8,1\rangle`, V`\langle 2\sqrt2,1\rangle`, 'simplified-radical', 'form'],
    [V`\frac{1}{\sqrt2}i+\frac{1}{\sqrt2}j`, V`\langle\frac{\sqrt2}{2},\frac{\sqrt2}{2}\rangle`, 'simplified-radical', 'form'],
    [V`\frac{\sqrt2}{2}i+\frac{\sqrt2}{2}j`, V`\langle\frac{\sqrt2}{2},\frac{\sqrt2}{2}\rangle`, 'simplified-radical', 'correct'],
    [V`\langle 3,-4\rangle`, V`\langle 3,-4\rangle`, 'decimal', 'correct'],
    [V`\langle 1+2,-4\rangle`, V`\langle 3,-4\rangle`, 'decimal', 'form'],
    [V`\langle 2t,3t^2\rangle`, V`\langle 2t,3t^2\rangle`, 'expanded no-like-terms', 'correct'],
    [V`\langle t+t,3t^2\rangle`, V`\langle 2t,3t^2\rangle`, 'expanded no-like-terms', 'form'],
    [V`\langle 0.6,-0.8\rangle`, V`\langle 0.6,-0.8\rangle`, 'component-form decimal', 'correct'],
    [V`\langle\frac35,-\frac45\rangle`, V`\langle 0.6,-0.8\rangle`, 'component-form decimal', 'form'],
    // expression components
    [TRIG, TRIG, '', 'correct'],
    [V`-\frac{4}{\sqrt5}\sin t\,\mathbf{i}-\frac{4}{\sqrt5}\cos t\,\mathbf{j}-\frac{2}{\sqrt5}\mathbf{k}`, TRIG, '', 'correct'],
    [V`\langle -\frac{4}{\sqrt5}\cos t,-\frac{4}{\sqrt5}\sin t,-\frac{2}{\sqrt5}\rangle`, TRIG, '', 'incorrect'],
    [V`\langle 2t,3t^2,e^t\rangle`, V`\langle 2t,3t^2,e^{t}\rangle`, '', 'correct'],
    [V`2ti+3t^2j+e^tk`, V`\langle 2t,3t^2,e^{t}\rangle`, '', 'correct'],
    [V`2ti+3t^2j-e^tk`, V`\langle 2t,3t^2,e^{t}\rangle`, '', 'incorrect'],
    [V`\langle k,2k\rangle`, V`\langle k,2k\rangle`, '', 'correct'], // a key's own letter k is no unit vector
    // a label is stripped, on the response and on the key
    [V`\mathbf{u}=\langle 3,-4\rangle`, V`\langle 3,-4\rangle`, '', 'correct'],
    [V`\text{u}=\langle 3,-4\rangle`, V`\langle 3,-4\rangle`, '', 'correct'],
    [V`\vec{u}=<3,-4>`, V`\langle 3,-4\rangle`, '', 'correct'],
    [V`u=\langle 3,-4\rangle`, V`\langle 3,-4\rangle`, '', 'correct'],
    ['u=3i-4j', V`\langle 3,-4\rangle`, '', 'correct'],
    [V`\overrightarrow{PQ}=\langle 3,-4\rangle`, V`\langle 3,-4\rangle`, '', 'correct'],
    [V`\mathbf{r}(t)=\langle 2t,3\rangle`, V`\langle 2t,3\rangle`, '', 'correct'],
    [V`\mathbf{r}'\left(t\right)=\langle 2,0\rangle`, V`\langle 2,0\rangle`, '', 'correct'],
    [V`\mathbf{F}_1=\langle 3,-4\rangle`, V`\langle 3,-4\rangle`, '', 'correct'],
    [V`\langle 3,-4\rangle`, V`\mathbf{u}=\langle 3,-4\rangle`, '', 'correct'],
    [V`\mathbf{u}=\langle 3,4\rangle`, V`\langle 3,-4\rangle`, '', 'incorrect'],
    // an inequality is still an inequality
    ['2<x<5', '2<x<5', '', 'correct'],
    ['x<3', 'x<3', '', 'correct'],
    ['3>x', 'x<3', '', 'correct'],
    ['x>3', 'x<3', '', 'incorrect'],
    [V`x\lt3`, 'x<3', '', 'correct'],
    // Precalculus 8.8's bare keys, which carry neither token, grade as they did
    ['6i-5j', '6i-5j', 'expanded no-like-terms', 'correct'],
    ['-5j+6i', '6i-5j', 'expanded no-like-terms', 'correct'],
    ['8i-6j-2i+j', '6i-5j', 'expanded no-like-terms', 'form'],
    ['2(4i-3j)-(2i-j)', '6i-5j', '', 'incorrect'],
    [V`\langle 6,-5\rangle`, '6i-5j', '', 'invalid'],
  ];
  for (const variables of [undefined, 'real']) {
    for (const [typed, key, form, expected] of rows) {
      await t.test(`${typed}  vs  ${key} [${form}] (${variables ?? 'default'})`, () => assert.equal(
        checkAnswer(typed, key, { ...(form ? { form } : {}), ...(variables ? { variables } : {}) }), expected));
    }
  }
  await t.test('an accepted key may be a vector in the other writing', () => {
    assert.equal(checkAnswer('<3,-4>', '(3,-4)', { accept: V`\langle 3,-4\rangle` }), 'correct');
    assert.equal(checkAnswer('<3,4>', '(3,-4)', { accept: V`\langle 3,-4\rangle` }), 'incorrect');
  });
  await t.test('each form verdict says which writing is wanted', () => {
    assert.equal(describeFormFeedback('(3,-4)', undefined, V`\langle 3,-4\rangle`), VECTOR_FEEDBACK.point);
    assert.equal(describeFormFeedback('<3,-4>', undefined, '(3,-4)'), VECTOR_FEEDBACK['point-key']);
    assert.equal(describeFormFeedback('3i-4j', 'component-form', V`\langle 3,-4\rangle`), VECTOR_FEEDBACK['component-form']);
    assert.equal(describeFormFeedback('<3,-4>', 'unit-vector-form', '3i-4j'), VECTOR_FEEDBACK['unit-vector-form']);
    assert.equal(describeFormFeedback('2(4i-3j)-(2i-j)', undefined, V`\langle 6,-5\rangle`), VECTOR_FEEDBACK.combination);
    assert.equal(describeFormFeedback(V`\langle\frac{6}{10},-\frac45\rangle`, 'lowest-terms', V`\langle\frac35,-\frac45\rangle`),
      describeAnswerForm('lowest-terms'));
    assert.equal(describeFormFeedback(V`\langle 3,4\rangle`, undefined, V`\langle 3,-4\rangle`), '');
  });
  await t.test('checkForm reads a vector as checkAnswer does', () => {
    assert.equal(checkForm(V`\langle 3,-4\rangle`, 'component-form', V`\langle 3,-4\rangle`), true);
    assert.equal(checkForm('3i-4j', 'component-form', V`\langle 3,-4\rangle`), false);
    assert.equal(checkForm('3i-4j', 'unit-vector-form expanded no-like-terms', '3i-4j'), true);
    assert.equal(checkForm('8i-6j-2i+j', 'unit-vector-form expanded no-like-terms', '6i-5j'), false);
    assert.equal(checkForm('2(4i-3j)-(2i-j)', 'unit-vector-form', '6i-5j'), false);
    assert.equal(checkForm(V`\langle 3,-4\rangle`, 'unit-vector-form', '3i-4j'), false);
    assert.equal(checkForm(V`\langle\frac35,-\frac45\rangle`, 'lowest-terms', V`\langle\frac35,-\frac45\rangle`), true);
    assert.equal(checkForm(V`\langle\frac{6}{10},-\frac45\rangle`, 'lowest-terms', V`\langle\frac35,-\frac45\rangle`), false);
  });
});

/* ---------------------------------------------------------------------------
 * Calculus Volume 3, Chapter 2 (December 22, 2026): a sphere under
 * `circle-standard-form`, a fraction denominator under `conic-standard-form`,
 * phi in every spelling, and a line's symmetric equations compared as a line.
 * ------------------------------------------------------------------------ */
test('a sphere, a quadric with a fraction semi-axis, phi, and a line in space', async (t) => {
  const V = String.raw;
  const SPHERE = '(x+1)^2+(y-7)^2+(z-4)^2=16';
  const HALVES = V`(x+3)^2+(y-3.5)^2+(z-8)^2=\frac{29}{4}`;
  const QUADRIC = V`-\frac{x^2}{9}+\frac{y^2}{\frac{1}{4}}+\frac{z^2}{\frac{1}{4}}=1`;
  const LINE = V`\frac{x+3}{7}=\frac{y-5}{-12}=\frac{z-9}{-7}`;
  const ZERO = V`\frac{x-1}{1}=\frac{z-6}{-1},y=4`;
  const rows = [
    // G1: the four sphere keys, and the same refusals a circle has
    [SPHERE, SPHERE, 'circle-standard-form', 'correct'],
    ['(z-4)^2+(y-7)^2+(x+1)^2=16', SPHERE, 'circle-standard-form', 'correct'],
    ['x^2+(y-2)^2+(z+2)^2=14', 'x^2+(y-2)^2+(z+2)^2=14', 'circle-standard-form', 'correct'],
    [HALVES, HALVES, 'circle-standard-form', 'correct'],
    [V`(x+3)^2+(y-\frac{7}{2})^2+(z-8)^2=\frac{29}{4}`, HALVES, 'circle-standard-form', 'correct'],
    [V`(x+3)^2+(y-\frac72)^2+(z-8)^2=7.25`, HALVES, 'circle-standard-form', 'correct'],
    ['x^2+y^2+(z-2)^2=1', 'x^2+y^2+(z-2)^2=1', 'circle-standard-form', 'correct'],
    ['x^2+y^2+z^2+2x-14y-8z+50=0', SPHERE, 'circle-standard-form', 'form'],
    ['(x+1)^2+(y-7)^2+(z-4)^2=4^2', SPHERE, 'circle-standard-form', 'form'],
    ['(x-0)^2+y^2+(z-2)^2=1', 'x^2+y^2+(z-2)^2=1', 'circle-standard-form', 'form'],
    [V`(x+3)^2+(y-\frac{14}{4})^2+(z-8)^2=\frac{29}{4}`, HALVES, 'circle-standard-form', 'form'],
    [V`(x+3)^2+(y-3.5)^2+(z-8)^2=\frac{58}{8}`, HALVES, 'circle-standard-form', 'form'],
    [V`(x+3)^2+(y-3.5)^2+(z-8)^2=\frac{29}{1}`, '(x+3)^2+(y-3.5)^2+(z-8)^2=29', 'circle-standard-form', 'form'],
    ['(x-1)^2+(y-7)^2+(z-4)^2=16', SPHERE, 'circle-standard-form', 'incorrect'],
    // … and the two-term circle as it was
    ['(x+5)^2+(y+3)^2=4', '(x+5)^2+(y+3)^2=4', 'circle-standard-form', 'correct'],
    ['x^2+y^2=36', 'x^2+y^2=36', 'circle-standard-form', 'correct'],
    ['x^2+y^2+10x+6y+30=0', '(x+5)^2+(y+3)^2=4', 'circle-standard-form', 'form'],
    ['(x+5)^2+(y+3)^2=2^2', '(x+5)^2+(y+3)^2=4', 'circle-standard-form', 'form'],
    ['(x+5)^2+(y-0)^2=4', '(x+5)^2+y^2=4', 'circle-standard-form', 'form'],
    // G2: a reduced fraction as a denominator
    [QUADRIC, QUADRIC, 'conic-standard-form', 'correct'],
    [V`\frac{y^2}{\frac14}+\frac{z^2}{\frac14}-\frac{x^2}{9}=1`, QUADRIC, 'conic-standard-form', 'correct'],
    [V`-\frac{x^2}{\frac{10}{3}}+\frac{y^2}{2}-\frac{z^2}{10}=1`, V`-\frac{x^2}{\frac{10}{3}}+\frac{y^2}{2}-\frac{z^2}{10}=1`, 'conic-standard-form', 'correct'],
    [V`-\frac{x^2}{9}+4y^2+4z^2=1`, QUADRIC, 'conic-standard-form', 'form'],
    [V`-\frac{x^2}{9}+\frac{y^2}{\frac{2}{8}}+\frac{z^2}{\frac{1}{4}}=1`, QUADRIC, 'conic-standard-form', 'form'],
    [V`\frac{x^2}{\frac{4}{1}}+\frac{y^2}{9}=1`, V`\frac{x^2}{4}+\frac{y^2}{9}=1`, 'conic-standard-form', 'form'],
    [V`\frac{x^2}{40}+\frac{y^2}{8}-\frac{z^2}{5}=0`, V`\frac{x^2}{40}+\frac{y^2}{8}-\frac{z^2}{5}=0`, 'conic-standard-form', 'form'],
    // … or a whole number squared, whichever way the key writes it
    [V`\frac{x^2}{3963^2}+\frac{y^2}{3963^2}+\frac{z^2}{3950^2}=1`, V`\frac{x^2}{3963^2}+\frac{y^2}{3963^2}+\frac{z^2}{3950^2}=1`, 'conic-standard-form', 'correct'],
    [V`\frac{x^2}{10^2}+\frac{y^2}{20^{2}}+\frac{z^2}{15^2}=1`, V`\frac{x^2}{100}+\frac{y^2}{400}+\frac{z^2}{225}=1`, 'conic-standard-form', 'correct'],
    [V`\frac{x^2}{2^2}+\frac{y^2}{3^2}=1`, V`\frac{x^2}{4}+\frac{y^2}{9}=1`, 'conic-standard-form', 'correct'],
    [V`\frac{x^2}{2^2}+\frac{y^2}{4^2}=1`, V`\frac{x^2}{4}+\frac{y^2}{9}=1`, 'conic-standard-form', 'incorrect'],
    [V`\frac{x^2}{10^2}+\frac{y^2}{20^{2}}+\frac{z^2}{15^2}=1`, V`\frac{x^2}{10^2}+\frac{y^2}{20^2}+\frac{z^2}{15^2}=1`, 'conic-standard-form', 'correct'],
    [V`\frac{x^2}{10^2}+\frac{y^2}{400}+\frac{z^2}{15^2}=1`, V`\frac{x^2}{100}+\frac{y^2}{20^2}+\frac{z^2}{225}=1`, 'conic-standard-form', 'correct'],
    [V`\frac{x^2}{100}+\frac{y^2}{400}+\frac{z^2}{225}=1`, V`\frac{x^2}{10^2}+\frac{y^2}{20^2}+\frac{z^2}{15^2}=1`, 'conic-standard-form', 'correct'],
    [V`\frac{x^2}{10^2}+\frac{y^2}{20^2}+\frac{z^2}{16^2}=1`, V`\frac{x^2}{10^2}+\frac{y^2}{20^2}+\frac{z^2}{15^2}=1`, 'conic-standard-form', 'incorrect'],
    [V`\frac{x^2}{10^2}+\frac{y^2}{20^2}+\frac{z^2}{1^2}=1`, V`\frac{x^2}{10^2}+\frac{y^2}{20^2}+z^2=1`, 'conic-standard-form', 'form'],
    [V`\frac{x^2}{2^4}+\frac{y^2}{9}=1`, V`\frac{x^2}{4^2}+\frac{y^2}{9}=1`, 'conic-standard-form', 'form'],
    [V`\frac{x^2}{4^{1}}+\frac{y^2}{3^2}=1`, V`\frac{x^2}{4}+\frac{y^2}{3^2}=1`, 'conic-standard-form', 'form'],
    [V`\frac{x^2}{(2\cdot5)^2}+\frac{y^2}{9}=1`, V`\frac{x^2}{10^2}+\frac{y^2}{9}=1`, 'conic-standard-form', 'form'],
    [V`\frac{x^2}{10^2}+\frac{y^2}{8^2}-\frac{z^2}{5^2}=0`, V`\frac{x^2}{10^2}+\frac{y^2}{8^2}-\frac{z^2}{5^2}=0`, 'conic-standard-form', 'form'],
    [V`-\frac{x^2}{9}+\frac{y^2}{\frac{1}{4}}+\frac{z^2}{\frac{1}{9}}=1`, QUADRIC, 'conic-standard-form', 'incorrect'],
    // G4: phi is one letter in every spelling, both ways
    [V`\rho\cos\phi=6`, V`\rho\cos\varphi=6`, '', 'correct'],
    [V`\rho\cos\varphi=6`, V`\rho\cos\phi=6`, '', 'correct'],
    ['\\rho\\cos\u03d5=6', V`\rho\cos\varphi=6`, '', 'correct'],
    ['\\rho\\cos\u03c6=6', V`\rho\cos\varphi=6`, '', 'correct'],
    [V`\rho=\frac{6}{\cos\phi}`, V`\rho\cos\varphi=6`, '', 'correct'],
    [V`\phi=\frac{\pi}{3}`, V`\varphi=\frac{\pi}{3}`, '', 'correct'],
    [V`\frac{\pi}{3}`, V`\varphi=\frac{\pi}{3}`, '', 'correct'],
    [V`\phi=\frac{\pi}{6}`, V`\varphi=\frac{\pi}{3}`, '', 'incorrect'],
    [V`\rho\cos\theta=6`, V`\rho\cos\varphi=6`, '', 'incorrect'],
    [V`\rho\sin\phi=6`, V`\rho\cos\varphi=6`, '', 'incorrect'],
    // G3: the same line — another point, the direction scaled or negated, the links reordered
    [LINE, LINE, '', 'correct'],
    [V`\frac{x+3}{7}=-\frac{y-5}{12}=-\frac{z-9}{7}`, LINE, '', 'correct'],
    [V`\frac{x+3}{-7}=\frac{y-5}{12}=\frac{z-9}{7}`, LINE, '', 'correct'],
    [V`\frac{x+3}{14}=\frac{y-5}{-24}=\frac{z-9}{-14}`, LINE, '', 'correct'],
    [V`\frac{x-4}{7}=\frac{y+7}{-12}=\frac{z-2}{-7}`, LINE, '', 'correct'],
    [V`\frac{y-5}{-12}=\frac{z-9}{-7}=\frac{x+3}{7}`, LINE, '', 'correct'],
    [V`\frac{x+3}{7}=\frac{5-y}{12},\frac{5-y}{12}=\frac{9-z}{7}`, LINE, '', 'correct'],
    [ZERO, ZERO, '', 'correct'],
    [V`y=4,\frac{x-1}{1}=\frac{z-6}{-1}`, ZERO, '', 'correct'],
    ['x-1=6-z,y=4', ZERO, '', 'correct'],
    ['-x=y=z', 'x=-y=-z', '', 'correct'],
    // … a wrong point, a wrong direction
    [V`\frac{x-3}{7}=\frac{y-5}{-12}=\frac{z-9}{-7}`, LINE, '', 'incorrect'],
    [V`\frac{x+3}{7}=\frac{y-5}{12}=\frac{z-9}{-7}`, LINE, '', 'incorrect'],
    ['x-1=6-z,y=5', ZERO, '', 'incorrect'],
    ['x=y=z', 'x=-y=-z', '', 'incorrect'],
    // … one link missing (a plane), a third independent equation (a point), the line in t
    [V`\frac{x+3}{7}=\frac{y-5}{-12}`, LINE, '', 'incorrect'],
    ['x-1=6-z', ZERO, '', 'incorrect'],
    [V`\frac{x+3}{7}=\frac{y-5}{-12}=\frac{z-9}{-7},x=4`, LINE, '', 'incorrect'],
    ['x-1=6-z,y=4,x=1', ZERO, '', 'incorrect'],
    ['x-1=6-z,y=4,2y=8', ZERO, '', 'correct'], // a dependent third equation adds nothing
    ['x=-3+7t,y=5-12t,z=9-7t', LINE, '', 'incorrect'],
    ['', LINE, '', 'empty'],
    // other keys grade as they did: a parametric key, a plane, a solution list
    ['x=-3+7t,y=5-12t,z=9-7t', 'x=-3+7t,y=5-12t,z=9-7t', '', 'correct'],
    ['x+2y+3z=14', 'x+2y+3z=14', '', 'correct'],
    ['2x+4y+6z=28', 'x+2y+3z=14', '', 'correct'],
    ['z=5,y=1', 'y=1,z=5', '', 'correct'],
    // … and a line key refuses bare values, which are no equations
    ['1,5', 'y=1,z=5', '', 'incorrect'],
    ['(1,5)', 'y=1,z=5', '', 'incorrect'],
    ['7', LINE, '', 'incorrect'],
  ];
  for (const variables of [undefined, 'real']) {
    for (const [typed, key, form, expected] of rows) {
      await t.test(`${typed}  vs  ${key} [${form}] (${variables ?? 'default'})`, () => assert.equal(
        checkAnswer(typed, key, { ...(form ? { form } : {}), ...(variables ? { variables } : {}) }), expected));
    }
  }
});

/* ---------------------------------------------------------------------------
 * Two labels (Calculus Volume 3 chapter 2, December 22, 2026): a point typed
 * with its capital letter, and a vector typed after a compound label. And a
 * zero component under `scientific-notation`.
 * ------------------------------------------------------------------------ */
test('a point with its letter, a vector with a compound label, a zero component in scientific notation', async (t) => {
  const V = String.raw;
  const TINY = V`\langle 0,0,4.8\times10^{-15}\rangle`;
  const UNIT10 = V`\langle\frac{70}{\sqrt{59}},-\frac{10}{\sqrt{59}},\frac{30}{\sqrt{59}}\rangle`;
  const rows = [
    // (A) one capital letter before a point, against a point key
    ['Q(0,2)', '(0,2)', '', 'correct'],
    ['D(6,1)', '(6,1)', '', 'correct'],
    ['P_1(1,2,3)', '(1,2,3)', '', 'correct'],
    ['P_{1}(1,2,3)', '(1,2,3)', '', 'correct'],
    ['Q=(0,2)', '(0,2)', '', 'correct'],
    [V`Q\left(0,2\right)`, '(0,2)', '', 'correct'],
    ['Q(0,2)', '(0,2)', 'decimal', 'correct'],
    ['Q(0,1+1)', '(0,2)', 'decimal', 'form'],
    ['Q(0,3)', '(0,2)', '', 'incorrect'],
    ['D(6,2)', '(6,1)', '', 'incorrect'],
    ['Q(2,0)', '(0,2)', '', 'incorrect'],
    ['Q(0,2,0)', '(0,2)', '', 'incorrect'],
    ['PQ(0,2)', '(0,2)', '', 'incorrect'],
    ['(0,2)', '(0,2)', '', 'correct'],
    // … only a point key: a number key keeps its readings
    ['f(2)', '2', '', 'form'],
    ['Q(2)', '2', '', 'incorrect'],
    // … and each member of a list of points, in order or not, some lettered or all
    ['A(5,0,0),B(0,4,0),C(0,0,2)', '(5,0,0),(0,4,0),(0,0,2)', '', 'correct'],
    [V`P(1,-1,0),Q(\frac{13}{3},4,\frac{5}{3})`, V`(1,-1,0),(\frac{13}{3},4,\frac{5}{3})`, '', 'correct'],
    [V`P\left(1,-1,0\right),Q\left(\frac{13}{3},4,\frac{5}{3}\right)`, V`(1,-1,0),(\frac{13}{3},4,\frac{5}{3})`, '', 'correct'],
    ['C(1,2),D(6,1)', '(1,2),(6,1)', '', 'correct'],
    ['A(5,0,0),(0,4,0),C(0,0,2)', '(5,0,0),(0,4,0),(0,0,2)', '', 'correct'],
    ['A(5,0,0),B(0,4,0),C(0,0,3)', '(5,0,0),(0,4,0),(0,0,2)', '', 'incorrect'],
    ['C(1,2),D(6,2)', '(1,2),(6,1)', '', 'incorrect'],
    ['B(0,4,0),A(5,0,0),C(0,0,2)', '(5,0,0),(0,4,0),(0,0,2)', '', 'incorrect'],
    ['A(5,0,0),B(0,4,0)', '(5,0,0),(0,4,0),(0,0,2)', '', 'incorrect'],
    ['B(0,4,0),A(5,0,0),C(0,0,2)', '(5,0,0),(0,4,0),(0,0,2)', 'unordered', 'correct'],
    ['D(0,4,0),(5,0,0),C(0,0,2)', '(5,0,0),(0,4,0),(0,0,2)', 'unordered', 'correct'],
    ['B(0,4,0),A(5,0,0),C(0,0,3)', '(5,0,0),(0,4,0),(0,0,2)', 'unordered', 'incorrect'],
    ['(0,4,0),(5,0,0),(0,0,2)', '(5,0,0),(0,4,0),(0,0,2)', 'unordered', 'correct'],
    // (B) a compound label before a vector, against a vector key
    [V`a+b=\langle 3,4\rangle`, V`\langle 3,4\rangle`, '', 'correct'],
    ['2a=<4,2>', V`\langle 4,2\rangle`, '', 'correct'],
    [V`PQ=\langle 2,2\rangle`, V`\langle 2,2\rangle`, '', 'correct'],
    [V`\overrightarrow{PQ}=2i+2j`, V`\langle 2,2\rangle`, '', 'correct'],
    [V`-5a+3b=\langle 3,4\rangle`, V`\langle 3,4\rangle`, '', 'correct'],
    [V`u\times v=\langle 1,2,3\rangle`, V`\langle 1,2,3\rangle`, '', 'correct'],
    [V`\mathbf{u}\times\mathbf{v}=i+2j+3k`, V`\langle 1,2,3\rangle`, '', 'correct'],
    [V`\text{proj}_u v=\langle 3,4\rangle`, V`\langle 3,4\rangle`, '', 'correct'],
    [V`(r\cdot p)q=\langle 3,4\rangle`, V`\langle 3,4\rangle`, '', 'correct'],
    ['a+b=3i+4j', '3i+4j', 'unit-vector-form', 'correct'],
    [V`a+b=\langle 3,4\rangle`, '3i+4j', 'unit-vector-form', 'form'],
    [V`a+b=\langle 3,-4\rangle`, V`\langle 3,4\rangle`, '', 'incorrect'],
    [V`a+b=(3,4)`, V`\langle 3,4\rangle`, '', 'form'],
    // … two `=`, or a left side that is itself a vector, stay as they were
    [V`a+b=c=\langle 3,4\rangle`, V`\langle 3,4\rangle`, '', 'incorrect'],
    [V`\langle 1,2\rangle+\langle 2,2\rangle=\langle 3,4\rangle`, V`\langle 3,4\rangle`, '', 'incorrect'],
    [V`\langle 3,4\rangle=\langle 3,4\rangle`, V`\langle 3,4\rangle`, '', 'incorrect'],
    // a zero component of a vector key is `0` in any notation
    [TINY, TINY, 'scientific-notation', 'correct'],
    [V`4.8\times10^{-15}k`, TINY, 'scientific-notation', 'correct'],
    [V`\langle 0,0,48\times10^{-16}\rangle`, TINY, 'scientific-notation', 'form'],
    [V`\langle 0,4.8\times10^{-15},0\rangle`, TINY, 'scientific-notation', 'incorrect'],
    [V`\langle 1\times10^{-20},0,4.8\times10^{-15}\rangle`, TINY, 'scientific-notation', 'incorrect'],
    // … and only there: a scalar zero and a list keep the token
    ['0', '0', 'scientific-notation', 'form'],
    // several letter-free scalars on ONE vector are that vector, components as typed
    [V`10\frac{\langle7,-1,3\rangle}{\sqrt{59}}`, UNIT10, 'exact', 'correct'],
    [V`\frac{10}{\sqrt{59}}\langle7,-1,3\rangle`, UNIT10, 'exact', 'correct'],
    [V`10\cdot\frac{1}{\sqrt{59}}\langle7,-1,3\rangle`, UNIT10, '', 'correct'],
    [V`10\cdot\frac{1}{\sqrt{59}}(7i-j+3k)`, UNIT10, 'exact', 'correct'],
    [V`10\frac{7i-j+3k}{\sqrt{59}}`, UNIT10, '', 'correct'],
    [V`\frac{10\langle7,-1,3\rangle}{\sqrt{59}}`, UNIT10, '', 'correct'],
    [V`10\frac{\langle7,-1,3\rangle}{\sqrt{59}}`, UNIT10, 'simplified-radical', 'form'],
    [V`2\cdot\frac{1}{4}\langle 1,3\rangle`, V`\langle 0.5,1.5\rangle`, 'decimal', 'form'],
    [V`10\frac{\langle7,1,3\rangle}{\sqrt{59}}`, UNIT10, 'exact', 'incorrect'],
    [V`5\frac{\langle7,-1,3\rangle}{\sqrt{59}}`, UNIT10, 'exact', 'incorrect'],
    // … still refused: a sum, two vectors (a letter where the key has a number is `form`, as in any component)
    [V`t\frac{\langle7,-1,3\rangle}{\sqrt{59}}`, UNIT10, '', 'form'],
    [V`\langle\frac{7t}{\sqrt{59}},-\frac{t}{\sqrt{59}},\frac{3t}{\sqrt{59}}\rangle`, UNIT10, '', 'form'],
    [V`10\frac{\langle7,-1,3\rangle+\langle0,0,0\rangle}{\sqrt{59}}`, UNIT10, '', 'incorrect'],
    [V`10\frac{\langle7,-1,3\rangle}{\sqrt{59}}+\langle0,0,0\rangle`, UNIT10, '', 'incorrect'],
    [V`\frac{\langle7,-1,3\rangle}{\langle1,1,1\rangle}`, UNIT10, '', 'incorrect'],
  ];
  for (const variables of [undefined, 'real']) {
    for (const [typed, key, form, expected] of rows) {
      await t.test(`${typed}  vs  ${key} [${form}] (${variables ?? 'default'})`, () => assert.equal(
        checkAnswer(typed, key, { ...(form === 'unordered' ? { mode: form } : form ? { form } : {}), ...(variables ? { variables } : {}) }), expected));
    }
  }
});

test('one curve solved with an odd root; a label that is a norm, a word, or an upright subscript (Calculus Volume 3 chapter 3)', async (t) => {
  const V = String.raw;
  const rows = [
    // B: `y=2\sqrt[3]{x}` IS `y^3=8x` over the reals, in both directions
    [V`y^3=8x`, V`y=2\sqrt[3]{x}`, '', 'correct'],
    [V`8x=y^3`, V`y=2\sqrt[3]{x}`, '', 'correct'],
    [V`x=\frac{y^3}{8}`, V`y=2\sqrt[3]{x}`, '', 'correct'],
    [V`y=2\sqrt[3]{x}`, V`y^3=8x`, '', 'correct'],
    [V`y=2x^{1/3}`, V`y^3=8x`, '', 'correct'],
    [V`y=2x^{\frac13}`, V`x=\frac{y^3}{8}`, '', 'correct'],
    [V`x=y^3`, V`y=\sqrt[3]{x}`, '', 'correct'],
    [V`y^5=x`, V`y=x^{1/5}`, '', 'correct'],
    [V`y^3=x^2`, V`y=\sqrt[3]{x^2}`, '', 'correct'],
    [V`y=\sqrt[3]{8x}`, V`y=2\sqrt[3]{x}`, '', 'correct'],
    // … a different curve, the mirrored branch, a second branch, and an even root are not
    [V`y^3=4x`, V`y=2\sqrt[3]{x}`, '', 'incorrect'],
    [V`y^3=-8x`, V`y=2\sqrt[3]{x}`, '', 'incorrect'],
    [V`y=-2\sqrt[3]{x}`, V`y^3=8x`, '', 'incorrect'],
    [V`y^6=64x^2`, V`y=2\sqrt[3]{x}`, '', 'incorrect'],
    [V`y^3=8x+1`, V`y=2\sqrt[3]{x}`, '', 'incorrect'],
    [V`y^2=x`, V`y=\sqrt{x}`, '', 'incorrect'],
    [V`y=\sqrt{x}`, V`y^2=x`, '', 'incorrect'],
    [V`y^4=x`, V`y=\sqrt[4]{x}`, '', 'incorrect'],
    // … and `solved:` still holds the writing
    [V`y^3=8x`, V`y=2\sqrt[3]{x}`, 'solved:y', 'form'],
    // C: a norm, a word, an upright subscript as the label of a value
    [V`\|\mathbf{v}(t)\|=\sqrt{9+4t^2}`, V`\sqrt{9+4t^{2}}`, '', 'correct'],
    [V`\left\|\mathbf{v}\left(t\right)\right\|=\sqrt{9+4t^2}`, V`\sqrt{9+4t^{2}}`, '', 'correct'],
    [V`\|v\|=\sqrt{9+4t^2}`, V`\sqrt{9+4t^{2}}`, '', 'correct'],
    [V`|v(t)|=\sqrt{9+4t^2}`, V`\sqrt{9+4t^{2}}`, '', 'correct'],
    [V`\text{speed}=\sqrt{9+4t^2}`, V`\sqrt{9+4t^{2}}`, '', 'correct'],
    [V`\|\mathbf{v}(t)\|=\sqrt{9+4t}`, V`\sqrt{9+4t^{2}}`, '', 'incorrect'],
    [V`\text{speed}=3`, '4', '', 'incorrect'],
    [V`\|\mathbf{v}(t)\|=5`, '5', 'decimal', 'correct'],
    [V`\|\mathbf{v}(t)\|=2+3`, '5', 'decimal', 'form'],
    [V`a_{\text{N}}=2`, '2', 'decimal', 'correct'],
    [V`a_{\mathbf{T}}=2`, '2', 'decimal', 'correct'],
    [V`a_N=2`, '2', 'decimal', 'correct'],
    [V`a_{\text{N}}=1+1`, '2', 'decimal', 'form'],
    [V`a_{\text{N}}=3`, '2', 'decimal', 'incorrect'],
    // … an absolute-value equation is no label
    ['|x|=5', '5', '', 'incorrect'],
    ['|x|=5', '|x|=5', '', 'correct'],
  ];
  for (const variables of [undefined, 'real']) {
    for (const [typed, key, form, expected] of rows) {
      await t.test(`${typed}  vs  ${key} [${form}] (${variables ?? 'default'})`, () => assert.equal(
        checkAnswer(typed, key, { ...(form ? { form } : {}), ...(variables ? { variables } : {}) }), expected));
    }
  }
});

test('an unordered key of equations for different letters: a bare member is read at its own place (Calculus Volume 3, 2.5 and 3.2)', async (t) => {
  const LINE = 'x=t+1,y=-t+1,z=0';
  const rows = [
    // labelled members in any order, as before
    ['x=t+1,y=-t+1,z=0', LINE, 'correct'],
    ['z=0,x=1+t,y=1-t', LINE, 'correct'],
    ['x=1-t,y=1+t,z=0', LINE, 'incorrect'],
    ['x=2+t,y=-t,z=0', LINE, 'incorrect'], // another parameterization: this key is one writing, as before
    // unlabelled: the key's order only
    ['1+t,1-t,0', LINE, 'correct'],
    ['1-t,1+t,0', LINE, 'incorrect'],
    ['0,1+t,1-t', LINE, 'incorrect'],
    ['1+4t,-3+t,2+6t', 'x=1+4t,y=-3+t,z=2+6t', 'correct'],
    ['1+4t,2+6t,-3+t', 'x=1+4t,y=-3+t,z=2+6t', 'incorrect'],
    // mixed: a bare member at its place, the equations among the rest
    ['x=1+t,1-t,0', LINE, 'correct'],
    ['1+t,z=0,y=1-t', LINE, 'correct'],
    ['1-t,x=1+t,0', LINE, 'incorrect'],
    ['x=1+t,0,1-t', LINE, 'incorrect'],
    // boundary: two equal components, a zero component, two equations, a member short
    ['t,t,1', 'x=t,y=t,z=1', 'correct'],
    ['y=t,x=t,z=1', 'x=t,y=t,z=1', 'correct'],
    ['t,1,t', 'x=t,y=t,z=1', 'incorrect'],
    ['3+t,1,5', 'x=3+t,y=1,z=5', 'correct'],
    ['3+t,5,1', 'x=3+t,y=1,z=5', 'incorrect'],
    ['0,-2t,3t', 'x=0,y=-2t,z=3t', 'correct'],
    ['-2t,0,3t', 'x=0,y=-2t,z=3t', 'incorrect'],
    ['2+t,3-t', 'x=2+t,y=3-t', 'correct'],
    ['3-t,2+t', 'x=2+t,y=3-t', 'incorrect'],
    ['y=3-t,x=2+t', 'x=2+t,y=3-t', 'correct'],
    ['1+t,1-t', LINE, 'incorrect'],
    ['2,3', 'x=2,y=3', 'correct'],
    ['3,2', 'x=2,y=3', 'incorrect'],
    ['y=3,x=2', 'x=2,y=3', 'correct'],
    // a set of values, and equations for ONE letter, keep every order
    ['3,2', '2,3', 'correct'],
    ['-3,2', 'x=2,x=-3', 'correct'],
    ['x=-3,x=2', 'x=2,x=-3', 'correct'],
  ];
  for (const variables of [undefined, 'real']) {
    for (const [typed, key, expected] of rows) {
      await t.test(`${typed}  vs  ${key} (${variables ?? 'default'})`, () => assert.equal(
        checkAnswer(typed, key, { mode: 'unordered', ...(variables ? { variables } : {}) }), expected));
    }
  }
});

test('the zero vector by its name, and a bare 0 for it (Calculus Volume 3 chapter 3 blind solve)', async (t) => {
  const V = String.raw;
  const Z3 = V`\langle 0,0,0\rangle`;
  const rows = [
    [V`\mathbf{0}`, Z3, '', 'correct'],
    [V`\vec{0}`, Z3, '', 'correct'],
    [V`\overrightarrow{0}`, Z3, '', 'correct'],
    [V`\boldsymbol{0}`, Z3, '', 'correct'],
    [V`\bm{0}`, Z3, '', 'correct'],
    [V`\vec{\mathbf{0}}`, Z3, '', 'correct'],
    [V`\mathbf{0}`, V`\langle 0,0\rangle`, '', 'correct'],
    [V`\mathbf{0}`, Z3, 'decimal', 'correct'],
    [V`\vec{0}`, V`\langle 0,0\rangle`, 'decimal-or-fraction', 'correct'],
    [V`\mathbf{r}'(t)=\mathbf{0}`, Z3, '', 'correct'],
    [V`\mathbf{0}`, '0i+0j+0k', 'unit-vector-form', 'form'],
    [V`\mathbf{0}`, Z3, 'component-form', 'form'],
    ['0', Z3, '', 'form'],
    ['0', V`\langle 0,0\rangle`, 'decimal', 'form'],
    ['0', '0i+0j+0k', 'unit-vector-form', 'form'],
    ['0.0', Z3, '', 'form'],
    ['0i+0j+0k', Z3, '', 'correct'],
    [Z3, Z3, 'decimal', 'correct'],
    // a key with a nonzero component, another number, a scalar key
    [V`\mathbf{0}`, V`\langle 0,0,1\rangle`, '', 'incorrect'],
    [V`\vec{0}`, V`\langle 1,0\rangle`, 'decimal', 'incorrect'],
    ['0', V`\langle 0,0,1\rangle`, '', 'incorrect'],
    [V`\mathbf{1}`, Z3, '', 'incorrect'],
    ['1', Z3, '', 'form'],
    [V`\mathbf{0}+1`, Z3, '', 'incorrect'],
    ['0', '0', '', 'correct'],
  ];
  for (const variables of [undefined, 'real']) {
    for (const [typed, key, form, expected] of rows) {
      await t.test(`${typed}  vs  ${key} [${form}] (${variables ?? 'default'})`, () => assert.equal(
        checkAnswer(typed, key, { ...(form ? { form } : {}), ...(variables ? { variables } : {}) }), expected));
    }
  }
  assert.equal(describeFormFeedback('0', undefined, Z3), VECTOR_FEEDBACK['component-form']);
});


// ---- partial derivatives, total differentials, unsolved level curves (Calculus Volume 3 chapter 4; December 22, 2026)
import { TOTAL_DIFFERENTIAL_MISSING_FEEDBACK } from './check-answer.mjs';

const gradeRows = (name, rows) => test(name, async (t) => {
  for (const variables of [undefined, 'real']) {
    for (const [typed, key, form, expected, mode] of rows) {
      await t.test(`${typed}  vs  ${key} [${form}] (${variables ?? 'default'})`, () => assert.equal(
        checkAnswer(typed, key, { ...(form ? { form } : {}), ...(mode ? { mode } : {}), ...(variables ? { variables } : {}) }), expected));
    }
  }
});

const FX = '8x+2y+3';
gradeRows('the labels of partial and directional derivatives, differentials and increments are dropped', [
  [R`\frac{\partial f}{\partial x}=8x+2y+3`, FX, '', 'correct'],
  [R`\partial f/\partial x=8x+2y+3`, FX, '', 'correct'],
  [R`\frac{\partial}{\partial x}f(x,y)=8x+2y+3`, FX, '', 'correct'],
  [R`\frac{\partial\,f}{\partial\,x}=8x+2y+3`, FX, '', 'correct'],
  [R`f_{x}\left(x,y\right)=8x+2y+3`, FX, '', 'correct'],
  [R`\frac{\partial^2f}{\partial x^2}=6xy`, '6xy', '', 'correct'],
  [R`\frac{\partial^{2}f}{\partial x\partial y}=6xy`, '6xy', '', 'correct'],
  [R`\frac{\partial V}{\partial r}=2\pi rh`, R`2\pi rh`, '', 'correct'],
  [R`f_x(2,-2)=\frac14`, R`\frac{1}{4}`, 'decimal-or-fraction', 'correct'],
  [R`f_x\left(1,\frac{\pi}{2}\right)=6`, '6', 'decimal', 'correct'],
  [R`\frac{\partial f}{\partial x}(2,-2)=\frac14`, R`\frac{1}{4}`, 'decimal-or-fraction', 'correct'],
  [R`\left.\frac{\partial f}{\partial x}\right|_{(2,-2)}=\frac14`, R`\frac{1}{4}`, '', 'correct'],
  [R`F_\theta=6`, '6', 'decimal', 'correct'],
  [R`\frac{\partial F}{\partial\theta}=6`, '6', 'decimal', 'correct'],
  ['dz=0.18', '0.18', 'decimal', 'correct'],
  [R`\mathrm{d}V=16`, '16', 'decimal', 'correct'],
  [R`\Delta z=0.180682`, '0.180682', 'decimal', 'correct'],
  [R`\Delta z\approx0.18`, '0.18', 'decimal', 'correct'],
  [R`D_uf=\frac{22}{25}`, R`\frac{22}{25}`, 'decimal-or-fraction', 'correct'],
  [R`D_{u}f(3,4)=\frac{22}{25}`, R`\frac{22}{25}`, 'decimal-or-fraction', 'correct'],
  [R`D_{\mathbf{u}}f(3,4)=\frac{22}{25}`, R`\frac{22}{25}`, 'decimal-or-fraction', 'correct'],
  [R`f_x(x,y)=1,f_y(x,y)=2`, '1,2', 'decimal', 'correct'],
  // what follows the label is graded as if typed alone
  [R`\frac{\partial f}{\partial x}=8x+2y`, FX, '', 'incorrect'],
  [R`f_x(2,-2)=\frac12`, R`\frac{1}{4}`, 'decimal-or-fraction', 'incorrect'],
  [R`f_x(2,-2)=2+4`, '6', 'decimal', 'form'],
  [R`F_\theta=5`, '6', 'decimal', 'incorrect'],
  ['dz=0.17', '0.18', 'decimal', 'incorrect'],
  [R`\Delta z\approx0.17`, '0.18', 'decimal', 'incorrect'],
  [R`D_uf=\frac{21}{25}`, R`\frac{22}{25}`, 'decimal-or-fraction', 'incorrect'],
  [R`f_x(x,y)=2,f_y(x,y)=1`, '1,2', 'decimal', 'incorrect'],
  // the name is compared with nothing, as `f_y=` never was
  ['f_y=8x+2y+3', FX, '', 'correct'],
  [R`\frac{\partial f}{\partial y}=8x+2y+3`, FX, '', 'correct'],
  [R`f_y(x,y)=2x-2y-2`, FX, '', 'incorrect'],
  [R`\frac{\partial f}{\partial y}=2x-2y-2`, FX, '', 'incorrect'],
  // no label: a product, a second `=`, a key with an `=` of its own, the name alone
  ['f_x(x+2)=6x', '6x', '', 'incorrect'],
  [R`f_x(2,-2)=0.25=\frac14`, R`\frac{1}{4}`, '', 'incorrect'],
  ['2dz=16', '16', 'decimal', 'incorrect'],
  ['dw=5', 'dz=5', '', 'incorrect'],
  ['dz=5', 'dz=5', '', 'correct'],
  [R`\frac{\partial f}{\partial x}`, FX, '', 'incorrect'],
]);

gradeRows('a partial derivative left standing is form', [
  [R`\frac{\partial}{\partial x}(4x^2+2xy+3x)`, FX, '', 'form'],
  [R`\frac{\partial^2}{\partial x\partial y}(x^2y)`, '2x', '', 'form'],
  [R`\frac{\partial f}{\partial x}=\frac{\partial}{\partial x}(4x^2+2xy+3x)`, FX, '', 'form'],
]);

const DZ = R`2xydx+x^{2}dy`;
gradeRows('dx and dy are independent in a total differential', [
  [R`2xy\,dx+x^2\,dy`, DZ, '', 'correct'],
  ['x^2dy+2xydx', DZ, '', 'correct'],
  ['x(2ydx+xdy)', DZ, '', 'correct'],
  ['dz=2xydx+x^2dy', DZ, '', 'correct'],
  ['dz=2xydx+x^2dy', DZ, 'differential', 'correct'],
  ['2xy+x^2', DZ, 'differential', 'form'],
  ['2x+x^2', DZ, 'differential', 'incorrect'],
  ['2xy+x^2', DZ, '', 'incorrect'],
  ['3xydx', DZ, '', 'incorrect'],
  ['3xydx', DZ, 'differential', 'incorrect'],
  ['3x^2dy', DZ, '', 'incorrect'],
  ['xydx+2x^2dy', DZ, '', 'incorrect'],
  ['x^2dx+2xydy', DZ, '', 'incorrect'],
  ['2xydx', DZ, '', 'incorrect'],
  ['2xydt+x^2dy', DZ, '', 'incorrect'],
  ['f_xdx+f_ydy', 'f_{x}dx+f_{y}dy', '', 'correct'],
  ['f_ydx+f_xdy', 'f_{x}dx+f_{y}dy', '', 'incorrect'],
  ['yzdx+xzdy+xydz', 'yzdx+xzdy+xydz', '', 'correct'],
  ['yzdx+xydy+xzdz', 'yzdx+xzdy+xydz', '', 'incorrect'],
  [R`\cos x\,dx-\sin y\,dy`, R`\cos xdx-\sin ydy`, '', 'correct'],
  // a letter d is still a letter
  ['d(a+b)', 'ad+bd', '', 'correct'],
]);
test('a total differential is a differential key, and its missing dx and dy are named', () => {
  assert.equal(differentialKeyProblem(DZ, 'differential'), null);
  assert.match(differentialKeyProblem(DZ, 'differential polynomial'), /beside it/);
  assert.equal(describeFormFeedback('2xy+x^2', 'differential', DZ), TOTAL_DIFFERENTIAL_MISSING_FEEDBACK);
});

gradeRows('a fraction after a function name opens its bare argument', [
  [R`\sin\frac{x}{3}e^y`, R`\sin(\frac{x}{3})e^{y}`, '', 'correct'],
  [R`\sin\frac{x}{3}e^y`, R`\sin(\frac{x}{3}e^{y})`, '', 'incorrect'],
  [R`\sin\frac x3\sin\frac y4e^{-t}`, R`\sin(\frac{x}{3})\sin(\frac{y}{4})e^{-t}`, '', 'correct'],
  [R`\sin\frac12xe^y`, R`\sin(\frac{x}{2})e^{y}`, '', 'correct'],
  [R`\sin^2\frac{x}{3}e^y`, R`\sin^2(\frac{x}{3})e^{y}`, '', 'correct'],
  [R`4\sin\frac{\pi}{6}\cos\frac{\pi}{6}e^{\sqrt3}`, R`\sqrt{3}e^{\sqrt{3}}`, 'evaluated-trig exact', 'form'],
  // unchanged readings
  [R`\sin\frac12x`, R`\sin(\frac{x}{2})`, '', 'correct'],
  [R`\sin\frac{x}{3}y`, R`\sin(\frac{xy}{3})`, '', 'correct'],
  [R`\cos\frac{x}{3}(y+1)`, R`\cos(\frac{x(y+1)}{3})`, '', 'correct'],
]);

const CURVES = R`y=-\frac{\ln2}{x},y=\frac{\ln3}{x}`;
gradeRows('level curves left behind a logarithm or an exponent are form under solved:y', [
  [R`e^{xy}=\frac12,e^{xy}=3`, CURVES, 'solved:y', 'form', 'unordered'],
  [R`e^{xy}=3,e^{xy}=\frac12`, CURVES, 'solved:y', 'form', 'unordered'],
  [R`y=-\frac{\ln2}{x},e^{xy}=3`, CURVES, 'solved:y', 'form', 'unordered'],
  [R`\ln(\frac{y}{x^2})=-2,\ln(\frac{y}{x^2})=0`, R`y=e^{-2}x^{2},y=x^{2}`, 'solved:y', 'form', 'unordered'],
  [CURVES, CURVES, 'solved:y', 'correct', 'unordered'],
  [R`e^{xy}=2,e^{xy}=3`, CURVES, 'solved:y', 'incorrect', 'unordered'],
  [R`e^{xy}=3,e^{xy}=3`, CURVES, 'solved:y', 'incorrect', 'unordered'],
  [R`e^{xy}=\frac12`, CURVES, 'solved:y', 'incorrect', 'unordered'],
  [R`(e^{xy}-\frac12)(y-1)=0,e^{xy}=3`, CURVES, 'solved:y', 'incorrect', 'unordered'],
  [R`e^{xy}=\frac12,e^{xy}=3`, CURVES, '', 'incorrect', 'unordered'],
]);

gradeRows('a relative error, and a value at a point before \\approx, are labels on a number or percent key', [
  [String.raw`\frac{dV}{V}=13\%`, String.raw`13\%`, String.raw`percent`, String.raw`correct`],
  [String.raw`\frac{dV}{V}\approx13\%`, String.raw`13\%`, String.raw`percent`, String.raw`correct`],
  [String.raw`\approx13\%`, String.raw`13\%`, String.raw`percent`, String.raw`correct`],
  [String.raw`dV=13\%`, String.raw`13\%`, String.raw`percent`, String.raw`correct`],
  [String.raw`\frac{\Delta V}{V}=13\%`, String.raw`13\%`, String.raw`percent`, String.raw`correct`],
  [String.raw`\frac{\Delta V}{V}\approx13\%`, String.raw`13\%`, String.raw`percent`, String.raw`correct`],
  [String.raw`\frac{dT}{T}=0.3\%`, String.raw`0.3\%`, String.raw`percent`, String.raw`correct`],
  [String.raw`dV/V=13\%`, String.raw`13\%`, String.raw`percent`, String.raw`correct`],
  [String.raw`\Delta T/T=0.3\%`, String.raw`0.3\%`, String.raw`percent`, String.raw`correct`],
  [String.raw`\frac{\mathrm{d}V}{V}=13\%`, String.raw`13\%`, String.raw`percent`, String.raw`correct`],
  [String.raw`\left|\frac{dV}{V}\right|=13\%`, String.raw`13\%`, String.raw`percent`, String.raw`correct`],
  [String.raw`\frac{|dV|}{V}=13\%`, String.raw`13\%`, String.raw`percent`, String.raw`correct`],
  [String.raw`\frac{dV}{V}=12\%`, String.raw`13\%`, String.raw`percent`, String.raw`incorrect`],
  [String.raw`\frac{dV}{V}\approx12\%`, String.raw`13\%`, String.raw`percent`, String.raw`incorrect`],
  [String.raw`\approx12\%`, String.raw`13\%`, String.raw`percent`, String.raw`incorrect`],
  [String.raw`\frac{dV}{V}=0.13`, String.raw`13\%`, String.raw`percent`, String.raw`form`],
  [String.raw`\frac{dV}{V}=13`, String.raw`13\%`, String.raw`percent`, String.raw`form`],
  [String.raw`0.13`, String.raw`13\%`, String.raw`percent`, String.raw`form`],
  [String.raw`\frac{dT}{T}=3\%`, String.raw`0.3\%`, String.raw`percent`, String.raw`incorrect`],
  [String.raw`\frac{dV}{V}=0.13`, String.raw`0.13`, String.raw`decimal`, String.raw`correct`],
  [String.raw`\frac{\Delta z}{z}=0.13`, String.raw`0.13`, String.raw`decimal`, String.raw`correct`],
  [String.raw`\frac{\Delta z}{z}\approx0.13`, String.raw`0.13`, String.raw`decimal`, String.raw`correct`],
  [String.raw`\frac{\Delta z}{z}\approx0.12`, String.raw`0.13`, String.raw`decimal`, String.raw`incorrect`],
  [String.raw`\frac{dV}{V}=\frac{13}{100}`, String.raw`0.13`, String.raw`decimal`, String.raw`form`],
  [String.raw`dR=0.025`, String.raw`0.025`, String.raw`decimal`, String.raw`correct`],
  [String.raw`dR\approx0.025`, String.raw`0.025`, String.raw`decimal`, String.raw`correct`],
  [String.raw`\Delta R\approx0.025`, String.raw`0.025`, String.raw`decimal`, String.raw`correct`],
  [String.raw`\Delta V\approx16`, String.raw`16`, String.raw`decimal`, String.raw`correct`],
  [String.raw`dV\approx16\text{ cm}^3`, String.raw`16`, String.raw`decimal`, String.raw`unit`],
  [String.raw`dV=16.08`, String.raw`16`, String.raw`decimal`, String.raw`incorrect`],
  [String.raw`\Delta z\approx dz=0.18`, String.raw`0.18`, String.raw`decimal`, String.raw`incorrect`],
  [String.raw`\Delta z\approx dz=0.17`, String.raw`0.18`, String.raw`decimal`, String.raw`incorrect`],
  [String.raw`\Delta z=1.185422`, String.raw`1.185422`, String.raw`decimal`, String.raw`correct`],
  [String.raw`dz\approx1.108`, String.raw`1.108`, String.raw`decimal`, String.raw`correct`],
  [String.raw`\frac{dy}{dx}=3x^2`, String.raw`3x^2`, String.raw``, String.raw`correct`],
  [String.raw`\frac{dy}{dx}=2x`, String.raw`3x^2`, String.raw``, String.raw`incorrect`],
  [String.raw`\frac{dy}{dx}=13`, String.raw`13`, String.raw`decimal`, String.raw`correct`],
  [String.raw`\frac{dy}{y}=2x`, String.raw`2x`, String.raw``, String.raw`incorrect`],
  [String.raw`\frac{dy}{x}=5`, String.raw`5`, String.raw`decimal`, String.raw`incorrect`],
  [String.raw`\frac{dV}{V}=13\%`, String.raw`\frac{dV}{V}=13\%`, String.raw``, String.raw`correct`],
  [String.raw`L(x,y)=x+y`, String.raw`x+y`, String.raw``, String.raw`correct`],
  [String.raw`L(4.1,0.9)=0.5`, String.raw`0.5`, String.raw`decimal-or-fraction`, String.raw`correct`],
  [String.raw`f(4.1,0.9)\approx0.5`, String.raw`0.5`, String.raw`decimal-or-fraction`, String.raw`correct`],
  [String.raw`f(4.1,0.9)\approx L(4.1,0.9)=0.5`, String.raw`0.5`, String.raw`decimal-or-fraction`, String.raw`incorrect`],
  [String.raw`f(4.1,0.9)\approx0.6065`, String.raw`0.6065`, String.raw`decimal`, String.raw`correct`],
  [String.raw`f(4.1,0.9)=0.6065`, String.raw`0.6065`, String.raw`decimal`, String.raw`correct`],
  [String.raw`E(x,y)=-4(y-2)^2`, String.raw`-4(y-2)^2`, String.raw``, String.raw`correct`],
  [String.raw`\mathbf{n}=\langle-3,-3\rangle`, String.raw`\langle-3,-3\rangle`, String.raw`decimal`, String.raw`correct`],
  [String.raw`\nabla F(-1,-1)=\langle-3,-3\rangle`, String.raw`\langle-3,-3\rangle`, String.raw`decimal`, String.raw`correct`],
  [String.raw`L(x,y,z)=\frac37x+\frac27y+\frac67z`, String.raw`\frac{3}{7}x+\frac{2}{7}y+\frac{6}{7}z`, String.raw``, String.raw`correct`],
  [String.raw`c=12`, String.raw`12`, String.raw`decimal`, String.raw`correct`],
  [String.raw`f(4.1,0.9)\approx0.6`, String.raw`0.6065`, String.raw`decimal`, String.raw`incorrect`],
  [String.raw`\frac{dT}{T}\approx0.3\%`, String.raw`0.3\%`, String.raw`percent`, String.raw`correct`],
  [String.raw`\frac{dy}{y}=x^2`, String.raw`x^2`, String.raw``, String.raw`incorrect`],
]);

gradeRows('the ohm and a micro prefix are units; an unworked volume is not the volume', [
  [String.raw`0.025\ \Omega`, String.raw`0.025`, String.raw`decimal`, String.raw`unit`],
  [String.raw`0.025\Omega`, String.raw`0.025`, String.raw`decimal`, String.raw`unit`],
  [String.raw`0.025 ohms`, String.raw`0.025`, String.raw`decimal`, String.raw`unit`],
  [String.raw`0.025\text{ ohms}`, String.raw`0.025`, String.raw`decimal`, String.raw`unit`],
  [String.raw`0.025\ \text{k}\Omega`, String.raw`0.025`, String.raw`decimal`, String.raw`unit`],
  [String.raw`0.025k\Omega`, String.raw`0.025`, String.raw`decimal`, String.raw`unit`],
  [String.raw`0.025Ω`, String.raw`0.025`, String.raw`decimal`, String.raw`unit`],
  [String.raw`0.025\ \mathrm{K}`, String.raw`0.025`, String.raw`decimal`, String.raw`unit`],
  [String.raw`0.025K`, String.raw`0.025`, String.raw`decimal`, String.raw`incorrect`],
  [String.raw`25^\circ`, String.raw`25`, String.raw`decimal`, String.raw`unit`],
  [String.raw`25°`, String.raw`25`, String.raw`decimal`, String.raw`unit`],
  [String.raw`25^\circ C`, String.raw`25`, String.raw`decimal`, String.raw`unit`],
  [String.raw`25\text{ m/s}`, String.raw`25`, String.raw`decimal`, String.raw`unit`],
  [String.raw`25\ \mu\text{m}`, String.raw`25`, String.raw`decimal`, String.raw`unit`],
  [String.raw`0.03\ \Omega`, String.raw`0.025`, String.raw`decimal`, String.raw`incorrect`],
  [String.raw`\frac{1}{4}\Omega`, String.raw`\frac{1}{4}`, String.raw``, String.raw`unit`],
  [String.raw`dR=0.025\ \Omega`, String.raw`0.025`, String.raw`decimal`, String.raw`unit`],
  [String.raw`\pi\cdot(\frac{40}{\pi})^{2}\cdot\frac{40}{\pi}`, String.raw`\frac{64000}{\pi}`, String.raw`no-like-terms`, String.raw`incorrect`],
  [String.raw`\pi\cdot(\frac{40}{\pi})^{2}\cdot\frac{40}{\pi}`, String.raw`\frac{64000}{\pi^2}`, String.raw`no-like-terms`, String.raw`form`],
  [String.raw`\pi\cdot(\frac{40}{\pi})^{2}\cdot\frac{40}{\pi}`, String.raw`\frac{64000}{\pi}`, String.raw``, String.raw`incorrect`],
  [String.raw`\frac{64000}{\pi}`, String.raw`\frac{64000}{\pi}`, String.raw`no-like-terms`, String.raw`correct`],
  [String.raw`\nabla f(x,y)=i+2j`, String.raw`i+2j`, String.raw`unit-vector-form`, String.raw`correct`],
  [String.raw`1.6(10^{19})`, String.raw`1.6\times10^{19}`, String.raw`scientific-notation`, String.raw`form`],
  [String.raw`0.025\ M\Omega`, String.raw`0.025`, String.raw`decimal`, String.raw`unit`],
  [String.raw`25\mu`, String.raw`25`, String.raw`decimal`, String.raw`incorrect`],
  [String.raw`0.03\text{ k}\Omega`, String.raw`0.025`, String.raw`decimal`, String.raw`incorrect`],
  [String.raw`<u,v>=<1,2>`, String.raw`\langle1,2\rangle`, String.raw``, String.raw`correct`],
  [String.raw`0.025\ k\Omega`, String.raw`0.025`, String.raw`decimal`, String.raw`unit`],
  [String.raw`0.025\ ohms`, String.raw`0.025`, String.raw`decimal`, String.raw`unit`],
]);

gradeRows('a vector named by its components, its gradient or its letter is a label', [
  [String.raw`\langle u,v\rangle=\langle 1,2\rangle`, String.raw`\langle1,2\rangle`, String.raw`decimal`, String.raw`correct`],
  [String.raw`\left\langle u,v\right\rangle=\left\langle 1,2\right\rangle`, String.raw`\langle1,2\rangle`, String.raw`decimal`, String.raw`correct`],
  [String.raw`\langle u,v\rangle=\langle 1,3\rangle`, String.raw`\langle1,2\rangle`, String.raw`decimal`, String.raw`incorrect`],
  [String.raw`\langle x,y,z\rangle=\langle1,2,3\rangle`, String.raw`\langle1,2,3\rangle`, String.raw``, String.raw`correct`],
  [String.raw`\langle x,y,z\rangle=\langle1,2\rangle`, String.raw`\langle1,2\rangle`, String.raw``, String.raw`correct`],
  [String.raw`\langle u,v\rangle=i+2j`, String.raw`\langle1,2\rangle`, String.raw``, String.raw`correct`],
  [String.raw`\langle v,u\rangle=\langle1,2\rangle`, String.raw`\langle1,2\rangle`, String.raw``, String.raw`correct`],
  [String.raw`\langle1,2\rangle=\langle1,2\rangle`, String.raw`\langle1,2\rangle`, String.raw``, String.raw`incorrect`],
  [String.raw`\langle1,2\rangle=\langle u,v\rangle`, String.raw`\langle1,2\rangle`, String.raw``, String.raw`incorrect`],
  [String.raw`\langle u,v\rangle=\langle u,v\rangle`, String.raw`\langle1,2\rangle`, String.raw``, String.raw`form`],
  [String.raw`\langle f_x,f_y\rangle=\langle1,2\rangle`, String.raw`\langle1,2\rangle`, String.raw``, String.raw`correct`],
  [String.raw`\nabla f(x,y)=\langle1,2\rangle`, String.raw`\langle1,2\rangle`, String.raw``, String.raw`correct`],
  [String.raw`\nabla f=\langle1,2\rangle`, String.raw`\langle1,2\rangle`, String.raw``, String.raw`correct`],
  [String.raw`\nabla f(3,4)=\langle1,2\rangle`, String.raw`\langle1,2\rangle`, String.raw``, String.raw`correct`],
  [String.raw`\nabla f(x,y,z)=\langle1,2,3\rangle`, String.raw`\langle1,2,3\rangle`, String.raw``, String.raw`correct`],
  [String.raw`\mathbf{u}=\langle1,2\rangle`, String.raw`\langle1,2\rangle`, String.raw``, String.raw`correct`],
  [String.raw`\vec{u}=\langle1,2\rangle`, String.raw`\langle1,2\rangle`, String.raw``, String.raw`correct`],
  [String.raw`\nabla f(x,y)=\langle1,3\rangle`, String.raw`\langle1,2\rangle`, String.raw``, String.raw`incorrect`],
  [String.raw`\overrightarrow{PQ}=\langle1,2\rangle`, String.raw`\langle1,2\rangle`, String.raw``, String.raw`correct`],
  [String.raw`\langle1,v\rangle=\langle1,2\rangle`, String.raw`\langle1,2\rangle`, String.raw``, String.raw`incorrect`],
  [String.raw`\langle u+1,v\rangle=\langle1,2\rangle`, String.raw`\langle1,2\rangle`, String.raw``, String.raw`incorrect`],
  [String.raw`\langle u,v\rangle=\langle1,2\rangle=\langle1,2\rangle`, String.raw`\langle1,2\rangle`, String.raw``, String.raw`incorrect`],
  [String.raw`\langle u,v\rangle=\nabla\varphi`, String.raw`\langle1,2\rangle`, String.raw``, String.raw`invalid`],
]);

gradeRows('a rate after a right number is a unit; a quotient is not', [
  [String.raw`12 in²/min`, String.raw`12`, String.raw`decimal`, String.raw`unit`],
  [String.raw`12\text{ in}^2/\text{min}`, String.raw`12`, String.raw`decimal`, String.raw`unit`],
  [String.raw`12 in^2/min`, String.raw`12`, String.raw`decimal`, String.raw`unit`],
  [String.raw`12in^{2}/min`, String.raw`12`, String.raw`decimal`, String.raw`unit`],
  [String.raw`12\ \text{in}^2/\text{min}`, String.raw`12`, String.raw`decimal`, String.raw`unit`],
  [String.raw`12 ft/s`, String.raw`12`, String.raw`decimal`, String.raw`unit`],
  [String.raw`12 m/s`, String.raw`12`, String.raw`decimal`, String.raw`unit`],
  [String.raw`12m/s^2`, String.raw`12`, String.raw`decimal`, String.raw`unit`],
  [String.raw`12\text{ in}^2`, String.raw`12`, String.raw`decimal`, String.raw`unit`],
  [String.raw`13 in^2/min`, String.raw`12`, String.raw`decimal`, String.raw`incorrect`],
  [String.raw`13 m/s`, String.raw`12`, String.raw`decimal`, String.raw`incorrect`],
  [String.raw`12x/y`, String.raw`12`, String.raw`decimal`, String.raw`incorrect`],
  [String.raw`12/x`, String.raw`12`, String.raw`decimal`, String.raw`incorrect`],
  [String.raw`12/min`, String.raw`12`, String.raw`decimal`, String.raw`incorrect`],
  [String.raw`12/4`, String.raw`12`, String.raw`decimal`, String.raw`incorrect`],
  [String.raw`\frac{dA}{dt}=12\text{ in}^2/\text{min}`, String.raw`12`, String.raw`decimal`, String.raw`unit`],
]);

gradeRows('a unit after a constant, a flat derivative label, a list in one pair of parentheses', [
  [String.raw`\frac{121\pi}{4}\approx95\text{ cm}^2`, String.raw`\frac{121\pi}{4}`, 'single-term', 'form'],
  [String.raw`\frac{64000}{\pi}\text{ cm}^3`, String.raw`\frac{64000}{\pi}`, String.raw`no-like-terms`, String.raw`unit`, String.raw``],
  [String.raw`\frac{64,000}{\pi}\text{ cm}^3`, String.raw`\frac{64000}{\pi}`, String.raw`single-fraction`, String.raw`unit`, String.raw``],
  [String.raw`\frac{64000}{\pi}\text{ cm}^3`, String.raw`\frac{64000}{\pi}`, String.raw`single-fraction`, String.raw`unit`, String.raw``],
  [String.raw`\frac{6400}{\pi}\text{ cm}^3`, String.raw`\frac{64000}{\pi}`, String.raw`single-fraction`, String.raw`incorrect`, String.raw``],
  [String.raw`\frac{64000}{\pi} cm^3`, String.raw`\frac{64000}{\pi}`, String.raw`single-fraction`, String.raw`unit`, String.raw``],
  [String.raw`V=\frac{64000}{\pi}\text{ cm}^3`, String.raw`\frac{64000}{\pi}`, String.raw`single-fraction`, String.raw`unit`, String.raw``],
  [String.raw`\pi(\frac{40}{\pi})^{2}\cdot40\text{ cm}^3`, String.raw`\frac{64000}{\pi}`, String.raw`single-fraction`, String.raw`form`, String.raw``],
  [String.raw`80\pi\text{ cm}^3/\text{s}`, String.raw`80\pi`, String.raw``, String.raw`unit`, String.raw``],
  [String.raw`80\pi cm^3/s`, String.raw`80\pi`, String.raw``, String.raw`unit`, String.raw``],
  [String.raw`80\pi\ \text{m}`, String.raw`80\pi`, String.raw`exact`, String.raw`unit`, String.raw``],
  [String.raw`70\pi\text{ cm}^3`, String.raw`80\pi`, String.raw``, String.raw`incorrect`, String.raw``],
  [String.raw`80\text{ cm}^3`, String.raw`80\pi`, String.raw``, String.raw`incorrect`, String.raw``],
  [String.raw`2\sqrt{3}\text{ m}`, String.raw`2\sqrt{3}`, String.raw`simplified-radical`, String.raw`unit`, String.raw``],
  [String.raw`3\sqrt{3}\text{ m}`, String.raw`2\sqrt{3}`, String.raw`simplified-radical`, String.raw`incorrect`, String.raw``],
  [String.raw`2e\text{ m}`, String.raw`2e`, String.raw``, String.raw`unit`, String.raw``],
  [String.raw`e^{2}\text{ m}`, String.raw`e^{2}`, String.raw``, String.raw`unit`, String.raw``],
  [String.raw`80\pi x`, String.raw`80\pi`, String.raw``, String.raw`form`, String.raw``],
  [String.raw`80\pi r^2`, String.raw`80\pi`, String.raw``, String.raw`form`, String.raw``],
  [String.raw`80\pi`, String.raw`80\pi`, String.raw``, String.raw`correct`, String.raw``],
  [String.raw`2\sqrt{3}m`, String.raw`2\sqrt{3}`, String.raw``, String.raw`form`, String.raw``],
  [String.raw`\pi r^2h`, String.raw`80\pi`, String.raw``, String.raw`form`, String.raw``],
  [String.raw`251.33\text{ cm}^3`, String.raw`80\pi`, String.raw``, String.raw`incorrect`, String.raw``],
  [String.raw`\ln2\text{ hours}`, String.raw`\ln2`, String.raw``, String.raw`unit`, String.raw``],
  [String.raw`2\pi\Omega`, String.raw`2\pi`, String.raw``, String.raw`unit`, String.raw``],
  [String.raw`2x\text{ m}`, String.raw`2x`, String.raw``, String.raw`incorrect`, String.raw``],
  [String.raw`45^\circ`, String.raw`\frac{\pi}{4}`, String.raw``, String.raw`correct`, String.raw``],
  [String.raw`45^\circ`, String.raw`\frac{\pi}{4}`, String.raw`radians`, String.raw`form`, String.raw``],
  [String.raw`dS/dt=12`, String.raw`12`, String.raw`decimal`, String.raw`correct`, String.raw``],
  [String.raw`dz/dt=2t`, String.raw`2t`, String.raw``, String.raw`correct`, String.raw``],
  [String.raw`d^2y/dx^2=6x`, String.raw`6x`, String.raw``, String.raw`correct`, String.raw``],
  [String.raw`dy/dx=5`, String.raw`5`, String.raw`decimal`, String.raw`correct`, String.raw``],
  [String.raw`dz/dt=3t`, String.raw`2t`, String.raw``, String.raw`incorrect`, String.raw``],
  [String.raw`dy/dx=\frac{x}{y}`, String.raw`\frac{x}{y}`, String.raw``, String.raw`correct`, String.raw``],
  [String.raw`dS/dt=12`, String.raw`dS/dt=12`, String.raw``, String.raw`correct`, String.raw``],
  [String.raw`dy/dx=2x`, String.raw`\frac{dy}{dx}=2x`, String.raw``, String.raw`incorrect`, String.raw``],
  [String.raw`(2,2,1)`, String.raw`1,2,2`, String.raw``, String.raw`correct`, String.raw`unordered`],
  [String.raw`(1,2,2)`, String.raw`1,2,2`, String.raw``, String.raw`correct`, String.raw`unordered`],
  [String.raw`\left(2,2,1\right)`, String.raw`1,2,2`, String.raw`decimal`, String.raw`correct`, String.raw`unordered`],
  [String.raw`[2,2,1]`, String.raw`1,2,2`, String.raw``, String.raw`correct`, String.raw`unordered`],
  [String.raw`\{2,2,1\}`, String.raw`1,2,2`, String.raw``, String.raw`invalid`, String.raw`unordered`],
  [String.raw`(2,2,2)`, String.raw`1,2,2`, String.raw``, String.raw`incorrect`, String.raw`unordered`],
  [String.raw`\langle2,2,1\rangle`, String.raw`1,2,2`, String.raw``, String.raw`invalid`, String.raw`unordered`],
  [String.raw`(2,1)`, String.raw`1,2`, String.raw``, String.raw`form`, String.raw`unordered`],
  [String.raw`(1,2)`, String.raw`1,2`, String.raw``, String.raw`form`, String.raw``],
  [String.raw`(2,1)`, String.raw`1,2`, String.raw``, String.raw`incorrect`, String.raw``],
  [String.raw`(1),(2)`, String.raw`1,2`, String.raw``, String.raw`correct`, String.raw`unordered`],
  [String.raw`2,1`, String.raw`(1,2)`, String.raw``, String.raw`incorrect`, String.raw``],
  [String.raw`1,2`, String.raw`(1,2)`, String.raw``, String.raw`correct`, String.raw``],
  [String.raw`12\frac{\text{in}^2}{\text{min}}`, String.raw`12`, String.raw`decimal`, String.raw`unit`, String.raw``],
  [String.raw`12\frac{in^2}{min}`, String.raw`12`, String.raw`decimal`, String.raw`unit`, String.raw``],
  [String.raw`\frac{12in^2}{min}`, String.raw`12`, String.raw`decimal`, String.raw`unit`, String.raw``],
  [String.raw`\frac{12\text{ in}^2}{\text{min}}`, String.raw`12`, String.raw`decimal`, String.raw`unit`, String.raw``],
  [String.raw`\frac{25m}{s}`, String.raw`25`, String.raw`decimal`, String.raw`unit`, String.raw``],
  [String.raw`\frac{13in^2}{min}`, String.raw`12`, String.raw`decimal`, String.raw`incorrect`, String.raw``],
  [String.raw`\frac{12x}{y}`, String.raw`12`, String.raw`decimal`, String.raw`incorrect`, String.raw``],
  [String.raw`\frac{1066\pi cm^3}{3 min}`, String.raw`\frac{1066\pi}{3}`, String.raw``, String.raw`form`, String.raw``],
  [String.raw`\frac{1066\pi}{3}\text{ cm}^3/\text{min}`, String.raw`\frac{1066\pi}{3}`, String.raw``, String.raw`unit`, String.raw``],
  [String.raw`\frac{1066\pi}{3}\frac{cm^3}{min}`, String.raw`\frac{1066\pi}{3}`, String.raw``, String.raw`unit`, String.raw``],
  [String.raw`\frac{1742\pi}{3}\text{ cm}^3/\text{min}`, String.raw`\frac{1066\pi}{3}`, String.raw``, String.raw`incorrect`, String.raw``],
  [String.raw`\frac{4\pi cm^3}{s}`, String.raw`4\pi`, String.raw``, String.raw`unit`, String.raw``],
  [String.raw`4\pi\,cm^3`, String.raw`4\pi`, String.raw``, String.raw`unit`, String.raw``],
  [String.raw`4\pi m`, String.raw`4\pi`, String.raw``, String.raw`form`, String.raw``],
  [String.raw`2\pi rh`, String.raw`2\pi`, String.raw``, String.raw`form`, String.raw``],
  [String.raw`\sin2`, String.raw`\sin2`, String.raw``, String.raw`correct`, String.raw``],
  [String.raw`[1,2)`, String.raw`1,2`, String.raw``, String.raw`incorrect`, String.raw`unordered`],
  [String.raw`(\sqrt{3},-1,\pi)`, String.raw`\pi,\sqrt{3},-1`, String.raw``, String.raw`correct`, String.raw`unordered`],
  [String.raw`(3,2,1)`, String.raw`1,2,3`, String.raw``, String.raw`incorrect`, String.raw``],
  [String.raw`(1,2,3)`, String.raw`1,2,3`, String.raw``, String.raw`correct`, String.raw``],
  [String.raw`(2,2,2+(-1))`, String.raw`1,2,2`, String.raw`decimal`, String.raw`form`, String.raw`unordered`],
  [String.raw`(1,2,3)`, String.raw`(1,2,3)`, String.raw``, String.raw`correct`, String.raw``],
  [String.raw`(1,2,3)`, String.raw`\langle1,2,3\rangle`, String.raw``, String.raw`form`, String.raw``],
  [String.raw`(1,2)`, String.raw`[1,2]`, String.raw``, String.raw`incorrect`, String.raw``],
  [String.raw`(1,2)`, String.raw`x=1,x=2`, String.raw``, String.raw`incorrect`, String.raw`unordered`],
  [String.raw`((0,0),(1,1))`, String.raw`(0,0),(1,1)`, String.raw``, String.raw`incorrect`, String.raw`unordered`],
  [String.raw`(1,234)`, String.raw`1234`, String.raw``, String.raw`incorrect`, String.raw``],
  [String.raw`12\text{ in}^2/\text{min}`, String.raw`12`, String.raw`decimal`, String.raw`unit`, String.raw``],
  [String.raw`\frac{dA}{dt}=12\text{ in}^2/\text{min}`, String.raw`12`, String.raw`decimal`, String.raw`unit`, String.raw``],
  [String.raw`\frac{dy}{dx}=3x^2`, String.raw`3x^2`, String.raw``, String.raw`correct`, String.raw``],
]);
test('the sentences of a constant with a unit and of a pair in parentheses', async () => {
  const { WRAPPED_PAIR_FEEDBACK } = await import('./check-answer.mjs');
  assert.equal(describeFormFeedback('(2,1)', undefined, '1,2'), WRAPPED_PAIR_FEEDBACK);
  assert.notEqual(describeFormFeedback(R`\pi(\frac{40}{\pi})^2\cdot40\text{ cm}^3`, 'single-fraction', R`\frac{64000}{\pi}`), NUMBER_KEY_FEEDBACK);
});

test('a bound equal in another trigonometric writing is the same bound of a chained inequality', () => {
  const R = String.raw;
  const polar = R`0\le r\le\tan\theta\sec\theta`;
  for (const [typed, key, verdict] of [
    [R`0\le r\le\frac{\sin\theta}{\cos^2\theta}`, polar, 'correct'],
    [R`0\le r\le\frac{\tan\theta}{\cos\theta}`, polar, 'correct'],
    [R`\frac{\sin\theta}{\cos^2\theta}\ge r\ge0`, polar, 'correct'],
    [R`0\le r\le\frac{4}{\csc\theta}`, R`0\le r\le4\sin\theta`, 'correct'],
    [R`r\le\frac{4}{\csc\theta}`, R`r\le4\sin\theta`, 'correct'],
    [R`0\le r<\frac{4}{\csc\theta}`, R`0\le r<4\sin\theta`, 'correct'],
    // Another bound, another variable, another sign, a swapped or missing link.
    [R`0\le r\le\frac{4}{\sec\theta}`, R`0\le r\le4\sin\theta`, 'incorrect'],
    [R`1\le r\le\frac{\sin\theta}{\cos^2\theta}`, polar, 'incorrect'],
    [R`0\le s\le\frac{\sin\theta}{\cos^2\theta}`, polar, 'incorrect'],
    [R`0<r<\frac{\sin\theta}{\cos^2\theta}`, polar, 'incorrect'],
    [R`0\le r<\frac{\sin\theta}{\cos^2\theta}`, polar, 'incorrect'],
    [R`1\le r<\frac{4}{\csc\theta}`, R`0\le r<4\sin\theta`, 'incorrect'],
    [R`\frac{\sin\theta}{\cos^2\theta}\le r\le0`, polar, 'incorrect'],
    [R`r\ge\frac{4}{\csc\theta}`, R`r\le4\sin\theta`, 'incorrect'],
    [R`r\le\frac{\sin\theta}{\cos^2\theta}`, polar, 'incorrect'],
    [R`\frac{\sin\theta}{\cos^2\theta}`, polar, 'incorrect'],
  ]) for (const variables of [undefined, 'real']) assert.equal(checkAnswer(typed, key, { variables }), verdict, `${typed} | ${key}`);
  assert.equal(checkAnswer(R`0\le\theta\le\pi,0\le r\le\frac{4}{\csc\theta}`, R`0\le r\le4\sin\theta,0\le\theta\le\pi`, { mode: 'unordered', variables: 'real' }), 'correct');
});

/** Rows of [response, key, options, verdict], graded under both rules for a variable. */
const gradesAs = (rows) => {
  for (const [typed, key, options, verdict] of rows) {
    for (const variables of [undefined, 'real']) {
      assert.equal(checkAnswer(typed, key, { ...options, variables }), verdict, `${typed} | ${key} | ${JSON.stringify(options)}`);
    }
  }
};

test('φ is a letter, never the golden ratio, and a bracket after θ, φ or ρ ends a bare argument', () => {
  const R = String.raw;
  const spherical = R`\rho\sin\varphi(\cos\theta+\sin\theta)`;
  gradesAs([
    [R`\rho\sin\varphi\cos\theta+\rho\sin\varphi\sin\theta`, spherical, {}, 'correct'],
    [R`\rho\sin\phi\cos\theta+\rho\sin\phi\sin\theta`, spherical, {}, 'correct'],
    [R`\rho(\sin\varphi\cos\theta+\sin\varphi\sin\theta)`, spherical, {}, 'correct'],
    [R`\sin\varphi\cos\theta+\sin\varphi`, R`\sin\varphi(\cos\theta+1)`, {}, 'correct'],
    [R`\cos\theta\cos\varphi+\cos\theta`, R`\cos\theta(\cos\varphi+1)`, {}, 'correct'],
    [R`\theta\sin\rho+\sin\rho`, R`\sin\rho(\theta+1)`, {}, 'correct'],
    [R`x\sin2\theta+\sin2\theta`, R`\sin2\theta(x+1)`, {}, 'correct'],
    [R`\sin(\varphi(\cos\theta+1))`, R`\sin\varphi(\cos\theta+1)`, {}, 'incorrect'],
    [R`\rho\sin\theta(\cos\varphi+\sin\varphi)`, spherical, {}, 'incorrect'],
    [R`1.618033988749895`, R`\varphi`, {}, 'incorrect'],
    [R`\frac{1+\sqrt{5}}{2}\cos\theta`, R`\varphi\cos\theta`, {}, 'incorrect'],
    // A phase keeps the bracket: \pi and \omega are not on the list.
    [R`\sin(\pi x-\pi)`, R`\sin\pi(x-1)`, {}, 'correct'],
    [R`\cos(\omega t-\omega)`, R`\cos\omega(t-1)`, {}, 'correct'],
  ]);
});

test('a bracket after numerals alone is the argument, or the factor the key has', () => {
  const R = String.raw;
  const key = R`\frac{3}{4}\ln(\frac{5}{3})+2(\ln2)^{2}-\ln2`;
  gradesAs([
    [R`\ln2(2\ln2-1)+\frac34\ln\frac53`, key, { form: 'exact' }, 'correct'],
    [R`\ln2\left(2\ln2-1\right)+\frac34\ln\left(\frac53\right)`, key, { form: 'exact' }, 'correct'],
    [R`\ln2(2\ln2+1)+\frac34\ln\frac53`, key, { form: 'exact' }, 'incorrect'],
    // The argument, where the key has it.
    [R`\ln2(2\ln2-1)`, R`\ln(2(2\ln(2)-1))`, { form: 'exact' }, 'correct'],
    [R`\ln2(x+1)`, R`\ln(2x+2)`, {}, 'correct'],
    [R`\ln2(x+1)`, R`(x+1)\ln(2)`, {}, 'correct'],
    [R`\sin2(x+1)`, R`\sin(2x+2)`, {}, 'correct'],
    [R`\sin2(x+1)`, R`(x+1)\sin(2)`, {}, 'correct'],
    [R`\ln3(x+1)`, R`(x+1)\ln(2)`, {}, 'incorrect'],
    // Written with its own parentheses, a wrong argument is never the product.
    [R`\ln(2(2\ln2-1))`, R`2(\ln2)^{2}-\ln2`, { form: 'exact' }, 'incorrect'],
    [R`\sin(2(x+1))`, R`(x+1)\sin(2)`, {}, 'incorrect'],
  ]);
});

test("the Jacobian's own quotient is a label", () => {
  const R = String.raw;
  gradesAs([
    [R`\frac{\partial(x,y)}{\partial(u,v)}=\frac32`, R`\frac{3}{2}`, { form: 'decimal-or-fraction' }, 'correct'],
    [R`\frac{\partial\left(x,y\right)}{\partial\left(u,v\right)}=2uv`, '2uv', {}, 'correct'],
    [R`\frac{\partial(x,y,z)}{\partial(\rho,\theta,\varphi)}=2`, '2', { form: 'decimal' }, 'correct'],
    [R`\partial(x,y)/\partial(u,v)=2uv`, '2uv', {}, 'correct'],
    [R`\frac{\partial(x,y)}{\partial(u,v)}=2u`, '2uv', {}, 'incorrect'],
    [R`\frac{\partial(x,y,z)}{\partial(u,v,w)}=-2`, '2', { form: 'decimal' }, 'incorrect'],
    [R`\frac{\partial(x,y)}{\partial(u,v)}=1+1`, '2', { form: 'decimal' }, 'form'],
    // No label: nothing after it, letters that do not pair, a key that is an equation.
    [R`\frac{\partial(x,y)}{\partial(u,v)}`, '2uv', {}, 'incorrect'],
    [R`\frac{\partial(x,y)}{\partial(u,v,w)}=2uv`, '2uv', {}, 'incorrect'],
    [R`\frac{\partial(x,y)}{\partial(u,v)}=2uv`, 'w=2uv', {}, 'incorrect'],
  ]);
});

test("a center's coordinates may carry its labels, each with its own value", () => {
  const R = String.raw;
  const pair = R`(\frac{12}{5},\frac{6}{5})`;
  const form = { form: 'decimal-or-fraction' };
  gradesAs([
    [R`\bar{x}=2.4,\bar{y}=1.2`, pair, form, 'correct'],
    [R`\overline{x}=\frac{12}{5},\overline{y}=\frac65`, pair, form, 'correct'],
    [R`\bar{y}=1.2,\bar{x}=2.4`, pair, form, 'correct'],
    [R`x_c=2.4,y_{cm}=1.2`, pair, form, 'correct'],
    ['xbar=2.4,ybar=1.2', pair, form, 'correct'],
    [R`\left(\bar{x},\bar{y}\right)=\left(2.4,1.2\right)`, pair, form, 'correct'],
    [R`(x_{c},y_{c})=(2.4,1.2)`, pair, form, 'correct'],
    [R`(\bar{y},\bar{x})=(1.2,2.4)`, pair, form, 'correct'],
    [R`x_c=\frac4\pi,y_c=\frac4\pi,z_c=\frac23`, R`(\frac{4}{\pi},\frac{4}{\pi},\frac{2}{3})`, { form: 'no-like-terms' }, 'correct'],
    [R`(\bar{x},\bar{y})=(\frac{24}{10},1.2)`, pair, { form: 'lowest-terms' }, 'form'],
    [R`\bar{x}=1.2,\bar{y}=2.4`, pair, form, 'incorrect'],
    [R`(\bar{y},\bar{x})=(2.4,1.2)`, pair, form, 'incorrect'],
    [R`(\bar{x},\bar{y})=(2.4,1.3)`, pair, form, 'incorrect'],
    [R`(x_c,x_c)=(2.4,1.2)`, pair, form, 'incorrect'],
    [R`(x,y,z)=(2.4,1.2)`, pair, form, 'incorrect'],
    [R`\bar{x}=2.4`, '2.4', { form: 'decimal' }, 'correct'],
    [R`\bar{x}=2.5`, '2.4', { form: 'decimal' }, 'incorrect'],
    [R`\bar{x}=1.2+1.2`, '2.4', { form: 'decimal' }, 'form'],
  ]);
});

test('a list typed with its names is read by the names', () => {
  const R = String.raw;
  const key = R`\frac{243}{10},\frac{486}{5},\frac{243}{2}`;
  const form = { form: 'decimal-or-fraction' };
  const asked = { ...form, question: 'Find the moments of inertia. Enter $I_x,$ $I_y,$ and $I_0,$ in that order, separated by commas.' };
  const points = { form: 'decimal', question: 'Enter $T(1,0),$ $T(0,1),$ and $T(1,1),$ in that order, as points separated by commas.' };
  const images = '(2,1),(-1,2),(1,3)';
  gradesAs([
    [R`I_{0}=121.5,I_{x}=24.3,I_{y}=97.2`, key, form, 'correct'],
    [R`I_{0}=121.5,I_{x}=24.3,I_{y}=97.2`, key, asked, 'correct'],
    [R`I_x=24.3,I_y=97.2,I_0=121.5`, key, asked, 'correct'],
    [R`I_x=24.3,I_y=97.2,I_0=121.5`, '121.5,24.3,97.2', { form: 'decimal', question: 'Enter $I_0,$ $I_x,$ and $I_y,$ in that order.' }, 'correct'],
    // The right numbers under the wrong names, once the question has named them.
    [R`I_y=24.3,I_x=97.2,I_0=121.5`, key, asked, 'incorrect'],
    [R`I_x=24.3,I_y=97.2,I_0=121.6`, key, asked, 'incorrect'],
    [R`I_x=24.3,I_y=97.2`, key, asked, 'incorrect'],
    ['T(1,0)=(2,1),T(0,1)=(-1,2),T(1,1)=(1,3)', images, { form: 'decimal' }, 'correct'],
    [R`T\left(0,1\right)=\left(-1,2\right),T\left(1,0\right)=\left(2,1\right),T\left(1,1\right)=\left(1,3\right)`, images, points, 'correct'],
    ['T(0,1)=(2,1),T(1,0)=(-1,2),T(1,1)=(1,3)', images, points, 'incorrect'],
    // A key that lists equations keeps its own reading.
    ['x=2,y=3', 'x=2,y=3', {}, 'correct'],
    ['x=3,y=2', 'x=2,y=3', { mode: 'unordered' }, 'incorrect'],
  ]);
});

test('an event, a density, a pair of letters, and an inverse transformation are labels', () => {
  const R = String.raw;
  const point = R`(\frac{x-2y}{3},\frac{x+y}{3})`;
  const equations = R`u=\frac{x-2y}{3},v=\frac{x+y}{3}`;
  const unordered = { mode: 'unordered' };
  gradesAs([
    [R`P[X+Y\le6]=0.45`, '0.45', { form: 'decimal' }, 'correct'],
    [R`P\left\lbrack X+Y\le6\right\rbrack=.45`, '0.45', { form: 'decimal' }, 'correct'],
    [R`P(X+Y\le6)\approx0.45`, '0.45', { form: 'decimal' }, 'correct'],
    [R`P(X\le10,Y\ge5)=\frac{11}{39}`, R`\frac{11}{39}`, { form: 'decimal-or-fraction' }, 'correct'],
    [R`P(X\le10,Y\ge5)=\frac{11}{38}`, R`\frac{11}{39}`, { form: 'decimal-or-fraction' }, 'incorrect'],
    [R`P(X\le6)=2\cdot0.225`, '0.45', { form: 'decimal' }, 'form'],
    [R`X+Y\le6`, '6', { form: 'decimal' }, 'incorrect'],
    [R`\rho(x,y,z)=x^2+y^2`, 'x^{2}+y^{2}', {}, 'correct'],
    [R`\rho(x,y,z)=x^2-y^2`, 'x^{2}+y^{2}', {}, 'incorrect'],
    [R`\rho(x,y,z)`, 'x^{2}+y^{2}', {}, 'incorrect'],
    [R`(u,v)=(\frac{x-2y}{3},\frac{x+y}{3})`, point, {}, 'correct'],
    [R`(x,y)=(2u+v,3v)`, '(2u+v,3v)', {}, 'correct'],
    [R`T^{-1}=(\frac{x-2y}{3},\frac{x+y}{3})`, point, {}, 'correct'],
    [R`T^{-1}=(\frac{x+y}{3},\frac{x-2y}{3})`, point, {}, 'incorrect'],
    [R`(v,u)=(\frac{x-2y}{3},\frac{x+y}{3})`, point, {}, 'incorrect'],
    [R`T^{-1}(x,y)=(\frac{x-2y}{3},\frac{x+y}{3})`, equations, unordered, 'correct'],
    [R`T^{-1}(x,y)=(\frac{x+y}{3},\frac{x-2y}{3})`, equations, unordered, 'incorrect'],
    [R`(v,u)=(\frac{x+y}{3},\frac{x-2y}{3})`, equations, unordered, 'correct'],
    [R`(v,u)=(\frac{x-2y}{3},\frac{x+y}{3})`, equations, unordered, 'incorrect'],
    // An answer that is itself an equation or a relation is never cut.
    [R`x^2+y^2=4`, '4', { form: 'decimal' }, 'incorrect'],
    [R`x+y\le6`, R`x+y\le6`, {}, 'correct'],
  ]);
  assert.equal(checkFormAsGraded(R`P[X+Y\le6]=0.45`, 'decimal', '0.45'), true);
});

test('a hyperbolic identity in 1/u is not refused for the rounding of large values', () => {
  const R = String.raw;
  const key = R`\frac{2vw}{u^{2}}`;
  gradesAs([
    [R`\frac{2vw}{u^2}(\cosh^2(\frac1u)-\sinh^2(\frac1u))`, key, {}, 'correct'],
    [R`\frac{2vw}{u^2}\cosh^2(\frac1u)-\frac{2vw}{u^2}\sinh^2(\frac1u)`, key, {}, 'correct'],
    [R`\frac{2vw}{u^2}(\cosh^2(\frac1u)-1.001\sinh^2(\frac1u))`, key, {}, 'incorrect'],
    [R`\frac{2vw}{u^2}(\cosh^2(\frac1u)-\sinh^2(\frac1u)+0.001)`, key, {}, 'incorrect'],
    [R`\frac{2vw}{u^2}(\cosh^2(\frac1u)+\sinh^2(\frac1u))`, key, {}, 'incorrect'],
    [R`\cosh^2(\frac1u)-\sinh^2(\frac1u)`, '1+u', {}, 'incorrect'],
  ]);
});

test('a form reads each bound of an inequality by itself, and each member of a list of them', () => {
  const R = String.raw;
  const plane = R`0\le x\le9-r^{2}`;
  const cone = R`0\le z\le r\cos\theta+3`;
  const form = { form: 'no-like-terms' };
  gradesAs([
    [plane, plane, form, 'correct'],
    [cone, cone, form, 'correct'],
    [R`9-r^2\ge x\ge0`, plane, form, 'correct'],
    [R`3+r\cos\theta\ge z\ge0`, cone, form, 'correct'],
    [R`0\le x\le10-1-r^{2}`, plane, form, 'form'],
    [R`10-1-r^{2}\ge x\ge0`, plane, form, 'form'],
    [R`0+0\le x\le9-r^{2}`, plane, form, 'form'],
    [R`0\le x\le9-r^{2}+0`, plane, form, 'form'],
    [R`0\le x\le9-2r^{2}+r^{2}`, plane, form, 'form'],
    [R`0\le x\le8-r^{2}`, plane, form, 'incorrect'],
    [R`0<x<9-r^{2}`, plane, form, 'incorrect'],
    // Two bounds with a constant each are two expressions, not like terms.
    [R`1\le x\le9-r^{2}`, R`1\le x\le9-r^{2}`, form, 'correct'],
    [R`1\le x\le10-1-r^{2}`, R`1\le x\le9-r^{2}`, form, 'form'],
    [R`2-1\le x\le9-r^{2}`, R`1\le x\le9-r^{2}`, form, 'form'],
    [R`9-3r^{2}\le z\le20-r^{2}`, R`9-3r^{2}\le z\le20-r^{2}`, form, 'correct'],
    [R`x\le y\le2x+3x`, R`x\le y\le5x`, form, 'form'],
    // One relation, and numeral bounds, which had their own reading.
    [R`y\le9-r^{2}`, R`y\le9-r^{2}`, form, 'correct'],
    [R`y\le10-1-r^{2}`, R`y\le9-r^{2}`, form, 'form'],
    [R`0\le x\le1+\sqrt{2}`, R`0\le x\le1+\sqrt{2}`, form, 'correct'],
    // A list of two chains, in order and not.
    [`${plane},${cone}`, `${plane},${cone}`, form, 'correct'],
    [`${cone},${plane}`, `${plane},${cone}`, { ...form, mode: 'unordered' }, 'correct'],
    [R`0\le x\le10-1-r^{2},0\le z\le r\cos\theta+3`, `${plane},${cone}`, form, 'form'],
    // The other forms that read one expression.
    ...['simplified-radical', 'expanded', 'distributed'].map((token) => [plane, plane, { form: token }, 'correct']),
    ...['single-term', 'expanded'].map((token) => [R`0\le x\le r^{2}`, R`0\le x\le r^{2}`, { form: token }, 'correct']),
    [R`0\le x\le r\sqrt{8}`, R`0\le x\le2r\sqrt{2}`, { form: 'simplified-radical' }, 'form'],
    [R`0\le x\le r(r+1)`, R`0\le x\le r^{2}+r`, { form: 'expanded' }, 'form'],
    [R`0\le x\le r^{2}+r^{2}`, R`0\le x\le2r^{2}`, { form: 'single-term' }, 'form'],
  ]);
});

test('a label that names the inverse of the Jacobian asked is another quantity', () => {
  const R = String.raw;
  const inverse = R`\frac{\partial(u,v)}{\partial(x,y)}=\frac32`;
  const asked = R`\frac{\partial(x,y)}{\partial(u,v)}=\frac32`;
  const key = R`\frac{3}{2}`;
  const form = 'decimal-or-fraction';
  const both = R`Find the Jacobian $J(u,v)=\frac{\partial(x,y)}{\partial(u,v)}$ of $T.$ Enter $J.$`;
  const quotient = R`Find $\frac{\partial(x,y)}{\partial(u,v)}.$`;
  const letter = 'Find $J(u,v).$';
  gradesAs([
    ...[both, quotient, letter].flatMap((question) => [
      [inverse, key, { form, question }, 'incorrect'],
      [asked, key, { form, question }, 'correct'],
      [R`J=\frac32`, key, { form, question }, 'correct'],
      [R`\frac32`, key, { form, question }, 'correct'],
    ]),
    [R`\frac{\partial\left(u,v\right)}{\partial\left(x,y\right)}=1.5`, key, { form, question: both }, 'incorrect'],
    [R`\partial(u,v)/\partial(x,y)=1.5`, key, { form, question: both }, 'incorrect'],
    [R`\frac{\partial(u,v)}{\partial(x,y)}=1+\frac12`, key, { form, question: both }, 'incorrect'],
    // The inverse is what some questions ask.
    [inverse, key, { form, question: R`Find $\frac{\partial(u,v)}{\partial(x,y)}.$` }, 'correct'],
    [asked, key, { form, question: R`Find $\frac{\partial(u,v)}{\partial(x,y)}.$` }, 'incorrect'],
    [R`\frac{\partial(\rho,\theta,\varphi)}{\partial(x,y,z)}=2`, '2', { question: R`Find $\frac{\partial(x,y,z)}{\partial(\rho,\theta,\phi)}.$` }, 'incorrect'],
    [R`\frac{\partial(x,y,z)}{\partial(\rho,\theta,\varphi)}=2`, '2', { question: R`Find $\frac{\partial(x,y,z)}{\partial(\rho,\theta,\phi)}.$` }, 'correct'],
    // Named both ways or not at all, the question does not say which.
    [inverse, key, { form, question: R`Given $\frac{\partial(x,y)}{\partial(u,v)}=\frac23,$ find $\frac{\partial(u,v)}{\partial(x,y)}.$` }, 'correct'],
    [inverse, key, { form, question: 'Find the Jacobian of $T.$' }, 'correct'],
    [inverse, key, { form }, 'correct'],
  ]);
});

test('a list typed with the names its pin gives is read by name, whatever the name', () => {
  const R = String.raw;
  const pinOf = (names) => `Find them. Enter ${names.map((name) => `$${name},$`).join(' ')} in that order, separated by commas.`;
  // Calculus Volume 3 §5.6, exercises 309a, 319a, 323b and 325a, on their keys and pins.
  const items = [
    [['M_x', 'M_y'], [R`\frac{81}{5}`, R`\frac{162}{5}`], 'decimal-or-fraction'],
    [['I_x', 'I_y', 'I_0'], [R`\frac{243}{10}`, R`\frac{486}{5}`, R`\frac{243}{2}`], 'decimal-or-fraction'],
    [['R_x', 'R_y', 'R_0'], [R`\frac{3\sqrt{21}}{7}`, R`\frac{6\sqrt{21}}{7}`, R`\frac{3\sqrt{105}}{7}`], 'exact'],
    [['I_x', 'I_y', 'I_0'], ['88', '1560', '1648'], 'decimal'],
    // Every other kind of name.
    ...[['x', 'y'], [R`\rho`, R`\theta`], [R`\bar{x}`, R`\bar{y}`], [R`\overline{x}`, R`\overline{y}`], [R`\hat{x}`, R`\hat{y}`],
      ['M_{xy}', 'M_{xz}'], [R`\sigma_x`, R`\sigma_y`], [R`I_\theta`, R`I_\rho`], ['m', R`\bar{x}`], ['f_x(2,-2)', 'f_y(2,-2)'],
      [R`\frac{\partial z}{\partial x}`, R`\frac{\partial z}{\partial y}`]].map((names) => [names, ['2', '5'], 'decimal']),
  ];
  for (const [names, values, form] of items) {
    const key = values.join(',');
    const options = { form, question: pinOf(names) };
    const own = names.map((name, i) => `${name}=${values[i]}`);
    const swapped = names.map((name, i) => `${name}=${values[i === 0 ? 1 : i === 1 ? 0 : i]}`);
    gradesAs([
      [key, key, options, 'correct'],
      [[values[1], values[0], ...values.slice(2)].join(','), key, options, 'incorrect'],
      [own.join(','), key, options, 'correct'],
      [[...own].reverse().join(','), key, options, 'correct'],
      [swapped.join(','), key, options, 'incorrect'],
      [[...swapped].reverse().join(','), key, options, 'incorrect'],
    ]);
  }
  gradesAs([
    [R`\bar{x}=2,\overline{y}=5`, '2,5', { question: pinOf([R`\overline{x}`, R`\overline{y}`]) }, 'correct'],
    ['M_y=4+1,M_x=2', '2,5', { form: 'decimal', question: pinOf(['M_x', 'M_y']) }, 'form'],
    // A name the pin does not give: the order typed, as before.
    ['a=2,b=5', '2,5', { question: pinOf(['x', 'y']) }, 'correct'],
    ['a=5,b=2', '2,5', { question: pinOf(['x', 'y']) }, 'incorrect'],
  ]);
});

test('a key that carries its names takes them in any order', () => {
  const R = String.raw;
  gradesAs([
    ['M_x=81,M_y=162', 'M_x=81,M_y=162', { form: 'decimal' }, 'correct'],
    ['M_y=162,M_x=81', 'M_x=81,M_y=162', { form: 'decimal' }, 'correct'],
    ['M_y=81,M_x=162', 'M_x=81,M_y=162', { form: 'decimal' }, 'incorrect'],
    ['M_x=162,M_y=81', 'M_x=81,M_y=162', { form: 'decimal' }, 'incorrect'],
    ['81,162', 'M_x=81,M_y=162', { form: 'decimal' }, 'correct'],
    ['162,81', 'M_x=81,M_y=162', { form: 'decimal' }, 'incorrect'],
    ['M_y=160+2,M_x=81', 'M_x=81,M_y=162', { form: 'decimal' }, 'form'],
    [R`\overline{y}=5,\bar{x}=2`, R`\bar{x}=2,\bar{y}=5`, {}, 'correct'],
    [R`\bar{y}=2,\bar{x}=5`, R`\bar{x}=2,\bar{y}=5`, {}, 'incorrect'],
    ['y=5,z=2', 'x=2,y=5', {}, 'incorrect'],
  ]);
});

test('the right pair in parentheses is never wrong against a list of two values', async () => {
  const { WRAPPED_PAIR_FEEDBACK } = await import('./check-answer.mjs');
  const R = String.raw;
  // Calculus Volume 3 §5.6, exercise 339: a value with parentheses of its own.
  const key = R`\frac{3\sqrt{2}}{2\pi},\frac{3(2-\sqrt{2})}{2\pi}`;
  const list = R`Enter the exact values of $\overline{x}$ and $\overline{y},$ in that order, separated by a comma.`;
  const pair = 'Enter the center of mass as an ordered pair.';
  gradesAs([
    [key, key, { form: 'exact', question: list }, 'correct'],
    [`(${key})`, key, { form: 'exact', question: list }, 'form'],
    [R`\left(${key}\right)`, key, { form: 'exact', question: list }, 'form'],
    [`(${key})`, key, { form: 'exact' }, 'form'],
    [`(${key})`, key, { form: 'exact', question: pair }, 'correct'],
    [R`(\frac{3(2-\sqrt{2})}{2\pi},\frac{3\sqrt{2}}{2\pi})`, key, { form: 'exact', question: list }, 'incorrect'],
    [R`(\frac{3(2-\sqrt{2})}{2\pi},\frac{3\sqrt{2}}{2\pi})`, key, { form: 'exact', question: pair }, 'incorrect'],
    [R`((2-\sqrt{2})\pi,5)`, R`(2-\sqrt{2})\pi,5`, { form: 'exact', question: list }, 'form'],
    ['(2,5)', '2,5', { form: 'decimal', question: list }, 'form'],
    ['(2,5)', '2,5', { form: 'decimal', question: pair }, 'correct'],
    ['(2,4+1)', '2,5', { form: 'decimal', question: pair }, 'form'],
    ['[2,5]', '2,5', { form: 'decimal', question: pair }, 'form'],
    ['(2,6)', '2,5', { form: 'decimal', question: pair }, 'incorrect'],
    // Points in the key are points.
    ['((1,2),(3,4))', '(1,2),(3,4)', {}, 'incorrect'],
  ]);
  assert.equal(describeFormFeedback(`(${key})`, 'exact', key), WRAPPED_PAIR_FEEDBACK);
  assert.notEqual(describeFormFeedback('(2,4+1)', 'decimal', '2,5'), WRAPPED_PAIR_FEEDBACK);
});

test('a combination of i, j, k over a denominator', () => {
  const R = String.raw;
  const norm = R`\sqrt{x^2+y^2}`;
  const thirds = R`\langle\frac{x}{3},\frac{y}{3}\rangle`;
  const unit = R`\langle\frac{-x}{${norm}},\frac{-y}{${norm}}\rangle`;
  // Calculus Volume 3 §6.1, exercise 23. With 0 put in for i and j the engine
  // met `\frac{x\cdot0+y\cdot0}{3}`, a sum of zero terms, and threw.
  gradesAs([
    [R`\frac{xi+yj}{3}`, thirds, {}, 'correct'],
    [R`\frac{x\mathbf{i}+y\mathbf{j}}{3}`, thirds, {}, 'correct'],
    [R`\frac{\left(xi+yj\right)}{3}`, thirds, {}, 'correct'],
    [R`\frac{yj+xi}{3}`, thirds, {}, 'correct'],
    [R`\frac{xi-yj}{3}`, thirds, {}, 'incorrect'],
    [R`\frac{yi+xj}{3}`, thirds, {}, 'incorrect'],
    [R`\frac{xi+yj}{2}`, thirds, {}, 'incorrect'],
    [R`xi+yj`, thirds, {}, 'incorrect'],
    [R`\frac{xi+yj+1}{3}`, thirds, {}, 'incorrect'],
    [R`\frac{xi\cdot yj}{3}`, thirds, {}, 'incorrect'],
    ['(xi+yj)/3', thirds, {}, 'correct'],
    ['-(xi+yj)/3', thirds, {}, 'incorrect'],
    [R`-(xi+yj)/\sqrt{x^2+y^2}`, unit, {}, 'correct'],
    ['<x,y>/3', thirds, {}, 'correct'],
    [R`\frac{xi+yj+zk}{3}`, R`\langle\frac{x}{3},\frac{y}{3},\frac{z}{3}\rangle`, {}, 'correct'],
    [R`\frac{xi+yj}{3}`, R`\langle\frac{x}{3},\frac{y}{3},\frac{z}{3}\rangle`, {}, 'incorrect'],
    [R`\frac{-x\mathbf{i}-y\mathbf{j}}{${norm}}`, unit, {}, 'correct'],
    [R`-\frac{xi+yj}{${norm}}`, unit, {}, 'correct'],
    [R`\frac{-xi-yj}{x^2+y^2}`, unit, {}, 'incorrect'],
    [R`\frac{\cos ti+\sin tj}{3}`, R`\langle\frac{\cos t}{3},\frac{\sin t}{3}\rangle`, {}, 'correct'],
    // The engine's fault is mended wherever it is met.
    [R`\frac{0x+0y}{3}`, '0', {}, 'correct'],
    [R`1+2\left(\frac{0x+0y}{3}\right)`, '1', {}, 'correct'],
    [R`1+2\left(\frac{0x+0y}{3}\right)`, '2', {}, 'incorrect'],
    // Parentheses round the whole vector change nothing.
    ['(xi+yj)', R`\langle x,y\rangle`, {}, 'correct'],
    ['(<x,y>)', R`\langle x,y\rangle`, {}, 'correct'],
    ['(<x,-y>)', R`\langle x,y\rangle`, {}, 'incorrect'],
    ['(x,y)', R`\langle x,y\rangle`, {}, 'form'],
    ['2(4i-3j)-(2i-j)', R`\langle6,-5\rangle`, {}, 'form'],
  ]);
});

test('a bracketed vector over a sum', () => {
  const R = String.raw;
  const key = R`\langle\frac{x}{x^2+y^2},\frac{y}{x^2+y^2}\rangle`;
  gradesAs([
    [R`\frac{\langle x,y\rangle}{x^2+y^2}`, key, {}, 'correct'],
    [R`\frac{<x,y>}{x^2+y^2}`, key, {}, 'correct'],
    [R`\frac{\left(<x,y>\right)}{x^2+y^2}`, key, {}, 'correct'],
    [R`<x,y>/(x^2+y^2)`, key, {}, 'correct'],
    [R`\frac{xi+yj}{x^2+y^2}`, key, {}, 'correct'],
    [R`\frac{\langle y,x\rangle}{x^2+y^2}`, key, {}, 'incorrect'],
    [R`\frac{\langle x,y\rangle}{x^2-y^2}`, key, {}, 'incorrect'],
    [R`\frac{\langle x,y\rangle}{\sqrt{x^2+y^2}}`, key, {}, 'incorrect'],
    [R`\frac{\langle x,y\rangle}{x^2+}`, key, {}, 'incorrect'],
    [R`\frac{c\langle x,y\rangle}{x^2+y^2}`, R`\langle\frac{cx}{x^2+y^2},\frac{cy}{x^2+y^2}\rangle`, {}, 'correct'],
    // A sum in front, with nothing to group it, multiplies only its last term.
    [R`x+y\langle1,2\rangle`, R`\langle x+y,2x+2y\rangle`, {}, 'incorrect'],
  ]);
});

test('ξ from the keyboard is x times i, unless the item has a ξ', () => {
  const R = String.raw;
  gradesAs([
    [R`\xi+yj`, R`\langle x,y\rangle`, {}, 'correct'],
    [R`2\xi+4yj`, R`\langle2x,4y\rangle`, {}, 'correct'],
    [R`-\xi-yj`, R`\langle-x,-y\rangle`, {}, 'correct'],
    [R`\frac{\left(-\xi-yj\right)}{\sqrt{x^2+y^2}}`, R`\langle\frac{-x}{\sqrt{x^2+y^2}},\frac{-y}{\sqrt{x^2+y^2}}\rangle`, {}, 'correct'],
    [R`\cos\xi+\sin xj`, R`\langle\cos x,\sin x\rangle`, {}, 'correct'],
    [R`\xi`, R`\langle x,0\rangle`, {}, 'correct'],
    [R`\xi`, R`x\mathbf{i}`, { form: 'unit-vector-form' }, 'correct'],
    ['ξ+yj', R`\langle x,y\rangle`, {}, 'correct'],
    [R`\xi-yj`, R`\langle x,y\rangle`, {}, 'incorrect'],
    [R`2\xi+yj`, R`\langle x,y\rangle`, {}, 'incorrect'],
    [R`\xi`, 'x', {}, 'incorrect'],
    // A ξ in the key, an accepted key or the question is that letter.
    [R`2\xi+1`, R`2\xi+1`, {}, 'correct'],
    [R`2xi+1`, R`2\xi+1`, {}, 'incorrect'],
    [R`\xi^2`, 'x^2', { accept: R`\xi^2` }, 'correct'],
    [R`\xi+yj`, R`\langle x,y\rangle`, { question: R`Write $\xi$ as a vector.` }, 'incorrect'],
    // A label's name is a name.
    [R`\xi=5`, '5', {}, 'correct'],
    [R`\xi(t)=t^2`, 't^2', {}, 'correct'],
  ]);
});

test('a Greek letter the field left in letters after π', () => {
  const R = String.raw;
  gradesAs([
    [R`4\pi rho\sqrt5`, R`4\pi\rho\sqrt{5}`, { form: 'single-term' }, 'correct'],
    [R`4\pi phi`, R`4\pi\varphi`, {}, 'correct'],
    [R`2\pi rhoh`, R`2\pi\rho h`, {}, 'correct'],
    [R`2\pi rho`, R`4\pi\rho`, {}, 'incorrect'],
    // The letters r, h, o where the key has no ρ.
    [R`\pi rho`, R`\pi rho`, {}, 'correct'],
    [R`\pi rho`, R`\pi hor`, {}, 'correct'],
  ]);
});

test("a divergence's, a curl's and a Laplacian's label", () => {
  const R = String.raw;
  const curl = R`\langle1,x^2,y^2\rangle`;
  const divergences = [R`\operatorname{div}\mathbf{F}`, R`div\mathbf{F}`, 'divF', R`\operatorname{div}F`, R`\nabla\cdot\mathbf{F}`, R`\nabla\cdot F`,
    R`\operatorname{\mathrm{div}}\vec{F}`, R`\text{div }\mathbf{F}`, R`\operatorname{div}\left(\mathbf{F}\right)`, R`\nabla\cdot\mathbf{F}(x,y,z)`,
    R`\nabla\cdot(\nabla\times\mathbf{F})`, R`\nabla^2f`, R`\operatorname{curl}\mathbf{F}\cdot\mathbf{k}`];
  for (const label of divergences) {
    gradesAs([
      [`${label}=y-z^2`, 'y-z^2', {}, 'correct'],
      [`${label}=y-z`, 'y-z^2', {}, 'incorrect'],
      [`${label}=y`, 'y-z^2', {}, 'incorrect'],
      [`${label}=6`, '6', { form: 'decimal' }, 'correct'],
      [`${label}=2+4`, '6', { form: 'decimal' }, 'form'],
    ]);
  }
  for (const label of [R`\operatorname{curl}\mathbf{F}`, R`\nabla\times\mathbf{F}`, 'curlF', R`\nabla\times F`, R`curl\mathbf{F}`, R`(\nabla\times\mathbf{F})(1,2,3)`]) {
    gradesAs([
      [`${label}=<1,x^2,y^2>`, curl, {}, 'correct'],
      [`${label}=i+x^2j+y^2k`, curl, {}, 'correct'],
      [`${label}=<1,x^2,y>`, curl, {}, 'incorrect'],
      [`${label}=<1,x^2>`, curl, {}, 'incorrect'],
      [`${label}=(1,x^2,y^2)`, curl, {}, 'form'],
    ]);
  }
  gradesAs([
    // An answer that is an equation or a relation is compared as one.
    ['y=1', 'y=1', { form: 'solved:y' }, 'correct'],
    ['divF=1', 'y=1', { form: 'solved:y' }, 'incorrect'],
    ['divF=y=1', '1', {}, 'incorrect'],
    [R`x\ge2`, R`x\ge2`, {}, 'correct'],
    [R`divF\ge2`, '2', {}, 'incorrect'],
    // No label: the letters with no field after them, and the operator alone.
    ['dF=2', '3', {}, 'incorrect'],
    [R`\nabla\cdot\mathbf{F}`, '2', {}, 'invalid'],
  ]);
});

test('a vector typed for a scalar, and a scalar for a vector, is a wrong answer', () => {
  const R = String.raw;
  gradesAs([
    [R`\langle2x,2y,2z\rangle`, '2x+2y+2z', {}, 'incorrect'],
    ['<2x,2y,2z>', '2x+2y+2z', {}, 'incorrect'],
    [R`2<x,y,z>`, '2x+2y+2z', {}, 'incorrect'],
    ['2xi+2yj+2zk', '2x+2y+2z', {}, 'incorrect'],
    ['divF=<2x,2y,2z>', '2x+2y+2z', {}, 'incorrect'],
    ['<1,2>', '3', { form: 'decimal' }, 'incorrect'],
    ['2x+2y+2z', R`\langle2x,2y,2z\rangle`, {}, 'incorrect'],
    ['divF=2x+2y+2z', R`\langle2x,2y,2z\rangle`, {}, 'incorrect'],
    // What cannot be read is still said to be so.
    ['<2x,,2z>', '2x+2y+2z', {}, 'invalid'],
    [R`<2x,\placeholder{}>`, '2x+2y', {}, 'invalid'],
    [R`<2x,\frac{1}{}>`, '2x+2y', {}, 'invalid'],
    [R`2x+\placeholder{}`, R`\langle2x,2y\rangle`, {}, 'invalid'],
    // A point is not one scalar.
    ['<2,5>', '(2,5)', {}, 'form'],
  ]);
});

test('a potential function labelled with its variables', () => {
  gradesAs([
    ['f(x,y,z)=x^2y+y^2z+C', 'x^2y+y^2z+C', { form: 'plus-constant' }, 'correct'],
    ['f(x,y,z)=x^2y+y^2z', 'x^2y+y^2z+C', { form: 'plus-constant' }, 'form'],
    ['f(x,y,z)=x^2y+yz+C', 'x^2y+y^2z+C', { form: 'plus-constant' }, 'incorrect'],
    ['f(x,2)=x^2y+y^2z+C', 'x^2y+y^2z+C', { form: 'plus-constant' }, 'incorrect'],
  ]);
});

test('a right vector with a unit after it is told to drop the unit', () => {
  const R = String.raw;
  const key = R`\langle3,-4\rangle`;
  const decimal = { form: 'decimal' };
  gradesAs([
    ...[R`\langle3,-4\rangle\text{ N}`, R`<3,-4>\ \mathrm{N}`, R`\langle3,-4\rangle\text{ N}\cdot\text{m}`, R`<3,-4>\text{ m/s}`, R`<3,-4>\frac{m}{s}`,
      '<3,-4>m/s', '<3,-4>ft', R`3i-4j\text{ N}`, R`3\mathbf{i}-4\mathbf{j}\text{ N}`, R`(3i-4j)\text{ N}`,
      R`\langle3\text{ N},-4\text{ N}\rangle`, R`\mathbf{F}=\langle3,-4\rangle\text{ N}`].map((typed) => [typed, key, decimal, 'unit']),
    [R`3i-4j\text{ N}`, '3i-4j', { form: 'unit-vector-form' }, 'unit'],
    // The vector is judged first: a wrong one, an unfinished one, the other writing.
    [R`\langle3,4\rangle\text{ N}`, key, decimal, 'incorrect'],
    [R`3i+4j\text{ N}`, key, decimal, 'incorrect'],
    [R`\langle3\text{ N},4\text{ N}\rangle`, key, decimal, 'incorrect'],
    [R`5\text{ N}`, key, decimal, 'incorrect'],
    [R`\langle1+2,-4\rangle\text{ N}`, key, decimal, 'form'],
    [R`<3,-4>\text{ N}`, '3i-4j', { form: 'unit-vector-form' }, 'form'],
    [R`\langle3,\rangle\text{ N}`, key, decimal, 'invalid'],
    // No unit: an upright unit vector, and letters the key has.
    [R`3\mathrm{i}-4\mathrm{j}`, key, decimal, 'correct'],
    [R`(3)\mathrm{i}+(-4)\mathrm{j}`, key, decimal, 'correct'],
    [R`m\langle x,y\rangle`, R`\langle mx,my\rangle`, {}, 'correct'],
    [R`\frac{m}{s}<3,-4>`, R`\langle\frac{3m}{s},\frac{-4m}{s}\rangle`, {}, 'correct'],
  ]);
});

test('a measured vector: significant figures per component, a zero component exact, an SI unit after it (Physics 1 pilot shapes)', () => {
  const R = String.raw;
  const two = { form: 'sig-figs:2 last-digit:0' };
  const fly = R`\langle -5.0,-3.0\rangle`;
  const along = R`\langle -20,0\rangle`;
  gradesAs([
    // Section 2.2's "D = (−5.0 î − 3.0 ĵ) cm": each component at the key's figures.
    ...['<-5.0,-3.0>', '-5.0i-3.0j', R`-5.0\hat{i}-3.0\hat{j}`, R`-5.0\hat{\mathbf{i}}-3.0\hat{\mathbf{j}}`, '-3.0j-5.0i'].map((typed) => [typed, fly, two, 'correct']),
    ['<-5,-3>', fly, two, 'form'],
    ['-5i-3j', fly, two, 'form'],
    ['<-5.0,-3.1>', fly, two, 'incorrect'],
    ['<-5.0,-3.1>', fly, { form: 'sig-figs:2 last-digit:1' }, 'correct'],
    ['-5.0i-3.0j', fly, { form: 'unit-vector-form sig-figs:2 last-digit:0' }, 'correct'],
    ['<-5.0,-3.0>', fly, { form: 'unit-vector-form sig-figs:2 last-digit:0' }, 'form'],
    // "D = (−20 m) î": a zero shows no significant figures, and the key
    // answered `form` to itself. The zero component is exact.
    ...['<-20,0>', '-20i', R`-20\hat{i}`, '-20i+0j', '<-20,0.0>', R`<-2.0\times10^1,0>`].map((typed) => [typed, along, two, 'correct']),
    ['<-20.0,0>', along, two, 'form'],
    ['<-21,0>', along, two, 'incorrect'],
    ['<-20,0.1>', along, two, 'incorrect'],
    ['<-20,1>', along, { form: 'sig-figs:2 last-digit:1' }, 'incorrect'],
    ['<0,-20>', along, two, 'incorrect'],
    ['(-20,0)', along, two, 'form'],
    ['<3.9,3.1,0>', R`\langle 3.8,3.2,0\rangle`, { form: 'sig-figs:2 last-digit:1' }, 'correct'],
    ['<4.0,3.2,0>', R`\langle 3.8,3.2,0\rangle`, { form: 'sig-figs:2 last-digit:1' }, 'incorrect'],
    // The allowance holds in either writing.
    ...['<3.8,3.3>', '3.8i+3.3j', R`3.7\hat{i}+3.2\hat{j}`, '3.9i+3.1j'].map((typed) => [typed, R`\langle 3.8,3.2\rangle`, { form: 'sig-figs:2 last-digit:1' }, 'correct']),
    ...['<3.8,3.4>', '3.8i+3.4j', '4.0i+3.2j'].map((typed) => [typed, R`\langle 3.8,3.2\rangle`, { form: 'sig-figs:2 last-digit:1' }, 'incorrect']),
    ['3.8i+3.3j', R`\langle 3.8,3.2\rangle`, { form: 'sig-figs:2 last-digit:0' }, 'incorrect'],
    ['3.80i+3.3j', R`\langle 3.8,3.2\rangle`, { form: 'sig-figs:2 last-digit:1' }, 'form'],
    ['-21i', along, { form: 'sig-figs:2 last-digit:1' }, 'correct'],
    ['-21i+1j', along, { form: 'sig-figs:2 last-digit:1' }, 'incorrect'],
    // A bare SI symbol after the vector, as the field leaves a typed one, and
    // a unit that opens with k (the k of `km` is no basis vector).
    ...['(-5.0i-3.0j)N', R`(-5.0\hat{i}-3.0\hat{j}) N`, '<-5.0,-3.0> m', '<-5.0,-3.0> m/s^2', R`<-5.0,-3.0>\frac{m}{s^2}`, '<-5.0,-3.0> kg m/s',
      R`<-5.0,-3.0> N\cdot s`, '<-5.0,-3.0> km', '<-5.0,-3.0>km', '(-5.0i-3.0j)km', '<-5.0,-3.0> kg', '<-5.0,-3.0> kN', '(-5.0i-3.0j)cm'].map((typed) => [typed, fly, two, 'unit']),
    // The unit inside the parentheses of a coefficient, the source's own "(−20 m) î".
    ...[R`(-20\text{m})i`, R`\left(-20\text{m}\right)i`, '(-20m)i', R`(-20\ \text{m})\hat{\mathbf{i}}`, '(-20m/s)i', '(-20m)i+0j'].map((typed) => [typed, along, two, 'unit']),
    ...[R`(-5.0\text{cm})i+(-3.0\text{cm})j`, '(-5.0cm)i-(3.0cm)j'].map((typed) => [typed, fly, two, 'unit']),
    ['(-20.0m)i', along, two, 'form'],
    ...['(-21m)i', '(20m)i', '(-20m)j'].map((typed) => [typed, along, two, 'incorrect']),
    ['(-5.0cm)i-(3.0m)j', fly, two, 'incorrect'],
    ['(3m)i-(4m)j', R`\langle 3m,-4m\rangle`, {}, 'correct'],
    ['(3s)i-4j', R`\langle 3t,-4\rangle`, {}, 'incorrect'],
    ...['(-20i) m', '-20i m', '-20im'].map((typed) => [typed, along, two, 'unit']),
    ['<-5.0,-3.1> N', fly, two, 'incorrect'],
    // A letter the key has is a letter: no unit is read where the vector grades as typed.
    ['3mi-4mj', R`\langle 3m,-4m\rangle`, {}, 'correct'],
    ['<3s,-4>', R`\langle 3t,-4\rangle`, {}, 'incorrect'],
    ['3i-4j+2k', R`\langle 3,-4,2\rangle`, { form: 'decimal' }, 'correct'],
  ]);
});

test('a thousands comma inside a component typed with unit vectors is the number without it (Physics 1 §2.4, "20,000k")', () => {
  const R = String.raw;
  const cross = R`\langle 0,0,20000\rangle`;
  const plane = R`\langle 1500,-2000\rangle`;
  const two = { form: 'sig-figs:2 last-digit:0' };
  const cases = [
    ...['20,000k', '20{,}000k', R`20,000\hat{\mathbf{k}}`, '(20,000)k', R`\left(20,000\right)k`, '0i+0j+20,000k', R`\vec{C}=20,000k`].map((typed) => [typed, cross, two, 'correct']),
    ...['20,000k N', '(20,000N)k', '(20,000k) N'].map((typed) => [typed, cross, two, 'unit']),
    ['20,001k', cross, two, 'form'], ['20,000.0k', cross, two, 'form'],
    ...['21,000k', '-20,000k', '20,000j'].map((typed) => [typed, cross, two, 'incorrect']),
    ['20,000k', cross, { form: 'component-form' }, 'form'], ['20,000k', cross, { form: 'unit-vector-form' }, 'correct'],
    ...['1,500i-2,000j', '-2,000j+1,500i', '(1,500i-2,000j)', '(1,500)i-(2,000)j', R`1,500\mathbf{i}-2,000\mathbf{j}`].map((typed) => [typed, plane, two, 'correct']),
    ['1,500i+2,000j', plane, two, 'incorrect'],
    ['1,234,567i', R`\langle 1234567,0\rangle`, {}, 'correct'],
  ];
  gradesAs(cases);
  // The verdict is the one the same writing has with no comma.
  gradesAs(cases.map(([typed, ...rest]) => [typed.replace(/\{,\}|,/g, ''), ...rest]));
  gradesAs([
    // A comma that groups nothing is not taken out, nor one beside a comma that parts a list.
    ...['2,0000k', '20,00k'].map((typed) => [typed, cross, {}, 'incorrect']),
    ['1,500i,2,000j', R`\langle 1500,2000\rangle`, {}, 'incorrect'],
    // A bracketed list is never guessed at: with too many members it is told how its commas were read (next test).
    ['<0,0,20,000>', cross, {}, 'form'], ['<20,000,0>', R`\langle 20000,0\rangle`, {}, 'form'],
    ['<20,000,0>', R`\langle 20,0,0\rangle`, {}, 'correct'],
  ]);
});

test('a measured vector shown to more figures than asked is `form` in both writings, with the figure count named (Physics 1 pilot)', () => {
  const R = String.raw;
  const two = { form: 'sig-figs:2 last-digit:0' };
  const one = { form: 'sig-figs:2 last-digit:1' };
  const push = R`\langle 8.7,5.0\rangle`;
  const pull = R`\langle 6.0,-10\rangle`;
  const fly = R`\langle -5.0,-3.0\rangle`;
  const along = R`\langle -20,0\rangle`;
  const round = [
    // The source prints 8.66, 5.00, and −10.39 where the data give two figures.
    ['8.66i+5.00j', push, two], ['<8.66,5.00>', push, two], [R`8.66\hat{\mathbf{i}}+5.00\hat{\mathbf{j}}`, push, two], ['5.00j+8.66i', push, two],
    ['6.0i-10.4j', pull, two], ['6.0i-10.39j', pull, two], ['<6.0,-10.39>', pull, two],
    ['-5.04i-3.00j', fly, two], ['<-5.04,-3.00>', fly, two],
    // The allowance is the scalar's: −5.06 rounds to −5.1, one unit from −5.0.
    ['-5.06i-3.00j', fly, one], ['<-5.06,-3.00>', fly, one],
    ['-20.4i', along, two], ['-20.4i+0j', along, two], ['<-20.4,0.0>', along, two],
    ['8.66i+5.00j+0k', R`\langle 8.7,5.0,0\rangle`, two],
  ];
  gradesAs([
    ...round.map(([typed, key, options]) => [typed, key, options, 'form']),
    ['(8.66i+5.00j) cm', push, two, 'form'],
    // Right only by its rounding, whatever scalar stands in front.
    ['1.9(4.6i+1.0j)', R`\langle 8.7,1.9\rangle`, two, 'form'],
    [R`\sqrt{75}i+5.0j`, push, two, 'form'],
    // Rounds to another number, a wrong sign, a second component wrong, a zero that is not one.
    ...['-5.06i-3.00j', '<-5.06,-3.00>', '5.04i-3.00j', '-5.04i-3.1j', '<-5.04,-3.1>', '-5.04i'].map((typed) => [typed, fly, two, 'incorrect']),
    ...['-5.16i-3.00j', '<-5.16,-3.00>'].map((typed) => [typed, fly, one, 'incorrect']),
    ...['-20.4i+0.01j', '<-20.4,0.01>'].map((typed) => [typed, along, two, 'incorrect']),
  ]);
  for (const [typed, key, { form }] of round) {
    assert.equal(describeFormFeedback(typed, form, key), 'That value is right — now round it to 2 significant figures.', typed);
  }
  for (const typed of ['-5i-3j', '<-5,-3>']) assert.match(describeFormFeedback(typed, two.form, fly), /now give it to 2 significant figures\.$/, typed);
});

test('measuredKeyProblem: a vector in angle brackets may be measured, component by component', () => {
  const R = String.raw;
  assert.equal(measuredKeyProblem(R`\langle -5.0,-3.0\rangle`, 'sig-figs:2 last-digit:0'), null);
  assert.equal(measuredKeyProblem(R`\langle -20,0\rangle`, 'sig-figs:2 last-digit:0'), null, 'a zero component is exact');
  assert.equal(measuredKeyProblem(R`\langle 0,0,4.8\times10^{-15}\rangle`, 'sig-figs:2 last-digit:0 scientific-notation'), null);
  assert.equal(measuredKeyProblem(R`\langle 8.66,5.00\rangle`, 'unit-vector-form sig-figs:3 last-digit:1'), null);
  assert.match(measuredKeyProblem(R`\langle 0,0\rangle`, 'sig-figs:2 last-digit:0'), /zero vector shows no significant figures/);
  assert.match(measuredKeyProblem(R`\langle -20,0.0\rangle`, 'sig-figs:2 last-digit:0'), /written as a bare `0`/);
  assert.match(measuredKeyProblem(R`\langle 3t,-4.0\rangle`, 'sig-figs:2 last-digit:0'), /every component is one number/);
  assert.match(measuredKeyProblem(R`\langle 3.0,-4.0\rangle`, 'sig-figs:2'), /exactly one `sig-figs:<n>` and one `last-digit:<k>` together/);
  // A point, a list, and an i, j, k key are still refused: none is measured per member.
  assert.match(measuredKeyProblem('(1.2,3.4)', 'sig-figs:2 last-digit:1'), /grades ONE nonzero number/);
  assert.match(measuredKeyProblem('5371,3239', 'sig-figs:4 last-digit:0'), /grades ONE nonzero number/);
  assert.match(measuredKeyProblem(R`-5.0\mathbf{i}-3.0\mathbf{j}`, 'unit-vector-form sig-figs:2 last-digit:0'), /grades ONE nonzero number/);
});

test('a divergence, curl or Laplacian of an expression is a label', () => {
  const R = String.raw;
  const scalar = [R`\operatorname{div}(\mathbf{F}\times\mathbf{G})`, R`\nabla\cdot(\mathbf{F}\times\mathbf{G})`, R`\nabla\cdot\left(\mathbf F\times\mathbf G\right)`,
    R`div\left(F\times G\right)`, R`\operatorname{div}(\mathbf{F}+\mathbf{G})`, R`\operatorname{div}(2\mathbf{F}-\frac{1}{2}\mathbf{G})`,
    R`\operatorname{div}(f\mathbf{F})`, R`\nabla\cdot(\nabla f)`, R`\nabla\cdot\nabla\times\mathbf{F}`, R`\operatorname{div}(\operatorname{curl}\mathbf{F})`,
    R`\nabla^2(fg)`, R`\nabla^{2}f`, R`\nabla^2(\mathbf{F}\cdot\mathbf{G})`, R`(\nabla\cdot(\mathbf{F}\times\mathbf{G}))(1,2,3)`];
  for (const label of scalar) {
    gradesAs([
      [`${label}=2z+3x`, '2z+3x', {}, 'correct'],
      [`${label}=2z-3x`, '2z+3x', {}, 'incorrect'],
      [`${label}=<2z,3x>`, '2z+3x', {}, 'incorrect'],
      [`${label}=2+4`, '6', { form: 'decimal' }, 'form'],
    ]);
  }
  for (const label of [R`\operatorname{curl}(\mathbf{F}+\mathbf{G})`, R`\nabla\times(\mathbf{F}\times\mathbf{G})`, R`\nabla\times(\nabla f)`,
    R`\operatorname{curl}(3\mathbf{F})`, R`\nabla\times(\nabla\times\mathbf{F})`, R`\nabla^2\mathbf{F}`]) {
    gradesAs([
      [`${label}=<1,x^2,y^2>`, R`\langle1,x^2,y^2\rangle`, {}, 'correct'],
      [`${label}=i+x^2j+y^2k`, R`\langle1,x^2,y^2\rangle`, {}, 'correct'],
      [`${label}=<1,x^2,y>`, R`\langle1,x^2,y^2\rangle`, {}, 'incorrect'],
    ]);
  }
  gradesAs([
    // Not the operator's whole operand: no label.
    [R`\operatorname{div}(\mathbf{F}\times\mathbf{G})+x=2z+3x`, '2z+3x', {}, 'incorrect'],
    // An answer that is an equation is compared as one.
    ['y=1', 'y=1', { form: 'solved:y' }, 'correct'],
    [R`div(F\times G)=1`, 'y=1', { form: 'solved:y' }, 'incorrect'],
    [R`div(F\times G)=y=1`, '1', {}, 'incorrect'],
  ]);
});

/* ---------------------------------------------------------------------------
 * General solutions with two arbitrary constants (Calculus Volume 3 chapter
 * 7, December 23, 2026): a key with two numbered constants of one letter,
 * affine in them, compared as a two-parameter family.
 * ------------------------------------------------------------------------ */
import { twoConstantFeedback } from './check-answer.mjs';

// [key, a second right writing, a wrong one] — the chapter's keys.
const TWO_CONSTANT_KEYS = [
  [R`c_{1}e^{5x}+c_{2}e^{-2x}`, R`c_1e^{\left(5x\right)}+c_2e^{\left(-2x\right)}`, R`c_1e^{5x}+c_2e^{2x}`],
  [R`c_{1}e^{-2x}+c_{2}xe^{-2x}`, R`\left(c_1+c_2x\right)e^{-2x}`, R`c_1e^{-2x}+c_2xe^{2x}`],
  [R`e^{-x/2}(c_{1}\cos\frac{\sqrt{3}x}{2}+c_{2}\sin\frac{\sqrt{3}x}{2})`, R`c_1e^{-\frac{x}{2}}\cos\left(\frac{\sqrt3}{2}x\right)+c_2e^{-\frac{x}{2}}\sin\left(\frac{\sqrt3}{2}x\right)`,
    R`e^{x/2}(c_{1}\cos\frac{\sqrt{3}x}{2}+c_{2}\sin\frac{\sqrt{3}x}{2})`],
  [R`c_{1}+c_{2}x`, R`c_2+c_1x`, R`c_1+c_2x^2`],
  [R`c_{1}e^{((1+\sqrt{22})/3)x}+c_{2}e^{((1-\sqrt{22})/3)x}`, R`e^{x/3}(c_1\cosh(\frac{\sqrt{22}x}{3})+c_2\sinh(\frac{\sqrt{22}x}{3}))`,
    R`c_1e^{\frac{1+\sqrt{22}}{3}x}+c_2e^{\frac{1-\sqrt{21}}{3}x}`],
  [R`c_{1}\cos x+c_{2}\sin x+\cos x\ln|\cos x|+x\sin x`, R`(c_1+\ln\left|\cos x\right|)\cos x+(c_2+x)\sin x`, R`c_1\cos x+c_2\sin x+\cos x\ln|\cos x|-x\sin x`],
  [R`c_{1}e^{t}+c_{2}te^{t}+te^{t}\ln|t|`, R`e^{t}(c_1+c_2t+t\ln|t|)`, R`c_1e^{t}+c_2te^{t}`],
  [R`x(t)=c_{1}e^{t}+c_{2}te^{t}+te^{t}\ln|t|`, R`x(t)=c_1e^{t}+c_2te^{t}+te^{t}(\ln|t|-1)`, R`c_1e^{x}+c_2xe^{x}+xe^{x}\ln|x|`],
  [R`c_{1}e^{-5x}+c_{2}xe^{-5x}+\frac{1}{6}x^{3}e^{-5x}+\frac{4}{25}`, R`e^{-5x}(c_1+c_2x+\frac{x^3}{6})+\frac{4}{25}+3xe^{-5x}`,
    R`c_1e^{-5x}+c_2xe^{-5x}+\frac{1}{6}x^{3}e^{-5x}`],
  [R`c_{0}x^{3}+\frac{c_{1}}{x}`, R`\frac{c_0x^4+c_1}{x}`, R`c_0x^3+c_1x`],
  [R`c_{0}+5c_{1}e^{-x/5}`, R`c_0+c_1e^{-\frac{x}{5}}`, R`c_0+5c_1e^{x/5}`],
  [R`a_{0}+a_{1}x`, R`A_1x+A_0`, R`a_0+a_1x^2`],
  [R`C_{1}\cos(\omega t)+C_{2}\sin(\omega t)`, R`c_2\cos(\omega t)+c_1\omega\sin(\omega t)`, R`C_1\cos(t)+C_2\sin(t)`],
];

test('a two-constant general solution key grades itself, a second right writing, and a wrong one, under both books\' rules', async (t) => {
  for (const variables of [undefined, 'real']) {
    for (const [key, rewriting, miss] of TWO_CONSTANT_KEYS) {
      await t.test(`${key} (${variables ?? 'default'})`, () => {
        const options = { form: 'general-solution', ...(variables ? { variables } : {}) };
        assert.equal(solutionKeyProblem(key, 'general-solution', { variables }), null, 'is a general-solution key');
        assert.equal(checkAnswer(key, key, options), 'correct', 'itself');
        assert.equal(checkAnswer(rewriting, key, options), 'correct', rewriting);
        assert.equal(checkAnswer(key, rewriting, { ...options, accept: key }), 'correct', 'the other way, and through accept');
        assert.equal(checkAnswer(miss, key, options), 'incorrect', miss);
        assert.notEqual(checkAnswer(key, miss, options), 'correct', 'the other way');
        assert.equal(checkFormAsGraded(key, 'general-solution', key), true, 'the key passes its own form gate');
      });
    }
  }
});

const E52 = R`c_{1}e^{5x}+c_{2}e^{-2x}`;
const TWO_CONSTANT_CASES = [
  [E52, [
    // the key's names, either case, exchanged; a label dropped
    [R`c_1e^{5x}+c_2e^{-2x}`, 'correct'], [R`c_2e^{5x}+c_1e^{-2x}`, 'correct'], [R`C_1e^{5x}+C_2e^{-2x}`, 'correct'], [R`C_1e^{5x}+c_2e^{-2x}`, 'correct'],
    [R`y=c_1e^{5x}+c_2e^{-2x}`, 'correct'], [R`y(x)=c_1e^{5x}+c_2e^{-2x}`, 'correct'],
    // another basis of the same space; constants rescaled
    [R`c_1(e^{5x}+e^{-2x})+c_2(e^{5x}-e^{-2x})`, 'correct'], [R`2c_1e^{5x}-c_2e^{-2x}`, 'correct'], [R`\frac{c_1e^{7x}+c_2}{e^{2x}}`, 'correct'],
    [R`c_1e^{5x}+\frac{c_2}{e^{2x}}`, 'correct'], [R`c_1\exp(5x)+c_2\exp(-2x)`, 'correct'],
    // not affine, and the whole family but one line of it (ruling 107: sampling cannot see that)
    [R`c_1(e^{5x}+c_2e^{-2x})`, 'correct'],
    // the right family under other names
    [R`Ae^{5x}+Be^{-2x}`, 'form'], [R`c_1e^{5x}+c_3e^{-2x}`, 'form'], [R`Ce^{5x}+De^{-2x}`, 'form'], [R`ae^{5x}+be^{-2x}`, 'form'], [R`Ne^{5x}+Me^{-2x}`, 'form'],
    // no constant, one constant — whatever the rest
    [R`e^{5x}+e^{-2x}`, 'form'], [R`c_1e^{5x}+e^{-2x}`, 'form'], [R`c_1e^{5x}`, 'form'], [R`Ce^{7x}`, 'form'], ['5', 'form'], [R`c_1e^{5x}+c_1e^{-2x}`, 'form'],
    // a proper part: dimension 1, or half a plane
    [R`(c_1+c_2)e^{5x}`, 'form'], [R`c_1e^{5x}+c_2e^{5x}`, 'form'], [R`c_1^2e^{5x}+c_2e^{-2x}`, 'form'], [R`c_1e^{5x+c_2}`, 'form'], [R`e^{c_1}e^{5x}+c_2e^{-2x}`, 'form'],
    // three constants: on the right family, on a wrong one
    [R`c_1e^{5x}+c_2e^{-2x}+c_3e^{5x}`, 'form'], [R`c_1e^{5x}+c_2e^{-2x}+c_3`, 'incorrect'], [R`c_{1}e^{5x}+c_{2}e^{-2x}+C`, 'incorrect'],
    // a wrong family, a wider one, a particular part that is no solution, another variable, constants that cancel
    [R`c_1e^{5x}+c_2e^{2x}`, 'incorrect'], [R`c_1e^{5x}+c_2e^{-2x}+1`, 'incorrect'], [R`c_1e^{5x}c_2e^{-2x}`, 'incorrect'], [R`c_1e^{5t}+c_2e^{-2t}`, 'incorrect'],
    [R`\left(c_1+c_2x\right)e^{5x}`, 'incorrect'], [R`e^{5x}+e^{-2x}+c_1-c_1+c_2-c_2`, 'incorrect'], [R`c_1e^{5x}+c_2e^{-2x}=0`, 'incorrect'], [R`y''-3y'-10y=0`, 'incorrect'],
    [R`y_p=c_1e^{5x}+c_2e^{-2x}`, 'incorrect'],
    // as the field emits it (field-typing.md): the exponent in parentheses; one digit raised alone; the subscript never left
    [R`c_1e^{\left(5x\right)}+c_2e^{\left(-2x\right)}`, 'correct'], [R`c_1e^5x+c_2e^{-2x}`, 'incorrect'], [R`c_{1e^5x+c_{2e^{-2x}}}`, 'invalid'],
    [R`C_{1e^5x+C_{2e^{-2x}}}`, 'invalid'], [R`c_{1e^{5x}}+c_{2e^{-2x}}`, 'invalid'], [R`y=c_{1e^5x}`, 'invalid'], [R`c_{1e^{\left(5x\right)}}`, 'invalid'], [R`c_{1\cdot e^5x}`, 'invalid'],
    [R`c1e^5x+c2e^{-2x}`, 'form'], [R`\int c_1e^{5x}dx`, 'form'], ['', 'empty'],
  ]],
  [R`c_{1}e^{3x}+c_{2}e^{-3x}`, [[R`c_1\cosh 3x+c_2\sinh 3x`, 'correct'], [R`c_1\cosh\left(3x\right)+c_2\sinh\left(3x\right)`, 'correct'], [R`c_1\cosh(3x+c_2)`, 'form'], [R`c_1\cosh 3x`, 'form'],
    [R`c_1\cosh 2x+c_2\sinh 2x`, 'incorrect']]],
  [R`c_{1}e^{x}\cos 3x+c_{2}e^{x}\sin 3x`, [[R`e^{x}(c_1\cos 3x+c_2\sin 3x)`, 'correct'], [R`c_1e^{x}\cos(3x-c_2)`, 'correct'], [R`c_1e^{x}\sin(3x+c_2)`, 'correct'],
    [R`Ae^{x}\cos(3x-\phi)`, 'form'], [R`c_1e^{x}\cos(3x)\cos(c_2)`, 'form'], [R`e^{x}(c_1\cos 3x+c_2\sin 2x)`, 'incorrect'], [R`c_1e^{x}\cos(2x-c_2)`, 'incorrect'],
    [R`c_1e^{x}\cos(3x-c_2)+1`, 'incorrect']]],
  [R`c_{1}\cos 3x+c_{2}\sin 3x`, [[R`c_1\cos(3x+c_2)`, 'correct'], [R`c_1\sin(3x-c_2)`, 'correct'], [R`c_1\cos(3x)+c_2\cos(3x-1)`, 'correct'], [R`c_1\cos3x+c_2\sin3x`, 'correct'],
    [R`c_{1\cos3x+c_{2\sin3x}}`, 'invalid'], [R`c_1\cos(2x+c_2)`, 'incorrect'], [R`c_1\cos3x+c_2\sin2x`, 'incorrect'], [R`A\cos(3x+B)`, 'form']]],
  [R`c_{1}+c_{2}x`, [[R`c_1+c_2x`, 'correct'], [R`c_1(x+1)+c_2(x-1)`, 'correct'], [R`mx+b`, 'form'], [R`c_1x`, 'form'], [R`c_{1x}`, 'form'], [R`c_{1+c_{2x}}`, 'invalid'],
    [R`\left(c_{1+c_{2x)e^{x}}}\right)`, 'invalid'], [R`c_1+c_2x+c_3x^2`, 'incorrect']]],
  [R`c_{1}e^{x/2}+c_{2}xe^{x/2}`, [[R`c_1e^{\frac{x}{2}}+c_2xe^{\frac{x}{2}}`, 'correct'], [R`c_1e^{\left(\frac{x}{2}\right)}+c_2xe^{\left(\frac{x}{2}\right)}`, 'correct'],
    [R`\left(c_1+c_2x\right)e^{\frac{x}{2}}`, 'correct'], [R`c_{1e^{\frac{x}{2}}}`, 'invalid'], [R`c_1e^{\frac{x}{2}}+c_2e^{\frac{x}{2}}`, 'form']]],
  [R`e^{-x}(c_{1}\cos 2x+c_{2}\sin 2x)`, [[R`c_1e^{-x}\cos2x+c_2e^{-x}\sin2x`, 'correct'], [R`c_{1e^{-x\cos2x+c_{2e^{-x\sin2x}}}}`, 'invalid']]],
  [R`c_{1}x^{2}+\frac{c_{2}}{x^{3}}`, [[R`c_1x^2+c_2x^{-3}`, 'correct'], [R`c_1x^2+c_2x^{3}`, 'incorrect']]],
  // a particular part is right up to a solution of the homogeneous equation, and only that far
  [R`c_{1}e^{-5x}+c_{2}xe^{-5x}+\frac{1}{6}x^{3}e^{-5x}+\frac{4}{25}`, [[R`c_1e^{-5x}+c_2xe^{-5x}+\frac{x^3}{6e^{5x}}+0.16`, 'correct'],
    [R`c_1e^{-5x}+c_2xe^{-5x}+\frac{1}{6}x^{3}e^{-5x}+\frac{1}{6}`, 'incorrect'], [R`c_1e^{-5x}+c_2e^{-5x}+\frac{1}{6}x^{3}e^{-5x}+\frac{4}{25}`, 'form'],
    [R`\frac{1}{6}x^{3}e^{-5x}+\frac{4}{25}`, 'form']]],
  // real where the key is: a logarithm without the key's bars is no member; bars the key does not write pass
  [R`c_{1}e^{t}+c_{2}te^{t}+te^{t}\ln|t|`, [[R`c_1e^{t}+c_2te^{t}+te^{t}\ln t`, 'incorrect'], [R`x=c_1e^{t}+c_2te^{t}+te^{t}\ln\left|t\right|`, 'correct']]],
  [R`c_{1}e^{t}+c_{2}te^{t}+te^{t}\ln t`, [[R`c_1e^{t}+c_2te^{t}+te^{t}\ln|t|`, 'correct']]],
  // the key's own names are what is asked: c_0 and c_1; a parameter of the problem is no constant
  [R`c_{0}x^{3}+\frac{c_{1}}{x}`, [[R`c_1x^3+\frac{c_2}{x}`, 'form'], [R`a_0x^3+\frac{a_1}{x}`, 'form'], [R`C_1x^{3}+\frac{C_0}{x}`, 'correct']]],
  [R`c_{1}\cos(\omega t)+c_{2}\sin(\omega t)`, [[R`c_1\cos(\omega t-c_2)`, 'correct'], [R`c_1\omega\cos(\omega t)+c_2\sin(\omega t)`, 'correct'], [R`c_1\cos(t)+c_2\sin(t)`, 'incorrect'],
    [R`\omega\cos(\omega t)+c_2\sin(\omega t)`, 'form'], [R`A\cos(\omega t)+B\sin(\omega t)`, 'form']]],
];

test('a general solution with two constants is graded as a two-parameter family', async (t) => {
  for (const [key, cases] of TWO_CONSTANT_CASES) {
    for (const variables of [undefined, 'real']) {
      assert.equal(solutionKeyProblem(key, 'general-solution', { variables }), null, `${key} is a general-solution key`);
      for (const [typed, expected] of cases) {
        await t.test(`${typed}  vs  ${key} (${variables ?? 'default'})`, () => assert.equal(checkAnswer(typed, key, { form: 'general-solution', ...(variables ? { variables } : {}) }), expected));
      }
    }
  }
});

test('a two-constant general solution\'s form sentences are worded from the key\'s names', () => {
  const sentence = (typed, key = E52) => describeFormFeedback(typed, 'general-solution', key);
  const names = ['c_1', 'c_2'];
  assert.equal(sentence(R`e^{5x}+e^{-2x}`), twoConstantFeedback('none-of-two', names));
  assert.equal(sentence(R`c_1e^{5x}`), twoConstantFeedback('one-of-two', names));
  assert.equal(sentence(R`Ae^{5x}+Be^{-2x}`), twoConstantFeedback('other-two', names));
  assert.equal(sentence(R`c_1e^{5x}+c_3e^{-2x}`), twoConstantFeedback('other-two', names));
  assert.equal(sentence(R`c_1e^{5x}+c_2e^{-2x}+c_3e^{5x}`), twoConstantFeedback('more-than-two', names));
  assert.equal(sentence(R`(c_1+c_2)e^{5x}`), twoConstantFeedback('part-of-two', names));
  assert.equal(sentence(R`c_1^2e^{5x}+c_2e^{-2x}`), twoConstantFeedback('part-of-two', names));
  assert.equal(sentence(R`\int c_1e^{5x}dx`), SOLUTION_INTEGRAL_FEEDBACK);
  // Not affine, of full rank, every member a solution, and none of the key's
  // sampled members reached: `form`, and the sentence claims only that.
  const corner = R`(c_1^2+1)e^{5x}+(c_2^2+7)e^{-2x}`;
  for (const variables of [undefined, 'real']) assert.equal(checkAnswer(corner, E52, { form: 'general-solution', variables }), 'form');
  assert.equal(sentence(corner), twoConstantFeedback('unmatched', names));
  assert.match(twoConstantFeedback('none-of-two', names), /holds two arbitrary constants, c₁ and c₂ — this answer has none/);
  assert.match(twoConstantFeedback('one-of-two', names), /two arbitrary constants, c₁ and c₂ — this answer has one/);
  assert.match(twoConstantFeedback('other-two', names), /write its arbitrary constants as c₁ and c₂/);
  assert.match(twoConstantFeedback('part-of-two', names), /only some of the solutions/);
  assert.match(twoConstantFeedback('unmatched', names), /could not match/);
  assert.doesNotMatch(Object.values(['none-of-two', 'one-of-two', 'more-than-two', 'other-two', 'part-of-two', 'unmatched']).map((reason) => twoConstantFeedback(reason, names)).join(' '), /second-order/);
  // The names are the key's: c_0 and c_1, a_0 and a_1, capitals.
  assert.match(sentence(R`x^3`, R`c_{0}x^{3}+\frac{c_{1}}{x}`), /c₀ and c₁/);
  assert.match(sentence(R`Ax+B`, R`a_{0}+a_{1}x`), /write its arbitrary constants as a₀ and a₁/);
  assert.match(sentence(R`Ax+B`, R`C_{1}+C_{2}x`), /C₁ and C₂/);
  // A one-constant key keeps its sentences.
  assert.equal(describeFormFeedback(R`e^{3x}-\frac23`, 'general-solution', R`Ce^{3x}-\frac{2}{3}`), SOLUTION_MISSING_FEEDBACK);
  assert.equal(describeFormFeedback(R`C_1e^{3x}+C_2`, 'general-solution', R`Ce^{3x}-\frac{2}{3}`), SOLUTION_SEVERAL_FEEDBACK);
});

test('a two-constant key that is not one is named', () => {
  const problem = (key, spec = 'general-solution', options) => solutionKeyProblem(key, spec, options);
  for (const variables of [undefined, 'real']) {
    assert.equal(problem(E52, 'general-solution', { variables }), null);
    assert.equal(problem(R`y=c_{1}e^{5x}+c_{2}e^{-2x}`, 'general-solution', { variables }), null);
    assert.match(problem(R`c_{1}e^{c_{2}x}`, 'general-solution', { variables }), /not affine in its two constants/);
    assert.match(problem(R`c_{1}^{2}e^{5x}+c_{2}e^{-2x}`, 'general-solution', { variables }), /not affine/);
    assert.match(problem(R`c_{1}e^{x}\cos(3x-c_{2})`, 'general-solution', { variables }), /not affine/);
    assert.match(problem(R`c_{1}e^{x}+c_{2}e^{x}`, 'general-solution', { variables }), /are dependent/);
    assert.match(problem(R`(c_{1}+c_{2})x`, 'general-solution', { variables }), /are dependent/);
    assert.match(problem(R`c_{1}\cos^{2}x+c_{2}(1+\cos 2x)`, 'general-solution', { variables }), /are dependent/);
  }
  assert.match(problem(R`c_{1}+c_{2}`), /no variable/);
  assert.match(problem(R`c_{1}e^{x}+c_{2}+c_{3}x`), /no two numbered constants/);
  assert.match(problem(R`c_{1}e^{x}+5`), /no two numbered constants/);
  assert.match(problem(R`c_{1}e^{x}+c_{2}+c`), /no two numbered constants/);
  assert.match(problem(R`c_{1}e^{x}+a_{1}+a_{2}x+c_{2}`), /no two numbered constants/);
  assert.match(problem(R`C_{1}e^{x}+C_{2}+C`), /more than one constant/);
  assert.match(problem(R`c_{1}e^{x}+c_{2},x`), /is a list/);
  assert.match(problem(R`y^2=c_{1}x+c_{2}`), /is an equation/);
  assert.match(problem(R`c_{1}\int x\,dx+c_{2}`), /integral/);
  assert.match(problem(R`c_{1}\Gamma(x)+c_{2}`), /does not compute/);
  assert.match(problem(E52, 'general-solution exact'), /declared alone.*`exact` beside it/);
  assert.match(problem(E52, 'general-solution', { mode: 'unordered' }), /unordered/);
  assert.equal(constantKeyProblem(E52, 'general-solution'), null);
  // An accept member is a key too, and graded as one.
  assert.equal(checkAnswer(R`c_1\cosh 3x+c_2\sinh 3x`, R`c_{1}e^{2x}+c_{2}e^{-2x}`, { form: 'general-solution', accept: R`c_{1}e^{3x}+c_{2}e^{-3x}` }), 'correct');
  assert.equal(checkAnswer(R`A\cosh 3x+B\sinh 3x`, R`c_{1}e^{2x}+c_{2}e^{-2x}`, { form: 'general-solution', accept: R`c_{1}e^{3x}+c_{2}e^{-3x}` }), 'form');
});

test('a two-constant general solution is graded the same on every run, and leaves no symbol declared', () => {
  checkAnswer('1', '1');
  const declared = () => [...gradingEngine.context.lexicalScope.bindings.keys()].sort().join(' ');
  const before = declared();
  for (const [key, rewriting, miss] of TWO_CONSTANT_KEYS) {
    for (const [typed, expected] of [[key, 'correct'], [rewriting, 'correct'], [miss, 'incorrect']]) {
      const verdicts = new Set(Array.from({ length: 3 }, () => checkAnswer(typed, key, { form: 'general-solution' })));
      assert.deepEqual([...verdicts], [expected], `${typed} vs ${key}`);
      assert.equal(declared(), before, `${typed} against ${key} leaves the engine as it found it`);
    }
  }
  // Without the token the key is read as any expression, as before.
  assert.equal(checkAnswer(R`c_2e^{5x}+c_1e^{-2x}`, E52), 'incorrect');
  assert.equal(checkAnswer(R`c_1e^{5x}+c_2e^{-2x}`, E52), 'correct');
});

test('a nonzero number typed where a vector is asked is told that the answer is a vector', async (t) => {
  const V = String.raw;
  const rows = [
    ['5', V`\langle 3,-4\rangle`, '', 'form', 'scalar'], ['-4', V`\langle 3,-4\rangle`, '', 'form', 'scalar'], [V`\sqrt{29}`, V`\langle 3,-4,2\rangle`, '', 'form', 'scalar'],
    [V`\frac{3}{2}`, V`\langle 2t,1\rangle`, '', 'form', 'scalar'], [V`3\pi`, V`\langle 3,-4\rangle`, 'decimal', 'form', 'scalar'], ['2.5', V`\langle 0,0\rangle`, '', 'form', 'scalar'],
    ['5', V`\langle 3,-4,2\rangle`, 'component-form', 'form', 'scalar-component-form'], ['5', '3i-4j+2k', 'unit-vector-form', 'form', 'scalar-unit-vector-form'],
    // a zero keeps the Chapter 3 ruling; a letter, a unit, a list, a point, and a vector are read as before
    ['0', V`\langle 0,0\rangle`, '', 'form', 'component-form'], ['0', V`\langle 3,-4\rangle`, '', 'incorrect'], ['0.0', V`\langle 0,0,1\rangle`, '', 'incorrect'],
    ['2t', V`\langle 2t,1\rangle`, '', 'incorrect'], ['x', V`\langle 3,-4\rangle`, '', 'incorrect'], ['3i', V`\langle 3,-4\rangle`, '', 'incorrect'],
    [V`\langle 3,-4\rangle`, V`\langle 3,-4\rangle`, '', 'correct'], ['3i-4j', V`\langle 3,-4\rangle`, '', 'correct'], ['(3,-4)', V`\langle 3,-4\rangle`, '', 'form', 'point'],
    [V`\langle 3,4\rangle`, V`\langle 3,-4\rangle`, '', 'incorrect'], ['', V`\langle 3,-4\rangle`, '', 'empty'],
    // a number key is not a vector key
    ['5', '5', '', 'correct'], ['4', '5', '', 'incorrect'],
  ];
  for (const variables of [undefined, 'real']) {
    for (const [typed, key, form, expected, reason] of rows) {
      await t.test(`${typed}  vs  ${key} [${form}] (${variables ?? 'default'})`, () => {
        assert.equal(checkAnswer(typed, key, { ...(form ? { form } : {}), ...(variables ? { variables } : {}) }), expected);
        if (reason) assert.equal(describeFormFeedback(typed, form || undefined, key), VECTOR_FEEDBACK[reason]);
      });
    }
  }
  for (const reason of ['scalar', 'scalar-component-form', 'scalar-unit-vector-form']) assert.match(VECTOR_FEEDBACK[reason], /^That is a number, and the answer is a vector/);
});

// A `form` sentence claims "that value is right" only where the value was
// compared (Calculus Volume 3 §7.4, typed in Chrome, December 23, 2026).
import { SERIES_NOTATION_FEEDBACK } from './check-answer.mjs';
test('against an infinite-series key, a response that is not one sigma is asked for the notation and told nothing of its value', () => {
  const key = R`\sum_{n=0}^{\infty}\frac{(-1)^{n}}{n!}x^{2n}`;
  assert.doesNotMatch(SERIES_NOTATION_FEEDBACK, /right/);
  assert.match(SERIES_NOTATION_FEEDBACK, /summation notation.*Σ/);
  for (const form of ['summation', undefined]) {
    for (const variables of [undefined, 'real']) {
      // never compared: wrong or right, the sentence is the neutral one
      for (const typed of ['x^2=4', 'e^x=1', R`e^{-x^2}`, R`1-x^2+\frac{x^4}{2}`, R`\frac{\Sigma_{n=0}^{\infty}\left(-1\right)^{n}}{n!}x^{\left(2n\right)}`,
        R`\sum_{n=0}^{\infty}\frac{(-1)^{n}}{n!}x^{2n}+\sum_{n=0}^{\infty}x^{n}`]) {
        assert.equal(checkAnswer(typed, key, { form, variables }), 'form', typed);
        assert.equal(describeFormFeedback(typed, form, key), SERIES_NOTATION_FEEDBACK, typed);
      }
      // a template with nothing typed is `invalid`, as against every other key; one half typed stays `form`, with the neutral sentence
      assert.equal(checkAnswer(R`\sum_{\placeholder{}}^{\placeholder{}}`, key, { form, variables }), 'invalid');
      for (const typed of [R`\sum_{\placeholder{}}^{_{n=0}}`, R`\sum_{\placeholder{}}^{\frac{_{n=0}^{\infty}\left(-1\right)^{n}}{n!}x^{\left(2n\right)}}`]) {
        assert.equal(checkAnswer(typed, key, { form, variables }), 'form', typed);
        assert.equal(describeFormFeedback(typed, form, key), SERIES_NOTATION_FEEDBACK, typed);
      }
      // one sigma is compared, with or without its label
      assert.equal(checkAnswer(R`\sum_{n=0}^{\infty}\frac{\left(-1\right)^{n}}{n!}x^{2n}`, key, { form, variables }), 'correct');
      assert.equal(checkAnswer(R`y=\sum_{n=0}^{\infty}\frac{\left(-1\right)^{n}}{n!}x^{2n}`, key, { form, variables }), 'correct');
      assert.equal(checkAnswer(R`\sum_{n=0}^{\infty}\frac{1}{n!}x^{2n}`, key, { form, variables }), 'incorrect');
    }
  }
  // A finite sum IS compared: the claim stays where it is true, and a wrong value is `incorrect`.
  const finite = R`\sum_{n=1}^{5}n^{2}`;
  for (const typed of ['1+4+9+16+25', '55']) {
    assert.equal(checkAnswer(typed, finite, { form: 'summation' }), 'form', typed);
    assert.equal(describeFormFeedback(typed, 'summation', finite), 'That value is right — now write it in summation notation, with a Σ.');
  }
  assert.equal(checkAnswer('54', finite, { form: 'summation' }), 'incorrect');
  assert.equal(checkAnswer(R`\sum_{\placeholder{}}^{\placeholder{}}`, finite, { form: 'summation' }), 'invalid');
});

// A fourth variable is sampled below zero too: with four letters the fourth
// was never negative (Calculus Volume 3's second Knowledge Check, December
// 23, 2026).
for (const [input, answer, expected] of [
  ['\\left|\\theta_{0}\\right|\\cos(\\sqrt{\\frac{g}{L}}t)', '\\theta_{0}\\cos(\\sqrt{\\frac{g}{L}}t)', 'incorrect'],
  ['\\left|x_{0}\\right|\\cos(\\sqrt{\\frac{g}{L}}t)', 'x_{0}\\cos(\\sqrt{\\frac{g}{L}}t)', 'incorrect'],
  ['\\theta_{0}\\cos(t\\sqrt{g/L})', '\\theta_{0}\\cos(\\sqrt{\\frac{g}{L}}t)', 'correct'],
  ['\\theta_{0}\\cos(\\sqrt{\\frac{g}{L}}\\left|t\\right|)', '\\theta_{0}\\cos(\\sqrt{\\frac{g}{L}}t)', 'correct'],
]) {
  test(`a fourth variable is read below zero: ${input}`, () => {
    assert.equal(checkAnswer(input, answer, { variables: 'real' }), expected);
  });
}

// The Calculus completion audit (December 23, 2026): every key of the three
// volumes typed in Chrome. An interval's square bracket, and the parentheses
// typed round a whole exponent, numerator or denominator, are the field's.
for (const [input, answer, form, expected] of [
  ['\\left\\lbrack0,6\\right\\rbrack', '[0,6]', 'decimal', 'correct'],
  ['\\left\\lbrack5,\\infty\\right)', '[5,\\infty)', 'decimal', 'correct'],
  ['\\left(-\\infty,2\\right\\rbrack\\cup\\left\\lbrack3,\\infty\\right)', '(-\\infty,2]\\cup[3,\\infty)', 'decimal', 'correct'],
  ['\\left\\lbrack0,6\\right)', '[0,6]', 'decimal', 'incorrect'],
  ['\\left(0,6\\right)', '[0,6]', 'decimal', 'incorrect'],
  ['\\left\\lbrack0,6\\right\\rbrack', '(0,6)', 'decimal', 'incorrect'],
  ['\\left\\lbrack0,7\\right\\rbrack', '[0,6]', 'decimal', 'incorrect'],
  ['\\frac{\\left(\\ln3\\right)}{2}', '\\frac{\\ln3}{2}', 'exact', 'correct'],
  ['1.6\\cdot10^{\\left(-19\\right)}', '1.6\\cdot10^{-19}', 'scientific-notation', 'correct'],
  ['\\sin^{\\left(-1\\right)}x', '\\sin^{-1}x', undefined, 'correct'],
  ['\\sin^{\\left(-1\\right)}x', '\\csc x', undefined, 'incorrect'],
  ['\\frac{\\left(x+1\\right)\\left(x-1\\right)}{2}', '\\frac{(x+1)(x-1)}{2}', 'factored', 'correct'],
  ['\\frac{\\left(x+1\\right)}{2}', '\\frac{x-1}{2}', undefined, 'incorrect'],
  // An order of differentiation keeps its parentheses: this is not a power.
  ['x^{\\left(4\\right)}', 'x^4', undefined, 'correct'],
]) {
  test(`the field's brackets and parentheses: ${input} against ${answer}`, () => {
    assert.equal(checkAnswer(input, answer, form ? { form } : {}), expected);
  });
}

test('an order of differentiation keeps its parentheses, and other wholes lose theirs', () => {
  const R = String.raw;
  assert.match(readKeyboard(R`f^{\left(4\right)}\left(x\right)=24x`, '24x'), /\^\{\\left\(4\\right\)\}/);
  assert.match(readKeyboard(R`f^{\left(n\right)}`, R`f^{(n)}`), /\^\{\\left\(n\\right\)\}/);
  assert.equal(readKeyboard(R`b^{\left(17\right)}`, 'b^{17}'), 'b^{17}');
  assert.equal(readKeyboard(R`\frac{\left(a\right)\left(b\right)}{c}`, 'x'), R`\frac{\left(a\right)\left(b\right)}{c}`);
});

// The function asked for, restated as a label.
for (const [input, answer, question, expected] of [
  ['\\cot A=\\frac{13}{84}', '\\frac{13}{84}', 'Find $\\cot A.$', 'correct'],
  ['\\cos\\left(\\frac{3\\pi}{4}\\right)=-\\frac{\\sqrt{2}}{2}', '-\\frac{\\sqrt{2}}{2}', 'Evaluate $\\cos\\tfrac{3\\pi}{4}.$', 'correct'],
  ['\\log_2\\left(8\\right)=3', '3', 'Evaluate $\\log_28.$', 'correct'],
  ['\\tan A=\\frac{13}{84}', '\\frac{13}{84}', 'Find $\\cot A.$', 'incorrect'],
  ['\\cot A=\\frac{84}{13}', '\\frac{13}{84}', 'Find $\\cot A.$', 'incorrect'],
  ['\\cot A=\\frac{13}{84}', '\\frac{13}{84}', undefined, 'incorrect'],
  // The function of an equation to solve is not what is asked.
  ['\\cos\\theta=\\frac{\\pi}{3}', '\\frac{\\pi}{3}', 'Solve $\\cos\\theta=\\tfrac{1}{2}.$', 'incorrect'],
]) {
  test(`a function's label: ${input} for ${question}`, () => {
    assert.equal(checkAnswer(input, answer, { question }), expected);
  });
}

// A multiplication sign with nothing left to multiply out is notation
// (`dotsAreNotation`; December 23, 2026): `k*pi*r^4` graded `form` against
// `k\\pi r^4`, "now write it as a single term". A product still to be worked
// keeps its refusal.
const notationDots = [
  ['k\\cdot\\pi\\cdot r^4', 'k\\pi r^4', 'single-term', 'correct'],
  ['k*\\pi*r^4', 'k\\pi r^4', 'single-term', 'correct'],
  ['-k\\cdot\\pi\\cdot r^4', '-k\\pi r^4', 'single-term', 'correct'],
  ['4\\cdot\\pi\\cdot r^{2}', '4\\pi r^2', 'single-term', 'correct'],
  ['4\\pi\\cdot r^2', '4\\pi r^2', 'single-term', 'correct'],
  ['r^4\\cdot k\\cdot\\pi', 'k\\pi r^4', 'single-term', 'correct'],
  ['\\frac12\\cdot k', '\\frac{k}{2}', 'single-term', 'correct'],
  ['\\frac{1}{2}\\cdot k', '\\frac{k}{2}', 'single-term', 'correct'],
  ['18\\cdot\\sqrt2\\cdot\\pi^2', '18\\sqrt2\\pi^2', 'single-term', 'correct'],
  ['\\pi\\cdot e^{2}', '\\pi e^2', 'single-term', 'correct'],
  ['a_1\\cdot a_2', 'a_1a_2', 'single-term', 'correct'],
  ['m\\cdot v_{0}^{2}', 'mv_0^2', 'single-term', 'correct'],
  ['36\\cdot\\pi', '36\\pi', 'evaluated-trig radians single-term', 'correct'],
  ['2\\pi\\cdot3', '6\\pi', 'single-term', 'form'],
  ['5x\\cdot x', '5x^2', 'single-term', 'form'],
  ['5\\cdot x\\cdot x', '5x^2', 'single-term', 'form'],
  ['3\\cdot2\\cdot\\pi', '6\\pi', 'single-term', 'form'],
  ['\\pi\\cdot6', '6\\pi', 'single-term', 'form'],
  ['270\\cdot\\frac{\\pi}{180}', '\\frac{3\\pi}{2}', 'radians single-term', 'form'],
  ['\\tfrac{3}{7}\\cdot21n', '9n', 'single-term', 'form'],
  ['\\sqrt2\\cdot\\sqrt3\\cdot x', '\\sqrt6x', 'single-term', 'form'],
  ['x\\cdot\\sqrt{x}', 'x^{3/2}', 'single-term', 'form'],
  ['e^2\\cdot e^3', 'e^5', 'single-term', 'form'],
  ['r\\cdot k\\cdot r^3\\pi', 'k\\pi r^4', 'single-term', 'form'],
  ['\\frac{4}{2}\\cdot x', '2x', 'single-term', 'form'],
  ['1\\cdot x', 'x', 'single-term', 'form'],
  ['x\\cdot y^0', 'x', 'single-term', 'form'],
  ['i\\cdot i', '-1', 'single-term', 'form'],
  ['(5x)\\cdot y', '5xy', 'single-term', 'form'],
  ['k\\cdot\\pi\\cdot r^3', 'k\\pi r^4', 'single-term', 'incorrect'],
  ['y=5\\cdot x^2', 'y=5x^2', 'single-term', 'correct'],
];
test('single-term reads a multiplication sign that is only notation', async (t) => {
  for (const [typed, key, form, expected] of notationDots) {
    await t.test(`${typed}  vs  ${key}  [${form}]`, () => {
      assert.equal(checkAnswer(typed, key, { form }), expected);
    });
  }
});

test('a line\'s unit vector after a signed number is a label, hat and all (Physics 1 pilot, "−16 m û")', () => {
  const R = String.raw;
  const two = { form: 'sig-figs:2 last-digit:0' };
  gradesAs([
    ...['-16u', R`-16\hat{u}`, R`-16\hat{\mathbf{u}}`, R`-16\mathbf{\hat{u}}`, R`-16\hat u`, '-16û', R`-16\text{m}\hat{u}`, R`-16\text{ m }\hat{\mathbf{u}}`, R`(-16\text{m})\hat{u}`]
      .map((typed) => [typed, '-16', two, 'unit']),
    [R`-16.0\hat{u}`, '-16', two, 'form'],
    // A wrong number, the vector alone, a sum, and a component's own unit vector are not that label.
    ...[R`16\hat{u}`, R`-15\hat{u}`, R`\hat{u}`, R`-16+\hat{u}`, R`-16\hat{u}\hat{u}`, R`-16\hat{i}`, R`-16\hat{\mathbf{j}}`]
      .map((typed) => [typed, '-16', two, 'incorrect']),
  ]);
});

test('a component\'s number in parentheses after a minus is that number (Physics 1 pilot)', () => {
  const R = String.raw;
  const fly = R`\langle -5.0,-3.0\rangle`;
  const two = { form: 'sig-figs:2 last-digit:0' };
  gradesAs([
    ...['(-5.0)i-(3.0)j', '(-5.0)i+(-3.0)j', '-(5.0)i-(3.0)j', '-5.0i-(3.0)j', '-(3.0)j+(-5.0)i', R`\left(-5.0\right)\hat{i}-\left(3.0\right)\hat{j}`]
      .map((typed) => [typed, fly, two, 'correct']),
    ...['(-5)i-(3)j', '(-5.04)i-(3.00)j', '-(5i+3j)'].map((typed) => [typed, fly, two, 'form']),
    // `form` until December 27, 2026: a minus in front of the whole vector is distributed (5.2, below).
    ['-(5.0i+3.0j)', fly, two, 'correct'],
    // The sign stays the number's: the allowance is counted from −3.0.
    ['(-5.0)i-(3.1)j', fly, { form: 'sig-figs:2 last-digit:1' }, 'correct'],
    ['(-5.0)i-(3.2)j', fly, { form: 'sig-figs:2 last-digit:1' }, 'incorrect'],
    ...['(-5.0)i+(3.0)j', '(5.0)i-(3.0)j', '(-5.0)i-(-3.0)j', '-(-5.0)i-(3.0)j', '(-5.0)i-(3.1)j'].map((typed) => [typed, fly, two, 'incorrect']),
  ]);
});

// Physics 1, Section 2.1 (December 23, 2026): a length or an angle measured
// on the learner's own drawing is compared at the place its question names.
test('`drawn`: a measured value is graded at its place, whatever count of figures it shows', async () => {
  const { DRAWN_NEAR_MISS_FEEDBACK, DRAWN_ROUND_FEEDBACK } = await import('./check-answer.mjs');
  const form = (n, k) => `sig-figs:${n} last-digit:${k} drawn`;
  for (const [typed, key, n, k, verdict, said] of [
    // Fewer figures: by value, never "right as far as it goes".
    ['40', '36', 2, 1, 'incorrect', ''],
    ['70', '65', 2, 1, 'incorrect', ''],
    ['30', '28', 2, 1, 'incorrect', DRAWN_NEAR_MISS_FEEDBACK],
    ['130', '134', 3, 2, 'incorrect', DRAWN_NEAR_MISS_FEEDBACK],
    ['4', '3.8', 2, 1, 'incorrect', DRAWN_NEAR_MISS_FEEDBACK],
    ['7', '7.0', 2, 1, 'correct'],
    ['14', '14.3', 3, 2, 'incorrect', DRAWN_NEAR_MISS_FEEDBACK],
    ['80', '80', 2, 1, 'correct'],
    ['7.0', '7.0', 2, 1, 'correct'],
    // The key's place: inside the allowance, on its edge, past it.
    ['37', '36', 2, 1, 'correct'],
    ['38', '36', 2, 1, 'incorrect', DRAWN_NEAR_MISS_FEEDBACK],
    ['39', '36', 2, 1, 'incorrect', ''],
    ['136', '134', 3, 2, 'correct'],
    ['137', '134', 3, 2, 'incorrect', DRAWN_NEAR_MISS_FEEDBACK],
    ['101', '99', 2, 2, 'correct'],
    // More figures, rounding into the allowance or not.
    ['36.4', '36', 2, 1, 'form', DRAWN_ROUND_FEEDBACK],
    ['37.4', '36', 2, 1, 'form', DRAWN_ROUND_FEEDBACK],
    ['37.6', '36', 2, 1, 'incorrect', DRAWN_NEAR_MISS_FEEDBACK],
    ['7.02', '7.0', 2, 1, 'form', DRAWN_ROUND_FEEDBACK],
    // The rest of a measured key's reading stands.
    ['28\\text{ km}', '28', 2, 1, 'unit'],
    ['-28', '28', 2, 1, 'incorrect', WRONG_SIGN_FEEDBACK],
    ['0', '28', 2, 1, 'incorrect', ''],
    ['\\frac{56}{2}', '28', 2, 1, 'form', 'That value is right — now finish the calculation and enter just the result, to the place the question names.'],
  ]) {
    assert.equal(checkAnswer(typed, key, { form: form(n, k) }), verdict, `${typed} against ${key}`);
    if (verdict === 'form') assert.equal(describeFormFeedback(typed, form(n, k), key), said, typed);
    if (verdict === 'incorrect') assert.equal(describeIncorrectFeedback(typed, form(n, k), key), said, typed);
  }
  assert.equal(DRAWN_NEAR_MISS_FEEDBACK, 'Close, but farther off than a careful drawing gives. Check your scale and each angle, and measure again.');
  assert.equal(DRAWN_ROUND_FEEDBACK, 'That value is right — now round it to the place the question names.');
  // Without the token nothing moved.
  assert.equal(checkAnswer('40', '36', { form: 'sig-figs:2 last-digit:1' }), 'form');
  // A number of the stem still earns no sentence.
  assert.equal(checkAnswer('7.20', '7.3', { form: form(2, 2), question: 'then 7.20 km south' }), 'incorrect');
  // Declared beside its pair, with an allowance, on one number, and nothing else.
  assert.equal(measuredKeyProblem('36', form(2, 1)), null);
  assert.match(measuredKeyProblem('36', 'drawn'), /beside `sig-figs:<n> last-digit:<k>`/);
  assert.match(measuredKeyProblem('4.74', 'decimal-places:2 last-digit:1 drawn'), /beside `sig-figs/);
  assert.match(measuredKeyProblem('36', `${form(2, 1)} decimal`), /and nothing else/);
  assert.match(measuredKeyProblem('36', form(2, 0)), /two careful drawings differ/);
  assert.match(measuredKeyProblem('\\langle 3.6,2.8\\rangle', form(2, 1)), /each its own fill-in/);
});

test('the near-miss sentence names the kind of value the page\'s book has in its tables', () => {
  const near = (options) => describeIncorrectFeedback('38', 'sig-figs:2 last-digit:1', '36', options);
  assert.equal(near(), NEAR_MISS_FEEDBACK + NEAR_MISS_TABLE_SENTENCE);
  assert.match(NEAR_MISS_TABLE_SENTENCE, /such as an atomic mass, use/);
  assert.equal(near({ tableExample: '' }), near(), 'a page that names none');
  // A book with its own word for it says so only on an item that sends the
  // learner to a table; Section 3.5's stems give every datum and g.
  const physics = (question, hint) => near({ tableExample: 'a constant from a table of this book', question, hint });
  const told = `${NEAR_MISS_FEEDBACK} If you looked up a value, such as a constant from a table of this book, use every digit the table prints.`;
  assert.equal(physics('Take the mass of Earth from the table of astronomical data in [Appendix D](/x/). Enter the force in newtons.'), told);
  assert.equal(physics('What is its density? Enter it in kg/m³.', 'Use the table of densities in Section 14.1.'), told, 'the hint names it');
  assert.equal(physics('How long a time will a tourist have? Use $g$ = 9.80 m/s². Enter the time in seconds.', 'Draw a time line.'), NEAR_MISS_FEEDBACK);
  assert.equal(physics('A ball rolls off a table 1.20 m high. Enter the time in seconds.', 'Put the origin at the edge of the table.'), NEAR_MISS_FEEDBACK, 'a table to stand on');
  assert.equal(physics(), NEAR_MISS_FEEDBACK);
});

test('one unit letter after a decimal key\'s number is `unit`, as `km` is (Physics 1 §§3.1, 3.6)', () => {
  const R = String.raw;
  const asked = (question, form = 'decimal') => ({ form, variables: 'real', question });
  const seconds = asked(R`A particle has an acceleration $a(t) = \left(5 - \left(10\ \frac{1}{\text{s}}\right)t\right)\ \frac{\text{m}}{\text{s}^2}$. Enter the other time at which the velocity is zero, in seconds.`);
  const newtons = asked('Enter the force in newtons.');
  gradesAs([
    ...['1s', '1 s', R`1\ s`, R`1\,s`, '1.0s', 't=1s', '1m', R`1\text{ s}`, '1h', '1 km'].map((typed) => [typed, '1', seconds, 'unit']),
    ...['2s', R`2\ s`, '-1s', '1x', '1t'].map((typed) => [typed, '1', seconds, 'incorrect']),
    ...['5N', '5J', '5W', '5m^2', '5Nm'].map((typed) => [typed, '5', newtons, 'unit']),
    ['-5m', '-5', asked('Enter the displacement in kilometers.', undefined), 'unit'],
    ['5h', '5', asked('Enter the time in hours.'), 'unit'],
    ['5K', '5', asked('Enter the temperature in kelvins.'), 'unit'],
    [R`\frac{1}{2}h`, R`\frac{1}{2}`, asked('Enter the time in hours.', 'fraction'), 'unit'],
    // The unit asked for is a unit even where its letter names something else.
    ['5m', '5', asked('A crate of mass $m$ slides. Enter the distance in meters.'), 'unit'],
    // A letter of the question is the letter it was, and so is any with no unit named.
    ['5m', '5', asked('A crate of mass $m$ slides. Enter the time in seconds.'), 'incorrect'],
    ['5m', '5', asked('Enter the coefficient.'), 'incorrect'],
    ['5m', '5', { form: 'decimal' }, 'incorrect'],
    ['5m', 'x', newtons, 'incorrect'],
  ]);
});

test('an item that asks a multiple of g calls no value in another unit right (Physics 1 §§3.3, 3.4)', () => {
  const R = String.raw;
  const form = 'sig-figs:3 last-digit:0';
  const question = 'What is its average acceleration in meters per second squared and in multiples of $g$ (9.80 m/s²)? Enter the average acceleration in multiples of $g$.';
  const graded = (typed) => [checkAnswer(typed, '11.1', { form, question }), describeIncorrectFeedback(typed, form, '11.1', { question })];
  for (const typed of ['11.1m/s^2', R`\frac{11.1m}{s^2}`, R`11.1\text{ m/s}^2`, '11.06m/s^2', R`\frac{108m}{s^2}`, '11.1m']) assert.deepEqual(graded(typed), ['incorrect', multipleUnitFeedback('g')], typed);
  assert.doesNotMatch(multipleUnitFeedback('g'), /right/);
  assert.equal(checkAnswer('11.1g', '11.1', { form, question }), 'unit');
  assert.equal(checkAnswer('11.1', '11.1', { form, question }), 'correct');
  assert.deepEqual(graded('108'), ['incorrect', '']);
  // The other half of the same source question asks the value in m/s².
  const metric = question.replace('Enter the average acceleration in multiples of $g$.', 'Enter the average acceleration in m/s².');
  assert.equal(checkAnswer('108m/s^2', '108', { form, question: metric }), 'unit');
});

test('a function of time with the units of its coefficients is `unit` (Physics 1 §3.2)', () => {
  const R = String.raw;
  const item = { variables: 'real', question: R`The position is $x(t) = (-3\ \text{m/s}^2)t^2$. Enter the velocity $v(t)$ in m/s, as an expression in $t$.` };
  gradesAs([
    ...['(-6m/s^2)t', '(-6 m/s^2)t', R`\left(\frac{-6m}{s^2}\right)t`, R`\left(-\frac{6m}{s^{2}}\right)t`, R`(-6\ \text{m/s}^2)t`, R`-\left(\frac{6m}{s^2}\right)t`, R`v(t)=\left(\frac{-6m}{s^2}\right)t`].map((typed) => [typed, '-6t', item, 'unit']),
    ...['(-5m/s^2)t', '(-6m/s^2)t^2', '(-6m/s^2)', '(-6t)t', '(-6x)t'].map((typed) => [typed, '-6t', item, 'incorrect']),
    // Each coefficient has its own unit.
    [R`(5.0m/s)t-(10m/s^2)t^2`, '5.0t-10t^{2}', item, 'unit'],
    [R`(5.0m/s)t-(11m/s^2)t^2`, '5.0t-10t^{2}', item, 'incorrect'],
    // A letter of the question is no unit, and none is read where no unit is asked.
    ['(6m)t', '6t', { variables: 'real', question: 'A crate has mass $m$. Enter the force in newtons, as an expression in $t$.' }, 'incorrect'],
    ['(-6m/s^2)t', '-6t', { variables: 'real' }, 'incorrect'],
  ]);
});

test('one number between angle brackets gets the number\'s sentence (Physics 1 §3.1, Problem 25)', () => {
  const R = String.raw;
  const key = R`\langle -2.0,0\rangle`;
  const options = { form: 'sig-figs:2 last-digit:0' };
  for (const typed of ['<-2.0>', R`\langle-2.0\rangle`, R`\left\langle-2.0\right\rangle`, '<-3.0>']) {
    assert.equal(checkAnswer(typed, key, options), 'form', typed);
    assert.equal(describeFormFeedback(typed, options.form, key, options), describeFormFeedback('-2.0', options.form, key, options), typed);
  }
  assert.match(describeFormFeedback('<-2.0>', options.form, key, options), /That is a number, and the answer is a vector/);
  for (const typed of ['<>', '<-2.0,>']) assert.equal(checkAnswer(typed, key, options), 'invalid', typed);
  assert.equal(checkAnswer('<-2.0,0>', key, options), 'correct');
});

test('a unit after an expression in letters is `unit` (Physics 1, a function of time)', () => {
  const R = String.raw;
  const real = { variables: 'real', question: 'Enter the velocity $v(t)$ in meters per second, as an expression in $t$.' };
  const velocity = '10-4t';
  gradesAs([
    [velocity, velocity, real, 'correct'],
    // The question names the unit, so any unit is told to go, as after a number.
    ...['(10-4t) m/s', '10-4t m/s', R`(10-4t)\text{m/s}`, R`(10-4t)\ \text{m/s}`, R`(10-4t)\frac{m}{s}`, '(10-4t)m/s^2', '(10-4t)m/s²', '(10-4t) km/h', '(10-4t) m',
      '(10-4t) s', '(10-4t) N', '(10-4t) J', '(10-4t) W', '(10-4t) Pa', '(10-4t) Hz', '(10-4t) rad', '(10-4t) rad/s', '(10-4t) cm', '(10-4t) km', '(10-4t) kg',
      R`(10-4t) N\cdot m`, '(10-4t) kg m/s', R`(10-4t) kg\cdot m/s`, R`(10-4t) kg\cdot\frac{m}{s}`, '(10-4t) m s^{-1}', R`(10-4t)\text{ meters per second}`,
      // As the field sends a typed slash.
      R`\frac{\left(10-4t\right)m}{s}`, R`10-\frac{4tm}{s}`, R`\frac{\left(10-4t\right)\mathrm{km}}{h}`,
      'v(t)=(10-4t) m/s', R`v=\frac{(10-4t)m}{s}`, '(-4t+10) m/s', '2(5-2t) m/s'].map((typed) => [typed, velocity, real, 'unit']),
    // Wrong without its unit, or no unit at all.
    ...['(10-5t) m/s', '(10-5t) kg', R`\frac{(10-5t)m}{s}`, '(10-4T) m/s', '10m/s-4tm/s^2', '(10-4t)t', '(10-4t)x', '(10-4t)/s', R`\frac{10-4t}{s}`].map((typed) => [typed, velocity, real, 'incorrect']),
    [R`(\frac{5}{2}t^2-\frac{5}{3}t^3) m`, R`\frac{5}{2}t^{2}-\frac{5}{3}t^{3}`, real, 'unit'],
    ['20.0(1-e^{-0.01t}) m/s', '20.0(1-e^{-0.01t})', real, 'unit'],
    [R`-1.05\sin\frac{(0.52t)m}{s}`, R`-1.05\sin(0.52t)`, real, 'unit'],
    ['(10-4t) m/s', velocity, { question: 'Enter $v(t)$ in m/s.' }, 'unit'],
    // No unit named for the answer: no unit reading, as before.
    ['(10-4t) m/s', velocity, { variables: 'real' }, 'incorrect'],
    ['(10-4t) m/s', velocity, { question: 'Enter $v(t)$ as an expression in $t$, with $t$ in seconds.' }, 'incorrect'],
    // A raised or lowered letter is no unit.
    ...['x^m', 'x^{m}', 'x_m', 'x_{m}'].map((typed) => [typed, 'x', real, 'incorrect']),
  ]);
});

test('a letter the key or the question has is never read as a unit', () => {
  const R = String.raw;
  const asked = (question) => ({ variables: 'real', question: `${question} Enter it in newtons.` });
  gradesAs([
    ['mg', 'mg', {}, 'correct'],
    ['mg m', 'mg', {}, 'incorrect'],
    ['mg g', 'mg', {}, 'incorrect'],
    ['mg N', 'mg', asked(R`Enter the force in newtons, in terms of $m$ and $g$.`), 'unit'],
    ['mg N', 'mg', asked(R`The normal force $N$ balances the weight. Enter it in terms of $m$ and $g$.`), 'incorrect'],
    [R`mg\text{ N}`, 'mg', asked(R`The normal force $N$ balances the weight.`), 'unit'],
    [R`mg\sin\theta m`, R`mg\sin\theta`, {}, 'incorrect'],
    [R`mg\sin\theta s`, R`mg\sin\theta`, asked(R`The block slides a distance $s$ down the incline.`), 'incorrect'],
    [R`\frac{J}{m} W`, R`\frac{J}{m}`, asked(R`An impulse $J$ acts on a crate of weight *W* and mass $m$.`), 'incorrect'],
    [R`\frac{J}{m}J`, R`\frac{J}{m}`, {}, 'incorrect'],
    // A unit printed in the question is no letter of it, and m/s is a unit where only m is a mass.
    ['(10-4t) m', '10-4t', asked(R`$x(t)=(10-4t)\ \text{m}$`), 'unit'],
    ['at m/s', 'at', asked(R`A crate of mass $m$ starts from rest.`), 'unit'],
    ['2x m', '3x', { accept: '2x;;m' }, 'incorrect'],
  ]);
});

test('a unit after a vector of functions, and after a vector the field has put over a slash', () => {
  const R = String.raw;
  const key = R`\langle 8.0t,0,6.0t^{2}\rangle`;
  gradesAs([
    ['8ti+6t^2k', key, {}, 'correct'],
    ...['(8ti+6t^2k) m/s', '<8t,0,6t^2> m/s', '8ti+6t^2k m/s', R`\frac{\left(8ti+6t^2k\right)m}{s}`, R`v(t)=\frac{(8ti+6t^2k)m}{s}`].map((typed) => [typed, key, {}, 'unit']),
    ...['(8ti+6t^2j) m/s', R`\frac{(8ti+6t^2j)m}{s}`, R`8ti+\frac{6t^2km}{s}`].map((typed) => [typed, key, {}, 'incorrect']),
    [R`\frac{(10i+20tj)kgm}{s}`, R`\langle 10,20t\rangle`, {}, 'unit'],
    [R`\frac{(-5.0i-3.0j)m}{s}`, R`\langle -5.0,-3.0\rangle`, { form: 'sig-figs:2 last-digit:0' }, 'unit'],
  ]);
});

test('a true identity in sines and cosines has one verdict on every call', () => {
  const R = String.raw;
  const key = R`2\cos(\frac{y}{2})\cos(kx-t+\frac{y}{2})`;
  for (let i = 0; i < 200; i += 1) {
    assert.equal(checkAnswer(R`\cos(kx-t)+\cos(kx-t+y)`, key, { variables: 'real' }), 'correct', `call ${i}`);
    assert.equal(checkAnswer(R`\cos(kx-t)-\cos(kx-t+y)`, key, { variables: 'real' }), 'incorrect', `call ${i}`);
  }
});

import * as graderModule from './check-answer.mjs';

test('no sentence the grader writes holds TeX: the field shows it as text (Physics 1 §2.4, December 24, 2026)', () => {
  const R = String.raw;
  const sentences = [];
  for (const [name, value] of Object.entries(graderModule)) {
    if (!/FEEDBACK|_SENTENCE$/.test(name)) continue;
    for (const sentence of typeof value === 'string' ? [value] : Object.values(value)) sentences.push([name, sentence]);
  }
  assert.ok(sentences.length >= 25, `${sentences.length} exported sentences`);
  for (const token of ANSWER_FORM_TOKENS) {
    const declared = token.replace('<n>', '3').replace('<k>', '1').replace('<division>', '5').replace(/<[a-z]+>/, 'x');
    sentences.push([declared, describeAnswerForm(declared)]);
  }
  for (const variable of ['x', 'theta', R`\theta`, R`\rho`]) sentences.push(['differential', differentialMissingFeedback(variable)], ['differential', differentialMisplacedFeedback(variable)]);
  for (const reason of ['none-of-two', 'one-of-two', 'more-than-two', 'other-two', 'part-of-two', 'unmatched']) sentences.push([reason, twoConstantFeedback(reason, ['c_1', 'C_{12}'])]);
  sentences.push(['subscript', subscriptFeedback([R`\theta_0`, 'c_12', 'm_1'])]);
  for (const [name, sentence] of sentences) assert.doesNotMatch(sentence, /[$\\{}]|_\d/, `${name}: ${sentence}`);
  assert.equal(describeFormFeedback('-40', undefined, R`\langle 0,0,-40\rangle`),
    'That is a number, and the answer is a vector — write it in component form, between angle brackets, or with i, j, k.');
});

test('the key\'s own number at other figures is `form` though the stem prints it, and a digit in a name is no stem number (Physics 1 §2.3)', async () => {
  const { stemNumerals } = await import('./check-answer.mjs');
  const R = String.raw;
  const three = 'sig-figs:3 last-digit:0';
  const four = 'sig-figs:4 last-digit:0';
  const two = R`Given $\vec{\mathbf{A}} = (3.00\hat{\mathbf{i}} - 4.00\hat{\mathbf{j}} + 4.00\hat{\mathbf{k}})$ m and $\vec{\mathbf{B}} = (2.00\hat{\mathbf{i}} + 3.00\hat{\mathbf{j}} - 7.00\hat{\mathbf{k}})$ m, find $\vec{\mathbf{D}} = 2\vec{\mathbf{A}} - \vec{\mathbf{B}}$. Enter the $x$-component of the displacement in meters.`;
  const planes = R`One plane is a cargo carrier Boeing 747 climbing at $10^\circ$ above the horizontal. The DC-3 is at an altitude of 3000 m. The other plane is a Douglas DC-3 climbing at $5^\circ$. Enter the $z$-component of the position in kilometers.`;
  gradesAs([
    ...['4', '4.0', '4.000'].map((typed) => [typed, '4.00', { form: three, question: two }, 'form']),
    ['4.00', '4.00', { form: three, question: two }, 'correct'],
    ...['3', '3.00', '2.00', '-4', '-7.00'].map((typed) => [typed, '4.00', { form: three, question: two }, 'incorrect']),
    ...['3', '3.0', '3.00'].map((typed) => [typed, '3.000', { form: four, question: planes }, 'form']),
    ['3000', '3.000', { form: four, question: planes }, 'incorrect'],
    // Not the 3 of DC-3 nor the 747: right as far as they go.
    ['3', '3.2', { form: 'sig-figs:2 last-digit:0', question: planes }, 'form'],
    ['747', '747.3', { form: four, question: planes }, 'form'],
    // What the echo rule is for stands: a stem number that only rounds to the key, or that the key rounds to.
    ['3000', '3010', { form: 'sig-figs:3 last-digit:0', question: planes }, 'incorrect'],
    ['13.0', '13.4', { form: 'sig-figs:2 last-digit:1', question: 'He rides a 13.0-km leg east.' }, 'incorrect'],
    ['20', '18', { form: 'sig-figs:2 last-digit:1', question: 'methanol at 20 °C' }, 'incorrect'],
    ['4.0', '4.04', { form: three, question: 'a force of 4.0 N' }, 'incorrect'],
    ['4.7', '4.70', { form: 'decimal-places:2 last-digit:0', question: 'a pH of 4.7' }, 'form'],
  ]);
  const values = (question) => stemNumerals(question).map((n) => n.written);
  assert.deepEqual(values('A Douglas DC-3 climbs; a Boeing 747 follows, full of Freon 12, a gas, and carbon-14 decay. On July 4, a Boeing 747.'), []);
  // Numbers that stay: after a word that is no name, before a unit, a range, a compound, and all of the math.
  assert.deepEqual(values('At 37 °C, from Detroit 60 miles on, 5 K-10 K, 5 K–10 K, a 13.0-km leg, 20-25 mL, on Mars 3.71 m/s², in Denver 20 °C.'),
    ['37', '60', '5', '10', '5', '10', '13.0', '20', '25', '3.71', '20']);
  assert.deepEqual(values(R`Solve $x-3$, $\text{DC-3}$ aside, for \$5 and $A-12$.`), ['3', '3', '5', '12']);
});

test('a bracketed list with too many members only by its thousands commas is told how a comma is read (Physics 1 §2.4)', () => {
  const R = String.raw;
  const cross = R`\langle 0,0,20000\rangle`;
  const two = { form: 'sig-figs:2 last-digit:0' };
  // Whatever the components are worth: the sentence says nothing of the value.
  const told = [['<0,0,20,000>', cross], ['<0,0,-20,000>', cross], ['<0,0,30,000>', cross], [R`\left\langle0,0,20,000\right\rangle`, cross], ['<0,0,20,000>N', cross],
    ['<20,000,0>', R`\langle 20000,0\rangle`], ['<1,500,2,000>', R`\langle 1500,2000\rangle`], ['<1,234,567,0>', R`\langle 1234567,0\rangle`]];
  for (const [typed, key] of told) {
    assert.equal(checkAnswer(typed, key, two), 'form', typed);
    assert.equal(describeFormFeedback(typed, two.form, key), VECTOR_FEEDBACK.grouping, typed);
  }
  assert.doesNotMatch(VECTOR_FEEDBACK.grouping, /right|20,?000/);
  gradesAs([
    // The key's own count of members is a vector of that many, never regrouped; and a list no grouping explains.
    ['<20,000,0>', R`\langle 20,0,0\rangle`, {}, 'correct'], ['<20,000>', R`\langle 20000,0\rangle`, {}, 'incorrect'],
    ...['<1,2,3,4>', '<0,0,0,20>', '<0,0,2,0000>', '<0,0,20,00>', '<0,0,0,000>', '<0,0,1234,000>', '<0,0,20,000,5>'].map((typed) => [typed, cross, two, 'incorrect']),
    ['<0,0,20000>', cross, two, 'correct'], ['<3,-4,0>', R`\langle 3,-4\rangle`, {}, 'incorrect'],
  ]);
});

test('a number key that holds an inverse trigonometric function is an exact expression: no sentence asks for its decimal (Physics 1 §2.3)', () => {
  const R = String.raw;
  const key = R`-\arctan(2)`;
  const { EXACT_EXPRESSION_FEEDBACK, EXACT_KEY_LETTER_FEEDBACK, INVERSE_TRIG_LETTER_FEEDBACK } = graderModule;
  const field = { question: R`What is the direction angle $\theta_E$? Enter the direction angle as an exact expression with an inverse tangent, measured from the positive $x$-axis, between $-90^\circ$ and $90^\circ$.` };
  const told = (typed, answer, options, sentence) => {
    assert.equal(checkAnswer(typed, answer, options), 'form', typed);
    assert.equal(describeFormFeedback(typed, undefined, answer), sentence, typed);
  };
  told(R`\tan^{-1}\left(\frac{E_{y}}{E_{x}}\right)`, key, field, INVERSE_TRIG_LETTER_FEEDBACK);
  // A response with no inverse function is not told that the answer has one.
  told(R`\theta_E+x`, key, field, EXACT_KEY_LETTER_FEEDBACK);
  told(R`\int_0^1\frac{1}{1+9x^2}dx`, R`\frac{1}{3}\arctan(3)`, {}, EXACT_KEY_LETTER_FEEDBACK);
  for (const sentence of [EXACT_KEY_LETTER_FEEDBACK, INVERSE_TRIG_LETTER_FEEDBACK]) assert.doesNotMatch(sentence, /a number|[Ee]valuate/);
  for (const typed of ['-63.4', '-63.43', '-63.435', R`-63.4^\circ`, R`\theta=-63.4`, R`\approx-63.4`, '-1.107', '-1.11']) told(typed, key, field, EXACT_EXPRESSION_FEEDBACK);
  told('0.416', R`\frac{1}{3}\arctan(3)`, {}, EXACT_EXPRESSION_FEEDBACK);
  gradesAs([
    [key, key, field, 'correct'], [R`\tan^{-1}(-2)`, key, field, 'correct'], [R`\arctan(2)`, key, field, 'incorrect'],
    ...['63.4', '-63.5', '-63.3', '-63', '-1.1', '-26.6', '296.6'].map((typed) => [typed, key, field, 'incorrect']),
    // In degrees only where the question speaks of degrees, or the response carries the mark.
    ['-63.4', key, { question: 'Enter the angle in radians.' }, 'incorrect'], [R`-63.4^\circ`, key, {}, 'form'],
    // A list key, and a key with no inverse function, as before.
    ['0.416', R`\arctan(3),2`, {}, 'incorrect'], ['1.414', R`\sqrt{2}`, {}, 'incorrect'],
  ]);
  assert.equal(describeFormFeedback('x', undefined, R`\sqrt{2}`), NUMBER_KEY_FEEDBACK);
});

test('a response right against an accepted key but for its form gets that key\'s sentence (Physics 1 Chapter 2 Review)', () => {
  const R = String.raw;
  const key = R`\langle -4.0,3.0\rangle`;
  const two = 'sig-figs:2 last-digit:0';
  const item = { accept: R`\langle 4.0,-3.0\rangle` };
  const told = (typed, options, sentence, answer = key, form = two) => {
    assert.equal(checkAnswer(typed, answer, { form, ...options }), 'form', typed);
    assert.equal(describeFormFeedback(typed, form, answer, options), sentence, typed);
  };
  for (const typed of ['(4.0,-3.0)', '(-4.0,3.0)']) told(typed, item, VECTOR_FEEDBACK.point);
  for (const typed of ['<4,-3>', '4i-3j']) told(typed, item, 'That agrees with the answer as far as it goes — now give it to 2 significant figures.');
  told('4.04i-3.00j', item, 'That value is right — now round it to 2 significant figures.');
  told('5', item, VECTOR_FEEDBACK.scalar);
  // The second of two accepted keys, and an item with none, are as they were or as they should be.
  told('(5,2)', { accept: R`\langle 1,2\rangle;;\langle 5,2\rangle` }, VECTOR_FEEDBACK.point, R`\langle 3,4\rangle`, undefined);
  told('(-4.0,3.0)', {}, VECTOR_FEEDBACK.point);
  told('2.50', { accept: '2.5;;7.25' }, describeAnswerForm('fraction'), R`\frac{5}{2}`, 'fraction');
});

test('an estimate left unrounded is asked for its order of magnitude, and only where the question asks one (Physics 1 §§1.1, 1.5)', () => {
  const R = String.raw;
  const form = 'sig-figs:1 last-digit:0';
  const item = { form, question: 'Take the mass from the table of orders of magnitude, and enter the number of molecules as a power of ten.' };
  for (const [typed, key] of [[R`5.6\times10^{27}`, '10^{28}'], [R`3.3\times10^{50}`, '10^{51}'], [R`3.17\times10^{27}`, '10^{28}'], [R`2.4\times10^{28}`, '10^{28}'], ['60', '10^{2}']]) {
    assert.equal(checkAnswer(typed, key, item), 'form', typed);
    assert.equal(describeFormFeedback(typed, form, key, item), 'Now round that number to its order of magnitude, and enter just the power of ten.', typed);
  }
  for (const typed of ['10^{27}', R`2\times10^{27}`, R`3.1\times10^{27}`, R`4\times10^{28}`, '10^{29}', R`-5.6\times10^{27}`, R`5.6\times10^{-27}`]) assert.equal(checkAnswer(typed, '10^{28}', item), 'incorrect', typed);
  for (const typed of ['10^{28}', R`1\times10^{28}`]) assert.equal(checkAnswer(typed, '10^{28}', item), 'correct', typed);
  // A number of the stem is refused, an SI prefix's factor has no such rounding, and a key with its coefficient is a measurement.
  assert.equal(checkAnswer('80', '10^{2}', { form, question: 'A person lives 80 years. Enter the order of magnitude.' }), 'incorrect');
  assert.equal(checkAnswer(R`5\times10^{-3}`, '10^{-2}', { form, question: 'Give the quantity indicated by “c”. Enter the quantity as a power of ten.' }), 'incorrect');
  assert.equal(checkAnswer(R`5\times10^{-3}`, '10^{-2}', { form }), 'incorrect');
  assert.equal(checkAnswer(R`8\times10^{3}`, R`1\times10^{4}`, item), 'incorrect');
});

test('a dimension: a wrong letter is told nothing, and "L⁰ = 1" is graded by its sides (Physics 1 §1.4)', () => {
  const R = String.raw;
  const item = { accept: '1', question: R`What are the dimensions of $\theta$? Enter the dimension of $\theta$ as a product of powers of L, M, and T.` };
  for (const typed of ['1', 'L^0', 'L^{0}', 'L^0=1', 'L^0M^0T^0=1', R`\theta=1`, R`[\theta]=1`]) assert.equal(checkAnswer(typed, 'L^{0}', item), 'correct', typed);
  for (const typed of ['L', 'T', 'LT^{-1}', '0', 'L=1', 'LT^{-1}=1', 'L^0=2', 'L^0=']) assert.notEqual(checkAnswer(typed, 'L^{0}', item), 'correct', typed);
  for (const typed of ['L', 'T', 'LT^{-1}']) assert.equal(checkAnswer(typed, 'L^{0}', item), 'incorrect', `${typed} is wrong, and "the answer is a number" would say what is right`);
  const speed = { question: R`What is the dimension of $v$? Enter the dimension of $v$ as a product of powers of L, M, and T.` };
  for (const typed of ['LT^{-1}', 'v=LT^{-1}', R`[v]=LT^{-1}`, R`\frac{L}{T}`, R`LT^{-1}=\frac{L}{T}`]) assert.equal(checkAnswer(typed, 'LT^{-1}', speed), 'correct', typed);
  assert.equal(checkAnswer('LT^{-1}=LT^{-2}', 'LT^{-1}', speed), 'incorrect');
  // Outside the row a letter against a number is told so, as before.
  assert.equal(checkAnswer('L', '1', {}), 'form');
  assert.equal(describeFormFeedback('L', undefined, '1'), NUMBER_KEY_FEEDBACK);
});

test('an exponent pasted with its sign and no braces is the exponent, and a lone sign is no answer (Physics 1 §1.4)', () => {
  const R = String.raw;
  const item = { question: 'Enter the dimension of $v$ as a product of powers of L, M, and T.' };
  for (const [typed, key, verdict] of [
    ['LT^-1', 'L', 'incorrect'], ['LT^-2', 'L', 'incorrect'], ['T^-1L', 'L', 'incorrect'], ['LT^−1', 'L', 'incorrect'],
    ['LT^-1', 'LT^{-1}', 'correct'], ['LT^−1', 'LT^{-1}', 'correct'], ['T^-1L', 'LT^{-1}', 'correct'], ['ML^-3', 'ML^{-3}', 'correct'], ['LT^-2', 'LT^{-1}', 'incorrect'],
    ['LT^-', 'L', 'invalid'], ['LT^*', 'L', 'invalid'], [R`LT^-\frac12`, 'L', 'invalid'],
  ]) assert.equal(checkAnswer(typed, key, item), verdict, `${typed} against ${key}`);
  // In every book, not in this row alone.
  for (const [typed, key, verdict] of [
    ['x^-2', 'x^{-2}', 'correct'], ['x^-12', 'x^{-12}', 'correct'], ['e^-x', 'e^{-x}', 'correct'], ['2^-3', R`\frac18`, 'correct'], ['xy^-1', 'x', 'incorrect'], ['x^-2', 'x', 'incorrect'],
  ]) assert.equal(checkAnswer(typed, key, {}), verdict, `${typed} against ${key}`);
});

test('a dimension right but for its capitals is asked for them (Physics 1 §1.4)', () => {
  const R = String.raw;
  const item = { question: 'Enter the dimension of $v$ as a product of powers of L, M, and T.' };
  for (const typed of ['lt^{-1}', 'lt^-1', 'l/t', R`\frac{l}{t}`, 'Lt^{-1}', '[v]=lt^{-1}']) {
    assert.equal(checkAnswer(typed, 'LT^{-1}', item), 'form', typed);
    assert.equal(describeFormFeedback(typed, undefined, 'LT^{-1}', item), 'Use capital letters: L, M, and T.', typed);
  }
  for (const typed of ['lt^{-2}', 'l', 'm/s', R`\frac{m}{s}`, 'v']) assert.equal(checkAnswer(typed, 'LT^{-1}', item), 'incorrect', typed);
  for (const typed of ['l^0', 'l^0=1']) assert.equal(checkAnswer(typed, 'L^{0}', { ...item, accept: '1' }), 'form', typed);
  assert.equal(checkAnswer('l', 'L^{0}', { ...item, accept: '1' }), 'incorrect');
  // A variable elsewhere keeps its case.
  assert.equal(checkAnswer('lt^{-1}', 'LT^{-1}', {}), 'incorrect');
});

test('a bare power of ten: no unit talk where the closing names none, and no figures to count (Physics 1 §§1.1, 1.3, 1.5)', () => {
  const R = String.raw;
  const form = 'sig-figs:1 last-digit:0';
  const count = 'Take the mass from the table of orders of magnitude in [Section 1.1 The Scope and Scale of Physics](/physical-sciences/physics-1/), and enter the number of molecules as a power of ten.';
  const missed = (typed, key, question) => describeIncorrectFeedback(typed, form, key, { question });
  for (const typed of ['10^{25}', '10^{31}', '10^{22}', '10^{34}', '10^{27}']) {
    assert.equal(checkAnswer(typed, '10^{28}', { form, question: count }), 'incorrect');
    assert.equal(missed(typed, '10^{28}', count), '', typed);
  }
  for (const question of ['Take the time from the table in [Section 1.1 The Scope](/x/), and enter the time in seconds, as a power of ten.', 'What is that in square kilometers? Give the surface area in square kilometers, and enter the number as a power of ten.', 'Give the density in Mg/µL, and enter the number as a power of ten.']) {
    assert.match(missed('10^{25}', '10^{28}', question), /Check the unit the question asks for/, question);
  }
  assert.match(missed('1.31', '1310', 'Enter the heat.').concat(describeIncorrectFeedback('1.31', 'sig-figs:3 last-digit:0', '1310', {})), /thousand times off/, 'a measured quantity keeps its sentence');
  for (const typed of [R`10^{9}/10^{-19}`, R`\frac{10^9}{10^{-19}}`, R`10^{9}\cdot10^{19}`]) {
    assert.equal(checkAnswer(typed, '10^{28}', { form, question: count }), 'form', typed);
    assert.equal(describeFormFeedback(typed, form, '10^{28}', { question: count }), 'That value is right — now finish the calculation and enter just the result, as a single power of ten.', typed);
  }
  assert.match(describeFormFeedback(R`4\times5`, form, '20', {}), /to 1 significant figure/);
});

// The engine's "equal" over letters compares at random points in ±1000 to an
// absolute 1e-10, and a quotient over a high power is under that at every one
// of them. So a response with the exponents wrong, or with a stray factor of
// one letter over another (a unit typed after the key), was `correct` on some
// calls and `incorrect` on others: three Elementary Algebra items and one of
// Intermediate Algebra, found by the Physics 1 unit survey and owed in
// `physics.md` until December 24, 2026. An "equal" is now refused where the
// sides are apart at a fixed point. Many calls each: one call proves nothing.
test('a wrong response over a high power is refused on every call, and a right one taken', () => {
  const wrong = [
    [R`-\frac{9}{a^4 b^2}`, R`-\frac{9}{a^5 b}`],
    [R`-\frac{9}{a^5 b}\cdot\frac{a}{b}`, R`-\frac{9}{a^5 b}`],
    [R`-\frac{9}{a^5 b}\text{m/s}`, R`-\frac{9}{a^5 b}`],
    [R`-\frac{9m}{a^5 b s}`, R`-\frac{9}{a^5 b}`],
    [R`\frac{1}{x^5 y^2}`, R`\frac{1}{x^4 y^3}`],
    [R`\frac{y}{x^5 y^3}`, R`\frac{1}{x^4 y^3}`],
    [R`\frac{c}{x^4 y^3 d}`, R`\frac{1}{x^4 y^3}`],
  ];
  const right = [
    [R`-9a^{-5}b^{-1}`, R`-\frac{9}{a^5 b}`],
    [R`-\frac{9b}{a^5 b^2}`, R`-\frac{9}{a^5 b}`],
    [R`\frac{x}{x^5 y^3}`, R`\frac{1}{x^4 y^3}`],
    [R`\frac{1}{x^4}\cdot\frac{1}{y^3}`, R`\frac{1}{x^4 y^3}`],
  ];
  for (let i = 0; i < 40; i += 1) {
    for (const [typed, key] of wrong) assert.equal(checkAnswer(typed, key), 'incorrect', `${typed} against ${key}, call ${i}`);
    for (const [typed, key] of right) assert.notEqual(checkAnswer(typed, key), 'incorrect', `${typed} against ${key}, call ${i}`);
  }
});

test('the zero vector keyed with accept="0": a wrong vector is incorrect, and a unit after the 0 is a unit (Physics 1 §4.1, §2.4)', () => {
  const R = String.raw;
  const zero = R`\langle 0,0,0\rangle`;
  const options = { accept: '0', question: 'What is the velocity of the particle at 0 s? Enter the velocity as a vector, in m/s.' };
  gradesAs([
    ...['8.0i+6.0k', '0i-3.0j+0k', R`\langle 8.0,0,6.0\rangle`, R`8.0\hat{\mathbf{i}}`, 'x', '8.0 m/s'].map((typed) => [typed, zero, options, 'incorrect']),
    ...['0 m/s', '0m/s', R`\frac{0m}{s}`, R`0\ \text{m/s}`, R`\langle 0,0,0\rangle m/s`].map((typed) => [typed, zero, options, 'unit']),
    ...['0', '0.0', '0i+0j+0k', R`\vec{0}`, R`0\hat{\mathbf{k}}`, '<0,0,0>'].map((typed) => [typed, zero, options, 'correct']),
    // One number is still told that the answer is a vector.
    ['8.0', zero, options, 'form'],
    // Without the `accept`, and beside a number key, nothing moved.
    ['0', zero, {}, 'form'], ['x', '0', { accept: '0.0' }, 'form'],
  ]);
});

test('a vector typed with its unit between each coefficient and its unit vector is unit (Physics 1 §4.1, "−6.4 km î + 9.4 km ĵ")', () => {
  const R = String.raw;
  const key = R`\langle -6.4,9.4\rangle`;
  const two = { form: 'sig-figs:2 last-digit:0' };
  gradesAs([
    ...['-6.4 km i + 9.4 km j', '-6.4kmi+9.4kmj', R`-6.4\text{ km}\,\hat{i}+9.4\text{ km}\,\hat{j}`, R`-6.4km\hat{\mathbf{i}}+9.4km\hat{\mathbf{j}}`,
      R`-6.4\operatorname{\mathrm{km}}i+9.4\operatorname{\mathrm{km}}j`, R`-\frac{6.4m}{s}i+\frac{9.4m}{s}j`, R`-6.4\frac{m}{s}i+9.4\frac{m}{s}j`,
      '9.4 km j - 6.4 km i', '-6.4 km i + 9.4j'].map((typed) => [typed, key, two, 'unit']),
    ...['6.4 km i + 9.4 km j', '-6.4 km i - 9.4 km j', '-6.4 km j + 9.4 km i', '-6.4 km i', '-6.4 km i + 9.4 m j', '-6.4 km i + 9.5 km j',
      '-6.4xi+9.4xj'].map((typed) => [typed, key, two, 'incorrect']),
    ['-6.41 km i + 9.40 km j', key, two, 'form'],
    // The k of km is the unit's, and the k after it the unit vector's.
    ['3.0 km k', R`\langle 0,0,3.0\rangle`, two, 'unit'],
    // A letter of the key's own is graded as typed.
    ['3ti+2tj', R`\langle 3t,2t\rangle`, {}, 'correct'], ['3ti+2tj', R`\langle 3,2\rangle`, {}, 'incorrect'],
  ]);
});

test('one component typed with its unit vector gets one verdict, unit, and its own sentence (Physics 1 §4.2, Problem 29)', () => {
  const R = String.raw;
  const ask = { question: 'What is the particle’s velocity at $t$ = 2.0 s? Enter the $x$-component of the velocity in m/s.' };
  const two = { ...ask, form: 'sig-figs:2 last-digit:0' };
  const decimal = { ...ask, form: 'decimal' };
  const dressed = (n) => [`${n}i`, R`${n}\hat{i}`, R`${n}\hat{\mathbf{i}}`, R`${n}\mathbf{\hat{i}}`, R`(${n})\hat{i}`, R`${n}\text{ m/s}\,\hat{i}`, R`(${n}\text{ m/s})\hat{i}`];
  gradesAs([
    ...dressed(12).map((typed) => [typed, '12', two, 'unit']), ...dressed(9).map((typed) => [typed, '9', decimal, 'unit']),
    ...dressed(13).map((typed) => [typed, '12', two, 'incorrect']), ...dressed(8).map((typed) => [typed, '9', decimal, 'incorrect']),
    [R`12.0\hat{i}`, '12', two, 'form'], [R`-\hat{i}`, '-1', decimal, 'unit'],
    ['12i+0j', '12', two, 'incorrect'], [R`\langle 12,0\rangle`, '12', two, 'incorrect'],
    ['12', '12', two, 'correct'], ['12 m/s', '12', two, 'unit'],
    // No component asked: 9i may be the imaginary number.
    ['9i', '9', { form: 'decimal', question: 'Enter the solution.' }, 'incorrect'], ['9i', '9', { form: 'decimal' }, 'incorrect'],
    [R`12\hat{i}`, '12', { form: two.form, question: 'Enter the magnitude in m/s.' }, 'incorrect'],
    ['9i', '9', { form: 'decimal', question: 'Enter the vector with its components in m/s.' }, 'incorrect'],
  ]);
  for (const typed of dressed(12)) assert.equal(describeUnitFeedback(typed, '12', two), COMPONENT_UNIT_FEEDBACK, typed);
  assert.match(COMPONENT_UNIT_FEEDBACK, /enter the number alone/);
  assert.equal(describeUnitFeedback('12 m/s', '12', two), '', 'the field\'s own sentence');
  assert.match(describeFormFeedback(R`12.0\hat{i}`, two.form, '12', two), /round it to 2 significant figures/);
});

test('the field shows the sentence of a unit verdict', async () => {
  const { readFileSync } = await import('node:fs');
  const field = readFileSync(new URL('../../components/math/fill-in.js', import.meta.url), 'utf8');
  assert.match(field, /status === 'unit' && this\._describeUnit \? this\._describeUnit\(latex, this\.answer, options\)/);
  assert.match(field, /\(status === 'unit' && unitMessage\) \|\| MESSAGES\[status\]/);
  assert.match(readFileSync(new URL('../../engines/fillin-engine.js', import.meta.url), 'utf8'), /\bdescribeUnitFeedback\b/);
});

// Physics 1's Chapter 4 Review, the elephant (December 24, 2026). The live
// field sends `4\pi^2\cos\lambda R_{E}` for cos, lambda, R, and a slash after a
// bare angle takes the angle into the fraction, `\cos\frac{\lambda}{T^2}`.
test('a letter typed after a Greek angle is a factor beside the function, where the key writes the function of that angle alone', () => {
  const key = '\\frac{4\\pi^{2}R_{E}\\cos(\\lambda)}{T^{2}}';
  for (const [response, answer, verdict] of [
    ['\\frac{\\left(4\\pi^2\\cos\\lambda R_{E}\\right)}{T^2}', key, 'correct'],
    ['\\frac{4\\pi^2\\cos\\lambda R_E}{T^2}', key, 'correct'],
    ['\\left(\\frac{2\\pi}{T}\\right)^2\\cos\\lambda R_{E}', key, 'correct'],
    ['4\\pi^2R_{E}\\cos\\lambda T^{-2}', key, 'correct'],
    ['4\\pi^2R_E\\cos\\lambda/T^2', key, 'correct'],
    ['\\cos\\phi r', 'r\\cos\\varphi', 'correct'],
    ['v_0\\sin\\theta t-\\frac{1}{2}gt^2', 'v_0t\\sin\\theta-\\frac{1}{2}gt^2', 'correct'],
    // The other reading still stands first, for a key that is it.
    ['\\cos\\phi r', '\\cos(r\\varphi)', 'correct'],
    // Wrong is wrong in either reading.
    ['\\frac{4\\pi^2\\cos(\\lambda R_E)}{T^2}', key, 'incorrect'],
    ['\\frac{4\\pi^2\\cos\\lambda R_E}{T}', key, 'incorrect'],
    ['\\frac{4\\pi^2\\sin\\lambda R_E}{T^2}', key, 'incorrect'],
    // The key's function has another argument; a number after the angle; a Latin letter; a power on the angle; π.
    ['\\sin\\omega t', 't\\sin(\\omega t)', 'incorrect'],
    // A key that never writes the cosine of θ alone is not met by the second reading.
    ['\\cos\\theta r', '\\frac{r}{\\sec\\theta}', 'incorrect'],
    ['\\cos\\theta2', '2\\cos\\theta', 'incorrect'],
    ['\\cos 2\\theta', '2\\cos\\theta', 'incorrect'],
    ['\\cos\\theta/2', '\\frac{\\cos\\theta}{2}', 'incorrect'],
    ['\\sin xy', 'y\\sin x', 'incorrect'],
    ['\\cos\\theta^2r', 'r\\cos\\theta', 'incorrect'],
    ['\\sin\\pi x', 'x\\sin\\pi', 'incorrect'],
  ]) assert.equal(checkAnswer(response, answer), verdict, `${response} against ${answer}`);
});

test('a slash that took a bare angle into its fraction is told so, where the fraction of the function is the answer', async () => {
  const { describeIncorrectFeedback, functionOfFractionFeedback } = await import('./check-answer.mjs');
  const key = '\\frac{4\\pi^{2}R_{E}\\cos(\\lambda)}{T^{2}}';
  for (const response of ['4\\pi^2R_{E}\\cos\\frac{\\lambda}{T^2}', '4\\pi^2\\cos\\frac{\\lambda R_{E}}{T^2}']) {
    assert.equal(checkAnswer(response, key), 'incorrect', response);
    assert.equal(describeIncorrectFeedback(response, undefined, key), functionOfFractionFeedback('cos', 'λ'), response);
  }
  assert.equal(describeIncorrectFeedback('4\\pi^2R_{E}\\cos\\frac{\\lambda}{T}', undefined, key), '', 'a wrong fraction gets no sentence');
  assert.equal(describeIncorrectFeedback('\\cos\\frac{x}{2}', undefined, '\\frac{\\cos(3x)}{2}'), '', 'nor does another argument');
});

// University Physics prints an opposite force with one minus in front of the
// whole vector, "F₃ = −(95 î + 280 ĵ) N" (Physics 1, 5.2, December 27, 2026).
test('a minus sign in front of one measured vector is distributed over it, and nothing else in front of one is', () => {
  const key = '\\langle -9.5\\times10^{1},-2.8\\times10^{2}\\rangle';
  const measured = 'sig-figs:2 last-digit:0';
  for (const [response, answer, form, verdict] of [
    ['-(95i+280j)', key, measured, 'correct'],
    ['-\\left(95\\hat{i}+280\\hat{j}\\right)', key, measured, 'correct'],
    ['\\vec{F}_3=-(95i+280j)', key, measured, 'correct'],
    ['-(9.5\\times10^{1}i+2.8\\times10^{2}j)', key, measured, 'correct'],
    ['-<95,280>', key, measured, 'correct'],
    ['-\\langle 95,280\\rangle', key, measured, 'correct'],
    ['-(-95i-280j)', '\\langle 95,2.8\\times10^{2}\\rangle', measured, 'correct'],
    ['-(1500i-2000j)', '\\langle -1.5\\times10^{3},2.0\\times10^{3}\\rangle', measured, 'correct'],
    ['-(1,500i-2,000j)', '\\langle -1.5\\times10^{3},2.0\\times10^{3}\\rangle', measured, 'correct'],
    ['-(20i)', '\\langle -20,0\\rangle', measured, 'correct'],
    ['-(3.9i+3.2j)', '\\langle -3.8,-3.2\\rangle', 'sig-figs:2 last-digit:1', 'correct'],
    ['-(95i+280j)\\text{ N}', key, measured, 'unit'],
    // The sign belongs to every component, and a missing one is wrong.
    ['-(95i-280j)', key, measured, 'incorrect'],
    ['(95i+280j)', key, measured, 'incorrect'],
    ['-<95,-280>', key, measured, 'incorrect'],
    ['-(95i+280j)', '\\langle 95,2.8\\times10^{2}\\rangle', measured, 'incorrect'],
    ['-(95i+280k)', key, measured, 'incorrect'],
    // Too many figures, a sum left inside, a number in front, a second group.
    ['-(95.3i+280j)', key, measured, 'form'],
    ['-((100-5)i+280j)', key, measured, 'form'],
    ['-(60i+280j+35i)', key, measured, 'form'],
    ['-1(95i+280j)', key, measured, 'form'],
    ['2(3i-4j)', '\\langle 6.0,-8.0\\rangle', measured, 'form'],
    ['-(100i+300j)+(5i+20j)', key, measured, 'form'],
    // An item that counts no figures may ask for the opposite of a printed vector.
    ['-(95i+280j)', '\\langle -95,-280\\rangle', 'whole-number', 'form'],
    ['-(3i-4j)', '-3i+4j', 'unit-vector-form expanded no-like-terms', 'form'],
  ]) assert.equal(checkAnswer(response, answer, { form }), verdict, `${response} against ${answer} under ${form}`);
  assert.equal(checkForm('-(95i+280j)', measured, key), true);
  assert.equal(checkForm('-(95.3i+280j)', measured, key), false);
});

// The block-2 Knowledge Check probe of Physics 1, December 27, 2026: Section
// 5.3's soccer ball prints 0.400 kg and a = 3.00i + 7.00j, and those two typed
// side by side graded `correct`.
test('a measured vector left as a number times a vector is a calculation not finished', () => {
  const force = '\\langle 1.20,2.80\\rangle';
  const measured = 'sig-figs:3 last-digit:0';
  for (const [response, key, form, verdict] of [
    ...['0.400(3.00i+7.00j)', '0.400\\left(3.00\\hat{i}+7.00\\hat{j}\\right)', '0.400\\langle 3.00,7.00\\rangle', '0.400<3.00,7.00>', '0.400\\cdot(3.00i+7.00j)', '(3.00i+7.00j)0.400', '\\frac{0.600i+1.40j}{0.500}']
      .map((typed) => [typed, force, measured, 'form']),
    ['0.400(3.00i-7.00j)', force, measured, 'incorrect'],
    ['0.400(20.0i)', '\\langle 8.00,0\\rangle', measured, 'form'],
    ...['1.20i+2.80j', '<1.20,2.80>', '(1.20i+2.80j)'].map((typed) => [typed, force, measured, 'correct']),
    ['-(1.20i+2.80j)', '\\langle -1.20,-2.80\\rangle', measured, 'correct'],
    // Where no figures are counted, the scalar in front is the vector's own writing.
    ['\\frac15(3i-4j)', '\\langle\\frac35,-\\frac45\\rangle', '', 'correct'],
    ['\\frac{1}{\\sqrt2}(i+j)', '\\langle\\frac{1}{\\sqrt2},\\frac{1}{\\sqrt2}\\rangle', 'exact', 'correct'],
  ]) assert.equal(checkAnswer(response, key, { form }), verdict, `${response} against ${key} under ${form}`);
  assert.equal(checkForm('0.400(3.00i+7.00j)', measured, force), false);
  assert.match(describeFormFeedback('0.400(3.00i+7.00j)', measured, force), /finish the calculation/);
});

// Physics 1's Chapter 5 Review, 89: the source prints "0.40 or 40%", and the
// closing asks "Enter the fraction as a decimal." (December 27, 2026).
test('a percent typed where the fraction is asked as a decimal is the right value in the other writing', async () => {
  const { describeFormFeedback, describeIncorrectFeedback } = await import('./check-answer.mjs');
  const form = 'sig-figs:2 last-digit:0 decimal';
  const asks = 'What fraction or percentage of the nails have been used? Enter the fraction as a decimal.';
  for (const [response, answer, question, verdict] of [
    ['40\\%', '0.40', asks, 'form'],
    ['40.0\\%', '0.40', asks, 'form'],
    ['0.40', '0.40', asks, 'correct'],
    ['40', '0.40', asks, 'incorrect'],
    ['60\\%', '0.40', asks, 'incorrect'],
    ['4.0\\%', '0.40', asks, 'incorrect'],
    // 0.40% is 0.0040, no labelled 0.40.
    ['0.40\\%', '0.40', asks, 'incorrect'],
    // Where the percent is asked, the sign is a label, and 4000% is not 40.
    ['40\\%', '40', 'Enter the percent of the nails used.', 'unit'],
    ['4000\\%', '40', 'Enter the percent of the nails used.', 'incorrect'],
    // A mole fraction is asked by its name, not as a decimal: as before.
    ['41.0\\%', '0.410', 'Enter the mole fraction of C₂H₅OH.', 'incorrect'],
  ]) assert.equal(checkAnswer(response, answer, { form: response.startsWith('41') ? 'sig-figs:3 last-digit:1' : form, question }), verdict, `${response} against ${answer}`);
  assert.equal(describeFormFeedback('40\\%', form, '0.40', { question: asks }), 'That value is right — now write it as a decimal.');
  assert.doesNotMatch(describeIncorrectFeedback('0.40\\%', form, '0.40', { question: asks }), /right/);
});

// Physics 1's Chapter 8 Review, 73: the work of F = bx³ from 0 to D. The
// engine keeps D for the derivative, so the key was `invalid` against itself
// (December 27, 2026).
test('a capital D that the key writes as a letter is a letter', async () => {
  const { checkFormAsGraded, describeFormFeedback } = await import('./check-answer.mjs');
  const key = '\\frac{bD^{4}}{4}';
  const question = 'A force acts from $x$ = 0 to $x = D$. Enter the work in joules, in terms of $b$ and $D$.';
  for (const variables of [undefined, 'real']) {
    for (const [verdict, ...responses] of [
      ['correct', key, 'bD^4/4', '\\frac{bD^4}{4}', '\\frac{1}{4}bD^{4}', '0.25bD^4', 'D^4b/4', 'b\\frac{D^4}{4}', 'bD(D^3)/4', 'W=bD^4/4', '\\frac{b(D)^4}{4}', '\\frac{\\left(bD^4\\right)}{4}', '\\left(\\frac14\\right)bD^4'],
      ['incorrect', 'bD^3', 'bD^4', '\\frac{bD^3}{3}', '\\frac{br^4}{4}', 'bD^3/4', 'bD^4/2', 'bd^4/4', '-bD^4/4', 'D^4/4', 'D', '4', 'bQ^4/4', 'bB^4/4'],
      ['unit', 'bD^4/4\\text{ J}'],
      ['form', '\\int_0^{D}bx^3\\differentialD x'],
      ['invalid', 'bD^4/'],
    ]) for (const response of responses) assert.equal(checkAnswer(response, key, { question, variables }), verdict, response);
  }
  for (const [response, answer, options, verdict] of [
    ['1+D', 'D+1', {}, 'correct'], ['Db', 'bD', {}, 'correct'], ['\\frac{D}{t}', 'D/t', {}, 'correct'],
    // An accepted key's D, and the letter a `solved:` form names.
    ['bD^4/4', 'x^2', { accept: '\\frac{bD^4}{4}' }, 'correct'],
    ['D=\\sqrt{\\frac{2W}{k}}', 'D=\\sqrt{\\frac{2W}{k}}', { form: 'solved:D' }, 'correct'],
    ['W=\\frac{kD^2}{2}', 'D=\\sqrt{\\frac{2W}{k}}', { form: 'solved:D' }, checkAnswer('W=\\frac{kL^2}{2}', 'L=\\sqrt{\\frac{2W}{k}}', { form: 'solved:L' })],
    // Upright letters are no variable, and a key that writes no D is graded as before.
    ['bD^4/4\\text{ Da}', key, {}, checkAnswer('bL^4/4\\text{ Da}', '\\frac{bL^{4}}{4}', {})],
    // …a derivative among them, in either writing.
    ['\\frac{d}{dx}(x^2+3x)', '2x+3', {}, 'form'], ['D(x^2+3x, x)', '2x+3', {}, checkAnswer('\\frac{d}{dx}(x^2+3x)', '2x+3', {})],
    ['D^2', '9', {}, 'invalid'], ['3D^2', '3x^2', {}, 'invalid'], ['D(6,1)', '(6,1)', {}, 'correct'],
  ]) assert.equal(checkAnswer(response, answer, options), verdict, `${response} against ${answer}`);
  assert.equal(checkFormAsGraded('D=\\sqrt{A}', 'solved:D', 'D=\\sqrt{A}'), true);
  assert.equal(checkFormAsGraded('D^2=A', 'solved:D', 'D=\\sqrt{A}'), false);
  assert.match(describeFormFeedback('\\int_0^{D}bx^3\\differentialD x', '', key, { question }), /still asks for the integral/);
});

test('a ratio typed with a colon is told to be one number, where the closing asks a ratio (Physics 1 Sections 7.2 and 7.3)', () => {
  const question = 'Compare them. Enter the ratio of the work on the bullet to the work on the crate as a single number.';
  const graded = (typed, key, form, ask = question) => {
    const verdict = checkAnswer(typed, key, { form, question: ask });
    const line = verdict === 'form' ? describeFormFeedback(typed, form, key, { form, question: ask }) : verdict === 'incorrect' ? describeIncorrectFeedback(typed, form, key, { question: ask }) : '';
    return [verdict, line];
  };
  const TWO = 'sig-figs:2 last-digit:0';
  for (const typed of ['20:1', R`20\colon1`, '20 : 1', '40:2']) assert.deepEqual(graded(typed, '20', TWO), ['form', RATIO_FORM_FEEDBACK], typed);
  assert.deepEqual(graded('2:1', '2', 'whole-number'), ['form', RATIO_FORM_FEEDBACK]);
  assert.deepEqual(graded('12:49', '0.24', TWO), ['form', RATIO_FORM_FEEDBACK], 'its quotient still to round');
  for (const typed of ['1:20', '30:1', '20:0', '0:20']) assert.deepEqual(graded(typed, '20', TWO), ['incorrect', RATIO_FEEDBACK], typed);
  assert.doesNotMatch(RATIO_FEEDBACK, /right/);
  assert.deepEqual(graded('20', '20', TWO), ['correct', '']);
  // Asked for no ratio, or keyed with no plain number, a colon is what it was.
  assert.deepEqual(graded('2:1', '2', 'whole-number', 'Enter the number of blocks.'), ['incorrect', '']);
  assert.deepEqual(graded('41:100', R`\frac{41}{100}`, 'fraction'), ['incorrect', '']);
});

test('a ± for one value is refused with its reason, and the size is not confirmed (Physics 1 Section 8.4)', () => {
  const line = (typed, key, form = '') => {
    assert.equal(checkAnswer(typed, key, { form }), 'incorrect', `${typed} against ${key}`);
    return describeIncorrectFeedback(typed, form, key, {});
  };
  const VELOCITY = R`\sqrt{\frac{2E}{m}}`;
  const POSITION = R`\sqrt{\frac{2E}{k}}\sin\left(\sqrt{\frac{k}{m}}t\right)`;
  assert.equal(line(`\\pm${VELOCITY}`, VELOCITY), PLUS_MINUS_FEEDBACK);
  assert.equal(line(`\\pm${POSITION}`, POSITION), PLUS_MINUS_FEEDBACK);
  assert.equal(line(R`\pm\frac{\sqrt{2Em}}{m}`, VELOCITY), PLUS_MINUS_FEEDBACK, 'the size written another way');
  assert.equal(line(R`\pm\sqrt{\frac{E}{m}}`, VELOCITY), PLUS_MINUS_FEEDBACK, 'the same line over a wrong size');
  assert.equal(line(R`\pm6`, '6', 'whole-number'), PLUS_MINUS_FEEDBACK);
  assert.doesNotMatch(PLUS_MINUS_FEEDBACK, /right/);
  // A key of several values, of a relation, or with ± of its own is not one value.
  assert.equal(line(R`\pm4`, '3,-3'), '');
  assert.equal(line(R`\pm4`, R`\pm3`), '');
  assert.equal(line(R`\pm4`, 'x=3'), '');
  assert.equal(line(VELOCITY.replace('2E', 'E'), VELOCITY), '', 'no ± in the response');
  assert.equal(checkAnswer(R`\pm3`, '3,-3', {}), 'correct');
});

test('a subscripted letter typed without its subscript is form, with how to type one, and never correct (Physics 1\'s Knowledge Check 2, Section 6.1)', () => {
  const TENSION = R`\frac{2m_1m_2}{m_1+m_2}g`;
  const line = (typed, key, options = {}) => {
    const verdict = checkAnswer(typed, key, options);
    return verdict === 'form' ? describeFormFeedback(typed, options.form ?? '', key, options) : verdict;
  };
  // As the field holds the keystrokes `m2g/(m1+m2)`, `(m2*g)/(m1+m2)`, `m2/(m1+m2)→g`.
  for (const typed of [R`\frac{m2g}{\left(m1+m2\right)}`, R`\frac{\left(m2\cdot g\right)}{\left(m1+m2\right)}`, R`\frac{m2}{\left(m1+m2\right)}g`, R`\frac{gm2}{m2+m1}`]) {
    assert.equal(line(typed, R`\frac{m_2}{m_1+m_2}g`), 'That answer is right — now write m₁ and m₂ with their subscripts: type an underscore (_) between the letter and the number, then press the right-arrow key to leave the subscript.', typed);
  }
  assert.equal(line(R`\frac{2m1m_2}{m_1+m_2}g`, TENSION), subscriptFeedback(['m_1']), 'only the letter left bare is named');
  assert.equal(subscriptFeedback(['m_1']), 'That answer is right — now write m₁ with its subscript: type an underscore (_) between the letter and the number, then press the right-arrow key to leave the subscript.');
  assert.match(subscriptFeedback(['a_1', 'a_2', 'a_3']), /write a₁, a₂, and a₃ with their subscripts/);
  // A Greek letter, a braced key, a vector, a list's `accept`, and `D`-lettered neighbours.
  assert.match(line(R`\theta0\cos(\sqrt{\frac{g}{L}}t)`, R`\theta_{0}\cos(\sqrt{\frac{g}{L}}t)`), /write θ₀ with its subscript: type an underscore/);
  assert.equal(line(R`\langle v0t,-\frac{g}{2}t^2\rangle`, R`\langle v_{0}t,-\frac{g}{2}t^{2}\rangle`), subscriptFeedback(['v_0']));
  assert.equal(line('v0t', '2x', { accept: 'v_0t' }), subscriptFeedback(['v_0']));
  // The subscripts typed: correct as before.
  assert.equal(line(R`\frac{\left(m_2g\right)}{\left(m_1+m_2\right)}`, R`\frac{m_2}{m_1+m_2}g`), 'correct');
  // A wrong answer is told nothing of its subscripts; another numeral or letter is another symbol.
  for (const typed of [R`\frac{m1g}{m1+m2}`, R`\frac{m2g}{m1-m2}`, R`\frac{2m2g}{m1+m2}`, R`\frac{m3g}{m1+m3}`, R`\frac{n2g}{n1+n2}`, R`\frac{m12g}{m1+m12}`, R`\frac{mg}{m+m}`]) {
    assert.equal(line(typed, R`\frac{m_2}{m_1+m_2}g`), 'incorrect', typed);
  }
  assert.equal(checkAnswer('x2', '2x', {}), checkAnswer(R`x\cdot2`, '2x', {}), 'a key with no subscript reads no numeral as one');
  assert.equal(line('v0x2', '2v_0x'), subscriptFeedback(['v_0']), 'a numeral after a letter the key gives no such subscript is a factor');
  assert.equal(line('v0.5', '0.5v_0'), 'incorrect', 'a decimal is no subscript');
  // The base of a logarithm is no subscript of a name.
  assert.equal(checkAnswer(R`\log2(x)`, R`\log_2(x)`, {}), 'incorrect');
  // A general solution whose two constants are typed without their subscripts
  // is told the same sentence, not that it "has one" constant; any other
  // fault keeps the sentences of ruling 307.
  const twoConstants = 'c_{1}e^{5x}+c_{2}e^{-2x}';
  for (const typed of ['c1e^{5x}+c2e^{-2x}', 'y=c2e^{-2x}+c1e^{5x}']) {
    assert.equal(line(typed, twoConstants, { form: 'general-solution' }), subscriptFeedback(['c_1', 'c_2']), typed);
    assert.equal(checkAnswer(typed, twoConstants, { form: 'general-solution' }), 'form', typed);
  }
  assert.match(subscriptFeedback(['c_1', 'c_2']), /write c₁ and c₂ with their subscripts/);
  for (const typed of ['c1e^{5x}', 'c1e^{5x}+c2e^{5x}', 'c1e^{5x}+c3e^{-2x}']) {
    assert.doesNotMatch(line(typed, twoConstants, { form: 'general-solution' }), /underscore/, typed);
  }
});

test('a subscript in two parts, v_{1,i}, is one name however it is written; left off or cut short it is form (Physics 1 Chapter 9 Review, Problem 98)', () => {
  const FIRST = R`\frac{m_1-m_2}{m_1+m_2}v_{1,i}`;
  const SECOND = R`\frac{2m_1}{m_1+m_2}v_{1,i}`;
  const question = R`Enter the final velocity of the second object in terms of $m_1$, $m_2$, and $v_{1,\text{i}}$.`;
  const verdict = (typed, key, options = { question }) => checkAnswer(typed, key, options);
  for (const name of ['v_{1,i}', R`v_{1,\text{i}}`, 'v_{1i}', R`v_{1\text{i}}`]) {
    for (const key of [SECOND, SECOND.replace('v_{1,i}', R`v_{1,\text{i}}`), SECOND.replace('v_{1,i}', 'v_{1i}')]) {
      assert.equal(verdict(R`\frac{2m_1${name}}{m_1+m_2}`, key), 'correct', `${name} against ${key}`);
      assert.equal(verdict(R`\frac{m_1${name}}{m_1+m_2}`, key), 'incorrect', `${name}, the 2 dropped`);
      assert.equal(verdict(R`\frac{2m_2${name}}{m_1+m_2}`, key), 'incorrect', `${name}, the masses exchanged`);
    }
    assert.equal(verdict(R`\frac{(m_1-m_2)${name}}{m_1+m_2}`, FIRST), 'correct', name);
    assert.equal(verdict(R`\frac{m_2-m_1}{m_1+m_2}${name}`, FIRST), 'incorrect', name);
  }
  for (const other of ['v_{2,i}', 'v_{1,f}', 'v_i', 'v']) assert.equal(verdict(R`\frac{2m_1${other}}{m_1+m_2}`, SECOND), 'incorrect', other);
  // Cut short, left off, or left early: right, and told how to type it. Wrong: told nothing.
  const TYPE_IT = 'v with the whole subscript 1,i: type an underscore (_) after the letter, then all of its subscript, then press the right-arrow key to leave the subscript.';
  for (const cut of ['v_1', 'v_{1}', 'v1', 'v1,i', 'v_1i']) {
    const typed = R`\frac{2m_1${cut}}{m_1+m_2}`;
    assert.equal(verdict(typed, SECOND), 'form', cut);
    assert.equal(describeFormFeedback(typed, '', SECOND, { question }), `That answer is right — now write ${TYPE_IT}`, cut);
    assert.equal(verdict(R`\frac{2m_2${cut}}{m_1+m_2}`, SECOND), 'incorrect', cut);
  }
  assert.equal(describeFormFeedback(R`\frac{2m1v1,i}{m1+m2}`, '', SECOND, { question }), `That answer is right — now write m₁ and m₂ with their subscripts, and ${TYPE_IT}`);
  // `v_1` where the question gives it another meaning, and `v_0` for the component `v_{0x}`, are other quantities.
  assert.equal(verdict(R`\frac{2m_1v_1}{m_1+m_2}`, SECOND, { question: `${question} Its final speed is $v_1$.` }), 'incorrect');
  assert.equal(verdict('v_0t', 'v_{0x}t', {}), 'incorrect');
  assert.equal(verdict('v_{0,x}t', 'v_{0x}t', {}), 'correct');
  // A list of two such names is a list still, and a word is no split name.
  assert.equal(verdict('v_{1i},v_{2i}', 'v_{1,i},v_{2,i}', {}), 'correct');
  assert.equal(verdict('v_{2,i},v_{1,i}', 'v_{1,i},v_{2,i}', {}), 'incorrect');
  assert.equal(verdict('x_{max}', 'x_{min}', {}), 'incorrect');
});

test('a capital letter the key writes only before a bracket that holds a sum is a variable, not a function (Physics 1 Section 9.6, Problem 69)', () => {
  const KEYS = [R`\frac{3L(\rho_0+\rho_1)}{4(\rho_1+2\rho_0)}`, R`\frac{3}{4}L\left(\frac{\rho_1+\rho_0}{\rho_1+2\rho_0}\right)`, R`\frac{3}{4}L\frac{\rho_1+\rho_0}{\rho_1+2\rho_0}`];
  for (const key of KEYS) {
    for (const right of [...KEYS, R`\frac{3L}{4}\cdot\frac{\rho_0+\rho_1}{\rho_1+2\rho_0}`, R`\frac{3(\rho_0+\rho_1)}{4(\rho_1+2\rho_0)}L`, R`\frac{3\rho_0L+3\rho_1L}{4\rho_1+8\rho_0}`]) {
      assert.equal(checkAnswer(right, key, {}), 'correct', `${right} against ${key}`);
    }
    for (const wrong of [R`\frac{3L(\rho_0+\rho_1)}{4(\rho_0+2\rho_1)}`, R`\frac{L}{2}`, R`\frac{3L}{4}`]) assert.equal(checkAnswer(wrong, key, {}), 'incorrect', `${wrong} against ${key}`);
  }
  assert.equal(checkAnswer(R`L\frac{a+b}{b+2a}`, R`\frac{L(a+b)}{b+2a}`, {}), 'correct');
  assert.equal(checkAnswer(R`L\frac{a+b}{a+2b}`, R`\frac{L(a+b)}{b+2a}`, {}), 'incorrect');
  // A letter the question applies is a function, and so is one the key applies to one letter.
  const question = 'Let $F(x)$ be an antiderivative of $f(x)$. Write the integral in terms of $F$.';
  assert.equal(checkAnswer(R`F(x+\frac{1}{2})`, R`\frac{1}{2}F(2x+1)`, { question }), 'incorrect');
  assert.equal(checkAnswer(R`\frac{1}{2}F(1+2x)`, R`\frac{1}{2}F(2x+1)`, { question }), 'correct');
  assert.equal(checkAnswer('F(b-a)', 'F(b)-F(a)', {}), 'incorrect');
});

test('a percent for a ratio asked as a single number, a number with its unit for a vector, and a question’s own data left unmultiplied are form (Physics 1 Chapter 9)', () => {
  const measured = 'sig-figs:2 last-digit:0';
  const verdict = (typed, key, form, question) => {
    const given = checkAnswer(typed, key, { form, question });
    return given === 'form' ? describeFormFeedback(typed, form, key, { question }) : given;
  };
  // Section 9.3, Problem 39.
  const fish = 'A 4.5 kg puffer fish expands by 40% of its mass by taking in water. Enter the ratio of the speed of the puffer fish to the speed of the expelled water as a single number.';
  for (const typed of [R`40\%`, R`40.0\%`]) assert.equal(verdict(typed, '0.40', measured, fish), 'That value is right — now write it as a decimal.', typed);
  for (const typed of [R`67\%`, R`4.0\%`, R`0.40\%`, '40', '0.67']) assert.equal(verdict(typed, '0.40', measured, fish), 'incorrect', typed);
  assert.equal(checkAnswer(R`0.40\%`, '0.40', { form: measured, question: 'Enter the mass, in kilograms.' }), 'unit', 'any other closing');
  // Section 9.2, Problem 31, the force and the momentum.
  const stem = R`What is the momentum of a 5.0-kg particle moving with a velocity $\vec{\mathbf{v}}(t) = (2.0\hat{\mathbf{i}} + 4.0t\hat{\mathbf{j}})$ m/s?`;
  const force = `${stem} Enter the net force as a vector, in newtons.`;
  const FORCE = R`\langle 0,20\rangle`;
  for (const typed of ['20 N', '20', '20.0 N', R`20\ \text{N}`, '19 N']) assert.match(verdict(typed, FORCE, measured, force), /^That is a number, and the answer is a vector/, typed);
  for (const typed of ['20i', '19j', '20i N', '0 N']) assert.equal(verdict(typed, FORCE, measured, force), 'incorrect', typed);
  assert.equal(verdict('20j', FORCE, measured, force), 'correct');
  assert.equal(verdict('(20 N)j', FORCE, measured, force), 'unit');
  const momentum = `${stem} Enter the momentum as a vector, in kg·m/s, with its components as expressions in $t$, with $t$ in seconds.`;
  const MOMENTUM = R`\langle 10,20t\rangle`;
  for (const typed of ['5.0(2.0i+4.0tj)', '5(2i+4tj)', R`5.0\langle 2.0,4.0t\rangle`]) {
    assert.equal(verdict(typed, MOMENTUM, '', momentum), 'That vector is right — now finish it: work the number outside it into each component.', typed);
  }
  assert.equal(checkAnswer('5.0(2.0i+4.0tj)', MOMENTUM, {}), 'form', 'with no question to read');
  assert.equal(checkAnswer('(2.0i+4.0tj)5.0', MOMENTUM, { question: momentum }), 'form', 'the number behind');
  assert.equal(checkAnswer(R`5\text{ N}`, R`\langle3,-4\rangle`, { form: 'decimal' }), 'incorrect', 'where no figures are counted, as before');
  for (const typed of ['10i+20tj', '20tj+10i', '10.0i+20.0tj', MOMENTUM, '10(i+2tj)', '2(5i+10tj)', '-(-10i-20tj)']) assert.equal(verdict(typed, MOMENTUM, '', momentum), 'correct', typed);
  for (const typed of ['5.0(2.0i+4.0j)', '5.0(2.0i-4.0tj)', '2.0i+4.0tj', '5t']) assert.equal(verdict(typed, MOMENTUM, '', momentum), 'incorrect', typed);
  assert.equal(verdict(R`5\langle 2x,3y\rangle`, R`\langle 10x,15y\rangle`, '', 'Find the gradient of $f(x,y)=5x^2+7.5y^2$. Enter the gradient as a vector.'), 'correct');
});

test('a point in letters typed with unit vectors, its coordinates miscounted or rounded, and a function put in for its letter (Physics 1 Section 9.6)', () => {
  const said = (typed, key, question) => {
    const given = checkAnswer(typed, key, { question, variables: 'real' });
    if (given === 'form') return describeFormFeedback(typed, undefined, key, { question, variables: 'real' });
    return given === 'incorrect' ? describeIncorrectFeedback(typed, undefined, key, { question }) || given : given;
  };
  const UNIT_VECTORS = 'Those coordinates are right — now write it as a point, in parentheses. Unit vectors name a vector.';
  const plane = R`Enter the center of mass as a point $(x_\text{CM}, y_\text{CM})$, in terms of $a$ and $b$, with exact coefficients.`;
  const space = R`Enter the center of mass as a point $(x_\text{CM}, y_\text{CM}, z_\text{CM})$, in terms of $R$, with exact coefficients.`;
  const height = R`Enter the center of mass as a point $(x_\text{CM}, y_\text{CM}, z_\text{CM})$, in terms of $h$.`;
  // Problems 71, 73 and 75.
  const RECTANGLE = R`\left(\frac{2a}{3},\frac{2b}{3}\right)`;
  const CONE = R`\left(0,0,\frac{h}{4}\right)`;
  const PLATE = R`\left(0,\frac{4R}{3\pi},0\right)`;
  for (const [typed, key, question] of [
    [R`\frac{2a}{3}i+\frac{2b}{3}j`, RECTANGLE, plane], [R`\frac{2b}{3}\hat{j}+\frac{2a}{3}\hat{i}`, RECTANGLE, plane], [R`\frac{2}{3}(ai+bj)`, RECTANGLE, plane],
    [R`\frac{h}{4}k`, CONE, height], [R`\frac{4R}{3\pi}\hat{j}`, PLATE, space], [R`\frac{4R}{3\pi}j`, PLATE, space], ['3i-4j', '(3,-4)', undefined],
  ]) assert.equal(said(typed, key, question), UNIT_VECTORS, `${typed} against ${key}`);
  // Exchanged, one missing, a wrong sign, or one too many.
  for (const [typed, key, question] of [
    [R`\frac{2b}{3}i+\frac{2a}{3}j`, RECTANGLE, plane], [R`\frac{2a}{3}i`, RECTANGLE, plane], [R`\frac{2b}{3}j`, RECTANGLE, plane], [R`\frac{2a}{3}i-\frac{2b}{3}j`, RECTANGLE, plane],
    [R`\frac{2a}{3}i+\frac{2b}{3}j+k`, RECTANGLE, plane], [R`\frac{h}{4}j`, CONE, height], [R`\frac{h}{3}k`, CONE, height], [R`\frac{h}{4}`, CONE, height],
    [R`\frac{4R}{3\pi}k`, PLATE, space], [R`\frac{2R}{\pi}j`, PLATE, space], ['0.424Rj', PLATE, space],
    // `i` is the imaginary unit where no point is asked, and an interval is no point.
    ['3i', '(3,0)', undefined], ['2+3i', '(2,3)', 'Enter the point as an ordered pair.'], ['3i+4j', '(3,4)', 'Enter the solution as an interval.'], ['2i+3j', '(1,2),(2,3)', 'Enter the points.'],
  ]) assert.equal(said(typed, key, question), 'incorrect', `${typed} against ${key}`);
  for (const typed of [R`(\frac{2a}{3},\frac{2b}{3})`, '(2a/3,2b/3)', R`x=\frac{2a}{3},y=\frac{2b}{3}`]) assert.equal(said(typed, RECTANGLE, plane), 'correct', typed);
  assert.equal(said('(0,0,0.25h)', CONE, height), 'correct');
  // The count of the coordinates, and a rounded coefficient: `incorrect`, each with its sentence.
  const graded = (typed, key, question) => [checkAnswer(typed, key, { question }), said(typed, key, question)];
  assert.deepEqual(graded(R`(\frac{2a}{3},\frac{2b}{3},0)`, RECTANGLE, plane), ['incorrect', 'The answer is a point with two coordinates, and yours has three.']);
  assert.deepEqual(graded(R`(0,\frac{4R}{3\pi})`, PLATE, space), ['incorrect', 'The answer is a point with three coordinates, and yours has two.']);
  for (const [typed, key, question] of [['(0.667a,0.667b)', RECTANGLE, plane], ['(0.67a,\\frac{2b}{3})', RECTANGLE, plane], ['(0,0.424R,0)', PLATE, space]]) {
    assert.deepEqual(graded(typed, key, question), ['incorrect', EXACT_COEFFICIENT_FEEDBACK], typed);
  }
  for (const [typed, key, question] of [['(0.6a,0.6b)', RECTANGLE, plane], ['(0.667b,0.667a)', RECTANGLE, plane], ['(0,0.43R,0)', PLATE, space], ['(0.667a,0.667b)', RECTANGLE, plane.replace(', with exact coefficients', '')], ['(1,2,3)', '(1,2)', 'Enter the solution as an interval.']]) {
    assert.equal(said(typed, key, question), 'incorrect', typed);
  }
  // Problem 67(b).
  const circles = R`The coordinates are given as follows: $x_1(t) = 4\cos(2t)$, $y_1(t) = 4\sin(2t)$, $x_2(t) = 2\cos\left(3t - \frac{\pi}{2}\right)$, $y_2(t) = 2\sin\left(3t - \frac{\pi}{2}\right)$.`;
  const closing = R` Enter the $x$-coordinate of the center of mass in terms of $m_1$, $m_2$, $x_1$, and $x_2$.`;
  const LETTERS = R`\frac{m_1x_1+m_2x_2}{m_1+m_2}`;
  const put = R`\frac{4m_1\cos(2t)+2m_2\sin(3t)}{m_1+m_2}`;
  assert.equal(said(put, LETTERS, circles + closing), 'That answer is right — now write it with x₁ and x₂ in place of their expressions.');
  assert.equal(said(R`\frac{4m_1\cos(2t)+m_2x_2}{m_1+m_2}`, LETTERS, circles + closing), 'That answer is right — now write it with x₁ in place of its expression.');
  for (const typed of [R`\frac{4m_1\cos(2t)+2m_2\cos(3t)}{m_1+m_2}`, R`\frac{4m_1\sin(2t)-2m_2\cos(3t)}{m_1+m_2}`, R`\frac{m_1y_1+m_2y_2}{m_1+m_2}`, R`\frac{m_1x_1}{m_1+m_2}`]) assert.equal(said(typed, LETTERS, circles + closing), 'incorrect', typed);
  assert.equal(said(LETTERS, LETTERS, circles + closing), 'correct');
  assert.equal(said(put, LETTERS, circles), 'incorrect', 'a closing that names no letters');
});

test('a Greek letter typed right after a Latin one is that letter where the key has both (Physics 1, Chapter 9 Review, 90)', () => {
  const key = R`\frac{m^{2}g}{b}\left(1-e^{-b\tau/m}\right)`;
  const typed = (exponent) => R`\frac{m^2g}{b}\left(1-e^{-\frac{${exponent}}{m}}\right)`;
  for (const exponent of ['btau', R`b\tau`, R`\tau b`, 'taub']) assert.equal(checkAnswer(typed(exponent), key), 'correct', exponent);
  for (const exponent of ['ctau', 'brho', 'mtau', 'b', 'bt']) assert.equal(checkAnswer(typed(exponent), key), 'incorrect', exponent);
  for (const [response, other] of [[R`\frac{ArhoH^2}{2}`, R`\frac{A\rho H^2}{2}`], ['aomega^{2}', R`a\omega^{2}`]]) assert.equal(checkAnswer(response, other), 'correct', response);
  // What stays as typed: a key without the letter, a word, a command, a subscript, a letter the key has not.
  for (const [response, other] of [['btau', 'btau'], [R`\text{btau}`, R`b\tau`], [R`v_{btau}`, R`vb\tau`], ['ctau', R`b\tau`], [R`b\beta`, R`b\beta+\eta`]]) assert.equal(readKeyboard(response, other), response, response);
});

test('a vector a rounding or a sign away from its key is told so, and no component is named (Physics 1, Chapter 9 Review)', () => {
  const form = 'sig-figs:2 last-digit:0';
  const key = R`\langle 0.71,-1.3\rangle`;
  const said = (typed, against = key, spec = form) => {
    assert.equal(checkAnswer(typed, against, { form: spec }), 'incorrect', typed);
    return describeIncorrectFeedback(typed, spec, against);
  };
  for (const typed of ['0.70i-1.3j', '0.72i-1.3j', '0.71i-1.2j', '0.70i-1.2j', '<0.70,-1.3>', R`0.70\hat{i}-1.3\hat{j}\text{ m/s}`, R`\frac{(0.70i-1.3j)m}{s}`]) assert.equal(said(typed), NEAR_MISS_FEEDBACK, typed);
  for (const [typed, against] of [['-2200i', R`\langle -2.1\times10^{3},0\rangle`], ['-0.00092i', R`\langle -0.00093,0\rangle`], ['-7.1i', R`\langle -7.2,0\rangle`]]) assert.equal(said(typed, against), NEAR_MISS_FEEDBACK, typed);
  for (const typed of ['0.71i+1.3j', '-0.71i+1.3j', '<-0.71,-1.3>']) assert.equal(said(typed), VECTOR_SIGN_FEEDBACK, typed);
  assert.equal(said('7.2i', R`\langle -7.2,0\rangle`), VECTOR_SIGN_FEEDBACK);
  // Two kinds of slip, a far component, the components exchanged, one left out, a third one: nothing.
  for (const typed of ['0.70i+1.3j', '0.71i-2.3j', '-1.3i+0.71j', '0.71i', '0.71i-1.3j+2k', '1.4i-1.7j', '2(0.35i-0.60j)']) assert.equal(said(typed), '', typed);
  assert.equal(said('7.2i+1j', R`\langle -7.2,0\rangle`), '');
  // A key that counts no figures has no near miss.
  for (const typed of ['3i+4j', '3.1i-4j']) assert.equal(said(typed, R`\langle 3,-4\rangle`, ''), '', typed);
  // One number keeps its own two sentences.
  assert.equal(describeIncorrectFeedback('0.72', form, '0.71'), NEAR_MISS_FEEDBACK);
  assert.equal(describeIncorrectFeedback('-0.71', form, '0.71'), WRONG_SIGN_FEEDBACK);
  assert.doesNotMatch(VECTOR_SIGN_FEEDBACK, /\b[xyzijk]\b|first|second/);
});

test('an unrounded vector is `form` with its unit after it, as the field stacks the unit too (Physics 1, Chapter 9 Review, 86)', () => {
  const item = { form: 'sig-figs:2 last-digit:0', accept: R`\langle 1.0\times10^{3},0\rangle`, question: 'Enter the momentum as a vector, in kg·m/s.' };
  const key = R`\langle 1.1\times10^{3},0\rangle`;
  const dressed = (n) => [`(${n}i) kg m/s`, `${n}i kg m/s`, R`\left(${n}i\right)kg\frac{m}{s}`, R`\frac{\left(${n}i\right)kgm}{s}`, R`\frac{${n}ikgm}{s}`, R`<${n},0>kg\frac{m}{s}`];
  for (const [n, verdict] of [[1050, 'form'], [1100, 'unit'], [2000, 'incorrect'], [-1050, 'incorrect']]) for (const typed of dressed(n)) assert.equal(checkAnswer(typed, key, item), verdict, typed);
  assert.equal(checkAnswer('1050i', key, item), 'form');
  assert.equal(checkAnswer('-24231iN', R`\langle -2.4\times10^{4},0\rangle`, { form: item.form }), 'form');
});

test('a vector typed for a magnitude is told the answer is a number (Physics 1, Chapter 9 Review, 88)', () => {
  const item = { form: 'sig-figs:2 last-digit:0', question: 'What average force is exerted on it? Enter the magnitude of the average force in newtons.' };
  for (const typed of ['4500i', '4500j', R`4.5\times10^3i`, '4500i N']) {
    assert.equal(checkAnswer(typed, '4500', item), 'unit', typed);
    assert.equal(describeUnitFeedback(typed, '4500', item), NUMBER_NOT_VECTOR_FEEDBACK, typed);
  }
  for (const typed of ['4500N', '4500 kg', '4500kN', '4500k', '4500']) assert.equal(describeUnitFeedback(typed, '4500', item), '', typed);
  assert.equal(describeUnitFeedback('12i', '12', { question: 'Enter the $x$-component of the velocity in m/s.' }), COMPONENT_UNIT_FEEDBACK);
});
