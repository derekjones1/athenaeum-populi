// Chemistry 2e Section 17.3 (m68823), read by the keys gate against the
// pinned CNXML: the gate agent's hand-built probe (December 3, 2026). Each
// item is built as the page carries it under the parent's rulings, and its
// right key is confirmed and a wrong one refused.
// Skipped where the bundle is not checked out (CI fetches it).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { judgeKeyedUnit, reactionClause } from './verify-source-keys.mjs';
import { keyedUnits, printedNumerals } from '../lib/keyed-units.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const moduleFile = (id) => path.join(root, `sources/openstax/osbooks-chemistry-bundle/modules/${id}/index.cnxml`);
const skip = !existsSync(moduleFile('m68823'));
const potentials = skip ? [] : keyedUnits(readFileSync(moduleFile('m68823'), 'utf8'));
const read = (item) => {
  const verdict = judgeKeyedUnit(item, potentials);
  return verdict ? [verdict.exercise.id, verdict.swaps ? 'swapped' : verdict.status] : null;
};
const TABLE = '(Standard reduction potentials are in the table of selected standard reduction potentials above.)';
const fillin = (question, answer, form) => ({ type: 'fillin', question, answer, form });
const choice = (question, answer) => ({ type: 'multiplechoice', question, options: ['spontaneous', 'nonspontaneous'], answer });

test('a stray space after a decimal point — "−0. 47 V" (17.3 Example 1\'s Check Your Learning) — is one numeral, −0.47', () => {
  assert.deepEqual(printedNumerals('−0. 47 V').map((numeral) => numeral.printed), ['−0.47']);
  assert.deepEqual(printedNumerals('0. 5 g').map((numeral) => numeral.printed), ['0.5']);
  // A sentence that ends at a number is untouched: only a leading zero is read so.
  assert.deepEqual(printedNumerals('It is 10. 47 more.').map((numeral) => numeral.printed), ['10', '47']);
});

test('17.3 Example 1\'s Check Your Learning: −0.47 V confirmed against the source\'s "−0. 47 V", and a wrong key refused', { skip }, () => {
  const question = `A galvanic cell has a copper anode in 1 *M* copper(II) nitrate and a silver cathode in 1 *M* silver nitrate, as in the figure of the galvanic cell based on copper and silver(I) ions in [Section 17.2](/physical-sciences/chemistry/17-electrochemistry/02-galvanic-cells/). What is the standard cell potential expected if the silver cathode half-cell is replaced with a lead half-cell: $\\ce{Pb^2+(aq) + 2e- -> Pb(s)}$? ${TABLE} Enter the standard cell potential in volts.`;
  assert.deepEqual(read(fillin(question, '-0.47', 'sig-figs:2 last-digit:1')), ['fs-idm10620896#check', 'confirmed']);
  assert.equal(read(fillin(question, '0.47', 'sig-figs:2 last-digit:1'))[1], 'key-differs');
  assert.equal(read(fillin(question, '-0.57', 'sig-figs:2 last-digit:1'))[1], 'key-differs');
});

test('17.3 Example 1\'s Check Your Learning, its source\'s figure reference kept as another section\'s figure named and linked, its cell restated in "(That cell has …)": paired and confirmed (gate round 2)', { skip }, async () => {
  const { withoutCrossReference } = await import('../lib/keyed-units.mjs');
  const question = 'What is the standard cell potential expected if the silver cathode half-cell in the figure of the galvanic cell based on copper and silver(I) ions in [Section 17.2 Galvanic Cells](/physical-sciences/chemistry/17-electrochemistry/02-galvanic-cells/) is replaced with a lead half-cell: $\\ce{Pb^2+(aq) + 2e- -> Pb(s)}$? (That cell has a copper anode in 1 *M* copper(II) nitrate and a silver cathode in 1 *M* silver nitrate. Standard reduction potentials are in the table of selected standard reduction potentials above.) Enter the standard cell potential in volts.';
  assert.deepEqual(read(fillin(question, '-0.47', 'sig-figs:2 last-digit:1')), ['fs-idm10620896#check', 'confirmed']);
  assert.equal(read(fillin(question, '-0.57', 'sig-figs:2 last-digit:1'))[1], 'key-differs');
  // The phrase may hold a parenthesis of its own ("silver(I)"); the restating parenthesis opens "(That …".
  assert.doesNotMatch(withoutCrossReference('A cell in the figure of the cell based on copper and silver(I) ions in Section 17.2 is shown. (That cell has a copper anode.) Enter it.'), /figure|That cell/);
  // A real figure of this page is no cross-reference.
  assert.equal(withoutCrossReference('What is shown in the figure of the cell above? (That cell has a copper anode.)'), null);
});

test('the gate probe builds 17.3 Example 1\'s Check Your Learning keyed −0.47, as the gate reads the source\'s "−0. 47 V", and finds nothing in 17.3', { skip }, async () => {
  const { probeModule } = await import('../source/chemistry-gate-probe.mjs');
  assert.deepEqual(probeModule(readFileSync(moduleFile('m68823'), 'utf8')).findings, []);
});

