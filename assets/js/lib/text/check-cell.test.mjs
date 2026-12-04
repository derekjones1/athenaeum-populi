// A typed cell schematic (answerForm="cell", check-cell.mjs): Chemistry 2e
// 17.2's Check Your Learning and printed 11 (a)–(d), under Derek's rulings
// of December 3, 2026 — the half-cells and the phases in order, the species
// of one phase in either order, state symbols optional, a concentration
// refused.
import test from 'node:test';
import assert from 'node:assert/strict';
import { CHEM_FORMS, checkChem, chemCanon, chemKeyProblem, previewChem } from './check-chem.mjs';
import { checkText } from './check-text.mjs';
import {
  CELL_CONCENTRATION, CELL_DOUBLE, CELL_STATE, cellCanon, cellKeyProblem, cellUnreadMessage, checkCell, previewCell,
} from './check-cell.mjs';

const AU = 'Pt(s) | Cu⁺(aq), Cu²⁺(aq) ‖ Au³⁺(aq) | Au(s)';
const MG = 'Mg(s) | Mg²⁺(aq) ‖ Ni²⁺(aq) | Ni(s)';
const ZN = 'Zn(s) | Zn²⁺(aq) ‖ Sn⁴⁺(aq), Sn²⁺(aq) | Pt(s)';
const H2 = 'Pt(s) | H₂(g) | H⁺(aq) ‖ Cu²⁺(aq) | Cu(s)';
const all = (key, status, typed, message) => {
  for (const response of typed) {
    const verdict = checkCell(response, key);
    assert.equal(verdict.status, status, `${response} against ${key}`);
    assert.equal(verdict.message, message, `${response} against ${key}`);
  }
};

test('the key in any writing of the lines, spaces free, the species of a phase in either order, states left out or matching', () => {
  all(AU, 'correct', [
    'Pt(s) | Cu+(aq), Cu2+(aq) || Au3+(aq) | Au(s)', 'Pt|Cu+,Cu2+||Au3+|Au', 'Pt | Cu2+, Cu+ || Au3+ | Au', 'Pt(s) │ Cu⁺(aq), Cu²⁺(aq) ║ Au³⁺(aq) │ Au(s)',
    'Pt(s) ∣ Cu^+(aq), Cu^2+(aq) ∥ Au^3+(aq) ∣ Au(s)', 'Pt(s) | Cu+(aq), Cu2+ ‖ Au3+(aq) | Au', AU,
  ]);
  all(MG, 'correct', ['Mg | Mg2+ || Ni2+ | Ni', 'Mg(s)|Mg^2+(aq)||Ni^2+(aq)|Ni(s)', 'Mg(S) | Mg2+(AQ) || Ni2+ | Ni']);
  all(ZN, 'correct', ['Zn | Zn2+ || Sn4+, Sn2+ | Pt', 'Zn | Zn2+ || Sn2+, Sn4+ | Pt']);
});

test('three phases in a half-cell, a gas, a neutral aqueous species, an insoluble salt: each read in its place', () => {
  all(H2, 'correct', ['Pt | H2(g) | H+(aq) || Cu2+ | Cu', 'Pt|H2|H+||Cu2+|Cu', 'Pt | H_2(g) | H^+(aq) || Cu^{2+} | Cu']);
  all(H2, 'incorrect', ['Pt | H+(aq) | H2(g) || Cu2+ | Cu', 'Pt | H2, H+ || Cu2+ | Cu'], undefined);
  const iodine = 'Pt(s) | I₂(aq), I⁻(aq) ‖ Cl⁻(aq) | Cl₂(g) | Pt(s)';
  all(iodine, 'correct', ['Pt | I2(aq), I-(aq) || Cl-(aq) | Cl2(g) | Pt', 'Pt | I-, I2 || Cl- | Cl2 | Pt']);
  all(iodine, 'form', ['Pt | I2(s), I- || Cl- | Cl2 | Pt'], CELL_STATE);
  all('Ag(s) | AgCl(s) | Cl⁻(aq) ‖ Fe³⁺(aq), Fe²⁺(aq) | Pt(s)', 'correct', ['Ag|AgCl|Cl-||Fe3+,Fe2+|Pt']);
});

