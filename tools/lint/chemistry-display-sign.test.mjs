// A plus sign on every positive signed display (chemistry-display-sign.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import { shortcodes } from '../lib/content.mjs';
import { DISPLAY_SIGN_LINTS, DISPLAY_SIGN_LINTS_ON, displaySign, signedAsk } from './chemistry-display-sign.mjs';
import { lintLeaks } from './lints-leaks.mjs';

const CHEM = 'content/physical-sciences/chemistry/16-thermodynamics/03-the-second-and-third-law-of-thermodynamics.md';
const itemsOf = (text) => ['fillin', 'textin', 'multiplechoice'].flatMap((kind) => [...shortcodes(text, kind)].map((sc) => ({ kind, ...sc })));
const fillin = (question, answer, display) => `{{< fillin\n  question="${question}"\n  answer="${answer}"\n  answerForm="sig-figs:3"\n  answerDisplay="${display}"\n>}}\n`;
const run = (page) => displaySign(page, itemsOf(page));

test('a positive key on a signed ask displays "+"', () => {
  const cases = [
    ['Calculate the standard entropy change for the reaction. Enter the standard entropy change in J/K.', '24.7', '$24.7\\ \\text{J/K}$'],
    ['Calculate $\\Delta H$. Enter the enthalpy change in kilojoules.', '66.4', '$66.4\\ \\text{kJ}$'],
    ['Calculate $\\Delta G^\\circ$. Enter the standard free energy change in kJ/mol.', '140.8', '$140.8\\ \\text{kJ/mol}$'],
    ['Calculate the enthalpy of formation of NO. Enter the enthalpy of formation in kJ/mol.', '90.25', '$\\Delta H^\\circ_\\text{f} = 90.25\\ \\text{kJ/mol}$'],
    ['How much heat is involved? Enter the heat, $q$, in kilojoules.', '1.33', '$1.33\\ \\text{kJ}$'],
    ['Determine the cell potential. Enter the standard cell potential in volts.', '0.46', '$0.46\\ \\text{V}$'],
    ['Complete the ICE table. Enter the change for SO₂ in terms of $x$.', '2x', '$2x$'],
    ['What is the oxidation state of P in PO₄³⁻? Enter the oxidation state of P as a signed number, the sign first, as +2 or −1.', '5', '$5$'],
  ];
  for (const [question, answer, display] of cases) {
    const hits = run(fillin(question, answer, display));
    assert.equal(hits.length, 1, question);
    assert.match(hits[0].message, /prints no "\+"/);
  }
});

test('a signed display that is right, a negative, a zero, and an unsigned ask are left', () => {
  const page = [
    fillin('Enter the standard entropy change in J/K.', '24.7', '$+24.7\\ \\text{J/K}$'),
    fillin('Enter the enthalpy of formation in kJ/mol.', '143', '$\\Delta H^\\circ_\\text{f} = +143\\ \\text{kJ/mol}$'),
    fillin('Enter the enthalpy change in kilojoules.', '-153', '$\\Delta H = -153\\ \\text{kJ}$'),
    fillin('Enter the entropy change in J/K.', '0', '$0\\ \\text{J/K}$'),
    fillin('How much heat is produced by the combustion of 125 g of acetylene? Enter the heat in kilojoules.', '6.25\\times10^{3}', '$6.25 \\times 10^{3}\\ \\text{kJ}$'),
    fillin('How much heat is required to evaporate 100.0 g of ammonia if its enthalpy of vaporization is 4.8 kJ/mol? Enter the heat in kilojoules.', '28', '$28\\ \\text{kJ}$'),
    fillin('Estimate the enthalpy of vaporization for ethanol. Enter the enthalpy of vaporization in kJ/mol.', '41.4', '$41.4\\ \\text{kJ/mol}$'),
    fillin('Calculate the activation energy. Enter the activation energy in kJ/mol.', '110', '$110\\ \\text{kJ/mol}$'),
    fillin('What is the energy of the photon? Enter the energy in joules.', '6.201\\times10^{-19}', '$6.201 \\times 10^{-19}\\ \\text{J}$'),
    fillin('How much will the pressure of O₂ change? Enter the change in torr.', '49', '$49\\ \\text{torr}$'),
    fillin('Enter the heat capacity in J/°C.', '47.6', '$47.6\\ \\text{J/}{}^\\circ\\text{C}$'),
    fillin('Enter the charge with its number first and then its sign, as 1+ or 1−.', '4', '$4+$'),
    fillin('How many kilojoules of heat will be released when 1 mole of Mn burns? (Standard enthalpies of formation are in Appendix G.)', '462.610', '$462.610\\ \\text{kJ}$'),
  ].join('\n');
  assert.deepEqual(run(page), []);
});

test('the reverse: a "+" on an unsigned ask, and a sign on zero', () => {
  const plus = run(fillin('How much heat is produced? Enter the heat in kilojoules.', '12', '$+12\\ \\text{kJ}$'));
  assert.equal(plus.length, 1);
  assert.match(plus[0].message, /does not ask a signed quantity/);
  const zero = run(fillin('Enter the entropy change in J/K.', '0', '$+0\\ \\text{J/K}$'));
  assert.equal(zero.length, 1);
  assert.match(zero[0].message, /zero/);
  const minusZero = run(fillin('Enter the formal charge of N as a signed number, the sign first, as +2 or −2.', '0', '$-0$'));
  assert.equal(minusZero.length, 1);
});

test('signedAsk reads the closing, and heat-ask.mjs\'s amount wins', () => {
  assert.equal(signedAsk('Enter the free energy of formation in kJ/mol.'), true);
  assert.equal(signedAsk('Enter the heat of combustion in kJ/mol.'), true);
  assert.equal(signedAsk('Enter the change in temperature, $\\Delta T$, in degrees Celsius.'), true);
  assert.equal(signedAsk('Enter the enthalpy of fusion in kJ/mol.'), false);
  assert.equal(signedAsk('Enter the temperature in degrees Celsius.'), false);
  assert.equal(signedAsk('Enter the energy in joules.'), false);
  assert.equal(signedAsk('Enter the increase in temperature in degrees Celsius.'), false);
  // 16.4: the quantity asked is the temperature; the free energy change is
  // the clause that says which temperature.
  assert.equal(signedAsk('Enter the temperature, in kelvin, at which the free energy change is zero.'), false);
  assert.equal(signedAsk('Enter the entropy change of the universe for the freezing at −10.00 °C in J/K.'), true);
});

test('display-sign is on and runs on a Chemistry page', () => {
  assert.ok(DISPLAY_SIGN_LINTS_ON.includes('display-sign'));
  for (const name of DISPLAY_SIGN_LINTS_ON) assert.ok(DISPLAY_SIGN_LINTS[name], name);
  const page = fillin('Enter the standard entropy change in J/K.', '24.7', '$24.7\\ \\text{J/K}$');
  assert.equal(lintLeaks(page, CHEM).errors.filter((e) => /prints no "\+"/.test(e)).length, 1);
});
