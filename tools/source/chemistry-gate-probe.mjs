// A dry run of the two source gates over a Chemistry 2e chapter BEFORE it is
// authored (docs/briefs/chemistry/run.md §1 step 6a).
//
// The gates were written from the shapes of the chapters already on the
// site, and a shape they have not met fails a sound page in the middle of a
// wave — or lets a part go unrequired. This tool meets every shape first:
// for each keyed unit of each module it builds the item the page will carry,
// with the SOURCE's own stem and the SOURCE's own answer as its key, and
// asks the gates the three questions they will be asked of the real page:
//
//   seen      does verify-source-keys read the item as its own unit?
//   keyed     does it confirm the source's answer as the key (a number, a
//             formula, an equation; words and sentences are the checker's)?
//   covered   does verify-source-coverage call every keyed unit rendered
//             and every unkeyed one omitted, on a page of those items?
//
// Anything it prints is a gate to fix (with a test) or a unit the parent
// rules on in the run facts — before the wave, not after it.
//
// Usage:
//   node tools/source/chemistry-gate-probe.mjs <chapter>     one chapter, every finding
//   node tools/source/chemistry-gate-probe.mjs all           the book, one line per chapter
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { answerUnits, iceRow, keyedUnits, labelledQuantities, listedSpeciesClauses, listMembers, printedAbbreviations, quotientAndDirection, speciesClauses, strayPointSpace, stressClauses, twoUnitAnswer } from '../lib/keyed-units.mjs';
import { ASKS_YES_NO, ELEMENT_BY_NAME, JUDGED_VERBS, REAGENT_ADDED, answerEquations, answerOrders, judgeKeyedUnit, judgedVerdict, labelledConfigurations, labelledFormulas, letteredSets, linkedModule, questionReplies, rateConstants, sourceMassActions, sourceRateLaws, speciesValues, withoutArrowCondition } from '../verify/verify-source-keys.mjs';
import { chemCanon, previewChem } from '../../assets/js/lib/text/check-chem.mjs';
import { CELL_CLOSING_LONG, CONFIGURATION_CLOSING, FORMAL_CHARGE_CLOSING, ORDERING_CLOSING, OXIDATION_STATE_CLOSING, QUANTUM_CLOSING } from '../lint/lints-leaks.mjs';
import { coverage, sourceExercises } from '../verify/verify-source-coverage.mjs';
import { chapters, condensedPieces, panelLetter, shapeOf } from './chemistry-shapes.mjs';
import { missingSpecies, nuclearEquations } from '../../assets/js/lib/text/check-nuclear.mjs';

const NUCLIDE_BOTH = 'Type the mass number, then the atomic number after an underscore, before the symbol: ^14_6C.';
const STEPS = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth'];

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const bundle = path.join(root, 'sources/openstax/osbooks-chemistry-bundle');

/** The stem as a shortcode parameter holds it. */
const quoted = (text) => text.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
const figureOf = (unit) => (unit.label && !unit.partText && (unit.media || [])[0]) || '';
/**
 * What the page's stem says for the unit: its own words; "the figure above"
 * where the part is only an image; and, for a Check Your Learning that leans
 * on an earlier one ("the sweetened tea described in [Example 3.14]", 3.3),
 * that one's given data restated first, in its own sentence, as the playbook
 * has the page do ("Stems") — every word of the earlier stem, its question
 * made a statement, which is the most of the other unit a page can print.
 */
export const askOf = (unit, units = []) => {
  if (unit.choices) return unit.lead; // one of a closed set: the parts are the options, not the stem
  if (figureOf(unit)) return `${unit.stem} Answer for the structure shown in the figure above.`;
  const leant = unit.leansOn ? units.find((other) => other.id === unit.leansOn) : null;
  return leant ? `${leant.stem.replace(/\?\s*$/, '.').replace(/\?(?=\s)/g, '.')} ${unit.stem}` : unit.stem;
};

/**
 * The items the playbook's table gives a keyed answer, keyed with the
 * source's own text; empty where nothing is auto-graded. Two shapes are
 * carried as the page carries them: an answer of formulas each labelled in
 * words ("… (empirical formula), … (molecular formula)", 3.2) as one text-in
 * per formula, its closing sentence naming the label; and one of a closed
 * set (keyed-units.mjs `closedSet`, 3.1) as ONE multiple choice whose
 * options are the parts.
 */
export function itemsFor(unit, units, { abbreviations = [] } = {}) {
  // "−0. 47 V" (17.3) is the numeral the gate reads, −0.47 (`strayPointSpace`).
  const answer = strayPointSpace(unit.answer).replace(/\s+/g, ' ').trim().replace(/[.;]$/, '');
  const base = { question: askOf(unit, units), figure: figureOf(unit) };
  const chapterSix = chapterSixItems(unit, answer, base, abbreviations);
  if (chapterSix) return chapterSix;
  const pieces = unit.choices ? null : pieceItems(unit, answer, base);
  if (pieces) return pieces;
  const chapterThirteen = chapterThirteenItems(unit, answer, base);
  if (chapterThirteen) return chapterThirteen;
  if (unit.choices) {
    const options = unit.choices.map((choice) => choice.text);
    // Two questions over the one set (15.1's printed 59): one choice each, closing with its word.
    if (unit.asked) return unit.asked.map((entry) => ({ ...base, question: closed(base.question, `Which is ${entry.word}?`), type: 'multiplechoice', options, answer: options[unit.choices.findIndex((choice) => choice.label === entry.label)] }));
    return [{ ...base, type: 'multiplechoice', options, answer: options[unit.choices.findIndex((choice) => choice.label === unit.chosen)] }];
  }
  const labelled = labelledFormulas(answer, 'formula');
  if (labelled.length) {
    return labelled.map((entry) => ({ ...base, question: `${base.question} Enter the ${entry.label}${/formula$/.test(entry.label) ? '' : ' formula'}.`, type: 'textin', answer: entry.printed, form: 'formula' }));
  }
  // One part asked and answered in two units ("1310 J; 313 cal", 5.1): one
  // fill-in per unit, each closing with a sentence that names its unit.
  const inUnits = twoUnitAnswer(answer, unit.stem);
  if (inUnits.length) {
    const asked = /[.?!:]$/.test(base.question.trim()) ? base.question.trim() : `${base.question.trim()}.`;
    return inUnits.map((name) => ({
      ...base, question: `${asked} Enter the value in ${UNIT_NAMES[name]}.`, type: 'fillin', form: '',
      answer: answerUnits(answer).find((entry) => entry.unit === name).numeral.printed.replace(/[−–]/g, '-').replace(/,(?=\d{3})/g, ''),
    }));
  }
  const several = severalItems(answer, base);
  if (several.length) return several;
  const choices = choiceItems(unit, answer, base);
  if (choices.length) return choices;
  // Orders stated per species in sentences, no law printed ("[H _2 ] must
  // enter the rate law to the first power. …", 12.6): one fill-in each.
  const stated = sourceRateLaws(answer).length ? [] : answerOrders(answer).filter((entry) => entry.species);
  if (stated.length >= 2) {
    return stated.map((order) => ({ ...base, question: closed(base.question, `Enter the order with respect to ${order.printed.replace(/\s*_\s*/g, '').replace(/\s+/g, '')}.`), type: 'fillin', form: 'whole-number', answer: String(order.value) }));
  }
  const rateLaw = rateLawItems(answer, base);
  if (rateLaw.length) return rateLaw;
  const named = quantityItems(answer, base);
  if (named.length) return named;
  const item = itemFor(unit, answer, base);
  return Array.isArray(item) ? item : item ? [item] : [];
}

