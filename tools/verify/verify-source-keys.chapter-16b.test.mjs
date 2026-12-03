// Chemistry 2e Section 16.3 (m68818), read by the keys gate against the
// pinned CNXML: the gate findings G1–G4 of chapter 16's run 2 (December 2,
// 2026). Each item is built as the page carries it under the parent's
// rulings — the stem, the appendix parenthesis, the closing sentence, the
// ruled form — and its right key is confirmed and a wrong one refused.
// Skipped where the bundle is not checked out (CI fetches it).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DISCLOSED_DEVIATIONS, gateState, judgeKeyedUnit, judgeSectionPage, temperatureClause } from './verify-source-keys.mjs';
import { keyedUnits } from '../lib/keyed-units.mjs';
import { loadElements } from '../lib/elements.mjs';
import { figureRows, rowsFor, stemData } from '../source/chemistry-shapes.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const moduleFile = path.join(root, 'sources/openstax/osbooks-chemistry-bundle/modules/m68818/index.cnxml');
const skip = !existsSync(moduleFile);
const xml = skip ? '' : readFileSync(moduleFile, 'utf8');
const units = skip ? [] : keyedUnits(xml);
const elements = skip ? null : loadElements(root);
const read = (item) => {
  const verdict = judgeKeyedUnit(item, units, { elements });
  return verdict ? [verdict.exercise.id, verdict.status] : null;
};
const held = (item, wrongs, id) => {
  assert.deepEqual(read(item), [id, 'confirmed'], `${String(item.question).slice(-70)} keyed ${item.answer}`);
  for (const wrong of wrongs) assert.deepEqual(read({ ...item, answer: wrong }), [id, 'key-differs'], `${String(item.question).slice(-70)} keyed ${wrong}`);
};
const fillin = (question, answer, form) => ({ type: 'fillin', question, answer, form });
const choice = (question, options, answer) => ({ type: 'multiplechoice', question, options, answer });
const G = '[Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/)';
const PAREN = `(Standard entropies are in ${G}.)`;
const change21 = (reaction) => `Calculate $\\Delta S^\\circ$ for the following change: $\\ce{${reaction}}$. ${PAREN} Enter the entropy change in J/K.`;

test('16.3 printed 21(d), (e) (G1): the added parenthesis "(Standard entropies are in [Appendix G](…).)" binds no other unit', { skip }, () => {
  held(fillin(change21('H2O(l) -> H2O(g)'), '118.8', 'sig-figs:4 last-digit:1'), ['24.7', '-326.6'], 'fs-idp33735696(d)');
  held(fillin(change21('2H2(g) + O2(g) -> 2H2O(l)'), '-326.6', 'sig-figs:4 last-digit:1'), ['24.7', '118.8'], 'fs-idp33735696(e)');
  // Example 16.6's Check Your Learning, under the same parenthesis, is still its own.
  const cyl = `Calculate the standard entropy change for the following reaction: $\\ce{Ca(OH)2(s) -> CaO(s) + H2O(l)}$. ${PAREN} Enter the standard entropy change in J/K.`;
  held(fillin(cyl, '24.7', 'sig-figs:3 last-digit:1'), ['118.8'], 'fs-idp34274768#check');
});

test('16.3 printed 21(a), (c) and Example 16.5\'s Check Your Learning (G2): a key corrected where no atomic mass enters is a correction, not data-differs', { skip }, () => {
  assert.deepEqual(read(fillin(change21('SnCl4(l) -> SnCl4(g)'), '107.2', 'sig-figs:4 last-digit:1')), ['fs-idp33735696(a)', 'figures-differ']);
  assert.deepEqual(read(fillin(change21('Cu(s) -> Cu(g)'), '133.23', 'sig-figs:5 last-digit:1')), ['fs-idp33735696(c)', 'figures-differ']);
  const cyl = 'Calculate the standard entropy change for the following process: $\\ce{H2(g) + C2H4(g) -> C2H6(g)}$. Enter the standard entropy change in J/K.';
  assert.deepEqual(read(fillin(cyl, '-120.8', 'sig-figs:4 last-digit:1')), ['fs-idp173892208#check', 'key-differs']);
  // The page: each fails until its `key` entry is filed, and reads "on purpose" after; no register row, no atomic-mass note.
  const page = 'content/physical-sciences/chemistry/16-thermodynamics/03-the-second-and-third-laws-of-thermodynamics.md';
  const shortcode = (item) => `{{< fillin\n  question="${item.question}"\n  answer="${item.answer}"\n  answerForm="${item.form}"\n  hint="h"\n>}}\n`;
  const markdown = `## Practice\n\n${[
    fillin(change21('SnCl4(l) -> SnCl4(g)'), '107.2', 'sig-figs:4 last-digit:1'),
    fillin(change21('Cu(s) -> Cu(g)'), '133.23', 'sig-figs:5 last-digit:1'),
    fillin(cyl, '-120.8', 'sig-figs:4 last-digit:1'),
  ].map(shortcode).join('\n')}`;
  const run = (scratch) => {
    const state = gateState(root, [...DISCLOSED_DEVIATIONS.filter((entry) => entry.page !== page), ...scratch]);
    judgeSectionPage(state, { localPath: page, book: 'chemistry' }, markdown, xml);
    return state;
  };
  const bare = run([]);
  assert.equal(bare.differences.length, 0, 'no register row');
  assert.equal(bare.failures.length, 3, bare.failures.map((failure) => failure.detail).join('\n'));
  assert.ok(bare.failures.every((failure) => /DISCLOSED_DEVIATIONS line \(kind "key"\)/.test(failure.detail)));
  const entry = (exercise, key) => ({ page, exercise, kind: 'key', key, erratum: 0, reason: 'test' });
  const filed = run([entry('fs-idp33735696(a)', '107.2'), entry('fs-idp33735696(c)', '133.23'), entry('fs-idp173892208#check', '-120.8')]);
  assert.deepEqual(filed.failures, []);
  assert.equal(filed.notes.filter((note) => /keys against the source on purpose/.test(note)).length, 3);
});

