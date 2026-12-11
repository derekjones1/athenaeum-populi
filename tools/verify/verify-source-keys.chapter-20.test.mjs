// Chemistry 2e chapter 20 (m68846, m68847): the keys gate reads a condensed
// structural formula by its structure (December 10, 2026), hand-built items
// against the pinned CNXML, a right key and a wrong one each.
//   20.2 fs-idm20515632: "isopropyl alcohol, 2-propanol: CH _3 CH(OH)CH _3" —
//   a condensed text-in and a name text-in, one part.
//   20.2 fs-idm39860656: "HOCH _2 CH _2 OH, two alcohol groups; CH _3 OCH _2
//   OH, ether and alcohol groups" — each isomer held to the closing that
//   describes it.
//   20.1 fs-idp68973952(a): an equation in condensed formulas.
//   20.1 fs-idp7100896(c), (d), (f): a name under a part that is only an
//   image, keyed as the book writes it.
// Skipped where the bundle is not checked out (CI fetches it).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { askedNameKind, equatedParts, equationsOnly, judgeKeyedUnit, namedPair, wordLabelledValues } from './verify-source-keys.mjs';
import { keyedUnits } from '../lib/keyed-units.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const moduleFile = (id) => path.join(root, `sources/openstax/osbooks-chemistry-bundle/modules/${id}/index.cnxml`);
const skip = !existsSync(moduleFile('m68846'));
const hydrocarbons = skip ? [] : keyedUnits(readFileSync(moduleFile('m68846'), 'utf8'));
const alcohols = skip ? [] : keyedUnits(readFileSync(moduleFile('m68847'), 'utf8'));
const status = (item, units) => judgeKeyedUnit(item, units)?.status;

test('20.2: a condensed text-in is confirmed by any writing of the source\'s structure, and an isomer is refused', { skip }, () => {
  const ask = (closing) => `Write condensed formulas and provide IUPAC names for the following compounds: isopropyl alcohol (used in rubbing alcohol). ${closing}`;
  const condensed = (answer) => status({ type: 'textin', form: 'condensed', answer, question: ask('Enter the condensed formula.') }, alcohols);
  assert.equal(condensed('CH₃CH(OH)CH₃'), 'confirmed');
  assert.equal(condensed('(CH₃)₂CHOH'), 'confirmed', 'another writing of the structure');
  assert.equal(condensed('CH₃CH₂CH₂OH'), 'key-differs', 'an isomer');
  assert.equal(condensed('CH₃CH₂OH'), 'key-differs', 'another part\'s structure');
  const name = (answer) => status({ type: 'textin', form: '', answer, question: ask('Enter the IUPAC name.') }, alcohols);
  assert.equal(name('2-propanol'), 'confirmed');
  assert.equal(name('1-propanol'), 'key-differs');
});

test('20.2: each isomer of C₂H₆O₂ is held to the closing that describes it', { skip }, () => {
  const isomer = (answer, closing) => status({ type: 'textin', form: 'condensed', answer, question: `Write the condensed structures of all isomers with the formula C₂H₆O₂. ${closing}` }, alcohols);
  const diol = 'Enter the condensed structure of the isomer with two alcohol groups.';
  const ether = 'Enter the condensed structure of the isomer with an ether and an alcohol group.';
  assert.equal(isomer('HOCH₂CH₂OH', diol), 'confirmed');
  assert.equal(isomer('CH₃OCH₂OH', ether), 'confirmed');
  assert.equal(isomer('CH₃OCH₂OH', diol), 'key-differs', 'the pair swapped');
  assert.equal(isomer('HOCH₂CH₂OH', ether), 'key-differs', 'the pair swapped');
  assert.equal(isomer('CH₃OOCH₃', diol), 'key-differs', 'a third isomer the source does not print');
});

test('20.1: an equation in condensed formulas is confirmed by structure, species for species', { skip }, () => {
  const question = 'Write two complete, balanced equations for each of the following reactions, one using condensed formulas and one using Lewis structures. 1 mol of 1-butyne reacts with 2 mol of iodine. Enter the equation in condensed formulas.';
  const equation = (answer) => status({ type: 'textin', form: 'equation', answer, question }, hydrocarbons);
  assert.equal(equation('CH≡CCH₂CH₃ + 2I₂ ⟶ CHI₂CI₂CH₂CH₃'), 'confirmed');
  assert.equal(equation('HC≡CCH₂CH₃ + 2I₂ ⟶ CH₃CH₂CI₂CHI₂'), 'confirmed', 'the same structures written the other way');
  assert.equal(equation('CH≡CCH₂CH₃ + 2I₂ ⟶ CI₃CHICH₂CH₃'), 'key-differs', 'an isomer of the product');
  assert.equal(equation('CH≡CCH₂CH₃ + I₂ ⟶ CHICICH₂CH₃'), 'key-differs', 'another reaction');
});