/** The stem closed with its punctuation, then `closing`. */
const closed = (question, closing) => `${/[.?!:]$/.test(question.trim()) ? question.trim() : `${question.trim()}.`} ${closing}`;
const SYMBOL_NAME = new Map([...ELEMENT_BY_NAME].map(([name, symbol]) => [symbol, name]));

/**
 * Chapter 6's shapes (docs/subjects/chemistry.md "Exercises"), built as the
 * page carries them, or null: an electron configuration, an ordering, a
 * subshell, one count per label ("x. 2, y. 2, z. 2"), a count said beside
 * labels that are no numbers ("n = 4", "the five degenerate 3d orbitals"),
 * the members of the stem's list asked yes or no, two formulas after an
 * "or", a formula and a quantity's symbol ("O, IE₁"), two ions told apart
 * by charge, and counts and a configuration per element.
 */
function chapterSixItems(unit, answer, base, abbreviations) {
  const { shape, key } = shapeOf(answer, unit.stem);
  if (shape === 'ordering' && /</.test(answer)) return [{ ...base, question: closed(base.question, ORDERING_CLOSING), type: 'textin', answer, form: 'ordering' }];
  // An ordering printed with commas (7.2's "H, C, N, O, F"): keyed with <, first to last.
  if (shape === 'ordering') return [{ ...base, question: closed(base.question, ORDERING_CLOSING), type: 'textin', answer: answer.split(/,\s*|\s+and\s+/).map((member) => member.trim()).filter(Boolean).join(' < '), form: 'ordering' }];
  // An atom's configuration and its ion's, or two ions' (7.1): one item each,
  // closing with whose — "of the atom." / "of the ion.", or, for two ions of
  // two elements, "of the potassium ion." — keyed as printed.
  const configurations = shape === 'configuration' ? labelledConfigurations(answer) : [];
  if (configurations.length) {
    const symbols = new Set(configurations.map((entry) => entry.symbol).filter(Boolean));
    const ions = configurations.every((entry) => entry.charged);
    const whose = configurations.map((entry, index) => (ions && symbols.size === configurations.length
      ? `${SYMBOL_NAME.get(entry.symbol)} ion`
      : (entry.charged ?? (configurations.some((other) => other.charged) ? false : index > 0)) ? 'ion' : 'atom'));
    if (new Set(whose).size === whose.length) {
      return configurations.map((entry, index) => ({ ...base, question: closed(base.question, `Enter the electron configuration of the ${whose[index]}. ${CONFIGURATION_CLOSING}`), type: 'textin', answer: entry.printed, form: 'configuration' }));
    }
  }
  if (shape === 'subshell') return [{ ...base, type: 'textin', answer: answer.replace(/\s/g, ''), form: '' }];
  // A set of quantum numbers, keyed in the page's print ("4 0 0 +1/2"); one
  // per label where the answer prints one per orbital type (6.3).
  if (shape === 'quantum-numbers') {
    const print = (canon) => canon.replace(/-/g, '−');
    const one = chemCanon(answer, 'quantum-numbers');
    if (one) return [{ ...base, question: closed(base.question, QUANTUM_CLOSING), type: 'textin', answer: print(one), form: 'quantum-numbers' }];
    const sets = letteredSets(answer);
    if (sets.length) {
      return sets.map((entry) => ({ ...base, question: closed(base.question, `Enter the set for the orbital of type (${entry.label}) shown in the figure above. ${QUANTUM_CLOSING}`), type: 'textin', answer: print(entry.canon), form: 'quantum-numbers' }));
    }
    return null; // the sets of several electrons: a selfcheck, read by the selfcheck probe
  }
  if (shape === 'configuration' && chemCanon(answer, 'configuration')) {
    return [{ ...base, question: closed(base.question, CONFIGURATION_CLOSING), type: 'textin', answer, form: 'configuration' }];
  }
  if (shape === 'configuration') {
    // "Co has 27 protons, 27 electrons, and 33 neutrons: 1s²…. I has …"
    const items = [];
    for (const sentence of answer.split(/(?<=\.)\s+(?=[A-Z][a-z]?\s+has\b)/)) {
      const name = SYMBOL_NAME.get(/^([A-Z][a-z]?)\s+has\b/.exec(sentence)?.[1]);
      if (!name) return null;
      for (const [, count, what] of sentence.matchAll(/(\d+)\s+(protons|neutrons|electrons)\b/g)) {
        items.push({ ...base, question: closed(base.question, `Enter the number of ${what} in an atom of ${name}.`), type: 'fillin', answer: count, form: 'whole-number' });
      }
      const configuration = sentence.split(/:\s*/).pop().replace(/\.$/, '');
      items.push({ ...base, question: closed(base.question, `Enter the electron configuration of ${name}. ${CONFIGURATION_CLOSING}`), type: 'textin', answer: configuration, form: 'configuration' });
    }
    return items;
  }
  const labels = answer.split(/,\s*/);
  if (labels.length >= 2 && labels.every((piece) => /^[a-z]\.\s+[−–-]?\d+$/.test(piece))) {
    return labels.map((piece) => ({ ...base, question: closed(base.question, `Enter the number for the orbital of type (${piece[0]}).`), type: 'fillin', answer: piece.split(/\s+/).pop(), form: 'whole-number' }));
  }
  if (shape === 'number' && key !== undefined && /^\d+$/.test(String(key))) return [{ ...base, type: 'fillin', answer: String(key), form: 'whole-number' }];
  const pieces = answer.split(/,|\s(?:and|or)\s/).map((piece) => piece.trim()).filter(Boolean);
  const members = listMembers(unit.stem);
  const named = pieces.map((piece) => chemCanon(piece, 'formula'));
  if (members.length >= 2 && pieces.length >= 2 && pieces.length < members.length && named.every(Boolean)) {
    const lead = unit.stem.slice(0, unit.stem.lastIndexOf(':')).replace(/^Which (atom and\/or ion|[a-z ]+?) is(?: \(are\))?/i, 'Is the following atom or ion');
    return members.map((member) => ({
      ...base, question: `${lead}? ${member}`, type: 'multiplechoice', options: ['yes', 'no'],
      answer: named.includes(chemCanon(member, 'formula')) ? 'yes' : 'no',
    }));
  }
  if (/\sor\s/.test(answer) && named.every(Boolean) && pieces.length >= 2) {
    return [{ ...base, question: closed(base.question, 'Enter the element’s symbol.'), type: 'textin', answer: pieces[0], accept: pieces.slice(1).join('|'), form: 'formula' }];
  }
  // A formula and a quantity's symbol the module abbreviates ("O, IE₁").
  const symbol = pieces.find((piece) => !chemCanon(piece, 'formula') && /^[A-Z]{1,3}\s*_?\s*\d$/.test(piece));
  if (symbol && pieces.length === 2) {
    const name = abbreviations.find(([, abbreviation]) => abbreviation === symbol.replace(/[\s_]/g, ''));
    const formula = pieces.find((piece) => piece !== symbol);
    if (name && chemCanon(formula, 'formula')) {
      return [
        { ...base, question: closed(base.question, 'Enter the element’s symbol.'), type: 'textin', answer: formula, form: 'formula' },
        { ...base, question: closed(base.question, 'Enter the name of the energy.'), type: 'textin', answer: name[0], accept: name[1], form: '' },
      ];
    }
  }
  // Ions told apart by their charges ("Rb⁺, Se²⁻" under "Which ion with a +1 charge … Which ion with a –2 charge …").
  const charges = named.map((canon) => /\^(\d*)([+-])$/.exec(canon ?? ''));
  if (pieces.length >= 2 && charges.every(Boolean) && new Set(charges.map((charge) => charge[0])).size === pieces.length && /\bcharge\b/.test(unit.stem)) {
    return pieces.map((piece, at) => {
      const [, size, sign] = charges[at];
      return { ...base, question: closed(base.question, `Enter the symbol of the ion with a ${sign === '+' ? '+' : '–'}${size || 1} charge.`), type: 'textin', answer: piece, form: 'formula' };
    });
  }
  return null;
}

