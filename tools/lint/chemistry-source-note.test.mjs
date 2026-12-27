// The templates of a corrected key's Source note (chemistry-source-note.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SOURCE_NOTE_LINTS, SOURCE_NOTE_LINTS_ON, CORRECTED_KEY_CAUSES, correctedKeyNoteTemplate } from './chemistry-source-note.mjs';
import { DATA_FIGURES_NOTE } from './chemistry-readings.mjs';
import { lintLeaks } from './lints-leaks.mjs';
import { correctedKeyNotes } from '../verify/verify-source-keys.graded-notes.test.mjs';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const CHEM = 'content/physical-sciences/chemistry/17-electrochemistry/04-potential-free-energy-and-equilibrium.md';
const G = '[Appendix G](/physical-sciences/chemistry/appendices/g-standard-thermodynamic-properties-for-selected-substances/)';
const SECTION = '[Section 1.5 Measurement Uncertainty, Accuracy, and Precision](/physical-sciences/chemistry/01-essential-ideas/05-measurement-uncertainty-accuracy-and-precision/)';
const HERE = '*Source note:* the answer graded here is not the one the source prints';
const run = (note) => correctedKeyNoteTemplate(`Body.\n\n${note}\n`, []);

// One of each template, as the pages carry them.
const SOUND = [
  `${HERE}.`,
  `${HERE} for this exercise.`,
  `${HERE}; the source’s value does not follow from the stem’s data.`,
  `${HERE} for the pH at 15.0 mL of added base; the source’s value does not follow from the stem’s data.`,
  `${HERE} for the equilibrium constant; the source’s value does not follow from ${G}’s data.`,
  `*Source note:* the answer graded here, which the model answer above also shows, is not the one the source prints for the temperature; the source’s value does not follow from ${G}’s data.`,
  `${HERE} for the standard entropy change; the source’s value does not follow from the table’s data.`,
  `${HERE}; the source’s value does not follow from the stem’s and ${G}’s data.`,
  `${HERE}; the source’s value does not follow from the stem’s and the example’s data.`,
  `${HERE}; the source’s order does not follow from the figure’s data.`,
  `${HERE} for the unit of the rate constant; the source’s unit does not follow from the stem’s data.`,
  `*Source note:* the answers graded for the two items above are not the ones the source prints; the source’s values do not follow from the stem’s data.`,
  `${HERE}; the source’s value is worked from a rounded intermediate result, not from the stem’s data carried unrounded.`,
  `*Source note:* the answers graded for the pH and the pOH above are not the ones the source prints for this exercise; the source’s values are worked from a rounded intermediate result, not from ${G}’s data carried unrounded.`,
  `${HERE} for the amount of FeSO₄; the source’s printed answer is not rounded by the significant-figure rules of ${SECTION}.`,
  `${HERE} for this exercise; the source’s value answers a different quantity than the question’s words ask for.`,
  `*Source note:* the answers graded for the four items above that ask about the amount that dissolves are not the ones the source prints for this exercise; the source’s values answer a different quantity than the question’s words ask for. The source’s answer labels the second concentration with the formula of another ion.`,
  `*Source note:* the answer graded for one of the equation items of this exercise is not the one the source prints; the source’s equation does not balance.`,
  `${HERE} for this reaction; the source’s answer misprints one letter of an element symbol.`,
  `*Source note:* the answer graded for the electron-pair geometry of this molecule is not the one the source prints; the source’s answer misprints one letter of the name.`,
  // A cause no template names: the cause-free sentence, then its own sentence.
  `${HERE}. The source’s stem gives CoCl₂ a molar mass of 128.9 g/mol, which is not the compound’s.`,
  `${HERE}; the source’s value does not follow from the stem’s and the table’s data. The stem’s 88.8 atm is kept as the exercise’s data. The answer graded here follows the stem as printed.`,
];

