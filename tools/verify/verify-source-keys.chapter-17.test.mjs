// Chemistry 2e Sections 17.1 (m68821) and 17.2 (m68822), read by the keys
// gate against the pinned CNXML: the gate probe of chapter 17 (December 3,
// 2026). Each item is built as the page carries it under the parent's
// rulings, and its right key is confirmed and a wrong one refused.
// Skipped where the bundle is not checked out (CI fetches it).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { judgeKeyedUnit } from './verify-source-keys.mjs';
import { keyedUnits } from '../lib/keyed-units.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const moduleFile = (id) => path.join(root, `sources/openstax/osbooks-chemistry-bundle/modules/${id}/index.cnxml`);
const skip = !existsSync(moduleFile('m68821')) || !existsSync(moduleFile('m68822'));
const redox = skip ? [] : keyedUnits(readFileSync(moduleFile('m68821'), 'utf8'));
const galvanic = skip ? [] : keyedUnits(readFileSync(moduleFile('m68822'), 'utf8'));
const read = (item, units) => {
  const verdict = judgeKeyedUnit(item, units);
  return verdict ? [verdict.exercise.id, verdict.swaps ? 'swapped' : verdict.status] : null;
};
const PASSING = ['confirmed', 'verbatim', 'reworded'];
const choice = (question, options, answer) => ({ type: 'multiplechoice', question, options, answer });
const selfcheck = (question, model) => ({ type: 'selfcheck', question, model, figures: [] });

test('17.1 printed 7 and 17.2 printed 5 (GF-1): "Oxidized = reducing agent: X; reduced = oxidizing agent: Y" holds a role choice to the role its closing asks', { skip }, () => {
  const parts = [
    [redox, 'fs-idp52202560(a)', 'Identify the oxidant and reductant of the following reaction: $\\ce{SO3^2-(aq) + Cu(OH)2(s) -> SO4^2-(aq) + Cu(OH)(s)}$.', ['SO₃²⁻', 'Cu(OH)₂'], 'SO₃²⁻', 'Cu(OH)₂'],
    [redox, 'fs-idp52202560(b)', 'Identify the oxidant and reductant of the following reaction: $\\ce{O2(g) + Mn(OH)2(s) -> MnO2(s)}$.', ['O₂', 'Mn(OH)₂'], 'Mn(OH)₂', 'O₂'],
    [redox, 'fs-idp52202560(c)', 'Identify the oxidant and reductant of the following reaction: $\\ce{NO3-(aq) + H2(g) -> NO(g)}$.', ['NO₃⁻', 'H₂'], 'H₂', 'NO₃⁻'],
    [redox, 'fs-idp52202560(d)', 'Identify the oxidant and reductant of the following reaction: $\\ce{Al(s) + CrO4^2-(aq) ->}$ $\\ce{Al(OH)3(s) + Cr(OH)4-(aq)}$.', ['Al', 'CrO₄²⁻'], 'Al', 'CrO₄²⁻'],
    [galvanic, 'fs-idm20230112(a)', 'Identify the oxidant and reductant in the following reaction: $\\ce{Al(s) + Zr^4+(aq) -> Al^3+(aq) + Zr(s)}$.', ['Al(*s*)', 'Zr⁴⁺(*aq*)'], 'Al(*s*)', 'Zr⁴⁺(*aq*)'],
    [galvanic, 'fs-idm20230112(b)', 'Identify the oxidant and reductant in the following reaction: $\\ce{Ag+(aq) + NO(g) -> Ag(s) + NO3-(aq)}$ (acidic solution).', ['Ag⁺(*aq*)', 'NO(*g*)'], 'NO(*g*)', 'Ag⁺(*aq*)'],
    [galvanic, 'fs-idm20230112(c)', 'Identify the oxidant and reductant in the following reaction: $\\ce{SiO3^2-(aq) + Mg(s) -> Si(s) + Mg(OH)2(s)}$ (basic solution).', ['SiO₃²⁻(*aq*)', 'Mg(*s*)'], 'Mg(*s*)', 'SiO₃²⁻(*aq*)'],
    [galvanic, 'fs-idm20230112(d)', 'Identify the oxidant and reductant in the following reaction: $\\ce{ClO3-(aq) + MnO2(s) -> Cl-(aq) + MnO4-(aq)}$ (basic solution).', ['ClO₃⁻(*aq*)', 'MnO₂(*s*)'], 'MnO₂(*s*)', 'ClO₃⁻(*aq*)'],
  ];
  for (const [units, id, stem, options, reductant, oxidant] of parts) {
    for (const [closing, right, wrong] of [
      ['Which reactant is the oxidizing agent?', oxidant, reductant],
      ['Which reactant is the reducing agent?', reductant, oxidant],
      ['Which reactant is oxidized?', reductant, oxidant],
      ['Which reactant is reduced?', oxidant, reductant],
    ]) {
      assert.deepEqual(read(choice(`${stem} ${closing}`, options, right), units), [id, 'confirmed'], `${id} ${closing} keyed ${right}`);
      assert.deepEqual(read(choice(`${stem} ${closing}`, options, wrong), units), [id, 'key-differs'], `${id} ${closing} keyed ${wrong}`);
    }
  }
});

