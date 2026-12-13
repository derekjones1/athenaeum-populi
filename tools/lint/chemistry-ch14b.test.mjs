// The end-of-page lints of Chemistry chapter 14 (chemistry-ch14b.mjs): each
// breaking case and its nearest sound cases, taken from real pages.
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CH14B_LINTS, CH14B_LINTS_ON, equationLeak,
  addedClosing, addedClosingUndisclosed, addedDrawClosing, clauseScope, disclosesAddedClosing, disclosesAddedDrawClosing, inChapterReferenceWithoutSection, nextSectionReferenceWithoutSection, selfcheckAnswersLaterItem, selfcheckLaterLeaks,
} from './chemistry-ch14b.mjs';
import { chapterWithoutSection } from './chemistry-notation.mjs';
import { lintLeaks } from './lints-leaks.mjs';
import { shortcodes } from '../lib/content.mjs';

const CHEM = 'content/physical-sciences/chemistry/14-acid-base-equilibria/02-ph-and-poh.md';
const BIO = 'content/life-health-sciences/biology/08-photosynthesis/01-overview-of-photosynthesis.md';
const KINDS = ['fillin', 'multiplechoice', 'graphplot', 'textin', 'selfcheck', 'sortbins'];
const itemsOf = (text) => KINDS.flatMap((kind) => [...shortcodes(text, kind)].map((sc) => ({ kind, ...sc }))).sort((a, b) => a.index - b.index);
const fillin = (question) => `{{< fillin\n  question="${question}"\n  answer="3.587"\n  answerForm="decimal-places:3 last-digit:0"\n  answerDisplay="$3.587$"\n  hint="Use the definition of pH."\n>}}\n`;
const textin = (question, answer) => `{{< textin\n  question="${question}"\n  answer="${answer}"\n  hint="Count the regions of electron density."\n>}}\n`;
const selfcheck = (question, model, checks) => `{{< selfcheck question="${question}" hint="h" >}}\n${model}\n===CHECKS===\n${checks.join('\n')}\n{{< /selfcheck >}}\n`;
const footer = (changes) => `\n---\n\n<small>This section is adapted from Chemistry 2e. Changes: ${changes}.</small>\n`;

// ---- 1 ----------------------------------------------------------------------

// 14.2 as it landed: the closing-sentence clause sat inside the Check Your
// Learning clause, and the sixteen Practice fill-ins had none.
const CYL_CLAUSE = 'the three worked examples set as prose, each followed by its Check Your Learning as interactive fill-ins (four in all, the vinegar example’s one per value), the printed answers serving as their keys rather than appearing as text, with a sentence added after each stem naming the quantity to enter and, for a concentration, its unit';
const PRACTICE_CLAUSE = 'the 6 end-of-section exercises the source keys adapted into the interactive Practice block as 18 items, 16 fill-ins';
const page142 = (practiceClause) => `Body.\n\n${fillin('What is the pH of vinegar? Enter the pH.')}\n## Practice\n\n### Perform calculations relating pH and pOH\n\n${fillin('Calculate the pH and the pOH of the following solution at 25 °C: 0.000259 *M* HClO₄. Enter the pH.')}${footer(`${CYL_CLAUSE}; ${practiceClause}`)}`;

test('1. a Practice closing the footer names only for the Check Your Learning is refused (14.2)', () => {
  const bad = page142(PRACTICE_CLAUSE);
  const hits = addedClosingUndisclosed(bad, itemsOf(bad));
  assert.equal(hits.length, 1);
  assert.match(hits[0].message, /the Practice items close with an added sentence \("Enter the pH\."\)/);
  assert.match(hits[0].message, /playbook "The footer", "It names every departure from the source in one clause each"/);
  const good = page142(`${PRACTICE_CLAUSE}, with a sentence added after each Practice fill-in’s stem naming the quantity to enter and, for a concentration, its unit`);
  assert.deepEqual(addedClosingUndisclosed(good, itemsOf(good)), [], '14.2 as fixed');
  // 13.4's one clause for both parts: "a sentence added after each stem that leaves it open, …".
  const both = page142(`${PRACTICE_CLAUSE}; a sentence added after each stem that leaves it open, saying which quantity to enter and, where the stem names none, in what unit`);
  assert.deepEqual(addedClosingUndisclosed(both, itemsOf(both)), [], '13.4: one clause for body and Practice');
  const noCyl = page142(PRACTICE_CLAUSE).replace(CYL_CLAUSE, 'the three worked examples set as prose, each followed by its Check Your Learning as interactive fill-ins');
  assert.deepEqual(addedClosingUndisclosed(noCyl, itemsOf(noCyl)).map((h) => /Check Your Learning items/.test(h.message)), [true, false], '9.1: the body has none either');
});

