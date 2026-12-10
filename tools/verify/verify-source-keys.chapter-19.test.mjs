// Chemistry 2e chapter 19, Sections 19.1–19.3 (m68842, m68843, m68844): the
// readings the gate probe found missing before the wave (December 10, 2026).
//   19.1 printed 1(b) (fs-idm283590960, "…elements: Ti") beside the unkeyed
//   printed 2(a) ("…elements and its ions: Ti"): the item is the keyed
//   exercise's, whose lead-in it prints, not its twin's, whose extra words
//   ("and its ions") it does not.
//   19.1 printed 15 (fs-idm124442480): "E° = −0.6 V, E° is negative so this
//   reduction is not spontaneous. E° = +1.1 V" for the stem's two complexes,
//   in its order: one potential and one verdict per complex, each held to
//   its own clause; a clause with no verdict word is read by its sign.
//   19.1 printed 21(b) (fs-idm232830240(b)): H₂O set over the arrow is a
//   condition, as Δ is.
//   19.1 printed 23 (fs-idm186859104): "As CN⁻ is added, … As more CN⁻ is
//   added, …; …" — three equations, the first two labelled by the source's
//   own phrase, each item held to its own.
//   19.1 printed 25 (fs-idm159717696): an oxidation state the answer prints
//   as the metal's ion ("Sc³⁺"; "Fe²⁺ and Fe³⁺", the lower and the higher).
//   19.2 printed 31(e) (fs-idp39161552(e)): "\[Cr(en)₃](NO₃)₃", one bracket
//   escaped as the notation lint asks, is a formula and not a Markdown link.
//   19.2 printed 33(a), (c) (fs-idp74861776): "none" is a no to "Does the
//   complex have isomers?", and "there will also be an optical isomer" a yes.
//   19.3 printed 45 (fs-idm79409024): "does not have any unpaired electrons"
//   is the count 0.
//   19.2 printed 29(f): "[Co(C₂O₄)₂Cl₂]³⁻ :" over a drawing is the drawing's
//   label (chemistry-shapes), as (a)–(e)'s shorter labels are.
// Skipped where the bundle is not checked out (CI fetches it).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { answerEquations, judgeKeyedUnit } from './verify-source-keys.mjs';
import { keyedUnits, unlinked } from '../lib/keyed-units.mjs';
import { shapeOf } from '../source/chemistry-shapes.mjs';
import { lintHugo } from '../lint/lints.mjs';
import { checkCoveragePage } from './verify-source-coverage.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const moduleFile = (id) => path.join(root, `sources/openstax/osbooks-chemistry-bundle/modules/${id}/index.cnxml`);
const load = (id) => (existsSync(moduleFile(id)) ? keyedUnits(readFileSync(moduleFile(id), 'utf8')) : []);
const skip191 = !existsSync(moduleFile('m68842'));
const skip192 = !existsSync(moduleFile('m68843'));
const skip193 = !existsSync(moduleFile('m68844'));
const metals = load('m68842');
const coordination = load('m68843');
const spectra = load('m68844');

const textin = (question, answer, form = '') => ({ type: 'textin', form, accept: '', answer, question });
const fillin = (question, answer, form = 'whole-number') => ({ type: 'fillin', form, answer, question });
const choice = (question, answer, options = ['yes', 'no']) => ({ type: 'multiplechoice', question, answer, options });
const OK = ['confirmed', 'verbatim', 'reworded'];
const judged = (item, units) => judgeKeyedUnit(item, units);

const CONFIGURATION = 'Type each subshell followed by its number of electrons, with a space between subshells.';

test('19.1 printed 1(b): Ti under the keyed lead-in is the keyed exercise, not printed 2(a)', { skip: skip191 }, () => {
  for (const question of [
    `Write the electron configurations for each of the following elements: Ti. Enter the electron configuration of titanium. ${CONFIGURATION}`,
    `Write the electron configurations for each of the following elements: Ti. ${CONFIGURATION}`,
  ]) {
    const verdict = judged(textin(question, '[Ar]4s²3d²', 'configuration'), metals);
    assert.equal(verdict.exercise.id, 'fs-idm283590960(b)', question);
    assert.equal(verdict.status, 'confirmed');
    assert.equal(judged(textin(question, '[Ar]4s²3d¹', 'configuration'), metals).status, 'key-differs');
  }
  // The twin is still the twin where the item prints its own words.
  const twin = judged(textin(`Write the electron configurations for each of the following elements and its ions: Ti. ${CONFIGURATION}`, '[Ar]4s²3d²', 'configuration'), metals);
  assert.equal(twin.exercise.id, 'fs-idm194766704(a)');
});

