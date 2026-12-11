// A chapter's keyed answers by SHAPE, for the run facts of a Chemistry 2e
// chapter (docs/briefs/chemistry/run.md §1): which component each keyed
// unit's answer calls for under docs/subjects/chemistry.md "Exercises", how
// many of each a section has, and which keyed formulas and equations the
// grader cannot read or does not find balanced — a suspected source defect
// the parent rules on BEFORE the authors start, instead of a lint error an
// author meets in the middle of a page.
//
// Usage:
//   node tools/source/chemistry-shapes.mjs <chapter>            the table and the flags
//   node tools/source/chemistry-shapes.mjs <chapter> --list     every keyed unit, one line each
//   node tools/source/chemistry-shapes.mjs <chapter> --figures  and every numeric key's figures and sign
//   node tools/source/chemistry-shapes.mjs <chapter> --rows <N.M>  one section's rows of the playbook, whole
//
// After the table comes each section's READING LIST: the form sections of
// the playbook's "Graded items" and the rows of its "Shape rows" the
// section's author opens, decided by the shapes the section keys, with the
// words they come to. An author reads the rest of the playbook whole and
// these on demand, so a chapter with no electron configuration reads neither
// that form nor its rows (docs/briefs/consolidate.md; data/corpus-words.json
// counts them against the document, not against the author). `--rows` prints
// a section's rows as the playbook has them, each under its shape and with
// every row it cites: what the author of that section reads.
//
// After the flags come NOTES: the units whose STRUCTURE the page must shape
// for the source gates — a part that is only an image, an answer that is
// only an image, a part the solution leaves unkeyed, a lettered answer under
// a stem whose parts are in another exercise.
//
// The shape is read off the answer's text and is a first reading: the table
// in the playbook, and the parent, decide. "words" is the one shape this
// cannot split — a name is a `textin`, a member of a set the stem names is a
// `multiplechoice`.
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { iceRow, keyedUnits, labelledQuantities, listMembers, printedNumerals, quotientAndDirection, sequentialParts, speciesClauses } from '../lib/keyed-units.mjs';
import { heatAsk, isNegativeKey } from '../lib/heat-ask.mjs';
import { chemCanon, chemKeyProblem } from '../../assets/js/lib/text/check-chem.mjs';
import { readCondensed } from '../../assets/js/lib/text/check-condensed.mjs';
import { missingSpecies, nuclearEquations, nuclearKeyProblem } from '../../assets/js/lib/text/check-nuclear.mjs';

/** A nuclide's two prescripts as the source's MathML reads ("^{27}_{13} Al"), and a stem that asks for the species an equation leaves out. */
const NUCLEAR_PRESCRIPT = /\^\{\d+\}\s*_\{\s*[−–+-]?\s*\d+\s*\}/;
const MISSING_SPECIES = /\bmissing (?:species|particle|nuclide)\b|\bthe missing\b/i;
import { isOrganicName } from '../../assets/js/lib/text/organic-names.mjs';
import { REAGENT_ADDED, answerEquations, answerOrders, letteredSets, numberWords, numbersOnly, questionReplies, rateConstants, sourceMassActions, sourceRateLaws, speciesValues } from '../verify/verify-source-keys.mjs';
import { countWords, sectionNamed, sections } from '../build/corpus-words.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const PLAYBOOK = 'docs/subjects/chemistry.md';
const bundle = path.join(root, 'sources/openstax/osbooks-chemistry-bundle');

/** The chapters of the collection, each a title and its module ids (the first is the introduction). */
export function chapters() {
  const collection = readFileSync(path.join(bundle, 'collections/chemistry-2e.collection.xml'), 'utf8');
  return collection.split('<col:subcollection>').slice(1).map((sub) => {
    const body = sub.split('</col:subcollection>')[0];
    return {
      title: (body.match(/<md:title>([^<]*)<\/md:title>/) || [])[1] || '',
      modules: [...body.matchAll(/<col:module document="(m\d+)"/g)].map((m) => m[1]),
    };
  });
}

const ARROW = /⟶|→|⇌/;
// "[For the reaction] <equation> ΔH[°] = <number> kJ": the equation, the number.
const THERMOCHEMICAL = /^(?:for the reaction\s+)?(.+?(?:⟶|→|⇌).+?)\s+Δ\s*H\s*°?\s*=\s*([−–-]?\d[\d,]*(?:\.\d+)?)\s*k?J(?:\/mol)?$/i;
const ASKS_EQUATION = /\bequations?\b|\bwrite\b/i;
const NUMBER = /^[−–-]?\d[\d,.]*(?:\s*[×x]\s*10\s*\^?\s*\{?[−–-]?\d+\}?)?/;

/**
 * `{ shape, rows, component, flag? }` for one keyed answer segment: `rows`
 * names the rows of the playbook's "Shape rows" the shape alone points to
 * (`rowsFor` adds what the stem and the unit show).
 * Shapes: number, formula, equation, equation+, configuration, ordering,
 * quantum-numbers, rate-law, mass-action, subshell, words, sentence, drawing,
 * cell-schematic.
 */
/** A bracketed species squashed for comparison: "[ HCO 3 − ]" and "[ HCO 3^{−} ]" both "HCO3−". */
export const squashSpecies = (text) => String(text).replace(/^\s*\[|\]\s*$/g, '').replace(/[\s_^{}]/g, '').replace(/[–-]/g, '−');
/** The members of the stem's list that are concentrations, `[…]`, squashed; [] when any member is not. */
export function listConcentrations(stem) {
  const members = listMembers(stem);
  return members.length && members.every((member) => /^\[[^[\]]+\]$/.test(member.trim())) ? members.map(squashSpecies) : [];
}

