/**
 * The --figures screen of chemistry-shapes.mjs: every numeric source key
 * beside the figures its stem's data carry and the heat its question asks,
 * before the wave. Fixtures are chapter 5's stems, the run whose hand-made
 * candidate list named 4 of the 13 keys that later moved
 * (docs/briefs/chemistry/run.md, "The run facts screen EVERY numeric key").
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { FORM_SECTIONS, chapters, figureRows, formSections, quantitySplit, rowsCited, rowsFor, rowsToRead, shapeIndex, shapeOf, shapeRows, sortsIntoBins, stemData, twoValues, unitPart } from './chemistry-shapes.mjs';
import { sectionNamed, sections } from '../build/corpus-words.mjs';
import { keyedUnits, twoUnitAnswer } from '../lib/keyed-units.mjs';

const unit = (stem, answer) => ({ keyed: true, stem, answer });
const BENZENE = 'When 0.963 g of benzene, C 6 H 6 , is burned in a bomb calorimeter, the temperature of the calorimeter increases by 8.39 °C. The bomb has a heat capacity of 784 J/°C and is submerged in 925 mL of water.';

test('the benzene key, −39.0 kJ under "How much heat was produced", flags sign', () => {
  const [row] = figureRows(unit(`${BENZENE} How much heat was produced by the combustion of the benzene sample?`, '−39.0 kJ'));
  assert.equal(row.key, '−39.0');
  assert.equal(row.sign, '−');
  assert.equal(row.heat, 'amount');
  assert.deepEqual(row.flags, ['sign']);
  // The source prints it as q with its working, a sentence answer: still read.
  const [printed] = figureRows(unit(`${BENZENE} How much heat was produced by the combustion of the benzene sample?`, 'q _rx = –39.0 kJ (the reaction produced 39.0 kJ of heat)'));
  assert.equal(printed.key, '–39.0');
  assert.deepEqual(printed.flags, ['sign']);
});

test('a negative key under a signed ask, and a positive key under an amount, do not flag sign', () => {
  const [signed] = figureRows(unit(`${BENZENE} How much heat is involved in the reaction?`, '−39.0 kJ'));
  assert.equal(signed.heat, 'signed');
  assert.deepEqual(signed.flags, []);
  const [amount] = figureRows(unit(`${BENZENE} How much heat was produced by the combustion of the benzene sample?`, '39.0 kJ'));
  assert.equal(amount.sign, '+');
  assert.deepEqual(amount.flags, []);
});

test('a key with more figures than the fewest datum flags figures; one with as many does not', () => {
  const stem = 'Calculate the heat capacity, in joules and in calories per degree, of the following: 45.8 g of nitrogen gas';
  const [joules, calories] = figureRows(unit(stem, '47.6 J/°C; 11.38 cal °C^{−1}'));
  assert.deepEqual([joules.key, joules.figures, joules.flags], ['47.6', '3', []]);
  assert.deepEqual([calories.key, calories.figures, calories.flags], ['11.38', '4', ['figures']]);
  assert.deepEqual(calories.data, { figures: 3, printed: '45.8' });
});

test('a multi-quantity answer is one row per numeral, in order', () => {
  const rows = figureRows(unit('How much heat, in joules and in calories, is required to heat a 28.4-g (1-oz) ice cube from −23.0 °C to −1.0 °C?', '1310 J; 313 cal'));
  assert.deepEqual(rows.map((row) => row.key), ['1310', '313']);
});

test('a key whose trailing zeros make its count ambiguous flags zeros, never figures', () => {
  const [row] = figureRows(unit('Calculate the enthalpy of combustion of butane, C 4 H 10 ( g ) for the formation of H 2 O( g ) and CO 2 ( g ). The enthalpy of formation of butane is −126 kJ/mol.', '−2660 kJ mol^{−1}'));
  assert.equal(row.figures, '3–4');
  assert.equal(row.ambiguous, true);
  assert.deepEqual(row.flags, ['zeros']);
});

test('a stem with no measured data has no minimum and flags no figures', () => {
  const [row] = figureRows(unit('Calculate the enthalpy of solution (Δ H for the dissolution) per mole of CaCl 2 (refer to ).', '81 kJ mol^{−1}'));
  assert.equal(row.data, null);
  assert.deepEqual(row.flags, []);
  // "exactly 1 mole" is a count the question fixes, not a measurement.
  const [manganese] = figureRows(unit('How many kilojoules of heat will be released when exactly 1 mole of manganese, Mn, is burned to form Mn 3 O 4 ( s ) at standard state conditions?', '459.6 kJ'));
  assert.equal(manganese.data, null);
  assert.equal(manganese.heat, 'amount');
  assert.deepEqual(manganese.flags, []);
});

test('the stem data: decimals, scientific notation, and integers followed by a unit; not counts, labels, or "exactly"', () => {
  const read = (stem) => stemData(stem).map((datum) => `${datum.printed}:${datum.figures}`);
  // An integer's trailing zeros are counted; a formula's subscripts are no data.
  assert.deepEqual(read('The addition of 3.15 g of Ba(OH) 2 ·8H 2 O to a solution of 1.52 g of NH 4 SCN in 100 g of water'), ['3.15:3', '1.52:3', '100:3']);
  // A flattened power of ten ("10 5") is read whole.
  assert.deepEqual(read('that of gasoline, 1.28 × 10 5 kJ/gal'), ['1.28 × 10^{5}:3']);
  // A 1 (a per-one statement or a definition), a count of moles, and "exactly N" are left out.
  assert.deepEqual(read('less than 1 Calorie per can; 2 moles of NO; exactly 2240 lb; Example 5.3; 4.00 moles'), ['4.00:3']);
  // Potassium is not a kelvin.
  assert.deepEqual(read('2 K [ Ag ( CN ) 2 ] ( a q ) at 298 K'), ['298:3']);
});

test('a change of temperature the stem prints is a datum with the figures its last place gives', () => {
  const stem = 'When a 0.740-g sample of trinitrotoluene (TNT), C 7 H 5 N 2 O 6 , is burned in a bomb calorimeter, the temperature increases from 23.4 °C to 26.9 °C. The heat capacity of the calorimeter is 534 J/°C, and it contains 675 mL of water. How much heat was produced by the combustion of the TNT sample?';
  const [row] = figureRows(unit(stem, '11.7 kJ'));
  assert.deepEqual(row.data, { figures: 2, printed: '23.4 → 26.9' });
  assert.deepEqual(row.flags, ['figures']);
  // Two temperatures not joined by "to" are no change.
  const steam = stemData('What mass of water will provide the same amount of heat when cooled from 95.0 to 35.0 °C, as the heat provided when 100 g of steam is cooled from 110 °C to 100 °C?');
  assert.deepEqual(steam.filter((datum) => datum.printed.includes('→')).map((datum) => `${datum.printed}:${datum.figures}`), ['95.0 → 35.0:3', '110 → 100:2']);
});

test('a key a sentence answer states is read; a unit with no numeric key has no row', () => {
  const [copper] = figureRows(unit('A 248-g piece of copper is dropped into 390 mL of water at 22.6 °C. The final temperature of the water was measured as 39.9 °C. Calculate the initial temperature of the piece of copper.', 'The initial temperature of the copper was 335.6 °C.'));
  assert.deepEqual([copper.key, copper.sentence, copper.flags], ['335.6', true, ['figures']]);
  assert.deepEqual(figureRows(unit('What is the identity of the metal?', 'Copper is a likely candidate.')), []);
  assert.deepEqual(figureRows({ keyed: false, stem: 'How much heat is produced?', answer: '' }), []);
});

// The reading list (docs/briefs/consolidate.md): an author opens only the
// form sections of the playbook's "Graded items" that the section's keyed
// shapes call for, so every name the tool prints must be a heading there.
test('the reading list names a form section for each shape that needs one, and none for a section of sentences', () => {
  assert.deepEqual(formSections({ number: 3 }), ['Measured quantities']);
  assert.deepEqual(formSections({ formula: 1, 'quantum-numbers': 2 }), ['Formulas and equations', 'Sets of quantum numbers']);
  assert.deepEqual(formSections({ 'equation+': 1 }), ['Measured quantities', 'Formulas and equations']);
  assert.deepEqual(formSections({ subshell: 1, hybridization: 1, graph: 1 }), ['Graph readings', 'Electron configurations and orderings', 'Hybridization labels']);
  assert.deepEqual(formSections({ words: 4, sentence: 9, drawing: 1 }), []);
});

test('every form section the reading list can name is one heading under "Graded items" of the playbook', () => {
  const playbook = readFileSync(new URL('../../docs/subjects/chemistry.md', import.meta.url), 'utf8');
  const graded = sectionNamed(playbook, 'Graded items', 'docs/subjects/chemistry.md');
  const forms = sections(graded.text).filter((section) => section.level === 3).map((section) => section.title);
  for (const { heading } of FORM_SECTIONS) {
    assert.equal(forms.filter((title) => title.startsWith(heading)).length, 1, `"${heading}" opens exactly one ### heading under "Graded items"`);
  }
  // And the other way: a form section added to the playbook is one the tool can name.
  for (const title of forms) {
    assert.ok(FORM_SECTIONS.some(({ heading }) => title.startsWith(heading)), `the playbook's form section "${title}" is in FORM_SECTIONS, or no author is ever told to read it`);
  }
});

// The shape rows (docs/briefs/consolidate.md): every author reads the table
// of shapes in the playbook's "Exercises" whole, and reads a shape's row under
// "Shape rows" only when the section keys it. So the table and the rows must
// be one list, every row a tool or a document names must exist, and a row
// that leans on another must bring it along.
const PLAYBOOK = readFileSync(new URL('../../docs/subjects/chemistry.md', import.meta.url), 'utf8');

test('the table of shapes in "Exercises" and the rows under "Shape rows" are one list, in one order', () => {
  const index = [...shapeIndex(PLAYBOOK).keys()];
  const rows = shapeRows(PLAYBOOK);
  assert.ok(index.length >= 70, `the table's rows are read (${index.length})`);
  assert.deepEqual(rows.map((row) => row.key), index, 'each shape of the table has its row under "Shape rows", in the table\'s order, and no row lacks a shape');
  assert.equal(new Set(index).size, index.length, 'no row name is used twice');
  for (const row of rows) {
    assert.match(row.key, /^[a-z][a-z-]*$/, `"${row.key}" is a row name: lower-case words joined by hyphens, in backticks in its heading`);
    assert.ok(row.shape, `the row \`${row.key}\` has a shape in the table`);
    assert.ok(row.text.length > 20, `the row \`${row.key}\` says what to build`);
  }
});

test('every row a document cites by name is a row of the playbook', () => {
  const known = new Set(shapeIndex(PLAYBOOK).keys());
  const documents = ['docs/subjects/chemistry.md', 'docs/briefs/chemistry/author.md', 'docs/briefs/chemistry/checker.md', 'docs/briefs/chemistry/run.md',
    'docs/briefs/chemistry/run-facts-template.md', 'docs/briefs/chemistry/kc-run.md', 'docs/knowledge-check-playbook-chemistry.md', 'docs/re-review/README.md'];
  let cited = 0;
  for (const name of documents) {
    for (const row of rowsCited(readFileSync(new URL(`../../${name}`, import.meta.url), 'utf8'))) {
      cited += 1;
      assert.ok(known.has(row), `${name} cites the \`${row}\` row, which the playbook's table does not have`);
    }
  }
  assert.ok(cited >= 12, `the citations are read (${cited})`);
  // No row is cited by the position it had in the old table.
  const rowsText = sectionNamed(PLAYBOOK, 'Shape rows', 'docs/subjects/chemistry.md').text;
  assert.doesNotMatch(rowsText, /\b(?:the|two) rows? (?:above|below|after it)\b/i, 'a row read on its own cites another row by name, never as "the row above"');
});

test('every row the tool can name for a keyed unit is a row of the playbook', () => {
  const known = new Set(shapeIndex(PLAYBOOK).keys());
  const source = readFileSync(new URL('./chemistry-shapes.mjs', import.meta.url), 'utf8');
  const named = new Set();
  for (const [, list] of source.matchAll(/\brows: (.*?)(?:, component:|$)/gm)) for (const [, name] of list.matchAll(/'([a-z][a-z-]*)'/g)) named.add(name);
  for (const [, list] of source.matchAll(/\badd\(([^)\n]*)\)/g)) for (const [, name] of list.matchAll(/'([a-z][a-z-]*)'/g)) named.add(name);
  for (const [, name] of source.matchAll(/unitRows\.push\('([a-z-]+)'\)/g)) named.add(name);
  assert.ok(named.size >= 45, `the tool's row names are read (${named.size})`);
  for (const name of named) assert.ok(known.has(name), `chemistry-shapes.mjs names the row "${name}", which the playbook's table does not have`);
});

test('a row brings the rows it cites, in the table\'s order', () => {
  const keys = (names) => rowsToRead(names, shapeRows(PLAYBOOK)).map((row) => row.key);
  assert.deepEqual(keys(['comma-ordering']), ['ordering', 'comma-ordering']);
  assert.deepEqual(keys(['yes-or-no']), ['choice-with-reason', 'yes-or-no']);
  assert.deepEqual(keys(['oxidation-states-and-formal-charges']), ['oxidation-state', 'formal-charge', 'oxidation-states-and-formal-charges']);
  assert.deepEqual(keys(['two-geometries']), ['geometry', 'two-geometries']);
  assert.deepEqual(keys(['number', 'explanation']), ['number', 'explanation']);
  assert.deepEqual(keys(['no-such-row']), []);
});

test('the rows of a keyed unit: what the answer\'s shape gives, and what its stem and its unit add', () => {
  const rows = (stem, answer, extra = {}) => rowsFor({ keyed: true, stem, answer, ...extra }).sort();
  assert.deepEqual(rows('What is the density of the liquid?', '0.789 g/mL'), ['number']);
  assert.deepEqual(rows('How many significant figures are in 0.0450?', '3'), ['count', 'number']);
  // An exact zero from counts, bare or at the end of a chain (16.2): the `count` row; a value that only ends in a zero is none.
  assert.deepEqual(rows('What is the change in entropy for the process?', '0 J/K'), ['count', 'number']);
  assert.ok(rows('Determine the entropy change.', 'There are four initial microstates and four final microstates. Δ S = k ln ( W f )/( W i ) = 1.38 × 10^{−23} J/K × ln ( 4 )/( 4 ) = 0').includes('count'));
  assert.ok(!rows('What is the change in entropy?', 'Δ S = 1.38 × 10^{−23} J/K × ln ( 4 )/( 1 ) = 1.91 × 10^{−23} J/K').includes('count'));
  assert.ok(!rows('What is the mass?', '10 g').includes('count'));
  assert.ok(!rows('What is the pH?', 'pH = 0.50').includes('count'));
  // A probability the answer prints as a fraction (16.2): the `probability` row; a fraction under another ask is none.
  assert.ok(rows('What is the probability of having all the particles in only one of the two boxes?', 'The probability for all the particles to be on one side is ( 1 )/( 32 ) .').includes('probability'));
  assert.ok(!rows('What is the entropy change?', 'Δ S = k ln ( 4 )/( 1 )').includes('probability'));
  // A number a sentence states is still a numeric key (13.2: "K _c = 4.3").
  assert.ok(rows('What is the value of the equilibrium constant?', 'K _c = 4.3').includes('number'));
  // "Only (b)" reaches each part as a yes or a no (keyed-units `namedParts`).
  assert.deepEqual(rows('Which of the following will increase the percent of ammonia? adding HCl', 'yes — the source answers "Only (b)"', { label: 'b' }), ['names-parts']);
  assert.deepEqual(rows('Is the solution acidic?', 'Yes, the pH is below 7.'), ['yes-or-no']);
  assert.ok(rows('What is the formal charge of each atom in HCl?', 'H: 0, Cl: 0').includes('formal-charge'));
  assert.ok(!rows('What is the formal charge of each atom in HCl?', 'H: 0, Cl: 0').includes('charge'), 'a formal charge is not an ion\'s charge');
  assert.ok(rows('What is the charge of the ion?', '3+').includes('charge'));
  assert.ok(rows('Predict the molecular geometry of SF 4 .', 'seesaw').includes('geometry'));
  assert.ok(rows('What is the hybridization of the selenium atom?', 'The selenium atom is sp ^{3} d hybridized.').includes('hybridization'));
  assert.ok(rows('Name the compound FeCl 3 .', 'iron(III) chloride').includes('name'));
  // A mass number before a symbol is a nuclide; a power of ten before a unit is not.
  assert.ok(rows('Write the symbol.', '^{133} Cs^{+}').includes('nuclide'));
  assert.ok(!rows('What is the rate constant?', '1.0 × 10^{3} L mol^{−1} s^{−1}').includes('nuclide'));
  assert.ok(rows('Use the graph to estimate the volume at 11.0 psi.', 'About 17–18 mL').includes('graph-reading'));
  assert.ok(rows('Draw the Lewis structure.', 'eight electrons:', { answerMedia: ['CNX_Chem_07_03_Answer'] }).includes('drawing-and-words'));
  // The shape alone still decides where it can.
  assert.deepEqual(shapeOf('Rb < Li < N < F').rows, ['ordering']);
  assert.deepEqual(shapeOf('').rows, ['drawing']);
});

test('ten or more short lettered parts are a sort into bins; fewer, or parts answered with numbers, are not', () => {
  const part = (answer, index) => ({ label: String.fromCharCode(97 + index), answer });
  assert.equal(sortsIntoBins(Array.from({ length: 10 }, (_, index) => part('metal, representative element', index))), true);
  assert.equal(sortsIntoBins(Array.from({ length: 9 }, (_, index) => part('metal', index))), false);
  assert.equal(sortsIntoBins(Array.from({ length: 10 }, (_, index) => part(`${index} protons`, index))), false);
});

test('a row the section reads brings the form section it names', () => {
  const rows = rowsToRead(['number'], shapeRows(PLAYBOOK));
  assert.deepEqual(formSections({ sentence: 4 }, rows), ['Measured quantities'], 'a number keyed inside a sentence still reads "Measured quantities"');
  assert.deepEqual(formSections({ sentence: 4 }, rowsToRead(['explanation'], shapeRows(PLAYBOOK))), []);
});

// The count (docs/briefs/consolidate.md, close-out step 3): what is read on
// demand counts for the playbook and never for the author or the checker,
// so a form section added to the playbook must be left out of both readers
// — or the number that says what an author always reads is wrong.
test('every form section, and "Shape rows", is left out of what the Chemistry author and checker are counted as reading', () => {
  const counts = JSON.parse(readFileSync(new URL('../../data/corpus-words.json', import.meta.url), 'utf8'));
  const graded = sectionNamed(PLAYBOOK, 'Graded items', 'docs/subjects/chemistry.md');
  const forms = sections(graded.text).filter((section) => section.level === 3).map((section) => section.title);
  assert.ok(forms.length >= 6, `the form sections are read (${forms.length})`);
  for (const reader of ['Chemistry section author', 'Chemistry section checker']) {
    const entry = counts.readers[reader].reads.find((read) => read.file === 'docs/subjects/chemistry.md');
    assert.ok(entry?.except, `${reader} reads the playbook less the sections it names`);
    assert.ok(entry.except.includes('Shape rows'), `${reader}: "Shape rows" is read on demand — list it in "except"`);
    for (const title of forms) {
      assert.ok(entry.except.some((name) => title.startsWith(name)), `${reader}: the form section "${title}" is read on demand — list it in "except" in data/corpus-words.json`);
    }
  }
});

test('a logarithm key is screened by its decimal places against the figures of its argument (14.2)', () => {
  const stem = 'Calculate the pH and the pOH of each of the following solutions at 25 °C for which the substances ionize completely: (a) 0.000259 M HClO 4';
  const [pH, pOH] = figureRows(unit(stem, 'pH = 3.587; pOH = 10.413'));
  assert.equal(pH.figures, '3 dp');
  assert.equal(pH.data.printed, '0.000259', 'the temperature is no argument of the log');
  assert.deepEqual(pH.flags, []);
  assert.equal(pOH.figures, '3 dp');
  assert.ok(pH.logarithm && pOH.logarithm);
  const [short] = figureRows(unit('… (d) 2.5 M KOH', 'pH = 14.4'));
  assert.deepEqual(short.flags, ['places'], 'one place from a two-figure datum');
  // The lone key of a stem that asks the pH, unlabelled.
  const [bare] = figureRows(unit('Air-saturated water has a hydronium ion concentration of 2.0 × 10 −6 M. Calculate the pH of the solution at 25 °C.', '5.70'));
  assert.equal(bare.figures, '2 dp');
  assert.deepEqual(bare.flags, []);
  // A pH the stem prints counts its places as figures; a concentration key is screened by figures.
  const [h3o] = figureRows(unit('What are the hydronium and hydroxide ion concentrations in a solution whose pH is 6.52?', '[H _3 O^{+} ] = 3.0 × 10^{−7} M; [OH^{−} ] = 3.3 × 10^{−8} M'));
  assert.equal(h3o.figures, '2');
  assert.equal(h3o.data.figures, 2);
  assert.deepEqual(h3o.flags, []);
  assert.deepEqual(stemData('Calculate the pH of 100 mL of a solution').map((datum) => datum.figures), [3], '"pH of 100 mL" is a volume');
});

// 14.5's two misreadings (December 1, 2026): a datum given approximately
// asks no estimate, and a list of concentrations answered by naming some of
// them is yes or no per member, not an explanation.
test('14.5: "approximately 0.1 M" in the stem is a datum, not a graph reading', () => {
  const stem = 'The concentration of H 2 S in a saturated aqueous solution at room temperature is approximately 0.1 M . Calculate [ H 3 O + ] , [HS − ], and [S 2− ] in the solution:';
  const answer = '[H _2 S] = 0.1 M ; [ H 3 O^{+} ] = [HS^{−} ] = 0.000094 M ; [S^{2−} ] = 1 × 10^{−19} M';
  assert.ok(!rowsFor(unit(stem, answer)).includes('graph-reading'));
  assert.ok(!rowsFor(unit('The hydronium ion concentration of vinegar is approximately 4 × 10 −3 M . What is the pOH?', '11.6')).includes('graph-reading'), '14.2');
  // The nearest sound cases: an approximate value asked, an estimate asked.
  assert.ok(rowsFor(unit('What is the approximate pH of the solution?', 'about 5')).includes('graph-reading'));
  assert.ok(rowsFor(unit('Estimate the boiling point at 0.5 atm.', '82 °C')).includes('graph-reading'));
});

test('14.5: a list of concentrations answered by naming two is one yes or no per member', () => {
  const stem = 'Which of the following concentrations would be practically equal in a calculation of the equilibrium concentrations in a 0.134- M solution of H 2 CO 3 , a diprotic acid: [ H 3 O + ] , [OH − ], [H 2 CO 3 ], [ HCO 3 − ] , [ CO 3 2− ] ? No calculations are needed to answer this question.';
  const read = shapeOf('[H _3 O^{+} ] and [ HCO 3^{−} ] are practically equal', stem);
  assert.deepEqual(read.rows, ['list-members']);
  assert.match(read.component, /yes or no\) per member the stem lists \(5\)/);
  // The nearest sound cases: a species the list lacks, an answer that explains.
  assert.deepEqual(shapeOf('[H _3 O^{+} ] and [ Na^{+} ] are practically equal', stem).rows, ['explanation']);
  assert.deepEqual(shapeOf('[H _3 O^{+} ] and [ HCO 3^{−} ] are practically equal because the second ionization is negligible and leaves both unchanged', stem).rows, ['explanation']);
});

test('an order stated among an answer\'s words, or asked by the stem, brings the `ordering` row (14.3, 10.1)', () => {
  const sentence = { stem: 'Rank the compounds in each of the following groups in order of increasing acidity or basicity, as indicated, and explain the order you assign. acidity: NaHSO₃, NaHSeO₃, NaHSO₄', answer: 'NaHSeO _3 < NaHSO _3 < NaHSO _4 ; in polyoxy acids, the more electronegative central element—S, in this case—forms the stronger acid.' };
  assert.ok(rowsFor(sentence).includes('ordering'), 'an ordering and its reason');
  assert.ok(rowsFor({ stem: 'Which is larger?', answer: 'HF > HCl > HBr, since the bond weakens down the group.' }).includes('ordering'), 'a > chain');
  assert.ok(rowsFor({ stem: 'Arrange the following in order of increasing boiling point: CH₄, C₂H₆, C₃H₈.', answer: 'The boiling point rises with molar mass.' }).includes('ordering'), 'the stem asks an order');
  assert.ok(!rowsFor({ stem: 'What is the pH of the solution?', answer: 'pH = 3.2, where [H₃O⁺]<[OH⁻] is false.' }).includes('ordering'), 'a comparison with no spaces round its sign is no ordering');
  assert.ok(!rowsFor({ stem: 'Calculate the mass.', answer: '4.2 g' }).includes('ordering'));
});

/*
 * The `two-units` row holds a rule every author once read under "Stems":
 * one fill-in per unit a part asks, and one item for a value printed twice.
 * It is read on demand, so the reading list must name it wherever an answer
 * prints two values — joined by a semicolon, a comma, "and", "or", a
 * parenthesis, or "=".
 */