test('reactionClause: the segment of the one reaction a closing names, only where the stem names two or more', () => {
  const answer = 'I 2 ( s ) + 2 Br^{−} ( a q ) ⟶ 2 I^{−} ( a q ) + Br 2 ( l ) E^{°} cell = –0.5518 V (nonspontaneous) Br 2 ( s ) + 2 I^{−} ( a q ) ⟶ 2 Br^{−} ( a q ) + I 2 ( s ) E^{°} cell = +0.5518 V (spontaneous)';
  const stem = 'Use the data in to predict the spontaneity of the oxidation of bromide ion by molecular iodine under standard state conditions, supporting the prediction by calculating the standard cell potential for the reaction. Repeat for the oxidation of iodide ion by molecular bromine.';
  assert.match(reactionClause(answer, stem, 'Enter the standard cell potential of the oxidation of bromide ion by molecular iodine in volts.'), /–0\.5518 V \(nonspontaneous\)$/);
  assert.match(reactionClause(answer, stem, 'Is the oxidation of iodide ion by molecular bromine spontaneous or nonspontaneous under standard state conditions?'), /\+0\.5518 V \(spontaneous\)$/);
  assert.equal(reactionClause(answer, stem, 'Enter the standard cell potential in volts.'), null);
  assert.equal(reactionClause('+2.115 V (spontaneous)', 'Calculate the standard cell potential for the following reaction.', 'Enter the standard cell potential of the oxidation of bromide ion by molecular iodine in volts.'), null);
});

test('17.3 Example 2\'s Check Your Learning: per reaction, the potential and the verdict are held to that reaction\'s own clause', { skip }, () => {
  const stem = 'Use the data in the table of selected standard reduction potentials above to predict the spontaneity of the oxidation of bromide ion by molecular iodine under standard state conditions, supporting the prediction by calculating the standard cell potential for the reaction. Repeat for the oxidation of iodide ion by molecular bromine.';
  const first = 'the oxidation of bromide ion by molecular iodine';
  const second = 'the oxidation of iodide ion by molecular bromine';
  const potential = (which) => `${stem} Enter the standard cell potential of ${which} in volts.`;
  const verdict = (which) => `${stem} Is ${which} spontaneous or nonspontaneous under standard state conditions?`;
  const id = 'fs-idm226975904#check';
  assert.deepEqual(read(fillin(potential(first), '-0.5518', 'sig-figs:4 last-digit:1')), [id, 'confirmed']);
  assert.deepEqual(read(fillin(potential(second), '0.5518', 'sig-figs:4 last-digit:1')), [id, 'confirmed']);
  assert.deepEqual(read(fillin(potential(first), '0.5518', 'sig-figs:4 last-digit:1')), [id, 'key-differs']);
  assert.deepEqual(read(fillin(potential(second), '-0.5518', 'sig-figs:4 last-digit:1')), [id, 'key-differs']);
  assert.deepEqual(read(choice(verdict(first), 'nonspontaneous')), [id, 'confirmed']);
  assert.deepEqual(read(choice(verdict(second), 'spontaneous')), [id, 'confirmed']);
  assert.deepEqual(read(choice(verdict(first), 'spontaneous')), [id, 'key-differs']);
  assert.deepEqual(read(choice(verdict(second), 'nonspontaneous')), [id, 'key-differs']);
});

test('17.3 Example 2\'s Check Your Learning: a model answer whose equations change a state symbol, or exchange the verdicts, is a change the gate reports', { skip }, () => {
  const stem = 'Use the data in the table of selected standard reduction potentials above to predict the spontaneity of the oxidation of bromide ion by molecular iodine under standard state conditions, supporting the prediction by calculating the standard cell potential for the reaction. Repeat for the oxidation of iodide ion by molecular bromine.';
  const model = (one, two, first = '−0.5518 V (nonspontaneous)', second = '+0.5518 V (spontaneous)') => `$\\ce{I2(s) + 2Br-(aq) -> 2I-(aq) + Br2(${one})}$, $E^\\circ_\\text{cell}$ = ${first}; $\\ce{Br2(${two}) + 2I-(aq) -> 2Br-(aq) + I2(s)}$, $E^\\circ_\\text{cell}$ = ${second}.`;
  const selfcheck = (text) => ({ type: 'selfcheck', question: stem, model: text, figures: [] });
  assert.deepEqual(read(selfcheck(model('l', 's'))), ['fs-idm226975904#check', 'verbatim']);
  const corrected = judgeKeyedUnit(selfcheck(model('aq', 'aq')), potentials);
  assert.deepEqual(corrected.swaps, [['l', 'aq'], ['s', 'aq']]);
  assert.ok(judgeKeyedUnit(selfcheck(model('l', 's', '+0.5518 V (spontaneous)', '−0.5518 V (nonspontaneous)')), potentials).swaps);
});
