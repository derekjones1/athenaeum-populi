/**
 * One-command verification for a section page (Hugo edition).
 *
 *   node tools/verify/verify-section.mjs [--skip-lint] content/<subject>/<book>/<ch>/<sec>.md [...]
 *
 * Runs, per file:
 *   1. mechanical lints (tools/lint/lints.mjs, tools/lint/lints-leaks.mjs)
 *   2. KaTeX render of every $…$ / $$…$$ math run (catches broken LaTeX)
 *   3. every {{< fillin >}} answer through the REAL grader (check-answer.mjs):
 *      it must self-grade 'correct' under its own answerForm — a
 *      malformed, ungradeable, or mistagged answer fails here
 *   4. prop-math: question / hint / answerDisplay $…$ runs must render, no
 *      unpaired bare "$" (money must be \$)
 *   5. {{< multiplechoice >}} (text): answer must be one of the options
 *   6. {{< graphplot >}}: the config parses through the browser's own schema
 *   7. {{< textin >}}: answer and every accept member self-grade 'correct'
 *      through the word grader; {{< sortbins >}}: the config parses through
 *      the real parser and the keyed assignment grades 'correct'
 *   8. {{< selfcheck >}}: the inner model answer is present
 *   9. {{< mediafigure >}}: src resolves to a vendored manifest entry, alt
 *      is present
 *  10. the replay check (tools/verify/verify-replay.mjs), on this page: no
 *      number or formula an item's stem prints is accepted as its answer
 *
 * After the checks, a section page (one with a `## Practice` heading) prints
 * an informational `facts:` panel — figure/selfcheck/practice-item/graded-item/
 * key-term/cross-link counts — never a failure; compare it against the footer's
 * `Changes:` counts before reporting a discrepancy.
 *
 * Steps 1–2 are the pass `npm run lint` makes over the whole corpus, and step
 * 10 the one `npm run verify:replay` makes; verify-all passes `--skip-lint` so
 * neither runs twice. An author's per-page run keeps all three.
 *
 * For a page of a mapped book the last line names the two source gates this
 * command does not run.
 *
 * Exit 1 on any ✗, else `✓ N section(s) verified.` — every finding fails;
 * there is no non-failing tier.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join, normalize, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ce, checkAnswer, keyAsTyped, preprocess } from '../../assets/js/lib/math/check-answer.mjs';
import { parseGraphPlotConfig } from '../../assets/js/lib/math/graph-plot-config.mjs';
import { checkText } from '../../assets/js/lib/text/check-text.mjs';
import { checkSortbins, parseSortbinsConfig } from '../../assets/js/lib/text/check-sortbins.mjs';
import { lintHugo } from '../lint/lints.mjs';
import { lintLeaks } from '../lint/lints-leaks.mjs';
import { parseCliArgs } from '../lib/cli.mjs';
import { graderOptionsFor } from '../lib/grader-options.mjs';
import { renderMath } from '../lib/katex.mjs';
import { hasUnpairedDollar, maskCode, mathSpans, shortcodes } from '../lib/content.mjs';
import { loadPracticeIndexForBook } from '../lib/practice-index.mjs';
import { pageExercises } from './answer-ledger.mjs';
import { SOLVED_KINDS } from './solve-check.mjs';
import { replayPage } from './verify-replay.mjs';

// Failures go to stderr, like every other verifier in tools/: a caller that
// pipes stdout somewhere (or discards it) must still see why the run failed.
// Every message carries the CURRENT FILE: the `== file` headings go to
// stdout, so a caller that relays stdout and stderr separately (verify-all
// does) would otherwise detach errors from the file they belong to and send
// a maintainer to the wrong book. `verifySection` collects them for one page
// (the CLI below prints them; ruling-try.mjs reads them for a trial page).
let currentFile = '';
let problems = [];
const bad = (m) => {
  problems.push(m.includes(currentFile) ? m : `${currentFile}: ${m}`);
};

/**
 * Did the answer parse into something other than what it says?
 *
 * Self-grading catches an answer the engine calls INVALID. It cannot catch one
 * the engine calls valid after reading it as nonsense: the prescript notation
 * for permutations and combinations, `{}_5P_2`, parses as the product
 * `5 * "P_2" * _` — perfectly valid, and reflexively equal to itself, so it
 * sails through the self-grade. The exercise then ships accepting only that
 * literal spelling and marking the actual answer (20) wrong.
 *
 * The bare `_` symbol is the tell, and an unambiguous one: no legitimate
 * variable is named `_`, while genuine subscripted variables (`x_1`, `a_n`,
 * `v_0`) parse as single atomic symbols and never produce it. Verified across
 * all 6,016 authored fill-in answers, which yield zero bare-`_` parses.
 */
