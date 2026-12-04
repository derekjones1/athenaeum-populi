import test from 'node:test';
import assert from 'node:assert/strict';
import { amountHintProblem, heatAsk, isNegativeKey, withoutData } from './heat-ask.mjs';

test('"how much heat is produced / released / evolved / given off" asks an amount', () => {
  for (const question of [
    'How much heat was produced by the combustion of the benzene sample? Enter the heat in kilojoules.',
    'How much heat is produced by this precipitation reaction? What assumptions did you make to determine your value?',
    'How many kilojoules of heat will be released when exactly 1 mole of manganese, Mn, is burned to form Mn₃O₄(*s*) at standard state conditions?',
    'Using the data in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/), determine how much heat is produced by the decomposition of exactly 1 mole of H₂O₂ under standard conditions.',
    'How much heat is evolved in the production of exactly 1 mole of TiO₂(*s*) under standard state conditions?',
    'How much heat, in kilojoules, is given off when 2.00 g of the fuel burns?',
    'Calculate the heat released when 25.0 g of the solid dissolves.',
  ]) assert.equal(heatAsk(question), 'amount', question);
});

test('q, ΔH, an enthalpy change, and the heat involved are signed; a heat the stem states is not what it asks', () => {
  for (const question of [
    // 5.3: the stem states its heat and asks the enthalpy change.
    'When 1.34 g Zn(*s*) reacts with 60.0 mL of 0.750 M HCl(*aq*), 3.14 kJ of heat are produced. Determine the enthalpy change per mole of zinc reacting for the reaction: $\\ce{Zn(s) + 2HCl(aq) -> ZnCl2(aq) + H2(g)}$.',
    'What is the approximate amount of heat involved in the dissolution, assuming the specific heat of the resulting solution is 4.18 J/g °C? Enter the heat, $q$, in kilojoules.',
    'How much heat is involved in the dissolution of the KCl?',
    'What is the enthalpy of combustion per mole of methane under these conditions?',
    'Calculate $\\Delta H$ for the reaction.',
    // A source stem prints q plain.
    'What is q for the dissolution of 3.00 g of the salt?',
    // Two asks in one source stem: the closing a page adds says which this item is.
    'How much heat is produced by the reaction, and what is its enthalpy change? Enter the enthalpy change in kJ/mol.',
  ]) assert.equal(heatAsk(question), 'signed', question);
  for (const question of [
    // A photon is produced; its energy is not "energy produced".
    'What is the energy in joules and the wavelength in meters of the photon produced when an electron falls from the $n = 5$ to the $n = 3$ level in a He⁺ ion?',
    'How much heat, in joules and in calories, is required to heat a 28.4-g (1-oz) ice cube from −23.0 °C to −1.0 °C?',
    'What is the molar mass of the gas?',
    '',
  ]) assert.equal(heatAsk(question), null, question);
});

test('a key is negative as a page or a source solution writes it', () => {
  for (const key of ['-39.0', '−54.04', '-6.25\\times10^{3}', ' −0.5', '-.5']) assert.equal(isNegativeKey(key), true, key);
  for (const key of ['39.0', '6.25\\times10^{-3}', '+143', 'x-2', '']) assert.equal(isNegativeKey(key), false, key);
});

test('an amount item\'s hint with a negative relation says the heat is the size of it, and never ends at a negative number', () => {
  // 5.2's two positive items: a learner who followed the hint typed −1.34 and was marked wrong.
  assert.match(amountHintProblem('Use $q = c \\times m \\times \\Delta T$ and $q_\\text{reaction} = -q_\\text{solution}$, as in the example above.'), /comes out negative/);
  assert.match(amountHintProblem('Use $q_\\text{rxn} = -(q_\\text{water} + q_\\text{bomb})$, with the bomb’s heat capacity for its share.'), /comes out negative/);
  // The ruling's form.
  assert.equal(amountHintProblem('Use $q_\\text{rxn} = -(q_\\text{water} + q_\\text{bomb})$, with the bomb’s heat capacity for its share; the heat produced is the size of $q_\\text{rxn}$.'), null);
  assert.equal(amountHintProblem('Convert grams to moles to kilojoules with the enthalpy of combustion from the table above; the heat produced is the size of that enthalpy change.'), null);
  // A relation with no negative side, and a minus that is a subtraction.
  assert.equal(amountHintProblem('Use $q = c \\times m \\times \\Delta T$ for the solution.'), null);
  assert.equal(amountHintProblem('Use $\\Delta T = T_\\text{final} - T_\\text{initial}$.'), null);
  assert.match(amountHintProblem('The enthalpy of combustion is −1301.1 kJ/mol.'), /ends at a negative number/);
  assert.match(amountHintProblem('Scale $\\Delta H = -1301.1$'), /comes out negative|ends at a negative number/);
  assert.equal(amountHintProblem(''), null);
});