test('a comma pair is two quantities, each read: the `two-units` row, and both keys screened (3.4, 1.6)', () => {
  const ppm = unit('A 50.0-g sample of industrial wastewater was determined to contain 0.48 mg of mercury. Express the mercury concentration of the wastewater in ppm and ppb units.', '9.6 ppm, 9600 ppb');
  const read = shapeOf(ppm.answer, ppm.stem);
  assert.equal(read.shape, 'number');
  assert.equal(read.quantities, 2);
  assert.match(read.component, /one fillin per quantity \(2\)/);
  assert.ok(rowsFor(ppm).includes('two-units'));
  assert.deepEqual(figureRows(ppm).map((row) => row.key), ['9.6', '9600'], 'the second key is screened too');
  for (const answer of ['5371 °F, 3239 K', '−23 °C, 250 K', '−33.4 °C, 239.8 K', '354.07 K, 177.66 °F', '10 °C, 280 K']) {
    assert.equal(shapeOf(answer).quantities, 2, answer);
    assert.ok(rowsFor(unit('Convert the temperature into the two other scales.', answer)).includes('two-units'), answer);
  }
  // A thousands comma is no break, a comma before a number is.
  assert.deepEqual(quantitySplit('141 atm, 107,000 torr, 14,300 kPa'), ['141 atm', '107,000 torr', '14,300 kPa']);
  assert.deepEqual(quantitySplit('12.1% C, 16.1% O, 71.79% Cl'), ['12.1% C', '16.1% O', '71.79% Cl']);
  assert.equal(shapeOf('16.31 mol BaO _2 , 2762 g BaO _2').quantities, 2, 'a formula after each unit (4.3)');
  // The nearest sound cases: a locant is no number, a change in x no quantity, a label no value.
  assert.deepEqual(quantitySplit('2,2,3-trimethylpentane, 2,3,4-trimethylpentane, and 2,3,3-trimethylpentane:'), ['2,2,3-trimethylpentane, 2,3,4-trimethylpentane, and 2,3,3-trimethylpentane:']);
  assert.equal(shapeOf('2,2,3-trimethylpentane, 2,3,4-trimethylpentane, and 2,3,3-trimethylpentane:').shape, 'drawing');
  assert.equal(shapeOf('4 x , 7 x , −4 x , −6 x or −4 x , −7 x , 4 x , 6 x').shape, 'sentence');
  assert.equal(shapeOf('standard cell potential: 1.50 V, spontaneous').quantities, undefined);
  assert.deepEqual(rowsFor(unit('What is the density of the liquid?', '0.789 g/mL')), ['number']);
});