function parsedAsNonsense(latex) {
  let expr;
  try { expr = ce.parse(preprocess(latex)); } catch { return false; }
  let found = false;
  const walk = (node) => {
    if (!node || found) return;
    if (node.symbol === '_') { found = true; return; }
    (node.ops ?? []).forEach(walk);
  };
  walk(expr);
  return found;
}

function propMath(where, name, val) {
  if (val == null) return;
  if (hasUnpairedDollar(val)) {
    bad(`${where}: ${name} has an unpaired bare "$" — escape money as \\$: ${JSON.stringify(val.slice(0, 70))}`);
  }
  // A shortcode param is one logical line, so a span may cross a newline.
  for (const { tex } of mathSpans(val, { allowNewlines: true })) {
    try { renderMath(tex); }
    catch (e) { bad(`${where}: ${name} math "$${tex.slice(0, 40)}$" fails KaTeX — ${e.message.slice(0, 60)}`); }
  }
}

/**
 * The informational `facts:` panel for one section page, or `null` when the
 * page has no `## Practice` heading (a math or index page), nor a Chapter
 * Review page's `## Additional problems`, read as its Practice. Splits the page
 * at that heading so a body selfcheck (a Check Your Understanding) is
 * counted separately from a Practice-block one; every other count reads the
 * whole page (a figure can appear anywhere).
 */
function factsPanel(src, interactiveSrc) {
  const practiceIndex = src.search(/^##[ \t]+(?:Practice|Additional problems|Challenge problems)\b/m);
  if (practiceIndex === -1) return null;
  const bodySrc = interactiveSrc.slice(0, practiceIndex);
  const practiceSrc = interactiveSrc.slice(practiceIndex);

  const figures = [...shortcodes(interactiveSrc, 'mediafigure')];
  const byKind = new Map();
  const longdescStems = [];
  for (const { params: p } of figures) {
    const kind = p.kind || 'unspecified';
    byKind.set(kind, (byKind.get(kind) || 0) + 1);
    if ((p.longdesc || '').trim()) {
      const stem = (p.src || '').split('/').pop();
      if (stem) longdescStems.push(stem);
    }
  }
  // Spec figures are counted beside the media figures: a calculus page draws
  // every figure as an `apfigure`, and the panel read "figures 0" on it.
  const specFigures = [...shortcodes(interactiveSrc, 'apfigure')].length;
  const kindPart = [...byKind.entries()].map(([kind, n]) => `${kind} ${n}`).join(', ');
  const longdescPart = `longdesc ${longdescStems.length}`
    + (longdescStems.length ? `: ${longdescStems.join(', ')}` : '');

  const bodySelfchecks = [...shortcodes(bodySrc, 'selfcheck')].filter((sc) => sc.closed).length;
  const practiceSelfchecks = [...shortcodes(practiceSrc, 'selfcheck')].filter((sc) => sc.closed).length;
  const multiplechoice = [...shortcodes(practiceSrc, 'multiplechoice')].filter((sc) => sc.closed).length;
  const textin = [...shortcodes(practiceSrc, 'textin')].length;
  const sortbins = [...shortcodes(practiceSrc, 'sortbins')].filter((sc) => sc.closed).length;
  // Fill-ins too: a Chemistry page's Practice block is mostly numbers, and
  // its 1.6 author's footer tally had no line here to check against
  // (November 9, 2026). The body count is the worked examples' Check Your
  // Learning items.
  const fillin = [...shortcodes(practiceSrc, 'fillin')].length;
  const bodyFillins = [...shortcodes(bodySrc, 'fillin')].length;
  const practiceTotal = multiplechoice + textin + practiceSelfchecks + sortbins + fillin;

  // The items a blind solver is handed, body and Practice together: the kinds
  // and the identity `solve:emit` reads (two items of one hash are one
  // packet). A graphplot is graded and never emitted, so it is said beside it.
  const exercises = pageExercises(src);
  const graded = new Set(exercises.filter((exercise) => SOLVED_KINDS.includes(exercise.kind)).map((exercise) => exercise.hash)).size;
  const graphplots = exercises.filter((exercise) => exercise.kind === 'graphplot').length;

  const keyTerms = src.match(/\n##[ \t]+Key terms\b([\s\S]*?)(?=\n##[ \t]|$)/);
  const keyTermsCount = keyTerms ? (keyTerms[1].match(/^-\s+\*\*/gm) || []).length : 0;

  const crossLinks = [...src.matchAll(/\[[^\]]*\]\((\/[^)\s]*)\)/g)].length;

  const figurePart = figures.length
    ? `figures ${figures.length} (${kindPart}, ${longdescPart})`
    : 'figures 0';
  return `  facts: ${figurePart}, spec figures ${specFigures}, `
    + `body selfchecks ${bodySelfchecks}, `
    + (bodyFillins ? `body fillins ${bodyFillins}, ` : '')
    + `practice items ${practiceTotal} (multiplechoice ${multiplechoice}, textin ${textin}, `
    + `selfcheck ${practiceSelfchecks}, sortbins ${sortbins}${fillin ? `, fillin ${fillin}` : ''}), `
    + `graded items ${graded} (what solve:emit writes), `
    + (graphplots ? `graphplots ${graphplots}, ` : '')
    + `key terms ${keyTermsCount}, `
    + `selfchecks total ${bodySelfchecks + practiceSelfchecks} (each model answer read against its source solution or, where author-written, the module), `
    + `cross-links ${crossLinks}`;
}

