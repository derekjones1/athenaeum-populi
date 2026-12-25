/**
 * Run with:  node --test assets/js/lib/math/check-answer.calculus-review.test.mjs
 *
 * The grader faults a review of the three Calculus volumes found (December
 * 24, 2026). Each table names the entry it holds. Every case is graded as a
 * calculus page grades it, over all the reals.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { checkAnswer, describeFormFeedback, describeIncorrectFeedback } from './check-answer.mjs';

const grade = (typed, key, options = {}) => checkAnswer(typed, key, { variables: 'real', ...options });
const table = (name, rows) => test(name, async (t) => {
  for (const [typed, key, expected, options] of rows) {
    await t.test(`${typed}  vs  ${key}`, () => assert.equal(grade(typed, key, options), expected));
  }
});
const TRIG_TERM = 'evaluated-trig radians single-term';

// #52, #53: a function the question never gives a formula for
const PRODUCT = "3x^2f(x)+x^3f'(x)";
const QUOTIENT = "\\frac{3f'(x)(g(x)+2)-3f(x)g'(x)}{(g(x)+2)^2}";
const CHAIN = "f'(g(x))g'(x)";
table('an unknown function is no number the engine may guess', [
  ...["f'(x)", "3x^2f'(x)", "x^3f'(x)", "3x^2+f'(x)", "x^3+f'(x)", 'f(x)', '3x^2f(x)', "3x^2f(x)-x^3f'(x)", "-3x^2f(x)-x^3f'(x)",
    "3x^2f(x)+x^2f'(x)", "2x^2f(x)+x^3f'(x)", "3x^2f'(x)+x^3f(x)", "3x^2f(x)+x^3g'(x)", "3x^2f(x)+x^3f''(x)", '3x^2', 'x'].map((typed) => [typed, PRODUCT, 'incorrect']),
  ...["x^3f'(x)+3x^2f(x)", "x^2(3f(x)+xf'(x))", "f'(x)x^3+f(x)\\cdot3x^2", "3x^2f\\left(x\\right)+x^3f^{\\prime}\\left(x\\right)", "x^3\\left(\\frac{3f(x)}{x}+f'(x)\\right)"].map((typed) => [typed, PRODUCT, 'correct']),
  ...["\\frac{3f'(x)}{g(x)+2}", `-${QUOTIENT}`, "\\frac{3f'(x)(g(x)+2)+3f(x)g'(x)}{(g(x)+2)^2}", "\\frac{3f'(x)(g(x)+2)-3f(x)g'(x)}{g(x)+2}",
    "\\frac{4f'(x)(g(x)+2)-3f(x)g'(x)}{(g(x)+2)^2}", "\\frac{3f'(x)(g(x)+3)-3f(x)g'(x)}{(g(x)+2)^2}", "\\frac{3f'(x)(g(x)+2)-4f(x)g'(x)}{(g(x)+2)^2}",
    "\\frac{3f'(x)(g(x)+2)-3f(x)g'(x)}{(g(x)+3)^2}", "\\frac{3f'(x)(g(x)+2)-3f(x)g'(x)}{(g(x)+2)^3}", "\\frac{3f'(x)g(x)-3f(x)g'(x)}{(g(x)+2)^2}",
    "\\frac{3f(x)g'(x)-3f'(x)(g(x)+2)}{(g(x)+2)^2}", "\\frac{3f'(x)}{g'(x)}"].map((typed) => [typed, QUOTIENT, 'incorrect']),
  ...["\\frac{3f'(x)}{g(x)+2}-\\frac{3f(x)g'(x)}{(g(x)+2)^2}", "\\frac{3f'(x)g(x)+6f'(x)-3f(x)g'(x)}{(g(x)+2)^2}", "3\\cdot\\frac{(g(x)+2)f'(x)-g'(x)f(x)}{(2+g(x))^2}"].map((typed) => [typed, QUOTIENT, 'correct']),
  ["-2g'(x)+3f'(x)", "3f'(x)-2g'(x)", 'correct'],
  ["3f'(x)+2g'(x)", "3f'(x)-2g'(x)", 'incorrect'],
  ["3f'(x)", "3f'(x)-2g'(x)", 'incorrect'],
  ["g'(x)f'(g(x))", CHAIN, 'correct'],
  ["g'(x)f'(x)", CHAIN, 'incorrect'],
  ["f'(g(x))", CHAIN, 'incorrect'],
  ["f'(2(x+1))", "f'(2x+2)", 'correct'],
  ["f'(2x+1)", "f'(2x+2)", 'incorrect'],
  ['(f(x))^2', 'f(x)^2', 'correct'],
  // a letter times a bracket is a product still
  ['ax+a', 'a(x+1)', 'correct'],
  ['gt-g', 'g(t-1)', 'correct'],
  ["5y''+19y'=4y", "5y''+19y'-4y=0", 'correct'],
]);

test('every sum of f, g and their derivatives but the key is refused', () => {
  // The reviewer's variants, by rule: each coefficient, power, and function changed.
  let refused = 0;
  for (const a of [-3, 1, 2, 3, 4]) for (const p of [0, 1, 2, 3]) for (const b of [-1, 1, 2]) for (const q of [1, 2, 3, 4]) {
    for (const [f, g] of [['f(x)', "f'(x)"], ["f'(x)", 'f(x)']]) {
      const typed = `${a}x^${p}${f}+${b}x^${q}${g}`;
      const right = (f === 'f(x)' && a === 3 && p === 2 && b === 1 && q === 3);
      const verdict = grade(typed, PRODUCT);
      assert.equal(verdict, right ? 'correct' : 'incorrect', typed);
      if (!right) refused += 1;
    }
  }
  assert.equal(refused, 479);
});

// #208: a power with more digits than can be written out
const TOWER = '4^{t^{4}}(\\ln4)(4t^{3})';
test('no response keeps the page waiting', async (t) => {
  for (const [typed, key, expected] of [
    ['4t^3\\ln(4)4^{t^4}', TOWER, 'correct'],
    ['4^{t^4}\\ln(4)\\cdot4t^3', TOWER, 'correct'],
    ['8t^3\\ln(2)4^{t^4}', TOWER, 'correct'],
    ['8t^3\\ln(4)4^{t^4}', TOWER, 'incorrect'],
    ['4t^3\\ln(4)4^{t^3}', TOWER, 'incorrect'],
    ['4t^3 4^{t^4}', TOWER, 'incorrect'],
    ['10^{10^{10}}', '5', 'incorrect'],
    ['9^{9^9}', '2x', 'incorrect'],
    ['1000000!', '5', 'incorrect'],
    ['((9!)!)!', '5', 'incorrect'],
    ['10^{-10^{9}}', '0', 'incorrect'],
    ['\\sqrt{7^{7^{7^7}}}', '5', 'incorrect'],
    ['2^{3^2}', '512', 'correct'],
    ['(3!)!', '720', 'correct'],
  ]) {
    await t.test(`${typed}  vs  ${key}`, () => {
      const start = performance.now();
      assert.equal(grade(typed, key), expected);
      assert.ok(performance.now() - start < 3000, 'over three seconds');
    });
  }
});

// #478, #249, #252, #268, #480, #486: the exponential factored out
table('an exponential factored out is the same solution', [
  ['6e^{-3x}(2e^x+9)', '12e^{-2x}+54e^{-3x}', 'correct'],
  ['e^{-3x}(12e^x+54)', '12e^{-2x}+54e^{-3x}', 'correct'],
  ['6e^{-3x}(2e^x+8)', '12e^{-2x}+54e^{-3x}', 'incorrect'],
  ['6e^{-3x}(2e^{2x}+9)', '12e^{-2x}+54e^{-3x}', 'incorrect'],
  ['e^{-5x}(2-e^{11x})', '-e^{6x}+2e^{-5x}', 'correct'],
  ['e^{-5x}(2-e^{10x})', '-e^{6x}+2e^{-5x}', 'incorrect'],
  ['\\frac{2e^{-7x}(e^{13x}-1)}{e^6-e^{-7}}', '\\frac{2}{e^{6}-e^{-7}}e^{6x}-\\frac{2}{e^{6}-e^{-7}}e^{-7x}', 'correct'],
  ['\\frac{2e^{-7x}(e^{13x}+1)}{e^6-e^{-7}}', '\\frac{2}{e^{6}-e^{-7}}e^{6x}-\\frac{2}{e^{6}-e^{-7}}e^{-7x}', 'incorrect'],
  ['e^{3x}(6-2e^{-3x})', '6e^{3x}-2', 'correct'],
  ['e^{3x}(6-3e^{-3x})', '6e^{3x}-2', 'incorrect'],
  ['\\frac14e^{-4t}(41e^{4t}-1)', '\\frac{1}{4}(41-e^{-4t})', 'correct'],
  ['\\frac14e^{-4t}(41e^{4t}-2)', '\\frac{1}{4}(41-e^{-4t})', 'incorrect'],
  ['\\frac{1}{25}e^{-5x}(3e^{10x}+5xe^{10x}-57e^{5x}+4)', '-\\frac{57}{25}+\\frac{3}{25}e^{5x}+\\frac{1}{5}xe^{5x}+\\frac{4}{25}e^{-5x}', 'correct'],
  ['\\frac{1}{25}e^{-5x}(3e^{10x}+5xe^{10x}-57e^{5x}+5)', '-\\frac{57}{25}+\\frac{3}{25}e^{5x}+\\frac{1}{5}xe^{5x}+\\frac{4}{25}e^{-5x}', 'incorrect'],
  ['e^{-10t}(5e^{10t}-32t-5)', 'e^{-10t}(-32t-5)+5', 'correct'],
  ['e^{-10t}(5e^{10t}-32t-6)', 'e^{-10t}(-32t-5)+5', 'incorrect'],
  ['e^{-10t}(5e^{10t}-31t-5)', 'e^{-10t}(-32t-5)+5', 'incorrect'],
  // an exponential on one side only is sampled too, never guessed at
  ...Array.from({ length: 12 }, () => ['e^{-5x}(e^{5x}(y-1))', 'y-1', 'correct']),
  ['e^{-5x}(e^{5x}(y-2))', 'y-1', 'incorrect'],
  // two values near 0 are not equal for that
  ['7e^{-100t}', '5e^{-100t}', 'incorrect'],
  ['\\frac{5}{e^{100t}}', '5e^{-100t}', 'correct'],
  ['0', '5e^{-100t}', 'incorrect'],
  ['\\frac{3}{e^{500t}}', '3e^{-500t}', 'correct'],
  ['2e^{-500t}', '3e^{-500t}', 'incorrect'],
]);

// #474: a root and π on the two sides of a fraction bar
table('one term, wherever its fraction bar stands', [
  ...['\\frac{1023\\sqrt{2}}{5}\\pi', '\\frac{1023\\pi}{5}\\sqrt{2}', '\\frac{1023}{5}\\sqrt{2}\\pi'].map((typed) => [typed, '\\frac{1023\\sqrt{2}\\pi}{5}', 'correct', { form: TRIG_TERM }]),
  ...['\\frac{\\sqrt{2}}{4}\\pi', '\\frac{\\pi}{4}\\sqrt{2}', '\\sqrt{2}\\cdot\\frac{\\pi}{4}', '\\pi\\frac{\\sqrt{2}}{4}', '\\frac{\\sqrt2}{4}\\cdot\\pi'].map((typed) => [typed, '\\frac{\\pi\\sqrt{2}}{4}', 'correct', { form: TRIG_TERM }]),
  ...['\\frac{2\\sqrt{2}}{8}\\pi', '\\frac{2\\pi}{8}\\sqrt2', '\\frac{\\pi}{8}\\cdot2\\sqrt2', '2\\cdot\\frac{\\pi\\sqrt2}{8}', '(\\sqrt2)(\\frac{\\pi}{4})'].map((typed) => [typed, '\\frac{\\pi\\sqrt{2}}{4}', 'form', { form: TRIG_TERM }]),
  ['\\frac{\\sqrt{2}}{5}\\pi', '\\frac{\\pi\\sqrt{2}}{4}', 'incorrect', { form: TRIG_TERM }],
  ['\\frac{\\pi}{3}\\frac{\\sqrt2}{5}', '\\frac{\\sqrt2\\pi}{15}', 'form', { form: 'single-term' }],
  ['3\\frac{\\sqrt2}{4}\\pi', '\\frac{3\\sqrt2\\pi}{4}', 'form', { form: 'single-term' }],
  ['\\frac{\\sqrt3\\pi}{4}\\sqrt2', '\\frac{\\sqrt6\\pi}{4}', 'form', { form: 'single-term' }],
  ['270\\cdot\\frac{\\pi}{180}', '\\frac{3\\pi}{2}', 'form', { form: 'radians single-term' }],
]);

// #439, #386, #444, #481
const LIST = { question: 'Find the inverse. Enter it in the form $u=\\ldots,$ $v=\\ldots,$ separated by commas.' };
const METERS = { question: 'Enter the displacement $x(t)$ in meters, positive below the equilibrium position, as an expression in $t.$' };
const FEET = { question: 'The problem models the position (in feet) of a mass at any given time. Enter the solution as an expression in $t.$' };
table('the right answer in another writing', [
  ['[0,\\frac{\\pi}{2}]', '0\\le\\theta\\le\\frac{\\pi}{2}', 'form'],
  ['(0,\\frac{\\pi}{2})', '0\\le\\theta\\le\\frac{\\pi}{2}', 'incorrect'],
  ['[0,\\pi]', '0\\le\\theta\\le\\frac{\\pi}{2}', 'incorrect'],
  ['[0,9-r^2]', '0\\le z\\le9-r^{2}', 'form'],
  ['[0,9+r^2]', '0\\le z\\le9-r^{2}', 'incorrect'],
  ['\\left[0,2\\cos\\varphi\\right]', '0\\le\\rho\\le2\\cos\\varphi', 'form'],
  ['[0,3+r\\cos\\theta]', '0\\le z\\le3+r\\cos\\theta', 'form', { form: 'no-like-terms' }],
  ['\\mathbb{R}', '(-\\infty,\\infty)', 'form'],
  ['\\mathbb{R}', '(0,\\infty)', 'incorrect'],
  ['(\\frac{x-2y}{3},\\frac{x+y}{3})', 'u=\\frac{x-2y}{3},v=\\frac{x+y}{3}', 'form', LIST],
  ['(\\frac{x+y}{3},\\frac{x-2y}{3})', 'u=\\frac{x-2y}{3},v=\\frac{x+y}{3}', 'incorrect', LIST],
  ['\\left(e^x,e^{y-x}\\right)', 'u=e^{x},v=e^{y-x}', 'form', LIST],
  ['e^x,e^{y-x}', 'u=e^{x},v=e^{y-x}', 'correct', LIST],
  ['(1,2)', 'x=1,y=2', 'incorrect'],
  ['(\\frac{x-y+z}{2},\\frac{x+y-z}{2},\\frac{-x+y+z}{2})', 'u=\\frac{x-y+z}{2},v=\\frac{x+y-z}{2},w=\\frac{-x+y+z}{2}', 'form', LIST],
  ['0.1\\cos(14t)\\text{ m}', '0.1\\cos(14t)', 'unit', METERS],
  ['0.2\\cos(14t)\\text{ m}', '0.1\\cos(14t)', 'incorrect', METERS],
  ['te^{-7t}\\text{ ft}', 'te^{-7t}', 'unit', FEET],
  ['te^{-6t}\\text{ ft}', 'te^{-7t}', 'incorrect', FEET],
  ['te^{-7t}t', 'te^{-7t}', 'incorrect', FEET],
  ['te^{-7t}\\text{ ft}', 'te^{-7t}', 'incorrect', { question: 'Enter the solution as an expression in $t.$' }],
]);

// #422, #438, #452, #462, #485, #421, #441, #384, #466, #439, #444: the sentence says what is left to do
const PI = 'That value is right — now multiply out every product and reduce every fraction, so that it is one number times π.';
const FRACTIONS = 'That value is right — now write it with fractions in place of the decimals.';
test('the sentence for a right value says what is left', async (t) => {
  for (const [typed, form, key, expected] of [
    ['\\frac{4\\pi}{4}', TRIG_TERM, '\\pi', PI],
    ['2\\pi\\cdot4', TRIG_TERM, '8\\pi', PI],
    ['\\frac{4}{3}\\pi3^3', TRIG_TERM, '36\\pi', PI],
    ['\\pi\\cdot(-10)', TRIG_TERM, '-10\\pi', PI],
    ['25\\pi-6\\pi', TRIG_TERM, '19\\pi', 'That value is right — now combine the terms, so that it is one number times π.'],
    ['\\frac{\\pi}{32},\\frac{4\\pi}{32},\\frac{5\\pi}{32}', TRIG_TERM, '\\frac{\\pi}{32},\\frac{\\pi}{8},\\frac{5\\pi}{32}', PI.replace('it is', 'each answer is')],
    ['\\frac{2\\pi e^2}{12}', 'single-term', '\\frac{\\pi e^{2}}{6}', PI.replace('one number times π', 'a single term')],
    ['2\\pi\\sin(\\frac{\\pi}{2})', TRIG_TERM, '2\\pi', 'That value is right — now write it as an exact value, with the trigonometric function evaluated, as a single term.'],
    ['360^\\circ', TRIG_TERM, '2\\pi', 'That value is right — now write it in radians, not degrees, as a single term.'],
    ['\\frac{4}{8}', 'evaluated-trig lowest-terms', '\\frac{1}{2}', 'That value is right — now write it in lowest terms.'],
    ['e-1.5', 'exact', 'e-\\frac{3}{2}', FRACTIONS],
    ['0.25,0.5,\\frac{\\sqrt5}{4}', 'exact', '\\frac{1}{4},\\frac{1}{2},\\frac{\\sqrt{5}}{4}', FRACTIONS],
    ['1.7320508075688772', 'exact', '\\sqrt{3}', 'That value is right — now write it in exact form, not as a decimal approximation.'],
    ['(x-3)^2+(y+1)^2=5^2', 'circle-standard-form', '(x-3)^2+(y+1)^2=25', 'That equation is right — now work out the number on the side by itself, the squared radius.'],
    ['(x-3)^2+(y-(-1))^2=25', 'circle-standard-form', '(x-3)^2+(y+1)^2=25', 'That equation is right — now write each double sign as one sign: subtracting a negative number is adding.'],
    ['\\langle a,b,0\\rangle', 'decimal', '\\langle0,0,0\\rangle', 'That still has a letter in it — the answer is a vector, and each of its components is a number.'],
    ['[0,\\frac{\\pi}{2}]', undefined, '0\\le\\theta\\le\\frac{\\pi}{2}', 'That solution set is right — now write it as an inequality.'],
    ['(e^x,e^{y-x})', undefined, 'u=e^{x},v=e^{y-x}', 'Those are the right expressions — now enter them as a list, each after its name: u = …, v = ….'],
  ]) {
    await t.test(`${typed}  [${form ?? 'none'}]`, () => {
      assert.equal(grade(typed, key, { form }), 'form');
      assert.equal(describeFormFeedback(typed, form, key, { variables: 'real' }), expected);
    });
  }
  assert.equal(describeIncorrectFeedback("f'(x)", undefined, PRODUCT), '');
});

test('a unit of length in a coefficient of the key is no unit', () => {
  // ft is f·t where the key is written in those letters
  assert.equal(grade('2ft', '2ft', { question: 'Enter the work in feet.' }), 'correct');
});
