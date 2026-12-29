/**
 * Mechanical authoring lints — Hugo/shortcode edition.
 *
 * Mechanical checks for the repository's current Hugo Markdown and shortcode
 * authoring format. Math, table, exercise, and inline-SVG rules scan the raw
 * source before the production build.
 *
 * lintHugo(src, filename?) → { errors }
 *
 * Every rule is an error — there is no warning level. The last warning-level
 * rules (missing hints, multipart-looking questions, an empty worked
 * Solution, all-same graph answer positions) were promoted on August 10,
 * 2026, when the corpus carried zero of each; a rule that would need a
 * non-blocking tier is a rule that needs narrowing instead.
 */

import { parseGraphPlotConfig } from '../../assets/js/lib/math/graph-plot-config.mjs';
import { parseSortbinsConfig } from '../../assets/js/lib/text/check-sortbins.mjs';
// The real figure builders, so every authored apfigure spec is proven to
// build at lint time — the browser can then only ever be handed a spec the
// engine has already accepted.
import { buildFigure, buildGraph, buildNumberLine, buildSpace } from '../../assets/js/lib/math/graph-core.mjs';
import { measureTextWidth } from '../../assets/js/lib/math/text-metrics.mjs';
import { footerLicense } from './footer-license.mjs';
import { footerTextKey } from './footer-text-key.mjs';
import { keyPlaceNamed, noteUnder, sourceKeyPlaceOfTwo } from './choice-note.mjs';
import { footerChoiceKey } from './footer-choice-key.mjs';
import { REASON_CLOSING } from './chemistry-readings.mjs';

const APFIGURE_BUILDERS = Object.freeze({
  graph: buildGraph, numberline: buildNumberLine, figure: buildFigure, space: buildSpace,
});

/**
 * The `buildGraph` prop families that CANNOT carry a label. `lines`,
 * `segments`, and `points` read `label`/`labelSide`/`labelAt` — and so do
 * `regions`, whose label rides on the boundary line the engine draws for
 * them, which is why regions are not listed. A family listed here draws its
 * stroke and nothing else, so a `label` written on one is dropped without a
 * word. Precalculus 3.2 shipped eight parabolas each carrying the equation
 * the author meant to print beside the curve, and not one of them ever
 * rendered — the figure silently said less than its source. Name a curve
 * with a `texts` entry, which is placed where it is written. (`areas` fills
 * draw no text either; the engine itself throws on an area's `label`.)
 *
 * This list describes `buildGraph` ONLY. `buildFigure` labels its own
 * families its own way (a figure circle's `label` is a sub-object drawn
 * outside the rim with a leader line), so the check is scoped to
 * kind="graph" below.
 */
const UNLABELABLE_FAMILIES = Object.freeze([
  'quadratics', 'cubics', 'polynomials', 'rationals', 'curves', 'smoothCurves',
  'circles', 'hyperbolas', 'polylines', 'guides', 'slopeTriangles', 'areas',
]);
const LABEL_KEYS = Object.freeze(['label', 'labelSide', 'labelAt', 'labelNudge']);

/**
 * figure-hand-ticks — tick digits and tick marks faked by hand. Until
 * October 6, 2026 the engine printed decimal tick digits only, so 54 graph
 * specs on eight Precalculus and Intermediate Algebra pages spelled π/4,
 * 3π/2 … (and 7.6's 1/40, 3/40) as a row of `texts` under `tickLabels: "y"`
 * (IA 3.6's three drew x in π/2 units, which this rule cannot see). Those
 * print at the 13px label size instead of the 11px tick size, at offsets the
 * author guessed, outside the tick-digit knockout, never relocated — and the
 * layout checker scores them as full labels, so authors pushed them below
 * the curve's trough. `xTickFormat: "pi" | "fraction"` (and the y twin) now
 * prints them as real tick digits.
 *
 * A row (shared at[1]) or column (shared at[0]) of three plain tick-shaped
 * texts, or of two π-shaped ones, is a hand tick row. Two plain numbers on
 * one row are not: a unit circle labels (1, 0) and (−1, 0) legitimately.
 * Only a text whose position ALONG the row (at[0]) or column (at[1]) is its
 * own value counts — |position − value| ≤ max(0.1, 0.12·|value|), π
 * multiples read as n/d·π — because a tick label sits on its tick. That
 * keeps a unit circle's and a polar grid's angle labels out (5.1, 7.2, 8.3
 * put π/6 and 5π/6 at the same y, at (cos θ, sin θ), not on an axis), and a
 * group mixing π texts with nonzero plain numbers (a unit circle's "1" and
 * "−1" beside "π/6") is not a tick row at all. A zero is neutral: it is the
 * origin of both scales, and a π row may start at "0".
 * Three short segments straddling an axis (|coordinate| ≤ 0.3 on both ends,
 * opposite signs or one end on the axis) are hand-drawn tick marks.
 */
const HAND_TICK_PLAIN = /^[−–+-]?(?:\d+(?:[.,]\d+)?|\d+\/\d+)$/;
const HAND_TICK_PI = /^[−–+-]?\d*π(?:\/\d+)?$/;
const HAND_TICK_REACH = 0.3;

/** The values a tick-shaped text can mean: π multiples as n/d·π, and a comma read both ways (1,5 or 2,200). */
function handTickValues(text) {
  const t = text.replace(/^[−–]/, '-');
  const pi = /^([+-]?)(\d*)π(?:\/(\d+))?$/.exec(t);
  if (pi) return [(pi[1] === '-' ? -1 : 1) * Number(pi[2] || 1) / Number(pi[3] || 1) * Math.PI];
  const frac = /^([+-]?\d+)\/(\d+)$/.exec(t);
  if (frac) return [Number(frac[1]) / Number(frac[2])];
  return [...new Set([Number(t.replace(',', '.')), Number(t.replace(',', ''))])].filter(Number.isFinite);
}

function handTickErrors(spec) {
  const errors = [];
  const shown = (v) => String(+Number(v).toFixed(3));
  const texts = (Array.isArray(spec.texts) ? spec.texts : [])
    .filter((t) => t && typeof t === 'object' && Array.isArray(t.at) && typeof t.text === 'string')
    .map((t) => {
      const text = t.text.trim();
      const shape = HAND_TICK_PI.test(text) ? 'pi' : HAND_TICK_PLAIN.test(text) ? 'plain' : null;
      return { text, shape, values: shape ? handTickValues(text) : [], at: t.at };
    })
    .filter((t) => t.shape);
  for (const [line, coord, letter, advice] of [
    ['row', 1, 'y', 'xTickStep / xTickFormat'], ['column', 0, 'x', 'yTickStep / yTickFormat'],
  ]) {
    const groups = new Map();
    for (const t of texts) {
      const v = Number(t.at[coord]);
      const along = Number(t.at[1 - coord]);
      if (!Number.isFinite(v) || !Number.isFinite(along)) continue;
      if (!t.values.some((value) => Math.abs(along - value) <= Math.max(0.1, 0.12 * Math.abs(value)))) continue;
      if (!groups.has(v)) groups.set(v, []);
      groups.get(v).push(t);
    }
    for (const [v, group] of groups) {
      const pi = group.filter((t) => t.shape === 'pi').length;
      const plainNonzero = group.filter((t) => t.shape === 'plain' && !t.values.includes(0)).length;
      if (pi && plainNonzero) continue;
      if (pi < 2 && group.length - pi < 3) continue;
      errors.push(`figure-hand-ticks: ${group.length} texts entries (${group.map((t) => t.text).join(', ')}) `
        + `share the ${line} ${letter} = ${shown(v)} — hand-placed tick labels: use tickLabels with ${advice}`);
    }
  }
  // a numberline's 'text' annotations are captions; three plain numbers each
  // sitting at its own value are a hand tick row (use step / labelEvery)
  // (a sign chart's row signs are '+' / '−'; a numeric sign text is the same hand tick)
  const rowSigns = (Array.isArray(spec.rows) ? spec.rows : [])
    .flatMap((r) => (r && Array.isArray(r.signs) ? r.signs : []))
    .filter((g) => g && typeof g.text === 'string' && Number.isFinite(g.at))
    .map((g) => ({ text: g.text.trim(), at: g.at }));
  const captions = (Array.isArray(spec.annotations) ? spec.annotations : [])
    .filter((a) => a && a.kind === 'text' && typeof a.label === 'string' && Number.isFinite(a.at))
    .map((a) => ({ text: a.label.trim(), at: a.at }))
    .concat(rowSigns)
    .filter((a) => HAND_TICK_PLAIN.test(a.text)
      && handTickValues(a.text).some((value) => Math.abs(a.at - value) <= Math.max(0.1, 0.12 * Math.abs(value))));
  if (captions.length >= 3) {
    errors.push(`figure-hand-ticks: ${captions.length} text annotations (${captions.map((t) => t.text).join(', ')}) `
      + 'sit on their own values — hand-placed tick labels: the engine labels ticks (step / labelEvery / labelDecimals)');
  }
  const straddles = (a, b) => Number.isFinite(a) && Number.isFinite(b) && a !== b
    && Math.abs(a) <= HAND_TICK_REACH && Math.abs(b) <= HAND_TICK_REACH && a * b <= 0;
  const segs = (Array.isArray(spec.segments) ? spec.segments : [])
    .filter((s) => s && Array.isArray(s.from) && Array.isArray(s.to));
  const onX = segs.filter((s) => s.from[0] === s.to[0] && straddles(s.from[1], s.to[1])).map((s) => s.from[0]);
  const onY = segs.filter((s) => s.from[1] === s.to[1] && straddles(s.from[0], s.to[0])).map((s) => s.from[1]);
  for (const [marks, axis, letter] of [[onX, 'x', 'x'], [onY, 'y', 'y']]) {
    if (marks.length < 3) continue;
    errors.push(`figure-hand-ticks: ${marks.length} segments are short tick marks straddling the ${axis}-axis `
      + `(at ${letter} = ${marks.map(shown).join(', ')}) — hand-drawn tick marks: the engine draws ticks`);
  }
  return errors;
}

/**
 * figure-axis-letter — a named position on an axis set as a `texts` entry.
 * Until December 12, 2026 the engine could not name a position: Precalculus
 * 12.1 and 12.3 (and 1.3, Calculus 2.1, 2.2, and 2.4 after them) wrote the
 * letter — a, b, c, f(b), ρ₁ — as a `texts` entry under a bare axis. That
 * letter has no tick, prints at the 13px label size unless the author set
 * the size by hand, sits at an offset the author guessed (2.4's "a" stood
 * 0.3 to the left of its asymptote to dodge it), and is outside the knockout
 * and the relocation a tick digit gets. `xMarks` / `yMarks` draw it now.
 *
 * A `texts` entry is such a letter when all three hold:
 *   1. its text is a name — a letter with at most three more letters,
 *      subscripts (the character, or the label mark `_{…}` / `_x`), or
 *      primes (a, x₀, x_{N}, ρ₁, xSF), a function of one (f(a)), or
 *      two of those and digits joined by + or − (a − δ, L + ε);
 *   2. it stands where that axis's digits stand: 6 to 30px below the x-axis
 *      or 4 to 40px left of the y-axis, offsets (dx, dy) included;
 *   3. something the spec draws stands at its coordinate on that axis
 *      (within 8px): a point, the end of a segment that touches the axis, a
 *      guide, a line `x` / `y`, the `from` / `to` of a curve or an area.
 * The third is what tells a position from a length: the δ between a and
 * a + δ, the c under an ellipse's leg, the r under a radius sit at a
 * midpoint, where nothing stands. An increment — Δx, Δy, Δt — is a length
 * whatever stands near it: under a thin Riemann rectangle its midpoint is
 * within 8px of both feet (Calculus Volume 1, 6.3's Figure 6.27).
 */
const AXIS_NAME = '[A-Za-zα-ωΑ-Ω](?:[A-Za-z₀-₉′\']|_[A-Za-z0-9]|_\\{[A-Za-z0-9]{1,3}\\}){0,3}';
const AXIS_TERM = `(?:[A-Za-z]\\(${AXIS_NAME}\\)|${AXIS_NAME}|\\d+)`;
const AXIS_LETTER = new RegExp(`^(?=.*[A-Za-zα-ωΑ-Ω])${AXIS_TERM}(?: [+−–-] ${AXIS_TERM})?$`);
const AXIS_CURVE_FAMILIES = Object.freeze(['quadratics', 'cubics', 'polynomials', 'rationals', 'curves', 'areas']);

function axisLetterErrors(spec) {
  const errors = [];
  const list = (key) => (Array.isArray(spec[key]) ? spec[key] : []).filter((e) => e && typeof e === 'object');
  const pair = (v) => Array.isArray(v) && Number.isFinite(v[0]) && Number.isFinite(v[1]);
  const unit = Number.isFinite(spec.unit) ? spec.unit : 20;
  const scale = [Number.isFinite(spec.xUnit) ? spec.xUnit : unit, Number.isFinite(spec.yUnit) ? spec.yUnit : unit];
  // every coordinate something stands at, per axis: [x values, y values]
  const stands = [[], []];
  const put = (xy) => { if (pair(xy)) { stands[0].push(xy[0]); stands[1].push(xy[1]); } };
  for (const p of list('points')) put(p.at);
  // a segment stands on an axis where one of its ends touches that axis
  for (const s of list('segments')) {
    for (const end of [s.from, s.to]) {
      if (!pair(end)) continue;
      if (end[1] === 0) stands[0].push(end[0]);
      if (end[0] === 0) stands[1].push(end[1]);
    }
  }
  for (const g of Array.isArray(spec.guides) ? spec.guides : []) put(g);
  for (const l of list('lines')) {
    if (Number.isFinite(l.x)) stands[0].push(l.x);
    if (Number.isFinite(l.y) && l.slope === undefined) stands[1].push(l.y);
  }
  for (const family of AXIS_CURVE_FAMILIES) {
    for (const c of list(family)) for (const key of ['from', 'to']) if (Number.isFinite(c[key])) stands[0].push(c[key]);
  }
  for (const t of list('texts')) {
    if (!pair(t.at) || typeof t.text !== 'string' || !AXIS_LETTER.test(t.text.trim())) continue;
    if (/^Δ[A-Za-z]/.test(t.text.trim())) continue; // an increment is a length, never a position
    const px = [t.at[0] * scale[0] + (Number(t.dx) || 0), -t.at[1] * scale[1] + (Number(t.dy) || 0)];
    for (const [axis, along, band, prop] of [['x', 0, px[1] >= 6 && px[1] <= 30, 'xMarks'], ['y', 1, px[0] <= -4 && px[0] >= -40, 'yMarks']]) {
      if (!band) continue;
      const at = stands[along].find((v) => Math.abs(v - t.at[along]) * scale[along] <= 8);
      if (at === undefined) continue;
      errors.push(`figure-axis-letter: the texts entry "${t.text.trim()}" names the position ${axis} = ${+Number(at).toFixed(3)} on the ${axis}-axis by hand — `
        + `a named axis position is a ${prop} entry ({"at":${+Number(at).toFixed(3)},"label":"${t.text.trim()}"}): the engine draws its tick and sets the letter in the digit row`);
      break;
    }
  }
  return errors;
}

/**
 * figure-split-subscript — a subscript set as a second `texts` entry.
 * Calculus Volume 3, 3.4 (December 22, 2026) drew a_N, a_T, and V_0x as two
 * entries at one `at`: the letter, and a smaller entry pushed right and down
 * by `dx` / `dy`. Those pixels are right at one font size only — a wide
 * figure shown narrow scales its fonts — and the pair is two boxes to every
 * gate. A label reads `_{…}` now (label-markup.mjs), one entry, drawn as a
 * script of whatever size the label has.
 *
 * Two `texts` entries are such a pair when they share `at`, and one of them
 * is at most three characters, is set in a smaller `fontSize` than the
 * other, and is pushed right and down (`dx` > 0, `dy` > 0) of it — or when
 * the smaller one stands, by its own `at`, where the other's text ends.
 */
function splitSubscriptErrors(spec, kind) {
  const errors = [];
  const texts = (Array.isArray(spec.texts) ? spec.texts : []).filter((t) => t && typeof t === 'object' && Array.isArray(t.at) && typeof t.text === 'string');
  const size = (t) => (Number.isFinite(t.fontSize) ? t.fontSize : 13);
  const num = (v) => (Number.isFinite(v) ? v : 0);
  for (const sub of texts) {
    if (Array.from(sub.text.trim()).length > 3 || !(num(sub.dx) > 0) || !(num(sub.dy) > 0)) continue;
    const base = texts.find((t) => t !== sub && t.at.length === sub.at.length && t.at.every((v, i) => v === sub.at[i])
      && size(t) > size(sub) && num(t.dx) < num(sub.dx) && num(t.dy) < num(sub.dy));
    if (!base) continue;
    errors.push(`figure-split-subscript: the texts entry "${sub.text.trim()}" is set as a subscript of "${base.text.trim()}" by hand (the same \`at\`, a smaller fontSize, dx ${sub.dx}, dy ${sub.dy}) — `
      + `write one entry with the label mark, {"text":"${base.text.trim()}_{${sub.text.trim()}}"}: a hand-set offset holds at one font size only (docs/subjects/math.md, "Subscripts, superscripts, and bold in a label")`);
  }
  // The second shape (Calculus Volume 2, 6.4's pendulum): no dx or dy — the
  // smaller entry has its own `at`, where the other entry's text ends
  // (within 5px, measured at the 13px label size) and on its line or up to
  // 8px under it. A `kind="figure"` drawing does not read `fontSize`, so
  // there the "subscript" printed full size.
  if (kind === 'space') return errors;
  const xUnit = Number.isFinite(spec.xUnit) ? spec.xUnit : Number.isFinite(spec.unit) ? spec.unit : kind === 'figure' ? 30 : 20;
  const yUnit = Number.isFinite(spec.yUnit) ? spec.yUnit : Number.isFinite(spec.unit) ? spec.unit : kind === 'figure' ? 30 : 20;
  const start = (t, w) => t.at[0] * xUnit + num(t.dx) - (t.anchor === 'end' ? w : t.anchor === 'middle' ? w / 2 : 0);
  for (const sub of texts) {
    if (Array.from(sub.text.trim()).length > 4 || num(sub.dx) || num(sub.dy) || !Number.isFinite(sub.fontSize)) continue;
    const subStart = start(sub, measureTextWidth(sub.text, sub.fontSize));
    const base = texts.find((t) => {
      if (t === sub || !(size(t) > size(sub)) || !t.text.trim()) return false;
      const w = measureTextWidth(t.text, 13);
      const drop = (t.at[1] - sub.at[1]) * yUnit + num(sub.dy) - num(t.dy);
      return Math.abs(start(t, w) + w - subStart) <= 5 && drop >= 0 && drop <= 8;
    });
    if (!base) continue;
    errors.push(`figure-split-subscript: the texts entry "${sub.text.trim()}" (fontSize ${sub.fontSize}) starts where "${base.text.trim()}" ends, a subscript set by hand — `
      + `write one entry with the label mark, {"text":"${base.text.trim()}_{${sub.text.trim()}}"} (docs/subjects/math.md, "Subscripts, superscripts, and bold in a label")`);
  }
  return errors;
}

/**
 * Validate one figure spec — an apfigure body, or a spec-JSON graph option in
 * a multiplechoice. One implementation for both callers, so the two rules can
 * never drift (tools/lib/content.mjs is the precedent: one shortcode grammar per
 * repository). `kindFromParam` is the apfigure shortcode's kind= param; a
 * multiplechoice option carries its kind INSIDE the JSON instead. Returns
 * error strings, empty when the spec is sound.
 */
function figureSpecErrors(rawJson, kindFromParam) {
  let spec;
  try {
    spec = JSON.parse(rawJson);
  } catch {
    return ['spec is not valid JSON'];
  }
  if (!spec || typeof spec !== 'object' || Array.isArray(spec)) {
    return ['spec must be a JSON object of graph-core props'];
  }
  const errors = [];
  const kind = kindFromParam ?? spec.kind ?? 'graph';
  if (!APFIGURE_BUILDERS[kind]) {
    return [`kind must be graph, numberline, figure, or space — got ${JSON.stringify(kind)}`];
  }
  if (!String(spec.ariaLabel || '').trim()) {
    errors.push("spec needs a non-empty ariaLabel — it is the figure's accessible name");
  }
  if (kind === 'graph') {
    for (const family of UNLABELABLE_FAMILIES) {
      if (!Array.isArray(spec[family])) continue;
      for (const entry of spec[family]) {
        if (!entry || typeof entry !== 'object') continue;
        const dead = LABEL_KEYS.filter((k) => k in entry);
        if (dead.length) {
          errors.push(`${family} entries cannot carry ${dead.join('/')} — buildGraph labels only lines, `
            + 'segments, points, and region boundaries, so this text is dropped silently; name the curve with a texts entry instead');
        }
      }
    }
    errors.push(...handTickErrors(spec));
    errors.push(...axisLetterErrors(spec));
  }
  if (kind === 'numberline') errors.push(...handTickErrors(spec));
  errors.push(...splitSubscriptErrors(spec, kind));
  try {
    APFIGURE_BUILDERS[kind](spec);
  } catch (error) {
    errors.push(`spec does not build — ${error.message}`);
  }
  return errors;
}
// The grader's own list-splitting rules, so the lint reasons about authored
// comma answers exactly the way checkAnswer() will grade them — and the
// grader itself, so the trivially-satisfiable-prompt check grades a printed
// value exactly the way a learner's submission would be graded.
import {
  acceptedKeys, ANSWER_FORM_TOKENS, ce, checkAnswer, checkFormAsGraded, constantKeyProblem, differentialKeyProblem, measuredKeyProblem, parseAnswerForm, preprocess, readingKeyProblem, solutionPin, solutionKeyProblem, stemValueProblem,
  splitTopLevelCommas, stripGroupingCommas, vectorKeyComponents, isLineKey,
} from '../../assets/js/lib/math/check-answer.mjs';
// The shared content primitives: one shortcode grammar, one math-span escape
// strategy, and one set of HTML readers, so this lint and the verifiers can
// never disagree about what a page says.
import {
  bookKeyOf, loadMediaManifests, malformedShortcodeParams, mathSpans, PAIRED_SHORTCODES, RETIRED_REFERENCE_POINTER,
  SHORTCODE_PARAMS, shortcodeParams, shortcodeParamSpans, shortcodes,
} from '../lib/content.mjs';
import { decodeHtmlEntities, hasFileBackedCssImage, htmlAttribute, openTagRe } from '../lib/html.mjs';
import { bookProfileOf, reviewChapterOf, subjectOf } from '../lib/books.mjs';
import { gradedBlock, gradedGroupStarts } from './graded-block.mjs';
import { graderOptionsFor } from '../lib/grader-options.mjs';
import { duplicatesOf, practiceItems, sameItem, isKnowledgeCheckPage } from '../lib/practice-index.mjs';
// The figure/table binding the answer ledger builds identity from: a stem
// that names "the graph above" must have a graph above it.
import { dependencyOf, figureLikeBlocks, referencesContext, namedPictureUnbound } from '../lib/exercise-context.mjs';
// The one objectives-callout parser, shared with the structure validator and
// the source audit so the three tools never diagnose the callout differently.
import { parseObjectivesCallout } from '../lib/openstax-source.mjs';
// The real textin grading normalizer, so the word-count/retype-hazard/
// duplicate-accept-member rules below reason about a textin answer exactly
// the way check-text.mjs will grade it.
import { checkText, closedForm, foldedForms, isOlderName, isPrefixName, normalizeText, numeralProblem, pluralFolds } from '../../assets/js/lib/text/check-text.mjs';
// A textin whose answer is a chemical formula or equation is validated by the
// grader that reads it, not by the word rules.
import { chemKeyProblem } from '../../assets/js/lib/text/check-chem.mjs';
import { equationMemberPrinted, keyComparable, printsKey, withoutFormClosing } from './lints-leaks.mjs';
// The sentence an item asks in, read by the year exemption of digit grouping.
import { closingOf } from './chemistry-display-sign.mjs';
import { systematicName } from '../../assets/js/lib/text/older-names.mjs';
import { isOrganicName } from '../../assets/js/lib/text/organic-names.mjs';
// `*cis-*isomer`, `**y-**axis`: an opening run of one or two asterisks (not
// after a word character or another asterisk), letters, a hyphen, the same
// run, and a word character — the closing run cannot close (lintHugo).
export const EMPHASIS_CLOSED_AFTER_HYPHEN = /(?<![*\w\\])(\*{1,2})([A-Za-z]+)-\1(?![*])(?=\w)/g;
// Coverage measure for selfcheck rubric checkpoints — the same token-set
// coverage verify-source-keys holds model answers to.
import { phraseCoverage } from '../lib/openstax-source.mjs';
// Chemistry holds a checkpoint to the stricter reading: a run of the model
// answer's words, read through its TeX and markup.
import { clauseMathProblem, cutAtSum, isWordRun } from '../lib/rubric-run.mjs';

/**
 * A checkpoint and its model answer as the coverage measure reads them: a
 * superscript digit glyph and a Greek letter each stand as their own token,
 * so the checkpoint "sin²θ" reads as "sin² θ" and the model answer's
 * `\sin^2\theta`, and "dθ" as "d θ" and `d\theta` — the author need not
 * space notation apart to pass (Calculus Volume 1 Chapter 5, December 20,
 * 2026). Applied to both sides alike.
 */
export function rubricCoverageText(text) {
  return String(text ?? '')
    .replace(/[\u00B2\u00B3\u00B9\u2070\u2074-\u2079]/g, (glyph) => ` ${glyph} `)
    .replace(/[\u0391-\u03A9\u03B1-\u03C9]/g, (letter) => ` ${letter} `);
}
import { OUTCOME_LEGEND, withoutOutcomeLegend } from '../verify/verify-replay.mjs';
import { pageExercises, SOLVED_KINDS } from '../verify/answer-ledger.mjs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

/** Why a component refuses the params it does not read — the sentence the author needs. */
const UNKNOWN_PARAM_WHY = {
  multiplechoice: 'the chosen option is the answer, and the key is `answer` (text) or `answerIndex` (graph)',
  textin: 'it grades words (or, with answerForm="formula" or "equation", a chemical formula or equation), not values; use fillin for a math answer, and the keyed text is its own display',
  selfcheck: 'a self-check has no key; its model answer is the inner content',
  sortbins: 'the key is the config\'s bin indexes in the inner JSON',
  graphplot: 'the answer and grid are the inner JSON config',
  apfigure: 'the figure is its spec JSON; only `kind` rides on the tag',
  mediafigure: 'the caption is the inner content',
  followup: 'it only wraps the items that appear after the item before it is answered',
};
const MEDIA_MANIFEST_DIR = path.join(REPO_ROOT, 'data/media');

/**
 * Per-book rule profiles, keyed "shelf/book" (`bookKeyOf`). A book absent
 * from the table gets `default`, key by key.
 *
 * `practice` — the section-final `## Practice` floors. Different content
 * earns different floors, and a book's raised floor lands as an error only
 * once its corpus is clean (AGENTS.md: retrofit first, then the rule).
 * Biology's landed with the practice retrofit (August 2026): every section
 * carries rubric'd selfchecks, summary-derived items, and — where a source
 * table supports one — a sortbins, so the corpus was clean before the
 * number moved.
 *
 * `practice.distinctItems` — every item on a page of the book is distinct
 * under the practice-index signature (tools/lib/practice-index.mjs): no two
 * share a normalized stem (two multiple choices may, with different option
 * sets), and no two clozes reconstruct to one sentence with the blank moved.
 * Biology opted in on September 4, 2026, when the rule found four pairs of
 * retrofit summary items built on one summary sentence (22.3, 24.5 twice,
 * 34.2) and they were rewritten from other anchors. The math books do not:
 * the signature reads words and drops signs and operators, so `2 + 4` and
 * `-2 + (-4)` are one stem to it — a math stem's operators ARE its content.
 *
 * `knowledgeCheck` — the per-section quota on a cumulative Knowledge Check.
 * `null` means no quota: the math Knowledge Checks sample each chapter's
 * Review Exercises and Practice Test, so their per-section counts follow the
 * source pool. Biology's are author-written from the module text at a FIXED
 * count per section — every section of the range is tested with the same
 * weight, and a miss points at exactly one section — so the count is exact,
 * not a floor. `autoGraded` mirrors the Practice rule: a section represented
 * only by selfchecks is not tested. A quota book grades words, so it refuses
 * `fillin` and `graphplot` on its Knowledge Checks too — unless its profile
 * says `fillins: true`. `perSection` is a number (exactly that many) or
 * `{ min, max }`: Chemistry 2e's sections differ too much for one count — a
 * section of one worked calculation, a section of twelve — so its checks
 * carry two or three items per section (Derek, November 10, 2026), at least
 * one of them auto-graded, and its keyed answers are numbers, so `fillin`
 * is allowed there.
 *
 * Exported so the documentation gate can derive the numbers the playbooks
 * state; `options.bookRules` lets a test (or a future book's retrofit run)
 * exercise a profile before it is published here.
 */
export const BOOK_RULES = Object.freeze({
  default: {
    practice: { perObjective: 2, perSection: 5 },
    knowledgeCheck: null,
  },
  'life-health-sciences/biology': {
    practice: { perObjective: 3, perSection: 8, distinctItems: true },
    knowledgeCheck: { perSection: 3, autoGraded: 1 },
  },
  // Same shape of book as Biology 2e (prose, vocabulary-heavy, keyed
  // end-of-section sets), so the same floor; see docs/subjects/microbiology.md.
  'life-health-sciences/microbiology': {
    practice: { perObjective: 3, perSection: 8, distinctItems: true },
    knowledgeCheck: { perSection: 3, autoGraded: 1 },
  },
  // Anatomy and Physiology 2e: keyed end-of-section sets and a per-module
  // glossary like Biology 2e, so the same floor; see
  // docs/subjects/anatomy-physiology.md.
  'life-health-sciences/anatomy-physiology': {
    practice: { perObjective: 3, perSection: 8, distinctItems: true },
    knowledgeCheck: { perSection: 3, autoGraded: 1 },
  },
  // Chemistry 2e: the practice floor is the default (the pilot, chapter 1,
  // met it on every page); the Knowledge Check quota is a range, and its
  // items may be numeric fill-ins. See docs/subjects/chemistry.md.
  'physical-sciences/chemistry': {
    knowledgeCheck: { perSection: { min: 2, max: 3 }, autoGraded: 1, fillins: true },
  },
  // University Physics Volume 1: the practice floor is the `default` profile's,
  // which the pilot (Sections 2.1 and 2.2, December 23, 2026) met with the
  // keyed items and seven fillers (docs/subjects/physics.md, "The practice
  // floor and fillers"). The Knowledge Check quota is the book's own, decided
  // December 26, 2026 (Derek): two or three items per section, one of them
  // auto-graded, fill-ins allowed (docs/subjects/physics.md, "Knowledge
  // Checks").
  'physical-sciences/physics-1': {
    knowledgeCheck: { perSection: { min: 2, max: 3 }, autoGraded: 1, fillins: true },
  },
});

/** A Knowledge Check quota's bounds: a number is exact, `{ min, max }` a range. */
export function quotaBounds(perSection) {
  return typeof perSection === 'number' ? { min: perSection, max: perSection } : { min: perSection.min, max: perSection.max };
}

/** The profile for one book, with an override merged key by key over the table. */
export function bookRulesFor(bookKey, overrides) {
  const base = BOOK_RULES[bookKey] ?? {};
  const over = overrides?.[bookKey] ?? {};
  return {
    practice: over.practice ?? base.practice ?? BOOK_RULES.default.practice,
    knowledgeCheck: over.knowledgeCheck ?? base.knowledgeCheck ?? BOOK_RULES.default.knowledgeCheck,
  };
}

/** Get a manifest by book name from either a Map or a plain object. */
function manifestEntry(manifests, book) {
  if (!manifests) return undefined;
  return manifests instanceof Map ? manifests.get(book) : manifests[book];
}