/**
 * Every check above for one page's text `src`, judged as the page at path
 * `f` (the lints scope themselves by the path's book): its problems, each
 * one message, and its facts panel (or null).
 */
export function verifySection(src, f, { skipLint = false } = {}) {
  // A path is read by its segments (book, chapter, practice set), so it is
  // normalized first: `09-joints//02-…` names the same page as the clean path.
  if (f) f = normalize(f);
  currentFile = f;
  problems = [];
  const interactiveSrc = maskCode(src);

  if (!skipLint) {
    // 1. mechanical lints — every rule is an error, there is no warning level.
    //    The Knowledge Check duplicate-stem rule reads the book's section
    //    pages from `content/` under the working directory (so a scratch
    //    copy of a check at a mirrored path is compared with the real
    //    sections), through tools/lib/practice-index.mjs.
    lintHugo(src, f, { loadPracticeIndex: loadPracticeIndexForBook }).errors.forEach(bad);
    // The leak and notation rules (tools/lint/lints-leaks.mjs), in their own module.
    lintLeaks(src, f).errors.forEach(bad);

    // 2. body math
    for (const { tex, display } of mathSpans(src, { maskCode: true })) {
      try { renderMath(tex, { display }); }
      catch (e) {
        bad(display
          ? `display math fails KaTeX — ${e.message.slice(0, 70)}`
          : `inline math "$${tex.slice(0, 40)}$" fails KaTeX — ${e.message.slice(0, 60)}`);
      }
    }
  }

  // 3 + 4. fillin answers + prop math
  for (const { params: p } of shortcodes(interactiveSrc, 'fillin')) {
    const where = `fillin (${(p.question || '?').slice(0, 40)}…)`;
    if (p.answer != null) {
      let status;
      // Grading the authored answer under its own answerForm is what catches a
      // mistagged form: an answer that does not satisfy the shape it declares
      // is one no learner could ever submit, and it fails here rather than in
      // the browser.
      try { status = checkAnswer(keyAsTyped(p.answer, p.answerForm), p.answer, { mode: p.answerMode, form: p.answerForm, ...graderOptionsFor(f) }); } catch (e) { status = 'threw: ' + e.message.slice(0, 40); }
      if (status === 'form') {
        bad(`${where}: answer ${JSON.stringify(p.answer)} is not written in its own answerForm ${JSON.stringify(p.answerForm)} — the exercise would reject its own answer`);
      } else if (status !== 'correct') {
        bad(`${where}: answer ${JSON.stringify(p.answer)} does not self-grade 'correct' (got ${status}) — malformed/ungradeable`);
      } else if (parsedAsNonsense(p.answer)) {
        bad(`${where}: answer ${JSON.stringify(p.answer)} parses as a nonsense product, not the value it spells — the exercise would accept only this literal notation. Write the value the question asks for.`);
      }
      // An angle-valued answer under evaluated-trig alone is degree-spoofable:
      // the predicate only bans trig functions, and the engine reads ^\circ as
      // an exact conversion factor, so 40° grades correct against 2π/9. The
      // radians (or degrees) token is what pins the written unit.
      const forms = (p.answerForm || '').split(/\s+/).filter(Boolean);
      if (forms.includes('evaluated-trig') && !forms.includes('radians') && !forms.includes('degrees')
        && /\\pi\b/.test(p.answer || '')) {
        bad(`${where}: answer ${JSON.stringify(p.answer)} is an angle in radians but declares only evaluated-trig — a degree-marked spelling of the same number (e.g. 40^\\circ for 2\\pi/9) would grade correct. Declare answerForm="evaluated-trig radians".`);
      }
    }
    for (const name of ['question', 'hint', 'answerDisplay']) propMath(where, name, p[name]);
  }

  // 5. multiplechoice text answers
  for (const { params: p, inner, closed } of shortcodes(interactiveSrc, 'multiplechoice')) {
    if (!closed) continue; // the lint reports the unclosed tag by name
    propMath('multiplechoice', 'question', p.question);
    propMath('multiplechoice', 'hint', p.hint);
    if (p.mode !== 'graph' && p.answer != null) {
      const opts = inner.split('\n').map((s) => s.trim()).filter(Boolean);
      if (opts.length && !opts.includes(p.answer)) bad(`multiplechoice: answer ${JSON.stringify(p.answer)} is not one of the options`);
    }
  }

  // 6. graphplot configuration follows the same schema used in the browser.
  for (const { params: p, inner, closed } of shortcodes(interactiveSrc, 'graphplot')) {
    if (!closed) continue; // the lint reports the unclosed tag by name
    try { parseGraphPlotConfig(inner.trim(), p.snap || 1); }
    catch (e) { bad(`graphplot: ${e.message}`); }
    for (const name of ['question', 'hint', 'answerDisplay']) propMath('graphplot', name, p[name]);
  }

  // 7. textin answers — the word grader (check-text.mjs), not the math
  // grader: the answer and every `|`-separated accept member must self-grade
  // 'correct' against the answer, exactly like a fillin's answer must
  // self-grade against itself.
  for (const { params: p } of shortcodes(interactiveSrc, 'textin')) {
    const where = `textin (${(p.question || '?').slice(0, 40)}…)`;
    if (p.answer != null) {
      if (checkText(p.answer, p.answer, { accept: p.accept, form: p.answerForm, question: p.question || '' }) !== 'correct') {
        bad(`${where}: answer ${JSON.stringify(p.answer)} does not self-grade 'correct'`);
      }
      for (const member of (p.accept || '').split('|').filter(Boolean)) {
        if (checkText(member, p.answer, { accept: p.accept, form: p.answerForm, question: p.question || '' }) !== 'correct') {
          bad(`${where}: accept member ${JSON.stringify(member)} does not grade 'correct' against the answer`);
        }
      }
    }
    for (const name of ['question', 'hint']) propMath(where, name, p[name]);
  }

  // 7b. sortbins — config through the REAL parser (the same module the
  // <sort-bins> component and the lint run), and the keyed assignment must
  // round-trip the grader to 'correct', exactly like a fillin's answer
  // self-grades against itself.
  for (const { params: p, inner, closed } of shortcodes(interactiveSrc, 'sortbins')) {
    if (!closed) continue; // the lint reports the unclosed tag by name
    const where = `sortbins (${(p.question || '?').slice(0, 40)}…)`;
    try {
      const cfg = parseSortbinsConfig(inner.trim());
      const graded = checkSortbins(cfg.items.map((item) => item.bin), cfg);
      if (graded.status !== 'correct') {
        bad(`${where}: keyed assignment does not self-grade 'correct' (got ${graded.status})`);
      }
    } catch (e) { bad(`sortbins: ${e.message}`); }
  }

  // 8. selfcheck — no key to grade, so the checkable content is structural:
  // the paired inner model answer must actually be there, and its
  // question/hint must render like any other learner-facing math.
  for (const { params: p, inner, closed } of shortcodes(interactiveSrc, 'selfcheck')) {
    if (!closed) continue; // the lint reports the unclosed tag by name
    const where = `selfcheck (${(p.question || '?').slice(0, 40)}…)`;
    if (!inner.trim()) bad(`${where}: inner model answer is empty`);
    for (const name of ['question', 'hint']) propMath(where, name, p[name]);
  }

  // 9. mediafigure — src must resolve to a vendored manifest entry, and alt
  // must be present. The shortcode template already refuses to build
  // without these (errorf) and the lint catches it before Hugo runs; this is
  // the same check made independently against the real manifest on disk.
  for (const { params: p, closed } of shortcodes(interactiveSrc, 'mediafigure')) {
    if (!closed) continue; // the lint reports the unclosed tag by name
    const src = p.src || '';
    const where = `mediafigure (${src || '?'})`;
    const parts = src.split('/');
    if (parts.length !== 2 || !parts[0] || !parts[1]) {
      bad(`${where}: src must be "<book>/<stem>"`);
    } else {
      const [book, stem] = parts;
      const manifestPath = join('data/media', `${book}.json`);
      if (!existsSync(manifestPath)) {
        bad(`${where}: no media manifest ${manifestPath}`);
      } else {
        let manifest = null;
        try { manifest = JSON.parse(readFileSync(manifestPath, 'utf8')); } catch { manifest = null; }
        if (!manifest || !manifest.figures || !manifest.figures[stem]) {
          bad(`${where}: ${JSON.stringify(stem)} is not in ${manifestPath}`);
        }
      }
    }
    if (!(p.alt || '').trim()) bad(`${where}: alt is empty`);
  }

  // 10. the replay check, on this page alone, so an author sees the line here
  // and not in the parent's `verify:replay`. Its counts and its floor stay there.
  if (!skipLint) {
    // (The engine says on the console what it could not compute of a stem's vector or sum: no finding of the page's.)
    const { warn, error } = console;
    let failures;
    console.warn = console.error = () => {};
    try { ({ failures } = replayPage(src, relative('.', f).split('\\').join('/'))); } finally { Object.assign(console, { warn, error }); }
    for (const failure of failures) {
      bad(`${failure.replace(/^.*?:(\d+) /, 'L$1: ')} — the item can be passed by copying its own prompt: declare an answerForm the copied text fails, or say in your report that the match is a sound coincidence (SOUND_COINCIDENCES, tools/verify/verify-replay.mjs)`);
    }
  }

  // Informational facts panel — never a failure, and only for section pages
  // (those with a `## Practice` heading) and Chapter Review pages; math and index pages print nothing.
  return { problems, facts: factsPanel(src, interactiveSrc) };
}

