// Chemistry 2e Section 17.4 (m68824): an answer of quantities each headed by
// its name and a colon — "standard cell potential: 1.50 V, spontaneous; cell
// potential under stated conditions: 1.43 V, spontaneous" (printed 29) — is
// read as named quantities, and each fill-in is held to the one its closing
// sentence names: the standard cell potential's 1.50 keyed under "Enter the
// cell potential under the stated conditions in volts." is refused, as is
// the swap the other way (the 17.4 gate run, December 3, 2026).
// Skipped where the bundle is not checked out (CI fetches it).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { judgeKeyedUnit } from './verify-source-keys.mjs';
import { askedQuantity, keyedUnits, labelledQuantities } from '../lib/keyed-units.mjs';
import { loadElements } from '../lib/elements.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const moduleFile = path.join(root, 'sources/openstax/osbooks-chemistry-bundle/modules/m68824/index.cnxml');
const skip = !existsSync(moduleFile);
const units = skip ? [] : keyedUnits(readFileSync(moduleFile, 'utf8'));
const elements = skip ? null : loadElements(root);
const read = (item) => judgeKeyedUnit(item, units, { elements });
const STEM = 'Determine the standard cell potential and the cell potential under the stated conditions for the electrochemical reaction described here. State whether it is spontaneous or nonspontaneous under each set of conditions at 298.15 K. $\\ce{Hg(l) + S^2-(aq, 0.10\\ \\mathit{M}) + 2Ag+(aq, 0.25\\ \\mathit{M}) ->}$ $\\ce{2Ag(s) + HgS(s)}$. (Standard reduction potentials are in [Appendix L](/physical-sciences/chemistry/appendices/l-standard-electrode-half-cell-potentials/).)';
const STANDARD = `${STEM} Enter the standard cell potential in volts.`;
const STATED = `${STEM} Enter the cell potential under the stated conditions in volts.`;
const fillin = (question, answer) => ({ type: 'fillin', question, answer, form: 'sig-figs:3 last-digit:1' });

test('quantities headed by a name and a colon are named quantities, each asked by the words only its heading has', () => {
  const entries = labelledQuantities('standard cell potential: 1.50 V, spontaneous; cell potential under stated conditions: 1.43 V, spontaneous');
  assert.deepEqual(entries.map((entry) => entry.numeral.printed), ['1.50', '1.43']);
  assert.equal(askedQuantity(entries, 'Enter the standard cell potential in volts.').numeral.printed, '1.50');
  assert.equal(askedQuantity(entries, 'Enter the cell potential under the stated conditions in volts.').numeral.printed, '1.43');
  // A heading that a number opens is a point (14.7's "0.00 mL: 2.37"), read as before.
  assert.equal(labelledQuantities('0.00 mL: 2.37; 25.00 mL: 8.29')[0].row, 0);
  // Two headings no word tells apart are no named quantities.
  assert.deepEqual(labelledQuantities('cell potential: 1.50 V; cell potential: 1.43 V'), []);
});

test('printed 29(a): each potential is held to its own half of the answer, and the swapped pair is refused', { skip }, () => {
  assert.equal(read(fillin(STANDARD, '1.50')).status, 'confirmed');
  assert.equal(read(fillin(STATED, '1.43')).status, 'confirmed');
  assert.notEqual(read(fillin(STANDARD, '1.43')).status, 'confirmed');
  assert.notEqual(read(fillin(STATED, '1.50')).status, 'confirmed');
});
