// Chemistry 2e Section 16.4 (m68819), read by the keys gate against the
// pinned CNXML: the gate findings GF-2 to GF-5 of chapter 16's run 2
// (December 2, 2026). Each item is built as the page carries it under the
// parent's rulings, and its right key is confirmed and a wrong one refused.
// Skipped where the bundle is not checked out (CI fetches it).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { conditionalUnwrapped, judgeKeyedUnit, swappedWords } from './verify-source-keys.mjs';
import { keyedUnits } from '../lib/keyed-units.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const moduleFile = path.join(root, 'sources/openstax/osbooks-chemistry-bundle/modules/m68819/index.cnxml');
const skip = !existsSync(moduleFile);
const units = skip ? [] : keyedUnits(readFileSync(moduleFile, 'utf8'));
const read = (item) => {
  const verdict = judgeKeyedUnit(item, units);
  return verdict ? [verdict.exercise.id, verdict.status] : null;
};
const held = (item, wrongs, id) => {
  assert.deepEqual(read(item), [id, 'confirmed'], `${String(item.question).slice(-70)} keyed ${item.answer}`);
  for (const wrong of wrongs) assert.deepEqual(read({ ...item, answer: wrong }), [id, 'key-differs'], `${String(item.question).slice(-70)} keyed ${wrong}`);
};
const fillin = (question, answer, form) => ({ type: 'fillin', question, answer, form });
const choice = (question, options, answer) => ({ type: 'multiplechoice', question, options, answer });
const G = '[Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/)';
const SPONTANEITY = ['spontaneous', 'nonspontaneous'];

test('16.4 printed 45 (GF-2): a chain is read in the sentence that prints the asked unit, not on a later "= 0"', { skip }, () => {
  const stem = 'Consider the following reaction at 298 K: $\\ce{N2O4(g) <=> 2NO2(g)}$, $K_P$ = 0.142. What is the standard free energy change at this temperature?';
  for (const closing of ['Enter the standard free energy change in kJ/mol.', 'Enter $\\Delta G^\\circ$ in kJ/mol.', 'Enter the standard free energy change in kilojoules per mole.']) {
    held(fillin(`${stem} ${closing}`, '4.84', 'sig-figs:3 last-digit:1'), ['6.05', '-4.84'], 'fs-idm104559776');
  }
  // The "= 0" the answer closes on is no key under a closing that names the unit.
  for (const closing of ['Enter the standard free energy change in kJ/mol.', 'Enter $\\Delta G^\\circ$ in kJ/mol.']) {
    assert.deepEqual(read(fillin(`${stem} ${closing}`, '0', 'sig-figs:1 last-digit:1')), ['fs-idm104559776', 'key-differs']);
  }
});

test('16.4 printed 64 (GF-3): one choice per quantity, held to the clause that names it', { skip }, () => {
  const stem = 'When ammonium chloride is added to water and stirred, it dissolves spontaneously and the resulting solution feels cold. Without doing any calculations, deduce the signs of $\\Delta G$, $\\Delta H$, and $\\Delta S$ for this process, and justify your choices.';
  const sign = (symbol, answer) => choice(`${stem} Is $\\Delta ${symbol}$ positive or negative?`, ['positive', 'negative'], answer);
  held(sign('G', 'negative'), ['positive'], 'fs-idm114483936');
  held(sign('H', 'positive'), ['negative'], 'fs-idm114483936');
  held(sign('S', 'positive'), ['negative'], 'fs-idm114483936');
});

test('16.4 Example 1\'s Check Your Learning (GF-4): "nonspontaneous (not spontaneous)" names nonspontaneous', { skip }, () => {
  const question = `Use standard enthalpy and entropy data from ${G} to calculate the standard free energy change for the reaction shown here (298 K): $\\ce{C2H6(g) -> H2(g) + C2H4(g)}$. What does the computed value for $\\Delta G^\\circ$ say about the spontaneity of this process? Is the reaction spontaneous or nonspontaneous at 25 °C?`;
  held(choice(question, SPONTANEITY, 'nonspontaneous'), ['spontaneous'], 'fs-idm117444432#check');
});

