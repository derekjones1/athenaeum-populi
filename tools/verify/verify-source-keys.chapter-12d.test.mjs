// Chemistry 2e Section 12.7, read by both source gates against the pinned
// CNXML (docs/briefs/chemistry/run.md §1 step 6a, the hand probe): a part
// that is only a figure of two panels, answered with a capital letter ("(a)
// B; (b) B": the panel, not boron); one graph reading per lettered diagram
// ("E_a = 80 kJ for (a) and 70 kJ for (b)"), each fill-in held to the
// diagram its closing names; the diagram the answer's clause on the
// closing's question names ("so diagram (b) depicts the catalyzed
// reaction"); and a yes or no said in words ("Is NO a catalyst …?" → "NO is a
// catalyst for the same reason …"), where "NO" folded to the option "no".
// Skipped where the bundle is not checked out (CI fetches it).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { judgeKeyedUnit, pageItems } from './verify-source-keys.mjs';
import { coverage, sourceExercises } from './verify-source-coverage.mjs';
import { keyedUnits } from '../lib/keyed-units.mjs';
import { probeModule } from '../source/chemistry-gate-probe.mjs';
import { panelLetter, rowsFor, shapeOf } from '../source/chemistry-shapes.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const file = path.join(root, 'sources/openstax/osbooks-chemistry-bundle/modules/m68795/index.cnxml');
const skip = !existsSync(file);
const xml = skip ? '' : readFileSync(file, 'utf8');
const units = skip ? [] : keyedUnits(xml);
const read = (item) => {
  const verdict = judgeKeyedUnit(item, units);
  return verdict ? [verdict.exercise.id, verdict.status] : null;
};
const held = (item, wrongs, id) => {
  assert.deepEqual(read(item), [id, 'confirmed'], `${item.question.slice(-70)} keyed ${item.answer}`);
  for (const wrong of wrongs) assert.deepEqual(read({ ...item, answer: wrong }), [id, 'key-differs'], `${item.question.slice(-70)} keyed ${wrong}`);
};
const choice = (question, options, answer) => ({ type: 'multiplechoice', question, options, answer });
const selfcheck = (question, model) => ({ type: 'selfcheck', question, model, figures: [] });
const figure = (name) => `{{< mediafigure src="chemistry/${name}" kind="diagram" alt="Two reaction diagrams." >}}\n{{< /mediafigure >}}\n\n`;
// A page's items as the gates read them, each bound to the figure above it.
const onPage = (markdown) => pageItems(markdown).sort((a, b) => a.line - b.line);
const covered = (markdown, id) => coverage(markdown, sourceExercises(xml), { keyedOnly: true }).find((verdict) => verdict.id === id)?.status;

const Q5 = 'Which of the pair of reaction diagrams in the figure above is catalyzed?';
const mc5 = (key) => `{{< multiplechoice question="${Q5}" answer="${key}" hint="h" >}}\n(a)\n(b)\n{{< /multiplechoice >}}\n`;
const Q7 = 'For the following reaction diagram, estimate the activation energy ($E_a$) of the reaction shown in the figure above. Enter the activation energy in kJ.';
const fill7 = (key) => `{{< fillin question="${Q7}" answer="${key}" answerForm="reading:5" answerDisplay="$10\\ \\text{kJ}$" hint="h" >}}\n`;

test('12.7 [5]: under each figure of two panels, one choice of the panels, keyed with the panel the capital letter names', { skip }, () => {
  const page = (a, b) => `${figure('CNX_Chem_12_07_Exercise5a_img')}${mc5(a)}\n${figure('CNX_Chem_12_07_Exercise5b_img')}${mc5(b)}`;
  const [first, second] = onPage(page('(b)', '(b)'));
  assert.deepEqual(read(first), ['fs-idm219276192(a)', 'confirmed']);
  assert.deepEqual(read(second), ['fs-idm219276192(b)', 'confirmed']);
  assert.deepEqual(read({ ...first, answer: '(a)' }), ['fs-idm219276192(a)', 'key-differs']);
  assert.deepEqual(read({ ...second, answer: '(a)' }), ['fs-idm219276192(b)', 'key-differs']);
  // The answer's lead sentence ("The lowering of the transition state energy
  // indicates the effect of a catalyst.") is no part's: no self-check is owed.
  for (const label of ['a', 'b']) assert.equal(covered(page('(b)', '(b)'), `fs-idm219276192(${label})`), 'rendered');
  assert.equal(covered(`${figure('CNX_Chem_12_07_Exercise5a_img')}${mc5('(b)')}`, 'fs-idm219276192(b)'), 'missing');
  // The unkeyed twin (Exercise 4's figures) is not rendered by these.
  assert.equal(covered(page('(b)', '(b)'), 'fs-idm194307024(a)'), 'omitted');
  // The shapes tool reads the capital as the panel, not as boron.
  const part = units.find((unit) => unit.id === 'fs-idm219276192(a)');
  assert.equal(panelLetter(part), 'b');
  assert.equal(shapeOf(part.answer, part.stem).shape, 'formula', 'the answer alone still reads as a formula: the panel is the unit\'s reading');
});