test('1. what counts as an added closing', () => {
  assert.equal(addedClosing('What is the pH of vinegar? Enter the pH.'), 'Enter the pH.');
  assert.equal(addedClosing('Order the following hydrocarbons from lowest to highest boiling point: C₂H₆, C₃H₈, and C₄H₁₀. Type the symbols in the order you rank them, separated by <.'), 'Type the symbols in the order you rank them, separated by <.');
  assert.equal(addedClosing('Enter the values into the simulation.'), null, 'a first sentence is the source’s');
  assert.equal(addedClosing('Calculate the pH. Explain your answer.'), null);
  assert.equal(addedClosing('Predict the shape. Enter the shape.'), 'Enter the shape.');
});

test('1. the footer words the book uses for the sentences, and the near misses', () => {
  for (const clause of [
    'with a sentence added after each fill-in stem saying what to enter',
    'each stem closed by a sentence naming what to enter: 4 formula text-recall items',
    'each stem closing with a sentence that names the unit to enter',
    '10 fill-ins, each stem followed by a sentence naming the quantity and unit to enter',
    'a sentence naming what to enter added where a stem leaves it open (the gold-mass, hydrazine, and butane items)',
    '4 text-recall items that take an ordering, one per lettered part of the boiling-point exercise, its lead-in restated in the singular, each closing with a sentence on how to type the order',
    'the direction-of-reaction Check Your Learning as 3 fill-ins, each with the sentence “Enter the reaction quotient.” added',
    'the two-comparison diffusion exercise asked as two fill-ins, each repeating the stem whole and closing with the comparison it asks for',
    'the three graded items with a sentence or question added naming what it asks',
    'the second given a sentence saying which unit to enter',
    '6 formula text-recall items, one per atom of the charge-prediction exercise, its lead-in restated in the singular and each stem closing with a sentence asking for the ion’s symbol',
  ]) assert.ok(disclosesAddedClosing(clause), clause);
  for (const clause of [
    'a missing closing period added to the sentence that introduces the table of pressure units',
    'with capitals and periods added and each bare value or symbol set in a sentence that names the quantity in the question’s own words',
    'one filler text-recall item added to the group on examples of catalysis, since only the chlorine exercise stands in that group and no keyed exercise or Check Your Learning asks about heterogeneous catalysis',
    'a sentence added after each manometer stem the figure belongs to, “The manometer is shown in the figure above.”',
    'with a sentence added on which way its assumptions move the estimate',
  ]) assert.ok(!disclosesAddedClosing(clause), clause);
  assert.equal(clauseScope(CYL_CLAUSE), 'body');
  assert.equal(clauseScope(PRACTICE_CLAUSE), 'practice');
  assert.equal(clauseScope('a sentence added after each stem that leaves it open, saying which quantity to enter'), 'both');
});

test('1. a Knowledge Check is all Practice; a page with no footer is not read', () => {
  const kc = `## Chapter 9: Gases\n\n### 9.1 Gas Pressure\n\n${fillin('What is the pressure? Enter the pressure in atmospheres.')}${footer('every question is written from the chapters')}`;
  assert.match(addedClosingUndisclosed(kc, itemsOf(kc))[0].message, /: the items close with an added sentence/);
  const kcGood = kc.replace('every question is written from the chapters', 'every fill-in re-asks a worked example, with a sentence added where the question leaves open which quantity to enter or in what unit');
  assert.deepEqual(addedClosingUndisclosed(kcGood, itemsOf(kcGood)), []);
  const bare = fillin('What is the pH of vinegar? Enter the pH.');
  assert.deepEqual(addedClosingUndisclosed(bare, itemsOf(bare)), []);
});