/**
 * Chapter 13's shapes, and 12.7's panel letter, built as the page carries
 * them (docs/subjects/chemistry.md "Mass-action expressions"; the shapes
 * chemistry-shapes reads), or null:
 *   a mass-action expression, one textin per expression, keyed in print;
 *   a reaction quotient and the direction ("Q _c 25 proceeds left"): the
 *   quotient a fill-in (a self-check where it is no number), then the
 *   direction a multiple choice of its pair;
 *   one of the stem's comparisons ("K _c > 1"), after the expression the
 *   stem asks written (13.2's [4]): the expression a textin, then the
 *   comparison a multiple choice over the stem's own;
 *   a constant's value, or an expression chained to it ("K P = P H 2 O =
 *   0.042"): a fill-in keyed with the value;
 *   a part named yes or no by an answer that names the parts: a yes/no;
 *   a capital letter answering a part that is only an image (12.7's "(a)
 *   B; (b) B"): a multiple choice over the figure's panels.
 */
function chapterThirteenItems(unit, answer, base) {
  const letter = panelLetter(unit);
  if (letter) return [{ ...base, type: 'multiplechoice', options: ['(a)', '(b)'], answer: `(${letter})` }];
  const directed = quotientAndDirection(answer);
  if (directed) {
    const pair = /^(?:forward|reverse)$/.test(directed.direction) ? ['forward', 'reverse'] : ['left', 'right'];
    const choice = { ...base, question: closed(base.question, 'In which direction will the system proceed to reach equilibrium?'), type: 'multiplechoice', options: pair, answer: directed.direction };
    const numeral = /^[−–-]?\d[\d,]*(?:\.\d+)?(?:\s*[×x]\s*10\s*\^\{[−–-]?\d+\})?$/.test(directed.value);
    if (!numeral) return [choice, { ...base, type: 'selfcheck', question: closed(base.question, 'What is the reaction quotient?'), model: answer }];
    const key = directed.value.replace(/[−–]/g, '-').replace(/\s*[×x]\s*10\s*\^\{(-?\d+)\}/, '\\times10^{$1}');
    return [{ ...base, question: closed(base.question, 'Enter the reaction quotient.'), type: 'fillin', form: key === '0' ? 'whole-number' : '', answer: key }, choice];
  }
  // One response per stress ("T increase = shift right, V decrease = shift
  // left", 13.3's [8]): one direction choice per stress, its stem the
  // lead-in's own question about that stress, restated for the one part.
  const stresses = unit.partText ? stressClauses(answer) : [];
  if (stresses.length) {
    const asks = String(unit.lead ?? '').split(/(?<=\?)\s+/);
    const items = stresses.map((clause) => {
      const asked = asks.find((sentence) => new RegExp(`\\b${clause.stress}\\b`).test(sentence));
      if (!asked) return null;
      const question = `${asked.replace(/each of the following equilibria/, 'the following equilibrium').replace(/affect each\?/, 'affect the following equilibrium?')} ${unit.partText}. In which direction will the system proceed to reach equilibrium?`;
      const key = /^\s*no effect\s*$/i.test(clause.response) ? 'no shift' : clause.response.replace(/^shift\s+/, '');
      return { ...base, question, type: 'multiplechoice', options: ['left', 'right', 'no shift'], answer: key };
    });
    if (items.every(Boolean)) return items;
  }
  // One response per species ("[H _2 ] increases, [CO] decreases, …", [10],
  // [12]): one choice per species, the part narrowed to it.
  const species = unit.partText ? (speciesClauses(answer).length ? speciesClauses(answer) : listedSpeciesClauses(unit.partText, answer)) : [];
  if (species.length) {
    const narrows = /\bconcentrations of (?:[^,?]+,\s*)+(?:and\s+)?[^,?]+?(?=\s+at\b)|\bconcentration of each reactant and product\b/;
    return species.map((clause) => ({
      ...base,
      // A part that names no species (15.1's Example 12: the lead-in asks
      // after the solid's amount and two concentrations, the part is what is
      // added) closes with the quantity it asks.
      question: narrows.test(unit.partText) ? `${unit.lead} ${unit.partText.replace(narrows, `concentration of ${clause.printed}`)}`
        : `${closed(`${unit.lead} ${unit.partText}`, `What is the effect on the ${/^mass:/.test(clause.species) ? clause.printed.replace(/^mass of /, 'amount of solid ') : `concentration of ${clause.printed}`}?`)}`,
      type: 'multiplechoice', options: ['increases', 'decreases', 'no change'], answer: clause.said,
    }));
  }
  // A row of changes in an ICE table (13.4's [11]): one plain fill-in per blank.
  const row = iceRow(unit.partText ?? unit.stem, answer);
  if (row) {
    // The page states the given entry in words (the row is a table above the items).
    const given = row.filter((column) => column.given).map((column) => `The change for ${column.species} is $${column.change}x$.`).join(' ');
    return row.filter((column) => !column.given).map((column) => ({ ...base, question: `${base.question}${given ? ` ${given}` : ''} Enter the change for ${column.species} in terms of x.`, type: 'fillin', form: '', answer: `${column.change}x` }));
  }
  // A value per species ("[PCl _5 ] = 1.80 M ; [Cl _2 ] = 0.195 M ; …"): one fill-in per species.
  const values = speciesValues(answer);
  if (values.length >= 2) {
    return values.map((entry) => ({ ...base, question: closed(base.question, `Enter the equilibrium value of ${entry.formula}.`), type: 'fillin', form: '', answer: entry.numeral.printed.replace(/[−–]/g, '-').replace(/\s*[×x]\s*10\s*\^\{(-?\d+)\}/, '\\times10^{$1}') }));
  }
  // One number after its label ("[NH _3 ] = 9.1 × 10^{−2} M", "P O 2 = 49
  // torr"): a fill-in keyed with the number, not the label's subscript.
  const labelled = /^(?:\[[^\][]+\]|P\s*_?\s*[A-Z][A-Za-z0-9 _]*?)\s*=\s*([−–-]?\d[\d.,]*(?:\s*[×x]\s*10\s*\^\{[−–-]?\d+\})?)\s*[A-Za-z]*$/.exec(answer);
  if (labelled) return [{ ...base, type: 'fillin', form: '', answer: labelled[1].replace(/[−–]/g, '-').replace(/\s*[×x]\s*10\s*\^\{(-?\d+)\}/, '\\times10^{$1}') }];
  const { shape } = shapeOf(answer, unit.stem);
  const offered = [...String(unit.stem).matchAll(/([<>≈])\s*(\d+(?:\.\d+)?)/g)].map((match) => `${match[1]} ${match[2]}`);
  const compared = /([<>≈])\s*(\d+(?:\.\d+)?)/.exec(answer);
  if (offered.length >= 2 && compared && offered.includes(`${compared[1]} ${compared[2]}`)) {
    const expressions = /\bwrite the expression\b/i.test(unit.stem) ? sourceMassActions(answer) : [];
    return [
      ...expressions.map((entry) => ({ ...base, question: closed(base.question, 'Write the expression for the equilibrium constant.'), type: 'textin', form: 'mass-action', answer: previewChem(entry.printed, 'mass-action') })),
      { ...base, type: 'multiplechoice', options: [...new Set(offered)], answer: `${compared[1]} ${compared[2]}` },
    ];
  }
  if (shape === 'mass-action') return sourceMassActions(answer).map((entry) => ({ ...base, type: 'textin', form: 'mass-action', answer: previewChem(entry.printed, 'mass-action') }));
  const constantValue = /^[KQ]\s*_?\s*\{?\s*[A-Za-z]{0,3}\d?\s*\}?\s*=\s*(?:[^=]+?\s*=\s*)?([−–-]?\d[\d.,]*(?:\s*[×x]\s*10\s*\^\{[−–-]?\d+\})?)\s*$/.exec(answer);
  if (constantValue) return [{ ...base, type: 'fillin', form: '', answer: constantValue[1].replace(/[−–]/g, '-').replace(/\s*[×x]\s*10\s*\^\{(-?\d+)\}/, '\\times10^{$1}') }];
  const named = /^(yes|no) — the source answers /.exec(answer);
  if (named) return [{ ...base, type: 'multiplechoice', options: ['yes', 'no'], answer: named[1] }];
  return null;
}