test('12.7 [7]: one graph reading under each figure, held to the source\'s 10 kJ', { skip }, () => {
  const page = `${figure('CNX_Chem_12_07_Exercise7a_img')}${fill7('10')}\n${figure('CNX_Chem_12_07_Exercise7b_img')}${fill7('10')}`;
  const [first, second] = onPage(page);
  held(first, ['20', '35', '45'], 'fs-idm218836096(a)');
  held(second, ['20', '35', '45'], 'fs-idm218836096(b)');
  for (const label of ['a', 'b']) assert.equal(covered(page, `fs-idm218836096(${label})`), 'rendered');
  assert.equal(covered(page, 'fs-idm260004768(a)'), 'omitted', 'Exercise 6, the unkeyed twin, is not rendered');
});

const CYL = 'Reaction diagrams for a chemical process with and without a catalyst are shown in the figure above. Both reactions involve a two-step mechanism with a rate-determining first step. Compute activation energies for the first step of each mechanism, and identify which corresponds to the catalyzed reaction. How do the second steps of these two mechanisms compare?';
const reading = (diagram, key) => ({ type: 'fillin', question: `${CYL} Enter the activation energy of the first step of diagram (${diagram}) in kJ.`, answer: key, form: 'reading:10' });
test('12.7 Check Your Learning: each reading held to its own diagram, the catalyzed diagram the answer\'s clause names, the second steps a self-check', { skip }, () => {
  held(reading('a', '80'), ['70', '20'], 'fs-idm226461504#check');
  held(reading('b', '70'), ['80', '20'], 'fs-idm226461504#check');
  assert.deepEqual(read({ ...reading('a', '80'), question: `${CYL} Enter the activation energy in kJ.` }), ['fs-idm226461504#check', 'key-differs'], 'a closing that names no diagram');
  held(choice(`${CYL} Which diagram corresponds to the catalyzed reaction?`, ['(a)', '(b)'], '(b)'), ['(a)'], 'fs-idm226461504#check');
  assert.deepEqual(read(selfcheck(`${CYL} How do the second steps of these two mechanisms compare?`, 'For the first step, $E_a$ = 80 kJ for (a) and 70 kJ for (b), so diagram (b) depicts the catalyzed reaction. Activation energies for the second steps of both mechanisms are the same, 20 kJ.')), ['fs-idm226461504#check', 'verbatim']);
});

const S3 = 'Consider this scenario and answer the following question: Chlorine atoms resulting from decomposition of chlorofluoromethanes, such as CCl₂F₂, catalyze the decomposition of ozone in the atmosphere. One simplified mechanism for the decomposition is: $\\ce{O3 ->[sunlight] O2 + O}$ $\\ce{O3 + Cl -> O2 + ClO}$ $\\ce{ClO + O -> Cl + O2}$ ';
test('12.7 [3] and [9]: a yes or no said in words; a choice of the stem\'s two readings', { skip }, () => {
  const B = `${S3}Nitric oxide is also involved in the decomposition of ozone by the mechanism: $\\ce{O3 ->[sunlight] O2 + O}$ $\\ce{O3 + NO -> NO2 + O2}$ $\\ce{NO2 + O -> NO + O2}$ Is NO a catalyst for the decomposition? Explain your answer.`;
  // Before: the formula NO folded to the option "no", and "no" was confirmed.
  held(choice(B, ['yes', 'no'], 'yes'), ['no'], 'fs-idm268031984(b)');
  // Its model names part (a) by its position, (b)'s choice standing between ("Stems"):
  // before, the position's words put a short answer under the floor.
  for (const position of ['the item before the previous one', 'the first item of this exercise', 'the previous item']) {
    assert.deepEqual(read(selfcheck(B, `NO is a catalyst for the same reason as in ${position}.`)), ['fs-idm268031984(b)', 'verbatim'], position);
  }
  assert.deepEqual(read(selfcheck(`${S3}Explain why chlorine atoms are catalysts in the gas-phase transformation: $\\ce{2O3 -> 3O2}$.`, 'Chlorine atoms are a catalyst because they react in the second step but are regenerated in the third step. Thus, they are not used up, which is a characteristic of catalysts.')), ['fs-idm268031984(a)', 'verbatim']);
  const Q9 = 'Consider the similarities and differences in the two reaction diagrams shown in the activation-energy exercise above. Do these diagrams represent two different overall reactions, or do they represent the same overall reaction taking place by two different mechanisms? Explain your answer.';
  const O9 = ['two different overall reactions', 'the same overall reaction taking place by two different mechanisms'];
  held(choice(Q9, O9, O9[0]), [O9[1]], 'fs-idm225889216');
  const part = units.find((unit) => unit.id === 'fs-idm268031984(b)');
  assert.ok(rowsFor(part).includes('yes-or-no'), 'the shapes tool names the yes or no');
});

test('12.7: the probe finds nothing, for the right reason', { skip }, () => {
  assert.deepEqual(probeModule(xml).findings, []);
});