test('17.1 printed 5: the role-per-segment answer "Oxidized: …; reduced: …; oxidizing agent: …" still holds its choice', { skip }, () => {
  const stem = 'Identify the oxidant and reductant of the following reaction: $\\ce{H2O2 + Sn^2+ -> H2O + Sn^4+}$.';
  assert.deepEqual(read(choice(`${stem} Which reactant is the oxidizing agent?`, ['H₂O₂', 'Sn²⁺'], 'H₂O₂'), redox), ['fs-idp35560976(a)', 'confirmed']);
  assert.deepEqual(read(choice(`${stem} Which reactant is the oxidizing agent?`, ['H₂O₂', 'Sn²⁺'], 'Sn²⁺'), redox), ['fs-idp35560976(a)', 'key-differs']);
  assert.deepEqual(read(choice(`${stem} Which reactant is the reducing agent?`, ['H₂O₂', 'Sn²⁺'], 'Sn²⁺'), redox), ['fs-idp35560976(a)', 'confirmed']);
});

test('17.2 printed 1 and Example 1\'s Check Your Learning (GF-2): a cell schematic\'s model answer carries the source\'s schematic, half-cell for half-cell and bar for bar', { skip }, () => {
  const lead = 'Write a cell schematic for the following cell reaction, using platinum as an inert electrode as needed:';
  const cases = [
    ['fs-idm154595184(a)', `${lead} $\\ce{Mg(s) + Ni^2+(aq) -> Mg^2+(aq) + Ni(s)}$.`, 'Mg(s) \\mid Mg^2+(aq) \\parallel Ni^2+(aq) \\mid Ni(s)',
      ['Ni(s) \\mid Ni^2+(aq) \\parallel Mg^2+(aq) \\mid Mg(s)', 'Mg(s) \\parallel Mg^2+(aq) \\mid Ni^2+(aq) \\mid Ni(s)', 'Mg(s) \\mid Mg^3+(aq) \\parallel Ni^2+(aq) \\mid Ni(s)', 'Mg(s) \\mid Mg^2+(aq) \\parallel Ni^2+(aq) \\mid Ni(s) \\mid Pt(s)']],
    ['fs-idm154595184(d)', `${lead} $\\ce{3CuNO3(aq) + Au(NO3)3(aq) ->}$ $\\ce{3Cu(NO3)2(aq) + Au(s)}$.`, 'Pt(s) \\mid Cu+(aq), Cu^2+(aq) \\parallel Au^3+(aq) \\mid Au(s)',
      ['Au(s) \\mid Au^3+(aq) \\parallel Cu+(aq), Cu^2+(aq) \\mid Pt(s)', 'Pt(s) \\mid Cu^2+(aq), Cu^3+(aq) \\parallel Au^3+(aq) \\mid Au(s)', 'Cu(s) \\mid Cu+(aq), Cu^2+(aq) \\parallel Au^3+(aq) \\mid Au(s)']],
    ['fs-idm168909584#check', 'Omitting solute concentrations and spectator ion identities, write the schematic for a galvanic cell whose net cell reaction is shown below. $\\ce{Sn^4+(aq) + Zn(s) -> Sn^2+(aq) + Zn^2+(aq)}$.', 'Zn(s) \\mid Zn^2+(aq) \\parallel Sn^4+(aq), Sn^2+(aq) \\mid Pt(s)',
      ['Pt(s) \\mid Sn^4+(aq), Sn^2+(aq) \\parallel Zn^2+(aq) \\mid Zn(s)', 'Zn(s) \\mid Zn^3+(aq) \\parallel Sn^4+(aq), Sn^2+(aq) \\mid Pt(s)']],
  ];
  for (const [id, question, right, wrongs] of cases) {
    const verdict = read(selfcheck(question, `$\\ce{${right}}$.`), galvanic);
    assert.equal(verdict[0], id);
    assert.ok(PASSING.includes(verdict[1]), `${id}: the source's schematic reads ${verdict[1]}`);
    for (const wrong of wrongs) assert.deepEqual(read(selfcheck(question, `$\\ce{${wrong}}$.`), galvanic), [id, 'key-differs'], `${id} model ${wrong}`);
  }
  // The other writings of the bars read as the one schematic: Unicode text,
  // `|` and `||` inside \ce, and each species in its own \ce.
  const [id, question] = cases[0];
  for (const model of ['Mg(*s*) │ Mg²⁺(*aq*) ║ Ni²⁺(*aq*) │ Ni(*s*).', '$\\ce{Mg(s) | Mg^2+(aq) || Ni^2+(aq) | Ni(s)}$.',
    '$\\ce{Mg(s)} \\mid \\ce{Mg^2+(aq)} \\parallel \\ce{Ni^2+(aq)} \\mid \\ce{Ni(s)}$.']) {
    const verdict = read(selfcheck(question, model), galvanic);
    assert.ok(verdict[0] === id && PASSING.includes(verdict[1]), `${model} reads ${verdict}`);
  }
  assert.deepEqual(read(selfcheck(question, 'Ni(*s*) │ Ni²⁺(*aq*) ║ Mg²⁺(*aq*) │ Mg(*s*).'), galvanic), [id, 'key-differs']);
  // A sibling part's schematic is another part's answer.
  assert.ok(!PASSING.includes(read(selfcheck(question, '$\\ce{Cu(s) \\mid Cu^2+(aq) \\parallel Ag+(aq) \\mid Ag(s)}$.'), galvanic)?.[1]));
});