test('16.4 Example 2\'s Check Your Learning (GF-5): "(a) … and (b) …" with a shared tail binds each part', { skip }, () => {
  const part = (using) => `Calculate $\\Delta G^\\circ$ using ${using} (${G}). Does the result indicate the reaction to be spontaneous or nonspontaneous at 25 °C? $\\ce{C2H4(g) -> H2(g) + C2H2(g)}$.`;
  held(fillin(`${part('free energies of formation')} Enter the standard free energy change in kJ/mol.`, '140.8', 'sig-figs:4 last-digit:1'), ['141.5'], 'fs-idm202485584#check(a)');
  held(fillin(`${part('enthalpies of formation and entropies')} Enter the standard free energy change in kJ/mol.`, '141.5', 'sig-figs:4 last-digit:1'), ['140.8'], 'fs-idm202485584#check(b)');
  held(choice(part('free energies of formation'), SPONTANEITY, 'nonspontaneous'), ['spontaneous'], 'fs-idm202485584#check(a)');
  held(choice(part('enthalpies of formation and entropies'), SPONTANEITY, 'nonspontaneous'), ['spontaneous'], 'fs-idm202485584#check(b)');
});

test('16.4 printed 45\'s self-check: "$-RT \\ln K$" carries the source\'s "− R T ln K"; a changed letter or operator is refused', { skip }, () => {
  const unit = units.find((entry) => entry.id === 'fs-idm104559776');
  const model = (math) => `The standard free energy change is $\\Delta G^\\circ = ${math}$ = 4.84 kJ/mol. When reactants and products are in their standard states (1 bar or 1 atm), $Q$ = 1. As the reaction proceeds toward equilibrium, the reaction shifts left (the amount of products drops while the amount of reactants increases): $Q$ < 1, and $\\Delta G$ becomes less positive as it approaches zero. At equilibrium, $Q = K$, and $\\Delta G$ = 0.`;
  assert.deepEqual(swappedWords(model('-RT \\ln K'), unit.answer), [], 'the product RT is the source\'s R T, and \\ln prints "ln"');
  assert.deepEqual(swappedWords(model('-RT \\ln K'), unit.answer, { all: true }), []);
  assert.deepEqual(swappedWords(model('-RS \\ln K'), unit.answer), [['r t', 'rs']], 'a changed letter is a changed word');
  assert.deepEqual(swappedWords(model('-RT \\log K'), unit.answer), [['r t ln', 'rt log']], 'a changed operator is a changed word');
});

test('16.4 printed 62: a fill-in a part asks for, set BEFORE its choice (judgment-with-number), is no further item', () => {
  // (a) "Is the forward reaction spontaneous under standard conditions?" — a choice alone;
  // (b) "Calculate ΔG … spontaneity under these conditions" — the number first, then the choice.
  const record = (part, type, line, followup = false) => ({ group: 'fs-idm222211904', unit: `fs-idm222211904(${part})`, type, line, options: type === 'multiplechoice' ? SPONTANEITY : undefined, followup });
  assert.deepEqual(conditionalUnwrapped([record('a', 'multiplechoice', 997), record('b', 'fillin', 1008), record('b', 'multiplechoice', 1020)]), []);
  // …read in page order, though `pageItems` hands the gate the multiple choices first.
  assert.deepEqual(conditionalUnwrapped([record('a', 'multiplechoice', 997), record('b', 'multiplechoice', 1020), record('b', 'fillin', 1008)]), []);
  // A part's fill-in before its choice still counts as that part's item: every part with one
  // (13.2's printed 29, (c)'s "Q undefined" a self-check after its choice) is no giveaway, as before.
  assert.deepEqual(conditionalUnwrapped([record('a', 'fillin', 1), record('a', 'multiplechoice', 5), record('b', 'fillin', 10), record('b', 'multiplechoice', 15),
    record('c', 'multiplechoice', 20), record('c', 'selfcheck', 25)]), []);
  // The same fill-in AFTER the part's choice is still a further item in the open…
  assert.deepEqual(conditionalUnwrapped([record('a', 'multiplechoice', 997), record('b', 'multiplechoice', 1008), record('b', 'fillin', 1020)]).map((offender) => offender.line), [1020]);
  // …and only a fill-in is read so: a text-in or self-check before the choice is still named.
  assert.deepEqual(conditionalUnwrapped([record('a', 'multiplechoice', 997), record('b', 'textin', 1008), record('b', 'multiplechoice', 1020)]).map((offender) => offender.line), [1008]);
  // A further item after the choice is named though a fill-in stands before it.
  assert.deepEqual(conditionalUnwrapped([record('a', 'multiplechoice', 997), record('b', 'fillin', 1008), record('b', 'multiplechoice', 1020), record('b', 'textin', 1030)]).map((offender) => offender.line), [1030]);
});