export function shapeOf(answer, stem = '') {
  const text = String(answer ?? '').replace(/\s+/g, ' ').trim().replace(/[.;]$/, '');
  if (!text) return { shape: 'drawing', rows: ['drawing'], component: 'selfcheck with the figure as the model answer' };
  // A cell schematic ("Mg ( s ) │ Mg^{2+} ( a q ) ║ Ni^{2+} ( a q ) │ Ni (
  // s )", 17.2): a `cell` text-in (check-cell.mjs, December 3, 2026), and no
  // defect of the source.
  if (/║/.test(text) && /│|\|/.test(text)) return { shape: 'cell-schematic', rows: [], component: 'textin answerForm="cell", keyed with the source\'s schematic in print, the stem closing with how the lines are typed (playbook, Cell schematics)' };
  // Chapter 6's shapes (docs/subjects/chemistry.md "Exercises").
  //   An electron configuration, alone or after a colon in each element's
  //   sentence ("Co has 27 protons, …: 1s²…3d⁷. I has …: …").
  if (!/^for example\b/i.test(text)) {
    if (chemCanon(text, 'configuration')) {
      // The source prints it spaced, so only a subshell's existence and capacity are read.
      const found = chemKeyProblem(text, 'configuration');
      const problem = found && !/not written in print/.test(found) ? found : null;
      return { shape: 'configuration', rows: ['configuration'], component: 'textin answerForm="configuration"', ...(problem ? { flag: problem } : {}) };
    }
    // …or one per atom and ion, labelled or not ("…3p¹; Al³⁺: 1s²2s²2p⁶";
    // "K⁺: [Ar], Mg²⁺: [Ne]", 7.1 — an ion's bare noble-gas core is one).
    const configurations = text.split(/[:;,]\s*|\.\s+(?=[A-Z])/).map((piece) => piece.trim()).filter((piece) => chemCanon(piece, 'configuration'));
    if (configurations.length) {
      const counts = /\d+\s+(?:protons|neutrons|electrons)\b/.test(text);
      const core = configurations.some((piece) => /^\[(?:He|Ne|Ar|Kr|Xe|Rn)\]$/.test(piece));
      return { shape: 'configuration', rows: ['configuration', 'atom-and-ion-configurations', ...(core ? ['core-configuration'] : []), ...(counts ? ['particle-counts'] : [])], component: `one textin answerForm="configuration" per configuration (${configurations.length})${counts ? ', and one whole-number fillin per count' : ''}, each closing with the atom or ion it asks` };
    }
  }
  // Chapter 13's shapes.
  //   A reaction quotient and the direction the system proceeds ("Q _c 25
  //   proceeds left", "Q _c = 0, forward."): the quotient a fill-in (a
  //   self-check where it is no number, "Q _c undefined"), then the
  //   direction a multiple choice; the coverage gate requires both.
  const directed = quotientAndDirection(text);
  if (directed) {
    const numeric = NUMBER.test(directed.value) && !directed.value.replace(NUMBER, '').trim();
    const pair = /^(?:forward|reverse)$/.test(directed.direction) ? 'forward, reverse' : 'left, right';
    return {
      shape: numeric ? 'number' : 'words',
      rows: numeric ? ['number', 'direction', ...(/^0$/.test(directed.value) ? ['count'] : [])] : ['direction', 'explanation'],
      component: `${numeric ? `${/^0$/.test(directed.value) ? 'whole-number ' : ''}fillin for the quotient (${directed.value}), then` : 'multiplechoice for the direction FIRST, then a selfcheck for the quotient ("undefined"):'} a multiplechoice for the direction (${pair}), keyed ${directed.direction}`,
      ...(numeric ? { key: undefined } : { noNumber: true }),
    };
  }
  //   A constant's value ("K _P = 1.6 × 10^{−4}", "K _c = 4.3") — a fill-in;
  //   and an expression chained to its value ("K P = P H 2 O = 0.042", 13.2's
  //   [22]), whose value is what is asked.
  //   A numbered constant ("K a2 = 1.5 × 10^{−11}", 14.5) is one too.
  const constantValue = /^[KQ]\s*_?\s*\{?\s*[A-Za-z]{0,3}\d?\s*\}?\s*=\s*(?:([^=]+?)\s*=\s*)?([−–-]?\d[\d.,]*(?:\s*[×x]\s*10\s*\^\{[−–-]?\d+\})?)\s*$/.exec(text);
  if (constantValue) {
    return { shape: 'number', rows: constantValue[1] ? ['number', 'mass-action'] : ['number'], component: `fillin (the constant's value${constantValue[1] ? '; the expression before it is printed, and only the value asked' : ''})` };
  }
  //   A pH, a pOH, or a percent ionization labelled by its name ("pH =
  //   2.41", "pH 11.16", "percent ionization = 1.3%", 14.3): one number, a
  //   fill-in — never a word of a closed set. The label is the quantity the
  //   stem asks; the closing names it ("Enter the pH.").
  const labelledLog = /^(p(?:H|OH)|percent ionization)\s*=?\s*([−–-]?\d[\d.,]*)\s*%?$/i.exec(text);
  if (labelledLog) {
    return { shape: 'number', rows: ['number'], component: `fillin keyed ${labelledLog[2]} (the ${labelledLog[1]} the label names${/^p(?:H|OH)$/i.test(labelledLog[1]) ? ', under decimal-places' : ''})` };
  }
  //   A value per species, each after its concentration or pressure ("[PCl
  //   _5 ] = 1.80 M ; [Cl _2 ] = 0.195 M ; …"; "P N 2 O 3 = 1.90 atm and P
  //   NO = P NO 2 = 1.90 atm", 13.4): one fill-in per species.
  const perSpecies = speciesValues(text);
  if (perSpecies.length >= 2) {
    return { shape: 'number', rows: ['number', 'several-quantities'], quantities: perSpecies.length, component: `one fillin per species (${perSpecies.length}), each closing with the species it asks ("Enter the equilibrium concentration of … in mol/L."); species that share one printed number are each keyed with it` };
  }
  //   One number after its label ("[NH _3 ] = 9.1 × 10^{−2} M", "P _BrCl =
  //   4.9 × 10^{−2} atm", "P O 2 = 49 torr"): the label is the quantity the
  //   stem asks, no word of the key.
  if (/^(?:\[[^\][]+\]|P\s*_?\s*[A-Z][A-Za-z0-9 _]*?)\s*=\s*[−–-]?\d[\d.,]*(?:\s*[×x]\s*10\s*\^\{[−–-]?\d+\})?\s*[A-Za-z]*$/.test(text)) {
    return { shape: 'number', rows: ['number'], component: 'fillin (the label before the number names the quantity the stem asks; the closing names the unit)' };
  }
  //   A row of changes in an ICE table, an expression in x ("−2 x , +2 x"
  //   under "… change ___ ___ + x", 13.4's [11]): one plain fill-in per blank.
  const row = iceRow(stem, text);
  if (row) {
    const blanks = row.filter((column) => !column.given).length;
    return { shape: 'words', rows: ['change-in-x'], component: `one plain fillin per blank (${blanks}), keyed with its change in x as the math books key an expression (-2x, \\frac{4}{3}x), each closing "Enter the change for X in terms of $x$."` };
  }
  //   One of the comparisons the stem offers ("Is K _c > 1, < 1, or ≈ 1?" →
  //   "K _c > 1"; "… K _c ≈ 0.01, K _c ≈ 1, or K _c ≈ 10"), alone, or after
  //   the expression the stem asks and before the reason (13.2's [4]): a
  //   multiple choice over the stem's comparisons. Its "1" is no number key.
  const offered = [...String(stem).matchAll(/([<>≈])\s*(\d+(?:\.\d+)?)/g)].map((match) => `${match[1]} ${match[2]}`);
  const compared = /([<>≈])\s*(\d+(?:\.\d+)?)/.exec(text);
  if (offered.length >= 2 && compared && offered.includes(`${compared[1]} ${compared[2]}`)) {
    const writes = /\bwrite the expression\b/i.test(stem) && sourceMassActions(text).length > 0;
    const reason = text.replace(/^.*?[<>≈]\s*\d+(?:\.\d+)?/, '').trim().length > 0 || /^since\b/i.test(text);
    return {
      shape: 'words',
      rows: ['closed-set', ...(writes ? ['mass-action'] : []), ...(reason ? ['choice-with-reason'] : [])],
      component: `${writes ? 'textin answerForm="mass-action" for the expression, then ' : ''}multiplechoice over the stem's comparisons (${[...new Set(offered)].join(', ')}), keyed ${compared[1]} ${compared[2]}${reason ? ', then a selfcheck for the reason' : ''}`,
      noNumber: true,
    };
  }
  //   One part of another exercise named yes or no by an answer that names
  //   the parts ("This situation occurs in (a) and (b).", keyed-units
  //   `namedParts`).
  if (/^(?:yes|no) — the source answers /.test(text)) return { shape: 'words', rows: ['names-parts'], component: 'multiplechoice (yes or no) for the part, the lead-in turned into a question about it' };
  //   A mass-action expression with its left side, alone ("[ F ] = ( ( k 1
  //   [ F 2 ] )/( k −1 ) )^{1/2}", 12.6): a textin. One inside a longer
  //   answer is that answer's shape, with the row added (rowsFor).
  const expressions = sourceMassActions(text);
  if (expressions.length && expressions.reduce((sum, entry) => sum + entry.printed.length, 0) >= 0.6 * text.length) {
    return { shape: 'mass-action', rows: ['mass-action'], component: `${expressions.length > 1 ? `one textin answerForm="mass-action" per expression (${expressions.length})` : 'textin answerForm="mass-action"'}, its stem naming the quantities the expression is written in` };
  }
  //   A rate law, alone or followed by its rate constant and its order(s)
  //   ("rate = k [NOCl]^{2} ; k = 8.0 × 10^{−8} L/mol/h; second order",
  //   12.3): the law a textin, then one item for each further piece.
  const law = /^rate\s*(?:_?\s*\{?\s*\d+\s*\}?)?\s*=\s*\*?k\b/i.test(text) ? sourceRateLaws(text)[0] : null;
  //   …or a law per reaction the stem asks ("Rate = k [ A ][ B ]^{2} ; Rate
  //   = k [ A ]^{3}", 12.6): one text-in per law, its stem the reaction alone.
  const laws = law ? new Set(sourceRateLaws(text).map((entry) => entry.canon)).size : 0;
  if (laws >= 2) {
    return { shape: 'rate-law', rows: ['rate-law'], component: `one textin answerForm="rate-law" per law (${laws}), each stem asking its one reaction alone` };
  }
  if (law) {
    const further = [
      ...(rateConstants(text).length ? ['a fillin for k, its closing naming the base units ("Enter the value of the rate constant for concentrations in mol/L and time in hours.")'] : []),
      ...answerOrders(text).map((entry) => `a whole-number fillin for the ${entry.species === null ? 'overall order' : `order in ${entry.printed}`}`),
    ];
    return { shape: 'rate-law', rows: ['rate-law', ...(further.length ? ['count', 'number'] : [])], component: `textin answerForm="rate-law"${further.length ? `, then ${further.join(', then ')}` : ''}` };
  }
  //   A table as the answer: one quantity per row, named by the row's first
  //   column ("[A]₀ (M) k × 10³ (s⁻¹) 4.88 2.45 3.52 2.51 …", 12.4).
  const tableRows = labelledQuantities(text).filter((entry) => entry.row !== undefined);
  //   …or a value per listed point after a colon ("0.00 mL: 2.37; 15.0 mL:
  //   3.92; …", 14.7): one fillin per point, its closing naming the point.
  if (tableRows.length && tableRows[0].rowUnit !== undefined) {
    return { shape: 'number', rows: ['number', 'several-quantities', 'quantities-in-one-sentence'], quantities: tableRows.length, component: `one fillin per listed point (${tableRows.length}), each closing with its point ("Enter the pH at ${tableRows[1].rowPrinted}${tableRows[1].rowUnit ? ` ${tableRows[1].rowUnit}` : ''} …"), held to the value the answer pairs with it` };
  }
  if (tableRows.length) {
    return { shape: 'number', rows: ['number', 'several-quantities'], quantities: tableRows.length, component: `one fillin per row of the answer's table (${tableRows.length}), each closing with its row's first value ("… with an initial concentration of ${tableRows[0].row} mol/L")` };
  }
  //   An ordering: "Rb < Li < N < F".
  if (/</.test(text) && chemCanon(text, 'ordering')) return { shape: 'ordering', rows: ['ordering'], component: 'textin answerForm="ordering"' };
  //   A set of quantum numbers, alone or one per label ("x. 4 0 0 ½, y. 2 1
  //   0 ½, z. 3 2 0 ½", 6.3 — the MathML ½ reads "( 1 )/( 2 )"): a graded
  //   set per orbital. The sets of SEVERAL electrons at once, a table with
  //   its header ("n l m _l s 4 0 0 + ½ 4 0 0 − ½ …", 6.3's selenium), is a
  //   self-check in the sample-answer form.
  if (chemCanon(text, 'quantum-numbers')) return { shape: 'quantum-numbers', rows: ['quantum-numbers'], component: 'textin answerForm="quantum-numbers"' };
  const sets = letteredSets(text);
  if (sets.length >= 2) {
    return { shape: 'quantum-numbers', rows: ['quantum-numbers'], component: `one textin answerForm="quantum-numbers" per label (${sets.map((entry) => `(${entry.label})`).join(', ')}), each closing with the label it asks` };
  }
  if (/^n\s+l\s+m\s*_?\s*l\s+(?:m\s*_?\s*)?s\b/.test(text)) {
    return { shape: 'quantum-numbers', rows: ['quantum-numbers'], component: 'selfcheck in the sample-answer form: the sets of several electrons, one answer of many' };
  }
  //   A subshell: "2 p", "4 d".
  if (/^[1-7]\s?[spdf]$/.test(text)) return { shape: 'subshell', rows: ['subshell'], component: `textin keyed ${text.replace(/\s/g, '')}` };
  //   One count per label: "x. 2, y. 2, z. 2".
  const labelled = text.split(/,\s*/);
  if (labelled.length >= 2 && labelled.every((piece) => /^[a-z]\.\s+[−–-]?\d+$/.test(piece))) {
    return { shape: 'number', rows: ['count-per-label'], component: `one whole-number fillin per label (${labelled.map((piece) => `(${piece[0]})`).join(', ')}), each closing with the label it asks` };
  }
  //   A count said in words or beside labels that are no numbers: "n = 4",
  //   "The five degenerate 3d orbitals", "15 (5A)".
  const counted = numbersOnly(text).replace(/^[a-z]\s*=\s*/i, '');
  const spelled = numberWords(counted);
  if ((counted.trim() !== text && /^\d+$/.test(counted.trim())) || (spelled.length === 1 && !/\d/.test(counted) && counted.split(' ').length <= 6)) {
    const key = /^\d+$/.test(counted.trim()) ? Number(counted.trim()) : spelled[0];
    return { shape: 'number', rows: ['count', 'count-beside-labels'], component: `whole-number fillin keyed ${key}`, key };
  }
  //   Two or more measured quantities, each labelled or not ("ν = 4.568 ×
  //   10¹⁴ s⁻¹; λ = 656.3 nm; …"; "Red: 660 nm; 4.54 × 10¹⁴ Hz; …"), and a
  //   judgment the number supports ("5.49 × 10¹⁴ s⁻¹; no").
  const quantities = quantityPieces(text);
  if (quantities && (quantities.numbers >= 2 || (quantities.numbers === 1 && quantities.judgments))) {
    return {
      shape: 'number',
      rows: ['number', ...(quantities.numbers >= 2 ? ['two-units', 'several-quantities', 'quantities-in-one-sentence'] : []), ...(quantities.judgments ? ['judgment-with-number'] : [])],
      quantities: quantities.numbers,
      component: `${quantities.numbers >= 2 ? `one fillin per quantity (${quantities.numbers}), each closing with the quantity it asks` : 'fillin'}${quantities.judgments ? ', then a multiplechoice (yes or no) for the judgment' : ''}`,
    };
  }
  // "SeF₆:" is the label of a drawing that follows it, and "Yes" is not yttrium and einsteinium.
  // A formula's words are counted with the source's spacing squashed:
  // "[Co(C _2 O _4 ) _2 Cl _2 ]^{3−} :" is a label of three, not ten (19.2's
  // printed 29(f), over its drawing as (a)–(e) are).
  const labelWords = text.replace(/\s*_\s*/g, '_').replace(/\s+(?=[)\]^:])/g, '').replace(/(?<=[([])\s+/g, '').split(' ').length;
  if (/:$/.test(text) && labelWords <= 8) return { shape: 'drawing', rows: ['labelled-drawing'], component: 'selfcheck with the figure as the model answer (the text is the drawing\'s label)' };
  if (/^(?:yes|no)\b/i.test(text) && text.split(' ').length <= 8) return { shape: 'words', rows: ['yes-or-no'], component: 'multiplechoice (yes or no), then a selfcheck for any reason' };
  // Two or more questions, each answered by a sentence opening "Yes." or
  // "No." (12.6): a yes/no per question, each closing with the question it asks.
  const replies = questionReplies(text, stem);
  if (replies) return { shape: 'words', rows: ['yes-or-no', 'choice-with-reason'], component: `one multiplechoice (yes or no) per question (${replies.questions.length}), each closing with the question it asks in its own words, then a selfcheck with the answer whole` };
  // A step named by a Roman numeral under a stem that numbers its steps
  // ("Step II is the rate-determining step. …", 12.6): one of the stem's set.
  const step = /^[Ss]tep\s+(VIII|VII|VI|IV|IX|V|III|II|I|X)\b/.exec(text);
  const numbered = [...String(stem).matchAll(/\bStep\s+(\d+)\s*:/g)].map((match) => match[1]);
  if (step && numbered.length >= 2) {
    return { shape: 'words', rows: ['choice-with-reason', 'closed-set'], component: `multiplechoice over the stem's steps (${numbered.map((number) => `Step ${number}`).join(', ')}), keyed with the step the answer names by its Roman numeral, then a selfcheck with the answer whole` };
  }
  // An order per species stated in sentences ("[H _2 ] must enter the rate
  // law to the first power. … [NO] must enter … second power.", 12.6).
  const stated = !law ? answerOrders(text).filter((entry) => entry.species) : [];
  if (stated.length >= 2) {
    return { shape: 'number', rows: ['count', 'rate-law', 'explanation'], component: `one whole-number fillin per order (${stated.map((entry) => entry.printed.replace(/\s*_\s*/g, '')).join(', ')}), each closing "Enter the order with respect to X.", then a selfcheck for the reasoning` };
  }
  // One value printed in two units, "or" between ("1.81 × 10^{8} h or 7.6 ×
  // 10^{6} day", 12.5): one item, keyed with either (the `two-units` row).
  if (/^[−–-]?\d[\d.,]*(?:\s*[×x]\s*10\s*\^\{[−–-]?\d+\})?\s+[A-Za-z]+\s+or\s+[−–-]?\d[\d.,]*(?:\s*[×x]\s*10\s*\^\{[−–-]?\d+\})?\s+[A-Za-z]+$/.test(text)) {
    return { shape: 'number', rows: ['number', 'two-units'], component: 'one fillin, keyed with either value, its closing naming the unit it keys' };
  }
  const words = text.split(' ').length;
  // A thermochemical equation: an equation and its ΔH ("For the reaction
  // H₂(g) + Cl₂(g) ⟶ 2HCl(g) ΔH° = −184.6 kJ", 5.3). Its `=` is not an
  // arrow. Under a stem that asks a number and no equation ("What is the
  // enthalpy change …?") the page carries ONE fill-in keyed with the ΔH;
  // under one that asks the equation too, an equation text-in and a fill-in.
  const thermo = THERMOCHEMICAL.exec(text);
  if (thermo && chemCanon(thermo[1], 'equation')) {
    const key = thermo[2].replace(/[−–]/g, '-').replace(/,(?=\d{3})/g, '');
    if (!ASKS_EQUATION.test(stem)) return { shape: 'number', rows: ['thermochemical', 'number'], component: `fillin keyed ${key} (the ΔH: the stem asks a number, not the equation)`, key };
    return { shape: 'equation+', rows: ['thermochemical', 'equation', 'number'], component: `textin answerForm="equation" for the equation, and a fillin keyed ${key} for its ΔH`, flag: 'a thermochemical equation and its ΔH under a stem that asks the equation: two items, an equation text-in and a ΔH fill-in' };
  }
  // A nuclear equation, every nuclide with both numbers (chapter 21:
  // "^{27}_{13} Al +^{4}_{2} He ⟶^{30}_{15} P +^{1}_{0} n"): the `nuclear`
  // form, one item per equation (a decay series is several); a stem that
  // asks for the missing species is a `nuclide` formula item keyed with the
  // species its equation leaves out. The flag that remains is a real one:
  // the equation does not read, does not balance, or prints an atomic number
  // that is not its element's (21.2's ¹⁴₇C).
  if (ARROW.test(text) && NUCLEAR_PRESCRIPT.test(text)) {
    const equations = nuclearEquations(text);
    const problems = equations.map((entry) => nuclearKeyProblem(entry.printed, '', { written: false })).filter(Boolean);
    const flag = problems.length ? { flag: `a nuclear equation the form refuses: ${problems[0]}` } : {};
    if (MISSING_SPECIES.test(stem)) {
      const missing = missingSpecies(text, stem).filter((list) => list.length === 1).map(([one]) => one);
      return { shape: 'formula', rows: ['nuclide', 'nuclear'], component: `textin answerForm="formula" keyed with the missing species${missing.length ? ` (${missing.join(', ')})` : ''}, closing as the nuclide row says`, ...(missing.length ? flag : { flag: 'a missing-species part whose stem equation does not leave out exactly one species of the answer\'s' }) };
    }
    if (equations.length > 1) return { shape: 'nuclear', rows: ['nuclear', 'several-equations'], component: `one textin answerForm="nuclear" per equation (${equations.length}), each closing with the one it asks`, ...flag };
    return { shape: 'nuclear', rows: ['nuclear'], component: 'textin answerForm="nuclear"', ...flag };
  }
  if (ARROW.test(text)) {
    const arrows = (text.match(/⟶|→|⇌/g) || []).length;
    // An equation printed with a colon after it, before its drawing ("… + H 2 O:", 20.3).
    const equationText = text.replace(/\s*:$/, '');
    if (arrows === 1 && chemCanon(equationText, 'equation')) {
      const problem = chemKeyProblem(equationText, 'equation', '', { written: false });
      return { shape: 'equation', rows: ['equation', ...(CONDENSED_ASKED.test(stem) && condensedPieces(equationText).length ? ['condensed'] : [])], component: 'textin answerForm="equation"', ...(problem ? { flag: problem } : {}) };
    }
    // Equations annotated with each carbon's hybridization ("CH _3 C H = C
    // HCH _3 ( sp^{2} ) + Cl ⟶ …", 20.4's printed 37): the hybridizations are
    // what the stem asks, and the equations are no key.
    if (/\(\s*sp\b/.test(text)) return { shape: 'sentence', rows: ['explanation', 'hybridization'], component: 'selfcheck (the equations carry each carbon\'s hybridization, which is what the stem asks)' };
    // One readable equation among other things: an equation and a mass, two equations.
    const pieces = text.split(/[,;]/).map((piece) => piece.trim()).filter((piece) => ARROW.test(piece));
    const readable = pieces.filter((piece) => chemCanon(piece, 'equation'));
    if (readable.length) {
      const problems = readable.map((piece) => chemKeyProblem(piece, 'equation', '', { written: false })).filter(Boolean);
      return { shape: 'equation+', rows: ['several-equations', 'several-at-once', 'equation'], component: 'one item per piece (textin answerForm="equation" for each equation)', ...(problems.length ? { flag: problems[0] } : {}) };
    }
    // A dissolution equation and its K_sp expression, perhaps a quantity after
    // them ("LaF 3 ( s ) ⇌ … K sp = [ La^{3+} ] [ F^{−} ]^{3}", 15.1's printed
    // 9 and 57): an equation text-in, then a mass-action text-in (then a fill-in).
    const equations = answerEquations(text);
    if (equations.length === 1 && sourceMassActions(text).length === 1) {
      const quantity = /\]\s*(?:\^\{\d+\})?\s+[−–-]?\d/.test(text);
      return { shape: 'equation+', rows: ['equation', 'mass-action', 'several-at-once', ...(quantity ? ['number'] : [])], component: `textin answerForm="equation" for the equation, then textin answerForm="mass-action" for the expression${quantity ? ', then a fillin for the quantity' : ''}, each closing with the one it asks` };
    }
    // One equation and the sentences printed after it on a line of their own
    // ("C 6 H 6 ( l ) + 7.5 O 2 ( g ) ⟶ … There are 7.5 moles of gas
    // initially, …", 16.2's printed 19): the equation reads, the sentences
    // are what the stem asks besides it — read by `answerEquations`, as the
    // keys gate reads it.
    if (equations.length === 1 && arrows === 1 && text.trim().startsWith(equations[0].printed)) {
      const problem = chemKeyProblem(equations[0].printed, 'equation', '', { written: false });
      return { shape: 'equation+', rows: ['equation', 'several-at-once'], component: 'textin answerForm="equation" for the equation, then an item for what the sentences after it answer (a multiplechoice for a sign the stem names, else a selfcheck)', ...(problem ? { flag: problem } : {}) };
    }
    return { shape: 'equation+', rows: ['open-equation', 'equation'], component: 'selfcheck, or split by hand', flag: 'the equation does not read (a condition over the arrow, a nuclide, a structural formula, or a source typo)' };
  }
  // A reagent after the ions it separates ("Hg 2^{2+} and Cu^{2+} : Add SO
  // 4^{2−} .", "… : Add OH^{–} until [OH^{–} ] = 0.050 M .", 15.1's printed
  // 45): a formula text-in keyed with the reagent, then a fill-in for a
  // concentration the answer gives it.
  const reagent = REAGENT_ADDED.exec(text);
  if (reagent && chemCanon(reagent[1], 'formula')) {
    const until = /\buntil\b[^=]*=\s*[−–-]?\d/.test(text);
    return { shape: 'formula', rows: ['formula', ...(until ? ['number'] : [])], component: `textin answerForm="formula" keyed with the reagent (${reagent[1].replace(/\s+/g, '')}), closing "Enter the formula of the ion to add."${until ? ', then a fillin for the concentration the answer reaches' : ''}` };
  }
  // An organic compound's name opens with its locants ("2,2-dibromobutane",
  // "4-methyl-1-pentene", chapter 20), and is no number: a `name` text-in,
  // either locant placement graded correct (organic-names.mjs).
  const names = text.split(/[,;]\s*|\s+and\s+/).map((piece) => piece.replace(/^\s*(?:\([a-z]\)|[A-Za-z]+:)\s*/, '').replace(/\*/g, '').replace(/\s+(?=-)|(?<=-)\s+/g, '').trim()).filter(Boolean);
  if (/^\d+(?:,\d+)*-/.test(text) && names.some((piece) => isOrganicName(piece))) {
    return { shape: 'words', rows: ['closed-set', 'name'], component: 'textin keyed with the name as the source prints it (a name: the other locant placement is graded correct)', organicName: true };
  }
  // A condensed structural formula ("CH _3 CH(OH)CH _3", 20.2; "CH _3 COOH: the
  // methyl carbon is tetrahedral …", 20.3): a `condensed` text-in for each,
  // read by its atoms and bonds, and an item for what the words beside it answer.
  const structures = CONDENSED_ASKED.test(stem) ? condensedPieces(text) : [];
  if (structures.length) {
    const rest = text.split(/[:;,]\s*/).map((piece) => piece.trim()).filter((piece) => piece && !structures.includes(piece));
    return {
      shape: 'condensed',
      rows: ['condensed', ...(structures.length > 1 ? ['several-at-once'] : [])],
      component: `textin answerForm="condensed" for ${structures.length > 1 ? `each condensed formula (${structures.length})` : 'the condensed formula'}${rest.length ? ', then an item for what the words beside it answer' : ''}`,
      ...(rest.length ? { words: true } : {}),
    };
  }
  if (NUMBER.test(text) && /^(?:\s|$)/.test(text.replace(NUMBER, '')) && text.replace(NUMBER, '').trim().split(' ').length <= 4) {
    return { shape: 'number', rows: ['number'], component: 'fillin' };
  }
  // Members of a list of concentrations the stem prints ("…: [H₃O⁺], [OH⁻],
  // [H₂CO₃], [HCO₃⁻], [CO₃²⁻]?"), the answer naming some of them and
  // restating the stem's words ("[H₃O⁺] and [HCO₃⁻] are practically equal",
  // 14.5): yes or no to each, as the formula list below. Compared with the
  // spacing, `_`, `^`, and braces of the source's two printings squashed.
  const concentrations = listConcentrations(stem);
  if (concentrations.length >= 2) {
    const named = [...text.matchAll(/\[[^[\]]+\]/g)].map((match) => squashSpecies(match[0]));
    const rest = text.replace(/\[[^[\]]+\]/g, ' ').replace(/,/g, ' ').split(/\s+/).filter(Boolean);
    const restated = rest.every((word) => /^(?:and|or|are|is|be)$/i.test(word) || new RegExp(`(?<![\\w])${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w])`, 'i').test(stem));
    if (named.length && named.every((member) => concentrations.includes(member)) && restated) {
      return { shape: 'words', rows: ['list-members'], component: `one multiplechoice (yes or no) per member the stem lists (${concentrations.length})` };
    }
  }
  // A lettered answer under an unlettered stem ("(a) CH₂O; (b) C₂H₄O") is read piece by piece.
  const pieces = text.split(/[,;]|\s(?:and|or)\s/).map((piece) => piece.replace(/^\s*\([a-z]\)\s*/, '').trim()).filter(Boolean);
  const formulaLike = (piece) => /^[A-Z([^]/.test(piece) && /[A-Z]/.test(piece) && !/[a-z]{4,}/.test(piece) && !/[<>=]/.test(piece);
  if (pieces.length && pieces.every(formulaLike)) {
    const unread = pieces.filter((piece) => !chemCanon(piece, 'formula'));
    // Members of the stem's own list, named by the answer ("…isoelectronic
    // with Br⁺: Se²⁺, Se, As⁻, Kr, Ga³⁺, Cl⁻?" → "Se, As⁻"): yes or no to each.
    const members = listMembers(stem).map((member) => chemCanon(member, 'formula')).filter(Boolean);
    if (!unread.length && members.length >= 2 && pieces.every((piece) => members.includes(chemCanon(piece, 'formula')))) {
      // One member is one of the stem's closed set; two or more name members.
      if (pieces.length === 1) return { shape: 'formula', rows: ['list-members'], component: `multiplechoice whose options are the stem's list (${members.length}), in its order` };
      // Every member, in an order: an ordering printed with commas.
      // The key is written with <, first to last as printed; the source gate reads the comma list so (7.2).
      if (pieces.length === members.length) return { shape: 'ordering', rows: ['comma-ordering'], component: 'textin answerForm="ordering" (the answer lists every member in order, with commas: the key is written with <, first to last as printed)' };
      return { shape: 'words', rows: ['list-members'], component: `one multiplechoice (yes or no) per member the stem lists (${members.length})` };
    }
    if (!unread.length && /\sor\s/.test(text)) {
      return { shape: 'formula', rows: ['formulas-with-or', 'formula'], component: 'one textin answerForm="formula" keyed with the first, the others in accept' };
    }
    if (!unread.length) {
      return { shape: 'formula', rows: pieces.length === 1 ? ['formula'] : ['formula', 'several-at-once', 'ions-by-charge'], component: pieces.length === 1 ? 'textin answerForm="formula"' : 'one textin answerForm="formula" per formula, each closing with whose (an element, a charge)' };
    }
    // A quantity's symbol beside a formula ("O, IE₁", 6.5): the formula item,
    // then the quantity's NAME as a plain textin with the symbol in accept.
    if (unread.every((piece) => /^[A-Z]{1,3}\s*_?\s*\d$/.test(piece)) && unread.length < pieces.length) {
      return { shape: 'formula', rows: ['formula-and-quantity', 'formula'], component: 'textin answerForm="formula" for the formula, then a textin for the quantity\'s name, its symbol in accept' };
    }
    if (/^\[(?:He|Ne|Ar|Kr|Xe|Rn)\]|\d[spdf]\s*\^/.test(text)) return { shape: 'words', rows: ['configuration', 'explanation'], component: 'selfcheck (an electron configuration: form open)' };
    return { shape: 'formula', rows: ['formula', 'nuclide'], component: 'textin answerForm="formula"', flag: `${JSON.stringify(unread[0])} does not read as a formula (a nuclide symbol, or a source typo)` };
  }
  if (NUMBER.test(text) && text.replace(NUMBER, '').trim().split(' ').length <= 4) {
    return { shape: 'number', rows: ['number'], component: 'fillin' };
  }
  if (words <= 8) return { shape: 'words', rows: ['closed-set'], component: 'textin (a name) or multiplechoice (a set the stem names)' };
  return { shape: 'sentence', rows: ['explanation'], component: 'selfcheck' };
}

/**
 * The condensed structural formulas an answer prints, as printed: each piece
 * between punctuation (or each species of an equation) that names an
 * element twice or draws a bond, holds carbon, and reads as exactly one
 * structure (check-condensed.mjs) — "CH _3 CH(OH)CH _3", "CH 2 = CH 2". A
 * molecular formula (C _5 H _12) is no such piece.
 */
// A stem that asks a condensed formula ("Write condensed formulas …", "…
// one using condensed formulas", 20.2–20.4): only there is a formula in the
// answer a `condensed` key, not a label restating the stem's species
// ("(CH _3 ) _3 SiH: sp^{3} bonding about Si", 18.3).
const CONDENSED_ASKED = /\bcondensed\b/i;
export function condensedPieces(text) {
  const pieces = String(text ?? '').split(/[:;,]\s*|\s+\+\s+|\s*[⟶→⇌]\s*/).map((piece) => piece.trim().replace(/^\d+\s+(?=[A-Z(])/, '')).filter(Boolean);
  return pieces.filter((piece) => {
    const squashed = piece.replace(/[\s_{}]/g, '');
    if (!/^[A-Z(H][A-Za-z\d()=≡#-]*$/.test(squashed)) return false;
    const symbols = squashed.match(/[A-Z][a-z]?/g) ?? [];
    if (!/[=≡#]/.test(squashed) && new Set(symbols).size === symbols.length) return false;
    const reading = readCondensed(squashed);
    return reading.status === 'read' && Boolean(reading.atoms.C);
  });
}

/*
 * Where one quantity of an answer ends and the next begins: a semicolon or a
 * sentence's end, and a comma before a number where every piece it makes is
 * a number and its unit ("9.6 ppm, 9600 ppb", 3.4; "5371 °F, 3239 K", 1.6;
 * "12.1% C, 16.1% O, 71.79% Cl", 3.2). A thousands comma has a digit
 * directly after it ("107,000 torr") and is no break; a locant is no number
 * ("2,2,3-trimethylpentane, 2,3,4-trimethylpentane", 20.1), and neither is a
 * change in x ("4 x , 7 x , −4 x", 13.4).
 */
const QUANTITY_LABEL = /^(?:[A-Za-zνλ][\w\s^{}−–-]*?\s*[:=]\s*)(?=[−–-]?\d)/;
const COMMA_QUANTITY = /^[−–-]?\d[\d,.]*(?:\s*[×x]\s*10\s*\^?\s*\{?[−–-]?\d+\}?)?(?:\s*%|\s+(?!x\b)\S|\s*$)/;
export function quantitySplit(text) {
  return String(text).split(/;|\.\s+(?=[A-Z])/).flatMap((piece) => {
    const parts = piece.split(/\s*,\s+(?=[−–-]?\d)/);
    return parts.length > 1 && parts.every((part) => COMMA_QUANTITY.test(part.trim().replace(QUANTITY_LABEL, ''))) ? parts : [piece];
  });
}

/** `{ numbers, judgments }` when every piece of an answer is a measured quantity or a yes/no, else null. */
export function quantityPieces(text) {
  const pieces = quantitySplit(text).map((piece) => piece.trim().replace(/\.$/, '')).filter(Boolean);
  let numbers = 0;
  let judgments = 0;
  for (const raw of pieces) {
    if (/^(?:yes|no)$/i.test(raw)) { judgments += 1; continue; }
    // A label before the number: "ν =", "Energy mol^{−1} =", "Red:".
    const piece = raw.replace(QUANTITY_LABEL, '');
    if (!NUMBER.test(piece)) return null;
    if (piece.replace(NUMBER, '').trim().split(' ').length > 4) return null;
    numbers += 1;
  }
  return numbers ? { numbers, judgments } : null;
}

/*
 * Figure counts and signs (--figures): a screen of every numeric source key
 * before the wave. Chapter 5's run facts named, from a first read, 4 of the
 * 13 keys that later moved for their figure count or their sign
 * (docs/briefs/chemistry/run.md, "The run facts screen EVERY numeric key").
 * Each row is a key beside the figures its stem's data carry and the heat
 * its question asks; a flag is a row the parent rules on, never a verdict:
 * an exact multiplier keeps a table value's figures (docs/subjects/chemistry.md
 * "Figure counts of a key"), and a table value is data this cannot see.
 */

/*
 * The measured data a stem prints. A numeral is a datum when it is written
 * with a decimal point ("1.00 pound") or in scientific notation ("3.00 ×
 * 10² g"), or when an integer is directly followed by a unit ("502 g",
 * "25 °C", "28.4-g", "−907 kJ"). A bare integer is not: "2 NH₃", "the 50
 * chemical compounds", "n = 5" are counts as often as measurements. Of the
 * integers followed by a unit three are left out: one after "exactly"
 * (chapter 5's "exactly 1 mole of H₂O₂"), a 1 ("1 Calorie per can", "1
 * kilowatt-hour (kWh) = …", "(1-oz)": a per-one statement or a definition),
 * and a count of moles or a nominal molarity ("2 moles", "1 M") — an amount
 * the equation fixes. A numeral named as a label ("Example 5.3", "Table 4")
 * is no datum. An integer's trailing zeros count as figures ("100 g" is
 * three): reading them as placeholders would flag nearly every key under
 * "100 g of water" or "2000 Calories".
 */
const DATA_UNIT = String.raw`(?:°\s?[CF]|º\s?[CF]|K\b(?!\s*[[(])|kWh\b|k?J\b|k?cal\b|Cal(?:orie)?s?\b|calories?\b|(?:kilo)?joules?\b|[kmµμ]?g\b|(?:kilo|milli)?grams?\b|m?L\b|lit(?:er|re)s?\b|mol(?:es?)?\b|M\b|atm\b|torr\b|mm\s?Hg\b|k?Pa\b|bar\b|oz\b|ounces?\b|lb\b|pounds?\b|gal(?:lons?)?\b|qt\b|quarts?\b|[kcmnµμp]?m\b|met(?:er|re)s?\b|in\.|inch(?:es)?\b|ft\b|feet\b|miles?\b|seconds?\b|min\b|minutes?\b|hours?\b|days?\b|years?\b|%|percent\b|amu\b|Hz\b|Å|ppm\b|ppb\b)`;
const FOLLOWED_BY_UNIT = new RegExp(String.raw`^[\s-]*${DATA_UNIT}`);
const MOLE_COUNT = /^[\s-]*(?:mol(?:es?)?\b|M\b)/;
const TEMPERATURE_UNIT = /^[\s-]*(°\s?[CF]|º\s?[CF]|K\b(?!\s*[[(]))/;
const STANDARD_CONDITIONS_BEFORE = /\bstandard(?: state)? conditions,? and\s*$/i;
const LABEL_BEFORE = /\b(?:Example|Figure|Table|Exercise|Section|Appendix|Chapter|Equation|exactly)\s*$/i;
// keyedUnits flattens a stem's superscript: "1.28 × 10 5 kJ/gal".
const flatPower = (text) => String(text ?? '').replace(/([×x])\s*10\s+([−–-]?\d+)\b/g, '$1 10^{$2}');
// A unit's own exponent ("cm^{3}") blanked to its length, so a numeral's place in the text is kept.
const blankUnitExponents = (text) => text.replace(/(?<!(?:^|[\s×x(])10\s*)\^\{[^}]*\}/g, (match) => ' '.repeat(match.length));

/** Every numeral of a text with what follows it: [{ numeral, before, after }]. */
function numeralsInPlace(text) {
  const blanked = blankUnitExponents(flatPower(text).replace(/\s+/g, ' '));
  const out = [];
  let cursor = 0;
  for (const numeral of printedNumerals(blanked)) {
    const at = blanked.indexOf(numeral.printed, cursor);
    if (at < 0) continue;
    cursor = at + numeral.printed.length;
    out.push({ numeral, before: blanked.slice(0, at), after: blanked.slice(cursor) });
  }
  return out;
}

/** The figures a numeral is taken to carry as a datum: its trailing zeros counted. */
const datumFigures = (numeral) => numeral.sigMax;

/*
 * A difference of two temperatures has the figures its last place gives
 * (docs/subjects/chemistry.md "Figure counts of a key": 110 °C − 100 °C is
 * 10 °C, two figures). Three chapter 5 keys moved for it — the TNT item's
 * 11.7 (26.9 − 23.4), the precipitation item's 1.34 kJ (23.5 − 21.9), the
 * steam item's 7.43 g (110 − 100) — and no datum the stem prints has so few
 * figures, so a change of temperature the stem prints is a datum too: two
 * temperatures in a row, in one unit, the words between them ending in "to"
 * ("from 23.4 °C to 26.9 °C", "at 22.4 °C causes the temperature to rise to
 * 25.8 °C"). "from 95.0 to 35.0 °C" names its unit once. Two temperatures
 * not joined so are not paired: the steam item's "35.0 °C, as the heat
 * provided when 100 g of steam is cooled from 110 °C" is no change.
 */
function temperatureDifferences(placed) {
  const between = (a, b) => b.before.slice(a.before.length + a.numeral.printed.length);
  const temperatures = [];
  placed.forEach((entry, index) => {
    const next = placed[index + 1];
    const unit = TEMPERATURE_UNIT.exec(entry.after)?.[1]
      ?? (next && /^\s*to\s*$/.test(between(entry, next)) ? TEMPERATURE_UNIT.exec(next.after)?.[1] : undefined);
    if (unit) temperatures.push({ ...entry, unit: unit.replace(/\s/g, '').replace('º', '°') });
  });
  const out = [];
  for (let index = 1; index < temperatures.length; index += 1) {
    const [a, b] = [temperatures[index - 1], temperatures[index]];
    if (a.unit !== b.unit || !/\bto\s*$/.test(between(a, b))) continue;
    const low = Math.min(a.numeral.exponent, b.numeral.exponent);
    const value = (numeral) => (numeral.negative ? -1n : 1n) * numeral.mantissa * 10n ** BigInt(numeral.exponent - low);
    let difference = value(a.numeral) - value(b.numeral);
    if (difference < 0n) difference = -difference;
    const scale = 10n ** BigInt(Math.max(a.numeral.exponent, b.numeral.exponent) - low);
    const atPlace = (difference + scale / 2n) / scale;
    if (atPlace === 0n) continue;
    out.push({ figures: atPlace.toString().length, printed: `${a.numeral.printed} → ${b.numeral.printed}` });
  }
  return out;
}

/** A logarithm's name just before a numeral: "pH is 6.52", "pOH = 3.2", "a pH of −1.07". */
const LOGARITHM_BEFORE = /\bp(?:OH|H|K[ab]?)\s*(?:is|of|=|was)?\s*$/;
/** A logarithm's name just before a key in its answer: "pH = 3.587", "pOH = pH = 6.5156". */
const LOGARITHM_KEY_BEFORE = /\bp(?:OH|H|K[ab]?)\s*(?:=|is|of)\s*(?:[^;,=]*=\s*)*$/;

/** The stem's measured data, each `{ figures, printed }`, temperature differences last. */
export const stemData = (stem) => taggedStemData(stem).map(({ temperature, ...datum }) => datum);

/** …each marked `temperature` where it is one (no argument of a logarithm). */
function taggedStemData(stem) {
  const placed = numeralsInPlace(stem);
  const data = [];
  for (const { numeral, before, after } of placed) {
    if (LABEL_BEFORE.test(before)) continue;
    // A condition, not a measurement: "All the processes occur at the
    // standard conditions and 25 °C." (16.3's printed 29), whose keys are
    // sums of Appendix G values.
    if (STANDARD_CONDITIONS_BEFORE.test(before) && TEMPERATURE_UNIT.test(after)) continue;
    const integer = !numeral.scientific && !/\./.test(numeral.printed);
    if (integer) {
      if (!FOLLOWED_BY_UNIT.test(after) || MOLE_COUNT.test(after)) continue;
      if (numeral.mantissa === 1n && numeral.exponent === 0) continue;
    }
    // A pH the stem prints ("whose pH is 6.52") carries its decimal places as
    // figures: the logarithm rule read backward (14.2, the antilogarithm).
    if (LOGARITHM_BEFORE.test(before) && !FOLLOWED_BY_UNIT.test(after)) { data.push({ figures: Math.max(0, -numeral.exponent), printed: `pH-like ${numeral.printed}` }); continue; }
    data.push({ figures: datumFigures(numeral), printed: numeral.printed, ...(TEMPERATURE_UNIT.test(after) ? { temperature: true } : {}) });
  }
  return [...data, ...temperatureDifferences(placed).map((datum) => ({ ...datum, temperature: true }))];
}

/*
 * The numerals a keyed answer gives as its keys. A number-shaped answer: one
 * per quantity, the first numeral of each (a formula after a unit, "mol H 2
 * O", is never read). A sentence or words answer whose key is a number —
 * chapter 5 moved six such keys: "The initial temperature of the copper was
 * 335.6 °C.", "1.34 × 10³ kJ, or 1.34 kJ; assume …", "q_rx = –39.0 kJ (the
 * reaction produced …)", "22.6. Since …", "… Energy required = 7.47 kWh",
 * "The temperature of the coffee will drop 1 degree." — gives the numeral it
 * opens with (after a short "label ="), else the one after an "=", else the
 * one a short sentence ends on.
 */
const LEADING_NUMERAL = /^\s*(?:[^=\d.;]{1,24}?=\s*)?(?=[−–-]?(?:\d|\.\d))/;
function keyNumerals(answer, read) {
  if (read.noNumber) return [];
  const text = String(answer ?? '').replace(/\s+/g, ' ').trim();
  if (read.shape === 'number') {
    if (read.key !== undefined) return printedNumerals(String(read.key)).slice(0, 1);
    const pieces = read.quantities ? quantitySplit(text) : [text];
    return pieces.map((piece) => printedNumerals(piece.trim().replace(QUANTITY_LABEL, ''))[0]).filter(Boolean);
  }
  if (read.shape !== 'sentence' && read.shape !== 'words') return [];
  const opening = LEADING_NUMERAL.exec(text);
  if (opening) return printedNumerals(text.slice(opening[0].length)).slice(0, 1);
  const equals = /=\s*(?=[−–-]?(?:\d|\.\d))/.exec(text);
  if (equals) return printedNumerals(text.slice(equals.index + equals[0].length)).slice(0, 1);
  const ending = text.split(/(?<=\.)\s+(?=[A-Z])/).find((sentence) => sentence.split(' ').length <= 16
    && new RegExp(String.raw`[−–-]?\d[\d.,]*\s*(?:${DATA_UNIT}|degrees?\b)\s*\.?$`).test(sentence));
  return ending ? printedNumerals(ending).slice(-1) : [];
}

const figuresOf = (numeral) => (numeral.sigMin === numeral.sigMax ? String(numeral.sigMax) : `${numeral.sigMin}–${numeral.sigMax}`);

/**
 * The --figures rows of one keyed unit: one per key numeral, each
 * `{ key, figures, ambiguous, data: { figures, printed } | null, sign, heat,
 * flags, sentence }`, or [] for a unit whose key is no number.
 */
export function figureRows(unit) {
  if (!unit?.keyed || unit.choices) return [];
  const read = shapeOf(unit.answer, unit.stem);
  const keys = keyNumerals(unit.answer, read);
  if (!keys.length) return [];
  const tagged = taggedStemData(unit.stem);
  const data = tagged.map(({ temperature, ...datum }) => datum);
  const fewest = data.reduce((least, datum) => (!least || datum.figures < least.figures ? datum : least), null);
  const heat = heatAsk(unit.stem);
  // A logarithm (a pH, a pOH, a pK) is screened by its decimal places
  // against the figures of the data it is the logarithm of — no temperature
  // (25 °C is no argument of a log): the logarithm rule, `decimal-places:<n>`.
  const text = String(unit.answer ?? '').replace(/\s+/g, ' ');
  const asksLogarithm = /\bthe p(?:OH|H|K[ab]?)\b/.test(String(unit.stem).split(/(?<=[.?!])\s+/).filter(Boolean).pop() ?? '') && !/concentration/i.test(String(unit.stem).split(/(?<=[.?!])\s+/).filter(Boolean).pop() ?? '');
  const logData = tagged.filter((datum) => !datum.temperature).map(({ temperature, ...datum }) => datum);
  const logFewest = logData.reduce((least, datum) => (!least || datum.figures < least.figures ? datum : least), null);
  let cursor = 0;
  return keys.map((numeral) => {
    const at = text.indexOf(numeral.printed.trim(), cursor);
    if (at >= 0) cursor = at + numeral.printed.trim().length;
    const before = at >= 0 ? text.slice(Math.max(0, at - 60), at).split(';').pop() : '';
    const logarithm = LOGARITHM_KEY_BEFORE.test(before) || (keys.length === 1 && asksLogarithm && !numeral.scientific);
    if (logarithm) {
      const places = Math.max(0, -numeral.exponent);
      const negative = isNegativeKey(numeral.printed);
      return {
        key: numeral.printed.trim(),
        figures: `${places} dp`,
        ambiguous: false,
        data: logFewest,
        sign: negative ? '−' : '+',
        heat: '',
        flags: logFewest && places !== logFewest.figures ? ['places'] : [],
        sentence: read.shape !== 'number',
        logarithm: true,
      };
    }
    const ambiguous = numeral.sigMin !== numeral.sigMax;
    const flags = [];
    if (!ambiguous && fewest && numeral.sigMax !== fewest.figures) flags.push('figures');
    if (ambiguous) flags.push('zeros');
    const negative = isNegativeKey(numeral.printed);
    if (negative && heat === 'amount') flags.push('sign');
    return {
      key: numeral.printed.trim(),
      figures: figuresOf(numeral),
      ambiguous,
      data: fewest,
      sign: negative ? '−' : '+',
      heat: heat ?? '',
      flags,
      sentence: read.shape !== 'number',
    };
  });
}

/**
 * The form sections of docs/subjects/chemistry.md "Graded items" a section's
 * author reads, from the shapes its keyed answers take. Each name is the
 * opening words of a heading there (a test holds them to the file). `counts`
 * is one row of the shape table; `hybridization` and `graph` are counted
 * from the answers and stems, which the table has no column for.
 */
export const FORM_SECTIONS = [
  { heading: 'Measured quantities', when: (counts) => counts.number + counts['equation+'] > 0 },
  { heading: 'Graph readings', when: (counts) => counts.graph > 0 },
  { heading: 'Formulas and equations', when: (counts) => counts.formula + counts.condensed + counts.equation + counts['equation+'] + counts['cell-schematic'] > 0 },
  { heading: 'Condensed structural formulas', when: (counts) => counts.condensed > 0 },
  { heading: 'Nuclear equations', when: (counts) => counts.nuclear > 0 },
  { heading: 'Electron configurations and orderings', when: (counts) => counts.configuration + counts.ordering + counts.subshell > 0 },
  { heading: 'Cell schematics', when: (counts) => counts['cell-schematic'] > 0 },
  { heading: 'Sets of quantum numbers', when: (counts) => counts['quantum-numbers'] > 0 },
  { heading: 'Rate laws', when: (counts) => counts['rate-law'] > 0 },
  { heading: 'Mass-action expressions', when: (counts) => counts['mass-action'] > 0 },
  { heading: 'Hybridization labels', when: (counts) => counts.hybridization > 0 },
];
export function formSections(counts, rows = []) {
  const filled = { number: 0, formula: 0, condensed: 0, nuclear: 0, equation: 0, 'equation+': 0, 'cell-schematic': 0, configuration: 0, ordering: 0, subshell: 0, 'quantum-numbers': 0, 'rate-law': 0, 'mass-action': 0, hybridization: 0, graph: 0, ...counts };
  // A row the section reads names its form in quotes ("Measured quantities"): a number keyed inside a sentence counts no `number`, and still needs the form.
  return FORM_SECTIONS.filter((form) => form.when(filled) || rows.some((row) => row.text.includes(`"${form.heading}"`))).map((form) => form.heading);
}
/** An answer that names a hybridization; a unit whose stem names a graph and whose answer prints a number. */
// (Never the subscript of K sp, "K sp = [ La^{3+} ] …", 15.1.)
const HYBRIDIZATION = /hybridi[sz]|(?<!\bK\s*_?\s*)\bsp[²³23]?d?[²2]?\b/;
const READS_A_GRAPH = /\b(?:graphs?|plots?|plotted|curves?|(?:phase|heating|cooling|reaction) diagrams?)\b/i;

/*
 * Two values in one answer, where `shapeOf` read one number or words: the
 * `two-units` row, which says when they are one item and when one per unit.
 *   EITHER_VALUE  one value printed twice, "or" between, whatever its unit
 *                 is written with ("41,360 J/mol or 41.4 kJ/mol", 10.3; "1.1
 *                 × 10^{5} J mol^{−1} or 110 kJ mol^{−1}", 12.5; "0.973 or
 *                 97.3%", 21.3; "1.34 × 10^{3} kJ, or 1.34 kJ; assume …", 5.2).
 *   SECOND_VALUE  …or the second in parentheses ("1.235 × 10^{6} g (1235
 *                 kg)", 3.1), or after "=" where the piece opens with the
 *                 first ("0.353 m = 35.3 cm", 6.1; "…; 0.0777 mol Al = 2.10
 *                 g Al", 17.7 — never a label's "=").
 *   VALUE_PAIR    a number and its unit, then a comma or "and", then a number
 *                 and its unit, a formula after either ("16.31 mol BaO _2 ,
 *                 2762 g BaO _2", 4.3; "62.6 in (about 5 ft 3 in.) and 101
 *                 lb", 1.6).
 * "about" or "approximately" may stand before a second value ("0.865
 * servings, or about 1 serving", 3.1; "k = 2.0 × 10^{−2} mol L^{−1} h^{−1}
 * (about 0.9 g L^{−1} h^{−1} for the average male)", 12.3; "about 3350 years
 * ago, or approximately 1340 BC", 21.3).
 * The first is read where the answer opens with it (within EITHER_WITHIN
 * characters: "…in their standard states (1 bar or 1 atm), Q = 1", deep in
 * 16.4's explanation, is no key); the second in a piece of the answer,
 * between semicolons, of PAIR_WORDS words or fewer; the third in an answer
 * that short (a sentence that explains holds such pairs by chance: "…for
 * exactly 1 mol HCl and 1 mol NaOH; the heat …", 5.3); and none in a row
 * of changes in x ("−2 x , 3 x", 13.4).
 */
const VALUE = String.raw`[−–-]?\d[\d.,]*(?:\s*[×x]\s*10\s*\^\{[−–-]?\d+\})?`;
const UNIT_AFTER = String.raw`(?:\s+[A-Za-zµμ°]|\s*%)`;
const ABOUT = String.raw`(?:(?:about|approximately|roughly)\s+|[~≈]\s*)?`;
const EITHER_VALUE = new RegExp(String.raw`\d[^;,]{0,30}?,?\s+or\s+${ABOUT}${VALUE}`);
const SECOND_VALUE = new RegExp(String.raw`${VALUE}\s+[^;,()=]{1,30}?\s*\(\s*${ABOUT}${VALUE}${UNIT_AFTER}|^${VALUE}\s+[^;,()=]{1,24}?\s*=\s*${ABOUT}${VALUE}${UNIT_AFTER}`);
const VALUE_PAIR = new RegExp(String.raw`${VALUE}${UNIT_AFTER}[^;]{0,40}?(?:,|\s+and)\s+${VALUE}${UNIT_AFTER}`);
const EITHER_WITHIN = 40;
const PAIR_WORDS = 20;
const CHANGES_IN_X = /\d\s+x\s*(?:,|$)/;
/** Whether an answer prints two values the `two-units` row decides between. */
export function twoValues(answer, rows = new Set()) {
  if (rows.has('change-in-x') || CHANGES_IN_X.test(answer)) return false;
  const either = EITHER_VALUE.exec(answer);
  if (either && either.index < EITHER_WITHIN) return true;
  const short = (text) => text.split(' ').length <= PAIR_WORDS;
  return (short(answer) && VALUE_PAIR.test(answer))
    || String(answer).split(';').map((piece) => piece.trim()).some((piece) => short(piece) && SECOND_VALUE.test(piece));
}
/**
 * A lettered part that is only one of the units a sentence asks ("…of
 * tritium (a) in Bq and (b) in Ci?" → "(a) 3.56 × 10^{11} Bq; (b) 9.62 Ci",
 * 21.6): its text is "in" and the unit its answer ends with. A part that
 * names a condition ("in pure water", answered in M) is none.
 */
export function unitPart(unit) {
  const part = /^in\s+(.+?)(?:\s+and)?\s*[?.]?$/i.exec(String(unit.partText ?? '').trim());
  return Boolean(part) && String(unit.answer ?? '').replace(/\s+/g, ' ').trim().replace(/\.$/, '').endsWith(` ${part[1]}`);
}

/** Whether an answer states an order among its members: a `<` or `>` chain none of whose terms is a number. */
const ORDER_SIGN = /\S\s[<>]\s(?![−–-]?\d+(?:\.\d+)?(?:[\s.,;]|$))\S/;
const statesAnOrder = (answer) => String(answer).split(/;|\.\s+(?=[A-Z])/).some((piece) => ORDER_SIGN.test(piece)
  && !piece.split(/\s[<>]\s/).slice(1).some((term) => /^[−–-]?\d/.test(term.trim())));
/*
 * An amount a part's answer prints (the `amounts-per-part` row): a number
 * with a decimal point or a power of ten, or an integer before its unit
 * ("0.435 mol Na", "122 g", "1665 mol CO _2"). A coefficient ("2 Ag^{+}"),
 * a subscript ("Cr 2 O 7^{2−}", "MnO _2"), and a charge are none (17.1,
 * 17.2: the roles of each reaction of another exercise).
 */
const AMOUNT = new RegExp(String.raw`(?<![\w^{.])(?:\d*\.\d+|\d[\d,]*\s*[×x]\s*10\s*\^|\d[\d,]*\s*${DATA_UNIT})`);
/*
 * The rows of the playbook's "Shape rows" one keyed unit's author opens.
 * `shapeOf` names the rows the answer's shape points to; this adds what the
 * stem and the unit show: the quantity the stem asks (a charge, a bond
 * order, a geometry, a name, a unit), a part the answer names instead of
 * answering, a number inside a sentence, a drawing beside words. A first
 * reading, as the shape is, and it errs toward one row too many: every
 * author also reads the table of shapes in "Exercises" whole and opens the
 * row of a shape this missed.
 */
export function rowsFor(unit, read = shapeOf(unit.answer, unit.stem)) {
  const answer = String(unit.answer ?? '').replace(/\s+/g, ' ').trim();
  const stem = String(unit.stem ?? '').replace(/\s+/g, ' ');
  const rows = new Set(read.rows || []);
  const add = (...names) => names.forEach((name) => rows.add(name));
  // …and a condensed formula printed beside words (a name, a geometry: 20.2, 20.3), whose words are read as a sentence's.
  const wordy = read.shape === 'words' || read.shape === 'sentence' || Boolean(read.words);
  // "Only (b)" answers every part with a yes or a no (keyed-units `namedParts`).
  if (/^(?:yes|no) — the source answers /.test(answer)) { rows.delete('yes-or-no'); add('names-parts'); }
  // An organic name's locants are no number ("2,2-dibromobutane", 20.1).
  if (wordy && !read.organicName && keyNumerals(answer, read).length) add('number');
  if (read.shape === 'number' && /^\d+$/.test(answer)) add('count');
  // An exact zero the answer reaches from counts ("0 J/K"; "… × ln ( 4 )/( 4 ) = 0", 16.2): the `count` row's zero.
  if (/(?:^|=\s*)0(?:\s+[^\s\d.,;=]\S*)?\s*\.?$/.test(answer)) add('count');
  // A probability the answer prints as a fraction ("( 1 )/( 32 )", 16.2).
  if (/\bprobabilit(?:y|ies)\b/i.test(stem) && /\(\s*\d+\s*\)\s*\/\s*\(\s*\d+\s*\)/.test(answer)) add('probability');
  if (/^[×x]\s*10\b/.test(answer) || /\bprefix(?:es)?\b/i.test(stem)) add('prefix-factor', 'unit-name');
  if (/\b(?:exponential|scientific) notation\b/i.test(stem)) add('named-notation');
  if (/\b\d+\s+(?:protons|neutrons|electrons)\b/i.test(answer)) add('particle-counts');
  // A mass number before a symbol ("^{133} Cs^{+}"), never a power of ten before a unit ("10^{3} J").
  if (/(?<![\w\])}])\^\{\d+\}\s*(?:_\{\d+\}\s*)?[A-Z][a-z]?\b/.test(answer)) add('nuclide');
  const formal = /\bformal charges?\b/i.test(stem);
  const oxidation = /\boxidation (?:states?|numbers?)\b/i.test(stem);
  if (formal) add('formal-charge');
  if (oxidation) add('oxidation-state');
  if (formal && oxidation) add('oxidation-states-and-formal-charges');
  if (/\bcharges?\b/i.test(stem.replace(/\bformal charges?\b/gi, ''))) add('charge');
  if (/\bbond orders?\b/i.test(`${stem} ${answer}`)) add('bond-order');
  if (/\bstrongest bond\b/i.test(`${stem} ${answer}`)) add('strongest-bond');
  if (HYBRIDIZATION.test(answer)) add('hybridization');
  // The stem names a graph, or asks an estimate (its link to the figure is dropped: "Use to estimate …"), or the answer says "about".
  // A datum the stem gives approximately ("is approximately 0.1 M", 14.5's
  // Check Your Learning) asks no estimate: "approximate" before a number is not read.
  if (/\d/.test(answer) && (READS_A_GRAPH.test(stem) || /\bestimate\b|\bapproximate(?:ly)?\b(?!\s*[−–-]?\d)/i.test(stem) ||/^(?:about|approximately|~|≈)\s*[−–-]?\d/i.test(answer))) add('graph-reading');
  // An order the answer states among its words ("NaHSeO₃ < NaHSO₃ < NaHSO₄;
  // in polyoxy acids …", 14.3; "CH₄ < C₂H₆ < C₃H₈" with a reason, 10.1), or
  // the stem asks ("in order of increasing …", "arrange", "rank"): the
  // `ordering` row, which holds how the stem lists its members.
  // (A sign condition, "As Δ S _univ < 0 at each of these temperatures"
  // (16.3's printed 27), compares with a number and orders nothing.)
  // (A chain through a number, "[OH⁻] > 1 × 10⁻⁷ M > [H⁺]" (17.1's printed
  // 5), bounds each side by the number and orders no members either.)
  if (statesAnOrder(answer) || /\bin (?:the )?order of (?:increasing|decreasing)\b|\b(?:arrange|rank)\b/i.test(stem)) add('ordering');
  if (twoValues(answer, rows) || unitPart(unit)) add('two-units');
  if (/^rate\s*=/i.test(answer) && (answer.match(/=/g) || []).length >= 3) add('rate-chain');
  // A rate law anywhere in the answer ("… is written as rate = k[A]²"; a derivation's "rate = k[OCl⁻]²[I⁻]¹").
  if (sourceRateLaws(answer).length) add('rate-law');
  if (sourceMassActions(answer).length) add('mass-action');
  // A direction the answer states ("shift right", "shift toward the reactants", "a shift to the left"; 13.3): the `direction` row.
  if (/\bshifts?\s+(?:to(?:ward)?\s+(?:the\s+)?)?(?:left|right|reactants|products)\b/i.test(answer)) add('direction');
  // An order the answer states ("second order in NO", "overall order = 3"): a count.
  if (answerOrders(answer).length) add('count');
  if (wordy) {
    if (/\b(?:geometr(?:y|ies)|molecular structures?|shapes?)\b/i.test(stem)) add('geometry', 'two-geometries');
    if (/^[A-Z][a-z]? atoms?\b/.test(answer)) add('values-by-atom');
    if (/\bnames?\b|\bnamed\b/i.test(stem)) add('name');
    if (/\bunits?\b/i.test(stem)) add('unit-name', 'compound-unit');
    // "law (states …)", "increased, because …": one of the stem's set, then why.
    if (/^(?:\S+\s+){0,3}\S+?(?:\s*\(|,\s*(?:because|since|as)\b)/i.test(answer)) add('choice-with-reason');
    // "Oxidized: Sn²⁺; reduced: H₂O₂; …", "Ionic: KCl, MgCl₂; Covalent: …".
    // "Is NO a catalyst for the decomposition? Explain your answer." → "NO
    // is a catalyst for the same reason …" (12.7): a yes or no said in words.
    const isAsked = /\bIs\s+([^?.]{1,40}?)\s+(an?|the)\s+([a-z]+)\b[^?]*\?/.exec(stem);
    // "Was the electrode an anode or a cathode? Explain." answered in
    // sentences that name one (17.2): one of the two, then why.
    const either = /\b([a-z]{3,})\s+or\s+(?:an?\s+|the\s+)?([a-z]{3,})\s*\?\s*(?:Explain|Why|Justify)\b/i.exec(stem);
    if (either && new RegExp(`\\b(?:${either[1]}|${either[2]})\\b`, 'i').test(answer)) add('choice-with-reason');
    // "Which is the stronger acid, HClO 4 or HBrO 4 ? Why?" answered in
    // sentences that name one of them (18.9, 18.11): a comparison over the
    // alternatives the stem prints after its comma, then why — compared with
    // spaces and `_` squashed, as the source prints formulas both ways.
    const compared = /\bWhich\s+(?:is|are)\s+(?:the\s+)?(?:[a-z]+(?:er|est)|more|less|most|least)\b[^,?]*,\s*([^?]+?)\s*\?\s*(?:Explain|Why|Justify)\b/i.exec(stem);
    const squash = (text) => text.replace(/[\s_]+/g, '').toLowerCase();
    const alternatives = compared ? compared[1].split(/\s*,\s*(?:or\s+)?|\s+or\s+/).map(squash).filter(Boolean) : [];
    if (alternatives.length >= 2 && alternatives.some((alternative) => squash(answer).includes(alternative))) add('choice-with-reason');
    if (isAsked && new RegExp(`^${isAsked[1].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s+is\\s+(?:not\\s+)?${isAsked[2]}\\s+${isAsked[3]}\\b`).test(answer)) add('yes-or-no', 'choice-with-reason');
    // …"Species oxidized = reducing agent: Al( s ); …" (17.2) too.
    if (/^(?:species\s+)?(?:oxidized|reduced|oxidizing agent|reducing agent)\b/i.test(answer)) add('role');
    else if (!unit.label && /^[A-Za-z][\w\s-]{0,30}:\s*[^;.]+;\s*[A-Za-z][\w\s-]{0,30}:/.test(answer)) add('sorted-list');
  }
  if (answer && (unit.answerMedia || []).length) add('drawing-and-words');
  // Amounts asked of each part of another exercise (4.3) — not a word asked
  // of each (13.2's homogeneous or heterogeneous, yes or no).
  // (A sentence whose only number is a 1 — 13.4's [13], "Activities of pure
  // crystalline solids equal 1 and are constant; …", which asks why of
  // another exercise's part — answers no amount.)
  const referred = answer.replace(/ — the source answers .*$/, '');
  const onlyOne = printedNumerals(referred).every((numeral) => numeral.printed.trim() === '1') && referred.split(' ').length > 8;
  if (unit.refersStem && AMOUNT.test(referred) && !onlyOne) add('amounts-per-part');
  // One response per species of the part ("[H _2 ] increases, [CO] decreases,
  // …"), or the part asks after several ("…the concentrations of H 2 , CO, and
  // CH 3 OH…" answered "no changes."; 13.3's [10], [12]): one choice per species.
  if (speciesClauses(answer).length || /\bconcentrations of [^,?]+,/.test(String(unit.partText ?? ''))) add('name-or-level-per-part');
  return [...rows];
}

/**
 * The panel a part that is only an image is answered by, as a small letter,
 * or null: "(a) [diagrams] (b) [diagrams]" answered "(a) B; (b) B" (12.7: which
 * of the pair of reaction diagrams in each figure is catalyzed) — a capital
 * letter alone, which reads as a formula (boron), names the figure's panel.
 */
export const panelLetter = (unit) => (unit.label && !unit.partText && (unit.media || []).length && /^[A-H]\.?$/.test(String(unit.answer ?? '').trim())
  ? unit.answer.trim()[0].toLowerCase() : null);

/** Ten or more short lettered parts, each answered in a few words: the playbook's `sortbins` row. */
export const sortsIntoBins = (parts) => parts.length >= 10
  && parts.every((part) => part.label && part.answer && part.answer.split(/\s+/).length <= 6 && !/\d/.test(part.answer));

/**
 * The rows of the playbook, in the table's order: `[{ key, shape, text,
 * cites }]` — the name, the shape the table of "Exercises" gives it, the
 * row's own text under "Shape rows", and the rows that text cites ("the
 * `ordering` row"). A row the table lacks has a null `shape`; a test holds
 * the two lists to each other.
 */
const ROW_CITE = /`([a-z][a-z-]*)`(?=\s+rows?\b|\s+and\s+`[a-z][a-z-]*`\s+rows\b)/g;
export const rowsCited = (text) => [...new Set([...String(text).matchAll(ROW_CITE)].map((match) => match[1]))];
export function shapeIndex(playbook) {
  const index = new Map();
  for (const line of sectionNamed(playbook, 'Exercises', PLAYBOOK).text.split('\n')) {
    const cells = /^\| `([a-z][a-z-]*)` \| (.+) \|$/.exec(line);
    if (cells) index.set(cells[1], cells[2]);
  }
  return index;
}
export function shapeRows(playbook = readFileSync(path.join(root, PLAYBOOK), 'utf8')) {
  const parent = sectionNamed(playbook, 'Shape rows', PLAYBOOK);
  const index = shapeIndex(playbook);
  return sections(playbook)
    .filter((section) => section.level === 3 && section.start > parent.start && section.end <= parent.end)
    .map((section) => {
      const key = /^`([a-z][a-z-]*)`$/.exec(section.title)?.[1] ?? section.title;
      const text = section.text.split('\n').slice(1).join('\n').trim();
      return { key, shape: index.get(key) ?? null, text, cites: rowsCited(text).filter((cited) => cited !== key) };
    });
}

/** The rows to read for a set of names: each, and every row one of them cites, in the table's order. */
export function rowsToRead(names, rows = shapeRows()) {
  const byKey = new Map(rows.map((row) => [row.key, row]));
  const wanted = new Set();
  const visit = (name) => {
    if (wanted.has(name) || !byKey.has(name)) return;
    wanted.add(name);
    byKey.get(name).cites.forEach(visit);
  };
  [...names].forEach(visit);
  return rows.filter((row) => wanted.has(row.key));
}

function main(argv) {
  const chapter = Number(argv[0]);
  const all = chapters();
  if (!Number.isInteger(chapter) || !all[chapter - 1]) {
    console.error('usage: node tools/source/chemistry-shapes.mjs <chapter 1–21> [--list] [--figures] [--rows <N.M>]');
    process.exit(2);
  }
  const list = argv.includes('--list');
  const figures = argv.includes('--figures');
  const rowsOf = argv.includes('--rows') ? argv[argv.indexOf('--rows') + 1] : null;
  const playbook = readFileSync(path.join(root, PLAYBOOK), 'utf8');
  const allRows = shapeRows(playbook);
  const known = new Set(allRows.map((row) => row.key));
  const bySection = new Map();
  const figureLines = [];
  const SHAPES = ['number', 'formula', 'condensed', 'nuclear', 'equation', 'equation+', 'configuration', 'ordering', 'quantum-numbers', 'rate-law', 'mass-action', 'subshell', 'words', 'sentence', 'drawing', 'cell-schematic'];
  const flags = [];
  const notes = [];
  const reading = [];
  console.log(`Chapter ${chapter}, ${all[chapter - 1].title}: keyed answers by shape (one row per section; parts counted)`);
  console.log(['section', 'module', ...SHAPES, 'unkeyed'].join('\t'));
  all[chapter - 1].modules.forEach((moduleId, index) => {
    const file = path.join(bundle, 'modules', moduleId, 'index.cnxml');
    if (index === 0 || !existsSync(file)) return;
    const counts = Object.fromEntries([...SHAPES, 'unkeyed', 'hybridization', 'graph'].map((shape) => [shape, 0]));
    const lines = [];
    const named = new Map();
    const units = keyedUnits(readFileSync(file, 'utf8'));
    const groups = Map.groupBy(units.filter((unit) => unit.keyed), (unit) => unit.group);
    for (const unit of units) {
      if (!unit.keyed) { counts.unkeyed += 1; continue; }
      // One of a closed set (keyed-units `closedSet`): the parts are the options.
      const read = unit.choices ? { shape: 'words', rows: ['lettered-choice', 'lone-letter'], component: `one multiplechoice whose options are the stem's lettered parts (${unit.choices.length}), keyed (${unit.chosen})` }
        : panelLetter(unit) ? { shape: 'words', rows: ['closed-set'], component: `multiplechoice over the figure's panels, (a), (b), keyed (${panelLetter(unit)}) — the source's capital ${unit.answer.trim()} names the panel, not an element` }
          : shapeOf(unit.answer, unit.stem);
      counts[read.shape] += 1;
      if (HYBRIDIZATION.test(unit.answer)) counts.hybridization += 1;
      if (/\d/.test(unit.answer) && READS_A_GRAPH.test(unit.stem || '')) counts.graph += 1;
      const answer = unit.answer.replace(/\s+/g, ' ').trim();
      const imageOnly = unit.label && !unit.partText && (unit.media || []).length;
      const unitRows = rowsFor(unit, read);
      if (sortsIntoBins(groups.get(unit.group) || [])) unitRows.push('sortbins');
      for (const name of unitRows) {
        if (!known.has(name)) throw new Error(`"${name}" is no row of ${PLAYBOOK} "Shape rows"`);
        named.set(name, [...(named.get(name) || []), unit.id]);
      }
      lines.push(`  ${unit.id}\t${read.shape}\t${answer.slice(0, 90) || '(an image)'}\t→ ${read.component}${imageOnly ? ' — the part is only an image' : ''}\t[rows: ${unitRows.join(', ')}]`);
      if (read.flag) flags.push(`${chapter}.${index} ${moduleId} ${unit.id}: ${read.flag}\n    ${answer.slice(0, 160)}`);
      const where = `${chapter}.${index} ${moduleId} ${unit.id}`;
      if (figures) figureLines.push(...figureRows(unit).map((row) => ({ where, ...row })));
      // What the source gates need the page, or the parent, to do for this unit.
      if (imageOnly) {
        notes.push(`${where}: the part is only an image (${unit.media.join(', ')}) — its item sits under that mediafigure and says "the figure above"; the gates tell the parts apart by the figure`);
      }
      if (unit.label && unit.answered === false) {
        notes.push(`${where}: the solution prints no part (${unit.label}) — unkeyed inside a keyed exercise; the gates still expect it (rule on it: playbook "What is still open")`);
      } else if (unit.label && !answer) {
        notes.push(`${where}: the answer is only an image — a selfcheck with the figure as its model answer (playbook "Figures")`);
      }
      if (!unit.label && sequentialParts(unit.answer, { answer: true })) {
        notes.push(`${where}: a lettered answer under a stem with no parts — the parts are in the exercise or table the stem refers to; restate each datum (playbook "Stems")\n    ${unit.stem.slice(0, 140)}`);
      }
    }
    console.log([`${chapter}.${index}`, moduleId, ...SHAPES.map((shape) => counts[shape]), counts.unkeyed].join('\t'));
    if (list) console.log(lines.join('\n'));
    const toRead = rowsToRead(named.keys(), allRows);
    const forms = formSections(counts, toRead);
    bySection.set(`${chapter}.${index}`, { moduleId, named, toRead });
    const onDemand = forms.reduce((sum, heading) => sum + countWords(sectionNamed(playbook, heading, PLAYBOOK).text), 0)
      + toRead.reduce((sum, row) => sum + countWords(row.text), 0);
    reading.push(`${chapter}.${index}\tforms: ${forms.join('; ') || 'none'}\n\trows: ${toRead.map((row) => row.key).join(', ') || 'none'}\n\t(${onDemand.toLocaleString('en-US')} words on demand)`);
  });
  if (rowsOf !== null) {
    const section = bySection.get(rowsOf);
    if (!section) throw new Error(`--rows takes a section of this chapter (${[...bySection.keys()].join(', ')})`);
    printRows(rowsOf, section);
    return;
  }
  console.log(`\nReading list — what each section's author opens on demand: the form sections of playbook "Graded items" and the rows of "Shape rows" (a first reading: the parent adds one a ruling calls for; \`--rows <N.M>\` prints a section's rows whole):\n${reading.join('\n')}`);
  console.log(flags.length
    ? `\nFlags — rule on each before the wave (a source defect, or a shape the forms do not read):\n${flags.join('\n')}`
    : '\nNo flags: every keyed formula reads and every keyed equation balances.');
  if (notes.length) console.log(`\nNotes — units the page must shape for the source gates:\n${notes.join('\n')}`);
  if (figures) printFigureRows(figureLines);
}

/** --rows: a section's rows of the playbook, each under its shape, with the keyed units that call for it. */
function printRows(sectionNumber, { moduleId, named, toRead }) {
  const words = toRead.reduce((sum, row) => sum + countWords(row.text), 0);
  console.log(`Section ${sectionNumber} (${moduleId}): ${toRead.length} rows of ${PLAYBOOK} "Shape rows", ${words.toLocaleString('en-US')} words.`);
  console.log('A first reading: where a keyed answer fits another shape of the table in "Exercises", read that row too and say so in your report.');
  for (const row of toRead) {
    const units = named.get(row.key) || [];
    const why = units.length ? `${units.length} keyed unit(s): ${units.slice(0, 4).join(', ')}${units.length > 4 ? ', …' : ''}` : 'cited by a row above or below';
    console.log(`\n=== \`${row.key}\` — the keyed answer is ${row.shape ?? '(no shape in the table)'}\n    [${why}]\n\n${row.text}`);
  }
}

/** The --figures section: one row per numeric key, then the tally. */
function printFigureRows(rows) {
  console.log('\nFigure counts and signs — rule on every flagged row before the wave (a screen: a flag is a question, not a defect). A pH, pOH or pK key is screened by decimal places (the logarithm rule), and a pH the stem prints counts its places as figures:');
  console.log(['where', 'key', 'figures', 'data (fewest)', 'sign', 'heat', 'flags'].join('\t'));
  for (const row of rows) {
    const data = row.data ? `${row.data.figures} (${row.data.printed})` : '–';
    console.log([row.where, row.key, row.figures, data, row.sign, row.heat, row.flags.join(' '), row.sentence ? '(read from a sentence answer)' : ''].join('\t').trimEnd());
  }
  const count = (flag) => rows.filter((row) => row.flags.includes(flag)).length;
  console.log(`${rows.length} rows (${rows.filter((row) => row.logarithm).length} logarithms, screened by decimal places — "N dp" — against the data's figures, temperatures left out); flagged: figures ${count('figures')}, places ${count('places')}, zeros ${count('zeros')}, sign ${count('sign')}; ${rows.filter((row) => row.flags.length).length} rows carry a flag.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(`chemistry-shapes: ${error.message}`);
    process.exit(2);
  }
}