const S15 = 'The standard reduction potential for the reaction [Co(H₂O)₆]³⁺(*aq*) + e⁻ ⟶ [Co(H₂O)₆]²⁺(*aq*) is about 1.8 V. The reduction potential for the reaction [Co(NH₃)₆]³⁺(*aq*) + e⁻ ⟶ [Co(NH₃)₆]²⁺(*aq*) is +0.1 V. Calculate the cell potentials to show whether the complex ions, [Co(H₂O)₆]²⁺ and/or [Co(NH₃)₆]²⁺, can be oxidized to the corresponding cobalt(III) complex by oxygen.';
const AQUA = `${S15} Enter the cell potential for the oxidation of [Co(H₂O)₆]²⁺ in volts.`;
const AMMINE = `${S15} Enter the cell potential for the oxidation of [Co(NH₃)₆]²⁺ in volts.`;
const AQUA_ASKED = `${S15} Is the oxidation of [Co(H₂O)₆]²⁺ by oxygen spontaneous under standard conditions?`;
const AMMINE_ASKED = `${S15} Is the oxidation of [Co(NH₃)₆]²⁺ by oxygen spontaneous under standard conditions?`;

test('19.1 printed 15: each potential is held to the clause of the complex its closing names', { skip: skip191 }, () => {
  assert.equal(judged(fillin(AQUA, '-0.6', 'sig-figs:1 last-digit:0'), metals).status, 'confirmed');
  assert.equal(judged(fillin(AMMINE, '1.1', 'sig-figs:2 last-digit:0'), metals).status, 'confirmed');
  assert.equal(judged(fillin(AQUA, '1.1', 'sig-figs:2 last-digit:0'), metals).status, 'key-differs', 'the aqua item keyed with the ammine potential');
  assert.equal(judged(fillin(AMMINE, '-0.6', 'sig-figs:1 last-digit:0'), metals).status, 'key-differs', 'the ammine item keyed with the aqua potential');
  assert.equal(judged(fillin(AQUA, '0.6', 'sig-figs:1 last-digit:0'), metals).status, 'key-differs', 'the sign');
});

test('19.1 printed 15: each verdict is held to its own clause, a bare potential read by its sign', { skip: skip191 }, () => {
  assert.equal(judged(choice(AQUA_ASKED, 'no'), metals).status, 'confirmed', '"not spontaneous"');
  assert.equal(judged(choice(AQUA_ASKED, 'yes'), metals).status, 'key-differs');
  assert.equal(judged(choice(AMMINE_ASKED, 'yes'), metals).status, 'confirmed', 'E° = +1.1 V, no verdict word: positive is spontaneous');
  assert.equal(judged(choice(AMMINE_ASKED, 'no'), metals).status, 'key-differs');
});

const S21 = 'Predict the products of the following reaction and then balance the chemical equation.';
test('19.1 printed 21(b): H₂O over the arrow is a condition, not a product', { skip: skip191 }, () => {
  const read = answerEquations('3NaOH ( a q ) + Fe ( NO 3 ) 3 ( a q ) → H 2 O Fe ( OH ) 3 ( s ) + 3Na^{+} ( a q ) + 3 NO 3^{−} ( a q )');
  assert.equal(read.length, 1);
  assert.doesNotMatch(read[0].canon, /H2OFe/);
  const question = `${S21} NaOH is added to a solution of Fe(NO₃)₃. Enter the equation with NaOH(*aq*) and Fe(NO₃)₃(*aq*) among the reactants.`;
  assert.equal(judged(textin(question, '3NaOH(aq) + Fe(NO₃)₃(aq) ⟶ Fe(OH)₃(s) + 3Na⁺(aq) + 3NO₃⁻(aq)', 'equation'), metals).status, 'confirmed');
  assert.equal(judged(textin(question, '2NaOH(aq) + Fe(NO₃)₂(aq) ⟶ Fe(OH)₂(s) + 2Na⁺(aq) + 2NO₃⁻(aq)', 'equation'), metals).status, 'key-differs');
  // Water as a product, with its state, is still a product.
  assert.match(answerEquations('2H 2 ( g ) + O 2 ( g ) → 2H 2 O ( l )')[0].canon, /H2O/);
});