/** Does `needle` (already normalized) occur as a whole-word run in `haystack` (already normalized)? */
function containsWholeWordRun(haystack, needle) {
  if (!needle) return false;
  const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(^|\\s)${escaped}(?=$|\\s)`).test(haystack);
}

const UNESCAPED_DOLLAR_RE = /(^|[^\\])\$/;

/**
 * Does the question tell the learner what order to enter a comma-separated
 * answer in? Matches explicit order words ("least to greatest", "first…then",
 * "increasing", "row 1") and the naming pattern "Enter/Find the X and Y …
 * comma" — an instruction sentence that fixes the order by naming the
 * quantities. A false positive here only silences the lint; a bare list whose
 * question gives NO order is the hazard, because the default grading is
 * positional and a learner who enters the members in another order is marked
 * wrong.
 */
const ORDER_CUE_RE = /least to greatest|greatest to least|smallest|smaller|largest|larger|increasing|decreasing|ascending|descending|order|first\b|then\b|respectively|followed by|\brow\b|\b(?:enter|find|give|list)\b[^.?!]*?\band\b[^.?!]*?comma/i;

const lineOf = (src, index) => src.slice(0, index).split('\n').length;

/**
 * Blank every `\macro{…}` match and its balanced brace group, preserving the
 * source offsets every diagnostic in this file reports against.
 */
function blankBalancedMacro(source, macroRe, blank) {
  let out = source;
  const re = new RegExp(macroRe.source, macroRe.flags.includes('g') ? macroRe.flags : `${macroRe.flags}g`);
  let m;
  while ((m = re.exec(out)) !== null) {
    let depth = 1;
    let end = m.index + m[0].length;
    while (end < out.length && depth > 0) {
      if (out[end] === '{') depth += 1;
      else if (out[end] === '}') depth -= 1;
      end += 1;
    }
    out = out.slice(0, m.index) + blank(out.slice(m.index, end)) + out.slice(end);
    re.lastIndex = end;
  }
  return out;
}

/**
 * Every offset in `source` where a backslash actually STARTS a control
 * sequence. Backslashes pair up — `\\` is one token, the row separator — so
 * within a run of n backslashes only the last one begins a macro, and only
 * when n is odd. `\begin` opens an environment, `\\begin` does not, and
 * `\\\begin` (a stray backslash before a real one) does again.
 */
function controlSequenceStarts(source) {
  const starts = new Set();
  for (let i = 0; i < source.length; i += 1) {
    if (source[i] !== '\\') continue;
    let run = 1;
    while (source[i + run] === '\\') run += 1;
    if (run % 2 === 1) starts.add(i + run - 1);
    i += run - 1;
  }
  return starts;
}

/**
 * Blank every `\begin{…}…\end{…}` run — nesting included — preserving the
 * source offsets, so a caller can read what a math span says OUTSIDE its
 * environments. `\\` is the row separator inside one and an escaping bug
 * outside one, and a single span can hold both.
 */
// `\sqrt` (or `\sqrt[n]`) followed by two or more digits without braces.
const UNBRACED_MULTI_DIGIT_RADICAND = /\\sqrt(?![a-zA-Z])\s*(?:\[[^\]]*\]\s*)?\d{2,}/;

function blankMathEnvironments(source, blank) {
  let out = source;
  let depth = 0;
  let start = -1;
  const openers = controlSequenceStarts(source);
  for (const m of source.matchAll(/\\(begin|end)\{[^{}]*\}/g)) {
    // `\\begin{cases}` is NOT an environment: the `\\` is a row break and
    // "begin{cases}" is literal text — precisely the heredoc-mangled defect
    // the caller exists to catch. The regex happily matches on the SECOND
    // backslash of the pair, so without this test the run was blanked from
    // there to `\end{cases}`, leaving one lone backslash that the caller's
    // `\\` search cannot see. The rule reported that span clean.
    if (!openers.has(m.index)) continue;
    if (m[1] === 'begin') {
      if (depth === 0) start = m.index;
      depth += 1;
    } else if (depth > 0) {
      depth -= 1;
      if (depth === 0) {
        const end = m.index + m[0].length;
        out = out.slice(0, start) + blank(out.slice(start, end)) + out.slice(end);
      }
    }
  }
  // An unclosed `\begin{…}` is a different defect — KaTeX throws on it, so the
  // verifier's render pass already reports it. Blank to the end of the span
  // rather than report every row separator inside the unterminated run.
  if (depth > 0) out = out.slice(0, start) + blank(out.slice(start));
  // `\substack{a \\ b}` stacks rows under a limit or an arrow, and its `\\` is
  // a row separator KaTeX renders: the group, to its own closing brace, is
  // blanked like an environment. `\\substack` (a doubled backslash on the
  // macro) is a row break and literal text, as with `\\begin` above.
  for (const m of source.matchAll(/\\substack\s*\{/g)) {
    if (!openers.has(m.index)) continue;
    let braces = 1;
    let at = m.index + m[0].length;
    for (; at < source.length && braces; at += 1) {
      if (source[at] === '\\') { at += 1; continue; }
      braces += source[at] === '{' ? 1 : source[at] === '}' ? -1 : 0;
    }
    out = out.slice(0, m.index) + blank(out.slice(m.index, at)) + out.slice(at);
  }
  return out;
}

/**
 * Does the prompt ask the learner to RE-EXPRESS a value the question prints —
 * to restate it in another form without changing what it is worth? That shape
 * is the whole hazard: simplifying a fraction, converting a percent to a
 * decimal, or writing a prime factorization all have answers that are
 * value-equal to the printed subject *by construction*, so no choice of
 * numbers can stop a learner from passing by retyping the prompt. Only the
 * response mode can (see answerForm).
 *
 * Prompts outside this shape are excluded even when the answer does collide
 * with a printed value, because there the collision is incidental and the
 * exercise is sound: the mode of a data set is necessarily one of the numbers
 * printed in it, the answer to "One angle of a right triangle measures 45
 * degrees" is legitimately 45, and "Divide: $\tfrac{91{,}881}{9}$" prints a
 * division, not a value. A learner facing those cannot know which printed
 * number to copy — the same reasoning that already exempts "Add: $3+5$".
 */
const REEXPRESSION_RE = new RegExp([
  String.raw`\bsimplify\b`,
  String.raw`\bconvert\b`,
  String.raw`\brewrite\b`,
  String.raw`\breduce\b`,
  String.raw`\bexpress\b`,
  String.raw`\bwrite\b[^.?!]*?\bas\b`,
  String.raw`\bprime factorization\b`,
  String.raw`\bequivalent\b`,
  String.raw`\bin (?:simplest|lowest) (?:form|terms)\b`,
  String.raw`\bscientific notation\b`,
  String.raw`\bratio of two integers\b`,
  String.raw`\b(?:improper fraction|mixed number)\b`,
  String.raw`\bas a (?:decimal|fraction|percent)\b`,
  String.raw`\bdenominator of\b`,
].join('|'), 'i');

/**
 * A conversion of one quantity's value into ANOTHER quantity's — Chemistry
 * 2e 13.2: "Convert the value of K_c to a value of K_P …" — is no
 * re-expression of the printed value: K_P is K_c(RT)^Δn, and where Δn = 0
 * ("H₂(g) + I₂(g) ⇌ 2HI(g), K_c = 50.2", answered K_P = 50.2) the printed
 * value IS the answer, which a learner reaches by knowing that, as "Add: 5a +
 * 7b" is answered by itself.
 */
const ANOTHER_QUANTITY_RE = /\bconvert\s+the\s+values?\s+of\s+[^.?!]{1,40}?\s+to\s+(?:an?\s+)?values?\s+of\b/i;

/**
 * Does the prompt IMPERATIVELY ask the learner to factor? Factoring is the
 * re-expression hazard over an algebraic subject: "Factor: $x^2+6x+8$" prints
 * a polynomial that *is* its own factorization by value, so no choice of
 * coefficients stops a learner from passing by retyping the prompt.
 *
 * The word alone is far too broad — a third of the questions containing
 * "factor" use it as a noun ("Find the greatest common factor of $12$ and
 * $18$", "List all the factors of 96", "A factor of $-1$ appears from opposite
 * binomials"). What separates the instruction from the noun is that the
 * instruction OPENS with the verb, so the match is anchored to the start of the
 * question or of a sentence within it. Singular only: every noun use in the
 * corpus that could begin a sentence is plural.
 */
const FACTORING_PROMPT_RE = /(?:^|[.?!]\s+)\s*factor\b/i;

/**
 * Does the prompt ask the learner to EVALUATE printed arithmetic? "Add: $3+5$"
 * prints an expression worth exactly its own answer, so retyping it grades
 * correct — the same hazard as the numeral re-expressions above, reached by a
 * different verb.
 *
 * Anchored to the start of the question or of a sentence within it, for the
 * same reason as factoring: "Divide" opening an instruction is an ask, while
 * "divide" inside prose ("…then divide both sides") is not. `evaluate` is
 * included because "Evaluate $9+5^3$" is the same shape; an "Evaluate $3ab^2$
 * when $a=…$" prompt prints no bare-arithmetic span and so contributes no
 * candidate.
 */
const ARITHMETIC_PROMPT_RE = /(?:^|[.?!]\s+)\s*(?:add|subtract|multiply|divide|simplify|evaluate|find the (?:sum|difference|product|quotient|value))\b/i;

/**
 * Does the prompt ask for the VALUE of printed trigonometry? "Find the exact
 * value of $\cos\left(\tfrac{\pi}{4}\right)$" keys $\tfrac{\sqrt2}{2}$, which
 * is what the printed subject evaluates to — the arithmetic hazard again,
 * over a function the numeric extractor deliberately skips.
 *
 * "find the exact value" is why this needs its own verb at all:
 * ARITHMETIC_PROMPT_RE matches "find the value" but not the adjective between,
 * and widening that regex would pull `\pi`-carrying spans into a numeric path
 * written to exclude them. The verb has to reach the trig function in the same
 * sentence, so a later mention ("Find the period. Then sketch $y=\sin x$.")
 * does not conscript the span.
 */
const TRIG_VALUE_PROMPT_RE = new RegExp(
  String.raw`(?:^|[.?!]\s+)\s*(?:evaluate|compute|find|determine|give|state|what)\b[^.?!]*`
  + String.raw`\\(?:arc)?(?:sin|cos|tan|csc|sec|cot)\b`,
  'i',
);

/**
 * Does the prompt ask for an angle converted between degrees and radians?
 * The engine reads `^\circ` as an exact conversion, so the two spellings of
 * one angle are the same value to it and the printed subject grades correct.
 * The `degrees`/`radians` tokens grade the written unit the value cannot see.
 */
const ANGLE_CONVERSION_PROMPT_RE = /\b(?:convert|express|rewrite|write|give|state|find)\b[^.?!]*\b(?:in|to|into|as)\s+(?:degrees?|radians?)\b/i;

/**
 * Does the prompt ask the learner to carry out an ALGEBRAIC multiplication or
 * division? "Multiply: $(w+5)(w+7)$" prints a product worth exactly its own
 * expansion — the arithmetic hazard again, one rung up.
 *
 * Separate from ARITHMETIC_PROMPT_RE because the subjects differ: this path
 * feeds the printed *polynomial* spans, and the tokens that answer it
 * (`expanded`, `single-term`, `single-fraction`) are shape tests over algebra
 * rather than over numerals.
 */
const ALGEBRAIC_PRODUCT_PROMPT_RE = /(?:^|[.?!]\s+)\s*(?:multiply|divide|find the (?:product|quotient))\b/i;

/**
 * Does the prompt ask the learner to SIMPLIFY or COMBINE an algebraic
 * expression? "Simplify: $3x^2+7x+9+7x^2+9x+8$" prints a sum worth exactly its
 * own combined form. Answered by `no-like-terms`, `polynomial` and
 * `single-fraction`.
 */
const ALGEBRAIC_SIMPLIFY_PROMPT_RE = /(?:^|[.?!]\s+)\s*(?:simplify|add|subtract|combine|perform the indicated operation|find the (?:sum|difference))\b/i;

/**
 * Does the prompt ask for a STANDARD (or vertex) form of a printed equation?
 * "Write $y=-x^2+2x-4$ in standard form" answers $y=-(x-1)^2-3$, and
 * completing the square changes the shape, not the value — the §6 "standard
 * form" class, answered by `vertex-form`, `conic-standard-form` and
 * `circle-standard-form`. The $f(x)=a(x-h)^2+k$ alternation matches the
 * quadratic-functions sections, which spell the same ask as its template.
 *
 * Deliberately loose about surrounding words ("in standard form", "use
 * properties of standard form", "enter the function in vertex form"): the
 * candidates are gated to printed EQUATION spans below, so a prompt that
 * merely mentions the words but prints no equation contributes nothing.
 */
const STANDARD_FORM_PROMPT_RE = /\b(?:standard|vertex) form\b|\bin (?:the )?\$f\(x\)=a\(x-h\)\^2\+k\$ form\b/i;

/**
 * Does the prompt ask to CONVERT a printed logarithmic equation? "Convert the
 * equation from logarithmic to exponential form: $3=\log_7 343$" answers
 * $343=7^3$ — two true statements the grader accepts as equal, so retyping
 * the printed equation passes. Answered by `exponential-form`.
 */
const EXPONENTIAL_FORM_PROMPT_RE = /\b(?:to|in) exponential form\b/i;

/**
 * Does the prompt ask to EXPAND a printed logarithm? "Use properties of
 * logarithms to write $\log_5 25ab$ as a sum of logarithms" answers
 * $2+\log_5 a+\log_5 b$, value-equal to the printed subject by construction.
 * Answered by `expanded-logarithms`.
 */
const LOG_EXPANSION_PROMPT_RE = /\bas a sum\b[^.?!]*\blogarithms\b/i;

/** The forms a "Enter the ratio" ask takes (`NAMED_FORM_ASKS`). */
const RATIO_TOKENS = ['fraction', 'improper-fraction', 'fraction-or-mixed-number', 'reduced-fraction'];

/**
 * Prompts that ask for a NAMED form, paired with the answerForm token(s) that
 * grade it. These prompts usually print nothing to retype — the two-points
 * point-slope ask prints only coordinates — so the passable-by-retyping check
 * above never sees them; the hazard is the learner's own correct VALUE in a
 * shape the ask exists to rule out (distributed, scaled, or a different named
 * form entirely), which value grading accepts. The ask names the form, so the
 * exercise must grade it.
 *
 * Each ask requires ANY of its tokens, because one phrase can name different
 * shapes: "exponential form" is the log conversion (`exponential-form`), the
 * repeated multiplication $x\cdot x\cdot x$ (`single-power`), and the prime
 * factorization $2^4\cdot 5$ (`prime-product`).
 *
 * The ask patterns demand a producing verb (write/rewrite/enter/…) or an
 * "equation … in <name> form" clause in the same sentence, so a prompt that
 * merely mentions the form ("What is the slope of the line given in
 * slope-intercept form $y=3x+4$?") is not conscripted into grading a shape
 * its answer does not have.
 */
export const NAMED_FORM_ASKS = [
  {
    // "Translate into an algebraic equation: The sum of 7 and 6 gives 13":
    // every true equation (`13=13`, the solved `y=12`) grades equal in value,
    // so only the writing can be graded. "Translate and solve" asks for the
    // value and is not this ask.
    ask: /\btranslate\b(?![^:]*\bsolve\b)[^:.?!]*\b(?:equation|proportion)\b/i,
    name: 'the translated equation as written',
    tokens: ['translation'],
  },
  {
    ask: /\b(?:write|rewrite|express|enter|give|convert)\b[^.?!]*\bpoint-slope form\b|\bequation\b[^.?!]*\b(?:in|to) (?:the )?point-slope form\b/i,
    name: 'point-slope form',
    tokens: ['point-slope-form'],
  },
  {
    ask: /\b(?:write|rewrite|express|enter|give|convert)\b[^.?!]*\bslope-intercept form\b|\bequation\b[^.?!]*\b(?:in|to) (?:the )?slope-intercept form\b/i,
    name: 'slope-intercept form',
    tokens: ['slope-intercept-form'],
  },
  {
    ask: /\b(?:convert|write|rewrite|express|enter|give)\b[^.?!]*\b(?:(?:to|in) decimal form|as a decimal)\b/i,
    name: 'decimal form',
    tokens: ['decimal'],
  },
  {
    ask: /\b(?:write|rewrite|express|enter|give|convert)\b[^.?!]*\brational exponents?\b/i,
    name: 'a rational exponent',
    tokens: ['rational-exponent'],
  },
  {
    // The mirror conversion: "Write as a radical expression: $t^{1/2}$" is
    // passable by retyping the printed exponent form without this.
    ask: /\b(?:write|rewrite|express|enter|give|convert)\b[^.?!]*\bas a radical\b/i,
    name: 'a radical expression',
    tokens: ['radical'],
  },
  {
    // "as a fraction, fully simplified" / "as a fully simplified fraction":
    // value grading accepts the decimal AND the unreduced fraction, so the
    // annotation needs BOTH fraction and lowest-terms; the fully-simplified
    // rule below requires the lowest-terms half.
    ask: /\b(?:write|rewrite|express|enter|give|convert)\b[^.?!]*(?:\b(?:fully )?simplified fraction\b|\bfraction,? fully simplified\b)/i,
    name: 'a fully simplified fraction',
    tokens: ['fraction'],
  },
  {
    // Two shapes: "…as an improper fraction" and "Name the improper
    // fraction modeled by…". The naming verb list deliberately excludes
    // "convert": "Convert the improper fraction to a mixed number" asks for
    // the OPPOSITE shape and is owned by the mixed-number ask above.
    ask: /\b(?:write|rewrite|express|enter|give|convert|answer)\b[^.?!]*\bas an improper fraction\b|\b(?:name|give)\b[^.?!]*\bthe improper fraction\b/i,
    name: 'an improper fraction',
    tokens: ['improper-fraction'],
  },
  {
    // Generic "as a fraction" (any fraction-shaped token satisfies it —
    // "as a fraction or mixed number" declares fraction-or-mixed-number).
    // "as a fraction of" is prose ("expressed as a fraction of the total"),
    // not a shape ask.
    ask: /\b(?:write|rewrite|express|enter|give|convert)\b[^.?!]*\bas a fraction\b(?!\s+of\b)/i,
    name: 'a fraction',
    tokens: ['fraction', 'improper-fraction', 'fraction-or-mixed-number', 'reduced-fraction', 'single-fraction'],
  },
  {
    // "Write … as a whole number using digits": the words-to-numeral
    // exercise is value-passable with arithmetic ("205000+617") or
    // scientific notation without a numeral-shape token.
    ask: /\b(?:write|enter|give)\b[^.?!]*\busing digits\b/i,
    name: 'a plain numeral (digits)',
    tokens: ['decimal'],
  },
  {
    // Scoped to the explicit INCLUSIVE sign clause ("Enter the percent,
    // including the % sign"). Prompts that ask for the percent AS A NUMBER
    // ("enter 40 for 40%", "Enter just the number, without the percent
    // sign") are a units convention, not a shape requirement — a broader
    // verb+percent+sign pattern conscripted the "without" phrasing too and
    // forced a % sign onto a number-only answer.
    ask: /\bincluding the (?:\$?\\%\$?|%|percent) sign\b/i,
    name: 'percent notation (with the % sign)',
    tokens: ['percent'],
  },
  {
    ask: /\b(?:leave|write|give|enter)\b[^.?!]*\bin factored form\b/i,
    name: 'factored form',
    tokens: ['factored', 'factored-completely'],
  },
  {
    ask: /\bas a mixed number\b/i,
    name: 'a mixed number',
    tokens: ['mixed-number', 'fraction-or-mixed-number'],
  },
  {
    ask: /\b(?:in|to) exponential form\b/i,
    name: 'exponential form',
    tokens: ['exponential-form', 'single-power', 'prime-product'],
  },
  {
    // "Convert to logarithmic form: $3^2=9$" keyed `\log_3 9=2`: both sides
    // are the number 2, so `2=2` and `\log_2 4=2` match it in value. "in
    // exact logarithmic form" is the `exact-log` ask, not this one.
    ask: /\b(?:in|to) logarithmic form\b/i,
    name: 'logarithmic form',
    tokens: ['logarithmic-form'],
  },
  {
    // "Enter the exact answer" / "Give the exact answer" / "Enter the exact
    // form": the exercise pairs its key with a decimal approximation, so
    // value grading alone accepts the approximation the ask exists to rule
    // out. "Find the exact value" is deliberately NOT matched: that is an
    // evaluation ask ("Find the exact value of $\log_6 36$" keys the
    // rational 2), not a shape requirement. A fraction-family token
    // satisfies the ask too — "Give the exact answer as a fraction" keys a
    // rational, and the fraction shape is what separates it from 1.5.
    ask: /\b(?:enter|give|write|leave|find)\b[^.?!]*\bexact (?:answer|form)\b/i,
    name: 'the exact (non-approximate) form',
    // `exact` last: it is the weakest of these (an absence test, no shape),
    // and it is what a CONTAINER answer takes — an ordered pair or a list of
    // points has no single shape for the others to describe.
    // `decimal-or-fraction` serves an exact answer that IS a terminating
    // decimal ("Use geometry to find the exact answer", keyed 2.5, Calculus
    // Volume 1 Section 2.1): one number written plainly, nothing unworked.
    tokens: ['exact-log', 'exact-radical', 'simplified-radical', 'radical', 'fraction',
      'mixed-number', 'improper-fraction', 'fraction-or-mixed-number', 'decimal-or-fraction', 'exact'],
  },
  {
    // "Write the sum using summation notation": the printed expanded sum is
    // value-equal to the sigma form by construction.
    ask: /\b(?:write|rewrite|express)\b[^.?!]*\bsummation notation\b/i,
    name: 'summation notation',
    tokens: ['summation'],
  },
  {
    // "Condense … to one logarithm" / "to a single logarithm": the printed
    // multi-log expression is value-equal to the condensed form.
    ask: /\bcondense\b[^.?!]*\blogarithm\b/i,
    name: 'a single condensed logarithm',
    tokens: ['single-logarithm'],
  },
  {
    // "Write the percent as a ratio" / "Enter the ratio" / "Write this as a
    // ratio": the printed percent is value-equal to the ratio. Deliberately
    // NOT a generic "as a ratio" match: "Write as a ratio and then as a
    // percent … Enter the percent" names the ratio only as a worked step,
    // and its %-shaped key is owned by the percent rules.
    ask: /\bthe percent as a ratio\b|\benter the ratio\b|\bwrite this as a ratio\b/i,
    name: 'a ratio (fraction)',
    tokens: RATIO_TOKENS,
  },
];

/**
 * An answer that is one written numeral fraction or mixed number — the
 * subjects of the "in simplified/simplest form" ask below. Digits only: a
 * variable fraction's simplified form is `reduced-fraction` territory with
 * its own verb, and conscripting it here would force a token whose numeral
 * gcd test cannot read it. Each operand may be braced or a bare single digit
 * — TeX reads `\frac68` as 6/8, and the grader's asFraction() does too.
 */
const NUMERAL_FRACTION_ANSWER_RE = /^\s*-?\s*(?:\d+\s*)?\\[tdc]?frac\s*(?:\{\s*-?\d+\s*\}|\d)\s*(?:\{\s*-?\d+\s*\}|\d)\s*$/;

/**
 * A categorical response encoded as a number: "Answer 1 for yes or 0 for no",
 * "Enter 1 if rational, 0 if irrational", "Enter the quadrant number as a
 * digit". The learner is choosing among named alternatives, so a free-response
 * math field is the wrong component — it grades a code rather than the choice,
 * accepts a coin-flip guess, and forces the reader to hold a legend in mind.
 * `multiplechoice` states the alternatives as the options they already are.
 *
 * Two code clauses are required, each mapping a SINGLE-DIGIT code to a WORD,
 * because one clause naming a number is a units convention rather than a
 * legend: "Give the percent as a number (e.g. enter 40 for 40%)" tells the
 * learner what to type, and the answer is still theirs to compute. Escaped
 * money is excluded outright — "\$525 for airfare, \$780 for food" is a word
 * problem's price list, not a pair of answer codes.
 */
const CODE_CLAUSE_RE = /(?<!\\\$)\$?(?<!\d)[0-4]\$?\s+(?:for|if)\s+(?!\d)[A-Za-z]/gi;
const codesACategoricalAnswer = (question) => (
  /\bquadrant number\b/i.test(question)
  || (question.match(CODE_CLAUSE_RE) || []).length >= 2
);

const NUMBER_TOKEN = String.raw`\d+(?:(?:,|\{,\})\d{3})*(?:\.\d+)?`;
const FRACTION_TOKEN = String.raw`\\[tdc]?frac\s*\{\s*[−-]?\s*${NUMBER_TOKEN}\s*\}\s*\{\s*[−-]?\s*${NUMBER_TOKEN}\s*\}`;
const VALUE_SPAN_RE = new RegExp(
  String.raw`^\s*[−-]?\s*(?:\\\$)?\s*[−-]?\s*(?:${NUMBER_TOKEN}(?:\s*${FRACTION_TOKEN})?|${FRACTION_TOKEN})\s*(?:\\%)?\s*$`,
);
// A prose number may end a sentence ("of 80.") but must not be the front of a
// longer decimal, the tail of one, or part of a word ("3-digit" still yields 3).
const PROSE_NUMBER_RE = new RegExp(String.raw`(?<![\w.,−-])[−-]?${NUMBER_TOKEN}(?!\.?\d|\w)`, 'g');

/**
 * A fill-in's key restated with every number the grader reads under a value
 * form written out unworked, as `\left(N+1-1\right)` — or null when the key
 * holds no such number. The numbers are the ones checkAnswer's value forms
 * reach: a whole list member (after an optional `x=` label), each side of an
 * inequality that is a number, each interval endpoint, each pair or triple
 * coordinate. A coefficient or exponent inside an expression is not one.
 *
 * A relation whose every side is a number, absolute-value bars allowed, is a
 * comparison ask ("$0.42$ __ $0.4$"): the learner retypes both printed
 * numbers by design and the relation is the answer, so it is left alone. An
 * estimate chain is not one — `6<\sqrt{38}<7` has a side that is not a
 * number, and its bounds are still restated.
 *
 * Where no value form can be declared, nothing is restated, so the rule never
 * demands a form the key itself would fail. A value form is checked on every
 * list member and every coordinate, so a list or tuple that mixes numbers with
 * expressions (`15x^2, 6x, 2`; the general solution `(z-3,3,z)`) can declare
 * none, and the grader applies no form inside set braces (`\{-2,3,7,12\}`
 * fails `decimal` itself), so a roster set is out of reach too.
 */
const ORDER_RELATION_SPLIT_RE = /(\\(?:leq?|geq?|lt|gt)(?![a-zA-Z])|[<>])/;
const DELIMITED_MEMBER_RE = /^(\s*(?:\\left\s*)?[([])([\s\S]*?)((?:\\right\s*)?[)\]]\s*)$/;
const hasVariableLetter = (text) => /[a-zA-Z]/.test(text.replace(/\\[a-zA-Z]+/g, ''));
export function unworkedKey(answer) {
  if (/^\s*(?:\\left\s*)?\\\{/.test(answer)) return null;
  let changed = false;
  const unwork = (text) => {
    if (!VALUE_SPAN_RE.test(text)) return text;
    changed = true;
    return `\\left(${text.trim()}+1-1\\right)`;
  };
  const restate = (member) => {
    const labelled = member.match(/^(\s*[a-zA-Z]\s*=\s*)([\s\S]+)$/);
    if (labelled) return VALUE_SPAN_RE.test(labelled[2]) ? labelled[1] + unwork(labelled[2]) : null;
    if (VALUE_SPAN_RE.test(member)) return unwork(member);
    const sides = member.split(ORDER_RELATION_SPLIT_RE);
    if (sides.length > 1) {
      const isComparison = sides.every((side, i) => i % 2
        || VALUE_SPAN_RE.test(side.replace(/\\left|\\right|\\[lr]vert|\|/g, '')));
      return isComparison ? member : sides.map((side, i) => (i % 2 ? side : unwork(side))).join('');
    }
    const parts = member.split(/(\\cup(?![a-zA-Z]))/);
    const restated = parts.map((part, i) => {
      if (i % 2) return part;
      const delimited = part.match(DELIMITED_MEMBER_RE);
      const inner = delimited ? splitTopLevelCommas(delimited[2]) : [];
      if (inner.length < 2) return null;
      return inner.some(hasVariableLetter) ? part : delimited[1] + inner.map(unwork).join(',') + delimited[3];
    });
    return restated.includes(null) ? null : restated.join('');
  };
  const members = splitTopLevelCommas(answer).map(restate);
  // One expression member puts the whole key out of reach: it fails every
  // value form the numbers beside it would need.
  return changed && !members.includes(null) ? members.join(',') : null;
}

/**
 * Standalone values printed in a fillin question, for the trivial-answer
 * check. Grading is value-based, so a prompt whose target value appears in
 * the question is trivially satisfiable: typing 86 passes "Find the prime
 * factorization of $86$", and retyping the printed fraction passes "Simplify
 * $-\tfrac{40}{88}$". A candidate is a whole $…$ span that is one (possibly
 * signed) number, fraction, mixed number, money amount, or percentage — plus
 * every bare number in the prose ("Find the prime factorization of 80").
 * Compound expressions are deliberately not candidates: "Add: $3+5$" is
 * value-equal to its own answer in every CAS-graded arithmetic prompt, which
 * no prompt rewrite can avoid, so flagging it would only bury the fixable
 * cases.
 */
function printedQuestionValues(question) {
  const values = [];
  let prose = question;
  for (const span of mathSpans(question, { allowNewlines: true })) {
    if (VALUE_SPAN_RE.test(span.tex)) values.push(span.tex.replace(/\\\$/g, '').trim());
    // Blank the span in place so the prose scan below cannot read a digit out
    // of math it has already accounted for, and so offsets stay comparable.
    prose = prose.slice(0, span.index) + ' '.repeat(span.length) + prose.slice(span.index + span.length);
  }
  for (const m of prose.matchAll(PROSE_NUMBER_RE)) values.push(m[0]);
  return values;
}

/**
 * The algebraic subjects a question prints — every whole $…$ span that is a
 * bare expression in at least one variable.
 *
 * Kept separate from printedQuestionValues() and reached only through
 * FACTORING_PROMPT_RE. Widening the shared numeric candidate list instead would
 * put every "Simplify: $…$" prompt in scope in the same commit; those need
 * their own form tokens and their own retrofit (math playbook §6), and a rule that
 * fires on a thousand sound-but-untagged exercises cannot land at all.
 *
 * Backslash macros are stripped before the letter test so `\tfrac`, `\cdot` and
 * `\left` do not read as variables. A span carrying a relation, a list comma or
 * `\text` is a statement or an enumeration, not a subject to re-express.
 */
// Does a LaTeX span contain a variable once backslash macros (`\tfrac`,
// `\cdot`, `\left`) are stripped, so command letters do not read as one?
const spanHasVariable = (value) => /[A-Za-z]/.test(value.replace(/\\[a-zA-Z]+/g, ' '));

/**
 * Do two LaTeX strings parse to the SAME expression tree? Structural, not
 * value: the engine's canonical form regroups and reorders, but it does not
 * expand, factor, or otherwise change shape — so redundant grouping parens
 * compare equal while `2(3x+5)^2+1` and `18x^2+60x+51` do not. Anything that
 * fails to parse compares unequal, which leaves the caller's rule firing
 * rather than silently suppressed.
 */
function isSameExpression(a, b) {
  if (!a || !b) return false;
  try {
    const left = ce.parse(preprocess(a));
    const right = ce.parse(preprocess(b));
    return left.isValid && right.isValid && left.isSame(right);
  } catch {
    return false;
  }
}

/**
 * A printed span that STATES something (a relation) or ENUMERATES (a comma) is
 * not a subject to re-express, so every span extractor below skips one.
 *
 * The `\b` is load-bearing, and was missing until August 15, 2026: without it
 * the `le` alternative matches the opening of `\left`, so every
 * `\left(…\right)`-fenced span — the fencing MathLive emits and the corpus
 * writes by default — read as a relation and was silently exempt from every
 * extractor here. `\leq`/`\geq` are listed beside `\le`/`\ge` because the
 * boundary that fixes that would otherwise drop the longer spellings.
 */
const RELATION_MACROS = String.raw`\\(?:lt|gt|le|leq|ge|geq|ne|neq|text|begin|dots|ldots)\b`;
const STATES_OR_ENUMERATES_RE = new RegExp(String.raw`[=<>,]|${RELATION_MACROS}`);
const ENUMERATES_OR_COMPARES_RE = new RegExp(String.raw`[<>,]|${RELATION_MACROS}`);
const NOT_BARE_ARITHMETIC_RE = new RegExp(String.raw`[=<>,]|\\(?:sqrt|pi)\b|${RELATION_MACROS}`);

function printedPolynomialSubjects(question) {
  const subjects = [];
  for (const span of mathSpans(question, { allowNewlines: true })) {
    const inner = span.tex.trim();
    // A sigma's bounds are structure, not a statement: the `=` and any comma
    // inside `\sum_{i=1}^{40}` must not read as a relation or an enumeration,
    // so the header is blanked for the tests below while the whole span stays
    // the subject — "Find the sum: $\sum_{i=1}^{40}(5i-21)$" prints a span
    // worth exactly its own value.
    const scan = inner.replace(/\\sum\s*(?:_\{[^{}]*\})?\s*(?:\^(?:\{[^{}]*\}|\S))?/g, ' ');
    if (STATES_OR_ENUMERATES_RE.test(scan)) continue;
    // A numeral radical is an algebraic subject too: "Simplify:
    // $(4-3\sqrt{3})(5+2\sqrt{3})$" has no variable, but its printed span is
    // worth exactly its own answer the same way a polynomial product is.
    if (!spanHasVariable(scan) && !/\\sqrt/.test(scan)) continue;
    subjects.push(inner);
  }
  return subjects;
}

/**
 * The equations a question prints — every whole $…$ span with exactly one
 * `=`, for a rewrite-this-equation prompt (standard form, exponential form).
 * The mirror of printedPolynomialSubjects(), which deliberately EXCLUDES
 * relation spans; this one exists so the standard-form and conversion verbs
 * can see them, and like every extractor it is reached only through its own
 * prompt gates. No variable requirement: the logarithmic conversion's printed
 * equation ($3=\log_7 343$) has none once macros are stripped.
 *
 * A definition span (`y=RHS`, `f(x)=RHS`) also contributes its bare
 * right-hand side: the learner answers those prompts without the label, and
 * the labelled span itself does not grade as an f(x) equation.
 */
function printedEquationSubjects(question) {
  const subjects = [];
  for (const span of mathSpans(question, { allowNewlines: true })) {
    const inner = span.tex.trim();
    if (ENUMERATES_OR_COMPARES_RE.test(inner)) continue;
    const sides = inner.split('=');
    if (sides.length !== 2) continue;
    subjects.push(inner);
    if (/^\s*[a-zA-Z]\s*(?:\(\s*[a-zA-Z]\s*\))?\s*$/.test(sides[0]) && spanHasVariable(sides[1])) {
      subjects.push(sides[1].trim());
    }
  }
  return subjects;
}

/**
 * The arithmetic a question prints — every whole $…$ span with no variable in
 * it, for an evaluate-this prompt. The mirror of printedPolynomialSubjects()
 * and, like it, gated on its own verb rather than folded into the shared
 * numeric candidate list.
 *
 * Radicals stay out of this numeric path — a printed `\sqrt` is an algebraic
 * subject, and `simplified-radical` answers it through the simplify path below.
 */
function printedArithmeticSubjects(question) {
  const subjects = [];
  for (const span of mathSpans(question, { allowNewlines: true })) {
    const inner = span.tex.trim();
    // `{,}` is digit grouping, not a list separator: `\tfrac{91{,}881}{9}` is
    // one quotient, and reading its comma as an enumeration would silently
    // exempt every grouped number in the corpus from this rule.
    const separators = inner.replace(/\{\s*,\s*\}/g, '');
    if (NOT_BARE_ARITHMETIC_RE.test(separators)) continue;
    if (spanHasVariable(inner)) continue;
    subjects.push(inner);
  }
  return subjects;
}

/** Every spelling of an unevaluated trigonometric application. */
const TRIG_APPLICATION_RE = /\\(?:arc)?(?:sin|cos|tan|csc|sec|cot)\b/;

/**
 * The unevaluated trigonometry a question prints — every whole $…$ span
 * holding a trigonometric application over a constant argument, for an
 * exact-value prompt.
 *
 * printedArithmeticSubjects() cannot serve this class: it skips any span
 * carrying `\pi`, because a printed $\pi$ is not the bare arithmetic that
 * extractor is about. But $\cos\left(\tfrac{\pi}{4}\right)$ is exactly the
 * hazard — the engine evaluates it to $\tfrac{\sqrt2}{2}$, so the printed
 * subject of "find the exact value" IS its own answer and retyping the prompt
 * grades correct.
 *
 * Constant arguments only. A span in a variable ($y=\sin(2x)$, $\sin^2
 * x+\cos^2 x$) can never grade equal to a numeric key, so including it would
 * only spend engine time; and the asks that print one — amplitude, period,
 * verify-this-identity — are sound content this rule must stay off.
 */
function printedTrigSubjects(question) {
  const subjects = [];
  for (const span of mathSpans(question, { allowNewlines: true })) {
    const inner = span.tex.trim();
    if (!TRIG_APPLICATION_RE.test(inner)) continue;
    if (STATES_OR_ENUMERATES_RE.test(inner)) continue;
    if (spanHasVariable(inner)) continue;
    subjects.push(inner);
  }
  return subjects;
}

/**
 * The angle measures a question prints, for a degree/radian conversion ask.
 *
 * `^\circ` is an exact operator to the Compute Engine, not decoration: it
 * grades $225^\circ$ and $\tfrac{5\pi}{4}$ as the same value in both
 * directions. So "Convert $\tfrac{5\pi}{4}$ radians to degrees" is passable
 * by retyping the prompt, and so is its mirror — and neither span reaches
 * printedQuestionValues(), which admits only bare numerals and fractions.
 *
 * An angle is written one of two ways, and both are collected: a numeral
 * wearing the degree symbol, or a constant multiple of $\pi$.
 */
function printedAngleSubjects(question) {
  const subjects = [];
  for (const span of mathSpans(question, { allowNewlines: true })) {
    const inner = span.tex.trim();
    if (STATES_OR_ENUMERATES_RE.test(inner)) continue;
    if (spanHasVariable(inner)) continue;
    if (!/\\circ\b/.test(inner) && !/\\pi\b/.test(inner)) continue;
    subjects.push(inner);
  }
  return subjects;
}

/**
 * Composed subjects: the restatement a prompt invites when the hazard is not
 * any single printed span but a COMBINATION of two of them.
 *
 * Every extractor above answers "is some span printed here also the answer?".
 * That question misses a whole family: "For $f(x)=2x^2-4x+1$ and
 * $g(x)=5x^2+8x+3$, find $(f+g)(x)$" prints neither $7x^2+4x+4$ nor anything
 * value-equal to it, yet `(2x^2-4x+1)+(5x^2+8x+3)` — the prompt restated with
 * the operation written but not performed — grades `correct`. The learner
 * types what the question already told them and never combines a like term.
 *
 * So these build the candidate instead of finding it. Each is gated on its own
 * phrasing for the same reason the span extractors are (math playbook §6: widening
 * a shared extractor puts a thousand sound-but-untagged exercises in scope at
 * once), and each returns at most one candidate — the single restatement the
 * wording actually invites, not every rearrangement of the printed parts.
 *
 * All three require exactly the operands the phrasing names. A prompt that
 * prints a third polynomial is some other exercise, and guessing at it would
 * be the kind of over-reach that makes a rule fire on sound content.
 */
// Wrap an operand only when it needs it. A subject printed as `(9x^2+2)` is
// already parenthesized, and `((9x^2+2))` in a diagnostic is noise the author
// has to read past to see what the rule actually caught.
const asOperand = (tex) => {
  const t = tex.trim();
  if (!/[+\-]/.test(t.replace(/^[+-]/, ''))) return t;
  if (/^\((?:[^()]|\([^()]*\))*\)$/.test(t)) return t;
  return `(${t})`;
};

// Any single-letter function name and variable, exactly as
// tools/verify/verify-answers.mjs's DEFINITION_RE reads printed definitions — the
// sections name pairs $p$/$q$ and variables $t$ as readily as $f$/$g$ of $x$,
// and a hardcoded pair would silently drop those exercises from the rule.
// Every ask is gated on a printed definition existing for each captured name,
// so the wider classes cannot conscript prose coincidences.
const FUNCTION_DEF_RE = /^\s*([a-zA-Z])\s*\(\s*([a-zA-Z])\s*\)\s*=\s*([\s\S]+?)\s*$/;
// The operator may be absent: `(fg)(x)` is the product ask written by
// juxtaposition, exactly as the precalculus sections print it.
const FUNCTION_SUM_ASK_RE = /\(\s*([a-zA-Z])\s*(\+|-|\\cdot|·)?\s*([a-zA-Z])\s*\)\s*\(\s*[a-zA-Z]\s*\)/;
const FUNCTION_QUOTIENT_ASK_RE = /\\[tdc]?frac\s*\{\s*([a-zA-Z])\s*\}\s*\{\s*([a-zA-Z])\s*\}\s*\)?\s*\(\s*[a-zA-Z]\s*\)/;
const FUNCTION_COMPOSE_ASK_RE = /\(\s*([a-zA-Z])\s*\\circ\s*([a-zA-Z])\s*\)\s*\(\s*[a-zA-Z]\s*\)/;
// The same composition written as a nested application — `f(g(x))`, which is
// how the precalculus sections phrase it at least as often as `(f\circ g)(x)`.
// The inner argument must be a variable: `f(g(5))` answers with a number that
// no restatement of the definitions equals, so it is not a hazard.
const FUNCTION_NESTED_ASK_RE = /([a-zA-Z])\s*\(\s*([a-zA-Z])\s*\(\s*[a-zA-Z]\s*\)\s*\)/;

/**
 * "For $f(x)=A$ and $g(x)=B$, find $(f\pm g)(x)$" → `(A)+(B)` / `(A)-(B)`,
 * and likewise for the product, quotient, and composition asks. Composition
 * substitutes the written inner definition for every standalone `x` in the
 * outer one — `(f\circ g)(x)` with $f(x)=6x+1$, $g(x)=8x-3$ builds
 * `6(8x-3)+1`, the composition written but not carried out.
 *
 * Only an ask evaluated at `(x)` yields a candidate. `(f+g)(2)` answers with a
 * number that no restatement of the two definitions equals, so it is not a
 * hazard and must not be treated as one.
 *
 * `fallbackDefs` carries definitions printed on the page BEFORE the exercise
 * ("For the next three questions, use $f(x)=6x+1$ and $g(x)=8x-3$" — prose
 * the question extractor cannot see). In-question definitions override. A
 * stale fallback pairing is safe by construction: a candidate built from the
 * wrong definitions does not grade equal to the answer, and the rule only
 * fires on a candidate that grades `correct`.
 */
function printedFunctionCombinations(question, fallbackDefs = new Map()) {
  const defs = new Map(fallbackDefs);
  let ask = null;
  for (const span of mathSpans(question, { allowNewlines: true })) {
    const inner = span.tex.trim();
    const def = inner.match(FUNCTION_DEF_RE);
    if (def) { defs.set(def[1], { variable: def[2], rhs: def[3] }); continue; }
    const flat = inner.replace(/\\left|\\right/g, '');
    const quotient = flat.match(FUNCTION_QUOTIENT_ASK_RE);
    if (quotient) { ask = { op: '/', names: [quotient[1], quotient[2]] }; continue; }
    const compose = flat.match(FUNCTION_COMPOSE_ASK_RE) ?? flat.match(FUNCTION_NESTED_ASK_RE);
    if (compose) { ask = { op: 'circ', names: [compose[1], compose[2]] }; continue; }
    const sum = flat.match(FUNCTION_SUM_ASK_RE);
    if (sum) ask = { op: (sum[2] === '+' || sum[2] === '-') ? sum[2] : '*', names: [sum[1], sum[3]] };
  }
  if (!ask || !ask.names.every((name) => defs.has(name))) return [];
  const [first, second] = ask.names.map((name) => defs.get(name));
  if (ask.op === 'circ') {
    // Substitute the written inner definition for every standalone instance
    // of the OUTER definition's own variable.
    const variable = new RegExp(String.raw`(?<![a-zA-Z\\])${first.variable}(?![a-zA-Z])`, 'g');
    return [first.rhs.replace(variable, `(${second.rhs})`)];
  }
  if (ask.op === '+') return [`${asOperand(first.rhs)}+${asOperand(second.rhs)}`];
  if (ask.op === '-') return [`${asOperand(first.rhs)}-${asOperand(second.rhs)}`];
  if (ask.op === '*') return [`${asOperand(first.rhs)}${asOperand(second.rhs)}`];
  return [`\\frac{${first.rhs}}{${second.rhs}}`];
}

/**
 * "Subtract $X$ from $Y$" → `(Y)-(X)`.
 *
 * The order is the whole point: the exercise's one conceptual step is knowing
 * that "subtract X from Y" means Y-X, and its arithmetic step is combining the
 * result. Writing the difference without combining passes on value alone.
 */
function printedSubtractFromSubjects(question) {
  if (!/\bsubtract\b[\s\S]*\bfrom\b/i.test(question)) return [];
  const subjects = printedPolynomialSubjects(question);
  if (subjects.length !== 2) return [];
  return [`${asOperand(subjects[1])}-${asOperand(subjects[0])}`];
}

/**
 * "…find the quotient when $A$ is divided by $B$" → `\frac{A}{B}`.
 *
 * Requires the word "quotient": "find the REMAINDER when $A$ is divided by
 * $B$" answers with a number, which no quotient restatement equals, so it is
 * sound content this must not touch. A division that leaves a nonzero
 * remainder is likewise safe on its own — the fraction is not equal to the
 * quotient — but it costs nothing to offer the candidate and let the grader
 * decide, which is what keeps the rule honest about the exact-division case.
 */
function printedDivisionQuotients(question) {
  if (!/\bquotient\b/i.test(question)) return [];
  if (!/\bdivided by\b/i.test(question)) return [];
  const subjects = printedPolynomialSubjects(question);
  if (subjects.length !== 2) return [];
  return [`\\frac{${subjects[0]}}{${subjects[1]}}`];
}

const groupDigits = (n) => n.replace(/\B(?=(\d{3})+$)/g, '{,}');
/**
 * Whether the digit-grouping lint reads a 1000–2099 number with a decimal
 * part (`ungroupedDigitRuns`). Measured November 29, 2026: 6 hits, swept the
 * same day before it was turned on — Chemistry 5.3 (`-1366.8`, `-1615.0`)
 * and Precalculus 4.1 (`1095.6` three times, `1105.17`).
 */
const DECIMAL_YEAR_BAND_ON = true;
/**
 * The subjects whose pages group every number with a decimal part
 * (`ungroupedDigitRuns`, `decimals`). Measured December 28, 2026: 0 hits in
 * Physics and Chemistry; the one other book with any is Intermediate Algebra
 * (`2565.0`, twice, Section 4 on decimals), which is not read.
 */
const GROUPED_DECIMALS_ON = ['physics', 'chemistry'];

/**
 * Whether an answerDisplay loses the year exemption unless its item reads the
 * value as a year (`displayYearReading`). A checker found
 * `answerDisplay="$1400$"` (an electrolysis time) by eye on Chemistry 17.4,
 * December 3, 2026, and the rule went on for Chemistry. Measured that day
 * over every other book: 12 band values on 9 math displays — 7 that should
 * be grouped (Intermediate Algebra 4.7 twice, 11.3, Knowledge Check 7–12;
 * Precalculus 4.1, 4.7, 10.3; swept the same day) and two that are years
 * under closings that ask none: Precalculus 2.1's `2012-2009` (the stem prints
 * "between 2009 and 2012") and 1.2's domain `[1950,2000]` (read off a graph
 * whose x-axis is years). Taught those two readings, it is on for every book.
 */
const DISPLAY_YEAR_BAND_ON = true;
// A closing asks a calendar year: "In what year …", "Enter the year …". Not
// a rate ("per year"), a duration ("how many years"), or "light-year".
const ASKS_YEAR = /(?<!\b(?:per|a|an|each|every|one|light)[\s-])\byear\b(?![s-])/i;
const EXERCISE_KIND_NAMES = ['fillin', 'multiplechoice', 'graphplot', 'textin', 'selfcheck', 'sortbins'];
const asksYear = (question) => ASKS_YEAR.test(closingOf(question));
// A stem prints a year in prose after a time preposition: "between 2009 and
// 2012", "from 2009 to 2012", "in 1807". A prose quantity is grouped
// ("1,442"), so a bare band number in prose is a year the item names. Math
// spans are blanked first — `$(0,2000)$` is a point, not a year. Not "by":
// "grew by 1400" is a quantity.
const stemPrintsYear = (question, value) => new RegExp(
  String.raw`\b(?:in|from|to|between|and|since|until|through|after|before)\s+(?:the\s+year\s+)?${value}(?!\d|[,.]\d)`, 'i',
).test(mathSpans(question, { allowNewlines: true }).reduce((text, { index, length }) => text.slice(0, index) + ' '.repeat(length) + text.slice(index + length), question));
// The item reads a graph whose axis is years — the spec's own mark is
// `xTickGrouping: false` (or `yTickGrouping`), the figure-axis form of the
// year exemption — and the value lies on that axis (Precalculus 1.2's domain
// `[1950,2000]` read off a 1950–2000 year axis).
function figureYearAxisHolds(block, value) {
  if (!block || block.kind !== 'apfigure') return false;
  const json = /\{[\s\S]*\}/.exec(block.raw.replace(/^\{\{<[\s\S]*?>\}\}/, '').replace(/\{\{<\s*\/apfigure\s*>\}\}\s*$/, ''));
  let spec;
  try { spec = JSON.parse(json?.[0] ?? ''); } catch { return false; }
  const v = +value;
  return (spec.xTickGrouping === false && v >= spec.xMin && v <= spec.xMax)
    || (spec.yTickGrouping === false && v >= spec.yMin && v <= spec.yMax);
}

// `text` prints the grouped number `grouped` (`1{,}000`) as a number of its
// own, not as the tail of a longer one (`11{,}000`).
const printsGrouped = (text, grouped) => new RegExp(String.raw`(?<![\d.]|\{,\})${grouped.replace(/[{}]/g, '\\$&')}(?!\d|\{,\}\d)`).test(text);

/**
 * Blank fenced/inline code and HTML comments — documentation, not authored
 * page content — without changing string offsets, so a diagnostic still points
 * at the right source line.
 *
 * These three (`groupDigits`, `maskDocumentation`, `ungroupedDigitRuns`) were
 * exported for a digit-grouping fixer that was never written, and nothing
 * outside this file has ever imported them. An export is a promise about an
 * API; keeping one for a hypothetical caller means every future change here
 * has to think about a caller that does not exist. If the fixer is ever built,
 * export them again then — that is one line, and it will be a real decision.
 */
function maskDocumentation(src) {
  const blank = (s) => s.replace(/[^\n]/g, ' ');
  return maskMarkdownCodeBlocks(src.replace(/<!--[\s\S]*?-->/g, blank), blank)
    .replace(/(`+)([\s\S]*?)\1/g, blank)
    .replace(/<!--[\s\S]*?-->/g, blank);
}