// The wordings the book had drifted into (Chemistry 17.4, "For Derek" item 5).
const DRIFTED = [
  [`${HERE} for the base constant of HSO₃⁻; the source’s value does not follow from Appendix H’s constant.`, '14.3: a constant, an unlinked appendix'],
  [`${HERE}; the source’s value does not follow from the stem’s data and the table’s vapor pressure.`, '9.3: two homes in two phrases'],
  [`${HERE}; the source’s value does not follow from the stem’s temperature by the conversion this book uses.`, '9.5'],
  [`${HERE}; the source’s order does not follow from the electronegativity values in the periodic table of electronegativities above.`, '7.2'],
  [`${HERE} for this exercise; the source’s printed answer does not follow from the stem’s numbers, and the answer here is worked from them.`, '3.3'],
  [`${HERE} for this item; the source rounds an intermediate value before it is used in the next step, as in this section’s examples, and the answer graded here is worked with the digits carried.`, '4.5: the rounded intermediate, second form'],
  [`${HERE} for this exercise; the source works it from the example’s heat after rounding that heat, where the graded answer carries it unrounded.`, '5.3: the rounded intermediate, third form'],
  [`${HERE} for this exercise; the graded answer is written to the figures its data give.`, '5.1: a figures key under the corrected-key opening'],
  [`${HERE} for this exercise; the source’s value does not follow from the stem’s data, and the graded answer is written to the figures its data give.`, '5.1: two causes in one sentence'],
  [`*Source note:* the answer graded above is not the one the source prints for this exercise; the source answers with a temperature the solution reaches, not the change the question asks for.`, '5.2: another quantity, in other words'],
  [`${HERE} for this compound; the source’s formula misprints one letter of an element symbol.`, '2.7'],
  [`${HERE} for this reaction; the source’s equation misprints one character of a formula.`, '4.1'],
  [`${HERE}; the source prints this exercise’s equation with 4H₂, which does not balance, and the two items above print it balanced.`, '9.3: a cause of its own after a semicolon'],
  [`${HERE}, because the source rounded early.`, 'a cause run into the opening'],
  ['*Source note:* the answer graded for this exercise is written to the figures its data give.', '6.2: the figures sentence, shortened'],
];

test('a corrected key\'s Source note in a template is no hit', () => {
  for (const note of SOUND) assert.deepEqual(run(note), [], note);
});

test('a corrected key\'s Source note in no template is a hit', () => {
  for (const [note, why] of DRIFTED) {
    const hits = run(note);
    assert.equal(hits.length, 1, why);
    assert.match(hits[0].message, /Source defects and Source notes/);
  }
});

test('the fixed "for this exercise" sentences, the atomic-mass paragraph, and a reading\'s note are not read', () => {
  for (const note of [
    DATA_FIGURES_NOTE,
    '*Source note:* the answers graded for the two items above are written to the number of significant figures their data give, which is not the number the source prints.',
    '*Source note:* the answer graded for this exercise is worked with this book’s value of $k$; the source’s answer was worked with another value.',
    '*Source note:* the answer graded for this exercise is not only the one the source prints; it also accepts an element the source’s answer does not name.',
    '*Source note:* the answer graded for this reading is what the curve shows as the figure draws it, which is not the range the source prints: the source’s figure draws the point to the right of the 15 mL mark.',
    '*Source note:* the source’s answer key for some exercises of this section was worked from atomic masses other than the ones in this book’s periodic table, or from a value rounded partway through.',
  ]) assert.deepEqual(run(note), [], note);
});

test('every template is a note verify-source-keys counts as a corrected key\'s', () => {
  const notes = SOUND.filter((note) => !note.includes('which the model answer above also shows'));
  assert.equal(correctedKeyNotes(notes.join('\n\n')), notes.length);
});

test('the playbook quotes every cause the lint reads', () => {
  const playbook = readFileSync(path.join(repositoryRoot, 'docs/subjects/chemistry.md'), 'utf8').replace(/\s+/g, ' ');
  for (const [name, { quoted }] of Object.entries(CORRECTED_KEY_CAUSES)) assert.ok(playbook.includes(quoted), `${name}: ${quoted}`);
});

test('the lint is on for Chemistry and lintLeaks runs it', () => {
  assert.ok(SOURCE_NOTE_LINTS_ON.includes('corrected-key-note-template'));
  for (const name of SOURCE_NOTE_LINTS_ON) assert.ok(SOURCE_NOTE_LINTS[name], name);
  const page = (note) => `---\ntitle: T\n---\n\nBody.\n\n${note}\n`;
  const errors = (note, file) => lintLeaks(page(note), file).errors.filter((e) => /matches no template|figures sentence/.test(e));
  assert.equal(errors(DRIFTED[0][0], CHEM).length, 1);
  assert.equal(errors(SOUND[2], CHEM).length, 0);
  assert.equal(errors(DRIFTED[0][0], 'content/life-health-sciences/biology/01-the-study-of-life/01-the-science-of-biology.md').length, 0, 'Chemistry only');
});