const S23 = 'Dilute sodium cyanide solution is slowly dripped into a slowly stirred silver nitrate solution. A white precipitate forms temporarily but dissolves as the addition of sodium cyanide continues. Use chemical equations to explain this observation. Silver cyanide is similar to silver chloride in its solubility.';
const EQ23 = ['Ag⁺(aq) + CN⁻(aq) ⟶ AgCN(s)', 'Ag⁺(aq) + 2CN⁻(aq) ⟶ [Ag(CN)₂]⁻(aq)', 'AgCN(s) + CN⁻(aq) ⟶ [Ag(CN)₂]⁻(aq)'];
const ASK23 = ['Enter the equation for the reaction of Ag⁺ that forms AgCN.', 'Enter the equation for the reaction of Ag⁺ that forms [Ag(CN)₂]⁻.', 'Enter the equation for the reaction of AgCN that forms [Ag(CN)₂]⁻.'];
test('19.1 printed 23: three equations after "As (more) CN⁻ is added", each held to the one that holds the formulas its closing names', { skip: skip191 }, () => {
  const unit = metals.find((entry) => entry.id === 'fs-idm186859104');
  const read = answerEquations(unit.answer);
  assert.equal(read.length, 3);
  assert.deepEqual(read.map((entry) => entry.label), ['', '', ''], 'a clause of time labels no equation');
  for (let asked = 0; asked < 3; asked += 1) {
    for (let keyed = 0; keyed < 3; keyed += 1) {
      const status = judged(textin(`${S23} ${ASK23[asked]}`, EQ23[keyed], 'equation'), metals).status;
      assert.equal(OK.includes(status), asked === keyed, `closing ${asked + 1} keyed with equation ${keyed + 1}: ${status}`);
    }
  }
  assert.equal(judged(textin(`${S23} ${ASK23[1]}`, 'Ag⁺(aq) + 3CN⁻(aq) ⟶ [Ag(CN)₃]²⁻(aq)', 'equation'), metals).status, 'key-differs');
});

const S25 = (formula) => `Give the oxidation state of the metal for the following oxide of the first transition series. (Hint: Oxides of formula M₃O₄ are examples of mixed valence compounds in which the metal ion is present in more than one oxidation state. It is possible to write these compound formulas in the equivalent format MO·M₂O₃, to permit estimation of the metal’s two oxidation states.) ${formula}.`;
const OX = (formula, symbol, which = '') => `${S25(formula)}${which} Enter the oxidation state of ${symbol} as a signed number, the sign first, as +7 or −1.`;
test('19.1 printed 25: an oxidation state the answer prints as the metal ion', { skip: skip191 }, () => {
  for (const [formula, symbol, key, wrong] of [['Sc₂O₃', 'Sc', '3', '2'], ['V₂O₅', 'V', '5', '3'], ['CrO₃', 'Cr', '6', '3'], ['Cu₂O', 'Cu', '1', '2']]) {
    assert.equal(judged(fillin(OX(formula, symbol), key), metals).status, 'confirmed', formula);
    assert.equal(judged(fillin(OX(formula, symbol), wrong), metals).status, 'key-differs', `${formula} keyed ${wrong}`);
    assert.equal(judged(fillin(OX(formula, symbol), `-${key}`), metals).status, 'key-differs', `${formula} keyed −${key}`);
  }
});

test('19.1 printed 25(f), (g): two oxidation states of one metal, the lower and the higher', { skip: skip191 }, () => {
  for (const [formula, symbol] of [['Fe₃O₄', 'Fe'], ['Co₃O₄', 'Co']]) {
    const lower = OX(formula, symbol, ' The metal is present in two oxidation states: give the lower.');
    const higher = OX(formula, symbol, ' The metal is present in two oxidation states: give the higher.');
    assert.equal(judged(fillin(lower, '2'), metals).status, 'confirmed');
    assert.equal(judged(fillin(higher, '3'), metals).status, 'confirmed');
    assert.equal(judged(fillin(lower, '3'), metals).status, 'key-differs', 'the lower keyed with the higher');
    assert.equal(judged(fillin(higher, '2'), metals).status, 'key-differs', 'the higher keyed with the lower');
    const unsaid = judged(fillin(OX(formula, symbol), '2'), metals);
    assert.equal(unsaid.status, 'key-differs', 'a stem that does not say which of the two');
    assert.match(unsaid.detail, /lower or the higher/);
  }
});