test('H⁺ and H₃O⁺ are one hydrogen ion, as in the equation form: a rename of one species, in both directions (Derek, December 3, 2026)', () => {
  all(H2, 'correct', ['Pt | H2(g) | H3O+(aq) || Cu2+ | Cu', 'Pt|H2|H3O+||Cu2+|Cu', 'Pt | H_2(g) | H_3O^+(aq) || Cu^{2+} | Cu']);
  const hydronium = 'Pt(s) | H₂(g) | H₃O⁺(aq) ‖ Cu²⁺(aq) | Cu(s)';
  all(hydronium, 'correct', ['Pt | H2(g) | H+(aq) || Cu2+ | Cu', 'Pt | H2 | H3O+ || Cu2+ | Cu']);
  // The state typed on the ion is still compared.
  all(H2, 'form', ['Pt | H2(g) | H3O+(l) || Cu2+ | Cu'], CELL_STATE);
  all(hydronium, 'form', ['Pt | H2(g) | H+(s) || Cu2+ | Cu'], CELL_STATE);
  // Both ions typed where the key has one is a species extra; the phases in
  // another order are still wrong; the water is not added or cancelled.
  all(H2, 'incorrect', ['Pt | H2(g) | H+, H3O+ || Cu2+ | Cu', 'Pt | H3O+ | H2 || Cu2+ | Cu', 'Pt | H2(g) | H3O+, H2O || Cu2+ | Cu'], undefined);
  all(hydronium, 'incorrect', ['Pt | H2(g) | H+, H2O || Cu2+ | Cu'], undefined);
  // The read-back prints what was typed, and the key's spelling still holds the ion as printed.
  assert.equal(previewCell('Pt | H2 | H3O+ || Cu2+ | Cu'), 'Pt | H₂ | H₃O⁺ ‖ Cu²⁺ | Cu');
  assert.notEqual(cellCanon(hydronium), cellCanon(H2));
});

test('a state typed that differs is form, with the equation form\'s sentence', () => {
  all(AU, 'form', ['Pt(aq) | Cu+, Cu2+ || Au3+ | Au', 'Pt | Cu+(s), Cu2+(aq) || Au3+(aq) | Au(s)'], CELL_STATE);
  assert.match(CELL_STATE, /state symbols are optional\.$/);
});

test('a concentration anywhere is form, whether or not the rest is right', () => {
  all(AU, 'form', ['Pt | 1 M Cu+, Cu2+ || Au3+ | Au', 'Pt | Cu+(aq, 0.15 M), Cu2+ || Au3+ | Au', 'Pt | Cu+(1 M), Cu2+ || Au3+ | Au',
    'Au | 1M Au3+ || Cu+, Cu2+ | Pt', 'Pt | Cu+(aq, 0.1 mol/L), Cu2+ || Au3+ | Au'], CELL_CONCENTRATION);
  // An element whose symbol begins with M is no molar unit.
  all(MG, 'correct', ['Mg | Mg2+ || Ni2+ | Ni']);
});

test('no double line, or more than one, is form; a species that does not read is named as typed', () => {
  all(AU, 'form', ['Pt | Cu+, Cu2+ | Au3+ | Au', 'Pt | Cu+, Cu2+ || Au3+ || Au', 'Pt, Cu+, Cu2+, Au3+, Au'], CELL_DOUBLE);
  all(AU, 'form', ['Pt | cu+, Cu2+ || Au3+ | Au'], cellUnreadMessage('cu+'));
  assert.equal(checkCell('Pt | H2(g, 1 atm) | H+ || Cu2+ | Cu', H2).message, cellUnreadMessage('H2(g, 1 atm)'));
});

test('the half-cells exchanged, a comma for a line or a line for a comma, a species missing or extra, a charge wrong: incorrect, with no sentence', () => {
  all(AU, 'incorrect', ['Au | Au3+ || Cu+, Cu2+ | Pt', 'Pt | Cu+ | Cu2+ || Au3+ | Au', 'Pt | Cu+, Cu2+ || Au3+, Au', 'Pt | Cu+ || Au3+ | Au',
    'Pt | Cu+, Cu3+ || Au3+ | Au', 'Pt | Cu+, Cu2+ || Au3+ | Au | Pt', 'Cu | Cu+, Cu2+ || Au3+ | Au', 'Pt | Cu+, || Au3+ | Au'], undefined);
  all(MG, 'incorrect', ['Ni | Ni2+ || Mg2+ | Mg'], undefined);
});