const NACL = 'By calculating $\\Delta S_\\text{univ}$ at each temperature, determine if the melting of 1 mole of NaCl(*s*) is spontaneous at 500 °C and at 700 °C. $S^\\circ_{\\ce{NaCl(s)}}$ = 72.11 J/(mol K); $S^\\circ_{\\ce{NaCl(l)}}$ = 95.06 J/(mol K); $\\Delta H^\\circ_\\text{fusion}$ = 27.95 kJ/mol.';
const SPONTANEITY = ['spontaneous', 'nonspontaneous'];

test('16.3 printed 27 (G3): "not spontaneous" in the answer names "nonspontaneous", never "spontaneous"', { skip }, () => {
  for (const temperature of ['500', '700']) {
    const question = `${NACL} At ${temperature} °C, is the melting spontaneous or nonspontaneous?`;
    held(choice(question, SPONTANEITY, 'nonspontaneous'), ['spontaneous'], 'fs-idp194136688');
  }
  // A yes/no on "spontaneous" keyed wrong is no prose key.
  const yesNo = choice(`${NACL} Is the melting spontaneous at 500 °C?`, ['yes', 'no'], 'yes');
  assert.notDeepEqual(read(yesNo), ['fs-idp194136688', 'prose-key'], 'keyed yes');
  assert.notDeepEqual(read(yesNo), ['fs-idp194136688', 'confirmed'], 'keyed yes');
});

// The stem as the page prints it: the example's data restated, then the Check Your Learning whole.
const ICE = 'The entropy change for the process $\\ce{H2O(s) -> H2O(l)}$ is 22.1 J/K and requires that the surroundings transfer 6.00 kJ of heat to the system, at −10.00 °C and at +10.00 °C. Using this information, determine if liquid water will spontaneously freeze at the same temperatures. What can you say about the values of $\\Delta S_\\text{univ}$?';

test('16.3 Example 16.4\'s Check Your Learning (G4): each item is held to the clause of the temperature its closing names', { skip }, () => {
  const value = (temperature) => fillin(`${ICE} Enter $\\Delta S_\\text{univ}$ for the freezing at ${temperature} °C in J/K.`, '', 'sig-figs:1 last-digit:0');
  held({ ...value('−10.00'), answer: '0.7' }, ['-0.9', '-0.7'], 'fs-idp33042160#check');
  held({ ...value('+10.00'), answer: '-0.9' }, ['0.7', '0.9'], 'fs-idp33042160#check');
  const judged = (temperature, answer) => choice(`${ICE} At ${temperature} °C, is the freezing spontaneous or nonspontaneous?`, SPONTANEITY, answer);
  held(judged('−10.00', 'spontaneous'), ['nonspontaneous'], 'fs-idp33042160#check');
  held(judged('+10.00', 'nonspontaneous'), ['spontaneous'], 'fs-idp33042160#check');
  // A yes/no on the same judgment is held to its temperature's clause too.
  const will = (temperature, answer) => choice(`${ICE} Will liquid water spontaneously freeze at ${temperature} °C?`, ['yes', 'no'], answer);
  held(will('−10.00', 'yes'), ['no'], 'fs-idp33042160#check');
  held(will('+10.00', 'no'), ['yes'], 'fs-idp33042160#check');
});

test('temperatureClause: one clause per signed temperature, only when the closing names one', () => {
  const answer = 'Entropy is a state function, so ΔS = −22.1 J/K. At −10.00 °C spontaneous, +0.7 J/K; at +10.00 °C nonspontaneous, −0.9 J/K.';
  assert.equal(temperatureClause(answer, 'Enter ΔS for the freezing at −10.00 °C in J/K.'), 'spontaneous, +0.7 J/K');
  assert.equal(temperatureClause(answer, 'At +10.00 °C, is the freezing spontaneous or nonspontaneous?'), 'nonspontaneous, −0.9 J/K');
  assert.equal(temperatureClause(answer, 'Enter ΔS in J/K.'), null);
  assert.equal(temperatureClause(answer, 'At 25 °C, is it spontaneous?'), null);
  assert.equal(temperatureClause('melting is not spontaneous at either of them', 'At 500 °C, is the melting spontaneous?'), null);
});

test('T1 (16.3): a sign condition "ΔS_univ < 0" is no ordering; "standard conditions and 25 °C" is no datum', { skip }, () => {
  const unit = (id) => units.find((entry) => entry.id === id);
  assert.ok(!rowsFor(unit('fs-idp194136688')).includes('ordering'), 'printed 27');
  assert.ok(rowsFor({ keyed: true, stem: 'Arrange in order of increasing radius: Li, Rb, N, F.', answer: 'F < N < Li < Rb' }).includes('ordering'), 'an ordering still is one');
  assert.deepEqual(stemData('Use the standard entropy data in Appendix G to determine the change in entropy for each of the following reactions. All the processes occur at the standard conditions and 25 °C.'), []);
  assert.deepEqual(stemData('The reaction is run at 25 °C.').map((datum) => datum.printed), ['25'], 'a temperature that is no standard-conditions clause stays a datum');
  for (const label of ['a', 'b', 'c', 'd', 'e', 'f']) assert.deepEqual(figureRows(unit(`fs-idp127896592(${label})`)).flatMap((row) => row.flags).filter((flag) => flag === 'figures'), [], `29(${label})`);
});