test('a bracket escaped as the notation lint asks is no Markdown link', () => {
  assert.equal(unlinked('Name the following: \\[Cr(en)₃](NO₃)₃.'), 'Name the following: [Cr(en)₃](NO₃)₃.');
  assert.equal(unlinked('Name the following: \\[Cr(en)₃\\](NO₃)₃.'), 'Name the following: [Cr(en)₃](NO₃)₃.', 'both brackets escaped, as a table cell prints them');
  assert.equal(unlinked('the [periodic table](/physical-sciences/chemistry/appendices/a-the-periodic-table/)'), 'the periodic table');
});

const S31 = (formula) => `Name the following compound or ion, including the oxidation state of the metal: ${formula}.`;
test('19.2 printed 31(e): \\[Cr(en)₃](NO₃)₃ is read as its formula', { skip: skip192 }, () => {
  const verdict = judged(textin(S31('\\[Cr(en)₃](NO₃)₃'), 'tris-(ethylenediamine)chromium(III) nitrate'), coordination);
  assert.equal(verdict?.exercise?.id, 'fs-idp39161552(e)');
  assert.equal(verdict.status, 'confirmed');
  assert.equal(judged(textin(S31('\\[Cr(en)₃](NO₃)₃'), 'tris(ethylenediamine)chromium(II) nitrate'), coordination).status, 'key-differs');
});

const S33 = 'Specify whether the following complexes have isomers.';
test('19.2 printed 33(a), (c): "none" is a no, an isomer the answer names a yes', { skip: skip192 }, () => {
  const first = `${S33} tetrahedral [Ni(CO)₂(Cl)₂]. Does the complex have isomers?`;
  const third = `${S33} [Pt(en)₂Cl₂]Cl₂. Does the complex have isomers?`;
  assert.equal(judged(choice(first, 'no'), coordination).status, 'confirmed');
  assert.equal(judged(choice(first, 'yes'), coordination).status, 'key-differs');
  assert.equal(judged(choice(third, 'yes'), coordination).status, 'confirmed');
  assert.equal(judged(choice(third, 'no'), coordination).status, 'key-differs');
});

const Q45 = 'Would you expect the complex [Co(en)₃]Cl₃ to have any unpaired electrons? Any isomers? Enter the number of unpaired electrons.';
test('19.3 printed 45: "does not have any unpaired electrons" is the count 0', { skip: skip193 }, () => {
  assert.equal(judged(fillin(Q45, '0'), spectra).status, 'confirmed');
  assert.equal(judged(fillin(Q45, '4'), spectra).status, 'key-differs');
});

test('19.2 printed 29(f): a long formula before a colon over a drawing is the drawing\'s label', () => {
  const shaped = shapeOf('[Co(C _2 O _4 ) _2 Cl _2 ]^{3−} :', 'Sketch the structures of the following complexes. Indicate any cis , trans , and optical isomers. [Co(C 2 O 4 ) 2 Cl 2 ] 3−');
  assert.equal(shaped.shape, 'drawing');
  assert.deepEqual(shaped.rows, ['labelled-drawing']);
  assert.equal(shapeOf('[Pt(H _2 O) _2 Br _2 ]:', '').shape, 'drawing', '(a)–(e) as before');
});