test('one value printed twice brings the `two-units` row: "or", a parenthesis, an opening "="', () => {
  const listed = (answer, stem = 'Calculate the quantity.') => rowsFor(unit(stem, answer)).includes('two-units');
  assert.ok(listed('41,360 J/mol or 41.4 kJ/mol'), '10.3');
  assert.ok(listed('1.81 × 10^{8} h or 7.6 × 10^{6} day'), '12.5');
  assert.ok(listed('1.1 × 10^{5} J mol^{−1} or 110 kJ mol^{−1}'), '12.5, a unit of two words');
  assert.ok(listed('7.25 × 10^{−3} in 100.0 mL or 0.0725 g/L'), '11.3');
  assert.ok(listed('( ( 1 )/( 2 ) )^{0.04} = 0.973 or 97.3%'), '21.3');
  assert.ok(listed('1.34 × 10^{3} kJ, or 1.34 kJ; assume no heat is absorbed by the calorimeter, no heat is exchanged between the calorimeter and its surroundings, and that the specific heat and mass of the solution are the same as those for water'), '5.2, before a long sentence');
  assert.ok(listed('1.235 × 10^{6} g (1235 kg)'), '3.1');
  assert.ok(listed('37 g (0.27 mol)'), '14.6');
  assert.ok(listed('0.353 m = 35.3 cm'), '6.1');
  assert.ok(listed('62.6 in (about 5 ft 3 in.) and 101 lb'), '1.6, "and"');
  assert.ok(listed('37.0 mol H _2 SO _4 , 3.63 × 10^{3} g H _2 SO _4'), '3.3, which the shape reads as a sentence');
  // A word before the second value, and a pair in one piece of a longer answer.
  assert.ok(listed('0.865 servings, or about 1 serving.'), '3.1');
  assert.ok(listed('about 3350 years ago, or approximately 1340 BC'), '21.3');
  assert.ok(listed('rate = k ; k = 2.0 × 10^{−2} mol L^{−1} h^{−1} (about 0.9 g L^{−1} h^{−1} for the average male); The reaction is zero order.'), '12.3');
  assert.ok(listed('Al^{3+} ( a q ) + 3 e^{−} ⟶ Al ( s ) ; 0.0777 mol Al = 2.10 g Al.'), '17.7');
  // A lettered part that is only a unit of the sentence (21.6); a part that names a condition is none.
  const part = (partText, answer) => ({ keyed: true, label: 'a', stem: 'What is the quantity', partText, answer });
  assert.ok(rowsFor(part('in Bq and', '3.56 × 10^{11} Bq')).includes('two-units'));
  assert.ok(rowsFor(part('in Ci?', '9.62 Ci')).includes('two-units'));
  assert.ok(!unitPart(part('in pure water', '1.2 × 10^{−3} M')));
  assert.ok(!unitPart(part('mm Hg', '623 mm Hg')), '9.1, whose parts are the lettered-part rule\'s');
  // The nearest sound cases.
  assert.ok(!listed('P H 2 O = 3.64 × 10^{−3} atm'), 'a label\'s "=" (13.4)');
  assert.ok(!listed('instantaneous rate, 15 s = 0.023 mol L^{−1} s^{−1}'), 'a time in a label (12.1)');
  assert.ok(!listed('313 K (accepted value 319 K)'), 'a value the parenthesis introduces in words (16.4)');
  assert.ok(!listed('−2 x , 3 x'), 'a row of changes in x (13.4)');
  assert.ok(!twoValues('The standard free energy change is 4.84 kJ/mol . When reactants and products are in their standard states (1 bar or 1 atm), Q = 1.'), '"or" deep in an explanation (16.4)');
  assert.ok(!twoValues('The 3 d and 4 s orbitals are close in energy, so an electron moves from one to the other and the configuration is an exception to the order of filling'), 'a pair in a sentence that explains');
  assert.ok(!twoValues('The enthalpy change of the indicated reaction is for exactly 1 mol HCL and 1 mol NaOH; the heat in the example is produced by 0.0500 mol HCl and 0.0500 mol NaOH.'), 'a pair in one piece of an explanation (5.3)');
  assert.ok(!listed('4.2 g'));
});