// 20.4 as the checker read it: its Practice clause named the added "Enter"
// sentences, and the two "Draw" closings of its self-checks went undisclosed
// (checker of 20.4, defect 4 and L3).
const ENTER_CLAUSE = 'the end-of-section exercises adapted into the interactive Practice block, with a sentence added after each text-recall stem saying what to enter';
const PYRIDINE_STEM = 'Draw Lewis structures for pyridine and its conjugate acid, the pyridinium ion, C₅H₅NH⁺. What are the hybridizations, electron domain geometries, and molecular geometries about the nitrogen atoms in pyridine and in the pyridinium ion?';
const page204 = (clauses) => `Body.\n\n## Practice\n\n${textin(`${PYRIDINE_STEM} Enter the hybridization of the nitrogen atom in pyridine.`, 'sp²')}\n${selfcheck(`${PYRIDINE_STEM} Draw the Lewis structures.`, 'Each structure is a ring.', ['a ring'])}${footer(clauses.join('; '))}`;

test('1. a self-check\'s added "Draw …" closing needs its own clause (20.4)', () => {
  const bad = page204([ENTER_CLAUSE]);
  const hits = addedClosingUndisclosed(bad, itemsOf(bad));
  assert.equal(hits.length, 1, 'the "Enter" clause does not cover a "Draw" closing');
  assert.match(hits[0].message, /self-checks closing with an added sentence \("Draw the Lewis structures\."\)/);
  for (const clause of [
    'for the pyridine exercise, a text-recall item for each label, then a self-check, its stem closing with a sentence saying to draw the structures',
    'for the methyl amine exercise, a self-check for the one in Lewis structures, its stem closing with a sentence saying so',
    'for the exercise on 1-butanol, a self-check for the one in Lewis structures, its stem closing “Draw the equation using Lewis structures.”',
    'the Lewis-structure half of each part asked in a self-check under the same stem, closed with a sentence saying so (“Draw the Lewis structure.”, “Draw the equation using Lewis structures.”)',
  ]) {
    assert.ok(disclosesAddedDrawClosing(clause), clause);
    const good = page204([ENTER_CLAUSE, clause]);
    assert.deepEqual(addedClosingUndisclosed(good, itemsOf(good)), [], clause);
  }
  assert.ok(!disclosesAddedDrawClosing(ENTER_CLAUSE));
  assert.ok(!disclosesAddedDrawClosing('the model answers of the drawing self-checks given sentences describing each drawing'));
});

test('1. what counts as an added "Draw …" closing', () => {
  const sc = (question) => ({ kind: 'selfcheck', params: { question } });
  assert.equal(addedDrawClosing(sc('Write the Lewis structure for the following hydrocarbon: 3-methylpentane. Draw the Lewis structure.')), 'Draw the Lewis structure.');
  assert.equal(addedDrawClosing(sc('Write two complete balanced equations. Methyl amine is added to a solution of HCl. Draw the equation using Lewis structures.')), 'Draw the equation using Lewis structures.');
  // The source's own "Draw" sentences: a lead-in restated last (8.2, 20.1), or two asks joined by "and".
  assert.equal(addedDrawClosing(sc('Sulfuric acid is manufactured by a series of reactions. Draw a Lewis structure, predict the molecular geometry by VSEPR, and determine the hybridization of sulfur for the following: SO₂ molecule.')), null);
  assert.equal(addedDrawClosing(sc('Benzene and toluene are aromatic. Draw Lewis structures for these compounds, with resonance structures as appropriate, and determine the hybridization of the carbon atoms in each.')), null);
  assert.equal(addedDrawClosing(sc('A molecule is shown. Draw the structural formula of this molecule and state its name.')), null);
  assert.equal(addedDrawClosing(sc('Draw the Lewis structure.')), null, 'a first sentence is the source’s');
  assert.equal(addedDrawClosing({ kind: 'textin', params: { question: 'Name it. Draw the Lewis structure.' } }), null, 'self-checks only');
});

