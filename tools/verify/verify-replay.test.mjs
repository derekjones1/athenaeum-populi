/**
 * Run with:  node --test tools/verify/verify-replay.test.mjs   (needs Node 22+)
 *
 * The replay gate can only fail on spans it actually replays, so everything
 * that removes a span from the run is load-bearing: an over-broad exclusion
 * turns the gate vacuous for a whole class of exercises without changing a
 * single line of its summary.
 *
 * That is exactly what happened twice. An any-`=` equation skip took every
 * "Expand the partial sum and find its value: $\sum_{i=1}^{5}3i$" out of the
 * replay, because a summation writes its lower bound with an equals — the
 * very class whose fillins graded the retyped sigma 'correct'. And the
 * allowlist was checked before the spans were even extracted, so listing a
 * fillin for its one sound coincidence exempted all 191 spans of the 45
 * fillins that matched, when only 39 of them actually collided.
 *
 * Both are gone: the gate now replays every span it can grade, and an
 * allowlist entry exempts ONE named span. What is pinned here is that the
 * remaining exclusions stay honest — the allowlist points at real fillins and
 * real spans, the skip classes are all named and carry their unit, and the
 * command line means what it says.
 *
 * Deliberately imports nothing from the grader for the string predicates:
 * those must be provable without the compute engine.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

import { walkMarkdown, mathSpans, shortcodes } from '../lib/content.mjs';
import { plainStateSymbols } from '../lib/keyed-units.mjs';
import {
  GROUPED_NUMBER, OUTCOME_LEGEND, SKIP_CLASSES, SOUND_COINCIDENCES, VARIABLE_PINS, chemSpans, mathliveSpelling, parseReplayArgs, replayPage, withoutOutcomeLegend,
} from './verify-replay.mjs';

const REPLAY_TOOL = new URL('./verify-replay.mjs', import.meta.url).pathname;

// The learner's field re-emits compact source TeX in a normalized spelling,
// and the gate replays both. A source-only replay reported 'invalid' for
// exactly the input that grades 'correct' once a learner types it.
const MATHLIVE_SPELLINGS = [
  ['\\tfrac12', '\\frac{1}{2}'],
  ['\\frac1{16}', '\\frac{1}{16}'],
  ['\\sqrt2', '\\sqrt{2}'],
  ['\\sqrt[3]4', '\\sqrt[3]{4}'],
  ['\\dfrac{x}{y}', '\\frac{x}{y}'],
  ['\\sum_{n=1}^{5}\\tfrac{n}{n+1}', '\\sum_{n=1}^{5}\\frac{n}{n+1}'],
  ['8(4x)', '8(4x)'],
  ['45', '45'],
];

test('the MathLive spelling of a source span is what the learner can submit', async (t) => {
  for (const [source, expected] of MATHLIVE_SPELLINGS) {
    await t.test(source, () => {
      assert.equal(mathliveSpelling(source), expected);
      // Idempotent: the gate replays both spellings, and a normalization that
      // moved on a second pass would mean it replays a third string nobody
      // can type.
      assert.equal(mathliveSpelling(expected), expected);
    });
  }
});

test('every skip class is named and carries the unit it counts', () => {
  // Two of the five old classes counted fillins and three counted spans, and
  // the summary printed them in one comma list as though they were the same
  // measurement.
  assert.ok(SKIP_CLASSES.length > 0);
  for (const entry of SKIP_CLASSES) {
    assert.equal(typeof entry.key, 'string', JSON.stringify(entry));
    assert.ok(['fillin', 'span'].includes(entry.unit), `${entry.key} names its unit`);
    assert.ok(entry.key.endsWith(entry.unit), `${entry.key} agrees with its declared unit`);
  }
  assert.equal(new Set(SKIP_CLASSES.map((c) => c.key)).size, SKIP_CLASSES.length);
});

// ---- the allowlist points at real, single, colliding spans -----------------
// A stale entry is invisible without this: it exempts nothing, so the gate
// still passes, and the reason it records describes an exercise that has
// moved or been rewritten. One entry named a file that does not exist.
test('every sound-coincidence entry names one real fillin and one printed span', async (t) => {
  const questionsByFile = new Map();
  // The whole corpus, not content/math: Chemistry's fill-ins are replayed
  // too, and its first entry (a total mass that IS the printed reactant
  // mass, by conservation of matter) was "a file that is not in the corpus".
  for (const file of walkMarkdown('content')) {
    const rel = file.split('\\').join('/').replace(/^\.\//, '');
    const src = readFileSync(file, 'utf8');
    const fillins = [];
    for (const sc of shortcodes(src, 'fillin')) {
      if (sc.params.question) fillins.push(sc.params);
    }
    // A formula or equation text-in is replayed too (Chemistry 2.4: sucrose
    // is its own empirical formula), and its entry is held the same way.
    for (const sc of shortcodes(src, 'textin')) {
      if (sc.params.question && sc.params.answerForm) fillins.push(sc.params);
    }
    questionsByFile.set(rel, fillins);
  }
  const printedSpans = (question) => {
    const spans = [];
    let prose = question;
    for (const s of mathSpans(question, { allowNewlines: true })) {
      spans.push(s.tex.trim());
      prose = prose.slice(0, s.index) + ' '.repeat(s.length) + prose.slice(s.index + s.length);
    }
    for (const m of prose.matchAll(/(?<![\w.,−-])[−-]?\d+(?:\.\d+)?(?!\.?\d|\w)/g)) spans.push(m[0].trim());
    return spans;
  };

  for (const [file, prefix, span, reason] of SOUND_COINCIDENCES) {
    await t.test(`${file} :: ${span}`, () => {
      const fillins = [...questionsByFile.entries()]
        .filter(([rel]) => rel.endsWith(file))
        .flatMap(([, list]) => list);
      assert.ok(fillins.length > 0, `${file} has no fillins — the entry names a file that is not in the corpus`);
      const matched = fillins.filter((params) => plainStateSymbols(params.question).startsWith(plainStateSymbols(prefix)));
      assert.equal(matched.length, 1,
        `the question prefix must name exactly ONE fillin, matched ${matched.length}`);
      const printed = matched[0].answerForm && /^(?:formula|equation)$/.test(matched[0].answerForm)
        ? chemSpans(matched[0].question, matched[0].answerForm)
        : printedSpans(matched[0].question);
      assert.ok(printed.includes(span),
        `the exempted span ${JSON.stringify(span)} is not printed by that question`);
      assert.ok(reason.trim().length > 0, 'every exemption records why it is sound');
    });
  }
});

test('no two allowlist entries exempt the same span of the same question', () => {
  const seen = new Set();
  for (const [file, prefix, span] of SOUND_COINCIDENCES) {
    const key = `${file}|${prefix}|${span}`;
    assert.ok(!seen.has(key), `duplicate exemption: ${key}`);
    seen.add(key);
  }
});

// ---- the command line ------------------------------------------------------
// `argv[2]` used to BE the content root unconditionally, so
// `--min-replayed 6578` died on `ENOENT: scandir '--min-replayed/math'` in
// front of the root and was silently ignored behind it. A floor that never
// fires is worse than none: the summary still says the run passed.
test('the command line is parsed, not positionally assumed', async (t) => {
  await t.test('the root defaults, and a bare argument sets it', () => {
    assert.deepEqual(parseReplayArgs([]), { root: 'content', minReplayed: null, file: null });
    assert.deepEqual(parseReplayArgs(['content']), { root: 'content', minReplayed: null, file: null });
  });

  await t.test('--min-replayed is mistaken for neither the root nor --file', () => {
    for (const argv of [['--min-replayed', '6578'], ['--min-replayed=6578']]) {
      const parsed = parseReplayArgs(argv);
      assert.equal(parsed.minReplayed, 6578, argv.join(' '));
      assert.equal(parsed.root, 'content', argv.join(' '));
      assert.equal(parsed.file, null, argv.join(' '));
    }
  });

  await t.test('the flag works on either side of the root', () => {
    assert.deepEqual(parseReplayArgs(['content', '--min-replayed', '10']),
      { root: 'content', minReplayed: 10, file: null });
    assert.deepEqual(parseReplayArgs(['--min-replayed', '10', 'content']),
      { root: 'content', minReplayed: 10, file: null });
  });

  await t.test('--file stays an explicit mode', () => {
    const parsed = parseReplayArgs(['--file', 'content/math/x.md']);
    assert.equal(parsed.file, 'content/math/x.md');
    assert.equal(parsed.minReplayed, null);
  });

  await t.test('a non-integer floor is a usage error, not a silent zero', () => {
    for (const argv of [['--min-replayed', 'lots'], ['--min-replayed=']]) {
      assert.throws(() => parseReplayArgs(argv), /--min-replayed needs a whole number/, argv.join(' '));
    }
    assert.throws(() => parseReplayArgs(['--min-replayed']), /--min-replayed needs a value/);
    assert.throws(() => parseReplayArgs(['--nope']), /unknown flag/);
    assert.throws(() => parseReplayArgs(['content', 'other']), /unexpected argument/);
  });
});

test('a textin question that IS its own answer fails replay, and a safe one is counted', () => {
  const dir = mkdtempSync(join(tmpdir(), 'replay-textin-'));
  try {
    const file = join(dir, 'a.md');
    writeFileSync(file, [
      '---\ntitle: Sample\n---\n',
      '{{< textin question="mitochondria" answer="mitochondria" >}}',
      '',
      '{{< textin question="Name the organelle that makes ATP." answer="mitochondria" >}}',
    ].join('\n'));
    const result = spawnSync(process.execPath, [REPLAY_TOOL, '--file', file], { encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
    const parsed = JSON.parse(result.stdout);
    assert.equal(parsed.replayed, 2, 'each textin question counts as one replayed span for the --min-replayed floor');
    assert.equal(parsed.failures.length, 1, `only the retype-passable question fails: ${JSON.stringify(parsed.failures)}`);
    assert.match(parsed.failures[0], /accepts its own printed question/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('a formula or equation a text-in stem prints is a span a learner can copy', () => {
  // Chemistry 2e 2.4: sucrose is already its own empirical formula.
  assert.deepEqual(chemSpans('Determine the empirical formula for the following compound: sucrose, C₁₂H₂₂O₁₁.', 'formula'),
    ['Determine', 'C₁₂H₂₂O₁₁']);
  assert.deepEqual(chemSpans('For the following pair of ions, write the formula of the compound they will form: NH₄⁺, SO₄²⁻', 'formula'),
    ['For', 'NH₄⁺', 'SO₄²⁻']);
  assert.deepEqual(chemSpans('Balance the following equation: PCl₅(s) + H₂O(l) ⟶ POCl₃(l) + HCl(aq).', 'equation'),
    ['PCl₅(s) + H₂O(l) ⟶ POCl₃(l) + HCl(aq)']);
  assert.deepEqual(chemSpans('Write a balanced equation for the decomposition of calcium carbonate.', 'equation'), []);
});

test('a configuration or an ordering a text-in stem prints is a span a learner can copy (Chemistry 2e chapter 6)', async () => {
  const { checkText } = await import('../../assets/js/lib/text/check-text.mjs');
  const replays = (question, key, form) => chemSpans(question, form).filter((span) => checkText(span, key, { form }) === 'correct');
  // 6.4: the stem's example configuration is no atom's key, and replays as wrong.
  const NOTATION = 'Using complete subshell notation (1s²2s²2p⁶, and so forth), predict the electron configuration of the following atom: N. Type each subshell followed by its number of electrons, with a space between subshells.';
  assert.deepEqual(chemSpans(NOTATION, 'configuration'), ['1s²2s²2p⁶']);
  assert.deepEqual(replays(NOTATION, '1s²2s²2p³', 'configuration'), []);
  assert.deepEqual(replays(NOTATION, '1s²2s²2p⁶', 'configuration'), ['1s²2s²2p⁶'], 'neon would be answered by the stem');
  assert.deepEqual(chemSpans('Which atom has the electron configuration [Kr]5s²4d¹⁰?', 'configuration'), ['[Kr]5s²4d¹⁰']);
  // 6.5: the stem lists the members; copied, the list is read in the key's direction.
  const RANK = 'Based on their positions in the periodic table, rank the following atoms in order of increasing first ionization energy: F, Li, N, Rb. Type the symbols in the order you rank them, separated by <.';
  assert.deepEqual(chemSpans(RANK, 'ordering'), ['F, Li, N, Rb']);
  assert.deepEqual(replays(RANK, 'Rb < Li < N < F', 'ordering'), [], 'listed in another order, the copy is wrong');
  const IONS = 'Based on their positions in the periodic table, list the following ions in order of increasing radius: K⁺, Ca²⁺, Al³⁺, Si⁴⁺. Type the symbols in the order you rank them, separated by <.';
  assert.deepEqual(chemSpans(IONS, 'ordering'), ['K⁺, Ca²⁺, Al³⁺, Si⁴⁺']);
  assert.deepEqual(replays(IONS, 'Si⁴⁺ < Al³⁺ < Ca²⁺ < K⁺', 'ordering'), [], 'the stem lists the reverse');
  // …and a stem that lists them in the key's order (6.5's Exercise 9) is not answered by its own
  // list either: a list with no sign is refused (ruled November 15, 2026).
  const RADIUS = 'Based on their positions in the periodic table, list the following atoms in order of increasing radius: Mg, Ca, Rb, Cs. Type the symbols in the order you rank them, separated by <.';
  assert.deepEqual(chemSpans(RADIUS, 'ordering'), ['Mg, Ca, Rb, Cs']);
  assert.deepEqual(replays(RADIUS, 'Mg < Ca < Rb < Cs', 'ordering'), []);
});

test('a set of quantum numbers a text-in stem prints is a span a learner can copy (Chemistry 2e 6.3)', async () => {
  const { checkText } = await import('../../assets/js/lib/text/check-text.mjs');
  const replays = (question, key) => chemSpans(question, 'quantum-numbers').filter((span) => checkText(span, key, { form: 'quantum-numbers' }) === 'correct');
  const CLOSE = 'Type the four values in the order n, l, mₗ, mₛ, separated by spaces.';
  // 6.3's stem prints n alone: the only span is the stem itself, which the reader refuses.
  const X = `Consider the orbitals shown here in outline. Write a set of quantum numbers for an electron in an orbital of type (x) in a shell with n = 4. Of an orbital of type (y) in a shell with n = 2. Of an orbital of type (z) in a shell with n = 3. Enter the set for the orbital of type (x) shown in the figure above. ${CLOSE}`;
  assert.deepEqual(chemSpans(X, 'quantum-numbers'), [X]);
  assert.deepEqual(replays(X, '4 0 0 +1/2'), []);
  // A stem that printed a set of the key's shell and subshell would be answered by it, in either writing.
  assert.deepEqual(replays(`Is 4 0 0 ½ a possible set? ${CLOSE}`, '4 0 0 +1/2'), ['4 0 0 ½']);
  assert.deepEqual(replays(`Is n = 2, l = 1, mₗ = −1, and mₛ = −½ a possible set? ${CLOSE}`, '2 1 0 +1/2'), ['n = 2, l = 1, mₗ = −1, mₛ = −½']);
  assert.deepEqual(replays(`Is 2 0 0 ½ a possible set? ${CLOSE}`, '2 1 0 +1/2'), [], 'another subshell');
});

test('a rate law a text-in stem prints is a span a learner can copy (Chemistry 2e 12.3)', async () => {
  const { checkText } = await import('../../assets/js/lib/text/check-text.mjs');
  const replays = (question, key) => chemSpans(question, 'rate-law').filter((span) => checkText(span, key, { form: 'rate-law' }) === 'correct');
  const NOCL = 'Nitrosyl chloride, NOCl, decomposes to NO and Cl₂: 2NOCl(g) ⟶ 2NO(g) + Cl₂(g). Determine the rate law, the rate constant, and the overall order for this reaction from the following data, shown in the table above.';
  assert.deepEqual(chemSpans(NOCL, 'rate-law'), [NOCL], 'no law printed: the stem itself, which the reader refuses');
  assert.deepEqual(replays(NOCL, 'rate = k[NOCl]²'), []);
  const PRINTS = 'The rate law for the reaction H₂(g) + 2NO(g) ⟶ N₂O(g) + H₂O(g) has been determined to be rate = k[NO]²[H₂]. Write it again.';
  assert.deepEqual(chemSpans(PRINTS, 'rate-law'), ['rate = k[NO]²[H₂]', PRINTS]);
  assert.deepEqual(replays(PRINTS, 'rate = k[NO]²[H₂]'), ['rate = k[NO]²[H₂]'], 'a stem that prints its own key answers itself');
  assert.deepEqual(replays(PRINTS, 'rate = k[NO]²'), []);
});

test('a mass-action expression a text-in stem prints is a span a learner can copy (Chemistry 2e 12.6)', async () => {
  const { checkText } = await import('../../assets/js/lib/text/check-text.mjs');
  const KEY = '[F] = (k₁[F₂]/k₋₁)¹⁄²';
  const replays = (question, key) => chemSpans(question, 'mass-action').filter((span) => checkText(span, key, { form: 'mass-action' }) === 'correct');
  const ASKS = 'The first step of a proposed multistep mechanism is: F₂(g) ⇌ 2F(g) (fast). Derive the equation relating atomic fluorine concentration to molecular fluorine concentration. Write [F] in terms of [F₂] and the rate constants k₁ and k₋₁ of the step’s forward and reverse reactions.';
  assert.deepEqual(replays(ASKS, KEY), [], 'the stem names the quantities and prints no expression of them');
  assert.ok(chemSpans(ASKS, 'mass-action').includes(ASKS), 'the whole stem is replayed, and the reader refuses it');
  assert.deepEqual(replays('The fast step gives [F] = (k₁[F₂]/k₋₁)¹⁄². Write it again.', KEY), ['[F] = (k₁[F₂]/k₋₁)¹⁄²', '(k₁[F₂]/k₋₁)¹⁄²'], 'a stem that prints its own key answers itself, with its left side or without');
  assert.deepEqual(replays('Since the step is fast, the concentration is (k₁[F₂]/k₋₁)¹⁄², as shown. Write the equation.', KEY), ['(k₁[F₂]/k₋₁)¹⁄²']);
  assert.deepEqual(replays('The fast step gives [F₂] = k₋₁[F]²/k₁. Write the equation for [F].', KEY), [], 'another expression of the stem is not the key');
});

test('a cell schematic a text-in stem prints is a span a learner can copy (Chemistry 2e 17.2)', async () => {
  const { checkText } = await import('../../assets/js/lib/text/check-text.mjs');
  const KEY = 'Mg(s) | Mg²⁺(aq) ‖ Ni²⁺(aq) | Ni(s)';
  const replays = (question, key) => chemSpans(question, 'cell').filter((span) => checkText(span, key, { form: 'cell' }) === 'correct');
  const ASKS = 'Write a cell schematic for the following cell reaction, using platinum as an inert electrode as needed: Mg(*s*) + Ni²⁺(*aq*) ⟶ Mg²⁺(*aq*) + Ni(*s*). Type | for a single line and || for the double line, and leave out concentrations.';
  assert.deepEqual(chemSpans(ASKS, 'cell'), ['Type | for a single line and || for the double line, and leave out concentrations', 'Type | for a single line and || for', 'Write a cell schematic for the following cell reaction, using platinum as an inert electrode as needed: Mg(s) + Ni²⁺(aq) ⟶ Mg²⁺(aq) + Ni(s). Type | for a single line and || for the double line, and leave out concentrations.']);
  assert.deepEqual(replays(ASKS, KEY), [], 'the stem prints the reaction and the closing, and no schematic');
  assert.deepEqual(replays('Mg(*s*) | Mg²⁺(*aq*) ‖ Ni²⁺(*aq*) | Ni(*s*). Write it again.', KEY), ['Mg(s) | Mg²⁺(aq) ‖ Ni²⁺(aq) | Ni(s)'], 'a stem that prints its own key answers itself');
  assert.deepEqual(replays('The cell Mg(*s*) | Mg²⁺(*aq*) ‖ Ni²⁺(*aq*) | Ni(*s*) is built. Write its schematic.', KEY), ['Mg(s) | Mg²⁺(aq) ‖ Ni²⁺(aq) | Ni(s)'], '…inside a sentence too');
  assert.deepEqual(replays('The cell Ni(*s*) | Ni²⁺(*aq*) ‖ Mg²⁺(*aq*) | Mg(*s*) is built. Write the other.', KEY), [], 'the reversed cell is not the key');
});

test('a sig-figs fill-in that answers its own stem number "that value is right" fails replay (Chemistry 2e 12.5)', async () => {
  const { tellsOnStem } = await import('./verify-replay.mjs');
  const question = 'The rate of the reaction increases 1.47 times if the temperature changes from 30 °C to 37 °C. Enter the activation energy in kJ/mol.';
  const params = { question, answer: '40', answerForm: 'sig-figs:1 last-digit:0' };
  // As the field grades it, the question along: no sentence.
  for (const span of ['1.47', '30', '37']) assert.equal(tellsOnStem(span, params), null, span);
  // The sabotage: a grader that is not given the question (or whose stem
  // reading misses the number) says the sentence, and the gate reports it.
  assert.equal(tellsOnStem('37', params, ''), 'That value is right — now round it to 1 significant figure.');
  assert.equal(tellsOnStem('20', { question: 'x', answer: '18', answerForm: 'sig-figs:2 last-digit:1' }, ''), 'That agrees with the answer as far as it goes — now give it to 2 significant figures.');
  // Not tells: a printed calculation typed back unfinished, a declared stem-value, a form without sig-figs.
  assert.equal(tellsOnStem('628 \\times 342', { question: 'Calculate $628 \\times 342$', answer: '2.15\\times10^{5}', answerForm: 'sig-figs:3 last-digit:0' }), null);
  // An integral of the stem typed back unworked is no tell; the value it names, unrounded, is.
  const flux = { question: 'Find $\\iint_S\\mathbf{E}\\cdot d\\mathbf{S}$', answer: '6.777\\times10^{8}', answerForm: 'sig-figs:4 last-digit:0 scientific-notation' };
  assert.equal(tellsOnStem('\\iint_S\\mathbf{E}\\cdot d\\mathbf{S}', flux), null);
  assert.match(tellsOnStem('6.7766\\times10^{8}', flux, ''), /^That value is right/);
  assert.equal(tellsOnStem('0.424', { question: 'Round 0.424', answer: '0.42', answerForm: 'sig-figs:2 last-digit:0 stem-value' }), null);
  assert.equal(tellsOnStem('0.5', { question: 'Write 0.5 as a fraction', answer: '\\frac{1}{2}', answerForm: 'fraction' }), null);
});

test('a decimal-places fill-in is held to its stem numbers as a sig-figs one is (Chemistry 2e 14.2)', async () => {
  const { tellsOnStem } = await import('./verify-replay.mjs');
  const params = { question: 'A meter reads a pH of 4.7447. Enter the pH.', answer: '4.74', answerForm: 'decimal-places:2 last-digit:0' };
  assert.equal(tellsOnStem('4.7447', params), null, 'as the field grades it, the question along');
  assert.equal(tellsOnStem('4.7447', params, ''), 'That value is right — now round it to 2 decimal places.', 'the sabotage the gate reports');
  assert.equal(tellsOnStem('4.7447', { ...params, answerForm: 'decimal-places:2 last-digit:0 stem-value' }, ''), null, 'a declared stem-value');
});

test('the infinite-limit legend is not a printed answer, and nothing else is exempted with it', () => {
  const stem = 'Find $\\lim_{z\\to0}\\tfrac{z-1}{z^2(z+3)}.$';
  assert.equal(withoutOutcomeLegend(`${stem} ${OUTCOME_LEGEND}`), stem);
  // a stem that prints the symbol any other way keeps it, and is replayed
  const leaky = 'The limit is $-\\infty$ from the left. Find it from the right.';
  assert.equal(withoutOutcomeLegend(leaky), leaky);
  assert.equal(withoutOutcomeLegend('Enter a number or $-\\infty$.'), 'Enter a number or $-\\infty$.');
});

test('the pin that names a delta answer\'s variable is not a printed answer, in its exact words only', () => {
  // Calculus Volume 1, Section 2.5 (December 13, 2026): the key of
  // lim (x^2-9)/(x-3) = 6 is delta = epsilon, and the pin every delta item
  // ends with prints that variable.
  const stem = 'Use the precise definition of limit to prove the limit $\\lim_{x\\to3}\\tfrac{x^2-9}{x-3}=6.$';
  for (const pin of VARIABLE_PINS) assert.equal(withoutOutcomeLegend(`${stem} ${pin}`), stem);
  // any other sentence that prints the variable is still replayed
  const leaky = `${stem} Recall that $\\delta=\\varepsilon$ worked before.`;
  assert.equal(withoutOutcomeLegend(leaky), leaky);
  assert.equal(withoutOutcomeLegend(`${stem} Enter it in terms of $\\varepsilon$.`), `${stem} Enter it in terms of $\\varepsilon$.`);
});

test('a stem number is replayed at the key\'s figure count too: 13.0 typed as 13 (Physics 1 pilot)', async () => {
  const { restatedNumbers } = await import('./verify-replay.mjs');
  const typed = (question, form) => restatedNumbers(question, form).map((pair) => `${pair.printed} → ${pair.typed}`);
  const two = 'sig-figs:2 last-digit:1';
  assert.deepEqual(typed('walks 6.0 km east and then 13.0 km north', two), ['13.0 → 13']);
  assert.deepEqual(typed('at $60.0^\\circ$ and −4.00 m, 7 m, 1.497 × 10⁻³', two), ['60.0 → 60', '-4.00 → -4.0', '7 → 7.0', '1.497\\times10^{-3} → 1.5\\times10^{-3}']);
  assert.deepEqual(typed('8.45 m', two), ['8.45 → 8.5', '8.45 → 8.4'], 'a tie has two roundings');
  assert.deepEqual(typed('135 g and 0.00386 g', two), ['135 → 140', '0.00386 → 0.0039']);
  assert.deepEqual(typed('a pH of 4.7447', 'decimal-places:2 last-digit:0'), ['4.7447 → 4.74']);
  assert.deepEqual(typed('Round 0.424', 'sig-figs:2 last-digit:0 stem-value'), []);
  assert.deepEqual(typed('walks 13.0 km', 'decimal'), []);
  const dir = mkdtempSync(join(tmpdir(), 'replay-restated-'));
  try {
    const file = join(dir, 'a.md');
    const item = (lastDigit) => `{{< fillin question="A pedestrian walks 6.0 km east and then 13.0 km north. Enter the distance in kilometers." answer="14" answerForm="sig-figs:2 last-digit:${lastDigit}" >}}`;
    const replay = (body) => { writeFileSync(file, `---\ntitle: Sample\n---\n${body}\n`); return JSON.parse(spawnSync(process.execPath, [REPLAY_TOOL, '--file', file], { encoding: 'utf8' }).stdout); };
    const loose = replay(item(1));
    assert.equal(loose.failures.length, 1);
    assert.match(loose.failures[0], /its own printed "13\.0" typed as "13", at the key's figure count/);
    assert.deepEqual([loose.replayed, loose.restated], [1, 1], 'counted apart from the printed spans (13.0 as printed is refused by the form)');
    assert.deepEqual(replay(item(0)).failures, []);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('one number typed where a vector is asked is told only that a vector is asked, right value or not (Physics 1 pilot)', async () => {
  const { tellsOnStem } = await import('./verify-replay.mjs');
  const params = { question: 'A drone flies 20 m due west.', answer: '\\langle -20,0\\rangle', answerForm: 'sig-figs:2 last-digit:0' };
  for (const typed of ['20', '-20', '7.3']) assert.equal(tellsOnStem(typed, params), null, typed);
  // A vector right but for its figures is still told so.
  assert.match(tellsOnStem('\\langle -20.4,0\\rangle', params), /significant figures/);
});

test('beside a value measured on a drawing a stem number is written to the key\'s place (Physics 1)', async () => {
  const { restatedNumbers } = await import('./verify-replay.mjs');
  const typed = (question, key, form) => restatedNumbers(question, form, key).map((pair) => `${pair.printed} → ${pair.typed}`);
  const drawn = 'sig-figs:2 last-digit:1 drawn';
  assert.deepEqual(typed('walks 5.10 km, then 50 km', '7.3', drawn), ['5.10 → 5.1', '50 → 50.0']);
  assert.deepEqual(typed('walks 13.0 km at $60.4^\\circ$, 40 km', '65', drawn), ['13.0 → 13', '60.4 → 60']);
  assert.deepEqual(typed('drives 40 km', '134', 'sig-figs:3 last-digit:2 drawn'), [], 'the place is the key\'s, not its count');
  assert.deepEqual(typed('drives 40 km', '134', 'sig-figs:3 last-digit:2'), ['40 → 40.0'], 'and the count without the token');
});

test('a number a stem prints with thousands separators is replayed whole (the corpus review)', () => {
  // The corpus review: the prose reading stopped at the comma, so
  // "\\$100,000" was replayed as 100 and an item keyed 100000 passed. Measured
  // over the corpus: 360 such numbers in fill-in stems, none of them its own
  // item's key.
  const REL = 'content/math/precalculus/04-exponential-and-logarithmic-functions/01-exponential-functions.md';
  const page = (question, answer) => `---\ntitle: Sample\n---\n\n{{< fillin\n  question="${question}"\n  answer="${answer}"\n>}}\n`;
  const grouped = (text) => [...text.matchAll(GROUPED_NUMBER)].map((m) => m[0]);

  assert.deepEqual(grouped('An investment of \\$100,000 grows to \\$3,644,675.88, from −1,500.'), ['100,000', '3,644,675.88', '−1,500']);
  // not groups of three: a locant pair, a year before a count, a group of four
  assert.deepEqual(grouped('In 1,2-dichloroethane; in 2020, 300 people; and 1,2345.'), []);

  // the stem's own number is the key: retyping it passes, so the page fails
  const leaky = replayPage(page('An account opens with \\$100,000. How many dollars does it open with?', '100000'), REL);
  assert.equal(leaky.failures.length, 1, JSON.stringify(leaky.failures));
  assert.match(leaky.failures[0], /accepts its own printed "100000"/);
  const cents = replayPage(page('The account is worth \\$13,373.53 after 10 years. What is it worth, in dollars?', '13373.53'), REL);
  assert.equal(cents.failures.length, 1, JSON.stringify(cents.failures));
  assert.match(cents.failures[0], /accepts its own printed "13373\.53"/);

  // the whole number is one more span, and the leading group is still read
  const sound = replayPage(page('An investment of \\$100,000 earns interest for 30 years. What is it worth then?', '3644675.88'), REL);
  assert.deepEqual(sound.failures, []);
  assert.equal(sound.replayed, 3, 'the leading group 100, the number 100000, and 30');
  const head = replayPage(page('An investment of \\$100,000 earns interest. How many dollars are in its leading group?', '100'), REL);
  assert.equal(head.failures.length, 1, 'the leading group is still a span');

  // a pair of small numbers is not read as one number
  const pair = replayPage(page('How many carbon atoms are in 1,2-dimethylcyclohexane, counting 12 at most?', '8'), REL);
  assert.deepEqual(pair.failures, []);
  assert.equal(pair.replayed, 2, '1 and 12; the pair "1,2" adds no span');
  assert.deepEqual(replayPage(page('In 2020, 300 people came. How many came in all the years?', '2020300'), REL).failures, []);
});