test('every part the source gates hold to two units, and every page that has met the form, lists the `two-units` row', { skip: !existsSync(new URL('../../sources/openstax/osbooks-chemistry-bundle/modules', import.meta.url)) && 'the chemistry bundle is not checked out' }, () => {
  const modules = new URL('../../sources/openstax/osbooks-chemistry-bundle/modules/', import.meta.url);
  const listing = new Map();
  let held = 0;
  chapters().forEach((chapter, c) => chapter.modules.forEach((moduleId, index) => {
    const file = new URL(`${moduleId}/index.cnxml`, modules);
    if (index === 0 || !existsSync(file)) return;
    for (const keyed of keyedUnits(readFileSync(file, 'utf8'))) {
      if (!keyed.keyed || keyed.choices) continue;
      const lists = rowsFor(keyed).includes('two-units');
      if (lists) listing.set(`${c + 1}.${index}`, (listing.get(`${c + 1}.${index}`) || 0) + 1);
      if (twoUnitAnswer(keyed.answer, keyed.stem).length) {
        held += 1;
        assert.ok(lists, `${c + 1}.${index} ${keyed.id}: the gates require one item per unit of ${JSON.stringify(keyed.answer)}, and the reading list does not name the row that says so`);
      }
    }
  }));
  assert.ok(held >= 3, `the gates' two-unit parts are read (${held})`);
  // The pairs of each finished page, by how they are joined: 1.6 (two with a
  // semicolon, five with a comma, one with "and"), 3.4 (a comma), 5.1 (three
  // with a semicolon), 10.3 ("or", a parenthesis), 12.5 (two with "or").
  for (const [section, least] of [['1.6', 8], ['3.1', 2], ['3.3', 4], ['3.4', 1], ['4.3', 12], ['5.1', 3], ['10.3', 2], ['11.3', 1], ['12.5', 2], ['17.7', 1], ['21.3', 2], ['21.6', 2]]) {
    assert.ok((listing.get(section) || 0) >= least, `${section} lists the row for ${listing.get(section) || 0} keyed units, of at least ${least}`);
  }
});