/**
 * `src` with every figure spec body blanked, offsets preserved.
 *
 * Figure bodies are graph-core JSON, not prose and not KaTeX, so the rules
 * that police authored MATH must not read them: their label strings are drawn
 * straight into SVG by a layer with no typesetter, where `x²` is an exponent
 * and `x^{2}` is four characters of noise. `figureSpecErrors` is what governs
 * what may appear inside them.
 *
 * A `multiplechoice mode="graph"` body is the same population — its options
 * are spec JSON validated by the same `figureSpecErrors` — so it is blanked
 * on the same terms. Every other multiplechoice mode is authored math and
 * stays fully linted.
 */
function withoutFigureSpecs(src, blank) {
  let out = src;
  for (const name of ['apfigure', 'multiplechoice']) {
    for (const { params, inner, index, closed } of shortcodes(src, name)) {
      if (!closed || !inner) continue;
      if (name === 'multiplechoice' && params.mode !== 'graph') continue;
      const at = out.indexOf(inner, index);
      if (at < 0) continue;
      out = out.slice(0, at) + blank(inner) + out.slice(at + inner.length);
    }
  }
  return out;
}

// The params no page prints as text: the grader reads a key, its other
// writings, and its form, and MathLive reads the placeholder as TeX. Every
// other param (`question`, `hint`, `answerDisplay`, `alt`, a box's `title`) is
// printed, or spoken, as text with `$…$` math in it. A multiple choice's
// `answer` repeats an option line, and the line is read.
const TEX_READ_PARAMS = Object.freeze(['answer', 'accept', 'answerForm', 'placeholder']);

/** `[{ index, spec }]`: every `10{,}000` that stands outside math and outside a
 * param nothing prints. `src` has its code and comments masked already. A
 * figure spec (`spec: true`) is read whole, `$…$` too: each string of it is a
 * label, or the figure's spoken name, and label-markup.mjs has no digit group
 * and no math span, so the SVG prints the braces. */
function digitGroupsOutsideMath(src, blank) {
  const GROUP = /\d\{,\}\d{3}/g;
  let out = withoutFigureSpecs(src, blank);
  // What `withoutFigureSpecs` blanked is the specs, and nothing else.
  const inSpecs = [...src.matchAll(GROUP)].filter(({ index }) => out[index] === ' ').map(({ index }) => ({ index, spec: true }));
  const blankAt = (at, length) => { out = out.slice(0, at) + blank(out.slice(at, at + length)) + out.slice(at + length); };
  for (const { open, openIndex, inner } of shortcodes(src, 'graphplot')) blankAt(openIndex + open.length + 3, inner.length);
  for (const name of Object.keys(SHORTCODE_PARAMS)) {
    for (const { open, openIndex } of shortcodes(src, name)) {
      const spans = shortcodeParamSpans(open);
      for (const param of TEX_READ_PARAMS) if (spans[param]) blankAt(openIndex + spans[param].index, spans[param].raw.length);
    }
  }
  for (const { index, length } of mathSpans(out, { allowNewlines: true })) blankAt(index, length);
  return [...inSpecs, ...[...out.matchAll(GROUP)].map(({ index }) => ({ index, spec: false }))].sort((a, b) => a.index - b.index);
}

// Control words after which the next atom starts a new operand: a bar there
// OPENS an absolute value even inside another one (`|5 - |x||`, `|a \cdot |b||`).
const BAR_OPENING_WORDS = new Set([
  'cdot', 'times', 'div', 'pm', 'mp', 'le', 'leq', 'ge', 'geq', 'lt', 'gt',
  'ne', 'neq', 'approx', 'quad', 'qquad', 'to', 'implies', 'Rightarrow',
  'lvert', 'left', 'bigl', 'Bigl', 'biggl', 'Biggl', 'frac', 'dfrac', 'tfrac',
  'sqrt', 'lbrace', 'langle', 'lfloor', 'lceil', 'colon', 'in', '{',
]);
const SIZED_DELIMITER_WORDS = new Set([
  'left', 'right', 'middle', 'big', 'Big', 'bigg', 'Bigg', 'bigl', 'Bigl',
  'biggl', 'Biggl', 'bigr', 'Bigr', 'biggr', 'Biggr', 'bigm', 'Bigm', 'biggm', 'Biggm',
]);

/**
 * Offsets (into `tex`) of every minus KaTeX will space as BINARY subtraction
 * although it is the sign of a number: the minus right after the bar that
 * OPENS an absolute value (`|-5|` renders "| − 5|", because `|` is an
 * ordinary symbol and TeX spaces a `-` after an ordinary as an operator), and
 * the minus after `\ldots`/`\dots` in front of a digit (`\ldots -3` renders
 * "… − 3"; `\ldots` is an inner atom, same outcome).
 *
 * Opening vs closing is decided by pairing bars left to right: outside any
 * open absolute value a bar opens one; inside one, a bar opens a NESTED one
 * only after an operator, a relation, an opening bracket, or another opening
 * bar, and otherwise closes. So `|a|-|b|` (the minus follows a CLOSING bar)
 * is correct subtraction and is not reported. `\left|…\right|`, sized
 * delimiters and `\lvert…\rvert` are already delimiters and are skipped;
 * `\vert` is the same ordinary symbol as `|` and is paired with it. Text
 * groups and array column specs (`{r|l}`) are blanked first, and a cell
 * (`&`) or row (`\\`) boundary closes whatever is open.
 */
