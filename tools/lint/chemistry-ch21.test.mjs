// The nuclear-equation form's key lint and the nuclide closing for a particle
// key (Chemistry 2e chapter 21, December 11, 2026): the lint asks
// check-nuclear.mjs whether a `nuclear` key reads, balances, prints every
// atomic number as its element's, and is in the book's print; a "missing
// species" item keyed with a particle closes as every nuclide item does.
import test from 'node:test';
import assert from 'node:assert/strict';
import { lintHugo as lintContent } from './lints.mjs';
import { PAGE_LINTS } from './chemistry-page.mjs';

const PAGE = 'content/physical-sciences/chemistry/21-nuclear-chemistry/02-nuclear-equations.md';
const textin = (answer, form = 'nuclear', accept = '') => `{{< textin\n  question="Write a balanced equation for the following nuclear reaction: the production of ¹⁷O from ¹⁴N by α particle bombardment."\n  answer="${answer}"\n  answerForm="${form}"${accept ? `\n  accept="${accept}"` : ''}\n  hint="Balance the mass numbers and the atomic numbers."\n>}}\n`;
const keyErrors = (answer, accept = '') => lintContent(textin(answer, 'nuclear', accept), PAGE).errors.filter((error) => /textin \(/.test(error.message ?? error));

test('a nuclear key reads, balances, prints each atomic number as its element\'s, and is in the book\'s print', () => {
  assert.deepEqual(keyErrors('¹⁴₇N + ⁴₂He ⟶ ¹⁷₈O + ¹₁H'), []);
  assert.equal(keyErrors('¹⁴₇C + ¹₀n ⟶ ¹⁴₆C + ¹₁H').length, 1, 'the source defect of 21.2 fs-idp225643904(b)');
  assert.equal(keyErrors('¹⁴₇N + ⁴₂He ⟶ ¹⁷₈O').length, 1, 'does not balance');
  assert.equal(keyErrors('^14_7N + ^4_2He -> ^17_8O + ^1_1H').length, 1, 'not in print');
  assert.equal(keyErrors('¹⁴N + ⁴₂He ⟶ ¹⁷₈O + ¹₁H').length, 1, 'an atomic number left out');
  assert.equal(keyErrors('¹⁴₇N + ⁴₂He ⟶ ¹⁷₈O + ¹₁H', '¹⁴₇N + ⁴₂α ⟶ ¹⁷₈O + ¹₁p').length, 1, 'an accept member that is the key in another writing');
});

test('a particle keyed alone in a formula item closes as a nuclide item does', () => {
  const run = PAGE_LINTS['nuclide-closing'];
  const BOTH = 'Type the mass number, then the atomic number after an underscore, before the symbol: ^14_6C.';
  const item = (answer, question) => ({ kind: 'textin', index: 0, params: { answer, question, answerForm: 'formula' } });
  const lead = 'Complete the following equation by adding the missing species: ²⁷₁₃Al + ⁴₂He ⟶ ³⁰₁₅P + ?.';
  for (const key of ['¹₀n', '⁰₋₁e', '⁰₊₁e', '⁴₂He']) {
    assert.deepEqual(run('', [item(key, `${lead} ${BOTH}`)]), [], key);
    assert.equal(run('', [item(key, lead)]).length, 1, key);
  }
});

// The chapter 21 readings' lints (chemistry-ch21.mjs, lint agent of run 1).
import { CH21_LINTS_ON, chapterLinkElsewhere, chapterNamed, nuclidesOf, topicChapterWithoutSection, typingExampleIsSiblingKey } from './chemistry-ch21.mjs';

test('a topic names one chapter by its title\'s words; a tie names none', () => {
  assert.equal(chapterNamed('atoms, molecules, and ions'), 2);
  assert.equal(chapterNamed('nuclear chemistry'), 21);
  assert.equal(chapterNamed('thermochemistry'), 5);
  assert.equal(chapterNamed('thermodynamics'), 16);
  assert.equal(chapterNamed('electrochemistry'), 17);
  assert.equal(chapterNamed('acid-base'), 14);
  assert.equal(chapterNamed('solutions'), 11, 'the title more nearly the topic');
  assert.equal(chapterNamed('equilibrium'), null, 'chapters 13 and 14 alike');
  assert.equal(chapterNamed('recycling plastics'), null);
});

test('2. a chapter reference whose link lands in another chapter (21.1\'s first draft)', () => {
  const hits = (text) => chapterLinkElsewhere(text);
  const wrong = 'The numerical equivalence is discussed in the chapter on atoms, molecules, and ions ([Section 3.1 Formula Mass and the Mole Concept](/physical-sciences/chemistry/03-composition-of-substances-and-solutions/01-formula-mass-and-the-mole-concept/)).\n';
  assert.equal(hits(wrong).length, 1);
  assert.equal(hits(wrong)[0].named, 2);
  assert.equal(hits(wrong)[0].landed, 3);
  assert.equal(hits('Recall from the acid-base chapter ([Section 14.3 Relative Strengths of Acids and Bases](/physical-sciences/chemistry/14-acid-base-equilibria/03-relative-strengths-of-acids-and-bases/)) that …\n').length, 0, 'the chapter the topic names');
  assert.equal(hits('see the chapter on thermochemistry ([Section 5.3 Enthalpy](/physical-sciences/chemistry/05-thermochemistry/03-enthalpy/)).\n').length, 0);
  assert.equal(hits('*Source note:* the source places this in the chapter on atoms, molecules, and ions; it is in [Section 3.1 Formula Mass and the Mole Concept](/physical-sciences/chemistry/03-composition-of-substances-and-solutions/01-formula-mass-and-the-mole-concept/).\n').length, 0, 'a semicolon opens another clause');
  assert.equal(hits('as in the chapter on equilibrium ([Section 14.1 Brønsted-Lowry Acids and Bases](/physical-sciences/chemistry/14-acid-base-equilibria/01-bronsted-lowry-acids-and-bases/)).\n').length, 0, 'a topic that names no one chapter');
  assert.equal(hits('the nuclear chemistry chapter ([Section 3.1 Formula Mass](/physical-sciences/chemistry/03-composition-of-substances-and-solutions/01-formula-mass-and-the-mole-concept/))\n').length, 1, 'the other word order');
  assert.equal(hits('<small>Changes: the reference to the chapter on gases followed by [Section 3.1](/physical-sciences/chemistry/03-x/01-y/).</small>\n').length, 0, 'the footer quotes the source');
});

test('3. "the <topic> chapter" with no section in its sentence (2.5\'s radioactivity)', () => {
  const hits = (text) => topicChapterWithoutSection(text).length;
  assert.equal(hits('you will learn more about radioactivity in the nuclear chemistry chapter). An average …\n'), 1);
  assert.equal(topicChapterWithoutSection('in the nuclear chemistry chapter.\n')[0].named, 21);
  assert.equal(hits('Recall from the acid-base chapter ([Section 14.3 Relative Strengths of Acids and Bases](/x/)) that …\n'), 0);
  assert.equal(hits('see details in the thermochemistry chapter of this text, [Section 5.3 Enthalpy](/x/)).\n'), 0);
  assert.equal(hits('As in the previous chapter, the rest of the chapter, this chapter, and the whole chapter.\n'), 0, 'an order, a part, or this chapter');
  assert.equal(hits('<small>Changes: the reference to the kinetics chapter followed by the section meant.</small>\n'), 0, 'the footer');
});

test('4. a nuclide typing example that is a species of another item\'s key (measured, not on)', () => {
  const TYPE = 'Type the mass number, then the atomic number after an underscore, before the symbol: ^14_6C.';
  assert.deepEqual(nuclidesOf('¹⁴₇N + ¹₀n ⟶ ¹⁴₆C + ¹₁H').map((n) => `${n.mass}${n.symbol}`), ['14N', '14C', '1H']);
  const items = [
    { kind: 'textin', index: 0, params: { question: `Complete the following equation by adding the missing species: ¹⁴₇N + ⁴₂He ⟶ ? + ¹₁H. ${TYPE}`, answer: '¹⁷₈O', answerForm: 'formula' } },
    { kind: 'textin', index: 10, params: { question: 'Write a balanced equation for the production of ¹⁴C from ¹⁴N by neutron bombardment.', answer: '¹⁴₇N + ¹₀n ⟶ ¹⁴₆C + ¹₁H', answerForm: 'nuclear' } },
  ];
  assert.equal(typingExampleIsSiblingKey('', items).length, 1);
  assert.equal(typingExampleIsSiblingKey('', items.slice(0, 1)).length, 0);
  assert.ok(!CH21_LINTS_ON.includes('typing-example-is-sibling-key'), 'the parent\'s ruling first');
});

test('3 on: the lint runs on a Chemistry page, and 2.5\'s fixed sentence passes', async () => {
  assert.ok(CH21_LINTS_ON.includes('topic-chapter-without-section'));
  assert.equal(topicChapterWithoutSection('you will learn more about radioactivity in the nuclear chemistry chapter, Section 21.3 Radioactive Decay). An average …\n').length, 0);
  const CHEM = 'content/physical-sciences/chemistry/02-atoms-molecules-and-ions/05-the-periodic-table.md';
  const { lintLeaks } = await import('./lints-leaks.mjs');
  const errors = lintLeaks('Body: you will learn more about radioactivity in the nuclear chemistry chapter.\n', CHEM).errors;
  assert.ok(errors.some((error) => /nuclear chemistry chapter.*names the section meant/.test(error.message ?? error)));
});