test('20.1: a name under a part that is only an image is keyed as the book writes it', { skip }, () => {
  const name = (answer, part) => status({
    type: 'textin', form: '', answer, figure: `CNX_Chem_20_01_ex1_11_${part}_img`,
    question: 'Give the complete IUPAC name for each of the following compounds: the compound in the figure above. Enter the name.',
  }, hydrocarbons);
  assert.equal(name('2-methylbutane', 'c'), 'confirmed');
  assert.equal(name('3-methylbutane', 'c'), 'key-differs');
  assert.equal(name('1-butyne', 'd'), 'confirmed');
  assert.equal(name('2-butyne', 'd'), 'key-differs');
  assert.equal(name('but-1-yne', 'd'), 'key-differs', 'the key is the book\'s placement; the grader takes the other');
  assert.equal(name('trans-1-chloropropene', 'f'), 'confirmed', 'the source prints "trans -1-chloropropene"');
  assert.equal(name('1-chloropropene', 'f'), 'key-differs', 'trans left out');
});

// An answer that is an equation and a drawing (20.1's printed 15(a)): the
// equation is the equation text-in's key, and the drawing self-check is
// held to the source's image with sentences describing it (Parent ruling,
// December 10, 2026) — `besideEquation`, refused by `judgeSectionPage`
// where no equation text-in of the page keys that part.
test('20.1: a drawing self-check beside an equation text-in is held to the image, its sentences describing it', { skip }, () => {
  const figure = '{{< mediafigure src="chemistry/CNX_Chem_20_04_reaction1b_img" kind="diagram" alt="A reaction drawn with Lewis structures." >}}\n{{< /mediafigure >}}';
  const question = 'Write the balanced equation for the following reaction using Lewis structures: 1 mol of 1-butyne reacts with 2 mol of iodine.';
  const selfcheck = (model, figures = ['CNX_Chem_20_04_reaction1b_img']) => judgeKeyedUnit({ type: 'selfcheck', question, model, figures }, hydrocarbons);
  const described = selfcheck(`${figure}\nOn the left, a chain of four carbon atoms has a triple bond between the first and second carbon atoms. On the right, two iodine atoms are bonded to each of the first two carbon atoms.`);
  assert.equal(described.status, 'confirmed');
  assert.equal(described.besideEquation, true);
  assert.ok(described.describing?.length, 'its sentences are the describing sentences the checker reads');
  assert.equal(selfcheck('On the left, a chain of four carbon atoms.', []).status, 'key-differs', 'the image left out');
  const printed = selfcheck(`${figure}\nCH≡CCH₂CH₃ + 2I₂ ⟶ CHI₂CI₂CH₂CH₃`);
  assert.equal(printed.besideEquation, undefined, 'a model answer that prints the equation is judged by its words');
  assert.ok(equationsOnly('CH ≡ CCH 2 CH 3 + 2 I 2 ⟶ CHI 2 CI 2 CH 2 CH 3'));
  assert.ok(equationsOnly('2 CH 3 CH 2 COOH + CaCO 3 ⟶ ( CH 3 CH 2 COO ) 2 Ca + CO 2 + H 2 O:'));
  assert.ok(!equationsOnly('2H 2 + O 2 ⟶ 2H 2 O. The reaction releases heat.'));
  const textin = '{{< textin\n  question="Write two complete, balanced equations for each of the following reactions, one using condensed formulas and one using Lewis structures: 1 mol of 1-butyne reacts with 2 mol of iodine. Enter the equation in condensed formulas."\n  answer="CH≡CCH₂CH₃ + 2I₂ ⟶ CHI₂CI₂CH₂CH₃"\n  answerForm="equation"\n  hint="h"\n>}}\n';
  assert.ok(equatedParts(textin, hydrocarbons).has('fs-idp68973952(a)'));
  assert.ok(!equatedParts('', hydrocarbons).has('fs-idp68973952(a)'), 'no equation text-in, no part held');
});