function binarySignMinuses(tex, blank) {
  // A text group is one OPERAND (`|\text{actual}-\text{ideal}|` subtracts),
  // so it is blanked to a single ordinary character, not to nothing.
  const operand = (group) => `x${blank(group.slice(1))}`;
  let s = blankBalancedMacro(tex, /\\(?:text|textrm|textbf|textit|mbox|operatorname|mathrm)\s*\{/, operand);
  s = s.replace(/(\\begin\{(?:array|tabular)\}\s*\{)([^{}]*)\}/g, (m, head, spec) => head + blank(spec) + '}');
  const hits = [];
  let depth = 0;
  let prev = 'open';
  const nextIsMinus = (from) => /^\s*-/.test(s.slice(from)) && !/^\s*-\s*[>-]/.test(s.slice(from));
  for (let i = 0; i < s.length;) {
    const c = s[i];
    if (/\s/.test(c)) { i += 1; continue; }
    let bar = false;
    let barEnd = i + 1;
    if (c === '\\') {
      if (s[i + 1] === '\\') { depth = 0; prev = 'open'; i += 2; continue; }
      const word = /^\\([A-Za-z]+|[\s\S])?/.exec(s.slice(i));
      const name = word[1] ?? '';
      i += word[0].length;
      if (SIZED_DELIMITER_WORDS.has(name)) {
        // Consume the delimiter the size applies to: `\left|`, `\bigl\vert`.
        while (/\s/.test(s[i] ?? '')) i += 1;
        const delim = /^(?:\\[A-Za-z]+|\\[\s\S]|[\s\S])/.exec(s.slice(i));
        if (delim) i += delim[0].length;
        prev = /^(?:right|big+r|Big+r)$/.test(name) ? 'operand' : 'open';
        continue;
      }
      if (name === 'vert') { bar = true; barEnd = i; i -= word[0].length; }
      else {
        if (name === 'ldots' || name === 'dots') {
          const after = /^\s*-\s*\d/.exec(s.slice(i));
          if (after) hits.push(i + after[0].indexOf('-'));
        }
        // Spacing commands (`\,` `\;` `\!` `\ `) change no atom's class.
        if (!/^[,;:!\s]$/.test(name)) prev = BAR_OPENING_WORDS.has(name) ? 'open' : 'operand';
        continue;
      }
    } else if (c === '|') {
      bar = true;
    }
    if (bar) {
      const opens = depth === 0 || prev === 'open' || prev === 'openbar';
      if (opens) {
        depth += 1;
        prev = 'openbar';
        if (nextIsMinus(barEnd)) hits.push(barEnd + s.slice(barEnd).indexOf('-'));
      } else {
        depth -= 1;
        prev = 'closebar';
      }
      i = barEnd;
      continue;
    }
    if (c === '&') { depth = 0; prev = 'open'; }
    else if ('([{+-=<>,;:*/'.includes(c)) prev = 'open';
    else prev = 'operand';
    i += 1;
  }
  return hits;
}

/**
 * `source` with every math span's contents blanked, offsets preserved, so a
 * prose-only rule cannot fire on a symbol that IS typeset. The `$` delimiters
 * are left in place: only what they wrap is masked.
 */
function maskMathSpans(source, blank) {
  let out = source;
  for (const { tex, display, index } of mathSpans(source, { allowNewlines: true })) {
    const at = index + (display ? 2 : 1);
    out = out.slice(0, at) + blank(tex) + out.slice(at + tex.length);
  }
  return out;
}

/**
 * Every four-or-more-digit run inside a math span that the corpus would write
 * grouped, with its offset in `source`. The masking is subtle — a near-miss
 * would report text no reader sees — which is why it is one function rather
 * than rules re-derived at the call site.
 *
 * `decimalBand`: a number in the 1000–2099 band WITH a decimal part is no
 * year (`1173.15`, `-1366.8`), so it is read and grouped, `1{,}173.15`
 * (Chemistry 13.2 consistency reading, November 29, 2026). Off until the
 * pages it finds are swept — `DECIMAL_YEAR_BAND_ON`.
 *
 * `yearBand: false` drops the year exemption: a bare four-digit 1000–2099
 * number is read like any other (an answerDisplay whose item reads
 * no year, `DISPLAY_YEAR_BAND_ON`).
 *
 * `decimals`: a number of four or more digits before its decimal point is
 * read above that band too, `6894.8` (Physics 9.5, December 28, 2026); on for
 * `GROUPED_DECIMALS_ON`'s subjects.
 */
function ungroupedDigitRuns(source, blank, { decimalBand = DECIMAL_YEAR_BAND_ON, yearBand = true, decimals = false } = {}) {
  const runs = [];
  const spans = mathSpans(source)
    .map(({ tex, display, index }) => [index + (display ? 2 : 1), tex]);
  for (const [offset, span] of spans) {
    // \text{…} is prose, and an already-grouped number is correct as written.
    // \phantom{…} is invisible spacing, not a number: long-division layouts
    // align columns with runs like \phantom{0000}, and grouping those digits
    // would both misreport a number the reader never sees and shift the
    // alignment they exist to produce. Its group nests (\phantom{22\,\overline
    // {\smash{)}\,}}), so it needs brace matching rather than [^{}]*.
    const scan = blankBalancedMacro(span, /\\[hv]?phantom\s*\{/g, blank)
      .replace(/\\text(?:it|bf)?\{[^{}]*\}/g, blank)
      // A grouped number is itself and nothing more: read as `\d[\d{,}]*…`
      // it ran across braces (`\frac{1{,}442}{2012}` blanked `1{,}442}{2012`,
      // Precalculus 2.1, December 4, 2026).
      .replace(/(?<![\d.])\d{1,3}(?:\{,\}\d{3})+/g, blank);
    for (const m of scan.matchAll(/(?<![\d.])\d{4,}(?![\d.])/g)) {
      const value = m[0];
      if (yearBand && value.length === 4 && +value >= 1000 && +value <= 2099) continue;
      runs.push({ index: offset + m.index, value, grouped: groupDigits(value) });
    }
    if (decimalBand) {
      for (const m of scan.matchAll(/(?<![\d.])(?:1\d{3}|20\d{2})(?=\.\d)/g)) {
        runs.push({ index: offset + m.index, value: m[0], grouped: groupDigits(m[0]) });
      }
    }
    if (decimals) {
      for (const m of scan.matchAll(/(?<![\d.])\d{4,}(?=\.\d)/g)) {
        if (decimalBand && /^(?:1\d{3}|20\d{2})$/.test(m[0])) continue;
        runs.push({ index: offset + m.index, value: m[0], grouped: groupDigits(m[0]) });
      }
    }
  }
  return runs.sort((a, b) => a.index - b.index);
}

function isEscaped(src, index) {
  let slashes = 0;
  while (index - slashes - 1 >= 0 && src[index - slashes - 1] === '\\') slashes += 1;
  return slashes % 2 === 1;
}

function closingBracket(src, start) {
  let depth = 1;
  for (let i = start; i < src.length; i += 1) {
    if (isEscaped(src, i)) continue;
    if (src[i] === '[') depth += 1;
    if (src[i] === ']' && --depth === 0) return i;
  }
  return -1;
}

const normalizeReferenceLabel = (label) => label
  .replace(/\\([!"#$%&'()*+,./:;<=>?@[\\\]^_`{|}~-])/g, '$1')
  .trim()
  .replace(/\s+/g, ' ')
  .toLowerCase();

/** Mask fenced (including unclosed) and, optionally, indented CommonMark code blocks. */
function maskMarkdownCodeBlocks(src, blank, maskIndented = true) {
  let fence = null;
  let listIndent = null;
  return (src.match(/[^\n]*(?:\n|$)/g) || [])
    .filter((line) => line.length)
    .map((line) => {
      const body = line.endsWith('\n') ? line.slice(0, -1) : line;
      if (fence) {
        const closes = new RegExp(`^ {0,3}${fence.char}{${fence.length},}[ \\t]*$`).test(body);
        if (closes) fence = null;
        return blank(line);
      }
      const opening = body.match(/^ {0,3}(`{3,}|~{3,})/);
      if (opening) {
        fence = { char: opening[1][0], length: opening[1].length };
        return blank(line);
      }
      if (!maskIndented) return line;
      if (!body.trim()) return line;

      const indentation = body.match(/^[ \t]*/)[0]
        .replace(/\t/g, '    ')
        .length;
      const listItem = body.match(/^([ \t]*)([-+*]|\d{1,9}[.)])([ \t]+)/);
      if (listItem) {
        const prefix = listItem[1].replace(/\t/g, '    ').length;
        const spacing = listItem[3].replace(/\t/g, '    ').length;
        if (prefix <= 3 || (listIndent !== null && prefix >= listIndent)) {
          listIndent = prefix + listItem[2].length + spacing;
          return line;
        }
      }
      if (listIndent !== null && indentation >= listIndent) {
        return indentation >= listIndent + 4 ? blank(line) : line;
      }
      if (listIndent !== null && indentation < listIndent) listIndent = null;
      return indentation >= 4 ? blank(line) : line;
    })
    .join('');
}

function elementSuppliesName(block, id) {
  for (const match of block.matchAll(/<([A-Za-z][\w:.-]*)\b[^>]*>/g)) {
    if (htmlAttribute(match[0], 'id') !== id) continue;
    if (htmlAttribute(match[0], 'aria-label').trim()) return true;
    if (/\/\s*>$/.test(match[0])) return false;
    const end = block.indexOf(`</${match[1]}>`, match.index + match[0].length);
    if (end === -1) return false;
    const inner = block.slice(match.index + match[0].length, end);
    return Boolean(inner.replace(/<[^>]*>/g, '').trim());
  }
  return false;
}

// The shortest shipped attribution footer is 322 characters (a chapter
// `_index.md`); a section footer is never under 500. 200 refuses a stub
// with room to spare.
const MIN_FOOTER_CHARS = 200;

/**
 * Every `*Source note:*` paragraph that follows a paragraph pointing at the
 * figure or table below, with nothing but plain paragraphs between the note
 * and that figure or table (none, or 14.2's one: the run of November 30,
 * 2026 found a note one paragraph above its figure that the first form of
 * this rule did not reach). `[{ index, pointer, between }]`, `between` the
 * plain paragraphs between note and figure. A plain paragraph is prose: not
 * a shortcode, a table, a heading, a list, display math, a rule, or HTML.
 */
/**
 * Every item shortcode not set off by a blank line from what is before and
 * after it: `[{ index, kind, side }]`. Goldmark ends an HTML block only at a
 * blank line, so an item touching another block is wrapped with it in ONE
 * `<p>` — a `<div>` inside a `<p>`, which the browser splits, and the
 * component finds no wrapper (14.2, November 30, 2026: a fill-in moved
 * directly under another's `>}}`; verify-section and the build passed, and
 * the first never initialised). A scratch build of every case printed: two
 * fill-ins, a multiple choice and a text-in, two self-checks, a paragraph
 * line before or after a fill-in, and a multiple choice directly above a
 * `followup` — each run inside one `<p>`. Inside a `followup` items may touch
 * each other and its own tags (its output is one wrapper): the followup is
 * the block, and IT needs the blank lines.
 */
const ITEM_BLOCKS = ['fillin', 'textin', 'multiplechoice', 'selfcheck', 'sortbins', 'followup'];
export function itemsNotSetOff(text) {
  const src = String(text);
  const followups = [...shortcodes(src, 'followup')].filter((sc) => sc.closed);
  const inside = (sc) => followups.some((wrapper) => sc.index > wrapper.index && sc.end <= wrapper.end);
  const hits = [];
  for (const kind of ITEM_BLOCKS) {
    for (const sc of shortcodes(src, kind)) {
      if (!sc.closed || (kind !== 'followup' && inside(sc))) continue;
      const before = src.slice(0, sc.index);
      const after = src.slice(sc.end);
      // Before: the start of the body (after front matter) or a blank line.
      // An HTML comment's closing line ends its own block (Intermediate
      // Algebra's knowledge check 7–12 sets one directly above an item, and
      // its built page wraps nothing).
      const openOk = /(?:^|\n[ \t]*\n)[ \t]*$/.test(before) || /^---\n[\s\S]*?\n---\n[ \t]*$/.test(before) || /-->[ \t]*\n[ \t]*$/.test(before);
      const closeOk = /^[ \t]*(?:\n[ \t]*\n|\n?[ \t]*$)/.test(after);
      if (!openOk) hits.push({ index: sc.index, kind, side: 'before' });
      if (!closeOk) hits.push({ index: sc.index, kind, side: 'after' });
    }
  }
  return hits.sort((a, b) => a.index - b.index);
}

const POINTS_BELOW = /\b(?:figure|table|diagram|photograph|image|illustration|chart|graph)s?\s+below\b|\b(?:shown|given|listed|illustrated|depicted|summarized)\s+below\b|\bfollowing\s+(?:figure|table|diagram)\b/i;
export function sourceNotesBeforeFigure(text) {
  const blocks = [];
  for (const m of String(text).matchAll(/[^\n](?:[^\n]|\n(?![ \t]*\n))*/g)) blocks.push({ index: m.index, text: m[0] });
  const isFigure = (block) => /^\{\{<\s*(?:mediafigure|apfigure)\b/.test(block.text) || /^\|/.test(block.text) || /^\*\*[^\n]*\*\*\s*\n\|/.test(block.text);
  const isNote = (block) => block.text.startsWith('*Source note:*');
  const isPlain = (block) => !isNote(block) && !/^(?:\{\{|\||#|[-*+] |\d+\. |\$\$|<|---|```|>)/.test(block.text);
  const hits = [];
  blocks.forEach((block, at) => {
    // The pointer is a paragraph of prose: a figure whose description says
    // "the table below" points at nothing for the note under it (Anatomy and
    // Physiology 11.3 and 11.5, December 23, 2026: a note on a caption, set
    // after its figure, was sent on past the next table). Two notes under one
    // pointer are both hits: the second is read past the first, and the first
    // past the second.
    if (!isNote(block)) return;
    let pointer = at - 1;
    while (pointer >= 0 && isNote(blocks[pointer])) pointer -= 1;
    if (pointer < 0 || !isPlain(blocks[pointer]) || !POINTS_BELOW.test(blocks[pointer].text)) return;
    let next = at + 1;
    let between = 0;
    while (next < blocks.length && (isPlain(blocks[next]) || isNote(blocks[next]))) {
      if (isPlain(blocks[next])) between += 1;
      next += 1;
    }
    if (next < blocks.length && isFigure(blocks[next])) hits.push({ index: block.index, pointer: blocks[pointer].text, between });
  });
  return hits;
}

// A part label is a parenthesized letter standing on its own: "(a) Find …
// (b) Find …". A letter in parentheses directly after a letter, a closing
// brace, or a prime is a function's argument — `$f(a)$ and $f(b)$`, the
// endpoints every Intermediate Value Theorem statement names (Calculus
// Volume 1 Section 2.4, December 13, 2026) — and is not a part.
const PART_LABEL_A = /(?<![A-Za-z}'])\(a\)/;
const PART_LABEL_B = /(?<![A-Za-z}'])\(b\)/;

/**
 * The key of a LATER fill-in that an earlier one's `answerDisplay` prints;
 * null when it prints none. One source question asked as several fill-ins in
 * a row ("Enter the absolute minimum value.", then "Enter the point where it
 * occurs.") showed `$f(1,0)=-1$` for the value, and so the next item's point
 * (Calculus Volume 3, 4.7's Checkpoint 4.36, December 22, 2026).
 *
 * Not a leak: a key the later item's own question prints (it is given); a
 * key the earlier item's own `answer` prints (its display has to); and a key
 * of one or two characters, normalized. Measured the same day, all 15 short
 * keys printed on the math pages beyond the display's own key were digits of
 * the working (the $1$ in $\tfrac{e^x-1}{x}$), and no longer key was.
 */
export function displayLaterKey(earlier, later) {
  // `printsKey` wants no letter before a key, and the leak's point stood
  // inside `f(1,0)`: a bracket starts a key wherever it stands.
  const prints = (text, key) => printsKey(String(text ?? '').replace(/(?=[([])/g, ' '), key) !== null;
  for (const raw of [later.answer, ...String(later.accept ?? '').split('|')]) {
    const key = String(raw ?? '').trim();
    if (keyComparable(key).replace(/\s+/g, '').length < 3) continue;
    if (prints(earlier.answerDisplay, key) && !prints(earlier.answer, key) && !prints(later.question, key)) return key;
  }
  return null;
}

/**
 * Answer-carrying items of one page that share ONE identity in the answer
 * ledger, as `[first, repeat]` pairs; the identity is the ledger's own
 * (`pageExercises`), figure context included. `solve:emit` hands the blind
 * solver one item per identity, so of two such items one is never solved
 * while the ledger shows both verified. Two fill-ins under two figures
 * (Calculus Volume 3, 5.3, December 23, 2026) had one stem and one key, and
 * "The graph of the polar rectangular region $D$ is given above" is not a
 * phrase the context reader binds, so neither item's figure told them apart.
 */
export function sameIdentityItems(source) {
  const first = new Map();
  const pairs = [];
  for (const item of pageExercises(source)) {
    if (!SOLVED_KINDS.has(item.kind)) continue;
    if (first.has(item.hash)) pairs.push([first.get(item.hash), item]);
    else first.set(item.hash, item);
  }
  return pairs;
}

export function lintHugo(src, filename = '', options = {}) {
  // A path is read by its segments (book, chapter, practice set), so it is
  // normalized first: `09-joints//02-…` names the same page as the clean path.
  if (filename) filename = path.normalize(filename);
  const errors = [];
  // Lazy and cached per call: only touch disk if a mediafigure shortcode is
  // actually present, and never touch disk at all when a caller (a test)
  // supplies `mediaManifests` explicitly.
  let diskMediaManifests;
  const mediaManifestFor = (book) => {
    if (options.mediaManifests) return manifestEntry(options.mediaManifests, book);
    if (diskMediaManifests === undefined) diskMediaManifests = loadMediaManifests(MEDIA_MANIFEST_DIR);
    return manifestEntry(diskMediaManifests, book);
  };
  const err = (i, msg) => errors.push(`L${lineOf(src, i)}: ${msg}`);
  // Hugo expands shortcode syntax even when Markdown presents it as code.
  // Documentation must use Hugo's comment-escaped form (`{{</* name */>}}`)
  // or the example can execute and fail the build.
  for (const code of src.matchAll(/(`+|~{3,})[\s\S]*?\1/g)) {
    const active = /\{\{[<%]\s*(?!\/\*)/.exec(code[0]);
    if (active) {
      err(code.index + active.index, 'active Hugo shortcode syntax inside a code example — use the comment-escaped `{{</* name */>}}` form');
    }
  }
  // Media examples in fenced/inline code and HTML comments are documentation,
  // not authored page content. Mask them without changing string offsets so
  // diagnostics still report the correct source line.
  const blank = (s) => s.replace(/[^\n]/g, ' ');
  const uncommented = src.replace(/<!--[\s\S]*?-->/g, blank);
  const mediaSrc = maskDocumentation(src);
  // Raw HTML remains active inside <pre>/<code>. Mask Markdown fences and
  // spans, but retain indented tags for the HTML-specific checks below.
  const htmlMediaSrc = maskMarkdownCodeBlocks(uncommented, blank, false)
    .replace(/(`+)([\s\S]*?)\1/g, blank);
  // The sentence that sent a learner from an item to Appendix A is retired:
  // every Chemistry page carries the periodic table as a control that opens
  // in place (November 11, 2026). Until then it stood on 74 items, 46 of
  // them on one page, and following its link left the page — and the typed
  // answers — behind.
  for (const pointer of uncommented.matchAll(RETIRED_REFERENCE_POINTER)) {
    err(pointer.index + 1, 'the sentence "Use the periodic table." is no longer added to an item — every Chemistry page carries the Periodic table control, which opens the table in place; delete the sentence (the source\'s own words about the table stay, and stay linked)');
  }
  // An emphasis closed after a hyphen, directly before a word character —
  // `*cis-*isomer`, `**y-**axis` — is not closed at all: CommonMark's closing
  // delimiter must not follow punctuation unless whitespace or punctuation
  // follows it, so the page prints the asterisks (rendered-page reading of
  // Chemistry 20.1, December 10, 2026). Body text, stems, hints, and captions
  // alike; code and math are masked.
  const prose = htmlMediaSrc.replace(/\$\$[\s\S]*?\$\$|\$[^$\n]*\$/g, blank);
  for (const open of prose.matchAll(EMPHASIS_CLOSED_AFTER_HYPHEN)) {
    const [, stars, word] = open;
    err(open.index, `\`${open[0]}\` — an emphasis closed after a hyphen, before a letter, is not closed: the page prints the asterisks. Close it before the hyphen: \`${stars}${word}${stars}-\``);
  }
  const isKnowledgeCheck = /knowledge-check-\d+-\d+\.md$/.test(filename);
  const isRegularSection =/[/\\]content[/\\][^/\\]+[/\\][^/\\]+[/\\]\d{2}-[^/\\]+[/\\]\d{2}-[^/\\]+\.md$/i
    .test(filename.replace(/^\.?[/\\]?/, '/'));
  // A book's reference pages: content/<shelf>/<book>/appendices/<letter>-slug.md.
  // They carry no objectives and no Practice — nothing on them is graded — and
  // the same attribution footer as every other book page.
  const isAppendixPage = /[/\\]content[/\\][^/\\]+[/\\][^/\\]+[/\\]appendices[/\\][a-z]-[^/\\]+\.md$/i
    .test(filename.replace(/^\.?[/\\]?/, '/'));
  // A chapter's Chapter Review page (NN-chapter/chapter-review.md, Physics 1):
  // its items are held as a section's are — a hint on each, a rubric on each
  // self-check, the attribution footer — and it has no objectives, no
  // Practice block, and no floor (tools/lint/physics-review-rulings.mjs).
  const isChapterReview = reviewChapterOf(filename) !== null;
  const isTextbookPage = isRegularSection || isChapterReview;
  // The book's rule profile (practice floors, Knowledge Check quota), keyed
  // "shelf/book" by the one shared derivation.
  const bookRules = bookRulesFor(bookKeyOf(filename), options.bookRules);

  // ---- frontmatter YAML that Hugo cannot parse -----------------------------
  // A plain YAML scalar ends at its first `: `, so
  // `title: Unit Circle: Sine and Cosine Functions` is a mapping value inside
  // a mapping value and the site build dies on it — "mapping value is not
  // allowed in this context". Every tool here reads frontmatter line by line
  // and saw a perfectly good title, so §5.2 shipped a page that passed the
  // whole of `npm test` and could not be built. The value has to be quoted.
  const frontmatter = src.startsWith('---\n') ? src.slice(4, src.indexOf('\n---', 3)) : '';
  for (const m of frontmatter.matchAll(/^([A-Za-z_][\w-]*):[ \t]+(\S.*)$/gm)) {
    const [, key, value] = m;
    const quoted = /^["'>|]/.test(value.trim());
    if (!quoted && /:[ \t]/.test(value)) {
      err(4 + m.index, `frontmatter \`${key}\` holds an unquoted \`: \` — YAML reads it as a nested mapping and the site build fails; wrap the value in double quotes`);
    }
  }

  // ---- section objectives --------------------------------------------------
  // The opening callout states the section's objectives as a Markdown list,
  // one item per objective. That list is the anchor for the `## Practice`
  // block below: every objective gets its own `### ` group. Prose objectives
  // cannot be split reliably (an objective may contain a comma), so the list
  // form is required rather than parsed for.
  // `validate-content` is what requires every section to carry the list — it
  // sees whole files, where this lint also runs over authoring fragments.
  const objectives = parseObjectivesCallout(mediaSrc) ?? [];

  // ---- the attribution footer is one paragraph ----------------------------
  // `<small>` alone on its line opens an HTML block, and Markdown inside an
  // HTML block is not parsed: three Intermediate Algebra footers printed
  // "[*Intermediate Algebra 2e*, Section 9.8](https://…)" as raw text for
  // months (found by the rendered-page reading of November 9, 2026). The
  // corpus form is `<small>…</small>` with its text on the same line.
  for (const m of mediaSrc.matchAll(/^<small>[ \t]*$/gm)) {
    err(m.index, '`<small>` alone on its line opens an HTML block, and the Markdown inside it (the source link, the license link) prints as raw text — write the footer as one paragraph: `<small>…</small>` with the text on the same line');
  }

  // ---- Math / array rules --------------------------------------------------

  // \dfrac forces displaystyle sizing and crowds adjacent rows.
  for (const m of mediaSrc.matchAll(/\\dfrac/g)) {
    err(m.index, '\\dfrac is banned — use \\tfrac, or \\frac where the book sets its inline fractions with it (Chemistry), or \\cfrac for nested display fractions');
  }
  // plain \frac inside a $$ array renders full-height too.
  for (const m of src.matchAll(/\\begin\{array\}[\s\S]*?\\end\{array\}/g)) {
    const inner = m[0].match(/(?<![tcd])\\frac/);
    if (inner) err(m.index + inner.index, '\\frac inside \\begin{array} — use \\tfrac so rows stay compact');
  }
  // KaTeX rejects the array-package @{…} column separator.
  for (const m of src.matchAll(/\\begin\{array\}\{[^}]*@[^}]*\}/g)) {
    err(m.index, 'array column spec uses @{…} — KaTeX does not support it; use a plain spec like {rl} or {rrl}');
  }
  // A carry or borrow set as its own array row (`{}^{1}{}^{1} \\`) is
  // right-aligned against the row below it, so each digit lands over the
  // wrong column (Prealgebra 1.2 shipped three; the math re-review pilot,
  // September 26, 2026). Write the carry on its digit: `\overset{1}{3}24`.
  for (const m of src.matchAll(/\\begin\{array\}[\s\S]*?\\end\{array\}/g)) {
    for (const r of m[0].matchAll(/(^|\\\\|\})\s*((?:\{\}\^\{[^}]*\}\s*)+)\\\\/g)) {
      err(m.index + r.index, 'carry/borrow digits set as their own array row land over the wrong column — write each on its digit with \\overset{1}{d}');
    }
  }
  // {lrcl} step arrays need \\[4pt]+ between steps.
  for (const m of src.matchAll(/\\begin\{array\}\{lrcl\}([\s\S]*?)\\end\{array\}/g)) {
    for (const s of m[1].matchAll(/\\\\(\[([\d.]+)pt\])?/g)) {
      if (!m[1].slice(s.index + s[0].length).trim()) continue; // trailing \\
      if (!s[1] || +s[2] < 4) {
        err(m.index + s.index, `{lrcl} step array row separator ${JSON.stringify(s[0])} — use \\\\[4pt] (or more)`);
      }
    }
  }
  // An array row may not carry more cells than its spec declares columns.
  //
  // Hugo renders math with KaTeX in strict mode, where this is a hard build
  // failure ("Too few columns specified in the {array} column argument"). The
  // section verifier renders with `strict: 'ignore'`, which lets it through —
  // so eight of these shipped through a green `npm test` on August 15, 2026
  // and only surfaced at `npm run build`. Every one was a step array that had
  // grown a column the spec never gained: three parallel `\text{or}` solution
  // chains under `{lrcl}`, a chained `A &=& LW &=& L(80-2L)`, and an
  // explanation column written last instead of first.
  //
  // The check is structural rather than a stricter KaTeX pass, deliberately.
  // Raising the verifier to `strict: 'error'` fires on sound content: the math
  // extractor also yields a handful of prose gaps between adjacent `$…$` runs
  // ("— the product of any number and "), which Hugo never renders as math but
  // strict KaTeX rejects for their em-dash. Counting columns has no such
  // ambiguity — measured against this corpus it agrees with KaTeX exactly, on
  // all eight failures and all 58,633 other spans.
  for (const m of src.matchAll(/\\begin\{array\}\{([^}]*)\}([\s\S]*?)\\end\{array\}/g)) {
    const declared = (m[1].replace(/[|@]\{[^{}]*\}|[\s|]/g, '').match(/[lcr]/g) ?? []).length;
    if (!declared) continue;
    let widest = 0;
    for (const row of m[2].split(/\\\\(?:\[[^\]]*\])?/)) {
      let depth = 0;
      let cells = 1;
      for (let i = 0; i < row.length; i += 1) {
        const ch = row[i];
        if (ch === '\\') { i += 1; continue; } // a control sequence, never a cell break
        if (ch === '{') depth += 1;
        else if (ch === '}') depth -= 1;
        else if (ch === '&' && depth === 0) cells += 1;
      }
      widest = Math.max(widest, cells);
    }
    if (widest > declared) {
      err(m.index, `array row has ${widest} cells but the spec {${m[1]}} declares ${declared} column(s) — KaTeX fails the production build on this ("Too few columns"); widen the spec to match the widest row`);
    }
  }
  // A stray `\\` in a math span outside a multi-row environment is an escaping
  // bug that NOTHING else catches. KaTeX reads `\\` as a row break and then
  // sets whatever follows as literal letters, so `$x=-\\tfrac{b}{2a}$` renders
  // as a line break plus the word "tfrac" — it does not throw, so the KaTeX
  // gate in verify-section passes it, and the page merely looks wrong. This is
  // how a shell/Python heredoc that ate one backslash reaches the corpus.
  // Inside \begin{array}/{aligned}/{cases}/{matrix} a `\\` IS the row
  // separator, which is every one of the corpus's 217 legitimate uses — so
  // the environments are BLANKED and whatever is left of the span is checked.
  // Skipping the whole span on sight of a `\begin{` (the first spelling of
  // this rule) disabled it for any span that also carries an environment:
  // `$x=-\\tfrac{b}{2a}\begin{cases}…\end{cases}$` reported clean while
  // holding exactly the defect the rule exists to catch.
  //
  // `mediaSrc` + maskCode, like the degree rule below: a fenced `printf "$x
  // \\ y"` is shell, not authored math, and reported a stray on the raw src.
  for (const { tex, display, index } of mathSpans(withoutFigureSpecs(mediaSrc, blank), { maskCode: true, allowNewlines: true })) {
    const at = blankMathEnvironments(tex, blank).search(/\\\\(?!\\)/);
    if (at >= 0) {
      err(index + (display ? 2 : 1) + at, `stray \`\\\\\` in math, outside any \\begin{…} environment — KaTeX sets it as a row break and prints the rest literally (\`\\\\tfrac\` renders as the word "tfrac"), and it never throws, so no other gate sees it; write a single backslash`);
    }
  }
  // An escaped dollar anywhere inside inline math fails the production build
  // and nothing else sees it: Hugo's passthrough closes an inline span at the
  // first `$` it meets, backslash or not, hands KaTeX a fragment ending (or,
  // for `$\$…`, starting) with a bare backslash, and `hugo` dies with
  // "Unexpected character: '\'" — but only `hugo` runs that parser, so
  // `npm test` passes the page. Precalc 9.7 shipped `$\$10{,}500$` through
  // every fast gate; the first spelling of this rule matched only that
  // leading `$\$`, so IA knowledge check 1–6 then shipped
  // `$18 \times \$55.56 = \$1{,}000.08$` (escape mid-span) the same way and
  // broke the deploy. `mathSpans` shields `\$` like the in-param renderer, so
  // the span's tex keeps every inner escape and the rule is just "inline tex
  // holds `\$`". Display math is fine (`$$\$3.99$$` renders a dollar sign),
  // and a prose escape outside any span (`\$10,500`) is the house spelling for
  // money; inside inline math write `\text{\textdollar}` (bare `\textdollar`
  // is text-mode only and fails the KaTeX gate).
  for (const { tex, display, index } of mathSpans(withoutFigureSpecs(mediaSrc, blank), { maskCode: true, allowNewlines: true })) {
    if (display) continue;
    const at = tex.indexOf('\\$');
    if (at >= 0) {
      err(index + 1 + at, 'an escaped dollar (`\\$`) inside inline math — the production build fails on it (Hugo\'s passthrough closes the span at that `$` and KaTeX throws on the bare backslash) while every fast gate passes it; write `\\text{\\textdollar}` inside the span, or the amount in prose as `\\$10,500`');
    }
  }
  // `{,}` is TeX's digit group. Outside math nothing reads it as one, and the
  // page prints the braces: "$10{,}000" stood on the live Precalculus 4.4.
  for (const { index, spec } of digitGroupsOutsideMath(mediaSrc, blank)) {
    err(index, spec
      ? '`{,}` in a figure spec prints its braces: a label is plain text, not TeX — write the number with an ordinary comma (`10,500`)'
      : '`{,}` outside math prints its braces — write the number with an ordinary comma (`\\$10,500`)');
  }
  // Unicode superscript minus can't parse as an exponent — in MATH. A figure
  // spec is not math: its labels are plain SVG text with no typesetter behind
  // them, so a superscript character is the only way an exponent can appear at
  // all, which is why `x²` and `x⁶` are already written that way throughout the
  // figures. Writing `f^{-1}(x)` there prints those five characters verbatim.
  // The other legitimate home of the character is an ion charge in chemistry
  // prose — `Cl⁻`, `HCO₃⁻`, `COO⁻`, `SO₄²⁻` — which the life-sciences playbook
  // prescribes (formulas are Unicode, never `$…$`). A charge is a TRAILING
  // sign: it follows a letter, a subscript digit, a closing paren, or a
  // superscript digit and is not itself followed by a superscript digit. An
  // exponent (`10⁻³`, `f⁻¹`) always has a superscript digit after the sign,
  // so the two never overlap.
  // A mediafigure's alt/longdesc is exempt on the same terms as the positive
  // rule below: an attribute cannot hold KaTeX, so `10⁻¹⁸` is the only way an
  // EM-spectrum description can name its frequencies (microbiology 2.1).
  // …and so is the key of a mass-action text-in, which is the expression in
  // the book's print by rule (check-mass.mjs `massActionKeyProblem`): 13.2's
  // `KP = Kc(RT)⁻¹` has no typesetter either, and its own lint refuses `^`.
  // …and so is a self-check's rubric clause (a line after `===CHECKS===`):
  // a checkbox label set as plain text, which refuses `$…$` (below), so
  // "1.8 × 10⁻⁵" or "10²³" in Unicode is the only way a clause can carry a
  // power of ten (December 1, 2026: Chemistry 14.5's numeric checkpoints).
  const withoutMediaText = (text) => {
    let plain = text.replace(/(^[ \t]*===CHECKS===[ \t]*\n)([\s\S]*?)(?=^[ \t]*\{\{<\s*\/selfcheck\s*>\}\})/gm, (whole, line, clauses) => line + blank(clauses));
    const exempt = [
      ...[...shortcodes(plain, 'mediafigure')].map((sc) => ({ sc, keys: ['alt', 'longdesc'] })),
      ...[...shortcodes(plain, 'textin')].filter((sc) => /\banswerForm\s*=\s*"mass-action"/.test(sc.open)).map((sc) => ({ sc, keys: ['answer'] })),
    ];
    for (const { sc, keys } of exempt) {
      const spans = shortcodeParamSpans(sc.open);
      for (const key of keys) {
        const span = spans[key];
        if (!span) continue;
        const at = sc.openIndex + span.index;
        plain = plain.slice(0, at) + blank(span.raw) + plain.slice(at + span.raw.length);
      }
    }
    // …and a power of ten in a text-in's question: the question is prose and
    // refuses `$…$` (its own lint), so "7.1 × 10⁻¹²" is the only form a
    // constant there can take (15.1's printed 57, December 1, 2026). Only the
    // power of ten — and the β⁻ particle, written beside the β⁺ the same
    // stems print (21.5's printed 57(a), December 12, 2026): every other
    // superscript of the question is still read.
    for (const sc of [...shortcodes(plain, 'textin')]) {
      const span = shortcodeParamSpans(sc.open).question;
      if (!span) continue;
      const at = sc.openIndex + span.index;
      const cleared = span.raw.replace(/10⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+|β⁻(?![⁰¹²³⁴⁵⁶⁷⁸⁹])/g, (power) => blank(power));
      plain = plain.slice(0, at) + cleared + plain.slice(at + span.raw.length);
    }
    return plain;
  };
  for (const m of withoutMediaText(withoutFigureSpecs(mediaSrc, blank)).matchAll(/(?<![A-Za-z\u2080-\u2089)\]\u00B2\u00B3\u2074-\u2079])⁻|⁻(?=[\u2070\u00B9\u00B2\u00B3\u2074-\u2079])/g)) {
    err(m.index, 'unicode superscript minus — write a braced exponent like 10^{-3} (an ion charge such as `Cl⁻` or `HCO₃⁻` is allowed)');
  }
  // A Unicode superscript DIGIT after an ASCII digit is a POSITIVE numeric
  // exponent set in the page font — `4²`, `10⁸⁴`, `6.02 × 10²³` — the form
  // the biology notation rule rejects (a numeric exponent is math: `$4^2$`,
  // `$10^{84}$`). The minus rule above only sees the negative ones, so 15.1
  // shipped four positive ones under a footer note and 2.2 shipped Avogadro's
  // number both ways in adjacent sentences. The chemistry forms never have an
  // ASCII digit in front of the superscript: an ion charge (`Ca²⁺`, `SO₄²⁻`)
  // follows a letter or a SUBSCRIPT digit, and an isotope (`¹²C`) precedes its
  // letter — so the rule is exactly digit-then-superscript-digit. Exempt on
  // the same terms as every math rule: figure specs (SVG labels, no
  // typesetter) and a mediafigure's alt/longdesc (an attribute cannot hold
  // KaTeX, so `.7² + 2(.7)(.3)` is the only exponent a description can carry).
  {
    const plain = withoutMediaText(withoutFigureSpecs(mediaSrc, blank));
    // …but a coefficient before a nuclide with both numbers (21.2's
    // "²³⁵₉₂U ⟶ ? + ¹³⁵₅₅Cs + 4¹₀n", the source's print) is no exponent: the
    // superscript is a mass number, as the subscript that follows it shows.
    for (const m of plain.matchAll(/[0-9][⁰¹²³⁴-⁹]+(?![⁰¹²³⁴-⁹]*[₊₋]?[₀-₉]+(?:[A-Z]|[npeαβγ](?![a-z])))/g)) {
      err(m.index, `unicode superscript exponent ${JSON.stringify(m[0])} — a numeric exponent is math: write it inside $…$ as 10^{84} or 4^2 (figure specs, mediafigure alt/longdesc, and a self-check's rubric clauses are exempt)`);
    }
  }
  // One codepoint per glyph: the micrometre prefix is the MICRO SIGN (U+00B5),
  // never the Greek small letter mu (U+03BC). The two render identically and
  // the text grader folds them together (its NFKD pass maps U+00B5 onto
  // U+03BC), so nothing looks or grades wrong — but Pagefind indexes them as
  // different characters, so a reader searching one spelling misses every page
  // that used the other, and the corpus carried both (110 micro signs against
  // 12 mus, some in the same book) because each transcription inherited
  // whichever character its source module happened to use. The rule is exactly
  // mu-then-Latin-letter, which is always a unit prefix; a bare Greek mu (a
  // mean, a coefficient of friction) is untouched.
  for (const m of src.matchAll(/\u03BC(?=[A-Za-z])/g)) {
    err(m.index, 'Greek small letter mu before a unit (μm) — a unit prefix is the micro sign µ (U+00B5); the glyphs are identical but search treats them as different characters');
  }
  // Mathematics in an EXERCISE is typeset, not spelled with lookalike
  // characters. Chapters 1-4 write every symbol as TeX inside `$…$`; the
  // first trigonometry pass wrote 25 question strings as raw `240°`,
  // `−17π/6`, `0° ≤ α < 360°`, which render in the page font beside
  // KaTeX-set math and which tools/verify/verify-replay.mjs cannot read as math
  // spans — so the retype gate never sees the very quantity the question is
  // about.
  //
  // Scoped to the reader-facing TEXT parameters of an exercise, which is
  // where the mismatch shows and where the gate goes blind. Deliberately NOT
  // body prose: legacy pages legitimately write "a 2 × 2 matrix" and "the
  // symbol ° represents degrees", and pre-spec-first figures carry `180°`
  // inside pasted `<svg><text>` — none of which is math set in the page font.
  // A FIGURE label is the same exemption the superscript-minus rule draws:
  // plain SVG text with no typesetter, so `√3/2` and `30°` are correct there.
  //
  // `°` is exempt as a unit of TEMPERATURE (`165°F`, `100° Fahrenheit`),
  // which is prose, and is written that way in §4.7's cooling models.
  //
  // A Greek letter used as a NOMENCLATURE PREFIX — `α-helix`, `β-pleated
  // sheet`, `ω-3 fatty acid`, `α-carbon` — is a word, not a variable: the
  // biology glossary prints it that way and a learner types it that way. The
  // hyphen is what marks the prefix; a bare `θ` or `α = 30` stays math.
  const UNICODE_MATH = /[°πθαβγλμω√≤≥≠]/g;
  const GREEK_PREFIX = /[αβγλμω]-/g;
  const DEGREE_OF_TEMPERATURE = /°\s*(?:F\b|C\b|Fahrenheit|Celsius)/gi;
  for (const sc of [...shortcodes(mediaSrc, 'fillin'), ...shortcodes(mediaSrc, 'multiplechoice')]) {
    // Spans, not `mediaSrc.indexOf(sc.params[key])`. The params are unescaped,
    // so indexOf cannot find the value of any param whose source wrote `\"`,
    // and the `at < 0` guard that followed then skipped it — three corpus
    // params exempted from these rules with no error and no counter. The span
    // is the value as written, at its exact offset, and the checks below read
    // characters, which `\"`-unescaping does not change.
    const spans = shortcodeParamSpans(sc.open);
    for (const key of ['question', 'hint', 'answerDisplay', 'answer']) {
      if (!sc.params[key]) continue;
      const span = spans[key];
      const text = span.raw;
      const at = sc.openIndex + span.index;
      const prose = maskMathSpans(text, blank).replace(DEGREE_OF_TEMPERATURE, blank).replace(GREEK_PREFIX, blank);
      for (const m of prose.matchAll(UNICODE_MATH)) {
        err(at + m.index, `unicode math character ${JSON.stringify(m[0])} in ${key} — typeset it as TeX inside $…$ (° for temperature and figure-spec labels are exempt)`);
      }
    }
  }
  // A degree glyph INSIDE math is the same defect one layer in: `$315°$` sets
  // an upright ordinary character where `$315^\circ$` sets the raised ring, so
  // a page mixes two spellings of one symbol, and the `degrees` form predicate
  // — which reads the written LaTeX for a degree mark — is left reading a
  // spelling the author never meant to be different.
  //
  // WHOLE PAGE, not just the exercise params the unicode rule above is scoped
  // to. That scoping is right for the raw-prose rule, whose exemptions ("the
  // symbol ° represents degrees", `165°F`, pasted `<svg><text>` labels) are all
  // things written OUTSIDE math. None of them survives inside `$…$`: there, a
  // degree is always `^\circ`, temperature included (`$22^\circ\text{C}$`).
  // Scoping this one to params too would have grandfathered the 203 in-math
  // glyphs the body prose of §5.1–5.4 and six older pages carried, which is
  // the backlog this rule exists to prevent. Those are cleaned; this keeps
  // them clean.
  //
  // Figure specs and `<svg>` keep the glyph — plain SVG text has no typesetter
  // behind it, exactly as the superscript-minus rule already allows.
  for (const span of mathSpans(withoutFigureSpecs(mediaSrc, blank), { maskCode: true, allowNewlines: true })) {
    for (const m of span.tex.matchAll(/°/g)) {
      err(span.index + m.index, 'degree glyph inside math — write ^\\circ, the spelling KaTeX sets and the `degrees` answerForm reads');
    }
  }
  // A command name typed without its backslash. KaTeX sets `checkmark` as
  // nine italic variables and `cdot` as four, and never throws, so neither
  // the build nor verify-section sees it; Intermediate Algebra 6.3 ended three
  // check lines in a bare `checkmark` (October 3, 2026). Only names no
  // product of one-letter variables in this corpus spells; text arguments
  // (`\text{…}`, `\mathrm{…}`) are prose and are blanked first.
  for (const span of mathSpans(withoutFigureSpecs(mediaSrc, blank), { maskCode: true, allowNewlines: true })) {
    const tex = span.tex.replace(/\\(?:text|textbf|textit|mathrm|mathit|operatorname|mbox)\s*\{[^{}]*\}/g, (m) => ' '.repeat(m.length));
    for (const m of tex.matchAll(/(?<![\\a-zA-Z])(checkmark|cdot|cdots|ldots|dfrac|tfrac|frac|sqrt|infty|qquad)(?![a-zA-Z])/g)) {
      err(span.index + (span.display ? 2 : 1) + m.index, `bare \`${m[1]}\` in math — KaTeX sets it as italic letters; write \`\\${m[1]}\``);
    }
  }
  // An unbraced multi-digit radicand in page math — question, hint,
  // answerDisplay, options — renders `\sqrt17` as √1 followed by 7 and
  // never throws (the fill-in `answer` key, bare TeX, is read in the fill-in
  // rules). A digit then a letter (`\sqrt3x`) is √3·x, the meaning every
  // corpus use intends, and is left alone.
  for (const span of mathSpans(withoutFigureSpecs(mediaSrc, blank), { maskCode: true, allowNewlines: true })) {
    for (const m of span.tex.matchAll(new RegExp(UNBRACED_MULTI_DIGIT_RADICAND.source, 'g'))) {
      err(span.index + (span.display ? 2 : 1) + m.index, `unbraced multi-digit radicand \`${m[0]}\` in math — TeX takes one token, so \`\\sqrt17\` renders √1 followed by 7; write \\sqrt{17}`);
    }
  }
  // A sign spaced as subtraction. KaTeX's `|` is an ORDINARY symbol, so the
  // minus after the bar that opens an absolute value is set as a binary
  // operator: `$|-5|$` renders "| − 5|" and `$-|-9|$` "−| − 9|". It never
  // throws, so no build or render gate sees it; the re-review found it by eye
  // on Intermediate Algebra 1.2 and 2.7 and on a dozen more pages after that.
  // `\lvert … \rvert` is an opening delimiter, after which the minus is unary.
  // `\ldots -3` is the same defect after an inner atom; `\ldots {-3}` (or a
  // comma) sets the sign. Whole page, every math span — question, hint,
  // answerDisplay, and multiple-choice options/answer all carry their TeX in
  // `$…$`. A fillin `answer=` key is bare TeX but is only ever GRADED, never
  // typeset, so it is outside this rule.
  for (const span of mathSpans(withoutFigureSpecs(mediaSrc, blank), { maskCode: true, allowNewlines: true })) {
    for (const at of binarySignMinuses(span.tex, blank)) {
      err(span.index + (span.display ? 2 : 1) + at, 'a sign minus KaTeX spaces as subtraction — after the bar that opens an absolute value (`|-5|` renders "| − 5|"; write `\\lvert -5\\rvert`) or after `\\ldots` (`\\ldots -3`; write `\\ldots {-3}`)');
    }
  }
  // Digit grouping. The corpus groups every number of four or more digits as
  // `1{,}000`. Four-digit calendar years are the one exception and stay bare
  // (`$2012-2009$`) — the same reason figure axes take `xTickGrouping: false`.
  // Nothing in the source distinguishes a year from a quantity, so four-digit
  // values in the 1000–2099 band are skipped rather than risk flagging a year.
  // A number in that band with a decimal part is no year (`decimalBand`).
  for (const { index, value, grouped } of ungroupedDigitRuns(mediaSrc, blank, { decimalBand: options.decimalBand ?? DECIMAL_YEAR_BAND_ON, decimals: GROUPED_DECIMALS_ON.includes(subjectOf(filename)) })) {
    err(index, `ungrouped ${value.length}-digit number ${value} in math — write it as ${grouped} (four-digit years are the exception; a number with a decimal part is no year)`);
  }
  // An answerDisplay is the answer to its item's closing, so a four-digit
  // 1000–2099 number there is a year only when the item reads one
  // (Chemistry 17.4's `$1400$` seconds passed as a year) —
  // `DISPLAY_YEAR_BAND_ON`, every book.
  if (DISPLAY_YEAR_BAND_ON) {
    let yearBlocks = null;
    for (const name of Object.keys(PAIRED_SHORTCODES)) {
      for (const sc of shortcodes(mediaSrc, name)) {
        const display = shortcodeParamSpans(sc.open).answerDisplay;
        const question = sc.params.question ?? '';
        if (!display || asksYear(question)) continue;
        for (const { index, value, grouped } of ungroupedDigitRuns(display.raw, blank, { decimalBand: false, yearBand: false })) {
          if (value.length !== 4 || +value < 1000 || +value > 2099) continue;
          if (stemPrintsYear(question, value)) continue;
          // The graph the item reads: its bound dependency, or — where the
          // stem names a graph the binder does not read ("Using the World
          // Population Increase graph above", Precalculus 1.2) — the nearest
          // figure above it.
          const reference = referencesContext({ kind: name, ...sc });
          if (reference || /\b(?:graph|figure|chart|plot)\b/i.test(question)) {
            yearBlocks ??= figureLikeBlocks(mediaSrc, { exerciseSpans: EXERCISE_KIND_NAMES.flatMap((kind) => [...shortcodes(mediaSrc, kind)]) });
            const read = reference ? dependencyOf(sc, yearBlocks, reference) : yearBlocks.filter((block) => block.end <= sc.index).at(-1);
            if (figureYearAxisHolds(read, value)) continue;
          }
          err(sc.openIndex + display.index + index, `ungrouped 4-digit number ${value} in an answerDisplay — write it as ${grouped}; the year exemption holds only when the item reads a year (its closing asks one, its stem prints it as a year, or it lies on the year axis of the graph the item reads)`);
        }
      }
    }
  }
  // A band value an item prints bare in math — a stem coordinate, a hint, an
  // option — while the same item prints that value grouped is a quantity by
  // the item's own reading (Precalculus 4.1's "$(0,2000)$" above the display
  // "$f(x)=2{,}000(0.1)^x$", December 4, 2026). The year readings above still
  // hold: a closing that asks a year, a year the stem prints in prose. The
  // answerDisplay itself is the rule above's, so it is not read twice.
  for (const name of EXERCISE_KIND_NAMES) {
    for (const sc of shortcodes(mediaSrc, name)) {
      const question = sc.params.question ?? '';
      if (asksYear(question)) continue;
      const text = mediaSrc.slice(sc.openIndex, sc.end);
      const display = shortcodeParamSpans(sc.open).answerDisplay;
      for (const { index, value, grouped } of ungroupedDigitRuns(text, blank, { decimalBand: false, yearBand: false })) {
        if (value.length !== 4 || +value < 1000 || +value > 2099) continue;
        if (display && index >= display.index && index < display.index + display.raw.length) continue;
        if (!printsGrouped(text, grouped)) continue;
        if (stemPrintsYear(question, value)) continue;
        err(sc.openIndex + index, `ungrouped 4-digit number ${value} in math — write it as ${grouped}, as the same item prints it elsewhere (a value an item groups once is a quantity, not a year)`);
      }
    }
  }
  // The same reading over body prose, by paragraph: "\$1{,}000, so $P=1000$"
  // (Precalculus 4.1's continuous-compounding example). Exercises are the
  // rule above's and figure specs are not prose, so neither is read here.
  {
    const body = withoutFigureSpecs(mediaSrc, blank);
    const itemSpans = EXERCISE_KIND_NAMES.flatMap((kind) => [...shortcodes(mediaSrc, kind)].map((sc) => [sc.index, sc.end]));
    for (const para of body.matchAll(/(?:[^\n]+\n?)+/g)) {
      if (!para[0].includes('{,}')) continue;
      for (const { index, value, grouped } of ungroupedDigitRuns(para[0], blank, { decimalBand: false, yearBand: false })) {
        if (value.length !== 4 || +value < 1000 || +value > 2099) continue;
        const at = para.index + index;
        if (itemSpans.some(([from, to]) => at >= from && at < to)) continue;
        if (!printsGrouped(para[0], grouped) || stemPrintsYear(para[0], value)) continue;
        err(at, `ungrouped 4-digit number ${value} in math — write it as ${grouped}, as the same paragraph prints it elsewhere (a value a paragraph groups once is a quantity, not a year)`);
      }
    }
  }
  // Currency read as math. Hugo's goldmark passthrough (hugo.toml) pairs ANY
  // two bare `$` in a paragraph into inline math, so "costs between $300,000
  // and $500,000" typesets as KaTeX garbage — the corpus writes money as
  // `\$` instead (1,057 escaped occurrences). Inside real math the corpus
  // groups digits as `10{,}000` (`groupDigits` above), and a comma-list of
  // numbers is written `$1,2,3$` or `$800,400,200$` — every group there is
  // followed by another comma or the closing `$`, never by prose. So a
  // currency amount and a math digit-group list share one shape
  // (`\d{1,3}(,\d{3})+`) up to what follows the last group: prose puts a
  // word there, math puts an operator, a brace, or another `$`. Checking the
  // text from the `$` to the next `$` (or end of line, for the case an
  // unescaped `$` never closes) for a whitespace-bounded alphabetic word is
  // what tells the two apart without also catching `10,000{e}^{r\cdot 17}`,
  // whose only "word" (`cdot`) sits right after a backslash, never
  // whitespace.
  {
    const noFigures = withoutFigureSpecs(mediaSrc, blank);
    for (const m of noFigures.matchAll(/(?<!\\)\$(\d{1,3}(?:,\d{3})+)(?![\d,])/g)) {
      const rest = noFigures.slice(m.index + m[0].length);
      let boundary = rest.length;
      const eol = rest.indexOf('\n');
      if (eol >= 0) boundary = Math.min(boundary, eol);
      const nextDollar = rest.indexOf('$');
      if (nextDollar >= 0) boundary = Math.min(boundary, nextDollar);
      const window = rest.slice(0, boundary);
      if (/(^|\s)[A-Za-z]{3,}(?=\s|$)/.test(window)) {
        err(m.index, `\`$${m[1]}\` reads as the start of inline math — money is written \\$${m[1]} (a math digit group is 10{,}000)`);
      }
    }
  }
  // The same defect with a magnitude word instead of digit groups: "$4
  // billion" / "$1.2 million" (Microbiology 16.4's WHO budget broke the
  // production build with a KaTeX parse error while every fast gate passed).
  // No math span in the corpus is `$<number> billion`, so the shape alone
  // decides.
  {
    const noFigures = withoutFigureSpecs(mediaSrc, blank);
    for (const m of noFigures.matchAll(/(?<!\\)\$(\d+(?:\.\d+)?)\s+(thousand|million|billion|trillion)\b/gi)) {
      err(m.index, `\`$${m[1]} ${m[2]}\` reads as the start of inline math — money is written \\$${m[1]} ${m[2]}`);
    }
  }
  // TeX discards ordinary source whitespace in math mode. Catch the
  // high-confidence prose joins that caused visible "Ifn" / "squareof"
  // regressions, while leaving compact operator and unit notation to visual
  // review. An explicit `\ ` prevents each pattern from matching.
  for (const m of mediaSrc.matchAll(/\\(text|textit|textbf)\{([^{}\n]*[A-Za-z0-9])\}[ \t]*\\(text|textit|textbf)\{([A-Za-z0-9][^{}\n]*)\}/g)) {
    const styledInitial = m[1] === 'textbf' && /^[A-Za-z]$/.test(m[2]) && /^[a-z]/.test(m[4]);
    const hyphenJoin = /-$/.test(m[2]);
    if (!styledInitial && !hyphenJoin) {
      err(m.index, 'adjacent TeX prose commands have no rendered space — add `\\ ` or put the space inside \\text{…}');
    }
  }
  for (const m of mediaSrc.matchAll(/\\(?:text|textit|textbf)\{(?:if|then|since|for|of|with|where|when|and|or)\}[ \t]*[A-Za-z0-9]/gi)) {
    err(m.index, 'TeX prose touches the following math atom — ordinary source spaces do not render; add `\\ ` or a space inside \\text{…}');
  }
  // <br/>-joined math spans in a table cell wrap mid-equation. Read per
  // cell: a cell of words broken with <br> beside a cell of math (17.4's
  // table of K, ΔG°, and E°cell) joins no math.
  {
    let offset = 0;
    for (const line of src.split('\n')) {
      if (line.includes('|') && line.split(/(?<!\\)\|/).some((cell) => /<br\s*\/?>/.test(cell) && /\$[^$]/.test(cell))) {
        err(offset, 'table cell joins math spans with <br/> — use one $\\begin{aligned}…\\end{aligned}$ span');
      }
      offset += line.length + 1;
    }
  }
  // Goldmark splits a table row into cells on `|` before any inline math is
  // parsed, so a `|` written as an absolute-value bar ends the cell instead.
  // The row gains phantom columns and its math spans are cut in half; when the
  // header row is the one that splits, it no longer matches its delimiter row
  // and the whole table degrades to a paragraph of raw pipes. Detect the cut
  // directly: a cell holding a `$` that opens a span the cell never closes.
  // A lone `$` used as a currency sign (`Value ($)`) opens nothing and stays
  // silent. `\lvert`/`\rvert` and `\left\lvert`/`\right\rvert` render
  // identically in KaTeX without the pipe.
  {
    // An opening `$` is followed by its content; a currency `$` is followed by
    // a space or by closing punctuation. End of cell counts as opening, since
    // that is exactly the content a cell boundary cut away.
    const opensMath = (line, index) => {
      const next = line[index + 1];
      return next === undefined || !/[)\]},.;:!?\s]/.test(next);
    };
    let offset = 0;
    for (const line of maskMarkdownCodeBlocks(uncommented, blank).split('\n')) {
      if (line.trimStart().startsWith('|')) {
        // Walk the row once, tracking cell boundaries and `$` pairing together.
        let open = -1;
        for (let i = 0; i <= line.length; i += 1) {
          const ch = line[i];
          if (ch === '\\') { i += 1; continue; }
          if (ch === '$') open = open >= 0 ? -1 : i;
          else if (ch === '|' || i === line.length) {
            if (open >= 0 && opensMath(line, open)) {
              err(offset + open, 'math span cut by a table cell boundary — a literal `|` inside `$…$` is a cell separator to Goldmark; use \\lvert/\\rvert (or \\left\\lvert/\\right\\rvert)');
              break;
            }
            open = -1;
          }
        }
      }
      offset += line.length + 1;
    }
  }
  // File-backed images are not an authoring format. Textbook equation
  // screenshots are illegible in dark mode, do not scale like KaTeX, and
  // duplicate content that should remain semantic. Ban every Markdown/HTML
  // embedding form—not just one extension—so renaming a raster or wrapping it
  // in <picture>, an SVG <image>, or a Hugo figure shortcode cannot bypass the
  // rule. Accessible SVG markup embedded directly in the page remains valid.
  const imageMessage = 'file-backed image — recreate it with KaTeX, a Markdown table, prose, or an accessible inline SVG';
  const referenceLabels = new Set();
  for (const m of mediaSrc.matchAll(/^[ \t]{0,3}\[([^\]\n]+)\]:[ \t]*\S+/gm)) {
    referenceLabels.add(normalizeReferenceLabel(m[1]));
  }

  // Parse the balanced alt-text brackets so nested CommonMark labels work.
  // An unresolved reference is text, not an embedded image, and an escaped
  // `\![…]` is a literal, so neither should be rejected.
  for (let index = mediaSrc.indexOf('!['); index !== -1; index = mediaSrc.indexOf('![', index + 2)) {
    if (isEscaped(mediaSrc, index)) continue;
    const altEnd = closingBracket(mediaSrc, index + 2);
    if (altEnd === -1) continue;
    const alt = mediaSrc.slice(index + 2, altEnd);
    const next = mediaSrc[altEnd + 1];
    if (next === '(') {
      err(index, imageMessage);
      continue;
    }
    if (next === '[') {
      const labelEnd = closingBracket(mediaSrc, altEnd + 2);
      if (labelEnd === -1) continue;
      const rawLabel = mediaSrc.slice(altEnd + 2, labelEnd) || alt;
      if (referenceLabels.has(normalizeReferenceLabel(rawLabel))) err(index, imageMessage);
      continue;
    }
    if (referenceLabels.has(normalizeReferenceLabel(alt))) err(index, imageMessage);
  }
  for (const m of htmlMediaSrc.matchAll(/<(?:img|picture|object|embed)\b[^>]*>|<source\b[^>]*\bsrcset\s*=[^>]*>|<image\b[^>]*>/gi)) {
    err(m.index, imageMessage);
  }
  for (const m of htmlMediaSrc.matchAll(/<(?:input|video)\b[^>]*>/gi)) {
    if (htmlAttribute(m[0], 'type').toLowerCase() === 'image' || htmlAttribute(m[0], 'poster')) {
      err(m.index, imageMessage);
    }
  }
  for (const m of htmlMediaSrc.matchAll(/<[^>]+>/g)) {
    if (hasFileBackedCssImage(htmlAttribute(m[0], 'style'))) err(m.index, imageMessage);
  }
  for (const m of htmlMediaSrc.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
    if (hasFileBackedCssImage(m[1])) err(m.index, imageMessage);
  }
  for (const m of mediaSrc.matchAll(/\{\{[<%]\s*figure\b[\s\S]*?[>%]\}\}/gi)) err(m.index, imageMessage);
  for (const m of mediaSrc.matchAll(/data:image\//gi)) err(m.index, imageMessage);
  if (hasFileBackedCssImage(mediaSrc)) {
    const match = /(?:-webkit-)?image-set\s*\(|url\(/i.exec(mediaSrc);
    err(match?.index ?? 0, imageMessage);
  }
  for (const m of htmlMediaSrc.matchAll(/<(?:use|feImage)\b[^>]*>/gi)) {
    const target = htmlAttribute(m[0], 'href') || htmlAttribute(m[0], 'xlink:href');
    if (target && !target.trim().startsWith('#')) err(m.index, imageMessage);
  }

  for (const m of htmlMediaSrc.matchAll(openTagRe('svg'))) {
    const role = htmlAttribute(m[0], 'role').trim().toLowerCase();
    const ariaLabel = htmlAttribute(m[0], 'aria-label').trim();
    const labelledBy = htmlAttribute(m[0], 'aria-labelledby').trim().split(/\s+/).filter(Boolean);
    const close = htmlMediaSrc.indexOf('</svg>', m.index + m[0].length);
    const block = close === -1 ? m[0] : htmlMediaSrc.slice(m.index, close + 6);
    const hasName = Boolean(ariaLabel)
      || (labelledBy.length > 0 && labelledBy.every((id) => elementSuppliesName(block, id)));
    if (role !== 'img' || !hasName) {
      err(m.index, 'inline SVG needs role="img" and a non-empty aria-label or aria-labelledby');
    }
  }
  // ---- placeholder link targets ---------------------------------------------
  // A section's provenance footer quoted its own cross-link as
  // `[The Language of Epidemiologists](…)`, and Markdown rendered the quote as
  // a real link to `…`. Every local gate passed (the lint never read link
  // targets; check:links needs a built site) and CI failed on the dead link.
  // A target that is an ellipsis, blank, a bare `#`, or a TODO/TBD marker is
  // never a real destination; a quoted link in prose is plain text.
  for (const m of htmlMediaSrc.matchAll(/\]\(\s*(?:…|\.{3}|#|(?:TODO|TBD|TK)\b[^)]*)?\s*\)/gi)) {
    if (m.index > 0 && htmlMediaSrc[m.index - 1] === '\\') continue;
    err(m.index, `placeholder link target ${JSON.stringify(m[0])} — give the link a real destination or quote it as plain text`);
  }
  // ---- prep-tool scaffold comments -----------------------------------------
  // The life-sciences `terms` extractors append an HTML comment to a Key-terms
  // bullet whose term the body never bolds ("glossary term never bolded…").
  // The comment is a prompt to the author, never page content; one shipped on
  // Anatomy and Physiology 7.2 and only the checker saw it (HTML comments are
  // masked for every other rule above, so nothing else fires on it).
  for (const m of src.matchAll(/<!--\s*glossary term never bolded[\s\S]*?-->/g)) {
    err(m.index, 'prep-tool scaffold comment left on the page ("glossary term never bolded…") — resolve the check it asks for and delete the comment');
  }
  // ---- figure curve precision ----------------------------------------------
  // Legacy figures — a pasted `<div class="ap-figure">` — carry their
  // generating JSON in a data-spec attribute. When present it must parse, and
  // any smoothCurves use must carry the explicit freeform acknowledgment. The
  // attribute is decoded by the same single-pass decoder the figure tools
  // read it with (html.mjs): a local copy once disagreed with it on three
  // entity spellings.
  // Where an author HAS acknowledged source art with no formula, the spline it
  // produces is the correct output, so the bezier check below must not fire on
  // it. Anything else — a hand-pasted spline with no spec at all — still does.
  const acknowledgedFreeform = [];
  const isApFigure = (tag) => /\bclass\s*=\s*(?:"[^"]*\bap-figure\b[^"]*"|'[^']*\bap-figure\b[^']*')/i.test(tag);
  for (const m of htmlMediaSrc.matchAll(openTagRe('div'))) {
    if (!isApFigure(m[0])) continue;
    const raw = htmlAttribute(m[0], 'data-spec');
    if (!raw) continue;
    let spec;
    try {
      spec = JSON.parse(decodeHtmlEntities(raw));
    } catch {
      err(m.index, 'ap-figure data-spec is not valid JSON — this is a legacy figure; convert it to an apfigure spec (`npm run figures:convert`) rather than repairing the attribute');
      continue;
    }
    const curves = Array.isArray(spec.smoothCurves) ? spec.smoothCurves : [];
    for (const curve of curves) {
      if (curve && curve.freeform !== true) {
        err(m.index, 'ap-figure data-spec uses smoothCurves without freeform: true — model the curve with an analytic primitive (fit a polynomial or sinusoid through the labeled points) instead of spline interpolation');
      }
    }
    if (curves.length && curves.every((curve) => curve && curve.freeform === true)) {
      const close = htmlMediaSrc.indexOf('</div>', m.index);
      acknowledgedFreeform.push([m.index, close === -1 ? htmlMediaSrc.length : close]);
    }
  }
  // A cubic-bezier <path> inside a figure is the smoothCurves spline output:
  // C¹ knots and zero-slope extrema render visible flat plateaus — the
  // "hand-drawn" look. Only the spline interpolator emits C commands; every
  // analytic primitive emits polylines, lines, or ellipses.
  for (const m of htmlMediaSrc.matchAll(openTagRe('path'))) {
    if (!/(?:^|[\s\d.])C[\s\d.]/.test(htmlAttribute(m[0], 'd'))) continue;
    if (acknowledgedFreeform.some(([from, to]) => m.index > from && m.index < to)) continue;
    err(m.index, 'figure curve is spline-interpolated (smoothCurves output) — regenerate it from an analytic primitive (quadratics, cubics, circles, hyperbolas, polylines, or curves kind sqrt/cbrt/reciprocal/reciprocal-squared/sine/cosine/tangent/secant/cosecant/cotangent/arcsine/arccosine/arctangent/exp/log/logistic); reserve smoothCurves (freeform: true) for source art with no formula, declared in a data-spec');
  }

  for (const m of mediaSrc.matchAll(/\*\*Solution\.\*\*[ \t]*(?:\r?\n[ \t]*)+(?=(?:\{\{<\s*(?:fillin|multiplechoice|graphplot)\b|#{1,6}\s|---[ \t]*$|(?![\s\S])))/gm)) {
    err(m.index, 'worked example appears to have an empty Solution block — confirm that no source solution was dropped');
  }
  // Read through the same shared iterator and the same masked source as every
  // other shortcode rule. Its own regex used `[^>]*` for the opening tag where
  // everything else uses `[\s\S]*?`, and it scanned the RAW source, so a
  // fenced callout example was documentation to every rule but this one.
  for (const { inner, index, closed } of shortcodes(mediaSrc, 'callout')) {
    if (!closed) continue; // reported by the unclosed-shortcode rule below
    const meaningful = inner.replace(/\*\*[^*]+[.:]?\*\*/g, '').trim();
    if (!meaningful) err(index, 'callout has a heading but no explanatory content');
  }

  // A boxed equation is written one way. University Physics boxes the
  // equations a section rests on (`<note class="equation-callout">`, 213 in
  // Volume 1, each holding display equations and nothing else), and the page
  // sets one in `equationbox` (layouts/shortcodes/equationbox.html). The
  // pilot set them in info callouts, whose "i" icon says "a note" and whose
  // icon column pushes the equation off the center of the text column
  // (decided December 23, 2026, Derek). So a callout that holds only
  // displays is refused, on every book — none had one — and the box is
  // refused anything but displays: a box with a title is a boxed law or
  // definition, which is a `titledbox` (tools/lint/physics-boxes.mjs).
  const onlyDisplays = (inner) => inner.trim() !== '' && inner.replace(/\$\$[\s\S]*?\$\$/g, '').trim() === '';
  for (const { inner, index, closed } of shortcodes(mediaSrc, 'callout')) {
    if (closed && onlyDisplays(inner)) {
      err(index, 'callout holds only a display equation — a boxed equation is `{{< equationbox >}}`, which prints no icon; a box with a title is a `{{< titledbox >}}`');
    }
  }
  for (const { inner, index, closed } of shortcodes(mediaSrc, 'equationbox')) {
    if (!closed) continue; // reported by the unclosed-shortcode rule below
    if (!onlyDisplays(inner)) {
      err(index, 'equationbox holds the display equation the source boxes, or the few it boxes together, and nothing else — a box with a title is a `{{< titledbox >}}`');
    }
  }

  // A chapter landing is a reader-facing map, not a copied print outline.
  // Keep every entry consistent: bold title, em dash, concise description.
  if (/[/\\]_index\.md$/.test(filename) && /^source_chapter:\s*\S/m.test(src)) {
    // A chapter whose pages are not written yet declares itself; its Sections
    // overview is legitimately empty until the first section page lands.
    const scaffolded = /^authoring_status:\s*["']?(?:scaffolded|in-progress)["']?[ \t]*$/m.test(src);
    const heading = /^## Sections[ \t]*$/m.exec(src);
    if (!heading) {
      err(0, 'chapter landing is missing a `## Sections` overview');
    } else {
      const blockStart = heading.index + heading[0].length;
      const tail = src.slice(blockStart);
      const blockEndMatch = /^(?:##\s|---[ \t]*$)/m.exec(tail);
      const block = tail.slice(0, blockEndMatch?.index ?? tail.length);
      const starts = [...block.matchAll(/^- /gm)].map((match) => match.index);
      if (!starts.length && !scaffolded) err(heading.index, 'chapter `## Sections` overview has no section bullets');
      for (let i = 0; i < starts.length; i += 1) {
        const item = block
          .slice(starts[i], starts[i + 1] ?? block.length)
          .replace(/\r?\n[ \t]+/g, ' ')
          .replace(/\s+/g, ' ')
          .trim();
        const parts = /^- \*\*([^*]+)\*\*\s+—\s+(\S[\s\S]*)$/.exec(item);
        if (!parts) {
          err(blockStart + starts[i], 'chapter section bullet must be `- **Title** — concise description`');
        } else if (/^\d+(?:\.\d+)+\s/.test(parts[1])) {
          err(blockStart + starts[i], 'chapter section title includes a print section number — remove the visible numeric prefix');
        }
      }
    }
  }

  // Static answer reveals were an interim migration format. Authored practice
  // must use a real graded component so the learner can submit an answer.
  for (const m of mediaSrc.matchAll(/<details\b[^>]*>[\s\S]*?<summary\b[^>]*>\s*check answer\b[\s\S]*?<\/summary>/gi)) {
    err(m.index, 'legacy “Check answer” details block — use fillin, multiplechoice, or graphplot');
  }

  // ---- shortcode structure -------------------------------------------------
  // Two defects that used to be invisible or misattributed.
  //
  // An opening tag with no closing tag produced an empty body, so the body
  // rules diagnosed the body: an unclosed `{{< multiplechoice >}}` reported
  // "at least two non-empty options are required", which names the wrong
  // problem and sends the author to the wrong line. Report the real one, and
  // skip the body rules for that shortcode (below) so only one error lands.
  //
  // A param the canonical grammar cannot read is worse than wrong, because it
  // is silent: Hugo's own parser accepts `hint='…'`, so the template renders
  // the hint while this lint, the verifiers, and the answer cross-check all
  // see an exercise with no hint at all. Anything `shortcodeParams` drops is
  // an error here rather than a difference of opinion between tools.
  for (const name of Object.keys(PAIRED_SHORTCODES)) {
    for (const { index, closed, open } of shortcodes(mediaSrc, name)) {
      if (!closed) {
        err(index, `{{< ${name} … >}} is never closed — add a {{< /${name} >}} tag (an unclosed shortcode swallows the rest of the page)`);
      }
      for (const fragment of malformedShortcodeParams(open)) {
        err(index, `${name}: parameter ${JSON.stringify(fragment)} is not \`name="value"\` — Hugo reads it but every tool here drops it, so the value would be graded by nothing`);
      }
      // A param the template never reads is silently ignored by Hugo — two
      // biology multiple choices shipped an `accept=` that graded nothing.
      // One allowlist per shortcode (from the templates' `.Get` census) and
      // one rule, so every component refuses what it does not read. Hextra's
      // callout has no entry and is not policed.
      // A param written twice reaches Hugo's `.Get` once — the LAST value
      // wins and the first is dropped without a word. A biology textin
      // shipped `accept="greenhouse gasses"` on one line and
      // `accept="greenhouse gas"` on the next; the built page graded only the
      // second, so the spelling variant the author meant to take was refused.
      // The corpus-wide scan that found it (the September 5, 2026 biology
      // completion audit) found one more textin and one mediafigure with a
      // repeated `kind`; every tool here reads the same last-wins map, so
      // nothing downstream could have noticed.
      {
        const seen = new Set();
        for (const match of open.matchAll(/(?:^|\s)([A-Za-z][A-Za-z0-9]*)=(?=")/g)) {
          if (seen.has(match[1])) {
            err(index, `${name}: parameter ${JSON.stringify(match[1])} is written more than once — Hugo keeps only the last value and drops the rest silently; join alternatives into one value (accept="a|b") or delete the repeat`);
          }
          seen.add(match[1]);
        }
      }
      const takes = SHORTCODE_PARAMS[name];
      if (takes) {
        for (const param of Object.keys(shortcodeParams(open))) {
          if (takes.has(param)) continue;
          const why = UNKNOWN_PARAM_WHY[name] ? ` — ${UNKNOWN_PARAM_WHY[name]}` : '';
          err(index, `${name} does not take ${JSON.stringify(param)}${why}; it takes ${takes.size ? [...takes].join(', ') : 'no parameters'}`);
        }
      }
      // Hugo's shortcode parser refuses a raw newline inside a quoted param
      // ("unterminated quoted string in shortcode parameter-argument") even
      // though this repository's PARAM_VALUE grammar would read it — a
      // multi-paragraph caption param once passed every tool here and killed
      // the build. Join paragraphs with <br><br> instead.
      for (const [param, { raw }] of Object.entries(shortcodeParamSpans(open))) {
        if (raw.includes('\n')) {
          err(index, `${name}: parameter ${JSON.stringify(param)} contains a raw newline — Hugo refuses an unterminated quoted string; keep the value on one line (join paragraphs with <br><br>)`);
        }
      }
    }
  }

  // The mirror image: a closing tag on a shortcode whose template never reads
  // .Inner. Hugo refuses the whole page ("does not evaluate .Inner … yet a
  // closing tag was provided"), so the build — not the author — is where it
  // would otherwise surface. Both pilot biology authors wrote it, because the
  // self-closing `/>}}` spelling is not in this repository's grammar either.
  for (const [name, paired] of Object.entries(PAIRED_SHORTCODES)) {
    if (paired) continue;
    for (const m of mediaSrc.matchAll(new RegExp(`\\{\\{<\\s*/${name}\\s*>\\}\\}`, 'g'))) {
      err(m.index, `{{< /${name} >}}: ${name} is an unpaired shortcode — write {{< ${name} … >}} with no closing tag and no self-closing slash (Hugo refuses a closing tag on a shortcode that never reads .Inner)`);
    }
  }

  // ---- followup: items shown once the item before them is answered ---------
  // The wrapper hides what it holds until the item directly before it — its
  // gate — is answered correctly (layouts/shortcodes/followup.html). Each
  // rule here is a way the page would otherwise ship something a learner
  // cannot reach, or cannot explain: no gate to wait for, a gate that is
  // itself hidden, prose that vanishes with the items, an empty wrapper.
  {
    const ITEM_NAMES = ['fillin', 'multiplechoice', 'textin', 'selfcheck', 'sortbins', 'graphplot'];
    const GATE_NAMES = ['multiplechoice', 'textin', 'fillin'];
    const followups = [...shortcodes(mediaSrc, 'followup')].filter((sc) => sc.closed);
    const inside = (index) => followups.some((sc) => index > sc.index && index < sc.end);
    const gates = GATE_NAMES.flatMap((name) => [...shortcodes(mediaSrc, name)].map((sc) => ({ ...sc, name })));
    for (const followup of followups) {
      if (/\{\{<\s*followup\b/.test(followup.inner)) {
        err(followup.index, 'followup: a followup cannot hold another followup — close this one, and open the next after the item it waits for');
        continue;
      }
      let rest = followup.inner;
      let held = 0;
      for (const name of ITEM_NAMES) {
        for (const item of [...shortcodes(followup.inner, name)].reverse()) {
          held += 1;
          rest = rest.slice(0, item.index) + ' '.repeat(item.end - item.index) + rest.slice(item.end);
        }
      }
      if (held === 0) {
        err(followup.index, 'followup: holds no item — it wraps the items that appear after the item before it is answered');
      } else if (rest.trim()) {
        err(followup.index, `followup: holds something that is not an item (${JSON.stringify(rest.trim().slice(0, 60))}) — text inside is hidden with the items; put it in an item's question, or outside the followup`);
      }
      const gate = gates.filter((sc) => sc.end <= followup.index).sort((a, b) => b.end - a.end)[0];
      const between = gate ? mediaSrc.slice(gate.end, followup.index) : '';
      if (gate && inside(gate.index) && !between.replace(/\{\{<\s*\/followup\s*>\}\}/, '').trim()) {
        err(followup.index, 'followup: the item before it is inside another followup — a followup waits for an item the page shows from the start');
      } else if (!gate || between.trim()) {
        err(followup.index, 'followup: must come directly after the graded item it waits for (a multiplechoice, textin or fillin), with nothing between them — its items stay hidden until that item is answered correctly');
      }
    }
  }

  // ---- interactive practice-set size rule ----------------------------------
  const fillins = [...shortcodes(mediaSrc, 'fillin')];
  const multiplechoices = [...shortcodes(mediaSrc, 'multiplechoice')];
  const graphplots = [...shortcodes(mediaSrc, 'graphplot')];
  const textins = [...shortcodes(mediaSrc, 'textin')];
  const selfchecks = [...shortcodes(mediaSrc, 'selfcheck')];
  const sortbins = [...shortcodes(mediaSrc, 'sortbins')];
  // Auto-graded kinds only — a `selfcheck` has no key, so it never counts as
  // proof a learner mastered the objective on its own; it must share a group
  // with at least one graded item. `practiceQuestions` (below) still counts
  // selfchecks toward the raw practice-set size and consecutive-question
  // rules, since a self-check is still an interactive practice item.
  const autoGradedQuestions = [...fillins, ...multiplechoices, ...graphplots, ...textins, ...sortbins]
    .sort((a, b) => a.index - b.index);
  const practiceQuestions = [...fillins, ...multiplechoices, ...graphplots, ...textins, ...sortbins, ...selfchecks]
    .sort((a, b) => a.index - b.index);

  // ---- each thing once (per book) ------------------------------------------
  // `practice.distinctItems` in BOOK_RULES. A page that asks one thing twice
  // — the same stem, or one summary sentence clozed at two blanks — pads its
  // practice floor without testing anything more, and the retrofit produced
  // exactly that beside a source item four times. The later item is the one
  // reported: the earlier one is usually the source exercise.
  if (bookRules.practice?.distinctItems) {
    const items = practiceItems(mediaSrc);
    for (let i = 0; i < items.length; i++) {
      for (let j = 0; j < i; j++) {
        if (!sameItem(items[i].signature, items[j].signature)) continue;
        err(items[i].index, `${items[i].kind} duplicates an earlier item on this page (line ${items[j].line}, ${items[j].kind} ${JSON.stringify(items[j].question.slice(0, 60))}): ${JSON.stringify(items[i].question.slice(0, 60))} — the same stem, or the same sentence with the blank moved; ask each thing once`);
        break;
      }
    }
  }

  // ---- section-final Practice block ----------------------------------------
  // Every numbered section closes with a `## Practice` heading — the last
  // heading before the attribution footer, after the end-matter headings
  // (`## Key equations`, `## Key concepts`, `## Key terms`, or any other
  // `## Key …` summary block), so a reader reviews the key terms and
  // concepts before attempting the practice. Inside it, one `### ` group per section
  // objective — matching the objectives callout in order — each holding at
  // least two sourced exercises, with at least five in the block overall.
  // Sizing scales with the section instead of a flat count, because a
  // six-objective section cannot cover its objectives in five questions and a
  // multipart source item expands into one exercise per part.
  // A missing block is an error, as is a present-but-malformed one. It warned
  // while the retrofit ran; the last of the 212 mapped sections landed on
  // August 9, 2026, so there is no longer a section the warning could name.
  // See docs/authoring-playbook.md, "The section-final Practice block".
  // Practice floors are PER BOOK — the `practice` profile in BOOK_RULES.
  const { perObjective: MIN_PER_OBJECTIVE, perSection: MIN_PER_SECTION } = bookRules.practice;
  const headings = [...mediaSrc.matchAll(/^## +(.+?)[ \t]*$/gm)]
    .map((m) => ({ index: m.index, end: m.index + m[0].length, title: m[1].trim() }));
  // Case-insensitive: a title-case `## Key Concepts` must not slip out of
  // the ordering rule.
  const endMatterHeadings = headings.filter((h) => /^Key [a-z]/i.test(h.title));
  const lastEndMatter = endMatterHeadings.length
    ? endMatterHeadings[endMatterHeadings.length - 1]
    : undefined;
  // End matter must be a heading, never a bold prose paragraph — a
  // `**Key terms.** …` line hides the summary from the ordering rule and
  // from readers scanning the heading outline.
  // A table's own title is not end matter: Calculus Volume 3, 7.2 prints
  // "Key Forms for the Method of Undetermined Coefficients" above its table
  // (December 23, 2026). A bold line that is a whole paragraph with a table
  // directly under it is left alone.
  for (const m of mediaSrc.matchAll(/^\*\*Key [a-z][a-z ]*[.:]?\*\*/gim)) {
    if (/^[ \t]*\n(?:[ \t]*\n)*\|/.test(mediaSrc.slice(m.index + m[0].length))) continue;
    err(m.index, `${JSON.stringify(m[0])} is a bold prose paragraph — end matter must be a \`## Key …\` heading (drop the bold prefix, keep the content) placed before \`## Practice\``);
  }
  // A `## Key terms` glossary is a bullet list, one `- **term** — meaning`
  // per bullet, as the life-sciences books write it. The math books'
  // glossaries were one run-on paragraph of bold terms (172 blocks) until
  // October 27, 2026, when they were split; a block written as prose
  // sentences ("A **linear inequality** is …") is not a glossary paragraph
  // and is left alone, so the rule reads only the `**term** — meaning`
  // shape: two or more such entries in one paragraph or one bullet.
  const GLOSSARY_ENTRY = /(?:^|(?<=[.?!)$]\s))\*\*[^*]+?\*\*[^—]{0,40}—/gm;
  for (const h of endMatterHeadings.filter((o) => /^Key terms$/i.test(o.title))) {
    const next = headings.find((o) => o.index > h.index);
    const block = mediaSrc.slice(h.end, next ? next.index : mediaSrc.length);
    for (const para of block.matchAll(/[^\n][\s\S]*?(?=\n[ \t]*\n|$)/g)) {
      const units = para[0].startsWith('- ') ? para[0].split('\n') : [para[0]];
      for (const unit of units) {
        const entries = [...unit.replace(/^- /, '').matchAll(GLOSSARY_ENTRY)];
        if (entries.length < 2) continue;
        err(h.end + para.index, `Key terms: ${entries.length} entries run together in one ${para[0].startsWith('- ') ? 'bullet' : 'paragraph'} (${JSON.stringify(entries[0][0].slice(0, 30))} … ${JSON.stringify(entries[1][0].slice(0, 30))}) — write the glossary as a bullet list, one \`- **term** — meaning\` per bullet`);
        break;
      }
    }
  }
  // Compare group titles to objectives loosely: the author copies the callout
  // item, so only case, spacing, and trailing punctuation should vary.
  // An objective that ends in math keeps its period inside the math
  // (`…and $\cos x.$`); the heading drops it there too (`…and $\cos x$`).
  const dropFinalPeriod = (t) => t.trim().replace(/\.\$$/, '$').replace(/[.:;,]+$/, '');
  const normalizeTitle = (t) => dropFinalPeriod(t.toLowerCase().replace(/\s+/g, ' ')).trim();
  let practiceRange = null;
  if (isRegularSection) {
    const practiceHeadings = headings.filter((h) => h.title === 'Practice');
    const required = Math.max(MIN_PER_SECTION, MIN_PER_OBJECTIVE * objectives.length);
    // "This section has no Practice block" is a claim about a whole PAGE, so
    // it is only made about one. This lint also runs over authoring fragments
    // — a snippet under review, a test case for another rule — and a fragment
    // genuinely has no Practice block without that being a defect. Leading
    // frontmatter is what separates the two, and no real section can dodge the
    // rule by dropping it: `validate-content` errors on missing frontmatter
    // before this lint's opinion matters. Every other Practice rule below
    // needs a block to be present, so none of them need this guard.
    const isWholePage = /^---\r?\n/.test(src);
    if (!practiceHeadings.length) {
      if (isWholePage) {
        err(0, `section has no \`## Practice\` block — add a \`### \` group per objective with at least ${MIN_PER_OBJECTIVE} sourced, hinted exercises each (at least ${required} in total) after the end matter, last before the attribution footer`);
      }
    } else if (practiceHeadings.length > 1) {
      err(practiceHeadings[1].index, 'more than one `## Practice` heading — a section has exactly one Practice block');
    } else {
      const practice = practiceHeadings[0];
      const next = headings.find((h) => h.index > practice.index);
      practiceRange = [practice.end, next ? next.index : mediaSrc.length];
      if (lastEndMatter && practice.index < lastEndMatter.index) {
        err(practice.index, `\`## Practice\` appears before the end matter — place it after the last \`## Key …\` heading (\`## ${lastEndMatter.title}\`), last before the attribution footer`);
      } else if (next) {
        err(practice.index, '`## Practice` must be the last heading before the attribution footer — no heading may follow it');
      }

      const inRange = ({ index }) => index >= practiceRange[0] && index < practiceRange[1];
      const blockQuestions = practiceQuestions.filter(inRange);
      const blockAutoGraded = autoGradedQuestions.filter(inRange);
      const groups = [...mediaSrc.matchAll(/^### +(.+?)[ \t]*$/gm)]
        .map((m) => ({ index: m.index, end: m.index + m[0].length, title: m[1].trim() }))
        .filter(inRange)
        .map((group, i, all) => ({
          ...group,
          limit: i + 1 < all.length ? all[i + 1].index : practiceRange[1],
        }));

      if (!groups.length) {
        err(practice.index, 'Practice block has no `### ` objective groups — give each section objective its own group');
      } else {
        const loose = blockQuestions.find(({ index }) => index < groups[0].index);
        if (loose) {
          err(loose.index, 'Practice exercise sits above the first `### ` group — every Practice exercise belongs to an objective group');
        }
        // A section whose source prints no objectives (`source_objectives:
        // none`, Chemistry 2e 19.1) groups its Practice under its own `## `
        // headings instead: each group one of them, in the order they stand.
        const declaresNone = /^source_objectives:\s*["']?none["']?\s*$/m.test(frontmatter);
        if (!objectives.length && declaresNone) {
          const bodyTitles = headings.filter((h) => h.index < practice.index && !/^Key [a-z]/i.test(h.title)).map((h) => normalizeTitle(h.title));
          let last = -1;
          for (const group of groups) {
            const at = bodyTitles.indexOf(normalizeTitle(group.title));
            if (at === -1) {
              err(group.index, `Practice group \`### ${group.title}\` is not one of the page's own \`## \` headings — a section whose source prints no objectives (\`source_objectives: none\`) groups its Practice under its body headings`);
            } else if (at <= last) {
              err(group.index, `Practice group \`### ${group.title}\` is out of order — the groups follow the page's \`## \` headings in the order they stand`);
            } else last = at;
          }
        } else if (!objectives.length) {
          err(practice.index, 'Practice block cannot be checked against the section objectives — the objectives callout must list one objective per Markdown list item');
        } else {
          const wanted = objectives.map(normalizeTitle);
          const found = groups.map((g) => normalizeTitle(g.title));
          const at = wanted.findIndex((t, i) => t !== found[i]);
          if (at !== -1) {
            err(
              at < groups.length ? groups[at].index : practice.index,
              `Practice group ${at + 1} is \`### ${groups[at]?.title ?? '(missing)'}\` — it must be \`### ${dropFinalPeriod(objectives[at])}\`, matching the objectives callout in order`,
            );
          } else if (groups.length > wanted.length) {
            err(groups[wanted.length].index, `\`### ${groups[wanted.length].title}\` is not a section objective — the Practice block has one group per objective`);
          }
        }
        for (const group of groups) {
          const count = blockQuestions
            .filter(({ index }) => index >= group.end && index < group.limit)
            .length;
          if (count < MIN_PER_OBJECTIVE) {
            err(group.index, `Practice group \`### ${group.title}\` has ${count} interactive exercise(s) — at least ${MIN_PER_OBJECTIVE} are required`);
          }
          const autoGradedCount = blockAutoGraded
            .filter(({ index }) => index >= group.end && index < group.limit)
            .length;
          if (autoGradedCount < 1) {
            err(group.index, `Practice group \`### ${group.title}\` has no auto-graded exercise (fillin, multiplechoice, graphplot, textin, or sortbins) — a group of only selfchecks does not cover its objective`);
          }
        }
        // Sub-headings inside a group (`#### `). A long group may be divided
        // where its run changes topic — Chemistry 1.6 asked 49 items under
        // one objective, and 4.2 sixteen half-reaction balances under
        // "Compute the oxidation states" (November 14, 2026). A sub-heading
        // is a label, not an objective: it never counts as a group, it ends
        // without a period or colon, it labels a run of at least two
        // exercises, and no two on a page share a title.
        const subheadings = [...mediaSrc.matchAll(/^(#{4,}) +(.+?)[ \t]*$/gm)]
          .map((m) => ({ index: m.index, end: m.index + m[0].length, title: m[2].trim(), depth: m[1].length }))
          .filter(inRange);
        const boundaries = [...groups.map((g) => g.index), ...subheadings.map((h) => h.index), practiceRange[1]].sort((a, b) => a - b);
        const seenSubheadings = new Set();
        for (const sub of subheadings) {
          if (sub.depth > 4) {
            err(sub.index, `Practice heading \`${'#'.repeat(sub.depth)} ${sub.title}\` is deeper than \`#### \` — a group is divided once, by \`#### \` sub-headings`);
            continue;
          }
          if (sub.index < groups[0].index) {
            err(sub.index, `Practice sub-heading \`#### ${sub.title}\` sits above the first \`### \` group — a sub-heading divides an objective group`);
            continue;
          }
          if (/[.:]$/.test(sub.title)) {
            err(sub.index, `Practice sub-heading \`#### ${sub.title}\` ends with punctuation — a sub-heading is a label, written without a closing period or colon`);
          }
          const subKey = normalizeTitle(sub.title);
          if (seenSubheadings.has(subKey)) {
            err(sub.index, `Practice sub-heading \`#### ${sub.title}\` repeats another on this page — each sub-heading labels its own run`);
          }
          seenSubheadings.add(subKey);
          const limit = boundaries.find((boundary) => boundary > sub.index);
          const count = blockQuestions.filter(({ index }) => index >= sub.end && index < limit).length;
          if (count < 2) {
            err(sub.index, `Practice sub-heading \`#### ${sub.title}\` labels ${count} exercise(s) — a sub-heading divides a long group into runs of at least two`);
          }
        }
      }
      if (blockQuestions.length < required) {
        err(practice.index, `Practice block has ${blockQuestions.length} interactive exercise(s) — at least ${required} are required (${MIN_PER_OBJECTIVE} per objective, minimum ${MIN_PER_SECTION})`);
      }
    }
  }

  // A Chapter Review page's problems run on as a Practice block's items do.
  if (isChapterReview) practiceRange = gradedBlock(mediaSrc);
  const inPracticeBlock = (index) => practiceRange !== null
    && index >= practiceRange[0] && index < practiceRange[1];
  // The lettered parts of ONE source question are one question here, however
  // many components they take. Chemistry 2e's rounding Check Your Learning
  // has four parts under one lead-in and no source text between them; each
  // part is its own fill-in, and the run of four was refused — the author
  // passed the rule by repeating the lead-in as prose between parts (b) and
  // (c), which is the workaround the rule's own policy forbids (the pilot,
  // November 9, 2026). Parts are recognized by what makes them parts: the
  // same lead-in, word for word, up to its colon. Items that merely follow
  // one another are still counted one by one.
  const leadInOf = (question) => {
    const text = String(question ?? '');
    const colon = text.indexOf(':');
    const lead = colon === -1 ? '' : text.slice(0, colon).split(/\s+/).filter(Boolean).join(' ');
    return lead.split(' ').length >= 4 ? lead : '';
  };
  // One source question that asks for several quantities and has no lettered
  // parts ("What is this pressure in atmospheres, in millimeters of mercury,
  // in kilopascals, and in bar?", Chemistry 2e Section 9.1) is one fill-in
  // per quantity, each repeating the source's stem whole and closing with the
  // sentence that names the one it asks for. Those are parts too: the same
  // stem, word for word, up to the closing sentence (November 16, 2026).
  // A form's required closing (the typing guide a form section of the
  // subject playbook prescribes word for word, "Type any superscript as an
  // ordinary number.") is no part of the asking: it is set aside first, so
  // the sentence that names the part (20.1: "Enter the hybridization of
  // carbon 3.") is the one cut, and the parts read as parts (December 10,
  // 2026; `withoutFormClosing`, lints-leaks.mjs).
  const sharedStemOf = (question) => {
    const text = withoutFormClosing(String(question ?? '').split(/\s+/).filter(Boolean).join(' '));
    // A sentence can end inside math, the period before the closing dollar
    // ("…and $0\\le y\\le 3.$ Enter the minimum."): the stem then runs
    // through the dollar (Calculus Volume 3, 4.7's Checkpoint 4.36).
    const plain = Math.max(text.lastIndexOf('. ', text.length - 2), text.lastIndexOf('? ', text.length - 2));
    const inMath = Math.max(text.lastIndexOf('.$ ', text.length - 3), text.lastIndexOf('?$ ', text.length - 3));
    const cut = Math.max(plain, inMath === -1 ? -1 : inMath + 1);
    const stem = cut === -1 ? '' : text.slice(0, cut + 1);
    return stem.split(' ').length >= 8 ? stem : '';
  };
  // A choice asked of each lettered thing a figure shows, under one source
  // stem, takes one item per letter, each stem whole but for the letter
  // (20.3's Check Your Learning: "…the marked carbon atom in molecule (a) …",
  // "(b)", "(c)"), and the `choice-with-reason` row puts the source's answer
  // after them as ONE self-check. Those are parts too: stems word for word
  // the same but for one "(x)" token, and the self-check right after them
  // whose model answer prints every part's letter and whose question keeps
  // a sentence of the parts' stem (gate, December 11, 2026). Any other
  // difference — a datum, a second word — still counts the items one by one.
  const letterPartsOf = (a, b) => {
    const left = withoutFormClosing(String(a ?? '').split(/\s+/).filter(Boolean).join(' ')).split(' ');
    const right = withoutFormClosing(String(b ?? '').split(/\s+/).filter(Boolean).join(' ')).split(' ');
    if (left.length !== right.length || left.length < 8) return null;
    const differ = left.map((word, i) => (word === right[i] ? -1 : i)).filter((i) => i >= 0);
    if (differ.length !== 1) return null;
    const letter = (word) => /^\(([a-z])\)[,.;:]?$/.exec(word)?.[1];
    const [x, y] = [letter(left[differ[0]]), letter(right[differ[0]])];
    return x && y ? [x, y] : null;
  };
  // A self-check that asks the stem of the choice directly before it, word for
  // word, and closes with the house's demand for the reason (REASON_CLOSING)
  // is the second half of one question, not a second question: it is read as
  // the choice's stem (Physics 1 Section 3.2, December 24, 2026).
  const oneSpaced = (text) => String(text ?? '').split(/\s+/).filter(Boolean).join(' ');
  const reasonOfChoice = (question, previous) => (selfchecks.includes(question)
    && oneSpaced(question.params?.question) === `${oneSpaced(previous)} ${REASON_CLOSING}` ? oneSpaced(previous) : null);
  const sentencesOf = (text) => String(text ?? '').split(/\s+/).filter(Boolean).join(' ')
    .split(/(?<=[.?;])\s+/).filter((sentence) => sentence.split(' ').length >= 8);
  const reasonOfParts = (selfcheck, letters, partQuestion) => {
    const answer = String(selfcheck.inner ?? '').split('===CHECKS===')[0];
    if (!letters.every((x) => answer.includes(`(${x})`))) return false;
    const question = String(selfcheck.params?.question ?? '').split(/\s+/).filter(Boolean).join(' ');
    return sentencesOf(partQuestion.replace(/\([a-z]\)/g, '')).some((sentence) => question.includes(sentence));
  };
  // The lettered parts of a source question whose lead-in runs into each part
  // with no colon and no full stop — "Given two vectors A = … and B = …, find
  // (a) A × B, (b) |A × B|, (c) the angle between …" (Physics 1 Section 2.4's
  // Check Your Understanding 2.16) — each open with that lead-in, word for
  // word, up to the comma and the verb that introduces the part. It is a
  // lead-in only when it is at least 8 words (a whole `$…$` with no space is
  // one) and prints a datum, a digit or an equals sign: "For the function
  // $f(x)=…$, find" is 5 or 6 words in the math books, whose runs are counted
  // as before, and a long opening that gives nothing ("Using the map
  // measurements above, find") is one any question may share (December 24, 2026).
  const PART_VERB = /, (?:find|calculate|determine|compute|evaluate|estimate)(?![A-Za-z])/;
  const givenClauseOf = (question) => {
    const text = String(question ?? '').split(/\s+/).filter(Boolean).join(' ');
    const verb = PART_VERB.exec(text.replace(/\$[^$]*\$/g, (math) => '#'.repeat(math.length)));
    const clause = verb ? text.slice(0, verb.index + verb[0].length) : '';
    return clause.split(' ').length >= 8 && /[=\d]/.test(clause) ? clause : '';
  };
  let previousQuestionEnd = -1;
  let previousLeadIn = '';
  let previousGivenClause = '';
  let previousSharedStem = '';
  let previousQuestion = '';
  let letterRun = [];
  let consecutiveQuestions = 0;
  for (const question of practiceQuestions) {
    const { index, end } = question;
    const adjacent = previousQuestionEnd >= 0 && src.slice(previousQuestionEnd, index).trim() === '';
    const choiceStem = adjacent && previousQuestion ? reasonOfChoice(question, previousQuestion) : null;
    const params = choiceStem === null ? question.params : { ...question.params, question: choiceStem };
    const leadIn = leadInOf(params?.question);
    const sharedStem = sharedStemOf(params?.question);
    const givenClause = givenClauseOf(params?.question);
    const letters = adjacent ? letterPartsOf(previousQuestion, params?.question) : null;
    const reason = adjacent && letterRun.length >= 2 && selfchecks.includes(question)
      && reasonOfParts(question, letterRun, previousQuestion);
    const samePart = adjacent && ((leadIn !== '' && leadIn === previousLeadIn)
      || (sharedStem !== '' && sharedStem === previousSharedStem)
      || (givenClause !== '' && givenClause === previousGivenClause)
      || letters !== null || reason || choiceStem !== null);
    if (!samePart) consecutiveQuestions = adjacent ? consecutiveQuestions + 1 : 1;
    if (!isKnowledgeCheck && !samePart && consecutiveQuestions === 4 && !inPracticeBlock(index)) {
      err(index, 'more than three consecutive interactive questions — keep each practice set to 2–3 questions');
    }
    letterRun = letters ? (letterRun.length ? [...letterRun, letters[1]] : letters) : [];
    previousQuestionEnd = end;
    previousLeadIn = leadIn;
    previousGivenClause = givenClause;
    previousSharedStem = sharedStem;
    previousQuestion = params?.question ?? '';
  }

  // ---- an answerDisplay that prints the key of a later fill-in ------------
  // Read over the same runs as the rule above: items with nothing but blank
  // space between them. Every shelf.
  let displayRun = [];
  let displayRunEnd = -1;
  for (const item of practiceQuestions) {
    if (displayRunEnd < 0 || src.slice(displayRunEnd, item.index).trim() !== '') displayRun = [];
    displayRunEnd = item.end;
    if (!fillins.includes(item)) continue;
    for (const earlier of displayRun) {
      const key = displayLaterKey(earlier.params, item.params);
      if (key) {
        err(earlier.index, `fillin (${(earlier.params.question || '?').slice(0, 40)}…): its answerDisplay ${JSON.stringify(earlier.params.answerDisplay)} prints ${JSON.stringify(key)}, the key of the later fillin at L${lineOf(src, item.index)} — display only this item's own answer`);
      }
    }
    displayRun.push(item);
  }

  // ---- two items the answer ledger cannot tell apart ----------------------
  // Every shelf (no page had one when the rule went on, December 23, 2026).
  for (const [item, repeat] of sameIdentityItems(src)) {
    errors.push(`L${repeat.line}: ${repeat.kind} (${(repeat.params.question || '?').slice(0, 40)}…): the same exercise as L${item.line} to the answer ledger, so the blind solve would cover only one of the two — make the stems differ, or point each at its own figure in words the context reader binds ("the graph above", "the figure above", "shown above")`);
  }

  // ---- fillin shortcode rules ----------------------------------------------
  // Function definitions printed anywhere on the page, in order, so the
  // combination extractor can see "For the next three questions, use
  // $f(x)=6x+1$ and $g(x)=8x-3$" — prose outside any one question. For each
  // exercise the nearest PRECEDING definition of each name wins.
  const pageFunctionDefs = [];
  for (const span of mathSpans(mediaSrc, { allowNewlines: true })) {
    const def = span.tex.trim().match(FUNCTION_DEF_RE);
    if (def) pageFunctionDefs.push({ index: span.index, name: def[1], def: { variable: def[2], rhs: def[3] } });
  }
  for (const { params, index } of fillins) {
    const fallbackDefs = new Map();
    for (const def of pageFunctionDefs) {
      if (def.index < index) fallbackDefs.set(def.name, def.def);
    }
    const where = `fillin (${(params.question || '?').slice(0, 40)}…)`;
    const q = params.question || '';
    if (!q.trim()) err(index, 'fillin: missing non-empty question');
    if (!(params.answer || '').trim()) err(index, `${where}: missing non-empty answer`);
    if (params.answerMode && !['expression', 'unordered'].includes(params.answerMode)) {
      err(index, `${where}: answerMode must be "expression" or "unordered"`);
    }
    if (params.answerMode === 'unordered' && !(params.answer || '').includes(',')) {
      err(index, `${where}: unordered answer needs at least two comma-separated members`);
    }
    // ---- comma-list answers: the ordered/unordered choice must be deliberate.
    // The grader's default is positional, so a bare list is only fair when the
    // question prescribes the order; a solution set never has one.
    // A vector key's commas part its components (the grader's vectorVerdict):
    // `\langle 3,-4\rangle` is one answer, with the order a vector has.
    // A line in space written as equations (`y=1,z=5`; symmetric equations
    // with a zero direction number) is one answer too: the grader compares
    // the line (lineVerdict), and only under no mode and no form.
    const lineKey = isLineKey(params.answer, params.answerForm, params.answerMode);
    const answerParts = lineKey || vectorKeyComponents(params.answer || '', params.answerForm) ? [params.answer]
      : splitTopLevelCommas(params.answer || '');
    if (answerParts.length > 1 && params.answerMode !== 'unordered') {
      if (splitTopLevelCommas(stripGroupingCommas(params.answer)).length === 1) {
        err(index, `${where}: answer ${JSON.stringify(params.answer)} reads as ONE digit-grouped number, not a list — write the scalar without commas (answerDisplay can show the grouped form) or add answerMode="unordered" for a true list`);
      } else if (answerParts.every((part) => /^\s*[A-Za-z]\s*=/.test(part))) {
        err(index, `${where}: answer is a comma-separated list of variable equations — a solution set has no order, so add answerMode="unordered"`);
      } else if (!ORDER_CUE_RE.test(q)) {
        err(index, `${where}: multi-member answer is graded positionally, but the question never tells the learner the order — prescribe it ("least to greatest", "Enter the length and width…") or add answerMode="unordered"`);
      }
    }
    // ---- categorical answer encoded as a number — the wrong component.
    if (codesACategoricalAnswer(q)) {
      err(index, `${where}: the question encodes a categorical answer as a number ("answer 1 for yes") — use multiplechoice with the alternatives as its options, so the learner picks the choice instead of a code and cannot pass by guessing a digit`);
    }
    // ---- a WORD keyed as a fill-in answer, which the input cannot produce.
    // The learner types into a MathLive field, not a text box, and the field
    // reads what they type as mathematics: typing "undefined" emits
    // `def\in ed`, because "in" is the ∈ operator and the leading "un" is
    // swallowed. So the only response that grades correct is the literal
    // LaTeX `\text{undefined}` — backslash, braces and all — which no learner
    // would write and no hint could reasonably ask for. §5.3 shipped exactly
    // that, with a question that told the learner to "enter undefined" and
    // then marked them wrong for doing it.
    //
    // "Undefined", "does not exist", "none" and their kin are CATEGORICAL
    // answers, and the rule for those is already the rule above: pick a
    // choice, do not type a word.
    // (Upright letters inside a subscript, `v_{1,\text{i}}`, are a name's: the
    // field types them as `v_{1,i}`, and the grader reads both as one.)
    const outsideSubscripts = String(params.answer ?? '').replace(/_\s*\{(?:[^{}]|\{[^{}]*\})*\}/g, '');
    if (/\\text(?:rm|it|bf|tt|sf)?\s*\{/.test(outsideSubscripts)) {
      err(index, `${where}: the answer is a WORD (${JSON.stringify(params.answer)}), and the fillin's math input cannot produce one — typing "undefined" emits \`def\\in ed\`, so only the literal LaTeX grades correct. Use multiplechoice with the words as its options`);
    }
    // ---- trivially satisfiable re-expression prompt.
    // A prompt that asks the learner to restate a printed value in another
    // form has an answer that is value-equal to that value by construction,
    // so value-based grading alone accepts the prompt retyped back. Grade
    // every standalone printed value exactly as a submission; if one is
    // accepted, `answerForm` is what makes the exercise gradeable. An error,
    // not a warning: the corpus carries none of these, so the next one is new
    // work rather than a backlog entry.
    if (params.answerForm !== undefined) {
      const { unknown } = parseAnswerForm(params.answerForm);
      if (unknown.length) {
        err(index, `${where}: answerForm token(s) ${unknown.map((t) => JSON.stringify(t)).join(', ')} name no form — use ${ANSWER_FORM_TOKENS.join(', ')}`);
      }
      // ---- a measured quantity declared by halves, or on a key that is not one.
      // `sig-figs:<n>` changes how the VALUE is compared (at the key's own
      // precision, with `last-digit:<k>` units of allowance), but only for a
      // key that is one nonzero numeral: on a list or an expression the grader
      // falls back to the ordinary comparison, and the tokens would sit on
      // the item looking declared while grading nothing. The rules are
      // measuredKeyProblem()'s, beside the grader they protect.
      const measuredProblem = measuredKeyProblem(params.answer, params.answerForm, { mode: params.answerMode });
      if (measuredProblem) err(index, `${where}: ${measuredProblem}`);
      const stemProblem = measuredProblem ? null : stemValueProblem(params.question, params.answer, params.answerForm, { mode: params.answerMode });
      if (stemProblem) err(index, `${where}: ${stemProblem}`);
      // ---- a graph reading declared beside another token, or on a key that
      // is not one number: readingKeyProblem()'s rules, beside the grader.
      const readingProblem = readingKeyProblem(params.answer, params.answerForm, { mode: params.answerMode });
      if (readingProblem) err(index, `${where}: ${readingProblem}`);
      // ---- a differential, a general antiderivative, or a general solution
      // declared on a key that is not one, or beside another token: the
      // grader would fall back to the ordinary reading and the token would
      // grade nothing. A general solution's key is read by the page's own
      // rule (data/grader.json), and must match its own family.
      const shapeProblem = differentialKeyProblem(params.answer, params.answerForm, { mode: params.answerMode })
        ?? constantKeyProblem(params.answer, params.answerForm, { mode: params.answerMode })
        ?? solutionKeyProblem(params.answer, params.answerForm, { mode: params.answerMode, ...graderOptionsFor(filename) });
      if (shapeProblem) err(index, `${where}: ${shapeProblem}`);
      // …and each `accept` member is a key of the same shape (`;;`-separated).
      for (const member of acceptedKeys(params.accept)) {
        const memberProblem = differentialKeyProblem(member, params.answerForm, { mode: params.answerMode })
          ?? constantKeyProblem(member, params.answerForm, { mode: params.answerMode })
          ?? solutionKeyProblem(member, params.answerForm, { mode: params.answerMode, ...graderOptionsFor(filename) });
        if (memberProblem) err(index, `${where}: accept member ${JSON.stringify(member)}: ${memberProblem}`);
      }
      // ---- a general solution's stem names the variable and the constants
      // its key is written in: "… with the arbitrary constant $C.$", or
      // "… with the arbitrary constants $c_1$ and $c_2.$" on a key with two
      // (calculus.md ruling 107; Calculus Volume 3 chapter 7, December 23,
      // 2026). The grader holds a response to those names.
      const pin = shapeProblem ? null : solutionPin(params.answer, params.answerForm);
      if (pin && !pin.holds(params.question)) {
        err(index, `${where}: a \`general-solution\` item's stem names its key's variable and constants — end it "${pin.sentence}" (a parameter of the equation may be named beside the variable)`);
      }
      // A rule used to sit here forbidding `answerForm` beside a comma
      // answer, because the grader returned from its list paths before the
      // form was ever checked and the declared token silently graded nothing.
      // That was a grader defect described as an authoring rule: it left the
      // list-keyed exercises with NO way to be guarded at all, which is how
      // "Find $\cos t$ and $\sin t$, separated by a comma" came to accept its
      // own printed prompt. checkAnswer now applies the declared form to every
      // member of a list, so declaring one there is correct and the rule is
      // gone.
    }
    // ---- prompt asks for a NAMED form the value check cannot see.
    //
    // A LIST-keyed prompt is held to this too. The scalar-only narrowing that
    // used to gate these three rules was the other half of the deleted rule
    // above: while `answerForm` beside a comma answer was forbidden, demanding
    // one from a list would have demanded the impossible. checkAnswer now
    // applies a declared form to every member of an ordered *and* an unordered
    // list, so the narrowing outlived its reason — and while it stood, a
    // list-keyed "…as a decimal" or "…in simplest form" was the one shape of
    // re-expression prompt still passable by retyping the printed value.
    //
    // The two ANSWER-SHAPE tests below read per MEMBER, because each anchors
    // on a single numeral: whole-string, a comma list matches neither, which
    // would have re-created the same exemption one layer down.
    {
      const declared = parseAnswerForm(params.answerForm ?? '').tokens;
      // A question that names BOTH shapes — "…as a fraction or a decimal."
      // (Chemistry 16.2's probability), either order — is answered by the
      // one token that grades both; "as a fraction" or "as a decimal" alone
      // still demands its own.
      const bothShapes = /\bas a (?:fraction,? or (?:as )?a decimal|decimal,? or (?:as )?a fraction)\b/i.test(q);
      for (const { ask, name, tokens } of NAMED_FORM_ASKS) {
        const answered = bothShapes && (tokens.includes('fraction') || tokens.includes('decimal')) && declared.includes('decimal-or-fraction');
        // On Physics the ratio of two measured quantities is a measured
        // number, `5.00` under `sig-figs:3` ("Enter the ratio of this force
        // to his weight.", 5.4 and 5.6, December 27, 2026), and an exact
        // factor is a count, `2` under `whole-number` (7.2's Conceptual
        // Question 9): either token already names its shape. A ratio keyed as
        // a fraction, or with neither declared, is asked for one as everywhere.
        const measuredRatio = tokens === RATIO_TOKENS && subjectOf(filename) === 'physics' && declared.some((token) => /^(?:sig-figs:|whole-number$)/.test(token))
          && !/\bpercent as a ratio\b/i.test(q);
        if (ask.test(q) && !answered && !measuredRatio && !tokens.some((token) => declared.includes(token))) {
          err(index, `${where}: the question asks for ${name}, but value grading accepts a right value in any shape — add answerForm ${tokens.map((t) => JSON.stringify(t)).join(' or ')} so the wrong form reports 'form' instead of 'correct'`);
        }
      }
      // "…as a fraction in simplest form" on a numeral answer: value grading
      // accepts the unreduced $\frac{6}{8}$ the ask exists to rule out.
      if (/\bsimpl(?:est|ified) form\b|\bfully simplified\b/i.test(q)
        && answerParts.some((part) => NUMERAL_FRACTION_ANSWER_RE.test(part))
        && !declared.includes('lowest-terms')) {
        err(index, `${where}: the question asks for simplest form and the answer is a numeral fraction, but value grading accepts the unreduced equivalents — add "lowest-terms" to answerForm`);
      }
      // ---- prompt asks for a percent and the KEY is %-shaped. Keyed on the
      // answer's own shape so number-only percent prompts ("enter 40 for
      // 40%", "without the percent sign") can never be conscripted: when the
      // authored key ends in \%, the value check reads 9.3% and 0.093 as
      // equal, so the sign IS the exercise.
      if (/\b(?:enter|write|give|express|convert)\b[^.?!]*\bpercent\b/i.test(q)
        && answerParts.some((part) => /\\%\s*$/.test(part.trim()))
        && !declared.includes('percent')) {
        err(index, `${where}: the question asks for a percent and the answer is %-shaped, but value grading accepts the bare decimal — add "percent" to answerForm`);
      }
    }
    // ---- prompt asks for interval notation: the authored answer must BE one.
    // The grader reads the right set in the OTHER notation as 'form' and
    // names the key's notation ("now write it as an inequality" / "in
    // interval notation", since the Elementary Algebra chapter 10 re-review,
    // September 27, 2026), so "write the solution in interval notation"
    // answered by `u>10` tells the learner who does exactly what the prompt
    // says and types `(10,\infty)` to rewrite it as an inequality. Self-grading
    // cannot catch it: the authored inequality is only ever compared against
    // itself.
    if (/\binterval notation\b/i.test(q) && (params.answer || '').trim()) {
      // No filter(Boolean): an empty part IS the defect — a truncated union
      // (`(-\infty,3)\cup`) or a bare `\cup` splits into empty halves, and
      // dropping them would leave `.every()` to pass the surviving half.
      const intervalParts = splitTopLevelCommas(params.answer)
        .flatMap((part) => part.split(/\\cup/))
        .map((part) => part.trim());
      if (!intervalParts.every((part) => /^(?:\\left\s*)?[[(]/.test(part))) {
        err(index, `${where}: the question asks for interval notation, but the answer ${JSON.stringify(params.answer)} is not written as an interval — a learner who answers in interval notation as instructed is graded incorrect; author the answer as the interval`);
      }
    }
    if ((params.answer || '').trim() && q.trim()) {
      // The infinity legend ("Enter a number, $\\infty$, or $-\\infty$.") names
      // the alphabet of a limit set's answers on every item of the set, so its
      // two symbols are not printed subjects: under "Evaluate $\\lim…$" the
      // arithmetic path read the legend's `\\infty` as the key retyped and no
      // infinite limit could keep its source stem (Calculus Volume 1 Section
      // 2.3, December 13, 2026). Only that exact sentence is taken out, as
      // `verify:replay` takes it out; an `\\infty` elsewhere is still read.
      const stem = withoutOutcomeLegend(q);
      // Grade each printed subject under the exercise's own answerForm, exactly
      // as a submission would be. A missing form leaves the prompt passable by
      // retyping it — and so does a declared form too weak to rule the printed
      // value out ("fraction" on a simplification prompt), so the form is
      // exercised rather than trusted.
      //
      // Two candidate paths, each gated on the prompt that makes it a hazard:
      // printed numerals for a re-expression ask, printed polynomials for a
      // factoring ask. They stay separate so widening one cannot silently
      // enlarge the other.
      // Composed candidates: the hazard is the operation written but not
      // carried out, so these build the restatement rather than find it. Kept
      // in their own list because the diagnostic differs — telling an author
      // to go find `(2x^2-4x+1)+(5x^2+8x+3)` "printed in the question" sends
      // them looking for text that is not there.
      const composed = [
        ...printedFunctionCombinations(stem, fallbackDefs),
        ...printedSubtractFromSubjects(stem),
        ...printedDivisionQuotients(stem),
      ];
      const candidates = [
        ...(REEXPRESSION_RE.test(stem) && !ANOTHER_QUANTITY_RE.test(stem) ? printedQuestionValues(stem) : []),
        ...(FACTORING_PROMPT_RE.test(stem) ? printedPolynomialSubjects(stem) : []),
        ...(ARITHMETIC_PROMPT_RE.test(stem) ? printedArithmeticSubjects(stem) : []),
        ...(TRIG_VALUE_PROMPT_RE.test(stem) ? printedTrigSubjects(stem) : []),
        ...(ANGLE_CONVERSION_PROMPT_RE.test(stem) ? printedAngleSubjects(stem) : []),
        ...(ALGEBRAIC_PRODUCT_PROMPT_RE.test(stem) ? printedPolynomialSubjects(stem) : []),
        ...(ALGEBRAIC_SIMPLIFY_PROMPT_RE.test(stem) ? printedPolynomialSubjects(stem) : []),
        ...(STANDARD_FORM_PROMPT_RE.test(stem) || EXPONENTIAL_FORM_PROMPT_RE.test(stem)
          ? printedEquationSubjects(stem) : []),
        // An equation-shaped ANSWER states a condition, and equation
        // equivalence accepts every restatement whose moved-to-one-side form
        // is proportional — so with such an answer, every printed equation is
        // a retype hazard whatever the ask: "Solve $7x+y=11$ for $y$" prints
        // the very equation its key restates.
        ...((params.answer || '').includes('=') ? printedEquationSubjects(stem) : []),
        ...(LOG_EXPANSION_PROMPT_RE.test(stem) ? printedPolynomialSubjects(stem) : []),
        ...composed,
      ]
        // "Add: $5a+7b$" answers with `5a+7b`: the exercise asks the learner to
        // recognize that the terms do NOT combine, so retyping the prompt is
        // the correct response and no form should reject it. Sound content, not
        // a defect — and a rule that fires on sound content is a bug in the
        // rule. Scoped to spans WITH a variable: only unlike algebraic terms
        // can legitimately refuse to combine, while a numeral prompt always
        // has a re-expression to perform, so a numeral answer identical to its
        // prompt ("Simplify: $\tfrac{40}{88}$" answered with itself) is the
        // exact author error this rule exists to catch.
        .filter((value) => !(spanHasVariable(value)
          && value.replace(/\s+/g, '') === (params.answer || '').replace(/\s+/g, '')))
        // The same "retyping IS the correct response" case, one step removed:
        // a BUILT candidate that is structurally the authored answer means the
        // ask left no operation to carry out. "For $f(x)=\sqrt{x}+2$ and
        // $g(x)=x^2+3$, find and simplify $f(g(x))$" answers
        // $\sqrt{x^2+3}+2$ — the substitution itself, with nothing to
        // simplify — and the built candidate differs from it only by the
        // grouping parentheses substitution introduces. Structural, never
        // value, equality: `2(3x+5)^2+1` and `18x^2+60x+51` are equal in value
        // and different in shape, which is exactly the hazard this rule fires
        // on, so a value comparison here would silence the whole class.
        .filter((value) => !(composed.includes(value) && isSameExpression(value, params.answer)));
      // The cheap shape check runs before the engine ever sees the span:
      // grading is value-then-form, so a span the declared form already rules
      // out can never grade 'correct', and skipping it changes nothing but
      // wall-clock. This matters, not merely helps — the equivalence ladder's
      // simplify() effectively never returns on a conjugate radical quotient
      // ("$\tfrac{\sqrt{5}}{\sqrt{x}+\sqrt{2}}$" against its rationalized
      // answer), and every such exercise declares the very form that rejects
      // its printed span without parsing at all. checkFormAsGraded, not
      // checkForm: the grader normalizes function notation before its own
      // form check, and a pre-filter reading the raw span would disagree
      // with it on every function-shaped candidate.
      const printed = candidates
        .find((value) => checkFormAsGraded(value, params.answerForm, params.answer)
          && checkAnswer(value, params.answer, { mode: params.answerMode, form: params.answerForm, ...graderOptionsFor(filename) }) === 'correct');
      if (printed !== undefined) {
        const remedy = parseAnswerForm(params.answerForm).valid
          ? `the declared answerForm ${JSON.stringify(params.answerForm)} does not rule that value out — tighten it`
          : 'add answerForm so the response is graded on its form (or use multiplechoice)';
        const source = composed.includes(printed)
          ? 'the question restated with the operation written but not carried out'
          : 'printed in the question';
        err(index, `${where}: answer grades equal to ${JSON.stringify(printed)}, ${source} — a learner passes by retyping the prompt; ${remedy}, since value-based grading alone cannot tell the two forms apart`);
      }
    }
    // ---- a computed number graded by value alone.
    // Value grading accepts any expression equal to the key, so without a
    // form a word problem keyed 105 accepts the unworked `29+76` and an
    // inequality keyed `(-\infty,107]` accepts `(-\infty,62+45]`. The retype
    // rule above sees only operands printed in math; numbers in prose are
    // invisible to it, so the key itself is tested: restate it unworked and
    // grade the restatement under the declared form. Every key, not only the
    // hazardous ones — a form costs a rounding or graph-read item nothing,
    // and a rule that guessed which prompts are hazards from their wording
    // would miss the next word problem phrased like a rounding ask (Derek,
    // October 4, 2026).
    const unworked = isLineKey(params.answer, params.answerForm, params.answerMode) ? null : unworkedKey(params.answer || '');
    if (unworked !== null) {
      let verdict;
      try {
        verdict = checkAnswer(unworked, params.answer, { mode: params.answerMode, form: params.answerForm, ...graderOptionsFor(filename) });
      } catch {
        verdict = 'error';
      }
      if (verdict === 'correct') {
        const remedy = params.answerForm === undefined
          ? 'declare the answerForm the key is written in'
          : `the declared answerForm ${JSON.stringify(params.answerForm)} does not rule it out — add the value form the key is written in`;
        err(index, `${where}: ${JSON.stringify(unworked)} grades correct, so the key is accepted unworked (29+76 for 105); ${remedy} — "decimal" for an integer or decimal, "lowest-terms" for a fraction, "fraction-or-mixed-number" for a mixed number`);
      }
    }
    if (isTextbookPage && !(params.hint || '').trim()) {
      err(index, `${where}: regular-section exercise is missing a hint`);
    }
    if (params.answer && /\^-/.test(params.answer)) {
      err(index, `${where}: answer has an unbraced negative exponent — write 10^{-3}, never 10^-3`);
    }
    // ---- slash quotient followed by juxtaposition: grades as a different value.
    // The engine reads `1/20(x-20)^2` as `1/(20(x-20)^2)` and `1/2x` as
    // `1/(2x)`, so the authored value is not the intended one — and a learner
    // who types the intended answer is marked wrong, because MathLive turns a
    // typed `/` into `\frac{1}{20}(x-20)^2`, which multiplies. Self-grading
    // cannot catch this: the answer is compared against itself, and both
    // sides mis-parse identically.
    if (params.answer && /\/\s*\d+\s*(?:[a-zA-Z(]|\\[a-zA-Z])/.test(params.answer)) {
      const shown = params.answer.match(/\S*\/\s*\d+\s*\S*/)[0];
      err(index, `${where}: answer ${JSON.stringify(shown)} has a slash quotient followed by a juxtaposed factor — the engine reads \`1/20(…)\` as \`1/(20(…))\`, so the intended answer grades incorrect; write the coefficient as an explicit \\frac{}{}`);
    }
    // ---- unbraced multi-digit exponent: silently grades as a different value.
    // `y^10` is `y^1` followed by a literal `0`, so the answer evaluates to
    // zero and the learner who types the correct `y^{10}` is marked wrong.
    // Self-grading cannot catch this — the answer is compared against itself,
    // and a correct `answerDisplay` hides it from visual review too.
    if (params.answer && /\^\d{2,}/.test(params.answer)) {
      const shown = params.answer.match(/\S*\^\d{2,}\S*/)[0];
      err(index, `${where}: answer ${JSON.stringify(shown)} has an unbraced multi-digit exponent — TeX reads \`^10\` as \`^1\` followed by \`0\`, so it grades as a different value; write y^{10}`);
    }
    // ---- unbraced multi-digit radicand: the same defect under a radical.
    // `\sqrt17` is `\sqrt1` followed by `7` — TeX takes one token — so it
    // renders √1·7 and grades as 7; a KC 07-12 key shipped it (Precalculus
    // knowledge checks re-review, October 12, 2026). Page math is read below.
    if (params.answer && UNBRACED_MULTI_DIGIT_RADICAND.test(params.answer)) {
      const shown = params.answer.match(UNBRACED_MULTI_DIGIT_RADICAND)[0];
      err(index, `${where}: answer ${JSON.stringify(shown)} has an unbraced multi-digit radicand — TeX reads \`\\sqrt17\` as \`\\sqrt1\` followed by \`7\`, so it renders and grades as a different value; write \\sqrt{17}`);
    }
    if (/\\ne(?:q)?\b/.test(params.answer || '')) {
      err(index, `${where}: answer is a true/false statement (contains \\neq) — ungradeable; ask for a value or use multiplechoice`);
    }
    for (const name of ['question', 'answerDisplay', 'hint']) {
      if (/\bTry\s+It(?:s)?\s+\d+(?:\.\d+)+(?:\s*\([a-z]\))?[.:]?/i.test(params[name] || '')) {
        err(index, `${where}: ${name} contains a print-source “Try It” label — keep the source number in working notes, not the learner-facing component`);
      }
    }
    if (/\bsimplif(?:y|ied)(?:\s+if\s+possible)?\s*[:;,.-]?\s*(?:\([abc]\)|[abc]\)|[ⓐⓑⓒ])/iu.test(q)) {
      err(index, `${where}: standalone fill-in retains a print part label after “Simplify” — remove the label or split a true multipart exercise`);
    }
    if (PART_LABEL_A.test(q) && PART_LABEL_B.test(q)) err(index, `${where}: question looks multi-part ("(a)…(b)") — split into one exercise per part`);
  }

  // ---- multiplechoice shortcode rules --------------------------------------
  const graphAnswerIndexes = [];
  const textKeyPositions = [];
  for (const { params, inner, index, end, closed } of multiplechoices) {
    if (!closed) continue; // the unclosed-shortcode rule above already named it
    const q = params.question || '';
    if (!q.trim()) err(index, 'multiplechoice: missing non-empty question');
    if (isTextbookPage && !(params.hint || '').trim()) {
      err(index, `multiplechoice (${q.slice(0, 40)}…): regular-section exercise is missing a hint`);
    }
    for (const name of ['question', 'hint']) {
      if (/\bTry\s+It(?:s)?\s+\d+(?:\.\d+)+(?:\s*\([a-z]\))?[.:]?/i.test(params[name] || '')) {
        err(index, `multiplechoice (${q.slice(0, 40)}…): ${name} contains a print-source “Try It” label — keep the source number in working notes`);
      }
    }
    // …nor gives it by its place (choice-note.mjs; December 29, 2026: 9.1 of
    // Anatomy and Physiology named "option b" under an item keyed at b).
    const keyPlaceInNote = (at, count) => {
      const under = noteUnder(mediaSrc, end);
      const named = under && at >= 0 ? keyPlaceNamed(under.text, at, count) : null;
      if (named) err(under.index, `multiplechoice (${q.slice(0, 40)}…): the Source note under the item says ${JSON.stringify(named)}, and that is the place of the option the item keys — a note names only the SOURCE's keyed option by its place; where the page replaced that option in its own place, quote the source's option and say the page does not print it`);
      // …nor, of two options, the place of the other one as a key (25.5 of
      // Anatomy and Physiology, the same day: "The source keys the second
      // option" under a true-or-false item keyed "true").
      const ofTwo = under && !named ? sourceKeyPlaceOfTwo(under.text, count) : null;
      if (ofTwo) err(under.index, `multiplechoice (${q.slice(0, 40)}…): the Source note under the item says ${JSON.stringify(ofTwo)}, and the item has two options — the place of the source's key there gives the page's; say that the source's key is one the section's text contradicts and that the page keys the other option, and name neither`);
    };
    if (params.mode === 'graph') {
      if (params.answerIndex == null || params.answerIndex === '') {
        err(index, 'multiplechoice(graph): missing answerIndex');
      } else if (!/^\d+$/.test(params.answerIndex)) {
        err(index, `multiplechoice(graph): answerIndex must be a nonnegative integer, got ${JSON.stringify(params.answerIndex)}`);
      } else {
        const opts = inner.split('===OPT===').filter((s) => s.trim());
        if (opts.length < 2) err(index, 'multiplechoice(graph): at least two options are required');
        if (Number(params.answerIndex) >= opts.length) err(index, `multiplechoice(graph): answerIndex ${params.answerIndex} but only ${opts.length} option(s)`);
        graphAnswerIndexes.push({ index, n: Number(params.answerIndex) });
        keyPlaceInNote(Number(params.answerIndex), opts.length);
        // Every option is a spec JSON object, validated exactly like an
        // apfigure body; its kind rides inside the JSON. The prerendered
        // <svg> form was retired when the last twelve were converted.
        opts.forEach((opt, optIndex) => {
          const block = opt.trim();
          if (!block.startsWith('{')) {
            err(index, `multiplechoice(graph) option ${optIndex}: must be a graph-core spec JSON object — prerendered <svg> options are no longer accepted; author the option spec-first`);
            return;
          }
          for (const problem of figureSpecErrors(block, undefined)) {
            err(index, `multiplechoice(graph) option ${optIndex}: ${problem}`);
          }
        });
      }
    } else {
      const opts = inner.split('\n').map((s) => s.trim()).filter(Boolean);
      if (opts.length < 2) err(index, 'multiplechoice: at least two non-empty options are required');
      if (opts.length >= 3 && opts.includes((params.answer || '').trim())) {
        textKeyPositions.push({ index, n: opts.indexOf(params.answer.trim()), options: opts.join('\n') });
      }
      if (new Set(opts).size !== opts.length) err(index, 'multiplechoice: duplicate options are not allowed');
      if (!(params.answer || '').trim()) {
        err(index, 'multiplechoice: missing non-empty answer');
      } else if (opts.length && !opts.includes(params.answer)) {
        err(index, `multiplechoice: answer ${JSON.stringify(params.answer.slice(0, 40))} is not one of the options (exact string match required)`);
      }
      // A Source note directly under the item is read beside it — by a
      // learner and by the blind solver — so it never prints the key. A
      // re-key note names the source's option by POSITION ("the source
      // keys the first option"), says the page keys a different option,
      // and leaves the naming and the reasoning to the footer (October 27,
      // 2026: 19.2, 19.5, 22.1, and 22.2 had printed the house key under
      // the item, and 22.1's note named a neighbour's key).
      const key = normalizeText(params.answer || '');
      const note = noteUnder(mediaSrc, end);
      if (key && note && ` ${normalizeText(note.text)} `.includes(` ${key} `)) {
        err(note.index, `multiplechoice (${q.slice(0, 40)}…): the Source note under the item prints its key ${JSON.stringify(params.answer.slice(0, 40))} — a note under a re-keyed item names the source's option by position only and says the page keys a different option; the naming clause and the reasoning go in the footer`);
      }
      keyPlaceInNote(opts.indexOf(params.answer), opts.length);
      // An option renders as Markdown text with `$…$` math, so TeX outside a
      // math span prints raw (`\cos^3\theta-…` on Precalculus 7.2–7.4 until
      // October 5, 2026; no gate read the built options).
      for (const opt of opts) {
        const outside = opt.replace(/(^|[^\\])\$(?:[^$\\]|\\.)*\$/g, '$1');
        if (/\\[A-Za-z]|\^|_\{/.test(outside)) {
          err(index, `multiplechoice: option ${JSON.stringify(opt.slice(0, 40))} has TeX outside \`$…$\` and renders raw — wrap the math (and the matching \`answer\`) in \`$…$\``);
        }
      }
    }
    if (PART_LABEL_A.test(q) && PART_LABEL_B.test(q)) err(index, `multiplechoice (${q.slice(0, 40)}…): question looks multi-part — split it`);
  }
  // The infinity legend marks a SET, never an answer: where regrouping by
  // objective leaves it only on the items keyed `\infty` or `-\infty`, the
  // sentence itself says "this one is infinite" (Calculus Volume 1 Section
  // 2.3, December 13, 2026: three groups). The set a learner sees is the
  // Practice group, so in a group holding any infinite-keyed fill-in, every
  // fill-in that asks a limit carries the legend. A table-cell item ("Enter
  // entry b, the value at …") names a limit and asks a functional value, so
  // it owes none (`docs/subjects/calculus.md`, rulings 2 and 5). The other
  // half of ruling 2 (Derek, December 29, 2026): a group with no infinite key
  // carries no legend, and in the body only an infinite key carries it.
  const isInfiniteKey = (sc) => /^[+-]?\\infty$/.test((sc.params.answer || '').replace(/\s+/g, ''));
  const legendWithoutInfinity = (q, why) => `fillin (${q.slice(0, 40)}…): the stem ends with the legend "${OUTCOME_LEGEND}", and ${why} — take the legend out: it offers an infinite answer where none is asked for (docs/subjects/calculus.md, ruling 2)`;
  const practiceAt = gradedBlock(mediaSrc)?.[0] ?? -1;
  if (practiceAt >= 0) {
    const groupStarts = gradedGroupStarts(mediaSrc);
    const groupOf = (index) => groupStarts.filter((start) => start <= index).length;
    const inPractice = fillins.filter((sc) => sc.closed !== false && sc.index > practiceAt && groupOf(sc.index) > 0);
    const infiniteGroups = new Set(inPractice
      .filter(isInfiniteKey)
      .map((sc) => groupOf(sc.index)));
    for (const sc of inPractice) {
      const q = sc.params.question || '';
      if (infiniteGroups.has(groupOf(sc.index)) && /\\lim(?![a-zA-Z])/.test(q) && !/\bEnter entry\b/.test(q) && !q.includes(OUTCOME_LEGEND)) {
        err(sc.index, `fillin (${q.slice(0, 40)}…): a limit fill-in in a Practice group that holds an infinite key ends with the legend "${OUTCOME_LEGEND}" — on the infinite items alone the legend gives their answers away`);
      }
    }
    for (const sc of inPractice) {
      const q = sc.params.question || '';
      if (q.includes(OUTCOME_LEGEND) && !infiniteGroups.has(groupOf(sc.index))) err(sc.index, legendWithoutInfinity(q, 'no key of its Practice group is infinite'));
    }
  }
  for (const sc of fillins) {
    const q = sc.params.question || '';
    if (sc.closed !== false && (practiceAt < 0 || sc.index < practiceAt) && q.includes(OUTCOME_LEGEND) && !isInfiniteKey(sc)) err(sc.index, legendWithoutInfinity(q, `its key is ${sc.params.answer}`));
  }
  // Options are shown in the order written — nothing shuffles them — so a
  // page whose every free-order multiple choice lists its key first is
  // answered by position (Calculus Volume 1 Section 2.4, December 13, 2026:
  // five of five). Counted over multiple choices of three or more options
  // whose option list no other item of the page repeats: a closed class asked
  // again and again in one order (continuous / removable / jump / infinite)
  // has an order of its own and its key moves with the mathematics.
  const freeOrder = textKeyPositions.filter((item) => textKeyPositions.filter((other) => other.options === item.options).length === 1);
  if (freeOrder.length >= 4 && new Set(freeOrder.map((item) => item.n)).size === 1) {
    err(freeOrder[0].index, `all ${freeOrder.length} multiplechoice(s) with their own option lists put the key in position ${freeOrder[0].n + 1} — vary the correct position (options are shown in the order written)`);
  }
  if (graphAnswerIndexes.length >= 2 && new Set(graphAnswerIndexes.map((x) => x.n)).size === 1) {
    err(graphAnswerIndexes[0].index, `all ${graphAnswerIndexes.length} graph multiplechoice(s) use answerIndex=${graphAnswerIndexes[0].n} — vary the correct position`);
  }
  // A section that asks the learner to DRAW graphs also asks them to
  // RECOGNIZE one: recognizing a correct graph among plausible wrong ones is
  // a distinct skill from producing it. Two or more graphplots is the
  // threshold — a section with a lone graphplot barely covers graphing and
  // is not the unit to protect a skill in (eleven sections carry exactly
  // one). Knowledge Checks are cumulative assessments, not sections, and are
  // exempt (docs/subjects/math.md, "Graph production and recognition").
  if (isRegularSection && graphplots.length >= 2 && !multiplechoices.some((sc) => sc.closed && sc.params.mode === 'graph')) {
    err(graphplots[0].index, `section has ${graphplots.length} graphplot exercises but no mode="graph" multiplechoice — a section that asks the learner to draw graphs also asks them to recognize one (docs/subjects/math.md, "Graph production and recognition")`);
  }

  // ---- graphplot shortcode rules -------------------------------------------
  for (const { params, inner, index, closed } of graphplots) {
    if (!closed) continue; // the unclosed-shortcode rule above already named it
    for (const name of ['question', 'answerDisplay', 'hint']) {
      if (/\bTry\s+It(?:s)?\s+\d+(?:\.\d+)+(?:\s*\([a-z]\))?[.:]?/i.test(params[name] || '')) {
        err(index, `graphplot: ${name} contains a print-source “Try It” label — keep the source number in working notes`);
      }
    }
    if (!(params.question || '').trim()) err(index, 'graphplot: missing non-empty question');
    if (isTextbookPage && !(params.hint || '').trim()) {
      err(index, 'graphplot: regular-section exercise is missing a hint');
    }
    if (!params.ariaLabel) err(index, 'graphplot: missing ariaLabel — describe the empty grid in prose');
    try {
      const cfg = parseGraphPlotConfig(inner.trim(), params.snap || 1);
      // The component hands this grid to buildGraph outside its own error
      // message, so a key or a value the engine refuses must fail here.
      buildGraph({ ...cfg.grid, ariaLabel: params.ariaLabel || 'A grid.' });
      // Corpus policy, not an engine limit: a two-point line (or vertex-plus-
      // one parabola) can be gamed from the answer display without engaging
      // the graph, so authored line and quadratic exercises must ask for at
      // least three placed points (`plotPoints: 3` or more). Systems and
      // asymptote sets are exempt — plotPoints does not exist on their
      // members, and an asymptote's equation is derived from the function in
      // the prompt rather than restated by it, so two points per member is
      // the honest ask.
      if ((cfg.mode === 'line' || cfg.mode === 'quadratic')
        && (cfg.answer.plotPoints ?? 2) < 3) {
        err(index, `graphplot: a ${cfg.mode} answer must ask for at least three placed points — add "plotPoints": 3 (or more) to the answer`);
      }
    } catch (error) {
      err(index, `graphplot: ${error.message}`);
    }
  }

  // ---- context references must resolve ------------------------------------
  // "The graph above", "according to the table", "shown below": the answer
  // ledger binds such an exercise to the nearest apfigure, mediafigure,
  // inline SVG, Markdown table, or image in that direction, so that editing
  // the figure re-hashes the exercise. A reference that resolves to nothing
  // is a stem pointing at something the page does not have — a reader
  // cannot re-derive the answer, and the ledger cannot bind it. A graphplot
  // is never the target: it is a key the learner draws, not a figure.
  {
    const exercisesOnPage = [...fillins, ...multiplechoices, ...graphplots, ...textins, ...selfchecks, ...sortbins]
      .map((sc, i) => ({ ...sc, kind: ['fillin', 'multiplechoice', 'graphplot', 'textin', 'selfcheck', 'sortbins'][[fillins, multiplechoices, graphplots, textins, selfchecks, sortbins].findIndex((list) => list.includes(sc))] }));
    const blocks = figureLikeBlocks(mediaSrc, { exerciseSpans: exercisesOnPage });
    for (const sc of exercisesOnPage) {
      let reference = referencesContext(sc);
      // "Using the <name> graph above" (Precalculus 1.2, December 4, 2026)
      // binds only where its name picks out one block; where it picks none
      // the item is read as before the form was read, and this check says
      // what it said then.
      if (reference && /^(?:using|use|from|refer to|according to|based on) (?:the|this) /i.test(reference.phrase) && !dependencyOf(sc, blocks, reference)) {
        reference = referencesContext(sc, { legacy: true });
      }
      // A picture named by what it shows ("the figure of the speed
      // distributions of the noble gases above") binds nothing, by design,
      // when its name cannot tell it from its neighbours
      // (exercise-context.mjs, `namedFigure`): the page lacks it only when
      // no picture at all stands above the item.
      const namedPicture = reference && reference.direction === 'above'
        && /^(?:the|this) (?:figure|photograph|photo|diagram|chart|graph|image|drawing|illustration|micrograph) of /i.test(reference.phrase)
        && blocks.some((block) => block.kind !== 'table' && block.end <= sc.index);
      // …and in the book being written that is itself the defect: the item
      // is bound to no picture, so the blind solver is handed none. The name
      // is written in words the picture's description says (Chemistry 9.5's
      // "the noble gases" named a graph whose description says only Xe, Kr,
      // Ar, Ne, and He). Ten items cleared and the check turned on, December
      // 1, 2026; the finished books hold four such names and keep them.
      // Physics has it from its first page (December 23, 2026).
      if (namedPicture && bookProfileOf(filename) !== null && namedPictureUnbound(sc, blocks, reference)) {
        err(sc.index, `${sc.kind} ("${(sc.params.question || '').slice(0, 50)}"): "${reference.phrase}" names a picture by what it shows, but its words single out no one picture above it, so the item is bound to none — write the name in words that picture's description says (its alt, extended description, caption, or file name; two words at least), and where several pictures say them all, in words only its file name or its alt's first sentence says`);
      }
      if (reference && !namedPicture && !dependencyOf(sc, blocks, reference)) {
        err(sc.index, `${sc.kind} ("${(sc.params.question || '').slice(0, 50)}"): "${reference.phrase}" names a figure, graph, or table, but no apfigure, mediafigure, inline <svg>, Markdown table, or image sits ${reference.direction} it on the page — a reader (and the answer ledger) cannot tell what it depends on; state what the item needs in the stem, or add the figure`);
      }
    }
  }

  // ---- textin shortcode rules -----------------------------------------------
  // The word counterpart of fillin: grading lives in check-text.mjs
  // (normalized exact match, no math), so the hazards it cannot catch by
  // self-grading are caught here — a text field has no spoken-math name, a
  // multi-word "answer" is really a sentence not a term, an accept member
  // that collides with the answer after normalization hides a duplicate, and
  // an answer printed inside its own question is a retype hazard the same
  // way a fillin's is.
  for (const { params, index } of shortcodes(mediaSrc, 'textin')) {
    const where = `textin (${(params.question || '?').slice(0, 40)}…)`;
    const q = params.question || '';
    const answer = params.answer || '';
    if (!q.trim()) err(index, 'textin: missing non-empty question');
    if (!answer.trim()) err(index, `${where}: missing non-empty answer`);
    for (const name of ['question', 'answer', 'accept', 'hint']) {
      const value = params[name];
      if (value !== undefined && UNESCAPED_DOLLAR_RE.test(value)) {
        err(index, `${where}: ${name} must not contain \`$\` math — a text field has no spoken-math name; use multiplechoice for a prompt that needs math`);
      }
    }
    // A chemical formula or equation (answerForm) is not a word: the word
    // count, the plural fold, and the hyphen fold below do not describe it.
    // check-chem.mjs says whether the key reads one way and, for an
    // equation, whether it balances in atoms and charge in lowest terms —
    // which is also how a source key that does not balance is found.
    if (params.answerForm !== undefined) {
      const problem = answer.trim() ? chemKeyProblem(answer, params.answerForm, params.accept || '') : null;
      if (problem) err(index, `${where}: ${problem}`);
      continue;
    }
    const members = [];
    // The answer is what a learner is asked to produce, so it stays short (4
    // words). An accept member may run to 7: it exists to credit the full
    // form of a correct answer ("central dogma of molecular biology",
    // "major histocompatibility complex class I"), which a 4-word cap on
    // accepts marked wrong (September 23, 2026).
    if (answer.trim()) members.push({ raw: answer, norm: normalizeText(answer), label: `answer ${JSON.stringify(answer)}`, cap: 4 });
    for (const raw of (params.accept || '').split('|')) {
      if (!raw) continue;
      members.push({ raw, norm: normalizeText(raw), label: `accept member ${JSON.stringify(raw)}`, cap: 7 });
    }
    for (const member of members) {
      if (!member.norm) {
        err(index, `${where}: ${member.label} is empty after normalization`);
        continue;
      }
      // A compound's name with a Stock numeral is counted in its PRINTED
      // words: "tris(ethylenediamine)chromium(III) nitrate" (19.2's printed
      // 31(e)) is two, where the normalized "tris ethylenediamine chromium
      // iii nitrate" splits at every parenthesis into five.
      // So is an organic compound's name: "3,3-dibromo-2-iodopentane" is one
      // word, "butyl ethyl ether" three, though its locants and hyphens
      // normalize to spaces (20.1, December 10, 2026).
      const words = /\((?:I|II|III|IV|V|VI|VII|VIII)\)/.test(member.raw) || isOrganicName(member.raw.trim())
        ? member.raw.trim().split(/\s+/) : member.norm.split(' ').filter(Boolean);
      if (words.length > member.cap) {
        err(index, `${where}: ${member.label} is ${words.length} words — keep ${member.cap === 4 ? 'a text answer' : 'an accept member'} to ${member.cap} words or fewer`);
      }
      // check-text splits accept on `|` only, so accept="a, b" is ONE member
      // that matches nothing a learner would plausibly type — and with short
      // items the joined member stays under 4 words, so the rule above never
      // fires. The one legitimate comma is a digit group ("10,000"), which
      // has digits on both sides.
      if (/(?<!\d),|,(?!\d)/.test(member.raw)) {
        err(index, `${where}: ${member.label} contains a comma — accept is |-separated (a|b|c); a comma-joined list is one member, not alternates`);
      }
    }
    for (let i = 0; i < members.length; i += 1) {
      for (let j = i + 1; j < members.length; j += 1) {
        if (members[i].norm && members[i].norm === members[j].norm) {
          err(index, `${where}: ${members[j].label} normalizes the same as ${members[i].label} — remove the duplicate`);
        }
      }
    }
    // An older name of the keyed compound is not a second name for it
    // (Chemistry 2e Section 2.7 calls "ferrous chloride" naming "largely
    // abandoned"): the grader answers it with its own message
    // (check-text.mjs `gradeText`, older-names.mjs), and listing it in
    // `accept` would grade it Correct before that message is ever reached.
    // The lint asks the grader's own question (`isOlderName`): with this
    // member taken out of the accepted set, would the grader read it as an
    // older name of the key or of another member? That folds plurals,
    // hyphens and parentheticals exactly as grading does, so "ferrous ions"
    // beside "iron(II) ion" is caught, while "chromic acid" beside a key it
    // does not translate to is left alone.
    const answerRaw = members.find((member) => member.label.startsWith('answer '))?.raw ?? '';
    for (const member of members) {
      if (member.label.startsWith('answer ')) continue;
      const others = members.filter((other) => other !== member);
      const otherAccept = others.filter((other) => !other.label.startsWith('answer ')).map((other) => other.raw).join('|');
      if (!isOlderName(member.raw, answerRaw, { accept: otherAccept })) continue;
      const systematic = systematicName(member.norm);
      const named = others.find((other) => checkText(systematic, other.raw) === 'correct') ?? others[0];
      if (named) {
        err(index, `${where}: ${member.label} is an older name of ${named.label} — the grader already answers it "That is an older name", so remove it (an out-of-date name is not an accepted answer)`);
      }
    }
    // The same for a Greek-prefix name of a keyed metal compound ("titanium
    // tetrachloride" beside "titanium(IV) chloride"): the grader answers it
    // with its own message (check-text.mjs `gradeText`, prefix-names.mjs),
    // which an accept member would pre-empt by grading it Correct. A
    // molecular compound's prefix name is its key, and is never reached here.
    for (const member of members) {
      if (member.label.startsWith('answer ')) continue;
      const others = members.filter((other) => other !== member);
      const otherAccept = others.filter((other) => !other.label.startsWith('answer ')).map((other) => other.raw).join('|');
      if (!isPrefixName(member.raw, answerRaw, { accept: otherAccept })) continue;
      err(index, `${where}: ${member.label} is a Greek-prefix name of the keyed metal compound — the grader already answers it "That name counts the atoms with Greek prefixes", so remove it (the item asks for the ionic name)`);
    }
    // And for the keyed name without its Roman numeral ("iron chloride"),
    // or with the charge as an ordinary number ("iron(2) chloride"): the
    // grader says which is missing or miswritten, and an accept member would
    // grade the name Correct with no charge shown.
    for (const member of members) {
      if (member.label.startsWith('answer ')) continue;
      const otherAccept = members.filter((other) => other !== member && !other.label.startsWith('answer ')).map((other) => other.raw).join('|');
      const problem = numeralProblem(member.raw, answerRaw, { accept: otherAccept });
      if (!problem) continue;
      err(index, `${where}: ${member.label} is the keyed name ${problem === 'missing' ? 'without its Roman numeral' : 'with its charge as an ordinary number'} — the grader already answers it with its own message, so remove it (the numeral is part of the name)`);
    }
    // The grader folds the regular plural BOTH ways (check-text.mjs
    // `foldedForms`: form + s / + es, and a regular-plural-shaped form minus
    // its s / sibilant es), so an accept member that IS the plural or the
    // singular of the answer or of another kept member grades nothing the
    // item did not already grade. Plural direction landed September 6, 2026
    // (582 members stripped); singular direction September 22, 2026. An
    // irregular form (`hypotheses`, `septa`, `bacteria`/`bacterium`,
    // `mosquito` for `mosquitoes`) is not a fold and stays listed. Members
    // are checked in order against the answer and the members kept so far,
    // so a mutually-folding pair (`receptor|receptors` beside another key)
    // flags only the second, never both.
    const keptMembers = members.filter((member) => member.label.startsWith('answer '));
    for (const member of members) {
      if (member.label.startsWith('answer ')) continue; // the key itself is never redundant
      const covering = keptMembers.find((other) => foldedForms(other.norm).includes(member.norm));
      if (!covering) {
        keptMembers.push(member);
        continue;
      }
      const relation = pluralFolds(covering.norm).includes(member.norm) ? 'plural' : 'singular';
      err(index, `${where}: ${member.label} is the regular ${relation} of ${covering.label} — grading already folds a trailing s/es both ways, so remove it (an irregular plural or singular still needs listing)`);
    }
    // The grader also reads every hyphen as NOTHING (check-text.mjs
    // `closedForm`, October 27, 2026), so `fore-gut` grades for `foregut`
    // and `semi-conservative` for `semiconservative` — a member that is
    // the hyphenated or closed respelling of the answer or of a kept member
    // (under the same plural folds) is dead weight.
    const closedKept = [];
    for (const member of members) {
      const closed = closedForm(member.raw);
      const covering = closedKept.find((other) => other.closed === closed || foldedForms(other.closed).includes(closed));
      if (!covering || member.label.startsWith('answer ')) {
        closedKept.push({ ...member, closed });
        continue;
      }
      if (covering.norm === member.norm || foldedForms(covering.norm).includes(member.norm)) continue; // the normalized rules above already named it
      err(index, `${where}: ${member.label} is the hyphenated or closed respelling of ${covering.label} — grading already folds a hyphen to a space AND to nothing, so remove it`);
    }
    // Every spelling the grader will take — the members and their folded
    // plurals and singulars — is a retype hazard if the prompt prints it.
    const graded = members.flatMap((member) => [
      member,
      ...foldedForms(member.norm).map((norm) => ({
        norm,
        label: `${member.label}'s ${pluralFolds(member.norm).includes(norm) ? 'plural' : 'singular'} ${JSON.stringify(norm)}`,
      })),
    ]);
    const qNorm = normalizeText(q);
    for (const member of graded) {
      if (member.norm && containsWholeWordRun(qNorm, member.norm)) {
        err(index, `${where}: ${member.label} appears as a whole-word run in the question (normalized) — a learner can pass by retyping the prompt`);
      }
    }
    // The hint is one click away and is read by exactly the learner who does
    // not know the answer, so a hint that prints the answer or an accept
    // member is the same retype hazard as a question that does (22.5's
    // "The section abbreviates this process BNF" beside accept="BNF").
    const hintNorm = normalizeText(params.hint || '');
    for (const member of graded) {
      if (member.norm && containsWholeWordRun(hintNorm, member.norm)) {
        err(index, `${where}: ${member.label} appears as a whole-word run in the hint (normalized) — a hint that prints the answer is a retype hazard; reword it`);
      }
    }
    if (isTextbookPage && !(params.hint || '').trim()) {
      err(index, `${where}: regular-section exercise is missing a hint`);
    }
  }
  // Nor does the attribution footer print one: it stands on the page the
  // item is answered on (footer-text-key.mjs, December 24, 2026).
  for (const hit of footerTextKey(mediaSrc, filename)) err(hit.index, hit.message);
  // …nor states the key of a multiple choice, corrected or not (footer-choice-key.mjs, December 29, 2026).
  for (const hit of footerChoiceKey(mediaSrc)) err(hit.index, hit.message);

  // ---- selfcheck shortcode rules ---------------------------------------------
  // No key at all — the model answer is the paired inner content — so the
  // rules here are structural: the paired body is non-empty, none of the
  // graded-shortcode params leaked in from a copy-paste, and regular
  // sections still get a hint.
  for (const { params, inner, index, closed } of shortcodes(mediaSrc, 'selfcheck')) {
    const where = `selfcheck (${(params.question || '?').slice(0, 40)}…)`;
    if (!(params.question || '').trim()) err(index, 'selfcheck: missing non-empty question');
    if (!closed) continue; // the unclosed-shortcode rule above already named it
    if (!inner.trim()) err(index, `${where}: needs a non-empty model answer as its inner content`);
    // Rubric checkpoints: an optional `===CHECKS===` line splits the inner
    // content into the model answer and 2–6 check-off clauses ("Did your
    // answer mention: …"). Clauses are derived from the model answer (which
    // verify-source-keys holds to the source solution), so each must be
    // covered by the model part's own words — a checkpoint that brings new
    // words is a new claim in disguise.
    const checkParts = inner.split(/^[ \t]*===CHECKS===[ \t]*$/m);
    // Chemistry's bar and, since December 23, 2026, Physics': each clause a
    // verbatim run of the model answer's words (tools/lib/rubric-run.mjs).
    const rubricIsWordRun = bookProfileOf(filename) !== null;
    // One line of prose with no sentence end inside it: a full stop, question
    // mark, or exclamation mark followed by a capital, a quotation mark, a
    // bracket, or math opens a second sentence ("e.g. the" does not).
    // A `*Source note:*` paragraph inside the answer is the site's word on the
    // source, not a point the learner makes, and is not counted (Physics 1's
    // 7.3 and 7.4, December 27, 2026).
    const isOneSentence = (model) => {
      const lines = model.split(/\n[ \t]*\n/).filter((block) => !/^\s*\*Source note:\*/.test(block)).join('\n').split('\n').map((line) => line.trim()).filter(Boolean);
      return lines.length === 1 && !/[.!?]["”’)]*\s+(?=[\p{Lu}"“‘(\[$\\*_])/u.test(lines[0]);
    };
    // Every regular-section selfcheck carries a rubric — the corpus was clean
    // (663 of 663) before this became unconditional, so it is a rule, not a
    // retrofit. A Knowledge Check selfcheck needs one too: with no hint
    // (quizzes never have them) and no key, the rubric is the only thing that
    // makes the item self-gradable. A fragment outside any section (a doc
    // example) is exempt.
    if (checkParts.length === 1 && (isTextbookPage || isKnowledgeCheck)) {
      err(index, `${where}: selfcheck requires rubric checkpoints — add a ===CHECKS=== line with 2–6 clauses of the model answer`);
    }
    if (checkParts.length > 2) {
      err(index, `${where}: more than one ===CHECKS=== line — one model answer, one checkpoint list`);
    } else if (checkParts.length === 2) {
      const modelPart = checkParts[0];
      if (!modelPart.trim()) err(index, `${where}: the model answer above ===CHECKS=== is empty`);
      const checkpoints = checkParts[1].split('\n').map((line) => line.trim()).filter(Boolean);
      // One clause is a rubric where the model answer is one sentence
      // (December 9, 2026, Derek): an answer that makes one point was being
      // split in two to reach the count ("accomplished by contraction" / "of
      // abdominal muscles", Anatomy and Physiology 25.2), or padded with a
      // clause that repeats the stem (20.1). A model answer of two or more
      // sentences still takes two.
      const fewest = isOneSentence(modelPart) ? 1 : 2;
      if (checkpoints.length < fewest || checkpoints.length > 6) {
        err(index, `${where}: ${checkpoints.length} checkpoint(s) below ===CHECKS=== — a rubric is 2–6 clauses, or one clause where the model answer is one sentence`);
      }
      for (const checkpoint of checkpoints) {
        const cut = cutAtSum(checkpoint, modelPart);
        if (cut) {
          err(index, `${where}: checkpoint ${JSON.stringify(checkpoint)} is half of a sum — the model answer states it with ${JSON.stringify(cut)} and the rest, so the clause carries the whole statement, "A is B ${cut} C"`);
        }
        const misset = UNESCAPED_DOLLAR_RE.test(checkpoint) ? clauseMathProblem(checkpoint, modelPart) : null;
        if (misset) {
          err(index, `${where}: checkpoint ${JSON.stringify(checkpoint)} must not contain \`$\` math — ${misset}`);
        } else if (/<[a-z][a-z0-9]*(\s[^>]*)?>/i.test(checkpoint)) {
          // Checkpoint labels rendered as PLAIN TEXT until December 10,
          // 2026, so a raw tag printed as literal tag soup — caught on a
          // rendered crop of 19.1's Hardy-Weinberg rubric (p<sup>2</sup>
          // printed verbatim). A label is now inline Markdown (italics
          // render), and the rule stands as written: a Unicode glyph (p²) or
          // a reworded clause; the model answer above may keep its HTML.
          err(index, `${where}: checkpoint ${JSON.stringify(checkpoint)} contains a raw HTML tag — a checkpoint is a checkbox label that takes Markdown italics and no tags, so use a Unicode glyph or reword`);
        } else if (rubricIsWordRun) {
          // Chemistry 2e (November 15, 2026, Derek): a checkpoint is COPIED
          // from the model answer, a run of its words — never reworded, and
          // never two runs joined over the words between them ("this amount
          // is worthless" from "This amount cannot be weighed by ordinary
          // balances and is worthless"). The overlap bar below let 15 such
          // clauses through in chapters 2–7. The model answer is read as it
          // prints (`$m_l$` is the checkpoint's "mₗ"), so notation is not a
          // rewording; a sign is read, so "δ−" cannot be copied as "δ+".
          // The life-sciences books keep the overlap bar: their compressed
          // clauses were measured and ruled sound on September 21, 2026.
          if (!isWordRun(checkpoint, modelPart)) {
            err(index, `${where}: checkpoint ${JSON.stringify(checkpoint)} is not a run of the model answer's words — copy the clause from the model answer (capitals, punctuation, and the plain-text spelling of its math aside); do not reword it, and do not join two runs over the words between them`);
          }
        } else if (phraseCoverage(rubricCoverageText(checkpoint), rubricCoverageText(modelPart)) < 0.8) {
          err(index, `${where}: checkpoint ${JSON.stringify(checkpoint)} is not covered by the model answer's own words — a checkpoint restates a clause of the model answer, never adds one`);
        }
      }
    }
    if (isTextbookPage && !(params.hint || '').trim()) {
      err(index, `${where}: regular-section exercise is missing a hint`);
    }
  }

  // ---- sortbins shortcode rules --------------------------------------------
  // Categorize-into-bins. The config is parsed through the REAL parser
  // (parseSortbinsConfig — the same module the <sort-bins> component runs),
  // so a config the browser would reject fails here, not on the reader's
  // screen; the structural rules (bin/item bounds, ownership caps, the
  // interleave rule that keeps the no-JS shell's authored order from
  // leaking the key) all live in that parser. The rules HERE are the ones
  // only the page context can judge: params, hints, `$`, giveaway words,
  // and the blank-line separation every block-level custom element needs.
  // The config is read from the RAW source, not mediaSrc: Markdown's
  // indented-code masking blanks 4-space-indented lines, and a pretty-printed
  // JSON config's item lines are exactly that — the mask ate 10.5's seven
  // items and reported an empty array. Masking preserves offsets, so the raw
  // inner is found by the same opening-tag index; a documentation-masked
  // example never reaches this loop because the iterator runs over mediaSrc.
  const sortbinsRawInner = new Map();
  for (const sc of shortcodes(src, 'sortbins')) sortbinsRawInner.set(sc.index, sc.inner);
  for (const { params, inner, index, end, closed } of sortbins) {
    if (!closed) continue; // the unclosed-shortcode rule above already named it
    const rawInner = sortbinsRawInner.get(index) ?? inner;
    const where = `sortbins (${(params.question || '?').slice(0, 40)}…)`;
    if (!(params.question || '').trim()) err(index, 'sortbins: missing non-empty question');
    if ([params.question, params.hint, rawInner].some((v) => UNESCAPED_DOLLAR_RE.test(v || ''))) {
      err(index, `${where}: sortbins must not contain \`$\` math — labels become button names, and a button has no spoken-math name`);
    }
    if (isTextbookPage && !(params.hint || '').trim()) {
      err(index, `${where}: regular-section exercise is missing a hint`);
    }
    try {
      const cfg = parseSortbinsConfig(rawInner.trim());
      // Giveaway rule — textin's answer-in-question hazard in bin form: a
      // bin label's content word printed on an item label hands the learner
      // that item's assignment (or a misdirection) without engaging the
      // material.
      for (const bin of cfg.bins) {
        const whole = normalizeText(bin);
        const words = whole.split(' ').filter((w) => w.length > 3);
        // The length filter skips stopwords inside a multi-word bin label;
        // a bin whose whole label is one short token ("A", "AB", "CNS") is
        // still a giveaway when an item prints it (Anatomy and Physiology
        // 18.6's ABO chart, October 25, 2026).
        if (!whole.includes(' ') && whole && !words.includes(whole)) words.push(whole);
        for (const item of cfg.items) {
          const label = normalizeText(item.label);
          for (const word of words) {
            if (containsWholeWordRun(label, word)) {
              err(index, `${where}: bin ${JSON.stringify(bin)} word ${JSON.stringify(word)} appears in item ${JSON.stringify(item.label)} — a bin word printed on an item gives its assignment away; reword the item`);
            }
          }
        }
      }
    } catch (error) {
      err(index, `sortbins: ${error.message}`);
    }
    // <sort-bins> is a block-level custom element like <ap-figure>: without
    // a blank line on each side Goldmark keeps it inside the surrounding
    // paragraph and pulls the following shortcode in as inline HTML too —
    // the defect that silently destroyed three precalculus exercises.
    const beforeSrc = mediaSrc.slice(0, index);
    const afterSrc = mediaSrc.slice(end);
    if (beforeSrc.trim() !== '' && !/\n[ \t]*\n[ \t]*$/.test(beforeSrc)) {
      err(index, 'sortbins: needs a blank line BEFORE it — without one the exercise is parsed as inline HTML inside the previous paragraph');
    }
    if (afterSrc.trim() !== '' && !/^[ \t]*\n[ \t]*\n/.test(afterSrc)) {
      err(index, "sortbins: needs a blank line AFTER it — without one it swallows the following shortcode into its paragraph and that exercise's markup is destroyed");
    }
  }

  // ---- mediafigure shortcode rules -------------------------------------------
  // The ONLY sanctioned file-backed image path. The shortcode template
  // itself refuses to build against a missing manifest/entry (errorf), but
  // the lint has to catch that before Hugo ever runs, and adds checks the
  // template does not: alt length, alt-vs-caption distinctness, and the
  // eager flag's shape.
  for (const { params, inner, index, closed } of shortcodes(mediaSrc, 'mediafigure')) {
    if (!closed) continue; // the unclosed-shortcode rule above already named it
    const src = (params.src || '').trim();
    const alt = (params.alt || '').trim();
    const caption = inner.trim();
    const where = `mediafigure (${src || '?'})`;
    if (!src) {
      err(index, 'mediafigure: missing non-empty src');
    } else {
      const parts = src.split('/');
      if (parts.length !== 2 || !parts[0] || !parts[1]) {
        err(index, `${where}: src must be "<book>/<stem>"`);
      } else {
        const [book, stem] = parts;
        const manifest = mediaManifestFor(book);
        if (!manifest) {
          err(index, `${where}: no media manifest data/media/${book}.json — run \`npm run source:media\` first`);
        } else if (!manifest.figures || !manifest.figures[stem]) {
          err(index, `${where}: ${JSON.stringify(stem)} is not in data/media/${book}.json — run \`npm run source:media\` to vendor it`);
        }
      }
    }
    if (!alt) {
      err(index, `${where}: missing non-empty alt`);
    } else if (alt.length > 600) {
      err(index, `${where}: alt is ${alt.length} characters — keep it to 600 or fewer`);
    } else if (caption && alt.replace(/\s+/g, ' ').trim().toLowerCase() === caption.replace(/\s+/g, ' ').trim().toLowerCase()) {
      err(index, `${where}: alt is identical to the caption after whitespace/case normalization — alt must describe the image, not repeat the caption`);
    }
    // alt and longdesc are attribute text: a screen reader voices an HTML tag
    // inside them as tag soup (39.4 shipped `P<sub>O₂</sub>` in an alt). Write
    // the plain form instead ("oxygen partial pressure (PO₂)"). A bare `>` is
    // fine — "MIC >32 µg/mL" is legitimate alt text, and the build audit
    // matches tags quote-aware (`openTagRe`) so it no longer truncates there.
    for (const field of ['alt', 'longdesc']) {
      const value = params[field];
      if (value && /<[a-z][^>]*>/i.test(value)) {
        err(index, `${where}: ${field} contains an HTML tag — alt/longdesc are plain text, spell the markup out (e.g. "PO₂" for P<sub>O₂</sub>)`);
      }
    }
    if (params.eager !== undefined && params.eager !== 'true') {
      err(index, `${where}: eager must be "true" (or omitted)`);
    }
    if (params.kind !== undefined && !["photo", "diagram"].includes(params.kind)) {
      err(index, `${where}: kind must be "photo" or "diagram" (or omitted to take the manifest's guess)`);
    }
  }

  // ---- a figure's anchor, and the item that links it ------------------------
  // A mediafigure may carry an `id`, so that an item lower on the page that
  // reads the figure links it (Physics 1.1's four items on the table of
  // orders of magnitude, December 24, 2026). The id is lower-case words
  // joined by hyphens and one of a kind on its page; a stem's same-page link
  // names the id of a figure that stands above the item. The build's link
  // check would catch a dead fragment too, but only after Hugo has run.
  {
    const anchors = [];
    for (const { params, index, closed } of shortcodes(mediaSrc, 'mediafigure')) {
      if (!closed || params.id === undefined) continue;
      const where = `mediafigure (${(params.src || '?').trim()})`;
      if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(params.id)) {
        err(index, `${where}: id ${JSON.stringify(params.id)} must be lower-case words joined by hyphens, as in id="orders-of-magnitude"`);
      } else if (anchors.some((anchor) => anchor.id === params.id)) {
        err(index, `${where}: id ${JSON.stringify(params.id)} is already another figure's on this page — an anchor is one of a kind`);
      } else {
        anchors.push({ id: params.id, index });
      }
    }
    for (const sc of [...fillins, ...multiplechoices, ...graphplots, ...textins, ...selfchecks, ...sortbins]) {
      for (const link of (sc.params.question || '').matchAll(/\]\(#([^)\s]*)\)/g)) {
        if (!anchors.some((anchor) => anchor.id === link[1] && anchor.index < sc.index)) {
          err(sc.index, `("${(sc.params.question || '').slice(0, 50)}"): the link (#${link[1]}) names no mediafigure id above the item on this page — give the figure it reads id="${link[1]}", or take the link off`);
        }
      }
    }
  }

  // ---- a figure answering the item beside it -------------------------------
  // Microbiology 2.3 shipped an Art Connection mediafigure whose alt named
  // every part ("the rotating turret (2)…") that the selfcheck directly
  // below it asked the learner to label — the figure did the item's work for
  // it. "Directly below" is load-bearing: only whitespace between the
  // figure's closing tag and the next interactive shortcode counts as
  // adjacent, so a figure with a paragraph of its own commentary before the
  // item is untouched.
  {
    const interactiveShortcodes = [
      ...fillins.map((s) => ({ ...s, kind: 'fillin' })),
      ...multiplechoices.map((s) => ({ ...s, kind: 'multiplechoice' })),
      ...textins.map((s) => ({ ...s, kind: 'textin' })),
      ...selfchecks.map((s) => ({ ...s, kind: 'selfcheck' })),
      ...sortbins.map((s) => ({ ...s, kind: 'sortbins' })),
    ].sort((a, b) => a.index - b.index);
    for (const { params, index, end, closed } of shortcodes(mediaSrc, 'mediafigure')) {
      if (!closed) continue; // the unclosed-shortcode rule above already named it
      const next = interactiveShortcodes.find((s) => s.index >= end);
      if (!next) continue;
      if (mediaSrc.slice(end, next.index).trim()) continue; // something sits between them
      // alt + longdesc ONLY, never the paired caption: the caption is a
      // sentence the author already wrote ABOUT this figure, so it shares
      // topic vocabulary with an adjacent item on the same fact by design —
      // measured against the full corpus, folding the caption in caught
      // "carbon" beside a carbon-isotope selfcheck and "a downstream
      // cellular response" beside its own multiplechoice, neither one the
      // verbatim-labeling hazard this rule exists to catch (which lives in
      // the accessibility text, read by nobody who can already see the
      // image). Held to alt/longdesc alone, the corpus is clean.
      const figText = normalizeText(`${params.alt || ''} ${params.longdesc || ''}`);
      const where = `mediafigure (${(params.src || '?').trim()})`;
      // A one-word "answer" (`answer="Water"`) or one-word checkpoint
      // (`no`) is common enough in ordinary prose about the same topic that
      // it matches the alt/longdesc of an unrelated figure by chance — the
      // corpus carried both. The genuine hazard is always a multi-word
      // phrase (a named part, a full checkpoint clause), so a one-word
      // member proves nothing and is skipped.
      const isMultiWord = (s) => normalizeText(s).split(' ').filter(Boolean).length >= 2;
      // A choice among a figure's own printed labels, "Pulley 1" to "Pulley
      // 5" (Physics 1 5.6's traction leg, December 27, 2026): an alt states
      // the labels a figure prints, and must, since the options name them.
      // Read only where every option is one noun with a number or a letter
      // after it, and only where the alt names another option too: an alt
      // that names the keyed one alone singles it out, and is still a leak.
      const labelsPrinted = (answer, inner, printed) => {
        const options = String(inner ?? '').split('\n').map((line) => normalizeText(line)).filter(Boolean);
        const parts = options.map((option) => /^(\p{L}[\p{L} ]*) (\d{1,2}|\p{L})$/u.exec(option));
        return options.length >= 2 && parts.every((part) => part && part[1] === parts[0][1])
          && options.some((option) => option !== normalizeText(answer) && containsWholeWordRun(printed, option));
      };
      if (next.kind === 'textin') {
        // An equation field's accept members are equations, not words
        // (November 30, 2026): searched for as equations, either way round.
        const equationField = next.params.answerForm === 'equation';
        const members = [next.params.answer, ...(equationField ? [] : (next.params.accept || '').split('|'))].filter(Boolean).filter(isMultiWord);
        const printedMember = equationField ? equationMemberPrinted(`${params.alt || ''}\n${params.longdesc || ''}`, next.params) : null;
        if (printedMember) {
          err(index, `${where}: its alt/longdesc prints the answer of the item directly below it (${JSON.stringify(printedMember.member)}, ${printedMember.norm}) — describe what is shown, never what the item asks for`);
        }
        for (const member of printedMember ? [] : members) {
          if (containsWholeWordRun(figText, normalizeText(member))) {
            err(index, `${where}: its alt/longdesc prints the answer of the item directly below it (${JSON.stringify(member)}) — describe what is shown, never what the item asks for`);
            break;
          }
        }
      } else if (next.kind === 'multiplechoice') {
        const answer = next.params.answer;
        if (answer && isMultiWord(answer) && containsWholeWordRun(figText, normalizeText(answer)) && !labelsPrinted(answer, next.inner, figText)) {
          err(index, `${where}: its alt/longdesc prints the answer of the item directly below it (${JSON.stringify(answer)}) — describe what is shown, never what the item asks for`);
        }
      } else if (next.kind === 'selfcheck' && next.closed) {
        // `phraseCoverage`, the rubric-checkpoint helper used everywhere
        // else in this file, is a bag-of-words score: it asks whether the
        // checkpoint's words are ALL somewhere in the reference text, not
        // whether they say the same thing in the same order. A model
        // answer is written FROM its checkpoints, so that bag is exactly
        // right there — but here the reference is a figure's own alt/
        // longdesc, which describes everything the figure shows, and a
        // checkpoint on the same figure inevitably shares its nouns
        // ("carbon", "Golgi apparatus", "Class Mammalia") without the
        // figure having stated the checkpoint's actual claim. Measured
        // against the corpus, phraseCoverage — at any threshold up to and
        // including 100% — read a multi-row taxonomy longdesc as "printing"
        // a checkpoint about which two rows a pair of animals share, when
        // the longdesc never says any such thing; only a `containsWholeWordRun`
        // demand — the checkpoint's own clause verbatim, in order, the same
        // bar the textin/multiplechoice branches above already hold
        // themselves to — told the genuine labeling hazard (a checkpoint
        // copied straight out of the alt) apart from ordinary shared
        // vocabulary, and left the corpus clean.
        const checkParts = next.inner.split(/^[ \t]*===CHECKS===[ \t]*$/m);
        if (checkParts.length === 2) {
          const checkpoints = checkParts[1].split('\n').map((l) => l.trim())
            .filter(Boolean).filter((c) => normalizeText(c).split(' ').filter(Boolean).length >= 3);
          for (const checkpoint of checkpoints) {
            if (containsWholeWordRun(figText, normalizeText(checkpoint))) {
              err(index, `${where}: its alt/longdesc prints the answer of the item directly below it (${JSON.stringify(checkpoint)}) — describe what is shown, never what the item asks for`);
              break;
            }
          }
        }
      }
    }
  }

  // ---- apfigure shortcode rules --------------------------------------------
  // Spec-first static figures. The shortcode ships the spec JSON to the
  // <ap-figure> renderer verbatim, so the lint builds every spec through the
  // REAL geometry engine: a spec the browser would reject (bad bounds, an
  // unknown curve kind, a zero radius) fails here, not on the reader's
  // screen. smoothCurves carries the same freeform acknowledgment the
  // data-spec rule demands of pasted figures — the engine enforces it, and
  // the catch below names the fix.
  for (const { params, inner, index, end, closed } of shortcodes(mediaSrc, 'apfigure')) {
    if (!closed) continue; // the unclosed-shortcode rule above already named it
    for (const problem of figureSpecErrors(inner.trim(), params.kind || 'graph')) {
      err(index, `apfigure: ${problem}`);
    }
    // `<ap-figure>` is a custom element, so Goldmark does NOT treat it as an
    // HTML block the way it treated the pasted `<div class="ap-figure">` this
    // shortcode replaces. Without a blank line on each side the figure stays
    // INSIDE the surrounding paragraph, and every shortcode that follows it up
    // to the next blank line is pulled in as inline HTML too — the browser
    // then re-parents their `<div>`s out of the `<p>`, leaving empty
    // `<fill-in>` / `<multiple-choice>` hosts whose connectedCallback throws
    // and whose exercise never renders. Three exercises were silently lost
    // this way when precalculus 3.7's figures were converted.
    // Nothing but whitespace on that side means the file edge, which needs no
    // separator: there is no paragraph there to merge with.
    const before = mediaSrc.slice(0, index);
    const after = mediaSrc.slice(end);
    if (before.trim() !== '' && !/\n[ \t]*\n[ \t]*$/.test(before)) {
      err(index, 'apfigure: needs a blank line BEFORE it — without one the figure '
        + 'is parsed as inline HTML inside the previous paragraph');
    }
    if (after.trim() !== '' && !/^[ \t]*\n[ \t]*\n/.test(after)) {
      err(index, 'apfigure: needs a blank line AFTER it — without one the figure '
        + 'swallows the following shortcode into its paragraph and that '
        + "exercise's markup is destroyed");
    }
  }

  // ---- attribution footer: no run-machinery language -----------------------
  // The `<small>` footer's `Changes:` clause names the correction made to
  // the shipped page — never where it was found, filed, or reviewed.
  // "logged as an erratum," "reported to the parent," "logged in the
  // ledger," "flagged for the parent's adjudication," and "orchestrator"
  // describe this run's own process, not the page; five of eleven authors
  // in the chapters 13-14 wave hid a dropped exercise behind exactly this
  // kind of sentence, and no other gate caught it. See
  // docs/briefs/anatomy-physiology/checker.md §6 and docs/subjects/life-sciences.md's
  // footer guidance. The playbook's own sanctioned phrase for a locally
  // written item, "disclosed in the ledger" (never "logged"), is
  // unaffected — this only trips on a bare `logged`, a `reported`/`flagged`
  // aimed at "the parent", `errata log`, or `orchestrator`. The chapters
  // 21-22 wave got three more run-machinery phrases past the lint — "media
  // fetch"/"media pull" (the parent's media step, not the page), "parent
  // notes" (the scratchpad file) — plus "run facts" (the parent's prep
  // document) and "Part C" (the parent's decisions section) naming this
  // run's own prep artifacts. Since September 23, 2026 (Derek, after the
  // Biology 21-25 re-review) the footer also never says THAT a defect was
  // reported or which erratum records it: "reported as a source defect",
  // "also reported", "reported below", "(erratum 414)", "errata 185–188"
  // were swept from 200+ pages; the footer states the correction and why.
  const FOOTER_MACHINERY = /\blogged\b|\breported\s+(?:as|below|here|for)\b|\b(?:also|and|each|both|three|four)\s+reported\b|\berrat(?:um|a)\s+\d|\(errat(?:um|a)\)|\bbook's errata\b|\bthe erratum\b|\breported\s+(?:to|for)\s+the\s+(?:parent|errata)\b|\bfor\s+the\s+parent\b|\bflagged\b.{0,25}\bparent\b|\berrata log\b|\borchestrator\b|\bmedia (?:fetch|pull)\b|\bparent notes\b|\brun facts\b|\bPart C\b/gi;
  // Footers and inline Source notes are the two reader-facing places a
  // correction is disclosed; both must name the correction, not the log.
  for (const m of mediaSrc.matchAll(/<small>[\s\S]*?<\/small>|\*Source note:\*[^\n]*|\*\(Source note:[\s\S]*?\)\*/g)) {
    const block = m[0];
    for (const hit of block.matchAll(FOOTER_MACHINERY)) {
      // "Part C" is the parent's decisions section; "part c." is an exercise's.
      if (/^part c$/i.test(hit[0]) && hit[0] !== 'Part C') continue;
      const quoteStart = Math.max(0, hit.index - 30);
      const quoteEnd = Math.min(block.length, hit.index + hit[0].length + 30);
      const quote = block.slice(quoteStart, quoteEnd).replace(/\s+/g, ' ').trim();
      err(m.index + hit.index, `footer or Source note names run machinery (${JSON.stringify(quote)}); state the correction, not where it is logged`);
    }
  }

  // ---- a Source note between a paragraph and the figure it introduces ---------
  // "A body fact corrected against an outside source … takes its note
  // directly after the corrected paragraph — or directly after the figure or
  // table, when the paragraph introduces one" (docs/subjects/chemistry.md,
  // "Source defects and Source notes"). Three Chemistry runs put the note
  // between "The figure below shows …" and the figure, and a fix checker
  // caught it each time (2.1–2.4, 2.7, chapter 4); a fourth, 1.6's note on
  // 273.15, stood from the pilot until November 14, 2026. The rule's shape is
  // mechanical: a paragraph that points at what is below, then a
  // `*Source note:*` paragraph, then the figure or table. A reference page is
  // exempt: an appendix's note is about the table it stands over.
  if (!isAppendixPage) {
    // Plain paragraphs between note and figure too: measured November 30,
    // 2026 with 2 hits (9.1's latitude note above the pressure-units table's
    // title; 9.3's Susan Solomon note in its callout), both moved after their
    // table and photograph the same day, and the form turned on.
    for (const hit of sourceNotesBeforeFigure(mediaSrc)) {
      err(hit.index, `a Source note stands between a paragraph that points at the figure or table below (${JSON.stringify(hit.pointer.slice(-60))}) and that figure or table${hit.between ? `, ${hit.between} plain paragraph${hit.between === 1 ? '' : 's'} before it` : ''} — put the note directly after the figure or table`);
    }
  }

  // ---- an item shortcode set off by blank lines (itemsNotSetOff) -----------
  for (const hit of itemsNotSetOff(mediaSrc)) {
    err(hit.index, `${hit.kind} touches the block ${hit.side} it with no blank line between — Markdown then wraps both in one <p> and the component never initialises (14.2); leave a blank line ${hit.side} the shortcode${hit.kind === 'followup' ? ' (the followup as a whole; items inside it may touch)' : ''}`);
  }

  // ---- empty Media callout ---------------------------------------------------
  // OpenStax's "Access these online resources for additional instruction and
  // practice with ..." box is only its link list; the pages omit the links, so
  // a callout holding a `**Media.**` paragraph with no link promises resources
  // that are not there.
  for (const m of mediaSrc.matchAll(/\{\{< callout\b[^>]*>\}\}\n(\*\*Media\.\*\*[\s\S]*?)\{\{< \/callout >\}\}/g)) {
    if (!m[1].includes('](')) {
      err(m.index, "empty Media callout: the source's online-resource links are omitted, so remove the box");
    }
  }

  // ---- attribution footer: one phrase per kind of item (Chemistry, Physics) -
  // docs/subjects/chemistry.md "The footer": "multiple-choice items",
  // "fill-ins", "text-recall items", "formula text-recall items",
  // "equation text-recall items", "rate-law text-recall items",
  // "expression text-recall items" (a mass-action expression's field, 12.6),
  // "schematic text-recall items" (a cell schematic's field, 17.2),
  // "condensed-formula text-recall items" (20.1), "nuclear-equation
  // text-recall items" (a nuclear equation's field, 21.2: the kind of
  // equation hyphenated before "text-recall", as the condensed formula's is),
  // "self-checks", "sort-into-bins items". Nine footers of chapters 1, 2, and
  // 4 — the pilot's, and pages written before the rule — said "multiple
  // choices", "recall items (textin)", and "formula items" until the
  // consistency pass of November 14, 2026. The hyphenated adjective ("a
  // multiple-choice stem") is not an item's name and is left alone.
  // Physics (December 23, 2026) has the five kinds with no chemical field, and
  // its message names only those.
  if (bookProfileOf(filename) !== null) {
    const kinds = subjectOf(filename) === 'physics'
      ? '"multiple-choice items", "fill-ins", "text-recall items", "self-checks", "sort-into-bins items"'
      : '"multiple-choice items", "fill-ins", "text-recall items", "formula text-recall items", "equation text-recall items", "rate-law text-recall items", "expression text-recall items", "schematic text-recall items", "condensed-formula text-recall items", "nuclear-equation text-recall items", "self-checks", "sort-into-bins items"';
    // A rate law's field (12.3) is a "rate-law text-recall item", as an
    // equation's is an "equation text-recall item": never "rate-law items",
    // "rate law items", or "rate law text-recall items".
    const ITEM_KIND_SLIP = /\bmultiple choices?\b|\(textin\)|(?<!text-)\brecall items?\b|(?<!text-recall )\bformula items?\b|\brate[- ]law items?\b|\brate law text-recall items?\b|\bmass[- ]action (?:text-recall )?items?\b|(?<!text-recall )\bexpression items?\b|\b(?:cell[- ])?schematic items?\b|\bcell[- ]schematic text-recall items?\b|\bcell text-recall items?\b|\bnuclear(?:[- ]equations?)? items?\b|\bnuclear(?: equation)? text-recall items?\b|(?<!-)\bequation text-recall items? \(nuclear\)/g;
    for (const m of mediaSrc.matchAll(/<small>This\b[\s\S]*?<\/small>/g)) {
      for (const hit of m[0].matchAll(ITEM_KIND_SLIP)) {
        err(m.index + hit.index, `footer names a kind of item as ${JSON.stringify(hit[0])} — the footer has one phrase per kind: ${kinds}`);
      }
    }
  }

  // ---- attribution footer: last thing on the page ---------------------------
  // The `<small>This … adapted from …</small>` footer closes the page. The
  // Microbiology Knowledge Check for chapters 21-26 shipped from September
  // 20 to 24, 2026 with its footer between Chapter 24 and Chapter 25 (an
  // assembly splice), so two chapters of questions rendered below the
  // attribution; no gate noticed (re-review, September 24, 2026).
  {
    const footers = [...src.matchAll(/<small>This\b/g)];
    if (footers.length > 1) err(footers[1].index, 'a second attribution footer (`<small>This …`) — a page carries exactly one, at the end');
    if (footers.length) {
      const close = src.indexOf('</small>', footers[footers.length - 1].index);
      if (close >= 0 && src.slice(close + '</small>'.length).trim()) {
        err(close, 'content follows the attribution footer — the `<small>` footer must be the last thing on the page');
      }
    }
  }

  // ---- a bracketed formula read as a Markdown link ------------------------
  // `[Co(en)₃](ClO₄)₃` is, to Markdown, the link text "Co(en)₃" pointing at
  // "ClO₄": the page prints a blue "Co(en)₃" and drops the brackets and the
  // perchlorate. Chemistry 2e's Appendix G has four such salts; the answer
  // gates read the same characters either way, and only the built site's
  // link check saw them (November 10, 2026). A destination with a subscript
  // digit in it is never a URL.
  for (const m of mediaSrc.matchAll(/(?<!\\)\[[^\]\n]*\]\(([^)\s]*[₀-₉][^)\s]*)\)/g)) {
    err(m.index, `Markdown reads ${JSON.stringify(m[0])} as a link to ${JSON.stringify(m[1])} — set the formula in \\ce: $\\ce{[Co(en)3](ClO4)3}$`);
  }
  // Dollars are the site's only math delimiters (hugo.toml). `\[…\]` and
  // `\(…\)` are escaped brackets and print as brackets, so a complex may be
  // written `\[Co(NH₃)₆\]Cl₂`; TeX between them prints as its own source.
  // Until December 26, 2026 they were delimiters too, and Appendix G's
  // twenty-one complexes ran together as centred italics (the Chemistry
  // review of December 24, 2026, #821).
  for (const m of mediaSrc.matchAll(/(?<!\\)\\(?:\[((?:(?!\n\s*\n)[^$])*?)\\\]|\(((?:(?!\n\s*\n)[^$])*?)\\\))/g)) {
    if (/\\[A-Za-z]|[\^_]/.test(m[1] ?? m[2])) {
      err(m.index, `${JSON.stringify(m[0])} is not math on this site and prints as typed — write inline math in $…$ and a display in $$…$$`);
    }
  }

  // ---- attribution footer: present and real --------------------------------
  // Every book page — a section, a Knowledge Check, a chapter `_index.md` —
  // closes on a `<small>` attribution that links the OpenStax source page
  // and the Creative Commons license. All 802 shipped footers (October 16,
  // 2026) carry `OpenStax`, a `](https://openstax.org/books/…)` link and a
  // `creativecommons.org/licenses/` link, and the shortest is 322
  // characters; their openings vary ("This section is adapted from", "This
  // knowledge check is drawn from", "Adapted from", "This page adapts"),
  // so the rule checks the content, not the first words. Anatomy and
  // Physiology chapter 8 reached verify-section green with its footer still
  // the scaffold placeholder `<small>FOOTER</small>` — the "last thing on
  // the page" rule above keys on `<small>This` and never saw it.
  {
    const isChapterIndex = /[/\\]content[/\\][^/\\]+[/\\][^/\\]+[/\\][^/\\]+[/\\]_index\.md$/i
      .test(filename.replace(/^\.?[/\\]?/, '/'));
    if (isTextbookPage || isKnowledgeCheck || isChapterIndex || isAppendixPage) {
      const smalls = [...mediaSrc.matchAll(/<small>([\s\S]*?)<\/small>/g)];
      const last = smalls.at(-1);
      const body = last ? last[1].trim() : '';
      const missing = [];
      if (!/OpenStax/.test(body)) missing.push('the name OpenStax');
      if (!/\]\(https:\/\/openstax\.org\/books\/[^)\s]+\)/.test(body)) missing.push('a `](https://openstax.org/books/…)` link to the source page');
      if (!/\]\(https:\/\/creativecommons\.org\/licenses\/[^)\s]+\)/.test(body)) missing.push('a `](https://creativecommons.org/licenses/…)` license link');
      if (body.length < MIN_FOOTER_CHARS) missing.push(`at least ${MIN_FOOTER_CHARS} characters (it has ${body.length})`);
      // A missing footer is a claim about a whole PAGE, so — like the
      // missing-Practice rule — it is made only where leading frontmatter
      // marks one; a snippet or another rule's test case has no footer
      // without that being a defect. A `<small>` that is present is judged
      // wherever it appears.
      if (!last) {
        if (/^---\r?\n/.test(src)) err(src.length, 'page has no attribution footer — close it with `<small>This section is adapted from [Book, Section N.M](https://openstax.org/books/…) by …, © OpenStax, licensed under [CC BY …](https://creativecommons.org/licenses/…). Changes: ….</small>`');
      } else if (missing.length) {
        err(last.index, `the last \`<small>\` (${JSON.stringify(body.slice(0, 40))}) is not an attribution footer — it lacks ${missing.join(', ')}; write the real footer (a placeholder such as \`<small>FOOTER</small>\` never ships)`);
      }
    }
  }

  // ---- attribution footer: the book's own license --------------------------
  // The name and the address the source lock gives for the page's book
  // (footer-license.mjs, December 23, 2026).
  for (const hit of footerLicense(mediaSrc, filename)) err(hit.index, hit.message);

  // ---- Knowledge Check page rule -------------------------------------------
  if (isKnowledgeCheck) {
    for (const m of src.matchAll(/\bhint="/g)) {
      err(m.index, 'hint on a Knowledge Check — quizzes never have hints; delete the attribute');
    }
    // A self-check's stem asks the one question. A sentence after it that
    // opens "Say …" lists what to say, which prints the rubric's outline
    // (Chemistry Knowledge Check 7, December 12, 2026: five stems across
    // three authors, and one on the landed check for chapters 16–17).
    if (bookProfileOf(filename) !== null) {
      for (const m of src.matchAll(/\{\{<\s*selfcheck\s+question="([^"]*)"/g)) {
        if (/[.?!][”’)]*\s+Say\s/.test(m[1])) {
          err(m.index, 'self-check stem lists what to say ("… Say …") — on a Knowledge Check the stem asks the one question; the rubric holds the outline');
        }
      }
    }
    // A check of these books has no figure (physics.md, "Knowledge Checks":
    // an example whose data stand in its drawing is not used). Physics' rule,
    // held on Chemistry too, whose seven checks carry none (December 26, 2026).
    if (bookProfileOf(filename) !== null) {
      for (const m of mediaSrc.matchAll(/\{\{<\s*(mediafigure|apfigure)\b|!\[[^\]]*\]\(|<(?:img|svg|figure)\b/g)) {
        err(m.index, `${m[1] ?? 'an image'} on a Knowledge Check — a check has no figure: an example that needs its drawing is not used`);
      }
    }
    // Every per-book Knowledge Check rule (the quota, the duplicate-stem
    // rule) is keyed by the page's book, and a scratch copy verified at a
    // path with no `content/<shelf>/<book>/` segment has none — it used to
    // pass with the profile silently unapplied. Loud instead: the author
    // mirrors the content path and gets the real rules.
    if (!bookKeyOf(filename)) {
      err(0, 'Knowledge Check page has no book key — its path must contain content/<shelf>/<book>/ (mirror it for a scratch copy) so the book\'s quota and duplicate-stem rules apply');
    }
    // A stem on a cumulative page has no referent but its `### N.M`
    // heading: "according to this section" points at nothing the learner
    // can see. The Unit 1 biology pilot's authors wrote eight such stems in
    // thirty (September 4, 2026); the math checks, sampled from Review
    // Exercises, carry none. Every book's Knowledge Check.
    // "the chapter on <topic>" followed by a link to the section meant
    // names its chapter and lands on it, so it is no bare referent (19.1's
    // worked example on electron configurations, re-asked on Chemistry
    // Knowledge Check 7, December 12, 2026). "this chapter", and "the
    // chapter on …" with no link, still point at nothing.
    const namedChapter = /^the\s+chapter\s+on\s+[^.?!()[\]]{3,120}\s\(\[Section \d+\.\d+ [^\]]+\]\(\/[^)\s]+\)\)/i;
    for (const item of practiceItems(mediaSrc)) {
      const referent = [...item.question.matchAll(/\b(?:this|the|that)\s+(?:section|chapter|module|page)\b/gi)]
        .find((m) => !namedChapter.test(item.question.slice(m.index)));
      if (referent) {
        err(item.index, `Knowledge Check ${item.kind} stem says ${JSON.stringify(referent[0])} — a cumulative page has no such referent; write the fact into the stem: ${JSON.stringify(item.question.slice(0, 70))}`);
      }
    }
  }

  // ---- Knowledge Check per-section quota (per book) -------------------------
  // The `knowledgeCheck` profile in BOOK_RULES; null means the book has no
  // quota. Biology's eight unit Knowledge Checks (September 4–5, 2026) are
  // the pages that carry one; the tests exercise the block on fixtures.
  const kcQuota = isKnowledgeCheck ? bookRules.knowledgeCheck : null;
  if (kcQuota) {
    for (const { index } of (kcQuota.fillins ? graphplots : [...fillins, ...graphplots])) {
      err(index, kcQuota.fillins
        ? 'graphplot on this book\'s Knowledge Check — its checks grade numbers and words (fillin, multiplechoice, textin, sortbins) and rubric\'d selfchecks only'
        : 'fillin/graphplot on a life-sciences Knowledge Check — this book grades words (multiplechoice, textin, sortbins) and rubric\'d selfchecks only');
    }
    const { min: quotaMin, max: quotaMax } = quotaBounds(kcQuota.perSection);
    const quotaWords = quotaMin === quotaMax ? `exactly ${quotaMin}` : `${quotaMin} to ${quotaMax}`;
    const sectionGroups = [...mediaSrc.matchAll(/^### +(\d+\.\d+)\b.*$/gm)]
      .map((m) => ({ index: m.index, end: m.index + m[0].length, id: m[1] }));
    // A section group ends at the next `###` OR the next `##` (chapter)
    // heading — otherwise a chapter's last section would swallow the next
    // chapter's first items.
    const boundaries = [...mediaSrc.matchAll(/^##{1,2} +\S/gm)].map((m) => m.index);
    const limitOf = (start) => boundaries.find((b) => b > start) ?? mediaSrc.length;
    const loose = practiceQuestions.find(({ index }) => !sectionGroups.length || index < sectionGroups[0].index);
    if (loose) {
      err(loose.index, 'Knowledge Check item sits above the first `### N.M` section heading — every item belongs to a section group');
    }
    for (const group of sectionGroups) {
      const limit = limitOf(group.end);
      const within = ({ index }) => index >= group.end && index < limit;
      const count = practiceQuestions.filter(within).length;
      if (count < quotaMin || count > quotaMax) {
        err(group.index, `Knowledge Check section \`### ${group.id}\` has ${count} item(s) — this book's quota is ${quotaWords} per section`);
      }
      if (autoGradedQuestions.filter(within).length < kcQuota.autoGraded) {
        err(group.index, `Knowledge Check section \`### ${group.id}\` has no auto-graded item (${kcQuota.fillins ? 'fillin, ' : ''}multiplechoice, textin, or sortbins) — a section of only selfchecks is not tested`);
      }
    }

    // ---- no stem duplicates a section Practice item -------------------------
    // The section pages already carry every source exercise, so a check
    // that re-asks one tests recall of the page, not the biology. The
    // section side comes from the caller's loader (tools/lib/practice-index.mjs
    // says what "the same item" means and why it is exact rather than a
    // similarity score); the check's own items are reduced by the same
    // function. No loader is an error, not a pass: a rule that silently
    // compares against nothing would let every duplicate through while
    // looking enforced.
    if (typeof options.loadPracticeIndex !== 'function') {
      err(0, 'Knowledge Check duplicate-stem rule cannot run: lintHugo was called without options.loadPracticeIndex (lint-all and verify-section supply it)');
    } else {
      let index = null;
      try {
        index = options.loadPracticeIndex(bookKeyOf(filename));
      } catch (error) {
        err(0, `Knowledge Check duplicate-stem rule cannot run: ${error.message}`);
      }
      // The index carries the book's other Knowledge Checks too (a sibling
      // unit check re-asking a stem is the same defect); the check under
      // lint is dropped by file name, so a scratch copy verified at a
      // mirrored path is not reported against the committed page of the
      // same range.
      const self = path.basename(filename);
      for (const item of index ? practiceItems(mediaSrc) : []) {
        const duplicates = duplicatesOf(index, item.signature).filter((hit) => path.basename(hit.file) !== self);
        if (!duplicates.length) continue;
        const [first] = duplicates;
        const more = duplicates.length > 1 ? ` and ${duplicates.length - 1} more` : '';
        const what = isKnowledgeCheckPage(first.file) ? 'an item on another Knowledge Check' : 'a section Practice item';
        err(item.index, `Knowledge Check ${item.kind} duplicates ${what} (${first.file} line ${first.line}${more}): ${JSON.stringify(item.question.slice(0, 80))} — write a fresh stem from the module; a fact may be re-asked with a different stem, a multiple choice with a different option set`);
      }
    }
  }

  return { errors };
}