// The five misreadings of chapter 17 (December 3, 2026), each from the source's own text.
test('chapter 17: a role answer opening "Species oxidized" reads the role row', () => {
  const stem = 'Identify the oxidant and reductant in each reaction of the previous exercise. Al ( s ) + Zr 4+ ( a q ) ⟶ Al 3+ ( a q ) + Zr ( s )';
  const rows = rowsFor({ keyed: true, stem, answer: 'Species oxidized = reducing agent: Al( s ); Species reduced = oxidizing agent: Zr^{4+} ( aq )', label: 'a' });
  assert.ok(rows.includes('role'), rows.join(', '));
  assert.ok(rowsFor({ keyed: true, stem, answer: 'Oxidized = reducing agent: SO 3^{2−}; reduced = oxidizing agent: Cu(OH) _2', label: 'a' }).includes('role'), '17.1 still');
});

test('chapter 17: amounts-per-part reads an amount, not an equation\'s coefficient or a formula\'s subscript', () => {
  const refersStem = 'Balance each reaction below. (a) …';
  const rows = (answer) => rowsFor({ keyed: true, stem: 'Identify the oxidant and reductant in each reaction of the previous exercise.', answer, label: 'b', refersStem });
  assert.ok(!rows('2 Ag^{+} ( a q ) + Ni ( s ) ⟶ Ni^{2+} ( a q ) + 2Ag ( s )').includes('amounts-per-part'), 'a coefficient');
  assert.ok(!rows('Oxidized: Al; reduced: Cr 2 O 7^{2−}; oxidizing agent: Cr 2 O 7^{2−}; reducing agent: Al').includes('amounts-per-part'), 'a formula');
  assert.ok(!rows('Species oxidized = reducing agent: MnO _2 ( s ); Species reduced = oxidizing agent: ClO 3^{−} ( aq )').includes('amounts-per-part'), 'a subscript');
  assert.ok(rows('0.435 mol Na, 0.217 mol Cl _2 , 15.4 g Cl _2').includes('amounts-per-part'), '4.3\'s amounts');
  assert.ok(rows('mass Ca = 69.1 g mass Cl 2 = 122 g').includes('amounts-per-part'), '17.7\'s masses');
  assert.ok(rows('1665 mol CO _2 , 73.3 kg CO _2').includes('amounts-per-part'), 'an integer before its unit');
});