// ---- 2 ----------------------------------------------------------------------

// 8.2's AB₃ self-check over the sulfuric acid exercise's SO₃ item, two items below.
const AB3_FULL = 'Trigonal planar, sp²; trigonal pyramidal (one lone pair on A) sp³; T-shaped (two lone pairs on A) sp³d, or (three lone pairs on A) sp³d².';
const group82 = (model, extra = '') => `## Practice\n\n### Determine the hybrid orbitals associated with various molecular geometries\n\n${selfcheck('A molecule with the formula AB₃ could have one of four different shapes. Give the shape and the hybridization of the central A atom for each.', model, ['the shape and the hybridization'])}\n${textin('…for the following: SO₂ molecule. Enter the hybridization of sulfur.', 'sp²')}\n${textin('…for the following: SO₂ molecule. Enter the molecular geometry.', 'bent')}\n${textin('…for the following: SO₃ molecule. Enter the molecular geometry.', 'trigonal planar')}\n${textin('…for the following: H₂SO₄ molecule. Enter the molecular geometry about the sulfur atom.', 'tetrahedral')}${extra}`;

test('2. a reveal that prints the key of an item further down its group is refused', () => {
  const bad = group82('Trigonal planar is the shape with no lone pair on A.');
  const hits = selfcheckAnswersLaterItem(bad, itemsOf(bad));
  assert.equal(hits.length, 1);
  assert.match(hits[0].message, /its key "trigonal planar" is printed \(as "trigonal planar"\) in the model answer of the selfcheck 2 items above it in its group — move the selfcheck to after this item and say so in the footer/);
  assert.match(hits[0].message, /playbook "Added items", "A keyed `selfcheck` whose reveal answers a LATER keyed item of the group goes after that item"/);
  assert.equal(selfcheckAnswersLaterItem(bad.replace('## Practice', '## Practise'), itemsOf(bad)).length, 0, 'body self-checks are not this rule');
});

test('2. the sound neighbours: a contrast, a group label, the next item, another group', () => {
  const contrast = group82(AB3_FULL);
  assert.deepEqual(selfcheckAnswersLaterItem(contrast, itemsOf(contrast)), [], '8.2 as it stands: the reveal lists the set (trigonal pyramidal beside the key)');
  assert.equal(selfcheckLaterLeaks(contrast, itemsOf(contrast), { labels: false }).length, 1, 'and the unnarrowed measurement still sees it');
  // 7.6: "the HOH molecule is bent" over a bent item whose group keys "bent" twice.
  const label = group82('The HOH molecule is bent.', `\n${textin('Predict the molecular structure of H₂S. Enter the structure.', 'bent')}`);
  assert.deepEqual(selfcheckAnswersLaterItem(label, itemsOf(label)), [], 'a key that is a label of its group');
  // The item directly after the self-check is lints-leaks.mjs's rule, not this one.
  const next = group82('Sp² is the hybridization with three regions.');
  assert.deepEqual(selfcheckAnswersLaterItem(next, itemsOf(next)), []);
  // A key below the next `###` heading is another group's.
  const other = group82('Tetrahedral, about sulfur, is the shape with four bonds.').replace(textin('…for the following: H₂SO₄ molecule. Enter the molecular geometry about the sulfur atom.', 'tetrahedral'), `### Next objective\n\n${textin('…for the following: H₂SO₄ molecule. Enter the molecular geometry about the sulfur atom.', 'tetrahedral')}`);
  assert.deepEqual(selfcheckAnswersLaterItem(other, itemsOf(other)), []);
  assert.equal(selfcheckLaterLeaks(other, itemsOf(other), { scope: 'page' }).length, 1, 'the page-wide measurement reads across groups');
  // 13.2: "proceeds left" over a direction choice whose siblings offer left and right.
  const mc = (q, a) => `{{< multiplechoice question="${q}" answer="${a}" hint="h" >}}\nleft\nright\n{{< /multiplechoice >}}\n`;
  const dir = `## Practice\n\n### Calculate values\n\n${selfcheck('… What is the reaction quotient?', '$Q_c$ undefined proceeds left.', ['undefined', 'proceeds left'])}\n${fillin('… Enter the reaction quotient.')}\n${mc('… In which direction?', 'right')}\n${fillin('… Enter the reaction quotient.')}\n${mc('… In which direction?', 'left')}`;
  assert.deepEqual(selfcheckAnswersLaterItem(dir, itemsOf(dir)), [], '13.2: a direction is a label of its group');
});

