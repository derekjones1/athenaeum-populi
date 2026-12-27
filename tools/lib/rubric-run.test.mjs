/**
 * A rubric clause as a run of its model answer's words (Chemistry 2e). Each
 * fixture is a clause of the book as it stood on November 15, 2026: the ones
 * a literal comparison refused though they copy the model answer, and the
 * ones that reworded it.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { clauseMathProblem, cutAtSum, isWordRun, readPlain, readWords } from './rubric-run.mjs';

test('a clause copied from the model answer is a run, whatever its capitals and punctuation', () => {
  const model = 'This small, whole-number ratio supports the law of multiple proportions. This means that X and Y are different compounds.';
  assert(isWordRun('this small, whole-number ratio supports the law of multiple proportions', model));
  assert(isWordRun('this means that X and Y are different compounds', model));
  assert(isWordRun('whole number ratio', model), 'a hyphen is punctuation');
  assert(isWordRun('', model), 'an empty clause is the count rule’s to refuse');
});

test('a run starts and ends on a word of the model answer', () => {
  const model = 'Its ions are unable to flow.';
  assert(isWordRun('its ions are unable to flow', model));
  assert(!isWordRun('ions are able to flow', model), '"able" is not a word of "unable"');
  assert(!isWordRun('its ions are unable to flo', model), 'half a word is not a word');
});

test('a clause that leaves words out of the middle, or joins two runs, is not a run', () => {
  const worthless = 'This amount cannot be weighed by ordinary balances and is worthless.';
  assert(!isWordRun('this amount is worthless', worthless));
  assert(isWordRun('this amount cannot be weighed by ordinary balances', worthless));
  assert(isWordRun('is worthless', worthless));

  const softball = 'the particle’s momentum (mathematical product of mass and velocity) must be sufficiently small to yield a detectably large wavelength.';
  assert(!isWordRun('the particle’s momentum must be sufficiently small to yield a detectably large wavelength', softball), 'a parenthesis left out is a gap');
  assert(isWordRun('the particle’s momentum (mathematical product of mass and velocity) must be sufficiently small', softball));

  const criteria = 'A good answer states the numbers of protons, neutrons, and electrons in the atom, as well as its net charge and its mass number.';
  assert(!isWordRun('states its net charge', criteria), 'a verb carried over a list is a rewording');
  assert(isWordRun('its net charge', criteria));
});

test('TeX in the model answer and plain text in the clause are one reading', () => {
  assert(isWordRun('mₗ determines the orientation of the orbitals of the same l value', '$m_l$ determines the orientation of the orbitals of the same $l$ value with respect to one another.'));
  assert(isWordRun('mₛ determines the spin of an electron', '$m_s$ determines the spin of an electron.'));
  assert(isWordRun('ΔT for the water would be lesser', 'and so $\\Delta T$ for the water would be lesser and the calculated $q$ would be lesser.'));
  assert(isWordRun('its ΔH° is twice the standard enthalpy of formation of H₂O(g)', 'so its $\\Delta H^\\circ$ is twice the standard enthalpy of formation of H₂O(*g*).'));
  assert(isWordRun('for an orbital of type (y): l = 1, mₗ = −1, 0, or +1', 'For an orbital of type (y): $l = 1$, $m_l = -1, 0, \\text{ or } +1$.'));
  assert(isWordRun('the isotope symbol is ⁶Li or ⁶₃Li', 'The isotope symbol is ⁶Li or $\\ce{^{6}_{3}Li}$.'));
  assert(isWordRun('HCl(g) ⟶ H(g) + Cl(g)', '$$\\ce{HCl(g) -> H(g) + Cl(g)} \\\\ \\qquad \\Delta H^\\circ = \\Delta H^\\circ_1$$'));
});

test('a fraction reads top over bottom, a nested one whole', () => {
  const model = 'In compound X, the mass ratio of carbon to hydrogen is $\\frac{14.13\\ \\text{g C}}{2.96\\ \\text{g H}}$. The ratio of these ratios is\n\n$$\\begin{aligned} \\frac{\\frac{14.13\\ \\text{g C}}{2.96\\ \\text{g H}}}{\\frac{19.91\\ \\text{g C}}{3.34\\ \\text{g H}}} &= \\frac{4.77\\ \\text{g C/g H}}{5.96\\ \\text{g C/g H}} \\\\ &= 0.800 = \\frac{4}{5}. \\end{aligned}$$';
  assert(isWordRun('in compound X, the mass ratio of carbon to hydrogen is 14.13 g C/2.96 g H', model));
  assert(isWordRun('0.800 = 4/5', model));
  assert(!isWordRun('the ratio of these ratios is 0.800 = 4/5', model), 'the steps between are a gap');
  assert.deepEqual(readWords('$\\frac{\\frac{1}{2}}{\\frac{3}{4}}$'), ['1', '2', '3', '4']);
});

test('markup is not a word: emphasis, an underlined atom, a table’s bars, a shortcode’s tag', () => {
  assert(isWordRun('removal of the 4s electron in Ca requires more energy', 'Removal of the 4*s* electron in Ca requires more energy than removal of the 4*s* electron in K.'));
  assert(isWordRun('carbon (CO₂)—trigonal planar', 'carbon (<u>C</u>H₃)—tetrahedral; carbon (<u>C</u>O₂)—trigonal planar; oxygen (<u>O</u>H)—bent (109°).'));
  assert(!isWordRun('oxygen—bent (109°)', 'oxygen (<u>O</u>H)—bent (109°).'), 'the atom’s label left out is a gap');
  assert(isWordRun('Si–C 0.7, Si δ+, C δ−', '| C–H | 0.4 | $\\overset{\\delta-}{\\text{C}}{-}\\overset{\\delta+}{\\text{H}}$ |\n| Si–C | 0.7 | $\\overset{\\delta+}{\\text{Si}}{-}\\overset{\\delta-}{\\text{C}}$ |'));
  const drawing = '{{< mediafigure src="chemistry/x" kind="diagram" alt="Two rounded lobes along the y axis." >}}\n{{< /mediafigure >}}\n\nThe orbital is drawn as two lobes.';
  assert(isWordRun('the orbital is drawn as two lobes', drawing));
  assert(!isWordRun('two rounded lobes along the y axis', drawing), 'a drawing’s alt is not a sentence of the model answer');
  assert.equal(readPlain('See [Appendix G](/physical-sciences/chemistry/appendices/g/).').trim(), 'See Appendix G.');
});

test('a sign is read, so a clause cannot turn one', () => {
  const polarity = '| C–H | 0.4 | $\\overset{\\delta-}{\\text{C}}{-}\\overset{\\delta+}{\\text{H}}$ |';
  assert(isWordRun('C–H 0.4, C δ−, H δ+', polarity));
  assert(!isWordRun('C–H 0.4, C δ+, H δ−', polarity), 'the two partial charges exchanged');
  const values = 'four sets have $l = 1$ and an $m_l$ of −1, 0, or +1.';
  assert(isWordRun('four sets have l = 1 and an mₗ of −1, 0, or +1', values));
  assert(!isWordRun('four sets have l = 1 and an mₗ of +1, 0, or −1', values));
  assert(isWordRun('−(−92.307 kJ) + 217.97 kJ + 121.3 kJ = 431.6 kJ', '$$\\begin{aligned} D &= -(-92.307\\ \\text{kJ}) + 217.97\\ \\text{kJ} + 121.3\\ \\text{kJ} \\\\ &= 431.6\\ \\text{kJ} \\end{aligned}$$'));
  assert(isWordRun('⁶Li⁺ or ⁶₃Li⁺', 'The symbol for the ion you have created is ⁶Li⁺ or $\\ce{^{6}_{3}Li+}$.'));
  assert(!isWordRun('⁶Li⁻', 'The symbol is ⁶Li⁺.'));
});

test('a named function in math is a word: a clause that names ln k is a run of the model answer', () => {
  const model = 'a plot of $\\ln k$ versus $\\frac{1}{T}$, gives a straight line';
  assert.ok(isWordRun('a plot of ln k versus 1/T', model));
  assert.ok(!isWordRun('a plot of k versus 1/T', model), 'ln is not dropped');
  assert.deepEqual(readWords('$\\log K$ and $\\Delta T$'), ['log', 'k', 'and', 'δ', 't']);
});

// Chemistry 18.2's aluminum self-check: a bracketed complex followed by its
// state symbol is a formula, not a Markdown link — the "(s)" is read.
test('a bracketed complex followed by a state symbol is not a link', () => {
  assert.equal(readPlain('2Na[Al(OH)₄](s) + H₂SO₄(aq)'), '2Na[Al(OH)4](s) + H2SO4(aq)');
  assert.equal(readPlain('[Cu(NH₃)₄](aq)'), '[Cu(NH3)4](aq)');
  const model = 'Recover: $\\ce{2Na[Al(OH)4](s) + H2SO4(aq) ->}$ $\\ce{2Al(OH)3(s) + Na2SO4(aq) + 2H2O(l)}$';
  assert.ok(isWordRun('recover: 2Na[Al(OH)₄](s) + H₂SO₄(aq) ⟶ 2Al(OH)₃(s) + Na₂SO₄(aq) + 2H₂O(l)', model));
  assert.ok(!isWordRun('recover: 2Na[Al(OH)₄](aq) + H₂SO₄(aq) ⟶ 2Al(OH)₃(s) + Na₂SO₄(aq) + 2H₂O(l)', model), 'the state is read, so a changed one is refused');
  // A link is still read as its text.
  assert.equal(readPlain('see [Section 17.7](/physical-sciences/chemistry/17-electrochemistry/07-electrolysis/)'), 'see Section 17.7');
  assert.equal(readPlain('see [the table](#t1)'), 'see the table');
});

test('a clause that is half of "A is B plus C" is cut at the sum (Physics 1 §4.5, Problem 69)', () => {
  const model = 'The position measured in $S$ is the position measured in $S\'$ plus the position of the origin of $S\'$ in the $S$ frame, which grows in proportion to the time.';
  assert.equal(cutAtSum('the position measured in S is the position measured in S′', model), 'plus');
  assert.equal(cutAtSum('plus the position of the origin of S′ in the S frame', model), 'plus');
  assert.equal(cutAtSum('the position measured in S is the position measured in S′ plus the position of the origin of S′ in the S frame', model), null);
  assert.equal(cutAtSum('which grows in proportion to the time', model), null);
  // Microbiology 16.1.
  const prevalence = 'Prevalence will be higher because it represents the number of new cases over many years minus the number of cases that are no longer active.';
  assert.equal(cutAtSum('it represents the number of new cases over many years', prevalence), 'minus');
  assert.equal(cutAtSum('minus the number of cases that are no longer active', prevalence), 'minus');
  // Chemistry 20.1: a list of what is drawn states no sum, and a sentence before it is not its own.
  const drawn = 'The chain is saturated. On the left, pentane, a row of five carbon atoms with every hydrogen atom drawn, plus eight O=O molecules.';
  for (const clause of ['a row of five carbon atoms with every hydrogen atom drawn', 'plus eight O=O molecules', 'the chain is saturated']) assert.equal(cutAtSum(clause, drawn), null, clause);
});

// Physics 1's Chapter 5 Review, 93(b) (December 27, 2026): the clause printed
// "Fᵣ" for the drawing's F with a capital R below it.
test('a clause takes the model answer\'s own math only for a subscript Unicode has no letter for', () => {
  const S = String.raw;
  const model = S`No; $\vec{\mathbf{F}}_\text{R}$ is not shown, because it would replace $\vec{\mathbf{F}}_1$ and $v_{\text{avg}}$.`;
  const clause = S`$\vec{\mathbf{F}}_\text{R}$ is not shown`;
  assert.equal(clauseMathProblem(clause, model), null);
  assert(isWordRun(clause, model));
  assert.equal(clauseMathProblem(S`it would replace $\vec{\mathbf{F}}_1$ and $v_{\text{avg}}$`, model)?.includes('plain spelling'), true, 'F₁ has one, whatever stands beside it');
  assert.equal(clauseMathProblem(S`$v_{\text{avg}}$`, model), null, 'no subscript g');
  assert.match(clauseMathProblem(S`$\vec{\mathbf{F}}_{\text{R}}$ is not shown`, model), /does not print/);
  assert.match(clauseMathProblem(S`$F_\text{R}$ is not shown`, model), /does not print/);
  assert.match(clauseMathProblem('it costs $5', model), /do not pair/);
  assert.match(clauseMathProblem(S`$$\vec{\mathbf{F}}_\text{R}$$`, model), /do not pair/);
});