// Narrowed December 3, 2026: four amounts were read as signed for the words
// of a datum (10.3 twice, Knowledge Check 9–11, 9.5), and a reaction
// quotient for its letter.
test('a stem that gives an enthalpy, or names a table of them, and asks an amount of heat is not signed', () => {
  for (const question of [
    // 10.3: the enthalpy of vaporization is the datum.
    'How much heat is required to evaporate 100.0 g of liquid ammonia, NH₃, at its boiling point if its enthalpy of vaporization is 4.8 kJ/mol? Enter the heat in kilojoules.',
    // 10.3: ΔH_fusion bound to its value.
    'Titanium tetrachloride, TiCl₄, has a melting point of −23.2 °C and has a $\\Delta H_\\text{fusion}$ = 9.37 kJ/mol. How much energy is required to melt 263.1 g TiCl₄? Enter the energy in kilojoules.',
    // Knowledge Check 9–11: the datum follows a semicolon in the asking sentence.
    'How much heat is required to evaporate 1.5 L of water (1.5 kg) at $T$ = 37 °C (normal body temperature); $\\Delta H_\\text{vap}$ = 43.46 kJ/mol at 37 °C. Enter the heat in kilojoules.',
    // 9.5: the parenthesis says where the data are.
    'If all of the fuel is burned during this time, what is the approximate rate of heat loss (in kJ/min) from the hot air in the bag during the flight? (The factor for gallons is in [Appendix C](/physical-sciences/chemistry/appendices/c-units-and-conversion-factors/).) (Standard enthalpies of formation are in [Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/); the water is formed as a gas.)',
    // 10.3 and 13.3: an enthalpy given, something else asked.
    'For acetone (CH₃)₂CO, the normal boiling point is 56.5 °C and the enthalpy of vaporization is 31.3 kJ/mol. What is the vapor pressure of acetone at 25.0 °C? Enter the vapor pressure in kilopascals.',
    'How will an increase in temperature affect the following equilibrium? $\\ce{2NH3(g) <=> N2(g) + 3H2(g)}$ $\\Delta H$ = 92 kJ. In which direction will the system proceed to reach equilibrium?',
    // 15.1: Q is a reaction quotient.
    'Predict whether CaHPO₄ will precipitate from a solution with [Ca²⁺] = 0.0001 *M* and [HPO₄²⁻] = 0.001 *M*. Enter the reaction quotient, $Q$.',
  ]) assert.equal(heatAsk(question), null, question);
});

test('a signed quantity asked beside a datum, or with its symbol in a parenthesis, stays signed', () => {
  for (const question of [
    // Knowledge Check 4–5: the given ΔH° is a datum and the enthalpy of formation is asked.
    'Determine the standard enthalpy of formation, $\\Delta H^\\circ_\\text{f}$ of ozone from the following information: $\\ce{3O2(g) -> 2O3(g)}$ $\\Delta H^\\circ$ = +286 kJ. Enter the enthalpy of formation in kJ/mol.',
    'The reaction has $\\Delta H^\\circ$ = −341.8 kJ. What is the enthalpy change for the reverse reaction?',
    // 10.3: the enthalpy of vaporization is what is estimated.
    'At 20.0 °C, the vapor pressure of ethanol is 5.95 kPa, and at 63.5 °C, its vapor pressure is 53.3 kPa. Use this information to estimate the enthalpy of vaporization for ethanol.',
    'What is the enthalpy change for the reaction (the data are in the table above)?',
    'What is q for the dissolution of 3.00 g of the salt?',
  ]) assert.equal(heatAsk(question), 'signed', question);
  assert.equal(withoutData('if its enthalpy of vaporization is 4.8 kJ/mol (see [Appendix G](/a/b/))').includes('enthalpy'), false);
});