// ---- a corrected key under last-digit:1 (Physics) ---------------------------
test('a Physics corrected key is last-digit:0, with the source’s rounded print in accept', () => {
  const lint = SOURCE_NOTE_LINTS['corrected-key-last-digit'];
  const PHYSICS = 'content/physical-sciences/physics-1/03-motion-along-a-straight-line/05-free-fall.md';
  const item = (form, rest = '') => `{{< fillin\n  question="How long? Enter the time in seconds."\n  answer="6.10"\n${rest}  answerForm="${form}"\n  hint="Look."\n>}}`;
  const note = `${HERE} for the time; the source’s value does not follow from the stem’s data.`;
  const page = (...blocks) => `Body.\n\n${blocks.join('\n\n')}\n`;
  assert.equal(lint(page(item('sig-figs:3 last-digit:1'), note), [], PHYSICS).length, 1, 'the old form');
  assert.match(lint(page(item('sig-figs:3 last-digit:2'), note), [], PHYSICS)[0].message, /"6\.10" is under "last-digit:2"/);
  assert.equal(lint(page(item('sig-figs:3 last-digit:0', '  accept="6.09"\n'), note), [], PHYSICS).length, 0, 'the new form');
  assert.equal(lint(page(item('sig-figs:3 last-digit:1')), [], PHYSICS).length, 0, 'no corrected-key note, no reading');
  assert.equal(lint(page(item('sig-figs:4 last-digit:1 decimal'), note), [], PHYSICS).length, 0, 'the polar angle keeps its own rule');
  assert.equal(lint(page(item('sig-figs:3 last-digit:1'), item('sig-figs:3 last-digit:0'), note), [], PHYSICS).length, 0, 'the note is the nearer item’s');
  const plural = '*Source note:* the answers graded for the two items above are not the ones the source prints; the source’s values do not follow from the stem’s data.';
  assert.equal(lint(page(item('sig-figs:3 last-digit:1'), item('sig-figs:3 last-digit:0'), plural), [], PHYSICS).length, 1, 'a plural note reaches both');
  assert.equal(lint(page(item('sig-figs:3 last-digit:1'), note), [], CHEM).length, 0, 'Chemistry: a fetched value keeps its allowance');
  assert.ok(SOURCE_NOTE_LINTS_ON.includes('corrected-key-last-digit'));
});

// ---- a Source note between a sentence and the display it runs into ----------
const NOTE = '*Source note:* the source prints the cathode reaction with one electron.';
const DISPLAY = '$$\\ce{O2 + 4H+ + 4e- -> 2H2O}$$';
const between = (lead, note = NOTE, display = DISPLAY) => SOURCE_NOTE_LINTS['source-note-before-display'](`Body.\n\n${lead}\n\n${note}\n\n${display}\n\nNext paragraph.\n`, []);

test('a Source note between a sentence that runs into a display and the display is a hit', () => {
  for (const lead of [
    'The reactions of the hydrogen fuel cell are:',
    'The charge passed is the current multiplied by the time:',
    'The relation is written *as follows:*',
    'Rearranging the equation for the time gives',
    'where the charge is found from the current and the time,',
  ]) {
    const hits = between(lead);
    assert.equal(hits.length, 1, lead);
    assert.match(hits[0].message, /follows the display/);
    assert.match(hits[0].message, /Source defects and Source notes/);
  }
  // The note set directly on the display, with no blank line between.
  assert.equal(SOURCE_NOTE_LINTS['source-note-before-display'](`The charge is:\n\n${NOTE}\n${DISPLAY}\n`, []).length, 1);
});

test('a Source note after the display, after a closed sentence, or after another display is no hit', () => {
  const lint = SOURCE_NOTE_LINTS['source-note-before-display'];
  assert.deepEqual(lint(`The charge passed is:\n\n${DISPLAY}\n\n${NOTE}\n\nNext paragraph.\n`, []), []);
  assert.deepEqual(between('The cell delivers 1.23 V.'), [], 'a closed sentence: the note is about it');
  assert.deepEqual(between('Is the reaction spontaneous?'), []);
  assert.deepEqual(between('The cell is called a “fuel cell.”'), []);
  assert.deepEqual(between('The standard value is listed (see the appendix).'), []);
  assert.deepEqual(between(DISPLAY), [], 'a display, its note, the next display (16.4)');
  assert.deepEqual(between('| A | B |\n|---|---|\n| 1 | 2 |'), [], 'a table is the figure lint’s');
  assert.deepEqual(lint(`The charge passed is:\n\n${NOTE}\n\nA paragraph, not a display.\n`, []), []);
  assert.deepEqual(lint(`<small>The charge is:\n\n${NOTE}\n\n${DISPLAY}\n</small>\n`, []), [], 'the footer is not read');
});

test('the display lint is on for Chemistry and lintLeaks runs it', () => {
  assert.ok(SOURCE_NOTE_LINTS_ON.includes('source-note-before-display'));
  const page = (body) => `---\ntitle: T\n---\n\n${body}\n`;
  const errors = (body, file) => lintLeaks(page(body), file).errors.filter((e) => /follows the display/.test(e));
  const broken = `The charge passed is:\n\n${NOTE}\n\n${DISPLAY}\n`;
  assert.equal(errors(broken, CHEM).length, 1);
  assert.equal(errors(`The charge passed is:\n\n${DISPLAY}\n\n${NOTE}\n`, CHEM).length, 0);
  assert.equal(errors(broken, 'content/life-health-sciences/biology/01-the-study-of-life/01-the-science-of-biology.md').length, 0, 'Chemistry only');
});

test('the playbook names the display lint at its rule', () => {
  const playbook = readFileSync(path.join(repositoryRoot, 'docs/subjects/chemistry.md'), 'utf8').replace(/\s+/g, ' ');
  assert.match(playbook, /A note never stands between a sentence that runs into a display and that display: it follows the display \(lint `source-note-before-display`:/);
});