// 19.1 (m68842) prints no learning objectives: its `<md:abstract/>` is empty
// and the print has no "By the end of this section". The page declares it in
// its frontmatter (`source_objectives: none`), carries no objectives callout,
// and groups its Practice block under its own `## ` headings, in their order;
// the coverage gate holds the declaration to the module.
const NONE_PAGE = 'content/physical-sciences/chemistry/19-transition-metals-and-coordination-chemistry/01-occurrence-preparation-and-properties-of-transition-metals-and-their-compounds.md';
const drill = (n) => `{{< fillin\n  question="How many electrons are in item ${n}? Enter the number of electrons."\n  answer="${n}"\n  answerForm="whole-number"\n  hint="Count them."\n>}}`;
const nonePage = ({ declares = true, callout = false, groups = ['Properties', 'Compounds'] } = {}) => [
  '---', 'title: Transition Metals', 'description: A page.', 'weight: 1', 'source_section: "19.1"', ...(declares ? ['source_objectives: none'] : []), '---', '',
  ...(callout ? ['{{< callout type="info" >}}', '**By the end of this section, you will be able to:**', '', '- Describe the transition metals', '{{< /callout >}}', ''] : []),
  '## Properties', '', 'Prose.', '', '## Preparation', '', 'Prose.', '', '## Compounds', '', 'Prose.', '',
  '## Practice', '', ...groups.flatMap((title, at) => [`### ${title}`, '', drill(3 * at + 1), '', drill(3 * at + 2), '', drill(3 * at + 3), '']),
].join('\n');
const practiceErrors = (src) => lintHugo(src, NONE_PAGE).errors.filter((error) => /Practice|objective|body heading/.test(error));