/** A printed number as a fill-in's key. */
const printedKey = (printed) => printed.replace(/[−–]/g, '-').replace(/\s*[×x]\s*10\s*\^\{([−–-]?\d+)\}/, (match, power) => `\\times10^{${power.replace(/[−–]/g, '-')}}`).trim();

/**
 * Chapter 15's answers in pieces of different kinds (the coverage gate's
 * `piecesLacking`), built as the page carries them, or null: a dissolution
 * equation and its K_sp expression (and a quantity after them); a reagent
 * after the ions it separates (and the concentration it is added to); a
 * judgment the stem asks yes or no and the answer states in its verb, or
 * opens with before its Q (with the Q, and a value per species); a
 * precipitate named first beside a number.
 */
function pieceItems(unit, answer, base) {
  const equations = answerEquations(answer);
  const expressions = sourceMassActions(answer);
  if (equations.length === 1 && expressions.length === 1) {
    const quantity = /\]\s*(?:\^\{\d+\})?\s+([−–-]?\d[\d.]*(?:\s*×\s*10\s*\^\{[−–-]?\d+\})?)/.exec(answer);
    return [
      { ...base, question: closed(base.question, 'Enter the equation.'), type: 'textin', answer: equations[0].printed, form: 'equation' },
      { ...base, question: closed(base.question, 'Enter the expression.'), type: 'textin', answer: expressions[0].printed, form: 'mass-action' },
      ...(quantity ? [{ ...base, question: closed(base.question, 'Enter the mass in grams.'), type: 'fillin', form: '', answer: printedKey(quantity[1]) }] : []),
    ];
  }
  const reagent = REAGENT_ADDED.exec(answer);
  if (reagent && chemCanon(reagent[1], 'formula')) {
    const until = /\buntil\b[^=]*=\s*([−–-]?\d[\d.]*)/.exec(answer);
    return [
      { ...base, question: closed(base.question, 'Enter the formula of the ion to add.'), type: 'textin', answer: reagent[1], form: 'formula' },
      ...(until ? [{ ...base, question: closed(base.question, 'Enter the concentration to reach, in mol/L.'), type: 'fillin', form: '', answer: until[1] }] : []),
    ];
  }
  const stem = unit.partText ? `${unit.lead ?? ''} ${unit.partText}` : unit.stem;
  const asksYesNo = ASKS_YES_NO.test(stem);
  const judged = asksYesNo ? judgedVerdict(stem, answer) : null;
  const quotient = /(?<![A-Za-z])\*?Q\*?\s*=\s*([−–-]?\d[\d.]*(?:\s*×\s*10\s*\^\{[−–-]?\d+\})?)/.exec(answer);
  const verb = JUDGED_VERBS.find((candidate) => new RegExp(`\\b${candidate}`, 'i').test(stem));
  const opening = /^\s*(yes|no)\b/i.exec(answer);
  if (asksYesNo && verb && (judged || (quotient && opening))) {
    const species = speciesValues(answer);
    // A hybridization asked beside the judgment (15.2's printed 84(c)): its plain text-in first.
    const label = /\bhybridi[sz]ation\b/i.test(stem) ? /\bsp\s*(?:\^\{(\d)\}|([²³]))?/.exec(answer) : null;
    return [
      ...(label ? [{ ...base, question: closed(base.question, 'Enter the hybridization. Type any superscript as an ordinary number.'), type: 'textin', form: '', answer: `sp${({ 2: '²', 3: '³' })[label[1]] ?? label[2] ?? ''}` }] : []),
      ...(quotient ? [{ ...base, question: closed(base.question, 'Enter the reaction quotient Q.'), type: 'fillin', form: '', answer: printedKey(quotient[1]) }] : []),
      { ...base, question: closed(base.question, `Yes or no: does it ${verb}?`), type: 'multiplechoice', options: ['yes', 'no'], answer: judged ? judged.verdict : opening[1].toLowerCase() },
      ...(species.length >= 2 ? species.map((entry) => ({ ...base, question: closed(base.question, `Enter the equilibrium value of ${entry.formula}.`), type: 'fillin', form: '', answer: printedKey(entry.numeral.printed) })) : []),
    ];
  }
  const first = /(\S+)\s+precipitates first\b/.exec(answer);
  const value = first ? /=\s*([−–-]?\d[\d.]*(?:\s*×\s*10\s*\^\{[−–-]?\d+\})?)/.exec(answer) : null;
  if (first && value) {
    return [
      { ...base, question: closed(base.question, 'Enter the concentration in mol/L.'), type: 'fillin', form: '', answer: printedKey(value[1]) },
      { ...base, question: closed(base.question, 'Enter the formula of the precipitate.'), type: 'textin', answer: first[1], form: 'formula' },
    ];
  }
  return null;
}

