import test from 'node:test';
import { normalizeText } from '../../assets/js/lib/text/check-text.mjs';
import assert from 'node:assert/strict';
import { ceTrailingPunctuation, directlyAboveLeak, footerExpressionKey, footerExpressionKeyHits, footerOptionKey, handSetFormulas, lintLeaks, numericKey, selfcheckForwardLeak, sourceNoteKeyHits, stemValueUnit, symbolValueUnit, unicodeFormula } from './lints-leaks.mjs';
import { shortcodes } from '../lib/content.mjs';

const BIO = 'content/life-health-sciences/biology/01-the-study-of-life/01-the-science-of-biology.md';
const AP = 'content/life-health-sciences/anatomy-physiology/01-an-introduction-to-the-human-body/07-medical-imaging.md';
const MATH = 'content/math/prealgebra/01-whole-numbers/01-introduction.md';
const KC = 'content/life-health-sciences/biology/knowledge-check-01-03.md';
const CHEM = 'content/physical-sciences/chemistry/03-composition-of-substances-and-solutions/03-molarity.md';

const normalizeTextForTest = (value) => normalizeText(value);
const errorsOf = (src, file = BIO) => lintLeaks(src, file).errors;
const hasError = (src, pattern, file = BIO) => errorsOf(src, file).some((e) => pattern.test(e));

/** A Practice block with one objective group holding `items` in order. */
const practice = (...items) => `## Summary\n\nText.\n\n## Practice\n\n### Explain the thing\n\n${items.join('\n\n')}\n`;
const mc = (question, answer, options, hint = 'Reread the first subsection.') => `{{< multiplechoice\n  question="${question}"\n  answer="${answer}"\n  hint="${hint}"\n>}}\n${options.join('\n')}\n{{< /multiplechoice >}}`;
const textin = (question, answer, hint = 'Reread the first subsection.', accept = '') => `{{< textin\n  question="${question}"\n  answer="${answer}"${accept ? `\n  accept="${accept}"` : ''}\n  hint="${hint}"\n>}}`;
const selfcheck = (question, hint = 'Reread the first subsection.') => `{{< selfcheck question="${question}" hint="${hint}" >}}\nModel answer.\n===CHECKS===\none clause\ntwo clause\n{{< /selfcheck >}}`;

// ---- HTML character references in params -----------------------------------

test('an HTML character reference in a shortcode param is an error', () => {
  const src = '{{< mediafigure src="biology/x" alt="a &quot;Sunlight&quot; box" >}}\nCaption.\n{{< /mediafigure >}}\n';
  assert(hasError(src, /param `alt` holds the HTML character reference `&quot;`/));
  for (const entity of ['&amp;', '&#39;', '&#x2019;']) {
    assert(hasError(src.replace('&quot;Sunlight&quot;', `${entity}`), /HTML character reference/), entity);
  }
});

test('an entity in body prose or a bare ampersand in a param is not an error', () => {
  assert(!hasError('| a | &lt;1% |\n', /HTML character reference/));
  assert(!hasError('{{< mediafigure src="biology/x" alt="salt & pepper" >}}\nCaption.\n{{< /mediafigure >}}\n', /HTML character reference/));
  assert(!hasError('```\n{{< mediafigure src="biology/x" alt="&quot;doc&quot;" >}}\n```\n', /HTML character reference/));
});

// ---- chemistry in ASCII -------------------------------------------------------

test('unicodeFormula spells counts as subscripts and charges as superscripts', () => {
  assert.equal(unicodeFormula('CO2'), 'CO₂');
  assert.equal(unicodeFormula('C6H12O6'), 'C₆H₁₂O₆');
  assert.equal(unicodeFormula('Ca2+'), 'Ca²⁺');
  assert.equal(unicodeFormula('NH4+'), 'NH₄⁺');
  assert.equal(unicodeFormula('NO3-'), 'NO₃⁻');
  assert.equal(unicodeFormula('H+'), 'H⁺');
  assert.equal(unicodeFormula('NADP+'), 'NADP⁺');
  assert.equal(unicodeFormula('F−'), 'F⁻');
  assert.equal(unicodeFormula('O2'), 'O₂');
  for (const notChemistry of ['H1N1', 'B12', 'C3', 'SV40', 'PCV13', 'IPSP1', 'IPSP2', 'CD4', 'O+', 'B-', 'K-', 'NAD', 'CO₂', 'ATP']) {
    assert.equal(unicodeFormula(notChemistry), null, notChemistry);
  }
});

test('ASCII chemistry in life-sciences prose, items, and alts is an error', () => {
  assert(hasError('Plants take in CO2 through stomata.\n', /ASCII chemistry `CO2` — write `CO₂`/));
  assert(hasError('Muscle needs Ca2+ to contract.\n', /write `Ca²⁺`/));
  assert(hasError('The Na+/K+ pump.\n', /`Na\+`/));
  assert(hasError('{{< mediafigure src="biology/x" alt="an arrow labeled NO3- leads to N2" >}}\nCaption.\n{{< /mediafigure >}}\n', /`NO3-` — write `NO₃⁻`/));
  assert(hasError(practice(mc('Which gas?', 'CO2', ['CO2', 'O₂'])), /`CO2`/));
});

test('accept members, math, quotations, gene symbols, footers, and non-chemistry are not ASCII chemistry', () => {
  const clean = [
    textin('The gas plants take in is ________.', 'CO₂', 'Reread the first subsection.', 'CO2|carbon dioxide'),
    'The rate is $CO_2$ per hour and the strain is H1N1.',
    'The source prints "N2N2" for the subtype.',
    'The genes *USP14* and *ROCK1* are adjacent.',
    'The concept of K- and r-selected species. Blood type O+ and B-.',
    'Helper cells carry CD4; vitamin B12; complement C3.',
    'StatPearls, NCBI Bookshelf NBK555891; the review is PMC1234567.',
    'The code `CO2` is documentation.',
    '<small>Changes: set in Unicode where the source prints "H+" and CO2.</small>',
  ].join('\n\n');
  assert.deepEqual(errorsOf(clean).filter((e) => /ASCII chemistry/.test(e)), []);
  assert(!hasError('Plants take in CO2.\n', /ASCII chemistry/, MATH), 'math books are out of scope');
});

test('a vehicle\'s model name and an account name in a photograph\'s credit are no formula (Physics 1, 6.4 and 6.1)', () => {
  const PHYSICS = 'content/physical-sciences/physics-1/06-applications-of-newtons-laws/04-drag-force-and-terminal-speed.md';
  const ascii = (text) => errorsOf(`${text}\n`, PHYSICS).filter((e) => /ASCII chemistry/.test(e)).length;
  assert.equal(ascii('| Object | C |\n| --- | --- |\n| Hummer H2 SUV | 0.64 |'), 0);
  assert.equal(ascii('(b) A diagram. (credit a: modification of work by OS541/DoD; The appearance of the DoD does not imply endorsement.)'), 0);
  // Hydrogen in a car, and a formula in a credit or beside a slash, are read as before.
  for (const hydrogen of ['An H2 SUV fills its tank in minutes.', 'Liquid H2 fuels the rocket.', 'The Hummer burns H2 in its engine.', 'Engineers built a new H2 sedan.',
    'A flame. (credit: “Burning H2” by NASA)', 'The ratio CO2/O2 is small.', 'A tank. (credit: modification of work by NASA, showing CO2)']) assert.ok(ascii(hydrogen) >= 1, hydrogen);
});

// ---- the "directly above" leak -------------------------------------------------

test('an ion key is not printed by the neutral formula that holds it (Chemistry 2.6)', () => {
  const formulaTextin = (question, answer) => `{{< textin\n  question="${question}"\n  answer="${answer}"\n  answerForm="formula"\n  hint="Reread the first subsection."\n>}}`;
  const stem = 'For the following compound, state whether it is ionic or covalent. If it is ionic, write the symbols for the ions involved: (NH₄)₂CO₃.';
  const DIRECT = /directly above it/;
  // The stem prints (NH₄) inside the compound; the key is the ion, with its charge.
  assert(!hasError(practice(
    mc(stem, 'ionic', ['ionic', 'covalent']),
    formulaTextin(`${stem} Enter the symbol of the cation.`, 'NH₄⁺'),
  ), DIRECT, CHEM));
  // A neutral formula the item above prints whole is still a leak.
  assert(hasError(practice(
    mc('Is (NH₄)₂CO₃ made of ions? The cation is NH₄⁺.', 'yes', ['yes', 'no']),
    formulaTextin('Enter the symbol of the ammonium ion.', 'NH₄⁺'),
  ), DIRECT, CHEM));
  assert(hasError(practice(
    mc('Is Na₂S ionic or covalent?', 'ionic', ['ionic', 'covalent']),
    formulaTextin('Predict the formula of the compound of the sodium cation and the sulfide anion.', 'Na₂S'),
  ), DIRECT, CHEM));
});

test('the A&P chapter 1–2 "directly above" leaks are errors', () => {
  // 1.7: the multiple choice directly above the X-ray textin prints "X-rays" in its stem.
  assert(hasError(practice(
    mc('According to this section, which of the following are X-rays best used to visualize?', 'hard body structures', ['hard body structures', 'soft tissues']),
    textin('The form of electromagnetic radiation discovered by Röntgen is the ________.', 'X-ray'),
  ), /key "X-ray" is printed \(as "x rays"\) in the stem of the multiplechoice directly above it/, AP));
  // 1.4: the nutrient recall item under "Which of the following statements about nutrients is true?"
  assert(hasError(practice(
    mc('Which of the following statements about nutrients is true?', 'All classes are essential.', ['All classes are essential.', 'None are.']),
    textin('A substance in foods and beverages that is essential to human survival is called a ________.', 'nutrient'),
  ), /key "nutrient" is printed \(as "nutrients"\) in the stem/, AP));
  // 1.4: a Critical Thinking self-check stem directly above the pressure recall item.
  assert(hasError(practice(
    selfcheck('Explain these phenomena in terms of atmospheric pressure.'),
    textin('The force exerted by a substance against a surface is ________.', 'pressure'),
  ), /in the stem of the selfcheck directly above it/, AP));
  // 1.6: frontal plane, printed by the MRI self-check directly above.
  assert(hasError(practice(
    selfcheck('In which direction would an MRI scanner move to produce images of the body in the frontal plane?'),
    textin('The plane that divides the body into anterior and posterior portions is the ________.', 'frontal plane', 'Reread Anatomical Planes.', 'coronal plane'),
  ), /key "frontal plane"/, AP));
  // 2.1: "It has seven stable isotopes" directly above the isotope recall item.
  assert(hasError(practice(
    mc('Mercury has an atomic number of 80. It has seven stable isotopes. Which is true?', 'A', ['A', 'B']),
    textin('Atoms of one element with different numbers of neutrons are called ________.', 'isotopes'),
  ), /key "isotopes"/, AP));
  // 2.2: the molecule recall item under "…is a molecule, but not a compound?"
  assert(hasError(practice(
    mc('Which of the following is a molecule, but *not* a compound?', 'H₂', ['H₂O', 'H₂']),
    textin('Two or more atoms covalently bonded together form a ________.', 'molecule'),
  ), /key "molecule"/, AP));
});