test('a page whose source prints no objectives groups its Practice under its own ## headings, in order', () => {
  assert.deepEqual(practiceErrors(nonePage()), []);
  assert.ok(practiceErrors(nonePage({ groups: ['Compounds', 'Properties'] })).some((error) => /in the order they stand/.test(error)), 'out of order');
  assert.ok(practiceErrors(nonePage({ groups: ['Properties', 'Halides'] })).some((error) => /not one of the page's own `## ` headings/.test(error)), 'a group that is no body heading');
  assert.ok(practiceErrors(nonePage({ declares: false })).some((error) => /cannot be checked against the section objectives/.test(error)), 'a page that forgot its objectives is still refused');
});

test('the coverage gate holds `source_objectives: none` to the module', { skip: skip191 || skip192 }, () => {
  const section = (moduleId) => ({ localPath: NONE_PAGE, sourceSection: '19.1', moduleId, book: 'chemistry' });
  const failures = (moduleId, markdown) => checkCoveragePage(section(moduleId), markdown, readFileSync(moduleFile(moduleId), 'utf8')).failures.filter((failure) => /objectives/.test(failure.detail));
  assert.deepEqual(failures('m68842', nonePage()), [], '19.1: the abstract is empty');
  assert.match(failures('m68843', nonePage())[0]?.detail ?? '', /prints 5 objectives/, 'declared none over a module that prints five');
});

test('a coordination compound\'s name is counted in its printed words, the parentheses joining them (19.2 printed 31(e))', () => {
  const item = (answer) => `{{< textin\n  question="Name the compound: [Cr(en)₃](NO₃)₃."\n  answer="${answer}"\n  hint="Use the naming rules."\n>}}`;
  const wordErrors = (answer) => lintHugo(item(answer), NONE_PAGE).errors.filter((error) => /words or fewer/.test(error));
  assert.deepEqual(wordErrors('tris(ethylenediamine)chromium(III) nitrate'), [], 'two printed words');
  assert.deepEqual(wordErrors('tetraammineplatinum(II) tetrachloroplatinate(II)'), []);
  assert.equal(wordErrors('red green blue yellow orange').length, 1, 'a plain answer of five words is still refused');
  assert.equal(wordErrors('very long red chromium(III) compound name').length, 1, 'six printed words with a numeral are refused too');
});

// 19.2's third example's Check Your Learning (source answer "Ca, Fe, Zn, and
// Cu"): "Identify at least two biologically important metals …" asks for one
// of many correct answers by its own words; the page builds it in the
// sample-answer form, the source's list carried whole as the sample.
const CHELATION = 'Some alternative medicine practitioners recommend chelation treatments for ailments that are not clearly related to heavy metals, such as cancer and autism, although the practice is discouraged by many scientific organizations (National Council against Health Fraud, *NCAHF Policy Statement on Chelation Therapy*, Peabody, MA, 2002). Identify at least two biologically important metals that could be disrupted by chelation therapy.';
const sampleCheck = (question, model) => ({ type: 'selfcheck', question, answer: model, model, checks: [] });
test('19.2 chelation Check Your Learning: "Identify at least two …" asks for a set, read in the sample-answer form', { skip: skip192 }, () => {
  const model = 'A good answer names at least two metals, and each is a biologically important metal that chelation therapy could disrupt. Sample answer: Ca, Fe, Zn, and Cu.';
  assert.equal(judged(sampleCheck(CHELATION, model), coordination).status, 'reworded');
  assert.equal(judged(sampleCheck(CHELATION, model.replace('Ca, Fe, Zn, and Cu', 'Ca and Fe')), coordination).status, 'diverges', 'the source\'s list is carried whole');
});

// 19.2 printed 33(b) (fs-idp74861776(b)), the source's answer "none" to
// "Specify whether the following complexes have isomers", built as a
// self-check whose model answer says "The complex has no isomers.": the
// short key "none" is carried by a sentence that states none of the noun the
// question asks whether the complex has — as the choice judge reads (a).
test('19.2 printed 33(b): a self-check model answer "has no isomers" carries the source\'s "none"', { skip: skip192 }, () => {
  const question = 'Specify whether the following complex has isomers: trigonal bipyramidal [Mn(CO)₄NO].';
  const selfcheck = (model) => ({ type: 'selfcheck', question, answer: model, model, checks: [] });
  for (const model of ['The complex has no isomers.', 'The complex does not have any isomers.', 'None: the complex has no isomers.']) {
    assert.ok(OK.includes(judged(selfcheck(model), coordination).status), model);
  }
  assert.equal(judged(selfcheck('The complex has two geometric isomers.'), coordination).status, 'diverges', 'an answer that names isomers does not carry "none"');
  assert.equal(judged(selfcheck('The complex has no optical activity.'), coordination).status, 'diverges', 'none of another noun is not none of the one asked');
});

// 19.1 printed 15 as the page builds it: the two choices ask "spontaneous or
// nonspontaneous under standard conditions?" over the options "spontaneous"
// and "nonspontaneous" (not yes and no). The ammine clause, "E° = +1.1 V",
// has no verdict word: it read `prose-key` (unverified) where the yes/no
// writing was held to its sign. The two option words are the yes and the no.
test('19.1 printed 15: "spontaneous or nonspontaneous" options are held to the clause\'s sign as yes and no are', { skip: skip191 }, () => {
  const SPONT = ['spontaneous', 'nonspontaneous'];
  const ask = (formula) => `${S15} Is the oxidation of ${formula} by oxygen spontaneous or nonspontaneous under standard conditions?`;
  assert.equal(judged(choice(ask('[Co(NH₃)₆]²⁺'), 'spontaneous', SPONT), metals).status, 'confirmed', 'E° = +1.1 V: spontaneous');
  assert.equal(judged(choice(ask('[Co(NH₃)₆]²⁺'), 'nonspontaneous', SPONT), metals).status, 'key-differs');
  assert.equal(judged(choice(ask('[Co(H₂O)₆]²⁺'), 'nonspontaneous', SPONT), metals).status, 'confirmed', '"not spontaneous"');
  assert.equal(judged(choice(ask('[Co(H₂O)₆]²⁺'), 'spontaneous', SPONT), metals).status, 'key-differs');
  assert.equal(judged(choice(ask('[Co(NH₃)₆]²⁺'), 'spontaneous', ['spontaneous', 'not spontaneous']), metals).status, 'confirmed', '"not spontaneous" as the other option');
});

// 19.2 printed 27(g) (fs-idp151424672(g), source "6, [Co(en)2Br2]NO3"): the
// count is a fill-in and the formula, with "en" the formula form cannot read,
// a self-check "The formula is [Co(en)₂Br₂]NO₃." It carries the source's
// formula whole; the formula after the count was taken for the count's unit
// and set aside, so the self-check read 56% and diverged.
test('19.2 printed 27(g): a self-check carrying the formula of a "count, formula" answer, the count a fill-in', { skip: skip192 }, () => {
  const stem = 'Give the coordination number and write the formula for the following, including all isomers where appropriate: dibromobis(ethylenediamine) cobalt(III) nitrate. Write the formula.';
  const selfcheck = (model) => ({ type: 'selfcheck', question: stem, answer: model, model, checks: [] });
  assert.ok(OK.includes(judged(selfcheck('The formula is [Co(en)₂Br₂]NO₃.'), coordination).status));
  assert.equal(judged(selfcheck('The formula is [Co(en)₂Cl₂]NO₃.'), coordination).status, 'diverges', 'another ligand');
  assert.equal(judged(selfcheck('The formula is [Co(en)₂Br₂]NO₃, and the complex has two geometric isomers.'), coordination).status, 'diverges', 'a claim the source does not make');
});