test('chapter 17: a comparison chained through a number orders nothing', () => {
  const stem = 'Why is it not possible for hydroxide ion (OH⁻) to appear in either of the half-reactions or the overall equation when balancing oxidation-reduction reactions in acidic solution?';
  const answer = 'In basic solution, [OH^{−} ] > 1 × 10^{−7} M > [H^{+} ]. Hydrogen ion cannot appear as a reactant because its concentration is essentially zero.';
  assert.ok(!rowsFor({ keyed: true, stem, answer }).includes('ordering'));
  assert.ok(rowsFor({ keyed: true, stem: 'Explain.', answer: 'NaHSeO 3 < NaHSO 3 < NaHSO 4; in polyoxy acids the more electronegative central atom …' }).includes('ordering'), '14.3 still');
});

test('chapter 17: "an anode or a cathode? Explain." answered in sentences is a choice with its reason', () => {
  const stem = 'An active (metal) electrode was found to lose mass as the oxidation-reduction reaction was allowed to proceed. Was the electrode an anode or a cathode? Explain.';
  const answer = 'Active electrodes participate in the oxidation-reduction reaction. Since metals form cations, the electrode would lose mass if metal atoms in the electrode were to oxidize and go into solution. Oxidation occurs at the anode.';
  const read = shapeOf(answer, stem);
  assert.equal(read.shape, 'sentence');
  assert.ok(rowsFor({ keyed: true, stem, answer }, read).includes('choice-with-reason'));
  assert.ok(!rowsFor({ keyed: true, stem: 'Explain why the electrode loses mass.', answer }).includes('choice-with-reason'), 'no alternatives asked');
});