test('empty, or prose, is what the formula field makes of it', () => {
  assert.deepEqual(checkCell('', AU), { status: 'empty' });
  assert.deepEqual(checkCell('the anode is copper', AU), checkChem('the anode is copper', AU, { form: 'formula' }));
  assert.equal(checkCell('Au', AU).status, 'incorrect');
});

test('no sentence names a species, a half-cell, or an electrode', () => {
  for (const message of [CELL_DOUBLE, CELL_CONCENTRATION, CELL_STATE]) {
    assert.doesNotMatch(message, /anode|cathode|electrode|missing|left|right half|Pt|Cu|Au|Mg|Ni|Zn|Sn/, message);
  }
});

test('the field reads back the schematic in the book\'s print, in the order typed', () => {
  assert.equal(previewCell('Pt|Cu2+,Cu+||Au^3+|Au'), 'Pt | Cu²⁺, Cu⁺ ‖ Au³⁺ | Au');
  assert.equal(previewCell('Mg(s) | Mg2+(aq) ∥ Ni2+(aq) │ Ni(s)'), MG);
  assert.equal(previewCell('Au | Au3+ || Cu+, Cu2+ | Pt'), 'Au | Au³⁺ ‖ Cu⁺, Cu²⁺ | Pt');
  assert.equal(previewCell('Pt | 1 M Cu+ || Au'), '');
  assert.equal(previewCell('Pt | cu+ || Au'), '');
  assert.equal(previewChem('Mg|Mg2+||Ni2+|Ni.', 'cell'), 'Mg | Mg²⁺ ‖ Ni²⁺ | Ni');
});

test('a key is the schematic in print: one double line, every species a formula, no concentration, no accept', () => {
  for (const key of [AU, MG, ZN, H2]) assert.equal(cellKeyProblem(key), null, key);
  assert.match(cellKeyProblem('Mg(s) | Mg²⁺(aq) || Ni²⁺(aq) | Ni(s)'), /not written in print/);
  assert.match(cellKeyProblem('Mg(s) | Mg2+(aq) ‖ Ni²⁺(aq) | Ni(s)'), /reads two ways/);
  assert.match(cellKeyProblem('Mg(s) | 1 M Mg²⁺(aq) ‖ Ni²⁺(aq) | Ni(s)'), /concentration/);
  assert.match(cellKeyProblem('Mg(s) | Mg²⁺(aq) | Ni²⁺(aq) | Ni(s)'), /exactly one double line/);
  assert.match(cellKeyProblem('Mg(s) | Mg²⁺(aq) ‖ Ni²⁺(aq) ‖ Ni(s)'), /exactly one double line/);
  assert.match(cellKeyProblem('Mg(s) | mg²⁺(aq) ‖ Ni²⁺(aq) | Ni(s)'), /does not read as a formula/);
  assert.match(cellKeyProblem(AU, 'Pt(s) | Cu²⁺(aq), Cu⁺(aq) ‖ Au³⁺(aq) | Au(s)'), /no accept list/);
});

test('the form is dispatched with the other chemistry forms, and the word grader reads it', () => {
  assert.ok(CHEM_FORMS.includes('cell'));
  assert.equal(checkChem('Mg|Mg2+||Ni2+|Ni.', MG, { form: 'cell' }).status, 'correct', 'a closing period is not part of it');
  assert.equal(checkText('Mg | Mg2+ || Ni2+ | Ni', MG, { form: 'cell' }), 'correct');
  assert.equal(checkText('Ni | Ni2+ || Mg2+ | Mg', MG, { form: 'cell' }), 'incorrect');
  assert.equal(chemKeyProblem(MG, 'cell'), null);
  assert.match(chemKeyProblem(MG, 'formula'), /is a cell schematic — declare answerForm="cell"/);
  // One spelling for the key and for the source's print of it.
  assert.equal(chemCanon(AU, 'cell'), 'Pt | Cu^+, Cu^2+ || Au^3+ | Au');
  assert.equal(cellCanon('Pt(s) | Cu²⁺(aq), Cu⁺(aq) ‖ Au³⁺(aq) | Au(s).'), chemCanon(AU, 'cell'));
  assert.equal(cellCanon('nothing here'), null);
});
