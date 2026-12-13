// One value the source prints twice under a stem that asks it once
// (Chemistry 2e 10.3's "41,360 J/mol or 41.4 kJ/mol"; playbook `two-units`):
// one fill-in, keyed with either print — and where its closing names the
// unit of one print, the number printed with the other is refused
// (December 1, 2026). Each item is built as its page carries it.
// The module tests are skipped where the bundle is not checked out.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { foldUnit, judgeKeyedUnit, printedTwice, unitsAsked } from './verify-source-keys.mjs';
import { keyedUnits } from '../lib/keyed-units.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const MODULES = { 3.1: 'm68700', 6.1: 'm68729', 10.3: 'm68768', 12.5: 'm68793', 21.3: 'm68854' };
const file = (id) => path.join(root, 'sources/openstax/osbooks-chemistry-bundle/modules', id, 'index.cnxml');
const skip = !Object.values(MODULES).every((id) => existsSync(file(id)));
const units = skip ? {} : Object.fromEntries(Object.entries(MODULES).map(([key, id]) => [key, keyedUnits(readFileSync(file(id), 'utf8'))]));
const status = (section, question, answer, form) => judgeKeyedUnit({ type: 'fillin', question, answer, form }, units[section])?.status;

test('a unit folds to one token however it is written', () => {
  assert.equal(foldUnit('kJ mol^{−1}'), 'kJ/mol');
  assert.equal(foldUnit(' kJ/mol.'), 'kJ/mol');
  assert.equal(foldUnit('kilojoules per mole'), 'kJ/mol');
  assert.equal(foldUnit('J mol^{−1}'), 'J/mol');
  assert.equal(foldUnit('g/cm^{3}'), 'g/cm3');
  assert.equal(foldUnit('%'), '%');
});

test('the two prints of one value, each with its unit', () => {
  const read = (answer) => printedTwice(answer).map((entry) => `${entry.numeral.printed.trim()} ${entry.unit}`);
  assert.deepEqual(read('41,360 J/mol or 41.4 kJ/mol'), ['41,360 J/mol', '41.4 kJ/mol']);
  assert.deepEqual(read('1.1 × 10^{5} J mol^{−1} or 110 kJ mol^{−1}'), ['1.1 × 10^{5} J/mol', '110 kJ/mol']);
  assert.deepEqual(read('1.235 × 10^{6} g (1235 kg)'), ['1.235 × 10^{6} g', '1235 kg']);
  assert.deepEqual(read('0.353 m = 35.3 cm'), ['0.353 m', '35.3 cm']);
  assert.deepEqual(read('0.973 or 97.3%'), ['0.973 ', '97.3 %']);
  // …after the arithmetic that gives it, as 21.3's printed 15 prints it, and opening with "about" (21.3's second Check Your Learning).
  assert.deepEqual(read('( ( 1 )/( 2 ) )^{0.04} = 0.973 or 97.3%'), ['0.973 ', '97.3 %']);
  assert.deepEqual(read('about 3350 years ago, or approximately 1340 BC'), ['3350 y', '1340 BC']);
  // Not one value twice: two quantities, a label's "=", one print.
  assert.deepEqual(read('1310 J; 313 cal'), []);
  assert.deepEqual(read('pH = 3.587; pOH = 10.413'), []);
  assert.deepEqual(read('k = 2.0 × 10^{−2} mol L^{−1} h^{−1}'), []);
  assert.deepEqual(read('41.4 kJ/mol'), []);
  assert.deepEqual(read('5 g or 5 g'), [], 'the same unit twice tells no closing apart');
});

test('the unit a closing asks, of the two printed', () => {
  const pair = ['J/mol', 'kJ/mol'];
  assert.deepEqual(unitsAsked('Enter the enthalpy of vaporization in kJ/mol.', pair), ['kJ/mol']);
  assert.deepEqual(unitsAsked('Enter the enthalpy of vaporization in J/mol.', pair), ['J/mol']);
  assert.deepEqual(unitsAsked('Enter the enthalpy of vaporization in kilojoules per mole.', pair), ['kJ/mol']);
  assert.deepEqual(unitsAsked('Enter the activation energy in kJ mol⁻¹.', pair), ['kJ/mol']);
  assert.deepEqual(unitsAsked('Enter the enthalpy of vaporization.', pair), [], 'no unit named: read');
  assert.deepEqual(unitsAsked('What is the wavelength in meters of these radio waves?', ['m', 'cm']), ['m']);
  assert.deepEqual(unitsAsked('Enter the mass in grams.', ['g', 'kg']), ['g']);
  assert.deepEqual(unitsAsked('Enter the mass in kilograms.', ['g', 'kg']), ['kg']);
  assert.deepEqual(unitsAsked('Enter the efficiency as a percent.', ['', '%']), ['%']);
  assert.deepEqual(unitsAsked('Enter the fraction as a percentage.', ['', '%']), ['%']);
  assert.deepEqual(unitsAsked('Enter the fraction as a decimal.', ['', '%']), [''], 'the print with no unit');
  assert.deepEqual(unitsAsked('Enter the fraction.', ['', '%']), [], 'no form named: read');
  assert.deepEqual(unitsAsked('Enter the time in years.', ['y', 'BC']), ['y']);
});

