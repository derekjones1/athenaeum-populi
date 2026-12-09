// Chemistry 2e Sections 18.3 (m68831) and 18.4 (m68832): the shapes the
// chapter-18 gate agent met by hand-built items (December 9, 2026).
//   18.3's printed 41: "ΔH° = −109.9 kJ; ΔG° = −154.7 kJ" — each fill-in
//   held to the quantity its closing names.
//   18.3's printed 29: a part's own formula printed as its drawing's label,
//   "B(OH)₃: [structure]" — the formula's parentheses are the formula's.
//   18.4's printed 47: "H = 1+, C = 2+, and N = 3−" — a number with its sign
//   after it, each fill-in held to the element its closing names.
// Skipped where the bundle is not checked out (CI fetches it).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { judgeKeyedUnit, pageItems } from './verify-source-keys.mjs';
import { keyedUnits } from '../lib/keyed-units.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const moduleFile = (id) => path.join(root, `sources/openstax/osbooks-chemistry-bundle/modules/${id}/index.cnxml`);
const skip = !existsSync(moduleFile('m68831')) || !existsSync(moduleFile('m68832'));
const metalloids = skip ? [] : keyedUnits(readFileSync(moduleFile('m68831'), 'utf8'));
const nonmetals = skip ? [] : keyedUnits(readFileSync(moduleFile('m68832'), 'utf8'));

const APPENDIX_G = '[Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/)';
const boronChloride = (closing, answer) => ({
  type: 'fillin', form: 'sig-figs:4 last-digit:1', answer,
  question: `From the data given in ${APPENDIX_G}, determine the standard enthalpy change and the standard free energy change for the following reaction: $\\ce{BCl3(g) + 3H2O(l) -> B(OH)3(s) + 3HCl(g)}$. ${closing}`,
});

test('18.3 printed 41: the enthalpy and the free energy fill-ins are each held to their own quantity', { skip }, () => {
  const enthalpy = 'Enter the standard enthalpy change in kilojoules.';
  const freeEnergy = 'Enter the standard free energy change in kilojoules.';
  assert.equal(judgeKeyedUnit(boronChloride(enthalpy, '-109.9'), metalloids).status, 'confirmed');
  assert.equal(judgeKeyedUnit(boronChloride(freeEnergy, '-154.7'), metalloids).status, 'confirmed');
  assert.notEqual(judgeKeyedUnit(boronChloride(freeEnergy, '-109.9'), metalloids).status, 'confirmed', 'the free energy keyed with the enthalpy');
  assert.notEqual(judgeKeyedUnit(boronChloride(enthalpy, '-154.7'), metalloids).status, 'confirmed', 'the enthalpy keyed with the free energy');
});

const LEWIS = '[Section 7.3 Lewis Symbols and Structures](/physical-sciences/chemistry/07-chemical-bonding-and-molecular-geometry/03-lewis-symbols-and-structures/)';
const lewis = (formula, image) => pageItems(`{{< selfcheck question="Write a Lewis structure for the following molecule: ${formula}. You may wish to review the chapter on chemical bonding (${LEWIS})." hint="h" >}}\n`
  + `{{< mediafigure src="chemistry/CNX_Chem_18_03_Exercise${image}_img" kind="diagram" alt="A Lewis structure." >}}\n{{< /mediafigure >}}\n\n`
  + 'Boron is the central atom, single-bonded to three atoms, and has no lone pairs.\n===CHECKS===\nboron is the central atom\nsingle-bonded to three atoms\n{{< /selfcheck >}}\n')[0];

test('18.3 printed 29: a label that is a formula with parentheses is the part\'s own label, and the drawing is held to its picture', { skip }, () => {
  assert.equal(judgeKeyedUnit(lewis('B(OH)₃', '2e'), metalloids).status, 'confirmed');
  assert.equal(judgeKeyedUnit(lewis('B(CH₃)₃', '2d'), metalloids).status, 'confirmed');
  assert.equal(judgeKeyedUnit(lewis('B(OH)₃', '2d'), metalloids).status, 'key-differs', 'B(OH)₃ shown with B(CH₃)₃\'s drawing');
  assert.equal(judgeKeyedUnit(lewis('H₃BPH₃', '2a'), metalloids).status, 'confirmed');
});

const oxidation = (compound, symbol, answer) => ({
  type: 'fillin', form: 'whole-number', answer,
  question: `Determine the oxidation number of each element in the following compound: ${compound}. Enter the oxidation number of ${symbol} as a signed number, the sign first, as +4 or −2.`,
});

test('18.4 printed 47: "N = 3−" is −3, and each fill-in is held to its element', { skip }, () => {
  const status = (compound, symbol, answer) => judgeKeyedUnit(oxidation(compound, symbol, answer), nonmetals).status;
  for (const [compound, symbol, answer] of [['HCN', 'H', '1'], ['HCN', 'C', '2'], ['HCN', 'N', '-3'], ['OF₂', 'O', '2'], ['OF₂', 'F', '-1'], ['AsCl₃', 'As', '3'], ['AsCl₃', 'Cl', '-1']]) {
    assert.equal(status(compound, symbol, answer), 'confirmed', `${symbol} in ${compound} keyed ${answer}`);
  }
  for (const [compound, symbol, answer] of [['HCN', 'N', '3'], ['HCN', 'H', '2'], ['HCN', 'C', '1'], ['OF₂', 'F', '2'], ['AsCl₃', 'Cl', '1'], ['AsCl₃', 'As', '-1']]) {
    assert.notEqual(status(compound, symbol, answer), 'confirmed', `${symbol} in ${compound} keyed ${answer}`);
  }
});