const UNIT_NAMES = { J: 'joules', kJ: 'kilojoules', cal: 'calories', kcal: 'kilocalories', Cal: 'Calories' };

/**
 * Chapter 4's answers that print several keys to one part, carried one item
 * per key with a closing sentence that says which (docs/subjects/chemistry.md
 * "Exercises"; the gate holds each item to its own key):
 *   several equations — "Enter the net ionic equation." by the answer's own
 *   label, or, unlabelled, "Enter the equation for the reaction of
 *   magnesium." by the one element only that equation holds;
 *   an element's symbol before each signed number ("H +1, P +5, O −2") —
 *   "Enter the oxidation state of P as a signed number, …";
 *   amounts in mol and in grams of a substance ("0.435 mol Na, 0.217 mol
 *   Cl₂, 15.4 g Cl₂") — the moles and the mass of the substance whose mass
 *   is printed: "Enter the number of moles of Cl₂.", "Enter the mass of
 *   Cl₂ in grams.".
 */
function severalItems(answer, unclosed) {
  // The part closes with its period before the added sentence ("Stems": every stem ends with its punctuation).
  const base = { ...unclosed, question: /[.?!:]$/.test(unclosed.question.trim()) ? unclosed.question.trim() : `${unclosed.question.trim()}.` };
  const equations = answerEquations(answer);
  if (equations.length >= 2) {
    const items = equations.map((entry) => {
      if (entry.label) return { closing: `Enter the ${entry.label.replace(/\s*equation$/, '').replace(/^(complete|net)$/, '$1 ionic')} equation.`, entry };
      const own = [...ELEMENT_BY_NAME].find(([, symbol]) => equations.filter((other) => new RegExp(`${symbol}(?![a-z])`).test(other.printed)).length === 1
        && new RegExp(`${symbol}(?![a-z])`).test(entry.printed));
      return own ? { closing: `Enter the equation for the reaction of ${own[0]}.`, entry } : null;
    });
    if (items.every(Boolean)) return items.map(({ closing, entry }) => ({ ...base, question: `${base.question} ${closing}`, type: 'textin', answer: entry.printed, form: 'equation' }));
  }
  // Oxidation states AND formal charges, each list after its heading
  // ("Oxidation states P +1, … O –2. Formal charges: P 0; S 0; Cl +2: O –1",
  // 8.2): one fill-in per entry, each closing with its own list's sentence.
  const headed = /\boxidation states?\b/i.exec(answer) && /\bformal charges?\b/i.exec(answer);
  if (headed) {
    const at = answer.search(/\bformal charges?\b/i);
    const lists = [[answer.slice(0, at), OXIDATION_STATE_CLOSING], [answer.slice(at), FORMAL_CHARGE_CLOSING]];
    return lists.flatMap(([text, closing]) => [...text.replace(/^\s*(?:oxidation states?|formal charges?)\s*:?/i, ' ')
      .matchAll(/(?:^|[\s,;:])([A-Z][a-z]?)\s*:?\s*([+−–-]?\s?\d+)(?=\s*(?:[,;:.]|$))/g)]
      .map((match) => ({ ...base, question: `${base.question} ${closing.replace('<Symbol>', match[1]).replace(/as \+\d+ or −\d+\.$/, 'as +3 or −3.')}`, type: 'fillin', answer: match[2].replace(/[−–]/g, '-').replace(/[+\s]/g, ''), form: 'whole-number' })));
  }
  const states = [...answer.matchAll(/(?:^|[\s,;])([A-Z][a-z]?)\s*,?\s+([+−–-]\s?\d+)(?=\s*(?:[,;.]|$))/g)];
  if (new Set(states.map((match) => match[1])).size >= 2) {
    return states.map((match) => ({ ...base, question: `${base.question} Enter the oxidation state of ${match[1]} as a signed number, the sign first, as +2 or −1.`, type: 'fillin', answer: match[2].replace(/[−–]/g, '-').replace(/[+\s]/g, ''), form: 'whole-number' }));
  }
  const amounts = answer.split(/[,;]/).map((piece) => /([−–-]?\d[\d.]*(?:\s*[×x]\s*10\s*\^\{[−–-]?\d+\})?)\s+(mol|kg|g)\s+(.+)$/.exec(piece.trim()))
    .filter(Boolean).map(([, number, unit, formula]) => ({ number: number.replace(/[−–]/g, '-').replace(/\s*[×x]\s*10\s*\^\{(-?\d+)\}/, '\\times10^{$1}'), unit, formula: formula.replace(/\s/g, '') }));
  const mass = amounts.filter((entry) => entry.unit !== 'mol').pop();
  const moles = mass && (amounts.filter((entry) => entry.unit === 'mol' && entry.formula === mass.formula).pop() || amounts.filter((entry) => entry.unit === 'mol').pop());
  if (mass && moles) {
    return [
      { ...base, question: `${base.question} Enter the number of moles of ${mass.formula}.`, type: 'fillin', answer: moles.number, form: '' },
      { ...base, question: `${base.question} Enter the mass of ${mass.formula} in ${mass.unit === 'kg' ? 'kilograms' : 'grams'}.`, type: 'fillin', answer: mass.number, form: '' },
    ];
  }
  return [];
}

