// Chemistry 2e Sections 13.3 and 13.4, read by both source gates against the
// pinned CNXML (docs/briefs/chemistry/run.md §1 step 6a, the hand probe) — the
// forms the pages carry:
//   one response per stress — "T increase = shift right, V decrease = shift
//   left" (13.3's [8]): two direction choices per part, the temperature and
//   the volume, each held to its own clause; "V = no effect" is `no shift`;
//   a stem that restates ONE of the lead-in's two questions is the part's
//   when it prints the part's reaction (set as `$\ce{…}$`) character for
//   character;
//   one response per species — "[H _2 ] increases, [CO] decreases, [CH _3 OH]
//   increases" ([10], [12]): one choice per species per part, the part's
//   "concentrations of H₂, CO, and CH₃OH" narrowed to the one asked;
//   a row of changes in an ICE table, an expression in x (13.4's [11],
//   Example 1's Check Your Learning): one plain fill-in per blank, held to
//   its blank's change, never to the given entry;
//   a lead-in that is a reaction ("Consider the equilibrium 4 NO 2 ( g ) +
//   …", [37]) printed in Unicode;
//   labelled numbers ("[NH₃] = 9.1 × 10⁻² M", "P_O₂ = 49 torr") and several
//   quantities, one fill-in per species, each held to its own.
// Every coverage case drops the item and sees the part go missing.
// Skipped where the bundle is not checked out (CI fetches it).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { judgeKeyedUnit, swappedWords } from './verify-source-keys.mjs';
import { coverage, sourceExercises } from './verify-source-coverage.mjs';
import { changeInX, firstAsk, iceRow, keyedUnits, narrowedPart, speciesClause, stressClause } from '../lib/keyed-units.mjs';
import { probeModule } from '../source/chemistry-gate-probe.mjs';
import { rowsFor, shapeOf } from '../source/chemistry-shapes.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const MODULES = { 13.3: 'm68799', 13.4: 'm68801' };
const file = (id) => path.join(root, 'sources/openstax/osbooks-chemistry-bundle/modules', id, 'index.cnxml');
const skip = !Object.values(MODULES).every((id) => existsSync(file(id)));
const M = skip ? {} : Object.fromEntries(Object.entries(MODULES).map(([key, id]) => [key, readFileSync(file(id), 'utf8')]));
const units = skip ? {} : Object.fromEntries(Object.entries(M).map(([key, xml]) => [key, keyedUnits(xml)]));
const read = (section, item) => {
  const verdict = judgeKeyedUnit(item, units[section]);
  return verdict ? [verdict.exercise.id, verdict.status] : null;
};
const textin = (question, answer) => ({ type: 'textin', question, answer, form: 'mass-action' });
const fillin = (question, answer, form = 'sig-figs:2 last-digit:1') => ({ type: 'fillin', question, answer, form });
const plainFill = (question, answer) => ({ type: 'fillin', question, answer, form: '' });
const choice = (question, options, answer) => ({ type: 'multiplechoice', question, options, answer });
const selfcheck = (question, model) => ({ type: 'selfcheck', question, model, figures: [] });
const held = (section, item, wrongs, id) => {
  assert.deepEqual(read(section, item), [id, 'confirmed'], `${item.question.slice(-70)} keyed ${item.answer}`);
  for (const wrong of wrongs) assert.deepEqual(read(section, { ...item, answer: wrong }), [id, 'key-differs'], `${item.question.slice(-70)} keyed ${wrong}`);
};
const escaped = (text) => text.replace(/"/g, '\\"');
const shortcode = (item) => {
  if (item.type === 'textin') return `{{< textin question="${escaped(item.question)}" answer="${item.answer}" answerForm="${item.form}" hint="h" >}}\n`;
  if (item.type === 'fillin') return `{{< fillin question="${escaped(item.question)}" answer="${item.answer}"${item.form ? ` answerForm="${item.form}"` : ''} hint="h" >}}\n`;
  if (item.type === 'multiplechoice') return `{{< multiplechoice question="${escaped(item.question)}" answer="${item.answer}" hint="h" >}}\n${item.options.join('\n')}\n{{< /multiplechoice >}}\n`;
  return `{{< selfcheck question="${escaped(item.question)}" hint="h" >}}\n${item.model}\n{{< /selfcheck >}}\n`;
};
const covered = (section, items, id) => coverage(items.map(shortcode).join('\n'), sourceExercises(M[section]), { keyedOnly: true }).find((verdict) => verdict.id === id)?.status;
// Every item rendered, then each dropped in turn: the part goes missing.
const required = (section, items, id) => {
  assert.equal(covered(section, items, id), 'rendered', id);
  items.forEach((item, at) => assert.equal(covered(section, items.filter((_, other) => other !== at), id), 'missing', `${id} without ${item.question.slice(-60)}`));
};

test('the readers: a stress, a species, a blank of an ICE row, a part narrowed to one species', () => {
  assert.equal(stressClause('T increase = shift right, V decrease = shift left', 'How will an increase in temperature affect the following equilibrium? …'), 'shift right');
  assert.equal(stressClause('T increase = shift right, V decrease = shift left', 'How will a decrease in the volume of the reaction vessel affect the following equilibrium? …'), 'shift left');
  assert.equal(stressClause('T increase = shift right, V = no effect', 'How will a decrease in the volume of the reaction vessel affect it?'), 'no effect');
  assert.equal(stressClause('T increase = shift right, V decrease = shift left', 'How will a decrease in temperature affect it?'), null, 'the change word the answer prints must be the one asked');
  assert.equal(stressClause('T increase = shift right, V decrease = shift left', 'How will the temperature and the volume affect it?'), null, 'one stress, not both');
  assert.equal(stressClause('shift right', 'How will an increase in temperature affect it?'), null);
  const answer = '[H _2 ] increases, [CO] decreases, [CH _3 OH] increases';
  assert.equal(speciesClause(answer, 'What will happen to the concentration of H₂ at equilibrium if more H₂ is added?'), 'increases');
  assert.equal(speciesClause(answer, 'What will happen to the concentration of CO at equilibrium if more H₂ is added?'), 'decreases');
  assert.equal(speciesClause(answer, 'What will happen to the concentration of CH₃OH at equilibrium?'), 'increases');
  assert.equal(speciesClause(answer, 'What will happen to the concentration of O₂ at equilibrium?'), null);
  assert.equal(speciesClause('[H _2 O] no change, [CO] no change, [H _2 ] no change', 'What will happen to the concentration of H₂O at equilibrium?'), 'no change', 'H₂O is not H₂');
  assert.equal(speciesClause('[NH _3 ] = 9.1 × 10^{−2} M', 'the concentration of NH₃'), null, 'a value is no response');
  // Only an answer that is nothing but such clauses (14.5, 14.6 bracket species in sentences of reasons).
  // 15.1's Example 12 is such clauses — the solid's amount said as its mass is one of them (the
  // chapter-15 gate pass, December 1, 2026; verify-source-keys.chapter-15.test.mjs).
  assert.equal(speciesClause('mass of NiCO _3 ( s ) increases, [Ni^{2+} ] decreases, [ CO 3^{2−} ] increases', 'What happens to the concentration of Ni²⁺?'), 'decreases');
  assert.equal(speciesClause('[H _3 O^{+} ] and [ HCO 3^{−} ] are practically equal', 'the concentration of H₃O⁺'), null);
  assert.equal(speciesClause('The added HCl will increase the concentration of H _3 O^{+} slightly. Thus, [ CH 3 CO 2^{−} ] decreases and [CH _3 CO _2 H] increases.', 'the concentration of CH₃CO₂H'), null);
  for (const [text, value] of [['−2 x', -2], ['+2 x', 2], ['( 4 )/( 3 ) x', 4 / 3], ['– ( 2 )/( 3 ) x', -2 / 3], ['x', 1], ['– x', -1], ['-2x', -2], ['\\frac{4}{3}x', 4 / 3], ['-\\frac{1}{4}x', -0.25], ['2*x*', 2]]) assert.equal(changeInX(text), value, text);
  for (const text of ['2', 'x^2', '2y', '0.15 − x']) assert.equal(changeInX(text), null, text);
  assert.deepEqual(iceRow('2 SO 3 ( g ) ⇌ 2 SO 2 ( g ) + O 2 ( g ) change ___ ___ + x', '−2 x , +2 x'),
    [{ species: 'so3', given: false, change: -2 }, { species: 'so2', given: false, change: 2 }, { species: 'o2', given: true, change: 1 }]);
  assert.deepEqual(iceRow('NH 4 Cl ( s ) ⇌ NH 3 ( g ) + HCl ( g ) change + x ___', '+ x'),
    [{ species: 'nh3', given: true, change: 1 }, { species: 'hcl', given: false, change: 1 }], 'the solid has no column');
  assert.deepEqual(iceRow('2 SO 2 ( g ) + O 2 ( g ) ⇌ 2 SO 3 ( g ) _____ x _____', '2 x , x , −2 x').map((column) => column.change), [2, 1, -2], 'an answer that prints the given entry too');
  assert.equal(iceRow('4 NH 3 ( g ) + 7 O 2 ( g ) ⇌ 4 NO 2 ( g ) + 6 H 2 O ( g ) _____ _____ _____ _____', '4 x , 7 x , −4 x , −6 x or −4 x , −7 x , 4 x , 6 x'), null, 'two right answers: no row');
  assert.equal(iceRow('2 NH 3 ( g ) ⇌ N 2 ( g ) + 3 H 2 ( g ) Δ H = 92 kJ', 'T increase = shift right'), null);
  assert.equal(narrowedPart('What will happen to the concentrations of H 2 , CO, and CH 3 OH at equilibrium if more H 2 is added?', 'Methanol … What will happen to the concentration of CO at equilibrium if more H₂ is added?'),
    'What will happen to the concentration of CO at equilibrium if more H 2 is added?');
  assert.equal(narrowedPart('What will happen to the concentrations of H 2 , CO, and CH 3 OH at equilibrium if more H 2 is added?', 'What will happen to the concentration of CO at equilibrium if more catalyst is added?'), null, 'another part');
  assert.equal(narrowedPart('What will happen to the concentration of each reactant and product at equilibrium if CO is added?', 'Water gas … What will happen to the concentration of H₂O at equilibrium if CO is added?'),
    'What will happen to the concentration of H₂O at equilibrium if CO is added?');
});

const S4 = 'The following reaction occurs when a burner on a gas stove is lit: $\\ce{CH4(g) + 2O2(g) <=> CO2(g) + 2H2O(g)}$ Is an equilibrium among CH₄, O₂, CO₂, and H₂O established under these conditions? Explain your answer.';
test('13.3 [1], [3], [4], [6], [14], [16], [18]: the self-checks, the yes or no, the parts named', { skip }, () => {
  const ok = (item, id) => assert.ok(['verbatim', 'reworded'].includes(read(13.3, item)?.[1]) && read(13.3, item)[0] === id, `${id}: ${read(13.3, item)}`);
  ok(selfcheck('The following equation represents a reversible decomposition: $\\ce{CaCO3(s) <=> CaO(s) + CO2(g)}$ Under what conditions will decomposition in a closed container proceed to completion so that no CaCO₃ remains?', 'The amount of CaCO₃ must be so small that $P_{\\ce{CO2}}$ is less than $K_P$ when the CaCO₃ has completely decomposed. In other words, the starting amount of CaCO₃ cannot completely generate the full $P_{\\ce{CO2}}$ required for equilibrium.'), 'fs-idp6498944');
  const three = selfcheck('What property of a reaction can we use to predict the effect of a change in temperature on the value of an equilibrium constant?', 'The change in enthalpy may be used. If the reaction is exothermic, the heat produced can be thought of as a product. If the reaction is endothermic the heat added can be thought of as a reactant. Additional heat would shift an exothermic reaction back to the reactants but would shift an endothermic reaction to the products. Cooling an exothermic reaction causes the reaction to shift toward the product side; cooling an endothermic reaction would cause it to shift to the reactants’ side.');
  ok(three, 'fs-idp50583536');
  // [3]'s answer speaks of shifts: neither gate asks a direction of it.
  assert.equal(covered(13.3, [three], 'fs-idp50583536'), 'rendered');
  held(13.3, choice(S4, ['yes', 'no'], 'no'), ['yes'], 'fs-idp176997392');
  ok(selfcheck(S4, 'No, it is not at equilibrium. Because the system is not confined, products continuously escape from the region of the flame; reactants are also added continuously from the burner and surrounding atmosphere.'), 'fs-idp176997392');
  ok(selfcheck('Suggest four ways in which the concentration of hydrazine, N₂H₄, could be increased in an equilibrium described by the following equation: $\\ce{N2(g) + 2H2(g) <=> N2H4(g)}$ $\\Delta H$ = 95 kJ', 'Add N₂; add H₂; decrease the container volume; heat the mixture.'), 'fs-idm14144048');
  const L14 = 'Ammonia is a weak base that reacts with water according to this equation: $\\ce{NH3(aq) + H2O(l) <=> NH4+(aq) + OH-(aq)}$ Will the following increase the percent of ammonia that is converted to the ammonium ion in water?';
  const fourteen = [['a', 'Addition of NaOH', 'no'], ['b', 'Addition of HCl', 'yes'], ['c', 'Addition of NH₄Cl', 'no']].map(([label, part, key]) => [label, choice(`${L14} ${part}`, ['yes', 'no'], key)]);
  for (const [label, item] of fourteen) {
    held(13.3, item, [item.answer === 'yes' ? 'no' : 'yes'], `fs-idp52451264(${label})`);
    assert.equal(covered(13.3, [item], `fs-idp52451264(${label})`), 'rendered');
    assert.equal(covered(13.3, fourteen.map(([, other]) => other).filter((other) => other !== item), `fs-idp52451264(${label})`), 'missing', `(${label}) dropped`);
  }
  ok(selfcheck('Suggest two ways in which the equilibrium concentration of Ag⁺ can be reduced in a solution of Na⁺, Cl⁻, Ag⁺, and NO₃⁻, in contact with solid AgCl. $\\ce{Na+(aq) + Cl-(aq) + Ag+(aq) + NO3-(aq) <=> AgCl(s) + Na+(aq) + NO3-(aq)}$ $\\Delta H$ = −65.9 kJ', 'Add NaCl or some other salt that produces Cl⁻ to the solution. Cooling the solution forces the equilibrium to the right, precipitating more AgCl(*s*).'), 'fs-idp157396912');
  ok(selfcheck('A solution is saturated with silver sulfate and contains excess solid silver sulfate: $\\ce{Ag2SO4(s) <=> 2Ag+(aq) + SO4^2-(aq)}$ A small amount of solid silver sulfate containing a radioactive isotope of silver is added to this solution. Within a few minutes, a portion of the solution phase is sampled and tests positive for radioactive Ag⁺ ions. Explain this observation.', 'Though the solution is saturated, the dynamic nature of the solubility equilibrium means the opposing processes of solid dissolution and precipitation continue to occur (just at equal rates, meaning the dissolved ion concentrations and the amount of undissolved solid remain constant). The radioactive Ag⁺ ions detected in the solution phase come from dissolution of the added solid, and their presence is countered by precipitation of nonradioactive Ag⁺.'), 'fs-idp92538384');
});

const R8 = {
  a: ['$\\ce{2NH3(g) <=> N2(g) + 3H2(g)}$ $\\Delta H$ = 92 kJ', 'right', 'left'],
  b: ['$\\ce{N2(g) + O2(g) <=> 2NO(g)}$ $\\Delta H$ = 181 kJ', 'right', 'no shift'],
  c: ['$\\ce{2O3(g) <=> 3O2(g)}$ $\\Delta H$ = −285 kJ', 'left', 'left'],
  d: ['$\\ce{CaO(s) + CO2(g) <=> CaCO3(s)}$ $\\Delta H$ = −176 kJ', 'left', 'right'],
};
const SHIFT = ['left', 'right', 'no shift'];
const DIRECTION = 'In which direction will the system proceed to reach equilibrium?';
test('13.3 [8]: the temperature and the volume, two choices per part, each held to its own part and its own stress, and both required', { skip }, () => {
  for (const [label, [reaction, warmed, squeezed]] of Object.entries(R8)) {
    const id = `fs-idp53124112(${label})`;
    const T = choice(`How will an increase in temperature affect the following equilibrium? ${reaction}. ${DIRECTION}`, SHIFT, warmed);
    const V = choice(`How will a decrease in the volume of the reaction vessel affect the following equilibrium? ${reaction}. ${DIRECTION}`, SHIFT, squeezed);
    // Each stress's wrong keys include the OTHER stress's answer where it differs: (a)'s temperature keyed "left" fails.
    held(13.3, T, SHIFT.filter((option) => option !== warmed), id);
    held(13.3, V, SHIFT.filter((option) => option !== squeezed), id);
    // …and with no period after the ΔH, as the parent's stem prints it.
    assert.deepEqual(read(13.3, { ...T, question: T.question.replace(' kJ. In', ' kJ In') }), [id, 'confirmed']);
    required(13.3, [T, V], id);
  }
  // Before: the stem restates one of the lead-in's two questions, so it read like no part (no unit), and coverage
  // read none rendered; and a part's reaction in `$\ce{…}$` was never "printed": the unkeyed [9](b) (the same
  // species, ΔH = −92.2 kJ) read as near.
  assert.equal(read(13.3, choice(`How will an increase in temperature affect the following equilibrium? $\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$ $\\Delta H$ = −92.2 kJ. ${DIRECTION}`, SHIFT, 'left'))?.[1], 'unkeyed-unit');
});

const L10 = 'Methanol can be prepared from carbon monoxide and hydrogen at high temperature and pressure in the presence of a suitable catalyst.';
const R10 = '$\\ce{2H2(g) + CO(g) <=> CH3OH(g)}$ $\\Delta H$ = −90.2 kJ.';
const Q10 = { b: 'if more H₂ is added', c: 'if CO is removed', d: 'if CH₃OH is added', e: 'if the temperature of the system is increased', f: 'if more catalyst is added' };
const K10 = { b: ['increases', 'decreases', 'increases'], c: ['increases', 'decreases', 'decreases'], d: ['increases', 'increases', 'increases'], e: ['increases', 'increases', 'decreases'], f: ['no change', 'no change', 'no change'] };
const L12 = 'Water gas, a mixture of H₂ and CO, is an important industrial fuel produced by the reaction of steam with red hot coke, essentially pure carbon.';
const R12 = '$\\ce{C(s) + H2O(g) <=> CO(g) + H2(g)}$ $\\Delta H$ = 131.30 kJ.';
const Q12 = { b: 'if more C is added', c: 'if H₂O is removed', d: 'if CO is added', e: 'if the temperature of the system is increased' };
const K12 = { b: ['no change', 'no change', 'no change'], c: ['decreases', 'decreases', 'decreases'], d: ['increases', 'increases', 'decreases'], e: ['decreases', 'increases', 'increases'] };
const LEVELS = ['increases', 'decreases', 'no change'];
test('13.3 [10] and [12]: the expression; then one choice per species per part, each held to its own part and its own species, and all required', { skip }, () => {
  held(13.3, textin(`${L10} Write the expression for the equilibrium constant (Kc) for the reversible reaction 2H₂(g) + CO(g) ⇌ CH₃OH(g) ΔH = −90.2 kJ.`, 'Kc = [CH₃OH]/([H₂]²[CO])'),
    ['Kc = [H₂]²[CO]/[CH₃OH]', 'Kc = [CH₃OH]/([H₂][CO])'], 'fs-idp65024704(a)');
  held(13.3, textin(`${L12} Write the expression for the equilibrium constant for the reversible reaction C(s) + H₂O(g) ⇌ CO(g) + H₂(g) ΔH = 131.30 kJ. Write the expression for the equilibrium constant, Kc.`, 'Kc = [CO][H₂]/[H₂O]'),
    ['Kc = [CO][H₂]/([C][H₂O])', 'Kc = [H₂O]/([CO][H₂])'], 'fs-idp201703744(a)');
  for (const [lead, reaction, asks, keys, species, group] of [[L10, R10, Q10, K10, ['H₂', 'CO', 'CH₃OH'], 'fs-idp65024704'], [L12, R12, Q12, K12, ['H₂O', 'CO', 'H₂'], 'fs-idp201703744']]) {
    for (const [label, tail] of Object.entries(asks)) {
      const id = `${group}(${label})`;
      const items = species.map((one, at) => choice(`${lead} ${reaction} What will happen to the concentration of ${one} at equilibrium ${tail}?`, LEVELS, keys[label][at]));
      for (const item of items) held(13.3, item, LEVELS.filter((level) => level !== item.answer), id);
      // [10](f) answers "no changes", one sentence for all three: the part lists them, and each is required.
      required(13.3, items, id);
    }
  }
  // Before: (b)'s items, the species named instead of the list, read as (f) ("more catalyst is added" shares "more … is added").
  assert.equal(read(13.3, choice(`${L10} ${R10} What will happen to the concentration of CO at equilibrium if more H₂ is added?`, LEVELS, 'increases'))[0], 'fs-idp65024704(b)');
});

test('13.3 [12]: the closing sentence is no gate\'s — a self-check after the twelve choices is an author\'s item', { skip }, () => {
  const closing = selfcheck(`${L12} ${R12} In each of the four changes above — more C added, H₂O removed, CO added, the temperature increased — what happens to the mass of carbon and to its concentration?`,
    'In (b), (c), (d), and (e), the mass of carbon will change, but its concentration (activity) will not change.');
  assert.equal(read(13.3, closing), null, 'no unit: neither gate reads it, and neither requires it');
  const items = Object.entries(Q12).flatMap(([label, tail]) => ['H₂O', 'CO', 'H₂'].map((one, at) => choice(`${L12} ${R12} What will happen to the concentration of ${one} at equilibrium ${tail}?`, LEVELS, K12[label][at])));
  assert.equal(covered(13.3, items, 'fs-idp201703744(e)'), 'rendered', '(e) is rendered by its three choices, the closing sentence aside');
  assert.equal(covered(13.3, [...items, closing], 'fs-idp201703744(e)'), 'rendered');
});

const CYL1 = 'Complete the changes in concentrations for the following reaction:';
const S11 = 'Complete the following partial ICE table.';
const ICE = {
  a: ['$\\ce{2SO3(g) <=> 2SO2(g) + O2(g)}$', [['SO₃', '-2x'], ['SO₂', '2x']], 'O₂', '+x'],
  b: ['$\\ce{4NH3(g) + 3O2(g) <=> 2N2(g) + 6H2O(g)}$', [['NH₃', '\\frac{4}{3}x'], ['N₂', '-\\frac{2}{3}x'], ['H₂O', '-2x']], 'O₂', '+x'],
  c: ['$\\ce{2CH4(g) <=> C2H2(g) + 3H2(g)}$', [['CH₄', '-2x'], ['H₂', '3x']], 'C₂H₂', '+x'],
  d: ['$\\ce{CH4(g) + H2O(g) <=> CO(g) + 3H2(g)}$', [['CH₄', 'x'], ['CO', '-x'], ['H₂', '-3x']], 'H₂O', '+x'],
  e: ['$\\ce{NH4Cl(s) <=> NH3(g) + HCl(g)}$', [['HCl', 'x']], 'NH₃', '+x'],
  f: ['$\\ce{Ni(s) + 4CO(g) <=> Ni(CO)4(g)}$', [['Ni(CO)₄', '-\\frac{1}{4}x']], 'CO', '+x'],
};
const asks = (species) => `Enter the change for ${species} in terms of $x$.`;
// The page sets the row as a Markdown table above the items (body text no gate reads); each stem states the given entry in words.
const iceStem = (lead, reaction, given, entry, species) => `${lead} ${reaction}. The change for ${given} is $${entry}$. ${asks(species)}`;
test('13.4 [11] and Example 1\'s Check Your Learning: one fill-in per blank, held to its own blank, the given entry right under none, the stated entry the row\'s own, and every blank required', { skip }, () => {
  const every = Object.values(ICE).flatMap(([, blanks]) => blanks.map(([, key]) => key));
  for (const [label, [reaction, blanks, given, entry]] of Object.entries(ICE)) {
    const id = `fs-idp189641568(${label})`;
    const items = blanks.map(([species, key]) => plainFill(iceStem(S11, reaction, given, entry, species), key));
    // Another blank's key, the given +x, and the key with its sign changed are each wrong.
    for (const item of items) held(13.4, item, [...new Set([...every, '+x', `${-changeInX(item.answer)}x`])].filter((key) => changeInX(key) !== changeInX(item.answer)), id);
    // A closing that names the given entry's species asks nothing.
    assert.deepEqual(read(13.4, plainFill(iceStem(S11, reaction, given, entry, given), 'x')), [id, 'key-differs'], `${id}: the given entry`);
    // The stated entry must be the row's own: another species, another change, or none at all fails.
    const [species, key] = blanks[0];
    assert.deepEqual(read(13.4, plainFill(iceStem(S11, reaction, species, entry, species), key)), [id, 'key-differs'], `${id}: the wrong species stated`);
    assert.deepEqual(read(13.4, plainFill(iceStem(S11, reaction, given, '-x', species), key)), [id, 'key-differs'], `${id}: the wrong entry stated`);
    assert.deepEqual(read(13.4, plainFill(`${S11} ${reaction}. ${asks(species)}`, key)), [id, 'key-differs'], `${id}: no entry stated`);
    required(13.4, items, id);
  }
  // (a)'s source prints "+2x": the key 2x; "+2x" typed as the key is the same.
  assert.deepEqual(read(13.4, plainFill(iceStem(S11, ICE.a[0], 'O₂', '+x', 'SO₂'), '+2x')), ['fs-idp189641568(a)', 'confirmed']);
  const cyl = [
    ['a', '$\\ce{2SO2(g) + O2(g) <=> 2SO3(g)}$', [['SO₂', '2x'], ['SO₃', '-2x']], 'O₂', 'x'],
    ['b', '$\\ce{C4H8(g) <=> 2C2H4(g)}$', [['C₄H₈', 'x']], 'C₂H₄', '-2x'],
  ];
  for (const [label, reaction, blanks, given, entry] of cyl) {
    const id = `fs-idp184218304#check(${label})`;
    const items = blanks.map(([species, key]) => plainFill(iceStem(CYL1, reaction, given, entry, species), key));
    for (const item of items) held(13.4, item, ['-x', '+x', '-2x', '2x', 'x'].filter((key) => changeInX(key) !== changeInX(item.answer)), id);
    assert.deepEqual(read(13.4, plainFill(iceStem(CYL1, reaction, given, entry, given), entry)), [id, 'key-differs'], `${id}: the given entry, which the answer also prints`);
    required(13.4, items, id);
  }
  // (c): two right answers and nothing given — one self-check, its blanks a table above it, its stem the reaction alone.
  const c = selfcheck(`${CYL1} $\\ce{4NH3(g) + 7O2(g) <=> 4NO2(g) + 6H2O(g)}$.`, '4*x*, 7*x*, −4*x*, −6*x* or −4*x*, −7*x*, 4*x*, 6*x*');
  assert.deepEqual(read(13.4, c), ['fs-idp184218304#check(c)', 'verbatim']);
  assert.equal(covered(13.4, [c], 'fs-idp184218304#check(c)'), 'rendered');
});

test('13.4 [1], [37]: the expressions; [1]\'s unlettered answer under a lettered stem; [37]\'s lead-in a reaction', { skip }, () => {
  const S1 = 'A reaction is represented by this equation: ';
  const a = textin(`${S1}A(aq) + 2B(aq) ⇌ 2C(aq). Write the mathematical expression for the equilibrium constant, Kc.`, 'Kc = [C]²/([A][B]²)');
  held(13.4, a, ['Kc = [A][B]²/[C]²', 'Kc = [C]/([A][B])'], 'fs-idp78773232(a)');
  const b = selfcheck(`${S1}$\\ce{A(aq) + 2B(aq) <=> 2C(aq)}$ $K_c$ = $1 \\times 10^{3}$. Using concentrations ≤1 *M*, identify two sets of concentrations that describe a mixture of A, B, and C at equilibrium.`, '[A] = 0.1 *M*, [B] = 0.1 *M*, [C] = 1 *M*; and [A] = 0.01, [B] = 0.250, [C] = 0.791.');
  assert.deepEqual(read(13.4, b), ['fs-idp78773232(b)', 'verbatim']);
  assert.equal(covered(13.4, [a, b], 'fs-idp78773232(a)'), 'rendered');
  assert.equal(covered(13.4, [a, b], 'fs-idp78773232(b)'), 'rendered');
  assert.equal(covered(13.4, [b], 'fs-idp78773232(a)'), 'missing');
  assert.equal(covered(13.4, [a], 'fs-idp78773232(b)'), 'missing');
  const L37 = 'Consider the equilibrium';
  held(13.4, textin(`${L37} 4NO₂(g) + 6H₂O(g) ⇌ 4NH₃(g) + 7O₂(g). What is the expression for the equilibrium constant (Kc) of the reaction?`, 'Kc = [NH₃]⁴[O₂]⁷/([NO₂]⁴[H₂O]⁶)'),
    ['Kc = [NO₂]⁴[H₂O]⁶/([NH₃]⁴[O₂]⁷)', 'Kc = [NH₃][O₂]/([NO₂][H₂O])'], 'fs-idp121255200(a)');
  const R37 = `${L37} $\\ce{4NO2(g) + 6H2O(g) <=> 4NH3(g) + 7O2(g)}$.`;
  held(13.4, fillin(`${R37} If the change in the pressure of NO₂ is 28 torr as a mixture of the four gases reaches equilibrium, how much will the pressure of O₂ change? Enter the change in torr.`, '49'), ['28', '4.9'], 'fs-idp121255200(d)');
});

test('13.4: the values — [3]–[9], [15]–[21] (a label before the number), [30], [32], [35], Examples 2 and 3', { skip }, () => {
  held(13.4, fillin('What is the value of the equilibrium constant at 500 °C for the formation of NH₃ according to the following equation? $\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$ An equilibrium mixture of NH₃(*g*), H₂(*g*), and N₂(*g*) at 500 °C was found to contain 1.35 *M* H₂, 1.15 *M* N₂, and $4.12 \\times 10^{-1}$ *M* NH₃. Enter the value of $K_c$.', '6.00\\times10^{-2}', 'sig-figs:3 last-digit:1'), ['1.35', '6.00\\times10^{-3}'], 'fs-idp288474752');
  held(13.4, fillin('A 0.72-mol sample of PCl₅ is put into a 1.00-L vessel and heated. At equilibrium, the vessel contains 0.40 mol of PCl₃(*g*) and 0.40 mol of Cl₂(*g*). Calculate the value of the equilibrium constant for the decomposition of PCl₅ to PCl₃ and Cl₂ at this temperature. Enter the value of $K_c$.', '0.50'), ['0.40', '0.72'], 'fs-idp343440336');
  held(13.4, fillin('Calculate the value of the equilibrium constant $K_P$ for the reaction $\\ce{2NO(g) + Cl2(g) <=> 2NOCl(g)}$ from these equilibrium pressures: NO, 0.050 atm; Cl₂, 0.30 atm; NOCl, 1.2 atm. Enter the value of $K_P$.', '1.9\\times10^{3}'), ['1.2', '1.9\\times10^{2}'], 'fs-idp70745776');
  held(13.4, fillin('A sample of ammonium chloride was heated in a closed container. $\\ce{NH4Cl(s) <=> NH3(g) + HCl(g)}$ At equilibrium, the pressure of NH₃(*g*) was found to be 1.75 atm. What is the value of the equilibrium constant $K_P$ for the decomposition at this temperature? Enter the value of $K_P$.', '3.06', 'sig-figs:3 last-digit:1'), ['1.75'], 'fs-idp148498768');
  held(13.4, fillin('Analysis of the gases in a sealed reaction vessel containing NH₃, N₂, and H₂ at equilibrium at 400 °C established the concentration of N₂ to be 1.2 *M* and the concentration of H₂ to be 0.24 *M*. $\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$ $K_c$ = 0.50 at 400 °C Calculate the equilibrium molar concentration of NH₃. Enter the concentration in mol/L.', '9.1\\times10^{-2}'), ['0.50', '9.1', '1.2'], 'fs-idp99980832');
  held(13.4, fillin('What is the pressure of BrCl in an equilibrium mixture of Cl₂, Br₂, and BrCl if the pressure of Cl₂ in the mixture is 0.115 atm and the pressure of Br₂ in the mixture is 0.450 atm? $\\ce{Cl2(g) + Br2(g) <=> 2BrCl(g)}$ $K_P$ = $4.7 \\times 10^{-2}$ Enter the pressure in atmospheres.', '4.9\\times10^{-2}'), ['4.7\\times10^{-2}', '0.115'], 'fs-idp316125088');
  held(13.4, fillin('Cobalt metal can be prepared by reducing cobalt(II) oxide with carbon monoxide. $\\ce{CoO(s) + CO(g) <=> Co(s) + CO2(g)}$ $K_c$ = $4.90 \\times 10^{2}$ at 550 °C What concentration of CO remains in an equilibrium mixture with [CO₂] = 0.100 *M*? Enter the concentration in mol/L.', '2.04\\times10^{-4}', 'sig-figs:3 last-digit:1'), ['0.100', '4.90\\times10^{2}'], 'fs-idp170146416');
  held(13.4, fillin('Sodium sulfate 10−hydrate, Na₂SO₄·10H₂O, dehydrates according to the equation $\\ce{Na2SO4*10H2O(s) <=> Na2SO4(s) + 10H2O(g)}$ $K_P$ = $4.08 \\times 10^{-25}$ at 25 °C What is the pressure of water vapor at equilibrium with a mixture of Na₂SO₄·10H₂O and NaSO₄? Enter the pressure in atmospheres.', '3.64\\times10^{-3}', 'sig-figs:3 last-digit:1'), ['4.08\\times10^{-25}', '25'], 'fs-idp151659712');
  held(13.4, fillin('Calculate the number of grams of HI that are at equilibrium with 1.25 mol of H₂ and 63.5 g of iodine at 448 °C. $\\ce{H2 + I2 <=> 2HI}$ $K_c$ = 50.2 at 448 °C Enter the mass in grams.', '507', 'sig-figs:3 last-digit:1'), ['63.5', '50.2'], 'fs-idp116933168');
  held(13.4, fillin('What is the minimum mass of CaCO₃ required to establish equilibrium at a certain temperature in a 6.50-L container if the equilibrium constant ($K_c$) is 0.50 for the decomposition reaction of CaCO₃ at that temperature? $\\ce{CaCO3(s) <=> CaO(s) + CO2(g)}$ Enter the mass in grams.', '330'), ['6.50', '0.50'], 'fs-idp99670512');
  const L35 = 'The equilibrium constant ($K_c$) for this reaction is 5.0 at a given temperature. $\\ce{CO(g) + H2O(g) <=> CO2(g) + H2(g)}$';
  const a35 = fillin(`${L35} On analysis, an equilibrium mixture of the substances present at the given temperature was found to contain 0.20 mol of CO, 0.30 mol of water vapor, and 0.90 mol of H₂ in a liter. How many moles of CO₂ were there in the equilibrium mixture?`, '0.33');
  held(13.4, a35, ['0.50', '0.90'], 'fs-idp291800000(a)');
  const B35 = `${L35} Maintaining the same temperature, additional H₂ was added to the system, and some water vapor was removed by drying. A new equilibrium mixture was thereby established containing 0.40 mol of CO, 0.30 mol of water vapor, and 1.2 mol of H₂ in a liter. How many moles of CO₂ were in the new equilibrium mixture? Compare this with the quantity in part (a), and discuss whether the second value is reasonable. Explain how it is possible for the water vapor concentration to be the same in the two equilibrium solutions even though some vapor was removed before the second equilibrium was established.`;
  const b35 = fillin(`${B35} Enter the amount of CO₂ in moles.`, '0.50');
  held(13.4, b35, ['0.33', '1.2'], 'fs-idp291800000(b)');
  const why35 = selfcheck(B35, '[CO₂] = 0.50 *M*. Added H₂ forms some water as a result of a shift to the left after H₂ is added.');
  assert.deepEqual(read(13.4, why35), ['fs-idp291800000(b)', 'verbatim']);
  assert.equal(covered(13.4, [a35, b35, why35], 'fs-idp291800000(b)'), 'rendered');
  held(13.4, fillin('Ethanol and acetic acid react and form water and ethyl acetate, the solvent responsible for the odor of some nail polish removers. $\\ce{C2H5OH + CH3CO2H <=> CH3CO2C2H5 + H2O}$ When 1 mol each of C₂H₅OH and CH₃CO₂H are allowed to react in 1 L of the solvent dioxane, equilibrium is established when $\\frac{1}{3}$ mol of each of the reactants remains. Calculate the equilibrium constant for the reaction. (Note: Water is a solute in this reaction.) Enter the value of $K_c$.', '4', 'sig-figs:1 last-digit:0'), ['1', '3'], 'fs-idp157656016#check');
  held(13.4, fillin('The equilibrium constant $K_c$ for the reaction of nitrogen and hydrogen to produce ammonia at a certain temperature is $6.00 \\times 10^{-2}$. Calculate the equilibrium concentration of ammonia if the equilibrium concentrations of nitrogen and hydrogen are 4.26 *M* and 2.09 *M*, respectively. Enter the concentration in mol/L.', '1.53', 'sig-figs:3 last-digit:1'), ['4.26', '2.09'], 'fs-idp69595744#check');
});

test('13.4: several quantities, one fill-in per species, each held to its own species\' number and all required', { skip }, () => {
  const cases = [
    ['fs-idp91440288(a)', 'Assume that the change in concentration of N₂O₄ is small enough to be neglected in the following problem. Calculate the equilibrium concentration of both species in 1.00 L of a solution prepared from 0.129 mol of N₂O₄ with chloroform as the solvent. $\\ce{N2O4(g) <=> 2NO2(g)}$ $K_c$ = $1.07 \\times 10^{-5}$ in chloroform', 'concentration', 'mol/L', [['NO₂', '1.17\\times10^{-3}'], ['N₂O₄', '0.128']]],
    ['fs-idm19235840(a)', 'Assume that the change in pressure of H₂S is small enough to be neglected in the following problem. Calculate the equilibrium pressures of all species in an equilibrium mixture that results from the decomposition of H₂S with an initial pressure of 0.824 atm. $\\ce{2H2S(g) <=> 2H2(g) + S2(g)}$ $K_P$ = $2.2 \\times 10^{-6}$', 'pressure', 'atmospheres', [['H₂S', '0.810'], ['H₂', '0.014'], ['S₂', '0.0072']]],
    ['fs-idp55521216', 'What are the concentrations of PCl₅, PCl₃, and Cl₂ in an equilibrium mixture produced by the decomposition of a sample of pure PCl₅ with [PCl₅] = 2.00 *M*? $\\ce{PCl5(g) <=> PCl3(g) + Cl2(g)}$ $K_c$ = 0.0211', 'concentration', 'mol/L', [['PCl₅', '1.80'], ['PCl₃', '0.195'], ['Cl₂', '0.195']]],
    ['fs-idp149802032', 'Liquid N₂O₃ is dark blue at low temperatures, but the color fades and becomes greenish at higher temperatures as the compound decomposes to NO and NO₂. At 25 °C, a value of $K_P$ = 1.91 has been established for this decomposition. If 0.236 moles of N₂O₃ are placed in a 1.52-L vessel at 25 °C, calculate the equilibrium partial pressures of N₂O₃(*g*), NO₂(*g*), and NO(*g*).', 'partial pressure', 'atmospheres', [['N₂O₃', '1.90'], ['NO₂', '1.90'], ['NO', '1.90']]],
    ['fs-idp88215808#check', 'Acetic acid, CH₃CO₂H, reacts with ethanol, C₂H₅OH, to form water and ethyl acetate, CH₃CO₂C₂H₅. $\\ce{CH3CO2H + C2H5OH <=> CH3CO2C2H5 + H2O}$ The equilibrium constant for this reaction with dioxane as a solvent is 4.0. What are the equilibrium concentrations for a mixture that is initially 0.15 *M* in CH₃CO₂H, 0.15 *M* in C₂H₅OH, 0.40 *M* in CH₃CO₂C₂H₅, and 0.40 *M* in H₂O?', 'concentration', 'mol/L', [['CH₃CO₂H', '0.18'], ['C₂H₅OH', '0.18'], ['CH₃CO₂C₂H₅', '0.37'], ['H₂O', '0.37']]],
    ['fs-idp88215808#check2', 'A 1.00-L flask is filled with 1.00 mole of H₂ and 2.00 moles of I₂. The value of the equilibrium constant for the reaction of hydrogen and iodine reacting to form hydrogen iodide is 50.5 under the given conditions. What are the equilibrium concentrations of H₂, I₂, and HI in moles/L? $\\ce{H2(g) + I2(g) <=> 2HI(g)}$', 'concentration', null, [['H₂', '0.06'], ['I₂', '1.06'], ['HI', '1.88']]],
    ['fs-idm94442464#check', 'What are the equilibrium concentrations in a 0.25 *M* NH₃ solution? $\\ce{NH3(aq) + H2O(l) <=> NH4+(aq) + OH-(aq)}$ $K_c$ = $1.8 \\times 10^{-5}$', 'concentration', 'mol/L', [['OH⁻', '0.0021'], ['NH₄⁺', '0.0021'], ['NH₃', '0.25']]],
  ];
  for (const [id, stem, noun, unit, quantities] of cases) {
    const section = 13.4;
    const figures = (key) => key.split('\\times')[0].replace(/^[0.]+/, '').replace('.', '').length;
    const items = quantities.map(([species, key]) => fillin(`${stem} Enter the equilibrium ${noun} of ${species}${unit ? ` in ${unit}` : ''}.`, key, `sig-figs:${figures(key)} last-digit:${figures(key) === 1 ? 0 : 1}`));
    const numbers = [...new Set(quantities.map(([, key]) => key))];
    // Another species' number is wrong — 0.195 under PCl₅ fails; where two species share one, each is confirmed by it.
    items.forEach((item) => held(section, item, numbers.filter((number) => number !== item.answer), id));
    required(section, items, id);
  }
});

test('13.4 [13], [23], [25](b), [27](b): the self-checks', { skip }, () => {
  const ok = (item, id) => assert.ok(['verbatim', 'reworded'].includes(read(13.4, item)?.[1]) && read(13.4, item)[0] === id, `${id}: ${read(13.4, item)}`);
  ok(selfcheck('Why are there no changes specified for Ni in the exercise above, part (f), $\\ce{Ni(s) + 4CO(g) <=> Ni(CO)4(g)}$? What property of Ni does change?', 'Activities of pure crystalline solids equal 1 and are constant; however, the mass of Ni does change.'), 'fs-idp116788016');
  ok(selfcheck('A student solved the following problem and found the equilibrium concentrations to be [SO₂] = 0.590 *M*, [O₂] = 0.0450 *M*, and [SO₃] = 0.260 *M*. How could this student check the work without reworking the problem? The problem was: For the following reaction at 600 °C: $\\ce{2SO2(g) + O2(g) <=> 2SO3(g)}$ $K_c$ = 4.32', 'Calculate $Q$ based on the calculated concentrations and see if it is equal to $K_c$. Because $Q$ does equal 4.32, the system must be at equilibrium.'), 'fs-idp210607184');
  ok(selfcheck('Assume that the change in concentration of N₂O₄ is small enough to be neglected in the following problem. $\\ce{N2O4(g) <=> 2NO2(g)}$ $K_c$ = $1.07 \\times 10^{-5}$ in chloroform Confirm that the change is small enough to be neglected.', 'The assumption that $x$ is negligibly small compared to 0.129 is confirmed by comparing the initial concentration of the N₂O₄ to its concentration at equilibrium (they differ by just 1 in the least significant digit’s place).'), 'fs-idp91440288(b)');
  ok(selfcheck('Assume that the change in pressure of H₂S is small enough to be neglected in the following problem. $\\ce{2H2S(g) <=> 2H2(g) + S2(g)}$ $K_P$ = $2.2 \\times 10^{-6}$ Confirm that the change is small enough to be neglected.', 'The assumption that 2$x$ is negligibly small compared to 0.824 is confirmed by comparing the initial concentration of the H₂S to its concentration at equilibrium (0.824 atm versus 0.810 atm, a difference of less than 2%).'), 'fs-idm19235840(b)');
});

test('13.3 and 13.4: the probe finds nothing, and the shapes tool names each shape the pages use', { skip }, () => {
  for (const section of ['13.3', '13.4']) assert.deepEqual(probeModule(M[section]).findings, [], section);
  const unit = (section, id) => units[section].find((entry) => entry.id === id);
  const shaped = (section, id) => shapeOf(unit(section, id).answer, unit(section, id).stem);
  for (const id of ['fs-idp99980832', 'fs-idp316125088', 'fs-idp170146416', 'fs-idp151659712', 'fs-idp121255200(d)']) {
    assert.equal(shaped(13.4, id).shape, 'number', `${id}: a label before the number is no word`);
  }
  for (const label of ['a', 'b', 'c', 'd']) assert.ok(rowsFor(unit(13.3, `fs-idp53124112(${label})`)).includes('direction'), `[8](${label})`);
  for (const id of ['fs-idp65024704(b)', 'fs-idp201703744(d)']) assert.ok(rowsFor(unit(13.3, id)).includes('name-or-level-per-part'), id);
  for (const id of ['fs-idp55521216', 'fs-idp149802032', 'fs-idp91440288(a)', 'fs-idm19235840(a)', 'fs-idp88215808#check', 'fs-idm94442464#check']) {
    assert.ok(rowsFor(unit(13.4, id)).includes('several-quantities'), id);
  }
  for (const label of ['a', 'b', 'c', 'd', 'e', 'f']) assert.ok(rowsFor(unit(13.4, `fs-idp189641568(${label})`)).includes('change-in-x'), `[11](${label})`);
  assert.ok(!rowsFor(unit(13.4, 'fs-idp116788016')).includes('amounts-per-part'), '[13] asks why, of another exercise\'s part');
});

test('13.3 [12]: the closing sentence\'s part letters renamed by a phrase that counts them is no changed word; another count, or another word, is', { skip }, () => {
  const unit = units[13.3].find((entry) => entry.id === 'fs-idp201703744(e)');
  const source = unit.answer;
  const model = (text) => source.replace(/^.*?(?=In \(b\))/, '').replace('In (b), (c), (d), and (e),', text);
  assert.match(source, /In \(b\), \(c\), \(d\), and \(e\), the mass of carbon will change/);
  assert.deepEqual(swappedWords(model('In the four changes above,'), source), []);
  assert.deepEqual(swappedWords(model('In all four changes,'), source), []);
  assert.deepEqual(swappedWords(model('In the 4 changes above,'), source), []);
  assert.equal(swappedWords(model('In the three changes above,'), source).length, 1, 'another count');
  assert.equal(swappedWords(model('In the changes above,'), source).length, 1, 'no count');
  assert.equal(swappedWords(model('In the four changes above,').replace('will change', 'will grow'), source).length, 1, 'another word changed');
  // Through the judge, as the page carries it: no swaps reported.
  const item = selfcheck(`${L12} ${R12} In each of the four changes above — more C added, H₂O removed, CO added, the temperature increased — what happens to the mass of carbon and to its concentration?`,
    'In the four changes above, the mass of carbon will change, but its concentration (activity) will not change.');
  const verdict = judgeKeyedUnit(item, units[13.3]);
  assert.ok(!verdict || !verdict.swaps, `no swap: ${JSON.stringify(verdict?.swaps)}`);
});

test('13.4 [1](b): the self-check may leave out the expression a mass-action text-in of the same exercise keys on the page — and only that', { skip }, async () => {
  const { expressedGroups, swapsBesideExpression } = await import('./verify-source-keys.mjs');
  const own = units[13.4].find((unit) => unit.id === 'fs-idp78773232(b)');
  const sets = '[A] = 0.1 *M*, [B] = 0.1 *M*, [C] = 1 *M*; and [A] = 0.01, [B] = 0.250, [C] = 0.791.';
  // Before: the judge reads the self-check verbatim (status only — the hand probe's reading) but carries the omitted
  // expression's words as `swaps`, which checkCorpus reports as a changed word.
  assert.ok(swappedWords(sets, own.answer).length, 'the bare reading sees the expression dropped');
  assert.deepEqual(swapsBesideExpression(sets, own.answer), [], 'the expression, put back, accounts for every change');
  assert.ok(swapsBesideExpression(sets.replace('[A] = 0.01, ', ''), own.answer).length, 'a set dropped is still a change');
  assert.ok(swapsBesideExpression(sets.replace('0.250', '0.25'), own.answer).length, 'a number changed is still a change');
  // The condition: a confirmed mass-action text-in of the same exercise on the page.
  const S1 = 'A reaction is represented by this equation: ';
  const a = textin(`${S1}A(aq) + 2B(aq) ⇌ 2C(aq). Write the mathematical expression for the equilibrium constant, Kc.`, 'Kc = [C]²/([A][B]²)');
  const b = selfcheck(`${S1}$\\ce{A(aq) + 2B(aq) <=> 2C(aq)}$ $K_c$ = $1 \\times 10^{3}$. Using concentrations ≤1 *M*, identify two sets of concentrations that describe a mixture of A, B, and C at equilibrium.`, sets);
  assert.ok(expressedGroups([a, b].map(shortcode).join('\n'), units[13.4]).has('fs-idp78773232'));
  assert.ok(!expressedGroups(shortcode(b), units[13.4]).has('fs-idp78773232'), 'no mass-action item on the page: the expression dropped stays a change');
  assert.ok(!expressedGroups(shortcode({ ...a, answer: 'Kc = [A][B]²/[C]²' }), units[13.4]).has('fs-idp78773232'), 'a wrong expression keys nothing');
});

test('13.4 [1](b) and Example 1 Check Your Learning (c): the sample-answer form — two sets of the learner\'s choosing, and two alternative rows', { skip }, async () => {
  const { alternativeLists } = await import('./verify-source-keys.mjs');
  const S1 = 'A reaction is represented by this equation: ';
  const Q = `${S1}$\\ce{A(aq) + 2B(aq) <=> 2C(aq)}$ $K_c$ = $1 \\times 10^{3}$. Using concentrations ≤1 *M*, identify two sets of concentrations that describe a mixture of A, B, and C at equilibrium.`;
  const OPEN = 'Each set gives a concentration of A, of B, and of C, none of them greater than 1 *M*, and the three make [C]²/([A][B]²) equal to $1 \\times 10^{3}$.';
  const SETS = '[A] = 0.1 *M*, [B] = 0.1 *M*, [C] = 1 *M*; and [A] = 0.01, [B] = 0.250, [C] = 0.791.';
  const sample = judgeKeyedUnit(selfcheck(Q, `${OPEN} Sample answer: ${SETS}`), units[13.4]);
  assert.deepEqual([sample.exercise.id, sample.status], ['fs-idp78773232(b)', 'reworded']);
  assert.ok(sample.omits?.length, 'the expression left out rides on the verdict: checkCorpus holds it to a text-in of the exercise on the page');
  assert.equal(read(13.4, selfcheck(Q, `${OPEN} Sample answer: ${SETS.replace('; and [A] = 0.01, [B] = 0.250, [C] = 0.791', '')}`))[1], 'diverges', 'a set dropped');
  assert.equal(read(13.4, selfcheck(Q, `${OPEN} ${SETS}`))[1], 'diverges', 'no "Sample answer:" label: the bare form');
  const CQ = 'Complete the changes in concentrations for the following reaction: $\\ce{4NH3(g) + 7O2(g) <=> 4NO2(g) + 6H2O(g)}$.';
  const COPEN = 'A right row gives each change in proportion to its coefficient, the changes of the reactants with one sign and the changes of the products with the other.';
  assert.deepEqual(read(13.4, selfcheck(CQ, `${COPEN} Sample answer: 4*x*, 7*x*, −4*x*, −6*x* or −4*x*, −7*x*, 4*x*, 6*x*.`)), ['fs-idp184218304#check(c)', 'reworded']);
  assert.equal(read(13.4, selfcheck(CQ, `${COPEN} Sample answer: 4*x*, 7*x*, −4*x*, −6*x*.`))[1], 'diverges', 'one alternative dropped');
  assert.equal(alternativeLists('4 x , 7 x , −4 x , −6 x or −4 x , −7 x , 4 x , 6 x'), true);
  assert.equal(alternativeLists('2 x , x , −2 x'), false);
  assert.equal(alternativeLists('Add NaCl or some other salt that produces Cl^{−} to the solution.'), false);
});

test('13.4 Example 1 Check Your Learning (c): a term in x set as math ($4x$, $-4x$) reads as the source\'s "4x", "−4x"; a wrong coefficient or sign is a changed word', { skip }, () => {
  const CQ = 'Complete the changes in concentrations for the following reaction: $\\ce{4NH3(g) + 7O2(g) <=> 4NO2(g) + 6H2O(g)}$.';
  const COPEN = 'A right row gives each change in proportion to its coefficient, the changes of the reactants with one sign and the changes of the products with the other.';
  const row = (text) => selfcheck(CQ, `${COPEN} Sample answer: ${text}.`);
  const math = '$4x$, $7x$, $-4x$, $-6x$ or $-4x$, $-7x$, $4x$, $6x$';
  assert.deepEqual(read(13.4, row(math)), ['fs-idp184218304#check(c)', 'reworded']);
  assert.deepEqual(read(13.4, row(math.replace(/-/g, '−'))), ['fs-idp184218304#check(c)', 'reworded'], 'U+2212 alike');
  const source = units[13.4].find((unit) => unit.id === 'fs-idp184218304#check(c)').answer;
  assert.deepEqual(swappedWords(math, source), []);
  assert.deepEqual(swappedWords('4*x*, 7*x*, −4*x*, −6*x* or −4*x*, −7*x*, 4*x*, 6*x*', source), [], 'the earlier print still reads');
  assert.equal(swappedWords(math.replace('$-6x$', '$-5x$'), source).length, 1, 'a wrong coefficient');
  assert.equal(swappedWords(math.replace('$-6x$', '$6x$'), source).length, 1, 'a wrong sign');
  // A fraction set as math reads as the source's "( 4 )/( 3 ) x".
  const eleven = units[13.4].find((unit) => unit.id === 'fs-idp189641568(b)').answer;
  assert.deepEqual(swappedWords('$\\frac{4}{3}x$, $-\\frac{2}{3}x$, $-2x$', eleven), []);
  // (A word changed is reported with three carried words on each side, as for any answer: in this three-term
  // answer a sign changed is not, and a fraction's sign is tested inside a longer run.)
  assert.deepEqual(swappedWords('$\\frac{4}{3}x$, $\\frac{2}{3}x$, $-2x$', eleven), [], 'too short to report');
  const long = 'the changes are ( 4 )/( 3 ) x , – ( 2 )/( 3 ) x , and −2 x in that order';
  assert.deepEqual(swappedWords('the changes are $\\frac{4}{3}x$, $-\\frac{2}{3}x$, and $-2x$ in that order', long), []);
  assert.equal(swappedWords('the changes are $\\frac{4}{3}x$, $\\frac{2}{3}x$, and $-2x$ in that order', long).length, 1, 'a fraction\'s sign');
  assert.equal(swappedWords('the changes are $\\frac{4}{3}x$, $-\\frac{1}{3}x$, and $-2x$ in that order', long).length, 1, 'a fraction\'s numerator');
});

// 13.4's [35](b) asks a number, then for words about it ("Compare this …
// discuss … Explain …"). The number's fill-in once had to print all of it
// above its field to be read as the part (November 29, 2026).
test('13.4 [35](b): the fill-in prints the part up to its first question; the self-check prints it whole', { skip }, () => {
  assert.equal(firstAsk('A mixture was made. How many moles were there? Compare this with part (a). Explain.'), 'A mixture was made. How many moles were there?');
  assert.equal(firstAsk('A mixture was made. How many moles were there?'), null, 'nothing follows the question: nothing is cut');
  assert.equal(firstAsk('Calculate the pressure. Explain.'), null, 'no question mark: the part is printed whole');
  const L35 = 'The equilibrium constant ($K_c$) for this reaction is 5.0 at a given temperature. $\\ce{CO(g) + H2O(g) <=> CO2(g) + H2(g)}$';
  const given = 'Maintaining the same temperature, additional H₂ was added to the system, and some water vapor was removed by drying. A new equilibrium mixture was thereby established containing 0.40 mol of CO, 0.30 mol of water vapor, and 1.2 mol of H₂ in a liter.';
  const ask = 'How many moles of CO₂ were in the new equilibrium mixture?';
  const words = 'Compare this with the quantity in part (a), and discuss whether the second value is reasonable. Explain how it is possible for the water vapor concentration to be the same in the two equilibrium solutions even though some vapor was removed before the second equilibrium was established.';
  const id = 'fs-idp291800000(b)';
  const cut = fillin(`${L35} ${given} ${ask} Enter the amount of CO₂.`, '0.50');
  held(13.4, cut, ['0.33', '1.2'], id);
  // The part printed whole is still the part, for the fill-in and the self-check.
  held(13.4, fillin(`${L35} ${given} ${ask} ${words} Enter the amount of CO₂.`, '0.50'), ['0.33'], id);
  const why = selfcheck(`${L35} ${given} ${ask} ${words}`, '[CO₂] = 0.50 *M*. Added H₂ forms some water as a result of a shift to the left after H₂ is added.');
  assert.deepEqual(read(13.4, why), [id, 'verbatim']);
  // Only a fill-in is cut: a self-check that stops at the question is not the part's.
  assert.notEqual(read(13.4, selfcheck(`${L35} ${given} ${ask}`, '[CO₂] = 0.50 *M*. Added H₂ forms some water as a result of a shift to the left after H₂ is added.'))?.[0], id);
  // The cut fill-in under another lead-in, or without the part's given data, is not the part's.
  assert.notEqual(read(13.4, fillin(`${given} ${ask} Enter the amount of CO₂.`.replace(/0\.40|0\.30|1\.2/g, '2.5'), '0.50'))?.[0], id);
  assert.notEqual(read(13.4, fillin(`${L35} ${ask} Enter the amount of CO₂.`, '0.50'))?.[0], id);
  // Part (a) is still (a), and the cut fill-in does not stand in for the self-check: both are required.
  const a35 = fillin(`${L35} On analysis, an equilibrium mixture of the substances present at the given temperature was found to contain 0.20 mol of CO, 0.30 mol of water vapor, and 0.90 mol of H₂ in a liter. How many moles of CO₂ were there in the equilibrium mixture?`, '0.33');
  assert.deepEqual(read(13.4, a35), ['fs-idp291800000(a)', 'confirmed']);
  assert.equal(covered(13.4, [a35, cut, why], id), 'rendered');
  assert.equal(covered(13.4, [a35, why], id), 'rendered', 'the self-check prints the part whole');
});