test('17.2 printed 11 and Example 1\'s Check Your Learning (answerForm="cell", December 3, 2026): a cell-schematic text-in\'s key is held to the source\'s schematic, half-cell for half-cell and bar for bar, as the self-check was', { skip }, () => {
  const lead = 'Write a cell schematic for the following cell reaction, using platinum as an inert electrode as needed:';
  const close = 'Type | for a single line and || for the double line, and leave out concentrations.';
  const textin = (question, answer) => ({ type: 'textin', question, answer, form: 'cell', accept: [] });
  const cases = [
    ['fs-idm154595184(a)', `${lead} Mg(*s*) + Ni²⁺(*aq*) ⟶ Mg²⁺(*aq*) + Ni(*s*). ${close}`, 'Mg(s) | Mg²⁺(aq) ‖ Ni²⁺(aq) | Ni(s)',
      ['Ni(s) | Ni²⁺(aq) ‖ Mg²⁺(aq) | Mg(s)', 'Mg(s) ‖ Mg²⁺(aq) | Ni²⁺(aq) | Ni(s)', 'Mg(s) | Mg³⁺(aq) ‖ Ni²⁺(aq) | Ni(s)', 'Mg(s) | Mg²⁺(aq) ‖ Ni²⁺(aq) | Ni(s) | Pt(s)']],
    ['fs-idm154595184(b)', `${lead} 2Ag⁺(*aq*) + Cu(*s*) ⟶ Cu²⁺(*aq*) + 2Ag(*s*). ${close}`, 'Cu(s) | Cu²⁺(aq) ‖ Ag⁺(aq) | Ag(s)',
      ['Ag(s) | Ag⁺(aq) ‖ Cu²⁺(aq) | Cu(s)']],
    ['fs-idm154595184(c)', `${lead} Mn(*s*) + Sn(NO₃)₂(*aq*) ⟶ Mn(NO₃)₂(*aq*) + Sn(*s*). ${close}`, 'Mn(s) | Mn²⁺(aq) ‖ Sn²⁺(aq) | Sn(s)',
      ['Sn(s) | Sn²⁺(aq) ‖ Mn²⁺(aq) | Mn(s)']],
    ['fs-idm154595184(d)', `${lead} 3CuNO₃(*aq*) + Au(NO₃)₃(*aq*) ⟶ 3Cu(NO₃)₂(*aq*) + Au(*s*). ${close}`, 'Pt(s) | Cu⁺(aq), Cu²⁺(aq) ‖ Au³⁺(aq) | Au(s)',
      ['Au(s) | Au³⁺(aq) ‖ Cu⁺(aq), Cu²⁺(aq) | Pt(s)', 'Pt(s) | Cu²⁺(aq), Cu³⁺(aq) ‖ Au³⁺(aq) | Au(s)', 'Cu(s) | Cu⁺(aq), Cu²⁺(aq) ‖ Au³⁺(aq) | Au(s)', 'Pt(s) | Cu⁺(aq) | Cu²⁺(aq) ‖ Au³⁺(aq) | Au(s)']],
    ['fs-idm168909584#check', 'Omitting solute concentrations and spectator ion identities, write the schematic for a galvanic cell whose net cell reaction is the following: Sn⁴⁺(*aq*) + Zn(*s*) ⟶ Sn²⁺(*aq*) + Zn²⁺(*aq*). Type | for a single line and || for the double line.', 'Zn(s) | Zn²⁺(aq) ‖ Sn⁴⁺(aq), Sn²⁺(aq) | Pt(s)',
      ['Pt(s) | Sn⁴⁺(aq), Sn²⁺(aq) ‖ Zn²⁺(aq) | Zn(s)', 'Zn(s) | Zn³⁺(aq) ‖ Sn⁴⁺(aq), Sn²⁺(aq) | Pt(s)']],
  ];
  for (const [id, question, right, wrongs] of cases) {
    assert.deepEqual(read(textin(question, right), galvanic), [id, 'confirmed'], `${id} keyed ${right}`);
    for (const wrong of wrongs) assert.deepEqual(read(textin(question, wrong), galvanic), [id, 'key-differs'], `${id} keyed ${wrong}`);
  }
});