// 14.1 before the move: the acid exercise's self-checks above the base
// exercise's equation fields, each sample the reverse of a field's key.
const acid = (species, eq) => selfcheck(`Show by suitable net ionic equations that the following species can act as a Brønsted-Lowry acid: ${species}.`, `A good answer shows by a suitable net ionic equation, balanced in atoms and in charge, that ${species} can act as a Brønsted-Lowry acid, giving up a proton. Sample answer: $\\ce{${eq}}$.`, ['balanced in atoms and in charge', 'giving up a proton']);
const base = (species, key) => textin(`Show by suitable net ionic equations that the following species can act as a Brønsted-Lowry base: ${species}. Enter the equation for the reaction of ${species} with H⁺.`, key).replace('>}}', '  answerForm="equation"\n>}}');
const ACID = [acid('H₃O⁺', 'H3O+(aq) -> H+(aq) + H2O(l)'), acid('HCl', 'HCl(aq) -> H+(aq) + Cl-(aq)')].join('\n');
const BASE = [base('H₂O', 'H₂O(l) + H⁺(aq) ⟶ H₃O⁺(aq)'), base('OH⁻', 'OH⁻(aq) + H⁺(aq) ⟶ H₂O(l)')].join('\n');
const page141 = (body) => `## Practice\n\n### Write equations for acid and base ionization reactions\n\n${body}`;

test('2. a reveal that prints a later equation key, either way round, is refused (14.1 before the move)', () => {
  const before = page141(`${ACID}\n${BASE}`);
  const hits = selfcheckAnswersLaterItem(before, itemsOf(before));
  assert.equal(hits.length, 1);
  assert.match(hits[0].message, /its key "H₂O\(l\) \+ H⁺\(aq\) ⟶ H₃O⁺\(aq\)" is printed \(as "its reverse"\) in the model answer of the selfcheck 1 item above it in its group/);
  assert.ok(lintLeaks(before, CHEM).errors.some((e) => /as "its reverse"/.test(e)), 'through lintLeaks');
  const after = page141(`${BASE}\n${ACID}`);
  assert.deepEqual(selfcheckAnswersLaterItem(after, itemsOf(after)), [], '14.1 as it stands: the self-checks after the fields');
});

test('2. the equation reading is made for the field directly below the self-check too', () => {
  // lints-leaks.mjs holds the next item's key as words and cannot read an
  // equation backwards, so the pair with nothing between them is read here.
  const adjacent = page141(`${acid('H₃O⁺', 'H3O+(aq) -> H+(aq) + H2O(l)')}\n${base('H₂O', 'H₂O(l) + H⁺(aq) ⟶ H₃O⁺(aq)')}`);
  const hits = selfcheckAnswersLaterItem(adjacent, itemsOf(adjacent));
  assert.equal(hits.length, 1);
  assert.match(hits[0].message, /printed \(as "its reverse"\) in the model answer of the selfcheck 0 items above it/);
  // A word key directly below stays the other rule's: one error, not two.
  const words = page141(`${selfcheck('Why is the molecule flat?', 'It is trigonal planar.', ['trigonal planar'])}\n${textin('What is the geometry of BF₃?', 'trigonal planar')}`);
  assert.deepEqual(selfcheckAnswersLaterItem(words, itemsOf(words)), []);
});

