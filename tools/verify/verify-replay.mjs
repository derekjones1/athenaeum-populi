/**
 * Question-math replay gate: every scalar math span (and prose number)
 * printed in a fillin question is replayed through the real grader as if a
 * learner had typed it. A span that grades 'correct' means the exercise is
 * passable by copying its own prompt — the class that let "Simplify $8(4x)$"
 * accept `8(4x)` — unless the exercise is on the allowlist below.
 *
 * Each span is replayed in TWO spellings: the source TeX verbatim, and a
 * MathLive-normalized spelling (single-token \frac/\sqrt arguments braced,
 * \tfrac renamed \frac) — because the learner's field emits the normalized
 * form. Source-only replay let `\tfrac12+\tfrac14+…` grade 'invalid' while
 * the same sum typed into the field graded 'correct'.
 *
 * A measured item (`sig-figs:<n>`, `decimal-places:<n>`) has each number of
 * its stem replayed once more, written at the key's figure count
 * (`restatedNumbers`): 13.0 typed as 13.
 *
 * NOT replayed — ONE class, counted and reported, never silent:
 *
 *   · form-rejected SPANS, where the exercise's own answerForm refuses the
 *     printed spelling, so no learner could submit it as an answer.
 *
 * A second class used to sit beside it: list-keyed FILLINS, exempted because
 * both list paths in checkAnswer() returned their verdict before the form
 * check ever ran, so a declared answerForm was ignored the moment an answer
 * held a top-level comma. That was a grader defect this gate described rather
 * than reported, and it took 451 fillins out of coverage — "Find $\cos t$ and
 * $\sin t$, separated by a comma" could accept its own printed
 * $\cos\frac{\pi}{6},\sin\frac{\pi}{6}$ with `evaluated-trig` declared. The
 * grader now applies the declared form to every member of a list
 * (`listFormAccepted`), so the exemption has nothing left to stand on and the
 * class is replayed like any other: +768 spans, 0 new failures.
 *
 * Everything else is replayed. The four shape-based whole-class skips this
 * gate used to carry — spans with a top-level `=`, spans containing a comma,
 * `\text`-carrying spans, and an uncounted "the span IS the answer" skip —
 * are gone. Each was a guess about what a learner cannot type, and each was
 * wrong: an ordered pair `(3, 0)` grades as a SCALAR (the grader splits its
 * commas itself), a printed `x = 5` grades against the key `5` through the
 * variable-equation unwrap, and both classes hid real replay-passable
 * exercises. Removing them took the replayed span count from ~6.5k to ~8.9k
 * and surfaced 28 exercises, every one of which is now either revalued in
 * content or recorded below with its reason.
 *
 * Sortbins has no replay population BY DESIGN, not by omission: its answer
 * is the label→bin MAPPING, and prompt text cannot encode an assignment, so
 * there is nothing a learner could pass by copying the prompt. (The
 * blind-solve gate in solve-check.mjs still answers every sortbins.)
 *
 * The allowlist is for SOUND coincidences, where the printed value IS the
 * correct answer by design: "Translate and solve: the difference of 4x and
 * 3x is 14" (x = 14), "One angle of a right triangle measures 45°, find the
 * other" (45), medians/modes that equal a printed datum, h(0) reading a
 * printed constant off the formula. Every entry is deliberate and reviewed;
 * a NEW replay-passable exercise fails this gate until it is either given an
 * answerForm that rejects the copied prompt or explicitly listed here with
 * its reason.
 *
 * An entry exempts ONE SPAN, not a whole fillin. The tuple used to be
 * (file, question prefix, reason) and was checked before the spans were even
 * extracted, so listing a fillin for its one sound coincidence exempted every
 * other span it printed too: 45 fillins matched, 191 spans were exempted, and
 * only 39 of those actually collided — 152 free riders that could have gone
 * replay-passable without this gate noticing.
 *
 * Runs in `npm run ci` (not `npm test`): the corpus-wide engine replay costs
 * minutes, not seconds — so the orchestrator fans one worker out PER FILE
 * across the machine's cores, each with a hard timeout. A worker that times
 * out is a FAILURE naming its file (a span the engine cannot grade in bounded
 * time is a span a learner's browser cannot grade either), never a silent
 * skip. Usage: node tools/verify/verify-replay.mjs [content-root]
 */
import { readFileSync } from 'node:fs';
import { integerFlag, parseCliArgs } from '../lib/cli.mjs';
import { relative } from 'node:path';
import { availableParallelism } from 'node:os';
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { walkMarkdown, mathSpans, shortcodes } from '../lib/content.mjs';
import { checkAnswer, checkFormAsGraded, describeFormFeedback, stemNumerals } from '../../assets/js/lib/math/check-answer.mjs';
import { lastFigureExponent, roundToFigures, roundToPlace } from '../../assets/js/lib/math/significant-figures.mjs';
import { checkText } from '../../assets/js/lib/text/check-text.mjs';
import { plainStateSymbols } from '../lib/keyed-units.mjs';
import { originPath } from '../source/calculus-shared.mjs';
import { graderOptionsFor } from '../lib/grader-options.mjs';

// file (repo-relative) + a question prefix that names ONE fillin + the exact
// printed SPAN that coincides + why that coincidence is sound.
/**
 * The formulas or equations a question prints, as a learner could copy them:
 * every whitespace-delimited token for a formula (closing punctuation
 * dropped), and for an equation every run around an arrow, cut at the colon,
 * semicolon, or sentence end before it.
 */