test('17.2 printed 5(c) (GF-3): a part regrouped from a role-first answer keeps no "and" of the series, so a swapped role is a swap', { skip }, () => {
  const unit = galvanic.find((entry) => entry.id === 'fs-idm20230112(c)');
  assert.doesNotMatch(unit.answer, /\band\b/, unit.answer);
  const question = 'Identify the oxidant and reductant in the following reaction: $\\ce{SiO3^2-(aq) + Mg(s) -> Si(s) + Mg(OH)2(s)}$ (basic solution).';
  const verdict = read(selfcheck(question, 'Species oxidized = reducing agent: Mg(*s*); species reduced = oxidizing agent: SiO₃²⁻(*aq*).'), galvanic);
  assert.ok(verdict[0] === 'fs-idm20230112(c)' && PASSING.includes(verdict[1]), String(verdict));
  assert.ok(!PASSING.includes(read(selfcheck(question, 'Species reduced = reducing agent: Mg(*s*); species oxidized = oxidizing agent: SiO₃²⁻(*aq*).'), galvanic)?.[1]));
});

test('17.2 printed 19 (coverage, round 2): the "lose mass" choice-with-reason pair is the keyed exercise, not its "gain mass" unkeyed twin', { skip }, async () => {
  const { coverage, sourceExercises } = await import('./verify-source-coverage.mjs');
  const question = 'An active (metal) electrode was found to lose mass as the oxidation-reduction reaction was allowed to proceed. Was the electrode an anode or a cathode? Explain.';
  const hint = 'Ask what the metal atoms of an active electrode become when they leave it for the solution, and recall how the anode and the cathode are defined.';
  const page = `## Practice

{{< multiplechoice
  question="${question}"
  answer="anode"
  hint="${hint}"
>}}
anode
cathode
{{< /multiplechoice >}}

{{< selfcheck question="${question}" hint="${hint}" >}}
Active electrodes participate in the oxidation-reduction reaction. Since metals form cations, the electrode would lose mass if metal atoms in the electrode were to oxidize and go into solution. Oxidation occurs at the anode.
===CHECKS===
the electrode would lose mass if metal atoms in the electrode were to oxidize and go into solution
oxidation occurs at the anode
{{< /selfcheck >}}
`;
  const verdicts = coverage(page, sourceExercises(readFileSync(moduleFile('m68822'), 'utf8')), { keyedOnly: true });
  const twin = verdicts.find((verdict) => verdict.id === 'fs-idm144354208');
  const keyed = verdicts.find((verdict) => verdict.id === 'fs-idp44043568');
  assert.notEqual(twin.status, 'unkeyed-rendered', JSON.stringify(twin));
  assert.equal(keyed.status, 'rendered', JSON.stringify(keyed));
});