test('2. the equation reading: the same reaction either way, never one that only shares species', () => {
  const [sc] = itemsOf(acid('NH₄⁺', 'NH4+(aq) -> H+(aq) + NH3(aq)'));
  const field = (key) => itemsOf(base('NH₃', key)).find((i) => i.kind === 'textin');
  assert.equal(equationLeak(sc, field('NH₃(aq) + H⁺(aq) ⟶ NH₄⁺(aq)')).norm, 'its reverse');
  assert.equal(equationLeak(sc, field('NH₄⁺(aq) ⟶ H⁺(aq) + NH₃(aq)')).norm, 'the same equation');
  assert.equal(equationLeak(sc, field('NH₃(aq) + H₂O(l) ⇌ NH₄⁺(aq) + OH⁻(aq)')), null, 'shares NH₃ and NH₄⁺, another reaction');
  assert.equal(equationLeak(sc, field('2NH₄⁺(aq) ⟶ 2H⁺(aq) + 2NH₃(aq)')), null, 'other coefficients');
  // The reveal of 14.1's ammonia self-check, before the first round: NH₂⁻ + H⁺ ⟶ NH₃ over the NH₃-acid field.
  const p = page141(`${selfcheck('Write equations that show NH₃ as both a conjugate acid and a conjugate base.', 'Sample answer: One example for NH₃ as a conjugate acid: $\\ce{NH2- + H+ -> NH3}$.', ['so that NH₃ is the conjugate acid of that base'])}\n${textin('… acid: H₃O⁺.', 'H₃O⁺(aq) ⟶ H⁺(aq) + H₂O(l)').replace('>}}', '  answerForm="equation"\n>}}')}\n${textin('… acid: NH₃.', 'NH₃(aq) ⟶ H⁺(aq) + NH₂⁻(aq)').replace('>}}', '  answerForm="equation"\n>}}')}`);
  assert.equal(selfcheckAnswersLaterItem(p, itemsOf(p)).length, 1, 'the checker\'s 14.1 defect');
});

test('2. it runs on a Chemistry page through lintLeaks, and on no other book', () => {
  const bad = group82('Trigonal planar is the shape with no lone pair on A.');
  assert.ok(lintLeaks(bad, CHEM).errors.some((e) => /selfcheck 2 items above it in its group/.test(e)));
  assert.ok(!lintLeaks(bad, BIO).errors.some((e) => /items above it in its group/.test(e)));
  assert.ok(!lintLeaks(group82(AB3_FULL), CHEM).errors.some((e) => /items above it in its group/.test(e)));
});

// ---- 3 ----------------------------------------------------------------------

test('3. a bare reference to another part of the book is refused', () => {
  const hit = (s) => inChapterReferenceWithoutSection(s).map((h) => h.message);
  // 14.1 as it landed, and the chapter 14 landing.
  assert.equal(hit('The acid-base behavior may be determined through appropriate equilibrium calculations, as described later in this chapter.\n').length, 1);
  assert.match(hit('As introduced in another chapter of this text, acid-base chemistry involves the transfer of hydrogen ions.\n')[0], /playbook "The section page, in order", rule 9, "A reference to a whole chapter is resolved to the section meant"/);
  assert.equal(hit('Earlier in this chapter, percent composition was introduced.\n').length, 1, '3.4');
  assert.equal(hit('(as discussed previously in this chapter). Within any one shell\n').length, 1, '6.5');
  assert.equal(hit('spectrometry (an analytical method discussed later in the chapter). A\npotential application\n').length, 1, 'the chapter 2 landing');
  assert.equal(hit('This will be examined in a later chapter of this text.\n').length, 1, '"a later chapter", which chapterWithoutSection does not read');
  assert.equal(hit('…is provided in a later module of this chapter.\n').length, 1);
});

