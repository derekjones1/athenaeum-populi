// Chemistry 2e Section 17.3 (m68823): a key fetched from a table of
// potentials, one unit from the source's print, is refused — the register of
// data/verification/source-print-differences.json holds only keys an atomic
// mass enters (December 3, 2026).
// Skipped where the bundle is not checked out (CI fetches it).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { judgeKeyedUnit } from './verify-source-keys.mjs';
import { keyedUnits } from '../lib/keyed-units.mjs';
import { loadElements } from '../lib/elements.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const moduleFile = (id) => path.join(root, `sources/openstax/osbooks-chemistry-bundle/modules/${id}/index.cnxml`);
const skip = !existsSync(moduleFile('m68823'));
const units = skip ? [] : keyedUnits(readFileSync(moduleFile('m68823'), 'utf8'));
const elements = skip ? null : loadElements(root);
const read = (item) => judgeKeyedUnit(item, units, { elements });
const TABLE = '(Standard reduction potentials are in the table of selected standard reduction potentials above.)';
const MG_NI = `Calculate the standard cell potential for the following reaction, and note whether the reaction is spontaneous under standard state conditions: $\\ce{Mg(s) + Ni^2+(aq) -> Mg^2+(aq) + Ni(s)}$. ${TABLE} Enter the standard cell potential in volts.`;

test('a potential keyed one unit from the source\'s print (2.116 for +2.115 V), its stem stating no number, is key-differs, never a register row', { skip }, () => {
  assert.equal(read({ type: 'fillin', question: MG_NI, answer: '2.115', form: 'sig-figs:4 last-digit:1' }).status, 'confirmed');
  const verdict = read({ type: 'fillin', question: MG_NI, answer: '2.116', form: 'sig-figs:4 last-digit:1' });
  assert.equal(verdict.status, 'key-differs');
  // The message says what clears it: the source's print, or a disclosed deviation.
  assert.match(verdict.detail, /DISCLOSED_DEVIATIONS/);
});

test('the same potential linked to Appendix L, or named E°, is refused too', { skip }, () => {
  const linked = MG_NI.replace(TABLE, '(Standard reduction potentials are in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/).)');
  assert.equal(read({ type: 'fillin', question: linked, answer: '2.116', form: 'sig-figs:4 last-digit:1' }).status, 'key-differs');
  const bare = MG_NI.replace(` ${TABLE}`, '').replace('standard cell potential in volts', '$E^\\circ_\\text{cell}$ in volts');
  assert.equal(read({ type: 'fillin', question: bare, answer: '2.116', form: 'sig-figs:4 last-digit:1' }).status, 'key-differs');
});

// 11.4's HgCl₂ (m68783, fs-idp13479328): a self-check's model answer is a
// derivation, and a number of it changed — the source's printed result, a
// datum, a molar mass — is a change of the source's answer like a word.
const hgModule = moduleFile('m68783');
const hgSkip = !existsSync(hgModule);
const hgUnits = hgSkip ? [] : keyedUnits(readFileSync(hgModule, 'utf8'));
const HG_QUESTION = 'A sample of HgCl₂ weighing 9.41 g is dissolved in 32.75 g of ethanol, C₂H₅OH ($K_\\text{b}$ = 1.20 °C/*m*). The boiling point elevation of the solution is 1.27 °C. Is HgCl₂ an electrolyte in ethanol? Show your calculations.';
const HG_MODEL = String.raw`$$\Delta\text{bp} = K_\text{b}m = (1.20\ {}^\circ\text{C}/m)\left(\frac{9.41\ \text{g} \times \frac{1\ \text{mol}\ \ce{HgCl2}}{271.496\ \text{g}}}{0.03275\ \text{kg}}\right) = 1.27\ {}^\circ\text{C}$$

The observed change equals the theoretical change; therefore, no dissociation occurs.`;
const hg = (model) => judgeKeyedUnit({ type: 'selfcheck', question: HG_QUESTION, model }, hgUnits, { elements });

test('a self-check model answer that carries the source\'s numbers is confirmed with no change', { skip: hgSkip }, () => {
  const verdict = hg(HG_MODEL);
  assert.ok(['verbatim', 'reworded'].includes(verdict.status));
  assert.equal(verdict.swaps, undefined);
});

test('a number of a self-check\'s derivation changed is a swap a `solution` deviation must disclose: a result, a datum, a molar mass', { skip: hgSkip }, () => {
  assert.deepEqual(hg(HG_MODEL.replace('= 1.27', '= 2.27')).swaps, [['1.27', '2.27']]);
  assert.deepEqual(hg(HG_MODEL.replace('{9.41', '{9.14')).swaps, [['9.41', '9.14']]);
  assert.deepEqual(hg(HG_MODEL.replace('271.496', '271.49')).swaps, [['271.496', '271.49']]);
});

test('11.4\'s HgCl₂ model answer as the page carries it changes 271.496 to 271.49, and a `solution` deviation discloses it (remove the entry: the gate fails)', { skip: hgSkip }, async () => {
  const { DISCLOSED_DEVIATIONS } = await import('./verify-source-keys.mjs');
  const { shortcodes } = await import('../lib/content.mjs');
  const page = 'content/physical-sciences/chemistry/11-solutions-and-colloids/04-colligative-properties.md';
  const item = shortcodes(readFileSync(path.join(root, page), 'utf8'), 'selfcheck').find((entry) => /HgCl₂ weighing/.test(entry.params.question));
  const model = item.inner.split('===CHECKS===')[0].trim();
  assert.deepEqual(hg(model).swaps, [['271.496', '271.49']]);
  assert.ok(DISCLOSED_DEVIATIONS.some((entry) => entry.page === page && entry.exercise === 'fs-idp13479328' && entry.kind === 'solution' && entry.erratum === 3518));
});