// An organic compound's two names, IUPAC and common, carried one text-in per
// name (`namedPair`, December 10, 2026): each item is held to the name its
// closing asks, in all three shapes 20.2 prints — labelled ("IUPAC: …;
// common: …"), "<common name the stem prints>, <IUPAC name>: <condensed>",
// and two names bare in the order the stem asks them.
test('20.2: an IUPAC or common name is held to the name its closing asks, a swapped pair refused', { skip }, () => {
  const name = (answer, question, figure) => status({ type: 'textin', form: '', answer, question, ...(figure ? { figure } : {}) }, alcohols);
  const example = (closing) => `Provide the IUPAC and common name for the ether shown in the figure above. ${closing}`;
  assert.equal(name('2-methoxypropane', example('Enter the IUPAC name.')), 'confirmed');
  assert.equal(name('isopropylmethyl ether', example('Enter the common name.')), 'confirmed');
  assert.equal(name('isopropylmethyl ether', example('Enter the IUPAC name.')), 'key-differs', 'the pair swapped');
  assert.equal(name('2-methoxypropane', example('Enter the common name.')), 'key-differs', 'the pair swapped');
  const alcohol = (compound) => `Write the condensed formula and provide the IUPAC name for the following compound: ${compound}. Enter the IUPAC name.`;
  assert.equal(name('methanol', alcohol('methyl alcohol (used as a solvent, for example, in shellac)')), 'confirmed', 'a name of four words or fewer before the colon');
  assert.equal(name('methyl alcohol', alcohol('methyl alcohol (used as a solvent, for example, in shellac)')), 'key-differs', 'the common name the stem prints');
  assert.equal(name('ethanol', alcohol('ethyl alcohol (in beverages)')), 'confirmed');
  assert.equal(name('ethyl alcohol', alcohol('ethyl alcohol (in beverages)')), 'key-differs', 'the common name the stem prints');
  assert.equal(name('2-propanol', alcohol('isopropyl alcohol (used in rubbing alcohol)')), 'confirmed');
  assert.equal(name('isopropyl alcohol', alcohol('isopropyl alcohol (used in rubbing alcohol)')), 'key-differs', 'the common name the stem prints');
  const ether = (closing) => `Give the complete IUPAC name and the common name for the following compound, shown in the figure above. ${closing}`;
  const figure = 'CNX_Chem_20_02_Exercise4a_img';
  assert.equal(name('1-ethoxybutane', ether('Enter the IUPAC name.'), figure), 'confirmed');
  assert.equal(name('butyl ethyl ether', ether('Enter the common name.'), figure), 'confirmed');
  assert.equal(name('butyl ethyl ether', ether('Enter the IUPAC name.'), figure), 'key-differs', 'the pair swapped');
  assert.equal(name('1-ethoxybutane', ether('Enter the common name.'), figure), 'key-differs', 'the pair swapped');
});

test('namedPair reads the three shapes and nothing else', () => {
  assert.deepEqual(namedPair('IUPAC: 2-methoxypropane; common: isopropylmethyl ether', 'x. Enter the IUPAC name.'), { iupac: '2-methoxypropane', common: 'isopropylmethyl ether' });
  assert.deepEqual(namedPair('glycerine, l,2,3-trihydroxypropane: HOCH _2 CH(OH)CH _2 OH', 'Provide the IUPAC name for the following compound: glycerine. Enter the IUPAC name.'), { common: 'glycerine', iupac: 'l,2,3-trihydroxypropane' });
  assert.deepEqual(namedPair('1-ethoxybutane, butyl ethyl ether', 'Give the IUPAC name and the common name. Enter the common name.'), { iupac: '1-ethoxybutane', common: 'butyl ethyl ether' });
  assert.equal(namedPair('1-ethoxybutane, butyl ethyl ether', 'Name the compounds. Enter the name.'), null, 'a bare pair under a stem that does not order them');
  assert.equal(askedNameKind('x. Enter the IUPAC name.'), 'iupac');
  assert.equal(askedNameKind('x. Enter the common name.'), 'common');
  assert.equal(askedNameKind('x. Enter the name.'), null);
});

