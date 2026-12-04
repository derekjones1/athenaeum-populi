/**
 * check-cell — grading for a typed CELL SCHEMATIC (`answerForm="cell"`;
 * Chemistry 2e from Section 17.2 on, ruled December 3, 2026).
 *
 * A cell schematic is two half-cells joined by one double line; each
 * half-cell is one or more phases separated by single lines; each phase is
 * one or more species separated by commas. The key is the schematic in the
 * book's print, as a formula or an equation key is: `Mg(s) | Mg²⁺(aq) ‖
 * Ni²⁺(aq) | Ni(s)`, `Pt(s) | Cu⁺(aq), Cu²⁺(aq) ‖ Au³⁺(aq) | Au(s)`.
 *
 * WHAT A LEARNER MAY TYPE
 *
 *   single line  `|`, `│` (U+2502), `∣` (U+2223), spaced or not
 *   double line  `||`, `‖` (U+2016), `║` (U+2551), `∥` (U+2225)
 *   species      whatever the formula field reads (`Mg2+`, `Mg^2+`, `Mg²⁺`),
 *                read by check-chem's own `readSpecies`
 *
 * WHAT IS COMPARED (Derek's rulings, December 3, 2026)
 *
 *   fixed        the order of the two half-cells (the anode on the left) and
 *                the order of the phases within a half-cell
 *   free         the order of the species within one phase (`Cu⁺, Cu²⁺` or
 *                `Cu²⁺, Cu⁺`); state symbols, left out anywhere, compared
 *                only where typed, as in the equation form; H⁺ or H₃O⁺
 *                for the hydrogen ion, each H₃O⁺ of the response and of
 *                the key read as H⁺ (check-chem's `asHydrogenIon`; the
 *                rename alone — a schematic has no water to add or cancel)
 *   refused      a concentration typed anywhere (`1 M Cu²⁺(aq)`,
 *                `Cu²⁺(aq, 0.15 M)`), whether or not the rest is right
 *
 * Verdicts: `correct` — the key's species, phase for phase and half-cell for
 * half-cell; `form` — right but for a state typed that differs, a
 * concentration, a number of double lines other than one, a species that
 * does not read; `incorrect` — anything else, with no sentence: the two
 * half-cells exchanged, a comma for a line or a line for a comma, a species
 * missing, extra, or with another charge. Saying which would be the answer.
 *
 * Nothing here names a species, a half-cell, or an electrode of the key.
 */
import { asHydrogenIon, checkFormula, prettySpecies, readSpecies } from './check-chem.mjs';

export const CELL_DOUBLE = 'A schematic has one double line, between its two half-cells. Type it as ||.';
export const CELL_CONCENTRATION = 'Leave the concentrations out: write each species as its formula alone.';
export const CELL_STATE = 'The species and lines are right. A state symbol you typed differs from the answer’s: check each one, or leave them out — state symbols are optional.';
/** The formula field's own sentence for what does not read, naming the piece as typed. */
export const cellUnreadMessage = (piece) => `“${piece}” does not read as a formula. Type element symbols with their capitals and subscripts as plain numbers, like Ca3(PO4)2.`;

/** Every writing of the two lines made one: `||` and `|`. */
const bars = (text) => String(text ?? '').normalize('NFC').replace(/[‖║∥]/g, '||').replace(/[│∣]/g, '|');

/**
 * A concentration typed or printed: a number before M (molar) or mol/L —
 * `1 M`, `0.15M`, `1 *M*` — or the word molar. `M` with a small letter after
 * it is an element (Mg, Mn), so `2Mg` is not one.
 */
const CONCENTRATION = /(?:\d+(?:\.\d*)?|\.\d+)\s*(?:M(?![a-z])|mol\s*(?:\/\s*L|L\^?-1|L⁻¹|dm)|molar\b)/;
export const hasConcentration = (text) => CONCENTRATION.test(String(text ?? '').normalize('NFC').replace(/[*_]/g, ''));

/** Split at commas outside parentheses: `C(s, graphite), Cu2+` is two pieces. */
function splitSpecies(phase) {
  const pieces = [];
  let depth = 0;
  let current = '';
  for (const c of phase) {
    if (c === '(' || c === '[') depth += 1;
    if (c === ')' || c === ']') depth = Math.max(0, depth - 1);
    if (c === ',' && depth === 0) {
      pieces.push(current);
      current = '';
    } else {
      current += c;
    }
  }
  pieces.push(current);
  return pieces.map((piece) => piece.trim());
}

/**
 * A schematic as typed: `{ halves: [[[piece, …], …], …], doubles, bars }` —
 * half-cells, each a list of phases, each a list of species texts — or null
 * when nothing like a line was typed.
 */
export function cellPieces(raw) {
  const text = bars(raw).trim();
  if (!/\|/.test(text)) return null;
  const halves = text.split('||').map((half) => half.split('|').map(splitSpecies));
  return { halves, doubles: halves.length - 1 };
}

/** Each species of a schematic read: `{ halves: [[[readings], …]] }`, or `{ unread: piece }` at the first that does not read. */
function readCell(raw) {
  const pieces = cellPieces(raw);
  if (!pieces) return null;
  const halves = [];
  for (const half of pieces.halves) {
    const phases = [];
    for (const phase of half) {
      const species = [];
      for (const piece of phase) {
        if (!piece) return { ...pieces, empty: true };
        const readings = readSpecies(piece);
        if (!readings.length) return { ...pieces, unread: piece };
        species.push(readings);
      }
      phases.push(species);
    }
    halves.push(phases);
  }
  return { ...pieces, read: halves };
}