test('a hint or an option directly above prints the key: the plural, the singular, and the whole-option case', () => {
  assert(hasError(practice(
    mc('Which of these is not soil?', 'rock', ['rock', 'loam'], 'Soil scientists divide this section into zones called horizons.'),
    textin('A layer of soil with distinct properties is a soil ________.', 'horizon'),
  ), /in the hint of the multiplechoice directly above it/));
  assert(hasError(practice(
    mc('Which animals match their body fluids to seawater?', 'osmoconformers', ['osmoregulators', 'osmoconformers']),
    textin('An animal whose body fluids track the osmolarity of its surroundings is an ________.', 'osmoconformer'),
  ), /offers "osmoconformer" as an option — the textin's own key/));
  // A plural key whose singular is printed above.
  assert(hasError(practice(
    selfcheck('What does one anion carry?'),
    textin('Negatively charged atoms are called ________.', 'anions'),
  ), /key "anions" is printed \(as "anion"\)/));
  // sortbins labels are printed text too.
  const sort = '{{< sortbins question="Sort each." hint="Reread the table." >}}\n{"bins": ["A", "B"], "items": [{"label": "prophage forms", "bin": 0}, {"label": "x", "bin": 1}, {"label": "y", "bin": 0}, {"label": "z", "bin": 1}]}\n{{< /sortbins >}}';
  assert(hasError(practice(sort, textin('A phage genome integrated in the host chromosome is a ________.', 'prophage')), /bins and labels of the sortbins/));
});

test('a key printed by a non-adjacent item, across a heading, or outside Practice is not the directly-above rule', () => {
  const printer = mc('Which of the following statements about nutrients is true?', 'All classes are essential.', ['All classes are essential.', 'None are.']);
  const recall = textin('A substance essential to survival is called a ________.', 'nutrient');
  const neutral = mc('Which gas is exhaled?', 'carbon dioxide', ['carbon dioxide', 'argon']);
  assert(!hasError(practice(recall, printer), /directly above/), 'recall item first');
  assert(!hasError(practice(printer, neutral, recall), /directly above/), 'two items above');
  assert(hasError(`## Practice\n\n### One\n\n${printer}\n\n### Two\n\n${recall}\n`, /directly above/), 'a group heading between them no longer ends the adjacency');
  assert(!hasError(`## Practice\n\n### One\n\n${printer}\n\n### Two\n\n${textin('Name the unrelated thing.', 'osmosis')}\n`, /directly above/), 'across a heading, an unrelated key is clean');
  assert(!hasError(`## Nutrients\n\n${printer}\n\n${recall}\n\n## Practice\n\n### A\n\n${neutral}\n`, /directly above/), 'body items');
  const kc = `### 1.1 The Science of Biology\n\n${printer}\n\n${recall}\n`;
  assert(hasError(kc, /directly above/, KC), 'a Knowledge Check is all Practice');
});

test('directlyAboveLeak names the field and the spelling it found', () => {
  const prev = { kind: 'selfcheck', params: { question: 'Explain in terms of atmospheric pressure.', hint: 'x' }, inner: '' };
  assert.deepEqual(directlyAboveLeak(prev, { params: { answer: 'pressure' } }), { field: 'stem', member: 'pressure', norm: 'pressure' });
  assert.equal(directlyAboveLeak(prev, { params: { answer: 'volume' } }), null);
});

// ---- a hint that prints the key's root ---------------------------------------

test('a textin hint that prints a root or derivative of the key is an error', () => {
  const cases = [
    // A&P 1.4 and 1.6, the reviewers' own examples.
    ['A substance essential to survival is called a ________.', 'nutrient', 'Water and the micronutrients are the three basic classes of this.', 'micronutrients'],
    ['A face-down body orientation is called the ________ position.', 'prone', "This word also names 'pronation,' the palm-down rotation of the forearm.", 'pronation'],
    ['A face-up body orientation is called the ________ position.', 'supine', "This word also names 'supination,' the palm-up rotation.", 'supination'],
    // Biology hits fixed when the rule landed.
    ['A nonpolar macromolecule is called a ________.', 'lipid', 'The general term for fats, oils, waxes, phospholipids, and steroids.', 'phospholipids'],
    ['The complete set of metabolites is the ________.', 'metabolome', 'Metabolomics is the study of this complete set.', 'metabolomics'],
    ['The polymer in xylem walls is ________.', 'lignin', 'Cells with it in their walls are described as lignified.', 'lignified'],
  ];
  for (const [question, answer, hint, word] of cases) {
    assert(hasError(practice(textin(question, answer, hint)), new RegExp(`the hint's word "${word}" prints the root of "${answer}"`)), answer);
  }
  // A whole-word plural or singular in its own hint is lints.mjs's rule (the grader's two-way fold), not a root.
  assert(!hasError(practice(textin('Zones of soil are called ________.', 'horizons', 'Each horizon is a layer.')), /prints the root/));
});

test('a short key, an unrelated word, or a where-to-look hint is not a root leak', () => {
  assert(!hasError(practice(textin('The basic unit of life is the ________.', 'cell', 'Plant walls are made of cellulose.')), /prints the root/));
  assert(!hasError(practice(textin('The organ that filters blood is the ________.', 'kidney', 'Reread Kidney Function and its figure.', '')), /prints the root/),
    'the whole-word print is lints.mjs\'s rule, not this one');
  assert(!hasError(practice(textin('The complete set of metabolites is the ________.', 'metabolome', 'Reread the opening paragraphs, on small-molecule metabolites.')), /prints the root/),
    '"metabolites" shares only seven of the eight letters the rule needs');
});

// ---- the acronym cloze --------------------------------------------------------

test('an acronym cloze whose stem spells the name right before the blank is an error', () => {
  assert(hasError(practice(textin('A flow cytometer that sorts cells is called a fluorescence-activated cell sorter, or ________.', 'FACS')),
    /answer "FACS" is the initials of "fluorescence activated cell sorter"/));
  assert(hasError(practice(textin('The general name is fluorescent antibody, or ________, techniques.', 'FA')), /initials of "fluorescent antibody"/));
  assert(!hasError(practice(textin('A flow cytometer that sorts cells is known by the four-letter abbreviation ________.', 'FACS')), /initials/));
  assert(!hasError(practice(textin('The molecule that carries genetic information is ________.', 'DNA')), /initials/));
});

// ---- a multiple-choice hint that prints the key -------------------------------

test('a life-sciences multiple-choice hint that prints the keyed option is an error', () => {
  assert(hasError(practice(mc('DNA double helix does not have which of the following?', 'uracil', ['antiparallel configuration', 'uracil'], 'Uracil replaces thymine only in RNA, not in DNA.')),
    /the hint prints the keyed option "uracil"/));
  // The key's plural or singular counts too ("releases" for "release").
  assert(hasError(practice(mc('A virus obtains its envelope during which phase?', 'release', ['attachment', 'release'], 'Recall which stage releases new virions.')), /keyed option "release"/));
});

test('a contrast hint, a key the stem prints, a count, and a math hint are not MC hint leaks', () => {
  assert(!hasError(practice(mc('Which is a monomer?', 'glucose', ['glucose', 'starch'], 'Glucose is one unit; starch is many.')), /keyed option/), 'contrast');
  assert(!hasError(practice(mc('Which is glucose: a monomer or a polymer?', 'monomer', ['monomer', 'polymer'], 'A monomer is one unit.')), /keyed option/), 'the stem prints it');
  assert(!hasError(practice(mc('How many electron shells does nitrogen have?', 'two', ['one', 'two', 'three'], 'The first shell holds at most two electrons.')), /keyed option/), 'count');
  assert(!hasError(practice(mc('Which conic is it?', 'hyperbola', ['ellipse', 'hyperbola'], 'Opposite signs mean a hyperbola.')), /keyed option/, MATH), 'math');
});

// ---- a number-keyed textin ------------------------------------------------------

test('numericKey reads digits, number words, and a number with a unit as numbers', () => {
  for (const key of ['5', '5.0 µm', 'two', 'twenty', 'one hundred', '400x', '400×', '37 °C', 'every 10 years', '10 years']) {
    assert(numericKey(normalizeTextForTest(key)), key);
  }
  for (const key of ['glyceraldehyde 3-phosphate', 'BSL-4', '5′ end', '5′ to 3′ direction', 'CCR5-delta 32', 'one-child policy', 'zero population growth', '21-hydroxylase', 'ICP 34.5', 'first law']) {
    assert(!numericKey(normalizeTextForTest(key)), key);
  }
});

test('a textin keyed to a number or a measurement is an error in every book', () => {
  assert(hasError(practice(textin('Most prokaryotic cells are 0.1 to ________ in diameter.', '5.0 µm')), /answer "5\.0 µm" is a number/));
  assert(hasError(practice(textin('A nucleotide has ________ parts.', 'three')), /is a number/));
  assert(hasError(practice(textin('How often is a Td booster given?', 'every 10 years', 'Reread the tetanus vaccine paragraph.', '10 years')), /is a number/));
  assert(hasError(practice(textin('The total magnification is ________.', '400x')), /is a number/, MATH));
  assert(!hasError(practice(textin('The Calvin cycle produces ________.', 'glyceraldehyde 3-phosphate')), /is a number/));
  assert(!hasError(practice(textin('The highest containment level is ________.', 'BSL-4', 'Reread the biosafety table.', 'BSL4')), /is a number/));
});

// ---- a selfcheck hint that restates its rubric ------------------------------------

const rubricCheck = (hint, checks) => `{{< selfcheck question="Name the parts." hint="${hint}" >}}\nModel answer.\n===CHECKS===\n${checks.join('\n')}\n{{< /selfcheck >}}`;

test('a selfcheck hint that covers two of its rubric clauses is an error', () => {
  assert(hasError(practice(rubricCheck('Work through the definitions of staminate and carpellate flowers.', ['pollen (or sperm)', 'carpellate', 'staminate'])),
    /the hint restates 2 of its rubric clauses \("carpellate", "staminate"\)/));
  assert(hasError(practice(rubricCheck('Plasma is the fluid portion of blood; formed elements are the nonfluid portion.', ['plasma is the fluid portion of blood', 'the formed elements are the nonfluid portion of blood'])), /restates 2/));
});

// 20.4's pyridine self-check, its hint as drafted: clause 1 copied word for
// word, clause 3 ("…a hydrogen atom is bonded to the nitrogen atom instead")
// only paraphrased, so the two-clause count saw one (checker of 20.4, L1).
const PYRIDINE_CHECKS = [
  'a six-membered ring of five carbon atoms and one nitrogen atom with alternating double bonds',
  'in pyridine the nitrogen atom has a lone pair',
  'in the pyridinium ion, drawn in square brackets with a plus charge outside them, a hydrogen atom is bonded to the nitrogen atom instead',
];
test('a Chemistry selfcheck hint that copies one rubric clause word for word is an error (20.4)', () => {
  const drafted = practice(rubricCheck('Draw a six-membered ring of five carbon atoms and one nitrogen atom with alternating double bonds, then give the nitrogen atom of the ion one more bond.', PYRIDINE_CHECKS));
  assert(hasError(drafted, /the hint copies the rubric clause "a six-membered ring of five carbon atoms and one nitrogen atom with alternating double bonds" word for word/, CHEM));
  assert(!hasError(drafted, /restates 2/, CHEM), 'the two-clause count alone misses it');
  // Case, punctuation, and spacing folded.
  assert(hasError(practice(rubricCheck('Draw A Six-Membered Ring of five carbon atoms, and one nitrogen atom with alternating double bonds.', ['a six-membered ring of five carbon atoms and one nitrogen atom with alternating double bonds'])), /copies the rubric clause/, CHEM));
  const fixed = practice(rubricCheck('Draw every atom, bond, and lone pair of each species, with the ion in square brackets and its charge outside them.', PYRIDINE_CHECKS));
  assert(!hasError(fixed, /copies the rubric clause|restates/, CHEM), '20.4 as fixed');
  // Under four words a copied clause names the topic (9.5, 1.1).
  assert(!hasError(practice(rubricCheck('Recall the postulate about the average kinetic energy of the gas molecules.', ['the average kinetic energy', 'is proportional to the absolute temperature'])), /copies the rubric clause/, CHEM));
  // Chemistry only: another book keeps the two-clause rule.
  assert(!hasError(drafted, /copies the rubric clause/, BIO));
});

test('a selfcheck hint that names one clause or only a location is not a rubric leak', () => {
  assert(!hasError(practice(rubricCheck('Compare the two sequences with the frameshift panel of the mutation figure.', ['a frameshift mutation', 'deletion of an A at position 12'])), /restates/));
  assert(!hasError(practice(rubricCheck('Reread the Plant Tissues subsection and its figure.', ['meristems divide', 'dermal tissue protects'])), /restates/));
});

// ---- a hint that rules out a graded spelling ---------------------------------------

test('a textin hint that says "not" a graded spelling is an error', () => {
  assert(hasError(practice(textin('Graft rejection targets the ________ proteins.', 'MHC', 'Use the general name, not HLA.', 'HLA|major histocompatibility complex')),
    /the hint's "not hla" rules out a spelling the grader accepts/));
  assert(hasError(practice(textin('Graft rejection targets the ________ proteins.', 'MHC', 'Give the general name, not the human-specific abbreviation.', 'HLA|major histocompatibility complex')),
    /"not … abbreviation" beside the accepted abbreviation "MHC"/));
  // The plural fold counts, as the grader counts it.
  assert(hasError(practice(textin('Cells that engulf are ________.', 'phagocyte', 'Not the phagocytes of the blood.')), /rules out a spelling/));
});

test('a contrast "not" naming something else is not a contradiction', () => {
  assert(!hasError(practice(textin('Redness is called ________.', 'erythema', 'One of the five signs of inflammation, not the swelling.')), /rules out/));
  assert(!hasError(practice(textin('The CD8 T cell is ________.', 'cytotoxic', 'This class of T cell expresses CD8, not CD4.')), /rules out/));
  assert(!hasError(practice(textin('Its full name is the ________.', 'major histocompatibility complex', 'Spell it out, not the abbreviation.')), /rules out/),
    'no abbreviation is accepted, so naming one is no contradiction');
});

// ---- a selfcheck answer that prints the key of the item below it ---------------------

const answered = (modelAnswer, checks = ['the first point', 'the second point']) =>
  `{{< selfcheck question="Explain what happens to the cell." hint="Reread the Tonicity paragraph." >}}\n${modelAnswer}\n===CHECKS===\n${checks.join('\n')}\n{{< /selfcheck >}}`;
const FORWARD = /printed \(as "[^"]+"\) in the (?:model answer|rubric clause) of the selfcheck directly above it/;

test('a selfcheck model answer or rubric that prints the key of the next item is an error', () => {
  // Biology 5.2: "…creating a hypotonic solution" over a `hypotonic` cloze.
  assert(hasError(practice(
    answered('The osmolarity inside the cell rises, creating a hypotonic solution, so water flows in.'),
    textin('A solution whose osmolarity is lower than the cell\'s cytoplasm is called ________ relative to the cell.', 'hypotonic'),
  ), /textin \(A solution whose osmolarity.*key "hypotonic" is printed \(as "hypotonic"\) in the model answer of the selfcheck directly above it/));
  // The plural folds, and an accept member counts (Microbiology 18.4's memory B cells).
  assert(hasError(practice(
    answered('The response would produce no memory B cells.'),
    textin('Some cloned B cells become ________.', 'memory B cell', 'Reread the paragraph.', 'memory cell'),
  ), /key "memory B cell" is printed \(as "memory b cells"\)/));
  // A rubric clause is printed to the learner too.
  assert(hasError(practice(
    answered('Model answer.', ['vitamins act as coenzymes', 'they come from the diet']),
    textin('A small organic molecule that enhances an enzyme is a(n) ________.', 'coenzyme'),
  ), /in the rubric clause of the selfcheck directly above it/));
  // Biology 4.5: a multiple-choice key the model answer names with no distractor beside it.
  assert(hasError(practice(
    answered('In plant and bacteria cells, a cell wall surrounds the plasma membrane.'),
    mc('Which structure is present in prokaryotic and plant cells but absent in animal cells?', 'Cell wall', ['Cell wall', 'Mitochondria', 'Golgi apparatus']),
  ), /multiplechoice \(Which structure.*key "Cell wall" is printed \(as "cell wall"\) in the model answer/));
  // Across a group heading: the last selfcheck of one group sits right above the first item of the next.
  assert(hasError(`## Practice\n\n### One\n\n${answered('Arid conditions led to the uric acid pathway.')}\n\n### Two\n\n${textin('The byproduct of ammonia metabolism in birds is ________.', 'uric acid')}\n`, FORWARD));
  // A Knowledge Check is all Practice.
  assert(hasError(`### 41.4 Nitrogenous Wastes\n\n${answered('Arid conditions led to the uric acid pathway.')}\n\n${textin('The byproduct in birds is ________.', 'uric acid')}\n`, FORWARD, KC));
});

test('a contrast, a later item, a count, an own-stem key, a body item, or an unprinted key is not a forward leak', () => {
  // The model answer also prints a distractor: a contrast, not a giveaway.
  assert(!hasError(practice(
    answered('Lysosomes and peroxisomes both break down molecules.'),
    mc('Which organelle is not part of the endomembrane system?', 'peroxisome', ['lysosome', 'peroxisome', 'Golgi apparatus']),
  ), FORWARD), 'distractor printed too');
  // Only the next shortcode: an item two below is the topic, not the reveal.
  assert(!hasError(practice(
    answered('Water flows in through aquaporins, creating a hypotonic solution.'),
    textin('Water moves across a membrane by ________.', 'osmosis'),
    textin('A solution with lower osmolarity than the cell is ________.', 'hypotonic'),
  ), FORWARD), 'two items below');
  // The recall item first is the fix.
  assert(!hasError(practice(
    textin('A solution with lower osmolarity than the cell is ________.', 'hypotonic'),
    answered('Water flows in, creating a hypotonic solution.'),
  ), FORWARD), 'recall item above');
  assert(!hasError(practice(
    answered('Nitrogen has two electron shells.'),
    mc('How many electron shells does nitrogen have?', 'two', ['one', 'two', 'three']),
  ), FORWARD), 'count');
  assert(!hasError(practice(
    answered('A hypotonic solution forms.'),
    mc('Which solution is hypotonic to the cell?', 'hypotonic', ['hypotonic', 'isotonic']),
  ), FORWARD), 'the stem prints its own key');
  assert(!hasError(`## Tonicity\n\n${answered('A hypotonic solution forms.')}\n\n${textin('Lower osmolarity is ________.', 'hypotonic')}\n\n## Practice\n\n### A\n\n${textin('Name it.', 'osmosis')}\n`, FORWARD), 'body items');
  assert(!hasError(practice(
    answered('The cell swells and may lyse.'),
    textin('A solution with lower osmolarity than the cell is ________.', 'hypotonic'),
  ), FORWARD), 'key not printed');
});

test('selfcheckForwardLeak names the field and the spelling it found', () => {
  const sc = { kind: 'selfcheck', closed: true, params: {}, inner: '\nIt leads to toxicity.\n===CHECKS===\nreduced clearance\n' };
  assert.deepEqual(selfcheckForwardLeak(sc, { kind: 'textin', params: { answer: 'toxicity' } }), { field: 'model answer', member: 'toxicity', norm: 'toxicity' });
  assert.equal(selfcheckForwardLeak(sc, { kind: 'textin', params: { answer: 'allergic reactions' } }), null);
  assert.equal(selfcheckForwardLeak(sc, { kind: 'sortbins', params: {}, inner: '{}' }), null);
});

// ---- Chemistry 2e notation (November 9, 2026) --------------------------------

test('the Chemistry book reads the whole periodic table as formulas in prose', () => {
  // The life-sciences element set is short on purpose; a general chemistry
  // text writes compounds of every element.
  assert.equal(unicodeFormula('Sb2S3'), null, 'antimony is not in the life-sciences set');
  assert.equal(unicodeFormula('Sb2S3', { chemistry: true }), 'Sb₂S₃');
  // An intravenous fluid's trade name is not deuterium and tungsten (3.4).
  assert.equal(unicodeFormula('D5W', { chemistry: true }), null);
  assert.equal(unicodeFormula('D10W', { chemistry: true }), null);
  assert.equal(unicodeFormula('D2O', { chemistry: true }), 'D₂O', 'heavy water is still a formula');
  assert.equal(unicodeFormula('TeO2', { chemistry: true }), 'TeO₂');
  assert.equal(unicodeFormula('D2O', { chemistry: true }), 'D₂O');
  assert.equal(unicodeFormula('Cu+', { chemistry: true }), 'Cu⁺');
  assert.equal(unicodeFormula('Cu+'), null);
  // No F plasmid in a chemistry book: fluorine forms fluoride only.
  assert.equal(unicodeFormula('F+'), 'F⁺');
  assert.equal(unicodeFormula('F+', { chemistry: true }), null);
  assert.equal(unicodeFormula('F-', { chemistry: true }), 'F⁻');
  // A lone symbol with a count is still not a formula (C60 is the checker's).
  assert.equal(unicodeFormula('C60', { chemistry: true }), null);

  assert(hasError('Stibnite is Sb2S3.\n', /ASCII chemistry `Sb2S3` — write `Sb₂S₃`/, CHEM));
  assert(hasError('The Fe3+ ion and SO42- are common.\n', /ASCII chemistry `Fe3\+` — write `Fe³⁺`/, CHEM));
  assert(!hasError('Stibnite is Sb2S3.\n', /ASCII chemistry/), 'the life-sciences set is unchanged');
  assert(!hasError('Stibnite is Sb2S3.\n', /ASCII chemistry/, MATH), 'math books are out of scope');
  // GF-6 (16.4's printed 62): an abbreviation the text defines in parentheses after the name whose initials it is — "glucose-6-phosphate (G6P)" — is no formula, in prose or in `\\text{}`; a formula after a name it does not abbreviate is still refused.
  const glycolysis = 'The reaction of glucose-6-phosphate (G6P) to form fructose-6-phosphate (F6P): $\\text{G6P} \\rightleftharpoons \\text{F6P}$. G6P becomes F6P.\n';
  assert.deepEqual(errorsOf(glycolysis, CHEM).filter((e) => /ASCII chemistry/.test(e)), []);
  assert(hasError('Breathing gives off carbon dioxide (CO2).\n', /ASCII chemistry `CO2`/, CHEM));
  assert(hasError('The reaction of glucose-6-phosphate (G6P) gives F6P.\n', /ASCII chemistry `F6P`/, CHEM), 'F6P is not defined on this page');
  const clean = 'Water (H₂O), sulfate (SO₄²⁻), the hydrate CuSO₄·5H₂O, carbon-14 (¹⁴C), and $\\ce{H2SO4}$ in math.\n';
  assert.deepEqual(errorsOf(clean, CHEM).filter((e) => /ASCII chemistry|set by hand/.test(e)), []);
});

test('handSetFormulas finds the three hand spellings of a formula in math', async (t) => {
  // [tex, the hits as written:why]
  const rows = [
    ['H_2O', ['H_2O:italic']],
    ['CO_2', ['CO_2:italic']],
    ['NH_3', ['NH_3:italic']],
    ['H_2SO_4', ['H_2SO_4:italic']],
    ['2H_2 + O_2 \\rightarrow 2H_2O', ['H_2O:italic']],
    ['\\text{H}_2\\text{O}', ['\\text{H}_2:upright']],
    ['\\mathrm{H_2O}', ['\\mathrm{H_2O}:upright']],
    ['\\mathrm{N}_2', ['\\mathrm{N}_2:upright']],
    ['P_{\\text{O}_2}', ['\\text{O}_2:upright']],
    ['\\text{H}_{2}\\text{SO}_{4}', ['\\text{H}_{2}:upright']],
  ];
  for (const [tex, expected] of rows) {
    await t.test(tex, () => {
      assert.deepEqual(handSetFormulas(tex).map((hit) => `${hit.written}:${hit.why}`), expected);
    });
  }
});

test('handSetFormulas leaves mhchem, variables, units, and the gas laws alone', async (t) => {
  const sound = [
    '\\ce{H2O}',
    '\\ce{2H2(g) + O2(g) -> 2H2O(l)}',
    '\\ce{N2(g) + 3H2(g) <=> 2NH3(g)} \\qquad \\Delta H = -92.2\\ \\text{kJ}',
    '\\pu{1.83 g/mL}',
    'P_1V_1 = P_2V_2',          // every symbol subscripted: Boyle's law, not a compound
    'C_1V_1 = C_2V_2',          // the dilution equation — C and V are both elements
    '\\frac{P_1V_1}{T_1} = \\frac{P_2V_2}{T_2}',
    'PV = nRT',                 // no count anywhere
    'N_2',                      // a lone symbol cannot be told from a variable
    'K_2',
    'K_cRT',                    // a letter subscript is a label, not a count
    '\\Delta H_1 + \\Delta H_2',
    'K_\\text{sp} = 1.8 \\times 10^{-10}',
    'q = mC_s\\Delta T',
    'E = mc^2',
    'x_1y_2',
    '4.7\\ \\cancel{\\text{g K}} \\times \\frac{1\\ \\text{mol K}}{39.10\\ \\cancel{\\text{g K}}} = 0.12\\ \\text{mol K}',
    'M = \\frac{\\text{mol solute}}{\\text{L solution}}',
  ];
  for (const tex of sound) {
    await t.test(tex, () => assert.deepEqual(handSetFormulas(tex), []));
  }
});

test('a formula set by hand in math is an error in the Chemistry book only', () => {
  const page = 'Water is $H_2O$.\n\n$$\\text{H}_2 + \\text{Cl}_2 \\rightarrow 2\\text{HCl}$$\n';
  const errors = errorsOf(page, CHEM).filter((e) => /set by hand/.test(e));
  assert.equal(errors.length, 3, errors.join('\n'));
  assert.match(errors[0], /^L1: formula `H_2O` is set by hand inside math — write `\\ce\{H2O\}` \(math sets bare letters italic/);
  assert.match(errors[1], /^L3: formula `\\text\{H\}_2` is set by hand inside math — write `\\ce\{H2\}`/);
  assert.match(errors[2], /^L3: formula `\\text\{Cl\}_2`.*write `\\ce\{Cl2\}`/);
  // An exercise string is linted like body math.
  assert(hasError('{{< fillin question="How many moles are in $18.0\\ \\text{g}$ of $H_2O$?" answer="1.00" answerForm="sig-figs:3 last-digit:1" hint="Use the molar mass." >}}\n',
    /formula `H_2O` is set by hand/, CHEM));
  // Life sciences keeps its own rule for partial pressures (`P_{\text{O}_2}`), and math has no formulas.
  assert(!hasError(page, /set by hand/));
  assert(!hasError(page, /set by hand/, MATH));
  // Code is documentation.
  assert(!hasError('Write `$H_2O$` as `$\\ce{H2O}$`.\n', /set by hand/, CHEM));
});

test('in the Chemistry book a textin is never keyed to a word of its own objective heading', () => {
  const group = (heading, ...items) => `## Summary\n\nText.\n\n## Practice\n\n### ${heading}\n\n${items.join('\n\n')}\n`;
  const weight = textin('The force that gravity exerts on an object is its ________.', 'weight');
  const gravity = textin('Weight refers to the force that ________ exerts on an object.', 'gravity');
  const hit = (src, file = CHEM) => errorsOf(src, file).filter((e) => /its own objective heading/.test(e));
  assert.equal(hit(group('Distinguish between mass and weight', weight)).length, 1);
  assert.match(hit(group('Distinguish between mass and weight', weight))[0], /its key "weight" is printed \(as "weight"\) in its own objective heading `### Distinguish between mass and weight`/);
  assert.deepEqual(hit(group('Distinguish between mass and weight', gravity)), []);
  // The plural the grader folds is the same word: "atoms" in the heading, `atom` keyed.
  assert.equal(hit(group('Define and give examples of atoms and molecules', textin('The smallest particle of an element is an ________.', 'atom'))).length, 1);
  // A key the heading of ANOTHER group prints is not this rule.
  const two = `${group('Distinguish between mass and weight', gravity)}\n### Apply the law of conservation of matter\n\n${weight}\n`;
  assert.deepEqual(hit(two), []);
  // Life sciences keeps it a preference, and a body item has no objective heading.
  assert.deepEqual(hit(group('Distinguish between mass and weight', weight), BIO), []);
  assert.deepEqual(hit(`### Mass and weight\n\n${weight}\n\n## Practice\n\n### Explain the thing\n\n${gravity}\n`), []);
});

test('in the Chemistry book a formula or an equation is never keyed as a word', () => {
  const page = (item) => `Body text.\n\n${item}\n`;
  const hit = (src, file = CHEM) => errorsOf(src, file).filter((e) => /declare answerForm/.test(e));
  const formula = (answer, question = 'Write the formula of the following compound: rubidium bromide.') => textin(question, answer);
  assert.match(hit(page(formula('RbBr')))[0], /its key "RbBr" is a chemical formula graded as a word/);
  assert.equal(hit(page(formula('Mn₃(PO₄)₂'))).length, 1);
  assert.equal(hit(page(formula('FeCl₃·2H₂O'))).length, 1, 'the hydrate dot is not the operator rule\'s to report twice');
  assert.equal(hit(page(formula('Se²⁻', 'Give the symbol for the ion with 34 protons and 36 electrons.'))).length, 1);
  // A lone symbol is a formula when the stem asks for a symbol or a formula.
  assert.equal(hit(page(formula('Be', 'Give the symbol of the lightest alkaline earth metal.'))).length, 1);
  assert.deepEqual(hit(page(formula('Be', 'To ________ or not, that is the question.'))), []);
  assert.match(hit(page(formula('H₂ + Cl₂ ⟶ 2HCl', 'Write the balanced equation.')))[0], /is an equation graded as words/);
  // Declared, it is the grader's; a name is a word; other books are not read.
  const declared = formula('RbBr').replace('answer="RbBr"', 'answer="RbBr" answerForm="formula"');
  assert.deepEqual(errorsOf(page(declared), CHEM).filter((e) => /declare answerForm|reads as a space/.test(e)), []);
  assert.deepEqual(hit(page(formula('chromium(III) oxide', 'Name the following compound: Cr₂O₃.'))), []);
  assert.deepEqual(hit(page(formula('RbBr')), BIO), []);
  // A declared hydrate is not an "operator the text grader drops".
  const hydrate = formula('FeCl₃·2H₂O').replace('answer="FeCl₃·2H₂O"', 'answer="FeCl₃·2H₂O" answerForm="formula"');
  assert.deepEqual(errorsOf(page(hydrate), CHEM).filter((e) => /reads as a space/.test(e)), []);
  // …and its stem says how the dot is typed, which the field's guide does not.
  const dot = (src) => errorsOf(src, CHEM).filter((e) => /how a centered dot is typed/.test(e));
  assert.equal(dot(page(hydrate)).length, 1);
  const told = hydrate.replace('rubidium bromide.', 'iron(III) chloride dihydrate. Type the dot as a period, as in CuSO4.5H2O.');
  assert.deepEqual(dot(page(told)), []);
  assert.deepEqual(errorsOf(page(told), CHEM).filter((e) => /ASCII chemistry/.test(e)), [], 'the typed example is not ASCII chemistry');
  assert.equal(errorsOf(page(told.replace('Type the dot as a period, as in CuSO4.5H2O.', 'Compare CuSO4.')), CHEM).filter((e) => /ASCII chemistry/.test(e)).length, 1);
  assert.deepEqual(dot(page(declared)), [], 'a formula with no dot needs no sentence');
  // A half-reaction's stem says how its electron is typed (Chemistry 4.2).
  const electron = (src) => errorsOf(src, CHEM).filter((e) => /how an electron is typed/.test(e));
  const half = formula('Sn⁴⁺(aq) + 2e⁻ ⟶ Sn²⁺(aq)', 'Complete and balance the following half-reaction: Sn⁴⁺(aq) ⟶ Sn²⁺(aq).')
    .replace('answer="Sn⁴⁺(aq) + 2e⁻ ⟶ Sn²⁺(aq)"', 'answer="Sn⁴⁺(aq) + 2e⁻ ⟶ Sn²⁺(aq)" answerForm="equation"');
  assert.equal(electron(page(half)).length, 1);
  const typed = half.replace('⟶ Sn²⁺(aq).', '⟶ Sn²⁺(aq). Type an electron as e-.');
  assert.deepEqual(electron(page(typed)), []);
  assert.deepEqual(errorsOf(page(typed), CHEM).filter((e) => /ASCII chemistry/.test(e)), [], 'the typed electron is not ASCII chemistry');
  const whole = half.replace('+ 2e⁻ ⟶ Sn²⁺', '+ 2Fe²⁺(aq) ⟶ Sn²⁺').replace('+ 2e⁻ ⟶ Sn²⁺', '+ 2Fe²⁺(aq) ⟶ Sn²⁺');
  assert.deepEqual(electron(page(whole)), [], 'an equation with no electron needs no sentence');
  // A key with a fractional coefficient says how a fraction is typed (Chemistry 2e 5.3).
  const fraction = (src) => errorsOf(src, CHEM).filter((e) => /how a fraction is typed/.test(e));
  const formation = formula('2Na(s) + C(s, graphite) + 3⁄2O₂(g) ⟶ Na₂CO₃(s)', 'Write the heat of formation reaction equation for: Na₂CO₃(s).')
    .replace('answer="2Na(s) + C(s, graphite) + 3⁄2O₂(g) ⟶ Na₂CO₃(s)"', 'answer="2Na(s) + C(s, graphite) + 3⁄2O₂(g) ⟶ Na₂CO₃(s)" answerForm="equation"');
  assert.equal(fraction(page(formation)).length, 1);
  const told2 = formation.replace('for: Na₂CO₃(s).', 'for: Na₂CO₃(s). Type a fraction as 1/2.');
  assert.deepEqual(fraction(page(told2)), []);
  assert.deepEqual(errorsOf(page(told2), CHEM).filter((e) => /ASCII chemistry|not balanced|lowest terms|is written/.test(e)), [], 'the typed fraction is no ASCII chemistry, and the key is admitted');
  assert.equal(fraction(page(formation.replace(/3⁄2/g, '½').replace('2Na(s) + C', 'Na(s) + C').replace('Na₂CO₃(s)"', 'Na₂CO₃(s)"'))).length, 1, 'a ½ key too');
  assert.deepEqual(fraction(page(half)), [], 'a whole-number equation needs no sentence');
});

test('in the Chemistry book a textin key never carries an operator the text grader drops', () => {
  const page = (item) => `Body text.\n\n${item}\n`;
  const hit = (src, file = CHEM) => errorsOf(src, file).filter((e) => /reads as a space/.test(e));
  const speed = textin('The SI derived unit of speed is ________.', 'meters/second');
  assert.equal(hit(page(speed)).length, 1);
  assert.match(hit(page(speed))[0], /its key "meters\/second" carries an operator/);
  // An accept member is graded exactly as the key is.
  const kelvin = textin('The SI base unit of temperature is the ________.', 'kelvin').replace('answer="kelvin"', 'answer="kelvin" accept="K|°K"');
  assert.match(hit(page(kelvin))[0], /its key "°K" carries/);
  assert.equal(hit(page(textin('The SI unit of density is kg per ________.', 'kilograms·cubic meter'))).length, 1);
  // A unit NAME with no operator is a fine textin, and the life-sciences books are not read.
  assert.deepEqual(hit(page(textin('The SI base unit of length is the ________.', 'meter'))), []);
  assert.deepEqual(hit(page(textin('The SI unit of volume is the ________.', 'cubic meters').replace('answer="cubic meters"', 'answer="cubic meters" accept="m3|meters cubed"'))), []);
  assert.deepEqual(hit(page(speed), BIO), []);
});

test('in the Chemistry book a stem never says "with its sign" and never runs an inline equation into the next sentence', () => {
  const fillin = (question) => `{{< fillin\n  question="${question}"\n  answer="-23"\n  answerForm="sig-figs:2 last-digit:0"\n  hint="Use the equation above."\n>}}`;
  const page = (item) => `Body text.\n\n${item}\n`;
  const sign = (src, file = CHEM) => errorsOf(src, file).filter((e) => /with its sign/.test(e));
  assert.equal(sign(page(fillin('Convert −10 °F. Enter the temperature in degrees Celsius, with its sign.'))).length, 1);
  assert.deepEqual(sign(page(fillin('Convert −10 °F. Enter the temperature in degrees Celsius.'))), []);
  assert.deepEqual(sign(page(fillin('Enter the charge with its sign.')), BIO), []);
  const run = (src, file = CHEM) => errorsOf(src, file).filter((e) => /runs into the next sentence/.test(e));
  // Chemistry 1.3's density stem as the pilot first shipped it.
  assert.equal(run(page(fillin('Density is the ratio $d = \\frac{m}{V}$ Considering that mass is extensive, explain.'))).length, 1);
  assert.deepEqual(run(page(fillin('Density is the ratio $d = \\frac{m}{V}$. Considering that mass is extensive, explain.'))), []);
  // A unit symbol after an inline equation is not a new sentence.
  assert.deepEqual(run(page(fillin('A gas has $V = 22.4$ L at $P = 101.3$ Pa. Find its temperature.'))), []);
});

test('in the Chemistry book a fill-in hint never does the arithmetic or rules on the digits', () => {
  const fillin = (hint) => `{{< fillin\n  question="Convert 80.92 °C to kelvin."\n  answer="354.07"\n  answerForm="sig-figs:5 last-digit:0"\n  hint="${hint}"\n>}}`;
  const hit = (hint, file = CHEM) => errorsOf(`Body text.\n\n${fillin(hint)}\n`, file).filter((e) => /does the item/.test(e));
  // The pilot's own hints, before and after round 3.
  for (const hint of ['Add 273.15.', 'Multiply the Celsius temperature by nine-fifths, then add 32.', 'Divide the mass by the volume.',
    'First, cube the edge length.', 'Every digit here is significant.', 'Every nonzero digit is significant.',
    'Keep the number\'s size with a placeholder zero.', 'The digit to be dropped is a final 5.']) {
    assert.equal(hit(hint).length, 1, hint);
  }
  for (const hint of ['Use the kelvin–Celsius equation above.', 'Use the definition of density.',
    'Test each zero against the rules for leading, captive, and trailing zeros.',
    'Find the first digit to be dropped, then apply the rounding rules.',
    'Apply the rounding rule for addition and subtraction.']) {
    assert.deepEqual(hit(hint), [], hint);
  }
  assert.deepEqual(hit('Add 273.15.', MATH), [], 'a math hint states its rule by design');
  // Every auto-graded kind: chapter 2's counts are text-ins and multiple choices.
  const textin = (hint) => `{{< textin\n  question="An atom has 11 protons and 12 neutrons. What is the element?"\n  answer="sodium"\n  hint="${hint}"\n>}}`;
  const choice = (hint) => `{{< multiplechoice question="Is the compound ionic or covalent?" answer="ionic" hint="${hint}" >}}\nionic\ncovalent\n{{< /multiplechoice >}}`;
  const does = (item) => errorsOf(`Body text.\n\n${item}\n`, CHEM).filter((e) => /does the item/.test(e)).length;
  assert.equal(does(textin('Add the protons and the neutrons.')), 1);
  assert.equal(does(choice('Subtract the electrons from the protons.')), 1);
  assert.equal(does(textin('Find the atomic number in the periodic table.')), 0);
});

test('in the Chemistry book the footer never prints a blank\'s key and every Key term closes with a period', () => {
  const page = (keyTerms, footer) => `Body text.\n\n## Summary\n\n- Text.\n\n## Key terms\n\n${keyTerms}\n\n## Practice\n\n### Explain the thing\n\n${textin('The force that ________ exerts on an object is its weight.', 'gravity')}\n\n---\n\n<small>${footer}</small>\n`;
  const terms = '- **mass** — fundamental property indicating amount of matter.\n- **weight** — force that gravity exerts\n  on an object.';
  const blank = (src, file = CHEM) => errorsOf(src, file).filter((e) => /footer prints an added item's key/.test(e));
  assert.equal(blank(page(terms, 'Added: a cloze on the weight sentence (blank: gravity).')).length, 1);
  assert.deepEqual(blank(page(terms, 'Added: a cloze on the Summary sentence that defines weight.')), []);
  assert.deepEqual(blank(page(terms, 'Added: a cloze (blank: gravity).'), BIO), []);
  const period = (src, file = CHEM) => errorsOf(src, file).filter((e) => /does not end with a period/.test(e));
  assert.deepEqual(period(page(terms, 'Footer.')), []);
  const open = '- **mass** — fundamental property indicating amount of matter\n- **weight** — force that gravity exerts\n  on an object';
  assert.equal(period(page(open, 'Footer.')).length, 2);
  assert.match(period(page(open, 'Footer.'))[0], /Key terms: the entry "- \*\*mass\*\*/);
  // A definition may close inside a parenthesis or a quotation.
  assert.deepEqual(period(page('- **liter (L)** — unit of volume (also, cubic decimeter.)', 'Footer.')), []);
  assert.deepEqual(period(page(open, 'Footer.'), BIO), []);
});

test('in the Chemistry book a Key term\'s alias is roman and outside the bold', () => {
  const page = (keyTerms) => `Body text.\n\n## Summary\n\n- Text.\n\n## Key terms\n\n${keyTerms}\n\n## Practice\n\n### Explain the thing\n\n${textin('The force that ________ exerts on an object is its weight.', 'gravity')}\n\n---\n\n<small>Footer.</small>\n`;
  const alias = (src, file = CHEM) => errorsOf(src, file).filter((e) => /Key terms: the alias/.test(e));
  assert.deepEqual(alias(page('- **solution** — (also, homogeneous mixture) combination of substances.')), []);
  // A symbol or an abbreviation in the bold is the term's own print, not an alias.
  assert.deepEqual(alias(page('- **cubic centimeter (cm³ or cc)** — volume of a cube with an edge length of exactly 1 cm.')), []);
  // An "(also, …)" later in the definition is the definition's own.
  assert.deepEqual(alias(page('- **liter (L)** — unit of volume (also, cubic decimeter.)')), []);
  const inBold = '- **solution (also, homogeneous mixture)** — combination of substances.';
  assert.equal(alias(page(inBold)).length, 1);
  assert.match(alias(page(inBold))[0], /is inside the bold/);
  assert.equal(alias(page('- **solution** — *(also, homogeneous mixture)* combination of substances.')).length, 1);
  assert.equal(alias(page('- **solution** — (also, *homogeneous mixture*) combination\n  of substances.')).length, 1);
  assert.equal(alias(page('- **solution** — (also, **homogeneous mixture**) combination of substances.')).length, 1);
  assert.deepEqual(alias(page(inBold), BIO), []);
});

// ---- Chemistry chapter 4: what its readers found ----------------------------

test('in the Chemistry book the footer never prints a graded item\'s key', () => {
  const fillin = (answer, form, display) => `{{< fillin\n  question="Determine the moles of CuCO₃ formed."\n  answer="${answer}"\n  answerForm="${form}"\n  answerDisplay="${display}"\n  hint="Use the stoichiometric factor."\n>}}`;
  const formula = (answer, form) => `{{< textin\n  question="Write the balanced equation."\n  answer="${answer}"\n  answerForm="${form}"\n  hint="Change only the coefficients."\n>}}`;
  const page = (item, footer) => `Body text.\n\n## Practice\n\n### Explain the thing\n\n${item}\n\n---\n\n<small>${footer}</small>\n`;
  const printed = (src, file = CHEM) => errorsOf(src, file).filter((e) => /the footer prints "/.test(e));
  const cyl = fillin('18.86', 'sig-figs:4 last-digit:0', '$18.86\\ \\text{mol}$');
  // Chemistry 4.3's footer as it first shipped.
  assert.equal(printed(page(cyl, 'Changes: the Check Your Learning, keyed with the source’s 18.86.')).length, 1);
  // As its display writes it: a power of ten's mantissa, thousands separators dropped.
  const big = fillin('1.234\\times10^{4}', 'sig-figs:4 last-digit:0', '$1.234 \\times 10^{4}\\ \\text{g}$');
  assert.equal(printed(page(big, 'Keyed with $1.234 \\times 10^{4}$ g.')).length, 1);
  assert.equal(printed(page(fillin('12340', 'sig-figs:4 last-digit:0', '$12{,}340\\ \\text{g}$'), 'Keyed 12,340 g.')).length, 1);
  // The footer may say what the page does with a key, in words.
  const silver = fillin('0.08644', 'sig-figs:4 last-digit:1', '$0.08644\\ \\text{g}$');
  assert.equal(printed(page(silver, 'The mass of oxygen, 0.08644 g, is worked from the table.')).length, 1);
  assert.deepEqual(printed(page(silver, 'The exercise answers are computed from this book’s periodic table.')), []);
  // A formula and an equation key.
  assert.equal(printed(page(formula('2NH₄NO₃ ⟶ 2N₂ + O₂ + 4H₂O', 'equation'), 'Keyed 2NH₄NO₃ ⟶ 2N₂ + O₂ + 4H₂O.')).length, 1);
  assert.equal(printed(page(formula('CuCO₃', 'formula'), 'The item keyed CuCO₃.')).length, 1);
  // Not a hit: counts, years, a two-figure key, a number inside a longer one,
  // and a formula inside a longer one. Every other book has the footer
  // rule of `footerExpressionKeyHits`, which reads the same clause.
  assert.deepEqual(printed(page(cyl, 'Changes: 38 items, 4 formula text-recall items; source 2019.')), []);
  assert.deepEqual(printed(page(cyl, 'Changes: the figure at 118.860 px.')), []);
  assert.deepEqual(printed(page(fillin('38', 'whole-number', '$38$'), 'Changes: 38 items.')), []);
  assert.deepEqual(printed(page(fillin('2019', 'sig-figs:4 last-digit:0', '$2019$'), 'Published 2019.')), []);
  assert.deepEqual(printed(page(fillin('1.4', 'sig-figs:2 last-digit:0', '$1.4\\ \\text{g}$'), 'Rounded to 1.4 g.')), []);
  assert.deepEqual(printed(page(formula('CO₂', 'formula'), 'The CO₂⁻ and the H₂CO₂ figures re-encoded.')), []);
  assert.deepEqual(printed(page(cyl, 'Changes: the Check Your Learning of the copper carbonate example.')), []);
  assert.equal(printed(page(cyl, 'Changes: keyed with the source’s 18.86.'), BIO).length, 1);
});

test('practicePeriodHeadings reads only the Practice block\'s objective headings', async () => {
  const { practicePeriodHeadings } = await import('./lints-leaks.mjs');
  const src = '## Summary\n\n### Body heading.\n\n## Practice\n\n### Balance chemical equations.\n\nText.\n\n### Write net ionic equations\n\n### Wait...\n\n## Key terms\n\n### Later heading.\n';
  assert.deepEqual(practicePeriodHeadings(src).map((h) => h.heading), ['Balance chemical equations.']);
  assert.deepEqual(practicePeriodHeadings('### No practice.\n'), []);
  // A heading that ends in math hides its period inside the math (Calculus Volume 2, 3.2).
  assert.deepEqual(practicePeriodHeadings('## Practice\n\n### Powers of $\\sin x$ and $\\cos x.$\n\n### Powers of $\\tan x$ and $\\sec x$\n').map((h) => h.heading), ['Powers of $\\sin x$ and $\\cos x.$']);
});

test('in every book a Practice heading never ends with a period', () => {
  const page = (heading) => `## Summary\n\nText.\n\n## Practice\n\n### ${heading}\n\n${textin('The ________ is balanced.', 'equation')}\n`;
  const period = (src, file = CHEM) => errorsOf(src, file).filter((e) => /Practice heading .* ends with a period/.test(e));
  assert.equal(period(page('Derive chemical equations from narrative descriptions of chemical reactions.')).length, 1);
  assert.deepEqual(period(page('Derive chemical equations from narrative descriptions of chemical reactions')), []);
  // Enforced in every book since November 12, 2026 (it was Chemistry-only
  // while 15 headings in three other books still carried the period).
  for (const file of [MATH, BIO]) {
    assert.equal(period(page('Derive chemical equations.'), file).length, 1, file);
    assert.deepEqual(period(page('Derive chemical equations'), file), [], file);
  }
  // The period may hide inside the heading's closing math (Calculus Volume 2, 3.2).
  assert.equal(period(page('Powers of $\\sin x$ and $\\cos x.$'), MATH).length, 1);
  assert.deepEqual(period(page('Powers of $\\sin x$ and $\\cos x$'), MATH), []);
});

test('in the Chemistry book a stem never sets a unit inside its math after a power of ten', () => {
  const fillin = (question, display = '$2.32 \\times 10^{8}\\ \\text{kg}$') => `{{< fillin\n  question="${question}"\n  answer="2.32\\times10^{8}"\n  answerForm="sig-figs:3 last-digit:0 scientific-notation"\n  answerDisplay="${display}"\n  hint="Use the stoichiometric factor."\n>}}`;
  const unit = (src, file = CHEM) => errorsOf(`Body text.\n\n${src}\n`, file).filter((e) => /after its power of ten inside the math/.test(e));
  assert.equal(unit(fillin('What mass of ore holds $1.00 \\times 10^{3}\\ \\text{kg}$ of copper?')).length, 1);
  assert.equal(unit(fillin('What mass of ore holds $1.00 \\times 10^{3}\\,\\text{kg}$ of copper?')).length, 1);
  assert.equal(unit(fillin('A sample of $6.02 \\times 10^{-3} \\ \\text{mol}$ is weighed.')).length, 1);
  // The unit outside the math; a unit without a power of ten; the answer display.
  assert.deepEqual(unit(fillin('What mass of ore holds $1.00 \\times 10^{3}$ kg of copper?')), []);
  assert.deepEqual(unit(fillin('What mass of ore holds $\\ce{CuCO3}$ of copper, $12.0\\ \\text{kg}$?')), []);
  assert.deepEqual(unit(fillin('What mass of ore holds $1.00 \\times 10^{3}$ kg of copper?', '$1.00 \\times 10^{3}\\ \\text{kg}$')), [], 'an answer display is not a stem');
  assert.deepEqual(unit(fillin('What mass of ore holds $1.00 \\times 10^{3}\\ \\text{kg}$ of copper?'), MATH), []);
  // Any value (chapter 5, November 14, 2026): a symbol with its value is the
  // symbol in math and the value and unit in prose.
  const value = (src) => errorsOf(`Body text.\n\n${src}\n`, CHEM).filter((e) => /after its value inside the math/.test(e));
  assert.equal(value(fillin('What mass of ore holds $12.0\\ \\text{kg}$ of copper?')).length, 1, 'a unit without a power of ten');
  assert.equal(value(fillin('Use $\\ce{SbCl3(s) + Cl2(g) -> SbCl5(s)}$ $\\Delta H^\\circ = -80\\ \\text{kJ}$ to find the change.')).length, 1);
  assert.deepEqual(value(fillin('Use $\\ce{SbCl3(s) + Cl2(g) -> SbCl5(s)}$ $\\Delta H^\\circ$ = −80 kJ to find the change.')), [], 'the ruled form');
  assert.deepEqual(value(fillin('What mass of ore holds $1.00 \\times 10^{3}\\ \\text{kg}$ of copper?')), [], 'the power-of-ten sentence alone');
});

test('in the Chemistry book a sentence gives a symbol its value with the symbol in math and the value in prose', () => {
  const hits = (src, file = CHEM) => errorsOf(`${src}\n`, file).filter((e) => /symbol's value and unit inside inline math/.test(e));
  for (const tex of [
    String.raw`q = -2.9\ \text{kJ}`,
    String.raw`T_\text{i,rebar} = 248\ {}^\circ\text{C}`,
    String.raw`c_\text{metal} = 0.13\ \text{J/g}\ {}^\circ\text{C}`,
    String.raw`\Delta H^\circ_\text{f}[\ce{O3(g)}] = +143\ \text{kJ/mol}`,
    String.raw`N = 6.022 \times 10^{23}\ \text{mol}^{-1}`,
  ]) {
    assert.equal(symbolValueUnit(tex), true, tex);
    assert.equal(hits(`Solving this gives $${tex}$, so it is settled.`).length, 1, tex);
  }
  // The ruled form; a number with no unit; arithmetic; a relation between
  // two quantities; a formula in words; a chain of equalities; display math.
  for (const body of [
    'Solving this gives $q$ = −2.9 kJ, so it is settled.',
    'Sodium has $Z = 11$.',
    String.raw`The ratio $\frac{14.82\ \text{g carbon}}{2.78\ \text{g hydrogen}} = \frac{5.33\ \text{g carbon}}{1.00\ \text{g hydrogen}}$ holds.`,
    String.raw`Since $1\ \text{ppm} = 10^{3}\ \text{ppb}$, multiply.`,
    String.raw`Here $\text{ppm} = \frac{\text{mass solute}}{\text{mass solution}} \times 10^{6}\ \text{ppm}$.`,
    String.raw`So $q = c \times m \times \Delta T = 4.184\ \text{J}$ per degree.`,
    String.raw`$$\ce{H2 + Cl2 -> 2HCl} \qquad \Delta H = -184.6\ \text{kJ}$$`,
  ]) assert.deepEqual(hits(body), [], body);
  // An answer display is a math display, and another book is not held to the form.
  const fillin = `{{< fillin\n  question="Find the enthalpy change. Enter it in kilojoules."\n  answer="-153"\n  answerForm="sig-figs:3 last-digit:0"\n  answerDisplay="$\\Delta H = -153\\ \\text{kJ}$"\n  hint="Scale the molar value."\n>}}`;
  assert.deepEqual(hits(`Body text.\n\n${fillin}`), []);
  assert.deepEqual(hits(String.raw`Solving this gives $q = -2.9\ \text{kJ}$.`, MATH), []);
});

// ---- punctuation closing a \ce{…} -------------------------------------------

test('ceTrailingPunctuation finds a period, comma, or semicolon before a \\ce closing brace', () => {
  assert.deepEqual(ceTrailingPunctuation(String.raw`\ce{H2O.}`), [{ index: 0, written: String.raw`\ce{H2O.}`, mark: '.' }]);
  assert.deepEqual(ceTrailingPunctuation(String.raw`x + \ce{NaCl(s),}`).map((h) => [h.index, h.mark]), [[4, ',']]);
  assert.deepEqual(ceTrailingPunctuation(String.raw`\ce{A -> B;} \ce{C_{(l)}.}`).map((h) => h.written), [String.raw`\ce{A -> B;}`, String.raw`\ce{C_{(l)}.}`]);
  // A hydrate dot inside, punctuation after the brace, an escaped mark, and an unclosed \ce are not.
  for (const tex of [String.raw`\ce{CuSO4.5H2O}`, String.raw`\ce{H2O}.`, String.raw`\ce{A\;}`, String.raw`\ce{H2O.`, String.raw`\ce{2H2 + O2 -> 2H2O}`]) {
    assert.deepEqual(ceTrailingPunctuation(tex), [], tex);
  }
});

test('punctuation closing a \\ce{…} is an error in every book, body and item text alike', () => {
  const body = 'Water is $\\ce{H2O.}$\n';
  const errors = errorsOf(body, CHEM);
  assert.equal(errors.length, 1);
  assert.match(errors[0], /^L1: `\\ce\{H2O\.\}` ends with `\.` inside the braces — mhchem draws it as part of the formula/);
  assert(hasError('{{< textin\n  question="Balance $\\ce{H2 + O2 -> H2O;}$ then go on."\n  answer="x"\n  hint="h"\n>}}\n', /ends with `;` inside the braces/, CHEM));
  assert(hasError('$$\\ce{A -> B,}$$\n', /ends with `,` inside the braces/, MATH));
  assert(!hasError('Water is $\\ce{H2O}$.\n', /inside the braces/, CHEM));
  assert(!hasError('```\n$\\ce{H2O.}$\n```\n', /inside the braces/, CHEM));
});

test('Chemistry chapter 6: a configuration and an ordering declare their forms and close with how they are typed', async () => {
  const { CONFIGURATION_CLOSING, ORDERING_CLOSING } = await import('./lints-leaks.mjs');
  const page = (item) => `Body text.\n\n${item}\n`;
  const item = (question, answer, form = '') => `{{< textin\n  question="${question}"\n  answer="${answer}"${form ? `\n  answerForm="${form}"` : ''}\n  hint="Fill the subshells in order of energy."\n>}}`;
  const errors = (src) => errorsOf(src, CHEM);
  const N = 'Using complete subshell notation, predict the electron configuration of the following atom: N.';
  const RANK = 'Based on their positions in the periodic table, rank the following atoms in order of increasing first ionization energy: F, Li, N, Rb.';
  // Graded as words, a configuration must be typed character for character, and an ordering in any order passes.
  assert.equal(errors(page(item(N, '1s²2s²2p³'))).filter((e) => /electron configuration graded as words — declare answerForm="configuration"/.test(e)).length, 1);
  assert.equal(errors(page(item(RANK, 'Rb < Li < N < F'))).filter((e) => /ordering graded as words .* declare answerForm="ordering"/.test(e)).length, 1);
  // Declared, each stem closes with the sentence that says how it is typed.
  const closing = (src) => errors(src).filter((e) => /has no typing guide/.test(e));
  assert.equal(closing(page(item(N, '1s²2s²2p³', 'configuration'))).length, 1);
  assert.deepEqual(closing(page(item(`${N} ${CONFIGURATION_CLOSING}`, '1s²2s²2p³', 'configuration'))), []);
  assert.equal(closing(page(item(RANK, 'Rb < Li < N < F', 'ordering'))).length, 1);
  assert.deepEqual(closing(page(item(`${RANK} ${ORDERING_CLOSING}`, 'Rb < Li < N < F', 'ordering'))), []);
  // The sentences print no key: no subshell with a count, no member.
  assert.doesNotMatch(CONFIGURATION_CLOSING, /\d/);
  assert.doesNotMatch(ORDERING_CLOSING, /\b[A-Z][a-z]?\b(?<!\bType)/);
  // Every lint is clean on the declared, closed items.
  assert.deepEqual(errors(page(item(`${N} ${CONFIGURATION_CLOSING}`, '1s²2s²2p³', 'configuration'))), []);
  assert.deepEqual(errors(page(item(`${RANK} ${ORDERING_CLOSING}`, 'Rb < Li < N < F', 'ordering'))), []);
  // A subshell is a word: "2p" under a plain textin needs no form (6.3, "Identify the subshell …").
  const subshell = item('Identify the subshell in which electrons with the following quantum numbers are found: n = 2, l = 1. Enter the subshell.', '2p');
  assert.deepEqual(errors(page(subshell)), []);
  // The footer may not print either key.
  const footer = (key, form, question, body) => `Body text.\n\n## Practice\n\n### Explain the thing\n\n${item(question, key, form)}\n\n---\n\n<small>${body}</small>\n`;
  const printed = (src) => errors(src).filter((e) => /the footer prints "/.test(e));
  assert.equal(printed(footer('1s²2s²2p³', 'configuration', `${N} ${CONFIGURATION_CLOSING}`, 'Keyed 1s²2s²2p³ from the source.')).length, 1);
  assert.equal(printed(footer('Rb < Li < N < F', 'ordering', `${RANK} ${ORDERING_CLOSING}`, 'Keyed Rb < Li < N < F from the source.')).length, 1);
  assert.deepEqual(printed(footer('Rb < Li < N < F', 'ordering', `${RANK} ${ORDERING_CLOSING}`, 'The orderings are the source’s.')), []);
  // A stem that lists its members in the key's order, or the reverse, answers the item.
  const answers = (question, key) => errors(page(item(`${question} ${ORDERING_CLOSING}`, key, 'ordering'))).filter((e) => /the stem answers the item/.test(e));
  const RADIUS = 'Based on their positions in the periodic table, list the following atoms in order of increasing radius:';
  assert.equal(answers(`${RADIUS} Mg, Ca, Rb, Cs.`, 'Mg < Ca < Rb < Cs').length, 1, 'the key\'s order');
  assert.equal(answers('List the following ions in order of increasing radius: K⁺, Ca²⁺, Al³⁺, Si⁴⁺.', 'Si⁴⁺ < Al³⁺ < Ca²⁺ < K⁺').length, 1, 'the reverse');
  assert.deepEqual(answers(`${RADIUS} Ca, Cs, Mg, Rb.`, 'Mg < Ca < Rb < Cs'), [], 'alphabetical');
  assert.deepEqual(answers(RANK, 'Rb < Li < N < F'), [], '6.5 Exercise 5 as printed: F, Li, N, Rb');
});

test('Chemistry 6.3: a set of quantum numbers declares its form, closes with how it is typed, and is not printed by its stem', async () => {
  const { QUANTUM_CLOSING, quantumStemAnswers } = await import('./lints-leaks.mjs');
  const page = (item) => `Body text.\n\n${item}\n`;
  const item = (question, answer, form = '', accept = '') => `{{< textin\n  question="${question}"\n  answer="${answer}"${form ? `\n  answerForm="${form}"` : ''}${accept ? `\n  accept="${accept}"` : ''}\n  hint="Identify the kind of orbital the outline shows."\n>}}`;
  const errors = (src) => errorsOf(src, CHEM);
  const ASK = 'Consider the orbitals shown here in outline. Write a set of quantum numbers for an electron in an orbital of type (x) in a shell with n = 4. Enter the set for the orbital of type (x).';
  // Graded as words, only the key's own set would pass.
  assert.equal(errors(page(item(ASK, '4 0 0 +1/2'))).filter((e) => /set of quantum numbers graded as words .* declare answerForm="quantum-numbers"/.test(e)).length, 1);
  // Declared, the stem closes with the sentence that says how it is typed.
  const closing = (src) => errors(src).filter((e) => /has no typing guide/.test(e));
  assert.equal(closing(page(item(ASK, '4 0 0 +1/2', 'quantum-numbers'))).length, 1);
  assert.deepEqual(closing(page(item(`${ASK} ${QUANTUM_CLOSING}`, '4 0 0 +1/2', 'quantum-numbers'))), []);
  // The sentence names the values, never a value; and it carries no math (a textin stem takes no $).
  assert.doesNotMatch(QUANTUM_CLOSING, /\d|\$/);
  // Every lint is clean on the declared, closed item.
  assert.deepEqual(errors(page(item(`${ASK} ${QUANTUM_CLOSING}`, '4 0 0 +1/2', 'quantum-numbers'))), []);
  // The key is written in print and is a possible set; no accept list (lints.mjs, through chemKeyProblem).
  const { lintHugo } = await import('./lints.mjs');
  const keyRule = (answer, accept, pattern) => lintHugo(page(item(`${ASK} ${QUANTUM_CLOSING}`, answer, 'quantum-numbers', accept)), CHEM).errors.filter((e) => pattern.test(e)).length;
  assert.equal(keyRule('4 0 0 1/2', '', /not written in print/), 1);
  assert.equal(keyRule('4 4 0 +1/2', '', /l runs from 0 to n − 1/), 1);
  assert.equal(keyRule('4 0 0 +1/2', '4 0 0 −1/2', /no accept list/), 1);
  assert.equal(keyRule('4 0 0 +1/2', '', /./), 0);
  // A stem that prints a possible set of the key's n and l answers the item; one of another subshell does not.
  const answers = (question, key) => errors(page(item(`${question} ${QUANTUM_CLOSING}`, key, 'quantum-numbers'))).filter((e) => /the stem answers the item/.test(e));
  assert.equal(answers(`${ASK} For example, 4 0 0 ½ is one.`, '4 0 0 +1/2').length, 1);
  assert.equal(answers(`${ASK} For example, n = 4, l = 0, mₗ = 0, and mₛ = −1/2.`, '4 0 0 +1/2').length, 1, 'labelled, the other spin');
  assert.deepEqual(answers(`${ASK} Not 4 1 0 ½.`, '4 0 0 +1/2'), [], 'another subshell');
  assert.equal(quantumStemAnswers(ASK, '4 0 0 +1/2'), null, 'the source stem prints n alone');
  // The footer may not print the key.
  const footer = (body) => `Body text.\n\n## Practice\n\n### Explain the thing\n\n${item(`${ASK} ${QUANTUM_CLOSING}`, '4 0 0 +1/2', 'quantum-numbers')}\n\n---\n\n<small>${body}</small>\n`;
  const printed = (src) => errors(src).filter((e) => /the footer prints "/.test(e));
  assert.equal(printed(footer('Keyed 4 0 0 +1/2 from the source.')).length, 1);
  assert.deepEqual(printed(footer('Any correct set of the shell and orbital type is accepted.')), []);
});

test('scientific-notation is declared only where the question asks for it, in every book', () => {
  const fillin = (question, form) => `Body text.\n\n{{< fillin\n  question="${question}"\n  answer="1.23\\times10^{-4}"\n  answerForm="${form}"\n  hint="Count the places the point moves."\n>}}\n`;
  const hit = (src, file) => errorsOf(src, file).filter((e) => /declares scientific-notation, but the question does not ask for it/.test(e));
  assert.equal(hit(fillin('What is the energy of the photon? Enter the energy in joules.', 'sig-figs:3 last-digit:0 scientific-notation'), CHEM).length, 1);
  assert.deepEqual(hit(fillin('Express 0.000123 in scientific notation.', 'sig-figs:3 last-digit:0 scientific-notation'), CHEM), []);
  assert.deepEqual(hit(fillin('Write the number in exponential notation.', 'sig-figs:3 last-digit:0 scientific-notation'), CHEM), []);
  assert.deepEqual(hit(fillin('What is the energy of the photon?', 'sig-figs:3 last-digit:0'), CHEM), [], 'no token, nothing asked');
  assert.equal(hit(fillin('Write 0.000123 as a decimal times a power of ten.', 'scientific-notation'), MATH).length, 1, 'every book');
});

test('Chemistry chapter 7: a formal-charge fill-in closes word for word about an element its stem prints', async () => {
  const { FORMAL_CHARGE_CLOSING } = await import('./lints-leaks.mjs');
  const close = (symbol) => FORMAL_CHARGE_CLOSING.replace('<Symbol>', symbol);
  const fillin = (question, form = 'whole-number') => `Body text.\n\n{{< fillin\n  question="${question}"\n  answer="0"\n  answerForm="${form}"\n  hint="Use the formal-charge equation."\n>}}\n`;
  const rule = (src, file = CHEM) => errorsOf(src, file).filter((e) => /a formal charge — /.test(e));
  const CO = 'Calculate the formal charge for each atom in the carbon monoxide molecule, shown in the figure above.';
  const NCL = 'Determine the formal charge for each atom in NCl₃.';
  assert.deepEqual(rule(fillin(`${NCL} ${close('Cl')}`)), []);
  assert.deepEqual(rule(fillin(`${NCL} ${close('N')}`)), []);
  assert.deepEqual(rule(fillin(`Calculate the formal charge of chlorine in the molecule BeCl₂. ${close('Cl')}`)), [], 'Cl inside BeCl₂');
  assert.equal(rule(fillin(`${NCL} ${close('O')}`)).length, 1, 'an element the stem does not print');
  assert.match(rule(fillin(`${NCL} ${close('O')}`))[0], /which the stem does not print/);
  assert.deepEqual(rule(fillin(`${CO} ${close('C')}`)), [], 'carbon, named in words');
  assert.deepEqual(rule(fillin(`${CO} ${close('O')}`)), [], 'oxygen, as "monoxide"');
  assert.equal(rule(fillin(`${CO} ${close('N')}`)).length, 1);
  assert.deepEqual(rule(fillin(`${NCL} Enter the formal charge of Cl as a signed number, the sign first, as +1 or −1.`)), [], 'another example pair (chapter 8): free, if no key of the page');
  assert.equal(rule(fillin(`${NCL} Enter the formal charge of Cl as a signed number, the sign first, as 1 or −1.`)).length, 1, 'a pair is signed');
  assert.equal(rule(fillin(`${NCL} Enter the formal charge of Cl as a number, the sign first, as +2 or −2.`)).length, 1, 'the other words are word for word');
  assert.equal(rule(fillin(`${NCL} Enter the formal charge of chlorine.`)).length, 1);
  assert.equal(rule(fillin(NCL)).length, 1, 'no closing');
  assert.equal(rule(fillin(`${NCL} ${close('Xx')}`)).length, 1, 'no element');
  assert.deepEqual(rule(fillin(`${NCL} Enter the charge.`, 'sig-figs:2 last-digit:0')), [], 'only a whole-number fill-in');
  assert.deepEqual(rule(fillin(`${NCL} Enter it.`), BIO), [], 'only the Chemistry book');
});

test('Chemistry chapter 8: an oxidation-state fill-in closes word for word, and no example pair prints a key of the page', async () => {
  const { OXIDATION_STATE_CLOSING, FORMAL_CHARGE_CLOSING } = await import('./lints-leaks.mjs');
  const fillin = (question, answer) => `{{< fillin\n  question="${question}"\n  answer="${answer}"\n  answerForm="whole-number"\n  hint="Use the rules."\n>}}\n`;
  const STEM = 'Determine the oxidation states and formal charge of the atoms in P₄S₃ and the ClO₃⁻ ion.';
  const ox = (symbol, pair = '+2 or −1') => `${STEM} ${OXIDATION_STATE_CLOSING.replace('<Symbol>', symbol).replace('+2 or −1', pair)}`;
  const fc = (symbol, pair = '+2 or −2') => `${STEM} ${FORMAL_CHARGE_CLOSING.replace('<Symbol>', symbol).replace('+2 or −2', pair)}`;
  const closing = (src) => errorsOf(src, CHEM).filter((e) => /an oxidation state — |a formal charge — /.test(e));
  const pairs = (src) => errorsOf(src, CHEM).filter((e) => /example pair/.test(e));
  // 8.2's four fill-ins: two oxidation states, two formal charges, one stem.
  const page = (fcPair) => `Body.\n\n${fillin(ox('Cl'), '5')}\n${fillin(ox('O'), '-2')}\n${fillin(fc('P', fcPair), '0')}\n${fillin(fc('S', fcPair), '0')}`;
  assert.deepEqual(closing(page('+3 or −3')), [], 'each item read against its own closing, though the stem names both');
  assert.deepEqual(pairs(page('+3 or −3')), []);
  assert.equal(pairs(page('+2 or −2')).length, 2, 'the default formal-charge pair prints O\'s oxidation state −2');
  assert.match(pairs(page('+2 or −2'))[0], /prints −2, a key of a whole-number fill-in/);
  assert.equal(closing(`Body.\n\n${fillin(ox('Xe'), '5')}`).length, 1, 'an element the stem does not print');
  assert.equal(closing(`Body.\n\n${fillin(`${STEM} Enter the oxidation state of Cl.`, '5')}`).length, 1, 'not word for word');
  assert.deepEqual(closing(`Body.\n\n${fillin(`Assign oxidation numbers to the elements in Na₂SO₄. Enter the oxidation number of S as a signed number, the sign first, as +2 or −1.`, '6')}`), [], '"oxidation number" (Knowledge Check 4–5)');
  const RUTILE = 'What is the percent by mass of titanium in rutile, a mineral that contains titanium and oxygen, if structure can be described as a closest packed array of oxide ions with titanium ions in one-half of the octahedral holes? What is the oxidation number of titanium?';
  assert.deepEqual(closing(`Body.\n\n${fillin(`${RUTILE} ${OXIDATION_STATE_CLOSING.replace('<Symbol>', 'Ti')}`, '4')}`), [], 'titanium, named in words (10.6)');
  assert.equal(pairs(`Body.\n\n${fillin(`What is the charge on the ion? Enter the charge as a signed number, the sign first, as +1 or −1.`, '1')}`).length, 1, 'every signed closing, a charge too');
});

test('Chemistry chapter 8: a hybridization label is a plain text-in keyed in print, closing with how a superscript is typed', async () => {
  const { HYBRID_CLOSING } = await import('./lints-leaks.mjs');
  const ASK = 'What is the hybridization of the selenium atom in SeF₄?';
  const t = (question, answer, extra = '') => `Body.\n\n{{< textin\n  question="${question}"\n  answer="${answer}"${extra}\n  hint="Count the regions of electron density."\n>}}\n`;
  const rule = (src, file = CHEM) => errorsOf(src, file).filter((e) => /a hybridization label — /.test(e));
  for (const key of ['sp', 'sp²', 'sp³', 'sp³d', 'sp³d²']) assert.deepEqual(rule(t(`${ASK} ${HYBRID_CLOSING}`, key)), [], key);
  assert.match(rule(t(`${ASK} ${HYBRID_CLOSING}`, 'sp3d'))[0], /Unicode superscripts/);
  assert.match(rule(t(`${ASK} ${HYBRID_CLOSING}`, 'sp^3d'))[0], /Unicode superscripts/);
  assert.match(rule(t(ASK, 'sp³d'))[0], /closes, last/);
  assert.match(rule(t(`${ASK} ${HYBRID_CLOSING} Enter the hybridization.`, 'sp³d'))[0], /closes, last/, 'the typing sentence is the last');
  assert.match(rule(t(`${ASK} ${HYBRID_CLOSING}`, 'sp³d', '\n  accept="dsp3"'))[0], /no `accept`/);
  assert.match(rule(t(`${ASK} ${HYBRID_CLOSING}`, 'sp³d', '\n  answerForm="formula"'))[0], /no `answerForm`/);
  assert.deepEqual(rule(t(ASK, 'sp3d'), BIO), [], 'the Chemistry book only');
  assert.deepEqual(rule(t('Name the subshell.', '2p')), [], 'no other key');
});

test('a character the build\'s strict KaTeX refuses inside \\text{…} is an error at the page, in every book (7.5\'s D_\\text{C≡O} broke the build)', () => {
  const rule = (src, file = CHEM) => errorsOf(src, file).filter((e) => /strict mode\) refuses inside a text group/.test(e));
  assert.equal(rule('The energy $D_\\text{C≡O}$ is large.\n').length, 1);
  assert.match(rule('The energy $D_\\text{C≡O}$ is large.\n')[0], /holds "≡" \(U\+2261\)/);
  assert.equal(rule('$$\\Delta H = D_\\text{2×H}$$\n').length, 1, 'display math, a times sign');
  assert.equal(rule('A $\\text{−3}$ charge.\n', MATH).length, 1, 'every book');
  // What strict mode takes inside a group stays legal: an en dash, a degree sign, an accent.
  assert.deepEqual(rule('Bond $D_\\text{H–H}$ at 25 $\\text{°C}$, $\\text{café}$, and $\\ce{C#O}$ outside a group.\n'), []);
});

test('Chemistry chapter 7: a stem\'s electron-pair geometry is asked before its molecular structure', () => {
  const t = (closing) => `{{< textin\n  question="What are the electron-pair geometry and the molecular structure of the following molecule or ion? ClF₅. ${closing}"\n  answer="octahedral"\n  hint="Count the regions of electron density."\n>}}\n`;
  const rule = (src) => errorsOf(src, CHEM).filter((e) => /asked after the molecular structure/.test(e));
  const EP = 'Enter the electron-pair geometry.';
  const MS = 'Enter the molecular structure.';
  assert.deepEqual(rule(`Body.\n\n${t(EP)}\n${t(MS)}`), []);
  assert.equal(rule(`Body.\n\n${t(MS)}\n${t(EP)}`).length, 1);
  assert.deepEqual(rule(`Body.\n\n${t(MS)}`), [], 'a molecular structure alone (7.6 [21])');
});

test('Chemistry: a geometry key takes its shape\'s other form as an accept member', () => {
  const t = (answer, accept) => `Body.\n\n{{< textin\n  question="Predict the molecular structure of SF₄. Enter the molecular structure."\n  answer="${answer}"${accept ? `\n  accept="${accept}"` : ''}\n  hint="Count the regions of electron density."\n>}}\n`;
  // geometry-accept-set (chemistry-ch18b.mjs) is the one rule that names a
  // missing form since December 10, 2026; the older pair rule of this file
  // said "takes accept=" for the same field and is retired.
  const rule = (src, file = CHEM) => errorsOf(src, file).filter((e) => /the geometry key "[^"]+" lacks accept=/.test(e));
  assert.deepEqual(errorsOf(t('tetrahedral'), CHEM).filter((e) => /takes accept=/.test(e)), [], 'one line for one missing form');
  const bare = `Body.\n\n{{< textin\n  question="What is the shape of the SF₄ molecule?"\n  answer="seesaw"\n  hint="Count the regions of electron density."\n>}}\n`;
  assert.equal(rule(bare).length, 1, 'a paired shape name is a geometry key whatever its closing');
  assert.equal(rule(t('tetrahedral')).length, 1);
  assert.match(rule(t('tetrahedral'))[0], /accept="tetrahedron"/);
  assert.deepEqual(rule(t('tetrahedral', 'tetrahedron')), []);
  assert.equal(rule(t('trigonal bipyramid')).length, 1, 'the noun takes the adjective');
  assert.deepEqual(rule(t('trigonal bipyramid', 'trigonal bipyramidal')), []);
  assert.equal(rule(t('seesaw', 'sawhorse')).length, 2, 'the open form of each name it holds: see saw, saw horse');
  assert.deepEqual(rule(t('seesaw', 'sawhorse|see saw|saw horse')), []);
  assert.deepEqual(rule(t('linear')), [], 'a name with one form');
});

test('Chemistry chapter 7: a footer that keeps a defect "as printed" needs a Source note on the page', () => {
  const rule = (src) => errorsOf(src, CHEM).filter((e) => /no `\*Source note:\*`/.test(e));
  const footer = '\n---\n\n<small>Changes: the dropped minus sign in the last line kept as printed.</small>\n';
  assert.equal(rule(`Body text.\n${footer}`).length, 1);
  assert.deepEqual(rule(`Body text.\n\n*Source note:* the source drops a minus sign here.\n${footer}`), []);
  assert.deepEqual(rule('Body text.\n\n<small>Changes: none.</small>\n'), []);
});

test('Chemistry: a heading of the page called "the … section" is a subsection (7.3)', () => {
  const rule = (src, file = CHEM) => errorsOf(src, file).filter((e) => /names a heading of this page/.test(e));
  const page = (sentence) => `## Lewis Symbols\n\nText.\n\n## Formal Charge\n\n${sentence}\n`;
  assert.equal(rule(page('As the Lewis Symbols section above shows, the dots are electrons.')).length, 1);
  assert.match(rule(page('See the Lewis Symbols section above.'))[0], /the Lewis Symbols subsection/);
  assert.deepEqual(rule(page('See the Lewis Symbols subsection above.')), []);
  assert.deepEqual(rule(page('See [Section 7.3 Lewis Symbols and Structures](/x/) and the Bond Energies section of that page.')), [], 'a numbered Section, a heading of another page');
  assert.deepEqual(rule(page('See the Lewis Symbols section above.'), BIO), [], 'Chemistry only');
});

test('Chemistry: a charge closes number first and declares `charge`, each only with the other (Derek, November 16, 2026)', async () => {
  const { CHARGE_CLOSING } = await import('./lints-leaks.mjs');
  const fillin = (question, form, answer = '4') => `Body.\n\n{{< fillin\n  question="${question}"\n  answer="${answer}"\n  answerForm="${form}"\n  hint="Use the definition of charge."\n>}}\n`;
  const ASK = 'An ion of platinum has a mass number of 195 and contains 74 electrons. What is its charge?';
  const rule = (src) => errorsOf(src, CHEM).filter((e) => /a charge closes|charge closing|`charge` is declared|asks a charge sign first|example pair/.test(e));
  assert.deepEqual(rule(fillin(`${ASK} ${CHARGE_CLOSING}`, 'whole-number charge')), []);
  assert.equal(rule(fillin(`${ASK} Enter the charge as a signed number, the sign first, as +1 or −1.`, 'whole-number')).length, 1, 'the old closing');
  assert.equal(rule(fillin(`${ASK} ${CHARGE_CLOSING}`, 'whole-number')).length, 1, 'the closing without the token');
  assert.equal(rule(fillin(`${ASK} Enter the charge.`, 'whole-number charge')).length, 1, 'the token without the closing');
  assert.equal(rule(fillin(`${ASK} ${CHARGE_CLOSING}`, 'charge')).length, 1, 'the token alone');
  assert.equal(rule(fillin(`${ASK} ${CHARGE_CLOSING}`, 'whole-number charge', '1')).length, 1, 'the example pair prints the key 1+');
});

test('Chemistry: a charge closing prints "1+ or 1−", and another pair only where the page keys one of the two (Derek, December 29, 2026)', async () => {
  const { chargeClosing, withoutFormClosing } = await import('./lints-leaks.mjs');
  const fillin = (question, answer, form = 'whole-number charge') => `{{< fillin\n  question="${question}"\n  answer="${answer}"\n  answerForm="${form}"\n  hint="Use the definition of charge."\n>}}\n`;
  const close = (pair) => `Enter the charge with its number first and then its sign, as ${pair}.`;
  const ASK = 'A chlorine atom gains one electron. What is the charge of the ion?';
  const rule = (...items) => errorsOf(`Body.\n\n${items.join('\n')}`, CHEM).filter((e) => /a charge closes|charge closing|`charge` is declared|asks a charge sign first|example pair/.test(e));
  // A page that keys 1−: the fixed pair prints it, another does not.
  assert.match(rule(fillin(`${ASK} ${close('1+ or 1−')}`, '-1'))[0], /example pair \("as 1\+ or 1−\."\) prints 1−, a key/);
  assert.deepEqual(rule(fillin(`${ASK} ${close('2+ or 2−')}`, '-1')), []);
  assert.deepEqual(rule(fillin(`${ASK} ${close('3+ or 2−')}`, '-1')), [], 'two sizes');
  // The other pair is held to the page's keys too, a second item's included.
  assert.match(rule(fillin(`${ASK} ${close('2+ or 2−')}`, '2'))[0], /prints 2\+, a key/);
  assert.equal(rule(fillin(`${ASK} ${close('2+ or 2−')}`, '-1'), fillin('How many protons does it hold? Enter the number of protons.', '2', 'whole-number')).length, 1, 'a count of the page');
  // …and it is the fixed pair wherever the page keys neither of its numbers.
  const FIXED = /example pair is "\d\+ or \d−", and no whole-number fill-in of this page keys 1\+ or 1−/;
  assert.match(rule(fillin(`${ASK} ${close('2+ or 2−')}`, '-3')).join(), FIXED, 'another pair where 1+ or 1− is no key');
  assert.equal(rule(fillin(`${ASK} ${close('1+ or 2−')}`, '-3')).filter((e) => FIXED.test(e)).length, 1, 'half of another pair');
  assert.deepEqual(rule(fillin(`${ASK} ${close('1+ or 1−')}`, '-3')), []);
  assert.deepEqual(rule(fillin(`${ASK} ${close('2+ or 2−')}`, '1')), [], 'a key of 1+ frees the pair too');
  assert.deepEqual(rule(fillin(`${ASK} ${close('2+ or 2−')}`, '-3'), fillin(`${ASK} ${close('2+ or 2−')}`, '-1')), [], 'one page, one pair: the item keyed 1− frees its neighbor\'s');
  // The words around the pair stay word for word, and the pair is one of each sign, number first.
  for (const wrong of [close('+2 or −2'), close('2+ or 3+'), close('2− or 2+'), close('0+ or 1−'), close('2+'), 'Enter the charge, as 2+ or 2−.', `${close('2+ or 2−')} Show your work.`]) assert.equal(rule(fillin(`${ASK} ${wrong}`, '-1')).filter((e) => /a charge closes word for word/.test(e)).length, 1, wrong);
  // The closing without its token is still asked for it, whatever its pair.
  assert.equal(rule(fillin(`${ASK} ${close('2+ or 2−')}`, '-1', 'whole-number')).length, 1);
  assert.equal(chargeClosing(`${ASK} ${close('2+ or 2−')}`), close('2+ or 2−'));
  assert.equal(chargeClosing(ASK), null);
  // The rules that tell one exercise's parts set the closing aside, whatever its pair.
  for (const pair of ['1+ or 1−', '2+ or 2−']) assert.equal(withoutFormClosing(`${ASK} ${close(pair)}`), ASK, pair);
  assert.equal(withoutFormClosing(`${ASK} Type any superscript as an ordinary number.`), ASK);
});

test('Chemistry 12.3: a rate law declares its form; declared, it needs no closing sentence and is linted as a key', async () => {
  const page = (item) => `Body text.\n\n${item}\n`;
  const item = (answer, form = '', accept = '') => `{{< textin\n  question="Nitrosyl chloride, NOCl, decomposes to NO and Cl₂: 2NOCl(g) ⟶ 2NO(g) + Cl₂(g). Determine the rate law, the rate constant, and the overall order for this reaction from the following data, shown in the table above."\n  answer="${answer}"${form ? `\n  answerForm="${form}"` : ''}${accept ? `\n  accept="${accept}"` : ''}\n  hint="Ask by what factor the rate changes when the concentration doubles."\n>}}`;
  const errors = (src) => errorsOf(src, CHEM);
  // Graded as words, the factors' brackets and orders are dropped.
  assert.equal(errors(page(item('rate = k[NOCl]²'))).filter((e) => /rate law graded as words — declare answerForm="rate-law"/.test(e)).length, 1);
  assert.deepEqual(errors(page(item('rate = k[NOCl]²', 'rate-law'))).filter((e) => /rate|answerForm|accept|typing guide/.test(e)), []);
  // The key is written in print, with no accept list (lints.mjs, through chemKeyProblem).
  const { lintHugo } = await import('./lints.mjs');
  const keyRule = (answer, accept, pattern) => lintHugo(page(item(answer, 'rate-law', accept)), CHEM).errors.filter((e) => pattern.test(e)).length;
  assert.equal(keyRule('rate = k[NOCl]²', '', /rate law|not written in print|accept/), 0);
  assert.equal(keyRule('rate = k[NOCl]^2', '', /not written in print/), 1);
  assert.equal(keyRule('rate = k[NOCl]²', 'k[NOCl]^2', /no accept list/), 1);
});

test('Chemistry 17.2: a cell schematic declares its form, closes with how the lines are typed, and is linted as a key', async () => {
  const { CELL_CLOSING } = await import('./lints-leaks.mjs');
  const ASK = 'Write a cell schematic for the following cell reaction, using platinum as an inert electrode as needed: Mg(*s*) + Ni²⁺(*aq*) ⟶ Mg²⁺(*aq*) + Ni(*s*).';
  const KEY = 'Mg(s) | Mg²⁺(aq) ‖ Ni²⁺(aq) | Ni(s)';
  const item = (question, answer, form = 'cell', accept = '') => `Body text.\n\n{{< textin\n  question="${question}"\n  answer="${answer}"${form ? `\n  answerForm="${form}"` : ''}${accept ? `\n  accept="${accept}"` : ''}\n  hint="Find the species oxidized and the species reduced."\n>}}\n`;
  const errors = (src) => errorsOf(src, CHEM);
  const LONG = `${ASK} Type | for a single line and || for the double line, and leave out concentrations.`;
  const SHORT = `Omitting solute concentrations and spectator ion identities, write the schematic for a galvanic cell whose net cell reaction is the following: Sn⁴⁺(*aq*) + Zn(*s*) ⟶ Sn²⁺(*aq*) + Zn²⁺(*aq*). ${CELL_CLOSING}`;
  assert.equal(CELL_CLOSING, 'Type | for a single line and || for the double line.');
  const closingRule = (src) => errors(src).filter((e) => /cell schematic's field has no typing guide/.test(e));
  assert.deepEqual(closingRule(item(LONG, KEY)), []);
  assert.deepEqual(closingRule(item(SHORT, 'Zn(s) | Zn²⁺(aq) ‖ Sn⁴⁺(aq), Sn²⁺(aq) | Pt(s)')), [], 'a stem that already omits concentrations closes with the short sentence');
  assert.equal(closingRule(item(ASK, KEY)).length, 1, 'no closing');
  assert.equal(closingRule(item(`${ASK} ${CELL_CLOSING}`, KEY)).length, 1, 'a stem that says nothing of concentrations closes with the long sentence');
  assert.equal(closingRule(item(`${ASK} Type | for a single line and || for the double line, and leave out concentrations. Enter the schematic.`, KEY)).length, 1, 'the sentence closes the stem');
  // An element of the key the stem never prints (an inert electrode) is named in the stem.
  const inertRule = (src) => errors(src).filter((e) => /the key's Pt is nowhere in the stem/.test(e));
  assert.equal(inertRule(item(SHORT, 'Zn(s) | Zn²⁺(aq) ‖ Sn⁴⁺(aq), Sn²⁺(aq) | Pt(s)')).length, 1, 'platinum keyed, never named');
  assert.deepEqual(inertRule(item(SHORT.replace('is the following:', 'is the following, using platinum as an inert electrode as needed:'), 'Zn(s) | Zn²⁺(aq) ‖ Sn⁴⁺(aq), Sn²⁺(aq) | Pt(s)')), []);
  assert.deepEqual(errors(item(LONG, KEY)).filter((e) => /is nowhere in the stem/.test(e)), [], 'every element of the key is in the reaction');
  // Graded as words, or under the formula form: an error.
  assert.equal(errors(item(LONG, KEY, '')).filter((e) => /is a cell schematic graded as words — declare answerForm="cell"/.test(e)).length, 1);
  const { lintHugo } = await import('./lints.mjs');
  const keyRule = (answer, form, accept, pattern) => lintHugo(item(LONG, answer, form, accept), CHEM).errors.filter((e) => pattern.test(e)).length;
  assert.equal(keyRule(KEY, 'formula', '', /is a cell schematic — declare answerForm="cell"/), 1);
  assert.equal(keyRule(KEY, 'cell', '', /schematic|print|accept|concentration|double line/), 0);
  assert.equal(keyRule('Mg(s) | Mg²⁺(aq) || Ni²⁺(aq) | Ni(s)', 'cell', '', /not written in print/), 1);
  assert.equal(keyRule('Mg(s) | 1 M Mg²⁺(aq) ‖ Ni²⁺(aq) | Ni(s)', 'cell', '', /concentration/), 1);
  assert.equal(keyRule('Mg(s) | Mg²⁺(aq) | Ni²⁺(aq) | Ni(s)', 'cell', '', /exactly one double line/), 1);
  assert.equal(keyRule(KEY, 'cell', 'Mg(s) | Mg²⁺(aq) ‖ Ni²⁺(aq) | Ni(s)', /no accept list/), 1);
  // The footer never prints the key.
  const footer = `${item(LONG, KEY)}\n<small>This section is adapted. Changes: the schematic ${KEY} keyed.</small>\n`;
  assert.equal(errors(footer).filter((e) => /the footer prints/.test(e)).length, 1);  // The footer counts them as "schematic text-recall items" (lints.mjs, one phrase per kind).
  const census = (phrase) => lintHugo(`${item(LONG, KEY)}\n<small>This section is adapted: 5 ${phrase}.</small>\n`, CHEM).errors.filter((e) => /footer names a kind of item/.test(e)).length;
  assert.equal(census('schematic text-recall items'), 0);
  for (const slip of ['schematic items', 'cell-schematic items', 'cell text-recall items', 'cell-schematic text-recall items']) assert.equal(census(slip), 1, slip);
});

test('Chemistry 12.3: a rate law the body prints above a rate-law item is named in the footer ("prints the rate law")', async () => {
  const { bodyRateLaws } = await import('./lints-leaks.mjs');
  const item = (answer) => `{{< textin\n  question="Nitrogen monoxide reacts with chlorine according to the equation: 2NO(g) + Cl₂(g) ⟶ 2NOCl(g). What is the rate law?"\n  answer="${answer}"\n  answerForm="rate-law"\n  hint="Compare two trials in which only one concentration changes."\n>}}`;
  const footer = (clause) => `\n\n<small>This section is adapted from a source. Changes: ${clause}.</small>\n`;
  const rule = (src, file = CHEM) => errorsOf(src, file).filter((e) => /prints its key's law/.test(e));
  const chain = 'The rate law is\n\n$$\\text{rate} = k[\\ce{NO}]^m[\\ce{Cl2}]^n = k[\\ce{NO}]^2[\\ce{Cl2}]$$\n\n';
  // The law at the end of a chain in display math, the factors in another order than the key's.
  assert.equal(rule(`${chain}${item('rate = k[Cl₂][NO]²')}${footer('capitals and periods added')}`).length, 1);
  assert.deepEqual(rule(`${chain}${item('rate = k[Cl₂][NO]²')}${footer('the worked example above the Practice block prints the rate law that the nitrogen monoxide exercise asks')}`), []);
  // In prose, in Unicode.
  assert.equal(rule(`The law is rate = k[NO]²[Cl₂] here.\n\n${item('rate = k[NO]²[Cl₂]')}${footer('none')}`).length, 1);
  // Below the item too, since November 27, 2026 (the whole body is read).
  assert.equal(rule(`${item('rate = k[NO]²[Cl₂]')}\n\n${chain}${footer('none')}`).length, 1);
  // Another law, a law with a letter for its order, or the item's own stem: no hit.
  assert.deepEqual(rule(`The law is rate = k[NO][Cl₂]² here.\n\n${item('rate = k[NO]²[Cl₂]')}${footer('none')}`), []);
  assert.deepEqual(rule(`$$\\text{rate} = k[\\ce{NO}]^m[\\ce{Cl2}]^n$$\n\n${item('rate = k[NO]')}${footer('none')}`), []);
  assert.deepEqual(rule(`{{< textin question="The law is rate = k[NO]²[Cl₂]. Write it." answer="rate = k[NO]²[Cl₂]" answerForm="rate-law" hint="h" >}}${footer('none')}`), []);
  // Another book is not read.
  assert.deepEqual(rule(`${chain}${item('rate = k[NO]²[Cl₂]')}${footer('none')}`, BIO), []);
  assert.deepEqual(bodyRateLaws('rate = k[NO]²[Cl₂]').map((law) => law.canon), ['k [Cl2]^1 [NO]^2']);
});

test('a change in an ICE table, an expression in x, never carries "Type a fraction as 1/2." (Chemistry 2e 13.4)', () => {
  const item = (answer, question) => `Body text.\n\n{{< fillin\n  question="${question}"\n  answer="${answer}"\n  hint="Use the coefficients."\n>}}\n`;
  const stem = 'Complete the following partial ICE table. $\\ce{4NH3(g) + 3O2(g) <=> 2N2(g) + 6H2O(g)}$. The change for O₂ is $+x$. Enter the change for NH₃ in terms of $x$.';
  const refused = (src) => errorsOf(src, CHEM).filter((e) => /no fraction sentence fits/.test(e));
  assert.equal(refused(item('\\frac{4}{3}x', `${stem} Type a fraction as 1/2.`)).length, 1);
  assert.equal(refused(item('-\\frac{2}{3}x', `${stem} Type a fraction as 1/2.`)).length, 1);
  assert.equal(refused(item('-2x', `${stem} Type a fraction as 1/2.`)).length, 1);
  assert.deepEqual(refused(item('\\frac{4}{3}x', stem)), [], 'without the sentence: nothing required of it');
  assert.deepEqual(errorsOf(item('\\frac{4}{3}x', stem), CHEM).filter((e) => /how a fraction is typed/.test(e)), [], 'and no lint asks for the sentence');
  assert.deepEqual(refused(item('0.50', `What is it? Type a fraction as 1/2.`)), [], 'a number key is not an expression in a variable');
});

// November 30, 2026: an equation field's accept members are equations, not
// words — searched for as equations, either way round, never as word runs.
test('an equation field\'s accept member is searched for as an equation, either way round', () => {
  const field = { kind: 'textin', params: { answer: 'NH₃(aq) + H⁺(aq) ⟶ NH₄⁺(aq)', answerForm: 'equation', accept: 'NH₃(aq) + H₂O(l) ⟶ NH₄⁺(aq) + OH⁻(aq)' } };
  const above = (stem) => ({ kind: 'textin', params: { question: stem, hint: 'x' } });
  assert.deepEqual(directlyAboveLeak(above('Ammonia in water: $\\ce{NH3 + H2O -> NH4+ + OH-}$.'), field),
    { field: 'stem', member: 'NH₃(aq) + H₂O(l) ⟶ NH₄⁺(aq) + OH⁻(aq)', norm: 'the same equation' });
  assert.equal(directlyAboveLeak(above('Written back: NH₄⁺ + OH⁻ ⇌ NH₃ + H₂O'), field).norm, 'its reverse');
  // The member's words without its equation are no leak (they were, read as words).
  assert.equal(directlyAboveLeak(above('Name NH3 aq H2O l NH4 aq OH aq in turn.'), field), null);
  assert.equal(directlyAboveLeak(above('Another reaction: NH₃ + HCl ⟶ NH₄⁺ + Cl⁻.'), field), null);
  const sc = { kind: 'selfcheck', params: {}, inner: 'Sample answer: $\\ce{NH4+ + OH- -> NH3 + H2O}$.' };
  assert.deepEqual(selfcheckForwardLeak(sc, field), { field: 'model answer', member: 'NH₃(aq) + H₂O(l) ⟶ NH₄⁺(aq) + OH⁻(aq)', norm: 'its reverse' });
  assert.equal(selfcheckForwardLeak({ ...sc, inner: 'Sample answer: water takes no part.' }, field), null);
});

test('a formula text-in\'s key printed only as a concentration label in a reveal is no leak (15.1, printed 15(d) above 45(d))', () => {
  const sc = { kind: 'selfcheck', inner: '[OH⁻] = $2.8 \\times 10^{-3}$ *M*; $5.7 \\times 10^{-12}$ *M* = [Zn²⁺].\n===CHECKS===\n[OH⁻] = 2.8 × 10⁻³ M' };
  const reagent = { kind: 'textin', params: { answer: 'OH⁻', answerForm: 'formula' } };
  assert.equal(selfcheckForwardLeak(sc, reagent), null);
  // …printed as a species outside the brackets, it still leaks.
  const named = { kind: 'selfcheck', inner: 'Add OH⁻ until [OH⁻] = 0.050 *M*.\n===CHECKS===\nadd OH⁻' };
  assert.equal(selfcheckForwardLeak(named, reagent)?.member, 'OH⁻');
  // A key that is no formula keeps its bracketed reading.
  assert.ok(selfcheckForwardLeak(sc, { kind: 'textin', params: { answer: 'OH⁻' } }));
});

test('a multiple choice keyed with an ion, printed only as a concentration label in a reveal, is no leak (15.1, printed 45(d) as a choice)', () => {
  const sc = { kind: 'selfcheck', closed: true, params: {}, inner: '[OH⁻] = $2.8 \\times 10^{-3}$ *M*; $5.7 \\times 10^{-12}$ *M* = [Zn²⁺].\n===CHECKS===\n[OH⁻] = 2.8 × 10⁻³ M' };
  const choice = { kind: 'multiplechoice', closed: true, params: { question: 'Zn²⁺ and Sr²⁺. Which ion, added, separates them?', answer: 'OH⁻' }, inner: '\nOH⁻\nS²⁻\nSO₄²⁻\nCl⁻\n' };
  assert.equal(selfcheckForwardLeak(sc, choice), null);
  const named = { kind: 'selfcheck', closed: true, params: {}, inner: 'Add OH⁻ to precipitate the zinc.\n===CHECKS===\nadd OH⁻' };
  assert.equal(selfcheckForwardLeak(named, choice)?.member, 'OH⁻', 'printed outside brackets it still leaks');
});

// Chemistry 2e 18.4's printed 49 lists its members with semicolons and
// "and" ("F; Cl; O; and S."): a stem that so lists the key's order or its
// reverse answers the item as surely as a comma list (December 9, 2026).
test('an ordering stem listed with semicolons is read for the key\'s order and its reverse', async () => {
  const { orderingStemAnswers } = await import('./lints-leaks.mjs');
  const key = 'S < Cl < O < F';
  assert.ok(orderingStemAnswers('Arrange the following in order of increasing electronegativity: F; O; Cl; and S.', key));
  assert.ok(orderingStemAnswers('Arrange the following in order of increasing electronegativity: S; Cl; O; and F.', key));
  assert.equal(orderingStemAnswers('Arrange the following in order of increasing electronegativity: F; Cl; O; and S.', key), null);
  assert.ok(orderingStemAnswers('List the following atoms in order of increasing radius: Mg, Ca, Rb, Cs.', 'Mg < Ca < Rb < Cs'));
});

// Chemistry's key-term-alias-before-dash, on for the life sciences
// (December 12, 2026): Microbiology's eight bullets set a parenthesis between
// the bold headword and the dash; the book's Glossary puts it inside the
// headword (an abbreviation, a second name) or before the definition (a
// plural, an "also").
test('life sciences: a Key-terms parenthesis between the headword and the dash is refused', () => {
  const MICRO = 'content/life-health-sciences/microbiology/11-mechanisms-of-microbial-genetics/06-how-asexual-prokaryotes-achieve-genetic-diversity.md';
  const page = (bullet) => `## Key terms\n\n${bullet}\n\n## Practice\n`;
  for (const file of [MICRO, BIO, AP]) {
    assert.ok(hasError(page('- **F plasmid** (fertility factor) — bacterial plasmid in *E. coli*.'), /between the headword and the dash.*\*\*F plasmid \(fertility factor\)\*\*/, file), file);
    assert.ok(hasError(page('- **protozoan** (plural: protozoa) — a unicellular eukaryotic organism, usually motile.'), /between the headword and the dash/, file), file);
  }
  assert.ok(!hasError(page('- **F plasmid (fertility factor)** — bacterial plasmid in *E. coli*.'), /between the headword and the dash/, MICRO), 'inside the bold, as the glossary headword prints it');
  assert.ok(!hasError(page('- **protozoan** — (plural: protozoa) a unicellular eukaryotic organism, usually motile.'), /between the headword and the dash/, MICRO), 'after the dash');
  assert.ok(!hasError(page('- **lysis** — destruction of the host cell (by a phage).'), /between the headword and the dash/, MICRO), 'a parenthesis in the definition');
  assert.ok(!hasError('- **F plasmid** (fertility factor) — no Key terms heading.\n', /between the headword and the dash/, MICRO));
});

// ---- a Source note or the footer printing a key -----------------------------
// Calculus Volume 1 §5.4 (December 20, 2026): a Source note printed its
// fill-in's key and the next one's, another a checkpoint's "17.5", and the
// footer a key — no gate caught them.

test('a Source note may not print an adjacent fill-in or multiple-choice key; the footer no expression key', () => {
  const fill = (question, answer) => `{{< fillin\n  question="${question}"\n  answer="${answer}"\n  hint="Reread the example."\n>}}`;
  const page = (...parts) => `## Practice\n\n### Integrate\n\n${parts.join('\n\n')}\n`;
  const items = (src) => ['fillin', 'multiplechoice'].flatMap((kind) => [...shortcodes(src, kind)].map((sc) => ({ kind, ...sc })))
    .sort((a, b) => a.index - b.index);
  const noteHits = (src) => sourceNoteKeyHits(src, items(src)).map((hit) => hit.key);

  // the item's key and the next item's, spacing and \tfrac aside
  const leak = page(
    fill('Find $F(t)$.', 't^2-6t+18'),
    '*Source note:* the source keys this $t^{2} - 6t + 18$ and the next $\\tfrac{3}{4}$.',
    fill('Find the ratio.', '\\frac{3}{4}'),
  );
  assert.deepEqual(noteHits(leak), ['t^2-6t+18', '\\frac{3}{4}']);
  assert.deepEqual(noteHits(page(fill('Find the time.', '17.5'), '*Source note:* the source prints 17.5 seconds.')), ['17.5']);
  assert.deepEqual(noteHits(page(fill('Find the count.', '12500'), '*Source note:* the source prints $12{,}500$.')), ['12500']);
  assert.deepEqual(noteHits(page(mc('Which is it?', 'the radius', ['the radius', 'the diameter']), '*Source note:* the source keys the radius.')), ['the radius']);
  // a key inside a longer number, or across a heading, is not printed
  assert.deepEqual(noteHits(page(fill('Find the time.', '17.5'), '*Source note:* the source prints 17.55 seconds.')), []);
  assert.deepEqual(noteHits(page(fill('Find $F(t)$.', 't^2-6t+18'), '*Source note:* $t^2-6t+180$.')), []);
  assert.deepEqual(noteHits(`## Practice\n\n### One\n\n${fill('Find it.', '17.5')}\n\n### Two\n\n*Source note:* 17.5 is the source's.\n`), []);
  // only the nearest fill-in each way
  assert.deepEqual(noteHits(page(fill('First.', '17.5'), fill('Second.', '4'), '*Source note:* the source prints 17.5.')), []);

  // the footer: an expression or a 3+-figure decimal or fraction, never a count
  assert.equal(footerExpressionKey('t^2-6t+18'), true);
  assert.equal(footerExpressionKey('17.5'), true);
  assert.equal(footerExpressionKey('\\frac{125}{4}'), true);
  assert.equal(footerExpressionKey('2'), false);
  assert.equal(footerExpressionKey('2019'), false);
  assert.equal(footerExpressionKey('\\frac{1}{2}'), false);
  assert.equal(footerExpressionKey('2.5'), false);
  const footed = (answer, footer) => {
    const src = `${page(fill('Find it.', answer))}\n<small>${footer}</small>\n`;
    return footerExpressionKeyHits(src, items(src)).map((hit) => hit.key);
  };
  assert.deepEqual(footed('t^2-6t+18', 'Changes: the key $t^2 - 6t + 18$ is the source\'s.'), ['t^2-6t+18']);
  assert.deepEqual(footed('17.5', 'Changes: the checkpoint is keyed 17.5.'), ['17.5']);
  assert.deepEqual(footed('2', 'Changes: 2 items are added.'), []);

  // narrowed: a short key or a lone constant or radical in the footer, a
  // one-digit key or a yes/no option in a note
  for (const key of ['2\\pi', '\\frac{\\pi}{2}', '3e', '\\frac{3\\pi}{4}', '\\pi', '-\\infty', '\\sqrt3', '\\frac{\\sqrt2}{2}', 'y=3', 'x^2', 'a']) {
    assert.equal(footerExpressionKey(key), false, key);
  }
  assert.equal(footerExpressionKey('2\\sqrt{3}x'), true);
  assert.deepEqual(noteHits(page(fill('Find the state.', '5'), '*Source note:* the source prints 5.')), []);
  assert.deepEqual(noteHits(page(mc('Is it?', 'no', ['yes', 'no']), '*Source note:* the source says no.')), []);

  // errors on every book
  const CALC = 'content/math/calculus-volume-1/05-integration/04-integration-formulas-and-the-net-change-theorem.md';
  assert(errorsOf(leak, CALC).some((e) => /a Source note prints "t\^2 - 6t \+ 18", the key of the adjacent fillin/.test(e)));
  const footer = `${page(fill('Find it.', '17.5'))}\n<small>keyed 17.5</small>\n`;
  assert(errorsOf(footer, CALC).some((e) => /the footer prints "17\.5"/.test(e)));
  assert(errorsOf(leak, MATH).some((e) => /a Source note prints/.test(e)), 'on outside Calculus');
  assert(errorsOf(footer, MATH).some((e) => /the footer prints "17\.5"/.test(e)), 'on outside Calculus');
});

test('the footer never prints a multiple-choice key written as mathematics', () => {
  const MATH_PAGE = 'content/math/precalculus/12-introduction-to-calculus/02-x.md';
  const page = (item, footer) => `Body text.\n\n## Practice\n\n### Find the thing\n\n${item}\n\n---\n\n<small>${footer}</small>\n`;
  const printed = (src, file = MATH_PAGE) => errorsOf(src, file).filter((e) => /the footer prints ".*the keyed option of/.test(e));
  const quotient = mc('Find the average rate of change.', '$\\tfrac{1}{\\sqrt{x+h}+\\sqrt{x}}$', ['$\\tfrac{1}{\\sqrt{x+h}+\\sqrt{x}}$', '$\\tfrac{-1}{\\sqrt{x+h}+\\sqrt{x}}$']);
  // Precalculus 12.2's footer as it stood: the correct option printed whole.
  assert.equal(printed(page(quotient, 'Its correct option, $\\tfrac{1}{\\sqrt{x+h}+\\sqrt{x}}$, corrects a sign.')).length, 1);
  assert.equal(printed(page(quotient, 'Its correct option, $\\tfrac{1}{\\sqrt{x+h}+\\sqrt{x}}$, corrects a sign.'), CHEM).length, 1, 'every book');
  // The source's wrong option, and the item named by what it asks, are no hit.
  assert.deepEqual(printed(page(quotient, 'Its correct option corrects the printed $\\tfrac{-1}{\\sqrt{x+h}+\\sqrt{x}}$.')), []);
  // An option in words, a short one, and a lone constant are not read.
  assert.equal(footerOptionKey('$w=f(d)$'), true);
  for (const option of ['no solution', 'does not exist', 'the law of multiple proportions', '$x^2$', '$\\pi$', '8 AM', '12']) {
    assert.equal(footerOptionKey(option), false, option);
  }
  assert.deepEqual(printed(page(mc('How many solutions?', 'no solution', ['no solution', 'one solution']), 'Items offering no solution are multiple choice.')), []);
});

test('a coefficient with its unit that multiplies a variable is part of an expression (Physics 1, 3.2)', () => {
  for (const tex of [String.raw`x(t) = (-3\ \text{m/s}^2)t^2`, String.raw`x(t) = \left(4.0\ \text{m/s}\right)t`, String.raw`\omega = (2.0\ \text{rad/s}^2)\tau`]) assert.equal(stemValueUnit(tex), false, tex);
  for (const tex of [String.raw`a = -3\ \text{m/s}^2`, String.raw`x(t) = (-3\ \text{m/s}^2)t^2 + 5\ \text{m}`, String.raw`(2.0\ \text{km})\hat{\mathbf{i}}`, String.raw`(3\ \text{m})(4\ \text{m})`]) assert.equal(stemValueUnit(tex), true, tex);
});

test('a coefficient with its unit multiplies a function or a braced sum too (Physics 1, 7.1, Problem 43)', () => {
  for (const tex of [String.raw`y(x) = {(10\ \text{m})\{1 + \cos[(0.1\ \text{m}^{-1})x]\}}`, String.raw`F(x) = {(10\ \text{N})\sin[(0.1\ \text{m}^{-1})x]}`, String.raw`y = (10\ \text{m})\left\{1 + x\right\}`, String.raw`v = (2\ \text{m/s})\exp(-t)`, String.raw`v = (2\ \text{m/s})\ln x`]) assert.equal(stemValueUnit(tex), false, tex);
  for (const tex of [String.raw`F(x) = (10\ \text{N})\sin(x) + 5\ \text{N}`, String.raw`(10\ \text{m})\times 3`, String.raw`(10\ \text{m})\ {}`]) assert.equal(stemValueUnit(tex), true, tex);
});

test('a unit inside a fraction or a bracketed sum that holds a variable is part of an expression (Physics 1, 7.1)', () => {
  for (const tex of [String.raw`F(x) = a\left[\frac{x + 9\ \text{m}}{9\ \text{m}} - \left(\frac{9\ \text{m}}{x + 9\ \text{m}}\right)^2\right]`, String.raw`\frac{x}{9\ \text{m}}`, String.raw`F = k(x + 9\ \text{m})`, String.raw`F = k[x - 9\ \text{m}]`]) assert.equal(stemValueUnit(tex), false, tex);
  for (const tex of [String.raw`a = -3\ \text{m/s}^2`, String.raw`F = \frac{x}{9\ \text{m}} + 5\ \text{N}`, String.raw`v = \frac{10\ \text{m}}{2\ \text{s}}`, String.raw`(x = 9\ \text{m})`, String.raw`(9\ \text{m} + 3\ \text{m})`, String.raw`(x, 9\ \text{m})`]) assert.equal(stemValueUnit(tex), true, tex);
});

test('an equation between two numbers gives no symbol a value (Physics 1, Example 3.1)', () => {
  for (const tex of [String.raw`\lvert -0.75\rvert\ \text{km} = 0.75\ \text{km}`, String.raw`\left|-0.75\right|\ \text{km} = 0.75\ \text{km}`]) assert.equal(symbolValueUnit(tex), false, tex);
  for (const tex of [String.raw`\lvert x\rvert = 0.75\ \text{km}`, String.raw`\Delta x = 0.75\ \text{km}`, String.raw`\theta = 0.75\ \text{rad}`]) assert.equal(symbolValueUnit(tex), true, tex);
  // A product of letters against a number and its unit is set as one symbol is: `$mg$ = 98 N` (physics.md, "Decided", 2).
  assert.equal(symbolValueUnit(String.raw`mg = 98\ \text{N}`), true);
  assert.equal(stemValueUnit(String.raw`mg = 98\ \text{N}`), true);
  assert.equal(symbolValueUnit('mg'), false);
  assert.equal(stemValueUnit('mg'), false);
});