/** A fill-in key as the page writes it: "8.0 × 10^{−8}" → "8.0\\times10^{-8}". */
const keyOf = (numeral) => numeral.printed.replace(/[−–]/g, '-').replace(/,(?=\d{3})/g, '').replace(/\s*[×x]\s*10\s*\^\{\s*(-?\d+)\s*\}/, '\\times10^{$1}');
const TIME_WORDS = { s: 'seconds', min: 'minutes', h: 'hours', d: 'days', day: 'days', year: 'years' };

/**
 * A rate law and what the answer prints after it (12.3), as the page
 * carries them: the law as a rate-law textin keyed in print; the rate
 * constant as a fill-in whose closing names the base units, never the unit
 * of k (Derek, November 26, 2026), the time unit read from the unit of k;
 * each order as a whole-number fill-in closing with whose.
 */
function rateLawItems(answer, base) {
  const [law] = sourceRateLaws(answer);
  if (!law || !/^rate\s*(?:_?\s*\{?\s*\d+\s*\}?)?\s*=/i.test(answer)) return [];
  const asked = /[.?!:]$/.test(base.question.trim()) ? base.question.trim() : `${base.question.trim()}.`;
  // A law per reaction the stem asks (12.6's termolecular reactions): one
  // text-in per law, in order, each stem the first question with its
  // reaction replaced by the law's own (`perReactionStems`).
  const laws = sourceRateLaws(answer);
  if (new Set(laws.map((entry) => entry.canon)).size >= 2) {
    const stems = perReactionStems(base.question);
    if (!stems || stems.length !== laws.length) return [];
    return laws.map((entry, at) => ({ ...base, question: stems[at], type: 'textin', form: 'rate-law', answer: `rate = ${previewChem(entry.printed, 'rate-law').replace(/^[^=]*=\s*/, '')}` }));
  }
  const items = [{ ...base, type: 'textin', form: 'rate-law', answer: `rate = ${previewChem(law.printed, 'rate-law').replace(/^[^=]*=\s*/, '')}` }];
  const [constant] = rateConstants(answer);
  if (constant) {
    const after = answer.slice(answer.indexOf(constant.printed) + constant.printed.length);
    const time = /\b(s|min|h|d|day|year)\b(?:\s*\^\{[−-]1\}|\s*$|[;.\s])/.exec(after.split(/[;(]/)[0]);
    items.push({ ...base, question: `${asked} Enter the value of the rate constant for concentrations in mol/L and time in ${TIME_WORDS[time?.[1]] ?? 'seconds'}.`, type: 'fillin', form: '', answer: keyOf(constant) });
  }
  for (const order of answerOrders(answer)) {
    items.push({ ...base, question: `${asked} ${order.species === null ? 'Enter the overall order of the reaction as a number.' : `Enter the order with respect to ${order.printed.replace(/\s*_\s*/g, '').replace(/\s+/g, '')}.`}`, type: 'fillin', form: 'whole-number', answer: String(order.value) });
  }
  return items;
}

/**
 * A stem of questions each about one reaction, the later ones only naming
 * theirs ("What is the rate law for the elementary termolecular reaction A +
 * 2 B ⟶ products? For 3 A ⟶ products?"): each question whole, the first's
 * words around its reaction carried to the others' — or null.
 */
const REACTION_ASKED = /((?:\d*\s*[A-Z][A-Za-z0-9₀-₉⁺⁻]*\s*\+\s*)*\d*\s*[A-Z][A-Za-z0-9₀-₉⁺⁻]*\s*⟶[^?]*)\?$/;
export function perReactionStems(stem) {
  const questions = String(stem).split(/(?<=\?)\s+/).map((question) => question.trim()).filter((question) => /\?$/.test(question));
  const first = questions.length >= 2 ? REACTION_ASKED.exec(questions[0]) : null;
  if (!first) return null;
  const stems = questions.map((question, at) => {
    if (at === 0) return question;
    const own = REACTION_ASKED.exec(question);
    return own ? `${questions[0].slice(0, first.index)}${own[1]}?` : null;
  });
  return stems.every(Boolean) ? stems : null;
}

/**
 * Two questions answered yes or no one by one (12.6, verify-source-keys
 * `questionReplies`): a yes/no multiple choice per question, the stem whole
 * and then the question it asks. And a step the answer names by a Roman
 * numeral under a stem that numbers its steps ("Step II is the
 * rate-determining step."): one multiple choice over the stem's steps.
 */
function choiceItems(unit, answer, base) {
  const replies = questionReplies(answer, unit.partText ?? unit.stem);
  if (replies) {
    return replies.questions.map((question, at) => ({ ...base, question: `${base.question.trim()} ${question}`, type: 'multiplechoice', options: ['yes', 'no'], answer: replies.replies[at] }));
  }
  const step = /^[Ss]tep\s+(VIII|VII|VI|IV|IX|V|III|II|I|X)\b/.exec(answer);
  const numbered = [...String(unit.stem).matchAll(/\bStep\s+(\d+)\s*:/g)].map((match) => match[1]);
  const value = step ? ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'].indexOf(step[1]) + 1 : 0;
  if (value && numbered.includes(String(value))) {
    const what = /^[Ss]tep\s+\S+\s+is\s+(the\s+[^.]+)\./.exec(answer)?.[1] ?? 'the one the answer names';
    return [{ ...base, question: closed(base.question, `Which step is ${what}?`), type: 'multiplechoice', options: numbered.map((number) => `Step ${number}`), answer: `Step ${value}` }];
  }
  return [];
}

/**
 * Several quantities each NAMED in the answer (12.1: an interval, a heading
 * word, a formula after the number; 12.4: a table's rows), one fill-in each,
 * its closing naming the one it keys as the gates read it (`askedQuantity`).
 */
function quantityItems(answer, base) {
  const entries = labelledQuantities(answer);
  if (!entries.length) return [];
  const asked = /[.?!:]$/.test(base.question.trim()) ? base.question.trim() : `${base.question.trim()}.`;
  const closing = (entry) => {
    if (entry.row !== undefined) return `Enter the value for the row with ${entry.row} in its first column.`;
    if (entry.interval) return `Enter the value between ${entry.interval.from} ${entry.interval.unit} and ${entry.interval.to} ${entry.interval.unit}.`;
    if (entry.formula) return `Enter the value for ${entry.formula.replace(/\^.*$/, '')}.`;
    return `Enter the ${entry.name ?? entry.words.join(' ')}.`;
  };
  return entries.map((entry) => ({ ...base, question: `${asked} ${closing(entry)}`, type: 'fillin', form: '', answer: keyOf(entry.numeral) }));
}

function itemFor(unit, answer, base) {
  const { shape, key: thermochemical, quantities, rows } = shapeOf(answer, unit.stem);
  // A "complete the equation by adding the missing species" part (21.2): a
  // nuclide formula item keyed with the one species the stem's equation
  // leaves out, closing as the `nuclide` row says.
  if (shape === 'formula' && rows?.includes('nuclear')) {
    const missing = missingSpecies(answer, unit.stem).filter((list) => list.length === 1).map(([one]) => one);
    return missing.length === 1 ? { ...base, question: closed(base.question, `Enter the missing species. ${NUCLIDE_BOTH}`), type: 'textin', answer: previewChem(missing[0], 'formula'), form: 'formula' } : null;
  }
  // A nuclear equation (chapter 21): a `nuclear` text-in per equation the
  // form reads, keyed in print; a series closes each with its step.
  if (shape === 'nuclear') {
    const equations = nuclearEquations(answer);
    return equations.map((entry, at) => (entry.canon ? {
      ...base,
      question: closed(base.question, equations.length > 1 ? `Enter the equation for the ${STEPS[at]} step.` : 'Enter the equation.'),
      type: 'textin', answer: previewChem(entry.printed, 'nuclear'), form: 'nuclear',
    } : null)).filter(Boolean);
  }
  // Several quantities to one part: each item's closing sentence is the
  // author's to write ("Enter the mole fraction of CH₃OH."), so none is built.
  if (shape === 'number' && quantities >= 2) return null;
  // A thermochemical answer under a stem that asks a number: the ΔH alone (5.3).
  if (shape === 'number' && thermochemical) return { ...base, type: 'fillin', answer: thermochemical, form: '' };
  if (shape === 'number') {
    // A label's own digit is no key: "K a2 = 1.5 × 10^{−11}" (14.5) keys the
    // value after "=", and "pH = 2.41" the same.
    const valued = /^[^=]*?[A-Za-z][^=]*=\s*([−–-]?\d[^=]*)$/.exec(answer);
    const numeral = /[−–-]?\d[\d,]*(?:\.\d+)?(?:\s*[×x]\s*10\s*\^\{[−–-]?\d+\})?/.exec(valued ? valued[1] : answer);
    if (!numeral) return null;
    const key = numeral[0].replace(/[−–]/g, '-').replace(/,(?=\d{3})/g, '').replace(/\s*[×x]\s*10\s*\^\{(-?\d+)\}/, '\\times10^{$1}');
    return { ...base, type: 'fillin', answer: key, form: '' };
  }
  if (shape === 'formula' && !/[,;]|\s(?:and|or)\s/.test(answer)) return { ...base, type: 'textin', answer, form: 'formula' };
  // A condition over the arrow (Δ, words, the solvent water: 19.1's printed
  // 21(b), "→ H 2 O Fe ( OH ) 3 ( s )") is no species of the key, as the
  // page writes it (`withoutArrowCondition`).
  // (…and without the colon before its drawing, 20.3's "… + H 2 O:".)
  if (shape === 'equation') return { ...base, type: 'textin', answer: withoutArrowCondition(answer).replace(/\s*:$/, ''), form: 'equation' };
  // A condensed structural formula (20.2, 20.3): a `condensed` text-in keyed
  // with the source's formula in print. Several to one part are each the
  // author's to close ("… the isomer with two alcohol groups."): the first
  // is built, the gate holding a swapped pair by its closing.
  if (shape === 'condensed') {
    const printed = condensedPieces(answer)[0];
    return printed ? { ...base, question: closed(base.question, 'Enter the condensed formula.'), type: 'textin', answer: previewChem(printed, 'condensed') || printed, form: 'condensed' } : null;
  }
  // A cell schematic (17.2): a `cell` text-in keyed with the source's
  // schematic in print, its stem closing with how the lines are typed.
  if (shape === 'cell-schematic') return { ...base, question: closed(base.question, CELL_CLOSING_LONG), type: 'textin', answer: previewChem(answer, 'cell') || answer, form: 'cell' };
  return null;
}

/** Every finding for one module: `{ unit, kind, detail }`. */
export function probeModule(xml) {
  const units = keyedUnits(xml, { linked: linkedModule });
  const abbreviations = printedAbbreviations(xml);
  const keyed = units.filter((unit) => unit.keyed);
  const findings = [];
  for (const unit of keyed) {
    if (unit.label && unit.answered === false) continue; // reported by chemistry-shapes; ruled on, not probed
    const probe = unit.choices ? itemsFor(unit, units)[0] : { type: 'selfcheck', question: askOf(unit, units), figure: figureOf(unit), model: unit.answer };
    const seen = judgeKeyedUnit(probe, units);
    if (!seen) { findings.push({ unit: unit.id, kind: 'not seen', detail: 'the keys gate reads the unit\'s own stem as no exercise' }); continue; }
    // A Check Your Learning that leans on an earlier one is probed with that
    // one's stem restated first (`askOf`); where that reads as the earlier
    // unit, the page names the example and restates one datum in a
    // parenthesis instead (12.4's half-life on tungsten): the unit's own
    // stem is what binds then, and the reading is the probe's, not the gate's.
    const ownStem = seen.exercise.id !== unit.id && unit.leansOn && seen.exercise.id === unit.leansOn
      && judgeKeyedUnit({ ...probe, question: unit.stem }, units)?.exercise.id === unit.id;
    if (seen.exercise.id !== unit.id && !ownStem) {
      // Two units with one stem and one answer are one question asked twice: either reading is right.
      const other = units.find((candidate) => candidate.id === seen.exercise.id);
      if (!other || other.answer !== unit.answer) findings.push({ unit: unit.id, kind: 'read as another', detail: `the keys gate reads the unit's own stem as ${seen.exercise.id}${other && !other.keyed ? ' (UNKEYED: the item would be refused)' : ''} — the two stems are one text; the page's item must differ by its restated data or its figure` });
      continue;
    }
    const items = itemsFor(ownStem ? { ...unit, leansOn: undefined } : unit, units, { abbreviations });
    for (const item of items) {
      const verdict = judgeKeyedUnit(item, units, { abbreviations });
      // A self-check beside a choice (a quotient that is no number) carries the source's answer as its model.
      if (!verdict || !['confirmed', 'figures-differ', 'symbolic', ...(item.type === 'selfcheck' ? ['verbatim', 'reworded'] : [])].includes(verdict.status)) {
        findings.push({ unit: unit.id, kind: 'key not confirmed', detail: `${item.type}${item.form ? ` (${item.form})` : ''} keyed with the source's own ${JSON.stringify(String(item.answer ?? item.model).slice(0, 60))}: ${verdict ? verdict.status : 'no unit'} — a source defect, or an answer that is not the shape chemistry-shapes read` });
      }
      // Several keys to one part, one item each: every item must refuse its
      // siblings' keys, or the closing sentence that says which is not read.
      for (const other of items) {
        if (other === item || other.type !== item.type || (other.form || '') !== (item.form || '') || other.answer === item.answer) continue;
        const swapped = judgeKeyedUnit({ ...item, answer: other.answer }, units, { abbreviations });
        if (swapped?.status === 'confirmed') findings.push({ unit: unit.id, kind: 'swap confirmed', detail: `the item that closes ${JSON.stringify(item.question.split(/(?<=[.?!])\s+/).pop())} is confirmed keyed with its sibling's ${JSON.stringify(other.answer.slice(0, 40))}` });
      }
    }
  }
  // One page carrying every keyed unit: a mediafigure above an image-only part, then its item.
  const page = keyed.filter((unit) => !(unit.label && unit.answered === false)).map((unit) => {
    const figure = figureOf(unit);
    if (unit.choices) {
      return itemsFor(unit, units).map((item) => `{{< multiplechoice question="${quoted(item.question)}" answer="${quoted(item.answer)}" hint="h" >}}\n${item.options.join('\n')}\n{{< /multiplechoice >}}\n`).join('\n');
    }
    if (twoUnitAnswer(unit.answer, unit.stem).length || labelledQuantities(unit.answer).length) {
      return itemsFor(unit, units).map((item) => `{{< fillin question="${quoted(item.question)}" answer="${item.answer}" hint="h" >}}\n`).join('\n');
    }
    // A law per reaction, or a yes or no per question — or a response per
    // stress or per species, a change per blank of an ICE row, a value per
    // species (13.3, 13.4): the coverage gate requires each item, so the
    // page carries them all.
    const perClause = (!unit.choices && pieceItems(unit, unit.answer.replace(/\s+/g, ' ').trim().replace(/[.;]$/, ''), { question: '', figure: '' }))
      || (unit.partText && (stressClauses(unit.answer).length || speciesClauses(unit.answer).length || listedSpeciesClauses(unit.partText, unit.answer).length))
      || iceRow(unit.partText ?? unit.stem, unit.answer) || speciesValues(unit.answer).length >= 2;
    // A drawing the answer is or holds: a self-check that shows it, after the unit's other items (the coverage gate's `piecesLacking`).
    const drawn = (unit.answerMedia ?? []).map((media) => `${figure ? `{{< mediafigure src="chemistry/${figure}" kind="diagram" alt="A structure." >}}\n{{< /mediafigure >}}\n\n` : ''}{{< selfcheck question="${quoted(askOf(unit, units))}" hint="h" >}}\n{{< mediafigure src="chemistry/${media}" kind="diagram" alt="A structure." >}}\n{{< /mediafigure >}}\n{{< /selfcheck >}}\n`).join('\n');
    if (new Set(sourceRateLaws(unit.answer).map((law) => law.canon)).size >= 2 || questionReplies(unit.answer, unit.partText ?? unit.stem) || quotientAndDirection(unit.answer) || perClause || drawn) {
      return [drawn, ...(drawn && !perClause && !(unit.answer || '').trim() ? [] : itemsFor(unit, units).map((item) => (item.type === 'textin'
        ? `{{< textin question="${quoted(item.question)}" answer="${quoted(item.answer)}" answerForm="${item.form}" hint="h" >}}\n`
        : item.type === 'fillin' ? `{{< fillin question="${quoted(item.question)}" answer="${item.answer}" hint="h" >}}\n`
          : item.type === 'selfcheck' ? `{{< selfcheck question="${quoted(item.question)}" hint="h" >}}\nModel answer.\n{{< /selfcheck >}}\n`
            : `{{< multiplechoice question="${quoted(item.question)}" answer="${item.answer}" hint="h" >}}\n${item.options.join('\n')}\n{{< /multiplechoice >}}\n`)))].filter(Boolean).join('\n');
    }
    return `${figure ? `{{< mediafigure src="chemistry/${figure}" kind="diagram" alt="A structure." >}}\n{{< /mediafigure >}}\n\n` : ''}`
      + `{{< selfcheck question="${quoted(askOf(unit, units))}" hint="h" >}}\nModel answer.\n{{< /selfcheck >}}\n`;
  }).join('\n');
  const skipped = new Set(keyed.filter((unit) => unit.label && unit.answered === false).map((unit) => unit.id));
  for (const verdict of coverage(page, sourceExercises(xml), { keyedOnly: true })) {
    if (skipped.has(verdict.id)) continue;
    const isKeyed = keyed.some((unit) => unit.id === verdict.id || unit.group === verdict.id || unit.id === verdict.group);
    if (isKeyed && !['rendered', 'folded'].includes(verdict.status)) findings.push({ unit: verdict.id, kind: 'not covered', detail: `the coverage gate calls its own item ${verdict.status}` });
    if (!isKeyed && verdict.status !== 'omitted') findings.push({ unit: verdict.id, kind: 'unkeyed read as rendered', detail: `the coverage gate reads a keyed sibling's item as this unkeyed exercise (${verdict.status})` });
  }
  return { findings, keyed: keyed.length };
}

function main(argv) {
  const all = chapters();
  const which = argv[0] === 'all' ? all.map((_, index) => index + 1) : [Number(argv[0])];
  if (!which.every((chapter) => Number.isInteger(chapter) && all[chapter - 1])) {
    console.error('usage: node tools/source/chemistry-gate-probe.mjs <chapter 1–21 | all>');
    process.exit(2);
  }
  let total = 0;
  for (const chapter of which) {
    const lines = [];
    let keyed = 0;
    all[chapter - 1].modules.forEach((moduleId, index) => {
      const file = path.join(bundle, 'modules', moduleId, 'index.cnxml');
      if (index === 0 || !existsSync(file)) return;
      const result = probeModule(readFileSync(file, 'utf8'));
      keyed += result.keyed;
      for (const finding of result.findings) lines.push(`  ${chapter}.${index} ${moduleId} ${finding.unit}: ${finding.kind} — ${finding.detail}`);
    });
    total += lines.length;
    console.log(`Chapter ${chapter}, ${all[chapter - 1].title}: ${keyed} keyed units probed, ${lines.length} finding(s)`);
    if (argv[0] !== 'all' || argv.includes('--list')) console.log(lines.join('\n'));
  }
  if (which.length > 1) console.log(`\n${total} finding(s) across the book.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