export function chemSpans(printedQuestion, form) {
  // A state symbol the book sets italic ("Fe²⁺(*aq*)", docs/subjects/
  // chemistry.md "State symbols") is copied as the learner sees it,
  // "Fe²⁺(aq)": the asterisks are markup, not a span's characters.
  const question = plainStateSymbols(printedQuestion);
  // A configuration the stem prints ("Using complete subshell notation
  // (1s²2s²2p⁶, and so forth)", 6.4; "Which atom has the electron
  // configuration 1s²…4d²?"): each run of subshells, a core included.
  if (form === 'configuration') {
    return [...new Set([...question.matchAll(/(?:\[[A-Z][a-z]\]\s*)?(?:[1-7][spdf](?:[⁰¹²³⁴-⁹]+|\^?\d{1,2}(?![spdf]))\s*)+/g)].map((m) => m[0].trim()))];
  }
  // An ordering's members as the stem lists them ("rank the following atoms
  // …: F, Li, N, Rb"), copied as a list — which the field refuses, having no
  // sign (so 6.5's "Mg, Ca, Rb, Cs", in the key's order, does not answer
  // itself) — and any chain the stem prints with < or >.
  if (form === 'ordering') {
    const MEMBER = '[A-Z][a-z]?[\\d₀-₉]*(?:\\^?[\\d⁰¹²³⁴-⁹]*[+\\-⁺⁻−–])?';
    // A list set with semicolons ("F; Cl; O; and S", 18.4) is a list too.
    const list = new RegExp(`${MEMBER}(?:\\s*(?:,|;|<|>|[,;]?\\s+and)\\s*${MEMBER})+`, 'g');
    return [...new Set([...question.matchAll(list)].map((m) => m[0].trim().replace(/[,;]?\s+and\s+/g, ', ').replace(/\s*;\s*/g, ', ')))];
  }
  // A set of quantum numbers the stem prints, four values in a row ("4 0 0
  // ½") or each labelled ("n = 4, l = 0, mₗ = 0, and mₛ = +½") — 6.3's
  // stems print n alone ("in a shell with n = 4"), which is no set — and,
  // last, the whole stem retyped, as a word item's is: the reader must
  // refuse it, so every such item is replayed at least once.
  if (form === 'quantum-numbers') {
    const VALUE = '[+−–-]?\\s*(?:\\d+(?:\\.\\d+)?|\\.\\d+)(?:\\s*/\\s*\\d+)?½?|[+−–-]?½';
    const LABEL = '(?:[nl]|m\\s*_?\\s*[lsₗₛ]|mₗ|mₛ|s)\\s*=\\s*';
    const runs = [
      new RegExp(`(?<![\\w.])(?:${VALUE})(?:[\\s,;]+(?:${VALUE})){3}`, 'g'),
      new RegExp(`(?<!\\w)${LABEL}(?:${VALUE})(?:[\\s,;]+(?:and\\s+)?${LABEL}(?:${VALUE})){3}`, 'gi'),
    ];
    return [...new Set([...runs.flatMap((run) => [...question.matchAll(run)].map((m) => m[0].trim().replace(/\band\s+/g, ''))), question])];
  }
  // A rate law the stem prints ("has been determined to be rate =
  // k[NO]²[H₂]", 12.3) — each run from "rate =" or a k through its
  // bracketed factors — and the whole stem, which the reader must refuse.
  if (form === 'rate-law') {
    const runs = [...question.matchAll(/(?:\brate\s*=\s*)?\bk(?:\s*\[[^\]]+\][⁰¹²³⁴⁵⁶⁷⁸⁹]*)*/gi)].map((m) => m[0].trim()).filter((run) => /\[|=/.test(run));
    return [...new Set([...runs, question])];
  }
  // A mass-action expression the stem prints ("where [F] = (k₁[F₂]/k₋₁)¹⁄²",
  // 12.6): each clause that holds a bracket, from its left side if it has
  // one and from its first bracket, parenthesis, or constant — and the
  // whole stem, which the reader must refuse.
  if (form === 'mass-action') {
    const runs = [];
    for (const clause of question.split(/[:;?]|\.(?=\s|$)|,\s/).map((piece) => piece.trim()).filter((piece) => /\[/.test(piece))) {
      const sided = /(?:\[[^\]]+\]|\b[KQ][A-Za-z]{0,3}|\bk[₀-₉₋\d-]*)\s*=.*$/.exec(clause);
      if (sided) runs.push(sided[0]);
      const bare = /(?:[[(√]|\bk[₀-₉₋\d])[^=]*$/.exec(clause);
      if (bare) runs.push(bare[0]);
    }
    return [...new Set([...runs.map((run) => run.trim()), question])];
  }
  // A cell schematic the stem prints (a cell-schematic item's stem prints
  // the cell's reaction, 17.2, and no schematic): each clause that holds a
  // line — the closing "Type | for a single line and || for the double
  // line." among them — and the whole stem, which the reader must refuse.
  if (form === 'cell') {
    const LINE = /[|‖│║∥∣]/;
    const runs = [];
    for (const clause of question.split(/[:;?]|\.(?=\s|$)/).map((piece) => piece.trim()).filter((piece) => LINE.test(piece))) {
      runs.push(clause);
      // …and the schematic alone, from the phase before its first line to
      // the phase after its last ("The cell Mg(s) | … | Ni(s) is built").
      const words = clause.split(/\s+/);
      const lines = words.map((word, at) => (LINE.test(word) ? at : -1)).filter((at) => at >= 0);
      let from = Math.max(0, lines[0] - (/^[|‖│║∥∣]/.test(words[lines[0]]) ? 1 : 0));
      while (from > 0 && /,$/.test(words[from - 1])) from -= 1;
      let to = Math.min(words.length - 1, lines[lines.length - 1] + (/[|‖│║∥∣]$/.test(words[lines[lines.length - 1]]) ? 1 : 0));
      while (to < words.length - 1 && /,$/.test(words[to])) to += 1;
      runs.push(words.slice(from, to + 1).join(' '));
    }
    return [...new Set([...runs, question])];
  }
  if (form === 'equation') {
    return [...question.matchAll(/[^:;?]*(?:⟶|→|⇌|->)[^;?]*/g)]
      .map((m) => m[0].trim().replace(/\.$/, '')).filter(Boolean);
  }
  return [...new Set(question.split(/\s+/).map((token) => token.replace(/^[(“"]+|[.,;:?!)”"]+$/g, ''))
    .filter((token) => /[A-Z]/.test(token)))];
}

/**
 * The sentence a sig-figs (or decimal-places) fill-in answers one of its own stem's numbers with,
 * when that sentence says the value is right — or null. On a one-figure key
 * of 40, the stem's 37 °C earned "That value is right — now round it to 1
 * significant figure" (Chemistry 2e 12.5): not passable, and still a tell.
 * The grader refuses it given the question (stemEcho), as the field gives
 * it; this is the reading from outside, over the gate's own spans. Three
 * things are not tells: a calculation the stem prints, typed back unfinished
 * (1.5's "628 × 342"), and an item that declares `stem-value`, whose stem
 * prints the value to be rounded (the lint refuses the token where no stem
 * number is that value); and one number typed where the answer is a vector,
 * which earns "That is a number, and the answer is a vector" whatever its
 * value, so that nothing is told of the value (Physics 1's pilot, December
 * 23, 2026).
 */
export function tellsOnStem(spelling, params, question = params.question) {
  const form = params.answerForm || '';
  if (!/(?:^|\s)(?:sig-figs|decimal-places):/.test(form) || /(?:^|\s)stem-value(?:\s|$)/.test(form)) return null;
  let status;
  try { status = checkAnswer(spelling, params.answer, { mode: params.answerMode, form, question }); } catch { return null; }
  if (status !== 'form') return null;
  const sentence = describeFormFeedback(spelling, form, params.answer) || 'a form sentence';
  // A series, an integral, a limit or a derivative the stem prints, typed
  // back unworked, is the same: not a tell (\iint_S E·dS in Calculus Volume 3
  // §6.8, December 23, 2026).
  return /finish the calculation|still asks for the |^That is a number, and the answer is a vector/.test(sentence) ? null : sentence;
}

/**
 * Every number a measured item's stem prints (`stemNumerals`: in prose or
 * inside its math), written at the key's own figure count — `sig-figs:<n>`
 * figures, or `decimal-places:<n>` places — as `{ printed, typed }`, where
 * that writing is not the printed one. A stem's 13.0 km graded `form` as
 * printed, and `13` graded `correct` against a key of 14 under `last-digit:1`
 * (Physics 1's pilot, December 23, 2026). A tie gives both its roundings. []
 * for an item with no figure count, for a zero, and for one that declares
 * `stem-value`: there the stem prints the value to be rounded. An item
 * measured on a drawing (`drawn`) is graded at its key's last PLACE, whatever
 * count of figures the response shows, so with its `key` a stem's number is
 * written to that place: 50 km beside a key of 7.3 is tried as 50.0, and
 * 13.0 km beside a key of 65 as 13.
 */
export function restatedNumbers(question, form, key) {
  const [measured] = /(?:^|\s)drawn(?:\s|$)/.test(form || '') && key !== undefined ? stemNumerals(key) : [];
  const count = /(?:^|\s)sig-figs:(\d)/.exec(form || '');
  const figures = measured ? null : count;
  const places = measured && count ? [null, -lastFigureExponent(measured, Number(count[1]))] : /(?:^|\s)decimal-places:(\d)/.exec(form || '');
  if ((!figures && !places) || /(?:^|\s)stem-value(?:\s|$)/.test(form)) return [];
  const pairs = new Map();
  for (const numeral of stemNumerals(question)) {
    if (numeral.mantissa === 0n) continue;
    const printed = `${numeral.negative ? '-' : ''}${numeral.written.replace(/^[+-]/, '').replace(/\s+/g, '')}`;
    for (const halfEven of [false, true]) {
      const rounded = figures ? roundToFigures(numeral, Number(figures[1]), { halfEven }) : roundToPlace(numeral, -Number(places[1]), { halfEven });
      const typed = written({ ...padded(rounded, figures ? Number(figures[1]) : null, places ? Number(places[1]) : null), negative: numeral.negative }, numeral.scientific);
      if (typed !== printed) pairs.set(`${printed}|${typed}`, { printed, typed });
    }
  }
  return [...pairs.values()];
}
/** A magnitude with the zeros its figure count or its places ask: 7 at two figures is 7.0. */
function padded({ mantissa, exponent }, figures, places) {
  const short = figures !== null ? figures - mantissa.toString().length : exponent + places;
  return short > 0 ? { mantissa: mantissa * 10n ** BigInt(short), exponent: exponent - short } : { mantissa, exponent };
}
/** A numeral as a learner types it, in scientific notation where the stem is. */
function written({ negative, mantissa, exponent }, scientific) {
  const digits = mantissa.toString();
  const sign = negative ? '-' : '';
  if (scientific) return `${sign}${digits[0]}${digits.length > 1 ? `.${digits.slice(1)}` : ''}\\times10^{${exponent + digits.length - 1}}`;
  if (exponent >= 0) return `${sign}${digits}${'0'.repeat(exponent)}`;
  const whole = digits.padStart(1 - exponent, '0');
  return `${sign}${whole.slice(0, exponent)}.${whole.slice(exponent)}`;
}

/**
 * The legend a limit fill-in ends with where its source set's answers may be
 * infinite — "Enter a number, $\\infty$, or $-\\infty$." (Calculus Volume 1,
 * Section 2.2). It prints BOTH infinite outcomes on every item of the set,
 * number-keyed ones included, so it names the alphabet and not the answer;
 * replaying its two symbols would refuse every infinite key. Only this exact
 * sentence is taken out: an `\\infty` anywhere else in a stem is replayed.
 */
export const OUTCOME_LEGEND = 'Enter a number, $\\infty$, or $-\\infty$.';
/**
 * The pins a `\delta` fill-in ends with (Calculus Volume 1, Section 2.5;
 * `docs/subjects/calculus.md`, ruling 14). Each names the VARIABLE the answer
 * is written in, on every item of its kind — keys `\frac{\varepsilon}{3}`,
 * `\varepsilon^2`, `\sqrt{\frac{3}{M}}` — so on the one item whose key is
 * the bare variable ($\delta=\varepsilon$ for $\tfrac{x^2-9}{x-3}$) the
 * replay read the pin's own `\varepsilon` as a printed answer. Only these
 * exact sentences are taken out, as the legend is.
 */
export const VARIABLE_PINS = [
  'Enter the largest $\\delta$ that works, in terms of $\\varepsilon$.',
  'Enter the largest $\\delta$ that works, in terms of $M$.',
  'Enter the smallest $N$ that works, in terms of $\\varepsilon$.',
  'Enter the smallest $N$ that works, in terms of $M$.',
];
/**
 * The legend every radius-of-convergence fill-in ends with (Calculus Volume
 * 2, chapter 6; `docs/subjects/calculus.md`, ruling 136): on every radius
 * item whatever its key, so it names the alphabet as OUTCOME_LEGEND does.
 */
export const RADIUS_LEGEND = 'Enter a number or $\\infty$.';
export const withoutOutcomeLegend = (question) => [OUTCOME_LEGEND, RADIUS_LEGEND, ...VARIABLE_PINS]
  .reduce((text, sentence) => text.split(sentence).join(''), String(question ?? '')).trimEnd();

export const SOUND_COINCIDENCES = [
  // Physics 1 §1.6 (December 24, 2026): a percent uncertainty of one figure that
  // is the stated uncertainty's own digit. No form parts "1 percent" from the
  // "1" the stem prints, and the source answers with these figures.
  ['content/physical-sciences/physics-1/01-units-and-measurement/06-significant-figures.md', 'If the uncertainty in each of the numbers 99 and 100. is 1, what is the percent uncertainty in each? Enter the percent uncertainty in 99', '1', '1/99 is 1% to the one figure the uncertainty has (the source prints 1.00% for both numbers): near 100 the percent uncertainty and the uncertainty are one digit, and the next item compares the two numbers on exactly that'],
  ['content/physical-sciences/physics-1/01-units-and-measurement/06-significant-figures.md', 'If the uncertainty in each of the numbers 99 and 100. is 1, what is the percent uncertainty in each? Enter the percent uncertainty in 100.', '1', '1/100. is 1% exactly: at 100 the percent uncertainty is the uncertainty’s own number'],
  ['content/physical-sciences/physics-1/01-units-and-measurement/06-significant-figures.md', 'A person’s blood pressure is measured to be 120 ± 2 mm Hg. What is its percent uncertainty?', '2', '2/120 is 1.7%, which the source gives to the one figure its uncertainty has, 2%, the digit of the ± 2'],
  // Physics 1 Chapter 3 (December 24, 2026): the source's own numbers. Each key
  // equals a datum of its stem, and no form parts the two.
  ['content/physical-sciences/physics-1/03-motion-along-a-straight-line/02-instantaneous-velocity-and-speed.md', 'A particle moves along the $x$-axis according to $x(t) = 10t - 2t^2$ m. What is the instantaneous velocity at $t$ = 2 s and $t$ = 3 s? Enter the instantaneous velocity at $t$ = 2 s', '2', 'v = 10 − 4t is 2 m/s at t = 2 s: the velocity equals the time the stem names, and the source answers 2 m/s'],
  ['content/physical-sciences/physics-1/03-motion-along-a-straight-line/02-instantaneous-velocity-and-speed.md', 'A particle moves along the $x$-axis according to $x(t) = 10t - 2t^2$ m. What is the instantaneous speed at these times, $t$ = 2 s and $t$ = 3 s? Enter the instantaneous speed at $t$ = 2 s', '2', 'the speed is 2 m/s at both t = 2 s and t = 3 s (v = 2 and −2 m/s), which equals the first time the stem names; the source answers 2 m/s for each'],
  ['content/physical-sciences/physics-1/03-motion-along-a-straight-line/02-instantaneous-velocity-and-speed.md', 'A particle moves along the $x$-axis according to $x(t) = 10t - 2t^2$ m. What is the instantaneous speed at these times, $t$ = 2 s and $t$ = 3 s? Enter the instantaneous speed at $t$ = 3 s', '2', 'the speed is 2 m/s at both t = 2 s and t = 3 s (v = 2 and −2 m/s), which equals the first time the stem names; the source answers 2 m/s for each'],
  ['content/physical-sciences/physics-1/03-motion-along-a-straight-line/04-motion-with-constant-acceleration.md', 'A rocket accelerates at a rate of 20 m/s² during launch.', '20', '400/20 is 20 s: the time equals the acceleration the stem prints, and the source answers 20 s'],
  // Physics 1 §5.6, Problem 65(b) (ruled December 27, 2026).
  ['content/physical-sciences/physics-1/05-newtons-laws-of-motion/06-common-forces.md', 'Consider the baby being weighed in the figure above. A scale reading of 55 N is observed. What is tension $T_1$ in the cord attaching the baby to the scale?', '55', 'what the part teaches: a scale reads the tension in the cord that hangs from it, so the tension equals the 55 N the stem gives as the reading, and the source answers 55 N'],
  // Physics 1 Chapter 6 Review (December 27, 2026), Additional Problem 121.
  ['content/physical-sciences/physics-1/06-applications-of-newtons-laws/chapter-review.md', 'An airplane flies at 120.0 m/s and banks at a $30^\\circ$ angle. If its mass is $2.50 \\times 10^{3}$ kg, what is the radius of the turn?', '2.50 \\times 10^{3}', '(120.0)²/(9.80 tan 30°) is 2545 m, 2500 at the two figures of the 30°: the radius in meters equals the mass in kilograms the stem prints, and does not depend on it; the source answers 2540 m'],
  // Three Chemistry items found when a stem's numbers were first typed at the
  // key's figure count (Physics 1's pilot, December 23, 2026). Ruled sound.
  ['content/physical-sciences/chemistry/05-thermochemistry/03-enthalpy.md', 'Calculate the enthalpy of solution ($\\Delta H$ for the dissolution) per mole of NH₄NO₃', '24.9', 'the key 26 kJ/mol carries last-digit:1 for the molar-mass route (the temperature change has two figures, and the routes give 25.5 to 26.4), so 25 is inside the allowance on its own merits; the stem’s 24.9 is a temperature in °C that rounds to it by chance'],
  ['content/physical-sciences/chemistry/12-kinetics/05-collision-theory.md', 'An elevated level of the enzyme alkaline phosphatase (ALP)', '37', 'the key 40 kJ/mol has one significant figure, and at one figure no form parts it from the stem’s 37 °C written to one figure, 40'],
  ['content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/03-coupled-equilibria.md', 'What is the solubility of aluminum hydroxide in a buffer', '0.100', 'the key 0.1 mol/L has one significant figure, and at one figure no form parts it from the stem’s 0.100 M written to one figure, 0.1'],
  ["content/math/calculus-volume-2/06-power-series/04-working-with-taylor-series.md", "Find the $99\\text{th}$ derivative at $x=0$ of $f(x)=(1+x^4)^{25}.$", "x=0", "a coincidence of the source's numbers: the Maclaurin series of (1+x^4)^25 holds only powers x^(4k), so the coefficient of x^99 and with it the 99th derivative at 0 is 0, the point the stem names"],
  ["content/math/calculus-volume-1/03-derivatives/01-defining-the-derivative.md", "Use the limit definition of derivative to show that the derivative does not exist at $x=1$ for $f(x)=\\begin{cases}1,&x<1\\\\x,&x\\ge1\\end{cases}.$ Find the limit of $\\tfrac{f(x)-f(1)}{x-1}$ as $x$ approaches $1$ from the right.", "x=1", "a coincidence of the source's numbers: for x > 1 the quotient (x - 1)/(x - 1) is 1, so the right-hand limit equals the point x = 1 the stem names as a number (source exercise 43); the left-hand limit beside it is 0"],
  ["content/math/calculus-volume-1/03-derivatives/01-defining-the-derivative.md", "Use the limit definition of derivative to show that the derivative does not exist at $x=1$ for $f(x)=\\begin{cases}1,&x<1\\\\x,&x\\ge1\\end{cases}.$ Find the limit of $\\tfrac{f(x)-f(1)}{x-1}$ as $x$ approaches $1$ from the right.", "1", "a coincidence of the source's numbers: for x > 1 the quotient (x - 1)/(x - 1) is 1, so the right-hand limit equals the point x = 1 the stem names as a number (source exercise 43); the left-hand limit beside it is 0"],
  ["content/math/calculus-volume-1/03-derivatives/02-the-derivative-as-a-function.md", "For $f(x)=\\begin{cases}3, & x<1\\\\ 3x, & x\\ge1\\end{cases}$ use the definition of a derivative to show that the function is not differentiable at $x=1.$ Enter the limit of $\\tfrac{f(1+h)-f(1)}{h}$ as $h$ approaches $0$ from the left.", "0", "a coincidence of the source's numbers: left of 1 the function is the constant 3, so the left-hand limit of the difference quotient is 0, the number the stem prints as the value h approaches (source exercise 75); the right-hand limit beside it is 3"],
  ["content/math/calculus-volume-1/03-derivatives/05-derivatives-of-trigonometric-functions.md", "Let the position of a swinging pendulum in simple harmonic motion be given by $s(t)=a\\cos t+b\\sin t$ where $a$ and $b$ are constants, $t$ measures time in seconds, and $s$ measures position in centimeters. If the position is 0 cm and the velocity is 3 cm/s when $t=0,$ find the values of $a$ and $b.$ Enter the value of $a.$", "0", "what the part tests: s(0) = a, so the constant a IS the position the stem gives at t = 0 (source exercise 201, key a = 0)"],
  ["content/math/calculus-volume-1/03-derivatives/05-derivatives-of-trigonometric-functions.md", "Let the position of a swinging pendulum in simple harmonic motion be given by $s(t)=a\\cos t+b\\sin t$ where $a$ and $b$ are constants, $t$ measures time in seconds, and $s$ measures position in centimeters. If the position is 0 cm and the velocity is 3 cm/s when $t=0,$ find the values of $a$ and $b.$ Enter the value of $b.$", "3", "what the part tests: s'(0) = b, so the constant b IS the velocity the stem gives at t = 0 (source exercise 201, key b = 3)"],
  ["content/math/calculus-volume-1/04-applications-of-derivatives/02-linear-approximations-and-differentials.md", "$f(x)=\\sin^2x,$ $a=0$", "a=0", "a coincidence of the source's numbers: f(0) = 0 and f'(0) = 2 sin 0 cos 0 = 0, so the linear approximation of sin^2 x at a = 0 is the constant 0, the number the stem prints as the point a (source exercise 55, key L(x) = 0); the sibling at a = pi/2 keys 1"],
  ["content/math/calculus-volume-1/06-applications-of-integration/05-physical-applications.md", "Suppose it takes a force of $8$ lb to stretch a spring $6$ in. from the equilibrium position. How much work is done to stretch the spring $1$ ft from the equilibrium position? Enter the work in foot-pounds.", "8", "a coincidence of the source's numbers: 8 lb at half a foot gives k = 16 lb/ft, and the work to stretch 1 ft is k/2 = 8 ft-lb, the number the stem prints as a force (Checkpoint 6.25, key 8 ft-lb)"],
  ["content/math/calculus-volume-1/06-applications-of-integration/05-physical-applications.md", "What is the work done moving a particle from $x=0$ to $x=1$ m if the force acting on it is $F=3x^2$ N? Enter the work in joules.", "x=1", "a coincidence of the source's numbers: the integral of 3x^2 from 0 to 1 is 1, the number the stem prints as the upper limit x = 1 (source exercise 223, key 1 J)"],
  ["content/math/calculus-volume-1/06-applications-of-integration/05-physical-applications.md", "A spring requires $5$ J to stretch the spring from $8$ cm to $12$ cm, and an additional $4$ J to stretch the spring from $12$ cm to $14$ cm. What is the natural length of the spring? Enter the natural length in centimeters.", "5", "a coincidence of the source's numbers: the two works 5 J and 4 J over 8-12 cm and 12-14 cm give k(10 - L) = 1.25 and k(13 - L) = 2, so L = 5 cm, the number the stem prints as a work in joules (source exercise 237, key 5 cm)"],
  ["content/math/calculus-volume-1/knowledge-check-01-03.md", "A restaurant owner wants to sell T-shirts advertising his brand. He recalls that there is a fixed cost and variable cost, although he does not remember the values. He does know that the T-shirt printing company charges \\$440 for 20 shirts and \\$1000 for 100 shirts. Determine how many shirts he must sell to break even if he sells the shirts for \\$10 each.", "100", "a coincidence of the source's numbers: the cost is C = 300 + 7x, and at $10 a shirt 10x = 300 + 7x gives x = 100, the number of shirts the stem prints in the printer's second price, $1000 for 100 shirts — that data point is itself $10 a shirt (review exercise 331 b, key 100 shirts)"],
  ['content/physical-sciences/chemistry/17-electrochemistry/04-potential-free-energy-and-equilibrium.md', 'For the following pair of standard cell potential and electron stoichiometry values, calculate a corresponding standard free energy change (kJ): 0.000 V, $n$ = 2.', '0.000', 'the relation the item tests: ΔG° = −nFE°cell, so a standard cell potential of zero gives a standard free energy change of zero, and the stem\'s 0.000 V is the key 0 kJ/mol as a number (printed exercise 27 (a)); a zero typed with decimals grades correct against a `whole-number` zero key (December 3, 2026), and the sibling parts (b) and (c) refuse their stems\' numbers'],
  ['content/physical-sciences/chemistry/09-gases/01-gas-pressure.md', 'A typical barometric pressure in Kansas City is 740 torr. What is this pressure in atmospheres, in millimeters of mercury, in kilopascals, and in bar? Enter the pressure in millimeters of mercury.', '740', 'the relation the item tests: a torr and a millimeter of mercury are the same size to any figure a key carries (the section\'s table prints 1 mm Hg ~ 1 torr), so the stem\'s 740 torr is 740 mm Hg; the source\'s Check Your Learning (example fs-idp156787120) asks the four units of one question and keys "740 mm Hg", and its three sibling fill-ins all refuse the stem\'s number'],
  ['content/physical-sciences/chemistry/08-advanced-theories-of-covalent-bonding/04-molecular-orbital-theory.md', 'What charge would be needed on F₂ to generate an ion with a bond order of 2?', '2', 'a coincidence of the source\'s numbers: F₂ has a bond order of 1, and removing two antibonding electrons raises it to the stem\'s 2, so the charge (2+) equals the printed bond order as a number (source exercise fs-idm16458944, key 2+)'],
  ['content/physical-sciences/chemistry/04-stoichiometry-of-chemical-reactions/02-classifying-chemical-reactions.md', 'Balance the following equation according to the half-reaction method: Fe²⁺(aq) + Ce⁴⁺(aq) ⟶ Fe³⁺(aq) + Ce³⁺(aq).', 'Fe²⁺(aq) + Ce⁴⁺(aq) ⟶ Fe³⁺(aq) + Ce³⁺(aq)', 'what the part tests: each ion changes by one electron, so the equation the source prints is already balanced in atoms and charge and its answer is the same equation (source exercise fs-idm48094672 part (d)); its four siblings need coefficients'],
  ['content/physical-sciences/chemistry/03-composition-of-substances-and-solutions/03-molarity.md', 'Determine the molarity for the following solution: 98.0 g of phosphoric acid, H₃PO₄, in 1.00 L of solution.', '1.00', 'a coincidence of the source\'s numbers: 98.0 g of H₃PO₄ is 1.00 mol by this book\'s periodic table (97.99 g/mol), so the molarity equals the stem\'s 1.00 L as a number; the source keys 1.00 M'],
  ['content/physical-sciences/chemistry/02-atoms-molecules-and-ions/03-atomic-structure-and-symbolism.md', 'The following are properties of an isotope of an element that is essential in our diet. Determine the number of protons, neutrons and electrons in it and name it: atomic number 26, mass number 58, charge of 2+. Enter the number of protons.', '26', 'the definition the item tests: the number of protons IS the atomic number the source stem gives (source exercise fs-idm187202528 part (a), key "26 protons"); the electrons and neutrons beside it are not printed'],
  ['content/physical-sciences/chemistry/02-atoms-molecules-and-ions/03-atomic-structure-and-symbolism.md', 'The following are properties of an isotope of an element that is essential in our diet. Determine the number of protons, neutrons and electrons in it and name it: atomic number 53, mass number 127, charge of 1−. Enter the number of protons.', '53', 'the definition the item tests: the number of protons IS the atomic number the source stem gives (source exercise fs-idm187202528 part (b), key "53 protons")'],
  ['content/physical-sciences/chemistry/02-atoms-molecules-and-ions/04-chemical-formulas.md', 'Determine the empirical formula for the following compound: sucrose,', 'C₁₂H₂₂O₁₁', 'what the part tests: the subscripts 12, 22, and 11 share no factor, so sucrose\'s molecular formula is already its empirical formula (source exercise fs-idm64843712 part (b), key C₁₂H₂₂O₁₁); its four siblings reduce'],
  ['content/physical-sciences/chemistry/01-essential-ideas/02-phases-and-classification-of-matter.md', 'Yeast converts glucose to ethanol and carbon dioxide during anaerobic fermentation as depicted in the simple chemical equation here: $\\text{glucose} \\longrightarrow \\text{ethanol} + \\text{carbon dioxide}$. If 200.0 g of glucose is fully converted, what will be the total mass', '200.0', 'the law the item tests: by conservation of matter the total mass of the products IS the printed mass of the glucose, so retyping it is the correct response (source exercise, key 200.0 g)'],
  ['content/math/elementary-algebra/02-solving-linear-equations-and-inequalities/01-solve-equations-using-the-subtraction-and-addition-properties-of-equality.md', 'Translate and solve: The difference of $4x$ and $3x$ is $14$', '14', 'the section objective: 4x - 3x = x, so the solution equals the printed right side; the ask is the translation and the one-step solve, not a retype'],
  ['content/math/elementary-algebra/02-solving-linear-equations-and-inequalities/01-solve-equations-using-the-subtraction-and-addition-properties-of-equality.md', 'Translate and solve: The difference of $7a$ and $6a$ is $-8$', '-8', 'the section objective: 7a - 6a = a, so the solution equals the printed right side; the ask is the translation and the one-step solve, not a retype'],
  ['content/math/elementary-algebra/04-graphs/02-graph-linear-equations-in-two-variables.md', 'For the equation $y = -3$, what is $y$ when $x = 2$?', 'y = -3', 'the objective: a horizontal line has the same y for every x, so the printed equation states the value; the ask tests that x does not enter'],
  ['content/math/elementary-algebra/01-foundations/06-add-and-subtract-fractions.md', 'Evaluate $-\\tfrac{1}{2} - y$ when $y = -\\tfrac{1}{4}$', 'y = -\\tfrac{1}{4}', 'the source values make -1/2 - y = y: -1/2 - (-1/4) = -1/4, a coincidence of the numbers, not a retype'],
  ['content/math/elementary-algebra/01-foundations/06-add-and-subtract-fractions.md', 'Evaluate $3ab^2$ when $a = -\\tfrac{2}{3}$ and $b = -\\tfrac{1}{2}$', 'b = -\\tfrac{1}{2}', 'the source values make 3ab^2 = b: 3(-2/3)(1/4) = -1/2, a coincidence of the numbers, not a retype'],
  ['content/math/elementary-algebra/01-foundations/08-the-real-numbers.md', 'Locate the following on a', '-\\tfrac{8}{3}', 'selection prompt'],
  ['content/math/elementary-algebra/03-math-models/04-solve-geometry-applications-triangles-rectangles-and-the-pythagorean-theorem.md', 'One angle of a right triangle measures 4', '45', '45-45-90: the other acute angle equals the printed one'],
  ['content/math/elementary-algebra/03-math-models/04-solve-geometry-applications-triangles-rectangles-and-the-pythagorean-theorem.md', 'The measure of one angle of a right triangle is 3', '30', 'the answer coincides with the printed 30'],
  ['content/math/elementary-algebra/05-systems-of-linear-equations/01-solve-systems-of-equations-by-graphing.md', 'Manny is making 12 quarts', '3', 'the answer coincides with a printed quantity'],
  ['content/math/elementary-algebra/05-systems-of-linear-equations/05-solve-mixture-applications-with-systems-of-equations.md', 'LeBron needs 150 millilit', '30', 'the answer coincides with the printed concentration'],
  ['content/math/elementary-algebra/07-factoring/01-greatest-common-factor-and-factor-by-grouping.md', 'Find the GCF of $8w^2$ an', '8w^2', 'the GCF of a term and its own multiple IS that term; retyping is the correct response'],
  ['content/math/elementary-algebra/knowledge-check-01-05.md', 'Evaluate $-|x|$ when $x =', 'x = -2', 'identity, not coincidence: -|x| = x whenever x <= 0; the page carries the positive-input twin that discriminates'],
  ['content/math/elementary-algebra/knowledge-check-01-05.md', "Liz paid \\$160 for 28 tickets to take the Brownie troop to the science museum. Children's tickets cost \\$5 and adult tickets cost \\$9. How many a", '5', 'the answer coincides with a printed value'],
  ['content/math/intermediate-algebra/01-foundations/03-fractions.md', 'Evaluate $3ab^2$ when $a = -\\tfrac{2}{3}$ and $b = -\\tfrac{1}{2}$', 'b = -\\tfrac{1}{2}', 'the source values make 3ab^2 = b: 3(-2/3)(1/4) = -1/2, a coincidence of the numbers, not a retype'],
  ['content/math/intermediate-algebra/05-polynomials-and-polynomial-functions/01-add-and-subtract-polynomials.md', 'The polynomial function $h(t)=-16t^2+15', '150', 'h(0) reads the printed constant off the formula, by design'],
  ['content/math/intermediate-algebra/07-rational-expressions-and-functions/05-solve-applications-with-rational-equations.md', 'The mass of a liquid varies directly with its volume, and 2 liters', '16', 'the source numbers make the answer equal the printed mass: k = 16/2 = 8 kg per liter, and 128/8 = 16 liters; the stem restates the given pair so the item stands alone (Intermediate Algebra 7.5, October 3, 2026)'],
  ['content/math/intermediate-algebra/08-roots-and-radicals/04-add-subtract-and-multiply-radical-expressions.md', 'Simplify: $3 \\sqrt[4]{x} ', '3 \\sqrt[4]{x} - 5 \\sqrt[4]{y}', 'unlike radicals do not combine: retyping the prompt IS the correct response (tools/lint/lints.mjs carves the same case out by name)'],
  ['content/math/prealgebra/03-integers/01-introduction-to-integers.md', 'Evaluate $-|q|$ when $q =', 'q = -33', 'identity, not coincidence: -|q| = q whenever q <= 0; the page carries the positive-input twin that discriminates'],
  ['content/math/prealgebra/03-integers/01-introduction-to-integers.md', 'Translate into an expression with integers: the f', '5', 'the answer coincides with a printed number'],
  ['content/math/prealgebra/04-fractions/05-add-and-subtract-fractions-with-different-denominators.md', 'Evaluate $3ab^2$ when $a = -\\tfrac{2}{3}$ and $b = -\\tfrac{1}{2}$', 'b = -\\tfrac{1}{2}', 'the source values make 3ab^2 = b: 3(-2/3)(1/4) = -1/2, a coincidence of the numbers, not a retype'],
  ['content/math/prealgebra/05-decimals/04-solve-equations-with-decimals.md', 'Determine which value is a solution of the equation $x', 'x = 1.9', 'selection prompt: the answer is one of the printed candidates, and the distractors grade incorrect'],
  ['content/math/prealgebra/05-decimals/04-solve-equations-with-decimals.md', 'Determine which value is a solution of the equation $y', 'y = 2.1', 'selection prompt: the answer is one of the printed candidates, and the distractors grade incorrect'],
  ['content/math/prealgebra/05-decimals/05-averages-and-probability.md', 'Find the mean of the numbers: 9', '9', 'the mean equals a printed datum'],
  ['content/math/prealgebra/05-decimals/05-averages-and-probability.md', 'Find the median of the data set: 1', '30', 'the median IS a printed datum'],
  ['content/math/prealgebra/05-decimals/05-averages-and-probability.md', 'Find the median of the data set: 43', '43', 'the median IS a printed datum'],
  ['content/math/prealgebra/05-decimals/05-averages-and-probability.md', 'Find the median of the data set: 6', '45', 'the median IS a printed datum'],
  ['content/math/prealgebra/05-decimals/05-averages-and-probability.md', 'Identify the mode of the data set: 1', '22', 'the mode IS a printed datum'],
  ['content/math/prealgebra/05-decimals/05-averages-and-probability.md', 'Identify the mode of the data set: 2', '2', 'the mode IS a printed datum'],
  ['content/math/prealgebra/05-decimals/05-averages-and-probability.md', 'Students listed the numbe', '5', 'the mode IS a printed datum'],
  ['content/math/prealgebra/05-decimals/05-averages-and-probability.md', 'The ages of the students ', '21', 'the mode IS a printed datum'],
  ['content/math/prealgebra/05-decimals/05-averages-and-probability.md', 'The number of handbags ow', '5', 'the mode IS a printed datum'],
  ['content/math/prealgebra/05-decimals/05-averages-and-probability.md', 'The number of sick days e', '2', 'the mode IS a printed datum'],
  ['content/math/prealgebra/05-decimals/05-averages-and-probability.md', 'The number of units being', '11', 'the mode IS a printed datum'],
  ['content/math/prealgebra/05-decimals/05-averages-and-probability.md', 'Yen counted the number of', '10', 'the mean equals a printed datum'],
  ['content/math/prealgebra/06-percents/05-solve-proportions-and-their-applications.md', 'Phil wants to fertilize h', '4', 'the answer coincides with a printed quantity'],
  ['content/math/prealgebra/08-solving-linear-equations/01-solve-equations-using-the-subtraction-and-addition-properties-of-equality.md', 'Translate and solve: The difference of $4', '14', 'x = 14 by design; the printed constant IS the solution'],
  ['content/math/prealgebra/08-solving-linear-equations/01-solve-equations-using-the-subtraction-and-addition-properties-of-equality.md', 'Translate and solve: The difference of $7', '-8', 'a = -8 by design'],
  ['content/math/prealgebra/09-math-models-and-geometry/04-use-properties-of-rectangles-triangles-and-trapezoids.md', 'Find the area of a triangle with base 13', '13', 'the area coincides with the printed base'],
  ['content/math/prealgebra/knowledge-check-01-06.md', 'The ages, in months, of 10 children in a preschool class are: 55, 55, 50, 51, 52, 50, 53, 51, 55, 49. Find the mo', '55', 'the mode IS a printed datum'],
  ['content/math/prealgebra/10-polynomials/01-add-and-subtract-polynomials.md', 'The polynomial $-8t^2 + 24t + 4$ gives the height, in feet, of a ball $t$ seconds after it is tossed into the air from an initial height of $4$ feet. Find the height after $t = 3', '4', 'h(3)=4 coincides with the printed initial height, by design'],
  ['content/math/precalculus/knowledge-check-07-12.md', 'How many ways are there to choose a number from the set', '6', 'the count of qualifying set members (−6, 4, 12, 18, 24, 32) coincides with the printed divisor 6'],
  ['content/math/precalculus/01-functions/07-inverse-functions.md', 'The domain of function $f$ is $(1,\\infty)$ and the range of function $f$ is $(-\\infty,-2)$. What is the domain of the inverse', '(-\\infty,-2)', 'the objective: the domain of $f^{-1}$ IS the range of $f$, so the source Try It (m49320) prints the answer as the given range and copying it across is the correct response; its twin below asks the range of the inverse, which the stem prints as the domain of $f$'],
  ['content/math/precalculus/05-trigonometric-functions/02-unit-circle-sine-and-cosine-functions.md', 'A certain angle $t$ corresponds to a point on the unit circle at', '\\left(-\\tfrac{\\sqrt2}{2},\\tfrac{\\sqrt2}{2}\\right)', 'the unit-circle identification itself: $(\\cos t,\\sin t)$ IS the point, so on the unit circle the printed point states its own answer and copying it is the correct response. The source Try It (m49372, after Example 1) is written this way deliberately — it follows the example that establishes $\\cos t=x$ and $\\sin t=y$ — and no answerForm can separate the two, because the response and the printed span are the same value in the same shape'],
  ['content/physical-sciences/chemistry/13-fundamental-equilibrium-concepts/02-equilibrium-constants.md', 'The initial concentrations or pressures of reactants and products are given for the following system. Calculate the reaction quotient and determine the direction in which the system will proceed to reach equilibrium. $\\ce{2SO3(g) <=> 2SO2(g) + O2(g)}$, with $K_P$ = 16.5', '1.00', 'every pressure is the stem\'s 1.00 atm, so Q_P = (1.00)²(1.00)/(1.00)² = 1.00 is the stem\'s own number (source exercise fs-idp110211104(d), key 1.00)'],
  ['content/physical-sciences/chemistry/13-fundamental-equilibrium-concepts/02-equilibrium-constants.md', 'The initial concentrations or pressures of reactants and products are given for the following system. Calculate the reaction quotient and determine the direction in which the system will proceed to reach equilibrium. $\\ce{2NO(g) + Cl2(g) <=> 2NOCl(g)}$', '0', 'the product\'s concentration is the stem\'s 0 M, so Q_c = 0 (source exercise fs-idp110211104(e), key 0)'],
  ['content/physical-sciences/chemistry/13-fundamental-equilibrium-concepts/02-equilibrium-constants.md', 'Convert the value of $K_c$ to a value of $K_P$ or the value of $K_P$ to a value of $K_c$: $\\ce{H2(g) + I2(g) <=> 2HI(g)}$', '50.2', 'Δn = 0, so K_P = K_c(RT)⁰ is the stem\'s 50.2 (source exercise fs-idp102347760(b), key K_P = 50.2)'],
  ['content/physical-sciences/chemistry/13-fundamental-equilibrium-concepts/04-equilibrium-calculations.md', 'Complete the changes in concentrations for the following reaction: $\\ce{C4H8(g) <=> 2C2H4(g)}$. The change for C₂H₄ is $-2x$. Enter the change for C₄H₈ in terms of $x$.', 'x', 'the change for C₄H₈ is x by the 1:2 coefficients; the stem\'s own x is the variable the answer is written in (source Check Your Learning fs-idp184218304#check(b), key x)'],
  ['content/physical-sciences/chemistry/13-fundamental-equilibrium-concepts/04-equilibrium-calculations.md', 'What are the equilibrium concentrations in a 0.25 *M* NH₃ solution? $\\ce{NH3(aq) + H2O(l) <=> NH4+(aq) + OH-(aq)}$, with $K_c$ = $1.8 \\times 10^{-5}$. Enter the equilibrium concentration of NH₃ in mol/L.', '0.25', '0.25 − 0.0021 is 0.25 to the hundredths: the weak base is barely ionized, which is the point of the algebra-simplifying assumption (source Check Your Learning fs-idm94442464#check, key [NH₃] = 0.25 M); only the NH₃ item of the three is keyed 0.25'],
  ['content/physical-sciences/chemistry/13-fundamental-equilibrium-concepts/04-equilibrium-calculations.md', 'Complete the following partial ICE table. $\\ce{CH4(g) + H2O(g) <=> CO(g) + 3H2(g)}$. The change for H₂O is $+x$. Enter the change for CH₄ in terms of $x$.', '+x', 'CH₄ and H₂O are both reactants with coefficient 1, so the change for CH₄ equals the given change for H₂O (source exercise fs-idp189641568(d), key x)'],
  ['content/physical-sciences/chemistry/13-fundamental-equilibrium-concepts/04-equilibrium-calculations.md', 'Complete the following partial ICE table. $\\ce{CH4(g) + H2O(g) <=> CO(g) + 3H2(g)}$. The change for H₂O is $+x$. Enter the change for CH₄ in terms of $x$.', 'x', 'CH₄ and H₂O are both reactants with coefficient 1, so the change for CH₄ equals the given change for H₂O (source exercise fs-idp189641568(d), key x)'],
  ['content/physical-sciences/chemistry/13-fundamental-equilibrium-concepts/04-equilibrium-calculations.md', 'Complete the following partial ICE table. $\\ce{NH4Cl(s) <=> NH3(g) + HCl(g)}$. The change for NH₃ is $+x$. Enter the change for HCl in terms of $x$.', '+x', 'NH₃ and HCl are both products with coefficient 1, so the change for HCl equals the given change for NH₃ (source exercise fs-idp189641568(e), key +x)'],
  ['content/physical-sciences/chemistry/13-fundamental-equilibrium-concepts/04-equilibrium-calculations.md', 'Complete the following partial ICE table. $\\ce{NH4Cl(s) <=> NH3(g) + HCl(g)}$. The change for NH₃ is $+x$. Enter the change for HCl in terms of $x$.', 'x', 'NH₃ and HCl are both products with coefficient 1, so the change for HCl equals the given change for NH₃ (source exercise fs-idp189641568(e), key +x)'],
  ['content/physical-sciences/chemistry/14-acid-base-equilibria/05-polyprotic-acids.md', 'The concentration of H₂S in a saturated aqueous solution at room temperature is approximately 0.1 *M*. Calculate [H₃O⁺], [HS⁻], and [S²⁻] in the solution: $\\ce{H2S(aq) + H2O(l) <=> H3O+(aq) + HS-(aq)}$, with $K_\\text{a1}$ = $8.9 \\times 10^{-8}$; $\\ce{HS-(aq) + H2O(l) <=> H3O+(aq) + S^2-(aq)}$, with $K_\\text{a2}$ = $1.0 \\times 10^{-19}$. Enter the equilibrium concentration of S²⁻ in mol/L.', '1.0 \\times 10^{-19}', 'the answer equals the second ionization constant the stem prints: with [H₃O⁺] = [HS⁻] from the first step, [S²⁻] = K_a2 (the result the section teaches for a diprotic acid)'],
  ['content/physical-sciences/chemistry/14-acid-base-equilibria/05-polyprotic-acids.md', 'Calculate the concentration of each species present in a 0.010-*M* solution of phthalic acid, C₆H₄(CO₂H)₂. $\\ce{C6H4(CO2H)2(aq) + H2O(l) <=>}$ $\\ce{H3O+(aq) + C6H4(CO2H)(CO2)-(aq)}$, with $K_\\text{a}$ = $1.1 \\times 10^{-3}$; $\\ce{C6H4(CO2H)(CO2)-(aq) + H2O(l) <=>}$ $\\ce{H3O+(aq) + C6H4(CO2)2^2-(aq)}$, with $K_\\text{a}$ = $3.9 \\times 10^{-6}$. Enter the equilibrium concentration of C₆H₄(CO₂)₂²⁻ in mol/L.', '3.9 \\times 10^{-6}', 'the answer equals the second ionization constant the stem prints: with [H₃O⁺] equal to the hydrogen phthalate concentration from the first step, the phthalate concentration is K_a2'],
  ['content/physical-sciences/chemistry/14-acid-base-equilibria/03-relative-strengths-of-acids-and-bases.md', 'Calculate the concentration of all solute species in the following solution of an acid or base. Assume that the ionization of water can be neglected, and show that the change in the initial concentrations can be neglected. 0.0092 *M* HClO, a weak acid. (The ionization constants of weak acids are in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).) Enter the equilibrium concentration of HClO in mol/L.', '0.0092', 'what the part tests: the change is negligible beside the initial concentration, so the weak acid\'s equilibrium concentration is the stem\'s own (source exercise fs-idp3008704(a))'],
  ['content/physical-sciences/chemistry/14-acid-base-equilibria/03-relative-strengths-of-acids-and-bases.md', 'Calculate the concentration of all solute species in the following solution of an acid or base. Assume that the ionization of water can be neglected, and show that the change in the initial concentrations can be neglected. 0.0784 *M* C₆H₅NH₂, a weak base. (The ionization constants of weak bases are in [Appendix I](/physical-sciences/chemistry/appendices/i-ionization-constants-of-weak-bases/).) Enter the equilibrium concentration of C₆H₅NH₂ in mol/L.', '0.0784', 'what the part tests: the change is negligible beside the initial concentration, so the weak base\'s equilibrium concentration is the stem\'s own (source exercise fs-idp3008704(b))'],
  ['content/physical-sciences/chemistry/14-acid-base-equilibria/03-relative-strengths-of-acids-and-bases.md', 'Calculate the concentration of all solute species in the following solution of an acid or base. Assume that the ionization of water can be neglected, and show that the change in the initial concentrations can be neglected. 0.0810 *M* HCN, a weak acid. (The ionization constants of weak acids are in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).) Enter the equilibrium concentration of HCN in mol/L.', '0.0810', 'what the part tests: the change is negligible beside the initial concentration, so the weak acid\'s equilibrium concentration is the stem\'s own (source exercise fs-idp3008704(c))'],
  ['content/physical-sciences/chemistry/14-acid-base-equilibria/03-relative-strengths-of-acids-and-bases.md', 'Calculate the concentration of all solute species in the following solution of an acid or base. Assume that the ionization of water can be neglected, and show that the change in the initial concentrations can be neglected. 0.11 *M* (CH₃)₃N, a weak base. (The ionization constants of weak bases are in [Appendix I](/physical-sciences/chemistry/appendices/i-ionization-constants-of-weak-bases/).) Enter the equilibrium concentration of (CH₃)₃N in mol/L.', '0.11', 'what the part tests: the change is negligible at the stem\'s two figures, so the weak base\'s equilibrium concentration is the stem\'s own (source exercise fs-idp3008704(d))'],
  ['content/physical-sciences/chemistry/14-acid-base-equilibria/03-relative-strengths-of-acids-and-bases.md', 'Calculate the concentration of all solute species in the following solution of an acid or base. Assume that the ionization of water can be neglected, and show that the change in the initial concentrations can be neglected. 0.120 *M* Fe(H₂O)₆²⁺, a weak acid, $K_\\text{a}$ = $1.6 \\times 10^{-7}$. Enter the equilibrium concentration of Fe(H₂O)₆²⁺ in mol/L.', '0.120', 'what the part tests: the change is negligible beside the initial concentration, so the weak acid\'s equilibrium concentration is the stem\'s own (source exercise fs-idp3008704(e))'],
  ['content/physical-sciences/chemistry/14-acid-base-equilibria/03-relative-strengths-of-acids-and-bases.md', 'Nicotine, C₁₀H₁₄N₂, is a base that will accept two protons ($K_\\text{b1}$ = $7 \\times 10^{-7}$, $K_\\text{b2}$ = $1.4 \\times 10^{-11}$). What is the concentration of each species present in a 0.050-*M* solution of nicotine? Enter the equilibrium concentration of C₁₀H₁₄N₂ in mol/L.', '0.050', '0.050 − 0.0002 is 0.050 at the stem\'s thousandths place: nicotine\'s equilibrium concentration is the stem\'s own (source exercise fs-idm75310368; the source\'s 0.049 is a misround, erratum 3691)'],
  ['content/physical-sciences/chemistry/14-acid-base-equilibria/03-relative-strengths-of-acids-and-bases.md', 'Nicotine, C₁₀H₁₄N₂, is a base that will accept two protons ($K_\\text{b1}$ = $7 \\times 10^{-7}$, $K_\\text{b2}$ = $1.4 \\times 10^{-11}$). What is the concentration of each species present in a 0.050-*M* solution of nicotine? Enter the equilibrium concentration of C₁₀H₁₄N₂H₂²⁺ in mol/L.', '1.4 \\times 10^{-11}', 'the answer equals the second ionization constant the stem prints: with [C₁₀H₁₄N₂H⁺] = [OH⁻] from the first step, the doubly protonated ion\'s concentration is K_b2'],
  ['content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md', 'Complete the changes in concentrations for the following reaction: $\\ce{AgI(s) <=> Ag+(aq) + I-(aq)}$. The change for Ag⁺ is $x$. Enter the change for I⁻ in terms of $x$.', 'x', 'what the part tests: AgI dissolves one Ag⁺ for each I⁻, so the change the stem gives for Ag⁺ is the change it asks for I⁻ (source exercise fs-idp13536336(a), keyed x)'],
  ['content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md', 'Complete the changes in concentrations for the following reaction: $\\ce{CaCO3(s) <=> Ca^2+(aq) + CO3^2-(aq)}$. The change for CO₃²⁻ is $x$. Enter the change for Ca²⁺ in terms of $x$.', 'x', 'what the part tests: CaCO₃ dissolves one Ca²⁺ for each CO₃²⁻, so the change the stem gives for CO₃²⁻ is the change it asks for Ca²⁺ (source exercise fs-idp13536336(b), keyed x)'],
  ['content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md', 'Assuming that no equilibria other than dissolution are involved, calculate the concentration of all solute species in the following solution of a salt in contact with a solution containing a common ion. Show that changes in the initial concentrations of the common ions can be neglected. AgCl(*s*) in 0.025 *M* NaCl. (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Enter the equilibrium concentration of Cl⁻ in mol/L.', '0.025', 'a common ion the dissolution does not change at the key\'s figures: 0.025 + 6.4 × 10⁻⁹ is 0.025, the point the part asks the learner to show (source exercise fs-idp14208112(a), keyed [Cl⁻] = 0.025 M)'],
  ['content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md', 'Assuming that no equilibria other than dissolution are involved, calculate the concentration of all solute species in the following solution of a salt in contact with a solution containing a common ion. State whether or not it is appropriate to neglect the changes in the initial concentrations of the common ions. BaF₂(*s*) in 0.313 *M* KF. (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Enter the equilibrium concentration of F⁻ in mol/L.', '0.313', 'a common ion the dissolution does not change at the key\'s figures: 0.313 + 2(2.4 × 10⁻⁴) = 0.3135 is 0.313 at the stem\'s thousandths (source exercise fs-idp14499248(b), keyed [F⁻] = 0.313 M)'],
  ['content/physical-sciences/chemistry/15-equilibria-of-other-reaction-classes/01-precipitation-and-dissolution.md', 'Assuming that no equilibria other than dissolution are involved, calculate the concentration of all solute species in the following solution of a salt in contact with a solution containing a common ion. Show that changes in the initial concentrations of the common ions can be neglected. CaF₂(*s*) in 0.00133 *M* KF. (Solubility products are in [Appendix J](/physical-sciences/chemistry/appendices/j-solubility-products/).) Enter the equilibrium concentration of F⁻ in mol/L.', '0.00133', 'the method the stem directs: "Show that changes in the initial concentrations of the common ions can be neglected", so the common ion\'s concentration is the stem\'s 0.00133 M (source exercise fs-idp14208112(b), printed 0.0013); adding the dissolved fluoride, 0.00133 + 2(2.3 × 10⁻⁵), would give 0.00138, the change the part asks the learner to neglect (ruled December 1, 2026)'],
  ["content/math/calculus-volume-2/04-introduction-to-differential-equations/02-direction-fields-and-numerical-methods.md", "Use Euler\u2019s Method to compute an approximate solution to the initial-value problem $y'=ty,$ $y(0)=2$ at $t=1.$ Compute using $h=1.$", "y(0)=2", "a coincidence of the source's numbers: one Euler step of h = 1 from t = 0 adds h·t·y = 1·0·2 = 0, so the estimate at t = 1 is the initial value 2 the stem must state"],
  ['content/physical-sciences/physics-1/02-vectors/01-scalars-and-vectors.md', 'In an attempt to escape a desert island, a castaway builds a raft and sets out to sea. The wind shifts a great deal during the day and he is blown along the following directions: 2.50 km and $45.0^\\circ$ north of west, then 4.70 km and $60.0^\\circ$ south of east, then 1.30 km and $25.0^\\circ$ south of west, then 5.10 km straight east, then 1.70 km and $5.00^\\circ$ east of north, then 7.20 km and $55.0^\\circ$ south of west, and finally 2.80 km and $10.0^\\circ$ north of east. Use a graphical method to find the castaway’s final position relative to the island. Enter the distance', '7.20', 'one leg of the seven is 7.20 km and the distance is 7.3 km: 7.2 is correct by the drawing\'s allowance (`last-digit:2`, a construction that chains seven vectors, run-ruled December 23, 2026), not by the leg (source exercise fs-id1167132674455, printed 7.34 km)'],
  ['content/physical-sciences/physics-1/04-motion-in-two-and-three-dimensions/chapter-review.md', 'A mountain biker encounters a jump on a race course that sends him into the air at', '20', '√(9.80(45.0)²/(2 cos² 60°(45.0 tan 60° + 20))) is 20.1 m/s, 20 at two figures: the speed equals the 20 m of the drop, and the source answers 20.1 m/s'],
  // Physics 1 Chapter 9 (December 28, 2026): the source's own numbers.
  ['content/physical-sciences/physics-1/09-linear-momentum-and-collisions/02-impulse-and-collisions.md', 'A hockey puck of mass 150 g, shown in the figure above, is sliding due east on a frictionless table with a speed of 10 m/s. Suddenly, a constant force of magnitude 5 N and direction due north is applied to the puck for 1.5 s. Find the north and east components of the momentum at the end of the 1.5-s interval. Enter the east component', '1.5', '0.150(10) is 1.5 kg·m/s: the force points north, so the east component keeps the momentum the puck had, whose number is that of the 1.5 s; the source answers 1.5 kg·m/s'],
  ['content/physical-sciences/physics-1/09-linear-momentum-and-collisions/04-types-of-collisions.md', 'In an elastic collision, a 400-kg bumper car collides directly from behind with a second, identical bumper car that is traveling in the same direction. The initial speed of the leading bumper car is 5.60 m/s and that of the trailing car is 6.00 m/s. Assuming that the mass of the drivers is much, much less than that of the bumper cars, what are their final speeds? Enter the final speed of the leading bumper car', '6.00', 'what the exercise shows: in an elastic collision two bodies of equal mass exchange their velocities, so the leading car leaves at the trailing car’s 6.00 m/s, and the source answers 6.00 m/s'],
  ['content/physical-sciences/physics-1/09-linear-momentum-and-collisions/04-types-of-collisions.md', 'In an elastic collision, a 400-kg bumper car collides directly from behind with a second, identical bumper car that is traveling in the same direction. The initial speed of the leading bumper car is 5.60 m/s and that of the trailing car is 6.00 m/s. Assuming that the mass of the drivers is much, much less than that of the bumper cars, what are their final speeds? Enter the final speed of the trailing bumper car', '5.60', 'what the exercise shows: in an elastic collision two bodies of equal mass exchange their velocities, so the trailing car leaves at the leading car’s 5.60 m/s, and the source answers 5.60 m/s'],
];

/**
 * The spelling a MathLive field emits for the source's compact TeX: \tfrac
 * renamed \frac and every single-token \frac/\sqrt argument braced —
 * `\tfrac12` → `\frac{1}{2}`, `\frac1{16}` → `\frac{1}{16}`, `\sqrt2` →
 * `\sqrt{2}`. The compute engine rejects the compact source spellings, so a
 * source-only replay reports 'invalid' for exactly the input that grades
 * 'correct' once a learner types it.
 */
export function mathliveSpelling(tex) {
  let out = tex.replace(/\\[td]frac(?![a-zA-Z])/g, '\\frac')
    .replace(/(\\sqrt)(\s*\[[^\]]*\])?\s*([0-9a-zA-Z])/g, '$1$2{$3}');
  let prev;
  do {
    prev = out;
    out = out
      .replace(/\\frac\s*([0-9a-zA-Z])\s*([0-9a-zA-Z])/g, '\\frac{$1}{$2}')
      .replace(/\\frac\s*([0-9a-zA-Z])\s*\{/g, '\\frac{$1}{')
      .replace(/\\frac\s*\{([^{}]*)\}\s*([0-9a-zA-Z])/g, '\\frac{$1}{$2}');
  } while (out !== prev);
  return out;
}

/**
 * The skip classes, each with the UNIT it counts. Mixing units in one comma
 * list was its own small dishonesty: two of the five old classes counted
 * fillins and three counted spans, and the summary printed them side by side
 * as though they were the same measurement.
 */
export const SKIP_CLASSES = [
  { key: 'allowlisted span', unit: 'span' },
  { key: 'form-rejected span', unit: 'span' },
];
export const SKIP_KEYS = SKIP_CLASSES.map(({ key }) => key);

/**
 * A number a stem's prose prints with thousands separators: groups of three
 * digits after the first, each behind a comma with no space, and a decimal
 * part if there is one. "1,2-dichloroethane" and "in 2020, 300 people" are
 * not such numbers.
 */
export const GROUPED_NUMBER = /(?<![\w.,−-])[−-]?\d{1,3}(?:,\d{3})+(?:\.\d+)?(?!\.?\d|\w)/g;

/** One page's text `src`, replayed as the page at `rel` (its path from the repository's root): the counts, and each failure as `<rel>:<line> …`. */
export function replayPage(src, rel) {
  const failures = [];
  let replayed = 0;
  let restated = 0;
  const skipped = Object.fromEntries(SKIP_KEYS.map((c) => [c, 0]));
  for (const sc of shortcodes(src, 'fillin')) {
    const q = withoutOutcomeLegend(sc.params.question);
    const answer = sc.params.answer || '';
    if (!q || !answer) continue;
    // Allowlist entries are read per SPAN, so a fillin with one sound
    // coincidence still has every other span it prints replayed.
    const exempt = new Set(SOUND_COINCIDENCES
      .filter(([f, prefix]) => originPath(rel).endsWith(f) && plainStateSymbols(q).startsWith(plainStateSymbols(prefix)))
      .map(([, , span]) => span));
    const spans = [];
    let prose = q;
    for (const s of mathSpans(q, { allowNewlines: true })) {
      spans.push(s.tex);
      prose = prose.slice(0, s.index) + ' '.repeat(s.length) + prose.slice(s.index + s.length);
    }
    for (const m of prose.matchAll(/(?<![\w.,−-])[−-]?\d+(?:\.\d+)?(?!\.?\d|\w)/g)) spans.push(m[0]);
    // A number printed with thousands separators ("\$100,000") is one number,
    // and a learner retypes it without them. The line above reads only its
    // leading group ("100") and stops at the comma, so the number itself was
    // never replayed. This reading adds the whole number and takes nothing
    // away: the leading group stays a span.
    for (const m of prose.matchAll(GROUPED_NUMBER)) spans.push(m[0].replace(/,/g, ''));
    // A charge (`whole-number charge`) is typed number first, so its closing's
    // "as 1+ or 1−" prints two answers a learner could copy as written.
    if (/(?:^|\s)charge(?:\s|$)/.test(sc.params.answerForm || '')) {
      for (const m of prose.matchAll(/(?<![\w.])\d+[+−-](?![\w\d])/g)) spans.push(m[0].replace(/−/g, '-'));
    }
    const seen = new Set();
    for (const raw of spans) {
      const value = raw.trim();
      if (!value || seen.has(value)) continue;
      seen.add(value);
      if (exempt.has(value)) { skipped['allowlisted span'] += 1; continue; }
      // The field re-emits compact source TeX in normalized spelling, so
      // both spellings must fail — the learner can only ever submit the
      // normalized one.
      const spellings = [...new Set([value, mathliveSpelling(value)])];
      let graded = false;
      // A measured quantity's stem number that is told "that value is right"
      // (tellsOnStem): graded as the field grades it, the question along.
      const tell = spellings.map((spelling) => tellsOnStem(spelling, sc.params, q)).find(Boolean);
      if (tell) {
        const line = src.slice(0, sc.index).split('\n').length;
        failures.push(`${rel}:${line} answers its own printed ${JSON.stringify(value.slice(0, 50))} with ${JSON.stringify(tell)} (answerForm=${JSON.stringify(sc.params.answerForm || '')}) — a number of the stem must grade "incorrect": the grader's stem reading (check-answer.mjs stemNumerals) missed it, or the item wrongly declares stem-value`);
      }
      for (const spelling of spellings) {
        let admitted;
        try {
          admitted = checkFormAsGraded(spelling, sc.params.answerForm, sc.params.answer);
        } catch {
          // Defensive only: measured 0 throws across all 11,221 spellings the
          // corpus prints. A spelling the form check cannot read is not one a
          // learner could submit, and it lands in the same counted class
          // rather than vanishing.
          continue;
        }
        if (!admitted) continue;
        // The form pre-filter is itself an exclusion: a span the exercise's
        // answerForm rejects never reaches the grader, so counting it as
        // "replayed" would report coverage the run does not have. It is
        // counted under its own class instead — and `replayed` moves only
        // when a span is really graded.
        graded = true;
        try {
          if (checkAnswer(spelling, answer, { mode: sc.params.answerMode, form: sc.params.answerForm, ...graderOptionsFor(rel) }) === 'correct') {
            const line = src.slice(0, sc.index).split('\n').length;
            failures.push(`${rel}:${line} accepts its own printed ${JSON.stringify(spelling.slice(0, 50))} (answerForm=${JSON.stringify(sc.params.answerForm || '')})`);
            break;
          }
        } catch { /* an unparseable spelling cannot be typed back as an answer */ }
      }
      if (graded) replayed += 1;
      else skipped['form-rejected span'] += 1;
    }
    // The same numbers at the key's figure count, counted apart from the
    // printed spans: `--min-replayed` is a floor on what a page PRINTS.
    for (const { printed, typed } of restatedNumbers(q, sc.params.answerForm, answer)) {
      if ([...exempt].some((span) => span.replace(/\s+/g, '') === printed) || seen.has(typed)) continue;
      seen.add(typed);
      restated += 1;
      try {
        if (checkAnswer(typed, answer, { mode: sc.params.answerMode, form: sc.params.answerForm, ...graderOptionsFor(rel) }) === 'correct') {
          const line = src.slice(0, sc.index).split('\n').length;
          failures.push(`${rel}:${line} accepts its own printed ${JSON.stringify(printed)} typed as ${JSON.stringify(typed)}, at the key's figure count (answer=${JSON.stringify(answer)}, answerForm=${JSON.stringify(sc.params.answerForm)})`);
        }
      } catch { /* as above */ }
    }
  }
  // textin — the word grader (check-text.mjs). There is no per-span
  // extraction to do: a text field is one short phrase, so the whole
  // printed question IS the candidate a learner could retype, and each
  // question counted here is one replayed span for the --min-replayed floor.
  for (const sc of shortcodes(src, 'textin')) {
    const q = sc.params.question || '';
    const answer = sc.params.answer || '';
    if (!q || !answer) continue;
    const form = sc.params.answerForm;
    const line = src.slice(0, sc.index).split('\n').length;
    if (form) {
      // A formula or equation the stem prints is a span a learner can copy:
      // "Determine the empirical formula: sucrose, C₁₂H₂₂O₁₁" is answered by
      // its own stem when the formula is already empirical. Each printed
      // formula or equation is replayed; a sound one is listed like a
      // fill-in's.
      const exempt = new Set(SOUND_COINCIDENCES
        .filter(([f, prefix]) => originPath(rel).endsWith(f) && plainStateSymbols(q).startsWith(plainStateSymbols(prefix)))
        .map(([, , span]) => span));
      for (const span of chemSpans(q, form)) {
        if (exempt.has(span)) { skipped['allowlisted span'] += 1; continue; }
        if (checkText(span, answer, { accept: sc.params.accept, form }) === 'correct') {
          failures.push(`${rel}:${line} textin accepts its own printed ${form} ${JSON.stringify(span)} (answerForm=${JSON.stringify(form)})`);
        }
        replayed += 1;
      }
      continue;
    }
    if (checkText(q, answer, { accept: sc.params.accept }) === 'correct') {
      failures.push(`${rel}:${line} textin accepts its own printed question as the answer (answer=${JSON.stringify(answer)})`);
    }
    replayed += 1;
  }
  return { replayed, restated, failures, skipped };
}

const replayFile = (file) => replayPage(readFileSync(file, 'utf8'), relative('.', file).split('\\').join('/'));

/**
 * The command line, parsed rather than positionally assumed.
 *
 * `argv[2]` used to BE the content root unconditionally, so
 * `verify-replay.mjs --min-replayed 6578` read `--min-replayed` as the root
 * and died on `ENOENT: scandir '--min-replayed/math'`, while the same flag
 * written after the root was silently ignored — a floor that never fired is
 * worse than no floor, because the summary still says the run passed.
 *
 * `--min-replayed N` is a FLOOR, deliberately not the exact match
 * `--min-verified` uses. An increase is ordinary growth (new content, or a
 * form predicate admitting more spans); a DECREASE is the failure mode worth
 * catching, because it means the gate quietly stopped reading spans it used
 * to read. Exact matching here would go red on every authoring commit and be
 * bumped without being read, which is how a ratchet becomes a rubber stamp.
 */
export function parseReplayArgs(argv) {
  const cli = parseCliArgs(argv, {
    valueFlags: ['min-replayed', 'file'],
    positional: { max: 1, name: 'content root' },
  });
  return { root: cli.positional[0] ?? 'content', minReplayed: integerFlag(cli, 'min-replayed'), file: cli.flag('file') };
}

async function orchestrate({ root, minReplayed }) {
  const files = walkMarkdown(root);
  const self = fileURLToPath(import.meta.url);
  const workers = Math.max(1, availableParallelism() - 1);
  const failures = [];
  let replayed = 0;
  let restated = 0;
  const skipped = Object.fromEntries(SKIP_KEYS.map((c) => [c, 0]));
  const queue = [...files];
  const runOne = (file) => new Promise((resolve) => {
    execFile(process.execPath, [self, '--file', file], { timeout: 180_000, maxBuffer: 8 * 1024 * 1024 }, (error, stdout) => {
      if (error && error.killed) {
        failures.push(`${file}: replay timed out after 180s — a printed span grades unboundedly slowly`);
      } else if (error && !stdout) {
        failures.push(`${file}: replay worker failed (${String(error.message).split('\n')[0]})`);
      }
      if (stdout) {
        try {
          const result = JSON.parse(stdout);
          replayed += result.replayed;
          restated += result.restated ?? 0;
          failures.push(...result.failures);
          for (const c of SKIP_KEYS) skipped[c] += result.skipped?.[c] ?? 0;
        } catch {
          failures.push(`${file}: replay worker produced unreadable output`);
        }
      }
      resolve();
    });
  });
  const lanes = Array.from({ length: workers }, async () => {
    while (queue.length) await runOne(queue.shift());
  });
  await Promise.all(lanes);
  if (failures.length) {
    console.error(`✖ question-math replay found ${failures.length} problem(s):`);
    failures.slice(0, 40).forEach((f) => console.error(`  · ${f}`));
    console.error('  Fix with an answerForm the copied prompt fails, or record a SOUND coincidence in tools/verify/verify-replay.mjs with its reason.');
    process.exit(1);
  }
  // Printed only on the success path — which is why the floor is checked
  // here rather than by a caller grepping stdout: the failure branch exits
  // above without ever printing a count, so a gate that parsed the line
  // would be parsing a line that does not exist.
  // Every class name ends in the unit it counts, so one comma list can no
  // longer read as one measurement — `422 list-keyed fillins` and `59
  // allowlisted spans` say what they are counting.
  const skipReport = SKIP_CLASSES
    .map(({ key }) => `${skipped[key]} ${key}${skipped[key] === 1 ? '' : 's'}`)
    .join(', ');
  console.log(`✓ question-math replay: ${replayed} scalar printed spans replayed across ${files.length} files (source + normalized spellings), none accepted (${SOUND_COINCIDENCES.length} recorded sound coincidences)`);
  console.log(`  ${restated} number(s) of a measured item's stem replayed again at the key's figure count`);
  console.log(`  not replayed: ${skipReport}`);
  if (minReplayed !== null && replayed < minReplayed) {
    console.error(`✖ replayed ${replayed} spans, below the ${minReplayed} floor — the gate is reading less of the corpus than it used to. Find what stopped being replayed before lowering this.`);
    process.exit(1);
  }
}

// Run only when executed as a script: the predicates and SKIP_CLASSES are
// importable, and an import must never launch a corpus-wide replay.
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  let options;
  try {
    options = parseReplayArgs(process.argv.slice(2));
  } catch (error) {
    console.error(`✖ ${error.message}`);
    process.exit(2);
  }
  if (options.file) {
    process.stdout.write(JSON.stringify(replayFile(options.file)));
  } else {
    orchestrate(options);
  }
}