test('3. the resolved forms and the references that name no one section pass', () => {
  for (const sound of [
    'This is an example of *catalysis*, a topic discussed later in this chapter ([Section 12.7 Catalysis](/physical-sciences/chemistry/12-kinetics/07-catalysis/)).',
    'as described later in this chapter (Section 14.4 Hydrolysis of Salts).',
    '(consider the partial reactions of weak acids and bases discussed earlier in this chapter, [Section 4.2 Classifying Chemical Reactions](/physical-sciences/chemistry/04-stoichiometry-of-chemical-reactions/02-classifying-chemical-reactions/))',
    'This concept was introduced in another chapter of this text ([Section 10.3 Phase Transitions](/physical-sciences/chemistry/10-liquids-and-solids/03-phase-transitions/)) through discussion',
    'treated more thoroughly in a later chapter of this text (Section 16.1 Spontaneity).',
    'will be explored in more depth in later chapters.',
    'Other SI units will be introduced in subsequent chapters.',
    'as discussed in this and subsequent chapters of the text.',
    'Preceding sections of this chapter focused on the composition of substances.',
    'Thus far in this chapter, we have discussed the various types of bonds.',
    'For most of this chapter, we performed calculations treating gases as ideal.',
    'esters, discussed later in this text',
    '<small>Changes: the reference to “later in this chapter” followed by the section meant.</small>',
    '{{< mediafigure src="x" alt="A figure discussed later in this chapter." >}}',
  ]) assert.deepEqual(inChapterReferenceWithoutSection(`${sound}\n`), [], sound);
});

test('3. chapterWithoutSection reads as before through the shared reader', () => {
  assert.equal(chapterWithoutSection('as discussed in the chapter on thermochemistry.\n').length, 1);
  // 18.6 (December 9, 2026): "the chapter covering organic chemistry" passed where 18.5's "chapter on" was held.
  assert.equal(chapterWithoutSection('will appear in the chapter covering organic chemistry.\n').length, 1);
  assert.equal(chapterWithoutSection('will appear in the chapter covering organic chemistry (Section 20.1 Hydrocarbons).\n').length, 0);
  assert.equal(chapterWithoutSection('as discussed in the chapter on thermochemistry ([Section 5.3 Enthalpy](/x/)).\n').length, 0);
  // 18.7 (December 9, 2026): printed 63's "the chapters on chemical bonding and advanced theories of covalent bonding" — the plural passed unread.
  assert.equal(chapterWithoutSection('You may wish to review the chapters on chemical bonding and advanced theories of covalent bonding for relevant examples.\n').length, 1);
  assert.equal(chapterWithoutSection('You may wish to review the chapters on chemical bonding ([Section 7.3 Lewis Symbols and Structures](/x/)) and advanced theories of covalent bonding ([Section 8.2 Hybrid Atomic Orbitals](/y/)) for relevant examples.\n').length, 0);
  assert.equal(chapterWithoutSection('is provided in the text chapters covering equilibrium.\n').length, 1);
  assert.equal(chapterWithoutSection('with exponents and logarithms from the first chapters on. No earlier course is assumed.\n').length, 0, '"from the first chapters on." names no topic (the cover)');
  assert.equal(chapterWithoutSection('described later in this chapter.\n').length, 0, 'not its phrase');
});

test('3. a reference resolved to this page passes; a bare one still fires (13.2)', () => {
  assert.deepEqual(inChapterReferenceWithoutSection('The reason for this omission is related to the more rigorous form of the $Q$ (or $K$) expression mentioned previously in this chapter (earlier in this section), in which *relative concentrations for liquids and solids are equal to 1*.\n'), []);
  assert.equal(inChapterReferenceWithoutSection('The reason for this omission is related to the more rigorous form of the $Q$ (or $K$) expression mentioned previously in this chapter, in which *relative concentrations for liquids and solids are equal to 1*.\n').length, 1);
  assert.equal(inChapterReferenceWithoutSection('mentioned previously in this chapter. This section shows more.\n').length, 1, '"this section" in the next sentence does not resolve it');
});