test('chapter 17: a cell schematic is its own shape, unflagged, and names its form (answerForm="cell", December 3, 2026)', () => {
  for (const answer of ['Mg ( s ) │ Mg^{2+} ( a q ) ║ Ni^{2+} ( a q ) │ Ni ( s )', 'Pt ( s ) │ Cu^{+} ( a q ), Cu^{2+} ( a q ) ║ Au^{3+} ( a q ) │ Au ( s )']) {
    const read = shapeOf(answer, 'Write cell schematics for the following cell reactions.');
    assert.equal(read.shape, 'cell-schematic', answer);
    assert.equal(read.flag, undefined);
    assert.ok(!read.rows.includes('nuclide') && !read.rows.includes('formula'));
    assert.match(read.component, /^textin answerForm="cell"/);
    assert.doesNotMatch(read.component, /no answer form reads it/);
  }
  assert.deepEqual(formSections({ 'cell-schematic': 1 }), ['Formulas and equations', 'Cell schematics']);
});

test('chapter 18: "Which is the stronger acid, A or B? Why?" answered with one of them and a reason is a choice with its reason (18.9, 18.11)', () => {
  const cases = [
    ['Which is the stronger acid, HClO 4 or HBrO 4 ? Why?', 'HClO _4 is the stronger acid because, in a series of oxyacids with similar formulas, the higher the electronegativity of the central atom, the stronger is the attraction.'],
    ['Which is the stronger acid, H 2 SO 4 or H 2 SeO 4 ? Why? You may wish to review the chapter on acid-base equilibria.', 'As H _2 SO _4 and H _2 SeO _4 are both oxyacids and their central atoms both have the same oxidation number, the acid strength depends on the relative electronegativity of the central atom. As sulfur is more electronegative than selenium, H _2 SO _4 is the stronger acid.'],
  ];
  for (const [stem, answer] of cases) {
    const read = shapeOf(answer, stem);
    assert.equal(read.shape, 'sentence');
    assert.ok(rowsFor({ keyed: true, stem, answer }, read).includes('choice-with-reason'), stem);
  }
  const [stem, answer] = cases[0];
  assert.ok(!rowsFor({ keyed: true, stem: 'Why is HClO 4 a stronger acid than HBrO 4 ?', answer }).includes('choice-with-reason'), 'no alternatives offered');
  assert.ok(!rowsFor({ keyed: true, stem: 'Which is the stronger acid, HClO 4 or HBrO 4 ?', answer }).includes('choice-with-reason'), 'no why asked');
  assert.ok(!rowsFor({ keyed: true, stem: stem.replace('HClO 4 or HBrO 4', 'HIO 4 or HFO 4'), answer }).includes('choice-with-reason'), 'the answer names none of the alternatives');
  assert.ok(!rowsFor({ keyed: true, stem: 'Which is the acid, HClO 4 or HBrO 4 ? Why?', answer }).includes('choice-with-reason'), 'no comparison asked');
});

