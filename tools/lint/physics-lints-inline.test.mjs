/**
 * The inline book-scoped rules of lints-leaks.mjs and lints.mjs on a Physics
 * page (the Physics 1 gate rulings, December 23, 2026). Each rule turned on
 * has a fragment that fires through the lint itself; each rule adapted or left
 * off has the sound physics it refused, or would refuse, reporting nothing.
 * The named lints of tools/lint/chemistry-*.mjs are physics-rulings.test.mjs's.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { lintLeaks } from './lints-leaks.mjs';
import { BOOK_RULES, bookRulesFor, lintHugo } from './lints.mjs';
import { BOOK_PROFILES } from '../lib/books.mjs';
import { askedUnit, shownUnit, showsAskedUnit } from '../lib/item-units.mjs';
import { isWordRun } from '../lib/rubric-run.mjs';
import { chapterLandingLinks, hintAppendixUnlinked, italicDescriptiveSubscripts } from './chemistry-readings.mjs';
import { greekOutsideMathInGradedItems } from './chemistry-notation.mjs';
import { uprightVariables } from './figure-upright-variable.mjs';

const PAGE = 'content/physical-sciences/physics-1/02-vectors/01-scalars-and-vectors.md';
const LANDING = 'content/physical-sciences/physics-1/02-vectors/_index.md';
const CHECK = 'content/physical-sciences/physics-1/knowledge-check-01-04.md';
const CHEMISTRY = 'content/physical-sciences/chemistry/09-gases/04-effusion-and-diffusion-of-gases.md';
const CALCULUS = 'content/math/calculus-volume-1/04-applications-of-derivatives/02-x.md';

const page = (body) => `---\ntitle: "A page"\n---\n\n${body}\n`;
const params = (entries) => Object.entries(entries).map(([name, value]) => ` ${name}="${value}"`).join('');
const fillin = (entries) => `{{< fillin${params(entries)} >}}`;
const textin = (entries) => `{{< textin${params(entries)} >}}`;
const mc = (entries, options = ['north', 'south']) => `{{< multiplechoice${params(entries)} >}}\n${options.join('\n')}\n{{< /multiplechoice >}}`;
const selfcheck = (question, hint, model, clauses) => `{{< selfcheck question="${question}" hint="${hint}" >}}\n${model}\n===CHECKS===\n${clauses.join('\n')}\n{{< /selfcheck >}}`;
const figure = (spec) => `{{< apfigure kind="graph" >}}\n${JSON.stringify(spec)}\n{{< /apfigure >}}`;
const leaks = (body, file = PAGE) => lintLeaks(page(body), file).errors;
const hugo = (body, file = PAGE) => lintHugo(page(body), file).errors;
const hits = (errors, pattern) => errors.filter((error) => pattern.test(error));

const SPEED = 'A car covers 100 m in 5.0 s. What is its speed?';

/** `[rule, a fragment with the defect, the error it reports]`. */
const ON = [
  ['ascii-formula', 'The tank holds CO2 at rest.', /ASCII chemistry `CO2`/],
  ['hand-set-formula, a symbol', 'A mass of $\\text{H}_2\\text{O}$ falls.', /set by hand inside math/],
  ['hand-set-formula, a group', 'A mass of $\\mathrm{H_2O}$ falls.', /set by hand inside math/],
  ['symbol-value-unit', 'The speed is $v = 3.0\\ \\text{m/s}$ here.', /sets a symbol's value and unit inside inline math.*\$a\$ = −9\.8 m\/s²/],
  ['fraction-sentence-on-variable', fillin({ question: 'What is the distance? Type a fraction as 1/2.', answer: '\\frac{4}{3}x', hint: 'See the table.' }), /which no fraction sentence fits/],
  ['ordering-closing', textin({ question: 'Rank the speeds a, b, and c.', answer: 'a < c < b', answerForm: 'ordering', hint: 'See the graph.' }), /an ordering's field has no typing guide/],
  ['textin-operator-key', textin({ question: 'What is the SI unit of speed?', answer: 'm/s', hint: 'See the table of units.' }), /carries an operator or degree sign/],
  ['textin-key-in-own-heading', `## Practice\n\n### Describe a vector quantity\n\n${textin({ question: 'A quantity with a direction is a ____.', answer: 'vector', hint: 'See the first paragraph.' })}`, /printed .* in its own objective heading/],
  ['selfcheck-hint-copies-clause', selfcheck('Why?', 'Recall that the net force is zero there.', 'The net force is zero and the block rests.', ['the net force is zero', 'the block rests']), /the hint copies the rubric clause/],
  ['amount-of-heat-negative-key', fillin({ question: 'How much heat is released? Enter the heat in joules.', answer: '-39.0', hint: 'See the example.' }), /a negative number, under a question that asks how much heat/],
  ['amount-of-heat-hint', fillin({ question: 'How much heat is produced by the reaction? Enter the heat in kilojoules.', answer: '1.34', hint: 'Use $q_\\text{reaction} = -q_\\text{solution}$.' }), /its hint leads to a negative one/],
  ['closing-unit-vs-display-unit', fillin({ question: `${SPEED} Enter the speed in meters per second.`, answer: '72', answerDisplay: '$72\\ \\text{km/h}$', hint: 'See the example.' }), /asks for the answer in m\/s, and the answer display shows km\/h/],
  ['colour-outside-visible', textin({ question: 'Light has a wavelength of 869 nm. What color is it?', answer: 'red', hint: 'See the spectrum.' }), /outside the visible range/],
  ['unit-choice-under-closings', `${mc({ question: 'A wrench turns a bolt. What is the unit of the torque?', answer: 'N·m', hint: 'See the definition.' }, ['N·m', 'N/m'])}\n\n${fillin({ question: 'A wrench turns a bolt. What is the torque? Enter the torque in N·m.', answer: '12', hint: 'See the definition.' })}`, /the sibling items' closings print this unit/],
  ['subsection-hint-prints-key', `${mc({ question: 'Which way?', answer: 'north', hint: 'Reread the subsection on the parallelogram rule.' })}\n\n${textin({ question: 'Two vectors are added by the ____.', answer: 'parallelogram rule', hint: 'See the last subsection.' })}`, /names a subsection by the words of another item's key/],
  ['italic-descriptive-subscript, final', 'The final speed $v_f$ is larger.', /is an italic subscript/],
  ['greek-outside-math-in-item', mc({ question: 'What is the angle θ?', answer: 'north', hint: 'See the figure.' }), /the Greek letter θ stands outside math/],
  ['british-spelling', 'The axis is labelled in meters.', /American spelling/],
  ['overlapping-rubric-clauses', selfcheck('Why?', 'See the figure.', 'The net force on the block is zero.', ['the net force on the block is zero', 'the net force on the block']), /is wholly inside the clause/],
  ['straight-apostrophe', "Newton's second law holds.", /a straight '/],
  ['bare-proportionality', 'The force is F ∝ a here.', /a bare ∝ outside math/],
  ['chapter-without-section', 'We return to this in the chapter on fluids.', /names the section meant/],
  ['ungrouped-number-before-unit', '$$d = 1500\\ \\text{m}$$', /stands before a unit in math/],
  ['crowded-fraction-rows', '$$\\begin{aligned} a &= \\frac{v}{t} \\\\ &= \\frac{6}{2} \\end{aligned}$$', /two rows of an aligned display/],
  ['plain-answer-display', fillin({ question: 'How many forces act?', answer: '4', answerDisplay: '4', hint: 'Draw the diagram.' }), /has no math/],
  ['hyphen-for-dash', 'The crests travel with the wave-they never stop.', /hyphen where it means a dash/],
  ['source-number-reference', 'The values are in Table 1.2 above.', /the site numbers no table or figure.*Section 1\.2/],
  ['footer-or-note-repeats-rubric', `${selfcheck('Why?', 'See the figure.', 'The normal force balances the weight. So it rests.', ['the normal force balances the weight', 'it rests'])}\n\n<small>Changes: the normal force balances the weight.</small>`, /the footer repeats .* a point of the rubric/],
  ['with-its-sign', fillin({ question: 'Enter the velocity with its sign.', answer: '-3', hint: 'See the axis.' }), /"with its sign"/],
  ['hint-does-the-item', fillin({ question: SPEED, answer: '20', hint: 'Divide the distance by the time.' }), /does the item \("Divide"\)/],
  ['example-pair-is-a-key', fillin({ question: 'What is the change? Enter the change as a signed number, the sign first, as +2 or −3.', answer: '-3', answerForm: 'whole-number', hint: 'See the axis.' }), /its closing's example pair/],
  ['inline-equation-runs-on', fillin({ question: 'Its position is $x = 3t$ Find its speed.', answer: '3', hint: 'See the example.' }), /runs into the next sentence/],
  ['own-heading-called-section', '## Adding vectors\n\nText.\n\n## Practice\n\nSee the Adding vectors section.', /names a heading of this page/],
  ['choice-selfcheck-stem', `${mc({ question: 'A vector has a length. Can it be zero?', answer: 'yes', hint: 'One.' }, ['yes', 'no'])}\n\n${selfcheck('A vector has a length. Explain your answer. Can it be zero?', 'Another.', 'Yes, it can.', ['it can'])}`, /the choice's question drops/],
  ['chapter-landing-link', 'See [Chapter 5](/physical-sciences/physics-1/05-newtons-laws-of-motion/).', /goes to a chapter's landing.*Section 2\.1/],
  ['data-figures-note', '*Source note:* the answer graded here is written to the significant figures its data give.', /word for word/],
  ['kept-as-printed-needs-note', '<small>Changes: one sign is kept as printed.</small>', /carries no `\*Source note:\*`/],
  ['footer-prints-blank', '<small>Changes: one item added (blank: gravity).</small>', /prints an added item's key/],
  ['footer-prints-key', `${fillin({ question: SPEED, answer: '18.86', hint: 'See the example.' })}\n\n<small>Changes: one item keyed with 18.86.</small>`, /the footer prints "18\.86"/],
  ['stem-power-of-ten-unit', fillin({ question: 'A ship of $1.00 \\times 10^{3}\\ \\text{kg}$ drifts. How far?', answer: '3', hint: 'See the example.' }), /after its power of ten inside the math/],
  ['stem-number-unit', fillin({ question: 'A car with $a = 2.0\\ \\text{m/s}$ moves. How far?', answer: '3', hint: 'See the example.' }), /after its value inside the math.*\$a\$ = −9\.8 m\/s²/],
  ['key-term-period', '## Key terms\n\n- **scalar** — a number with a unit\n', /does not end with a period/],
  ['key-term-alias-in-bold', '## Key terms\n\n- **scalar (also, number)** — a number with a unit.\n', /is inside the bold/],
  ['key-term-alias-styled', '## Key terms\n\n- **scalar** — *(also, number)* a value with a unit.\n', /is set in italics or bold/],
  ['mc-hint-prints-keyed-option', mc({ question: 'Which way does friction point?', answer: 'opposite to the motion', hint: 'Friction is opposite to the motion.' }, ['opposite to the motion', 'upward']), /the hint prints the keyed option/],
  ['footer-prints-expression-key', `${fillin({ question: 'Find it.', answer: 'v_0t+3', hint: 'See.' })}\n\n<small>Changes: one item keyed $v_0t + 3$.</small>`, /the footer prints "v_0t/],
  ['exact-pin', fillin({ question: 'What is the ratio?', answer: '\\frac{5}{3}', answerForm: 'decimal-or-fraction', hint: 'See.' }), /has no terminating decimal/],
  ['figure-hyphen', figure({ texts: [{ at: [0, 0], text: 'free-body diagram' }] }), /would print as a minus sign/],
  ['figure-upright-variable', figure({ texts: [{ at: [0, 0], text: 'speed v' }] }), /v would print upright/],
  ['key-term-alias-before-dash, from the registry alone and not twice', '## Key terms\n\n- **scalar** (number) — a value with a unit.\n', /scalar/],
];

test('each inline rule ruled on fires on a Physics page', () => {
  for (const [rule, body, message] of ON) {
    assert.equal(hits(leaks(body), message).length, 1, `${rule}: ${JSON.stringify(leaks(body))}`);
  }
});

/** `[rule, sound physics, the error that rule reports on Chemistry]`. */
const SOUND = [
  ['hand-set-formula, bare runs', 'The work is $PV_1$ or $F_1W$ or $V_{12}P$.', /set by hand inside math/, true],
  ['italic-descriptive-subscript, i', 'The total is $\\sum F_i$ or $m_i v_i$.', /is an italic subscript/, true],
  ['italic-orbital-letter', 'It falls at 2*g* over 3*d* of path.', /sets an orbital letter italic/, true],
  ['bare-greek-math', 'The number $\\pi$ is a constant.', /is a bare π set as math/, true],
  ['bare-sigma-pi', 'A phase of π radians, and the angle is π/2 there.', /names a bond or orbital/, true],
  ['minus-as-bond', 'The vector difference A−B points up.', /draws a bond with the minus sign/, true],
  ['minus-as-group-bond', 'The reaction is −F on the wall.', /draws a group's bond/, true],
  ['subshell-label', 'Add all the $n$s together.', /subshell label/, true],
  ['textin-formula, an abbreviation', textin({ question: 'The point where a body balances is its ____.', answer: 'COP', hint: 'See.' }), /chemical formula graded as a word/, true],
  ['textin-formula, a unit symbol', textin({ question: 'The symbol for the newton is ____.', answer: 'N', hint: 'See.' }), /chemical formula graded as a word/, true],
  ['textin-ordering', textin({ question: 'Rank the forces.', answer: 'F1 < F2 < F3', hint: 'See.' }), /is an ordering graded as words/, true],
  ['greek-outside-math-in-item, an ohm', fillin({ question: 'A 5 Ω resistor and a 3 kΩ one. What is the ratio?', answer: '600', hint: 'See.' }), /stands outside math/, true],
  ['greek-outside-math-in-item, a graph option', mc({ question: 'Which graph?', mode: 'graph', answerIndex: '0', hint: 'See.' }, ['{"kind":"graph","xAxis":{"label":"θ"}}', '===OPT===', '{"kind":"graph"}']), /stands outside math/, true],
  ['formal-charge-closing', fillin({ question: 'What is the formal charge?', answer: '1', answerForm: 'whole-number', hint: 'See.' }), /a formal charge —/, true],
  ['oxidation-state-closing', fillin({ question: 'What is the oxidation state?', answer: '2', answerForm: 'whole-number', hint: 'See.' }), /an oxidation state —/, true],
  ['geometry-before-structure', ['molecular structure', 'electron-pair geometry'].map((half) => textin({ question: `Describe water. Enter the ${half}.`, answer: 'bent', hint: 'See.' })).join('\n\n'), /is asked after the molecular structure/, true],
  ['miscounted-configuration', '{{< mediafigure src="x/y" kind="diagram" alt="The box reads 96 Cm 7s²5f⁹." >}}\n{{< /mediafigure >}}', /its description gives/, true],
  ['charge-closing', fillin({ question: 'What is the charge?', answer: '2', answerForm: 'whole-number charge', hint: 'See.' }), /a charge closes word for word/, true],
  ['ascii-formula, the short element table', 'The product WV2 grows.', /ASCII chemistry `WV2`/, true],
  ['chapter-landing-link, the section meant', 'See the chapter on forces ([Section 5.1 Forces](/physical-sciences/physics-1/05-newtons-laws-of-motion/01-forces/)).', /goes to a chapter's landing/, false],
];

test('sound physics that a Chemistry rule refuses reports nothing', () => {
  for (const [rule, body, message, onChemistry] of SOUND) {
    assert.deepEqual(hits(leaks(body), message), [], rule);
    // The fragment is a real case: Chemistry still refuses it.
    if (onChemistry) assert.ok(hits(leaks(body, CHEMISTRY), message).length >= 1, `${rule}: Chemistry is unchanged`);
  }
});

test('the unit of a closing and of a display: mechanics, a product, and a vector', () => {
  for (const [phrase, unit] of [
    ['newtons', 'N'], ['joules', 'J'], ['watts', 'W'], ['pascals', 'Pa'], ['hertz', 'Hz'], ['degrees', '°'], ['radians', 'rad'], ['revolutions', 'rev'],
    ['hours', 'h'], ['minutes', 'min'], ['meters per second', 'm/s'], ['meters per second squared', 'm/s²'], ['newton-meters', 'N·m'],
    ['kilogram-meters per second', 'kg·m/s'], ['N·m', 'N·m'], ['$\\text{N}\\cdot\\text{m}$', 'N·m'], ['kg·m/s', 'kg·m/s'], ['kg·m²/s²', 'kg·m²/s²'],
    ['rad/s', 'rad/s'], ['km/h', 'km/h'], ['mi/h', 'mi/h'], ['rev/min', 'rev/min'], ['N/m²', 'N/m²'], ['μs', 'µs'],
    ...['kN', 'mN', 'MPa', 'GPa', 'MJ', 'kW', 'MW', 'ms', 'dB'].map((symbol) => [symbol, symbol]),
  ]) assert.equal(askedUnit(`How much? Enter the value in ${phrase}.`), unit, phrase);
  for (const [display, unit] of [
    ['$12\\ \\text{N}\\cdot\\text{m}$', 'N·m'], ['$12\\ \\text{N·m}$', 'N·m'], ['$3.0\\ \\text{kg}\\cdot\\text{m/s}$', 'kg·m/s'], ['$9.8\\ \\text{m/s}^2$', 'm/s²'],
    ['$35.7^\\circ$', '°'], ['$4.0\\ \\mu\\text{s}$', 'µs'],
    // A vector's unit follows the bracket that closes it, and is read nowhere else.
    ['$(-5.0\\hat{\\mathbf{i}} - 3.0\\hat{\\mathbf{j}})\\ \\text{cm}$', 'cm'],
    ['$\\vec{\\mathbf{D}} = \\left(2\\hat{\\mathbf{i}} + \\hat{\\mathbf{j}}\\right)\\ \\text{m/s}$', 'm/s'],
    ['$3.0\\hat{\\mathbf{i}}\\ \\text{m}$', null], ['$3.0\\ \\text{m}\\ \\hat{\\mathbf{i}}$', null], ['$(2\\ \\text{m})\\hat{\\mathbf{i}}$', null],
    ['$\\vec{\\mathbf{F}}(t) = 5.0\\ \\text{N}$', null],
  ]) assert.equal(shownUnit(display), unit, display);
  assert.equal(showsAskedUnit('°', '° N of E'), true, 'a compass direction is no newton');
  assert.equal(showsAskedUnit('°', '°C'), false);
  assert.equal(showsAskedUnit('N', 'N·m'), false);
  const vector = (unit) => fillin({ question: `Find the displacement. Enter the x-component in ${unit}.`, answer: '-5', answerDisplay: '$(-5.0\\hat{\\mathbf{i}} - 3.0\\hat{\\mathbf{j}})\\ \\text{cm}$', hint: 'See.' });
  assert.equal(hits(leaks(vector('cm')), /the closing asks for/).length, 0);
  assert.equal(hits(leaks(vector('m')), /the closing asks for/).length, 1);
  assert.equal(hits(leaks(fillin({ question: 'Find it. Enter the momentum in kg·m/s.', answer: '3', answerDisplay: '$3.0\\ \\text{kg}\\cdot\\text{m/s}$', hint: 'See.' })), /the closing asks for/).length, 0);
});

test('an upright letter in a Physics figure label: a unit and a name pass, a quantity does not', () => {
  const physics = { physics: true };
  for (const label of ['5 J', '10 V', '9.8 m/s²', '12 N·m', '3 kg·m/s', '3 × 10⁸ m/s', 'Force (N)', 'Energy (J)', 'Velocity (m/s)', 'Torque (N·m)', 'Acceleration (m/s²)', 'Block A', 'Blocks A and B', 'A to B', 'point P', 'from A to B']) {
    assert.deepEqual(uprightVariables(label, physics), [], label);
  }
  for (const [label, letters] of [['F = 3 N', ['F']], ['v (m/s)', ['v']], ['2 m₁', ['m']], ['2m', ['m']], ['mass M', ['M']], ['speed v', ['v']], ['f(t)', ['f', 't']]]) {
    assert.deepEqual(uprightVariables(label, physics), letters, label);
  }
  // The calculus reading is the narrower one still.
  const src = figure({ texts: [{ at: [0, 0], text: 'Block A' }, { at: [0, 1], text: '5 J' }] });
  assert.equal(hits(leaks(src, CALCULUS), /would print upright/).length, 2);
  assert.equal(hits(leaks(src), /would print upright/).length, 0);
});

test('a landing page may link a landing; the link and the appendix letters are the book\'s own', () => {
  const link = 'See [Chapter 5](/physical-sciences/physics-1/05-newtons-laws-of-motion/).';
  assert.equal(hits(leaks(link, LANDING), /goes to a chapter's landing/).length, 0);
  const physics = BOOK_PROFILES['physical-sciences/physics-1'];
  assert.equal(chapterLandingLinks(link, physics).length, 1);
  assert.equal(chapterLandingLinks(link).length, 0, 'another book\'s landing');
  const item = (question, hint) => textin({ question, answer: 'x', hint });
  assert.deepEqual(hintAppendixUnlinked(item('What is the mass?', 'Use Appendix D.'), physics).map((hit) => hit.appendix), ['D']);
  assert.deepEqual(hintAppendixUnlinked(item('Use [Appendix D](/physical-sciences/physics-1/appendices/d-astronomical-data/).', 'Use Appendix D.'), physics), []);
  assert.deepEqual(hintAppendixUnlinked(item('What is the mass?', 'Use Appendix K.'), physics), [], 'the book has no Appendix K');
});

test('the options default to Chemistry\'s reading', () => {
  assert.equal(italicDescriptiveSubscripts('n_i').length, 1);
  assert.equal(italicDescriptiveSubscripts('n_i', { initial: false }).length, 0);
  assert.equal(italicDescriptiveSubscripts('v_f', { initial: false }).length, 1);
  const quantity = fillin({ question: 'Find Ω for the wheel.', answer: '3', hint: 'See.' });
  assert.equal(greekOutsideMathInGradedItems(quantity, { physics: true }).length, 1, 'Ω alone is a quantity');
  assert.equal(greekOutsideMathInGradedItems(fillin({ question: 'A $5.0$ Ω and a 2 μΩ resistor.', answer: '3', hint: 'See.' }), { physics: true }).length, 0);
  assert.equal(greekOutsideMathInGradedItems(mc({ question: 'Which graph of θ?', mode: 'graph', answerIndex: '0', hint: 'See.' }, ['{"label":"θ"}']), { physics: true }).length, 1, 'the question of a graph choice is read');
});

test('the Greek letter message says what each subject does with a self-check, and the lint refuses the same items on both', () => {
  // Physics sets the letter in math in a self-check (physics-inherited.md, "Notation"); Chemistry writes the letter.
  const item = fillin({ question: 'Find θ.', answer: '5', hint: 'See.' });
  const said = (file) => hits(leaks(item, file), /the Greek letter θ stands outside math/);
  assert.equal(said(PAGE).length, 1);
  assert.match(said(PAGE)[0], /a rubric clause take the letter itself, and a self-check’s question and model answer set it as math, as the body does; playbook "Notation"/);
  assert.equal(said(CHEMISTRY).length, 1);
  assert.match(said(CHEMISTRY)[0], /a text-in, a self-check, and a sort-into-bins label take the letter itself; playbook "Notation"/);
  // A self-check is not this lint's: on Physics `selfcheckGreekHits` holds its question and model answer (physics-forms-b.mjs).
  const inSelfcheck = (letter, file) => hits(leaks(selfcheck(`Why does ${letter} grow?`, 'See.', `The angle ${letter} grows with the force.`, ['grows with the force']), file), /the Greek letter/);
  for (const [letter, file, count] of [['θ', PAGE, 2], ['$\\theta$', PAGE, 0], ['θ', CHEMISTRY, 0], ['$\\theta$', CHEMISTRY, 0]]) {
    const said = inSelfcheck(letter, file);
    assert.equal(said.length, count, `a self-check with ${letter} on ${file}`);
    for (const error of said) assert.match(error, /selfcheck: .*in the (?:question|model answer)/);
  }
});

test('a rubric clause reads a unit vector as the model answer prints it', () => {
  const model = 'The sum is $3\\hat{\\mathbf{i}}$ plus $2\\hat{\\mathbf{j}}$ plus $4\\hat{\\mathbf{k}}$.';
  assert.ok(isWordRun('3î plus 2ĵ plus 4k̂', model));
  assert.ok(isWordRun('3 î plus 2 ĵ', model));
  assert.ok(!isWordRun('2î plus 2ĵ', model));
  assert.ok(!isWordRun('3j plus 2ĵ', model));
  assert.ok(!isWordRun('plus 4k', model), 'the unit vector is not the letter');
  for (const tex of ['\\hat{i}', '\\hat{\\imath}', '\\hat i', '\\hat\\imath', '\\hat{\\mathbf{\\imath}}']) assert.ok(isWordRun('3î', `$3${tex}$`), tex);
  const item = (clause) => selfcheck('What is the sum?', 'See the example.', model, ['3î plus 2ĵ', clause]);
  const refused = /run|verbatim|word for word/i;
  const at = (clause, file = PAGE) => hugo(item(clause), file).filter((error) => error.includes(clause) && refused.test(error)).length;
  assert.equal(at('plus 4k̂'), 0);
  assert.equal(at('the sum is plus'), 1, 'Physics takes the verbatim bar');
});

test('the rules of lints.mjs: a named picture, the footer\'s kinds, and a check\'s self-check', () => {
  const picture = '![A red block on a ramp.](/images/block.png)\n\n![A ball in the air.](/images/ball.png)';
  const named = `${picture}\n\n${mc({ question: 'In the figure of the pendulum above, which way?', answer: 'north', hint: 'See.' })}`;
  assert.equal(hits(hugo(named), /names a picture by what it shows/).length, 1);

  const footer = hits(hugo('<small>This section is adapted; two multiple choices added.</small>'), /names a kind of item/);
  assert.equal(footer.length, 1);
  assert.match(footer[0], /"fill-ins", "text-recall items", "self-checks"/);
  assert.doesNotMatch(footer[0], /rate-law|equation/);

  const say = '{{< selfcheck question="Why does it stop? Say which force acts." >}}\nFriction acts.\n===CHECKS===\nfriction acts\n{{< /selfcheck >}}';
  assert.equal(hits(hugo(say, CHECK), /lists what to say/).length, 1);
  assert.equal(hits(hugo(say, PAGE), /lists what to say/).length, 0, 'a section page is not a check');
});

test('a Physics or Chemistry Knowledge Check has no figure', () => {
  const found = (body, file) => hits(hugo(body, file), /a check has no figure: an example that needs its drawing is not used/).length;
  const FIGURES = ['{{< mediafigure src="physics-1/x" kind="diagram" alt="A block." >}}\nA block.\n{{< /mediafigure >}}',
    '{{< apfigure src="x" alt="A block." >}}\nA block.\n{{< /apfigure >}}', '![A block.](/images/block.png)', '<img src="/images/block.png" alt="A block.">'];
  for (const figure of FIGURES) {
    for (const check of [CHECK, 'content/physical-sciences/chemistry/knowledge-check-09-11.md']) assert.equal(found(`### 2.1 Vectors\n\n${figure}`, check), 1, `${check}: ${figure}`);
    assert.equal(found(figure, PAGE), 0, 'a section page has its figures');
    assert.equal(found(figure, 'content/math/precalculus/knowledge-check-01-06.md'), 0, 'the math checks have theirs');
  }
  assert.equal(found(`<!-- ${FIGURES[0]} -->`, CHECK), 0, 'a comment prints none');
});

test('Physics 1 has the default practice floor and its own Knowledge Check quota: two or three per section, one auto-graded, fill-ins allowed', () => {
  const rules = bookRulesFor('physical-sciences/physics-1');
  assert.deepEqual(rules.practice, BOOK_RULES.default.practice);
  assert.deepEqual(rules.knowledgeCheck, { perSection: { min: 2, max: 3 }, autoGraded: 1, fillins: true });
  const one = `## Chapter 2\n\n### 2.1 Scalars and Vectors\n\n${mc({ question: 'Which way?', answer: 'north' })}`;
  assert.equal(hits(hugo(one, CHECK), /quota is 2 to 3 per section/).length, 1);
});

test('a letter that names a point on a graph is an upright label, f among them (3.4)', () => {
  for (const letter of 'abcdefghijkl') assert.deepEqual(italicDescriptiveSubscripts(`t_\\text{${letter}}`, { initial: false }), [], letter);
  assert.equal(italicDescriptiveSubscripts('t_f', { initial: false })[0].upright, '_\\text{f}');
});