test('10.3: the enthalpy of vaporization, keyed with the print its closing names', { skip }, () => {
  const stem = 'At 20.0 °C, the vapor pressure of ethanol is 5.95 kPa, and at 63.5 °C, its vapor pressure is 53.3 kPa. Use this information to estimate the enthalpy of vaporization for ethanol.';
  assert.equal(status(10.3, `${stem} Enter the enthalpy of vaporization in kJ/mol.`, '41.4', 'sig-figs:3 last-digit:1'), 'confirmed');
  assert.equal(status(10.3, `${stem} Enter the enthalpy of vaporization in kJ/mol.`, '41360', 'sig-figs:4 last-digit:1'), 'key-differs', 'the joules under a closing that asks kilojoules');
  assert.equal(status(10.3, `${stem} Enter the enthalpy of vaporization in J/mol.`, '41360', 'sig-figs:4 last-digit:1'), 'confirmed', 'keyed with either');
  assert.equal(status(10.3, `${stem} Enter the enthalpy of vaporization in J/mol.`, '41.4', 'sig-figs:3 last-digit:1'), 'key-differs');
  assert.equal(status(10.3, `${stem} Enter the enthalpy of vaporization in kilojoules per mole.`, '41360', 'sig-figs:4 last-digit:1'), 'key-differs');
});

test('12.5: an activation energy the source writes with mol^{−1}', { skip }, () => {
  const stem = 'The rate constant for the rate of decomposition of N₂O₅ to NO and O₂ in the gas phase is 1.66 L/mol/s at 650 K and 7.39 L/mol/s at 700 K: $\\ce{2N2O5(g) -> 4NO(g) + 3O2(g)}$. Assuming the kinetics of this reaction are consistent with the Arrhenius equation, calculate the activation energy for this decomposition.';
  assert.equal(status(12.5, `${stem} Enter the activation energy in kJ/mol.`, '110', 'sig-figs:2 last-digit:1'), 'confirmed');
  assert.equal(status(12.5, `${stem} Enter the activation energy in kJ/mol.`, '1.1\\times10^{5}', 'sig-figs:2 last-digit:1'), 'key-differs');
  assert.equal(status(12.5, `${stem} Enter the activation energy in J/mol.`, '1.1\\times10^{5}', 'sig-figs:2 last-digit:1'), 'confirmed');
});

test('6.1 and 3.1: the second print after "=" and in parentheses', { skip }, () => {
  const radio = 'One of the frequencies used to transmit and receive cellular telephone signals in the United States is 850 MHz. What is the wavelength in meters of these radio waves?';
  assert.equal(status(6.1, radio, '0.353', 'sig-figs:3 last-digit:1'), 'confirmed');
  assert.equal(status(6.1, radio, '35.3', 'sig-figs:3 last-digit:1'), 'key-differs', 'the centimeters under a stem that asks meters');
  const glucose = 'Determine the mass of the following: $6.854 \\times 10^{3}$ mol glucose, C₆H₁₂O₆.';
  assert.equal(status(3.1, `${glucose} Enter the mass in grams.`, '1.235\\times10^{6}', 'sig-figs:4 last-digit:1'), 'confirmed');
  assert.equal(status(3.1, `${glucose} Enter the mass in grams.`, '1235', 'sig-figs:4 last-digit:1'), 'key-differs');
  assert.equal(status(3.1, `${glucose} Enter the mass in kilograms.`, '1235', 'sig-figs:4 last-digit:1'), 'confirmed');
  assert.equal(status(3.1, `${glucose} Enter the mass.`, '1235', 'sig-figs:4 last-digit:1'), 'confirmed', 'a closing that names no unit is read');
});

test('21.3: a fraction printed as a decimal and a percent, and a time printed as years ago and a date', { skip }, () => {
  const plutonium = '²³⁹Pu is a nuclear waste byproduct with a half-life of 24,000 y. What fraction of the ²³⁹Pu present today will be present in 1000 y?';
  assert.equal(status(21.3, `${plutonium} Enter the fraction as a decimal.`, '0.973', 'sig-figs:3 last-digit:0'), 'confirmed');
  assert.equal(status(21.3, `${plutonium} Enter the fraction as a decimal.`, '97.3', 'sig-figs:3 last-digit:0'), 'key-differs', 'the percent under a closing that asks a decimal');
  assert.equal(status(21.3, `${plutonium} Enter the fraction as a percentage.`, '97.3', 'sig-figs:3 last-digit:0'), 'confirmed');
  assert.equal(status(21.3, `${plutonium} Enter the fraction as a percentage.`, '0.973', 'sig-figs:3 last-digit:0'), 'key-differs');
  assert.equal(status(21.3, plutonium, '97.3', 'sig-figs:3 last-digit:0'), 'confirmed', 'a closing that names neither is read');
  const tut = 'More accurate dates of the reigns of ancient Egyptian pharaohs have been determined recently using plants that were preserved in their tombs. Samples of seeds and plant matter from King Tutankhamun’s tomb have a C-14 decay rate of 9.07 disintegrations/min/g of C. How long ago did King Tut’s reign come to an end?';
  assert.equal(status(21.3, `${tut} Enter the time in years.`, '3350', 'sig-figs:3 last-digit:1'), 'confirmed');
  assert.equal(status(21.3, `${tut} Enter the time in years.`, '1340', 'sig-figs:3 last-digit:1'), 'key-differs', 'the date under a closing that asks years');
});