// Chapter 20 (December 10, 2026): a condensed formula under a stem that asks
// one is the `condensed` shape; an organic name's locants are no number; an
// equation of condensed formulas reads and is not flagged; and the reading
// list names the form's section.
test('chapter 20: condensed formulas, organic names, and equations of condensed formulas are read', () => {
  const asks = 'Write condensed formulas and provide IUPAC names for the following compounds: isopropyl alcohol';
  const iso = shapeOf('isopropyl alcohol, 2-propanol: CH _3 CH(OH)CH _3', asks);
  assert.equal(iso.shape, 'condensed');
  assert.ok(iso.rows.includes('condensed'));
  assert.ok([...rowsFor({ answer: 'isopropyl alcohol, 2-propanol: CH _3 CH(OH)CH _3', stem: asks }, iso)].includes('name'), 'the name beside it is read');
  // A formula labelling another answer, under a stem that asks no condensed formula, is no condensed key (18.3, 11.4).
  assert.notEqual(shapeOf('(CH _3 ) _3 SiH: sp^{3} bonding about Si; the structure is tetrahedral', 'What is the hybridization of silicon in (CH₃)₃SiH?').shape, 'condensed');
  const name = shapeOf('2,2-dibromobutane', 'Give the complete IUPAC name for each of the following compounds: CH 3 CH 2 CBr 2 CH 3');
  assert.equal(name.shape, 'words');
  assert.ok(![...rowsFor({ answer: '2,2-dibromobutane', stem: 'Give the complete IUPAC name' }, name)].includes('number'), 'its locants are no number');
  assert.equal(shapeOf('1.5 mol ethanol', 'How many moles of ethanol?').shape, 'number', 'a quantity before a name is still a number');
  const equationStem = 'Write two complete, balanced equations for each of the following reactions, one using condensed formulas and one using Lewis structures.';
  for (const answer of ['CH 3 CH = CHCH 3 + H 2 O ⟶ CH 3 CH 2 CH(OH)CH 3', 'CH 3 CH 2 OH ⟶ CH 2 = CH 2 + H 2 O', 'CH 3 CH 2 CH 2 CH 2 OH + CH 3 C ( O ) OH ⟶ CH 3 C ( O ) OCH 2 CH 2 CH 2 CH 3 + H 2 O:', '2 CH 3 CH 2 COOH + CaCO 3 ⟶ ( CH 3 CH 2 COO ) 2 Ca + CO 2 + H 2 O:']) {
    const read = shapeOf(answer, equationStem);
    assert.equal(read.shape, 'equation', answer);
    assert.equal(read.flag, undefined, answer);
    assert.ok(read.rows.includes('condensed'), answer);
  }
  // 20.4's printed 37: equations annotated with each carbon's hybridization are what the stem asks, no key.
  assert.equal(shapeOf('CH _3 C H = C HCH _3 ( sp^{2} ) + Cl ⟶ CH _3 C H(Cl)H(Cl)CH _3 ( sp^{3} )', 'What change in hybridization occurs?').shape, 'sentence');
  assert.ok(FORM_SECTIONS.some(({ heading, when }) => heading === 'Condensed structural formulas' && when({ condensed: 1 }) && !when({ condensed: 0 })));
});

// Chapter 21 (December 11, 2026): a nuclear equation is the `nuclear` shape,
// no longer the "does not read" flag; a decay series is several; a stem that
// asks for the missing species is a `nuclide` formula item keyed with it; the
// flag that remains is a real defect of the source.
test('a nuclear equation is the nuclear shape, and only a real defect is flagged', async () => {
  const { shapeOf: read } = await import('./chemistry-shapes.mjs');
  const one = read('^{27}_{13} Al +^{4}_{2} He ⟶^{30}_{15} P +^{1}_{0} n', 'Write a balanced equation for the following nuclear reaction.');
  assert.equal(one.shape, 'nuclear');
  assert.deepEqual(one.rows, ['nuclear']);
  assert.equal(one.flag, undefined);
  const series = read('^{238}_{92} U ⟶^{234}_{90} Th +^{4}_{2} He ;^{234}_{90} Th ⟶^{234}_{91} Pa +^{0}_{-1} e ;^{234}_{92} U ⟶^{230}_{90} Th +^{4}_{2} He^{230}_{90} Th ⟶^{226}_{88} Ra +^{4}_{2} He', 'Write a nuclear reaction for each step.');
  assert.deepEqual([series.shape, series.rows], ['nuclear', ['nuclear', 'several-equations']]);
  assert.match(series.component, /per equation \(4\)/);
  const missing = read('^{235}_{92} U ⟶^{96}_{37} Rb +^{135}_{55} Cs + 4^{1}_{0} n', 'Complete each of the following equations by adding the missing species: 235 92 U ⟶ ? + 135 55 Cs + 4 1 0 n');
  assert.deepEqual([missing.shape, missing.rows], ['formula', ['nuclide', 'nuclear']]);
  assert.match(missing.component, /\^96_37Rb/);
  assert.match(read('^{14}_{7} C +^{1}_{0} n ⟶^{14}_{6} C +^{1}_{1} H', 'Write a balanced equation.').flag, /atomic number 7 on C/);
  assert.equal(read('^{238}_{92} U +^{2}_{1} H ⟶^{239}_{92} U +^{1}_{1} H', 'Write a balanced equation.').flag, undefined, 'the mphantom spacer gone, 21.2 (d) is sound');
  assert.match(read('^{8}_{5} B ⟶^{8}_{4} B e +^{0}_{-1} e', 'Write a balanced equation.').flag, /does not read/);
});