test('3b. "the next section" / "the previous section" names the section meant, or "(later / earlier in this section)" (18.2)', () => {
  const run = (s) => nextSectionReferenceWithoutSection(`${s}\n`);
  assert.equal(run('Some production facilities have moved away from electrolysis completely. In the next section, we will see how the Pidgeon process leads to the chemical reduction of magnesium.').length, 1);
  assert.deepEqual(run('In the next section (later in this section), we will see how the Pidgeon process leads to the chemical reduction of magnesium.'), [], '18.2 as written');
  assert.deepEqual(run('The previous section (earlier in this section) described it.'), []);
  assert.deepEqual(run('The previous section ([Section 16.2 Entropy](/physical-sciences/chemistry/16-thermodynamics/02-entropy/)) described it.'), [], 'a linked section');
  assert.deepEqual(run('In the previous section, Section 7.3 Lewis Symbols and Structures, we discussed it.'), [], 'a section in plain text');
  assert.equal(run('The previous section introduced molarity. This section will describe other units.').length, 1, '"this section" in the next sentence does not resolve it');
  assert.equal(run('a supercritical fluid, a topic that will be described in the next section of this module.').length, 1);
  assert.deepEqual(run('The next sections treat each in turn.'), [], 'a plural names no one section');
  assert.deepEqual(run('<small>Changes: “the next section” followed by the section meant.</small>'), [], 'the footer is not read');
});

test('all five lints are on, each measured silent on the book', () => {
  assert.deepEqual(Object.keys(CH14B_LINTS), ['added-closing-undisclosed', 'selfcheck-answers-later-item', 'in-chapter-reference-without-section', 'bullet-in-formula', 'next-section-reference-without-section']);
  assert.deepEqual([...CH14B_LINTS_ON], Object.keys(CH14B_LINTS));
  const bad = page142(PRACTICE_CLAUSE);
  assert.ok(lintLeaks(bad, CHEM).errors.some((e) => /the Practice items close with an added sentence/.test(e)), 'lint 1 through lintLeaks');
  assert.ok(lintLeaks('As introduced in another chapter of this text, acid-base chemistry.\n', CHEM).errors.some((e) => /names the section meant/.test(e)), 'lint 3 through lintLeaks');
  assert.ok(lintLeaks('The previous section introduced molarity.\n', CHEM).errors.some((e) => /a reference to a neighbouring section/.test(e)), 'lint 3b through lintLeaks');
  assert.ok(!lintLeaks(bad, BIO).errors.some((e) => /added sentence/.test(e)), 'Chemistry only');
});

test('2. an equation field\'s accept member printed in a reveal further up is refused too (November 30, 2026)', () => {
  const [sc] = itemsOf(acid('NH₄⁺', 'NH4+(aq) + OH-(aq) -> NH3(aq) + H2O(l)'));
  const field = itemsOf(base('NH₃', 'NH₃(aq) + H⁺(aq) ⟶ NH₄⁺(aq)')).find((i) => i.kind === 'textin');
  assert.equal(equationLeak(sc, field), null, 'the key alone is not printed');
  const withAccept = { ...field, params: { ...field.params, accept: 'NH₃(aq) + H₂O(l) ⟶ NH₄⁺(aq) + OH⁻(aq)' } };
  assert.deepEqual(equationLeak(sc, withAccept), { field: 'model answer', member: 'NH₃(aq) + H₂O(l) ⟶ NH₄⁺(aq) + OH⁻(aq)', norm: 'its reverse' });
});

import { bulletInFormula } from './chemistry-ch14b.mjs';

test('bullet-in-formula: a hydrate takes the raised dot, never the bullet', () => {
  const stem = (formula) => fillin(`How much solid ${formula} must be added to 0.300 L of a 0.50-*M* acetic acid solution to give a buffer with a pH of 5.00? Enter the mass in grams.`);
  assert.equal(bulletInFormula(stem('NaCH₃CO₂•3H₂O')).length, 1, 'the source\'s bullet');
  assert.equal(bulletInFormula('CuSO₄ • 5H₂O and Na₂CO₃•10H₂O').length, 2, 'with or without spaces');
  assert.deepEqual(bulletInFormula(stem('NaCH₃CO₂·3H₂O')), [], 'the raised dot');
  assert.deepEqual(bulletInFormula('A list:\n\n• first item\n• second item\n'), [], 'a bullet that starts a line joins no formula');
  assert.ok(CH14B_LINTS_ON.includes('bullet-in-formula'));
  // Run by lints-leaks on a Chemistry page.
  assert.ok(lintLeaks(stem('NaCH₃CO₂•3H₂O'), CHEM).errors.some((e) => e.includes('raised dot')));
});