test('13.4 printed 37(a) (gate round 3): a stem whose state symbols are set italic, "4NO₂(*g*)", reads as the plain "4NO₂(g)" and keeps its exercise', { skip: skip || !existsSync(moduleFile('m68801')) }, async () => {
  const { unlinked } = await import('../lib/keyed-units.mjs');
  assert.equal(unlinked('Mg(*s*) + 2H⁺(*aq*) ⟶ H₂(*g*) + H₂O(*l*)'), 'Mg(s) + 2H⁺(aq) ⟶ H₂(g) + H₂O(l)');
  const equilibria = keyedUnits(readFileSync(moduleFile('m68801'), 'utf8'));
  const textin = (question, answer) => ({ type: 'textin', question, answer, form: 'mass-action', accept: [] });
  const right = 'Kc = [NH₃]⁴[O₂]⁷/([NO₂]⁴[H₂O]⁶)';
  const wrong = 'Kc = [NO₂]⁴[H₂O]⁶/([NH₃]⁴[O₂]⁷)';
  for (const state of ['g', '*g*']) {
    const question = `Consider the equilibrium 4NO₂(${state}) + 6H₂O(${state}) ⇌ 4NH₃(${state}) + 7O₂(${state}). What is the expression for the equilibrium constant (Kc) of the reaction?`;
    assert.deepEqual(read(textin(question, right), equilibria), ['fs-idp121255200(a)', 'confirmed'], `(${state}) keyed right`);
    assert.deepEqual(read(textin(question, wrong), equilibria), ['fs-idp121255200(a)', 'key-differs'], `(${state}) keyed wrong`);
  }
});

test('gate round 3: the question-math replay copies a stem\'s italic-state equation as the learner sees it, "Fe²⁺(aq)", so 4.2\'s sound coincidence still names its span', async () => {
  const { chemSpans, SOUND_COINCIDENCES } = await import('./verify-replay.mjs');
  const question = 'Balance the following equation according to the half-reaction method: Fe²⁺(*aq*) + Ce⁴⁺(*aq*) ⟶ Fe³⁺(*aq*) + Ce³⁺(*aq*).';
  assert.deepEqual(chemSpans(question, 'equation'), ['Fe²⁺(aq) + Ce⁴⁺(aq) ⟶ Fe³⁺(aq) + Ce³⁺(aq)']);
  const { plainStateSymbols } = await import('../lib/keyed-units.mjs');
  assert.ok(SOUND_COINCIDENCES.some(([, prefix]) => plainStateSymbols(question).startsWith(prefix)));
});