// A name that opens with locants joined by commas is one name: the comma
// between two digits is no list's (20.1, December 10, 2026), so the key
// printed whole is confirmed and a piece of it is still refused.
test('20.1: a name opening with two or three comma-joined locants is one name', { skip }, () => {
  const named = (answer, question, figure = '') => status({ type: 'textin', form: '', answer, question, figure }, hydrocarbons);
  const dibromo = 'Give the complete IUPAC name for the following compound: CH₃CH₂CBr₂CH₃. Enter the name.';
  assert.equal(named('2,2-dibromobutane', dibromo), 'confirmed', 'two locants');
  assert.equal(named('1,2-dibromobutane', dibromo), 'key-differs');
  assert.equal(named('dibromobutane', dibromo), 'key-differs', 'the locants left out');
  const isooctane = 'Isooctane is the common name of the isomer of C₈H₁₈ used as the standard of 100 for the gasoline octane rating, shown in the figure above. What is the IUPAC name for the compound? Enter the name.';
  assert.equal(named('2,2,4-trimethylpentane', isooctane, 'CNX_Chem_20_01_ex1_18a_img'), 'confirmed', 'three locants');
  assert.equal(named('2,4,4-trimethylpentane', isooctane, 'CNX_Chem_20_01_ex1_18a_img'), 'key-differs');
  const molecule = 'Name the following molecule, shown in the figure above.';
  assert.equal(named('3,3-dibromo-2-iodopentane', molecule, 'CNX_Chem_20_01_HalAlkane3_img'), 'confirmed');
  assert.equal(named('2-iodopentane', molecule, 'CNX_Chem_20_01_HalAlkane3_img'), 'key-differs', 'the end of the name only');
});

// Two Check Your Learnings of one text ("Name the following molecule:"),
// told apart only by the drawing below it: the item is bound to the one
// whose drawing is the mediafigure above it (`checkYourLearning` stemMedia,
// `unitFor`).
test('20.1: two Check Your Learnings of one stem are told apart by the figure above the item', { skip }, () => {
  const named = (answer, figure) => judgeKeyedUnit({ type: 'textin', form: '', answer, question: 'Name the following molecule, shown in the figure above.', figure }, hydrocarbons);
  const octane = named('4-propyloctane', 'CNX_Chem_20_01_octane2_img');
  assert.equal(octane.status, 'confirmed');
  assert.equal(octane.exercise.id, 'fs-idp14108192#check');
  const halide = named('3,3-dibromo-2-iodopentane', 'CNX_Chem_20_01_HalAlkane3_img');
  assert.equal(halide.status, 'confirmed');
  assert.equal(halide.exercise.id, 'fs-idp50667744#check');
  assert.equal(named('4-propyloctane', 'CNX_Chem_20_01_HalAlkane3_img').status, 'key-differs', 'the pairing swapped');
  assert.equal(named('3,3-dibromo-2-iodopentane', 'CNX_Chem_20_01_octane2_img').status, 'key-differs', 'the pairing swapped');
  assert.deepEqual(hydrocarbons.find((unit) => unit.id === 'fs-idp14108192#check').media, ['CNX_Chem_20_01_octane2_img']);
});

// One-word labels, each with its value ("reactant: cis-3-hexene product:
// 3,4-dichlorohexane", 20.1's Example 20.4 Check Your Learning): each item
// is held to the value of the label its closing names. (Before the locant
// comma was read, "3,4-dichlorohexane" folded to five words and both items
// were confirmed by accident, a swapped pair included.)
test('20.1: a reactant and a product labelled by one word are each held to their label', { skip }, () => {
  const ask = (answer, closing) => status({ type: 'textin', form: '', answer, figure: 'CNX_Chem_20_01_ReactProd1_img', question: `Provide names for the reactant and product of the reaction shown in the figure above. ${closing}` }, hydrocarbons);
  assert.equal(ask('cis-3-hexene', 'Enter the name of the reactant.'), 'confirmed');
  assert.equal(ask('3,4-dichlorohexane', 'Enter the name of the product.'), 'confirmed');
  assert.equal(ask('3,4-dichlorohexane', 'Enter the name of the reactant.'), 'key-differs', 'the pair swapped');
  assert.equal(ask('cis-3-hexene', 'Enter the name of the product.'), 'key-differs', 'the pair swapped');
  assert.deepEqual(wordLabelledValues('reactant: cis-3-hexene product: 3,4-dichlorohexane'), [{ label: 'reactant', printed: 'cis-3-hexene' }, { label: 'product', printed: '3,4-dichlorohexane' }]);
  assert.deepEqual(wordLabelledValues('The reactant is cis-3-hexene: it adds chlorine.'), [], 'not opening with a label');
});