const permutations = (list) => (list.length <= 1 ? [list]
  : list.flatMap((first, i) => permutations([...list.slice(0, i), ...list.slice(i + 1)]).map((rest) => [first, ...rest])));

/**
 * How one typed phase meets the key's: 'same', 'state' (the same species,
 * a typed state differing), or null. Species pair in any order.
 */
function phaseMatch(typed, key) {
  if (typed.length !== key.length) return null;
  let best = null;
  for (const order of permutations(typed.map((_, i) => i))) {
    let verdict = 'same';
    for (let at = 0; at < key.length && verdict; at += 1) {
      const wanted = key[at][0];
      const readings = typed[order[at]].filter((reading) => asHydrogenIon(reading.canon) === asHydrogenIon(wanted.canon));
      if (!readings.length) verdict = null;
      else if (!readings.some((reading) => !reading.state || !wanted.state || (reading.state === wanted.state && (!reading.allotrope || !wanted.allotrope || reading.allotrope === wanted.allotrope)))) verdict = 'state';
    }
    if (verdict === 'same') return 'same';
    if (verdict) best = verdict;
  }
  return best;
}

/** @returns {{ status: 'empty'|'correct'|'form'|'incorrect', message?: string }} */
export function checkCell(input, answer) {
  if (!String(input ?? '').trim()) return { status: 'empty' };
  if (hasConcentration(input)) return { status: 'form', message: CELL_CONCENTRATION };
  const typed = readCell(input);
  if (!typed) {
    // No line at all: a list of species is a schematic with no double line;
    // anything else is what the formula field makes of it (prose, a lone
    // formula).
    const listed = splitSpecies(String(input)).filter(Boolean);
    if (listed.length >= 2 && listed.every((piece) => readSpecies(piece).length)) return { status: 'form', message: CELL_DOUBLE };
    return checkFormula(input, answer);
  }
  if (typed.doubles !== 1) return { status: 'form', message: CELL_DOUBLE };
  if (typed.unread !== undefined) return { status: 'form', message: cellUnreadMessage(typed.unread) };
  if (typed.empty) return { status: 'incorrect' };
  const key = readCell(answer);
  if (!key || !key.read || key.doubles !== 1) return { status: 'incorrect' };
  let state = false;
  for (let h = 0; h < 2; h += 1) {
    if (typed.read[h].length !== key.read[h].length) return { status: 'incorrect' };
    for (let p = 0; p < key.read[h].length; p += 1) {
      const match = phaseMatch(typed.read[h][p], key.read[h][p]);
      if (!match) return { status: 'incorrect' };
      if (match === 'state') state = true;
    }
  }
  return state ? { status: 'form', message: CELL_STATE } : { status: 'correct' };
}

/** What the field shows it has read — the schematic in the book's print, in the order typed — or ''. */
export function previewCell(input) {
  if (hasConcentration(input)) return '';
  const typed = readCell(input);
  if (!typed || !typed.read) return '';
  return typed.read.map((half) => half.map((phase) => phase.map((readings) => prettySpecies(readings[0])).join(', ')).join(' | ')).join(' ‖ ');
}

/** The schematic's canonical spelling — `Mg | Mg^2+ || Ni^2+ | Ni`, species in a phase sorted, states dropped — or null. */
export function cellCanon(text) {
  const read = readCell(String(text ?? '').replace(/\s*[.;]\s*$/, ''));
  if (!read || !read.read || read.doubles !== 1) return null;
  return read.read.map((half) => half.map((phase) => phase.map((readings) => readings[0].canon).sort().join(', ')).join(' | ')).join(' || ');
}

/** Why a cell-schematic KEY cannot be graded, or null (the lint, through chemKeyProblem). */
export function cellKeyProblem(answer, accept = '') {
  if (String(accept ?? '').trim()) return 'a cell schematic takes no accept list: the order of the species within a phase and the state symbols are already free';
  const text = String(answer ?? '');
  if (hasConcentration(text)) return `${JSON.stringify(answer)} carries a concentration — a key is each species as its formula alone`;
  const pieces = cellPieces(text);
  if (!pieces || pieces.doubles !== 1) return `${JSON.stringify(answer)} is not a cell schematic with exactly one double line (‖) between its two half-cells`;
  for (const piece of pieces.halves.flat(2)) {
    if (!piece) return `${JSON.stringify(answer)} has an empty phase or species`;
    const readings = readSpecies(piece);
    if (!readings.length) return `${JSON.stringify(piece)} does not read as a formula`;
    if (readings.length > 1) return `${JSON.stringify(piece)} reads two ways — write its charge as a superscript (Cu²⁺)`;
  }
  const printed = previewCell(text);
  if (printed !== text.normalize('NFC')) return `${JSON.stringify(answer)} is not written in print — each species in Unicode, " | " between phases and " ‖ " (U+2016) between the half-cells: ${JSON.stringify(printed)}`;
  return null;
}

/** Whether a key reads as a cell schematic (a formula key that is one is a lint error). */
export const isCellSchematic = (text) => {
  const pieces = cellPieces(text);
  return Boolean(pieces && pieces.doubles >= 1 && pieces.halves.flat(2).some((piece) => readSpecies(piece).length));
};