/**
 * The line that says which source gates this run did not make, for pages of a
 * book the source map holds, or '' for any other. Physics 1 chapter 4's
 * authors read "✓ verified" as "done" on pages both gates failed (December
 * 24, 2026). A page of the book that is not mapped yet gets it too: the gates
 * do not read it at all.
 */
export function sourceGatesNotRun(files, map) {
  const bookOf = (file) => /(?:^|\/)content\/((?:[^/]+\/){2})/.exec(String(file))?.[1];
  const mapped = new Set([...(map.sections ?? []), ...(map.reviews ?? [])].map((entry) => bookOf(entry.localPath)));
  return files.some((file) => mapped.has(bookOf(file)))
    ? '  not run here: verify:source-keys and verify:source-coverage, which hold the page to its source — run both before calling the page done' : '';
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const usage = (detail) => {
    if (detail) console.error(`verify-section: ${detail}`);
    console.error('usage: node tools/verify/verify-section.mjs [--skip-lint] <file.md> [...]');
    process.exit(2);
  };
  let cli;
  try { cli = parseCliArgs(process.argv.slice(2), { boolFlags: ['skip-lint'], positional: { name: 'file' } }); } catch (error) { usage(error.message); }
  const files = cli.positional;
  const skipLint = cli.bool('skip-lint');
  if (!files.length) usage();

  let fail = 0;
  for (const f of files) {
    console.log(`\n== ${f}`);
    const { problems: found, facts } = verifySection(readFileSync(f, 'utf8'), f, { skipLint });
    for (const m of found) {
      fail++;
      console.error(`  ✗ ${m}`);
    }
    if (facts) console.log(facts);
  }
  const mapPath = fileURLToPath(new URL('../../data/openstax/source-map.json', import.meta.url));
  const notRun = existsSync(mapPath) ? sourceGatesNotRun(files, JSON.parse(readFileSync(mapPath, 'utf8'))) : '';

  if (fail) {
    if (notRun) console.log(notRun);
    console.error(`\n✖ ${fail} problem(s).`);
    process.exit(1);
  }
  // A success banner, so a passing run says so in the same shape as its siblings
  // rather than ending in silence a reader has to interpret.
  console.log(`\n✓ ${files.length} section(s) verified.`);
  if (notRun) console.log(notRun);
}
